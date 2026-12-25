let tPrev=0,gpuStamp=0,skyStamp=0,frontStamp=0
const front=$('weather').getContext('2d'),pathCtx=$('paths').getContext('2d')
function layerFit(){
 W=innerWidth;D=innerHeight
 let dpi=min(1.7,devicePixelRatio||1)
 for(let layer of [sky,$('paths'),$('weather'),$('still')]){
  layer.width=round(W*dpi);layer.height=round(D*dpi)
  layer.getContext('2d').setTransform(dpi,0,0,dpi,0,0)
 }
 resizeGPU();climateDirty=dirty=true
 if(walkState)walkCamera(0)
 else if(current){
  measureLabels()
  if(mode==='home'||mode==='north')jump(homePose(mode==='north'),0,mode)
  else if(mode==='area')jump(areaPose(currentArea),0,'area')
  else if(mode==='focus'&&by[focus])jump(focusPose(by[focus],sideIndex),0,'focus')
  else if(mode==='route'&&trip)fitRoute(false)
 }
}
function renderNow(t){
 if(dirty)project();if(!flat)life(stepTime);paint();if(dirty&&!walkState)placeLabels()
 pathCtx.clearRect(0,0,W,D);if(!walkState)drawRoute(pathCtx,stepTime)
 gpuStamp=t;dirty=false
}
function frame(t){
 let dt=min(.12,max(0,t-tPrev)/1000);tPrev=t
 if(!document.hidden){
  now=t/1000
  if(!reduce)stepTime+=dt
  flowTime(dt);if(walkState)roamFrame(dt,t);else{glide(t);travelFrame(dt)}
  if(touring&&t>tourNext)nextTour()
  if(climateDirty||!reduce&&t-skyStamp>60){paintSky(stepTime);skyStamp=t}
  if(climateDirty||!reduce&&t-frontStamp>32){frontStamp=t;front.clearRect(0,0,W,D);particles(front,stepTime)}
  climateDirty=false
  if(dirty||!reduce&&!flat&&t-gpuStamp>(mobile?66:51))renderNow(t)
  else if(!walkState&&trip&&!reduce){pathCtx.clearRect(0,0,W,D);if(!walkState)drawRoute(pathCtx,stepTime)}
 }
 frameID=requestAnimationFrame(frame)
}
function boot(){
 initControls();initGPU();layerFit();camera.layers.enableAll();climateChange()
 readLocation()
 window.addEventListener('resize',layerFit)
 frame(0)
 $('loader').style.opacity='0'
 setTimeout(()=>$('loader')?.remove(),320)
}
boot()
