// wujiang
// 东区体育馆和食堂都用多片悬挑金属檐，檐口内退处有浅色吊顶。
function wuMetalBand(x,z,y,w,d,h,n=5,top=false){
 const gap=h/(n-.49)
 B(x,z,y+.045,w-.82,d-.82,h-.071,0x181d24)
 B(x,z,y-.034,w-.312,d-.312,.118,0xb0a596,stone)
 for(let i=0;i<n;i++){
  const edge=i===n-1
  B(x,z,y+i*gap,w,d,gap*.51,edge?0x424851:i%2?0x303641:0x262d36,edge&&top?cornice:wall)
  if(!edge)B(x,z,y+(i+.305)*gap,w+.029,d+.028,gap*.166,0x748698)
 }
}
function wuGlassHall(x,z,y,w,d,h,light,shade=0x294655){
 B(x,z,y,w-.24,d-.24,h,0x232b32)
 for(let s of duo){
  B(x,z+s*(d-.14)/2,y,w,.169,h,shade,curtain,light)
  B(x+s*(w-.14)/2,z,y,.169,d-.22,h,shade,curtain,light+.039)
  if(h<2.61)continue
  B(x,z+s*d/2,y+h-.879,w,.143,.102,0x252e36)
  B(x+s*w/2,z,y+h-.879,.146,d,.102,0x252e36)
  for(let t of duo)B(x+s*w/2,z+t*d/2,y,.232,.221,h,0x1f282f)
  const cols=round(w/4.613),rows=round(d/4.613)
  for(let i=1;i<cols;i++)B(x+w*(i/cols-.5),z+s*d/2,y,.114,.166,h,0x222a32)
  for(let i=1;i<rows;i++)B(x+s*w/2,z+d*(i/rows-.5),y,.161,.112,h,0x242c35)
 }
}
function wuTerraceRail(x,z,y,w,a=0){
 at(x,z,a,()=>{
  B(0,0,y,w,.146,.096,0x313941)
  B(0,0,y+.092,w,.064,.972,0x6990a4,curtain,.074)
  B(0,0,y+1.044,w,.125,.083,0x424c54)
  const n=round(w/2.781)
  for(let i=0;i<=n;i++){
   const x=(w-.124)*(i/n-.5)
   B(x,0,y+.061,.067,.125,1.016,0x727c83)
   B(x,0,y+.601,.103,.155,.084,0xbcc5ca)
  }
 })
}
function wuBoxBench(x,z,y,w,col,angle=0){
 at(x,z,angle,()=>{
  B(0,0,y+.367,w,.611,.121,col)
  for(let s of duo)B((w*.5-.063)*s,0,y,.128,.61,.376,col)
  B(0,0,y+.342,w-.238,.446,.067,0x5f4334)
 })
}
// 朝南的蓝板一低一高，两端和背面都能看到银色支架。
function wuBoardRow(x,z,y,w,n){
 const step=w/n,run=1.708,rise=.521,len=hypot(run,rise),incline=atan2(rise,run)
 for(let i=0;i<n;i++){
  const u=x+(i+.5-n/2)*step
  B(u,z,y+.478,len,step-.039,.096,0x405f78,solarCollector,incline,H)
  if(i%2===1&&i!==n-1)continue
  B(u,z-.67,y,.093,.133,.731,0x828b90)
  B(u,z+.673,y,.093,.134,.335,0x8b9295)
 }
 B(x,z,y+.365,w,.121,.142,0x707a80)
 B(x,z-.667,y+.641,w,.121,.092,0xa5afb4)
 B(x,z+.657,y+.239,w,.126,.098,0xa5afb4)
}

// 体育馆东侧门前是暖灰广场，南沿有双排铺装线和支撑小树的方池。
// 食堂门前曲径按卫星位置和迎新手绘图。树荫下非机动车位与横穿铺装为示意。
function wuGymCourts(){
 const before=seed
 function pavement(x,z,w,d,pink=false){
  rect(x,z,w,d,pink?'#d7bcb2':'#cdcac3',0,.183)
  for(let i=1;i<w/2.427;i++)rect(x-w*.5+2.427*i,z,.052,d,pink?'#c5a99d':'#bbb7b2')
  for(let j=1;j<d/2.409;j++)rect(x,z-d*.5+2.409*j,w,.047,pink?'#c9aa9b':'#b8b5ac')
 }
 // 体育馆的新植行道树比河堤一带细。南侧用浅色斜撑，北侧包蓝色护干带。
 function sapling(x,z,h,t,north){
  const count=treeCount
  tree(x,z,h,t,{trunk:.465,crown:north?.721:.594,evergreen:false})
  if(treeCount===count)return
  const sleeve=max(.237,round(h*.336)*.09+.024)
  B(x,z,.284,sleeve,sleeve,1.563,north?0x307380:0xded4b2)
  for(let i=0;i<3;i++)B(x,z,.558+i*.363,sleeve+.016,sleeve+.016,.084,north?0x295361:0xd5ac32)
  B(x,z,1.803,.359,.363,.126,north?0x213b44:0xa99668)
  for(let i of duo)for(let j of duo){
   overheadBar(x+.788*i,z+.646*j,.04,x+.138*i,z+.108*j,1.857,.061,north?0x829499:0xd5c5a5)
  }
 }
 // 南面成对树穴，中间隔出木面石凳。粉花在春夏出现，冬天露出矮灌木和树枝。
 function pool(x,z,k){
  const gold=k%3===1,green=gold?0xb5c836:0x6a8c38
  rect(x,z,5.991,4.16,'#ece7d9',0,.267)
  rect(x,z,5.63,3.786,'#81884b',0,.188)
  B(x,z,.012,5.724,3.81,.179,green,64,.214)
  for(let i of duo){
   sapling(x+1.481*i,z-.092*i,6.196+.371*((k+i+1)%4),.383+.044*((k+i+1)%4),false)
   B(x+2.388*i,z+.005,.157,.828,1.507,.117,green,64,.311)
   for(let j of duo){
    const u=x+i*1.708,v=z+j*1.154
    B(u,v,.165,2.14,1.434,.116,green,64,.642)
    if(!gold){
     const p=x+2.44*i
     B(p,v,.241,.666,.671,.157,0xcb3986,37,.742)
     B(u,v+j*.351,.223,.628,.512,.174,0xd05189,39,.571)
     B(u+i*.187,v+j*.546,.226,.423,.374,.145,0xe774b1,37,.337)
     B(p+i*.141,v-j*.061,.367,.267,.247,.111,0xe16ca9,37,.528)
     B(u+i*.061,v+j*.281,.366,.273,.274,.119,0xea7991,39,.436)
    }
   }
  }
  if(!gold){
   B(x,z+1.48,.067,2.683,.942,.423,0xbdbbb2,stone)
   B(x,z+1.48,.472,2.828,1.009,.079,0xdfded6,stone)
   for(let j=-1;j<=1;j++)B(x,z+1.48+j*.214,.55,2.286,.189,.047,0x8b7660)
  }
 }
 function bikeBay(x,z,colors){
  const w=1.133*colors.length+.575
  rect(x,z,w+.311,3.318,'#d6d0be',0,.173)
  rect(x,z,w,2.977,'#aca89f',0,.134)
  for(let i=0;i<colors.length;i++){
   const u=x+(i-(colors.length-1)*.5)*1.133
   rect(u-.551,z,.071,2.724,'#efeadb')
   if(!colors[i])continue
   parkedCycle(u-.049,z+.071*i,H+.109-.057*i,colors[i],i===0)
  }
  rect(x+w*.5-.271,z,.071,2.724,'#efeadb')
 }
 reserve(249.627,146.404,67.553,51.246)
 pavement(249.201,159.65,66.132,12.741)
 pavement(249.127,131.689,66.044,9.422)
 pavement(221.461,146.224,10.667,24.761,true)
 pavement(278.935,145.513,6.795,29.446,true)
 pavement(247.886,168.612,11.405,6.634)
 pavement(247.902,123.773,11.407,6.709)
 rect(233.001,123.411,23.204,5.65,'#91b454',0,.37)
 rect(266.438,123.413,28.417,5.65,'#91b454',0,.37)
 rect(249.442,168.315,64.947,6.467,'#d0cbc1')
 for(let s of duo){
  const x=247.954+3.1*s
  for(let q of duo){
   rect(x+.209*q,165.046,.173,12.447,'#817b73')
   rect(x+.209*q,126.898,.173,12.77,'#837f77')
  }
  rect(x,165.046,.244,12.447,'#e8e1d7')
  rect(x,126.898,.244,12.77,'#e8e1d7')
  rect(249.239,145.971+15.537*s,65.768,.206,'#878480')
  rect(249.222,145.997+16.153*s,65.672,.192,'#83837e')
  for(let t of duo)rect(277.051,145.616+5.893*t+.328*s,10.284,.179,'#ab8f84')
 }
 // 以南北穿堂为轴，两侧各有三组树池。通往跑道的中间一跨留空。
 for(let i=0;i<6;i++){
  const x=225.476+7.474*i+(i>=3?7.534:0)
  pool(x,164.846,i)
  for(let s of duo)rect(x+s*3.571,165.852,.268,10.31,'#827d77')
  rect(x,170.709,7.302,.546,'#857f78')
  rect(x,160.89,7.302,.364,'#87817d')
 }
 // 北坡的草坪延伸至铺装边。低矮的浅色石凳不跨越穿堂出入口。
 for(let x of [225.787,233.863,241.939,254.915,262.991,271.067,279.143]){
  sapling(x,126.369,6.397+.355*(x%4),.315+.049*(x%4),true)
 }
 for(let x of [229.825,237.901,258.953,267.029,275.105]){
  B(x,126.472,.011,4.494,.883,.493,0xadafa9,stone)
  B(x,126.471,.487,4.623,.936,.086,0xd4d5cc,stone)
  B(x,126.967,.148,4.327,.041,.033,0x8e8e84)
 }
 for(let z of [135.774,151.773])sapling(281.079,z,6.761+z%2,.362,true)
 track([[219.803,132.936],[216.173,132.928],[216.173,159.214],[220.832,159.214]],.313,'#bfa292')
 // 东面路旁的深色立式标牌。文字在实拍中被树遮住。
 B(281.047,139.274,0,.419,1.188,.163,0x808487,stone)
 B(281.041,139.275,.151,.316,1.052,2.852,0x31383e)
 B(281.201,139.275,1.962,.047,.749,.112,0xd1d8d7)
 B(281.041,139.275,2.992,.362,1.073,.061,0x656d72)
 track([[212,119.437],[212,140.671]],.141,'#ddd4ac',[2.741,2.346],true)
 track([[212,150.639],[212,172.463]],.141,'#dfd5af',[2.702,2.306],true)
 for(let s of duo)rect(212,145.579+3.588*s,5.754,.166,'#e6e5df')
 // 从旗台往西看，馆南车道中线为黄色虚线，两侧为连续白线。
 track([[221.031,175],[282.141,175]],.211,'#f7d579',[1.721,2.407],true)
 for(let s of duo){
  rect(248.901,175+s*2.558,66.724,.162,'#f6f4e8')
  rect(248.926,175+s*3.085,66.711,.611,'#c4c3b5')
 }
 rect(249.442,170.876,64.947,.187,'#928c83')
 rect(249.443,171.581,65.217,.393,'#dfdbd1')
 for(let i of [219.185,276.113])rect(i,166.013,.418,10.403,'#8c8982')
 cross(218.648,175,5.271,H,7)
 cross(212,145.583,6.273,0,9)
 // 食堂广场的浅粉铺地沿南翼转到东侧。低台外留出一条短路去车位和体育馆。
 reserve(169.641,110.951,43.279,51.44)
 reserve(197.396,124.171,19.817,31.248)
 pavement(166.987,135.752,33.069,6.324,true)
 pavement(185.734,126.619,11.806,24.374,true)
 pavement(187.933,115.856,4.215,13.412,true)
 pavement(180.851,136.694,8.832,4.453,true)
 for(let i=-1;i<=1;i++)rect(188.258,116.324+i*.573,3.12,.094,'#af8e84')
 for(let i of [-1,1]){
  rect(186.218,126.822+5.331*i,9.219,.252,'#b9998e')
  rect(176.374+2.576*i,135.529,.221,6.184,'#b29085')
 }
 track([[151.634,114.437],[146.117,114.424],[146.117,90.407],[157.04,90.407]],2.728,'#c8bfb4')
 track([[154.854,136.345],[146.177,136.345],[146.117,114.424]],2.641,'#cac3b7')
 track([[179.062,100.537],[188.914,104.325],[197.551,110.379],[199.127,114.253],[197.632,119.059],[192.465,124.806],[190.215,130.851],[193.643,141.515]],3.107,'#d7c5ae')
 track([[198.835,115.852],[208.047,116.912]],2.685,'#c9baab')
 track([[189.174,125.949],[193.557,125.122]],3.084,'#d4b7ac')
 for(let [x,z,h,t]of [[149.116,110.211,7.982,.388],[149.86,131.061,7.531,.361],[155.517,87.752,7.827,.19],
   [184.074,101.261,6.699,.54],[192.293,109.731,7.698,.297],[204.315,121.19,8.461,.241],
   [194.918,132.388,7.17,.463],[194.234,115.429,6.529,.283],[204.728,136.069,6.985,.307]]){
  wuBracedTree(x,z,h,t)
 }
 // 小方亭在弯路东侧。航拍中只能辨出屋面，支柱形式和坐凳按邻近檐廊估画。
 at(201.241,128.263,0,()=>{
  cover(0,0,6.251,5.781)
  B(0,0,0,6.122,5.629,.172,0xc9bdb0,stone)
  for(let s of duo){
   for(let t of duo)B(2.418*s,2.006*t,.164,.287,.325,3.118,0x484e51)
   wuBoxBench(s*2.016,0,.172,3.168,0xb08151,H)
  }
  wuMetalBand(0,0,3.277,6.368,5.83,.466,3,true)
  B(0,0,3.728,5.881,5.416,.112,0xb7b5ab,roof)
  B(0,0,3.113,.714,.644,.137,0xffe7b2,bulb,.766)
 })
 track([[201.241,128.263],[195.762,128.263],[191.229,127.245]],2.157,'#d0c0b0')
 for(let x of [158.066,166.203])pool(x,136.99,6.184+x%2,.293,false)
 // 三号公寓以北的两条树带，中央留出横穿的步行道和骑行道。
 reserve(168.95,158.462,76.559,27.781)
 track([[176.395,143.714],[176.398,148.287],[172.601,154.229],[164.12,162.951],[163,172.762]],4.629,'#d0c8b6')
 track([[130.193,149.809],[159.519,149.809],[175.391,149.809],[209.127,149.809]],3.445,'#d1c9b7')
 // 向西接到河湾前先向北折入停车带，避开三号公寓桥旁的水面。
 track([[132.177,149.809],[132.177,157.734],[133.817,163.228],[136.76,166.474],[164.315,166.474],[208.267,166.474]],2.624,'#cfc4b1')
 for(let x of [135.234,143.802,152.377,160.911,169.447,185.631,194.294,202.781]){
  wuBracedTree(x,146.399,6.995+x%2,.185+x%3*.134)
  if(abs(x-163)>4.412)tree(x-.236,169.845,7.413+x%2,.457+x%2*.105,{crown:.842})
 }
 for(let z of [156.269,159.435]){
  hedge(134.459,z,157.201,z,.839,.737,z<157?0x718c3e:0x719955)
  hedge(185.176,z,202.491,z,.875,.716,z<157?0x77944b:0x72964a)
 }
 bikeBay(151.284,152.619,[0x677c91,0x497b70,0xb98343,null,0x424648])
 bikeBay(187.767,153.096,[0x878483,0x485d83,null,0xb35c4d])
 bikeBay(196.891,153.104,[0x3e775c,0x6b7282,0xa87a3b])
 cross(163.009,175,4.879,H,7)
 seed=before
}

function futureGymHall(){
 // 卫星轮廓长约 76 米、深约 34 米。西馆比东馆低一层，中段首层直通田径场。
 cover(0,0,56.87,26.014)
 const top=4.806,lid=9.042,brick=0x9e4b38
 B(0,0,0,56.52,25.883,.103,0xb9b8b3,stone,-.884)
 B(-2.747,0,.099,8.053,25.614,.029,0xb0a697,stone,-.853)
 // 南北两道入口都向中缝收进。北入口可看到通道右侧的楼梯。
 // 北口的东半跨向里收，透过高窗能看到浅色墙、台面和两张椅背。
 // 柜台只按校园风光里能看到的部分塑形，不标作校医院入口。
 wuGlassHall(11.7,1.932,.101,20.988,17.096,3.633,.443,0x2d4a51)
 wuGlassHall(16.136,-8.553,.101,12.116,3.854,3.633,.359,0x294652)
 wuGlassHall(-16.548,0,.101,20.238,20.86,3.633,.353,0x28434f)
 const lit=69
 B(5.565,-8.557,.103,9.434,3.919,.046,0xc4bdad,lit)
 B(5.563,-8.626,3.601,9.432,3.873,.097,0xede4cf,lit)
 B(5.608,-6.715,.142,9.519,.153,3.472,0xf3eedb,lit)
 B(9.132,-6.835,.139,1.797,.116,2.794,0xc69a65,lit)
 B(8.495,-6.941,1.198,.074,.121,.305,0x6c675c)
 B(7.025,-8.891,.147,3.649,.782,.909,0xdbcca8,lit)
 B(7.024,-8.893,1.039,3.791,.823,.089,0x9e855b,lit)
 for(let x of [6.289,7.536]){
  B(x,-8.027,.156,.192,.179,.627,0x404849)
  B(x,-7.885,.739,.682,.145,.758,0x394445,lit)
  B(x,-8.187,.711,.689,.681,.128,0x324347)
 }
 for(let x of [2.079,4.391,6.709,8.977])B(x,-8.859,3.549,1.302,.279,.064,0xfff9ea,bulb,.886)
 // 深色门扇和窗下反光带。向外的立梃比玻璃稍深。
 B(3.213,-10.481,.129,4.547,.128,2.794,0x254450,curtain,.086)
 B(5.536,-10.462,2.934,9.211,.105,.659,0x365664,curtain,.336)
 B(7.849,-10.472,.114,4.641,.122,.398,0x7891a0,curtain,.117)
 B(5.544,-10.479,2.833,9.306,.18,.122,0x1f2a33)
 B(5.546,-10.481,.108,9.304,.181,.117,0x283239)
 for(let i=0;i<=8;i++)B(.985+1.14*i,-10.481,.109,.091,.176,3.527,0x212c32)
 for(let s of duo){
  B(3.265+s*.134,-10.633,1.129,.048,.083,.808,0xb3b5b1)
  for(let y of [1.211,1.842])B(3.265+s*.134,-10.552,y,.042,.16,.052,0x5d696f)
  for(let u of [.459,-6.694]){
   B(u,s*9.982,.102,.888,1.205,3.651,brick,heritageBrick)
   B(u,s*5.521,.101,.786,8.164,3.633,0xb45840,heritageBrick)
   B(u,s*9.981,.104,.932,1.259,.178,0x655b53,stone)
  }
 }
 // 南侧树池后还有一扇双开门，转角窗上是窄气窗，脚下有一段反光带。
 for(let i=0;i<5;i++){
  if(i===3)continue
  const x=3.305+i*4.1976
  B(x,10.501,.164,.067,.111,3.473,0x212c30)
  B(x,10.503,.135,4.126,.102,.317,0x496766,curtain,.03)
 }
 for(let [x,z,a]of [[22.253,-6.168,H],[-26.719,.115,-H],[15.898,10.552,0]]){
  at(x,z,a,()=>{
   B(0,0,.118,3.847,.107,3.588,0x1d3844,curtain,.869)
   B(0,.045,2.751,4.017,.167,.203,0x202b30)
   for(let i=-2;i<=2;i++)B(i*.954,.042,.097,.078,.178,2.691,0x232b30)
   for(let s of duo){
    B(s*.119,.138,1.109,.049,.067,.708,0xc6c6bd)
    B(s*2.278,.011,.111,.64,.22,3.657,0x282b2b)
    B(s*1.29,.347,3.606,.235,.278,.11,0xffe3a5,bulb,.837)
   }
  })
 }
 for(let u of [-5.164,-.693]){
  const edge=u<-1?-6.146:.054
  B(edge,0,.126,.411,25.442,.021,0x776f68)
  B(edge,0,.145,.199,25.44,.015,0xd5cfc2)
  for(let i=1;i<5;i++)if(u>-2||i>3)B(u,-10.085+i*4.035,3.628,.265,.243,.083,0xffdaa1,bulb,.81)
 }
 for(let i=0;i<5;i++){
  wuBoxBench(-.522,-6.351+i*1.58,.125,1.476,[0xdf9819,0xc4592c,0xb4301c,0x84362b,0x5b483d][i],H)
 }
 for(let s of duo){
  wuBoxBench(-11.153,11.186*s,.104,3.604,0xc58323)
  for(let i=0;i<4;i++)B(-23.966+i*5.075,s*11.516,3.626,.294,.306,.085,0xffd699,bulb,.826)
  for(let i=0;i<5;i++)B(2.638+i*4.575,s*11.546,3.626,.302,.299,.085,0xffe0ae,bulb,.811)
 }
 // 北面穿堂的顶棚在梯井和东侧砖墙之间。
 B(-1.66,0,3.641,3.169,20.637,.096,0xbab6aa,lit)
 for(let i=-4;i<=4;i++)B(-1.659,2.263*i,3.629,3.184,.042,.024,0x726e65)
 for(let i=0;i<3;i++){
  const x=-9.715-1.113*i
  B(x,-10.444,.239,.052,.109,3.366,0x2b3232)
 }
 B(-8.827,-10.526,.108,4.292,.066,.426,0x526b77,curtain,.044)
 for(let s of duo){
  for(let x of [.921,-6.842]){
   B(x,s*9.878,.14,.144,1.157,3.47,0x603c33,heritageBrick)
  }
  for(let x of [-5.212,-.74])B(x,s*9.587,3.583,.181,.183,.116,0xffe7b4,bulb,.819)
 }
 // 两座楼梯的方向相反。两跑之间留水平休息台，上方的开口一直留到第一级以外。
 // 上层走廊从东梯顶往北绕过球馆，接到穿堂内梯的南端。
 function terrace(x,z,w,d){
  wuMetalBand(x,z,3.731,w,d,1.075,6)
  B(x,z,top-.043,w-.119,d-.157,.054,0xb1b0ab,stone,-.861)
 }
 function stair(x,z,sign,y,w,left,right,depth){
  const run=3.816,rest=1.322,rise=(top-y)/2,n=12,angle=atan2(rise,run),len=hypot(run,rise)
  const landing=z-sign*(run+rest/2),end=z-sign*(run*2+rest),foot=z+sign*1.185
  const north=min(end,foot),south=max(end,foot)
  terrace((left+right)/2,(north-depth)/2,right-left,north+depth)
  terrace((left+right)/2,(south+depth)/2,right-left,depth-south)
  wuTerraceRail((left+right)/2,foot+sign*.13,top,right-left+.27)
  for(let u of [left-.102,right+.102])wuTerraceRail(u,(north+south)/2,top,south-north+.195,H)
  B(x,landing,y+rise-.293,w,rest,.293,0xaaa196,stone)
  for(let s of duo){
   const u=x+s*(w*.5+.084)
   B(u,landing,y+rise-.203,.183,rest+.022,1.241,0xc37b57)
   B(u,landing,y+rise+1.032,.19,rest+.071,.063,0x7a4732)
  }
  for(let flight=0;flight<2;flight++){
   const low=y+flight*rise,start=z-sign*flight*(run+rest),mid=start-sign*run/2
   for(let i=0;i<n;i++){
    const v=start-sign*(i+.5)*run/n,q=low+rise*(i+1)/n
    B(x,v,q-.244,w,run/n,.244,0xaba298,stone)
    B(x,v+sign*(run/n-.046)/2,q-.035,w-.047,.047,.043,0x675f5b)
   }
   B(x,mid,low+rise/2-.242,len,w-.023,.228,0x584940,overheadSteel,angle,sign*H)
   for(let s of duo){
    const u=x+s*(w*.5+.084),h=1.27*cos(angle)
    B(u,mid,low+(rise-h)/2+.404,len+.593,.183,h,0xc37b57,overheadSteel,angle,sign*H)
    overheadBar(u,start,low+1.068,u,start-sign*run,low+rise+1.068,.082,0x804933)
    overheadBar(u-s*.151,start,low+.913,u-s*.151,start-sign*run,low+rise+.913,.058,0xbdb4a8)
    // 实体立柱也给斜栏板提供侧向碰撞，防止从半层跨入梯井。
    for(let i=0;i<=4;i++){
     const v=start-sign*run*i/4,q=low+rise*i/4
     B(u,v,max(.01,q-.125),.124,.127,1.061,0xb36b49)
     B(u-s*.118,v,q+.817,.121,.064,.093,0x756058)
    }
   }
  }
 }
 terrace(12.214,0,24.391,25.851)
 terrace(-17.457,0,21.601,25.461)
 terrace(27.827,0,.928,25.851)
 terrace(-6.3015,0,.71,20.775)
 terrace(-1.638,0,3.313,20.775)
 stair(25.963,5.553,1,.103,2.403,24.4095,27.363,12.9255)
 stair(-4.621,-6.965,-1,.128,2.221,-5.9465,-3.2945,10.3875)
 wuTerraceRail(-28.147,0,top,25.311,H)
 wuTerraceRail(28.171,0,top,25.673,H)
 for(let s of duo){
  wuTerraceRail(14.174,12.811*s,top,28.256)
  wuTerraceRail(-17.457,12.619*s,top,21.546)
  wuTerraceRail(-.011,s*11.57,top,2.578,H)
  wuTerraceRail(-6.571,s*11.403,top,2.515,H)
  for(let x of [24.004,27.428])for(let z of [-10.146,-6.577,7.063,9.619]){
   B(x,z,3.628,.252,.235,.081,0xffdf9f,bulb,.785)
  }
  // 玻璃桥下部的护栏与高窗之间通透，可从北广场看见室内灯带。
  const z=s*10.252
  B(-3.31,z,top,6.786,.117,1.098,0x618096,curtain,.028)
  B(-3.31,z,top+1.068,6.773,.161,.083,0x2a343c)
  B(-3.31,z,7.321,6.773,.139,.696,0x335269,curtain,.147)
  B(-3.31,z,7.285,6.861,.158,.112,0x24313a)
  for(let i=-2;i<=2;i++)B(-3.31+i*1.649,z,top,.124,.143,3.252,0x202933)
 }
 wuGlassHall(12.751,0,top,20.806,21.061,3.263,.757)
 wuGlassHall(-17.565,0,top,19.8,20.987,3.263,.768)
 B(-3.372,0,7.994,6.478,21.432,.063,0xd9d6c8,lit)
 for(let x of [-5.354,-1.477])for(let i=-2;i<=2;i++){
  B(x,i*3.93,7.958,.254,1.213,.076,0xffedb7,bulb,.883)
 }
 wuMetalBand(-3.307,0,8.059,6.643,21.87,.886,4,true)
 wuMetalBand(13.857,0,8.059,27.759,24.925,.983,5)
 wuMetalBand(-17.399,0,8.059,21.67,24.391,.983,5)
 for(let s of duo){
  for(let i=0;i<5;i++)B(2.447+i*5.623,s*11.59,7.945,.218,.223,.093,0xffd997,bulb,.875)
  for(let i=0;i<4;i++)B(-24.787+i*5.508,s*11.5,7.945,.219,.211,.091,0xffda96,bulb,.87)
  for(let i=0;i<6;i++)B(25.087,s*(1.093+1.861*i),7.944,.215,.213,.095,0xffd599,bulb,.752)
  if(s>0)for(let i=0;i<5;i++)wuBoxBench(2.514+i*4.271,s*11.468,top,1.226,i%2?0x8fa037:0xdeb631)
 }
 wuGlassHall(13.601,0,lid,23.47,21.072,1.848,.563)
 wuGlassHall(-17.204,0,lid,19.435,20.64,1.776,.572)
 wuMetalBand(13.594,0,10.881,27.699,24.185,1.154,5)
 wuMetalBand(-17.289,0,10.801,22.1,24.71,1.505,6,true)
 wuGlassHall(13.715,0,12.035,23.831,21.404,1.852,.655,0x293e4b)
 wuMetalBand(13.771,0,13.874,28.21,25.065,1.643,7,true)
 // 两只开顶格栅框中装浅银机组，东馆南沿分两排布置蓝色板阵。
 function deck(x,w,d,y,deep){
  B(x,0,y,w-.746,d-.799,.115,0xbab8b3,roof)
  for(let s of duo){
   B(x,(d*.5-.327)*s,y,w,.622,.684,0x43464c,cornice)
   B(x+(w*.5-.335)*s,0,y,.654,d-1.227,.682,0x3b3d43,cornice)
   B(x,(d*.5-.337)*s,y+.682,w,.703,.077,0x616368,cornice)
   B(x+(w*.5-.34)*s,0,y+.678,.723,d-1.288,.084,0x565962,cornice)
   for(let i=1;i<4;i++)B(x+w*(i/4-.5),d*s*.298,y+.114,.045,d*.352,.017,0x9e9b96)
  }
  at(x,deep?-1.688:-.306,0,()=>{
   const w=deep?15.033:12.345,h=deep?3.126:2.774,d=deep?10.703:10.239
   B(0,0,0,w-.296,d-.29,.116,0x7b7f80,roof)
   for(let s of duo){
    B(0,d*s*.5,.098,w,.123,h-.154,0x343941,screenWall)
    B(w*s*.5,0,.1,.127,d,h-.16,0x383e44,screenWall)
    B(0,d*s*.5,h-.061,w+.218,.231,.133,0x53575b,cornice)
    B(w*.5*s,0,h-.061,.238,d,.131,0x52575d,cornice)
    for(let i=0;i<=6;i++)B((i/6-.5)*w,s*d*.5,0,.107,.188,h,0x272c30)
    for(let i=1;i<5;i++)B(w*s*.5,d*(i/5-.5),0,.186,.105,h,0x242931)
    B(-w*.375,d*s*.5+.101*s,.194,1.273,.139,2.079,0x959c9e,condenser)
    B(-w*.374,d*s*.5+.111*s,2.256,1.424,.188,.151,0xbec7c8,cornice)
   }
   for(let i=0;i<3;i++)B((-1+i)*w*.385,0,h-.131,.313,d,.199,0xb4b5b1,cornice)
   for(let s of duo){
    B(.303,w*.137*s,.107,w*.653,d*.334,h-.597,0xb9c0c1,condenser)
    B(.299,w*.137*s,h-.527,w*.679,d*.342,.165,0xd6d6d4,roof)
    B(-w*.413,1.056*s,.103,1.451,1.822,1.33,0xc2cccd,condenser)
   }
   B(w*.421,0,.123,1.134,d*.773,1.477,0xa4acac,screenWall)
  },y+.111)
  if(deep)for(let i of [-1,1])for(let j of [0,1]){
   wuBoardRow(x-2.142+i*4.31,6.331+j*2.521,y+.113,8.154,6)
  }
 }
 deck(13.771,28.189,25.043,15.516,true)
 deck(-17.287,22.081,24.681,12.302,false)
}
// 校方航拍可见两座楼的设备露台向上敞开。大框在西面，红砖隔墙正对小框。
// 浅色挑板只绕四周一圈，临外墙的一面透空。检修道、机组数量和风管走向为估绘。
function wuWingPlant(x,z,y,w,d,wallEnd,teaching){
 const side=w*.5,edge=d*.5,cap=0xd6d6ce,iron=0x4a5156,rail=0x363838
 const h=teaching?4.569:4.128,main=!!wallEnd
 at(x,z,0,()=>{
  B(0,0,0,w+.36,d+.31,.153,0xb5b8b6,roof)
  for(let s of duo){
   B(0,s*edge,h,w+1.227,1.295,.434,cap,cornice)
   B(s*side,0,h,1.282,d-1.324,.438,cap,cornice)
   B(0,s*edge,.124,w+.11,.227,.351,iron)
   B(s*side,0,.123,.267,d,.387,iron)
   B(0,s*edge,h-.189,w+.224,.249,.203,rail)
   if(s===wallEnd){
    B(s*side,0,.097,.415,d+.25,h-.069,0xa04f3b,heritageBrick)
    B(s*(side+.214),-.226,.111,.147,2.311,2.928,0x566167,screenWall)
   }else{
    B(s*side,0,.493,.167,d-.057,h-.505,0x49535a,screenWall)
    for(let j=-2;j<=2;j++)B((side+.069)*s,j*d*.202,.169,.153,.163,h-.189,iron)
   }
   const n=main?10:7
   if(s===1)B(0,s*edge,.448,w,.148,h-.447,0x566169,screenWall)
   for(let i=0;i<=n;i++)B((i/n-.5)*w,s*(edge+.043),.424,.168,.216,h-.442,rail)
   if(s===-1){
    B(0,-edge,1.308,w,.123,.123,rail)
    B(0,-edge,h-.778,w,.112,.104,rail)
    for(let i=0;i<n;i++)B(((i+.5)/n-.5)*w,-edge,.423,.081,.09,h-.45,0x575b5a)
   }
  }
  const stair=main?(side-3.751)*wallEnd:side-3.325
  B(stair,3.684,.152,5.734,6.477,2.883,0x898f92,stone)
  B(stair,3.684,3.018,5.977,6.741,.174,0xe4e6e3,roof)
  B(stair-1.138,.417,.149,1.631,.149,2.271,0x414f51,screenWall)
  B(stair+1.074,.418,1.377,1.558,.154,.726,0x495258,screenWall)
  // 银白机组沿检修通道排列，顶部黑色排风口在围框内可见。
  const n=main?5:3,shift=main?-1.561*wallEnd:-1.179
  for(let s of duo){
   B(shift,s*1.208+.492,.156,n*3.046,.329,.337,0x676e71)
   B(shift,s*4.187+.492,.169,n*3.052,.189,.327,0xd6dcda)
   for(let i=0;i<n;i++){
    const p=shift+(i-(n-1)*.5)*3.041,q=s*2.615+.492
    B(p,q,.266,2.424,2.213,1.736,0xc9d0cd,condenser)
    B(p,q,1.987,2.511,2.302,.103,0xe0e3df,cornice)
    B(p,q,2.084,1.406,1.422,.071,0x637076,screenWall)
   }
  }
  if(main&&teaching)wuBoardRow(-wallEnd*3.578,-6.012,.174,12.731,8)
  else{
   B(0,-5.182,.152,w*.566,1.116,.851,0xc4c9c8,roof)
   B(-side*.422,-4.357,.157,1.156,2.689,.881,0xbec6c8,roof)
  }
  for(let j of duo){
   B(stair+j*1.469,4.578,3.184,.203,.209,1.831,0xc9cece)
   B(stair+j*1.469,4.578,4.985,.288,.286,.212,0xecddd0)
  }
 },y)
}


function futureExchangeHall() {
  // 苏州大学未来校区学术交流中心（79×33，6层高约35，+z为主立面，中心为原点）
  cover(0, 0, 79, 33);

  const cStone = 0xd7d0c3;
  const cLip = 0xe4ded2;
  const cSign = 0xdcd5c8;
  const cShadow = 0x262c34;
  const cMull = 0x2d3640;
  const cCol = 0x3b4148;
  const cGlass = 0x375d75;
  const cGlassAlt = 0x32556b;
  const cLobby = 0x213948;
  const cRail = 0x8ea9ba;
  const cBrick = 0x8e4532;
  const cRoof = 0x9aa0a4;
  const cWhite = 0xf7f4ec;

  function slabBand(x1, x2, z1, z2, y, h, lipKind, eL, eR, eB, eF) {
    const lipH = 0.24;
    const lip = 0.25;
    B((x1 + x2) / 2, (z1 + z2) / 2, y, x2 - x1, z2 - z1, h - lipH, cStone, stone);
    const lx1 = x1 - (eL ? lip : 0);
    const lx2 = x2 + (eR ? lip : 0);
    const lz1 = z1 - (eB ? lip : 0);
    const lz2 = z2 + (eF ? lip : 0);
    B((lx1 + lx2) / 2, (lz1 + lz2) / 2, y + h - lipH, lx2 - lx1, lz2 - lz1, lipH, cLip, lipKind);
  }

  // 沿X向布置幕墙竖梃（区间 [x1, x2]）
  function mullionsX(x1, x2, z, y, h, n) {
    const cx = (x1 + x2) / 2;
    lineOf(n, x2 - x1 - 1.4, dx => B(cx + dx, z, y, 0.2, 0.24, h, cMull));
  }

  // 沿Z向布置山墙竖梃（区间 [z1, z2]）
  function mullionsZ(x, z1, z2, y, h, n) {
    const cz = (z1 + z2) / 2;
    lineOf(n, z2 - z1 - 2.0, dz => B(x, cz + dz, y, 0.24, 0.2, h, cMull));
  }

  // 关键立面错位X坐标（与实拍结构网格对齐）：
  // 4F左缺口 [-17.4..-12.4]，1-2F主入口 [-12.4..-4.0]，5-6F中央大缺口 [-4.0..+3.6]，3F右缺口 [+12.6..+17.0]，5F右端字牌墙 [+29.0..+39.4]

  // 1. 地面石材基座与主入口踏步
  B(0, 0, 0, 79.0, 33.0, 0.22, 0xbec2c4, stone);
  B(-8.2, 15.8, 0.22, 8.8, 1.8, 0.08, 0xcfd2d3, stone);

  // 2. 主体内部暗核（1-4F整块，5-6F分左右双翼与后部连体，确保无透光漏缝）
  B(0, -1.05, 0.22, 74.8, 26.58, 22.63, cShadow);
  B(-21.1, 0, 24.05, 33.6, 29.4, 9.3, cShadow);
  B(21.1, 0, 24.05, 34.4, 29.4, 9.3, cShadow);
  B(-0.2, -3.5, 24.05, 8.2, 22.4, 9.3, cShadow);

  // 1F：全周内退首层架空廊 + 1-2F双层通高主入口（y: 0.22..5.35）
  // 首层幕墙
  B(-25.1, 14.55, 0.22, 25.0, 0.24, 5.13, cLobby, curtain, 0.55);
  B(17.7, 14.55, 0.22, 43.0, 0.24, 5.13, cLobby, curtain, 0.55);
  B(0, -14.55, 0.22, 75.4, 0.24, 5.13, cLobby, curtain, 0.42);
  for (const sx of duo) {
    B(sx * 37.65, 0, 0.22, 0.24, 29.2, 5.13, cLobby, curtain, 0.45);
  }
  // 主入口双层通高玻璃门厅（y: 0.22..10.85，中间设暗色雨篷横梁）
  B(-8.2, 13.95, 0.22, 8.0, 0.24, 4.1, cLobby, curtain, 0.78);
  B(-8.2, 13.95, 4.72, 8.0, 0.24, 6.13, cLobby, curtain, 0.65);
  B(-8.2, 14.85, 4.32, 8.1, 2.2, 0.4, cMull);
  for (const dx of [-2.4, 0, 2.4]) {
    B(-8.2 + dx, 14.12, 0.22, 0.22, 0.24, 10.63, cMull);
  }
  // 入口的浅色石柱包着红砖侧壁，红砖在上层露台的内侧仍然可见。
  for (const s of duo) {
    B(-8.2+s*3.746,15.087,.221,.211,2.617,10.617,0x8b4737,heritageBrick)
    B(-8.2+s*3.868,16.402,.221,.339,.176,10.616,0xc8b7a4,stone)
    B(-8.2+s*1.208,14.26,.234,.126,.192,3.271,0x27333b)
    B(-8.2+s*.197,14.342,1.131,.061,.119,1.156,0xa3aca7)
    B(-8.2+s*2.575,15.361,4.248,.497,.266,.091,0xffeab6,bulb,.918)
    B(-8.2+s*3.149,14.237,2.821,.883,.145,.091,0x475659)
    B(-8.2+s*3.946,14.983,10.153,.127,2.099,.128,0x75503c)
  }
  B(-8.2,14.198,3.486,7.689,.202,.181,0x2c373f)
  B(-8.2,16.418,4.283,8.224,1.478,.409,0x343941,cornice)
  B(-8.2,17.103,4.667,8.368,.172,.085,0x919897)
  B(-8.2,15.348,.304,5.181,1.546,.024,0x616969)
  B(-8.2,14.17,4.929,7.713,.16,1.074,0x425966,curtain,.096)
  B(-8.2,14.223,6.007,7.73,.202,.091,0x1e3135)
  for(let [x,w] of [[-25.11,24.881],[17.412,41.942]]){
    B(x,14.726,.246,w,.163,.263,0x45585d)
    B(x,14.734,4.029,w,.17,.134,0x24363f)
    const count=round(w/2.139)
    for(let j=1;j<count;j++)B(x+w*(j/count-.5),14.732,.267,.11,.183,5.067,0x232e32)
  }
  for(let [x,w,y] of [[-21.51,34.21,29.316],[21.6,34.487,29.316],[-21.6,33.61,24.152],[16.491,24.531,24.152],[-28.091,20.807,17.936],[13.22,50.384,17.936],[-13.399,51.061,11.807],[27.976,21.127,11.807]]){
    B(x,15.718,y+.923,w,.148,.094,0x677681)
    B(x,15.678,y+3.886,w,.182,.101,0x273a42)
  }
  // 1-2F 主入口两侧通高浅色石材立框
  B(-12.4, 15.1, 0.22, 0.68, 2.6, 10.63, cStone, stone);
  B(-4.0, 15.1, 0.22, 0.68, 2.6, 10.63, cStone, stone);

  // 首层外廊结构柱（避让主入口开口）
  lineOf(4, 21.5, dx => B(-25.5 + dx, 15.45, 0.22, 0.46, 0.46, 5.13, cCol));
  lineOf(6, 36.5, dx => B(18.0 + dx, 15.45, 0.22, 0.46, 0.46, 5.13, cCol));
  lineOf(10, 68.0, dx => B(dx, -15.45, 0.22, 0.46, 0.46, 5.13, cCol));
  for (const sx of duo) {
    lineOf(4, 22.0, dz => B(sx * 38.45, dz, 0.22, 0.46, 0.46, 5.13, cCol));
  }

  // 2F楼板石材横带（主入口前部断开，后部保持连贯）
  slabBand(-39.25, -12.74, -16.25, 16.25, 5.35, 0.7, stone, true, false, true, true);
  slabBand(-3.66, 39.25, -16.25, 16.25, 5.35, 0.7, stone, false, true, true, true);
  slabBand(-12.74, -3.66, -16.25, 13.8, 5.35, 0.7, stone, false, false, true, false);

  // 2F：双翼横长玻璃幕墙（y: 6.05..10.85）
  B(-25.8, 15.3, 6.05, 25.8, 0.24, 4.8, cGlass, curtain, 0.48);
  B(17.7, 15.3, 6.05, 42.6, 0.24, 4.8, cGlass, curtain, 0.52);
  B(0, -15.3, 6.05, 76.6, 0.24, 4.8, cGlassAlt, curtain, 0.4);
  for (const sx of duo) {
    B(sx * 38.25, 0, 6.05, 0.24, 30.6, 4.8, cGlass, curtain, 0.45);
    mullionsZ(sx * 38.42, -15.2, 15.2, 6.05, 4.8, 6);
  }
  mullionsX(-38.6, -12.8, 15.46, 6.05, 4.8, 6);
  mullionsX(-3.6, 38.8, 15.46, 6.05, 4.8, 10);
  mullionsX(-38.6, 38.6, -15.46, 6.05, 4.8, 14);

  // 3F楼板通长石材横带（横跨主入口顶部）
  slabBand(-39.25, 39.25, -16.25, 16.25, 10.85, 0.9, stone, true, true, true, true);

  // 3F：偏右内退缺口 + 全长玻璃栏板（y: 11.75..16.85）
  B(-13.4, 15.25, 11.75, 51.2, 0.24, 5.1, cGlass, curtain, 0.58);
  B(28.0, 15.25, 11.75, 21.4, 0.24, 5.1, cGlass, curtain, 0.55);
  B(0, -15.25, 11.75, 76.6, 0.24, 5.1, cGlassAlt, curtain, 0.42);
  // 3F前立面浅阳台通长玻璃栏板
  B(-13.4, 15.98, 11.75, 51.2, 0.14, 1.1, cRail, curtain, 0);
  B(28.0, 15.98, 11.75, 21.4, 0.14, 1.1, cRail, curtain, 0);
  // 3F右侧内退灰空间缺口（x: +12.6..+17.0，内壁嵌红砖）
  B(12.5, 14.55, 11.75, 0.64, 3.65, 5.1, cStone, stone);
  B(12.92, 14.5, 11.75, 0.18, 3.3, 5.1, cBrick, fired);
  B(17.1, 14.55, 11.75, 0.64, 3.65, 5.1, cStone, stone);
  B(14.8, 12.75, 11.75, 4.0, 0.24, 5.1, cLobby, curtain, 0.35);
  B(14.8, 15.85, 11.75, 3.9, 0.14, 1.15, cRail, curtain, 0);
  for (const sx of duo) {
    B(sx * 38.25, 0, 11.75, 0.24, 30.6, 5.1, cGlass, curtain, 0.48);
    mullionsZ(sx * 38.42, -15.2, 15.2, 11.75, 5.1, 6);
  }
  mullionsX(-38.6, 12.1, 15.42, 11.75, 5.1, 12);
  mullionsX(17.5, 38.6, 15.42, 11.75, 5.1, 5);
  mullionsX(-38.6, 38.6, -15.42, 11.75, 5.1, 14);

  // 4F楼板通长石材横带
  slabBand(-39.25, 39.25, -16.25, 16.25, 16.85, 1.0, stone, true, true, true, true);

  // 4F：偏左错位空中庭院 + 东侧超长通透幕墙（y: 17.85..22.85）
  B(-28.1, 15.25, 17.85, 21.0, 0.24, 5.0, cGlass, curtain, 0.52);
  B(13.3, 15.25, 17.85, 50.8, 0.24, 5.0, cGlass, curtain, 0.62);
  B(0, -15.25, 17.85, 76.6, 0.24, 5.0, cGlassAlt, curtain, 0.42);
  // 4F底部浅色栏板裙墙与前缘玻璃扶手
  B(-28.1, 16.02, 17.85, 21.0, 0.32, 0.85, cStone, stone);
  B(13.3, 16.02, 17.85, 50.8, 0.32, 0.85, cStone, stone);
  B(13.3, 16.02, 18.7, 50.8, 0.14, 0.55, cRail, curtain, 0);
  // 4F偏左空中庭院缺口（x: -17.4..-12.4，左内侧醒目红砖壁面）
  B(-17.4, 14.45, 17.85, 0.68, 3.85, 5.0, cStone, stone);
  B(-16.96, 14.4, 17.85, 0.2, 3.55, 5.0, cBrick, fired);
  B(-12.4, 14.45, 17.85, 0.68, 3.85, 5.0, cStone, stone);
  B(-12.84, 14.4, 17.85, 0.18, 3.55, 5.0, cBrick, fired);
  B(-14.9, 12.55, 17.85, 4.4, 0.24, 5.0, cLobby, curtain, 0.35);
  B(-14.9, 15.85, 17.85, 4.3, 0.14, 1.15, cRail, curtain, 0);
  for (const sx of duo) {
    B(sx * 38.25, 0, 17.85, 0.24, 30.6, 5.0, cGlass, curtain, 0.5);
    mullionsZ(sx * 38.42, -15.2, 15.2, 17.85, 5.0, 6);
  }
  mullionsX(-38.6, -17.8, 15.42, 17.85, 5.0, 5);
  mullionsX(-12.0, 38.6, 15.42, 17.85, 5.0, 12);
  mullionsX(-38.6, 38.6, -15.42, 17.85, 5.0, 14);

  // 5F重基准通长石材横带（全楼最厚实水平腰线，底部兼作中央空中庭院地面）
  slabBand(-39.25, 39.25, -16.25, 16.25, 22.85, 1.2, 6, true, true, true, true);

  // 5F-6F：中央两层通高红砖峡谷中庭 + 双翼错位 + 右端字牌实墙
  B(-4.15, 15.58, 24.05, 0.72, 1.72, 9.3, cStone, stone);
  B(3.75, 15.58, 24.05, 0.72, 1.72, 9.3, cStone, stone);
  // 中央峡谷左右两面标志性红砖内墙（贯通至屋顶女儿墙）
  B(-3.65, 11.75, 24.05, 0.28, 7.9, 10.45, cBrick, fired);
  B(3.25, 11.75, 24.05, 0.28, 7.9, 10.45, cBrick, fired);
  // 峡谷内退玻璃连廊、5F/6F栏板与顶部退进挑梁
  B(-0.2, 7.85, 24.05, 6.7, 0.24, 9.3, cGlassAlt, curtain, 0.45);
  B(-0.2, 15.5, 24.05, 6.8, 0.14, 1.2, cRail, curtain, 0);
  B(-0.2, 10.35, 28.45, 6.62, 5.1, 0.72, cStone, stone);
  B(-0.2, 12.82, 29.17, 6.62, 0.14, 1.15, cRail, curtain, 0);
  B(-0.2, 11.4, 33.42, 6.62, 7.2, 0.83, 0xc7bfb2, stone);

  // 5F幕墙（左翼全长 + 右翼中段）
  B(-21.6, 15.3, 24.05, 34.0, 0.24, 4.4, cGlass, curtain, 0.52);
  B(16.5, 15.3, 24.05, 24.8, 0.24, 4.4, cGlass, curtain, 0.48);
  B(0, -15.3, 24.05, 76.6, 0.24, 4.4, cGlassAlt, curtain, 0.4);
  B(-38.25, 0, 24.05, 0.24, 30.6, 4.4, cGlass, curtain, 0.45);
  B(38.25, -2.0, 24.05, 0.24, 26.6, 4.4, cGlass, curtain, 0.45);
  mullionsX(-38.4, -4.6, 15.46, 24.05, 4.4, 8);
  mullionsX(4.2, 28.8, 15.46, 24.05, 4.4, 6);
  mullionsX(-38.4, 38.4, -15.46, 24.05, 4.4, 14);
  mullionsZ(-38.42, -15.2, 15.2, 24.05, 4.4, 6);
  mullionsZ(38.42, -15.2, 11.2, 24.05, 4.4, 5);

  // 5F最右端标志性实墙石板与“学术交流中心”字牌
  B(34.2, 15.72, 24.05, 10.42, 1.36, 4.4, cSign, stone);
  B(38.92, 13.15, 24.05, 0.98, 3.78, 4.4, cSign, stone);
  lettering(34.2, 16.52, 26.15, '学术交流中心', 7.6, 1.0, cWhite, false, true);
  B(34.2, 16.46, 25.52, 6.8, 0.1, 0.14, 0xede8dc);

  // 6F楼板石材横带（于中央峡谷处断开，左右双翼齐平竖框外缘）
  slabBand(-39.25, -4.51, -16.25, 16.25, 28.45, 0.8, stone, true, false, true, true);
  slabBand(4.11, 39.25, -16.25, 16.25, 28.45, 0.8, stone, false, true, true, true);
  slabBand(-4.51, 4.11, -16.25, 7.8, 28.45, 0.8, stone, false, false, true, false);

  // 6F幕墙（左右双翼全长）
  B(-21.6, 15.3, 29.25, 34.0, 0.24, 4.1, cGlass, curtain, 0.45);
  B(21.6, 15.3, 29.25, 34.4, 0.24, 4.1, cGlass, curtain, 0.45);
  B(0, -15.3, 29.25, 76.6, 0.24, 4.1, cGlassAlt, curtain, 0.35);
  for (const sx of duo) {
    B(sx * 38.25, 0, 29.25, 0.24, 30.6, 4.1, cGlass, curtain, 0.4);
    mullionsZ(sx * 38.42, -15.2, 15.2, 29.25, 4.1, 6);
  }
  mullionsX(-38.4, -4.6, 15.46, 29.25, 4.1, 8);
  mullionsX(4.2, 38.6, 15.46, 29.25, 4.1, 8);
  mullionsX(-38.4, 38.4, -15.46, 29.25, 4.1, 14);

  // 屋顶通长石材挑檐（可积雪）
  slabBand(-39.25, -3.79, -16.25, 16.25, 33.35, 0.9, 6, true, false, true, true);
  slabBand(3.39, 39.25, -16.25, 16.25, 33.35, 0.9, 6, false, true, true, true);
  slabBand(-3.79, 3.39, -16.25, 7.8, 33.35, 0.9, 6, false, false, true, false);

  // 山墙及背立面建筑收口（双层石材转折边与背侧次入口雨篷）
  for (const sx of duo) {
    B(sx * 38.92, -14.8, 17.85, 0.72, 1.8, 5.0, cStone, stone);
    B(sx * 38.92, 14.8, 29.25, 0.72, 1.8, 4.1, cStone, stone);
    B(sx * 38.92, -14.8, 6.05, 0.72, 1.8, 4.8, cStone, stone);
  }
  B(0, -15.5, 4.35, 11.0, 2.2, 0.42, cMull);
  B(-5.2, -15.2, 0.22, 0.56, 1.6, 5.13, cStone, stone);
  B(5.2, -15.2, 0.22, 0.56, 1.6, 5.13, cStone, stone);

  // 屋顶铺装、女儿墙与设备格栅井（y: 34.25..35.75）
  // 左右双翼与后连体屋面（可积雪）
  B(-21.5, 0, 34.25, 34.8, 31.6, 0.22, cRoof, 5);
  B(21.3, 0, 34.25, 35.2, 31.6, 0.22, cRoof, 5);
  B(-0.2, -4.2, 34.25, 7.8, 23.2, 0.22, cRoof, 5);

  // 屋顶周边石材女儿墙（可积雪）
  B(-21.5, 15.95, 34.25, 35.2, 0.45, 0.65, cStone, 6);
  B(21.3, 15.95, 34.25, 35.6, 0.45, 0.65, cStone, 6);
  B(0, -15.95, 34.25, 78.2, 0.45, 0.65, cStone, 6);
  for (const sx of duo) {
    B(sx * 38.95, 0, 34.25, 0.45, 31.4, 0.65, cStone, 6);
  }
  B(-0.2, 7.55, 34.25, 7.2, 0.45, 0.65, cStone, 6);

  wuWingPlant(-18.66,-2.21,34.47,36.729,18.682,1,false)
  wuWingPlant(19.82,-2.44,34.47,23.352,18.994,0,false)
  for(let i of duo){
   B(4.013,1.906*i,34.497,2.264,1.681,1.427,0xb8bdbe,condenser)
   B(4.013,1.906*i,35.924,2.398,1.847,.148,0xd4d7d7,roof)
  }
}
// 沿局部 z 的斜压顶。只处理外皮，通行边界由内侧逐级收低的实墙提供。
function wuSlopingPanel(x,w,a,b,lo,hi,h,col,cap=col){
 const points=(z,y)=>[x-w/2,x+w/2].map(u=>{const [l,v]=dot(u,z);return [l,Y+y,v]})
 const [l,r]=points(a,lo),[u,v]=points(b,hi)
 const [p,q]=points(a,lo-h),[g,k]=points(b,hi-h)
 function plate(v,c){
  const [a,b,d]=v.map(p=>new T.Vector3(...p)),n=b.sub(a).cross(d.sub(a)).normalize()
  face(v,[n.x,abs(n.y)<.000001?0:n.y,n.z],c,6)
 }
 plate([l,u,v,r],cap)
 plate([p,q,k,g],col)
 plate([l,r,q,p],col)
 plate([v,u,g,k],col)
 plate([u,l,p,g],col)
 plate([r,v,k,q],col)
}
function fTower(){
 // 竣工实景中，深色木窗藏在浅色石楣后，灰砖两层短翼与红砖拱廊相接。
 const cGrey=0x71655d,cGreyHi=0x7a6f63,cGreyDk=0x53473f
 const cRed=0xb54f38,cRedHi=0xc2523a,cRedDk=0x9f432f
 const cAmber=0xdfb982,cSand=0xe4cfa9,cCream=0xf0e4cc
 const cWood=0x5c341e,cWoodHi=0x6b3e24,cGlass=0x303c45
 const cDark=0x231a18,cEave=0x46484d,cTile=0x4e5056
 const cDeck=0x8d9094,cPlant=0xc8c5bc,cPlantTop=0xd9d6cd
 const cDial=0x2e3136,cRim=0xd8b46a
 const litSeq=[0.78,0.22,0.68,0.18,0.86,0.32,0.74]

 // 八角切角棱柱：无顶底共面穿插
 function oct(y,h,w,d,ch,col,k=fired){
  let eps=Math.min(0.008,h*0.04),t=Math.min(0.65,ch*0.5),diag=ch*1.4142
  B(0,0,y,w-2*ch,d,h,col,k)
  for(let s of duo)B(s*(w-ch)*0.5,0,y,ch,d-2*ch,h,col,k)
  for(let sx of duo)for(let sz of duo){
   let ang=Math.atan2(sx,sz)
   B(sx*(w*0.5-ch*0.5-t*0.3536),sz*(d*0.5-ch*0.5-t*0.3536),y+eps,diag,t,h-2*eps,col,k,0,ang)
  }
 }

 // 内凹棕色木窗（fulltrue 增配横棂，capCol 选配窗楣石线）
 function win(x,y,ww,wh,lit,full=true,capCol=0){
  B(x,0.04,y+0.10,ww-0.26,0.08,wh-0.20,cGlass,pane,lit)
  for(let s of duo)B(x+s*(ww*0.5-0.11),0.12,y,0.22,0.26,wh,cWood,cornice)
  B(x,0.12,y+wh-0.20,ww,0.26,0.20,cWood,cornice)
  B(x,0.10,y+0.08,0.14,0.14,wh-0.24,cWoodHi,cornice)
  if(full)B(x,0.10,y+wh*0.56,ww-0.32,0.14,0.12,cWoodHi,cornice)
  if(capCol)B(x,0.14,y+wh,ww+0.18,0.28,0.22,capCol,cornice)
 }

 // 钟楼两边各三窗，背后的两层翼楼比此前短，留出向南北伸展的红砖拱廊。
 const wing=34.321,span=wing*.5,depth=12.584,rise=13.331
 at(0,9.5-depth*.5,0,()=>{
  cover(0,0,wing+.382,depth+.464)
  B(0,0,0,wing+.276,depth+.263,.775,cRed,fired)
  B(0,0,.772,wing+.324,depth+.325,.198,cSand,stone)
  B(0,0,.969,wing,depth,11.831,cGrey,fired)
  for(let [y,h,col,m] of [[5.414,.351,cAmber,.227],[7.026,1.226,cRedHi,.155],[11.817,.734,cRed,.172],[12.477,.243,cRedDk,.249]]){
   B(0,0,y,wing+m,depth+m,h,col,fired)
  }
  B(0,0,12.691,wing+.467,depth+.488,.237,cGreyDk,cornice)
  B(0,0,12.912,wing+.749,depth+.721,.243,cEave,cornice)
  B(0,0,13.145,wing+.254,depth+.257,.192,cTile,pantile)
  B(0,0,rise,wing-.259,depth-.259,.136,cDeck,roof)
  edges(wing,depth,(w,i)=>{
   B(0,-.182,rise+.079,w-(i%2?.743:0),.379,.243,cEave,roof)
   if(i%2===0)for(let j=0;j<46;j++)B((j-22.5)*.727,.256,12.664,.222,.223,.29,0x463834,6)
   const n=i%2?3:8,q=i%2?w/3:3.571
   for(let k=0;k<=n;k++){
    let x=(k-n*.5)*q
    if(i%2===0&&k===n/2)continue
    B(x,.036,.929,.437,.384,11.768,cGreyHi,fired)
    B(x,.146,.714,.58,.285,.266,cSand,stone)
   }
   for(let k=0;k<n;k++){
    let x=(k-(n-1)*.5)*q
    if(i%2===0&&abs(x)<3.077)continue
    win(x,2.265,1.916,2.937,litSeq[(k*3+i+1)%7],true,0)
    win(x,8.512,1.944,2.776,litSeq[(k*3+i+4)%7],true,cSand)
    B(x,.142,2.198,1.948,.273,.119,cSand,6)
    for(let j=-2;j<=2;j++){
     B(x+j*.576,.137,12.083,.341,.179,.17,cRedDk,fired)
     B(x+j*.576,.167,12.21,.217,.174,.064,cRedDk,fired)
    }
   }
   if(i===2){
    win(0,8.473,2.431,2.746,.493,true,cSand)
    B(0,.049,.037,2.822,.197,3.959,cGlass,pane,.578)
    B(0,.128,3.991,3.485,.397,.322,cSand,cornice)
    for(let x of [-1.387,0,1.387])B(x,.159,.034,.129,.131,3.952,cWood,6)
   }
  })
  for(let [x,z,w,d,h] of [[-9.328,-1.57,12.738,6.343,1.649],[11.616,-1.879,6.411,5.632,1.424]]){
   B(x,z,13.459,w,d,h,cPlant,stone)
   B(x,z,13.454+h,w+.16,d+.171,.186,cPlantTop,roof)
   B(x,z+d*.5+.018,13.794,w-.773,.126,h-.612,0x777874,screenWall)
   for(let j of [-1,0,1])B(x+w*j*.309,z+d*.5+.101,13.428,.187,.14,h,cPlantTop,6)
  }
  for(let j of duo)B(j*1.79,-3.837,13.463,2.254,1.91,.783,cPlant,6)
 })
 // 两面各两个砖拱，靠楼一跨的矮栏留三枚菱形花孔，外侧跨可穿行。
 const bay=3.534,th=.551,spring=3.03,arc=1.514
 for(let s of duo)at(s*(span+bay),5.752,0,()=>{
  cover(0,0,2*bay+.571,3.757)
  B(0,0,0,2*bay+.513,3.674,.116,0xd3cabe,stone)
  B(0,0,spring+arc-.053,2*bay+.577,3.729,.592,cRed,fired)
  B(0,0,spring+arc+.534,2*bay+.676,3.819,.143,cSand,stone)
  B(0,0,spring+arc+.676,2*bay+.82,3.988,.216,cEave,roof)
  for(let j of [-1,0,1])B(j*bay,0,spring+arc+.215,.53,3.866,.358,cRedDk,fired)
  for(let v of duo){
   let z=v*1.513
   for(let j of [-1,0,1]){
    const x=j*bay
    B(x,z,.088,th,.61,spring-.079,cRed,fired)
    B(x,z,.088,th+.134,.759,.808,cGreyHi,fired)
    B(x,z,.896,th+.19,.774,.143,cSand,stone)
    B(x,z,spring-.196,th+.094,.678,.192,cRedDk,fired)
   }
   for(let u of duo){
    let x=u*bay*.5
    at(x,z,0,()=>vault(bay-th,arc,.608,cRed,fired,9),spring)
    at(x,z+.313*v,0,()=>archTrim(bay-th,arc,.166,.148,cRedDk,fired,9),spring)
   }
  }
  const x=-s*bay*.5,z=1.517,pale=0xcbb899
  B(x,z,.064,bay-.509,.534,.477,cRedDk,fired)
  B(x,z,.534,bay-.477,.547,.146,pale,stone)
  B(x,z,1.251,bay-.451,.551,.133,pale,stone)
  for(let j of [-1,0,1]){
   let xc=x+j*.989
   for(let u of duo){
    B(xc+u*.404,z,.673,.224,.412,.595,pale,stone)
    for(let k of duo)B(xc+u*.255,z,k<0?.673:1.101,.226,.412,.164,pale,stone)
   }
  }
 })

 // 按正面照校正上收透视，塔宽约为翼楼的五分之一，塔尖约为两翼檐口的 2.4 倍。
 cover(0,10,7.026,8.134)
 cover(0,15.313,10.734,3.89)
 at(0,10,0,()=>{
// 照片中石阶两侧是连续斜收的砖台。中央五级踏步直达退进的木门。
  const w=6.944,d=8.032,ch=1.038,faceZ=d*.5,ww=w-2*ch
  at(0,faceZ+.05,0,()=>steps(3.713,2.316,1.042,5,0xe4d7c2))
  B(0,3.334,0,3.754,1.481,1.045,0xe1d5c1,stone)
  for(let s of duo){
   B(s*2.859,4.315,0,1.967,1.509,.785,cRed,fired)
   B(s*2.851,4.331,.775,1.994,1.559,.097,cSand,stone)
   for(let j=0;j<8;j++){
    B(s*2.037,4.19+j*.286,0,.287,.304,1.005-.132*j,cGreyHi,stone)
    B(s*(3.946+j*.186),3.69,0,.195,2.764,.733-.097*j,cRed,fired)
   }
   wuSlopingPanel(s*2.037,.363,4.018,6.435,1.192,.122,.136,cSand,cCream)
   at(s*3.792,3.693,s*H,()=>wuSlopingPanel(0,2.823,0,1.718,.89,.051,.114,cSand,cCream))
   // 侧墙向后接到近翼，角上留一条石线。
   B(s*4.031,1.407,0,.411,1.864,.753,cRed,fired)
   B(s*4.031,1.373,.746,.456,1.876,.112,cSand,stone)
  }
  // 留出木门上沿的亮窗和厚实的门洞。背面门停在短翼内墙前。
  B(0,-.728,0,ww,d-1.456,6.84,cGrey,fired)
  B(0,3.271,4.948,ww,1.502,1.88,cGrey,fired)
  for(let s of duo){
   B(s*(w-ch)*.5,0,0,ch,d-2*ch,6.842,cGrey,fired)
   B(s*1.799,3.303,0,1.271,1.434,6.844,cGrey,fired)
   B(s*1.799,3.948,.745,1.294,.254,.391,cSand,stone)
   for(let z of duo){
    let ang=Math.atan2(s,z)
    B(s*2.78,z*3.323,.009,1.476,.488,6.819,cGrey,fired,0,ang)
   }
   B(s*1.129,2.674,1.041,.139,.218,3.943,cWood,cornice)
   B(s*.549,2.688,1.039,1.019,.159,3.854,cWoodHi,6)
   B(s*.544,2.753,1.232,.804,.12,1.029,0x4b2b20,6)
   B(s*.544,2.825,1.292,.673,.066,.89,0x743e23,6)
   B(s*.544,2.764,2.522,.811,.083,1.442,0x27383e,pane,.227)
   B(s*.544,2.763,4.19,.912,.097,.521,0x4a5658,pane,.35)
   B(s*.163,2.861,2.065,.055,.087,.586,0xdaa954,6)
  }
  B(0,2.755,1.057,.101,.21,3.879,cWood,6)
  B(0,2.737,4.089,2.193,.201,.126,cWood,6)
  B(0,2.741,4.741,2.184,.196,.192,cWood,6)
  B(0,4.137,4.927,2.654,.653,.363,cSand,cornice)
  B(0,4.016,4.842,2.396,.572,.091,0x534332,6)
  // 两道灰砖塔身，三条浅色石带分别对齐门上、二层窗上和小窗下。
  oct(6.816,16.576,w,d,ch,cGrey,fired)
  for(let y of [6.753,12.018,19.08])oct(y,.414,w+.198,d+.198,ch+.044,cAmber,stone)
  const sill=23.122
  oct(sill,7.842,w-.04,d-.04,ch-.01,cRedHi,fired)
  for(let y of [26.866,27.539,28.528,29.568,30.549])oct(y,.295,w+.093,d+.093,ch+.033,cSand,stone)
  edges(w,d,(len,i)=>{
   const front=!i
   for(let s of duo){
    const x=s*(len*.5-ch-.131)
    if(i!==2)B(x,.048,1.034,.379,.204,5.721,cGreyHi,fired)
    if(i!==2)B(x,.048,7.166,.379,.204,4.851,cGreyHi,fired)
    B(x,.048,12.433,.379,.204,6.649,cGreyHi,fired)
    B(x,.048,19.491,.379,.204,3.643,cGreyHi,fired)
   }
   // 正面下排木窗两侧各两孔，上排连续三对纤细盲拱。
   function pair(x,y,h){
    for(let s of duo){
     let u=x+s*.247
     B(u,.053,y,.357,.134,h-.181,cGreyDk,fired)
     B(u,.061,y+h-.183,.262,.136,.113,0x453830,6)
     B(u,.071,y+h-.071,.145,.125,.067,0x453830,6)
     B(u+s*.222,.126,y-.031,.095,.154,h+.049,cGreyHi,fired)
    }
    B(x,.124,y,.096,.153,h+.032,cGreyHi,fired)
    B(x,.111,y-.052,1.068,.139,.095,cGreyHi,stone)
   }
   if(front){
    win(0,9.325,1.041,2.359,.597,true,cSand)
    B(0,.109,9.246,1.203,.307,.129,cSand,stone)
    for(let s of duo)pair(s*1.418,9.359,2.253)
   }
   for(let j=-1;j<=1;j++)pair(j*1.409,12.587,2.115)
   B(0,.072,14.806,4.257,.268,.144,cGreyHi,cornice)
   win(0,14.997,1.159,2.346,litSeq[i],true,cSand)
   B(0,.103,14.912,1.304,.337,.111,cSand,stone)
   B(0,.072,18.238,4.261,.265,.139,cGreyDk,cornice)
   B(0,.032,20.23,.611,.162,1.843,cGlass,pane,litSeq[i+1])
   for(let s of duo)B(s*.37,.129,20.129,.158,.217,2.073,0x80705c,fired)
   for(let j of [20.079,22.081])B(0,.156,j,.886,.275,.179,cSand,cornice)
   // 三扇红色拱龛在同一条檐线下，深色百叶之间是红砖垛。
   for(let j=-1;j<=1;j++){
    const x=1.423*j,y=23.109
    B(x,.084,y-.108,1.274,.384,.253,cAmber,cornice)
    B(x,.074,y+.137,1.264,.174,3.289,0xd48b60,fired)
    B(x,.16,y+.116,.607,.143,2.653,cDark,6)
    B(x,.163,y+2.733,.479,.149,.123,cDark,6)
    B(x,.162,y+2.855,.294,.145,.111,cDark,6)
    for(let k=0;k<9;k++)B(x,.232,y+.243+k*.262,.616,.097,.072,0x4a3933,6)
    for(let s of duo)B(x+s*.525,.217,y+.125,.32,.206,2.616,cRed,6)
    B(x,.223,y+3.336,1.215,.226,.182,cSand,6)
   }
   for(let j=-1.5;j<2;j++)B(j*1.423,.137,sill-.055,.187,.382,3.672,cRedDk,fired)
   B(0,.159,26.614,4.523,.464,.185,cRedDk,cornice)
   for(let j=-5;j<=5;j++){
    let dy=j*.246,sw=2*sqrt(1.932-dy*dy)
    B(0,.145,28.523+dy-.132,sw,.231,.267,cCream,cornice)
   }
   handClock(0,.363,28.523,1.061,cDial,cRim)
  })
  oct(30.922,.296,w+.184,d+.184,ch+.033,cAmber,stone)
  oct(31.181,1.144,w,d,ch,cSand,stone)
  oct(32.325,.309,w+.087,d+.087,ch,cCream,roof)
  B(0,0,32.535,w-1.653,d-1.63,.099,0x73746d,roof)
  edges(w,d,(len,i)=>{
   for(let k=-3;k<=3;k++)B(k*.617,.163,30.737,.248,.27,.218,cCream,cornice)
   B(0,.074,31.351,2.358,.119,.611,0xdbb98d,stone)
   B(0,.134,31.404,2.157,.098,.486,cSand,6)
   for(let s of duo)for(let x of [1.086,1.807]){
    B(x*s,.078,31.736,.496,.204,.292,cDark,6)
    B(x*s,.077,31.673,.322,.21,.418,cDark,6)
   }
  })
 })
}
// 一期平面图的两座学院楼均为东西长、南北窄。朝东吴门的窄面中开竖缝，
// 长面各层的内凹露台错开。航拍可见最上面一排竖框围着敞口机房。
function modernTower(x,z){
 const axis=z<0?1:-1,frame=0x334249,stoneLip=0xcdd2d0,shade=0x52636b,blue=0x377187
 const sill=9.156,step=4.408,deck=sill+step*10,crown=deck+5.361
 const light=(i,k,bias=.184)=>bias+((i*7+k*13+(axis+1)*2)%17)*.034
 at(x,z,0,()=>{
  cover(0,0,41.708,21.276)
  B(0,0,0,39.667,19.61,.151,0xb3b4b1,stone,-.856)
  B(0,0,.151,36.114,13.463,deck-.155,0x1e303b)
  // 短面正中内收，两侧的银边隔层朝里折回。
  for(let s of duo){
   B(18.461*s,0,.135,.226,15.944,deck-.143,0x1e3746)
   B(18.571*s,0,.147,.128,1.42,deck-.157,0x224155,curtain,.163)
   B(18.699*s,0,.148,.151,.171,deck-.156,frame)
   for(let j of duo){
    B(s*19.018,j*.743,.143,1.188,.138,deck-.145,0x353e46)
    B(s*19.732,j*9.414,.131,.189,.187,deck-.121,frame)
   }
  }
  for(let i=0;i<12;i++){
   const y=i===0?.148:i===1?4.634:sill+(i-2)*step
   const top=i===0?4.634:sill+(i-1)*step,h=top-y-.466
   for(let s of duo){
    B(s*18.537,0,top-.613,.62,1.711,.612,0x414b4e)
    for(let j of duo){
     B(s*19.716,j*5.107,y,.211,8.699,h, i<2?0x32545e:blue,curtain,light(i,3+s+j*2))
     if(i%2===0)B(s*20.126,j*.973,y,1.417,.51,h+.184,stoneLip,cornice)
     B(s*19.811,j*5.186,y+.041,.136,8.467,.19,0x476572)
    }
    if(i>0){
     B(0,s*5.64,top-.327,41.71,9.954,.327,stoneLip,cornice)
     B(0,s*5.58,top-.483,41.372,9.877,.161,shade)
     B(0,s*10.437,top-.444,41.283,.132,.081,0xffdfb3,bulb,.864)
    }else{
     // 面向水院的首层与二层共用通高幕墙，门上正对着一座小露台。
     for(let t of duo)B(t*19.795,s*5.354,top-.348,2.137,9.395,.348,stoneLip,cornice)
     if(s!==axis)B(0,s*9.605,top-.337,38.518,1.585,.337,stoneLip,cornice)
    }
    B(s*20.733,0,top-.421,.174,19.952,.091,0xffe9b8,bulb,.827)
   }
   B(0,0,top-.381,37.446,1.425,.378,shade)
  }
  for(let s of duo)for(let t of duo)for(let p of [2.279,4.021,5.761,7.502]){
   B(s*19.838,t*p,.129,.099,.089,deck-.158,0x34474d)
  }
  // 服务门嵌在西侧内退的玻璃墙上，给沿河车道留空。
  at(-19.881,0,-H,()=>{
   B(0,0,.135,3.433,.184,3.674,0x263e47,curtain,.318)
   B(0,.102,3.093,3.491,.101,.147,frame)
   B(0,.252,3.906,4.447,.839,.174,stoneLip,cornice)
   for(let i=-1;i<2;i++)B(i*1.483,.087,.127,.106,.142,3.811,frame)
   for(let i of duo)B(i*.141,.172,1.214,.066,.084,.798,0xbcc9cd)
  })
  // 每层留一个红砖内壁的露台。面向水院的一排和外排分别排布。
  function side(s){
   const ribbon=s===axis?[2,6,4,2,5,1,4,6,3,5]:[1,5,3,1,5,2,6,2,4,1]
   for(let i=0;i<10;i++){
    const y=sill+i*step,h=step-.468,k=ribbon[i],u=(k-3.5)*4.912
    for(let j of duo){
     const end=j*19.673,edge=u+j*2.381
     B((end+edge)/2,9.373,y,abs(end-edge),.207,h,i%3?0x335e71:0x356579,curtain,light(i+2,j+4))
     B((end+edge)/2,9.487,y+3.227,abs(end-edge),.09,.069,0x425963)
     B(u+j*2.244,8.742,y,.316,3.461,h+.161,stoneLip)
    }
    B(u,7.087,y,4.369,.229,h,0x22394b,curtain,.093)
    B(u-1.992,8.194,y,.191,2.131,h,0x984632,heritageBrick)
    B(u+2.018,8.173,y,.159,2.135,h,0x6a382a,heritageBrick)
    B(u,9.92,y,4.177,.117,1.102,0x4c7080,curtain,.058)
    B(u,9.923,y+1.089,4.182,.142,.079,frame)
    for(let r=1;r<8;r++){
     if(r===k||r===k+1)continue
     const p=(r-4)*4.912
     B(p,9.806,y,.235,1.046,h,0xc0c7c3)
     if((i+r)%3!==0)B(p-.52,9.637,y,.113,.531,h,0x566367)
    }
   }
   // 向水院一侧是两层通高的入口，另一面沿绿带开窗。
   if(s!==axis){
    for(let i=0;i<2;i++)B(0,9.265,.135+i*4.505,39.34,.179,4.068,0x345767,curtain,.45+i*.119)
    for(let i=-7;i<=7;i++)B(2.405*i,9.514,.132,.167,.504,sill-.581,frame)
    return
   }
   for(let t of duo){
    B(11.584*t,9.247,.137,16.117,.185,8.548,0x305364,curtain,t<0?.453:.312)
    B(11.607*t,9.349,.146,16.132,.126,.368,0x35444b)
    for(let i=0;i<7;i++){
     const u=t*(4.294+i*2.343)
     B(u,9.54,.144,i%2?.204:.144,.635,8.543,i%2?0xafb8b9:frame)
    }
    B(11.581*t,9.396,3.538,16.034,.119,.107,0x253b40)
    B(11.581*t,9.412,7.645,16.038,.139,.116,0x31454c)
    B(t*3.51,8.644,.129,.565,3.714,8.62,t<0?0x974331:stoneLip,t<0?heritageBrick:stone)
    B(t*3.791,9.681,.142,.167,.899,8.535,0x445860)
    B(t*1.958,8.525,4.023,.257,.318,.117,0xffecb8,bulb,.872)
   }
   B(0,7.037,.134,6.697,.281,8.632,0x203740,curtain,.591)
   B(0,7.273,4.971,6.717,.169,.114,frame)
   B(0,7.244,7.633,6.727,.144,.139,frame)
   B(0,7.243,3.294,6.766,.135,.187,frame)
   B(0,8.84,4.139,6.758,3.615,.377,0x3d4948,cornice)
   B(0,10.781,4.124,6.822,.374,.43,0x27363f,cornice)
   B(0,10.372,4.521,6.581,.098,1.246,0x7d9694,curtain,.027)
   B(0,10.413,5.728,6.62,.144,.076,0x3c454b)
   for(let i=-2;i<=2;i++){
    B(1.328*i,7.221,.153,.119,.146,3.255,frame)
    B(1.328*i,10.393,4.52,.042,.097,1.242,0x485357)
   }
   for(let t of duo)B(.174*t,7.325,1.046,.054,.127,.978,0xb4c4c0)
   B(0,9.567,.098,6.437,4.743,.102,0x8c9194,stone,-1.21)
   B(0,10.313,.201,5.107,1.361,.028,0x494a4a)
   // 苏大时景中北塔名字在门右侧草地上，按照片保留可辨的中文。
   if(axis>0){
    B(7.483,10.624,.176,6.071,.412,.749,0x353932)
    lettering(7.483,10.856,.789,'未来科创中心',5.627,.886,0xf4e3c3,false,true)
   }
  }
  for(let s of duo)at(0,0,s>0?0:PI,()=>side(s))
  // 顶层开敞的黑色机架和四边银框。白色冷凝机低于上缘。
  B(0,0,deck-.025,39.648,19.021,.124,0x777f83,roof)
  for(let s of duo){
   const y=deck+.074,h=crown-y-.345
   B(0,s*10.289,crown-.329,41.698,.694,.335,stoneLip,cornice)
   B(0,s*9.511,y,39.692,.16,h,0x26343b,52)
   B(0,s*9.513,y,39.618,.247,.514,frame)
   for(let i=-8;i<=8;i++)B(i*2.444,s*9.856,y,i%2?.142:.324,.814,h,i%2?frame:stoneLip)
   B(s*19.622,0,y,.167,19.118,h,0x25353b,52)
   B(s*19.656,0,y+.612,.189,19.27,.132,frame)
   B(s*19.673,0,y+3.339,.184,19.271,.157,frame)
   for(let t of duo){
    B(s*20.13,t*5.51,crown-.326,1.442,9.768,.333,stoneLip,cornice)
    B(s*20.048,t*.949,y,1.525,.559,h+.103,stoneLip)
   }
   B(0,s*6.239,deck+.14,32.31,.511,.521,0xa3a8ab,roof)
   for(let i=0;i<4;i++){
    const u=(i-1.5)*4.191
    B(u,s*4.428,deck+.094,3.47,2.855,1.327,0xb9c3c6,condenser)
    B(u,s*4.428,deck+1.416,3.541,2.937,.085,0xced5d3,roof)
    B(u,s*4.424,deck+1.494,1.671,1.626,.094,0x667278,screenWall)
   }
   B(s*13.147,0,deck+.083,7.162,10.603,2.784,0x879094,screenWall)
   B(s*13.147,0,deck+2.861,7.421,10.846,.182,0xc5cbc8,roof)
  }
 })
}
// 未来校区「教学中心」：六层错层折返灰框主楼、红砖竖向插板、退台双百叶机房与阶梯错位端面
function futureTeachingHall(){
 const slabGrey=0xc8cac5,slabBright=0xd8dad5,slabMid=0xb5b8b3,plinthCol=0x9a9ea0
 const trimDark=0x32373d,soffitDark=0x262c32,railCol=0x3c434a,railTop=0x2a3036
 const glassHi=0x264c5e,glassMid=0x214454,glassLow=0x1b3644,glassDeep=0x172d38
 const brickSun=0xaa543d,brickShade=0x934632,roofDeck=0x7f858a
 const stonePanel=0xd0d2cd,seamCol=0x8d9190,ventWhite=0xe5e7e2

 // 地面树障覆盖：79x33主体 + 入口前踏步平台（严守 x±39.5, z±16.5，台阶至 z18.6）
 cover(0,0,79,33)
 cover(-15.0,17.4,11.6,2.8)

 function boxX(x1,x2,z1,z2,y1,y2,col,kind=0,v=0){
  B((x1+x2)*.5,(z1+z2)*.5,y1,x2-x1,z2-z1,y2-y1,col,kind,v)
 }
 // 沿 X 向布设分段玻璃幕墙（确定性夜灯分布，无随机）
 function glassX(x1,x2,z,y1,y2,bays,col,seedOff,thick=.34){
  let bw=(x2-x1)/bays
  for(let i=0;i<bays;i++){
   let a=x1+i*bw,b=a+bw-.02
   let v=.14+((i*7+seedOff*5)%9)*.076
   boxX(a,b,z-thick*.5,z+thick*.5,y1,y2,tint(col,.96+(i%3)*.03),curtain,v)
  }
 }
 // 沿 Z 向布设端面分段玻璃幕墙
 function glassZ(x,z1,z2,y1,y2,bays,col,seedOff,thick=.34){
  let bd=(z2-z1)/bays
  for(let i=0;i<bays;i++){
   let a=z1+i*bd,b=a+bd-.02
   let v=.15+((i*5+seedOff*7)%9)*.074
   boxX(x-thick*.5,x+thick*.5,a,b,y1,y2,tint(col,.96+(i%3)*.03),curtain,v)
  }
 }
 // 沿 X 向外廊金属护栏（透空竖格栅+顶部扶手）
 function railX(x1,x2,z,y,h=1.02){
  boxX(x1,x2,z-.05,z+.05,y+.04,y+h-.08,railCol,screenWall)
  boxX(x1,x2,z-.07,z+.07,y+h-.08,y+h,railTop,cornice)
 }
 // 沿 Z 向端面露台护栏
 function railZ(x,z1,z2,y,h=1.02){
  boxX(x-.05,x+.05,z1,z2,y+.04,y+h-.08,railCol,screenWall)
  boxX(x-.07,x+.07,z1,z2,y+h-.08,y+h,railTop,cornice)
 }
 // 沿 X 向竖向深色结构肋/立挺
 function finsX(x1,x2,z,y1,y2,n,col=trimDark){
  for(let i=1;i<=n;i++){
   let x=x1+(x2-x1)*i/(n+1)
   boxX(x-.11,x+.11,z-.14,z+.14,y1,y2,col)
  }
 }

 //
 // 1. 地面台基、阴影勒脚与入口台阶平台 (y 0..0.45)
 //
 boxX(-38.6,38.6,-1.50,15.90,0,.45,plinthCol,stone)
 boxX(-36.8,36.8,-15.80,-1.52,0,.45,plinthCol,stone)
 boxX(-38.2,38.2,15.55,15.92,0,.16,trimDark)
 boxX(-36.4,36.4,-15.82,-15.48,0,.16,trimDark)
 // 主入口宽大三级石阶（z 15.90..18.60，不超 z20 且便于步行）
 boxX(-19.6,-10.4,15.90,17.00,0,.45,0xbdbbb5,stone)
 boxX(-19.8,-10.2,17.00,17.80,0,.30,0xb3b1ab,stone)
 boxX(-20.0,-10.0,17.80,18.60,0,.15,0xa8a7a1,stone)
 boxX(-20.0,-19.62,15.90,18.60,0,.48,slabMid,stone)
 boxX(-10.38,-10.0,15.90,18.60,0,.48,slabMid,stone)
 boxX(10.8,17.2,-16.42,-15.80,0,.28,0xb3b1ab,stone)

 //
 // 2. 内部深色实体核与六层主楼板（退让于所有凹口之内）
 //
 boxX(-34.2,34.2,-11.80,9.95,.45,29.60,soffitDark)
 // 五层中间主结构楼板 + 顶层主屋面板 (x -36.8..36.8, z -15.4..14.2)
 for(let [y1,y2] of [[4.85,5.45],[9.50,10.15],[14.30,14.95],[19.75,20.45],[24.50,25.15]]){
  boxX(-36.8,36.8,-15.40,14.20,y1,y2,slabMid,cornice)
 }
 boxX(-36.8,36.8,-15.40,14.20,29.05,29.75,roofDeck,roof)

 //
 // 3. 主立面 (+z，参照 234.jpg / 228.jpg 分层错位折返灰框与红砖竖板)
 //

 // --- 一层 F1 (y 0.45..4.85)：退凹落地外廊、深墨色幕墙与左偏双层挑空门厅 ---
 // 左侧外廊深墨玻璃与廊柱 (x -37.8..-18.3)
 glassX(-37.8,-18.3,13.40,.46,4.62,4,glassLow,1)
 boxX(-37.8,-18.3,13.30,14.20,4.62,4.84,trimDark)
 for(let cx of [-36.2,-30.4,-24.6,-19.6])boxX(cx-.26,cx+.26,14.65,15.18,.46,4.84,trimDark)
 // 右侧外廊深墨玻璃与廊柱 (x -11.2..37.8)
 glassX(-11.2,37.8,13.40,.46,4.62,8,glassLow,2)
 boxX(-11.2,37.8,13.30,14.20,4.62,4.84,trimDark)
 for(let i=0;i<8;i++){
  let cx=-9.2+i*6.45
  boxX(cx-.26,cx+.26,14.65,15.18,.46,4.84,trimDark)
 }
 // 主入口退凹双层门厅 (x -18.2..-11.8, y 0.45..9.48)
 boxX(-18.2,-11.8,11.35,11.60,.46,9.48,soffitDark)
 glassX(-18.0,-12.0,11.82,.46,9.48,3,glassDeep,9,.30)
 boxX(-18.0,-12.0,11.88,12.06,3.62,3.82,slabBright)
 for(let mx of [-17.85,-15.95,-14.05,-12.15])boxX(mx-.07,mx+.07,11.88,12.06,.46,3.82,slabBright)
 for(let hx of [-15.22,-14.78])boxX(hx-.03,hx+.03,12.06,12.16,1.25,2.05,0xd9cfa8)
 // 入口深色金属悬挑雨棚与底面暖光筒灯
 boxX(-18.05,-11.95,12.02,16.12,3.92,4.28,trimDark,cornice)
 boxX(-18.05,-11.95,12.02,16.16,4.28,4.36,0x5e666d,roof)
 for(let lx of [-16.3,-13.7])boxX(lx-.22,lx+.22,14.30,14.74,3.86,3.92,0xffeec4,bulb,.85)
 // 入口左侧竖向红砖端墙（贯通一二层，呼应 234.jpg 门厅左红砖）
 boxX(-18.42,-18.02,11.65,15.65,.46,4.84,brickShade,fired)
 boxX(-18.42,-18.02,11.65,15.65,4.85,5.44,trimDark)
 boxX(-18.42,-18.02,11.65,15.65,5.45,9.48,brickSun,fired)
 // 入口右侧通高浅灰折返框柱（自二层直落地面）
 boxX(-11.98,-11.18,11.65,16.08,.46,9.49,slabGrey,stone)

 // 北门雨篷下的黑色门框、侧面的窄立牌，以及朝大草坪的细格玻璃。
 B(-15,12.121,.461,.129,.161,3.171,0x2d3642)
 B(-15,13.481,.451,4.655,1.973,.028,0x424f52)
 B(-15,16.182,4.193,6.492,.228,.175,0x4e565c,cornice)
 B(-18.423,15.713,.465,.472,.181,9.026,0x914739,heritageBrick)
 B(-18.411,15.783,4.825,.491,.136,.164,0x313c3e)
 B(-10.325,14.441,.467,1.227,.292,2.513,0x233138)
 B(-10.325,14.606,.671,1.048,.117,2.073,0xdfdfc8,stone)
 for(let j=0;j<3;j++)B(-10.346,14.686,1.995+j*.163,j===2?.875:.64,.061,.076,0x349398)
 for(let [x,w,n] of [[-28.053,19.313,9],[13.303,48.813,22]]){
  B(x,13.623,.497,w,.183,.272,0x323d40)
  B(x,13.599,3.536,w,.149,.101,0x27373b)
  for(let j=1;j<n;j++)B(x+w*(j/n-.5),13.638,.509,.121,.185,4.084,0x293640)
 }
 // --- 二层 F2 (y 4.85..10.15)：左侧闭合灰框 + 右侧通长悬挑廊道 ---
 // 左侧二层闭合灰框 (x -38.8..-18.0)
 boxX(-38.8,-18.0,14.22,15.96,4.85,5.45,slabGrey,cornice)
 boxX(-38.6,-18.1,14.22,15.86,4.77,4.85,soffitDark)
 boxX(-38.8,-38.15,14.22,15.96,5.46,9.49,slabGrey,stone)
 boxX(-18.55,-17.95,15.66,15.96,5.46,9.49,slabGrey,stone)
 glassX(-38.10,-18.56,14.42,5.46,9.48,4,glassMid,3)
 railX(-38.12,-18.58,15.72,5.45)
 finsX(-38.10,-18.56,14.66,5.46,9.48,2)
 // 右侧二层通长悬挑带 (x -11.98..38.8)
 boxX(-11.98,38.80,14.22,16.08,4.85,5.45,slabGrey,cornice)
 boxX(-11.98,38.80,15.96,16.12,5.32,5.46,slabBright,cornice)
 boxX(-11.90,38.60,14.22,15.96,4.77,4.85,soffitDark)
 glassX(-11.15,38.15,14.42,5.46,9.48,8,glassMid,4)
 railX(-11.12,38.45,15.82,5.45)
 finsX(-11.15,38.15,14.66,5.46,9.48,5)

 // --- 三层 F3 (y 9.50..14.95)：左侧通廊 + 中右红砖凹槽 + 右侧最宽悬挑 ---
 // 左侧三层灰框带 (x -38.5..+1.5)
 boxX(-38.50,1.50,14.22,15.96,9.50,10.15,slabGrey,cornice)
 boxX(-38.30,1.40,14.22,15.86,9.42,9.50,soffitDark)
 boxX(-38.50,-37.88,14.22,15.96,10.16,14.29,slabGrey,stone)
 boxX(.78,1.48,14.22,15.96,10.16,14.29,slabGrey,stone)
 glassX(-37.85,.75,14.42,10.16,14.28,7,glassMid,5)
 railX(-37.85,.72,15.72,10.15)
 finsX(-37.85,.75,14.66,10.16,14.28,4)
 // 中右三层深退凹露台与红砖竖向侧壁 (x +1.5..+5.3)
 boxX(1.50,1.92,12.10,15.72,10.16,14.29,brickSun,fired)
 boxX(1.94,5.28,11.82,12.04,10.16,14.29,soffitDark)
 glassX(1.95,5.26,12.22,10.16,14.28,2,glassDeep,6,.30)
 boxX(1.50,5.30,12.10,15.70,9.50,10.15,slabMid,cornice)
 boxX(1.50,5.30,12.10,15.70,14.18,14.30,soffitDark)
 railX(1.98,5.24,15.52,10.15)
 boxX(5.30,6.02,12.10,16.38,10.16,14.29,slabGrey,stone)
 // 右侧三层大幅悬挑翼 (x +5.3..+39.45)
 boxX(5.30,39.45,14.22,16.38,9.50,10.15,slabGrey,cornice)
 boxX(5.30,39.48,16.26,16.42,10.00,10.16,slabBright,cornice)
 boxX(5.40,39.25,14.22,16.26,9.42,9.50,soffitDark)
 glassX(6.05,38.45,14.42,10.16,14.28,6,glassHi,7)
 railX(6.08,38.90,16.08,10.15)
 finsX(6.05,38.45,14.66,10.16,14.28,3)

 // --- 四层 F4 (y 14.30..20.45)：高挑主展层，左侧悬挑C框 + 红砖槽 + 60m通长玻璃带 ---
 // 左侧四层悬挑灰框 (x -39.3..-23.5)
 boxX(-39.30,-23.50,14.22,16.25,14.30,14.95,slabGrey,cornice)
 boxX(-39.30,-23.50,14.22,16.25,19.75,20.45,slabGrey,cornice)
 boxX(-39.10,-23.60,14.22,16.12,14.22,14.30,soffitDark)
 boxX(-39.30,-38.55,14.22,16.25,14.96,19.74,slabGrey,stone)
 boxX(-24.22,-23.52,14.22,16.25,14.96,19.74,slabGrey,stone)
 glassX(-38.52,-24.25,14.42,14.96,19.74,3,glassHi,8)
 railX(-38.50,-24.28,15.96,14.95)
 finsX(-38.52,-24.25,14.66,14.96,19.74,1)
 // 左侧四层竖向阴影槽与红砖侧壁 (x -23.5..-20.1)
 boxX(-23.50,-23.08,12.15,16.05,14.96,19.74,brickSun,fired)
 boxX(-23.06,-20.14,11.82,12.04,14.96,19.74,soffitDark)
 glassX(-23.05,-20.15,12.22,14.96,19.74,2,glassDeep,10,.30)
 boxX(-23.50,-20.10,12.15,15.65,14.30,14.95,slabMid,cornice)
 boxX(-23.50,-20.10,12.15,15.65,19.64,19.75,soffitDark)
 railX(-23.02,-20.18,15.45,14.95)
 // 右侧四层 60m 通长高挑玻璃带 (x -20.1..+38.8)
 boxX(-20.10,-19.35,12.15,16.18,14.30,20.45,slabGrey,stone)
 boxX(-19.34,38.80,14.22,16.18,14.30,14.95,slabGrey,cornice)
 boxX(-19.34,38.80,14.22,16.18,19.75,20.45,slabGrey,cornice)
 boxX(-19.34,38.84,16.06,16.22,20.30,20.46,slabBright,cornice)
 boxX(-19.25,38.65,14.22,16.06,14.22,14.30,soffitDark)
 glassX(-19.32,38.25,14.42,14.96,19.74,11,glassHi,11)
 railX(-19.30,38.45,15.90,14.95)
 finsX(-19.32,38.25,14.66,14.96,19.74,6)

 // --- 五六层 F5–F6 (y 19.75..30.06)：左翼 + 双层红砖大竖板 + 空中露台凹槽 + 右翼石材挂板与挑檐 ---
 // 填补四层凹槽上方五层露台底板 (x -23.5..-20.1)
 boxX(-23.50,-20.10,12.15,15.75,19.75,20.45,slabGrey,cornice)
 // 左翼五六层 (x -38.5..-14.2)
 boxX(-38.50,-14.20,14.22,15.80,24.50,25.15,slabGrey,cornice)
 boxX(-38.35,-14.25,14.22,15.68,24.42,24.50,soffitDark)
 boxX(-38.60,-10.20,14.22,15.96,29.05,29.62,trimDark,cornice)
 boxX(-38.80,-10.10,14.22,16.25,29.63,30.05,slabBright,roof)
 boxX(-38.50,-37.90,14.22,15.80,20.46,24.49,slabGrey,stone)
 boxX(-38.50,-37.90,14.22,15.80,25.16,29.04,slabGrey,stone)
 glassX(-37.88,-14.24,14.42,20.46,24.48,5,glassMid,12)
 railX(-37.85,-14.26,15.56,20.45)
 finsX(-37.88,-14.24,14.66,20.46,24.48,2)
 glassX(-37.88,-14.24,14.42,25.16,29.04,5,glassHi,13)
 railX(-37.85,-14.26,15.56,25.15)
 finsX(-37.88,-14.24,14.66,25.16,29.04,2)

 // 五六层标志性双层锈红砖大竖板 (x -14.2..-10.2)
 boxX(-14.20,-10.20,10.25,15.85,20.46,24.48,brickSun,fired)
 boxX(-14.22,-10.18,10.25,15.72,24.49,25.14,trimDark)
 boxX(-14.20,-10.20,10.25,15.85,25.15,29.04,brickSun,fired)

 // 五六层深退凹空中露台缺口 (x -10.2..-6.8)
 boxX(-10.20,-6.80,10.20,15.75,19.75,20.45,slabMid,cornice)
 boxX(-10.18,-6.82,10.02,10.24,20.46,24.48,soffitDark)
 glassX(-10.16,-6.84,10.44,20.46,24.48,1,glassDeep,14,.30)
 railX(-10.16,-6.84,15.55,20.45)
 boxX(-10.20,-6.80,10.20,14.65,24.50,25.15,slabMid,cornice)
 boxX(-10.18,-6.82,10.02,10.24,25.16,29.04,soffitDark)
 glassX(-10.16,-6.84,10.44,25.16,29.04,1,glassDeep,15,.30)
 railX(-10.16,-6.84,14.46,25.15)

 // 右翼五六层 (x -6.8..+39.45)
 boxX(-6.80,-5.95,10.30,16.12,20.46,29.60,slabGrey,stone)
 boxX(-5.94,39.25,14.22,16.22,24.50,25.15,slabGrey,cornice)
 boxX(-5.90,39.10,14.22,16.10,24.42,24.50,soffitDark)
 boxX(-6.90,39.25,14.22,16.24,29.05,29.62,trimDark,cornice)
 boxX(-7.00,39.50,14.22,16.48,29.63,30.06,slabBright,roof)
 // 五层右翼玻璃带 (x -5.9..+22.0)
 glassX(-5.92,22.02,14.42,20.46,24.48,5,glassMid,16)
 railX(-5.90,22.00,15.92,20.45)
 finsX(-5.92,22.02,14.66,20.46,24.48,3)
 // 五层右端浅灰石材实墙挂板（参照 228/234 形制分区；因照片铭牌为学术交流中心，此处不添加未确认文字）
 boxX(22.05,39.25,14.25,16.22,20.46,24.49,stonePanel,stone)
 for(let sx of [25.5,29.0,32.5,36.0])boxX(sx-.03,sx+.03,16.22,16.25,20.52,24.44,seamCol)
 boxX(22.10,39.20,16.22,16.25,22.44,22.50,seamCol)
 // 六层右翼通长玻璃幕墙与转角黑钢柱 (x -5.9..+38.6)
 glassX(-5.92,38.55,14.42,25.16,29.04,8,glassHi,17)
 railX(-5.90,38.85,15.92,25.15)
 finsX(-5.92,38.55,14.66,25.16,29.04,4)
 boxX(38.60,39.05,15.68,16.12,25.16,29.04,trimDark)

 //
 // 4. 东西两端面 (±x)：参照 261.jpg / 276.jpg 阶梯错位与转角幕墙
 //

 // --- 东端面 (-x，对应 261.jpg 前景右侧端面：前半段外挑、后半段内收、四层浅灰石板) ---
 // 前半段楼板挑出 (z -1.50..14.20)
 boxX(-38.80,-36.82,-1.50,14.20,4.85,5.45,slabGrey,cornice)
 boxX(-38.50,-36.82,-1.50,14.20,9.50,10.15,slabGrey,cornice)
 boxX(-39.30,-36.82,-1.50,14.20,14.30,14.95,slabGrey,cornice)
 boxX(-39.30,-36.82,-1.50,14.20,19.75,20.45,slabGrey,cornice)
 boxX(-38.50,-36.82,-1.50,14.20,24.50,25.15,slabGrey,cornice)
 boxX(-38.60,-36.82,-1.50,14.20,29.05,29.62,trimDark,cornice)
 boxX(-38.80,-36.82,-1.50,14.20,29.63,30.05,slabBright,roof)
 // 前半段转角玻璃与护栏 (x -38.10)
 glassZ(-38.10,-1.25,14.20,.46,4.84,2,glassLow,21)
 glassZ(-38.10,-1.25,14.20,5.46,9.48,2,glassMid,22)
 glassZ(-38.10,-1.25,14.20,10.16,14.28,2,glassMid,23)
 glassZ(-38.10,5.22,14.20,14.96,19.74,1,glassHi,24)
 glassZ(-38.10,-1.25,14.20,20.46,24.48,2,glassMid,25)
 glassZ(-38.10,-1.25,14.20,25.16,29.04,2,glassHi,26)
 railZ(-38.52,-1.30,14.20,5.45)
 railZ(-38.28,-1.30,14.20,10.15)
 railZ(-38.28,-1.30,14.20,20.45)
 // 东端面四层阶梯错位处浅灰实墙石板（直接呼应 261.jpg）
 boxX(-39.18,-38.02,-1.52,5.20,14.96,19.74,stonePanel,stone)
 boxX(-38.02,-36.22,-1.52,-1.12,14.96,19.74,stonePanel,stone)
 boxX(-39.21,-39.18,1.80,1.86,15.02,19.68,seamCol)
 // 阶梯错位转折面封口玻璃 (z -1.50, x -38.10..-36.20)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,31],[5.46,9.48,glassMid,32],[10.16,14.28,glassMid,33],[20.46,24.48,glassMid,34],[25.16,29.04,glassHi,35]]){
  glassX(-38.05,-36.22,-1.48,y1,y2,1,c,s,.28)
 }
 // 东端面后半段内收翼 (z -15.40..-1.52, x -37.25..-36.82)
 for(let [y1,y2] of [[4.85,5.45],[9.50,10.15],[14.30,14.95],[19.75,20.45],[24.50,25.15]]){
  boxX(-37.25,-36.82,-15.40,-1.52,y1,y2,slabGrey,cornice)
 }
 boxX(-37.30,-36.82,-15.40,-1.52,29.05,29.62,trimDark,cornice)
 boxX(-37.45,-36.82,-15.40,-1.52,29.63,30.05,slabBright,roof)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,36],[5.46,9.48,glassMid,37],[10.16,14.28,glassMid,38],[14.96,19.74,glassHi,39],[20.46,24.48,glassMid,40],[25.16,29.04,glassHi,41]]){
  glassZ(-36.20,-14.65,-1.60,y1,y2,2,c,s)
 }
 for(let ry of [5.45,10.15,14.95,20.45])boxX(-37.06,-36.96,-14.90,-1.62,ry+.05,ry+.96,railCol,screenWall)

 // --- 西端面 (+x，面向长拱廊侧，同构阶梯错位 + 五层石板转角延续 276.jpg) ---
 // 前半段楼板挑出 (z -1.50..14.20)
 boxX(36.82,38.80,-1.50,14.20,4.85,5.45,slabGrey,cornice)
 boxX(36.82,39.45,-1.50,14.20,9.50,10.15,slabGrey,cornice)
 boxX(36.82,38.80,-1.50,14.20,14.30,14.95,slabGrey,cornice)
 boxX(36.82,38.80,-1.50,14.20,19.75,20.45,slabGrey,cornice)
 boxX(36.82,39.25,-1.50,14.20,24.50,25.15,slabGrey,cornice)
 boxX(36.82,39.25,-1.50,14.20,29.05,29.62,trimDark,cornice)
 boxX(36.82,39.50,-1.50,14.20,29.63,30.06,slabBright,roof)
 // 前半段玻璃、五层转角石材板与护栏
 glassZ(38.10,-1.25,14.20,.46,4.84,2,glassLow,42)
 glassZ(38.10,-1.25,14.20,5.46,9.48,2,glassMid,43)
 glassZ(38.10,-1.25,14.20,10.16,14.28,2,glassHi,44)
 glassZ(38.10,-1.25,14.20,14.96,19.74,2,glassHi,45)
 glassZ(38.10,-1.25,4.20,20.46,24.48,1,glassMid,46)
 boxX(38.15,39.25,4.22,14.24,20.46,24.49,stonePanel,stone)
 boxX(39.25,39.28,9.20,9.26,20.52,24.44,seamCol)
 glassZ(38.10,-1.25,14.20,25.16,29.04,2,glassHi,47)
 railZ(38.52,-1.30,14.20,5.45)
 railZ(39.10,-1.30,14.20,10.15)
 railZ(38.52,-1.30,14.20,14.95)
 // 阶梯错位转折面封口玻璃 (z -1.50, x 36.20..38.10)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,48],[5.46,9.48,glassMid,49],[10.16,14.28,glassMid,50],[14.96,19.74,glassHi,51],[20.46,24.48,glassMid,52],[25.16,29.04,glassHi,53]]){
  glassX(36.22,38.05,-1.48,y1,y2,1,c,s,.28)
 }
 // 西端面后半段内收翼 (z -15.40..-1.52, x 36.82..37.25)
 for(let [y1,y2] of [[4.85,5.45],[9.50,10.15],[14.30,14.95],[19.75,20.45],[24.50,25.15]]){
  boxX(36.82,37.25,-15.40,-1.52,y1,y2,slabGrey,cornice)
 }
 boxX(36.82,37.30,-15.40,-1.52,29.05,29.62,trimDark,cornice)
 boxX(36.82,37.45,-15.40,-1.52,29.63,30.05,slabBright,roof)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,54],[5.46,9.48,glassMid,55],[10.16,14.28,glassMid,56],[14.96,19.74,glassHi,57],[20.46,24.48,glassMid,58],[25.16,29.04,glassHi,59]]){
  glassZ(36.20,-14.65,-1.60,y1,y2,2,c,s)
 }
 for(let ry of [5.45,10.15,14.95,20.45])boxX(36.96,37.06,-14.90,-1.62,ry+.05,ry+.96,railCol,screenWall)

 //
 // 5. 背立面 (-z，参照 261.jpg 教学中心南立面：通长四层玻璃带与红砖凹槽)
 //
 // 悬挑层间灰框与顶檐 (z -16.18..-15.42)
 boxX(-37.25,37.25,-16.12,-15.42,4.85,5.45,slabGrey,cornice)
 boxX(-37.25,-16.80,-16.15,-15.42,9.50,10.15,slabGrey,cornice)
 boxX(-12.60,37.25,-16.15,-15.42,9.50,10.15,slabGrey,cornice)
 boxX(-37.25,37.25,-16.22,-15.42,14.30,14.95,slabGrey,cornice)
 boxX(-37.25,37.25,-16.18,-15.42,19.75,20.45,slabGrey,cornice)
 boxX(-37.25,-12.80,-16.15,-15.42,24.50,25.15,slabGrey,cornice)
 boxX(-5.80,37.25,-16.15,-15.42,24.50,25.15,slabGrey,cornice)
 // 背立面顶部深色挑檐与压顶（在五六层凹槽处自然断开）
 boxX(-37.30,-9.80,-16.20,-15.42,29.05,29.62,trimDark,cornice)
 boxX(-5.90,37.30,-16.20,-15.42,29.05,29.62,trimDark,cornice)
 boxX(-37.45,-9.75,-16.42,-15.42,29.63,30.05,slabBright,roof)
 boxX(-5.95,37.45,-16.42,-15.42,29.63,30.05,slabBright,roof)

 // 背立面一层退凹外廊与次入口 (y 0.46..4.84)
 glassX(-36.00,36.00,-13.85,.46,4.64,6,glassLow,61)
 for(let i=0;i<6;i++){
  let cx=-30.0+i*12.0
  boxX(cx-.26,cx+.26,-15.18,-14.68,.46,4.84,trimDark)
 }
 boxX(11.0,17.0,-16.10,-13.95,3.85,4.18,trimDark,cornice)
 boxX(11.0,17.0,-16.14,-13.95,4.18,4.26,0x5e666d,roof)
 for(let dx of [11.2,16.8])boxX(dx-.12,dx+.12,-14.12,-13.95,.46,3.85,slabBright)

 // 背立面二层玻璃带与护栏 (y 5.46..9.48)
 glassX(-36.00,36.00,-14.62,5.46,9.48,7,glassMid,62)
 railX(-36.40,36.40,-15.86,5.45)

 // 背立面三层玻璃带 + 红砖折返凹槽（参照 261.jpg 前景左下三层红砖）
 glassX(-36.00,-17.05,-14.62,10.16,14.28,3,glassMid,63)
 railX(-36.40,-17.05,-15.88,10.15)
 boxX(-17.02,-16.58,-15.85,-12.35,10.16,14.29,brickSun,fired)
 glassX(-16.55,-13.02,-12.50,10.16,14.28,1,glassDeep,64,.30)
 boxX(-13.00,-12.40,-16.12,-12.35,10.16,14.29,slabGrey,stone)
 boxX(-16.55,-13.02,-15.60,-15.50,10.20,11.12,railCol,screenWall)
 glassX(-12.35,36.00,-14.62,10.16,14.28,6,glassMid,65)
 railX(-12.35,36.40,-15.88,10.15)

 // 背立面四层通长无间断玻璃带（呼应 261.jpg 连续四层横窗）
 glassX(-36.00,36.00,-14.62,14.96,19.74,8,glassHi,66)
 railX(-36.40,36.40,-15.92,14.95)
 finsX(-36.00,36.00,-14.84,14.96,19.74,4)

 // 背立面五六层双翼与双层红砖凹槽（参照 261.jpg 上部深退凹红砖墙）
 glassX(-36.00,-12.85,-14.62,20.46,24.48,3,glassMid,67)
 glassX(-36.00,-12.85,-14.62,25.16,29.04,3,glassHi,68)
 boxX(-36.40,-12.85,-15.88,-15.78,20.50,21.42,railCol,screenWall)
 boxX(-36.40,-12.85,-15.88,-15.78,25.20,26.12,railCol,screenWall)
 // 双层红砖侧壁与露台空隙 (x -12.8..-5.8)
 boxX(-12.80,-9.80,-15.85,-11.20,20.46,24.48,brickSun,fired)
 boxX(-12.82,-9.78,-15.72,-11.20,24.49,25.14,trimDark)
 boxX(-12.80,-9.80,-15.85,-11.20,25.15,29.04,brickSun,fired)
 glassX(-9.76,-6.22,-11.55,20.46,24.48,1,glassDeep,69,.30)
 glassX(-9.76,-6.22,-11.55,25.16,29.04,1,glassDeep,70,.30)
 boxX(-9.80,-6.20,-15.40,-11.40,24.50,25.15,slabMid,cornice)
 boxX(-9.76,-6.24,-15.55,-15.45,20.50,21.42,railCol,screenWall)
 boxX(-9.76,-6.24,-15.20,-15.10,25.20,26.12,railCol,screenWall)
 boxX(-6.20,-5.45,-16.12,-11.40,20.46,29.60,slabGrey,stone)
 // 西半部五六层玻璃带 (x -5.4..+36.0)
 glassX(-5.42,36.00,-14.62,20.46,24.48,5,glassMid,71)
 glassX(-5.42,36.00,-14.62,25.16,29.04,5,glassHi,72)
 boxX(-5.40,36.40,-15.88,-15.78,20.50,21.42,railCol,screenWall)
 boxX(-5.40,36.40,-15.88,-15.78,25.20,26.12,railCol,screenWall)
 finsX(-5.42,36.00,-14.84,25.16,29.04,2)

 //
 // 6. 屋顶女儿墙、一大一小退台百叶机房 (+4.8m 至 y34.80) 与露台设备
 //
 // 主屋面四周低女儿墙压顶 (y 30.06..30.58)
 boxX(-38.60,-10.20,15.65,16.15,30.06,30.56,slabGrey,roof)
 boxX(-6.80,39.25,15.85,16.35,30.06,30.56,slabGrey,roof)
 boxX(-37.25,-9.80,-16.28,-15.78,30.06,30.56,slabGrey,roof)
 boxX(-5.90,37.25,-16.28,-15.78,30.06,30.56,slabGrey,roof)
 boxX(-38.65,-38.15,-1.50,15.65,30.06,30.56,slabGrey,roof)
 boxX(38.75,39.25,-1.50,15.85,30.06,30.56,slabGrey,roof)
 boxX(-37.30,-36.80,-15.78,-1.50,30.06,30.56,slabGrey,roof)
 boxX(36.80,37.30,-15.78,-1.50,30.06,30.56,slabGrey,roof)

 // 南立面向东错开两间敞口机房，两间之间是屋顶检修道。
 wuWingPlant(13.731,-1.413,29.745,38.622,20.667,-1,true)
 wuWingPlant(-20.344,-1.685,29.745,21.313,19.957,0,true)
 boxX(-9.26,-6.08,-10.715,9.736,29.746,29.896,0x9ea3a4,roof)
 for(let x of [-34.686,35.057])boxX(x-.073,x+.073,-12.316,-12.16,29.746,35.57,ventWhite)
 boxX(-37.35,-32.11,-5.64,.873,29.736,31.13,0xbcbfbc,stone)
 boxX(-37.51,-31.91,-5.86,1.082,31.12,31.331,0xe4e3db,roof)
 railX(-32.2,32.491,11.96,29.76,1.08)
}
// The walkway roof clears the third-person follow camera as well as the avatar.
const wujiangLobby=4.24
// 一期公寓的外廊。跑道对面有四层较深的水青玻璃垂板，
// 草坪前的四号有五层浅玻璃。窗机藏在遮阳片后，晾衣架留在栏板内侧。
function mistDormGallery(len,n,face){
 const y0=wujiangLobby,F=3.14,floors=n===4?5:4,top=y0+floors*F
 const white=0xf5f6f2,alum=0xd6dcdb,metal=0x455661,shadow=0x354959
 const bay=(len-.195)/6,wallFace=n<=3?0xe3ecea:0xf1f0ec,active=n<=3
 const palette=[0,0x659f9e,0x548f8d,0x428d91,0x8eafb3,0xa2c3c2]
 const ridge=[0,0x9dc6c4,0x80b4b3,0x6fb3b2,0xb7d3d4,0xbdd5d4]
 const laundry=[0xf1e7ce,0xe4e8ea,0x547485,0xd6b687,0x87a3b6,0xa9b6a2,0xad5d54]
 const shift=(n*5+face*9)%7
 B(0,.769,y0-.107,len+.029,1.553,.251,white,cornice)
 B(0,.762,top-.128,len+.062,1.602,.201,white,cornice)
 for(let i=0;i<=6;i++){
  const x=(i-3)*bay
  B(x,.77,y0+.122,.194,1.57,top-y0-.24,white)
  if(i===6)break
  B(x+bay*.5,.531,y0+.135,.105,1.093,top-y0-.256,wallFace)
 }
 for(let j=0;j<floors;j++){
  const y=y0+F*j+.125
  if(j)B(0,.754,y-.256,len-.081,1.49,.256,white,cornice)
  // 磨砂栏板收在通高的竖肋后面，底部压一条细金属槽。
  B(0,1.437,y,len-.094,.104,.084,alum,cornice)
  B(0,1.431,y+.08,len-.122,.071,.888,palette[n],pane)
  B(0,1.434,y+.964,len-.112,.093,.096,ridge[n],pane)
  B(0,1.436,y+1.056,len-.073,.111,.043,0xdce0e1,cornice)
  // 近照里白色横向遮阳片露出多层薄边。首层阳台的吊楣与顶层齐宽。
  const shade=n<=3?.867:n===5?.71:.626,bottom=F-.249-shade
  B(0,1.38,y+bottom,len-.173,.074,shade,active?0x9fa9aa:0xb3bbbc)
  for(let k=0;k<5;k++)B(0,1.442,y+bottom+k*shade*.2,len-.173,.116,.111*shade,0xe1e6e7)
  B(0,1.449,y+bottom-.032,len-.17,.127,.052,alum,cornice)
  B(0,.977,y+bottom+.151,len-.225,.077,.056,0x8d9b99)
  for(let i=0;i<6;i++){
   const x=(i-2.5)*bay,g=(17*i+31*j+shift)%29
   B(x,1.475,y+.056,.045,.048,1.012,0x687c80)
   B(x,1.49,y+bottom,.039,.041,shade,0xc0c7c8)
   for(let s of duo){
    const rx=x+s*.26*bay
    // 分户门靠分隔板两侧，门边的墙垛在强光下依然可见。
    const v=(g+29+s*6)%29/29
    B(rx-s*.071,.075,y+.031,bay*.321,.169,2.148,tint(shadow,.86+.41*v),curtain,v)
    B(rx+s*.018,.158,y+.076,.053,.065,2.077,metal)
   }
   if(!active&&g%4!==0)continue
   const side=(i+j+n)%2?1:-1,xx=x+side*.3*bay
   const cloth=active?g%5!==0:g%4===0
   if(g%2===0||j===floors-1)B(xx,.63,y+1.802,.796,.423,.594,0xd8ded9,condenser)
   if(!cloth)continue
   // 伸缩晾衣架铰在隔墙上，近看能见剪叉和最外沿的两件衣物。
   const rx=x-side*.198*bay,w=bay*.183
   B(rx,1.076,y+1.409,w*1.372,.081,.057,metal)
   for(let s of duo){
    overheadBar(rx+s*w*.7,1.084,y+1.392,rx-s*w*.554,1.087,y+1.103,.041,0x3b444b)
   }
   B(rx+w*.23,1.15,y+.969,.344,.093,.472,laundry[(g+face)%7],cornice)
   if(g%4===1)B(rx-w*.264,1.167,y+.837,.229,.073,.608,laundry[(g+n+3)%7],cornice)
  }
 }
}

// 1、2、3 号上方的灰色浅坡四边收进，暗脊朝连廊内折。
// 屋脊和天沟由同一组角点定位，避免在斜视图中留下平顶端缝。
function wuCourtRoof(a,b,d,h,n,side){
 const x=(a+b)*.5,len=b-a,mid=-d*.53
 const low=h+.243,rise=n===4?.642:n>5?.491:.694,high=low+rise
 const l=a-.086,r=b+.086,back=-d-.092,front=.099,hip=d*.465
 const ridgeA=l+hip,ridgeB=r-hip
 const edge=0x8c989e
 B(x,mid,h+.095,len-.073,d*.876,.146,0x555f69,roofFelt)
 for(let z of [back+.061,front-.065])B(x,z,h+.086,len+.186,.157,.192,0xdfdfde,cornice)
 for(let u of [l+.064,r-.067])B(u,-d*.5,h+.075,.173,d+.192,.201,edge,6)
 const L=[ridgeA,high,mid],R=[ridgeB,high,mid]
 const c0=[l,low,back],c1=[r,low,back],c2=[r,low,front],c3=[l,low,front]
 function tile(points,nx,nz,col){
  const u=hypot(nx,1,nz),c=cos(A),s=sin(A)
  face(points.map(([i,y,j])=>{const [tx,tz]=dot(i,j);return [tx,Y+y,tz]}),[(nx*c+nz*s)/u,1/u,(nz*c-nx*s)/u],col,roof)
 }
 tile([c0,c1,R,L],0,-rise/(mid-back),0x86838a)
 tile([c1,c2,R],rise/hip,0,0x88878f)
 tile([c2,c3,L,R],0,rise/(front-mid),0x86848b)
 tile([c3,c0,L],-rise/hip,0,0x85818a)
 B(x,mid,high-.012,ridgeB-ridgeA+.22,.172,.094,edge,6)
 for(let [a0,b0]of [[c0,L],[c3,L],[c1,R],[c2,R]]){
  overheadBar(a0[0],a0[2],low+.026,b0[0],b0[2],high+.022,.083,edge)
 }
 // 浅色设备台在朝院的一侧，集热板独立朝南。
 const solar=(side===0&&[4,6,7].includes(n))||(side===2&&[1,2,3,5].includes(n))
 if(solar){
  let w=len*([4,6,7].includes(n)?.767:n===2?.511:.584),sx=x+(n===6?-.025:n===2?-.181:.077)*len
  let z=mid+(side?1:-1)*.493,count=n>3?10:8
  lineOf(count,w,(u,dx,i)=>{
   const top=high+.76
   B(sx+u,z,top,2.948,dx-.048,.098,0x354958,solarCollector,.224,side?-H:H)
   for(let t of duo){
    const v=z+t*.936,lo=low+.184,hi=top+(side?t:-t)*.206
    B(sx+u,v,lo,.086,.157,hi-lo,0xb4b9bb)
   }
  })
  for(let t of duo)B(sx,z+t*.936,high+.724+(side?t:-t)*.206,w+.009,.138,.094,0x8b969a)
 }else{
  for(let m=0;m<3;m++){
   let u=a+len*(.217+.263*m),z=back+.862
   B(u,z,h+.148,.339,.332,.634,0xd1d6d5)
   B(u,z,h+.784,.466,.428,.107,0xe5e5e2,cornice)
  }
 }
}
// 手绘总图上的线形棚架与停车带。三号南面的两条浅色棚顶可在航拍中对到，
// 其余按图中位置和长度做同组简化，不把棚下空间封成一排房间。
function wuResidenceShelters(){
 const pale=0xd8e0dd,steel=0x6e858b
 function coverWalk(x,z,a,w,d,clear){
  reserve(x,z,w+5.76,d+.78,a)
  rect(x,z,w+.386,d+.463,'#bec6bf',a,.246)
  at(x,z,a,()=>{
   const n=round(w/4.83)
   for(let s of duo){
    const v=s*(d*.5-.132)
    B(0,v,3.377,w,.168,.213,pale,6)
    for(let j=0;j<=n;j++){
     const u=(j/n-.5)*(w-.441)
     B(u,v,.017,.127,.147,3.489,steel)
     B(u,v,.009,.275,.257,.198,0x999f9e,stone)
     if(s>0)B(u,0,3.443,.128,d,.191,pale,6)
    }
    B(0,v*.504,3.522,w-.081,d*.469,.101,clear?0xd5dddb:0x88a7ad,6)
   }
   B(0,0,3.539,w,.263,.117,steel,6)
   lineOf(2,w*.72,(u)=>B(u,0,3.358,1.122,.223,.115,0xfff2cd,bulb,.63))
  })
 }
 // 北侧长棚与食堂前步行带平行，东头不占用去体育馆的路口。
 coverWalk(190.364,153.103,0,27.219,3.683,true)
 for(let dz of duo)coverWalk(146.716,231.168+dz*1.731,0,17.287,2.925,true)
 // 西北的白棚与一号公寓东侧灰棚分开。留出通向架空层的横向支路。
 for(let x of [52.083,56.281])coverWalk(x,259.672,H,25.636,3.777,true)
 coverWalk(115.52,287.495,H,16.86,4.149,false)
 for(let x of [102.844,142.19])coverWalk(x,-206.006,H,10.116,3.456,false)
 coverWalk(193.732,-115.924,0,11.816,3.186,false)
 function spaces(x,z,a,n){
  const w=n*2.156
  reserve(x,z,w+.67,4.396,a)
  rect(x,z,w+.53,4.257,'#91999a',a,.127)
  at(x,z,a,()=>{
   for(let k=0;k<=n;k++)rect(...dot((k-n*.5)*2.156,0),.109,3.97,'#ecead7',A)
   rect(...dot(0,-1.959),w,.109,'#ecead7',A)
   lineOf(n,w,u=>B(u,-1.412,.01,1.082,.211,.149,0xcebf85))
  })
 }
 spaces(175.372,298.645,0,6)
 spaces(156.498,298.659,0,6)
 spaces(265.118,-152.283,H,6)
 spaces(265.118,-126.21,H,6)
}

// 一期公寓的首层有通透活动室和架空穿堂。竖梃一直落到基座，
// 出入口开在侧边的玻璃墙内，主通道两端不横放门扇。
function wuDormLobby(x,w,z,n,face,door){
 const iron=0x43565d, warm=0xe7eae6
 at(x,z,0,()=>{
  const bays=max(2,round(w/2.16))
  B(0,0,.194,w-.08,.097,3.622,n<=3?0x335860:0x3b535c,curtain,.36+.098*n)
  B(0,.036,.282,w-.126,.07,1.258,n===4?0x658282:0x52757c,pane,.24)
  B(0,.061,2.939,w-.147,.081,.097,iron)
  B(0,.087,3.666,w+.042,.168,.109,warm,cornice)
  for(let j=0;j<=bays;j++){
   const u=(j/bays-.5)*(w-.107)
   if(door&&abs(u)<1.241)continue
   B(u,.062,.187,.099,.106,3.511,iron)
  }
  if(!door)return
  for(let s of duo){
   B(s*.657,.109,.196,1.293,.083,2.611,0x284a59,curtain,.61)
   B(s*1.304,.17,.156,.093,.143,2.766,iron)
   B(s*.074,.184,.197,.073,.077,2.643,iron)
   B(s*.194,.261,1.032,.049,.089,.716,0xc5ced0)
  }
  B(0,.161,2.748,2.72,.194,.144,iron)
  B(0,.372,.013,2.931,.874,.177,0xbabfba,stone)
  B(0,.943,.011,3.194,.356,.083,0xcdd0cc,stone)
  B(0,.199,3.122,1.1,.11,.282,0x416567)
  B(0,.263,3.201,.808,.027,.064,0xe2e6d5)
  if(n===3&&face===1&&w<6){
   // 三号公寓东向最北一格下方有白框顶篷和红色铺地。
   B(0,2.741,.014,3.22,3.756,.063,0xac5a4f)
   B(0,3.663,3.411,3.905,3.984,.112,0x566769,curtain,.196)
   for(let e of duo){
    B(e*1.906,3.673,3.27,.182,4.134,.369,warm,6)
    B(0,3.664+e*2.028,3.282,3.954,.176,.36,warm,6)
    B(e*1.793,5.548,.041,.148,.152,3.298,warm,stone)
   }
   B(0,3.682,3.409,.094,4.024,.165,warm)
   B(0,3.763,3.419,3.793,.166,.152,warm)
   B(0,3.878,3.305,1.516,.199,.089,0xffedc9,bulb,.85)
  }
 })
}

// 一期地面层。有玻璃的活动室退在外柱之后，穿堂口与庭院铺装对齐。
function wuFlatArcade(n,side,a,b,d,hand,through){
 const iron=0x43545a,white=0xf0f3ee,light=0xd3d9d8,glass=0x294858
 const ly=wujiangLobby-.205,mid=-d*.54
 const front=mid+d*.281,back=mid-d*.281,p=through
 const exposed=n===4&&side===0,awning=n===3&&side===1
 const green=n===5?0x577d7f:0x4c686f
 function pillar(x,z,w=.412){
  B(x,z,.02,w,.546,ly+.013,white,stone)
  B(x,z,.012,w+.154,.629,.236,0x989e9f,stone)
  B(x,z,ly-.246,w+.094,.634,.249,light,cornice)
 }
 function room(l,u,s){
  if(u-l<.74)return
  let span=u-l,x=(u+l)*.5,door=span>6.42||awning&&s>0
  B(x,mid,.028,span,front-back,.158+ly-.218,glass,curtain,.139+n*.052)
  B(x,mid,.017,span+.164,front-back+.305,.15,0x98a4a5,stone)
  at(x,front,0,()=>wuDormLobby(0,span,0,n,side,door))
  if(span>5.08)at(x,back,PI,()=>wuDormLobby(0,span,0,n,side,true))
  // 玻璃房的短边朝向通道。内侧保留气窗和水平暗框。
  at(s*p,mid,-s*H,()=>{
   B(0,.006,.105,front-back-.054,.179,ly-.166,exposed||n>=5?green:0x3c5b68,curtain,.537)
   B(0,.099,2.996,front-back,.084,.106,iron)
   B(0,.129,.118,front-back+.148,.179,.228,0xcdd4ce)
   for(let r of duo)B(r*d*.099,.112,.079,.084,.084,ly-.122,0x3e5359)
  })
  for(let r of duo){
   const v=s*(p+.212)
   pillar(v,r>0?-1.354:-d+.583)
  }
  if(span>6.52){
   const remote=s>0?u:l
   for(let r of duo)pillar(remote-s*.241,r>0?-1.354:-d+.583,.354)
   B(x,-1.389,ly-.194,span,.424,.237,0xdfe6e3,cornice)
  }
 }
 // 固定端的角部离开落地窗，留出一条可沿柱后穿过的窄廊。
 const left=a+(hand===1?3.12:.095),right=b-(hand===1?.095:3.12)
 room(left,-p,-1)
 room(p,right,1)
 if(awning){
  // 雨棚正下方是一条短红色铺装，和草地边的窄道相接。
  const u=(p+right)*.5
  B(u,4.947,.018,3.227,5.146,.056,0xa95c4c)
  for(let e of duo)B(u+1.694*e,4.937,.02,.137,5.091,.043,0xc8c8be,stone)
 }
 const tip=hand>0?a:b
 for(let z of [-1.381,-d+.697])pillar(tip+hand*.397,z,.324)
 for(let k of duo){
  B(0,mid+2.014*k,ly-.106,1.564,.341,.135,0xfff4ce,bulb,.79)
  B(k*(p-.151),mid,.025,.109,d-.427,.049,0x929c9e)
 }
 if(n===4||n===5||side===1&&n===2){
  // 落地玻璃与连桥之间的蓝、绿双桶缩在墙角，避开轴线。
  for(let i=0;i<2;i++){
   const x=hand*(p+.959+.556*i),z=-1.106
   if(x<left||x>right)continue
   B(x,z,.026,.452,.497,.738,i?0x508161:0x45688c)
   B(x,z,.746,.503,.568,.102,i?0x335541:0x243f5a)
   B(x,z+.261,.439,.166,.027,.148,0xe4e9dd)
  }
 }
}

// 院里长排的横窗在转角处被梯间切断。部分低扇外推，窗楣有一条细暗线。
function wuFlatBack(n,face,off,len,d,H0,F,count){
 const chalk=0xf1f0eb,mullion=0x3a4b51,shadow=0x385465
 const shift=(n*7+face*5)%11
 at(off,-d,PI,()=>{
  for(let j=0;j<count;j++){
   const y=H0+F*j,dx=(len-1.402)/(n>=6?10:12)
   B(0,.069,y+.957,len-1.278,.158,1.734,0x405b68,curtain,((j*7+n+face)%11)*.081)
   B(0,.135,y+2.089,len-1.311,.108,.092,mullion)
   B(0,.109,y+.868,len-.449,.349,.14,0xc8cecb,cornice)
   B(0,.089,y+2.709,len-.963,.281,.116,0xc0c7c4)
   // 只有几扇气窗打开，按开间分别处理，避免整排窗板泛白。
   for(let i=0;i<3;i++){
    let u=((i*4+shift+3*j)%10-4.5)*dx
    B(u,.211,y+1.07,dx*.557,.128,.949,tint(shadow,.95+i*.189),pane,(j+i)%3===0?.62:.032)
    if(i===2||(i+j+n)%3===0){
     const angle=.289+(shift%3)*.056
     B(u,.387,y+1.521,.963,dx*.565,.071,0x6e858b,overheadSteel,PI*.5-angle,H)
     B(u,.543,y+1.095,dx*.582,.063,.072,mullion)
    }
   }
   for(let s of duo){
    B(s*len*.284,.172,y+.92,.164,.196,1.857,chalk)
    B(s*(len*.5-1.179),.159,y,.861,.269,F-.018,0xe1e5e6,stone)
   }
  }
  B(0,.131,H0-.184,len+.027,.382,.281,chalk,cornice)
 })
}
function wuDormShaft(x,z,h,floors,n,index){
 const frame=0xf1f0e9,edge=0xb5bfbd,iron=0x425864
 const width=n>=6?5.218:n===4?6.039:5.552,depth=n===5?3.219:3.55
 const west=index===0||index===3,front=depth*.5
 at(x,z,PI,()=>{
  B(0,0,.013,width,depth,h+.651,frame)
  B(0,.006,.015,width+.074,depth+.136,.269,0x9da59e,stone)
  for(let j=0;j<floors;j++){
   const y=wujiangLobby+j*3.14,stretch=(j+n+index)%3
   for(let k=-1;k<=1;k++){
    // 竖窗有一列在楼层间换位，有时两格在平台前连在一起。
    let u=k*width*.324+(j%2?-.229:.105),w=k===stretch-1?1.271:.916
    B(u,front+.031,y+.069,w,.139,2.927,0x415e6b,curtain,((j+3*k+n+9)%7)*.127)
    B(u,front+.093,y+1.732,w+.047,.063,.085,iron)
    if(k===stretch-1){
     B(u,front+.136,y+.081,w-.126,.126,.614,0x789294,screenWall)
     B(u,front+.171,y+.66,w,.151,.073,iron)
    }
   }
   B(0,.082,y-.06,width+.118,depth+.301,.141,edge,cornice)
   for(let s of duo){
    const v=front-.726
    B(s*(width*.5+.017),v,y+.167,.162,1.001,2.746,0x3f5c6d,curtain,(n+j)*.167%1)
    B(s*(width*.5+.083),v,y+1.727,.067,1.053,.091,iron)
   }
  }
  if((n+index)%3===0){
   B(-.493,front+.037,.161,1.681,.169,2.508,0x3d4649,curtain,.282)
   B(-.492,front+.249,2.764,1.981,.745,.123,edge,6)
   B(-.492,front+.265,.012,2.018,.59,.157,0x9fa69f,stone)
   B(.677,front+.065,1.059,.354,.092,.693,0x816147)
  }else{
   B(0,front+.053,3.281,width-.399,.141,.097,0x949d9a)
   B(west?.99:-.99,front+.066,1.946,.606,.103,.466,0x475d67,screenWall)
  }
  B(0,0,h+.538,width+.433,depth+.46,.242,0xf4f6f1,6)
  B(0,0,h+.779,width+.452,depth+.483,.093,0x798485,6)
  B(0,0,h+.868,width-.179,depth-.329,.099,0xe7ebea,roof)
  for(let k of duo){
   B(k*.721,.11,h+.921,.673,.751,.442,0x98a4a5,screenWall)
   B(k*.721,.109,h+1.361,.767,.822,.102,frame,cornice)
  }
 })
}
// 同批院景中的树池有围沿和木撑，花丛前的步道由两三级踏面接平。
// 乔木仍在总图原位。各组花台的分段与株数按有树、无树的角落分别概括。
function wuDormGarden(v,l,j,n){
 const lime=0xd5dbd2,pale=0xe8ebe4,steel=0x707b78,wood=0x826445
 const q=l*.5,treeHere=(n+j)%3!==2
 const raised=(2*n+j)%4<2,pink=(j+n)%4===1||n===4&&j===2
 const edge=raised?.411:.24
 // 矮墙的压顶比墙体略宽，朝向穿堂的一侧给人留出台阶。
 function kerb(x,z,w,d,h=edge){
  B(x,z,.021,w,d,h-.065,lime,stone)
  B(x,z,h-.057,w+.061,d+.062,.074,pale,cornice)
 }
 function bed(x,z,w,d,bloom){
  B(x,z,.051,w,d,.282,0x4b7354,2)
  let m=ceil(max(w,d)/1.132)
  lineOf(m,w>d?w:d,(u,p,i)=>{
   const v=(2*i+n+3*j)%5,r=.161+.052*v
   const a=x+(w>d?u:0),b=z+(w>d?0:u)
   B(a,b,.298,w>d?p*.984:w*.841,w>d?d*.877:p*.991,r,v%2?0x5a8a53:0x658e5f,2)
   if(bloom&&i!==m-1){
    B(a-.168,b+.121,.258+r,.376,.414,.216,i%2?0xc34d70:0xdb768d,2)
    B(a+.108,b-.106,.312+r,.356,.272,.163,i%3?0xae4865:0xde9b98,2)
   }
  })
 }
 at(v,v,0,()=>{
  if(raised){
   B(0,0,.009,l-.202,l-.219,.337,0xc5cbc3,stone)
   // 台地切到树池左下角，三级短阶不挡中央的十字通道。
   for(let i=0;i<3;i++)B(.256,q+.658-i*.339,.014,l*.574,.365,.111*(1+i),i===1?0xc6cbc4:0xdaddd4,stone)
   const w=(l-l*.574)*.5
   for(let k of duo)kerb(k*(q-w*.5)+.129,q-.095,w-.261*k,.192)
   kerb(q-.095,.14,.179,l-.411)
  }else{
   B(0,0,.013,l,l,.093,0xb2bbaa,stone)
   kerb(.117,q-.139,l-.328,.229,.24)
  }
  kerb(-q+.079,0,.212,l+.062)
  kerb(0,-q+.098,l-.074,.191)
  const reach=treeHere?min(1.218,l*.187):l*.326
  bed(-q+reach*.5+.237,.184,reach,l-.736,pink)
  bed(reach*.56,-q+.694,l-reach-.838,.988,!pink&&j%2===1)
  if(!treeHere){
   // 无乔木的角落保留长条花台和白石坐沿。
   kerb(-q+reach+.327,.332,.356,l-.82,.548)
   for(let e of duo)B(-q+reach+.426,.313+e*.077,.558,.411,l*.529,.094,0x916a53)
   return
  }
  const a=min(1.338,l*.186),g=raised?.635:.408
  at(.17,-.11,0,()=>{
   B(0,0,.103,2*a-.023,2*a-.043,g-.161,0x76695b,stone)
   for(let s of duo){
    kerb(0,a*s,a*2+.11,.119,g)
    kerb(a*s,0,.11,a*2-.104,g)
   }
   B(0,0,g-.092,a*1.791,a*1.74,.073,0x69815e,2)
   const y=1.859+(j%2)*.207
   for(let i=0;i<3;i++){
    let t=i*TAU/3+.201*j,u=cos(t),b=sin(t)
    overheadBar(u*a*.962,b*a*.962,g-.034,u*.24,b*.24,y+.137,.082,wood)
    B(u*a*.886,b*a*.886,g-.026,.113,.12,.228,steel)
   }
   B(0,0,y-.091,.645,.637,.142,0x4b483e)
  })
 })
}
// Students' courts at Wujiang. The ends of one bar face the balconies of the
// next in elevation. The gap between them is an inhabited stair and bridge.
// 校方航拍显示跑道西面有两条栽植带，三号楼前的便道从树间折进雨篷。
// 绿篱避开两处球场网门，另外几栋的棚下车辆和树木按图中疏密概括。
function wuFlatGround(n,r){
 const saved=seed
 function strip(x,z,w,d){
  const dark=0x507d49
  B(x,z,.013,w,d,.285,dark,2)
  const m=max(2,ceil(max(w,d)/1.532))
  lineOf(m,max(w,d),(u,k,j)=>{
   B(x+(w>d?u:0),z+(w>d?0:u),.245,w>d?k*.988:w*.892,w>d?d*.941:k*.983,.166+((3*j+n)%5)*.059,j%3===0?0x659551:0x77a450,2)
  })
 }
 function grove(x,z,h,c,square=false){
  if(square){
   B(x,z,.015,2.733,2.735,.194,0xbdc5b9,stone)
   B(x,z,.192,2.451,2.452,.085,0x6d8e58,2)
  }
  wuBracedTree(x,z,h,c)
 }
 function bikes(x,z,a,num){
  const colors=[0xe7b83c,0x6a8f97,0x34565a,0xa57356,0xaeb8b6,0xb7d8db]
  at(x,z,a,()=>{
   for(let j=0;j<num;j++){
    const u=1.061*j,v=.227*(j%2)
    parkedCycle(u,v,H+.081-.061*j,colors[(3*n+j)%6],j===1)
    B(u-.466,-.27,.041,.065,2.431,.028,0xebe7d8)
   }
  })
 }
 if(n===1){
  // 两道白棚与灰棚之间留出东西穿行口。自行车只放在棚端。
  bikes(-33.862,-9.78,H,3)
  bikes(-29.761,-20.717,H,2)
  bikes(29.47,14.392,H,3)
  strip(-24.461,-12.244,1.117,13.7)
  strip(24.574,12.367,1.154,15.901)
  for(let j=0;j<3;j++)grove(-r-4.483,-18.21+6.347*j,6.679+.33*j,.334+.11*j)
  for(let s of duo)strip(s*11.862,25.048,13.238,1.397)
 }else if(n===2){
  // 楼东的步道很窄，树池沿北口向西转，通向球场的小门留空。
  for(let s of duo){
   strip(s*12.409,-22.265,14.442,1.048)
   for(let j=0;j<2;j++)grove(s*(7.331+j*9.456),-24.841,6.867+.471*j,.376+.129*j,true)
  }
  strip(-24.335,11.521,1.692,12.634)
  grove(-26.644,6.33,7.223,.374,true)
  grove(-26.638,14.897,6.679,.632,true)
 }else if(n===3){
  // 红铺接入白框雨篷，清除两侧低矮植物之间的短段。
  for(let [j,v] of [-16.864,-10.865,5.138,11.387,17.692].entries())
   grove(23.568,v,6.577+(j%3)*.453,.273+.079*j)
  strip(21.998,-14.631,1.035,11.559)
  strip(22.124,12.103,.981,16.917)
  strip(-23.441,-11.815,1.477,13.867)
  for(let s of duo)strip(3.121+s*9.847,-23.431,11.295,1.154)
  bikes(-19.343,24.519,0,3)
  bikes(-8.689,27.821,0,2)
 }else if(n===4){
  // 南面是大片低草坪，树集中在檐前和两端的架空柱附近。
  for(let [j,x] of [-17.957,-7.517,7.227,14.292].entries())
   grove(x,r+3.638+(j%2)*.677,6.171+(j%3)*.693,.341+.082*j)
  strip(-22.613,-11.697,1.233,14.661)
  strip(22.782,12.258,1.262,14.985)
 }else if(n===5){
  for(let s of duo)strip(9.793*s,21.431,10.894,1.641)
  grove(-12.671,23.425,6.722,.447)
  strip(-9.786,-20.495,11.468,.917)
 }else if(n===6){
  for(let s of duo)strip(11.373*s,-21.796,14.867,1.366)
  strip(22.174,12.218,.842,14.146)
  strip(22.169,-12.311,.817,14.846)
  grove(-8.721,-24.136,7.196,.336)
 }else{
  // 七号东北角开敞，草地和短篱沿阳台外侧折回。
  strip(15.683,-9.19,1.173,9.596)
  strip(9.485,-16.516,11.131,1.529)
  strip(8.917,8.462,7.721,.901)
  for(let s of duo)strip(10.577*s,20.029,10.571,1.298)
 }
 seed=saved
}

function lakeCourt(n){
 const north=n===4||n>5,half=n===7,floors=north?5:4,groundH=wujiangLobby,F=3.14,h=groundH+floors*F
 const r=[0,21.4,20.7,20.46,19.86,17.88,19.54,17.91][n]
 const depth=2*r*.189+.26,walk=depth-1.52,gap=2*r*[0,.116,.094,.092,.142,.115,.081,.118][n]
 const hand=n===2||n===6?-1:1
 const body=0xe8ecea,white=0xf6f7f3,metal=0x535f68
 const deck=0x737d85
 const grass=n===7?'#95bc71':'#88ae6d'
 const paint=(x,z,w,d,c,corner=0)=>rect(...dot(x,z),w,d,c,A,corner)
 reserve(X,Z,2*r+2.82,2*r+2.82,A)
 const inner=r-depth
 paint(0,0,r*2+2.6,r*2+2.6,half?grass:'#c8cdc9',1.02)
 paint(0,0,2*inner,2*inner,'#d5d9d3',.67)
 // 通道在庭院中相交。保留图上的两条轴线，转角花池落在轴线以外。
 for(let j=0;j<4;j++)at(0,0,H*j,()=>{
  let l=inner-5.438,v=(inner+.428)/2
  paint(v,v,l,l,grass,.64)
  if((n+j)%3!==2)tree(v+.17,v-.11,5.46+(n+j)%3,.16+((7*j+11*n)%21)/25,{crown:.74})
  wuDormGarden(v,l,j,n)
  const depthToPath=[
   [],[34.92,36.387,33.25,48.5],[33.27,23.35,30.04,36.21],
   [32.173,29.34,28.45,30.62],[26.55,26.85,26.38,32.4],[26.95,20.3,23.21,20.32],
   [26.46,31.14,27.55,20.67],[26.96,20.4,23.27,20.22]
  ][n][j]
  paint(0,depthToPath*.5,half&&j===1?3.12:4.84,depthToPath,'#dadbd4',.33)
  if(depthToPath>r+2.8)reserve(...dot(0,(r+depthToPath)/2),6.52,depthToPath-r+.32,A)
 })
 if(half){
  tree(r-3,-r+3,8.54,.45)
  tree(r-5.5,-4.87,5.33,.33,{crown:.67})
  paint(r-4,2.66,6.8,.49,'#83988a')
 }
 wuFlatGround(n,r)
 const mark=[0,1,1,1,0,3,1,3][n]
 // 阴角连桥的玻璃顶层、下方实心白栏和山墙的通高窄梯窗是三个不同的面。
 function endPanel(face,x,dir){
  const index=(face+dir+4)%4
  at(x,-depth*.5,dir*H,()=>{
   const stripe=depth*(n>5?.136:n===4?.233:.253),tx=dir*(depth-stripe)*.5
   const m=-dir*stripe/2,w=depth-stripe,base=groundH-(n===4?.934:n===5?.676:.476)
   // 外墙在玻璃底座之前收脚，最下层可看到转角立柱。
   B(m,.06,base,w+.018,.371,h-base+.273,0xebedeb,n===5?50:wall)
   B(m,.04,base-.061,w+.042,.441,.072,0x939b9b,cornice)
   B(0,.116,h+.171,depth+.113,.372,.132,0x919596,cornice)
   B(tx,.018,groundH-.413,stripe,.406,h-groundH+.589,0x304658,curtain,.346)
   B(tx,.067,groundH-.523,stripe+.144,.666,.205,0xd9dcda,cornice)
   B(tx,.239,groundH-.281,.076,.123,h-groundH+.483,0x52616b)
   for(let j=0;j<floors;j++){
    let y=groundH+j*F,alternate=(j+face+n)%3
    B(tx,.236,y,stripe,.118,.111,0x4b5d66)
    B(tx,.236,y+1.521,stripe,.105,.074,metal)
    if(n<=5)B(tx+dir*.218,.261,y+.086,stripe*.413,.079,.722,alternate===0?0x91a6a6:0x435260,screenWall)
    if(n<5){
     const ox=m+(j%2?-.147:.173)*w
     B(ox,.253,y+.02,.154,.064,F-.056,0xd5dbdc,cornice)
     B(m,.256,y+F-.009,w-.112,.027,.021,0xc7cece)
    }
   }
   B(dir*(depth*.5-stripe),.242,groundH-.345,.127,.147,h-groundH+.571,0xc1c5c7,cornice)
   if(index===mark){
    const hor=n===2||n===6
    const x0=hor?m:-dir*(depth*.5-1.184)
    const label='①②③④⑤⑥⑦'[n-1]+'号公寓'
    const span=hor?4.377:3.517,y=hor?h-1.872:h-2.011,g=hor?.991:.869
    // 竖排与横排均以浅色浮字配暗边，背光时仍然可读。
    lettering(x0+.064,.318,y-.067,label,span,g,0x4c5357,!hor)
    lettering(x0,.351,y,label,span,g,0xf9f8f4,!hor)
   }
  })
 }
 function stairLink(x,face){
  const w=gap+.119
  at(x,-depth*.476,0,()=>{
   const depthLink=depth*.562,zf=depthLink*.5
   B(0,0,.018,w+.11,depthLink+.21,.109,0xc2cac8,stone)
   for(let j=0;j<3;j++){
    const y=groundH+j*F
    B(0,0,y-.237,w,depthLink,.286,0xd2d7d4,cornice)
    B(0,-.648,y+.023,w-.135,.173,2.913,0x273947,curtain,.493+j*.089)
    for(let s of duo){
     const z=s*zf
     B(0,z,y-.155,w,.188,1.319,0xf2f3f1,cornice)
     B(0,z,y+1.146,w+.051,.239,.071,0xbfc7c8)
    }
   }
   // 只有最高一层或两层是封闭的玻璃体，雨篷和底下的通道留空。
   let y=groundH+F*3
   B(0,.023,y-.192,w-.052,depthLink+.152,h-y+.125,0x294253,curtain,.221+n*.051)
   for(let s of duo){
    const z=s*(zf+.143)
    for(let i=-1;i<=1;i++)B(i*w*.233,z,y-.228,.061,.162,h-y+.181,0x3e4d57)
    for(let j=0;j<floors-3;j++){
     B(0,z,y+F*j-.171,w,.138,.123,0x2f404e)
     B(0,z,y+F*j+1.31,w,.112,.057,metal)
    }
   }
   B(0,0,h-.117,w+.129,depthLink+.534,.186,0x586777,cornice)
   B(0,0,h+.051,w+.207,depthLink+.393,.121,0xa8b0b5,roof)
   B(0,.636,groundH-.332,1.25,.317,.118,0xffedc9,bulb,.868)
   // 内檐下的横梁把立柱与连接板接起来。
   for(let s of duo)B(s*(w*.5-.077),0,.061,.236,depthLink-.359,groundH-.258,0xcdd2d2,stone)
   if(n<6&&(face+n)%2===0){
    B(-.192,-.318,h+.136,w*.614,1.764,.534,0xd6dddc)
    B(-.192,-.318,h+.644,w*.649,1.832,.122,0xf3f4ef,cornice)
    B(-.192,.579,h+.203,w*.444,.108,.326,0x859093,screenWall)
   }
  })
 }
 // 靠河的六、七号一侧是宽开间深阳台，另一面有九格较密的白色梁带。
// 七号的西翼阳台朝向敞开的绿地，端部白色竖肋直接落地。
 function canalGallery(len,face,off,back){
  const pale=(face===1||face===3&&n===6)&&!back
  const bays=back||pale?9:6,bay=(len-.23)/bays
  const rim=0xf1f3f2,shade=0x445561,tie=0x72848c
  B(0,.779,h-.142,len+.036,1.555,.278,rim,cornice)
  // 白色深肋突出在栏板之外。最外一侧用整面封板，留出下层柱廊。
  for(let j=0;j<=bays;j++){
   const x=(j-bays*.5)*bay,side=j===0||j===bays
   const y=back&&abs(off-x)>3.57?.032:groundH-.111
   B(x,.793,y,side?.305:pale?.183:.257,1.628,h-y+.237,rim)
   if(y<1)B(x,.927,.019,.331,1.392,.186,0x8c9a9c,stone)
  }
  for(let j=0;j<floors;j++){
   const y=groundH+j*F,idx=face+3*n+j*5
   const rail=pale?1.382:1.173,out=pale?1.422:1.219
   B(0,.77,y-.074,len-.059,1.53,.314,rim,cornice)
   B(0,out,y+.229,len-.123,.154,rail-.233,pale?0xc8d3d6:0x6d8a9b,pane)
   B(0,out+.021,y+rail,len-.124,.164,.082,pale?rim:0xa8b9bc)
   B(0,out-.125,y+(pale?2.229:2.505),len-.193,.152,pale?.849:.6,0x9fadb3,screenWall)
   B(0,out-.048,y+F-.243,len-.142,.337,.203,rim,cornice)
   lineOf(bays,len-.23,(x,w,i)=>{
    const k=(7*i+idx)%17
    B(x,.067,y+.232,w*.808,.169,2.234,tint(shade,.763+k*.026),curtain,(i+idx)%5*.197)
    B(x,.151,y+1.835,w*.856,.089,.092,0x293c48)
    B(x-.079,.157,y+.211,.094,.066,2.262,0x334558)
    if(!pale&&!back){
     B(x,.649,y+.245,.104,1.144,F-.353,0xd1dbda)
     B(x,out+.083,y+.224,.059,.059,rail-.231,tie)
    }
    // 横梁下布置个别外机、短杆与浅色织物。各层疏密不同。
    if(k%3===1)B(x-.641,.694,y+1.871,.853,.47,.631,rim,condenser)
    if(k%4===2){
     B(x+.238,1.081,y+1.836,1.351,.077,.052,0x495a67)
     B(x+.397,1.119,y+1.179,.549,.072,.632,k<7?0x92a8b6:k<12?0xddd5bc:0xa6b9af)
    }
   })
  }
 }
 function wing(face){
  const d=hand
  const free=half&&face===0
  let len=2*r-(free?3.88:depth+gap),off=d*(len*.5-r)
  let a=off-len*.5,b=off+len*.5
  // The west arm of 7 ends short of the north property line.
  if(half&&face===3){a+=2.17;off+=1.085;len-=2.17}
  const p=n===4?2.412:n===5?2.363:n===3?2.847:2.629
  cover(off,-depth*.53,len,depth*.896,0,.41)
  B(off,-depth/2,groundH-.205,len,depth-.06,.233,0xced1cc,cornice)
  const reverse=half&&face===3
  B(off,(reverse?0:-1.52)-walk*.5,groundH,len,walk,h-groundH,body)
  B(off,-depth/2,h,len-.07,depth-.124,.173,deck,roofFelt)
  wuFlatArcade(n,face,a,b,depth,d,p)
  if(n<6)at(off,-1.52,0,()=>mistDormGallery(len,n,face))
  else at(off,reverse?1.52-depth:-1.52,reverse?PI:0,()=>canalGallery(len,face,off,reverse))
  at(off,-depth*.5,reverse?PI:0,()=>at(-off,depth*.5,0,()=>{
   wuFlatBack(n,face,off,len,depth,groundH,F,floors)
  }))
  wuCourtRoof(a,b,depth,h,n,face)
  endPanel(face,off-d*len*.5,-d)
  if(free)endPanel(face,b,1)
  else stairLink(d*(r-depth-gap*.5),face)
 }
 for(let j of half?[0,3]:[0,1,2,3])at(0,0,H*j,()=>at(0,r,0,()=>wing(j)))
 // 点式楼梯间占用内角，不截断朝向大路的穿堂。
 for(let j of half?[0]:hand===1?[0,2]:[1,3]){
  at(0,0,j*H,()=>wuDormShaft(-hand*(inner-2.558),inner-1.351,h,floors,n,j))
 }
}

// 2026 年 9 月东区验收鸟瞰和食堂近照。此处局部 +x 向西，+z 朝北岸河道。
// 东端有两折外梯，北面横向伸出的两道露台在西侧白柱前错开。
function futureDining(){
 const pearl=0xe7ebeb,lip=0xd8dfe2,panel=0xc4cdd2,grey=0x9caab3,slateC=0x71818a
 const glass=0x274e57,sea=0x37646b,shade=0x203940,tread=0xc9cac4,rim=0xb2baba
 const metal=0x58666f,opal=0xfff0cf,rail=0x81a5ab
 const slab=(x,u,z,v,y,h,c,k=0,a=0)=>B((x+u)/2,(z+v)/2,y,u-x,v-z,h,c,k,a)
 const band=(x,u,z,v,y,h,n=4)=>{
  slab(x,u,z,v,y,h,grey,cornice)
  for(let i=0;i<n;i++)slab(x-.067,u+.067,z-.082,v+.082,y+(i+.119)*h/n,h*.663/n,i%2?lip:pearl,cornice)
 }
 function guard(x,z,u,v,y){
  const along=abs(x-u)>abs(z-v),len=hypot(x-u,z-v)
  at((x+u)/2,(z+v)/2,along?0:H,()=>{
   B(0,0,y,len,.094,.822,rail,pane,.252)
   B(0,0,y+.818,len+.04,.154,.084,lip,cornice)
   const n=ceil(len/3.124)
   for(let i=0;i<=n;i++)B(len*(i/n-.5),0,y-.028,.081,.124,.902,slateC,cornice)
  })
 }
 function post(x,z,y,h){
  B(x,z,y,.653,.586,h,pearl,6)
  B(x,z,y,.516,.694,h,lip)
  B(x,z,y,.78,.765,.223,grey,cornice)
 }
 function entrance(x,z,w){
  at(x,z,0,()=>{
   B(0,.031,.294,w+.37,.298,3.192,metal)
   for(let s of duo){
    at(s*w*.25,.23,0,()=>gateGlass(w*.495,2.687,.161,0x39636b,0xb9c1c4,4),.315)
    B(s*w*.235,.376,3.443,1.477,.137,.065,opal,bulb,.855)
   }
   B(0,.616,3.485,w+.805,1.298,.151,lip,6)
   steps(w+.631,1.047,.313,2)
  })
 }
 // 长边主梁不穿过折梯。深色窗墙退在二层露台后。
 cover(-.084,0,70.76,28.42)
 slab(-35.667,35.553,-14.235,14.493,0,.133,0xcacac4,stone)
 slab(-28.056,33.331,-13.877,11.584,.13,.289,slateC,stone)
 slab(-27.818,33.218,-13.659,11.364,.413,3.169,glass,curtain,.486)
 entrance(-17.438,11.389,7.122)
 entrance(20.365,11.389,8.382)
 for(let x of [-27.592,-22.018,-12.79,-6.562,.392,7.346,14.3,26.016,32.576]){
  B(x,12.938,.118,.371,.422,3.503,metal,6)
  B(x,12.936,.11,.595,.627,.286,rim,stone)
 }
 for(let z of [-9.736,-3.759,2.218,8.195])B(34.123,z,.121,.366,.377,3.492,metal,6)
 // 南面的后勤入口、百叶及内收的卸货口。
 for(let x of [-23.68,-15.34,-6.21,5.773,13.25,23.218]){
  B(x,-13.72,.557,5.078,.238,2.713,metal,screenWall)
  for(let s of duo)B(x+s*2.609,-13.79,.294,.208,.328,3.29,panel)
 }
 B(-6.214,-14.361,3.003,7.633,1.968,.27,lip,cornice)
 slab(-28.022,34.656,-14.075,13.786,3.444,.187,metal,cornice)
 band(-28.326,35.511,-14.309,14.044,3.613,1.062,5)
 slab(-27.516,32.377,-13.874,10.804,4.666,3.01,sea,curtain,.537)
 guard(-28.154,13.834,35.423,13.834,4.663)
 guard(35.33,-14.079,35.33,13.834,4.663)
 guard(-28.138,7.241,-28.138,13.834,4.663)
 slab(-27.517,32.407,-13.901,10.881,6.012,.144,lip,6)
 for(let x of [-26.756,-19.195,-11.634,-4.073,3.488,11.049,18.61,26.171,31.95])B(x,10.91,4.738,.123,.254,2.912,grey)
 // 三层从中央挑空上方伸出，西端转出一段白柱下的玻璃平台。
 band(-27.971,33.984,-14.314,12.321,7.627,1.113,5)
 slab(-27.334,29.612,-13.819,6.132,8.724,7.646,shade,curtain,.459)
 slab(-27.422,-6.489,5.984,11.289,8.735,2.799,glass,curtain,.496)
 for(let x of [-27.063,-23.214,-19.365,-15.516,-11.667,-7.818]){
  B(x,11.334,8.747,.113,.218,2.733,metal,6)
 }
 B(-16.922,11.348,10.894,20.89,.198,.106,slateC,6)
 B(-27.469,8.641,10.894,.224,5.295,.106,slateC,6)
 for(let j=0;j<5;j++){
  B(-26.882+j*5.043,13.686,12.046,.197,.167,.865,lip,6)
  B(-26.882+j*5.043,13.759,11.457,.689,.211,.136,0x82909a,6)
 }
 slab(10.74,29.595,6.013,10.456,8.737,2.911,sea,curtain,.487)
 guard(-6.357,12.09,33.783,12.09,8.735)
 guard(33.782,-13.946,33.782,12.09,8.735)
 for(let k=0;k<=7;k++)B(-6.215+k*2.349,6.211,8.791,.161,.249,7.429,slateC)
 for(let y of [10.94,13.63,15.317])B(2.078,6.292,y,16.858,.204,.127,grey)
 // 东端的第三层长露台有一条细栏，西端第四层的外缘更靠里。
 band(-28.307,-6.014,2.676,13.624,11.498,1.096,5)
 guard(-28.117,13.42,-6.158,13.42,12.582)
 guard(-28.119,7.511,-28.119,13.42,12.582)
 guard(-6.177,6.361,-6.177,13.42,12.582)
 band(10.089,31.376,-13.98,11.612,11.564,1.092,4)
 guard(10.249,11.424,31.25,11.424,12.645)
 guard(31.184,-13.741,31.184,11.424,12.645)
 guard(10.245,6.218,10.245,11.424,12.645)
 slab(10.556,29.489,5.974,10.178,12.642,3.74,glass,curtain,.482)
 slab(-27.459,-5.975,5.978,8.069,12.569,3.161,sea,curtain,.515)
 for(let x of [-2.461,5.241]){
  post(x,11.398,8.714,7.544)
  B(x,11.39,15.951,.739,.742,.278,lip,6)
 }
 for(let k=0;k<=5;k++){
  const x=-17.149+k*2.117
  B(x,8.114,12.672,.159,.147,1.851,grey,6)
 }
 for(let x of [12.934,20.627,28.32])post(x,11.012,12.623,3.635)
 for(let z of [-8.126,-.752,6.622])post(30.657,z,12.623,3.635)
 // 朝街的上下窗带绕到东楼端墙。食堂字牌与玻璃转角平行收边。
 slab(-35.609,-27.315,-14.098,-3.425,.114,18.824,panel,stone)
 slab(-35.418,-27.19,-3.529,5.684,12.714,3.748,glass,curtain,.431)
 for(let i=0;i<6;i++)B(-35.647,-13.89+i*2.034,.271,.157,.105,18.691,pearl,6)
 for(let i=0;i<4;i++)B(-34.822+i*2.281,-14.134,.294,.095,.138,18.656,lip)
 slab(-35.583,-2.313,-14.129,5.681,15.395,3.693,panel,stone)
 slab(-17.622,-2.35,5.337,9.621,13.822,5.213,panel,stone)
 for(let i=0;i<8;i++)B(-17.472+i*2.136,9.658,13.882,.112,.132,5.115,pearl,6)
 for(let side of duo)for(let z of [-6.676,-10.911])B(-31.693+side*2.43,z,18.902,2.361,.927,.208,lip,6)
 for(let x of [-28.173,-24.89,-18.57,-12.25,-5.93])B(x,7.962,12.388,.352,.401,2.347,lip)
 band(-35.502,-2.373,-3.528,10.185,14.474,.927,5)
 slab(-35.177,-17.481,-3.514,9.743,15.397,1.28,glass,curtain,.538)
 band(-35.454,-14.389,-3.577,9.995,16.607,.841,4)
 slab(-34.987,-17.477,-3.486,9.682,17.416,1.064,shade,curtain,.449)
 band(-35.454,-17.315,-3.565,9.877,18.433,.651,4)
 slab(-17.492,-13.788,9.49,10.037,16.524,2.567,0x84949f,stone)
 lettering(-15.64,10.066,18.197,'食堂',3.057,1.251,milk,false,true)
 lettering(-15.64,10.082,17.058,'Dining Hall',3.056,.355,0xe5eded,false,true)
 // 两道错位的外梯，半层平台只在梯口之间铺板。两侧护墙各留出一个完整梯宽。
 slab(-35.526,-27.271,-3.425,-1.289,8.394,.454,panel,6)
 slab(-35.433,-27.124,-3.456,-3.178,8.832,5.734,glass,curtain,.559)
 // 上层门、银色门副框和门楣灯按长窗分格估画。
 at(-33.102,-3.128,0,()=>{
  B(0,.068,8.839,3.418,.097,3.381,metal,6)
  for(let s of duo){
   B(s*.784,.135,8.877,1.469,.082,3.097,0x34525a,curtain,.26)
   B(s*.79,.179,10.212,1.494,.035,.113,lip,6)
   B(s*.192,.247,9.653,.052,.069,1.108,grey,6)
   for(let y of [9.682,10.706])B(s*.192,.202,y,.055,.134,.039,grey,6)
  }
  B(0,.261,12.184,3.76,.728,.208,pearl,6)
  B(0,.377,12.143,2.709,.118,.056,opal,bulb,.667)
 })
 for(let j=0;j<4;j++)B(-31.147+j*1.184,-3.136,8.855,.074,.129,3.802,lip)
 guard(-31.851,-1.386,-27.347,-1.386,8.848)
 guard(-35.407,-3.366,-35.407,-1.316,8.848)
 slab(-35.452,-28.081,5.339,7.844,4.201,.464,panel,6)
 B(-34.901,6.274,.118,.485,.472,4.126,slateC,6)
 for(let s of duo){
  const x=s>0?-33.681:-29.926,z=s>0?7.774:5.423
  for(let j=-2;j<=2;j++){
   B(x+j*.724,z,4.192,.726,.238,1.713,j===1?panel:j===-2?0xa6b3bd:0xb9c4cf,6)
   B(x+j*.724-.36,z,4.19,.027,.252,1.696,lip,6)
  }
  B(x,z,5.893,3.704,.284,.096,lip,6)
 }
 for(let x of [-35.371,-28.218]){
  B(x,6.584,4.166,.215,2.505,1.723,panel,6)
  B(x,6.584,5.882,.269,2.574,.124,lip,6)
 }
// 从临街照片顺阶向上。半层有窄平台，中层另有一道与墙面平行的错步平台。
 // 斜板分两跑，不把阶梯侧墙做成锯齿形。实心台阶后退，给面板留出阴影。
 for(let j=0;j<2;j++){
  const x=j?-33.681:-29.926,z=j?5.364:14.977,end=j?-1.296:7.839
  const y=j?4.662:.132,rise=(j?8.846-y:4.664-y),dz=(z-end-.884)/21
  const dy=rise/21,split=z-11*dz,mid=split-.442,level=y+dy*11
  if(!j)B(x,z-.241,0,4.284,1.317,.135,0xcacac4,stone)
  for(let k=0;k<21;k++){
   const zz=z-(k+.5)*dz-(k>=11?.884:0),yy=y+dy*k
   const floor=max(.123,yy-.466)
   B(x,zz,floor,3.297,dz+.009,yy+dy-floor,k%2?0xc4c8c7:0xdbddda,stone)
   B(x,zz+dz*.5-.043,yy+dy-.054,3.169,.094,.062,0xb0b6b7,6)
   for(let s of duo){
    const side=x+s*1.712
    // 实墙退出面板外沿，保持两侧上楼净宽。
    B(side,zz,max(.113,yy-.544),.208,dz+.009,yy+1.022-max(.113,yy-.544),slateC,6)
   }
   if(k%4===0)B(x,zz,yy+.025,.067,.077,1.078,metal,6)
  }
  B(x,mid,level-.501,3.302,.896,.501,tread,stone)
  for(let s of duo){
   const side=x+s*1.712
   if(!j)B(side,z+.014,.084,.319,.112,1.222,lip,6)
   B(side,mid,level-.659,.311,.899,1.745,panel,6)
   B(side,mid,level+1.085,.361,.901,.105,pearl,6)
   for(let [a,b,u,v]of [[split,z,level,y],[end,split-.884,y+rise,level]]){
    const n=4
    for(let i=0;i<n;i++){
     const z0=lerp(a,b,i/n),z1=lerp(a,b,(i+1)/n)
     const y0=lerp(u,v,i/n)+1.099,y1=lerp(u,v,(i+1)/n)+1.099
     wuSlopingPanel(side,.313,z0,z1,y0,y1,1.817,[0xbcc7d1,0xb2bfcb,0xb6c2cd,0xcbd4dc][(i+j*2)%4])
    }
    wuSlopingPanel(side,.358,a,b,u+1.195,v+1.195,.104,lip,pearl)
   }
  }
  B(x,mid,level-.021,.093,.092,.939,metal,6)
  B(x,mid,level+.89,.103,.948,.103,metal,6)
  overheadBar(x,z,y+.94,x,split,level+.94,.085,metal)
  overheadBar(x,split-.884,level+.94,x,end,y+rise+.94,.085,metal)
 }
 // 一楼沿街玻璃退到银灰檐下，玻璃面与楼梯底段平行。
 at(-25.268,11.424,0,()=>{
  B(0,.086,.243,4.202,.138,3.173,0x385358,curtain,.281)
  gateGlass(3.578,2.918,.287,0x36535b,0x819296,4)
  B(0,.699,3.351,4.748,1.443,.177,lip,cornice)
  B(0,1.392,3.312,4.693,.135,.074,grey,6)
  B(0,.986,3.316,2.83,.104,.079,opal,bulb,.749)
  B(0,.381,.004,4.121,.731,.143,tread,stone)
 },.134)
 // 转角窗、露台门和细横框。高层幕墙不截断外梯出口。
 for(let k=0;k<7;k++){
  const x=-26.49+k*3.193
  B(x,8.167,12.658,.098,.126,1.858,metal,6)
  B(x,10.823,4.718,.085,.176,2.883,metal,6)
  if(k<4)for(let [y,h] of [[15.409,1.171],[17.467,.899]])B(x-7.851,9.753,y,.091,.128,h,grey,6)
 }
 for(let k=0;k<5;k++){
  B(-27.461,6.694+k*1.096,8.782,.131,.111,2.687,grey,6)
  B(-27.558,4.229+k*1.585,4.732,.147,.098,2.868,grey,6)
 }
 B(-27.469,8.618,10.132,.186,5.243,.153,metal,6)
 B(-26.489,11.436,8.769,.136,.153,2.696,lip,6)

 for(let s of duo){
  B(-20.871+s*.91,8.246,12.681,.137,.193,1.861,slateC,6)
  B(-20.871+s*.189,8.348,13.231,.057,.095,.798,lip,6)
 }


 // 上跑旁的浅色隔墙把长窗和转梯平台接起来，梯脚靠一条狭长种植带。
 B(-31.697,1.062,4.698,.334,8.493,9.814,pearl,6)
 B(-31.686,.922,4.428,.446,8.693,.278,panel,6)
 B(-31.681,2.971,12.399,.511,4.831,2.254,lip,6)
 B(-35.329,-2.298,.125,.321,2.114,8.39,panel,6)
 for(let [z,l]of [[11.227,6.146],[6.607,2.118]]){
  B(-33.842,z,.123,3.656,l,.171,panel,stone)
  B(-33.861,z,.294,3.318,l-.314,.119,0x8fa360,pine)
  for(let s of duo)B(-33.842+s*1.734,z,.284,.138,l,.149,lip,6)
 }
 for(let k=0;k<5;k++){
  const z=8.649+k*1.259
  B(-34.677,z,.391,.999,.863,.274+k%2*.124,k%2?0x729455:0x678949,pine)
 }
 // 雨棚绕向西端的屋顶，西端屋顶设备井与东端平屋面之间有几组橙色风帽。
 silverDiningCanopy()
 slab(-2.363,29.612,-14.057,6.296,16.262,.511,panel,6)
 slab(-2.362,24.949,-13.898,4.298,16.762,.151,0x9ca6ac,roof)
 slab(-2.596,25.272,-14.102,-13.579,16.794,2.207,lip,6)
 slab(-2.549,25.394,3.949,4.407,16.692,2.31,lip,6)
 slab(24.863,25.394,-13.714,4.331,16.764,2.235,panel,6)
 for(let k=0;k<12;k++){
  B(-1.646+k*2.368,4.415,17.713,.105,.165,1.337,pearl,6)
  if(k<10)B(-.43+k*2.457,-11.617,16.906,2.028,2.276,.764,0xb7c2c8,condenser)
 }
 for(let [x,z,w,d,h] of [[3.117,-5.662,6.641,6.828,2.263],[12.251,-6.653,7.649,2.251,1.118],[20.141,-7.871,5.217,4.226,1.52],[17.236,-.261,6.856,3.834,1.001]]){
  B(x,z,16.908,w,d,h,0xaeb7bc,screenWall)
  B(x,z,16.89+h,w+.113,d+.113,.18,panel,roof)
 }
 for(let j=0;j<3;j++){
  const x=7.81+j*2.729
  B(x,-1.817,16.899,2.208,2.207,.823,0x9ca9b2,6)
  B(x,-1.817,17.711,1.619,1.649,.541,0xc36d4a,screenWall)
  B(x,-1.817,18.248,1.836,1.871,.197,0xdb8750,6)
 }
 slab(-35.488,-2.394,-13.914,9.676,19.071,.154,0xb4bfc3,roof)
 for(let z of [-13.782,9.564])B(-18.895,z,19.21,33.468,.286,.363,lip,6)
 for(let x of [-35.447,-2.46])B(x,-2.148,19.2,.279,23.306,.371,lip,6)
 for(let k=0;k<7;k++){
  B(-34.779+k*4.699,-12.944,19.23,.177,1.418,.224,0xa3afb3,6)
  B(-34.779+k*4.699,8.163,19.23,.177,1.562,.224,0xa3afb3,6)
 }
 for(let k=0;k<2;k++)B(-28.748,4.071+k*1.349,19.215,9.868,.486,.248,0x8b9ca4,6)
 B(-17.286,-5.943,19.224,7.361,5.181,1.292,panel,stone)
 B(-17.286,-5.943,20.502,7.596,5.431,.146,pearl,roof)
 for(let i=0;i<7;i++)B(-32.083+1.596*i,-10.672,19.206,1.227,2.269,.729,0x9ba6ad,condenser)
 for(let s of duo)B(-9.482,s*3.673,19.203,6.752,1.786,.469,0x87959f,screenWall)
}

// 未来校区二期标准实验/教学楼单翼（参照实景竣工图：双层浅银大出挑、深蓝横窗、交通核竖向百叶与超高深蓝剪力墙）
function futureLabWing(w,d,f,mirror=false,strip=null){
 const m = mirror ? -1 : 1
 const F = 4.25, Htot = f * F, hw = w * .5, hd = d * .5

 // 材质与配色（无随机变化）
 const silverMain = 0xdce2e7, silverTop = 0xe8edf1, silverBeam = 0xd4dce2, soffitWhite = 0xeef2f5
 const shadowSlot = 0x222f3c, mullionDark = 0x273441
 const glassDeep = 0x1d415c, glassMid = 0x224864, glassLower = 0x1a384d, glassRail = 0x4c748f
 const coreWhite = 0xe5e9ec, coreCap = 0xcad2d8, louverCol = 0x35404b
 const colWhite = 0xf2f5f7, colBase = 0x49535d, plinthCol = 0x7b848d
 const roofDeck = 0x9aa4ac

 // 关键平面分区（未镜像时 -x 为交通核端，+x 为柱下入口与超高剪力墙端）
 const coreW = clamp(w * .11, 4.5, 5.5)
 const louvW = clamp(w * .068, 2.8, 3.6)
 const xCoreEnd = -hw + coreW
 const xLouvEnd = xCoreEnd + louvW
 const xMid = (xLouvEnd + hw) * .5
 const portW = clamp(w * .26, 10.2, 13.8)
 const xPortStart = hw - portW
 const xLobby = hw - 2.6
 const zLobby = hd - 3.0

 // 右端超高双片剪力墙的进深位置（前侧留出转角窗与柱下入口）
 const zSh1=.977, zSh2=-3.978

 // 局部辅助：按规范边界画块并自动处理 mirror 镜像，避免负尺寸与共面穿插
 function box(x0, x1, z0, z1, y, h, c, k = 0, v = 0) {
  let cx = (x0 + x1) * .5 * m, bw = abs(x1 - x0)
  let cz = (z0 + z1) * .5, bd = abs(z1 - z0)
  B(cx, cz, y, bw, bd, h, c, k, v)
 }

 // 局部辅助：3段零重叠八角像素圆柱 + 柱础（4个方块）
 function roundCol(cx, cz, hCol) {
  box(cx - .45, cx + .45, cz - .45, cz + .45, .08, .24, colBase, stone)
  box(cx - .42, cx + .42, cz - .21, cz + .21, .32, hCol - .32, colWhite, stone)
  box(cx - .24, cx + .24, cz + .21, cz + .42, .32, hCol - .32, colWhite, stone)
  box(cx - .24, cx + .24, cz - .42, cz - .21, .32, hCol - .32, colWhite, stone)
 }

 // 地面主体树障覆盖（保持外挑柱下入口与周边道路通行）
 cover(0, 0, w, d)

 // 1. 内退暗色结构核体（为玻璃幕墙提供深色背腔，留空前右角双层挑空门廊）
 box(xLouvEnd + .05, hw - .35, -hd + .35, hd - .35, 2 * F, Htot - 2 * F - .12, 0x1c2c3a)
 box(xLouvEnd + .05, xPortStart - .15, -hd + .35, hd - .75, 0, 2 * F - .02, 0x1c2c3a)
 box(xPortStart - .15, hw - .35, -hd + .35, zSh1 - .10, 0, 2 * F - .02, 0x1c2c3a)
 box(xPortStart - .15, xLobby - .35, zSh1 - .10, zLobby - .35, 0, 2 * F - .30, 0x1c2c3a)

 // 2. 一端白色实墙有凹槽交通核（略高于主屋面，总高<f*4.25+2）
 const hCore = Htot + 1.66
 box(-hw, xCoreEnd, -hd, hd - .06, 0, hCore, coreWhite, stone)
 box(-hw - .06, xCoreEnd + .06, -hd - .06, hd + .16, hCore, .14, coreCap, roof)
 // 正面暗色凹槽背板 + 分层白色实墙挂板形成真实水平阴影凹槽
 box(-hw + .04, xCoreEnd - .04, hd - .06, hd + .02, 0, Htot + .10, 0x283440)
 for (let j = 0; j < f; j++) {
  let y0 = j * F + (j === 0 ? 0 : .08)
  let ph = F - (j === 0 ? .10 : .18)
  box(-hw, xCoreEnd, hd + .02, hd + .16, y0, ph, coreWhite, stone)
 }
 box(-hw, xCoreEnd, hd + .02, hd + .16, Htot + .08, hCore - Htot - .08, coreWhite, stone)
 // 交通核底层小门、端头山墙竖窗与背面楼梯间竖窗
 box(-hw + .85, -hw + 2.40, hd + .16, hd + .22, 0, 2.85, 0x24303b)
 box(-hw - .08, -hw, -1.65, 1.65, 2.2, Htot - 2.6, 0x2c4b62, sash, .28)
 box(-hw - .14, -hw, 1.65, 1.98, .3, Htot + .45, 0xd2d8de, cornice)
 box(-hw - .14, -hw, -1.98, -1.65, .3, Htot + .45, 0xd2d8de, cornice)
 box(-hw + coreW * .28, -hw + coreW * .72, -hd - .06, -hd, 1.2, Htot - 1.6, 0x2c4b62, curtain, .24)

 // 3. 紧邻交通核的通高竖向深色外百叶槽
 box(xCoreEnd, xLouvEnd, -hd + .12, hd - .06, 0, Htot, 0x232e38)
 box(xCoreEnd + .12, xLouvEnd - .12, hd - .06, hd + .14, .15, Htot - .30, louverCol, screenWall)
 box(xCoreEnd, xCoreEnd + .12, hd - .06, hd + .20, 0, Htot, mullionDark)
 box(xLouvEnd - .12, xLouvEnd, hd - .06, hd + .20, 0, Htot, mullionDark)
 for (let j = 1; j < f; j++) {
  box(xCoreEnd + .12, xLouvEnd - .12, hd + .14, hd + .24, j * F - .12, .14, 0x2a3541)
 }
 box(xCoreEnd + .12, xLouvEnd - .12, -hd - .10, -hd + .12, .2, Htot - .35, louverCol, screenWall)
 box(xCoreEnd, xLouvEnd, -hd - .12, hd + .20, Htot, .82, 0xd2d8de, roof)

 // 4. 端头深色双片墙与屋顶梁在 foldedFrames() 中一次合拢。

 // 5. 底层及二层大块玻璃、外挑柱下入口与白色圆柱
 // 正面中左段一二层大块幕墙与纤细立柱
 box(xLouvEnd, xPortStart, hd - .75, hd - .24, 0, .32, plinthCol, stone)
 box(xLouvEnd, xPortStart, hd - .72, hd - .50, .32, F - .62, glassLower, curtain, .56)
 box(xLouvEnd, xPortStart, hd - .50, hd + .14, F - .42, .12, shadowSlot)
 box(xLouvEnd, xPortStart, hd - .50, hd + .32, F - .30, .38, silverBeam, cornice)
 box(xLouvEnd, xPortStart, hd - .44, hd - .20, F + .08, F - .52, glassMid, curtain, .46)
 for (let k = 1; k <= 4; k++) {
  let px = xLouvEnd + (xPortStart - xLouvEnd) * (k / 5)
  box(px - .17, px + .17, hd - .18, hd + .08, 0, 2 * F - .44, mullionDark)
 }
 // 外挑转角双层柱下入口：石材平地坪、退凹双层大厅幕墙、平开门框与三根白色圆柱
 box(xPortStart, hw, zSh1, hd, 0, .08, 0xc7ccd0, stone)
 box(xPortStart, xLobby, zLobby - .22, zLobby, .08, 2 * F - .38, glassLower, curtain, .80)
 box(xLobby - .22, xLobby, zSh1, zLobby - .22, .08, 2 * F - .38, glassLower, curtain, .72)
 box(xPortStart, xLobby, zLobby, zLobby + .12, F - .12, .24, silverBeam)
 box(xLobby, xLobby + .12, zSh1, zLobby, F - .12, .24, silverBeam)
 // 入口大门铝框
 const doorX = (xPortStart + xLobby) * .5
 box(doorX - 2.15, doorX + 2.15, zLobby, zLobby + .14, 3.22, .22, 0xcfd6dc)
 box(doorX - 2.15, doorX - 1.97, zLobby, zLobby + .14, .08, 3.14, 0xcfd6dc)
 box(doorX + 1.97, doorX + 2.15, zLobby, zLobby + .14, .08, 3.14, 0xcfd6dc)
 // 三根外挑白色圆柱（转角主柱 + 正面柱 + 侧立面柱）
 roundCol(hw - .75, hd - .75, 2 * F - .30)
 roundCol(xPortStart + 1.15, hd - .75, 2 * F - .30)
 roundCol(hw - .75, zSh1 + 1.55, 2 * F - .30)
 // 柱下门廊白色挑板吊顶与嵌入式暖光筒灯
 box(xPortStart, hw - .22, zSh1, hd - .22, 2 * F - .30, .46, soffitWhite, cornice)
 box(hw - 2.2, hw - 1.65, hd - 2.0, hd - 1.45, 2 * F - .36, .06, 0xfff0cc, bulb, .88)
 box(xPortStart + 2.6, xPortStart + 3.15, hd - 2.0, hd - 1.45, 2 * F - .36, .06, 0xfff0cc, bulb, .86)
 box(hw - 2.2, hw - 1.65, zSh1 + 3.0, zSh1 + 3.55, 2 * F - .36, .06, 0xfff0cc, bulb, .86)
 // 剪力墙后侧底层二层围护玻璃与腰梁
 box(hw - .24, hw + .02, -hd + .24, zSh2, 0, .32, plinthCol, stone)
 box(hw - .24, hw + .02, -hd + .24, zSh2, .32, 2 * F - .76, glassLower, curtain, .36)
 box(hw - .22, hw + .52, -hd + .22, zSh2, F - .26, .34, silverBeam, cornice)

 // 6. 背面底层及二层立面（含次入口雨棚）
 const bDoorX = xMid + (hw - xMid) * .2
 box(xLouvEnd, bDoorX - 2.1, -hd - .02, -hd + .24, .2, F - .50, glassLower, curtain, .34)
 box(bDoorX + 2.1, hw - .22, -hd - .02, -hd + .24, .2, F - .50, glassLower, curtain, .42)
 box(bDoorX - 2.1, bDoorX + 2.1, -hd - .04, -hd + .24, 0, 3.30, 0x203240, curtain, .65)
 box(bDoorX - 2.8, bDoorX + 2.8, -hd - 1.15, -hd + .12, 3.30, .28, silverMain, cornice)
 box(xLouvEnd, hw + .52, -hd - .58, -hd + .22, F - .26, .34, silverBeam, cornice)
 box(xLouvEnd, hw - .22, -hd - .02, -hd + .24, F + .08, F - .52, glassMid, curtain, .38)

 // 7. 上部标准层（j2..f-1）：深蓝连续横窗 + 浅银双层大出挑线条 + 细玻璃栏板 + 下方阴影窄缝
 for (let j = 2; j < f; j++) {
  let y0 = j * F
  let vA = .16 + ((j * 3 + 1) % 5) * .14
  let vB = .14 + ((j * 4 + 2) % 5) * .13
  let vS = .18 + ((j * 2 + 3) % 5) * .12
  let vR = .14 + ((j * 3) % 5) * .12

  // 正面（+z）：下方阴影槽 + 主浅银出挑板 + 上排细玻璃栏板 + 浅银上沿细线 + 深蓝横窗
  box(xLouvEnd, hw + .48, hd - .22, hd + .54, y0 - .44, .14, shadowSlot)
  box(xLouvEnd, hw + .78, hd - .22, hd + .92, y0 - .30, .46, silverMain, cornice)
  box(xLouvEnd + .06, hw + .70, hd + .74, hd + .84, y0 + .16, .42, glassRail, pane, .06)
  box(xLouvEnd, hw + .74, hd + .68, hd + .88, y0 + .58, .11, silverTop, cornice)
  box(xLouvEnd, xMid, hd - .28, hd + .02, y0 + .16, F - .60, glassDeep, curtain, vA)
  box(xMid, hw - .02, hd - .28, hd + .02, y0 + .16, F - .60, glassMid, curtain, vB)

  // 右端剪力墙前侧转角（+hw, zSh1..hd）：与正面零重叠L形无缝衔接
  box(hw - .22, hw + .48, zSh1, hd - .22, y0 - .44, .14, shadowSlot)
  box(hw - .22, hw + .78, zSh1, hd - .22, y0 - .30, .46, silverMain, cornice)
  box(hw + .60, hw + .70, zSh1 + .06, hd + .74, y0 + .16, .42, glassRail, pane, .06)
  box(hw + .54, hw + .74, zSh1, hd + .68, y0 + .58, .11, silverTop, cornice)
  box(hw - .28, hw - .02, zSh1, hd - .28, y0 + .16, F - .60, glassDeep, curtain, vS)

  // 右端剪力墙后侧转角（+hw, -hd..zSh2）
  box(hw - .22, hw + .62, -hd + .22, zSh2, y0 - .30, .44, silverMain, cornice)
  box(hw - .24, hw + .02, -hd + .24, zSh2, y0 + .14, F - .58, glassDeep, curtain, vR)

  // 背面（-z）：连续深蓝横窗 + 浅银出挑水平线与下方阴影槽
  box(xLouvEnd, hw + .34, -hd - .40, -hd + .22, y0 - .44, .14, shadowSlot)
  box(xLouvEnd, hw + .62, -hd - .72, -hd + .22, y0 - .30, .44, silverMain, cornice)
  // The rear bands wrap the corner as well. A narrow shadow separates
  // each silver spandrel from the row of slightly recessed panes.
  box(xLouvEnd, hw + .54, -hd - .63, -hd + .11, y0+.14, .53, silverBeam, cornice)
  box(xLouvEnd, hw + .50, -hd - .47, -hd + .11, y0+.67, .089, louverCol)
  box(hw-.19, hw+.535, -hd+.11, zSh2, y0+.14, .53, silverBeam, cornice)
  box(xLouvEnd, hw-.22, -hd-.02, -hd+.24, y0+.758, F-1.198, j%3===0?0x2e536a:glassMid, curtain, vR)
  box(xLouvEnd, hw-.22, -hd-.094, -hd-.02, y0+2.893, .092, 0x41637a)
 }

 const nRear=round((hw-xLouvEnd)/3.66)
 for(let j=1;j<nRear;j++){
  const x=xLouvEnd+(hw-.23-xLouvEnd)*j/nRear
  box(x-.071,x+.071,-hd-.15,-hd-.02,F+.08,Htot-F-.52,j%3===0?0x637582:0x354b5c)
  if(x<bDoorX-2.22||x>bDoorX+2.22)
   box(x-.073,x+.073,-hd-.168,-hd-.02,.22,F-.51,0x3f5260)
 }
 for(let s of [-2.046,0,2.046])box(bDoorX+s-.068,bDoorX+s+.068,-hd-.204,-hd-.04,.019,3.286,0x828f97)
 box(xLouvEnd,hw-.22,-hd-.16,-hd+.01,.005,.203,plinthCol,stone)
 box(xLouvEnd,hw-.22,-hd-.315,-hd+.16,F+.08,.438,silverBeam,cornice)
 box(bDoorX-2.51,bDoorX+2.51,-hd-.93,-hd-.416,3.229,.071,0xfbeed8,bulb,.59)
 // 8. 屋顶双层浅银大出挑檐口（外挑<1.04m，支持冬季积雪）
 // 正面檐口
 box(xLouvEnd, hw + .58, hd - .22, hd + .66, Htot - .44, .14, shadowSlot)
 box(xLouvEnd, hw + .90, hd - .22, hd + 1.04, Htot - .30, .56, silverMain, cornice)
 box(xLouvEnd, hw + .78, hd - .22, hd + .90, Htot + .26, .56, silverTop, cornice)
 box(xLouvEnd, hw + .82, hd - .24, hd + .94, Htot + .82, .12, coreCap, roof)
 // 右端剪力墙前侧檐口
 box(hw - .22, hw + .58, zSh1, hd - .22, Htot - .44, .14, shadowSlot)
 box(hw - .22, hw + .90, zSh1, hd - .22, Htot - .30, .56, silverMain, cornice)
 box(hw - .22, hw + .78, zSh1, hd - .22, Htot + .26, .56, silverTop, cornice)
 box(hw - .24, hw + .82, zSh1, hd - .24, Htot + .82, .12, coreCap, roof)
 // 右端剪力墙后侧檐口
 box(hw - .22, hw + .74, -hd + .22, zSh2, Htot - .30, .54, silverMain, cornice)
 box(hw - .22, hw + .62, -hd + .22, zSh2, Htot + .24, .54, silverTop, cornice)
 box(hw - .24, hw + .66, -hd + .24, zSh2, Htot + .78, .12, coreCap, roof)
 // 背面檐口
 box(xLouvEnd, hw + .46, -hd - .50, -hd + .22, Htot - .44, .14, shadowSlot)
 box(xLouvEnd, hw + .74, -hd - .84, -hd + .22, Htot - .30, .54, silverMain, cornice)
 box(xLouvEnd, hw + .62, -hd - .70, -hd + .22, Htot + .24, .54, silverTop, cornice)
 box(xLouvEnd, hw + .66, -hd - .74, -hd + .24, Htot + .78, .12, coreCap, roof)

 // 9. 窄条屋面，带横跨两侧的深灰梁。
 box(xLouvEnd, hw - .219, -hd + .219, hd - .22, Htot-.142, .402, roofDeck, roof)
 foldedFrames(w,d,Htot+.254,m,0)

 // 10. 上部幕墙细竖向暗框与转角立挺（近景增强韵律）
 box(hw - .02, hw + .14, hd - .02, hd + .14, 2 * F + .16, (f - 2) * F - .60, mullionDark)
 for (let k = 1; k <= 3; k++) {
  let mx = xLouvEnd + (hw - xLouvEnd) * (k / 4)
  box(mx - .09, mx + .09, hd + .02, hd + .18, 2 * F + .16, (f - 2) * F - .60, mullionDark)
 }
 // 图上的北楼横列在图书馆外，近书院一侧是较宽的挑檐。
 // 西边两座沿纵向布置，北侧一座的临院面有一进一退两段窗带。
 if(strip){
  const north=strip==='north',west=strip==='west',inside=strip==='material'
  const lip=north?.985:west?.845:.653
  const tone=north?0xdde5e5:west?0xc9d4dd:0xe5e7e4
  const returnGlass=0x3f6078
  for(let j=1;j<f;j++){
   const y=j*F
   if(north){
    // 北立面窗下有双层白边，竖向窄窗在端部连续跨层。
    box(xLouvEnd,hw+.698,-hd-lip,-hd-.404,y+.149,.482,tone,cornice)
    box(xLouvEnd,hw+.612,-hd-.771,-hd-.208,y+.631,.543,silverTop,stone)
    box(xLouvEnd,hw+.763,-hd-1.207,-hd-.136,y-.158,.307,soffitWhite,cornice)
    box(hw+.37,hw+.765,-hd+.12,zSh2,y+.639,.534,tone,cornice)
    box(-hw-.013,xCoreEnd-.211,-hd-.314,-hd+.104,y+.088,F-.138,coreWhite,stone)
    box(xCoreEnd+.075,xLouvEnd-.104,-hd-.193,-hd-.053,y+.13,.34,0x536576,cornice)
    if(j===f-1){
     box(-hw-.011,xCoreEnd-.207,-hd-.446,-hd+.118,Htot-.048,1.755,coreWhite,stone)
     box(-hw-.011,xCoreEnd-.207,-hd-.462,-hd+.119,Htot+1.708,.186,coreCap,roof)
    }
   }
   if(j<2)continue
   let u=inside?xLouvEnd+.201:xLouvEnd,b=west?xMid+.912:hw+.322
   // 朝中庭的退台在西侧实验翼端部结束；另两翼横带绕过转角。
   box(u,b,hd+.189,hd+lip,y+.687,north?.716:.624,tone,cornice)
   box(u,b,hd+.069,hd+.432,y+3.557,.207,0x8194a2)
   if(west){
    box(b+.17,hw+.684,hd+.416,hd+1.126,y+.649,.495,soffitWhite,cornice)
    box(b+.13,hw+.696,hd+.352,hd+1.218,y-.237,.42,silverTop,cornice)
    box(b+.17,hw-.199,hd+.241,hd+.514,y+1.156,2.642,returnGlass,curtain,(j*3%8)*.133)
    box(hw+.397,hw+.943,zSh1+.04,hd+.385,y+.667,.488,tone,cornice)
   }else{
    box(hw+.351,hw+.805,zSh1+.079,hd+.281,y+.688,north?.714:.627,tone,cornice)
   }
  }
  if(north){
   // 北排学院楼的西山墙横窗与两端窄框参照竣工图右后角。
   for(let j=0;j<f;j++){
    const y=j*F
    box(-hw-.231,-hw-.021,-hd-.198,hd-.438,y+.073,F-.118,coreWhite,stone)
    box(-hw-.278,-hw-.108,-hd-.263,hd-.344,y+.039,.141,louverCol)
    if(j>0){
     box(-hw-.366,-hw-.212,-hd+2.619,hd-.937,y+1.162,2.242,0x3d5469,curtain,(j%3)*.239)
     box(-hw-.508,-hw-.224,-hd+2.486,hd-.836,y+1.008,.164,coreCap,cornice)
     for(let i=1;i<6;i++){
      let z=-hd+2.555+(d-3.437)*i/6
      box(-hw-.45,-hw-.363,z-.067,z+.067,y+1.137,2.281,0x76818d)
     }
    }
   }
   box(-hw-.471,-hw-.24,-hd+.124,-hd+1.757,.052,Htot+.611,0xe6e9e8,stone)
   box(-hw-.293,-hw+.412,-hd-.13,hd+.182,Htot-.079,1.996,coreWhite,stone)
  }
  if(west){
   box(xMid+.753,xMid+1.079,hd+.184,hd+1.251,8.043,Htot-7.482,0x9db0bd,cornice)
   box(xLouvEnd-.624,xLouvEnd+.058,hd+.071,hd+.623,.214,Htot-1.012,0x8194a2,stone)
  }
  const per=round((hw-xLouvEnd)/(west?4.139:3.056))
  for(let j=1;j<per;j++){
   let x=xLouvEnd+(hw-xLouvEnd)*j/per
   if(!west||x<xMid+.699)box(x-.051,x+.051,hd+.034,hd+.143,2*F+.083,Htot-2*F-.515,0x8194a2,cornice)
  }
  // 原模型此处只有一个门框。四扇玻璃门后退到柱后，石铺面接到楼前小路。
  const x=doorX
  box(x-1.966,x+1.966,zLobby+.015,zLobby+.116,.115,3.091,0x31505d,curtain,.616)
  for(let i of [-1,0,1])box(x+i*.977-.036,x+i*.977+.036,zLobby+.113,zLobby+.169,.098,3.126,0xafbdbe)
  box(x-1.953,x+1.953,zLobby+.134,zLobby+.173,2.59,.097,0xb4c4c8)
  for(let s of duo)box(x+s*.172-.038,x+s*.172+.038,zLobby+.149,zLobby+.294,.898,.934,0xcab691,cornice)
  for(let p of [xPortStart+.251,xLobby-.429]){
   box(p-.072,p+.072,zLobby+.025,zLobby+.163,.212,7.78,0x839099)
  }
  if(west){
   // 转角门厅的幕墙沿侧面拐入柱后，入口在两根白柱之间。
   box(xLobby+.014,xLobby+.147,zSh1+.231,zLobby-.166,4.22,.203,silverBeam,cornice)
   for(let z of [zSh1+1.74,zLobby-1.728])box(xLobby+.091,xLobby+.213,z-.064,z+.064,.114,8.034,0x46616b)
   box(x-3.14,x+3.14,zLobby+.089,zLobby+.242,4.056,.187,0x263941)
  }else if(north){
   for(let s of duo){
    box(x+s*3.318-.124,x+s*3.318+.124,zLobby+.025,zLobby+.331,.116,7.834,silverBeam,cornice)
    box(x+s*1.785-.074,x+s*1.785+.074,zLobby+.094,zLobby+.187,4.323,3.788,0x9ca8ad)
   }
   box(x-3.498,x+3.498,zLobby+.316,zLobby+1.463,3.508,.152,coreCap,cornice)
  }
  const u=west?3.168:4.257
  box(x-u,x+u,zLobby+.03,hd+1.243,.018,.078,north?0xd7d6ce:0xd6cbbb,stone)
  for(let s of duo)box(x+s*(u-.169)-.095,x+s*(u-.169)+.095,hd+.074,hd+1.221,.083,.02,0x888e8c,stone)
  box(x-2.687,x+2.687,zLobby+.062,zLobby+.92,3.342,.144,silverMain,cornice)
  box(x-2.122,x+2.122,zLobby+.401,zLobby+.73,3.279,.067,0xffe6b7,bulb,.696)
 }

}
// 北岸食堂外的深色路面、西端白棚、宿舍灰砖步道和支架树。
function wuAcademyLanes(){
 const old=seed
 const stonePath='#cfcdbf',curb='#dedecf',lawn='#89ab54'
 const north=[[-280.984,-307.04],[-275.8,-312.3],[-175.54,-309],[-123.642,-309]]
 const xRoad=[[-281.47,-306.33],[-281.47,-263.7],[-279.04,-190.4],[-268.15,-167.25]]
 const between=[[-281.47,-263.7],[-119.65,-263.7]]
 reserve(-207.63,-235.421,147.83,143.372)
 for(let ps of [north,xRoad,between])track(ps,7.491,curb)
 for(let ps of [north,xRoad,between])track(ps,6.548,'#555f66')
 // 西路车道旁单黄线绕开两个路口。食堂北侧行道树之间留出过街口。
 for(let k of [[[-278.25,-301],[-278.25,-268.747]],[[-277.931,-258.88],[-275.862,-195.42]],[[-275.49,-266.536],[-150.75,-266.536]]])track(k,.175,'#e1b370')
 for(let x of [-249.343,-214.483,-184.936]){
  const z=-309+(x+175.54)*.03291
  rect(x,z,.163,1.562,'#eeeade',H-.033)
  fill([[x-.984,z],[x-.196,z-.445],[x-.191,z+.427]],'#eeeade')
 }
 for(let [x,z,w,l] of [[-229.871,-299.626,72.931,3.938],[-230.182,-269.469,73.551,3.574],[-276.136,-221.8,4.534,3.712],[-240.48,-221.8,68.536,4.283],[-174.362,-220.343,60.591,3.413],[-141.881,-220.343,11.524,3.435],[-157.646,-171.688,25.025,4.354]]){
  rect(x,z,w,l,stonePath,0,.366)
 }
 for(let x of [-250.732,-212.929,-200.421]){
  let z=-307.847+(x+175.54)*.03291
  rect(x,(z-299.38)/2,5.847,-299.38-z,stonePath)
  for(let s of duo)rect(x+s*2.776,(z-299.38)/2,.171,-299.38-z,'#a2a7a2')
 }
 for(let [x,z,w,l] of [[-265.28,-283.412,3.456,28.114],[-192.442,-285.196,3.084,30.283],[-263.546,-267.956,17.864,2.115],[-260.6,-272.926,11.736,3.784]]){
  rect(x,z,w,l,stonePath,0,.461)
 }
 for(let x of [-260.81,-255.019,-245.621,-240.481,-234.747,-228.893,-223.664,-219.619,-207.471,-177.945]){
  const z=-303.751+(x+211)*.0196
  rect(x,z,4.39,3.334,lawn,0,.29)
  wuBracedTree(x,z,6.283+(round(-x)%4)*.384,.27+.052*(round(-x)%4))
 }
 for(let k=0;k<6;k++){
  const z=-297.572+k*4.383
  rect(-267.838,z,2.431,3.712,lawn)
  // 西端有一道沿挑檐通往书院的窄路，北端首株抬高分枝，避开低处的步行视线。
  wuBracedTree(-267.838,z,k?5.884+(k%3)*.652:7.464,.53-.055*k,false,k?.636:.495)
 }
 // 西侧两列窄白棚互相平行。第一列面向支路，第二列背靠食堂西墙。
 function shelter(x,z,w){
  rect(x,z,w+.481,3.455,'#bec6bf',H,.12)
  at(x,z,H,()=>{
   B(0,0,2.904,w,3.184,.126,0xdfe5e5,6)
   B(0,0,3.029,w-.14,3.066,.084,0xf3f3f0,roof)
   for(let u of duo)B(0,u*1.551,2.768,w+.072,.151,.293,0xc2cecf,6)
   for(let k=0;k<6;k++){
    const u=(w-.721)*(k/5-.5)
    B(u,0,.008,.189,.173,2.881,0x758184)
    B(u,0,.011,.381,.381,.319,0xb0b4b0,stone)
    B(u,0,2.733,.178,3.025,.179,0xb8c6c6,6)
    if(k<5)rect(...dot(u+.691,.09),2.895,.111,'#e0e3db',H)
   }
  })
 }
 shelter(-275.363,-286.78,20.623)
 shelter(-270.931,-286.442,22.97)
// 架空首层是一整片有盖的铺地，从树阵中间的开口接入。庭院小路
 // 位置按竣工照可见的廊柱及校图白色步道估画。
 function porch(x,z,w,d){
  rect(x,z,w,d,'#cccfc9',0,.127)
  const n=round(d/2.632)
  for(let i=1;i<n;i++)rect(x,z+d*(i/n-.5),w-.232,.083,'#b9beb9')
  for(let j of duo){
   rect(x+j*(w*.5-.372),z,.244,d-.203,'#9fa6a4')
   rect(x,z+j*(d*.5-.212),w-.231,.193,'#adb1ab')
   rect(x,z+j*1.931,w,.153,'#b1b6ae')
  }
 }
 porch(-257.01,-221.8,14.275,31.184)
 porch(-151.117,-220.343,13.401,10.338)
 rect(-205.393,-220.513,4.279,83.227,stonePath,0,.482)
 for(let s of duo){
  const z=-221.8+s*18.693
  rect(-228.715,z,47.285,3.942,stonePath,0,.341)
  rect(-228.617,z-s*1.714,47.106,.189,'#a7a9a1')
  rect(-249.291,-221.8+s*9.549,2.868,19.376,stonePath)
  rect(-227.459,-221.8+s*9.444,3.121,19.551,stonePath)
  rect(-207.361,-221.8+s*10.134,3.172,19.825,stonePath)
  rect(-205.4+s*1.856,-220.81,.146,78.142,'#aaa99f')
  for(let x of [-251.095,-227.324]){
   rect(x,z+s*1.608,5.975,1.885,'#c3c5bc')
   for(let k=-2;k<=2;k++)rect(x+k*1.033,z+s*1.607,.072,1.841,'#b2b4ad')
  }
 }
 for(let x of [-195.587,-172.33,-160.432])rect(x,-220.344,2.257,16.532,stonePath)
 for(let s of duo){
  const z=-220.343+s*6.427
  for(let x of [-184.013,-160.418])rect(x,z,5.42,2.947,stonePath,0,.122)
 }
 // 沿书院较低的方窗墙排一列小乔木，地面其余地方留作通廊。
 rect(-266.278,-221.8,5.641,40.35,lawn,0,.623)
 rect(-266.34,-221.8,6.49,3.326,stonePath)
 rect(-264.849,-221.8,2.303,40.716,stonePath)
 for(let i of duo)for(let j=0;j<4;j++){
  const z=-221.8+i*(3.837+j*4.536)
  wuBracedTree(-266.595,z,5.421+(j%2)*.603,.278+j*.051)
 }
 for(let z of [-250.643,-243.941,-237.595,-206.377,-200.346,-193.027]){
  rect(-270.214,z,3.129,4.297,lawn,0,.368)
  wuBracedTree(-270.254,z,5.931,.311)
 }
 for(let x of [-259.414,-249.266,-239.118,-228.97,-218.822,-197.486,-186.893,-176.3,-165.707,-155.114,-144.521]){
  const z=x<-200?-258.52:-251.24
  rect(x,z,5.434,2.831,lawn,0,.391)
  wuBracedTree(x,z,6.541+(round(-x)%4)*.411,.331,false,x<-200?.656:.813)
 }
 rect(-239.019,-256.814,57.451,1.623,stonePath,0,.217)
 rect(-171.832,-243.776,55.132,3.03,stonePath,0,.244)
 rect(-232.464,-258.865,3.993,5.216,stonePath)
 rect(-170.697,-251.99,4.387,16.48,stonePath)
 rect(-273.153,-221.782,6.413,40.221,'#626b70',0,.472)
 rect(-276.946,-221.8,1.149,4.156,'#626b70')
 for(let z of [-239.881,-203.677])rect(-276.147,z,4.137,3.949,'#626b70',0,.424)
 rect(-274.811,-221.811,.17,39.445,'#efc075')
 for(let j=0;j<4;j++){
  const x=-264.118+j*11.759
  rect(x,-301.877,.761,1.279,'#b7b39d')
  B(x,-301.877,.041,.14,.146,3.549,0x4f5c62,6)
  B(x,-301.877,3.543,.766,.448,.146,0x42515c,6)
  B(x+.22,-301.877,3.444,.444,.376,.124,0xffedca,bulb,.808)
 }
 // 在食堂和北桥之间，竣工航拍能看到一对并排的浅灰棚顶和靠东的小平顶。
 // 只做外形。照片未标用途，沿路的入口不设独立地标。
 rect(-153.623,-286.051,25.493,25.812,'#c5c8c1',0,.571)
 rect(-153.613,-272.113,4.438,10.591,stonePath)
 rect(-144.037,-296.869,15.415,3.466,stonePath)
 for(let side of duo){
  const x=-156.737+side*3.427
  at(x,-286.514,0,()=>{
   cover(0,0,6.618,18.623)
   B(0,0,4.173,6.662,18.741,.201,0xd1d9da,6)
   B(0,0,4.369,6.465,18.644,.13,0x96a7b3,roof)
   for(let j=-2;j<=2;j++){
    B(j*1.363,0,4.493,.102,18.654,.068,0xb8c3c8,6)
    B(0,j*4.422,3.97,6.508,.163,.22,0xb5bfc3,6)
    for(let s of duo){
     B(s*2.751,j*4.422,.017,.196,.199,3.997,0x91a0a4,6)
     B(s*2.751,j*4.422,.023,.381,.377,.291,0xc3cac4,stone)
    }
   }
  })
 }
 B(-146.559,-290.654,.021,5.764,10.37,3.873,0xd8dcd6,stone)
 B(-146.559,-290.654,3.883,6.461,11.035,.32,0xe6e8df,6)
 B(-146.559,-290.654,4.191,5.947,10.456,.149,0x9ea6a4,roof)
 B(-143.617,-290.634,.104,.178,7.231,3.186,0x637076,screenWall)
 B(-146.589,-285.416,.086,2.911,.188,2.812,0x546770,curtain,.431)
 for(let z of [-302.533,-269.737])for(let x of [-162.536,-145.557])wuBracedTree(x,z,6.852,.478)
 for(let x of [-188.734,-181.759])for(let z of [-293.611,-284.633,-274.655])wuBracedTree(x,z,6.772,.343)

 // 活动楼与书院南翼之间的林下侧径。进门处有一对小圆灯。
 rect(-158.188,-170.673,8.134,5.851,stonePath,0,.312)
 rect(-176.835,-182.531,4.312,26.714,stonePath,0,.454)
 rect(-159.461,-196.551,38.919,3.237,stonePath,0,.313)
 for(let x of [-174.5,-169.983,-144.268,-139.51]){
  wuBracedTree(x,-171.426,6.421,.312)
  wuBracedTree(x,-193.306,6.078,.452)
 }
 for(let s of duo){
  B(-158.206+s*4.267,-170.791,0,.327,.331,.816,0x4b5359)
  B(-158.206+s*4.267,-170.791,.816,.301,.304,.216,0xffe8c0,bulb,.814)
  B(-158.206+s*4.267,-170.791,1.027,.363,.351,.085,0x4b5359)
 }
 for(let i=0;i<5;i++){
  const x=-255.349+i*9.481
  wuBracedTree(x,-184.425,7.747+(i%2)*.271,.275+i*.056)
  wuBracedTree(x+3.875,-174.29,8.519+(i%2)*.519,.226+i*.034)
 }
 seed=old
}

// 二期书院。按竣工图把长翼和方窗短翼分层，西侧端墙有通高玻璃条。
// 东院的楼翼略短、檐口低于西院，南边给校图上单列的学生活动中心留出位置。
function westAcademy(){
 const oldSeed=seed
 const shell=0xe5e8e8,alu=0xf1f1eb,lip=0xf6f5ed,edge=0xacb4ba
 const glass=0x264d50,louver=0x516065,dark=0x28393b,deck=0xb4bdc0
 const base=4.052,F=2.898,shade=0xc9d0d0
 const finish=f=>base+(f-1)*F
 // Four parapets, a perforated equipment screen down the ridge, and a
 // shorter line of rooftop plant on the flat strips along its edges.
 function top(w,d,h,court){
  B(0,0,h,w+.16,d+.156,.344,shell,cornice)
  B(0,0,h+.344,w-.68,d-.71,.123,deck,roof)
  for(let s of duo){
   B(0,s*(d*.5-.091),h+.344,w+.16,.339,.584,alu,cornice)
   B(s*(w*.5-.092),0,h+.344,.343,d-.548,.584,alu,cornice)
  }
  if(court){
   // 方窗翼顶层退到院内。逐格开窗，前方留出一道检修平台。
   const n=w>20?14:5,step=(w-.643)/n
   B(0,-d*.296,h+.462,w-.638,2.368,1.618,0x54676c,screenWall)
   B(0,-d*.296,h+2.079,w-.596,2.535,.209,lip,roof)
   B(0,-d*.296+1.188,h+.449,w-.576,.372,.512,shell,6)
   for(let k=0;k<=n;k++){
    const x=(k-n/2)*step
    if(k%2===0)B(x,-d*.296+1.36,h+.736,.197,.367,1.677,alu,6)
    B(x,-d*.296+1.133,h+.849,.456,.492,1.352,lip,6)
    if(k<n)B(x+step/2,-d*.296+1.286,h+1.917,step,.195,.178,alu)
   }
   lineOf(w>20?7:2,w*.859,(x,l,i)=>{
    B(x,.561,h+.455,l*.816,2.787,.578,i%3?0x818c92:0xa4b0b4,screenWall)
    B(x,.566,h+1.028,l*.816,2.763,.114,shell,roof)
    if(i%2)B(x,.469,h+1.139,l*.643,1.94,.443,0x91a1a8,condenser)
   })
   for(let z of [2.861,3.371])B(0,z,h+.47,w-.913,.265,.255,edge,6)
    if(w>20){
     B(12.507,1.443,h+.527,2.687,4.269,1.061,edge,screenWall)
     B(12.507,1.442,h+1.584,2.941,4.453,.153,lip,roof)
     B(12.509,1.462,h+1.734,1.571,2.434,.174,0x627376,6)
     for(let k=0;k<5;k++)B(-11.442+k*4.992,2.117,h+.471,.244,3.586,.451,0x91a0a3,6)
    }
  }else{
   // 高翼中央的白色设备屏，两侧机组间露出下沉检修道。
   B(0,0,h+.467,w-.86,1.236,1.941,alu,stone)
   B(0,0,h+2.408,w-.674,1.461,.216,lip,roof)
   lineOf(16,w-1.529,(x,u,i)=>B(x,0,h+2.619,u*.626,.844,.054,i%4?0xabb3b4:0x778890,screenWall))
   for(let s of duo){
    B(0,s*4.137,h+.455,w-1.448,.181,.269,0x93a2a7)
    B(0,s*4.619,h+.455,w-1.448,.263,.322,shade)
    for(let i=0;i<7;i++){
     const x=(i-3)*w*.133
     B(x,s*4.397,h+.477,.176,1.245,.339,0x82929a)
     if(i%2===0)B(x,s*4.343,h+.806,.198,1.597,.214,edge)
    }
   }
   for(let s of duo){
    let x=s*w*.22
    B(x,s*2.35,h+.482,w*.315,1.941,.917,0xb6bdc0,screenWall)
    B(x,s*2.35,h+1.399,w*.314,1.952,.122,alu,roof)
    for(let j=1;j<=6;j++){
     B(x+w*(j-3.5)*.052,s*2.35,h+1.521,2.263,1.414,.635,0xc4ccce,condenser)
     B(x+w*(j-3.5)*.052,s*2.35,h+2.152,1.536,.873,.089,0x71818a,screenWall)
    }
    B(-s*w*.184,s*2.274,h+.471,w*.205,1.56,.577,0x828f96,screenWall)
    B(-s*w*.184,s*2.274,h+1.048,w*.199,1.397,.18,shade,roof)
   }
  }
 }
 // End views have one slender vertical seam, with panel joints across
 // the solids only. The glazing runs past the edges of each floor.
 function end(d,f,door){
  const h=finish(f),width=(d-1.025)*.5
  B(0,-.129,.116,1.069,.269,h-.118,0x1d4340,curtain,.398)
  for(let s of duo){
   B(s*.532,.003,.076,.124,.26,h-.078,dark)
   let a=s*(d*.5-width*.5)
   B(a,.059,.083,width-.031,.198,h-.084,shade,stone)
   for(let j=0;j<f;j++){
    const y=j?base+(j-1)*F:0,dy=j?F:base
    B(a,.154,y+.126,width-.07,.123,dy-.133,shell)
    B(a,.19,y+dy-.067,width-.044,.159,.12,lip,cornice)
    const joint=width*(j%2?.165:.276)
    for(let t of duo)B(a+t*joint,.224,y+.153,.069,.053,dy-.222,0xc2c8c7)
    B(s*.227,.061,y+.081,.039,.184,dy-.088,0x657776,6)
   }
  }
  if(door){
   B(0,.223,0,2.36,.32,2.935,dark,curtain,.64)
   B(0,.739,2.935,3.709,1.573,.237,alu,cornice)
   for(let s of duo)B(s*1.196,.384,.005,.129,.143,2.909,edge)
  }
 }
 function wing(x,z,w,d,f,index){
  const h=finish(f)
  at(x,z,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w-.19,d-.26,.314,louver,stone)
   B(0,0,.314,w-.45,d-.643,h-.314,glass)
   for(let s of duo){
    at(s*w*.5,0,H*s,()=>end(d,f,index<2?s>0:s<0))
    at(0,s*d*.5,s===1?0:PI,()=>{
     const n=round(w/2.981)
     B(0,-.108,.31,w-.26,.344,base-.31,0x24424a,curtain,.362)
     for(let j=1;j<f;j++){
      let y=base+(j-1)*F
      B(0,-.192,y,w-.344,.338,F-.032,j%2?0x415a63:0x33535a,sash,((j*3+index)%11)*.091)
      B(0,.017,y-.173,w+.123,.776,.682,alu,cornice)
      B(0,.031,y+.509,w,.381,.227,shade)
      B(0,.033,y+F-.479,w,.21,.116,0x98a7aa)
     }
     for(let i=0;i<=n;i++){
      let xx=(w-.47)*(i/n-.5)
      B(xx,.141,.019,.446,.512,h-.02,alu,stone)
      if(i<n)B(xx+(w-.47)*.48/n,-.012,base+.04,.111,.219,h-base-.04,index%2?edge:shade)
     }
     const narrow=index===0&&s<0
     B(0,narrow?.201:.37,base-.459,w-.202,narrow?.631:1.076,.295,lip,cornice)
     B(0,narrow?.343:.672,base-.511,w-.211,narrow?.291:.414,.071,edge,6)
     for(let j=0;j<n;j++){
      let xj=(w-.47)*((j+.5)/n-.5)
      B(xj,.127,.338,.116,.196,3.147,0x55707b,6)
      B(xj,.114,2.641,(w-.47)/n-.37,.169,.089,edge,6)
     }
     // 庭院一侧的一楼玻璃门藏在连续遮雨檐后，两端留出完整走道。
     if(s===(index%2?-1:1))for(let u of duo){
      at(u*(w-.47)*4/n,.228,0,()=>{
       gateGlass((w-.47)*1.629/n,2.951,.216,0x2d474f,0xb4bfbb,4)
       B(0,.229,2.947,5.815,.669,.224,0x677b7e,6)
       B(0,index<2?1.018:.651,3.127,5.965,index<2?2.256:1.517,index<2?.231:.133,lip,6)
       B(0,index<2?1.301:.895,3.04,1.842,.423,.091,0xffebc0,bulb,.802)
      },.227)
     }
    })
   }
   top(w,d,h,false)
  })
 }
 // On the west elevation, each pair of recessed bays trades places with
 // the next pair every other storey. Glass stairs flank the shorter wing.
 function court(x,z,a,w,d,gap,rows,bays){
  const h=finish(rows+1)
  at(x,z,a,()=>{
   cover(0,0,w+2*gap,d)
   B(0,0,base-.192,w+.052,d+.228,.561,lip,cornice)
   for(let s of duo){
    B(0,s*d*.253,base-.324,w+.028,.374,.178,shade,6)
    B(s*w*.196,0,base-.347,.456,d-.761,.184,edge,6)
    B(0,s*d*.228,base-.389,2.942,.119,.084,0xffefce,bulb,.755)
   }
   for(let k=-1;k<=1;k++)B(k*w*.337,0,base-.245,.261,d-.352,.166,0xb6bbbb,6)
   B(0,0,base+.366,w-.423,d-.638,h-base-.366,0x243e40)
   for(let u of duo){
    const px=u*(w+gap)*.5
    B(px,0,.013,gap+.031,d-1.116,base-.182,dark,curtain,.432)
    for(let v of duo){
     B(px,v*(d*.5-.489),.026,gap+.042,.176,.31,edge,stone)
     B(px,v*(d*.5-.502),2.788,gap+.014,.24,.119,0x647979,6)
     for(let t=-1;t<=1;t++)B(px+gap*t*.298,v*(d*.5-.489),.066,.094,.164,3.771,0x667576,6)
    }
    B(px-u*(gap*.5+.067),0,.046,.163,d-1.109,.219,edge,stone)
    for(let i=-1;i<=1;i++)B(px-u*(gap*.5+.051),i*d*.298,.032,.145,.139,3.722,0x899496,6)
    B(px,0,base-.171,gap+.037,d-1.098,h-base-.695,0x213d3a,curtain,.566)
    B(px,0,h-.866,gap+.048,d-1.046,.445,deck,roof)
    for(let s of duo){
     const sz=s*(d*.5-.541)
     B(px,sz,base-.144,gap+.042,.247,.211,edge)
     for(let i=1;i<rows;i++)B(px,sz+s*.062,base+i*F-.116,gap+.045,.214,.134,0x718082)
     for(let i=1;i<rows;i++)B(px,sz+s*.072,base+i*F-1.519,gap+.034,.137,.074,0x455f62)
     for(let i=-1;i<=1;i++)B(px+gap*i*.271,sz+s*.036,base+.068,.097,.232,h-base-.934,0x577273)
     B(px,sz+s*.54,base-.354,gap+.048,1.394,.211,alu,cornice)
    }
   }
   for(let side of duo){
    at(0,side*d*.5,side>0?0:PI,()=>{
     // 西面竣工鸟瞰中，横楼每层十四格。四格一组的凹阳台夹着通窗，
     // 阳台侧隔板随层左右交替，方窗并不是平贴的一条蓝色长窗。
     const step=(w-.304)/bays,outer=a<0&&side>0
     for(let s of duo){
      for(let p of [.196,.457]){
       B(w*s*p,-.596,.026,.637,.833,base-.217,shell,stone)
       B(w*s*p,-.596,.008,.782,.952,.302,louver,stone)
       B(w*s*p,-.574,base-.551,.833,.961,.228,shade,cornice)
      }
      B(w*s*.336,-1.119,base-.307,1.695,.412,.144,0xffefca,bulb,.727)
     }
     B(0,.097,base-.377,w+.021,1.72,.267,lip,cornice)
     if(outer){
      B(0,.884,base-.429,w+.088,.266,.113,edge,6)
      B(0,.411,base-.451,4.349,.134,.088,0xffedbf,bulb,.794)
      for(let k=-3;k<=3;k++){
       if(!k)continue
       const x=k*4.031
       B(x,-2.018,base-.282,.201,4.194,.277,shade,cornice)
       if(abs(k)===2)B(x,-2.164,base-.393,.167,1.719,.143,0xffe9c5,bulb,.635)
      }
     }
     for(let j=0;j<rows;j++){
      const y=base+j*F
      // 阳台背墙退进约一米，白色框口和矮栏各在自己的平面上。
      B(0,-.166,y+.203,w-.055,.319,F-.233,glass,sash,((j*5+rows)%9)*.113)
      B(0,.276,y-.024,w+.076,1.443,.273,lip,cornice)
      B(0,.427,y+.246,w-.048,.973,.392,shell,cornice)
      B(0,.035,y+1.762,w-.126,.144,.098,0x9eafaf)
      for(let i=0;i<bays;i++){
       const x=step*(i+.5-bays*.5)+(j%2?-.018:.018)*step
       const bay=bays===14?i>=2&&i<=5||i>=9&&i<=12:i>=1&&i<=4
       const deep=bay&&outer
       B(x-step*.5,.348,y+.626,step*.335,1.009,F-.64,alu,6)
       if(deep){
        const s=j%2?-1:1
        B(x+s*.188*step,.361,y+.641,step*.249,.65,F-.683,0x96a5a8,6)
        B(x+s*.185*step,.72,y+.663,step*.231,.136,F-.794,0xd0d8d7,6)
        B(x,.697,y+.643,step*.652,.107,.628,0xafbdc0,pane,.174)
        B(x,.741,y+1.252,step*.689,.134,.088,edge,cornice)
        if(j===rows-1)B(x,.728,y+.752,step*.66,.107,.799,shade,stone)
       }else{
        B(x,.699,y+.628,step*.684,.081,F-.671,
         bay?0x36515b:0x264547,pane,((j*5+i*3+1)%17)*.047)
        B(x,.77,y+.629,.083,.173,F-.681,edge,6)
        B(x,.765,y+1.828,step*.695,.135,.099,0x8d9c9d,6)
       }
      }
     }
     B(w*.5-.153,.317,base+.351,step*.349,.993,h-base-.354,alu)
    })
   }
   top(w,d,h,true)
  })
 }
 // 西院两座十一层长楼各伸出一片山墙。两侧玻璃梯间退到方窗墙后。
 wing(-33.73,-27.59,55.84,13.24,11,0)
 wing(-33.73,27.59,55.84,13.24,11,1)
 court(-51.61,0,-H,31.202,11.278,5.39,8,14)
 // 从西面能越过短楼看到东院的方窗回廊。两院之间留一条南北通道。
 wing(33.07,-11.822,54.394,12.276,9,2)
 wing(33.07,14.736,54.394,12.276,9,3)
 court(54.283,1.457,H,10.302,10.447,1.991,8,6)
 function garden(x,z,w,depth,n,gap){
  for(let s of duo){
   let dz=z+s*(depth*.5+gap)
   rect(X+x,Z+dz,w,depth,'#8eb359',0,.958)
   for(let i=0;i<n;i++){
    const u=x+(.5+i-.5*n)*w/n,v=dz+(i%2?1:-1)*depth*.099*s
    rect(X+u,Z+v,3.975,3.877,'#b9bc9a',0,.617)
    rect(X+u,Z+v,3.434,3.358,'#769955',0,.614)
    tree(u,v,6.831-.397*i+(s>0?.493:0),s>0?.422:.31,{crown:n===4?.597:.756})
    if(i%2)continue
    B(u,dz-s*(depth*.5-.404),.014,3.488,.593,.402,0xb4b9b1,stone)
    B(u,dz-s*(depth*.5-.404),.414,3.523,.638,.149,0xb88456,cornice)
   }
  }
 }
 garden(-25.821,0,34.437,12.832,3,3.867)
 garden(26.915,1.457,34.224,4.04,4,2.061)
 // 阳台板下的阴影收口。在山墙灰玻璃后分出层间横梁。
 for(let [x,z,w,depth,h] of [[-33.73,-27.59,55.84,13.24,11],[-33.73,27.59,55.84,13.24,11],[33.07,-11.822,54.394,12.276,9],[33.07,14.736,54.394,12.276,9]]){
  for(let s of duo){
   for(let j=1;j<h;j++)B(x+s*(w*.5+.014),z,finish(j)-.15,.122,1.084,.169,0x516564)
   B(x,z+s*(depth*.5+.084),.268,w-.957,.289,.312,0x647476,stone)
   for(let k=1;k<=4;k++)B(x+w*(k/5-.5),z+s*(depth*.5+.349),3.51,1.647,.449,.151,0xffefcd,bulb,.751)
  }
 }
 seed=oldSeed
}

// 国际创新药学院「餐厅及未来超市」里的蓝卡座、玻璃色块和浅木桌椅。
// 照片没有交代座位的朝向，选东南角临窗的一跨展示。
function wuDiningWindow(){
 const lit=69,oak=0xe8c49a,iron=0x292729,frame=0x25313a
 B(0,3.481,.134,10.599,7.257,.046,0xcac7bb,lit)
 for(let i=-3;i<=3;i++)B(i*1.431,3.504,.179,.016,7.023,.009,0xb1ac9c,lit)
 for(let i=1;i<=4;i++)B(0,1.418*i,.179,10.516,.016,.009,0xb1ac9c,lit)
 B(0,3.5,3.485,10.621,7.235,.108,0xf0ece1,lit)
 B(0,0,.147,10.59,.211,3.413,0x54392c,lit)
 B(0,.167,1.245,8.426,.174,2.188,0xe5dad2,lit)
 // 各列单独分缝，黄、青、酒红三色穿过上沿的深色横带。
 let u=-4.199
 for(let [w,panels] of [
  [.674,[[1.966,0x708b88],[3.412,0x832b21]]],
  [1.321,[[1.822,0x47738a],[2.938,0xc48317],[3.412,0x174756]]],
  [1.046,[[1.94,0xbc8733],[2.938,0xd08f78],[3.412,0x89531e]]],
  [1.176,[[1.913,0x447486],[2.938,0x83b6ba],[3.412,0x18475b]]],
  [1.053,[[1.913,0xa2641b],[2.938,0x9cc7c8],[3.412,0x164156]]],
  [1.059,[[1.862,0x9c3b24],[2.938,0xc98217],[3.412,0x244c54]]],
  [1.328,[[1.863,0xe2a55c],[2.938,0xae6910],[3.412,0x173a4d]]],
  [.741,[[1.898,0x8b3d25],[2.515,0x678083],[3.412,0x842d23]]]
 ]){
  let y=1.272
  for(let [v,col]of panels){
   B(u+w/2,.269,y,w-.046,.073,v-y-.043,col,lit)
   y=v
  }
  u+=w
 }
 B(0,.428,.236,8.566,.321,1.174,0x20344c,lit)
 B(0,.793,.217,8.551,.72,.501,0x192735,lit)
 B(0,.829,.683,8.58,.711,.143,0x22364d,lit)
 for(let i=-5;i<=5;i++)B(i*.727,.59,.817,.035,.047,.566,0x191e2a)
 for(let s of duo){
  B(s*4.583,1.376,.168,.564,2.761,3.287,0x3b2820,lit)
  B(s*4.208,1.459,.184,.148,.105,3.173,0x4f3125,lit)
  B(s*4.211,2.698,.178,.144,.154,3.253,0x43291c,lit)
  for(let j=0;j<4;j++){
   B(s*4.27,1.386,.767+j*.679,.265,2.648,.107,0x6f4a2a,lit)
   B(s*4.217,2.014,.699+j*.679,.072,.217,.057,0xffdb9e,bulb,.879)
   B(s*4.217,.843,.699+j*.679,.076,.201,.056,0xffdb9e,bulb,.879)
  }
 }
 // 黑管椅的靠背与桌板同色，前景保留两张圆桌。
 function chair(x,z,a=0){
  at(x,z,a,()=>{
   for(let s of duo){
    B(s*.288,.239,.178,.046,.055,1.079,iron)
    B(s*.288,-.224,.178,.046,.055,.551,iron)
   }
   B(0,0,.687,.584,.554,.067,oak,lit)
   B(0,.263,.968,.54,.058,.281,0xf2d5af,lit)
   B(0,.265,1.225,.62,.066,.052,iron)
  })
 }
 function table(x,z,circular){
  B(x,z,.187,1.743,circular?1.639:1.418,.011,0xb6b0a3,lit)
  B(x,z,.198,1.201,.699,.01,0xa9a394,lit)
  B(x,z,.201,.776,.438,.052,iron)
  B(x,z,.198,.107,.118,.839,iron)
  if(circular){
   B(x,z,1.008,1.469,.604,.078,oak,lit)
   for(let s of duo){
    B(x,z+s*.428,1.008,1.184,.252,.078,oak,lit)
    B(x,z+s*.631,1.008,.784,.154,.078,oak,lit)
    chair(x+s*1.046,z+s*.144,s*1.405)
    chair(x+s*.189,z-s*1.073,s<0?.131:PI+.102)
   }
  }else{
   B(x,z,1.011,1.709,.824,.078,oak,lit)
   for(let s of duo)chair(x+s*.428,z+.757)
  }
 }
 for(let i=0;i<4;i++)table((i-1.5)*2.049,1.579,false)
 for(let s of duo)table(s*2.187,4.801,true)
 for(let x of [-3.309,0,3.309]){
  B(x,1.725,2.744,.034,.036,.766,iron)
  B(x,1.725,2.643,.184,.185,.179,0xe8e1d7,lit)
  B(x,1.725,2.526,.284,.286,.131,0xf5f3ec,lit)
  B(x,1.725,2.467,.352,.353,.077,0xffedbb,bulb,.851)
 }
 B(0,5.347,3.421,8.652,.228,.086,0xfff2ce,bulb,.894)
 // 立梃、窗下反光带和高窗围绕同一个转角，窗下的座位可从两边看见。
 function windowWall(w,n){
  B(0,0,.146,w,.146,.399,0x557381,curtain,.027)
  B(0,0,2.91,w,.153,.641,0x365964,curtain,.282)
  for(let y of [.124,.478,2.843])B(0,0,y,w,.188,.089,frame)
  for(let i=0;i<=n;i++)B(w*(i/n-.5),0,.129,.079,.19,3.454,frame)
 }
 at(0,7.109,0,()=>windowWall(10.659,9))
 at(-5.326,3.423,-H,()=>windowWall(7.405,6))
 B(5.27,3.427,.131,.218,7.428,3.416,0x40505a)
 B(5.133,4.041,.198,.089,4.036,3.241,0xe0d8ca,lit)
}

// 南北向的一期食堂。靠河的西墙贯通南北，东北退台，东南是朝小广场的宽翼。
function eastDining(){
 const brick=0xa95940,y2=4.557,y3=8.654,deck=12.906
 cover(-4.464,0,20.184,42.225)
 cover(10.13,5.316,9.251,31.594)
 B(-4.46,0,0,20.187,42.254,.134,0xaaa8a0,stone,-.837)
 B(10.217,5.341,0,9.206,31.545,.134,0xb8afa5,stone,-.837)
 // 两面餐厅玻璃之间的柱廊。首层东侧内凹门厅向外过渡到小广场。
 for(let [y,h,light] of [[.132,3.461,.831],[y2,3.092,.711],[y3,2.933,.628]]){
  const z=y<1?.15:.033
  wuGlassHall(-4.414,z,y,16.438,38.884,h,light,0x344e57)
  if(y<1){
   wuGlassHall(7.382,-4.232,y,7.424,9.203,h,.467,0x334854)
   wuGlassHall(6.376,4.706,y,5.226,8.628,h,.653,0x35454d)
   at(3.997,14.204,H,wuDiningWindow)
  }else wuGlassHall(8.044,5.356,y,8.674,28.362,h,light+.049,0x364d56)
  for(let s of duo){
   B(-4.418,19.434*s+z,y+.031,16.382,.165,.182,0x4d555a,stone)
   B(-12.647,12.683*s+z,y,.238,3.885,h,0x874634,fired)
  }
  B(-12.718,-.481,y,.219,13.432,h,0x424a4c,screenWall)
  B(12.402,-7.782,y,.258,1.922,h,brick,fired)
  if(y>1)B(8.031,19.516,y+.081,8.475,.17,.168,0x555757,stone)
 }
 B(-12.884,1.257,.159,.115,3.132,2.674,0x7d898b,screenWall)
 for(let dz of [-6.233,-1.978,11.899,18.463]){
  B(12.423,dz,.134,.724,.754,3.457,brick,heritageBrick)
  B(12.423,dz,.133,.766,.803,.176,0x73685c,stone)
 }
 for(let x of [-10.09,-4.244,3.129,8.962]){
  B(x,20.142,.129,.606,.621,3.488,brick,heritageBrick)
  B(x,20.14,.133,.657,.688,.212,0x776c5f,stone)
 }
 for(let x of [-8.992,-2.751,1.624])B(x,-19.792,.132,.439,.531,3.483,0x373a3d)
 // 内退的门厅有两组双开玻璃门，门上装气窗，外排砖柱支住雨篷。
 at(11.117,4.628,H,()=>{
  B(0,-1.137,.147,8.483,2.177,.043,0xc8c1af,69)
  B(0,-1.052,3.407,8.661,2.334,.123,0xdfdbce,69)
  B(0,-2.037,.14,8.491,.176,3.318,0x698989,69)
  B(0,-1.911,.19,8.027,.115,.294,0x354749)
  B(0,-1.924,2.669,8.012,.116,.16,0x455254)
  for(let i=-3;i<=3;i++)B(i*1.208,-1.922,.203,.096,.126,3.263,0x4c6061)
  for(let i=-1;i<=1;i++)B(i*2.44,-1.917,3.036,1.12,.136,.083,0xfcf3d2,bulb,.885)
  B(0,.013,3.37,8.139,.289,.177,0x2b323b)
  for(let s of duo){
   B(s*4.067,-1.057,.142,.182,2.237,3.351,0x304853,curtain,.144)
   B(s*3.337,-.105,.139,1.337,.134,2.636,0x4d6f74,curtain,.221)
   B(s*1.308,-.097,.145,2.615,.107,.398,0x5c7d8b,curtain,.22)
   B(s*1.308,-.132,1.322,2.611,.094,.109,0xabc3bd)
   B(s*2.611,-.094,.14,.117,.151,2.644,0x26343a)
   B(s*2.243,-1.113,3.324,1.72,.222,.102,0xffe7c2,bulb,.812)
   B(s*1.311,.583,.134,2.463,1.149,.023,0x686058)
   for(let t of duo){
    const u=s*1.311+t*.13
    B(u,.075,1.036,.052,.08,.83,0xd8d5c9)
    for(let y of [1.109,1.799])B(u,-.019,y,.052,.129,.058,0x716e64)
   }
  }
  B(0,-.084,2.765,8.107,.129,.716,0x3b5562,curtain,.719)
  B(0,-.064,2.708,8.214,.168,.14,0x252d31)
  B(0,-.072,.148,8.128,.187,.126,0x21292f)
  for(let i=-3;i<=3;i++)B(1.311*i,-.041,.131,.087,.142,3.413,0x27333a)
 })
 // 东边有一方低台，高差与实拍中两条深色檐口相接。
 cover(15.355,2.363,7.634,10.263)
 B(15.581,2.32,0,7.179,10.394,.132,0xada9a3,stone,-.837)
 for(let s of duo){
  B(17.891,2.43+s*4.408,.127,.621,.629,3.545,brick,heritageBrick)
  B(17.891,2.43+s*4.408,.127,.693,.701,.229,0x716764,stone)
 }
 for(let z of [-.441,2.377,5.163])B(16.211,z,3.48,.269,.295,.102,0xffde9f,bulb,.86)
 wuMetalBand(16.76,2.438,3.579,5.119,11.314,.978,5)
 B(16.718,2.427,y2,4.818,11.131,.117,0xc2bfb5,roof)
 wuGlassHall(15.452,2.369,y2,3.942,9.776,3.084,.71,0x475965)
 for(let z of [-1.91,6.868])B(17.501,z,y2,.174,.908,3.059,0x994831,fired)
 wuMetalBand(16.673,2.432,7.646,5.281,11.58,1.008,5)
 B(16.711,2.429,y3,4.847,11.106,.107,0xd4cebf,roof)
 for(let s of duo)B(16.725,2.428+s*5.65,y3,5.197,.226,.34,0x575d60,cornice)
 B(19.086,2.429,y3,.229,11.251,.347,0x5a5f5d,cornice)
 // 上下层水平折檐保持连续，北端比东南宽翼窄一跨。
 for(let [y,h,n] of [[3.588,.969,5],[7.645,1.009,5],[11.571,1.335,6]]){
  wuMetalBand(-4.451,0,y,20.146,42.344,h,n,n===6)
  wuMetalBand(10.093,5.269,y,9.021,31.799,h,n,n===6)
  for(let i=0;i<5;i++){
   B(13.479,17.942-i*5.976,y-.123,.239,.244,.098,0xffda99,bulb,.826)
   B(-12.014+i*5.869,20.313,y-.119,.248,.238,.096,0xffe4ba,bulb,.773)
  }
 }
 wuTerraceRail(0,21.044,y2,28.696)
 wuTerraceRail(14.475,14.563,y2,12.886,H)
 wuTerraceRail(14.456,-6.788,y2,6.964,H)
 wuTerraceRail(5.511,-15.647,y2,10.598,H)
 wuTerraceRail(10.027,-10.396,y2,8.787)
 wuTerraceRail(-4.46,-21.031,y2,19.824)
 wuTerraceRail(-14.361,0,y2,42.074,H)
 wuBoxBench(12.592,15.028,.136,2.781,0xb67435,H)
 wuBoxBench(-7.179,20.168,.134,2.482,0xbb713e)
 // 航拍可见浅色屋面、西侧细长高边和北端横台，中央有银白色机组。
 B(-4.397,0,deck,19.628,41.782,.097,0xc4c1b7,roof)
 B(9.768,5.231,deck,8.951,31.353,.097,0xc2c0b7,roof)
 for(let [x,z,w,d,h] of [
  [-14.047,0,.855,42.175,.774],[.016,20.911,28.781,.473,.513],[-4.39,-20.887,19.779,.489,.561],
  [5.286,-15.639,.552,10.701,.554],[9.897,-10.232,9.048,.615,.58],[14.29,5.261,.582,31.623,.504]
 ]){
  B(x,z,deck,w,d,h,0x414649)
  B(x,z,deck+h,w+.04,d+.041,.079,0x696c68,cornice)
 }
 at(0,0,0,()=>{
  B(-4.231,-15.702,0,16.727,8.374,.308,0x949693,stone)
  B(-4.239,-15.681,.301,16.419,8.112,.087,0xcccabf,roof)
  for(let i=1;i<=4;i++)B(-12.462+3.304*i,-15.641,.388,.055,8.057,.013,0xb5b6ae)
  B(-11.916,3.865,0,1.045,29.184,.587,0x777d7b,screenWall)
  B(-11.916,3.847,.574,1.183,29.285,.094,0xb5b7af,cornice)
  B(-.208,-2.715,0,12.418,10.328,.233,0x8c9391,stone)
  for(let i=0;i<3;i++)for(let k=0;k<2;k++){
   let x=-4.288+i*4.032,z=-5.519+5.398*k,h=1.282+((i+k)%3)*.267
   B(x,z,.227,3.267,3.351,h,0xbec6c6,condenser)
   B(x,z,.206+h,3.325,3.408,.119,0xe0e0d7,cornice)
   B(x,z,.316+h,1.696,1.67,.083,0x9ca6a7,screenWall)
   B(x,z-1.612,.225,.734,.49,h*.81,0xb0b6b7,stone)
  }
  B(.132,-2.921,.226,11.33,.897,.661,0x91a0a6,screenWall)
  B(.138,-2.913,.862,11.381,.945,.144,0xc5cac8,cornice)
  for(let i=0;i<3;i++){
   B(8.192,-5.404+i*2.556,0,1.978,1.992,1.088,0x9fa8a7,condenser)
   B(8.181,-5.404+i*2.556,1.076,2.05,2.048,.116,0xdaddd3,cornice)
  }
  for(let i=0;i<2;i++)for(let s of duo)wuBoardRow(.47+s*3.99,6.632+i*2.644,.013,7.651,5)
 },deck+.093)
}
// 未来校区西区图书馆：两座垂直布置的现代阅读楼翼（白石水平明框、蓝灰幕墙、悬挑阅览室、书页遮阳翼片与挑高入口）
// 西北转角在分区图上归图书馆。正门仍朝南，柱列后退一步留出穿过的净宽。
// 室内仅表现两层高门厅，书架、桌面、挑廊与灯具为场景补绘。
function wuLibraryHall(){
 const post=0x34434a,silver=0xb5c1c2,cream=0xe1ded0,timber=0x9e714d
 const glass=0x315465,amber=0xffe5a2
 // 二层挑廊压在深色后墙上，进门方向能看见扶手。
 B(0,4.8,9.478,20.98,10.765,.278,0xd2cebd,cornice)
 B(0,1.823,4.715,21.036,4.287,.347,0xb5b9b7,cornice)
 B(0,3.931,4.632,21.194,.282,.317,post,cornice)
 B(0,3.874,5.051,20.859,.111,.931,0x749094,curtain,.026)
 B(0,3.926,5.983,20.871,.146,.107,post)
 B(0,-.272,5.038,20.922,.186,4.436,0x375565,curtain,.185)
 for(let i=-4;i<=4;i++){
  B(i*2.044,-.169,5.049,.128,.149,4.394,post)
  B(i*2.278,3.949,5.052,.081,.144,.934,post)
  B(i*2.067,5.734,9.362,.168,7.414,.168,timber)
  if(i%2===0)B(i*2.067+.31,6.25,9.342,.133,5.483,.131,0xffefcd,bulb,.911)
 }
 B(0,-.269,.459,20.939,.213,4.254,0xc6b497,stone)
 B(0,-.077,1.933,8.966,.227,1.707,0x283e48)
 // 抽象的打开书页，不臆造校名字体和院徽。
 for(let s of duo){
  for(let j=0;j<4;j++)B(s*(.119+j*.224),.069,2.263+j*.082,.227,.142,.821,0xeee0b3)
  for(let j=0;j<3;j++)B(s*(2.552+.431*j),.061,2.807,.143,.168,.602,0x8a998c)
 }
 B(0,2.647,.452,8.527,1.139,1.064,0x926345)
 B(0,2.662,1.497,8.767,1.339,.137,0xede0bf,stone)
 B(0,3.214,.539,8.471,.141,.134,post)
 for(let s of duo){
  B(2.717*s,2.671,1.622,.106,.174,.372,post)
  B(2.719*s,2.643,1.946,.947,.238,.548,0x3d484b)
  B(2.729*s,2.515,1.981,.847,.029,.465,0x62949e,curtain,.642)
  B(1.364*s,3.218,.693,2.374,.087,.673,0xbc8c59)
  B(s*7.253,1.544,.447,.586,.607,4.277,0xc1c1b4,stone)
  // 书脊位于过道侧，留出通向两端书架的空间。
  at(s*10.078,5.161,s>0?-H:H,()=>{
   const palette=[0x456574,0xad674b,0x67867a,0xe2cf99,0x7e5444,0xa99567,0x374958]
   B(0,-.138,.453,8.035,.234,3.728,0x6a513e)
   for(let x of [-3.985,-1.323,1.323,3.985])B(x,.198,.448,.147,.783,3.741,timber)
   for(let j=0;j<5;j++){
    B(0,.178,.533+j*.873,8.175,.782,.144,j===4?cream:timber)
    if(j===4)continue
    for(let i=0;i<18;i++){
     const u=(i-8.5)*.438,k=(i*3+j*5+(s+1)*3)%7
     B(u,.206,.667+j*.873,.379,.474,.549+.071*(k%3),palette[k])
     if((i+j)%4===0)B(u,.455,.746+j*.873,.284,.043,.064,0xe8ddb9)
    }
   }
  })
  wuBoxBench(6.915*s,6.781,.468,3.716,0xbb8550,H)
  // 玻璃门两边的固定扇，中间双扇推到侧边。
  B(s*6.512,9.907,.456,8.169,.253,4.278,glass,curtain,.521)
  B(s*6.443,10.09,.479,8.074,.179,.208,post)
  B(s*3.571,9.674,.473,2.227,.14,3.754,0x345b69,curtain,.317)
  B(s*2.356,9.982,.464,.128,.741,4.306,post)
  B(s*2.537,10.208,1.289,.083,.093,1.22,amber)
  B(s*2.536,10.197,2.43,.199,.128,.079,silver)
  B(s*7.231,9.853,.501,.155,.687,8.83,post)
  for(let j=0;j<3;j++)B(s*(4.583+j*2.374),10.11,.458,.134,.189,4.219,silver)
  B(s*6.462,10.103,3.627,8.167,.149,.107,silver)
  B(s*5.128,11.746,4.68,.182,3.819,.12,amber,bulb,.81)
  B(s*5.52,10.452,1.415,.824,.143,1.608,0xd3cab4)
  for(let j=0;j<4;j++)B(s*5.524,10.531,1.762+.261*j,j===3?.65:.419,.087,.107,0x48726c)
 }
 B(0,9.857,4.798,21.278,.791,.346,silver,cornice)
 B(0,9.926,5.124,21.319,.241,4.428,glass,curtain,.603)
 for(let i=-4;i<=4;i++)B(2.287*i,10.054,5.129,.136,.211,4.463,post)
 B(0,11.508,4.254,10.921,3.773,.236,post,cornice)
 B(0,13.314,4.456,11.146,.288,.142,silver,cornice)
 B(0,10.137,4.074,4.828,.327,.217,0x485b5c)
 B(0,11.227,.444,4.859,1.871,.045,0x5f6964)
 for(let j=-2;j<=2;j++)B(j*1.849,12.041,4.178,.603,.261,.085,0xffe4a7,bulb,.86)
}


function futureStacks(){
 const stoneW=0xeeede7,stoneHi=0xf7f6f1,stoneMid=0xdcdfdc,plinth=0xb7bcc0
 const darkFrame=0x45525d,midFrame=0x667480,alu=0xcfd5da
 const glassDeep=0x2a4a5e,glassBlue=0x395e75
 const warmLed=0xffefc8

 // 水平白石檐带与下方暗色阴影滴水线
 function slabBand(x,z,y,w,d,h=.46,cap=false){
  B(x,z,y,w,d,h,stoneHi,cornice)
  B(x,z,y-.16,w-.26,d-.26,.16,darkFrame)
  if(cap)B(x,z,y+h,w+.06,d+.06,.12,stoneHi,roof)
 }

 // 书页状竖向遮阳翼片（沿 X 排布，进深呈确定性微起伏）
 function finsX(x0,zFace,y,h,n,span,baseD,dirZ,thick=.22){
  let step=n>1?span/(n-1):0
  for(let i=0;i<n;i++){
   let fx=x0+(n>1?i*step-span*.5:0)
   let dp=baseD+.20*sin((i+.5)*1.18)
   B(fx,zFace+dirZ*dp*.5,y,thick,dp,h,i%2?stoneW:stoneHi,i%3===0?cornice:stone)
  }
 }

 // 书页状竖向遮阳翼片（沿 Z 排布）
 function finsZ(xFace,z0,y,h,n,span,baseD,dirX,thick=.22){
  let step=n>1?span/(n-1):0
  for(let i=0;i<n;i++){
   let fz=z0+(n>1?i*step-span*.5:0)
   let dp=baseD+.18*sin((i+.7)*1.24)
   B(xFace+dirX*dp*.5,fz,y,dp,thick,h,i%2?stoneW:stoneHi,i%3===0?cornice:stone)
  }
 }

 // 细长白柱与暗色柱础
 function colPair(x,z,y,h,r=.46){
  B(x,z,y,r+.14,r+.14,.32,darkFrame,stone)
  B(x,z,y+.32,r,r,h-.32,stoneHi,stone)
 }

 // 1. 北翼，四层，门朝+z。
 at(-139,-89,0,()=>{
  // 地面排树覆盖（南向台阶止于 z+15.2，距南侧道路 z-66 留足通道）
  cover(0,0,52.4,28.4)
  cover(-2.0,14.5,21.0,1.8)

  B(0,-1.4,0,51.2,24.8,.45,plinth,stone)
  B(-19.4,12.2,0,12.4,2.4,.45,plinth,stone)
  B(17.4,12.2,0,16.4,2.4,.45,plinth,stone)
  B(-2.0,12.3,0,22.0,2.6,.45,0xd2d0c8,stone)
  B(-2.0,14.0,0,21.6,.80,.30,0xc9c7bf,stone)
  B(-2.0,14.8,0,21.2,.80,.15,0xc0beb6,stone)

  // --- 一二层无重叠内核（y0.45..9.85，西面退至 x-23.5，南向大厅退至 z+9.3） ---
  B(.75,-6.733,.449,48.5,12.729,9.398,stoneW,stone)
  B(-18.095,4.462,.449,10.813,9.684,9.397,stoneW,stone)
  B(16.853,4.462,.449,16.288,9.684,9.397,stoneW,stone)
  B(17.6,10.95,0.45,14.8,3.3,9.40,stoneW,stone)
  B(-18.5,10.95,0.45,10.0,3.3,9.40,stoneW,stone)

  // 深灰竖向交通核框体（东侧、北东侧与西北内角，呼应二期石材+深灰竖框特征）
  B(25.55,-7.6,0.45,1.3,5.6,18.615,darkFrame,stone)
  B(26.25,-7.6,1.20,.24,2.8,17.643,glassDeep,curtain,.48)
  B(25.55,-7.6,19.065,1.44,5.76,.14,midFrame,roof)
  B(15.2,-13.3,0.45,4.2,1.6,18.615,darkFrame,stone)
  B(15.2,-14.15,1.20,2.1,.24,17.744,glassDeep,curtain,.42)
  B(15.2,-13.3,19.065,4.34,1.74,.14,midFrame,roof)
  B(-14.2,-12.5,0.45,2.4,2.6,18.615,darkFrame,stone)
  B(-14.2,-12.5,19.065,2.54,2.74,.14,midFrame,roof)

  // --- 南向挑高透明入口大厅（x-13.2..+9.2, z9.85, 双层通高9.4m） ---
  at(-2,0,0,wuLibraryHall)
  // 门厅外廊6根细长白柱与深阴影吊顶筒灯
  for(let i=0;i<6;i++)colPair(-12.2+i*4.08,13.25,0.45,9.20,.48)
  B(-2.0,11.75,9.56,22.4,4.1,.28,darkFrame)
  for(let i=0;i<5;i++)B(-10.0+i*4.0,12.15,9.48,.95,.42,.08,warmLed,bulb,.90)

  // --- 南向左右两翼一二层（退凹柱廊与通透幕墙） ---
  B(17.6,12.74,0.95,13.6,.24,3.85,glassDeep,curtain,.58)
  B(17.6,12.74,5.45,13.6,.24,4.10,glassBlue,curtain,.52)
  B(17.6,12.873,4.904,14.6,.596,.441,stoneHi,cornice)
  for(let cx of [12.4,18.2,24.2])colPair(cx,13.45,0.45,9.20,.44)
  B(-18.5,12.74,0.95,9.2,.24,3.85,glassDeep,curtain,.54)
  B(-18.5,12.74,5.45,9.2,.24,4.10,glassBlue,curtain,.48)
  B(-18.5,12.873,4.904,9.8,.596,.441,stoneHi,cornice)
  for(let cx of [-23.8,-16.6])colPair(cx,13.45,0.45,9.20,.44)

  // --- 西侧一二层退凹柱廊（西北鸟瞰重要立面，玻璃x-23.65，柱列x-25.35） ---
  B(-23.65,0.6,0.95,.26,22.4,3.85,glassDeep,curtain,.56)
  B(-23.65,0.6,5.45,.26,22.4,4.10,glassBlue,curtain,.48)
  B(-24.28,0.6,4.96,1.50,23.2,.36,stoneHi,cornice)
  B(-24.55,0.6,9.56,2.10,23.8,.28,darkFrame)
  for(let i=0;i<5;i++)colPair(-25.35,-9.0+i*5.0,0.45,9.20,.46)

  // --- 北侧一二层立面与北向次入口雨篷 ---
  for(let i=0;i<3;i++){
   let nx=-19.4+i*12.8,nw=i===1?11.8:8.6
   if(i===2){nx=6.2;nw=12.4}
   B(nx,-13.24,1.15,nw,.24,3.45,glassDeep,sash,.32+i*.16)
   B(nx,-13.24,5.55,nw,.24,3.80,glassBlue,curtain,.38+((i*2)%3)*.18)
  }
  B(21.4,-13.24,1.15,6.4,.24,3.45,glassDeep,sash,.44)
  B(21.4,-13.24,5.55,6.4,.24,3.80,glassBlue,curtain,.46)
  slabBand(0.75,-13.40,4.95,48.5,.86,.38)
  // 北向次入口玻璃与浅挑檐（距北路 z-114 超过 7m）
  B(-2.4,-13.38,0.45,6.2,.24,3.80,glassDeep,curtain,.68)
  B(-2.4,-14.35,4.35,7.8,2.10,.34,stoneHi,cornice)
  B(-2.4,-14.35,4.69,7.9,2.18,.10,stoneHi,roof)
  B(-2.4,-14.35,4.27,7.2,1.80,.08,darkFrame)
  for(let lx of [-4.2,-0.6])B(lx,-14.40,4.21,.72,.34,.06,warmLed,bulb,.82)

  // --- 东侧一二层立面 ---
  B(25.14,4.2,1.15,.26,15.6,3.45,glassDeep,sash,.40)
  B(25.14,4.2,5.55,.26,15.6,3.80,glassBlue,curtain,.46)
  B(25.25,4.2,4.96,.76,16.8,.38,stoneHi,cornice)

  // --- 三四层主体核与水平白石明框（y9.85..19.25） ---
  B(0,0,9.85,50.2,26.2,9.25,stoneW,stone)
  slabBand(0,0,9.85,52.0,28.0,.52)
  slabBand(0,0,14.45,52.0,28.0,.48)
  slabBand(0,0,19.05,52.2,28.2,.52,true)

  // --- 南向突出悬空三四层阅览室盒体（从主檐 z14.0 悬挑至 z+15.95，与主楼檐带零共面） ---
  B(-3.0,14.95,9.80,22.4,2.00,.62,stoneHi,cornice)
  B(-3.0,14.95,9.62,22.0,1.76,.18,darkFrame)
  B(-3.0,14.98,19.00,22.6,2.06,.60,stoneHi,cornice)
  B(-3.0,14.98,19.60,22.7,2.14,.14,stoneHi,roof)
  for(let sx of [-13.9,7.9])B(sx,14.95,10.42,.64,1.96,8.58,stoneHi,stone)
  // 悬挑阅览室通高蓝灰幕墙、明框与室内隐约暖光带
  B(-3.0,14.20,10.44,21.0,1.60,8.54,0x223340)
  B(-3.0,15.32,10.48,21.2,.28,3.90,glassBlue,curtain,.74)
  B(-3.0,15.32,14.92,21.2,.28,4.02,glassBlue,curtain,.68)
  B(-3.0,15.48,14.38,21.4,.44,.54,stoneHi,cornice)
  B(-3.0,15.46,14.26,21.0,.32,.12,darkFrame)
  for(let ly of [14.08,18.68])B(-3.0,15.05,ly,18.4,.14,.12,warmLed,bulb,.55)
  for(let i=0;i<=6;i++)B(-13.5+i*3.5,15.50,10.44,.18,.34,8.56,alu)

  // --- 南向东西翼三四层玻璃与书页状竖向遮阳翼片 ---
  B(17.2,13.18,10.42,16.4,.28,3.92,glassBlue,curtain,.44)
  B(17.2,13.18,14.98,16.4,.28,3.96,glassBlue,curtain,.36)
  B(-20.0,13.18,10.42,10.6,.28,3.92,glassBlue,curtain,.48)
  B(-20.0,13.18,14.98,10.6,.28,3.96,glassBlue,curtain,.38)
  finsX(17.2,13.28,10.38,8.64,12,15.4,.82,1,.24)
  finsX(-20.0,13.28,10.38,8.64,8,9.8,.82,1,.24)

  // --- 西侧西北角突出悬空三四层阅览室（从 x-26.0 挑出至 x-27.55，西北鸟瞰主景） ---
  B(-26.75,-4.0,9.80,1.60,15.4,.62,stoneHi,cornice)
  B(-26.75,-4.0,9.62,1.38,15.0,.18,darkFrame)
  B(-26.78,-4.0,19.00,1.66,15.6,.60,stoneHi,cornice)
  B(-26.78,-4.0,19.60,1.74,15.7,.14,stoneHi,roof)
  for(let sz of [-11.4,3.4])B(-26.75,sz,10.42,1.56,.64,8.58,stoneHi,stone)
  B(-26.15,-4.0,10.44,1.20,14.2,8.54,0x223340)
  B(-27.08,-4.0,10.48,.28,14.4,3.90,glassBlue,curtain,.70)
  B(-27.08,-4.0,14.92,.28,14.4,4.02,glassBlue,curtain,.62)
  B(-27.24,-4.0,14.38,.44,14.6,.54,stoneHi,cornice)
  for(let i=0;i<=4;i++)B(-27.26,-11.0+i*3.5,10.44,.32,.18,8.56,alu)
  // 西侧南段三四层幕墙与书页遮阳翼片
  B(-25.18,8.6,10.42,.28,9.4,3.92,glassBlue,curtain,.42)
  B(-25.18,8.6,14.98,.28,9.4,3.96,glassBlue,curtain,.34)
  finsZ(-25.28,8.6,10.38,8.64,7,8.4,.80,-1,.24)

  // --- 北侧三四层立面（西北鸟瞰长立面：深退玻璃带 + 23片书页遮阳翼片） ---
  for(let i=0;i<3;i++){
   let nx=i===0?-20.0:i===1?-6.2:6.4,nw=i===0?9.2:11.6
   B(nx,-13.18,10.42,nw,.28,3.92,glassBlue,curtain,.30+i*.18)
   B(nx,-13.18,14.98,nw,.28,3.96,glassBlue,curtain,.24+((i+1)%3)*.18)
  }
  B(21.4,-13.18,10.42,7.2,.28,3.92,glassBlue,curtain,.36)
  B(21.4,-13.18,14.98,7.2,.28,3.96,glassBlue,curtain,.28)
  finsX(-20.0,-13.28,10.38,8.64,7,8.4,.84,-1,.24)
  finsX(-6.2,-13.28,10.38,8.64,8,10.6,.84,-1,.24)
  finsX(6.4,-13.28,10.38,8.64,8,10.6,.84,-1,.24)
  finsX(21.4,-13.28,10.38,8.64,5,6.2,.82,-1,.24)

  // --- 东侧三四层立面（衔接公共教学区，书页翼片+水平窗带） ---
  B(25.18,4.2,10.42,.28,16.8,3.92,glassBlue,curtain,.40)
  B(25.18,4.2,14.98,.28,16.8,3.96,glassBlue,curtain,.32)
  finsZ(25.28,4.2,10.38,8.64,10,15.6,.78,1,.24)

  // 上沿与北面贯通的屋顶相接。外圈竖槽和三处凸核一起在 wuNorthRim 中完成。
 })
 // 2. 南边翼楼（44×16，四层，朝+z即世界东），檐口与环廊相接。
 at(-164,-33,H,()=>{
  // 地面排树覆盖（严守 44×16 占地，不侵占道路 z-66、x-180 与长廊）
  cover(0,-0.3,44.2,15.6)

  B(0,-0.25,0,43.8,14.8,.40,plinth,stone)
  B(1.0,7.27,0,17.6,.24,.20,0xcac8c0,stone)

  // --- 一二层无重叠内核（y0.40..9.45，所有构件 z < +7.35） ---
  // 中段退凹形成东向挑高门廊与西向遮阴柱廊，南北两翼对齐实墙
  B(-1.9,-0.40,0.40,24.2,10.4,9.05,stoneW,stone)
  B(15.8,-0.12,0.40,11.2,13.16,9.05,stoneW,stone)
  B(-17.7,-0.12,0.40,7.4,13.16,9.05,stoneW,stone)
  B(-11.0,5.63,0.40,6.0,1.66,9.05,stoneW,stone)

  // 两处深灰竖向交通核框体（北西角与南东角，强化白石+深灰材质对照）
  B(20.6,-6.2,0.40,2.6,2.6,17.975,darkFrame,stone)
  B(20.6,-6.2,18.375,2.74,2.74,.14,midFrame,roof)
  B(-20.5,5.3,0.40,2.6,3.4,18.10,darkFrame,stone)
  B(-20.5,5.3,18.50,2.74,3.54,.14,midFrame,roof)

  // --- 东向(+z，面向中庭回廊)双层挑高透明门廊（x-8..+10.2, z+5.0, 柱列z+6.95） ---
  B(1.1,4.82,0.40,17.8,.36,9.05,0x1f2d38)
  B(1.1,5.10,0.50,17.6,.24,4.16,glassDeep,curtain,.78)
  B(1.1,5.10,5.02,17.6,.24,4.22,glassBlue,curtain,.72)
  B(1.1,5.26,4.72,17.8,.34,.30,alu,cornice)
  B(1.1,4.90,4.54,15.6,.16,.12,warmLed,bulb,.66)
  for(let i=0;i<=5;i++)B(-7.4+i*3.4,5.28,0.40,.16,.28,9.05,alu)
  // 东向门厅透明平开门与浅雨篷
  B(1.1,5.38,0.40,7.2,.24,2.95,0x223b4a,curtain,.86)
  B(1.1,5.58,3.38,7.8,.66,.20,darkFrame,cornice)
  // 5根细长白柱与阴影吊顶筒灯（位于 z6.95，与长廊留足净距）
  for(let i=0;i<5;i++)colPair(-6.9+i*4.0,6.95,0.40,8.88,.44)
  B(1.1,6.12,9.24,18.2,2.45,.22,darkFrame)
  for(let i=0;i<4;i++)B(-4.9+i*4.0,6.38,9.16,.82,.36,.08,warmLed,bulb,.88)

  // 东向南北两翼一二层窗带（z+6.56，远避长廊）
  B(15.8,6.56,0.90,9.6,.24,3.60,glassDeep,sash,.46)
  B(15.8,6.56,5.20,9.6,.24,3.80,glassBlue,curtain,.44)
  B(-13.8,6.56,0.90,10.2,.24,3.60,glassDeep,sash,.42)
  B(-13.8,6.56,5.20,10.2,.24,3.80,glassBlue,curtain,.40)
  slabBand(0,-0.25,4.76,43.8,14.8,.42)
  slabBand(0,-0.25,9.45,44.0,15.0,.46)

  // --- 西向(-z，面向 x-180 道路及西北鸟瞰)退凹柱廊（x-14..+10.2, z-5.68） ---
  B(-1.9,-5.72,0.90,23.6,.26,3.65,glassDeep,curtain,.54)
  B(-1.9,-5.72,5.20,23.6,.26,3.85,glassBlue,curtain,.46)
  B(-1.9,-6.48,4.76,24.2,1.56,.36,stoneHi,cornice)
  B(-1.9,-6.58,9.24,24.6,2.08,.22,darkFrame)
  for(let i=0;i<5;i++)colPair(-12.3+i*5.2,-7.35,0.40,8.88,.44)
  // 西向南北端一二层窗带
  B(15.2,-6.82,0.90,8.4,.24,3.60,glassDeep,sash,.36)
  B(15.2,-6.82,5.20,8.4,.24,3.80,glassBlue,curtain,.42)
  B(-17.8,-6.82,0.90,6.2,.24,3.60,glassDeep,sash,.34)
  B(-17.8,-6.82,5.20,6.2,.24,3.80,glassBlue,curtain,.38)

  // 三四层朝院子的一面微微出挑，最外缘到 z+8.06。
  B(0,-0.10,9.90,42.8,14.2,8.35,stoneW,stone)
  slabBand(0,0.08,13.95,44.0,15.8,.44)
  slabBand(0,0.08,18.25,44.2,15.9,.48,true)
  // 东向三四层通长蓝灰幕墙 + 17片书页竖向遮阳翼片（翼片外缘最大 z+8.06 < 8.25）
  B(0.6,7.14,10.02,40.4,.28,3.80,glassBlue,curtain,.48)
  B(0.6,7.14,14.44,40.4,.28,3.72,glassBlue,curtain,.42)
  finsX(-12.2,7.24,9.96,8.28,8,13.4,.62,1,.22)
  finsX(13.0,7.24,9.96,8.28,9,14.6,.62,1,.22)
  // 东向中央三四层悬挑白框观景窗（与门廊上下呼应，外缘 z+8.05 < 8.25）
  B(0.0,7.52,9.88,10.2,1.06,.42,stoneHi,cornice)
  B(0.0,7.52,18.18,10.4,1.06,.44,stoneHi,cornice)
  for(let sx of [-4.95,4.95])B(sx,7.52,10.30,.42,1.02,7.88,stoneHi,stone)
  B(0.0,7.78,10.30,9.4,.24,3.62,glassBlue,curtain,.72)
  B(0.0,7.78,14.40,9.4,.24,3.76,glassBlue,curtain,.66)
  for(let i=0;i<=3;i++)B(-4.5+i*3.0,7.92,10.30,.16,.24,7.88,alu)

  // --- 西向突出悬空三四层阅览室盒体（从主檐 z-7.82 悬挑至 z-8.88，与主檐零共面） ---
  B(-1.9,-8.33,9.42,24.4,1.10,.54,stoneHi,cornice)
  B(-1.9,-8.33,9.26,24.0,.92,.16,darkFrame)
  B(-1.9,-8.35,18.20,24.6,1.14,.56,stoneHi,cornice)
  B(-1.9,-8.35,18.76,24.7,1.22,.14,stoneHi,roof)
  for(let sx of [-13.9,10.1])B(sx,-8.33,9.96,.60,1.06,8.24,stoneHi,stone)
  B(-1.9,-7.65,9.98,23.2,.80,8.22,0x223340)
  B(-1.9,-8.36,10.02,23.4,.26,3.84,glassBlue,curtain,.68)
  B(-1.9,-8.36,14.42,23.4,.26,3.78,glassBlue,curtain,.60)
  B(-1.9,-8.50,13.94,23.6,.40,.48,stoneHi,cornice)
  for(let ly of [13.68,17.96])B(-1.9,-8.12,ly,20.0,.14,.12,warmLed,bulb,.52)
  for(let i=0;i<=6;i++)B(-13.6+i*3.9,-8.52,9.98,.16,.30,8.22,alu)
  // 西向南北两翼三四层幕墙与书页遮阳翼片
  B(15.2,-7.24,10.02,8.4,.26,3.80,glassBlue,curtain,.38)
  B(15.2,-7.24,14.44,8.4,.26,3.72,glassBlue,curtain,.32)
  B(-18.2,-7.24,10.02,6.4,.26,3.80,glassBlue,curtain,.36)
  B(-18.2,-7.24,14.44,6.4,.26,3.72,glassBlue,curtain,.30)
  finsX(15.2,-7.34,9.96,8.28,6,7.6,.74,-1,.22)
  finsX(-18.2,-7.34,9.96,8.28,5,5.8,.74,-1,.22)

  // --- 北端(+x，面向主楼与道路z-66)及南端(-x)山墙立面 ---
  B(21.48,0.6,1.10,.26,10.6,3.40,glassDeep,sash,.42)
  B(21.48,0.6,5.30,.26,10.6,3.60,glassBlue,curtain,.48)
  B(21.52,0.6,10.05,.28,11.2,3.78,glassBlue,curtain,.52)
  B(21.52,0.6,14.45,.28,11.2,3.72,glassBlue,curtain,.46)
  finsZ(21.62,0.6,9.96,8.28,6,9.8,.72,1,.22)

  B(-21.48,-1.2,1.10,.26,9.8,3.40,glassDeep,sash,.34)
  B(-21.48,-1.2,5.30,.26,9.8,3.60,glassBlue,curtain,.38)
  B(-21.52,-1.2,10.05,.28,10.4,3.78,glassBlue,curtain,.40)
  B(-21.52,-1.2,14.45,.28,10.4,3.72,glassBlue,curtain,.36)
  finsZ(-21.62,-1.2,9.96,8.28,5,8.6,.70,-1,.22)

  // 书库的侧翼与方院共用一片格架屋面。
  B(-.135,0,18.262,43.687,15.716,.128,stoneMid,cornice)
 })
}

// West courtyard. Footprints follow the illustrated plan. The stepped white
// panels, screens and glazing draw on Phase II; unseen elevations are studies.
// 分区图里东北角是公共教学，东南角为公共实验。沙盘和东侧结构照
// 都将几翼收在同一片屋檐下，底部为架空层。门洞尺寸和玻璃分格为估绘。
function courtWing(w,d,labs,side=false){
 const wd=w*.5,dd=d*.5,cap=0xe0e4df,stoneEdge=0xbac3c4
 const iron=0x333f44,shadow=0x283442,glass=labs?0x335669:0x416677
 const base=.264,soffit=4.972,top=side?18.344:18.954
 const center=side?1.018:0,half=side?3.187:labs?4.016:7.647
 const left=center-half,right=center+half
 const bays=[[-wd+.906,left],[right,wd-.906]]
 cover(0,0,w,d)
 B(0,0,0,w-.218,d-.216,base,0xb4b6b4,stone)
 if(!side&&!labs){
  // 前厅挑空两层。楼板只搭在两侧开间和后面的走廊上。
  const edge=dd-8.094
  for(let s of duo){
   B((wd+half)*.5*s,0,soffit,wd-half+.067,d+.029,.421,0xc9cec9,cornice)
   B((wd+half)*.5*s,0,soffit+.417,wd-half-.121,d-.811,top-soffit-.423,shadow)
  }
  B(0,(edge-dd)*.5,soffit,half*2+.016,edge+dd,.421,0xc9cec9,cornice)
  B(0,(edge-dd)*.5,soffit+.417,half*2+.064,edge+dd,top-soffit-.423,shadow)
  B(0,dd-4.341,9.567,half*2+.121,8.745,top-9.569,shadow)
 }else{
  B(0,0,soffit,w+.081,d+.029,.421,0xc9cec9,cornice)
  B(0,0,soffit+.417,w-.784,d-.811,top-soffit-.423,shadow)
 }
 // 东侧分段门洞上方直接衔接四座连桥，长廊的内侧仍可绕过立柱。
 for(let [lo,hi]of bays){
  const u=(lo+hi)*.5,len=hi-lo
  B(u,-.168,base,len-.063,d-3.137,soffit-base,shadow)
  for(let s of duo){
   const face=(dd-1.368)*s
   B(u,face,base,len-.04,.223,soffit-base,labs?0x2b4757:0x2e505b,curtain,s>0?.47:.183)
   B(u,face+s*.122,base,len-.025,.132,.323,0x45555b)
   B(u,face+s*.12,3.746,len-.046,.112,.109,iron)
   lineOf(round(len/3.527),len,(x,d,i)=>{
    B(u+x,face+s*.16,base,.11,.202,soffit-base,iron)
    if(i%2===0&&abs(u+x)>half+.511)B(u+x,s*(dd-.544),base,.414,.668,soffit-base,stoneEdge,stone)
   })
  }
 }
 for(let s of duo){
  B((wd-.864)*s,0,base,.18,d-2.832,4.698,glass,curtain,.315)
  for(let t of duo)B(s*(wd-.777),t*(dd-.769),base,.595,.991,soffit-base,labs?iron:cap,stone)
 }
 if(!side&&!labs)wuNorthClassroom(half,dd)
 else wuTeachingPass(center,half,dd,labs,side)
 // 侧翼沿南北向贯通。朝院的暗框连续三层，朝学院楼的一面受上方格架遮蔽。
 const fh=(top-soffit-.416)/3
 edges(w,d,(l,i)=>{
  const end=i%2===1,front=i===0,n=round(l/(labs?3.61:4.532))
  for(let j=0;j<3;j++){
   const y=soffit+.416+fh*j
   const open=!side&&!labs&&front&&j===0
   if(open){
    for(let t of duo){
     const u=(l*.5+half)*.5*t,len=l*.5-half
     B(u,.153,y,len-.061,.307,fh-.337,glass,curtain,.384)
     B(u,.412,y+.289,len,.427,.125,stoneEdge,cornice)
    }
    B(0,-.091,y,half*2-.083,.237,fh-.32,0x31545e,curtain,.592)
    B(0,.071,y+.174,half*2,.131,.113,0x63777a)
    for(let k=-2;k<=2;k++)B(k*2.33,.083,y,.098,.127,fh-.31,iron)
   }else if(labs){
    // 实验区：扁平、连续的视窗，浅色实墙和最上一道深色通风带。
    B(0,.047,y,l-.15,.211,.889,0xb9c4c6,stone)
    B(0,.041,y+.871,l-.157,.231,fh-1.586,0x365d6b,curtain,.173+.109*((j+i*3)%5))
    B(0,.061,y+fh-.808,l-.122,.286,.566,0x44565e,screenWall)
    B(0,.229,y+.794,l+.074,.546,.144,0xc7d1cf,cornice)
    B(0,.148,y+fh-.817,l,.364,.128,iron)
   }else{
    B(0,.071,y,l-.118,.333,fh-.243,glass,curtain,.147+.108*((j*2+i)%6))
    B(0,.249,y+.261,l-.141,.492,.298,0x9cadaf)
    B(0,.363,y+fh-.993,l-.092,.244,.097,0x425864)
   }
   B(0,.124,y+fh-.402,l+.378,.679,.401,cap,cornice)
  }
  if(!labs){
   for(let j=0;j<=n;j++){
    const u=(j/n-.5)*(l-.437)
    if(front&&!side&&abs(u)<half)continue
    const pair=j%4===0||j===n||j===1
    B(u,.466,soffit+.236,pair?.355:.157,pair?.691:.286,top-soffit-.268,pair?stoneEdge:iron)
   }
  }else{
   for(let j=0;j<=n;j++){
    const u=(j/n-.5)*(l-.738)
    B(u,.247,soffit+.398,j%3?.149:.434,j%3?.318:.811,top-soffit-.443,j%3?iron:cap)
   }
  }
  B(0,.079,soffit-.193,l+.574,1.108,.282,iron)
  B(0,.085,soffit+.089,l+.744,1.222,.303,cap,cornice)
  if(!end&&front){
   for(let s of duo){
    const edge=s*(wd-(labs?3.038:2.083))
    B(edge,.646,soffit-.172,labs?1.914:1.169,1.047,top-soffit+.154,iron)
    B(edge,.997,soffit+.29,labs?1.219:.697,.416,top-soffit-.561,0x59717a,screenWall)
   }
  }
 })
 if(side){
  B(0,0,top-.019,w+.235,d+.091,.113,stoneEdge,roof)
  return
 }
 if(!labs){
  B(0,0,top-.117,w+.312,d+.08,.19,cap,cornice)
  // 北段楼顶与图书馆共用宽檐，东端侧面叠一道暗色竖框。
  for(let s of duo){
   B(s*(wd-3.777),dd+.305,base,1.476,1.041,soffit-base,iron)
   B(s*(wd-3.777),dd+.857,.402,.992,.117,4.259,0x607073,screenWall)
  }
  return
 }
 wuLabUpperDeck(w,d,top)
}

// 教学楼前厅的红砖侧墙、顶棚格栅参考二期教学空间实拍。
// 照片未明确是哪幢，开间、门洞和等候区按同组团风格估画。
function wuNorthClassroom(half,d){
 const f=0x324148,lip=0xe1e3dc,rust=0xa15a43
 B(0,-3.56,.264,2*half,d*2-9.673,4.714,0x283944)
 B(0,-d+1.297,.272,half*2,.168,4.676,0x315260,curtain,.407)
 const z=d-8.227
 B(0,z,.272,half*2,.237,4.711,0x2b4d58,curtain,.638)
 B(0,z+.152,.271,half*2,.107,.174,f)
 B(0,z+.172,3.761,half*2,.112,.126,f)
 for(let j=-4;j<=4;j++){
  const x=j*1.666
  B(x,z+.184,.281,.114,.154,4.692,f)
  if(abs(j)===1)for(let t of duo)B(x+t*.164,z+.327,1.222,.067,.101,1.251,0xd7c2a0)
 }
 B(0,z+.216,3.223,6.741,.237,.185,0x6e8282)
 B(0,z+1.074,.278,6.471,1.424,.035,0x536267)
 for(let s of duo){
  const width=s<0?1.18:.496
  B(s*(half-width/2),d-4.006,.264,width,8.459,9.353,s<0?rust:0xb6bfbc,s<0?heritageBrick:stone)
  B(s*(half-.184),d+.227,.272,.567,.536,8.587,s<0?0x9c5437:lip,s<0?heritageBrick:stone)
  B(half*s,d+.311,9.031,.563,.685,.535,lip,cornice)
  B(s*5.704,d-1.168,.472,3.489,.111,3.223,0x43606a,curtain,.484)
  B(s*5.704,d-1.123,3.711,3.561,.294,.132,0x34474f)
  B(s*5.72,d-.943,1.136,1.836,.078,.133,0xb6b5a2)
  B(s*5.72,d-.942,1.396,1.827,.084,.061,0x868f8b)
  B(s*5.731,d-1.066,.283,.211,.308,4.701,0x3a4449)
  B(s*5.723,d-1.044,3.213,3.426,.172,.101,f)
  B(s*5.704,d-1.056,.272,3.489,.135,.218,0x576364)
  for(let i=0;i<4;i++)B(s*(4.289+i*.946),d-1.017,.281,.085,.107,3.694,f)
  wuBoxBench(s*5.174,d-4.659,.27,3.613,0xa9744b,H)
 }
 // 灰黑色格顶、上层浅色挑台与红砖墙可在二期教学楼门厅照片中同时看到。
 // 前厅具体朝向、进深和两侧家具为估绘。
 B(0,d-4.131,9.417,half*2-.153,8.547,.192,0x2d393f)
 B(0,d-7.866,5.302,half*2-.189,.357,4.117,0x384d56,curtain,.446)
 B(0,d-6.731,5.932,half*2-.18,.221,1.081,0x9eafae,screenWall)
 for(let i=-4;i<=4;i++){
  B(i*1.665,d-7.612,5.337,.112,.217,4.083,f)
  B(i*1.665,d-6.67,5.731,.105,.144,1.141,lip)
  B(i*1.728,d-4.162,9.323,.085,8.298,.141,0x9ca5a2)
 }
 for(let i=-2;i<=2;i++)B(0,d-4.143+i*1.842,9.304,half*2-.22,.121,.143,0x768387)
 B(0,d-6.654,7.028,half*2-.202,.208,.112,lip)
 B(0,d-7.377,4.523,half*2-.277,1.867,1.429,lip,stone)
 B(0,d-6.383,5.071,2.784,.196,.473,0x647477,screenWall)
 B(5.786,d-3.431,4.518,3.142,6.468,1.447,lip,stone)
 B(4.368,d-3.449,5.964,.247,6.468,1.083,0x9bafad,screenWall)
 B(4.369,d-3.437,7.014,.261,6.489,.161,lip)
 B(5.832,d-3.496,4.376,3.136,6.532,.162,0x3c4749)
 B(4.191,d-3.412,5.132,.192,2.072,.471,0x637375,screenWall)
 for(let j=0;j<6;j++){
  B(4.564+j*.462,d-3.461,4.283,.094,6.311,.131,0x896249)
  if(j===2)B(5.733,d-3.471,4.249,.138,4.141,.151,0xffe8c2,bulb,.786)
 }
 for(let i=-10;i<=10;i++){
  B(i*.679,d-7.371,4.393,.133,1.877,.144,0x946348)
  if(i%4===0)B(i*.679+.248,d-7.328,4.394,.105,1.661,.131,0xffebb7,bulb,.836)
 }
 B(0,d+.316,4.538,half*2+.414,2.172,.437,f,cornice)
 B(0,d+1.414,4.812,half*2+.555,.257,.154,0xa5afb0,cornice)
 for(let i=0;i<2;i++)B(0,d+.28+i*.725,.026,13.482+i*.155,.744,.178-.089*i,0xb2b6b1,stone)
 for(let i=-3;i<=3;i++)B(i*1.822,d+.244,5.346,.113,.422,3.869,0x41525b)
}

// 实验区面向南路的通廊与东侧两条短廊。上层用玻璃连桥接向学院楼，
// 首层沿过廊两侧退进门扇，保留中间的步行净宽。
function wuTeachingPass(x,r,d,labs,side){
 const dark=0x33434d,wall=0xcfd6d3,tile=0xa15e47
 const inner=side?-.861:.643,door=side?4.082:5.983
 at(x,0,0,()=>{
  B(0,0,.256,r*2-.086,d*2+.064,.041,0xb0b4b3,stone)
  B(0,0,4.811,r*2,d*2,.193,0x535c60,cornice)
  for(let s of duo){
   const face=s*(r-.184),rev=s>0?-H:H
   at(face,inner,rev,()=>{
    B(0,0,.263,door,.221,4.637,0x304856,curtain,.643)
    B(0,.129,.268,door,.124,.241,dark)
    B(0,.133,3.736,door,.135,.143,dark)
    B(0,.179,3.226,door*.723,.152,.146,0x788c92)
    for(let j=-2;j<=2;j++)B(j*(door-.114)/4,.186,.297,.093,.161,4.566,0x27343b)
    for(let t of duo)B(t*.144,.327,1.318,.076,.081,.917,0xc7c4b6)
    B(0,.478,3.841,door+.262,1.118,.224,0x414c52,cornice)
    B(0,.911,3.788,door-.738,.162,.073,0xffedbd,bulb,.796)
   })
   for(let t of duo){
    const a=inner+t*door/2,b=t*d
    B(face-.032*s,(a+b)/2,.268,.316,abs(a-b),4.564,t===1&&!labs?tile:wall,t===1&&!labs?heritageBrick:stone)
    B(face-.181*s,(a+b)/2,.268,.145,abs(a-b),.288,dark)
    B(face-.194*s,(a+b)/2,3.819,.128,abs(a-b),.122,0x808e90)
    B(s*(r+.065),t*(d-.123),.091,.958,1.536,4.884,dark,stone)
    B(s*(r+.066),t*(d+.694),.167,.527,.158,4.709,0x6c7879,screenWall)
    B(s*(r+.085),t*(d-.144),.066,1.18,1.641,.36,0x929994,stone)
   }
   if(labs)at(face-.314*s,inner+(side?-1:1)*(door*.5+1.517),rev,()=>{
    // 首层的检修格栅和小块告示牌仅作比例参照。
    B(0,0,.779,1.794,.146,2.452,0x536465)
    B(0,.071,.87,1.623,.137,1.41,0x2c4147,screenWall)
    for(let j=0;j<6;j++)B(0,.142,1.061+j*.183,1.542,.131,.058,0x8d9a98)
    B(0,.098,2.467,1.573,.111,.677,0xe6ddc2)
    B(-.354,.163,2.555,.672,.056,.486,0x3e6b6a)
    for(let j=0;j<3;j++)B(.361,.169,2.587+j*.178,j===2?.581:.348,.079,.085,0x6d7068)
   })
   B(s*(r-.893),0,.291,.167,2*d,.017,0x68777b)
   B(s*(r-1.127),0,4.7,.191,2*d,.137,0x758385)
   for(let t of duo)B(s*(r-1.127),t*d*.569,4.659,.119,d*.593,.093,0xffedbe,bulb,.821)
  }
  for(let i=-3;i<=3;i++)B(0,d*i*.284,4.683,2*r-.481,.141,.164,0x748185)
  for(let t of duo){
   B(0,t*(d+.436),4.295,2*r+1.588,2.134,.427,dark,cornice)
   B(0,t*(d+1.437),4.625,2*r+1.76,.291,.214,0xc4c9c7,cornice)
   B(0,t*(d+.101),.011,2*r+.311,.866,.199,0x9da6a6,stone)
   B(0,t*(d+.787),.008,2*r+.524,.534,.113,0xb6bcb8,stone)
  }
 })
 if(!side){
  // 朝院一侧的宽百叶和相邻检修门，避开南北穿堂。
  const u=13.851
  B(u,d-.933,.284,6.131,.761,4.683,0x818d91,screenWall)
  B(u,d-.281,.288,5.99,.622,.293,0x999f9c,stone)
  for(let s of duo){
   B(u+1.684*s,d-.513,.574,2.46,.181,3.671,0x374d57,screenWall)
   B(u+s*.436,d-.338,1.477,.071,.158,.671,0xd5d6c8)
   for(let j=0;j<5;j++)B(u+1.681*s,d-.371,1.899+j*.374,2.386,.205,.135,0x869499)
  }
 }
}

// 东翼在施工照中为四层。沿南边用较低的检修带，与教学区东侧折回的薄檐衔接。
function wuLabUpperDeck(w,d,top){
 const rim=0xd5dcdb,steel=0x637078
 B(0,0,top-.038,w+1.681,d+1.419,.561,rim,cornice)
 B(0,0,top+.522,w+.811,d+.631,.234,0xb3bec0,roof)
 for(let s of duo){
  B(0,s*(d/2+.237),top+.731,w+.542,.264,.348,rim,cornice)
  B(s*(w/2+.254),0,top+.745,.213,d+.316,.356,rim,cornice)
  B(0,s*9.22,top+.754,w-.736,.087,.141,0xe2e3dd,roof)
 }
 for(let j=-8;j<=8;j++)B(j*2.689,0,top+.748,.084,d-.143,.117,0xd2d8d8,roof)
 B(-.318,-4.274,top+.812,37.127,3.232,.277,0x6c7e84,roof)
 for(let j=-5;j<=5;j++)B(-.318+j*3.296,-4.263,top+1.044,3.104,2.939,.143,0x436779,curtain,.15)
 for(let x of [-14.88,11.29]){
  const side=x<0?-1:1
  B(x,3.316,top+.832,8.221,4.91,1.416,steel,screenWall)
  B(x,3.316,top+2.23,8.48,5.167,.142,rim,roof)
  for(let j of duo){
   B(x+2.828*j,5.88,top+.87,1.071,.36,1.16,0x304853,screenWall)
   B(x-5.169*side,3.317+j*1.271,top+.854,1.913,1.723,1.048,0xcad1d1,condenser)
   B(x-5.169*side,3.317+j*1.271,top+1.872,.943,.891,.094,0x566771,screenWall)
  }
 }
}
// 2025 年沿河施工影像与分区图给出东西向步道两侧的长楼。
// 2026 年东区教学楼实拍可辨两层高的退角、白柱、窄压顶与双片深色竖墙，
// 照片没有标明楼名。按沙盘将楼端朝中轴相对，西门、层数、屋盖和小径为推定。
function riverFaculty(isSouth,w,d,f){
 // 大面朝河的是局部 -Z。s 指向远离中轴的一端，北楼和南楼共用同一组构件。
 const s=isSouth?1:-1,hw=w*.5,hd=d*.5,h=4.19*f+.324
 const white=0xeceeea,alloy=0xc4ced2,pearl=0xd4dbdc,iron=0x405367
 const slateC=0x314355,ash=0x283749,gl=0x30556d,glDeep=0x253f52,grille=0x293b49
 cover(0,0,w,d)
 cover(-s*(hw+.72),-1.5,1.56,5.12)
 const pad=(x,z,a,b,c,r=0)=>rect(...dot(x,z),a,b,c,A,r)
 const tip=-s*(hw-.098),cut=hw-(isSouth?7.329:6.021),top=8.52
 pad(-s*hw,-hd*.5,13.737,hd+3.683,'#cad0c5',.597)
 pad(-s*(hw+1.686),0,4.388,d+9.221,'#d6d7cf',.421)
 pad(-s*(hw+6.351),-hd+2.241,12.162,3.842,'#d2d1c6',.433)
 pad(0,-hd-1.837,w+5.316,2.873,'#d1d4ca',.343)
 pad(0,-hd-3.441,w-5.64,.297,'#b8bab2')
 pad(0,hd+1.926,w+5.574,3.24,'#d4d1c6',.592)
 pad(-s*(hw+5.39),hd+1.817,12.272,3.199,'#d4d1c6',.433)
 for(let j=0;j<10;j++)pad((j-4.5)*(w-3.762)*.1,-hd-1.856,.144,2.326,'#acb2ab')
 for(let t of duo)pad(s*5.976+t*3.167,hd+3.417,1.526,6.752,'#d7d6ca',.118)

 // 下两层折成 L 形，靠河转角的窗墙退到两根柱子后面。
 const cutWidth=hw-cut,solidWidth=w-cutWidth
 B(s*cutWidth*.5,-1.256,.051,solidWidth-.785,d-3.785,.34,0x74838a,stone)
 B(s*cutWidth*.5,-1.237,.346,solidWidth-.791,d-3.923,top-.292,glDeep)
 B(-s*(hw+cut)*.5,hd*.426,.08,cutWidth-.77,hd-2.843,top-.065,glDeep,curtain,.314)
 for(let j=0;j<2;j++){
  const y=.264+4.118*j
  B(s*cutWidth*.5,-hd+.926,y,solidWidth-.65,.741,4.079,glDeep,curtain,.191+j*.132)
  B(-s*(cut-.316),-hd*.489,y,.497,hd+.217,4.063,glDeep,curtain,.33+j*.291)
  B(-s*(hw+cut-.371)*.5,-.29,y,cutWidth+.052,.56,4.092,gl,curtain,.382+j*.158)
  B(-s*(hw-.644),hd*.426,y,.769,hd-1.055,4.069,gl,curtain,.264+j*.158)
  B(0,hd-2.284,y,w-1.143,.783,4.058,gl,curtain,.23+j*.193)
  if(j){
   B(s*cutWidth*.5,-hd+.779,y-.219,solidWidth-.562,.896,.557,slateC,cornice)
   B(-s*(cut-.238),-hd*.482,y-.221,.714,hd+.475,.556,slateC,cornice)
   B(-s*(hw+cut-.311)*.5,-.389,y-.236,cutWidth+.187,.632,.499,ash,cornice)
   B(-s*(hw-.59),hd*.421,y-.177,.883,hd-1.046,.462,slateC,cornice)
   B(0,hd-2.01,y-.222,w-.894,1.172,.58,iron,cornice)
  }
 }
 for(let j=0;j<=11;j++)B(-s*(cut-.499-j*(solidWidth-.996)/11),-hd+.488,.269,.143,.219,8.281,iron)
 for(let j=0;j<4;j++)B(-s*(cut-.021),-hd+.737+j*2.709,.344,.182,.143,8.188,iron)
 for(let j=0;j<3;j++)B(-s*(cut+.696+j*2.477),-.618,.191,.121,.204,8.382,ash)
 for(let j=0;j<=14;j++)B((w-1.392)*(j/14-.5),hd-1.884,.094,.122,.166,8.413,alloy)
 for(let z of [-hd+1.273,-3.407]){
  const x=-s*(hw-1.342)
  disc(x,z,.011,.482,top-.103,white,stone,6)
  disc(x,z,.019,.549,.249,alloy,stone,6)
  B(x,z,top-.469,1.158,1.149,.393,pearl,cornice)
 }
 B(-s*(hw+cut)*.5,-hd*.518,top-.533,cutWidth+.311,hd-.144,.396,white,cornice)
 for(let z of [-hd+1.995,-3.414])B(-s*(hw+cut)*.5,z,top-.631,2.656,.226,.111,0xffedc8,bulb,.686)
 B(0,hd-1.07,top-.467,w-.09,2.848,.299,white,cornice)
 for(let x of [-hw+1.465,-7.819,7.834,hw-1.547]){
  B(x,hd-.692,.016,.778,.893,top-.311,white,stone)
  B(x,hd-.68,.018,.863,.99,.432,0x839199,stone)
 }

 // 退角底下，窗台石线和檐底压条也沿玻璃折回。
 for(let y of [.32,3.531,7.415]){
  const tall=y<1?.288:.099
  B(s*cutWidth*.5,-hd+.43,y,solidWidth-.631,.244,tall,y<1?alloy:iron)
  B(-s*(cut-.008),-hd*.493,y,.165,hd+.179,tall,y<1?alloy:iron)
  B(-s*(hw+cut-.47)*.5,-.652,y,cutWidth-.104,.193,tall,y<1?alloy:iron)
 }
 for(let j=1;j<4;j++)B(-s*(hw+cut)*.5,-hd*j*.244,top-.592,cutWidth+.041,.103,.091,alloy,6)

 // 上部檐带在转角连续折过，窗框退到浅色楼板后。两层挑空下面不续画窗线。
 for(let k=2;k<f;k++){
  const y=4.19*k+.174
  B(0,0,y,w-.704,d-.674,4.166,gl,curtain,((k*3+f)%7)*.089+.091)
  B(0,0,y-.433,w+.413,d+.391,.862,pearl,stone)
  B(0,0,y+.397,w+.574,d+.523,.176,white,cornice)
  B(0,0,y+.591,w-.252,d-.243,.156,iron,6)
  for(let t of duo){
   B(0,t*(hd-.281),y+2.881,w-.694,.294,.116,slateC)
   B(t*(hw-.315),0,y+2.883,.271,d-.485,.122,slateC)
   B(t*(hw-.306),t*(hd-.312),y+.552,.236,.249,3.256,iron)
  }
 }
 // 每层楼板边上有细亮线，外墙金属竖框在挑檐内侧连成整排。
 for(let t of duo){
  for(let j=1;j<15;j++)B((j/15-.5)*(w-.735),t*(hd-.378),8.789,.113,.101,h-8.903,0x273b4b)
  for(let j=1;j<7;j++)B(t*(hw-.363),(j/7-.5)*(d-.721),8.783,.093,.118,h-8.912,0x273b4b)
 }

 // 远端白墙和深色百叶相邻。河面一侧按照片留出横向窄缝，不编写楼号。
 const core=s*(hw-2.339),vent=s*(hw-6.954)
 B(core,0,.048,4.781,d+.743,h+1.246,white,stone)
 for(let t of duo){
  const z=t*(hd+.437)
  B(vent,z,.194,4.422,.539,h+.44,grille,screenWall)
  B(vent-s*2.259,z,.079,.214,.637,h+.41,pearl,cornice)
  for(let j=1;j<f;j++){
   const y=4.19*j+.215
   B(core,z,y,4.493,.255,.184,0x546778,6)
   B(vent,z+t*.282,y-.047,4.38,.186,.157,alloy,6)
  }
  B(core,z,h+.348,4.675,.229,1.037,white,stone)
  B(vent,z+.013,h+.423,4.683,.476,.876,pearl,stone)
  for(let j=0;j<2;j++)B(s*(hw+.1),t*(2.472+5.117*j),.389,.282,3.769,h-.619,gl,curtain,.251+j*.273)
  for(let j=1;j<f;j++)B(s*(hw+.148),t*5.254,4.182*j+.064,.327,10.303,.524,white,cornice)
 }

 // 两片竖墙贴近楼端，之间嵌入狭长百叶。顶上压梁与白色机房并排。
 B(tip+s*.18,-1.07,.072,.632,3.557,h+2.414,ash,screenWall)
 for(let t of duo){
  const z=-1.07+t*1.761
  B(tip-s*.076,z,.046,.884,.644,h+3.073,0x354250,stone)
  B(tip-s*.517,z,.229,.099,.423,h+2.897,0x4f5d68)
  B(0,z,h+.183,w+.254,.587,2.912,ash,stone)
  B(0,z,h+3.071,w+.296,.687,.127,0x88929d,roof)
 }
 B(0,0,h-.341,w+.487,d+.491,.476,white,cornice)
 B(0,0,h+.134,w+.144,d+.03,.194,0x9ea8ad,roof)
 for(let t of duo){
  const z=t*(hd-.212)
  B(0,z,h+.296,w-.105,.42,.552,white,stone)
  B(0,z,h+.829,w+.081,.571,.123,alloy,cornice)
  B(-s*(hw-.254),t*hd*.5,h+.31,.382,hd-.35,.633,white,stone)
 }
 const roofZ=isSouth?4.658:-6.993
 B(s*(hw-10.234),roofZ,h+.223,15.816,4.776,2.467,0xd3dadc,stone)
 B(s*(hw-10.217),roofZ,h+2.653,16.031,5.031,.204,white,cornice)
 B(s*(hw-10.274),roofZ+(isSouth?2.374:-2.374),h+.901,12.839,.291,1.257,slateC,screenWall)
 for(let j=0;j<(isSouth?6:5);j++){
  const x=-s*(hw-4.103-j*3.355),z=isSouth?-6.753:5.859
  B(x,z,h+.297,2.848,2.138,1.122,0xc6cfd1,condenser)
  B(x,z,h+1.401,1.425,1.382,.122,0x576a75,screenWall)
 }
 // 西侧雨篷朝公共教学、实验两翼。南楼多出一侧等候座，北楼用砖墙收头。
 at(0,hd-1.674,0,()=>{
  B(0,1.243,.021,11.659,2.647,.249,0xb6beba,stone)
  at(0,2.552,0,()=>steps(10.523,1.349,.274,3))
  at(0,.171,0,()=>gateGlass(7.773,3.773,.355,glDeep,alloy,6),.253)
  for(let t of duo){
   B(t*4.603,.183,.174,1.363,.712,4.656,0x975644,fired)
   B(t*5.369,1.844,.244,.412,.497,4.273,alloy,stone)
   B(t*4.582,.521,1.393,.538,.25,1.171,slateC,6)
   B(t*4.585,.678,1.559,.252,.124,.656,0xffe7b2,bulb,.761)
  }
  B(0,1.419,4.232,12.426,3.831,.49,white,cornice)
  B(0,3.214,4.131,11.996,.239,.172,iron,6)
  B(0,1.942,4.062,7.879,.269,.189,0xffe7b9,bulb,.692)
  if(isSouth){
   B(-11.852,.673,.018,5.224,1.034,.551,0x889498,stone)
   for(let j=-1;j<=1;j++)B(-11.853,.686+j*.403,.551,5.716,.312,.16,0x9e6b47,6)
  }else B(10.469,.147,.122,3.476,.917,4.941,0xa15f47,fired)
 })

 // 近照里柱边有一块深蓝白色窄立标。只保留色带和位置关系，不臆填门牌。
 at(-s*(hw+1.027),-hd+4.611,s*H,()=>{
  B(0,0,.022,.889,.526,.169,0x9dabae,stone)
  B(0,0,.183,.772,.254,2.476,0x293d5f)
  B(0,0,.658,.793,.269,1.476,0xf1f3ef,stone)
  B(0,0,2.649,.87,.285,.073,0x8494a2,6)
  for(let t of duo){
   B(-t*.143,t*.141,2.318,.196,.053,.168,0xb94838)
   B(t*.064,t*.146,2.333,.132,.06,.114,0xf6e3cd)
   B(-t*.063,t*.156,1.805,.446,.052,.062,0x959fa2)
  }
 })
}

function westOffices(w,d,f,kind){
 const south=kind==='business',tech=kind==='tech'
 const plate=south?0xe2e1d9:0xe8ebea,fins=0xd0d9d9
 const dark=0x485665,gl=south?0x395769:tech?0x2d4d60:0x486576
 const F=4.32,h=F*f+.64,m=tech||south?1:-1
 cover(0,0,w,d)
 B(0,0,0,w-.8,d-.8,.58,0x8b9494,stone)
 B(0,-.39,.56,w-1.73,d-2.8,4.38,gl,curtain,.42)
 const lab=kind==='businesslab'
 const q=south?5.35:0
 for(let k=1;k<f;k++){
  let y=F*k+.54
  B(0,0,y,w-.56,d-.61,F,dark)
  B(0,0,y-.26,w+.59,d+.57,.91,plate,6)
  edges(w,d,(l,i)=>{
   if(lab||tech&&i!==0){
    let n=max(3,round(l/(lab?4.03:5.6)))
    B(0,-.017,y+.62,l,.51,3.54,fins,stone)
    lineOf(n,l-.68,(x,u,j)=>{
     B(x,.273,y+.99,u-.76,.24,2.64,gl,sash,(j*5+k*2)%13*.077)
     if(lab&&i%2===0)B(x-u*.355,.45,y+.98,.29,.52,2.77,plate,6)
    })
   }else{
    B(0,.02,y+.62,l-.68,.81,F-.81,gl,curtain,((k*3+i)%7)/6)
    B(0,.34,y+.71,l+.67,1.02,.37,fins,6)
    if(i===0||i===2){
     if(tech)at(0,.36,0,()=>verticalPiers(l-.74,9,y+.65,F-.92,.29,.84,fins,stone))
     if(!tech)B(0,.36,y+2.72,l,.41,.18,plate)
    }
   }
  })
 }
 let core=m*(w*.5-3.29),H=f*F+.72
 let soffit=lab?3.86:4.19
 B(core,-.55,.19,6.74,d-.74,H+(tech?.46:2.02),plate,stone)
 for(let a of duo){
  B(core-m*1.57,a*(d*.5+.24),.53,1.83,1.31,H-.67,0x344753,screenWall)
  B(core+m*1.03,a*(d*.5+.23),.53,3.14,1.24,H-.71,plate,stone)
  B(a*(w*.5-.55),-d*.5+.33,.19,.81,.78,H-.34,dark,stone)
 }
 B(0,0,H-.17,w+.72,d+.71,.439,plate,cornice)
 B(0,0,H+.269,w-.244,d-.238,.159,0x94999b,roof)
 foldedFrames(w,d,H+.41,-m,1)
 at(0,d*.5-1.76,0,()=>{
  for(let s of duo){
   let x=s*(w*.5-1)
   if(x*m<0)B(x,1,0,.69,.66,4.85,plate,stone)
   B(s*(q||5.14),2.13,.32,.48,.48,soffit,plate,stone)
  }
  at(0,.24,0,()=>gateGlass(8,3.76,.37,0x324b56,0x778785,5),.41)
  at(0,.43,0,()=>steps(11.54,2.93,.45,4))
  B(0,1.93,soffit,12.4,4.37,.46,plate,6)
  B(0,3.64,soffit-.22,10.6,.49,.231,0x495758)
 })
}
// 2025 年 5 月施工镜头中，书院东南的两座学院楼隔路相对，都是直长的板楼。
// 外墙尚有围网。北面白色横带、东端窄窗与西端折梁参照同月的校方沙盘。
// 门窗、台阶及楼层按方案推定，避免把施工网的蓝色与临时缺口做进成品。
function wuDesignNorth(){
 const w=49,d=19,hd=d*.5,F=4.24,top=7*F+.43
 const shell=0xe8ebe8,edge=0xc8d2d5,shade=0x354251,plinth=0x808888
 const core=0xf0f0ea,glass=0x3e6174,tint=0x416979
 cover(0,0,w,d)
 // 两层高的西南转角向内让出柱廊；中部的门厅在连桥下。
 B(-1.85,-1.32,0,44.95,15.58,.239,plinth,stone)
 B(-1.67,-1.51,.239,44.93,14.67,2*F+.22,0x233747)
 B(-2.683,-8.87,.22,43.08,.687,8.67,glass,curtain,.352)
 B(-2.635,-9.362,4.348,43.43,.759,.654,shell,cornice)
 for(let i=0;i<12;i++)B(-23.725+i*3.829,-9.23,.29,.174,.434,8.39,edge)
 for(let side of duo){
  B(side>0?10.503:-12.519,6.477,.29,side>0?10.654:12.24,2.23,8.619,glass,curtain,.651)
  B(side>0?10.503:-12.519,7.645,4.372,side>0?10.57:12.147,.437,.39,edge,cornice)
  for(let i=0;i<3;i++)B((side>0?7.129:-9.094)+side*i*3.482,7.733,.314,.176,.493,8.412,shade)
 }
 B(-.875,5.853,.25,12.911,.447,8.694,0x2e515e,curtain,.441)
 B(-.865,6.108,4.194,12.656,.341,.264,edge,cornice)
 for(let i=0;i<=6;i++)B(-7.073+2.082*i,6.111,4.458,.146,.394,4.163,0x76909a)
 at(-.993,6.287,0,()=>gateGlass(9.61,3.744,.498,0x2b515e,edge,6),.315)
 B(-.996,8.374,.019,13.817,4.659,.305,0xd9d6ce,stone)
 at(-1,10.703,0,()=>steps(13.693,1.695,.33,3))
 B(-.987,8.815,4.124,14.25,5.542,.414,shell,cornice)
 B(-.985,11.531,3.957,14.06,.183,.224,shade)
 for(let s of duo){
  B(-.987+s*6.453,10.206,.324,.386,.398,3.864,edge,stone)
  B(-.987+s*3.564,10.194,4.044,3.982,.148,.083,0xffe6be,bulb,.732)
 }
 B(-1.23,8.499,8.448,45.49,4.429,.476,core,cornice)
 for(let x of [-23.129,-17.861,-8.819,7.195,14.412]){
  B(x,8.96,.048,.693,.683,8.425,shell,stone)
  B(x,8.96,.021,.918,.914,.342,plinth,stone)
  B(x,8.142,8.353,1.987,.473,.142,0xffecbf,bulb,.647)
 }
 B(-21.346,5.646,.324,6.026,.534,8.133,tint,curtain,.723)
 B(-24.006,3.801,.274,.679,3.912,8.22,tint,curtain,.663)
 B(-24.053,-6.52,.24,.692,5.368,8.317,0x365668,curtain,.403)
 B(-24.341,-6.53,4.35,.719,5.649,.686,shell,cornice)
 B(-24.261,3.996,4.352,.77,3.991,.677,shell,cornice)
 const frame=0x303e50,deep=0x243649,cap=0xf2f3ee,alum=0xa9b5bc
 // 门前和柱下连续铺地止于草坪。外面的连桥已有自己的跨梁，柱子留在桥下两边。
 rect(X-3.928,Z+9.832,41.483,5.892,'#cbc8bc',0,.363)
 rect(X-19.949,Z+8.334,9.82,6.222,'#d1cec4',0,.413)
 for(let x of [-23.193,-17.848,-8.811,7.217,14.439])rect(X+x,Z+10.628,.224,3.573,'#a4a49e')
 rect(X-3.994,Z+12.302,41.175,.139,'#b1b0a9')
 for(let s of duo){
  const u=s*6.238-.986
  B(u,9.383,.341,.314,2.218,3.742,0x527581,curtain,.263)
  B(u,9.383,1.138,.357,2.287,.104,edge,6)
  B(u,10.357,.328,.281,.277,3.874,shade,6)
  B(-.983+s*4.977,7.938,.329,.172,2.743,3.814,0x365b69,curtain,.325)
  B(-.983+s*4.976,9.28,.338,.219,.2,3.802,edge,6)
  B(-.983+s*4.976,7.93,3.385,.224,2.691,.139,edge,6)
 }
 B(-.985,9.293,3.952,10.003,.224,.206,shade,6)
 B(-.985,11.379,4.473,14.319,.336,.082,0x9aabb2,6)
 for(let j=-3;j<=3;j++)B(-.985+j*1.941,8.978,4.042,.129,4.939,.109,0x99a9ab,6)
 for(let j=-1;j<=1;j++){
  const x=-.985+j*3.164
  B(x,6.618,.407,2.999,.152,.165,0x879699,6)
  B(x,6.687,3.57,3.022,.278,.231,shade,6)
  for(let s of duo){
   if(j)B(x+s*.168,6.744,1.368,.063,.086,1.094,0xb69672,6)
   B(x+s*.765,6.583,1.83,.926,.067,.081,0x95abaf,6)
  }
  B(x,6.602,.416,.103,.134,3.159,edge,6)
 }
 // 白色转角柱托住第一道窗带。两层通高的玻璃退到柱后。
 for(let p of [-22.348,-20.931,-19.514])B(p,5.998,.184,.104,.218,8.233,shade,6)
 B(-21.446,6.064,4.349,5.846,.372,.283,alum,6)
 B(-21.451,6.068,2.786,5.828,.209,.111,0x638293,6)
 B(-24.422,3.817,.028,.137,3.988,8.208,0x274c5b,curtain,.362)
 B(-24.558,5.743,.041,.155,.264,8.25,edge,6)
 B(-24.558,3.427,.057,.134,.145,8.233,edge,6)
 for(let s of duo){
  B(-21.928+s*1.571,8.351,8.212,.285,4.585,.289,shell,cornice)
  B(-21.928+s*1.571,8.233,8.071,.161,.676,.149,0xffedcf,bulb,.733)
 }
 // 北面长通窗只加细分格，东端百叶转角退入实墙内。
 for(let p=0;p<11;p++){
  const x=-21.831+p*3.83
  B(x,-9.278,.313,.079,.159,8.281,0x5b717e,6)
 }
 for(let y of [.372,2.936,4.104,7.577])B(-2.937,-9.354,y,42.602,.219,.123,alum,6)
 B(-24.568,-6.604,.264,.198,5.722,8.394,0x2c465b,curtain,.416)
 for(let k=0;k<=5;k++)B(-24.686,-3.869-k*1.103,.243,.156,.124,8.323,0x8da4ad,6)
 for(let y of [.397,2.934,4.134,7.56])B(-24.692,-6.642,y,.178,5.613,.119,alum,6)
 B(-24.457,-.984,.113,.916,5.574,8.557,0x385565,curtain,.365)
 for(let k=0;k<=4;k++)B(-24.971,-3.643+k*1.347,.137,.172,.119,8.508,0x75858c,6)
 for(let y of [2.943,4.117,7.595])B(-24.945,-.997,y,.16,5.477,.128,0xa1b1b8,6)

 // 书院远景中深色窗带从北面绕到西面，端部的深色竖框夹着偏暖的玻璃。
 B(-4.132,-.006,8.716,39.987,18.37,top-8.752,shade)
 for(let i=2;i<7;i++){
  const y=.43+i*F
  for(let s of duo){
   const north=s<0,zz=hd*s,corner=i===2&&!north,l=corner?-24.692:-25.053
   // 细压边、宽白带、退进的长窗分三个深度。
   B(-4.217,zz-.298*s,y+.367,40.492,.577,3.596,north?0x365364:tint,curtain,((i+6*s+7)%9)*.067)
   B(-4.205,zz+.277*s,y+.159,41.524,.881,north?1.886:1.398,north?shell:edge,6)
   B((l+16.658)*.5,zz+.654*s,y-.193,16.658-l,1.413,.413,cap,cornice)
   B((l+16.631)*.5,zz+.485*s,y-.369,16.631-l,1.234,.176,alum,6)
   B(-4.229,zz+.734*s,y+.368,41.354,.194,.078,0xc5cecf,6)
   B(-4.217,zz+.673*s,y+(north?1.971:1.518),41.35,.266,.179,cap,cornice)
   B(-4.244,zz+.206*s,y+3.722,40.583,.522,.138,edge,cornice)
  }
  for(let s of duo){
   const z0=s<0?-10.097:6.193,z1=s<0?2.129:10.126,dep=z1-z0,u=(z0+z1)*.5
   const corner=i===2&&s>0,left=corner?-24.723:-25.328
   B(-24.174,u,y+.412,.572,dep-.741,3.579,glass,curtain,.302)
   B(-24.551,u,y+.181,corner?.278:.833,dep,1.779,core,6)
   B((left-23.924)*.5,u,y-.204,-23.924-left,dep+.261,.438,cap,cornice)
   B(corner?-24.702:-24.914,u,y+1.897,.211,dep,.186,0xd6dedf,6)
   B(corner?-24.647:-24.826,u,y+.375,.289,dep,.071,edge,6)
   B(-24.332,u,y+3.72,.576,dep-.083,.122,edge,6)
  }
 }
 for(let s of duo){
  for(let i=0;i<=19;i++){
   let x=-24.378+i*2.109
   B(x,s*9.536,9.181,.091,.255,top-9.348,i%4===0?edge:0x768a94)
  }
  B(-4.347,s*10.051,top-.309,41.154,1.571,.754,cap,cornice)
  B(-4.343,s*9.94,top+.445,40.878,1.104,.797,edge,6)
  B(-4.377,s*9.986,top+1.242,40.949,1.168,.172,core,roof)
 }
 // 角窗不被竖框切断。临桥一格出挑短些，给树冠留出空间。
 for(let k=0;k<=6;k++){
  const z=-9.473+k*1.872
  B(-24.489,z,8.947,.171,.106,top-9.226,k%2?0x829097:0x667988,6)
 }
 for(let z of [7.07,8.946])B(-24.477,z,8.944,.161,.108,top-9.211,alum,6)
 B(-24.559,0,top-.315,1.548,20.515,1.627,shell,cornice)
 // 两片深色端板和窄窗上翻成为屋面的一对长梁，背后留出检修缝。
 B(-24.23,4.156,.072,.887,4.571,top+2.867,deep,6)
 B(-24.803,4.141,.327,.399,3.308,top+2.352,0x6d625d,curtain,.375)
 for(let k=-2;k<=2;k++)B(-25.052,4.136+k*.648,.266,.107,.064,top+2.481,0x968477,6)
 for(let j=0;j<8;j++){
  const y=.429+j*F
  B(-25.055,4.16,y,.121,3.087,.186,0x76695e,6)
  B(-25.045,4.162,y+1.996,.106,3.046,.073,0x998577,6)
 }
 for(let s of duo){
  const z=4.154+s*1.932
  B(-25.106,z,.022,1.853,.786,top+3.578,frame,6)
  B(-26.039,z,.034,.086,.774,top+3.527,deep,6)
  B(-4.403,z,top+.348,42.168,.792,3.251,frame,6)
  B(-4.617,z,top+3.599,43.062,.854,.192,0x45505e,roof)
  B(-25.964,z+s*.376,.031,.099,.096,top+3.556,0x849199,6)
 }
 // 东端校方沙盘上白墙靠近退进的深窗，用成组横百叶衔接玻璃。
 B(19.847,.173,0,9.352,18.631,top+.897,shade)
 for(let s of duo){
  B(17.932,s*9.201,.213,4.764,.466,top-.055,0x263744,screenWall)
  B(22.161,s*(s<0?9.117:9.55),.064,4.919,.899,top+1.685,core,stone)
  for(let i=1;i<7;i++){
   B(17.681,s*9.578,i*F+.524,4.033,.26,.382,0x84949b,cornice)
   B(22.154,s*(s<0?9.574:10.003),i*F+.425,4.816,.117,.097,0x788488)
  }
  for(let i=0;i<37;i++)B(17.788,s*9.507,.813+i*.803,3.227,.297,.058,0x606e77,6)
  B(24.389,s*5.312,.052,.844,8.513,top+1.47,core,stone)
  for(let k=0;k<4;k++)B(24.845,s*(2.031+k*1.828),.069,.188,.144,top+1.442,edge,cornice)
 }
 B(24.528,0,.227,.381,2.181,top+.158,0x314958,curtain,.26)
 B(21.851,0,top+1.493,6.104,d+1.319,.519,core,roof)
 B(-2.162,0,top-.223,43.818,19.207,.486,0x9da6aa,roof)
 // 顶层短排窄窗后退到白色矮墙内。设备位置和格数按远景估画。
 B(-3.064,-3.476,top+.219,34.874,7.583,2.189,0x405768,curtain,.297)
 B(-3.064,-3.522,top+2.395,35.067,7.937,.282,edge,6)
 B(-3.064,-3.547,top+2.666,35.211,7.96,.123,core,roof)
 for(let i=0;i<=17;i++)B(-20.266+i*2.027,-7.315,top+.226,.112,.179,2.307,0x96a6ab,6)
 for(let i=-1;i<=1;i++)B(-20.583,-3.476+2.204*i,top+.229,.153,.139,2.224,alum,6)
 for(let k=0;k<6;k++)B(-21.328+k*5.631,7.847,top+.267,4.25,1.362,.916,0xa3afb4,condenser)
 // 远景的屋顶内缘有两条深灰色带。检修设备的间距未能核定。
 B(-3.069,-3.537,top+2.785,33.354,6.331,.093,0xa9b3b9,roof)
 for(let s of duo){
  B(-4.204,-3.498+s*1.365,top+2.879,25.172,1.397,.186,0x68747f,screenWall)
  for(let k=0;k<9;k++)B(-16.601+k*3.096,-3.495+s*1.365,top+3.066,.144,1.414,.036,edge,6)
 }
 B(11.158,-3.946,top+2.875,3.292,4.142,.721,alum,6)
 B(11.157,-3.946,top+3.587,3.411,4.287,.163,edge,roof)
 B(16.885,3.915,top+.154,3.18,6.441,2.648,shell,stone)
 B(16.878,3.915,top+2.796,3.416,6.714,.132,edge,roof)
}
// 校方手绘图上的独立学生活动中心。书院东南角实景被邻楼遮挡，仍按方案示意。
function wuStudentStudio(){
 const white=0xe1e5e1,cap=0xf2f1e9,rim=0xa7b5bb,iron=0x435561,night=0x2c414c
 const glass=0x3e6273,brickC=0xab6045,paving=0xc3c2b8
 // 书院的方窗墙以南，留出横穿的树下侧路。露台从南向北依次退进，
 // 借用同区低楼的银白楼带和绿化屋面。东侧外梯、门廊和家具按通行净宽估绘。
 cover(0,0,24.6,20.4)
 const path=(x,z,w,d,c,r=0)=>rect(...dot(x,z),w,d,c,A,r)
 path(0,8.096,21.07,6.625,'#d5cfbf',.811)
 path(8.671,10.6,4.361,7.359,'#d9d3c6',.328)
 path(10.427,8.262,8.516,2.576,'#d5cfbf',.373)
 path(15.427,.577,2.949,18.094,'#d5cfbf',.416)
 path(18.324,5.511,6.584,3.133,'#d5cfbf',.441)
 path(7.737,-9.887,8.634,6.617,'#d7d6c7',.41)
 path(-11.694,6.873,15.558,3.836,'#d5cfbf',.456)
 for(let s of duo)path(8.675+1.978*s,11.27,.138,5.946,'#b3b4ad')

 // 落地窗和入口退到挑檐内。窄砖墙两边留出通行带，侧面进门不必爬楼。
 B(-1.806,-1.12,.024,15.237,15.22,.341,0x8d9a99,stone)
 B(-1.822,-1.149,.362,14.855,14.649,4.23,night)
 B(-7.266,-.947,.33,4.231,14.712,4.287,brickC,fired)
 B(-8.722,-1.178,.319,1.337,15.447,4.291,brickC,fired)
 B(.327,6.139,.354,10.802,.39,4.321,glass,curtain,.437)
 for(let x of [-4.46,2.524,4.248,5.656]){
  B(x,6.326,.36,.119,.222,4.197,rim)
  B(x,6.447,.908,.149,.114,.09,0xd1b984)
 }
 B(.331,6.389,3.26,10.797,.143,.129,rim)
 at(-1.038,6.434,0,()=>gateGlass(5.224,3.798,.33,0x315467,rim),.359)
 at(-1.046,6.58,0,()=>steps(6.206,1.578,.375,3,paving))
 B(-.946,7.019,4.222,7.532,1.619,.229,iron,cornice)
 B(-.939,7.469,4.138,5.422,.244,.09,0xffe3a3,bulb,.669)
 B(-6.722,6.614,1.693,3.047,.127,1.917,iron)
 // 檐下的公告栏保留色块，不假造活动名称。
 for(let i=0;i<3;i++){
  let x=-7.664+i*.953
  B(x,6.694,1.822,.813,.05,1.661,0xe6dfc5)
  B(x,6.728,2.493,.701,.029,.822,[0xc56542,0x577790,0x76987e][i])
  for(let j=0;j<3;j++)B(x-.025,6.733,2.341-j*.162,j<2?.599:.394,.026,.048,0x867861)
 }
 B(-2.113,-8.58,.358,14.356,.286,4.114,glass,curtain,.473)
 B(-2.071,-8.826,1.339,14.573,.364,.14,cap,6)
 for(let j=0;j<7;j++)B(-8.803+j*2.282,-8.764,.37,.124,.227,4.284,iron)
 B(5.59,-1.713,.324,.535,13.462,4.327,brickC,fired)
 for(let x of [-9.343,5.399])for(let z of [-8.853,9.21]){
  B(x,z,.026,.494,.54,4.667,white,stone)
  B(x,z,.022,.592,.621,.435,0x9eaaab,stone)
 }
 // 砖墙外的矮凳朝向书院边的草坪，入口左侧保留穿行的净宽。
 B(-10.283,-1.191,.038,1.072,5.613,.503,iron,stone)
 for(let i=-1;i<=1;i++)B(-10.273+.41*i,-1.196,.531,.372,5.919,.161,0xb57752,6)
 for(let z of [-4.594,2.188]){
  B(-10.297,z,.035,1.583,1.278,.689,paving,stone)
  B(-10.273,z,.719,1.348,1.046,.478,0x799752,leaf,.334)
 }
 B(-6.695,6.842,3.843,3.783,.789,.207,iron,cornice)
 B(-6.706,6.978,3.756,3.127,.237,.116,0xffe6b4,bulb,.697)
 // 三面薄檐围合，两级可见的退台，一层露台覆盖整个等候区。
 const band=(x,z,w,d,y)=>{
  B(x,z,y-.573,w-.248,d-.237,.207,iron,cornice)
  B(x,z,y-.369,w,d,.281,white,stone)
  B(x,z,y-.088,w+.047,d+.064,.088,cap,cornice)
 }
 band(-2.083,.07,16.649,19.863,4.96)
 band(8.328,-7.588,4.247,4.547,4.96)
 for(let x of [6.942,9.824]){
  B(x,-8.67,.024,.428,.537,4.486,white,stone)
  B(x,-8.67,.02,.537,.689,.44,iron,stone)
 }
 B(8.234,-8.692,4.193,4.443,.661,.282,rim,6)
 B(-2.077,7.057,4.958,15.786,5.386,.069,paving,stone)
 for(let j=0;j<7;j++)B(5.546-j*2.349,7.117,5.021,.054,5.297,.016,0x979b96)
 for(let k=0;k<2;k++){
  const y=k?10.023:4.965,x=k?-3.236:-3.525,z=k?-3.717:-2.664
  const w=k?12.084:13.26,d=k?9.314:13.742,h=k?4.138:4.494
  B(x,z,y,w-.482,d-.485,h,night)
  for(let s of duo){
   const depth=z+s*(d*.5-.145)
   B(x,depth,y,w-.043,.399,h,glass,curtain,.422+k*.232)
   B(x,depth+s*.18,y+h-.831,w,.185,.167,rim)
   for(let j=0;j<=7;j++){
    const xx=x+w*(j/7-.5)*.975
    B(xx,depth+s*.197,y+.026,.107,.211,h-.052,iron)
   }
   B(x+s*(w*.5-.17),z,y,.352,d-.351,h,glass,curtain,.285+k*.186)
   for(let j=1;j<6;j++)B(x+s*w*.5,z+d*(j/6-.5),y,.214,.122,h,rim)
  }
  const p=x-w*.5+1.856
  B(p,z-.024,y,3.883,d+.397,h+.163,brickC,fired)
  for(let j=0;j<5;j++)B(p-1.242+j*.614,z+d*.5+.23,y+.627,.219,.373,h-1.032,iron,screenWall)
  band(x,z,w+.649,d+.729,y+h+.57)
 }
 at(-.673,4.34,0,()=>gateGlass(5.204,3.819,.36,0x345a66,rim),5.016)
 // 小挑台和玻璃护栏。外梯只接二楼，三楼顶上的绿化留作远观。
 B(-3.524,2.464,9.98,13.2,3.797,.146,0x929e97,roof)
 for(let j=0;j<4;j++)B(-6.797+j*2.413,2.876,10.079,2.364,2.738,.318,j%2?0x97af66:0x8eac62,leaf,.337)
 B(-2.948,-3.721,14.731,12.392,9.243,.154,0x98a0a0,roof)
 B(-2.946,-3.717,14.848,11.697,8.749,.212,0x8caa57,roof)
 B(-5.688,-4.688,15.048,4.476,6.178,1.611,0x586977,screenWall)
 B(-5.683,-4.698,16.639,4.678,6.399,.236,cap,cornice)
 for(let j=0;j<3;j++)B(-.091,-1.172-j*2.496,15.042,5.569,2.33,.143,j===1?0x96b763:0xa1b870,2)
 function guard(ax,az,bx,bz,y,n){
  const angle=atan2(az-bz,bx-ax),l=hypot(bx-ax,bz-az)
  at((ax+bx)*.5,(az+bz)*.5,angle,()=>{
   B(0,0,y,l,.149,.167,white,6)
   B(0,0,y+.156,l,.079,.966,0x577684,curtain,.263)
   B(0,0,y+1.104,l,.151,.119,cap,6)
   for(let j=0;j<=n;j++)B(l*(j/n-.5),0,y,.1,.129,1.205,rim)
  })
 }
 guard(-10.129,9.684,6.249,9.684,5.005,7)
 guard(-10.129,4.536,-10.129,9.667,5,3)
 guard(6.096,-5.021,6.096,9.631,4.982,8)
 B(4.684,-.737,4.962,2.619,10.796,.038,paving,stone)
 guard(10.208,-9.723,10.208,-5.341,4.96,2)
 guard(5.69,-9.723,10.219,-9.723,4.96,2)
 for(let x of [-7.741,3.515]){
  B(x,8.457,5.014,3.728,1.421,.543,0xbdbfb6,stone)
  for(let j=-1;j<=1;j++)B(x+j*1.106,8.594,5.55,1.179,.994,.656+.111*j,0x7a9e51,leaf,.298)
  B(x,7.386,5.025,3.31,.584,.493,iron,6)
  for(let s of duo)B(x,7.39+s*.193,5.499,3.526,.339,.14,0xac7450,6)
 }

 // 两段各八踏步，中间留平台。每个踏步参与相同的步行碰撞检测。
 const stairX=8.397,run=.763,w=3.984,rise=4.96/16
 for(let k=0;k<2;k++){
  const z0=8.861-k*7.389
  for(let j=0;j<8;j++){
   const z=z0-(j+.5)*run,h=(j+1+8*k)*rise
   B(stairX,z,.012,w,run+.01,h-.112,0x99a5a7,stone)
   B(stairX,z,h-.104,w+.046,run+.035,.104,j%2?0xc8ceca:0xdaddd9,stone)
   B(stairX,z+.397,h-.083,w-.186,.037,.055,white)
   for(let s of duo){
    B(stairX+s*1.823,z,h-.014,.117,.119,1.163,iron,6)
    B(stairX+s*1.817,z,h-.371,.229,run+.027,.467,white,6)
   }
  }
  for(let s of duo){
   const x=stairX+s*1.821
   for(let y of [.604,1.154])overheadBar(x,z0-run/2,y+(k*8+1)*rise,x,z0-7.5*run,y+(k*8+8)*rise,y<1?.064:.108,iron)
   if(!k){
    B(x,2.106,2.434,.151,1.307,.197,white,cornice)
    B(x,2.106,2.498,.102,.118,1.193,iron)
    for(let y of [.604,1.154]){
     B(x,2.026,2.48+y-.044,.102,2.418,.088,iron)
     overheadBar(x,1.048,y+2.483,x,1.048,y+2.793,.089,iron)
    }
   }
   if(k)for(let y of [.604,1.154])B(x,-4.875,4.96+y-.041,.118,1.266,.082,iron)
  }
 }
 B(stairX,2.113,.012,w-.048,1.32,2.338,0x9aa9ab,stone)
 B(stairX,2.113,2.347,w+.054,1.323,.15,0xcbd0cd,stone)
 B(stairX,-4.975,.023,w-.048,.749,4.811,0x99a5a8,stone)
 B(stairX,-4.969,4.833,w+.066,.78,.144,paving,stone)
}

// 圆厅在施工航拍中从南段内沿探入草地。沙盘可见的两层挑檐下
// 分出一条可绕行的环廊，门窗和无台阶开口按廊下净宽估绘。
function westRotunda(){
 const glaze=0x365569,white=0xe3e4dc,slate=0x455462,dim=0x23353b
 const trim=0xb2bcbd,silver=0xcdd3d0,stoneC=0xbdbdb3
 const n=40,da=TAU/n
 cover(0,0,31.095,31.095)
 // 窄石带绕在柱脚外围。把首层玻璃收进柱背，留下整圈通道。
 disc(0,0,.021,15.626,.301,stoneC,stone,44)
 ring(0,0,.041,16.393,.948,.136,0xa6adac,stone,n)
 ring(0,0,.107,15.748,1.183,.143,trim,stone,n)
 ring(0,0,.222,15.287,1.172,.152,0xd3d4cd,stone,n)
 ring(0,0,.296,13.522,2.736,.067,0xb8b9b4,stone,n)
 disc(0,0,.298,11.007,4.239,dim,0,30)
 disc(0,0,4.513,13.633,9.949,0x33424b,0,29)
 for(let j=0;j<n;j++)at(0,0,(j+.5)*da,()=>{
  const front=j<2||j>=n-2,back=j>=17&&j<=22,light=.119+((j*7)%15)*.036
  if(!front){
   B(0,11.234,.313,1.848,.569,4.257,glaze,curtain,light)
   B(-.903,11.526,.331,.092,.129,4.291,0x55636a)
   B(0,11.531,.353,1.847,.177,.273,slate,6)
   B(0,11.528,3.573,1.865,.193,.103,trim,6)
   if(j%2===0&&!back){
    B(-1.162,15.02,.365,.318,.515,4.309,silver,stone)
    B(-1.16,15.026,.364,.546,.679,.331,0x7d8586,stone)
    B(-1.153,15.029,4.179,.433,.714,.34,trim,cornice)
   }
  }
  // 沿玻璃外侧逐间铺板，灯带避开后侧与方院重叠的梁。
  B(-.998,13.433,.347,.086,2.774,.035,0x878e8c)
  B(-1.047,13.725,4.312,.115,4.767,.186,0x6d7b80)
  if(!back&&!front&&j%2)B(-.111,13.547,4.295,1.021,.202,.089,0xffe8b5,bulb,.862)
  // 水平带窗，浅色窄腰线在每个转角相接，竖向缝收在玻璃以内。
  for(let i=0;i<3;i++){
   const y=5.04+3.186*i,r=14.114+.352*i
   B(0,r,y,2.419,1.079,3.087,i===2?0x496b78:glaze,curtain,min(.813,light+.123*i))
   B(0,r+.556,y-.011,2.52,.255,.386,0x465a62)
   B(-1.137,r+.543,y+.347,.103,.176,2.748,0x253d45)
   if(!back)B(.031,r+.661,y+2.596,2.542,.257,.173,0x96a6ad)
  }
  B(0,12.418,15.319,2.073,.556,1.831,0x344957,curtain,light)
  B(.948,12.739,15.358,.079,.121,1.767,slate)
 })
 ring(0,0,4.417,13.942,5.629,.227,0x454e4e,6,n)
 ring(0,0,4.638,14.82,4.496,.412,white,cornice,n)
 ring(0,0,5.032,15.308,3.371,.116,trim,cornice,n)
 for(let i of [0,1]){
  const y=7.927+i*3.186,r=15.057+i*.352
  ring(0,0,y,r,1.072,.369,white,cornice,n)
 }
 // 较宽的下层遮檐和退后的一圈深色气窗。屋顶草皮仅采用早期方案。
 ring(0,0,14.328,15.201,4.733,.381,slate,cornice,n)
 ring(0,0,14.703,14.85,5.565,.518,white,cornice,n)
 disc(0,0,14.414,13.867,.845,0xd1d3ce,roof,34)
 ring(0,0,15.211,15.043,4.891,.217,0xe2e3db,roof,n)
 ring(0,0,15.391,17.221,.314,.203,0xc6cdcb,cornice,n)
 ring(0,0,15.403,12.887,.363,.139,slate,6,n)
 disc(0,0,17.032,12.812,.387,0xb9c1c0,roof,36)
 ring(0,0,16.923,12.559,2.937,.269,0x616b6c,6,n)
 ring(0,0,17.186,12.793,2.688,.451,white,cornice,n)
 ring(0,0,17.63,14.029,.222,.151,trim,cornice,n)
 disc(0,0,17.395,12.929,.237,0x94a663,64,35)
 ring(0,0,17.603,12.372,.813,.114,0x889e60,64,n)
 ring(0,0,17.623,13.081,.609,.136,0xcacec1,6,n)
 // 南侧条形体接回廊。将两处落柱外移，环廊可以整圈穿过。
 B(1.83,-14.564,4.821,16.959,4.382,9.525,0x42555f,curtain,.315)
 B(1.832,-14.635,4.47,17.323,4.139,.355,slate,cornice)
 B(1.822,-14.431,14.345,17.201,4.175,.829,white,cornice)
 for(let s of duo){
  B(1.82+s*8.471,-14.389,4.799,.273,3.809,9.615,trim,6)
  B(1.817+s*8.297,-14.163,.157,.479,.516,4.368,silver,stone)
 }
 // 门扇在曲面之后，深檐从圆柱间伸向北面草坪。
 B(0,10.887,.331,7.753,.924,4.175,dim)
 B(0,11.423,.359,7.453,.238,4.027,0x354d54,curtain,.718)
 B(0,11.628,.352,7.788,.185,.117,slate)
 B(0,11.619,3.454,7.737,.203,.138,silver)
 for(let j=-2;j<=2;j++){
  B(j*1.834,11.647,.374,.133,.225,3.959,j===0?slate:trim)
  if(abs(j)===1)for(let s of duo)B(j*1.834+.184*s,11.798,1.266,.072,.081,1.209,0xdec592)
 }
 B(0,12.369,.352,6.781,1.172,.029,0x576266)
 B(0,15.846,4.114,10.811,6.429,.261,slate,cornice)
 B(0,15.847,4.369,10.917,6.537,.254,silver,cornice)
 B(0,19.092,4.212,10.945,.227,.278,white,cornice)
 for(let j=-4;j<=4;j++){
  B(1.027*j,15.933,4.037,.151,5.912,.148,0x896a4b)
  if(j%2===1||j%2===-1)B(1.027*j+.252,15.968,4.043,.127,4.136,.083,0xffedbe,bulb,.882)
 }
 B(0,16.371,.02,10.744,3.628,.363,0xc7c4ba,stone)
 for(let j=0;j<3;j++){
  const z=18.588+j*.816,h=.304-.091*j
  B(0,z,.019,10.861,.839,h,stoneC,stone)
  B(0,z+.329,.011+h,10.79,.144,.036,0xe6e4d9,6)
 }
 for(let s of duo){
  B(s*4.774,15.323,.332,.428,.623,3.89,slate,stone)
  B(s*4.791,15.367,.343,.596,.871,.425,0x909998,stone)
  B(s*4.807,15.693,.777,.199,.158,3.317,0xa5adae)
  B(s*5.262,17.887,.193,.335,3.182,.228,0xc7c3bb,stone)
  B(s*5.264,17.885,.418,.345,3.251,.097,0xeceade,cornice)
 }
}
// 教师公寓。2025 年 5 月 16 日苏报近景和 5 月 28 日校区照片，
// 两面实墙的底色都是银灰，每个大格的两扇窗分居左右，上面是一道横百叶。
// 四段屋盖按卫星图相互错开。朝院子的外廊和两处架空通道保留手绘图的可达性。
function wuStaffCourt(){
 const panel=0xadb1b7,light=0xc4c8ca,tower=0x8f9093,alum=0xe0e0d9
 const sill=0x3e4247,shade=0x283844,glass=0x385260,deck=0x626b75
 const F=3.325,base=3.987,top=base+5*F
 const saved=seed
 cover(0,0,46.682,40.971,0,0)
 function wing(x,z,a,w,d,id,opening=null){
  at(x,z,a,()=>{
   const dr=d*.5,edge=dr-.292,pitch=w/6
   cover(0,0,w,d)
   // 首层门洞两边的活动室退进柱后。门框和顶灯沿可通行的架空廊展开。
   const ground=(l,r)=>{
    if(r-l<.76)return
    const ext=.657,gl=dr-ext,width=r-l,x=(l+r)*.5
    B(x,0,.023,width,2*gl,.247,0x747c80,stone)
    B(x,0,.269,width-.12,2*gl-.074,base-.272,0x8f999d)
    B(x,0,base-.248,width,d-.083,.217,0xc4c5c3,cornice)
    for(let u of duo)at(x,gl*u,u===1?0:PI,()=>{
     B(0,.017,.261,width-.053,.134,3.462,glass,curtain,.19+id*.085)
     B(0,.092,2.962,width-.041,.126,.107,sill)
     const count=ceil(width/1.718)
     for(let j=0;j<=count;j++)B((j/count-.5)*(width-.128),.118,.246,.091,.107,3.42,0x516370)
     if(width>6.89){
      const dx=opening===null?.212:(x<opening?1:-1)*u*(width*.5-2.496)
      B(dx,.154,.216,2.841,.176,2.737,0x2c4654,curtain,.349)
      B(dx,.241,2.831,2.954,.172,.143,sill,6)
      for(let k of duo){
       B(dx+1.361*k,.231,.163,.113,.132,2.739,0x484e54)
       B(dx+.061*k,.233,.183,.099,.136,2.681,0x313f49)
       B(dx+.159*k,.317,1.072,.038,.091,.676,0xc5cbc9)
      }
      B(dx,.534,.013,3.051,1.009,.149,0xbfc2bf,stone)
      B(dx,.787,3.161,3.341,1.581,.124,0x9ca7a9,6)
      B(dx,1.476,3.108,1.086,.112,.089,0xffedc4,bulb,.711)
     }
    })
    for(let i=0;i<=6;i++){
     const u=(i-3)*pitch
     if(u<l+.119||u>r-.119)continue
     for(let s of duo){
      B(u,s*(dr-.139),.01,.239,.34,base-.179,0xc7cbc9,stone)
      B(u,s*(dr-.139),.003,.387,.421,.231,0x7c8585,stone)
     }
    }
   }
   if(opening===null)ground(-w/2,w/2)
   else{
    const r=2.583
    ground(-w/2,opening-r);ground(opening+r,w/2)
    for(let u of duo){
     const x=opening+u*r
     B(x,0,.104,.156,d-1.072,3.586,0x2c4452,curtain,.552)
     B(x,0,2.981,.228,d-1.042,.128,sill)
     for(let j=-2;j<=2;j++)B(x,.142*j*d,.116,.215,.109,3.451,0x45535a)
     for(let s of duo){
      B(x,s*(dr-.197),.03,.412,.478,base-.017,0x8a8f90,stone)
      B(x,s*(dr-.197),.02,.462,.536,.226,sill,stone)
     }
     B(x,0,3.573,.359,d-.133,.373,tower,6)
     B(opening,2.073*u,3.733,1.643,.27,.106,0xfff2d3,bulb,.78)
     B(opening+u*1.865,0,3.812,.099,d-.382,.101,0x414748,6)
    }
    B(opening,0,3.863,r*2,d-.138,.155,0x697477,6)
    B(opening,dr+.357,3.594,r*2+.794,1.672,.238,0x7a8285,6)
    B(opening,dr+.351,3.819,r*2+.852,1.723,.098,alum,roof)
    for(let t of duo)B(opening+t*1.947,dr+.285,3.562,.218,.216,.086,0xfff4da,bulb,.806)
   }
   B(0,-.113,base,w,d-.518,top-base,panel,6)
   // 苏报现地照片里的端窗在四块浅色面板的最外一格，内凹于两侧米灰立柱。
   // 层间百叶沿着横向铺开；窗台、上楣、叶片分作三层。
   for(let i=0;i<6;i++){
    const m=(i-2.5)*pitch,b=pitch-.152
    for(let j=0;j<5;j++){
     const y=base+j*F,v=((6*i+j*3+id*2)%13)/13
     const panelCol=v<.21?0xadb2b8:v>.793?0xbfc4ca:0xb5bbc0
     const transparent=id===2&&j===0&&i>=2
     const f=edge+.163
     if(transparent){
      B(m,f,y+.011,b,.147,2.163,0x506975,curtain,.242)
     }else{
      B(m,f+.036,y,b,.203,.998,panelCol,6)
      B(m,f+.062,y+.977,b*.499,.155,1.206,panelCol,6)
      B(m,f+.175,y+.007,.029,.042,2.134,0x747a80,6)
      for(let u of duo){
       const x0=m+u*b*.374
       B(x0,f-.108,y+1.032,b*.251,.083,1.118,0x202f37,curtain,.146+v*.377)
       B(x0,f+.021,y+.982,b*.261,.431,.095,sill,6)
       B(x0,f+.056,y+2.082,b*.253,.296,.089,0x303b40)
       B(m+u*b*.252,f+.161,y+.02,.043,.057,2.101,0x62686d)
       if((i+3*j+id+u+2)%4===0)B(x0,f-.016,y+1.706,b*.246,.064,.298,0x415460)
      }
     }
     // 内庭纵向长窗有一层浅色窗台，窄栏比玻璃略向外。
     B(m,-dr+.079,y+.528,b-.036,.182,2.312,glass,curtain,.28+v*.52)
     B(m,-dr-.014,y+.128,b-.027,.148,.968,0x9da9aa,6)
     B(m,-dr-.099,y+1.111,b+.066,.175,.089,sill,6)
     B(m,-dr-.045,y+.919,.068,.108,1.939,alum)
     B(m,-dr-.054,y+2.26,b,.102,.068,0x57676e)
     if((i*3+j+id)%4===0){
      B(m-.491,-dr-.141,y+1.562,.97,.837,.062,0x6c8693,overheadSteel,1.306,H)
     }
    }
   }
   for(let i=0;i<=6;i++){
    const dx=(i-3)*pitch
    B(dx,edge+.287,base-.293,.187,.428,top-base+1.512,0xa6a6a4,6)
    B(dx,edge+.502,base-.296,.204,.071,top-base+1.586,0xbcbcb8,6)
    B(dx,-dr-.036,base-.268,.175,.397,top-base+.375,alum,6)
   }
   for(let j=0;j<5;j++){
    const y=base+j*F
    B(0,edge+.146,y-.066,w+.117,.277,.103,sill,6)
    B(0,edge+.179,y+2.161,w-.102,.178,1.133,0x53575d)
    B(0,edge+.249,y+2.141,w+.053,.253,.088,sill)
    for(let r=0;r<7;r++)B(0,edge+.316,y+2.264+r*.148,w-.036,.113,.076,0x929699)
    B(0,edge+.314,y+3.203,w-.049,.157,.09,0xc6c7c7)
    for(let k=0;k<12;k++)B((k-5.5)*pitch*.5,edge+.368,y+2.227,.038,.066,.984,0x82868a)
    B(0,-dr+.024,y-.196,w+.107,.559,.208,light,cornice)
   }
   // 端墙的金属板按层错缝，每层只有一根亮条，底层在深色门厅处收边。
   for(let side of duo)at(side*w*.5,0,side*H,()=>{
    B(0,.021,.047,d-.159,.132,top+.096,tower,6)
    for(let j=0;j<6;j++){
     const y=j?base+(j-1)*F:.216,h=j?F-.066:base-.259
     const v=[.15,-.207,.148,-.201,-.127,.193][j]*d
     B(v,.116,y,.256,.082,h,j===0?0x9d9d9c:alum,6)
     B(0,.081,y-.026,d-.165,.084,.053,0x6b7074)
     for(let k=0;k<6;k++)B((k-2.5)*d*.142,.108,y,.032,.054,h,0x777d81)
    }
    B(0,.085,.021,d-.051,.222,.245,0x798081,stone)
   })
   // 朝院的一半有水平维修平台；外侧坡面依次抬起。端板收在坡面以下。
   const y0=top+.245,rise=1.089,v=-dr+.284*d,u=dr+.117
   B(0,-.014,top,w+.147,d+.142,.18,0xd5d7d6,roof)
   B(0,(v+u)*.5,top+.082,w+.062,u-v,.197,0x626d77,roofFelt)
   B(0,(v+u)*.5,y0+rise*.5-.081,hypot(u-v,rise),w+.175,.162,deck,overheadSteel,atan2(rise,u-v),-H)
   for(let j=0;j<=6;j++){
    const x=pitch*(j-3)
    overheadBar(x,v,y0+.09,x,u,y0+rise+.099,.064,0x828890)
   }
   B(0,u-.085,top+.053,w-.036,.18,1.218,0x9da1a4)
   B(0,u+.061,top+1.263,w+.306,.284,.194,0xc1c5c6,cornice)
   B(0,-dr-.026,top+.156,w+.245,.176,.351,light,cornice)
   B(0,v-.021,top+.197,w+.137,.145,.298,0x858e93)
   for(let s of duo){
    const x=s*(w*.5+.032)
    const verts=[[v,top+.108],[u,top+.108],[u,y0+rise-.034],[v,y0-.044]].map(([q,y])=>{
     let [a,b]=dot(x,q);return [a,Y+y,b]
    })
    face(s===1?verts.reverse():verts,[s*cos(A),0,-s*sin(A)],tower,6)
    B(x,-dr+.147*d,top+.152,.184,d*.297,.201,light,cornice)
    const tx=s*w*.364,z0=-dr+d*.143
    B(tx,z0,top+.201,1.23,1.114,.446,0x9ba5a4,condenser)
    B(tx,z0,top+.651,1.387,1.213,.114,0xe4e6e4,cornice)
   }
  })
 }
 // 西南角左侧楼翼与南楼并不相碰。南侧是 6 跨，朝河的北段略长。
 wing(-8.94,15.364,0,26.124,7.886,0,8.998)
 wing(-18.201,-6.331,-H,25.655,7.671,1)
 wing(5.264,-15.482,PI,33.357,7.513,2,5.222)
 wing(18.124,6.853,H,24.918,7.604,3)
 // 两个灰色楼梯端头带一列窄窗。短玻璃廊缩在端墙与楼翼的缝里，底下可穿行。
 function shaft(x,z,a,w,d){
  at(x,z,a,()=>{
   B(0,0,.013,w,d,top+.024,tower,6)
   for(let i=0;i<6;i++){
    let y=i?base+(i-1)*F:.291,h=i?F-.117:base-.38
    B(-w*.267,d/2+.071,y+.053,.612,.16,h-.233,shade,curtain,.166+i*.091)
    B(w*.094,d/2+.069,y,.213,.156,h,i%2?0xbbbcbc:0xadadaf,6)
    B(0,d/2+.087,y+h,w+.12,.143,.106,0x72757b,6)
   }
   B(0,0,top+.013,w+.112,d+.114,.183,0xd4d5cf,roof)
  })
 }
 shaft(10.651,15.356,0,6.983,7.852)
 shaft(18.14,-10.163,H,2.872,7.427)
 for(let [x,z,a,w,d] of [[-16.794,8.972,H,4.992,4.371],[-12.874,-15.404,0,2.982,3.894],[5.603,15.343,0,3.201,4.354],[17.832,-7.142,H,3.259,4.363]]){
  at(x,z,a,()=>{
   B(0,0,base,w,d,top-base-.617,0x364a53,curtain,.42)
   B(0,0,top-.617,w+.08,d+.108,.174,0xb8b9b5,roof)
   B(0,0,base-.096,.654,.478,.106,0xfff4da,bulb,.841)
   for(let j=0;j<5;j++)B(0,0,base+j*F,w+.082,d+.172,.229,0x828787,6)
  })
 }
 // 教师公寓内院没有细部实测，树池、坐沿和穿堂雨篷按本校区照片估绘。
 B(0,0,0,28.919,23.271,.064,0xc9cbc4,stone)
 for(let u of duo){
  B(0,u*15.521,.013,5.143,8.86,.073,0xd8d2c6,stone)
  B(u*1.56,u*15.519,.092,.087,8.884,.013,0xaca691)
  for(let v of duo){
   const x=u*8.118,z=v*4.715,tx=x+u*.328,tz=z+.284*v
   B(x,z,.066,8.585,5.713,.168,0xbec3b9,stone)
   B(x,z,.232,8.194,5.399,.091,0x85a156,2)
   B(x+u*3.166,z,.231,1.41,4.768,.536,0x47754a,2)
   for(let j=0;j<4;j++){
    B(x+3.233*u,z+1.148*(j-1.5),.744,1.241,1.052,.172+.071*(j%3),j%2?0x6d8c51:0x5e8449,2)
   }
   for(let s of duo){
    B(x,z+s*2.696,.117,8.485,.148,.264,0xd5d5c6,stone)
    B(x+4.217*s,z,.108,.213,5.574,.271,0xdad9ce,stone)
    B(x-3.362*u,z+s*1.572,.187,.859,.281,.429,0x899190,stone)
   }
   for(let j=0;j<3;j++)B(x-u*(3.652-j*.274),z,.598,.251,3.828,.099,0xb08a63,6)
   wuBracedTree(tx,tz,6.743+.402*u+.701*v,.438+.159*u-.081*v)
  }
 }
 seed=saved
}
// 南门旁的新医务楼。西翼长屋脊向南，南翼短屋脊向东，北侧面向教师公寓。
// 迎街的一面参照苏报二期现场影像末段。背面的开窗和内院仍按学校公布的设计。
function wuClinic(){
 // 俯视图显示南、西两翼各有一道偏心折脊。门厅位置沿用苏报镜头的推定，
 // 立面与南侧平屋顶的具体交接按校园规划图估绘。
 function foldedRoof(cx,cz,w,d,y0,rh,axis,bias,colA,colB,fascia,gable,gNeg,gPos){
  const along=axis==='x',len=along?w:d,depth=along?d:w
  const zR=bias*depth
  at(cx,cz,along?0:H,()=>{
   const neg=(along?gNeg:gPos)?.203:0,pos=(along?gPos:gNeg)?.203:0
   const x0=-len*.5-neg,x1=len*.5+pos,mid=(x0+x1)*.5
   B(mid,0,y0-.217,x1-x0,depth+.221,.222,fascia,cornice)
   for(let s of duo){
    const z=s*(depth*.5+.136),run=zR-z
    const nx=cos(A),nz=sin(A),tilt=-rh/run,l=hypot(tilt,1)
    const poly=[[x0,y0,z],[x1,y0,z],[x1,y0+rh,zR],[x0,y0+rh,zR]]
    const corners=poly.map(([i,y,j])=>{let [tx,tz]=dot(i,j);return [tx,y+Y,tz]})
    face(corners,[nz*tilt/l,1/l,nx*tilt/l],s>0?colA:colB,roof)
    // 细立边沿坡面排开。深色檐槽收在两端的浅山墙内。
    const n=ceil(len/1.117)
    for(let j=0;j<=n;j++){
     let x=x0+(x1-x0)*j/n
     overheadBar(x,z,y0+.038,x,zR,y0+rh+.021,j===0||j===n?.104:.047,0x7e898e)
    }
    B(mid,z,y0-.097,x1-x0+.121,.171,.156,0x778184,cornice)
    const ex=s*len*.5
    for(let t of duo){
     const a=t*(depth*.5-.016),b=zR
     const vertices=[[a,y0-.023],[b,y0-.023],[b,y0+rh-.012],[a,y0+.057]].map(([q,h])=>{
      let [u,v]=dot(ex,q)
      return [u,Y+h,v]
     })
     face(s===t?vertices:vertices.reverse(),[s*nx,0,-s*nz],gable,stone)
    }
   }
   B(mid,zR,y0+rh-.082,x1-x0+.107,.298,.158,0x7b888b,cornice)
   for(let s of duo){
    const x=mid+s*(len*.5-.424)
    B(x,depth*.5+.064,.141,.128,.111,y0-.185,0x929c9d)
    for(let i=0;i<3;i++)B(x,depth*.5+.088,.824+3.144*i,.177,.174,.079,0x596771)
   }
  })
 }
 const wLight=0xecebe5,plate=0xd2d2ce,trim=0xedece9,shade=0x69767d
 const metal=0x626e7a,deep=0x24343c,cool=0x617c8b
 cover(0,0,42.363,29.817)
 // 俯视两片深色折板呈 L 形，北侧留入口，东面平屋顶分两级。
 B(-15.568,-.219,.042,9.427,27.066,8.617,wLight,6)
 B(-15.568,-.219,0,9.629,27.179,.331,0x9c9e99,stone)
 foldedRoof(-15.568,-.219,9.427,27.066,8.659,3.047,'z',.099,metal,0x57636d,shade,wLight,true,true)
 B(2.397,9.992,.028,26.506,8.672,8.271,plate,6)
 B(2.397,9.992,0,26.654,8.739,.358,0x969998,stone)
 foldedRoof(2.397,9.992,26.506,8.672,8.299,2.858,'x',-.132,0x646c74,0x57636b,shade,wLight,false,true)
 // 低翼的北端是玻璃栏幕，靠近入口留两层通高的玻璃前厅。
 B(4.773,-1.977,.067,31.263,15.271,4.762,plate,6)
 B(11.397,-11.118,.067,17.967,3.051,4.775,plate,6)
 B(-6.642,-11.108,.042,8.429,3.035,8.979,cool,curtain,.515)
 B(-6.642,-1.964,4.823,8.429,15.237,4.184,cool,curtain,.424)
 B(-6.642,-3.544,9.007,8.634,18.366,.193,0x879398,roof)
 B(-6.642,-3.544,9.201,8.521,18.298,.087,0xabafb0,roof)
 B(8.983,-1.888,4.827,22.866,15.138,.212,0xa4a9a8,roof)
 B(11.397,-11.064,4.834,17.981,3.168,.218,0xa4a9a8,roof)
 B(20.344,-3.523,4.989,.206,18.381,.405,wLight,cornice)
 B(9.103,5.539,4.967,22.503,.191,.337,wLight,cornice)
 // 校方捐建公告里的低翼屋顶有两块绿地，分隔步道与收边宽度估绘。
 for(let j=0;j<2;j++){
  const z=-6.074+5.77*j
  B(8.386,z,5.021,13.167,4.953,.151,0x809759,10)
  for(let s of duo){
   B(8.386,z+s*2.418,5.139,13.226,.139,.154,0xc7ccc3,stone)
   B(8.386+s*6.532,z,5.151,.144,4.829,.147,0xcccec3,stone)
  }
  for(let i=0;i<4;i++){
   const x=3.361+i*3.355
   B(x,z,5.176,2.947,4.293,.063,i%2?0x819c62:0x8ca165,2)
   B(x,z+(j?1:-1)*1.815,5.221,2.973,.61,.29+.06*(i%3),i%2?0x5f854e:0x698758,2)
  }
 }
 for(let j=0;j<5;j++){
  B(18.067,-6.691+.469*j,5.042,.934,.355,.028,0xb9c1bf)
 }
 for(let j=0;j<8;j++)B(18.323,-2.832+.933*j,6.856,1.842,.506,.166,0x909ba0,screenWall)
 B(.338,-2.177,5.085,.93,13.851,.067,0xc4c8c2,stone)
 // 设备间只占东侧一小段，外侧低女儿墙和北侧玻璃围屏相连。
 B(17.798,.381,5.023,3.88,7.825,1.653,0x838e93,screenWall)
 B(17.798,.381,6.677,4.043,8.012,.169,0xb8bcb8,roof)
 // 北侧朝路位置参照苏报施工镜头的白檐和深门斗。并无材料确认它是当前接诊门。
 at(0,-12.612,PI,()=>{
  // 带双排气窗的四格玻璃门，门内两排顶灯的反光到地面逐渐收暗。
  B(0,-2.895,.113,4.951,.199,4.591,0x26353d,curtain,.242)
  for(let j=0;j<4;j++){
   const x=(j-1.5)*1.164
   B(x,-2.767,.157,1.113,.146,2.531,j>0?0x3d5359:0x2e434b,curtain,.367+j*.088)
   B(x,-2.756,2.796,1.101,.113,.787,j%2?0x4a585b:0x364851,curtain,.46)
   B(x,-2.737,3.645,1.089,.131,.87,0x283d43,curtain,.272)
   B(x,-2.653,1.011,1.046,.071,.113,0x66777f)
   if(j===0||j===3)B(x,-2.663,3.193,.194,.076,.081,0xffefc8,bulb,.337)
  }
  for(let x of [-2.36,-1.186,0,1.186,2.36])B(x,-2.661,.086,.102,.156,4.583,deep,6)
  for(let h of [.129,2.698,3.595,4.489])B(0,-2.628,h,4.902,.161,.141,deep)
  for(let u of duo){
   B(u*.144,-2.512,.931,.066,.071,.837,0x9eaaa8)
   B(u*2.391,-1.329,.061,.162,3.051,4.617,0x354955,curtain,.273)
   for(let j of [-1.91,-1.001,.023])B(u*2.301,j,.061,.101,.093,4.584,deep)
   B(u*2.298,-1.326,2.742,.096,3.211,.104,0x27393f)
  }
  B(-2.046,-1.207,.027,.214,.268,.589,0x984535)
  B(-2.047,-1.206,.612,.197,.155,.11,0x2d373b)
  // 顶棚底部的深色凹缝与白边分离，落地玻璃门退到挑檐内两米。
  B(0,-.432,4.62,7.302,5.956,.112,0x504f4a)
  B(0,-.432,4.729,7.334,5.993,.658,0xe7e7e3,cornice)
  B(0,-.426,5.392,7.347,5.999,.081,0xd1d4d1,roof)
  B(0,2.572,4.691,7.306,.067,.054,0x363d3c)
  B(0,2.595,4.659,7.381,.09,.033,0xe9e5d9)
  for(let v of [-1.856,-.239,1.588]){
   B(0,v,4.534,.291,.283,.092,0x666966)
   B(0,v,4.513,.209,.214,.077,0xffefd4,bulb,.774)
  }
  for(let j=-3;j<=3;j++)B(j*.959,-.41,4.603,.037,5.814,.032,0x414742)
  // 右侧高玻璃有六个竖向分格。第二与第五格的短横梃同其他窗带错开。
  for(let [u,v,h,n] of [[2.451,10.863,8.989,6],[-20.244,-2.419,5.979,12]]){
   const w=(v-u)/n,x=(u+v)*.5
   for(let j=0;j<n;j++){
    const q=u+w*(j+.5)
    B(q,.028,3.631,w-.018,.218,h-3.631,u<0?0x556978:0x7793a2,curtain,((j+3)*.153)%1)
    if(u>0){
     B(q,.149,3.868,w-.023,.084,1.109,0x4d6879,pane,.211)
     B(q,.173,6.137,w-.053,.064,1.932,j%2?0xa2b3bf:0x8d9fa9,pane,.786)
    }
   }
   for(let j=0;j<=n;j++)B(u+j*w,.192,3.569,.081,.099,h-3.481,0x3b4851)
   for(let y of [4.431,h-1.056,h-.083])B(x,.179,y,v-u,.124,.082,0x485860)
   if(u>0)for(let j of [1,4])for(let y of [5.489,6.736]){
    B(u+(j+.5)*w,.208,y,w-.061,.098,.091,0x414b53)
   }
  }
  function fins(x0,x1,n){
   const w=(x1-x0)/n
   B((x0+x1)*.5,.247,.091,x1-x0,.191,3.645,0x323c41)
   for(let i=0;i<n;i++){
    const x=x0+(i+.5)*w,j=(3*i+n)%5
    const m=x+w*.5-.13,y=[.25,1.59,2.213,.651,1.097][j],h=[.664,1.837,1.209,2.049,.948][j]
    B(x-.123,.414,.047,w-.253,.315,3.739,i%3?0xc9c9c5:0xd9d9d3,6)
    B(m,.501,.043,.227,.169,y,trim,6)
    B(m,.488,y+h,.219,.195,3.782-y-h,trim,6)
    B(m,.376,y+.017,.204,.095,h-.027,0x515958)
    B(m,.537,y,.24,.121,.047,0xa5acaa)
    B(m+.136,.565,.132,.031,.033,3.652,0x909999)
   }
  }
  fins(-20.248,-2.463,12);fins(2.466,10.791,6)
  for(let [x,w,s]of [[-11.454,17.686,-1],[11.303,17.479,1]]){
   B(x+.175*s,.973,.009,w-.321,.809,.129,0xadb1af,stone)
   B(x+.286*s,.969,.121,w-.623,.746,.183,0x74914d,2)
   B(x+.246*s,1.401,.038,w-.494,.151,.141,0xbfc2bc,stone)
   for(let j=0;j<4;j++){
    const u=(j+.5)*H/4
    B(x+s*(.503-w*.5-.516*cos(u)),.957+.431*sin(u),.019,.231,.141,.182,0xc9cbc4,stone,0,-s*u)
   }
   for(let j=0;j<9;j++)B(x+s*(.27+(j-4)*1.78),.968,.283,1.435,.531,.084+.033*(j%3),j%3?0x70854a:0x809450,2)
  }
  // 狭长开口与路边方砖同宽，雨篷下不额外设台阶。
  for(let i=-3;i<=3;i++)B(i*.651,-.292,.013,.024,4.229,.024,0xa0aaa5)
  for(let j=0;j<7;j++)B(0,-2.254+.643*j,.012,4.569,.031,.023,0x949e96)
 })
 // 两条山墙与沿街后窗按校方方案，南侧收进的次门保留连通前坪。
 for(let u of duo)at(-15.568,-.219+u*13.541,u<0?PI:0,()=>{
  for(let j of [-1,0,1]){
   B(j*2.28,.071,.923,.39,.184,6.921,deep,curtain,.311)
   B(j*2.28,.167,4.577,.441,.11,.266,trim,6)
  }
 })
 at(-20.329,-.226,-H,()=>{
  for(let j=0;j<9;j++){
   const x=2.917*(j-4)
   for(let k=0;k<2;k++)B(x,.074,1.192+4.168*k,1.586,.159,2.341,cool,sash,.23+.114*((j+3*k)%5))
   B(x+1.019,.144,.467,.206,.326,7.929,trim,6)
  }
  B(0,.126,4.407,26.974,.296,.174,plate,6)
 })
 at(2.397,14.348,0,()=>{
  for(let j=0;j<8;j++){
   let x=(j-3.5)*3.157
   B(x,.062,4.891,2.822,.153,2.647,cool,curtain,.27+.089*(j%5))
   if(j!==2&&j!==3)B(x,.063,1.14,2.337,.171,2.535,cool,sash,.438)
   B(x+1.577,.151,.38,.155,.169,7.724,trim,6)
  }
  B(-3.17,.137,.132,5.134,.148,3.509,deep,curtain,.587)
  B(-3.17,.646,3.631,5.986,1.552,.257,wLight,cornice)
  B(-3.17,.646,3.889,6.02,1.591,.096,0x88959c,roof)
  B(0,.138,4.123,26.676,.241,.138,shade,6)
 })
 at(20.423,-3.431,H,()=>{
  for(let i of [-2,-1,0,1,2])B(3.423*i,.051,1.138,2.406,.12,2.555,cool,sash,.396+i*.103)
  B(0,.18,4.082,18.122,.407,.203,wLight,6)
 })
}
// 教工区南面横路，白檐下的方砖、车行道和两片横向的红绿小球场。
function wuStaffLane(){
 const saved=seed
 reserve(-3,255.6,52.203,11.83)
 reserve(-17,268.17,41.077,6.42)
 reserve(18.74,283.33,26.183,36.184)
 reserve(-3,211.293,45.14,4)
 reserve(25.21,233,12.7,43)
 rect(-3,255.437,4.854,10.527,'#d6d4cb')
 rect(-3,211.43,5.169,3.238,'#d6d4cb')
 rect(-17,268.574,5.023,6.563,'#c3c2b8')
 for(let i=0;i<=8;i++){
  rect(-19.462+i*.615,268.54,.072,6.551,'#acaba3')
  rect(-17,265.352+i*.69,4.921,.067,'#acaba3')
 }
 rect(-12,258.791,86.41,2.674,'#c1bfb4',0,.577)
 rect(-12,263,87.16,5.151,'#55595e',0,.621)
 for(let u of duo){
  for(let [x0,x1] of (u<0?[[-55.22,-6.393],[.32,31.725]]:[[-55.22,-20.128],[-13.876,31.725]])){
   const x=(x0+x1)*.5
   rect(x,263+u*2.339,x1-x0,.149,'#edefe7')
   B(x,263+u*2.644,0,x1-x0,.246,.138,0xbfbeb7,stone)
  }
 }
 track([[-53.39,263],[31.112,263]],.116,'#e5cf78',[2.394,4.165],true)
 track([[27.61,260.66],[30.847,260.66],[31.96,260.13],[32.485,259.036],[32.485,256.484]],.144,'#eeefe9')
 for(let x of [-22.299,-14.916,-9.332,5.338,12.428,17.378]){
  wuBracedTree(x,254.113,x<0?6.32:7.05,.238)
  rect(x,254.113,1.755,1.732,'#77654a',0,.342)
 }
 rect(17.942,281.146,28.314,30.742,'#c7c7bd',0,.42)
 playArea(17.969,281.147,H,29.18,25.59,()=>{
  for(let u of duo)outdoorCourt(u*7.071,0,13.751,24.776,'wuBasket')
  pitchBorder(28.5,25.15,3.443,3.68)
 })
 rect(31.778,281.148,2.786,4.265,'#d6d0bd')
 rect(18.022,297.37,3.847,4.187,'#d6d0bd')
 for(let x of [8.263,27.724]){
  B(x,296.311,0,3.186,.166,.379,0xaeaead,stone)
  B(x,296.343,.376,3.281,.62,.137,0xd2cdbf,stone)
 }
 seed=saved
}


// 未来校区东门白色山石与校名地标：曲线压顶草坪岛、斜肩花岗岩校名石、矮灌木、双扁松与左右低灯
function wuEastStone(){
 const box=(x0,x1,z0,z1,y0,y1,c,k=stone,v=0,a=0)=>B((x0+x1)*.5,(z0+z1)*.5,y0,x1-x0,z1-z0,y1-y0,c,k,v,a)

 // 校方 222 秒俯视图中，分流岛在校名石前后各有一块草坪，前端圆，后端稍长。
 cover(0,0,13.6,8.79,0,.42)
 cover(0,-.1,12.0,2.2,0,.72)
 const rx=6.876,rz=5.678
 function point(a,offset=0){
  const q=t=>Math.sign(t)*abs(t)**.817
  return [(rx+offset)*q(cos(a)),(rz+offset)*q(sin(a))-.218]
 }
 for(let i=0;i<46;i++){
  const t=((i+.5)/23-1),w=rx*(1-abs(t)**(2/.817))**(.817*.5)
  B(0,t*rz-.218,.023,w*2+.062,rz/23+.002,.209,i%7?0x82a454:0x85a455,wall)
 }
 for(let j=0;j<36;j++){
  const a=j*TAU/36,b=(j+1)*TAU/36
  const [x,z]=point(a),[u,v]=point(b),d=hypot(u-x,z-v),ang=atan2(z-v,u-x)
  B((x+u)*.5,(z+v)*.5,.008,d+.074,.264,.197,0xcac7be,stone,0,ang)
  B((x+u)*.5,(z+v)*.5,.2,d+.036,.281,.066,j%3===1?0xe6e7df:0xefeee6,6,0,ang)
  const [p,q]=point(a,.334),[r,s]=point(b,.334)
  B((p+r)*.5,(q+s)*.5,.009,hypot(p-r,q-s)+.041,.097,.027,0xece9d9,6,0,ang)
 }
 box(-5.58,5.58,-2.18,1.76,.227,.26,0x678a3d,wall)
 box(-5.05,5.05,-1.84,1.38,.26,.30,0x5f8137,wall)
 box(-4.35,4.35,-1.48,1.00,.30,.33,0x587833,wall)
 // 2. 不规则斜肩花岗岩校名石（宽约12.42、高3.24，低饱和淡米灰亮面 + 银灰纹理）
 // 中央文字区前立面统一平齐于 z=0.78，四周逐层退台形成真实块体与起伏轮廓
 const gLight=0xdedbd3,gBase=0xd5d2ca,gMid=0xcac9c2,gVein1=0xb8bbba,gVein2=0xa6aaa9,gShade=0x979b9d
 const courses=[
  // [y0, y1, [[x0, x1, zFront, zBack, col], ...]]
  [.24,.52,[[-6.18,-4.40,.56,-.66,gMid],[-4.40,.40,.78,-.76,gBase],[.40,4.50,.78,-.76,gMid],[4.50,6.16,.58,-.64,gVein1]]],
  [.52,.78,[[-6.08,-4.25,.62,-.70,gVein1],[-4.25,-1.60,.78,-.76,gBase],[-1.60,2.40,.78,-.76,gLight],[2.40,4.60,.78,-.76,gBase],[4.60,6.10,.60,-.64,gMid]]],
  [.78,1.04,[[-5.88,-4.15,.64,-.70,gBase],[-4.15,-2.10,.78,-.76,gVein1],[-2.10,1.85,.78,-.76,gLight],[1.85,4.45,.78,-.76,gMid],[4.45,5.94,.62,-.64,gVein2]]],
  [1.04,1.30,[[-5.72,-3.95,.66,-.70,gMid],[-3.95,1.95,.78,-.76,gLight],[1.95,4.35,.78,-.76,gBase],[4.35,5.74,.64,-.62,gVein1]]],
  [1.30,1.56,[[-5.52,-3.85,.66,-.68,gVein2],[-3.85,-2.50,.78,-.76,gMid],[-2.50,4.25,.78,-.76,gLight],[4.25,5.60,.64,-.60,gBase]]],
  [1.56,1.82,[[-5.34,-3.75,.66,-.66,gBase],[-3.75,1.85,.78,-.76,gBase],[1.85,4.20,.78,-.76,gLight],[4.20,5.36,.62,-.58,gVein1]]],
  [1.82,2.08,[[-5.06,-3.60,.64,-.66,gVein1],[-3.60,1.95,.78,-.76,gLight],[1.95,3.70,.78,-.76,gVein1],[3.70,5.12,.62,-.56,gMid]]],
  [2.08,2.34,[[-4.84,-3.40,.64,-.64,gMid],[-3.40,1.85,.78,-.76,gBase],[1.85,3.40,.78,-.76,gBase],[3.40,4.88,.62,-.54,gVein2]]],
  [2.34,2.58,[[-4.50,-3.00,.62,-.60,gVein2],[-3.00,1.80,.78,-.66,gLight],[1.80,3.25,.72,-.66,gLight],[3.25,4.62,.58,-.50,gBase]]],
  [2.58,2.78,[[-4.14,-2.50,.56,-.54,gBase],[-2.50,1.20,.66,-.66,gMid],[1.20,3.20,.62,-.62,gVein1],[3.20,4.30,.52,-.46,gMid]]]
 ]
 for(let [y0,y1,segs] of courses){
  for(let [x0,x1,zf,zb,col] of segs)box(x0,x1,zb,zf,y0,y1,col,34)
 }

 // 上部多峰自然山脊轮廓（左肩、偏左主峰3.48、浅鞍部、右次峰3.22、右缓肩）
 const ridge=[
  [-3.92,-2.52,-.48,.48,2.78,2.94,gLight,stone],
  [-3.58,-2.92,-.38,.34,2.94,3.03,gMid,cornice],
  [-2.52,1.05,-.54,.56,2.78,3.04,gBase,stone],
  [-2.08,.72,-.46,.46,3.04,3.22,gLight,stone],
  [-1.34,.34,-.38,.34,3.22,3.36,gVein1,stone],
  [-.74,.06,-.30,.22,3.36,3.48,gLight,cornice],
  [1.05,1.78,-.44,.46,2.78,2.92,gVein1,stone],
  [1.78,3.94,-.48,.50,2.78,2.98,gBase,stone],
  [2.08,3.44,-.40,.38,2.98,3.12,gLight,stone],
  [2.38,3.02,-.32,.26,3.12,3.22,gMid,cornice],
  [3.94,4.26,-.36,.38,2.78,2.86,gMid,stone]
 ]
 for(let [x0,x1,z0,z1,y0,y1,col,k] of ridge)box(x0,x1,z0,z1,y0,y1,col,34)

 // 石体背面浑厚块体（沿高度分段紧贴主层背缘，无重叠且侧面饱满）
 const backMass=[
  [-5.25,5.25,-.96,-.64,.24,.94,gShade],
  [-4.75,-.20,-1.06,-.74,.94,1.68,gVein2],
  [-.20,4.80,-1.02,-.74,.94,1.68,gVein1],
  [-4.15,-.30,-.98,-.72,1.68,2.24,gMid],
  [-.30,4.10,-.94,-.70,1.68,2.24,gVein2],
  [-3.15,2.75,-.88,-.64,2.24,2.78,gMid],
  [-1.75,.55,-.74,-.52,2.78,3.14,gBase]
 ]
 for(let [x0,x1,z0,z1,y0,y1,col] of backMass)box(x0,x1,z0,z1,y0,y1,col,stone)

 // 两侧斜肩起伏棱面、银灰斜脉浮雕、顶部细小岩脊与底部石脚（均避开文字平面）
 const crags=[
  // 左斜肩起伏与银灰岩脉
  [-6.22,-5.82,-.32,.46,.24,.66,gBase],
  [-5.96,-5.32,.42,.70,.72,1.18,gVein2],
  [-5.62,-4.78,.46,.72,1.22,1.62,gLight],
  [-5.26,-4.32,.44,.70,1.68,2.04,gVein2],
  [-4.90,-3.96,.42,.68,2.10,2.42,gLight],
  [-4.36,-3.62,.40,.66,2.42,2.74,gVein1],
  // 右斜肩起伏与银灰岩脉
  [5.84,6.20,-.30,.48,.24,.68,gMid],
  [5.30,5.96,.42,.70,.68,1.14,gVein2],
  [4.82,5.64,.44,.72,1.18,1.58,gLight],
  [4.40,5.28,.44,.70,1.62,2.02,gVein2],
  [4.12,4.92,.42,.68,2.04,2.38,gBase],
  [3.76,4.48,.40,.66,2.40,2.72,gVein1],
  // 顶部眉脊细小起伏石棱
  [-3.82,-3.12,.34,.56,2.68,2.90,gVein2],
  [-2.35,-1.45,.46,.66,2.78,2.98,gLight],
  [-1.05,.25,.36,.54,3.04,3.26,gVein2],
  [.88,1.72,.38,.56,2.68,2.88,gBase],
  [2.15,3.25,.38,.56,2.78,3.02,gVein2],
  [3.42,4.08,.36,.54,2.66,2.86,gLight],
  // 底部踏脚石棱（嵌入石基并隐于前排矮灌木间，低于英文底缘）
  [-4.95,-3.65,.54,.90,.24,.66,gMid],
  [-2.65,-1.15,.60,.88,.24,.62,gVein1],
  [-.55,1.05,.60,.90,.24,.64,gBase],
  [1.85,3.35,.60,.88,.24,.60,gMid],
  [4.15,5.35,.54,.90,.24,.68,gVein1]
 ]
 for(let [x0,x1,z0,z1,y0,y1,col] of crags)box(x0,x1,z0,z1,y0,y1,col,stone)

 // 3. 校名文字：均位于 z=0.812（紧贴 z=0.78 大平面，不悬空、不遮挡、无反字）
 const signRed=0xc22b23,enGrey=0x454a4f
 lettering(-.56,.812,1.94,'苏州大学',4.48,1.06,signRed,false,false,true)
 lettering(2.94,.812,1.48,'未来校区',2.08,.48,signRed,false,false,false)
 lettering(-.56,.812,1.18,'SOOCHOW UNIVERSITY',4.14,.225,enGrey,false,false,false)

 // 4. 矮灌木群：左侧深褐绿圆灌木、前缘低矮修剪绿篱（不挡校名）、右侧淡黄绿亮灌木及背侧绿丛
 const shrubs=[
  // 左侧标志性深褐绿大球灌木（位于“苏”字左外侧）
  [-4.58,1.26,.24,2.04,1.32,.56,0x454430],
  [-4.56,1.24,.72,1.72,1.10,.42,0x514d36],
  [-4.54,1.22,1.06,1.20,.84,.26,0x5d573d],
  [-4.50,1.20,1.26,.72,.54,.15,0x4c4a34],
  // 左侧小丛纤细灌木（位于深球与校名之间）
  [-3.26,1.08,.24,.88,.68,.46,0x5c6d36],
  [-3.24,1.04,.66,.58,.48,.34,0x6a793d],
  [-3.22,1.02,.96,.38,.34,.24,0x788444],
  // 右侧标志性淡黄绿亮色灌木（位于“未来校区”右下方，不遮挡文字）
  [4.66,1.20,.24,1.66,1.18,.52,0x9aa547],
  [4.68,1.18,.70,1.34,.96,.36,0xb2bc58],
  [4.70,1.16,1.00,.92,.68,.24,0xc4cd6a],
  [4.72,1.14,1.18,.54,.42,.14,0xd1d77c],
  // 前缘连续低矮灌木带（顶高 <= 0.86，远低于英文底缘 1.07）
  [-5.78,1.22,.24,1.10,.92,.54,0x546830],
  [-5.25,1.52,.24,1.04,.82,.44,0x647838],
  [-3.90,1.62,.24,1.22,.74,.46,0x5a6e33],
  [-2.82,1.44,.24,1.12,.76,.50,0x6a7d3b],
  [-1.92,1.34,.24,1.08,.82,.48,0x53682f],
  [-1.12,1.40,.24,1.06,.78,.54,0x667a38],
  [-.36,1.32,.24,1.02,.84,.58,0x748640],
  [.44,1.38,.24,1.08,.78,.48,0x586d32],
  [1.26,1.34,.24,1.12,.80,.56,0x6c7f3c],
  [2.12,1.40,.24,1.14,.76,.48,0x596e33],
  [2.96,1.36,.24,1.06,.78,.50,0x687b3a],
  [3.74,1.42,.24,1.02,.76,.46,0x5f7435],
  [5.48,1.34,.24,1.08,.86,.52,0x566c31],
  [5.96,.98,.24,.88,.94,.56,0x637738],
  // 前缘局部起伏绿冠小簇
  [-2.62,1.42,.64,.62,.48,.18,0x7d8d44],
  [-.34,1.30,.70,.58,.46,.16,0x829147],
  [1.28,1.32,.68,.60,.46,.18,0x7a8a43],
  [2.98,1.34,.64,.56,.44,.16,0x778841],
  [-5.62,1.16,.68,.64,.52,.18,0x6d7f3d],
  [5.52,1.28,.66,.62,.50,.18,0x6f813f],
  // 两侧与石后环绕灌木（呼应俯拍丰茂绿篱，严守圆弧路缘内侧）
  [-5.92,.20,.24,.94,1.42,.68,0x4c622e],
  [-5.58,-.92,.24,1.16,1.28,.82,0x566e33],
  [-4.62,-1.66,.24,1.60,1.26,.92,0x485f2c],
  [-3.15,-2.08,.24,1.72,1.24,.98,0x587135],
  [-1.55,-2.22,.24,1.68,1.18,.88,0x4c632e],
  [.15,-2.26,.24,1.76,1.14,.94,0x597236],
  [1.75,-2.18,.24,1.68,1.20,.90,0x4d652f],
  [3.35,-2.06,.24,1.66,1.26,.96,0x5b7437],
  [4.76,-1.60,.24,1.54,1.26,.88,0x4b622e],
  [5.58,-.86,.24,1.16,1.28,.78,0x587034],
  [5.92,.18,.24,.92,1.38,.66,0x506730],
  [-2.45,-1.55,.98,1.25,.88,.36,0x68803c]
 ]
 for(let [x,z,y,w,d,h,col] of shrubs)B(x,z,y,w,d,h,col,leaf)

 // 校名石后主松高，左右较低。枝条向外分叉，针叶沿斜枝分层平铺。
 const trunk=0x5d4838,branch=0x624d3b
 function cloud(x,z,y,w,d,t){
  const deep=0x34502e,olive=0x51722d,lime=0x678333
  B(x,z,y,w,d,.276,deep,pine)
  for(let j=0;j<4;j++){
   const u=(j-1.5)*w*.236,v=z+sin(2.1*j+t)*.154
   const q=(t+2*j)%5
   B(x+u,v,y+.207,w*.33,d*.841,.166+q*.053,q%2?olive:0x44642c,pine)
   B(x+u+.068,v-.112,y+.348+q*.048,w*(.201+q*.009),d*.651,.121+q*.013,q===1?lime:olive,pine)
  }
 }
 function treePads(x,z,s,lean,count,t){
  const px=x+s*.28*lean,pz=z-.127*s
  overheadBar(x,z,.115,px,pz,2.682*s,.323*s,trunk)
  overheadBar(px,pz,2.61*s,px-.413*lean,pz+.085,4.19*s,.243*s,trunk)
  overheadBar(px-.413*lean,pz+.085,4.123*s,px+.049,pz-.205,5.709*s,.193*s,branch)
  for(let j=0;j<count;j++){
   let side=(j%2?-1:1)*lean,a=j/(count-1),dist=s*(2.091-1.934*a)
   let y=(2.711+a*2.98)*s,dx=px+(dist-.011)*side,dz=pz+sin(j*1.677+t)*.443*s
   const from=a<.248?px:px-.274*lean
   overheadBar(from,pz,y-.707*s,dx,dz,y+.08,.144*s,branch)
   if(j%3===0)overheadBar(from,pz,y-.557*s,dx-.414*side,dz-.511,y+.096,.091*s,trunk)
   cloud(dx,dz,y,2.541*s-a*.943,1.393*s,t+j)
  }
 }
 treePads(-.183,-3.29,1,1,7,1)
 treePads(-3.717,-1.669,.701,-1,4,2)
 treePads(3.603,-1.987,.78,1,5,3)
 // 校名石正面矮篱的花丛止于英文名下方，灰色地灯仍清晰可见。
 for(let j=0;j<15;j++){
  const x=(j-7)*.712,z=1.956-.031*x*x
  B(x,z,.238,.806,.657,.408+(j%3)*.077,j%2?0x5a7b37:0x597139,2)
  if(j%4===1)continue
  for(let k of duo)B(x+.144*k,z+.146*k,.599+(j%3)*.061,.249,.216,.133,k===1?0xd46196:0xb74275,2)
 }
 for(let s of duo){
  const x=s*4.735
  B(x,1.268,.625,1.706,1.523,.648,s<0?0x553746:0x90a854,2)
  B(x,1.287,1.196,1.396,1.242,.394,s<0?0x674357:0xa3b558,2)
  B(x,1.244,1.53,1.023,1.004,.187,s<0?0x794d63:0xbbc36e,2)
 }
 // 6. 左右草坪低矮投光灯（面向山石微内倾，夜间柔和照亮校名石）
 for(let s of duo){
  at(s*3.75,2.28,s*.22,()=>{
   B(0,0,.22,.30,.26,.06,0x3a4046,cornice)
   B(0,0,.28,.14,.14,.18,0x32373d,wall)
   B(0,0,.44,.48,.28,.20,0x464d54,cornice)
   B(0,-.135,.47,.38,.05,.14,0xfff1c4,bulb,.92)
   B(0,-.04,.63,.34,.12,.03,0xffedb8,bulb,.72)
  })
 }
}

// 未来校区东门两侧值班岗亭、樱红色遮阳小篷、白色金属栏杆与白色路灯杆
function wuEastBooths(){
 const blueBody=0x1f8ec9,blueTrim=0x1674a8,frameDark=0x384550,aluTrim=0xcad3da
 const whiteClean=0xf5f7f5,whiteSoft=0xe6eaec,soffitCol=0xdbe1e5,plinthDark=0x46525c
 const glassMain=0x2d546b,glassTop=0x3c687e,glassInner=0x264658
 const cherryA=0x93203d,cherryB=0x881b36,cherryValance=0x811933,cherryEdge=0xf4f2ee
 const railBlue=0x2b8ec7,lightWarm=0xfff0c4,ledCool=0xe2f7ff

 // 白顶蓝底玻璃值班岗亭：中心 x=±17.647，主体 3.4×4.0×3.5，含白顶挑檐与穿透感窗格
 function buildBooth(s,bz){
  const dir=-s
  cover(s*17.647,bz,4.1,4.7,0,1.05)
  at(s*17.647,bz,0,()=>{
   // 底座与内腔下核
   B(0,0,0,3.32,3.92,.18,plinthDark,cornice)
   B(0,0,.18,2.84,3.44,.86,0x2a3640)
   // 门前低踏步（靠车道侧门洞外，保持在 |x|>=15.02）
   B(dir*1.83,-s*1.18,0,.28,1.06,.14,0xb8bec2,stone)

   // 四角立柱（分段排布，避免与窗台线重叠）
   for(let cx of duo)for(let cz of duo){
    B(cx*1.57,cz*1.87,.18,.26,.26,.86,frameDark,cornice)
    B(cx*1.57,cz*1.87,1.04,.30,.30,.08,whiteSoft,cornice)
    B(cx*1.57,cz*1.87,1.12,.26,.26,1.50,frameDark,cornice)
   }

   // 下段天蓝色围护板与腰线（前后 + 外侧 + 靠车道窗下）
   for(let cz of duo){
    B(0,cz*1.90,.18,2.88,.12,.86,blueBody,cornice)
    B(0,cz*1.975,.56,2.86,.03,.08,blueTrim)
    B(0,cz*1.90,1.04,2.84,.24,.08,whiteSoft,cornice)
   }
   // 正面蓝裙小铭牌点缀
   B(0,1.98,.68,.88,.025,.24,whiteClean,cornice)
   B(-.24,2.00,.73,.16,.015,.14,cherryA)
   B(.14,2.00,.75,.42,.015,.08,blueTrim)

   // 外侧蓝板与窗台
   B(s*1.60,0,.18,.12,3.48,.86,blueBody,cornice)
   B(s*1.675,0,.56,.03,3.46,.08,blueTrim)
   B(s*1.60,0,1.04,.24,3.44,.08,whiteSoft,cornice)

   // 靠车道侧窗下蓝板（避开门洞）与服务台窗台
   B(dir*1.60,s*.55,.18,.12,2.38,.86,blueBody,cornice)
   B(dir*1.675,s*.55,.56,.03,2.36,.08,blueTrim)
   B(dir*1.60,s*1.13,1.04,.24,1.18,.08,whiteSoft,cornice)
   B(dir*1.63,0,1.04,.30,1.08,.08,whiteClean,cornice)

   // 前后两面玻璃窗与中挺（上亮窗 + 主玻璃，夜灯微亮）
   for(let cz of duo){
    B(0,cz*1.84,1.12,.09,.14,1.50,frameDark)
    for(let cx of duo){
     B(cx*.7425,cz*1.82,1.12,1.395,.09,1.16,glassMain,curtain,cz>0?.84:.76)
     B(cx*.7425,cz*1.84,2.28,1.395,.13,.08,aluTrim)
     B(cx*.7425,cz*1.82,2.36,1.395,.09,.26,glassTop,sash,.66)
    }
   }

   // 外侧三开间玻璃与竖挺
   for(let mz of [-.59,.59])B(s*1.54,mz,1.12,.14,.10,1.50,frameDark)
   for(let [bz3,bd3] of [[-1.19,1.10],[0,1.08],[1.19,1.10]]){
    B(s*1.52,bz3,1.12,.09,bd3,1.16,glassMain,curtain,.74)
    B(s*1.54,bz3,2.28,.13,bd3,.08,aluTrim)
    B(s*1.52,bz3,2.36,.09,bd3,.26,glassTop,sash,.64)
   }

   // 靠车道侧三开间：边窗 + 退凹值班服务窗 + 铝框玻璃门
   for(let mz of [-.59,.59])B(dir*1.54,mz,1.12,.14,.10,1.50,frameDark)
   // 靠内侧固定窗
   B(dir*1.52,s*1.19,1.12,.09,1.10,1.16,glassMain,curtain,.86)
   B(dir*1.54,s*1.19,2.28,.13,1.10,.08,aluTrim)
   B(dir*1.52,s*1.19,2.36,.09,1.10,.26,glassTop,sash,.68)

   // 中间半开推拉服务窗（退凹内腔露出值班台与暖色室灯）
   B(dir*1.50,s*.27,1.12,.06,.54,1.16,glassMain,pane,.74)
   B(dir*1.02,0,1.12,.08,1.08,1.16,glassInner,curtain,.86)
   for(let cz of duo)B(dir*1.26,cz*.52,1.12,.40,.04,1.16,0x485662)
   B(dir*1.24,0,1.12,.36,1.00,.07,0xd8ccb8,cornice)
   B(dir*1.26,0,2.22,.24,.64,.06,lightWarm,bulb,.90)
   B(dir*1.54,0,2.28,.13,1.08,.08,aluTrim)
   B(dir*1.52,0,2.36,.09,1.08,.26,glassTop,sash,.70)

   // 靠车道侧值班门（蓝下板 + 铝框玻璃门扇 + 竖把手）
   const doorZ=-s*1.18
   B(dir*1.54,doorZ+s*.49,.18,.12,.10,2.10,aluTrim)
   B(dir*1.54,-s*1.68,.18,.12,.12,2.10,aluTrim)
   B(dir*1.54,doorZ,.18,.08,.88,.80,blueBody,cornice)
   B(dir*1.54,doorZ,.98,.10,.88,.10,aluTrim)
   B(dir*1.52,doorZ,1.08,.06,.88,1.12,glassMain,curtain,.82)
   B(dir*1.54,doorZ,2.20,.10,.88,.08,aluTrim)
   B(dir*1.61,doorZ+s*.34,1.02,.04,.04,.40,0xeaf0f2)
   B(dir*1.54,-s*1.19,2.28,.13,1.10,.08,aluTrim)
   B(dir*1.52,-s*1.19,2.36,.09,1.10,.26,glassTop,sash,.66)

   // 窗上暗灰檐颈与细长夜光提示条
   B(0,0,2.62,3.36,3.96,.28,frameDark,cornice)
   B(0,2.005,2.67,2.10,.05,.18,0x202a32)
   B(0,2.035,2.72,1.86,.02,.08,ledCool,bulb,.72)
   B(dir*1.705,0,2.67,.05,2.40,.18,0x202a32)
   B(dir*1.735,0,2.72,.02,2.12,.08,ledCool,bulb,.72)

   // 白色挑檐吊顶、嵌入式暖筒灯与平顶女儿墙压顶（总高精确 3.50m）
   B(0,0,2.90,3.92,4.52,.12,soffitCol,cornice)
   for(let lz of [-1.20,1.20])B(dir*1.82,lz,2.86,.18,.18,.04,lightWarm,bulb,.88)
   for(let lx of [-1.05,1.05])B(lx,2.10,2.86,.18,.18,.04,lightWarm,bulb,.88)
   B(0,0,3.02,4.04,4.64,.36,whiteClean,cornice)
   // 挑檐下缘细蓝饰线
   for(let cz of duo)B(0,cz*2.33,3.08,4.08,.02,.05,blueBody)
   for(let cx of duo)B(cx*2.03,0,3.08,.02,4.64,.05,blueBody)
   // 屋顶积雪顶板与四周白色压顶（y=3.38..3.50）
   B(0,0,3.38,3.74,4.34,.07,0xe2e7ea,roof)
   for(let cz of duo)B(0,cz*2.245,3.38,4.04,.15,.12,whiteClean,roof)
   for(let cx of duo)B(cx*1.945,0,3.38,.15,4.34,.12,whiteClean,roof)
  })
 }

 // 樱红色双联尖顶遮阳小篷：位于岗亭靠车道内侧，白细腿、红篷头窄白边，顶高 3.20m
 function buildRedCanopies(s){
  const dir=-s,zSign=s,cx=s*14.568,czMid=zSign*2.58
  cover(cx,czMid,2.74,4.74,0,.72)
  // 两顶相邻樱红小篷间的白雨槽条
  B(cx,czMid,3.637,2.52,.04,.04,whiteSoft,cornice)

  for(let bayZ of [zSign*1.42,zSign*3.74]){
   at(cx,bayZ,0,()=>{
    // 4 根白色方钢立柱与铁质配重底座（严格缩进于围裙内侧，底部通透无穿插）
    for(let lx of duo)for(let lz of duo){
     B(lx*1.19,lz*1.04,0,.22,.22,.10,plinthDark,cornice)
     B(lx*1.19,lz*1.04,.10,.08,.08,3.547,whiteClean,cornice)
    }
    // 白色横撑和篷布一起抬高，兼顾第三人称穿行净空。
    at(0,0,0,()=>{
    for(let lz of duo)B(0,lz*1.04,1.98,2.30,.05,.07,whiteSoft)
    for(let lx of duo)B(lx*1.19,0,1.98,.05,2.00,.07,whiteSoft)

    // 四周中空红篷围裙 + 底缘与檐口窄白边（红篷头窄白边）
    for(let ez of duo){
     B(0,ez*1.125,2.06,2.60,.05,.05,cherryEdge,cornice)
     B(0,ez*1.125,2.11,2.60,.05,.26,cherryValance,cornice)
     B(0,ez*1.125,2.37,2.62,.05,.04,cherryEdge,cornice)
    }
    for(let ex of duo){
     B(ex*1.275,0,2.06,.05,2.20,.05,cherryEdge,cornice)
     B(ex*1.275,0,2.11,.05,2.20,.26,cherryValance,cornice)
     B(ex*1.275,0,2.37,.05,2.20,.04,cherryEdge,cornice)
    }
    // 靠车道围裙外侧细白字标条（呼应实拍白字饰带）
    B(dir*1.31,0,2.21,.02,1.06,.06,cherryEdge)

    // 篷内顶部细横杆与暖色值班夜灯
    B(0,0,2.34,2.30,.05,.05,whiteSoft)
    B(0,0,2.29,.44,.12,.05,lightWarm,bulb,.75)

    // 樱红方篷由白色绷带收边。
    const tiers=7,th=.104
    for(let i=0;i<tiers;i++){
     let t=1-i*.132
     B(0,0,2.41+i*th,2.62*t,2.30*t,th,i%2?cherryB:cherryA,roof)
    }
    B(0,0,3.138,.24,.22,.062,cherryEdge,roof)
    },1.267)
   })
  }
 }

 // 紧挨岗亭与红篷的短段白色金属栏杆（严格位于 |x|>=13.21，不挡车道）
 function railSegment(x0,z0,x1,z1,spans,skipStart){
  const alongZ=Math.abs(x1-x0)<.001
  const dx=(x1-x0)/spans,dz=(z1-z0)/spans
  const stepLen=alongZ?Math.abs(dz):Math.abs(dx)
  const clearL=stepLen-.084
  for(let i=skipStart?1:0;i<=spans;i++){
   let px=x0+dx*i,pz=z0+dz*i
   B(px,pz,0,.14,.14,.04,plinthDark)
   B(px,pz,.04,.084,.084,1.04,whiteClean,cornice)
   B(px,pz,1.08,.104,.104,.036,0xfafbfa,roof)
  }
  const nP=Math.max(2,Math.floor(clearL/.27))
  for(let i=0;i<spans;i++){
   let mx=x0+dx*(i+.5),mz=z0+dz*(i+.5)
   let rw=alongZ?.056:clearL,rd=alongZ?clearL:.056
   let bw=alongZ?.060:clearL,bd=alongZ?clearL:.060
   B(mx,mz,.14,rw,rd,.06,whiteSoft,cornice)
   B(mx,mz,.89,bw,bd,.04,railBlue)
   B(mx,mz,.94,rw,rd,.06,whiteClean,cornice)
   for(let j=1;j<=nP;j++){
    let frac=(j/(nP+1)-.5)*clearL
    B(mx+(alongZ?0:frac),mz+(alongZ?frac:0),.20,.034,.034,.69,0xeff2f0)
   }
  }
 }

 function buildRailing(s){
  const rx=s*13.28
  // 篷边护栏为行人留出一条连续通道。
  railSegment(rx,s*.42,rx,s*5.02,3,false)
  railSegment(rx,s*5.02,rx,s*6.542,1,true)
  // 岗亭旁短段栏杆（与红篷栏杆间留出 1.87m 人员通行口）
  railSegment(rx,-s*1.45,rx,-s*4.85,2,false)
 }

 // 白色路灯杆：每翼 1 根双臂白色主路灯杆（高 7.65m）+ 1 根辅助白色庭院灯杆（高 4.30m）
 function buildStreetLamps(s){
  const dir=-s,lxBase=s*20.45
  cover(lxBase,0,1.6,8.8,0,.35)

  // 主路灯杆（立于岗亭外侧，挑臂朝向车道）
  at(lxBase,s*1.45,0,()=>{
   B(0,0,0,.38,.38,.08,0x667078)
   B(0,0,.08,.26,.26,.52,whiteSoft,cornice)
   B(0,0,.60,.17,.17,2.50,whiteClean,cornice)
   B(0,0,3.10,.145,.145,2.50,whiteClean,cornice)
   B(0,0,5.60,.12,.12,1.95,whiteClean,cornice)
   B(0,0,7.55,.15,.15,.10,whiteSoft,roof)
   // 靠车道主挑臂与 LED 灯头
   B(dir*.34,0,6.95,.56,.09,.12,whiteClean,cornice)
   B(dir*.86,0,7.07,.56,.085,.11,whiteClean,cornice)
   B(dir*1.32,0,7.18,.44,.08,.10,whiteClean,cornice)
   B(dir*1.88,0,7.18,.68,.28,.11,whiteClean,roof)
   B(dir*1.90,0,7.13,.52,.19,.05,lightWarm,bulb,.92)
   // 外侧辅挑臂与小灯头（外沿至 |x|=21.75<=21.9）
   B(s*.30,0,6.35,.48,.08,.10,whiteClean,cornice)
   B(s*.66,0,6.45,.32,.075,.09,whiteClean,cornice)
   B(s*1.06,0,6.45,.48,.22,.09,whiteClean,roof)
   B(s*1.08,0,6.41,.34,.15,.04,lightWarm,bulb,.88)
  })

  // 辅助白色低杆路灯（立于岗亭另一端外侧）
  at(lxBase,-s*3.85,0,()=>{
   B(0,0,0,.28,.28,.07,0x667078)
   B(0,0,.07,.18,.18,.43,whiteSoft,cornice)
   B(0,0,.50,.11,.11,3.70,whiteClean,cornice)
   B(0,0,4.20,.14,.14,.08,whiteSoft,roof)
   B(dir*.28,0,4.12,.45,.07,.08,whiteClean,cornice)
   B(dir*.58,0,4.20,.44,.22,.10,whiteClean,roof)
   B(dir*.64,0,4.16,.24,.15,.04,lightWarm,bulb,.86)
  })
 }

 for(let s of duo){
  buildBooth(s,-s*2.45)
  buildRedCanopies(s)
  buildRailing(s)
  buildStreetLamps(s)
 }
}

// 西侧球场有独立围网。田径场边是开放的步道，中间的硬铺装直通跑道。
function wuCourtSides(){
 const old=seed, steel=0x314a48, white=0xe2e6df
 function sapling(x,z,h,t){
  const n=treeCount
  tree(x,z,h,t,{trunk:.79,crown:.785})
  if(n===treeCount)return
  B(x,z,1.83,.53,.53,.184,0x52554a)
  for(let k=0;k<3;k++){
   const a=k*2*PI/3+.22,dx=cos(a),dz=sin(a)
   overheadBar(x+dx, z+dz,.072,x+.174*dx,z+.174*dz,2.073,.095,0xad9573)
  }
 }
 function gate(x,z,s){
  // 对开门收靠两边，照相机和行人可沿公寓中轴通过。
  at(x,z,0,()=>{
   for(let e of duo){
    B(0,e*2.107,0,.178,.176,4.163,steel)
    B(0,e*2.107,4.136,.214,.21,.091,0x497363,6)
    at(0,e*2.089,-e*.988*s,()=>{
     const q=.912*s
     B(q,0,.18,1.768,.053,2.371,0x325854,35)
     for(let y of [.134,1.16,2.513])B(q,0,y,1.831,.109,.102,steel)
     for(let r of [.084,1.763])B(r*s,0,.153,.087,.114,2.431,steel)
     B(1.538*s,e*.067,1.013,.079,.104,.441,0x92a099)
    })
   }
   B(0,0,3.927,.149,4.312,.116,steel)
   B(0,0,3.269,.087,1.36,.431,0x315b62)
   B(0,0,3.331,.096,1.184,.05,0xcbd2c8)
   for(let e of duo)B(0,.428*e,3.678,.074,.082,.302,steel)
  })
 }
 function light(x,z,s){
  B(x,z,0,.411,.421,.262,0xa7aaa4,stone)
  B(x,z,.236,.151,.144,7.764,white)
  B(x,z,7.819,.151,1.711,.117,white)
  for(let e of duo){
   B(x,z+.686*e,7.557,.449,.519,.352,0x7d8784)
   B(x-s*.249,z+.686*e,7.551,.094,.432,.263,0xfff0c9,bulb,.52)
  }
 }
 for(let z of [205,273]){
  for(let s of duo){
   gate(198.739+s*8.269,z,s)
   for(let q of [-17.83,-6.28,6.28,17.83])light(198.739+s*8.531,z+q,s)
   // 北场篮架后方的深红挡网，两端都留出侧门。
   if(z===205)for(let e of duo){
    const x=198.739+e*4.865,v=z+s*25.062
    B(x,v,.464,5.408,.095,2.796,0x844344,35)
    for(let y of [.437,3.212])B(x,v,y,5.433,.106,.083,steel)
   }
  }
 }
 const pave='#d6d4ce'
 rect(188.128,239,3.911,119.332,pave,0,.192)
 rect(219.594,237,7.971,116.841,pave,0,.151)
 rect(221.692,237,4.775,115.948,'#a3bc67')
 for(let z of [205,273]){
  rect(187.422,z,5.976,3.83,pave)
  rect(207.934,z,1.51,3.769,pave)
 }
 rect(198.739,235.159,21.223,3.503,pave,0,.233)
 rect(198.739,245.594,21.223,3.633,pave,0,.233)
 rect(219.836,237,8.656,8.876,pave,0,.374)
 rect(280.386,237,3.951,9.398,pave,0,.373)
 for(let x of [221.198,281.186]){
  // 除开门口及四根高杆灯的基座。
  for(let [j,z] of [183.941,190.76,197.101,209.765,216.558,223.649,230.441,246.748,252.153,259.214,265.446,278.329,285.318].entries()){
   if(x>240&&(j===3||j===11))continue
   sapling(x,z,5.721+(j%3)*.537,.303+.044*(j%6))
  }
  reserve(x,237,4.884,117.717)
 }
 for(let x of [225.427,231.675,237.821,243.84,258.924,265.441,272.484,278.162]){
  if(x<266)sapling(x,181.594,5.873,.398)
  sapling(x,294.169,6.278,.514)
 }
 for(let z of [181.02,294.361])reserve(251.56,z,57.349,5.363)
 reserve(188.55,239,4.711,119.344)
 reserve(218,237,4.699,118.396)
 reserve(198.739,239,20.283,17.621)
 // 显示屏脚下的小花坛避开背后的检修空间。
 for(let x of [266.731,269.042,271.176,273.461,275.837,278.089]){
  const z=187.423+(x-271.18)*.611
  bush(x,z,1.379,0x689441)
  for(let q of duo)B(x+q*.418,z,.924,.532,.466,.34,q===1?0xdd7b91:0xbc4a68,6)
 }
 seed=old
}

// 南弯内场有浅色沙坑和成组的单、双杠。硬地线直接画在地表。
// 未来校区的西直道向两端伸出，东侧只有一处横穿道，不能与环道一起缩放。
// 球门附近只画出航拍能辨出的褪色框线。北弯的两个投掷圈在旗台和草地之间。
function wuTrackFinish(x,z,w,d){
 playArea(x,z,0,w+3.4,d+3.5,()=>{
  const white='#f5dfca',faint='#e1ad99',rubber='#bc453f'
  const r=26.798,k=26.145,lane=.826,inner=r-8*lane
  function edge(radius,c,thin=0){
   pen.beginPath()
   pen.roundRect(-radius,-k-radius,2*radius,2*(radius+k),radius)
   if(thin){pen.strokeStyle=c;pen.lineWidth=thin;pen.stroke()}
   else{pen.fillStyle=c;pen.fill()}
  }
  edge(r+.578,'#8eb362')
  edge(r+.183,rubber)
  edge(inner-.186,'#c9534c')
  // 天然草皮沿南北方向有浅色断续的条带，球门前磨损较多。
  const turf=20.091
  rect(0,0,turf*2,53.53,'#a0b353',0,.237)
  for(let i=0;i<10;i++){
   const x=(i-4.5)*4.009
   rect(x,0,4.013,53.286,i%2?'#acc05f':'#a1b655')
   for(let j=0;j<14;j++){
    const m=(19*i*i+31*j*j+53*i+29*j+31*i*j)%41
    if(m<9)continue
    const y=3.691*(j-6.5)
    rect(x+(m%3)*.247,y,2.211+.099*(m%5),1.483+.299*(m%8),m<22?'#71713515':'#cfca7316',.007*m,.44)
   }
  }
  for(let s of duo){
   for(let i=0;i<7;i++){
    const width=6.774-.658*i
    rect(.356*cos(i),s*(25.736-.356*i),width,1.19,i%2?'#bdad693d':'#ead59140',0,.531)
   }
   rect(0,18.695*s,22.347,.087,'#eeeccea0')
   rect(0,26.268*s,39.772,.063,'#fbefd789')
   for(let e of duo){
    rect(11.147*e,22.521*s,.071,7.692,'#eadbb85c')
    rect(19.792*e,s*13.283,.079,26.088,'#e2dfb968')
   }
  }
  // 西侧外道接一条长直道，在弯道的交点能看到两套分道线。
  const runZ=-36.134,finish=31.384
  rect(-23.54,.863,7.095,78.272,rubber,0,.173)
  for(let i=0;i<=8;i++){
   const rad=r-i*lane
   edge(rad,i===8?white:'#f4cec1',i===8?.132:.093)
   rect(-rad,-2.375,.112,69.721,white)
   rect(-rad,34.611,.069,6.083,faint)
   // 弯道上错开的短标记均与弧线垂直。
   if(i<8){
    const a=PI*.5+.165*(8-i)
    const u=(rad-.414)*cos(a),v=k+(rad-.414)*sin(a)
    rect(u,v,.763,.074,white,-a)
    rect(-u,-v,.731,.073,white,-a)
   }
  }
  rect(-23.507,runZ,6.648,.133,white)
  rect(-23.51,finish,6.684,.144,white)
  rect(-23.46,26.147,6.86,.129,white)
  rect(23.482,-16.811,6.658,.119,white)
  for(let j=0;j<8;j++){
   // 数字朝向直道中段。用分段短线保持远看可读。
   const x=-inner-lane*(j+.5),y=runZ+.743
   const map=['25','02346','02356','1235','01356','013456','025','0123456'][j]
   for(let q of map){
    const i=+q
    if(i%3===0)rect(x,y+.332*(i/3-1),.454,.083,white)
    else rect(x+(i%3===1?-1:1)*.19,y+(i<3?-1:1)*.166,.091,.374,white)
   }
   rect(x,finish-.867,.104,.478,white)
  }
  for(let s of duo){
   const tx=s*12.309,tz=-30.845
   fill(oval(tx,tz,1.047,1.047),'#e6dfd8')
   fill(oval(tx,tz,.897,.897),'#d3cabc')
   for(let e of duo)rect(tx+e*1.266,tz+1.886,.087,4.631,'#f4dbca',-.586*e)
   matchGoal(0,s*d*.253,s>0?PI:0,4.69,2.31)
   for(let j of duo){
    const xx=s*(w/2+.911),zz=j*d*.319
    at(xx,zz,atan2(-xx,-zz),wujiangFloodlight)
   }
  }
  // 北弯旗台三面接铺地。入口地面顺接石阶，不架设跨越跑道的护栏。
  rect(0,-52.943,1.914,2.023,'#d9d9cd')
  for(let e of duo){
   rect(e*4.804,-55.329,1.467,5.181,'#dfdfd2')
   rect(e*3.092,-53.798,4.822,1.291,'#dadad1')
  }
  wujiangFlagDais()
  at(18.571,-47.117,-.55,wuAthleticsScreen)
  // 西南和东北各有一根挑臂杆，杆基在红胶道之外，白臂横向悬挑。
  for(let e of duo)at(e*(r+1.021),e<0?26.153:-16.802,e>0?0:PI,()=>{
   B(0,0,.011,.437,.49,.176,0xa3a9a7,stone)
   B(0,0,.137,.159,.163,5.315,0xf1f1e9)
   B(-2.273,0,4.952,4.91,.156,.157,0xf8f7ee)
   overheadBar(0,0,5.422,-2.277,0,5.043,.078,0xe6e8e4)
   B(-4.384,0,4.761,.487,.249,.243,0x637983)
   B(-4.421,.131,4.806,.089,.049,.097,0xe5e8df)
  })
 })
}

function wuAthleticsScreen(){
 const metal=0x6c7577,trim=0xaeafb0,navy=0x173247
 // 竖向双支座、背部桁架和两侧灰色机箱按屏体尺寸缩放。
 for(let s of duo){
  B(3.658*s,0,.015,.976,.971,.268,0x9da2a6,stone)
  B(3.658*s,0,.264,.526,.561,2.339,0x546166)
  B(s*5.916,0,2.218,.321,.963,6.859,trim,6)
  B(s*5.921,-.522,3.088,.27,.121,5.278,metal,screenWall)
 }
 B(0,0,2.239,11.728,.764,6.782,0x424d56)
 for(let j=0;j<3;j++)B(0,-.415,2.411+3.128*j,11.683,.167,.117,metal)
 for(let j=0;j<=6;j++){
  const x=(j-3)*1.831
  B(x,-.469,2.446,.116,.169,6.385,metal)
  if(j<6)for(let row=0;row<2;row++)overheadBar(x,-.473,2.474+row*3.135,x+1.824,-.473,5.539+row*3.135,.089,metal)
 }
 // 苏大时景中的大屏在播放蓝调校园鸟瞰，此处只用色块画双塔、桥、河岸和草坪。
 B(0,.394,2.491,11.437,.109,6.318,navy)
 B(0,.465,5.772,11.234,.048,2.871,0x325671)
 B(0,.47,2.627,11.234,.053,3.198,0x264e56)
 for(let s of duo){
  const u=s*.968
  B(u,.514,5.534,1.412,.062,2.652,0x526f84)
  for(let j=0;j<5;j++)B(u,.559,5.788+j*.471,1.442,.057,.088,0x8a9eaf)
  B(s*3.852,.511,4.083,2.768,.054,1.68,0x688292)
  for(let j=0;j<3;j++)B(s*3.853,.55,4.389+j*.477,2.786,.064,.124,0x3e5666)
  B(s*1.037,.526,3.627,1.16,.061,1.513,0x5e8065)
 }
 B(0,.603,5.471,8.978,.061,.309,0x999b9c)
 for(let j=-4;j<=4;j++)B(j*.966,.619,5.048,.159,.077,.541,0x939da3)
 B(0,.603,3.379,11.147,.065,.203,0x8198aa)
 B(0,.503,2.717,11.169,.041,.632,0x406889)
 B(0,0,8.968,12.2,.923,.136,trim,6)
 for(let j=0;j<8;j++){
  let x=-5.652+1.562*j
  B(x,-1.184,.019,1.711,1.046,.439,j%2?0x47713d:0x608246,2)
  B(x,-1.246,.423,1.208,.673,.192,j%3?0xb95883:0xd47ea1,2)
 }
}

function wuSouthBend(){
 // 航拍南弯从西往东依次是三组双杠、折回单杠和一条细长沙坑。
 const iron=0x374b83,sand=0xe4cbb6
 rect(262.187,266.527,8.813,2.778,'#ad6154')
 rect(262.187,266.527,8.594,2.476,'#ecdfc0')
 for(let j=0;j<12;j++)rect(258.684+j*.631,266.597,.119,2.126,j%2?'#ebddba':'#e2d5b4',.064)
 for(let s of duo)B(262.187,266.527+s*1.268,.008,8.719,.107,.059,sand,stone)
 rect(244.749,266.527,22.614,1.761,'#af4139')
 for(let s of duo)rect(244.749,266.527+.898*s,22.776,.094,'#f0d2b3')
 for(let x of [233.443,240.876,248.313,255.998])rect(x,266.527,.123,1.864,'#efd6b5')
 for(let x of [241.31,245.521,249.753]){
  for(let s of duo){
   for(let e of duo){
    B(x+.405*s,271.257+e*.877,.014,.124,.119,1.287,iron)
    B(x+.405*s,271.257+e*.877,.069,.186,.178,.211,0x546c8e)
   }
   B(x+.405*s,271.257,1.276,.093,2.397,.089,0xe1d4bd)
  }
 }
 let prev
 for(let [j,[x,z]]of [[254.527,271.87],[256.719,271.87],[258.871,271.87],[258.871,269.698],[261.041,269.698],[263.162,269.698]].entries()){
  const y=j<2?2.391:j<4?2.217:2.019
  B(x,z,.027,.122,.125,y,iron)
  B(x,z,.014,.193,.188,.203,0x50638b)
  B(x,z,y-.102,.154,.152,.16,0x6179ab)
  if(prev)overheadBar(...prev,x,z,y-.071,.087,0xc5cad1)
  prev=[x,z,y-.071]
 }
}
// 学校航拍近景里，北弯的旗台为红褐色石座，白栏四角有小圆头，
// 三层石阶只占台前中间一段。长边两侧为实心基座。
function wujiangFlagDais(){
 const white=0xf3f6ef,stoneC=0x764841,edge=0xb17c6f,foot=0x523938
 const h=.71,depth=3.296
 at(0,-56.131,0,()=>{
  B(0,0,0,7.618,depth,.206,foot,stone)
  for(let j=0;j<2;j++)B(0,0,.206+j*.201,7.566,depth-.042,.197,stoneC,stone)
  B(0,0,.608,7.64,depth,.102,0xb59788,6)
  for(let j=0;j<3;j++){
   const y=.178*(j+1)
   B(0,2.744-.438*j,.006,1.773,.445,y-.014,stoneC,stone)
   B(0,2.753-.438*j,y-.025,1.819,.482,.04,edge,6)
  }
  function run(x,z,len,a,n){
   at(x,z,a,()=>{
    B(0,0,h+.257,len,.042,.864,white,52,1)
    for(let y of [h+.184,h+1.099,h+1.311])B(0,0,y,len,.082,.072,white)
    for(let i=0;i<=n;i++){
     const u=(i/n-.5)*len
     B(u,0,h,.094,.097,1.466,white)
     B(u,0,h+1.447,.156,.152,.109,white,6)
     B(u,0,h+1.549,.096,.093,.056,white,6)
    }
   })
  }
  run(0,-1.493,7.337,0,4)
  for(let s of duo){
   run(s*2.307,1.484,2.748,0,2)
   run(s*3.683,0,2.73,H,2)
   const x=.923*s
   B(x,2.852,.07,.097,.105,1.419,white,6)
   B(x,2.852,1.486,.127,.124,.116,white,6)
   for(let y of [.32,1.398])overheadBar(x,2.863,y,x,1.487,y+.64,.092,white)
   for(let j=0;j<4;j++)B(x,2.566-j*.246,.451+j*.107,.062,.062,1.068,white)
  }
  pole(0,-.164,h,16.892,.834)
 })
}

// 学校东门。航拍里的两条车道在红篷前后分别设减速带，
// 道闸画成抬杆状态，校名石旁单独一排窄护栏留出人行口。
// 门前两车道的白色机杆、分流桩及入口两侧的弧形花带。
// 校方正面照片里路杆向车道一侧有一长一短两个探头。
function wuEastDetails(){
 const pale=0xe8ebea,steel=0x7f9198
 function post(x,z,side,tall){
  const h=tall?4.993:4.37
  B(x,z,.03,.336,.359,.221,steel,6)
  B(x,z,.21,.149,.148,h-.127,pale)
  B(x,z,h-.485,.193,.202,.236,0xb9c4c8)
  for(let k of (tall?duo:[-1])){
   const v=z+k*.322,u=x+side*(k===1?.328:.087),y=h+(k===1?.038:-.212)
   overheadBar(x,z,h-.219,u,v,y,.092,pale)
   B(u,v,y,.271,.358,.192,0x4c555c,6)
   B(u,v,y+.167,.338,.463,.087,pale,6)
   B(u,v+.162*k,y-.038,.197,.123,.159,0x31404a)
   B(u,v+.235*k,y+.003,.112,.054,.106,0x15282f)
  }
 }
 for(let s of duo){
  post(s*7.312,-s*2.361,s,true)
  post(s*13.284,s*1.428,-s,false)
  // 保留可通行的闸口。三角锥停在靠护栏的一侧。
  for(let j=0;j<2;j++){
   const x=s*(11.642+j*.232),z=s*(5.585+j*1.254)
   B(x,z,.013,.437,.427,.061,0x34404a)
   for(let t=0;t<5;t++){
    const w=.327-t*.052
    B(x,z,.074+t*.132,w,w,.134,t===1||t===3?0xeee9e2:0x3e4143)
   }
  }
  for(let k of duo){
   B(s*10.104,s*3.01+k*3.754,.034,.119,.676,.048,0xe1e2d8)
  }
  // 门侧照片有白色地坪照明，细立柱与草坪中的斜牌一起标出人行段。
  for(let j=0;j<2;j++){
   const x=s*(16.521+2.181*j),z=8.646+.619*j
   B(x,z,.016,.282,.243,.061,steel,stone)
   B(x,z,.073,.112,.094,1.143,pale)
   B(x,z,1.189,.282,.254,.179,0x596265)
   B(x,z+.113,1.205,.211,.079,.124,0xffefcd,bulb,.577)
  }
  for(let j=0;j<12;j++){
   const t=(j+.5)*PI/24
   const x=s*(22.097+8.344*sin(t)),z=3.77+4.534*cos(t)
   const h=.589+(j%4)*.088
   B(x,z,.011,1.612,1.31,h,j%3===0?0x6e963f:0x58763d,2)
   if(j===2||j===9)continue
   B(x+.157*s,z+.167,h-.071,.822,.732,.212,j%2?0xd36397:0xbb4989,2)
   B(x-.297*s,z-.125,h-.05,.66,.711,.327,j%3?0xb6487f:0xd978a6,2)
  }
  // 树下的内圈沿岗亭向两侧退，不占白栏外步道。
  for(let j=0;j<8;j++){
   const x=s*(22.89+1.196*j),z=-7.331+.044*(j-3)**2
   B(x,z,.009,1.243,.954,.594+(j%3)*.117,0x557432,2)
   B(x+.115,z+.083,.562,.953,.797,.258,0x64893a,2)
  }
 }
}

function wuArrivalLanes(){
 const silver=0xe1e5e2,iron=0x505860,night=0x323e47,grey=0xadb6b3
 function divider(x,z,len){
  at(x,z,-H,()=>{
   B(0,0,.247,len,.057,.81,0xdce3df,52)
   for(let y of [.209,.977,1.11])B(0,0,y,len,.117,.083,silver)
   const n=max(1,round(len/2.196))
   for(let i=0;i<=n;i++){
    let q=len*(i/n-.5)
    B(q,0,.054,.122,.142,1.195,silver)
    B(q,0,.016,.238,.257,.178,iron,6)
    B(q,0,1.224,.147,.163,.077,grey,6)
   }
  })
 }
 for(let s of duo){
  const x=s*12.647,bz=s*1.127
  divider(s*7.289,-.183,7.673)
  divider(s*13.282,s*5.747,1.403)
  divider(s*13.279,-s*5.551,1.317)
  // 内外两端的白柱和道闸岛。端头小红白路桩靠着护栏，不占车道。
  for(let off of [7.536,12.674]){
   const side=off<10
   B(s*off,bz,.013,.726,1.906,.158,side?0x9fa5a2:0x9d9e94,stone)
   for(let t of duo)B(s*off,bz+t*.949,.031,.692,.122,.121,0xdbad42)
   B(s*off,bz,.166,.401,.422,1.294,night,6)
   B(s*off,bz,1.414,.426,.456,.12,grey,6)
   B(s*off,bz+.219,.903,.208,.103,.326,0x476070,curtain,.071)
   B(s*off,bz+.228,1.313,.242,.089,.048,0xa6d8ba,bulb,.327)
  }
  for(let v of [-1,1]){
   B(s*7.274,3.839*v,0,.223,.224,1.899,silver)
   B(s*7.274,3.839*v,1.787,.281,.27,.202,iron,6)
   B(s*7.274,3.839*v,1.979,.297,.296,.117,0xe8eee8,6)
   B(s*13.184,5.579*v,.015,.264,.258,.079,iron)
   B(s*13.184,5.579*v,.089,.117,.118,.729,0xeae5db)
   for(let y of [.271,.563])B(s*13.184,5.579*v,y,.123,.124,.146,0xbb4433)
  }
  // 斜杆与闸箱铰接，保留进出两车道之间的净空。
  B(x,bz,1.311,.543,.566,.351,silver,6)
  B(x,bz+.294,1.36,.219,.087,.209,night,6)
  for(let j=0;j<9;j++){
   let q=x-j*s*.109,r=q-s*.109,y=1.598+j*.478
   overheadBar(q,bz,y,r,bz,y+.478,.124,j%3===1?0xc24c3f:0xe9eeec)
  }
  // 一侧三排黄黑短条位于岗亭前，另一侧设在岗亭内。
  for(let j=0;j<3;j++){
   const z=s*(2.697+j*.721)
   B(s*9.839,z,.01,4.189,.326,.057,0x333939)
   for(let k=-4;k<=4;k++)B(s*9.839+k*.453,z,.062,.209,.336,.037,0xe4a83f)
  }
  // 护栏外侧的可移动栏栅收在路肩。
  for(let t of duo){
   at(s*13.124,5.771*t,0,()=>{
    B(0,0,.223,1.131,.491,.738,0x818a8b,52)
    for(let j=-2;j<=2;j++){
     B(j*.227,0,.165,.069,.593,.96,grey)
     B(j*.227,0,.061,.132,.712,.142,iron)
    }
    for(let u of duo)B(0,.284*u,.97,1.113,.063,.088,silver)
   })
  }
 }
 // 入口照片右侧只露出蓝底导向牌，为免误判不补小字。
 at(6.113,4.445,-.161,()=>{
  for(let s of duo)B(s*.43,0,.054,.068,.091,1.726,iron)
  B(0,0,.683,1.211,.129,1.203,0x2c6b94,6)
  B(.049,.078,1.477,.691,.067,.072,0xf6f3e6)
  for(let s of duo)B(.073,.079,1.134+.156*s,.787,.073,.056,0xe7ecec)
 })
}
// 东侧临路在不同年份照片里有绿篱、浅色围挡。白色矮墙随体育馆、
// 运动场面向沿河路的长边展开，绿篱到横路两侧即断。未用施工围挡封街。
function wuEastRoadside(){
 const old=seed
 const wallC=0xdfdfd9,metal=0x4d6560
 function edge(x,z0,z1,solid){
  const l=z1-z0,h=solid?1.716:1.163,n=max(1,round(l/4.781))
  at(x,(z0+z1)*.5,-H,()=>{
   soft(0,0,l+.243,.496,0,.409)
   B(0,0,0,l,.332,.326,0x8b938f,stone)
   B(0,0,.326,l,.369,.078,0xadb3aa,6)
   if(solid){
    B(0,0,.403,l,.241,h-.402,wallC,stone)
    B(0,0,h-.023,l,.306,.119,0xa0aaa3,6)
   }else{
    B(0,0,.399,l,.073,h-.334,metal,52)
    B(0,0,.483,l,.109,.071,metal)
    B(0,0,h,l,.117,.085,metal)
   }
   for(let i=0;i<=n;i++){
    let u=l*(i/n-.5)
    B(u,0,.087,.237,.391,h+.054,solid?0xb8c1be:metal,6)
    B(u,0,h+.113,.304,.447,.094,solid?0x949c95:0x6c8077,6)
   }
  })
  if(!solid){
   hedge(x-.768,z0+.673,x-.768,z1-.673,1.133,1.174)
   reserve(x-.285,(z0+z1)*.5,2.081,l+.253)
  }else reserve(x,(z0+z1)*.5,.973,l+.304)
 }
 for(let [a,b] of [[-220.18,-173.448],[-164.567,-148.189],[-131.773,-114.642],[-102.363,-60.746],[-52.075,-19.584],[19.584,52.075],[60.846,110.739]])edge(278.706,a,b,false)
 // 沿河的浅色围墙在道路和树列的外侧，体育场向道路敞开。
 edge(307.119,123.627,171.038,true)
 edge(308.684,179.056,232.441,true)
 edge(309.548,241.544,296.298,true)
 for(let s of duo){
  // 绿篱在两边的门房前向内收，形成敞开的入口。
  hedge(278.613,s*19.981,277.457,s*18.599,1.093,1.027)
  hedge(268.748,s*21.039,260.618,s*21.427,1.196,1.138)
  for(let j of [0,1,2]){
   const q=278.665-j*.799
   B(q,s*16.566,.03,.289,.272,.091,0x58616b)
   B(q,s*16.566,.104,.136,.16,.727,0xc44738)
   B(q,s*16.566,.539,.147,.172,.154,0xebe7db)
  }
 }
 seed=old
}

// 照片中东吴门和双塔间的留白远比本部宽。未来校区这一座有素白檐口、窄柱脚和浅灰字。
// 未来校区新栽的行道树有斜撑和深色抱箍。撑杆沿树穴内侧落地，留出两边步道。
function wuBracedTree(x,z,h,t=.253,strong=false,crown=strong?.938:.813){
 const before=treeCount
 tree(x,z,h,t,{trunk:strong?.743:.643,crown})
 if(treeCount===before)return
 B(x,z,1.789,.542,.543,.206,0x4b695d,6)
 for(let i of duo)for(let j of duo){
  overheadBar(x+.873*i,z+.683*j,.046,x+.122*i,z+.149*j,1.87,.088,strong?0x95795d:0x718080)
 }
}

function wuArch(){
 const white=0xfffdf4,pale=0xf8f5eb,edge=0xeeeade,dark=0xd4d1c8
 const p=3.222,out=7.146,bar=1.431
 const inside=p-bar*.5,sideIn=p+bar*.5,sideOut=out-.597
 // 校方航拍正面量取三道券口。拱腹顺着圆弧铺开，肩部曲面向两侧卷下。
 // 只给墙身绘制连续的端面，拱腹和檐口另有实际厚度。
 function span(x,y,u,v,t,depth,c){
  for(let side of duo){
   const vertices=[[x,y],[u,v],[u,t],[x,t]].map(([i,j])=>{
    const [a,b]=dot(i,side*depth*.5)
    return [a,Y+j,b]
   })
   face(side>0?vertices:vertices.reverse(),[side*sin(A),0,side*cos(A)],c,34)
  }
 }
 function strip(x,y,u,v,d,h,c){
  B((x+u)*.5,0,(y+v-h)*.5,hypot(u-x,v-y)+.023,d,h,c,overheadSteel,atan2(v-y,u-x))
 }
 function opening(cx,w,y,h,d,n){
  const top=y+h+.03
  for(let i=0;i<n;i++){
   const a=i*PI/n,b=(i+1)*PI/n
   const x=cx-w*cos(a),u=cx-w*cos(b),v=y+h*sin(a),t=y+h*sin(b)
   span(x,v,u,t,top,d,white)
   strip(x,v+.027,u,t+.027,d-.017,.081,pale)
  }
 }
 opening(0,inside,4.519,2.464,1.665,32)
 B(0,0,7.012,inside*2+.057,1.665,2.383,white,34)
 for(let s of duo){
  const x=s*p
  B(x,0,.044,bar,1.86,9.353,white,34)
  B(x,0,.013,bar+.259,2.049,.808,pale,34)
  B(x,0,.803,bar+.133,1.973,.119,edge,34)
  // 主柱比侧墙深。柱头的两道挑檐之间夹有较窄的凹槽。
  for(let [y,w,d,h,c] of [[6.993,1.512,1.932,.098,edge],[7.081,1.636,2.076,.085,pale],
   [7.158,1.824,2.249,.11,white],[7.262,1.619,2.012,.127,edge],[7.381,1.762,2.143,.105,pale],
   [7.473,1.898,2.283,.119,white],[7.586,1.994,2.374,.136,white],
   [9.069,1.507,1.958,.109,edge],[9.159,1.678,2.098,.137,pale],[9.277,1.795,2.261,.091,white],
   [9.363,1.88,2.321,.188,white]])B(x,0,y,w,d,h,c,34)
  B(s*out,0,.036,1.194,1.534,6.388,white,34)
  B(s*out,0,.02,1.37,1.734,.809,pale,34)
  B(s*out,0,.827,1.268,1.672,.088,edge,34)
  B(s*out,0,6.247,1.307,1.621,.147,edge,34)
  B(s*out,0,6.387,1.431,1.757,.19,white,34)
  const m=(sideOut+sideIn)*.5
  opening(s*m,(sideOut-sideIn)*.5,3.613,1.283,1.333,22)
  B(s*m,0,4.924,sideOut-sideIn+.019,1.336,1.313,white,34)
  B(s*m,0,6.126,sideOut-sideIn+.091,1.466,.109,edge,34)
  B(s*m,0,6.233,sideOut-sideIn+.137,1.576,.194,pale,34)
  // 两道侧券上缘是向内上扬的弧线，下方实心，弧顶压一块浅色薄板。
  for(let i=0;i<9;i++){
   const a=i/9,b=(i+1)/9
   const x=s*(3.836+1.559*a),u=s*(3.836+1.559*b)
   const v=6.41+.817*(1-a)**1.621,y=6.41+.817*(1-b)**1.621
   if(s>0)span(u,y,x,v,6.397,1.397,pale)
   else span(x,v,u,y,6.397,1.397,pale)
   strip(x,v,u,y,1.529,.139,white)
  }
 }
 for(let [w,d,y,h,c] of [[7.879,1.967,9.247,.146,pale],[7.991,2.091,9.382,.143,edge],
  [8.132,2.199,9.52,.108,pale],[8.288,2.286,9.62,.109,white],[8.39,2.328,9.724,.129,white],
  [8.563,2.474,9.846,.178,white]])B(0,0,y,w,d,h,c,34)
 // 东向横额从右向左读，西向只有两道竖联。背面不重复横额。
 B(0,.866,7.847,4.624,.139,1.188,pale,34)
 B(0,.923,7.793,4.783,.109,.054,dark,34)
 B(0,.91,9.038,4.703,.12,.074,edge,34)
 lettering(0,.954,8.449,'學大吳東',3.632,.887,0x363237,false,false,true)
 at(0,0,PI,()=>{
  for(let s of duo)lettering(s*p,.953,3.969,s>0?'養天地正氣':'法古今完人',4.672,.961,0x2f302e,true,false,true)
 })
 soft(0,0,15.906,2.295)
}

function wuArchCourt(){
 // 柱前的浅色大板和拱下的深灰方砖颜色不同，四个柱脚两面都有地灯。
 rect(246.881,0,15.714,45.663,'#cfd0cd')
 rect(237.021,0,16.722,20.11,'#c3c4bf')
 rect(238.636,0,11.511,17.713,'#8e908f',0,.097)
 for(let j=0;j<=9;j++)rect(232.884+1.276*j,0,.048,17.728,'#787b7d')
 for(let j=0;j<=14;j++)rect(238.631,1.264*(j-7),11.526,.054,'#74797c')
 for(let j=0;j<=8;j++)rect(244.467+j*1.221,0,.064,45.621,'#bcbdba')
 for(let j=0;j<=20;j++)rect(249.489,(j-10)*2.213,10.331,.051,'#bdbebc')
 for(let s of duo){
  for(let x of [237.341,240.212])for(let v of [3.22,7.144]){
   const z=s*v
   B(x,z,.008,.438,.432,.052,0x747977,stone)
   B(x,z,.061,.354,.353,.044,0xc2c3bd)
   B(x,z,.099,.236,.236,.021,0xffefc5,bulb,.75)
  }
  // 步道口旁的斜面说明牌位于草地里，不占用三个拱洞。
  at(243.766,19.889*s,H,()=>{
   B(0,0,.016,1.047,.666,.111,0x758087,stone)
   B(0,-.105,.091,.975,.343,1.167,0x2d444d)
   B(0,.113,1.321,.874,1.212,.096,0x283f47,overheadSteel,-.882,-H)
   B(0,.17,1.374,.691,1.076,.053,0x84969a,overheadSteel,-.882,-H)
   B(0,.084,.487,.174,.084,.212,0xe0e0d6)
  })
 }
}

function wuLawnLight(x,z,s,tall){
 // 轴线草坪上的白色窄杆路灯。平台入口处灯头伸向步道。
 const h=tall?5.821:5.108,pale=0xe7e7e2
 B(x,z,.009,.404,.374,.119,0x8f9897,stone)
 B(x,z,.112,.198,.195,.523,0xa3afaf)
 B(x,z,.613,.119,.119,h-.587,pale)
 B(x,z,h-.182,.197,.191,.228,pale)
 overheadBar(x,z,h-.097,x,z-s*.631,h+.119,.108,pale)
 B(x,z-s*.685,h+.062,.31,.625,.125,pale)
 B(x,z-s*.709,h-.016,.264,.449,.107,0xfff4d4,bulb,.759)
 let [u,v]=dot(x,z);lamps.push([u,Y+h,v])
}
// 校方 2023 年前广场照片中的迎新字牌。圆形校徽仅表现轮廓与中间的图案。
function wuArrivalSign(){
 const red=0xa8162f,white=0xfffdfa,ink=0x973947
 const a=[0xc82835,0xbb2739,0xb12e46,0xaa3048,0x9b3251,0x92345c,0x873661,0x763965,0x643a73,0x503e7a,0x364783,0x2c5792,0x205a93,0x20599d,0x215fa8,0x245ea2]
 cover(0,0,9.435,1.043,0,.31)
 for(let i=0;i<a.length;i++){
  const r=min(i,a.length-1-i)
  for(let j=0;j<(r<2?4:1);j++){
   let t=r+(i<a.length/2?j:3-j)*.25
   B((i-7.5)*.583+(r<2?j-1.5:0)*.14575,0,.007,r<2?.14575:.583,.813,r<2?.146+.588*sqrt(1-(1-(t+.116)*.5)**2):.734,a[i],6)
  }
 }
 // 红框、浅色内圈和中央的蓝灰盾形，避免渲染不可辨的小字。
 const disk=(r,z,d,c,n,x=-2.709)=>{
  let dy=2*r/n
  for(let i=0;i<n;i++){
   let y=(i+.5)*dy-r
   B(x,z,1.632+y-dy*.5,2*sqrt(r*r-y*y),d,dy+.002,c,6)
  }
 }
 disk(.998,.055,.578,red,15)
 disk(.881,.355,.043,white,15)
 disk(.805,.389,.048,ink,15)
 disk(.763,.416,.028,white,15)
 disk(.538,.436,.043,ink,13)
 disk(.492,.463,.037,white,13)
 for(let i=0;i<18;i++){
  let t=PI*i/9
  B(-2.709+.644*sin(t),.462,1.587+.644*cos(t),.076,.043,.094,red,6)
 }
 for(let i=0;i<4;i++)B(-2.709,.492,1.229+i*.142,.186+i*.146,.046,.154,0x6f8990,6)
 for(let x of [-.209,.209])B(-2.709+x,.529,1.61,.057,.063,.217,white,6)
 B(-2.709,.522,1.515,.554,.043,.067,white,6)
 B(-2.709,.507,1.797,.445,.038,.089,ink,6)
 for(let i=0;i<5;i++)B(1.115+.898*(i-2),-.02,.733,.072,.073,1.416,0xb5b5aa,6)
 raisedLine(1.115,.058,1.201,'圆梦新未来',4.644,.959,white,6,.141)
 raisedLine(1.115,.058,2.049,'逐梦苏州湾',4.644,.956,white,6,.142)
}


// 草坪外沿从整条绿篱改为六座小树池，入口前留出整段铺装。
// 位置取自施工方一期鸟瞰和学术交流中心正面，树池边和地缝按照片估绘。
function wuWingCourt(s){
 const x0=s>0?235:211.8
 rect(224.38,s*57.572,72.146,15.461,'#c8c7c0',0,.321)
 rect(x0,s*57.772,10.312,14.316,'#acb1ae')
 rect(x0,s*57.742,8.974,14.353,'#cbc9c3')
 for(let i of duo)rect(x0+i*3.813,s*57.691,.11,14.271,'#abada9')
 for(let i=0;i<8;i++)rect(223.78,(51.356+i*1.68)*s,70.848,.067,'#b8b8b5')
 for(let i=0;i<16;i++)rect(191.87+4.187*i,s*57.65,.068,14.938,'#b9b8b1')
 const beds=s>0?[194.8,205.672,216.572,226.927,243.541,254.097]:[193.3,203.567,220.684,231.372,242.516,253.414]
 for(let x of beds){
  const cx=x+vary(-.282,.282),cz=50.992*s+vary(-.179,.179)
  const h=10*vary(.79,1.13),t=pick([.32,.56,.66,.83])+ran()*.03
  tree(cx,cz,h,t,{trunk:.455,crown:.524,evergreen:false})
  rect(x,51.113*s,6.926,3.118,'#d4d1c5',0,.176)
  B(x,51.113*s,.011,6.774,2.891,.172,0xc3beb6,stone)
  B(x,51.113*s,.179,6.625,2.736,.188,0x66883a,64,.481)
  for(let dir of duo)for(let t of duo)overheadBar(cx+.982*dir,cz+.813*t,.287,cx+.148*dir,cz+.139*t,2.248,.083,0x725638)
  B(cx,cz,2.134,.523,.517,.186,0x414e4a)
  for(let k of duo)B(x+k*2.034,s*51.146,.296,2.319,2.477,.213,0x75974b,64,.678)
 }
 for(let i=0;i<3;i++)wuLawnLight(190+i*21,s*15,s,i===2)
 for(let i=0;i<5;i++){
  const u=s>0?[192.69,206.335,219.855,244.381,254.966][i]:[192.667,203.117,221.073,236.941,250.916][i]
  hedge(u-4.612,s*63.588,u+4.612,s*63.588,1.417,.571,0x4d7134)
 }
}


// 东吴门至双塔之间，一期首层平面上有两组树阵，靠西的一组是三对小树。
// 水院在中拱下贯通，石边下沿和水平面错开。两侧各留一条能走通的步道。
function wuEastPoolCourt(){
 const before=seed
 function sapling(x,z,h,k){
  tree(x,z,h,.391+.073*(k%5),{trunk:.437,crown:.631,evergreen:false})
  for(let s of duo)for(let t of duo){
   overheadBar(x+.784*s,z+.665*t,.075,x+.127*s,z+.111*t,1.823,.072,0x886c4c)
  }
  B(x,z,1.737,.378,.377,.174,0x47433b)
  B(x,z,.183,.317,.319,.515,0xd9d7c9)
 }
 rect(163.581,0,65.973,37.868,'#cbc9c1')
 rect(185.69,0,8.482,107.832,'#d6d1c9')
 rect(177.908,0,11.19,108.537,'#cbc7bb')
 rect(213.567,0,43.53,17.7,'#d8d5ce')
 rect(150.016,0,26.328,8.798,'#b2b2ac')
 for(let s of duo){
  rect(179.927,s*5.114,93.323,4.106,'#8c9395')
  rect(151.644,s*11.568,8.276,8.94,'#c4c5c2')
  rect(150.016,s*7.395,26.352,.131,'#949690')
  rect(142.218,s*9.029,19.393,.117,'#999996')
  for(let k=0;k<11;k++)rect(131.883+k*7.472,s*5.114,.083,4.191,'#757f84')
  for(let j=0;j<55;j++){
   const x=132.357+((13*j)%79)*.506,z=s*(7.989+((j*7)%17)*.323)
   if(abs(x-151.644)>3.926)rect(x,z,.343,1.244,j%4?'#b2b2ad':'#a4a4a3')
  }
  for(let j=0;j<7;j++)rect(187.311,(10.753+j*6.238)*s,5.011,.109,'#bab6b3')
  // 长草坪外沿和塔下的窄树池，并不封住中间的大门。
  rect(212.618,s*10.122,32.126,3.413,'#88ac50',0,.374)
  rect(212.618,s*11.438,32.126,.175,'#bdc291')

  for(let dir of duo){
   const u=151.644+dir*12.767
   rect(u,s*12.356,16.718,2.831,'#95b35a',0,.189)
   for(let j=0;j<3;j++){
    const x=u+(j-1)*5.124
    if(j===0&&dir>0&&s<0)continue
    sapling(x,12.263*s,5.539+(j%3)*.497,j+2)
   }
  }
 }
 rect(212.681,0,31.657,5.646,'#99b860')
 rect(149.96,0,14.519,5.131,'#9cae58')
 for(let s of duo){
  for(let j=0;j<3;j++)sapling(144.89+5.072*j,s*1.776,7.014+j*.452,3*j+1)
  for(let j=0;j<6;j++)sapling(198.472+4.741*j,s*2.141,5.713+(j%3)*.326,j+1)
 }
 function basin(x,z,w,d){
  waters.push([x,z,w,d,.068])
  const lip=0xaaa9a0
  B(x,z,.028,w+.235,d+.242,.142,0x3a4545,stone)
  B(x,z,.185,w,d,.037,0x345b64,lake)
  const across=w>d
  for(let i=0;i<(across?34:24);i++){
   const p=((i*17)%41)/41-.5,q=((i*23)%37)/37-.5
   B(x+p*(w-.946),z+q*(d-.881),.215,across?.096:.449,across?.436:.137,.027,i%3?0x46767c:0x54838a,lake)
  }
  for(let dir of duo){
   B(x,z+dir*(d*.5+.152),.051,w+.599,.301,.263,lip,stone)
   B(x+dir*(w*.5+.14),z,.049,.284,d-.008,.262,lip,stone)
   B(x,z+dir*(d*.5-.032),.123,w,.084,.135,0x494d4f)
  }
 }
 basin(177.39,0,32.517,4.822)
 for(let dir of duo)basin(184.132,dir*30.929,2.635,43.877)
 seed=before
}


// 东侧拱廊。红砖弧边沿着灰砖柱的内外侧连续转过去，中间留宽拱。
// 窄水池贴着柱脚，玻璃墙的黑色竖梃退入柱后。过廊在两端接南北楼。
function eastArcade(){
 const step=56.6/11,half=step*1.5,post=.852,full=half+12*step,h=8.428
 const gray=0x9f9e99,trim=0xd7d2c9,rust=0xb46441,frame=0x202c32
 B(0,0,.014,full*2+.632,9.877,.134,0xc1bfb7,26)
 B(0,0,h,full*2+.856,9.731,1.319,gray,fired)
 B(0,0,h+1.311,full*2+1.054,9.961,.138,0x696e72,cornice)
 B(0,0,h+1.44,full*2+1.138,10.088,.101,0xc4c9ca,cornice)
 B(0,0,h+1.534,full*2+.741,9.806,.162,0xa6abad,roof)
 B(0,0,h-.172,full*2+.675,6.943,.218,0x32343a)
 for(let s of duo){
  B(0,4.816*s,h+1.69,full*2+.719,.198,.273,0x737d84,cornice)
  B((full+.232)*s,0,h+1.689,.198,9.431,.257,0x727a7c,cornice)
  // 主拱下的深色板底和窄灯带。
  for(let i=0;i<12;i++)B((i+.51)*.612*s,0,h-.224,.103,6.857,.096,0x171f22)
  B(s*6.531,0,h-.254,.072,5.985,.044,0xffecbc,bulb,.867)
 }
 for(let j=-12;j<=12;j++)B(j*step,0,h+1.684,.067,9.415,.054,0x8a9295,roof)
 // 同一采样高度算内外弧，避免砖圈的收口阶梯横穿拱顶。
 function opening(x,span,r,main){
  const n=main?16:7,a=span/2,band=main?.451:.357
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,lo=a*sqrt(1-t*t),hi=a*sqrt(1-((t*r)/(r+band))**2)
   for(let s of duo){
    const y=h-r+r*i/n
    B(x+s*(a+lo)/2,0,y,a-lo+.025,1.483,r/n+.017,gray,fired)
    B(x+s*(hi+lo)/2,0,y-.017,hi-lo+.045,1.611,r/n+.036,rust,fired)
   }
  }
  B(x,0,h-r/n-.004,a*1.012,1.592,r/n+.012,rust,fired)
  for(let j=0;j<3;j++){
   const hi=a*sqrt(1-((r+band*j/3)/(r+band))**2)
   B(x,0,h+band*j/3,2*hi,1.625,band/3+.013,j===2?0xc77853:rust,fired)
  }
 }
 for(let side of duo)at(0,4.124*side,0,()=>{
  opening(0,2*half-post,1.132,true)
  for(let dir of duo)for(let j=0;j<=12;j++){
   const x=dir*(half+j*step)
   B(x,0,0,post,1.482,h,gray,fired)
   B(x,0,.051,post+.224,1.676,.298,0x575c5e,stone)
   B(x,0,.343,post+.105,1.585,1.121,rust,fired)
   B(x,0,1.451,post+.157,1.639,.122,trim,cornice)
   B(x,0,7.069,post+.17,1.647,.167,trim,cornice)
   B(x,0,7.222,post+.092,1.596,.121,0xb6aea2,fired)
   if(j<12)opening(x+dir*step*.5,step-post,1.157,false)
  }
 })
 for(let dir of duo){
  const finish=half+9*step
  // 两间尽头的玻璃折回柱后，面向水院的是黑色门框和两道窄拉手。
  for(let edge of [half+.311,finish-.304]){
   const x=dir*edge
   B(x,0,.142,.183,5.438,h-.289,0x294958,curtain,.197)
   for(let j=-2;j<=2;j++)B(x,j*1.257,.145,.298,.101,h-.302,frame)
   B(x,0,3.298,.317,5.391,.139,frame)
   for(let j of duo)B(x-dir*.201,j*.179,1.068,.076,.065,1.167,0xa3afb1)
  }
  for(let j=0;j<9;j++){
   const x=dir*(half+(j+.5)*step)
   for(let s of duo){
    B(x,s*2.821,.221,step-.119,.197,.241,0x222d35)
    B(x,s*2.849,3.372,step-.116,.136,.069,0x364147)
    B(x,s*2.617,.145,step-.045,.158,h-.286,0x224555,curtain,.107+((j*4+12+s)%9)*.033)
    for(let t of duo)B(x+t*.913,s*2.664,.138,.107,.311,h-.264,frame)
    for(let y of [.236,3.196,6.511])B(x,s*2.685,y,step-.014,.254,.089,frame)
    B(x+dir*step*.5,s*2.659,.124,.192,.49,h-.239,frame)
    if(j===0)B(x-dir*step*.5,s*2.662,.156,.196,.47,h-.254,frame)
   }
   if(j%2===0)for(let s of duo)B(x,s*3.111,h-.264,1.143,.188,.109,0xffebbf,bulb,.787)
  }
  for(let j=9;j<12;j++){
   const x=dir*(half+(j+.5)*step)
   B(x,0,h-.261,.231,4.573,.107,0xffe3ae,bulb,.749)
  }
 }
}
// 二期的中庭为屋顶绿化环廊。按建设沙盘和效果图留出贯通中轴、空中连桥与圆厅。
// 苏报施工全景可辨连续方院和四角折返的楼板。校方手绘图把四组楼翼
// 都画在廊外一侧。内沿留绿化、东南角与西北角铺白色格架，细部分缝据沙盘推定。
// 卫星图：北面横翼从两端贯通，三个矩形体朝北略微挑出。
// 北段在主体施工期间拍摄，核的用途和窗带分格未明。中间一段下方留路。
function wuNorthRim(){
 const shell=0xe6e8e4,lip=0xd6dcda,edge=0xa4afb3,dark=0x374653,glaze=0x426274
 const z=-89.876,north=-104.112,south=-75.64,depth=south-north
 reserve(-102.218,z,143.149,32.485)
 // 端部保留转角的窄竖槽。西段下方是图书馆，东段下方是公教。
 for(let [left,right]of [[-173.527,-154.942],[-154.491,-111.781],[-111.363,-90.568],[-90.126,-48.442],[-47.987,-31.509]]){
  const x=(left+right)*.5,w=right-left
  B(x,z,19.014,w,depth,.549,lip,cornice)
  B(x,z,19.563,w,depth,.326,shell,cornice)
  B(x,z,19.889,w-.162,depth-.161,.107,0xbdc5c5,roof)
  B(x,north+.213,19.831,w,.419,.443,0xeff0e8,cornice)
  // 淡色接缝在卫星图里连成一道，内部格距据沙盘简化。
  const n=max(3,round(w/4.194))
  for(let i=0;i<n;i++)B(left+(i+.5)*w/n,z-.412,19.999,.111,depth-2.391,.104,0xd6dcd9,roof)
  for(let s of duo)B(x,z+s*5.154,19.998,w-.377,.138,.104,0xe1e3e1,roof)
 }
 for(let x of [-154.713,-111.564,-90.347,-48.225]){
  B(x,z,19.126,.472,depth-.077,.397,dark,roof)
  B(x-.203,z,19.708,.085,depth-.234,.311,edge,cornice)
 }
 // 两个端头不是独立楼，玻璃转角落在北排屋盖下，伸到两道侧廊上方。
 for(let [x,w,face]of [[-169.254,7.307,-1],[-34.727,5.641,1]]){
  const zz=-89.521,d=24.793,x0=x+face*w*.5
  B(x,zz,5.531,w,d,13.621,dark)
  B(x,zz,5.217,w+.31,d+.482,.427,lip,cornice)
  for(let j=0;j<3;j++){
   const y=5.771+j*4.419
   B(x0,zz,y,.344,d-.23,4.127,glaze,curtain,.209+j*.249)
   B(x,zz-d*.5,y,w-.128,.279,4.027,glaze,curtain,.613-j*.147)
   B(x0+face*.211,zz,y-.133,.489,d+.148,.336,edge,cornice)
   B(x,zz-d*.5-.11,y-.136,w+.536,.467,.339,lip,cornice)
  }
  for(let j=0;j<=7;j++)B(x0+face*.135,zz+(j/7-.5)*(d-.36),5.641,.437,.23,13.398,edge)
  for(let s of duo){
   B(x+face*(w*.5-1.266),zz+s*10.451,.034,.719,.883,5.229,lip,stone)
   B(x+face*(w*.5-1.266),zz+s*10.451,.024,.946,1.107,.377,dark,stone)
  }
 }

 // 横翼在路上方夹着一段比两侧略深的玻璃连廊，主路不断开。
 const cx=-100.154,w=27.019
 B(cx,-89.116,5.671,w,25.44,13.392,dark)
 B(cx,-89.117,5.327,w+.411,25.854,.403,lip,cornice)
 for(let i=0;i<3;i++)for(let s of duo){
  const y=5.713+i*4.438,zz=-89.119+12.776*s
  B(cx,zz,y+.195,w-.183,.383,4.089,glaze,curtain,.722-i*.168)
  B(cx,zz+s*.216,y-.125,w+.091,.365,.547,shell,cornice)
  B(cx,zz+s*.169,y+3.331,w-.138,.391,.131,edge,cornice)
 }
 for(let s of duo){
  const zz=-89.119+12.95*s
  for(let i=0;i<=10;i++)B(cx+(i-5)*2.639,zz,5.686,i%5?.163:.491,.378,13.316,i%5?edge:dark,cornice)
  for(let x of [-111.431,-88.98]){
   B(x,zz,.036,.973,.986,5.368,dark,stone)
   B(x,zz,.006,1.138,1.112,.56,edge,stone)
  }
  for(let i=-2;i<=2;i++){
   B(cx+s*4.279,-89.126+i*4.533,5.216,1.876,.339,.119,0xffeed3,bulb,.749)
  }
 }
 for(let [x,w,h]of [[-162.273,10.283,1.735],[-100.37,12.117,2.001],[-41.861,9.761,1.674]]){
  B(x,-103.879,18.564,w,6.214,1.534,shell,cornice)
  B(x,-103.783,20.097,w-.512,5.891,h,0xd5d9d6,stone)
  B(x,-103.735,20.097+h,w-.132,6.075,.23,shell,cornice)
  B(x,-103.723,20.326+h,w-.824,5.488,.084,0x96a3a6,roof)
  B(x,-106.781,20.375,w-1.67,.151,h-.551,0x536168,screenWall)
  B(x,-105.471,6.189,w-.577,2.934,12.429,0xd3dbdb,stone)
  B(x,-106.987,7.131,w*.613,.201,10.809,glaze,curtain,.437)
  B(x,-106.641,6.127,w+.078,.697,.651,shell,cornice)
  B(x,-105.324,5.864,w+.152,3.408,.277,edge,cornice)
  for(let s of duo){
   B(x+w*.374*s,-106.963,6.802,.334,.354,11.42,edge)
   B(x+w*.121*s,-107.129,7.11,.157,.179,10.848,0x91a2a7)
  }
  for(let y of [10.316,14.397])B(x,-107.088,y,w*.643,.284,.312,0xbec7c9)
 }
 // 北端三处凸核落在屋面线外侧，幕墙后方一直衔接到主梁。
 for(let [x,w]of [[-162.276,9.559],[-100.374,11.626],[-41.861,9.256]]){
  B(x,-102.907,6.212,w,2.294,12.124,glaze,curtain,.317)
  for(let y of [6.086,10.484,14.72])B(x,-103.528,y,w+.151,3.529,.356,shell,cornice)
 }
 // 东边的折翼是一整段。靠北两处小屋面旁有一对较长的平行条带。
 for(let [z,w,d,h]of [[-37.337,4.712,7.563,1.245],[-20.218,4.263,9.172,1.024]]){
  B(-36.352,z,20.111,w,d,.214,shell,roof)
  B(-36.352,z,20.325,w-.482,d-.247,h,edge,screenWall)
  B(-36.352,z,20.324+h,w-.131,d-.072,.139,shell,roof)
 }
 for(let x of [-42.332,-40.689]){
  B(x,-25.86,20.116,1.107,53.131,.259,edge,roof)
  B(x,-25.86,20.375,.971,53.135,.197,lip,cornice)
  for(let j=0;j<7;j++)B(x,-50.764+j*8.374,20.568,1.014,.193,.078,0x7b8789)
 }
 B(-30.783,1.017,18.782,1.785,125.588,.529,shell,cornice)
 B(-29.922,1.017,18.649,.223,125.608,.296,0x69757b)
 B(-30.797,1.016,19.313,1.743,125.629,.143,0xbec6c7,roof)
}

function wuCourtCanopy(){
 const bone=0xebece5,edge=0xd1d8d8,post=0x424e57,glass=0x3d5b6b
 const west=-173.529,east=-31.562,north=-75.718,south=84.913
 const xc=(west+east)*.5,zc=(north+south)*.5
 reserve(xc,zc,east-west+1.156,south-north+1.118)
 function span(x,z,len,depth,q,vents){
  at(x,z,q,()=>{
   B(0,0,18.353,len,depth,.651,post,cornice)
   B(0,0,19.004,len,depth,.328,edge,cornice)
   B(0,0,19.332,len,depth,.337,bone,cornice)
   B(0,0,19.669,len-.215,depth-.151,.144,0xb8c1c4,roof)
   // 深色底板在白肋之间露出，采光格架在四条边相互错开。
   const module=min(3.749,len/5),n=round(len/module)
   for(let i=0;i<n;i++){
    const x=len*((i+.5)/n-.5),l=len/n
    if(i<2||i>=n-2)continue
    if(vents&&i>n*.198&&i<n*.792&&i%8<5){
     B(x,.202,19.814,l-.225,depth*.551,.111,0x9eaeb4,roof)
    }
    B(x-l*.5,0,19.818,.281,depth-.383,.31,bone,cornice)
   }
   for(let t of [-.46,-.218,.216,.46])B(0,t*depth,19.873,len-.151,.25,.183,bone,cornice)
   B(0,depth*.5-.16,19.652,len+.014,.336,.533,bone,cornice)
  })
 }
 span(xc,(north-62.89)/2,east-west,-62.89-north,PI,true)
 span(xc,(south+64.918)/2,east-west,south-64.918,0,true)
 // 西北折回的白顶比西南翼宽，中间收成一段短廊，靠西桥处再向外伸出。
 span(-167.644,-36.454,52.878,16.946,-H,false)
 span(-162.504,.454,20.968,6.633,-H,false)
 span(-165.683,37.922,53.895,12.974,-H,false)
 B(-177.121,-35.577,18.489,2.521,13.857,1.026,edge,cornice)
 B(-177.163,-35.585,19.514,2.661,13.959,.401,bone,cornice)
 B(-177.132,-35.582,19.915,2.284,13.542,.173,0xb4bdbf,roof)
 B(-174.489,-35.61,12.873,4.872,11.349,5.661,glass,curtain,.323)
 B(-174.458,-35.625,12.528,4.934,11.717,.367,bone,cornice)
 for(let z of [-40.934,-38.207,-35.49,-32.702,-30.151])
  B(-176.982,z,12.739,.279,.194,5.789,edge,cornice)
 span((east-44.834)*.5,1,127.821,east+44.834,H,false)
 // 四个折角的封闭横廊架在沿街柱列上，东西两侧沿原有的楼翼折回去。
 // 两条横路在架空层下通过，廊下另设与楼前台阶相接的石板步道。
 function link(x,z,w,d,side,solid=false){
  const face=z+side*(d/2-.148),nn=max(3,round(w/4.48))
  B(x,z,5.337,w,d,.421,0xc4cdcd,cornice)
  B(x,z,5.758,w-.111,d-.29,12.604,post)
  for(let j=0;j<3;j++){
   B(x,face,5.948+j*4.194,w-.178,.331,3.887,solid&&j<2?0x516676:glass,curtain,(j*7%9)*.081+.165)
   B(x,face+side*.187,5.741+j*4.19,w-.096,.371,.247,j===0?edge:post,cornice)
  }
  for(let j=0;j<=nn;j++){
   let u=x+(j/nn-.5)*(w-.192)
   B(u,face+side*.148,5.761,j===0||j===nn?.353:.151,.315,12.557,0x78858d,cornice)
   if(j%2===1&&j<nn)B(u,z,5.208,1.807,.301,.133,0xffedc7,bulb,.696)
  }
  for(let sign of duo){
   let u=x+sign*w*.5
   B(u,z,5.82,.207,d-.173,12.532,0x436070,curtain,.624)
   for(let level of [9.811,13.977])B(u+sign*.094,z,level,.253,d-.156,.324,post)
   for(let i=1;i<4;i++)B(u+sign*.147,z+(i*.25-.5)*d,5.764,.281,.259,12.567,post)
  }
 }
 for(let x of [-161.428,-43.029]){
  link(x,-66.134,21.973,17.569,-1)
  link(x,72.277,21.991,23.648,1,true)
 }
 // 中部两片廊桥在架空层上方跨过南北道路，收窄的一侧靠近玻璃门厅。
 for(let x of [-129.353,-75.138]){
  link(x,-65.974,16.893,16.152,-1)
  link(x,72.229,16.831,23.325,1)
 }
 for(let [x,z,w,d]of [[-164.874,-66.125,15.168,17.52],[-39.291,-66.118,14.284,17.462],[-164.888,72.289,15.144,23.561],[-39.261,72.241,14.242,23.521]]){
  const s=x<-102?-1:1,u=x+w*s*.5
  for(let j=0;j<3;j++){
   B(u,z,5.695+j*4.189,.442,d+.297,.517,edge,cornice)
   B(u+s*.15,z,6.204+j*4.189,.22,d+.138,3.677,glass,curtain,.31+j*.266)
  }
  for(let j=0;j<=5;j++)B(u+s*.273,z+d*(j*.2-.5),5.683,.277,.187,12.65,post)
 }
 for(let s of duo){
  const z=s<0?-58.641:61.941
  for(let x of [-170.24,-152.345,-137.297,-121.436,-83.132,-66.832,-52.519,-34.285]){
   // 靠近两翼大门处保留足够净宽。玻璃廊下的粗深色框顺门洞两侧落地。
   let base=x<-161||x>-40
   B(x,z,.01,base?1.411:1.043,1.146,5.399,base?post:edge,stone)
   B(x,z,.024,base?1.703:1.213,1.429,.504,post,stone)
   B(x,z,5.152,1.853,2.129,.497,edge,cornice)
  }
  let zg=s<0?-60.822:64.281
  rect(xc,zg,east-west-1.351,3.137,'#d2cfc6')
  for(let x of [-138.13,-64.335]){
   let zz=s<0?-66.931:71.988
   rect(x,zz,10.845,s<0?14.636:16.767,'#ded7cc')
   for(let m of duo)rect(x+m*5.272,zz,.213,s<0?13.782:16.187,'#a5a59e')
  }
 }
}

// 苏大 2025 年 5 月校方沙盘。用圆厅、学院楼长边和河道定位，草坪
// 东南折角的一层是一段带小拱洞的深色外廊，另三角仍保留通透柱网。
// 沙盘分辨率不足以数清拱洞，依照现有柱距分为大小两跨。
function wuCourtFinishes(){
 const charcoal=0x2c3a40,steel=0x45565d,zinc=0x95a2a3,cream=0xe2e3db
 function cloister(point,start,stop,n){
  const toward=point<0?-1:1,step=(stop-start)/n
  const c=start+step*n*.5
  B(c,point,4.337,step*n+.581,.936,.752,charcoal)
  B(c,point-toward*.278,4.935,step*n+.697,.896,.156,steel,cornice)
  B(c,point-toward*.439,4.617,step*n+.683,.174,.088,0x738487)
  for(let i=0;i<=n;i++){
   // 让开南北向步道和实验楼东侧的穿堂。
   let x=start+i*step
   if(toward>0&&i===4)x-=.677
   if(toward<0&&i===6)x-=1.089
   const thick=i%2?.438:.713
   B(x,point,-.012,thick,.929,4.397,charcoal,stone)
   B(x,point-toward*.111,.004,thick+.129,1.051,.354,steel,stone)
   B(x,point-toward*.071,2.888,thick+.108,1.039,.152,0x53646a)
   if(i===n)continue
   const span=step+(toward>0&&i===3?-.677:toward>0&&i===4?.677:toward<0&&i===5?-1.089:toward<0&&i===6?1.089:0)
   const width=span-.397,depth=.921
   for(let t of duo){
    const xx=x+span*.5
    for(let j=0;j<6;j++){
     const u=(j+.6)/6,a=width*.5*(.19*u+.81*u*u)
     B(xx+t*(width-a)*.5,point,3.012+j*.223,a+.026,depth,.235,charcoal)
    }
    overheadBar(xx+t*(width*.5-.068),point-toward*.471,2.996,xx+t*width*.329,point-toward*.471,3.782,.128,steel)
    overheadBar(xx+t*width*.333,point-toward*.471,3.766,xx,point-toward*.471,4.369,.132,steel)
   }
   if(i%2===1)B(x+span*.5,point+toward*.834,4.872,1.043,.289,.224,0xffebb7,bulb,.786)
  }
 }
 // 走廊由侧墙向柱列展开。尖拱只落在校方模型里能看到的两段。
 at(-102,1,0,()=>cloister(50.409,11.399,44.153,11))
 at(-102,1,-H,()=>cloister(-44.153,9.939,50.409,13))
 // 暗拱在转角处抹平，亮的上层窄格窗沿两翼折回。
 B(-57.741,51.331,.011,1.639,1.568,5.471,charcoal,stone)
 B(-57.746,51.326,.016,1.846,1.692,.475,steel,stone)
 for(let [x,z,a,length]of [[-74.383,51.794,0,34.309],[-57.371,30.869,-H,41.006]]){
  at(x,z,a,()=>{
   const dir=a===0?-1:1
   const n=round(length/1.586)
   for(let i=0;i<=n;i++){
    B((i/n-.5)*length,.439*dir,5.816,.117,.243,12.59,0x657681)
   }
   for(let k=0;k<3;k++){
    B(0,.487*dir,6.319+4.07*k,length,.21,.158,0x9baaa9)
    B(0,.498*dir,8.454+4.07*k,length,.172,.119,steel)
    B(0,.285*dir,9.133+4.07*k,length,.332,.511,0x758790,screenWall)
   }
   B(0,dir*.914,5.062,length+.426,1.883,.391,charcoal,cornice)
  })
 }
 // 北翼与中庭相对的门洞。自承式灰色过梁下是木色吊片和两道灯槽，
 // 中央不设立柱。根据柱网估绘，不改变横街和进楼通路。
 function portal(x,z,dir,w,d){
  at(x,z,dir,()=>{
   B(0,0,4.891,w,d,.194,charcoal,cornice)
   B(0,0,4.799,w-1.271,d-.842,.096,steel)
   const m=round((w-1.667)/.737)
   for(let i=0;i<=m;i++){
    const u=(i/m-.5)*(w-1.672)
    B(u,0,4.673,.191,d-.945,.145,i%4===0?0x77858a:0x81634a)
   }
   for(let s of duo){
    B(s*w*.486,0,4.479,.477,d+.196,.422,steel,cornice)
    B(s*w*.452,0,4.648,.157,d-.189,.167,0xffeabb,bulb,.845)
    B(s*w*.207,0,4.614,.157,d-.926,.203,0xffeaba,bulb,.845)
    B(0,s*(d*.5-.218),4.637,w+.19,.412,.28,charcoal,cornice)
    B(0,s*(d*.5-.053),4.862,w+.215,.221,.127,zinc,cornice)
    B(0,s*(d*.5-.057),4.543,4.117,.277,.107,0xffe1a6,bulb,.774)
   }
  })
 }
 portal(-52.611,1,H,15.924,10.924)
 portal(-151.411,1,H,15.924,10.924)
 portal(-102,-55,0,17.873,10.91)
 portal(-102,57,0,17.873,10.91)
 // 北横翼下可行车，吊顶使用浅色分格和窄梁，放开中间整条机动车道。
 const cx=-100.171
 B(cx,-89.041,5.146,25.571,24.423,.137,0x737f82)
 for(let j=-3;j<=3;j++){
  B(cx,-89.138+j*3.766,4.992,25.666,.318,.17,0xa2aba8,cornice)
  for(let s of duo){
   B(cx+4.579*s,-89.139+j*3.766,4.978,2.333,.337,.071,0xffecc5,bulb,.812)
   B(cx+9.415*s,-89.162+j*3.766,4.996,.198,3.751,.128,0x536064,cornice)
  }
 }
 // 内圈天窗四周的浅色平檐，保留早期方案中草顶边缘的一带绿化。
 for(let s of duo){
  B(-102,1+s*50.151,19.842,114.283,4.976,.236,cream,roof)
  B(-102,1+s*61.342,19.832,114.201,2.464,.238,cream,roof)
  B(-102+s*44.781,1,19.851,5.568,96.533,.205,cream,roof)
  B(-102+s*55.718,1,19.828,2.087,96.524,.247,cream,roof)
  for(let k of duo){
   B(-102+43.833*k,1+s*56.013,19.893,25.473,13.924,.214,0xd6d8cf,roof)
   B(-102+s*49.407,1+36.367*k,19.884,13.683,21.546,.229,0xd1d5cf,roof)
  }
 }
 // 西北、东北两翼连续白色格栅，脊线随原有分缝断开。
 function grille(x,z,angle,len,d,n,wide=false){
  at(x,z,angle,()=>{
   B(0,0,20.122,len,d,.126,wide?0x819093:0x9aa4a2,roof)
   for(let s of duo){
    B(0,s*d*.488,20.218,len+.332,.342,.385,cream,cornice)
    B(s*len*.494,0,20.226,.527,d,.391,cream,cornice)
   }
   for(let i=1;i<n;i++){
    B((i/n-.5)*len,0,20.223,i%6===0?.396:.237,d-.248,i%6===0?.371:.332,cream,cornice)
   }
   for(let i=-1;i<=1;i++)B(0,d*.282*i,20.378,len-.117,.146,.166,0xd2d6ce,cornice)
  })
 }
 own('fLib',()=>{
  grille(-133.292,-83.731,0,40.276,10.142,34,true)
  grille(-165.066,-85.221,0,13.294,12.859,10)
  grille(-167.461,-34.483,H,48.62,10.066,34)
  B(-133.253,-96.694,20.112,38.861,6.694,.131,0xdbded7,roof)
  B(-133.261,-99.874,20.233,38.954,.353,.297,cream,cornice)
 })
 own('fStudy',()=>{
  grille(-69.325,-83.185,0,38.921,8.644,29)
  grille(-40.142,-84.197,0,13.946,10.613,11)
  for(let j=0;j<2;j++){
   B(-69.381,-93.61-1.739*j,20.106,36.918,1.208,.231,0xd6dbd9,roof)
   B(-69.377,-93.613-1.741*j,20.336,36.927,.899,.141,0xf0eee3,roof)
  }
 })
 grille(-100.884,-83.461,0,18.774,9.277,17)
 grille(-101.979,72.008,0,119.825,9.892,85,true)
 grille(-37.273,31.619,H,49.147,9.336,35)
 grille(-165.546,37.856,H,44.834,10.363,33)
}


function westSkyGarden(){
 const wallC=0xe2e3dd,frame=0xf2f0e7,deck=0xb8bab7,steel=0x3c4950,post=0xafb6b9,turf=0xa2bd62
 function slab(x,z,w,d,dir,cap=false){
  B(x,z,18.272,w,d,.664,wallC,cornice)
  B(x,z,18.936,w+.491,d+.497,.61,frame,cornice)
  B(x,z,19.546,w-.107,d-.105,.152,deck,roof)
  const n=round((dir?w:d)/5.842),len=(dir?w:d)/n
  for(let i=0;i<n;i++){
   const y=len*(i+.5-.5*n)
   B(x+(dir?y:0),z+(dir?0:y),19.698,dir?len-.082:w-3.14,dir?d-3.14:len-.082,.151,i%3===1?0x98b261:turf,roof)
  }
  for(let s of duo){
   const xx=dir?x:x+s*(w*.5-.24),zz=dir?z+s*(d*.5-.24):z
   B(xx,zz,19.693,dir?w:.468,dir?.468:d,.419,wallC,cornice)
   B(xx,zz,20.112,dir?w+.059:.531,dir?.531:d+.059,.162,frame,roof)
  }
  if(cap)for(let s of duo)B(x+s*(w*.5-.242),z,19.693,.484,d,.556,frame,cornice)
 }
 function gallery(len,thickness,groups,closed,face,turn){
  const bay=len/groups
  // 玻璃体量悬在首层步道上方，侧边为深色带状窗，底层柱廊中央留出开间。
  B(0,0,5.925,len,thickness,12.373,steel)
  B(0,0,5.455,len+.05,thickness+.584,.493,0xb9bfbe,cornice)
  for(let a of duo){
   let u=a*(thickness*.5+.086)
   for(let j=0;j<groups;j++){
    const x=(j+.5-groups*.5)*bay
    for(let f=0;f<3;f++){
     const y=6.078+f*4.071
     B(x,u,y,bay-.163,.249,3.648,closed?0x4a6167:0x405564,curtain,.112+((f*13+j*3+7)%9)*.064)
     B(x,u+a*.105,y-.264,bay-.019,.319,.344,closed?0x899797:0x75838b,cornice)
    }
    if((j+1)%2===0)B(x,1.83*a,5.342,2.055,.251,.122,0xffe9c4,bulb,.862)
   }
   for(let j=0;j<=groups;j++){
    const x=(j-groups*.5)*bay
    if(face||j%2===0)B(x,u+a*.163,5.764,.327,.492,12.575,closed?post:wallC,stone)
    if(turn&&a<0&&(face?x>11.927:x<-12.111))continue
    if(abs(x)>7.452&&abs(x)<len*.5-.612){
     // 东南折角外侧的承重柱与拱洞错开，南北短步道正对的开间可以直穿。
     const pier=turn&&face&&a>0&&j===13?x+1.628:x
     B(pier,u-a*.346,0,.669,.804,5.549,post,stone)
     B(pier,u-a*.346,0,.784,.932,.467,steel)
    }
   }
  }
 }
 for(let s of duo){
  slab(-102,1+s*56,114.418,15.584,true,true)
  slab(-102+s*49.4,1,15.247,96.265,false)
  at(-102,1+s*56,0,()=>gallery(108.338,10.24,18,false,true,s>0))
  at(-102+s*49.4,1,H,()=>gallery(99.734,9.483,16,true,false,s>0))
 }
 wuCourtCanopy()
 wuNorthRim()
 wuCourtFinishes()
 // 沙盘内院一面可见整层格窗和贯通的深色宽柱。中央净空留给十字步道。
 for(let q of [0,PI,H,-H]){
  const long=q===0||q===PI,half=long?53.88:49.374
  const lift=long?50.416:44.169
  at(-102,1,q,()=>{
   // 局部加密三层格窗，不在门洞或会议圆厅的后壁重复画框。
   for(let section of duo){
    if(q===0&&section<0)continue
    const a=long?9.383:8.117,b=long?44.815:47.491
    const n=long?13:15
    for(let i=1;i<n;i++){
     const x=section*(a+(b-a)*i/n)
     B(x,lift+.285,5.789,.109,.237,12.503,0x263943,cornice)
    }
    for(let k=0;k<3;k++){
     const y=6.096+k*4.071
     B((a+b)*section*.5,lift+.266,y+2.513,b-a-.283,.179,.145,0x37444d,cornice)
    }
   }
   for(let sign of duo){
    const x=sign*(long?11.248:9.967)
    B(x,lift-.125,5.436,2.083,1.19,12.863,0x263641,stone)
    B(x-sign*1.062,lift-.354,5.475,.144,.784,12.814,0x74838a,cornice)
    B(x,lift+2.15,5.075,2.122,5.519,.418,0x495960,cornice)
   }
   // 分块吊顶沿廊墙转折。近地面只设柱脚，入口中间不放栏杆。
   B(0,lift+4.863,5.202,min(2*half,87.815),8.624,.261,0x839198,cornice)
   for(let i=-6;i<=6;i++){
    if(q===0&&i<0)continue
    let x=i*6.537
    B(x,lift+4.664,5.066,.227,8.217,.147,0xbcc4c1,cornice)
    B(x+1.831,lift+3.668,5.112,2.522,.247,.096,0xffeccb,bulb,.735)
    B(x+1.831,lift+6.267,5.112,2.519,.247,.096,0xffeccb,bulb,.726)
   }
   B(0,lift+1.013,5.012,19.644,.707,.289,0x364853,cornice)
   B(0,lift+.528,5.279,19.746,.383,.128,0x97acb1)
  })
 }
 // 连接楼翼的梁底与灯带在横向道路上方，给地面门厅让出整段视线。
 for(let sign of duo){
  const z=sign<0?-65.88:72.092,depth=sign<0?15.176:22.421
  for(let x of [-161.421,-129.353,-75.138,-43.029]){
   const w=x<-150||x>-50?20.821:16.662
   B(x,z,5.203,w,depth,.141,0xc3cecc,cornice)
   for(let s of duo){
    B(x+s*(w*.5-.594),z,5.044,.416,depth-.133,.165,0x7a898f,cornice)
    B(x+s*(w*.5-1.192),z,5.111,.188,depth-2.121,.099,0xffecc4,bulb,.791)
   }
   for(let k of [-1,0,1])B(x,z+k*depth*.281,5.054,w-.527,.257,.163,0x9babaf,cornice)
  }
 }


 // The competition drawing shows a planted rim. On the study model and
 // during construction the centre of each run also has a strip of lights.
 const roofLight=(len,w,count,pv)=>{
  B(0,0,19.854,len+.732,w+.792,.264,0xdedfd6,cornice)
  B(0,0,20.118,len+.22,w+.221,.094,0x637078,roof)
  lineOf(count,len,(x,l,i)=>{
   B(x,0,20.213,l-.107,w,.145,pv?0x354760:0x567485,pv?18:curtain,.196)
   B(x+l*.5-.022,0,20.144,.121,w+.266,.256,0xcacccc,6)
  })
  B(0,0,20.35,len,.121,.114,0x8c9c9b,6)
 }
 at(-99.65,-55,0,()=>roofLight(57.116,4.755,17,true))
 at(-102.8,57,0,()=>roofLight(48.393,4.228,15,false))
 for(let s of duo)at(-102+s*49.4,1,H,()=>roofLight(49.712,4.561,14,s>0))
 // Deep charcoal jambs make the entrances visible beneath the glass.
 for(let side of [0,H,PI,-H])at(-102,1,side,()=>{
  let long=side===0||side===PI,z=long?50.4:44.167
  for(let x of long?[-42,-10,10,42]:[-40,-8.96,8.96,40]){
   if(side===0&&x<0&&x>-38)continue
   if(side===0&&x===42||side===H&&x===-40)continue
   B(x,z,5.162,1.86,1.863,13.068,0x263643,stone)
   B(x,z-.998,5.623,.27,.232,12.362,0x4c5d64,6)
   B(x,z,.042,1.565,1.77,5.144,0x455665,stone)
  }
 })
 rect(-102,1,112.77,122.553,'#cfcfc4',0,1.417)
 rect(-102,1,82.93,94.443,'#8fb25a',0,.784)
 rect(-102,0,115.688,7.455,'#dfd5c5')
 rect(-101.416,1,9.317,137.979,'#ddd5c9')
 rect(-78.111,0,3.791,104.297,'#d6d3c7')
 rect(-123.784,12.973,8.664,24.251,'#ded7cb')
 rect(-123.76,16.551,14.956,7.955,'#d2cbbb',0,1.395)
 // 广场石材与十字步道衔接，避免圆厅门边的台阶直接落在草地上。
 for(let i=0;i<6;i++)rect(-123.784,3.995+i*1.884,8.523,.117,'#c0b9ad')
 for(let s of duo){
  rect(-123.784+s*3.988,9.521,.139,11.157,'#adaaa4')
  rect(-123.784+s*6.132,16.443,.138,6.336,'#b6b3aa')
  rect(-123.784+s*3.012,14.454,5.728,.166,'#e5ded0')
 }
 track([[-142.5,-23.18],[-127.692,-24.19],[-79.55,-28.338],[-61.17,-28.338]],2.225,'#dfd9ca')
 track([[-127.692,-42.851],[-127.692,1]],2.175,'#dfd9ca')
 for(let i=0;i<10;i++){
  rect(-87.791,40.469-i*8.635,12.757,2.934,i%2?'#94b962':'#8fba61')
  for(let s of duo)rect(-101.392+s*4.369,-40.172+i*9.462,.327,8.223,'#b8b5ab')
 }
 reserve(-102,1,113.546,127.468)
 for(let [x,z,h] of [[-138.112,-41.46,6.43],[-132.504,-40,5.46],[-135,-33,7.267],[-66,-39,7.917],[-69,-33.68,6.319],[-65,21,6.135],[-68.13,37,7.482],[-92,39.35,5.997]])tree(x,z,h,x<-127?.237:.71)
 // A curved walk around the east lawn, with small pools of lamplight.
 track([[-97,32.764],[-90.299,32.764],[-84,30.22],[-80.618,27.844],[-78.11,21.634]],2.196,'#e0dccd')
 for(let s of duo){
  for(let z of [-36.428,-15.757,13.337,35.796]){
   let x=-101.416+s*5.452
   if(z>30&&s<0)continue
   B(x,z,.02,.374,.395,.84,0x455658)
   B(x,z,.86,.318,.372,.222,0xfdf4da,bulb,.723)
  }
 }
}

// 二期南入口。砖色塔楼对着南门内的步道，东边依次为教师公寓和医务楼。
function futureSouthCourt(){
 // 2023 年校方医务楼鸟瞰里的三圈弧石、树阵和花池。验收报道没有标出
 // 门卫的具体位置，沿用南路东侧的小红瓦房，凹窗和西边短廊的做法为估画。
 const bone=0xe9e3d2,sill=0xbcb8aa,clayC=0xa75035,ash=0x46565b
 at(-88.96,231.179,.134,()=>{
  cover(0,0,12.649,28.7)
  B(0,0,.015,11.814,28.39,.233,0xc5c0ae,stone)
  for(let s of duo){
   B(s*5.484,0,.237,1.138,28.496,.074,0xadae9d,stone)
   B(s*4.319,0,.246,.181,28.324,.037,0x928c7e,stone)
   B(0,s*14.369,.013,10.27,.697,.124,sill,stone)
   B(0,s*14.761,.012,9.877,.203,.082,bone,stone)
   for(let z of [-10.907,10.907]){
    B(s*3.494,z,.236,.898,3.267,.469,0xc7bcaa,stone)
    for(let j=-1;j<=1;j++)B(s*3.494+j*.33,z,.692,.277,3.562,.15,0x9e6644,6)
   }
  }
  for(let n=0;n<6;n++){
   const z=5.449*(n-2.5)
   for(let s of duo){
    B(5.416*s,z,.289,.795,.858,4.105,bone,stone)
    B(5.416*s,z,.274,1.04,1.122,.466,sill,stone)
    B(5.416*s,z,.724,.964,1.041,.137,0xd9d2c4,6)
    B(5.416*s,z,3.346,.979,1.046,.177,bone,cornice)
    if(n<5)at(5.416*s,z+2.725,s*H,()=>{
     vault(4.607,1.247,.791,bone,stone,8)
     at(0,.384,0,()=>archTrim(4.606,1.243,.16,.138,0xc2baaa,stone,8))
    },3.454)
   }
   B(0,z,4.369,10.271,.358,.373,0xb7b4a2,6)
   if(n!==5){
    B(0,z+2.725,.245,9.821,.068,.03,0x9f9989,stone)
    B(0,z+2.725,4.584,2.589,.434,.104,0xffedc9,bulb,.724)
   }
  }
  B(0,0,4.676,12.049,28.614,.216,sill,cornice)
  B(0,0,4.892,12.528,28.932,.293,bone,cornice)
  B(0,0,5.185,12.165,28.63,.184,0xabb099,roof)
  for(let s of duo)B(s*5.93,0,5.34,.194,28.336,.211,bone)
  for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){
   const h=.233+.17*cos(i*.977-j)
   B(3.53*j+sin(i)*.233,i*3.937,5.355,3.721,4.013,h,j===1?0x758c4f:0x8b9e59,leaf,.338)
   if((i+j)%3!==0)B(3.46*j+cos(i),i*3.914-.53,5.355+h-.02,2.363,2.66,.124,0x9ba860,leaf,.28)
  }
 })

 // 窗洞取代原先叠在砖墙上的玻璃面。两坡交接处收短屋脊，墙脚接浅色石台。
 at(-58.937,257.763,.014,()=>{
  cover(0,0,9.148,4.487)
  B(0,0,.035,9.097,4.437,.391,0xb9ae97,stone)
  B(0,0,.427,8.524,3.949,3.736,clayC,fired)
  for(let s of duo){
   B(s*2.753,0,.417,3.557,4.496,.854,clayC,fired)
   for(let x of [1.181,4.256])B(s*x,0,.42,.655,4.432,3.403,clayC,fired)
   for(let t of duo){
    const x=s*2.697
    B(x,t*2.029,1.28,2.496,.221,1.996,0x405e6a,curtain,.66)
    B(x,t*2.251,1.211,2.703,.472,.146,0xe7d9bd,stone)
    B(x,t*2.225,3.211,2.689,.407,.159,0xdcbf95,stone)
    for(let u of [-1,0,1])B(x+u*1.177,t*2.176,1.316,.084,.112,1.898,ash)
    B(x,t*2.18,2.737,2.442,.126,.085,0xcbd1c9)
    B(s*4.461,t*1.817,.401,.236,.849,3.177,clayC,fired)
   }
   B(s*4.489,0,1.206,.21,2.781,2.008,0x405967,curtain,.731)
   B(s*4.514,0,1.171,.455,2.907,.168,bone,stone)
   B(s*4.469,0,3.211,.227,3.119,.473,clayC,fired)
   B(s*4.631,0,1.293,.073,.084,1.997,ash)
   B(s*4.635,0,2.734,.081,2.868,.086,0xcbd1c9)
   at(0,2.048*s,s>0?0:PI,()=>{
    at(0,.05,0,()=>gateGlass(1.709,2.819,.219,0x334b55,0x796e57,2),.419)
    B(0,.208,3.193,2.152,.592,.161,bone,6)
    B(0,.373,3.116,1.129,.182,.091,0xffffc1,bulb,.703)
    B(0,.567,.016,2.107,.891,.184,sill,stone)
    B(0,.338,.193,2.114,.494,.227,bone,stone)
   })
  }
  B(0,0,3.283,9.152,4.46,.498,clayC,fired)
  B(0,0,3.746,9.34,4.728,.144,0xe8d2ac,cornice)
  B(0,0,3.886,9.782,5.082,.188,0x603c2c,6)
  for(let j=0;j<7;j++){
   B(0,0,4.057+j*.236,10.46-j*.699,5.749-j*.764,.25,tint(0xb75337,1+j*.029),pantile)
  }
  B(0,0,5.66,6.041,.563,.227,0x844331,cornice)
  B(0,0,5.88,6.24,.427,.115,0xcb7957,pantile)
 })

 // 全部铺装画到地面纹理。斜路中心留通道，避免低视角下石条与路面相争。
 reserve(-72.564,240.5,40.626,74.261,.133)
 reserve(-64.432,287.543,43.627,22.423,.112)
 at(-65,291,.134,()=>{
  const pad=(x,z,w,d,c,r=0)=>rect(...dot(x,z),w,d,c,A,r)
  const paved='#c8b8a5',stoneC='#d8c9b7',grass='#91ad5a'
  pad(0,-21.876,17.923,59.062,paved,1.323)
  pad(0,-56.828,12.485,15.538,stoneC,1.544)
  pad(0,-1.168,43.773,17.944,'#cab39f',3.864)
  pad(0,-7.331,26.214,11.027,'#cab39f',1.861)
  for(let k=-2;k<3;k++){
   pad(k*3.534,-20.467,.158,54.907,'#baa591')
   pad(k*3.536,-2.841,.129,10.427,'#ac9889')
  }
  for(let j=0;j<12;j++)pad(0,5.163-4.429*j,j<3?32.6:17.085,.129,'#b3a390')
  // 三圈石带从车道口向外张开，中间的草缝不铺成厚重的整块花坛。
  for(let s of duo){
   const edge=(r,t)=>[s*(21.9-r*cos(t)),-12.32+r*sin(t)]
   const n=12
   const path=r=>Array.from({length:n+1},(_,i)=>dot(...edge(r,H*i/n)))
   fill([...path(13.173),...path(7.786).reverse()],grass)
   track(path(13.665),1.441,stoneC)
   for(let i=0;i<3;i++){
    const r=12.764-i*2.189
    for(let j=0;j<n;j++){
     const [x,z]=edge(r,H*j/n),[u,v]=edge(r,H*(j+1)/n)
     if(i>0&&j===6)continue
     const b=atan2(z-v,u-x),l=hypot(u-x,v-z),h=.259+i*.266
     B((x+u)*.5,(z+v)*.5,.021,l+.05,.612,h,0xb5b6a9,stone,0,b)
     B((x+u)*.5,(z+v)*.5,h,l+.084,.724,.123,bone,cornice,0,b)
    }
   }
   pad(s*9.786,-16.7,3.127,10.427,grass,1.027)
   pad(s*7.736,-19.105,1.51,15.713,stoneC,.519)
   pad(s*6.834,-19.33,.173,15.424,'#a19887')
   for(let j=0;j<3;j++){
    const z=-13.583-j*7.247,x=s*6.934
    B(x,z,.023,.344,.343,.912,ash)
    B(x,z,.913,.336,.335,.284,0xffeabe,bulb,.784)
    B(x,z,1.18,.374,.378,.091,ash,6)
   }
  }
  for(let [x,z,len]of [[-2.733,-17.326,15.176],[-2.739,-29.446,4.632]]){
   pad(x,z,3.34,len+1.26,'#ded7c4',1.57)
   pad(x,z,2.913,len+.71,'#9fae63',1.437)
   B(x,z,.014,2.135,len,.173,0xabb29a,stone)
   B(x,z,.165,2.017,len-.261,.124,0x97a55b,roof)
   for(let s of duo)B(x+s*1.138,z,.016,.217,len-.644,.236,bone,stone)
   if(len<6)continue
   for(let j=0;j<4;j++){
    const q=z+(j-1.5)*3.83
    B(x,q,.235,1.451,2.156,.398,0x798f49,leaf,.292)
    B(x-.181,q-.197,.627,1.073,1.464,.279,0x93af55,leaf,.319)
   }
  }
  pad(-10.509,-33.421,3.854,24.218,grass,.854)
  pad(-12.821,-30.757,1.115,29.728,stoneC,.442)
  pad(0,-33.71,18.256,3.865,stoneC,.419)
  pad(0,-35.272,18.024,.197,'#ad9f90')
  pad(0,-31.946,18.069,.192,'#ad9f90')
  pad(9.917,-31.313,10.606,7.228,stoneC,.821)
  pad(-5.696,-53.917,6.834,7.716,stoneC,.644)
 })
 rect(-65.349,232.642,17.769,9.274,'#d9cbbd',0,.629)
 for(let s of duo)for(let j=0;j<4;j++){
  const z=249.41+j*9.242
  if(s>0&&j===1)continue
  const x=-66.24+(z-291)*.135+(s>0?10.339:9.334)*s
  rect(x,z,2.389,2.556,'#8e9e56',.134,.493)
  tree(x,z,7.242+(j%3)*.829,j%2===0?.83:.51)
 }
 // 入口前的错列树带。小树使用与校园相同的季相和落叶逻辑，
 // 补植前后恢复随机序列，书院及其他片区的树木位置不跟着变化。
 const saved=seed
 for(let [x,z,h]of [[-85.942,253.38,8.696],[-84.816,262.129,9.32],[-83.551,271.229,8.991],[-82.616,278.923,9.411],[-53.828,269.184,8.49],[-52.651,277.113,9.536]]){
  rect(x,z,4.284,5.604,'#92b55f',.134,.884)
  wuBracedTree(x,z,h,.723,false,.918)
 }
 at(-65,291,.134,()=>{
  for(let z of [-13.382,-18.119,-22.523])tree(-2.736,z,5.617,.487,{trunk:.885,crown:.772})
 })
 seed=saved
}

// The low roof between 6 and the academic block sits in its own planted strip.
// Only the exterior mass and the line between the two roofs can be read clearly.
function futureTechnicalRoom(power){
 const warm=0xdad7c9,render=0xc3c6bf,lip=0xc7ccc8,metal=0x59626a
 function deck(x,z,w,d,h,n,m,col){
  const cell=w/n,step=d/m
  B(x,z,h-.1,w+.111,d+.132,.19,0x999d96,cornice)
  for(let j=0;j<n;j++)for(let k=0;k<m;k++)
   B(x+(j-(n-1)/2)*cell,z+(k-(m-1)/2)*step,h+.088,cell-.095,step-.084,.152,tint(col,.978+.017*((3*j+k)%3)),roof)
  for(let s of duo){
   B(x,z+s*(d*.5-.064),h+.017,w+.036,.153,.312,lip,cornice)
   B(x+s*(w*.5-.073),z,h+.021,.139,d-.355,.292,lip,cornice)
  }
 }
 if(power){
  reserve(X,Z,28.791,21.992)
  rect(X,Z,28.482,20.919,'#90af6a',0,.91)
  rect(X,Z,25.94,17.975,'#ced0b7',0,.16)
  rect(X+13.917,Z,1.375,25.389,'#b9785c',0,.364)
  rect(X,Z+9.677,4.226,10.959,'#d3ccb8')
  for(let [x,z,w,d,cols] of [[-6.641,-.424,8.38,12.167,2],[4.509,.12,12.76,13.347,3]]){
   cover(x,z,w,d)
   B(x,z,.03,w,d,3.204,0xd6d4c7,stone)
   B(x,z,.028,w+.132,d+.15,.424,0x828d87,stone)
   deck(x,z,w,d,3.281,cols,3,0xe6dfcf)
   for(let s of duo){
    B(x,z+s*(d/2+.053),2.387,w-.962,.185,.567,metal,screenWall)
    B(x+s*(w/2+.051),z,2.389,.182,d-1.231,.564,metal,screenWall)
   }
   B(x,z+d*.5+.07,.121,2.93,.168,2.104,0x829091,screenWall)
   B(x,z+d*.5+.219,.11,.099,.123,2.22,metal)
   B(x,z+d*.5+.396,2.237,3.493,1.185,.152,lip,6)
   for(let j=0;j<3;j++)B(x,z+d*.5+2.112+j*.61,.023,w-.154,.62,.298-.094*j,0xb5b5a3,stone)
  }
  B(-3.156,2.31,.021,2.683,3.051,2.905,0x757c76,18)
  B(-3.146,2.32,2.922,2.663,3.202,.232,lip,roof)
  hedge(-12.8,-8.914,11.856,-8.914,1.214,1.509,0x678746)
  hedge(-12.908,-8.713,-12.908,6.723,1.269,1.287,0x5d8646)
  for(let s of duo){
   hedge(3.086*s,10.687,11.898*s,10.687,1.116,.866,0x84a958)
   hedge(12.102,s*1.572,12.102,s*6.823,.933,.886,0x79a055)
  }
  return
 }
 // The west end visible beyond the residence courts has pale horizontal
 // cladding, a high continuous rim and a recessed darker base.
 const w=38.82,d=16.244,h=9.731
 reserve(X,Z,w+7.42,d+8.703)
 rect(X,Z,w+5.35,d+5.061,'#c5c8bd',0,1.553)
 rect(X-23.2,Z+1.862,11.381,5.344,'#c5c8bd',0,.275)
 cover(0,0,w,d,0,.8)
 B(.28,0,.015,w-2.166,d-1.722,3.292,0xa8aba4,stone)
 B(0,0,3.178,w,d,5.25,render,stone)
 for(let j=0;j<6;j++){
  let y=3.256+.827*j
  B(0,0,y,w+.133,d+.098,.668,j%3===0?0xd9d8cd:0xd3d3c8)
  B(0,0,y+.679,w+.294,d+.241,.094,0xebebde,cornice)
 }
 for(let s of duo){
  for(let i=-3;i<=3;i++){
   const x=i*4.918
   B(x,(d/2-.826)*s,.252,3.772,.18,2.511,metal,screenWall)
   B(x+2.405,(d/2-.582)*s,.055,.356,.836,3.12,lip,stone)
  }
  B((w/2-1.047)*s,.829,.214,1.732,5.74,2.62,0x747e7c,screenWall)
  B((w*.5-.684)*s,1.023,2.826,3.52,6.697,.267,0xaeb5af,cornice)
 }
 B(0,0,8.31,w-.346,d-.134,.178,metal,roof)
 // Two recessed pockets leave a continuous low, south-facing parapet.
 deck(0,3.034,w,10.176,h,9,2,warm)
 B(0,3.034,8.367,w,10.176,h-8.388,render,stone)
 for(let [x,width,n] of [[-12.027,14.766,4],[2.228,5.978,2],[15.375,8.068,2]]){
  B(x,-5.091,8.361,width,6.031,h-8.387,render,stone)
  deck(x,-5.091,width,6.02,h,n,2,0xdfded4)
 }
 B(0,-7.971,8.34,w+.13,.344,1.292,0xb4babd,6)
 B(0,-7.919,9.631,w+.187,.492,.198,0xd5d9d6,6)
 B(-5.439,-8.096,9.854,23.383,.767,.357,0x96a4ae,roof)
 // 屋面上的两处暗槽顶着一条窄青灰边。凹口里的设备只作小块示意。
 for(let [x,width] of [[-2.668,3.518],[8.025,6.165]]){
  B(x,-4.897,8.463,width,4.794,.132,0x53626a,roof)
  B(x,-4.995,8.592,width*.648,2.537,.474,0x819098,screenWall)
  B(x,-4.995,9.056,width*.649,2.549,.126,0xa7b3b7,roof)
 }
 for(let x of [-13.716,-9.529]){
  B(x,2.534,9.942,3.098,2.188,.492,0xd1d4cd,screenWall)
  B(x,2.534,10.422,3.188,2.278,.118,0xe1e4df,6)
 }
 B(-8.438,5.526,9.926,6.732,.323,.242,0xb3b5af,6)
 // 桥侧门略向内退，顶上是外挑的银白雨棚和一条暗色灯带。
 at(-19.317,1.039,-H,()=>{
  B(0,0,.025,5.627,.232,2.819,0x727f80,screenWall)
  for(let s of duo){
   B(s*2.842,.16,.023,.162,.364,2.861,0xd4d6cb,6)
   B(s*.131,.148,.858,.065,.129,.702,0xc3c8be,6)
   B(s*2.109,.118,.342,1.194,.112,1.788,0x515e60,screenWall)
   B(s*2.959,1.689,.022,.278,.258,.782,0x536069)
   B(s*2.959,1.689,.797,.291,.276,.096,0xf3dba6,6)
   B(s*2.959,1.689,.891,.305,.289,.072,0x48545b)
  }
  B(0,.174,.023,.078,.105,2.811,0x4f5c5f)
  B(0,.426,2.721,1.742,.484,.151,0xffebbf,bulb,.57)
  B(0,.791,2.849,6.841,1.928,.194,0xd4d6d0,6)
  B(0,1.729,2.911,6.904,.133,.154,0x97a1a4,6)
  B(0,.771,.023,5.774,1.497,.104,0xb8b9b1,stone)
 })
 for(let s of duo){
  B(0,s*(d*.5+.037),8.621,w-.184,.186,.143,0x9fa8ad)
  B(s*(w*.5+.05),0,8.621,.207,d,.149,0x9fa8ad)
 }

 for(let s of duo)hedge(-16.45,s*11.368,17.895,s*11.368,1.529,1.192,0x85a757)
}

// Eleven perimeter buildings belong to four linked groups. The master plan
// shows the short links within each group as well as the crossings to the
// central galleries. Only the latter appear at the inner courtyard.
function westCampusLinks(){
 const frame=0xe7e9e8,skin=0x364f63,post=0xbcc6ca
 function span(x1,z1,x2,z2,y,w,style){
  const len=hypot(x2-x1,z2-z1),n=max(2,round(len/4.26)),d=len/n
  at((x1+x2)/2,(z1+z2)/2,atan2(z1-z2,x2-x1),()=>{
   B(0,0,y,len,w,.442,frame,cornice)
   B(0,0,y-.189,len,w-.533,.206,0x718290)
   B(0,0,y+3.879,len,w+.237,.464,frame,cornice)
   B(0,0,y+4.343,len-.063,w-.352,.165,0xa3acb1,roof)
   B(0,0,y+.43,len-.084,w-.663,3.475,style===1?0x4b6574:skin,curtain,.632)
   for(let s of duo){
    B(0,s*(w/2-.135),y+4.412,len,.211,.28,post,cornice)
    B(0,s*(w/2-.245),y+.433,len-.023,.212,style===1?.581:1.367,frame,stone)
    if(style===1)B(0,s*(w/2-.122),y+1.107,len,.169,.15,post,cornice)
    for(let j=1;j<n;j++)B(-len/2+j*d,s*(w/2-.231),y+.439,.164,.266,3.473,post)
   }
   if(style===2)for(let j=0;j<n;j++){
    let x=(j+.5)*d-len/2
    B(x,0,y-.263,.334,w-.085,.143,post)
    for(let s of duo)overheadBar(x-d*.5,s*(w/2-.104),y+(j%2?3.986:.766),x+d*.5,s*(w/2-.104),y+(j%2?.766:3.986),.204,0x98a4a9)
   }
   for(let j=0;j<n;j+=2)B((j+.53)*d-len/2,0,y-.254,1.591,.472,.078,0xffebc1,bulb,.784)
  })
 }
 // Where a pair of laboratories faces the ring, connect to the nearest
 // wing instead of flying over its roof. Lobbies and lanes remain clear.
 span(-200.6,-35.52,-170.4,-35.52,8.394,6.62,1)
 span(-198.1,36.11,-170.4,36.11,8.481,6.62,1)
 span(-34.95,-29.663,-5.2,-29.663,8.388,6.43,1)
 span(-34.95,32.32,-4.25,32.32,8.392,6.47,1)
 span(-151.211,-123.786,-151.211,-102.436,8.362,6.311,0)
 span(-53.671,-123.198,-53.671,-102.236,8.407,6.359,0)
 span(-140.95,108.16,-140.95,128.443,8.542,6.214,0)
 span(-60.799,110.28,-60.799,128.44,8.553,6.374,0)
 // Outer interconnections. Two extended walkways along the west facade
 // have paired supports, set back off the transverse paths.
 span(-184.78,-134,-174.98,-134,8.303,6.418,0)
 span(-189.49,135,-166.52,135,8.504,6.716,0)
 span(-32.51,137,-5.163,137,8.311,6.851,1)
 span(5.21,62.77,5.21,87.77,8.495,6.524,0)
 span(-210.94,-124.331,-210.94,-58.461,8.348,6.32,2)
 span(-208.14,62.8,-208.14,127.394,8.464,6.32,2)
 for(let [x,z] of [[-210.94,-99.318],[-210.94,-81.15],[-208.14,89.741],[-208.14,105.5]]){
  for(let s of duo){
   B(x+s*2.436,z,.046,.839,1.377,8.25,0xd4d9d8,stone)
   B(x+s*2.436,z,.021,1.067,1.527,.532,0x657983,stone)
  }
  B(x,z,7.614,6.753,1.851,.596,post,cornice)
 }
}

// 分区图以南排和西侧一段共同标示行政办公区。参考施工全景与沙盘，
// 南翼压到回廊檐线下。在连桥下面留出穿堂，两层挑空、窗格和室内均为估画。
function administrativeCourt(){
 const ash=0x364651,coal=0x23333e,tintC=0x3b5868,fog=0xaabad0,silver=0xb5c0c2
 const white=0xe5e8e4,bone=0xecece2,stoneC=0xb2b5af,brickC=0x9c5844,goldC=0xffe4ac
 rect(-139.058,83.007,20.991,6.329,'#dcd5c9',0,.42)
 rect(-139.389,114.511,6.817,12.41,'#d4d0c1',0,.38)
 for(let s of duo)rect(-139.389+s*3.134,114.412,.24,11.641,'#aaa9a1')
 for(let j=0;j<4;j++)rect(-139.389,111.106+j*2.319,5.611,.111,'#b0aea6')
 rect(-155.196,111.127,27.417,3.139,'#d0cfc1',0,.376)
 rect(-121.243,108.987,11.626,1.933,'#d0cfc1',0,.409)
 at(-139,97,PI,()=>{
  cover(0,0,51,25)
  // 两端向内收，避开西南树院的树冠。南立面只在对应架空连桥的开间外挑。
  const outer=23.059,inner=7.326,wide=outer-inner
  for(let s of duo){
   const x=s*(outer+inner)/2
   B(x,1.284,.026,wide,20.307,.442,stoneC,stone)
   B(x,1.181,.413,wide-.49,19.921,4.053,tintC,curtain,.279)
   for(let t of duo)for(let j=-2;j<=2;j++){
    const v=1.18+9.981*t
    B(x+j*3.413,v,.424,.129,.212,4.052,silver)
    if(!j)B(x,v,3.27,wide-.18,.204,.19,silver)
   }
   for(let k=0;k<3;k++){
    const y=4.49+k*4.284
    B(x,1.217,y,wide-.33,21.169,4.292,coal)
    B(x,1.195,y-.161,wide+.263,21.984,.449,ash,cornice)
    for(let t of duo){
     const v=1.214+t*10.784,n=t>0?7:6
     B(x,v,y+.203,wide-.201,.698,3.767,tintC,curtain,.221+((s*3+k*2-t+7)%5)*.093)
     B(x,v+t*.311,y+.149,wide+.168,.742,.341,silver,6)
     B(x,v+t*.377,y+2.974,wide-.173,.178,.122,silver)
     for(let j=1;j<n;j++)B(x+(j/n-.5)*wide,v+t*.337,y+.318,.127,.214,3.763,ash)
    }
    B(s*(outer-.174),1.139,y+.251,.629,20.948,3.692,0x455d67,curtain,.267+k*.12)
    B(s*(outer+.041),1.133,y+.215,.47,21.746,.216,white,cornice)
    B(s*(outer+.123),1.121,y+3.074,.276,20.759,.128,silver)
   }
   // 细竖框压在连窗前。两片深墙贯穿上下，位置对照回廊和南面横桥。
   for(let j=0;j<=6;j++)B(s*(outer+.211),10.977-j*3.203,.387,.647,.184,16.83,silver)
   for(let x1 of [inner+.095,outer-.52]){
    B(s*x1,1.273,.058,1.269,22.588,17.347,ash,stone)
    for(let t of duo)B(s*x1,1.291+t*11.36,.056,.776,.238,17.217,0x5b6871,screenWall)
   }
   for(let j=0;j<5;j++)B(x+(j-2)*2.64,12.379,4.706,.173,.392,12.313,white)
   for(let j=0;j<4;j++){
    const z=-5.572+4.412*j
    B(s*22.864,z,.014,.682,.694,4.473,white,stone)
    B(s*22.854,z,.014,.776,.773,.451,ash,stone)
   }
   B(x,1.187,17.161,wide+.434,22.757,.637,white,cornice)
   B(x,1.179,17.798,wide+.219,22.251,.201,0x9ca2a0,roof)
  }

  // 北口对着院子，南口正接新材料实验楼的连桥。两侧玻璃和砖墙内退，
  // 门中间连续留空，抬头能见到二层栏板和窗楣。
  B(0,0,.013,14.713,23.238,.296,0xc2bfb6,stone)
  for(let t of duo){
   at(0,11.604*t,t>0?0:PI,()=>steps(10.479,2.32,.31,3,0xd4d2c9))
   B(0,11.417*t,.299,10.946,.192,.022,0x898e8a)
   B(0,11.973*t,8.212,14.521,1.611,.481,white,cornice)
   B(0,10.323*t,4.338,13.968,4.386,.263,0x434e54,6)
   B(0,12.396*t,4.259,14.033,.481,.216,white,6)
   B(0,11.651*t,4.165,5.592,.197,.179,goldC,bulb,.786)
   B(0,8.847*t,3.789,11.974,.449,.523,silver,6)
   B(0,8.859*t,4.418,11.786,.238,3.891,0x375767,curtain,.384)
   for(let j=-3;j<=3;j++)B(j*1.876,t*8.859,4.409,.129,.439,3.819,ash)
   for(let s of duo){
    B(4.238*s,8.88*t,.302,3.927,.259,3.506,0x38596a,curtain,.297)
    B(2.477*s,8.894*t,.314,.231,.389,3.519,silver)
    B(3.922*s,8.884*t,.296,.133,.337,3.526,silver)
    B(5.797*s,8.858*t,.296,.549,.63,8.062,ash)
    B(4.084*s,8.888*t,2.034,3.346,.317,.107,0xd8c395)
    B(6.558*s,11.686*t,.017,.88,.918,8.649,white,stone)
    B(6.556*s,11.687*t,.017,.99,1.006,.47,0x586269,stone)
    B(6.548*s,11.463*t,8.449,.662,2.853,9.127,ash,stone)
   }
  }
  B(0,0,8.224,13.747,23.774,.497,0xc9cac5,6)
  for(let s of duo){
   B(s*5.611,0,4.09,2.934,17.439,.537,bone,cornice)
   B(s*6.361,-.038,.306,.689,17.439,3.86,brickC,fired)
   B(s*5.931,-.021,4.523,1.176,17.563,3.791,tintC,curtain,.261)
   B(s*4.229,0,4.463,.371,17.377,.651,white,stone)
   B(s*4.181,0,5.112,.196,17.302,.721,0x75858b,screenWall)
   B(s*4.172,0,5.821,.221,17.351,.108,white,6)
   for(let j=-2;j<=2;j++){
    const z=j*3.887
    B(s*4.154,z,4.827,.232,.101,1.055,silver)
    B(s*5.347,z,4.612,.145,.163,3.786,silver)
    B(s*4.739,z,3.994,.466,1.688,.118,goldC,bulb,.729)
   }
   B(s*2.411,0,.297,.151,22.451,.049,0x77818a,stone)
   for(let z of [-6.124,6.124]){
    B(s*5.66,z,.315,.653,.635,3.81,silver,stone)
    B(s*5.714,z,.314,.781,.811,.637,ash,stone)
   }
  }
  for(let j=-3;j<=3;j++){
   B(0,j*2.442,8.055,8.128,.207,.172,ash,cornice)
   if(j%2)B(0,j*2.442,7.952,3.131,.371,.113,0xffedcc,bulb,.829)
   B(0,j*2.446,.292,4.551,.074,.035,0x979d9b)
  }
  // 靠墙等候座与低台都在主通路之外。
  for(let z of [-2.065,2.065]){
   B(-5.297,z,.32,1.208,3.571,.458,ash,6)
   for(let j=-1;j<=1;j++)B(-5.229+j*.414,z,.763,.376,3.739,.159,0xb87c52,6)
   B(-5.756,z,.874,.179,3.669,.827,0x945f43,6)
  }
  B(4.198,.016,.304,1.036,7.339,1.186,0x9b7250,stone)
  B(4.163,.021,1.482,1.369,7.529,.155,white,cornice)
  B(5.943,.041,2.976,.144,6.684,.174,0xf0d193,6)
  for(let s of duo){
   B(4.364,2.251*s,1.608,.61,.725,.129,ash,6)
   B(4.416,2.254*s,1.738,.169,.924,.792,coal)
   B(4.296,2.248*s,1.769,.08,.816,.688,0x718c9b,curtain,.271)
  }
  // 上层相接的玻璃短翼朝南伸出接桥。屋盖留两条采光槽和检修带。
  B(0,-.034,8.578,13.817,24.437,8.995,ash)
  for(let k=0;k<2;k++)for(let s of duo){
   const y=8.609+4.276*k,z=s*12.251
   B(0,z,y,12.642,.44,4.105,tintC,curtain,.41+k*.222)
   B(0,z+s*.139,y+.071,12.407,.397,.406,silver,6)
   B(0,z+s*.228,y+3.336,12.428,.19,.122,silver)
   for(let j=-3;j<=3;j++)B(j*1.627,z+s*.243,y,.133,.194,4.187,ash)
  }
  B(0,-.023,17.208,14.602,25.493,.612,white,cornice)
  B(0,-.021,17.817,14.281,25.116,.194,0x9ca3a5,roof)
  for(let s of duo){
   B(s*22.883,1.201,17.949,.431,22.386,.514,white,6)
   B(s*11.471,-9.873,17.968,21.928,.408,.41,white,6)
   B(s*13.308,-.491,17.988,6.328,14.473,.318,0x54616a,screenWall)
   for(let j=0;j<7;j++)B(s*13.305,-6.57+j*2.048,18.284,6.539,.176,.208,white,6)
   B(s*19.522,2.416,17.979,2.419,13.391,.328,0x808d92,screenWall)
  }
  B(0,-12.294,17.941,14.546,.437,.464,white,6)
  B(0,.407,18.001,7.36,14.998,1.488,ash,screenWall)
  B(0,.406,19.473,7.689,15.341,.289,bone,cornice)
 })

 // 西翼沿院墙折回。把竖片和肩部百叶收在顶棚下，西侧入口让出桥底步道。
 at(-164.715,33.45,-H,()=>{
  cover(0,0,43.285,13.654)
  B(0,-.657,.021,42.274,11.636,.316,stoneC,stone)
  B(0,-.681,.329,41.815,10.691,4.873,tintC,curtain,.274)
  for(let s of duo){
   for(let x of [-19.23,-11.83,-6.24,6.24,11.83,19.23]){
    B(x,s*6.226,0,.562,.628,5.432,white,stone)
    B(x,s*6.226,0,.637,.724,.417,ash,stone)
   }
   B(s*13.18,4.789,3.577,13.748,.242,.143,silver)
   for(let j=0;j<6;j++)B(s*(7.821+j*2.093),4.793,.338,.127,.263,4.697,silver)
   B(s*18.483,4.914,.342,2.431,.637,4.852,brickC,fired)
  }
  at(1.109,4.886,0,()=>{
   at(0,0,0,()=>gateGlass(8.46,3.727,.342,0x30414f,silver,6),.331)
   at(0,.24,0,()=>steps(10.77,2.899,.359,3))
   B(0,1.837,4.114,12.753,4.577,.431,white,cornice)
   B(0,1.409,4.009,6.641,.327,.116,0xffe8b9,bulb,.725)
  })
  for(let j=0;j<3;j++){
   const y=5.185+4.294*j
   B(0,0,y,42.498,12.722,4.269,0x395065,curtain,.61-j*.17)
   B(0,0,y-.221,43.245,13.463,.76,white,cornice)
   B(0,0,y+.552,43.105,13.248,.25,0x89949d,cornice)
   B(0,0,y+3.38,42.775,13.04,.13,silver)
   for(let s of duo)B(s*20.26,0,y-.08,2.51,13.159,4.248,ash,stone)
  }
  lineOf(21,39.808,(x,s,i)=>B(x,6.598,5.301,i%3===0?.363:.157,.787,12.721,i%3===0?white:ash))
  B(0,0,18.044,43.533,14.194,.303,white,cornice)
 })
}

function foldedFrames(w,d,h,dir,profile){
 const sDir=dir<0?-1:1,prof=profile===1?1:profile===2?2:0
 const hw=w*.5,hd=d*.5
 const darkWall=0x464e58,darkShade=0x3a424b,louverDark=0x303740
 const whiteTrim=0xedf0f2,silverCore=0xdce1e5,silverMid=0xcbd2d8
 const mechCol=0xd6dce0,mechCap=0xc2c9cf,curbCol=0xcfd4d6
 const grassCol=0x7aa94c,hedgeCol=0x5f8f3f,glassCol=0x43677d

 function planter(x,z,len,dep,withHedge){
  B(x,z,h+.02,len,dep,.42,curbCol,cornice)
  B(x,z,h+.44,max(.4,len-.52),max(.4,dep-.52),.16,grassCol,pine)
  if(withHedge&&len>2.4&&dep>1.5){
   B(x,z+(z<0?-dep*.18:dep*.18),h+.60,len-1.40,.58,.24,hedgeCol,pine)
  }
 }

 cover(sDir*(hw+.72),-1.5,1.56,5.12)
 B(sDir*(hw+.658),-3.50,0,1.484,.96,h+3.54,darkWall,wall)
 B(sDir*(hw+.658),.50,0,1.484,.96,h+3.40,darkWall,wall)
 // 双板间内凹竖向深色格栅与顶部封口横梁
 B(sDir*(hw+.386),-1.50,.02,.918,3.107,h+2.68,louverDark,screenWall)
 B(sDir*(hw+.52),-1.50,h+2.72,.96,3.00,.68,darkShade,cornice)
 // 将+z侧屋面反折梁（z=+3.2）折转衔接至+z竖向剪力板
 B(sDir*(hw+.52),2.30,h+2.25,.96,2.60,1.15,darkWall,wall)
 // 竖向双板及转折横梁顶面白色收边（最高处 h+3.70，与屋面大梁顶盖留 0.02 防闪烁）
 B(sDir*(hw+.72),-3.50,h+3.54,1.42,1.04,.16,whiteTrim,roof)
 B(sDir*(hw+.72),.50,h+3.40,1.42,1.04,.16,whiteTrim,roof)
 B(sDir*(hw+.52),2.34,h+3.40,.98,2.60,.16,whiteTrim,roof)

 const span=max(12,w-9.20)
 const mechRatio=prof===1?.44:prof===2?.48:.50
 const u0=-hw+7.20,mechW=span*mechRatio,mechU=u0+mechW*.5,u1=u0+mechW
 const gapW=max(2.8,span*.14),gapU=u1+gapW*.5,u2=u1+gapW
 const beamL=w-5.166,beamCx=sDir*2.603
 for(let s of duo){
  const bz=s*3.20,topH=s<0?1.39:1.25
  // 上部连续深灰反折大梁与白色顶收边
  B(beamCx,bz,h+2.15,beamL,.80,topH,darkWall,wall)
  B(beamCx,bz,h+2.15+topH,beamL,.90,.16,whiteTrim,roof)
  // 反折端落地腿、中间立柱与端头锚固墙脚
  B(-sDir*(hw-6.00),bz,h+.02,1.56,.78,2.13,darkWall,wall)
  B(sDir*gapU,bz,h+.02,1.24,.78,2.13,darkShade,wall)
  B(sDir*(hw-1.12),bz,h+.02,2.16,.78,2.13,darkWall,wall)
 }
 // 双梁间横向系梁（位于反折端及中跨通道上方）
 B(-sDir*(hw-6.00),0,h+2.70,.96,5.56,.68,darkShade,cornice)
 B(sDir*gapU,0,h+2.70,.96,5.56,.68,darkShade,cornice)

 const coreW=4.38,xCore=-sDir*(hw-2.25)
 const coreD=min(d-5.4,max(8.6,d*(prof===2?.52:.48)))
 const zCore=prof===1?.8:.4
 const coreH=prof===2?3.16:prof===1?2.86:3.04
 B(xCore,zCore,h+.02,coreW,coreD,coreH,silverCore,wall)
 B(xCore,zCore,h+.02+coreH,coreW+.28,coreD+.28,.20,whiteTrim,roof)
 // 外山墙浅凹横百叶、内屋面玻璃窗带、朝内院百叶与侧低矮出入口
 B(-sDir*(hw-.02),zCore,h+coreH-.72,.08,coreD-.80,.36,louverDark,screenWall)
 B(-sDir*(hw-4.49),zCore,h+.65,.10,coreD*.62,coreH-1.25,0x3b5568,curtain,.35)
 B(xCore,zCore+coreD*.5+.05,h+.65,2.60,.10,coreH-1.25,0x3a434d,screenWall)
 B(xCore,zCore-coreD*.5-.66,h+.02,3.20,1.28,1.62,silverMid,cornice)

 const mechH=prof===1?2.18:prof===2?2.45:2.38
 B(sDir*mechU,0,h+.02,mechW,5.04,mechH,mechCol,wall)
 B(sDir*mechU,0,h+.02+mechH,mechW+.36,5.36,.18,mechCap,roof)
 for(let s of duo){
  B(sDir*mechU,s*2.58,h+.55,mechW*.78,.12,mechH-.95,0x49545f,screenWall)
 }
 // 设备百叶格栅区（位于朝向竖向双板一侧的中轴空档）
 const u3=hw-2.60,eqW=max(3.8,u3-u2-.20),eqU=u2+.20+eqW*.5
 B(sDir*eqU,0,h+.02,eqW,4.56,1.65,0x7c8690,screenWall)
 B(sDir*eqU,0,h+1.67,eqW+.18,4.76,.14,silverMid,cornice)
 B(sDir*eqU,0,h+1.81,max(1.2,eqW-1.0),3.20,.24,0x535c66,roof)
 // 中跨维修走道两侧成对空调外机
 for(let s of duo){
  B(sDir*gapU,s*1.25,h+.02,1.50,1.05,1.08,0xe3e5e2,condenser)
 }

 const flank=hd-4.11
 const pD1=min(4.0,max(2.1,flank*.56)),pZ1=-(hd-.96-pD1*.5)
 const pD2=min(2.9,max(1.8,flank*.44)),pZ2=hd-.96-pD2*.5
 const pL1=max(10,w-7.80),pX1=sDir*2.10
 // 外侧（-z）连续窄长绿植槽
 planter(pX1,pZ1,pL1,pD1,true)
 // 内院侧（+z）绿植槽及屋顶天窗/格栅花架（随 profile 区分）
 if(prof===1){
  // 办公楼：单段长绿植槽 + 屋顶格栅遮阳廊架
  const gLen=pL1*.65,pLen=pL1*.25
  const gU=-hw+6.0+pL1-gLen*.5,tU=-hw+6.0+pLen*.5
  planter(sDir*gU,pZ2,gLen,pD2,true)
  for(let s of duo)B(sDir*(tU+s*(pLen*.5-.22)),pZ2,h+.02,.28,pD2-.20,2.28,darkShade,wall)
  B(sDir*tU,pZ2,h+2.30,pLen+.16,pD2+.10,.16,0x59646f,screenWall)
 }else{
  // 实验楼/创新学院楼：两段绿植槽夹采光天窗
  const split=prof===2?.56:.44,skyW=prof===2?min(6.4,pL1*.22):min(4.8,pL1*.16)
  const wA=(pL1-skyW-2.4)*split,wB=(pL1-skyW-2.4)*(1-split)
  const aU=-hw+6.0+wA*.5,skyU=-hw+6.0+wA+1.2+skyW*.5,bU=-hw+6.0+pL1-wB*.5
  planter(sDir*aU,pZ2,wA,pD2,false)
  planter(sDir*bU,pZ2,wB,pD2,false)
  B(sDir*skyU,pZ2,h+.02,skyW,pD2-.16,.54,curbCol,cornice)
  B(sDir*skyU,pZ2,h+.56,skyW-.40,pD2-.56,.18,glassCol,curtain,.42)
 }

 B(0,hd-.14,h+.02,w+.16,.44,.62,whiteTrim,cornice)
 B(0,-(hd-.14),h+.02,w+.16,.44,.62,whiteTrim,cornice)
 const edgeZ=hd-.38
 const dLen1=edgeZ-4.06,dLen2=edgeZ-3.66
 if(dLen1>.3)B(sDir*(hw-.22),-(edgeZ+4.06)*.5,h+.02,.40,dLen1,.62,whiteTrim,cornice)
 if(dLen2>.3)B(sDir*(hw-.22),(edgeZ+3.66)*.5,h+.02,.40,dLen2,.62,whiteTrim,cornice)
 const cMin=zCore-coreD*.5-1.34,cMax=zCore+coreD*.5+.18
 const oLen1=edgeZ+cMin,oLen2=edgeZ-cMax
 if(oLen1>.3)B(-sDir*(hw-.22),(-edgeZ+cMin)*.5,h+.02,.40,oLen1,.62,whiteTrim,cornice)
 if(oLen2>.3)B(-sDir*(hw-.22),(edgeZ+cMax)*.5,h+.02,.40,oLen2,.62,whiteTrim,cornice)
}

// Keep each entrance visible from its lane. For the L-shaped double
// height lobbies, pave to the recessed doors at the end of the wing.
// 竣工近照里，学院楼深色窗墙前是有支护的幼树、窄铺面和深蓝白色立牌。
// 近照没有给出楼名。下列沿西侧组团的布置是同类细部参照，保留两条穿廊口。
function wuWestFacultyGardens(){
 const saved=seed
 function strip(x,a,b,w){
  const main=(a+b)*.5,n=round((b-a)/4.278)
  rect(x,main,w,b-a,'#94b76a',0,.513)
  for(let s of duo){
   let v=x+s*(w*.5-.108)
   rect(v,main,.214,b-a,'#b9bbae')
   B(v,main,.013,.163,b-a-.117,.117,0xbfc1b7,stone)
  }
  rect(x+w*.5+1.229,main,2.441,b-a,'#d6d1c4')
  for(let i=1;i<n;i++)rect(x+w*.5+1.236,a+(b-a)*i/n,2.068,.127,'#b7b5aa')
 }
 strip(-193.414,-47.296,-39.539,3.436)
 strip(-193.414,-31.453,-14.335,3.436)
 strip(-191.961,13.917,31.215,3.241)
 strip(-191.961,40.383,50.061,3.241)
 for(let [z,h,c]of [[-43.916,7.448,.386],[-27.324,8.077,.44],[-17.394,7.651,.723],[17.214,7.414,.276],[26.523,8.278,.587],[45.678,8.057,.421]]){
  let x=z<0?-193.422:-191.947
  rect(x,z,1.359,1.44,'#8e986b',0,.38)
  wuBracedTree(x,z,h,c,true)
 }
 // 深蓝、白、砖红三段的窄立标与照片一致。无可辨别的楼名，不造字。
 at(-194.786,-59.01,H-.143,()=>{
  B(0,0,.006,.944,.475,.123,0xabafb1,stone)
  B(0,0,.129,.834,.239,2.498,0x293b57)
  B(0,.005,.812,.847,.255,1.361,0xf1f2eb,stone)
  B(0,0,.723,.838,.263,.083,0xeff1e8)
  B(0,0,2.621,.899,.29,.049,0x576776,cornice)
  for(let s of duo){
   B(-s*.142,s*.136,2.266,.161,.074,.191,0xb55238)
   B(s*.114,s*.136,2.289,.191,.067,.105,0xecead8)
   B(-s*.066,s*.14,1.849,.439,.035,.031,0xa3a7a1)
  }
 })
 // 支路与两侧教学楼不同宽，东侧台阶后退，在转角前分开。
 for(let [x,z,w,d]of [[-196.132,-36.863,2.327,45.863],[-194.216,37.003,1.897,46.359],[-188.801,-34.707,1.717,46.293],[-187.498,36.294,1.77,45.994]]){
  rect(x,z,w,d,'#d1cdbf')
 }
 for(let [x,z]of [[-197.891,-24.633],[-195.284,21.165]]){
  B(x,z,.002,.257,.236,6.485,0x63757d)
  B(x,z,.022,.443,.455,.296,0x495963,stone)
  B(x+.424,z,6.459,1.306,.327,.158,0x687579)
  B(x+.579,z,6.333,.936,.29,.128,0xffdeae,bulb,.763)
 }
 reserve(-192.716,-37.715,17.491,49.92)
 reserve(-191.064,37.613,14.446,53.278)
 seed=saved
}


// 书院南侧的北排学院楼。步道在门前折回，避开支架树和桥下入口。
function wuNorthFacultyWalk(){
 const limestone='#d8d6c9',gray='#a9afaa'
 const saved=seed
 for(let [l,r,z] of [[-241.812,-183.535,-146.93],[-176.294,-107.157,-146.968],[-89.167,-27.608,-144.786]]){
  const n=round((r-l)/5.889)
  rect((l+r)/2,z,r-l,1.942,limestone)
  for(let i=1;i<n;i++)rect(l+(r-l)*i/n,z,.094,1.894,gray)
  for(let s of duo)rect((l+r)*.5,z+s*.849,r-l,.144,gray)
 }
 // 转角与横向道路保持相通。弧线图中的林荫压缩为两片新栽乔木。
 for(let [x,z]of [[-184.164,-146.762],[-176.171,-146.909],[-107.641,-146.941],[-89.437,-144.77],[-26.977,-144.78]]){
  rect(x,z,2.433,3.546,limestone,0,.43)
 }
 for(let [x,z,h,c]of [[-245.123,-142.439,6.631,.384],[-170.891,-145.34,5.598,.514],[-126.639,-145.32,6.382,.249],[-80.411,-142.927,6.263,.628],[-31.15,-143.379,5.839,.359]]){
  rect(x,z,1.455,1.321,'#95b369',0,.264)
  wuBracedTree(x,z,h,c,false,x===-31.15?.511:.813)
 }
 // 南门台阶前的平铺接两处连桥。支撑与灯退在入口线外。
 seed=saved
 for(let [x,z,w]of [[-128.2,-119.809,15.92],[-53.013,-119.054,16.628],[-211,-119.921,15.73]]){
  for(let s of duo){
   const u=x+s*w*.5
   B(u,z,.032,.314,.306,.849,0x3d4b54)
   B(u,z,.884,.297,.289,.241,0xffe6ba,bulb,.719)
   B(u,z,1.125,.344,.346,.093,0x4d5a61)
   rect(u,z,1.095,2.271,'#bcbdb4',0,.297)
  }
 }
}

function westApproaches(){
 const stoneWalk='#d2cbbd',batten='#b5b7b0'
 const lead=(x,z,a,d,w,depth=4.47)=>{
  at(x,z,a,()=>{
   const pad=(u,v,l,b,c,r=0)=>rect(...dot(u,v),l,b,c,a,r)
   reserve(...dot(0,d*.5),w+5.07,d+3.71,a)
   pad(0,d*.5,w*.65,d,stoneWalk)
   pad(0,depth*.435,w,depth,stoneWalk,.42)
   for(let s of duo){
    pad(s*(w*.5-.361),depth*.435,.25,depth-.375,batten)
    if(d>depth+1)pad(s*w*.296,depth*.5+d*.5,.245,d-depth,batten)
   }
   if(d>10){
    for(let t=5;t<d;t+=3.26)pad(0,t,w*.547,.157,batten)
    for(let s of duo){
     B(s*(w*.5-.34),depth+.63,.02,.387,.387,.86,0x3a4950)
     B(s*(w*.5-.34),depth+.63,.88,.361,.361,.27,0xffe9bf,bulb,.85)
    }
   }
  })
 }
 lead(-211,-124,0,7.91,13.156)
 lead(-128.2,-124,0,7.91,12.159)
 lead(-53,-122.55,0,6.46,13.4)
 lead(-199.5,-53.09,H,16.58,11.48)
 lead(-196.5,56.57,H,13.58,11.74)
 lead(-211,126,PI,2.97,12.94,3.1)
 lead(-120.2,127,PI,3.97,11.76,4.14)
 lead(-73.2,127.5,PI,4.435,11.96,4.586)
 lead(-7,112,-H,12.585,12.786)
 lead(-5.5,39,-H,14.09,13.143)
 lead(-6,-36,-H,13.59,13.343)
 // Two paved walks run between the supports of the long trussed bridges.
 for(let [x,z,d] of [[-210.94,-89.936,60.2],[-208.14,93.578,61.043]]){
  reserve(x,z,9.2,d)
  reserve(x+5,z,15.6,d-14.3)
  const gaps=z<0?[[-111.89,-69.174],[-62.819,-61.925]]:[[65.931,72.8],[79.19,118.895]]
  for(let [a,b] of gaps){
   rect(x,(a+b)*.5,3.531,b-a,stoneWalk)
   for(let s of duo)rect(x+s*1.558,(a+b)*.5,.158,b-a-.213,batten)
  }
 }
 for(let [x,z,w,d] of [[-185,-35.52,29.7,12.4],[-183.2,36.11,27.45,12.45],[-20,-29.663,29.25,11.96],[-19.6,32.32,28.95,12.13],[-151,-114,11.52,18.6],[-211,-116,21.81,22.2],[-138,121,11.67,17.89],[-61,118.55,11.82,18.1],[-18,137,27.17,11.34],[5.2,75,11.79,21.17],[-178,135,21,10.5]])reserve(x,z,w,d)
 rect(-189.93,36.11,13.47,5.856,stoneWalk)
 rect(-173.76,36.11,6.778,5.856,stoneWalk)
 rect(-30.445,-29.663,8.164,5.733,stoneWalk)
 rect(-30.445,32.32,8.164,5.733,stoneWalk)
}

// 朝北的银色挑檐在西端折返。按验收近照留一段低坡外檐，再抬高到设备屏下沿。
function silverDiningCanopy(){
 const white=0xd5dfe6,edge=0xe6edf2,iron=0x637380
 const low=16.543,mid=16.873,top=18.242
 const a=[[-5.439,low,15.392],[34.616,low,15.392],[34.616,low,-10.467]]
 const b=[[-3.914,mid,12.353],[31.806,mid,12.353],[31.806,mid,-10.467]]
 const c=[[-2.531,top,4.455],[25.178,top,4.455],[25.178,top,-10.467]]
 function fold(poly,col){
  const form=poly.map(([x,y,z])=>{let [u,v]=dot(x,z);return [u,y+Y,v]})
  const [p,q,r]=form.map(t=>new T.Vector3(...t))
  const n=q.sub(p).cross(r.sub(p)).normalize()
  if(n.y<0)n.negate()
  face(form,[n.x,n.y,n.z],col,roof)
 }
 function seam(p,q,w,col){
  overheadBar(p[0],p[2],p[1],q[0],q[2],q[1],w,col)
 }
 const on=(p,q,t)=>p.map((x,i)=>lerp(x,q[i],t))
 // 檐底避开屋顶设备平台。两根长柱在低一层平台起柱。
 B(14.587,9.894,16.217,39.927,10.941,.249,iron,6)
 B(29.912,-3.017,16.211,9.352,14.835,.262,iron,6)
 B(14.588,15.304,16.354,40.214,.317,.224,edge,6)
 B(34.528,2.435,16.354,.318,25.926,.221,edge,6)
 for(let x of [-2.463,5.24,12.943,20.625,28.318]){
  B(x,11.327,16.102,1.633,.873,.152,0xb6c2c6,6)
  B(x,13.523,16.145,1.035,.514,.113,0xffecc5,bulb,.776)
 }
 for(let j=0;j<2;j++){
  fold([a[j],a[j+1],b[j+1],b[j]],j?0xb3c2cd:0xc4d1db)
  fold([b[j],b[j+1],c[j+1],c[j]],j?0x9daeba:0xb4c2ce)
  seam(b[j],b[j+1],.127,white)
  seam(c[j],c[j+1],.147,edge)
  seam(a[j],b[j],.149,edge)
  seam(b[j],c[j],.149,white)
  const n=j?9:17
  for(let i=1;i<n;i++){
   seam(on(b[j],b[j+1],i/n),on(c[j],c[j+1],i/n),.057,white)
  }
 }
 // 盖住两处坡顶侧边。只有自由端需要浅色封板。
 for(let j of [0,2]){
  if(j===2){seam(a[j],b[j],.132,white);seam(b[j],c[j],.132,white)}
  for(let [p,q] of [[a[j],b[j]],[b[j],c[j]]]){
   const n=ceil(hypot(q[0]-p[0],q[2]-p[2])/.53)
   for(let i=0;i<n;i++){
    let t=on(p,q,i/n),u=on(p,q,(i+1)/n)
    stroke(t[0],t[2],u[0],u[2],16.453,.091,(t[1]+u[1])/2-16.453,0x94a5b3,6)
   }
  }
 }
}

// 北面书院路桥，参照竣工照的白栏、细立杆和双白线。两端与校道同高。
// 南桥在校方设计图上留浅色边条，按入校道路的斜率和河道中心校正。
function wuCampusBridge(x,z,a,width,full){
 const saved=seed,span=23.345,white=0xe3e4db,stoneC=0xb5b5ab
 const q=width*.5-.081
 reserve(x,z,width+1.785,span+1.21,a)
 rect(x,z,width,span,full?'#6d737c':'#90918f',a)
 at(x,z,a,()=>{
  for(let s of duo){
   let x=s*(q+.224)
   B(x,0,.005,.394,span,.176,stoneC,stone)
   B(x,0,.179,.327,span,.112,white,6)
   B(x,0,1.228,.229,span+.204,.145,white,6)
   for(let j=-4;j<=4;j++){
    const end=abs(j)===4,u=j*span/8
    B(x,u,.218,end?.337:.213,end?.358:.197,end?1.204:1.037,0xd1d4ce,6)
    if(end)B(x,u,1.373,.411,.456,.171,white,stone)
    if(j===4)continue
    for(let k=1;k<5;k++)B(x,u+k*span/40,.283,.109,.108,.962,white,6)
   }
   rect(...dot(s*.117,0),.097,span,'#e2e0cc',A)
   rect(...dot(s*(q-.858),0),1.328,span,'#bebfb8',A)
   rect(...dot(s*(q-1.531),0),.146,span,'#e9e8e4',A)
   if(full)for(let j=-2;j<=2;j++)rect(...dot(s*2.214,j*4.713),.125,2.479,'#deded7',A)
  }
 })
 seed=saved
}
// 河湾南侧的空草坪。原手绘留白，西北实景与施工影像里均没有内塘。
function wuNorthMeadow(){
 const z=-216.434,x=-50.571
 reserve(x,z,85.998,69.056)
 rect(x,z,78.743,62.975,'#acc869',0,22.177)
 for(let i=0;i<32;i++){
  const a=ran()*TAU,r=sqrt(ran())*.94,u=x+36.6*r*cos(a),v=z+29*r*sin(a),w=vary(2.522,7.061)
  rect(u,v,w*1.471,w*.534,pick(['#a5c4658c','#b7ce728f','#a8c7656f']),.025,.494)
  if(ran()<.3)rect(u+.66,v-.42,w*.434,.767,pick(['#c0d7796e','#d5de8767']),-.045,.172)
 }
}

function wuNorthernQuay(){
 const saved=seed
 wuCampusBridge(-117.448,-322.226,.03389,12.05,true)
 wuCampusBridge(-78.115,193.729,.134114,10,false)
 // 河道南岸的草坡和矮篱避开下桥处，北侧短步道顺岸线延伸。
 hedge(-219.757,-317.13,-158.42,-312.212,.874,.926,0x658c38)
 hedge(-108.068,-310.358,10.6,-315.675,.913,.912,0x709346)
 for(let i=0;i<7;i++)wuBracedTree(-219.31+i*8.723,-313.319+i*.528,7.932+i%3,.38+.036*i)
 for(let i=0;i<13;i++)wuBracedTree(-103.857+i*9.365,-308.343-i*.419,8.319+i%4,.29+.031*i)
 row(-157,-343.728,-59,-348.014,9.5,14)
 seed=saved
}


function wuGrandCanalBank(){
 const old=seed
 const ps=[[328.704,-231.53],[330.12,-139],[335,91],[340.953,304.466]]
 for(let i=1;i<ps.length;i++){
  let [x,z]=ps[i-1],[u,v]=ps[i],n=round(hypot(x-u,z-v)/24.194)
  stroke(x-23.47,z,u-23.47,v,0,.757,.34,0xbcb9a8,stone)
  stroke(x-23.47,z,u-23.47,v,.337,.842,.087,0xe3dcca,stone)
  // 间断的浓绿树篱。留出几处向水面敞开的间隙。
  for(let j=0;j<n;j++){
   const a=(j+(j%3===2?.098:.014))/n,b=(j+(j%3===1?.874:.994))/n
   const x0=lerp(x,u,a)-24.761,z0=lerp(z,v,a),x1=lerp(x,u,b)-24.761,z1=lerp(z,v,b)
   hedge(x0,z0,x1,z1,1.408,1.087+(j%3)*.169,j%2?0x598442:0x4e783f)
  }
 }
 for(let z of [-225,117,175,302]){
  for(let i=-3;i<=3;i++)rect(298.286+i*.656,z,.267,1.873,'#eee8d4')
 }
 seed=old
}
