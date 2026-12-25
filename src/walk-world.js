// Spatial buckets for the pedestrian camera. Geometry and the walkable surface use
// the same instance transforms. In particular, a ramp and the pavement under it
// must not be collapsed into one height value.
let walkState=null,walkCam=new T.PerspectiveCamera(63,1,.095,720)
walkCam.layers.enableAll()
const walkKey=(x,z)=>floor(x/14)+floor(z/14)*4096
function buildWalkWorld(arr){
 let tiles=new Map(),cells=new Map(),bridgePart=by.bridge?.num||-1
 function addObstacle(o){
  const {x,z,w,d,c,s}=o,sx=w*abs(c)+d*abs(s)+1,sz=w*abs(s)+d*abs(c)+1
  for(let u=floor((x-sx)/14);u<=floor((x+sx)/14);u++)for(let v=floor((z-sz)/14);v<=floor((z+sz)/14);v++){
   let idx=u+v*4096
   if(!cells.has(idx))cells.set(idx,[])
   cells.get(idx).push(o)
  }
 }
 for(let o of current.bridgeSolids||[])addObstacle(o)
 current.walkCells=cells
 // Bucket only the local segments. Overpasses can share a tile with a
 // second stretch of the spiral, a towpath or the road below.
 current.deckCells=new Map()
 for(let r of roads)if(r.deck)for(let i=1;i<r.ps.length;i++){
  let [a,b]=r.ps[i-1],[u,v]=r.ps[i],dx=u-a,dz=v-b
  let half=r.w*.5-(r.stairs ? .56 : 1.01),inv=1/(dx*dx+dz*dz)
  let edge={a,b,dx,dz,inv,half,y:r.deck[i-1],rise:r.deck[i]-r.deck[i-1],stairs:r.stairs}
  for(let j=floor((min(a,u)-half)/14);j<=floor((max(a,u)+half)/14);j++)
   for(let k=floor((min(b,v)-half)/14);k<=floor((max(b,v)+half)/14);k++){
    let idx=j+k*4096
    if(!current.deckCells.has(idx))current.deckCells.set(idx,[])
    current.deckCells.get(idx).push(edge)
   }
 }
 current.crossings=roads.filter(r=>!r.deck)
 for(let i=0;i<arr.length;i+=11){
  let x=arr[i],z=arr[i+1],cy=arr[i+2],w=arr[i+3]/2,d=arr[i+4]/2,h=arr[i+5]/2
  let key=floor(x/132)+4096*floor(z/132)
  if(!tiles.has(key))tiles.set(key,[])
  let batch=tiles.get(key)
  for(let j=0;j<11;j++)batch.push(arr[i+j])
  let kind=arr[i+7],n=arr[i+10]
  if(kind===24||cy-h>16||cy+h<.12||w+d<.17)continue
  let a=arr[i+9]
  addObstacle({x,z,w,d,base:cy-h,top:cy+h,c:cos(a),s:sin(a),kind,n,deck:n===bridgePart})
 }
 for(let values of tiles.values()){
  let m=blocksMesh(values)
  m.frustumCulled=true;m.computeBoundingSphere();world.add(m)
 }
}
function onCampus(x,z){
 let poly=current.border,inside=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  let a=poly[i],b=poly[j]
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside
 }
 return inside
}
function inWater(x,z){
 let lake=false
 for(let [a,b,u,v,r] of rivers)if(distLine(x,z,a,b,u,v)<r+.17){lake=true;break}
 if(!lake)for(let [a,b,w,d,r] of waters){
  if(hypot(max(0,abs(x-a)-w*.5+r),max(0,abs(z-b)-d*.5+r))<r+.12){lake=true;break}
 }
 if(!lake)return false
 for(let r of current.crossings){
  for(let k=1;k<r.ps.length;k++)if(distLine(x,z,...r.ps[k-1],...r.ps[k])<r.w*.5-.21)return false
 }
 return true
}
function bridgeLevel(x,z,y,normal=null){
 let nearby=current.deckCells?.get(walkKey(x,z))
 if(!nearby)return -1
 let height=-1,best=Infinity
 for(let e of nearby){
  let {a,b,dx,dz,inv,half,rise}=e
  let t=clamp(((x-a)*dx+(z-b)*dz)*inv,0,1),h=e.y+rise*t
  // Only a new map drop may choose the highest of two overlapping roads.
  if(y!=null&&abs(y-h)>.92)continue
  let d=(x-a-dx*t)**2+(z-b-dz*t)**2
  if(d>half*half)continue
  // At the zebra crossing prefer the road camber over the short flat landing.
  if(e.stairs)d+=100
  if(y==null&&abs(h-height)>.92?h<=height:d>=best)continue
  height=h;best=d
  if(normal)normal.set(-dx*rise*inv,1,-dz*rise*inv).normalize()
 }
 return height
}
function inTile(o,x,z,r){
 let u=x-o.x,v=z-o.z
 let a=abs(o.c*u-o.s*v)-o.w,b=abs(o.s*u+o.c*v)-o.d
 return a<r&&b<r&&(a<=0||b<=0||a*a+b*b<r*r)
}
function slopeOffset(o,x,z){
 return o.slope?o.slope*clamp((x-o.x)*o.c-(z-o.z)*o.s,-o.w,o.w):0
}
function stepLevel(x,z,y,r=.63){
 if(!onCampus(x,z))return null
 let deck=bridgeLevel(x,z,y)
 if(deck<0&&inWater(x,z))return null
 let list=current.walkCells.get(walkKey(x,z)),top=max(0,deck)
 if(list){
  for(let o of list){
   if(o.top<=top||o.top-y>.64&&o.kind!==10||o.kind===10&&o.top-y>1.14||o.deck||o.kind===1||o.kind===2)continue
   if(inTile(o,x,z,r))top=o.top
  }
  for(let o of list){
   let rise=slopeOffset(o,x,z)
   if(o.base+rise>top+3.11||o.top+rise<=top+.034)continue
   if(o.deck&&deck>=0&&o.top+rise<top+.8)continue
   if(o.kind===1&&o.base>top+2.88)continue
   if(inTile(o,x,z,r))return null
  }
 }
 if(top<y-1.23)return null
 return top
}
function cameraBlock(x,z,y,r=.24,skip=0){
 let list=current.walkCells.get(walkKey(x,z))
 if(!list)return false
 for(let o of list){
  let h=y-slopeOffset(o,x,z)
  if((!skip||o.n!==skip)&&o.base<h+r&&o.top>h-r&&inTile(o,x,z,r))return true
 }
 return false
}
const starts=[
 [0,83,0,.217], [0,-94,0,.21], [-86,-6,H,.071], [237,0,-H,.285]
]
function facePlace(p,x,z,y){
 let d=hypot(p.x-x,p.z-z)
 let yaw=atan2(p.x-x,z-p.z)
 let pitch=clamp(atan2(max(1.5,p.h*.39)-y-2.46,max(5,d)),-.16,.57)
 return {x,z,y,yaw,pitch}
}
function streetStart(id=''){
 let p=by[id],best=null,score=Infinity
 if(!p){
  let [x,z,yaw,pitch]=starts[site]
  return {x,z,y:stepLevel(x,z,0)??0,yaw,pitch}
 }
 if(!site&&['b13','b14','b15'].includes(id)){
  let z=({b13:-367,b14:-388,b15:-410.25})[id]
  // The number plates face the east path. Look northwest from each gap.
  return {x:-125,z,y:0,yaw:-1.02,pitch:.314}
 }
 if(id==='bridge'){
  let [x,z]=p.entry
  return {x,z,y:bridgeLevel(x,z,null),yaw:-1.668,pitch:-.127}
 }
 if(id==='arch')return {x:0,z:-135,y:0,yaw:PI,pitch:.205}
 if(id==='clock')return {x:1,z:72,y:0,yaw:-.016,pitch:.26}
 if(id==='bing')return {x:0,z:-94,y:0,yaw:0,pitch:.21}
 if(id==='ylib')return {x:-76,z:-6,y:0,yaw:H,pitch:.08}
 if(id==='green')return {x:0,z:136,y:0,yaw:0,pitch:.048}
 if(id==='lib')return {x:12,z:-182,y:0,yaw:H,pitch:.277}
 if(id==='red')return {x:40,z:-102,y:0,yaw:0,pitch:.171}
 if(id==='cun')return {x:12,z:-232,y:0,yaw:H,pitch:.202}
 if(id==='science')return {x:-46,z:-654,y:0,yaw:PI,pitch:.194}
 if(id==='jing')return {x:-25,z:45,y:0,yaw:-1.66,pitch:.287}
 if(id==='ge'||id==='weig'||id==='zishi')return {x:p.x>0?19:-19,z:p.z,y:0,yaw:p.x>0?H:-H,pitch:.207}
 if(id==='museum')return {x:37,z:134,y:0,yaw:1.682,pitch:.254}
 if(id==='law')return {x:4,z:134,y:0,yaw:PI,pitch:.219}
 if(id==='nfield')return {x:346,z:-775,y:0,yaw:0,pitch:.062}
 if(id==='nFood')return {x:555,z:-790,y:0,yaw:-.008,pitch:.224}
 if(id==='seven')return {x:175,z:144,y:0,yaw:PI,pitch:.31}
 if(id==='newClock')return {x:10,z:172,y:0,yaw:.32,pitch:.471}
 if(id==='eastlib')return {x:699,z:45,y:0,yaw:.285,pitch:.223}
 if(id==='yifu')return {x:-16,z:-182,y:0,yaw:-1.554,pitch:.256}
 if(id==='nlib')return {x:538,z:-709,y:0,yaw:.356,pitch:.335}
 if(id==='arena')return {x:184,z:153,y:0,yaw:0,pitch:.21}
 if(id==='dining')return {x:42,z:-449,y:0,yaw:1.445,pitch:.215}
 if(id==='dClock')return {x:41,z:-55,y:0,yaw:1.46,pitch:.455}
 if(id==='dFood')return {x:192.7,z:-149,y:0,yaw:1.68,pitch:.457}
 if(id==='dCanteen')return {x:301,z:118,y:0,yaw:1.32,pitch:.311}
 if(id==='dOne')return {x:311,z:-121,y:0,yaw:.16,pitch:.302}
 if(id==='sports')return {x:270,z:90,y:0,yaw:.039,pitch:.211}
 if(id==='goldschool')return {x:32,z:115,y:0,yaw:1.27,pitch:.25}
 if(id==='goldBiz')return {x:63,z:80,y:0,yaw:-.17,pitch:.35}
 if(id==='dArch')return {x:104,z:-154,y:0,yaw:H,pitch:.201}
 if(id==='fangta')return {x:-113,z:-425,y:0,yaw:.282,pitch:.183}
 if(id==='pagoda')return {x:-46,z:-362,y:0,yaw:0,pitch:.225}
 if(id==='finance')return {x:638,z:34,y:0,yaw:PI,pitch:.239}
 if(id==='gym')return {x:697,z:-37,y:0,yaw:.281,pitch:.233}
 if(id==='hongyuan')return {x:-63,z:-204,y:0,yaw:0,pitch:.302}
 if(id==='zhi')return {x:-62,z:-260,y:0,yaw:-.093,pitch:.409}
 if(id==='e4')return {x:419,z:-25.7,y:0,yaw:-1.432,pitch:.306}
 if(id==='e5')return {x:416.7,z:-63,y:0,yaw:-1.629,pitch:.248}
 if(id==='e7')return {x:418,z:-94,y:0,yaw:-1.529,pitch:.289}
 if(id==='experts')return {x:-363,z:35,y:0,yaw:H,pitch:.269}
 if(id==='dTeacher2')return {x:-246,z:-5,y:0,yaw:-1.064,pitch:.309}
 if(id==='train')return {x:201,z:-150,y:0,yaw:1.015,pitch:.254}
 if(id==='laser')return {x:-110,z:-319,y:0,yaw:.28,pitch:.341}
 if(id==='sport')return {x:-148,z:-304,y:0,yaw:-.154,pitch:.284}
 if(id==='boyuan')return {x:63,z:-319,y:0,yaw:.28,pitch:.34}
 if(id==='yiyuan')return {x:-53,z:-363,y:0,yaw:2.76,pitch:.37}
 if(id==='yGate')return {x:-322,z:-19,y:0,yaw:1.833,pitch:.186}
 if(id==='fFood')return {x:179,z:177,y:0,yaw:-.469,pitch:.333}
 if(id==='westMeal')return {x:-239,z:-185,y:0,yaw:.583,pitch:.328}
 if(id==='pharm')return {x:-30,z:115,y:0,yaw:-1.73,pitch:.272}
 if(id==='xiarun')return {x:45,z:-105,y:0,yaw:-3.018,pitch:.328}
 if(id==='dHome101')return {x:292,z:-23.6,y:0,yaw:1.128,pitch:.395}
 if(id==='yMain')return {x:-242,z:-18,y:0,yaw:0,pitch:.181}
 if(id==='yC1')return {x:-128,z:141,y:0,yaw:-H,pitch:.185}
 if(id==='yOne')return {x:-61,z:-9,y:0,yaw:-.645,pitch:.232}
 if(id==='yTwo')return {x:-115,z:8,y:0,yaw:-2.95,pitch:.223}
 if(id==='meeting')return {x:-117,z:-2,y:0,yaw:-2.816,pitch:.352}
 if(id==='fStudy')return {x:-73,z:-66,y:0,yaw:.666,pitch:.384}
 if(id==='fAdmin')return {x:-123,z:75,y:0,yaw:-2.3,pitch:.379}
 if(id==='fLib')return {x:-158,z:-65,y:0,yaw:.602,pitch:.377}
 if(id==='fArch')return {x:288,z:0,y:0,yaw:-H,pitch:.233}
 if(id==='futureCenter'||id==='innov')return {x:225,z:0,y:0,yaw:-H,pitch:.316}
 if(id==='arcade')return {x:210,z:-32,y:0,yaw:-1.03,pitch:.225}
 if(id==='teach')return {x:213,z:16,y:0,yaw:2.987,pitch:.254}
 if(id==='fdorm')return {x:172,z:235,y:0,yaw:2.99,pitch:.32}
 let from=nav.nodes[p.node],target=clamp(max(p.size*.414,p.h*1.4),27,115)
 function consider(x,z,y,extra){
  let range=hypot(x-p.x,z-p.z),cost=hypot(x-from.x,z-from.z)*.39+abs(target-range)+extra
  if(cost>score||range<6)return
  let ground=stepLevel(x,z,y,.8)
  if(ground===null||cameraBlock(x,z,ground+2.4,.66))return
  let toY=max(2,p.h*.43)
  let nearest=range,ux=(p.x-x)/range,uz=(p.z-z)/range
  for(let i=1;i<range-1;i+=1.11){
   let a=x+ux*i,b=z+uz*i
   if(cameraBlock(a,b,ground+2.46,.535)){nearest=i;break}
  }
  cost+=max(0,min(target*.51,28)-nearest)*2.61
  for(let i=1;i<=9;i++)if(cameraBlock(x-ux*i,z-uz*i,ground+3.013,.55)){cost+=min(14,(10-i)*2.4);break}
  for(let i=2;i<range-3;i+=1.1){
   let k=i/range
   if(cameraBlock(lerp(x,p.x,k),lerp(z,p.z,k),lerp(ground+2.5,toY,k),.29,p.num)){cost+=i<6?56:28;break}
  }
  if(cost>=score)return
  let look=clamp(atan2(max(1.55,p.h*.379)-ground-2.46,max(7,nearest)),-.16,.53)
  // Prefer a clear view around the subject as well as the exact centre.
  // A nearby canopy or lamp can hide the whole doorway in portrait mode.
  let slope=Math.tan(look)
  for(let t of [0,-.155,.155,-.33,.33]){
   let ax=ux-uz*t,az=uz+ux*t
   for(let u=1.24,far=min(range-.4,19);u<far;u+=1.08){
    let X=x+ax*u,Z=z+az*u,Y=ground+2.46+u*slope
    if(cameraBlock(X,Z,Y,.56)){
     if(cameraBlock(X,Z,Y,.56,p.num))cost+=(t===0?18:abs(t)<.2?9:4)*min(1.5,12/u)
     break
    }
   }
   if(cost>=score)return
  }
  if(cost<score){score=cost;best=facePlace(p,x,z,ground);best.pitch=look}
 }
 consider(from.x,from.z,from.y,0)
 for(let l of nav.lines){
  let t=clamp(((p.x-l.x)*l.dx+(p.z-l.z)*l.dz)/(l.dx*l.dx+l.dz*l.dz),0,1)
  let vx=l.x+t*l.dx,vz=l.z+t*l.dz
  if(hypot(p.x-vx,p.z-vz)>target*2.3)continue
  let d=hypot(l.dx,l.dz)
  for(let k=-6;k<=6;k++){
   let u=clamp(t+k*target/(5*d),0,1)
   consider(l.x+u*l.dx,l.z+u*l.dz,lerp(l.y,l.b,u),1)
  }
 }
 return best||streetStart()
}
function buildMiniature(){
 if(current.mini)return current.mini
 let c=canvas(1650),g=c.getContext('2d'),s=c.width/current.texSize
 g.drawImage(current.texture.image,0,0,c.width,c.height)
 g.setTransform(s,0,0,s,c.width/2-s*current.cx,c.height/2-s*current.cz)
 g.lineCap='round';g.lineJoin='round'
 for(let r of roads){
  g.beginPath();for(let [x,z] of r.ps)g.lineTo(x,z)
  g.lineWidth=r.w;g.strokeStyle=r.type===2?'#fff2c5':'#fff7df';g.stroke()
 }
 for(let p of spots)for(let [x,z,y,w,d,h,a,b] of p.boxes||[]){
  if(y>3||w*d<2||h<1.4)continue
  g.save();g.translate(x,z);g.rotate(-atan2(b,a))
  g.fillStyle=({'古建':'#aa5740','生活':'#c28950','教学':'#9d6b57','运动':'#647887','校门':'#4d6759'})[p.cat]||'#836758'
  g.fillRect(-w,-d,w*2,d*2);g.restore()
 }
 current.mini=c;return c
}
function drawWalkMap(o){
 let c=$('miniMap'),g=c.getContext('2d'),l=c.width,r=l/2
 let m=buildMiniature(),factor=m.width/current.texSize,scale=l/196
 g.fillStyle='#81b2b4';g.fillRect(0,0,l,l)
 g.save();g.translate(r,r);g.scale(scale,scale);g.translate(-o.x,-o.z)
 g.beginPath();for(let [x,z] of current.border)g.lineTo(x,z)
 g.closePath();g.clip()
 g.drawImage(m,current.cx-current.texSize/2,current.cz-current.texSize/2,current.texSize,current.texSize)
 if(o.trail){
  g.beginPath();for(let p of o.trail.pts)g.lineTo(p.x,p.z)
  g.lineWidth=5;g.strokeStyle='#fffbee';g.stroke();g.lineWidth=3;g.strokeStyle='#047568';g.stroke()
 }
 g.restore()
 g.save();g.translate(r,r);g.rotate(o.yaw)
 let cone=g.createRadialGradient(0,0,14,0,0,r)
 cone.addColorStop(0,'#0d5244ac');cone.addColorStop(1,'#0d524400');g.fillStyle=cone
 g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-H-.61,-H+.61);g.fill()
 g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#fffcf5';g.fillStyle='#0b514b'
 g.beginPath();g.moveTo(0,-23);g.lineTo(16,14);g.lineTo(0,9);g.lineTo(-16,14);g.closePath()
 g.stroke();g.fill();g.restore()
 let nearest=spots.reduce((a,p)=>hypot(o.x-p.x,o.z-p.z)<hypot(o.x-a.x,o.z-a.z)?p:a,spots[0])
 // At a selected viewpoint the nearest centre can be the building behind us.
 let atStart=by[o.id]&&o.initial&&hypot(o.x-o.initial.x,o.z-o.initial.z)<5.5
 let msg=atStart?'起点 · '+by[o.id].short:bridgeLevel(o.x,o.z,o.y)>=0?'东吴桥':nearest.short+'附近'
 if(o.trail)msg='前往'+by[o.trail.to].short
 if($('nearby').textContent!==msg)$('nearby').textContent=msg
 let k=round(o.yaw*4/PI)
 $('bearing').textContent=['北','东北','东','东南','南','西南','西','西北'][(k%8+8)%8]
}

