// Small animated parts live in a separate instanced batch; the static shadow atlas is reused.
let dialBatch,dialMinute=-1,moving,lamplight,halllight,dynamicBoxes=[],actors=[],lightTexture
function lightMap(){
 if(lightTexture)return lightTexture
 let c=canvas(96),g=c.getContext('2d'),b=g.createRadialGradient(48,48,0,48,48,48)
 b.addColorStop(0,'rgba(255,239,167,1)');b.addColorStop(.16,'rgba(255,201,91,.88)')
 b.addColorStop(.47,'rgba(255,171,59,.41)');b.addColorStop(.83,'rgba(237,133,53,.09)');b.addColorStop(1,'rgba(243,148,61,0)')
 g.fillStyle=b;g.fillRect(0,0,96,96);lightTexture=new T.CanvasTexture(c);return lightTexture
}
function lamplights(){
 let tex=lightMap(),lights=[...lamps]
 // 光源随模型上的灯具定位。地标的寻路坐标可能落在球场或马路中央。

 if(!site){
  for(let s of [-1,0,1])lights.push([s*9,3.94,14.5,18],[s*7,1,-102,11])
  lights.push([0,39.95,2,16],[-51,7,48,15],[-46,26,-414,16])
 }else if(site===1){
  for(let i=0;i<10;i++)lights.push([sin(i*TAU/10)*36,4,-200+cos(i*TAU/10)*36,17])
 }else if(site===2){
  for(let i=-2;i<=2;i++)lights.push([6,3,i*10,15])
 }else{
  for(let i=-7;i<=7;i++)lights.push([179,4.5,i*6.9,12])
 }
 // 天空由底层画布绘制。光晕只给已覆盖的场景加光，保留轮廓的原始覆盖率，
 // 避免后处理把透明背景上的微弱亮度除以极小的 alpha，放大成白色圆斑。
 let m=()=>new T.MeshBasicMaterial({
  map:tex,transparent:true,premultipliedAlpha:true,depthWrite:false,toneMapped:false,
  blending:T.CustomBlending,blendSrc:T.DstAlphaFactor,blendDst:T.OneFactor,
  blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor
 })
 lamplight=new T.InstancedMesh(new T.PlaneGeometry(),m(),lights.length);halllight=new T.InstancedMesh(new T.PlaneGeometry(),m(),lights.length)
 for(let obj of [lamplight,halllight]){obj.layers.set(1);obj.frustumCulled=false;world.add(obj)}
 lights.forEach(([x,y,z,size=10],i)=>{
  halllight.setMatrixAt(i,mat4.makeRotationX(-H).scale(V(size*1.69,size*1.69,1)).setPosition(x,.082,z))
 })
 lamplight.userData.list=lights
}
// The central leaves swing towards the courtyard. Evaluate the same pose
// from either side of the arch, including on the first frame after a jump.
function updateAlumniGate(){
 if(!current?.wuGates&&!current?.westGates&&!current?.southGates)return
 const near=walkState&&Number.isFinite(walkState.x)
 for(let pair of [current.wuGates,current.westGates,current.southGates]){
  if(!pair?.length)continue
  const x=(pair[0].x+pair[1].x)*.5,z=(pair[0].z+pair[1].z)*.5
  const south=pair===current.southGates
  const t=near?(less?0:clamp((hypot(walkState.x-x,walkState.z-z)-(south?4.42:5.9))/(south?5.416:7.65),0,1)):1
  const angle=t*t*(3-2*t)*H
  for(let gate of pair)gate.mesh.rotation.y=gate.side*(south?angle-H:angle)
 }
}
function lightUpdate(cam){
 updateAlumniGate()
 if(current?.diningDoors)for(let d of current.diningDoors){
  const t=walkState?(less?1:clamp((8.12-hypot(walkState.x-d.x,walkState.z-d.z))/4.75,0,1)):0
  const open=t*t*(3-2*t)
  d.mesh.position.set(d.x+open*d.dx,0,d.z+open*d.dz)
 }
 let k=uni.night.value
 if(dialBatch&&floor(minutes)!==dialMinute){
  dialMinute=floor(minutes)
  let j=0
  for(let [x,z,y,r,a,paint,relief] of dials)for(let i=0;i<2;i++){
   let t=(i?dialMinute/720:dialMinute/60)*TAU,co=cos(a),si=sin(a)
   if(relief){
    // One dark hand against a thin warm edge. Keep the shaft, counterweight and
    // tapered tip on separate planes so they still read when both hands align.
    const ct=cos(t),st=sin(t)
    const tip=i?.613:.766,base=i?.093:.065
    for(let m=0;m<6;m++){
     const body=m%3,outline=m<3
     const dist=r*(body===0?tip*.392:body===1?tip*.872:-.144),thick=.017
     const w=r*((body===0?base:body===1?.031:.093)+(outline?.034:0))
     const len=r*((body===0?tip*.824:body===1?tip*.264:.154)+(outline?.017:0))
     const dx=st*dist,dz=(i?0:.038)+(outline?0:.018)
     mat4.set(co*ct*w,co*st*len,si*thick,x+co*dx+si*dz,-st*w,ct*len,0,y+ct*dist,-si*ct*w,-si*st*len,co*thick,z-si*dx+co*dz,0,0,0,1)
     dialBatch.setMatrixAt(j++,mat4)
    }
    continue
   }
   for(let m=0;m<6;m++){
    let l=(m+1)*r*(i?.088:.125),u=l*sin(t),v=l*cos(t),h=r*(i?.213:.153)
    mat4.set(h*co,0,.23*si,x+co*u,0,h,0,y+v,-h*si,0,.23*co,z-si*u,0,0,0,1)
    dialBatch.setMatrixAt(j++,mat4)
   }
  }
  dialBatch.instanceMatrix.needsUpdate=true
 }
 if(!lamplight)return
 lamplight.visible=halllight.visible=k>.03
 if(k<.03)return
 lamplight.material.opacity=.38*k;halllight.material.opacity=(walkState?.19:.287)*k
 lamplight.userData.list.forEach(([x,y,z,size=10],i)=>{
  let m=size*(walkState?.66:clamp((camera.top-camera.bottom)/570,.82,2.1))
  // 经过灯箱时把光晕限制在灯周围，避免近景灯片盖住整条河。
  if(walkState)m*=min(1,hypot(cam.position.x-x,cam.position.y-y,cam.position.z-z)/max(2.6,size*.718))
  lamplight.setMatrixAt(i,mat4.makeRotationFromQuaternion(cam.quaternion).scale(V(m,m,1)).setPosition(x,y,z))
 })
 lamplight.instanceMatrix.needsUpdate=true
}
function pixelCar(isBus){
 let c=isBus?pick([0x148478,0x179799,0x246f91]):pick([milk,0xfdc43d,0xbc423a,0xfbedd2,0x487996])
 let d=isBus?13:6,w=isBus?3.93:3.44
 B(0,0,.56,w,d,1.41,c)
 B(0,0,1.95,w-.25,isBus?d-.15:d*.62,isBus?1.72:1.12,0x355671,8)
 B(0,0,isBus?3.61:2.97,w-.14,isBus?d-.11:d*.6,.47,isBus?milk:c,6)
 for(let s of duo){
  for(let k of duo){
   B(s*(w*.5-.25),d*.311*k,.02,.72,1.31,1.22,0x303d46)
   B(s*(w*.5-.56),d*.51*k,1.12,.66,.22,.61,k===1?0xffefbf:0xef3f26,k>0?4:0,.95)
  }
  if(isBus)for(let i=-3;i<=3;i++)B(s*(w*.5-.1),i*1.71,1.87,.31,.24,1.87,ivory)
 }
}
// 东吴桥的上扶手高 1.726。按桥上行人的照片把它放在腰与胸口之间。
// 各部件以脚底为原点，面朝局部 +Z，转身时连同背包、雨伞一起旋转。
function passenger(){
 const skin=pick([0xffcea0,0xefbb91,0xf3ba88]),coat=pick([0xffb222,0xd35449,0x478bb4,0x24686b,0xe6f1d5,0x8d76ac,0xef8d62])
 const pack=pick([0xb76a43,0x404163,0xc77157]),i=actors.length
 const dark=tint(coat,.71),hair=[0x332826,0x523936,0x2f292d,0x302c2a,0x463331][i%5]
 const pants=[0x38485b,0x344f61,0x45403f,0x2d414e][i%4],shoe=i%3?0xf0e9d7:0x424b51
 const size=[1.012,.973,.997,1.029,.953,1.004,.989][i%7]
 const joints=[]
 // 保存关节控制的实例范围，衣着细节可以独立增减。雨伞整组随天气开合。
 function group(part,side,draw){
  const start=boxes.length
  draw()
  joints.push({part,side,start,end:boxes.length})
 }
 group('body',0,()=>{
  B(0,0,.894,.515,.376,.788,coat)
  B(0,0,.922,.529,.387,.086,dark)
  B(0,-.008,1.589,.557,.372,.149,coat)
  B(0,.013,1.729,.243,.257,.132,skin)
  B(0,.013,1.682,.345,.337,.094,dark)
  // 侧缝、书包背带与翻盖。
  for(let s of duo){
   B(.185*s,.196,1.217,.064,.032,.509,tint(pack,.73))
   B(.185*s,-.003,1.687,.068,.426,.062,tint(pack,.73))
  }
  B(0,-.253,1.012,.479,.217,.624,pack)
  B(0,-.314,1.416,.495,.148,.19,tint(pack,1.17))
  B(0,-.391,1.373,.073,.046,.107,0xf3c376)
  B(0,-.365,1.079,.357,.072,.175,tint(pack,.88))
  B(0,.205,1.124,.027,.023,.521,ivory)
  // 留出面部和额发的进深，便于在桥上分辨迎面和背向的人。
  B(0,.032,1.837,.547,.48,.488,skin)
  B(0,-.006,2.229,.611,.578,.202,hair)
  B(-.021,-.031,2.421,.489,.485,.08,hair)
  B(.073,-.111,2.492,.251,.212,.042,tint(hair,1.128))
  B(0,-.213,i%3?1.929:1.791,.589,.198,i%3?.351:.53,hair)
  B(i%2?.126:-.126,.269,2.142,.318,.066,.147,hair)
  B(i%2?-.171:.171,.271,2.194,.207,.079,.085,hair)
  if(i%3===0){
   B(.055,-.328,2.064,.21,.183,.208,dark)
   B(.054,-.378,1.642,.228,.18,.472,hair)
  }
  for(let s of duo){
   B(.279*s,.021,2.079,.057,.386,.237,hair)
   B(.279*s,.011,1.991,.045,.133,.117,skin)
   B(.129*s,.277,1.997,.063,.027,.102,0x302722)
  }
 })
 for(let s of duo){
  group('arm',s,()=>{
   B(s*.344,0,1.279,.177,.279,.429,coat)
   B(s*.344,0,1.139,.162,.224,.164,dark)
   B(s*.341,.027,1.011,.142,.174,.17,skin)
  })
  group('leg',s,()=>{
   B(s*.133,0,.115,.216,.25,.852,pants)
   B(s*.133,0,.148,.226,.254,.086,tint(pants,1.21))
  })
  group('shoe',s,()=>{
   B(s*.133,.038,0,.233,.342,.054,0x493934)
   B(s*.133,.045,.048,.229,.316,.111,shoe)
   B(s*.133,.179,.055,.207,.099,.077,ivory)
  })
 }
 group('umbrella',1,()=>{
  const canopy=i%3?coat:0x448b94
  B(.344,.463,1.134,.043,.046,1.953,0x625655)
  B(.344,.464,1.109,.069,.07,.215,0x8a5b43)
  // 伞面从握把向内偏，覆盖两肩，正前方留出视野。
  B(.127,.138,2.736,2.092,1.391,.107,canopy)
  B(.127,.138,2.737,1.451,2.091,.108,canopy)
  B(.127,.138,2.841,1.603,1.592,.139,tint(canopy,1.11))
  B(.127,.138,2.973,1.055,1.048,.104,tint(canopy,1.19))
  B(.13,.154,3.065,.171,.177,.108,dark)
 })
 return {joints,size}
}

