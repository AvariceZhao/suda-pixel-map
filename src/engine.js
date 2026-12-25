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
 tShadow:{value:null},tLetters:{value:null},tLand:{value:null},depthMatrix:{value:new T.Matrix4()},texel:{value:1/3072},sunDir:{value:V()},ambient:{value:V()},sunColor:{value:V()},night:{value:0},wet:{value:0},ice:{value:0},haze:{value:0},hazeCol:{value:V()},time:{value:0},quarter:{value:2},pickID:{value:-1},activeID:{value:-1},roaming:{value:0},preview:{value:0}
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
// A face has a single material and object ID. Perspective interpolation can
// turn e.g. 20 into 19.999998 and skip the ground texture on individual pixels.
flat out vec4 vc;
varying vec3 vn;
varying vec3 wp;
flat out vec2 id;
varying vec2 st;
flat out vec2 panelSize;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  panelSize=vec2(1.);
  #ifdef USE_INSTANCING
  if(tone.w>=11.&&tone.w<=19.){
   panelSize=vec2(length(abs(normal.z)>.5?instanceMatrix[0].xyz:instanceMatrix[2].xyz),length(instanceMatrix[1].xyz));
  }else panelSize=vec2(1.);
  p=instanceMatrix*p;
  n=normalize(mat3(instanceMatrix)*n);
  #endif
  vec4 q=modelMatrix*p;
  wp=q.xyz;vn=normalize(mat3(modelMatrix)*n);vc=tone;id=code;st=uv;
  gl_Position=projectionMatrix*viewMatrix*q;
}`
const fs=`
flat in vec4 vc;
varying vec3 vn;
varying vec3 wp;
flat in vec2 id;
varying vec2 st;
flat in vec2 panelSize;
uniform sampler2D tShadow;
uniform sampler2D tLand;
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
// Step the detail back as a panel approaches pixel size. The map and the
// walking camera share the same geometry, including the deep reveals.
float joint(float x,float halfWidth){
 float dd=max(.001,fwidth(x));
 return (1.-smoothstep(halfWidth,halfWidth+dd*.72,abs(fract(x+.5)-.5)))*(1.-smoothstep(.12,.43,dd));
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
 if(k==20.){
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
 else if(k==24.){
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
 else if(k==10.){c=k==10.&&quarter>2.5?vec3(.82,.91,.955):c;}
 else if(k==11.||k==12.){
   // Horizontal brick courses, or larger ashlar panels.
   bool brick=k==11.;
   vec2 a=vec2(abs(n.x)>.65?wp.z:wp.x,wp.y)*(brick?vec2(1.45,3.54):vec2(.486,1.14));
   float dd=max(fwidth(a.y),fwidth(a.x));
   if(brick)a.x+=.5*mod(floor(a.y),2.);
   float speckle=hash(floor(a))-.5;
   float t=1.-smoothstep(.23,1.03,dd);
   float grout=max(joint(a.x,brick?.024:.011),joint(a.y,brick?.048:.02));
   c*=1.+t*speckle*(brick?.22:.071);
   c=mix(c,brick?mix(c,vec3(.85,.79,.694),.27):c*.87,grout*(1.-top));
   sn=top*.87*ice;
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
 }else if(k==16.||k==17.){
   float cell=floor(v+.5);
   vec2 tx=(vec2(mod(cell,16.),15.-floor(cell/16.))+st)/16.;
   float glyph=texture2D(tLetters,tx).a;
   if(glyph<.36||top>.25)discard;
   if(k==17.)lumin=.92;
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
   float a=u-st.y;
   float b=1.-st.y-u;
   float edge=max(joint(a*.5,.011),joint(b*.5,.011));
   float fold=step(0.,a)+step(0.,b);
   float tone=.84+fold*.112+.077*mod(v,2.);
   vec2 p=st*vec2(12.,16.);
   float holes=step(length(fract(p)-.5),.261)*(1.-smoothstep(.13,.81,max(fwidth(p.x),fwidth(p.y))));
   c=mix(vec3(.45,.53,.58),vec3(.899,.934,.946),f)*tone+c*.057;
   c=mix(c,vec3(.941,.967,.978),edge*.83)*(1.-.37*holes);
   sn=ice*(top*.84+.09);
 }else if(k==26.){
   // Faint pavement grain and light snow on the open deck.
   c*=.977+.046*hash(floor(wp.xz*4.));
   sn=ice*top*.43;
 }else if(k==19.){
   vec2 p=st-vec2(.392,.5);
   float rad=length(p*vec2(1.5,1.));
   float vents=step(rad,.408)*.51+step(.72,st.x)*step(st.x,.924)*step(.16,st.y)*step(st.y,.84)*.27;
   c*=1.-vents*(1.-joint(st.y*9.,.09)*.43);
   sn=top*.83*ice;
 }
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
 if((k==3.||k==14.||k==15.)&&night<.9)base+=vec3(.017,.046,.065)*(1.-night);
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
