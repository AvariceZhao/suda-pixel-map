import * as T from 'three'
const PI=Math.PI,H=PI/2,TAU=PI*2,{sin,cos,hypot,sqrt,min,max,round,floor,ceil,atan2,abs,pow}=Math,V=(...args)=>new T.Vector3(...args),clamp=(v,a,b)=>min(b,max(a,v)),lerp=(x,y,u)=>x+(y-x)*u,ease=t=>t*t*(3-2*t),$=s=>document.getElementById(s),$$=s=>[...document.querySelectorAll(s)]
let seed=1999
function ran(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function pick(a){return a[~~(ran()*a.length)]}
function vary(a,b){return a+(b-a)*ran()}
function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const rgb=c=>[(c>>16)/255,(c>>8&255)/255,(c&255)/255],color=c=>V(...rgb(c)),hx=c=>'#'+c.toString(16).padStart(6,'0')
function tint(c,b){return (min(255,(c>>16)*b)<<16)+(min(255,((c>>8)&255)*b)<<8)+floor(min(255,(c&255)*b))}
const stage=$('gl'),sky=$('sky'),world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,3401),tiny=()=>innerWidth<705, mobile=matchMedia('(pointer:coarse)').matches,less=matchMedia('(prefers-reduced-motion)').matches
let renderer,shadow,sm,rt,post,quadCam,mainMat,depthMat,terrainMat,lightCam
let W=innerWidth,D=innerHeight,ratio,now=0,stepTime=0,dirty=true,frames=0,site=0,tod=0,season=2,rain=false,reduce=less,flat=false,current,spots,by,visible=true
const moods=[
 {name:'晨光',time:'08:30',sun:[-520,700,435],ambient:[.745,.784,.843],direct:[.355,.319,.262],sky:['#99d4df','#d9efdd','#fff1cc'],cloud:'#fffdf2',sky2:'#f9edcf'},
 {name:'正午',time:'12:00',sun:[-300,900,262],ambient:[.79,.814,.86],direct:[.303,.288,.243],sky:['#74c6ec','#b9e9f4','#eef8d9'],cloud:'#fffef7',sky2:'#dcf4f9'},
 {name:'黄昏',time:'17:40',sun:[630,386,438],ambient:[.685,.615,.722],direct:[.56,.389,.212],sky:['#959ccf','#f7bba9','#fce49b'],cloud:'#ffe4ca',sky2:'#f5ad80'},
 {name:'夜色',time:'20:00',sun:[-382,582,-468],ambient:[.223,.302,.447],direct:[.124,.148,.228],sky:['#0a2045','#173d66','#2d6a82'],cloud:'#a8b6dc',sky2:'#364571'}
]
const SS=['春','夏','秋','冬'],DATES=['04.05','07.15','11.12','01.12'],weather=()=>wNames[skyType]
let uni={
 courtView:{value:null},courtActive:{value:0},creekView:{value:null},creekActive:{value:0},birds:{value:Array.from({length:4},()=>new T.Vector4(-2000,-2000,0,1))},shoreNight:{value:0},riverPoles:{value:[V(),V()]},railLights:{value:[V(),V(),V(),V()]},shadowSlope:{value:0},practiceRoom:{value:V()},practiceMotion:{value:new T.Vector4()},
 sciId:{value:-2},lingId:{value:-2},groveUV:{value:V()},tWood:{value:null},tLitter:{value:null},tShadow:{value:null},tLetters:{value:null},tLand:{value:null},tStreets:{value:null},tAggregate:{value:null},rippleTile:{value:null},moatView:{value:null},moatBanksMap:{value:null},moatProj:{value:new T.Matrix4()},moatPixel:{value:new T.Vector2()},moatSkiff:{value:new T.Vector4(-999,-999,0,1)},tCourt:{value:null},depthMatrix:{value:new T.Matrix4()},texel:{value:1/3072},sunDir:{value:V()},ambient:{value:V()},sunColor:{value:V()},night:{value:0},wet:{value:0},ice:{value:0},haze:{value:0},hazeCol:{value:V()},time:{value:0},quarter:{value:2},pickID:{value:-1},activeID:{value:-1},roaming:{value:0},preview:{value:0}
}
function initGPU(){
 try{
 let ctx=stage.getContext('webgl2',{alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:false,antialias:false,powerPreference:"high-performance"})
 if(!ctx)throw Error('no WebGL2')
 renderer=new T.WebGLRenderer({canvas:stage,context:ctx,alpha:true,antialias:false,premultipliedAlpha:true})
 renderer.setClearColor(0,0)
 renderer.setPixelRatio(1)
 renderer.autoClear=true
 const N=min(renderer.capabilities.maxTextureSize,mobile?2048:4096)
 shadow=new T.WebGLRenderTarget(N,N,{depthTexture:new T.DepthTexture(N,N,T.UnsignedIntType),minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 uni.texel.value=1/N
 lightCam=new T.OrthographicCamera(-800,800,800,-800,5,3500)
 depthMat=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide})
 let mat=d=>new T.ShaderMaterial({defines:d,uniforms:uni,vertexShader:vs,fragmentShader:fs})
 mainMat=mat({});terrainMat=mat({LANDING:1})
 quadCam=new T.OrthographicCamera(-1,1,1,-1,0,2)
 post=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{buf:{value:null},depth:{value:null},invSize:{value:new T.Vector2()},unit:{value:1},bloom:{value:0},ao:{value:1},beacons:{value:Array.from({length:4},()=>new T.Vector4())},perspective:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:postFS,depthTest:false,depthWrite:false}))
 post.frustumCulled=false
 }catch(e){flat=true;if(DEBUG)console.log('Static',e.message)}
}
function resizeGPU(capture=0){
 if(flat)return
 ratio=capture||(walkState?min(mobile?1.32:1.47,max(1,devicePixelRatio),(mobile?1320:1840)/max(W,D)):min(mobile?1.55:1.65,max(1,devicePixelRatio),(mobile?1450:2290)/max(W,D)))
 let w=round(W*ratio),h=round(D*ratio)
 renderer.setSize(w,h,false)
 if(rt)rt.dispose()
 rt=new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType),samples:min(renderer.capabilities.maxSamples,walkState?2:mobile?2:4),minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 let u=post.material.uniforms
 u.buf.value=rt.texture;u.depth.value=rt.depthTexture;u.invSize.value.set(1/w,1/h)
}
function relight(update=true){
 if(flat)return
 let m=skyData||climate(),night=m.lights,s=m.v
 uni.night.value=night;uni.wet.value=rain?wxPower:0;uni.quarter.value=season
 uni.ice.value=snowDepth;uni.haze.value=skyType===4?.39*wxPower:skyType===2?.094*wxPower:skyType===3?.085*wxPower:0
 uni.hazeCol.value.set(...rgb(m.c[1]))
 uni.sciId.value=!site&&by?.science?by.science.num:-2
 uni.lingId.value=!site&&by?.ling?by.ling.num:-2
 uni.sunDir.value.copy(s);uni.ambient.value.copy(m.av);uni.sunColor.value.copy(m.dv)
 post.material.uniforms.bloom.value=night
 if(refreshCanopies())update=true
 if(!update&&uni.tShadow.value)return
 let {cx,cz,radius}=current,cam=lightCam
 // Orthographic light. Convert an offset of one shadow texel on a plane
 // into normalized depth, using the projection's XY scale (1/radius).
 uni.shadowSlope.value=2*radius*radius*uni.texel.value/(cam.far-cam.near)
 cam.left=-radius;cam.right=radius;cam.top=radius;cam.bottom=-radius
 cam.position.set(cx,0,cz).addScaledVector(s,1510);cam.lookAt(cx,0,cz)
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 uni.depthMatrix.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 renderer.setRenderTarget(shadow)
 world.overrideMaterial=depthMat
 cam.layers.set(0);renderer.render(world,cam)
 world.overrideMaterial=null
 renderer.setRenderTarget(null)
 uni.tShadow.value=shadow.depthTexture
 post.material.uniforms.bloom.value=night
 dirty=true
}
function paint(){
 if(flat){flatPaint();return}
 uni.time.value=stepTime;let cam=walkState?walkCam:camera
 uni.roaming.value=walkState?1:0;uni.shoreNight.value=waterfrontDusk();lightUpdate(cam)
 if(current.quayBackdrop)current.quayBackdrop.visible=!!walkState
 drawMoatView(cam)
 renderer.setRenderTarget(rt);renderer.render(world,cam)
 const u=post.material.uniforms
 u.perspective.value=walkState?1:0
 for(let j=0;j<4;j++){
  const out=u.beacons.value[j],lamp=j>1?current.northStrip?.[j-2]:current.farLights?.[j]
  out.w=0
  if(!walkState||!lamp||uni.night.value<.01)continue
  out.set(...lamp,1).applyMatrix4(cam.matrixWorldInverse)
  const depth=-out.z
  if(depth<2){out.w=0;continue}
  out.applyMatrix4(cam.projectionMatrix)
  const angle=max(abs(out.x),abs(out.y))/out.w
  if(angle>=1.58){out.w=0;continue}
  const active=j>1?fade(depth,236,485)*(1-fade(depth,765,822))*(1-fade(angle,1.23,1.58))
        :(j?.371:1)*(1-fade(depth,230,390))*(1-fade(angle,.945,1.))
  out.set(out.x/out.w*.5+.5,out.y/out.w*.5+.5,depth,
   active*uni.night.value*(1-.927*uni.haze.value))
 }
 u.unit.value=walkState?2*Math.tan(walkCam.fov*PI/360)/rt.height:(camera.top-camera.bottom)/rt.height;u.ao.value=mobile?.8:1
 renderer.setRenderTarget(null);renderer.render(post,quadCam)
 frames++
}
const vs=`
attribute vec4 tone;
attribute vec2 code;
// A face has a single material and object ID. Perspective interpolation can
// turn e.g. 20 into 19.999998 and skip the ground texture on individual pixels.
flat out vec4 vc;
varying vec3 vn;
varying vec3 wp;
flat out vec2 id;
varying vec2 st;
flat out vec2 panelSize;
varying float roadBlend;
void main(){
  vec4 p=vec4(position,1.);
  roadBlend=-tone.z;
  vec3 n=normal;
  panelSize=vec2(1.);
  #ifdef USE_INSTANCING
  if(tone.w==31.||tone.w==45.||tone.w==49.||tone.w==70.||tone.w==72.||tone.w==73.){
   panelSize=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
  }else if(tone.w>=11.){
   panelSize=vec2(length(abs(normal.z)>.5?instanceMatrix[0].xyz:instanceMatrix[2].xyz),length(instanceMatrix[1].xyz));
  }else panelSize=vec2(1.);
  // 牌匾字贴只在局部正反面取字，不能把同一字挤进字贴的窄边。
  if((tone.w==16.||tone.w==17.||(tone.w==62.&&code.y>=0.))&&abs(normal.z)<.5)panelSize.x=-1.;
  p=instanceMatrix*p;
  n=normalize(mat3(instanceMatrix)*n);
  #endif
  vec4 q=modelMatrix*p;
  wp=q.xyz;vn=normalize(mat3(modelMatrix)*n);vc=tone;id=code;st=uv;
  gl_Position=projectionMatrix*viewMatrix*q;
}`
const foliageGLSL=`vec3 shrubTint(vec3 base,vec3 season){
 float pigment=(1.-smoothstep(.487,.801,base.g))*smoothstep(.013,.103,base.g-max(base.b,base.r));
 return mix(base*season,base*(vec3(.794)+season*.37)+season*vec3(.092,.066,.073),pigment);
}
vec3 foliage(float t){
 if(quarter<.5) {
  if(t<.18)return vec3(.235,.633,.416);
  if(t<.365)return vec3(.54,.794,.365);
  if(t<.56)return vec3(.39,.752,.473);
  if(t<.66)return vec3(.971,.926,.805);
  if(t<.87)return vec3(1.,.683,.754);
  return vec3(1.,.814,.819);
 }else if(quarter<1.5){
  if(t<.16)return vec3(.135,.509,.382);
  if(t<.38)return vec3(.326,.648,.29);
  if(t<.66)return vec3(.476,.735,.304);
  if(t<.85)return vec3(.256,.576,.342);
  return vec3(.606,.772,.36);
 }else if(quarter<2.5){
  if(t<.155)return vec3(.21,.55,.402);
  if(t<.33)return vec3(.423,.668,.299);
  if(t<.5)return vec3(.622,.744,.309);
  if(t<.608)return vec3(.867,.761,.232);
  if(t<.768)return vec3(1.,.691,.136);
  if(t<.878)return vec3(.964,.448,.155);
  if(t<.97)return vec3(.826,.289,.198);
  return vec3(.744,.245,.207);
 }else{
  if(t<.33)return vec3(.256,.537,.499);
  if(t<.50)return vec3(.452,.612,.514);
  if(t<.63)return vec3(.782,.497,.343);
  return vec3(.634,.72,.731);
 }
}`
const fs=`
flat in vec4 vc;
varying vec3 vn;
varying vec3 wp;
flat in vec2 id;
varying vec2 st;
flat in vec2 panelSize;
varying float roadBlend;
uniform sampler2D tShadow;
uniform float shoreNight,shadowSlope;
uniform vec3 railLights[4];
uniform vec3 practiceRoom;
uniform vec4 practiceMotion;
uniform sampler2D tLand,tAggregate;
uniform vec2 moatPixel;
uniform sampler2D tLetters;
uniform mat4 depthMatrix;
uniform vec3 hazeCol;
uniform float texel,night,wet,ice,haze,time,quarter,activeID,pickID,preview,roaming;
uniform vec3 ambient,sunColor,sunDir;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
// Saw cuts, pale aggregate and the parallel lines of a transverse broom.
// Fade each line according to the footprint along its normal. This prevents
// flashing when the camera almost grazes the surface or yaws along a seam.
float broomMarks(float x,float width){
 float live=1.-smoothstep(.009,.067,width);
 if(live<.003)return 0.;
 float row=floor(x/3.355);
 float offset=hash(vec2(row,21.517))*.28;
 float grooves=fract(x/.074+offset);
 float ridge=sin(6.283*grooves);
 float depth=.73+.27*hash(vec2(floor(x/.074),row));
 return live*(ridge*.032+max(.0,ridge-.352)*.015)*depth;
}
// EPDM surface. Coarse screened grains and flecks of binder are stored
// in the same prefiltered tile as the road, at a different physical scale.
// Screen derivatives are passed in before testing the court boundaries.
vec3 epdm(vec3 paint,vec2 p,vec2 dx,vec2 dy){
 float footprint=max(length(dx),length(dy));
 if(footprint>.52)return paint;
 mat2 R=mat2(.915,.402,-.402,.915);
 vec3 chip=textureGrad(tAggregate,p/8.377,dx/8.377,dy/8.377).rgb-.5;
 vec3 coat=textureGrad(tAggregate,R*p/23.533,R*dx/23.533,R*dy/23.533).rgb-.5;
 float near=1.-smoothstep(.017,.137,footprint);
 float pores=chip.x*(.264+.097*near)+chip.y*.179+coat.z*.092;
 float binder=(.073*coat.g+.038*chip.b)*(1.-smoothstep(.194,.477,footprint));
 float bright=.079*smoothstep(.156,.281,chip.x+.263*coat.y)*near;
 return paint*(1.+pores+binder)+bright*vec3(1.,.887,.797);
}
float shade(vec3 p){
 // Compare each filter tap against its own point on the receiver. Using
 // the central depth for all nine taps drew diagonal bands on broad roofs.
 vec3 normal=normalize(vn);
 vec3 t=(depthMatrix*vec4(p+normal*.09,1.)).xyz*.5+.5;
 if(t.x<.001||t.y<.001||t.x>.999||t.y>.999)return 1.;
 float z=t.z-.000045;
 vec2 dz=(mat3(depthMatrix)*normal).xy*shadowSlope/max(.105,dot(sunDir,normal));
 vec2 co=t.xy/texel-.5;
 vec2 f=fract(co);vec2 uv=(floor(co)+.5)*texel;
 vec3 u=vec3(1.-f.x,1.,f.x);vec3 v=vec3(1.-f.y,1.,f.y);
 float l=0.;
 for(int i=0;i<3;i++){
   for(int j=0;j<3;j++){
    vec2 d=vec2(float(i-1),float(j-1));
    l+=step(z+dot(dz,d-f),textureLod(tShadow,uv+d*texel,0.).r)*u[i]*v[j];
   }
 }
 return l*.25;
}
${foliageGLSL}
// Step the detail back as a panel approaches pixel size. The map and the
// walking camera share the same geometry, including the deep reveals.
float joint(float x,float halfWidth){
 float dd=max(.001,fwidth(x));
 return (1.-smoothstep(halfWidth,halfWidth+dd*.72,abs(fract(x+.5)-.5)))*(1.-smoothstep(.12,.43,dd));
}
uniform sampler2D tWood,tLitter;
uniform vec3 groveUV;
uniform float lingId,sciId;
float crownCoverage=0.;
float brokenLight(vec3 p){
 vec2 px=p.xz;
 vec2 dx=dFdx(px),dy=dFdy(px);
 float size=max(length(dx),length(dy));
 if(size>.28||sunDir.y<.071)return 0.;
 // The point on a canopy above a receiver moves with solar elevation.
 // The height band limits the approximation to near-ground receivers.
 vec2 drift=sunDir.xz/max(.447,sunDir.y);
 vec2 pos=px+drift*(7.61-p.y);
 vec2 uv=.5+(pos-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
 vec2 trees=textureLod(tWood,uv,.25).ba;
 float foliage=quarter<.5?.54:quarter<1.5?1.:quarter<2.5?.677:.051;
 float cover=smoothstep(.009,.413,dot(trees,vec2(foliage,1.)));
 if(cover<.002)return 0.;
 mat2 rot=mat2(.704,.707,-.707,.704);
 vec2 a=pos/9.597,b=rot*(px+drift*5.77)/15.634;
 float leaves=textureGrad(tAggregate,a,dx/9.597,dy/9.597).a;
 float gaps=textureGrad(tAggregate,b,rot*dx/15.634,rot*dy/15.634).a;
 float small=textureGrad(tAggregate,rot*pos/4.773,rot*dx/4.773,rot*dy/4.773).a;
 float shadow=smoothstep(.175,.864,leaves*.587+gaps*.38+small*.291);
 float strength=smoothstep(.082,.38,sunDir.y)*(1.-smoothstep(.024,.254,size));
 crownCoverage=cover*strength*(1.-.78*wet)*(.23+.77*max(foliage,trees.y));
 return shadow;
}
void woodSurface(inout vec3 c,vec2 uv,bool allow,float water){
   // The leaf layer is part of the terrain: no decal plane, depth offset
   // or screen-space noise. Sample both mip chains before a surface test.
   vec3 woods=texture2D(tWood,uv).rgb;
   float shadeAmount=quarter<.5?.117:quarter<1.5?.204:quarter<2.5?.162:.017;
   if(water<.5)c*=1.-shadeAmount*woods.b;
   if(quarter>1.5&&quarter<2.5){
     vec4 leafInk=texture2D(tLitter,wp.xz/18.5);
     float red=clamp(woods.g/max(.001,woods.r),0.,1.);
     float scatter=smoothstep(.036,.732,woods.r);
     // Lower tones stay visible in wet weather. The leaf texture uses
     // premultiplied alpha so the distant edges never develop black halos.
     if(allow&&water<.5&&scatter>0.){
       vec3 ink=leafInk.rgb*mix(vec3(1.135,1.123,.899),vec3(1.105,.641,.79),red);
       float amount=(1.-.96*ice)*scatter;
       c=c*(1.-amount*leafInk.a)+amount*ink;
       c=mix(c,c*vec3(1.069,.901,.751),woods.r*(1.-ice)*.57);
     }
   }
}
float stoneSeam(float d,float width,float px){
 float halfPixel=max(.001,px*.54);
 return (1.-smoothstep(width-halfPixel,width+halfPixel,d))*min(1.,width*1.7/halfPixel);
}
uniform sampler2D courtView;
uniform float courtActive;
uniform mat4 moatProj;
#ifdef LANDING
uniform sampler2D moatView,moatBanksMap,rippleTile,creekView;
uniform float creekActive;
uniform vec3 riverPoles[2];
uniform vec4 moatSkiff,birds[4];

// 一条反射光线先与按当前视线选择的岸相交，再用交点的纵坐标修正河湾位置。
// Radiance of a single small fixture. Evaluate the gradient of the required
// half-vector in the local tangent plane. A tiny luminous aperture broadens
// the lobe close to shore. The angular footprint grows at grazing incidence.
float mirrorLamp(vec3 p,vec3 eye,vec2 tilt,vec3 source,float size,float footprint){
 vec3 v=source-p;
 float len=length(v);
 vec3 wi=v/max(.015,len);
 vec3 halfRay=eye+wi;
 float height=max(.024,halfRay.y);
 vec2 target=halfRay.xz/height;
 vec2 along=length(wi.xz)>.001?normalize(wi.xz):vec2(0.,1.);
 vec2 delta=target-tilt;
 vec2 radius=(source.y>2.?vec2(.023,.069):vec2(.032,.042))*(1.+.417*wet);
 float penumbra=min(.082,(size+.022*footprint)/max(.1,len*height));
 vec2 sigma=radius+vec2(penumbra*.466,penumbra*.612);
 vec2 d=vec2(dot(delta,vec2(-along.y,along.x)),dot(delta,along))/sigma;
 float spec=exp(-.5*dot(d,d));
 float fres=.0204+.9796*pow(clamp(1.-dot(wi,normalize(halfRay)),0.,1.),5.);
 float geom=max(.02,wi.y)/(max(.02,wi.y)+.041);
 float falloff=1./(1.+.0081*len*len/(size*size*53.));
 return spec*geom*falloff*(.36+1.51*fres);
}
// The small lights closest to a reflected ray can fall between samples of
// the mirrored elevations. Look them up by river station on the two banks.
// B/A hold signed offsets to the nearest physical sconce, in 1/15 units.
float mirroredSconce(vec3 p,vec3 eye,vec2 axis,vec2 tilt,float reach,float pixels){
 if(abs(axis.x)<.023||reach>123.||p.z< -263.)return 0.;
 float u=(p.z+axis.y*reach+688.)/944.;
 float row=floor(clamp(u,0.,.9999)*1024.)+.5;
 vec4 map=texture2D(moatBanksMap,vec2(row/1024.,.25));
 bool east=axis.x>0.;
 float code=east?map.a:map.b;
 if(code<.003)return 0.;
 float z=row*(944./1024.)-688.+(255.*code-128.)/15.;
 vec4 source=texture2D(moatBanksMap,vec2(row/1024.,.75));
 float x=east?164.+85.*source.b:122.+51.*source.r;
 float y=(east?source.a:source.g)*(255./139.);
 float energy=mirrorLamp(p,eye,tilt,vec3(x,y,z),.22,pixels);
 return energy*smoothstep(.021,.114,abs(axis.x));
}

float moatRange(vec2 p,vec2 ray){
 vec2 side=texture2D(moatBanksMap,vec2((p.y+688.)/944.,.25)).rg;
 float x=ray.x>0.?164.+85.*side.g:122.+51.*side.r;
 return max(.01,min(abs(x-p.x)/max(.001,abs(ray.x)),(ray.y>0.?253.-p.y:687.+p.y)/max(.001,abs(ray.y))));
}
vec4 moatSee(vec3 q){
 vec4 v=moatProj*vec4(q,1.);
 vec2 uv=v.xy/max(.0001,v.w)*vec2(.435,.354)+.5;
 float inside=step(.0001,v.w)*step(max(abs(uv.x-.5),abs(uv.y-.5)),.498);
 return texture2D(moatView,uv)*inside;
}
// Small ripples break the reflection, leaving a quieter strip in the lee
// of the masonry. Mipmapped slopes roll off with viewing distance.
vec3 creekSurface(vec3 c,float sun){
 vec2 p=wp.xz;
 vec2 drift=vec2(-.161,.39)*time;
 float pitch=length(fwidth(p));
 float detail=1.-smoothstep(.12,1.49,pitch);
 vec3 wave=texture2D(rippleTile,((p+drift)*vec2(.945,3.82))/256.).xyz-.5;
 vec2 q=mat2(.834,.552,-.552,.834)*p;
 vec3 fine=texture2D(rippleTile,((q-drift*.67)*vec2(2.761,9.11)+1.36*wave.xy)/256.).xyz-.5;
 float crest=sin(p.y*5.46+p.x*1.56-time*2.02+3.36*wave.x);
 vec2 ripple=.026*wave.xy+.017*fine.zx+vec2(.0018,.0066)*crest*detail;
 ripple*=1.+wet*.48;
 vec3 eye=normalize(mix(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z),cameraPosition-wp,roaming));
 float grazing=1.-clamp(dot(eye,normalize(vec3(ripple.x,1.,ripple.y))),.0,1.);
 float fresnel=.038+.861*pow(grazing,3.69);
 vec3 tint=mix(vec3(.227,.473,.413),vec3(.317,.572,.564),1.-roaming);
 tint*=quarter>.5&&quarter<1.5?vec3(.84,.971,.827):quarter>2.5?vec3(1.03,.986,1.07):vec3(1.);
 vec3 bed=mix(c,tint,.617)*(.716+.261*sun);
 vec3 sky=mix(vec3(.563,.721,.754),hazeCol,.589);
 sky=mix(sky,vec3(.078,.13,.201),night);
 vec3 reflection=sky;
 if(creekActive>.5){
   vec4 clip=moatProj*vec4(wp,1.);
   vec2 uv=clip.xy/clip.w*vec2(.435,.354)+.5;
   vec2 offset=ripple*vec2(.67,.951)*(.41+.59*grazing);
   vec4 image=texture2D(creekView,uv+offset);
   vec3 walls=image.rgb*mix(vec3(.94,1.043,.957),vec3(.146,.165,.211),night);
   reflection=sky*(1.-image.a)+walls;
 }
 float crestLight=pow(clamp(.452+.553*wave.y+.621*fine.y+.122*detail*crest,0.,1.),6.);
 bed=mix(bed,vec3(.028,.109,.126),night);
 vec3 surface=mix(bed,reflection,clamp(.136+fresnel*.854,0.,.794));
 surface+=vec3(.074,.103,.091)*(wave.x+.394*fine.z+.17*crest*detail)*(1.-night*.593);
 surface+=crestLight*(.147+.205*grazing)*sun*(1.-night*.794)*(1.-.66*wet);
 return surface;
}
// 水对空气的折射率取 1.333。波面以厘米量级起伏，只求坡度，不推动河岸的几何。
vec3 moatSurface(vec3 c){
 vec3 p=vec3(wp.x,0.,wp.z);
 vec3 eye=normalize(mix(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z),cameraPosition-p,roaming));
 float mu=clamp(eye.y,.0004,1.);
 vec2 axis=-eye.xz/max(.00001,length(eye.xz));
 vec2 crossway=vec2(-axis.y,axis.x);
 float t=time*.934;
 float pitch=length(fwidth(p.xz));
 vec2 g=p.xz;
 float rippleAA=1.-smoothstep(.48,1.78,pitch);
 // Crossed swells advect a surface of much smaller wind-driven facets.
 // Sample a seamless patch in world coordinates. Mipmaps attenuate subpixel
 // slopes near the horizon, retaining short bright crests in the foreground.
 vec2 current=vec2(.073,-.261)*t;
 vec2 point=g+current;
 vec2 crossWind=mat2(.969,-.247,.247,.969)*g-vec2(.142,-.109)*t;
 vec3 waves=texture2D(rippleTile,(point*vec2(.577,2.183))/256.).rgb-.5;
 vec3 fineWave=texture2D(rippleTile,(crossWind*vec2(1.164,7.972)+waves.xz*.572)/256.).rgb-.5;
 vec3 cap=texture2D(rippleTile,((g+.326*current)*vec2(3.21,19.237)+1.28*waves.zy)/256.).rgb-.5;
 float first=sin(2.713*point.y+1.336*point.x-t*3.388+3.45*waves.x);
 float second=sin(4.647*crossWind.y-1.121*crossWind.x+2.1*waves.z-t*3.64);
 float shortWave=fineWave.x*1.74+.22*first;
 float capillary=1.719*cap.x;
 vec2 slope=(vec2(.0061,.0104)*first+vec2(-.0068,.0083)*second)*rippleAA;
 slope+=(.024*waves.xz+.041*fineWave.zx+.031*cap.yx)*vec2(.758,1.365);
 float wave=.66*waves.x+.83*fineWave.y+.49*cap.z+.127*second*rippleAA;
 float a=clamp(.5+.813*fineWave.y+.463*cap.z,.012,.988);
 float b=clamp(.5+.846*fineWave.z+.476*waves.y,.018,.982);
 float flicker=clamp(1.478*cap.x+1.207*fineWave.z+.651*waves.y,-1.,1.);
 float ripple=.383*wave+.516*flicker;
 slope*=1.+.62*wet;

 float range=moatRange(g,axis);
 vec2 bank=texture2D(moatBanksMap,vec2((g.y+axis.y*range+688.)/944.,.25)).rg;
 float wall=axis.x>0.?164.+85.*bank.g:122.+51.*bank.r;
 range=max(.05,min(max(abs(wall-g.x)/max(.0001,abs(axis.x)),.08),(axis.y>0.?253.-g.y:687.+g.y)/max(.001,abs(axis.y))));
 float sigma=.046+.024*wet;
 // 对沿观察方向的高斯坡度做重要性采样。只积分岸边可能有窗和灯的高度，
 // 同时根据浪面斜率估计横向偏折。正视、擦过水面或登桥看，采到的光源会不同。
 vec3 light=vec3(0.);
 float shadow=0.;
 float horizon=sqrt(max(.0,1.-mu*mu));
 float sigma2=sigma*sigma;
 float seeEye=2./(mu+sqrt(mu*mu+2.*sigma2));
 float mean=dot(slope,axis),across=dot(slope,crossway);
 // 只保留均值两侧约三个标准差内的坡度，近岸与高处俯瞰时不会把采样浪费在天空上。
 float peak=asin(mu)-2.*mean;
 float low=max(.0,peak-6.28*sigma),high=min(atan(11.8,range),peak+6.28*sigma);
 if(high>low){
  float delta=(high-low)*.125;
  vec2 segment=vec2(cos(delta),sin(delta));
  float start=low+delta*clamp(.5+.414*(a-.5)+.162*ripple,.05,.95);
  vec2 ray=vec2(cos(start),sin(start));
  float stepWeight=delta*seeEye*.19947114/sigma;
  for(int j=0;j<8;j++){
   // 视线与入射光的角平分线就是能反射该光源的微面法线。
   float h=(ray.x-horizon)/(mu+ray.y);
   float tilt=1.+h*h;
   float cosI=max(.0,(mu-h*horizon)*inversesqrt(tilt));
   float u=(h-mean)/sigma;
   float smith=2.*ray.y/(ray.y+sqrt(ray.y*ray.y+2.*sigma2));
   float w=stepWeight*max(.0,mu-h*horizon)*smith*exp(-.5*u*u)*tilt;
   float acrossSlope=across+sigma*(fract(b+float(j)*.618034)-.5)*3.3;
   float path=range/max(.01,ray.x);
   vec2 q=g+axis*range+crossway*(2.*cosI*acrossSlope*path);
   vec4 sampleLight=moatSee(vec3(q.x,-ray.y*path,q.y));
   float f=1.-cosI;
   float fres=.02037+.97963*f*f*f*f*f;
   light+=sampleLight.rgb*(w*fres);
   shadow+=w*sampleLight.a;
   ray=mat2(segment,vec2(-segment.y,segment.x))*ray;
  }
 }
 float sky=.02037+.97963*pow(1.-mu,5.);
 shadow=clamp(shadow,0.,1.);

 vec3 daylight=c*vec3(.867,.93,.932)+vec3(.04,.052,.067)*(.23+.723*ripple);
 daylight=mix(daylight,vec3(1.-shadow)*vec3(.534,.704,.812)+c*.216,sky*.593);
 float glimmer=smoothstep(.47,.8,.36*shortWave+.38*capillary+.26*ripple);
 daylight+=vec3(.14,.12,.094)*glimmer*roaming;
 // The open reach reflects the colour of the urban night sky. In a cross-
 // channel view more of the sky is masked by actual rooflines and trees.

 float streak=smoothstep(-.15,.55,axis.y)*smoothstep(63.,141.,g.y);
 vec3 tintWater=mix(vec3(.024,.039,.066),vec3(.119,.16,.206),.14+.42*sky);
 vec3 skyLight=mix(vec3(.027,.031,.041),vec3(.143,.132,.129),.294+.493*sky);
 skyLight+=vec3(.077,.051,.024)*streak;
 float waterTone=.29*ripple+.229*shortWave+.162*capillary;
 vec3 water=mix(tintWater,skyLight,shoreNight)*(1.+waterTone);
 water*=1.-.482*shadow;
 float energy=8.43*exp(-.00254*range)*(1.+1.16*shoreNight*smoothstep(29.,180.,range));
 vec3 exposed=1.-exp(-light*energy);
 float cool=smoothstep(.001,.053,exposed.b-exposed.r);
 vec3 sheen=mix(vec3(.973,.844,.672),vec3(.737,.946,1.072),cool);
 float patchiness=clamp(.782+.743*flicker+.469*wave+.416*capillary,.045,1.525);
 float gusts=roaming*smoothstep(.8,9.,cameraPosition.y);
 water+=sqrt(max(vec3(0.),exposed))*sheen*(.986-.148*shoreNight)*mix(1.,patchiness,gusts);
 // Lamp posts and the amber row below the parapet are finite light sources.
 // Near the bridge the lamps separate into short bands. From low on the
 // opposite bank the grazed rays see a much longer reflection of the shops.
 if(night>.01){
  float energy=mirroredSconce(p,eye,axis,slope,range,pitch);
  float sparkle=clamp(.52+.29*wave+.513*flicker+.228*capillary,.0,1.15);
  water+=vec3(1.,.658,.344)*energy*(.38+1.739*sparkle*sparkle)*mix(1.,patchiness,gusts*.62);
  if(g.y>36.&&g.y<246.){
   float westLamp=mirrorLamp(p,eye,slope,riverPoles[1],1.42,pitch);
   float archLamp=mirrorLamp(p,eye,slope,riverPoles[0],1.643,pitch);
   float reach=smoothstep(36.,72.,g.y)*(1.-smoothstep(227.,246.,g.y));
   float facets=(.063+1.613*sparkle*sparkle)*mix(1.,patchiness,gusts*.774);
   water+=vec3(1.,.887,.717)*reach*(.39*westLamp+3.548*archLamp)*facets;
  }
  float wavelet=pow(clamp(.432*wave+.307+.392*flicker+.197*capillary,0.,1.),3.);
  // Shallow facets briefly pick up the bright horizon. Short glitter breaks
  // up the dark channel between pools of light without painting a gold strip.
  float glints=pow(clamp(.38+.54*wave+.37*flicker+.223*shortWave,0.,1.),4.);
  float grazing=smoothstep(.024,.193,mu)*(1.-smoothstep(.73,.923,mu));
  vec3 horizonLight=mix(vec3(.205,.183,.158),vec3(.278,.237,.182),streak);
  water+=vec3(.126,.118,.109)*wavelet*(.412+1.34*sky)*(1.-shadow*.552);
  water+=horizonLight*gusts*shoreNight*grazing*glints*(1.-shadow*.648);
 }

 // 游船沿河心缓行。水纹用船的局部坐标，船身转向时和前进方向保持一致。
 vec2 skiffDelta=wp.xz-moatSkiff.xy;
 if(dot(skiffDelta,skiffDelta)<2048.){
   vec2 p=vec2(dot(skiffDelta,vec2(moatSkiff.w,-moatSkiff.z)),dot(skiffDelta,moatSkiff.zw));
   float side=abs(p.x);
   float aft=10.32-p.y;
   float ridge=abs(side-(1.31+aft*.195)+.11*ripple);
   float wake=(1.-smoothstep(.16,.612+.062*max(.0,aft),ridge))*smoothstep(.0,5.3,aft)*(1.-smoothstep(6.,49.,aft));
   float foam=wake*(.59+.18*cos(1.63*aft-2.35*t)+.26*flicker);
   float stern=exp(-.199*side*side)*smoothstep(9.,13.,-p.y)*(1.-smoothstep(13.,33.,-p.y));
   foam+=stern*(.43+.238*wave+.229*shortWave);
   daylight=mix(daylight,vec3(.72,.934,.945),foam*.62);
   water+=vec3(.17,.239,.292)*foam;
   float glass=1.-smoothstep(.33,.835,abs(fract((p.y+ripple*.61)/1.763+.5)-.5)*1.81);
   float sideLight=exp(-.293*pow(abs(side-3.14-.285*wave),2.))*(1.-smoothstep(3.57,6.54,abs(p.y)));
   water+=vec3(.957,.563,.092)*(.32+.295*glass+.291*flicker+.081*wave)*sideLight;
 }

 return mix(daylight,water,night);
}


// Distances are in scene units. Never magnify the painted campus map
// to find a fine kerf, the face of a brick or a piece of road aggregate.
uniform highp sampler2D tStreets;

vec3 streetSurface(vec3 c,vec3 original,vec2 dx,vec2 dy,float scale,float detail){
 // The compact atlas contains centre lines, not another road mesh.
 // The four local candidates are resolved at the actual pixel position.
 ivec2 sz=textureSize(tStreets,0);
 vec2 map=vec2(st.x,1.-st.y);
 ivec2 tile=ivec2(clamp(floor(map*float(sz.x)),vec2(0.),vec2(float(sz.x-1))));
 ivec4 ids=ivec4(texelFetch(tStreets,tile,0));
 float weight=-1.e4,kind=0.,width=1.,gap=-1.,across=0.;
 vec2 axis=vec2(1.,0.),p=wp.xz;
 for(int j=0;j<4;j++){
  int i=ids[j];if(i==0)break;
  ivec2 a=ivec2(i%sz.x,sz.x+i/sz.x);
  vec4 line=texelFetch(tStreets,a,0);
  vec4 param=texelFetch(tStreets,a+ivec2(0,(sz.y-sz.x)/2),0);
  vec2 v=wp.xz-line.xy;
  float u=dot(v,line.zw),t=dot(v,vec2(-line.w,line.z));
  int flags=int(param.w);
  if(((flags&8)!=0&&u<0.)||((flags&16)!=0&&u>param.x))continue;
  param.w=float(flags&7);
  float excess=max(0.,max(-u,u-param.x));
  float edge=param.y-length(vec2(t,excess));
  // One through surface spans the junction. Select the major road
  // at its edge instead of mixing two triangular distance fields.
  float mainWay=(param.w==3.||param.w==2.)?1.36:(param.w==4.?.132:0.);
  float through=smoothstep(-.09,4.9,min(u,param.x-u));
  float priority=mainWay+.297*through+.078*min(param.y,9.)+.015*min(8.,param.x*.043);
  float score=min(-.04,edge)+step(-.018,edge)*(1.+priority)+.003*min(9.,edge);
  if(score>weight){
   gap=edge;axis=line.zw;width=param.y;kind=param.w;weight=score;
   across=t;p=vec2(param.z+u,t);
  }
 }
 // The map retains its original shadows, painted courts and building pads.
 float pale=smoothstep(.06,.159,original.r-original.b);
 bool square=gap<-.055;
 if(square&&roadBlend<.062)return c;
 if(square){
  axis=vec2(1.,0.);p=wp.xz;
  kind=original.r>.637||pale>.34?1.:2.;
 }
 float core=square?smoothstep(.066,.615,roadBlend)*.918:1.;
 // A blue-grey service lane can share its colour with the edge of a
 // pond. Inside a mapped lane the geometry disambiguates the two.
 bool carriageway=!square&&(kind==2.||kind==3.)&&gap>-.018;
 if(!carriageway&&(original.g>original.r*1.069||original.b>original.r*1.156||original.r<.224))return c;
 vec2 grid=vec2(dot(abs(axis),abs(dx)+abs(dy)),dot(abs(axis.yx),abs(dx)+abs(dy)));
 vec3 grain=textureGrad(tAggregate,wp.xz/11.71,dx/11.71,dy/11.71).rgb-.5;
 float salt=grain.r*.73+grain.g*.36+grain.b*.127;
 vec2 pos=wp.xz*.273;
 vec2 row=floor(pos);
 vec2 t=fract(pos);t=t*t*(3.-2.*t);
 float wear=mix(mix(hash(row),hash(row+vec2(1.,0.)),t.x),
                mix(hash(row+vec2(0.,1.)),hash(row+vec2(1.,1.)),t.x),t.y)-.5;
 vec3 surface;
 if(kind==2.){
  // Warm grey binder, quartz flecks, worn wheel lines and a darker,
  // fine grained verge as the crown meets the low drainage channel.
  float edge=square?0.:1.-smoothstep(.07,.847,gap);
  float lane=abs(across)/width;
  float tyre=square?0.:max(1.-smoothstep(.016,.142,abs(lane-.244)),1.-smoothstep(.012,.122,abs(lane-.684)));
  float band=1.-smoothstep(.009,.046+scale*.42,abs(gap-.297));
  float coat=.932+.059*wear-.034*tyre-.121*edge-.094*band*(1.-smoothstep(.041,.21,scale));
  vec3 tint=mix(c,vec3(dot(c,vec3(.29,.56,.15))),.55);
  surface=mix(tint,vec3(.483,.489,.492),.468)*vec3(.948,.973,1.008)*coat;
  surface+=vec3(1.,.973,.927)*salt*detail*.224;
  surface*=1.-wet*(.14*edge+.029*tyre);
 }else{
  // Broom-finished concrete has long poured bays. Footways instead
  // follow the kerb in offset courses, with a fine bevel and a dark bed.
  bool concrete=kind==3.,brick=kind==4.;
  vec2 pitch=concrete?vec2(6.73,width):brick?vec2(.486,.247):square?vec2(.918):vec2(.984,.562);
  if(concrete&&width<2.51)pitch.y=width*2.;
  vec2 q=p/pitch;
  if(!concrete&&!square)q.x+=mod(floor(q.y),2.)*.5;
  if(concrete&&width<2.51)q.y+=.5;
  vec2 id=floor(q),f=fract(q),dist=min(f,1.-f)*pitch;
  float v=hash(id+vec2(41.9,18.7))-.5;
  float kerf=concrete?.012:brick?.006:.009;
  float sx=stoneSeam(dist.x,kerf,grid.x),sy=stoneSeam(dist.y,kerf,grid.y);
  float seam=max(sx,sy),border=1.-seam;
  float bevel=stoneSeam(abs(f.x*pitch.x-kerf*1.76),kerf*.72,grid.x)
            +stoneSeam(abs(f.y*pitch.y-kerf*1.76),kerf*.72,grid.y);
  float fade=1.-smoothstep(.048,.238,scale);
  vec3 slab=concrete?vec3(.671,.66,.628):brick?vec3(.706,.541,.431):vec3(.813,.772,.693);
  surface=mix(c,slab,concrete?.631:brick?.668:square?.095:.377);
  float tileShade=(concrete?.043:brick?.209:.109)*v;
  float contrast=concrete?.48:brick?.362:.333;
  surface*=1.+(.034*wear+tileShade*fade+bevel*.114*border-seam*contrast)*detail;
  surface+=salt*(concrete?.131:.122)*detail;
  if(concrete)surface*=1.+broomMarks(p.x,grid.x);
  if(brick)surface+=vec3(.026,.009,-.017)*v*fade;
 }
 return mix(c,surface,core*(1.-ice)*(1.-smoothstep(.37,1.353,scale)));
}

uniform highp sampler2D tCourt;
float sportStroke(float d,float r,float width){
 float aa=max(.0005,width);
 return max(0.,min(min(1.,2.*r/aa),(r+.5*aa-abs(d))/aa));
}
float sportBox(vec2 p,vec2 b,float r,vec2 px){
 return max(sportStroke(p.x-b.x,r,px.x)*step(p.y,b.y+r),sportStroke(p.y-b.y,r,px.y)*step(p.x,b.x+r));
}
// A stadium follows the same 80 x 136 drawing as its painted fallback.
// Different map stretches in the two axes need different pixel footprints.
bool trackSurface(inout vec3 base,int idx,vec2 p,vec2 dx,vec2 dy,vec2 size){
 vec2 units=vec2(40.,68.)/size;
 p*=units;
 vec2 q=vec2(p.x,p.y-clamp(p.y,-28.,28.));
 float r=length(q);
 vec4 spec=texelFetch(tCourt,ivec2(idx,260),0);
 float u=spec.x-r;
 if(u>spec.y*spec.z+.2)return false;
 vec4 rubber=texelFetch(tCourt,ivec2(idx,258),0);
 vec4 ink=texelFetch(tCourt,ivec2(idx,259),0);
 // Alpha stores how far each straight extends beyond its southern tangent.
 float apron=max(abs(p.x)-spec.x,max(28.-p.y,p.y-28.-(p.x<0.?rubber.a:ink.a)));
 float edge=max(min(-u,apron),u-spec.y*spec.z);
 if(edge>.2)return false;
 dx*=units;dy*=units;
 vec2 normal=q/max(.01,r);
 float radial=abs(dot(normal,dx))+abs(dot(normal,dy));
 vec2 px=abs(dx)+abs(dy);
 // A grazing ray can straddle a bend even when its first-order change is tiny.
 if(abs(p.y)+.5*px.y>28.)radial+=dot(px,px)/max(1.,8.*r);
 float tail=smoothstep(.06,.38,-u);
 float spread=mix(radial,max(px.x,px.y),tail);
 if(spread>.77)return true;
 float lane=clamp(floor(u/spec.y+.5),0.,spec.z);
 float stripe=sportStroke(u-lane*spec.y,lane==0.||lane==spec.z?.067:.048,radial);
 vec3 paint=ink.rgb;
 if(spec.w>.5&&abs(p.y)<25.){
  float side=p.y*sign(p.x),i=clamp(floor(u/spec.y),0.,spec.z-1.);
  float across=u-(i+.5)*spec.y,fine=1.-smoothstep(.14,.64,max(px.x,px.y));
  float start=sportStroke(side-20.662+i*2.298,.061,px.y)*sportStroke(across,.461*spec.y,px.x);
  float dash=sportStroke(side+23.196,.116,px.y)*sportStroke(across,.166*spec.y,px.x);
  float gold=sportStroke(side-19.85,.045,px.y)*sportStroke(across,.348*spec.y,px.x);
  stripe=max(stripe,max(max(start,dash),sportStroke(side+22.373,.079,px.y))*fine);
  paint=mix(paint,vec3(.875,.757,.518),gold*fine);
  stripe=max(stripe,gold*fine);
 }
 float aa=clamp(spread*.5,.001,.108);
 float cover=(1.-smoothstep(.083-aa,.083+aa,edge))*(1.-smoothstep(.21,.77,spread));
 vec3 fillCol=mix(rubber.rgb,rubber.rgb*vec3(1.16,1.1,1.),tail);
 base=mix(base,mix(fillCol,paint,stripe),cover);
 return true;
}
bool courtSurface(inout vec3 base){
 // Compute the footprint before choosing a court, including at the edges
 // of its index cells. No derivative ever runs inside a divergent loop.
 vec2 dx=dFdx(wp.xz),dy=dFdy(wp.xz);
 ivec2 coord=ivec2(clamp(floor(st*256.),vec2(0.),vec2(255.)));
 ivec4 list=ivec4(texelFetch(tCourt,coord,0));
 for(int i=0;i<4;i++){
  int idx=list[i];
  if(idx==0)break;
  vec4 fr=texelFetch(tCourt,ivec2(idx,256),0);
  vec3 bounds=texelFetch(tCourt,ivec2(idx,257),0).xyz;
  mat2 axis=mat2(fr.z,fr.w,-fr.w,fr.z);
  vec2 p=abs(axis*(wp.xz-fr.xy));
  if(any(greaterThan(p,bounds.xy+.019)))continue;
  vec2 px=abs(axis*dx)+abs(axis*dy);
  if(bounds.z==6.){
   if(trackSurface(base,idx,axis*(wp.xz-fr.xy),axis*dx,axis*dy,bounds.xy))return true;
   continue;
  }
  float scale=max(px.x,px.y);
  if(scale>.54)return true;
  float type=bounds.z;
  vec2 b=bounds.xy*vec2(type==2.?.704:type==3.?.626:.848,.822);
  vec3 border=texelFetch(tCourt,ivec2(idx,258),0).xyz;
  vec3 fillCol=texelFetch(tCourt,ivec2(idx,259),0).xyz;
  vec3 keyCol=texelFetch(tCourt,ivec2(idx,260),0).xyz;
  vec3 paint=type==4.?vec3(.882,.871,.79):vec3(.986,.987,.901);
  // The small pitch has its own mowing direction and two penalty arcs.
  // Keep its paint on the terrain texture in both camera modes.
  if(type==5.){
   vec2 touch=bounds.xy*vec2(.896,.878);
   float chalk=clamp(touch.x*.0036,.036,.055);
   float ink=sportBox(p,touch,chalk,px);
   vec3 turf=border;
   if(p.x<touch.x+chalk&&p.y<touch.y+chalk){
    float z=(axis*(wp.xz-fr.xy)).y;
    float band=clamp(floor((z/touch.y+1.)*6.),0.,11.);
    turf=mix(fillCol,keyCol,mod(band,2.));
    ink=max(ink,sportStroke(p.y,chalk,px.y));
    float r0=length(p),pixel=max(.002,dot(p,px)/max(.02,r0));
    ink=max(ink,sportStroke(r0-.247*touch.x,chalk,pixel));
    ink=max(ink,sportStroke(r0,.144,scale));
    vec2 q=vec2(p.x,max(.0,touch.y-p.y));
    vec2 area=touch*vec2(.535,.269);
    ink=max(ink,sportBox(q,area,chalk,px));
    ink=max(ink,sportBox(q,touch*vec2(.257,.097),chalk,px));
    float d0=length(q-vec2(.0,.202*touch.y));
    ink=max(ink,sportStroke(d0,.135,scale));
    vec2 ray=vec2(q.x,abs(q.y-.202*touch.y));
    ink=max(ink,sportStroke(d0-.206*touch.x,chalk,dot(ray,px)/max(.02,d0))*step(area.y,q.y));
    vec2 corner=abs(touch-p);
    float d1=length(corner);
    ink=max(ink,sportStroke(d1-.462,chalk,dot(corner,px)/max(.02,d1)));
   }
   float fibre=(hash(floor(wp.xz*19.))-.5)*(1.-smoothstep(.026,.158,scale));
   base=mix(mix(turf,paint,ink)*(.99+.07*fibre),base,smoothstep(.114,.54,scale));
   return true;
  }
  float r=clamp(b.x*.0064,.032,.049);
  float line=sportBox(p,b,r,px);
  vec3 result=border;
  if(p.x<b.x+r&&p.y<b.y+r){
   result=fillCol;
   line=max(line,sportStroke(p.y,r,px.y));
   if(type==2.){
    float single=b.x*.751,service=b.y*.586;
    line=max(line,sportStroke(p.x-single,r,px.x));
    line=max(line,sportStroke(p.y-service,r,px.y)*step(p.x,single));
    line=max(line,sportStroke(p.x,r,px.x)*step(p.y,service));
    line=max(line,sportStroke(p.x,r,px.x)*step(b.y-.176,p.y));
   }else if(type==3.){
    line=max(line,sportStroke(p.y-b.y*.312,r,px.y));
   }else{
    // Keep the hoops aligned with their compressed court, but measure
    // circular lines and paint width in world space. In particular the
    // centre circle and the free-throw circles have the same diameter.
    vec2 unit=b/vec2(7.5,14.);
    float lane=2.45*unit.x,ft=8.2*unit.y;
    float meter=min(sqrt(unit.x*unit.y),min(1.23*unit.x,1.31*unit.y));
    float ring=1.8*meter,circle=length(p);
    if(circle<ring||(p.x<lane&&p.y>ft))result=keyCol;
    line=max(line,sportStroke(circle-ring,r,dot(p,px)/max(.02,circle)));
    line=max(line,sportStroke(p.x-lane,r,px.x)*step(ft,p.y));
    line=max(line,sportStroke(p.y-ft,r,px.y)*step(p.x,lane));
    vec2 foul=p-vec2(0.,ft);
    float fdist=length(foul),fwidth0=dot(abs(foul),px)/max(.02,fdist);
    if(foul.y<=0.||fract(atan(foul.y,max(.0001,foul.x))*4.46)<.523)
     line=max(line,sportStroke(fdist-ring,r,fwidth0));
    if(p.y>ft&&p.y<12.94*unit.y&&abs(p.x-2.516*unit.x)<.09*unit.x){
     float gap=mod(13.51*unit.y-p.y,1.1*unit.y)-.55*unit.y;
     line=max(line,sportStroke(gap,r,px.y));
    }
    // Fit the arc to the two sideline joins and its apex, so it never
    // crosses the centre ring even on the shortest court.
    float sideline=6.6*unit.x,joinY=11.01*unit.y,top=5.675*unit.y;
    float rise=min(joinY-top,sideline);
    float radius=.5*(rise+sideline*sideline/rise);
    vec2 arc=p-vec2(0.,joinY-rise+radius);
    float d=length(arc);
    float range=p.y>=joinY?sportStroke(p.x-sideline,r,px.x)
      :sportStroke(d-radius,r,dot(abs(arc),px)/max(.02,d));
    line=max(line,range);
    vec2 basket=p-vec2(0.,12.425*unit.y);
    float hoop=length(basket),smallArc=1.25*meter;
    if(basket.y<0.)line=max(line,sportStroke(hoop-smallArc,r,dot(abs(basket),px)/max(.02,hoop)));
    else if(basket.y<.39*unit.y)line=max(line,sportStroke(p.x-smallArc,r,px.x));

   }
  }
  float fine=(1.-smoothstep(.024,.146,scale))*(hash(floor(wp.xz*21.))-.5);
  if(type==4.){
   // Older outdoor basketball courts have several generations of paint.
   // Retain the clear boundary at map distance. Nearer the eye, both the
   // cement and broken flecks of chalk sit in the same physical frame.
   mat2 tilt=mat2(.8434,.5372,-.5372,.8434);
   vec3 sand=textureGrad(tAggregate,wp.xz/10.344,dx/10.344,dy/10.344).rgb-.5;
   vec3 bloom=textureGrad(tAggregate,tilt*wp.xz/31.568,tilt*dx/31.568,tilt*dy/31.568).rgb-.5;
   vec3 patina=textureGrad(tAggregate,wp.xz/106.37,dx/106.37,dy/106.37).rgb-.5;
   float grime=.68*patina.b+.53*bloom.b+.31*bloom.g+.18*sand.g;
   float wear=smoothstep(.042,.304,grime+(.74*sand.r+.66*sand.g));
   vec2 local=axis*(wp.xz-fr.xy);
   vec2 stepSize=bounds.xy/vec2(2.,3.);
   vec2 joint=abs(fract(local/stepSize+.5)-.5)*stepSize;
   float edge=max(sportStroke(joint.x,.0097,px.x),sportStroke(joint.y,.0097,px.y));
   result=mix(result,paint,line*(.987-.593*wear));
   result*=1.+dot(sand,vec3(.206,.142,.059))+bloom.g*.051
             +.118*grime-.079*smoothstep(.116,.273,grime)-edge*.206;
   result+=vec3(.021,.014,.007)*bloom.b;
  }else{
   result=mix(result,paint,line)*(.99+fine*.053);
  }
  base=mix(result,base,smoothstep(.114,.54,scale));
  return true;
 }
 return false;
}
#endif
#ifdef LANDING
// The eastern track is painted directly on the island. Account for the compressed
// map axes separately so lane lines remain narrow around the bends.
float eastInk(float d,float r,float px){
 float u=max(.0007,px);
 return clamp((r+.5*u-abs(d))/u,0.,min(1.,2.*r/u));
}
float eastDigitCell(int bits,ivec2 q){
 if(q.x<0||q.x>=3||q.y<0||q.y>=5)return 0.;
 return float((bits>>(q.x+3*q.y))&1);
}
float eastDigit(int lane,vec2 q,vec2 footprint){
 const int glyphs[8]=int[8](29850,29671,31207,18925,31183,31695,9511,31727);
 int bits=glyphs[clamp(lane,0,7)];
 ivec2 p=ivec2(floor(q));
 vec2 aa=clamp(footprint,vec2(.002),vec2(1.));
 vec2 t=clamp((fract(q)-.5)/aa+.5,vec2(0.),vec2(1.));
 float a=mix(eastDigitCell(bits,p),eastDigitCell(bits,p+ivec2(1,0)),t.x);
 float b=mix(eastDigitCell(bits,p+ivec2(0,1)),eastDigitCell(bits,p+ivec2(1)),t.x);
 return mix(a,b,t.y)*(1.-smoothstep(.8,2.1,max(footprint.x,footprint.y)));
}
bool eastRaceMark(inout vec3 base){
 vec2 p=(wp.xz-vec2(555.,-60.75))*vec2(80./66.,136./125.);
 vec2 px=max(vec2(.0005),fwidth(p));
 vec2 d=abs(p);
 if(d.x>41.52||d.y>67.41)return false;
 if(p.x< -39.183&&d.y<48.166){
  // The apron continues to the bleachers. Two narrow sand pits interrupt it.
  vec2 edge=abs(vec2(wp.x-521.822,abs(wp.z+60.75)-18.906))-vec2(.708,3.648);
  float dist=max(edge.x,edge.y);
  float aa=min(.389,max(.001,.51*max(px.x,px.y)));
  vec3 sand=vec3(.766,.617,.407)+.055*(hash(floor(wp.xz*9.))-.5);
  vec3 apron=mix(sand,vec3(.641,.263,.244),smoothstep(-aa,aa,dist));
  base=mix(apron,base,smoothstep(.167,.588,px.x));
  return true;
 }
 // The fake painted grass originally covered every football marking with
 // a seasonal green tint. Resolve these strokes in local pitch coordinates.
 if(d.x<28.54&&d.y<34.162){
  float s=max(px.x,px.y);
  vec2 bound=d-vec2(22.,34.);
  float ink=eastInk(max(bound.x,bound.y),.069,s);
  if(d.x<22.07){
   ink=max(ink,eastInk(d.y,.069,px.y));
   float centre=length(p);
   ink=max(ink,eastInk(centre-6.65,.077,s));
   ink=max(ink,eastInk(centre,.184,s));
   float area=max(d.x-12.,23.-d.y);
   ink=max(ink,eastInk(area,.069,s));
   ink=max(ink,eastInk(max(d.x-5.6,30.-d.y),.068,s));
   float arc=length(vec2(p.x,26.63-d.y));
   if(d.y<=23.)ink=max(ink,eastInk(arc-5.428,.069,s));
   ink=max(ink,eastInk(arc,.136,s));
   ink=max(ink,eastInk(length(bound)-.765,.066,s));
  }
  vec2 turf=wp.xz*vec2(17.,19.);
  float fleck=hash(floor(turf))-.5;
  float blade=hash(floor(turf*vec2(2.,.5))+vec2(5.9,3.8))-.5;
  float fibre=(fleck*.134+blade*.089)*(1.-smoothstep(.037,.124,s));
  float strip=step(.5,fract((p.y+34.)/11.333));
  float weave=hash(floor(turf*.194))-.5;
  float tone=.978+.042*strip+fibre+.05*weave*(1.-smoothstep(.11,.37,s));
  vec3 field=vec3(.426,.666,.276)*tone;
  base=mix(field,vec3(.94,.924,.81),.964*ink);
  return true;
 }

 vec2 curve=vec2(d.x,max(0.,d.y-28.));
 float r=length(curve);
 bool bend=(r>=29.242&&r<=39.256);
 bool straight=p.x<0.&&d.x>=29.24&&d.y<48.167&&d.x<39.205;
 if(!bend&&!straight)return false;
 float radial=dot(px,curve)/max(.01,r);
 float width=straight?px.x:radial;
 if(width>.591)return false;
 float ink=0.;
 if(bend){
  float u=r-29.423;
  ink=eastInk(u-clamp(floor(u/1.206+.5),0.,8.)*1.206,.038,radial);
 }
 if(straight){
  float u=d.x-29.423;
  float index=clamp(floor(u/1.206+.5),0.,8.);
  ink=max(ink,eastInk(u-index*1.206,.038,px.x));
  ink=max(ink,eastInk(p.y-27.872,.079,px.y));
  if(p.y<0.)ink=max(ink,eastInk(d.y-47.079,.051,px.y));
  if(p.y>25.87&&p.y<27.354&&u>=0.&&u<9.648){
   int lane=int(floor(u/1.206));
   vec2 pitch=vec2(.181,.206);
   vec2 q=(vec2(u-(float(lane)+.5)*1.206,26.639-p.y))/pitch+vec2(1.,2.);
   ink=max(ink,eastDigit(lane,q,px/pitch));
  }
 }
 vec3 surface=mix(vec3(.641,.263,.244),vec3(.978,.927,.846),ink);
 base=mix(surface,base,smoothstep(.147,.591,width));
 return true;

}
#endif
void main(){
 vec3 c=vc.xyz,n=normalize(vn);
 float k=vc.w,v=id.y;
 // 西向与南向窗外仍有窗格和玻璃。从室内向外看，窗洞里直接画校园构件。
 if(k==90.){
   bool south=v>=2.;
   if(south?cameraPosition.z<wp.z:cameraPosition.x>wp.x)discard;
   k=south?14.:15.;
   if(south)v-=2.;
 }
 // 东区两季运动会的临时陈设。负值为普通表面，其余复用现有字贴。
 if(k==62.){
  if((quarter>.5&&quarter<1.5)||quarter>2.5)discard;
  k=v<0.?0.:16.;
 }
 float l=max(0.,dot(sunDir,n));
 float sh=preview>.5?1.:shade(wp);
 float top=max(0.,n.y);
 float lumin=0.;
 float sn=0.;
 float water=0.;
 float win=0.;
 #ifdef LANDING
 if(k==20.){
   vec4 val=texture2D(tLand,st);
   vec2 dpdx=dFdx(wp.xz),dpdy=dFdy(wp.xz);
   if(v< -5.&&wp.z>254.){
     float patchValue=hash(floor(wp.xz*.194));
     val.rgb=mix(val.rgb,vec3(.654,.784,.411)+.077*(patchValue-.5),smoothstep(254.,273.,wp.z));
   }
   c=val.rgb;
   bool trackEast=v==0.&&eastRaceMark(c);
   bool court=trackEast||courtSurface(c);
   if(court){
     if(c.r>c.g*1.274&&c.r>c.b*1.185)c=epdm(c,wp.xz,dpdx,dpdy);
     if(ice>0.)c=mix(c,vec3(.885,.944,.979)*(.976+.024*val.g),.916*ice);
   }else if(c.g>c.r*1.075&&c.g>c.b*1.1){
     if(quarter<.5)c*=vec3(.962,1.09,1.16);
     else if(quarter<1.5)c*=vec3(.801,.99,1.12);
     else if(quarter>2.5)c*=vec3(1.115,.952,1.045);
     if(ice>0.)c=mix(c,vec3(.87,.94,.978)*min(1.,c.g*1.22),.91*ice);
   }else if(c.b>c.r*1.28&&c.b>c.g*.93&&c.g>c.r*1.28&&abs(c.b-c.g)<.121){
     water=1.;vec2 w=floor(wp.xz*vec2(.4,.68));
     float q=hash(vec2(floor((w.x+floor(w.y*.8))/4.),w.y));
     c+=vec3(.042,.056,.045)*(q-.44);
     if(q>.945){
       float strength=1.-.945*roaming;
       c+=vec3(.33,.23,.16)*(.5+.5*sin(time*1.57+q*381.+w.y))*strength;
     }
     // 法学院弧廊的两列石柱。在水面沿反射方向找到柱心所在圆弧，
     // 再看交点是否落在柱身的高度和宽度内。仅处理此处池面。
     if(v==0.&&wp.x>30.&&wp.x<57.5&&wp.z>181.&&wp.z<207.5){
       vec2 p=wp.xz-vec2(56.945,181.21);
       vec3 eye=normalize(wp-cameraPosition);
       float u=hash(floor(wp.xz*vec2(2.8,16.)))+.5;
       float wave=(.14+.43*wet)*sin(29.*wp.z+time*1.633+u)*.029;
       vec3 ray=normalize(vec3(eye.x+wave,-eye.y+.62*wave,eye.z-wave*.31));
       vec2 dir=normalize(ray.xz+vec2(.00001));
       vec2 uv=vec2(.5)+(wp.xz+dir*8.31-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
       float canopy=smoothstep(.087,.364,texture2D(tWood,uv).b);
       vec3 sky=mix(vec3(.637,.776,.751),vec3(.195,.318,.243),canopy);
       vec3 mirrored=sky;
       float m=dot(dir,p),slope=ray.y/max(length(ray.xz),.011);
       for(int i=0;i<2;i++){
         float radius=33.113-float(i)*4.452;
         float run=sqrt(max(0.,m*m+radius*radius-dot(p,p)))-m;
         vec2 loc=p+dir*run;
         float alt=slope*run;
         float a=atan(loc.y,-loc.x);
         float centre=.142+.218*clamp(floor((a-.142)/.218+.5),0.,6.);
         float dist=abs(a-centre)*radius;
         float width=.397+.119*step(alt,2.124);
         if(a>0.&&a<1.57){
           if(alt<1.61)mirrored=vec3(.555,.527,.418);
           else if(alt<10.014)mirrored=mix(mirrored,vec3(.83,.822,.737)-.246*dist,1.-smoothstep(width-.062,width+.038,dist));
           else if(alt<15.903)mirrored=vec3(.36,.458,.459);
         }
       }
       c=mix(vec3(.191,.314,.293),mirrored,(.715-.26*ray.y)*(1.-wet*.204)*(1.-night*.541));
       c*=.959+.034*u;
     }
     if(ice>0.)c=mix(c,vec3(.56,.792,.883),.44*ice);
   }else if(ice>0.)c=mix(c,vec3(.932,.948,.954)*c.g*1.16,.36*ice);
   if(roaming>.5&&water<.5){
     float blade=court?0.:step(c.r*1.13,c.g)*step(c.b*1.13,c.g);
     vec2 cell=floor(wp.xz*3.6);
     float pat=hash(cell)-.5;
     float fall=1.-smoothstep(12.,68.,distance(wp,cameraPosition));
     c+=(pat*(.013+blade*.043)+.009*(hash(floor(wp.xz*1.55))-.5))*fall;
   }
// Grade information is interpolated over the land mesh. Move the joints
   // with the pavement, including the slanted streets on the lake campuses.
   if(!court&&water<.5&&ice<.999){
     float range=distance(wp,cameraPosition);
     float filterWidth=max(abs(dpdx.x)+abs(dpdy.x),abs(dpdx.y)+abs(dpdy.y));
     float detail=max(roaming*(1.-smoothstep(20.,65.,range)),.93*(1.-smoothstep(.038,.29,filterWidth)));
     bool turf=val.g>val.r*1.067&&val.g>val.b*1.13;
     if(turf){
       // Broad changes in value describe the actual soil slopes. Fine flecks
       // follow the map pixel scale and fade before the first distant mip.
       float slope=clamp(.073*n.y+.52*n.x-.57*n.z,-.13,.178);
       float tuft=hash(floor(wp.xz*5.7));
       float blade=hash(floor(wp.xz*12.));
       float cut=smoothstep(.015,.331,wp.y);
       float dapple=hash(floor(wp.xz*1.14));
       float clod=(tuft-.5)*.104+(blade-.5)*.1;
       vec3 grass=c*vec3(.939,.953,.932)*(.843+.088*cut+slope);
       // Use a muted straw tint only at the dry edges. The winter palette
       // remains separate from the actual snow cover.
       grass+=vec3(.029,.02,-.002)*(1.-cut);
       grass+=vec3(.682,.911,.482)*((.106*dapple-.053)*detail+clod*detail*(1.-smoothstep(.017,.106,filterWidth)));
       c=mix(c,grass,1.-ice);
     }else if(filterWidth<1.36&&v>=0.){
       c=streetSurface(c,val.rgb,dpdx,dpdy,filterWidth,detail);
     }
   }
   woodSurface(c,st,!court,water);
   if(wet>0.){
     float rem=.28+.48*textureGrad(tAggregate,wp.xz*.028,dpdx*.028,dpdy*.028).b;
     c=mix(c,mix(c,c.bgr,.227)*(.80+rem*.135),wet);
     vec2 a=wp.xz*.276;
     float phase=fract(hash(floor(a))*162.+time*1.34);
     float r=length((fract(a)-.5)*vec2(.77,1.06));
     if(rem>.52&&abs(r-.37*phase)<.032)c+=vec3(.26,.34,.39)*(1.-phase)*wet;
   }
 }
 #endif
 // Bark follows the grain on the trunk. Whitewash keeps the same relief
 // and runs out along uneven brush strokes just above the first metre.
 if(k==113.){
   vec2 point=vec2(dot(wp.xz,vec2(1.,1.)),wp.y);
   vec2 px=fwidth(point);
   float fade=1.-smoothstep(.036,.175,max(px.x,px.y));
   float soil=1.-smoothstep(.01,.31,wp.y);
   if(fade>.01){
    vec2 cell=point*vec2(22.1,3.98);
    float ridge=hash(floor(cell+vec2(.2*sin(point.y*3.1),0.)));
    float stain=hash(floor(cell*vec2(.286,.554)+vec2(1.5,2.17)));
    float cut=hash(floor(cell*vec2(1.678,3.276)));
    c*=1.+fade*(.267*(ridge-.5)+.203*(stain-.5)+.122*(cut-.5));
    if(v>-.01){
     float lip=v-wp.y+.097*(ridge-.5)+.063*(stain-.5)+.025*(cut-.5);
     float paint=smoothstep(-.027-px.y,.017+px.y,lip);
     vec3 lime=vec3(.839,.833,.788)*(.924+.161*ridge+.101*(stain-.5)+.103*(cut-.5));
     float peel=step(.855,cut)*step(.607,ridge);
     c=mix(c,lime,paint*(.968-.447*peel-.42*soil));
    }
   }
   if(v>-.01)c=mix(c,vec3(.83,.818,.77),step(wp.y,v)*(1.-fade)*.946);
   c*=1.-.237*soil-.063*wet;
   sn=ice*(top*.79+.049);
 }
 if(k==1.||k==2.){
   // Anchor the face pattern in metres, including the long unbroken sides
   // of clipped hedges. Keep the silhouette opaque even in a low sun.
   if(k==1.)c=shrubTint(c,foliage(v));
   vec2 face=abs(n.y)>.5?wp.xz:vec2(abs(n.x)>abs(n.z)?wp.z:wp.x,wp.y);
   vec2 sprays=face*vec2(2.81,3.09),leaf=face*vec2(10.39,14.837);
   vec2 coverage=fwidth(leaf);
   float atPixel=max(coverage.x,coverage.y);
   float detail=1.-smoothstep(.167,.951,atPixel);
   float mass=1.-smoothstep(1.015,3.442,atPixel);
   float crown=abs(n.y)>.5?1.0:smoothstep(.08,.978,st.y);
   float cluster=hash(floor(sprays)+vec2(.763,.117));
   leaf.x+=mod(floor(leaf.y),2.)*.5;
   vec2 cell=floor(leaf),tip=fract(leaf);
   float bud=hash(cell+vec2(.177,.459));
   float slope=step(.5,bud);
   float wing=step(.481,tip.y+.47*(mix(tip.x,1.-tip.x,slope)-.5));
   float sun=step(.74,bud)*(.16+.84*crown)*(.25+.75*wing);
   float cut=(.907+.144*crown)+mass*.237*(cluster-.5)
             +detail*((bud-.5)*.341+.078*(wing-.5));
   c=c*cut+detail*sun*vec3(.112,.118,.047);
   c+=mass*(cluster-.5)*vec3(.043,.021,.008);
   if(ice>0.)sn=(top>.7?.96:.115)*ice;
 }else if(k==56.||k==59.||k==64.||k==65.){
   // Broken-up leaf sprays sit on real forked twigs. Use a fixed grid in
   // object space so the highlights stay anchored while the viewer turns.
   vec2 p=st*max(vec2(1.),floor(panelSize*5.7+.5));
   float f=(1.-smoothstep(.16,.95,max(fwidth(p.x),fwidth(p.y))));
   float chip=hash(floor(p)+floor(v*91.));
   float vein=hash(floor(.49*p+.15));
   float rim=abs(n.y)>.5?.99:mix(.865,1.026,st.y);
   vec3 leafColour=k==64.?vec3(1.):foliage(v);
   if(k==65.&&quarter<.5)leafColour=foliage(v*.55+.083);
   if(k==65.&&v>2.15)leafColour=quarter<.5?vec3(.951,.636,.689):quarter<1.5?vec3(.427,.201,.228):vec3(.708,.246,.142);
   if(k==59.){
    if(quarter<.5)leafColour=mix(vec3(1.,.941,.899),vec3(.981,.67,.767),v*.648);
    else leafColour=foliage(v*.57+.217);
   }
   c*=leafColour*rim*(1.+((chip-.5)*.215+(vein-.5)*.179)*f);
   if(quarter>=1.5&&quarter<2.5&&v>.475&&v<.775)
     c=mix(c,c*vec3(.69,1.101,.743),f*step(.785,chip)*.713);
   sn=(top*.926+.066)*ice;
 }else if(k==66.){
   // Fine steel lights at Cline Hall. A negative seed is the heavier timber sash at Sun Hall.
   bool timber=v<0.;
   float seed=abs(v);
   vec2 count=max(vec2(1.),floor(panelSize*(timber?vec2(2.54,1.89):vec2(3.04,2.82))+.44));
   vec2 p=st*count,uv=fract(p);
   float att=1.-smoothstep(.115,.533,max(fwidth(p.x),fwidth(p.y)));
   float minor=max(joint(p.x,timber?.037:.025),joint(p.y,timber?.031:.026));
   float major=max(joint(st.x*2.,.032/panelSize.x),joint(st.y-.722,.046/panelSize.y));
   float rim=max(joint(st.x,.059/panelSize.x),joint(st.y,.064/panelSize.y));
   float bars=max(max(rim,major),minor);
   vec3 iron=timber?vec3(.262,.133,.082):vec3(.127,.15,.136);
   vec3 linen=timber?vec3(.56,.423,.291):vec3(.672,.71,.637);
   float grain=hash(floor(p)+seed*75.164);
   float fold=fract(st.x*panelSize.x*7.2);
   float drape=step(.72,fract(seed*12.3))*step(st.y,.716)*smoothstep(.49,.60,fract(seed*2.)<.5?st.x:1.-st.x);
   c=mix(c,linen*(.934+.108*fold*att),.64*drape);
   float dust=.093*grain+.064*step(.8,uv.y)-.057;
   float openPane=step(.33,seed)*step(.71,fract(.284+seed*4.768))*step(.33,st.y)*step(.524,st.x);
   c*=(timber?.981:1.233)*(.777+.32*st.y+att*dust);
   c*=1.-.464*openPane;
   if(!timber&&seed<.284)c*=.771+.079*step(.684,st.y);
   c+=vec3(.061,.079,.068)*smoothstep(.16,.91,st.y)*(.49+.49*abs(n.x));
   c=mix(c,iron*(.84+step(.89,uv.x)*.26),.941*bars);
   win=(1.-bars)*step(.563,fract(seed+.047))*(.743-.21*drape);
 }else if(k==67.){
   // Ivy clings to the pilasters. Show the stems between the few leaves left in winter.
   float group=fract(abs(v)*4.793);
   float dust=hash(floor(wp*17.).xy+floor(wp.z*17.)*.861);
   if(quarter>2.5){
    if(group<.887)discard;
    c=mix(c,vec3(.415,.267,.183),.788);
   }else if(quarter>1.5){
    vec3 ochre=mix(vec3(.534,.225,.116),vec3(.836,.494,.091),group);
    c=mix(c,ochre,.374+.478*step(.28,group));
   }else if(quarter<.5)c*=vec3(1.105,1.066,.873);
   c*=.88+.138*group+.108*dust*(1.-smoothstep(.087,.453,fwidth(wp.y)));
   sn=ice*(.91*top+.033);
 }else if(k==63.){
   // Limewash is mottled across blocks, with short mineral streaks below each drip edge.
   vec2 face=vec2(wp.x+wp.z,wp.y);
   float footprint=max(fwidth(face.x),fwidth(face.y));
   float chalk=(hash(floor(face*11.75))-.5)*(1.-smoothstep(.038,.263,footprint));
   float undercoat=(hash(floor(face*vec2(2.45,3.07)))-.5)*(1.-smoothstep(.175,.56,footprint));
   float streak=hash(vec2(floor(face.x*6.389),v*2.));
   float stain=v!=0.?1.-smoothstep(.017,.26+streak*streak*1.68,max(0.,abs(v)-wp.y)):0.;
   float edge=stain*(.028+.136*streak)*(1.-smoothstep(.15,.67,footprint));
   float wear=v<0.?.314:1.;
   c*=1.+wear*vec3(chalk*.084+undercoat*.046-edge,chalk*.096+undercoat*.048-edge,chalk*.118+undercoat*.062-edge*.913);
   sn=ice*top*.91;
 }else if(k==61.){
   // 校园雪雕只在地面已有较厚积雪时出现，叶片和树枝保留原色。
   if(ice<.42)discard;
   c*=.956+.078*top;
 }else if(k==57.){
   // Loose leaves at the foot of a tree, clear again in winter.
   if(quarter<=1.5||quarter>=2.5)discard;
   c*=.914+.136*top;
 }else if(k==3.){
   win=step(.46,v);
   if(quarter>2.5)c*=vec3(1.11,1.16,1.17);
   c+=vec3(.058,.069,.074)*top;
 }else if(k==4.)lumin=1.;
 else if(k==5.||k==6.){
   if(ice>0.)sn=(k==5.?(.10+top*.89):top*.885)*ice;
 }else if(k==7.){water=1.;if(quarter>2.5)c*=vec3(1.3,1.09,1.07);}
 else if(k==37.){
   // 春藤垂花，夏秋只留叶梢。
   if(quarter>2.5)discard;
   if(quarter>.5)c=foliage(.20+v*.36)*(.8+.21*v);
 }else if(k==38.||k==39.){
   if(quarter>2.5||k==39.&&(quarter<.5||quarter>1.5))discard;
   if(k==38.&&v==1.75&&quarter<.5)discard;
   if(k==38.&&v<-.5){
    // Small folded leaves, open along one radius. Group 1 overwinters
    // as stalks, group 2 fills in behind it and group 3 peaks in July.
    if(v< -1.5&&(quarter<.5||(v< -2.5&&quarter>1.5)))discard;
    vec2 q=st*2.-1.;
    float r=length(q);
    float a=atan(q.y,q.x+.0001);
    float detail=1.-smoothstep(.039,.23,max(fwidth(q.x),fwidth(q.y)));
    float scallop=.954+detail*(.031*cos(a*11.+.617)+.012*sin(a*5.));
    if(r>scallop||(q.x>.089&&abs(q.y-.033)<q.x*.127))discard;
    float vein=abs(sin(8.*a+r*.317))*r;
    float bright=1.-smoothstep(.009,.087,vein);
    c*=.975+.09*dot(q,vec2(.713,-.684));
    c+=vec3(.064,.081,.026)*detail*(bright+.82*smoothstep(.79,.96,r));
    if(quarter<.5)c=mix(c,vec3(.503,.707,.263),.187);
    if(quarter>1.5)c=mix(c,vec3(.62,.47,.215),v< -1.5?.227:.496);
   }else if(k==38.&&v>=2.){
    // Irregular edges and light tips on the climbing ivy. At distance
    // the broken silhouette resolves to the colour of the whole clump.
    vec2 p=vec2(abs(n.x)>.7?wp.z:wp.x,abs(n.y)>.7?wp.z:wp.y)*vec2(7.5,9.25);
    float f=1.-smoothstep(.25,1.24,max(fwidth(p.x),fwidth(p.y)));
    float g=hash(floor(p)+v*11.);
    if(f*max(abs(st.x-.5),abs(st.y-.5))>.386+.152*g)discard;
    c*=1.+f*.457*(g-.5);
    if(quarter>1.5)c=mix(c,vec3(.63,.258,.106),.297+.44*fract(v));
   }else if(quarter>1.5)c=mix(c,vec3(.62,.47,.25),.57);
 }else if(k==24.){
   // Stepped white jets. Water rests in the basin in winter.
   if(quarter>2.5)discard;
   float t=floor(time*12.);
   vec2 grid=floor(st*vec2(6.,28.));
   float f=hash(grid-vec2(0.,t+floor(v*43.)));
   float column=abs(st.x-.5);
   if(st.y>.86+.085*sin(t*.47+v*11.)+.1*f||column>mix(.18,.48,f)-.11*st.y)discard;
   water=1.;
   c*=.88+.25*f;
   lumin=.04+.23*f;
 }else if(k==8.){lumin=.18;}
 #ifdef LANDING
 else if(k==93.){
   // 情人坡。磨浅的草皮、脚印和花瓣都取地表坐标，远处退成连续色块。
   vec2 p=wp.xz-vec2(64.,-290.);
   vec2 size=fwidth(p);
   float px=max(size.x,size.y);
   float tip=1.-smoothstep(.086,.32,px);
   float pixel=hash(floor(p*8.375));
   float tuft=hash(floor(p*1.746));
   float patchwork=hash(floor((p+vec2(.18,1.33))* .541));
   float fleck=(tuft-.5)*.475*(1.-smoothstep(.31,1.14,px))+(pixel-.5)*tip;
   float t=clamp((p.x+34.95)/15.40,0.,1.);
   float stair=abs(p.y-(4.895-6.414*t+.123*sin(t*10.)));
   float track=1.-smoothstep(.571,1.244,stair+fleck*.513);
   track*=1.-smoothstep(-19.37,-13.57,p.x);
   float trail=abs(p.x-13.8+(p.y+13.)*.647);
   float line=(1.-smoothstep(.095,.73,trail+fleck*.34))*(1.-smoothstep(-13.,-10.107,p.y));
   float shoulder=1.-smoothstep(0.,4.6,abs(p.x-18.-sin(p.y*.35)*2.03));
   float scuff=1.-smoothstep(.33,3.6,abs(p.y+8.76+sin(p.x*.658)*1.21));
   float wear=smoothstep(5.21,5.80,wp.y)*(.092+.325*shoulder+.174*scuff+.118*patchwork);
   float soil=smoothstep(.289,.847,wear+fleck*.604)*.823+wear*.446;
   float shade=smoothstep(21.,28.,p.x);
   c=quarter<.5?vec3(.514,.699,.323):quarter<1.5?vec3(.437,.658,.247):
     quarter<2.5?vec3(.618,.691,.328):vec3(.717,.673,.469);
   c*=.972+patchwork*.066+fleck*.162;
   vec2 uv=vec2(.5)+(wp.xz-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
   vec3 turf=texture2D(tLand,uv).rgb;
   turf*=quarter<.5?vec3(.962,1.09,1.16):quarter<1.5?vec3(.801,.99,1.12):
     quarter>2.5?vec3(1.115,.952,1.045):vec3(1.);
   c=mix(turf,c,smoothstep(.0,.982,wp.y));
   c=mix(c,vec3(.385,.399,.229)+fleck*.141,shade*.754);
   c=mix(c,vec3(.788,.711,.523)+fleck*.196,clamp(max(max(track*.973,line*.63),soil),0.,1.));
   if(quarter<.5){
    float petal=step(.921,pixel)*tip*shade*smoothstep(.18,.67,tuft);
    c=mix(c,vec3(1.,.864,.853),petal*.914);
   }
   woodSurface(c,uv,true,0.);
   sn=ice*.961;
 }
 #endif

else if(k==107.){
   // Sawn granite with actual chamfered edges. High frequencies vanish
   // when the entire paving stone occupies a few pixels on the map.
   float w=max(fwidth(wp.x),fwidth(wp.z));
   float dust=hash(floor(wp.xz*17.9))-.5;
   float mixin=hash(floor(wp.xz*5.26)+v)-.5;
   float pore=1.-smoothstep(.017,.09,w);
   c*=1.+dust*.136*pore+mixin*.044*(1.-smoothstep(.16,.492,w));
   c*=1.-.181*wet;
   vec2 uv=vec2(.5)+(wp.xz-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
   woodSurface(c,uv,true,0.);
   sn=top*.91*ice;
 }
 else if(k==10.){
   if(quarter>2.5)c*=vec3(1.115,.952,1.045);
   if(ice>0.)c=mix(c,vec3(.82,.91,.955),ice);
   // The grass terraces on Cherry Hill rise above the main terrain.
   if(top>.91&&wp.y>0.&&wp.y<6.1){
     vec2 uv=vec2(.5)+(wp.xz-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
     woodSurface(c,uv,true,0.);
   }
 }
 else if(k==11.||k==12.||k==46.||k==68.){
   // Horizontal brick courses, or larger ashlar panels.
   bool brick=k!=12.;
   // The red-brick halls use much finer, darker mortar. World-space courses
   // line up around corners, including the curves built out of separate voussoirs.
   vec2 face=vec2(abs(n.x)>.65?wp.z:wp.x,wp.y);
   vec2 a=face*(k==68.?vec2(2.616,6.632):k==46.?vec2(2.818,7.8125):brick?vec2(1.45,3.54):vec2(.486,1.14));
   float dd=max(fwidth(a.y),fwidth(a.x));
   if(brick)a.x+=.5*mod(floor(a.y),2.);
   float speckle=hash(floor(a))-.5;
   float t=1.-smoothstep(.23,1.03,dd);
   float grout=max(joint(a.x,brick?.024:.011),joint(a.y,brick?.048:.02));
   c*=1.+t*speckle*(brick?.22:.071);
   if(k==68.){
     float weathered=hash(floor(a*vec2(.194,.126)))-.5;
     float pore=hash(floor(face*32.))-.5;
     float seam=max(joint(a.x,.026),joint(a.y,.037));
     c*=1.+.074*weathered*(1.-smoothstep(1.,3.,dd))+.124*pore*(1.-smoothstep(.04,.176,dd));
     c*=.923+.077*smoothstep(.11,1.69,wp.y);
     c=mix(c,vec3(.745,.676,.566),.293*seam*(1.-top));
    }else c=mix(c,brick?mix(c,vec3(.85,.79,.694),.27):c*.87,grout*(1.-top));
   if(k==12.&&v<-.1&&top>.8){
     // A negative value is the number of paving tiles per unit. Work on the
     // stone surface itself, with the joints fading below one screen pixel.
     vec2 grid=wp.xz*(-v)+vec2(.5,.154);
     float fw=max(fwidth(grid.x),fwidth(grid.y));
     float mortar=max(joint(grid.x,.018),joint(grid.y,.018));
     c*=1.+(1.-smoothstep(.16,.92,fw))*((hash(floor(grid))-.5)*.089-.195*mortar);
   }
   if(k==46.&&top<.5){
    // Two terracotta courses set into the grey brick of the Law School.
    float q=(wp.y-1.59)/1.536;
    float band=joint(q,.018);
    if(q>6.&&q<6.66)c=mix(c,vec3(.79,.502,.314),.76);
    band=max(band,joint(q-.661,.016)*step(6.,q)*step(q,7.));
    c=mix(c,vec3(.87,.825,.734),.785*band);
   }
   sn=top*.87*ice;
 }else if(k==49.){
   // Weathered roof membranes. At distant zoom the repair seams and
   // gravel disappear before the larger changes in colour.
   vec2 p=st*panelSize+vec2(id.x*.818,id.x*1.972);
   vec2 px=fwidth(p);
   float stepSize=max(px.x,px.y);
   vec2 a=p*vec2(.36,.86);
   a.x+=.48*mod(floor(a.y),2.);
   float nearFade=1.-smoothstep(.119,.639,stepSize);
   float farFade=1.-smoothstep(.362,1.693,stepSize);
   float mottle=hash(floor(a))-.5;
   float stain=hash(floor(p*vec2(.286,.256)))-.5;
   float fine=hash(floor(p*2.55))-.5;
   float seam=max(joint(a.y,.014),.48*joint(a.x,.011));
   float value=(stain*.076*farFade+(.123*mottle-.06*seam+.036*step(.46,abs(mottle)))*nearFade
       +fine*.128*(1.-smoothstep(.08,.32,stepSize)))*top;
   c*=1.+value;
   sn=ice*(.1+.89*top);
 }else if(k==50.){
   // White ceramic screen on the ends of the south residences at Wujiang.
   vec2 p=vec2(abs(n.x)>.66?wp.z:wp.x,wp.y)*vec2(4.19,6.63);
   float fade=1.-smoothstep(.19,.89,max(fwidth(p.x),fwidth(p.y)));
   p.x+=.5*mod(floor(p.y),2.);
   vec2 q=abs(fract(p)-.5);
   float open=step(.66,hash(floor(p)));
   float slot=1.-smoothstep(.213,.353,max(q.x,.814*q.y));
   c*=.984+fade*(.016-.302*open*slot-.064*joint(p.y,.018));
   sn=top*.72*ice;
 }else if(k==51.||k==54.||k==55.){
   // Fangta residences. Aluminium sliding windows with transoms. Ground
   // floor bars fade below pixel size, keeping the far wall quiet on turns.
   float seed=abs(v),u=st.x,y=st.y;
   float count=k==55.?2.:max(2.,floor(panelSize.x*1.26+.54));
   float end=max(joint(u,.018),joint(y,.022));
   float divider=max(joint(u*count,.024)*(k==55.?1.-step(.743,y):1.),joint(y-.732,.015));
   float frame=max(end,divider);
   float fringe=mix(u,1.-u,step(.5,seed));
   float nearFade=1.-smoothstep(.041,.22,fwidth(u));
   float blind=step(.41,fract(seed*4.73))*smoothstep(.695,.748,fringe)*(1.-step(.724,y))*nearFade;
   vec3 linen=mix(vec3(.486,.578,.611),vec3(.861,.799,.713),fract(seed*5.12));
   c*=.874+.21*y+.15*step(.72,y);
   c=mix(c,linen*(1.-.169*joint(fringe*16.,.16)),blind*.89);
   vec3 metal=k==54.?vec3(.361,.201,.182):k==55.?vec3(.182,.199,.202):vec3(.74,.764,.746);
   c=mix(c,metal,.932*frame);
   float bars=step(v,-.001)*max(joint(u*floor(panelSize.x*5.7+.5),.066),max(joint(y-.277,.011),joint(y-.656,.011)));
   c=mix(c,vec3(.228,.205,.179),bars*.91);
   win=(1.-max(bars,frame))*step(.481,seed)*(.853-.243*blind);
 }else if(k==48.){
   // Glazed ivory facing tiles, finer than the ashlar plinth. Fade to a solid tone in plan view.
   vec2 grid=vec2(abs(n.x)>.66?wp.z:wp.x,wp.y)*vec2(2.994,5.116);
   float att=1.-smoothstep(.22,.819,max(fwidth(grid.y),fwidth(grid.x)));
   float grout=max(.66*joint(grid.x,.024),joint(grid.y,.034));
   c*=1.+att*(.057*(hash(floor(grid))-.5)-.213*grout)*(1.-top);
   sn=ice*top*.86;
 }else if(k==22.){
   // Staggered, irregular fieldstones in the old gymnasium's walls.
   vec2 uv=vec2(abs(n.x)>.65?wp.z:wp.x,wp.y)*vec2(2.79,4.43);
   float detail=1.-smoothstep(.24,1.35,max(fwidth(uv.x),fwidth(uv.y)));
   uv.x+=.51*mod(floor(uv.y),2.)+.22*hash(vec2(floor(uv.y),1.));
   vec2 cell=floor(uv),p=fract(uv)-.5;
   float seed=hash(cell);
   float b=length(p*vec2(.96+seed*.19,.93));
   float rim=smoothstep(.39,.54,b+hash(cell+floor(p*3.))*.087);
   c*=1.+detail*((seed-.43)*.56+.38*p.y-.44*rim);
   c.r+=detail*(hash(cell+3.)-.5)*.085;
   sn=top*.63*ice;
 }else if(k==13.){
   float uv=abs(n.x)>.68?wp.z:wp.x;
   if(n.y>.9)uv=abs(v)>.5?wp.z:wp.x;
   float tile=uv*2.55;
   float d=fwidth(tile);
   c*=1.+(hash(vec2(floor(tile),floor(wp.y*1.18)))-.5)*.102*(1.-smoothstep(.18,.83,d));
   c*=1.+joint(tile,.081)*.118-joint(tile+.144,.054)*.16;
   sn=ice*(.10+.89*top);
 }else if(k==14.||k==15.){
   // Painted sash windows and continuous curtain walls have different mullions.
   bool sash=k==14.;
   vec2 m=max(vec2(1.),floor(panelSize/(sash?vec2(1.12,3.18):vec2(2.32,3.93))+.48));
   vec2 p=st*m;
   vec2 d=fract(p);
   float frame=max(joint(p.x,sash?.022:.018),joint(p.y,sash?.031:.029));
   if(sash)frame=max(frame,joint(p.y+.234,.014));
   float piece=hash(floor(p)+fract(v)*129.);
   float fade=1.-smoothstep(.10,.53,max(fwidth(p.x),fwidth(p.y)));
   c*=1.+fade*(.15*(piece-.5)+.105*floor(d.y*5.)*.25);
   c+=vec3(.023,.026,.025)*max(0.,n.z+.35);
   if(quarter>2.5)c*=vec3(1.1,1.14,1.16);
   c=mix(c,sash?vec3(.84,.877,.835):vec3(.226,.308,.328),frame*(sash?.78:.83));
   win=step(.52,fract(v+piece*.16))*(1.-frame)*(sash?.81:.57);
 }else if(k==30.){
   // White paired casements with a transom. At street level the steel
   // security grille fades to a dark pane when its bars become subpixel.
   float up=step(.77,st.y);
   float frame=max(max(joint(st.x,.025),joint(st.y,.024)),max(joint(2.*st.x,.028),joint(st.y-.767,.018)));
   float blind=step(.485,v)*step(st.y,.769);
   c=mix(c,vec3(.21,.31,.475),.66*blind);
   c+=(.095*step(.5,st.x)-.032)*st.y+.031*smoothstep(.26,.9,fract(st.x*7.))*blind;
   c=mix(c,vec3(.804,.821,.806),frame);
   if(v<0.){
     float m=st.x*max(4.,floor(panelSize.x*5.47));
     float fade=1.-smoothstep(.19,.80,fwidth(m));
     float grate=max(joint(m,.092),joint(st.y-.442,.009));
     c=mix(c,vec3(.447,.471,.475),grate*fade);
   }
   win=(1.-frame)*step(.67,abs(v))*(.69+.16*up);
 }else if(k==28.){
   // Steel laboratory casements, operable vent across the bottom.
   float rim=max(joint(st.x,.046),joint(st.y,.027));
   float f=max(rim,joint(st.y-.246,.024));
   c*=.945+.109*st.y+step(st.y,.235)*step(.55,v)*.211;
   c=mix(c,vec3(.252,.305,.33),f);
   win=(1.-f)*step(.57,v)*.82;
 }else if(k==29.){
   float p=st.y*floor(panelSize.y*4.46+.6);
   float d=1.-smoothstep(.25,.77,fwidth(p));
   c*=1.+d*(.43*smoothstep(.31,.79,fract(p))-.21);
   c=mix(c,vec3(.79,.763,.695),max(joint(p,.109),joint(st.x,.045)));
 }else if(k==31.){
   // Glazed solar collectors on the sloped roofs of the east residences.
   if(n.y>.7){
    vec2 p=st*max(vec2(1.),floor(panelSize*vec2(.87,.726)+.5));
    float frame=max(joint(p.x,.046),joint(p.y,.042));
    float sizeFade=1.-smoothstep(.14,.68,fwidth(p.y));
    c+=vec3(.123,.107,.083)*st.x;
    c+=vec3(.078)*sizeFade*(hash(floor(p))-.5);
    c=mix(c,vec3(.148,.224,.269),.91*frame);
    c+=vec3(.164,.127,.131)*joint(p.y-.057,.018);
   }else c*=.62;
}else if(k==32.){
   // Hongyuan, 2019. A single transom over three panes, or two in the
   // narrower stair windows. Light curtains are behind the turquoise frame.
   float u=st.x;
   float frame=max(joint(u,.023),joint(st.y,.019));
   float m=panelSize.x<1.235?joint(u-.5,.022):max(joint(u-.297,.013),joint(u-.703,.013));
   frame=max(frame,max(joint(st.y-.729,.016),m));
   float d=abs(u-.5);
   float fall=1.-smoothstep(.031,.146,fwidth(u));
   float curtainX=mix(1.-u,u,step(.5,v));
   float fold=joint(curtainX*17.5,.146)*.16+.024;
   float curtain=step(.317,fract(v*6.549))*smoothstep(.781,.835,curtainX)*fall;
   vec3 linen=mix(vec3(.572,.652,.615),vec3(.821,.827,.788),fract(v*4.19));
   vec3 glass=c*(.874+.253*st.y+.12*step(.207,d));
   glass+=vec3(.019,.041,.027)*step(.84,st.y);
   // Narrow strips of sky in the static upper panes. The pivoting
   // sashes below catch a larger patch as their normals turn.
   if(roaming>.5){
    vec3 view=reflect(normalize(wp-cameraPosition),n);
    float breeze=abs(view.y);
    float gleam=smoothstep(.14,.63,breeze)*(.72+.28*step(.736,st.y));
    glass=mix(glass,vec3(.39,.493,.471),gleam*.29*(1.-night));
    glass*=.949+step(.727,st.y)*.098;
   }
   glass=mix(glass,linen*(1.-fold),curtain*.88);
   float strip=step(.54,v)*joint(st.y-.856,.007)*(1.-smoothstep(.266,.286,d))*fall;
   glass+=vec3(.451,.582,.543)*strip;
   vec3 trim=vec3(.065,.462,.458)*(.967+.18*st.y);
   c=mix(glass,trim,frame);
   c+=vec3(.042,.068,.061)*joint(st.y-.706,.006);
   win=(1.-frame)*step(.44,v)*(.804-.22*curtain);
 }else if(k==58.){
   vec3 view=reflect(normalize(wp-cameraPosition),n);
   float tilt=clamp(view.y+.416*(v-.645),0.,1.);
   float sky=smoothstep(.282,.723,tilt);
   c=mix(c*.704,vec3(.897,.954,.944),sky*.856*(1.-night));
 }else if(k==33.){
   // Small ash-grey stretcher bricks, closer spaced than the older red halls.
   vec2 p=vec2(abs(n.x)>.65?wp.z:wp.x,wp.y)*vec2(3.418,9.895);
   float fade=1.-smoothstep(.281,1.08,max(fwidth(p.x),fwidth(p.y)));
   vec2 row=vec2(p.x+.5*mod(floor(p.y),2.),p.y);
   float v0=hash(floor(row))-.5;
   float jointLine=max(joint(row.x,.021),joint(row.y,.045));
   c*=1.+(.286*v0+.037*(hash(floor(row*.226))-.5))*fade;
   c=mix(c,vec3(.709,.706,.686),jointLine*fade*.502);
   sn=top*.85*ice;
}else if(k==40.){
   // Timber lattice, with a much smaller module underneath the rolled eaves.
   vec2 p=st*max(vec2(1.),floor(panelSize*vec2(5.94,5.662)+.5));
   float bar=max(joint(p.x,.082),joint(p.y,.071));
   float frame=joint(st.x*max(1.,floor(panelSize.x*1.33+.294)),.027);
   vec3 wood=vec3(.246,.132,.084);
   if(v>.985){
    float cap=joint(st.x*max(1.,floor(panelSize.x*3.75)),.293);
    c=mix(c*.541,vec3(.587,.533,.47),cap*.703);
   }else{
    float cross=max(bar,frame);
    c=mix(c*vec3(1.42,1.497,1.58),wood,cross);
    win=(1.-cross)*(.19+.331*v);
   }
 }else if(k==42.){
   // Overlapping clapboards on the white piano cottages. The joint
   // dissolves at distance so the rows cannot alias against one another.
   float course=(wp.y-.277)*6.279;
   float fade=(1.-smoothstep(.09,.405,fwidth(course)))*(1.-top);
   c*=1.+(.035*(fract(course)-.47)-.228*joint(course,.032)+.055*joint(course+.102,.047))*fade;
   sn=ice*top*.86;
 }else if(k==43.){
   vec2 cell=st*panelSize*3.61;
   vec2 q=vec2(cell.x+cell.y,cell.x-cell.y);
   float fret=max(joint(q.x,.069),joint(q.y,.069));
   float edge=max(fwidth(q.x),fwidth(q.y));
   c*=mix(.98,1.88,fret) * mix(1.,1.24,smoothstep(.106,.394,edge));
   sn=ice*top*.52;
 }else if(k==41.){
   // A star chart under the central bay. Concentric rings are drawn in local UVs.
   vec2 u=(floor(st*172.)+.5)/172.-.5;
   float ring=length(u),spoke=atan(u.x,u.y+.0001)/6.283185;
   float m=0.;
   for(int j=0;j<5;j++)m=max(m,1.-smoothstep(.00215,.0042,abs(ring-.095-.082*float(j))));
   vec2 dotp=floor(u*83.);
   float star=step(.969,hash(dotp))*step(length(fract(u*83.)-.5),.283);
   float minor=step(.311,ring)*step(ring,.415)*step(abs(fract(spoke*24.)-.5),.019);
   float a=max(max(m*.82,minor),star*.869);
   c=mix(c*(1.24-.414*ring),vec3(.99,.84,.537),a);
   lumin=.535+.426*a;
 }else if(k==36.){
   // Boyuan's painted frames. The upper lights span pairs of narrow leaves.
   float count=max(2.,floor(panelSize.x*.719+.39));
   vec2 p=st*vec2(count,1.);
   float edge=max(joint(st.x,.022),joint(st.y,.024));
   float lite=max(joint(p.x,.041),joint(p.y-.687,.023));
   float lower=1.-step(.686,p.y);
   float bars=max(lite,lower*joint(p.x*2.,.055));
   bars=max(bars,lower*max(joint(p.y-.236,.007),joint(p.y-.49,.008)));
   float soft=1.-smoothstep(.103,.47,fwidth(p.x));
   float f=hash(vec2(floor(p.x),floor(v*118.)));
   c*=1.+soft*(.214*(f-.542)+.146*floor(p.y*5.)/4.);
   float cloth=smoothstep(.658,.934,p.x/count)*step(.463,f)*soft;
   c=mix(c,mix(vec3(.802,.772,.704),vec3(.733,.536,.564),step(.61,v)),.832*cloth);
   c+=vec3(.356,.442,.412)*joint(p.y-.832,.006)*step(.781,v)*soft;
   float frame=max(bars,edge);
   c=mix(c,vec3(.609,.276,.192)*(.87+.279*p.y),frame);
   win=(1.-frame)*step(.498,v)*(.769-.229*cloth);
 }else if(k==27.){
   // Steel casements of the older classrooms. The narrow fanlights and
   // lower rails recede separately when the camera pulls back.
   float count=max(2.,floor(panelSize.x*1.69+.52));
   vec2 p=vec2(st.x*count,st.y);
   float edge=max(joint(st.x,.032),joint(p.y,.036));
   float transom=joint(p.y-.769,.018);
   float bars=max(joint(p.x,.034),transom);
   bars=max(bars,max(joint(p.y-.612,.012),joint(p.y-.215,.012)));
   float part=hash(vec2(floor(p.x),floor(v*99.)));
   float fade=1.-smoothstep(.14,.65,fwidth(p.x));
   c*=1.+fade*(.21*(part-.5)+.135*floor(p.y*4.)/3.);
   float curtain=step(.805,part)*step(.25,v);
   c=mix(c,vec3(.609,.661,.646),.39*curtain);
   float metal=max(edge,bars);
   c=mix(c,vec3(.164,.268,.235),.92*metal);
   c+=vec3(.146,.161,.124)*joint(p.y-.754,.006);
   win=(1.-metal)*(.65+.15*part)*step(.5,v);
 }else if(k==16.||k==17.){
   float cell=floor(v+.5);
   float rows=float(textureSize(tLetters,0).y)/64.;
   vec2 tx=(vec2(mod(cell,32.),rows-1.-floor(cell/32.))+st)/vec2(32.,rows);
   float glyph=texture2D(tLetters,tx).a;
   if(glyph<.36||panelSize.x<0.)discard;
   if(k==17.)lumin=.92;
 }else if(k==35.){
   // A negative variant is the finer square ball net. Keep all chain-link variants as diamonds.
   vec2 q=st*panelSize*mix(3.16,5.45,abs(v));
   vec2 grid=v<0.?q:vec2(q.x+q.y,q.x-q.y);
   vec2 w=fwidth(grid);
   float farFade=1.-smoothstep(.089,.245,max(w.x,w.y));
   float edge=min(abs(fract(grid.x)-.5),abs(fract(grid.y)-.5));
   if(v<0.){
     vec2 weft=abs(fract(grid)-.5)/max(vec2(.029),w*.493);
     edge=.047*min(weft.x,weft.y);
     farFade=1.-smoothstep(.171,.203,max(w.x,w.y));
   }
   if(top>.1||panelSize.x<.05||edge>=.047*farFade)discard;
 }else if(k==53.){
   // Playground markings are painted onto a single surface. Filter the circles and
   // the dots separately so they stay still at a shallow pedestrian camera angle.
   vec2 q=vec2(wp.x+89.281,-394.129-wp.z);
   float r=length(q);
   float dr=max(.012,.53*fwidth(r));
   vec3 blue=vec3(.115,.245,.58);
   float lightRing=1.-smoothstep(1.17-dr,1.17+dr,r)
     +smoothstep(2.68-dr,2.68+dr,r)-smoothstep(4.13-dr,4.13+dr,r);
   vec3 paint=mix(blue,vec3(.119,.473,.86),lightRing);
   float a=atan(q.y,q.x+.0001);
   vec2 p=vec2((fract(a*3.8197186+.5)-.5)*1.239,r-4.711);
   float dots=1.-smoothstep(.082-dr,.082+dr,length(p));
   paint=mix(paint,vec3(.939,.943,.912),dots*(1.-smoothstep(.11,.33,dr)));
   // The striped apron and the strip by the trees belong to the same mat.
   vec2 aa=max(vec2(.008),.53*fwidth(q));
   float stripe=abs(fract((q.y-6.)*.943)-.5);
   float zone=max(abs(q.x-.58)-1.502,abs(q.y-9.18)-3.228);
   float pad=(1.-smoothstep(-dr,dr,zone))*(1.-smoothstep(.227-aa.y,.227+aa.y,stripe));
   c=mix(c,vec3(.526,.502,.474),.583*pad*top*(1.-smoothstep(.086,.398,aa.y)));
   float arc=length(q-vec2(5.951,8.346));
   float da=max(.012,.53*fwidth(arc));
   float line=(1.-smoothstep(.029-da,.029+da,abs(arc-1.73)))*(1.-smoothstep(.042,.213,da));
   float guide=max(abs(q.y-6.823)-.029,-q.x+.183);
   line=max(line,(1.-smoothstep(-aa.y,aa.y,guide))*(1.-smoothstep(.04,.146,aa.y)));
   vec2 stud=vec2((fract(q.x*.655+.5)-.5)*1.527,q.y-6.216);
   line=max(line,(1.-smoothstep(.061-dr,.061+dr,length(stud)))*(1.-smoothstep(.072,.26,dr)));
   c=mix(c,vec3(.944,.926,.86),line*top);
   float border=max(abs(q.x-(4.89+.246*sin(q.y*.926)))-.422,abs(q.y+4.128)-5.876);
   c=mix(c,blue,(1.-smoothstep(-aa.x,aa.x,border))*top);
   c=mix(c,paint,(1.-smoothstep(5.587-dr,5.587+dr,r))*top);
   c+=.018*(hash(floor(wp.xz*6.))-.5);
   if(wet>0.)c*=1.-.135*wet;
   sn=top*.62*ice;
 }else if(k==52.){
   // Uprights between the brick piers. Reject edge faces and subpixel pickets.
   float px=st.x*max(2.,floor(panelSize.x*mix(4.06,5.13,v)+.5));
   float bar=1.-smoothstep(.149,.473,fwidth(px));
   if(abs(n.y)>.48||panelSize.x<.1||abs(fract(px)-.5)>.127*bar)discard;
   c*=.81+.23*st.y;
 }else if(k==25.){
   // Open balustrade. At map scale the handrail alone defines its edge.
   float x=st.x*max(1.,floor(panelSize.x*4.35));
   if(fwidth(x)>.55||abs(fract(x)-.5)>.105)discard;
   sn=top*.81*ice;
 }else if(k==18.){
   vec2 p=st*max(vec2(1.),floor(panelSize*vec2(2.57,.87)));
   float gap=max(joint(p.x,.101),joint(p.y,.054));
   c=mix(c*.73,c*1.24,gap);
   sn=top*.66*ice;
 }else if(k==60.){
   // Bent double glazing on the lotus library. The slab edges, mullions
   // and the lobby behind the middle panes stay registered with the skin.
   vec2 d=vec2(st.x*1.0,st.y);
   vec3 reflected=reflect(normalize(wp-cameraPosition),n);
   float gleam=smoothstep(-.12,.82,reflected.y);
   float pane=hash(vec2(floor(v*91.),floor(v*113.5)));
   float lobby=(1.-smoothstep(4.05,5.6,abs(wp.x)))*(1.-smoothstep(17.,23.6,wp.y));
   c=c*(.98+.066*floor(st.y*3.)+.104*(pane-.57));
   c=mix(c,vec3(.54,.81,.89),(.103+.327*gleam+.088*step(.86,st.y))*(1.-night));
   c*=1.-.195*lobby;
   float storey=(wp.y-7.871)/3.963;
   float wing=smoothstep(6.34,7.35,abs(wp.x));
   float fl=fract(storey);
   float deepFrame=smoothstep(.715,.931,fl)*(1.-step(.971,fl));
   float soffit=1.-smoothstep(.019,.098,abs(fl-.521));
   c=mix(c,vec3(.064,.157,.179),.432*lobby*deepFrame+.194*wing);
   c=mix(c,vec3(.58,.781,.728),(.111+.359*lobby)*soffit);
   c+=vec3(.068,.089,.084)*step(3.,storey)*(1.-wing);
   c+=vec3(.097,.143,.13)*(1.-wing)*smoothstep(4.58,6.98,storey);
   c*=1.-.317*step(1.03,storey)*step(7.81,abs(wp.x))*step(abs(wp.x),8.396);
   c=mix(c,vec3(.168,.273,.29),.84*max(joint(d.y,.021),joint(d.x,.022)));
   float rail=max(joint(st.y-.42,.054),joint(st.y-.93,.018));
   c=mix(c,vec3(.154,.245,.247),.69*rail*lobby);
   c+=vec3(.09,.131,.169)*step(.91,st.y)*gleam;
   win=(1.-rail*lobby)*step(.372,pane)*.376;
 }else if(k==23.){
   // Horizontal metal brise-soleil over the glazed reading rooms.
   float h=st.y*10.;
   float blade=joint(h,.206);
   float pier=joint(st.x*3.,.025);
   float f=1.-smoothstep(.17,.75,fwidth(h));
   float light=hash(vec2(floor(st.x*3.),v*100.));
   vec3 g=mix(c*.86,c*1.15,light);
   float cover=mix(.42,blade,f);
   c=mix(g,vec3(.89,.887,.818),max(cover,pier));
   win=step(.44,fract(light+.7*v))*(1.-cover)*.69;
   sn=top*.7*ice;
 }else if(k==21.){
   // Alternating folds of the Dushuhu sports centre's perforated skin.
   float u=mix(st.x,1.-st.x,mod(v,2.));
   float f=(floor(v*.5)+st.y)/3.;
   // The panels have a fine rectangular perforation grid. Thin aluminium
   // mullions remain legible after the holes fade in a distant view.
   vec2 panel=vec2(u*2.,st.y*2.);
   float bar=max(joint(panel.x,.022),joint(panel.y,.013));
   float salt=hash(floor(panel)+vec2(floor(v*.5)*3.,floor(wp.x*.17+wp.z*.17)));
   float tone=.89+.057*mod(v,2.)+salt*.095;
   vec2 p=panel*vec2(6.,10.);
   float aa=max(fwidth(p.x),fwidth(p.y));
   float holes=(1.-smoothstep(.192,.314,length(fract(p)-.5)))*(1.-smoothstep(.19,.93,aa));
   c=mix(mix(vec3(.30,.36,.388),vec3(.984,.992,.999),f),c,.194)*tone;
   c=mix(c,vec3(.903,.942,.948),bar*.88)*(1.-.264*holes);
   sn=ice*(top*.84+.09);
 }else if(k==78.){
   // 莘园餐厅。灯膜朝下，云朵、青山和木格栅都沿着实际吊顶分带。
   vec2 pos=vec2(wp.z+453.,79.-wp.x);
   if(n.y<-.7&&v<1.5){
    vec2 a=floor(pos*18.)/18.;
    if(v<.5){
     vec2 p=a*vec2(.81,.733);
     vec2 f=fract(p),g=f*f*(3.-2.*f),b=floor(p);
     float vapour=mix(mix(hash(b),hash(b+vec2(1.,0.)),g.x),mix(hash(b+vec2(0.,1.)),hash(b+vec2(1.,1.)),g.x),g.y);
     vapour+=.168*hash(floor(a*4.));
     c=mix(vec3(.167,.462,.832),vec3(.423,.739,.964),.4+.28*sin(a.x*2.5-a.y*.471));
     c=mix(c,vec3(.994,.993,.998),.953*smoothstep(.598,.941,vapour));
    }else{
     float shore=st.x+.076*sin(pos.y*2.452)+.09*sin(pos.y*.857);
     float range=shore+.12*sin(pos.y*1.852+.553);
     float hill=1.-smoothstep(.1,.28,range);
     float wash=1.-smoothstep(.451,.671,shore);
     c=mix(vec3(.992,.976,.864),vec3(.65,.811,.964),wash*.88);
     c=mix(c,vec3(.187,.321,.579),.822*hill+.716*(1.-smoothstep(.003,.094,abs(shore-.448))));
    }
   }else if(v>2.5&&n.y<-.6){
     float x=pos.x*6.53;
     float fade=1.-smoothstep(.174,.874,fwidth(x));
     c*=.829+.07*hash(vec2(floor(x),floor(pos.y*.313)))*fade+(.133-.669*joint(x,.093))*fade;
   }else if(v>1.5&&v<2.5){
     vec2 p=st-.5;
     float rib=joint(4.*p.x,.027);
     c*=1.-.257*rib;
     float lotus=length((p-vec2(.01,.056))*vec2(1.,1.46));
     c=mix(c,vec3(.849,.483,.523),.594*(1.-smoothstep(.06,.185,lotus)));
     c=mix(c,vec3(.487,.684,.418),.692*(1.-smoothstep(.087,.193,length((p+vec2(.23,.103))*vec2(.8,1.4)))));
   }
 }else if(k==79.&&n.y>.75){
   // 粗磨石面与上方灯膜的漫反射。靠墙和桌椅底部加深，避免家具像是悬空。
   vec2 p=vec2(wp.z+453.,79.-wp.x);
   vec2 tile=(p+.271)/1.421;
   float aa=max(fwidth(tile.x),fwidth(tile.y));
   float grain=(hash(floor(75.*p))-.5)*(1.-smoothstep(.006,.043,aa));
   float seam=max(joint(tile.x,.007),joint(tile.y,.007));
   c*=1.+(.033*(hash(floor(tile))-.5)-.173*seam)*(1.-smoothstep(.094,.39,aa))+.152*grain;
   vec3 r=reflect(normalize(wp-cameraPosition),n);
   vec2 s=p+vec2(r.z,-r.x)*(4.15/max(.064,r.y));
   float edge=min(min(14.4-abs(p.x),p.y+10.637),12.3-p.y);
   float shade=.193*(1.-smoothstep(.06,1.03,edge));
   if(v<.5){
    // 三列长桌和靠东墙的四人桌。南面排队区只在出餐台脚下压暗。
    float dx=min(min(abs(p.x+6.789),abs(p.x+1.649)),abs(p.x-6.989));
    float dz=min(abs(abs(p.y-.588)-3.77),abs(p.y+9.207)+1.1735);
    vec2 foot=max(vec2(dx-1.264,dz-2.223),vec2(0.));
    shade+=.271*(1.-smoothstep(.037,.796,length(foot)))+.179*(1.-smoothstep(.375,1.85,dx))*(1.-smoothstep(1.591,2.888,dz));
    shade+=.238*smoothstep(11.27,12.42,p.x)*(1.-smoothstep(9.72,10.18,p.y));
    float glow=(1.-smoothstep(.94,1.876,abs(fract((s.x-.741)/5.083+.5)-.5)*5.083))*(1.-smoothstep(9.4,12.8,abs(s.y)));
    c=mix(c,vec3(.898,.951,.998),.193*glow);
   }else{
    float dx=min(min(abs(p.x+6.961),abs(p.x+1.897)),min(abs(p.x-5.23),abs(p.x-10.812)));
    float dz=abs(fract((p.y+.117)/4.077+.5)-.5)*4.077;
    shade+=.352*(1.-smoothstep(.021,.736,length(max(vec2(dx-1.33,dz-1.178),vec2(0.)))))*((1.-smoothstep(8.461,9.52,abs(p.y)))*smoothstep(-6.81,-5.96,p.y));
   }
   c*=1.-min(.667,shade);
 }else if(k==80.&&abs(n.z)>.82){
   // 木椅背的竖孔。距离增大时并回木色，避免斜看成条纹。
   float slits=v<.5?5.:4.;
   vec2 p=vec2((fract(st.x*slits)-.5)/slits,max(0.,abs(st.y-.566)-.234));
   float fade=1.-smoothstep(.023,.14,fwidth(st.x));
   float d=length(p);
   c*=1.-.51*(1.-smoothstep(.026,.047,d))*fade;
   c*=.973+.037*hash(floor(st*vec2(22.,4.)))*fade;
   if(d<.021*fade)discard;
 }else if(k==117.){
   // The yield triangle and the back of the round mirror are cut from
   // real sign boards. The same shapes on the rear hide the support.
   if(panelSize.x<.15)discard;
   vec2 p=st-.5;
   float edge=v<.5?min(.498-p.y,(p.y+.5-1.963*abs(p.x))*.454):.498-length(p);
   float px=min(.036,max(fwidth(st.x),fwidth(st.y)));
   if(edge<.001)discard;
   if(v<.5){
    float inner=smoothstep(.077-px,.088+px,edge);
    c=mix(c,vec3(.993,.985,.934),inner);
    c=mix(c,vec3(.89,.837,.779),1.-smoothstep(.0,.019,edge));
   }else if(v>2.5){
    float aa=max(.002,px*.67);
    vec3 milk=vec3(.971,.961,.899),ink=vec3(.137,.145,.143);
    vec2 q=vec2(abs(p.x),p.y);
    float pane=max(q.x-.127-.521*(.154-q.y),abs(q.y-.093)-.061);
    float roof=max(q.x-.156-.462*(.173-q.y),abs(q.y-.113)-.086);
    float hood=max(q.x-.231,abs(q.y+.024)-.081);
    float tyre=max(abs(q.x-.166)-.039,abs(q.y+.117)-.047);
    float lamp=length(q-vec2(.162,-.025))-.029;
    float silhouette=min(tyre,min(hood,roof));
    silhouette=max(silhouette,-min(pane,lamp));
    float bar=abs(p.y+.812*p.x)-.045;
    float rim=smoothstep(-aa,aa,min(edge-.065,bar));
    c=mix(c,mix(ink,milk,smoothstep(-aa,aa,silhouette)),rim);
   }else if(v>1.5){
    vec3 reflected=reflect(normalize(wp-cameraPosition),normalize(n+vec3(p.y*.91,p.y*.76,p.x*-.91)));
    float sky=smoothstep(-.15,.13,reflected.y);
    c=mix(vec3(.408,.417,.373),vec3(.568,.717,.757),sky)+.151*sky*(1.-abs(p.y)*2.);
   }else c*=.877+.19*smoothstep(.025,.083,edge);
 }else if(k==118.){
   vec2 p=st*panelSize;
   float phase=(v>.5?p.y+.46:p.x-p.y*.571);
   float pitch=v>.5?.967:.289;
   float f=fract(phase/pitch),px=min(.243,fwidth(phase)*.521/pitch);
   float yellow=1.-smoothstep(.263-px,.263+px,abs(f-.5));
   float fade=smoothstep(.038,.198,fwidth(phase));
   c=mix(vec3(.115,.126,.132),c,mix(yellow,.52,fade));
 }else if(k==121.&&abs(n.y)<.63){
   // Continuous shaded windows. As the viewer moves across a set of panes
   // the sky stays continuous and the reflected grove slides past the mullions.
   vec3 view=normalize(mix(-vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z),wp-cameraPosition,roaming));
   vec3 ray=reflect(view,n);
   float mu=clamp(abs(dot(n,view)),.0,1.);
   float gloss=.282+.544*pow(1.-mu,3.4);
   vec2 ground=wp.xz+ray.xz*(13.82/max(.723,.975+ray.y*.457));
   vec2 uv=vec2(.5)+(ground-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
   vec2 crown=texture2D(tWood,uv).ba;
   float height=wp.y+ray.y*14.16;
   float foliage=smoothstep(.055,.39,crown.x)*(1.-smoothstep(8.1,13.93,height));
   float dapple=texture2D(tAggregate,ground/15.776).r-.5;
   float above=smoothstep(-.085,.213,ray.y);
   vec3 sky=mix(vec3(.441,.482,.494),vec3(.568,.731,.816),above);
   vec3 tree=quarter>2.5?vec3(.239,.307,.282):quarter>1.5?vec3(.321,.343,.193):vec3(.141,.304,.242);
   vec3 reflected=mix(sky,tree+.167*dapple,foliage*(.823+.26*dapple));
   float sunspot=.314*pow(clamp(dot(sunDir,ray),0.,1.),55.)*(1.-foliage)*(1.-night);
   float grain=hash(floor(vec2(dot(wp.xz,vec2(n.z,-n.x)),wp.y)/vec2(1.643,3.842)));
   float rim=min(min(st.x,1.-st.x)*panelSize.x,min(st.y,1.-st.y)*panelSize.y);
   c=mix(c,reflected,gloss*(1.-night*.592))+sunspot;
   c*=.956+grain*.072;
   c*=.819+.181*smoothstep(.0,.039,rim);
   win=smoothstep(.359,.708,v)*(.537+.366*grain);
   sn=0.;
 }else if(k==115.&&abs(n.y)<.25){
   // Local glazing and seat pattern stay with the vehicle. Only the reflected
   // canopy moves across the glass as the vehicle or the viewer moves.
   vec3 ray=normalize(mix(-vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z),wp-cameraPosition,roaming));
   vec3 r=reflect(ray,n);
   float grazing=pow(1.-abs(dot(n,ray)),2.);
   vec2 wood=wp.xz+r.xz*(8.9/max(.336,r.y+.49));
   vec2 tex=vec2(.5)+(wood-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
   float d=texture2D(tWood,tex).b;
   float cover=smoothstep(.082,.323,d);
   float high=smoothstep(-.048,.328,r.y);
   float fleck=texture2D(tAggregate,wood/12.7).r;
   cover*=.636+.36*smoothstep(.292,.536,fleck);
   vec3 day=mix(vec3(.302,.354,.389),vec3(.631,.731,.788),high);
   day=mix(day,vec3(.128,.245,.233)+fleck*.143,cover);
   float edge=min(min(st.y,1.-st.y)*panelSize.y,min(st.x,1.-st.x)*panelSize.x);
   vec2 p=st*panelSize;
   bool front=v>.5;
   if(panelSize.x>2.1){
    float spacing=front?1.479:.852;
    vec2 seat=abs(vec2((fract((p.x+.037)/spacing)-.5)*spacing,p.y-.513));
    float back=1.-smoothstep(.042,.098,length(max(vec2(.0),seat-vec2(.229,.199))));
    float cloth=smoothstep(.532,.643,p.y)*(1.-smoothstep(.649,.704,p.y));
    c=mix(c,vec3(.178,.217,.226)+.226*cloth,back*.832);
    if(front){
     c*=1.-.41*smoothstep(.761,.917,st.y);
     c+=vec3(.053,.053,.043)*smoothstep(.011,.032,st.x)*(1.-smoothstep(.116,.149,st.x));
    }
   }
   float reflectance=(.34+.128*high+.208*grazing)*(.96-night*.653);
   float glint=.323*pow(max(0.,dot(sunDir,r)),43.)*(1.-cover)*(1.-night);
   c=mix(c,day,reflectance)+glint;
   c*=.633+.367*smoothstep(.011,.062,edge);
 }else if(k==77.){
   // 张弦连廊和弧廊的银色点支幕墙。通过枝叶分布图估计树荫，
   // 明暗随视点、天气和面板折角变化，扣件在远景平滑消隐。
   vec3 r=reflect(normalize(wp-cameraPosition),n);
   vec2 tex=vec2(.5)+(wp.xz+normalize(r.xz+vec2(.0001))*10.-groveUV.xy)*vec2(1.,-1.)*groveUV.z;
   float trees=smoothstep(.044,.322,texture2D(tWood,tex).b)*(1.-smoothstep(.05,.411,r.y));
   float sky=smoothstep(-.21,.381,r.y);
   vec3 cool=mix(vec3(.426,.497,.506),vec3(.829,.896,.942),sky);
   cool=mix(cool,vec3(.284,.415,.384),trees*.58);
   vec2 p=st*max(vec2(1.),floor(panelSize*vec2(.52,.91)+.5));
   vec2 d=abs(fract(p+.5)-.5);
   float edge=max(joint(p.x,.014),joint(p.y,.016));
   float bolts=(1.-smoothstep(.017,.03,length((d-vec2(.047,.067))*vec2(1.42,1.))))*(1.-smoothstep(.029,.158,fwidth(p.y)));
   float glare=.338*pow(max(0.,dot(sunDir,r)),28.);
   c=mix(c,cool,.713)+glare+.118*edge+.037*(hash(floor(p)+v)-.47);
   c=mix(c,vec3(.292,.323,.329),bolts);
   win=.618*step(.61,fract(v))*(1.-edge);
 }else if(k==47.){
   // Brushed stainless steel. Reflections break at the folds of the
   // sculpture. The broad tonal bands remain legible at low resolution.
   vec3 r=reflect(normalize(wp-cameraPosition),n);
   float grain=(hash(floor(wp.xz*vec2(47.,43.)))-.5)*(1.-smoothstep(.006,.121,fwidth(wp.z)+fwidth(wp.x)));
   float sky=smoothstep(-.07,.31,r.y);
   float clouds=.5+.5*sin(r.x*16.+r.y*8.+3.*r.z);
   c*=.69+.45*sky+.146*clouds+.114*grain;
   c+=vec3(.025,.052,.068)*sky+.18*pow(max(0.,dot(r,sunDir)),10.);
   sn=ice*top;
 }else if(k==45.){
   // Light wells. From inside, leave real openings between the glazing
   // bars. From the air, the same panels pick up the light of the sky.
   vec2 p=st*max(vec2(1.),floor(panelSize*vec2(.662,.626)+.5));
   vec2 d=abs(fract(p+.5)-.5);
   float edge=max(joint(p.x,.012),joint(p.y,.011));
   float bolt=(1.-smoothstep(.029,.055,length(d)))*(1.-smoothstep(.062,.29,fwidth(p.y)));
   if(n.y<-.5&&max(edge,bolt)<.43)discard;
   if(n.y<-.5)c=vec3(.42,.465,.493)-.14*bolt;
   else{
    float t=(hash(floor(p))-.5)*(1.-smoothstep(.21,.69,fwidth(p.x)));
    c=c*(.93+.057*t+.112*st.y)+.133*edge;
    sn=.85*top*ice;
    win=.308;
   }
 }else if(k==44.){
   // Curved stairwells at the North Campus. Each small glass block has a
   // bright rim and a grey-blue centre. Filter to their average at distance.
   vec2 p=st*max(vec2(1.),floor(panelSize*vec2(4.27,4.41)+.5));
   float aa=max(fwidth(p.x),fwidth(p.y));
   float nearGrid=1.-smoothstep(.15,.55,aa);
   float seam=max(joint(p.x,.057),joint(p.y,.055));
   vec2 uv=fract(p)-.5;
   float inset=1.-smoothstep(.25,.48,max(abs(uv.x),abs(uv.y)));
   float gleam=uv.y*.167-uv.x*.141+.085*(hash(floor(p))-.5);
   c*=.821+nearGrid*(gleam+.11-.184*inset);
   c=mix(c,vec3(.85,.884,.878),.81*seam);
   c+=vec3(.028,.035,.033)*smoothstep(.16,.92,-n.z*.69-n.x*.58);
   win=.234+.025*nearGrid*inset;
   sn=top*.63*ice;
 }else if(k==26.){
   // The open bridge deck uses the same mineral aggregate, with a
   // denser and slightly cooler binder than the approaches.
   vec2 sx=dFdx(wp.xz),sy=dFdy(wp.xz);
   vec3 stone=textureGrad(tAggregate,wp.xz/10.33,sx/10.33,sy/10.33).rgb-.5;
   c=c*vec3(.936,.952,.966)+vec3(dot(stone,vec3(.117,.044,.015)));
   sn=ice*top*.43;
 }else if(k==19.){
   vec2 p=st-vec2(.392,.5);
   float rad=length(p*vec2(1.5,1.));
   float vents=step(rad,.408)*.51+step(.72,st.x)*step(st.x,.924)*step(.16,st.y)*step(st.y,.84)*.27;
   c*=1.-vents*(1.-joint(st.y*9.,.09)*.43);
   sn=top*.83*ice;
 }
// 东区餐厅的浅色地砖、细磨石和桌面。利用实际灯位给抛光表面一层模糊反光。
 if(k==72.&&n.y>.9){
   vec2 local=vec2((v<.5?-22.:v<1.5?-65.:-87.063)-wp.z,wp.x-389.);
   vec2 tile=(local+vec2(.431,.741))/(v>1.5?1.331:1.684);
   float fine=1.-smoothstep(.015,.242,max(fwidth(tile.x),fwidth(tile.y)));
   float seams=max(joint(tile.x,.0043),joint(tile.y,.0043));
   float speckle=(hash(floor(91.*local))-.5)*(1.-smoothstep(.007,.032,fwidth(local.y)));
   c*=1.+(.034*(hash(floor(tile))-.5)-.165*seams)*fine+speckle*(v>1.5?.27:.052);
   vec3 ref=reflect(normalize(wp-cameraPosition),n);
   vec2 p=local+vec2(-ref.z,ref.x)*(3.21/max(.099,ref.y));
   float fade=(1.-smoothstep(6.9,8.89,abs(p.x)))*(1.-smoothstep(7.4,9.63,abs(p.y-1.524)));
   vec2 grid=v<.5?(p+vec2(.442,5.823))/vec2(2.583,2.802):(p+vec2(.507,-1.342))/vec2(3.373,3.267);
   vec2 off=fract(grid+.5)-.5;
   float rad=length(off);
   float haze=1.-smoothstep(.05,.37,rad);
   float shine=v<.5?haze:1.-smoothstep(.01,.177,abs(rad-.259));
   c=mix(c,vec3(1.,.964,.861),(.12*haze+.082*shine)*fade);
   float edge=min(panelSize.x*.5-abs(local.x),local.y+6.837);
   vec2 atTable=vec2(local.x*(v>1.5?-1.:1.),local.y);
   float d0=abs(atTable.x+6.493);
   float d1=abs(atTable.x+2.881);
   float d2=abs(atTable.x-1.917);
   float d3=abs(atTable.x-(v>1.5?5.297:5.539));
   float dx=min(min(d0,d1),d2);
   float zMid=v>.5&&v<1.5?3.761:4.221;
   float zNear=v>.5&&v<1.5?6.485:7.012;
   float dz=min(min(abs(atTable.y+3.22),abs(atTable.y+.546)),min(abs(atTable.y-zMid),abs(atTable.y-zNear)));
   // 前排只有三桌，入口侧单独留下纵向走道。
   if(atTable.y<1.596)dx=min(dx,d3);
   vec2 foot=abs(vec2(dx,dz)-vec2(1.291,.438));
   float distanceToTop=length(max(vec2(dx-1.295,dz-.785),vec2(0.)));
   float shadow=.244*(1.-smoothstep(.01,.898,distanceToTop));
   shadow+=.175*(1.-smoothstep(.052,.744,length(max(vec2(dx-1.01,dz-.38),vec2(0.)))));
   shadow+=.263*(1.-smoothstep(.015,.18,length(foot)));
   vec2 chairLeg=abs(vec2(dx-.689,dz-.927))-vec2(.247,.232);
   shadow+=.23*(1.-smoothstep(.008,.118,length(chairLeg)));
   c*=1.-min(.7,shadow+.237*(1.-smoothstep(.052,.81,edge)));
 }
 if(k==73.&&n.y>.9){
   vec2 grain=(st-.5)*panelSize;
   float band=grain.y*64.+.511*sin(grain.x*1.107+grain.y*13.27);
   c*=1.+(hash(floor(vec2(grain.x*.59,band)))-.5)*.082*(1.-smoothstep(.014,.051,fwidth(grain.y)));
   vec3 eye=normalize(wp-cameraPosition);
   c=mix(c,vec3(1.,.963,.824),.114*pow(1.-abs(eye.y),2.));
 }
 if(k==74.&&abs(n.x)>.87){
   vec2 p=(st-.5)*panelSize*vec2(8.92,10.714);
   p.x+=.5*mod(floor(p.y),2.);
   float dotSize=length((fract(p)-.5)*vec2(1.,.68));
   c*=1.-.47*(1.-smoothstep(.085,.211,dotSize))*(1.-smoothstep(.31,.98,fwidth(p.y)));
 }

 if(k==76.&&abs(n.x)>.87){
   vec2 p=wp.zy+wp.x*.311;
   float wave=p.x+.947*p.y+.028*sin(p.y*12.)+.01*sin(p.x*44.);
   c*=1.-.088*(1.-smoothstep(.002,.065,abs(fract(wave*1.213)-.5)))-.047*(1.-smoothstep(.015,.147,abs(fract(wave*.723+.142)-.5)));
 }
 // Varnished boards and local contact shadows under the five practice tables.
 if(k==70.&&n.y>.9){
   vec2 q=(st-.5)*panelSize*vec2(1.,-1.);
   vec2 p=vec2(q.x/1.837,q.y/.217);
   p.x+=floor(p.y)*.347;
   float seams=max(joint(p.x,.0028),joint(p.y,.015));
   float falloff=1.-smoothstep(.19,1.06,fwidth(p.y));
   float grain=hash(floor(vec2(q.x*2.71,q.y*68.)))-.5;
   c*=1.+(.115*(hash(floor(p))-.5)-.13*seams)*falloff+.033*grain*(1.-smoothstep(.008,.036,fwidth(q.y)));
   vec2 d=q-vec2(.064,.17);
   float dx=abs(d.x-clamp(floor(d.x/3.613+.5),-2.,2.)*3.613);
   float dz=abs(d.y);
   vec2 foot=vec2(dx-.56,min(abs(dz-1.06),abs(dz-.22)));
   float leg=length(foot);
   float under=1.-smoothstep(.02,.78,length(max(vec2(dx-.41,dz-1.057),vec2(0.))));
   float frame=1.-smoothstep(.02,.23,length(max(vec2(abs(foot.x),dz-1.06),vec2(0.))));
   float contact=1.-smoothstep(.024,.136,leg);
   vec2 edge=panelSize*.5-abs(q);
   float shadow=.293*under+.158*frame+.254*contact+.311*(1.-smoothstep(.023,.712,min(edge.x,edge.y)));
   if(practiceMotion.w>0.){
     vec2 s=wp.xz-practiceRoom.xz;
     vec2 body=vec2(s.x-.069*sign(s.y)-practiceMotion.x,abs(s.y)-2.19);
     vec2 sole=max(vec2(abs(abs(body.x)-.209)-.087,abs(body.y)-.127),vec2(0.));
     shadow+=.31*(1.-smoothstep(.01,.12,length(sole)))+.24*(1.-smoothstep(.045,.66,length(body*vec2(.846,1.066))));
   }
   c*=1.-min(.73,shadow);
 }
 if((k==70.||k==71.)&&n.y>.9){
   // Reflect the row of high windows in a blurred strip on the wood and blue enamel.
   vec3 r=reflect(normalize(wp-cameraPosition),n);
   vec2 p=wp.xz-practiceRoom.xz-vec2(3.549,-.17);
   if(k==71.&&practiceMotion.w>0.){
     float d=length(wp.xz-practiceRoom.xz-practiceMotion.yz);
     float h=max(.0,practiceMotion.w-.76);
     c*=1.-.62*(1.-smoothstep(.01,.044+h*.285,d))*(1.-smoothstep(.01,.62,h));
   }
   float dist=(4.42-sign(r.z)*p.y)/max(.01,abs(r.z));
   vec2 hit=vec2(p.x+r.x*dist,wp.y-practiceRoom.y+r.y*dist);
   float sides=smoothstep(1.08,1.84,hit.y)*(1.-smoothstep(3.122,4.31,hit.y))*(1.-smoothstep(8.945,10.35,abs(hit.x)));
   float lit=1.-smoothstep(.126,.469,abs(fract(hit.x/3.026+.5)-.5));
   float gleam=sides*(.22+.78*lit)*(1.-night);
   vec2 ceiling=p+r.xz*(practiceRoom.y+4.522-wp.y)/max(.02,r.y);
   float halo=1.-smoothstep(.021,.207,abs(fract((ceiling.x-.223)/3.394)-.5));
   halo*=1.-smoothstep(.109,.502,abs(fract(ceiling.y/2.82+.5)-.5));
   halo*=(1.-smoothstep(8.75,10.28,abs(ceiling.x)))*(1.-smoothstep(3.16,4.245,abs(ceiling.y)));
   c=mix(c,vec3(1.,.981,.946),(.24*gleam+.156*halo)*(k==70.?.623:1.));
 }
 if(sn>0.)c=mix(c,vec3(.964,.989,1.),sn);
 float ns=dot(n,vec3(-.25,1.,.53));
 float grad=dot(n,vec3(.064,.108,.033));
 vec3 a=ambient*(.921+grad);
 #ifdef LANDING
 // Keep painted lines, cast concrete and paving stones under the same canopy.
 if(n.y>.56&&wp.y<1.621&&water<.5&&night<.987){
   float leafShadow=brokenLight(wp.xyz);
   float glimpse=crownCoverage*pow(1.-leafShadow,2.);
   sh=mix(sh,1.,glimpse*.392);
   sh*=1.-crownCoverage*leafShadow*.376;
   a*=1.-crownCoverage*leafShadow*.102;
 }
 #endif
 float lum=(l*.85+top*.09+.075)*sh;
 vec3 sun=lum*sunColor;
 vec3 light=a+sun;
 if(quarter>2.5)light*=vec3(.977,1.,1.035);
 vec3 base=c*light+vec3(.008,.012,.021)*(1.-sh);
 base=mix(base,c*(light*.65+vec3(.39,.38,.36)),water*.71*(1.-night));
 if((k==3.||k==14.||k==15.)&&night<.9)base+=vec3(.017,.046,.065)*(1.-night);
 // Warm-white ceiling strips and bounce light under a roof.
 if((k>=69.&&k<=76.)||k==79.||k==80.){
   float shade=.87+.109*n.y+.057*n.x+.036*n.z;
   vec3 room=c*shade*mix(vec3(1.05,1.026,1.009),vec3(1.025,.941,.827),night);
   base=mix(base,room,.765);
 }
 // The two high panes in Hongyuan's east wing catch the sky above the tree line.
 if(k==58.&&v>2.){
   vec3 r=reflect(normalize(wp-cameraPosition),n);
   float sky=smoothstep(.071,.302,r.y);
   float direct=smoothstep(.087,.267,sunColor.g);
   float cool=smoothstep(.658,.916,hazeCol.b);
   float strength=(.329+.607*direct)*(1.-.78*wet)*(1.-.32*ice)*(1.-smoothstep(.116,.422,haze));
   vec3 pale=mix(hazeCol,vec3(.996,.997,1.),.866*direct*cool);
   base=mix(base,pale,sky*strength*(1.-night)*(1.-night));
 }
 if(k==60.)base+=c*vec3(.14,.23,.27)*(1.-night);
 if(night>0.){
   // Later in the evening a few work rooms stay lit along the river.
   // Sample the panel's stable variant, not the world position of each fragment.
   if(shoreNight>0.&&win>.0&&wp.z> -98.&&wp.z<192.&&wp.x>117.&&wp.x<252.){
     if(k==14.&&wp.x>199.&&wp.z<5.){
       win*=1.-shoreNight*(1.-step(.568,v));
     }else win*=1.-shoreNight*(.28+.71*step(.171,fract(abs(v)*9.71)));
   }
   float e=night*(win+lumin);
   e*=1.+.44*(1.-smoothstep(.25,.85,night));
   vec3 bulb=mix(vec3(.984,.604,.197),vec3(1.,.943,.633),fract(v*6.7));
   if(k==14.&&wp.z> -98.&&wp.z<5.&&wp.x>199.&&wp.x<264.&&v>=.568)
     bulb=mix(bulb,vec3(.558,.846,.962),shoreNight);
   base=mix(base,bulb,clamp(e,0.,1.));
   // Uplights on the two towers. Their beams stop at the roof, with a
   // smaller band of light along the eaves. The inside of the void stays cool.
   if(abs(id.x-sciId)<.25&&wp.y>.39&&k!=14.&&k!=3.&&k!=15.&&k!=4.){
    float dx=abs(wp.x+46.),z=wp.z+595.,h=wp.y;
    bool tower=dx>9.66&&dx<25.391;
    float cap=tower?31.87:22.29;
    float edge=exp(-.38*abs(cap-h));
    float wash=.255+edge*.312;
    if(tower){
     float ds=min(abs(dx-12.013),abs(dx-23.11));
     float width=2.441+.185*h;
     float lobe=exp(-ds*ds/(width*width));
     float podium=lobe*.628*exp(-.085*max(h-1.152,0.));
     wash+=podium+.097;
     if(h>31.7)wash+=.268*(1.-smoothstep(31.8,36.87,h));
    }else if(dx>=25.391){
     float band=fract((dx-22.15)/4.07);
     wash+=.145*exp(-.057*h)+.098*cos(band*6.283);
    }else if(h<16.1)wash=.012;
    vec3 amber=mix(vec3(.917,.521,.161),vec3(.911,.423,.138),clamp((dx-31.)*.081,0.,1.));
    float direct=1.-smoothstep(-6.,.5,z)*.41;
    float wall=1.-.825*max(n.y,0.);
    base+=night*direct*wall*wash*amber*(c*.931+.071)*(1.-.676*ice);
   }
   // Lingyun: amber grazers sit under the eaves, with a cooler uplight
   // from the central podium. Confine the light to the tower itself.
   if(abs(id.x-lingId)<.25&&wp.y>13.53){
    vec2 offset=abs(wp.xz-vec2(539.527,38.));
    float edge=max(offset.x,offset.y);
    float lateral=min(offset.x,offset.y);
    float elevation=wp.y;
    if(edge<15.336){
      float fascia=smoothstep(58.25,60.11,elevation)*(1.-smoothstep(64.5,66.4,elevation));
      float rim=smoothstep(11.14,13.184,lateral)*(1.-smoothstep(59.44,61.2,elevation));
      float warm=fascia*.658+rim*.361;
      float spill=exp(-.198*max(0.,59.643-elevation))*(1.-smoothstep(65.11,77.032,elevation));
      float basin=smoothstep(13.715,17.1,elevation)*(1.-smoothstep(18.82,49.3,elevation));
      float apron=basin*(.693+.307*cos(lateral*.516))*smoothstep(.22,.96,n.x);
      if(k==4.){
        base=mix(base,elevation>64.9?vec3(1.,.654,.193):vec3(1.,.812,.367),night*.793);
      }else if(k!=3.&&k!=14.&&k!=15.){
        vec3 honey=vec3(1.,.663,.255);
        vec3 front=vec3(.083,.383,.234)*apron;
        vec3 uplight=front+honey*(warm+spill*.297);
        if(elevation>64.88){
          uplight+=vec3(.94,.442,.119)*(.53+.44*top)*(1.-smoothstep(70.65,75.82,elevation));
        }
        base+=night*uplight*(.24+.76*c)*(1.-.73*ice);
      }
    }
   }
   // Uplighting of the white east arch falls off near the soffit.
   if(k==34.){
     // Leave headroom for bloom on a white plaster arch. A row of
     // uplights picks out the piers. The crown receives only reflected
     // spill and the small ledges remain separately visible at night.
     float y=max(.0,wp.y);
     float facing=.608+.369*abs(n.x)+.114*max(.0,n.y);
     float cone=.505+.154*exp(-.41*y)+.081*exp(-.541*abs(y-7.26));
     float lightWell=.052*exp(-.71*abs(y-1.36))+.031*smoothstep(8.4,9.25,y);
     vec3 warm=c*vec3(1.,.939,.813)*facing*(cone+lightWell);
     base=mix(base,warm+.078*min(base,vec3(.523)),night);
   }
   if(water>.1)base+=vec3(.016,.067,.071)*(.7+.36*sin(floor(wp.z)*2.+time));
 } if(k==122.&&n.y>.61){
   // Quiet water over dark tiles. A mild ripple has much less optical
   // displacement here than on a reach of the river. Rays at a shallow
   // grazing angle pick up the whole arcade. A steep angle shows the bed.
   vec3 eye=normalize(mix(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z),cameraPosition-wp,roaming));
   vec2 drift=vec2(.374*time,-.219*time);
   vec2 p=wp.xz;
   float px=max(fwidth(wp.x),fwidth(wp.z));
   vec2 wave=texture2D(tAggregate,((p+drift)*vec2(.317,1.027))/8.67).rg-.5;
   vec2 fine=texture2D(tAggregate,((p.yx+drift*.633)*vec2(.468,1.83))/8.67).gr-.5;
   vec2 normalXY=wave*.041+fine*.026;
   normalXY+=vec2(.011,.006)*sin(dot(p,vec2(14.63,2.71))+time*3.132+wave.x*3.84)*(1.-smoothstep(.039,.187,px));
   normalXY*=.647+.662*wet;
   vec3 normal=normalize(vec3(normalXY.x,1.,normalXY.y));
   float grazing=1.-clamp(dot(eye,normal),.0,1.);
   float fresnel=.055+.887*pow(grazing,3.71);
   vec3 bed=mix(base,c*vec3(.719,.783,.748),.266*(1.-night))*(.918+.119*wave.x);
   vec3 sky=mix(mix(vec3(.619,.811,.904),hazeCol,.312),vec3(.059,.114,.187),night);
   vec3 reflected=sky;
   if(courtActive>.5){
    vec4 clip=moatProj*vec4(wp,1.);
    vec2 uv=clip.xy/clip.w*vec2(.435,.354)+.5;
    vec2 offset=normalXY*(.49+.612*grazing);
    vec4 sample0=texture2D(courtView,uv+offset);
    reflected=sky*(1.-sample0.a)+sample0.rgb;
   }
   vec3 sparkle=reflect(-eye,normal);
   vec3 shine=pow(clamp(dot(sparkle,sunDir),0.,1.),134.)*sun*sh;
   float factor=clamp(.194+fresnel*.818,.19,.883);
   base=mix(bed,reflected,factor)+shine*vec3(.476,.418,.327);
 }

 if(k==78.){
   if(v<2.5)base=c*mix(vec3(1.005,1.032,1.06),vec3(.925,.931,.917),night);
   else base=mix(base,c*vec3(.887,.836,.731),.67);
 }
 #ifdef LANDING
 if(k==7.&&v< -2.5&&v> -2.7)base=creekSurface(base,sh);
 if(water>.5&&k==20.&&v>.5&&roaming>.5){
   // The other campuses retain their distinct plan colours and bank lines.
   base=mix(base,creekSurface(base,sh),.864);
 }
 if(water>.5&&k==20.&&v==0.&&moatPixel.x>0.&&wp.x>125.&&wp.x<237.&&wp.z> -687.&&wp.z<253.){
   float blend=smoothstep(-687.,-659.,wp.z)*(1.-smoothstep(235.,253.,wp.z));
   base=mix(base,moatSurface(base),blend);
 }
 if(water>.5){
   // The wake follows the actual heading, including both turns.
   for(int j=0;j<4;j++){
     vec4 bird=birds[j];
     vec2 d=wp.xz-bird.xy;
     if(dot(d,d)>5.)continue;
     vec2 p=vec2(abs(dot(d,vec2(bird.w,-bird.z))),-dot(d,bird.zw));
     float body=j<2?1.:.716;
     vec2 q=p/body;
     float shade=1.-smoothstep(.31,.58,length(q*vec2(1.53,.757)));
     float ripple=abs(q.x-.188-.291*q.y-.042*sin(12.4*q.y-time*4.7+float(j)));
     float edge=1.-smoothstep(.004,.046+min(.08,length(fwidth(wp.xz))),ripple);
     float wake=edge*smoothstep(-.05,.34,q.y)*(1.-smoothstep(.34,2.07,q.y));
     base*=1.-.43*shade;
     base+=vec3(.209,.263,.241)*wake*(1.-night*.84);
   }
 }
 if(k==20.&&v==0.&&night>.005){
   // 本研两片球场各用一对侧灯。亮斑沿灯杆朝向落在边线内，边缘平滑收暗。
   vec2 court=abs(wp.xz-vec2(32.042,-465.471));
   if(court.x<19.3&&court.y<18.1){
    vec2 d=(court-vec2(10.39,8.48))/vec2(10.82,9.88);
    float flood=(.129+.489*exp(-dot(d,d)))*(1.-smoothstep(15.84,19.3,court.x))*(1.-smoothstep(14.91,18.1,court.y));
    base+=night*flood*(c*vec3(.798,.734,.557)+vec3(.033,.034,.028));
   }
 }
 #endif
 if(k==82.){
   vec3 hue=v<0.?(v<-.85?vec3(.218,.656,1.):vec3(.782,.978,1.16)):mix(vec3(1.21,.713,.309),vec3(1.29,1.134,.838),v);
   base=mix(base,hue,night);
 }
 if(k==83.){
   vec2 pane=st*vec2(max(1.,floor(panelSize.x*1.275+.4)),1.);
   float frame=max(joint(pane.x,.048),joint(st.y-.789,.022));
   float sheer=.5+.3*sin(10.*st.y+wp.z*3.)+.2*sin(19.*st.y+wp.x);
   float paneShade=hash(vec2(floor(pane.x),floor(v*511.)));
   float lit=(.09+.91*smoothstep(.065,.792,v))*(.559+.19*sheer+.214*st.y)*(.76+.262*paneShade);
   float drape=smoothstep(.352,.481,abs(fract(pane.x)-.5));
   lit*=1.-.245*drape;
   vec3 shop=vec3(1.,.47+.412*v,.12+.475*v)*lit*1.391;
   base=mix(base,shop,night);
   base=mix(base,vec3(.221,.144,.092)*(.984-.412*night),.826*frame);
 }
 // 存菊堂的待场画面。程序绘制校园钟楼与远山，随剧场灯光保留暗部。
 if(k==81.){
   vec2 uv=(floor(st*vec2(216.,108.))+.5)/vec2(216.,108.);
   vec3 sky=mix(vec3(.48,.052,.076),vec3(.782,.171,.112),uv.y);
   float gold=1.-smoothstep(.121,.125,length((uv-vec2(.741,.704))*vec2(2.,1.)));
   sky=mix(sky,vec3(1.,.83,.519),.91*gold);
   for(int i=0;i<3;i++){
    float j=float(i),x=uv.x+j*.791;
    float h=.304-.084*j+.071*sin(12.1*x)+.057*sin(x*20.4)+.008*hash(floor(vec2(x*43.,j)));
    if(uv.y<h)sky=mix(sky,vec3(.982,.646,.379),.285+.063*j);
   }
   vec2 p=abs(uv-vec2(.739,0.))*vec2(2.,1.);
   float h=p.x<.088?.637:p.x<.117?.44:p.x<.357?.309:p.x<.417?.348:.107;
   h+=max(.0,.139-p.x*1.641)*step(p.x,.088);
   if(p.y<h){
    sky=vec3(.455,.106,.086);
    if(length(vec2(p.x,p.y-.531))<.045)sky=vec3(.982,.824,.52);
    if(p.x<.36&&p.y>.086&&p.y<.282&&fract(p.x*16.+.5)<.395&&fract(p.y*9.)>.385)sky=vec3(.993,.636,.354);
   }
   if(p.y<.059)sky=vec3(.664,.162,.108);
   if(uv.y<.037||uv.y>.959)sky=mix(sky,vec3(.97,.757,.446),.618);
   base=sky*vec3(1.01,.988,.95);
 }
 // 室内常亮的灯槽、织物包边和座下木板，独立于夜景路灯开关。
 if(k==84.)base=mix(base,c*1.1,.92);
 if(k>=85.&&k<=87.){
   vec2 uv=st*panelSize;
   float shape=.88+.134*n.y+.058*n.x+.037*n.z;
   float fade=1.-smoothstep(4.,14.,distance(wp,cameraPosition));
   vec3 local=c*shape*mix(vec3(1.09,1.018,1.01),vec3(1.055,.975,.902),night);
   if(k==85.){
     vec2 edge=min(st,1.-st);
     local*=.877+.128*smoothstep(.0,.15,min(edge.x,edge.y));
     local*=1.+.056*(hash(floor(uv*34.))-.5)*fade;
     local*=.887+.134*st.y;
   }else if(k==86.){
     float hole=1.-smoothstep(.104,.183,length(fract(st*vec2(11.,8.))-.5));
     local*=1.-.529*hole*fade*step(.08,min(st.x,1.-st.x))*step(.089,min(st.y,1.-st.y));
   }else{
     // 侧墙上半部有木纹；每跨的竖灯槽及错位的小壁灯在木面上洇开。
     float interval=mod(floor((wp.x-49.73)/4.826),2.);
     float strip=1.-smoothstep(.0,.246,min(st.x,1.-st.x));
     float d=(wp.y-5.151-interval*1.231)/2.492;
     vec2 lamp=vec2(max(.0,abs(st.x-.5)-.157)*4.9,abs(fract(d+.5)-.5)*2.492);
     float falloff=1.-smoothstep(.0,1.736,length(lamp));
     float grains=hash(floor(vec2(uv.x*36.,uv.y*.351)))-.5;
     local*=.947+.05*grains+.041*st.y;
     local+=vec3(.17,.115,.055)*(.67*strip+falloff*step(-.5,d)*step(d,2.5));
   }
   base=mix(base,local,.814);
 }

 // 连排书脊。按书架的实长分格，编目标签与窄书脊在远处一起淡出。
 if(k==88.){
   float count=max(3.,floor(panelSize.x*9.33));
   float u=st.x*count,idx=floor(u);
   float h=hash(vec2(idx,floor(v*371.)));
   float t=hash(vec2(floor(idx*.32),floor(v*92.)));
   float q=.69*t+.31*h;
   vec3 spine=q<.158?vec3(.635,.238,.181):q<.28?vec3(.183,.298,.371):q<.394?vec3(.397,.522,.519):q<.496?vec3(.779,.629,.408):q<.792?vec3(.93,.86,.726):vec3(.653,.651,.627);
   float sharp=1.-smoothstep(.22,1.,fwidth(u));
   float y=st.y/(.774+.226*(.689*t+.311*h));
   spine*=.795+.296*h;
   spine=mix(spine,vec3(.965,.896,.721),.857*sharp*step(.182,y)*step(y,.276));
   spine*=1.-sharp*(.257*joint(u,.076)+.447*step(.58,y)*step(y,.818)*step(.48,fract(y*24.))*step(.262,fract(u))*step(fract(u),.749));
   spine=mix(spine,c*.472,smoothstep(.948,1.,y));
   base=spine*(.863+.083*n.y+.057*n.x+.061*n.z)*(1.-night*.115);
 }
 if(k==89.){
   // 米色地砖与深色大理石共用缝线。反光按观察方向变化，远处压掉高频格纹。
   vec2 p=(wp.xz-vec2(62.,-182.))/1.341;
   float fade=1.-smoothstep(.012,.157,max(fwidth(p.x),fwidth(p.y)));
   vec3 reflectDir=reflect(normalize(wp-cameraPosition),n);
   vec2 ceiling=p+reflectDir.xz*(2.41/max(.08,reflectDir.y));
   vec2 grid=abs(fract(ceiling/vec2(3.033,2.925))-.5);
   float glint=1.-smoothstep(.041,.217,length(grid*vec2(.935,1.516)));
   float grazing=.053+.163*pow(1.-clamp(abs(dot(normalize(wp-cameraPosition),n)),0.,1.),3.);
   float lines=max(joint(p.x,.006),joint(p.y,.006));
   vec3 tile=c*(.937+.024*hash(floor(p))-.188*lines*fade);
   tile=mix(tile,vec3(1.,.978,.917),grazing+.114*glint*fade);
   if(c.r<.33&&n.y>.8&&wp.y<1.){
     // 中厅深色面石映出上层横梁、窗格和棕榈。反射射线在横梁所在的竖面取样，
     // 靠近盆座时用短距离遮蔽压暗高光。
     vec2 origin=vec2(wp.z+182.,62.-wp.x);
     vec2 ray=vec2(reflectDir.z,-reflectDir.x);
     float d=(origin.y-4.44)/max(.014,-ray.y);
     vec2 screen=vec2(origin.x+ray.x*d,wp.y+reflectDir.y*d);
     float lit=1.-smoothstep(2.02,2.79,abs(screen.x));
     float bay=1.-smoothstep(.26,.469,abs(fract(screen.x*.421+.47)-.5));
     float trim=smoothstep(3.58,4.25,screen.y)*(1.-smoothstep(4.22,4.65,screen.y));
     float below=1.-smoothstep(3.63,4.37,screen.y);
     float reflection=mix(mix(.13+.18*bay,.489,lit),.583,below)+.18*trim;
     reflection*=smoothstep(.124,.8,d)*(1.-smoothstep(7.3,8.55,screen.y))*(1.-smoothstep(5.92,7.154,abs(screen.x)));
     vec2 palm=vec2(abs(origin.x)-3.974,origin.y-6.493);
     float pot=1.-smoothstep(.64,1.37,max(abs(palm.x),abs(palm.y)));
     float treeD=(origin.y-6.493)/max(.013,abs(ray.y))*sign(-ray.y);
     float trunk=1.-smoothstep(.09,.363,abs(abs(origin.x+treeD*ray.x)-3.974));
     trunk*=smoothstep(.0,.351,treeD)*(1.-smoothstep(5.21,6.116,wp.y+reflectDir.y*treeD));
     tile=mix(tile,vec3(.872,.843,.729),.498*reflection);
     tile*=(1.-.33*trunk)*(1.-.42*pot);
   }
   base=mix(base,tile*(1.-.105*night),.844);
 }
 if(k==92.){
   // 木台面上可以看见高窗与顶灯的柔光。近处才显出纹理，背光一侧保留暗部。
   vec2 p=abs(n.y)>.5?wp.xz:vec2(wp.y,wp.x*.669+wp.z*.725);
   float grain=hash(floor(p*vec2(2.04,39.)));
   float fine=1.-smoothstep(.007,.063,max(fwidth(p.x),fwidth(p.y)));
   float tone=.884+.057*n.x+.043*n.z+.093*n.y;
   vec3 wood=c*(tone+.095*(grain-.51)*fine)*vec3(1.043,1.021,.941);
   if(n.y>.81){
     vec3 r=reflect(normalize(wp-cameraPosition),n);
     vec2 ceiling=wp.xz+r.xz*(7.746-wp.y)/max(.02,r.y);
     vec2 light=abs(fract(ceiling/vec2(3.742,5.284))-.5);
     float halo=1.-smoothstep(.054,.228,length(light*vec2(.72,1.83)));
     float shine=.038+.143*pow(1.-min(1.,abs(r.y)),3.)+.102*halo*fine;
     wood=mix(wood,vec3(1.,.957,.839),shine);
   }
   base=mix(base,wood*(1.-.129*night),.871);
 }

 if(k==91.){
   // 两层食堂共用的浅色砖。桌椅脚的位置和灯具间距与 dushuSouthCanteens 一致。
   vec3 roomLight=mix(vec3(1.028,1.013,.989),vec3(1.008,.961,.881),night);
   vec3 tileColor=c*roomLight*(.857+.127*n.y);
   if(n.y>.8){
     bool upper=v>.5;
     vec2 q=wp.xz-vec2(336.,110.);
     vec2 p=(q+.531)/1.271;
     float seams=max(joint(p.x,.006),joint(p.y,.006));
     float tinting=hash(floor(p))-.5;
     tileColor*=1.+.024*tinting-.181*seams;
     float belt=joint((q.y+3.516)/9.693,.0054);
     tileColor*=1.-.603*belt;
     vec2 grid=upper?vec2(6.192,-6.491):vec2(2.742,-9.12);
     vec2 stepSize=vec2(4.96,4.24);
     vec2 index=clamp(floor((q-grid)/stepSize+.5),upper?vec2(0.):vec2(-1.,-1.),upper?vec2(1.,0.):vec2(1.,0.));
     vec2 d=abs(q-grid-index*stepSize);
     vec2 frame=max(d-vec2(1.542,.672),vec2(0.));
     vec2 leg=d-vec2(1.373,.535);
     vec2 seat=abs(d-vec2(.824,.954));
     vec2 foot=max(vec2(abs(seat.x-.323),seat.y-.276),vec2(0.));
     float shadow=.252*(1.-smoothstep(.01,.967,length(frame)));
     shadow+=.152*(1.-smoothstep(.089,.559,length(seat)))+.251*(1.-smoothstep(.039,.174,min(length(leg),length(foot))));
     float edge=min(min(q.x+9.51,15.04-q.x),q.y+15.918);
     if(upper)edge=min(edge,min(q.y+14.16,length(max(abs(q-vec2(-5.52,-4.47))-vec2(3.891,.809),vec2(0.)))));
     else edge=min(edge,min(q.x+8.04,13.369-q.x));
     edge=min(edge,length(max(vec2(abs(abs(q.x-2.75)-4.684),abs(q.y+11.393))-vec2(.332,.339),vec2(0.))));
     shadow+=.358*(1.-smoothstep(.029,.831,edge));
     // 镜面方向与天花相交，再取最近的一盏灯。靠墙或看向门外时不外推灯阵。
     vec3 ray=reflect(normalize(wp-cameraPosition),n);
     vec2 hit=q+ray.xz*((upper?4.079:3.989)/max(.037,ray.y));
     vec2 lightPitch=vec2(4.75,2.891);
     vec2 cell=(hit-vec2(2.75,-5.291))/lightPitch;
     vec2 delta=abs(cell-clamp(floor(cell+.5),vec2(-2.,-3.),vec2(2.,0.)))*lightPitch;
     vec2 radius=upper?vec2(.479,.395):vec2(1.968,.059);
     float dist=length(max(delta-radius,vec2(0.)));
     float gloss=.206*(1.-smoothstep(.026,.424,dist))+.118*(1.-smoothstep(.04,1.43,dist));
     tileColor=mix(tileColor,vec3(1.21,1.182,1.106),gloss);
     tileColor*=1.-min(.703,shadow);
   }
   base=mix(base,tileColor,.832);
 }
// Real curb stones, footway slabs, channels, grass blades and exposed earth.
 // The short chamfers have their own normals. Grain and joints fade as soon
 // as they become narrower than a pixel.
 // Moulded squares outside the east running track. The centre ring
 // returns into a pair of grooves that join the next tile across its edge.
 if(k==112.){
   vec2 tile=st/.497;
   vec2 cell=floor(tile),p=abs(fract(tile)-.5);
   if(mod(cell.x+cell.y,2.)>.5)p=p.yx;
   vec2 der=fwidth(tile);
   float px=max(.003,max(der.x,der.y));
   float cut=.5-max(p.x,p.y);
   float ring=length(p);
   float corner=length(.5-p);
   float joint=stoneSeam(cut,.016,px);
   float disk=abs(ring-.167);
   float elbow=abs(corner-.333);
   float stem=p.y>.162?abs(p.x-.123):abs(p.y-.32);
   float art=min(min(elbow,disk),min(abs(ring-.321),stem));
   float groove=stoneSeam(art,.008,px);
   float chamfer=stoneSeam(abs(art-.021),.008,px);
   float variation=hash(cell+vec2(33.8,11.3))-.5;
   float grit=texture2D(tAggregate,wp.xz/8.51).r-.5;
   float fade=1.-smoothstep(.163,.731,px);
   base*=.984+fade*(.089*variation+.164*grit-.187*joint-.174*groove+.069*chamfer);
   base*=1.-wet*(.168+.117*joint+.033*groove);
   if(ice>.0)base=mix(base,vec3(.897,.937,.988)*light,ice*smoothstep(.36,.87,n.y)*.953);
 }
 if(k==111.||k==114.){
   vec2 pitch=vec2(.486,.247),q=st/pitch,grid=fwidth(st);
   vec2 brickId,f;
   if(k==114.){
    // Walk the diagonal bands in pairs. Adjacent cells use the same
    // origin for both halves of each paver, including at negative UVs.
    vec2 uv=v>.5?mat2(.7071068,.7071068,-.7071068,.7071068)*st:st;
    vec2 cell=floor(uv/.147);
    float band=mod(cell.x-cell.y,4.);
    bool along=band<2.;
    brickId=cell-(along?vec2(band,0.):vec2(0.,3.-band));
    pitch=along?vec2(.294,.147):vec2(.147,.294);
    f=(uv-.147*brickId)/pitch;
    grid=fwidth(uv);
   }else{
    q.x+=.5*mod(floor(q.y),2.);
    brickId=floor(q);
    f=fract(q);
   }
   vec2 dist=min(f,1.-f)*pitch;
   float px=max(grid.x,grid.y);
   float fade=1.-smoothstep(.054,k==114.?.151:.229,px);
   float joints=max(stoneSeam(dist.x,.006,grid.x),stoneSeam(dist.y,.006,grid.y));
   float edge=stoneSeam(abs(f.x*pitch.x-.013),.004,grid.x)+stoneSeam(abs(f.y*pitch.y-.013),.004,grid.y);
   float brick=hash(brickId+vec2(13.7,27.1))-.5;
   float grit=texture2D(tAggregate,st/11.71).r-.5;
   base*=1.+(.185*brick+.122*edge*(1.-joints)-.431*joints+.155*grit)*fade;
   base*=1.-wet*(.157+joints*.056);
   if(ice>.0)base=mix(base,vec3(.897,.937,.988)*light,ice*smoothstep(.36,.87,n.y)*.953);
 }


 if((k==124.||k==125.)&&n.y>.342){
   vec2 p=v>.5?wp.zx:wp.xz;
   vec2 dx=dFdx(p),dy=dFdy(p),dd=abs(dx)+abs(dy);
   float upper=max(dd.x,dd.y);
   vec3 grains=textureGrad(tAggregate,p/11.93,dx/11.93,dy/11.93).rgb-.5;
   vec3 stains=textureGrad(tAggregate,p/83.371,dx/83.371,dy/83.371).rgb-.5;
   bool mosaic=k==125.;
   vec2 span=mosaic?vec2(.294):vec2(4.549,5.116);
   vec2 q=p/span;
   float tint=hash(floor(q))-.5;
   vec2 f=fract(q);
   vec2 d=min(f,1.-f)*span;
   float width=mosaic?.006:.012;
   float joint=max(stoneSeam(d.x,width,dd.x),stoneSeam(d.y,width,dd.y));
   float softness=1.-smoothstep(.042,mosaic?.196:.593,upper);
   vec2 bevel=abs(f*span-width*1.616);
   float rim=max(stoneSeam(bevel.x,width*.677,dd.x),stoneSeam(bevel.y,width*.677,dd.y));
   float grainTone=(grains.x*.163+grains.g*.09+stains.z*.101)*.782;
   float abrasion=mosaic?(tint*.196):(.046*tint+broomMarks(p.x,dd.x)+.077*stains.g);
   float spot=1.+softness*(abrasion+grainTone+.071*rim)-joint*(mosaic?.542:.481);
   base*=spot*(1.-(.142+.091*joint)*wet);
   if(ice>0.)base=mix(base,vec3(.904,.928,.975)*light,.86*ice);
 }
 if(k==126.&&n.y>.55){
   vec2 q=(wp.xz+vec2(46.,595.))/1.451;
   vec2 f=fract(q);
   vec2 d=min(f,1.-f);
   float edge=max(stoneSeam(d.x,.033,fwidth(q.x)),stoneSeam(d.y,.033,fwidth(q.y)));
   float salt=texture2D(tAggregate,q*.195).r;
   base*=.854+.18*salt+.097*hash(floor(q));
   base=mix(base,vec3(.717,.726,.724)*light,edge*.89);
 }
 if(k==123.&&n.y>.12){
   vec3 mixCoat=epdm(c,wp.xz,dFdx(wp.xz),dFdy(wp.xz));
   base*=clamp((mixCoat+.058)/(c+.058),.61,1.387);
   base*=1.-.137*wet;
   if(ice>0.)base=mix(base,vec3(.921,.933,.974)*light,.903*ice);
 }
 if(k==120.){
   vec2 q=wp.xz/vec2(.833,.549),grad=fwidth(wp.xz);
   vec2 d=abs(fract(q+.5)-.5)*vec2(.833,.549);
   float fade=1.-smoothstep(.057,.233,max(grad.x,grad.y));
   float joint=max(stoneSeam(d.x,.006,grad.x),stoneSeam(d.y,.006,grad.y));
   float grit=texture2D(tAggregate,wp.xz/10.373).r-.5;
   base*=1.+(.13*(hash(floor(q))-.5)+.183*grit-.329*joint)*fade;
   base*=1.-wet*(.158+.09*joint);
   if(ice>.0)base=mix(base,vec3(.894,.932,.979)*light,ice*.966);
 }
 if(k==119.){
   // Permeable paving on the courtside walks. Only the opening has a
   // recessed wall, with damp soil in shadow and a grass tuft above it.
   // Preserve the mean opening area when the holes grow subpixel.
   vec2 pitch=vec2(.39,.242),q=st/pitch,px=fwidth(st);
   q.x+=.5*mod(floor(q.y),2.);
   vec2 cell=floor(q),u=(fract(q)-.5)*pitch;
   vec2 dist=.5*pitch-abs(u);
   float seam=max(stoneSeam(dist.x,.005,px.x),stoneSeam(dist.y,.005,px.y));
   float fw=max(px.x,px.y),fade=1.-smoothstep(.046,.192,fw);
   float fleck=texture2D(tAggregate,wp.xz/6.3).r-.5;
   float tuft=hash(cell+vec2(43.1,17.9));
   float grain=hash(floor(st*65.));
   float off=max(abs(u.x)-.1195,abs(u.y)-.052);
   float spread=max(.002,fw*.538);
   float hole=mix(.263,1.-smoothstep(-spread,spread,off),fade);
   float bevel=stoneSeam(abs(off-.009),.005,fw);
   float lip=1.-smoothstep(-.005-spread,.006+spread,max(abs(u.x-.003)-.109,abs(u.y+.008)-.041));
   vec3 soilColor=vec3(.323,.272,.212)*(.926+.162*grain);
   float growth=smoothstep(.363,.924,tuft+.56*fleck+(grain-.5)*.539+v*.461);
   vec3 sprig=quarter<.5?vec3(.34,.492,.186):quarter<1.5?vec3(.233,.407,.184):quarter<2.5?vec3(.401,.422,.186):vec3(.483,.392,.276);
   vec3 fill=mix(soilColor,sprig,growth)*light;
   fill*=1.-fade*(1.-lip)*(.393-.234*growth);
   base*=.985+fade*(.095*(tuft-.5)+.174*fleck+.134*bevel-.365*seam);
   base=mix(base,fill,hole)*(1.-wet*(.148+.092*hole));
   if(ice>.0)base=mix(base,vec3(.894,.932,.979)*light,ice*(.966-.132*hole));
 }
 if(k==116.){
   // A persistent layer of leaf mould below evergreen street trees.
   // The crisp fragments give way to the soil colour at a distance.
   vec2 p=wp.xz;
   float px=max(fwidth(p.x),fwidth(p.y));
   float band=smoothstep(.021,.57,min(st.y,1.-st.y));
   vec4 litter=texture2D(tLitter,p/6.578);
   float cell=texture2D(tAggregate,p/4.21).r;
   float dust=hash(floor(p*27.27));
   float scuff=.134*(cell-.5)+.183*(dust-.5)*(1.-smoothstep(.019,.058,px));
   float amount=quarter<.5?.711:quarter<1.5?.642:quarter<2.5?.939:.718;
   vec3 leaf=vec3(1.26,.957,.733)*litter.rgb;
   base=base*(.91+scuff+.114*band)+.461*amount*leaf*light;
   base=mix(base,base*vec3(.861,.952,.919),wet);
   if(ice>.0)base=mix(base,vec3(.897,.937,.988)*light,ice*.948);
 }
 if(k==109.){
   // Three staggered courses with bevels, wet grass stains and old mortar.
   vec2 p=vec2(st.x+v,-wp.y-.155);
   float row=floor(p.y/.437);
   vec2 tile=vec2(p.x+row*.593,p.y)/vec2(1.272,.437);
   vec2 d=abs(fract(tile+.5)-.5)*vec2(1.272,.437);
   float grain=hash(floor(p*12.4));
   float fw=max(fwidth(p.x),fwidth(p.y));
   float joints=1.-smoothstep(.007,.024+.34*fw,min(d.x,d.y));
   float fade=1.-smoothstep(.041,.344,fw);
   float block=hash(floor(tile));
   base*=.968+.204*(block-.5)*fade+.13*(grain-.5)*fade-.315*joints*fade;
   float line=smoothstep(.79,1.45,p.y+.193*grain+.164*block);
   base*=mix(vec3(1.),vec3(.521,.673,.563),line);
   base*=1.-.232*(1.-smoothstep(.0,.205,p.y));
 }
 if(k>=100.&&k<=106.){
   float fw=max(fwidth(wp.x),fwidth(wp.z));
   float fade=1.-smoothstep(.033,.223,fw);
   float speck=(hash(floor(wp.xz*13.1))-.5)*(1.-smoothstep(.015,.109,fw));
   if(k<=103.){
     float run=st.x+v;
     float pitch=k==102.?.763:k==103.?2.632:1.479;
     float cut=abs(fract(run/pitch+.5)-.5)*pitch;
     float joint=1.-smoothstep(.009,.028+min(fw*.45,.074),cut);
     float variation=hash(vec2(floor(run/pitch),k))-.5;
     float shade=.982+.087*variation*fade+.083*speck;
     if(k==103.)shade*=.84+.18*clamp(st.y*4.,0.,1.);
     if(k==101.)shade*=.74+.251*smoothstep(.0,.213,wp.y);
     if(k==102.)shade*=.88+.12*smoothstep(.0,.163,min(st.y,.78-st.y));
     base*=shade-joint*fade*(k==103.?.088:.218);
     if(wet>.0)base*=1.-wet*(k==103.?.371:.116);
   }else if(k==104.||k==106.){
     if(quarter<.5)base*=vec3(1.032,1.086,.927);
     else if(quarter<1.5)base*=vec3(.897,1.02,.969);
     else if(quarter<2.5)base*=vec3(1.15,.941,.796);
     else base*=vec3(1.229,.965,.829);
   }else{
     float speckle=hash(floor(wp.xz*6.8));
     base*=.955+.13*(speckle-.5)*fade+.10*speck;
     base*=1.-.237*wet;
   }
   if(ice>.0)base=mix(base,vec3(.897,.937,.988)*light,ice*smoothstep(.36,.87,n.y)*.953);
 }
if(k==108.){
   float r=length(st);
   float pixel=max(fwidth(st.x),fwidth(st.y));
   float seam=1.-smoothstep(.021,.04+pixel,abs(r-.85));
   vec2 lattice=vec2(st.x+st.y,st.x-st.y)*5.;
   vec2 edges=abs(fract(lattice)-.5);
   float hatch=1.-smoothstep(.051,.147+pixel,min(edges.x,edges.y));
   float dimples=1.-smoothstep(.044,.061+pixel,length(vec2(abs(st.x)-.558,st.y)));
   float relief=(.18*hatch-.45*dimples-.113)*(1.-smoothstep(.713,.775,r));
   base*=1.+(relief-.37*seam)*(1.-smoothstep(.024,.146,pixel))-.269*wet;
   if(ice>.0)base=mix(base,vec3(.86,.91,.94)*light,ice*.809);
 }
 if(k==127.){
   // Flush street hardware. 0 = slot grate, 1 = square, 2 = round,
   // 3 = precast slab. Slots stay dark under a glancing wet reflection.
   vec2 p=st-.5;
   bool disk=v>1.5&&v<2.5;
   float r=disk?length(p):max(abs(p.x),abs(p.y));
   float a=min(.096,.54*max(fwidth(p.x),fwidth(p.y)));
   float d=1.-smoothstep(.025,.091,a);
   float grit=(hash(floor(wp.xz*24.5))-.5)*d;
   if(disk&&r>.498)discard;
   float rim=1.-smoothstep(.009,.023+a,abs(r-.414));
   float bevel=1.-smoothstep(.006,.015+a,abs(r-.461));
   float shade=1.-(.185+.31*d)*smoothstep(.469-a,.483+a,r)-.479*d*rim+.266*d*bevel;
   if(v<.5){
    vec2 slot=abs(vec2(fract((p.x+.42)*9.52)-.5,abs(p.y)-.196));
    float slits=(1.-smoothstep(.247-a*1.9,.298+a*1.9,slot.x))*(1.-smoothstep(.132-a,.158+a,slot.y));
    shade*=1.-mix(.242,.788*slits*(1.-smoothstep(.369,.398,abs(p.x))),d);
   }else if(v<2.5){
    vec2 q=(p*mat2(.76,.65,-.65,.76))*11.;
    float knurl=step(.227,min(abs(fract(q.x)-.5),abs(fract(q.y)-.5)));
    float key=length(vec2(p.x,abs(p.y)-.337));
    float lock=1.-smoothstep(.026-a,.039+a,key);
    float bump=(.273*knurl-.059)*(1.-smoothstep(.31,.39,r));
    shade*=1.+d*(bump-.757*lock+.201*(1.-smoothstep(.072,.094,r)));
   }else{
    shade*=1.-.43*d*(1.-smoothstep(.034,.068,length(abs(p)-.323)));
   }
   base*=(shade+.141*grit)*(1.-wet*.277);
   if(ice>0.)base=mix(base,vec3(.885,.914,.976)*light,ice*.747);
 }
 if(k==110.){
   float fw=max(fwidth(wp.x),fwidth(wp.z));
   float grain=(hash(floor(wp.xz*16.5))-.5)*(1.-smoothstep(.018,.11,fw));
   float wear=(hash(floor(wp.xz*3.8))-.5)*(1.-smoothstep(.04,.24,fw));
   if(v>.5){
    // Worn thermoplastic at the long-lived fire lane. Chips and tyre scuffs
    // disappear with distance before the paint thins to a single pixel.
    float rubbed=hash(floor(wp.xz*6.8));
    float grit=hash(floor(wp.xz*29.));
    float coverage=1.-smoothstep(.012,.129,fw);
    float chip=step(.653,grit*.55+rubbed*.45+.117*step(.381,abs(st.y-.5)));
    base=mix(base,vec3(.637,.627,.591)*light,.137+.551*chip*coverage);
   }
   base*=.975+.075*grain+.045*wear;
   base*=1.-.22*wet;
   if(ice>.0)base=mix(base,vec3(.89,.93,.97)*light,ice*.88);
 }
 if(id.x>.5&&preview<.5){
   if(abs(pickID-id.x)<.4)base=mix(base,vec3(1.,.88,.429),.18);
   else if(abs(activeID-id.x)<.4)base+=vec3(.027,.017,.004);
 }
 // Blend the last few metres of the mapped water into the continuation
 // under each crossing. The water behind the bend sees only the open sky.
 if(water>.1&&roaming>.5&&(k==7.&&v< -3.||
    (k==20.&&moatPixel.x>0.&&wp.x>125.&&wp.x<237.&&(wp.z< -659.||wp.z>235.)))){
   float tail=k==7.?1.:max(smoothstep(235.,246.,wp.z),1.-smoothstep(-685.,-659.,wp.z));
   vec2 r=floor(wp.xz*vec2(1.4,4.1));
   float phase=6.283*hash(r);
   float wave=.74*hash(r+vec2(3.,21.))+.26*sin(phase+time*1.873);
   vec3 sky=mix(vec3(.057,.128,.211),vec3(.133,.115,.092),shoreNight);
   vec3 deep=mix(vec3(.245,.666,.733),sky,night);
   vec3 reach=deep+(.034+.102*night)*(wave*wave-.25)*mix(vec3(.66,.87,1.),vec3(1.,.839,.731),shoreNight);
   base=mix(base,reach,tail);
 }
 if(roaming>.5){
   float dist=distance(cameraPosition,wp);
   float mist=1.-exp(-dist*(.00161+.029*haze));
   // 站在东吴桥上能望见相门桥。让灯带穿过薄雾，浓雾仍会收掉远岸。
   float channel=step(113.,cameraPosition.x)*step(cameraPosition.x,241.)*step(-686.,cameraPosition.z)*step(cameraPosition.z,253.)
        *smoothstep(111.,138.,wp.x)*(1.-smoothstep(266.,382.,wp.x))*(1.-smoothstep(257.,405.,wp.z));
   channel*=step(0.,moatPixel.x-.0000001);
   mist=mix(max(mist,smoothstep(275.,550.,dist)),max(mist,smoothstep(671.,822.,dist)),channel);
   if(k==82.||k==83.||water>.1){
     float scatter=1.-smoothstep(.004,.235,haze);
     float reduction=k==82.&&v<0.?.86:water>.1?.38:.57;
     mist*=1.-reduction*channel*scatter*night;
   }
   vec3 fogHue=mix(hazeCol,mix(vec3(.188,.177,.174),vec3(.266,.237,.223),
                  smoothstep(19.,148.,wp.z)),shoreNight);
   float voltage=step(.001,night)*(lumin+win+float(k==82.||k==83.));
   if(shoreNight>.0&&water<.1){
     float dim=shoreNight*(1.-clamp(voltage,0.,1.));
     base*=mix(vec3(1.),vec3(.678,.556,.431),dim);
     if(k==82.&&v<-.14&&v>-.83)base*=vec3(.811,.917,.984);
   }
   if(water>.1)mist*=1.-shoreNight*.47;
   if(night>.0&&moatPixel.x>0.&&water<.1){
     // The railing catches the four lanterns either side of the main span.
     // Only its upper edge and faces actually turned to a lamp carry the sheen.
     if(wp.x>145.&&wp.x<190.&&wp.z>69.&&wp.z<96.&&wp.y>7.){
       float wash=0.;
       for(int i=0;i<4;i++){
         vec3 ray=railLights[i]-wp;
         float d=dot(ray,ray)+.33;
         float diffuse=clamp(dot(ray,n)*inversesqrt(d),0.,1.);
         wash+=(.361+.673*diffuse)*exp(-.0199*d)/(1.+.042*d);
       }
       float metal=smoothstep(.005,.116,c.g-c.r);
       base+=night*clamp(c,0.,1.)*wash*mix(vec3(.254,.238,.187),vec3(.473,.533,.499),metal);
     }
     if(wp.z>141.&&wp.z<178.&&wp.x>179.&&wp.x<205.){
       float z=wp.z-148.173;
       float x=189.22-.063*z;
       float row=clamp(floor(z*.24+.5),0.,6.);
       vec2 d=vec2(wp.x-x,wp.z-(148.173+row*4.13));
       float r=1.24+.313*max(.0,wp.y);
       float light=exp(-dot(d,d)/(r*r))/(1.+wp.y*.293);
       vec2 from=wp.xz-vec2(197.5,158.);
       light+=.536*exp(-.014*dot(from,from))/(1.+.176*wp.y);
       base+=night*vec3(1.198,1.124,.746)*light*(.228+.938*clamp(c,0.,1.));
     }
     if(wp.x>135.&&wp.x<158.&&wp.z>2.&&wp.z<67.&&wp.y<4.238){
       vec2 d=wp.xz-vec2(152.27,44.81);
       vec2 f=wp.xz-vec2(151.494,24.77);
       float falloff=exp(-dot(d*d,vec2(.092,.028)))+.653*exp(-dot(f*f,vec2(.092,.027)));
       base+=night*vec3(.309,.533,.809)*falloff*(.209+.775*clamp(c,0.,1.));
     }
     if(wp.x>179.&&wp.x<195.&&wp.z>11.&&wp.z<39.&&wp.y<2.1){
       // The handrail picks up light from the two fixtures beside the hinge.
       vec2 hinge=wp.xz-vec2(189.7,33.75);
       float lamp=exp(-.015*dot(hinge,hinge));
       base+=night*(.074+.47*lamp)*vec3(.989,.746,.481)*clamp(c,0.,1.);
     }
   }
   base=mix(base,fogHue,mist*.97);
 }else if(haze>.01)base=mix(base,hazeCol,haze*(.64+smoothstep(.3,.6,gl_FragCoord.z)*.64));
 gl_FragColor=vec4(base,1.);
}`
const postFS=`
varying vec2 v;
uniform sampler2D buf,depth;
uniform vec2 invSize;
uniform float unit,bloom,ao,perspective;
float linearZ(float v){
 return perspective>.5?.095/(1.-v*(1.-.095/840.)):3400.*v;
}
float occ(vec2 uv,float z,float r){
 float d=z-linearZ(textureLod(depth,uv,0.).x);
 return clamp((d-.08)/(r*.94+.036),-1.,1.)*(1.-smoothstep(1.65*r+1.,5.*r+5.,abs(d)));
}
// The two high fixtures facing the river produce a small diffraction cross.
// The depth test is at the actual light position so a branch, a railing or
// a wall in front of the camera can occlude it. The halo fades to zero.
uniform vec4 beacons[4];
float glint(vec4 source){
 if(source.w<=.001)return 0.;
 vec2 d=(v-source.xy)/invSize;
 float radius=clamp(.572/(unit*source.z),1.63,6.71);
 float r=length(d)/radius;
 if(r>=23.)return 0.;
 float hit=linearZ(textureLod(depth,source.xy,0.).x);
 float visible=smoothstep(-1.528,-.375,hit-source.z);
 vec2 q=mat2(.782,.623,-.623,.782)*d;
 float star=(exp(-abs(q.x)*1.597)+.72*exp(-abs(q.y)*1.557)+.41*exp(-abs(d.y)*1.256))*exp(-.136*r);
 float core=.86*exp(-.889*r*r)+.517*exp(-.319*r)+.297*exp(-.142*r);
 return clamp(source.w*visible*(core+.438*star)*(1.-smoothstep(14.,23.,r)),0.,1.);
}
// The page sky is a second canvas. Keep the final layer premultiplied,
// including sky pixels where coverage is zero. Never divide the dim ends
// of the bridge lights by their own alpha before browser compositing.
vec4 glare(vec4 layer){
 if(perspective<.5||bloom<.01)return layer;
 // Subpixel glare along the white and blue strips on the distant north bridge.
 vec4 a=beacons[2],b=beacons[3];
 float power=min(a.w,b.w);
 if(power>.001){
   vec2 ab=(b.xy-a.xy)/invSize,ap=(v-a.xy)/invSize;
   float t=clamp(dot(ap,ab)/max(1.,dot(ab,ab)),0.,1.);
   vec2 delta=ap-t*ab;
   float r=length(delta)*unit;
   if(r<.095){
     float z=mix(a.z,b.z,t),hit=linearZ(textureLod(depth,v,0.).r);
     float visibility=smoothstep(-68.,-1.93,hit-z);
     float width=max(1.144*unit,.00201);
     float core=exp(-r*r/(width*width));
     float halo=exp(-47.22*r)*(1.-smoothstep(.042,.095,r));
     float f=power*visibility*(.756*core+.273*halo)*(1.-smoothstep(.06,.29,abs(ab.y)/max(.1,length(ab))));
     vec3 source=mix(vec3(.789,.748,.678),vec3(.356,.76,1.),1.-smoothstep(-1.,.291,delta.y));
     // Keep the two decks and the five lamp points resolved at a distance.
     // Local distances are in screen pixels along and across the projected rail.
     float railZ=unit*z;
     vec2 along=ab/max(.01,length(ab));
     vec2 pix=vec2(dot(delta,along),dot(delta,vec2(-along.y,along.x)));
     float lane=clamp(floor(((t-.5)*75.38)/13.46+.5),-2.,2.);
     vec2 toLamp=pix+vec2((t-.5-lane*13.46/75.38)*length(ab),-3.84/max(.032,railZ));
     float light=exp(-dot(toLamp,toLamp)*.487)+.368*exp(-length(toLamp)*.44);
     float fixture=power*visibility*light;
     source=mix(source,vec3(1.,.854,.604),smoothstep(.096,.461,fixture));
     f=min(.956,f+.757*fixture);
     if(f>.00196)layer=mix(layer,vec4(source,1.),f);
   }
 }
 float w=clamp(glint(beacons[0])+glint(beacons[1]),0.,1.);
 if(w<.00196)return layer;
 vec3 source=mix(vec3(1.,.762,.438),vec3(1.,.999,.958),sqrt(w));
 return mix(layer,vec4(source,1.),w);
}

void main(){
 vec4 c=texture2D(buf,v);vec3 a=c.rgb;
 if(c.a<.001){
  if(perspective>.5){gl_FragColor=glare(vec4(0.));return;}
  float da=texture2D(buf,v+vec2(0.,invSize.y*6.)).a;
  if(da>.12)gl_FragColor=vec4(vec3(.076,.216,.259)*(.18*da),.18*da);
  else gl_FragColor=vec4(0.);
  return;
 }
 if(c.a<.99)a/=c.a;
 float z=linearZ(texture2D(depth,v).x);
 float px=perspective>.5?unit*z:unit;
 float o=0.;
 float r=clamp(2.83/px,2.8,10.);
 vec2 rot=vec2(1.,0.);
 for(int i=0;i<8;i++){
   float f=(float(i)+1.)/8.;
   float l=1.+r*f;
   vec2 q=invSize*rot*l;
   float x=occ(v+q,z,px*l)+occ(v-q,z,px*l);
   o+=max(0.,x)*(1.17-.39*f);
   rot=mat2(.383,.924,-.924,.383)*rot;
 }
 a*=1.-min(.34,o*.040*ao);
 if(bloom>.05){
   vec3 b=vec3(0.);
   for(int i=0;i<12;i++){
     vec2 p=v+invSize*rot*(1.+float(i)*.604);
     vec3 col=textureLod(buf,p,0.).rgb;
     b+=smoothstep(.54,.9,col.r)*col;
     rot=mat2(.3827,.9239,-.9239,.3827)*rot;
   }
   a+=b*.046*bloom;
 }
 gl_FragColor=glare(vec4(min(a,vec3(1.))*c.a,c.a));
}`


