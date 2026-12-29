let touring=false,tourIndex=0,tourNext=0,toastTimer=0,selectMode='',drawerFrom='',sideIndex=0,openStamp='',filter='全部',reducedMode=false
const todIcons=['rise','sun','set','moon'],seasonIcons=['petal','leaf','maple','snow'],weatherIcons=['weather','cloud','rain','snow','fog'],toneWord=['晴','阴','雨','雪','雾']
function toast(s,delay=2200){
 let n=$('toast');clearTimeout(toastTimer);n.textContent=s;n.classList.add('show')
 toastTimer=setTimeout(()=>n.classList.remove('show'),delay)
}
const pressed=(el,b)=>el.setAttribute('aria-pressed',String(!!b)),btn=(doit,label,icon='',val='',opt='')=>'<button type="button" data-do="'+doit+'" data-val="'+val+'" '+opt+'>'+(icon?'<i>'+ico(icon)+'</i>':'')+(label?'<span>'+label+'</span>':'')+'</button>'
function makePicks(type,names,icons,labels,colors){
 $(type).innerHTML=names.map((n,i)=>btn(type,n,icons[i],i,'aria-label="'+labels[i]+'" title="'+labels[i]+'" class="'+(colors[i]||'')+'"')).join('')
}
function initControls(){
 inkIcons();artAll()
 $('schools').innerHTML=sites.map((s,i)=>btn('campus',s.name,'',i,'aria-label="'+s.name+'校区"')).join('')
 makePicks('tod',moods.map(m=>m.name),todIcons,moods.map(m=>m.name),[])
 makePicks('season',SS,seasonIcons,['春季 · 樱花','夏季 · 绿荫','秋季 · 银杏','冬季 · 疏枝'],['warm','fresh','','cool'])
 makePicks('clime',toneWord,weatherIcons,['晴天','多云','下雨','飘雪','薄雾'],['','cool','cool','cool','cool'])
 $('mobileClimate').innerHTML=['tod','season','clime'].map((id,i)=>'<div class="picks '+id+'">'+$(id).innerHTML+'</div>').join('')
 for(let el of $$('button[title]:not([aria-label])'))if(!el.textContent.trim())el.setAttribute('aria-label',el.title)
 document.addEventListener('click',e=>{
  let b=e.target.closest('[data-do]')
  if(b&&!b.disabled){
   let cmd=b.dataset.do
   if(!$('clockPanel').hidden&&!b.closest('#clockPanel,#conditions,#miniClimate'))hideClock()
   act(cmd,b.dataset.val||'',b)
  }else if(e.target===$('shade'))closeModal()
 })
 $('timeBar').addEventListener('input',e=>setMinute(+e.target.value))
 $('amount').addEventListener('input',e=>{wxPower=+e.target.value/100;climateChange(false)})
 document.addEventListener('fullscreenchange',()=>{
  $('full').innerHTML=ico(document.fullscreenElement?'shrink':'full',19);$('full').title=document.fullscreenElement?'退出全屏':'全屏'
  $('full').setAttribute('aria-label',$('full').title)
 })
 window.addEventListener('hashchange',readLocation)
 setupWalk()
 controls()
}
// Resolve a shared link as a single navigation. Closing the previous card must
// never write the old campus back into the address bar halfway through a switch.
let readingLink=false
function writeHash(tail=''){
 if(readingLink)return
 let next='#'+sites[site].id+(tail?'/'+tail:'')
 if(location.hash!==next)try{history.replaceState(null,'',next)}catch{}
}
function readLocation(){
 // 分享链接只在首次打开时设置季节、天气和钟点。切换地点时沿用当前设置。
 if(!current){
  const params=new URLSearchParams(location.search)
  const quarter=['spring','summer','autumn','winter'].indexOf(params.get('season'))
  if(quarter>=0)setSeason(quarter)
  const weather=['clear','cloudy','rain','snow','fog'].indexOf(params.get('weather'))
  if(weather>=0)setWeather(weather)
  const input=params.get('time')||''
  if(/^([01]?\d|2[0-3]):[0-5]\d$/.test(input)){
   const [h,m]=input.split(':').map(Number)
   setMinute(h*60+m)
  }
 }
 const initialURL=location.hash
 let args=initialURL.slice(1).split('/').map(s=>{try{return decodeURIComponent(s)}catch{return ''}})
 let idx=args[0]==='future'?3:max(0,sites.findIndex(s=>s.id===args[0]))
 let person=['walk','third'].includes(args[args.length-1])?args.pop():''
 let key=args[1]||''
 readingLink=true
 try{
  if(walkState)leaveWalk(false)
  if(current&&site===idx){
   if(panel)closeDrawer(false)
   endTour();hideClock();currentArea='';jump(homePose(),0,'home')
  }else switchSite(idx,false)
  let place=key&&Object.prototype.hasOwnProperty.call(by,key)
  if(key.startsWith('~')&&areas[site].some(a=>a[0]===key.slice(1)))showArea(key.slice(1),false)
  else if(place){
   selectPlace(key);jump(focusPose(by[key]),0,'focus')
  }
  if(person){
   if(!flat)enterWalk(place?key:'',person==='third')
   else toast('当前为平面地图，自由步行需要 WebGL 2',4400)
  }
 }finally{readingLink=false}
 if(walkState)writeWalkHash()
 else if(initialURL)writeHash(focus||(currentArea?'~'+currentArea:''))
}
let areaFilter='',currentArea=''
const areaStarts=[
 {main:'lib',east:'ling',north:'nlib',fangta:'fangta',old:'arch'},
 {first:'bing',second:'liberal'},
 {study:'ylib',halls:'yC1'},
 {west:'fLib',east:'fArch',halls:'fFlat1',north:'fFlat7'}
]
const areas=[
 [['main','本部',-359,-694,185,229],['east','东区',200,-174,770,200],['north','北区',244,-968,773,-601],['fangta','方塔生活区',-184,-523,9,-354],['old','东吴旧址',-124,-107,155,216]],
 [['first','一期',-380,-332,380,80],['second','二期',-360,6,380,337]],
 [['study','教学区',-280,-252,285,103],['halls','生活区',-267,103,190,248]],
 [['west','西侧',-300,-324,94,184],['east','东侧',106,-241,302,297],['halls','生活区',-53,163,211,316],['north','东北公寓',113,-236,267,-108]]
]
function inArea(p,a){
 if(!a)return true
 if(site===0){
  if(a==='fangta')return p.zone.includes('方塔')||['pagoda','main7','zongheng'].includes(p.id)
  if(a==='old')return p.zone.includes('旧址')
  return p.zone.startsWith(({main:'本部',north:'北区',east:'东区'})[a])
 }
 if(site===1)return p.zone.endsWith(a==='first'?'一期':'二期')
 if(site===2)return a==='halls'?p.z>103:p.z<=103
 if(a==='halls')return p.z>=196&&p.x<210
 if(a==='north')return p.z<-110&&p.x>104
 return a==='east'?p.x>103:p.x<=103
}
function areaPose(key,withList=false){
 let a=areas[site].find(d=>d[0]===key)
 if(!a)return homePose()
 let [,,x,z,u,v]=a,s=sites[site],angle=flat?s.angle:key==='fangta'?.094:key==='main'?.67:-.38
 let portraitDorms=key==='fangta'&&tiny()&&!flat&&D>W
 if(portraitDorms){x-=19;u-=19;angle=.052}
 let dest=framePoints([[x,z,26],[x,v],[u,z,27],[u,v]],angle,flat?s.elev:portraitDorms?.964:key==='fangta'?.81:.862)
 if(withList&&W>=860&&D>=520){
  let w=drawer.getBoundingClientRect().right+6
  dest.span*=W/(W-w)
  panPose(dest,(w-64)*.5,0)
 }
 return dest
}
function showArea(key,animate=true){
 endTour();if(panel)closeDrawer();hideClock()
 currentArea=key;writeHash('~'+key)
 jump(areaPose(key),animate?676:0,'area')
}
function placeOptions(id=''){
 let groups=new Map()
 for(let p of spots){
  if(!groups.has(p.zone))groups.set(p.zone,[])
  groups.get(p.zone).push('<option value="'+p.id+'"'+(id===p.id?' selected':'')+'>'+esc(p.name)+'</option>')
 }
 return Array.from(groups,([k,l])=>'<optgroup label="'+esc(k)+'">'+l.join('')+'</optgroup>').join('')
}
function switchSite(i,save=true){
 if(!sites[i])return
 if(walkState)leaveWalk(false)
 endTour();hideClock();if(panel)closeDrawer(false)
 fly=null;focus='';hover='';uni.pickID.value=-1;uni.activeID.value=-1;trip=null;following=false;travel=0;startID=endID='';selectMode='';overTag=''
 buildScene(i);network();let s=sites[i]
 if(flat)loadFlat()
 $('roam').hidden=flat;currentArea='';areaFilter=''
 createLabels()
 document.title='苏州大学像素地图 · '+s.name
 $('caption').textContent=s.name+'校区 · '+s.address
 if(save)writeHash()
 $$('#schools button').forEach((b,j)=>pressed(b,i===j))
 $('quick').innerHTML=s.quick.map(([id,n])=>'<button data-do="locate" data-val="'+id+'" title="'+by[id].name+'">'+art(id)+'<span>'+n+'</span></button>').join('')
 artAll($('quick'))
 jump(homePose(),0,'home');syncControls();dirty=true
}
function syncControls(){
 if(!$('bigTime'))return
 let h=hhmm(minutes),a=monthDay(),wx=weather(),n=moods[tod].name
 $('atlas').classList.toggle('night',skyData.night>.49)
 for(let [type,index] of [['tod',tod],['season',season],['clime',skyType]]){
  $$('button[data-do="'+type+'"]').forEach(b=>pressed(b,Number(b.dataset.val)===index))
 }
 $('clock').querySelector('span').textContent=a+' · '+h
 $('clock').setAttribute('aria-label','时间与天气 '+a+' '+h+' '+wx)
 $('clock').querySelector('i').innerHTML=ico(autoTime?'play':'clock')
 $('miniSky').innerHTML=ico(weatherIcons[skyType],17)
 $('miniTime').textContent=SS[season]+' '+h
 $('bigTime').textContent=h;$('bigSeason').textContent=a+' · '+SS[season]+'日 · '+n+' · '+wx
 $('timeBar').value=~~minutes;$('timeBar').setAttribute('aria-valuetext',h)
 $('cycle').innerHTML=ico(autoTime?'stop':'play',16)+(autoTime?'暂停循环':'昼夜循环')
 $('speed').textContent=secondsPerDay/60+' 分钟 / 天'
 pressed($('cycle'),autoTime);pressed($('live'),synced);pressed($('wxAuto'),autoWx)
 $('weatherWeight').hidden=skyType===0&&!autoWx
 $('amount').value=round(wxPower*100)
 if(flat&&current)changeFlat()
}
function hideClock(){
 $('clockPanel').hidden=true;pressed($('clock'),false);pressed($('miniClimate'),false);dirty=true
 if(!walkState&&tiny()&&mode==='home'&&current)jump(homePose(),344,'home')
}
function clockToggle(){
 let on=$('clockPanel').hidden
 if(!on)return hideClock()
 if(!walkState&&tiny()&&panel)closeDrawer(true)
 if(walkState)resetWalkInputs()
 $('clockPanel').hidden=false;pressed($('clock'),true);pressed($('miniClimate'),true)
 syncControls();dirty=true
 if(!walkState&&tiny()&&mode==='home'&&current)jump(homePose(),344,'home')
}
function goHome(anim=true){
 currentArea='';writeHash()
 endTour();hideClock();if(panel)closeDrawer(false)
 jump(homePose(),anim?728:0,'home')
}
function act(cmd,val='',target=null){
 if(walkState&&roamAction(cmd,val))return
 switch(cmd){
 case 'roam':enterWalk(val||focus);break
 case 'roamRoute':if(trip)enterWalk(trip.from,preferThird,trip);break
 case 'area':showArea(val);break
 case 'campus':switchSite(+val);break
 case 'tod':setMoment(+val);break
 case 'season':setSeason(+val);break
 case 'clime':setWeather(+val);break
 case 'clock':clockToggle();break
 case 'cycle':autoTime=!autoTime;synced=false;syncControls();if(autoTime&&$('clockPanel').hidden)toast('昼夜循环已开启 · 空格暂停');break
 case 'speed':secondsPerDay=secondsPerDay===60?120:secondsPerDay===120?300:60;syncControls();break
 case 'live':synced=!synced;autoTime=false;if(synced)systemTime(true);climateChange();break
 case 'wxAuto':autoWx=!autoWx;if(autoWx)startWeatherCycle();climateChange(false);break
 case 'home':goHome();break
 case 'pan':moveMode=!moveMode;pressed($('pan'),moveMode);toast(moveMode?'拖动地图即可平移':'拖动地图即可旋转');break
 case 'labels':labelsOn=!labelsOn;pressed($('labelsBtn'),labelsOn);dirty=true;break
 case 'gates':gatesOn=!gatesOn;pressed($('gatesBtn'),gatesOn);dirty=true;break
 case 'plus':magnify(.73);break
 case 'minus':magnify(1.37);break
 case 'north':writeHash();currentArea='';if(flat){goHome();break}stopCamera();if(panel)closeDrawer(false);jump(homePose(true),687,'north');break
 case 'fold':folded=!folded;$('fold').classList.toggle('closed',folded);$('quick').hidden=folded;$('fold').title=folded?'展开快捷栏':'收起快捷栏';$('fold').setAttribute('aria-label',$('fold').title);dirty=true;break
 case 'quiet':if(panel==='detail'&&!quiet)closeDrawer(true);if(quiet||!panel||panel!=='plan'){quiet=!quiet;$('hud').hidden=quiet;$('restore').hidden=!quiet;if(mode==='home')jump(homePose(),337,'home');dirty=true}else{toast('请先退出路线规划')}break
 case 'full':
  try{
   if(document.fullscreenElement)document.exitFullscreen()
   else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>toast('当前浏览器未允许全屏，可按 F11'))
   else act('quiet')
  }catch{toast('当前浏览器暂时无法全屏')}
  break
 case 'locate':selectPlace(val);break
 case 'snap':takePhoto();break
 case 'modalX':closeModal();break
 default:panelAction(cmd,val,target)
 }
}
function escapeUI(){
 if(!$('shade').hidden)closeModal()
 else if(quiet)act('quiet')
 else if(!$('clockPanel').hidden)hideClock()
 else if(panel)closeDrawer(true)
 else if(touring)endTour()
 else goHome()
}
function closeModal(){$('hud').inert=false;$('shade').hidden=true;modalStart?.focus({preventScroll:true});modalStart=null;$('modal').innerHTML='';dirty=true}
function endTour(){let on=touring;touring=false;tourNext=0;if(on&&focus&&panel==='detail'){let old=focus;selectPlace(old);fly=null}}