// One stance foot and one swinging foot. Swing arms counter to the legs.
// The sole stays level as the trouser leg pivots about the hip.
function walkPassenger(o,t,u,w,h,c,b){
 const {joints,size}=o.rig,arr=dynamicBoxes,rain=skyType===2
 const phase=(t*o.speed+o.offset*2*o.length)*3.54/size
 const swing=sin(phase),lift=cos(phase),bob=-.092*swing*swing
 for(const {part,side,start,end} of joints){
  const step=side*.391*swing,rise=.127*max(0,side*lift)**2
  let y0=0,y1=bob,z1=0,C=1,S=0,stretch=1
  if(part==='arm'){
   y0=1.64
   S=rain&&side===1?-.843:.39*swing*side-.07
   C=sqrt(1-S*S)
  }else if(part==='shoe'){
   y1=rise;z1=step
  }else if(part==='leg'){
   y0=.942
   const dy=.827+bob-rise,len=sqrt(dy*dy+step*step)
   C=dy/len;S=-step/len;stretch=len/.827
  }else if(part==='umbrella'&&!rain)y1=-24
  for(let j=start;j<end;j+=11){
   const x=size*arr[j],z=arr[j+1],y=stretch*(arr[j+2]-y0)
   const sx=size*arr[j+3],sz=size*arr[j+4],sy=size*arr[j+5]*stretch
   const p=size*(C*z+S*y+z1),q=size*(C*y-S*z+y0+y1)
   mat4.set(sx*c,sy*b*S,sz*b*C,u+c*x+b*p,
            0,sy*C,-sz*S,h+q,
            -sx*b,sy*c*S,sz*c*C,w-b*x+c*p,0,0,0,1)
   moving.setMatrixAt(j/11,mat4)
  }
 }
}


