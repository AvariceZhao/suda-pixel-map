let view={x:0,z:0,y:0,span:720,angle:-.7,elev:.658},fly=null,mode='home',labelsOn=true,gatesOn=true,moveMode=false,focus='',hover='',panel='',folded=false,quiet=false,zoomOverride=0,stampTime=0,liveDraw=true
let drag={},pointers=new Map(),prevTap=null,hiddenLabels=[],overTag='',screen={},frameID=0
const sites=[
 {id:'tcz',name:'天赐庄',address:'十梓街 1 号',angle:-.945,elev:.615,main:'clock',quick:[['clock','钟楼'],['arch','东吴门'],['pagoda','文星阁'],['fangta','方塔食堂'],['bridge','东吴桥'],['ling','凌云楼']],route:['clock','ling'],stroll:['arch','clock','jing','law','zun','pagoda','fangta','zongheng','main7','bridge','ling','nfield']},
 {id:'dsh',name:'独墅湖',address:'仁爱路 199 号',angle:-.648,elev:.667,main:'bing',quick:[['bing','炳麟馆'],['dArch','东吴门'],['enling','恩玲中心'],['arena','文体中心'],['dFood','食堂']],route:['dGate','arena'],stroll:['dArch','bing','dGreen','enling','dClock','water','piano','arena']},
 {id:'ych',name:'阳澄湖',address:'济学路 8 号',angle:-.856,elev:.658,main:'ylib',quick:[['yGate','校门'],['yOne','一教'],['ylib','图书馆'],['yField','操场'],['yLake','湖畔']],route:['yGate','ylib'],stroll:['yGate','avenue','yOne','ylib','yLake','traffic','yField']},
 {id:'wl',name:'未来',address:'久泳西路 1 号',angle:.874,elev:.66,main:'futureCenter',quick:[['fArch','东吴门'],['futureCenter','双塔'],['teach','教学中心'],['newClock','钟楼'],['fField','操场']],route:['fgate','futureCenter'],stroll:['fGate','fArch','arcade','futureCenter','exchange','teach','fField','newClock']}
]
function sxy(x,z,y=0,v=view){
 let a=v.angle,h=v.elev,u=x-v.x,w=z-v.z,s=D/v.span
 return [W*.5+(u*cos(a)-w*sin(a))*s,D*.5+((u*sin(a)+w*cos(a))*sin(h)-(y-v.y)*cos(h))*s]
}
function panPose(v,dx,dy){
 let s=v.span/D,a=v.angle,y=dy/max(.16,sin(v.elev))
 v.x-=s*(dx*cos(a)+y*sin(a));v.z-=s*(-dx*sin(a)+y*cos(a))
 return v
}
function offsetPose(v){
 let r=$('drawer'),x=W/2,y=D/2
 if(!r||r.hidden||quiet)return v
 let b=r.getBoundingClientRect()
 if(tiny()&&D>=W){y=(b.top+min(125,D*.17))/2}
 else{x=(W+b.right-64)/2;y=D*.52}
 return panPose(v,x-W/2,y-D/2)
}
function maxField(){return max((site?1080:1630)*D/W,site?990:1470)*1.34}
function limitPose(p){
 let {cx,cz}=current
 p.span=clamp(p.span,13.9,maxField());p.elev=clamp(p.elev,.155,1.5699)
 p.x=clamp(p.x,cx-(site?600:865),cx+(site?600:865));p.z=clamp(p.z,cz-(site?560:848),cz+(site?560:848))
 return p
}
function framePoints(ps,a,e,route=false,topDown=false){
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 for(let [x,z,y=0] of ps){
  let u=x*cos(a)-z*sin(a),v=(x*sin(a)+z*cos(a))*sin(e)-y*cos(e)
  left=min(left,u);right=max(right,u);top=min(top,v);bottom=max(bottom,v)
 }
 let cx=(left+right)*.5,cz=(top+bottom)*.5/sin(e),padX=2*min(100,W*.079)
 let y1=clamp(D*.13,93,122),y2=D-clamp(D*.145,110,132),x1=padX*.5,x2=W-x1
 if(tiny()&&D>=W){
   x1=10;x2=W-14;y1=158;y2=D-151
   if(!$('clockPanel').hidden){let b=$('clockPanel').getBoundingClientRect();y2=b.top-7;y1=min(156,y2*.39)}
   else if(panel==='plan'||panel==='browse'){let b=$('drawer').getBoundingClientRect();y2=b.top-7;y1=min(156,y2*.39)}
 }else if(D<677){y1=D<481?44:73;y2=D-(D<481?65:79)}
 if(quiet){x1=y1=12;x2=W-12;y2=D-12}
 if(route&&panel==='plan'&&!quiet){
  let b=$('drawer').getBoundingClientRect()
  if(tiny()&&D>=W){y2=b.top-20;x2=W-34;y1=144}
  else{x1=b.right+24;x2=W-70;y1=max(122,y1)}
 }
 if(y2-y1<145){if(y2>120&&tiny()&&D>=W){y1=60}else{y1=D*.2;y2=D*.84}}
 if(x2-x1<156){x1=W*.05;x2=W*.93}
 let d=max((right-left)*D/(x2-x1),(bottom-top)*D/(y2-y1))*(route?1.238:1.015)
 let p={x:cx*cos(a)+cz*sin(a),z:-cx*sin(a)+cz*cos(a),y:0,span:max(route?145:196,d),angle:a,elev:e}
 if(tiny()&&!route&&W/D<.79&&!topDown&&!quiet&&$('clockPanel').hidden&&!panel){
  p.span/=1.014
 }
 return limitPose(panPose(p,(x2+x1-W)*.5,(y1+y2-D)*.5))
}
function homePose(north=false){
 if(flat)north=false
 let s=sites[site],pts=current.border.flatMap(([x,z])=>[[x,z,-12.4],[x,z,8]])
 return framePoints(pts,north?0:s.angle,north?1.5698:!flat&&tiny()&&D>W*1.2?.853:s.elev,false,north)
}
function focusPose(p,side=0){
 if(flat){let s=sites[site];return offsetPose({x:p.x,z:p.z,y:max(2,p.h*.34),span:max(193,p.size*1.28)*(tiny()&&D>W?1.63:1),angle:s.angle,elev:s.elev})}
 let v={x:p.x,z:p.z,y:max(2,p.h*.368),span:p.size,angle:p.angle+side*PI*.5,elev:p.elev}
 if(tiny()&&D>=W){
  v.span*=clamp((D/W)*.84,1.38,2.5)
  if(p.id==='bridge'){v.x=177;v.z=76;v.angle-=.31;v.elev=.49;v.span*=1.17}
 }
 else if(panel&&W<1120)v.span*=1.13
 return offsetPose(v)
}
function jump(p,ms=710,next='free'){
 limitPose(p);mode=next
 let delta=p.angle-view.angle
 p.angle=view.angle+atan2(sin(delta),cos(delta))
 if(flat){p.angle=sites[site].angle;p.elev=sites[site].elev}
 if(ms<=0||reduce){Object.assign(view,p);fly=null}
 else fly={from:{...view},to:p,t0:performance.now(),ms}
 dirty=true
}
function glide(t){
 if(!fly)return
 let {from:f,to:b,t0,ms}=fly,u=clamp((t-t0)/ms,0,1),k=ease(u)
 for(let prop of ['x','y','z','angle','elev'])view[prop]=lerp(f[prop],b[prop],k)
 let far=hypot(f.x-b.x,f.z-b.z),extra=max(0,far*.49-min(f.span,b.span)*.52)
 view.span=Math.exp(lerp(Math.log(f.span),Math.log(b.span),k))+sin(k*PI)*extra
 if(u>=1){Object.assign(view,b);fly=null}
 dirty=true
}
function project(){
 if(walkState)return
 $('atlas').classList.toggle('closeup',view.span<min(504,880*D/W)||mode==='route'||mode==='follow'||mode==='focus')
 let {x,z,y,span,angle:a,elev:e}=view,h=span*.5,w=h*W/D
 camera.left=-w;camera.right=w;camera.top=h;camera.bottom=-h
 camera.position.set(x+sin(a)*cos(e)*1540,y+sin(e)*1540,z+cos(a)*cos(e)*1540)
 camera.lookAt(x,y,z);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 $('compass').style.transform='rotate('+(a*180/PI).toFixed(2)+'deg)'
 let s=D/span/current.scale
 let n=[5,10,20,25,50,100,200,250,500,1000].reduce((a,b)=>abs(a*s-60)<abs(b*s-60)?a:b)
 $('scale').style.width=max(37,n*s)+'px';$('scale').firstChild.textContent=n+' 米'
}
function overlap(a,b,g=4){return a[0]<b[2]+g&&a[2]+g>b[0]&&a[1]<b[3]+g&&a[3]+g>b[1]}
function createLabels(){
 let root=$('tags');root.replaceChildren()
 for(let p of spots){
  let b=document.createElement('button')
  b.type='button';b.textContent=p.short;b.className='tag'+(p.cat==='校门'?' bar':'')
  b.title=p.name;b.dataset.pin=p.id;b.setAttribute('aria-label',p.name)
  root.append(b);p.el=b
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pointers.size){overTag=p.id;setHover(p.id)}})
  b.addEventListener('pointerleave',()=>{if(overTag===p.id){overTag='';setHover('')}})
 }
 measureLabels()
}
function measureLabels(){
 for(let p of spots){p.el.hidden=false;p.el.classList.remove('side')}
 for(let p of spots){p.w=p.el.offsetWidth;p.lh=p.el.offsetHeight}
}
function placeLabels(){
 let showFangta=site===0&&mode==='area'&&currentArea==='fangta'
 let noLabels=quiet||panel==='plan'&&!!trip,small=tiny(),limit=small?(showFangta?10:7):W<1101?12:15
 if(noLabels){$('tags').style.visibility='hidden';return}
 $('tags').style.visibility=''
 let blocked=[]
 for(let el of $$('#hud>:not(#tags):not([hidden])')){
  if(el.id==='conditions')continue
  let b=el.getBoundingClientRect()
  if(b.width>1)blocked.push([b.left,b.top,b.right,b.bottom])
 }
 for(let row of $$('#conditions .settingRow')){
  let b=row.getBoundingClientRect();if(b.width>0)blocked.push([b.left,b.top,b.right,b.bottom])
 }
 let busyRects=[...blocked]
 let list=[],vis=0
 for(let p of spots){
  let on=p.id===focus||p.id===hover
  let gate=p.cat==='校门'
  if((gate?!gatesOn:!labelsOn)&&!(panel==='plan'))continue
  let sc=D/view.span,top=max(p.h,p.peak-.4,1)
  let [x,y]=sxy(p.x,p.z,top),stem=small?8:12
  if(x<0||x>W||y<0||y>D+20)continue
  let a=round(x-p.w*.5),b=round(y-p.lh-stem)
  let r=[a,b,a+p.w,b+p.lh+stem*.51]
  let side=showFangta&&!fly&&!flat&&sc<2.62&&['new5','b13','b14','b15'].includes(p.id)&&x>=p.w+17
  if(side){
   y=sxy(p.x,p.z,top*.83)[1]
   stem=clamp(round(x-p.w-9),8,43)
   a=round(x-p.w-stem);b=round(y-9.5);r=[a,b,x,b+19]
  }
  let hot=p.id===focus?1:p.id===hover?2:0
  let priority=on?-100:p.rank+(p.id===sites[site].main?-6:0)+hypot((x-W*.5)/W,(y-D*.5)/D)*.35
  if(showFangta&&inArea(p,'fangta')&&!on)priority-=14
  if(focus===p.id&&mode==='focus'&&panel==='detail'&&view.span<280)priority=-102
  list.push({p,r,a,b,priority,hot,x,y,stem,side})
 }
 list.sort((a,b)=>a.priority-b.priority)
 let shown=new Set()
 for(let {p,r,a,b,priority,hot,x,y,stem,side} of list){
  if(vis>=limit&&!hot)continue
  if(small&&view.span>620&&p.rank>1&&!hot)continue
  if(r[0]<7||r[2]>W-7||r[1]<6||r[3]>D-4)continue
  if(busyRects.some(c=>overlap(c,r,side?1:small?5:8))){
   if(side)continue
   if(!hot&&p.rank>1&&!(showFangta&&priority<0)||busyRects.some(c=>overlap(c,[x-4,y-5,x+4,y+1],2)))continue
   let step=small?13:17,ok=false
   for(let extra of [step,step*2]){
    let v=[r[0],r[1]-extra,r[2],r[3]-extra]
    if(v[1]>5&&!busyRects.some(c=>overlap(c,v,small?4:7)||overlap(c,[x-1,v[3],x+1,y],2))){r=v;b-=extra;stem+=extra;ok=true;break}
   }
   if(!ok)continue
  }

  shown.add(p);busyRects.push(r);vis++
  p.el.classList.toggle('side',side)
  p.el.style.setProperty('--stem',stem+'px')
  p.el.style.transform='translate('+a+'px,'+b+'px)'
  p.el.classList.toggle('hot',!!hot)
 }
 for(let p of spots)p.el.hidden=!shown.has(p)
}
function pickAt(sx,sy){
 let {angle:a,elev:e,x,z,y,span}=view,c=cos(a),s=sin(a)
 let u=(sx-W*.5)*span/D,v=(sy-D*.5)*span/(D*sin(e))
 let ox=x+c*u+s*v,oz=z-s*u+c*v,dx=s*cos(e)/sin(e),dz=c*cos(e)/sin(e)
 let top=-Infinity,name=''
 function test(id,o){
  if(o[8])return
  let [x,z,b,w,d,h,c,s]=o
  let xx=(ox-x)*c-(oz-z)*s,zz=(ox-x)*s+(oz-z)*c,vx=dx*c-dz*s||1e-9,vz=dx*s+dz*c||1e-9
  let h1=(w-xx)/vx,h2=(-w-xx)/vx,k1=(d-zz)/vz,k2=(-d-zz)/vz
  let lo=max(min(h1,h2),min(k1,k2),b-y),hi=min(max(h1,h2),max(k1,k2),b+h-y)
  if(hi>=lo&&hi>top){top=hi;name=id}
 }
 for(let p of spots){
  if(!p.boxes)continue
  if(!p.lims){
   let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity,upper=0
   for(let [x,z,b,w,d,h,c,s] of p.boxes){let a=abs(c)*w+abs(s)*d,r=abs(s)*w+abs(c)*d;x0=min(x0,x-a);x1=max(x1,x+a);z0=min(z0,z-r);z1=max(z1,z+r);upper=max(upper,b+h)}
   p.lims=[x0,x1,z0,z1,upper]
  }
  let [x0,x1,z0,z1,b]=p.lims
  let x2=ox-dx*y,z2=oz-dz*y,x3=x2+dx*b,z3=z2+dz*b
  if(max(x2,x3)<x0||min(x2,x3)>x1||max(z2,z3)<z0||min(z2,z3)>z1)continue
  for(let o of p.boxes)test(p.id,o)
 }
 for(let h of hot)test(h.id,[h.x,h.z,h.y,h.w/2,h.d/2,h.h,cos(h.a),sin(h.a)])
 return name
}
function setHover(id){
 if(id===hover)return
 hover=id;uni.pickID.value=by?.[id]?.num||-1
 stage.classList.toggle('on',!!id);dirty=true
}
function stopCamera(){
 if(following){following=false;updatePlanner()}
 if(touring)endTour()
 fly=null;mode='free';setHover('')
}
function magnify(scale,x=W/2,y=D/2,fast=false){
 let prev=fly?.zoom?{...fly.to}:{...view}
 stopCamera()
 let end=limitPose({...prev,span:prev.span*scale}),k=prev.span/end.span-1
 panPose(end,-(x-W/2)*k,-(y-D/2)*k)
 jump(end,fast?0:144);if(fly)fly.zoom=true
}
function startPointer(e){
 if(walkState){startLook(e);return}
 if(e.button>2)return
 if(!$('clockPanel').hidden)hideClock()
 let pin=e.target.closest('.tag')?.dataset.pin||''
 let {clientX:x,clientY:y,pointerId:id}=e
 if(pointers.size===0){
  drag={x,y,px:x,py:y,moved:false,pan:flat||moveMode||e.button!==0||e.ctrlKey||e.shiftKey,pin,t:performance.now()}
 }else drag.moved=true
 pointers.set(id,[x,y])
 stage.setPointerCapture(id)
 stage.classList.add('drag')
 if(e.button===2)e.preventDefault()
}
function pinchInfo(){
 let [[x,z],[u,v]]=[...pointers.values()]
 return [max(4,hypot(u-x,v-z)),(x+u)/2,(z+v)/2,atan2(v-z,u-x)]
}
function movePointer(e){
 if(walkState){moveLook(e);return}
 let x=e.clientX,y=e.clientY
 if(!pointers.has(e.pointerId)){
  if(!fly&&!pointers.size&&e.pointerType==='mouse'&&performance.now()-stampTime>34){
   setHover(pickAt(x,y));stampTime=performance.now()
  }
  return
 }
 e.preventDefault()
 let multi=pointers.size>=2
 let pair=multi&&pinchInfo()
 pointers.set(e.pointerId,[x,y])
 if(!drag.moved&&hypot(x-drag.x,y-drag.y)<4.66)return
 drag.moved=true;stopCamera()
 if(multi){
  let t=pinchInfo()
  magnify(pair[0]/t[0],t[1],t[2],true)
  panPose(view,t[1]-pair[1],t[2]-pair[2])
  if(!flat)view.angle+=atan2(sin(t[3]-pair[3]),cos(t[3]-pair[3]))
 }else{
  let dx=x-drag.px,dy=y-drag.py
  if(drag.pan)panPose(view,dx,dy)
  else {view.angle-=dx*.00632;view.elev+=dy*.00468}
 }
 drag.px=x;drag.py=y;limitPose(view);dirty=true
}
function releasePointer(e){
 if(walkState){stopLook(e);return}
 if(!pointers.has(e.pointerId))return
 pointers.delete(e.pointerId)
 if(pointers.size){[drag.px,drag.py]=[...pointers.values()][0];drag.moved=true;drag.pan=true;return}
 stage.classList.remove('drag')
 if(!drag.moved&&e.type==='pointerup'&&e.button===0){
  let id=drag.pin||pickAt(e.clientX,e.clientY)
  if(id){selectPlace(id);prevTap=null}
  else if(prevTap&&performance.now()-prevTap.t<340&&hypot(prevTap.x-e.clientX,prevTap.y-e.clientY)<28){
   magnify(.59,e.clientX,e.clientY);prevTap=null
  }else{
   prevTap={t:performance.now(),x:e.clientX,y:e.clientY}
   if(panel&&panel!=='plan')closeDrawer(true)
  }
 }
}
function controls(){
 for(let el of [stage,$('tags')]){
  el.addEventListener('contextmenu',e=>e.preventDefault())
  el.addEventListener('wheel',e=>{
   e.preventDefault()
   if(walkState)return
   let k=clamp(e.deltaY*(e.deltaMode===1?22:1),-200,200)
   magnify(Math.exp(k*(e.ctrlKey?.0061:.00169)),e.clientX,e.clientY)
  },{passive:false})
  el.addEventListener('pointerdown',startPointer)
 }
 stage.addEventListener('pointermove',movePointer,{passive:false})
 for(let key of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(key,releasePointer)
 stage.addEventListener('pointerleave',()=>{if(!pointers.size)setHover('')})
 $('tags').addEventListener('click',e=>{let id=e.target.closest('.tag')?.dataset.pin;if(e.detail===0&&id)selectPlace(id)})
 window.addEventListener('keydown',e=>{
  if(walkState){walkKeyDown(e);return}
  if(e.key==='Escape'){e.preventDefault();escapeUI();return}
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea')||!$('shade').hidden)return
  if(e.key===' '&&e.target.closest('button,a')&&e.target.matches(':focus-visible'))return
  let k=e.key.toLowerCase(),cmd=({'?':'help','/':'browse','f':'full','p':'plan','v':'roam','h':'quiet','r':'home','m':'pan','b':'labels','g':'gates','n':'north','t':'clock','k':'snap','=':'plus','+':'plus','-':'minus',' ':'cycle'})[k]
  if(cmd){e.preventDefault();act(cmd);return}
  if(['1','2','3','4'].includes(k)){switchSite(Number(k)-1);return}
  if(k==='j')setSeason((season+1)%4)
  if(k==='l')setMoment((tod+1)%4)
  if(k.startsWith('arrow')||['w','a','s','d'].includes(k)){
   e.preventDefault();stopCamera()
   let x=k==='arrowleft'||k==='a'?-1:k==='arrowright'||k==='d'?1:0,z=k==='arrowup'||k==='w'?-1:k==='arrowdown'||k==='s'?1:0
   if(moveMode||e.shiftKey||flat||k.length===1)panPose(view,-x*35,-z*35)
   else{view.angle+=x*.089;view.elev-=z*.064}
   limitPose(view);dirty=true
  }
 })
}