// At walking height the close bank reflects trees, colonnades and piers.
// Reuse the same projected camera as the moat but mirror around the lower
// water level. The small texture is allocated only when a reach is in view.
// Water courts have their own slab heights. The same reflected proxy scene
// as a creek is clipped at the top face of the slabs, not at the canal level.
// Do not allocate an image or touch the renderer on campuses with no pool.
function makeCourtMirror(arr){
 const reaches=[]
 let level
 for(let i=0;i<arr.length;i+=11){
  if(arr[i+7]!==122)continue
  let x=arr[i],z=arr[i+1],h=arr[i+2]+.5*arr[i+5]
  const c=abs(cos(arr[i+9])),s=abs(sin(arr[i+9]))
  const hw=(c*arr[i+3]+s*arr[i+4])*.5,hd=(c*arr[i+4]+s*arr[i+3])*.5
  if(level!=null&&abs(level-h)>.004)continue
  level=h;reaches.push([x-hw,z-hd,x+hw,z+hd])
 }
 if(!reaches.length)return
 makeBankReflection(arr,reaches,level,true)
}
function drawCourtMirror(cam,r){
 const c=current.pool
 uni.courtActive.value=0
 if(!c||cam.position.y<=c.level-.012)return
 const far=walkState?84:Infinity,span=walkState?0:(cam.right-cam.left)/cam.zoom
 if(span>318||!c.reaches.some(b=>b.distanceToPoint(cam.position)<far&&r.frustum.intersectsBox(b)))return
 const scale=min(.818,(mobile?552:1086)/max(rt.width,rt.height))
 const w=max(1,round(scale*rt.width)),h=max(1,round(scale*rt.height))
 if(!c.target)c.target=new T.WebGLRenderTarget(w,h,{magFilter:T.LinearFilter,minFilter:T.LinearFilter})
 uni.courtActive.value=1;uni.courtView.value=c.target.texture
 const night=round(uni.night.value*64)/64
 if(c.target.width===w&&c.target.height===h&&c.last.equals(r.proj)&&c.season===season&&c.ice===uni.ice.value&&c.night===night)return
 c.target.setSize(w,h);c.last.copy(r.proj);c.season=season;c.ice=uni.ice.value;c.night=night
 renderer.setRenderTarget(c.target)
 renderer.render(c.scene,cam)
}
function makeCreekMirror(arr){
 if(site===3)makeCourtMirror(arr)
 const plane=current.beds?creekLine:0
 // Bounds from the same shorelines and ponds used on the map. A short
 // list of tiles avoids testing every campus block against every bank.
 const reaches=[]
 if(current.beds){
  for(const bank of current.beds)for(let i=0;i<bank.length;i++){
   const [x,z]=bank[i],[u,v]=bank[(i+1)%bank.length]
   reaches.push([min(x,u)-7,min(z,v)-7,max(x,u)+7,max(z,v)+7])
  }
 }else{
  for(const [x,z,u,v,w] of rivers)reaches.push([min(x,u)-w,min(z,v)-w,max(x,u)+w,max(z,v)+w])
  for(const [x,z,w,d] of waters)reaches.push([x-w/2,z-d/2,x+w/2,z+d/2])
  if(current.lakeLoops){
   const points=current.lakeLoops[0]
   const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
   reaches.push([min(...xs),min(...zs),max(...xs),max(...zs)])
  }
 }
 if(reaches.length)makeBankReflection(arr,reaches,plane,false)
}
function makeBankReflection(arr,reaches,plane,court){
 const near=new Set()
 for(const [x,z,u,v] of reaches){
  for(let row=floor((z-29)*.0625);row<=floor((v+29)*.0625);row++)
   for(let col=floor((x-29)*.0625);col<=floor((u+29)*.0625);col++)near.add(col+row*4096)
 }
 const copy=[],crown=[]
 for(let i=0;i<arr.length;i+=11){
  const x=arr[i],z=arr[i+1],y=arr[i+2],w=arr[i+3],d=arr[i+4],h=arr[i+5],k=arr[i+7]
  if(y+h*.5<plane||!near.has(floor(x*.0625)+4096*floor(z*.0625)))continue
  if(k<0||k===7||k===122||k===16||k===17||k===35||k===52||k===61||k===dormantTwig)continue
  if(k!==4&&max(w,d)*h<(court?.122:1.24)&&w*d<(court?.32:2.1))continue
  for(let j=0;j<11;j++)copy.push(arr[i+j])
  const b=current.buds.get(i)
  if(b)crown.push(b.spring,b.autumn,b.winter,b.russet)
  else crown.push(-1,0,0,0)
 }
 if(!copy.length)return
 const mat=new T.ShaderMaterial({
  side:T.BackSide,defines:{BROOK:1,COURT: +court},uniforms:{quarter:uni.quarter,ice:uni.ice,plane:{value:plane},night:uni.night},
  vertexShader:moatVS,fragmentShader:creekFS
 })
 const mesh=blocksMesh(copy,mat),scene=new T.Scene()
 mesh.geometry.setAttribute('crown',new T.InstancedBufferAttribute(new Float32Array(crown),4))
 mesh.layers.set(1);scene.add(mesh)
 current[court?"pool":"creek"]={scene,mesh,level:plane,proj:new T.Matrix4(),frustum:new T.Frustum(),last:new T.Matrix4(),target:null,
  reaches:reaches.map(([x,z,u,v])=>new T.Box3(V(x,plane-.03,z),V(u,plane+.03,v)))}
}
function drawCreekMirror(cam,r){
 const c=current.creek
 uni.creekActive.value=0
 if(!c||!walkState||!c.reaches.some(b=>b.distanceToPoint(cam.position)<92&&r.frustum.intersectsBox(b)))return
 const scale=min(.692,(mobile?478:902)/max(rt.width,rt.height))
 const w=max(1,round(scale*rt.width)),h=max(1,round(scale*rt.height))
 if(!c.target)c.target=new T.WebGLRenderTarget(w,h,{magFilter:T.LinearFilter,minFilter:T.LinearFilter})
 uni.creekView.value=c.target.texture;uni.creekActive.value=1
 if(c.target.width===w&&c.target.height===h&&c.last.equals(r.proj)&&c.season===season&&c.ice===uni.ice.value)return
 c.target.setSize(w,h);c.last.copy(r.proj);c.season=season;c.ice=uni.ice.value
 renderer.setRenderTarget(c.target)
 renderer.render(c.scene,cam)
}
const creekFS=`
flat in vec4 tint;
flat in float variance;
varying float y0,normalUp;
uniform float quarter,ice,plane,night;
${foliageGLSL}
void main(){
 if(y0<plane||tint.w==38.&&quarter>2.5)discard;
 vec3 c=tint.rgb;
 float k=tint.w,v=variance;
 if(k==1.||k==56.||k==65.||k==59.){
   vec3 leaf=foliage(k==65.&&quarter<.5?v*.55+.083:v);
   if(k==65.&&v>2.15)leaf=quarter<.5?vec3(.951,.636,.689):quarter<1.5?vec3(.427,.201,.228):vec3(.708,.246,.142);
   if(k==59.)leaf=quarter<.5?mix(vec3(1.,.941,.899),vec3(.981,.67,.767),v*.648):foliage(v*.57+.217);
   c=k==1.?shrubTint(c,leaf):c*leaf;
 }
 if((tint.w==5.||tint.w==6.)&&ice>0.)c=mix(c,vec3(.898,.922,.982),ice*.8);
 if(tint.w==4.)c=vec3(1.,.785,.441);
 #if COURT
  float glow=k==4.?1.:k==3.||k==14.||k==15.||k==121.?smoothstep(.399,.724,v):0.;
  vec3 ink=mix(c*(.842+.128*normalUp),c*vec3(.151,.199,.282),night);
  ink=mix(ink,vec3(.987,.778,.476),glow*night*.932);
  gl_FragColor=vec4(ink,1.);
 #else
  gl_FragColor=vec4(c*(.705+.184*normalUp),1.);
 #endif
}`
// 外城河的倒影只投两岸实景。筛选一次灯、屋面和主要体块，不在每帧重画四十多万方块。
// 关于水面的镜像由顶点阶段完成；亮窗使用实体窗格的朝向、尺寸和亮灯条件。
function makeMoatView(arr){
 if(!current.moatOutline)return
 const copy=[]
 for(let i=0;i<arr.length;i+=11){
  const x=arr[i],z=arr[i+1],y=arr[i+2],w=arr[i+3],d=arr[i+4],h=arr[i+5],k=arr[i+7]
  if(x<99||x>271||z< -686||z>253||y+h*.5<.135)continue
  if(k===52||k===35||k===45||k===24||k===57||k===61||k===67||k===dormantTwig)continue
  const light=k===4||k===82||k===83
  if(!light&&(max(w,d)*h<1.74&&w*d<4.21||k===1||k===56||k===59))continue
  if(!light&&x<shoreX(moatWest,z)-26&&max(w,d)<9)continue
  for(let j=0;j<11;j++)copy.push(arr[i+j])
 }
 const material=new T.ShaderMaterial({
  uniforms:{quarter:uni.quarter,ice:uni.ice,plane:{value:0}},side:T.BackSide,
  vertexShader:moatVS,fragmentShader:moatFS
 })
 const mirror=new T.Scene(),mesh=blocksMesh(copy,material)
 if(!mesh){material.dispose();return}
 mesh.layers.set(1);mirror.add(mesh)
 current.moatView={
  mirror,mesh,box:new T.Box3(V(124,-1,-689),V(238,.5,254)),frustum:new T.Frustum(),
  proj:new T.Matrix4(),last:new T.Matrix4(),target:null,season:-1
 }
}
function releaseMoatView(){
 for(const c of [current?.creek,current?.pool])if(c){
  c.target?.dispose();c.mesh.geometry.dispose();c.mesh.material.dispose();c.mesh.dispose()
 }
 uni.courtView.value=null;uni.courtActive.value=0
 uni.creekView.value=null;uni.creekActive.value=0
 const r=current?.moatView
 if(r){r.target?.dispose();r.mesh.geometry.dispose();r.mesh.material.dispose();r.mesh.dispose()}
 uni.moatView.value=null
 uni.moatPixel.value.set(0,0)
}
function drawMoatView(cam){
 const r=current.moatView||current.creek||current.pool
 if(!r)return
 cam.updateMatrixWorld()
 r.proj.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 r.frustum.setFromProjectionMatrix(r.proj)
 uni.moatProj.value.copy(r.proj)
 drawCreekMirror(cam,r)
 drawCourtMirror(cam,r)
 if(!r.box)return
 if(!r.frustum.intersectsBox(r.box)){
  uni.moatPixel.value.set(0,0)
  return
 }
 const scale=min(.93,(mobile?751:1344)/max(rt.width,rt.height))
 const w=max(1,round(rt.width*scale)),h=max(1,round(rt.height*scale))
 if(!r.target){
  r.target=new T.WebGLRenderTarget(w,h,{magFilter:T.LinearFilter,minFilter:T.LinearFilter})
 }else if(r.target.width!==w||r.target.height!==h){
  r.target.setSize(w,h);r.lastW=0
 }
 uni.moatPixel.value.set(1/rt.width,1/rt.height)
 uni.moatView.value=r.target.texture
 // 静止时只更新波面。灯光强度在水面着色时混合，切换时间也能复用同一帧。
 if(r.lastW===rt.width&&r.lastH===rt.height&&r.last.equals(r.proj)&&r.season===season&&r.ice===uni.ice.value)return
 r.lastW=rt.width;r.lastH=rt.height
 r.last.copy(r.proj);r.season=season;r.ice=uni.ice.value
 renderer.setRenderTarget(r.target)
 renderer.render(r.mirror,cam)
}
const moatVS=`
attribute vec4 tone;
attribute vec2 code;
uniform float plane;
#ifdef BROOK
uniform float quarter;
attribute vec4 crown;
#endif
flat out vec4 tint;
flat out float variance;
varying float y0,normalUp;
void main(){
 vec4 p=instanceMatrix*vec4(position,1.);

 tint=tone;variance=code.y;
 #ifdef BROOK
  if(crown.x>=0.){
   vec3 center=instanceMatrix[3].xyz;
   float scale=quarter<.5?crown.x:quarter<1.5?1.:quarter<2.5?crown.y:crown.z;
   if(quarter>1.5&&quarter<2.5&&crown.w>0.)variance=crown.w;
   p.xyz=mix(center,p.xyz,scale);
  }
 #endif
 normalUp=abs(normal.y);
 y0=p.y;
 // 把真实几何关于水面翻转，额外保留视野边缘以供有坡度的水波采样。
 p.y=2.*plane-p.y;
 gl_Position=projectionMatrix*viewMatrix*p;
 gl_Position.xy*=vec2(.87,.708);
}`
const moatFS=`
flat in vec4 tint;
flat in float variance;
varying float y0,normalUp;
uniform float quarter,ice;
void main(){
 if(y0<-.025)discard;
 float k=tint.w,v=variance;
 vec3 c=tint.rgb;
 if(k==2.)c*=quarter>2.5?vec3(.68,.86,.868):vec3(.73,.91,.775);
 if((k==5.||k==6.)&&ice>0.)c=mix(c,vec3(.91,.925,.987),ice*.81);
 vec3 sun=c*vec3(.868,.922,.993)*(.763+.182*normalUp);
 // 辐亮度只来自场景中的窗、屋檐和路灯。暗窗与开灯窗使用正面的同一亮度参数。
 float power=0.;
 if(k==82.)power=.837+.163*abs(v);
 if(k==4.)power=.874;
 if(k==83.)power=pow(.09+.91*smoothstep(.065,.792,v),2.)*.767;
 if(k==3.&&v>.46)power=.126;
 if(k==27.&&v>.55)power=.121;
 if(k==15.&&v>.734)power=.19;
 vec3 hue=v<0.?(v<-.85?vec3(.068,.54,1.):vec3(.557,.821,1.)):mix(vec3(1.,.362,.053),vec3(1.,.769,.326),clamp(v,0.,1.));
 // RGB 只记录实体发光部件，A 记录岸上物体挡住天光的程度，空白处为零。
 gl_FragColor=vec4(hue*power,1.-.74*dot(sun,vec3(.2126,.7152,.0722)));
}`

