// The campus is drawn north-up. Solar direction and day length vary with calendar date at Suzhou's latitude.
const wNames=['晴空','多云','下雨','飘雪','薄雾'],days=[95,196,316,12],dusk=[18*60+16,18*60+58,17*60+1,17*60+14]
let minutes=510,skyType=0,autoTime=false,synced=false,realDate='',realDay=0,lastUTC=0,secondsPerDay=120,autoWx=false,wxAt=0,wxPower=.76,wxIndex=0,skyData,cycleNext=0,climateDirty=true,snowDepth=0,lightDirty=0
let z2=n=>String(n).padStart(2,'0'),hhmm=m=>z2(floor(m/60)%24)+':'+z2(floor(m)%60)
const slot=t=>[510,720,dusk[season],1200][t],monthDay=()=>synced?realDate:DATES[season]
function timeIndex(){
 let m=minutes
 return m<305||m>dusk[season]+38?3:m<622?0:m<dusk[season]-76?1:2
}
function systemTime(hard=false){
 let d=new Date(Date.now()+28800000),mo=d.getUTCMonth()+1
 realDate=z2(mo)+'.'+z2(d.getUTCDate())
 realDay=floor((Date.UTC(d.getUTCFullYear(),mo-1,d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,0))/86400000)
 minutes=60*d.getUTCHours()+d.getUTCMinutes()+d.getUTCSeconds()/60
 let prev=season
 season=mo>=3&&mo<=5?0:mo>=6&&mo<=8?1:mo>=9&&mo<=11?2:3
 if(prev!==season&&autoWx)startWeatherCycle()
 lastUTC=Date.now()
}
function blendColor(a,b,t){return (round(lerp(a>>16,b>>16,t))<<16)|(round(lerp(a>>8&255,b>>8&255,t))<<8)|round(lerp(a&255,b&255,t))}
const fade=(v,a,b)=>ease(clamp((v-a)/(b-a),0,1))
function climate(){
 let day=synced?realDay:days[season],hr=minutes/60,lat=31.32*PI/180,decl=.4093*sin((day-81)/365*TAU),ha=(hr-11.99)*PI/12
 let dx=-cos(decl)*sin(ha),dy=sin(lat)*sin(decl)+cos(lat)*cos(ha)*cos(decl),dz=sin(lat)*cos(decl)*cos(ha)-cos(lat)*sin(decl)
 let v=V(dx,max(.285,dy*1.06+.16),dz).normalize(),night=1-fade(dy,-.233,.088),tw=fade(dy,-.26,-.038)*(1-fade(dy,-.038,.42))
 if(dy<0)v.lerp(V(-.42,.72,-.34),fade(dy,.01,-.26)).normalize()
 let val=fade(dy,.26,.885),am=moods[0],noon=moods[1],sunset=moods[2],nt=moods[3]
 let cloudy=skyType===0?0:[0,.81,1,.61,.73][skyType]*(.5+wxPower*.55)
 let cSky=skyType===2?[0x648499,0x9fbcc3,0xc2d4d4]:skyType===3?[0x9cbacd,0xd4e5ea,0xe8ecea]:skyType===4?[0x9fbab7,0xd8e6dd,0xe0e5dc]:[0x8caebe,0xc5d6da,0xe5e3d4]
 let duskS=hr<12?[0xc6b7d2,0xffd6bb,0xffecbf]:[0x928fc5,0xffb39d,0xffde8a]
 let nSky=[0x091a41,0x1b3f68,0x386a83]
 let autumn=[0xa1d4df,0xddecda,0xffefc6],spring=[0xa0d9e2,0xf6ebde,0xffe8ce],summer=[0x78c8ea,0xc5f0ee,0xf5f6cd],winter=[0xa9cde2,0xd3e8ec,0xfff3e1]
 let dayS=[spring,summer,autumn,winter][season]
 let skyC=dayS.map((c,i)=>{
  let v=blendColor(c,[0x76c8ea,0xb9ebf5,0xeaf7d9][i],val*.93)
  let e=blendColor(blendColor(v,duskS[i],tw),cSky[i],cloudy)
  return blendColor(e,nSky[i],night**1.27)
 })
 let warm=tw*(1-.75*cloudy)
 let av=V(...am.ambient).lerp(V(...noon.ambient),val).lerp(V(...sunset.ambient),warm)
 let dv=V(...am.direct).lerp(V(...noon.direct),val).lerp(V(...sunset.direct),warm)
 dv.multiplyScalar(1-.72*cloudy);av.lerp(V(.809,.862,.921),cloudy)
 av.lerp(V(...nt.ambient),night);dv.lerp(V(...nt.direct),night)
 if(skyType===2){av.multiply(V(.89,.93,.956));dv.multiplyScalar(.96)}
 if(skyType===4){av.multiply(V(1.012,1.014,.99))}
 if(season===0)av.multiply(V(1.025,1.,1.013))
 let cloud=blendColor(0xfffef2,0xffdfc3,tw)
 cloud=blendColor(cloud,skyType===2?0xbbd2e4:0xf2f5f6,cloudy)
 cloud=blendColor(cloud,0x93abcf,night)
 let f=fade(dy,.115,-.216)
 skyData={v,av,dv,night,lights:f,tw,cloudy,c:skyC,cloud,dy,day,hr}
 return skyData
}
function climateChange(forceShadow=true){
 tod=timeIndex();rain=skyType===2;climate()
 // 落叶和树形随季节变化，只有正在飘雪时才覆盖地面、树冠和屋顶。
 snowDepth=skyType===3?min(1,.65+.5*wxPower):0
 if(current)relight(forceShadow)
 dirty=true;climateDirty=true
 if(typeof syncControls==='function')syncControls()
}
function setMoment(i){
 autoTime=false;synced=false;minutes=slot(i);climateChange()
}
function setMinute(n){
 autoTime=false;synced=false;minutes=clamp(n,0,1439);climateChange()
}
function setSeason(i){
 let was=season,preset=!autoTime&&!synced&&abs(minutes-slot(2))<1.5
 season=i;synced=false
 if(autoWx&&was!==season)startWeatherCycle()
 if(preset)minutes=slot(2)
 climateChange()
}
function setWeather(i){skyType=i;autoWx=false;climateChange(false)}
// 苏州冬季以晴、阴和雨雾为主。模拟循环中偶尔下一场雪。
const usualWeather=[0,1,2,4,0,1],winterWeather=[0,1,2,4,0,1,0,1,4,1,2,1,0,1,3,1,0,4]
function weatherCycle(){return season===3?winterWeather:usualWeather}
function startWeatherCycle(){
 const seq=weatherCycle()
 wxAt=0;wxIndex=seq.indexOf(skyType)
 if(wxIndex<0){wxIndex=0;skyType=seq[0]}
}
function flowTime(dt){
 let change=false
 if(synced&&Date.now()-lastUTC>5000){let before=minutes;systemTime();change=floor(before)!==floor(minutes)}
 if(autoTime){
   let before=minutes
   minutes=(minutes+dt*1440/secondsPerDay)%1440
   if(floor(minutes)!==floor(before)||performance.now()>cycleNext){change=true;cycleNext=performance.now()+130}
 }
 if(autoWx){
  wxAt+=dt
  if(wxAt>=24){
   wxAt=0
   let seq=weatherCycle()
   wxIndex=(wxIndex+1)%seq.length;skyType=seq[wxIndex];change=true
  }
 }
 if(change)climateChange()
}
const cssAlpha=(c,a)=>'rgba('+(c>>16)+','+(c>>8&255)+','+(c&255)+','+a+')'
const clouds=[
 [-.052,.281,1.08,1.7],[.134,.171,.86,1.2],[.603,.097,.8,1.1],[.92,.303,1.01,1.43],[.016,.824,1.29,.82],[.792,.826,.77,1.14],[.931,.685,.63,1.51],[.19,.655,.46,.7],[.52,.863,.49,.53]
]
function paintSky(t,ctx=sky.getContext('2d')){
 if(walkState){walkSky(ctx,t);return}
 let h=D,w=W,g=ctx,m=skyData||climate(),a=min(1.38,max(.64,min(w/1320,h/815))),nt=m.night
 let bg=g.createLinearGradient(w*.09,0,w*.77,h)
 bg.addColorStop(0,hx(m.c[0]));bg.addColorStop(.655,hx(m.c[1]));bg.addColorStop(1,hx(m.c[2]))
 g.fillStyle=bg;g.fillRect(0,0,w,h)
 function glow(x,y,r,col,k){
   let b=g.createRadialGradient(x,y,0,x,y,r)
   b.addColorStop(0,cssAlpha(col,k));b.addColorStop(1,cssAlpha(col,0))
   g.fillStyle=b;g.fillRect(x-r,y-r,2*r,2*r)
 }
 if(m.tw>.3)glow(w*(m.hr>12?.179:.783),h*.416,w*.53,0xffdb98,m.tw*.47)
 if(nt>.04){
  let oldSeed=seed;seed=84319
  for(let j=0;j<w*h/6000;j++){
   let x=~~(ran()*w),y=~~(ran()*h),l=ran(),b=l>.793?2:1
   g.fillStyle=cssAlpha(0xfff2c8,nt*(.52+.38*cos(t*1.8+j*3))*(1-.87*m.cloudy))
   g.fillRect(x,y,b,b)
   if(l>.953){g.fillRect(x-2,y,6,1);g.fillRect(x,y-3,1,7)}
  }
  seed=oldSeed
 }
 if((nt>.54||m.tw>.495)&&m.cloudy<.67){
   let x=round(w*(m.hr<12&&nt<.54?.805:.163)),y=round(h*(nt>.54?.324:.468))
   let r=round((nt>.54?25:36)*a*(tiny()?.68:1)),b=max(2,round(r/7))
   let k=(1-m.cloudy)*(nt>.54?fade(nt,.54,.98):fade(m.tw,.495,.86))
   glow(x,y,r*4.7,nt>.54?0xfff8d9:0xffd587,k*.35)
   g.fillStyle=cssAlpha(nt>.54?0xfff7c5:0xffe6a2,k)
   for(let j=-7;j<=7;j++){
    let v=round(sqrt(53-j*j)),l=nt>.54?round(sqrt(max(0,40-(j+2)**2))):0
    let right=l?min(v,4-l):v
    if(right>-v)g.fillRect(x-v*b,y+j*b,(right+v)*b,b+.03)
   }
 }
 function cloud(x,y,size,j,k){
  let s=max(3,round(size*8*a)),f=(x,y,w,h,col,o)=>{g.fillStyle=cssAlpha(col,k*o);g.fillRect(x*s,y*s,w*s,h*s)}
  g.save();g.translate(floor(x),floor(y))
  if(j%2)g.scale(-1,1)
  let c=m.cloud
  f(0,0,25,1,c,.71);f(3,-1,19,1,c,.73);f(5,-2,15,1,c,.76);f(6,-3,10,1,c,.78)
  f(7,-4,6,1,c,.79);f(9,-5,3,1,c,.81)
  if(j%3===0){f(16,-3,3,1,c,.7);f(2,-2,4,1,c,.76)}
  f(2,1,21,1,c,.51);f(8,2,11,1,c,.25)
  g.restore()
 }
 let opacity=(nt>.7?.31:.775)*(tiny()?.66:1)
 for(let i=0;i<clouds.length;i++){
  let [u,v,s,r]=clouds[i],delta=t*r*(rain?4.1:1.65)
  let x=((w*u+delta+360)%(w+445))-360
  cloud(x,h*v,s,i,opacity*(i>=7?.46:1))
 }
 if(m.cloudy>.12)for(let i=0;i<10;i++){
  let x=((w*(.155+i*.15)+t*(rain?6.7:2.9)+330)%(w+464))-330
  cloud(x,((i*.271+.253)%1)*h,.81+cos(i)*.41,i,m.cloudy*.44)
 }
 if(nt<.61&&skyType!==2&&skyType!==3){
  let groups=[[.207,.251,1],[.755,.198,.8],[.86,.747,.96],[.094,.603,.6]]
  g.fillStyle=cssAlpha(0x284e51,(1-nt)*.48)
  groups.forEach(([sx,sy,f],j)=>{
   let b=max(1,round(a*2*f))
   for(let i=0;i<3;i++){
    let x=round((sx*w+t*(j%2?6:8)+i*32*a)%(w+100)-20),y=round(sy*h+(i===0?7:i===1?-11:0)*a+sin(t*.61+i)*4),wing=sin(t*2.93+i*2.64)>-.68?1:-1
    g.fillRect(x,y,2*b,b)
    for(let n of [-1,1])for(let q=0;q<2;q++)g.fillRect(x+(n<0?(-q-1)*2:2+q*2)*b,y-(q+1)*wing*b,b*2,b)
   }
  })
 }
}
let motes=[]
function particles(g,t){
 // 漫游相机上方有实体顶板时，避开室内的雨雪、树叶和雾。跳过树冠和零散细杆。
 let opening
 if(walkState&&current.walkCells){
  const {x,y,z}=walkCam.position,cells=current.walkCells.get(walkKey(x,z))
  if(cells)for(let o of cells){
   if(o.base<=y+.024||o.w<.29||o.d<.29||o.w*o.d<.761)continue
   if(o.kind!==0&&o.kind!==5&&o.kind!==6&&o.kind!==10&&o.kind!==12&&o.kind!==13&&o.kind!==49&&o.kind!==63)continue
   if(!inTile(o,x,z,.028))continue
   opening=current.outdoorView?.(walkCam)
   if(!opening||skyType===4)return
   break
  }
 }
 let save=seed
 if(!motes.length){
  seed=7123
  for(let i=0;i<1340;i++)motes.push([ran(),ran(),ran(),ran(),ran(),ran()])
  seed=save
 }
 const rain=skyType===2,snow=skyType===3,fog=skyType===4
 const night=skyData.night,volume=wxPower*1.16,small=tiny()
 let density=min(1.62,W*D/1200000)
 let count=rain?(220+530*volume)*density:snow?(136+290*volume)*density:fog?7:season===1?24*density:season===3?0:26*density
 g.save()
 if(fog){
  for(let j=0;j<count;j++){
   let [a,b,v,r]=motes[j],x=(a*W+v*t*12+W*.66)%(W*1.83)-W*.5,y=(.05+b*.96)*D
   let c=g.createLinearGradient(0,y-D*.14,0,y+D*.108)
   for(let n of [0,.66,1])c.addColorStop(n,cssAlpha(skyData.c[1],n===.66?.109*volume:0))
   g.fillStyle=c;g.fillRect(x-W*.32,y-D*.16,W*1.07,D*.276)
  }
 }else for(let i=0;i<count;i++){
  let [a,b,v,r,u,l]=motes[i],rate=(v+.27),frac=(b+t*rate*(rain?.83:snow?.067:.042))%1
  let y=round(frac*(D+38)-18),x=round((((a*(W+80)+t*(rain?-122*rate:-21*rate)+sin(t*1.64+u*99)*(rain?.71:16))%(W+80))+(W+80))%(W+80)-40)
  if(opening&&!opening(x,y))continue
  let fadeIn=clamp(min(frac*5,(1-frac)*6),0,1),size=1+round((r+.04)*(small?2:3))
  if(rain){
   let k=(.18+u*.32)*(.52+.78*volume),h=ceil(1.62+v*4)
   g.fillStyle=cssAlpha(0xd7f4ff,k)
   for(let j=0;j<3;j++)g.fillRect(x-j,y+j*h,1+(v>.95),h)
  }else if(snow){
   g.fillStyle=cssAlpha(0xffffff,(.54+u*.45)*fadeIn)
   g.fillRect(x,y,size,size)
   if(r>.84){g.fillRect(x+1,y-2,2,size+4);g.fillRect(x-2,y+1,size+4,2)}
  }else if(season===0||season===2){
   g.fillStyle=cssAlpha(season===0?u>.44?0xffabc1:0xfff8ee:u>.45?0xf8b32d:0xeb7934,fadeIn*(.49+.39*l)*(.97-.71*night))
   g.fillRect(x,y,size+1,2);g.fillRect(x+ceil(sin(t*3+v*4)*2),y+2,size,size*.71)
  }else if(night>.19&&season===1){
   let light=.55+.39*cos(3*t+l*39)
   y=round((.41+.56*b)*D+cos(t+l*7)*17)
   g.fillStyle=cssAlpha(0xfff8a0,light*night);g.fillRect(x,y,size,size)
   g.fillStyle=cssAlpha(0xffe566,light*.31*night);g.fillRect(x-2,y-2,size+4,size+4)
  }
 }
 g.restore()
}