// A separate translucent batch follows the local plane of the deck or pavement.
function makeFootprints(){
 const count=actors.filter(o=>o.type==='walk').length
 if(!count)return
 const mat=new T.MeshBasicMaterial({color:0x20201e,opacity:.256,transparent:true,depthWrite:false})
 const shade=new T.InstancedMesh(new T.CircleGeometry(1,12).rotateX(-H),mat,count)
 shade.layers.set(1);shade.frustumCulled=false
 world.add(shade);current.footprints=shade
}
function footprint(o,x,z,y,c,s){
 const stamp=current.footprints
 if(!stamp||y<0||o.st/11>=moving.count)return
 // Skip subpixel forms at the far end of the campus.
 if(walkState&&(x-walkState.x)**2+(z-walkState.z)**2>12544)return
 const dx=landHeight(x+.34,z)-landHeight(x-.34,z)
 const dz=landHeight(x,z+.34)-landHeight(x,z-.34)
 let along=(dx*s+dz*c)/.68,side=(dx*c-dz*s)/.68
 if(o.path.length>2){
  // On the sloping bridge use the span's incline, not the lawn below.
  const left=bridgeLevel(x-.34*s,z-.34*c,y),right=bridgeLevel(x+.34*s,z+.34*c,y)
  if(min(left,right)>=0){along=(right-left)/.68;side=0}
 }
 const a=o.rig.size*.309,b=o.rig.size*.441
 mat4.set(c*a,0,s*b,x, a*side,1,b*along,y+.043, -s*a,0,c*b,z, 0,0,0,1)
 stamp.setMatrixAt(stamp.count++,mat4)
}
function punt(){
 B(0,0,.12,5.6,17.6,1.11,wood)
 for(let s of duo){
  B(0,s*9.52,.42,4,2,1,0x75472f)
  B(0,s*11.03,1,2.5,1.57,.94,wood)
  B(s*2.65,0,1,.53,18.6,.74,0xd7994d)
  for(let t of duo)B(s*1.97,t*4,1.1,.43,.43,3.56,0x763730)
 }
 B(0,0,2,4.51,10.11,2.2,0xd59049)
 for(let j=-2;j<=2;j++)B(j*1.28,0,5-j*j*.27,1.32,11,1.11,0x364e5d,5)
 B(0,0,5.99,.64,11.7,.38,slate)
 for(let s of duo)for(let i=-2;i<=2;i++)B(2.36*s,i*1.76,2.3,.29,1.26,1.77,0xffdf99,4,.47)
}
// Waterline at local y=0. The keel is submerged, with only the rounded
// back, folded wings and a short neck silhouetted above the water.
function waterBird(j){
 const young=j>=2,s=young?(j===2?.704:.758):j?.939:1
 const body=[0xeee6d0,0xb4834f,0xe8b648,0xe9c760][j]
 const wing=[0xd8d3bd,0x866144,0xd99b38,0xd9aa42][j]
 const head=j===1?0x655341:young?0xf5d66f:0xf9f3dc
 const block=(x,z,y,w,d,h,c)=>B(s*x,s*z,s*y,s*w,s*d,s*h,c)
 block(0,-.043,-.077,.382,.562,.254,body)
 block(0,-.084,.154,.278,.356,.063,body)
 block(0,-.347,.024,.265,.166,.122,wing)
 block(0,-.42,.091,.189,.127,.083,body)
 block(0,.208,-.043,.306,.174,.196,body)
 block(0,.157,.143,.189,.211,.197,body)
 block(0,.202,.297,.257,.254,.217,head)
 block(0,.232,.259,.237,.195,.066,head)
 block(0,.382,.317,.157,.178,.069,j===1?0xd09344:0xef9134)
 for(let a of duo){
  block(a*.19,-.115,.038,.093,.359,.113,wing)
  block(a*.148,-.247,.112,.096,.217,.062,body)
  block(a*.129,.258,.414,.033,.041,.044,0x241f18)
 }
}
function swim(o,seg,t){
 // A looping arc lets the birds turn at the ends without swapping banks
 // or jumping to the opposite side of the group.
 const phase=TAU*(o.offset+t*o.speed/(o.length*PI))
 const nx=(seg.v-seg.z)/seg.d,nz=(seg.x-seg.u)/seg.d
 const radius=seg.d*.5-.65-.942*o.bird
 const along=.5-radius*cos(phase)/seg.d,bend=o.lane+.871*sin(phase)+.126*sin(phase*3-o.offset*14)
 const dx=sin(phase)*radius,dz=.871*cos(phase)+.378*cos(phase*3-o.offset*14)
 const x=lerp(seg.x,seg.u,along)+nx*bend,z=lerp(seg.z,seg.v,along)+nz*bend
 const a=atan2(-nz*dx+nx*dz,nx*dx+nz*dz)
 const y=seg.y+.011*sin(2.844*t+84*o.offset)
 return [x,z,y,a]
}
function actor(type,path,speed,fn,offset=ran(),lane=0){
 let length=0,st=boxes.length,segments=[]
 const rig=fn()
 for(let i=1;i<path.length;i++){
  let [x,z,y=0]=path[i-1],[u,v,h=0]=path[i],d=hypot(x-u,z-v)
  segments.push({x,z,y,u,v,h,d,a:atan2(u-x,v-z),start:length});length+=d
 }
 actors.push({type,path,rig,st,end:boxes.length,length,segments,speed,offset,lane})
}
function addDucks(){
 const waterway=[[[108,6],[110,55]],[[166,-172],[173,-118]],[[115,-44],[131,20]],[[-93,-323.349],[-43,-325.651]]][site]
 if(!site)for(const p of waterway)p[2]=creekLine
 for(let j=0;j<4;j++){
  actor('duck',waterway,1.26,()=>waterBird(j),[.304,.284,.278,.261][j],[.573,-1.682,1.697,-.552][j])
  actors[actors.length-1].bird=j
 }
}
function setupLife(){
 if(!site)fangtaGuests()
 actors=[];let original=boxes;boxes=[]
 for(let [x,z,y,m] of flags)actor('flag',[[x,z,y],[x+.01,z,y]],0,()=>{
  // 每个色块与所在的布条一起摆动。旗杆一侧固定，外侧幅度较大。
  const unit=m*.281
  for(let j=0;j<30;j++)B(-unit*(j+.5),0,-unit*20,unit+.005,.113,unit*20,j%4===1?0xe23824:0xe33d26,8)
  const star=['00100','00100','11111','01110','01010']
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(star[i][j]==='1')
   B(-unit*(j+3.5),0,-unit*(i+3.5),unit+.004,.126,unit+.003,0xffd754,8)
  for(let [a,b] of [[10,2],[12,4],[12,7],[10,9]]){
   B(-unit*a,0,-unit*b,unit*1.9,.124,unit*.84,0xffd754,8)
   B(-unit*a,0,-unit*(b+.47),unit*.8,.127,unit*1.74,0xffd754,8)
  }
 })
 let buses=[
  [[[-124,-673],[113,-673],[172,-662],[260,-661],[480,-661]],[[750,-148],[750,165]],[...moatRoad,[271.6,-63.416],[270.957,-46.917],[269.19,-8.541],[268.548,9.257],[267.649,26.189],[266.542,32.907],[263.214,40.88],[258.221,49.973],[256.386,56.735],[255.439,64.961],[253.432,98],[251.919,125],[250.475,151],[249.094,175.9]]],
  [[[-362,106.798],[376,-25.304]],[[-353,-307],[83,-307],[129,-318.25],[212,-318.25],[253,-307],[330,-307]],[[347.6,-280],[347.6,-35]]],
  [[[-252,-6],[-149,-6]],[[219,226.582],[294,218],[299,161],[298.046,-45]],[[180,231.345],[93,241.3],[14,244.304],[-65,244.431],[-165,244.847]]],
  [[[289,-215],[289,296]],[[-254,-152],[-109,-152],[24,-148]],[[126,-102],[126,142]]]
 ][site]
 for(let ps of buses)for(let i=0;i<3;i++)actor('car',ps,i===1?14:18.6,()=>pixelCar(i===1),i*.28+.017,site===1&&ps===buses[0]?3.65:1.97)
 if(!site)actor('boat',[[181.4,-538],[183.6,-462],[186.6,-332],[184.3,-212],[178.8,-96],[175.2,-13],[170.5,58],[168,132],[164,172]],6.15,punt,.329)
 if(site===3)actor('boat',[[323,-164],[328,18],[338,239]],7.21,punt,.24)
 addDucks()
 let good=roads.filter(o=>!o.deck&&o.type<2&&o.ps.length===2&&hypot(o.ps[0][0]-o.ps[1][0],o.ps[0][1]-o.ps[1][1])>53)
 for(let i=0;i<min(good.length*2,54);i++){
  const r=good[i%good.length],[[x,z]]=r.ps
  // New tree wells, bicycle bays and verges narrow some of the old painted shoulders.
  let lane=max(1,r.w/2-1)
  if(site===0){
   if(z===-110||x===108)lane=1.35
   if(x===45||z===156)lane=.8
  }else if(site===1){
   if(x===0&&z===-329)continue
   lane=x< -300?.8:min(lane,1.35)
  }else if(site===2){
   if(z===200||z===229.42)continue
   if(x===-329)lane=.8
   if(x===-185||x===-54)lane=1.35
  }else if(x===273)continue
  actor('walk',r.ps,vary(1.74,3.52),passenger,ran(),lane)
 }
 if(!site){
  let fly=roads.filter(r=>r.deck&&!r.stairs).map(r=>r.ps.map(([x,z],i)=>[x,z,r.deck[i]]))
  for(let k=0;k<5;k++)actor('walk',[[92,102,.04],...fly[0],...fly[1].slice(1),[394.6,45.454,.04]],2.76,passenger,k*.196,.92)
 }
 dynamicBoxes=boxes
 moving=blocksMesh(boxes);moving.layers.set(1);world.add(moving);boxes=original
 dialMinute=-1;dialBatch=null
 if(dials.length){
  let arr=[]
  for(let o of dials){
   const hand=o[5]??0xfff0c1
   for(let i=0;i<12;i++){
    const rim=o[6]&&i%6<3
    arr.push(0,0,0,1,1,1,rim?0xe2c78a:hand,rim||hand>=0x666666?4:0,rim?.66:.99,0,0)
   }
  }
  dialBatch=blocksMesh(arr);dialBatch.layers.set(1);world.add(dialBatch)
 }
 if(current.practicePoint)setupPractice()
 makeFootprints()
 lamplights();life(0)
}
function life(t){
 if(!moving||flat)return
 if(current.meals)diningHours()
 if(current.practice)practiceUpdate(t)
 const arr=dynamicBoxes,marks=current.footprints
 if(marks)marks.count=0
 for(let o of actors){
  let phase=o.offset+t*o.speed/(o.length*2);phase%=1
  let s=phase<.5?1:-1,d=(s>0?phase:1-phase)*o.length*2
  let seg=o.segments.find(v=>d<=v.start+v.d)||o.segments[o.segments.length-1],f=clamp((d-seg.start)/seg.d,0,1)
  let a=seg.a+(s<0?PI:0),c=cos(a),b=sin(a),u=lerp(seg.x,seg.u,f)-c*o.lane,w=lerp(seg.z,seg.v,f)+b*o.lane,h=lerp(seg.y,seg.h,f)
  let walk=o.type==='walk',flag=o.type==='flag'
  if((walk||o.type==='car')&&h<.42)h=max(h,landHeight(u,w))
  if(!site&&o.type==='boat'){
   if(moving.count>o.st/11)uni.moatSkiff.value.set(u,w,b,c)
   else uni.moatSkiff.value.set(-999,-999,0,1)
  }
  if(o.type==='duck'){
   ;[u,w,h,a]=swim(o,seg,t);c=cos(a);b=sin(a)
   const wake=uni.birds.value[o.bird]
   if(moving.count>o.st/11)wake.set(u,w,b,c)
   else wake.set(-2000,-2000,0,1)
  }
  if(flag){a=-.472+.172*sin(t*.519+u*.004);c=cos(a);b=sin(a)}
  if(walkState&&!flag&&o.type!=='duck'&&hypot(u-walkState.x,w-walkState.z)<(walk?1.55:7.14)&&abs(h-walkState.y)<3)h-=25
  if(walk){
   walkPassenger(o,t,u,w,h,c,b)
   footprint(o,u,w,h,c,b)
   continue
  }
  for(let j=o.st;j<o.end;j+=11){
   let x=arr[j],z=arr[j+1],y=arr[j+2],sx=arr[j+3],sz=arr[j+4],sy=arr[j+5]
   if(flag){let amp=min(1,-x*.227);z+=.26*sin(t*3.4+x*1.484)*amp;y+=.114*sin(t*3.12+x*1.221)*amp}
   let r=arr[j+9]+a,cs=cos(r),sn=sin(r)
   mat4.set(sx*cs,0,sz*sn,u+c*x+b*z, 0,sy,0,h+y, -sx*sn,0,sz*cs,w-b*x+c*z, 0,0,0,1)
   moving.setMatrixAt(j/11,mat4)
  }
 }
 if(marks)marks.instanceMatrix.needsUpdate=true
 moving.instanceMatrix.needsUpdate=true
}