// Small student with an ochre campus rucksack. Limb transforms pivot at the
// shoulders and hips, so feet and hands remain attached throughout each stride.
function makeWalker(){
 if(current.student)return current.student
 const model=new T.Group(),coat=0x1c8377,trim=0x125c5b,pants=0x2c4856,hair=0x432e2b,skin=0xf7b384,sole=0x6b4837
 const pose=(x,y,z,parts)=>{
  let cube=[]
  for(let [u,v,b,w,h,d,col,kind=0] of parts)cube.push(u,b,v,w,d,h,col,kind,.62,0,0)
  let mesh=blocksMesh(cube)
  mesh.position.set(x,y,z);mesh.layers.set(1);model.add(mesh)
  return mesh
 }
 let torso=pose(0,0,0,[
  [0,1.52,0,1.01,1.02,.68,coat],[0,1.09,0,1.03,.19,.73,trim],[0,1.9,0,1.1,.25,.76,0x3ea391],
  [0,1.83,-.358,.3,.51,.07,ivory],[0,1.88,-.4,.11,.29,.052,0xffb735],[0,2.01,0,.51,.34,.46,skin],
  [0,1.9,.41,1.02,.29,.34,trim],[0,1.87,.49,.74,.32,.31,coat],
  [0,1.46,.531,.96,.92,.47,0xae5c22],[0,1.51,.58,.89,.89,.48,0xf0a333],
  [0,1.65,.83,.95,.31,.11,0xffc558],[0,1.57,.888,.19,.21,.075,0xaa4e26],[0,1.34,.813,.67,.22,.12,0xc8711e],
  [0,1.37,.863,.61,.2,.094,0xf7a935],[0,1.76,.9,.28,.088,.045,0xffffd7],
  [0,1.99,.528,.4,.11,.12,0x94502b]
 ])
 for(let s of duo)pose(0,0,0,[
   [s*.392,1.68,-.368,.125,.65,.091,0x884525],[s*.392,1.92,.02,.127,.2,.835,0xa24c23],
   [s*.494,1.18,.526,.15,.36,.3,0xcd721f],[s*.5,1.43,.54,.149,.22,.22,s>0?0x72bbc4:0xffcb57]
 ])
 let head=pose(0,2.1,0,[
  [0,.389,-.03,1.02,.8,.89,skin],[0,.717,0,1.16,.45,1.02,hair],
  [0,.886,.02,1.032,.247,.916,0x4c342e],[0,.992,.13,.72,.113,.48,hair],
  [0,.45,.325,1.132,.637,.43,hair],[0,.186,.39,.91,.247,.24,hair],
  [-.27,.515,-.503,.43,.245,.117,hair],[.288,.587,-.509,.51,.205,.127,hair],
  [-.083,.538,-.51,.2,.39,.12,hair],[.154,.78,.514,.543,.113,.058,0x65483a],
  [.152,.98,.274,.178,.231,.23,hair],[.284,1.093,.22,.21,.099,.12,hair],
  [-.138,.25,-.497,.112,.176,.057,0x222731],[.285,.25,-.497,.112,.176,.057,0x222731]
 ])
 let legs=[],arms=[]
 for(let s of duo){
  legs.push(pose(s*.247,1.13,0,[
   [0,-.484,0,.441,.933,.535,pants],[0,-.874,.012,.455,.135,.543,0x567079],
   [0,-.972,-.066,.47,.184,.681,0xf7efce],[0,-1.077,-.08,.484,.102,.705,sole],
   [0,-.957,.23,.474,.111,.122,0xec833e]
  ]))
  arms.push(pose(s*.641,1.928,0,[
   [0,-.315,0,.317,.753,.477,coat],[0,-.628,0,.33,.155,.49,trim],[0,-.79,-.03,.289,.28,.36,skin],
   [0,-.404,0,.322,.075,.482,0xf4e5b9]
  ]))
 }
 const shadow=new T.Mesh(new T.CircleGeometry(.93,14),new T.MeshBasicMaterial({transparent:true,opacity:.34,color:0x27271a,depthWrite:false}))
 shadow.rotation.x=-H;shadow.layers.set(1)
 world.add(model,shadow)
 current.student={model,torso,head,legs,arms,shadow,normal:V(0,1,0),flat:V(0,0,1)}
 return current.student
}
function animateStudent(o){
 let {model,head,arms,legs,shadow,normal,flat}=current.student
 model.visible=shadow.visible=o.third&&o.boom>2.08
 if(!model.visible)return
 let stride=sin(o.beat)*o.power,bob=abs(sin(o.beat))*o.power
 // Keep shoes on the grade, independently of camera smoothing.
 normal.set(0,1,0)
 let onDeck=bridgeLevel(o.x,o.z,o.y,normal)>=0
 model.position.set(o.x,(onDeck?o.y:o.alt)+.072*bob,o.z)
 shadow.quaternion.setFromUnitVectors(flat,normal)
 model.rotation.y=-o.facing
 head.rotation.x=clamp(o.pitch*.63,-.24,.27)
 head.rotation.y=clamp(o.facing-o.yaw,-.47,.47)
 shadow.position.set(o.x,o.y+.048,o.z)
 for(let j=0;j<2;j++){
  legs[j].rotation.x=(j?1:-1)*stride*.515
  arms[j].rotation.x=(j?-1:1)*stride*.468+.065
 }
}
function walkSky(g,t){
 let o=walkState,m=skyData,F=D/(2*Math.tan(walkCam.fov*PI/360))
 let tilt=o.camTilt||0,horizon=D/2+F*Math.tan(tilt),b=max(2,round(D/252))
 let topCol=m.c[0],baseCol=m.c[1],mist=blendColor(baseCol,m.c[2],.43)
 let grad=g.createLinearGradient(0,horizon-D*1.06,0,horizon+D*.28)
 grad.addColorStop(0,hx(topCol));grad.addColorStop(.46,hx(topCol));grad.addColorStop(.72,hx(baseCol))
 grad.addColorStop(.801,hx(mist));grad.addColorStop(1,hx(blendColor(baseCol,0x498887,.69)))
 g.fillStyle=grad;g.fillRect(0,0,W,D)
 const projected=(a,alt)=>{
   let delta=a-o.yaw,u=cos(delta),y=Math.tan(alt),f=u*cos(tilt)+y*sin(tilt)
   return f<.04?[-5000,-5000]:[round(W*.5+F*sin(delta)/f),round(D*.5-F*(y*cos(tilt)-u*sin(tilt))/f)]
 }
 let saved=seed;seed=8291
 if(m.night>.2)for(let i=0;i<520;i++){
  let [x,y]=projected(ran()*TAU,.072+ran()*1.453)
  g.fillStyle=cssAlpha(0xfffbcb,(.49+.36*sin(i+t))*m.night*(1-m.cloudy));g.fillRect(x,y,b,b)
 }
 if(m.cloudy<.75){
  let a=atan2(m.v.x,-m.v.z),e=Math.asin(clamp(m.v.y,-1,1))
  if(m.night>.5){a+=PI;e=-e}
  let [x,y]=projected(a,e),R=12*b
  if(x>=-R*4&&x<=W+R*4&&y<horizon){
   let grad=g.createRadialGradient(x,y,b,x,y,R*4)
   grad.addColorStop(0,cssAlpha(0xffffdb,.72*(1-m.cloudy)));grad.addColorStop(1,cssAlpha(0xffcb83,0))
   g.fillStyle=grad;g.fillRect(x-4*R,y-4*R,8*R,8*R)
   g.fillStyle=cssAlpha(0xfff3c1,.91)
   for(let j=-9;j<=9;j++){let k=round(sqrt(85-j*j));g.fillRect(x-k*b,y+j*b,2*k*b,b)}
  }
 }
 for(let i=0;i<32;i++){
  let [x,y]=projected((i*.193+ran()*.136+t*.00187)%TAU,.09+ran()*.76)
  let r=(1+round(ran()*2))*b
  if(x<-r*50||x>W+r*50)continue
  g.fillStyle=cssAlpha(m.cloud,(m.night>.6?.15:.68)*(.75+.14*sin(i)))
  for(let [u,v,w,h] of [[-16,0,37,2],[-10,-3,23,3],[-5,-6,13,3],[-2,-7,8,1],[13,-2,4,2],[-19,1,3,1]])g.fillRect(x+u*r,y+v*r,w*r,h*r)
 }
 seed=saved
 // A low pixel skyline beyond the illustrative edge of the island.
 if(horizon>0&&horizon<D*1.36)for(let j=0;j<2;j++){
  let bw=b*6,jump=floor(o.yaw*F/bw),f=o.yaw*F-jump*bw
  for(let i=-1;i<W/bw+2;i++){
   let k=i+jump,h=b*round((j?6:10)+sin(k*.6)*3+sin(k*13.2+j)*3),x=i*bw-round(f)
   g.fillStyle=cssAlpha(j?0x4e8180:0x87adb5,(j?.45:.34)*(1-m.cloudy*.64))
   g.fillRect(x,horizon-h,bw,h+10*b)
  }
 }
}
