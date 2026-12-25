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
 tShadow:{value:null},tLand:{value:null},depthMatrix:{value:new T.Matrix4()},texel:{value:1/3072},sunDir:{value:V()},ambient:{value:V()},sunColor:{value:V()},night:{value:0},wet:{value:0},ice:{value:0},haze:{value:0},hazeCol:{value:V()},time:{value:0},quarter:{value:2},pickID:{value:-1},activeID:{value:-1},roaming:{value:0},preview:{value:0}
}
function initGPU(){
 try{
 let ctx=stage.getContext('webgl2',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:false,antialias:false,powerPreference:"high-performance"})
 if(!ctx)throw Error('no WebGL2')
 renderer=new T.WebGLRenderer({canvas:stage,context:ctx,alpha:true,antialias:false,premultipliedAlpha:false})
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
 post=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{buf:{value:null},depth:{value:null},invSize:{value:new T.Vector2()},unit:{value:1},bloom:{value:0},ao:{value:1},perspective:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:postFS,depthTest:false,depthWrite:false}))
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
 uni.sunDir.value.copy(s);uni.ambient.value.copy(m.av);uni.sunColor.value.copy(m.dv)
 post.material.uniforms.bloom.value=night
 if(!update&&uni.tShadow.value)return
 let {cx,cz,radius}=current,cam=lightCam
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
 uni.roaming.value=walkState?1:0;lightUpdate(cam)
 renderer.setRenderTarget(rt);renderer.render(world,cam)
 const u=post.material.uniforms
 u.perspective.value=walkState?1:0
 u.unit.value=walkState?2*Math.tan(walkCam.fov*PI/360)/rt.height:(camera.top-camera.bottom)/rt.height;u.ao.value=mobile?.8:1
 renderer.setRenderTarget(null);renderer.render(post,quadCam)
 frames++
}
const vs=`
attribute vec4 tone;
attribute vec2 code;
varying vec4 vc;
varying vec3 vn;
varying vec3 wp;
varying vec2 id;
varying vec2 st;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;
  n=normalize(mat3(instanceMatrix)*n);
  #endif
  vec4 q=modelMatrix*p;
  wp=q.xyz;vn=normalize(mat3(modelMatrix)*n);vc=tone;id=code;st=uv;
  gl_Position=projectionMatrix*viewMatrix*q;
}`
const fs=`
varying vec4 vc;
varying vec3 vn;
varying vec3 wp;
varying vec2 id;
varying vec2 st;
uniform sampler2D tShadow;
uniform sampler2D tLand;
uniform mat4 depthMatrix;
uniform vec3 hazeCol;
uniform float texel,night,wet,ice,haze,time,quarter,activeID,pickID,preview,roaming;
uniform vec3 ambient,sunColor,sunDir;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float shade(vec3 p){
 vec3 t=(depthMatrix*vec4(p+vn*.22,1.)).xyz*.5+.5;
 if(t.x<.001||t.y<.001||t.x>.999||t.y>.999)return 1.;
 float z=t.z-.000067;
 vec2 co=t.xy/texel-.5;
 vec2 f=fract(co);vec2 uv=(floor(co)+.5)*texel;
 vec3 u=vec3(1.-f.x,1.,f.x);vec3 v=vec3(1.-f.y,1.,f.y);
 float l=0.;
 for(int i=0;i<3;i++){
   for(int j=0;j<3;j++)l+=step(z,textureLod(tShadow,uv+vec2(float(i-1),float(j-1))*texel,0.).r)*u[i]*v[j];
 }
 return l*.25;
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
}
void main(){
 vec3 c=vc.xyz,n=normalize(vn);
 float k=vc.w,v=id.y;
 float l=max(0.,dot(sunDir,n));
 float sh=preview>.5?1.:shade(wp);
 float top=max(0.,n.y);
 float lumin=0.;
 float sn=0.;
 float water=0.;
 float win=0.;
 #ifdef LANDING
 if(k>19.5){
   vec4 val=texture2D(tLand,st);
   c=val.rgb;
   if(c.g>c.r*1.075&&c.g>c.b*1.1){
     if(quarter<.5)c*=vec3(.962,1.09,1.16);
     else if(quarter<1.5)c*=vec3(.801,.99,1.12);
     if(quarter>2.5)c*=vec3(1.014,.979,1.106);if(ice>0.)c=mix(c,vec3(.87,.94,.978)*min(1.,c.g*1.22),.91*ice);
   }else if(c.b>c.r*1.28&&c.b>c.g*.93&&c.g>c.r*1.28){
     water=1.;vec2 w=floor(wp.xz*vec2(.4,.68));
     float q=hash(vec2(floor((w.x+floor(w.y*.8))/4.),w.y));
     c+=vec3(.042,.056,.045)*(q-.44);
     if(q>.945)c+=vec3(.33,.23,.16)*(.5+.5*sin(time*1.57+q*381.+w.y));
     if(ice>0.)c=mix(c,vec3(.56,.792,.883),.44*ice);
   }else if(ice>0.)c=mix(c,vec3(.932,.948,.954)*c.g*1.16,.36*ice);
   if(roaming>.5&&water<.5){
     float blade=step(c.r*1.13,c.g)*step(c.b*1.13,c.g);
     vec2 cell=floor(wp.xz*3.6);
     float pat=hash(cell)-.5;
     float fall=1.-smoothstep(12.,68.,distance(wp,cameraPosition));
     c+=(pat*(.043+blade*.058)+.017*(hash(floor(wp.xz*1.55))-.5))*fall;
     if(blade>.5&&hash(cell)>.986&&quarter>1.5&&quarter<2.5)c=mix(c,vec3(.96,.598,.167),.62*fall);
   }
   if(wet>0.){
     float rem=hash(floor(wp.xz*vec2(.46,1.14)));
     c=mix(c,mix(c,c.bgr,.227)*(.80+rem*.135),wet);
     vec2 a=wp.xz*.276;
     float phase=fract(hash(floor(a))*162.+time*1.34);
     float r=length((fract(a)-.5)*vec2(.77,1.06));
     if(rem>.52&&abs(r-.37*phase)<.032)c+=vec3(.26,.34,.39)*(1.-phase)*wet;
   }
 }
 #endif
 if(k==1.||k==2.){
   if(k==1.)c=foliage(v)*c;
   if(ice>0.)sn=(top>.7?.96:.115)*ice;
 }else if(k==3.){
   win=step(.46,v);
   if(quarter>2.5)c*=vec3(1.11,1.16,1.17);
   c+=vec3(.058,.069,.074)*top;
 }else if(k==4.)lumin=1.;
 else if(k==5.||k==6.){
   if(ice>0.)sn=(k==5.?(.10+top*.89):top*.885)*ice;
 }else if(k==7.){water=1.;if(quarter>2.5)c*=vec3(1.3,1.09,1.07);}
 else if(k==8.){lumin=.18;}
 else if(k==10.){c=k==10.&&quarter>2.5?vec3(.82,.91,.955):c;}
 if(sn>0.)c=mix(c,vec3(.964,.989,1.),sn);
 float ns=dot(n,vec3(-.25,1.,.53));
 float grad=dot(n,vec3(.064,.108,.033));
 vec3 a=ambient*(.921+grad);
 float lum=(l*.85+top*.09+.075)*sh;
 vec3 sun=lum*sunColor;
 vec3 light=a+sun;
 if(quarter>2.5)light*=vec3(.977,1.,1.035);
 vec3 base=c*light+vec3(.008,.012,.021)*(1.-sh);
 base=mix(base,c*(light*.65+vec3(.39,.38,.36)),water*.71*(1.-night));
 if(k==3.&&night<.9)base+=vec3(.017,.046,.065)*(1.-night);
 if(night>0.){
   float e=night*(win+lumin);
   e*=1.+.44*(1.-smoothstep(.25,.85,night));
   vec3 bulb=mix(vec3(.984,.604,.197),vec3(1.,.943,.633),fract(v*6.7));
   base=mix(base,bulb,clamp(e,0.,1.));
   if(water>.1)base+=vec3(.016,.067,.071)*(.7+.36*sin(floor(wp.z)*2.+time));
 }
 if(id.x>.5&&preview<.5){
   if(abs(pickID-id.x)<.4)base=mix(base,vec3(1.,.88,.429),.18);
   else if(abs(activeID-id.x)<.4)base+=vec3(.027,.017,.004);
 }
 if(roaming>.5){
   float dist=distance(cameraPosition,wp);
   float mist=1.-exp(-dist*(.00161+.029*haze));
   mist=max(mist,smoothstep(275.,550.,dist));
   base=mix(base,hazeCol,mist*.97);
 }else if(haze>.01)base=mix(base,hazeCol,haze*(.64+smoothstep(.3,.6,gl_FragCoord.z)*.64));
 gl_FragColor=vec4(base,1.);
}`
const postFS=`
varying vec2 v;
uniform sampler2D buf,depth;
uniform vec2 invSize;
uniform float unit,bloom,ao,perspective;
float linearZ(float v){
 return perspective>.5?.095/(1.-v*(1.-.095/720.)):3400.*v;
}
float occ(vec2 uv,float z,float r){
 float d=z-linearZ(textureLod(depth,uv,0.).x);
 return clamp((d-.08)/(r*.94+.036),-1.,1.)*(1.-smoothstep(1.65*r+1.,5.*r+5.,abs(d)));
}
void main(){
 vec4 c=texture2D(buf,v);vec3 a=c.rgb;
 if(c.a<.001){
  if(perspective>.5){gl_FragColor=vec4(0.);return;}
  float da=texture2D(buf,v+vec2(0.,invSize.y*6.)).a;
  if(da>.12)gl_FragColor=vec4(.076,.216,.259,.18*da);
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
 gl_FragColor=vec4(a,c.a);
}`
