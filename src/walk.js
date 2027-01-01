// First- and third-person exploration share the same walker, heading and speed.
let walkPace=1,preferThird=false,moveKeys=new Set(),lookDrag=null,stickDrag=null,axisX=0,axisY=0
function setPace(next){
 walkPace=clamp(round(next*4)/4,.5,4)
 $('pace').value=walkPace
 $('pace').style.setProperty('--percent',((walkPace-.5)/3.5*100)+'%')
 $('pace').setAttribute('aria-valuetext',walkPace+' 倍步速')
 $('paceValue').textContent=Number.isInteger(walkPace)?walkPace+'.0×':walkPace+'×'
 $('slower').disabled=walkPace<=.5;$('faster').disabled=walkPace>=4
}
function selectPerson(third){
 preferThird=!!third
 let o=walkState
 if(!o)return
 o.third=preferThird;o.boom=o.third?7.95:0;o.armHeight=1
 pressed($('person1'),!o.third);pressed($('person3'),o.third)
 $('atlas').classList.toggle('rearCam',o.third)
 $('gl').setAttribute('aria-label',(o.third?'第三':'第一')+'人称自由步行，WASD 移动，拖动转向，V 切换视角，Esc 返回地图')
 dirty=climateDirty=true
}
function resetWalkInputs(){
 moveKeys.clear()
 axisX=axisY=0;lookDrag=stickDrag=null
 $('joystick').classList.remove('held');$('knob').style.transform=''
 stage.classList.remove('drag')
}
function spawnWalker(id='',route=false,here=null){
 let o=walkState
 resetWalkInputs()
 let start=here||streetStart(id)
 if(route&&o.trail){
  let p=o.trail.pts[0],q=o.trail.pts[1]
  let y=stepLevel(p.x,p.z,p.y)
  if(y!==null)start={x:p.x,z:p.z,y,yaw:atan2(q.x-p.x,p.z-q.z),pitch:.02}
 }
 Object.assign(o,start,{id,alt:start.y,facing:start.yaw,beat:0,power:0,miniStamp:0,initial:start,vx:0,vz:0})
 $('changeStart').value=id
 $('goBackHere').title='回到'+(by[id]?.short||'起点')+' (R)'
 $('goBackHere').setAttribute('aria-label',$('goBackHere').title)
 if(!route)o.trail=null
 o.boom=7.95;o.armHeight=1;dirty=climateDirty=true
}
function enterWalk(id='',third=preferThird,trail=null){
 if(flat){toast('自由步行需要浏览器开启 WebGL 2');return}
 if(walkState)return
 if(quiet)act('quiet')
 endTour();hideClock();following=false
 if(fly){Object.assign(view,fly.to);fly=null}
 if(trip&&panel==='plan')updatePlanner()
 let here=null
 if(!id&&!trail&&(mode==='area'||mode==='browse'))id=areaStarts[site][mode==='area'?currentArea:areaFilter]||''
 if(!id&&!trail&&mode==='free'&&view.span<345){
  let ground=stepLevel(view.x,view.z,max(0,bridgeLevel(view.x,view.z,null)))
  if(ground!==null)here={x:view.x,z:view.z,y:ground,yaw:-view.angle,pitch:.069}
 }
 walkState={trail,third,hidden:false,oldID:uni.activeID.value,oldTitle:document.title,returnHash:location.hash}
 setHover('');uni.activeID.value=-1;uni.pickID.value=-1
 $('changeStart').innerHTML='<option value="">校区初始位置</option>'+placeOptions()
 $('walkCampus').textContent=sites[site].name+'校区'
 $('walkHUD').hidden=false;$('atlas').classList.add('walking')
 $('walkHint').hidden=false
 stage.focus({preventScroll:true})
 makeWalker();selectPerson(third)
 spawnWalker(id,!!trail,here)
 resizeGPU();setPace(walkPace)
 walkCamera(0);drawWalkMap(walkState)
 document.title='自由步行 · '+sites[site].name+' · 苏州大学像素地图'
 writeWalkHash()
}
function writeWalkHash(){
 let o=walkState
 if(!o)return
 writeHash((o.id?o.id+'/':'')+(o.third?'third':'walk'))
}
function leaveWalk(update=true){
 let o=walkState
 if(!o)return
 resetWalkInputs();hideClock();walkState=null;quiet=false
 if(document.pointerLockElement===stage)document.exitPointerLock?.()
 $('hud').hidden=false;$('restore').hidden=true
 current.student.model.visible=current.student.shadow.visible=false
 $('atlas').classList.remove('walking','rearCam')
 $('walkHUD').hidden=true
 stage.setAttribute('aria-label','苏州大学三维像素地图。拖动旋转，右键平移，滚轮缩放。')
 document.title=o.oldTitle
 uni.activeID.value=o.oldID
 uni.roaming.value=0
 if(update)writeHash(panel==='detail'?focus:mode==='area'?'~'+currentArea:'')
 layerFit()
 dirty=climateDirty=true
}
function roamAction(cmd,val){
 let o=walkState
 if(!o)return false
 switch(cmd){
 case 'returnMap':leaveWalk();break
 case 'first':case 'third':
  selectPerson(cmd==='third');writeWalkHash();break
 case 'slower':setPace(walkPace-.25);break
 case 'faster':setPace(walkPace+.25);break
 case 'resetWalk':spawnWalker(o.id,!!o.trail,o.initial);break
 case 'quiet':quiet=!quiet;$('hud').hidden=quiet;$('restore').hidden=!quiet;break
 case 'lockLook':if(document.pointerLockElement===stage)document.exitPointerLock?.();else togglePointerLock();break
 default:return false
 }
 return true
}
function togglePointerLock(){
 if(!walkState||!stage.requestPointerLock||mobile)return
 try{stage.requestPointerLock()?.catch(()=>toast('请按住鼠标拖动视角'))}catch{toast('请按住鼠标拖动视角')}
}
function walkCamera(dt){
 let o=walkState
 if(!o)return
 let cam=walkCam,dx=sin(o.yaw),dz=-cos(o.yaw),cx=o.x,cz=o.z
 let cy=o.alt+2.46+(reduce?0:sin(o.beat*2)*o.power*.033)
 let pitch=o.pitch
 cam.fov=clamp((o.third?70:64)+max(0,D/W-1)*12,64,86)
 cam.aspect=W/D
 cam.updateProjectionMatrix()
 if(o.third){
  pitch=clamp(o.pitch-.094,-1.1,.31)
  let target=tiny()&&D>W?9.05:7.95
  let x=-dx*cos(pitch),z=-dz*cos(pitch),y=-sin(pitch),bottom=o.alt+3.04
  // Only ease down for a shallow trailing angle. Large intentional tilts,
  // close walls and looking uphill use the ordinary spring arm.
  let low=o.alt+2.66,lower=pitch>-.51,limit=1
  const stride=lower&&pitch<-.135?.097:.21
  for(let q=.5;q<=target;q+=stride){
   let ax=cx+x*q,az=cz+z*q,ay=bottom+y*q
   let room=lower&&ay>low?armClearance(ax,az,low,ay,limit):cameraBlock(ax,az,ay,.33)?-1:limit
   if(room<0){target=max(.25,q-.56);break}
   limit=room
  }
  if(lower&&target>2.5)limit=approachCeiling(cx+x*target,cz+z*target,low,bottom+y*target,limit)
  let previous=o.armHeight??1
  o.armHeight=dt&&lower&&limit>previous?lerp(previous,limit,1-Math.exp(-4.7*dt)):limit
  if(o.armHeight<1){
   // A lower ray can encounter a low sill that the original ray cleared.
   // Check the entire visible segment, including the approach to the player.
   for(let q=.5;q<=target;q+=stride){
    let py=bottom+y*q
    if(cameraBlock(cx+x*q,cz+z*q,lerp(min(low,py),py,o.armHeight),.31)){target=max(.25,q-.56);break}
   }
  }
  o.boom=target<o.boom||dt===0?target:lerp(o.boom,target,1-Math.exp(-7*dt))
  let h=clamp((o.boom-.75)/2.44,0,1)
  let high=bottom+y*o.boom,eye=lerp(min(low,high),high,o.armHeight)
  cx+=x*o.boom;cz+=z*o.boom;cy=lerp(cy,eye,h)
  pitch=lerp(o.pitch,pitch<0?pitch*o.armHeight:pitch,h)
 }
 o.camTilt=pitch
 cam.position.set(cx,cy,cz);cam.rotation.set(pitch,-o.yaw,0,'YXZ');cam.updateMatrixWorld()
 animateStudent(o)
}
function roamFrame(dt,t){
 let o=walkState
 if(!o)return
 let held=k=>moveKeys.has(k)?1:0
 let turn=held('arrowright')-held('arrowleft')+held('e')-held('q')
 let tilt=held('pageup')-held('pagedown')
 let forward=max(held('w'),held('arrowup'))-max(held('s'),held('arrowdown'))+axisY
 let sideways=held('d')-held('a')+axisX
 let scale=max(1,hypot(forward,sideways))
 if(turn||tilt){
  o.yaw+=turn*dt*1.925
  o.pitch=clamp(o.pitch+tilt*dt,-1.19,1.14)
  climateDirty=true
 }
 let speed=5.6*walkPace*(held('shift')?1.74:1)/scale
 let vx=(forward*sin(o.yaw)+sideways*cos(o.yaw))*speed,vz=(-forward*cos(o.yaw)+sideways*sin(o.yaw))*speed
 let factor=1-Math.exp(-dt*(scale>1||sideways||forward?19:31))
 o.vx=lerp(o.vx,vx,factor);o.vz=lerp(o.vz,vz,factor)
 if(abs(o.vx)<.008)o.vx=0
 if(abs(o.vz)<.008)o.vz=0
 let distance=hypot(o.vx,o.vz)*dt,n=max(1,ceil(distance/.235)),dx=o.vx*dt/n,dz=o.vz*dt/n
 let shift=0
 if(distance>.0001){
  function step(dx,dz){
   let x=o.x+dx,z=o.z+dz,h=stepLevel(x,z,o.y)
   if(h===null)return false
   o.x=x;o.z=z;o.y=h;shift+=hypot(dx,dz);return true
  }
  for(let i=0;i<n;i++)if(!step(dx,dz)){
   if(abs(dx)>.0001)step(dx,0)
   if(abs(dz)>.0001)step(0,dz)
  }
  $('walkHint').hidden=true
 }
 let moving=shift>.001
 if(moving){
  o.beat+=min(shift*1.84,dt*15)
  if(!reduce&&!lookDrag&&!tilt&&t-(o.lastLook||0)>1850&&abs(o.pitch)>.09){o.pitch=lerp(o.pitch,.035,1-Math.exp(-dt*1.3));climateDirty=true}
 }
 o.facing+=atan2(sin(o.yaw-o.facing),cos(o.yaw-o.facing))*(1-Math.exp(-dt*12))
 let active=moving||turn||tilt||o.power>.002||abs(o.alt-o.y)>.001||abs(o.facing-o.yaw)>.001||o.third&&o.boom<7.94
 o.power=lerp(o.power,moving?1:0,1-Math.exp(-dt*15))
 if(moving&&bridgeLevel(o.x,o.z,o.y)>=0)o.alt=o.y
 else o.alt=lerp(o.alt,o.y,1-Math.exp(-dt*21))
 if(active)dirty=true
 if(dirty||!o.miniStamp){
  walkCamera(dt)
  if(!quiet&&(!o.miniStamp||t-o.miniStamp>52)){drawWalkMap(o);o.miniStamp=t}
 }
}
function turnLook(dx,dy){
 let o=walkState
 if(!o)return
 let k=clamp(2.68/min(W,D),.00226,.0081)
 o.yaw+=dx*k
 o.pitch=clamp(o.pitch-dy*k*.861,-1.19,1.14)
 o.lastLook=performance.now()
 dirty=climateDirty=true
}
function startLook(e){
 if(!walkState||lookDrag||document.pointerLockElement===stage)return
 if(!$('clockPanel').hidden)hideClock()
 stage.focus({preventScroll:true});stage.setPointerCapture(e.pointerId)
 lookDrag={x:e.clientX,y:e.clientY,id:e.pointerId};stage.classList.add('drag')
 e.preventDefault()
}
function moveLook(e){
 if(e.pointerId!==lookDrag?.id||document.pointerLockElement===stage)return
 turnLook(e.clientX-lookDrag.x,e.clientY-lookDrag.y);lookDrag.x=e.clientX;lookDrag.y=e.clientY
}
function stopLook(e){
 if(e.pointerId===lookDrag?.id){lookDrag=null;stage.classList.remove('drag')}
}
function walkKeyDown(e){
 let k=e.key.toLowerCase()
 if(e.key==='Escape'){e.preventDefault();if(!$('clockPanel').hidden)hideClock();else if(quiet)act('quiet');else leaveWalk();return}
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('select,textarea'))return
 if(e.target.matches('input')&&(k.startsWith('arrow')||k==='home'||k==='end'||k.startsWith('page')))return
 if(['w','a','s','d','shift','arrowleft','arrowup','arrowdown','arrowright','q','e','pageup','pagedown'].includes(k)){
  e.preventDefault();moveKeys.add(k);return
 }
 let cmd=({v:walkState.third?'first':'third',r:'resetWalk',t:'clock',h:'quiet',k:'snap',f:'full',l:'lockLook','+':'faster','=':'faster','-':'slower'})[k]
 if(cmd){e.preventDefault();if(!e.repeat||cmd==='faster'||cmd==='slower')act(cmd)}
}
function setupWalk(){
 setPace(walkPace)
 $('pace').addEventListener('input',e=>setPace(+e.target.value))
 $('changeStart').addEventListener('change',e=>{if(walkState){spawnWalker(e.target.value);writeWalkHash();stage.focus({preventScroll:true})}})
 let stick=$('joystick')
 function updateStick(e){
  if(stickDrag!==e.pointerId)return
  let b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2
  let r=b.width*.317,s=max(1,hypot(dx,dy)/r)
  axisX=dx/s/r;axisY=-dy/s/r
  if(hypot(axisX,axisY)<.098)axisX=axisY=0
  $('knob').style.transform='translate('+axisX*r+'px,'+-axisY*r+'px)'
  e.preventDefault()
 }
 stick.addEventListener('pointerdown',e=>{
  if(stickDrag!==null)return
  stickDrag=e.pointerId;stick.setPointerCapture(e.pointerId)
  stick.classList.add('held');updateStick(e)
 })
 stick.addEventListener('pointermove',updateStick)
 for(let k of ['pointercancel','pointerup','lostpointercapture'])stick.addEventListener(k,e=>{
  if(stickDrag===e.pointerId){stickDrag=null;axisX=axisY=0;stick.classList.remove('held');$('knob').style.transform=''}
 })
 window.addEventListener('keyup',e=>moveKeys.delete(e.key.toLowerCase()))
 window.addEventListener('blur',resetWalkInputs)
 document.addEventListener('visibilitychange',resetWalkInputs)
 document.addEventListener('pointerlockchange',()=>{
  let locked=document.pointerLockElement===stage
  pressed($('lookLock'),locked)
  if(walkState){resetWalkInputs();if(locked)toast('鼠标已锁定 · 按 Esc 释放',2500)}
 })
 document.addEventListener('mousemove',e=>{if(walkState&&document.pointerLockElement===stage)turnLook(e.movementX,e.movementY)})
 if(!stage.requestPointerLock||mobile)$('lookLock').hidden=true
}

