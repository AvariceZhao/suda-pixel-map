// A two-layer flat rendering keeps the map usable when WebGL2 is unavailable.
let posterStore=null,flatImages=[],flatKey='',flatNotice=false,shownFlat=[]
function loadFlat(){
 if(!posterStore)posterStore=JSON.parse($('posters').textContent||'{}')
 $('still').hidden=false;$('pan').hidden=true;$('north').hidden=true
 stage.setAttribute('aria-label','平面地图。拖动平移，滚轮缩放。')
 flatKey='';shownFlat=[];changeFlat()
 if(!flatNotice){flatNotice=true;toast('设备未启用 WebGL 2，已切换为平面地图',4700)}
}
function changeFlat(){
 if(!posterStore)return
 let key=''+site+season
 if(skyType===3&&posterStore[key+'s0'])key+='s'
 if(flatKey===key)return
 flatKey=key
 let list=[0,1].map(i=>{
  let [x,z,span,src]=posterStore[key+i]||[0,0,1000,null]
  let img=new Image(),item={x,z,span,img,ok:false}
  img.onload=()=>{item.ok=true;if(flatKey===key){shownFlat=list;dirty=true}}
  img.onerror=()=>{if(flatKey===key)toast('平面地图载入失败，请刷新页面')}
  if(src)img.src=src
  return item
 })
 flatImages=list
}
function flatPaint(){
 let g=$('still').getContext('2d')
 g.clearRect(0,0,W,D)
 let [morning,evening]=shownFlat
 if(!morning?.ok&&!evening?.ok)return
 let night=morning.ok?evening.ok?skyData.lights:0:1
 g.save();g.imageSmoothingQuality='high'
 let cool=skyData.cloudy,glow=skyData.tw*(1-night)
 g.filter='saturate('+(1-cool*.43)+') brightness('+(1-.13*cool-glow*.12)+') sepia('+(glow*.44)+')'
 g.globalCompositeOperation='lighter'
 for(let [obj,k] of [[morning,1-night],[evening,night]]){
  if(!obj.ok||k<.001)continue
  let [x,y]=sxy(obj.x,obj.z),h=obj.span*D/view.span,w=h*obj.img.width/obj.img.height
  g.globalAlpha=k;g.drawImage(obj.img,x-w/2,y-h/2,w,h)
 }
 g.restore()
 if(skyType===4||skyType===3||glow>.04){
  g.save();g.globalCompositeOperation='source-atop'
  g.fillStyle=cssAlpha(glow>.04?0xff9452:skyData.c[1],skyType===4?.36*wxPower:skyType===3?.13*wxPower:glow*.2);g.fillRect(0,0,W,D);g.restore()
 }
}
