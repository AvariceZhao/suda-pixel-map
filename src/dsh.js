function lotusLibrary(){
 cover(0,0,73,72)
 disc(0,0,0,43,1.6,0xe9d7b9,6,30);disc(0,0,1.6,38,1.55,0xffebcc,6,30)
 for(let i=0;i<10;i++){
  let r=[23,25,26,27,28,28.5,29,29,28.5,28][i],y=3+i*4.04
  ring(0,0,y,r-3,7,3.75,i%2?0x327387:0x347c8a,3,32)
  ring(0,0,y+3.68,r-3,7.5,.42,0x275767,6,32)
 }
 // Separated vertical sails on either side of the glass spines
 for(let s of duo)for(let j=0;j<5;j++){
  let a=s*(.52+j*.523)
  for(let i=0;i<9;i++){
   let y=i*4.47+3.22,r=[25,28.5,31,33,34,34.8,35.2,35,34.55][i]
   let len=r*.46
   at(sin(a)*r,cos(a)*r,a,()=>{
    B(0,-.23,y,len,4.42,4.23,i%3?0xe7e2cd:0xfff5e0,6)
    B(0,1.98,y+.45,len-.69,.35,2.63,pick([0x8caeb6,0x8eb6c6,0x93b3bb]),3,ran())
    B(0,2.25,y+1.63,len,.29,.41,0xd5e3dd)
    for(let k of [-2,-1,0,1,2])B(k*len*.173,2.35,y,.43,.57,4.4,0xfff6e2,6)
    for(let k of duo)B(k*len*.493,1.91,y,.75,1.51,4.83,0xfef8de,6)
    if(i===8)B(0,-3.61,y+4.13,len,12.49,.95,0xf1efe6,5)
   })
  }
 }
 ring(0,0,42.9,21.56,10.9,.89,0xb4c7c4,5,32)
 ring(0,0,43.7,19,1.74,1.66,ivory,6)
 for(let i=0;i<8;i++)ring(0,0,36.3+i*.85,4.6+i*1.77,2.13,1.53,i%2?0xd4bc9d:0xe2d4b9,5,32)
 disc(0,0,34,9.21,2.84,0x85a2a7,5)
 for(let j of duo){
  at(0,j*29,j<0?PI:0,()=>entry(13,6,ivory,glaze))
  flights(0,j*38,19,3,j>0?0:PI,8)
 }
}
function artHall(){
 for(let [x,z,r,h] of [[0,0,29,27],[-41,-9,16,14]]){
  cover(x,z,r*1.95,r*1.91)
  for(let i=0;i<3;i++){
   let hr=h/3,y=i*hr,v=r-i*.92
   ring(x,z,y,v*.68,v*.54,hr,i===2?0x4d5a65:0x294d5a,3,22)
   ring(x,z,y+hr-.7,v*.88,v*.28,i===2?1.05:2.21,0xfdf9ea,6,24)
   if(i===2){disc(x,z,y+hr+.34,v*.875,.83,0x687585,5,19);ring(x,z,y+hr+.92,v*.51,3,2.47,0x4b5969,6,22)}
   else for(let j=0;j<24;j++){let a=j/24*TAU;B(x+sin(a)*v*.956,z+cos(a)*v*.956,y+.69,1,.67,hr-1.55,glaze,3,ran(),a)}
  }
 }
 B(-27,0,4.1,25.4,11.73,1.46,cream,5)
}
function drumTower(x,z,c=slate,h=40){
 at(x,z,0,()=>{
  B(0,0,0,13,10,h,c);cover(0,0,13,10)
  for(let i=0;i<6;i++)B(0,0,(h-10)*i/6,13.54,10.36,.47,tint(c,1.51))
  edges(13,10,l=>{handClock(0,.21,h-6.09,3.24,0x8b5f39,0xffda75)})
  B(0,0,h,13.88,11,.93,0x344952)
  for(let s of duo)for(let k of duo)B(s*5.68,k*4.42,h,1.03,1.38,4.32,c)
  B(0,0,h+4,14.1,11.51,.91,c,5);B(0,0,h+4.91,11,9,.5,0xb4ced2,5)
 })
}
function dshGym(){
 cover(0,0,64,92)
 B(0,0,0,66,92,4.2,0x9f472f);B(0,0,4.19,69,94,1.25,cream,6)
 B(0,0,5.21,57,79,6.8,0x314e5a,3,.21)
 for(let s of duo){
  for(let i=-3;i<=3;i++)B(i*8,41*s,5.22,1.06,2,8.11,0xc3bba7)
  flights(0,47*s,25,5.46,s<0?PI:0,11)
 }
 for(let i=-13;i<=13;i++){
  let x=i*2.4,t=max(0,abs(i)-7),d=89.3-2*t*t*.456
  B(x,0,11.42+t*.45,2.43,d,15.91-t*.45,i%2?0xd5dcd8:0xeaf1f0,6)
  B(x,0,27.31,2.43,d-4.52,.96,0xabbcc4,5)
  for(let s of duo){B(x,d/2*s,13.7+t*.28,2.14,.67,6.23,0x8da0a5,3,ran());B(x,d/2*s,20.3+t*.28,1.64,.64,4,t%2?0xbacbd4:0xf1eee9,6)}
 }
 for(let s of duo)for(let j=-12;j<=12;j++){
  B(s*32.48,j*2.84,14,1.16,2.23,11.16,j%2===0?0xc2cdd1:0xf4f6f5,6)
  B(s*33.01,j*2.84,14.73,.72,1.54,5.49,0x7c9aa4,3,ran())
 }
}
function dsh(){
 begin(1,{cx:0,cz:0,radius:560,texSize:820,area:'一期',scale:1.72})
 island([[-393,-306],[-17,-334],[338,-334],[374,-276],[382,-73],[392,10],[394,261],[323,292],[162,300],[-141,337],[-324,358],[-353,328],[-386,118]])
 // Wenjing Road divides the two phases
 let main=x=>42-.179*x
 let strip=(x,u,delta=0,w=8,type=1)=>road([[x,main(x)+delta],[u,main(u)+delta]],w,type)
 let rowed=(x,u,del,h=11)=>row(x,main(x)+del,u,main(u)+del,9.8,h,[.16,.39,.53,.71,.89],{strict:true})
 river([[160,-222],[162,-172],[165,-114],[166,-55]],15,true)
 pond(168,-141,44,139,19)
 pond(-242,-107,55,73,26)
 yard(0,-271,136,65);yard(0,-200,103,88);yard(0,-18,139,71)
 yard(195,92,86,121);yard(-162,164,77,65)
 yard(0,-319,94,30)
 rect(0,-107,90,99,'#90bd52')
 for(let j=0;j<8;j++)rect(0,-148+12*j,88,6,'#a4ca62')
 strip(-381,388,0,17,2);strip(-348,-65,-20,6,0);strip(41,345,-21,6.42);strip(-323,360,20,7.5)
 // north
 hor(-307,-365,343,10.7,1)
 ver(-363,-307,main(-363),9.4,1);ver(348,-307,main(348),9.2,1)
 for(let x of [-293,-212,-159,-60,60,139,204,280])ver(x,-307,main(x),x===60||x===-60?9:6.41,1)
 ver(0,-329,-241,9);hor(-245,-362,346,7.6,1);hor(-154,-363,139,8.39,1)
 hor(-227,141,348,5);hor(-164,204,348,6.32);hor(-97,203,348,7.16,1)
 hor(-54,-364,-61,5.44);hor(-73,61,139,5.87)
 ver(-44,-150,-54,4.42);ver(44,-150,-54,4.42)
 hor(-112,-60,60,3.8);hor(-55,-60,61,5.1)
 // southern precinct
 for(let x of [-323,-218,-117,-5,119,238,310,362])ver(x,main(x),x<-115?308:x<119?280:252,x===-117||x===119?9.4:6.8,1)
 road([[-323,308],[-117,308],[-5,282],[119,261],[362,252]],7.9,1)
 road([[-323,226],[-117,220],[-5,209],[119,198],[237,186],[361,180]],7.2,1)
 hor(145,-322,-217,4);hor(155,-117,118,5.67);hor(149,119,365,6)
 hor(81,239,364,6.2)
 paved()
 for(let x of [-215,-60,60,205,310])cross(x,main(x),15,.174,10)
 cross(0,-307,9)
 dshOne();dshTwo()
 rowed(-352,343,-10);rowed(-326,359,10)
 row(-360,-316,346,-316,9,12,[.21,.24,.35,.65,.72,.85])
 row(-371,-298,-371,78,9,13,[.15,.25,.44,.72,.98])
 row(359,-286,359,-21,9.6,13)
 lampRow(-352,114,362,-15,33);lampRow(-353,-299,333,-299,42)
}
function dshOne(){
 let S=(id,n,x,z,h,c,desc,opt={})=>spot(id,n,x,z,h,c,desc,{zone:'独墅湖 · 一期',...opt})
 S('bing','炳麟图书馆',0,-200,46,'教学','十片浅色外壳沿圆形书库展开。转到上方，从环形屋面向下可以看见层层收拢的天井。',{rank:0,size:158,elev:.47,angle:.36,alias:'水晶莲花 炳麟馆 莲花图书馆',entry:[0,-245]})
 stamp('bing',0,-200,0,lotusLibrary)
 S('dGate','一期北门',0,-315,7,'校门','仁爱路一侧是一期主入口。往南沿中轴穿过东吴门，就能望见炳麟图书馆。',{rank:0,angle:2.94,size:155,alias:'仁爱路199号 北大门',entry:[0,-320]})
 own('dGate',()=>campusGate(0,-325,PI,74))
 S('dArch','东吴门',0,-272,20,'校门','从北门走向图书馆，三道拱洞将图书馆和两旁的树框在一起。',{rank:2,angle:2.89,elev:.31,size:96,entry:[0,-272]})
 stamp('dArch',0,-272,PI,()=>oldGate(23))
 S('enling','恩玲艺术中心',1,-12,34,'生活','黑白相间的圆形建筑坐落在中轴线南端，一大一小两个圆厅隔草坪与图书馆相望。',{short:'恩玲艺术中心',rank:0,angle:-.58,elev:.57,size:155,alias:'恩玲学生活动中心 大剧场',entry:[0,-55]})
 stamp('enling',4,-14,0,artHall)
 S('dGreen','中心草坪',0,-105,3,'风景','两行树把草坪夹在中间。往北看是炳麟图书馆，另一头是恩玲艺术中心。',{rank:4,angle:-.12,size:178,entry:[0,-112]})
 boxHot('dGreen',0,-105,76,90,.61)
 S('med','医学楼群',99,-229,30,'教学','医学楼群在炳麟图书馆东侧。楼翼之间的连廊把各个院落串起来。',{rank:1,size:172,angle:-.85,alias:'医学部 苏州医学院',entry:[61,-192]})
 own('med',()=>{
  for(let z of [-287,-261,-228,-198,-169])lot(99,z,58,14,5,'white',0,{band:true,edge:1,pier:true})
  for(let z of [-273,-199])lot(117,z,z===-273?17:53,11,4,'aqua',H,{band:true,edge:1})
  lot(120,-218,16,21,8,'white',0,{horizontal:true,band:true})
 })
 S('public','公教楼',101,-111,29,'教学','301 至 303 号公教楼靠近草坪和水公园。从南侧的钟塔可以辨认这组教学楼。',{rank:1,angle:-.72,size:137,alias:'公共教学楼 301 302 303',entry:[60,-109]})
 own('public',()=>{for(let z of [-136,-111,-89])lot(99,z,58,13,5,'white',0,{band:true,pier:true});lot(121,-116,49,11,4,'aqua',H,{band:true})})
 S('dClock','钟塔',80,-62,48,'风景','立在公共教学区一角，深灰塔身上的金色钟面朝向草坪。',{rank:3,angle:-1.02,size:99,entry:[60,-60]})
 own('dClock',()=>drumTower(80,-58,0x596175,39))
 S('water','水公园',168,-133,4,'风景','一期教学区和生活区之间的狭长水面。树木沿岸排列，水里可以看到荷叶。',{rank:3,angle:.35,size:171,entry:[204,-127]})
 boxHot('water',168,-140,44,131,1.21)
 lotus(167,-111,32,70);lotus(170,-181,31,35,22)
 S('dFood','学生食堂',241,-129,20,'生活','从教学区向东，穿过水公园一侧的道路便来到一期学生生活区。',{rank:2,size:119,angle:.411,entry:[242,-97],alias:'一期食堂'})
 own('dFood',()=>{lot(244,-127,50,34,4,'white',0,{band:true,edge:1});drumTower(215,-124,0xb6623e,28)})
 S('dDorm','一期学生宿舍',282,-220,24,'生活','宿舍分布在食堂周围，西边是球场和水公园。',{rank:4,size:166,entry:[280,-205],alias:'一期学生公寓'})
 own('dDorm',()=>{
  for(let x of [243,315])for(let z of [-285,-251,-209,-182,-76,-50])lot(x,z,43,14,5,'white',.05,{edge:1,r:2.19,roof:0x7e817b,band:true})
  for(let z of [-145,-117])lot(314,z,43,15,6,'buff',0,{edge:1,band:true})
 })
 for(let x of [159,183])for(let z of [-280,-249])court(x,z,18,28,z===-249)
 S('material','材料大楼',-327,-234,29,'教学','校区西北侧的教学科研楼，沿路向东可以走到生化楼。',{rank:2,size:151,entry:[-293,-237],alias:'材料与化学化工学部'})
 own('material',()=>{
  for(let z of [-290,-263,-224,-197,-170])lot(-326,z,41,13,5,'buff',0,{horizontal:true,edge:1})
  for(let z of [-276,-198])lot(-350,z,z===-276?34:63,10,5,'rose',H,{tall:true})
 })
 S('bio','生化楼',-113,-228,26,'教学','成排的楼翼连在主楼上。向东穿过中轴绿地就是图书馆。',{rank:3,size:160,entry:[-60,-225],alias:'生物 化学'})
 own('bio',()=>{
  for(let z of [-290,-263,-222,-192,-169])lot(-111,z,67,14,5,'white',0,{edge:2,band:true,horizontal:true})
  for(let z of [-276,-198])lot(-79,z,z===-276?32:60,13,6,'buff',-H,{pier:true})
 })
 S('art','艺术学院',-106,3,25,'教学','沿文景路一侧，错落的教学楼和小院组成了艺术学院。',{rank:2,size:132,angle:.71,entry:[-61,0]})
 own('art',()=>{quad(-110,0,56,58,4,'white',.21,{wing:12});lot(-80,6,40,12,6,'aqua',-.78,{band:true,edge:1})})
 S('publicAff','政治与公共管理学院',-111,-100,24,'教学','位于艺术学院以北，隔着中轴草坪可以看到公教楼群。',{rank:4,short:'公共管理学院',size:132,entry:[-110,-54]})
 own('publicAff',()=>quad(-109,-104,69,62,5,'ivory',0,{wing:16,u:true,horizontal:true,edge:1}))
 S('piano','琴房',-182,23,9,'生活','小小的白色琴房散落在绿地上，顺着弯曲的小径排开。',{rank:3,size:110,angle:-.35,alias:'音乐 小白屋',entry:[-159,19]})
 own('piano',()=>{
  for(let i=0;i<5;i++)for(let s of duo){let a=s*.81+i*.41;villa(-185+sin(a)*12,1+i*10.2,7.4,6.2,a*.46,'tile',slate,1)}
 })
 S('dSouth','一期南门',60,30,6,'校门','文景路旁的入口，对面是独墅湖二期。',{rank:3,size:125,entry:[60,31]})
 own('dSouth',()=>campusGate(60,21,.177,27))
 for(let s of duo){
  row(s*39,-148,s*39,-62,7.46,13,[.82,.91,.942,.966]);row(s*50,-292,s*50,-251,7.5,12,[.62,.4,.86])
  row(s*51,-151,s*51,-57,8.81,12,[.21,.41,.53,.72])
  for(let z of [-148,-123,-99,-75]){bench(s*41,z,-s*H);lamp(s*45,z)}
  flowers(s*26,-284,20,3.2,22);flowers(s*26,-260,20,3,22)
  for(let z of [-310,-293,-276,-259,-241,-224,-207,-190,-173])lamp(s*54,z)
 }
 lot(-183,-201,28,47,4,'aqua',0,{band:true});quad(-248,-266,61,52,5,'aqua',0,{u:true,tall:true})
 for(let z of [-227,-187])lot(-246,z,51,14,4,'buff',.14,{edge:1})
 quad(-309,44,63,65,4,'cream',H,{u:true})
 for(let x of [-343,-321])court(x,-86,17,31,true)
 for(let j=0;j<3;j++)lot(107,-50+j*17,37,11,4,'white',0,{edge:1})
 row(199,-213,198,-59,10,12,[.12,.24,.56,.66]);row(147,-207,147,-72,10,13,[.14,.28,.77])
 forest(-349,-291,-67,-60,203,8,15);forest(-356,-130,-227,60,168,8,15)
 forest(-198,-126,-163,-18,42,8,16);forest(70,-297,339,-47,238,6,13)
 forest(-64,-299,57,-250,36,6,9)
}
function dshTwo(){
 let S=(id,n,x,z,h,c,desc,opt={})=>spot(id,n,x,z,h,c,desc,{zone:'独墅湖 · 二期',...opt})
 S('dGate2','二期北门',-117,84,7,'校门','隔着文景路与一期相望。由此向南进入二期的教学区。',{rank:2,angle:PI+.12,size:123,entry:[-117,84]})
 own('dGate2',()=>campusGate(-117,84,PI+.177,33))
 S('liberal','文综楼',-269,194,25,'教学','二期西侧的文科综合楼组团，靠近传媒学院和文学院。',{rank:1,angle:-.71,size:143,entry:[-268,226],alias:'文科综合楼 1001 1002 1003 1004'})
 own('liberal',()=>{for(let z of [164,184,204])lot(-271,z,68,12,5,'rose',.051,{band:true,edge:1});lot(-303,184,47,12,5,'red',H,{band:true})})
 S('literature','文学院',-172,151,21,'教学','院落朝向绿地，从二期北门往西南走就能找到。',{rank:3,size:113,entry:[-117,145]})
 own('literature',()=>quad(-166,150,59,43,4,'red',.13,{wing:11,edge:1,r:3.41,roof:0x79524c}))
 S('media','传媒学院',-176,198,23,'教学','在二期文科楼群内，西侧是文综楼，东面可以去药学院。',{rank:4,size:94,entry:[-177,221]})
 own('media',()=>lot(-173,196,59,19,5,'cream',-.038,{edge:1,tall:true}))
 S('pharm','药学院',-65,111,21,'教学','在二期北面，邻近文景路，院内围出一片绿色的草地。',{rank:2,size:133,angle:-.34,entry:[-65,155]})
 own('pharm',()=>quad(-63,114,75,46,4,'red',0,{u:true,wing:13,r:4,roof:0x745450,edge:1,tall:true}))
 S('goldschool','金螳螂建筑与城市环境学院',54,97,22,'教学','二期教学区里，靠近文体中心的一组院落。',{rank:2,short:'金螳螂学院',size:145,angle:-.74,entry:[119,114],alias:'建筑学院'})
 own('goldschool',()=>{quad(55,102,68,48,4,'white',.042,{wing:11,u:true,edge:1,tall:true});lot(54,68,64,11,4,'brown',.063,{edge:1})})
 S('arena','文体中心',184,86,32,'运动','浅色的圆角长方形外壳架在红色基座上，面前是一段宽广的室外台阶。',{rank:0,size:174,angle:.641,elev:.586,alias:'二期体育馆 体育中心',entry:[183,149]})
 stamp('arena',184,86,0,dshGym)
 S('sports','公共体育馆',271,48,17,'运动','二期体育区在学生宿舍附近，室内球馆和室外网球场相邻。',{rank:3,size:117,angle:.57,entry:[271,81]})
 own('sports',()=>lot(272,48,48,41,3,'red',0,{F:5.5,edge:1,band:true,tall:true,roof:0x8496a2}))
 for(let x of [252,271,292])for(let z of [99,131])court(x,z,16,28,z===131)
 S('dCanteen','五六食堂',333,110,22,'生活','在二期东侧的学生生活区里，球场和宿舍楼之间。',{rank:3,size:106,entry:[310,108],alias:'二期食堂'})
 own('dCanteen',()=>lot(336,110,31,36,4,'rose',0,{edge:1,band:true}))
 S('seven','七八食堂',176,168,16,'生活','在文体中心的南面，向南走就能进入学生公寓区。',{rank:3,size:115,entry:[176,149]})
 own('seven',()=>{lot(174,168,66,24,3,'white',.05,{r:3.96,roof:0xc15a4c,band:true})})
 S('southDorm','二期学生公寓',258,218,26,'生活','南面几排宿舍沿着校园道路展开，向北可到食堂和体育场馆。',{rank:2,size:175,entry:[238,220],alias:'学生宿舍'})
 own('southDorm',()=>{
  for(let x of [171,268,335])for(let z of [205,232])lot(x,z,x===171?73:x===268?50:37,14,5,'white',.032,{edge:2,band:true,horizontal:true})
  for(let z of [13,38,62])lot(335,z,39,15,5,'white',.044,{edge:2,band:true,horizontal:true})
 })
 S('dEast','二期东门',363,149,6,'校门','从生活区东侧进入二期，向西经过球场、文体中心。',{rank:3,size:116,angle:1.23,entry:[362,149]})
 own('dEast',()=>campusGate(365,149,H,28))
 for(let x of [-298,-237,-163])lot(x,267,38,42,7,'white',0,{edge:1,horizontal:true,band:true})
 for(let z of [174,196])lot(58,z-3,72,10,4,'brown',.072,{band:true})
 for(let x of [-91,-28])for(let z of [173,197])lot(x,z,x<-40?41:26,10,4,'cream',.048,{edge:1})
 for(let x of [-201,-130])court(x,268,16,28,true)
 rect(57,232,92,41,'#9ac55d',.08,5)
 for(let i=-1;i<=1;i++)hedge(32,229+9*i,86,226+9*i,2,2)
 row(-333,334,180,288,10.1,11,[.34,.23,.63,.78,.14]);forest(-354,133,-334,302,75,7,13);forest(72,69,115,186,48,6,12);row(-332,131,-332,306,9.4,13);row(-329,319,353,264,10,13,[.07,.23,.41,.48,.669,.81])
 row(-299,234,-112,226,9,11);row(373,8,373,247,10,11)
 row(-110,88,-110,294,8.9,12,[.137,.266,.41,.53,.68,.941])
 row(110,56,110,251,8.76,13,[.11,.24,.33,.45,.71,.81])
 row(229,32,229,239,9.7,11,[.21,.35,.64,.86])
 row(103,209,-109,221,9,12,[.17,.58,.73,.96])
 forest(-319,135,-126,299,150,8,14);forest(-104,226,70,266,76,6,11)
 forest(-90,80,108,154,75,7,14);forest(128,38,357,245,114,6,12)
 lampRow(-305,300,330,245,27)
}