// A lintel can fit a shoulder-height camera even if it clips a high chase
// angle. Find the highest clear line from the player to the camera. Geometry
// that reaches below shoulder level (fences, trunks and walls) still stops it.
function armClearance(x,z,lo,hi,limit){
 if(current.underpasses)for(const u of current.underpasses){
  if(!u.blocks||!u.blocks(x,z,lerp(lo,hi,limit),.33))continue
  if(u.blocks(x,z,lo,.33))return -1
  let a=0,b=limit
  for(let j=0;j<6;j++){
   let t=.5*(a+b)
   if(u.blocks(x,z,lerp(lo,hi,t),.33))b=t
   else a=t
  }
  limit=a
 }
 const near=current.walkCells.get(walkKey(x,z))
 if(!near)return limit
 const r=.33
 for(let o of near){
  let rise=slopeOffset(o,x,z),ceiling=o.base+rise-r,top=o.top+rise+r
  if(ceiling>=hi||top<=lo||!inTile(o,x,z,r))continue
  if(ceiling<=lo){
   // A barrier completely below the original ray must not make the camera
   // jump over a wall while the arm is being lowered.
   if(top>lo+limit*(hi-lo))return -1
  }else limit=min(limit,max(0,(ceiling-lo-.021)/(hi-lo)))
 }
 return limit
}

// Ease into a low passage when backing up or orbiting the student. Only the
// end of the arm needs this margin. Solid obstacles are handled by the ray.
function approachCeiling(x,z,lo,hi,limit){
 const span=hi-lo
 if(span<.44)return limit
 const reach=min(3.68,span*1.37+.63),pad=.36
 for(let i=floor((x-reach)/14);i<=floor((x+reach)/14);i++)
  for(let j=floor((z-reach)/14);j<=floor((z+reach)/14);j++){
   let cells=current.walkCells.get(i+4096*j)
   if(!cells)continue
   for(let o of cells){
    if(o.dormant)continue
    let gap=o.base+slopeOffset(o,x,z)-lo-pad
    if(gap<0||gap>=span*limit)continue
    let u=x-o.x,v=z-o.z
    let a=max(0,abs(o.c*u-o.s*v)-o.w),b=max(0,abs(o.s*u+o.c*v)-o.d)
    if(a*a+b*b>=reach*reach)continue
    let t=clamp((sqrt(a*a+b*b)-pad)/(reach-pad),0,1)
    limit=min(limit,lerp(gap/span,1,t*t*(3-2*t)))
   }
  }
 return limit
}
