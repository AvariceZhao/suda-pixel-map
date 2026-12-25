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
 makePicks('season',SS,seasonIcons,['春季 · 樱花','夏季 · 绿荫','秋季 · 银杏','冬季 · 飘雪'],['warm','fresh','','cool'])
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
 window.addEventListener('hashchange',()=>{let z=parseHash();if(z!==site)switchSite(z,false)})
 controls()
}
function parseHash(){let frag=location.hash.slice(1);if(frag==='future')return 3;return max(0,sites.findIndex(p=>p.id===frag))}
function switchSite(i,save=true){
 if(!sites[i])return
 endTour();hideClock();if(panel)closeDrawer(false)
 fly=null;focus='';hover='';uni.pickID.value=-1;uni.activeID.value=-1;trip=null;following=false;travel=0;startID=endID='';selectMode='';overTag=''
 buildScene(i);network();let s=sites[i]
 if(flat)loadFlat()
 createLabels()
 document.title='苏州大学像素地图 · '+s.name
 $('caption').textContent=s.name+'校区 · '+s.address
 if(save&&location.hash!=='#'+s.id)try{history.replaceState(null,'','#'+s.id)}catch{}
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
 if(tiny()&&mode==='home'&&current)jump(homePose(),344,'home')
}
function clockToggle(){
 let on=$('clockPanel').hidden
 if(!on)return hideClock()
 if(tiny()&&panel)closeDrawer(true)
 $('clockPanel').hidden=false;pressed($('clock'),true);pressed($('miniClimate'),true)
 syncControls();dirty=true
 if(tiny()&&mode==='home'&&current)jump(homePose(),344,'home')
}
function goHome(anim=true){
 endTour();hideClock();if(panel)closeDrawer(false)
 jump(homePose(),anim?728:0,'home')
}
function act(cmd,val='',target=null){
 switch(cmd){
 case 'campus':switchSite(+val);break
 case 'tod':setMoment(+val);break
 case 'season':setSeason(+val);break
 case 'clime':setWeather(+val);break
 case 'clock':clockToggle();break
 case 'cycle':autoTime=!autoTime;synced=false;syncControls();if(autoTime&&$('clockPanel').hidden)toast('昼夜循环已开启 · 空格暂停');break
 case 'speed':secondsPerDay=secondsPerDay===60?120:secondsPerDay===120?300:60;syncControls();break
 case 'live':synced=!synced;autoTime=false;if(synced)systemTime(true);climateChange();break
 case 'wxAuto':autoWx=!autoWx;wxIndex=[0,1,2,3,4].indexOf(skyType);wxAt=0;syncControls();break
 case 'home':goHome();break
 case 'pan':moveMode=!moveMode;pressed($('pan'),moveMode);toast(moveMode?'拖动地图即可平移':'拖动地图即可旋转');break
 case 'labels':labelsOn=!labelsOn;pressed($('labelsBtn'),labelsOn);dirty=true;break
 case 'gates':gatesOn=!gatesOn;pressed($('gatesBtn'),gatesOn);dirty=true;break
 case 'plus':magnify(.73);break
 case 'minus':magnify(1.37);break
 case 'north':if(flat){goHome();break}stopCamera();if(panel)closeDrawer(false);jump(homePose(true),687,'north');break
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
