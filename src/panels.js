// Campus directory, place cards and self-guided walks.
let queryText='',previousScroll=0,walkTimer=0,modalStart=null
const drawer=$('drawer'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const closeX=(which='dismiss')=>btn(which,'','x','','title="关闭" aria-label="关闭" class="x"')
const ext=(url,name)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a>'
function setPanel(name,id=''){
 panel=name;focus=id;uni.activeID.value=by[id]?.num||-1;overTag='';setHover('')
 drawer.hidden=!panel;drawer.dataset.panel=panel
 $('hud').dataset.panel=panel
 pressed($('plan'),panel==='plan');pressed($('browse'),panel==='browse')
 for(let b of $$('#quick button'))pressed(b,b.dataset.val===id)
 if(panel)drawer.scrollTop=0
 dirty=true
}
function closeDrawer(reframe=false){
 if(panel==='detail')writeHash()
 let previous=panel,poi=by[focus]
 if(touring)endTour()
 setPanel('');drawer.replaceChildren()
 following=false;trip=null;travel=0;startID=endID='';choosing='start'
 if(reframe){
  if(previous==='detail'&&poi&&mode==='focus')jump(focusPose(poi,sideIndex),325,'free')
  else if(previous==='plan'&&(mode==='route'||mode==='home')||previous==='browse'&&mode==='browse')jump(homePose(),480,'home')
  else if(mode==='follow'||mode==='route'||mode==='browse')mode='free'
 }
}
function openList(reset=false){
 endTour()
 if(panel==='plan')closeDrawer(false)
 if(reset){filter='全部';queryText='';previousScroll=0;areaFilter=mode==='area'?currentArea:''}
 writeHash()
 setPanel('browse')
 let list=['全部','古建','风景','教学','运动','生活','校门'].filter(k=>k==='全部'||spots.some(p=>p.cat===k))
 drawer.innerHTML='<div class="heading"><h2>'+sites[site].name+'</h2><select id="areas" aria-label="按片区选择"><option value="">全校区</option>'+areas[site].map(([id,n])=>'<option value="'+id+'">'+n+'</option>').join('')+'</select><span class="count">'+spots.length+'</span>'+closeX()+'</div>'+
 '<label class="find">'+ico('search',17)+'<input id="search" aria-label="搜索本校区" autocomplete="off" type="search" placeholder="输入楼名、别名或区域"></label>'+
 '<div id="filters">'+list.map(k=>btn('filter',k,'',k)).join('')+'</div><div id="subareas"></div><div id="results"></div>'
 $('areas').value=areaFilter
 $('areas').addEventListener('change',e=>{areaFilter=e.target.value;renderResults();jump(areaPose(areaFilter,true),483,'browse')})
 $('search').value=queryText;$('search').addEventListener('input',e=>{queryText=e.target.value;renderResults()})
 $('search').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)$('results').querySelector('button')?.click()})
 renderResults();$('results').scrollTop=previousScroll
 if(!tiny()&&!mobile&&reset)$('search').focus({preventScroll:true})
 if(areaFilter){jump(areaPose(areaFilter,true),498,'browse')}
 else if(mode==='home'||mode==='focus'||mode==='route'||mode==='follow'){
  let dest=homePose()
  if(W>=1024&&D>=520){
   let w=drawer.getBoundingClientRect().right+4,h=W-90-w,fit=min(1,h/(W-130))
   dest.span/=max(.69,fit);panPose(dest,(w-78)*.5,0)
  }
  jump(dest,525,'browse')
 }
}
function searchKey(s){
 return (s||'').normalize('NFKC').toLowerCase().replace(/校本部/g,'本部')
 .replace(/[一二三四五六七八九]?十[一二三四五六七八九]?|[零一二三四五六七八九〇两]/g,w=>{
  const digit=s=>s==='〇'?0:s==='两'?2:'零一二三四五六七八九'.indexOf(s)
  if(!w.includes('十'))return digit(w)
  let [a,b]=w.split('十');return (a?digit(a):1)*10+(b?digit(b):0)
 }).replace(/[\s·（）()－\-_]/g,'')
}
function renderResults(){
 let terms=queryText.trim().split(/\s+/).map(searchKey),q=terms.join('')
 let sub=['宿舍','食堂'].includes(filter)
 $$('#filters button').forEach(b=>pressed(b,b.dataset.val===(sub?'生活':filter)))
 $('subareas').innerHTML=(sub||filter==='生活'?['生活','宿舍','食堂'].map(k=>btn('filter',k==='生活'?'生活全部':k,'',k,'aria-pressed="'+(filter===k)+'"')).join(''):'')+
 (areaFilter?btn('area','看'+areas[site].find(i=>i[0]===areaFilter)?.[1],'target',areaFilter,'class="zoomArea"'):'')
 $('subareas').hidden=!$('subareas').childElementCount
 let items=spots.filter(p=>{
  if(!inArea(p,areaFilter))return false
  let name=p.name+p.alias
  if(filter==='宿舍'?!/楼宿|宿舍|学生公寓|公寓|北区东院|北区西排/.test(name):filter==='食堂'?!/食堂|餐厅|饭堂/.test(name):filter!=='全部'&&filter!==p.cat)return false
  let extra='',kind=p.name.match(/(本|独|东)(新|前)?([A-Za-z]?\d+)宿舍/)
  if(kind){
   let n=kind[3]
   extra=kind[1]+'部'+(kind[2]||'')+n+' '+n+'号楼 '+n+'号宿舍 '+n+'舍'
  }
  if(/宿舍|学生公寓|教工公寓/.test(name))extra+=' 宿舍 公寓'
  if(/食堂|餐厅/.test(name))extra+=' 食堂 餐厅'
  let hay=queryText&&[p.name,p.short,p.zone,p.alias||'',p.cat,extra].map(searchKey).join(' ')
  return !q||terms.every(k=>hay.includes(k))||hay.includes(q)
 })
 if(q){
  let rank=p=>searchKey(p.name)===q?0:searchKey(p.name).startsWith(q)?1:searchKey(p.name).includes(q)?2:3
  items.sort((a,b)=>rank(a)-rank(b))
 }
 drawer.querySelector('.count').textContent=items.length+' 处'
 $('results').innerHTML=items.map(p=>'<button class="result" data-do="locate" data-val="'+p.id+'"><span class="kind k'+p.cat+'">'+p.cat+'</span><span class="placeText">'+p.name+'<small>'+p.zone+'</small></span>'+ico('right',16)+'</button>').join('')||
 '<div class="noPlace">这个分类里没有匹配的地点。'+btn('resetList','显示本校区全部地点','redo')+'</div>'
 $('results').scrollTop=0
}
async function copyPlaceURL(){
 let url=location.href
 try{await navigator.clipboard.writeText(url);toast('已复制地点链接')}
 catch{
  let input=document.createElement('input')
  input.value=url;input.readOnly=true;input.className='shareUrl'
  drawer.querySelector('.where').after(input);input.select()
  if(document.execCommand('copy')){input.remove();toast('已复制地点链接')}else toast('选中后即可复制链接')
 }
}
const comparePage='./compare.html'
const compareKeys={"fNewDorm":"fNewDorm","fdorm":"fdorm_ar","academy":"academy_south","fTechWest":"fTechWest_end","westMeal":"westMeal_front","fGym":"fGym","teach":"teach","exchange":"exchange","newClock":"newClock","fArch":"fArch_wide","futureCenter":"futureCenter","traffic":"traffic_annex","yTwo":"yTwo","yOne":"yOne","yC1":"yC1","yMain":"yMain","ylib":"ylib","public":"public","piano":"piano","sports":"sports","dClock":"dClock_high","dHome101":"dHome101_entry","dFood":"dFood_front","dCanteen":"dCanteen_down","storeHall":"storeHall_avenue","pharm":"pharm_court","goldBiz":"goldBiz_front","enling":"enling","arena":"arena","bing":"bing","nlib":"nlib","finance":"finance","gym":"gym","eastlib":"eastlib","ling":"ling","zongheng":"zongheng","dining":"dining","huafeng":"huafeng","eng":"eng_south","electron":"electron_both","science":"science_front","law":"law_stair","cun":"cun","lib":"lib","red":"red_angled","clock":"clock","museum":"museum_alt","jing":"jing","xiarun":"xiarun_snow","arch":"arch_north","fangta":"fangta_front","yifu":"yifu"}
function selectPlace(id,auto=false){
 let p=by[id]
 if(!p||!p.name)return
 if(quiet&&!auto){act('quiet')}
 if(panel==='plan'&&!auto){fillChoice(choosing,id);return}
 if(!auto)endTour()
 if(tiny())hideClock()
 if(panel==='browse')previousScroll=$('results').scrollTop
 if(panel!=='detail')drawerFrom=panel
 if(auto)drawerFrom=''
 sideIndex=0;setPanel('detail',id)
 if(!auto)writeHash(id)
 drawer.innerHTML='<div class="heading">'+(drawerFrom==='browse'?btn('backlist','','back','','class="x back" title="返回地点列表" aria-label="返回地点列表"'):'')+'<h2>'+p.name+'</h2>'+closeX()+'</div>'+
 '<div class="where"><span class="kind k'+p.cat+'">'+p.cat+'</span>'+p.zone+(!auto&&location.protocol.startsWith('http')?btn('copy','复制链接','link','','class="copyPlace"'):'')+'</div>'+
 (p.alias?'<div class="alias">相关名称　'+esc(p.alias.split(' ').slice(0,3).join(' · '))+'</div>':'')+
 '<p class="story">'+p.desc+(!auto&&compareKeys[id]?' <span class="seeChanges">'+ext(comparePage+'#'+compareKeys[id],'看改造前后 ↗')+'</span>':'')+'</p>'+
 (auto?'<div class="tourBar"><span>'+z2(tourIndex+1)+' / '+z2(sites[site].stroll.length)+'</span>'+btn('tourEnd','停在这里','stop')+btn('tourNext','下一站','right','','class="primary"')+'</div>':
 '<div class="pair">'+btn('from','从这出发','route')+btn('to','到这里去','pin','','class="primary"')+'</div>')+
 (flat||auto?'':'<div class="toolsRow">'+btn('roam','从这步行','step',id,'class="walkHere"')+btn('rotate','换角度','redo')+btn('snap','拍照','camera')+'</div>')
 jump(focusPose(p),auto?1530:821,'focus')
}
function startPlan(from='',to=''){
 endTour()
 if(panel)closeDrawer(false)
 startID=from;endID=to;choosing=startID?'end':'start'
 setPanel('plan')
 updatePlanner()
 if(trip)fitRoute()
 else jump(homePose(),696,'home')
}
function fillChoice(which,id){
 if(!by[id]&&id!=='')return
 if(id&&(which==='start'?endID:startID)===id){toast('请选择两个不同的地点');updatePlanner();return}
 if(which==='start'){startID=id;choosing=!id?'start':'end'}
 else{endID=id;choosing=!id?'end':'start'}
 recalc()
}
function recalc(){
 following=false;travel=0;fly=null;updatePlanner()
 if(trip)fitRoute()
 else jump(homePose(),445,'home')
}
function updatePlanner(){
 if(panel!=='plan')return
 if(!trip||trip.from!==startID||trip.to!==endID)trip=startID&&endID?nav.pair(startID,endID):null
 let line=(key,id,n)=>{
  let c=key==='start'?'起':'终'
  return '<div class="station '+key+(key===choosing?' active':'')+'">'+btn('choose',c,'',key,'title="点选地图作为'+n+'" aria-label="在地图上选择'+n+'" aria-pressed="'+(key===choosing)+'"')+
  '<div><select id="'+key+'Choice" aria-label="'+n+'"><option value="">请选择'+n+'</option>'+
  placeOptions(id)+'</select>'+ico('down',15)+'</div></div>'
 }
 let suggest=sites[site].route
 let extra
 if(trip){
  let dist=trip.meters>=1000?(trip.meters/1000).toFixed(2)+' 公里':trip.meters+' 米',time=max(1,round(trip.meters/75))
  extra='<div class="est"><strong>约 '+time+' 分钟</strong><span>步行 · '+dist+'</span></div>'+
  '<div class="track"><b id="routeFill" style="width:'+(travel*100)+'%"></b></div>'+
  '<div class="pair">'+btn('fit','看全程','route')+btn('walk',following?'暂停漫游':travel>=1?'再走一次':travel>0?'继续漫游':'开始漫游',following?'stop':travel>=1?'redo':'play','','class="primary"')+'</div>'+
  '<div class="foot">'+(flat?'<p class="fine">图上估算，仅供漫游。</p>':btn('roamRoute','沿线自由步行','step'))+btn('clear','清空路线')+'</div>'
 }else{
  extra='<p class="planHelp">'+(startID&&endID?'暂时找不到相通道路。':'点地图选'+(choosing==='start'?'起点':'终点')+'，或从上方列表中选取。')+'</p>'+
  '<button data-do="suggest" class="suggest"><span>试试这条</span>'+by[suggest[0]].short+' '+ico('right',14)+' '+by[suggest[1]].short+'</button>'
 }
 drawer.innerHTML='<div class="heading"><h2>路线规划</h2>'+closeX()+'</div><div class="planInputs"><div>'+line('start',startID,'起点')+line('end',endID,'终点')+'</div>'+btn('swap','','swap','','class="switch" title="交换起终点" aria-label="交换起终点"')+'</div>'+extra
 for(let key of ['start','end'])$(key+'Choice').addEventListener('change',e=>fillChoice(key,e.target.value))
 dirty=true
}
function fitRoute(animate=true){
 if(!trip)return
 if(following){following=false;updatePlanner()}
 let dest=framePoints(trip.pts.map(p=>[p.x,p.z,p.y]),flat?sites[site].angle:sites[site].angle*.73,flat?sites[site].elev:1.025,true)
 jump(dest,animate?646:0,'route')
}
function walk(){
 if(!trip)return
 following=!following
 if(following){
  if(travel>=1)travel=0
  let p=tripPoint(travel*trip.length)
  let pose={x:p.x,z:p.z,y:p.y+3,span:tiny()?292:164,angle:flat?sites[site].angle:sites[site].angle*.74,elev:flat?sites[site].elev:.864}
  jump(offsetPose(pose),609,'follow')
 }else fly=null
 updatePlanner()
}
function openModal(html,title,cls=''){
 let el=$('modal')
 modalStart=document.activeElement
 $('shade').hidden=false;el.setAttribute('aria-label',title);el.className='paper panel '+cls;el.innerHTML=html;el.scrollTop=0
 $('hud').inert=true;el.querySelector('button')?.focus({preventScroll:true})
}
function guide(){
 let hdr='<div class="heading">'+art('logo')+'<h2>漫游苏大</h2>'+closeX('modalX')+'</div>'
 let items=[
  ['move','转动校园',flat?'当前使用平面模式。拖动平移，滚轮或双指缩放。':'拖动旋转，右键拖动平移，滚轮缩放。手机上用双指移动或缩放。点指南针转向正北。'],
  ['list','寻找建筑','点击模型、地名或底部图标看近景。点「建筑」可搜索本校区的地点。'],
  ...flat?[]:[['step','自由步行','在全景或地点卡上开始步行。WASD 或摇杆移动，拖动转向，V 切换第一、第三人称。调节下方步速，按住 Shift 加速，R 回到起点，Esc 退出。']],
  ['clock','看四季和昼夜','点右上角时间，拖动时间条或开启昼夜循环。也可以跟随苏州时间。天气为离线模拟，可单独切换和调节强度。'],
  ['route','走一段路','点选两个地点，沿路线漫游。拖动地图会暂停漫游，点「看全程」可回到路线全景。'],
  ['camera','拍张照片','点「拍照」保存当前时刻的校园画面，照片会隐藏按钮和地名。']
 ]
 let urls=[['https://welcome.suda.edu.cn/_s536/40/fd/c31813a540925/page.psp','校区平面图'],['https://www.suda.edu.cn/general_situation/xyfg.jsp','校园风光'],['https://xcb.suda.edu.cn/6d/f8/c31026a683512/page.htm','苏大航拍'],['https://finance.sina.com.cn/wm/2026-09-18/doc-inisfiii0184403.shtml','未来校区二期']]
 let credit='<div class="credits"><p>'+ext(comparePage,'查看四校区建筑改造对比 ↗')+'</p><p>非官方像素地图。建筑、道路与比例经过简化，未来校区西侧及二期钟楼位置为示意。部分无单独标注的建筑按方位命名。校门通行与实际路线请以校方指引为准。</p><p>取景与布局参考　'+urls.map(u=>ext(...u)).join(' · ')+'</p><p>交互灵感来自 '+ext('https://fdumap.gicp.fun/#zj','复旦大学像素地图')+'。使用 '+ext('https://threejs.org/','Three.js')+' 绘制。</p><p>部分楼名参考 '+ext('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors')+'。</p><p>'+ext('https://github.com/AvariceZhao/suda-pixel-map','项目源码')+'　'+ext('https://github.com/AvariceZhao/suda-pixel-map/blob/main/LICENSE','MITNC-1.1')+'</p></div>'
 openModal(hdr+'<div class="helpList">'+items.map(([icon,h,tip])=>'<div>'+ico(icon,20)+'<div><h3>'+h+'</h3><p>'+tip+'</p></div></div>').join('')+'</div>'+
 '<div class="keyboard">1 – 4　切换校区　 /　搜索　 T　时间　 H　隐藏界面<br>R　全景　 K　拍照　 空格　昼夜循环　 Esc　返回</div>'+
 btn('tour','自动游览'+sites[site].name+'校区','play','','class="primary beginTour"')+credit,'操作指南','guide')
 artAll($('modal'))
}
function nextTour(){
 let path=sites[site].stroll
 if(!touring)return
 tourIndex++
 if(tourIndex>=path.length){
  endTour();goHome();toast('已游览'+sites[site].name+'校区的 '+path.length+' 个地标');return
 }
 selectPlace(path[tourIndex],true);tourNext=performance.now()+6200
}
function panelAction(cmd,val,target){
 switch(cmd){
 case 'help':guide();break
 case 'tour':closeModal();if(panel)closeDrawer(false);tourIndex=-1;touring=true;nextTour();break
 case 'tourEnd':endTour();break
 case 'tourNext':nextTour();break
 case 'browse':if(panel==='browse')closeDrawer(true);else openList(true);break
 case 'backlist':openList();break
 case 'filter':filter=val;renderResults();break
 case 'copy':copyPlaceURL();break
 case 'resetList':areaFilter=$('areas').value='';filter='全部';queryText=$('search').value='';renderResults();break
 case 'dismiss':closeDrawer(true);break
 case 'rotate':if(by[focus])jump(focusPose(by[focus],++sideIndex),659,'focus');break
 case 'plan':if(panel==='plan')closeDrawer(true);else startPlan();break
 case 'from':if(focus)startPlan(focus);break
 case 'to':if(focus)startPlan('',focus);break
 case 'choose':choosing=val;updatePlanner();toast('在地图上点选'+(val==='start'?'起点':'终点'));break
 case 'suggest':[startID,endID]=sites[site].route;recalc();break
 case 'swap':[startID,endID]=[endID,startID];choosing=choosing==='start'?'end':'start';recalc();break
 case 'clear':startID=endID='';choosing='start';recalc();break
 case 'fit':fitRoute();break
 case 'walk':walk();break
 }
}
function snapshot(){
 let factor=min(mobile?1750:2560,mobile?1550:Math.max(1920,W*1.65,D*1.65))/max(W,D)
 let out=canvas(round(W*factor),round(D*factor)),g=out.getContext('2d')
 let ids=[uni.pickID.value,uni.activeID.value],up=!flat&&factor>ratio*1.065
 try{
  g.setTransform(out.width/W,0,0,out.height/D,0,0)
  paintSky(stepTime,g)
  uni.pickID.value=uni.activeID.value=-1
  if(up)resizeGPU(factor)
  project();paint()
  g.drawImage(flat?$('still'):stage,0,0,W,D)
  particles(g,stepTime)
 }finally{
  if(up)resizeGPU()
  ;[uni.pickID.value,uni.activeID.value]=ids;dirty=true
 }
 return out
}
function takePhoto(){
 let file='苏州大学-'+sites[site].name+'-'+SS[season]+weather()+'-'+hhmm(minutes).replace(':','')+'.png'
 try{
  let c=snapshot()
  c.toBlob(blob=>{
   if(!blob){toast('保存失败，请重试');return}
   let url=URL.createObjectURL(blob),el=document.createElement('a')
   el.href=url;el.download=file;el.rel='noopener';document.body.append(el);el.click();el.remove()
   setTimeout(()=>URL.revokeObjectURL(url),45000)
   toast('已拍照 · '+c.width+' × '+c.height)
  },'image/png')
 }catch{toast('浏览器暂时无法拍照')}
}