// 按餐桌实际坐标落座。三批实例只在进餐时段显示，沿用桌椅的碰撞范围。
function fangtaGuests(){
 if(!current.hallSeats)return
 const old=boxes,hair=[0x312a2b,0x513b32,0x35292a,0x27283a],jackets=[0xe8c680,0x497381,0xd88569,0x43625d,0xf4eee4,0x88849f,0x405169,0xb1534a]
 function sitting(style,room){
  const coat=jackets[style%jackets.length],skin=style%3?0xefb68c:0xe3a575,cap=hair[style%4]
  const ink=0x382b24,lit=69,leg=style%2?0x2e4152:0x635d57
  // 面向局部 +Z，椅背在身后。两手在餐桌前。
  B(0,.043,1.303,.612,.437,.656,coat,lit)
  B(0,.063,1.919,.634,.448,.122,coat,lit)
  B(0,.102,2.006,.23,.222,.165,skin,lit)
  for(let s of duo){
   B(s*.146,.316,1.171,.244,.727,.203,leg,lit)
   B(s*.146,.602,.591,.234,.234,.676,leg,lit)
   B(s*.146,.666,.511,.253,.405,.149,0xeee0c6,lit)
   B(s*.327,.112,1.659,.169,.306,.327,coat,lit)
   B(s*.309,.339,1.681,.151,.497,.135,skin,lit)
   B(s*.26,.572,1.697,.193,.126,.143,skin,lit)
  }
  at(0,.067,(style%3-1)*.266,()=>{
   B(0,.076,2.067,.68,.612,.529,skin,lit)
   B(0,-.016,2.496,.754,.726,.248,cap,lit)
   B(0,-.093,2.713,.643,.529,.094,cap,lit)
   B(0,-.218,style%2?1.972:2.19,.719,.219,style%2?.669:.471,cap,lit)
   B(-.162,.328,2.426,.443,.114,.16,cap,lit)
   B(.244,.321,2.478,.23,.112,.163,cap,lit)
   for(let s of duo){
    B(s*.167,.398,2.273,.069,.037,.107,ink,lit)
    B(s*.349,.052,2.329,.055,.432,.283,cap,lit)
   }
   if(style%3===2){
    B(0,-.371,2.337,.281,.225,.326,cap,lit)
    B(.043,-.461,2.071,.204,.186,.328,cap,lit)
    B(0,-.356,2.489,.245,.179,.084,0xb95e3a,lit)
   }
  })
  if(room){eastTray(style,room);return}
  // 白碗与两根并排的筷子。
  B(.067,.805,1.621,.419,.387,.071,0xd8dad2,lit)
  B(.067,.805,1.686,.52,.405,.053,0xfff5df,lit)
  B(.064,.818,1.736,.42,.322,.083,style%2?0xb75930:0xd4913d,lit)
  B(-.027,.853,1.798,.226,.174,.068,0x73924b,lit)
  for(let s of duo)B(-.218,.736+s*.024,1.831,.381,.023,.025,0x85552a,lit,0,-.45)
 }
 const groups=[
  [[5,1,-1,1],[7,-1,-1,2],[10,1,1,6],[2,-1,-1,4]],
  [[2,1,1,3],[11,-1,1,0],[11,1,-1,7],[4,1,-1,4],[14,1,1,1]],
  [[0,-1,-1,0],[6,-1,-1,3],[10,-1,-1,5],[13,1,-1,2],[15,1,1,5],[3,1,-1,7]]
 ]
 current.meals=groups.map((seats,group)=>{
  boxes=[]
  for(let [i,a,s,j] of seats){
   const [x,z,angle]=current.hallSeats[i]
   at(x,z,angle,()=>at(a*.667,s*(.842+.063*sin(i+a+4*s)),s>0?PI:0,()=>sitting(j)))
  }
  if(group===0&&current.diningStaff){boxes.push(...current.diningStaff);delete current.diningStaff}
  // 三座东区餐厅共用饭点。椅背和餐具沿桌边朝向放置，避免占用桌间过道。
  for(let [r,positions] of (current.eastSeats||[]).entries()){
   const slots=[[6,21,37],[3,20,39],[14,32,45,60]][group]
   for(let index of slots){
    const seat=positions[(index+r*5)%positions.length]
    at(seat.p[0],seat.p[1],seat.a,()=>sitting((index+r*23)%8,seat.id),-.013)
   }
  }
  let diners=blocksMesh(boxes)
  diners.layers.set(1);diners.frustumCulled=true;diners.computeBoundingSphere()
  world.add(diners)
  return diners
 })
 boxes=old
}
function diningHours(){
 // 表现饭点的人流。时段是场景设定，与实际营业时间无关。
 let now=floor(minutes)
 if(current.mealMinute===now)return
 current.mealMinute=now
 let crowd=0
 for(const [start,end] of [[390,540],[655,795],[995,1145]]){
  if(minutes<start||minutes>=end)continue
  let margin=min(minutes-start,end-minutes)
  crowd=margin>38?3:margin>17?2:1
 }
 current.meals.forEach((mesh,i)=>mesh.visible=i<crowd)
}