// 逐行缓存两岸的折线和挑水平台。反射方向沿河时，第二次插值随河道弯曲。
function makeWaterMaps(){
 if(!uni.rippleTile.value){
  // Shared, reproducible microstructure, independent of the tree seed.
  let noise=324813
  const px=new Uint8Array(256*256*4)
  for(let i=0;i<px.length;i++){
   noise=(Math.imul(1664525,noise)+1013904223)>>>0
   px[i]=noise>>>24
  }
  const t=new T.DataTexture(px,256,256)
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.generateMipmaps=true;t.magFilter=T.LinearFilter
  t.minFilter=T.LinearMipmapLinearFilter
  t.needsUpdate=true;uni.rippleTile.value=t
 }
 if(!current.moatOutline)return
 for(let i=0;i<4;i++)uni.railLights.value[i].set(...(current.railLights?.[i]||[0,0,0]))
 for(const [i,lamp] of current.farLights.entries())uni.riverPoles.value[i].set(...lamp)
 const n=1024,buf=new Uint8Array(n*8)
 for(let j=0;j<n;j++){
  const z=-688+(j+.5)*944/n
  let east=shoreX(moatEast,z),west=shoreX(moatWest,z)
  for(const [a,mid,b,d] of current.moatPiers||[])if(abs(z-mid)<d)east=min(east,a)
  if(min(abs(z+255),abs(z+215))<6.75)west=150.07
  if(abs(z-moatPavilion()[1])<4.52)west=moatPavilion()[0]+4.07
  buf[j*4]=round(clamp((west-122)*5,0,255))
  buf[j*4+1]=round(clamp((east-164)*3,0,255))
  for(const side of duo){
   let best=7.9
   for(const [x,h,s,k] of current.quayLights||[]){
    if(k!==side||abs(s-z)>=best)continue
    best=abs(s-z)
    const at=side<0?0:1,offset=n*4+j*4+2*at
    buf[j*4+2+at]=round(128+(s-z)*15)
    buf[offset]=round(side<0?(x-122)*5:(x-164)*3)
    buf[offset+1]=round(h*139)
   }
  }
 }
 const tex=new T.DataTexture(buf,n,2)
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 uni.moatBanksMap.value=current.moatBanksMap=tex
}