// 公体楼三楼的课间练习。仅在门口或房内近看时绘制两个球员和球。
function setupPractice(){
 const [x,z,y]=current.practicePoint,save=boxes
 uni.practiceRoom.value.set(x,y,z)
 const group=new T.Group()
 function batch(f){
  boxes=[];f()
  const obj=blocksMesh(boxes)
  obj.layers.set(1);group.add(obj)
  return obj
 }
 const light=69,white=0xfaf5e8,deep=0x24314a
 function player(far){
  const skin=far?0xf1bd91:0xe8a777,hair=far?0x35282b:0x2b2725
  const jersey=far?0x277796:0xbd4740,band=far?0x8adecf:0xffc181
  const body=batch(()=>{
   B(0,0,.674,.479,.314,.241,deep,light)
   B(0,.043,.866,.459,.337,.339,jersey,light)
   B(0,.094,1.125,.522,.352,.218,jersey,light)
   B(0,.269,1.177,.453,.024,.062,band,light)
   B(0,.124,1.315,.189,.218,.129,skin,light)
   B(0,.209,1.404,.477,.426,.407,skin,light)
   B(0,.185,1.745,.536,.495,.176,hair,light)
   B(0,.153,1.904,.417,.358,.057,hair,light)
   B(0,.004,1.481,.49,.169,.337,hair,light)
   B(-.112,.431,1.676,.229,.044,.136,hair,light)
   B(.142,.418,1.716,.171,.074,.069,hair,light)
   for(let s of duo){
    B(s*.127,.425,1.585,.056,.039,.089,0x392c2b,light)
    B(s*.242,.121,1.588,.052,.243,.189,hair,light)
    B(s*.253,.191,1.547,.055,.093,.103,skin,light)
    B(s*.293,.083,1.119,.172,.261,.191,jersey,light)
    B(s*.296,.084,1.111,.174,.26,.062,band,light)
    B(s*.304,.116,.999,.132,.165,.172,skin,light)
    B(s*.157,.037,.521,.212,.356,.278,deep,light)
    B(s*.174,.113,.414,.178,.162,.169,skin,light)
    B(s*.194,.043,.254,.141,.149,.193,skin,light)
    B(s*.194,.016,.125,.167,.151,.183,white,light)
    B(s*.209,.071,.035,.208,.333,.129,white,light)
    B(s*.209,.071,.012,.212,.342,.045,band,light)
    B(s*.209,.167,.057,.214,.063,.063,jersey,light)
   }
   // 空闲的左手略向前，右手的前臂单独绕肘部摆动。
   B(.298,.234,1.012,.126,.235,.112,skin,light)
   B(.269,.351,1.027,.129,.115,.137,skin,light)
   if(far){
    B(0,-.094,1.626,.208,.152,.184,0xd2763e,light)
    B(0,-.196,1.493,.19,.157,.258,hair,light)
    B(.02,-.226,1.368,.123,.121,.169,hair,light)
   }
  })
  const arm=batch(()=>{
   B(0,.123,-.08,.121,.327,.109,skin,light)
   B(0,.251,-.079,.131,.071,.124,white,light)
   B(0,.314,-.096,.141,.129,.146,skin,light)
   B(0,.356,-.124,.043,.044,.238,0xd7a36b,light)
   for(let s of duo){
    const color=(s>0)===far?0xe43c35:0x262a31
    B(0,.361+.008*s,-.001,.151,.012,.167,color,light)
    B(0,.361+.008*s,.019,.187,.012,.121,color,light)
   }
  })
  body.rotation.y=far?PI:0
  return {body,arm,side:far?1:-1}
 }
 const players=[player(false),player(true)]
 const ball=batch(()=>B(0,0,-.026,.052,.052,.052,0xfff8de,light))
 group.position.set(x,y,z);group.visible=false
 world.add(group);boxes=save
 current.practice={group,players,ball}
}
function practiceUpdate(t){
 const {group,players,ball}=current.practice,{x,y,z}=group.position
 // 时段是校园场景设定。步行经过球员身边时连球一起隐去。
 group.visible=!!walkState&&walkState.y>y-3.35&&hypot(walkState.x-x,walkState.z-z)<21&&
  (minutes>=540&&minutes<689||minutes>=840&&minutes<1170)&&
  hypot(walkState.x-x,abs(walkState.z-z)-2.27)>.926
 if(!group.visible){uni.practiceMotion.value.w=0;return}
 const stroke=.62,cycle=t/stroke,frac=cycle-floor(cycle),turn=floor(cycle)%2?-1:1
 // 每一拍在对面半台反弹一次。给定击球和落台高度，反求抛物线上行速度。
 const u=frac*stroke,contact=stroke*.7,h=1.081,bounce=.786
 const dt=u<contact?u:u-contact,span=u<contact?contact:stroke-contact
 const elevation=lerp(u<contact?h:bounce,u<contact?bounce:h,dt/span)+4.905*dt*(span-dt)
 ball.position.set(.306*turn*(2*frac-1),elevation,1.673*turn*(2*frac-1))
 uni.practiceMotion.value.set(.069*cos(cycle*PI),ball.position.x,ball.position.z,elevation)
 for(const {side,arm,body} of players){
  const phase=PI*(cycle-(side>0?1:0)),shift=side*.069*(1-cos(phase))
  const crouch=.007*(cos(phase)-1)
  body.position.set(shift,crouch,side*2.266)
  arm.position.set(shift+side*.306,1.001+crouch,side*(2.266-.194))
  arm.rotation.set(-.628*sin(phase)-.136*sin(2*phase),body.rotation.y,0,'YXZ')
 }
}

// 东区照片中能看见浅蓝碗沿、面汤、葱花和橙色托盘。点缀只跟随桌前的人出现。
function eastTray(style,room){
 const lit=69,white=0xfff9e7,five=room==='e5',seven=room==='e7'
 let x=five?.105:.041,z=.826
 // 桌沿高 1.624，用餐人物原点下移了 .013。
 if(five||seven){
  B(0,z,1.639,.913,.642,.031,five?0xe0802e:0x968378,lit)
  B(0,z,1.671,.854,.576,.013,five?0xf89a37:0xb0a494,lit)
  if(seven){
   B(0,z,1.685,.823,.548,.065,0xc6c2b4,lit)
   B(-.204,z,1.749,.341,.426,.045,white,lit)
   for(let a of duo)B(.178,z+a*.127,1.749,.334,.213,.048,a===1?0xc07332:0x78954b,lit)
   B(.257,z+.145,1.791,.117,.129,.041,0xaa4e2a,lit)
   for(let i of duo)B(-.106,z+.193+i*.027,1.839,.619,.021,.024,0x986130,lit,0,-.217)
   return
  }
  B(-.285,z,1.681,.238,.231,.078,0xf5f1de,lit)
  B(-.285,z,1.76,.262,.251,.041,white,lit)
  B(-.285,z,1.798,.176,.18,.069,0x985225,lit)
 }
 const y=five?1.684:1.639
 B(x,z,y,.294,.263,.053,0xc7d0c8,lit)
 disc(x,z,y+.05,.223,.085,white,lit,5)
 disc(x,z,y+.133,.258,.048,five?white:0xb3d8df,lit,6)
 disc(x,z,y+.181,.213,.027,0xa54924,lit,5)
 for(let s of duo){
  B(x+s*.094,z,y+.218,.124,.103,.073,style%2?0xb27037:0xebbc73,lit,0,s*.28)
  B(x+s*.037,z+s*.151,y+.211,.123,.041,.028,0xf4d795,lit,0,-.2)
  B(x+s*.138,z+s*.081,y+.221,.065,.068,.045,0x498f45,lit)
  B(x-.254,z+.077+s*.026,y+.273,.58,.021,.024,0x895124,lit,0,-.48)
 }
 B(x+.028,z+.076,y+.263,.125,.074,.032,0x80ab47,lit)
}
