// Tiancizhuang. Gate, terraces and arcades seen from both sides of the street.
// 北侧小石狮、西侧青砖门房和靠日新楼的玻璃橱窗。
function gateDetails(){
 for(let s of duo)at(8.443*s,.986,-s*.418,()=>sudaStoneLion(s))
 at(11.367,-2.357,0,alumniGateBooth)
 // 北门外靠西的宣传栏，由多个有顶的橱窗串接。
 for(let j=0;j<4;j++)at(17.848+j*5.49,.062,0,()=>{
  const lead=0x868178,frame=0xcebeaa
  for(let s of duo)B(s*2.46,0,0,.274,.542,3.211,frame,stone)
  B(0,.108,.222,5.478,.965,.234,lead,stone)
  B(0,.053,1.263,5.493,.661,2.489,0x827c73,stone)
  B(0,.039,1.201,5.503,.957,.186,frame,cornice)
  B(0,.141,3.644,5.518,1.294,.314,frame,cornice)
  B(0,.143,3.933,5.524,1.342,.129,lead,roof)
  for(let i=-2;i<=2;i++){
   let x=i*.947
   B(x,.439,1.508,.932,.147,1.945,0x315967)
   B(x,.529,1.663,.738,.049,1.614,[0x9b5146,0xe0cba1,0xbdd2cf,0x96babb,0xd3d8c9][(i+2+j)%5])
   B(x,.557,2.839,.661,.028,.272,i%2?0x529988:0xb06047)
   for(let k=0;k<3;k++)B(x,.558,1.897+k*.231,k===0?.337:.54,.032,.058,0x67737b)
  }
  for(let s of duo)for(let k=0;k<5;k++)B(s*(k+.483)*.326,0,4.038,.342,.554,.653*(1-(k*.215)**2),frame,stone)
 })
}

// Deep arch and broad white window openings of the library facing west.
function mainLibrary(){
 const red=0xbb6443,brickSide=0xb75c42,white=0xf7f2e8,trim=0xddcbb1,glass=0x497891
 const F=4.93,ht=20.49
 function stack(w,d,m,side=false){
  cover(0,0,w,d);B(0,0,0,w,d,ht,white,stone)
  B(0,0,0,w+.36,d+.42,.95,0xcbbca9,stone)
  edges(w,d,(l,i)=>{
   if(i%2)return
   lineOf(m,l-1.64,(x,dx,b)=>{
    let whole=(b%2===1)
    for(let j=0;j<4;j++){
     let y=.92+F*j
     B(x,.15,y+.35,dx-.79,.36,3.33,glass,sash,.14+((j*7+b*13)%11)/13)
     B(x,.27,y+.18,dx-.23,.57,.25,trim,6)
     if(!j&&i===0){
      at(x,.39,0,()=>vault(dx-.49,.86,.29,white,stone,5),y+2.85)
      at(x,.46,0,()=>archTrim(dx-.72,.76,.17,.32,0xd3c8b7,stone,6),y+2.87)
     }else B(x,.36,y+3.53,dx-.23,.56,.24,white,6)
    }
    if(whole)B(x-dx*.5,.35,.91,.94,.82,ht-.88,brickSide,fired)
   })
   B(0,.22,ht-.62,l+.46,.72,.41,milk,6)
  })
  terrace(w,d,ht,0xe2d3be,0x989996)
 }
 at(0,-22.9,PI,()=>stack(36,10.2,8))
 for(let s of duo){
  at(12.82*s,0,s*H,()=>stack(35.6,10.37,8,true))
  at(11.32*s,22.88,0,()=>stack(13.32,10.24,2))
  // Brick outer corners and paired piers frame the doorway.
  B(s*16.24,22.96,.84,3.65,11.64,19.92,red,fired)
  B(s*5.09,24.63,.85,1.47,8.4,19.92,red,fired)
  B(s*5.09,24.67,0,1.56,8.56,1.31,trim,stone)
 }
 lettering(16.21,28.804,14.1,'圖書館',6.68,1.93,0xffda81,true,false,true)
 cover(0,23.5,9,12)
 B(0,20.05,0,9.09,4.49,10.64,0x3c4548,stone)
 at(0,22.4,0,()=>gateGlass(7.73,4.39,.39,0x2c4147),.95)
 B(0,22.4,6.06,8.8,.42,3.71,0x284250,curtain,.26)
 B(0,23.65,5.19,9.28,2.96,.67,0xbaad96)
 verticalPiersAt()
 function verticalPiersAt(){
  at(0,25.05,0,()=>verticalPiers(8.88,17,5.72,1.22,.073,.105,0x3a3c36))
  B(0,25.07,6.91,9,.17,.14,0x524539)
 }
 B(0,22.86,10.58,9.53,10.31,ht-10.58,white,stone)
 at(0,22.85,0,()=>terrace(9.3,10.3,ht,0xe2d3be,0x989996))
 for(let j=0;j<2;j++){
  B(0,28.08,11.87+j*4.32,8.35,.31,3.04,glass,sash,.73-j*.33)
  B(0,28.31,11.74+j*4.32,8.73,.54,.22,trim,6)
 }
 // The dark opening sits behind the arch so its upper half is visible from below.
 at(0,25.11,0,()=>vault(8.68,4.38,6.3,0xdfd0bd,stone,13),6.24)
 for(let s of duo){
  B(s*4.11,25.48,.75,.68,5.94,5.62,trim,stone)
  for(let j of [1.02,5.84,6.19])B(s*4.11,26.11,j,.96,5.23,.27,0xcdb69c,stone)
  for(let t of [-.2,0,.2])B(s*4.11+t,28.54,1.3,.071,.11,4.51,0xbfaa90)
 }
 for(let k=0;k<3;k++)at(0,28.38+k*.117,0,()=>archTrim(7.46+.51*k,3.86+.23*k,.29,.31,k===1?0xd9c2a7:0xe4d4bb,stone,14),6.25)
 B(0,28.86,9.87,.96,.53,1.06,0xeedcc3,stone)
 B(0,26.02,8.41,.084,.084,2.26,ink)
 for(let j=0;j<9;j++){
  let a=j*TAU/9
  B(sin(a)*.88,26.02+cos(a)*.88,7.94,.26,.25,.44,0xffefbd,4,.27)
 }
 B(0,26.05,7.64,.6,.59,.97,0xffe8bc,4,.48)
 B(0,25.62,0,8.49,6.14,.85,0xc9bba7,stone)
 at(0,28.53,0,()=>steps(9.34,3.25,.84,5))
 // Aerial view of the raked eaves at the entrance and both returns.
 const tile=0x594845
 at(0,23.09,0,()=>hip(37.77,12.92,21.64,2.48,tile,.91,5))
 for(let s of duo){
  at(s*12.9,8.61,0,()=>hip(11.48,28.51,21.53,2.48,tile,.62,5))
  at(s*12.9,-11.34,0,()=>{
   B(0,0,21.01,9.84,11.4,.46,0x98a7a8,curtain,.48)
   for(let j=-3;j<=3;j++)B(j*1.42,0,21.46,.096,11.39,.106,0xc4ccc5,6)
   for(let j=-4;j<=4;j++)B(0,j*1.24,21.47,9.71,.108,.126,0xd2d4c7,6)
  })
 }
 B(0,-22.61,20.71,17.81,8.97,1.92,0xb0a398,stone)
 B(0,-22.61,22.59,18.27,9.62,.49,0x6f6a65,roof)
 for(let x of [-12,12])B(x,-22.69,20.71,3.01,5.62,.84,0x7d817c,18)
}

// Ganjiang Road. The dark granite slab lies on the science hall axis.
// Lanes on both sides stay open, including for walking and route finding.
function northMarker(){
 const cream=0xf1eee6,ash=0xb8b1a6,gran=0x302b2c
 at(0,0,PI,()=>{
  cover(0,0,15.72,3.47)
  B(0,0,0,15.44,2.019,.26,0x8d8379,stone)
  B(0,0,.233,14.29,1.48,2.97,gran,6)
  for(let i=-4;i<=4;i++){
   B(i*1.572,0,.26,1.557,1.538,2.927,i%2?0x312d2b:0x352e2a)
   B(i*1.572,0,3.18,1.555,1.559,.058,0x584f48,6)
  }
  for(let s of duo){
   B(7.26*s,0,.17,.793,1.83,3.38,ash,stone)
   B(7.26*s,0,3.512,.83,1.867,.086,0xddd3bf,6)
   B(7.26*s,-1.93,.27,.79,2.23,3.24,ash,stone)
   B(7.26*s,-1.93,3.49,.827,2.29,.074,cream,6)
   at(0,s*.794,s<0?PI:0,()=>{
    lettering(0,0,2.042,'苏州大学',10.237,1.625,0xc7a379,false,true,true)
    lettering(0,.006,.769,'SOOCHOW UNIVERSITY',5.425,.36,0xc1a37e)
   })
   // A curb and two shallow rows of flowers on each side of the wall.
   B(0,s*1.572,0,14.299,1.455,.294,0xc8beb1,stone)
   B(0,s*1.507,.283,13.76,1.293,.173,0x5b7438,2)
   for(let j=-14;j<=14;j++){
    let c=[0xef506b,0xb42b46,0xe53c58,0xff798a,0xc23c51][(j+15+s)%5]
    B(j*.466,s*(1.315+(j%2)*.121),.439,.5,.64,.168+(j%3)*.031,c,6)
   }
  }
  B(7.267,.951,2.924,1.023,.135,.628,0x203f6a)
  lettering(7.267,1.029,3.179,'333',.699,.339)
  for(let s of duo)at(s*17.43,-.2,0,()=>{
   cover(0,0,7.92,6.56)
   B(0,0,0,7.93,6.574,.229,0xc8c4b6,stone)
   B(0,0,.197,7.56,6.09,3.563,cream,stone)
   B(0,0,.117,7.65,6.17,.965,0xb6ab9d,stone)
   edges(7.57,6.11,(w,i)=>{
    let side=(s===1?3:1)===i
    B(0,.036,1.13,w-1.2,.18,1.84,0x445660,curtain,(i+.55)*.22)
    B(0,.102,1.01,w-1.08,.34,.155,cream,6)
    B(0,.102,3.057,w-.23,.36,.169,ash,6)
    for(let t of duo)B(t*w*.325,.156,.223,.203,.33,3.279,cream,6)
    if(side){
     B(.42,.229,.188,1.673,.281,2.97,0x495059,6)
     B(.42,.361,.325,1.48,.144,2.64,0x576976,sash,.47)
     B(.37,.666,.013,2.072,1.128,.166,ash,stone)
    }
   })
   B(0,0,3.447,8.98,7.33,.41,cream,6)
   B(0,0,3.84,9.13,7.44,.169,0x94988e,6)
   hip(8.94,7.34,4.538,1.257,0x979994,.998,6)
   B(-s*4.96,.45,0,.611,.588,1.299,0xceab4a,6)
   B(-s*4.96,.45,1.29,.668,.634,.317,0x544941,6)
   B(-s*4.96,.45,1.595,.44,.442,.177,0xfeeed3,4,.81)
   for(let j=0;j<6;j++)B(s*(4.483+j*2.56),.195,0,.28,.317,1.86,0x67686b,6)
   B(s*10.933,.195,.34,13.21,.232,1.397,0x696b69,25)
   B(s*10.933,.195,1.755,13.21,.24,.104,0x777970,6)
  })
 })
}

function cunAuditorium(){
 const clayRed=0xad5940,white=0xf6f4ed,frame=0x312d2a,limestone=0xd5d2c8,gl=0x24373c
 cover(0,0,32.45,54.96)
 // 观众厅和东侧高出一截的舞台分开。西端玻璃门退到拱廊深处。
 B(0,3.37,0,32.46,40.033,14.52,clayRed,fired)
 B(0,3.38,0,32.69,40.142,.91,0x978a7f,stone)
 B(0,25.134,8.913,32.46,3.684,5.607,clayRed,fired)
 B(0,25.138,8.725,26.08,3.737,.22,0x8f4733,stone)
 for(let s of duo){
  B(s*14.689,25.14,0,3.09,3.657,9.112,clayRed,fired)
  for(let y of [2.424,7.346]){
   B(s*13.11,24.842,y,.146,1.366,1.358,gl,27,.32)
   B(s*13.075,24.842,y-.11,.21,1.503,.114,limestone,6)
  }
  B(s*13.806,28.52,.17,.449,3.96,1.176,0xb1a096,stone)
  B(s*13.806,28.518,1.346,.559,3.947,.101,0xd9ccba,6)
 }
 const pitch=5.203
 for(let i=-2;i<=2;i++){
  const x=i*pitch
  B(x,23.41,1.17,4.646,.243,7.601,gl,15,.142+(i+2)*.077)
  for(let k=-2;k<=2;k++)B(x+k*1.142,23.577,1.132,.108,.175,7.68,frame)
  for(let y of [1.153,3.959,5.81,8.7])B(x,23.59,y,4.691,.182,.139,frame)
  B(x,23.633,2.62,4.618,.114,.105,0xab3023)
  for(let k of duo)B(x+k*.173,23.71,2.053,.054,.128,.574,0xcdba85)
  at(x,27.196,0,()=>archTrim(4.181,1.896,.96,.809,white,stone,10),8.883)
  B(x,27.323,11.141,1.077,.928,.907,white,stone)
  if(abs(i)<2)lettering(x,27.052,9.772,'存菊堂'[i+1],1.56,1.45,0xffcc69,false,true,true)
 }
 at(0,27.163,0,()=>verticalPiers(26.015,5,1.172,7.727,1.026,.928,white))
 B(0,25.321,0,27.382,5.112,1.174,0xbeb19e,stone)
 at(0,27.87,0,()=>steps(27.075,3.64,1.174,7,0xd0baa2))
 // 侧面砖拱深处的浅色墙、横向深窗和顶部小灯。
 for(let s of duo)at(16.208*s,0,H*s,()=>{
  for(let j=0;j<6;j++){
   let x=s*(13.924-j*5.529)
   B(x,.086,.713,4.934,.163,8.697,white,stone)
   for(let k=0;k<9;k++){
    const w=4.934*sqrt(1-((k+.5)/9)**2)
    B(x,.084,9.394+.288*k,w,.173,.298,white)
   }
   if(j&&j!==5){
    B(x,.193,4.467,4.613,.164,2.567,0x264365,15,.134*j)
    B(x,.219,6.929,4.726,.239,.136,0x455767,6)
    B(x,.281,4.27,4.784,.433,.198,0xe8e5d8,6)
   }else if(j===5)B(x,.159,.32,3.1,.218,3.51,0x34464b,15,.197)
   B(x-2.766*s,.156,10.617,.596,.439,.776,0xe1d4c3,stone)
   B(x-2.765*s,.367,10.703,.428,.166,.396,0xf1e2b7,4)
  }
  for(let j=0;j<4;j++){
   const x=s*(19.022+j*2.174)
   for(let k of [0,1]){
    B(x,.071,1.716+4.028*k,1.355,.243,2.226,gl,27,(j+3*k)*.118)
    B(x,.174,1.604+4.028*k,1.53,.251,.118,limestone,6)
   }
  }
  B(s*4,.164,13.628,46.577,.561,.795,white,stone)
  for(let k of [-14.31,17.53,25.938])B(s*k,.197,.53,.192,.264,13.049,0x97877e)
 })
 terrace(32.634,43.446,14.51,white,0x746b64)
 for(let j=0;j<7;j++){
  for(let i=-1;i<=1;i++){
   B(i*9.594,j*5.328-12.64,14.798,.51,.49,.296,0x504944)
   B(i*9.594,j*5.328-12.64,15.083,.691,.672,.131,0x91837c,6)
  }
 }
 // 大跨度的舞台后墙分成四格，檐下开一列高窗。
 at(0,-22.345,0,()=>{
  const back=0xe0ded6
  B(0,0,0,32.675,11.548,17.32,back,stone)
  for(let j=-2;j<=2;j++)B(6.771*j,-5.97,0,.706,.731,16.265,0xc6c2b8,stone)
  for(let j of [-1.5,-.5,.5,1.5]){
   B(6.771*j,-5.826,14.387,5.916,.326,1.088,0x41484a,15,.153)
   B(6.771*j,-6.059,13.87,6.106,.65,.422,limestone,6)
  }
  for(let s of duo){
   B(s*15.501,-5.941,.22,1.57,.384,3.254,0x4d565a,15,.254)
   B(s*15.48,-6.433,3.472,2.375,1.639,.231,0xb8b0a6,6)
   B(s*16.394,0,14.4,.377,11.374,.972,white,6)
  }
  terrace(32.78,11.621,17.32,white,0x81766b)
  for(let j=-2;j<=2;j++)B(j*5.417,0,17.63,.228,11.017,.245,0x605958,5)
 })
 at(-18.296,-22.143,0,()=>{
  cover(0,0,4.052,11.309)
  B(0,0,0,4.027,11.156,6.573,white,stone)
  for(let k of [0,1]){
   for(let j=-2;j<3;j++)B(-2.035,j*2.165,1.034+3.31*k,.193,1.53,1.945,gl,27,.511)
   for(let j of [-1,0,1])B(j*1.19,-5.631,.873+3.319*k,.884,.199,2.115,gl,27,.245)
  }
  B(-2.165,0,2.821,.45,11.283,.703,0x31456c)
  B(0,-5.758,2.819,4.083,.356,.733,0x31456c)
  terrace(4.263,11.215,6.529,white,0x928982)
 })
}
function cunTrees(){
 const keep=seed
 reserve(28.283,-232,14.781,35.87)
 rect(29.219,-232,13.615,28.913,'#bdb3a7',0,.24)
 for(let z of [-245.762,-218.238]){
  tree(28.886,z,14.623,z<-230?.393:.25)
  bush(30.832,z,1.501,0x528049)
  bush(27.008,z-.175,1.48,0x6a933c)
 }
 for(let k=0;k<5;k++)tree(49.01+k*6.44,-251.299,7.72,[.794,.318,.608,.46,.82][k])
 seed=keep
}

// 正面门廊由左侧二层平台和右侧折梯组成。台阶落在右侧小门外。
// 两组横匾分别挂在平台栏杆和侧门雨棚上，方形灯箱固定在中间平台的外壁。
function fangtaLanding(){
 const mid=0xd8d8cb,frost=0xedede2,seal=0xdfe4e7,frame=0x686657,rail=0x4d5352,dark=0x382328
 const floor=.51,ceiling=3.935,level=4.255
 function fluted(x,z,y,w,h){
  B(x,z-.094,y,w,.182,h,dark)
  B(x,z-.053,y+h-.045,w+.067,.249,.085,0x5d4a48,6)
  B(x,z-.062,y-.012,w+.039,.223,.047,0x2d2121)
  let n=ceil(w/.092)
  for(let i=0;i<n;i++)B(x+(i+.5-.5*n)*w/n,z+.004,y+.03,.04,.053,h-.075,i%3===0?0x492c2f:0x43292d)
 }
 function sealMark(x,z,y){
  for(let i=-7;i<=7;i++)B(x,z,y+i*.053-.027,.054*round(2*sqrt(56.5-i*i)),.036,.055,seal,69)
  for(let j=0;j<18;j++){
   let a=TAU*j/18
   B(x+.318*sin(a),z+.029,y-.021+.329*cos(a),.052,.03,.046,0x837592,69)
  }
  B(x,z+.03,y-.129,.376,.025,.038,0x756b88,69)
  B(x,z+.03,y+.078,.387,.025,.041,0x756b88,69)
  for(let s of [-1,0,1])B(x+s*.11,z+.034,y-.11,.042,.027,.223,0x756b88,69)
  B(x,z+.035,y+.115,.225,.031,.037,0x756b88,69)
  B(x,z+.037,y+.148,.094,.035,.043,0x756b88,69)
 }
 // 上层平台后墙的一组高窗，窗口前是深色扶手。
 B(-2.321,14.721,4.113,3.356,.2,.454,0xcfb388,68)
 B(-.733,14.647,4.067,1.076,.246,3.514,0xd2af7d,68)
 B(-6.789,14.748,4.139,7.133,.125,.463,0xc89a61,68)
 B(-6.391,14.427,4.097,10.527,.322,3.915,0xd0ad78,68)
 B(-6.199,14.592,6.932,10.255,.209,.081,0xf7edca)
 for(let j=0;j<4;j++){
  const x=-9.927+j*2.432
  B(x,14.62,5.424,2.177,.105,1.431,0x444c48,51,.67-.09*j)
  B(x,14.703,5.35,2.256,.231,.084,mid,6)
  B(x,14.696,6.178,2.134,.072,.066,frost)
 }
 B(-6.118,14.762,4.253,2.422,.26,2.637,0x565a4c,3,.722)
 B(-6.121,14.93,6.015,2.392,.055,.059,mid)
 for(let s of [-1,0,1])B(-6.114+s*1.159,14.94,4.245,.061,.082,2.522,mid)
 B(-6.998,16.312,ceiling,7.168,3.628,.32,mid,stone)
 B(-7.126,18.063,3.865,7.326,.254,.116,frost,6)
 for(let x of [-10.527,-3.966]){
  B(x,17.464,floor,.336,.38,3.449,mid,48)
  B(x,17.464,3.768,.429,.47,.172,frost)
 }
 for(let j=0;j<4;j++){
  let x=-9.577+j*1.756
  B(x,16.218,3.902,1.36,.12,.05,0xffffe6,bulb,.829)
  B(x,17.893,4.255,.068,.063,1.264,rail)
  for(let i=0;i<5;i++)B(x-.43+i*.255,17.919,4.266,.031,.042,1.168,rail)
 }
 B(-7.133,17.887,5.493,7.33,.099,.068,rail)
 fluted(-7.136,18.212,3.976,7.382,1.271)
 sealMark(-9.722,18.282,4.572)
 lettering(-6.539,18.324,4.608,'方塔食堂',5.28,.908,0xfffaff,false,true)
 // 第一跑自北侧走到平台，第二跑沿着斜灯箱到上层。内外是两道细钢条栏杆。
 B(1.447,16.218,.51,2.306,3.038,1.967,0xc48854,68)
 B(1.447,16.413,2.353,2.591,3.196,.137,mid,6)
 B(-.485,15.645,.509,1.432,1.799,1.082,0xb38357,68)
 for(let s of [0,1]){
  let x0=s?2.612:-3.534,z=s?15.562:17.229,y0=s?2.487:level,span=s?4.274:3.793,rise=s?1.977:1.768
  const n=11
  for(let i=0;i<n;i++){
   const u=x0+(i+.5)*span/n,y=y0-(i+1)*rise/n
   B(u,z,y-.298,span/n+.015,1.722,.316,0xbdbbb0,stone)
   B(u,z,y-.035,span/n+.042,1.767,.058,0xe6e3d6,6)
   if(s){
    B(u,z,y-.284>floor?floor:.489,span/n+.016,1.669,max(.018,y-.26-floor),0xcd935b,68)
    if(i%2===1)B(u,z+.819,y,.052,.062,1.046,rail)
   }
   if(!s){
    B(u,z+.784,y-.467,span/n+.015,.177,1.26,0xb2b1a3,48)
    B(u,z-.799,y,.051,.049,.884,rail)
   }
  }
  let off=s?.831:-.781
  for(let dh of [.63,.993])overheadBar(x0,z+off,y0+dh,x0+span,z+off,y0+dh-rise,.052,rail)
 }
 for(let x of [.316,1.017,1.858,2.524])B(x,16.364,2.483,.057,.065,1.006,rail)
 for(let y of [2.93,3.447])B(1.409,16.364,y,2.38,.063,.056,rail)
 // 梯侧连续斜面。标字随灯箱一起倾斜，字的明暗层与白底错开。
 let slope=-.46,bx=-1.663,by=4.249
 function ribbon(dx,dy,w,h,z,d,col){
  let x=bx+dx*cos(slope)-dy*sin(slope),y=by+dx*sin(slope)+dy*cos(slope)
  B(x,z,y-h*.5,w,d,h,col,overheadSteel,slope)
 }
 ribbon(-.033,-.481,4.271,.696,18.016,.251,0xb1b0a2)
 ribbon(0,0,4.414,.895,18.196,.155,0xfffcf1)
 ribbon(.023,-.401,4.379,.094,18.283,.063,0xfadc55)
 let label='方塔食堂二楼更多美食'
 for(let j=0;j<label.length;j++){
  let dx=-1.515+j*.327,dy=.025,num=letterSlot(label[j])
  if(num>=0)B(bx+dx*cos(slope)-dy*sin(slope),18.304,by+dx*sin(slope)+dy*cos(slope)-.184,.368,.04,.368,0xdd373c,16,num+slope/PI)
 }
 for(let s of duo){
  ribbon(s*1.955,-.248,.462,.155,18.311,.044,0xe8e559)
  ribbon(s*1.951,-.116,.102,.267,18.317,.047,0x2955a3)
  ribbon(s*1.917,.132,.123,.113,18.319,.056,0xec6d53)
  ribbon(s*1.799,.004,.105,.166,18.31,.06,0x2a78bc)
 }
 // 面向台阶的四字方灯箱。绿柜靠在斜跑下方。
 B(1.462,18.162,1.303,1.837,.288,1.66,0x402730)
 B(1.462,18.295,2.929,1.926,.229,.083,0x534145,6)
 for(let s of duo)lettering(1.462+s*.414,18.356,2.152,s===1?'方塔':'食堂',1.485,.871,0xf8f9f5,true,true)
 B(1.451,18.107,.514,.118,.109,.797,0xc9bdae)
 for(let x of [.781,2.156])B(x,17.965,1.482,.105,.5,.106,0x564c41)
 B(-.457,16.849,.51,.924,.56,1.553,0x344b40,69)
 B(-.457,17.16,.653,.873,.078,1.35,0x425a4c,69)
 B(-.461,17.204,1.66,.394,.031,.13,0xad4e34,69)
 B(-.135,17.208,1.309,.04,.064,.157,seal)
 B(-.459,16.889,2.041,.993,.639,.067,0x516a58,6)
 // 靠北的白檐、米黄贴砖墙和二楼餐厅字样。
 B(5.625,14.602,.508,13.624,.346,4.996,0xc68b55,68)
 B(4.886,14.837,3.32,11.472,.594,1.202,0xf4f1e6,48)
 B(6.339,15.916,3.68,10.663,2.997,.196,0xe3e3da,stone)
 B(6.271,17.438,3.682,10.98,.243,.217,0xa7a8a0,6)
 fluted(6.126,17.521,3.797,9.567,.983)
 lettering(5.321,17.608,4.288,'二楼餐厅',6.847,.811,milk,false,true)
 B(7.957,14.828,1.948,1.346,.122,1.209,0xede87c,69)
 B(7.957,14.89,2.14,1.356,.066,.422,0xe5bc32,69)
 B(7.944,14.933,2.725,.843,.035,.167,0x4a4636)
 for(let j=0;j<4;j++)B(7.95,14.939,2.02+.149*j,.878-.078*(j%2),.022,.056,0xe55e38,69)
 for(let s of [0,1]){
  let x=9.211+s*2.128
  B(x,14.859,.505,2.081,.133,2.922,0x46534e,51,.577)
  B(x,14.94,1.722,2.087,.096,.174,0xbeb6a4)
 }
 B(11.503,17.148,.502,.383,.396,3.044,frost,48)
}

// 葛堂。西翼连着南北两个实验室，后方中段伸出一座阶梯教室。
// 按立面图的七个中跨和两翼楼梯间排窗，草坪在局部 +z 方向。
function geHall(){
 const wash=0xd8e1d7,coat=0xe5e9de,white=0xf1f0df,lime=0xc9d2c5,base=0xbcc1b6
 const shade=0x979d94,iron=0x353938,slate=0x4c5359,lead=0x827e73,pitch=0x6a7070
 const west=9.524,attic=13.57,W=38.64,heights=[1.55,5.67,9.79],light=[0x536463,0x566364,0x516368,0x5e665d]
 const wing=15.216,half=4.104
 function face(x,z,y,w,h,t=0,c=wash,d=.268){
  B(x,z-d/2,y,w,d,h,c,63,t)
 }
 function opening(x,z,y,w,h,v,trim=false,stair=false){
  let depth=trim?.124:.092,edge=stair?.146:trim?.105:.058
  const faceGlass=v>1?light[floor(v*16)%4]:[0x819188,0xc1c9ba,0x9fb3a8,0x71818a][floor(v*16)%4]
  B(x,z-.168,y,w,.081,h,faceGlass,66,v)
  for(let s of duo){
   B(x+s*(w*.5-.029),z-.109,y,.071,.094,h,iron)
   B(x+s*(w*.5+edge*.49),z-.034,y-edge,edge,.177+depth,h+edge*2,trim?coat:lime)
   B(x+s*(w*.5+.019),z-.042,y,.039,.183,h,s>0?0xa8ada0:0xb7bdb0)
   if(stair)B(x+s*(w*.5-.019),z+.054,y,.09,.18,h,0xb0b6a9)
  }
  B(x,z-.083,y+h*.734,w-.031,.123,.048,0x454843)
  B(x,z-.083,y,w-.069,.106,.066,0x373832)
  B(x,z-.068,y+h-.053,w,.129,.063,iron)
  B(x,z-.078,y-.1,w+edge*2,.35,.104,trim?white:coat,cornice)
  if(stair||trim){
   B(x,z+.044,y-.173,w+edge*2+.068,stair?.479:.362,.128,lime,cornice)
   B(x,z+.053,y+h,w+edge*2,.257,.152,coat)
   B(x,z+.074,y+h+.151,w+edge*2+.074,.324,.064,white,cornice)
   if(stair){
    for(let s of [-1,0,1])B(x+s*w*.25,z-.062,y,.036,.115,h,0x2a2b24)
    B(x,z-.049,y+h*.339,w,.094,.053,0x353633)
   }
  }else B(x,z-.076,y+h,w,.237,.085,base)
 }
 function wallRun(z,len,num,rows,seed,style=0){
  // Mid-wall behind the reveal is set back so door and window shadows fall inside the openings.
  face(0,z,.014,len,.813,0,base)
  B(0,z-.061,.792,len+.029,.26,.104,lime,cornice)
  const a=len/num,w=a*(style===2?.632:style===1?.689:.587)
  for(let r=0;r<rows;r++){
   let y=heights[r]
   face(0,z,r?y-1.39:.88,len,r?1.393:y-.873,-y)
   for(let j=0;j<num;j++){
    let x=(j+.5)*a-len/2
    face(x-(a+w)*.25,z,y,(a-w)*.5+.003,2.732,-y-2.69)
    face(x+(a+w)*.25,z,y,(a-w)*.5+.002,2.732,-y-2.69)
    opening(x,z,y,w,2.73,(j*5+r*3+seed)%17/17)
   }
  }
  const h=heights[rows-1]+2.73
  face(0,z,h,len,attic-h,-attic)
  B(0,z-.048,attic-.244,len+.093,.338,.145,coat)
  B(0,z+.011,attic-.106,len+.171,.529,.141,white,cornice)
 }
 function fin(x,z,y,h,w=.424,d=.504,cap=1.109){
  B(x,z,y,w,d,h,coat)
  for(let s of duo)B(x+s*w*.414,z+d*.454,y,w*.212,.135,h,white)
  B(x,z,y+h-.092,w+.079,d+.126,.14,base)
  for(let i=0;i<6;i++){
   let u=1-i/7.51
   B(x,z,y+h+i*cap/6,w*1.113*u,d*1.112*u,cap/6+.014,tint(coat,1.054-.018*i),cornice)
  }
 }
 function stairTower(s){
  at(s*wing,10.424,0,()=>{
   // Set into the stepped gable, the upper stair window is shorter and lighter.
   const w=half*2
   face(0,0,.014,w,.787,0,base)
   B(0,.007,.793,w,.29,.11,lime,cornice)
   for(let side of duo){
    face(side*(half+1.844)*.5,0,.896,half-1.841,13.046,-13.51)
    B(side*3.153,.026,.643,.712,.53,13.261,coat,63,-13.446)
    B(side*3.156,.21,.04,.866,.72,.756,base,stone)
    B(side*3.152,.231,.794,.812,.705,.139,lime)
    B(side*3.642,-.032,.37,.427,.315,13.261,coat)
    fin(side*2.365,.155,.791,14.514,.358,.496,.98)
    B(side*2.365,.161,.056,.546,.697,.797,base)
    B(side*2.365,.177,.824,.491,.663,.115,lime,cornice)
    B(side*2.365,.213,12.943,.43,.594,.157,lime)
    B(side*2.365,.246,13.139,.309,.539,.847,white)
    B(side*2.365,.382,14.405,.185,.093,.286,0x93998c)
   }
   face(0,0,.896,3.709,.66)
   for(let j=0;j<3;j++){
    let y=heights[j]
    opening(0,0,y,3.69,2.73,(.127+j*.193+.125*s),true,true)
    if(j<2)face(0,0,y+2.73,3.707,1.394,-y-4.12)
   }
   face(0,0,12.513,3.707,.661,-13.13)
   B(0,-.36,12.582,3.361,.17,2.809,lime)
   opening(0,0,13.172,3.051,1.582,.482+s*.056,true)
   for(let side of duo){
    face(side*1.92,0,13.151,.792,2.189)
    B(side*3.153,-.611,13.592,.992,1.381,.657,wash)
    B(side*2.926,-.493,14.246,.684,1.19,.652,coat)
    B(side*2.696,-.46,14.886,.435,1.113,.362,wash)
   }
   face(0,0,14.741,4.71,.603,-15.33)
   for(let j=0;j<10;j++){
    let span=4.525*(1-j/10)
    B(0,-.636,15.32+j*.152,span,1.268,.164,coat,63,-16.81)
    for(let u of duo)B(u*(span*.5-.107),-.488,15.447+j*.152,.253,1.282,.113,white,cornice)
   }
   if(s===-1)geStairIvy()
   else{
    // The plaque seen next to the steel casements.
    B(-2.369,.427,2.637,.542,.094,.315,0xb2b4a5)
    B(-2.372,.477,2.663,.496,.038,.253,0xc8c8b6)
    lettering(-2.371,.504,2.825,'维正楼',.362,.096,0x49483e,false,false,true)
    lettering(-2.374,.502,2.727,'WEIZHENG',.384,.042,0x514d3e)
   }
  })
 }
 // Keep the western doorway open as far as the inner timber doors.
 cover(0,2.23,W,14.91)
 cover(0,-10.971,10.921,10.786)
 for(let s of duo){
  cover(s*wing,.21,half*2,20.346)
  B(s*wing,.317,.018,7.686,19.294,13.559,lime,63,-13.05)
  at(s*wing,-9.748,PI,()=>wallRun(0,8.195,2,3,5+s))
  at(s*19.326,.332,s*H,()=>wallRun(0,20.183,5,3,9+s))
  at(s*11.113,-7.334,-s*H,()=>wallRun(0,4.833,1,3,11+s))
  at(s*8.334,-4.941,PI,()=>wallRun(0,5.589,1,3,9-s))
  B(s*6.264,2.153,.014,9.813,13.786,13.542,lime,63,-13.25)
  B(s*11.184,9.713,.015,.346,1.317,13.681,coat)
  stairTower(s)
 }
 B(0,1.05,.015,3.04,12.114,13.535,shade)
 B(0,8.082,5.342,3.071,1.999,8.179,lime)
 B(0,-10.632,.022,10.647,11.075,13.319,lime,63,-13.252)
 at(0,-16.495,PI,()=>wallRun(0,11.022,3,3,4,1))
 for(let s of duo){
  at(5.513*s,-10.719,s*H,()=>wallRun(0,11.628,3,3,9+s,2))
  B(s*5.442,-16.493,.043,.365,.432,13.36,coat)
  for(let j=0;j<4;j++)B(s*5.566,-5.195-j*3.391,.712,.303,.511,12.87,lime,63,-13.11)
 }
 // Main elevation. The two narrow lights nearest the door are distinct from the paired labs.
 const panes=[[-9.721,2.536],[-6.478,2.498],[-3.284,1.858],[0,1.926],[3.284,1.858],[6.478,2.498],[9.721,2.536]]
 for(let j=0;j<3;j++){
  const y=heights[j]+.227
  let l=-11.196
  for(let [i,[x,w]] of panes.entries()){
   let a=j===0&&i===3?2.771:w,b=x-a*.5
   face((l+b)/2,west,y,b-l+.011,2.254,-y-2.774)
   l=x+a*.5
   if(j||i!==3)opening(x,west,y,w,2.247,[[.533,.296,.336,.034,.113,.243,.819],[.347,.699,.337,.581,.594,.113,.283],[.111,.598,.708,.336,.03,.112,.733]][j][i],i===3)
  }
  face((l+11.196)/2,west,y,11.207-l,2.254,-y-2.774)
  if(j)face(0,west,y+2.246,22.392,j===1?1.884:1.344,-y-4.12)
 }
 for(let s of duo){
  face(s*6.287,west,.009,9.836,.846,0,base)
  face(s*6.287,west,.842,9.836,.945)
  B(s*6.287,west-.042,.803,9.85,.269,.131,coat,cornice)
  face(s*6.287,west,4.018,9.836,1.888,-5.67)
  for(let j of [2.144,10.995]){
   B(s*j,west-.116,.941,.134,.354,12.542,coat)
   B(s*j,west+.056,1.075,.079,.041,12.318,white)
  }
 }
 B(0,west-.018,13.336,22.619,.368,.128,coat)
 B(0,west+.001,13.445,22.729,.608,.152,white,cornice)
 geHallDoor(west)
 geHallRoof()
}

// The intrados and outer mouldings use the same opening profile. Each layer
// has actual depth, including the side entrances under the brick tower.
function collegeArch(w,y,r,z,d,profile,material,kind,n,mouldings){
 const a=w*.5,h=r/n
 for(let j=0;j<n;j++){
  const u=(j+.466)/n
  let x=a*profile(u)
  for(let side of duo){
   if(d>0)B(side*(a+x)*.5,z,y+j*h,a-x+.013,d,h+.012,material,kind)
   for(let [offset,b,front,t,c,m=0] of mouldings){
    const outer=(a+offset+b)*profile(max(0,(u*r-offset*.064)/(r+offset+b)))
    const inner=(a+offset)*profile(min(1,u*r/(r+offset)))
    B(side*(inner+outer)*.5,front,y+j*h,outer-inner+.011,t,h+.008,typeof c==='function'?c(j,n):c,m)
   }
  }
 }
 for(let [offset,b,front,t,c,m=0] of mouldings){
  // Close the apex of the trim, where its top projects above the opening.
  for(let j=0;j<ceil((offset+b)/h);j++){
   const u=r+(j+.476)*h
   const outer=(a+offset+b)*profile(min(1,(u-offset*.064)/(r+offset+b)))
   const inner=(a+offset)*profile(min(1,u/(r+offset)))
   if(outer-inner<.002)continue
   for(let s of duo)B(s*(outer+inner)/2,front,y+r+j*h,outer-inner+.014,t,h+.012,typeof c==='function'?c(n+j,n):c,m)
  }
 }
}
function geHallDoor(z0){
 const milk=0xeeeede,casement=0xebece2,lower=0xcacac0,drip=0xb5baaf
 const edge=0x92988c,timber=0x392931,deep=0x211f25
 at(0,z0,0,()=>{
  // Real passage with the shadow and stair visible through one half-open leaf.
  B(0,-1.011,.597,2.799,3.591,.104,0x98958d,stone)
  at(0,.743,0,()=>steps(3.713,1.791,.697,4,0xc2bfb3))
  for(let j=0;j<4;j++)B(0,1.166+j*.448,.659-j*.174,3.735,.093,.056,0xd8d6cd)
  for(let s of duo){
   B(s*1.471,-.958,.014,.161,3.125,4.882,0xc2c1b2)
   B(s*1.518,.156,.026,.361,.971,4.841,casement)
   B(s*1.221,.251,.531,.219,.725,3.182,lower)
   B(s*1.292,.452,.675,.327,.63,3.141,casement)
   B(s*1.414,.571,.736,.202,.453,3.061,milk)
   B(s*1.299,.668,.267,.396,.437,.612,lower)
   B(s*1.62,.42,.008,.47,.971,5.781,casement)
   B(s*1.624,.769,.661,.351,.445,4.802,milk)
   B(s*1.648,.634,.044,.572,.836,.916,lower)
   for(let y of [.952,3.575,3.762,5.571])B(s*1.639,.611,y,.525,.937,.121,0xe9e7db,cornice)
   for(let j=0;j<7;j++){
    let v=1-j/7
    B(s*1.638,.568,5.692+.119*j,v*.498,.903*v+.017,.122,j<1?drip:milk)
   }
   B(s*1.33,.235,5.502,.553,.297,.312,casement)
   B(1.106*s,-1.136,.701,.145,1.821,2.992,0x7d806d)
  }
  B(0,-1.233,5.017,2.879,2.769,.783,0xc2c5ba)
  B(0,.127,5.011,3.079,.714,.568,casement)
  B(0,.355,5.283,2.885,.717,.094,0xd2d6c9,cornice)
  B(0,.257,5.377,2.713,.649,.378,casement)
  for(let i=-1;i<=1;i++){
   B(i*.867,.563,5.412,.751,.107,.386,0xc2c8bc)
   B(i*.867,.567,5.446,.667,.117,.34,casement)
   for(let s of duo)B(i*.867+.358*s,.584,5.393,.069,.115,.406,milk)
   B(i*.867,.581,5.78,.694,.147,.063,milk)
  }
  B(0,.396,5.851,2.91,.69,.121,casement,cornice)
  B(0,.371,6.0,2.793,.654,.083,milk,cornice)
  collegeArch(2.197,3.491,1.519,-.631,2.33,t=>pow(max(0,1-t**1.731),.619),
     casement,0,19,[[0,.076,.487,.147,0xb5bcae],[.08,.078,.512,.193,milk],[.167,.068,.516,.245,0xc5c8bf],[.235,.068,.558,.25,0xeeeadf]])
  B(0,-2.378,.696,2.282,.232,4.446,0x19191d)
  for(let j=0;j<4;j++)B(0,-2.187+j*.263,.691,2.018,.278,.821-j*.178,0x807367,stone)
  B(0,-.583,3.341,2.28,.694,.202,0x161617)
  // The right side opens into the old stair, framed by a dark fanlight.
  for(let s of duo)B(s*1.036,-.094,.672,.124,.451,3.64,timber)
  B(0,-.192,3.437,2.043,.31,1.417,0x343a3a,66,.131)
  B(0,.024,3.368,2.16,.264,.182,timber)
  B(0,.043,3.286,2.133,.21,.079,0x5d4037)
  for(let j=0;j<4;j++)B(.461,.247-j*.158,.704,.957,.168,.161+.129*j,tint(0x736a57,1-.079*j),stone)
  for(let s of duo){
   let a=s<0?0:-1.465
   at(s*.954-s*.48*cos(a),s>0?-.039+.48*sin(a):.034,a,()=>{
    B(0,0,.676,.986,.135,2.607,timber)
    for(let j of [0,1])for(let d of duo){
     B(.216*d,.07,.932+1.191*j,.339,.039,.973,0x583937)
     B(.216*d,.096,.988+1.191*j,.282,.027,.847,0x402b2d)
    }
    B(-s*.347,.118,1.562,.049,.078,.382,0x9a845f)
    B(-s*.346,.177,1.612,.026,.089,.294,0xc6a066)
    for(let y of [.927,1.844,2.91])B(s*.467,.08,y,.053,.105,.203,0x272526)
   })
  }
  B(0,.192,3.558,.871,.074,.651,0x6e5327)
  B(0,.238,3.586,.813,.039,.597,0xd7bc4e)
  // The fine lettering on the yellow notice cannot be read in the photographs.
  for(let j=0;j<6;j++)B(0,.261,3.656+j*.062,j===5?.483:.629,.016,j===5?.034:.014,0x846b3c)
 })
}
function geHallRoof(){
 const slate=0x4e555b,lead=0x757b7c,cap=0x8d918d,stoneGrey=0xd7dacf
 // Three dormers over the main west front. Separate returns face the two laboratory yards.
 at(0,2.409,0,()=>hip(38.927,15.684,13.711,5.413,slate,.863,16))
 for(let s of duo){
  at(s*15.21,-4.141,0,()=>hip(8.476,12.598,13.678,3.337,slate,.729,11))
  B(s*15.194,9.438,13.74,4.542,1.597,1.768,stoneGrey)
  for(let j=0;j<9;j++){
   let w=4.71*(1-j/9)
   B(s*15.21,7.269,15.331+.155*j,w,5.86,.174,stoneGrey)
   for(let t of duo)B(s*15.21+t*(w*.5-.135),7.281,15.413+.155*j,.337,5.814,.139,lead,13,1)
  }
  B(s*18.901,-4.114,13.579,.227,12.725,.219,lead,6)
 }
 at(0,-9.864,0,()=>hip(11.668,14.13,13.591,3.605,0x525963,.817,12))
 for(let sign of duo){
  let z=sign>0?8.404:-3.558
  for(let x of [-6.391,0,6.391])at(x,z,sign>0?0:PI,()=>{
   B(0,-1.522,14.307,3.781,3.474,2.829,lead)
   B(0,.222,14.721,3.196,.139,2.109,0x9daea8,66,.488+.023*x)
   B(0,.318,16.034,3.143,.091,.091,stoneGrey)
   for(let s of [-1,0,1])B(s*1.572,.307,14.743,.11,.11,2.082,0x8c9891)
   B(0,.267,14.554,3.526,.365,.187,0x373f42,cornice)
   B(0,-1.864,16.824,4.154,5.121,.21,lead,cornice)
   B(0,-1.931,17.012,4.089,5.058,.137,0x3e4549,roof)
   for(let j=0;j<5;j++)B(0,-1.875,17.141+.105*j,3.929-j*.756,4.898,.114,tint(slate,1+j*.041),13,1)
   B(0,.692,16.983,4.197,.109,.071,cap,cornice)
  })
 }
}

// 苏州大学天赐庄校区维格堂：底层灰石砌墙、三层红砖、浅色转角隅石、分组白框长短窗、东向入口门廊与三角山花、非对称橙红瓦坡顶
function weigHall(){
 const stoneBase=0xc1b597,stonePlinth=0xa49980,stoneCourse=0xcabd9f,stoneCornice=0xd7c9b1
 const brickMain=0x9f523d,brickWing=0x974d39,brickChim=0x8c4533
 const quoinShaft=0xcac0a8,quoinBlock=0xdad0ba
 const frameWhite=0xf2efe6,tympanum=0xe4ddcc,eaveWhite=0xebe4d4,eaveShade=0xc6bca8
 const winGlass=0x3b596c,doorWood=0x5c3626,doorGlass=0x2f4958
 const tileRoof=0xae5038,ridgeCap=0xbf8e75,flatDeck=0x5d6268,pipeCol=0x7c3e2e

 // 地面树障覆盖：主体 + 西南翼 + 东向门廊与踏步（门前道路留空）
 cover(0,.2,39.6,16.6)
 cover(-14.1,-4.2,11.4,8.6)
 cover(0,9.247,4.263,1.794,0,.47)

 // 局部辅助：确定性夜灯值，避免随机闪烁
 const litVal=(fl,i,side)=>((fl*13+i*7+side*5)%19)/19

 // 局部辅助：白框分组窗（主立面与南山墙带出挑石窗台）
 function win(x,z,y,w,h,ang,lit,sill){
  at(x,z,ang,()=>{
   B(0,.04,y-.10,w+.24,.12,h+.20,frameWhite,cornice)
   B(0,.09,y,w,.08,h,tint(winGlass,.93+lit*.15),sash,lit)
   if(sill)B(0,.10,y-.18,w+.36,.28,.16,stoneCornice,cornice)
  })
 }

 // 局部辅助：外转角大小交错浅色隅石（同时包覆两个临街立面）
 function cornerQuoin(cx,cz,sx,sz){
  B(cx-sx*.23,cz-sz*.23,4.45,.56,.56,12.00,quoinShaft,stone)
  for(let i=0;i<6;i++){
   B(cx-sx*.33,cz-sz*.33,4.75+i*2.00,.86,.86,.96,quoinBlock,stone)
  }
 }

 // 局部辅助：正面内折角纵向交错隅石壁柱
 function pilasterQuoin(cx,dir){
  B(cx-dir*.22,8.21,4.45,.54,.56,12.00,quoinShaft,stone)
  for(let i=0;i<6;i++){
   B(cx-dir*.32,8.22,4.75+i*2.00,.84,.64,.96,quoinBlock,stone)
  }
 }

 // 1. 主体核心（x[-19.7..19.7], z[-6.44..+7.94]，一层灰石+三层红砖）
 B(0,.75,0,39.56,14.38,.56,stonePlinth,stone)
 B(0,.75,.56,39.40,14.38,3.54,stoneBase,stone)
 B(0,.75,4.10,39.68,14.38,.35,stoneCornice,cornice)
 B(0,.75,4.45,39.40,14.38,12.00,brickWing,fired)
 B(0,1.00,16.45,40.96,16.64,.38,eaveWhite,cornice)

 // 2. 东正面（+z）三段前出体块：南北端亭 + 中央入口段，z达+8.44
 for(let s of duo){
  // 南北端亭（各宽8.40，外边对齐±19.70）
  B(s*15.50,8.23,0,8.56,.58,.56,stonePlinth,stone)
  B(s*15.50,8.19,.56,8.40,.50,3.54,stoneBase,stone)
  B(s*15.50,8.24,4.10,8.64,.60,.35,stoneCornice,cornice)
  B(s*15.50,8.19,4.45,8.40,.50,12.00,brickMain,fired)
  // 退凹过渡翼的勒脚与一层腰檐（与端亭不重叠）
  B(s*7.125,7.98,0,8.35,.08,.56,stonePlinth,stone)
  B(s*7.125,8.01,4.10,8.35,.14,.35,stoneCornice,cornice)
 }
 // 中央入口突段（x[-2.95..+2.95]，底层中间留门洞）
 for(let s of duo){
  B(s*2.45,8.23,0,1.12,.58,.56,stonePlinth,stone)
  B(s*2.45,8.19,.56,1.00,.50,3.54,stoneBase,stone)
 }
 B(0,8.24,4.10,6.14,.60,.35,stoneCornice,cornice)
 B(0,8.19,4.45,5.90,.50,12.00,brickMain,fired)

 // 3. 西背面（-z）非对称两翼与中段楼梯间平顶凹口
 // 西南深翼（x[-19.7..-8.5], z[-8.44..-6.44]）
 B(-14.10,-7.48,0,11.36,2.08,.56,stonePlinth,stone)
 B(-14.10,-7.44,.56,11.20,2.00,3.54,stoneBase,stone)
 B(-14.10,-7.50,4.10,11.48,2.12,.35,stoneCornice,cornice)
 B(-14.10,-7.44,4.45,11.20,2.00,12.00,brickMain,fired)
 B(-14.15,-8.32,16.46,12.66,2.00,.37,eaveWhite,cornice)

 // 西北浅翼（x[+11.5..+19.7], z[-7.84..-6.44]，深度与檐高略收）
 B(15.60,-7.18,0,8.36,1.48,.56,stonePlinth,stone)
 B(15.60,-7.14,.56,8.20,1.40,3.54,stoneBase,stone)
 B(15.60,-7.20,4.10,8.48,1.52,.35,stoneCornice,cornice)
 B(15.60,-7.14,4.45,8.20,1.40,12.00,brickMain,fired)
 B(15.70,-8.00,16.46,9.56,1.36,.37,eaveWhite,cornice)

 // 西侧退凹中段勒脚与腰檐
 B(-5.85,-6.48,0,5.30,.08,.56,stonePlinth,stone)
 B(-5.85,-6.51,4.10,5.30,.14,.35,stoneCornice,cornice)
 B(7.35,-6.48,0,8.30,.08,.56,stonePlinth,stone)
 B(7.35,-6.51,4.10,8.30,.14,.35,stoneCornice,cornice)

 // 西中段楼梯间与无台阶可行走后入口（底层留3m宽门洞，顶部切入坡顶成平顶平台）
 for(let s of duo)B(s*2.35,-6.92,0,1.70,.96,4.10,stoneBase,stone)
 B(0,-7.22,3.78,6.60,1.56,.34,stoneBase,stone)
 B(0,-7.26,4.12,6.76,1.64,.34,stoneCornice,cornice)
 // 后入口内退双开玻璃木门（门洞内行走无阻挡）
 B(0,-6.47,0,2.80,.10,3.52,0x2a2f34)
 B(0,-6.50,0,2.52,.12,3.18,doorWood)
 B(0,-6.53,.18,2.16,.10,2.72,doorGlass,curtain,.42)
 B(0,-6.55,3.20,2.84,.18,.26,stoneCornice,cornice)
 // 楼梯间上段红砖体与切入西坡的平顶女儿墙（略凸出主檐口避免穿切）
 B(0,-6.00,4.45,6.40,2.80,13.10,brickWing,fired)
 B(0,-6.00,17.55,6.12,2.52,.16,flatDeck,roof)
 B(0,-7.28,17.55,6.52,.26,.46,stoneCornice,cornice)
 for(let s of duo)B(s*3.13,-6.00,17.55,.26,2.80,.46,stoneCornice,cornice)

 // 4. 一层石砌水平分缝线脚（避开窗洞，增强石砌质感）
 for(let yc of [.86,3.46]){
  for(let s of duo){
   B(s*15.50,8.46,yc,8.46,.08,.11,stoneCourse,stone)
   B(s*7.125,7.96,yc,8.30,.08,.11,stoneCourse,stone)
  }
  B(-19.72,0,yc,.08,16.88,.11,stoneCourse,stone)
  B(19.72,.30,yc,.08,16.28,.11,stoneCourse,stone)
  B(-14.10,-8.46,yc,11.24,.08,.11,stoneCourse,stone)
  B(-5.85,-6.46,yc,5.26,.08,.11,stoneCourse,stone)
  B(7.35,-6.46,yc,8.26,.08,.11,stoneCourse,stone)
  B(15.60,-7.86,yc,8.24,.08,.11,stoneCourse,stone)
 }
 // 四处折角暗红雨水管
 for(let [px,pz] of [[-11.18,8.02],[11.18,8.02],[-8.38,-6.52],[11.38,-6.52]]){
  B(px,pz,.56,.14,.14,15.88,pipeCol)
 }

 // 5. 入口紧贴墙面，雨水管藏在门厅左右的转折处。
 weigRedDoor()
 for(let s of duo){
  B(s*3.007,8.523,.237,.139,.165,16.326,0x83392a)
  for(let i=0;i<5;i++)B(s*3.006,8.534,.708+i*3.46,.202,.207,.066,0x613b34)
  // Shallow bars and darker brick soldier courses at the heads of windows.
  for(let [x,z] of [[4.6,7.94],[7.1,7.94],[9.6,7.94],[13.9,8.44],[17.1,8.44]]){
   const w=x>11?1.91:1.21
   for(let i=0;i<5;i++)B(s*x+w*(i-2)*.173,z+.169,1.195,.043,.039,2.105,0xd8d4c8)
   B(s*x,z+.181,1.941,w,.042,.046,0xb9b4a9)
   for(let y of [7.682,11.873,15.629])B(s*x,z+.076,y,w+.382,.223,.253,0x75382c,fired)
  }
  for(let i=0;i<21;i++)B(s*(.504+i*.954),8.785,16.096,.177,.741,.359,0xc6b99f,stone)
  // Creepers on the first course. Short stems remain visible in winter.
  at(s*8.747,8.219,0,()=>trailingIvy(7.719,4.281,s<0?2:7,1.287))
  at(s*12.355,8.635,0,()=>trailingIvy(2.78,4.226,s<0?8:3,1.821))
 }
 B(0,9.259,16.667,41.248,.204,.197,0x863a2d,cornice)

 // 6. 纵向浅色大小交错转角隅石（全楼四面外转角与正面内折角）
 cornerQuoin(-19.70,8.44,-1,1)
 cornerQuoin(19.70,8.44,1,1)
 cornerQuoin(-19.70,-8.44,-1,-1)
 cornerQuoin(19.70,-7.84,1,-1)
 cornerQuoin(-8.50,-8.44,1,-1)
 cornerQuoin(11.50,-7.84,-1,-1)
 pilasterQuoin(-11.30,1)
 pilasterQuoin(11.30,-1)
 pilasterQuoin(-2.95,-1)
 pilasterQuoin(2.95,1)
 // 底层对应的微凸石壁柱（延续转角纵线）
 for(let [px,pz] of [[-19.52,8.26],[19.52,8.26],[-11.48,8.26],[11.48,8.26],[-2.77,8.26],[2.77,8.26]]){
  B(px,pz,.56,.52,.52,3.54,stoneCourse,stone)
 }

 // 7. 四面分组白框长短窗（东正与南侧带石窗台，北侧与西侧双层白框）
 const yF=[1.18,5.25,9.45,13.50]
 const hWide=[2.12,2.40,2.35,2.05]
 const hNar=[2.12,2.25,2.20,1.95]

 // 东正面（+z）：两端各2宽窗，中退翼各3窄窗，中央1主窗
 for(let fl=0;fl<4;fl++){
  for(let [idx,wx] of [-17.10,-13.90,13.90,17.10].entries()){
   win(wx,8.44,yF[fl],1.88,hWide[fl],0,litVal(fl,idx,1),true)
  }
  for(let [idx,wx] of [-9.60,-7.10,-4.60,4.60,7.10,9.60].entries()){
   win(wx,7.94,yF[fl]+(fl?0.05:0),1.18,hNar[fl],0,litVal(fl,idx+4,1),true)
  }
  if(fl>0){
   win(0,8.44,fl===1?5.15:yF[fl],2.047,fl===1?2.58:hWide[fl],0,litVal(fl,10,1),true)
  }
 }

 // 南山墙（-x，面对法学院方向，宽16.88m，每层4窗）
 for(let fl=0;fl<4;fl++){
  for(let [idx,wz] of [5.70,1.90,-2.00,-5.70].entries()){
   win(-19.70,wz,yF[fl],1.56,hWide[fl],-H,litVal(fl,idx,2),true)
  }
 }

 // 北山墙（+x，面向精正楼，宽16.28m，每层3窗）
 for(let fl=0;fl<4;fl++){
  for(let [idx,wz] of [5.40,.30,-4.80].entries()){
   win(19.70,wz,yF[fl],1.60,hWide[fl],H,litVal(fl,idx,3),false)
  }
 }

 // 西背面（-z，按非对称翼分段布窗+楼梯间大窗）
 for(let fl=0;fl<4;fl++){
  for(let [idx,wx] of [-17.10,-14.10,-11.10].entries()){
   win(wx,-8.44,yF[fl],1.48,hWide[fl],PI,litVal(fl,idx,4),false)
  }
  for(let [idx,wx] of [-6.90,-4.70].entries()){
   win(wx,-6.44,yF[fl]+(fl?0.05:0),1.18,hNar[fl],PI,litVal(fl,idx+3,4),false)
  }
  for(let [idx,wx] of [5.00,7.40,9.80].entries()){
   win(wx,-6.44,yF[fl]+(fl?0.05:0),1.18,hNar[fl],PI,litVal(fl,idx+5,4),false)
  }
  for(let [idx,wx] of [13.90,17.10].entries()){
   win(wx,-7.84,yF[fl],1.60,hWide[fl],PI,litVal(fl,idx+8,4),false)
  }
 }
 // 西中段楼梯间三层竖向错层大窗
 for(let [i,sy] of [6.10,10.20,14.10].entries()){
  win(0,-7.40,sy,2.04,2.32,PI,litVal(i+1,9,5),true)
 }

 // 8. 非对称橙红瓦四坡顶（檐口16.83，主脊约21.30，屋檐伸至x±20.5/z±9.34）
 // 主南北向四坡顶（中心偏东z=+1.00，8级像素台阶）
 for(let i=0;i<8;i++){
  let t=i/8,shrink=15.60*t
  B(0,1.00,16.83+i*.52,41.00-shrink,16.68-shrink,.54,tint(tileRoof,1+t*.11+(i%2)*.018),pantile,0)
 }
 B(0,1.00,20.99,26.20,1.06,.31,ridgeCap,roof)

 // 西南翼横出坡顶（L形折向西侧，错开y层避免共面闪烁）
 for(let i=0;i<7;i++){
  let t=i/7,wSw=12.62-11.30*t,zMin=-9.34+5.10*t,zMax=.90
  B(-14.15,(zMin+zMax)*.5,16.86+i*.54,wSw,zMax-zMin,.56,tint(tileRoof,.98+t*.11+(i%2)*.018),pantile,1)
 }
 B(-14.15,-1.85,20.64,.96,5.50,.30,ridgeCap,roof)

 // 西北翼较矮较浅的横出坡顶（呼应航拍非对称北西端）
 for(let i=0;i<6;i++){
  let t=i/6,wNw=9.56-8.40*t,zMin=-8.70+4.10*t,zMax=.80
  B(15.68,(zMin+zMax)*.5,16.89+i*.47,wNw,zMax-zMin,.49,tint(tileRoof,.97+t*.10+(i%2)*.016),pantile,1)
 }
 B(15.68,-2.00,19.71,.90,5.20,.28,ridgeCap,roof)

 // 9. 东正面中央三角山花与交叉人字坡屋面（x[-3.1..+3.1]）
 B(0,8.86,16.58,6.50,.96,.34,frameWhite,cornice)
 for(let i=0;i<6;i++){
  let t=i/6,wG=5.70*(1-t*.88),gy=16.92+i*.46,wSide=wG*.5
  // 山花浅色芯墙与左右斜檐白线脚
  B(0,8.68,gy,wG,.42,.48,tympanum,stone)
  for(let s of duo)B(s*(wSide+.16),8.92,gy,.42,.56,.50,frameWhite,cornice)
  // 后延交叉坡瓦面插入主屋顶
  B(0,4.82,gy,wG+.64,7.64,.48,tint(tileRoof,1.02+t*.09),pantile,1)
 }
 B(0,4.96,19.68,.88,8.16,.28,ridgeCap,roof)
 B(0,8.94,17.52,.92,.14,.92,frameWhite,cornice)

 // 10. 西坡小老虎窗与两座非对称红砖烟囱
 B(5.60,-5.10,17.45,2.20,1.60,1.45,brickWing,fired)
 B(5.60,-5.92,17.75,1.44,.12,1.02,frameWhite,cornice)
 B(5.60,-5.97,17.85,1.20,.08,.82,winGlass,sash,.35)
 B(5.60,-5.05,18.90,2.54,2.04,.24,tint(tileRoof,1.05),roof)

 for(let [cx,cz,cy,ch] of [[10.20,-2.20,18.60,2.60],[-6.20,-1.60,19.10,2.45]]){
  B(cx,cz,cy,1.04,1.04,ch,brickChim,fired)
  B(cx,cz,cy+ch,1.26,1.26,.22,stoneCornice,cornice)
  B(cx,cz,cy+ch+.22,.72,.72,.12,0x3a3e42,roof)
 }
}

function zishiHall(){
 const brick=0x99513d,w=26,d=16,white=0xe3e2d6
 cover(0,0,w,d)
 B(0,0,0,w,d,16.56,brick,fired)
 edges(w,d,(l,j)=>{
  lineOf(j%2?3:7,l-1.96,(x,u,k)=>{
   for(let i=0;i<4;i++){
    B(x,.17,i*4.04+1.15,1.91,.32,2.14,0x526472,sash,((i+k*3)%11)/12)
    B(x,.34,i*4.04+1,2.23,.42,.19,white,6)
   }
  })
 })
 // 红筒瓦四坡顶，东坡中央可见一条深色补瓦带。
 B(0,0,16.502,27.274,17.143,.355,0x6a3b2b,cornice)
 for(let j=0;j<10;j++){
  const bottom=16.857+j*.345
  B(0,0,bottom,27.372-j*1.07,17.452-j*1.609,.366,tint(0xb15a3e,1+j*.012),pantile)
  B(.64,-8.248+j*.803,bottom+.164,3.413,1.319,.239,0x4c5059,pantile)
 }
 B(0,0,20.304,17.021,.571,.396,0x984b36,roof)
 for(const x of [-4.152,3.916]){
  B(x,.761,18.98,.765,.821,1.826,0x8b4837,fired)
  B(x,.767,20.802,.947,.948,.205,0xa7785a,stone)
 }
 for(const x of [-10.303,-6.869,-3.434,3.434,6.869,10.303]){
  for(let j=0;j<4;j++){
   const y=j*4.04+1.135
   B(x,8.349,y,.077,.088,2.183,0xd6d6cc,cornice)
   if(!j)for(let k=0;k<4;k++)B(x,8.387,y+.224+.459*k,1.883,.083,.046,0x989a91)
  }
 }
 for(let j=0;j<6;j++){
  const z=-7.24+j*2.681
  for(let k=0;k<[7,5,3,10,8,12][j];k++){
   B(13.222,z+sin(k*.68)*.168,15.75-k*.982,.623,2.901,1.136,0xd5e2ba,leaf,.234+.047*(k%4))
   if(k%2)B(13.49,z+.943,15.034-k*.982,.382,.712,.826,0xb4bf9d,leaf,.484)
  }
 }
 B(0,8.02,0,6.93,2.46,16.61,brick,fired)
 B(0,8.44,0,6.36,2.03,8.71,white,stone)
 B(0,9.64,.39,2.73,.51,3.09,0x5a3628)
 for(let j=1;j<=3;j++)B(0,9.47,1.45+j*4.01,2.91,.32,2.47,0x4c5860,sash,.57)
 B(0,9.674,3.76,3.218,.304,1.462,0x7c4530,fired)
 B(0,9.856,3.907,2.881,.151,1.189,0xefdeba,stone)
 lettering(0,9.956,4.508,'堂實子',2.697,.946,0x483429,false,false,true)
 for(let s of duo)for(const y of [3.938,5.051])B(s*1.448,9.866,y-.093,.218,.166,.216,0x655037,stone)
 at(0,6.44,0,()=>gable(7.29,4.96,16.62,3.62,brick,0x854030,0xbb593d,7))
 at(0,9.91,0,()=>steps(4,1.61,.51,3))
 // Trained vines drape from the parapet, leaving the doorway exposed.
 for(let s of duo)for(let j=0;j<8;j++){
  let x=s*(3.36+j*1.19),len=[12,9,5,8,7,5,8,13][j]
  for(let t=0;t<len;t++){
   let y=(16.36-t*1.02),v=((s*35+j*7+t+88)%20)/25+.065
   B(x+sin(1.8*t+j)*.32,j?8.67:9.77,y,1.73,.77,1.52,0xd3d7ab,1,v)
   if(t%2===0)B(x+s*.5,j?9.09:10.15,y-.21,.63,.38,.89,0xf6f4de,1,v)
  }
 }
}
// 天赐庄本部·莘园食堂（+z为正立面，主入口面向西侧篮球场与文星阁）
function xinYuanHall(){
 const wWall=0xf3f1ea,wLight=0xfaf8f2,wShade=0xe4e1d7
 const gTrim=0x5c6670,gDark=0x454e57,plinthC=0xc9c4ba,stepC=0xbab5aa
 const redRoof=0xaa4835,redDark=0x7b372a,doorRed=0xb43c36
 const bronze=0x624838,winDark=0x374d5d,winSash=0x486272,doorGl=0x2e4656
 const mull=0x8f989e,deckC=0x979b9c,solarC=[0x2a669e,0x377bb8,0x225484]

 // 八边形像素圆柱（4个交错矩形无共面闪烁）
 function octCol(x,z,y,dia,h,col,kind=stone){
  let side=dia*.4142
  for(let i=0;i<4;i++)B(x,z,y+i*.004,dia,side,h-i*.008,col,kind,0,i*PI/4)
 }

 // 横向长条窗带（含窗台、深色玻璃、铝框竖挺与上亮横挺）
 function stripWin(x,z,y,w,h,bays,col,kind,v0,hasTransom=false){
  B(x,z+.05,y+.02,w,.22,h-.04,col,kind,v0)
  B(x,z+.14,y-.08,w+.22,.28,.12,gTrim,cornice)
  B(x,z+.14,y+h-.04,w+.22,.26,.11,gTrim,cornice)
  for(let i=0;i<=bays;i++){
   let px=x+(i/bays-.5)*w
   B(px,z+.15,y+.04,.11,.14,h-.08,mull,cornice)
  }
  if(hasTransom)B(x,z+.15,y+h*.72,w,.12,.09,mull,cornice)
 }

 // 屋顶蓝板太阳能热水器（支架+三级斜向蓝板+保温水箱）
 function solarRow(x,z,y,span,count){
  let st=span/count
  for(let i=0;i<count;i++){
   let cx=x+(i+.5-count*.5)*st,mw=st*.88
   B(cx,z,y,mw,2.3,.42,0x76808a,cornice)
   for(let k=0;k<3;k++)B(cx,z+.76-.78*k,y+.42+.24*k,mw*.96,.78,.24,solarC[k],roof)
   B(cx,z-1.26,y+.92,mw*.98,.58,.64,wLight,cornice)
  }
 }

 // 地面投影占位（排除树木，不侵入外部道路）
 cover(3.494,.279,48.392,30.19)
 cover(0,17.4,18.4,5.2)

 // 基底台基与主入口宽台阶（台阶延伸至 z19.85）
 B(0,-1.3,0,29.0,27.1,.68,plinthC,stone)
 for(let s of duo)B(s*11.7,13.5,0,6.0,2.5,.7,plinthC,stone)
 B(0,14.95,0,17.4,5.4,.66,plinthC,stone)
 for(let j=0;j<4;j++){
  let rh=.52-j*.13
  B(0,17.925+j*.55,0,16.4,.55,rh,j%2?stepC:plinthC,stone)
 }
 for(let s of duo)B(s*8.45,18.75,0,.5,2.2,.72,wShade,cornice)

 // 中段白色主楼和后侧平台
 B(0,-1.3,0.68,28.8,27.0,13.98,wWall,stone)

 // 屋面露台与女儿墙（端接无转角重叠）
 B(0,-1.3,14.44,29.1,27.3,.22,gTrim,cornice)
 B(0,-1.3,14.66,28.08,26.26,.14,deckC,roof)
 B(0,12.02,14.66,28.84,.38,.52,wLight,cornice)
 B(0,-14.62,14.66,28.84,.38,.52,wLight,cornice)
 for(let s of duo)B(s*14.23,-1.3,14.66,.38,26.26,.52,wLight,cornice)

 // 面向球场。校方球场近照能看到白山墙和转角窗，航拍里左半边没有红色小塔。
 function northDiningWing(){
  const low=-30.703,corner=-20.683,f=13.806,t=14.172,edge=0xc7c7c1
  cover(-25.671,-6.729,10.174,15.276)
  B(-25.667,-6.896,0,10.079,15.092,.43,plinthC,stone)
  B(-25.672,-6.899,.421,10.037,15.04,7.517,wLight,stone)
  at(-25.672,-6.899,0,()=>northFlatTop(10.059,15.042,7.911,0x8b8680,0xb1b1ab))
  B(-29.721,-10.38,8.192,1.155,3.553,.526,0xa59f96,roofFelt)
  at(-30.682,-6.901,-H,()=>{
   for(let s of [-1,0,1])for(let j=0;j<2;j++)stripWin(s*4.33,.011,j?5.018:1.103,2.722,j?1.69:1.843,2,winSash,27,.386+(j*2+s)*.13,true)
  })
  at(-25.672,.625,0,()=>{
   for(let k=0;k<2;k++)for(let j=-1;j<=1;j++){
    stripWin(j*3.111,.031,1.308+k*3.64,j?1.164:2.111,1.689,j?1:2,winSash,27,.327+k*.19,true)
   }
   B(0,.054,3.878,10.014,.161,.187,edge,6)
   B(0,.337,3.301,10.117,.903,.219,wLight,cornice)
   for(let x of [-4.325,4.151])B(x,.589,.007,.293,.297,3.33,wShade,stone)
  })
  B(-17.567,-.298,.005,6.275,28.484,.601,plinthC,stone)
  B(-17.531,-.269,.595,6.303,28.151,t-.598,wWall,stone)
  B(-17.531,-.269,t-.025,6.403,28.399,.189,edge,6)
  B(-17.497,-.372,t+.164,5.904,27.778,.19,0x9b9794,roofFelt)
  B(-20.578,-.29,t+.07,.283,28.379,.465,edge,6)
  B(-17.743,-14.262,t+.067,5.584,.311,.465,edge,6)
  B(-17.056,-8.966,t+.337,5.047,4.428,2.618,wWall,stone)
  B(-17.051,-8.966,t+2.927,5.392,4.817,.192,0xbcbab2,6)
  B(-17.051,-6.715,t+1.125,2.429,.134,1.379,0x3d474a,screenWall)
  for(let k=0;k<3;k++){
   let y=[1.193,5.444,10.088][k],pane=k===2?0x394046:k?0x535654:0x5d6362
   at(corner,0,-H,()=>{
    for(let i=0;i<(k===2?5:2);i++){
     const x=12.299-i*5.784
     stripWin(x,.01,y,i===0?2.579:3.946,2.192,i===0?2:3,pane,27,.234+((i*7+k*11)%15)*.042,true)
    }
    if(k)B(.008,.066,y-.947,27.834,.144,.081,edge,cornice)
   })
   stripWin(corner+1.409,f+.03,y,2.366,2.199,2,pane,27,.21+k*.157,true)
   B(corner+.087,f-.015,y-.298,.286,.34,2.706,wLight)
   at(-17.58,-14.37,PI,()=>stripWin(0,.044,y,3.675,2.211,3,pane,sash,.306+k*.207,true))
  }
  B(corner+1.346,f+.054,12.908,2.818,.279,1.181,0x974536,stone)
  B(corner-.029,f-1.476,12.881,.26,2.965,1.197,0x944032,stone)
  B(corner+.037,f+.01,.318,.234,.242,13.98,wLight,stone)
  B(corner-.093,10.821,4.414,.679,1.089,.704,0xe1e2df,condenser,0,-H)
  // 北端白墙一路落地。暗边折向檐顶，底下另有一排宣传栏。
  const gx=-13.393,gw=9.181,z=15.243
  B(gx,13.65,0,gw,3.152,14.406,wLight,stone)
  for(let j=0;j<9;j++){
   const w=gw*(1-j/9),y=14.4+j*.268
   B(gx,13.813,y,w,2.832,.269,wLight,stone)
   for(let s of duo)B(gx+s*w*.49,13.901,y,.481,2.911,.28,edge,6)
  }
  B(gx,13.894,16.789,.96,2.923,.151,edge,cornice)
  for(let s of duo)B(gx+s*(gw/2-.078),z-.039,.178,.209,.272,14.336,edge,stone)
  for(let i=1;i<6;i++)B(gx,z,i*2.488,gw-.315,.066,.057,0xdedcd6)
  B(gx,15.489,.204,7.59,.376,2.015,0x505357)
  B(gx,15.521,2.187,7.694,.646,.187,0x94292b,cornice)
  B(gx,15.703,.37,7.19,.081,1.564,0xbfc7c2)
  B(gx+.662,15.787,.423,3.136,.104,1.451,0x9d3f34)
  for(let x of [gx-2.178,gx+2.936]){
   B(x,15.782,.472,1.196,.097,1.285,0xefe5cb)
   for(let j=0;j<4;j++)B(x,15.839,.853+j*.18,.831,.052,.071,0xb5a995)
  }
 }
 northDiningWing()

 // 南段是三列窄横窗，转角没有对称的山墙。
 const endX=27.682,mx=21.04,sw=13.282
 B(mx,-.52,.002,sw+.015,28.378,.665,plinthC,stone)
 B(mx,-.55,.66,sw,28.233,13.759,wWall,stone)
 B(mx,-.554,14.389,sw+.07,28.411,.231,wShade,6)
 B(mx,-.52,14.619,sw-.59,27.666,.161,0x8c8880,roofFelt)
 for(let z of [-14.575,13.476])B(mx,z,14.617,sw+.059,.315,.494,wLight,stone)
 B(endX-.106,-.588,14.618,.285,27.779,.485,wShade,6)
 B(18.797,13.587,13.164,8.615,.195,1.081,0xb55339,stone)
 B(18.797,13.624,13.074,8.789,.26,.143,0xbeb3a9,6)
 for(let x of [16.671,20.987,25.25]){
  for(let j=0;j<3;j++){
   let h=j===0&&x<24?2.108:1.249
   stripWin(x,13.595,[1.042,6.145,10.587][j],3.059,h,3,j?winDark:winSash,27,.246+.155*j,true)
  }
 }
 B(17.747,13.884,7.311,1.042,.641,.693,0xdfdfd8,condenser)
 B(18.977,13.967,.437,1.188,.611,2.333,0xd1c9ba,stone)
 B(18.931,14.164,2.723,1.453,1.023,.158,0x887e6b,6)
 at(endX,-.55,H,()=>{
  for(let k=0;k<3;k++)for(let i=0;i<4;i++){
   if(!k&&i===1)continue
   stripWin((i-1.5)*6.407,.022,[1.235,5.837,10.118][k],4.466,k?1.853:2.14,3,winSash,sash,.122+((i*3+k*2)%7)*.116,true)
  }
  B(-3.204,.062,.063,2.718,.258,3.17,doorGl,curtain,.67)
  B(-3.204,.653,3.227,3.884,1.572,.24,wLight,6)
 })
 at(mx,-14.677,PI,()=>{
  for(let j=0;j<3;j++)for(let s of duo)stripWin(s*3.16,.038,[1.451,5.935,10.459][j],4.434,1.881,3,winDark,sash,.327+j*.133,true)
 })

 // 正门右手只有一座高而窄的红顶小塔，整条暗窗横跨两层半。
 const tx=11.736
 B(tx,13.916,.013,5.659,3.957,15.683,wLight,stone)
 B(tx,15.971,4.048,1.961,.216,9.018,0x4c4a47)
 B(tx,16.088,4.196,1.594,.122,8.673,0x314550,curtain,.546)
 B(tx,16.179,4.136,.087,.097,8.824,0xb9bbb8)
 for(let j=0;j<4;j++)B(tx,16.181,4.232+j*2.836,1.766,.079,.102,0xcfd0cc)
 B(tx,16.021,3.73,2.705,.472,.307,0xb3ada0,cornice)
 B(tx,16.014,.096,2.679,.356,3.132,winDark,sash,.441)
 B(tx,13.779,15.231,5.886,4.555,.411,wShade,6)
 B(tx,13.778,15.638,5.914,4.637,.252,redDark,roof)
 for(let j=0;j<6;j++)B(tx,13.778,15.882+j*.322,5.818-j*.888,4.556-j*.743,.329,tint(redRoof,1+j*.031),pantile)
 B(tx,13.788,17.777,1.573,.747,.157,redDark,6)

 // 主入口半露天门廊：挑檐白底、灰蓝顶带、通高双圆白柱
 B(0,14.9,9.2,17.48,5.4,.48,wLight,cornice)
 B(0,14.8,9.68,16.8,4.7,.14,deckC,roof)
 B(0,17.56,9.68,17.64,.36,.68,gTrim,cornice)
 for(let s of duo)B(s*8.68,14.79,9.68,.28,5.18,.68,gTrim,cornice)
 // 门廊底面暖色筒灯
 for(let lx of [-4.5,-1.5,1.5,4.5])B(lx,15.6,9.16,.82,.42,.08,0xffe8a8,bulb,.72)

 // 入口两根宽圆白柱（z16.35，双层通高）
 for(let s of duo){
  let cx=s*6.15
  octCol(cx,16.35,0.66,1.44,.24,plinthC,cornice)
  octCol(cx,16.35,0.86,1.26,8.36,wLight,stone)
  octCol(cx,16.35,9.02,1.38,.18,wShade,cornice)
 }

 // 门廊内退侧壁、二层折角侧窗与射灯
 for(let s of duo){
  B(s*6.45,13.65,0.66,.52,2.9,3.68,wLight,stone)
  B(s*6.45,13.65,2.08,.56,2.88,.08,gDark,cornice)
  B(s*6.45,13.65,4.47,.52,2.9,2.06,wLight,stone)
  B(s*6.46,13.65,4.34,.55,2.94,.13,gTrim,cornice)
  B(s*6.46,13.65,6.53,.55,2.94,.13,gTrim,cornice)
  at(s*6.19,13.65,-s*H,()=>{
   B(0,.06,6.68,2.4,.2,2.46,winSash,sash,.45)
   B(0,.14,8.42,2.4,.11,.09,mull,cornice)
   B(0,.14,6.68,.11,.14,2.46,mull,cornice)
  })
  // 门廊投光灯与柱外侧副门窗
  B(s*6.15,15.05,5.15,.44,.34,.12,0x2f353b,cornice)
  B(s*7.72,12.24,0.66,1.76,.22,3.6,winDark,curtain,.48)
  B(s*7.72,12.24,6.72,1.86,.22,2.35,winSash,sash,.42)
  B(s*7.72,12.34,4.34,1.98,.34,.15,gTrim,cornice)
 }
 B(-7.75,12.6,6.95,1.15,.52,.82,0xe8e4d8,condenser)
 B(-7.75,12.6,7.92,1.15,.52,.82,0xe8e4d8,condenser)

 // 门厅中央白墙柱与雨伞存放架
 B(0,12.65,0.66,1.76,1.0,3.68,wLight,stone)
 B(0,13.32,0.66,1.52,.42,1.02,0x7d8489,screenWall)
 B(0,13.34,1.68,1.58,.46,.22,doorRed,cornice)

 // 两组青铜框玻璃大门（各4扇，含上亮、红安全带与门把手）
 for(let s of duo){
  let dx=s*3.35
  B(dx,12.38,0.66,4.66,.34,3.68,doorGl,curtain,.88)
  B(dx,12.56,0.66,4.74,.14,.14,bronze,cornice)
  B(dx,12.56,3.44,4.74,.14,.14,bronze,cornice)
  B(dx,12.56,4.22,4.74,.14,.14,bronze,cornice)
  for(let k=0;k<=4;k++)B(dx+(k/4-.5)*4.62,12.56,0.66,.12,.18,3.7,bronze,cornice)
  B(dx,12.6,2.02,4.52,.04,.11,doorRed,cornice)
  for(let h of duo)B(dx+h*.22,12.67,1.45,.07,.11,.92,0xb8a382,cornice)
 }

 // 门厅灯箱上方的六个浅色浮字带有一道深色投影。
 B(0,12.88,4.47,12.38,.64,2.06,wLight,stone)
 B(0,12.92,4.34,12.38,.68,.13,gTrim,cornice)
 B(0,12.92,6.53,12.38,.68,.13,gTrim,cornice)
 B(0,13.23,4.62,8.6,.06,.34,wShade,cornice)
 lettering(0,13.272,5.705,'莘园学生食堂',8.776,1.335,0x895650,false,false,false)
 lettering(0,13.327,5.771,'莘园学生食堂',8.776,1.335,0xe4c0bb,false,false,false)
 // 入口照片中能看到两条浅色灯箱、红色门贴与靠墙的立式菜单。
 for(let sx of duo){
  B(3.35*sx,12.712,3.526,4.678,.209,.747,0xffecd9,4,.267)
  lettering(3.35*sx,12.851,3.927,'莘园食堂欢迎你',3.039,.376,0xa5392f)
 }
 B(0,13.175,1.025,1.292,.107,2.619,0xb93d32,cornice)
 for(let j=0;j<3;j++){
  const x=.239*(j%2?1:-1),h=1.95+j*.516
  B(x,13.251,h,.885,.088,.456,0xc55035,cornice)
  for(let k of [0,1,2])B(x-.064,13.31,h+.081+k*.109,.585-(k%2?.146:0),.041,.042,0xe3b286)
 }
 at(-1.494,13.638,.132,()=>{
  B(0,0,.658,1.032,.264,1.69,0x614942,cornice)
  B(0,.149,.786,.919,.043,1.41,0xc36453,cornice)
  for(let j=0;j<6;j++)B(-.048,.178,.912+.186*j,.652-.13*(j%2),.031,.087,0xeedbc6)
 })

 // 门廊二层连续六跨铝框横窗
 stripWin(0,12.42,6.68,12.1,2.46,6,winSash,sash,.64,true)

 // 门廊上方无窗的白带压到二楼窗顶，蓝色弧棚在上沿退入屋面。
 B(0,14.763,9.776,17.792,5.186,3.27,wLight,stone)
 B(0,17.293,12.952,17.88,.269,.197,0xd1d3cc,cornice)
 const lengths=[.608,.683,.728,.946,1.06,1.484]
 let zFront=17.397
 for(let j=0;j<lengths.length;j++){
  const d=lengths[j],z=zFront-d*.5,h=[13.096,13.632,14.132,14.546,14.892,15.091][j]
  B(0,z,h-.028,17.677,d+.014,.278,solarC[(j>2?1:0)],roof)
  B(0,z,12.999,17.582,d+.002,h-12.994,0x31547b)
  for(let s of [-1,1])B(s*4.426,z,h-.036,.238,d+.048,.349,0xced1ce,cornice)
  for(let k=-6;k<=6;k++)if(abs(k)!==3)B(k*1.433,z,h,.069,d+.016,.301,0x29517c,6)
  zFront-=d
 }

 // 背面东立面（-z 面向护城河）
 at(0,-14.8,PI,()=>{
  B(0,.04,4.72,28.8,.28,.24,gTrim,cornice)
  B(0,.04,9.52,28.8,.28,.24,gTrim,cornice)
  for(let f=1;f<=2;f++){
   let wy=f===1?6.15:10.85
   for(let s of duo){
    stripWin(s*7.2,.02,wy,10.6,2.4,4,winDark,curtain,f===1?(s>0?.66:.48):(s>0?.42:.74),false)
   }
  }
  // 背面中轴楼梯间竖窗与后勤门
  B(0,.08,5.6,2.2,.26,8.2,wLight,stone)
  B(0,.18,6.2,1.2,.18,6.8,winSash,sash,.58)
  for(let s of duo){
   stripWin(s*9.2,.02,2.25,5.6,1.65,2,winSash,sash,.36,false)
   B(s*4.2,.04,1.65,2.6,.18,1.95,ink,screenWall)
  }
  B(0,.04,0.68,2.6,.22,3.15,doorGl,curtain,.52)
  B(0,.78,3.92,3.8,1.6,.28,gTrim,cornice)
 })


 // 背面屋顶的设备数量由可见机组估排。
 solarRow(0,-2.1,14.8,12.4,4)
 B(10.2,-9.2,14.8,4.6,3.8,1.85,wShade,stone)
 B(10.2,-7.26,15.1,3.2,.14,1.05,ink,screenWall)
 B(10.2,-9.2,16.65,4.95,4.15,.22,gTrim,roof)
 B(6.8,-9.2,14.8,1.6,1.6,2.15,0xb8bdbd,cornice)
}
// 逸夫楼东面有悬挑玻璃廊、窄窗楼梯塔和白眉窗。西面按校方航拍的开口院落校正。
function yiFuHall(){
 // 材质与配色：暖橘陶墙身、深浅阴影面、白弧檐、浅铝窗框、蓝灰玻璃与拉丝中灰银雕塑
 const wallMain=0xc78d67,wallWarm=0xd19872,wallShade=0xb27955,wallDeep=0x8d5e43
 const plinthCol=0x9e826e,soffitDark=0x594235,roofDeck=0x565558,copingCol=0xd9aa84
 const archWhite=0xf3f0e6,aluWhite=0xe5e9eb,glassBlue=0x396280,glassDeep=0x2a4b63
 const signInk=0x3e2618,stepB=0xd2cec6

 // 西侧开口，三个楼翼按各自的尺寸避让树木。
 // 正门前左半边径路与 x0 正中路完全留空
 cover(0,19.3,35.2,9.6)

 // 局部辅助：在本地 +z 向外墙面绘制带白窗台的窗洞（2盒）
 function win(x,z,y,w,h,v,kind=sash,col=glassBlue){
  B(x,z+.06,y,w,.16,h,col,kind,v)
  B(x,z+.14,y-.10,w+.16,.24,.12,aluWhite,cornice)
 }

 // 局部辅助：4层右侧标志性白弧檐窗（窗口 + 暗影退凹 + 3级台阶白弧檐，6盒）
 function archedWin(x,z,y,w,h,v){
  B(x,z+.05,y,w,.16,h,glassBlue,sash,v)
  B(x,z+.13,y-.10,w+.14,.22,.12,aluWhite,cornice)
  B(x,z+.09,y+h-.04,w+.02,.22,.10,soffitDark)
  B(x,z+.19,y+h+.06,w+.06,.42,.20,archWhite,cornice)
  B(x,z+.18,y+h+.26,w*.83,.39,.18,archWhite,cornice)
  B(x,z+.16,y+h+.44,w*.56,.34,.16,archWhite,cornice)
 }

 // 东侧结构与屋面。
 // 1.1 东侧前翼后段连续背墙 (x-17.5..+17.5, z+14.6..+21.2, 四层檐口 16.55)
 B(0,17.9,0,35.0,6.6,.45,plinthCol,cornice)
 B(0,17.9,.45,35.0,6.6,16.10,wallMain,stone)
 B(0,17.9,16.55,34.4,6.2,.16,roofDeck,roof)

 // 1.2 东立面左端通高大角柱 (x-17.5..-16.05, z+21.2..+24.0)
 B(-16.775,22.6,0,1.45,2.8,.45,plinthCol,cornice)
 B(-16.775,22.6,.45,1.45,2.8,16.10,wallMain,stone)
 B(-16.775,22.6,16.55,1.50,2.86,.48,copingCol,cornice)

 // 1.3 左侧4层架空跨越体块 (x-16.05..-6.85, z+21.2..+24.0, y12.55..16.55)
 B(-11.45,22.6,12.55,9.20,2.8,4.00,wallMain,stone)
 B(-13.80,22.6,12.40,4.50,2.76,.15,soffitDark)
 B(-11.45,22.5,16.55,9.00,2.4,.16,roofDeck,roof)
 B(-11.45,23.80,16.55,9.24,.44,.48,copingCol,cornice)

 // 1.4 左侧3层悬挑长玻璃廊体块 (x-11.55..-6.85, z+21.2..+24.15, y8.40..12.55)
 B(-9.20,22.675,8.40,4.70,2.95,2.05,wallWarm,stone)
 B(-9.20,22.675,8.32,4.72,2.97,.08,wallDeep)
 B(-9.20,22.575,10.45,4.70,2.75,2.10,0x304554)
 // 玻璃廊正面与面向架空一侧的转角玻璃带、亮铝立挺
 B(-9.20,24.03,10.55,4.52,.20,1.88,glassBlue,curtain,.58)
 B(-9.20,24.14,10.45,4.74,.16,.12,aluWhite,cornice)
 B(-9.20,24.14,12.43,4.74,.16,.12,aluWhite,cornice)
 for(let mx of [-11.48,-9.96,-8.44,-6.92])B(mx,24.14,10.45,.12,.18,2.08,aluWhite)
 B(-11.56,22.72,10.55,.16,2.54,1.88,glassDeep,curtain,.44)
 B(-11.58,22.72,10.45,.14,2.68,.12,aluWhite,cornice)
 B(-11.58,22.72,12.43,.14,2.68,.12,aluWhite,cornice)

 // 1.5 左偏主入口1-2层退凹墙 (x-16.05..-11.55, z+21.2..+22.0, 留出2米架空门廊)
 B(-13.80,21.6,0,4.50,.80,8.40,wallShade,stone)
 // 门廊内低调石材门槛（不越出 z24，保持前坪径路留空）
 B(-13.80,23.0,0,4.50,2.00,.14,stepB,stone)
 // 1层玻璃门廊与亮铝格栅
 B(-13.80,22.02,.14,3.96,.18,2.96,glassDeep,curtain,.82)
 B(-13.80,22.12,2.36,4.04,.14,.12,aluWhite)
 B(-13.80,22.12,3.04,4.04,.16,.12,aluWhite,cornice)
 for(let dx of [-15.76,-14.78,-13.80,-12.82,-11.84])B(dx,22.12,.14,.11,.14,2.96,aluWhite)
 for(let hx of [-13.94,-13.66])B(hx,22.22,1.15,.05,.10,.46,0xdad6cc)
 // 入口上方「逸夫教学楼」深铜楷书字牌（贴实于暖橘门楣）
 lettering(-13.80,22.05,3.86,'逸夫教学楼',3.85,.70,signInk,false,false,true)
 // 入口上方2层长窗带与3层架空深处退凹窗
 B(-13.80,22.05,5.15,4.10,.18,2.15,glassBlue,sash,.46)
 B(-13.80,22.14,5.05,4.22,.22,.12,aluWhite,cornice)
 B(-13.80,22.14,7.30,4.22,.20,.12,aluWhite,cornice)
 for(let mx of [-15.10,-13.80,-12.50])B(mx,22.14,5.15,.11,.14,2.15,aluWhite)
 B(-13.80,21.26,9.45,4.10,.18,2.20,glassDeep,curtain,.35)
 B(-13.80,21.34,9.35,4.22,.20,.12,aluWhite,cornice)
 B(-13.80,22.55,12.34,1.20,.42,.06,0xfff2cf,bulb,.82)

 // 1.6 悬挑廊下方1-2层收进墙身 (x-11.55..-6.85, z+21.2..+22.8)
 B(-9.20,22.0,0,4.70,1.60,.45,plinthCol,cornice)
 B(-9.20,22.0,.45,4.70,1.60,7.95,wallShade,stone)
 // 左侧4层大横窗与白眉 + 右偏单列窗（对齐1F/2F/4F）
 B(-13.45,24.04,13.42,4.55,.18,1.88,glassBlue,sash,.38)
 B(-13.45,24.13,13.32,4.68,.24,.12,aluWhite,cornice)
 B(-13.45,24.16,15.32,4.68,.32,.20,archWhite,cornice)
 for(let mx of [-14.85,-12.05])B(mx,24.13,13.42,.11,.14,1.88,aluWhite)
 win(-8.10,22.80,1.28,1.35,1.86,.28)
 win(-8.10,22.80,5.28,1.35,1.86,.42)
 win(-8.10,24.00,13.42,1.35,1.88,.34)

 // 1.7 退凹单列窗过渡缝 (x-6.85..-4.95, z+21.2..+23.2)
 B(-5.90,22.2,0,1.90,2.00,.45,plinthCol,cornice)
 B(-5.90,22.2,.45,1.90,2.00,16.05,wallShade,stone)
 B(-5.90,22.2,16.50,1.90,2.00,.42,copingCol,cornice)
 for(let j=0;j<4;j++)win(-5.90,23.20,1.28+j*4.05,1.18,1.82,.20+j*.14)

 // 1.8 出挑加高楼梯塔与窄竖向天井窗 (x-4.95..-1.55, z+21.2..+24.55, 顶高20.0)
 B(-3.25,22.875,0,3.40,3.35,.45,plinthCol,cornice)
 B(-4.285,22.875,.45,1.33,3.35,19.20,wallMain,stone)
 B(-2.215,22.875,.45,1.33,3.35,19.20,wallMain,stone)
 B(-3.25,22.875,.45,.74,3.35,.90,wallMain,stone)
 B(-3.25,22.875,15.85,.74,3.35,3.80,wallMain,stone)
 B(-3.25,22.65,1.35,.74,2.90,14.50,0x2b3e4c)
 // 窄竖向通高天井窗（深槽退凹4段玻璃 + 白框立挺 + 层间横挺）
 for(let j=0;j<4;j++)B(-3.25,24.18,1.38+j*3.62,.70,.16,3.56,glassBlue,curtain,.32+j*.16)
 for(let s of duo)B(-3.25+s*.36,24.30,1.35,.09,.28,14.52,aluWhite)
 for(let ty of [1.35,4.96,8.58,12.20,15.82])B(-3.25,24.32,ty,.80,.30,.14,aluWhite,cornice)
 // 楼梯塔屋顶、女儿墙压顶与细避雷天线
 B(-3.25,22.875,19.65,2.96,2.90,.16,roofDeck,roof)
 B(-3.25,24.36,19.65,3.46,.42,.38,copingCol,cornice)
 B(-3.25,21.38,19.65,3.46,.42,.38,copingCol,cornice)
 for(let s of duo)B(-3.25+s*1.52,22.875,19.65,.38,2.60,.38,copingCol,cornice)
 B(-3.25,22.4,19.80,.10,.10,2.45,0x8e969e)
 B(-3.25,22.4,21.55,.95,.08,.08,0x8e969e)

 // 1.9 中右侧四层教室主翼 (x-1.55..+17.5, 主墙面 z23.85)
 B(7.975,22.525,3.85,19.05,2.65,12.70,wallMain,stone)
 B(7.975,22.45,16.55,18.70,2.20,.16,roofDeck,roof)
 B(7.975,23.68,16.55,19.12,.42,.48,copingCol,cornice)
 // 1层分区：左侧双窄窗下平齐、中间3跨底层微退凹形成阴影、最右2跨1-2层略前凸
 B(.475,22.525,0,4.05,2.65,.45,plinthCol,cornice)
 B(.475,22.525,.45,4.05,2.65,3.40,wallMain,stone)
 B(7.00,22.10,0,9.00,1.80,.45,plinthCol,cornice)
 B(7.00,22.10,.45,9.00,1.80,3.40,wallShade,stone)
 B(7.00,23.42,3.77,9.00,.86,.08,soffitDark)
 // 最右侧2跨 1-2 层微前凸体块 (x+11.5..+17.5, z+21.2..+24.45, y0..8.45)
 B(14.50,22.825,0,6.00,3.25,.45,plinthCol,cornice)
 B(14.50,22.825,.45,6.00,3.25,7.95,wallWarm,stone)
 B(14.50,24.18,8.40,6.08,.68,.16,copingCol,cornice)

 // 楼梯塔右侧两列单窗 (x-0.50, +1.50, 1F..4F)
 for(let cx of [-.50,1.50]){
  for(let j=0;j<4;j++)win(cx,23.85,1.28+j*4.05,1.24,1.82,.22+((j+1)%3)*.18)
 }

 // 右侧五跨宽教室窗带：4层配标志性白弧檐，1-3层对齐横窗与立挺壁柱
 const bayXs=[4.00,7.00,10.00,13.00,16.00]
 for(let i=0;i<5;i++){
  let bx=bayXs[i],proj=i>=3
  archedWin(bx,23.85,13.42,2.42,1.80,.28+(i%3)*.18)
  win(bx,23.85,9.35,2.42,1.85,.34+((i+1)%3)*.16)
  win(bx,proj?24.45:23.85,5.30,2.42,1.85,.24+(i%4)*.16)
  win(bx,proj?24.45:23.00,1.25,2.34,1.82,.30+((i+2)%3)*.15,proj?sash:curtain,proj?glassBlue:glassDeep)
 }
 // 5跨之间的微凸竖向壁柱与层间线条
 for(let px of [2.50,5.50,8.50,11.50,14.50,17.32])B(px,23.94,8.45,.34,.22,8.10,wallWarm,stone)
 B(7.975,23.93,12.50,19.05,.20,.20,wallShade,cornice)
 B(7.00,23.93,8.45,9.10,.20,.20,wallShade,cornice)

 // 西边敞开。南翼西端向院内错进半个开间。
 // 本地 x 的正方向朝北，z 的正方向朝东。
 for(let a of duo){
  let n=a>0,back=n?-25.21:-11.28,len=14.6-back,zc=(back+14.6)*.5
  let depth=n?9.03:8.07,xc=a*(17.5-depth/2)
  cover(xc,zc,depth,len)
  at(xc,zc,0,()=>{
   B(0,0,0,depth,len,.42,plinthCol,stone)
   B(0,0,.412,depth,len,16.138,n?wallWarm:wallMain,stone)
   B(0,0,16.55,depth-.44,len-.35,.168,roofDeck,roof)
   for(let s of duo)B(s*(depth/2-.155),0,16.545,.336,len,.487,copingCol,6)
   // 外墙的四层拱窗、单跨水泥立柱和散置的分体机。
   for(let facing of duo)at(facing*depth*.5,0,facing*H,()=>{
    const outside=facing===a,count=n?10:8
    lineOf(count,len-.81,(x,u,i)=>{
     // 西头的两个转角略微向院里抬出。
      let offset=i-(n?4:3)
     for(let j=0;j<4;j++){
      let y=j*4.044+1.231,v=((j*7+3*i+3)%13)/13
      if(!j&&outside&&(offset===0||offset===-1)){
       at(x,.123,0,()=>gateGlass(u-.28,3.017,.22,glassDeep,aluWhite,3),.21)
      }else{
       let w=u*(outside?.797:.822)
       B(x,.014,y-.062,w+.173,.19,2.247,soffitDark)
       if(j===3)archedWin(x,.113,y,w,2.083,v)
       else win(x,.115,y,w,2.081,v)
       if(outside&&j>0&&((i+2*j)%4===1||(!n&&i===2)))B(x+u*.356,.532,y-.95,1.036,.724,.773,0xe8e3d7,condenser)
      }
     }
     if(i!==count-1)B(x+u*.5,.047,.4,.291,.33,15.47,wallWarm)
    })
    if(outside){
     at(-(len-.81)/count,.19,0,()=>{
      B(0,1.003,3.582,8.205,2.354,.306,wallMain,6)
      B(0,1.063,3.848,8.42,2.372,.121,copingCol,6)
      at(0,.01,0,()=>steps(8.19,1.522,.242,2))
     })
    }
   })
   at(0,0,0,()=>{
    for(let j=0;j<(n?4:6);j++){
     const z=-len*.4+j*3.9
     B(a*1.49,z,16.71,1.008,1.231,1.413,0xe7e3da,condenser)
     B(a*1.49,z,18.079,.809,1.101,.093,0x76828a,screenWall)
    }
    B(.47,-.43,16.67,.218,len*.84,.209,0xa09c96,6)
    B(-a*1.164,len*.186,16.693,3.24,5.313,1.917,wallShade,stone)
    B(-a*1.164,len*.186,18.583,3.433,5.51,.164,roofDeck,6)
   })
  })
  if(!n)for(let j=0;j<4;j++)B(-15.94,back-.047,1.138+j*4.041,1.232,.18,2.102,glassBlue,sash,.36)
  if(n)at(xc,back,PI,()=>{
   B(0,-.109,16.532,depth+.01,.414,.504,copingCol,6)
   for(let j=0;j<4;j++){
    let y=1.373+j*4.029
    win(-1.774,.04,y,2.977,1.91,(j+1)*.19)
    for(let s of duo)win(2.208+s*.76,.054,y,.927,2.001,.182+j*.17)
   }
  })
 }
 // 南翼西端内收，向北带出短短一段耳房。
 for(let [x,z,w,d] of [[-11.35,-14.985,6.31,7.41]]){
  cover(x,z,w,d)
  B(x,z,0,w,d,16.531,wallMain,stone)
  B(x,z,16.53,w-.286,d-.286,.195,roofDeck,roof)
  at(x,z,0,()=>edges(w,d,(l,i)=>{
   if(i===0)return
   B(0,-.124,16.51,l,.293,.49,copingCol,6)
   lineOf(l>5?2:1,l-.58,(u,step,m)=>{
    for(let j=0;j<4;j++)win(u,.012,1.342+4.012*j,step*.68,1.893,.183*((m+3*j)%6))
   })
  }))
 }
 // 东翼在庭院一侧有连续开窗。后墙的洞口可以从西侧道路直接看到。
 at(0,14.6,PI,()=>{
  for(let j=0;j<4;j++){
   B(.417,.068,.997+j*4.022,17.8,.183,2.427,glassDeep,sash,.268*j)
   B(.417,.203,.871+j*4.022,17.86,.401,.157,copingCol,6)
  }
  for(let i=0;i<=4;i++)B(.42+(i-2)*4.356,.121,.375,.352,.471,15.99,wallMain)
  B(.448,-.151,16.53,18.12,.352,.524,copingCol,6)
 })
 for(let a of duo){
  at(a*17.497,17.89,a*H,()=>{
   for(let j=0;j<4;j++)win(0,.04,1.26+4.04*j,4.236,2.227,.241*j)
   B(0,-.131,16.543,6.85,.319,.46,copingCol,6)
  })
 }
 // 设备散在翼楼转角，屋面一直通到前厅后的设备平台。
 for(let i=0;i<10;i++){
  B(1.796+1.382*i,19.925,16.71,1.056,1.848,.718,0x353e40,screenWall)
  B(1.796+1.382*i,19.836,17.407,1.13,1.718,.082,0x455052,roof)
 }
 B(-9.023,18.24,16.679,4.98,4.007,2.269,wallShade,stone)
 B(-9.023,18.24,18.915,5.236,4.139,.24,roofDeck,6)
 B(-5.1,17.21,16.676,1.717,1.333,1.603,0xeeeadd,condenser)
 const [ax,az]=dot(0,0)
 rect(ax-4.51,az,39.1,17.86,'#c8bdac',0,.4)
 rect(ax-3.93,az,30.14,11.61,'#8aaf65',0,1.44)
 rect(ax-8.61,az,42.21,2.46,'#d8d0c2',0,.14)
 reserve(ax-6.4,az,47,18.6)
}

// Grass between 逸夫教学楼 and the library. A row of bikes sits at the
// edge of the lane, leaving a clear walk from the steps to the tower.
function yiFuLawn(){
 const x=-5.47,z=-182.649
 reserve(-2.512,-181.62,32.165,38.932)
 rect(-3.027,-181.683,31.481,38.939,'#8fb45f',0,1.225)
 rect(-3.64,-181.933,27.3,35.52,'#98bd60',0,1.911)
 rect(-5.22,z,28.861,1.792,'#d8cbb9',0,.318)
 rect(-32.06,-181.743,10.591,38.127,'#bfb49d',0,1.113)
 rect(-35.25,-186.503,3.842,25.948,'#7daa51',0,.87)
 rect(-17.707,-181.62,2.747,36.955,'#b7af9c',0,.344)
 rect(-29.393,z,16.753,1.891,'#cec3aa',0,.219)
 for(let j=0;j<4;j++)bush(-35.457,-198.136+j*2.41,2.417,0x547637)
 for(let j=0;j<3;j++)bush(-35.516,-178.6+j*2.274,2.162,0x668733)
 for(let u of [-3,-2,-1,0,1,2,3,4,5,6,7,8]){
  const t=z+(u+.316)*2.148+(u<0?-2.264:2.931)
  if(t>-165)continue
  parkedCycle(-17.819+.23*sin(u),t,.263*sin(u*.77),[0x426977,0x8d5353,0xc9c0a5,0x5a5e60][u+3&3],u===2||u===-1)
 }
 for(let i of [0,1,2])parkedCycle(-17.766,-198.415+i*2,.15*cos(i*.922),i===1?0x78544a:0x607176)
 // Large shade trees frame the lawn. Keep the centre free on all four sides.
 for(let [i,[tx,tz,h]] of [[7.632,-195.526,13.9],[6.713,-172.013,13.07],[-14.51,-197.64,12.311],[-14.751,-166.863,10.57],[-32.955,-199.674,12.94],[-32.739,-164.691,11.431]].entries()){
  at(tx,tz,i*1.273,()=>lawCamphor(h,i))
  soft(tx,tz,9,8,.632);busy.push([tx,tz,3.826]);treeCount++
 }
 for(let tx of [-12.241,3.782])B(tx,-162.481,.041,.742,.786,.77,0xafa99d,stone)
 for(let k of [-199.571,-165.479])lamp(-26.824,k)
 at(x,z,H,()=>{
  soft(0,0,10.17,10.131,0,.66)
  for(let j=0;j<3;j++)B(0,0,.195*j,10.531-1.083*j,10.387-1.087*j,.197,[0xada49b,0xc3bab1,0xd0c5ba][j],stone)
  // Square paving, round red granite plinth, four folded metal feet.
  for(let i=-2;i<=2;i++)for(let t of [0,H])B(sin(t)*i*1.281,cos(t)*i*1.281,.585,8.27,.029,.013,0x998e83,0,0,t)
  disc(0,0,.589,2.456,.344,0x995a4c,stone,22)
  ring(0,0,.84,2.416,.153,.131,0xbd8073,6,30)
  disc(0,0,.931,2.395,.052,0xc98470,6,26)
  foldedWings()
 })
}
function foldedWings(){
 // Build flat facets in the same mesh as the island. Four identical
 // folds leave a narrow slit at the head and an inverted V below it.
 const tiers=[[0,.788,1.06],[1.979,.465,1.74],[3.156,.264,1.389],[4.284,.046,1.094],[5.944,.042,.682],[7.065,.039,.378]]
 function facet(points,inside,col){
  let [a,b,c]=points.map(([u,y,v])=>new T.Vector3(u,y,v)),n=b.sub(a).cross(c.sub(a)).normalize()
  if(n.dot(a.sub(new T.Vector3(...inside)))<0){points=points.slice().reverse();n.negate()}
  let p=facets.p.length/3,t=rgb(col)
  for(let [x,y,z] of points){
   let [u,v]=dot(x,z)
   facets.p.push(u,y+.979,v)
   facets.n.push(aa*n.x+bb*n.z,n.y,aa*n.z-bb*n.x)
   facets.c.push(...t,47);facets.code.push(part,0);facets.uv.push(0,0)
  }
  for(let j=1;j<points.length-1;j++)facets.i.push(p,p+j,p+j+1)
 }
 for(let sx of duo)for(let sz of duo){
  // Solid internal cores cast a small shadow and stop a walker stepping
  // through the feet. Their extents fit completely inside the metal skin.
  B(.916*sx,.916*sz,.943,.234,.234,2.147,0x646a68)
  B(.746*sx,.746*sz,2.991,.43,.435,1.384,0x757c80)
  const slice=([y,a,b])=>[[a,a],[b,a],[b,.832*b],[.832*b,b],[a,b]].map(([x,z])=>[x*sx,y,z*sz])
  for(let i=1;i<tiers.length;i++){
   let lo=tiers[i-1],hi=tiers[i],p=slice(lo),q=slice(hi)
   const r=(lo[1]+lo[2]+hi[1]+hi[2])/4,mid=[sx*r,(lo[0]+hi[0])/2,sz*r]
   for(let j=0;j<5;j++){
    let k=(j+1)%5,dark=j===0||j===4
    facet([p[j],p[k],q[k],q[j]],mid,tint(dark?0x727c81:j===2?0x949ca3:0xc2cbcf,.963+.047*(i%2)))
   }
   if(i===tiers.length-1)facet(q,mid,0xe2e5e3)
  }
 }
}

// 东区敬文图书馆：四层白色退台围合式院落（54x46天井）、米黄压顶腰带、屋顶矩形中空构架、西侧四层挑出深柱廊、南面深柱廊与宽台阶落地玻璃入口
function eastReadingHall(){
 // 75.8 × 44 的平面在这个街坊内压到 61 × 35。门窗和楼梯随翼楼同步调整。
 const ex=1.13,ez=.768
 const piece=(x,z,y,w,d,h,...surface)=>B(x*ex,z*ez,y,w*ex,d*ez,h,...surface)
 const wWall=0xeee9df,wShade=0xe4dfd3,wBright=0xf7f5ee
 const beige=0xd2b195,beigeCap=0xdfc5a8,plinth=0xb8b3a8
 const stepA=0xcac6bc,stepB=0xbeb8ad,roofDeck=0x8f908c
 const glassDeep=0x36505b,glassBand=0x44626e
 const alu=0xc8cfd2

 function litVal(i,j,s){
  return ((i*5+j*7+s*3)%11)/11*.78+.12
 }
 // 局部辅助：四边女儿墙米黄压顶带 + 顶部可积雪压顶
 function beigeParapet(cx,cz,w,d,y,hBand,hCap){
  let t=.44
  piece(cx,cz+d*.5-t*.5,y,w,t,hBand,beige,cornice)
  piece(cx,cz-d*.5+t*.5,y,w,t,hBand,beige,cornice)
  piece(cx-w*.5+t*.5,cz,y,t,d-t*2,hBand,beige,cornice)
  piece(cx+w*.5-t*.5,cz,y,t,d-t*2,hBand,beige,cornice)
  let cT=t+.12
  piece(cx,cz+d*.5-t*.5,y+hBand,w+.12,cT,hCap,beigeCap,roof)
  piece(cx,cz-d*.5+t*.5,y+hBand,w+.12,cT,hCap,beigeCap,roof)
  piece(cx-w*.5+t*.5,cz,y+hBand,cT,d-t*2-.08,hCap,beigeCap,roof)
  piece(cx+w*.5-t*.5,cz,y+hBand,cT,d-t*2-.08,hCap,beigeCap,roof)
 }

 // 按凌云楼前的立方全景校正柱距。转角在中部略偏西，东侧向南多出约两米。
 const west=20.423,east=23.126,hall=-2.064,xl=-15.511
 const westCols=[xl,-12.332,-6.839,hall],eastCols=[hall,0,4.202,8.249,12.711,17.393]
 const creamEdge=0xd7cec0,steel=0x999d98,tan=0xd2b197
 const bar=(x,z,y,u,v,h,r,c)=>overheadBar(x*ex,z*ez,y,u*ex,v*ez,h,r,c)
 function slab(left,right,back,front,y,h,c,k=0){
  piece((left+right)*.5,(back+front)*.5,y,right-left,front-back,h,c,k)
 }
 function surface(left,right,back,front,h,extra=.863){
  slab(left+.373,right-.373,back+.332,front-.332,h-.049,.19,roofDeck,roofFelt)
  beigeParapet((left+right)*.5,(front+back)*.5,right-left,front-back,h,extra,.119)
 }
 // 小窗有半幅帘和整幅帘。西面六列上下对齐，东面的窄窗接在通长窗带末端。
 function small(x,z,y,w,h,id){
  const c=[0x4a5555,0x596366,0x374c50,0x5a6467,0x425252,0x4a5c62][id%6]
  piece(x,z+.044,y,w+.068,.168,h+.045,0x8b8780,cornice)
  piece(x,z+.126,y+.034,w,.083,h-.071,c,pane,.185+(id%5)*.121)
  if(id%5!==1){
   const all=id%3===0,side=id%2?1:-1
   piece(x+(all?0:w*.238*side),z+.182,y+.053,w*(all?.931:.442),.037,h-.129,id%3?0x94948b:0xa29d91,curtain,.186)
  }
  piece(x,z+.196,y+.024,.052,.076,h-.033,0x93938a)
  piece(x,z+.169,y-.052,w+.158,.272,.086,creamEdge,cornice)
 }
 function band(a,b,z,y,h,id,recess=false){
  const x=(a+b)*.5,w=b-a
  piece(x,z+.042,y,w,.177,h,recess?0x635f55:0x908b80)
  piece(x,z+.144,y+.046,w-.112,.089,h-.106,recess?0x36454b:0x566367,51,litVal(id,2,4))
  piece(x,z+.186,y-.073,w+.095,.284,.124,recess?0xafa89b:0xd4d0c8,cornice)
  if(w>3.092)piece(x,z+.221,y+.045,.062,.079,h-.095,0x9b9f9b)
 }
 cover(0,-.427,54.356*ex,45.338*ez)
 cover(-4.464*ex,24.349*ez,5.867,6.871)
 cover(-28.023*ex,-.814,2.461*ex,24.838*ez)
 cover(28.138*ex,-2.382,2.152*ex,38.435*ez)

 // 最西面比相邻翼楼略高的六窗白墙。二楼右三格为退廊，西山墙保留整面浅墙。
 slab(-27.036,xl,10.566,west,.005,.597,plinth,cornice)
 slab(-27.006,-21.108,10.566,west,.602,8.247,wWall,stone)
 slab(-21.114,xl,10.566,17.826,.602,8.246,wShade,stone)
 slab(-27.006,xl,10.566,west,8.847,7.974,wWall,stone)
 surface(-27.006,xl,10.566,west,16.818,1.279)
 for(let x of [-26.778,-21.184,-15.667])piece(x,west-.108,16.717,.373,.489,1.492,wBright,cornice)
 const slots=[-25.806,-23.986,-22.107,-20.222,-18.468,-16.607]
 for(let i=0;i<6;i++){
  small(slots[i],west,14.027,1.136,1.748,i+3)
  small(slots[i],west,10.144,1.176,1.712,i+8)
  if(i<3)small(slots[i],west,6.467,1.128,1.553,i+1)
 }
 piece(-24.084,west+.094,1.493,4.803,.198,1.817,0x405054,51,.178)
 piece(-24.083,west+.126,3.381,4.852,.178,.482,0x5c6866,curtain,.12)
 piece(-24.064,west+.173,4.786,5.865,.179,.218,tan,cornice)
 piece(-18.329,west+.096,8.631,5.586,.194,.215,tan,cornice)
 piece(-18.307,17.851,5.463,5.269,.212,2.817,glassDeep,51,.343)
 piece(-18.315,17.869,1.082,5.178,.213,3.363,glassDeep,51,.294)
 piece(-18.328,19.083,4.742,5.581,2.688,.271,wBright,cornice)
 piece(-18.334,20.203,5.012,5.547,.214,.579,beige,cornice)
 piece(-18.334,20.218,5.599,5.554,.081,.326,steel,52,.452)
 piece(-18.334,20.228,5.921,5.561,.118,.073,steel,cornice)

 // 西面三跨横窗，上方空框与第二跨的两根立柱一一对齐。
 slab(xl,hall,10.566,16.828,.001,.556,plinth,cornice)
 slab(xl,hall,10.566,16.826,.556,6.973,wShade,stone)
 slab(xl,hall,10.566,west,7.527,8.478,wWall,stone)
 surface(xl,hall,10.566,west,15.998,.967)
 for(let x of westCols){
  piece(x,west-.206,0,.35,.556,16.955,wBright,stone)
  piece(x,west-.223,.004,.484,.631,.553,plinth,cornice)
 }
 for(let i=0;i<3;i++){
  const a=westCols[i]+.195,b=westCols[i+1]-.195
  band(a,b,west,9.263,1.934,i)
  band(a,b,west,12.819,2.016,i+3)
  for(let [y,h]of [[7.976,.271],[11.958,.264],[15.364,.237]])piece((a+b)*.5,west+.123,y,b-a+.063,.177,h,tan,cornice)
 }
 piece(-8.768,west-.068,7.525,13.451,.719,.384,wBright,cornice)
 piece(-8.765,18.567,7.442,13.446,3.432,.116,0xcac2b1,cornice)
 for(let x of [-14.017,-10.934,-8.224,-5.488,-3.361])piece(x,18.927,7.379,.238,.226,.069,0xffe7b4,bulb)
 const tx=-9.582
 for(let z of [17.427,20.167]){
  piece(tx,z,18.949,5.594,.539,.462,wBright,cornice)
  piece(tx,z,19.409,5.862,.636,.993,tan,cornice)
  piece(tx,z,20.387,5.981,.721,.151,beigeCap,roof)
  for(let x of [-12.332,-6.839])piece(x,z,16.612,.417,.578,3.858,wBright,stone)
 }
 for(let x of [-12.336,-6.834]){
  piece(x,18.779,18.955,.437,2.805,.448,wBright,cornice)
  piece(x,18.786,19.405,.529,2.819,.998,tan,cornice)
  piece(x,18.772,20.391,.607,2.897,.146,beigeCap,roof)
 }
 piece(tx,19.941,16.881,1.451,.442,2.126,wShade,stone)
 piece(tx,20.221,17.282,.813,.113,.324,0x625d50,screenWall)
 piece(tx,20.202,17.772,.89,.156,.156,0xc5b291,cornice)
 piece(-13.925,16.871,1.005,2.779,.186,3.827,glassDeep,51,.327)
 piece(-13.921,18.623,4.871,2.794,3.532,.232,wBright,cornice)
 piece(-13.933,20.178,5.065,2.802,.234,.732,beige,cornice)
 piece(-13.925,16.877,5.102,2.734,.189,2.282,glassDeep,51,.235)

 // 南面较窄的长阶由西端数起约三分之一。左边白色小雨棚，右边单车区。
 const entry=-4.449,up=2.564,run=6.517/14
 slab(-6.871,-2.048,16.796,21.837,.009,up-.173,plinth,stone)
 slab(-6.941,-2.017,16.781,21.868,up-.165,.165,stepA,stone)
 for(let i=0;i<14;i++){
  const z=28.363-(i+.5)*run,h=(i+1)*up/14
  piece(entry,z,.009,4.384,run+.011,h-.009,i%3?stepA:stepB,stone)
  piece(entry,z+run*.409,h-.052,4.389,.097,.061,0xe0d9ce,cornice)
  for(let s of duo){
   piece(entry+s*2.317,z,.014,.258,run+.015,h+.308,wWall,stone)
   piece(entry+s*2.317,z,h+.316,.291,run+.023,.086,creamEdge,cornice)
   if(i%3===0||i===13)piece(entry+s*2.318,z,h+.377,.052,.064,.613,0x8b8d82,cornice)
  }
 }
 for(let s of duo){
  const x=entry+s*2.314
  for(let h of [.793,1.042]){
   bar(x,28.306,h+.074,x,21.869,up+h,.069,steel)
   piece(x,21.185,up+h-.032,.059,1.464,.061,steel,cornice)
  }
  piece(x,21.087,up,.276,1.52,.419,wWall,stone)
  piece(x,20.561,up+.409,.059,.062,.693,steel,cornice)
 }
 function door(cx,w,h){
  const v=w/4
  piece(cx,16.891,h,w+.136,.268,7.429-h,0x3a4140)
  for(let j=0;j<4;j++){
   const x=cx+(j-1.5)*v
   piece(x,17.062,h+.067,v-.052,.121,2.61,0x384d52,pane,.121+j*.128)
   piece(x,17.072,h+2.765,v-.056,.119,4.476-h,0x556467,curtain,.283)
   piece(x,17.15,h+1.287,v-.137,.038,.064,0xa97e57)
   piece(x-(j%2?1:-1)*v*.388,17.184,h+.952,.041,.067,.718,0xcdbea6)
  }
  piece(cx,17.102,h+2.673,w+.093,.127,.083,alu,cornice)
 }
 door(entry,4.192,up)
 door(-9.601,4.849,.511)
 for(let j=0;j<3;j++)piece(-9.582,19.777-j*.421,.008,5.039,3.809-.769*j,.166*(j+1),stepA,stone)
 piece(-9.579,20.021,4.475,5.352,5.79,.196,0xb5ae9e,cornice)
 piece(-9.579,20.009,4.668,5.391,5.873,.174,wBright,roof)
 piece(-9.582,22.958,4.482,5.491,.172,.421,wBright,cornice)
 for(let s of duo){
  piece(-9.579+s*2.434,22.573,.017,.222,.247,4.491,wBright,stone)
  piece(-9.579+s*1.262,21.836,4.396,.309,.289,.091,0xffebbe,bulb)
 }
 piece(-9.562,20.08,5.737,5.243,.22,.647,beige,cornice)
 piece(-9.563,20.082,6.359,5.236,.18,.071,wBright,cornice)
 piece(-9.569,18.574,5.626,5.282,3.263,.152,wBright,cornice)
 for(let s of duo){
  bar(-11.556,19.009+s*.797,6.131,-8.331,19.009+s*.797,5.41,.091,steel)
  piece(-11.542,19.007+s*.791,5.653,.064,.081,.488,steel)
  piece(-8.331,19.007+s*.791,4.829,.068,.067,.587,steel)
 }

 // 面向广场的东翼有玻璃折角。第二排西头为退入的两跨敞廊，东头多出一跨长窗。
 slab(hall,27,9.519,20.012,.005,.54,plinth,cornice)
 slab(hall,27,9.519,20.012,.54,7.051,wShade,stone)
 slab(hall,8.251,9.519,20.043,7.59,4.152,wShade,stone)
 slab(8.242,27,9.519,east,7.59,4.152,wWall,stone)
 slab(hall,27,9.519,east,11.724,4.261,wWall,stone)
 surface(hall,27,9.519,east,15.983,.977)
 for(let i=0;i<5;i++){
  const a=eastCols[i],b=eastCols[i+1],x=(a+b)*.5,w=b-a
  band(a+.224,b-.221,east,12.783,2.042,i+6)
  if(i===1||i===2){
   band(a+.229,b-.208,20.047,9.108,2.011,i+10,true)
   piece(x,21.467,8.389,w,3.256,.226,wBright,cornice)
   piece(x,east-.128,8.584,w-.23,.225,.521,wWall,cornice)
   piece(x,east-.137,9.101,w-.18,.158,.113,creamEdge,cornice)
   piece(x,east-.123,9.228,w-.186,.077,.336,0xb8b5aa,52,.438)
   piece(x,east-.117,9.56,w-.183,.088,.062,steel)
  }else{
   if(i===0)slab(a,b,19.937,east,7.597,4.156,wWall,stone)
   band(a+.238,b-.227,east,9.209,2.015,i+10)
  }
  band(a+.253,b-.261,20.009,1.028,3.011,i+17,true)
  band(a+.249,b-.263,20.015,5.214,2.158,i+27,true)
  piece(x,21.535,4.212,w,3.158,.288,wBright,cornice)
  piece(x,east-.227,4.504,w-.175,.211,.829,tan,cornice)
  piece(x,east-.234,5.329,w-.174,.241,.093,wBright,cornice)
  for(let [y,h]of [[7.991,.263],[11.966,.248],[15.377,.227]])piece(x,east+.086,y,w-.148,.172,h,tan,cornice)
  piece(x,21.901,7.536,.243,.218,.072,0xffe5b2,bulb)
 }
 for(let x of [...eastCols,21.668,26.793]){
  piece(x,east-.201,.014,.366,.472,x===21.668?11.587:16.941,wBright,stone)
  piece(x,east-.198,.007,.505,.598,.543,plinth,cornice)
 }
 piece(7.706,21.554,7.589,19.542,3.264,.406,wBright,cornice)
 piece(7.712,21.572,11.67,19.559,3.234,.284,wBright,cornice)
 for(let y of [9.215,12.779]){
  piece(hall-.038,21.785,y,.168,2.207,2.062,0x49575a,51,.274)
  piece(hall-.147,21.803,y-.072,.272,2.184,.119,0xd9d2c6,cornice)
 }
 for(let y of [7.993,11.956,15.364])piece(hall-.045,21.788,y,.217,2.841,.248,tan,cornice)
 piece(hall-.019,21.58,16.139,.49,3.149,.858,tan,cornice)
 for(let i=0;i<6;i++){
  const x=18.205+i*1.568
  small(x,east,13.09,.928,1.642,i+13)
  if(i>2)small(x,east,9.373,.969,1.726,i+18)
 }
 band(17.65,21.473,east,9.238,2.027,21)
 slab(17.337,27,19.986,east,.005,.595,plinth,cornice)
 slab(17.397,27,19.966,east,.598,6.997,wWall,stone)
 for(let x of [19.539,24.192]){
  band(x-1.818,x+1.834,east,1.221,2.671,17)
  band(x-1.804,x+1.843,east,5.014,2.202,22)
 }
 piece(22.135,east+.065,4.228,9.428,.176,.27,tan,cornice)

 // 侧墙的四层悬挑在西南角收住，晒在墙面的几台空调在全景里能看清。
 slab(-25.715,-20.814,-8.919,10.583,.003,.577,plinth,cornice)
 slab(-25.696,-20.814,-8.919,10.583,.577,11.875,wWall,stone)
 slab(-28.712,-20.814,-8.919,10.583,12.441,4.377,wWall,stone)
 surface(-28.712,-20.814,-8.919,10.583,16.81,1.272)
 piece(-28.368,.817,12.165,.722,19.619,.344,wBright,cornice)
 for(let z of [-8.526,-3.941,1.123,5.313,10.112]){
  piece(-28.281,z,.009,.461,.645,12.311,wBright,stone)
  piece(-28.292,z,.005,.547,.762,.426,plinth,stone)
  piece(-27.049,z,11.907,2.811,.41,.398,creamEdge,cornice)
 }
 for(let y of [4.329,8.196]){
  piece(-27.014,.811,y,2.648,19.553,.338,wBright,cornice)
  piece(-28.241,.811,y+.297,.215,19.627,.761,tan,cornice)
  piece(-28.255,.811,y+1.056,.22,19.627,.116,wBright,cornice)
  B(-28.248*ex,.815*ez,y+1.186,19.527*ez,.062*ex,.278,steel,52,.682,-H)
  piece(-28.248,.819,y+1.467,.098,19.526,.069,steel)
 }
 for(let i=0;i<8;i++){
  const z=9.251-i*2.409
  piece(-28.761,z,13.951,.167,1.513,1.92,0x444f52,51,.148+(i%5)*.114)
  piece(-28.792,z,13.843,.283,1.708,.115,0xd5d0c3,cornice)
  if([0,2,3,6].includes(i)){
   piece(-29.002,z+.052,13.278,.485,1.279,.616,0xe5e0d3,condenser)
   piece(-29.059,z+.065,13.164,.567,1.394,.128,0x89887c,cornice)
  }
 }
 for(let z of [-6.101,-1.291,3.405,8.057])for(let j=0;j<3;j++){
  piece(-25.753,z,1.016+3.881*j,.194,3.909,2.728,glassDeep,51,litVal(j,round(z+7),3))
  piece(-25.821,z,.937+3.881*j,.278,4.134,.134,creamEdge,cornice)
 }

 // 东侧白色小盖之间是窄廊，沿廊保留开缝斜撑和浅树池。
 slab(21.103,27.006,-10.647,9.545,.005,.588,plinth,cornice)
 slab(21.103,27.006,-10.647,9.545,.591,15.372,wWall,stone)
 surface(21.103,27.006,-10.647,9.545,15.955,.957)
 for(let z of [-7.873,-2.991,1.885,6.783,12.038,17.626])for(let j=0;j<4;j++){
  piece(27.071,z,1.182+3.847*j,.172,4.235,2.362,glassBand,51,litVal(j,round(z+8),3))
  piece(27.106,z,1.079+3.847*j,.312,4.344,.121,creamEdge,cornice)
 }
 for(let z of [-21.634,14.36]){
  piece(28.132,z,.026,2.184,3.53,3.629,wWall,stone)
  piece(28.153,z,3.617,2.417,3.688,.244,wBright,roof)
  piece(29.268,z,.677,.231,2.618,2.64,0x465558,51,.419)
 }
 piece(28.188,-3.637,.012,2.408,32.82,.133,stepB,stone)
 piece(29.183,-3.671,3.426,.203,32.439,.263,creamEdge,cornice)
 for(let i=0;i<=7;i++){
  const z=-19.756+i*4.598
  piece(29.191,z,.141,.181,.274,3.338,wBright,stone)
  piece(28.104,z,3.418,2.391,.225,.254,wBright,cornice)
  if(i!==7){
   bar(29.143,z,3.551,27.03,z+4.59,3.582,.134,0xc5bbab)
   piece(29.518,z+2.291,.017,.676,3.424,.354,0xc6bbae,stone)
   piece(29.568,z+2.292,.373,.532,3.164,.381,0x71894a,pine)
  }
 }

 // 校医院从体育馆前回拍的北墙下部。柱间有窄亮窗，下排浅色帘幕，白梁稍高。
 function readingBack(left,right,back,front,n,h,middle=false){
  slab(left,right,back,front,.003,.562,plinth,cornice)
  slab(left,right,back,front,.565,h-.563,wWall,stone)
  surface(left,right,back,front,h,middle?.839:.963)
  const w=(right-left)/n
  for(let i=0;i<=n;i++){
   const x=left+i*w
   piece(x,back-.198,.011,.372,.479,h+.671,wBright,stone)
   piece(x,back-.203,.035,.475,.592,.623,plinth,cornice)
   if(i===n)continue
   const u=x+w*.5
   piece(u,back-.077,.831,w-.434,.196,2.823,0x737c79,51,.293)
   piece(u,back-.214,.917,w-.508,.09,2.269,i%3?0xb1aba1:0xb9b4a9,curtain,.114)
   piece(u,back-.289,.936,w-.553,.048,2.229,0xe1ded1,52,.593)
   for(let k of [-1,0,1])piece(u+k*w*.228,back-.337,.909,.063,.096,2.317,0x676963)
   piece(u,back-.113,3.43,w-.316,.342,.382,0xeae5d8,cornice)
   piece(u,back-.098,3.861,w-.473,.201,.738,0x435158,curtain,.227)
   for(let j=0;j<3;j++){
    const y=5.546+j*3.625
    piece(u,back-.057,y,w-.461,.198,2.121,glassBand,51,litVal(i,j,2))
    piece(u,back-.106,y-.102,w-.266,.284,.123,creamEdge,cornice)
   }
   if(middle)piece(u,back-.051,16.128,w-.496,.191,1.757,0x617174,51,.253)
   if(!middle&&i%3===1){
    piece(x+.119,back-.678,5.362,.891,.602,.712,0xe6e2d4,condenser)
    piece(x+.118,back-.615,5.246,.996,.791,.132,0x888a7e,cornice)
   }
  }
  for(let y of [4.789,8.301,11.993,15.552])piece((left+right)*.5,back-.071,y,right-left,.264,.211,tan,cornice)
 }
 readingBack(-27.025,-3.336,-23.037,-8.911,6,15.948)
 readingBack(-3.353,7.651,-23.874,-10.618,3,18.546,true)
 readingBack(7.636,27.009,-23.055,-10.617,5,15.948)
 slab(-3.354,-1.208,-10.637,-8.911,.001,15.94,wWall,stone)
 piece(-4.793,-23.413,.013,2.204,1.143,16.949,wShade,stone)
 piece(-4.799,-23.429,16.941,2.333,1.286,.189,wBright,cornice)
 piece(-4.795,-23.978,14.229,1.762,.211,1.472,0x606663,screenWall)
 for(let s of duo)for(let z of [-19.747,-14.312])for(let j=0;j<4;j++){
  piece(s*27.066,z,1.211+3.847*j,.196,4.667,2.388,glassBand,51,litVal(j,round(z+20),s+1))
 }

 // 两眼天井受中部书库分隔。西井略宽，东西两井西沿各有三道白梁。
 slab(-1.224,5.564,-10.653,10.658,.012,15.972,wShade,stone)
 surface(-1.217,5.557,-10.647,10.596,15.972,.591)
 for(let [a,b,c,d] of [[-20.814,-1.224,-8.912,10.582],[5.564,21.103,-10.618,9.535]]){
  const x=(a+b)*.5,z=(c+d)*.5,w=b-a,t=d-c
  piece(x,z,.013,w+.114,t+.123,.159,stepB,stone)
  piece(x+.517,z,.169,w-5.746,t-5.131,.153,0xafa997,stone)
  piece(x+.512,z,.316,w-6.114,t-5.472,.211,0x8da05d,pine)
  piece(x+.511,z,.523,w-5.904,1.365,.031,0xc0bca3,cornice)
  for(let j=0;j<4;j++){
   const y=1.236+j*3.758
   for(let s of duo){
    piece(x+s*(w*.5-.063),z,y,.199,t-1.107,2.456,glassBand,51,litVal(j,s+1,3))
    piece(x,z+s*(t*.5-.066),y,w-.876,.193,2.456,glassBand,51,litVal(j,s+1,2))
    piece(x+s*(w*.5-.124),z,y+2.721,.301,t,.224,wBright,cornice)
    piece(x,z+s*(t*.5-.116),y+2.718,w,.297,.233,wBright,cornice)
   }
  }
  for(let i=1;i<5;i++){
   const u=a+w*i/5,v=c+t*i*.2
   for(let s of duo){
    piece(x+s*(w*.5-.157),v,.161,.348,.428,15.836,wBright,stone)
    piece(u,z+s*(t*.5-.177),.164,.346,.482,15.831,wBright,stone)
   }
  }
  for(let i=1;i<=3;i++){
   const v=c+t*i*.25
   piece(a+2.264,v,15.699,4.597,.433,.531,wBright,cornice)
   piece(a+4.318,v,.148,.392,.427,15.596,wBright,stone)
  }
  piece(a+4.317,z,15.632,.369,t,.647,wBright,cornice)
  for(let j=1;j<5;j++)piece(a+2.207,z,j*3.847,4.521,t-.17,.278,0xd7d6c8,cornice)
  for(let j=1;j<=3;j++)piece(a+4.354,z,j*3.847+.279,.188,t-.11,.812,beige,cornice)
 }
}

// 21 号全景东端的方灯、球形路障和树池。保留整条广场中线通道。
function eastReadingLamp(x,z,high=false){
 const dark=0x393833,h=high?3.548:.736
 B(x,z,.011,.278,.271,.136,0x474747)
 B(x,z,.138,high?.105:.181,high?.105:.181,h-.103,dark)
 if(high){
  B(x,z,h-.033,.241,.241,.239,dark,cornice)
  B(x,z,h+.175,.619,.612,.192,0xffe7b1,bulb,.582)
  B(x,z,h+.368,.811,.813,.082,0x67675f,cornice)
  B(x,z,h+.442,.562,.565,.054,0x8f8b7b,cornice)
 }else{
  B(x,z,h-.027,.255,.249,.38,0xffe5ad,bulb,.618)
  B(x,z,h+.351,.302,.301,.077,dark,cornice)
  for(let a of duo)for(let b of duo)B(x+.12*a,z+.119*b,h-.034,.035,.034,.396,dark)
 }
 lamps.push([x,h+.194,z])
}
function eastReadingBall(x,z){
 for(let i=0;i<7;i++){
  const y=(i+.5)/7*2-1,w=.639*sqrt(1-y*y)
  B(x,z,.011+i*.09,w,w*.731,.092,i===0?0xaaa89e:0xd6d2c9,cornice)
  B(x,z,.011+i*.09,w*.712,w,.093,i===0?0xaeada2:0xd1cdc4,cornice)
 }
 soft(x,z,.788,.782)
}
function eastJingPlazaSide(s){
 const saved=seed
 seed=104563+s
 rect(673.613,38+s*3.967,4.171,8.077,'#d9cdb8')
 rect(740.017,38+s*3.967,2.867,8.072,'#d9cdb8')
 for(let [u,x] of [686.218,725.632].entries()){
  const z=38+6.133*s
  rect(x,z,21.841,3.157,'#746451',0,.162)
  for(let k of duo){
   B(x,z+k*1.482,.005,21.787,.147,.167,0xdecfb9,cornice)
   B(x+k*10.833,z,.005,.161,3.039,.174,0xd3c6ad,cornice)
  }
  for(let i=0;i<10;i++){
   const a=x-9.564+i*2.127
   const h=.272+.038*sin(i*2+s)
   B(a,z,.014,2.149,2.766,h,0x77423a,pine)
   B(a+.088,z-.076,h-.016,1.915,2.47,.084,i%3?0x6b4b40:0x754739,pine)
   for(let k of duo){
    const u=a+.466*cos(i*1.112+k),v=z+k*.798
    B(u,v,h+.065,.787+.274*cos(i),.629,.074+.117*(1+.47*sin(i)),i%2?0x794137:0x6a4832,pine)
    B(u+.064,v-.083,h+.212,.432,.407,.098,i%3?0x7c5041:0x825642,pine)
   }
  }
  for(let i=0;i<3;i++){
   const a=x-7.176+i*7.155,r=.179+.177*(.5+.5*cos((i+1)*1.392))
   tree(a,z+.097*sin(i+s),3.834+.547*cos(i*.913+s),r,{trunk:.712,crown:1.112})
   B(a,z+.097*sin(i+s),.307,.194,.191,.557,0xe7e5d5,cornice)
  }
  for(let a of [x-10.587,x-3.317,x+3.438,x+10.446])eastReadingLamp(a,z+s*1.741)
  // 临近中线的两层浅色花坛，两侧错开。
  const cx=x+(u?-.666:.578)+s*.435
  B(cx,38+2.992*s,.007,18.778,1.826,.254,0xd9cbb8,stone)
  B(cx,38+2.991*s,.257,18.851,1.884,.084,0xe9dcca,cornice)
  B(cx,38+2.993*s,.338,18.489,1.561,.126,0x786449)
  for(let i=0;i<7;i++){
   const a=cx-7.648+i*2.552
   B(a,38+2.956*s,.459,2.569,1.261,.469+.018*(i%2),0x4d6c31,pine)
   B(a,38+2.949*s,.916,2.427,1.148,.128,i%3?0x638539:0x6f913f,pine)
  }
 }
 const x=706.057+s*5.478,z=38+s*4.327
 B(x,z,.009,3.653,3.705,.231,0xd5c6ae,stone)
 B(x,z,.228,3.687,3.75,.094,0xe9dbbf,cornice)
 B(x,z,.318,3.338,3.378,.473,0x5c7539,pine)
 B(x,z,.783,3.158,3.163,.146,0x738d41,pine)
 eastReadingLamp(662.701,38+8.147*s)
 // 广场外侧可移动的红白停车导向架。
 at(675.844,38+s*6.982,-H,()=>{
  B(0,0,.203,1.116,.071,.465,0xebe8dc)
  B(0,.041,.224,1.061,.053,.421,0x335c85)
  lettering(-s*.158,.095,.436,'P',.38,.446,0xfffbf2)
  for(let k of duo){
   B(k*.669,0,.009,.073,.446,.057,0x6c716c)
   B(k*.668,0,.058,.052,.049,.774,0xece9dd)
   B(k*.668,0,.248,.061,.058,.188,0xb74739)
   B(k*.668,0,.591,.061,.058,.174,0xb74836)
   overheadBar(s*.217,.092,.433+k*.122,s*.382,.092,.433,.044,0xf4efe3)
  }
  B(0,0,.786,1.367,.057,.064,0xece9df)
  for(let i of [-1,0,1])B(i*.474,.002,.781,.232,.069,.072,0xb44437)
 })
 for(let u=0;u<12;u++)rect(677.698+u*5.248,38+s*4.064,.132,7.941,'#c2a68f')
 rect(706.92,38+s*6.893,64.76,.137,'#c8ad92')
 for(let u of [673.02,739.075])for(let d of [4.924,6.875])eastReadingBall(u,38+s*d)
 seed=saved
}
function eastReadingForecourt(){
 const save=seed
 seed=104217
 reserve(705.322,16.852,66.328,14.413)
 reserve(705.706,-28.392,63.625,5.722)
 reserve(673.438,-7.461,3.575,48.427)
 rect(705.926,-28.772,62.712,4.748,'#acaaa3',0,.221)
 rect(706.553,16.111,33.547,16.225,'#c8c2b7',0,.512)
 rect(698.229,16.145,12.978,16.467,'#d3cabd',0,.472)
 rect(700.941,19.322,5.56,10.181,'#dbd2c4',0,.174)
 rect(705.388,10.047,61.724,2.467,'#c2bcae',0,.253)
 rect(674.631,-2.313,4.289,41.987,'#bdb8a9',0,.415)
 rect(675.459,17.903,5.244,9.413,'#bfb9ac',0,.21)
 rect(676.654,23.32,5.619,2.082,'#c2b8aa',0,.145)
 rect(739.304,-10.439,4.689,34.813,'#b9b39e',0,.505)
 // 通往门廊的亮色石阶和草地侧石。
 for(let [x,z,w,d]of [[684.014,17.608,11.28,11.963],[730.549,17.554,13.081,11.964]]){
  rect(x,z,w,d,'#a6bd71',0,.293)
  B(x,z+d*.5,.014,w,.121,.154,0xbdb7a6,cornice)
  B(x,z-d*.5,.012,w,.126,.151,0xc4bba7,cornice)
  for(let s of duo)B(x+s*w*.5,z,.015,.121,d,.151,0xc0b5a5,cornice)
 }
 for(let [i,[x,z,h]] of [[679.795,14.863,5.941],[684.052,15.371,7.311],[688.383,18.907,4.711],[726.319,14.917,4.866],[731.721,17.529,6.372],[735.334,14.657,4.876],[676.305,-30.54,6.832]].entries()){
  tree(x,z,h,.202+.098*sin(i*.839),{trunk:.643,crown:i%3?.915:.724})
  const w=round(h*.336)*.25*.643+.027
  B(x,z,.007,w,w,1.049,0xe1e0cd,cornice)
 }
 // 西巷两侧成排白干树，挑廊在树冠上方伸出。
 for(let s of duo)for(let i=0;i<(s>0?5:6);i++){
  const x=s>0?672.061+.065*sin(i):662.534+.294*sin(i+.829)
  const z=-20.891+i*8.031+(s>0?.196:.522)
  const h=(s>0?9.371:10.196)+.401*cos(i+s)
  const trunk=round(h*.336)*.25*.541+.036
  // 枝干向路面伸，树冠避开挑廊下的净空。
  const t=.169+.083*(1+sin(.41*i+.72*s)),u=x-(s>0?1.747:-.778),r=s>0?2.991:3.341
  treeCount++
  B(x,z,.011,trunk-.028,trunk-.022,h*.571,0x72543d)
  soft(u,z,r*2.463,r*2.231,0,1.247)
  for(let k of duo){
   const a=u+k*.788,b=z+k*1.365
   overheadBar(x,z,h*.316,a,b,h*.547,.173,0x715139)
   B(a,b,h*.434,r*1.362,r*1.383,h*.311,0xdddacc,1,t)
   B(a-.145,b,h*.713,r*1.165,r*1.116,h*.214,0xf0eee4,1,t)
  }
  B(u,z,h*.497,r*1.997,r*1.902,h*.358,0xeeeee3,1,t)
  B(u,z,h*.853,r*1.474,r*1.457,h*.138,0xeceadd,1,t)
  B(u-.274,z+.338,h*.992,r*.889,r*.934,h*.102,0xf9f6e9,1,t)
  B(x,z,.011,trunk,trunk,1.162+.119*sin(i),0xe4e0cd,cornice)
 }
 for(let x of [681.213,732.715])eastReadingLamp(x,21.543,true)
 // 长阶东侧三条自行车带及西巷一列，车头与车身略有偏角。
 const colours=[0x626b75,0x3c697f,0x524b47,0x9c6d57,0x45434b,0x78948e,0xa9a797]
 for(let [i,x]of [707.852,714.339,720.804].entries()){
  rect(x,16.193,2.778,7.712,'#b4aea2',0,.193)
  for(let s of duo)rect(x+s*1.334,16.197,.106,7.71,'#e8e1cf')
  for(let j=0;j<7;j++){
   if(i===0&&j===3||i===2&&j===5)continue
   parkedCycle(x+.074*cos(j),13.034+j*1.038,.182*sin(i+j*1.212)+(i===1?PI:0),colours[(i*3+j)%7],(i+j)%5===2)
  }
 }
 for(let i=0;i<5;i++)parkedCycle(675.313+.115*sin(i*.829),14.203+i*1.107,.301+.183*cos(i*1.291),colours[(i*2)%7],i===3)
 for(let x of [662.466,663.882,672.001,674.155])eastReadingBall(x,22.193)
 // 蓝色 P 左箭头、双色分类桶和白色公告板。小字在照片中无法辨读。
 at(677.116,22.633,-.643,()=>{
  B(0,0,.013,.649,.424,.108,0xbdb8a7,cornice)
  for(let s of duo)B(s*.096,0,.095,.041,.057,1.866,0x9d9f99)
  B(0,.083,1.046,.492,.109,1.124,0xebe8d8)
  B(0,.153,1.085,.432,.069,1.057,0x264981)
  lettering(0,.223,1.871,'P',.396,.493,0xf5f3e8)
  B(0,.223,1.339,.336,.036,.056,0xfbfbef)
  for(let s of duo)overheadBar(-.137,.219,1.369,-.035,.219,1.369+s*.119,.048,0xf3f1e3)
 })
 at(678.823,19.028,-.816,()=>{
  for(let x of [-.402,.402])B(x,0,.01,.069,.072,1.181,0x7c7d72)
  B(0,0,.938,1.278,.116,1.601,0xeae9df)
  B(-.316,.073,2.317,.414,.039,.104,0xa05b58)
  for(let j=0;j<3;j++)B(j===2?-.154:0,.073,2.081-j*.094,j===2?.686:.977,.038,.026,0x9f9e99)
 })
 at(676.546,20.057,-.83,()=>{
  for(let s of duo){
   B(s*.309,0,.017,.555,.438,.948,0x808889)
   B(s*.318,.012,.939,.581,.48,.18,s>0?0x53808a:0x748166)
   B(s*.306,.248,.938,.424,.045,.129,0x41484a)
   B(s*.318,0,1.113,.612,.519,.086,0xb3b6ab,cornice)
  }
 })
 seed=save
}

// 原丝绸工学院图书馆。格门、旧木匾、外墙与挑檐参照 2017 年《东吴图情通讯》第 4 期。
function northReadingHall(){
 const wallA=0xa2988b,wallB=0x998e82,lintel=0x72685c,honey=0xcda159,glass=0x455557
 const h=16.13,fh=3.109
 function wing(x,z,w,d,height,lobby=false){
  cover(x,z,w,d)
  const inset=lobby?2.777:0,zBase=z-inset*.5
  B(x,zBase,0,w,d-inset,.609,0x827e77,stone)
  B(x,zBase,.609,w,d-inset,height-.609,wallA,stone)
  if(lobby){
   const zFace=z+(d-inset)*.5
   for(let s of duo){
    B(x+s*4.615,zFace,.007,2.96,inset+.012,4.341,wallB,6)
    B(x+s*2.213,zFace-.256,.011,1.861,inset-.447,4.316,0x796e60,6)
    B(x+s*1.223,zFace-.187,.545,.123,inset-.573,2.777,0x766856,6)
   }
   B(x,zFace,4.279,w,inset+.013,height-4.28,wallA,stone)
  }
  B(x,z,height-.017,w+1.627,d+1.605,.315,lintel,cornice)
  B(x,z,height+.285,w+.922,d+.902,.282,0x66625e,roof)
  for(let s of duo)B(x,z+s*(d/2+.617),height-.411,w+1.502,.561,.439,honey,cornice)
 }
 wing(-6.93,-4.545,56.472,11.774,h)
 wing(1.19,6.264,12.19,9.859,14.732,true)
 // 书库五层。搬迁照片里的黑钢小窗在上下扇间另有窄横框，以下只复原分格。
 function steelBays(x,z,angle,n,span,levels,seam=fh){
  at(x,z,angle,()=>{
   const inc=span/n
   for(let j=0;j<levels;j++){
    const y=.62+seam*j
    for(let i=0;i<n;i++){
     const u=(i-(n-1)/2)*inc,q=inc*(seam>3.25?.579:.603),wy=y+.615,wh=seam*.641
     B(u,.054,wy,q,.169,wh,(j+3*i)%5===2?0x657170:glass,28,.18+((i*3+j*7)%13)*.043)
     for(let s of duo)B(u+s*q*.169,.147,wy,.048,.066,wh,0x3c403a)
     for(let t of [.489,.731])B(u,.155,wy+wh*t,q,.078,.055,0x40413c)
     B(u,.147,wy-.124,q+.173,.352,.133,lintel,6)
    }
    B(0,.113,y+seam-.372,span+.095,.308,.268,wallB,stone)
   }
   for(let i=0;i<=n;i++)B((i-n*.5)*inc,.065,.592,.248,.289,seam*levels-.119,wallB,stone)
  })
 }
 steelBays(-20.003,1.349,0,9,29.897,5)
 steelBays(14.258,1.349,0,4,13.643,5)
 steelBays(-6.93,-10.432,PI,16,55.67,5)
 steelBays(-35.171,-4.545,-H,2,7.074,5)
 steelBays(21.294,-4.545,H,2,7.37,5)
 for(let s of duo){
  steelBays(1.19+s*6.093,6.27,s*H,2,9.18,4,3.501)
  B(1.19+s*6.155,6.311,14.361,.669,11.434,.413,honey,cornice)
  B(1.19+s*5.827,11.262,.112,.172,.23,14.479,0x76685b)
  B(1.19+s*5.827,11.311,14.081,.326,.314,.576,0x676359)
  for(let y of [4.843,7.981,11.093])B(1.19+s*5.663,11.438,y,1.004,.83,.627,0xd2c6ac,condenser)
 }
 at(1.19,11.195,0,()=>{
  for(let j=0;j<3;j++){
   const y=5.153+j*3.141
   for(let k=-1;k<=1;k++){
    let u=k*3.222
    B(u,.046,y,2.531,.177,2.326,(k+j)%3===2?0x62645b:glass,28,.137+j*.224+.071*k)
    for(let i of [-1,0,1])B(u+i*.621,.147,y,.067,.089,2.326,0x3f403b)
    for(let n of [.51,1.14,1.722])B(u,.157,y+n,2.536,.068,.069,0x3a3831)
    B(u,.123,y-.137,2.746,.373,.139,lintel,6)
   }
   for(const x of [-4.773,-1.551,1.551,4.773])B(x,.18,y-.352,.272,.29,3.156,wallB,stone)
   B(0,.191,y-.259,10.187,.421,.174,0x867d71,6)
  }
  // 《东吴图情通讯》总第 21 期。两侧各三格，细格栅中间夹着一对相连的菱形。
  // 门扇在照片中打开，给木匾留出独立深度。只复原能看到的门洞和里面一段灰墙。
  const iron=0x4c392e,weathered=0x6e5040,br=0x594135
  B(0,-.237,.012,6.631,2.905,.546,0xb5aea0,6)
  B(0,-1.784,.017,2.536,1.968,.533,0x928c7e,6)
  B(0,-1.507,3.396,6.396,2.497,.902,0x8e887b,6)
  // 照片上，门内墙面在一条细横线的上方折向右手边。
  for(let [x,z,a,w,c] of [[-.589,-2.384,.309,1.527,0x757b78],[.711,-2.327,-.448,1.438,0x616563]]){
   at(x,z,a,()=>{
    B(0,0,.511,w,.102,2.917,c,6)
    B(0,.046,2.511,w,.054,.026,0x4e504e)
    B(0,.05,.548,w,.067,.242,0x504e47)
   })
  }
  B(-.956,-2.104,.544,.726,.12,1.811,0x343a35)
  B(-.926,-2.041,.564,.592,.061,1.702,0x2c3230)
  B(-.774,-.47,3.291,.167,.186,.116,0xe7ce94,bulb,.23)
  B(0,.051,3.283,6.307,.179,.107,iron)
  for(let side of duo){
   const u=side*2.113
   B(u,-.122,.548,2.099,.203,2.803,0x344443,pane,.217)
   B(u,.021,.576,2.083,.221,.314,weathered)
   for(let k=0;k<5;k++){
    B(u+side*(k*.389-.778),.143,.649+.081*(k%2),.237,.037,.044,0x916f56)
   }
   for(let i=0;i<=3;i++){
    const b=side*(1.112+i*.681)
    B(b,.063,.866,.071,.191,3.458,br,6)
    if(i===3)break
    for(let k=1;k<=3;k++){
     let v=b+side*k*.17
     B(v,.052,.868,.027,.087,2.416,iron)
     B(v,.051,3.372,.029,.089,.901,iron)
     for(let y of [1.281,2.191,2.989,3.814]){
      B(v+side*.072,.068,y+(k%2?.066:-.071),.147,.076,.025,iron)
     }
    }
   }
   for(let y of [1.627,1.897,2.495,3.255]){
    B(u,.118,y,2.086,.057,.052,br)
   }
   for(let k of duo){
    const x=side*(2.637+k*.099)
    for(let dx of duo)for(let dy of duo)overheadBar(x+.147*dx,.157,1.779,x,.157,1.779+dy*.111,.028,0x786955)
   }
   // 小牌右下可见门内的窄边框和转角。
   B(side*1.093,-.646,.564,.097,1.389,2.766,0x402e25)
   B(side*1.014,-.837,.628,.086,1.056,2.552,0x4a4a42,pane,.18)
   B(side*1.021,-.841,1.398,.137,.981,.071,weathered)
  }
  B(0,-.109,3.347,6.433,.194,.974,0x53605a,pane,.077)
  for(let i=-6;i<=6;i++)B(i*.169,.047,3.377,.043,.092,.918,iron)
  B(0,.083,3.812,6.392,.079,.057,weathered)
  B(-1.527,.133,3.036,.492,.063,.231,0xe6e2cf)
  B(-1.687,.163,3.111,.082,.036,.093,0x9e5045)
  for(let j=0;j<2;j++)B(-1.479,.174,3.107+j*.069,.218,.048,.038,0x50717a)

  // 木牌正面是绿色左起「圖書館」，校方另有一张只拍木牌的近照。
  B(0,.194,3.337,2.641,.164,.834,0x5b3421)
  for(let j=0;j<5;j++)B(0,.261+.002*(j%2),3.358+.159*j,2.607,.087,.161,[0x73422a,0x78432c,0x77432a,0x7c4930,0x7e4b32][j])
  for(let j=0;j<11;j++){
   let x=(j%3===0?-.944:.941)+.109*(j%4-1.5)
   B(x,.301,3.373+(j*7%11)*.067,.162+.088*(j%2),.029,.017,0x99694d)
  }
  lettering(0,.341,3.761,'圖書館',2.478,.784,0x388363,false,false,true)
  // 两侧灰墙，上方有一薄一厚两道不同色的挑檐。小铭牌在右边。
  for(let side of duo){
   B(side*4.494,.364,.012,1.917,.834,4.275,wallB,6)
   B(side*3.486,.394,.113,.196,.822,4.201,0x776e61,6)
   B(side*4.543,.438,4.083,2.239,1.033,.161,0x746859,6)
   B(side*5.724,.013,.029,.079,.161,4.202,lintel)
  }
  B(0,.709,4.298,11.373,1.653,.208,0xb59560,6)
  B(0,.726,4.501,11.418,1.721,.087,0x83786a,roof)
  B(4.473,.817,2.574,1.232,.128,.503,0x655c53)
  B(4.473,.888,2.589,1.204,.063,.476,0xd2c9b5)
  B(4.473,.923,2.783,.954,.031,.017,0x746d5f)
  lettering(4.473,.957,2.896,'北区图书馆',.98,.205,0x252627)
  lettering(4.473,.956,2.701,'North Campus Library',.993,.079,0x39362f)

  // 左侧一根粗银管和一段木质藤，右侧吊壁灯和售货机在屋檐投影内。
  B(-3.601,.869,.011,.748,.937,.485,wallB,6)
  B(-3.576,.89,.483,.822,1.021,.155,0xc3bdb1,6)
  B(-3.324,.924,.634,.217,.264,3.722,0xb9bfb9,6)
  B(-3.324,.922,.635,.279,.212,3.682,0xa4aea9,6)
  B(-3.397,1.044,.628,.066,.083,3.735,0xdcded7,6)
  const trunk=[[-3.986,1.16,.16],[-3.837,1.208,.674],[-3.572,1.166,.958],[-3.697,1.045,1.368],
   [-3.591,1.241,1.637],[-3.715,1.291,2.104],[-3.484,1.246,2.411],[-3.396,1.183,2.494],[-3.461,.991,2.563],
   [-3.649,.94,2.84],[-3.622,1.126,3.085],[-3.474,1.168,3.191],[-3.385,1.112,3.295],[-3.496,.972,3.387],
   [-3.696,1.101,3.567],[-3.634,1.188,3.831],[-3.446,1.111,3.964],[-3.543,.942,4.332]]
  for(let j=1;j<trunk.length;j++){
   const [x,z,y]=trunk[j-1],[u,v,h]=trunk[j]
   overheadBar(x,z,y,u,v,h,j<8?.134:.094,j%2?0x9a8469:0x8d795e)
   overheadBar(x-.034,z+.057,y,u-.033,v+.059,h,.044,0xae9a7f)
  }
  overheadBar(-3.472,1.194,2.421,-3.972,1.254,2.178,.073,0x8c7152)
  overheadBar(-3.931,1.248,2.193,-4.095,1.095,1.808,.068,0x967f63)
  overheadBar(-3.627,.934,2.773,-3.751,1.116,3.104,.061,0x9e845d)
  at(3.417,.461,-H,()=>{
   const dark=0x373b36
   B(0,.136,3.087,.172,.212,.154,dark)
   overheadBar(0,.16,3.138,0,.313,3.231,.066,dark)
   B(0,.327,3.194,.126,.129,.073,dark)
   B(0,.331,3.254,.209,.183,.242,0xd6c8a0,pane,.687)
   for(let a of duo)for(let b of duo)B(a*.102,.33+b*.092,3.244,.027,.031,.26,dark)
   B(0,.327,3.49,.297,.266,.076,dark)
   B(0,.327,3.564,.216,.192,.062,dark)
  })
  at(3.645,1.426,-.337,()=>{
   B(0,0,.585,.946,.785,1.811,0xe9e4da,6)
   B(0,0,.541,.817,.642,.072,0x3f403b)
   B(0,.396,1.284,.841,.054,1.001,0x577984,pane,.628)
   B(0,.412,1.123,.834,.063,.156,0xe18b47)
   B(0,.428,.743,.742,.068,.194,0x443d38)
   B(0,.419,.61,.902,.056,.095,0xc56539)
   for(let k=0;k<3;k++){
    let y=1.361+k*.291
    for(let j=0;j<5;j++){
     B((j-2)*.149,.456,y,.097,.065,.201,[0xdeac4a,0x78adb0,0x6b8e54,0xc45344,0xb9cfdb][(k*2+j)%5])
    }
    B(0,.453,y-.052,.779,.071,.062,0xd2d2c7)
   }
  })
  // 门前石台保留现有的浅阶，抹口前是棕色踏垫。
  B(0,.501,.003,8.361,3.346,.54,0xada79b,stone)
  for(let i=0;i<3;i++){
   B(0,1.9+i*.433,.005,8.294+i*.424,.519,.543-i*.18,i===1?0xaba59a:0xb9b4a8,6)
   B(0,2.121+i*.433,.464-i*.18,8.356+i*.424,.116,.082,0xc9c2b6,6)
  }
  B(0,.921,.537,2.587,.742,.024,0x98826a,6)
  B(0,.914,.559,2.4,.609,.013,0xaa9374,6)
 })
 B(6.745,-5.606,16.598,6.17,5.158,2.581,wallB,stone)
 B(6.745,-5.606,19.17,6.692,5.677,.313,0x686562,roof)
 B(6.745,-3.013,17.554,3.37,.082,.823,glass,sash,.213)
}

function huaFeng(){
 const chalk=0xf7f5ea,wood=0x544339,tile=0x495051,ash=0xaca89b
 function walkways(w,d,len,bays,front=true){
  cover(0,0,w,d)
  B(0,-1,0,w,d-2,.51,ash,stone)
  B(0,-1,.51,w,d-2,10.95,chalk,stone)
  if(front)B(w/2-2,0,.17,4,d,11.32,chalk,stone)
  for(let k=0;k<3;k++){
   const y=k*3.65+.28
   B(0,-d*.5-.06,y+.82,w-1.54,.18,2.12,0x4a4e4b,sash,.13+.219*k)
   lineOf(round(w/3.39),w,(x)=>B(x,-d*.5-.18,y,.72,.32,3.45,chalk,stone))
   at((len-w)*.5,d*.5-2,0,()=>{
    B(0,1.1,y,len,2.39,.29,k?0xe1ddcf:0xafaa9d,6)
    lineOf(bays,len,(x,dx,i)=>{
     B(x-.76,.066,y+.31,1.04,.23,2.53,wood)
     B(x-.76,.21,y+1.54,.83,.079,1.08,0x394141,sash,.11+.14*(i%5))
     B(x+.62,.056,y+1.12,1.14,.21,1.65,0x40474b,sash,.19+.2*k)
     B(x,.118,y+2.94,dx*.66,.23,.39,0x342c28,18)
     if(k){
      for(let j of [-1,0,1])B(x+j*dx*.286,2.13,y+.37,.119,.161,.74,ash,6)
      B(x,2.13,y+1.09,dx,.224,.14,wood,6)
     }
     B(x-dx/2,2.15,y,.255,.25,3.83,0xf3f0e5,6)
     B(x-dx/2,2.15,y+3.39,.47,.42,.39,ash,6)
    })
    B(len/2,2.15,y,.27,.27,3.91,chalk)
   })
   for(let j of duo)B(j*(w*.5+.038),-.77,y+1.09,.196,3.51,1.93,0x474345,sash,.175+k*.15)
  }
  B(0,0,11.33,w+.68,d+.29,.42,wood)
  hip(w+1.7,d+1.62,11.99,2.81,tile,.11,5)
  for(let s of duo){
   for(let j=0;j<5;j++)B(s*(w*.5+.09),0,11.75+j*.56,.46,d*(1-j*.19),.578,chalk)
   B(s*(w*.5-.27),0,14.97,1.99,1.42,.61,0x343739,5)
   for(let t of duo){
    B(s*(w*.5+.63),t*(d*.5+.53),12.19,.64,1.33,.74,tile,5)
    B(s*(w*.5+.93),t*(d*.5+.73),12.53,.41,.88,.78,0x3b4145,5)
   }
  }
 }
 at(-1,0,0,()=>walkways(31,10,22,6))
 at(10,10.45,-H,()=>walkways(10.92,9.24,10.92,3,false))
 at(10,15.9,0,()=>{
  for(let j=0;j<3;j++){
   let y=j*3.65+.31
   B(0,.19,y,9.55,1.61,.23,ash,6)
   for(let s of duo)B(4.25*s,.75,y,.3,.31,3.67,chalk,stone)
   if(j)B(0,.79,y+1.09,8.67,.24,.19,wood,6)
  }
  B(0,.09,11.31,10.47,1.95,.49,tile,5)
 })
}
function zongInstitute(){
 const clay=0x894738,side=0x693a33,milk=0xede7d3
 cover(0,0,22.7,13.91)
 B(0,0,0,22.41,13.55,.62,0xb1b1a9,stone)
 B(0,0,.55,22.24,13.33,7.66,clay,fired)
 edges(22.24,13.33,(l,i)=>{
  lineOf(i%2?4:7,l-.73,(x,dx,k)=>{
   if(!i&&abs(x+3)<2.97)return
   for(let j=0;j<2;j++){
    let y=.98+3.85*j
    B(x,.13,y,2.02,.21,1.98,0xc6c7bf,6)
    B(x,.26,y+.09,1.85,.075,1.82,0x405456,sash,.19+.18*(k%3))
    B(x,.18,y-.05,2.23,.27,.124,0xd3cdbf,6)
   }
  })
  for(let s of duo)B(s*(l*.5-.72),.23,0,.144,.14,8.19,milk)
 })
 terrace(22.46,13.46,8.21,side,0x786861)
 at(-3.04,6.74,0,()=>{
  B(0,.31,0,6.77,1.34,8.69,0x9d4735,fired)
  B(0,1.15,.33,4.63,.34,3.76,0x42545e,curtain,.21)
  for(let s of duo)B(2.73*s,1.23,.21,.76,1.26,6.72,clay,fired)
  B(0,1.48,4,6.46,1.04,.28,0xcabfb0,6)
  B(0,1.07,4.86,4.77,.24,1.8,0x455754,sash,.61)
  B(0,1.01,6.86,5.12,.44,1.17,0xb2a496,12)
  lettering(0,1.29,7.43,'纵横研究所',4.57,.93,0x48342b,false,false,true)
  B(0,.62,8.35,7.17,2.28,.52,side,5)
  at(0,1.17,0,()=>steps(6.23,1.95,.33,3))
 })
}
// 东区财经教学大楼（商学院）：宽42深38凹字围合平屋面，4-5层错落，裸混凝土方塔、左前圆柱蓝玻璃楼梯间、长内廊与屋顶构架
// 财经科学馆。东侧入口的玻璃圆厅从二楼开始，楼下是一圈通透的柱廊。
// 北面向广场的长窗墙与西侧较低的弧面报告厅在楼梯间交接。
function financeHall(){
 const tile=0xe6dece,cap=0xeee9dc,belt=0xcab39e,shade=0xd0c6b6,dark=0x474f51,paneC=0x53676b,lens=0x87949a,tar=0x3c4043
 const F=3.982,y0=.638,h=20.69
 function wallBox(x1,x2,z1,z2,y,top,color=tile){
  B((x1+x2)*.5,(z1+z2)*.5,y,x2-x1,z2-z1,top-y,color,48)
 }
 function rim(x,z,w,d,y){
  at(x,z,0,()=>terrace(w,d,y,cap,tar))
 }
 function slab(x,z,w,d,y,c=tile){
  cover(x,z,w,d)
  B(x,z,0,w+.16,d+.15,.723,0xb1a693,stone)
  B(x,z,.718,w,d,y-.71,c,48)
  rim(x,z,w,d,y)
 }
 function unit(x,z,y,pair=false){
  if(z>.018)B(x,z*.49,y-.103,.884,z+.018,.111,0x9c9a90,cornice)
  B(x,z+.215,y,.823,.441,.616,0xdad5c9,condenser)
  if(pair)B(x,z+.218,y+.593,.824,.45,.606,0xd2cdc1,condenser)
  B(x,z+.221,y-.104,.883,.498,.11,0xada698,cornice)
  for(let s of duo)overheadBar(x+s*.275,.011,y-.368,x+s*.275,z+.383,y-.105,.043,dark)
 }
 function windowPair(x,y,w,h,i,apron=false,bars=false){
  const v=.087+((i*13+8)%29)/34
  if(apron)B(x,.062,y-.158,w+.363,.159,h+.315,0xd6b697,48)
  B(x,.134,y,w,.124,h,tint(paneC,.97+(i%4)*.048),30,bars?-v:v)
  B(x,.163,y-.066,w+.116,.271,.075,0xe1d8c7,cornice)
 }
 // 西面三处开口内缩，顶层窗户数量少于低楼层。
 cover(-4.325,2.502,29.392,28.11)
 B(-4.325,2.502,.008,29.543,28.251,.729,0xaea691,stone)
 wallBox(-17.247,10.371,-11.553,16.557,.727,h)
 wallBox(-19.021,-17.247,-11.553,16.557,.727,14.988)
 wallBox(-19.021,-17.247,-11.553,-7.278,14.988,18.366)
 wallBox(-19.021,-17.247,1.167,16.557,14.988,18.366)
 wallBox(-19.021,-17.247,-11.553,16.557,18.366,h)
 rim(-4.325,2.502,29.392,28.11,h)
 // 侧墙转入圆厅的底层后退，门廊得以敞开。
 cover(14.537,3.637,8.706,16.924)
 wallBox(10.184,18.89,-4.825,12.099,.019,4.76)
 wallBox(10.184,18.89,-9.541,12.099,4.76,h-.235)
 rim(14.537,1.279,8.706,21.639,h-.235)
 slab(12.412,14.55,4.514,9.395,h-.126,shade)
 // 南侧排窗在古早照片里仅有远景，窗扇和外机位置据同栋侧墙推估。
 function rear(x,z,w,n,k){
  at(x,z,0,()=>{
   for(let j=0;j<5;j++){
    const y=y0+F*j
    B(0,.055,y-.08,w-.083,.129,j===4?.364:.104,belt,48)
    lineOf(n,w-.53,(a,t,i)=>{
     windowPair(a,y+1.028,t*.537,1.779,i+j+k,false,!j)
     if(j&&j!==4&&(i+j+k)%3===0)unit(a+t*.193,.227,y+.116)
     if(j===4)B(a,.269,20.336,.237,.577,1.215,cap,48)
    })
   }
  })
 }
 rear(-4.325,16.563,29.37,8,0)
 rear(12.41,19.251,4.448,1,3)
 at(-19.027,0,-H,()=>{
  for(let j=0;j<5;j++){
   const y=1.638+j*3.918
   for(let k=j<3?0:1;k<(j<3?4:3);k++){
    let x=1.123+3.497*k
    windowPair(x,y,1.937,1.828,k+5*j,true,!j)
    if(k===1&&j===4||k===2&&j===1)unit(x-.636,.216,y-.875)
   }
  }
  B(4.764,.04,19.949,23.238,.131,.593,belt,48)
  B(-3.088,.068,18.354,8.592,.167,.364,belt,48)
  B(-3.036,-.628,14.967,8.462,1.731,.163,shade,48)
  for(let i=0;i<3;i++){
   let z=-5.891+i*2.812
   at(z,-1.779,0,()=>windowPair(0,15.528,1.187,1.678,8+i))
  }
  for(let i=0;i<4;i++){
   let z=-7.239+i*2.77
   B(z,-.315,15.067,.157,.82,3.324,cap,48)
   B(z,.106,20.037,.172,.264,1.406,cap,48)
  }
 })

 // 正对广场的短塔有六扇竖排小窗。前墙五跨，东段窄窗旁有双层外机。
 slab(-6.374,-15.218,5.077,8.722,22.317,0xdfd6c7)
 at(-6.374,-19.579,PI,()=>{
  for(let j=0;j<6;j++){
   const y=1.943+3.287*j
   B(.143,.057,y-.061,1.29,.123,1.299,0xb2a694,48)
   B(.143,.134,y,1.121,.076,1.139,0x475659,55,.185+j*.082)
   B(.143,.141,y-.09,1.276,.263,.101,0xe4d8c6,cornice)
  }
  B(0,.035,18.056,5.083,.089,.562,belt,48)
  B(0,.05,20.721,5.082,.107,.24,0xe6ddcc,48)
 })
 B(-3.824,-15.48,18.056,.107,8.199,.562,belt,48)
 at(3.32,-11.563,PI,()=>{
  for(let j=0;j<5;j++){
   const y=y0+F*j
   B(0,.069,y-.048,14.266,.156,.139,belt,48)
   for(let k=0;k<5;k++){
    const x=(k-2)*2.894
    if(k>=2&&j<3)continue
    windowPair(x,y+.936,1.764,1.911,17+k+j*4,false,j===0)
    B(x,.258,y+2.897,1.838,.586,.168,0xe9e0d0,cornice)
    if(j){
     if(j===4&&k%2)B(x,.343,y+.145,1.032,.696,.104,shade,cornice)
     else if(j<4||k%2===0)unit(x+.099,.208,y-.061,j===4&&k!==2)
     if(k<2)B(x+.519,.156,y-.536,.059,.118,1.762,0x77746b,cornice)
    }
   }
  }
  B(0,.123,19.816,14.456,.263,.718,cap,cornice)
 })
 // 中间贴墙的低房由灰色竖带与方塔分开。玻璃亮带在上部，下面是浅墙。
 at(.963,-15.37,PI,()=>{
  const w=7.566
  B(0,-1.946,.042,w,3.901,12.707,tile,48)
  B(0,-1.933,12.722,w+.119,3.97,.179,tar,roof)
  B(0,.03,12.808,w+.116,.372,.84,tile,48)
  B(0,.061,13.627,w+.154,.406,.131,cap,roof)
  for(let a of [-1,0,1])B(a*2.404,.246,12.843,.128,.111,.908,cap,48)
  B(0,.095,10.579,6.487,.21,1.712,0x99a4a7,15,.369)
  for(let s of duo){
   B(s*3.24,.095,.58,.319,.223,11.692,0x979e9d,cornice)
   B(0,.041,6.671+s*1.956,6.148,.146,.129,belt,48)
  }
  B(0,.13,12.244,6.796,.261,.187,belt,cornice)
  B(0,.061,.015,w+.021,.157,.631,0xb2a690,stone)
  unit(-2.485,.148,.732);unit(.117,.148,.784)
  unit(2.675,.16,.519,true);unit(.936,.148,6.018)
  B(1.952,.118,1.352,.051,.077,9.223,0x877e73)
  B(4.321,-.359,.069,1.139,.218,12.873,0x5d6466,48)
  B(4.31,-1.976,12.788,1.179,3.567,.138,tar,roof)
 })
 at(4.754,-13.404,H,()=>{
  for(let y of [4.712,8.644])B(0,.08,y,3.868,.154,.131,belt,48)
  for(let y of [3.863,8.047])B(.018,.307,y,.714,.67,.142,cap,cornice)
 })
 // 荷塘照片和 2020 年傍晚的北面照都能辨出一条细长弧窗。
 // 下层留出开敞部分，短柱将圆角压住，外圈浅砖与深色横窗分开。
 const wx=-8.308,wz=1.216,wr=16.378
 for(let i=0;i<15;i++){
  const a=PI+(i+.5)*H/15
  at(wx,wz,a,()=>{
   const w=1.782
   cover(0,11.314,w,9.691)
   B(0,10.551,.041,w,8.714,4.081,0xb8ad9d,48)
   if(i%3===1)B(0,15.769,.026,.584,.591,4.227,cap,48)
   if(i<5)B(0,14.881,.308,1.584,.117,3.404,0x48545a,15,.328)
   B(0,11.142,4.082,w,10.369,10.562,tile,48)
   B(0,wr-.133,4.053,w+.027,.421,.261,belt,48)
   B(0,wr-.106,10.215,w+.004,.238,.249,belt,48)
   B(0,wr-.03,10.444,w,.167,1.536,lens,15,.283+(i%5)*.091)
   B(.785,wr+.033,10.453,.051,.079,1.558,0x595954,cornice)
   B(0,wr-.037,11.972,w,.233,.116,cap,cornice)
   B(0,wr-.081,14.262,w,.214,.424,0xd8bda5,48)
   B(0,11.254,14.636,w,10.204,.144,tar,roof)
   B(0,wr-.079,14.631,w,.337,.411,cap,cornice)
  })
 }
 B(-21.829,1.642,4.098,5.399,.684,10.554,shade,48)
 at(-21.73,1.968,0,()=>{
  for(let y of [10.192,14.183])B(0,.031,y,5.474,.185,.279,belt,48)
  B(-2.441,.098,0,.23,.209,11.967,0xaaa99a,cornice)
  for(let j=1;j<=7;j++)B(-2.438,.209,j*1.482,.291,.08,.083,0x6a706e)
 })

 // 商学院旧照里东墙是五列窗，底下两层另有一段向东突出的矮弧墙。
 at(18.898,3.772,H,()=>{
  for(let i=0;i<5;i++){
   const x=(i-2)*3.116
   for(let j=0;j<5;j++){
    if(i<4&&j<2)continue
    const y=y0+F*j
    windowPair(x,y+.94,1.716,1.853,j+i*5)
    if(j!==4)B(x,.355,y+2.979,1.215,.78,.168,cap,cornice)
    if(j===4)B(x,.129,20.026,.294,.322,1.354,cap,48)
    if((i===0&&j===3)||(i===2&&j===2)||(i===3&&j===2)||(i===4&&j===1))unit(x+.252,.204,y+.103)
   }
  }
  for(let y of [4.571,8.508,12.478,16.439,19.975])B(0,.043,y,16.535,.121,y>19?.498:.131,belt,48)
 })
 // 向东的第二道弧顶不延伸到顶层。弧外沿的浅色面有横向细条。
 const ex=14.019,ez=7.364,er=8.142,bend=.989
 wallBox(14.511,18.787,12.011,14.13,.034,8.564)
 for(let j=1;j<5;j++)B(14.698,16.655,y0+F*j,.092,5.003,.127,belt,48)
 cover(16.543,13.074,4.262,2.081)
 for(let j=0;j<16;j++){
  const a=H-bend+(j+.5)*bend/8
  at(ex,ez,a,()=>{
   const w=1.038
   B(0,6.091,.028,w,4.141,8.61,tile,48)
   cover(0,6.085,w,4.119)
   B(0,er,.039,w+.039,.381,.605,0xb9ac99,stone)
   B(0,er,4.471,w+.026,.296,.233,belt,48)
   B(0,6.061,8.619,w+.014,4.159,.212,0xbcbcb2,roof)
   B(0,er-.091,8.652,w+.036,.426,.416,0xdfd2bd,48)
   if([1,5,10,13].includes(j)){
    at(0,er+.027,0,()=>{
     windowPair(0,5.261,1.437,1.714,j,true)
     windowPair(0,1.378,1.433,1.953,j+1,false,true)
     if(j===13||j===5)unit(.19,.207,4.512)
    })
   }
  })
 }
 for(let k=-5;k<=5;k++){
  let dz=k*1.031,edge=ex+sqrt(er*er-dz*dz)-.213,x0=18.87
  B((x0+edge)*.5,ez+dz,8.822,edge-x0,.176,.16,0x8d9190,cornice)
 }
 // 深色屋面压白边，中心横六纵四枚天窗，西侧一长一短的 L 形凸构件。
 B(-1.241,6.817,20.969,11.378,7.285,.133,0x666865,cornice)
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){
  const x=-1.241+(i-2.5)*1.845,z=6.815+(j-1.5)*1.739
  B(x,z,21.095,1.572,1.473,.17,0xb6b2a7,cornice)
  B(x,z,21.249,1.345,1.214,.089,0x49575b,roof)
  B(x,z,21.33,1.298,.057,.04,0xd3cfc4,cornice)
 }
 B(-13.197,-.137,20.969,1.331,21.581,.83,0xc4c4bd,48)
 B(-13.197,-.133,21.776,1.486,21.652,.178,0xe5e4d9,roof)
 B(-14.477,7.601,20.971,8.183,1.52,.726,0xc8c9bd,48)
 B(-14.461,7.608,21.676,8.243,1.596,.158,0xe3dfd2,roof)
 for(let i=0;i<7;i++)B(-13.197,-9.613+i*3.128,21.939,1.509,.083,.035,0xa9a99f,cornice)

 // 东北圆厅。台阶围住柱廊，半圆檐下的玻璃门退进一整跨。
 const cx=17.363,cz=-10.411,r=6.794,front=2.387
 at(cx,cz,0,()=>{
  cover(0,0,13.59,13.59)
  for(let i=0;i<5;i++){
   const R=8.24-i*.367,y=i*.146
   disc(0,0,y,R-.094,.15,i%2?0xbfae99:0xd1c0ac,stone,38)
   ring(0,0,y+.01,R-.239,.483,.151,i%2?0xc8b39d:0xd2bfaa,cornice,29,.53,4.36)
  }
  at(0,0,front,()=>{
   // 门洞两边的背墙、四扇门和上面的横亮。
   B(0,-1.183,.716,10.527,1.744,3.917,0x6c6a64,48)
   B(0,-.304,.738,8.752,.191,3.784,0x343e41,cornice)
   for(let i=0;i<6;i++){
    const a=(i-2.5)*1.402
    B(a,-.179,.819,1.322,.156,2.655,i===2?0x354447:0x485455,pane,i===4?.72:.373)
    B(a,-.15,3.562,1.317,.148,.478,0x3c4b4d,pane,.357)
    if(i&&i<5)B(a+(i%2?.457:-.457),-.073,1.652,.059,.121,.713,0xd3c7ad,cornice)
   }
   for(let i=0;i<7;i++)B((i-3)*1.403,-.094,.73,.09,.218,3.318,0x9a9385,cornice)
   B(0,-.106,3.471,8.517,.203,.117,0x999482,cornice)
   B(0,.049,4.042,10.764,1.099,.369,0xa49a8b,48)
   for(let s of duo){
    B(s*4.887,-.558,.723,.913,3.139,3.957,tile,48)
    B(s*4.893,1.011,1.682,.644,.071,1.107,s>0?0x784b3d:0x888278,cornice)
   }
   // 屋顶靠里的方形梯屋，正中一块细高的隔板穿过一组天窗。
   B(0,-.715,4.632,10.926,4.883,15.708,tile,48)
   B(0,.657,20.318,10.787,7.602,2.672,tile,48)
   B(0,.648,22.975,10.909,7.736,.191,cap,cornice)
   B(0,.659,23.156,10.513,7.382,.094,tar,roof)
   B(0,4.49,21.194,10.831,.129,.78,belt,48)
   B(0,4.646,20.466,6.147,.411,1.71,0x697a7e,15,.387)
   B(0,3.939,20.327,.179,2.021,3.489,0xc5bba7,cornice)
   for(let x of [-2.916,-1.487,1.487,2.916])B(x,4.851,20.539,.079,.068,1.641,dark,cornice)
   // 朝北楼梯房侧面约一列窄窗和三部外机。
   at(5.471,-.664,H,()=>{
    for(let j=1;j<5;j++){
     windowPair(0,1.623+j*F,1.378,1.991,j)
     if(j!==3)unit(-.252,.207,.753+F*j)
    }
   })
  })
  for(let a of [1.313,1.943,3.122,3.704]){
   const x=sin(a)*5.927,z=cos(a)*5.927
   disc(x,z,.727,.479,4.008,cap,cornice,9)
   disc(x,z,.727,.529,.581,0xb6a693,stone,9)
   disc(x,z,1.329,.486,.135,0xbb9f86,cornice,9)
   disc(x,z,4.369,.506,.153,0xddd3c0,cornice,9)
  }
  disc(0,0,4.474,6.343,.819,shade,48,25)
  disc(0,0,5.23,6.452,13.798,0x6e7e7f,cornice,31)
  disc(0,0,19.075,6.456,1.236,tile,48,27)
  disc(0,0,20.286,6.372,.092,tar,roof,29)
  // 第一格窄玻璃落到底，向左右沿圆弧逐级收高。
  const sides=39,step=TAU/sides
  for(let j=0;j<=32;j++){
   const a=(j+.5)*step,w=2*Math.tan(step*.5)*(r+.053)+.02
   at(0,0,a,()=>{
    B(0,r-.209,4.445,w+.032,.638,.803,0xb9b3a8,48)
    B(0,r-.139,5.192,w+.029,.52,.098,0x8d8980,cornice)
    let y=a<1.291?12.491:a<1.746?9.067:a<2.05?10.549:a<2.418?5.286:a<3.195?8.671:12.482
    if(y>6){
     B(0,r-.21,5.27,w,.426,y-5.261,tile,48)
     B(0,r-.069,6.586,w+.01,.233,.355,belt,48)
    }
    B(0,r-.153,y,w,.304,19.083-y,tint(lens,.866+.04*(j%3)+.112*(.5+.5*sin(a*4.037))),pane,.318+((j*7)%19)/48)
    B(w*.483,r-.015,y,.047,.104,19.126-y,0x5f6866,cornice)
    for(let t of [6.767,8.671,10.549,12.48,14.588,16.645,18.967]){
     if(t>=y-.019)B(0,r+.028,t,w+.01,.079,.063,0x606560,cornice)
    }
    if(j%3===1){
     B(0,r+.051,15.818,w*.817,.068,.067,0x657070,cornice)
     if(y<11)B(0,r+.056,11.688,w*.799,.068,.058,0x657070,cornice)
    }
    B(0,r-.201,19.077,w+.048,.638,1.268,tile,48)
    B(0,r-.135,20.31,w+.023,.579,.148,cap,cornice)
   })
  }
 })
}

function eastFinanceCourt(){
 const saved=seed
 seed=105277
 reserve(638.731,63.015,50.763,21.784)
 reserve(642.881,94.684,42.321,17.692)
 reserve(608.617,78.106,16.92,43.339)
 reserve(677.42,67.213,12.109,28.327)
 // 朝圆厅的小斜道，边上一道草带。狭窄处保留现状十字路口。
 fill([[641.11,52.087],[659.631,52.087],[661.795,59.713],[661.963,65.651],[653.561,65.632],[651.677,60.55]],'#cbbfae')
 rect(635.364,56.127,18.051,2.099,'#cbbdab',0,.441)
 rect(636.927,59.624,4.551,5.969,'#c6baa5',0,.252)
 rect(631.405,55.313,6.807,2.664,'#8fa46c',0,.638)
 fill([[658.122,52.093],[664.298,52.093],[664.298,61.977],[661.654,60.461]],'#a9b579')
 fill([[644.413,52.165],[653.81,52.165],[650.05,56.139]],'#97a56a')
 rect(636.827,63.934,7.361,2.751,'#c7baa5',0,.424)
 rect(646.187,56.691,10.622,2.296,'#d8c6b2',-.344,.363)
 rect(637.036,61.678,19.128,2.911,'#c5b7a7',0,.623)
 rect(660.814,65.348,6.893,2.416,'#c8beaf',0,.145)
 function fork(x,z){
  const dark=0x393d39
  B(x,z,.009,.256,.256,.273,0x464444)
  B(x,z,.249,.109,.112,3.287,dark)
  for(let s of duo)overheadBar(x,z,3.467,x+s*.336,z,3.996,.056,dark)
  B(x,z,3.933,.799,.372,.097,0xffe8ad,bulb,.493)
  B(x,z,4.025,.952,.396,.106,0x9a835d,cornice)
  B(x,z,4.131,.647,.268,.039,0xb7a27c,cornice)
  lamps.push([x,3.961,z])
 }
 fork(631.184,53.336)
 fork(662.716,55.234)
 for(let x of [648.4,654.271,662.203])eastReadingLamp(x,53.022)
 // 门厅与低房之间两棵低棕榈，北侧短塔旁一株圆冠树和矮题石。
 for(let [j,x] of [643.019,645.218].entries()){
  const z=62.489+.182*j,h=2.536+.199*j
  B(x,z,.014,.231,.242,h,0x7d5f37)
  for(let i=0;i<8;i++){
   let a=TAU*i/8+.241*j
   at(x,z,a,()=>{
    const c=i%3?0x3f673d:0x527a42
    B(0,.299,h-.157,.303,.675,.329,c,pine)
    B(0,.819,h-.361,.341,.612,.239,c,pine)
    B(0,1.062,h-.612,.199,.317,.365,c,pine)
   })
  }
  B(x,z,h-.154,.577,.594,.518,0x47623c,pine)
 }
 tree(633.577,56.386,4.08,.277,{trunk:.612,crown:1.161})
 tree(625.679,55.377,8.392,.135,{trunk:.608,crown:.67})
 at(633.28,54.113,-.153,()=>{
  B(0,0,.009,2.316,1.008,.201,0xa38163,stone)
  B(.112,-.023,.19,1.996,.929,.674,0xa37f66,stone)
  B(.104,-.031,.806,1.686,.831,.267,0xac8a6e,stone)
  B(-.151,-.027,1.055,1.067,.67,.179,0xc09879,stone)
 })
 // 白檐车棚参照全景，按两条路之间的空地收短。
 rect(677.633,62.47,11.051,13.12,'#91ab96',0,.572)
 rect(677.589,57.718,10.867,3.219,'#c2b8a5',0,.217)
 at(677.703,63.531,0,()=>{
  B(0,0,2.424,10.422,5.696,.187,0xb2c3bf,roof)
  for(let s of duo){
   B(0,2.789*s,2.339,10.529,.184,.367,0xe7ebdf,cornice)
   B(5.139*s,0,2.339,.186,5.617,.364,0xe1e6dc,cornice)
   for(let a of [-4.645,-1.536,1.482,4.635]){
    B(a,2.382*s,.03,.129,.131,2.409,0x535854)
    B(a,2.384*s,.012,.213,.213,.194,0x7a756a)
    if(s>0)B(a,0,2.289,.117,5.41,.152,0x747874,cornice)
   }
   for(let k=0;k<8;k++){
    let x=(k-3.5)*1.132
    if((k===1&&s<0)||(k===5&&s>0))continue
    parkedCycle(x+.079*cos(k),s*(1.171+.091*sin(k)),s*H+.147*cos(2*k),[0x506e72,0x474c54,0xb08861,0x6d4c41,0x839093][(k+(s+1))%5],k%3===0)
   }
  }
  for(let i=-4;i<=4;i++)B(i*1.052,.002,2.602,.054,5.536,.031,0xc5d1c8,cornice)
 })
 // 临时展板不做成固定建筑，只保留黑色矮架和两只垃圾桶。
 for(let k=0;k<2;k++){
  const z=57.609+1.039*k
  for(let s of duo)B(677.53,z+.319*s,.787,6.136,.067,.064,0x59544b)
  for(let j=0;j<=8;j++){
   const x=674.566+j*.732
   B(x,z,.787,.053,.68,.056,0x555750)
   for(let s of duo)B(x,z+.32*s,.01,.054,.055,.798,0x494c47)
  }
 }
 for(let s of duo){
  let x=682.074+s*.357
  B(x,53.571,.016,.629,.551,.935,s<0?0x6e7775:0x4c6e89,cornice)
  B(x,53.571,.921,.659,.578,.107,0x898f8b,cornice)
  B(x,53.29,.703,.398,.046,.143,0x343c3c)
 }
 for(let [x,z,h] of [[679.643,70.931,8.06],[674.698,72.811,7.37],[674.718,85.751,6.773],[674.722,97.115,8.367],[620.706,97.611,6.523],[640.173,99.685,7.298],[606.661,82.243,7.169],[607.892,90.309,7.213],[607.924,99.227,7.688]])tree(x,z,h,.311,{trunk:.634,crown:.854})
 // 荷塘方向能看见树下偏紫的灌木。西北低弧段下留出一条带状铺地。
 rect(611.287,70.331,3.03,16.044,'#bdb4a2',0,.618)
 rect(614.671,78.119,7.362,1.833,'#c5bca4',0,.566)
 for(let i=0;i<5;i++){
  const x=611.441+.863*sin(i*1.336),z=81.789+2.742*i
  B(x,z,.01,1.692,1.765,.656,0x527841,pine)
  B(x,z,.559,1.399,1.449,.724,i===2||i===4?0x753e4d:0x587b3d,pine)
  B(x,z,1.263,1.056,1.126,.235,i===2||i===4?0x89505c:0x668746,pine)
 }
 seed=saved
}

// 东区体育馆：宽46深43，大跨平顶米白门框墙，左侧高通透玻璃幕墙，右侧向内大红砖台阶廊、悬空浅色方格采光顶，石墙竖排「体育馆」，台阶最远z31，顶高21.6
function eastGymHall(){
 const cStone=0xe4d6bf,cStoneLight=0xeee6d6,cStoneDark=0xcfc4ae
 const cBrick=0xb45a3e,cBrickDark=0x9c5538,cStepStone=0xd6cebf
 const cGlass=0x3c5d72,cGlassDeep=0x263f4e
 const cAlu=0x525c64
 const cSign=0x573c2a


 // 高馆北翼约 37×47 米，南翼约 64×19 米。西北空档里另有两座低屋面。
 cover(9.696,-7.792,26.934,35.184)
 cover(0,16.065,46.387,13.575)
 cover(12.734,26.442,24.422,9.312)
 cover(-11.019,22.603,24.413,2.811)
 cover(-20.594,-1.726,13.316,22.831)
 cover(-20.073,-21.386,14.894,16.867)
 cover(-8.019,-25.604,8.843,4.482)
 cover(9.661,-27.184,20.292,3.938)
 cover(-9.533,7.469,11.724,4.834)
 cover(-7.986,-11.548,9.011,3.748)

 B(9.68,-7.891,0,26.827,34.981,.849,cStoneDark,stone)
 B(9.68,-7.891,.849,26.633,34.886,18.651,cStone,stone)
 B(0,12.031,0,46.188,5.074,.853,cStoneDark,stone)
 B(0,12.031,.853,46.023,4.977,18.647,cStone,stone)
 // 左前通透玻璃幕墙背腔与上部檐墙 (x-23..+2.2, z+14.5..+21.5)
 B(-10.4,18.0,0,25.4,7.2,.85,cStoneDark,stone)
 B(-10.4,17.75,.85,24.8,6.5,14.95,0x253540)
 B(-10.4,18.0,15.80,25.2,7.0,3.70,cStone,stone)
 B(-22.0,18.0,.85,2.0,7.0,18.65,cStone,stone)
 // 右前架空入口门厅平台基座 (x+2.2..+22.8, z+14.5..+18.4, 高4.80)
 B(12.5,16.45,0,20.6,3.9,4.80,cStoneDark,stone)
 B(14.1,16.45,4.80,14.8,4.0,.16,cBrick,fired)

 // 南墙的玻璃按 16 格细分，中部有几道浅色横梃和小外开扇。
 // 门廊上沿整条偏暖的檐板从玻璃顶上延伸到最东端。方块是挑灯，没有开成大窗。
 const web=0x666761,copper=0xbe7b52
 B(-10.27,21.95,16.19,25.941,2.027,4.639,cStone,stone)
 B(-10.268,21.98,20.816,26.104,2.125,.176,cStoneLight,roof)
 B(-10.261,22.591,16.071,25.964,.814,.311,0x5b5043)
 B(-10.264,22.942,16.111,25.995,.183,.201,copper,cornice)
 B(-22.299,21.922,.106,1.818,1.908,16.326,cStone,stone)
 B(-22.322,21.957,.049,1.934,1.979,.544,cStoneDark,stone)
 B(12.178,25.273,16.261,19.446,2.178,4.585,cStone,stone)
 B(12.178,25.267,20.822,19.538,2.337,.164,cStoneLight,roof)
 B(12.178,26.196,16.057,19.449,.399,.254,0x5b5043)
 B(12.178,26.381,16.094,19.477,.142,.167,copper,cornice)
 B(2.576,23.682,16.184,1.613,3.522,4.571,cStone,stone)
 B(2.573,23.726,20.762,1.675,3.657,.182,cStoneLight,roof)
 B(20.934,19.892,16.252,2.016,11.242,4.559,cStone,stone)
 B(20.936,19.917,20.807,2.092,11.281,.181,cStoneLight,roof)
 B(2.651,23.656,16.069,.281,3.397,.258,copper,cornice)
 for(let i=0;i<14;i++){
  const x=-21.734+3.243*i,z=x<2.25?22.973:26.368
  if(x<2.25){
   B(x,z+.094,17.533,.507,.241,.393,0xc79164,cornice)
   B(x,z+.247,17.591,.38,.098,.173,0x806649)
   B(x,z+.251,17.503,.368,.097,.091,0xffde94,bulb,.683)
  }
  B(x,z+.088,16.641,.295,.231,.218,0x9f8b77,cornice)
  if(i%3===1){
   B(x,z-.357,20.963,.191,.214,.421,cAlu)
   B(x,z-.288,21.342,.376,.468,.241,0x514f48,overheadSteel,.362,H)
  }
 }
 // 浅色门架的东柱向台阶收进。用连续窄实体封住原来逐层横切的缺口。
 B(20.871,19.422,.06,1.993,2.064,4.121,cStoneDark,stone)
 B(20.874,22.548,9.163,14.784,1.933,1.895,cStone,overheadSteel,1.145,-H)
 B(21.879,22.552,9.164,14.742,.107,1.914,cStoneLight,overheadSteel,1.145,-H)
 B(20.878,25.311,15.812,1.976,2.067,.635,cStone,stone)

 const left=-21.402,span=23.699,stepX=span/16
 const rows=[.836,2.559,4.357,6.32,8.183,10.095,11.994,13.917,16.029]
 for(let i=0;i<16;i++){
  const x=left+(i+.5)*stepX
  for(let j=0;j<8;j++){
   const y=rows[j],h=rows[j+1]-y
   const c=[0x506671,0x526773,0x566d77,0x4f6671,0x435963][(i+2*j)%5]
   const v=.093+((i*7+j*11)%13)*.067
   B(x,21.284,y,stepX-.024,.255,h-.033,j<3?0x435764:c,pane,v)
   if((j===2||j===6)&&i%3!==2){
    B(x,21.475,y+h*.635,stepX-.071,.098,.064,0xa29688)
    if((i+2*j)%5===1){
     B(x,21.453,y+.042,stepX-.136,.066,h*.575,0x263f4b)
     B(x,21.629,y+h*.279,h*.57,stepX-.12,.079,0x6d8490,overheadSteel,H-.264,H)
     B(x,21.825,y+.126,stepX-.097,.062,.085,0x989b95)
    }
   }
  }
 }
 for(let i=0;i<=16;i++)B(left+i*stepX,21.472,.81,i%4===0?.116:.073,.237,15.365,i%4===0?0x8e9089:web)
 for(let j=0;j<rows.length;j++)B(-9.552,21.458,rows[j]-.063,23.761,.184,j%3===0?.131:.076,j%3===0?0x939188:web)
 B(-9.642,22.096,.022,24.245,1.694,.459,cStepStone,stone)

 // 竖排深色馆名与双格小窗。橙色支灯投在门头右上，保留石墙厚度。
 B(4.795,22.779,.046,5.209,3.231,12.314,cStone,stone)
 B(4.809,18.863,.049,5.217,4.702,13.161,cStone,stone)
 B(4.792,22.779,12.351,5.298,3.334,.168,cStoneLight,cornice)
 B(4.814,18.864,13.205,5.282,4.794,.169,cStoneLight,roof)
 B(4.782,24.277,12.441,5.323,.436,.142,cStoneLight,cornice)
 B(4.79,24.112,.205,5.313,.854,.486,cStoneDark,stone)
 for(let x of [2.911,4.437]){
  B(x,24.439,.892,1.194,.142,1.144,0xaea798,stone)
  B(x,24.534,.961,1.041,.089,.956,0x303834,screenWall)
  B(x,24.536,2.019,1.246,.222,.106,cStoneLight,cornice)
 }
 lettering(4.807,24.437,7.733,'体育馆',6.338,1.551,cSign,true,false,true)
 B(6.58,24.498,11.107,.553,.34,.452,0xbe8a61)
 B(6.586,24.612,11.071,.491,.213,.109,0xffefb6,bulb,.654)

 // 门廊内是浅色方格顶，中部开间可见灯具，后段是整片黄灰色吊顶。
 B(12.811,17.015,15.119,17.278,4.981,.363,0xb8a185,cornice)
 B(11.422,22.528,16.111,17.216,6.106,.172,0xd5e3df,pane,.297)
 for(let i=0;i<=6;i++){
  const x=2.919+i*2.821
  B(x,22.139,15.403,.238,7.317,.714,0xc7b49b,cornice)
  if(i%2===0)B(x,23.805,16.014,.086,.122,.592,cAlu)
 }
 for(let j=0;j<=3;j++){
  const z=18.664+2.268*j
  B(11.404,z,15.397,17.213,.261,.732,0xcbbaa3,cornice)
 }
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  const x=4.321+i*2.821,z=19.808+j*2.268
  B(x,z,15.946,2.529,1.983,.184,(i+j)%3?0xe7e2d3:0xdce4de,pane,.143)
 }
 for(let i=1;i<=5;i+=2)for(let j of [0,2]){
  const x=2.919+i*2.821,z=18.664+2.268*j
  B(x,z,15.022,.403,.391,.431,0x48443c)
  B(x,z,14.968,.345,.331,.074,0xffe5a2,bulb,.642)
 }

 // 馆前长条浅石阶。红阶中部有完整休息平台，东侧四级花池旁另留一条窄梯道。
 const y0=.637,stepH=y0*.25,run=(27.607-18.375-.742)/22,rise=(4.957-y0)/22
 for(let j=0;j<4;j++){
  B(8.724,30.883-j*.455,.008,33.298,.464,(j+1)*stepH,j%2?0xccbca5:cStepStone,stone)
  B(8.724,31.058-j*.455,(j+1)*stepH-.034,33.321,.109,.053,0xe2d4bd,cornice)
 }
 B(8.723,28.436,.012,33.306,1.728,y0,cStepStone,stone)
 B(.497,25.996,.013,15.101,3.304,y0-.021,cStepStone,stone)
 B(23.157,16.486,.021,3.585,3.918,4.796,cBrickDark,fired)
 B(23.173,16.44,4.817,3.631,4.034,.143,cBrick,fired)
 B(23.372,14.555,.036,3.063,.365,5.667,cStone,stone)
 for(let i=0;i<22;i++){
  const y=y0+(i+1)*rise,z=27.607-run*(i+.5)-(i>=11?.742:0)
  B(13.578,z,.014,12.405,run+.014,y-.014,0xad603e,fired)
  B(13.573,z+run*.436,y-.054,12.347,.086,.058,i%3?0xc77d53:0xc9754e)
  B(23.438,z,.021,3.093,run+.012,y-.021,0xa45738,fired)
  B(23.449,z+run*.421,y-.044,3.041,.088,.049,0xc78055)
  for(let x of [7.522,19.692,24.855]){
   B(x,z,.03,.291,run+.018,y+.363,0xa25538,fired)
   B(x,z,y+.389,.313,run+.026,.067,0xc68864,cornice)
   if(i%5===0||i===21)B(x,z,y+.404,.058,.063,.584,0x6a6b65)
  }
 }
 const landing=27.607-11*run-.371
 B(13.573,landing,.022,12.392,.769,y0+rise*11-.022,0xb26a46,fired)
 B(23.444,landing,.024,3.061,.768,y0+rise*11-.024,0xb26a46,fired)
 for(let x of [7.522,19.692,24.855]){
  const col=0x6f716a
  B(x,landing,.028,.298,.76,y0+rise*11+.354,0xa35131,fired)
  B(x,landing,y0+rise*11+.374,.318,.771,.078,0xc68d67,cornice)
  for(let dy of [0,.237]){
   const h0=y0+.954-dy,h1=h0+rise*11
   overheadBar(x,27.556,h0,x,landing+.366,h1,.063,col)
   B(x,landing,h1-.031,.063,.801,.063,col)
   overheadBar(x,landing-.366,h1,x,18.352,h1+11*rise,.063,col)
  }
 }
 for(let i=0;i<4;i++){
  const h=1.181+i*.74,z=27.391-i*1.224
  B(20.799,z,.101,1.737,1.266,h-.102,cBrick,fired)
  B(20.797,z,h,1.763,1.263,.112,cStoneDark,cornice)
  B(20.799,z,h+.11,1.473,.964,.36,0x4e7341,2)
  B(20.804,z,h+.465,1.275,.813,.147,0x638243,2)
 }
 // 门后玻璃不再用通高的一整面。浅灰条窗上排叠在暗色双扇门和橙褐平台上。
 for(let i=0;i<6;i++){
  const x=8.44+i*2.096
  for(let j=0;j<4;j++){
   const y=4.973+j*2.507
   B(x,14.642,y,2.033,.263,2.437,j===0?0x36474d:j===1?0x5b696d:0x5b717b,pane,.231+((i*7+j*11)%8)*.079)
   B(x,14.767,y+2.434,2.113,.264,.081,cAlu)
  }
  B(x-1.036,14.775,4.927,.086,.216,10.134,cAlu)
  if(i===0||i===5)continue
  B(x,14.801,4.962,.067,.121,2.525,0x78766a)
  for(let s of duo){
   B(x+s*.146,14.88,5.991,.047,.064,.564,0xd5ccba)
   B(x+s*.502,14.871,6.062,.794,.036,.086,0xb36344)
  }
 }
 B(13.71,15.551,8.227,12.836,1.986,.272,0x504e46,cornice)
 for(let x of [8.737,12.057,15.379,18.678]){
  B(x,15.731,8.143,.369,.349,.09,0xffefd3,bulb,.834)
  overheadBar(x,14.944,9.253,x,16.338,8.451,.042,0x807d73)
 }
 // 东边的角窗，转过来仍看得见门廊后墙。
 B(19.931,14.63,4.942,1.062,.289,10.119,0x546670,curtain,.491)
 B(21.081,17.112,4.952,.253,5.113,10.214,cGlassDeep,curtain,.247)
 for(let j=0;j<5;j++)B(21.177,17.136,4.971+j*2.47,.184,5.137,.097,cAlu)

 // 北厅高侧窗，向西看下去能见到低厅屋面和被围合的小天井。
 function highSide(x,z,a,n,p,west){
  at(x,z,a,()=>{
   const l=n*p
   for(let i=0;i<=n;i++)B(i*p-l*.5,.167,.801,.614,.442,18.791,cStoneLight,stone)
   B(0,.26,9.458,l+.213,.413,.344,cStoneLight,cornice)
   B(0,.263,18.751,l+.32,.502,.771,cStoneLight,cornice)
   for(let i=0;i<n;i++){
    const u=i*p-l*.5+p*.5
    B(u,.097,11.995,p-.811,.238,4.582,cGlass,curtain,.213+(i%5)*.118)
    B(u,.199,11.893,p-.659,.441,.143,cStoneLight,cornice)
    if(west)continue
    if(i===3||i===4){
     B(u,.119,1.212,p-1.386,.239,3.892,cAlu,screenWall,.322)
     B(u,.227,5.196,p-1.071,.489,.145,cStoneLight,cornice)
    }else B(u,.089,1.429,p-1.010,.254,4.073,cGlassDeep,sash,.297+(i%4)*.144)
   }
  })
 }
 highSide(23.003,-5.462,H,9,4.297,false)
 highSide(-3.636,-7.898,-H,7,4.812,true)
 highSide(-23.009,15.841,-H,3,4.051,true)
 highSide(-13.317,9.543,PI,4,4.703,true)
 at(9.678,-25.334,PI,()=>{
  for(let i=0;i<6;i++)B(-12.723+i*5.076,.204,.811,.823,.547,18.672,cStoneLight,stone)
  for(let i=0;i<5;i++){
   const u=-10.152+i*5.076
   B(u,.113,11.992,4.102,.254,4.612,cGlass,curtain,.218+(i%4)*.136)
   B(u,.211,11.896,4.197,.446,.149,cStoneLight,cornice)
  }
  B(0,.259,9.455,26.767,.465,.368,cStoneLight,cornice)
  B(0,.277,18.771,26.782,.526,.798,cStoneLight,cornice)
  B(0,1.583,.069,20.094,3.287,4.072,cStone,stone)
  for(let i=-2;i<=2;i++){
   const u=i*3.816
   B(u,3.274,.218,3.096,.189,3.254,i?cGlass:cGlassDeep,i?screenWall:curtain,.24)
  }
  B(0,1.767,4.096,20.459,3.615,.212,cStoneLight,cornice)
  B(0,1.803,4.302,20.184,3.501,.092,0xa3a7a3,roof)
  B(0,3.507,.013,11.059,.769,.192,cStepStone,stone)
 })
 // 白色长条屋面南横北纵。北面暗色小块按航拍排成十道，不假定为玻璃天窗。
 const white=0xe1e1dc,seam=0xc2c5c0
 B(9.685,-7.929,19.5,25.983,34.386,.293,white,roof)
 for(let i=0;i<21;i++)B(-2.859+i*1.254,-7.927,19.793,.078,34.274,.079,seam,roof)
 for(let j=0;j<10;j++){
  const z=-23.523+j*3.401
  for(let i=0;i<10;i++){
   const x=-1.682+i*2.515
   B(x,z,19.811,1.341,.649,.174,0x9c9e99,roof)
   B(x,z-.042,19.984,1.155,.442,.068,(j+i)%4?0x6d7576:0x787f7d,roof)
  }
 }
 B(9.683,-25.067,19.5,26.719,.547,.749,cStoneLight,cornice)
 B(9.69,-25.066,20.244,26.746,.616,.128,cStoneLight,roof)
 for(let s of duo){
  B(9.683+s*13.076,-7.887,19.5,.498,34.921,.756,cStoneLight,cornice)
  B(9.683+s*13.076,-7.891,20.251,.568,34.939,.126,cStoneLight,roof)
 }
 B(0,12.065,19.496,45.496,5.113,.342,white,roof)
 B(-10.395,17.799,19.496,24.703,6.643,.342,white,roof)
 B(11.649,17.169,15.437,19.006,5.303,4.062,cStone,stone)
 B(7.011,17.689,19.496,9.946,6.324,.342,white,roof)
 B(7.239,22.514,16.247,8.627,5.001,3.251,cStone,stone)
 B(7.243,22.508,19.496,8.811,4.972,.342,white,roof)
 for(let j=0;j<7;j++){
  const z=10.032+j*1.682
  B(j<3?0:-5.511,z,19.839,j<3?45.432:34.297,.09,.104,0xb4b8b5,roof)
 }
 B(-22.741,15.552,19.5,.528,12.107,.966,cStoneLight,cornice)
 B(-22.744,15.552,20.455,.602,12.147,.129,cStoneLight,roof)
 B(-13.246,9.736,19.5,19.453,.486,.985,cStoneLight,cornice)
 B(-13.241,9.737,20.477,19.479,.579,.129,cStoneLight,roof)
 B(22.744,12.059,19.497,.52,5.621,.934,cStoneLight,cornice)
 B(22.751,12.058,20.424,.578,5.677,.141,cStoneLight,roof)
 // 门廊右上是方格状浅灰平面，下方可从大台阶看到采光格。
 B(15.749,19.473,19.352,8.534,10.021,.246,0x8f9593,roof)
 for(let i=0;i<=5;i++)B(11.486+1.706*i,19.477,19.593,.113,10.031,.239,white,roof)
 for(let i=0;i<=6;i++)B(15.752,14.499+1.662*i,19.594,8.653,.105,.234,white,roof)

 // 低房彼此错开。西侧深灰屋顶分隔数段，北段更宽，屋面较浅。
 function lowRoof(x,z,w,d,h,col){
  at(x,z,0,()=>{
   B(0,0,.011,w,d,h,0xd5cebf,stone)
   B(0,0,.011,w+.118,d+.117,.918,0xabaaa3,stone)
   B(0,0,h,w+.288,d+.274,.256,cStoneLight,cornice)
   B(0,0,h+.246,w-.328,d-.328,.144,col,roof)
   for(let s of duo){
    B(0,s*(d*.5-.093),h+.237,w+.106,.313,.447,0xe9e4d8,cornice)
    B(s*(w*.5-.096),0,h+.237,.311,d-.172,.447,0xede9dc,cornice)
   }
  })
 }
 lowRoof(-20.591,-1.718,13.162,22.548,4.577,0x575e5d)
 lowRoof(-20.111,-21.358,14.683,16.736,5.619,0x919799)
 lowRoof(-8.069,-25.614,9.621,4.386,3.899,0x818482)
 lowRoof(-8.928,7.176,10.615,5.065,4.059,0x737571)
 lowRoof(-8.396,-11.481,10.687,3.683,3.719,0x878985)
 for(let z of [-7.687,-2.96,2.839])B(-20.568,z,4.921,12.697,.237,.367,0xd4d3ca,cornice)
 B(-18.743,-4.937,4.918,.248,15.432,.376,0xdad8ce,cornice)
 for(let z of [-9.207,-4.527,1.114,6.822]){
  B(-14.034,z,1.741,.233,3.129,1.644,0x425059,screenWall)
  if(z<0)B(-27.235,z,1.272,.254,3.014,1.966,0x556a71,sash,.287)
 }
 for(let j=0;j<5;j++){
  const z=-27.884+j*3.218
  B(-27.493,z,1.302,.198,2.493,2.599,0x5d7279,sash,.241+(j%3)*.123)
  B(-27.565,z,1.171,.419,2.727,.154,cStoneLight,cornice)
  B(-12.857,z,2.017,.233,1.916,1.89,0x586460,screenWall)
 }
 for(let x of [-25.431,-21.907,-18.377,-14.939]){
  B(x,-29.745,1.238,2.757,.239,2.328,0x51666e,sash,.353)
  B(x,-29.836,1.12,2.932,.383,.142,cStoneLight,cornice)
 }
}

// 玻璃幕墙下的球形树冠与砌砖花台。车道与上台阶的横向通带之间留空。
function eastGymForecourt(){
 const saved=seed
 seed=104721
 reserve(701.392,-58.407,36.467,7.733)
 reserve(732.437,-63.633,4.613,20.381)
 rect(706.445,-55.634,52.729,7.394,'#c4bba9',0,.477)
 rect(694.797,-59.375,23.219,4.275,'#adab82',0,.149)
 at(707,-85,0,()=>{
  B(-9.668,24.323,.029,23.508,2.577,.468,0xb76d4b,fired)
  B(-9.672,24.373,.479,23.624,2.623,.116,0xc78359,cornice)
  B(-9.658,24.295,.594,23.072,2.092,.133,0x736348)
  for(let i=0;i<7;i++){
   const x=-19.582+3.28*i,z=24.316+.114*sin(i*2.137),h=3.292+.258*sin(i+1.334),r=1.827+.136*sin(i*.813)
   const t=.146+.074*(1+sin(i*.788))
   treeCount++
   B(x,z,.723,.203,.241,h*.816,0x635241)
   soft(x,z,4.137,3.788)
   for(let k=0;k<3;k++){
    const a=TAU*k/3+.7*i,u=x+r*.517*sin(a),v=z+r*.473*cos(a)
    overheadBar(x,z,1.353,u,v,h*.824,.135,0x655441)
    B(u,v,h*.421,r*.974,r*.779,h*.427,0xb8bb92,1,t)
    B(u,v,h*.713,r*1.047,r*.933,h*.422,0xd1d3a2,1,t)
   }
   B(x,z,h*.488,r*1.492,r*1.344,h*.748,0xc9c7a8,1,t)
   B(x,z,h*.934,r*1.677,r*1.52,h*.335,0xe3dfb2,1,t)
   B(x+.08,z-.039,h*1.259,r*1.274,r*1.215,h*.156,0xeae4b8,1,t)
   B(x+.048,z-.116,h*1.409,r*.813,r*.761,h*.074,0xe8e5c6,1,t)
  }
  // 左侧接道口的第二级种植池。树下还有一条深色矮绿篱。
  B(-16.103,28.052,.017,11.718,1.451,.273,0xad6241,fired)
  B(-16.111,28.046,.289,11.795,1.537,.096,0xd09470)
  for(let i=0;i<10;i++){
   const x=-21.194+i*1.133
   B(x,28.032,.376,1.164,1.172,.521,i%2?0x416236:0x465f31,2)
   B(x,28.026,.871,1.047,.968,.179+.04*cos(i),0x557d3d,2)
  }
  B(2.292,25.472,.186,3.007,.911,.435,0xbda992,stone)
  B(-9.789,27.954,.018,.981,.919,.608,0xb07954,fired)
  for(let [x,z]of [[1.309,25.624],[2.304,25.393],[3.23,25.377],[-9.798,27.966]]){
   B(x,z,.62,.976,.876,.361,0x5d7641,2)
   B(x,z,.969,.665,.609,.233,0x819a55,2)
  }
 })

 // 赛后合影可见的深色顶棚、浅色洞口与黄色矮台。照片未拍全位置，按西侧附房处理。
 rect(676.319,-81.517,8.996,5.972,'#a49e92',0,.355)
 rect(696.013,-90.461,16.111,30.399,'#aba89b',0,.552)
 rect(716.69,-113.789,21.511,6.016,'#bab5ab',0,.416)
 reserve(676.781,-81.517,9.013,6.285)
 reserve(717.531,-113.248,23.923,6.531)
 at(679.828,-81.621,-H,()=>{
  B(0,.215,.127,4.364,.395,3.012,0x5f645c)
  B(0,.447,.221,4.154,.139,2.769,0x4c6064,curtain,.314)
  for(let i=-3;i<=3;i++)B(i*.687,.535,.223,.05,.068,2.798,0x373934)
  B(0,.536,2.462,4.144,.065,.076,0x302e2d)
  for(let s of duo){
   B(s*2.269,.538,.092,.443,.992,3.343,0xddd7c8,stone)
   B(s*3.896,.349,.061,2.819,.633,1.203,0xa8a295,stone)
   B(s*3.897,.364,1.262,2.833,.724,.145,0xccc7b8,cornice)
   B(s*3.858,.478,1.401,2.691,.116,1.708,0x52676e,sash,.372)
   B(s*2.33,1.071,2.874,.084,.128,.079,0x827968)
   B(s*2.269,1.148,2.852,.177,.203,.084,0xe3dfd2)
   B(s*3.117,1.313,.041,2.065,.529,.481,0xdba334)
   B(s*3.118,1.322,.499,2.116,.627,.091,0xffc847)
   B(s*1.047,.598,1.185,.038,.073,.612,0xb8ae95)
  }
  B(0,.563,3.028,4.167,1.026,.355,0xe5dfd2,cornice)
  B(0,1.174,3.411,10.556,2.442,.324,0x454640,cornice)
  for(let x of [-1.301,1.301])B(x,.784,3.004,.114,.104,.034,0xffecc6,bulb)
 })
 // 入口与两排车位之间的树岛和一对红白锥桶。
 rect(711.218,-47.744,2.249,5.274,'#95a764',0,.452)
 reserve(711.226,-47.726,2.594,5.682)
 tree(711.211,-47.636,9.892,.234,{trunk:.664,crown:.854})
 for(let x of [710.241,712.239]){
  const z=-50.408
  B(x,z,.013,.491,.496,.077,0x393e3b)
  for(let i=0;i<6;i++)B(x,z,.09+i*.118,.334-i*.041,.334-i*.041,.121,i%2?0xf3ece3:0xc14336)
 }
 seed=saved
}

// 夏润楼的灰砖、铜绿色坡屋面和阁楼气窗。
// 苏州大学本部夏润楼：橙红砖十字双坡洋房，主调依东吴旧址图册立面，屋面交错双坡与老虎窗参考航拍，烟囱参考标为夏润楼的另一组图片
function xiaRunGables(){
 const brickMain=0xc8644c,brickShade=0xb95944,brickPier=0xc05e47
 const plinthBrown=0x584a40,ventDark=0x26211e,ventSill=0x786e65
 const trimWhite=0xf3efe5,trimCream=0xe7e1d4,eaveShadow=0x565c64
 const tileRed=0x8d3a2e,tileRidge=0xa24a3b
 const winGlass=0x2b4a3d,steelGreen=0x254435,doorWood=0x463026
 const stepA=0x654a3d,stepB=0x5b4236,acWhite=0xf0ede4,pipeGrey=0xc5c9c6,bracketDark=0x413b36
 const ventGrey=0xd4d8da,ventLouver=0x848c93,plaqueGrey=0xc9c6be

 // 地面树障覆盖：十字三段主体 + 西南台阶与北入口踏步
 cover(0,-0.235,15.2,10.45)
 cover(-1.575,6.61,8.17,3.64)
 cover(0.456,-6.85,4.68,3.18)
 cover(-6.88,5.15,2.45,0.92)
 soft(0.456,-8.68,2.9,0.72)

 // 1. 十字主体墙身与深褐基座（西南角底层内收形成敞开转角门廊）
 // 主楼北段底层 (x[-7.5,7.5], z[-5.36,3.10])
 B(0,-1.13,0,15.0,8.46,1.05,plinthBrown,stone)
 B(0,-1.13,1.05,15.0,8.46,3.15,brickMain,fired)
 // 主楼东南底层 (x[-5.56,7.5], z[3.10,4.89]，留空 x[-7.5,-5.56] 为转角门廊)
 B(0.97,3.995,0,13.06,1.79,1.05,plinthBrown,stone)
 B(0.97,3.995,1.05,13.06,1.79,3.15,brickMain,fired)
 // 主楼二层通体 (x[-7.5,7.5], z[-5.36,4.89], y4.20..7.75)
 B(0,-0.235,4.20,15.0,10.25,3.55,brickMain,fired)
 // 南突段 (x[-5.56,2.41], z[4.89,8.33])
 B(-1.575,6.61,0,7.97,3.44,1.05,plinthBrown,stone)
 B(-1.575,6.61,1.05,7.97,3.44,6.70,brickMain,fired)
 // 北突段 (x[-1.783,2.695], z[-8.34,-5.36])
 B(0.456,-6.85,0,4.478,2.98,1.05,plinthBrown,stone)
 B(0.456,-6.85,1.05,4.478,2.98,6.70,brickMain,fired)

 // 2. 西南转角空出砖柱、门廊内门、铭牌与四级宽台阶
 // 独立方形转角砖柱 (坐落于四级台阶顶平台 y=0.84)
 B(-7.28,4.67,0.84,0.44,0.44,3.36,brickPier,fired)
 // 门廊阴影吊顶、门廊东侧收口墙垛与过梁阴影
 B(-6.53,3.995,4.14,1.90,1.75,0.06,0x49352d)
 B(-5.65,4.80,0.84,0.18,0.18,3.36,brickShade,fired)
 B(-6.53,4.82,4.08,1.94,0.14,0.12,brickShade,fired)
 // 门廊深阴影内门（朝南，z=3.10）
 B(-6.40,3.12,0.84,1.18,0.10,3.12,0x291e1a)
 B(-6.40,3.16,0.84,1.04,0.08,2.38,doorWood)
 B(-6.40,3.17,3.26,1.04,0.08,0.62,winGlass,sash,0.48)
 B(-6.40,3.19,3.20,1.16,0.10,0.08,steelGreen)
 B(-6.40,3.20,0.84,0.07,0.08,2.38,0x2e201a)
 // 西南砖柱上方文保灰石小牌
 B(-7.52,4.65,4.34,0.05,0.38,0.28,plaqueGrey,stone)
 // 四级宽台阶（L形环绕西南转角，分层叠砌无重叠面，西缘至 -8.19 突出 0.69 <= 0.78）
 B(-6.56,4.025,0.63,2.00,1.85,0.21,stepA,stone)
 B(-6.665,4.13,0.42,2.21,2.06,0.21,stepB,stone)
 B(-6.77,4.235,0.21,2.42,2.27,0.21,stepA,stone)
 B(-6.875,4.34,0,2.63,2.48,0.21,stepB,stone)

 // 3. 绕楼白色勒脚线脚（南北向与东西向微差 2mm 避免转角共面闪烁）
 B(-7.53,-1.13,1.05,0.08,8.52,0.15,trimWhite,cornice)
 B(-5.59,4.00,1.05,0.08,1.76,0.15,trimCream,cornice)
 B(-5.59,6.61,1.05,0.08,3.48,0.15,trimWhite,cornice)
 B(-1.575,8.36,1.052,8.08,0.08,0.146,trimWhite,cornice)
 B(2.44,6.61,1.05,0.08,3.48,0.15,trimWhite,cornice)
 B(4.96,4.92,1.052,5.16,0.08,0.146,trimWhite,cornice)
 B(7.53,-0.235,1.05,0.08,10.34,0.15,trimWhite,cornice)
 B(5.10,-5.39,1.052,4.88,0.08,0.146,trimWhite,cornice)
 B(-4.64,-5.39,1.052,5.80,0.08,0.146,trimWhite,cornice)
 B(-1.813,-6.85,1.05,0.08,3.02,0.15,trimWhite,cornice)
 B(2.725,-6.85,1.05,0.08,3.02,0.15,trimWhite,cornice)
 for(let s of duo)B(0.456+s*1.64,-8.37,1.052,1.22,0.08,0.146,trimWhite,cornice)

 // 基座通风孔洞（深褐基座暗洞配石窗台）
 function plinthVent(x,z,ang){
  at(x,z,ang,()=>{
   B(0,0.03,0.30,0.74,0.06,0.44,ventDark,screenWall)
   B(0,0.05,0.24,0.82,0.09,0.07,ventSill,stone)
  })
 }
 for(let vz of [-3.85,-1.35,1.15])plinthVent(-7.50,vz,-H)
 for(let vx of [-3.45,0.30])plinthVent(vx,8.33,0)
 plinthVent(4.95,4.89,0)
 for(let vz of [-3.35,2.88])plinthVent(7.50,vz,H)
 plinthVent(-4.65,-5.36,PI)
 plinthVent(5.10,-5.36,PI)

 // 4. 白色通高窄窗套 + 两层深绿钢窗辅助函数
 function tallWindowBay(x,z,ang,w,panes,lit1,lit2){
  at(x,z,ang,()=>{
   // 左右白色通高竖向窗套（自勒脚顶 y=1.20 贯通至二层过梁底 y=7.26）
   for(let s of duo)B(s*(w*0.5+0.08),0.05,1.20,0.16,0.11,6.06,trimWhite,cornice)
   // 一层过梁、二层挑出窗台、二层顶部过梁
   B(0,0.05,3.84,w+0.32,0.12,0.14,trimWhite,cornice)
   B(0,0.07,4.62,w+0.36,0.16,0.13,trimWhite,cornice)
   B(0,0.06,7.26,w+0.34,0.14,0.16,trimWhite,cornice)
   // 两层深绿钢窗：着色器亮窗玻璃 + 深绿钢横挺与竖挺
   const floors=[[1.22,2.62,lit1],[4.75,2.51,lit2]]
   for(let [y0,h0,lit] of floors){
    B(0,0.03,y0,w-0.04,0.07,h0,winGlass,sash,lit)
    B(0,0.074,y0+h0*0.72,w,0.05,0.08,steelGreen)
    for(let k=1;k<panes;k++){
     let mx=-w*0.5+w*k/panes
     B(mx,0.07,y0,0.06,0.05,h0,steelGreen)
    }
   }
  })
 }

 // 西山墙三列通高窄窗 (x=-7.50, 朝西)
 tallWindowBay(-7.50,-3.85,-H,1.46,2,0.36,0.58)
 tallWindowBay(-7.50,-1.35,-H,1.46,2,0.72,0.28)
 tallWindowBay(-7.50,1.15,-H,1.46,2,0.44,0.66)
 // 南突段南山墙两列宽三格通高窗 (z=8.33, 朝南)
 tallWindowBay(-3.45,8.33,0,2.14,3,0.62,0.42)
 tallWindowBay(0.30,8.33,0,2.14,3,0.26,0.78)
 // 南突段东壁一列窗 (x=2.41, 朝东)
 tallWindowBay(2.41,6.61,H,1.46,2,0.52,0.34)
 // 主楼东南墙两列窗 (z=4.89, 朝南)
 tallWindowBay(3.85,4.89,0,1.44,2,0.30,0.68)
 tallWindowBay(6.10,4.89,0,1.44,2,0.56,0.22)
 // 东山墙三列通高窗 (x=7.50, 朝东)
 tallWindowBay(7.50,-3.35,H,1.52,2,0.40,0.62)
 tallWindowBay(7.50,-0.235,H,1.52,2,0.74,0.32)
 tallWindowBay(7.50,2.88,H,1.52,2,0.24,0.54)
 // 主楼北立面左右四列通高窗 (z=-5.36, 朝北)
 tallWindowBay(-5.85,-5.36,PI,1.46,2,0.48,0.26)
 tallWindowBay(-3.45,-5.36,PI,1.46,2,0.64,0.40)
 tallWindowBay(4.05,-5.36,PI,1.38,2,0.34,0.70)
 tallWindowBay(6.15,-5.36,PI,1.38,2,0.58,0.28)
 // 北突段东西两侧窄窗 (x=-1.783 与 x=2.695)
 tallWindowBay(-1.783,-6.85,-H,1.16,1,0.38,0.52)
 tallWindowBay(2.695,-6.85,H,1.16,1,0.50,0.30)

 // 西南门廊上方二层独窗（朝南，z=4.89，无通高白框）
 at(-6.45,4.89,0,()=>{
  B(0,0.03,4.78,1.18,0.07,2.24,winGlass,sash,0.46)
  B(0,0.08,4.68,1.32,0.15,0.11,trimCream,cornice)
  B(0,0.07,7.02,1.24,0.09,0.09,trimCream,cornice)
  B(0,0.074,6.36,1.18,0.05,0.07,steelGreen)
  B(0,0.07,4.78,0.06,0.05,2.24,steelGreen)
 })

 // 5. 北入口门套、雨棚、三级台阶与上方二层双格窗 (x=0.456, z=-8.34)
 at(0.456,-8.34,PI,()=>{
  // 门洞深框与深褐木门、亮子
  B(0,0.03,0.66,1.66,0.10,3.18,0x2a1f1a)
  B(0,0.07,0.66,1.52,0.08,2.42,doorWood)
  B(0,0.08,3.14,1.52,0.08,0.64,winGlass,sash,0.60)
  B(0,0.10,3.08,1.64,0.09,0.08,steelGreen)
  B(0,0.10,0.66,0.07,0.08,2.42,0x2f211b)
  // 白色石材门套与出挑门楣雨棚（向北突出 0.56 <= 0.78）
  for(let s of duo)B(s*0.98,0.09,0.66,0.28,0.18,3.30,trimWhite,stone)
  B(0,0.28,3.90,2.46,0.56,0.22,trimWhite,cornice)
  B(0,0.28,4.12,2.52,0.60,0.08,tileRed,roof)
  // 三级石阶与两侧小矮垛（分层叠砌，最外缘突出 0.70 <= 0.78）
  B(0,0.35,0,2.24,0.70,0.22,stepB,stone)
  B(0,0.24,0.22,2.22,0.48,0.22,stepA,stone)
  B(0,0.13,0.44,2.20,0.26,0.22,stepB,stone)
  for(let s of duo)B(s*1.22,0.35,0,0.20,0.70,0.68,plinthBrown,stone)
  // 北入口正上方二层双格深绿钢窗
  B(0,0.03,4.78,1.72,0.07,2.42,winGlass,sash,0.42)
  B(0,0.08,4.66,1.92,0.16,0.12,trimWhite,cornice)
  B(0,0.07,7.20,1.90,0.13,0.14,trimWhite,cornice)
  B(0,0.074,6.50,1.72,0.05,0.08,steelGreen)
  B(0,0.07,4.78,0.06,0.05,2.42,steelGreen)
 })

 // 6. 东西山墙顶部扇形灰通风口（阶梯半圆百叶 + 底窗台）
 function fanVent(x,z,ang){
  at(x,z,ang,()=>{
   B(0,0.06,8.42,2.68,0.14,0.11,trimWhite,cornice)
   const tiers=[[2.52,0.34,0],[2.28,0.34,0.32],[1.82,0.32,0.64],[1.14,0.28,0.94]]
   for(let [tw,th,dy] of tiers){
    B(0,0.04,8.52+dy,tw,0.09,th,ventGrey,cornice)
    B(0,0.08,8.54+dy,tw-0.28,0.06,th-0.04,ventLouver,screenWall)
   }
  })
 }
 fanVent(-7.50,-0.235,-H)
 fanVent(7.50,-0.235,H)

 // 7. 交错深红瓦双坡屋顶与山墙白檐（屋脊 <= 12.32 < 13）
 const czM=-0.235,yEave=7.70,riseM=4.32,halfZM=5.565,wRoofM=15.92,nM=8
 const dhM=riseM/nM,dzM=halfZM/nM
 // 主楼东西向双坡顶
 for(let i=0;i<nM;i++){
  let yi=yEave+i*dhM,hz=halfZM*(1-i/nM)
  let hb=max(0.36,5.125*(1-(i+0.24)/nM))
  let tc=tint(tileRed,0.95+(i/nM)*0.12+(i%2)*0.024)
  B(0,czM,yi,15.0,hb*2,dhM+0.02,brickMain,fired)
  for(let s of duo){
   let zs=czM+s*(hz-dzM*0.5)
   B(0,zs,yi+0.06,wRoofM,dzM+0.34,dhM+0.04,tc,pantile,0)
   // 东西山墙白色檐板（紧贴挑出红瓦下方）
   for(let ex of duo)B(ex*7.85,zs,yi-0.12,0.22,dzM+0.24,0.18,trimWhite,cornice)
  }
 }
 B(0,czM,yEave+riseM+0.04,wRoofM+0.08,0.60,0.26,tileRidge,roof)
 for(let s of duo){
  B(0,czM+s*5.34,yEave-0.14,15.56,0.46,0.20,eaveShadow,cornice)
  for(let ex of duo)B(ex*7.84,czM+s*5.42,yEave-0.24,0.26,0.42,0.26,trimWhite,cornice)
 }

 // 南突段南北向交错双坡顶（按主屋坡线精准收谷）
 const cxS=-1.575,riseS=3.46,halfXS=4.405,zEndS=8.77,nS=7
 const dhS=riseS/nS,dxS=halfXS/nS
 for(let i=0;i<nS;i++){
  let yi=yEave+i*dhS,hx=halfXS*(1-i/nS)
  let hb=max(0.34,3.985*(1-(i+0.24)/nS))
  let zMeet=czM+halfZM*(1-(yi-yEave)/riseM)
  let zBack=i===0?4.89:min(4.89,zMeet-0.26)
  let lenZ=zEndS-zBack,czS=(zBack+zEndS)*0.5
  let tc=tint(tileRed,0.95+(i/nS)*0.12+(i%2)*0.024)
  B(cxS,6.61,yi,hb*2,3.44,dhS+0.02,brickMain,fired)
  for(let s of duo){
   let xs=cxS+s*(hx-dxS*0.5)
   B(xs,czS,yi+0.075,dxS+0.34,lenZ,dhS+0.04,tc,pantile,1)
   B(xs,8.68,yi-0.11,dxS+0.24,0.22,0.18,trimWhite,cornice)
  }
 }
 const zRidgeS0=czM+halfZM*(1-riseS/riseM)-0.25
 B(cxS,(zRidgeS0+zEndS+0.04)*0.5,yEave+riseS+0.05,0.56,zEndS+0.04-zRidgeS0,0.24,tileRidge,roof)
 for(let s of duo){
  B(cxS+s*4.18,6.98,yEave-0.14,0.44,3.28,0.20,eaveShadow,cornice)
  B(cxS+s*4.26,8.66,yEave-0.24,0.40,0.26,0.26,trimWhite,cornice)
 }

 // 北突段南北向交错双坡顶（按主屋北坡精准收谷）
 const cxN=0.456,riseN=3.12,halfXN=2.639,zEndN=-8.78,nN=6
 const dhN=riseN/nN,dxN=halfXN/nN
 for(let i=0;i<nN;i++){
  let yi=yEave+i*dhN,hx=halfXN*(1-i/nN)
  let hb=max(0.30,2.239*(1-(i+0.24)/nN))
  let zMeet=czM-halfZM*(1-(yi-yEave)/riseM)
  let zBack=i===0?-5.36:max(-5.36,zMeet+0.26)
  let lenZ=zBack-zEndN,czN=(zBack+zEndN)*0.5
  let tc=tint(tileRed,0.95+(i/nN)*0.12+(i%2)*0.024)
  B(cxN,-6.85,yi,hb*2,2.98,dhN+0.02,brickMain,fired)
  for(let s of duo){
   let xs=cxN+s*(hx-dxN*0.5)
   B(xs,czN,yi+0.075,dxN+0.34,lenZ,dhN+0.04,tc,pantile,1)
   B(xs,-8.69,yi-0.11,dxN+0.22,0.22,0.18,trimWhite,cornice)
  }
 }
 const zRidgeN0=czM-halfZM*(1-riseN/riseM)+0.25
 B(cxN,(zRidgeN0+zEndN-0.04)*0.5,yEave+riseN+0.05,0.54,zRidgeN0-(zEndN-0.04),0.24,tileRidge,roof)
 for(let s of duo){
  B(cxN+s*2.42,-7.21,yEave-0.14,0.42,2.82,0.20,eaveShadow,cornice)
  B(cxN+s*2.50,-8.67,yEave-0.24,0.36,0.24,0.26,trimWhite,cornice)
 }

 // 8. 对角双老虎窗（航拍图东南坡与西北坡双坡红瓦老虎窗）
 function roofDormer(cx,dirZ){
  const zFront=czM+dirZ*3.84,zRoofOut=zFront+dirZ*0.24
  const yBaseD=8.45,yEaveD=9.52,riseD=1.24,halfXD=1.34,nD=4
  const dhD=riseD/nD,dxD=halfXD/nD
  // 老虎窗砖墙体与深绿阁楼窗
  B(cx,zFront-dirZ*0.80,yBaseD,2.16,1.60,1.08,brickMain,fired)
  B(cx,zFront+dirZ*0.03,8.62,1.12,0.08,0.82,winGlass,sash,dirZ>0?0.42:0.28)
  B(cx,zFront+dirZ*0.07,8.54,1.28,0.14,0.09,trimWhite,cornice)
  B(cx,zFront+dirZ*0.07,9.44,1.26,0.12,0.09,trimWhite,cornice)
  B(cx,zFront+dirZ*0.07,8.62,0.06,0.05,0.82,steelGreen)
  // 老虎窗小双坡红瓦与白檐
  for(let i=0;i<nD;i++){
   let yi=yEaveD+i*dhD,hx=halfXD*(1-i/nD)
   let hb=max(0.24,1.08*(1-(i+0.25)/nD))
   let zMeet=czM+dirZ*halfZM*(1-(yi-yEave)/riseM)
   let zBack=zMeet-dirZ*0.22
   let lenZ=abs(zRoofOut-zBack),czD=(zRoofOut+zBack)*0.5
   let tc=tint(tileRed,0.97+(i/nD)*0.10)
   B(cx,zFront-dirZ*0.55,yi,hb*2,1.10,dhD+0.02,brickMain,fired)
   for(let s of duo){
    let xs=cx+s*(hx-dxD*0.5)
    B(xs,czD,yi+0.04,dxD+0.26,lenZ,dhD+0.04,tc,pantile,1)
    B(xs,zRoofOut-dirZ*0.06,yi-0.09,dxD+0.18,0.14,0.13,trimWhite,cornice)
   }
  }
  const zRD=czM+dirZ*halfZM*(1-(yEaveD+riseD-yEave)/riseM)-dirZ*0.22
  B(cx,(zRoofOut+zRD)*0.5,yEaveD+riseD+0.02,0.42,abs(zRoofOut-zRD),0.18,tileRidge,roof)
 }
 roofDormer(4.95,1)
 roofDormer(-4.65,-1)

 // 9. 两座老式红砖烟囱（参考历史照，顶高 <= 12.78 < 13）
 for(let [chx,chz,chTop] of [[3.35,-1.65,12.50],[-2.45,-1.55,12.42]]){
  B(chx,chz,9.40,0.78,0.78,chTop-9.40,brickPier,fired)
  B(chx,chz,chTop-0.16,0.90,0.90,0.16,brickMain,fired)
  B(chx,chz,chTop,0.96,0.96,0.12,trimCream,cornice)
  for(let s of duo)B(chx+s*0.20,chz,chTop+0.12,0.22,0.22,0.16,0x524640)
 }

 // 10. 窗下白色空调外机、支架、管线与转角雨水管
 // 南山墙窗下五台白色空调外机与暗色托架（外缘 z=8.78，突出 0.45 <= 0.78）
 for(let ax of [-4.15,-3.22,-2.28,-0.08,0.88]){
  B(ax,8.56,0.34,0.84,0.44,0.62,acWhite,condenser)
  B(ax,8.54,0.26,0.78,0.42,0.08,bracketDark)
 }
 // 南山墙空调汇流管与竖向穿墙管线
 B(-1.60,8.37,0.94,5.40,0.07,0.07,pipeGrey)
 B(-1.58,8.37,0.94,0.07,0.07,4.25,pipeGrey)
 B(-4.65,8.37,0.94,0.06,0.06,3.95,pipeGrey)
 B(1.48,8.37,0.94,0.06,0.06,3.95,pipeGrey)
 // 东山墙与北墙少量空调外机
 for(let az of [-3.35,2.88]){
  B(7.72,az,0.34,0.44,0.84,0.62,acWhite,condenser)
  B(7.70,az,0.26,0.42,0.78,0.08,bracketDark)
 }
 B(-5.85,-5.58,0.34,0.84,0.44,0.62,acWhite,condenser)
 B(-5.85,-5.56,0.26,0.78,0.42,0.08,bracketDark)
 // 三根转角灰白落水管（含图15西南内转角标志性雨水管）
 for(let [px,pz,ex,ez] of [[-5.62,4.96,-5.70,5.02],[-1.84,-5.42,-1.92,-5.48],[2.75,-5.42,2.83,-5.48]]){
  B(px,pz,0.04,0.11,0.11,7.54,pipeGrey)
  B(ex,ez,7.46,0.22,0.22,0.14,pipeGrey)
 }
}

// Two laboratories across from Hongyuan. Their long facades share a system
// of precast bands, but the voids, stair cores, and entrance sides differ.
// Plan north is -Z. Pavilion front is +Z. Dimensions fit the drawn road grid.
function westScienceCourt(physics){
 const trim=0xddd7cc,edge=0xaba39b,slab=0xd4cfc2,brickwork=0x797676,redWall=0xc07b61
 const frame=0x778385,glass=0x546f78,dark=0x384d54,F=3.671
 function screen(x,y,h,w=.91,recess=0){
  B(x,.41-recess,y,w+.22,.53,h,trim,stone)
  B(x,.698-recess,y+.09,w,.097,h-.18,0x727c80,29)
 }
 function ribbon(x,y,l,d=.89){
  B(x,d*.45,y,l,d,.468,trim,6)
  B(x,d*.51,y-.087,l-.08,d*.87,.092,edge)
 }
 // 实景中两个楼共用浅色窗框和外翻的下亮子，灰墙开窄窗，落地玻璃则在折角成组出现。
 function flap(x,z,y,w,h,open){
  if(!open){
   for(let s of duo)B(x+s*(w-.038)/2,z,y,.039,.071,h,0x4d5960)
   B(x,z,y,w,.073,.04,0x48555a)
   B(x,z,y+h-.04,w,.073,.041,0x444d55)
   return
  }
  const out=.366,mid=z+out*.5,light=0xc8cdc7
  B(x,mid,y+h*.499-.021,hypot(out,h),w,.052,0x7897a2,overheadSteel,atan2(h,out),H)
  for(let a of duo)overheadBar(x+a*w*.5,z,y+h,x+a*w*.5,z+out,y,.042,light)
  B(x,z+out,y-.023,w+.038,.06,.062,light)
  B(x,z+.017,y+h-.018,w,.072,.055,0x495354)
 }
 function bayRow(x,y,n,step,k,open=[]){
  lineOf(n,n*step,(u,du,i)=>{
   const v=((i*5+k*3+4)%17)/17,w=min(.997,step*.595),t=x+u
   B(t,.036,y,w+.122,.14,2.174,0x464646)
   B(t,.095,y+.03,w,.108,2.087,open.includes(i)?0x79969b:v>.7?0x708892:v<.11?0x3a4b54:glass,28,v)
   B(t,.136,y-.052,w+.16,.277,.083,0xa7a9a3,6)
   if(open.includes(i))flap(t,.188,y+.092,w-.026,.489,true)
  })
 }
 // 两处楼梯间里的横撑在休息平台处错开。外框的高度由实际各自的层数决定。
 function stairLight(x,z,y,w,h,n,phase=0){
  at(x,z,0,()=>{
   const metal=0x899698
   B(0,-.038,y,w,.164,h,0x394a54,curtain,.168)
   for(let a of duo)B(a*(w-.038)/2,.054,y,.069,.141,h,metal)
   let d=h/n
   for(let i=0;i<n;i++){
    const u=y+d*i,s=(i+phase)%2?1:-1
    B(0,.059,u,w,.146,.082,metal)
    B(0,.052,u+d*.635,w,.119,.067,metal)
    B(-s*w*.296,.052,u,.057,.104,d*.657,metal)
    B(s*w*.138,.052,u,.066,.105,d,metal)
    B(s*w*.35,.052,u+d*.641,.071,.097,d*.36,metal)
    B(-s*w*.185,.063,u+d*.303,w*.623,.108,.068,metal)
    B(s*w*.311,.074,u+d*.662,w*.275,.077,d*.315,0x535b60)
   }
   B(0,.071,y+h-.074,w,.131,.091,metal)
  })
 }
 // 玻璃窗整层分四道。第三道局部可以外推，物理楼四层还能看到浅色褶帘。
 function frameGrid(x,z,y,w,h,n,panels,folds=false,shade=.22){
  at(x,z,0,()=>{
   let post=0x879393,step=w/n
   B(0,-.063,y,w,.129,h,folds?0x53676c:0x6e8994,curtain,shade)
   if(folds)for(let i=0;i<n;i++){
    let u=(i+.5)*step-w/2
    if([1,3,7].includes(i))u+=step*.17
    let r=[1,3,7].includes(i)?.522:.81
    B(u,.01,y+.097,step*r,.034,h*.88,i===4?0x728789:n===4?0x7e8e85:0x9faead)
    for(let j of [-1,0,1])B(u+j*step*r*.287,.024,y+.109,step*.069,.037,h*.866,0x85999a)
   }
   for(let i=0;i<=n;i++)B(i*step-w/2,.073,y,.054,.103,h,post)
   for(let k=0;k<=4;k++)B(0,.072,y+h*k/4-.031,w+.033,.107,.057,post)
   for(let i=0;i<n;i++){
    let u=(i+.5)*step-w/2
    if(!panels[i])continue
    flap(u+step*.11,.158,y+h*.257,step*.638,h*.233,panels[i]===2)
   }
  })
 }
 // Roof clutter follows the large outer runs only. The two open areas below
 // are real light wells, not dark rectangles laid onto a solid roof.
 function mass(x,z,w,d,f=4,c=brickwork,gear=0){
  let h=F*f
  cover(x,z,w,d)
  B(x,z,.003,w,d,h-.003,c,c===redWall?68:33)
  B(x,z,0,w+.036,d+.036,.573,0x918d82,stone)
  B(x,z,h-.042,w+.05,d+.05,.261,0xaaa293,5)
  B(x,z,h+.211,w-.39,d-.39,.097,0x787271,5)
  if(gear){
   let dir=gear>0?1:-1
   at(x+w*.196*dir,z,0,()=>{
    B(0,0,h+.276,6.7,4.65,1.367,0xbcb8ab,stone)
    B(0,0,h+1.62,7,4.89,.217,trim,6)
    B(0,2.368,h+.553,5.4,.265,.743,0x52595b,29)
    for(let i=-2;i<=2;i++){
     B(i*1.336-9.22*dir,d*.246,h+.278,.97,.941,.993,0xe0dbce,condenser)
     B(i*1.336-9.22*dir,d*.246,h+1.269,.794,.767,.063,0x707878,18)
    }
    B(-9.17*dir,d*.146,h+.312,9.98,.36,.284,0xbab5ab)
   })
  }
 }
 function wallRun(len,c,seed,full=true){
  let n=max(2,round(len/7.02)),step=len/n
  for(let k=0;k<4;k++){
   const y=k*F
   // 北墙首层紧挨横向通道，窗下墙和百叶都退到挑檐里侧。
   const inside=physics&&k===0&&c===brickwork
   if(k===0){
    B(0,.142,.16,len,.386,F-.18,trim,stone)
    B(0,.338,1.05,len-1.53,.223,2.12,dark,curtain,.173)
    lineOf(n,len,x=>B(x,inside?.321:.417,.8,step*.464,.334,2.46,slab))
   }else{
    B(0,.035,y+.28,len,.153,F-.34,c,c===redWall?68:33)
    if(full){
     const num=round((len-1.98)/1.953)
     lineOf(num,len-1.98,(x,sp,i)=>{
      B(x,.14,y+.833,min(1.127,sp*.62),.159,2.244,glass,28,((k*3+seed+i*7)%13)/13)
      if(i%5===k)B(x,.33,y+.807,1.17,.456,.118,0x9da7a6,6)
     })
    }else B(0,.146,y+.81,len-1.1,.18,2.24,glass,sash,(k+seed)%4*.198)
   }
   ribbon(0,y+F-.19,len+.11,.676)
   for(let i=0;i<=n;i++){
    let x=i===0?.226-len/2:i===n?len/2-.226:(i-n/2)*step
    if(full&&i!==0&&i!==n&&(i+k+seed)%3===0)screen(x,y+.191,F-.362,1.012,inside?.222:0)
    else B(x,inside?.21:.355,y+.199,.502,.61,F-.345,trim,stone)
   }
  }
  B(0,.145,F*4+.24,len+.114,.457,.274,trim,6)
  if(c===redWall)for(let j=1;j<=3;j++)B(0,.144,j*F+.323,len,.116,.319,0xaa644c,fired)
 }
 function court(x,z,w,d){
  const [px,pz]=dot(x,z)
  rect(px,pz,w,d,'#bcb39d',0,.16)
  rect(px,pz,w-3.31,d-2.77,'#819e5e',0,1.2)
  reserve(px,pz,w+.16,d+.16)
  at(x,z,0,()=>edges(w,d,(l,i)=>at(0,0,PI,()=>{
   for(let k=0;k<4;k++){
    B(0,.112,k*F+1.02,l-.24,.27,2.28,glass,sash,(i+k*5)%9*.12)
    B(0,.194,k*F+F-.277,l+.02,.434,.329,trim,6)
   }
   let n=round(l/4.73)
   for(let j=1;j<n;j++)B((j/n-.5)*l,.183,0,.426,.433,4*F,slab,stone)
   B(0,-.118,F*4+.163,l,.294,.463,slab,6)
  })))
 }
 function plaque(x,word,w=3.92){
  const y=F*3
  B(x,.428,y+.04,w,1.045,F+.36,slab,stone)
  lettering(x,.993,y+F*.57,word,F-.08,.728,0xd4a960,true,false,true)
 }
 function physicsFront(){
  // 物理楼东立面，南端左上是金字，北端有两组层宽不同的幕墙。
  const d=22.5,sy=F*3+.236,top=4*F+.279
  // 首层的错格竖窗、实墙和楼梯间。入口在两段楼梯间之间后退。
  for(let [x,w] of [[-12.321,20.39],[13.938,17.117]]){
   B(x,.08,.031,w,.347,F-.058,slab,stone)
   B(x,.213,0,w,.171,.217,0x999385,stone)
  }
  B(5.193,-.853,.011,1.636,1.706,3*F+.185,brickwork,33)
  B(-1.756,.064,.026,1.882,.487,F-.058,slab,stone)
  B(-2.037,.332,F-.762,1.632,.142,.488,dark,curtain,.21)
  stairLight(-15.84,.377,.19,1.576,2*F-.443,2,1)
  stairLight(5.272,.364,.137,1.872,F-.306,1)
  // 近年合照里这两格内侧有灰色遮片，外面仍是浅色的横直框。
  B(5.053,.431,2.365,1.117,.032,.991,0x91928b,29)
  B(5.461,.434,1.237,1.183,.035,.934,0x9a9d99,29)
  for(let u of [-13.122,-11.996,-8.19,-6.94,6.978,8.241,10.672,11.855,14.151,15.411,16.69,17.948,19.218]){
   B(u,.282,.744,.653,.119,2.376,0x45575a,28,Math.abs(u*7)%1)
   if(u>17)for(let i of [-1,0,1])B(u+i*.144,.371,.752,.024,.037,2.316,0x353e42)
  }
  for(let u of [-14.284,-9.747,9.447,13.038,20.596])screen(u,.186,F-.364,.801)
  // 梁和挑墙有断开，三、四层每段窗数并不相同。
  for(let [a,b,k]of [[-22.5,-16.65,1],[-14.92,-3.2,1],[4.306,22.5,1],[-22.5,-3.2,2],[-1.145,22.5,2],[-22.5,-3.182,3],[-1.19,6.03,3],[6,12.939,3],[-22.5,-3.206,4],[6,22.5,4]])ribbon((a+b)/2,k*F-.194,b-a+.031)
  for(let [a,b,k0,k1]of [[-22.51,-21.332,1,2],[-17.17,-16.85,2,4],[-13.902,-12.428,2,3],[-3.432,-3.023,1,4],[-1.366,-1.052,1,3],[6.011,6.295,3,4],[8.663,8.927,3,4],[12.824,13.088,2,3],[20.944,22.523,2,4],[21.567,22.512,1,2]]){
   B((a+b)/2,.376,k0*F+.052,b-a,.908,(k1-k0)*F-.095,trim,stone)
  }
  for(let k=1;k<4;k++)for(let x of (k===1?[-17.153,-5.80,4.792,16.591]:k===2?[-17.849,-10.237,-.419,10.347]:[-17.739,-5.762]))screen(x,k*F+.237,F-.401,.752)
  for(let [x,k,n,s,open]of [
   [-10.408,1,8,1.044,[0,1,2,3,5,6,7]],[10.625,1,9,1.21,[0,2]],[19.247,1,3,1.204,[]],
   [-14.476,2,2,1.062,[0,1]],[-11.673,2,2,1.024,[1]],[-7.687,2,3,1.068,[0,1,2]],[1.993,2,3,1.158,[]],[7.251,2,4,1.218,[3]],[11.826,2,1,1.247,[]],
   [-10.687,3,9,1.046,[0,1,3,4,5]],[7.46,3,2,1.166,[]]
  ])bayRow(x,k*F+.842,n,s,k,open)
  plaque(-20.36,'物理科技楼',4.331)
  // 左边玻璃梯间向前突出，窗下实心，不是一整条蓝玻璃柱。
  B(-2.111,.575,F-.187,2.326,1.203,.39,trim,6)
  stairLight(-2.111,.944,F+.106,2.096,3*F+.129,3)
  for(let a of duo)B(-2.111+a*1.091,.472,F+.146,.133,1.174,3*F+.146,0x677477,6)
  B(-2.111,.487,top-.016,2.366,1.195,.098,frame,6)
  frameGrid(14.981,.194,sy,12.112,F-.407,9,[1,0,1,1,1,0,1,1,1],true)
  B(17.039,.22,F*3-.31,8.134,.228,.54,0x809198)
  frameGrid(17.021,.199,F*2+.243,7.985,F-.562,6,[1,1,0,1,1,2])
  // 内退一层的露台。空栏杆后面是实景中漏出两个黑风口的小设备。
  for(let x of [-.824,.928,2.674,4.361,5.994])B(x,.109,sy,.051,.057,.996,frame)
  for(let i=0;i<18;i++)B(-.764+i*.393,.109,sy,.029,.032,.982,0x7a8482)
  B(2.49,.109,sy+.973,7.12,.073,.059,frame,6)
  for(let x of [2.366,3.413]){
   B(x,-1.633,sy,.813,1.166,.423,0x51535a)
   B(x,-1.633,sy+.377,.862,1.181,.089,0x342f2d,6)
  }
  // 门厅的框架在前，入口上层整面玻璃在后。二层窗下面能看见三层挑出的板底。
  at(1.629,0,0,()=>{
   B(0,-.964,2*F+.091,5.531,1.93,F-.32,brickwork,33)
   B(0,-.607,2*F-.229,5.568,2.807,.451,trim,6)
   B(0,-.581,3*F-.171,5.62,2.812,.423,trim,6)
   for(let a of duo){
    B(a*2.772,-.394,.012,.214,2.422,2*F-.172,trim,stone)
    B(a*2.66,-.35,1.59,.718,.134,2.036,0x5a6263,29,H)
    B(a*2.749,.881,F+.172,.136,.184,.173,0xefeae1,bulb)
   }
   frameGrid(0,-1.455,F+.21,5.332,F-.474,4,[0,1,1,1],true,.32)
   B(0,-1.361,F-.223,5.446,.357,.463,slab,6)
   B(0,-1.581,.097,5.398,.257,F-.336,dark,curtain,.317)
   at(0,-1.353,0,()=>gateGlass(3.23,3.114,.17,0x2f4045,0x6d7877),.125)
   for(let a of duo){
    B(a*2.107,-1.411,.263,.815,.16,2.213,0x4b6066,curtain,.429)
    B(a*2.67,-1.392,.176,.126,.156,F-.368,frame)
   }
   // 物理学院 2026 年返校合影：门楣上金色院名、浅色圆徽、内退的四扇横亮和左侧坡道栏。
   B(0,-1.357,F-.226,5.425,.383,.62,slab,6)
   lettering(.257,-1.116,F+.072,'苏州大学物理科学与技术学院',4.036,.349,0xae7e36,false,false,true)
   for(let i=0;i<12;i++){
    let a=i*TAU/12
    B(-2.061+cos(a)*.157,-1.128,F+.049+sin(a)*.157,.09,.04,.036,0xece9e2,overheadSteel,a+H)
   }
   for(let i=0;i<3;i++)B(-2.061+(i-1)*.065,-1.12,F-.03+i*.016,.037,.03,.158,0x8a958c)
   B(0,-1.238,F-.689,5.092,.123,.437,0x446159,curtain,.23)
   for(let u of [-2.543,-1.272,0,1.272,2.543])B(u,-1.116,F-.707,.055,.061,.468,0x505d59)
   B(0,-1.116,F-.746,5.179,.104,.065,0x46514e)
   B(2.592,-.117,2.755,.149,.217,.348,0xc9c6be)
   B(2.492,.044,2.763,.209,.352,.115,0xe5e1d5,6)
   B(2.492,.219,2.775,.106,.068,.077,0x515b5a)
   B(0,.135,.002,5.412,3.335,.139,0xbdb6a9,stone)
   at(0,1.754,0,()=>steps(5.401,.885,.14,2))
   // 旧全景左侧有一道灰色矮护栏贴着门前坡道。
   B(-2.73,1.974,.052,.132,4.927,.137,0x818884,stone)
   for(let i=0;i<21;i++)B(-2.73,-.331+i*.229,.159,.061,.09,.605,0x8e9b9c)
   B(-2.71,1.974,.741,.187,5.056,.065,0x637375,6)
   for(let i=0;i<5;i++)B(-2.734,.144+i,0,.092,.081,.78,0x7c8788)
  })
 }
 if(physics){
  // The west well is narrower than the east one. Both open to the sky.
  for(let a of duo)mass(0,a*15.925,76,13.15,4,brickwork,a)
  for(let [x,w] of [[-30.86,14.28],[-3.695,10.81]])mass(x,0,w,18.7)
  mass(33.81,-7.675,8.38,3.35)
  mass(32.96,-2.46,6.68,7.08,3)
  mass(33.81,5.215,8.38,8.27)
  court(-17.41,0,12.62,18.7);court(15.665,0,27.91,18.7)
  for(let a of duo)at(0,a*22.5,a>0?0:PI,()=>wallRun(76,a===1?redWall:brickwork,3))
  at(-38,0,-H,()=>wallRun(45,redWall,4,false))
  at(38,0,H,()=>physicsFront())
  for(let a of duo)at(29.62,a<0?-6:1.08,a===1?PI:0,()=>{
   B(-4.19*a,0,3*F+.046,8.38,.145,3.931,0xbeb9af,stone)
   B(-4.19*a,.12,3*F+.661,6.79,.283,2.354,glass,curtain,.07)
  })
 }else{
  // Electronics: the north-east corner steps back. A glazed corner wraps
  // the south-east labs in front of the red brick elevation.
  mass(0,11.65,80,14.7,4,brickwork,1)
  mass(-15.14,-12.65,49.72,12.7,4,redWall,-1)
  mass(24.86,-8.7,30.28,4.8)
  for(let [x,w] of [[-35.425,9.15],[.416,10.553],[34.703,10.594]])mass(x,-1,w,10.6)
  court(-17.855,-1,25.99,10.6);court(17.549,-1,23.714,10.6)
  at(0,19,0,()=>{
   // 全景同时看得到物理楼和本楼的转角。按透视复核，南面东段四组近等宽，每组开四扇或三扇。
   at(-11.914,0,0,()=>wallRun(56.172,brickwork,0))
   B(28.051,.048,0,23.893,.341,F-.083,0x444f54,curtain,.31)
   for(let k=1;k<4;k++){
    let y=k*F
    ribbon(28.064,y-.197,23.901,.789)
    for(let x of [16.287,22.073,33.743])screen(x,y+.249,F-.427,.883)
    bayRow(19.182,y+.756,4,1.164,k,k===1?[1]:k===2?[0,1,3]:[0,1,2,3])
    if(k===3){
     bayRow(24.696,y+.751,3,1.186,k,[0,2])
     B(27.239,.124,y+.388,.897,.358,2.565,0x434140)
     for(let i of [0,1])B(27.245,.434,y+.587+i*.812,.69,.417,.611,0xd6d1c7,condenser)
     B(27.903,.356,y+.253,.339,.773,F-.426,trim,stone)
     bayRow(31.013,y+.756,4,1.139,k,[0,2,3])
     bayRow(36.883,y+.758,4,1.293,k,[0])
     B(39.834,.367,y+.243,.362,.792,F-.424,trim,stone)
    }else{
     screen(28.01,y+.232,F-.41,.907)
     if(k===2)bayRow(25.041,y+.759,4,1.178,k,[0,1,3])
     else{
      stairLight(23.733,.24,y+.235,1.949,F-.436,1)
      bayRow(26.183,y+.757,2,1.189,k,[0,1])
     }
     bayRow(30.883,y+.763,4,1.126,k,k===1?[0,2]:[0,1,3])
     bayRow(35.587,y+.753,2,1.125,k,k===1?[0]:[])
     B(36.873,.39,y+.221,.277,.724,F-.408,trim,stone)
     frameGrid(38.452,.337,y+.228,3.124,F-.383,2,k===1?[2,0]:[1,0])
    }
   }
   ribbon(28.059,4*F-.201,23.936,.868)
   B(28.062,.218,4*F+.222,23.936,.584,.298,trim,6)
   // 大门以东，檐下玻璃不被砖柱截断。台阶、玻璃门和转角共用一道雨篷。
   at(22.17,.527,0,()=>{
    B(0,.068,.19,17.2,.244,F-.312,0x354950,curtain,.35)
    at(0,.215,0,()=>gateGlass(7.434,3.07,.258,0x33464b),.276)
    B(0,1.328,3.483,20.38,3.229,.295,edge,6)
    B(0,1.421,3.756,20.49,3.257,.183,slab,6)
    for(let a of duo)B(a<0?-8.84:9.034,2.415,.04,.383,.398,3.49,trim,stone)
    at(0,.493,0,()=>steps(9.71,2.62,.278,3))
    for(let a of duo){
     for(let i of [0,1,2])B(a*(4.25+i*1.753),.239,.146,.068,.133,3.223,0x737f7e)
     for(let i of [0,1,2])B(a*(4.25+i*1.753),1.476,3.271,1.043,.25,.142,0xcfd4c1,6)
    }
   })
   frameGrid(35.276,.408,.373,9.425,2.997,6,[0,0,0,0,0,0],false,.558)
   B(36.126,1.108,3.387,11.592,2.319,.211,edge,6)
   B(36.139,1.216,3.575,11.38,2.297,.113,0x8a9396,6)
   for(let x of [33.003,36.871,39.708])overheadBar(x,.589,2.357,x,2.216,3.414,.078,0x9da6a2)
  })
  at(40,4.3,H,()=>{
   // 东面向北依次为窄题名、橙红窗间墙、玻璃塔、红砖实验室。南墙的落地窗转入此面。
   B(-.009,.081,.076,29.38,.247,F-.141,slab,stone)
   B(3.625,.157,.119,21.95,.185,F-.175,slab,stone)
   frameGrid(-10.419,.404,.372,8.465,2.988,5,[0,0,0,0,0],false,.51)
   B(-10.11,.951,3.389,9.491,1.926,.21,edge,6)
   B(-10.113,.915,3.578,9.586,1.915,.118,0x8a9396,6)
   for(let x of [-13.728,-10.793,-7.433])overheadBar(x,.542,2.361,x,1.814,3.392,.081,0x9da6a2)
   for(let x of [-1.366,.305,2.455,4.063,8.692,10.286,12.301,13.811])B(x,.255,.872,.805,.145,2.165,0x58676a,28,(Math.abs(x)*4)%1)
   screen(5.981,.322,F-.545,1.11)
   for(let k=1;k<=3;k++){
    let y=k*F
    ribbon(-10.365,y-.202,8.661,.814)
    ribbon(5.327,y-.201,18.774,.826)
    B(5.402,.045,y+.205,18.612,.162,F-.385,redWall,68)
    B(14.416,.354,y+.218,.649,.776,F-.388,trim,stone)
    for(let x of [2.71,9.829])screen(x,y+.231,F-.414,.912)
    if(k<3)frameGrid(-10.418,.345,y+.243,8.504,F-.429,5,k===1?[0,2,2,0,2]:[0,0,0,0,2])
    else{
     B(-9.13,.045,y+.214,6.119,.146,F-.407,redWall,68)
     screen(-12.31,y+.215,F-.388,.917)
     bayRow(-9.224,y+.762,3,1.615,k,[2])
    }
    bayRow(-.771,y+.764,k===2?2:3,1.692,k,k===1?[0,2]:[1])
    bayRow(6.277,y+.759,4,1.401,k,k===1?[1,3]:[0])
    bayRow(12.178,y+.757,2,1.513,k,k===1?[0]:[])
   }
   ribbon(-.011,4*F-.196,29.43,.84)
   B(-.005,.181,4*F+.23,29.426,.504,.289,trim,6)
   plaque(-13.851,'电子信息楼',1.744)
   stairLight(-5.102,.423,.215,2.206,4*F-.067,4,1)
   for(let x of [-6.366,-3.831])B(x,.496,.129,.291,.91,4*F+.139,trim,stone)
  })
  // 东南角的幕墙连成一个转角，玻璃前缘包过墙身，仅留一道竖框。
  for(let k=0;k<3;k++){
   B(40.091,19.084,k*F+.132,.563,.582,F-.262,0x6f8790,curtain,.287)
   B(40.383,19.377,k*F+.148,.085,.091,F-.284,0x859698)
   if(k)for(let j of [1,2,3])B(40.165,19.161,k*F+.226+j*(F-.407)*.25,.541,.536,.056,0x889798)
   B(40.29,19.261,(k+1)*F-.184,.972,.962,.451,trim,6)
  }
  B(40.283,19.309,3*F+.083,.905,.936,F+.221,slab,stone)
  at(-40,0,-H,()=>wallRun(38,brickwork,6,false))
  at(-15.14,-19,PI,()=>wallRun(49.72,redWall,3,false))
  at(24.86,-11.1,PI,()=>wallRun(30.28,redWall,1))
  at(9.72,-15.05,H,()=>wallRun(7.9,brickwork,2,false))
 }
}
// 不在两栋楼中间的路上设车位。旧全景露天停车，南北两个树池夹着砖铺的主入口。
function westScienceYard(){
 // 从东望去，浅色梁从电子楼南门挑檐向南接到物理楼北面。沿梁有横撑，透空处可见后排窗。
 // 柱位收在两端。用两栋楼的相对位置求跨距，地面留出横穿楼间的路。
 const el=by.electron,ph=by.eng,ea=el.a||0,pa=ph.a||0
 at(el.x,el.z,ea,()=>{
  const left=27.6,right=31.204,mid=(left+right)*.5,span=right-left
  const north=21.942,plaster=0xdbd6cb,edge=0xb4aea2
  const offset=(ph.z-el.z)*cos(pa)+(ph.x-el.x)*sin(pa)-22.5
  const wallAt=x=>(offset-x*sin(pa-ea))/cos(pa-ea)
  const end=wallAt(mid)-.315,run=end-north
  B(left,north,.01,.374,.391,3.496,plaster,stone)
  for(let x of [left,mid,right]){
   const slim=x===mid,d=wallAt(x)-north-.122
   B(x,north+d*.5,slim?3.632:3.465,slim?.129:.347,d,slim?.237:.453,slim?0xbfb9ae:plaster,cornice)
   if(slim)continue
   B(x,north+d*.5,3.427,.286,d,.063,edge)
   B(x,wallAt(x)-.315,.012,.361,.381,3.483,plaster,stone)
   for(let z of [north,wallAt(x)-.315]){
    B(x,z,.014,.422,.435,.172,0x96958d,stone)
    B(x,z,3.36,.396,.422,.125,0xcac5bb,cornice)
   }
  }
  let n=max(3,round(run/2.474))
  for(let i=1;i<=n;i++){
   const z=north+i*run/n
   B(mid,z,3.518,span-.294,.213,.312,0xd0ccc2,cornice)
   B(mid,z,3.493,span-.375,.155,.042,edge)
  }
  for(let x of [left,right])soft(x,north+run*.5,.332,run,0,.36)
 })
 // 全景里南侧多露出车尾，北侧多露出车头。车身主色按照片取银灰、白、深灰。
 function parkedSaloon(x,z,a,body,wagon=false){
  at(x,z,a,()=>{
   const side=tint(body,.919),cap=tint(body,1.071),glass=0x344952,chrome=0xb5b8b7,Tyre=0x282927
   const back=wagon?-1.712:-1.073,front=.576,span=front-back,h=wagon?.586:.479
   cover(0,0,1.898,4.32)
   soft(.056,-.118,2.273,5.006,0,1.17)
   B(0,0,.155,1.759,4.036,.388,0x393a37)
   B(0,0,.268,1.845,4.243,.454,side)
   B(0,-.016,.659,1.809,4.234,.169,body)
   B(0,-.167,.816,1.777,3.777,.103,body)
   B(0,1.557,.817,1.123,1.734,.076,body,overheadSteel,.124,H)
   B(0,(front+back)/2,.879,1.674,span,h,glass,58,.314)
   B(0,(front+back)/2,.878+h,1.696,span+.089,.075,body,6)
   B(0,(front+back)/2,.945+h,1.578,span-.084,.046,cap,6)
   // 折线形前挡、C 柱与尾箱。
   for(let s of duo){
    let dz=s>0?front:back,b=s>0?.616:wagon?.201:.594
    let ang=s*atan2(h+.011,b)
    B(0,dz+s*b*.473,.854+h*.5,hypot(h+.058,b),1.617,.107,glass,overheadSteel,ang,H)
    for(let i=0;i<3;i++){
     let v=b*(.738-.25*i)
     B(0,dz+s*v*.47,.882+i*h/4,v,1.623,h/4+.003,glass,overheadSteel,0,H)
    }
    for(let j of duo)B(j*.824,dz+s*b*.5,.851+h*.5,hypot(h+.044,b),.091,.076,s>0?body:side,overheadSteel,ang,H)
    B(s*.834,-.273,.877,.071,.106,h,0x303638)
    B(s*.828,back+.044,.866,.077,.127,h,body)
    B(s*.874,-.161,.884,.054,2.762,.049,chrome)
    B(s*.894,.706,.99,.185,.159,.069,0x363637)
    B(s*.961,.719,1.021,.157,.219,.11,body)
    for(let u of [-.824,.282])B(s*.913,u,.799,.056,.167,.043,chrome)
    B(s*.65,2.119,.595,.417,.106,.178,0xebe3d3)
    B(s*.66,-2.122,.633,.451,.082,.194,0xb23224)
    B(s*.658,-2.134,.674,.39,.082,.054,0xe6bb89)
    B(0,s*2.112,.322,1.818,.153,.129,side)
    B(0,s*2.173,.444,.457,.078,.16,0x415c71)
    for(let u of [-1.366,1.334]){
     B(s*.879,u,.026,.196,.296,.555,Tyre)
     B(s*.879,u,.137,.197,.538,.333,Tyre)
     for(let a of [-.785,.785])B(s*.879,u,.173,.192,.564,.255,Tyre,overheadSteel,a,H)
     B(s*.981,u,.114,.042,.391,.381,chrome)
     B(s*.998,u,.154,.035,.315,.289,0x787b77)
     for(let v of [0,H])B(s*1.018,u,.286,.286,.02,.052,0xbab8ad,overheadSteel,v,H)
    }
   }
   B(0,2.124,.597,.726,.097,.194,0x484d4f)
   B(0,2.169,.757,.797,.043,.053,chrome)
   if(wagon){
    B(0,-1.917,.923,1.683,.329,.067,body)
    B(0,-1.732,.897+h,1.63,.302,.065,cap)
   }else B(0,-1.91,.882,1.706,.391,.074,cap)
  })
 }
 // 石带横切入口的砖铺地，成片铺设，边界不叠面。
 const centre=-283.847,left=-164.264
 for(let j=0;j<9;j++){
  const x=left+3.467*j
  B(x+.199,centre,.001,.398,10.663,.048,0xbebdb5,stone,-.612)
  if(j<8)B(x+1.933,centre,.001,3.069,10.663,.048,0xb1a59c,stone,-2.764)
  else B(x+1.064,centre,.001,1.331,10.663,.048,0xb8aea1,stone,-2.764)
 }
 for(let [x,z,a,c,w] of [
  [-156.621,-291.728,-.04,0xd7d6ce],[-152.988,-291.644,.007,0x9c9c95],[-149.058,-291.712,PI-.051,0x42474a,1],
  [-145.419,-291.721,.038,0x586064],[-141.941,-291.688,PI-.017,0xd6d4cd],[-138.643,-291.784,.031,0xb5b8b8],
  [-156.681,-275.941,-.022,0x979899],[-152.985,-275.958,-.019,0xf1eeea],[-149.404,-275.99,.022,0x626063,1],
  [-145.967,-275.951,.058,0xe0e5dc],[-142.623,-276.084,-.014,0x92979b],[-138.705,-276.072,.038,0xc7c9c9],
  [-152.092,-248.587,H+.031,0xb8bdc1],[-160.849,-248.428,H-.124,0xe0ded4]
 ])parkedSaloon(x,z,a,c,w)
 // 一道窄坡道从单车中间穿过去。离东墙留出从挂金字的南角穿到北角的路。
 for(let a of duo){
  const base=-283.84+a*5.161
  let dark=pick([0x717a7a,0x4b5c6b,0x78878a])
  for(let i=0;i<3;i++){
   let z=base+a*i*2.103
   parkedCycle(-161.291+i*.223,z,(a<0?.096:-.144)+i*.073,(i&1)?0x777d79:dark,a<0&&i!==1)
   if(ran()<.19)continue
   parkedCycle(-160.731-i*.122,z+a*1.064,PI-.147,pick([0x355767,0xb04439,0xc0b7a4,0x3a4742]),i===2&&a<0)
  }
 }
 for(let a of duo)for(let n=0;n<4;n++){
  parkedCycle(-160.038,n*1.131*a+a*11.501-283.83,PI-.234*(n-1),[0x53727b,0x8e554b,0x25434b,0x415653][n],n%2)
 }
 // 车位尽头绿岛比路面高一级。雪松成层，白脚行道树在它东边。
 for(let a of duo){
  let z=-283.84+a*10.367
  rect(-140.822,z+a*4.876,13.56,9.74,'#8a9f5f',0,.536)
  B(-140.8,z,.012,13.643,.214,.156,0xa7a59d,stone)
  B(-147.503,z+4.826*a,.008,.203,9.754,.15,0xaaa89e,stone)
  soft(-141.295,z+2.104*a,11.247,5.271,0,.731)
 }
 cedarApproach(-145.084,-301.183,16.655,.226)
 at(-136.643,-300.328,-.621,()=>lawCamphor(12.531,1))
 at(-137.414,-267.718,.205,()=>lawCamphor(13.168,0))
 for(let [x,z]of [[-145.084,-301.183],[-136.643,-300.328],[-137.414,-267.718]]){
  treeCount++;busy.push([x,z,2.519]);soft(x,z,4.778,5.812,0,1.294)
 }
}

// Hongyuan. The three-storey wings frame a lower, two-storey tiled range.
// The north entrance is visible from the cedar walk in Baidu Panorama
// (May 2017). The green fanlights, pipes and condensers on the long wall
// follow the university's 鸿远秋色 (2019). The direction of that shot
// is uncertain, so the bicycle row is on the east side in this model.
// The west elevation faces Physics in Jiangsu campus panorama 17.
function hongYuanHall(){
 const grey=0x7c7975,trim=0xafa9a2,base=0x99928c,ledge=0x655d5b,cap=0xb5afa8
 const top=12.64,F=3.92
 function lintels(l){
  B(0,.036,0,l,.131,1.023,base,stone)
  B(0,.081,.931,l+.035,.202,.16,0xc2bfba,cornice)
  B(0,.057,.071,l+.019,.135,.168,0x837d76,stone)
  for(let k=1;k<=3;k++){
   let y=k*F-.51
   B(0,.021,y,l+.003,.128,k===3?1.087:.838,trim)
   B(0,.067,y-.052,l+.007,.066,.063,0x766f69)
  }
  B(0,.054,12.296,l+.07,.145,.286,ledge)
  B(0,.114,12.54,l+.23,.28,.203,cap,cornice)
 }
 function casement(x,y,w,h,seed){
  B(x,.019,y-.048,w+.135,.136,h+.106,0x454549)
  B(x,.084,y,w,.066,h,seed>.76?0x3d5960:seed>.226?0x254347:0x26393c,32,seed)
  if(y>2.6)B(x,.118,y-.143,w+.245,.342,.136,0x595758,fired)
  else B(x,.126,y-.091,w+.158,.278,.085,0xc2bfb8,cornice)
 }
// The green steel stiles stand out from the glass. Keep the architrave
 // and fixed overlights flush even at the four open side windows.
 function greenReveal(x,y,w,h){
  const side=0x166e67,day=0x217f79
  for(let s of duo){
   B(x+s*(w*.5-.017),.14,y,.053,.102,h,side)
   B(x+s*.203*w,.154,y+.015,.052,.076,h-.027,day)
   B(x+s*(w*.5+.051),.099,y-.024,.078,.125,h+.063,0x57504d)
  }
  B(x,.154,y+h*.729-.028,w+.013,.086,.061,day)
  B(x,.157,y+h-.054,w+.012,.088,.057,side)
  B(x,.152,y-.004,w+.026,.097,.058,day)
  B(x,.095,y+h+.008,w+.131,.128,.072,0x645c59)
 }
 function stack(x,w,i,framed=false){
  for(let k=0;k<3;k++){
   const y=1.116+k*F
   casement(x,y,w,2.253,((i*3+k*7+2)%17)/17)
   if(framed)greenReveal(x,y,w,2.253)
  }
 }
 // The side panes pivot on the outer jambs. Model the fanlights on the
 // static panel, so they stay in place as the casement projects outward.
 function tiltedSash(x,w,k,side,turn){
  const cw=w*.297,cy=1.161+k*F,h=1.568,hinge=x+side*(w*.5-.046)
  B(hinge-side*(cw*.5-.011),.142,cy,cw-.04,.026,h,0x15282d)
  at(hinge,.204,side*turn,()=>{
   const ox=-side*(cw-.036)*.5,paint=0x137570
   B(ox,0,cy,cw-.038,.037,h,turn>.95?0x6c8e8f:0x456a6e,58,turn)
   for(let s of duo)B(ox+s*(cw*.5-.029),.003,cy,.046,.073,h,paint)
   for(let p of [.019,.974])B(ox,0,cy+p*h-.026,cw,.073,.056,paint)
   for(let s of duo){
    B(ox*1.76,s*.047,cy+.774,.041,.042,.114,0xc3c2ae)
    B(ox*1.704,s*.067,cy+.868,.102,.036,.031,0x929689)
    B(ox*.118,s*.041,cy+.763+.626*s,.05,.052,.146,0x949491)
   }
  })
 }
 function pipe(x){
  B(x,.202,.28,.119,.145,12.096,0xe8e7e4)
  for(let j of [.39,4.17,8.13,12.19])B(x,.203,j,.151,.189,.071,0xb7b3ad)
  B(x,.307,.219,.157,.374,.159,0xd5d4ca)
 }
 function fanStack(x,y){
  for(let s of duo){
   let u=x+s*.412
   B(u,.525,y-.094,.067,.945,.096,0x3e7780)
   overheadBar(u,.185,y+.315,u,.839,y-.075,.054,0x3f7780)
  }
  for(let i=0;i<2;i++){
   B(x,.547,y+i*.713,1.051,.606,.714,0xe3e0dc,condenser)
   for(let s of duo)B(x+s*.531,.551,y+i*.713+.028,.021,.588,.664,0xe0e0dd,screenWall)
  }
  B(x,.541,y+1.43,1.086,.652,.066,0xf2f3ee,cornice)
  B(x+.408,.851,y+1.267,.163,.04,.108,0x2a81a6)
  B(x-.512,.58,y+.6,.049,.623,.069,0xbfc2be)
 }

 function portal(w,named){
  const pier=w/2+.26
  B(0,.17,.265,w+.3,.38,3.376,0x393735)
  B(0,.395,.32,w-.12,.119,3.057,0x293536,18)
  for(let a of duo){
   B(a*pier,.65,.175,.46,1.4,3.382,0x877e71,stone)
   B(a*pier,.66,.16,.53,1.45,.34,0x776e65)
   B(a*pier,.73,3.36,.6,1.552,.25,trim,6)
  }
  B(0,.775,3.55,w+1.61,1.68,.178,0x807769)
  B(0,.81,3.717,w+1.84,1.936,.19,0xb3a795,6)
  B(0,.78,0,w+.71,1.55,.272,base,stone)
  B(0,1.747,0,w+1.14,.431,.136,trim,6)
  if(named){
   // The enamel plate is attached to the right jamb of the west door.
   B(pier+.13,1.373,2.011,1.514,.097,.635,0x158d9c)
   lettering(pier+.13,1.449,2.336,'鸿远楼',1.409,.458,0xfffce1)
  }
 }
 function longSide(l,west){
  lintels(l)
  const zone=(l-4.264)/2
  for(let a of duo){
   lineOf(4,zone,(x,step,i)=>{
    let u=a*(2.132+zone*.5+x),w=step*.627
    stack(u,w,i+(a<0?3:7),true)
    if(west){
     if(a===-1&&i===0)tiltedSash(u,w,0,1,1.153)
     if(a===1&&i===1)tiltedSash(u,w,0,-1,1.381)
     if(a===1&&i===3)tiltedSash(u,w,2,1,.878)
    }else{
     if(a<0&&i===0){
      tiltedSash(u,w,1,-1,1.125)
      tiltedSash(u,w,2,-1,1.202)
     }
     if(a<0&&i===1){
      tiltedSash(u,w,1,1,1.018)
      tiltedSash(u,w,2,1,1.171)
     }
     if(a<0&&i===3)tiltedSash(u,w,0,1,.527)
     if(a>0&&i===2)tiltedSash(u,w,0,-1,.719)
    }
   })
   for(let u of [l/2-.31,zone*.5+2.132])if(!(west&&a<0&&u>l/2-.35))pipe(a*u)
  }
  const side=west?1:-1
  pipe(side*2.115)
  // Tall landing window offset from the regular rows of classrooms.
  B(side*.96,.113,3.353,1.968,.219,8.927,0xb2a7a0,stone)
  at(side*.96,.189,0,()=>{
   casement(0,3.657,1.476,2.132,.13)
   casement(0,7.629,1.476,2.146,.62)
   for(let i=0;i<5;i++)B((i-2)*.21,.064,6.068,.07,.107,1.188,0x897f79)
  })
  for(let k=1;k<3;k++)casement(-side*1.167,k*F+1.098,.976,2.181,.45)
  at(west?-.31:.811,0,0,()=>portal(west?2.254:1.972,west))
  if(west){
   B(-4.13,.452,7.957,1.01,.691,.735,0xd5d4c9,condenser)
   for(let j=0;j<2;j++){
    B(-2.274-j*.068,.219,1.27,.044,.067,5.611,0x44423c)
    overheadBar(-2.274-j*.068,.22,6.861,-1.267,.312,7.459+j*.12,.046,0x403d37)
   }
   B(-2.316,.241,.256,.116,.135,1.263,0xc2bca2)
   B(-2.309,.26,1.486,.243,.162,.42,0xcecab9)
   for(let s of duo)B(-1.179+s*.44,.392,7.691,.075,.675,.071,0x4f483d)
   B(-1.18,.706,7.698,.945,.081,.072,0x584e47)
   pipe(-l*.5+.157)
  }else{
   // The white plate, open fan brackets and two high-set vents are
   // visible together in the university's Hongyuan autumn photograph.
   const rack=-2.726
   fanStack(rack,.233)
   fanStack(rack,3.998)
   // A bent tube behind the metal shoes and a short run to the window.
   for(let y of [1.561,5.451]){
    overheadBar(rack+.337,.292,y,rack+.513,.177,y+.241,.056,0xb1b8b5)
    overheadBar(rack+.513,.177,y+.241,rack+.617,.188,y+.235,.057,0xd1d2c9)
   }
   const plaque=-l*.5+1.283
   B(plaque,.128,3.618,1.072,.098,.437,0xe5e5e3)
   lettering(plaque,.198,3.899,'鸿远楼',.874,.208,0x343943)
   B(plaque,.188,3.731,.669,.035,.028,0x4b4d50)
   for(let j=0;j<2;j++)overheadBar(-l*.5,.116,4.157+j*.062,-3.239,.135,3.806+j*.065,.025,0x525151)
  }
 }
 function gableEnd(l,side,north){
  lintels(l)
  const corner=side<0&&north
  lineOf(3,l-1.21,(x,step,i)=>{
   stack(x,step*.621,i+1+(north?2:0))
   if(north&&side>0){
    const panel=step*.62
    // The north-east end has three sets of pale lower windows with
    // top-hinged vent sashes. The turquoise casements open on floor two.
    B(x,.139,1.155,panel-.089,.035,1.581,0xadb6b3)
    for(let p of [-.186,.186])B(x+p*panel,.165,1.133,.068,.07,1.599,0x365459)
    B(x,.312,2.992,.716,panel+.023,.096,0x476468,overheadSteel,.958,H)
    for(let k of [-1,0,1])B(x+k*panel/3,.336,3.036,.596,panel/3-.072,.053,0xb4c1c0,overheadSteel,.958,H)
    if(i!==0)tiltedSash(x,panel,1,1,i===1?.883:1.251)
    if(i===2)tiltedSash(x,panel,1,-1,.828)
   }
   if(corner){
    tiltedSash(x,step*.621,0,-1,i===0?1.38:1.143)
    if(i<2)tiltedSash(x,step*.621,0,1,1.13)
    if(i===1)tiltedSash(x,step*.621,2,1,.917)
   }
  })
  if(north&&side>0){
   B(3.337,.492,4.167,1.077,.651,.724,0xe2dfdb,condenser)
   for(let v of [-.419,.419])overheadBar(3.337+v,.139,3.759,3.337+v,.653,4.157,.045,0x494341)
   overheadBar(2.838,.26,4.31,2.877,1.361,4.494,.071,0x646058)
   B(2.876,1.361,4.421,.321,.611,.121,0xc78b3d)
  }
  if(corner){
   for(let k of [1,2])B(-3.673,.447,k*F+.258,1.07,.67,.716,0xdbd7c9,condenser)
   B(l*.5-.028,.162,.312,.086,.151,11.956,0x564f47)
  }
 }

 // 从对面杉树林望过来，北门的门楣下有通长气窗。中间一条窄坡，
 // 两边各三级，浅色石门套直接收在砖墙上，门前没有挑檐和独立柱。
 function northDoor(){
  const frame=0xb2a694,jade=0x194b4b,jamb=0x31595b,inside=0x283436
  B(0,.141,.294,3.932,.313,3.267,inside)
  B(0,.322,.399,3.429,.113,3.024,jade)
  for(let i=-1.5;i<=1.5;i++){
   let x=i*.846
   B(x,.391,2.934,.761,.065,.362,0x233b42,pane,.469)
   B(x,.392,1.423,.752,.071,1.279,0x264447,pane,.671-i*.108)
   for(let j=0;j<2;j++)B(x,.452,1.781+.431*j,.762,.066,.057,jamb)
   B(x,.456,1.423,.043,.063,1.278,jamb)
   B(x,.388,.524,.708,.038,.696,0x153e40)
   B(x,.417,.567,.633,.045,.596,jade)
  }
  for(let u of [-1,0,1])B(u*.851,.445,.417,.081,.121,2.362,jade)
  for(let y of [.437,1.327,2.774,3.349])B(0,.411,y,3.457,.124,.103,jamb)
  for(let s of duo){
   B(1.834*s,.287,.361,.261,.491,3.143,0x4c4a44)
   B(2.331*s,.293,.017,.842,.765,3.475,frame,stone)
   B(2.264*s,.647,.12,1.017,.154,3.408,0xbcb29f)
   B(2.374*s,.682,.046,.837,.134,.374,0x988e84,stone)
   B(.14*s,.538,1.127,.066,.088,.483,0xc6b499)
   B(s*1.958,.588,.405,.105,.23,3.063,0xb1a598,cornice)
  }
  B(0,.329,3.415,5.546,.762,.53,frame,stone)
  B(0,.275,3.941,4.893,.612,.212,0xc0b7aa,cornice)
  B(0,.734,3.399,3.892,.198,.119,0x998e7e)
  // Gooseneck lamp above the entrance.
  B(.093,.191,4.138,.174,.222,.476,ledge)
  overheadBar(.093,.256,4.45,.093,1.25,4.732,.065,ledge)
  B(.093,1.296,4.658,.41,.452,.149,0x655a47)
  B(.093,1.308,4.56,.372,.399,.099,0xffcf82,bulb,.873)
  B(0,.689,0,5.567,1.351,.408,0x9d9994,stone)
  for(let s of duo)at(1.72*s,1.328,0,()=>steps(2.044,1.15,.393,3,0xb4aaa0))
  // Keep the discrete walking surface just below the pitched slab.
  for(let i=0;i<6;i++)B(0,1.491+i*.253,0,1.372,.257,.318-i*.059,0x9a928b,stone)
  B(0,2.162,.136,1.717,1.477,.086,0xa09c93,overheadSteel,.247,H)
 }
 function linkBlock(w,d){
  const h=8.477
  B(0,0,.014,w,d,h-.014,grey,33)
  for(let s of duo)at(0,s*d/2,s>0?0:PI,()=>{
   const north=s<0
   B(0,.043,.029,w+.021,.188,.967,base,stone)
   B(0,.093,.932,w+.013,.235,.149,0xbeb9b1,cornice)
   B(0,.062,.109,w+.029,.22,.197,0x817b76,stone)
   for(let t of duo){
    const outer=12.49
    for(let j=0;j<4;j++){
     let u=(outer-3.073*j)*t
     casement(u,5.09,1.968,2.156,j*.145+(t>0?.379:.128))
     if(j!==3)casement(u,1.126,1.964,2.154,(j*.177+.34*t+1)%1)
    }
    B(t*10.98,.189,.15,.12,.149,h-.31,0xede9de)
    for(let u of [1.12,4.26,7.534])B(t*10.98,.197,u,.166,.205,.061,0x989389)
   }
   casement(.04,5.002,1.755,2.342,.548)
   if(north)northDoor()
   else{
    B(0,.097,3.484,w-.127,.161,.524,trim)
    portal(2.845,false)
   }
   B(0,.131,h-.469,w,.297,.269,0x959087,stone)
   B(0,.206,h-.21,w+.017,.522,.223,0x524e4b)
  })
  // The tile roof stops at the taller brick wings. Its ridge is well below
  // their parapets. Both roof planes are visible from the north and above.
  const span=d*.5+.465,tiers=12,run=span/tiers,rise=.178
  for(let j=0;j<tiers;j++){
   const r=span-run*j,y=h+j*rise
   B(0,0,y,w-.032,2*r-.083,rise+.004,0x514844,roof)
   for(let s of duo)B(0,s*(r-.284),y,w+.062,run+.12,rise+.087,
    tint(s>0?0x796e64:0x614f49,.978+.038*(j%2)),pantile,1)
  }
  B(0,0,h+tiers*rise+.035,w+.023,.633,.21,0x4d4847,roof)
  B(0,0,h+tiers*rise+.241,w+.042,.374,.104,0x7b6c61,cornice)
 }

 function parapet(l){
  B(0,-.089,top-.027,l,.254,.463,0x96918b,33)
  B(0,-.104,top+.41,l+.054,.363,.128,0xbcb8b2,6)
 }
 function deck(w,d,west){
  const felt=west?0x4a4a51:0x49484c
  B(0,0,0,w,d,top,grey,33)
  B(0,0,top,w-.158,d-.125,.075,felt,roofFelt)
  for(let a of duo)at(0,a*d/2,a>0?0:PI,()=>parapet(w))
  for(let a of duo)at(a*w/2,0,a*H,()=>parapet(d-.34))
  // Patches of lighter waterproofing are most visible above the west door.
  for(let j=1;j<7;j++)B(0,(j/7-.5)*d,top+.072,w-.617,.068,.036,0x3b3b42,roof)
  if(west){
   for(let [x,z,l] of [[-3.61,-3.826,11.74],[-.944,-7.081,9.567],[3.486,4.66,6.872],[.354,7.884,7.712]]){
    B(x,z,top+.075,.189,l,.066,0x797a7e,roof)
   }
   B(.471,-1.281,top+.073,2.991,2.663,.348,0x726e6a,stone)
   B(.471,-1.281,top+.42,3.145,2.761,.108,0x36383f,roof)
   B(3.367,-10.473,top+.078,3.844,.497,.096,0x737477,roof)
  }else{
   B(-.457,-1.927,top+.073,1.714,7.318,.076,0x525157,roof)
   B(.112,6.034,top+.073,8.172,.228,.087,0x6c6d6e,roof)
  }
 }

 // The west wing extends farther to the south. The north court terminates at
 // z=-7.40, the south court at z=+4.95. Clear the inside wall at the joint.
 for(let [s,L,R,N,S] of [[-1,-25.716,-14.109,-12.135,15.04],[1,14.596,25.696,-15.04,13.717]]){
  let w=R-L,d=S-N
  cover((R+L)/2,(N+S)/2,w,d)
  at((R+L)/2,(N+S)/2,0,()=>{
   deck(w,d,s<0)
   at(s*w*.5,0,s*H,()=>longSide(d,s<0))
   for(let a of duo)at(0,a*d*.5,a>0?0:PI,()=>gableEnd(w,s,a<0))
  })
  for(let [a,b] of [[N,-7.4],[4.95,S]]){
   let len=b-a
   at(s<0?R:L,(a+b)*.5,-s*H,()=>{
    lintels(len)
    lineOf(round(len/3.42),len-.68,(x,step,i)=>stack(x,min(2.19,step*.7),i+4))
   })
  }
 }
 const w=28.705
 cover(.2435,-1.225,w,12.35)
 at(.2435,-1.225,0,()=>linkBlock(w,12.35))
}

// 致远楼南门。蓝窗分成中间宽、两侧窄的三组，每层之间都隔着墙裙。
// 西侧出入口挨着落水管，平顶薄板伸向小路。东面五列窗以航拍为准。
function zhiYuanHall(){
 const w=48.64,d=19.68,h=19.16,F=3.642,pier=0x858687,fill=0xded9c9,plinth=0xbcb9a8
 cover(0,0,w,d)
 // Recess the entrance under the pair of brick piers.
 const clear=4.296
 for(let s of duo){
  B(s*(w+clear)*.25,0,0,(w-clear)*.5+.07,d+.183,1.259,plinth,stone)
  B(s*(w+clear)*.25,0,1.257,(w-clear)*.5,d,2.536,fill)
  B(s*(w+clear+.263)*.25,0,1.204,(w-clear)*.5+.224,d+.442,.16,0xe7e5da,6)
 }
 B(0,-.839,0,clear+.121,d-1.72,3.834,0x857d71,stone)
 B(0,0,3.786,w,d,h-3.786,fill)
 function bay(x,b,i,side,door){
  for(let j=door?1:0;j<5;j++){
   const y=1.368+j*F,v=((i*5+j*3+side*2+1)%19+1)/20
   const paneWidth=b*.588
   B(x,.03,y-.041,paneWidth+.162,.139,2.123,0x777a78)
   B(x,.113,y,paneWidth,.079,2.028,j===0?0x2a3536:j<3?0x334b68:0x3e5370,30,j===0?-v:v)
   B(x,.136,y-.098,paneWidth+.233,.25,.111,0xdbd9ce,6)
  }
 }
 function westDoor(x,b){
  at(x,0,0,()=>{
   B(0,.097,.18,b*.766,.306,3.185,0x6f685f)
   B(0,.29,.248,b*.661,.179,2.823,0x303639,30,-.35)
   B(0,.319,3.471,b*.746,.889,.12,0xb7aa96)
   B(0,1.022,3.499,b+.642,2.233,.216,0xcaba9e,cornice)
   B(0,1.024,3.711,b+.678,2.274,.076,0xab9e85,roof)
   for(let t of [-1,1])B(t*.106,.449,1.211,.076,.127,.486,0xc4b9a1)
   steps(b*.832,1.657,.29,2,0xbeb7a9)
   B(b*.521,.343,.028,.147,.167,h-.155,0xa5a095)
   B(b*.521,.473,.247,.193,.411,.226,0x888278)
   overheadBar(b*.521,.339,9.98,b*.355,.166,10.145,.161,0xb7afa3)
  })
  B(-d*.5+.393,.311,.142,.123,.16,h-.263,0xefeae0)
  B(-d*.5+1.099,.23,3.113,.827,.103,.455,0xb6b0a2)
  lettering(-d*.5+1.095,.315,3.342,'致远楼',.718,.197,0x473f3b)
 }
 function southCentre(){
  const face=0xd1c9b7,belt=0xc3b9a2
  for(let t of duo){
   B(t*2.912,.384,.056,1.55,.91,h+.04,pier,33)
   B(t*2.915,.503,.074,1.627,1.009,.561,0xaaa597,stone)
   B(t*2.082,-.246,.441,.123,1.794,3.336,0x766e62)
  }
  for(let j=1;j<=4;j++){
   const y=1.393+j*F
   B(0,.102,y-1.216,4.343,.322,1.191,face)
   for(let i of [-1,0,1]){
    const x=i*1.625,u=i?.847:1.918
    B(x,.092,y-.046,u+.127,.269,2.148,0x827d72)
    B(x,.238,y,u,.08,2.046,0x304962,30,((i*2+j*3+11)%13)*.081)
   }
   B(0,.236,y-.135,4.376,.449,.126,0xd8d2c4,cornice)
  }
  B(0,.438,7.516,6.656,1.198,.216,belt,cornice)
  B(0,.278,7.376,4.328,.565,.169,0xaaa38d)
  B(0,.346,h-.62,4.345,.743,.614,0xdad6ca)
  B(0,.437,h-.17,7.667,1.303,.29,0xaaa494,cornice)
  // Re-create the pale lattice seen against the sky from the avenue.
  B(0,.413,h+.116,7.634,1.193,.233,0xf3f0e4,stone)
  for(let s of [-1,0,1])B(s*3.572,.809,h+.34,.486,.444,.593,0xdad6c8,stone)
  for(let s of duo)for(let i=0;i<5;i++){
   const x=s*(.565+.599*i)
   for(let u of duo)B(x,.806,h+.358,.778,.216,.136,0xd4cfbe,overheadSteel,u*.767)
  }
  B(0,.842,h+.879,7.673,.554,.223,0xe8e3d4,cornice)
  at(0,-1.465,0,()=>gateGlass(4.046,3.037,.258,0x2a3638,0x454847,4),.497)
  B(0,-.42,3.869,4.135,2.44,.227,0x978c7d)
  B(0,-.65,3.782,2.248,.18,.107,0xffdfa9,bulb,.77)
  B(0,-.446,.031,4.272,2.655,.49,0xbcb29f,stone)
  B(0,1.681,.017,7.81,1.647,.504,0xbcb29f,stone)
  B(0,1.675,.513,7.886,1.729,.072,0xd3caba,cornice)
  at(0,2.53,0,()=>steps(7.913,1.163,.444,3,0xb7aea0))
  // Gold characters on the 2017 fascia. The smaller top line is obscured.
  B(0,.981,3.806,6.971,.598,1.22,0xbebbb4,6)
  for(let i=-2;i<=2;i++)B(i*1.104,1.293,3.822,.021,.033,1.19,0x948f86)
  lettering(0,1.356,4.392,'协同创新中心',5.863,.762,0xa17a37,false,false,true)
  wallSign(2.803,.871,2.892,'致远楼',1.081,.418,0x684434,0xffe6ac,false)
 }
 function face(l,n,side){
  const front=side===0,back=side===2,end=side%2===1
  lineOf(n,l,(x,b,i)=>{
   const central=!end&&abs(x)<b
   if(!central){
    B(x-b*.499,.036,1.331,b*.388,.362,h-1.298,pier,33)
    const door=side===3&&i===2
    bay(x,b,i,side,door)
    if(door)westDoor(x,b)
    if(back&&(i===2||i===10)||side===1&&i===3){
     for(let k of [1,3,4]){
      B(x+b*.49,.562,.83+k*F,.953,.73,.621,0xd2d5ce,condenser)
      B(x+b*.49,.578,.756+k*F,1.07,.85,.104,0x919894)
     }
    }
   }
  })
  B(l*.5-.246,.075,1.352,.51,.322,h-1.317,pier,33)
  if(end)return
  const sw=l/n
  for(let s of duo){
   B(s*(l/2-.51),.293,.18,.128,.159,h-.33,0xe1e1d9)
   B(s*(l/2-.51),.177,17.64,.174,.37,.183,0xcac6bf)
   B(s*(l/2-.51),.244,.31,.199,.34,.197,0xc3c4bc)
  }
  if(front){southCentre();return}
  for(let s of duo)B(s*(sw-.123),.098,1.331,.83,.28,h-1.192,pier,33)
  B(0,.133,0,sw*2-.862,.332,h+.31,0xb0b1aa,stone)
  for(let j=1;j<5;j++){
   for(let s of duo)B(s*1.211,.311,1.45+j*F,2.063,.126,1.956,0x3a526a,30,.73)
   B(0,.317,1.31+j*F,sw*2-1.608,.343,.14,0xe5e1d6)
  }
  B(0,.3,h+.28,sw*2+.485,1.388,.29,0xc1bfb5,6)
  B(0,.406,.34,5.68,.28,3.21,0x353e45,18)
  B(0,1.03,0,7.73,2.07,.411,0xb8b4a9,stone)
  for(let s of duo)B(s*3.33,.897,.395,.546,1.72,3.131,0x979898,33)
  B(0,1.18,3.601,7.98,2.65,.343,0x747f83)
  B(0,1.16,3.93,8.03,2.74,.128,0xe2e2da,6)
  at(0,2.05,0,()=>steps(7.72,1.13,.344,3,plinth))
 }
 for(let i=0;i<4;i++){
  const end=i%2!==0
  at(0,0,i*H,()=>at(0,(end?w:d)*.5,0,()=>face(end?d:w,i===1?5:i===3?6:14,i)))
 }
 // Thin, light rails step back from the corners of the two ends.
 const dark=0x625d61,pale=0xd3d1c7
 B(0,0,h-.12,w+.328,d+.291,.319,0xb4b1a7,cornice)
 B(0,0,h+.192,w-.246,d-.24,.103,dark,roofFelt)
 for(let s of duo){
  const dx=s*(w/2-.18),dz=s*(d/2-.21)
  B(dx,0,h+.19,.345,d,.841,pier,stone)
  B(dx,0,h+1.026,.412,d+.054,.138,pale,roof)
  B(0,dz,h+.192,w-.708,.387,.379,0xa7a69f,stone)
  B(0,dz,h+.569,w-.662,.463,.139,pale,roof)
  for(let side of duo){
   const cx=side*(w/2-4.998)
   B(cx,dz,h+.706,9.182,.24,.47,pier,stone)
   B(cx,dz,h+1.172,9.334,.389,.151,pale,roof)
   B(cx-side*4.45,dz-s*.7,h+.293,.349,1.584,.802,0xc0bfb8,stone)
   B(cx-side*4.45,dz-s*.7,h+1.09,.395,1.61,.133,pale,roof)
   B(side*9.407,dz-s*1.315,h+.29,10.805,.224,.544,0x939390,6)
  }
  B(s*5.223,-.135,h+.29,.426,16.497,.842,0xbcb9b3,stone)
 }
 // South-west trio of light oblong boxes in a recess in the parapet.
 B(-7.966,6.14,h+.294,5.589,4.646,.216,0x797877,roof)
 B(-10.838,6.695,h+.293,.354,5.594,1.032,0xb7b4ad,stone)
 for(let i=0;i<3;i++){
  let x=-9.733+1.637*i
  B(x,6.563,h+.467,1.296,2.684,1.327,0xdddcd8,condenser)
  B(x,6.563,h+1.791,1.298,2.691,.111,0xe5e4df,roof)
 }
 for(let [x,z] of [[-21.345,-5.186],[-15.47,-4.135],[10.865,5.19],[18.542,-6.638]]){
  B(x,z,h+.29,.514,.712,.664,0xb5b3ae,stone)
  B(x,z,h+.951,.601,.761,.119,pale,roof)
 }
 // B站天赐庄航拍 60.57 至 63.62 秒中东侧可以看清白色梯屋，
 // 上面的红褐色构件呈短圆柱形。平面影像补足背面的折角。
 const coreW=10.364,coreD=17.361,tower=h+3.904
 B(0,.134,h+.263,coreW,coreD,3.437,0xe8e6e0,stone)
 B(0,.134,h+3.691,coreW+.373,coreD+.327,.213,0xd8d6d0,cornice)
 B(0,.134,tower,coreW-.363,coreD-.71,.079,0x928a83,roof)
 for(let side of duo){
  B(0,.134+side*(coreD*.5-.168),tower,coreW+.074,.367,.454,0xe4e4de,stone)
  B(side*(coreW*.5-.144),.134,tower,.335,coreD-.71,.317,0xd2d1cb,stone)
  B(0,.135+side*coreD*.5,h+1.096,6.211,.177,1.146,0x505257,screenWall)
  at(side*.5*coreW,.134,side*H,()=>{
   B(0,.073,h+.293,coreD-.777,.282,.336,0xbcb7ad,stone)
   B(.316,.104,h+.44,1.281,.207,2.267,0x474949)
   B(.316,.185,h+.534,1.118,.124,2.031,0x5e6766,screenWall)
   B(.316,.322,h+2.678,1.763,.761,.143,0xb8b7ad,cornice)
   B(3.342,.168,h+.317,.121,.154,3.438,0xb3aeaa)
  })
 }
 for(let z of [-3.642,-1.839]){
  B(5.658,z,h+.269,.945,1.487,.782,0xc8c9be,condenser)
  B(5.666,z,h+1.038,.993,1.548,.088,0x949497,roof)
 }
 B(3.102,-5.916,tower+.071,3.15,3.418,.486,pale,stone)
 B(3.102,-5.916,tower+.553,2.508,2.672,.096,0x534e4d,roof)
 disc(-.381,.577,tower+.075,3.005,.247,0x604743,roof,14)
 disc(-.381,.577,tower+.317,2.873,2.027,0x84554b,fired,16)
 disc(-.381,.577,tower+2.341,2.947,.164,0x654744,cornice,16)
 disc(-.381,.577,tower+2.499,2.797,.233,0x965f55,roof,14)
 // 东立面的五列矮窗上方有间断的浅色压顶。
 for(let i=-5;i<=5;i++)B(w*.5-.172,i*1.733,h+1.159,.434,.925,.224,0xd3d1ca,stone)
}

// The north face opposite the short side of the Physics forecourt.
// 公体楼的北面朝物理楼。浅蓝门廊后面的楼梯可以上三楼。
// 两道窗间墙的间距和东端折角按校图与鸟瞰缩放，楼梯间内部按外窗估排。
function publicSportsOffice(){
 const F=4.082,base=.224,hall=base+2*F,top=hall+5.087
 const white=0xe9e5de,stoneC=0xd8d4ce,soot=0xa7a5a1,cold=0xa2adb6,ink=0x444e54,glass=0x415769
 const rail=0x747d82,steel=0x939d9f,plaster=0xf0ece5,blue=0x939fae,beam=0xe1dbd2
 const x0=-15.09,x1=6.09,c=(x0+x1)/2,w=x1-x0,N=-4.528,D=2.98
 const step=w/7
 cover(c,-.907,w,7.254)
 cover(8.666,.101,5.671,9.538)
 cover(11.842,.196,3.981,6.319)
 // 主墙不向门斗内伸。中间留一条小砖墙带，第三层向路面挑出。
 B(c,(N+D)/2,0,w,D-N,hall,white,stone)
 B(c,(N+D)/2,0,w+.063,D-N+.112,.573,0x999993,stone)
 B(c,N-.165,hall-.238,w+.117,.539,.237,0xbbb7ad)
 B(c,-.882,hall-.314,w+.226,9.585,.318,0xccc6bd,stone)
 B(c,-.878,hall-.109,w+.312,9.683,.114,0xaaa197)
 // 狭长的外机托盘。两道短斜撑在机器下方。
 function ac(x,z,y){
  B(x,z+.337,y,.916,.483,.642,0xd6d5c8,condenser)
  B(x,z+.328,y-.082,.935,.516,.089,rail)
  for(let s of duo)overheadBar(x+s*.31,z,y-.359,x+s*.31,z+.442,y-.087,.046,rail)
  B(x-.513,z+.109,y+.275,.068,.115,.537,0xb8b4a7)
 }
 function lowerWindow(x,y,b,north,i,j){
  const v=((3*i+7*j+2)%17)/17
  B(x,.045,y,b+.102,.114,2.031,soot)
  B(x,.099,y+.052,b,.081,1.936,v<.28?0x384a55:v<.48?0x485d69:glass,3,v)
  for(let k=-1;k<2;k++)B(x+k*(b*.5-.03),.161,y+.065,.047,.079,1.913,rail)
  for(let k of [0,1.445,1.942])B(x,.173,y+.033+k,b+.012,.065,.056,rail)
  B(x,.163,y-.047,b+.24,.36,.103,stoneC,cornice)
  if(!north)return
  if(!j){
   B(x,.247,y+.099,b,.052,1.88,0x767c7e,52,.41)
   for(let k of [.136,1.47,1.98])B(x,.262,y+k,b+.13,.057,.049,0x989c9b)
  }else{
   for(let k of [.242,.519])B(x,.268,y+k,b+.174,.055,.055,steel)
   for(let s of duo)B(x+s*b*.436,.231,y+.078,.055,.096,.509,steel)
  }
 }
 for(let side of duo){
  const north=side<0
  at(c,north?N:D,north?PI:0,()=>{
   for(let i=0;i<=7;i++){
    let u=(i-3.5)*step
    B(u,.115,.044,.38,.298,hall-.399,north?cold:stoneC,stone)
    B(u,.158,0,.412,.307,.491,soot)
   }
   for(let i=0;i<7;i++){
    let x=(i-3)*step
    for(let j=0;j<2;j++)lowerWindow(x,1.223+F*j,j?1.925:2.051,north,i,j)
    if(north&&i===4||!north&&i===2)ac(x+.317,0,F+.408)
   }
   for(let s of duo)B(s*(w/2-.548),.117,.312,.11,.094,hall-.548,soot)
  })
 }
 at(x0,-.778,-H,()=>{
  for(let i of duo)for(let j=0;j<2;j++)lowerWindow(1.715*i,1.216+j*F,1.654,false,3+i,j)
 })
 // 第三层是真正跨过开间的活动室。窗口留空，街上能看见另一面的天光和横梁。
 const yn=hall+1.327,yh=top-.647
 for(let s of duo)at(c,s<0?-5.465:3.657,s<0?PI:0,()=>{
  B(0,0,hall-.098,w+.278,.336,1.428,stoneC,stone)
  B(0,0,yh,w+.281,.342,top-yh+.14,white,stone)
  B(0,.021,yn-.095,w+.187,.391,.106,soot)
  B(0,.161,top-.33,w+.209,.166,.607,s<0?0xb97876:0xc3aaa0,fired)
  B(0,.166,top-.391,w+.274,.462,.118,soot,cornice)
  B(0,.163,top+.25,w+.377,.454,.139,0xdfd8cd,cornice)
  for(let i=0;i<=7;i++){
   const x=(i-3.5)*step
   B(x,-.013,yn-.005,i===0||i===7?.426:.821,.424,yh-yn+.015,white,stone)
   B(x,-.468,hall,.269,.658,top-hall-.071,plaster,69)
  }
  for(let i=0;i<7;i++){
   const x=(i-3)*step,shut=(i+1+(s<0?1:0))%4===0
   const width=step-.789
   for(let j=0;j<=3;j++)B(x+(j/3-.5)*(width-.053),.07,yn,.059,.091,yh-yn,0x7a8181)
   for(let y of [yn,yn+.249,yh-.803,yh-.048])B(x,.056,y,width,.1,.064,steel)
   B(x,.073,yh-.763,width-.041,.064,.71,0x586a71,3,.16)
   const up=shut?yn+.389:yn+.701
   B(x,.074,yn+.09,width-.073,.051,up-yn-.085,0x5a6f77,3,.23)
   for(let side of duo){
    const tied=!shut&&(i*2+(s>0?3:1)+side)%6===0
    const d=shut?.987:tied?.512:(i+side+(s<0?1:0))%3===1?.696:.317
    const centre=x+side*(width*.5-d*.5-.018)
    const n=max(3,round(d/.108))
    // 浅灰银布帘从窗帘盒一直垂到地板。束带处朝两侧收进去，留出中央一块采光。
    function drop(y,h,f,off){
     const u=centre+side*d*off,l=d*f
     B(u,-.394,y,l,.086,h,shut?0x879396:0x95a3ac,69)
     for(let q=0;q<n;q++){
      let xx=u+l*((q+.5)/n-.5)
      B(xx,-.431+.017*(q%3),y+.007,l*.524/n,.14+.029*(q%2),h-.014,q%3?0xc8cccf:0xadb8bd,69)
     }
    }
    if(tied){
     drop(hall+.156,1.211,.784,.113)
     drop(hall+1.366,.393,.647,.168)
     B(centre+side*d*.269,-.416,hall+1.758,.291,.233,.12,0x756d66,69)
     drop(hall+1.877,.68,.674,.165)
     drop(hall+2.554,.779,.836,.079)
     drop(hall+3.331,1.344,1,0)
    }else drop(hall+.152,4.535,1,0)
    B(centre,-.446,top-.454,d+.022,.198,.156,0xd2d0ce,69)
   }
   if(s<0&&i===1)ac(x-.433,.092,hall+.284)
   if(s<0&&i%2===1){
    B(x+.617,.177,hall+.129,.171,.042,.879,0xb8b2a9,stone)
    B(x+.806,.179,hall+.376,.073,.043,.576,0xc3beb4,stone)
   }
  }
  B(0,-.337,top-.352,w,.108,.075,rail)
  B(0,-.201,hall+.056,w,.092,.13,0x71563e,69)
 })
 // 木板与白色横梁，一排三盏长形日光灯。
 const floorX=-4.436
 B(x0+.024,-.894,hall,.256,9.364,top-hall,plaster,69)
 B(5.933,.682,hall,.288,6.333,top-hall,plaster,69)
 B(5.933,-4.91,hall,.283,1.418,top-hall,plaster,69)
 B(5.934,-3.397,hall+3.698,.285,2.545,1.394,plaster,69)
 for(let s of duo)B(5.944,-3.408+s*.928,hall,.322,.123,3.726,0x7a5039,69)
 B(5.952,-3.41,hall+3.594,.368,1.982,.159,0x735136,69)
 B(5.939,-2.215,hall+2.213,.337,.398,.271,0x317369,69)
 B(c,-.898,top-.198,w+.111,9.429,.22,plaster,69)
 B(c,-.896,hall-.016,w-.122,8.88,.086,0xb7794a,70)
 current.practicePoint=[...dot(floorX-3.613,-.726),hall+.07]
 for(let i=0;i<6;i++){
  let xx=c+(i-2.5)*3.394
  B(xx,-.903,top-.663,.296,8.997,.476,beam,69)
  for(let j=-1;j<=1;j++){
   B(xx+.223,-.882+j*2.82,top-.491,.201,1.752,.337,plaster,69)
   for(let s of duo)B(xx+.224+s*.05,-.881+j*2.82,top-.545,.06,1.648,.063,0xfffcee,4,.088)
  }
 }
 for(let j=0;j<5;j++)at(floorX+(j-2)*3.613,-.726,H,()=>practiceTable(j===2),hall+.07)
 // 乒乓室东端的后墙，留一段过道去东北面楼梯。
 B(2.882,3.197,hall+.086,3.116,.288,.419,0x885939,69)
 for(let k of duo)B(2.882+k*1.227,3.195,hall+.091,.178,.641,.407,0x403b37,69)
 B(2.882,3.071,hall+.489,3.213,.717,.107,0xbc8c57,69)
 B(x0+.196,1.576,hall+.088,.084,1.443,2.796,0x725a4f,69)
 B(x0+.242,1.395,hall+1.346,.047,.765,.713,0x7d8785,69)
 B(x0+.255,1.102,hall+1.081,.091,.312,.041,0xb6a983,69)
 B(x0+.178,-.836,hall+.081,.087,8.936,.143,0x896044,69)
 // 参照乒乓球赛合照的横幅、墙面下沿与场边的深色木门。
 at(x0+.217,-.832,H,()=>{
  B(0,0,hall+3.113,7.787,.058,.801,0xa2373a,69)
  for(let x of duo)B(3.895*x,.004,hall+3.091,.041,.066,.847,0xb99168,69)
  for(let y of [3.103,3.899])B(0,.017,hall+y,7.791,.052,.029,0x7d2527,69)
  lettering(0,.048,hall+3.513,'苏州大学乒乓球比赛',5.983,.649,0xffebdc,false,true)
  for(let z of duo)B(-2.408+z*.768,.003,hall+.239,.077,.108,2.651,0x624836,69)
  B(-2.408,.003,hall+2.861,1.602,.142,.07,0x70432d,69)
 })
 // 藏在东端两道斜墙后面的窄体量。
 sportsStairEnd(F,base,hall,top)
 B(c,-.883,top,w+.536,9.764,.17,soot,5)
 B(c,-.898,top+.157,w-.178,8.995,.101,0x4b5054,roofFelt)
 B(x0,-.917,top+.106,.258,9.463,.399,0xbdb9b3,stone)
 B(x0,-.917,top+.504,.372,9.533,.121,white,6)
}

function sportsStairEnd(F,base,hall,top){
 const wallC=0xeae7df,steel=0x777f82,frame=0x92989b,sky=0x9caab9,dark=0x3b4851,iv=0xf3f1e9,white=0xdcd9d1,rail=0x656f74
 const loft=8.728,west=6.137,east=11.319,z0=-2.059,z1=2.008
 const westBay=7.432,eastBay=10.024
 // 两侧灰条柱夹住退入的门洞。门扇推到檐下，不占用登梯的净宽。
 B(loft,.073,.02,5.394,9.674,base-.02,0xbfb7ab,69)
 B(loft,-5.173,.012,5.576,1.629,.212,0xbcb6a8,stone)
 B(loft,-6.187,.007,5.971,.46,.103,0xada79f,stone)
 B(loft,-5.836,.187,5.572,.284,.04,0xe4ddcc,stone)
 B(loft,-5.416,base+3.512,5.928,2.42,.592,sky,stone)
 B(loft,-5.425,base+3.466,5.714,2.324,.075,0xd9d5c8,69)
 B(loft,-6.57,base+4.077,5.987,.172,.078,0xb9c2c3,cornice)
 B(loft,-5.728,base+3.449,2.588,.167,.041,0xfff4d8,4,.091)
 B(loft,-4.414,base+3.217,5.41,.278,.321,frame)
 B(loft,-4.418,base+3.263,4.472,.311,.192,dark,3,.148)
 for(let side of duo){
  B(loft+side*2.61,-4.41,.003,.468,.871,top+.549,wallC,stone)
  B(loft+side*2.352,-4.424,base,.138,.306,3.299,frame)
  B(loft+side*2.108,-4.422,base+.022,.463,.14,3.215,dark,3,.441)
  B(loft+side*1.878,-4.423,base,.058,.176,3.267,frame)
  at(loft+side*1.872,-4.411,PI-side*.102,()=>{
   B(0,.794,base+.099,.087,1.589,2.994,0x546973,3,.235)
   for(let z of [0,1.572])B(0,z,base+.027,.133,.078,3.121,frame)
   for(let y of [.104,1.053,3.172])B(0,.794,base+y,.119,1.642,.083,steel)
   B(side*.084,1.287,base+.832,.089,.052,.754,0xd5d2c8)
  })
 }
 B(west,-.729,.028,.253,8.043,hall-.031,white,69)
 B(west,4.082,0,.271,1.814,top+.607,wallC,stone)
 B(west,3.337,hall,.271,.932,top-hall+.251,wallC,stone)
 B(east,.041,0,.216,9.347,top,white,69)
 // 楼东头的斜面围绕楼梯间，屋面顺折线收口。
 const eaves=[[11.274,-4.633],[15.069,-.564],[13.072,4.952],[6.06,4.89]]
 const pts=[[6.061,-4.63],...eaves].map(([x,z])=>{let [u,v]=dot(x,z);return [u,top+.458,v]})
 face(pts,[0,1,0],0x535758,5)
 function end(x,z,u,v,i){
  const l=hypot(x-u,z-v),a=atan2(v-z,x-u)
  at((x+u)/2,(z+v)/2,a,()=>{
   B(0,0,0,l+.117,.281,top+.47,wallC,stone)
   B(0,-.036,0,l+.134,.366,.544,0xa4a398,stone)
   B(0,.094,top-.307,l+.201,.302,.465,0xb87b76,fired)
   B(0,0,top+.402,l+.202,.382,.106,0xc0bbb6,cornice)
   for(let k=0;k<3;k++){
    let y=base+k*F+(k===2?1.332:.994),h=k===2?2.979:2.122
    for(let s of duo){
     const x=s*l*(i===2?.201:.216)
     B(x,.166,y,1.691,.167,h,0x51636e,30,.193*(k+i))
     B(x,.205,y-.089,1.851,.381,.117,0xc5c3bb,6)
    }
   }
   if(i===2)for(let x of [-2.313,2.796])B(x,.218,.371,.115,.121,top-.641,frame)
  })
 }
 for(let j=0;j<3;j++)end(...eaves[j],...eaves[j+1],j)
 // 后窗朝球场。高处有两排窗格，半层平台前加内栏。
 B(loft,4.663,.347,5.422,.156,top-.352,white,69)
 for(let j=0;j<2;j++){
  let y=base+(j+.5)*F
  B(loft,4.548,y+1.084,3.834,.081,1.962,0x7795a2,3,.221)
  for(let i of [-2,-1,0,1,2])B(loft+i*.942,4.47,y+1.05,.059,.108,2.068,frame)
  for(let yy of [1.059,2.448,3.037])B(loft,4.452,y+yy,3.897,.106,.049,frame)
  B(loft,4.421,y+.967,4.116,.371,.131,iv,69)
 }
 // 门斗上方二层四扇窗和三层挑出的窄高窗。与西段红砖带之间有一道上翻的浅色小墙。
 B(loft,-4.544,F+base,5.028,.281,1.012,white,stone)
 B(loft,-4.549,F+base+3.249,5.337,.294,.914,white,stone)
 B(loft,-4.52,F+base+1.011,4.948,.124,2.244,0x536776,3,.339)
 for(let j=-2;j<=2;j++)B(loft+j*1.17,-4.536,F+base+.989,.121,.267,2.304,steel)
 B(loft,-4.564,F+base+2.778,4.95,.25,.097,frame)
 B(loft,-4.679,F+base+.939,4.731,.381,.107,wallC,cornice)
 B(loft,-4.932,hall-.231,5.788,1.412,1.603,0xd8d4ce,stone)
 B(loft,-4.948,top-.719,5.792,1.489,1.326,white,stone)
 B(loft,-4.997,top+.598,5.819,1.514,.099,iv,cornice)
 for(let s of duo)B(loft+s*2.558,-4.984,hall-.297,.649,1.427,top-hall+.931,wallC,stone)
 for(let j=-2;j<=2;j++)B(loft+j*1.114,-5.229,hall+1.313,.081,.118,3.097,steel)
 for(let y of [1.376,1.72,3.509,4.287])B(loft,-5.248,hall+y,4.527,.117,.079,frame)
 B(loft,-5.213,hall+3.569,4.424,.079,.778,0x4d6271,3,.426)
 B(loft,-4.744,top-.459,5.451,2.01,.087,0xddddda)
 // 层高和踏步数在两侧保持一致，侧梁按坡度安装，半层平台向后转身。
 B(loft,.095,top-.207,5.383,9.434,.362,0xf0ece5,69)
 B(loft,.035,top+.143,5.599,9.565,.312,0x575a5c,roofFelt)
 for(let s of duo)B(loft+s*2.607,.137,top+.415,.218,9.623,.153,iv,cornice)
 for(let j=0;j<3;j++){
  const h=base+j*F
  if(j>0)B(loft,(-4.445+z0)/2,h-.169,5.311,4.445+z0,.169,white,69)
  if(j<2){
   const hy=h+F*.5
   B(loft,(z1+4.697)*.5,hy-.166,5.325,4.697-z1,.166,0xdad8d0,69)
   for(let s of duo)B(loft+s*1.174,3.487,hy-.199,1.399,.194,.051,0xfffceb,4,.02)
   for(let m=0;m<2;m++){
    const n=11,dz=(z1-z0)/n,dy=F*.5/n,x=m===0?eastBay:westBay,sgn=m===0?1:-1
    const z=m===0?z0:z1,bottom=h+F*.5*m
    for(let i=0;i<n;i++){
     let top=bottom+(i+1)*dy,u=z+sgn*(i+.5)*dz
     B(x,u,top-.129,2.538,dz,.129,i%2?0xbcb8ad:0xc4c1b7,69)
     B(x,u,top-dy-.05,2.538,dz,.117,0x99968f,overheadSteel)
     B(x,u-sgn*(dz*.5-.034),top-.033,2.541,.067,.038,0x777774,69)
     B(x-sgn*1.198,u,top,.046,.053,.934,rail)
    }
    for(let s of duo)overheadBar(x+s*1.167,z,bottom-.147,x+s*1.167,z+sgn*dz*n,bottom+F*.5-.147,.096,rail)
    overheadBar(x-sgn*1.198,z,bottom+1.011,x-sgn*1.198,z+sgn*dz*n,bottom+F*.5+1.011,.091,0x7b5341)
    for(let k=0;k<3;k++)overheadBar(x-sgn*1.199,z,bottom+.353+k*.198,x-sgn*1.199,z+sgn*dz*n,bottom+F*.5+.353+k*.198,.034,steel)
   }
   B(loft,z0+.039,h-.013,.137,.176,1.065,rail)
   B(loft,z1-.028,hy-.013,.159,.178,1.059,rail)
   for(let u of [z0,z1])B(loft,u,h+1.011+(u>0?F*.5:0)-.052,.291,.113,.097,0x79513c,69)
   for(let s of duo){
    let x=loft+s*2.421
    const y=s<0?hy:h
    // 楼梯两侧顺着踏步的深色踢脚，平台处水平收口。
    overheadBar(x,s<0?z1:z0,y+.189,x,s<0?z0:z1,y+F*.5+.189,.113,0x8a8277)
    B(x,3.279,hy,.122,2.547,.177,0x918879,69)
    B(x,-3.116,h,.117,2.109,.172,0x968c82,69)
   }
  }
  // 层号牌靠门，不占通行宽度。
  at(11.187,-3.284,-H,()=>{
   B(0,.029,h+1.738,.627,.067,.704,0x345860,69)
   lettering(0,.074,h+2.073,String(j+1),.458,.446,0xfff8db)
  })
  B(loft,-3.34,h+3.598,1.782,.234,.061,0xfffbe6,4,.088)
 }
 B(loft,z1-.482,base+F*.5,.086,.821,1.153,rail,52,.114)
 // 井边隔开两跑，人在半层转弯，不能横穿到上行一侧。
 for(let i=0;i<11;i++)for(let j=0;j<2;j++){
  const u=z0+(i+.5)*(z1-z0)/11
  B(loft,u,base+j*F+(i+1)*F/22-.112,.087,(z1-z0)/11,.942,rail,52,.437)
 }
 B(eastBay,z0+.039,hall,.094,.119,1.012,rail)
 B(eastBay,z0+.079,hall+1.009,2.554,.094,.083,0x855841)
 B(eastBay,z0+.079,hall+.116,2.568,.063,.893,rail,52,.36)
 B(westBay,z0-.008,base,.088,.094,1.074,steel)
 B(westBay,z0+.051,base+1.018,2.616,.107,.082,rail)
 B(westBay,z0+.051,base+.052,2.572,.092,.966,rail,52,.17)
}

// 公体楼三楼藏青色可折叠乒乓球台
function practiceTable(gear){
 const lit=69
 const navy=0x1b345d,lineCol=0xf2f4ee,netCol=0x1c2026,tapeCol=0xf4f5f0
 const apronCol=0x1a2434,legCol=0x202c3f,braceCol=0x27354b,clampCol=0x232f42,wheelCol=0x15181d
 const rubberCol=0xc82b2b,plyCol=0xd6ad74,handleCol=0xb58048,ballCol=0xfbf6e6
 const L=2.74,W=1.525,topY=.76,topH=.024,botY=topY-topH
 const bw=.024,cw=.016,inL=L-bw*2,halfZ=W*.5-bw-cw*.5

 // 白边与两块桌板拼接在同一高度。
 for(let s of duo){
  B(0,s*(cw*.5+halfZ*.5),botY,inL,halfZ,topH,navy,71)
  B(0,s*(W*.5-bw*.5),botY,L,bw,topH,lineCol,lit)
  B(s*(L*.5-bw*.5),0,botY,bw,W-bw*2,topH,lineCol,lit)
 }
 B(0,0,botY,inL,cw,topH,lineCol,lit)

 // 黑网、顶部白边及两侧网柱夹具（网顶 y=0.9125，两侧各伸出 0.1525m）
 B(0,0,topY,.012,1.806,.134,netCol,35,-1)
 B(0,0,.894,.018,1.806,.0185,tapeCol,lit)
 for(let s of duo){
  B(0,s*.915,.706,.024,.024,.212,clampCol,wall)
  B(0,s*.8195,.706,.036,.167,.03,clampCol,wall)
 }

 // 台底蓝黑色铁围框（与网夹及脚柱错开无穿插）
 for(let s of duo){
  B(0,s*.718,.692,2.66,.036,.044,apronCol,wall)
  B(s*1.312,0,.692,.036,1.4,.044,apronCol,wall)
 }

 // 可折叠蓝黑色铁脚架：外侧四脚、内侧带轮主架、横撑与拉杆
 for(let sx of duo){
  for(let sz of duo){
   B(sx*1.06,sz*.56,0,.046,.046,botY,legCol,wall)
   B(sx*.22,sz*.56,.088,.046,.046,botY-.088,legCol,wall)
   B(sx*.22,sz*.56,0,.086,.04,.088,wheelCol,wall)
  }
  B(sx*1.06,0,.21,.04,1.074,.04,braceCol,overheadSteel)
  B(sx*.22,0,.21,.04,1.074,.04,braceCol,overheadSteel)
  B(sx*.64,0,.211,.8,.04,.038,braceCol,overheadSteel)
 }
 for(let sz of duo)B(0,sz*.56,.13,.394,.038,.038,braceCol,overheadSteel)

 if(!gear)return
 at(.96,.42,.54,()=>{
  B(0,0,topY,.146,.118,.006,plyCol,lit)
  B(0,0,topY+.006,.148,.118,.006,rubberCol,lit)
  B(0,-.071,topY,.104,.024,.012,rubberCol,lit)
  B(0,.11,topY,.032,.102,.018,handleCol,lit)
 })
 B(.74,.55,topY,.042,.042,.042,ballCol,lit)
}

// 东头的横场比网球场短，北边留出公体楼背巷。把两侧网门退到篮架旁。
function publicSportGround(){
 const x=-148.493,z=-227.122,w=32.238,d=14.827,iron=0x305b50
 const was=seed
 seed=174396
 rect(x,z,w+.624,d+.626,'#a56254',0,.256)
 reserve(x,z,w+.883,d+.994)
 outdoorCourt(x,z,d,w,'wuBasket',H)
 function screen(cx,cz,ang,l,hh){
  at(cx,cz,ang,()=>{
   let n=ceil(l/4.017)
   for(let j=0;j<=n;j++){
    let t=l*(j/n-.5)
    B(t,0,.013,.242,.222,.245,0x736d64,stone)
    B(t,0,.184,.117,.129,hh-.135,iron)
   }
   B(0,0,.133,l,.039,hh-.163,iron,35,.31)
   for(let y of [.12,hh*.51,hh-.03])B(0,0,y,l,.089,.086,iron)
  })
 }
 for(let s of duo){
  screen(x,z+s*(d*.5+.023),0,w-.061,3.165)
  screen(x+s*w*.5,z-2.442,H,9.942,3.55)
  screen(x+s*w*.5,z+6.173,H,2.407,3.55)
  for(let q of duo){
   const u=x+s*10.381,v=z+q*7.587
   B(u,v,.027,.221,.234,.393,0x858c80)
   B(u,v,.37,.15,.158,6.74,iron)
   B(u,v,7.019,1.119,.141,.102,iron)
   for(let n of duo){
    B(u+n*.341,v,7.066,.428,.186,.288,iron)
    B(u+n*.341,v-q*.113,7.081,.38,.055,.217,0xf4e6bb,4,.135)
   }
  }
 }
 // 全景拍到的斜树、白脚行道树和弯臂灯，置于门前空地与清荫路中间的树岛。
 reserve(-112.721,-276.129,20.091,87.631)
 reserve(-113.363,-231.482,21.021,53.016)
 rect(-112.993,-278.309,17.863,76.26,'#96ad62',0,3.767)
 for(let s of duo){
  const zz=s<0?-238.766:-215.492
  rect(-113.071,zz,17.521,s<0?22.517:11.166,'#9cb66c',0,2.129)
  for(let u of duo)B(-113.059+u*8.798,zz,.005,.226,s<0?19.626:9.936,.144,0xaca699,stone)
 }
 // 正对鸿远楼西门的横道要留空。
 rect(-112.171,-233.043,19.667,3.815,'#c4bdb1',0,.323)
 for(let [tx,tz,h,val,angle] of [
  [-118.803,-309.37,14.61,.452,.2],[-107.19,-302.331,12.85,.56,.7],[-116.566,-295.838,13.115,.14,-.3],
  [-108.432,-282.721,13.77,.27,1.41],[-118.573,-271.671,15.117,.49,.82],[-109.335,-261.442,12.843,.81,-.22],
  [-118.937,-254.739,13.672,.42,1.923],[-117.665,-247.035,14.656,.65,.55],[-109.488,-240.145,12.121,.6,1.555],
  [-118.851,-230.15,13.47,.78,-.76],[-106.816,-217.914,12.96,.74,.902],[-116.456,-213.816,11.42,.491,.6],
  [-133.472,-248.308,11.715,.26,2.23],[-133.163,-238.322,10.69,.236,1.393],[-165.164,-248.481,10.825,.69,3.392]
 ])shiziAvenuePlane(tx,tz,h,val,angle)
 // 门旁的一棵树朝街面微斜，树干底下刷白，后面露出一段檐口。
 at(-138.223,-249.047,-1.357,()=>{
  cover(0,0,1.613,1.406,0,.743)
  B(0,0,.009,1.33,1.215,.113,0x81705c)
  for(let a of duo){
   B(0,.614*a,.012,1.387,.14,.129,0xb9b6a5,stone)
   B(.679*a,0,.023,.14,1.206,.128,0xb9b6a5,stone)
  }
  B(-.073,0,.108,.412,.407,1.402,0xe4e1d3)
  for(let i=0;i<5;i++)B(-.209-i*.147,.02*i,1.431+i*.846,.363,.354,.958,0x725b48)
  for(let i of duo){
   overheadBar(-.704,.07,4.432,-1.129+i*1.718,.392,7.093,.259,0x725e4c)
   B(-1.24+i*1.518,.234,6.517,3.821,3.764,2.936,0xe0e4c6,65,.42)
   B(-1.55+i*1.41,.169,9.321,3.356,3.285,1.672,0xf5f4be,65,.54)
  }
  B(-1.217,-.586,7.17,4.031,4.644,2.97,0xe6ecd2,65,.47)
  B(-1.456,-.293,10.325,3.667,3.214,1.353,0xffffd7,65,.41)
  soft(-1.064,0,5.542,4.824)
 })
 at(-146.748,-248.668,H,alumniLamp)
 seed=was
}

// 55 秒的校方航拍里，球场边的白楼被细高树冠遮住；墙后有一重较深的树梢。
// 阔叶树在中段向街面分枝，细高的一组从主干往上分成错层的窄叶簇。
function westCourtTrees(){
 const old=seed
 function tall(x,z,h,r,f,lean=0){
  const t=(x+z)*.445,g=min(.521,h*.026)
  const growth=crownRoot(x,z,r,.627)
  cover(x,z,g+.338,g+.338,0,.19)
  soft(x,z,g*2.461,g*2.743,0,1.076)
  const yy=h*.326
  B(x,z,0,g,g,1.382,0xdad7c4)
  overheadBar(x,z,1.375,x+lean*.49,z+.038,yy+.161,g*.955,0x736150)
  overheadBar(x+lean*.48,z+.035,yy,x+lean,z+.092,h*.878,g*.567,0x685546)
  for(let k=0;k<6;k++){
   const w=1-k/7.3,v=w*r,y=h*(.271+k*.109),cx=x+lean*(.442+.11*k),cz=z+.11*cos(t+k)
   B(cx,cz,y+.145*v,1.213*v,1.186*v,h*.159,0xdde7c8,65,f,.375*k)
   if(k===5)B(cx,cz,h*.947,.524*v,.748*v,h*.061,0xfdfae6,65,f+.074)
   for(let m=0;m<5;m++){
    let a=k*.582+m*1.2566+t,dx=v*(.567+.208*cos(2*t+k-m))*sin(a),dz=v*(.634+.186*cos(k+3*t))*cos(a)
    let high=y+h*.037*sin(k+m+3*t),j=v*(.64+.113*cos(t+m))
    if(k<4&&m%2===0)overheadBar(cx,cz,high-.038*h,cx+dx,cz+dz,high+.068*h,g*.359,0x655342)
    B(cx+dx,cz+dz,high,j,j*.93,h*(.121+.04*cos(k+t+m)),tint(0xe9edce,.833+.027*k+.034*sin(t+2*m)),65,f+.047*cos(m),a)
    if((m+k)%2===1)B(cx+1.201*dx,cz+1.198*dz,high+.091*h,j*.569,j*.66,h*.076,0xf7f6e1,65,f+.061,a*.32)
   }
  }
  crownTips(growth)
 }
 tall(-188.683,-229.327,20.913,2.283,.38,.625)
 tall(-175.807,-229.683,15.682,2.897,.623,.287)
 tall(-218.361,-235.248,18.382,2.263,.463,-.547)
 tall(-238.573,-228.713,21.626,2.293,.392,-.242)
 tall(-238.96,-219.198,14.935,2.071,.588,.371)
 tall(-247.71,-216.966,17.47,2.79,.53,-.25)
 tall(-247.344,-209.859,21.226,2.955,.33,-.675)
 tall(-244.645,-193.787,15.054,3.244,.565,.369)
 tall(-224.91,-248.582,17.116,2.573,.431,-.033)
 tall(-202.716,-247.145,22.724,1.993,.339,.772)
 tall(-207.953,-248.17,21.869,2.443,.552,-.289)
 // 航拍里几棵针叶树之间露出浅蓝色顶棚，近处则是横向生长的圆冠。
 function wide(x,z,h,r,t){
  const a=sin(z*.57)+cos(x),u=h*.035
  cover(x,z,u*1.25,u*1.25,0,.174);soft(x,z,r*2.034,r*1.891,0,1.3)
  B(x,z,0,u,u,1.27,0xdad9c9)
  B(x,z,1.27,u,u,h*.492,0x6d5947)
  B(x,z,h*.521,r*1.009,r*1.073,h*.423,0xcbd5ca,65,t,a)
  for(let i=0;i<9;i++){
   let b=a+i*.702,c=i%2?1:.72,k=h*(.568+.086*cos(9*a+3*i)+.178*(1-c))
   let w=x+r*c*.662*cos(b),d=z+r*c*.662*sin(b)
   overheadBar(x,z,h*(.302+.017*i),w,d,k+.524,u*.471,0x605043)
   B(w,d,k,r*.716,r*.746,h*.193,0xdcdcb7,65,t+.035*cos(i*7),b)
   B(w-.38*r*cos(b),d-.35*r*sin(b),k+.148*h,r*.933,r*.78,h*.171,0xeae7ce,65,t,b+.267)
   B(w+.184*r*cos(b),d+.184*r*sin(b),k+.108*h,r*.487,r*.458,h*.129,0xdfe5c9,65,t+.058,b)
  }
 }
 wide(-221.894,-230.872,16.53,2.768,.341)
 wide(-219.562,-243.653,17.104,4.305,.581)
 wide(-239.639,-226.059,16.471,3.506,.283)
 wide(-244.786,-187.947,18.971,4.611,.34)
 wide(-243.772,-206.648,16.375,3.419,.652)
 wide(-171.99,-229.275,13.571,3.614,.619)
 wide(-190.952,-229.235,12.754,3.102,.33)
 wide(-215.491,-246.595,18.071,3.813,.486)
 // 围墙外的白色山墙和两层低屋之间留一条窄巷。
 westStreetRow(-261.476,-226.232,H+.081,9.139,11.363,4,0x5c5650,0xeadfd2,1)
 westStreetRow(-266.104,-209.086,H+.034,19.88,4.435,4,0x7d5549,0xc9bfae,2)
 westStreetRow(-264.997,-188.636,H+.077,18.343,5.968,5,0x544f51,0xe4dbcc,1)
 westStreetRow(-264.514,-168.087,H+.041,14.891,6.654,3,0x834e45,0xbfb5a6,2)
 // 电子楼东北面有一处退入，窄冠留在退台外面的空地上。
 reserve(-181.093,-351.461,29.736,6.623)
 for(let [x,z,h,v] of [[-182.435,-352.475,11.749,.419],[-191.374,-352.665,9.44,.628],[-170.892,-352.923,10.687,.473]])tree(x,z,h,v,{crown:.73})
 seed=old
}
// The south face follows one building line. Only the north side has
// shoulders, stepped by different amounts at either end (way 570171579).
// Door surrounds, roof finish and small window divisions are interpretive.
// North outline follows the campus footprint. The larger central bay meets
// short returns, while the long south facade stays on a single building line.
function yiYuanHall(){
 const pale=0xe8e3d6,grey=0x838079,post=0x938e85,ledge=0xc7c2b4,plinth=0x84827d
 const roofCol=0x5c5b58,roll=0x494844,frame=0x593a39,glass=0x3e555d,F=4.035,top=16.641
 const S=8.93
 const ends=[[-38.28,-27.48,-6.68,3],[-27.48,-19.16,-4.44,2],[-19.16,18.52,-9.286,10],[18.52,29.156,-5.84,3],[29.156,38.24,-8.11,2]]
 function paneAt(x,y,w,seed,h=2.531){
  B(x,.056,y,w+.167,.219,h+.157,frame)
  B(x,.157,y+.073,w,.133,h,glass,54,seed)
  B(x,.158,y-.107,w+.339,.358,.135,ledge,6)
 }
 function jamb(x){
  B(x,.059,.517,.446,.464,15.989,post,33)
  B(x,.281,.523,.228,.109,15.961,0x8a8882,33)
  B(x,.178,.063,.567,.382,1.053,0x7e7c77,stone)
  B(x,.244,16.043,.582,.404,.319,0xb7b3a8,6)
 }
 function eaves(len){
  B(0,.124,15.896,len,.367,.391,grey,6)
  B(0,.24,16.218,len+.034,.741,.121,ledge,6)
  B(0,.302,16.341,len+.136,.811,.171,0x76706a,6)
  B(0,.249,16.512,len+.087,.977,.186,roll,6)
 }
 // The wings stop behind the facade so there is no shared front face.
 for(let [n,[l,r,north,bays]] of ends.entries()){
  let w=r-l,zEnd=S-.82,mid=(l+r)/2,d=zEnd-north,cz=(zEnd+north)/2
  cover(mid,cz,w,d)
  B(mid,cz,0,w,d,.826,plinth,stone)
  B(mid,cz,.823,w,d,top-.823,pale,48)
  at(mid,north,PI,()=>{
   eaves(w)
   let dx=(w-.414)/bays
   for(let j=0;j<bays;j++){
    const x=(j+.5-bays*.5)*dx
    if(j)jamb(x-dx*.5)
    for(let k=0;k<4;k++){
     if(n===2&&!k&&(j===1||j===8)){
      B(x,.096,.207,2.477,.302,2.967,frame)
      B(x,.25,.259,2.248,.163,2.747,0x34484d,54,.234)
      B(x,.631,3.29,3.584,1.606,.245,grey,6)
      B(x,.614,.026,3.1,1.594,.146,0xb6b0a4,stone)
      continue
     }
     paneAt(x,k*F+1.13,min(2.627,dx-1.096),((19*k+7*j+n+3)%31)/31)
     if(k&&j%4===1){
      B(x-.514,.438,k*F+.21,1.031,.644,.641,0xe2ddcc,condenser)
      B(x-.514,.414,k*F+.115,1.172,.706,.107,0x87847e,6)
     }
    }
   }
   for(let t of duo){
    B(t*(w*.5-.197),.214,.165,.124,.189,16.255,0xafa99c,6)
    B(t*(w*.5-.197),.316,15.998,.263,.282,.376,0xbcb5a9,6)
   }
  })
 }
 // One central recess behind the splayed glass doors and two solid wings.
 at(0,S,0,()=>{
  for(let t of duo){
   B(t*21.292,-.408,.011,33.871,.844,.855,plinth,stone)
   B(t*21.292,-.412,.853,33.88,.835,15.802,pale,48)
   B(t*21.289,.098,.813,33.91,.233,.149,ledge,6)
  }
  B(0,-.771,.001,8.749,.122,4.213,0x544e47)
  B(0,-.412,4.172,8.739,.839,12.461,pale,48)
  for(let i=-10;i<10;i++){
   const dx=3.721,x=(i+.5)*dx
   if(i!==0)jamb(i*dx)
   for(let k=0;k<4;k++){
    if(abs(x)<4.819&&!k)continue
    let c=abs(x)<3
    let sill=c&&k===1?.701:0,y=k*F+(c?.979:1.109)+sill
    paneAt(c?x*1.056:x,y,c?2.705:2.491,((11*i+k*7+331)%37)/37,2.531-sill)
    if(c)B(x*1.047,.162,y-.414,2.858,.261,.287,0xaaa597,33)
   }
  }
  jamb(-37.557);jamb(37.557)
  B(0,.052,5.098,.464,.336,11.207,post,33)
  B(0,.199,5.197,.254,.153,11.125,0x807e77,33)
  for(let t of duo){
   B(t*4.343,.052,.305,.378,.255,15.832,post,33)
   B(t*4.357,.228,5.076,.196,.21,11.129,grey,6)
   B(t*37.981,.122,.134,.15,.215,16.039,0xb5b4a9,6)
   B(t*37.981,.231,15.963,.216,.332,.433,0xc6c2b7,6)
  }
  eaves(76.612)
  yiSouthPortal()
 })
 for(let t of duo){
  const N=t<0?-6.68:-8.11,d=S-N
  at(t*(t>0?38.234:38.278),(N+S)/2,t*H,()=>{
   for(let p=-1;p<=1;p++)for(let k=0;k<4;k++)paneAt(p*4.565,k*F+1.157,p===0?2.224:1.598,((p+6)*3+k*7)%21/22)
   for(let x of [-6.363,-2.457,2.457,6.363])jamb(x)
   eaves(d+.083)
  })
 }
 // Long grey tiled ridge, with two transverse roofs going back into the two
 // deeper north wings. Each tile course follows the eaves and steps at a hip.
 const rz=.287,rise=3.426,num=13,dh=rise/num
 for(let j=0;j<num;j++){
  let t=j/num,h=top+.014+j*dh
  const left=-38.78+5.442*t,right=38.819-5.296*t,back=-4.998+5.285*t,front=9.716-9.429*t
  B((right+left)/2,(back+front)/2,h,right-left,front-back,dh+.017,roofCol,pantile)
  B(.114,rz-(1-t)*10.243*.5,h+.018,39.285-7.817*t,(1-t)*10.243+.055,dh+.011,0x5c5957,pantile)
  for(let t0 of duo){
   let cx=t0<0?-32.822:33.659,b=t0<0?-7.315:-8.706
   let half=(t0<0?5.873:5.221)*(1-t),bx=b+(rz-b)*t
   B(cx,(rz+bx)/2,h+.021,2*half,rz-bx+.086,dh+.019,roofCol,pantile)
   let axis=t0<0?-18.887:18.938
   B(axis,.065,h+.083,9.353-8.72*t,19.154-6.944*t,dh+.032,0x595957,pantile,1)
  }
 }
 B(0,rz,top+rise,67.953,.413,.293,roll,5)
 for(let s of duo){
  let x=s<0?-18.887:18.938
  B(x,.096,top+rise+.148,.459,12.862,.246,0x50504c,5)
  for(let t of duo)B(x,t*6.531+.096,top+rise+.169,.503,.551,.277,roll,6)
 }
}

function boYuanHall(){
 const c=0xe2dcd1,b=0xb9aea3,cap=0xada095,g=0x25393a
 const reveal=0xaca499,grid=0xe1dcd2,sill=0xe8dfcc
 function weatheredRoof(w,d,y){
  // The two old slabs have a broad, darker strip down their centres.
  const band=w>30?1.809:1.521
  B(0,0,y,w+.329,d+.31,.288,0x69615c,cornice)
  B(0,0,y+.287,w+.116,d+.133,.153,cap,roofFelt)
  B(0,0,y+.437,w-.219,band,.125,0x897870,roofFelt)
  for(let s of duo){
   B(0,s*(d*.5+.051),y+.257,w+.341,.257,.444,0x605754,cornice)
   B(s*(w*.5+.033),0,y+.276,.243,d-.162,.411,0x695f59,cornice)
   B(0,s*(band*.5-.046),y+.513,w-.237,.093,.127,0x645651,roof)
   B(s*.114*w,band*.245+s*d*.241,y+.432,.101,d*.485,.087,0x746561,roof)
  }
  if(w>30)for(let x of [-11.437,6.191,14.917]){
   B(x,4.181,y+.439,.494,.402,.195,0x746c66,stone)
   B(x,4.181,y+.628,.516,.455,.105,0xb2a69b,roof)
  }
 }

 // 主楼 11 开间。照片中红褐分格窗后退，清水墙柱从地面到檐口连续不断。
 at(-8.3,1.73,0,()=>{
  cover(0,0,39.2,14.55)
  B(0,-.293,0,39.2,13.965,15.449,c)
  B(0,-.29,0,39.38,14.113,.427,0x938980,stone)
  const n=11,p=38.77/n
  at(0,6.683,0,()=>{
   for(let j=0;j<=n;j++){
    let x=p*(j-n/2),base=j===6||j===7?3.618:0
    B(x,.307,base,.368,.688,15.303-base,grid)
    if(!base)B(x,.348,0,.426,.642,.612,0xada495,stone)
   }
   for(let k=0;k<4;k++){
    let y=k*3.701
    for(let i=0;i<n;i++){
     let x=(i-5)*p,t=(i*17+k*31)%13
     if(!k&&i>=5&&i<=7)continue
     B(x,.043,y+1.035,p-.407,.163,2.347,tint(g,.862+t*.027),36,.049+t*.074)
     B(x,.238,y+.929,p-.34,.563,.122,sill,cornice)
     B(x,.26,y+3.38,p-.335,.62,.168,reveal)
     B(x,.122,y+3.542,p-.339,.323,.653,c)
    }
   }
   // 低挑板从门厅一直延伸到东端，右边有双风扇机柜。
   B(-10.696,.628,3.507,17.998,1.323,.299,0xb0a99d,cornice)
   B(14.26,.628,3.507,10.87,1.323,.299,0xb0a99d,cornice)
   B(3.565,.628,3.773,10.532,1.323,.159,0xb0a99d,cornice)
   for(let x of [p*4.881,-p*4.572])for(let j of [0,1,3]){
    let y=j?j*3.707+.131:.226
    B(x,.975,y-.141,1.415,.867,.141,0x989590)
    for(let n=0;n<2;n++)B(x,.968,y+n*.897,1.169,.632,.881,0xebe9df,condenser)
   }
   for(let x of [-p*.211,p*1.91])B(x,1.121,4.414,1.247,.661,1.021,0xf3f0eb,condenser)
   for(let x of [-p*3.5,p*2.5]){
    B(x-.128,.804,.055,.163,.19,15.165,0x795545)
    for(let j of [1,4.323,7.753,11.986,14.778])B(x-.128,.82,j,.232,.235,.124,0x69584c)
   }
   B(0,.283,14.774,39.354,.763,.421,b,cornice)
  })
  edges(39.2,14.55,(l,i)=>{
   if(i===1||i===0)return
   if(i===3){
    for(let j=0;j<4;j++)for(let x of [-2.21,2.21])B(x,.07,j*3.72+1.05,1.57,.189,2.19,g,36,.315)
    return
   }
   lineOf(11,38.77,(x,u,n)=>{
    for(let k=0;k<4;k++){
     B(x,.05,1.04+k*3.69,u-.539,.18,2.19,g,36,(n*3+2*k)%11*.09)
     B(x,.15,.91+k*3.69,u-.407,.37,.17,sill,6)
    }
    B(x-u/2,.182,.374,.301,.398,14.636,c)
    if(n%3===0)acUnits(x+1.455,.485,.88,4,3.69)
   })
   B(0,.073,14.72,39.31,.35,.45,b,stone)
  })
  weatheredRoof(39.3,14.99,15.41)
 })
 at(19.323,-1.958,0,()=>{
  cover(0,0,16.25,14.87)
  B(0,0,0,16.25,14.87,16.49,0xd3c9bc)
  edges(16.25,14.87,(l,i)=>{
   if(i===3)return
   if(i===1){
    for(let x of [-5.55,-1.83,1.83,5.55])for(let k=0;k<4;k++)B(x,.046,1.34+k*3.82,2.74,.29,2.06,g,36,.125*k)
    return
   }
   B(0,.15,.61,8.4,.36,15.03,c)
   for(let k=0;k<4;k++){
    B(0,.36,1.92+k*3.82,4.47,.33,1.96,0x455965,36,.28)
    B(0,.46,1.74+k*3.82,4.89,.69,.23,sill,6)
   }
   for(let s of duo){
    B(3.77*s,.37,.62,.43,.67,14.75,0xb8ab97)
    for(let j=0;j<4;j++)B(6.26*s,.138,1.23+j*3.82,2.347,.324,2.16,g,36,.359+.122*j)
   }
  })
  weatheredRoof(16.325,15.147,16.46)
 })
 at(-4.776,8.477,0,()=>{
  const dark=0x572f20,paint=0x834028
  B(0,.042,.59,7.718,.135,3.16,0x2b2722)
  for(let j=-3;j<=3;j++){
   let x=j*1.042
   if(!j){
    B(0,.139,.561,1.02,.167,2.876,0x162728)
    B(0,.271,.561,.861,.159,.186,0x41332d)
    continue
   }
   B(x,.214,.568,1.033,.237,2.884,paint)
   B(x,.346,1.205,.829,.074,1.921,0x31403b,3,.26)
   B(x,.394,2.719,.794,.067,.084,paint)
   B(x,.39,.719,.801,.096,.348,0x954932)
   B(x,.43,1.737,.045,.089,.293,0xc8ab6b,6)
  }
  for(let s of duo){
   B(4.412*s,.396,.083,1.423,.941,3.421,0xbab5a9)
   B(3.817*s,.224,.419,.251,.554,3.134,dark)
  }
  // 三道浅踏步从门口的平台向两侧逐级展宽。
  for(let j=0;j<3;j++)B(0,1.893-j*.256,.192*j,9.638-j*.422,3.782-j*.512,.192,j%2?0xbfb7ab:0xd1c7ba,stone)
  B(0,1.958,3.744,9.775,3.796,.31,0xf0eadc,cornice)
  B(0,1.944,4.054,9.751,3.693,.277,0x237454,cornice)
  B(0,1.989,4.331,9.783,3.789,.081,0xc8c6bc,cornice)
  B(0,3.865,3.987,9.74,.111,.28,0x1b8059)
  at(-.461,.352,.853,()=>{
   B(0,.481,.576,.149,1.012,2.846,dark)
   B(-.045,.481,1.196,.142,.786,1.895,0x273e3b)
  })
 })
}
// 海棠的枝条从门边伸出，浅色的花只在春季显示。
function boYuanBlossoms(){
 reserve(57.83,-326.438,5.81,5.185)
 rect(57.419,-326.631,7.79,4.214,'#78954a',0,.36)
 at(58.528,-326.596,0,()=>{
  const growth=crownRoot(.26,0,2.833,.667)
  B(0,0,0,.565,.559,3.81,0x604636)
  for(let j=0;j<6;j++){
   let a=j*2.253,dx=sin(a)*1.71,dz=cos(a)*1.52,y=3.68+(j*7%5)*.681
   overheadBar(0,0,1.864,dx,dz,y,.219,0x6c4a32)
   const start=boxes.length
   twigFork(dx,dz,y,H-a,.923,.084,true)
   B(dx,dz,y-.228,2.37,2.059,1.236,0xe7e9d8,leaf,.634)
   for(let k=-1;k<=1;k++){
    let u=dx+.96*k,v=dz+.731*cos(a+k),b=y+(k===0?1.08:.566)
    B(u,v,b,1.225,1.224,.92,0xffffff,leaf,j%3?.617:.881)
    B(u+.564,v+.438,b-.13,.614,.749,.71,0xfff7f7,leaf,.594)
   }
   crownTips(growth,start,[dx,dz,y])
  }
  for(let j=-1;j<=1;j++)bush(j*1.517,-1.21,1.741)
 })
}

// 清荫路一侧的浅墙和棕榈。南立面的开间据屋顶可见的短肋推定。
function physicsAnnex(){
 const face=0xe1ded4,base=0x9a9a91,lintel=0xf4f1e6,ash=0xb4b5af
 const w=25.78,d=18.01,f=3.773,h=15.722
 cover(0,0,w,d)
 B(0,0,0,w+.103,d+.094,1.01,base,stone)
 B(0,0,1,w,d,h-1,face)
 B(0,0,.963,w+.179,d+.183,.118,0xbbb8af,6)
 function opening(x,y,width,height,k){
  B(x,.045,y-.061,width+.18,.165,height+.119,0xb4b7b0)
  B(x,.131,y,width,.086,height,k%3?0x3a505b:0x46585e,sash,((7*k+1)%19)*.054)
  B(x,.112,y-.096,width+.32,.356,.124,ash,6)
 }
 function condenserStack(x,isNorth){
  let col=0xd9d9cc
  B(x-.753,.176,.27,.097,.119,14.932,0xc4bfb1,6)
  for(let k=0;k<4;k++){
   let y=.36+k*f+(isNorth?.18:0)
   B(x,.396,y,1.141,.698,.818,k%2?col:0xc9cdcb,condenser)
   B(x,.43,y-.126,1.323,.85,.129,0x7a7e78,6)
   B(x-.651,.24,y+.13,.363,.11,.079,col,6)
  }
 }
 edges(w,d,(len,i)=>{
  if(i===3){
   // 清荫路西侧看过来，宽实墙只开一列窄窗。
   for(let k=0;k<4;k++)opening(.816,k*f+1.459,1.473,2.061,k+7)
   condenserStack(-5.779,false)
  }else if(i===1){
   for(let k=0;k<4;k++)for(let a of [-4.682,1.269])opening(a,k*f+1.574,1.655,1.948,k+i)
   B(5.02,.085,.36,1.681,.261,1.783,0x606b68,screenWall)
  }else{
   for(let j=-3;j<=3;j++){
    let x=j*3.474
    for(let k=0;k<4;k++){
     if(!k&&!j&&!i)continue
     let y=1.417+k*f
     opening(x,y,2.694,2.065,k+j+3+i)
     if(!k&&(i||abs(j)>1))B(x,.244,y-.004,2.76,.105,2.127,0x8f968d,52)
    }
   }
   if(i===2)for(let a of [-5.21,8.69])condenserStack(a,true)
  }
  for(let t of duo){
   let x=(len/2-(i%2?.741:.46))*t
   B(x,.147,.214,.132,.171,h-.513,0xc3c3b9,6)
   B(x,.133,h-.642,.366,.267,.428,0xa6aaa7,6)
   for(let k=0;k<4;k++)B(x,.155,1.88+k*f,.219,.218,.08,0x8d928c)
  }
 })
 // 门廊收在第一层的窗楣下，屋面和两道短檐各自收边。
 at(0,d*.5,0,()=>{
  B(0,.734,0,5.013,1.59,.427,0xb5b6b1,stone)
  at(0,1.509,0,()=>steps(5.016,1.316,.43,3,0xb8b6ad))
  B(0,.162,.423,4.378,.453,3.349,0x656e6f,stone)
  at(0,.417,0,()=>gateGlass(3.697,3.151,.159,0x2b4249,0xcccdc3),.438)
  for(let t of duo){
   B(t*2.358,.567,.37,.449,1.226,3.381,0xc1c3bd,stone)
   B(t*1.671,1.1,3.651,.338,2.251,.096,0x43494b)
  }
  B(0,1.167,3.743,5.895,2.739,.215,lintel,6)
  B(0,1.213,3.956,5.94,2.662,.095,0x626c73,6)
  B(0,1.82,3.637,.927,.261,.115,0xfff2dc,4)
  B(2.977,.094,1.424,.968,.188,.551,0x5b706f,6)
  B(2.978,.194,1.717,.687,.036,.073,0xf3ece0)
  B(2.871,.191,1.576,.483,.032,.052,0xcdcdbe)
 })
 B(0,0,h-.458,w+.316,d+.327,.226,0xc0c1bb,6)
 B(0,0,h-.24,w+1.124,d+1.14,.313,lintel,6)
 B(0,0,h+.066,w+1.154,d+1.17,.117,0x8d938f,6)
 B(0,0,h+.174,w+.721,d+.815,.146,0x5c6264,roofFelt)
 B(0,-4.18,h+.311,w+.151,9.654,.258,0x65696b,roofFelt)
 B(0,.566,h+.564,w+.307,.386,.12,0x888d89,6)
 for(let j=0;j<8;j++){
  let x=(j-3.5)*3.476
  B(x,6.981,h+.302,.269,4.32,.314,0x464c4d,6)
  B(x,6.981,h+.612,.306,4.463,.077,0x939591,6)
 }
 for(let s of duo){
  B(s*10.93,-6.831,h+.56,1.041,1.017,.751,0x92938e,6)
  B(s*10.93,-6.831,h+1.294,1.244,1.253,.154,0x555959,6)
 }
 for(let [z,hh,a] of [[4.27,4.61,.418],[-2.271,5.531,1.59]]){
  at(-15.12,z,0,()=>labPalm(hh,a));soft(-15.12,z,2.23,2.23,.21,1.25)
  bush(-14.628,z+1.254,1.224,0x698544)
 }
 B(-13.756,0,0,.698,17.999,.054,0xb0afa4,stone)
 for(let z of [-5.647,8.185])B(-13.733,z,.048,.387,.863,.061,0x585f57,screenWall)
 for(let s of duo){
  bush(s*10.678,10.028,1.566,0x6b9247)
  bush(s*9.253,10.14,1.211,0x83a553)
 }
}

// 清荫路西侧，体操房和后面的小瓦房之间留出一道窄巷。
function campusGym(){
 const plaster=0xeae8dc,trim=0xf1efe5,base=0xadaea4,shade=0x6e716b,frame=0x55554e
 function tiled(w,d,y,rise,n,tile,c){
  B(0,0,y-.16,w+.54,d+.6,.199,c,6)
  let run=(d+1.1)*.5/n,dy=rise/n
  for(let j=0;j<n;j++){
   let half=d*.5+.55-run*(j+.5)
   B(0,0,y+dy*j,w-.064,min(d-.042,2*half),dy+.025,c)
   for(let s of duo)B(0,s*half,y+dy*j+.027,w+.847,run+.135,dy+.119,tile,pantile,1)
  }
  B(0,0,y+rise+.09,w+.921,.668,.227,tint(tile,.87),5)
  for(let s of duo)B(0,s*(d*.5+.387),y-.085,w+.751,.192,.16,shade,6)
 }
 function plankDoor(x0,w,h,color,metal=0x86735d){
  B(x0,.077,.026,w+.306,.229,h+.209,0x756e61,stone)
  for(let t of duo){
   let x=x0+t*w*.25
   B(x,.132,.138,w/2-.038,.176,h-.036,tint(color,t<0?.97:1))
   B(x,.222,.232,w/2-.227,.074,h-.354,tint(color,.929))
   for(let j=1;j<=2;j++)B(x,.255,j*h*.324+.09,w/2-.127,.063,.094,color)
   B(x0+t*.105,.285,1.102,.063,.104,.237,metal,6)
  }
  B(x0,.244,.01,w+.538,.664,.139,base,stone)
 }
 function highWindow(x,y,k){
  B(x,.057,y-.102,2.744,.181,2.492,0xa3a396)
  B(x,.107,y,2.527,.135,2.288,0x364245,28,k)
  for(let n of [-1,0,1])B(x+n*.624,.18,y,.061,.044,2.296,frame)
  B(x,.167,y+1.533,2.528,.091,.081,frame)
  B(x,.143,y-.17,2.955,.472,.156,0xd5d2c5,6)
 }
 cover(0,0,27.36,18.68)
 B(0,0,0,27.36,18.68,6.611,plaster)
 B(0,0,.014,27.424,18.754,.545,base,stone)
 for(let t of duo)at(0,t*9.34,t<0?PI:0,()=>{
  for(let s of duo){
   for(let j=0;j<3;j++){
    let x=s*(4.047+3.817*j)
    highWindow(x,3.495,j===1?.617:.316)
    B(x+s*1.867,.099,.391,.41,.322,6.1,trim)
   }
   B(2.145*s,.104,.422,.419,.337,6.023,trim)
   B(9.339*s,.266,.221,.12,.194,6.317,0x85847a)
   for(let y of [.91,3.274,5.97])B(9.339*s,.268,y,.161,.227,.07,0x646a62)
  }
  B(0,.14,6.082,27.582,.435,.237,trim,6)
  if(t<0)return
  plankDoor(0,1.989,2.63,0x767b74,0xc3c5b5)
  B(0,.081,2.86,2.038,.226,.759,0x4f5b58,28,.197)
  for(let s of duo){
   B(s*1.364,.203,.065,.412,.495,3.837,trim)
   B(s*1.364,.263,3.591,.511,.674,.252,base)
   B(s*4.583,.536,.024,3.503,1.22,.231,0xb6b4a9,stone)
   for(let j of [-1,1]){
    let x=s*4.583+j*.734
    for(let y of [.273,1.169])B(x,.554,y,1.245,.672,.817,0xe9e5dc,condenser)
    for(let d of [-1,1])B(x+d*.507,.55,1.073,.085,.756,.135,0x7b7368)
   }
   B(s*6.256,.37,.241,.089,.16,2.201,0xd7d3c8)
   B(s*5.91,.394,2.358,.779,.211,.143,0xddd9cc)
  }
  B(0,.517,3.797,3.62,1.243,.233,0xb5b3a6,stone)
  B(0,.523,4.003,3.776,1.352,.147,0xd5d4c9,6)
  B(0,.322,3.426,.829,.233,.13,0xe3d7a5,bulb)
  for(let [x,z,w,h] of [[-8.17,.752,2.309,1.062],[7.542,.54,1.662,.798]]){
   B(x,z,.021,w,.918,h,0x4b7264)
   B(x,z+.008,h-.108,w-.202,.776,.249,0x547c6a)
   for(let s of duo)B(x+s*w*.284,z+.477,.056,.055,.032,h-.058,0x6f9281)
  }
 })
 at(13.68,0,H,()=>{
  plankDoor(-.22,2.213,2.64,0xb98743,0x574936)
  B(-.22,.116,2.81,2.579,.337,.214,0xd1cfc4,stone)
 })
 tiled(27.36,18.68,6.591,2.764,10,0x69645e,plaster)
 at(-.423,-19.936,0,()=>{
  cover(0,0,23.19,11.12)
  B(0,0,0,23.19,11.12,5.124,0xe1dfd2)
  B(0,0,0,23.301,11.196,.452,0xa6a599,stone)
  at(11.595,0,H,()=>{
   plankDoor(.73,1.71,2.375,0x654331)
   B(.73,.198,2.673,2.601,.658,.167,0xa8a597,stone)
  })
  for(let s of duo)at(0,s*5.563,s<0?PI:0,()=>{
   for(let x of [-8.936,-5.395,-1.813,1.813,5.395,8.936]){
    B(x,.051,2.24,2.206,.208,1.883,0x47514e,28,.27)
    B(x,.163,2.208,.124,.146,1.956,0x767870)
    B(x,.145,2.065,2.498,.338,.164,0xbfbdb3,6)
   }
  })
  tiled(23.19,11.12,5.097,1.898,8,0x5c5d59,0xe4e2d6)
 })
}

// East refectory group. The orange belt courses, split strip windows and
// projecting glazed dining bay follow the renovation photographs.
function dongDining(id,name){
 const five=id==='e5',seven=id==='e7',four=id==='e4'
 const milk=0xf0eee7,clay=0xdd8659,apricot=0xe7a16f,gray=0x919392,tile=0xf2f1ed
 const glass=0x3d5558,stair=0x415c60,frame=0x727777
 const w=four?19.7:five?18.4:17.6,d=four?27:five?26:27.5,h=five?10:12.57
 const step=five?4.56:4.2,m=seven?-1:1
 cover(0,-.8,w,d)
 // Kitchens in the back, the long walls facing the lanes.
 at(0,-2.17,0,()=>{
  eastHallShell(id,w,d,h)
  edges(w,d-3,(l,j)=>{
   if(j===0)return
   let side=j%2
   let n=side?5:4
   for(let k=0;k<(five?2:3);k++){
    let y=k*step
    B(0,.097,y+3.83,l+.43,.39,.34,five?tile:clay,6)
    lineOf(n,l-1.1,(x,u,i)=>{
     let kitchen=i===(j===1?0:n-1)
     if(k===0&&side){
      if(!kitchen&&j===3)acUnits(x+1.46,.43,1.17,five?2:3,step)
      return
     }
     let sz=kitchen?1.23:k===2?1.7:2.42
     B(x,.07,y+1.27+(kitchen?.64:0),u*(kitchen?.48:k===2?.53:.77),.24,sz,glass,kitchen?screenWall:sash,((i*5+k*2)%9)*.106)
    })
   }
  })
  // 交付照中厨房上方分列着两组三连排气井。井口上方有深色矮盖，
  // 南侧连接楼的蓝色风机通过灰色管道接入屋面。
  const plane=h+(five?.275:.982)
  if(five){
   terrace(w+.17,d-2.87,h,tile,0x525655,0,roofFelt)
   B(4.127,-2.795,h+.207,5.413,6.618,2.755,0xe4e0d7,stone)
   B(4.127,-2.795,h+2.921,5.59,6.847,.201,0x666761,6)
   for(let x of [2.924,5.264])B(x,.586,h+1.356,1.663,.143,.933,0x48535a,screenWall)
   B(4.175,-7.643,h+.237,1.356,3.531,.772,0xbcbeba,6)
   B(.371,-4.438,h+.238,2.341,1.111,.879,0xc4c5bc,6)
   B(-1.317,-4.438,h+.221,1.09,1.378,1.299,0x4081a2,screenWall)
   for(let s of duo)B(-1.316,-4.438+s*.691,h+.234,1.17,.079,1.318,0x286483,6)
  }else{
   terrace(w+.24,d-2.81,h,milk,0x606160)
   B(0,0,h+.45,w+.34,d-2.64,.52,clay,6)
   B(0,0,h+.917,w-1.14,d-4.08,.13,0x565b5c,roofFelt)
  }
  if(seven){
   for(let s of duo)for(let j=0;j<3;j++){
    const x=s*3.287,z=-1.241+j*1.73
    B(x,z,plane,1.33,1.429,3.177,0xeae9df,stone)
    B(x,z,plane+3.133,1.412,1.511,.161,0xcacbc5,6)
    B(x,z,plane+3.281,1.036,1.068,.128,0x515959,screenWall)
    for(let i of duo)B(x+i*.493,z,plane+3.404,.093,1.134,.246,0x929898)
    B(x,z,plane+3.642,1.131,1.192,.098,0xb2b4ad,6)
   }
   B(.481,-6.026,plane,5.585,2.427,2.272,milk,stone)
   B(.468,-6.047,plane+2.238,5.823,2.583,.143,0x6f7372,6)
   for(let x of [-2.216,3.085])B(x,-3.184,plane,1.21,4.56,.77,0xb5babe,6)
   B(-4.726,-8.565,plane,3.171,3.732,2.279,tile,stone)
   B(-4.718,-8.528,plane+2.231,3.397,3.922,.184,0x737570,6)
   B(-6.338,-8.475,plane+.246,.132,1.907,1.889,0xcbccc3,stone)
   B(-6.417,-8.464,plane+1.789,.052,1.501,.299,0x565e62,screenWall)
  }else if(four){
   for(let i=0;i<3;i++){
    B(-w*.25,-7+i*3,plane,2.74,2.06,.99,0xdbd9cd,stone)
    B(-w*.25,-7+i*3,plane+.93,2.52,1.88,.23,0x6c7674,screenWall)
   }
   B(-w*.25,-3.818,plane+.281,.837,8.217,.51,0xa9afb1,6)
   B(4.361,-5.458,plane,4.264,5.342,2.038,tile,stone)
   B(4.352,-5.455,plane+2.023,4.427,5.498,.177,0x82817b,6)
   B(4.382,-2.736,plane+.761,2.919,.138,.836,0x566562,screenWall)
  }
 })
 // At the entrance the glazing is set back under the dining room above.
 const front=(d-3)/2-2.17
 eastStudentDining(id,w,front)
 at(0,front,0,()=>{
  let x=m*(w*.5-3.95),other=-m*3.91
  // 东立面保留变深的临窗一跨和上面的角窗。
  const bay=w-7.79,clear=bay-.489
  B(other,1.78,3.767,bay,3.62,h-3.767,milk,stone)
  B(other,1.81,0,w-7.67,3.67,.418,clay,stone)
  B(other,1.777,.417,bay,3.581,.048,five?0xa8a69e:four?0xbfc0bc:0xb1aba2,69)
  B(other,3.535,.397,w-7.67,.222,.566,clay,stone)
  B(other,3.551,.956,bay,.239,.185,milk,stone)
  for(let s of duo)B(other+s*(bay*.5-.126),1.787,.393,.252,3.633,3.392,milk,stone)
  B(other,3.644,step+1.17,w-8.27,.23,1.53,glass,sash,.811)
  B(other,3.648,step+3.07,w-8.27,.24,.69,glass,curtain,.18)
  B(other+m*.35,3.74,step+1.11,.37,.39,2.75,milk,stone)
  for(let k of [0,step])B(other,3.68,k+3.8,w-7.51,.44,.31,clay,6)
  at(other,0,0,()=>{
   const edge=0xa3a9a7,lip=0x818c8f
   // 保留上下两道横档，在窗洞两端各留一小格反光玻璃，中央空出室内视线。
   B(0,3.649,1.092,clear+.15,.248,.097,lip,cornice)
   B(0,3.644,3.264,clear+.131,.218,.502,glass,curtain,.16)
   B(0,3.697,3.191,clear+.188,.231,.085,edge)
   B(0,3.651,2.694,clear+.043,.121,.056,edge)
   B(0,3.647,1.176,clear+.025,.113,.096,0x5a7176,curtain,.378)
   for(let j=-3;j<=3;j++){
    const u=j*clear/6
    B(u,3.674,1.147,j===0?.138:.078,.137,2.111,edge)
    if(j%2===0)B(u-.035,3.751,1.184,.029,.021,1.931,0xd1d5c9)
   }
   for(let s of duo){
    const u=s*(clear*.5-.152)
    B(u,3.652,1.202,.29,.116,2.035,glass,curtain,.325)
    B(u-.122*s,3.691,1.14,.071,.135,2.119,lip)
   }
  })
  at(x,.23,0,()=>{
   eastHallDoors(id)
   at(0,.53,0,()=>steps(7.29,4.29,.42,4))
   B(m*3.43,2.97,.15,.86,1.31,4.14,milk,stone)
   if(four){
    // 四食堂窗台和门厅不齐平。窄角窗向前跨过门洞，浅色门楣再往内收。
    const metal=0x585d5d,trim=0x858989,sh=0x364345,blue=0x395357
    B(-.068,1.897,3.828,8.007,4.124,.574,0xe6e8e1,6)
    B(-.068,1.944,4.356,7.966,4.113,.191,0xc8cdcb,stone)
    B(.849,1.827,4.464,5.392,3.612,3.468,blue,curtain,.63)
    B(.881,3.656,4.371,5.57,.213,1.001,tile,6)
    B(.921,1.761,7.867,5.785,4.134,.233,clay,6)
    B(.873,3.722,5.346,5.769,.197,.083,trim)
    B(.893,3.697,7.592,5.668,.164,.24,sh)
    for(let i=0;i<4;i++){
     const ax=-1.779+1.768*i
     B(ax,3.707,5.386,.093,.171,2.314,metal)
     if(i===3)continue
     B(ax+.89,3.672,7.074,1.744,.121,.079,metal)
     if(i!==2){
      B(ax+.886,3.647,5.468,1.596,.091,.27,0x61736e)
      B(ax+.884,3.716,5.746,1.624,.139,.081,0xa88a6b,6)
      B(ax+.912,3.665,6.769,.032,.048,.351,0x776d57)
      B(ax+.912,3.696,6.637,.181,.109,.151,0xf4ddae,bulb,.67)
     }
    }
    B(3.563,3.468,4.344,.551,.597,3.702,tile,6)
    B(-2.717,2.52,3.916,2.733,4.711,.575,tile,6)
    B(-2.721,2.56,4.464,2.638,4.541,3.47,0x354648,curtain,.793)
    B(-2.727,2.498,7.928,2.889,4.967,.239,clay,6)
    B(-2.712,2.497,8.156,2.826,4.944,.105,apricot,6)
    for(let a of [-4.013,-2.722,-1.431])B(a,4.848,4.462,.102,.143,3.463,metal)
    for(let y of [4.525,5.351,7.075,7.833]){
     B(-2.712,4.848,y,2.607,.154,.096,metal)
     for(let s of duo)B(-2.721+s*1.289,4.184,y,.163,1.369,.098,metal)
    }
    for(let s of duo){
     B(-2.721+s*1.299,4.103,4.449,.132,.083,3.529,metal)
     B(-2.719+s*.614,4.802,4.595,1.108,.121,.717,0x495655,curtain,.353)
    }
    B(-2.712,4.822,5.409,2.461,.119,.066,0x9f8c77)
    B(-.051,1.641,8.143,8.025,3.683,.412,tile,6)
    // 下方的深门厅在照片里是阴影里的双排玻璃门，门边灰墙比楼上浅砖低半级。
    B(-.023,.308,3.634,6.287,.155,.153,sh,curtain,.218)
    B(-.015,.546,3.726,6.426,.74,.113,metal,6)
    for(let s of duo){
     B(s*3.088,.418,.404,.376,.845,3.411,0xaaa9a2,stone)
     B(s*3.096,.561,.406,.448,.751,.513,0x8f9089,stone)
     B(s*3.11,1.793,3.652,.352,2.813,.178,0xd7d8d3,6)
     B(s*1.388,2.113,3.764,.399,.452,.084,0xf6ddab,bulb,.631)
     B(s*2.158,.457,.449,1.346,.103,2.023,0x334746,curtain,.39)
     B(s*2.145,.502,1.669,1.315,.121,.171,0xe0d5be)
    }
    B(-.021,.474,.44,2.725,.056,.043,metal)
    B(-.022,.489,3.633,2.789,.076,.113,trim)
    for(let i=-2;i<=2;i++){
     B(i*1.058,.437,3.626,.061,.15,.169,metal)
     if(i)B(i*1.546,3.513,3.725,.119,.165,.118,0xf3e4b9,bulb,.58)
    }
    B(3.418,2.981,.014,.888,1.347,.654,0x9c9e98,stone)
    B(3.42,2.983,.646,.922,1.382,.097,0xbdbcb4,6)
   }else if(seven){
    B(0,1.783,4.004,8.098,4.261,.479,milk,6)
    B(0,1.71,4.464,7.659,3.716,3.733,glass,curtain,.536)
    B(0,3.616,4.434,7.748,.196,.886,tile,6)
    B(0,3.62,7.087,7.749,.218,.419,tile,6)
    for(let a of [-3.748,-1.849,.187,2.148,3.704])B(a,3.65,5.311,.185,.237,2.881,frame)
    B(0,1.788,8.128,8.083,4.227,.401,clay,6)
    B(0,1.83,8.516,8.047,4.107,.283,tile,6)
    for(let i of [-2.781,-.871,1.162,2.927]){
     B(i,3.632,6.469,.027,.109,.639,0x6a6556)
     B(i,3.675,6.342,.169,.081,.156,0xf5e6ca,bulb,.58)
     B(i,3.636,5.487,1.467,.167,.085,0x947150,6)
    }
    B(0,3.769,7.421,7.702,.109,.117,0xc1bfb0,6)
    B(0,3.711,5.227,7.689,.197,.091,0xb7b6aa,6)
   }else{
    B(0,1.91,4.1,8.8,5.69,.65,tile,6)
    // 改造报道中的小阳台餐位。窄台前沿保留金属横杆，门楣下退的一面是开窗。
    B(0,1.337,4.75,7.83,3.226,4.4,stair,curtain,.262)
    B(0,2.34,4.689,7.66,4.45,.448,tile,6)
    B(0,2.965,7.365,7.561,.114,.134,0xb4c2ba)
    B(0,2.972,7.526,7.564,.132,.697,0x536865,curtain,.623)
    for(let i=-3;i<=3;i++)B(i*1.217,2.985,5.114,.084,.191,3.937,0x8d9a98)
    B(0,4.423,5.096,7.523,.18,.321,0x617e82,curtain,.868)
    B(0,4.436,5.514,7.615,.095,.068,0x9a9d93,6)
    B(0,4.436,5.829,7.623,.097,.068,0x999b92,6)
    B(0,4.438,6.21,7.667,.163,.13,0xc9bea8,6)
    for(let i of [-3.709,-2.471,-1.235,0,1.235,2.471,3.709])B(i,4.448,5.091,.072,.127,1.222,0xbebdb6)
    for(let s of duo){
     B(s*3.746,3.717,5.139,.174,1.668,3.886,tile,stone)
     B(s*3.748,4.511,5.118,.253,.21,3.919,0x909991,6)
    }
    B(0,3.698,8.891,7.916,1.917,.196,0xe4dfcd,6)
    B(0,4.564,8.959,8.014,.344,.177,clay,6)
    for(let i=-1;i<=1;i++){
     const bx=i*2.389
     B(bx,4.101,5.948,1.971,.422,.108,0xc79764,6)
     for(let s of duo){
      B(bx+s*.704,4.094,5.091,.076,.253,.864,0x625950)
      B(bx+s*.539,3.561,5.559,.47,.461,.085,0x916443,6)
      B(bx+s*.538,3.351,5.611,.47,.106,.408,(i+s)%2?0xd58749:0x717867)
      B(bx+s*.545,3.536,5.1,.237,.237,.509,0x6f6053)
     }
     B(bx,3.846,7.931,.047,.049,.964,0x725a46)
     B(bx,3.847,7.804,.303,.308,.146,0x9d8a69,6)
     B(bx,3.846,7.674,.241,.249,.133,0xf4dbb5,bulb,.763)
    }
   }
  })
  if(!five){
   B(x,1.71,8.59,7.84,3.49,h-8.59,milk,stone)
   if(four){
    // 南侧深色桶窗向前挑，楼顶下方横向的气窗比正立面教室窗矮。
    B(-3.977,3.751,11.144,11.434,.212,.318,clay,6)
    B(-3.927,3.746,9.82,11.541,.196,.114,0xbbb9af,6)
    for(let i=0;i<8;i++){
     const ax=-8.923+i*1.416
     B(ax,3.706,9.935,1.097,.244,.984,0x435758,sash,.191+(i%3)*.22)
     B(ax-.468,3.833,10.137,.036,.046,.701,0xacaca3)
    }
    B(5.83,3.477,9.664,7.742,.231,.112,0xb3b5ac,6)
    for(let i=0;i<5;i++){
     const ax=2.725+i*1.551
     B(ax,3.511,9.762,1.293,.188,1.168,0x3d5156,sash,.168+.243*(i%3))
     if(i%2===0)B(ax+.241,3.624,9.815,.494,.056,.457,0x2e3e40)
    }
    B(5.827,3.537,10.944,7.741,.273,.174,clay,6)
    B(5.827,3.507,11.118,7.712,.186,.527,milk,stone)
    for(let a of [-9.373,-5.792,-2.414]){
     B(a,3.795,.162,.339,.294,8.291,0xebded0,stone)
     B(a,3.764,.132,.427,.538,.798,clay,stone)
    }
    for(let l=0;l<2;l++){
     const sy=step*l
     B(-3.772,3.814,sy+1.057,11.455,.318,.131,0x90938c,6)
     if(l)B(-3.735,3.808,sy+2.743,11.436,.288,.697,0x475d62,curtain,.34+l*.317)
     for(let j=0;j<7;j++)B(-9.225+j*1.802,3.963,sy+(l?2.747:3.201),.094,.096,l?.749:.317,0x9faca8)
     B(-3.731,3.947,sy+3.453,11.678,.478,.124,0xe59463,6)
    }
    B(-9.54,3.974,.135,.117,.144,11.122,0xd8d0bc)
    B(-9.544,3.988,.014,.183,.19,.776,0x84867e)
   }else{
    for(let u of [-7.04,-5.12,-3.22,1.85,3.81])B(u*m,u>0?3.53:3.66,9.65,1.17,.26,1.97,glass,sash,.32)
    acUnits(3.81*m,3.79,8.74,1)
   }
  }
  B(0,1.95,h-.34,w+.31,4.26,.64,clay,6)
  B(0,1.93,h+.28,w+.42,4.44,.19,apricot,6)
  if(four){
   B(w/2-.53,3.769,3.838,1.254,.544,4.942,0x7f4237,stone)
   for(let y of [4.18,7.931])B(w/2-.512,3.786,y,1.371,.817,.132,0x827667,6)
   B(w/2-.53,4.083,4.09,1.15,.46,4.54,0xb53624,6)
   lettering(w/2-.53,4.338,6.37,name,4.47,1.08,0xfff4dc,true,true)
  }else{
   // 入口朝对面公寓，门洞边一圈浅石边和另一侧的深灰窗在门楣内退处碰头。
   const vz=seven?4.103:4.898,sign=seven?0x41545d:0x516e5e
   B(x,vz-.211,3.761,7.779,.374,1.034,0xc4c5bd,6)
   B(x,vz-.039,4.733,7.693,.467,.143,0xb9bcb4,6)
   B(x,vz+.013,3.692,7.342,.467,.117,0xc5c5ba,6)
   wallSign(x,vz,3.81,name,6.391,.938,sign,0xfff5df,true)
   B(x,.576,3.652,6.282,.297,.236,0x354648,curtain,.267)
   B(x,.762,3.61,6.165,.162,.063,0x939b98)
   for(let s of duo){
    B(x+s*3.016,.495,.386,.299,.637,3.59,0x939693,stone)
    B(x+s*2.147,.704,.431,1.347,.112,2.259,0x3e5257,curtain,.323)
    B(x+s*2.147,.756,1.64,1.376,.085,.134,seven?0xc6b495:0x95baa9)
    B(x+s*1.438,.751,.448,.102,.113,3.204,0x7b898b)
    B(x+s*3.247,2.761,3.887,.209,2.774,.237,0xd6d6ce,6)
    B(x+s*1.273,3.522,seven?3.954:4.049,.487,.477,.071,0xffebbb,bulb,.634)
   }
   B(x+.009,1.114,3.882,6.956,1.083,.237,0xc9cabe,6)
  }
 })
 if(four){
  // The dining service places the smaller canteen north of No. 4.
  at(w*.5+2.97,-1.39,0,()=>{
   cover(0,0,6.2,19.4)
   B(0,0,0,6.2,19.4,5.11,0xf2e9da,stone)
   B(0,0,.17,6.31,19.47,.79,clay,stone)
   for(let z of [-7,-2.5,2,6.5])B(3.16,z,1.33,.23,3.42,2.49,glass,sash,.34)
   terrace(6.23,19.61,5.22,clay,gray)
   at(0,9.76,0,()=>gateGlass(4.63,3.32))
   B(0,10.41,3.52,6.18,2.51,.51,tile,6)
   wallSign(0,11.7,3.31,'民族食堂',5.24,1.19,0x327763,0xf0eccc,true)
  })
 }
}

// 校方目录把东区五、七食堂标在同一处。保留手绘图上的三个入口，
// 依屋面轮廓和公寓交付照补两段相连的厨房。中间小路仍可穿行。
function dongDiningCourt(){
 const white=0xebeae1,slate=0x565957,clay=0xde926b,al=0xb2b5af
 // 北侧两间餐厅间的后场，东首留一处凹院。
 at(382.442,-76.228,0,()=>{
  cover(0,0,14.068,4.053)
  B(0,0,0,14.036,4.119,9.771,white,stone)
  B(0,0,.06,14.231,4.136,.789,clay,stone)
  B(0,0,4.196,14.217,4.108,.292,clay,6)
  B(0,0,9.735,14.298,4.31,.404,clay,6)
  B(0,0,10.137,14.089,4.188,.171,slate,roofFelt)
  B(1.558,0,10.303,.784,4.358,.553,al,6)
  B(1.531,-2.018,10.298,.813,.775,3.149,al,6)
  B(1.536,-2.971,13.356,.911,2.709,.608,al,6)
  at(7.017,0,H,()=>{
   B(0,.074,.111,2.114,.21,2.694,0x496066,18)
   B(0,.464,2.82,2.799,1.102,.173,0xaaaaa2,6)
   B(0,.057,6.134,2.383,.153,1.872,0x506067,sash,.424)
  })
  B(-7.088,0,6.315,.144,2.456,1.271,0x64615b,18)
 })
 rect(398.716,-76.284,19.839,3.968,'#abaea6',0,.233)
 reserve(401.623,-76.262,23.845,4.076)
 // 连接楼从五食堂南墙伸向四食堂后场。架空处宽于东西向小路。
 const x=385.98
 at(x,-46,0,()=>{
  B(0,-.377,4.542,3.857,19.013,.398,0x9a9a94,6)
  B(0,-.375,4.931,3.813,19.012,3.722,0xe49366,stone)
  B(0,-.364,8.62,3.988,19.313,.417,clay,6)
  B(0,-.377,9.026,3.939,19.309,.176,slate,roofFelt)
  for(let s of duo){
   B(s*1.874,-.355,9.196,.164,19.346,.236,0x6a706d,6)
   at(s*1.906,-.344,s*H,()=>{
    B(0,.044,5.642,18.803,.151,2.286,white,stone)
    for(let j=0;j<7;j++){
     let u=(j-3)*2.686
     B(u,.156,5.799,1.46,.156,1.773,0x445963,14,.227+.574*(j%2))
     B(u,.196,5.728,1.571,.212,.113,0xc4c3b8,6)
    }
    B(5.967,.222,4.738,.132,.185,4.046,al)
   })
  }
  for(let [z,d] of [[-6.964,5.885],[6.822,5.449]]){
   B(0,z,0,3.767,d,4.563,clay,stone)
   B(0,z,.079,3.881,d+.09,.493,0x838481,stone)
   for(let s of duo)for(let t of duo)B(s*1.887,z+t*1.316,1.787,.157,1.418,1.543,0x3e5558,sash,.311+.422*(s===t))
  }
  B(0,-4.091,1.638,1.771,.127,1.227,0x545d58,18)
  B(0,4.068,1.667,1.949,.144,1.294,0x545d58,18)
  B(-1.129,-.084,9.206,.442,11.78,.45,al,6)
  B(-1.124,-6.343,9.185,1.249,1.664,1.03,0x397d9c,screenWall)
  B(-1.092,5.983,9.213,.547,.882,.572,al,6)
  B(-2.122,5.974,2.247,.451,.51,7.517,al,6)
  B(-1.593,5.961,9.368,1.336,.566,.48,al,6)
  rect(x,-46,5.164,7.724,'#938d84',0,.128)
  reserve(x,-46,5.872,20.859)
  soft(0,-.374,3.838,19.051,0,.72)
 })
 // 后方蓝棚在低檐下；树下只留矮隔挡和一段通往院内的铺地。
 at(380.016,-38.648,0,()=>{
  B(0,0,0,6.192,3.996,3.286,0xe3e7e2,stone)
  B(0,0,3.227,6.624,4.314,.194,0x527286,6)
  B(0,0,3.406,6.603,4.283,.115,0x357eab,6)
  for(let j=-5;j<=5;j++)B(j*.606,0,3.516,.061,4.283,.067,0x639cb8)
  B(-3.151,0,.154,.131,1.01,2.306,0x476069,18)
  B(-3.522,0,2.513,1.059,1.861,.121,0x4f839b,6)
  for(let j of [-2,0,2])B(j,-2.046,1.486,1.127,.119,1.034,0x486574,27,.372)
  cover(0,0,6.356,4.07)
 })
 // 2020 年改造近照里窗边有木凳，拐角处是一根矮灯柱。
 rect(407.782,-56.23,9.348,81.213,'#c8c3b9',0,.519)
 reserve(407.854,-56.091,11.531,82.165)
 for(let [tx,tz] of [[404.12,-18.649],[404.12,-21.869]])at(tx,tz,H,()=>{
  for(let s of duo)B(s*.934,0,.036,.149,.628,.542,0x595a4e,6)
  for(let j=-1;j<=1;j++)B(0,j*.237,.55,2.781,.214,.115,0xb99870)
  for(let s of duo)B(s*.93,-.296,.412,.111,.123,.884,0x5c5d52)
  for(let j=0;j<3;j++)B(0,-.322,.81+j*.194,2.803,.123,.164,0xb6956b)
 })
 dongDiningYard()
}

// 食堂门前的长院。校方航拍里北段树冠连续，四食堂前露出灰色铺地和棕榈。
function dongDiningYard(){
 const save=seed
 const curb=0xbdbcb3,grey=0x767872,metal=0x4a5355
 function bed(x,z,w,d,c=0x777774){
  rect(x,z,w,d,'#b9b9af',0,.147)
  rect(x,z,w-.267,d-.267,'#747555',0,.087)
  for(let s of duo){
   B(x+s*(w*.5-.066),z,.023,.131,d,.147,curb,6)
   B(x,z+s*(d*.5-.066),.026,w-.268,.132,.148,curb,6)
  }
  if(w<2.45){
   for(let j of duo){
    B(x,z+j*d*.321,.021,w-.269,d*.199,.083,c,screenWall)
    B(x+j*w*.32,z,.019,w*.231,d*.443,.092,c,screenWall)
   }
  }
 }
 // 原来窄灯放在车棚内，近景照片中，它离木凳有一个通道的距离。
 at(406.956,-17.678,-.098,()=>{
  B(0,0,.017,.406,.391,.26,0x777772,stone)
  B(0,0,.272,.231,.221,.195,metal,6)
  B(0,0,.446,.141,.141,1.516,metal)
  B(0,0,1.886,.346,.332,.112,metal,6)
  B(0,0,1.98,.286,.273,.299,0xffe9b6,bulb,.816)
  for(let s of duo)for(let v of duo)B(s*.143,v*.136,1.946,.039,.041,.348,metal)
  B(0,0,2.269,.423,.392,.083,metal,6)
  B(0,0,2.352,.259,.248,.041,grey,6)
  soft(0,0,.891,.691)
 })
 rect(406.349,-14.674,12.136,17.717,'#c9c5bc',0,.174)
 rect(399.471,-39.141,16.515,9.276,'#c0bfb7',0,.227)
 rect(404.785,-36.283,11.381,7.679,'#c7c5b9',0,.214)
 rect(404.556,-25.031,6.074,21.089,'#ccc8bd',0,.169)
 rect(405.372,-71.945,6.543,43.452,'#cbc6bd',0,.308)
 // 石板只在贴门侧有窄拼缝，道心保持整块灰铺地。
 for(let [z,len,x] of [[-71.624,36.558,403.318],[-23.535,21.017,404.429]]){
  rect(x,z,.124,len,'#afa99e')
  rect(x+2.781,z,.126,len,'#b4b1a7')
  for(let i=0;i<floor(len/2.491);i++)rect(x+1.39,z-len/2+1.09+i*2.491,2.769,.087,'#b9b6aa')
 }
 // 南端沿东边四个树穴，给海外 3 留出西侧墙脚。
 seed=46116
 for(let i=0;i<4;i++){
  const z=-9.879-i*6.848
  bed(418.231,z,1.236,1.429)
  tree(418.231,z,5.034+.554*sin(i*2.41),.26+i*.146,{crown:.918,trunk:.727})
 }
 for(let [x,z,h,v] of [[404.922,-14.172,5.424,.648],[404.461,-8.437,4.771,-.323]]){
  bed(x,z,1.914,2.211)
  treeCount++
  busy.push([x,z,.793])
  soft(x,z,3.076,3.148,0,1.233)
  at(x,z,0,()=>labPalm(h,v))
 }
 for(let [i,z] of [-53.739,-60.023,-66.012,-73.851,-78.549,-86.667,-94.211].entries()){
  const x=410.846+.147*cos(4.718*i)
  bed(x,z,1.827,1.937)
  tree(x,z,12.381+.987*sin(i*2.281),.191+.316*(.5+.5*sin(i*1.613)),{crown:.843,trunk:.461})
 }
 reserve(409.715,-12.168,5.286,14.304)
 seed=save
 // 北角近小路处一辆深蓝色小面包车。玻璃、后侧封板和车身分开做。
 at(398.641,-40.439,-.116,()=>{
  const indigo=0x3d5870,edge=0x263948,window=0x2a393a
  soft(.013,0,4.667,2.152,0,1.195)
  B(.003,0,.279,4.083,1.617,.412,edge,6)
  B(.037,0,.613,4.153,1.736,.448,indigo,stone)
  B(-.716,0,1.014,2.659,1.746,.919,indigo)
  B(.771,0,1.02,1.839,1.625,.789,window,curtain,.146)
  B(-.247,0,1.762,3.611,1.725,.181,indigo,6)
  B(1.891,0,1.021,.447,1.621,.12,indigo,6)
  B(1.722,0,1.13,.146,1.624,.311,window)
  B(1.641,0,1.46,.144,1.626,.189,window)
  B(1.579,0,1.651,.13,1.646,.146,window)
  B(2.112,0,.723,.139,.867,.231,0x283644,screenWall)
  for(let s of duo){
   const z=s*.835
   for(let x of [-1.271,1.296]){
    B(x,z,.028,.495,.207,.617,0x22282a)
    B(x,z,.104,.636,.216,.447,0x252a2c)
    B(x,z+s*.106,.184,.332,.051,.291,0xb6b7b0,6)
   }
   B(-.734,s*.876,1.089,2.159,.051,.613,0x46627d,stone)
   B(-.736,s*.914,.948,2.336,.071,.064,0x9daad1)
   B(.653,z,1.028,.104,.132,.81,indigo)
   B(1.554,z,1.005,.106,.107,.734,indigo)
   B(.709,s*.891,.983,.198,.081,.061,edge,6)
   B(1.477,s*.964,1.081,.234,.318,.156,0x282c31)
   B(2.137,s*.619,.712,.136,.339,.188,0xeee9c6)
   B(-2.066,s*.731,.84,.116,.182,.39,0xb44731)
  }
  B(-2.058,0,1.261,.12,1.291,.493,window)
  B(-2.134,0,1.182,.061,.089,.62,indigo)
  B(2.125,0,.417,.149,1.712,.176,0x9facae,6)
  B(-2.078,0,.444,.148,1.676,.153,edge,6)
 })
}

// 保留原自行车位的抽样顺序，不再让与现场不符的蓝色棚顶穿过灯柱。
function dongDiningCycles(){
 const rack=pick([0x878f85,0x788e8c,0x808e96])
 const stations=7
 for(let i=0;i<stations;i++){
  const z=-7.175-1.351*i
  if(ran()<.19)continue
  const c=pick([0xb4803f,0x49867e,0x984f34,0x62656c])
  parkedCycle(408.456+.11*sin(i),z,.183+.117*cos(1.52*i),c,i===1||i===4)
 }
 for(let s of [-1,0,1])B(409.582,-11.246+s*4.561,.033,.086,.084,.526,rack)
 B(409.579,-11.241,.519,.091,9.203,.098,rack,6)
}

function westSchoolGate(){
 const brickWall=0x8d9196,brickDark=0x767a80,brickTrim=0xa6aaaf,roofSlate=0x6b7076
 const stoneMain=0xd9d4ca,stoneLight=0xe4dfd3,stoneDark=0x988d85,stoneGroove=0x807972
 const ironDark=0x262a2f,ironTrim=0x3a4048,glassWin=0x385566,aluFrame=0xbcc2c6
 const umbBlue=0x9a3730,umbWhite=0xc0543e,coneRed=0xc93d34

 // 地面树障覆盖：按左右实体分区，严格避让中间 |x|<3.1 车行通道
 cover(-11.0,-0.65,3.96,3.66)
 cover(-8.451,2.906,1.11,1.108)
 cover(-5.70,-0.15,5.16,4.76)
 cover(5.70,0.05,5.16,4.96)
 cover(10.55,0.45,4.86,3.86)

 function stonePillar(px,pz,shaftW,totalH,hasLamp){
  const baseW=shaftW+.30,capW=shaftW+.34,baseH=.68,capH=.76,shaftH=totalH-baseH-capH
  // 下部阶梯石基座
  B(px,pz,0,baseW,baseW,.52,stoneDark,stone)
  B(px,pz,.52,shaftW+.16,shaftW+.16,.16,stoneGroove,cornice)
  // 柱身主体与水平分层凹缝线条
  B(px,pz,baseH,shaftW,shaftW,shaftH,stoneMain,stone)
  const layers=hasLamp?7:6,stepY=shaftH/layers
  for(let i=1;i<layers;i++){
   B(px,pz,baseH+i*stepY-.04,shaftW+.04,shaftW+.04,.07,stoneGroove,stone)
  }
  // 白石立柱上下两排错缝，转到门内仍能看见一道深灰色花带。
  for(let m of duo){
   for(let j=0;j<layers;j++){
    let y=baseH+j*stepY+.018
    for(let k of (j%2?[0]:[-.257,.257])){
     B(px+k*shaftW,pz+m*shaftW*.5,y,.018,.023,stepY-.068,0xa9a396)
     B(px+m*shaftW*.5,pz+k*shaftW,y,.022,.021,stepY-.066,0xb1a99c)
    }
   }
   for(let q=-4;q<=4;q++){
    let w=shaftW*.099
    B(px+q*w,pz+m*shaftW*.517,totalH-1.054,w*.769,.112,.184,0x686961,6)
    B(px+m*shaftW*.518,pz+q*w,totalH-1.054,.116,w*.768,.184,0x74756d,6)
   }
  }
  B(px,pz,totalH-1.153,shaftW+.133,shaftW+.133,.094,0x6e7068,6)
  B(px,pz,totalH-.877,shaftW+.143,shaftW+.143,.11,0xb1ada0,6)
  // 四角微凸竖向石棱（增强近景立体阴影）
  for(let sx of duo)for(let sz of duo){
   B(px+sx*(shaftW*.5-.08),pz+sz*(shaftW*.5-.08),baseH+.01,.18,.18,shaftH-.02,stoneLight,stone)
  }
  // 顶部叠级古典柱头与可积雪压顶
  const yCap=baseH+shaftH
  B(px,pz,yCap,shaftW+.14,shaftW+.14,.16,stoneGroove,cornice)
  B(px,pz,yCap+.16,shaftW+.06,shaftW+.06,.24,stoneMain,stone)
  B(px,pz,yCap+.40,capW,capW,.23,stoneLight,cornice)
  B(px,pz,yCap+.60,shaftW+.12,shaftW+.12,.16,stoneLight,roof)
  // 居中两根高柱正面顶部小壁灯
  if(hasLamp){
   const zF=pz+shaftW*.5
   B(px,zF+.10,yCap-.16,.08,.22,.08,ironDark)
   B(px,zF+.20,yCap-.20,.30,.24,.08,0x494f56,cornice)
   B(px,zF+.20,yCap-.30,.16,.16,.10,0xfff0c8,bulb,.85)
  }
 }

 // 局部辅助：黑铁艺小门（沿铰链点向校内微敞，不占主通道）
 function ironSmallGate(hx,hz,span,ang){
  at(hx,hz,ang,()=>{
   const gH=2.12
   // 门扇外框与中横梁
   B(span*.5,0,.12,span,.08,.09,ironDark)
   B(span*.5,0,1.02,span,.08,.09,ironDark)
   B(span*.5,0,gH-.08,span,.08,.09,ironDark)
   B(.04,0,.10,.09,.09,gH,ironDark)
   B(span-.04,0,.10,.09,.09,gH,ironDark)
   // 竖向铁艺栏杆与阶梯微拱顶饰
   const bars=6
   for(let i=1;i<bars;i++){
    const bx=span*i/bars,arch=sin(PI*i/bars)*.28
    B(bx,0,.18,.045,.045,gH-.22+arch,ironTrim)
    B(bx,0,gH-.02+arch,.08,.06,.09,0x555c64)
   }
   // 中央圆形铁艺饰徽
   B(span*.5,0,1.26,.34,.09,.34,ironDark)
   B(span*.5,.02,1.34,.18,.07,.18,0xc4a259)
  })
 }

 // 局部辅助：蓝白相间保安遮阳伞（八角阶梯伞面，无共面穿插）
 function sunUmbrella(ux,uz,r,h){
  B(ux,uz,0,.52,.52,.10,0x5a6068,cornice)
  B(ux,uz,.10,.08,.08,h-.16,0x9aa1a8)
  for(let i=0;i<8;i++){
   const ang=i*PI/4,col=i%2===0?umbBlue:umbWhite,eps=(i%2)*.006
   at(ux,uz,ang,()=>{
    B(0,r*.92,h-.54+eps,r*.72,.08,.20-eps*2,umbBlue)
    B(0,r*.64,h-.35+eps,r*.56,r*.44,.13-eps*2,col,cornice)
    B(0,r*.32,h-.22+eps,r*.30,r*.30,.12-eps*2,col,cornice)
   })
  }
  B(ux,uz,h-.10,r*.40,r*.40,.10,umbBlue,roof)
  B(ux,uz,h,.12,.12,.09,0xd8dce0,roof)
 }

 // 局部辅助：开合收起到左侧的电动伸缩门（深铁色配银灰剪叉）
 function foldedGate(x0,x1,zPos,nBays){
  const headW=.46,tailW=.14,bodyX0=x0+tailW,bodyX1=x1-headW
  // 地面金属滑轨（仅位于收起段内）
  B((x0+x1)*.5,zPos,0,x1-x0,.48,.04,0x7d838a)
  // 尾端固定立柱
  B(x0+tailW*.5,zPos,.04,tailW,.48,1.52,ironDark)
  // 收起状态的折叠剪叉门体
  const step=(bodyX1-bodyX0)/nBays
  for(let i=0;i<=nBays;i++){
   const bx=bodyX0+i*step
   for(let s of duo)B(bx,zPos+s*.20,.06,.055,.055,1.48,0x495058)
   B(bx,zPos,1.50,.06,.48,.07,0xbcc3ca)
   B(bx,zPos,.04,.07,.50,.12,ironDark)
   if(i<nBays){
    const xm=bx+step*.5,eps=(i%2)*.005
    for(let s of duo){
     B(xm,zPos+s*.19,.36+eps,step*.92,.045,.07,0x8d959e)
     for(let t of duo)overheadBar(bx,zPos+s*.19,.842+.493*t,bx+step,zPos+s*.19,.842-.493*t,.055,0x9da3a5)
     B(xm,zPos+s*.19,1.18+eps,step*.92,.045,.07,0x8d959e)
    }
   }
  }
  // 机头驱动箱（朝 +x 面向中央通道，红灯条与银色饰框）
  const hx=x1-headW*.5
  B(hx,zPos,.04,headW,.52,.14,0x23272c)
  B(hx,zPos,.18,headW,.50,1.26,ironTrim,cornice)
  B(hx,zPos,.34,headW+.03,.34,.96,0xcbd1d8)
  B(x1-.02,zPos,.42,.05,.24,.82,coneRed)
  B(hx,zPos,1.44,headW+.04,.52,.18,0x1d2228,roof)
  B(hx,zPos+.27,1.49,headW-.10,.03,.08,0xff6b4a,bulb,.85)
 }

 // 后段及右侧实体灰砖房体（无缝拼合无重叠）
 B(-11.00,-1.28,0,3.90,2.34,.46,brickDark,stone)
 B(-11.00,-1.28,.46,3.90,2.34,2.86,brickWall,fired)
 B(-9.65,.495,0,1.20,1.21,.46,brickDark,stone)
 B(-9.65,.495,.46,1.20,1.21,2.86,brickWall,fired)
 // 前左半敞开凹廊门廊：角柱、矮灰砖裙墙与三道金属横栏杆
 B(-12.70,.85,0,.50,.50,3.32,brickWall,fired)
 B(-10.48,.85,0,.44,.50,3.32,brickWall,fired)
 B(-11.58,.96,0,1.76,.26,.54,brickDark,fired)
 B(-11.58,.96,.54,1.80,.30,.08,brickTrim,cornice)
 for(let ry of [.76,1.02,1.28])B(-11.58,.96,ry,1.74,.06,.055,aluFrame)
 for(let rx of [-12.02,-11.14])B(rx,.96,.62,.055,.06,.78,aluFrame)
 // 门廊内退凹值班门窗与室内暖光
 B(-11.55,-.06,.12,1.62,.10,2.36,glassWin,curtain,.74)
 B(-11.55,.01,2.46,1.72,.12,.10,ironDark)
 B(-11.55,.01,.12,.10,.12,2.34,ironDark)
 B(-11.55,.45,3.25,.36,.36,.06,0xfff1c9,bulb,.85)
 // 门房右侧（面向 +x）小窗与两级入口石踏步
 B(-9.01,-.58,1.16,.10,1.26,1.28,glassWin,sash,.68)
 B(-9.00,-.58,1.06,.18,1.40,.10,brickTrim,cornice)
 B(-9.05,1.34,0,1.65,.46,.22,0xbbb7ae,stone)
 B(-9.18,1.22,.22,1.22,.24,.18,0xcbc7be,stone)
 // 门房平顶出挑灰石檐口、女儿墙与可积雪屋面
 B(-11.00,-.68,3.32,4.16,3.80,.30,brickTrim,cornice)
 B(-11.00,-.68,3.62,4.04,3.68,.20,brickDark,cornice)
 B(-11.00,-.68,3.82,3.64,3.28,.08,roofSlate,roof)
 // 屋顶四周压顶线脚（四角错开无穿插）
 for(let s of duo){
  B(-11.00,-.68+s*1.76,3.82,4.08,.20,.09,brickTrim,roof)
  B(-11.00+s*1.94,-.68,3.82,.20,3.32,.09,brickTrim,roof)
 }

 stonePillar(-7.25,-.35,1.32,4.92,false)
 stonePillar(-4.05,-.35,1.50,5.82,true)
 stonePillar(4.05,-.35,1.50,5.82,true)
 stonePillar(7.25,-.35,1.32,4.92,false)

 // 右侧高柱正面竖书「苏州大学」（浅石竖匾+深框，无悬空横牌）
 B(4.05,.425,1.48,1.10,.05,3.22,0x45494e,cornice)
 B(4.05,.46,1.56,.96,.05,3.06,0xeeeae0,stone)
 lettering(4.05,.518,3.512,'苏州大学',2.193,.612,0x1a1e22,true,false,true)

 ironSmallGate(-6.54,-.35,1.10,1.38)
 ironSmallGate(4.84,-.35,1.20,1.24)

 // 向北的伸缩门缩至路边，让开清荫路的通道。
 at(-10.987,12.991,-H,()=>foldedGate(-11.927,-5.942,0,11))
 at(-10.987,12.991,H,()=>foldedGate(-8.748,-4.379,0,8))

 B(10.50,-.35,0,4.88,.66,.50,stoneDark,stone)
 B(10.50,-.35,.50,4.88,.62,2.14,0x9fa3a6,stone)
 for(let wy of [1.04,1.58,2.12])B(10.50,-.03,wy,4.82,.05,.06,0x7f8387)
 B(10.50,-.35,2.64,4.96,.74,.16,stoneLight,roof)
 // 墙前低矮石路缘台
 B(10.50,.28,0,4.86,.64,.22,0xb4b0a8,stone)
 // 墙头垂挂常春藤绿带（呼应实拍右侧墙上浓密绿植，错层无穿插）
 B(10.65,-.45,2.80,4.45,.86,.62,0x466d36,leaf)
 B(10.75,.16,2.50,3.90,.28,.44,0x558040,leaf)

 sunUmbrella(-8.451,2.906,1.831,2.974)
 for(let a of duo)for(let x of [4.822,6.531]){
  B(x*a,1.31,0,.256,1.899,1.177,0x979b9d,stone)
  B(x*a,1.31,1.145,.263,1.992,.116,0x323d3e,6)
  B(x*a,2.292,.336,.227,.078,.449,0xbf3d2d)
  B(x*a,1.85,1.239,.173,.29,.044,0x6ab8a4,4)
 }
 B(7.25,.367,1.54,.802,.099,1.393,coneRed)
 lettering(7.25,.451,2.33,'入口',1.034,.528,0xfffbea,true)
 lettering(4.05,.521,2.14,'本部',.669,.3,0x3c4547)
 lettering(4.05,.521,1.824,'西门',.669,.3,0x3c4547)
 B(-4.05,.461,1.67,.681,.107,.93,0x2b658e)
 for(let i=0;i<3;i++)B(-4.05,.533,1.916+i*.164,.479,.049,.05,0xf7f6ec)
 B(7.246,.357,3.345,.959,.129,.436,0x294b78)
 lettering(7.246,.466,3.56,'1',.416,.41,milk)
 lettering(7.25,.461,1.664,'ENTRANCE',.705,.111,milk)
 // 校内一面红底白字的出口和柱顶小灯。
 at(-4.05,-1.138,PI,()=>{
  B(0,0,1.398,.825,.127,1.432,0x7c342d)
  B(0,.069,1.427,.759,.082,1.371,0xad2c26)
  lettering(0,.139,2.253,'出口',.91,.418,0xfff4e9,true)
  lettering(0,.139,1.603,'EXIT',.625,.184,0xfff4e9)
 })
 for(let s of duo){
  B(s*4.05,-.411,5.782,.382,.245,.199,0x464949)
  B(s*4.05,-.511,5.834,.289,.115,.113,0xffedd1,bulb,.84)
  B(s*7.25,-.282,4.854,.361,.252,.184,0x464949)
  B(s*7.25,-.403,4.892,.284,.112,.116,0xffedd1,bulb,.82)
 }
 // 伸展时，门扇的上边从柱边向中缝升高。行人接近时折回校内。
 for(let s of duo){
  const pivot=s*3.246,offset=-.221,span=3.194
  for(let y of [.517,2.474,3.144])B(pivot,offset,y,.189,.369,.211,ironTrim)
  let firstBar=boxes.length
  at(pivot,offset,-s*H,()=>{
   const dark=0x252629,edge=0x404244
   function line(x,y,u,v,w=.037){overheadBar(-s*x,0,y,-s*u,0,v,w,dark)}
   function scroll(x,y,t,j,rx,ry){
    let dx=x,dy=y
    for(let [a,b] of [[.85,.12],[1,.59],[.67,1],[.232,.881],[.341,.57]]){
     let u=x+t*a*rx,v=y+j*b*ry
     line(dx,dy,u,v,.035)
     dx=u;dy=v
    }
   }
   for(let x of [.012,span])B(-x*s,0,.104,.082,.119,3.34+.246*x/span,dark)
   for(let i=0;i<14;i++){
    let u=(i+.5)*span/14,h=3.241+.161*(1-cos(PI*u/span))
    B(-s*u,0,.125,.035,.044,h-.132,ironDark)
    B(-s*u,0,h-.123,.071,.076,.102,edge)
    B(-s*u,0,h-.028,.037,.045,.138,dark)
    line(u-.115,h-.295,u+.115,h-.295+.036*sin(PI*u/span),.069)
    line(u-.115,h-.527,u+.115,h-.527+.036*sin(PI*u/span),.047)
    let dx=(u-.114)
    line(dx,.271,u,.151,.033)
    line(dx,.271,u,.385,.033)
    line(u,.39,dx+.231,.271,.033)
    line(u,.148,dx+.231,.271,.033)
   }
   for(let y of [.123,.427,1.427,1.664])B(-s*(span*.5),0,y,span,.095,.054,dark)
   for(let j of [0,1,2,3]){
    let u=.418+j*.777
    for(let t of duo){
     scroll(u,.903,t,1,.182,.466)
     scroll(u,.973,t,-1,.182,.454)
     line(u,1.462,u+t*.189,1.543,.032)
     line(u+t*.189,1.543,u,1.637,.032)
     if(j%2===s*.5+.5){
      scroll(u,2.149,t,1,.172,.461)
      scroll(u,2.169,t,-1,.172,.344)
     }
    }
    B(-s*u,0,.84,.066,.078,.217,edge)
   }
   B(-s*(span-.069),0,1.264,.132,.147,.355,dark)
   B(-s*(span-.147),0,1.482,.223,.218,.061,edge)
  })
  let [x,z]=dot(pivot,offset),bars=boxes.splice(firstBar)
  for(let i=0;i<bars.length;i+=11){bars[i]-=x;bars[i+1]-=z}
  ;(current.westGates??=[]).push({x,z,bars,len:span,n:part,side:s})
  // 闸机斜向读卡板、机柱和地上的黄黑减速带。
  B(s*6.53,2.116,1.236,.117,.146,.459,ironTrim)
  B(s*6.53,2.172,1.627,.383,.226,.414,0x394644)
  B(s*6.53,2.301,1.679,.324,.058,.281,0x8ccbaf,bulb,.68)
  B(s*5.66,3.492,.003,2.964,.515,.076,0x383a39)
  for(let j=0;j<6;j++)B(s*(4.399+.481*j),3.492,.077,.238,.449,.034,0xe7af46)
  B(s*4.05,.492,4.989,.321,.427,.086,0x70665a)
  B(s*4.05,.721,4.825,.219,.147,.185,0x3f413e)
 }
}

// 十梓街在清荫路口接东吴路。路面颜色和路牙在两座不同方向的门前收住。
function westGateCrossing(){
 const old=seed
 const edge=0xaea799,coal=0x5d615f
 // 梧桐树列下的机非混行路面，公交站旁留出站台和过街缺口。
 rect(-197.665,-110,128.181,9.132,'#888785',0,.056)
 rect(-124.09,-110,20.71,10.863,'#94908b',0,.31)
 rect(-128,-116.844,10.18,7.112,'#92918b',0,.294)
 rect(-114.984,-110,3.207,15.346,'#a8a298',0,.154)
 rect(-114.331,-110,3.347,6.235,'#89837e',0,.184)
 for(let [x,z,v] of [[-151.37,-110,1.18],[-125.31,-109.654,.84],[-168.876,-112.71,.91],[-144.02,-106.826,.78]]){
  rect(x,z,v+.173,v+.173,'#696764',0,.075)
  rect(x,z,v,v,'#777671',0,.051)
  for(let s of duo)rect(x+s*v*.34,z,.048,v*.42,'#575854')
 }
 for(let [l,r,z] of [[-260,-237.35,-114.617],[-232.13,-215.873,-114.617],[-204.757,-167.795,-114.617],[-161.676,-135.151,-114.617],[-260,-205.35,-105.378],[-199.128,-138.95,-105.378],[-133.591,-120.112,-105.378]]){
  const n=ceil((r-l)/2.719),g=(r-l)/n
  for(let i=0;i<n;i++)B(l+(i+.5)*g,z,.007,g-.037,.177,.132,i%3?edge:0xa7a193,stone)
  for(let j=1;j<=floor(n/5);j++)B(l+(j*5-.5)*g,z+(z<-110?.24:-.24),.003,.764,.284,.047,coal,23)
 }
 // 停车位在路北的树荫里，行车线在树池以南。
 for(let [x,a,c] of [[-143.5,-H+.014,0xbfc3be],[-150.744,-H-.041,0xd6d5ca],[-157.512,-H+.019,0x634d4e],[-182.347,H+.009,0x70757a],[-189.034,-H+.023,0xe1dfd1]]){
  northParkedHatchback(x,-113.116,a,c)
  for(let s of duo)rect(x+2.829*s,-113.12,.095,2.135,'#d6d0bf')
 }
 // 钢轨内嵌于清荫路口，两段伸缩门之间可直接往北走。
 B(-128.631,-120.987,.007,12.574,.178,.028,0x626361,6)
 B(-128.631,-120.987,.028,12.605,.067,.015,0x969997)
 for(let i=-3;i<=3;i++){
  rect(-128.116+i*1.014,-119.88,.971,.498,i%2?'#bab3a8':'#bfb9b1')
 }
 for(let [x,z] of [[-123.984,-121.82],[-131.66,-121.817]]){
  B(x,z,.006,.326,.34,.135,0x77766c,stone)
  B(x,z,.129,.141,.14,.634,0x4d5451)
  B(x,z,.586,.146,.145,.079,0xe5b144,6)
  B(x,z,.736,.182,.173,.077,0x353a3b)
 }
 // 门房旁的告示板与路口内的路锥。借用警示色指示门柱所在位置。
 at(-116.217,-102.271,-H,()=>{
  for(let q of duo){
   B(q*.436,0,.004,.113,.475,.097,coal,stone)
   B(q*.436,0,.088,.053,.052,1.761,0x565b5a)
  }
  B(0,0,.443,1.011,.094,1.521,0x394b53)
  B(0,.057,.512,.947,.059,1.384,0x357993)
  B(0,.094,1.551,.874,.052,.282,0x5095ae)
  for(let j=0;j<6;j++)B(-.11*(j%3),.1,.743+.126*j,.73-.21*(j%3),.038,.049,0xcadbd4)
 })
 for(let z of [-113.657,-106.277])for(let x of [-112.927,-119.228]){
  B(x,z,.008,.423,.423,.082,0x403d3b)
  for(let j=0;j<6;j++)B(x,z,.09+j*.115,.321-.046*j,.321-.046*j,.121,j===2||j===4?0xe9e6db:0xd95334)
 }
 seed=old
}

function northSchoolGate(){
 const ivory=0xf2ede3,soffit=0xd3cdbe,granite=0xd4c8b4,graniteShade=0xb3a997,trim=0xddd6c9
 const zinc=0xb4bbbe,iron=0x343941,clay=0x544333,black=0x232327,glass=0x536672

 // 干将路一侧，两块校名墙紧贴门廊。窗开在穿廊的侧墙，临街面没有大窗。
 function passage(s){
  const X=s*10.79,Z=-2.72
  cover(s*11.75,-2.716,7.22,5.31,0,.891)
  cover(s*7.097,Z,2.127,5.269,0,.327)
  B(X,Z,.004,9.43,5.22,.104,0xb9b2a9,stone)
  B(s*11.75,-2.834,.104,7.216,5.001,3.992,ivory,stone)
  // 两根白柱、薄顶板和连到校名墙上方的通长白檐。
  for(let z of [-.439,-5.015]){
   B(s*6.221,z,.102,.413,.441,4.02,ivory)
   B(s*6.221,z,.091,.44,.456,.145,0xaaa496,stone)
  }
  B(X,-2.69,4.026,9.63,5.409,.766,ivory)
  B(X,-2.69,4.013,9.578,5.33,.038,soffit)
  B(X,-2.679,4.779,9.12,4.972,.023,0x9f9d95,roof)
  for(let z of [-5.287,-.092])B(X,z,4.762,9.63,.212,.114,ivory,roof)
  for(let x of [6.092,15.492])B(s*x,-2.694,4.757,.226,5.184,.119,ivory,roof)

  // 旧全景中，通道内横向细条贴面一直铺到服务窗两边，窗上方另有一排小气窗。
  at(s*8.159,-2.813,-s*H,()=>{
   B(0,0,.987,4.66,.085,2.526,0xcfc8b9)
   for(let i=0;i<12;i++)B(0,.052,1.016+i*.214,4.658,.019,.026,0xb2a99a)
   B(0,.064,1.029,2.153,.106,2.484,0x69685f)
   B(0,.114,1.093,2.022,.046,2.356,glass,pane,.61)
   for(let dx of [-1.041,-.337,.337,1.041])B(dx,.142,1.062,.061,.055,2.409,trim)
   for(let y of [1.053,2.717,3.426])B(0,.151,y,2.15,.063,.074,trim)
   B(0,.123,.97,2.284,.228,.107,trim,cornice)
  })
  // 门后立面在照片外，后窗和背门按通道内相同的铝框、上亮做法收口。
  at(s*11.75,-5.336,PI,()=>{
   B(s*1.413,.008,1.113,2.722,.069,1.939,glass,sash,.51)
   B(s*1.416,.018,1.033,2.81,.139,.095,trim,cornice)
   B(-s*1.803,0,.115,1.54,.134,2.845,0x777770)
   B(-s*1.803,.063,.317,1.392,.061,2.568,glass,sash,.42)
   B(-s*1.803,.09,.322,.069,.052,2.022,trim)
   B(-s*1.803,.088,2.373,1.489,.069,.078,trim)
  })
 }

 function plaque(s){
  let cx=12.529*s
  cover(cx,.234,8.819,1.344,0,.739)
  B(cx,-.203,0,8.816,.541,4.154,granite)
  // 偏暖的石板是近方形分缝；顶部平收，靠门低花槽另用小一号石材。
  for(let i=1;i<8;i++)B(s*(8.121+1.102*i),.067,.113,.017,.009,4.032,graniteShade)
  for(let i=1;i<4;i++)B(cx,.067,4.138-i*.964,8.781,.014,.019,graniteShade)
  B(cx,.455,.01,8.804,.787,.522,0xbeb3a1)
  for(let i=1;i<11;i++)B(s*(8.128+i*.801),.847,.011,.016,.018,.51,graniteShade)
  B(cx,.461,.527,8.827,.817,.068,trim,cornice)
  B(cx,.431,.588,8.571,.543,.039,clay)
  if(s<0){
   B(cx,.44,.617,8.279,.516,.341,0x476d39,pine)
   B(cx,.436,.944,8.037,.431,.116,0x678842,pine)
  }else{
   // 考点近照里，右侧低绿篱已间断，三盏可见的上射灯立在株丛前。
   for(let [x,w,h] of [[10.457,1.271,.477],[12.096,.816,.282],[13.565,.509,.193],[15.616,1.432,.289]]){
    B(x,.387,.614,w,.476,h*.74,0x426339,pine)
    B(x-.068,.403,.609+h*.71,w*.766,.363,h*.32,0x5b8041,pine)
    for(let k=0;k<4;k++){
     let dx=(k-1.5)*w*.209
     B(x+dx,.424+.113*(k%2),.644,w*.22,.238,h*(.737+.122*((2*k+1)%3)),k%2?0x63874d:0x4e7031,pine)
    }
   }
   for(let x of [9.564,11.302,13.052]){
    B(x,.565,.614,.318,.172,.167,0x777775)
    B(x,.564,.69,.259,.203,.094,0xced0ca)
    B(x,.522,.775,.234,.149,.036,0xffebbf,bulb,.569)
   }
  }
 }

 // 黑钢伸缩门保留校门中段通行。白色机头在两边，各节有滚轮、交叉剪刀撑和银色铰头。
 function folding(){
  const z=.357
  B(-5.604,z,.012,1.816,.511,.038,0x929590)
  for(let i=0;i<11;i++){
   let p=-6.434+i*.131
   for(let s of duo)B(p,z+s*.201,.153,.052,.051,1.618,0x42464d)
   B(p,z,1.707,.079,.489,.094,zinc)
   B(p,z,.109,.089,.467,.079,iron)
   B(p,z,.036,.108,.418,.096,0x24272a)
   if(i<10)for(let s of duo){
    overheadBar(p,z+.176*s,.23,p+.131,z+.176*s,1.63,.029,0x6d7577)
    overheadBar(p,z+.139*s,1.63,p+.131,z+.139*s,.23,.029,0x64696d)
   }
  }
  B(-4.897,z,.042,.472,.512,.128,iron)
  B(-4.897,z,.17,.412,.514,1.488,0xd2d7d5)
  B(-4.897,z,1.631,.439,.546,.086,zinc,cornice)
  for(let s of duo){
   B(-4.897,z+s*.261,1.149,.357,.031,.431,iron)
   B(-4.897,z+s*.265,.188,.058,.035,.197,0xbf3c34)
   B(-4.897,z+s*.262,.934,.087,.036,.081,0x6a777a)
  }
 }

 for(let s of duo){passage(s);plaque(s)}
 folding()
 at(0,.714,PI,folding)
 // 178 号门牌、异高的四个墨字和下面一行更小的英文。门楣上的驾校报名牌只占东面通道。
 for(let [i,x,y,h] of [[0,10.019,2.666,1.602],[1,11.579,2.581,1.012],[2,13.047,2.559,.805],[3,14.626,2.638,1.563]])
  {
   lettering(x-.022,.073,y-.034,'苏州大学'[i],1,h,0x5a5147,false,false,true)
   lettering(x,.106,y,'苏州大学'[i],1,h,black,false,false,true)
  }
 lettering(12.41,.073,1.374,'SOOCHOW UNIVERSITY',4.829,.375,black)
 B(8.273,.088,2.688,.301,.046,.201,0x2b4579)
 lettering(8.273,.11,2.767,'178',.217,.112,0xfffdf4)
 B(7.045,.032,4.217,2.116,.064,.587,0x2f90ca)
 lettering(7.341,.065,4.596,'苏大驾校',1.341,.363,0xfffdf7,false,false,true)
 lettering(7.345,.065,4.312,'报名处',.677,.173,0xffffff)
 for(let y of [4.582,4.627])B(6.315,.066,y,.409,.012,.022,0xd5e4e4)
 B(-6.237,-.197,2.578,.233,.059,.154,0x355580)
 // 西侧铜牌底部题字在全景里模糊，只刻可辨的上排校名。
 B(-10.391,.094,2.034,2.051,.086,1.053,0x85693d,cornice)
 B(-10.391,.141,2.087,1.956,.031,.945,0xc7ac71)
 lettering(-10.395,.155,2.741,'苏州大学',1.65,.391,0x9c462d,false,false,true)
 for(let i=0;i<5;i++)B(-10.97+.286*i,.157,2.365,.199,.017,.097,0x8e713e)
 B(-10.39,.157,2.249,1.23,.016,.037,0x997a47)
 northGateCourt()
}

// Baibu Street entrance: square piers with round vents and a short tile wall.
function southSchoolGate(){
 const marble=0xd2ccbc,crease=0x999184,iron=0x37383a
 for(let a of duo){
  let x=a*3.333
  cover(x,0,1.473,1.696)
  B(x,0,0,1.53,1.68,.55,marble,stone)
  B(x,0,.518,1.299,1.362,4.71,marble,stone)
  for(let i=0;i<7;i++)B(x,0,.612+i*.611,1.355,1.423,.05,crease)
  B(x,0,5.148,1.534,1.574,.174,crease,6)
  B(x,0,5.302,1.638,1.686,.135,0xe1d9c8,6)
  B(x,.697,4.442,.397,.088,.379,0x3d4040)
  B(x,.71,4.491,.493,.078,.266,iron)
  B(x,.716,4.397,.239,.077,.469,0x3c3935)
  // Fold the iron leaves back along the entry so visitors can pass.
  at(a*2.526,.06,-a*.34,()=>{
   B(0,-1.182,.23,.132,2.43,.125,iron)
   B(0,-1.182,3.24,.131,2.43,.114,iron)
   for(let j=0;j<11;j++){
    let t=j/10
    B(0,-.01-2.35*t,.296,.071,.08,3.184+.374*t,iron)
    B(0,-.01-2.35*t,3.416+.374*t,.108,.262,.111,iron)
   }
  })
  for(let j of [4.25,6.252]){
   B(j*a,1.162,0,.281,1.506,1.175,0x9c9c90,stone)
   B(j*a,1.162,1.131,.336,1.546,.119,iron,6)
   B(j*a,1.949,.31,.237,.076,.477,0xc34230)
  }
 }
 B(3.333,.775,.927,.979,.124,3.582,0xf6f1df,6)
 lettering(3.333,.875,2.97,'苏州大学',2.89,.701,0x282829,true,false,true)
 lettering(3.333,.876,1.415,'南门',.789,.322,0x4b493d)
 B(-3.333,.798,1.236,.879,.108,1.965,0x3687a2)
 for(let i=0;i<6;i++)B(-3.333,.853,1.632+i*.242,.616,.06,.069,0xe7efea)
 cover(-8,0,3.32,.461)
 B(-8,0,.04,3.342,.482,2.79,0xf1eadb)
 B(-8,0,.021,3.392,.515,.494,crease,stone)
 B(-8,0,2.798,3.692,.785,.24,0x4c4e51,13)
 for(let a of duo){
  B(-8+a*1.589,0,0,.421,.715,3.362,marble,stone)
  B(-8+a*1.589,0,3.244,.572,.959,.201,0x49494d,13)
 }
 cover(8.06,-.657,3.496,3.946)
 B(8.06,-.657,0,3.496,3.946,3.012,0xe9e4d9)
 B(8.06,1.38,1.1,3.076,.185,1.565,0x4f6166,sash,.18)
 B(6.287,-.716,1.1,.183,2.896,1.565,0x4f6166,sash,.15)
 at(8.06,-.657,H,()=>gable(4.683,4.32,3.082,1.326,0xcec5b4,0x714b41,0x75655f,5))
}

// 北区工科楼：三排围合大天井、极淡暖灰白外墙、南排西端弧形折向西南与北排东端折向东北、
// 1-4层双窗遮阳板与空调外机、5层横玻璃、顶层开放白色格栅梁架、退台6层与25m竖向电梯间
function northEngineeringHall(){
 const wWall=0xeeebe1,wWall2=0xe7e3d8,wTrim=0xf5f2ea,wShade=0xe2dfd5
 const wPlinth=0xc4c0b6,wSeam=0xd2cec3,wDeck=0x9ba0a4,wCap=0xf7f5ee
 const gSash=0x374c58,gCurtain=0x3d5868,gDeep=0x2c414d,gMullion=0xcbd1d4
 const gSoffit=0x5d646b,gRail=0xb6bcc0
 const H5=18.70,H4=15.10,F0=.60,F1=3.70,F=3.60
 // 1-4层与5层层底标高
 const yFloors=[F0,F0+F1,F0+F1+F,F0+F1+F*2]
 const y5=F0+F1+F*3

 // 确定性夜灯亮度 0..1（无随机变化）
 function nv(a,b,s=0){return ((a*7+b*13+s*5+11)%17)/17*.76+.09}

 // 白色平顶（屋面 + 按需朝向女儿墙 + 顶面可积雪压顶）
 // mode: 'all'四周, 'ns'南北, 'ew'东西, 'nsw'南北西, 'nse'南北东
 function flatRoof(cx,cz,w,d,y,paraH=.72,eps=0,mode='all'){
  let yy=y+eps
  let hasNS=mode!=='ew',hasW=mode==='all'||mode==='ew'||mode==='nsw',hasE=mode==='all'||mode==='ew'||mode==='nse'
  B(cx,cz,yy,w-.42,d-.42,.20,wDeck,roof)
  if(hasNS){
   for(let s of duo){
    B(cx,cz+s*(d*.5-.20),yy,w+.10,.40,paraH,wTrim,cornice)
    B(cx,cz+s*(d*.5-.20),yy+paraH,w+.16,.46,.13,wCap,roof)
   }
  }
  let sideD=hasNS?d-.78:d+.08
  if(hasW){
   B(cx-(w*.5-.20),cz,yy,.40,sideD,paraH,wTrim,cornice)
   B(cx-(w*.5-.20),cz,yy+paraH,.46,sideD,.13,wCap,roof)
  }
  if(hasE){
   B(cx+(w*.5-.20),cz,yy,.40,sideD,paraH,wTrim,cornice)
   B(cx+(w*.5-.20),cz,yy+paraH,.46,sideD,.13,wCap,roof)
  }
 }

 // 屋顶开放白色格栅梁架（短柱 + 出挑檐梁 + 镂空横向格栅条）
 function pergolaStrip(cx,zWall,w,yBase,dir=1,proj=1.35,bays=6,rafters=18,eps=0){
  let yy=yBase+eps,zMid=zWall+dir*(proj*.45),zOut=zWall+dir*(proj-.20)
  for(let i=0;i<=bays;i++){
   let px=cx+(i/bays-.5)*w
   B(px,zWall+dir*.356,yy-.26,.47,proj+.024,1.72,wTrim,cornice)
  }
  B(cx,zOut,yy+1.45,w+.36,.42,.48,wTrim,cornice)
  B(cx,zOut,yy+1.93,w+.42,.48,.13,wCap,roof)
  B(cx,zWall-dir*.12,yy+1.45,w+.12,.34,.44,wShade,cornice)
  for(let i=0;i<rafters;i++){
   let rx=cx+((i+.5)/rafters-.5)*(w-.4)
   B(rx,zWall+dir*(proj*.48),yy+1.50,.22,proj+.08,.34,wTrim,cornice)
  }
 }

 // 规整多层立面窗带（1-4层常规窗/双窗+浅挑遮阳板+空调，5层横玻璃）
 function bayFacade(x0,x1,zFace,dir,bays,opt){
  let span=x1-x0,step=span/bays,seed=opt.seed||0
  let doublePane=!!opt.doublePane,shades=opt.shades!==false,sills=!!opt.sills
  let pierW=opt.pierW||.58,pierD=opt.pierD||.36,pierH=opt.pierH||(H5-F0)
  let skipLow=opt.skipLow||null
  for(let i=0;i<=bays;i++){
   let px=x0+i*step
   B(px,zFace+dir*(pierD*.35),F0,pierW,pierD,pierH,opt.fin?wTrim:wWall2,stone)
  }
  for(let i=0;i<bays;i++){
   let bx=x0+(i+.5)*step,inner=step-pierW-.42
   if(!skipLow||!skipLow(bx)){
    for(let j=0;j<4;j++){
     let yf=yFloors[j],wh=j===0?2.05:1.95,wy=yf+(j===0?.92:.98)
     if(doublePane){
      let pw=inner*.44,off=inner*.265
      for(let s of duo){
       B(bx+s*off,zFace+dir*.05,wy,pw,.24,wh,gSash,sash,nv(i*2+(s>0?1:0),j,seed))
      }
     }else{
      B(bx,zFace+dir*.05,wy,inner*.88,.24,wh,gSash,sash,nv(i,j,seed))
     }
     if(shades){
      B(bx,zFace+dir*.26,wy+wh+.04,inner+.24,.50,.19,wShade,cornice)
     }
     if(sills){
      B(bx,zFace+dir*.18,wy-.12,inner+.18,.34,.14,wTrim,cornice)
     }
     if(opt.ac&&(i+j+seed)%3===0&&j>0){
      B(bx+inner*.36,zFace+dir*.34,wy-.04,1.10,.52,.78,0xf2eee3,condenser)
     }
    }
   }
   // 5层横玻璃（略退于立柱面但高于墙体，形成真实阴影且不共面）
   B(bx,zFace+dir*.02,y5+.72,step-pierW-.10,.26,2.35,gCurtain,curtain,nv(i,5,seed))
  }
  if(!shades){
   for(let j=1;j<4;j++)B((x0+x1)*.5,zFace+dir*.16,yFloors[j]-.10,span+.10,.32,.26,wShade,cornice)
  }
  // 5层窗台与檐口横线
  B((x0+x1)*.5,zFace+dir*.18,y5+.50,span+.16,.38,.22,wTrim,cornice)
  B((x0+x1)*.5,zFace+dir*.20,H5-.30,span+.22,.44,.32,wTrim,cornice)
 }

 // 端山墙立面（xFace 为山墙位置，dir=-1 西墙 / +1 东墙）
 function endGable(xFace,cz,d,dir,floors,bays,seed){
  at(xFace,cz,dir*H,()=>{
   let span=d-1.8,step=span/bays
   for(let i=0;i<=bays;i++){
    B((i/bays-.5)*span,.14,F0,.52,.30,F1+F*(floors-1),wWall2,stone)
   }
   for(let j=0;j<floors;j++){
    let yf=j<4?yFloors[j]:y5
    if(j<4){
     for(let i=0;i<bays;i++){
      let bx=((i+.5)/bays-.5)*span
      B(bx,.05,yf+1.02,step*.56,.22,1.82,gSash,sash,nv(i,j,seed))
     }
     B(0,.14,yf+2.92,span+.30,.28,.16,wShade,cornice)
    }else{
     B(0,.04,y5+.74,span-.40,.24,2.28,gCurtain,curtain,nv(2,5,seed))
     B(0,.18,H5-.28,span+.40,.36,.28,wTrim,cornice)
    }
   }
  })
 }

 // 南排西端弧形折向西南的单段（3段平滑衔接，微偏 eps 避穿插闪烁）
 function southArcSeg(cx,cz,ang,w,d,eps,isPylonSeg,isEnd,seed){
  at(cx,cz,ang,()=>{
   cover(0,0,w-.2,d+.4)
   B(0,0,eps,w,d,F0,wPlinth,cornice)
   B(0,0,F0+eps,w,d,H5-F0-eps*2,wWall,6)
   flatRoof(0,0,w,d,H5,.72,eps,isEnd?'nsw':'ns')
   let zF=d*.5,zB=-d*.5,bSpan=w-1.4
   // 门厅左边弧墙只有一列窗，右侧嵌一条方格玻璃砖。
   if(isPylonSeg){
    for(let j=0;j<5;j++){
     let y=yFloors[0]+j*F+1.04
     B(-.716,zF+.066,y,2.077,.164,1.55,gSash,sash,nv(j,1,3))
     B(.111,zF+.115,y,.587,.116,1.568,0x9da9ac,44)
    }
   }
   for(let k=1;k<5;k++)B(0,zF+.075,k*F+.45,w-.12,.116,.079,wSeam)
   pergolaStrip(0,zF,w-.5,H5,1,1.22,2,7,eps)
   // 操场那一面向北折回，每个小窗上方都有单独的遮阳板。
   for(let j=0;j<5;j++){
    const y=F*j+1.732+eps,ww=bSpan*(isEnd?.64:.72)
    B(0,zB-.057,y,ww,.218,1.42,gSash,sash,nv(j,2,seed+3))
    B(0,zB-.207,y+1.409,ww+.223,.642,.149,0xc5bfae,cornice)
    B(0,zB-.112,y+.889,ww,.197,.09,wTrim,cornice)
    B(0,zB-.028,F*j+.697,w-.083,.109,.054,wSeam)
   }
   for(let s of duo)B(s*bSpan*.49,zB-.034,F0+eps,.26,.133,H5-F0-eps*2,wWall2,6)
   pergolaStrip(0,zB,w-.29,H5,-1,1.104,2,9,eps)
   if(isEnd)at(-w*.5,0,-H,()=>{
    for(let j=0;j<5;j++){
     const y=F*j+1.641
     B(-.72,.039,y,d*.68,.181,1.596,gSash,sash,nv(j,5,103))
     B(-.72,.268,y+1.563,d*.700,.788,.128,0xbeb8a7,cornice)
     B(-.72,.15,y+1.014,d*.681,.176,.084,wTrim,cornice)
     B(3.554,.025,y,.487,.11,1.693,0x897a66,6)
     B(-.007,.018,y-.946,d-.066,.065,.065,wSeam)
    }
    for(let s of duo){
     B(s*(d*.5-.704),-.315,H5-.035,.462,.604,1.696,wTrim,cornice)
     B(s*(d*.5+.237),-2.468,H5+1.625,.655,7.267,.295,wTrim,cornice)
    }
    B(0,.735,H5+1.594,d+.789,1.536,.394,wTrim,cornice)
    for(let i=0;i<19;i++)B((i-9)*.502,-2.971,H5+1.673,.206,6.043,.171,wTrim,6)
   })
  })
 }

 // 退台6层与竖向高出电梯间
 function roofPenthouse(cx,cz,w,d,yBase,towerX,towerW,towerD,towerH,seed){
  let h6=3.45,y6Top=yBase+h6
  B(cx,cz,yBase,w,d,h6,wWall,stone)
  flatRoof(cx,cz,w,d,y6Top,.42,0,'all')
  let bays=max(3,round(w/7.2)),span=w-1.6,step=span/bays
  for(let dir of duo){
   let zf=cz+dir*d*.5
   for(let i=0;i<bays;i++){
    let bx=cx+((i+.5)/bays-.5)*span
    B(bx,zf+dir*.04,yBase+.72,step-.52,.22,2.08,gCurtain,curtain,nv(i,6,seed+dir))
   }
   for(let i=0;i<=bays;i++)B(cx+(i/bays-.5)*span,zf+dir*.12,yBase,.42,.28,h6,wTrim,stone)
   B(cx,zf+dir*.14,yBase+.54,w+.12,.30,.16,wTrim,cornice)
   B(cx,zf+dir*.16,y6Top-.24,w+.22,.34,.24,wTrim,cornice)
  }
  // 竖直高出电梯间（外墙浅暖白、细横缝、东侧百叶与北向楼梯窗）
  let tTop=yBase+towerH
  B(towerX,cz-.25,yBase,towerW,towerD,towerH,wWall,stone)
  B(towerX,cz-.25,tTop,towerW+.26,towerD+.26,.24,wTrim,cornice)
  B(towerX,cz-.25,tTop+.24,towerW+.30,towerD+.30,.12,wCap,roof)
  for(let k=1;k<=3;k++)B(towerX,cz-.25+towerD*.5+.03,yBase+k*1.52,towerW-.12,.06,.07,wSeam)
  B(towerX+towerW*.5+.04,cz-.25,yBase+towerH-2.1,.10,towerD*.55,1.35,0x49535c,screenWall)
  B(towerX,cz-.25-towerD*.5-.04,yBase+.85,towerW*.42,.16,towerH-1.8,gCurtain,curtain,.32)
 }

 // 南楼内院。苏大时景两张反向照片中，整面圆窗在北侧，另一侧是红墙与敞廊。
 // 小庭中心和格架宽度由西端弧角、南面雨篷与卫星屋面统一定位，格数按照片取近似。
 function teachingCourt(){
  const L=courtWest,R=courtEast,n=courtN,s=courtS,w=R-L,d=s-n,cx=(L+R)/2,cz=(n+s)/2
  const pearl=0xf1e7d6,shade=0xd9cfb9,red=0xa75745,rail=0x9a9e9c,edge=0x5f686c
  const step=3.689,depth=1.821
  // 两侧退让出真正的回廊，挑空从铺装延续到天窗。
  function solid(a,b,z0,z1){
   let x=(a+b)/2,z=(z0+z1)/2
   B(x,z,.003,b-a,z1-z0,H5-.005,wWall,6)
  }
  solid(-28.02,L-depth,n-depth-.015,s+depth+.015)
  solid(R+depth,24.05,n-depth-.018,s+depth+.018)
  solid(-36,-28.012,n-depth-.013,18)
  solid(24.043,39,n-depth-.019,18)
  solid(24.019,28.497,22,s+depth+.013)
  for(let [a,b] of [[-28.013,L],[R,24.045]]){
   B((a+b)/2,cz,H5-.011,b-a,d+.244,.219,wDeck,roof)
  }
  for(let [a,b] of [[-36,-28.01],[24.041,39]]){
   B((a+b)/2,(n+18)*.5,H5-.012,b-a,18-n+.216,.211,wDeck,roof)
   B((a+b)/2,17.818,H5,b-a,.366,.712,wTrim,6)
   B((a+b)/2,17.809,H5+.713,b-a,.392,.136,wCap,roof)
  }
  for(let x of [-35.804,38.796])B(x,16.318,H5,.392,3.114,.794,wTrim,6)
  B(26.252,(22+s)*.5,H5-.017,4.473,s-21.765,.213,wDeck,roof)
  cover(cx,cz,w+2*depth,d+2*depth,0,.301)
  B(cx,cz,.006,w,d,.102,0xd0c9ba,stone)
  for(let a of duo){
   B(cx,cz+a*(d*.5-.813),.108,w-.71,.258,.014,0x908e85)
   B(cx+a*(w*.5-.533),cz,.109,.292,d-1.458,.015,0x8a8a80)
  }
  for(let j=0;j<6;j++)B(L+3.159+j*4.783,cz+.741*(j%2?1:-1),.109,.879,.876,.013,0x7e7768)
  // 护栏在圆洞外侧；栏杆端头折回压墙，圆洞和方洞都能看到后面的门窗。
  function railRun(x,y,len,z=.174,legs=2){
   for(let dy of [.228,.449,.679,.964])B(x,z,y+dy,len,.066,.055,rail)
   for(let i=0;i<legs;i++){
    let u=x+(i/(legs-1)-.5)*(len-.151)
    B(u,z,y-.273,.059,.062,1.295,rail)
    B(u,z-.051,y-.289,.078,.158,.066,edge)
   }
  }
  function opening(x,y,len,isRound,col){
   const r=1.111,h=step-.172,m=1.602
   B(x,0,y,len,.269,m-r,col)
   B(x,0,y+m+r,len,.269,h-m-r,col)
   let count=isRound?13:1
   for(let i=0;i<count;i++){
    let a=(i+.5)*2/count-1,half=isRound?r*sqrt(1-a*a):.888,u=len*.5-half
    for(let side of duo)B(x+side*(half+u*.5),.004,y+m-r+i*2*r/count,u,.267,2*r/count,col)
   }
   railRun(x,y,2.29,.224)
  }
  function side(length,normal){
   let intervals=normal?9:3,t=length/intervals
   for(let j=0;j<5;j++){
    let y=.141+j*step
    B(0,-.858,y-.139,normal?length+2*depth:length,1.974,.151,pearl)
    if(j>0)B(0,-.082,y-.523,length,.471,.398,shade,cornice)
    for(let i=0;i<intervals;i++){
     let x=(i+.5-intervals*.5)*t
     if(normal){
      let amber=normal<0,open=amber&&i>=2&&i<=6&&i!==3
      // 敞开部分的教室外墙上方一排小窗，其余在走廊背后交替开窗、开门。
      if(open)B(x,-depth+.059,y+2.143,1.924,.15,.563,gSash,sash,nv(i,j,51))
      else if((i+j)%4===1)B(x,-depth+.077,y+.114,1.332,.195,2.311,0x5e6762,curtain,nv(i,j,58))
      else B(x,-depth+.073,y+.934,1.987,.175,1.291,0x526065,sash,nv(i,j,41))
      if(!open){
       let arc=amber?(i===1||i===3||i===8):(i%3===1),col=amber?red:pearl
       if(j===0)B(x,-.092,.106,t,.474,.208,0xa3937e,stone)
       if(j>0)opening(x,y,t,arc,col)
       else{
        B(x-t*.5+.197,.002,y,.395,.312,step-.129,col)
        B(x,.006,y+2.982,t,.308,.536,col)
       }
      }
     }else{
      if(i===0||j===0&&i===1){
       B(x,-depth+.043,y+.021,1.639,.121,2.533,0x39403f,curtain,nv(j,i,35))
       B(x,-depth+.118,y+.126,.083,.083,2.427,alloy)
       for(let a of duo)B(x+.251*a,-depth+.112,y+1.38,.151,.091,.783,0x828d8c)
      }else if(i===2){
       B(x+.373,-depth+.061,y+.648,1.464,.189,1.633,0x5d6866,sash,nv(j,i,43))
       B(x+.348,-depth+.166,y+.593,1.648,.159,.129,0xd2cab8,cornice)
      }else{
       B(x-.209,-depth+.051,y+.047,1.837,.156,3.564,pearl)
       B(x+1.054,-depth+.035,y+.919,.431,.102,.648,0x979b8e)
      }
     }
    }
    if(normal<0){
     B(0,-.061,y+3.202,t*5,.321,.357,pearl)
     if(j>0){railRun(-2*t,y,t,.189,3);railRun(t,y,t*3,.189,7)}
    }
    if(!normal){
     B(0,-.035,y+3.197,length,.409,.391,pearl)
     B(0,-.334,y+3.039,length,.157,.083,0x8d7f68)
     for(let p of duo)B(p*.794,-1.521,y+2.787,.141,.229,.101,0xffe5b0,bulb)
     B(-1.263,-1.684,y,.919,.307,step-.022,shade)
     if(j>0)railRun(0,y,length,.241,6)
    }
   }
   if(normal<0)for(let u of [-2.526,-1.492,-.526,2.493]){
    let x=u*t
    B(x,.176,.093,.097,.105,H5-.304,0x805343)
    for(let i=0;i<5;i++)B(x,.201,1.043+i*step,.124,.155,.082,0x60483b)
   }
   if(!normal)for(let j=0;j<5;j++){
    const y=j*step+.183
    // Short return walls and a dark soffit visible from the opposite gallery.
    B(0,-.742,y+3.073,length,1.124,.102,0xab9e8f)
    for(let s of duo){
     B(3.437*s,-1.663,y+.14,1.152,.157,2.79,0x465054,sash,.324+j*.071)
     B(3.437*s,-1.542,y+2.421,1.176,.067,.053,0xd5c8ac)
     B(1.579*s,-1.202,y+.045,.298,.885,3.187,0xdcceb5)
     B(1.571*s,-1.143,y+2.955,.438,.875,.14,0x958678)
    }
   }
   B(0,-.643,H5-.233,length+2*depth,1.603,.317,pearl,6)
   B(0,-.064,H5+.082,length,.314,.694,pearl,cornice)
  }
  at(cx,n,0,()=>side(w,1))
  at(cx,s,PI,()=>side(w,-1))
  at(L,cz,H,()=>side(d,0))
  at(R,cz,-H,()=>side(d,0))

  // 西头格架约占三分之一，另外三面只在檐边保留一格，正中有整块露天空隙。
  const span=w*.326,x1=L+span,clear=R-x1,y=H5+.554,steel=0x424c52
  for(let k=0;k<8;k++)B(L+span*.5,n+(k+.5)*d/8,y,span,d/8-.002,.072,0xafcbd1,45)
  for(let iz=0;iz<=8;iz++)B(L+span*.5,n+d*iz/8,y-.119,span,.089,.229,steel)
  for(let ix=0;ix<=7;ix++)B(L+span*ix/7,cz,y-.154,.109,d,.266,steel)
  for(let dir of duo){
   let z=cz+dir*(d*.5-.451)
   B(x1+clear*.5,z,y,clear,.89,.069,0xb1cfd5,45)
   B(x1+clear*.5,z-dir*.432,y-.114,clear,.108,.219,steel)
   for(let i=1;i<13;i++)B(x1+i*clear/13,z,y-.06,.085,.862,.169,steel)
  }
  B(R-.424,cz,y,.828,d-1.795,.068,0xb4cbd4,45)
  B(R-.829,cz,y-.099,.09,d-1.721,.202,steel)
  for(let k=1;k<=4;k++)B(R-.423,n+.907+k*(d-1.801)/5,y-.065,.837,.059,.18,steel)
  gongAtriumGarden(L,R,n,s)
 }

 const courtWest=-14.463,courtEast=16.695,courtN=14.932,courtS=24.182
 const northBack=courtN-1.821,southBack=courtS+1.821

 // 南面从弧墙到最东边一列小窗。按全景的直段分格，四组双窗以西收进约三跨玻璃厅。
 cover(4.5,27.0,61.4,10.4)
 cover(-13.871,33.437,22.094,3.661,0,.897)
 B(1.25,(30.2+southBack)*.5,0,54.5,30.2-southBack,F0,wPlinth,cornice)
 B(1.25,(30.2+southBack)*.5,F0,54.5,30.2-southBack,H5-F0,wWall,stone)
 B(12.624,31.10,.008,31.752,1.8,F0-.008,wPlinth,cornice)
 B(12.624,31.10,F0,31.752,1.8,H5-F0-.008,wWall,stone)
 B(-25.4,31.10,.008,1.2,1.8,H5-.008,wWall,stone)
 B(-14.027,31.10,H5-.32,21.555,1.8,.32,wTrim,cornice)
 flatRoof(1.25,(courtS+32)*.5,54.5,32-courtS,H5,.72,0,'nse')

 // 玻璃厅的中间两扇门朝向草坪，其余各跨是细银框固定窗。门边两枚小牌仅保留轮廓。
 const alloy=0xa6aba7,wheat=0xe9dcbc,wheatLine=0xc5b598,cream=0xf0e6cf,shadeRail=0x545b60
 B(-13.998,30.207,.051,21.615,.212,4.101,gDeep)
 for(let i=0;i<3;i++){
  const x=-21.173+i*7.114
  B(x,30.379,.979,6.547,.167,2.933,0x343d3a,pane,.33+i*.137)
  for(let k=0;k<4;k++){
   let u=x+(k-1.5)*1.638
   if(i===1&&(k===1||k===2)){
    B(u,30.489,.979,1.613,.122,2.308,0x283332,pane,.835)
    B(u,30.561,1.028,1.621,.044,.112,alloy)
    B(u,30.581,1.858,.047,.147,.611,0xcac8bc)
   }else{
    for(let y of [1.129,1.658,2.191,2.724])B(u,30.477,y,1.649,.069,.063,alloy)
   }
   B(u-.819,30.505,.981,.069,.112,2.936,alloy)
  }
  B(x+3.276,30.504,.981,.071,.112,2.936,alloy)
  for(let y of [1.016,3.251,3.859])B(x,30.532,y,6.647,.082,.081,alloy)
 }
 for(let j=0;j<=3;j++){
  let x=-24.733+j*7.114
  B(x,30.441,.905,.531,.657,3.268,cream)
  if(j===1)for(let k=0;k<2;k++){
   let y=3.458-k*.334
   B(x,30.771,y,.462,.047,.311,0xb3ad96)
   for(let h of [.112,.167])B(x,30.802,y+h,.327,.014,.026,0x555148)
  }
 }

 // 六级宽石阶，西边是沿弧墙向下的单独坡道。栏杆在坡道两侧，主阶前没有扶手。
 B(-13.992,32.236,.017,21.921,4.063,.939,0xbfb7a5,stone)
 for(let k=0;k<6;k++){
  let z=36.398-k*.394,y=.154*k
  B(-13.978,z,.012,21.896,.394,y+.121,0x9e998d)
  B(-13.977,z+.015,y+.126,21.957,.429,.043,0xc9c3b3,cornice)
 }
 at(-29.711,34.562,.192,()=>{
  const len=10.286,d=1.497,top=.951
  cover(0,0,len,d,0,.442)
  for(let j=0;j<28;j++){
   let h=top*(j+1)/28
   B(len*((j+.5)/28-.5),0,.003,len/28+.009,d,h-.003,0xb9b4aa,stone)
  }
  for(let s of duo){
   let z=s*.719
   for(let i=0;i<=7;i++)B(-5.062+i*1.445,z,.139*i,.054,.061,1.059,0x777c79)
   for(let h of [.211,.462,.748,1.049])overheadBar(-5.104,z,h,5.098,z,h+top,.047,alloy)
  }
 })

 // 米黄竖墙从弧墙端头伸出，在首二层之间留一个跨过坡道的高口。细横缝沿端部折回。
 const blade=-25.097
 B(blade,31.487,0,.662,2.605,18.427,wheat)
 B(blade,35.121,.017,.663,.825,18.41,cream)
 B(blade,33.72,7.377,.661,2.096,11.05,wheat)
 for(let j=1;j<53;j++){
  let y=.345*j
  B(blade,35.121,y,.681,.846,.022,wheatLine)
  B(blade,31.606,y,.689,2.364,.023,wheatLine)
  if(y>7.38)B(blade,33.735,y,.677,2.024,.022,wheatLine)
 }
 // 玻璃雨篷穿入竖墙开口，外缘悬在石阶上。小黄灯挂在钢梁下，细白拉杆斜接二层。
 B(-13.623,32.561,4.356,23.616,4.741,.074,0xbfcfca,45)
 for(let i=0;i<=12;i++){
  let x=-25.392+1.961*i
  B(x,32.568,4.126,.13,4.804,.253,shadeRail)
  if(i%2===1)for(let j=0;j<3;j++){
   let z=31.558+j*1.294
   B(x,z,4.045,.114,.111,.094,shadeRail)
   B(x,z,3.924,.153,.145,.134,0xe3ae53,bulb,.584)
  }
 }
 for(let i=0;i<=3;i++)B(-13.608,30.191+i*1.576,4.104,23.708,.144,.278,0x666a6c)
 for(let x of [-17.582,-10.493]){
  B(x,30.873,6.642,.235,.224,.488,0x999c94)
  overheadBar(x,30.935,6.866,x,34.828,4.438,.109,0xd9ddd5)
  B(x,34.818,4.412,.208,.21,.089,alloy)
 }
 // 东端白墙是雨篷收口，正面没有蓝窗。
 B(-2.387,33.377,.003,2.962,3.187,4.949,wWall)
 B(-2.371,33.393,4.939,3.047,3.246,.114,wTrim,cornice)
 for(let y of [1.288,2.564,3.837])B(-2.387,34.968,y,2.944,.021,.034,wSeam)
 // 五楼从下三排横向开窗之上向外挑出。低处的立梃与悬挑边梁分开。
 for(let j=1;j<5;j++){
  let y=j<4?yFloors[j]:y5,z=j===4?31.614:30.427
  for(let i=0;i<3;i++){
   let gx=-21.173+i*7.114
   B(gx,z,y+.794,6.753,.255,2.021,0x596262,pane,nv(i,j,11))
   for(let line of [.829,1.342,1.841,2.367,2.786])B(gx,z+.146,y+line,6.782,.082,.079,alloy)
   for(let a of [-1,0,1])B(gx+a*1.693,z+.158,y+.804,.064,.092,2.005,alloy)
  }
  B(-14.01,z+.041,y+.394,21.503,.409,.416,wShade,cornice)
 }
 for(let x of [-17.59,-10.48,-3.351]){
  B(x,30.549,4.319,.426,.633,10.714,wTrim)
  B(x,31.55,14.666,.478,1.471,3.971,wTrim)
 }
 B(-14.012,31.105,14.799,21.554,2.136,.541,cream,cornice)
 B(-14.012,31.056,14.712,21.539,2.014,.116,wShade)
 B(-14.027,31.097,17.886,21.544,1.93,.541,wTrim)
 // 竖墙后是与西端曲面相接的两片略有折角的白墙。
 for(let i=1;i<3;i++){
  let a=.05+i*.055,px=-25.1-i*1.05,pz=31.95+i*.11,eps=.012*(i+1)
  B(px,pz,eps,1.18,1.15,F0,wPlinth,cornice,0,a)
  B(px,pz,F0+eps,1.18,1.15,H5-F0-eps*2,wWall,cornice,0,a)
  B(px,pz,H5+eps,1.22,1.20,.72,wTrim,cornice,0,a)
 }

 // 右侧四跨双窗，直角遮阳片从上气窗下方伸出。最右两列小窗另在低半层的服务间。
 lineOf(4,31.536,(u,t,i)=>{
  let x=u+12.682
  for(let k=0;k<4;k++){
   for(let a of duo){
    const m=x+a*1.49,y=yFloors[k]+1.096
    B(m,32.055,y,2.627,.121,1.601,0x384a58,30,nv(i*2+a,k,4))
    B(m+.594*a,32.138,y+.016,.046,.055,1.131,0xabb0ab)
    B(m,32.381,y+1.203,2.93,.831,.147,0xb7b4a7,6)
   }
   B(x,32.264,yFloors[k]+.971,.265,.628,1.844,wTrim,stone)
  }
  B(x,32.064,y5+.317,t-.359,.178,2.15,gSash,curtain,nv(i,4,6))
  for(let line of [.77,1.22,1.77]) B(x,32.154,y5+line,t-.371,.131,.081,0xb2b6b2,6)
  B(x+t*.5,32.222,y5-.168,.385,.504,3.912,wWall,stone)
  B(x,32.104,y5-.043,t+.012,.395,.355,0xcccbbf)
  B(x,32.061,y5+2.53,t,.217,.975,0xe7e3d9)

 })
 for(let j=0;j<4;j++)B(12.673,32.016,yFloors[j]+.053,31.349,.059,.05,0xc9c6bd)
 // 1.5 顶层开放白色格栅梁架（覆盖南排主立面直段）
 pergolaStrip(1.25,32.0,54.5,H5,1,1.38,7,46,0)

 // 1.6 南排最东端4层退降服务跨（x=28.5..35，双列小方窗与4层屋面栏杆，呼应8-right最右侧）
 B(31.75,27.0,.01,6.5,10.0,F0,wPlinth,cornice)
 B(31.75,27.0,F0+.01,6.5,10.0,H4-F0-.02,wWall,stone)
 flatRoof(31.75,27.0,6.5,10.0,H4,.55,.01,'all')
 B(31.75,31.80,H4+.68,6.2,.08,.76,gRail,25);B(31.75,31.8,H4+1.44,6.31,.087,.085,gRail)
 B(34.80,27.0,H4+.68,.08,9.6,.76,gRail,25);B(34.8,27,H4+1.44,.094,9.6,.087,gRail)
 for(let j=0;j<4;j++){
  let wy=yFloors[j]+1.18
  for(let sx of [30.45,33.05])for(let a of duo)for(let u of duo)B(sx+.31*a,32.06,wy+.551+u*.362,.396,.196,.53,gSash,30,nv(j,sx>31?2:1,4))
  B(31.75,32.05,yFloors[j]+.08,6.3,.06,.08,wSeam)
 }
 endGable(35.0,27.0,10.0,1,4,2,14)

 // 1.8 南排顶层退台6层（约22.6m）与竖直高出电梯间（25.0m）
 roofPenthouse(5.0,27.337,34.0,5.146,H5,24.6,5.2,5.6,6.05,21)

 // 1.9 南排西端弧形折向西南的3段（严格在 x>-48, z<39 内）
 southArcSeg(-29.06,27.49,.16,7.2,10.0,.014,true,false,31)
 southArcSeg(-35.04,29.02,.34,7.2,10.0,.028,false,false,37)
 southArcSeg(-40.36,31.30,.48,6.2,10.0,.042,false,true,43)

 // 2. 中排主楼（x=-36..39, z=5..18，w=75, d=13）

 cover(1.5,11.5,75.4,13.4)
 B(1.5,(5+northBack)*.5,0,75.0,northBack-5,F0,wPlinth,cornice)
 B(1.5,(5+northBack)*.5,F0,75.0,northBack-5,H5-F0,wWall,stone)
 // 西端方窗楼的檐下透亮，西女儿墙到此止住。庭院格架和南面檐口保持原位。
 flatRoof(1.5,(5+courtN)*.5,75.0,courtN-5,H5,.72,0,'nse')
 B(-35.803,12.574,H5,.384,4.442,.823,wTrim,6)
 teachingCourt()

 // 北面临露天大院的窗带，低处让开两头的连廊。
 bayFacade(31.26,38.397,18.0,1,1,{doublePane:false,shades:false,seed:51})
 bayFacade(-34.8,37.8,5.0,-1,9,{doublePane:false,shades:true,ac:true,seed:61,skipLow:bx=>(bx>-32.5&&bx<-20.5)||(bx>10.5&&bx<16.5)})
 // 中排朝大天井一层雨棚与门厅
 B(-5.0,4.78,.12,6.4,.24,3.45,gCurtain,curtain,.72)
 B(-5.0,3.95,3.72,7.6,2.10,.36,wTrim,cornice)
 B(-5.0,3.95,4.08,7.68,2.18,.10,wCap,roof)
 for(let sx of [-8.2,-1.8])B(sx,3.25,.08,.30,.30,3.64,wTrim,stone)
 // 中排东西山墙
 // 西山墙的方窗、弧梯和南端小窗随西廊分段布置。
 endGable(39.0,11.5,13.0,1,5,2,68)
 // 中排退台6层与西侧电梯间（呼应主楼天际线）
 roofPenthouse(1.0,10.27,38.0,6.817,H5,-20.8,5.4,5.8,5.30,71)

 // 从操场望去，高座的西面大多是留白的浅石材，竖窗集中在偏北的楼梯间。
 // 南面每两个窄窗是一组，最东端收成一列长窗。低区让开连廊与东桥。
 const rearFloors=12,rf=3.327,rh=rf*rearFloors+F0
 const slab=0xf1e9d7,fin=0xe5dccc,blind=0xd3d0c1,stairGrey=0x758288
 cover(-5,-27.47,64.2,13.41)
 B(-5,-27.47,0,64,13.07,.619,wPlinth,stone)
 B(-5,-27.47,.618,64,13.07,rh-.618,slab,6)
 flatRoof(-5,-27.47,64,13.07,rh,.755)
 for(let s of duo){
  const z=-27.47+6.535*s
  for(let j=0;j<rearFloors;j++){
   let wy=F0+j*rf+1.004
   if(s<0){
    for(let i=0;i<10;i++){
     const x=-33.37+6.282*i
     B(x,z-.046,wy,4.174,.223,1.681,gSash,sash,nv(i,j,179))
     B(x,z-.161,wy+1.66,4.643,.719,.189,wTrim,cornice)
     B(x,z-.161,wy,.242,.183,1.712,wWall2,stone)
    }
   }else{
    for(let i=0;i<6;i++){
     if(j<=3&&i<2){
      if(j>0){
       let y=F0+j*rf+.143
       B(-32.125+i*8.436,z+.026,y,2.137,.151,2.479,0x435158,curtain,nv(j,i,124))
       B(-32.122+i*8.436,z+.116,y+.086,.067,.107,2.342,alloy)
       B(-29.071+i*8.436,z+.079,y+.873,2.948,.181,1.526,0x4b5b5f,sash,nv(j,i,33))
      }
      continue
     }
     if(j<=3&&i===5)continue
     const x=-32.23+i*8.578
     for(let l of duo){
      const u=x+1.865*l
      // 斜向操场一侧可见窗上亮，下面才是薄挑檐。错开的开扇只标在西半段。
      const tintPane=(j+3*i+l+2)%5===0?0x747c7a:0x4c5a60
      B(u,z+.051,wy,3.172,.229,1.483,tintPane,sash,nv(i*2+l,j,183))
      B(u,z+.26,wy+1.084,3.326,.663,.123,0xcabea7,cornice)
      if(i<3&&(j+5*i+l+7)%5===0){
       const side=(j+i)%2?1:-1
       at(u+side*1.122,z+.324,-side*.434,()=>{
        B(0,0,wy+.008,.864,.074,1.042,0x59686c,pane,nv(i,j,3))
        for(let d of duo)B(d*.418,0,wy+.014,.042,.086,1.031,0xc4c3b4)
        B(0,.016,wy+.429,.863,.079,.045,0xc4c3b4)
       })
      }
      if(i===5&&l===1&&(j===7||j===9))B(u+1.22,z+.294,wy-.267,.774,.432,.923,0xe8e4d9,condenser)
     }
    }
    B(16.265,z+.05,wy-.046,3.759,.206,1.852,0x455658,curtain,nv(0,j,186))
    if(j===11)B(16.204,z+.232,wy+2.232,4.168,.92,.242,wTrim,cornice)
   }
   B(-5,z+s*.017,wy-.76,63.911,.049,.055,wSeam)
  }
 }
 // 只有中间窄窄的一道楼梯间越过女儿墙，顶边下留一枚圆窗。
 const shaftX=-37.147,shaftZ=-28.26,tip=44.076
 B(shaftX,shaftZ,0,5.175,3.654,tip,0xebe3d2,6)
 B(shaftX,shaftZ,tip,5.247,3.774,.257,wCap,roof)
 cover(shaftX,shaftZ,5.151,3.65)
 // 西山墙只留两列窗。楼梯间一列方格五道横档，靠南角的细窗错落开扇。
 for(let s of duo){
  B(-38.26,shaftZ+s*1.798,.03,2.732,.145,tip-.104,0xded3bc,6)
  for(let j=0;j<rearFloors;j++)B(-38.327,shaftZ+s*1.837,F0+rf*j+.41,2.621,.127,.049,0xc9bfa9)
 }
 at(-39.735,shaftZ,-H,()=>{
  B(0,.051,tip-.587,3.045,.144,.502,0x927e65)
  for(let s of duo)B(s*1.677,.154,.119,.294,.483,tip-.159,fin,cornice)
  for(let j=-4;j<=4;j++){
   let w=.891*sqrt(1-j*j/22)
   B(0,.06,tip-1.893+(j-.5)*.106,w+.157,.145,.112,0xbdb099)
   B(0,.115,tip-1.893+(j-.5)*.096,w,.097,.097,0x535d61,pane,.24)
  }
  B(0,.193,tip-2.381,.061,.082,.93,wTrim,6)
  B(0,.196,tip-1.916,.961,.081,.052,wTrim,6)
  for(let j=0;j<rearFloors;j++){
   const y=F0+rf*j+.47
   B(0,.021,y-.048,2.711,.109,2.697,0xb7b7aa)
   B(0,.069,y,2.607,.136,2.611,0x58686c,pane,nv(j,17))
   B(0,.134,y,.05,.092,2.606,0xb3b1a4)
   for(let k=1;k<=5;k++)B(0,.118,y+k*.435,2.624,.091,.049,0xa4ada8)
   B(0,.094,y-.09,2.731,.223,.108,fin,cornice)
  }
 })
 at(-37,-27.47,-H,()=>{
  for(let j=0;j<rearFloors;j++){
   const y=F0+rf*j+.481,u=5.443
   B(u,.041,y-.038,1.531,.159,2.671,blind)
   B(u,.099,y,1.429,.134,2.584,0x617277,pane,nv(j,18))
   for(let k=1;k<=5;k++)B(u,.151,y+k*.427,1.451,.079,.052,0x9baba9)
   B(0,.022,y-.266,13.019,.081,.047,fin)
   if(j===2||j===6||j===9){
    let h=y+(j===2?.431:1.287)
    B(u,.221,h,1.382,.182,.359,j===9?0x96a6a8:0x506067,pane,.278)
    B(u,.317,h+.009,1.44,.074,.058,0xabb4b3)
    for(let s of duo)overheadBar(u+s*.686,.315,h,u+s*.686,.199,h+.398,.051,0xb3b4ab)
   }
  }
  for(let v of [-6.01,5.993])B(v,.027,rh+.745,.547,.41,.973,wTrim,cornice)
 })
 // 高座东侧的窗带和楼梯墙之间，逐层有一道内凹的露台，板底留三个狭长透光口。
 // 2017 年春天与 2020 年的两张北区照片里，同样的高墙和向外转折的四格窗相接。
 const eastTip=44.845
 cover(23.618,-17.902,6.486,6.288)
 B(23.691,-23.89,.018,6.482,18.067,eastTip-.018,0xeee5cf,cornice)
 B(23.691,-23.923,eastTip,6.567,18.143,.214,wCap,roof)
 B(24.478,-17.357,eastTip+.212,2.031,2.776,.243,0x7f7363,screenWall)
 B(24.604,-17.21,eastTip+.453,.064,.069,1.454,0xb8b4a9)
 for(let k=1;k<=47;k++){
  let y=.92*k
  B(23.676,-14.849,y,6.431,.026,.03,0xdacfb8)
  B(26.939,-17.955,y,.024,6.162,.031,0xd3c9b7)
 }
 for(let j=0;j<rearFloors;j++){
  let y=j===0?.064:F0+rf*j-.17
  B(19.335,-19.147,y,2.249,3.775,.205,0xc6bda9,cornice)
  B(19.335,-14.624,y+.013,2.301,.171,.282,cream)
  for(let k=0;k<4;k++)B(19.335,-14.829-k*.772,y-.028,2.226,.402,.214,cream,cornice)
  for(let s of duo)B(19.335+s*.986,-15.931,y,.265,2.761,.207,cream)
  B(18.188,-17.953,y,.179,5.843,.941,0xe5ddc5,cornice)
  B(18.175,-17.921,y+.922,.217,5.993,.071,0xbbb4a2,cornice)
  for(let s of duo)B(19.383+s*1.003,-14.723,y,.177,.218,rf+(j===0?.395:.039),cream)
 }
 // 两张仰视近照均未拍到入口下缘，靠塔一侧的低阶和内退玻璃门按同楼简化。
 B(19.332,-17.791,0,2.216,6.224,.397,0xbab4a4,stone)
 for(let k=0;k<3;k++){
  let z=-13.763-k*.368
  B(19.331,z,.005,2.227,.377,.096+k*.132,0xaeaa9f)
  B(19.331,z+.017,.089+k*.132,2.263,.391,.044,0xd7cebd,cornice)
 }
 B(19.331,-16.474,.394,2.061,.152,3.112,0x556162)
 B(19.331,-16.384,.497,1.903,.071,2.893,0x384c55,curtain,.434)
 B(19.331,-16.329,.497,.054,.048,2.897,alloy)
 B(19.331,-16.327,2.868,1.969,.047,.061,alloy)
 for(let s of duo)B(19.331+s*.131,-16.265,1.417,.042,.071,.478,0xc4ccca)
 // 底层窄雨篷铺几格灰玻璃，钢梁落在靠外的一根方柱上。
 B(19.221,-12.831,3.744,5.421,4.142,.103,0xacc1bc,45)
 for(let i=0;i<=3;i++)B(16.549+i*1.78,-12.847,3.581,.105,4.198,.205,shadeRail)
 for(let i=0;i<=2;i++)B(19.217,-14.914+i*2.067,3.559,5.495,.128,.245,shadeRail)
 B(16.714,-10.919,.025,.428,.463,3.626,wTrim)

 // 东北角弧墙，按转折分成三段。下部每三组小方窗之间留宽缝，上层条窗退后。
 // 天际线结合苏大时景与平面轮廓估算，背侧窗带只作示意。
 const eastArc=[[26.384,-20.89],[32.678,-21.624],[38.898,-23.613],[44.172,-26.574]]
 const roundFloors=7,roundHigh=F0+rf*roundFloors
 for(let j=0;j<3;j++){
  let [x,z]=eastArc[j],[u,v]=eastArc[j+1],a=atan2(z-v,u-x),w=hypot(u-x,v-z)
  at((x+u)*.5,(z+v)*.5,a,()=>{
   let roofY=roundHigh+rf*3,dep=11.391,bay=w*.282
   cover(0,-dep*.5,w,dep)
   B(0,-dep*.5,.006*j,w+.032,dep,roundHigh-.006*j,0xe0d6bc,cornice)
   B(0,-dep*.5,roundHigh-.035,w+.051,dep+.059,.127,0xe3dcc6,roof)
   // 每段拆三片短切面，外弧从高墙边连续转到东端。
   for(let i=-1;i<=1;i++){
    let t=w/3,bow=t*.069
    at(i*t,(1-.5*abs(i))*bow,.069*i,()=>{
     B(0,-.094,.017,t+.033,.206,roundHigh-.021,0xe0d6bc,cornice)
     for(let k=0;k<roundFloors;k++){
      let y=F0+rf*k+1.021,bx=-i*(t-bay)
      B(bx,.049,y,1.069,.108,1.271,0x3e4849,pane,nv(i+2,k,j+70))
      B(bx,.114,y+.575,1.094,.041,.157,0xe8dfc9)
      B(bx,.122,y,.123,.047,1.274,0xe1d7bf)
      B(bx,.109,y-.05,1.097,.101,.066,fin)
      for(let k0=0;k0<4;k0++)B(.004,.018,F0+rf*k+.159+k0*rf/4,t+.017,.025,.023,0xd6cbb5)
     }
     B(0,-.014,roundHigh,.017+t,.213,.086,0xe7dec5,cornice)
    })
   }
   B(0,-dep*.5-.621,roundHigh+.061,w+.053,dep-1.174,rf*3-.061,wWall,cornice)
   for(let i=0;i<3;i++){
    let y=roundHigh+rf*i+.975
    for(let s of duo){
     let bx=w*.226*s
     B(bx,-1.159,y,w*.349,.148,1.432,0x414d52,sash,nv(j,i,s+5))
     B(bx,-1.082,y-.067,w*.364,.171,.087,0xddd9cd,cornice)
    }
   }
   B(0,-dep*.5-.577,roofY-.009,w+.072,dep-1.049,.229,wCap,roof)
   B(0,-1.314,roofY+.21,w+.077,.294,.56,wTrim,6)
   B(0,-dep+.133,roofY+.184,w+.067,.296,.602,wTrim,6)
   for(let j1=0;j1<roundFloors+3;j1++){
    let y=F0+rf*j1+.964
    B(0,-dep-.027,y,w-.96,.134,1.553,gSash,sash,nv(j,j1,123))
    B(0,-dep-.104,y+1.534,w-.776,.352,.108,wTrim,cornice)
   }
   if(j===2)at(w*.5,-dep*.5,H,()=>{
    for(let k=0;k<roundFloors+3;k++){
     for(let z of [-1.492,1.523]){
      B(z,.061,F0+rf*k+.945,1.851,.127,1.468,gSash,sash,nv(k,j,142))
      B(z,.09,F0+rf*k+.906,2.05,.195,.071,wTrim,cornice)
     }
    }
    B(.53,.055,roofY+.22,10.034,.113,.549,fin)
   })
  })
 }

 // 运动场望去，工科楼西廊下的五个洞口各不相同。最南端稍稍挡住后排楼梯房。
 const gwN=-20.938,gwS=2.414,gwMid=(gwN+gwS)*.5,gwLen=gwS-gwN
 const gwStep=gwLen/5,gwFloor=4.463,gwSpan=3.501
 cover(-29.954,gwMid,15.283,gwLen)
 B(-29.641,gwMid,.003,14.673,gwLen+.014,4.247,wWall,6)
 B(-26.945,3.716,.017,9.403,2.678,4.214,wWall2,6)
 B(-29.647,gwMid,4.243,14.741,gwLen+.046,.212,wDeck,roof)
 B(-26.951,3.692,4.23,9.42,2.612,.219,wDeck,roof)
 // 女儿墙的转角下方有一小片格窗。窗上一道细檐贯穿五跨。
 B(-37.249,-8.754,.009,.682,24.281,5.016,0xe8e4d7,6)
 B(-37.237,-8.751,5.023,.727,24.348,.104,0xf0ebdf,roof)
 B(-37.601,-8.768,3.799,.058,24.21,.047,0xc5c1b7)
 at(-37.59,-9.121,-H,()=>{
  for(let [j,w] of [1.274,2.374,2.429,2.934,1.562].entries()){
   let u=(j-2)*4.541
   B(u,.035,2.672,w+.089,.103,.676,0xc5bfb2)
   B(u,.071,2.724,w,.102,.566,gDeep,pane,nv(j,2,141))
   if(j>0&&j<4)B(u,.129,2.699,.064,.054,.611,alloy)
   if(j===2){
    B(u,.057,.041,w-.006,.132,2.402,0xb2b2a9)
    for(let k=1;k<=14;k++)B(u,.119,.085+k*.154,w-.053,.034,.039,0x97978e)
    for(let s of duo)B(u+s*(w+.066)*.5,.102,.059,.084,.121,2.421,0x847d72)
   }else{
    B(u,.048,.712,w+.058,.121,1.779,0xbeb9ac)
    B(u,.094,.801,w-.089,.126,1.681,gDeep,pane,nv(3,j,143))
    B(u,.123,.702,w+.173,.241,.102,fin)
    let n=[1,3,0,4,1][j]
    for(let i=1;i<n;i++)B(u+(w-.078)*(i/n-.5),.157,.811,.062,.073,1.681,alloy)
    if(n===1)B(u,.151,1.709,w-.046,.069,.054,alloy)
   }
  }
  B(0,.26,2.459,20.339,.627,.132,0xd9d3bc,cornice)
  B(.002,.571,2.436,20.392,.082,.149,0xe6e1d4,6)
  for(let j=0;j<7;j++){
   let u=10.079-j*2.963
   B(u,.028,4.226-.451*(j%3),.067+.029*(j%2),.061,.764+.437*(j%3),0xdedbcc)
  }
 })
 B(-37.327,3.417,1.179,.448,.099,1.847,0x566061)
 for(let j=0;j<8;j++)B(-37.32,3.472,1.262+j*.226,.476,.048,.057,alloy)
 for(let j=0;j<2;j++){
  const z=3.646+j*.167
  B(-37.131,z,.108,.119,.119,4.111,0x897b67)
  B(-37.12,z,4.133,.317,.146,.148,0x8e8270)
  for(let h of [.679,1.984,3.417])B(-37.142,z,h,.139,.154,.097,0x706b62)
 }

 // 西面赛场正照能看到四根明柱、五个开间。顶盖在靠北塔处缩短半跨，
 // 其下三层走廊一直抵到塔楼。外排立柱越过米色梁边，较细的横杆在柱后。
 const gwX=-31.758,gwMetal=0x776e61
 for(let side of duo){
  const x=gwX+side*2.582,rx=x-side*.269
  for(let i=1;i<5;i++){
   const z=gwN+i*gwStep
   for(let k=0;k<3;k++)B(x,z,gwFloor-.036,.438,.437,10.457,wTrim,6,0,k*PI/6)
  }
  for(let j=0;j<3;j++){
   const y=gwFloor+j*gwSpan
   for(let h of [.143,.394,.645,.896])B(rx,gwMid,y+h,.049,gwLen+.017,.044,gwMetal)
   for(let i=0;i<15;i++)B(rx,gwN+(i+.183)*gwStep/3,y-.032,.069,.064,1.056,gwMetal)
   B(rx,gwMid,y+.989,.084,gwLen+.013,.073,0xa18d6d,6)
  }
 }
 for(let j=0;j<3;j++){
  const len=gwLen-(j===2?gwStep*.503:0),z=gwS-len*.5,y=gwFloor+(j+1)*gwSpan
  B(gwX,z,y-.431,5.02,len+.051,.419,wWall2,6)
  for(let s of duo)B(gwX+s*2.364,z,y-.849,.309,len+.027,.861,wWall,6)
  for(let i=0;i<5;i++){
   let v=gwN+(i+.5)*gwStep+(j===2&&i===0?.934:0)
   for(let s of duo){
    B(gwX+s*1.527,v,y-.469,.197,.201,.046,0x605d58)
    B(gwX+s*1.526,v,y-.489,.12,.118,.027,0xffedc6,bulb,nv(j,i,45+s))
   }
  }
 }
 const gwRoof=gwFloor+gwSpan*3,gwL=gwLen-.5*gwStep,gwZ=gwS-gwL*.5
 B(gwX,gwZ,gwRoof-.042,5.906,gwL+.143,.264,0xd8d6ca,roof)
 for(let i=0;i<6;i++)B(gwX+(i-2.5)*1.083,gwZ,gwRoof+.215,.167,gwL+.166,.147,wTrim,6)

 // 方窗楼的五层窄窗有浅色抹口，最下面一排较窄，个别窗扇打开。
 const westTop=17.236
 cover(-34.311,6.23,5.358,7.633)
 B(-34.311,6.23,0,5.358,7.633,westTop,0xede9dd,6)
 B(-36.976,6.23,.009,.079,7.623,3.125,0xd2cfc5,6)
 B(-34.31,6.229,westTop,5.339,7.606,.103,wDeck,roof)
 for(let j=0;j<5;j++){
  const y=j*3.318
  B(-36.999,6.23,y+3.069,.083,7.636,.043,0xc9c2b5)
  B(-34.311,10.058,y+3.061,5.341,.068,.041,0xc9c2b5)
  for(let u of duo){
   const z=6.24+u*1.922,w=j===0?.563:.759
   B(-37.035,z,1.103+y,.134,w+.083,1.194,0xbdb8a8)
   B(-37.069,z,1.138+y,.148,w,1.112,0x283840,pane,nv(j,4,155))
   B(-37.107,z,1.042+y,.18,w+.111,.089,0xd6cdbb,6)
   if(j===0||j===1&&u===1||j===4&&u===-1){
    const a=u*.46
    at(-37.261,z+a*.061,-H+a,()=>{
     B(0,0,y+1.166,w*.846,.077,1.024,0x536168,pane,.231)
     for(let s of duo)B(s*w*.439,0,y+1.134,.042,.088,1.097,0x9c9a8e)
    })
   }
  }
 }
 // 开敞顶的两端为实柱，西檐下有横开条缝。靠玻璃楼梯的一端与高墙相接。
 const gwH=19.842
 for(let s of duo)for(let v of duo)B(-34.311+s*2.349,6.224+v*3.424,westTop+.046,.542,.584,gwH-westTop,wTrim,6)
 for(let s of duo){
  B(-34.399+s*3.354,6.253,gwH-.088,1.142,10.173,.223,wTrim,6)
  B(-34.396,6.246+s*4.619,gwH-.103,5.613,.923,.247,wTrim,6)
 }
 for(let i=0;i<12;i++)B(-34.4,2.167+i*.743,gwH-.063,5.595,.518,.175,wTrim,6)
 // 半圆梯从侧看是六段弧窗。北侧米色隔墙与透空高檐框住玻璃，
 // 白腰线正对方窗楼上层小窗，弧面中有几扇略向外支出的气窗。
 const gsTop=21.227,gsX=-36.197,gsZ=13.762,gsY=1.368,gsRise=3.316
 const gsR=2.449,gsDa=.211,gsPanel=2*Math.tan(gsDa*.5)*(gsR+.123)
 cover(-35.85,15.34,5.667,6.609)
 B(-36.954,10.993,.009,1.921,1.904,19.49,wWall2,6)
 B(-37.581,11.813,.014,3.296,.363,gsTop-.013,wTrim,6)
 B(-36.884,gsZ,.013,1.827,3.596,gsTop-.01,0x7b8487,6)
 B(-37.007,15.575,.014,2.168,.324,gsTop-.012,wTrim,6)
 B(-34.806,13.684,19.37,3.117,4.118,gsTop-19.339,wWall2,6)
 B(-36.056,17.944,18.467,.369,.394,gsTop-18.442,wWall,6)
 for(let j=0;j<5;j++)B(-37.587,11.616,2.176+j*3.848,3.279,.068,.048,wSeam)
 for(let i=0;i<7;i++){
  at(gsX,gsZ,-H+(i-3)*gsDa,()=>{
   const steel=0xc4c3b8,r=gsR
   B(0,r,.012,gsPanel+.027,.237,1.445,0xdedbcf,6)
   B((i-3)*.001,r+.11,.043,gsPanel+.049,.108,.211,wPlinth,6)
   for(let j=0;j<6;j++){
    const y=gsY+j*gsRise,h=min(gsTop-y-.394,gsRise-.387)
    B(0,r,y+.379,gsPanel+.026,.193,h+.051,(j+i)%4===2?0x596d77:0x637681,pane,nv(i,j,170))
    B(0,r+.054,y,gsPanel+.063,.287,.412,wTrim,6)
    B(gsPanel*.481,r+.105,y+.393,.048,.096,h,steel,6)
    for(let k=1;k<=5;k++)B(0,r+.131,y+.395+h*k/6,gsPanel+.014,.055,.042,steel,6)
    if(i===3&&(j===0||j===3||j===5)||i===5&&(j===1||j===4)||i===1&&j===2){
     let a=y+.382+h*(i===3?.333:.5)
     B(0,r+.18,a+.027,gsPanel-.029,.111,h/6-.021,0x42565f,pane,.339)
     B(0,r+.267,a,gsPanel,.062,.058,0xe2dfce)
     for(let d of duo)overheadBar(d*.235,r+.258,a,d*.235,r+.146,a+h/6,.036,0xeee7cc)
    }
   }
  })
 }
 // 主楼在弧梯南侧退后，只有小块灰玻璃能从跑道看见。
 for(let j=0;j<5;j++){
  let y=F*j+1.634
  B(-36.092,16.897,y,.204,1.902,1.446,0x445663,sash,nv(j,31))
  B(-36.281,16.899,y+1.034,.697,1.992,.141,0xcfc6b5,6)
 }
 B(-35.729,15.422,gsTop-.023,7.184,7.719,.383,wTrim,6)
 B(-35.737,15.394,gsTop+.343,7.301,7.853,.116,wCap,roof)

 // 中北东侧的玻璃廊
 cover(13.5,-8.0,5.8,25.97)
 B(13.5,-8.0,.018,5.4,26.1,F0,wPlinth,cornice)
 B(13.5,-8.0,F0+.018,5.4,26.1,H4-F0-.036,wWall,stone)
 flatRoof(13.5,-8.0,5.4,26.1,H4,.58,.018,'ew')
 for(let i=0;i<4;i++)B(11.875+i*1.086,-7.96,H4+.212,.166,25.61,.144,wTrim,cornice)
 for(let dir of duo){
  at(13.5+dir*2.7,-8.0,dir*H,()=>{
   for(let i=0;i<=3;i++)B((i/3-.5)*21.31,.14,F0+.02,.42,.28,H4-F0-.04,wTrim,stone)
   for(let j=0;j<4;j++){
    let wy=yFloors[j]+.76+.02
    for(let i=0;i<3;i++)B(((i+.5)/3-.5)*21.31,.05,wy,6.37,.22,2.28,gCurtain,curtain,nv(i,j,121+dir))
    B(0,.14,wy-.14,22.39,.30,.22,wTrim,cornice)
   }
  })
 }

 // 4.3 南中西连接翼（x=-36..-28, z=17.6..24.8，无缝衔接中排与西南斜翼）
 cover(-32.0,21.2,8.4,7.6)
 B(-32.0,21.2,.022,8.0,7.2,F0,wPlinth,cornice)
 B(-32.0,21.2,F0+.022,8.0,7.2,H4-F0-.044,wWall,stone)
 flatRoof(-32.0,21.2,8.0,7.2,H4,.56,.022,'ew')
 for(let dir of duo){
  at(-32.0+dir*4.0,21.2,dir*H,()=>{
   for(let j=0;j<4;j++){
    B(0,.05,yFloors[j]+.95+.02,3.6,.22,1.95,gCurtain,curtain,nv(j,2,131+dir))
    B(0,.14,yFloors[j]+.78+.02,4.4,.28,.18,wTrim,cornice)
   }
  })
 }

 // 4.4 南中东连接翼（x=24..31, z=17.6..22.4，4层连廊）
 cover(27.5,20.0,7.4,5.2)
 B(27.5,20.0,.022,7.0,4.8,F0,wPlinth,cornice)
 B(27.5,20.0,F0+.022,7.0,4.8,H4-F0-.044,wWall,stone)
 flatRoof(27.5,20.0,7.0,4.8,H4,.56,.022,'ew')
 for(let dir of duo){
  at(27.5+dir*3.5,20.0,dir*H,()=>{
   for(let j=0;j<4;j++){
    B(0,.05,yFloors[j]+.85+.02,2.8,.22,2.10,gCurtain,curtain,nv(j,3,137+dir))
    B(0,.14,yFloors[j]+.68+.02,3.4,.28,.18,wTrim,cornice)
   }
  })
 }
}

// Former Jinghai Girls' School. The gates, groups of mullioned lights
// and green coping survive in the west-gate and Yifu street panoramas.
function languageSchoolEntrance(){
 const ca=0xcac5b3,sill=0xb0ada1,dark=0x26322f,rail=0x434437,door=0x28312f,glass=0x395952
 B(0,.104,.28,5.836,.456,3.97,0x9c9b91,fired)
 B(0,.254,.37,3.556,.41,3.978,ca,stone)
 B(0,.42,.413,2.569,.224,3.003,dark)
 B(0,.579,.461,2.387,.135,2.201,door)
 for(let j=0;j<11;j++)B(0,.647,.495+j*.195,2.331,.048,.022,0x3e4944)
 B(0,.596,2.672,2.432,.108,.755,glass,sash,.247)
 B(0,.704,2.643,2.453,.129,.118,dark)
 B(0,.702,.493,.052,.103,2.19,rail)
 at(0,.692,0,()=>{
  vault(2.551,.385,.143,door,0,7)
  at(0,.033,0,()=>archTrim(2.54,.365,.124,.156,0x8b8577,stone,10))
 },3.029)
 B(0,.597,3.517,3.263,.349,.781,ca,stone)
 lettering(0,.788,3.883,'外国语学院',2.808,.494,0x6b332a,false,false,true)
 B(0,.582,4.27,3.796,.666,.167,0xe2ddcf,6)
 for(let s of duo){
  B(s*1.488,.612,.329,.292,.432,2.816,ca,stone)
  B(s*1.464,.707,.32,.384,.488,.376,sill,stone)
  B(s*1.498,.653,3.107,.377,.549,.147,sill,6)
  for(let i=0;i<3;i++){
   let y=1.104+i*.533
   B(s*2.251,.358,y,1.103,.129,.471,0xb89a57,6)
   for(let j=0;j<2;j++)B(s*2.251,.435,y+.164+.116*j,j===1?.458:.721,.041,.03,0x7c6737)
  }
  B(s*2.243,1.289,.32,.576,.576,.474,0x483931)
  B(s*2.243,1.289,.761,.681,.681,.116,0x69503c,6)
  for(let j=0;j<5;j++)B(s*2.243+sin(j*1.25)*.227,1.288+.184*cos(j*1.25),.847,.285,.271,.429+.137*sin(j*2.37),0x477143)
 }
 B(0,1.04,0,5.88,2.102,.453,0xbcb8ac,stone)
 at(0,2.086,0,()=>steps(5.79,1.43,.434,4,0xc6c2b8))
 for(let x of [-12.86,-11.575,-10.284,-6.64,4.198,5.489,6.773]){
  B(x,.58,.742,1.164,.737,.813,0xdddcd6,condenser)
  B(x,.572,.657,1.206,.877,.093,0x8d908e,6)
 }
}
function jinghaiHouse(hall){
 const w=hall?31.57:40.42,d=hall?13.538:17.82,h=hall?9.825:10.84
 const brickwork=hall?0x848484:0x989692,trim=hall?0xc5baa5:0xd7d5ca,dark=0x626562,frame=0x386159
 const seam=0x769890,slide=0x92b6aa,rise=hall?2.238:3.26
 cover(0,0,w,d)
 B(0,0,0,w,d,h,brickwork,fired)
 B(0,0,0,w+.18,d+.18,.578,0x726f6b,stone)
 B(0,0,.566,w+.26,d+.26,.123,trim,6)
 function lights(x,y,b,c,n,seed,curtain){
  // Deep limestone surround and green casements behind a second row of stone mullions.
  B(x,.048,y-.048,b+.29,.21,c+.213,trim,stone)
  B(x,.171,y+.041,b,.112,c-.051,frame)
  for(let i=0;i<n;i++){
   let u=x+b*((i+.5)/n-.5),q=(seed+i*7)%11/11
   B(u,.215,y+.139,b/n-.148,.067,c-.267,curtain?(q<.37?0x6d9e87:0x659181):(hall?0x304f51:0x325c56),3,q)
   if(!hall&&c>2){
    B(u,.258,y+.133,.036,.06,c-.266,0x6d9b8e)
    B(u,.261,y+c*.383,b/n-.14,.068,.042,0x6d9b8e)
   }
   if(i)B(u-b/(2*n),.208,y+.014,.154,.264,c-.014,trim,stone)
  }
  if(c>2.34)B(x,.262,y+c*.731,b+.013,.211,hall?.165:.129,hall?trim:0x94c3b5,6)
  B(x,.129,y-.137,b+.411,.466,.141,0xb8ab96,6)
 }
 function stoneDoor(span,title){
  B(0,.142,.268,span+.99,.648,3.461,trim,stone)
  B(0,.421,.37,span,.192,3.08,0x243935)
  B(0,.534,.42,span-.2,.116,2.226,0x644737,18)
  B(0,.551,2.743,span-.184,.164,.576,0x3c5752,14,.25)
  for(let s of duo)B(s*(span*.5+.179),.45,.133,.314,.47,3.565,0xaaa394,stone)
  B(0,.364,3.646,span+1.28,.93,.186,0xcabda5,6)
  B(0,.331,3.806,span+1.04,.89,.154,0xa99b83,6)
  B(0,.55,3.124,span-.152,.092,.468,trim,stone)
  lettering(0,.615,3.383,title,1.714,.335,0x3a332b)
  B(0,.721,0,span+1.04,1.45,.39,0x948f83,stone)
  at(0,1.44,0,()=>steps(span+1.14,1.246,.307,3,trim))
 }
 for(let s of duo)at(0,s*d*.5,s>0?0:PI,()=>{
  const n=hall?5:9,entryFront=s>0
  lineOf(n,w-1.54,(x,step,i)=>{
   let centre=abs(x)<.01,b=hall?3.13:2.978
   if(centre&&entryFront){if(hall)stoneDoor(2.792,'敬贤堂');else languageSchoolEntrance()}
   else lights(x,1.187,b,hall?2.953:2.396,3,i,hall)
   lights(x,hall?6.56:5.22,b,hall?2.146:2.41,3,i+6,hall)
   if(!hall){
    // Short upper lights beneath the shallow metal roof.
    lights(x,8.827,2.36,1.467,3,i+9,false)
    if(i===1||i===7)B(x+.644,.548,4.251,1.08,.755,.711,0xcfcac0,condenser)
   }
   if(i&&hall)B(x-step*.5,.086,.682,.52,.382,h-.653,0x777773,fired)
  })
  for(let a of duo){
   B(a*(w*.5-.562),.285,.162,.154,.153,h-.186,0xd2cfc1)
   for(let y of [.372,4.421,h-.303])B(a*(w*.5-.562),.278,y,.178,.235,.137,0x99968d)
  }
  B(0,.098,h-.166,w+.233,.513,.19,0x618079,6)
 })
 // Soft blue-grey sheet roof. The ends have raised gable walls, rather
 // than overhanging tiles. The stone cap steps up past the rake.
 let layers=9,dz=rise/layers
 for(let j=0;j<layers;j++){
  let depth=(1-j/layers)*(d+.62)
  B(0,0,h+j*dz,w-.17,depth,dz+.018,tint(slide,.895+.011*j),5)
  for(let a of duo){
   B(a*(w/2-.082),0,h+j*dz-.088,.317,depth-.47,dz+.462,brickwork,fired)
   B(a*(w/2-.081),0,h+(j+1)*dz+.331,.399,depth-.329,.106,0xabaaa4,6)
  }
 }
 B(0,0,h+rise,w-.124,.588,.236,seam,6)
 for(let a of duo)at(a*w*.5,0,a*H,()=>{
  if(hall){
   for(let b of duo){
    lights(3.761*b,1.497,1.79,2.829,2,b+2,true)
    lights(3.761*b,6.542,1.83,2.029,2,b+4,true)
   }
   lights(0,1.41,2.036,2.75,2,3,true)
   B(0,.067,6.22,2.502,.287,3.977,0x7f807c,fired)
   B(0,.202,10.14,2.61,.572,.193,0xb3b3a5,6)
  }else{
   for(let j=0;j<3;j++){
    for(let b of duo)lights(4.882*b,1.222+j*3.773,1.861,j===2?1.531:2.556,2,j+2,false)
    if(j!==0)lights(0,1.016+j*3.763,1.512,1.757,2,j+5,false)
   }
   B(0,.118,h+.352,2.34,.268,.753,0x484847,29)
   for(let s of duo)B(s*7.62,.09,.548,.372,.311,h-.44,0x797775,fired)
  }
 })
}
// 景海绿楼（原名绿波楼）：两层冷灰青砖主体 + 阁楼长排浅色气窗 + 北端一层矮平房附楼 + 南偏西向石拱入口
function greenHall(){
 // 建筑色板：冷灰青砖、灰砖窗楣、风化石材、深灰褐缓坡屋顶、浅色阁楼窗棂、深木门
 const brickCol=0x807f74,brickShade=0x716e62,brickLight=0x86857c
 const redLintel=0x64635b,plinthCol=0x80796d,stoneCol=0xb4b0a5,stoneLight=0xc3bfb4,stoneSill=0xa2a098
 const tileCol=0x6a5b50,ridgeCol=0x594a40,eaveDark=0x4f443e,eaveTrim=0x7c746c
 const frameDark=0x1d7368,glassWin=0x3f5d60,dormerGlass=0x334747,dormerTrim=0x26685d
 const doorWood=0x8a3825,doorInset=0x64271a,doorMetal=0xc8b282,pipeCol=0x4b5156

 // 尺寸与定位（调用时旋转 a:-H，故局部 +z 朝西、+x 朝南、-x 朝北）
 const mainW=12.61,mainD=13.13,halfD=mainD*.5
 const mainMinX=-5.15,mainMaxX=mainMinX+mainW,mainX=(mainMinX+mainMaxX)*.5
 const annexLen=2.68,annexMinX=mainMinX-annexLen,annexX=(annexMinX+mainMinX)*.5
 const annexD=11.80,annexZ=.30
 const plinthH=.68,doorX=.754

 // 地面树障覆盖：主楼、北端矮附楼与入口台阶区（西侧入口道路留空）
 cover(mainX,0,mainW+.24,mainD+.24)
 cover(annexX,annexZ,annexLen+.24,annexD+.24)
 cover(doorX,7.42,3.56,1.76,0,.72)

 // 局部辅助：青砖墙窗（石窗台 + 灰砖窗楣 + 退凹窗框 + 实体竖梃与横档 + sash 亮窗）
 function makeWin(cx,cy,w,h,panes,vLit){
  B(cx,.074,cy-.104,w+.119,.193,.116,stoneSill,stone)
  B(cx,.045,cy+h,w+.192,.124,.172,redLintel,33)
  B(cx,.042,cy,w+.065,.107,h,0x293c3b)
  B(cx,.102,cy+.062,w-.073,.049,h-.108,glassWin,pane,vLit)
  B(cx,.117,cy+h*.739,w+.032,.079,.086,frameDark)
  B(cx,.116,cy,w+.057,.067,.065,frameDark)
  B(cx,.123,cy+h-.062,w+.064,.075,.073,frameDark)
  for(let i=0;i<=panes;i++){
   let mx=cx+(i/panes-.5)*(w-.039)
   B(mx,.137,cy+.028,.063,.087,h-.062,frameDark)
  }
  for(let j=0;j<panes;j++){
   let mx=cx+((j+.5)/panes-.5)*w
   B(mx,.128,cy+.027,.024,.046,h-.065,0x276a66)
   if(j%3===1&&vLit<.43)B(mx,.118,cy+h*.126,w/panes-.085,.026,h*.564,0x739194,pane,vLit*.63)
  }
  for(let f of [.402,.874])B(cx,.124,cy+h*f,w-.025,.054,.027,0x245e5c)
 }
 // 局部辅助：阁楼老虎窗（绿框长格窗 + 实体窗梃 + 两侧挡墙 + 三层缓坡瓦顶无缝嵌入主坡顶）
 function makeDormer(cx,w,panes,fz,back0,back2,vA,vB){
  const wy=9.10,wh=1.28
  B(cx,fz+.08,9.02,w+.16,.20,.08,dormerTrim,cornice)
  B(cx,fz+.07,wy+wh,w+.16,.18,.08,dormerTrim,cornice)
  B(cx,fz+.07,wy+wh*.66,w-.16,.08,.07,dormerTrim)
  if(panes>=5){
   const hw=(w-.28)*.5
   B(cx-hw*.5,fz+.01,wy+.02,hw-.04,.10,wh-.04,dormerGlass,sash,vA)
   B(cx+hw*.5,fz+.01,wy+.02,hw-.04,.10,wh-.04,dormerGlass,sash,vB)
  }else{
   B(cx,fz+.01,wy+.02,w-.26,.10,wh-.04,dormerGlass,sash,vA)
  }
  for(let i=0;i<=panes;i++){
   let mx=cx+(i/panes-.5)*(w-.14)
   B(mx,fz+.08,wy,i===0||i===panes?.14:.08,.12,wh,dormerTrim)
  }
  const cheekD=back0+fz
  for(let s of duo){
   B(cx+s*(w*.5-.11),fz-cheekD*.5,9.02,.22,cheekD,1.44,brickShade,33)
  }
  // 老虎窗挑檐与三层缓坡瓦顶（逐层后退并深入主坡顶内部，避免缝隙与穿插）
  B(cx,fz+.14,10.44,w+.40,.46,.08,eaveDark,cornice)
  const stepF=(back2-back0)*.95
  for(let k=0;k<3;k++){
   let rw=w+.36-k*.30
   let zFront=fz+.30-k*stepF
   let zBack=-(back0+(back2-back0)*(k*.5))
   let segD=zFront-zBack
   B(cx,(zFront+zBack)*.5,10.52+k*.20,rw,segD,.20,tint(tileCol,1.02-k*.02),pantile,0)
  }
  B(cx,-back2+.22,11.12,w-.52,.56,.08,ridgeCol,roof)
 }

 // 1. 主楼青砖核心体块、石砌勒脚、水平砖线、转角砖柱与落水管
 B(mainX,0,0,mainW+.20,mainD+.20,plinthH,plinthCol,stone)
 B(mainX,0,plinthH,mainW+.28,mainD+.28,.12,stoneSill,cornice)
 B(mainX,0,plinthH+.12,mainW,mainD,8.52-plinthH-.12,brickCol,33)
 // 二层窗台线与檐下砖砌叠涩腰带（西立面腰线避开门廊拱券段）
 B(-2.81,halfD+.03,4.52,4.62,.10,.14,brickLight,33)
 B(4.729,halfD+.03,4.52,5.453,.10,.14,brickLight,33)
 B(mainX,-halfD-.03,4.52,mainW+.10,.10,.14,brickLight,33)
 for(let s of duo){
  B(mainX,s*(halfD+.05),8.34,mainW+.16,.16,.18,brickShade,33)
  B(mainX+s*(mainW*.5+.03),0,4.52,.10,mainD+.10,.14,brickLight,33)
  B(mainX+s*(mainW*.5+.05),0,8.34,.16,mainD+.16,.18,brickShade,33)
 }
 // 四角略微出挑的青砖角柱
 for(let sx of duo)for(let sz of duo){
  B(mainX+sx*(mainW*.5-.16),sz*(halfD-.16),plinthH+.12,.40,.40,8.52-plinthH-.12,brickLight,33)
 }
 // 西面入口左侧与东面背墙暗色落水管
 B(-4.71,halfD+.07,.10,.10,.10,8.42,pipeCol)
 B(-4.71,halfD+.22,8.40,.10,.36,.10,pipeCol)
 B(4.35,-halfD-.07,.10,.10,.10,8.42,pipeCol)
 B(4.35,-halfD-.22,8.40,.10,.36,.10,pipeCol)

 // 2. 主楼出挑檐口、深灰褐缓坡四坡屋顶与脊顶（檐口约 8.65，屋脊最高 12.26）
 B(mainX,0,8.52,mainW+1.04,mainD+1.04,.10,eaveTrim,cornice)
 B(mainX,0,8.62,mainW+1.20,mainD+1.20,.08,eaveDark,cornice)
 const roofBaseW=mainW+1.20,roofBaseD=mainD+1.20
 B(mainX,0,8.70,roofBaseW,roofBaseD,.32,tint(tileCol,.97),pantile,0)
 for(let i=1;i<9;i++){
  let t=i/9
  let rw=roofBaseW-8.60*t,rd=roofBaseD-13.20*t
  B(mainX,0,9.02+(i-1)*.385,rw,rd,.385,tint(tileCol,.97+t*.09+(i%2)*.015),pantile,0)
 }
 // 屋脊压瓦与两端脊头（roof 材质可积雪，总高 12.26 <= 12.3）
 const ridgeW=roofBaseW-8.60
 B(mainX,0,12.10,ridgeW+.44,1.16,.16,ridgeCol,roof)
 for(let s of duo)B(mainX+s*(ridgeW*.5+.18),0,12.16,.34,.52,.12,tint(ridgeCol,1.08),roof)
 // 屋顶后坡低矮青砖烟囱（不超屋脊 12.3）
 B(2.85,-1.10,10.55,.86,.86,1.42,brickShade,33)
 B(2.85,-1.10,11.97,.98,.98,.15,brickLight,cornice)
 B(2.85,-1.10,12.12,1.04,1.04,.12,stoneSill,roof)

 // West entrance. The arch follows the shallow stone canopy over the wood door.
 at(doorX,halfD,0,()=>{
  B(0,.366,0,2.394,.738,plinthH,stoneCol,stone)
  for(let j=0;j<3;j++){
   const h=plinthH*(3-j)/4
   B(0,.891+j*.296,0,2.327,.308,h,tint(stoneCol,.988-j*.021),stone)
  }
  B(0,.099,plinthH,1.716,.21,2.633,stoneSill,stone)
  B(0,.217,plinthH,1.37,.127,2.372,doorInset)
  for(let s of duo){
   B(s*.316,.304,plinthH+.018,.607,.098,2.211,doorWood)
   for(let [y,h] of [[.845,.685],[1.668,1.121]])B(s*.318,.363,y,.417,.048,h,doorInset)
   B(s*.107,.402,1.626,.045,.045,.328,doorMetal)
   const x=s*.966
   B(x,.106,.641,.336,.273,2.782,stoneSill,stone)
   B(x,.381,.587,.399,.493,.175,stoneSill,stone)
   B(x,.396,.761,.339,.374,.532,stoneCol,stone)
   B(x,.383,1.281,.366,.397,.123,stoneLight,cornice)
   B(x,.406,1.402,.262,.287,1.812,stoneCol,stone)
   B(x,.389,3.195,.316,.354,.176,stoneLight,cornice)
   B(x,.337,3.359,.412,.53,.135,stoneSill,stone)
   B(x,.347,3.486,.472,.632,.106,stoneCol,cornice)
  }
  B(0,.194,2.957,1.682,.178,.249,stoneLight,stone)
  for(let j=-7;j<=7;j++)B(j*.099,.293,2.995,.032,.03,.176,0x847d70)
  // Fanlight and the layered soffit are both recessed behind the outside lip.
  for(let j=-6;j<=6;j++){
   const x=j*.178,r=abs(j)/6,h=.479*(1-r*r)
   B(x,.126,3.192,.183,.236,.267+h,j%2?0x998c78:0xaba08c,stone)
   B(x,.391,3.457+h,.185,.753,.178,stoneSill,stone)
   B(x,.406,3.628+h,.187,.822,.083,stoneLight,cornice)
   B(x,.403,3.708+h,.189,.874,.073,0x706d61,roof)
  }
  B(0,.539,3.798,.109,.107,.139,0x463a2b)
  B(0,.536,3.674,.13,.13,.143,0xffefd1,bulb,.72)
 })
 // Glazed green transoms in groups of four, two and one.
 at(0,halfD,0,()=>{
  for(let j=0;j<2;j++){
   makeWin(-2.643,1.288+j*3.673,2.392,1.911,4,.265+.247*j)
   makeWin(4.985,1.288+j*3.673,2.454,1.911,4,.443+.232*j)
  }
  makeWin(.765,4.943,1.191,1.934,2,.712)
  makeWin(2.458,5.354,.652,1.523,1,.254)
  // Two white plates to the right of the door, with separate raised letters.
  for(let j=0;j<2;j++){
   const x=2.829,y=2.784-j*.954
   B(x,.082,y-.403,1.598,.133,.831,0x878788,stone)
   B(x,.157,y-.374,1.568,.067,.776,0xf3f2ed,cornice)
   if(!j){
    B(x-.524,.203,y-.046,.272,.052,.094,0xcf3e28)
    B(x-.524,.208,y-.137,.092,.068,.274,0xcf3e28)
    lettering(x+.154,.211,y+.052,'红十字国际学院',1.017,.146,0x283e43,false,false,true)
   }else{
    lettering(x-.296,.213,y+.047,'苏州大学',.564,.153,0x912c2b,false,false,true)
    lettering(x,.213,y-.118,'人道主义问题治理研究院',1.344,.121,0x283e43)
   }
   B(x+.148,.205,y-(j?.228:.092),.786,.057,.024,0x797e7c)
  }
  B(6.846,.164,3.027,.693,.193,.356,0x343c73,cornice)
  lettering(6.846,.274,3.21,'绿楼',.589,.231)
  B(6.846,.144,2.818,.363,.155,.184,0x343c73,cornice)
  lettering(6.846,.249,2.909,'62',.241,.154)
  B(6.793,.144,1.832,1.034,.125,.759,0xf2f2ed,cornice)
  B(6.482,.213,2.109,.202,.057,.068,0xc1352d)
  B(6.482,.218,2.039,.065,.061,.205,0xc1352d)
  lettering(6.901,.233,2.17,'苏州大学红十字会',.746,.09,0x283e43)
  for(let s of duo){
   let x=s<0?-2.57:4.993
   B(x,.323,0,3.838,.622,.206,stoneCol,stone)
   for(let m=-4;m<=4;m++)B(x+m*.412,.317,.186,.423,.499,.175+.099*cos(6.731*m+s),m%2?0x4f6636:0x537345,2)
  }
 })
 // 东立面 (-z，背面按同类青砖三开间样式推定，含后门与可走踏步)
 at(0,-halfD,PI,()=>{
  makeWin(-5.48,1.50,1.82,1.82,2,.22)
  makeWin(2.38,1.50,2.52,1.82,3,.30)
  makeWin(-5.42,5.26,1.88,1.94,2,.28)
  makeWin(-1.82,5.28,1.64,1.92,2,.42)
  makeWin(2.48,5.24,2.80,1.98,3,.36)
  // 东面次入口（平拱红砖眉 + 双扇深木门 + 三级可走台阶）
  B(-1.82,.05,plinthH,1.76,.10,2.68,doorInset)
  B(-1.82,.08,plinthH+.02,1.54,.08,2.56,doorWood)
  B(-1.82,.11,plinthH+.02,.07,.08,2.56,doorInset)
  B(-1.82,.06,3.36,1.98,.18,.26,redLintel,33)
  B(-1.82,.42,3.62,2.24,.88,.14,eaveDark,cornice)
  B(-1.82,.30,0,2.14,.60,plinthH,stoneCol,stone)
  for(let j=0;j<3;j++)B(-1.82,.76+j*.32,0,1.88,.32,plinthH*(3-j)/4,tint(stoneCol,1-.025*(j%2)),stone)
 })
 // 南山墙 (+x，三段开间，两整层成组窗)
 at(mainMaxX,0,H,()=>{
  makeWin(-3.75,1.50,1.82,1.82,2,.22)
  makeWin(.10,1.50,2.24,1.82,2,.36)
  makeWin(3.85,1.50,1.76,1.82,2,.18)
  makeWin(-3.82,5.26,1.86,1.94,2,.32)
  makeWin(.05,5.24,2.58,1.96,3,.48)
  makeWin(3.82,5.26,1.82,1.94,2,.26)
 })
 // 北山墙 (-x，一层接北端矮楼，二层三开间完整露出)
 at(mainMinX,0,-H,()=>{
  makeWin(-3.72,5.26,1.82,1.94,2,.24)
  makeWin(.08,5.24,2.54,1.96,3,.40)
  makeWin(3.78,5.26,1.84,1.94,2,.28)
 })

 // 5. 阁楼老虎窗：西、东两面各一长排绿框长格窗，南、北坡各一座小老虎窗
 // Above the entrance the full-width masonry interrupts the lower eave.
 at(mainX,halfD,0,()=>{
  makeDormer(0,9.018,8,.122,3.20,4.25,.30,.46)
  B(0,.371,8.215,9.111,.873,2.214,brickCol,33)
  for(let x of [-3.074,0,3.074])at(x,.783,0,()=>makeWin(0,8.696,2.366,1.36,4,.326+.063*x))
  B(0,.372,10.426,9.249,1.13,.173,eaveDark,cornice)
  B(0,.225,10.599,9.312,1.559,.183,tileCol,pantile)
  B(0,.078,10.779,9.104,1.313,.237,tileCol,pantile)
 })
 at(mainX,-halfD,PI,()=>makeDormer(0,7.36,6,-.02,3.20,4.25,.26,.40))
 at(mainMaxX,0,H,()=>makeDormer(0,3.20,3,.16,1.95,2.60,.34,.34))
 at(mainMinX,0,-H,()=>makeDormer(0,3.20,3,.16,1.95,2.60,.24,.24))

 // 6. 北端一层矮平房附楼（向北伸 2.68，总高 4.20 <= 4.21，西立面略退凹）
 const aPlinth=.34,aEaveY=3.26
 B(annexX,annexZ,0,annexLen+.14,annexD+.14,aPlinth,plinthCol,stone)
 B(annexX,annexZ,aPlinth,annexLen+.20,annexD+.20,.10,stoneSill,cornice)
 B(annexX,annexZ,aPlinth+.10,annexLen,annexD,aEaveY-aPlinth-.10,brickShade,33)
 // 矮楼挑檐与靠主楼北墙的三坡缓坡瓦顶（屋顶最高 4.20 <= 4.21）
 B(annexX-.19,annexZ,3.26,annexLen+.38,annexD+.76,.08,eaveTrim,cornice)
 B(annexX-.20,annexZ,3.34,annexLen+.40,annexD+.80,.08,eaveDark,cornice)
 for(let i=0;i<5;i++){
  let t=i/5
  let rw=(annexLen+.40)-2.10*t
  let rd=(annexD+.80)-4.00*t
  let rx=mainMinX-rw*.5
  B(rx,annexZ,3.42+i*.14,rw,rd,.14,tint(tileCol,.95+t*.07+(i%2)*.015),pantile,0)
 }
 B(mainMinX-.24,annexZ,4.12,.48,annexD-3.10,.08,ridgeCol,roof)

 // 矮楼西立面（实拍左端：近主楼一扇青砖窗 + 北端小门与浅色门眉、两级可走踏步）
 at(0,annexZ+annexD*.5,0,()=>{
  makeWin(-5.85,.96,1.08,1.62,2,.24)
  B(-7.12,.04,aPlinth,1.02,.10,2.14,doorInset)
  B(-7.12,.07,aPlinth+.02,.86,.08,2.06,doorWood)
  B(-7.12,.07,2.48,1.18,.18,.18,stoneLight,cornice)
  B(-7.12,.09,2.66,.88,.16,.14,stoneCol,stone)
  B(-7.12,.16,0,1.20,.32,aPlinth,stoneCol,stone)
  B(-7.12,.48,0,1.20,.32,aPlinth*.5,stoneSill,stone)
 })
 // 矮楼北立面（三扇均布青砖窗）
 at(annexMinX,0,-H,()=>{
  makeWin(annexZ-3.45,.96,1.52,1.58,2,.20)
  makeWin(annexZ,.96,1.58,1.58,2,.32)
  makeWin(annexZ+3.45,.96,1.52,1.58,2,.22)
 })
 // 矮楼东立面（背面单窗）
 at(0,annexZ-annexD*.5,PI,()=>{
  makeWin(-annexX,.96,1.32,1.58,2,.24)
 })
}

// 2024 aerial, looking north from the pagoda. The two gable-end apartments
// step down towards the courts. A long, flat-roofed older block lies behind.
function facultyHome(){
 const F=3.144,f=5,n=7,w=56.76,d=9.18,h=f*F+.41
 const white=0xcecbc0,trim=0xe2dfd1,glass=0x425662
 cover(0,0,w+.33,d+1.86)
 B(0,0,0,w,d,h,white,stone)
 B(0,0,0,w+.097,d+.18,.61,0x928577,stone)
 // Paired balconies, solid aprons and visible end bays.
 at(0,d*.5,0,()=>{
  lineOf(n,w-3.52,(x,dx,i)=>{
   let span=dx-1.337,az=1.278
   for(let j=0;j<f;j++){
    let y=.311+j*F
    let open=(i*13+j*7+5)%9<5||j===f-1
    for(let s of duo){
     B(x+s*span*.247,.049,y+.387,span*.412,.215,F-.948,glass,sash,((i+5*j+s+1)%11)/11)
     if(s===1&&i!==n-1&&j!==0&&(i+j)%3!==0)
      B(x+dx*.495,.326,y+1.122,.858,.672,.671,0xd5d5cc,condenser)
    }
    B(x,az*.5,y-.131,span,az,.263,trim,6)
    B(x,az-.017,y+.099,span,.14,.972,trim,stone)
    B(x,az+.046,y+1.057,span+.113,.163,.11,0xb0aba0,6)
    for(let s of duo)B(x+s*(span/2-.067),az*.5,y+.082,.137,az,1.004,trim,stone)
    if(open){
     B(x,az-.047,y+1.16,span,.132,F-1.254,0x526169,sash,.321+j*.111)
     B(x,az*.53,y+F-.106,span+.117,az+.047,.126,0xbdbab4,6)
    }else if(j&&i%2===j%2){
     B(x+.723,.868,y+1.036,1.029,.538,.793,0xd0d3ce,condenser)
    }
   }
  })
  for(let s of duo)for(let j=0;j<f;j++){
   B(s*(w*.5-.95),.052,j*F+1.087,1.241,.194,1.988,glass,sash,.46+.12*j)
  }
  B(0,.515,h-.034,w+.195,1.252,.26,trim,6)
 })
 for(let s of duo)at(w*.5*s,0,H*s,()=>{
  for(let j=0;j<f;j++){
   const y=j*F+.985
   B(.35,.073,y,1.376,.205,1.764,0x52616a,sash,.147+.121*j)
   B(.35,.154,y-.125,1.63,.363,.152,trim,6)
  }
 })
 // North stairs are partially open to the lane.
 at(0,-d*.5,PI,()=>{
  for(let j=0;j<f;j++){
   const y=j*F+.381
   lineOf(2*n,w-1.12,(x,dx,i)=>{
    if(abs(abs(x)-w*.245)<3.21)return
    B(x,.041,y+.876,1.613,.182,1.766,glass,sash,((j*3+i)%13)/13)
   })
  }
  for(let k=0;k<2;k++){
   let x=(k-.5)*w*.49
   B(x,.203,.152,4.156,.676,h-.17,0xaea798,stone)
   for(let j=1;j<f;j++){
    B(x,.561,j*F+.353,3.382,.153,F-.664,glass,sash,.231+j*.12)
    B(x,.627,j*F+.324,3.46,.264,.289,trim,6)
   }
   B(x,.584,.263,2.442,.252,2.536,glass,sash,.75)
   B(x,.868,2.923,3.491,1.736,.218,trim,6)
   B(x,.849,0,3.089,1.736,.249,0xaaa39a,stone)
   B(x,0,h,4.592,3.937,1.549,white,stone)
   B(x,0,h+1.541,4.947,4.317,.305,0x797776,5)
  }
 })
 terrace(w,d,h,0x8b8581,0x847773)
 for(let i=-1;i<=1;i++)B(i*13.915,0,h+.278,.68,d-1.09,.087,0xb1a394,6)
}

// One taller centre, two long eaves, ornamental square panels below
// the centre windows. Roof slope and spacing read against the pagoda.
function zongHengOffice(){
 const bone=0xf4f2ea,grey=0x55514e,trim=0xa6a197,cap=0x595456,F=3.68
 function band(x,z,y){
  B(x,z,y,2.154,.174,.922,grey,6)
  B(x,z+.084,y+.057,1.981,.068,.798,bone)
  // Square spirals reduced to two dark hooks, readable at walking distance.
  for(let s of duo){
   B(x+s*.436,z+.127,y+.642,.834,.071,.089,grey)
   B(x+s*.808,z+.129,y+.293,.099,.068,.393,grey)
   B(x+s*.533,z+.127,y+.251,.526,.071,.069,grey)
   B(x+s*.317,z+.126,y+.311,.091,.074,.184,grey)
  }
 }
 function eaves(w,d,h,tall){
  B(0,0,h-.227,w+.77,d+.992,.372,0xcccbc5,6)
  B(0,0,h+.107,w+.974,d+1.332,.227,0x4a4443,6)
  const steps=10,step=(tall?3.96:3.31)/steps
  for(let j=0;j<steps;j++){
   const k=j/steps,L=w+.83-2.18*k,D=(d+.936)*(1-k)+.69
   B(0,0,h+.311+j*step,L,D,step+.011,tint(cap,1+k*.129),13)
   if(tall){
    for(let s of duo)B(s*(w*.5-1.587),0,h+.313+j*step,.207,D+.221,step+.239,0xded9cc,6)
   }
  }
  B(0,0,h+.28+step*steps,w-1.108,.638,.312,0x3f4143,5)
 }
 for(let i of [0,-1,1]){
  const main=!i,f=main?4:3,h=f*F+.549,w=main?21.89:23.147,d=main?14.896:13.969
  at(i*22.508,main?.263:0,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w,d,h,bone,stone)
   B(0,0,.009,w+.045,d+.2,.612,0x948881,stone)
   for(let s of duo)at(0,s*d*.5,s>0?0:PI,()=>{
    let count=main?7:9,m=w-.542,rear=s<0
    for(let j=0;j<f;j++){
     let y=.411+F*j
     lineOf(count,m,(x,dx,k)=>{
      if(!j&&k===floor(count/2)&&s>0)return
      let breadth=dx*(main?(k===3?.821:.533):.515)
      // A pale plinth spans the ground floor. Brick piers carry only
      // the upper windows, broken by the keyed panels at the midpoint.
      B(x,.063,y+.841,breadth,.203,2.018,0x383d3c,27,((k*2+j*3+16)%17)/16)
      B(x,.167,y+.657,breadth+.267,.316,.139,trim,6)
      if(k<count-1){
       let px=x+dx*.5
       if(j===0){
        let w=main?.754:k%2?.483:.857
        B(px,.09,3.934,w,.254,h-4.051,grey,fired)
        if(!main&&k%2===0)B(px-.394,.103,3.921,.081,.264,h-4.082,0x85807a)
        if(!main&&k%2){
         B(px+.217,.234,.399,.059,.098,h-.543,0xa5a29c)
         for(let u=0;u<5;u++)B(px+.219,.277,.832+2.145*u,.107,.117,.117,0xb5b3ac)
        }
       }
       if(rear&&!main&&k%2&&k<8){
        const n=j===0?1:2
        for(let m=0;m<n;m++){
         const py=y+.281+m*.873
         B(px,.36,py,.815,.592,.716,0xe0e0d6,condenser)
         B(px,.394,py-.052,.913,.628,.088,0x9f9c95)
        }
       }else if((!rear&&(k+j)%3===0&&j>0||rear&&main&&k%2&&j===1)&&(!main||k!==3)){
        B(px,.358,y+.052,.75,.594,.593,0xd2d2ca,condenser)
        B(px,.397,y+.019,.864,.619,.098,0x9d978e,6)
       }
      }
      if(main&&(j===f-1||rear&&j===f-2))band(x,.229,y-.193)
      if(main&&rear&&j===1&&k===3){
       B(x,.438,y+.353,4.427,.839,.235,0xaaa79b,stone)
       B(x,.465,y+.533,4.521,.873,.166,0xdddbd3,cornice)
       for(let t of duo)B(x+t*1.988,.291,y+.426,.248,.532,9.722,0x736f66,fired)
      }
     })
     if(!j)B(0,.135,y+3.335,w+.103,.41,.207,0xc1bfb8,6)
    }
    for(let s of duo)B(s*(w*.5-.259),.165,.493,.277,.367,h-.557,0xc6c0b7,stone)
    if(s>0){
     B(0,.203,.176,4.257,.68,3.377,0xa6a195,stone)
     at(0,.56,0,()=>gateGlass(3.023,2.892,.324,0x354749),.249)
     for(let s of duo)B(s*1.893,.529,.233,.692,.65,3.461,bone,stone)
     at(0,.464,0,()=>steps(4.91,1.382,.287,3,trim))
     B(0,.789,3.486,5.391,1.922,.32,bone,6)
     B(0,.819,3.793,5.633,1.95,.168,grey,6)
    }
   })
   if(main)for(let u of duo){
    B(u*(w*.5-.026),0,11.357,.297,d-.514,h-11.474,0x625e56,fired)
    B(u*(w*.5-.109),-7.282,3.937,.296,1.537,h-4.13,0x726b62,fired)
   }
   if(i)at(i*w/2,0,i*H,()=>{
    for(let j=0;j<3;j++){
     for(let k of [-1,1])B(3.33*k,.056,1.18+j*F,1.63,.202,2.063,0x485457,27,.282+j*.105)
     B(0,.102,3.849+j*F,d+.216,.359,.167,trim,6)
    }
    B(0,.081,.246,.889,.247,h-.429,grey,stone)
   })
   eaves(w,d,h,main)
  })
 }
}

// 本部前庄宿舍群：n=5 本前5（49x16）、n=4 本前4（54x17）、n=3 本前3（39x14）
// 局部坐标：+z 为正南主立面，-z 为北立面，+/-x 为东西山墙，脚下 y=0
function qianZhuangHomes(n){
 const is5=n===5,is4=n===4
 const w=is5?49:is4?54:39
 const d=is5?16:is4?17:14
 const hw=w*.5,hd=d*.5


 cover(0,0,w,d)


 function lit(a,b,c){
  return ((a*13+b*7+c*11+n*17)%19)/19
 }

 // 四周无重面拼接框（南北通长、东西内收，避免转角共面闪烁）
 function ringFrame(cx,cz,rw,rd,y,h,thick,col,kind){
  const t=thick,inD=rd-t*2-.02
  B(cx,cz-rd*.5+t*.5,y,rw,t,h,col,kind)
  B(cx,cz+rd*.5-t*.5,y,rw,t,h,col,kind)
  if(inD>.02){
   B(cx-rw*.5+t*.5,cz,y,t,inD,h,col,kind)
   B(cx+rw*.5-t*.5,cz,y,t,inD,h,col,kind)
  }
 }

 // 深灰短斜檐夹黑色平顶（本前5、本前4共用屋面形制）
 function darkSlopedFlatRoof(cx,cz,rw,rd,yBase){
  const cols=[0x393e45,0x40464d,0x484f56]
  for(let k=0;k<3;k++){
   const inset=k*.44
   ringFrame(cx,cz,rw-inset*2,rd-inset*2,yBase+k*.38,.40,.52,cols[k],pantile)
  }
  ringFrame(cx,cz,rw-2.20,rd-2.20,yBase+1.14,.14,.28,0x555c63,roof)
  B(cx,cz,yBase+.30,rw-2.64,rd-2.64,.20,0x303439,roof)
  for(let s of duo)B(cx,cz+s*(rd*.20),yBase+.50,rw-3.6,.22,.18,0x454b52,cornice)
 }

 // 屋顶楼梯间机房
 function roofPenthouse(px,pz,pw,pd,yBase,ph,bodyCol,capCol){
  B(px,pz,yBase,pw,pd,ph,bodyCol,stone)
  B(px,pz,yBase+ph,pw+.28,pd+.28,.22,capCol,roof)
  B(px,pz-pd*.5-.02,yBase+ph*.45,pw*.52,.10,.68,0x3c434a,screenWall)
  B(px,pz+pd*.5+.02,yBase+.08,1.05,.10,1.88,0x4f565d,0)
 }

 // 入口雨棚（紧贴墙面起挑，伸出总宽深不超过 1.35m，双细柱落地不挡通行）
 function entryCanopy(cx,wallZ,dir,cw,proj,yTop,slabCol,capCol){
  const cz=wallZ+dir*(proj*.5),colZ=wallZ+dir*(proj-.22)
  B(cx,cz,yTop-.22,cw,proj,.22,slabCol,cornice)
  B(cx,cz,yTop,cw+.10,proj+.08,.08,capCol,roof)
  for(let s of duo)B(cx+s*(cw*.44),colZ,.14,.14,.14,yTop-.36,0x646b72,0)
 }

 // 中性实景配色
 const wallWhite=0xf1f2ee
 const wallShade=0xe4e6e2
 const trimWhite=0xf6f7f3
 const plinthCol=0xa6abb0
 const glassBlue=0x445b68
 const glassDeep=0x354a57
 const clothCols=[0xd8c89c,0x9db7be,0xb9968a,0x738fa0,0xdfe1da]

 // 本前5：49x16，5层
 // 北立面(-z)6组凸出白色混凝土实栏阳台 + 2道内凹楼梯间窗带，深灰短斜檐夹黑平顶

 if(is5){
  const f=5,F=3.45,y0=.55,wallH=F*f,topY=y0+wallH
  // 基础勒脚、主体核心（核心 z∈[-6.60, +7.75]，阳台 z∈[-7.98, -6.60]，严守 49x16）与檐口带
  B(0,.575,0,w-.40,14.35,y0,plinthCol,stone)
  B(0,-7.29,0,w-.40,1.38,y0,0x9ba0a5,stone)
  B(0,.575,y0,w-.40,14.35,wallH,wallWhite,stone)
  B(0,0,topY,w-.06,d-.06,.34,trimWhite,cornice)

  // 北立面(-z)：东西端角柱 + [阳台1][梯间][阳台4][梯间][阳台1] 实景韵律
  for(let s of duo)B(s*24.00,-7.29,y0,.60,1.38,wallH,wallWhite,stone)
  const balcX=[-18.84,-9.62,-3.213,3.213,9.62,18.84,-22.872,22.872]
  const balcW=[5.816,6.045,6.05,6.05,6.045,5.816,1.845,1.845]
  const stairX=[-14.379,14.379]

  for(let bi=0;bi<balcX.length;bi++){
   const bx=balcX[bi],bw=balcW[bi]
   for(let j=0;j<f;j++){
    const fy=y0+j*F
    // 挑板、实心白混凝土栏板、栏板压顶、无重叠左右侧颊墙
    B(bx,-7.28,fy,bw,1.36,.22,trimWhite,cornice)
    B(bx,-7.86,fy+.22,bw,.24,1.02,wallWhite,stone)
    B(bx,-7.86,fy+1.24,bw+.04,.28,.10,trimWhite,cornice)
    for(let s of duo)B(bx+s*(bw*.5-.11),-7.17,fy+.22,.22,1.14,1.02,wallShade,stone)
    // 阳台内退窗门（着色器自动铝框窗棂）
    B(bx,-6.64,fy+.34,bw-1.08,.18,2.28,glassBlue,sash,lit(bi,j,1))
   }
   // 顶层阳台封顶挑板
   B(bx,-7.28,topY-.24,bw,1.36,.24,trimWhite,cornice)
  }

  // 北立面两道内凹楼梯间竖向窗列（与屋顶两座机房上下对应）
  for(let si=0;si<2;si++){
   const sx=stairX[si]
   B(sx,-6.65,y0,2.796,.144,wallH,wallShade,6)
   for(let j=1;j<f;j++){
    const fy=y0+j*F
    B(sx,-6.72,fy+.96,1.64,.16,1.82,glassDeep,sash,lit(si+9,j,2))
    B(sx,-6.78,fy+.82,1.92,.26,.14,trimWhite,cornice)
   }
   // 北侧一层梯间次入口与雨棚（自 -6.65 起挑至 -8.85，仅超出边界 0.85m）
   B(sx,-6.72,.14,1.90,.18,2.92,glassDeep,curtain,.32)
   B(sx,-7.85,0,3.40,2.20,.14,0xb8bcc0,stone)
   B(sx,-6.72,3.10,3.40,.22,.34,wallWhite,stone)
   B(sx,-7.703,2.994,3.383,2.117,.293,0xf0f0e8,6)
   for(let j=0;j<4;j++)B(sx,-6.956-.457*j,3.677-.159*j,3.232,.513,.184,0x484c52,pantile)
   for(let a of duo)B(sx+a*1.637,-7.713,3.169,.178,2.147,.306,0xd5d6ce,cornice)
  }

  // 朝南的宿舍入口。首层有灰勒脚、宽平台和窄坡道，楼上是一排外挑的白栏板。
  for(let x of [-17.45,-13.35,13.35,17.45])B(x,7.798,y0,.34,.223,wallH,trimWhite,6)
  for(let [i,x] of [-20.55,-15.40,-10.10,-3.40,3.40,10.10,15.40,20.55].entries()){
   const entry=i===1||i===6,bw=entry?3.873:5.767
   for(let j=0;j<f;j++){
    const y=y0+j*F
    if(!j&&entry)continue
    if(entry){
     B(x,7.803,y+.813,2.01,.184,2.024,glassBlue,sash,lit(i,j,3))
     B(x,7.86,y+.69,2.253,.293,.132,trimWhite,cornice)
    }else{
     for(let s of duo)B(x+s*1.297,7.804,y+.818,1.96,.201,1.933,glassBlue,sash,lit(i,j,3+s))
     if(j){
      B(x,8.213,y-.177,bw,1.004,.218,trimWhite,6)
      B(x,8.642,y+.041,bw,.208,.933,wallWhite,6)
      B(x,8.683,y+.965,bw+.023,.235,.089,0xdeddd6,6)
      for(let s of duo)B(x+s*(bw/2-.068),8.143,y+.036,.133,.895,.991,wallShade,6)
     }else{
      B(x,8.006,1.323,5.019,.084,2.061,0x90988e,25)
      B(x,8.03,2.335,5.073,.114,.066,0xaeb0ab)
     }
    }
   }
   if(entry)at(x,7.743,0,()=>{
    B(0,.096,.369,3.15,.258,2.694,0xc7cdc7,6)
    for(let q of [-1.5,-.5,.5,1.5])B(q*.719,.229,.687,.61,.119,2.213,0x435362,pane,.746)
    B(0,.276,2.341,3.077,.119,.105,trimWhite)
    for(let s of duo){
     B(s*.123,.324,1.241,.051,.083,.677,0xa8a492)
     B(s*2.029,.519,.029,.413,1.211,3.347,wallWhite,6)
     B(s*2.031,.525,.016,.422,1.213,.535,0xbabbb5,6)
    }
    B(0,.792,3.264,4.998,1.637,.361,trimWhite,6)
    B(0,.871,3.608,5.017,1.573,.097,0x9d9d92,roof)
    B(0,.961,3.204,.407,.428,.069,0xfffed1,bulb,.582)
    B(0,.576,.012,4.433,1.131,.377,0xc3bfb4,stone)
    for(let k=0;k<2;k++){
     B(0,1.298+.312*k,.009,4.436,.335,.219-.122*k,0xa39885,6)
     B(0,1.317+.312*k,.228-.122*k,4.463,.359,.038,0xd6cec0)
    }
    for(let k=0;k<8;k++)B(1.536,1.115+k*.124,.381-.047*k,.795,.147,.058,0x79523d,6)
    B(-1.175,.408,1.366,.395,.173,.452,0x8a938c,6)
    B(-1.176,.504,1.528,.312,.066,.217,0x4e5e63,15,.517)
    for(let s of duo)B(s*1.508,.77,3.217,.212,.215,.056,0xffedbb,bulb,.866)
    B(-1.771,.342,1.546,.347,.103,.791,0x37557c)
    B(-1.771,.402,1.665,.285,.058,.227,0xe2dece)
   })
  }

  // 东西山墙(+/-x)：近实拍偏北一道浅灰竖向窗带与双肋框
  for(let s of duo){
   const gx=s*(hw-.20)
   B(gx+s*.05,-1.55,y0,.14,2.10,wallH,0xc2c7ca,stone)
   for(let r of duo)B(gx+s*.09,-1.55+r*1.12,y0,.18,.18,wallH,trimWhite,stone)
   for(let j=0;j<f;j++){
    const fy=y0+j*F
    B(gx+s*.12,-1.55,fy+.92,.14,1.18,1.86,glassDeep,sash,lit(s+2,j,4))
    B(gx+s*.16,-1.55,fy+.78,.22,1.46,.14,trimWhite,cornice)
   }
  }

  // 屋面：深灰短斜檐夹黑平顶 + 两座灰白楼梯间机房
  darkSlopedFlatRoof(0,0,w-.06,d-.06,topY+.34)
  for(let si=0;si<2;si++){
   const sx=stairX[si]
   roofPenthouse(sx,-1.40,4.60,3.80,topY+.84,2.25,0xdcded9,0x646a70)
  }


  for(let [bx,j] of [[-18.3,1],[-7.7,2],[5.7,3],[12.5,1],[-12.4,4],[18.2,2]]){
   B(bx,-6.82,y0+j*F+.24,.88,.42,.66,0xeceee8,condenser)
  }
  for(let [sx,j] of [[-10.1,1],[3.4,2],[10.1,3],[-3.4,4]]){
   B(sx+1.82,7.80,y0+j*F+.92,.88,.38,.66,0xeceee8,condenser)
  }
  for(let [bi,j] of [[1,2],[2,3],[4,2],[5,4]]){
   const bx=balcX[bi],fy=y0+j*F+1.36
   B(bx-.65,-7.62,fy,.82,.08,.76,clothCols[(bi+j)%5],cornice)
   B(bx+.55,-7.62,fy+.18,.58,.08,.56,clothCols[(bi+j+2)%5],cornice)
  }
  for(let s of duo){
   B(s*24.37,7.82,y0,.14,.14,wallH,0xb6bcc0,0)
   B(s*24.37,-7.90,y0,.14,.14,wallH,0xb6bcc0,0)
  }
  return
 }

 // 本前4：54x17，5层
 // 两道楼梯间分隔六组内凹阳台，南面采用早期照片里的前4门头。

 if(is4){
  const f=5,F=3.45,y0=.55,wallH=F*f,topY=y0+wallH
  // 北面两段双缝窗之间有四组双阳台。两端收成短阳台，窗子退到栏板后面。
  const stairX=-17.258
  B(0,.8,0,w-.4,14.9,y0,plinthCol,stone)
  B(0,-7.325,0,w-.4,1.35,y0,0x9ca1a6,stone)
  B(0,.8,y0,w-.4,14.9,wallH,wallWhite,6)
  B(0,0,topY,w-.06,d-.06,.34,trimWhite,cornice)
  for(let s of duo){
   B(s*26.58,-7.325,y0,.44,1.35,wallH,wallWhite,6)
   const u=s*17.258
   // 凸出的楼梯间有两列窄窗，窗台接近楼板，首层在雨篷下退进。
   B(u,-7.523,3.538,4.086,1.994,topY-3.528,0xe8eae7,6)
   for(let a of duo){
    B(u+a*1.654,-7.552,0,.746,1.921,3.567,trimWhite,6)
    B(u+a*1.92,-8.49,3.482,.291,.431,topY-3.429,0xbfc2bf,6)
    B(u+a*1.851,-8.676,3.652,.083,.172,topY-3.624,0x495462,6)
    for(let j=1;j<f;j++){
     const y=y0+j*F-.353
     B(u+a*1.137,-8.472,y,.571,.261,F-.448,glassDeep,15,lit(j,s,6))
     B(u+a*1.137,-8.601,y-.105,.607,.201,.128,0xb5b8b6,6)
    }
   }
   B(u,-7.871,.18,2.633,.993,3.215,0xbcbfbd,6)
   at(u,-8.396,PI,()=>{
    B(0,.045,.221,2.282,.168,2.853,0xf6f5e9,6)
    for(let i=-1.5;i<=1.5;i++)B(i*.525,.121,.513,.456,.091,2.342,0x47585f,pane,.388)
    B(0,.18,2.304,2.166,.07,.084,0xe5e8e5,6)
    for(let i of duo)B(i*.104,.203,1.163,.049,.072,.553,0xc1c1b7)
    B(0,.514,3.159,4.081,1.301,.407,0xdddeda,6)
    B(0,.558,3.55,4.128,1.298,.107,0xd0d2cc,roof)
    B(0,.591,3.115,.63,.496,.049,0xffefbf,bulb,.827)
    B(0,.389,0,3.466,.866,.269,0xc2c2be,stone)
    B(0,.929,0,3.46,.326,.132,0xaaa79e,stone)
   })
  }
  // 窗边的双窄窗、内凹门扇及白色阳台。首层能看见金属防护栅。
  for(let u of [-7.763,0,7.763]){
   B(u,-7.275,.54,2.117,1.416,topY-.53,wallWhite,6)
   B(u,-8.029,.546,.091,.084,topY-.574,0xb5bab6,6)
   for(let j=0;j<f;j++)for(let s of duo)B(u+s*.494,-8.032,y0+j*F+1.091,.613,.175,1.674,glassDeep,sash,lit(j,s,5))
  }
  for(let [i,x] of [-22.968,-11.643,-3.882,3.882,11.643,22.968].entries()){
   let ww=i===0||i===5?7.212:i===1||i===4?6.984:5.689
   for(let j=0;j<f;j++){
    let y=y0+j*F,u=ww*.25
    B(x,-7.36,y,ww,1.532,.211,trimWhite,6)
    B(x,-8.023,y+.197,ww-.037,.226,1.012,wallWhite,6)
    B(x,-8.055,y+1.201,ww+.006,.272,.098,0xdbddda,cornice)
    B(x,-7.345,y+.216,.143,1.325,F-.19,wallShade,6)
    for(let a of duo){
     B(x+a*(ww/2-.078),-7.305,y+.212,.126,1.391,F-.197,wallWhite,6)
     B(x+a*u,-6.735,y+.806,u*1.389,.196,1.882,glassBlue,sash,lit(i,j,a+6))
     if(j>0&&(i*3+j+a)%3)B(x+a*u*.367,-7.1,y+2.214,.784,.58,.579,0xdaddd4,condenser)
    }
    if(!j){
     B(x,-8.023,1.806,ww,.083,2.103,0x8b9696,25)
     B(x,-8.096,2.859,ww,.079,.064,0xc7cbc7)
    }
   }
   B(x,-7.345,topY-.218,ww,1.512,.25,trimWhite,cornice)
  }

  // 朝南的旧照片能辨认白色三角檐、方柱和圆形楼牌。保留旧门头的一处近景。
  function fourthEntry(x){
   at(x,8.29,0,()=>{
    const black=0x384765,ash=0xaaa9a2
    B(0,.692,.01,4.804,1.435,.216,0xb6b3a8,stone)
    B(0,1.565,.013,4.865,.35,.105,0xada99e,stone)
    B(0,.051,.223,2.512,.203,2.447,0xd3d3c9,6)
    for(let v of [-1.5,-.5,.5,1.5]){
     B(v*.583,.189,.507,.495,.137,1.995,0x4c5b5e,pane,.439+.211*(v>0))
     B(v*.583,.274,1.334,.519,.042,.077,0xd9d8ce)
    }
    B(0,.289,.224,.062,.085,2.303,0x777971)
    for(let s of duo){
     B(s*2.121,1.159,.209,.364,.363,2.927,0xf5f5ee,6)
     B(s*1.512,.945,3.018,.267,.261,.058,0xf8eccc,bulb,.747)
     B(s*.098,.364,1.211,.048,.093,.563,0xd7d8d4)
     B(s*2.206,.033,1.034,.119,.133,.519,ash,6)
    }
    B(0,.711,3.071,5.196,1.579,.279,wallWhite,6)
    for(let j=0;j<7;j++){
     const ww=5.191-j*.714
     B(0,.741,3.343+j*.111,ww,1.521,.119,0xf0efe8,6)
     B(0,.742,3.458+j*.111,ww+.109,1.613,.042,0xcaccbf,roof)
    }
    for(let j=-3;j<=3;j++){
     B(0,1.577,3.577+(j-.5)*.056,.418*sqrt(1-j*j/14),.118,.06,black)
    }
    lettering(0,1.674,3.572,'前4',.344,.178,0xffffe9)
   })
  }
  // 南侧独立窗，窗下外机与一层防护栅。
  for(let px of [-26.58,-14.1,-8.7,26.58])B(px,8.3,y0,.40,.22,wallH,trimWhite,stone)
  for(let j=1;j<f;j++)B(0,8.32,y0+j*F-.10,w-.56,.22,.16,trimWhite,cornice)
  for(let i=-6;i<=6;i++){
   const x=i*4.037
   for(let j=0;j<f;j++){
    if(!j&&!i)continue
    const y=y0+j*F
    B(x,8.306,y+.883,2.46,.18,1.947,glassBlue,sash,lit(i+6,j,3))
    B(x,8.365,y+.738,2.709,.28,.145,trimWhite,cornice)
    if(!j)B(x,8.489,y+.884,2.609,.081,2.01,0x999e9b,25)
   }
  }
  fourthEntry(0)

  // 东西山墙(+/-x)：简洁白墙 + 居中单列方窗
  for(let s of duo){
   const gx=s*(hw-.20)
   for(let j=0;j<f;j++){
    const fy=y0+j*F
    B(gx+s*.08,.65,fy+.96,.16,1.52,1.76,glassDeep,sash,lit(s+5,j,4))
    B(gx+s*.13,.65,fy+.82,.24,1.76,.14,trimWhite,cornice)
   }
   for(let t of duo)B(gx+s*.08,t*6.20,y0,.14,.14,wallH,0xb8bec2,0)
  }

  // 屋面：深灰短斜檐夹黑平顶 + 西东两座白墙机房
  darkSlopedFlatRoof(0,0,w-.06,d-.06,topY+.34)
  roofPenthouse(stairX,-4.00,5.20,4.00,topY+.84,2.35,wallWhite,0x5e646b)
  roofPenthouse(-stairX,-3.20,4.80,3.80,topY+.84,2.20,wallWhite,0x5e646b)


  for(let [lx,j] of [[-22.2,2],[-13.2,3],[-3.8,1],[4.2,3],[11.5,2],[22.6,4]]){
   const fy=y0+j*F+1.38
   B(lx,-7.64,fy,.84,.08,.76,clothCols[(Math.abs(Math.round(lx))+j)%5],cornice)
   B(lx+1.05,-7.64,fy+.16,.56,.08,.54,clothCols[(Math.abs(Math.round(lx))+j+2)%5],cornice)
  }
  for(let [ax,az,j] of [[-21.8,8.32,1],[-5.5,8.32,2],[7.5,8.32,3],[19.5,8.32,1],[13.2,8.32,4],[-16.8,-6.86,2],[1.4,-6.86,3],[16.8,-6.86,2]]){
   B(ax,az,y0+j*F+(az<0?.24:.86),.88,.38,.66,0xeceee8,condenser)
  }
  return
 }

 // 本前3：39x14，5层，较短较窄
 // 白色连续条窗带 + 突出水平白窗肚墙 + 较平的灰色檐口（区分于5号阳台与4号外廊）

 const f=5,F=3.32,y0=.50,wallH=F*f,topY=y0+wallH
 const stairX=-4.70

 // 基础灰石勒脚、内退核心墙与四角白壁柱（严格在 39x14 内）
 B(0,0,0,w-.16,d-.16,y0,0x9fa5aa,stone)
 B(0,0,y0,w-.76,d-.76,wallH,0xe2e5e2,stone)
 for(let s of duo)for(let t of duo)B(s*(hw-.38),t*(hd-.38),y0,.72,.72,wallH,wallWhite,stone)

 // 正南主立面(+z)：连续白色水平窗肚墙 + 内退长条窗带 + 细竖棂
 for(let j=0;j<f;j++){
  const fy=y0+j*F
  if(j===0){
   // 一层主入口居中让空
   for(let s of duo){
    B(s*11.15,hd-.24,fy,15.30,.32,1.22,wallWhite,stone)
    B(s*11.15,hd-.16,fy+1.22,15.40,.32,.14,trimWhite,cornice)
   }
  }else{
   B(0,hd-.24,fy,w-.52,.32,1.22,wallWhite,stone)
   B(0,hd-.16,fy+1.22,w-.44,.32,.14,trimWhite,cornice)
  }
  B(0,hd-.18,fy+3.12,w-.48,.30,.14,0xe6e9e6,cornice)

  // 8段连续水平条窗 + 白竖柱 + 居中细铝框
  const segW=4.68
  for(let i=0;i<8;i++){
   if(j===0&&(i===3||i===4))continue
   const sx=(i-3.5)*segW
   B(sx,hd-.32,fy+1.36,4.28,.16,1.76,glassBlue,sash,lit(i,j,5))
   B(sx,hd-.24,fy+1.36,.09,.14,1.76,0xd4d9d8,0)
  }
  for(let i=1;i<8;i++){
   if(j===0&&i===4)continue
   B((i-4)*segW,hd-.22,fy+1.28,.38,.28,1.90,wallWhite,stone)
  }
 }
 // 南侧一层居中主入口与平灰白雨棚（自 6.62 起挑至 8.22，超出 1.22m <= 1.5m）
 B(0,hd-.42,.12,6.40,.24,3.34,0x374048,0)
 for(let s of duo){
  B(s*1.52,hd-.28,.14,2.80,.18,3.18,glassDeep,curtain,.68)
  B(s*3.30,hd-.24,.12,.42,.34,3.44,trimWhite,stone)
 }
 B(0,hd+.42,0,6.60,1.02,.14,0xbcc1c5,stone)
 B(0,hd+1.06,0,6.20,.46,.07,0xc7cccf,stone)
 B(0,hd+.42,3.44,6.80,1.60,.22,0xdfe3e2,cornice)
 B(0,hd+.42,3.66,6.90,1.68,.08,0x5f666d,roof)
 B(0,hd+.40,3.38,6.50,1.46,.06,0x495056,0)
 for(let s of duo)B(s*3.05,hd+1.02,.14,.14,.14,3.24,0x676f76,0)

 // 北立面(-z)：呼应连续白条窗 + 平齐内嵌楼梯间窗列（区分于4号凸出双缝塔）
 const nLeftW=11.86,nRightW=21.24
 for(let j=0;j<f;j++){
  const fy=y0+j*F
  // 西东两段连续白窗肚墙、窗台、过梁
  B(-12.83,-hd+.24,fy,nLeftW,.32,1.22,wallWhite,stone)
  B(-12.83,-hd+.16,fy+1.22,nLeftW,.32,.14,trimWhite,cornice)
  B(-12.83,-hd+.18,fy+3.12,nLeftW,.30,.14,0xe6e9e6,cornice)

  B(8.14,-hd+.24,fy,nRightW,.32,1.22,wallWhite,stone)
  B(8.14,-hd+.16,fy+1.22,nRightW,.32,.14,trimWhite,cornice)
  B(8.14,-hd+.18,fy+3.12,nRightW,.30,.14,0xe6e9e6,cornice)

  // 西2段 + 东5段水平条窗
  const nSegs=[-15.80,-9.86,-0.37,3.88,8.13,12.38,16.63]
  const nWidths=[5.44,5.44,3.86,3.86,3.86,3.86,3.86]
  for(let i=0;i<nSegs.length;i++){
   B(nSegs[i],-hd+.32,fy+1.36,nWidths[i],.16,1.76,glassBlue,sash,lit(i,j,6))
   B(nSegs[i],-hd+.24,fy+1.36,.09,.14,1.76,0xd4d9d8,0)
  }
  for(let px of [-12.83,1.75,6.00,10.26,14.51]){
   B(px,-hd+.22,fy+1.28,.36,.28,1.90,wallWhite,stone)
  }
 }
 // 北立面平齐楼梯间（x=-4.70，与外墙齐平不凸出）
 for(let s of duo)B(stairX+s*2.02,-hd+.22,y0,.36,.32,wallH,trimWhite,stone)
 for(let j=1;j<f;j++){
  const fy=y0+j*F
  B(stairX,-hd+.30,fy+.90,3.52,.18,2.14,glassDeep,curtain,lit(3,j,7))
  B(stairX,-hd+.20,fy+.72,3.72,.28,.20,trimWhite,cornice)
 }
 B(stairX,-hd+.30,.14,2.40,.18,2.94,glassDeep,curtain,.45)
 B(stairX,-hd-.42,0,3.40,.84,.14,0xb8bdc2,stone)
 entryCanopy(stairX,-hd+.38,-1,3.60,1.40,3.48,0xdfe3e2,0x5e656c)

 // 东西山墙(+/-x)：白墙横带延续条窗线 + 居中横向比例山墙窗
 for(let s of duo){
  const gx=s*(hw-.20)
  B(gx,0,y0,.32,d-1.50,wallH,wallWhite,stone)
  for(let j=0;j<f;j++)B(gx+s*.10,0,y0+j*F+1.22,.16,d-.24,.16,trimWhite,cornice)
  for(let r of duo)B(gx+s*.10,r*1.32,y0,.14,.18,wallH,wallShade,stone)
  for(let j=1;j<f;j++){
   const fy=y0+j*F
   B(gx+s*.12,0,fy+1.38,.14,2.24,1.68,glassBlue,sash,lit(s+4,j,8))
   B(gx+s*.16,0,fy+1.26,.22,2.46,.12,trimWhite,cornice)
   B(gx+s*.16,0,fy+3.08,.20,2.42,.12,0xe5e8e5,cornice)
  }
 }

 // 屋面：较平的灰色檐口（浅灰平檐+低矮女儿墙压顶，区别于5/4号深灰短斜檐）
 ringFrame(0,0,w,d,topY,.54,.44,0x5d646b,cornice)
 ringFrame(0,0,w-.16,d-.16,topY+.54,.26,.46,0x4c535a,roof)
 ringFrame(0,0,w-.76,d-.76,topY+.80,.16,.34,0x6e757c,roof)
 B(0,0,topY+.22,w-1.24,d-1.24,.20,0x72787e,roof)
 for(let s of duo)B(0,s*2.40,topY+.42,w-2.6,.20,.16,0x5a6168,cornice)
 // 低矮屋顶梯间机房与两组轻质太阳能热水排管
 roofPenthouse(stairX,-1.50,4.50,3.50,topY+.42,2.00,0xe6e8e5,0x61686f)
 for(let k=0;k<2;k++){
  const sx=6.2+k*6.8
  B(sx,-1.20,topY+.42,4.80,2.30,.36,0x7d858c,cornice)
  B(sx,-.70,topY+.76,4.50,1.45,.20,0x43677c,roof)
  B(sx,-2.05,topY+.96,4.65,.54,.54,0xe4e6e2,cornice)
  B(sx,.15,topY+.62,4.50,.22,.16,0x58636c,0)
 }


 for(let [ax,az,j] of [[-14.2,hd-.22,1],[-4.7,hd-.22,2],[4.7,hd-.22,3],[14.2,hd-.22,2],[-15.7,-hd+.22,2],[3.9,-hd+.22,1],[12.4,-hd+.22,3],[16.6,-hd+.22,4]]){
  B(ax,az,y0+j*F+.46,.88,.38,.64,0xeceee8,condenser)
 }
 for(let s of duo)for(let t of duo)B(s*(hw-.12),t*(hd-.12),y0,.14,.14,wallH,0xb2b8bc,0)
}

// 局部 +Z 朝东。临街门廊、中央高跨与西侧厨房连在一起。
function fangtaBody(){
 const plaster=0xe5e3d8,grey=0xaeaba2,tile=0x464749,trim=0x9c493e,glass=0x38494f
 function ridge(x,z,w,d,y,rise,col,n=9){
  const step=rise/n
  B(x,z,y-.27,w+.23,d+.64,.31,0x323a3a,roof)
  for(let k=0;k<n;k++){
   let slice=d/(2*n),yp=y+k*step
   B(x,z,yp,w-.73,d-2*slice*(k+.39),step+.033,plaster,stone)
   for(let s of duo)B(x,z+s*(d*.5-slice*(k+.5)),yp,w,slice+.12,step+.172,col,pantile)
  }
  B(x,z,y+rise,w+.192,.47,.299,0x393c40,roof)
 }
 cover(0,-3.74,30.99,33.54)
 B(0,-3.74,0,30.87,33.49,.385,0x87847c,stone)
 // 西侧平顶：厨房顶的风管、设备与防护矮墙
 B(0,-15.65,.5,30.64,9.38,7.447,0xe6e2d6,stone)
 B(0,-15.65,7.947,30.97,9.55,.333,0xbebbb1,roof)
 for(let s of duo){
  B(0,-15.65+s*4.56,8.23,30.87,.27,1.06,0xe7dfca,stone)
  B(s*15.23,-15.65,8.241,.27,8.85,.89,0xc1bdab)
 }
 for(let j=-4;j<=4;j++){
  for(let k=0;k<2;k++)B(j*3.171,-20.39,1.61+3.33*k,2.004,.174,1.46,glass,sash,.28+j*.031)
  B(j*3.171,-20.44,0,.184,.18,7.79,0xb7b6a9)
 }
 B(-4,-15,8.23,7.62,4.51,1.21,0xc6beb0,screenWall)
 ridge(-4,-15,8.26,4.91,9.51,.86,0x815e53,5)
 for(let x of [1.8,4.56,10.8]){
  B(x,-15.719,8.27,2.334,2.5,1.37,0x97968e,condenser)
  B(x,-17.305,8.28,.84,1.88,1.03,0xb0aa9d,6)
 }
 // 东面雨棚内有玻璃门厅，南侧也开着门。二层楼板下保留可走的餐厅。
 B(0,-1.04,5.053,30.524,20.311,6.077,0xdee0d7,48)
 B(0,-1.04,10.94,31.26,20.77,.37,grey,cornice)
 for(let s of duo){
  B(0,-1.04+s*10.188,7.34,30.28,.19,.22,0xe0e0d8,6)
  for(let j=-3;j<=3;j++){
   let x=j*4.294
   B(x,-1.04+s*10.192,7.574,3.872,.175,2.53,0x344650,sash,.24+.12*((j+4)%3))
   B(x,-1.04+s*10.24,9.35,3.882,.217,.123,0xe4e6de,6)
   B(x+1.99,-1.04+s*10.216,5.02,.245,.334,5.89,grey,6)
  }
  for(let j=-3;j<=3;j++){
   let z=j*4.274-5.064
   if(s>0||j<0||j>2)B(s*15.327,z,1.73,.237,3.02,2.172,glass,sash,.21+(j+3)*.057)
   if(j>-2)B(s*15.366,z,6.286,.234,2.876,2.554,glass,sash,.41)
   B(s*15.48,z,4.374,.229,4.19,.299,trim)
  }
  B(s*15.417,-1.469,8.67,.436,20.18,.21,0x8aabae,6)
  for(let j=-2;j<=2;j++){
   let z=j*4.052-1.038
   if(s<0&&j>=-1)continue
   B(s*15.081,z,.494,.353,4.066,4.596,plaster,48)
   B(s*14.899,z,1.647,.081,3.064,2.373,glass,51,.732)
   B(s*14.88,z,1.599,.163,3.221,.111,0xdcd6c9,6)
  }
 }
 B(-15.101,-5.611,.502,.319,1.211,4.571,plaster,48)
 B(-15.101,8.232,.501,.319,2.406,4.578,plaster,48)
 ridge(0,-1.04,32.12,21.69,11.39,3.026,tile,12)
 // 门厅低屋面与北端高出一层的窄楼。屋檐交接处露出高窗。
 B(-6.394,11.783,4.175,10.452,5.561,3.122,plaster,48)
 B(-13.421,11.756,.497,3.832,5.655,6.821,plaster,48)
 B(-13.551,14.594,2.06,1.879,.199,1.596,glass,51,.284)
 B(-5.532,11.913,7.244,20.074,5.641,.385,0xe8e8dc,cornice)
 B(5.661,11.836,.462,13.978,5.636,7.303,plaster,48)
 for(let x of [1.961,5.784,9.59]){
  B(x,14.749,5.114,3.303,.204,2.353,0x607276,51,.62)
  B(x,14.84,6.564,3.313,.092,.099,plaster)
  B(x,14.82,5.01,3.437,.233,.112,plaster,6)
  B(x-1.854,14.966,4.73,.331,.668,3.083,0xd4d4cd,48)
 }
 B(-.088,14.916,7.592,24.829,.643,.317,0xe4e3da,48)
 ridge(-1.989,11.973,27.512,5.984,7.956,1.074,0x525456,6)
 B(13.637,11.869,.43,3.983,5.838,8.244,0xf0f0e9,48)
 B(13.715,14.801,4.471,4.063,.175,.317,trim)
 B(15.643,11.971,4.471,.164,5.829,.317,trim)
 for(let j of [1.719,5.681]){
  B(13.823,14.806,j,1.757,.169,1.634,glass,sash,.13)
  B(15.651,11.219,j,.187,1.304,1.551,glass,sash,.14)
 }
 at(13.651,11.826,0,()=>gable(4.239,5.989,8.61,1.299,0xf2efe7,0x777269,0x69625e,7))
 fangtaDining()
 fangtaSouthDoor()
 fangtaGlazing()
}

// 东北侧沿干将路的院子。西翼、南楼及东北窄廊各用自己的局部坐标。
function learningCourt(){
 const lime=0xf6f6ec,grey=0xb1b0a7,rail=0x443936,tiles=0x303942,glass=0x3a474d,facet=0x596061
 function gableRoof(w,d,y,h,n,up=true){
  const lip=1.18,half=d*.5+lip,step=half/n
  B(0,0,y-.19,w+1.23,d+.93,.24,0x353236)
  for(let j=0;j<n;j++){
   let a=j/n,b=(j+1)/n
   let low=y+h*a*(.69+.31*a),high=y+h*b*(.69+.31*b)
   const shorten=j<3?j*.5:1.5
   B(0,0,low,w-.07,Math.min(d,2*half-(2*j+.76)*step),high-low+.051,lime,stone)
   for(let s of duo){
    const z=s*(half-step*(j+.5))
    B(0,z,low,w+2.32-shorten,step+.05,high-low+.175,tiles,pantile)
    for(let t of duo)B(t*(w+2.34-shorten)*.5,z,low+.02,.172,step+.098,high-low+.251,facet,cornice)
   }
  }
  B(0,0,y+h,w+1.1,.49,.34,0x2a3239,roof)
  for(let s of duo){
   B(s*(w*.5+.11),0,y+.88,.21,.76,.7,0x838682,screenWall)
   B(s*(w*.5+.42),0,y+h+.295,.48,.45,.32,facet,6)
   if(up)for(let t of duo)for(let j=0;j<5;j++){
    const e=j/4
    B(s*(w*.5-.618+e*2.281),t*(half-.89+e*1.485),y-.1+1.47*e*e,1.4-.872*e,1.97-1.483*e,.536,tiles,pantile)
   }
  }
 }
 function bar(w,d,n,end=false){
  const fh=3.64,top=11.08
  cover(0,-.53,w,d-1.15)
  B(0,-.67,0,w,d-1.34,.47,0x979a95,stone)
  B(0,-.87,.46,w,d-1.76,top-.46,lime,stone)
  for(let f=0;f<3;f++){
   let y=.18+fh*f
   lineOf(n,w-1.7,(x,sw,i)=>{
    const entry=i===1||i===n-2
    if(end&&i<2)return
    B(x,d*.5-1.709,y+(entry?.235:1.038),sw*(entry?.653:.61),.205,entry?2.667:1.88,glass,sash,.13+.11*((i+3*f)%6))
    B(x,d*.5-1.61,y+2.924,sw*.79,.188,.266,0x393837,screenWall)
    B(x,-d*.5-.065,y+1.066,sw*.573,.173,1.85,glass,sash,.21+.18*((i+f)%4))
    if(f){
     B(x,d*.5+.18,y+1.162,sw+.061,.179,.156,rail,6)
     B(x,d*.5+.158,y+.389,sw,.126,.23,rail,6)
     for(let k of [-1,0,1])B(x+k*sw*.257,d*.5+.141,y+.576,.105,.126,.613,rail)
    }
   })
   B(0,d*.5-.722,y,w+.19,2.389,.262,f?0xd7d8ce:grey,6)
  }
  for(let i=0;i<=n;i++){
   let x=(i/n-.5)*(w-1.57)
   B(x,d*.5+.141,.31,.259,.273,top-.2,lime,stone)
   B(x,d*.5+.141,.16,.46,.445,.62,grey,6)
  }
  if(end){
   B(-w*.5+3.8,d*.5-.55,0,7.58,2.08,top,lime,stone)
   for(let f of [1,2])B(-w*.5+3.8,d*.5+.512,f*fh+.28,7.65,.12,.21,grey,6)
  }
  for(let s of duo)for(let k=0;k<3;k++){
   let y=k*fh+1.11
   B(s*(w*.5+.031),-.63,y,.189,2.55,1.877,glass,sash,.39)
   B(s*(w*.5+.14),-.63,y-.11,.26,2.741,.137,grey,cornice)
  }
  gableRoof(w,d,top,3.77,9)
 }
 at(-21.96,-2.04,-H,()=>bar(29.932,13.71,9))
 at(4.33,11.603,-.041,()=>bar(43.15,11.75,12,true))
 // 干将路侧的临街白墙、两层柱廊和室外直跑楼梯
 at(-21.94,-16.19,PI,()=>{
  B(0,1.22,0,15.05,2.615,11.051,lime,stone)
  for(let j=1;j<3;j++){
   const y=j*3.64+.18
   B(-2.9,2.604,y-.061,8.67,.33,3.594,glass,curtain,.31)
   B(-.4,3.065,y,15.37,1.75,.253,0xb7bbb8,6)
   B(-2.85,3.777,y+1.18,8.56,.11,.122,rail)
   for(let k=0;k<=11;k++)B(-6.94+k*.741,3.771,y+.34,.09,.129,.84,rail)
  }
  for(let i=-2;i<=1;i++)B(i*2.91-1.363,3.75,3.71,.272,.27,7.35,lime)
  for(let j=0;j<13;j++){
   let x=-7.05+j*.549,y=3.71-j*.281
   B(x,4.78,y-.215,.56,1.66,.257,facet,6)
   B(x,5.57,y+.97,.56,.102,.125,0x524a43)
   if(j%2===0)B(x,5.57,y,.098,.093,1.07,0x5c564f)
  }
  B(-6.7,4.55,0,.37,1.8,3.69,grey)
 })
 // 东端短廊绕内院回折，北边留开口
 function walk(x,z,w,a,dy){
  at(x,z,a,()=>{
   cover(0,0,w,4.64,0,.54)
   for(let f=0;f<=3;f++){
    let y=.174+f*3.64
    B(0,0,y,w+.239,4.81,.231,f?0xd5d4ce:grey,6)
    if(f===3)break
    B(0,-1.574,y+.23,w-.27,1.181,3.46,lime,stone)
    B(0,-2.241,y+.98,w*.741,.16,1.926,glass,sash,.34+f*.07)
    lineOf(round(w/2.87),w-.2,(u,sw,i)=>{
     B(u,-.944,y+.567,sw*.54,.18,2.387,glass,sash,.513-i*.03)
     B(u,1.989,y+.229,.218,.216,3.496,lime)
     if(!f)return
     B(u,1.988,y+1.215,sw+.032,.154,.132,rail)
     B(u,1.988,y+.648,sw*.868,.107,.519,rail,screenWall)
    })
   }
   gableRoof(w,4.74,11.301,1.612,5,false)
  },dy)
 }
 walk(27.306,1.45,20.03,-H,.012)
 walk(24.99,-10.039,7.483,-.783,.065)
 walk(18.48,-12.58,8.482,-.09,.101)
}

// 本 7 北墙面对草坪。从东至西为 6 / 9 / 6 开间，中间多一层。
function sevenCourtyard(){
 const lime=0xebebe3,mortar=0xdadbd6,creamGrey=0xd2d4cb,glass=0x3c5051,roofC=0x494e50
 function piece(n,count,cx){
  const step=3.794,f=n===0?5:4,w=count*step,d=n===0?16.62:15.781,h=f*3.557+.49
  at(cx,0,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w,d,.597,0x888b86,stone)
   B(0,0,.578,w,d,h-.578,lime,stone)
   B(0,0,h,w+.22,d+.34,.278,mortar,6)
   B(0,0,h+.273,w+.35,d+.676,.292,roofC,roof)
   B(0,0,h+.564,w-.54,d-.61,.127,0x7a7e7c,roof)
   for(let s of duo){
    B(0,s*(d*.5-.1),h+.56,w,.24,.321,0x555959,6)
    B(0,s*(d*.5+.115),.42,w,.263,.171,creamGrey,6)
    if(n===0||s===n)B(s*(w*.5-.181),0,h+.555,.32,d,.31,0x575858,6)
   }
   for(let i=0;i<count;i++){
    const x=(i+.5-count*.5)*step
    if(i%3===0){
     B(x-step*.472,-d*.5-.06,.37,.34,.24,h-.384,creamGrey,stone)
     B(x-step*.454,-d*.5-.224,.21,.112,.161,h-.26,0xe1e1d8)
    }
    for(let k=0;k<f;k++){
     const y=.46+3.557*k
     B(x,-d*.5-.047,y+.869,1.782,.178,1.924,glass,sash,.16+((k*9+i*5+1)%8)*.094)
     B(x,-d*.5-.083,y+.731,1.996,.266,.15,0xa2a09b,6)
     if(k&&(i>1||n===0)&&((i*23+4*k)%13)>1)
      B(x+1.297,-d*.5-.287,y+.63,.824,.594,.684,0xd7d8cf,condenser)
     if(!k&&i===Math.floor(count*.5)){
      B(x,d*.5+.09,.21,2.975,.23,2.868,glass,curtain,.57)
      B(x,d*.5+.686,3.131,4.542,1.711,.284,0xd8d6ca,6)
      B(x,d*.5+.624,0,4.122,1.463,.237,0xc3bfb6,stone)
     }else{
      B(x,d*.5+.079,y+.825,2.064,.198,1.985,0x445455,sash,.16+.082*((i+k)%8))
      B(x,d*.5+.138,y+.699,2.333,.292,.17,0xa8a89e,6)
     }
    }
   }
   if(n){
    for(let k=0;k<4;k++)for(let z of [-3.552,3.314])B(n*(w/2+.052),z,1.4+3.557*k,.22,1.52,1.78,glass,sash,.27+k*.07)
    B(n*3,.619,h+.691,5.383,3.66,1.588,0xcdcec5,stone)
    B(n*3,.619,h+2.28,5.762,4.151,.18,0x626363,6)
    B(n*3,-1.238,h+1.362,3.272,.139,.652,0x58595b,screenWall)
   }
  })
 }
 piece(0,9,0)
 for(let s of duo)piece(s,6,s*28.451)
 // 食堂和纵横楼之间的浅色弧形晾衣棚
 for(let si=0;si<3;si++)at(-17.564+si*19.225,21.65,0,()=>{
  const w=17.12
  cover(0,0,w,5.34,0,.3)
  for(let s of duo){
   for(let u of [-8,-2.71,2.71,8])B(u,s*2.291,0,.112,.102,3.366,0xcac6b2)
   B(0,s*1.691,2.218,w,.103,.097,0xa9a7a0)
   for(let i=0;i<6;i++){
    let x=(i-2.5)*2.395,v=(i+(s===1?1:2)+si*3)%6
    if(v===5||i===si)continue
    B(x,s*1.69,2.024,1.102,.082,.246,0x888782)
    B(x,s*1.69,v===3?.543:.912,.964,.178,v===3?1.52:1.151,[0x50595d,0xd9cab8,0x667582,0xd2cfc0,0x3d3c45][v])
   }
  }
  for(let j=-5;j<=5;j++){
   let y=3.765-.019*j*j
   B(0,j*.461,y,w,.485,.17,0xe4dfc7,6)
   for(let s of duo)B(s*w*.5,j*.461,y-.076,.153,.485,.265,0xaca898,6)
  }
 })
}

// 本16两段错开的白楼按六层绘制，本17的白栏板与暗色棚顶按航拍估作三层。
// 逸夫楼航拍的左上角。球场朝东，-z 一面是临场的白色栏板，外侧有一条平檐。
function westSportsDorm(n=16){
 if(n===17){
  const w=44.8,d=10,F=3.44,h=.31+3*F,white=0xf3f1ec,light=0xfffcf5,
   ash=0xc9c7c1,grey=0x878789,blue=0x405967,cap=0x363943
  cover(0,0,w,d)
  B(0,0,0,w+.11,d+.17,.36,grey,stone)
  B(0,.573,.36,w,8.854,h-.36,white)
  // 靠球场两端收边。向里退一段露出过道。北端是楼梯间立窗。
  for(let s of duo){
   B(s*21.42,-4.413,.36,1.96,1.118,h-.36,white,stone)
   for(let i=0;i<3;i++){
    const y=.334+i*F
    B(s*22.452,-4.082,y+1.12,.123,1.014,1.553,0x76909a,sash,.22+i*.25)
    B(s*22.481,-4.08,y+.997,.219,1.241,.136,ash,cornice)
    B(s*22.468,.772,y+1.592,.174,.866,.971,0x5f747b,sash,.231+i*.17)
   }
   B(s*21.681,-5.19,.268,.104,.152,h-.21,ash)
   B(s*20.168,5.137,.313,.149,.151,h-.311,ash)
  }
  for(let i=0;i<3;i++){
   const y=.344+i*F
   if(i){
    B(0,-4.458,y-.208,40.93,1.431,.225,white,cornice)
    B(0,-5.002,y,40.908,.241,.961,light)
    B(0,-5.016,y+.957,40.97,.278,.089,ash,cornice)
    B(0,-5.147,y-.195,41.095,.157,.123,light,cornice)
   }
   B(0,-4.431,y+(i?2.992:3.166),40.94,1.533,.233,light,cornice)
   lineOf(12,40.88,(x,dx,j)=>{
    const l=(i*19+j*7+5)%31/31,door=!i&&(j===5||j===6)
    // 临球场二三层的白栏板上方，成对深色窗约占每开间一半，亮面窗边缘略有高差。
    if(i){
     let w=1.747,z=-3.923
     B(x,z,y+.784,w,.136,1.824,tint(blue,.687+.29*l),30,l>.814?.753:.441*l)
     B(x,z-.082,y+.699,w+.165,.226,.097,ash,6)
     if((j+i)%5===2)B(x+.399,z-.099,y+.813,.701,.118,1.274,0x293c44)
    }else B(x,-3.915,y+(door?.034:.753),door?2.898:1.926,.149,door?2.533:1.827,tint(blue,.788+.297*l),sash,l)
    if(door){
     B(x,-4.031,y+2.039,2.91,.114,.092,0xe7e1cc)
     B(x,-4.048,y,.107,.149,2.522,ash)
    }else if((j+2*i)%4===1){
     B(x+1.296,-4.138,y+1.107,.833,.645,.572,0xe1e1da,condenser)
    }
    if(j<11&&(j!==5||i)){
     B(x+dx*.5,-4.929,y+(i?1.014:0),.155,.128,i?1.992:3.02,white)
    }
    B(x,5.066,y+1.012,2.226,.148,1.657,tint(blue,.877+.193*l),sash,1-l)
    B(x,5.136,y+.922,2.537,.285,.107,0xd7d6cd,cornice)
    if(j%2===0)B(x+dx*.5,5.262,y+.337,.908,.528,.596,0xebeae2,condenser)
   })
  }
  // 低矮门檐保持球场边通行，褐灰排水管穿过檐口。
  for(let i=0;i<2;i++)B(0,-4.771-i*.28,.021,6.753+i*.33,2.062+i*.237,.312-i*.162,i?0xc2bfb8:0xd4cfc6,stone)
  B(0,-4.96,3.582,7.07,2.521,.186,0xe6e0d6,cornice)
  B(0,-6.165,3.682,7.181,.287,.225,0xf7f4ee,cornice)
  for(let s of duo)B(s*2.142,-5.512,3.492,1.107,.341,.106,0xffe5aa,bulb,.65)
  at(0,-4.959,PI,()=>{
   B(-3.429,0,1.56,.871,.317,.532,0x24565a,6)
   lettering(-3.429,.188,1.826,'17',.711,.368,milk)
   B(3.391,0,1.03,.236,.369,.584,0x353d3e)
   B(3.391,.214,1.347,.14,.077,.161,0x6ba495,bulb,.684)
  })
  for(let s of duo)B(s*10.22,-5.281,.293,.11,.138,h+.287,0xb4ada8)
  // 校方镜头能看见一圈白檐，檐后是深色的细梁和进深较浅的暗顶。
  B(0,-.054,h-.21,w+.176,10.39,.273,light,cornice)
  B(0,-.076,h+.05,w+.134,10.21,.157,cap,roof)
  for(let s of duo){
   B(0,s*4.99,h+.067,w+.267,.297,.775,white,stone)
   B(0,s*5.01,h+.823,w+.46,.337,.114,light,cornice)
   B(s*22.32,0,h+.076,.266,9.76,.757,white,stone)
   B(s*22.33,0,h+.813,.32,9.747,.115,light,cornice)
  }
  for(let i=0;i<17;i++){
   const x=2.468*(i-8)
   B(x,2.242,h+.206,.113,.144,1.063,0x565455)
   B(x,4.419,h+.218,.114,.158,1.448,0x46464a)
   overheadBar(x,2.228,h+1.231,x,4.516,h+1.69,.099,0x6f6c69)
  }
  B(0,2.777,h+1.223,39.81,1.289,.087,0x43434a,roof)
  B(0,4.072,h+1.564,39.849,1.312,.096,0x37383e,roof)
  B(0,4.69,h+1.55,40.004,.159,.126,0x2e3338,cornice)
  // 退到北山墙以外，校方航拍中露出一小片浅蓝顶，南侧紧邻的棕色顶低一截。
  // 顶下细部被树冠遮住，按开敞棚处理。两侧和中间都能从巷内穿行。
  at(-31.056,2.418,H,()=>{
   const span=13.804,depth=7.965,half=depth*.5,rise=.461,eave=3.772
   const post=0x67767a,sky=0x709fbd,trim=0x8fb5cc
   const [x,z]=dot(0,1.53)
   rect(x,z,span+.516,depth+3.818,'#b9b2a5',A,.218)
   cover(0,0,span,depth,0,.721)
   cover(-2.157,5.547,9.316,3.181,0,.612)
   reserve(...dot(8.974,0),5.918,10.534,A)
   const pitch=atan2(rise,half),len=hypot(half,rise)
   for(let s of duo){
    B(0,s*half*.5,eave+rise*.5-.06,len+.016,span,.121,s<0?0x6793b3:sky,overheadSteel,s*pitch,H)
    B(0,s*half,eave-.116,span+.101,.115,.175,trim,cornice)
    B(0,s*(half-.293),eave-.251,span-.347,.157,.192,post,cornice)
    for(let j=-10;j<=10;j++){
     let u=j*.661
     overheadBar(u,0,eave+rise+.061,u,s*half,eave+.061,.061,j%4===0?trim:0x82a9c2)
    }
    for(let u of [-6.471,-2.157,2.157,6.471]){
     const v=s*(half-.293)
     B(u,v,.014,.329,.343,.215,0x8f908a,stone)
     B(u,v,.205,.182,.185,eave-.297,post)
     overheadBar(u,v,eave-.736,u,v-s*.617,eave-.161,.078,post)
     overheadBar(u,0,eave+rise-.129,u,s*half,eave-.131,.152,0x647680)
    }
   }
   B(0,0,eave+rise+.026,span+.082,.198,.129,trim,cornice)
   B(0,0,eave+rise-.252,span-.362,.16,.137,post,cornice)
// 蓝顶下留出横穿的中间通道，单车靠边，门外能看见一排高低相错的车把。
   const cycleInk=[0x37546b,0x363f44,0x96554c,0xa09264,0xd9d7ca,0x357474]
   for(let d of duo){
    const end=d*3.427
    for(let i of [-1,0,1]){
     let u=i*4.314
     B(u,end,.243,3.714,.064,.069,0x596566)
     for(let j of duo)B(u+j*1.811,end,.012,.077,.091,.288,0x647173)
     for(let j=0;j<4;j++){
      let n=(i+1)*4+j+(d>0?5:0)
      if(n%5===3||d===1&&i===1||d===-1&&i===0&&j<2)continue
      let xx=u+(j-1.5)*.864,zz=d*(2.39+.104*sin(i+j))
      parkedCycle(xx,zz,-d*H+.116*cos(n+i),cycleInk[n%6],n%3===0)
     }
    }
   }
   // 南沿用短的单坡低檐收住。与本 17 之间保留一道缝，背街一端留空。
   at(-2.157,5.547,0,()=>{
    B(0,0,3.492,3.274,9.331,.132,0x907562,overheadSteel,.092,H)
    for(let s of duo){
     B(0,s*1.514,3.393-s*.14,9.401,.147,.156,0x766254,cornice)
    }
    for(let u of [-4.314,0,4.314]){
     B(u,1.424,.012,.19,.181,3.291,0x786c61)
     B(u,1.424,.009,.248,.249,.208,0xaaa397,stone)
     overheadBar(u,-1.909,3.579,u,1.529,3.243,.112,0x746154)
    }
    for(let i=-6;i<=6;i++)overheadBar(i*.743,-1.613,3.778,i*.743,1.613,3.482,.047,0x9d8874)
   })
  })
  return
 }

 function litVal(a,b,seed){return ((a*7+b*13+seed)%19)/19}
 // 本16。按两段错开的楼翼保留临球场的两排白色阳台。
 const wallW=0xf1f2ed,wallTrim=0xe6e8e2,plinthW=0x9ea2a6,railW=0xf6f7f2
 const metalC=0x56606a,glassW=0x374f5c,doorW=0x2d414d,sillW=0xd9dcd6
 const F=3.074,baseY=.476,wallH=F*6,eaveY=baseY+wallH

 // 地面树障覆盖：西段与东段（不超出x±24、z±10.7，道路留空）
 cover(-12.5,4.78,21.4,9.8)
 cover(8.0,-3.52,30.4,12.4)

 // 1. 互不重叠的五块基础台明（杜绝交集区共面闪烁）
 B(8.0,-4.035,0,30.16,11.29,baseY,plinthW,cornice)    // 东段北主核台明 x[-7.08,23.08] z[-9.68,1.61]
 B(-4.54,5.105,0,5.08,6.99,baseY,plinthW,cornice)     // 交汇段台明     x[-7.08,-2.00] z[1.61,8.60]
 B(-15.08,4.26,0,16.00,8.68,baseY,plinthW,cornice)    // 西段西主核台明 x[-23.08,-7.08] z[-0.08,8.60]
 B(-12.50,9.115,0,21.16,1.03,baseY,plinthW,cornice)   // 西段南阳台台明 x[-23.08,-1.92] z[8.60,9.63]
 B(10.54,2.125,0,25.08,1.03,baseY,plinthW,cornice)    // 东段南阳台台明 x[-2.00,23.08]  z[1.61,2.64]

 // 2. 互不重叠的三段六层白色主核（南向退凹0.95m形成真实阳台阴影腔）
 B(8.0,-3.995,baseY,30.0,11.21,wallH,wallW)     // 东段主核 x[-7,23]  z[-9.60,1.61]
 B(-4.5,5.105,baseY,5.0,6.99,wallH,wallW)       // 交汇核   x[-7,-2]  z[1.61,8.60]
 B(-15.0,4.30,baseY,16.0,8.60,wallH,wallW)      // 西段主核 x[-23,-7] z[0.00,8.60]

 // 四处南向端头实墙转角垛（与东西山墙及内折墙平齐无重面）
 B(-22.60,9.075,baseY,0.80,0.95,wallH,wallW)
 B(-2.40,9.075,baseY,0.80,0.95,wallH,wallW)
 B(-1.60,2.085,baseY,0.80,0.95,wallH,wallW)
 B(22.60,2.085,baseY,0.80,0.95,wallH,wallW)

 // 局部辅助：绘制南向一排窄阳台（连续挑板+通高竖隔墙+白栏板+金属压扶+退凹门窗+空调）
 function southBalconyBank(x0,x1,bays,zBack,zFront,seedOff,acCols){
  const span=x1-x0,cx=(x0+x1)*0.5,dx=span/bays,depth=zFront-zBack
  // 内部分户通高竖向白隔墙
  for(let i=1;i<bays;i++){
   let fx=x0+i*dx
   B(fx,(zBack+zFront)*0.5,baseY,0.24,depth,wallH,wallW,stone)
  }
  // 6道水平挑板（顶层挑板齐平于檐口下缘）
  for(let j=1;j<=6;j++){
   let sy=j===6?eaveY-0.22:baseY+j*F
   B(cx,zBack+(depth+0.09)*0.5,sy,span,depth+0.09,0.22,wallTrim,cornice)
  }
  // 各层实心白栏板与细深色顶扶手
  for(let j=0;j<6;j++){
   let yf=baseY+j*F
   let py=j===0?yf:yf+0.22,ph=j===0?0.86:0.88
   B(cx,zFront-0.10,py,span,0.14,ph,railW,cornice)
   B(cx,zFront-0.10,py+ph,span,0.212,0.091,0xc9cbc5)
  }
  // 各间退凹阳台门窗
  for(let j=0;j<6;j++){
   let yf=baseY+j*F
   for(let i=0;i<bays;i++){
    let wx=x0+(i+0.5)*dx,v=litVal(i,j,seedOff)
    B(wx,zBack+0.08,yf+0.36,dx-0.64,0.16,2.393,tint(glassW,0.90+v*0.18),sash,v)
   }
  }
  for(let j=0;j<6;j++){
   for(let i=0;i<bays;i++){
    const x=x0+(i+.5)*dx,y=baseY+j*F+.989
    B(x+.11,zFront-.152,y+.093,.091,.132,1.679,0xf6f5ed)
    B(x,zFront-.143,y+1.751,dx-.201,.183,.209,0xf8f7ed,cornice)
    B(x+dx*.35,zFront-.203,y+.045,.141,.23,1.716,0xf2f3ed)
    // 校方航拍中西翼有少数深色衣物，东翼最高两排有一件醒目的红色织物和几件深色衣物。
    let cloth=seedOff===3?j===2&&i===5||j===3&&i===2:
     seedOff===9?j===5&&i>0:((j===5&&i===0)||(j===4&&i<2))
    if(cloth){
     let red=seedOff===9&&j===5&&i===2
     const u=x+(i%2?.34:-.142),w=red?.649:.507,c=red?0xb5344b:i%3===1?0x343942:0x4d5a6b
     B(u,zFront-.051,y+.109,w+.041,.299,.065,c)
     B(u,zFront+.075,y-(red?.596:.407),w,.071,red?.742:.562,c)
     B(u+.041,zFront+.117,y-.361,w*.144,.041,.456,tint(c,1.21))
     if(red)B(u-.586,zFront+.035,y-.593,.38,.134,.756,0x343342)
    }
   }
  }
  // 外挂空调外机（按列整齐挂于阳台边垛处）
  for(let idx of acCols){
   let ax=x0+idx*dx+0.46
   for(let j=1;j<=5;j++){
    B(ax,zFront+0.19,baseY+j*F+0.32,0.789,0.415,0.594,0xe7e5dd,condenser)
   }
  }
 }

 // 局部辅助：绘制南向窄楼梯间（退凹墙+首层门雨棚+5道半层交错竖窗）
 function southStairBay(x0,x1,zBack,zFront,seedOff){
  const cx=(x0+x1)*0.5,w=x1-x0,zFace=zFront-0.20
  B(cx,(zBack+zFace)*0.5,baseY,w,zFace-zBack,wallH,wallTrim,stone)
  // 首层入口玻璃门、平雨棚与两级踏步
  B(cx,zFace+0.08,baseY,min(1.62,w-0.44),0.16,2.48,doorW,sash,0.45)
  B(cx,zFace+.482,baseY+3.146,w+.174,1.241,.176,wallTrim,cornice)
  B(cx,zFace+1.051,baseY+3.108,w+.221,.164,.166,0xb6bbb7,6)
  B(cx,zFace+.478,baseY+3.044,.731,.243,.106,0xffdf9c,bulb,.647)
  B(cx-1.144,zFront+.065,1.522,.617,.17,.535,0x24565a,6)
  lettering(cx-1.144,zFront+.181,1.789,'16',.546,.303,milk)
  B(cx+1.028,zFront+.033,1.096,.218,.175,.577,0x383c3d)
  B(cx+1.028,zFront+.153,1.382,.14,.076,.163,0x80aa9c,bulb,.679)
  B(cx,zFront+0.20,0,w-0.36,0.42,0.34,0xc8cac5,stone)
  B(cx,zFront+0.52,0,w-0.36,0.30,0.17,0xc2c4bf,stone)
  // 半层交错竖向梯间窗
  for(let j=1;j<=5;j++){
   let wy=baseY+j*F+0.88
   B(cx,zFace+0.08,wy,min(1.26,w-0.78),0.16,1.76,glassW,sash,litVal(j,2,seedOff))
   B(cx,zFace+0.12,wy-0.08,min(1.42,w-0.62),0.22,0.09,sillW,cornice)
  }
 }

 // 3. 西段南向立面（6格窄阳台 + 窄楼梯间）
 B(-5.40,9.075,baseY,0.28,0.95,wallH,wallW,stone)
 southBalconyBank(-22.20,-5.54,6,8.60,9.55,3,[0,2,4])
 southStairBay(-5.26,-2.80,8.60,9.55,19)

 // 4. 东段南向立面（3格窄阳台 + 窄楼梯间 + 4格窄阳台）
 B(7.71,2.085,baseY,0.28,0.95,wallH,wallW,stone)
 B(10.31,2.085,baseY,0.28,0.95,wallH,wallW,stone)
 southBalconyBank(-1.20,7.57,3,1.61,2.56,9,[0,2])
 southStairBay(7.85,10.17,1.61,2.56,23)
 southBalconyBank(10.45,22.20,4,1.61,2.56,15,[1,3])

 // 5. 北向立面（东段北z=-9.60、西段北z=0.00）
 // 东段北侧两处微凸窄楼梯间（对应南向梯间与屋顶白色机房）
 for(let [sx,seed] of [[-4.10,7],[9.01,13]]){
  B(sx,-9.87,0,2.74,0.38,baseY,plinthW,cornice)
  B(sx,-9.81,baseY,2.70,0.42,wallH,wallTrim,stone)
  B(sx,-10.09,baseY,1.66,0.14,2.46,doorW,sash,0.40)
  B(sx,-10.32,baseY+3.105,2.56,0.60,0.20,wallTrim,cornice) // z=-10.62 在±10.7内
  B(sx,-10.28,0,2.10,0.46,0.28,0xc6c8c3,stone)
  for(let j=1;j<=5;j++){
   B(sx,-10.09,baseY+j*F+0.88,1.24,0.14,1.76,glassW,sash,litVal(j,1,seed))
  }
 }
 // 东段北墙水平腰线与7列6层房间窗
 for(let j=1;j<=6;j++){
  let ly=j===6?eaveY-0.16:baseY+j*F-0.06
  B(2.455,-9.68,ly,10.41,0.16,0.14,wallTrim,cornice)
  B(16.68,-9.68,ly,12.64,0.16,0.14,wallTrim,cornice)
 }
 const eastNorthXs=[-0.70,2.50,5.70,12.10,14.90,17.70,20.50]
 for(let j=0;j<6;j++){
  let wy=baseY+j*F+0.96
  for(let i=0;i<eastNorthXs.length;i++){
   let v=litVal(i,j,29)
   B(eastNorthXs[i],-9.67,wy,2.05,0.14,1.68,tint(glassW,0.92+v*0.16),sash,v)
  }
 }
 for(let ax of [0.90,13.50,19.10]){
  for(let j=1;j<=5;j++)B(ax,-9.83,baseY+j*F+0.36,0.789,0.415,0.594,0xe7e5dd,condenser)
 }

 // 西段北墙（z=0.00，x[-23,-7]）水平腰线、4列6层窗与空调
 for(let j=1;j<=6;j++){
  let ly=j===6?eaveY-0.16:baseY+j*F-0.06
  B(-15.0,-0.08,ly,15.80,0.16,0.14,wallTrim,cornice)
 }
 for(let j=0;j<6;j++){
  let wy=baseY+j*F+0.96
  for(let i=0;i<4;i++){
   let wx=-20.8+i*3.8,v=litVal(i,j,31)
   B(wx,-0.07,wy,2.10,0.14,1.68,tint(glassW,0.92+v*0.16),sash,v)
  }
 }
 for(let ax of [-18.9,-11.3]){
  for(let j=1;j<=5;j++)B(ax,-0.23,baseY+j*F+0.36,0.789,0.415,0.594,0xe7e5dd,condenser)
 }

 // 6. 东西山墙一竖列窗、内折侧墙窗
 // 航拍中东山墙的一列双扇立窗偏北，窗楣上有一道横亮。窗前的挑檐比窗宽得多。
 const eastZ=-4.372
 for(let j=0;j<6;j++){
  const wy=baseY+j*F+.837,v=litVal(j,3,37)
  B(23.051,eastZ,wy-.046,.118,1.769,2.123,0xaaa99f)
  B(23.126,eastZ,wy,.116,1.647,2.004,tint(0x344654,.812+v*.243),30,.153+.181*v)
  B(23.206,eastZ,wy-.083,.234,1.907,.118,0xd0cfca,cornice)
  if(j){
   B(23.24,eastZ-.078,baseY+j*F+.105,.572,5.742,.144,0xe3e2da,cornice)
   B(23.526,eastZ-.078,baseY+j*F+.07,.078,5.782,.173,0xf6f1e6,cornice)
   B(23.319,eastZ-.078,baseY+j*F+.013,.406,5.369,.069,0xa7aaa5)
  }
 }
 // 西山墙一竖列窗（x=-23.0）
 for(let j=0;j<6;j++){
  let wy=baseY+j*F+0.92,v=litVal(j,5,41)
  B(-23.07,4.78,wy,0.14,1.82,1.80,tint(glassW,0.92+v*0.15),sash,v)
  B(-23.11,4.78,wy-0.08,0.22,2.02,0.10,sillW,cornice)
 }
 // 两处内折侧墙窄窗（x=-2.0朝东、x=-7.0朝西）
 for(let j=0;j<6;j++){
  let wy=baseY+j*F+0.98
  B(-1.93,5.60,wy,0.14,1.16,1.52,glassW,sash,litVal(j,1,43))
  B(-7.07,-4.80,wy,0.14,1.16,1.52,glassW,sash,litVal(j,4,47))
 }

 // 俯拍时白檐很窄，屋面平整。两块防水层沿中缝相接，北边有一间白色梯屋。
 B(8,-3.516,eaveY,30.549,12.608,.266,wallTrim,cornice)
 B(-12.50,4.913,eaveY-.018,21.552,9.91,.269,wallTrim,cornice)
 B(8,-3.516,eaveY+.263,30.204,12.296,.154,0x393e47,roof)
 B(-12.5,4.913,eaveY+.248,21.272,9.674,.15,0x3b414a,roof)
 // 白色梯间与可见百叶
 B(-3.97,-5.928,eaveY+.417,5.281,4.16,2.028,wallW,stone)
 B(-3.97,-5.928,eaveY+2.431,5.477,4.337,.169,0xe8e9df,roof)
 B(-1.289,-5.861,eaveY+1.415,.125,1.842,.732,0x97a8ad,screenWall)
 B(-4.463,-8.087,eaveY+.65,1.342,.164,1.726,doorW,sash,.43)
 for(let [x,z] of [[-22.762,9.755],[-3.024,9.75],[-.737,2.785],[22.604,2.76]]){
  B(x,z,.435,.132,.152,eaveY-.38,0xc9cac5)
  for(let i=0;i<6;i++)B(x,z,baseY+i*F+.29,.173,.182,.063,0x848990)
 }
}

// 西门外，博学楼旧称卫校楼。顶层长窗从南面航拍的两株树之间露出。
function boXueTerrace(){
 const w=42.6,d=10.57,h=15.634,base=.454,f=3.795
 const white=0xe9e5dc,sand=0xcecabf,pane=0x485c5e,shadow=0x65645e
 cover(0,0,w,d)
 B(0,0,0,w+.184,d+.17,base,0x918d83,stone)
 B(0,-.361,base,w,d-.722,h-base,sand,stone)
 for(let i=0;i<4;i++){
  const y=base+i*f
  // 靠近球场的北面，短墙接成一排。
  at(0,-d/2,PI,()=>{
   lineOf(12,w-.565,(x,dx,j)=>{
    const st=j===3||j===9
    B(x,.073,y+(st?.479:1.002),st?1.43:2.451,.174,st?2.7:2.02,pane,sash,.21+.132*((i*5+j)%6))
    B(x,.165,y+(st?.351:.875),st?1.609:2.696,.281,.133,white,6)
    if(i&&j%3===1)B(x-.442,.298,y+.176,.874,.63,.694,0xc8c9c2,condenser)
   })
   B(0,.06,y+f-.168,w+.041,.2,.193,0xb2afa7,6)
  })
  at(0,d/2,0,()=>{
   lineOf(10,w-.438,(x,dx,j)=>{
    if(!i&&(j===4||j===5))return
    B(x,-.625,y+.667,dx-.134,.29,2.669,shadow)
    B(x,-.465,y+.783,dx-.289,.123,2.374,pane,sash,.12+.11*((i+2*j)%7))
    B(x,-.294,y+.686,dx-.218,.453,.161,white,stone)
    B(x,-.514,y+3.168,dx-.152,.388,.397,pane,curtain,.36)
    B(x,-.222,y,dx+.011,.793,.703,white,stone)
    if(j%2)B(x-.013,-.307,y+.859,.071,.513,2.222,0xc7c5bb)
   })
   B(0,-.164,y+f-.227,w+.36,1.27,.258,white,6)
   if(i>0)B(0,.092,y+.032,w+.182,.222,.105,0xb1b3ad,6)
  })
  for(let s of duo){
   for(let z of [-2.361,2.266])B(s*(w/2+.048),z,y+1.141,.129,1.482,1.747,pane,sash,.53)
   B(s*(w/2+.048),-.297,y+f-.187,.136,d-.086,.205,white,6)
  }
 }
 for(let j=-5;j<=5;j++){
  let x=j*(w-.438)/10
  if(j===0)continue
  B(x,4.942,.397,.294,.955,h-.339,white,stone)
  if(abs(j)===4)B(x,5.488,.283,.119,.171,h-.367,0xdad9d2)
 }
 for(let s of duo)B(s*21.034,4.807,.337,.448,.977,h-.371,sand,stone)
 // 中央门厅遮阳棚从立面的水平带挑出，顶边从女儿墙前略突出来。
 B(0,4.766,.114,8.192,.757,3.646,0x6c726d,stone)
 B(0,5.223,.213,6.327,.268,3.063,0x364e53,curtain,.43)
 for(let t of [-1.52,-.5,.5,1.52])B(t*1.933,5.389,.241,.117,.163,3.112,white)
 B(0,5.733,3.412,8.516,2.473,.285,0xada9a1,6)
 B(0,6.861,3.588,8.614,.369,.535,white,6)
 B(0,6.056,.005,8.22,2.199,.225,0xb7b2a5,stone)
 terrace(w,d,h,0xd7d4c9,0xbeb6aa,0,roofFelt)
 B(1.203,5.637,h-.331,6.857,1.157,.998,0xcabfb1,stone)
 B(1.203,5.711,h+.663,7.126,1.325,.183,0x978979,6)
 for(let j=-3;j<=3;j++)B(j*5.37,-.068,h+.276,.046,d-.911,.026,0xab9f93,roof)
}

// 临球场的长屋面、南面白边的小平台和伸出的一段门厅构成阶梯形。
// 东边的短红顶单独落地。窗位、楼层和临路小屋的用途没有独立门牌可核。
function boSiAnnex(){
 const plaster=0xc5c0b4,panel=0xbab4a7,trim=0xe6ded1,sill=0xdad3c6
 const dark=0x474548,blue=0x3c515b,brickC=0xa49d92,cap=0x808183
 const x0=-.123,z0=-3.733
 function windowBay(x,z,y,w,h,a=0,light=.3){
  at(x,z,a,()=>{
   B(0,.045,y,w+.247,.126,h+.236,trim,stone)
   B(0,.117,y+.128,w,.087,h-.001,blue,27,light)
   B(0,.193,y+.119,w+.024,.101,.134,dark)
   B(0,.156,y+.013,w+.434,.38,.155,sill,cornice)
   B(0,.074,y+h+.14,w+.347,.196,.146,cap,stone)
  })
 }
 function clayCap(w,d,h,step,run){
  B(0,0,h-.093,w+.59,d+.526,.284,dark,cornice)
  for(let j=0;j<6;j++){
   const u=d*(.921-j*.166667)
   B(0,0,h+.191+j*step,w+.013,u,step,plaster,fired)
   for(let s of duo)for(let [x,b,c] of run)
    B(x,s*(u*.5+.106),h+.191+j*step,b,.891,step+.083,c,pantile,1)
  }
  for(let [x,b,c] of run)B(x,0,h+.19+6*step,b+.006,.583,.26,tint(c,.837),roof)
 }
 // Narrow block along the south fence of the four tennis courts.
 at(x0,z0,0,()=>{
  const w=21.347,d=5.282,f=3.546,h=.33+3*f
  cover(0,0,w,d)
  B(0,0,0,w+.151,d+.183,.438,0x857f75,stone)
  B(0,0,.428,w,d,h-.432,plaster,fired)
  for(let s of duo){
   for(let i=0;i<3;i++){
    let y=.405+i*f
    windowBay(s*w*.5,.042,y+.827,1.124,1.913,s*H,.19+i*.187)
    at(0,s*d*.5,s<0?PI:0,()=>{
     for(let k=0;k<7;k++){
      if(s===1&&k>0&&k<6&&i<2)continue
      windowBay((k-3)*2.977,0,y+.861,k===0||k===6?1.332:1.907,1.849,0,((k*3+i*2)%7)*.15)
     }
     B(0,.088,y+f-.192,w+.135,.191,.141,sill,6)
    })
   }
   for(let u of duo)B(s*9.864,u*(d*.5+.213),.112,.129,.179,h-.142,0xe1dccf)
  }
  const l=4.038,mid=w+.626-2*l
  clayCap(w,d,h,.209,[[-(mid+l)/2,l,0x9e5841],[0,mid,0x525154],[(mid+l)/2,l,0xa55c44]])
 })
 // The lower wing steps out in two stages, its last bay off the centre line.
 at(-.825,2.057,0,()=>{
  const w=12.973,d=6.358,h=7.584
  cover(0,0,w,d)
  B(0,0,0,w+.18,d+.067,.359,0x918b83,stone)
  B(0,0,.348,w,d,h-.351,brickC,fired)
  for(let s of duo){
   for(let j=0;j<2;j++){
    let y=j*3.684
    for(let i=0;i<2;i++)windowBay(s*w/2,(i-.5)*2.836,y+1.148,1.702,1.985,s*H,.31+(i+j)*.112)
    windowBay(s*4.87,d/2,y+1.256,1.811,1.952,0,.39+j*.237)
    B(s*(w/2+.042),0,y+3.659,.204,d+.036,.123,panel)
   }
   B(s*5.994,d*.5+.168,.12,.142,.177,h-.091,0xcfc6b6)
  }
  northFlatTop(w,d,h,0x525153,trim)
  B(-2.441,-.066,h+.327,2.447,2.508,.695,0x8a8984,screenWall)
  B(-2.441,-.066,h+1.022,2.657,2.717,.127,sill,roof)
 })
 at(-.557,6.446,0,()=>{
  const w=6.218,d=2.711
  cover(0,0,w,d)
  B(0,0,.043,w,d,7.293,panel,stone)
  for(let s of duo){
   windowBay(s*w*.5,.103,4.613,1.11,1.806,s*H,.57)
   B(s*2.523,d*.5+.101,.022,.424,.284,7.315,trim,stone)
  }
  B(0,1.516,.226,3.588,.367,3.512,dark)
  B(0,1.739,.228,3.131,.121,2.773,0x395664,curtain,.412)
  B(0,1.847,.218,.127,.118,2.787,trim)
  B(0,1.729,3.146,3.138,.098,.408,blue,27,.33)
  for(let s of duo)B(s*.153,1.912,1.276,.062,.147,.762,sill)
  B(0,2.103,3.742,5.647,1.744,.297,sill,cornice)
  B(0,2.382,3.651,2.447,.276,.093,0xffebbd,bulb,.758)
  B(0,2.17,.004,4.637,1.68,.229,0xc1beb4,stone)
  windowBay(0,d*.5,4.206,2.635,2.467,0,.378)
  northFlatTop(w,d,7.333,0x666364,sill)
 })
 // Leave the narrow lane between the red-tiled outbuilding and the hall.
 at(19.344,1.646,0,()=>{
  const w=10.321,d=5.897,h=7.63
  cover(0,0,w,d)
  B(0,0,.005,w+.116,d+.089,.348,0x807a76,stone)
  B(0,0,.353,w,d,h-.353,0xb5ad9f,fired)
  for(let s of duo){
   windowBay(s*w/2,.164,4.681,1.041,1.774,s*H,.302)
   for(let j=0;j<2;j++)at(0,s*d/2,s>0?0:PI,()=>{
    for(let i=-1;i<2;i++){
     if(j===0&&i===0&&s>0)continue
     windowBay(i*3.465,0,1.227+j*3.523,1.55,1.784,0,.285+.162*(i+j))
    }
    B(0,.083,3.604+j*3.736,w+.016,.222,.162,trim,cornice)
   })
  }
  B(0,3.021,.047,2.044,.219,3.306,dark)
  B(0,3.146,.083,1.674,.082,2.665,0x384849,27,.238)
  B(0,3.451,3.353,2.881,1.291,.223,sill,cornice)
  B(4.36,3.131,.253,.183,.152,h-.26,0xe3d7c2)
  clayCap(w,d,h,.247,[[0,w+.54,0x9f4f3f]])
  B(4.34,4.267,0,1.658,2.808,3.858,panel,stone)
  B(4.34,4.273,3.858,1.932,3.16,.233,0xbb6a59,roof)
 })
 reserve(...dot(12.122,2.3),5.43,20.522)
 reserve(...dot(0,9.567),11.24,6.58)
 rect(...dot(12.122,1.867),3.218,18.617,'#d5cbb9')
 rect(...dot(-.557,8.765),6.712,5.293,'#d2c9b8',0,.42)
 rect(...dot(19.344,8.238),3.887,6.102,'#d2c9b8',0,.38)
}

// 博教楼的两部分呈阶梯形。灰瓦十字脊和东侧窄面分色，二者在短边咬合。
function boJiaoSteps(){
 const white=0xe7ded0,edge=0xc0b39c,glass=0x41545a,bay=0x75685b
 function frame(x,z,ang,l,n,F,col,isEast){
  const h=.461+n*F
  at(x,z,ang,()=>{
   lineOf(max(2,round(l/3.33)),l-.672,(u,dx,k)=>{
    for(let i=0;i<n;i++){
     const y=.456+i*F,classic=!isEast
     B(u,.047,y+.845,dx*.646,.174,2.169,bay)
     B(u,.151,y+.966,dx*.562,.119,1.934,glass,classic?27:sash,.195+.121*((i*5+k)%6))
     B(u,.137,y+.791,dx*.708,.308,.139,white,6)
     if(classic)B(u,.147,y+3.016,dx*.728,.351,.132,col,stone)
     if(isEast&&i&&k%2===1)B(u+.316,.343,y+.109,.803,.656,.607,0xd2cfc8,condenser)
    }
   })
   for(let i=1;i<n;i++)B(0,.054,.373+i*F,l+.139,.185,isEast?.143:.29,col,stone)
   B(0,.068,h-.228,l+.219,.313,.247,white,cornice)
  })
 }
 function body(x,z,w,d,F,n,isEast){
  at(x,z,0,()=>{
   const h=.461+F*n,col=isEast?0xb8aa93:0xcbc3b5
   cover(0,0,w,d)
   B(0,0,.003,w+.155,d+.144,.472,0x8f8a82,stone)
   B(0,0,.461,w,d,h-.461,col,isEast?fired:stone)
   for(let s of duo){
    frame(0,s*d/2,s>0?0:PI,w,n,F,isEast?edge:0xb5a690,isEast)
    if((s>0)===isEast)frame(s*w/2,0,s*H,d,n,F,edge,isEast)
    else if(isEast)frame(-w/2,-3.711,-H,5.026,n,F,edge,true)
    else frame(w/2,3.499,H,3.209,n,F,edge,false)
    B(s*(w/2-.37),d/2+.119,.237,.121,.161,h-.421,0xe9e2d6)
   }
   if(isEast){
    B(0,0,h-.09,w+.413,d+.535,.256,white,6)
    // 顺东西向的前后窄坡和中间的深褐脊。
    for(let t of duo)at(t>0?.039:-.039,t*3.228,H,()=>{
     gable(6.486,13.919,h+(t>0?.247:.171),1.197,col,t>0?0xac694f:0xaa8567,0x83543f,5)
    })
    B(-4.281,.136,h+.729,5.146,3.127,.656,0x785444,pantile)
   }else{
    B(0,0,h-.062,w+.913,d+.837,.297,0x727676,cornice)
    for(let i=0;i<9;i++){
     const t=i/9,y=h+.21+i*.275
     B(0,0,y,w+.881-6.88*t,d+.765-10.743*t,.282,tint(0x919693,1+t*.173),pantile)
     B(.023,.07,y+.034,7.514-7.1*t,d+.919-5.83*t,.273,tint(0x9fa5a4,1+t*.129),pantile,1)
    }
    B(.036,0,h+2.684,.526,6.029,.237,0xbcbcb9,6)
    B(.053,0,h+2.67,7.228,.613,.212,0xbcc0be,6)
   }
  })
 }
 body(-7.117,2.56,12.681,10.47,3.443,2,false)
 body(6.236,-2.766,14.053,13.059,3.575,3,true)
 B(-.762,.666,0,1.937,6.52,8.561,0x8e8274,stone)
 B(-.72,.711,8.553,2.493,7.162,.29,0x685341,6)
 // 路边较深的门洞，东段入口不伸上道路。
 at(5.992,-9.314,PI,()=>{
  B(0,.084,.092,4.172,.484,3.383,0xb7a995,stone)
  B(0,.321,.169,2.665,.203,2.787,0x364649,curtain,.413)
  B(0,.569,3.216,4.29,1.638,.256,white,6)
  for(let t of duo)B(t*1.63,.934,.06,.296,.378,3.192,0xbfb5a5,stone)
  B(0,.747,.003,3.992,1.665,.211,0xbfb6a7,stone)
 })
 at(-7.131,7.789,0,()=>{
  B(0,.11,.112,3.351,.519,3.271,white,stone)
  B(0,.411,.181,2.133,.312,2.798,0x544839,27,.241)
  B(0,.639,3.155,3.582,1.58,.198,0x857767,6)
  B(0,.833,0,3.345,1.826,.193,0xafa89e,stone)
 })
}

// 校本部博习楼（物理与光电能源学部）：U形灰砖实验楼，北段四层低缓深炭灰双坡顶，南侧两短翼三层平顶带白色女儿墙分隔、屋顶空调机组与白色屏墙
function boXiCourt(){
 const brickWall=0xa49c94,brickShade=0x9c9489,plinthCol=0x7f7d77
 const trimLight=0xe3ded0,trimBand=0xd5d0c3,sillCol=0xdbd6c8
 const parapetWhite=0xf0ede4,screenWhite=0xedeae0,copingWhite=0xf6f4ec
 const winDark=0x2e414c,curtainBlue=0x4a6679,doorGlass=0x2c4656,mullionCol=0xc9cec8
 const roofDark=[0x35393e,0x3a3f45,0x40454c,0x464b52,0x4c5159,0x525860]
 const feltDeck=0x484c52,unitBody=0xdcdad2,curbCol=0x6f747a,stepCol=0xc5c0b5

 cover(0,-5.973,56,11.35)
 cover(-19.807,6.274,7.281,13.211)
 cover(24.06,5.61,7.51,11.92)

 const lit=(a,b)=>((a*5+b*3+7)%9)/10
 function win(lx,wy,ww,wh,v,withSill=false){
  B(lx,.03,wy,ww,.14,wh,winDark,sash,v)
  if(withSill)B(lx,.08,wy-.14,ww+.24,.22,.14,sillCol,cornice)
 }

 const nz=-5.973
 B(-16.4,nz,0,23.2,11.35,.46,plinthCol,stone)
 B(16.4,nz,0,23.2,11.35,.46,plinthCol,stone)
 B(0,-6.248,0,9.601,10.798,.46,plinthCol,stone)

 B(-16.385,nz,.46,23.17,11.29,15.26,brickWall,fired)
 B(16.385,nz,.46,23.17,11.29,15.26,brickWall,fired)
 B(0,-6.24,.46,9.73,10.741,15.26,brickShade,fired)

 // 四角浅米色竖向转角线脚（南侧角避开东翼北端防穿插）
 for(let sx of duo){
  B(sx*27.81,-11.46,.46,.38,.38,15.12,trimLight,stone)
  B(sx*27.81,-.55,.46,.38,.36,15.12,trimLight,stone)
 }

 // 极薄檐口底托与6阶双坡屋面+脊瓦
 B(0,nz,15.58,56.56,11.90,.14,trimBand,cornice)
 for(let i=0;i<6;i++){
  const ry=15.72+i*.155,rd=12.11-i*1.96
  B(0,nz,ry,56.76,rd,.155,roofDark[i],roof)
 }
 B(0,nz,16.65,56.76,.62,.08,0x5a6068,roof)
 for(let vx of [-11.5,5.8,14.2])B(vx,-7.65,16.10,1.35,.95,.46,0x6e7378,cornice)

 for(let sx of duo){
  B(sx*4.85,-.35,0,.92,1.08,.46,plinthCol,stone)
  B(sx*4.85,-.35,.46,.86,1.04,15.12,trimLight,stone)
 }
 // 凹廊内二至四层连排灰蓝幕墙玻璃、楼层水平梁板与横向栏杆
 for(let f=1;f<=3;f++){
  const by=.46+f*3.80
  B(0,-.78,by+.10,8.84,.24,f===3?3.18:3.44,curtainBlue,curtain,.22+f*.14)
 }
 for(let sy of [7.82,11.62,15.26])B(0,-.60,sy,8.94,.60,.28,trimLight,cornice)
 for(let ry of [5.08,6.22,8.88,10.02,13.48])B(0,-.60,ry,8.86,.18,.12,mullionCol,cornice)
 for(let mx of [-2.22,0,2.22])B(mx,-.62,4.26,.16,.24,11.00,trimLight,cornice)

 B(0,-.78,.46,6.16,.24,3.52,doorGlass,curtain,.78)
 for(let sx of duo)B(sx*3.75,-.75,.46,1.34,.30,3.52,brickShade,fired)
 for(let mx of [-1.54,0,1.54])B(mx,-.65,.46,.14,.16,3.52,mullionCol)
 B(0,-.65,2.88,6.16,.16,.14,mullionCol)
 // 入口挑檐雨棚（兼一层顶梁板）与三级无重叠台阶
 B(0,-.22,3.98,8.92,1.36,.28,trimLight,cornice)
 B(0,.46,4.10,8.96,.08,.16,0x8b8e90,cornice)
 B(0,-.55,0,6.60,.60,.45,stepCol,stone)
 B(0,-.05,0,6.80,.40,.30,tint(stepCol,.97),stone)
 B(0,.35,0,7.00,.40,.15,tint(stepCol,.94),stone)
 for(let sx of duo)B(sx*3.65,-.15,0,.30,1.40,.48,trimBand,stone)

 B(-16.62,-.31,15.30,22.76,.16,.22,trimBand,cornice)
 B(16.62,-.31,15.30,22.76,.16,.22,trimBand,cornice)
 for(let ly of [4.18,7.98,11.78]){
  B(-25.72,-.31,ly,4.55,.16,.20,trimBand,cornice)
  B(-10.71,-.31,ly,10.92,.16,.20,trimBand,cornice)
  B(12.78,-.31,ly,15.06,.16,.20,trimBand,cornice)
 }
 at(0,-.328,0,()=>{
  const w4=[-25.7,-21.2,-18.2,-14.1,-11.5,-8.9,-6.4,7.2,10.8,14.4,18.0,22.0,25.5]
  for(let i=0;i<w4.length;i++)if(i!==2&&i!==11)win(w4[i],12.74,1.36,1.62,lit(i,4),true)
  const wLow=[-25.7,-13.5,-10.3,-7.1,7.8,11.3,14.8,18.3]
  for(let f=0;f<3;f++){
   const wy=1.34+f*3.80
   for(let i=0;i<wLow.length;i++)win(wLow[i],wy,1.58,2.04,lit(i,f),true)
  }
 })

 at(0,-11.618,PI,()=>{
  for(let ly of [4.18,7.98,11.78,15.30])B(0,.04,ly,56.04,.16,.22,trimBand,cornice)
  B(0,.02,.46,2.40,.16,2.88,doorGlass,curtain,.52)
  for(let sx of duo)B(sx*1.36,.06,.46,.32,.22,2.88,trimBand,stone)
  B(0,.06,3.34,3.04,.22,.24,trimBand,stone)
  B(0,.50,3.58,3.50,1.00,.20,trimLight,cornice)
  B(0,.24,0,2.80,.48,.44,tint(stepCol,1.04),stone)
  B(0,.69,0,3.00,.42,.22,stepCol,stone)
  for(let f=1;f<=3;f++)B(0,.03,.46+f*3.80+.88,2.40,.16,2.16,curtainBlue,curtain,.28+f*.12)
  for(let sx of duo)B(sx*1.65,.06,.46,.28,.22,14.84,trimLight,stone)
  const nxCols=[-24.8,-20.2,-15.6,-11.0,-6.4,6.4,11.0,15.6,20.2,24.8]
  for(let f=0;f<4;f++){
   const wy=1.34+f*3.80,wh=f===3?1.64:2.02
   for(let i=0;i<nxCols.length;i++)win(nxCols[i],wy,2.24,wh,lit(i+3,f))
  }
 })
 for(let s of duo){
  at(s*27.97,nz,s*H,()=>{
   for(let ly of [4.18,7.98,11.78,15.30])B(0,.04,ly,11.34,.16,.22,trimBand,cornice)
   for(let f=0;f<4;f++){
    const wy=1.34+f*3.80,wh=f===3?1.62:2.00
    for(let gz of [-2.45,2.45])win(gz,wy,1.56,wh,lit(f,s>0?2:5))
   }
  })
 }

 function buildWing(cx,cz,w,d,isEast){
  const hw=w*.5,hd=d*.5,zSouth=cz+hd,zNorth=cz-hd
  B(cx,cz,0,w,d,.46,plinthCol,stone)
  B(cx,cz-.029,.46,w-.06,d+.003,11.40,brickWall,fired)
  B(cx,cz,11.86,w-.56,d-.56,.18,feltDeck,roofFelt)

  // 三面檐口浅色压边与一二层水平腰线（转角齐平不重叠）
  B(cx,zSouth+.02,11.74,w+.14,.22,.30,parapetWhite,cornice)
  for(let sx of duo)B(cx+sx*(hw+.02),cz-.015,11.74,.22,d-.15,.30,parapetWhite,cornice)
  for(let ly of [4.18,7.98]){
   B(cx,zSouth+.02,ly,w+.10,.16,.20,trimBand,cornice)
   for(let sx of duo)B(cx+sx*(hw+.02),cz,ly,.16,d-.12,.20,trimBand,cornice)
  }
  // 南端两角浅米色竖线脚
  for(let sx of duo)B(cx+sx*(hw-.18),zSouth-.18,.46,.36,.36,11.28,trimLight,stone)

  const pSouthZ=zSouth-.14
  B(cx,pSouthZ,12.04,w,.28,.44,parapetWhite,stone)
  B(cx,pSouthZ,12.82,w+.06,.34,.16,copingWhite,cornice)
  for(let sx of duo)B(cx+sx*(w*.17),pSouthZ,12.48,.38,.26,.34,parapetWhite,stone)

  const wStart=isEast?zNorth+.40:zNorth+2.64
  const eStart=isEast?zNorth+4.54:zNorth+.40
  const sideEnd=zSouth-.29
  for(let [sx,z0] of [[-1,wStart],[1,eStart]]){
   const len=sideEnd-z0,mid=(z0+sideEnd)*.5,px=cx+sx*(hw-.14)
   B(px,mid,12.04,.28,len,.44,parapetWhite,stone)
   B(px,mid,12.82,.34,len,.16,copingWhite,cornice)
   const nPosts=len>9?5:4
   for(let k=0;k<nPosts;k++){
    const pz=z0+.42+(len-.84)*k/(nPosts-1)
    B(px,pz,12.48,.26,.36,.34,parapetWhite,stone)
   }
  }
  // 屋顶中部横向白色分隔短墙
  B(cx,cz+.65,12.04,w-.64,.24,.78,parapetWhite,stone)

  // 屋顶白色屏墙（按实景：东翼北东侧高挑白屏墙，西翼北西侧阶梯白屏墙，转角严密无重叠）
  if(isEast){
   B(cx+hw-.16,zNorth+2.30,12.04,.32,4.45,2.14,screenWhite,stone)
   B(cx+hw-.16,zNorth+2.30,14.18,.40,4.55,.12,copingWhite,cornice)
   B(cx+.88,zNorth+.24,12.04,w-2.40,.32,1.82,screenWhite,stone)
   B(cx+.88,zNorth+.24,13.86,w-2.32,.40,.12,copingWhite,cornice)
  }else{
   B(cx-hw+.16,zNorth+1.40,12.04,.32,2.45,2.08,screenWhite,stone)
   B(cx-hw+.16,zNorth+1.40,14.12,.40,2.55,.12,copingWhite,cornice)
   B(cx-.40,zNorth+.24,12.04,w-1.48,.32,1.88,screenWhite,stone)
   B(cx-.40,zNorth+.24,13.92,w-1.40,.40,.12,copingWhite,cornice)
  }

  const acX=cx+(isEast?-.75:.45)
  B(acX,cz-2.15,12.04,2.20,4.20,.14,curbCol,cornice)
  B(acX,cz+2.95,12.04,2.20,3.80,.14,curbCol,cornice)
  for(let [az,aw,ad,ah] of [[-3.15,1.85,1.25,1.02],[-1.15,1.75,1.20,.96],[2.05,1.80,1.25,1.00],[3.95,1.65,1.15,.92]]){
   B(acX,cz+az,12.18,aw,ad,ah,unitBody,condenser)
  }

  at(cx,zSouth-.03,0,()=>{
   for(let f=0;f<3;f++){
    const wy=1.34+f*3.80
    for(let sx of duo)win(sx*(w*.23),wy,1.46,2.00,lit(f+(isEast?2:0),sx>0?1:4),true)
   }
  })
  for(let s of duo){
   at(cx+s*(hw-.03),cz,s*H,()=>{
    for(let f=0;f<3;f++){
     const wy=1.34+f*3.80
     for(let j=-1;j<=1;j++)win(j*(d*.28),wy,1.62,2.00,lit(j+2,f+(s>0?1:3)))
    }
   })
  }
 }

 buildWing(-19.807,6.274,7.281,13.211,false)
 buildWing(24.06,5.61,7.51,11.92,true)
}

// 本部西侧。相邻宿舍的屋面轮廓并不相同，窗列与层高参照周围生活区。
function westYardHome(number,w,d,f,gallery){
 if(number===12)return westArcadeHome(w,d,f)
 const pair=number===9,short=number===10,over=number===11,orange=number===20,lab=number===21
 const chalk=pair?0xeae5d9:short?0xe6e3d6:orange?0xf3ebdf:lab?0xcac7be:0xddd6c9
 const sill=lab?0xe7e4dc:0xbcb6ad,core=lab?0xb0a99f:over?0xb5b1a9:0xd8d2c6
 const glass=lab?0x354c50:orange?0x485658:0x425256,base=.43,v=3.354,h=f*v+base
 const count=pair?13:lab?11:round(w/3.722),stair=short?2:over?4:floor(count*.5)
 const width=w-.684,step=width/count,shift=gallery?1.182:0
 const hasCore=i=>pair?(i===3||i===9):i===stair
 cover(0,0,w,d)
 B(0,0,0,w,d,base,0x8b8882,stone)
 B(0,shift*.5,base,w,d-shift,h-base,chalk,lab?fired:orange||over?stone:0)
 for(let s of duo){
  const outside=s===-1&&gallery
  at(0,s*(d/2-(outside?shift:0)),s>0?0:PI,()=>{
   lineOf(count,width,(x,dx,i)=>{
    const k=s>0?i:count-i-1,landing=hasCore(k),inset=outside?shift:0
    if(landing)B(x,.096,0,dx-.232,.355,h-.069,core,stone)
    for(let j=0;j<f;j++){
     const y=base+j*v,light=.16+.13*((i*5+number+j)%6)
     if(landing&&!j){
      const wide=lab?2.75:short?2.344:2.146
      B(x,.261,.153,wide+.192,.249,2.86,0x71736d)
      B(x,.406,.174,wide,.101,2.69,glass,curtain,.536)
      B(x,.711,3.327,wide+.83,1.697,.194,sill,6)
      if(s>0||outside||over){
       B(x,1.582,3.371,1.655,.11,.527,0x254842)
       lettering(x,1.655,3.633,lab?'常悦楼':orange?'常怡楼':'本'+number,1.319,.363,ivory)
      }
      B(x,.877,.002,wide+.775,1.62,.174,0xaaa79e,stone)
      for(let t of duo)B(x+t*(wide/2+.104),.399,.207,.122,.171,2.774,0xdfded5)
     }else if(landing){
      if(pair){
       for(let t of duo)B(x+t*.464,.312,y+.385,.615,.132,2.444,glass,27,.28)
      }else B(x,.316,y+.32,lab?2.38:1.39,.13,2.535,glass,sash,.37)
      B(x,.358,y+.261,lab?2.622:1.871,.279,.094,sill,6)
     }else{
      const open=(over&&s===1&&j>0),ww=dx*(lab?.775:over?.707:orange?.59:.64)
      const wy=outside?.657:lab?.776:.913
      const win=lab?curtain:pair||short?55:over?51:sash
      B(x,.059,y+wy,ww,.145,open?2.185:lab?1.946:1.774,glass,win,light)
      if(!outside)B(x,.103,y+wy-.093,ww+.183,.257,.118,pair||short?0x8f8b83:sill,6)
      if(pair&&!outside&&j&&k%4!==1){
       const side=dx*.277
       for(let t of duo){
        B(x+t*side,.423,y+2.907,.057,.784,.055,0x9c9b97)
        overheadBar(x+t*side,.135,y+2.494,x+t*side,.727,y+2.911,.043,0x919394)
       }
       B(x,.761,y+2.918,ww+.472,.055,.055,0x898d8c)
       if((k*7+j*3)%5<2){
        B(x-.221,.758,y+1.981,.612,.082,.955,[0xbeb8aa,0x777b78,0x6f8498][(k+j)%3])
        B(x+.371,.743,y+2.165,.352,.071,.76,0x525a65)
       }
      }
      if(open){
       B(x,.376,y,dx-.057,.873,.159,sill,6)
       B(x,.711,y+.156,dx-.054,.127,.709,0xd6d1c5,stone)
       B(x,.703,y+.863,dx,.192,.085,0x717275)
       B(x+dx*.476,.411,y+.155,.119,.821,2.898,core,stone)
      }else if(!outside&&j>0&&i%3!==2&&!(lab&&j===f-1)){
       const u=x+dx*.283
       B(u,.299,y+.147,.836,.568,.641,0xd7d5cd,condenser)
       if(pair||short){
        B(u,.328,y+.083,.951,.652,.068,0x888785,6)
        B(u-.477,.18,y+.348,.172,.085,.099,0xada99c)
       }
      }
     }
     if(outside&&!landing)B(x,shift-.1,y+.018,dx-.008,.217,.948,0xe3dfd6,stone)
    }
    if(outside)B(x-dx/2,inset-.135,base,.212,.219,h-base,chalk)
    if(!outside&&!landing&&k>0&&(k%4===2||hasCore(k-1))){
     const xx=x-s*dx*.5
     B(xx,.159,.289,.113,.157,h-.422,0xe5e5dc)
     for(let j=1;j<f;j++)B(xx,.149,base+j*v+.042,.146,.204,.074,0x727373)
    }
   })
   for(let j=1;j<=f;j++){
    let y=base+j*v
    B(0,outside?.556:.073,y-.185,w+.113,outside?shift+.251:.183,lab||short?.23:.171,pair||short?0xaea99f:sill,6)
    if(outside&&j!==f)B(0,shift-.106,y+.959,w-.027,.283,.085,0xb4b2ad,6)
   }
  })
  for(let j=0;j<f;j++){
   const outer=s*(w*.5+.048),wy=base+1.287+j*v
   if(lab)for(let a of duo)B(outer,a*2.415,wy,.171,1.478,1.448,glass,sash,.31)
   else if(pair||short){
    const ww=short?1.033:1.397,t=short?.273:-1.911
    B(outer,t,wy-.119,.178,ww,1.613,glass,55,.373)
    B(outer+.069*s,t,wy-.205,.307,ww+.169,.099,0x8e8a83,6)
    if(j)B(outer-.019*s,0,base+j*v-.174,.127,d+.093,.166,0xafa99e)
   }else B(outer,orange?.71:-.439,wy,.178,1.561,1.442,glass,sash,.37)
  }
 }
 if(orange){
  B(0,0,h-.223,w+.437,d+.617,.27,0xe2d9ca,cornice)
  at(0,0,H,()=>gable(d,w,h+.047,2.021,chalk,0xbc5333,0x9d472f,7))
  for(let s of duo){
   B(s*(w*.5+.045),0,h+.37,.133,1.635,.543,0x5e5a51,screenWall)
   B(s*(w*.5+.087),0,h+.89,.187,1.913,.084,0xeee4d2,6)
  }
 }else{
  const deck=pair?0x48494f:short?0x393e47:over?0x45464a:lab?0x65605c:0x45484a
  northFlatTop(w,d,h,deck,pair||short||over?0x737474:0xb3ada4)
  if(pair){
   for(const t of duo){
    const x=t*3*step
    northRoofHatch(x,-1.879,h+.301,4.624,4.169,1.957,0xb6b1a5,0xd2cabc)
    B(x+2.081,3.226,h+.304,1.334,5.516,.192,0xb4b6b5,roof)
    B(x+2.109,5.987,h+.376,1.397,.37,.192,0xc5c7bf,6)
   }
   for(let i of [-2,-1,0,1,2])B(i*4.959,4.715,h+.286,.19,2.905,.227,0x73747a,6)
  }else if(short){
   B(.372,.024,h+.299,.28,d-.607,.294,0x8b8a84,6)
   B(.614,-2.614,h+.592,.468,2.707,.094,0xc1bfb7,6)
   B(-.618,.129,h+.306,.593,d-.827,.045,0x2b333c,roofFelt)
  }else if(over){
   B(0,0,h+.284,w-.643,.202,.165,0x686962,6)
   for(let t of duo)B(t*(w*.5-1.071),0,h+.307,1.352,d-.69,.284,0x767975,6)
  }else if(lab){
   // 树冠之间露出三段屋顶，西段偏浅。
   const a=w*.395,b=w*.334
   B(-w/2+a*.5+.231,0,h+.298,a-.249,d-.525,.15,0x9d8d81,roofFelt)
   B(-w/2+a+b*.5,0,h+.303,b-.164,d-.488,.253,0x444649,roofFelt)
   B(w/2-(w-a-b)*.5-.157,0,h+.294,w-a-b-.442,d-.513,.117,0x555456,roofFelt)
   for(let x of [-w/2+a,-w/2+a+b])B(x,0,h+.309,.287,d-.317,.434,0xaaa69f,6)
   B(-w/2+a+b*.5,2.579,h+.554,b-.556,.192,.117,0x949593,6)
  }else{
   B(0,.06,h+.301,w-.837,.394,.169,0x646568,6)
   for(let t of duo)B(t*(w/2-1.198),0,h+.304,.292,d-.573,.229,0x8e8e88,6)
  }
 }
}

// 航拍 45–46 秒。北半是通长坡瓦，南半为退进去的设备露台。
function riversideInn(){
 // 莘园公寓：世界中心(122,-292)，北4层白楼、南3层白楼与西侧一层门厅及围院
 const wallCol=0xf2f3ee,wallShade=0xe4e6e0,plinthCol=0xc4c7c2,lineCol=0xd6d9d3
 const capCol=0xf8f9f5,deckCol=0x9ba1a7,tileA=0x444c55,tileB=0x4f5862
 const ridgeCol=0x606973,vergeCol=0x394149,winFrame=0x282e34,winDark=0x263b4c,winAlt=0x2e4557
 const doorGlass=0x294454,canopyBlack=0x252a2f,canopyTop=0x3a4149,canopySoffit=0xeaece7
 const redBox=0xb0403d,pipeCol=0xdde0db,acCol=0xeeece4,equipCol=0xcfd4d7,louverCol=0x464e56

 // 地面主体树障覆盖（道路西侧入口及东侧院落草木区留空）
 cover(0,-13.87,18.2,12.15)
 cover(0,13.87,18.2,10.86)
 cover(-6.3,2.82,3.4,11.24)
 cover(-7.35,-5.3,0.7,5.0,0,.5)

 // 局部辅助：确定性窗户夜灯亮度
 function winLit(seed,i,j){
  return .14+(((seed*7+i*13+j*17)%11)/11)*.72
 }

 // 局部辅助：南北面深色窗（无繁琐装饰）
 function flatWindow(x,z,y,w,h,dir,v){
  B(x,z+dir*.02,y,w+.14,.08,h+.12,winFrame)
  B(x,z+dir*.05,y+.06,w,.06,h,v>.52?winAlt:winDark,sash,v)
 }

 // 局部辅助：东西山墙窄窗
 function slitWindow(x,z,y,d,h,dir,v){
  B(x+dir*.02,z,y,.08,d+.12,h+.12,winFrame)
  B(x+dir*.05,z,y+.06,.06,d,h,winDark,sash,v)
 }

 // 局部辅助：山墙圆孔（像素十字叠块）
 function roundVent(x,z,y,r,dir){
  B(x+dir*.02,z,y-r*.48,.06,r*1.92,r*.96,0x252c33)
  B(x+dir*.02,z,y-r*.96,.06,r*.96,r*1.92,0x252c33)
  B(x+dir*.03,z,y-r*.72,.06,r*1.44,r*1.44,0x20272e)
 }

 // 局部辅助：单栋白楼主楼（北半坡瓦顶、南半平顶露台与机房机组）
 function whiteBlock(opt){
  const {cz,d,floors,fh,yPeak,pitchD,seed,ventOff,machX,machW,machD,machH,skipNW1,westBand}=opt
  const w=18.2,hw=w*.5,hd=d*.5,plinth=.34,yDeck=plinth+floors*fh
  const parH=.88,parCap=.12,zRidge=-hd+pitchD*.5,nSteps=6
  const bays=seed===1?[-7.59,-5.36,-3.06,-.68,1.72,4.33,7.02]:[-7.26,-4.22,-1.16,1.88,4.97,7.49]

  at(0,cz,0,()=>{
   // 勒脚与白色主体墙
   B(0,0,0,w+.08,d+.08,plinth,plinthCol,stone)
   B(0,0,plinth,w,d,yDeck-plinth,wallCol,stone)

   // 白色墙面细腰线与檐口线脚
   B(0,0,plinth-.02,w+.12,d+.12,.06,lineCol,cornice)
   for(let j=1;j<floors;j++){
    B(0,0,plinth+j*fh-.05,w+.10,d+.10,.07,lineCol,cornice)
   }
   B(0,0,yDeck-.12,w+.18,d+.18,.12,wallShade,cornice)

   // 北半深色坡瓦顶与东西白山墙三角体
   const rise=yPeak-.22-yDeck,dz=rise/nSteps,stripD=pitchD>6.3?.80:.70
   for(let i=0;i<nSteps;i++){
    let a=pitchD*(1-i/nSteps),ty=yDeck+i*dz
    B(0,zRidge,ty,w,a,dz+.01,wallCol,stone)
    for(let s of duo){
     let zStrip=zRidge+s*(a*.5-.14)
     B(0,zStrip,ty-.03,w+.72,stripD,dz+.16,i%2?tileB:tileA,pantile,0)
    }
   }
   // 屋脊压顶（严格落在 yPeak）与南北坡檐口暗色封檐
   B(0,zRidge,yPeak-.22,w+.80,1.02,.22,ridgeCol,roof)
   for(let s of duo){
    B(0,zRidge+s*(pitchD*.5+.24),yDeck-.08,w+.72,.14,.10,vergeCol,cornice)
   }

   // 南半平顶屋顶露台与白色矮墙女儿墙
   const zDeckStart=zRidge+pitchD*.5+.02,zDeckEnd=hd-.35
   const deckD=zDeckEnd-zDeckStart,zDeckMid=(zDeckStart+zDeckEnd)*.5
   B(0,zDeckMid,yDeck,w-.44,deckD,.16,deckCol,roof)
   // 南侧女儿墙及压顶
   B(0,hd-.17,yDeck,w+.04,.34,parH,wallCol,stone)
   B(0,hd-.17,yDeck+parH,w+.16,.44,parCap,capCol,roof)
   // 东西两侧露台女儿墙及压顶（衔接坡瓦南檐，转角无重叠）
   const zParStart=zRidge+pitchD*.5+.26,zParEnd=hd-.34,zCopEnd=hd-.39
   const sideParD=zParEnd-zParStart,zParMid=(zParStart+zParEnd)*.5
   const sideCopD=zCopEnd-zParStart,zCopMid=(zParStart+zCopEnd)*.5
   for(let s of duo){
    B(s*(hw-.17),zParMid,yDeck,.34,sideParD,parH,wallCol,stone)
    B(s*(hw-.17),zCopMid,yDeck+parH,.44,sideCopD,parCap,capCol,roof)
   }

   // 露台机房（靠坡顶南侧）
   const mz=zDeckStart+machD*.5+.32
   B(machX,mz,yDeck+.16,machW,machD,machH,wallCol,stone)
   B(machX,mz,yDeck+.16+machH,machW+.24,machD+.24,.14,capCol,roof)
   B(machX+machW*.18,mz+machD*.5+.02,yDeck+.34,machW*.42,.08,machH*.66,louverCol,screenWall)
   B(machX-machW*.30,mz+machD*.5+.02,yDeck+.34,.86,.08,1.52,0x37414a,sash,.22)

   // 露台空调/热水机组
   const eqZ=zDeckMid+.73
   for(let [ex,ew,ed,eh] of seed===1?[[.33,.94,1.36,1],[1.36,.94,1.36,1],[2.39,.94,1.36,1],[3.42,.94,1.36,1],[4.45,.94,1.36,1]]:[[-6.74,1.16,1.66,1.21],[-5.4,1.17,1.65,1.24],[4.18,1.12,1.3,.85],[5.46,1.12,1.3,.85]]){
    B(ex,eqZ,yDeck+.16,ew+.14,ed+.14,.12,0x858b92,cornice)
    B(ex,eqZ,yDeck+.28,ew,ed,eh,equipCol,condenser)
    B(ex,eqZ,yDeck+.28+eh,ew+.08,ed+.08,.08,0x58616a,roof)
   }

   // 北楼的西端是错层竖窗。邻近六开间的窗宽与排布按 46 秒的南立面校准。
   if(seed===1){
    B(-7.59,hd-.743,.336,2.759,1.953,yDeck+.621,wallCol,stone)
    B(-7.59,hd-.743,yDeck+.956,2.86,2.09,.141,capCol,roof)
   }
   for(let i=0;i<bays.length;i++){
    const bx=bays[i],stack=seed===1&&i===0,w=seed===1?1.298:i===1||i===4?1.265:1.703
    for(let j=0;j<floors;j++){
     const wy=plinth+j*fh+(stack?2.054:.849),faceZ=hd+(stack?.2335:0)
     if(seed===1&&j===0&&i===3){
      B(bx,hd+.02,plinth,2.08,.10,2.46,winFrame)
      B(bx,hd+.05,plinth+.06,1.88,.08,2.34,doorGlass,curtain,.68)
      B(bx,hd+.42,plinth+2.50,2.56,.86,.18,wallShade,cornice)
     }else{
      const high=seed===2&&(i===2||i===3)&&j===2
      flatWindow(bx,faceZ,wy+(high?.73:0),w,high?.73:1.41,1,winLit(seed,i,j))
      B(bx,faceZ+.084,wy+(high?.69:-.045),w+.202,.129,.077,0xd7d9db,cornice)
     }
     if(j===0||i===0||i===4&&j===1)continue
     let ax=bx+(i===6?.26:i%2?-1.064:.421),ay=wy-(i%2?.063:.794)
     B(ax,hd+.205,ay,.716,.373,.487,acCol,condenser)
     B(ax,hd+.206,ay-.070,.756,.397,.068,0x908e8b)
    }
   }
   for(let xx of [-1.862,8.64]){
    B(xx,hd+.098,.457,.118,.149,yDeck-.51,pipeCol,cornice)
    B(xx,hd+.11,yDeck-.253,.225,.205,.182,pipeCol,cornice)
   }
   // 西南角有一截低于主楼的白墙，宽窗下沿能看到冷凝水管及机位。
   const swZ=hd-(seed===1?1.487:1.648),sideF=seed===1?3:floors,cap=sideF*fh+.64
   if(seed===1){
    B(-hw-.319,swZ,0,.639,3.132,cap,lineCol,stone)
    B(-hw-.317,swZ,cap,.816,3.31,.156,capCol,cornice)
   }
   const wx=-hw-(seed===1?.648:0)
   for(let j=0;j<sideF;j++){
    let yy=1.151+fh*j
    slitWindow(wx,swZ-.017,yy,1.806,1.56,-1,winLit(seed+4,2,j))
    B(wx-.08,swZ-.031,yy,.083,.067,1.61,0xc9cfcb,cornice)
    B(wx-.08,swZ,yy-.086,.154,2.025,.09,capCol,cornice)
    if(seed===1){
     B(wx-.208,swZ-1.323,yy-.056,.416,.721,.55,acCol,condenser)
     B(wx-.217,swZ-1.325,yy-.122,.456,.741,.069,0x847d72)
    }
   }
   B(wx-.085,swZ+1.312,.286,.124,.113,cap-.305,0xe3e6de)
   B(wx-.081,swZ+1.231,cap-.38,.135,.26,.146,0xdddfde)

   // 北立面：整齐窄宽深窗、南楼院门与雨水管
   for(let j=0;j<floors;j++){
    let wy=plinth+j*fh+.90
    for(let i=0;i<bays.length;i++){
     if(skipNW1&&j===0&&i<2)continue
     let bx=bays[i]
     if(seed===2&&j===0&&i===2){
      // 南楼北面底层院门
      B(bx,-hd-.02,plinth,2.02,.10,2.44,winFrame)
      B(bx,-hd-.05,plinth+.06,1.82,.08,2.32,doorGlass,curtain,.64)
      B(bx,-hd-.40,plinth+2.48,2.50,.82,.18,wallShade,cornice)
     }else{
      flatWindow(bx,-hd,wy,seed===1?1.231:1.57,1.48,-1,winLit(seed+5,i,j))
     }
    }
   }
   for(let s of duo){
    B(s*8.68,-hd-.09,0,.13,.14,yDeck-.10,pipeCol,cornice)
   }

   // 东西山墙：北半窄窗竖列、山墙偏脊圆孔与南半留白
   const slitZ=zRidge+.20
   for(let j=0;j<floors;j++){
    let wy=plinth+j*fh+.88
    slitWindow(-hw,slitZ,wy,.74,1.48,-1,winLit(seed+9,0,j))
    slitWindow(hw,slitZ,wy,.66,1.64,1,winLit(seed+11,1,j))
   }
   // 东西山墙偏脊圆孔（位置避开斜瓦檐）
   roundVent(-hw,zRidge+ventOff,yDeck+rise*.46,.36,-1)
   roundVent(hw,zRidge+ventOff,yDeck+rise*.46,.32,1)
   // 南楼西山墙上缘浅灰装饰带（对应实拍，无文字）
   if(westBand){
    B(-hw-.02,zParMid,yDeck-.82,.06,sideParD+.22,.70,0xd0d4d7,cornice)
   }
  })
 }

 // 1. 北楼：中心(0,-13.87)，4层，宽18.2深12.15，最高14.78
 whiteBlock({
  cz:-13.87,d:12.15,floors:4,fh:2.94,yPeak:14.78,pitchD:6.70,
  seed:1,ventOff:.44,machX:-3.653,machW:3.15,machD:2.8,machH:2.04,
  skipNW1:false,westBand:false
 })

 // 2. 南楼：中心(0,13.87)，3层，宽18.2深10.86，最高12.48
 whiteBlock({
  cz:13.87,d:10.86,floors:3,fh:3.18,yPeak:12.48,pitchD:6.00,
  seed:2,ventOff:.38,machX:1.23,machW:3.64,machD:2.5,machH:1.88,
  skipNW1:true,westBand:true
 })

 // 3. 西侧一层门厅（x=-8入口、薄黑宽挑檐、玻璃门红灯箱、上方白墙留白）
 // 入口低踏步（保持可步行至玻璃门，与门厅勒脚齐平对接）
 B(-8.72,.20,0,1.40,5.20,.10,0xd4d0c6,stone)
 // 门厅勒脚与一层实体墙（留出 x=-8.0..-7.45 的内凹门洞阴影，无共面重叠）
 B(-6.30,.80,0,3.44,7.20,.10,plinthCol,stone)
 B(-6.30,-2.45,.10,3.40,.70,2.94,wallCol,stone)
 B(-6.30,3.45,.10,3.40,1.90,2.94,wallCol,stone)
 B(-6.012,.20,.10,2.822,4.60,2.94,wallCol,stone)
 // 门厅挑檐上方洁白招牌墙面（留白，不加文字与医疗标志）
 B(-6.30,.80,3.04,3.40,7.20,1.44,wallCol,stone)
 // 门厅平顶、女儿墙与压顶
 B(-6.30,.80,4.48,2.80,6.60,.12,deckCol,roof)
 for(let sx of [-7.85,-4.75]){
  B(sx,.80,4.48,.30,7.20,.40,wallCol,stone)
  B(sx,.80,4.88,.38,7.28,.12,capCol,roof)
 }
 for(let sz of [-2.65,4.25]){
  B(-6.30,sz,4.48,2.80,.30,.40,wallCol,stone)
  B(-6.30,sz,4.88,2.72,.38,.12,capCol,roof)
 }

 // 内凹玻璃门厅立面（位于 x=-7.66，面向西侧石路）
 B(-7.52,.20,.10,.16,4.52,2.88,0x1d262e)
 B(-7.66,.20,.10,.14,4.46,2.86,doorGlass,curtain,.82)
 B(-7.74,.20,2.32,.12,4.54,.10,winFrame)
 B(-7.74,.20,2.90,.12,4.54,.10,winFrame)
 for(let mz of [-2.06,-.94,.20,1.34,2.46]){
  B(-7.74,mz,.10,.12,.10,2.86,winFrame)
 }
 // 双开玻璃门银色竖向拉手
 for(let hz of [.04,.36])B(-7.82,hz,1.02,.06,.06,.62,0xdad6cc,cornice)

 // 门上方红色灯箱（无文字，嵌于黑挑檐下）
 B(-7.94,.20,2.44,.24,4.60,.54,0x21262b,cornice)
 for(let i=-7;i<=7;i++)B(-8.076,.20+.251*i,2.59,.047,.167,.195,redBox,bulb,.23)

 // 门厅西侧薄黑宽挑檐（西缘至 x=-10.30，留足路侧行走与净高空间）
 B(-9.07,.80,3.06,2.14,7.18,.08,canopySoffit,cornice)
 for(let lz of [-1.60,.20,2.00])B(-9.08,lz,3.02,.28,.28,.04,0xfff0cc,bulb,.86)
 B(-10.22,.80,3.04,.16,7.50,.22,canopyBlack,cornice)
 for(let sz of [-2.87,4.47])B(-9.045,sz,3.04,2.19,.16,.22,canopyBlack,cornice)
 B(-9.58,.80,3.26,1.36,7.42,.09,canopyTop,roof)
 B(-8.44,.80,3.35,.92,7.42,.10,canopyTop,roof)

 // 门厅东侧面向院落的窗与腰线
 slitWindow(-4.60,-1.05,1.12,1.60,1.50,1,.44)
 slitWindow(-4.60,2.10,1.12,1.80,1.50,1,.58)
 B(-4.56,.80,3.04,.08,7.16,.08,lineCol,cornice)

 // 4. 南侧连接廊（衔接门厅与南楼北墙 z=8.44，不填占东侧院子）
 B(-6.35,6.42,0,3.06,4.04,.24,plinthCol,stone)
 B(-6.35,6.42,.24,3.00,4.04,4.02,wallCol,stone)
 B(-6.35,6.42,4.26,2.48,3.80,.12,deckCol,roof)
 B(-7.76,6.42,4.26,.28,4.04,.22,capCol,roof)
 B(-4.94,6.42,4.26,.28,4.04,.22,capCol,roof)
 slitWindow(-7.85,6.42,1.12,1.84,1.50,-1,.48)
 slitWindow(-4.85,6.42,1.12,1.84,1.50,1,.36)

 // 5. 北侧低矮围院墙（衔接门厅北端与北楼南墙 z=-7.80，保留北楼西南角完整视野）
 B(-7.35,-5.30,0,.46,5.00,.30,plinthCol,stone)
 B(-7.35,-7.115,.30,.38,1.37,1.92,wallCol,stone)
 B(-7.35,-3.485,.30,.38,1.37,1.92,wallCol,stone)
 B(-7.35,-5.30,2.22,.48,5.00,.14,vergeCol,roof)
 for(let pz of [-6.25,-4.35])B(-7.35,pz,0,.52,.36,2.42,wallCol,stone)
 B(-7.35,-5.30,.12,.14,1.62,2.04,0x343d45,screenWall)
 // 贴水的东院以矮墙收边，院子南北用连廊相通。
 B(7.961,.322,0,.288,16.227,.85,0xabaeac,stone)
 B(7.961,.322,.844,.35,16.232,.159,0xf4f5f2,cornice)
 cover(7.961,.322,.288,16.227,0,.083)
}

// 教工餐厅。南北两翼以花窗廊相连，临水侧是翘起的灰瓦亭。
function facultyCourtyard(){
 const plinthCol=0x888c90,wallWhite=0xf0ece1,wallShade=0xe2dcd0,eaveWhite=0xf6f3ea
 const brickRed=0xa85543,brickDeep=0x8d4537,woodDark=0x59392b,woodMid=0x734d39
 const tileDark=0x434a52,tileMid=0x505862,ridgeGrey=0x7b828a,winGlass=0x344d5c
 const doorGlass=0x2a4250,paveLight=0xcbc7bd,paveWalk=0xd9d5cb,curbCol=0x9ba0a3,shrubCol=0x6b8f53

 cover(0,-17.0,17.8,7.6)
 cover(0,17.0,17.8,7.6)
 cover(5.5,0,6.6,27.2)
 cover(-7.0,0,3.6,27.2)
 cover(-0.8,0,9.2,26.6,0,0)

 function litVal(seed){
  return .22+((seed*5+2)%7)*.10
 }

 function roofEW(cx,cz,y0,w,d,rh,steps,tileC,gableTrim=true){
  const dh=rh/steps
  B(cx,cz,y0-.12,w+.60,d+.68,.14,woodDark)
  for(let i=0;i<steps;i++){
   const t=i/steps
   const cd=(d+.78)*(1-t*.84)
   B(cx,cz,y0+i*dh,w+.54,cd,dh+.02,tint(tileC,1+t*.11+(i%2)*.018),pantile,0)
  }
  B(cx,cz,y0+rh,w+.66,.44,.22,ridgeGrey,roof)
  if(gableTrim){
   for(let s of duo){
    for(let i=0;i<steps;i++){
     const t=i/steps,cd=(d+.48)*(1-t*.84)
     B(cx+s*(w*.5+.02),cz,y0+i*dh,.28,cd,dh+.14,eaveWhite,cornice)
    }
    B(cx+s*(w*.5+.04),cz,y0+rh,.34,.52,.28,eaveWhite,roof)
   }
  }
 }

 function roofNS(cx,cz,y0,w,d,rh,steps,tileC,ridgeEnds=false,outerEndDir=0){
  const dh=rh/steps
  B(cx,cz,y0-.10,w+.68,d+.32,.12,woodDark)
  for(let i=0;i<steps;i++){
   const t=i/steps
   const cw=(w+.76)*(1-t*.84)
   B(cx,cz,y0+i*dh,cw,d+.30,dh+.02,tint(tileC,1+t*.11+(i%2)*.018),pantile,1)
   if(outerEndDir){
    B(cx,cz+outerEndDir*(d*.5+.04),y0+i*dh,cw+.08,.26,dh+.12,eaveWhite,cornice)
   }
  }
  B(cx,cz,y0+rh,.42,d+.40,.22,ridgeGrey,roof)
  if(ridgeEnds){
   for(let s of duo)B(cx,cz+s*(d*.5+.14),y0+rh+.08,.44,.42,.26,eaveWhite,roof)
  }
 }

 {
  const cx=-3.4,cz=-17.0,w=10.4,d=6.8
  B(cx,cz,0,w+.24,d+.24,.46,plinthCol,stone)
  B(cx,cz,.46,w,d,2.92,brickRed,fired)
  B(cx,cz,3.38,w+.24,d+.24,.18,eaveWhite,cornice)
  B(cx,cz,3.56,w,d,2.14,wallWhite,stone)
  for(let sx of duo)for(let sz of duo)B(cx+sx*(w*.5-.20),cz+sz*(d*.5-.20),.46,.46,.46,5.24,brickDeep,fired)

  at(-8.6,cz,-H,()=>{
   for(let i of duo){
    B(i*1.65,.07,1.10,1.45,.20,1.65,winGlass,sash,litVal(i+3))
    B(i*1.65,.07,3.92,1.38,.20,1.26,winGlass,sash,litVal(i+6))
   }
  })

  for(let side of duo){
   at(cx,cz+side*3.4,side>0?0:PI,()=>{
    for(let i=-1;i<=1;i++){
     B(i*3.00,.07,1.05,1.88,.20,1.76,winGlass,sash,litVal(i*2+side+5))
     B(i*3.00,.07,3.92,1.80,.20,1.28,winGlass,sash,litVal(i*3+side+8))
    }
   })
  }
  roofEW(cx,cz,5.70,w,d,1.88,6,tileDark,true)

  B(-1.2,-12.7,0,8.6,1.8,.28,plinthCol,stone)
  for(let px of [-4.8,-2.4,0,2.4])B(px,-12.05,.28,.24,.24,2.80,woodDark)
  B(-1.2,-12.05,3.02,8.6,.26,.20,woodDark)
  B(-1.2,-12.60,3.20,8.8,1.95,.22,tileMid,pantile,0)
  B(-1.2,-13.05,3.42,8.8,1.15,.22,tileDark,pantile,0)

  B(2.45,-17.0,0,1.40,5.60,.46,plinthCol,stone)
  B(2.45,-17.0,.46,1.30,5.40,2.94,wallWhite,stone)
  roofEW(2.45,-17.0,3.40,1.40,5.40,1.12,4,tileMid,false)
 }

 {
  const cx=-3.4,cz=17.0,w=10.4,d=6.8
  B(cx,cz,0,w+.24,d+.24,.46,plinthCol,stone)
  B(cx,cz,.46,w,d,1.12,brickRed,fired)
  B(cx,cz,1.58,w,d,1.84,wallWhite,stone)
  B(cx,cz,3.42,w+.24,d+.24,.18,brickDeep,fired)
  B(cx,cz,3.60,w,d,2.16,wallWhite,stone)
  for(let sx of duo)for(let sz of duo)B(cx+sx*(w*.5-.20),cz+sz*(d*.5-.20),.46,.46,.46,5.30,brickRed,fired)

  at(-8.6,cz,-H,()=>{
   for(let i of duo){
    B(i*1.65,.07,1.12,1.45,.20,1.65,winGlass,sash,litVal(i+4))
    B(i*1.65,.07,3.98,1.38,.20,1.26,winGlass,sash,litVal(i+7))
   }
  })

  for(let side of duo){
   at(cx,cz+side*3.4,side>0?0:PI,()=>{
    for(let i=-1;i<=1;i++){
     B(i*3.00,.07,1.08,1.88,.20,1.76,winGlass,sash,litVal(i*2+side+9))
     B(i*3.00,.07,3.98,1.80,.20,1.28,winGlass,sash,litVal(i*3+side+4))
    }
   })
  }
  roofEW(cx,cz,5.76,w,d,1.90,6,tileDark,true)

  B(-1.2,12.7,0,8.6,1.8,.28,plinthCol,stone)
  for(let px of [-4.8,-2.4,0,2.4])B(px,12.05,.28,.24,.24,2.80,woodDark)
  B(-1.2,12.05,3.02,8.6,.26,.20,woodDark)
  B(-1.2,12.60,3.20,8.8,1.95,.22,tileMid,pantile,0)
  B(-1.2,13.05,3.42,8.8,1.15,.22,tileDark,pantile,0)

  B(2.45,17.0,0,1.40,5.60,.46,plinthCol,stone)
  B(2.45,17.0,.46,1.30,5.40,2.94,wallWhite,stone)
  roofEW(2.45,17.0,3.40,1.40,5.40,1.12,4,tileMid,false)
 }

 for(let s of duo){
  const cz=s*12.15,len=16.10,cx=5.55,w=5.10

  B(cx+.22,cz,0,w+.72,len+.08,.48,plinthCol,stone)
  B(cx,cz,.48,w,len,.94,brickRed,fired)
  B(cx,cz,1.42,w,len,2.14,wallWhite,stone)

  at(cx+w*.5,cz,H,()=>{
   for(let i=-2;i<=2;i++){
    B(i*2.95,.07,1.12,2.18,.20,1.94,winGlass,sash,litVal(i*3+s*2+6))
   }
   B(0,.34,1.22,len-.40,.10,.10,woodMid)
   for(let i=-2;i<=2;i++)B(i*3.45,.34,.48,.12,.12,.78,woodDark)
  })

  at(cx-w*.5,cz,-H,()=>{
   const winPos=s<0?[1.5,4.0,6.3]:[-6.3,-4.0,-1.5]
   const pierPos=s<0?[0.3,2.75,5.15]:[-5.15,-2.75,-0.3]
   for(let wi=0;wi<winPos.length;wi++){
    B(winPos[wi],.07,1.12,1.85,.20,1.92,winGlass,sash,litVal(wi*3+s*4+5))
   }
   for(let px of pierPos)B(px,.06,.48,.34,.20,3.08,brickDeep,fired)
  })

  roofNS(cx,cz,3.56,w,len,1.62,5,tileDark,true,s)
 }

 {
  const cx=5.15,cz=0,w=5.70,d=9.10

  B(cx+.15,cz,0,w+.66,d+.56,.56,plinthCol,stone)
  B(cx-w*.5-.40,cz,0,.60,4.20,.28,plinthCol,stone)

  B(cx,cz,.56,w-.92,d-1.06,3.26,wallShade,stone)
  B(cx+w*.5-.44,cz,.82,.22,d-1.90,2.62,doorGlass,curtain,.76)
  B(cx-w*.5+.44,cz,.82,.22,d-1.90,2.62,doorGlass,curtain,.72)
  for(let sz of duo)B(cx,cz+sz*(d*.5-.50),.88,w-2.00,.22,2.45,winGlass,sash,.58)
  for(let sx of duo){
   for(let pz of [-4.20,-1.50,1.50,4.20]){
    B(cx+sx*(w*.5-.16),cz+pz,.56,.28,.28,3.26,woodDark)
   }
  }

  B(cx+w*.5-.14,cz,1.38,.12,d-.40,.12,woodMid)
  B(cx+w*.5-.14,cz,.92,.10,d-.40,.10,woodMid)
  B(cx,cz,3.58,w+.04,d+.04,.26,woodDark)

  B(cx,cz,3.82,w+1.12,d+1.22,.28,tileDark,pantile,1)
  B(cx,cz,4.10,w+.26,d+.40,.26,tileMid,pantile,1)
  B(cx,cz,4.36,w-.48,d-.34,.20,tileDark,pantile,1)
  for(let sx of duo)for(let sz of duo){
   B(cx+sx*(w*.5+.54),cz+sz*(d*.5+.58),3.96,.54,.60,.24,tileDark,pantile,1)
   B(cx+sx*(w*.5+.72),cz+sz*(d*.5+.74),4.14,.40,.42,.20,ridgeGrey,roof)
  }

  B(cx,cz,4.56,w-1.26,d-1.90,1.48,wallWhite,stone)
  for(let sx of duo)B(cx+sx*((w-1.26)*.5+.02),cz,4.82,.16,d-2.70,.96,winGlass,sash,.64)
  for(let sz of duo)B(cx,cz+sz*((d-1.90)*.5+.02),4.82,w-2.00,.16,.96,winGlass,sash,.52)
  B(cx,cz,5.84,w-.82,d-1.46,.22,woodDark)

  B(cx,cz,6.06,w+.98,d+1.04,.24,tileDark,pantile,1)
  const layers=6,yTop=6.30,rh=2.40,dh=rh/layers
  for(let i=0;i<layers;i++){
   const t=i/layers
   const curve=t*t*.32+t*.68
   const cw=(w+.54)*(1-curve*.82)
   const cd=(d+.60)*(1-t*.44)
   B(cx,cz,yTop+i*dh,cw,cd,dh+.02,tint(tileDark,1+t*.14+(i%2)*.018),pantile,1)
  }

  for(let sz of duo)B(cx,cz+sz*2.70,7.55,1.58,.22,1.08,eaveWhite,cornice)

  for(let sx of duo)for(let sz of duo){
   B(cx+sx*(w*.5+.46),cz+sz*(d*.5+.48),6.22,.52,.58,.24,tileDark,pantile,1)
   B(cx+sx*(w*.5+.64),cz+sz*(d*.5+.66),6.44,.40,.44,.22,tileMid,pantile,1)
   B(cx+sx*(w*.5+.72),cz+sz*(d*.5+.74),6.64,.26,.28,.18,ridgeGrey,roof)
  }

  B(cx,cz,8.70,.44,5.66,.28,ridgeGrey,roof)
  for(let sz of duo)B(cx,cz+sz*2.86,8.86,.46,.42,.48,eaveWhite,roof)
 }

 {

  B(-7.0,0,0,3.50,8.10,.14,paveLight,stone)
  B(-8.86,0,0,.28,5.40,.08,paveWalk,stone)

  for(let s of duo){
   B(-7.05,s*3.20,.14,2.80,1.66,1.22,brickRed,fired)
   B(-7.05,s*3.20,1.36,2.80,1.66,2.14,wallWhite,stone)
   B(-7.05,s*3.20,3.50,2.96,1.82,.16,eaveWhite,cornice)
  }

  B(-6.35,0,.14,.24,4.68,2.96,doorGlass,curtain,.80)
  for(let pz of [-2.32,-.78,.78,2.32])B(-6.35,pz,.14,.28,.12,2.96,woodDark)
  B(-6.35,0,2.96,.30,4.80,.18,woodDark)
  B(-8.36,0,3.04,.22,3.80,.58,woodDark)
  B(-8.46,0,3.14,.06,3.42,.38,0xd6be8a)
  for(let s of duo)B(-8.48,s*2.18,2.54,.24,.24,.36,0xffefc4,bulb,.88)

  roofNS(-7.05,0,3.66,3.56,8.20,1.76,5,tileDark,true,0)
  for(let sx of duo)for(let sz of duo){
   B(-7.05+sx*2.04,sz*4.26,3.82,.42,.42,.20,ridgeGrey,roof)
  }

  for(let s of duo){
   const cz=s*8.85,len=9.40
   B(-7.05,cz,0,2.84,len,.42,plinthCol,stone)
   B(-7.85,cz,.42,1.10,len,.96,brickRed,fired)
   B(-7.85,cz,1.38,1.10,len,1.78,wallWhite,stone)

   at(-8.40,cz,-H,()=>{
    for(let i=-1;i<=1;i++){
     B(i*2.80,.06,1.52,1.62,.16,1.22,winGlass,screenWall,.35)
    }
    for(let px of [-4.20,-1.40,1.40,4.20])B(px,.06,.42,.34,.18,2.74,brickDeep,fired)
   })

   for(let i=-1;i<=1;i++)B(-5.78,cz+i*2.95,.42,.24,.24,2.74,woodDark)
   B(-5.78,cz,2.98,.24,len,.20,woodDark)
   B(-6.60,cz,.42,1.35,len,.12,paveLight,stone)

   roofNS(-7.05,cz,3.16,2.76,len-.40,1.14,4,tileMid,false,0)
  }
 }

 B(-1.35,0,0,8.30,23.50,.08,paveLight,stone)
 B(-1.35,0,.08,8.30,3.20,.06,paveWalk,stone)
 for(let s of duo){
  const gz=s*6.80
  B(-1.35,gz,.08,3.60,4.80,.26,curbCol,stone)
  B(-1.35,gz,.18,3.04,4.24,.20,shrubCol)
  B(-1.85,gz-s*.75,.36,.68,.64,.44,0x7d8285,stone)
  B(-.70,gz+s*.90,.36,.56,.52,.34,0x8a8f92,stone)

  B(1.45,s*2.35,.14,.28,.28,1.08,plinthCol,stone)
  B(1.45,s*2.35,1.22,.34,.34,.32,0xffeec2,bulb,.80)
 }
}

// 东区游泳馆。一层更衣室支着露天泳池，圆弧顶棚悬在白色网架上。
function eastSwim(){

 const base=0xebe8de,tile=0xf9f6ed,edge=0xcfcfc6,glass=0x54707c,steel=0xe6e8df
 const y=4.406,deck=y+.594
 cover(0,-3.002,23.664,43.389)
 cover(-3.204,21.682,17.253,6.028)
 cover(10.523,21.699,5.553,5.614)
 B(0,-3,0,23.66,43.38,y,base,stone)
 B(0,-3,0,23.778,43.452,.283,0xb4b3ac,cornice)
 B(-3.201,21.682,0,17.258,6.019,y,0xf2ebdf)
 B(-3.201,21.695,0,17.367,6.041,.287,0xc8bdaa,cornice)
 for(let s of duo){
  at(11.805*s,0,s*H,()=>{
   for(let j=-6;j<=6;j++){
    if(s>0&&(j===-6||j===0||j===1||j===4))continue
    const x=s>0&&j===-5?-17.268:j*3.602
    B(x,.02,.843,2.623,.161,2.457,edge)
    B(x,.127,.963,2.419,.139,2.229,glass,27,.447+.393*cos(j))
    B(x+1.327,.263,.263,.282,.56,3.912,tile,cornice)
    if(j%3===1)B(x+1.11,.586,.62,.75,.538,.665,0xe1dfd3,condenser)
   }
   for(let j=s>0?-3:-5;j<=5;j++)B(j*4.48,1.559,3.861,.341,3.613,.643,base,cornice)
   B(s>0?3.183:0,1.214,4.051,s>0?44.561:50.911,3.873,.465,base,cornice)
   if(s>0){
    // 东长边的白色弧墙和北边出挑的浅灰小雨棚。
    disc(1.812,-.634,.018,3.518,4.288,base,cornice,21)
    for(let h of [.181,3.882])ring(1.812,-.634,h,3.521,.108,.114,edge,cornice,17,-1.452,1.452)
    B(14.387,.139,.081,3.477,.257,3.248,0x465657,curtain,.132)
    for(let k of [-1,0,1])B(14.387+k*1.693,.267,.121,.067,.075,3.141,edge)
    disc(14.387,.084,3.525,3.862,.218,0xc9cac5,cornice,29)
    ring(14.387,.084,3.378,3.834,.132,.288,0xe3dfd6,cornice,19,-1.535,1.535)
    for(let k of duo)B(14.387+k*2.284,2.279,.082,.146,.147,3.486,0xb4b9b7)
   }
  })
 }
 at(0,-24.66,PI,()=>{
  for(let j=-3;j<=3;j++){
   let x=2.97*j
   if(j===2)continue
   if(!j){
    B(0,.116,.228,3.757,.223,3.87,glass,curtain,.83)
    for(let k of [-1,0,1])B(k*1.861,.238,.334,.071,.127,3.16,0xb5c1be)
    B(0,.334,3.61,4.226,1.84,.14,0x8bafb1,6)
    for(let k=0;k<3;k++)B(0,.98-.27*k,.104*k,4.64,1.596-.402*k,.108,0xc8c6be)
   }else{
    B(x,.082,1.031,2.32,.177,2.391,glass,27,.22)
    B(x,.22,1.003,2.531,.28,.116,tile,6)
   }
  }
  B(0,1.473,3.979,29.42,.36,.978,tile,6)
  for(let j of [-3,-2,-1,1,2,3])B(4.57*j,.48,3.469,.34,2.27,.793,base)
  const tx=4.827
  disc(tx,.355,.018,2.973,11.964,base,stone,25)
  ring(tx,.355,.035,2.964,.119,11.913,tile,6,22)
  for(let f of [.53,4.752,8.973,11.882])ring(tx,.355,f,3.008,.158,.139,edge,6,22)
  disc(tx,.355,11.998,3.157,.324,tile,6,25)
 })

 // 南墙的白框窄窗为上四、下八扇。防盗窗在两端，真正的入口退入转角。
 at(0,24.687,0,()=>{
  const frame=0xf1f0e6,mullion=0xd9ddd8
  for(let i=0;i<3;i++){
   const x=-7.967+3.919*i
   B(x,.067,1.167,3.722,.132,1.901,frame,cornice)
   for(let j=0;j<4;j++){
    const u=x+(j-1.5)*.896
    B(u,.159,2.445,.823,.098,.545,j===2?0x445b60:0x415050,pane,.106)
    for(let k of duo){
     const v=u+.218*k
     const tint=[0x5c6664,0x475756,0x425354,0x6c7370][(i*2+j+(k>0?1:0))%4]
     B(v,.158,1.251,.392,.095,1.115,tint,pane,.212+((j+i)%4)*.124)
     if(k>0&&j===1)B(v-.155,.227,1.757,.034,.052,.137,0x8a8981)
    }
    B(u,.205,1.219,.038,.056,1.204,mullion)
   }
   B(x,.196,2.372,3.734,.106,.074,frame,cornice)
   B(x,.164,1.123,3.797,.329,.094,mullion,cornice)
  }
  for(let [x,w]of [[-10.937,.827],[3.026,1.234]]){
   B(x,.121,.078,w+.134,.207,2.987,frame)
   B(x,.247,.137,w,.086,2.862,0x435359,curtain,.181)
   B(x,.398,.158,w,.048,2.824,0xb8bfbb,52,1)
   for(let i=0;i<5;i++)B(x,.376,.153+i*.702,w+.04,.084,.046,0xc8c7bc)
   for(let i=0;i<3;i++)for(let d of duo)overheadBar(x-w*.46*d,.386,.137+i*.934,x+w*.46*d,.386,1.074+i*.934,.022,0x959b91)
  }
  B(-3.632,1.557,4.013,22.399,.411,.978,tile,cornice)
  for(let i=0;i<6;i++)B(-13.433+i*3.91,.527,3.966,.214,2.354,.461,base,cornice)
  for(let [x,w,word]of [[-4.969,2.319,'游泳馆'],[5.691,2.982,'游客入口']]){
   B(x,1.81,4.102,w+.078,.128,.852,0xe8e9e6,cornice)
   lettering(x-(word.length===4?.241:0),1.899,4.528,word,w-.816,.497,0x17496b)
  }
  overheadBar(6.662,1.892,4.348,6.994,1.892,4.691,.098,0xbc4437)
  B(6.892,1.892,4.624,.295,.091,.096,0xbc4437)
  B(6.979,1.892,4.468,.097,.091,.259,0xbc4437)
  for(let x of [-13.018,-8.402,1.842]){
   B(x,1.817,4.73,.119,.293,.186,0x575a52)
   B(x,1.941,4.756,.413,.218,.313,0x3f4945)
   B(x,2.034,4.811,.322,.069,.189,0xdadbbf,bulb,.466)
  }
 })
 // 转角风机在窄窗下，右侧为通往泳池平台的圆形楼梯。
 at(5.425,22.713,H,()=>{
  B(0,.031,.723,.882,.196,2.359,0xd3d2c8)
  B(0,.148,.852,.686,.077,1.502,0x374a4d,curtain,.133)
  B(0,.145,2.424,.686,.076,.576,0x48605e,pane,.207)
  B(0,.443,.552,1.026,.494,.795,0xefecdd,condenser)
  for(let k of duo)B(k*.389,.351,.469,.065,.751,.081,0x555d54)
  B(.567,.182,.181,.061,.086,.713,0xbebdb3)
 })
 B(6.883,18.756,.011,2.556,.183,3.221,0x45565a,curtain,.144)
 B(6.883,18.869,.102,.076,.064,3.124,0xe4e5da)
 for(let k of duo)B(6.883+k*.191,18.925,1.227,.061,.077,.562,0xafaa91)
 at(10.523,21.699,0,()=>{
  disc(0,0,.018,2.709,11.495,base,cornice,29)
  ring(0,0,.032,2.693,.123,11.496,0xf1eee6,cornice,33)
  for(let h of [.239,4.272,8.067])ring(0,0,h,2.772,.121,.097,edge,cornice,33)
  disc(0,0,11.502,2.854,.264,tile,cornice,29)
  for(let j=0;j<3;j++)at(0,0,(j-1)*.276,()=>lettering(0,2.811,2.987,'游泳馆'[j],.844,.814,0xb33228))
  B(0,2.778,4.968,.562,.271,.32,0x474a47)
  B(0,2.917,5.013,.451,.073,.204,0xf8e4bb,bulb)
 })

 // 平台东南角退入，保留围绕圆梯的净空。泳道整体向北稍退。
 B(0,-3.484,y,29.67,45.919,.594,tile,cornice)
 B(-3.632,22.967,y,22.409,6.959,.594,tile,cornice)
 B(0,-3.504,deck,29.157,45.328,.058,0xd9ddd5,cornice)
 B(-3.639,22.584,deck,21.898,7.008,.058,0xd9ddd5,cornice)
 B(0,-1.444,deck+.054,20.844,41.091,.096,0xb3d4d7)
 B(0,-1.444,deck+.126,19.545,39.778,.078,0x48baca,lake)
 for(let k=-3;k<=3;k++){
  B(k*2.761,-1.444,deck+.225,.149,39.567,.089,0xf2e9db)
  for(let s of duo)B(k*2.761,-1.444+s*17.963,deck+.279,.17,3.51,.063,0xd95e48)
 }
 for(let [x,z,a,l,n]of [[-14.65,0,-H,52.55,28],[14.65,-3.484,H,45.591,24],[0,-26.271,PI,29.306,16],[-3.634,26.271,0,22.047,12],[7.394,22.786,H,7.052,4],[10.996,19.275,0,7.244,4]]){
  at(x,z,a,()=>{
   for(let j=0;j<=n;j++)B(l*(j/n-.5),0,deck-.093,.076,.077,1.349,steel,cornice)
   B(0,0,deck+1.211,l+.14,.123,.109,steel,cornice)
   B(0,0,deck+1.092,l+.113,.063,.064,0xd7dcd5,cornice)
   B(0,0,deck+.169,l+.14,.081,.074,steel,cornice)
   B(0,0,deck+.231,l,.059,.859,steel,52,.931)
  })
 }
 // 三圈椭圆管桁架加上放射状的水平杆与倾斜腹杆。
 const R=18.171,D=25.723,t=14.142,N=24
 function node(i,k=1){let a=i*TAU/N;return [sin(a)*R*k,cos(a)*D*k]}
 function hoop(sc,n,y,w,h,c,k,b=0){
  for(let i=0;i<n;i++){
   let [x,z]=node(N*i/n+b,sc),[u,v]=node(N*(i+1)/n+b,sc)
   stroke(x,z,u,v,y,w,h,c,k,w*.23)
  }
 }
 for(let j of [0,4,8,12,16,20]){
  let [x,z]=node(j,.879)
  B(x,z,deck,.59,.589,t-deck-1.5,tile,6)
  for(let dir of [-1,1]){
   let [u,v]=node(j+dir,.879)
   overheadBar(x,z,10.907,u,v,t-.93,.197,steel)
  }
 }
 for(let sc of [.32,.591,.879,1])hoop(sc,N,t-1.17,.154,.185,steel,6,.5)
 for(let j=0;j<N;j++){
  let [x,z]=node(j-.5),[u,v]=node(j)
  stroke(0,0,x,z,t-1.13,.145,.15,steel,6)
  stroke(0,0,u,v,t-.042,.134,.177,steel,6)
  for(let sc of [.421,.724,.962]){
   let [xx,zz]=node(j,sc)
   for(let dir of [-1,1]){
    let [a,b]=node(j+dir*.5,sc+.038)
    overheadBar(xx,zz,t+.033,a,b,t-1.09,.124,steel)
   }
  }
 }
 // 从泳池下方能看见偏蓝的遮阳顶，空中则是退边一圈细线的浅绿色顶和砖红环。
 for(let i=0;i<86;i++){
  let k=(2*i+1)/86-1
  B(0,k*D,t+.088,2*(R-.137)*sqrt(1-k*k),D/43+.001,.402,0x688c9f)
  B(0,k*D,t+.487,2*(R-.137)*sqrt(1-k*k),D/43+.001,.187,0xa0c4b9,roof)
 }
 hoop(1,52,t-.019,.714,.771,0xbad2d0,6)
 for(let j of [0,8,16]){
  let [x,z]=node(j)
  stroke(0,0,x,z,t+.672,.135,.048,0xa9c3be,6)
 }
 hoop(.847,52,t+.674,.153,.067,0x758f86,cornice)
 ring(0,0,t+.728,10.938,1.957,.086,0xa85c4c,roof,56)
 disc(0,0,t+.673,1.17,.34,0xb2c7c0,6)
}

// 草地题石。保留原石偏心、上窄下宽的轮廓和六个题字，避开合影中辨认不全的落款。
function eastSwimForecourt(){
 const save=seed
 seed=104614
 reserve(646.48,-51.195,31.154,15.298)
 rect(646.058,-51.106,8.267,14.502,'#d4c9b6',0,.329)
 rect(645.812,-58.791,29.526,3.274,'#bfb8a8',0,.306)
 rect(652.725,-62.17,2.579,7.542,'#aaa594',0,.194)
 rect(646.271,-56.903,28.337,.338,'#d0ccbc')
 rect(654.302,-51.632,8.221,10.108,'#a6be6c',0,.429)
 rect(637.063,-51.344,9.642,10.686,'#a4c46b',0,.349)
 rect(651.574,-54.053,2.739,1.016,'#aaae77',0,.17)
 for(let s of duo){
  const x=646.096+s*4.121
  B(x,-50.502,.018,.157,11.688,.109,0xc1bcae,cornice)
  B(x+s*4.149,-56.853,.012,8.472,.139,.118,0xaca995,cornice)
 }
 at(652.816,-51.713,.431,()=>{
  soft(0,0,2.667,1.986)
  const rows=[
   [0,.128,1.947,-.023,1.198],[.128,.399,2.047,-.011,1.251],
   [.399,.812,2.031,-.003,1.214],[.812,1.337,1.979,-.018,1.226],
   [1.337,1.856,1.885,.006,1.201],[1.856,2.294,1.798,.012,1.18],
   [2.294,2.638,1.697,.018,1.108],[2.638,2.877,1.556,.014,1.023],
   [2.877,3.063,1.361,.022,.953],[3.063,3.178,1.166,.018,.85],
   [3.178,3.271,.933,.021,.713],[3.271,3.324,.639,.031,.519],
   [3.324,3.364,.393,.039,.31]]
  for(let i=0;i<rows.length;i++){
   const [y,h,w,x,d]=rows[i],f=i<10?.555:i===10?.482:i===11?.369:.237
   const c=i<1?0xc1b1a6:i<3?0xcdbcb2:i>10?0xddc9bb:0xdac3b8
   B(x,f-d*.5,y,w*.566,d,h-y+.001,c,cornice)
   B(x,f-d*.545,y,w*.807,d*.802,h-y+.003,0xcbb6ab,cornice)
   B(x,f-d*.554,y,w,d*.443,h-y+.001,0xc1afa5,cornice)
   for(let s of duo)B(x+s*w*.373,f-d*.183,y,w*.332,d*.256,h-y+.002,s<0?0xcbbab2:0xd4bcb1,cornice,0,s*.635)
  }
  // 粗面花岗石靠近边缘略深，边上留几处色斑。
  for(let i=0;i<19;i++){
   const x=i%2?.449:-.307,y=.271+((i*11)%19)*.126,h=.027+.014*sin(i*2)
   B(x+.024*sin(i*.827),.561,y,h*1.391,.012,h,i%3?0xd0b7aa:0xe3cfc2,cornice)
  }
  lettering(.096,.579,1.698,'苏大体育精神',2.946,.529,0xb03426,true,false,true)
  // 刻字下沿冒出几枝散草，收在两侧，让六个字仍能读全。
  for(let i=0;i<17;i++){
   const a=i*.861,r=.652+.143*sin(i*4.121)
   const x=1.41*r*sin(a),z=.16+r*cos(a),h=.118+.361*(1+sin(i*2.722))*.5
   const x1=x+.118*cos(a),z1=z+.096*sin(a)
   const c=[0xa4996c,0x747f49,0x7a7d51,0xaca36d][i%4]
   overheadBar(x,z,.027,x1,z1,h,.018,c)
   if(abs(x1)>.269){
    for(let k of duo)B(x1+.055*k,z1,h*.793,.158,.066,.047,c,overheadSteel,k*.413,.396)
   }
  }
 })
 seed=save
}

// 东区操场西侧北排八栋宿舍单体（东3、东1、东2、东研、海外1、海外2、海外3、东9）
function eastTrackHome(id){
 // 确定性夜窗亮灯参数，避免随机闪烁
 function lit(seed,i,j){
  return ((seed*7+i*19+j*13)%23)/23
 }
 // 屋顶设备间/楼梯间（带百叶与可积雪压顶）
 function roofBox(x,z,y,w,d,h,wallCol,capCol){
  B(x,z,y,w,d,h,wallCol,stone)
  B(x,z,y+h,w+.22,d+.22,.16,capCol,roof)
  B(x,z+d*.5+.02,y+h*.24,w*.56,.10,h*.48,0x374048,screenWall)
  at(x,z-d*.5,PI,()=>B(0,.02,y+h*.24,w*.56,.10,h*.48,0x374048,screenWall))
 }
 // 屋顶太阳能热水器组（紧凑3盒/组）
 function solarBank(x,z,y,span,n){
  let step=span/n
  for(let i=0;i<n;i++){
   let sx=x+(i+.5-n*.5)*step
   B(sx,z+.22,y,step*.84,1.55,.32,0x67727d,cornice)
   B(sx,z+.18,y+.32,step*.82,1.38,.22,0x3b6c88,roof)
   B(sx,z-.68,y+.42,step*.86,.48,.48,0xe6e3da,cornice)
  }
 }
 // 平屋顶女儿墙与压顶（零共面，5/6可积雪；底挑檐兼作凹阳台顶板）
 function parapetRoof(w,d,y,ph,wallCol,deckCol,capCol,lip=.20,cx=0,cz=0,eaveCol=wallCol){
  B(cx,cz,y-.24,w+lip*2,d+lip*2,.24,eaveCol,cornice)
  B(cx,cz,y,w-.64,d-.64,.14,deckCol,roof)
  for(let s of duo){
   B(cx,cz+s*(d*.5-.16),y,w+.04,.34,ph,wallCol,cornice)
   B(cx+s*(w*.5-.16),cz,y,.34,d-.66,ph,wallCol,cornice)
   B(cx,cz+s*(d*.5-.16),y+ph,w+.16,.44,.14,capCol,roof)
   B(cx+s*(w*.5-.16),cz,y+ph,.44,d-.74,.14,capCol,roof)
  }
 }
 // 底层入口门厅与雨棚（门体立于勒脚顶，雨棚外伸<=0.48m，室外台阶不嵌勒脚）
 function entryPortal(x,zWall,zOuter,plinth,w,h,frameCol,canopyCol,capCol,outExt=.44){
  let proj=(zOuter-zWall)+outExt
  B(x,zWall+.04,plinth,w,.16,h,0x2c4452,curtain,.72)
  B(x,zWall+.12,plinth+h-.14,w+.16,.14,.16,frameCol,0)
  for(let s of duo)B(x+s*(w*.5-.08),zWall+.12,plinth,.14,.14,h-.14,frameCol,0)
  B(x,zWall+proj*.5,plinth+h+.02,w+.68,proj,.20,canopyCol,cornice)
  B(x,zWall+proj*.5,plinth+h+.22,w+.74,proj+.06,.08,capCol,roof)
  B(x,zOuter+.24,0,w+.56,.34,plinth*.52,0xbdbab2,stone)
 }
 // 东西山墙少窗立面（利用局部+z朝外对齐窗棂着色器）
 function gableWindows(w,cz,plinth,F,f,winW,winH,glassCol,seed,cols=[0]){
  for(let s of duo){
   at(s*w*.5,cz,s*H,()=>{
    for(let ci=0;ci<cols.length;ci++){
     for(let j=0;j<f;j++){
      let y=plinth+j*F+.92
      B(cols[ci],.04,y,winW,.14,winH,glassCol,sash,lit(seed+s*3,ci,j))
     }
    }
   })
  }
 }

 // 1. 东研：浅白六层，南向两大段凹阳台，居中竖长条入口梯间，黑平顶，w31 d10.15
 function buildYan(){
  // 2026 年院运会与研究生篮球赛两组照片。阳台各六格，中间和两端的白墙开小方窗。
  const w=31,d=10.15,f=6,F=3.1,plinth=.58,roofY=plinth+f*F
  const balD=1.418,zOut=d*.5,zIn=zOut-balD,zN=-d*.5
  const wallC=0xeeeae0,trimC=0xdad9d2,deckC=0x292c31,capC=0x47484a,glassC=0x425a58
  const endW=1.748,stairW=2.568,wingW=(w-endW*2-stairW)*.5,pitch=wingW/6
  const bodyH=roofY-.102-plinth
  cover(0,0,w,d)
  B(0,0,0,w+.18,d+.18,plinth,0xb9b7ad,stone)
  B(0,-balD*.5,plinth,w,d-balD,bodyH,wallC,63,roofY+.416)
  for(let i of [-1,0,1]){
   const width=i?endW:stairW,x=i*(w-endW)*.5
   B(x,zOut-.568,plinth,width,1.733,bodyH+.693,i?0xece7d9:0xe5dfd1,63,roofY+.52)
   for(let s of duo)B(x+s*(width*.5-.059),zOut+.283,plinth,.118,.121,bodyH+.714,0xd2cdbf,63,roofY+.191)
   B(x,zOut+.138,roofY+.471,width+.094,.449,.118,0xc4c0b8,6)
   for(let j=1;j<f;j++){
    const y=plinth+j*F
    B(x,zOut+.307,y-.116,width+.023,.056,.154,trimC,6)
    for(let s of duo)for(let sign of duo){
     const px=x+s*(i?.274:.372),py=y+(sign<0?-.72:.148)
     B(px,zOut+.314,py,.441,.099,.548,0xc7c2b5)
     B(px,zOut+.365,py+.022,.369,.047,.475,0x4c605d,0)
     B(px,zOut+.412,py+.057,.259,.04,.367,sign<0?0x5f7171:0x526566)
    }
   }
   for(let s of duo){
    B(x+s*(i?.274:.372),zOut+.329,roofY-1.715,.401,.094,.524,0x556865)
    B(x+s*(i?.274:.372),zOut+.382,roofY-1.271,.425,.082,.068,0xb7b4a9)
   }
  }
  // 树冠遮住的一层门按中段立面推定。檐口有轻微挂痕，颜色比东1偏暖。
  at(0,zOut+.313,0,()=>{
   B(0,.013,plinth,1.722,.164,2.473,0x3d5253,15,.263)
   B(0,.104,plinth,.066,.139,2.476,0x919590)
   B(0,.104,plinth+1.946,1.759,.124,.093,0x989995)
   for(let s of duo){
    B(s*.877,.072,plinth,.134,.214,2.529,0xc7c6be)
    B(s*.114,.186,plinth+.873,.034,.124,.748,0xb3aa93)
   }
   B(0,.459,plinth+2.738,2.277,1.244,.214,0xe5e1d5,6)
   B(0,.464,plinth+2.941,2.317,1.268,.078,0xaaa99d,6)
   at(0,.116,0,()=>steps(2.2,1.261,plinth,4,0xbfbcb2))
  })
  const clothes=[0x445767,0x273b4d,0x66615a,0x525c63,0xd2d6d4,0xa8636b,0x5b5353,0x334653]
  function laundry(x,y,code){
   const hue=clothes[(code*3+floor(code/5))%8],top=y+2.431,z=zOut-.283
   if(code%4===0){
    B(x,z,top-.613,.612,.085,.602,hue)
    B(x,z,top-.158,.686,.121,.172,tint(hue,1.1))
    return
   }
   B(x,z,top-.097,.052,.055,.146,0x8d8a80)
   if(code%3){
    B(x,z,top-.837,.402,.054,.748,hue)
    B(x,z,top-.382,.647,.062,.228,hue)
    B(x,z+.034,top-.151,.154,.045,.065,tint(hue,.767))
   }else{
    B(x,z,top-.27,.424,.061,.208,hue)
    for(let s of duo)B(x+s*.121,z,top-1.063,.177,.056,.823,hue)
   }
  }
  for(let s of duo){
   const wx=s*(stairW*.5+wingW*.5)
   B(wx,zOut-.531,roofY-.384,wingW+.03,1.716,.914,0xe2ddd0,63,roofY+.547)
   for(let j=0;j<f;j++){
    const y=plinth+j*F
    B(wx,zIn+balD*.5,y-.157,wingW,balD+.213,.212,0xd8d4ca,6)
    for(let k=0;k<6;k++){
     const bx=wx+(k-2.5)*pitch,kind=lit(113,k+s*7,j),y0=y+(j?.197:.871)
     B(bx+.117,zIn+.057,y0,pitch*.713,.138,j?2.17:1.736,0x3f524e,15,kind)
     B(bx+.115,zIn+.131,y+2.014,pitch*.72,.074,.072,0x95a098)
     B(bx-.042,zIn+.131,y0,.074,.065,j?2.206:1.728,0x9fa69d)
     if(kind<.219)B(bx+.305,zIn+.139,y+1.134,.526,.072,.844,0x344440)
     if(j){
      if(k)B(bx-pitch*.5,zIn+.648,y+.032,.115,1.327,2.946,0xe2e0d9,6)
      // 栏板每格向外浅折，台面后面的外机、晾衣杆和深色门扇仍可见。
      for(let side of duo){
       const x=bx+side*pitch*.249,dir=side*.127
       B(x,zOut+.022,y-.116,pitch*.518,.167,1.067,0xeeeae1,63,y+.965,dir)
       B(x,zOut+.034,y+.929,pitch*.532,.217,.087,0xcfcbbf,6,0,dir)
      }
      const ax=bx-pitch*.333
      B(ax,zOut-.432,y+1.026,.534,.402,.479,0xd4d4cc,condenser)
      B(ax,zOut-.443,y+.983,.589,.439,.067,0x858983)
      B(ax-.231,zOut-.542,y+.904,.258,.071,.122,0x808985)
      B(ax-.282,zOut-.494,y+1.517,.047,.074,.571,0x928f83)
      B(bx,zOut-.276,y+2.391,pitch-.093,.046,.052,0x928d7f)
      B(bx-pitch*.357,zOut-.271,y+2.404,.042,.042,.521,0x979186)
      const code=36*(s+1)+j*6+k
      if((code*19+floor(code/7))%11<6)laundry(bx+.174,y,code)
      if(code%8===1)laundry(bx+.732,y,code+4)
     }else{
      B(bx,zOut-.091,y+.021,pitch+.018,.173,.846,wallC,63,y+.864)
      B(bx,zOut-.081,y+.824,pitch-.027,.072,1.71,0x92948e,52,.38)
     }
    }
   }
   for(let i of [-1,1]){
    const x=wx+i*pitch
    B(x,zOut+.188,plinth,.079,.09,bodyH,0xddd9d0)
    for(let j=1;j<f;j++)B(x,zOut+.214,plinth+j*F+1.061,.151,.125,.109,0xbebbae)
   }
   at(s*w*.5,0,s*H,()=>{
    // 跨场航拍里朝东的白墙只在顶端有一排小气窗，西端沿用窄窗。
    if(s>0){
     for(let k=-1;k<=1;k++)B(k*1.672,.075,roofY-1.116,.597,.151,.511,0x9c9d94)
     B(3.987,.096,.178,.094,.144,roofY+.122,0xb6b3aa)
    }else for(let j=0;j<f;j++)B(0,.068,plinth+j*F+.82,.917,.163,1.259,glassC,14,lit(31,1,j))
   })
  }
  const bayW=wingW/3
  // 北立面：中梯间竖窗 + 左右各3列窗 + 层间滴水线 + 空调外机
  at(0,zN,PI,()=>{
   B(0,.04,plinth+F+.28,1.76,.16,roofY-plinth-F-.72,0x345264,curtain,.62)
   for(let j=1;j<f;j++)B(0,.12,plinth+j*F-.06,2.30,.20,.30,wallC,cornice)
   for(let s of duo)B(s*1.32,.08,plinth,.36,.16,bodyH,trimC,stone)
   for(let j=1;j<f;j++)B(0,.09,plinth+j*F-.08,w-.60,.18,.14,trimC,cornice)
   for(let s of duo){
    for(let k=0;k<3;k++){
     let bx=s*(stairW*.5+(k+.5)*bayW)
     for(let j=0;j<f;j++){
      B(bx,.04,plinth+j*F+.94,bayW*.56,.14,1.72,glassC,sash,lit(23,k+s*4,j))
     }
     if(k===0)for(let j=1;j<f;j++)B(bx+s*.95,.18,plinth+j*F+.82,.82,.38,.60,0xeceae2,condenser)
    }
   }
  })

  // 79.56 秒俯拍为平整深灰屋面，中间矮房，西段有两根小天线。
  parapetRoof(w,d,roofY,.565,wallC,deckC,0x42474a,.183)
  roofBox(0,-1.12,roofY+.144,3.229,2.911,1.034,0xccc8bd,0x53585b)
  B(0,-1.166,roofY+.219,28.478,.123,.151,0x777870)
  for(let [i,x] of [-13.312,-8.108].entries()){
   const z=1.706+i*1.417,h=roofY+.547
   B(x,z,roofY+.133,.408,.47,.447,0x9d9d99,6)
   B(x,z,h,.065,.064,2.203,0x71777b)
   B(x-.102,z+.151,h+.712,.277,.187,1.037,0xc8c8bf)
   B(x-.101,z+.228,h+.706,.278,.061,.324,0x777f84)
   for(let y of [h+.873,h+1.542])B(x-.156,z+.086,y,.373,.236,.059,0x8b9396)
  }
 }

 // 东3。北面从庄先湾桥依次是小气窗、八列高窗、东端退后的两列窄窗。
 function buildDorm3(){
  const w=31,f=5,F=3.018,plinth=.561,roofY=plinth+f*F
  const wallC=0xf4f4ee,trimC=0xe6e6df,capC=0xa6a9a7,glassC=0x3e515e,band=0x999a9e,frame=0x363b40
  const split=2.016,notch=10.057,zN=-4.65,zN2=-2.015
  // 西段稍薄。东段末跨的北墙往里收，西山墙上的灰色线脚一直绕到阳台边。
  function wing(x0,x1,n,zOut,m,seed){
   const span=x1-x0,zc=(zOut+n)*.5,cx=(x0+x1)*.5,zIn=zOut-1.221,d=zOut-n
   const top=roofY+(seed===2?-.093:0),step=span/m
   cover(cx,zc,span,d)
   B(cx,zc,.006,span,d,plinth,0xa9a8a0,stone)
   B(cx,(n+zIn)*.5,plinth,span,zIn-n,top-plinth,wallC)
   for(let k=0;k<=m;k++){
    if(k===0&&seed===2)continue
    const x=x0+step*k+(k===0?.129:k===m?-.128:0)
    B(x,zOut-.602,plinth,.266,1.236,top-plinth,wallC)
    if(!k||k===m)B(x,zOut-.681,top-.217,.265,1.294,.282,wallC)
   }
   for(let j=0;j<f;j++){
    let y=plinth+F*j
    B(cx,zOut-.551,y-.124,span,1.376,.217,trimC,cornice)
    for(let k=0;k<m;k++){
     let x=x0+step*(k+.5),brite=lit(seed===1?39:53,k,j)
     if(!j&&!seed&&k===3){
      entryPortal(x,zIn+.069,zOut,plinth,2.494,2.394,0x4d565e,trimC,capC,.388)
      continue
     }
     B(x,zIn+.054,y+.211,step*.623,.156,2.264,glassC,sash,brite)
     B(x,zOut-.13,y+.091,step-.102,.201,.969,0xf7f3e9,cornice)
     B(x,zOut-.14,y+1.051,step-.061,.309,.091,0xa9aca6,6)
     if(j&&(k+seed)%2===1){
      B(x+step*.325,zIn+.389,y+.86,.781,.393,.541,0xdad9cf,condenser)
      B(x+step*.325,zIn+.389,y+.765,.814,.443,.089,0x8e928c,cornice)
     }
    }
   }
   B(cx,zc,top-.196,span+.032,d+.254,.229,0xe0e1de,cornice)
   B(cx,zc,top+.016,span,d-.171,.121,seed?0x3d4049:0x44454b,roofFelt)
   for(let s of duo){
    B(cx,zc+s*(d*.5-.138),top+.07,span,.281,.506,wallC)
    B(cx,zc+s*(d*.5-.075),top+.557,span,.438,.113,capC,cornice)
   }
   B(cx,n-.203,top-.172,span,.431,.51,0xe4e5e1,cornice)
   B(cx,n-.17,top+.319,span,.528,.16,0xe9e9e5,cornice)
   for(let j=1;j<f;j++)B(cx,n-.025,plinth+j*F-.11,span,.071,.326,band)
   if(seed===1)return
   const s=seed?1:-1,xx=seed?x1:x0
   at(xx,zc,s*H,()=>{
    B(0,.166,top-.177,d+.536,.406,.526,0xe4e5e1,cornice)
    B(0,.17,top+.346,d+.539,.481,.131,0xe8e9e6,cornice)
    B(0,-.109,top,.988*d,.241,.593,wallC)
    B(0,-.059,top+.569,d,.347,.103,capC,cornice)
    for(let j=0;j<f;j++){
     const y=plinth+j*F
     if(s>0){
      B(.074,.057,y+1.138,.967,.129,1.242,glassC,sash,lit(77,3,j))
      B(.074,.079,y+1.053,1.136,.29,.096,trimC,cornice)
     }
     if(j)B(0,.023,y-.11,d+.108,.069,.326,band)
    }
    B(-s*(d*.5-1.447),.136,.238,.121,.161,top-.419,0xd3d4d0)
    for(let j=0;j<5;j++)B(-s*(d*.5-1.447),.136,1.817+j*F,.183,.208,.073,0xa1a5a1)
   })
  }
  wing(-w*.5,split,zN,2.397,4,0)
  wing(split,notch,zN,4.65,2,1)
  wing(notch,w*.5,zN2,4.65,1,2)
  B(split+.129,2.831,plinth,.271,1.872,roofY-plinth,wallC)
  B(split+.129,3.537,roofY,.269,2.31,.557,wallC)
  B(notch-.062,(zN+zN2)*.5,roofY-.182,.12,zN2-zN+.22,.789,trimC)
  for(let j=1;j<f;j++)B(notch+.021,(zN+zN2)*.5,plinth+j*F-.11,.07,zN2-zN+.094,.326,band)
  // 2022 年从东面回望，退进处有一条窄的双扇横窗，正好切过每道灰线。
  at(notch,(zN+zN2)*.5,H,()=>{
   for(let j=1;j<f;j++){
    const y=plinth+j*F-.31
    B(.052,.087,y,1.338,.133,.734,frame)
    B(.042,.168,y+.066,1.179,.052,.573,0x475158,pane,lit(18,j,3))
    B(.053,.208,y+.027,.065,.049,.681,frame)
    B(.057,.102,y-.077,1.546,.327,.076,0xddded7,cornice)
   }
   B(.014,.117,roofY-.174,zN2-zN+.647,.331,.501,trimC,cornice)
  })
  function northWindow(x,j,i,span,height,small=false){
   let y=plinth+F*j+(small?1.458:.918)
   B(x,.019,y-.068,span+.117,.069,height+.108,0xc6c8c6)
   B(x,.061,y,span,.048,height,frame)
   B(x,.093,y+.052,span-.113,.046,height-.095,tint(glassC,.819+lit(56,i,j)*.276),pane,lit(61,i,j))
   if(!small){
    B(x,.126,y+height*.748,span,.048,.069,frame)
    if(span>1)B(x,.137,y+.024,.063,.063,height-.063,frame)
   }else B(x,.13,y+.019,.05,.038,height-.039,frame)
   B(x,.105,y-.09,span+.223,.294,.087,0xe7e7e2,cornice)
  }
  at(0,zN,PI,()=>{
   for(let j=0;j<f;j++){
    northWindow(14.206,j,9,.619,.651,true)
    for(let i=0;i<8;i++)northWindow(11.719-i*2.813,j,i,1.319,1.612)
   }
   for(let x of [-3.736,10.285])B(x,.183,.326,.092,.126,roofY-.446,0xe9e8e2)
  })
  at(0,zN2,PI,()=>{
   for(let j=0;j<f;j++){
    northWindow(-11.687,j,10,1.159,1.61)
    northWindow(-13.854,j,11,.688,1.61)
   }
   B(-10.746,.198,.326,.107,.14,roofY-.492,0xe8e8e3)
  })
  roofBox(5.631,-1.566,roofY+.14,3.968,3.342,.982,0xdcdcd3,0xb1b2af)
  for(let i=0;i<3;i++){
   const u=9.631+i*1.399
   B(u,-1.179,roofY+.033,.665,.601,.839,0xe7e4da)
   B(u,-1.179,roofY+.868,.813,.746,.146,0xabaeac,6)
  }
 }

 // 5 & 6. 海外1、海外2：黄色偏白7层（观感偏高），黑色转角檐口，严格按实测平面分块
 function buildOverseasTall(isSecond){
  // 按平面图压缩尺寸：两个楼分设开间，南北总进深13.65，主体z=1.01 d=8.2，
  // 北侧z=-4.9两错位小塔宽3(x=-6.51与7.02)，南侧x=0中段14.9朝南突出1.6
  const W=isSecond?33.792:34.319,mainZ=1.01,mainD=8.20,zMainN=mainZ-mainD*.5,zMainS=mainZ+mainD*.5
  const twW=3.0,twZ=-4.90,twD=3.62,zTwN=twZ-twD*.5 // zTwN=-6.71, 南面齐平zMainN=-3.09
  const midW=14.90,midProj=1.60,midZ=zMainS+midProj*.5,zMidS=zMainS+midProj // zMidS=+6.71
  const f=6,plinth=.72,F=isSecond?3.157:3.22,roofY=plinth+f*F,paraH=.86
  const wallC=isSecond?0xf1f2ec:0xf3ebd6,shadeC=isSecond?0xd5dfdb:0xe7dcc4
  const plinthC=isSecond?0x7c7970:0xcecabc,balWhite=0xf6f6f0
  const blackCornice=0xc3b7a5,deckC=0x22262c,capC=0x2d333b,glassC=0x3d5c6e
  const seed=isSecond?89:73

  // 严格分块 cover（不覆盖南北空余绿地与通道）
  cover(0,mainZ,W,mainD)
  cover(-6.51,twZ,twW,twD)
  cover(7.02,twZ,twW,twD)
  cover(0,midZ,midW,midProj)

  // 四块精确勒脚（地面y=0起）
  B(0,mainZ,0,W+.16,mainD,plinth,plinthC,stone)
  B(-6.51,twZ,0,twW+.12,twD,plinth,plinthC,stone)
  B(7.02,twZ,0,twW+.12,twD,plinth,plinthC,stone)
  B(0,midZ,0,midW+.12,midProj,plinth,plinthC,stone)

  // 主楼主体（两翼南面内凹1.15m形成真凹阳台，中段实墙齐zMainS=5.11）
  const sideBalD=1.15,zSideIn=zMainS-sideBalD // +3.96
  B(0,(zMainN+zSideIn)*.5,plinth,W,zSideIn-zMainN,roofY-plinth,wallC,isSecond?48:stone)
  B(0,(zSideIn+zMainS)*.5,plinth,midW,sideBalD,roofY-plinth,wallC,stone)
  const endW=isSecond?.357:.225
  for(let s of duo)B(s*(W*.5-endW*.5),(zSideIn+zMainS)*.5,plinth,endW,sideBalD,roofY-plinth,wallC,stone)

  // 海外2夹在篮球场和东9之间，蓝檐在两次折进后一直绕到东面白山墙。
  const porcelain=0xf4ede1
  if(isSecond){
   const cool=0xe8ecec,porch=0x93b7be
   function strip(count,w,x0,zin,zout){
    let pitch=w/count,dep=zout-zin,zm=(zin+zout)*.5
    B(x0,zm,roofY-.236,w+.093,dep+.04,.244,wallC,cornice)
    for(let j=0;j<f;j++){
     const y=plinth+j*F
     B(x0,zm,y-.128,w,dep,.193,cool,6)
     for(let i=0;i<count;i++){
      let x=x0+(i+.5-count*.5)*pitch
      if(!j&&count===6&&(i===2||i===3))continue
      let shade=lit(182,i+floor(x0),j)
      B(x,zin+.079,y+.126,pitch*.74,.187,2.464,glassC,14,shade)
      const opened=shade<.148,tone=shade>.823?0xb6a58b:shade>.445?0x708689:0x526b72
      B(x+.448,zin+.154,y+.179,.594,.124,2.131,opened?0x263842:tone)
      B(x+.125,zin+.201,y+.151,.055,.082,2.24,0xd6d8d2)
      B(x+.429,zin+.213,y+2.227,.653,.077,.083,0xd6d8d2)
      if(opened){
       B(x+.657,zin+.36,y+.172,.609,.076,2.064,0x668084,14,shade,-.552)
       B(x+.376,zin+.227,y+.165,.063,.081,2.113,0xbdc6c3)
      }
      B(x,zout-.061,y-.058,pitch+.016,.247,j?1.197:.936,cool,48)
      if((i+count)%2||i===0){
       let dir=i===0?-1:1,ax=x+dir*(pitch*.5-.397)
       B(ax,zout+.296,y+.262,.858,.449,.638,0xd9dfde,condenser)
       B(ax,zout+.271,y+.189,.914,.545,.091,0x838b88)
       if(j%2)B(ax+dir*.376,zout+.15,y+.223,.069,.106,.936,0xbcbeb9)
      }
     }
    }
    for(let i=0;i<=count;i++){
     const sx=x0+(i-count*.5)*pitch,skip=count===6&&i===3?F:0
     B(sx,zm-.112,plinth+skip,.172,dep-.158,roofY-plinth-skip-.172,wallC,48)
    }
    B(x0,zout-.063,roofY+.549,w+.15,.422,.283,porch,6)
   }
   strip(6,14.664,0,zMainS,zMidS)
   for(let s of duo){
    let span=(W-midW)*.5-endW
    strip(3,span,s*(span+midW)*.5,zSideIn,zMainS)
    B(s*7.322,midZ,plinth,.268,midProj+.086,roofY-plinth,wallC,48)
    B(s*7.276,zMidS+.113,.169,.118,.121,roofY+.475,0xb8bfba)
    B(s*(midW*.5-.086),midZ,roofY+.55,.49,midProj+.316,.281,porch,6)
    B(s*(W*.5-.043),mainZ,roofY+.55,.44,mainD+.181,.282,porch,6)
   }
   B(0,zMainN+.083,roofY+.551,W+.17,.462,.277,porch,6)
   entryPortal(0,zMainS+.186,zMidS,plinth,3.21,2.611,0x6e776f,0xd2d9d4,porch,.319)
   // 石径朝向中段，入口净宽与门扇分格按前廊推定。
   at(0,zMainS+.331,0,()=>{
    for(let s of duo){
     B(s*.953,.043,plinth,.086,.119,2.396,0xa1aaa8)
     B(s*.114,.104,plinth+.843,.039,.138,.729,0xc4bda6)
     B(s*.469,.067,plinth+.026,.862,.09,.206,0x899494)
    }
    B(0,.039,plinth,.068,.105,2.397,0xa7afaf)
    B(0,.049,plinth+2.042,2.977,.105,.069,0xa7afaf)
    B(0,.614,plinth+2.57,1.29,.209,.062,0xfff5d3,bulb,.393)
   })
   at(0,zMidS+.005,0,()=>steps(3.848,1.434,plinth,4,0xbebcb4))
  }else{
   // 海外1南面。2016、2017 和 2020 的照片都是底层护栏，上面五层阳台。
   // 中间六间用浅弧栏板，东、西两段退后，半间处是方形小挑台。墙上两台外机共用一根立管。
   function dormFront(count,span,centre,inner,edge,salt){
    const pitch=span/count,depth=edge-inner,mid=(inner+edge)*.5,clad=0xf6f2e7
    const central=count===6,side=centre<0?-1:1
    B(centre,mid,roofY-.217,span+.043,depth+.064,.232,porcelain,6)
    for(let k=0;k<=count;k++){
     const px=centre+(k-count*.5)*pitch
     B(px,mid-.064,plinth,.137,depth-.05,roofY-plinth-.189,clad,48)
     if(k>0&&k<count&&(central?k%2:side>0?k===2:k===1))
      B(px,edge+.267,plinth-.169,.079,.107,roofY-plinth+.271,0xd5d0c1)
    }
    for(let j=0;j<f;j++){
     const y=plinth+j*F
     if(j)B(centre,mid,y-.132,span,depth,.239,0xe5e1d8,6)
     for(let k=0;k<count;k++){
      const bx=centre+(k+.5-count*.5)*pitch,mul=lit(salt,k,j),u=central?k:side<0?2-k:k
      if(!j){
       // 草坪这面连成一排白矮墙和细护窗，入口在北侧梯间。
       B(bx,mid,plinth-.078,pitch-.083,depth,.796,clad,48)
       B(bx,inner+.074,plinth+.718,pitch-.345,.162,2.246,0x4b5555,14,mul)
       B(bx,edge-.104,plinth+.741,pitch-.094,.069,2.252,0xbab8aa,25)
       B(bx,edge-.058,plinth+1.846,pitch-.088,.081,.061,0xa09c8e)
       B(bx,edge-.084,plinth+.701,pitch-.041,.156,.085,0xc0b9ac,6)
       continue
      }
      B(bx,edge-.104,y-.126,pitch+.017,.189,1.239,clad,48)
      if(central){
       B(bx,edge+.13,y-.119,pitch*.466,.184,1.217,clad,48)
       for(let s of duo)B(bx+s*pitch*.361,edge+.029,y-.119,pitch*.318,.191,1.217,clad,48,0,s*.342)
       B(bx,edge+.058,y+1.098,pitch-.019,.351,.045,0xe6e1d3,6)
      }else{
       const dir=side*(u===2?-1:1)
       B(bx+dir*pitch*.136,edge+.126,y-.116,pitch*.731,.297,1.238,clad,48)
       B(bx-dir*pitch*.225,edge+.126,y-.101,.119,.319,1.231,0xe3dbc8,48)
       B(bx+dir*pitch*.141,edge+.116,y+1.1,pitch*.73,.334,.052,0xe8e2d6,6)
      }
      const direction=central?1:side*(u===1?-1:1),left=bx-direction*pitch*.21,right=bx+direction*pitch*.206
      const pale=mul<.256?0x506473:mul<.577?0x617778:0x435a5f
      B(left,inner+.068,y+.163,pitch*.326,.155,2.692,0x37464a)
      B(left,inner+.154,y+.227,pitch*.298,.067,2.082,pale,15,mul)
      B(left,inner+.167,y+2.382,pitch*.301,.092,.401,0x465054,15,mul*.671)
      B(left,inner+.183,y+2.302,pitch*.343,.102,.086,0x354243)
      B(right,inner+.068,y+.211,pitch*.258,.167,1.96,0x505552)
      if((central&&k===5&&j===2)||(!central&&side<0&&k===0&&j===4)){
       B(right,inner+.172,y+.275,pitch*.229,.074,1.827,0x202e33)
       B(right+direction*pitch*.071,inner+.384,y+.297,pitch*.207,.086,1.846,0x567077,28,.327,direction*.942)
      }else B(right,inner+.167,y+.247,pitch*.225,.078,1.861,mul<.134?0x9f8f70:pale,mul<.134?0:15,mul*.69)
      const s=central?(k%2?-1:1):side*(u===1?1:-1),ax=bx+s*(pitch*.5-.437)
      B(ax,edge+.433,y+.323,.697,.458,.586,0xd3cebf,condenser)
      B(ax,edge+.434,y+.267,.761,.493,.07,0x908779)
      B(ax+s*.235,edge+.321,y+.151,.064,.181,.674,0x928775)
      if((u+j)%3===1){
       overheadBar(right+direction*.324,inner+.112,y+2.428,right+direction*.432,inner+.287,y+2.125,.042,0xaba899)
       B(right+direction*.438,inner+.293,y+1.448,.05,.055,.733,0xbdb7ac)
      }
      if(central&&k===1&&j===3||!central&&side>0&&u===0&&j===2){
       B(bx,edge-.295,y+2.317,pitch*.863,.038,.042,0x938d82)
       for(let i=0;i<2;i++){
        const u=bx+.409*i-.192,c=i?0x353e45:0x545866
        B(u,edge-.283,y+1.566,.301,.073,.658,c)
        B(u,edge-.281,y+1.955,.449,.079,.242,c)
        B(u,edge-.284,y+2.197,.059,.067,.148,0x918b7b)
       }
      }
     }
    }
   }
   dormFront(6,14.57,0,zMainS,zMidS,seed)
   for(let s of duo){
    const span=(W-midW)*.5-endW
    dormFront(3,span,s*(midW+span)*.5,zSideIn,zMainS,seed+s+8)
    B(s*(midW*.5-.147),midZ,plinth,.307,midProj+.059,roofY-plinth,wallC,48)
    B(s*7.251,zMidS+.081,plinth,.108,.126,roofY-plinth+.288,0xd0c8ba)
    B(s*(W*.5-.137),zMainS+.058,plinth,.103,.117,roofY-plinth+.191,0xcec9bb)
    at(s*(W*.5),zMainS-.527,s*H,()=>{
     for(let j=1;j<f;j++){
      const y=plinth+j*F
      B(0,.181,y+.351,.729,.457,.648,0xd2cdbe,condenser)
      B(0,.182,y+.284,.799,.494,.074,0x8e8777)
     }
    })
   }
  }
  // 北侧两座错位突出小塔（x=-6.51与7.02，宽3，z=-4.9，d=3.62）
  const twTop=roofY+(isSecond?.846:1.55)
  for(let tx of [-6.51,7.02]){
   B(tx,twZ,plinth,twW,twD,twTop-plinth-.34,wallC,isSecond?48:stone)
   // 黑色塔顶檐口与压顶（北出0.115m至-6.825，保证总南北进深严格13.65m）
   B(tx,twZ,twTop-.34,twW+.24,twD+.20,.34,blackCornice,cornice)
   B(tx,twZ,twTop,twW+.28,twD+.23,.14,capC,roof)
   at(tx,zTwN,PI,()=>{
    if(isSecond){
     // 篮球场边的实景，墙角有浅蓝挑檐。梯间短窗嵌在白瓷砖墙里，二楼有竖栏。
     B(0,.116,3.164,twW+.106,.623,.25,0x89acb7,48)
     B(0,.198,3.397,twW+.113,.661,.088,0x6c92a4,6)
     for(let j=0;j<f;j++){
      const y=plinth+j*F+.719
      B(0,.073,y,1.28,.136,1.719,0x4b6268,15,lit(seed+33,3,j))
      for(let s of duo){
       B(s*.624,.118,y,.068,.126,1.717,0xbfc4c4)
       B(s*.194,.154,y,.053,.073,1.711,0xb4bebb)
      }
      B(0,.135,y+1.221,1.268,.112,.056,0xbac1bf)
      B(0,.104,y-.064,1.354,.203,.081,0xc7cbc6)
      if(j<2){
       B(0,.219,y,1.286,.063,1.704,0x787e7a,52,.615)
       for(let h of [.027,.921,1.661])B(0,.234,y+h,1.344,.084,.058,0x8d908b)
      }
     }
    }else{
     B(0,.04,plinth+F+.22,1.62,.16,twTop-plinth-F-.85,0x335163,curtain,.66)
     for(let j=1;j<f;j++)B(0,.10,plinth+j*F-.08,2.04,.20,.28,shadeC,cornice)
     B(0,.04,plinth,1.52,.16,2.38,0x2a4250,curtain,.58)
     B(0,.06,plinth+2.40,1.92,.18,.16,blackCornice,cornice)
    }
    if(!isSecond){
     // 楼梯从楼后伸出，门扇朝向按塔身和楼间小道推定。
     for(let s of duo){
      B(s*.811,.124,plinth,.121,.223,2.453,0xdddcd3,6)
      B(s*.126,.193,plinth+.855,.037,.113,.693,0xbab6a2)
     }
     B(0,.152,plinth,.068,.092,2.333,0x9ba39f)
     B(0,.146,plinth+1.954,1.558,.127,.069,0xadb6b1)
     B(0,.547,plinth+2.571,2.377,1.327,.182,0xbabab0,6)
     B(0,.571,plinth+2.738,2.487,1.452,.096,0x858782,6)
     at(0,.183,0,()=>steps(2.285,1.338,plinth,4,0xc4beaf))
     for(let j=1;j<f;j++){
      B(0,.174,plinth+j*F+.274,.063,.117,F-.486,0xb1b9b8)
      B(0,.172,plinth+j*F+1.679,1.518,.132,.081,0xb1b9b8)
     }
    }
   })
  }

  // 北主立面（避开两座北塔范围 [-8.01..-5.01] 与 [5.52..8.52]）
  const northCols=[-13.60,-10.25,-3.20,.25,3.70,10.35,13.65]
  at(0,zMainN,PI,()=>{
   if(isSecond){
    // 数院篮球近照，两座方形梯间夹着浅蓝小檐，白瓷砖正面在中央下凹成弧。
    at(-.251,0,0,()=>{
     const clad=0xf2f0e9,blue=0x87aebf,band=0x55504c
     B(0,.077,.681,2.68,.193,2.647,0x3e5358,15,.363)
     for(let s of duo){
      B(s*.926,.174,.699,.083,.097,2.565,0x869092)
      B(s*.121,.225,1.537,.041,.141,.753,0xc1baa3)
      B(s*1.309,.194,.663,.134,.142,2.644,0xc8c8bf)
      B(s*1.948,3.087,.057,.419,.606,3.274,clad,48)
      B(s*1.951,3.069,.053,.547,.737,.368,0xb4b4a9,stone)
      B(s*2.829,3.533,3.317,1.704,.689,.281,blue,48)
      B(s*2.847,3.545,3.613,1.726,.694,.066,0x6a8b9b,6)
      B(s*3.45,3.469,.128,.228,.232,3.262,0xdee1d8,48)
     }
     B(0,.168,.701,.073,.081,2.616,0x97a2a3)
     B(0,.182,2.838,2.608,.088,.078,0xa1afaf)
     B(0,1.821,.043,3.684,3.528,.673,0xc6c3b9,stone)
     B(0,1.81,3.373,7.297,3.751,.269,clad,6)
     B(0,1.708,3.631,7.341,3.743,.077,0x969c99,6)
     B(0,2.273,3.312,1.215,.284,.069,0xffe6ca,bulb,.51)
     B(-1.526,3.958,3.337,.98,.103,.094,0xc5c6bd)
     B(-1.879,3.997,3.246,.184,.243,.146,0xa5aaa7)
     B(-1.196,4.033,3.243,.073,.223,.139,0x82837d)
     at(0,3.554,0,()=>steps(3.608,1.584,.72,4,0xc9c6b7))
     // 两头低、中间尖起再凹下去的门楣。深灰压顶只沿外轮廓走一遍。
     B(0,3.738,3.22,4.077,.353,1.087,clad,48)
     const top=x=>x<.512?.585*(1-Math.sqrt(max(0,1-x*x/.262144))):.585*(2.048-x)/1.536
     for(let i=-15;i<=15;i++){
      const x=i*.131,h=top(abs(x))
      B(x,3.739,4.294,.132,.367,h+.061,clad,48)
      B(x,3.742,4.332+h,.141,.436,.078,band,6)
     }
     // 小牌能辨认「海外学…」「二号楼 NO.2」，上行其余字据校方《海外学生公寓住宿须知》补足。
     B(.177,3.939,3.492,1.234,.089,.759,0x363c41)
     lettering(.178,4.004,4.051,'海外学生公寓',1.111,.171,0xc9cabe)
     B(.178,3.991,3.848,1.051,.032,.027,0x7b8081)
     lettering(-.076,4.004,3.687,'二号楼',.573,.187,0xd3d2c7)
     lettering(.491,4.004,3.678,'NO.2',.468,.15,0xc7c9c2)
    })
   }
   for(let ci=0;ci<northCols.length;ci++){
    let lx=-northCols[ci]
    for(let j=0;j<f;j++){
     if(isSecond){
      if(ci===3&&!j)continue
      const y=plinth+j*F+.824,w=ci>1&&ci<5?2.588:2.07
      B(lx,.067,y,w,.166,1.931,0x526a6b,15,lit(seed+19,ci,j))
      for(let h of [-1,0,1])B(lx+h*w*.249,.158,y,.062,.068,1.902,0xbec8c4)
      B(lx,.153,y+1.377,w,.084,.066,0xbfc8c7)
      B(lx,.121,y-.071,w+.107,.215,.093,0xc5c9c2)
     }else B(lx,.04,plinth+j*F+.94,2.05,.14,1.76,glassC,sash,lit(seed+19,ci,j))
    }
    if(ci===1||ci===5){
     for(let j=1;j<f;j++)B(lx+(ci===1?-1.22:1.22),.18,plinth+j*F+.82,.82,.38,.60,0xeceae2,condenser)
    }
   }
   if(!isSecond)for(let j=2;j<f;j+=2){
    let y=plinth+j*F-.08
    B(11.95,.08,y,7.60,.16,.14,shadeC,cornice)
    B(-.25,.08,y,10.20,.16,.14,shadeC,cornice)
    B(-12.05,.08,y,7.10,.16,.14,shadeC,cornice)
   }
  })

  // 海外1靠东9的山墙在校方照片中为窄白墙。收水管沿靠北一边落下。
  if(!isSecond)for(let s of duo){
   B(s*(W*.5+.072),-2.705,.166,.116,.123,roofY-.127,0xb7b7ad)
   B(s*(W*.5+.071),-2.705,.041,.15,.166,1.162,0x868889)
   if(s<0)at(-W*.5,mainZ,-H,()=>{
    for(let j=0;j<f;j++)B(0,.054,plinth+j*F+.926,1.317,.143,1.676,glassC,sash,lit(seed+27,2,j))
   })
  }

  // 屋面和女儿墙。
  B(0,mainZ,roofY,W-.64,mainD-.64,.14,deckC,roof)
  B(0,midZ,roofY,midW-.64,midProj-.16,.14,deckC,roof)
  // 女儿墙围合
  B(0,zMainN+.17,roofY,W,.34,paraH,wallC,cornice)
  B(0,zMidS-.17,roofY,midW,.34,paraH,wallC,cornice)
  for(let s of duo){
   let sideSpan=(W-midW)*.5
   B(s*(W*.5-.17),mainZ,roofY,.34,mainD-.68,paraH,wallC,cornice)
   B(s*(midW*.5+sideSpan*.5),zMainS-.17,roofY,sideSpan,.34,paraH,wallC,cornice)
   B(s*(midW*.5-.17),midZ,roofY,.34,midProj-.34,paraH,wallC,cornice)
  }
  // 草地上可见中间一段加高的白色女儿墙，背后是较深的防水层。
  B(0,zMainN+.14,roofY+paraH,W+.27,.441,.12,0xb9afa0,6)
  B(0,zMidS-.183,roofY+paraH,midW+.174,.441,isSecond?.183:.831,porcelain,stone)
  for(let s of duo){
   let sideSpan=(W-midW)*.5
   B(s*(W*.5-.14),mainZ,roofY+paraH,.355,mainD-.62,.102,0xb6ae9d,6)
   B(s*(midW*.5+sideSpan*.5),zMainS-.14,roofY+paraH,sideSpan+.113,.438,.112,0xe3dbcf,6)
   B(s*(midW*.5-.14),midZ,roofY+paraH,.414,midProj-.28,isSecond?.182:.846,shadeC,6)
  }
  // 屋顶低矮机电与太阳能
  if(isSecond){
   eastReservoir(5.248,-1.205,roofY+.148)
   for(let j=-3;j<=4;j++)B(j*3.233,.151,roofY+.126,.274,.274,.539,0xc3c4bf)
   B(.244,.158,roofY+.233,28.488,.095,.107,0xbcbec1)
  }
  else{
   B(0,.254,roofY+.151,29.131,.173,.166,0x868c89)
   for(let u of [-11.59,-3.884,3.886,11.715]){
    B(u,.253,roofY+.218,1.474,.836,.617,0xb2b4ad,6)
    B(u,.251,roofY+.818,1.19,.576,1.892,0xe8e5dc,6)
    B(u,.251,roofY+2.709,1.376,.721,.103,0x8f928e,6)
   }
  }
 }

 // 海外3东西向长楼，正面两个楼梯开口，两座屋顶机房贴北沿。朝操场的侧墙中间只有一列窄窗。
 function buildOverseas3(){
  const W=32.337,D=10.692,f=6,F=3.052,h=.433+f*F,clad=0xf3f3ed,cap=0xc7c5bf,glass=0x4a6774
  cover(0,0,W,D)
  B(0,0,0,W+.143,D+.144,.434,0x8b8b82,stone)
  B(0,-.579,.428,W,D-1.158,h-.628,clad,48)
  parapetRoof(W,D,h,.563,clad,0x3e4145,cap,.156)
  B(0,-3.735,h+.141,W-.846,2.317,.061,0x77716c,roofFelt)
  B(0,-2.539,h+.172,W-.7,.091,.124,0xa1958a,6)
  // 从运动场方向看海外3，两座白色梯间伸到屋檐上方。两翼各两格，中间六格。
  // 航拍只看清高层。底部进深、推拉窗开合和背面开间按同组宿舍推定。
  const z=D*.5,stair=3.767,bay=(W-2*stair)/10,flank=3*bay+stair*.5
  const slab=0xe5e6de,steel=0x939b98,step=.433
  function rooms(count,cx){
   const span=count*bay
   for(let k=0;k<=count;k++){
    let x=cx+(k-count*.5)*bay
    B(x,z-.661,step,.154,1.126,h-.612,clad,48)
   }
   B(cx,z-.512,h-.472,span+.069,1.274,.44,clad,48)
   for(let j=0;j<f;j++){
    const y=step+j*F
    B(cx,z-.531,y-.083,span+.032,1.287,1.023,clad,j?6:48)
    B(cx,z-.486,y+.906,span+.056,1.253,.098,0xd8d8cf,6)
    if(j)B(cx,z-.484,y-.127,span+.038,1.273,.104,slab,6)
    for(let k=0;k<count;k++){
     const x=cx+(k+.5-count*.5)*bay,rank=lit(151,k+floor(cx+18),j),open=rank<.184
     B(x,z-1.099,y+.817,bay*.814,.177,1.771,tint(glass,.901+rank*.251),14,rank)
     B(x,z-.568,y+2.564,bay+.007,1.143,.382,clad,48)
     B(x+.096,z-1.007,y+.97,.065,.128,1.592,0xaeb6b2)
     if(open){
      B(x-.468,z-1.004,y+.941,.827,.051,1.323,0x2f4149)
      B(x-.057,z-.942,y+.961,.618,.076,1.279,0x455963,14,.148)
     }else if(rank>.704)B(x+.412,z-.98,y+1.024,.511,.085,1.512,rank>.884?0xa3aba4:0x85948f)
     if(k%2&&j){
      const ax=x-.421
      B(ax,z-.178,y+1.051,.739,.459,.593,0xdce0da,condenser)
      B(ax,z-.182,y+.962,.82,.524,.091,0x858b89)
      B(ax-.363,z-.223,y+1.027,.06,.064,.829,0xbac3be)
     }
    }
   }
  }
  rooms(6,0)
  for(let s of duo){
   rooms(2,s*(W*.5-bay))
   at(s*flank,z,0,()=>{
    // 两道梯间中间开槽，顶段在正面是实墙。浅色平檐下留出约两米宽的门洞。
    B(0,-.861,step,stair,.628,h-step+.861,clad,48)
    for(let side of duo){
     B(side*(stair*.5-.37),-.276,.074,.739,1.286,h+.943,clad,48)
     B(side*(stair*.5-.081),.349,.131,.152,.237,h+.853,0xf1f0e9,6)
    }
    for(let j=1;j<f-1;j++){
     const y=step+j*F
     B(0,-.526,y+.289,2.312,.158,2.476,0x637175,14,lit(186,j,s+1))
     B(0,-.05,y-.073,2.339,1.044,.516,clad,48)
     B(0,-.086,y+2.759,2.287,1.011,.361,slab,48)
     for(let side of duo)B(side*1.031,-.118,y+.434,.146,.979,2.372,slab,6)
     B(0,.335,y+.994,2.172,.096,.081,steel)
     for(let r=-2;r<=2;r++)B(r*.352,.329,y+.409,.043,.052,.572,steel)
    }
    B(0,.217,h-F-.222,stair-.188,.452,F+1.274,clad,48)
    B(0,-.611,h+1.019,stair+.136,2.184,.135,0xe7e4d9,6)
    B(0,-.637,h+1.147,stair+.097,2.075,.082,0xbebfb6,6)
    B(0,-.053,step,2.228,.84,3.229,0xb7bdb7,6)
    B(0,.388,step,1.938,.169,2.691,0x293d48,15,.386)
    for(let side of duo){
     B(side*.965,.457,step,.123,.211,2.709,steel)
     B(side*.116,.516,step+.863,.043,.122,.723,0xc6b99f)
     B(side*1.072,.358,step,.133,.467,3.056,clad,6)
     B(side*1.139,1.018,.079,.114,.112,3.48,0x7f8986)
    }
    B(0,.49,step,.074,.11,2.69,steel)
    B(0,.49,step+2.093,1.883,.119,.097,steel)
    B(0,.489,step+2.683,1.962,.112,.086,steel)
    B(0,.168,step+2.769,2.018,.722,.296,0xe2e4dd,6)
    B(0,.628,step+3.106,2.552,1.503,.169,clad,6)
    B(0,.629,step+3.264,2.64,1.573,.096,cap,6)
    B(0,.717,step+3.032,.927,.233,.109,0xffebcd,bulb,.46)
    at(0,.281,0,()=>steps(2.014,1.097,step,3,0xc3beb2))
   })
  }
  for(let i=0;i<16;i++){
   const x=(i-7.5)*W/16
   for(let j=0;j<f;j++){
    const y=step+j*F,shade=lit(157,i,j)
    B(x,-z-.067,y+.876,1.386,.16,1.751,tint(glass,.89+shade*.204),14,shade)
    B(x,-z-.142,y+.793,1.516,.254,.099,0xdddcd3)
   }
  }
  for(let j=1;j<f;j++)B(0,-z-.062,step+j*F-.104,W+.096,.171,.148,slab,6)
  for(let s of duo){
   at(s*W*.5,0,H*s,()=>{
    for(let j=0;j<f;j++){
     B(0,.067,.427+j*F,D+.036,.144,.154,0xd4d1c7,6)
     B(.189,.081,1.289+j*F,1.187,.218,1.583,0x566f79,14,lit(171,1,j))
     for(let side of duo)B(.189+side*.198,.194,1.317+j*F,.044,.062,1.528,0xe3e3dc)
     B(.189,.209,2.507+j*F,1.239,.066,.059,0xe7e5dc)
     B(.189,.187,2.895+j*F,1.384,.337,.111,0xe6e5dd,6)
     // 74.84 秒东山墙二层的灰色小牌只可辨位置和明暗。
     if(s>0&&j===1){
      B(-4.281,.148,1.546+j*F,.916,.086,.454,0xb5b9b6)
      B(-4.477,.198,1.616+j*F,.247,.061,.311,0x89959c)
      B(-4.11,.197,1.649+j*F,.327,.065,.217,0xa1a9ad)
     }
    }
   })
   roofBox(s*9.168,-2.461,h+.141,3.635,2.81,1.267,0xd2cebd,0x87796d)
   for(let j=1;j<6;j++)B(s*(j*2.541),-3.268,h+.144,.244,.265,.382,0xb6b3a8)
  }
 }

 function buildDorm9(){
  const w=34.296,d=11.9,f=6,F=3.08,plinth=.58,roofY=plinth+f*F
  const balS=1.50,balN=1.40,zS=d*.5,zInS=zS-balS,zN=-d*.5,zInN=zN+balN
  const wallC=0xece9e1,galC=0xdedbcf,railCap=0xf0f1ec,plinthC=0xcac8bd
  const deckC=0x393a3c,capC=0xcbc5bb,glassC=0x3a5869
  cover(0,0,w,d)

  // 勒脚、内芯与四角端墙翼
  const bodyH=roofY-.24-plinth
  B(0,0,0,w+.18,d+.18,plinth,plinthC,stone)
  B(0,0,0,w+.214,d+.217,.151,0x939388,stone)
  B(0,(zInN+zInS)*.5,plinth,w,zInS-zInN,bodyH,wallC,stone)
  const endW=.249,innerW=w-endW*2,bays=12,bayW=innerW/bays
  for(let s of duo){
   B(s*(w*.5-endW*.5),zInS+balS*.5,plinth,endW,balS,bodyH,wallC,stone)
   B(s*(w*.5-endW*.5),zInN-balN*.5,plinth,endW,balN,bodyH,wallC,stone)
  }

  // sj3103 能看到东9一楼朝草地的护栏从头连到尾。二层起是十二格浅折阳台。
  // 晾衣杆、窗内层、叠放在栏板上的薄毯和朝西山墙是不同深度，斜看时仍有间隙。
  const panel=0xf8f5e9,hue=[0x444f5a,0x353d45,0x56515a,0x999d9a,0x8e9292,0xc8c9c6,0xf1ecdf,0x95adbc,0xae6f7b,0x604157,0x486276,0x35505f,0x617867,0x984240]
  function drying(bx,y,j,k){
   const variant=(j*19+k*11+j*k*3)%17
   if(variant===0||variant===2||variant===9&&j===5)return
   const n=1+(variant%4!==1)+(variant===4||variant===7||variant===12)
   for(let i=0;i<n;i++){
    const t=(j*11+k*23+i*19+j*k)%29,m=t%5
    const x=bx+.102+.084*sin(i*6.673+k*4.993+j*2.382)+(i-(n-1)*.5)*.485
    const z=zS-.683+.039*cos(2.15*i+k*5.31+j*1.349),c=hue[(t+4*i+5*j)%hue.length]
    const hh=.458+.094*(t%7),w0=m===3?.267:.339+.038*(t%3)
    B(x,z,y+2.281,.041,.042,.194,0x726b61)
    B(x,z,y+2.261,w0+.047,.064,.064,0x8b8171)
    if(m===2){
     for(let s of duo)B(x+s*.087,z,y+2.293-hh,.139,.067,hh,c)
     B(x,z-.024,y+2.143,.324,.064,.158,c)
    }else{
     B(x,z,y+2.301-hh,w0,.092,hh,c)
     if(m!==3){
      B(x,z,y+2.032,w0+.146,.113,.221,tint(c,.958))
      if(m===0)B(x+.063,z+.049,y+2.338-hh,.057,.016,hh-.087,tint(c,.778))
     }
    }
   }
   if(j===4&&k===1||j===2&&k===8||j===3&&k===5){
    const col=j===4?0xa6bbc9:j===2?0xa74e4b:0xddd6c6
    const x=bx+(j===4?.232:-.172)
    B(x,zS+.183,y+1.019,.764,.344,.085,col)
    B(x,zS+.288,y+.147,.763,.084,.897,col)
    B(x-.081,zS+.311,y+.107,.587,.071,.082,tint(col,.912))
   }
  }
  for(let j=0;j<f;j++){
   const y=plinth+j*F
   if(j){
    B(0,zInS+balS*.5,y-.103,w-.058,balS,.202,wallC,cornice)
    B(0,zS-.682,y+2.483,innerW,.047,.054,0x8d8981)
   }
   for(let k=0;k<bays;k++){
    const bx=(k-(bays-1)*.5)*bayW,litC=lit(127,k,j),h=j?1.128:.874
    const accent=litC<.303?0x3b4b52:litC<.598?0x6a7c7b:0x526674
    B(bx,zS-.124,y-.101,bayW-.01,.211,h,panel)
    if(j){
     B(bx,zS+.137,y-.106,bayW*.573,.229,h,panel)
     for(let side of duo)B(bx+side*bayW*.394,zS-.002,y-.104,bayW*.287,.19,h,panel,0,0,side*.461)
     B(bx,zS+.164,y-.153,bayW*.562,.174,.059,0xdad8cf)
     B(bx,zS+.154,y+1.009,bayW*.583,.252,.051,0xedeae1,6)
    }
    B(bx-.081,zInS+.096,y+.18,bayW*.762,.213,2.399,accent,sash,litC)
    if(j){
     B(bx-bayW*.342,zS-.276,y+1.095,.676,.526,.572,0xdfddd3,condenser)
     B(bx-bayW*.343,zS-.224,y+1.033,.749,.573,.089,0x8c8e87)
     B(bx-.931,zS-.32,y+1.671,.693,.381,.061,0xcac8c1,6)
     if(litC<.184||litC>.886){
      B(bx+.449,zInS+.206,y+.912,.927,.037,1.334,0x34434b)
      B(bx+.733,zInS+.381,y+.971,.544,.069,1.197,0x4f676b,15,.196,-.603)
     }
     drying(bx,y,j,k)
    }else{
     B(bx,zS-.173,y+.762,bayW-.048,.046,2.205,0x8d8475,25)
     for(let dy of [.748,1.386,2.146])B(bx,zS-.147,y+dy,bayW,.078,.054,0x998d80)
     B(bx,zS-.172,y+.764,.053,.068,2.118,0x847b6e)
    }
   }
  }
  for(let k=0;k<=bays;k++){
   const x=(k-bays*.5)*bayW
   B(x,zS-.369,plinth,.125,.367,bodyH,wallC)
   if(k%2===1)B(x,zS-.641,plinth+.314,.063,.074,bodyH-.381,0xd8d3c7)
  }
  for(let s of duo){
   at(s*w*.5,0,s*H,()=>{
    // 西端朝草坪的一侧为白色实墙和浅灰腰线。东端每层各一对竖窄窗。
    B(0,.036,plinth,d+.022,.107,bodyH,0xe7e6dd)
    for(let k=0;k<f;k++){
     const y=plinth+k*F
     B(0,.092,y+.006,d+.067,.083,.239,0xd7d3c7)
     if(s>0)for(let j of [-.304,.304])B(j,.138,y+.896,.458,.148,1.255,glassC,28,.242+.096*k)
    }
    if(s>0)B(.914,.143,0,.096,.127,roofY+.633,0xb5b3a9)
    else B(.014,.103,.112,d+.166,.128,.257,0xb4b4a8,stone)
   })
  }

  // 北向长灰白凹外廊（第二排外廊同样配置空调外机）
  at(0,zN,PI,()=>{
   for(let j=1;j<f;j++)B(0,-(balN-.03)*.5,plinth+j*F-.12,innerW,balN+.03,.24,wallC,cornice)
   for(let j=1;j<f;j++){
    let y=plinth+j*F+.12
    B(0,-.14,y,innerW,.20,1.02,galC,cornice)
    B(0,-.14,y+1.02,innerW,.12,.08,railCap,cornice)
   }
   for(let s of duo)B(s*(innerW+3)*.25,-.14,plinth,(innerW-3)*.5,.20,.96,galC,cornice)
   for(let cx of [-5,-3,-1,1,3,5].map(i=>i*bayW)){
    B(cx,-.40,plinth,.28,.28,bodyH,wallC,stone)
   }
   B(0,-balN+.04,plinth,2.10,.16,2.46,0x2e4654,curtain,.60)
   // 北侧中部开口，门洞的宽度和雨棚从两侧通廊反推。
   for(let s of duo){
    B(s*1.042,-balN+.11,plinth,.138,.22,2.462,0xa8aba5)
    B(s*.127,-balN+.159,plinth+.832,.031,.122,.676,0xd7cbb4)
    B(s*1.388,-.131,plinth,.225,.31,2.618,wallC)
   }
   B(0,-balN+.142,plinth,.076,.081,2.442,0xaeb4ad)
   B(0,-balN+.163,plinth+1.948,2.137,.092,.088,0xaeb4ad)
   B(0,-.134,plinth+2.551,3.254,2.257,.216,wallC,6)
   B(0,.948,plinth+2.572,3.408,.156,.147,0x969995,6)
   at(0,.021,0,()=>steps(2.832,1.435,plinth,4,0xbfbeb1))
   for(let k=0;k<bays;k++){
    let bx=-innerW*.5+(k+.5)*bayW
    for(let j=0;j<f;j++){
     if(j===0&&(k===5||k===6))continue
     let y=plinth+j*F+(j===0?.92:.18),wh=j===0?1.80:2.32
     B(bx,-balN+.04,y,bayW*.64,.14,wh,tint(glassC,.92+lit(139,k,j)*.15),sash,lit(139,k,j))
    }
   }
   // 北外廊空调外机（外伸0.26m）
   for(let ax of [-10.8,-3.9,3.9,10.8]){
    for(let j=1;j<f;j++)B(ax,.08,plinth+j*F+.28,.86,.36,.62,0xefede5,condenser)
   }
  })


  // 黑平顶与屋顶设备
  parapetRoof(w,d,roofY,.92,wallC,deckC,capC,.23)
  eastReservoir(1.767,-2.754,roofY+.14)
  B(.119,.566,roofY+.161,27.785,.111,.165,0x939da1)
  B(.114,.014,roofY+.166,.14,4.008,.173,0xaba199)
  for(let j=-5;j<=5;j++){
   B(2.482*j,.546,roofY+.231,.246,.348,.286,j%3?0x6b6a67:0xab8267)
   if(j%2)B(2.482*j,3.176,roofY+.137,.379,.582,.362,0x92938f)
  }
 }

 // 按传入单体 id 分发
 if(id==='eHome研')return buildYan()
 if(id==='eDorm')return eastTrackPair(false)
 if(id==='eHome2')return eastTrackPair(true)
 if(id==='eHome3')return buildDorm3()
 if(id==='eHomeov1')return buildOverseasTall(false)
 if(id==='eHomeov2')return buildOverseasTall(true)
 if(id==='eHomeov3')return buildOverseas3()
 if(id==='eHome9')return buildDorm9()
 eastTrackPair(false)
}

// 东区两组院落。北楼临桥，楼梯在屋脊下；南楼向院内升起一道单坡。
// 东端立面和连廊按跨河航拍，近处百叶、窗扇和瓦面按新公寓交付照片。
function eastDuplex(no){
 const south=no%2===0,alt=no>16,base=.64,F=south?3:3.04,eave=base+6*F
 const wallC=alt?0xeeefe9:0xf2f1ec,plinth=0xa5aaa8,trim=0xd8d9d2,alum=0xa9babc
 const tileC=alt?0x686d6d:0x717674,flashing=0x494f53,shadow=0x384548
 const g=(j,i,n)=>((no*17+j*29+i*13+n*3)%31+2)/35
 const west=south?[-22.05,5.65,-3.3,4.8]:[-21.05,6.15,-4.95,5.75]
 const east=south?[5.65,22.05,-4.745,.955]:[6.15,21.05,-5.85,3.25]

 function roofPlanes(x0,x1,z0,z1,outer){
  const left=outer?x0-.007:x0-.139,right=outer?x1+.139:x1+.002
  const mid=(left+right)*.5,w=right-left,d=z1-z0
  const ridge=south?z0-.04:(z0+z1)*.5-.052
  const rise=south?(outer?2.176:2.696):(outer?2.873:3.087)
  const run=z1-ridge+.191
  B(mid,(z0+z1)*.5,eave-.319,w+.083,d+.437,.298,trim,cornice)
  for(let s of (south?[1]:duo)){
   const edge=s>0?z1+.22:z0-.22
   const span=abs(edge-ridge),a=atan2(rise,span),l=hypot(span,rise)
   B(mid,(edge+ridge)*.5,eave+rise*.5-.086,l+.036,w,.198,tileC,overheadSteel,a,H*s)
   if(outer){
    const cap=south?1.638:3.816
    B(right-cap/2-.073,(edge+ridge)*.5,eave+rise*.5+.017,l,cap,.086,south?0x81949a:0x77888f,overheadSteel,a,H*s)
   }
   // 分段瓦垄以及压住山墙的窄包边。坡面之下用白色台阶填足两端。
   for(let i=0;i<15;i++){
    const zc=ridge+(edge-ridge)*(i+.5)/15
    const h=rise*(15-i)/15-.043
    B((x0+x1)/2,zc-s*.097,eave-.119,x1-x0-.018,span/15+.007,h-.048,wallC)
    if(i%2===0)B(mid,zc,eave+rise*(14.5-i)/15+.048,w-.186,.068,.06,0x545c5e,roof)
   }
   B(outer?right:left,(edge+ridge)*.5,eave+rise*.5-.08,l+.072,.166,.256,0x9b9e99,overheadSteel,a,H*s)
   B(mid,edge,eave-.118,w,.219,.175,flashing,roof)
  }
  if(south)B(mid,ridge+.015,eave-.051,w,.244,rise+.144,trim,stone)
  B(mid,ridge,eave+rise+.008,w+.118,.238,.196,0x848780,roof)
  // 南坡每组两根白色短管，共用深色基座。外侧另有一根通气管。
  for(let f of outer?[.271,.728,.946]:[.109,.415,.754]){
   const x=left+w*f,a=f>.9?.351:alt?.411:.447,z=ridge+run*a,h=eave+rise*(1-a)
   B(x,z,h-.121,f>.9?.46:1.151,.422,.349,0x4d5152,roof)
   for(let r of (f>.9?[0]:duo)){
    B(x+r*.366,z,h+.217,.194,.186,.629,0xf0efde)
    B(x+r*.366,z,h+.819,.223,.218,.08,0xc5c4b7)
   }
  }
 }
 function door(x,z,dir,w=2.423){
  at(x,z,dir<0?PI:0,()=>{
   B(0,.091,.091,w,.224,2.727,0x364c53,curtain,.41)
   B(0,.228,2.18,w,.125,.119,alum)
   B(0,.225,.172,.107,.103,2.066,trim)
   B(0,.245,0,w+.38,.608,.168,plinth,stone)
   B(0,.429,2.798,w+.481,1.021,.192,trim,cornice)
   for(let s of duo)B(.172*s,.284,.932,.065,.089,.471,0xd9ceab)
  })
 }
 // 南面窗顶较深的横亮，在开启的移窗后还看得到内侧窗扇。
 function southWindows(x0,x1,z,bays,threshold,n=0){
  const w=x1-x0,pitch=(w-.624)/bays
  for(let i=0;i<=bays;i++){
   let x=x0+.312+pitch*i
   B(x,z+.134,.617,i===0||i===bays?.383:.251,.319,eave-.902,wallC,stone)
  }
  for(let j=n;j<6;j++){
   const y=base+F*j
   if(j===2||j===4)B((x0+x1)*.5,z+.182,y-.121,w-.106,.366,.183,trim,6)
   for(let i=0;i<bays;i++){
    const left=x0+.312+i*pitch,x=left+pitch*.5,shade=g(j,i,bays)
    if(!j&&i===threshold){door(x,z,1,min(2.327,pitch-.77));continue}
    const vent=(bays===1?!south:bays===5&&alt?i%2===0:(i+(south?1:0))%2===0)
    let vw=vent?min(.818,pitch*.204):0,wx=x+vw*.5,ww=pitch-.343-vw
    if(vent){
     const vx=left+.134+vw*.5
     B(vx,z+.074,y-.029,vw,.173,2.967,0x44504f,screenWall)
     for(let f=0;f<9;f++)B(vx,z+.171,y+.142+f*.323,vw,.092,.065,0x8d9898)
     B(vx,z+.168,y+.45,vw,.078,.085,alum)
     B(vx+vw*.5,z+.122,y-.019,.081,.211,2.991,trim)
    }
    const dark=tint(0x3f5e68,.86+shade*.23)
    B(wx,z+.028,y+.682,ww,.123,1.823,dark,51,shade)
    B(wx,z+.147,y+2.096,ww,.129,.071,alum)
    B(wx,z+.112,y+.602,ww+.048,.237,.084,0x93a7a9,6)
    if(shade<.332){
     const side=i%2===0?1:-1
     B(wx+side*ww*.222,z+.119,y+.749,ww*.268,.102,1.313,0x20353a)
     B(wx+side*ww*.088,z+.177,y+.718,.056,.084,1.399,alum)
     if(shade<.151)B(wx+side*ww*.284,z+.181,y+.762,.173,.061,.452,[0x94674e,0x688c88,0x7988a6][j%3])
    }
   }
  }
 }

 // 南排西翼保留凹进的窗廊。连楼挡住的部分不再连续绘窗。
 function recessed(x0,x1,z){
  const w=x1-x0-.732,c=(x1+x0)*.5,n=8
  B(c,z-.323,0,w,1.031,.251,plinth,stone)
  for(let j=0;j<6;j++){
   const y=base+j*F,py=j?y-.083:.242
   B(c,z-.327,py,w,1.136,.183,trim,6)
   B(c,z+.092,py+.177,w,.213,j?.765:.516,wallC,stone)
   B(c,z+.152,py+(j?.93:.676),w,.174,.094,0x8b999d)
   lineOf(n,w,(u,dx,i)=>{
    const x=c+u,v=g(j,i,12)
    B(x,z-.766,y+.257,dx-.464,.123,2.218,0x405a64,sash,v)
    if((i+j+no)%4===0){
     const s=i%2?1:-1
     B(x+s*(dx*.5-.547),z-.452,y+1.61,.738,.452,.576,0xe2e3db,19)
     B(x+s*(dx*.5-.547),z-.443,y+1.538,.854,.548,.076,0x818e91)
    }else if(v<.422){
     B(x,z-.245,y+2.255,dx-.531,.064,.052,0x879290)
     B(x+(v-.2)*2,z-.247,y+1.263,.641,.081,1.018,[0xc3c9ca,0xb2a079,0x71889a,0x8b6658][(j+i)%4])
    }
   })
  }
  for(let i=0;i<=n;i++){
   let x=c+w*(i/n-.5)
   B(x,z-.395,.182,i===0||i===n?.342:.198,.919,eave-.506,wallC,stone)
   if(i%2===0&&i>0&&i<n)B(x,z+.132,.64,.364,.196,eave-.963,trim,6)
  }
 }
 // 两道连楼之间是内院。靠楼梯的小天窗低于两边的房间窗。
 function courtFace(a,b,z,dir,bays,entrance){
  const pitch=(b-a-.521)/bays
  for(let j=0;j<6;j++){
   const y=base+j*F
   if(j===2||j===4)B((a+b)*.5,z+dir*.07,y-.118,b-a,.201,.174,trim,6)
   for(let i=0;i<bays;i++){
    let x=a+.26+(i+.5)*pitch,v=g(j,i,3)
    if(i===entrance&&!j){door(x,z,dir,min(pitch-.114,2.211));continue}
    const low=i===entrance
    B(x,z+dir*.036,y+(low?.43:.811),pitch*(low?.513:.698),.148,low?2.069:1.622,0x465c64,low?15:27,v)
    if(low||j<2)B(x,z+dir*.129,y+(low?.348:.738),pitch*(low?.554:.748),.266,.102,trim,6)
   }
  }
 }
 function endFace(x,z0,z1,side){
  const d=z1-z0,mid=(z0+z1)/2,offset=side>0?1:-1
  at(x,mid,side*H,()=>{
   for(let s of duo)B(s*(d/2-.219),.068,.442,.304,.228,eave-.539,trim,stone)
   for(let j=0;j<6;j++){
    const y=base+j*F
    if(j===2||j===4)B(0,.069,y-.127,d+.029,.231,.219,trim,6)
    if(!south){
     B(-.143,.086,y+.484,1.161,.218,1.949,0x30414b,28,g(j,1,4))
     B(.037,.221,y+.443,.075,.104,2.003,alum)
     B(.599,.159,y+.859,.346,.174,1.106,0x748083,18)
     B(-.067,.227,y+.437,1.637,.16,.079,trim,6)
     if(side>0&&no===15)B(d*.5-.709,.098,y+.824,.714,.224,1.506,0x32434b,28,g(j,2,8))
    }
    if(south||no===17){
     let u=offset*(.608-d*.5)
     B(u,.047,y+.441,.57,.139,2.037,0x526368,28,g(j,1,2))
     if(south)B(u,.143,y+.317,.639,.208,.106,trim,6)
    }
   }
   const cx=south?offset*(d*.5-1.01):0
   B(cx,.063,eave+.616,south?.807:1.213,.164,.691,0x9ba3a1,screenWall)
   B(cx,.108,eave+.562,south?.884:1.276,.253,.088,trim,6)
  })
 }

 for(let u of [west,east]){
  const [x0,x1,z0,z1]=u,outer=u===east,w=x1-x0,deep=south&&!outer?.861:0
  B((x0+x1)/2,(z0+z1-deep)*.5,0,w+.097,z1-z0-deep+.104,outer?.635:.64,plinth,stone)
  B((x0+x1)*.5,(z0+z1-deep)*.5,.633,w-.006,z1-z0-deep,eave-.749,wallC)
  if(deep){
   for(let side of duo)B((side===-1?x0:x1)-side*.202,z1-.433,0,.406,.881,eave-.13,wallC,stone)
  }
  cover((x0+x1)*.5,(z0+z1)*.5,w,z1-z0)
  roofPlanes(x0,x1,z0,z1,outer)
  endFace(outer?x1:x0,z0,z1,outer?1:-1)
 }
 const step=west[3]-east[3]
 for(let j=0;j<6;j++)B(west[1]+.063,east[3]+step*.5,base+j*F+.738,min(.196,step),step*.59,1.77,0x435b66,27,g(j,5,9))
 if(!south){
  eastFifteenFront(no)
  southWindows(-21.05,-16.761,west[3],1,-1)
  southWindows(-10.213,6.09,west[3],5,2)
  southWindows(6.2,10.211,east[3],1,-1)
  southWindows(17.608,21.044,east[3],1,-1)
 }else{
  courtFace(-21.976,-16.762,west[2],-1,2,-1)
  courtFace(-10.212,5.6,west[2],-1,5,2)
  courtFace(5.702,10.198,east[2],-1,2,-1)
  courtFace(17.622,22.021,east[2],-1,2,-1)
  recessed(west[0],west[1],west[3])
  southWindows(east[0]+.051,east[1],east[3],5,-1)
 }
}

// 2022 年启用的东区学生公寓。西端楼梯在两片白墙中间，南面的
// 阳台穿过几道横向过梁。两幢低翼由东端连廊合成一座院子。
function eastSolarHall(tall){
 const porcelain=0xf7f7f2,ash=0xd0d5d2,grey=0x8d99a1,glass=0x436077
 function wing(w,d,levels,bays,seed){
  const h=d*.5,step=3.06,y0=3.553,yCap=y0+step*levels
  const north=!tall&&bays===12,south=!tall&&!north
  const reach=1.245,run=w-.88,dx=run/bays,back=-h+.6
  const cuts=tall?[0,3,7,10]:[0]
  const steel=0x788590,base=0x677684,frame=0x3c505e,silver=0xe8e8de
  cover(0,0,w,d)
  B(.15,-1.09,0,w-1.63,d-3.38,y0-.16,0x858c92,stone)
  B(.15,-.1,y0-.338,w-.22,d-.13,.345,grey,6)
  B(0,h-1.385,.001,w-.51,2.995,.024,0x939b9c,stone)
  // 高楼首层架廊按交付时的照片向内退，两端以灰色柱子收住。
  for(let i=0;i<=bays;i+=2){
   const px=(i-bays/2)*dx
   B(px,h-.495,0,.531,.624,y0-.24,steel,stone)
   B(px,h-.495,.015,.565,.661,.329,0x66737c,stone)
   B(px,h-.492,3.054,.661,.706,.181,0xaeb7b8,cornice)
  }
  for(let i=0;i<bays;i++){
   const x=(i+.5-bays*.5)*dx
   if(!tall||i>1&&i<bays-2){
    B(x,h-2.758,.34,dx-.34,.166,2.511,0x354e5a,curtain,.419+.366*cos(i*2.648))
    B(x,h-2.65,.224,dx-.215,.242,.144,0xc7cbca,stone)
   }else B(x,h-2.753,.047,dx-.074,.177,2.981,0x76848c)
   if(!tall&&i%3===2)B(x,-h+.586,.86,dx*.8,.18,1.89,glass,sash,.78)
   if(i%2===0)B(x,h-1.86,3.165,.486,.325,.065,0xffefcc,bulb,.225)
  }
  const door=tall?-dx*2:north?-dx*5.45:dx*2.51
  at(door,h-2.6,0,()=>{
   B(0,.082,.101,2.673,.167,2.831,base,cornice)
   at(0,.157,0,()=>gateGlass(2.518,2.517,.198,0x344d5c,0x98a7b0),.074)
   B(0,.208,2.641,2.722,.188,.276,0x495b62)
   for(let s of duo){
    B(s*1.399,.148,.016,.2,.316,2.948,0x737d84)
    B(s*1.386,.325,1.421,.145,.06,.232,0x373e41)
   }
   if(tall)lettering(0,.328,2.796,'东21',1.286,.246,0xffefcc,false,true)
   else if(north){
    B(-.03,.411,.024,2.206,.212,2.581,0xa07447,cornice)
    for(let s of duo){
     B(-.03+s*.532,.51,.122,1.034,.076,2.404,0xb78342)
     B(-.03+s*.118,.561,1.053,.062,.096,.386,0x68574b)
     B(-.03+s*.532,.554,.321,.777,.038,.362,0x896b49,screenWall)
    }
   }
  })
  // 校方招租位置在东21楼下。沿兴吴路留出小店、咖啡和自助服务窗口。
  // 商铺先后与装饰缺少同一时间的街景，不使用未核定的品牌标识。
  if(tall)at(0,back,PI,()=>{
   const dark=0x34454b
   B(0,.104,.01,w-1.981,.246,3.217,0x76818b,stone)
   for(let s of duo)for(let i of [0,1,2]){
    const a=s*(12.516+i*2.637)
    B(a,.27,.534,2.135,.182,2.111,0x334f60,curtain,.341+.189*i)
    B(a,.353,.49,.094,.087,2.196,0x87979d)
    B(a,.37,.414,2.25,.308,.137,0xacb5b5,cornice)
   }
   function room(c,w,door,sign,name,col){
    at(c,.098,0,()=>{
     B(0,.312,.034,w+.057,.31,3.104,dark,stone)
     B(0,.48,.103,w-.148,.083,2.346,0x34484f,curtain,.172)
     B(0,.605,.028,w-.132,.286,.224,0x656e70,stone)
     B(0,.633,2.308,w+.03,.457,.313,dark,cornice)
     B(0,.657,2.529,w+.037,.523,.619,sign,cornice)
     B(0,.789,3.106,w+.074,.863,.092,0x59646a,cornice)
     B(0,1.071,3.114,w+.047,.381,.046,0x889496)
     for(let s of duo)B(s*(w*.5-.052),.601,.048,.127,.291,2.451,0x889399)
     at(door,.559,0,()=>gateGlass(1.842,2.274,.201,0x32494f,0x758184),.077)
     B(door,.788,.029,1.989,.421,.082,0xc1bdb4,stone)
     B(door,.712,1.246,1.768,.038,.063,0xc4d3cc)
     lettering(0,.941,2.838,name,col,.503,col>3?0xe8eeee:0xf3efe1,false,true)
     if(name==='便利店'){
      for(let y of [2.484,3.067])B(0,.957,y,w-.092,.088,.081,y>3?0x387450:0x2e6598,cornice)
      for(let j=-1;j<=1;j++){
       const q=.998+j*1.69
       B(q,.558,1.923,1.573,.107,.181,0xf2e4b9,bulb,.317)
       B(q,.547,.382,1.564,.134,1.406,0x486068)
       for(let l=0;l<3;l++){
        B(q,.629,.492+l*.35,1.598,.064,.066,0xd9dfcf)
        for(let t=-2;t<=2;t++)B(q+.283*t,.619,.558+l*.35,.205,.061,.231,[0xab7d46,0x8a9e73,0xba7561,0xd8b567,0xb7bfc1][(j+l+t+5)%5])
       }
       B(q-.788,.744,.176,.081,.103,2.171,0x848e8f)
      }
     }else if(name==='咖啡'){
      B(-.98,.559,.22,4.634,.125,.531,0x855f50)
      B(-.98,.667,.764,4.798,.213,.109,0xbd9b70,cornice)
      for(let q of [-2.597,-1.416,-.082,.955]){
       B(q,.612,.872,.382,.111,.314,0x825938)
       B(q,.662,.906,.306,.064,.202,0xac8856)
       B(q,.661,1.346,.287,.147,.079,0x977653,cornice)
       B(q,.601,1.657,.035,.046,.708,0x555246)
       B(q,.653,1.418,.218,.172,.183,0xead2a1,bulb,.314)
       B(q,.633,1.59,.297,.208,.106,0x806648,cornice)
       if(q<0){
        B(q+.366,.702,.866,.12,.139,.163,0xf0e8cf)
        B(q+.365,.699,1.021,.155,.158,.054,0xc6bcab)
       }
       B(q-.558,.751,.212,.054,.123,2.138,0x505959)
      }
     }else{
      B(.764,.592,.041,1.585,.284,2.324,0x748492)
      B(.764,.647,.352,1.318,.249,1.63,0xabb5bd,cornice)
      B(.764,.795,1.191,.913,.074,.625,0x253844)
      B(.764,.832,1.251,.774,.055,.483,0x557d95)
      B(.764,.88,.973,1.098,.328,.176,0x505f68)
      B(.764,.806,.691,.594,.049,.103,dark)
      B(.764,.844,2.124,1.37,.177,.108,0xdbe4de,bulb,.21)
     }
    })
   }
   room(-7.362,7.128,-2.427,0x406c60,'便利店',2.227)
   room(.026,7.462,2.434,0x334d47,'咖啡',1.449)
   room(6.039,4.312,-1.038,0x345e8e,'自助银行',3.087)
  })

  // 从南面可数出三排正立面分别是十四、十二和十四格。
  // 隔板贴近每格的右墙，每隔一层成对出现，并在相邻的彩色层上错开。
  B(0,-reach/2,y0,w,d-reach,step*levels,porcelain,stone)
  for(let i=0;i<levels;i++){
   const y=y0+i*step,split=cuts.includes(i),slab=split?.64:.411
   const offset=tall?(i%4===3?1:3):north?(i%4===3?0:2):(i%4===2?4:2)
   B(0,h-.595,y-.017,w,1.252,slab,split?porcelain:0x8b99a5,cornice)
   B(0,h-.573,y-.086,w-.31,1.224,.086,split?porcelain:0x687886,cornice)
   B(0,h-.131,y+1.511,run,.087,.086,silver,cornice)
   for(let j=0;j<bays;j++){
    let x=(j+.5-bays*.5)*dx,code=(5*j+7*i+seed+floor(i*j/3))%16
    const phase=(j+5-offset)%5,accent=(i%2===(south?0:1))&&phase<2
    const metal=0x35424e,cloth=0x9caaa9
    // 门框向里收，浅色外挂板出现在栏杆后，不把整格封实。
    B(x-dx*.081,h-reach+.042,y+slab-.021,dx*.506,.124,step-slab-.151,code%4===1?0x4f6778:0x364e61,28,code/16)
    B(x-dx*.119,h-reach+.122,y+slab,dx*.032,.082,step-slab-.212,metal)
    if(code===6||code===12)B(x-dx*.207,h-reach+.124,y+.666,dx*.151,.077,1.867,cloth,screenWall)
    B(x+dx*.204,h-.621,y+slab-.012,dx*.245,.416,.683,0xd5dada,6)
    if(accent)B(x+dx*.282,h-.631,y+slab-.045,.189,1.227,step-slab+.025,phase===1?0xaf4835:0xe4a33f)
    else if((tall?code%3:code%5)!==0)B(x+dx*.222,h-.784,y+2.049,.582,.464,.62,0xd1d4ce,condenser)
    B(x,h-.146,y+slab-.013,dx-.716,.054,1.552-slab,0x4f5d63,52,1)
    B(x+.127,-h-.035,y+.817,dx*.603,.099,1.601,(i+j)%5?glass:0x557382,14,(code+3)%16/16)
   }
  }
  for(let j=0;j<=bays;j++){
   const edge=j===0||j===bays,x=(j-bays*.5)*dx
   B(x,h-.54,y0-.051,edge?.886:.809,1.274,yCap-y0+.067,porcelain)
   if(j%2===0)B(x,-h-.089,y0,.234,.246,yCap-y0,porcelain)
  }
  // 西侧单列高窗，东侧为两列窄窗。每层灰色间墙一直伸入屋面凹槽。
  for(let side of duo)at(side*w*.5,0,side*H,()=>{
   const east=side>0,slot=east?1.712:1.182,wx=slot*.5
   B(0,.045,y0-.063,slot,.216,yCap-y0+(tall?2.635:2.398),0x778799,6)
   B(0,.139,y0,slot-.062,.119,yCap-y0+(tall?2.579:2.355),0x8d9aa4,6)
   for(let s of duo){
    B(s*(h+wx)*.5,.053,y0-.028,h-wx,.489,yCap-y0+.486,porcelain,cornice)
    B(s*(wx+.062),.176,y0+.022,.119,.278,yCap-y0+(tall?2.908:2.675),porcelain,cornice)
   }
   for(let i=0;i<levels;i++){
    let yy=y0+(east?.684:.81)+i*step
    if(east){
     B(0,.21,yy,slot-.044,.129,1.641,0x324453,cornice)
     for(let s of duo)B(s*.396,.272,yy+.095,.674,.077,1.453,0x354e5c,28,((i+seed)%8)*.114)
    }else{
     B(0,.216,yy,slot-.059,.114,1.58,0x33444c)
     B(0,.277,yy+.094,slot-.136,.096,1.388,0x405b6d,28,(i+seed)%7*.137)
     if(tall?(i+seed)%4===2:south?i>=2:i===4||i===1){
      // 推开的窗扇使用独立内外框，侧视时轮廓与墙面分开。
      at(-.392,.645,-1.171,()=>{
       B(0,.023,yy+.131,.636,.051,1.313,0x587680,28,.16)
       for(let s of duo)B(s*.326,.021,yy+.061,.051,.088,1.465,frame)
       for(let y of [.048,1.45])B(0,.021,yy+y,.698,.086,.068,frame)
      })
     }
    }
   }
   if(!east&&tall){
    // 交付照可辨西山墙三个竖排金字，校方宿舍资料称这座博士生公寓为绍育楼。
    lettering(-3.37,.352,28.517,'绍育楼',6.473,1.712,0x806538,true,false,true)
    lettering(-3.322,.416,28.571,'绍育楼',6.473,1.712,0xc8a354,true,false,true)
   }
   if(!tall&&!east){
    B(0,-.247,.023,d-.139,.965,3.506,0x677584,cornice)
    for(let i=-2;i<=2;i++)B(i*1.806,.276,.072,.252,.198,3.332,0x7e8a94)
    if(north)at(-2.618,.238,0,()=>{
     B(0,.011,.022,2.182,.164,3.295,0x354758)
     at(0,.069,0,()=>gateGlass(1.92,2.587,.154,0x304859,0x758895,2),.042)
     B(0,.297,2.685,2.121,.181,.357,0x536575)
     B(0,.767,3.184,2.606,1.844,.112,0x9eafaf,cornice)
     B(0,.788,3.29,2.621,1.905,.049,0xb7c1c0)
     for(let x of [-1.274,-.425,.425,1.274]){
      B(x,.789,3.146,.07,2.123,.132,0x596e72)
      overheadBar(x,.045,3.468,x,1.421,3.293,.046,0x6e7d83)
     }
     B(.017,.623,3.139,.366,.223,.069,0xffebbd,bulb,.445)
    })
   }else{
    B(-h*.587,-.218,.36,2.371,1.401,y0-.064,0x536672,curtain,.63)
    B(-h*.587,.435,3.175,3.434,2.652,.183,0x91999b,6)
    for(let s of duo)B(-h*.587+s*1.206,.474,.061,.149,.233,3.145,0x848e96)
   }
  })
  // 向阳的一坡是集热板，北面留深色金属坡。脊缝上方可见横向连接件。
  B(0,0,yCap-.088,w+.14,d+.138,.516,porcelain,6)
  const rise=tall?2.63:2.397,gap=.477,runZ=h+.089-gap
  const t=Math.atan(rise/runZ),l=hypot(runZ,rise),cy=yCap+.408+rise*.5
  for(let s of duo){
   const cz=s*(gap+runZ*.5)
   for(let i=0;i<12;i++){
    const span=runZ*(1-(i+.29)/12)
    B(0,s*(gap+span*.5),yCap+.413+i*rise/12,w,span+.11,rise/12+.023,porcelain)
   }
   B(0,cz,cy-.142,l,w-.227,.287,0x435365,overheadSteel,t,H*s)
   if(s>0){
    const span=w-(south?5.203:3.061),mid=south?.436:.129
    B(mid,cz,cy+.14,l-.272,span+.122,.192,0x273643,overheadSteel,t,H)
    B(mid,cz,cy+.264,l-.378,span,.117,0x6989a2,solarCollector,t,H)
    for(let k of duo){
     B(mid+k*(span*.5+.031),cz,cy+.223,l-.26,.067,.133,0x334554,overheadSteel,t,H)
     B(mid,cz+k*(runZ*.5-.146),cy+.284-k*rise*.477,span+.125,.128,.102,0x354555,cornice)
     for(let j=0;j<=bays;j++)B(mid+span*(j/bays-.5),cz+k*(runZ*.5-.086),cy+.267-k*rise*.471,.127,.208,.098,0x99a5a6)
    }
    if(south){
     for(let q of [-1.76,-1.492])B(-w*.5-q,cz,cy+.048,l-.32,.094,.097,0x243841,overheadSteel,t,H)
    }
   }
   for(let q of duo){
    B(q*(w*.5+.074),cz,cy-.128,l+.124,.393,.442,porcelain,overheadSteel,t,H*s)
    B(q*(w*.5+.095),cz,cy+.301,l+.133,.399,.148,porcelain,overheadSteel,t,H*s)
   }
   B(0,gap*s,yCap+rise+.351,w-.126,.166,.297,0x78869a,cornice)
  }
  B(0,.017,yCap+.361,w-.536,1.168,rise-.226,0x657485,cornice)
  B(0,0,yCap+rise+.137,w-.604,.872,.183,0x31495b,cornice)
  for(let j=0;j<=bays;j++)B((j-bays*.5)*dx,.009,yCap+rise+.398,.168,1.236,.107,0xa0adb6,cornice)
 }
 if(tall)wing(41.072,12.129,11,14,8)
 else{
  at(2.045,-12.364,0,()=>wing(34.129,10.307,5,12,4))
  at(-.909,12.6,0,()=>wing(38.111,10.568,5,14,6))
  cover(14.08,.053,9.51,14.976)
  B(14.08,.055,0,9.538,14.976,18.899,0xd9dad7,stone)
  for(let s of duo)at(14.08+4.746*s,0,H*s,()=>{
   for(let k=0;k<6;k++){
    B(0,.064,.832+k*3.045,13.872,.146,1.654,0x425c68,curtain,((k*7)%9)/10)
    B(0,.145,2.659+k*3.045,14.025,.427,.294,porcelain,6)
   }
   for(let m=-2;m<=2;m++)B(m*3.227,.268,.017,.378,.373,18.902,porcelain)
  })
  at(14.08,.055,0,()=>terrace(9.573,14.806,18.87,porcelain,0x7b8684))
 }
}

// 天赐庄东区文成楼：开口朝西的C字形教学楼（世界朝向 x东正 z南正）
function eastWencheng(){
 const F=3.7
 const cTile=0xefede6,cTileHi=0xf5f3ec,cTileDim=0xe3dfd5,cPlinth=0xb5b0a6
 const cApricot=0xc69e80,cApricotDeep=0xc29775,cCap=0xe5d8c8
 const cRoof=0x2c3036,cEaves=0x565c63,cWin=0x3b505d,cStrip=0x334957,cDoor=0x283d4a
 const cAc=0xece8dd,cLouver=0x4a525a

 // 确定性亮窗参数（无随机数）
 function lit(a,b){return .18+(((a*7+b*13+5)%11)/11)*.66}

 // 单段女儿墙：米杏色压顶 + 顶面浅色可积雪帽檐
 function parapetBar(cx,cz,w,d,y0,y1,col,outX,outZ){
  const capH=.13,bandH=y1-y0-capH
  if(bandH>.02)B(cx+outX*.03,cz+outZ*.03,y0,w+Math.abs(outX)*.06,d+Math.abs(outZ)*.06,bandH,col,cornice)
  B(cx+outX*.05,cz+outZ*.05,y1-capH,w+Math.abs(outX)*.10,d+Math.abs(outZ)*.10,capH,cCap,roof)
 }

 // 独立体块：地面遮罩、勒脚、白瓷砖墙体、平黑防水屋面与外缘女儿墙
 function mass(x1,x2,z1,z2,hWall,hPara,p={}){
  const w=x2-x1,d=z2-z1,cx=(x1+x2)*.5,cz=(z1+z2)*.5,t=.36
  const pN=!!p.n,pS=!!p.s,pW=!!p.w,pE=!!p.e,apCol=p.ap||cApricot
  cover(cx,cz,w,d)
  B(cx,cz,0,w,d,.45,cPlinth,stone)
  B(cx,cz,.45,w,d,hWall-.45,cTile,48)
  // 平黑防水层（略内收于女儿墙，避免共面闪烁）
  if(!p.noRoof){
   const rx1=x1+(pW?t+.02:.02),rx2=x2-(pE?t+.02:.02)
   const rz1=z1+(pN||p.nGap?t+.02:.02),rz2=z2-(pS?t+.02:.02)
   B((rx1+rx2)*.5,(rz1+rz2)*.5,hWall,rx2-rx1,rz2-rz1,.16,cRoof,roof)
  }
  // 外缘米杏色女儿墙（南北通长、东西净距收口，无角部重叠）
  if(pN)parapetBar(cx,z1+t*.5,w,t,hWall,hPara,apCol,0,-1)
  if(pS)parapetBar(cx,z2-t*.5,w,t,hWall,hPara,apCol,0,1)
  const wz1=z1+(pN||p.nGap?t:0),wz2=z2-(pS?t:0)
  if(pW&&wz2>wz1)parapetBar(x1+t*.5,(wz1+wz2)*.5,t,wz2-wz1,hWall,hPara,apCol,-1,0)
  if(pE&&wz2>wz1)parapetBar(x2-t*.5,(wz1+wz2)*.5,t,wz2-wz1,hWall,hPara,apCol,1,0)
 }
 // 21 号全景向左可看到长廊内的高窗、门洞和顶层收进的柱列。
 // 这里把后墙真正向南推，栏板和梁下形成能从侧面看进去的空间。
 function courtGallery(x,z,span,bays,west=false){
  const inset=west?1.404:1.678,step=(span-.348)/bays,top=west?15.05:15.25
  const shade=0xc7c4b9,hand=0x756759
  at(x,z,PI,()=>{
   cover(0,-inset*.5,span,inset)
   for(let j=0;j<4;j++){
    let y=j*F
    const slab=j?.273:.176
    B(0,-inset*.5+.028,y,span-.011,inset+.058,slab,j?cTileHi:0xbeb6a8,j?48:stone)
    B(0,-inset+.013,y+slab,span-.028,.031,3.639-slab,j===3?0xb0afa6:0xbebaae,48)
    if(j){
     B(0,-.115,y-.596,span-.019,.29,.613,cTile,48)
     B(0,-.061,y+slab-.011,span-.018,.179,j===3?1.052:.658,j===3?cApricot:cTile,48)
     if(j<3){
      B(0,-.062,y+.944,span-.024,.202,.084,0xdfcdbb,cornice)
      B(0,-.042,y+1.242,span-.026,.056,.06,hand)
     }
    }
    for(let i=0;i<bays;i++){
     const a=(i-(bays-1)*.5)*step
     const door=(west?i===0:i%3===1)
     if(door){
      B(a+.423,-inset+.041,y+slab,1.114,.084,2.562,0x5c5c57,cornice)
      B(a+.423,-inset+.102,y+slab+.098,.967,.045,2.438,0x5d7174,55,lit(i+24,j))
      B(a-.722,-inset+.067,y+1.594,.729,.137,.935,cWin,54,.24)
     }else{
      const wx=a+(i%2?.169:-.214)
      B(wx,-inset+.047,y+1.568,step*.637,.095,.902,0x485660,54,lit(i+6,j))
      B(wx,-inset+.097,y+1.509,step*.657,.203,.067,shade,cornice)
     }
     if(j&&j<3)B(a,-.043,y+1.013,.041,.043,.245,hand)
    }
   }
   for(let i=0;i<=bays;i++){
    const px=(i-bays*.5)*step
    B(px,-.121,.177,.337,.39,12.238,cTileHi,48)
    B(px,-.261,12.291,.254,.262,top-12.271,cTileDim,48)
    B(px,-inset*.5,top-.385,.229,inset+.467,.386,0x8f938f,cornice)
   }
   B(0,-inset*.5+.298,top,span-.011,inset+.614,.204,cEaves,roof)
   B(0,.62,top-.107,span-.013,.129,.311,0x777d82,cornice)
   // 最西一跨的薄檐转过山墙。走廊两端各有返折栏板。
   if(west)B(span*.5+.346,-inset*.5+.294,top,.694,inset+.621,.204,cEaves,roof)
   for(let s of duo)for(let j=1;j<4;j++){
    const a=s*(span*.5-.078)
    B(a,-inset*.5,j*F+.252,.155,inset-.05,j===3?1.041:.774,j===3?cApricot:cTile,48)
    if(j<3)B(a,-inset*.5,j*F+1.242,.064,inset-.042,.06,hand)
   }
  })
 }

 // 西北附房、端头、梯间、长段。宽度按 OSM 凹口、全景长边消失点折算。
 mass(-16.02,-9.14,-16.618,-8.95,12.635,13.234,{n:1,s:1,w:1})
 mass(-9.14,-4.238,-20.79,-8.8,15.212,16.445,{s:1,w:1,nGap:1})
 mass(-4.238,-1.375,-21.316,-8.55,15.212,16.317,{s:1})
 B(-2.8065,-19.1665,15.188,2.871,4.311,1.256,cTile,48)
 B(-2.8065,-19.169,16.421,2.876,4.448,1.413,cApricotDeep,48)
 B(-2.8065,-19.169,17.815,2.902,4.492,.109,cCap,roof)
 B(-2.8065,-19.169,17.923,2.513,4.104,.032,0x4e5254,roof)
 mass(-1.375,17.8,-20.531,-8.8,15.212,16.317,{s:1,nGap:1})

 const bronze=0x413b35,rail=0x786e60,gl=0x4d6062
 function inset(x,y,w,h,i,j,trim=false,top=false){
  const c=tint(gl,.801+.068*((i+2*j)%5))
  B(x,.033,y,w+.049,.085,h+.056,bronze,cornice)
  B(x,.087,y+.061,w-.067,.034,h-.055,c,55,lit(i+50,j))
  if(trim){
   B(x,.132,y+h+.036,w+.118,.261,.147,cApricot,cornice)
   B(x,.11,y-.053,w+.082,.197,.081,cApricotDeep,cornice)
  }else B(x,.093,y-.049,w+.064,.188,.064,rail,cornice)
  if(top){
   // 长窗每跨下半有窄竖挺，顶端有分开的气窗。
   for(let s of duo)B(x+s*w*.246,.112,y+.045,.046,.032,h-.081,bronze)
   B(x,.115,y+h*.73,w-.028,.04,.049,bronze)
  }
 }
 function vent(x,y,w=.738){
  const k=w*.325
  B(x,.261,y,w,.401,.516,cAc,condenser)
  for(let s of duo){
   B(x+s*k,.231,y-.057,.047,.453,.061,0x584e49)
   overheadBar(x+s*k,.381,y-.082,x+s*k,.014,y-.292,.04,0x594f4a)
  }
 }
 // 低翼靠北三跨，杏色窗眉与下部横挺。西山墙只在转角有窄缝。
 for(let a of [PI,0])at(-12.58,a?-16.618:-8.95,a,()=>{
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const x=(i-1)*2.157,y=2.921+3.443*j
   inset(x,y,1.58,2.121,i,j,true)
   B(x,.119,y+.423,1.524,.042,.051,bronze)
   for(let s of duo)B(x+s*.384,.127,y+.411,.033,.042,1.661,bronze)
  }
  for(let i=0;i<=3;i++)B((i-1.5)*2.157,.09,12.603,.103,.17,.644,cTileHi,48)
 })
 at(-16.02,-12.784,-H,()=>{
  for(let j=0;j<3;j++)inset(-2.959,2.919+j*3.444,.72,2.118,3,j,true)
  for(let a of duo)B(a*3.671,.067,.153,.307,.175,13.131,cTileHi,48)
  for(let a of [-1.458,.583,2.552])B(a,.064,12.604,.108,.164,.65,cTileHi,48)
 })
 function square(x,y,w){
  B(x,.105,y,w+.267,.226,.995,cApricot,cornice)
  B(x,.24,y+.102,w,.059,.795,gl,55,.175)
 }
 at(-9.14,-20.79,-H,()=>{
  square(1.253,13.931,.812)
  inset(4.967,13.283,.998,1.593,3,3,true)
  B(.341,.061,0,.076,.118,15.012,0xd3cbc3,cornice)
  for(let a of [2.236,4.229,6.234,8.375,10.431])B(a,.071,15.166,.089,.159,1.305,cTileHi,48)
 })
 // 挑出的整层白墙包住顶排窗，下边压着很短的一排通气窗。
 function tall(a,b,z,high,split){
  const cx=(a+b)*.5,w=b-a
  B(cx,z-.22,11.487,w-.006,.458,3.729,cTile,48)
  B(cx,z-.222,11.399,w-.004,.479,.091,cTileDim,cornice)
  B(cx,z-.044,15.211,w-.008,.79,high-15.257,cApricot,cornice)
  B(cx,z-.056,high-.065,w-.003,.835,.095,cCap,roof)
  at(cx,z-.444,PI,()=>{
   for(let [i,u] of split.entries()){
    let lx=cx-u
    B(lx+(i===0?-.074:i===split.length-1?.074:0),.057,i===0||i===split.length-1?11.462:13.073,i===0||i===split.length-1?.178:.104,.174,high-(i===0||i===split.length-1?11.43:13.041),cTileHi,48)
    if(!i)continue
    let g=u-split[i-1],x=lx+g*.5
    inset(x,13.026,g-.324,1.819,i,3,false,true)
   }
  })
  at(cx,z,PI,()=>{
   for(let i=1;i<split.length;i++){
    let x=cx-(split[i-1]+split[i])*.5,g=split[i]-split[i-1]
    for(let j=0;j<3;j++)inset(x,[2.789,6.561,10.014][j],g*(j===2?.567:.603),[2.191,1.786,1.241][j],i,j,j!==2&&a>-2)
   }
  })
 }
 tall(-9.14,-4.238,-20.79,16.445,[-9.14,-6.579,-4.238])
 tall(-1.375,17.8,-20.531,16.317,[-1.375,.487,2.578,4.697,7.056,9.127,11.301,13.45,15.558,17.8])
 for(let [u,z] of [[-9.047,-20.79],[2.564,-20.531],[9.122,-20.531],[15.569,-20.531]]){
  B(u,z-.157,.341,.185,.351,11.078,cTileHi,48)
 }
 // 外机在上下窗间错开，落在金属三角支座上。
 for(let [x,z,s] of [[-4.754,-20.79,-1],[-.48,-20.531,-1],[2.557,-20.531,1],[9.121,-20.531,1],[15.59,-20.531,-1]]){
  at(x,z,PI,()=>{
   for(let k of s===1?[-.669,.667]:[0]){
    if(x<14)at(k,.449,0,()=>vent(0,12.278,.771))
    vent(k,9.074)
    if(k<=0||x>3)vent(k+.054,5.439,.786)
   }
   B(s===1?.326:.246,.063,5.542,.038,.07,5.844,0x9d9281,cornice)
  })
 }
 // 迎新照片可见主梯间比上层挑窗更靠北，窗框连续四枚。
 at(-2.8065,-21.316,PI,()=>{
  B(0,.102,.18,1.944,.223,2.799,cDoor,curtain,.701)
  B(0,.506,3.044,2.653,1.08,.177,cTileHi,cornice)
  B(0,.374,.018,2.546,.759,.168,cPlinth,stone)
  for(let j=0;j<4;j++)square(0,3.944+j*3.189,.826)
 })
 at(-2.8065,-8.55,0,()=>{
  B(0,.092,.154,2.111,.186,3.148,cDoor,curtain,.78)
  B(0,.664,3.368,2.838,1.367,.247,cTileHi,cornice)
  for(let s of duo)B(s*1.269,1.164,.198,.198,.194,3.175,cTileHi,48)
  B(0,.619,0,2.739,1.271,.195,cPlinth,stone)
  B(0,1.438,0,2.75,.375,.107,cPlinth,stone)
  for(let j=1;j<=3;j++)inset(0,.831+j*F,1.622,2.05,1,j)
 })
 at(-6.689,-8.8,0,()=>{for(let j=0;j<4;j++)for(let s of duo)inset(s*1.215,1.341+j*F,1.556,1.905,s+1,j,j!==3)})
 // V5 东侧连翼（4层，东立面贯通，屋面分段避让西侧中庭女儿墙）
 mass(17.8,24.8,-20.30,-8.806,15.25,16.15,{n:1,e:1,noRoof:1})
 mass(19.429,24.8,-8.806,7.802,15.25,16.15,{e:1,noRoof:1})
 mass(17.8,24.8,7.802,14.3,15.25,16.15,{e:1,s:1,noRoof:1})
 B(21.12,-14.36,15.25,6.60,11.12,.16,cRoof,roof)
 B(21.30,2.56,15.25,6.24,22.72,.16,cRoof,roof)

 // 东端从高窗带退到一截无长窗的白墙，楼下凸出带小窗的窄角。
 at(21.3,-20.3,PI,()=>{
  B(.127,.662,.057,3.988,1.348,11.664,cTile,48)
  B(.133,.673,11.722,4.034,1.402,.362,cApricot,cornice)
  B(.137,.655,12.084,4.115,1.509,.115,cCap,roof)
  at(.131,1.339,0,()=>{
   for(let j=0;j<3;j++)inset(0,1.381+3.694*j,1.583,1.892,3,j,true)
  })
  for(let j=0;j<3;j++)inset(-2.875,1.652+3.685*j,.615,1.567,1,j,true)
  inset(2.481,12.875,.787,2.016,2,4,true)
  for(let k of [-3.378,-1.125,1.142,3.39])B(k,.051,15.212,.097,.161,.958,cTileHi,48)
 })
 at(19.179,-20.94,-H,()=>{
  for(let j=0;j<3;j++)inset(-.083,1.486+j*3.702,.51,1.802,2,j)
 })

 // 米色浅坡面。连续四坡长屋面向东折进，南翼留三组独立的双坡和错位山墙。
 function ridged(x1,x2,z1,z2,y,h,hip=false,turn=false){
  let w=x2-x1,d=z2-z1
  if(turn)[w,d]=[d,w]
  const n=hip?14:9
  at((x1+x2)*.5,(z1+z2)*.5,turn?H:0,()=>{
   for(let i=0;i<n;i++){
    const k=i/n,st=hip?d*k:0
    B(0,0,y+h*k,w-st,d*(1-k),h/n+.009,tint(0xc8c0a9,.979+.097*k-.012*(i%2)),roof)
   }
   B(0,0,y+h,w-(hip?d-.33:0),.186,.131,0xe3d7bd,roof)
   for(let s of duo)B(0,s*d*.495,y-.039,w,.144,.157,0xa39f94,cornice)
  })
 }
 ridged(-8.821,24.344,-20.013,-9.197,15.419,1.158,true)
 // 三段南翼由西向东逐渐退北。西端挑檐在山墙角落折回。
 for(let [i,v] of [[-25.4,-14.033,13.903,20.746],[-14.033,-2.267,12.694,19.947],[-2.267,9.5,11.576,18.837]].entries()){
  const [x1,x2,z1,z2]=v,ctr=(x1+x2)*.5,w=x2-x1,top=i?15.25:15.05
  mass(x1,x2,z1+(i?1.678:1.404),z2,top,top+.427,{s:1,w:i===0,e:i===2})
  courtGallery(ctr,z1,w,3,!i)
  ridged(x1+.027,x2-.027,z1+.217,z2-.164,top+.198,.714)
  at(ctr,z2,0,()=>{
   for(let k of [-1,0,1]){
    let x=k*w*.323
    for(let j=0;j<4;j++)inset(x,1.302+F*j,j===3?2.805:2.326,1.918,k+i+1,j,j!==3,true)
    if(i!==1||k!==0)vent(x+.661,8.007)
    if(k)vent(x+.813,11.761)
   }
   for(let s of duo)B(s*(w*.5-.114),.058,.421,.171,.156,14.817,cTileHi,48)
  })
 }
 at(-25.4,18.027,-H,()=>{
  for(let s of duo)B(s*2.496,.061,.412,.269,.158,14.618,cTileHi,48)
  B(0,.345,15.05,5.447,.695,.204,cEaves,roof)
 })
 // 东端薄顶短廊接入东翼，转角留一个窄梯间。
 mass(12.5,17.8,7.8,14.1,15.36,16.287,{n:1,s:1,w:1,e:1})
 mass(9.5,12.5,12.15,14.3,15.352,15.78,{n:1,s:1})
 B(13.711,12.913,15.509,8.423,2.152,.126,0x7d7d76,roof)
 for(let j=0;j<4;j++)at(11,12.15,PI,()=>inset(0,1.145+j*F,2.346,1.739,j,0))

 // 东翼两片纵向浅坡。屋面东缘是一列间距规则的短横架。
 ridged(18.058,23.884,-10.162,1.358,15.449,.674,false,true)
 ridged(18.058,23.884,1.443,13.925,15.447,.666,false,true)
 B(24.336,-3.016,15.103,.606,33.969,.437,cTile,48)
 for(let i=0;i<21;i++){
  let z=-19.873+1.643*i
  B(24.99,z,15.569,3.339,.201,.191,0xb9b3a6,cornice)
  B(25.213,z,15.754,2.907,.18,.046,0xdadacc,cornice)
  if(i%4===0){
   B(26.306,z,14.434,.156,.18,1.149,0xe0ded1,48)
   B(25.518,z,14.316,1.783,.187,.157,cTileHi,cornice)
  }
 }
 B(26.311,-3.446,15.487,.151,33.039,.139,0xbcbdb6,cornice)
 // 露出的东侧及北翼院面照同楼的深色分格，窗户宽度随开间变化。
 function quietSide(x,z,a,w,n,door){
  at(x,z,a,()=>{
   for(let i=0;i<n;i++){
    const cell=w/n,lx=(i-(n-1)*.5)*cell
    for(let j=0;j<4;j++){
     if(door&&j===0&&i===floor(n/2)){
      B(lx,.088,.012,1.719,.189,2.931,cDoor,55,.641)
      B(lx,.485,2.957,2.414,.984,.168,cTileHi,cornice)
     }else inset(lx,1.378+j*F,cell*(j===3?.739:.542),1.848,i,j,j===2,j===3)
    }
    if(a===H&&i%3!==0){
     vent(lx+.387,8.114)
     vent(lx+.322,11.91)
    }
   }
  })
 }
 quietSide(24.8,-3,H,34.3,10,false)
 // 《蓝天下的文成楼》能看到廊柱向内收一跨，转角有开口、栏杆和顶灯。
 // 局部取东连廊朝院一面。转折点及探出长度依据照片估算。
 function returnGallery(front,z0,z1,n){
  const back=19.429,depth=back-front,w=z1-z0,bay=(w-.353)/n
  at(front,(z0+z1)*.5,-H,()=>{
   cover(0,-depth*.5,w,depth)
   for(let j=0;j<4;j++){
    const y=F*j,u=y+(j?.242:.158)
    B(0,-depth*.5+.022,y,w-.007,depth+.077,j?.244:.16,j?0xd0cbc1:0xbeb6ae,48)
    B(0,-depth+.021,u-.002,w-.034,.048,3.523,0xaba9a3,48)
    B(0,-depth*.5-.096,y+3.581,w-.029,depth-.234,.12,0x999894,48)
    if(j){
     B(0,-.122,y-.623,w-.018,.294,1.597,cTileHi,48)
     B(0,-.062,y+.956,w-.014,.157,.12,0x87654d,cornice)
     B(0,-.041,y+1.158,w-.017,.049,.063,0x65594d,cornice)
    }
    for(let i=0;i<n;i++){
     let x=(i-(n-1)*.5)*bay
     if(i%2){
      B(x,-depth+.083,u,1.388,.105,2.571,0x5b6362,55,.25)
      B(x,-depth+.127,u+2.541,1.517,.163,.099,cTileDim,cornice)
     }else{
      B(x,-depth+.095,u+1.338,bay*.648,.127,1.227,0x4b5757,55,lit(i+105,j))
     }
     if(j)B(x,-.044,y+1.048,.053,.051,.129,0x786752)
     B(x,-depth*.445,y+(j===3?3.174:3.461),.339,.29,.127,0x69655e,cornice)
     B(x,-depth*.445,y+(j===3?3.14:3.433),.282,.249,.035,0xffecc8,bulb,.272)
     if(i===n-1){
      B(x+.256,-depth*.491,y+3.049,.451,.053,.236,0x364351)
      for(let s of duo)B(x+.256+s*.161,-depth*.49,y+3.279,.023,.021,.344,0x525757)
     }
    }
   }
   B(0,-depth*.5+.039,14.39,w-.011,depth+.096,.521,cTileHi,cornice)
   B(0,-depth*.5-.136,14.894,w-.019,depth-.316,.486,0xb9b8af,48)
   B(0,-depth*.5,15.378,w-.021,depth,.146,0x979286,roof)
   B(0,-.134,14.896,w-.013,.379,1.201,cApricot,cornice)
   B(0,-.132,16.085,w-.009,.393,.095,cCap,roof)
   for(let i=0;i<=n;i++){
    const x=(i-n*.5)*bay
    B(x,-.103,.041,.343,.354,14.864,cTileHi,cornice)
    if(i===1)B(x-.189,-.058,.231,.062,.063,14.719,0xb9b8ad,cornice)
    B(x,.063,14.889,.081,.079,1.294,cTileHi,48)
    for(let j=1;j<4;j++)B(x,-depth*.5,F*j-.426,.209,depth-.03,.433,0xc7c0b5,48)
   }
  })
 }
 const elbow=2.376
 returnGallery(16.312,-8.8,elbow,4)
 returnGallery(17.78,elbow,7.8,2)
 for(let j=1;j<4;j++){
  const y=F*j
  B(17.041,elbow-.115,y-.592,1.471,.266,1.564,cTile,48)
  B(17.041,elbow-.061,y+.966,1.462,.146,.113,0x89664c,cornice)
  B(17.041,elbow-.04,y+1.163,1.465,.052,.054,0x695b4c,cornice)
  B(17.043,elbow-.041,y+1.053,.042,.043,.129,0x786752)
 }
 B(17.038,elbow-.173,14.39,1.445,.373,.524,cTileHi,cornice)
 B(17.037,elbow-.184,14.891,1.464,.401,1.25,cApricot,cornice)
 B(17.04,elbow-.181,16.123,1.488,.401,.071,cCap,roof)
 B(16.417,elbow-.108,.016,.343,.302,14.885,cTileHi,cornice)
 quietSide(7.308,-8.8,0,17.314,6,false)
 at(15.15,14.1,0,()=>{
  B(0,.113,.123,1.89,.073,2.746,cWin,55,.408)
  B(0,.563,3.138,2.761,1.139,.154,cTileHi,cornice)
  B(0,.675,.013,2.411,1.359,.133,0xb2aba0,stone)
 })
 // 东翼南端墙
 at(21.3,14.3,0,()=>{
  for(let j=1;j<=3;j++)B(0,.08,.45+j*F+.92,1.85,.16,1.95,cWin,sash,lit(14,j))
  for(let s of duo)B(s*3.26,.10,.45,.44,.20,14.75,cTileHi,48)
 })

 at(15.15,7.8,PI,()=>{
  for(let j=0;j<4;j++)B(0,.08,.45+j*F+.75,2.25,.16,2.05,cWin,sash,lit(17,j))
  for(let s of duo)B(s*2.42,.10,.45,.42,.20,15.11,cTileHi,48)
 })
 at(12.5,9.9,-H,()=>{
  for(let j=1;j<=3;j++)B(0,.08,.45+j*F+.92,1.55,.16,1.85,cWin,sash,lit(19,j))
 })
 at(15.15,14.1,0,()=>{
  B(0,.097,2.871,1.879,.073,.262,cWin,54,.318)
  for(let j=1;j<=3;j++)B(0,.08,.45+j*F+.92,2.1,.16,1.90,cWin,sash,lit(21,j))
 })


}

// 文成楼北面是树下停车区。西面和南面留铺地，不额外围上栅栏。
function eastWenchengCourt(){
 const saved=seed
 seed=105118
 reserve(716.75,76.853,57.15,49.075)
 rect(714.869,56.997,52.407,9.869,'#c1b7ac',0,.218)
 rect(711.735,74.025,46.189,24.375,'#c3b9ae',0,.346)
 rect(714.41,78.727,41.181,20.358,'#c2b8ad',0,.547)
 rect(712.34,89.391,40.276,3.688,'#c3baa9',0,.381)
 rect(695.271,85.927,9.985,7.911,'#c2b7aa',0,.274)
 function highLamp(x,z){
  const dark=0x3d413d
  B(x,z,.009,.218,.214,.241,0x484743)
  B(x,z,.226,.109,.104,3.574,dark)
  for(let s of duo)overheadBar(x,z,3.727,x+s*.359,z,4.106,.052,dark)
  B(x,z,4.058,.802,.339,.104,0xffedb6,bulb,.509)
  B(x,z,4.161,.959,.415,.112,0x615c50,cornice)
  B(x,z,4.273,.71,.268,.039,0x837b69,cornice)
  lamps.push([x,4.062,z])
 }
 highLamp(701.708,57.194)
 highLamp(731.584,52.929)
 function shadeTree(x,z,h,purple=false){
  rect(x,z,1.134,1.162,'#87745c',0,.142)
  if(purple){
   const u=h*.251
   B(x,z,.013,.291,.292,h*.619,0x604938)
   B(x,z,h*.331,u*1.473,u*1.513,h*.626,0x563e43,pine)
   B(x+.123,z,h*.407,u*2.061,u*1.918,h*.413,0x643f43,pine)
   B(x-.164,z+.092,h*.763,u*1.311,u*1.412,h*.231,0x6d494a,pine)
   soft(x,z,2.953,3.116,0,1.15)
  }else tree(x,z,h,.23+.016*(floor(x)%8),{trunk:.614,crown:.798})
  B(x,z,.009,.315,.315,.92,0xe1dfcc,cornice)
 }
 for(let [x,z,h,p] of [[702.048,58.838,6.494,1],[705.617,58.386,7.596],[708.651,54.167,6.223,1],[712.271,54.412,5.78],[717.734,54.249,5.71],[722.114,54.092,5.999],[728.156,54.182,5.624],[733.397,54.134,5.367],[741.652,54.728,6.778]])shadeTree(x,z,h,p)
 const colors=[0x5a6465,0x989682,0x27516b,0xbab4a5,0x67423a,0x534e53,0x6c7677]
 function stall(x,z,a,i,s=false){
  parkedCycle(x+.071*sin(i),z+.083*cos(i),a+.086*sin(i*.907),colors[i%7],s)
 }
 for(let i=0;i<9;i++)stall(699.959,60.14+i*.924,-.158,i,i===2||i===5||i===7)
 for(let i=0;i<6;i++)stall(701.218+i*.941,56.683-i*.114,H-.083,i+12,i===1||i===4)
 for(let i=0;i<4;i++)stall(710.323+i*.922,53.428,H+.112,i+24,i===1||i===2)
 // 南翼廊前是一段低绿篱和修剪成团的灌木。
 for(let [x,z,n] of [[697.259,88.405,3],[709.618,87.358,2],[724.744,86.173,2]]){
  let w=n*2.218+.815
  rect(x,z,w+.38,2.393,'#7c9158',0,.807)
  B(x,z+.071,0,w,1.727,.621,0x456e32,pine)
  for(let j=0;j<n;j++){
   const u=x+(j-(n-1)*.5)*2.218
   B(u,z,.479,1.594,1.563,.765,0x526f32,pine)
   B(u,z,.978,1.229,1.235,.594,j%2?0x598037:0x668939,pine)
  }
 }
 shadeTree(690.112,86.826,8.266)
 // 院内沿北楼有两团树荫，梯间正对位置留出铺地。
 for(let [x,z,w] of [[706.743,71.767,9.769],[724.511,71.722,12.662]]){
  rect(x,z,w,3.641,'#7f925a',0,1.31)
  for(let s of duo)shadeTree(x+s*w*.271,z+.128*s,7.631+.528*s)
  for(let i=0;i<4;i++){
   const a=x+(i-1.5)*w*.219
   B(a,z+1.163,.029,w*.212,1.049,.562+.029*i,0x536e3b,pine)
   B(a,z+1.161,.556,w*.199,.847,.164+.043*i,0x668b42,pine)
  }
 }
 // 树丛和南侧矮绿篱之间留空。西端低矮墙根停少量自行车。
 for(let [x,z,h] of [[727.217,81.418,7.681],[721.347,84.764,6.436],[705.04,83.569,6.337],[743.773,65.491,6.951],[743.901,75.792,7.963],[743.841,84.234,6.728]]){
  shadeTree(x,z,h)
 }
 for(let i=0;i<5;i++)stall(697.821-i*.951,68.632+i*.263,-H-.152,7+i,i===4)
 rect(689.377,84.811,1.356,24.018,'#cdbfb1',0,.291)
 // 南侧门前小路沿用总图道路，受树荫遮挡处为推定。
 rect(732.638,97.614,2.713,12.876,'#cbc1af',0,.154)
 rect(734.814,92.624,7.257,3.031,'#c7beaf',0,.178)
 rect(741.691,92.624,8.021,1.97,'#d0c4b3',0,.203)
 for(let [x,z,h] of [[737.112,98.192,6.714],[741.543,97.869,7.287],[729.713,101.156,6.782],[696.83,101.312,6.118],[714.439,101.166,5.842]])shadeTree(x,z,h)
 seed=saved
}

// 东区主路南的老教职工住宅。沿楼梯竖窗分单元，向南伸出封窗阳台，
// 北坡老虎窗与南坡的矩形采光口错开。端部短楼只有两个单元。
function eastTeachersHouse(w,n,k){
 const d=6.905,h=13.897,y0=.325,step=2.708
 const wallC=[0xf1f1e9,0xebedea,0xebece4][k%3], roofC=[0x4e6477,0x4a6071,0x536677][k%3],trim=0xf1f1ef
 const paneC=[0x637e89,0x648b95,0x506471,0x385973,0x80949b]
 cover(0,.46,w,d+1.177)
 B(0,0,0,w,d,h,wallC,stone)
 B(0,0,0,w+.116,d+.144,.46,0x9e9b91)
 let dx=w/n
 for(let j=0;j<n;j++){
  let x=dx*(j+.5)-w/2,sw=dx*.58
  B(x,d/2+.581,.127,sw+.182,1.613,h-.27,0xc7d0d1)
  for(let f=0;f<5;f++){
   let y=y0+step*f
   const seed=(j*8+f*2+k*13)%19,windows=paneC[(seed>>1)%5]
   B(x,4.718,y+.209,sw, .377,2.044,windows,15,(seed+2)/21)
   B(x,4.168,y-.056,sw+.269,1.72,.782,seed===11?0xa9bdc1:trim,6)
   B(x,4.929,y+.732,sw+.25,.197,.165,trim,6)
   for(let side of duo){
    B(x+sw*.492*side,4.196,y+.747,.174,1.429,1.421,windows,14,.78)
    let xx=x+side*.393*dx
    B(xx,3.448,y+.737,dx*.126,.135,1.467,0x54707d,14,(seed+f)/26)
    B(x+side*dx*.259,-3.466,y+.807,dx*.249,.12,1.409,0x536872,27,seed/19)
   }
   if(seed%3!==0)B(x+dx*.351,3.821,y+.238,.91,.648,.549,0xdad8ce,19)
   if(f&&seed%4===1)B(x,5.02,y+2.293,sw+.217,.918,.127,seed===5?0x2b6892:0xccccc1,6)
  }
  B(x,4.237,h-.468,sw+.37,1.69,.549,trim,6)
  B(x,-3.722,.12,1.844,1.117,2.51,0x797e78,stone)
  B(x,-4.327,.24,1.279,.18,2.081,0x333b40,14,.819)
  B(x,-4.016,2.707,2.36,1.811,.214,0xdbdeda,6)
  for(let f=0;f<4;f++)B(x,-3.501,3.279+f*step,1.193,.167,1.516,0x3b5862,27,.44)
 }
 B(0,0,h-.276,w+.284,d+.543,.273,0xc4cace,6)
 const rise=1.869,pitch=.492
 // 两侧的瓦面略出山墙。靠南是一排嵌入坡面的亮天窗，北侧逐间起小屋面。
 for(let j=0;j<10;j++){
  const depth=d*(1-j*.1)
  B(0,0,h+rise*.1*j-.029,w-.01,depth,.203,wallC)
 }
 for(let s of duo){
  B(0,s*1.828,h+.833,4.261,w+.479,.245,roofC,overheadSteel,pitch*s,H)
  B(0,s*3.694,h-.149,w+.418,.261,.218,0x344455,6)
 }
 B(0,0,h+rise-.015,w+.556,.299,.192,0x455660,6)
 for(let j=0;j<n;j++){
  const x=-w*.5+dx*(j+.5)
  B(x,1.787,h+1.009,1.271,2.087,.142,0xcdcdca,overheadSteel,pitch,H)
  B(x,1.804,h+1.104,1.064,1.877,.096,(j+k)%6?0xe8e9e6:0x626770,overheadSteel,pitch,H)
  B(x,-2.875,h-.034,2.658,2.407,1.117,wallC,stone)
  B(x,-2.944,h+1.026,2.393,2.313,.394,trim)
  B(x,-4.116,h+.169,2.064,.123,.882,0x324955,14,.28)
  for(let s of duo)B(x+s*.758,-2.723,h+1.337,1.756,3.081,.183,roofC,overheadSteel,-s*.348)
  B(x,-2.651,h+1.682,.206,3.244,.164,0x4a5964)
  B(x,-4.121,h-.177,2.881,.741,.23,0x475464,roof)
  if(k===2&&j<3||k===3&&j===2||k===5&&j%2===1||k===0&&j===1){
   // 倾斜集热管在水桶南边，桶的端盖分别为红、蓝和灰。
   B(x,-1.239,h+1.834,1.631,2.295,.14,0x547c9b,solarCollector,.519,H)
   B(x,-1.983,h+1.388,2.159,.129,1.039,0x516269,6)
   B(x,-1.892,h+2.16,2.39,.465,.475,0xdfdfdb,6)
   for(let s of duo)B(x+1.192*s,-1.895,h+2.189,.086,.433,.423,[0x20676c,0x918379,0xc45038][(k+j)%3],6)
  }
 }
 for(let side of duo)at(side*w*.5,0,side*H,()=>{
  // 两个相连的小阁楼气窗，灰线随屋面呈山字形。
  B(0,.041,h-.078,2.196,.129,.693,0xabb4b9)
  B(0,.073,h+.615,1.218,.124,.252,0xb8c2c6)
  for(let s of duo){
   B(s*.548,.117,h+.016,.898,.089,.476,0xdee2df,18)
   B(s*.569,.119,h+.706,1.404,.157,.115,0x969fa4,overheadSteel,-s*.429)
  }
  B(0,.151,h-.162,2.371,.196,.119,0x9da3a2,6)
  B(0,.158,h-.089,.101,.102,1.122,0x899390)
  for(let f=1;f<5;f++)B(0,.031,y0+f*step-.195,d-.071,.106,.108,0xe0dfde,6)
  if(n>1){
   // 封窗阳台拐到山墙侧面，北侧是稍窄的一列窗。
   for(let f=0;f<5;f++){
    const wy=y0+f*step+.849
    B(-side*2.717,.086,wy,1.189,.149,1.417,paneC[(k+3*f)%5],14,.156*(f+1))
    B(side*2.863,.069,wy,.88,.131,1.457,0x536371,28,.218*(f+1))
    B(-side*2.904,.107,wy-.352,1.035,.243,.18,0xc9cccb)
   }
   B(side*2.925,.511,h-.373,1.276,1.064,.163,0x303e45,6)
  }
 })
}
// 手绘图中荷花塘西边的矮楼。两次航拍都能看到平屋面和朝东的两段雨棚，
// 近年的校方航拍里，东墙上沿还能看见成排小窗。门面内部分隔按比例简化。
function eastPondRow(){
 const w=15.462,d=9.895,y=5.763,trim=0xf0f0e8,paneC=0x48585f
 cover(0,0,w,d)
 B(0,0,0,w,d,y,0xecebe1,stone)
 B(0,0,.025,w+.085,d+.104,.482,0x9c9b99,stone)
 B(0,0,y-.206,w+.168,d+.151,.221,trim,cornice)
 B(0,0,y+.006,w,d,.128,0x787572,roofFelt)
 for(let s of duo){
  B(0,s*(d/2-.084),y+.128,w,.164,.218,0x72706f,cornice)
  B(s*(w/2-.084),0,y+.131,.164,d-.345,.216,0x74716e,cornice)
  at(0,s*d/2,s===1?0:PI,()=>{
   B(0,.064,2.904,w+.03,.194,.147,0xd3d0c6,cornice)
   for(let k=0;k<6;k++){
    const x=(k-2.5)*2.415
    B(x,.028,4.02,1.921,.116,.982,paneC,27,(k*5%7)*.105+.1)
    B(x,.098,3.954,2.036,.265,.092,trim,cornice)
    if(k===1&&s<0)B(x,.06,.144,1.694,.203,2.495,0x61767a,screenWall)
    else B(x,.061,1.195,1.453,.185,1.23,0x6b8587,sash,.254)
   }
   for(let x of [-7.303,2.356])B(x,.153,.226,.114,.105,5.372,0xa6a7a1)
  })
 }
 at(-w/2,0,-H,()=>{
  for(let i=-1;i<2;i++)B(i*2.48,.046,3.896,1.946,.146,1.084,0x5d6767,screenWall)
  B(-.825,.083,.122,2.798,.212,2.624,0x7c8786,screenWall)
  B(-.825,.496,2.771,3.22,1.326,.159,0xbab9ae,cornice)
 })
 at(w/2,0,H,()=>{
  // 现场能分辨出四至五扇一组的上悬窗，雨棚下南端偏蓝，北端露出灰色压条。
  for(let [x,m] of [[-3.289,4],[-1.014,5],[1.291,4],[3.338,4]]){
   const p=.442
   B(x,.046,4.086,m*p,.124,.966,paneC,curtain,.231+.051*(x+3.5))
   B(x,.139,4.841,m*p,.067,.056,trim)
   for(let i=1;i<m;i++)B(x+(i-m/2)*p,.132,4.073,.068,.073,1.024,trim)
   B(x,.091,4.001,m*p+.104,.227,.093,trim,6)
  }
  B(-2.883,.077,.212,2.613,.237,2.398,0x55676a,screenWall)
  at(1.182,.118,0,()=>gateGlass(2.641,2.522,.214,0x517079,0xc1c0b7,4),.172)
  B(3.506,.08,.645,1.719,.216,1.883,0x435864,curtain,.553)
  for(let x of [-4.452,-1.412,4.563])B(x,.148,.061,.23,.328,2.762,0xe0ded2,stone)
  for(let [x,width,c] of [[-3.087,3.861,0x486f9e],[1.948,6.171,0x858c8f]]){
   B(x,.825,2.683,width,1.791,.143,0x4b5259,cornice)
   B(x,.823,3.079,1.827,width,.13,c,overheadSteel,-.263,-H)
   for(let i=0;i<floor(width/.273);i++){
    const u=x-width/2+.136+i*.273
    B(u,.823,3.201,1.824,.057,.066,c===0x486f9e?0x6181aa:0xb4bbb9,overheadSteel,-.263,-H)
   }
   B(x,1.689,2.719,width,.168,.226,c,cornice)
  }
  for(let x of [-4.659,4.659])overheadBar(x,.09,2.142,x,1.421,2.756,.092,0x6d7778)
  B(.291,.642,.017,8.803,1.541,.154,0xc1bfb6,stone)
  B(1.124,1.655,.012,3.783,.631,.079,0xadafa9,stone)
 })
}

// 15/16 和 17/18 靠两条带楼梯间的白色短楼相接，院内可以通行。
function eastDormLink(x,z0,z1,w,i){
 const d=z1-z0,y=18.367,east=i%2===1,c=0xedece5,edge=0xc6cac5
 at(x,(z0+z1)/2,0,()=>{
  cover(0,0,w,d)
  B(0,0,0,w,d+.07,.571,0x9c9f99,stone)
  B(0,-.013,.563,w,d+.036,y-.563,c)
  for(let s of duo)at(w*.5*s,0,H*s,()=>{
   // 航拍中朝河的一排为九列细长窗，窗列在中段变宽。
   const count=east&&s>0?9:7
   for(let j=0;j<6;j++){
    let h=.729+j*2.967
    if(j===4)B(0,.074,h-.232,d-.18,.206,.143,edge,6)
    lineOf(count,d-.552,(t,a,k)=>{
     if(!j&&abs(k-count*.5+.5)<1.1)return
     let wide=east?(k===2||k===4||k===6):k%3===1
     const lit=((3*i+7*j+2*k)%17)/17,b=a*(wide?.644:.306)
     B(t,.043,h+.021,b,.154,1.893,0x3d4c54,wide?27:28,lit)
     if(wide)B(t,.122,h+.001,b+.046,.146,.092,edge)
    })
   }
   B(0,.08,.192,2.487,.21,2.447,0x2d4047,curtain,.44)
   B(0,.195,.186,.137,.114,2.421,edge)
   B(0,.194,2.14,2.443,.083,.097,edge)
   B(0,.381,0,2.914,.823,.178,0x989a92,stone)
   B(0,.595,3.162,3.502,1.375,.231,c,6)
   B(0,.619,3.379,3.512,1.404,.081,0x777a76)
  })
  B(0,0,y-.163,w+.259,d,.221,0x484c4e,roof)
  B(0,0,y+.053,w-.176,d-.098,.127,0x7d7e79,roof)
  for(let s of duo){
   B(s*(w*.5-.109),0,y+.059,.214,d,.237,edge,6)
   B(s*(w*.5-.108),0,y+.278,.317,d,.071,0xa9a99f)
  }
  if(east){
   B(-.393,.214,y+.143,2.438,6.107,.874,c,stone)
   B(-.373,.203,y+1.008,2.663,6.279,.174,0x646766,roof)
   for(let k of [-1,0,1])B(.845,.287+k*1.764,y+.387,.121,1.273,.471,0x535960,23)
  }
 })
}

// 主桥南的小楼群。靠水的一组保留折角，往东四排沿老路平行展开。
function eastBridgeHome(n){
 if(n===5||n===6)return dongWuLiu(n)
 if(n===13)return canalThirteen()
 if(n===12)return canalTwelve()
 if(n===11)return canalEleven()
 if(n===10)return canalTen()
 // 东7、东8。莫邪路往东南能看到两幢楼相同的北立面。灰白栏墙的单、双、单
 // 三段阳台中间穿插成对小窗，开间最上面是红褐色百叶。楼梯顶端退进去一层圆拱。
 const eight=n===8,w=eight?29.87:30.319,d=8.448,half=w*.5,edge=d*.5
 const F=3.046,base=.346,top=base+6*F,depth=.978,u=edge-depth,stair=2.253
 // 楼梯间以西山墙为起点，略偏向西侧。东头约十分之一的宽度是独立的浅色平顶。
 const unit=w*.232,offset=-w*.044,roofEnd=w*(eight?.104:.098),east=half-roofEnd
 const white=eight?0xf0eee6:0xefeee9,plaster=eight?0xe8e6dd:0xe9e7e1
 const trim=0xd0cfc8,glass=0x485969,bronze=eight?0x674841:0x684a43
 const lit=(k,i,j)=>(k*17+i*43+j*31+n*37+4033)%91/91
 cover(0,0,w,d)
 B(0,0,.021,w+.119,d+.114,base-.018,0x999990,stone)
 B(0,0,base,w-.068,2*u,top-base,plaster,63,-top)
 B(0,0,top-.096,w+.08,d+.068,.174,trim,cornice)
 B(-roofEnd*.5,0,top+.072,w-roofEnd-.119,d-.119,.31,eight?0x4e4c4c:0x424851,roofFelt)
 B(east+roofEnd*.5,0,top+.074,roofEnd-.082,d-.117,.093,eight?0xdddcd1:0xdadad2,roofFelt)
 B(east,0,top+.08,.155,d-.182,.534,0xd6d4c9,63,-top)
 B(east,0,top+.604,.207,d-.174,.076,0xb8b9b4,cornice)
 for(let s of duo)B(east+roofEnd*.5,s*(edge-.519),top+.151,roofEnd-.162,.108,.286,0xd9dad2,cornice)
 for(let j=1;j<=2;j++)B(east+j*roofEnd/3,0,top+.169,.042,d-1.116,.038,0xc5c6bc,cornice)
 // 两边山墙只有一列方窗，转角的一小截实墙包住末端阳台。
 for(let s of duo)at(s*half,0,s*H,()=>{
  B(0,-.057,base-.033,2*u+.142,.172,top-base+.066,white,63,-top)
  B(0,-.158,.339,d-.077,.241,2.941,plaster,63,-3.271)
  for(let j=0;j<6;j++){
   const y=base+j*F,offset=s*(eight?-.11:.124)
   if(j)B(0,.036,y-.098,2*u+.108,.067,.061,0xcecec9)
   B(offset,.056,y+1.064,1.161,.129,1.18,0x617279,27,.145+lit(3,1,j)*.692)
   B(offset,.127,y+1.894,1.147,.057,.058,0xb5b7b1)
   B(offset,.087,y+.987,1.347,.166,.093,trim,cornice)
  }
  B(0,-.023,top+.041,d-.074,.207,.772,white,63,top+.818)
  B(0,-.033,top+.793,d+.029,.233,.083,0xc0bfba,cornice)
 })
 // 校方东区照片远处可见东7东头阳台晾衣，并有一根短天线高过红褐压檐。
 if(!eight){
  B(half-.771,-3.298,top+.15,.293,.334,.597,0x9c9c94)
  B(half-.759,-3.296,top+.687,.074,.071,1.651,0x777c79)
  B(half-.761,-3.294,top+1.539,.161,.154,.419,0x4e5454)
 }
 function balcony(x,width,pair,seed,end,side,north){
  const zw=width/(pair?2:1)
  B(x,.412,top-.136,width+.032,1.188,.179,white,6)
  B(x,.785,top+.036,width-.041,.308,.848,bronze,23)
  B(x,.813,top+.87,width+.038,.417,.081,0x85675a,cornice)
  B(x,.039,base-.01,width,.171,top-base-.021,0xb4b6ae,63,-top)
  if(pair)B(x,.497,base+F-.128,.099,1.105,top-base-F+.178,white,63,-top)
  for(let j=0;j<6;j++){
   const y=base+F*j
   B(x,.464,y-.137,width+.042,1.143,.188,trim,cornice)
   B(x,.925,y+.038,width+.019,.176,.973,white,63,(j+seed)%4?-(y+1.069):y+1.069)
   B(x,.916,y+.994,width+.073,.247,.078,0xaaa9a1,6)
   if(end)B(x+side*(width*.5-.072),.508,y+.022,.146,.914,1.041,white,63,-y-1.041)
   for(let k=0;k<(pair?2:1);k++){
    const s=pair?k*2-1:side,xx=x+(pair?s*width*.25:0),roll=lit(seed,k,j),tone=roll>.31?(roll>.78?0x55717a:0x414f52):0x303e42
    B(xx,.151,y+.241,zw*.852,.129,2.161,tone,sash,roll)
    if(roll<.143)B(xx-s*.17,.231,y+1.091,.397,.064,.914,0x30404a)
    if(j&&((seed+k+j+n)%4||end))B(xx+s*zw*(pair?.227:-.218),.387,y+1.966,.615,.441,.461,roll<.33?0x918f86:0xc0bfb6,condenser)
    if(eight&&north&&seed===51&&k===0&&j===3){
     B(xx,.811,y+1.497,.512,.052,.797,0xab4a44)
     B(xx,.808,y+2.281,zw,.057,.056,0x757775)
    }
    if(!j||roll>.916)continue
    if(roll<.198||!eight&&north&&end&&side<0){
     const line=y+2.285,c=[0x617180,0xddd3c7,0x8c6660,0x43505c,0xb3ae9e][(seed*3+j*7+k)%5]
     B(xx,.761,line,zw*.96,.046,.048,0x767976)
     B(xx,.763,line-.889,.369,.061,.756,c)
     B(xx,.761,line-.392,.556,.072,.219,c)
     B(xx,.764,line-.157,.088,.064,.184,0x90887c)
    }
   }
  }
 }
 function twins(x,width,seed){
  B(x,.409,base-.029,width,.933,top-base+1.008,white,63,seed%5?-top-.989:top+.989)
  B(x,.437,top+.946,width+.061,.991,.122,trim,cornice)
  B(x,.623,top+1.059,width*.876,.685,.168,0xe4e2d6,cornice)
  // 小窗嵌进白墙，空调和细落水管藏在阳台的内侧。
  for(let j=0;j<6;j++){
   const y=base+F*j
   for(let s of duo)B(x+s*width*.238,.888,y+1.026,width*.304,.114,1.388,glass,27,.165+lit(seed,s+1,j)*.686)
  }
  B(x,.954,.432,.058,.075,top-.184,0xd0cdc3)
 }
 // 楼梯外墙两边完整到顶，中间的楼梯窗退在拱下。拱洞逐层收口，门檐在底部。
 function staircase(x,seed){
  const spring=top-1.508,opening=stair-.467,rise=1.149,high=top+1.64
  B(x,.207,.135,stair-.099,.513,high-.163,0xdfded8,63,-top)
  B(x,.495,spring-.633,opening+.085,.11,1.828,0xb9bbb5,63,-high)
  B(x,.535,spring+.463,opening*.929,.077,.698,0x969992)
  for(let s of duo){
   B(x+s*(stair+opening)*.25,.712,.133,(stair-opening)*.5,.819,high-.133,white,63,-high)
   B(x+s*(stair*.5+.015),.715,.346,.11,.761,high-.478,0xd5d3ca,63,-high)
  }
  for(let k=0;k<9;k++){
   const a=(k+.564)/9,b=opening*.5*(1-sqrt(1-a*a))
   if(b>.001)for(let s of duo)B(x+s*(opening-b)*.5,.712,spring+k*rise/9,b+.019,.819,rise/9+.009,white,63,-high)
  }
  B(x,.712,spring+rise-.014,opening+.028,.819,high-spring-rise+.013,white,63,-high)
  B(x,.701,high-.017,stair+.138,.954,.107,0xbebdb4,cornice)
  for(let j=1;j<6;j++){
   const y=base+j*F-.57
   B(x,.524,y+.316,.788,.153,1.313,0x516061,27,.273+lit(seed,3,j)*.493)
   B(x,.559,y+.217,.946,.192,.112,0xd9d8cf,6)
  }
  at(x,.584,0,()=>{
   B(0,.084,.171,1.754,.213,2.423,0x566566)
   at(0,.143,0,()=>gateGlass(1.626,2.285,.214,0x415b60,0x899594,2),.181)
   B(0,.568,2.816,stair+.288,1.637,.156,0x8c8e8c,cornice)
   B(0,.613,2.963,stair+.365,1.634,.132,0x717576,overheadSteel)
   steps(1.914,1.127,.227,2,0xbbbcb2)
  })
 }
 // 沿两栋相同的北面各做两段楼梯。南面受树木遮挡，沿用开间节奏，不加第二套拱门。
 for(let ns of duo)at(0,ns*u,ns>0?0:PI,()=>{
  const north=ns<0
  for(let s of duo){
   const c=s*unit+ns*offset
   if(north)staircase(c,s+5)
   else twins(c,stair,2+s)
   for(let m of duo){
    const w1=(s===m?half-m*c:unit)-stair*.5,x=c+m*stair*.5,id=34+s*11+m*5+ns
    balcony(x+m*w1*.086,w1*.172,false,id,false,m,north)
    twins(x+m*w1*.254,w1*.164,id+1)
    balcony(x+m*w1*.5,w1*.328,true,id+2,false,m,north)
    twins(x+m*w1*.746,w1*.164,id+3)
    balcony(x+m*w1*.914,w1*.172,false,id+4,s===m,m,north)
   }
  }
 })
 // 航拍能看见屋面上两座浅灰色短机房，边缘立着若干白色方牙。
 for(let s of duo){
  const x=s*unit+offset
  B(x,-1.721,top+.183,stair+.089,3.544,1.418,0xe6e3da,63,top+1.61)
  B(x,-1.665,top+1.599,stair+.265,3.735,.151,0xc4c2b7,roofFelt)
  B(x,.081,top+.461,1.617,.111,.837,0x535d5c,screenWall)
  B(x,1.34,top+.373,unit*1.736,.126,.143,0x969894)
  for(let j=0;j<3;j++)B(offset+s*(2.586+1.198*j),-2.651,top+.362,.386,.531,.488,0xc2c0b8)
 }
 B(offset,-2.557,top+.383,w*.454,.132,.118,0x9f9e93)
}

// 东11南边树下的深灰屋面。最东段按街景单独处理，西侧两段的楼号、层数和窗格仍是推定。
function canalTen(){
 const wallC=0xebe9dd,glass=0x435967,slab=0xd4d2c6,cap=0x91918c
 const stops=[-12.738,-7.642,4.118],d=5.279
 const y=6.378
 cover(-4.31,0,16.856,d)
 B(-4.31,0,0,16.856,d+.016,.426,0x928f89,stone)
 B(-4.31,0,.423,16.856,d,y-.42,wallC,stone)
 B(-4.31,0,y-.177,17.067,d+.387,.178,slab,cornice)
 for(let j=0;j<2;j++){
  let x0=stops[j],x1=stops[j+1],x=(x0+x1)*.5,w=x1-x0
  const n=[2,4][j],p=w/n
  B(x,0,y-.005,w-.013,d-.077,.157,[0x44494a,0x484c50][j],roofFelt)
  for(let s of duo)at(x,d*.5*s,s>0?0:PI,()=>{
   B(0,.015,y+.014,w,.159,.282,0xcecec5,6)
   B(0,.022,y+.287,w,.218,.091,cap,6)
   B(0,.039,3.115,w,.163,.154,slab,6)
   for(let k=0;k<2;k++)for(let i=0;i<n;i++){
    const door=j===1&&s>0&&i===2&&!k,q=(i+.5-n*.5)*p,gap=(j===1&&i===2?.503:.667)*p
    if(door){
     B(q,.081,.176,1.971,.187,2.467,0x40565d,curtain,.34)
     for(let u of [-1,0,1])B(q+u*.933,.19,.17,.077,.07,2.489,0xced0c7)
     B(q,.193,2.119,1.942,.074,.091,0xcacbc1)
     for(let u of duo)B(q+u*.13,.26,.967,.048,.069,.569,0xe3ddc4)
     B(q,.557,.012,2.637,1.151,.153,0xbdb6aa,stone)
     B(q,.638,3.307,3.247,1.482,.16,cap,6)
     B(q,1.373,3.305,3.321,.118,.201,0xb8bbb3,6)
    }else{
     let b=k*3.012+1.085
     B(q,.039,b,gap,.138,1.616,glass,27,((i*11+4*k+2*j+1)%17)/17)
     B(q,.158,b-.097,gap+.161,.344,.102,slab,6)
     B(q,.112,b+1.236,gap,.062,.057,0xbfc6c3)
    }
   }
  })
 }
 for(let s of duo)at(s>0?4.118:-12.738,0,s*H,()=>{
  B(0,.014,y,d-.126,.144,.295,slab,stone)
  B(0,.019,y+.283,d+.216,.201,.098,cap,6)
  B(0,.041,3.118,d+.021,.153,.149,slab,6)
  for(let k=s>0?1:0;k<2;k++)for(let u of duo){
   B(u*1.109,.041,k*3.012+1.098,1.374,.144,1.579,glass,27,.313+.134*k)
   B(u*1.109,.152,k*3.012+.992,1.484,.322,.106,slab,6)
  }
 })
 // 卫星图上西侧还有一道更窄、更浅的折边。
 B(-12.484,0,y+.138,.331,d-.145,.089,0x858480,6)
 for(let x of [-7.642,4.118]){
  B(x,0,y+.129,.114,d-.108,.085,0x77797a,6)
  for(let s of duo)B(x,s*(d*.5+.099),.098,.108,.153,y-.194,0xb4b6af)
 }
}

// 东19、东20。南北两座楼的东段均向北退；屋面一面是成组蓝黑色板块，
// 另一面靠屋脊露出一列白帽。两楼之间，向西的一段接近半圆。
function eastSouthHouse(no){
 const south=no===20,F=3.116,base=.42,h=base+6*F
 const plaster=south?0xecebe5:0xf1f0e9,belt=0xbebbb1,sill=0xdedfd9
 const steel=0x728085,slate=0x585c60,metal=0x929b9d
 const left=south?-19.174:-17.746,step=south?6.013:7.318,right=south?18.057:19.355
 const zw=south?.386:.438,ze=south?-1.702:-1.805,dw=9.873,de=8.869
 const glow=(i,j,seed)=>((13*i+7*j+no*11+seed*3+5)%29+1)/31
 function roofCap(w,d,end){
  const rise=end?2.301:2.721,run=d*.5+.186,angle=atan2(rise,run),len=hypot(run,rise)
  B(0,0,h-.143,w+.158,d+.433,.182,belt,6)
  for(let k=0;k<16;k++)B(0,0,h-.092+k*rise/16,w-.036,2*run*(1-(k+.478)/16),rise/16+.004,plaster)
  for(let s of duo){
   const a=H*s,x=end?w*.5:-w*.5
   B(0,s*run*.5,h+rise*.5-.057,len+.142,w+.121,.184,s>0?0x52616b:slate,overheadSteel,angle,a)
   B(x,s*run*.5,h+rise*.5-.089,len+.169,.204,.357,sill,overheadSteel,angle,a)
   B(0,s*run,h-.113,w+.186,.184,.185,0x434b4e)
   if(s>0){
    // 南坡板块及浅色封边，依据俯视颜色分区，不推定设备用途。
    const count=end?2:4,span=w-.96
    lineOf(count,span,(u,dx,i)=>{
     B(u,run*.52,h+rise*.48+.087,len*.852,dx-.112,.166,i%2?0x364c5a:0x405769,solarCollector,angle,H)
     B(u+dx*.5-.05,run*.52,h+rise*.48+.16,len*.871,.083,.108,metal,overheadSteel,angle,H)
    })
    for(let t of [.094,.949])B(0,run*t,h+rise*(1-t)+.165,w-.863,.118,.127,metal)
   }else if(end){
    B(w*.401,-run*.496,h+rise*.504+.084,len-.088,w*.158,.143,0x8d9292,overheadSteel,angle,-H)
   }
  }
  B(0,0,h+rise+.019,w+.167,.451,.184,0x727576,roof)
  for(let p of end?[-.262,.048,.276]:[-.377,-.154,.092,.348]){
   const x=p*w,z=-run*(.228+abs(p)*.142)
   const y=h+rise*(1+z/run)
   B(x,z,y-.187,.962,.743,1.027,plaster)
   B(x,z,y+.791,1.027,.797,.161,0xe2e1db,6)
   B(x,z,y+.948,1.061,.814,.061,0x8d908b)
  }
 }
 // 短翼的北面可见顶层一条小气窗，下面五层有两种宽度的竖窗。
 function northFace(w,d,end){
  const z=-d*.5,count=end?6:10
  for(let floor=0;floor<6;floor++){
   const y=base+floor*F
   if(floor===2||floor===4)B(0,z-.075,y-.122,w-.066,.244,.191,belt,6)
   if(floor===5)B(0,z-.112,y+.031,w-.043,.286,.193,belt,6)
   lineOf(count,w-.683,(x,dx,j)=>{
    const lit=glow(j,floor,4)
    if(floor===5){
     B(x,z-.047,y+1.414,dx*.703,.168,1.194,0x47616b,55,lit)
     B(x,z-.107,y+1.323,dx*.771,.216,.153,sill,6)
     return
    }
    const wide=end?j%3!==1:j%3===1
    const vw=dx*(wide?.604:.323)
    B(x,z-.027,y+.775,vw,.175,1.792,lit<.26?0x2e434d:0x485a63,wide?55:28,lit)
    B(x,z-.148,y+.708,vw+.082,.258,.088,sill,6)
    if((j+no)%4===0){
     B(x-dx*.318,z-.247,y+.424,.711,.422,.554,0xcfd1c8,condenser)
     B(x-dx*.314,z-.246,y+.363,.796,.448,.085,metal)
    }
   })
  }
  if(!end){
   const x=south?-3.817:3.447
   B(x,z-.272,.064,3.347,.741,h-.412,plaster)
   B(x,z-.301,h-.463,3.51,.842,.219,belt,6)
   for(let j=0;j<6;j++){
    const y=base+j*F
    B(x,z-.645,y+.261,2.597,.14,2.218,0x344853,curtain,glow(j,2,6))
    B(x,z-.715,y+.196,2.754,.347,.12,sill,6)
    B(x,z-.737,y+.32,.113,.104,2.186,steel)
   }
  }
 }
 function southFace(cx,w,d,end){
  const z=d*.5,count=end?4:8
  for(let k=2;k<count;k+=2){
   const x=(w-.644)*(k/count-.5)
   if(!end&&!south&&x+cx>-7.383&&x+cx<-.712)continue
   B(x,z+.277,.346,.069,.073,h-.614,0xb4b9b8)
   for(let i=1;i<6;i++)B(x,z+.168,base+i*F+.036,.124,.298,.101,metal)
  }
  for(let j=0;j<6;j++){
   const y=base+j*F
   if(j===2||j===4)B(0,z+.126,y-.167,w-.08,.286,.227,belt,6)
   lineOf(count,w-.644,(x,dx,i)=>{
    const g=glow(i,j,1),edge=i%2?1:-1
    if(!south&&!end&&x+cx>-7.358&&x+cx<-.469&&j<3)return
    if(!end&&i===1&&!j){
     B(x,z+.103,.188,2.273,.194,2.566,0x304853,curtain,.46)
     B(x,z+.204,.217,.098,.079,2.468,sill)
     B(x,z+.373,0,2.612,.712,.207,belt,stone)
     B(x,z+.554,2.831,2.731,1.241,.21,sill,6)
     return
    }
    const ww=dx*.641
    B(x-.18*edge,z+.072,y+.652,ww,.197,1.888,0x405d67,51,g)
    B(x-.18*edge,z+.142,y+.568,ww+.171,.328,.117,sill,6)
    if(g>.374&&j!==5){
     const ac=x+edge*(dx*.5-.473)
     B(ac,z+.24,y+.186,.754,.494,.562,0xd9dad4,condenser)
     B(ac,z+.258,y+.121,.829,.527,.085,steel)
    }
    if(j===5||g>.793){
     B(x,z+.393,y+.514,dx*.788,.068,.431,steel,52,1)
     B(x,z+.397,y+.925,dx*.798,.081,.065,metal)
    }
   })
  }
 }
 function gable(x,d,s){
  at(x,0,s*H,()=>{
   // 山墙中开一列双扇小方窗。粗灰线每隔两层绕过转角。
   for(let a of duo)B(a*(d*.5-.216),.049,.082,.479,.246,h-.15,belt)
   for(let j=0;j<6;j++){
    const y=base+j*F
    B(.018,.041,y+1.509,.992,.168,.982,0x344a53,55,glow(1,j,5))
    B(.018,.163,y+1.436,1.078,.184,.083,belt,6)
    if(j%2===1)B(0,.106,y+F-.182,d+.115,.204,.212,belt,6)
   }
   B(0,.077,h+.067,1.018,.189,1.719,belt)
   B(0,.161,h+1.767,1.132,.219,.124,sill,6)
  })
 }
 function wing(a,b,z,d,end){
  const w=b-a,x=(a+b)*.5
  at(x,z,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w+.056,d+.095,.43,0x939892,stone)
   B(0,0,.424,w-.004,d,h-.451,plaster)
   northFace(w,d,end)
   southFace(x,w,d,end)
   gable(end?w*.5:-w*.5,d,end?1:-1)
   roofCap(w,d,end)
  })
 }
 wing(left,step,zw,dw,false)
 wing(step,right,ze,de,true)
 const sz=(ze+de*.5+zw+dw*.5)*.5
 for(let j=0;j<6;j++){
  B(step+.072,sz,base+j*F+.724,.154,1.25,1.813,0x465c66,55,glow(6,j,7))
  if(j%2===1)B(step+.108,sz,base+(j+1)*F-.164,.201,2.751,.177,belt,6)
 }
 if(south)return

 // 低于两翼的连楼。西侧按卫星半圆外廓分段，东面按航拍可见
 // 的长窗带和南端两扇小窗分组。弧墙窗扇、底层入口为推定。
 const ax=-5.775,outer=-.712,z0=5.381,z1=19.283,center=(z0+z1)*.5,r=4.713,hh=9.597
 cover((ax+outer)*.5,center,outer-ax,z1-z0)
 B((ax+outer)*.5,center,0,outer-ax,z1-z0,hh,plaster)
 for(let j=0;j<14;j++){
  const q=(j+.5)/14*2-1
  const w=r*sqrt(1-q*q),z=center+q*r
  cover(ax-w*.5,z,w,r/7)
  B(ax-w*.5,z,0,w,r/7+.002,hh,plaster)
  B(ax-w*.5,z,hh-.011,w,r/7+.004,.204,0xb5b7ad,roof)
 }
 ring(ax,center,.047,r-.044,.298,.472,0xaaa9a0,stone,17,PI,TAU)
 for(let j=0;j<3;j++){
  const y=.974+3.154*j
  ring(ax,center,y-.091,r+.032,.193,.157,belt,6,17,PI,TAU)
  ring(ax,center,y,r,.158,1.692,0x495c64,15,17,PI,TAU)
  ring(ax,center,y+1.684,r+.016,.166,.108,sill,6,17,PI,TAU)
 }
 for(let i=0;i<=16;i++){
  const a=PI+i*PI/16
  B(ax+sin(a)*(r+.026),center+cos(a)*(r+.026),.531,i%4?.109:.377,.215,hh-.516,i%4?metal:sill,0,0,a)
 }
 ring(ax,center,hh-.107,r+.054,.369,.368,sill,6,17,PI,TAU)
 B((ax+outer)*.5,center,hh-.023,outer-ax+.086,z1-z0,.242,0xc3c5be,roof)
 B(outer+.051,center,hh-.143,.429,z1-z0,.431,sill,6)
 at(outer,center,H,()=>{
  for(let j=1;j<3;j++){
   let y=.983+3.127*j
   B(1.11,.056,y,7.021,.184,1.553,0x415865,15,glow(j,1,8))
   B(1.11,.15,y-.102,7.28,.311,.149,sill,6)
   B(1.11,.165,y+1.093,7.017,.112,.084,metal)
   for(let k=-3;k<=3;k++)B(1.11+k*.978,.159,y,.086,.127,1.571,metal)
   B(-4.961,.034,y+.075,1.527,.171,1.388,0x4a5e67,55,glow(j,5,7))
  }
  for(let k of [-3.384,5.392])B(k,.176,.176,.422,.403,hh-.433,sill)
  B(1.063,.081,.195,3.213,.196,2.616,0x40545c,15,.57)
  B(1.063,.203,.228,.106,.117,2.524,metal)
  B(1.063,.232,2.336,3.23,.119,.096,metal)
  B(1.063,.841,3.114,4.271,1.829,.227,0xe9e7dd,6)
  B(1.063,.539,0,4.071,1.196,.155,0xa9a79e,stone)
 })
}

// 苏州大学东区文辉楼：南北两翼夹退进中庭，南翼分西端矩形楼与东端斜角转角楼，地面留中庭通道，北翼五层曲折退台，米白砖墙、米棕色压顶、黑防水平屋顶及多组机房
function wenhuiTeaching(){
 const cWall=0xeae5d9,cPier=0xe7e2d8,cRecess=0xd5cec1,cPlinth=0x8d8b85
 const cTan=0xc39679,cCap=0xdad1c4
 const cRoof=0x2c3035
 const cWin=0x3b5362
 const cStep=0xcbc4b8

 // 确定性窗灯参数（避免随机）
 function litVal(seed,i,j){
  return .14+((seed*11+i*17+j*23)%19)/22
 }

 // 矩形建筑壳体：勒脚 + 米白砖主体 + 沉凹黑防水平屋顶 + 四周米棕色女儿墙压顶与可积雪盖板
 // skip: {n,s,e,w} 省略贴邻较高楼体的女儿墙边，避免穿插
 function wingShell(cx,cz,w,d,roofY,paraH,plinthH,skip={}){
  const ph=plinthH||.54
  B(cx,cz,0,w+.18,d+.18,ph,cPlinth,stone)
  B(cx,cz,ph,w,d,roofY-ph,cWall,stone)
  B(cx,cz,roofY,w-.68,d-.68,.16,cRoof,roofFelt)
  const py=roofY-.12,pt=paraH+.12,capY=roofY+paraH,capH=.15
  // 南北向女儿墙（通长，东西向女儿墙内收避免转角共面闪烁）
  if(!skip.s){
   B(cx,cz+d*.5-.15,py,w+.12,.42,pt,cTan,stone)
   B(cx,cz+d*.5-.15,capY,w+.20,.50,capH,cCap,cornice)
  }
  if(!skip.n){
   B(cx,cz-d*.5+.15,py,w+.12,.42,pt,cTan,stone)
   B(cx,cz-d*.5+.15,capY,w+.20,.50,capH,cCap,cornice)
  }
  const ewLen=d-(skip.n?0:.36)-(skip.s?0:.36)
  const ewZ=cz+((skip.n?.18:0)-(skip.s?.18:0))
  if(ewLen>.2){
   if(!skip.e){
    B(cx+w*.5-.15,ewZ,py,.42,ewLen,pt,cTan,stone)
    B(cx+w*.5-.15,ewZ,capY,.50,ewLen-.04,capH,cCap,cornice)
   }
   if(!skip.w){
    B(cx-w*.5+.15,ewZ,py,.42,ewLen,pt,cTan,stone)
    B(cx-w*.5+.15,ewZ,capY,.50,ewLen-.04,capH,cCap,cornice)
   }
  }
 }


 // 各段墙面的窗开间按各自照片排布；活动小扇只出现在部分窗格。
 function wenPane(x,y,w,h,i,j,n=1){
  const col=[0x31464f,0x3d505b,0x334855,0x51606b,0x293d48][(i*2+j*7+n*3)%5]
  B(x,.042,y,w,.137,h,col,sash,litVal(n,i,j))
  B(x,.119,y-.063,w+.103,.193,.081,0xd5d4cd,cornice)
  if((3*i+2*j+n)%8===1){
   const off=w>.98?w*.229:0,ww=w>.98?w*.435:w*.856
   B(x+off,.126,y+h*.791,ww,.047,h*.167,0x223139)
   B(x+off,.186,y+h*.889-.021,h*.167,ww,.042,0x809197,overheadSteel,H-.417,H)
  }else if((2*i+5*j+n)%9===2){
   B(x-w*.209,.118,y+h*.27,w*.445,.031,h*.458,0xa7b5b4)
  }
 }
 function wenCage(x,y,w,h){
  const rail=0x797f7e
  B(x,.389,y,w,.054,h,rail,52,.612)
  for(let s of duo){
   B(x+s*w*.5,.224,y,.389,.056,h,rail,52,.76,H)
   B(x+s*w*.5,.393,y,.056,.047,h,rail)
  }
  for(let k=0;k<5;k++)B(x,.392,y+h*k*.246,w+.077,.054,.043,rail)
  for(let s of duo)for(let j of [0,1])B(x+s*w*.5,.219,y+h*j-.036,.056,.374,.071,rail)
 }
 function wenAC(x,y){
  B(x,.283,y,1.057,.44,.714,0xede8db,condenser)
  B(x,.278,y-.088,.922,.49,.085,0x777b78)
 }
 function wenDoor(x,y,w){
  B(x,.076,y,w+.182,.223,2.762,0x414443)
  for(let s of duo){
   B(x+s*w*.25,.186,y+.047,w*.5-.041,.053,2.192,0x6e4436)
   B(x+s*w*.25,.221,y+.187,w*.5-.192,.045,.615,0x825444)
   B(x+s*w*.25,.218,y+.953,w*.5-.173,.047,1.103,0x375464,pane,.362)
   B(x+s*.108,.279,y+.865,.048,.072,.375,0xdeca94)
  }
  B(x,.194,y+2.293,w-.042,.057,.417,0x344851,sash,.567)
 }
 // 整体按实测轮廓微转 -0.034 rad（+x东、+z南，使各折翼严格贴合实测边界且不超x±26、z±19.6）
 at(0,0,-.034,()=>{

  // 0. 地面树障覆盖（仅覆盖落地主体，中庭院子与南翼中间通道完全留空可通行）

  cover(-19.58,-13.58,11.6,9.1)     // N1 西北翼
  cover(-5.71,-12.49,16.2,7.0)      // N2a 北中五层主翼
  cover(-10.54,-5.70,9.9,6.7)       // N2b 中西突进三层翼
  cover(-16.85,-4.85,2.9,5.0)       // N2bW 中西端错台
  cover(12.20,-8.87,19.7,6.7)       // N3 北东五层主翼
  cover(1.10,-7.29,2.6,3.5)         // N3a 北翼楼梯核心筒
  cover(22.85,2.18,4.7,13.4)        // E1 东翼连楼
  cover(15.02,7.58,11.1,4.4)        // S2a 东南楼北段
  cover(14.75,11.20,8.5,7.0,-.27)   // S2b 东南斜角转角楼
  cover(-9.40,13.63,15.4,10.1)      // S1 西南独立矩形楼
  cover(-0.65,11.32,2.3,5.5)        // S1e 西南楼东侧楼梯间


  // 田径场东侧。近景是两扇卷帘门、上层防护笼、空白西山墙。
  // 76 秒航拍里这段屋顶明显低于南侧长楼，东半有一截更浅的盖板。
  const shellK=8.182
  wingShell(-19.58,-13.58,11.55,8.95,shellK,.536,.296)
  for(let [x,z,w,d] of [[-19.59,-17.884,11.596,.431],[-25.195,-13.58,.455,8.661]]){
   B(x,z,shellK-.146,w,d,.716,0xe8e6df,stone)
  }
  B(-16.359,-16.487,shellK+.159,4.324,2.257,.153,0xc4c9c5,roofFelt)
  for(let i=0;i<11;i++)B(-18.276+i*.381,-16.487,shellK+.31,.062,2.269,.041,0xd6d8d3)
  at(-19.58,-18.055,PI,()=>{
   for(let s of duo){
    const u=s*1.736
    B(u,.078,.079,2.784,.172,3.281,0x4c5557)
    B(u,.175,.132,2.613,.066,3.134,s>0?0x65778b:0x526d86)
    for(let j=1;j<=13;j++)B(u,.222,.127+j*.223,2.606,.037,.039,0x3f596d)
    B(u,.217,.097,2.651,.053,.103,0x363f42)
    B(u,.443,3.438,3.068,1.082,.152,0xe1ded2,stone)
    B(u,.548,3.373,.183,.187,.084,0xe8e7c7,bulb,.586)
    B(u,.383,.015,2.716,.703,.127,0xb7b3a9,stone)
    B(u,.924,.017,2.832,.385,.066,0xacaaa1,stone)
    for(let y of [.553,2.661])B(s*.162,.064,y,.205,.12,.437,0x4c4941,screenWall)
    wenPane(s*4.49,1.194,1.562,1.486,1,0,2)
    wenCage(s*4.49,1.126,1.692,1.613)
    B(s*3.403,.119,.046,.084,.11,8.486,0xd4d5ce)
   }
   for(let i=0;i<4;i++){
    const u=(i-1.5)*2.921
    wenPane(u,5.197,1.665,1.804,i,1,4)
    if(i!==3)wenCage(u,5.145,1.796,1.975)
   }
  })
  at(-22.973,-9.105,0,()=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++)wenPane(i*2.035-.991,1.323+j*4.024,1.295,1.748,i,j,6)})

  // 北翼沿内院是外廊，栏板遮住了深处的门窗。西端先退一跨再接低屋面。
  // x 左边界，z 朝院的板外边，w 长度，层数不含屋面。西段下三层被红顶楼遮住。
  const F=3.489,nRoof=.36+F*5
  function gallery(x,z,w,n,left){
   const bay=w/n
   for(let j=0;j<=5;j++){
    const y=.133+j*F
    B(x+w*.5,z-.694,y,w,1.492,.229,j===5?cRoof:cPier,j===5?roofFelt:cornice)
    if(j>0){
     B(x+w*.5,z-.085,y-.147,w+.041,.241,j===5?.994:1.105,j===5?cTan:0xe2dbcf,stone)
     B(x+w*.5,z-.082,y+(j===5?.837:.936),w+.085,.282,.081,j===5?cCap:0xcfbeaa,cornice)
     if(j!==5)B(x+w*.5,z+.048,y+.028,w,.038,.143,0xbea48c,cornice)
    }
    if(j===5)break
    for(let i=0;i<n;i++){
     const u=x+(i+.5)*bay,occluded=left&&((j<3&&u< -5.65)||(u> -.15))
     if(occluded)continue
     at(u,z-1.357,0,()=>{
      const mirrored=(n+i*3)%4<2?1:-1
      const g=y+.237
      B(mirrored*(bay*.5-.766),.029,g,.977,.105,2.668,0xd3d4ce,stone)
      B(mirrored*(bay*.5-.766),.094,g+.197,.799,.049,1.992,0xe5e3dc)
      B(mirrored*(bay*.5-.766),.118,g+1.578,.444,.042,.212,0x566465)
      B(mirrored*(bay*.5-.766),.112,g+2.214,.797,.052,.362,0x32444b,pane,.23)
      B(-mirrored*.621,.055,g+.956,bay-1.7,.144,1.638,0x31404b,sash,litVal(9,i,j))
      if(!(i%2))B(-mirrored*.621,.122,g+1.487,bay-1.699,.048,.061,0xbfc3be)
      if((i+j*2)%5===1)B(mirrored*(bay*.5-.221),.132,g+1.756,.227,.041,.144,0x4c6979)
     })
    }
   }
   for(let i=0;i<=n;i++){
    const u=x+bay*i
    const lo=left&&u< -5.65?10.719:.183
    B(u,z-.193,lo,.265,.391,nRoof+.727-lo,0xeae7dd,stone)
    if(!(i%3))B(u-.164,z+.036,lo,.076,.09,nRoof+.733-lo,0xd2d0c7)
   }
   for(let s of duo){
    const u=x+w*(s+1)*.5-s*.107
    for(let j=1;j<=5;j++)B(u,z-.798,.165+j*F,.171,1.215,.887,cPier,stone)
   }
  }
  wingShell(-17.463,-12.513,7.319,4.26,nRoof-.043,.779,.407,{e:true,s:true})
  wingShell(-5.709,-13.169,16.185,5.586,nRoof,.784,.414,{s:true})
  gallery(-21.114,-9.026,20.951,5,true)
  B(-21.112,-9.73,8.332,.218,1.427,nRoof-8.308,cWall,stone)
  B(-21.129,-9.743,nRoof+.019,.299,1.326,.76,cTan,stone)
  wingShell(12.202,-9.547,19.641,5.288,nRoof+.047,.786,.424,{s:true})
  gallery(2.387,-5.547,19.632,5,false)
  // 北侧和朝向图书馆的窗，只能从远处辨清间距。
  for(let [x,z,w,s,t] of [[-5.699,-15.962,16.18,6,0],[12.193,-12.191,19.638,7,0],[-17.38,-14.643,7.146,3,2]]){
   at(x,z,PI,()=>{
    for(let j=t;j<5;j++)for(let i=0;i<s;i++){
     const u=(i+.5-s*.5)*w/s
     B(u,.061,1.317+j*F,w/s*.686,.169,1.853,cWin,sash,litVal(1,i,j))
     if((i+j)%3===2&&j<4)wenAC(u,3.267+j*F)
    }
    for(let s of duo)B(s*(w*.5-.239),.065,t*F,.095,.124,nRoof-.025-t*F,0xd0cbc2)
   })
  }
  at(22.022,-9.524,H,()=>{for(let j=0;j<5;j++)for(let s of duo)wenPane(s*1.308,1.234+j*F,1.194,1.832,1+s,j,8)})

  // 两段外廊之间的折接处；航拍里是深色的开口及贯通的浅色栏板。
  B(1.115,-9.491,.026,2.621,1.974,nRoof+.141,cWall,stone)
  B(1.114,-9.512,nRoof+.129,2.458,1.878,.182,cRoof,roofFelt)
  for(let s of duo)B(1.116+s*1.221,-7.067,.041,.216,3.086,nRoof+.621,cPier,stone)
  for(let j=0;j<=5;j++){
   const y=.122+j*F
   B(1.113,-7.219,y,2.618,3.503,.24,j===5?cRoof:cRecess,j===5?roofFelt:cornice)
   if(j>0){
    B(1.114,-5.578,y-.122,2.625,.242,1.089,j===5?cTan:cPier,stone)
    B(1.114,-5.553,y+.956,2.67,.274,.068,cCap,cornice)
   }
   if(j===5)break
   B(1.115,-8.484,y+1.149,1.721,.131,1.593,0x3d5056,sash,litVal(4,0,j))
   B(1.115,-7.895,y+1.807,2.323,.881,.246,cStep,stone)
   for(let s of duo)for(let i=0;i<8;i++){
    const h=(i+1)*F/16
    B(1.114+s*.546,-5.791-i*.218,y+.164+(s<0?h:F-h),1.034,.233,.238,cRecess,stone)
   }
   for(let s of duo)overheadBar(1.113,-5.747,y+1.248+(s<0?0:F),1.113,-7.395,y+1.22+F*.5,.064,0x62605a)
  }

  // 西侧内院的矮楼是三层，南立面中间两扇合跨，东山墙不设窗。
  const redY=10.868
  wingShell(-10.54,-5.70,9.83,6.64,redY,.782,.431,{n:true,w:true})
  wingShell(-16.85,-4.85,2.81,4.94,redY-.031,.813,.425,{e:true})
  at(-11.93,-2.38,0,()=>{
   for(let [i,[x,w]] of [[-4.923,1.173],[-3.411,1.196],[-1.296,1.214],[.96,1.329],[2.944,2.087],[4.968,1.288]].entries()){
    for(let j=0;j<3;j++)wenPane(x,1.127+j*3.477,w,1.907,i,j,8)
   }
   for(let x of [-6.096,6.076])B(x,.127,.036,.112,.127,11.631,0xd6d4c9)
   for(let x of [-2.622,-.491,.117,2.562,4.18])B(x,.04,.476,.039,.066,9.891,0xc5c0b8)
   wenAC(-2.637,4.211)
  })
  at(-18.255,-4.866,-H,()=>{for(let j=0;j<3;j++)for(let s of duo)wenPane(s*.925,1.231+j*3.476,1.118,1.882,s+1,j,1)})
  B(-10.656,-5.738,redY+.137,9.417,5.703,.096,0x85584c,roofFelt)
  B(-16.176,-4.856,redY+.14,3.127,3.974,.084,0x90594a,roofFelt)
  for(let k=0;k<8;k++){
   const x=-17.279+1.478*k,z=k===0?-6.576:-7.747+.349*cos(3*k)
   B(x,z,redY+.211,.438,.442,.199,0x4c4742)
   B(x,z,redY+.41,.216,.208,.29,0x775449)
   B(x,z,redY+.694,.374,.372,.092,0xaa8274)
  }

  // 长条黑屋面西端有成排白色小机组和两块竖向构件。保留中间大片空屋面。
  for(let i=0;i<5;i++){
   const x=-19.763+i*1.361
   B(x,-9.923,nRoof+.228,1.196,1.097,1.673,0xe8e7df,condenser)
   B(x,-9.921,nRoof+.15,1.286,1.197,.178,0x676867)
   B(x,-9.911,nRoof+1.892,1.24,1.112,.098,0xdeddd5,cornice)
  }
  for(let s of duo){
   B(-20.446,-12.738+s*.735,nRoof+.108,.814,.814,1.939,0xefece1)
   B(-20.422,-12.739+s*.735,nRoof+2.047,.754,.718,.244,0xc5c8c7)
   B(-20.426,-12.738+s*.735,nRoof+.225,.921,.91,.28,0xa6acaa)
  }
  for(let [x,z]of [[-1.765,-10.093],[2.866,-6.302],[12.365,-7.597]]){
   B(x,z,nRoof+.153,1.181,1.068,.183,0x676766)
   B(x,z,nRoof+.332,1.071,.863,1.102,0xdeddd8,condenser)
  }

  // 图书馆旁的小路一侧，四层楼的背面是小方窗，正南端是通高的窄窗带。
  wingShell(22.85,2.18,4.60,13.27,14.55,.85,.52)
  B(21.28,-5.00,0,1.47,1.152,14.48,cWall,stone)
  B(21.28,-5.00,14.48,1.35,.996,.16,cRoof,roofFelt)
  at(25.15,2.18,H,()=>{
   for(let j=0;j<4;j++)for(let i=0;i<5;i++){
    const u=-3.651+i*2.159
    B(u,.047,1.658+j*3.471,j<2?.791:1.016,.137,j<2?1.034:1.393,cWin,sash,litVal(15,i,j))
   }
   for(let x of [-5.702,5.687])B(x,.11,.051,.116,.155,15.224,0xd4d1c9)
  })
  at(22.85,8.815,0,()=>{
   B(.107,.023,3.638,2.43,.143,10.328,0xbcb9b2,stone)
   for(let j=1;j<4;j++)wenPane(.108,.976+j*3.448,1.919,2.375,2,j,3)
   B(.107,.376,2.985,4.945,1.125,.582,cTan,stone)
   B(.107,.405,3.559,5.012,1.151,.097,cCap,cornice)
   for(let s of duo){
    B(s*1.789,.106,3.6,.301,.233,11.759,cPier,stone)
    B(s*1.789,.236,13.391,.501,.262,1.965,cPier,stone)
   }
  })
  at(20.55,.513,-H,()=>{
   for(let j=0;j<4;j++)for(let i=0;i<3;i++){
    const u=(i-1)*3.135
    if(!j&&i===2)wenDoor(u,.183,1.897)
    else wenPane(u,1.297+j*3.462,2.036,1.861,i,j,4)
   }
  })

  // 东南斜角三层。靠街的转角挑空，透过三面框架可见里面的竖窗和栏板。
  wingShell(15.02,7.58,11.05,4.35,10.833,.82,.415,{s:true})
  at(15.02,5.4,PI,()=>{
   for(let j=0;j<3;j++)for(let i=0;i<4;i++)wenPane((i-1.5)*2.606,1.187+j*3.443,1.691,1.863,i,j,5)
  })
  at(14.75,11.20,-.27,()=>{
   const rY=10.982,pH=.821,capY=rY+pH
   B(-1.425,0,0,5.55,6.90,.426,cPlinth,stone)
   B(-1.425,0,.426,5.55,6.90,rY-.426,cWall,stone)
   B(2.775,-1.35,0,2.85,4.20,.426,cPlinth,stone)
   B(2.775,-1.35,.426,2.85,4.20,rY-.426,cWall,stone)
   B(2.775,2.10,0,2.85,2.70,.181,cStep,stone)
   B(1.42,2.00,.206,.16,2.33,10.225,0x747670,curtain,.312)
   B(2.73,.819,.206,2.426,.16,10.225,0x5a6666,curtain,.361)
   for(let k=0;k<4;k++){
    B(1.508,1.002+k*.66,.23,.074,.091,10.175,0x817f76)
    B(1.777+k*.634,.912,.23,.088,.074,10.175,0x817f76)
   }
   B(3.987,3.223,.171,.405,.435,rY+pH-.18,cWall,stone)
   B(1.462,3.28,.372,.366,.356,rY+pH-.389,cWall,stone)
   for(let fy of [3.644,7.174]){
    B(2.66,3.25,fy,2.62,.36,.512,cPier,stone)
    B(4.00,2.00,fy,.36,2.50,.512,cPier,stone)
    B(2.62,1.98,fy+.08,2.524,2.388,.204,cRecess,cornice)
    B(2.714,2.893,fy+.349,2.182,.07,.788,0x6b6d69,52,.711)
    B(3.711,2.072,fy+.349,.071,1.643,.788,0x6b6d69,52,.711)
    B(2.714,2.892,fy+1.138,2.2,.075,.068,0x606762)
    B(3.71,2.07,fy+1.138,.076,1.716,.068,0x606762)
   }
   B(2.775,2.10,rY-.571,2.85,2.70,.571,cWall,cornice)
   B(0,0,rY,7.72,6.22,.16,cRoof,roofFelt)
   B(0,3.3,rY-.108,8.52,.421,pH+.108,cTan,stone)
   B(0,3.3,capY,8.6,.509,.094,cCap,cornice)
   for(let s of duo){
    const len=s<0?3.313:5.739
    B(s*4.05,3.094-len*.5,rY-.12,.42,len,pH+.12,cTan,stone)
    B(s*4.05,3.094-len*.5,capY,.493,len-.035,.096,cCap,cornice)
   }
   at(-1.425,3.45,0,()=>{
    for(let j=0;j<3;j++)for(let i=0;i<2;i++)wenPane(i*2.602-1.304,1.273+j*3.51,1.594,1.765,i,j,2)
    wenAC(2.034,.485)
    for(let x of [-2.479,2.406])B(x,.086,.079,.092,.106,11.621,0xd5cec5)
   })
   at(4.2,-1.26,H,()=>{for(let j=0;j<3;j++)wenPane(-.613,1.224+j*3.516,1.471,1.764,2,j,3)})
   at(-4.2,.518,-H,()=>{
    for(let j=0;j<3;j++)for(let i=0;i<2;i++){
     if(!j&&i===1)wenDoor(1.377,.204,1.614)
     else wenPane((i-.5)*2.606,1.18+j*3.509,1.643,1.953,i,j,5)
    }
   })
  })

  // 西南体育学院是独立的三层黑顶楼。东南面斜切，楼名在一列楼梯窗左手边。
  const sw=10.987
  wingShell(-9.40,13.63,15.30,10.05,sw,.814,.396,{e:true})
  at(-9.40,18.655,0,()=>{
   for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const u=(i-2)*2.918
    wenPane(u,1.203+j*3.516,2.159,1.863,i,j,6)
    if((i===0||i===4||i===2)&&j>0)wenAC(u+.099,.391+j*3.513)
   }
   for(let x of [-7.409,7.409])B(x,.104,.048,.113,.112,11.814,0xd3cfc3)
  })
  at(-9.4,8.605,PI,()=>{
   for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const u=(i-2)*2.909
    wenPane(u,1.177+j*3.534,1.996,1.871,i,j,2)
    if((j+i)%4===3||i===3)wenAC(u+.424,.326+j*3.523)
   }
  })
  at(-17.05,13.63,-H,()=>{
   for(let j=0;j<3;j++)for(let s of duo)wenPane(s*2.852,1.314+j*3.493,2.296,1.897,s+1,j,7)
   B(0,.084,.486,.115,.14,11.292,0xccc9bf)
  })
  wingShell(-.65,11.32,2.2,5.45,sw-.037,.849,.392,{w:true,s:true})
  // 东端梯形转角填实，棱线以一道斜墙收齐。
  for(let i=0;i<13;i++){
   const d=4.612/13,w=2.199*(1-i/13)
   B(-1.754+w*.5,14.042+d*(i+.5),.098,w,d+.013,sw-.112,cWall,stone)
   B(-1.751+w*.5,14.044+d*(i+.5),sw-.014,w+.029,d+.017,.172,cRoof,roofFelt)
  }
  at(-.65,16.35,1.1245,()=>{
   B(0,.036,.051,5.196,.402,sw-.051,cWall,stone)
   B(0,.076,sw-.104,5.237,.516,.919,cTan,stone)
   B(0,.076,sw+.814,5.279,.562,.128,cCap,cornice)
   for(let u of [-2.46,.471,2.448])B(u,.279,.067,.119,.153,11.699,0xe7e2d9,stone)
   lettering(-.463,.271,8.113,'体育学院',4.197,.984,0x2d2522,true)
   B(-1.31,.262,5.408,.067,.046,3.778,0x48382e)
   B(-1.432,.266,5.409,.047,.053,3.794,0x57423a)
   at(1.443,.224,0,()=>{
    for(let j of [1,2])wenPane(0,.978+j*3.473,1.493,1.646,1,j,3)
    wenDoor(-.187,.191,1.804)
    B(-.188,.47,.029,2.126,.774,.163,cStep,stone)
    B(-.188,.996,.019,2.264,.323,.082,cStep,stone)
   })
  })
  B(.482,11.337,.376,.164,5.389,10.613,cWall,stone)
  // 航拍里是十多道沿长向铺贴的暗色防水层接缝，中间少量扁平突起。
  B(-9.366,13.617,sw+.138,14.746,9.262,.087,0x282b30,roofFelt)
  for(let i=0;i<11;i++){
   const z=9.527+i*.811
   B(-9.271,z,sw+.218,14.746,.062,.039,i%4===1?0x606064:0x54545a)
  }
  for(let x of [-14.638,-9.848,-4.61]){
   B(x,13.649,sw+.223,.702,.558,.179,0x171c22)
   B(x,13.628,sw+.402,.553,.445,.149,0x2d343b)
   B(x,13.649,sw+.55,.69,.579,.085,0x22252a)
  }

  // 低架在两座楼之间的门廊。白梁、窄黑顶，行人可以从三跨之间直接进院。
  const aX=5.409,aZ=12.258
  B(aX,aZ,3.384,10.245,2.45,.588,0xf0ede3,stone)
  B(aX,aZ,3.965,10.103,2.244,.13,0x36383c,roofFelt)
  for(let s of duo){
   B(aX,aZ+s*1.169,3.94,10.187,.144,.224,0xd8dbd3,cornice)
   for(let x of [1.097,3.017,7.692,9.861]){
    B(x,aZ+s*.988,.025,.307,.337,4.274,0xf2eee3,stone)
    B(x,aZ+s*.988,.023,.368,.387,.229,0xa9a99f)
    B(x,aZ+s*.988,4.297,.341,.373,.071,cCap,cornice)
   }
  }
  for(let x of [2.027,5.36,8.817])B(x,aZ,3.327,.404,.398,.071,0xf6e6bf,bulb,.694)
  B(1.006,12.123,.037,1.124,2.066,3.35,cWall,stone)
  B(1.019,13.183,1.077,.698,.087,1.125,0x385466,sash,.251)
 })
}

// 文辉楼两个小院。色块都画入原地表，围挡和植被另立，街巷穿过的位置留开。
function wenhuiLane(){
 const saved=seed
 seed=104309
 reserve(634.774,-1.568,57.637,49.674)
 at(634,-1,-.034,()=>{
  const pave='#c5beb2',stoneTint=0xc4bcb0
  function plot(x,z,w,d,c,a=0,r=0){rect(...dot(x,z),w,d,c,A+a,r)}
  function path(x,z,u,v,w,c){track([dot(x,z),dot(u,v)],w,c)}
  function tiled(x,z,w,d){
   plot(x,z,w,d,pave,0,.261)
   plot(x,z,w-.35,d-.346,'#cbc7bf',0,.236)
  }
  plot(-4.799,3.216,50.635,12.658,'#a0b969',0,.913)
  plot(10.004,-.382,20.152,10.577,'#9db668',0,.633)
  // 靠楼的窄边、树荫下的横巷以及朝门廊一侧的两片铺地。
  tiled(-12.551,-1.948,13.429,.967)
  tiled(-9.444,8.071,15.894,1.192)
  tiled(8.819,-4.412,23.717,2.182)
  tiled(5.843,5.714,7.948,21.266)
  tiled(19.548,.556,2.117,10.776)
  path(-27.7,4.577,-20.964,2.68,2.693,'#c3bdae')
  path(-20.964,2.68,2.998,2.659,2.347,'#c4c0b5')
  path(2.398,2.655,3.405,-4.557,1.898,'#c4bfaf')
  path(-3.975,-8.799,-3.975,8.144,1.848,'#c5c1b3')
  path(8.817,2.192,19.552,2.197,1.786,'#c8c1b4')
  path(13.563,3.362,13.549,5.43,1.821,'#c8c1b4')
  for(let [u,v,w] of [[-11.272,1.444,12.484],[-10.449,3.902,10.824],[14.212,1.184,8.126],[14.212,-3.243,8.13]]){
   B(u,v,.007,w,.137,.119,stoneTint,stone)
  }
  // 门前、自行车位和靠操场的草边。入口轴线略偏，随着斜墙转折。
  tiled(-.681,19.867,7.743,6.113)
  tiled(2.347,16.922,5.992,6.809)
  tiled(19.461,14.194,6.134,5.512)
  tiled(23.103,10.612,4.948,3.669)
  plot(-11.681,21.254,14.227,4.652,'#819f5e',0,.427)
  path(-17.827,19.599,-3.029,19.599,1.557,'#c4bcae')
  path(8.212,19.233,24.934,19.233,1.663,'#c7c1b5')
  path(24.878,19.162,26.94,12.611,1.583,'#c7c1b5')
  path(27.011,12.617,27.203,-11.26,1.651,'#c7c1b5')
  path(-28.509,-21.633,-5.133,-21.631,3.624,'#bab8af')
  path(-5.117,-21.629,2.074,-17.444,3.435,'#bab8af')
  path(2.074,-17.444,27.151,-17.447,3.493,'#bab8af')
  path(27.148,-17.453,27.202,-11.17,2.071,'#bab8af')
  plot(-19.578,-19.316,6.876,2.324,'#bbb7aa')
  plot(-19.601,-19.547,6.243,.284,'#a8a599')
  for(let x of [-22.623,-16.608])B(x,-19.038,.021,.114,1.862,.111,0xa8a69e)
  for(let [x,z,w]of [[-16.628,-19.71,21.71],[14.436,-15.555,21.369]])B(x,z,.011,w,.121,.094,0xc3bdb0)

  // 近操场一侧可见棕榈、雪松和几株紫红叶小树。
  function palm(x,z,h,phase){
   treeCount++
   soft(x,z,2.977,3.39)
   B(x,z,.012,.291,.279,h,0x625544)
   for(let j=0;j<5;j++)B(x,z,h*(.31+j*.136),.324,.345,.093,0x7a6443)
   B(x,z,h-.308,.476,.477,.533,0x6e5d39)
   for(let k=0;k<13;k++){
    const a=phase+2.4*k,e=k<8?.138:.66,r=k<8?1.667:1.22,c=[0x547038,0x3a6532,0x416337,0x66844c][k%4]
    const y=h+.182+e
    overheadBar(x,z,h-.169,x+sin(a)*r*.628,z+cos(a)*r*.628,y,.076,0x69783e)
    B(x+sin(a)*r*.686,z+cos(a)*r*.686,y-.067,r*.831,.165,.109,c,overheadSteel,k<8?.13:.624,a-H)
    for(let s of [-1,0,1]){
     const b=a+s*.223
     B(x+sin(b)*r*.937,z+cos(b)*r*.937,y-.225,r*.526,.194,.108,c,overheadSteel,k<8?-.421:.093,b-H)
    }
   }
  }
  palm(-18.553,5.067,4.478,.471)
  palm(-18.737,-.622,3.353,1.135)
  palm(-2.145,6.394,3.984,.834)
  for(let [x,z,h]of [[-20.966,-3.606,10.64],[-24.227,-5.226,11.674],[-22.754,-.638,9.546],[16.943,17.154,9.144]]){
   tree(x,z,h,.094,{trunk:.744,crown:.859,pine:true})
  }
  for(let [x,z,h]of [[-15.315,5.835,4.971],[-13.581,5.448,3.859],[-5.973,-.121,4.043]]){
   B(x,z,.04,.226,.226,h*.573,0x604432)
   for(let k=0;k<4;k++){
    const u=x+cos(k*H+.336)*h*.191,v=z+sin(k*H+.336)*h*.191
    overheadBar(x,z,h*.348,u,v,h*.617,.095,0x624635)
    B(u,v,h*.571,h*.482,h*.423,h*.221,k%2?0x844d49:0x714242,2)
    B(u,v,h*.791,h*.389,h*.362,h*.109,k%2?0x985552:0x834746,2)
   }
   B(x,z,h*.755,h*.496,h*.524,h*.243,0x84434b,2)
   soft(x,z,h*.872,h*.849)
  }
  for(let [x,z,w]of [[-15.088,4.433,7.857],[-13.37,6.873,9.376],[14.32,-2.931,7.949],[13.498,4.608,6.369]]){
   hedge(x-w*.5,z,x+w*.5,z,.479,.562,0x56793a)
  }
  hedge(1.192,-3.711,1.191,.929,.584,.685,0x547844)
  hedge(1.163,4.322,1.166,8.517,.566,.641,0x5a7538)
  // 临街香樟与刷白的下干。树冠之间给体育学院的字和门廊留下间隙。
  for(let [i,[x,z,h]]of [[-22.178,10.817,11.688],[-20.468,16.133,10.242],[-16.31,21.722,11.615],[-11.82,21.921,11.291],[-7.663,21.819,9.755],[9.567,20.892,7.835],[13.214,21.333,7.728],[22.446,20.915,8.884],[26.569,7.231,9.691],[26.616,-3.718,9.329],[23.454,-14.246,8.612],[-3.241,-18.949,7.123]].entries()){
   const r=h*(i<5?.283:.216),w=h*.037+.064,k=.224+.076*cos(i*1.537),bark=0x72513e
   treeCount++
   B(x,z,.055,w,w,h*.427,bark)
   B(x,z,.142,w+.029,w+.032,1.232,0xe1e1d5)
   B(x,z,.091,w+.068,w+.069,.146,0xaca99a)
   soft(x,z,r*1.82,r*1.819)
   for(let j=0;j<3;j++){
    const az=i*.714+j*TAU/3,c=cos(az),s=sin(az),u=x+c*r*.534,v=z+s*r*.536,y=h*(.548+.046*cos(az))
    overheadBar(x,z,h*.284,u,v,y,w*.581,bark)
    B(u,v,y*.837,r*1.148,r*1.184,h*.156,0xbdbcb0,1,k)
    B(u+r*s*.134,v+r*c*.08,y,r*1.418,r*1.291,h*.239,0xd5d5ca,1,k)
    B(u,v,y+h*.231,r*1.105,r*1.134,h*.111,0xdadad4,1,k)
   }
   B(x,z,h*.489,r*1.616,r*1.674,h*.44,0xe4e2dc,1,k)
   B(x+.197*cos(i),z-.123,h*.926,r*1.382,r*1.285,h*.084,0xf5f4ee,1,k)
  }
  for(let [i,[x,z]] of [[16.127,15.472],[20.132,17.151],[21.789,17.387],[24.032,16.113],[26.148,15.873],[25.459,18.017],[17.953,16.072]].entries()){
   const c=i%2?0x466839:0x4a7146
   B(x,z,.018,.201,.214,.511,0x694d36)
   B(x,z,.259,1.293,1.093,1.017,c,2)
   B(x,z,.669,1.613,1.518,.729,c,2)
   B(x,z,1.388,1.272,1.121,.372,0x547b43,2)
   B(x,z,1.741,.954,.719,.173,0x5d864e,2)
  }
  // 广场路缘的石球；门前与两端各留有自行车可过的缺口。
  function bollard(x,z){
   B(x,z,.016,.416,.415,.083,0xa29e97,stone)
   for(let i=0;i<5;i++){
    const w=[.296,.489,.562,.491,.296][i]
    B(x,z,.092+i*.107,w,w,.109,0xd6d2c7,stone)
    if(i>0&&i<4)B(x,z,.101+i*.107,w*.966,w*.966,.091,0xd9d8cf,stone,0,PI*.25)
   }
   soft(x,z,.811,.866)
  }
  for(let x of [-4.071,-1.979,.142,2.171,8.903,10.93,13.109,18.614,23.438])bollard(x,22.721)
  // 更低的小区路灯，近景可见黑色杆和向上张开的薄灯盘。
  function plazaLight(x,z,a){
   const c=0x3c4241
   B(x,z,.017,.262,.259,.313,c)
   B(x,z,.273,.161,.163,3.817,c)
   for(let j=0;j<4;j++)B(x,z,2.593+j*.226,.171,.174,.054,0x7d8789)
   at(x,z,a,()=>{
    overheadBar(0,0,4.061,-.34,0,4.466,.078,c)
    overheadBar(0,0,4.061,.343,0,4.446,.078,c)
    B(0,0,4.349,.816,.488,.118,0xeee6c8,bulb,.836)
    B(0,0,4.451,1.217,.631,.077,c,overheadSteel,.119,0)
   })
   const [u,v]=dot(x,z)
   lamps.push([u,4.398,v])
  }
  plazaLight(-26.321,-17.743,.412)
  plazaLight(-26.972,-3.297,.139)
  plazaLight(7.898,18.312,-.257)
  plazaLight(25.774,19.432,.304)
  // 照片里成排的电动车靠东墙和转角停放，门廊正中留开。
  for(let [i,[x,z,a]]of [[21.281,10.441,1.35],[22.317,10.554,1.412],[23.198,10.66,1.119],[24.157,10.365,1.358],[20.786,14.593,1.331],[19.871,14.653,1.306],[18.883,14.391,1.364],[9.023,15.602,1.299]].entries()){
   parkedCycle(x,z,a,[0x3d4d53,0x9b5644,0xb5c1c2,0x60636b,0xb8a58e,0x596679,0x84abba,0x427975][i],i!==1&&i!==5)
  }
 })
 seed=saved
}

// 苏州大学天赐庄东区能源学院主楼（能源与材料创新研究院）及独立南翼与连廊
function energyCourt(){
 // 主楼棕灰面砖。南面两层高门洞，上方是有横亮窗的窄、宽、窄三联窗。
 const tileWall=0x92867c,tileShade=0x877e77,darkTile=0x555353,plinthCol=0x645f5d
 const mullionCol=0x374148,glassMain=0x688899,glassLobby=0x446673,bandTrim=0x9d958b
 const ochreBand=0xc7a674,roofDark=0x44474a,parapetCap=0x646463,mechWall=0xcacccc
 const ductCol=0x9ba3aa
 const nightV=(f,b,s)=>0.14+(((f*11+b*7+s*5)%13)/13)*0.68
 const mY=[.50,4.30,7.90,11.50,15.10,18.70]
 cover(12.8,2.2,37.2,12.8)
 cover(32.3,.95,2.6,4.5)
 cover(-8.7,-7.2,25.4,6.8)
 cover(-13.4,-.9,16,6.6)
 cover(-27.1,5.8,12.2,10.4)
 cover(2.85,9.75,14.6,3.1)

 function mainBand(cx,cz,ang,len,f0,f1,n,idx,skip=-1){
  at(cx,cz,ang,()=>{
   const crown=idx===2?[[-6.493,1.516,2],[-4.551,1.954,2],[-.906,4.343,4],[2.817,2.019,2],[5.742,2.938,3]]:null
   const span=(len-.44)/n
   for(let j=f0;j<f1;j++){
    const b=mY[j]+.772,h=mY[j+1]-b-.49
    for(let i=0;i<(crown?crown.length:n);i++){
     if(!j&&i===skip)continue
     const x=crown?crown[i][0]:(i+.5-n*.5)*span,front=idx===1||idx===2||idx===8,t=nightV(j,i,idx)
     // 朝院窗组为深灰金属框，窗间有窄砖柱。只在主立面逐根做小立梃。
     const w=crown?crown[i][1]:span-.496,col=(i+j*5+idx)%7===2?0x52717d:j?glassMain:0x425e67
     B(x,.062,b,w,.135,h,mullionCol)
     B(x,.129,b+.078,w-.136,.068,h-.165,col,front?pane:curtain,t)
     B(x,.166,b+h*.637,w-.052,.042,.053,0x4a5558)
     if(front){
      let count=crown?crown[i][2]:w>5.2?5:w>3.62?4:2
      for(let t=1;t<count;t++)B(x+(t/count-.5)*w,.174,b+.047,.058,.062,h-.085,0x465458)
      if(j&&((idx*2+i*3+j*5)%7===1||idx===1&&i===1&&j===4)){
       const ww=w/count-.061,mid=x+w*(.5-.5/count)
       B(mid,.17,b+.085,ww,.022,h*.621-.096,0x293a3d)
       B(mid,.292,b+h*.32,h*.573,ww,.063,0x64818c,overheadSteel,H-.176,H)
      }
     }
    }
    B(0,.126,b+h,len-.196,.324,.155,tileShade,fired)
   }
  })
 }

 // 2. 主楼核心体块（按真实地图错位东西两段+西短翼+东凸楼梯间，无重叠拆分）
 // 2a. 东段主体 E (x=-5.6..31.2, z=-4.0..8.4, 五层高18.70，一二层于x=-2.1..8.1内退形成门厅)
 B(-3.85,2.2,0,3.5,12.4,0.50,plinthCol,stone)
 B(19.65,2.2,0,23.1,12.4,0.50,plinthCol,stone)
 B(3.0,1.6,0,10.2,11.2,0.50,plinthCol,stone)
 B(-3.85,2.2,0.50,3.5,12.4,7.40,tileWall,fired)
 B(19.65,2.2,0.50,23.1,12.4,7.40,tileWall,fired)
 B(3.0,1.6,0.50,10.2,11.2,7.40,tileWall,fired)
 B(12.8,2.2,7.90,36.8,12.4,10.80,tileWall,fired)
 // 东段黑灰平顶与女儿墙压顶
 B(12.8,2.2,18.70,36.0,11.6,0.25,roofDark,roof)
 B(12.8,8.20,18.70,36.8,0.40,0.85,tileShade,cornice)
 B(12.8,8.20,19.55,36.88,0.46,0.15,parapetCap,roof)
 B(31.0,2.2,18.70,0.40,11.6,0.85,tileShade,cornice)
 B(31.0,2.2,19.55,0.46,11.68,0.15,parapetCap,roof)
 B(17.5,-3.80,18.70,27.4,0.40,0.85,tileShade,cornice)
 B(17.5,-3.80,19.55,27.48,0.46,0.15,parapetCap,roof)
 B(-5.4,5.10,18.70,0.40,5.8,0.85,tileShade,cornice)
 B(-5.4,5.10,19.55,0.46,5.88,0.15,parapetCap,roof)

 // 2b. 东端外凸楼梯间 EP (x=31.2..33.4, z=-1.1..3.0, 高出屋面作电梯/楼梯间)
 B(32.3,0.95,0,2.2,4.1,0.50,plinthCol,stone)
 B(32.3,0.95,0.50,2.2,4.1,20.00,tileShade,fired)
 B(32.3,0.95,20.50,2.32,4.22,0.28,bandTrim,cornice)
 B(32.3,0.95,20.78,2.38,4.28,0.16,roofDark,roof)
 // 东端竖向玻璃楼梯窗
 B(33.44,0.95,1.10,0.12,2.50,18.20,mullionCol)
 B(33.52,0.95,1.25,0.08,2.20,17.90,glassMain,curtain,0.48)
 for(let y of [4.30,7.90,11.50,15.10])B(33.54,0.95,y,0.12,2.40,0.22,mullionCol)

 // 2c. 西段主体 NW (x=-21.2..3.8, z=-10.4..-4.0) + MW (x=-21.2..-5.6, z=-4.0..2.2) 五层
 B(-8.7,-7.2,0,25.0,6.4,0.50,plinthCol,stone)
 B(-8.7,-7.2,0.50,25.0,6.4,18.20,tileWall,fired)
 B(-13.4,-0.9,0,15.6,6.2,0.50,plinthCol,stone)
 B(-13.4,-0.9,0.50,15.6,6.2,18.20,tileWall,fired)
 // 西段黑灰平顶、衔接屋面带与女儿墙压顶
 B(-8.7,-7.0,18.70,24.2,6.0,0.25,roofDark,roof)
 B(-13.2,-1.1,18.70,15.2,5.8,0.25,roofDark,roof)
 B(-0.9,-3.8,18.70,9.4,0.40,0.25,roofDark,roof)
 B(-5.4,-0.9,18.70,0.40,5.4,0.25,roofDark,roof)
 B(-8.7,-10.20,18.70,25.0,0.40,0.85,tileShade,cornice)
 B(-8.7,-10.20,19.55,25.08,0.46,0.15,parapetCap,roof)
 B(3.60,-7.0,18.70,0.40,6.0,0.85,tileShade,cornice)
 B(3.60,-7.0,19.55,0.46,6.08,0.15,parapetCap,roof)
 B(-21.0,-3.9,18.70,0.40,12.2,0.85,tileShade,cornice)
 B(-21.0,-3.9,19.55,0.46,12.28,0.15,parapetCap,roof)
 B(-13.2,2.00,18.70,15.2,0.40,0.85,tileShade,cornice)
 B(-13.2,2.00,19.55,15.28,0.46,0.15,parapetCap,roof)

 // 2d. 西侧南伸短翼 WS (x=-33.0..-21.2, z=0.8..10.8, 四层高15.10，与西段顺畅相接)
 B(-27.1,5.8,0,11.8,10.0,0.50,plinthCol,stone)
 B(-27.1,5.8,0.50,11.8,10.0,14.60,tileWall,fired)
 B(-27.1,5.8,15.10,11.0,9.2,0.22,roofDark,roof)
 B(-27.1,10.60,15.10,11.8,0.40,0.78,tileShade,cornice)
 B(-27.1,10.60,15.88,11.88,0.46,0.14,parapetCap,roof)
 B(-27.1,1.00,15.10,11.8,0.40,0.78,tileShade,cornice)
 B(-27.1,1.00,15.88,11.88,0.46,0.14,parapetCap,roof)
 B(-32.8,5.8,15.10,0.40,9.2,0.78,tileShade,cornice)
 B(-32.8,5.8,15.88,0.46,9.28,0.14,parapetCap,roof)
 B(-21.4,5.8,15.10,0.40,9.2,0.78,tileShade,cornice)
 B(-21.4,5.8,15.88,0.46,9.28,0.14,parapetCap,roof)

 // 3. 南门八格。向左错一格的双扇门内退，右侧保留玻璃侧屏。
 const fin=0x4a5053,silver=0x949795,brass=0xbaa076,black=0x252824
 B(-3.26,8.482,.50,2.32,.21,7.40,0x8e8276,fired)
 B(8.795,8.473,.50,1.39,.194,7.40,0x5c5856,fired)
 B(1.785,8.08,6.61,7.89,.849,.856,ochreBand)
 B(6.953,8.258,6.61,2.484,.729,.856,0x514e4d,fired)
 B(3,7.89,7.44,10.2,1.39,.46,0x565759)
 B(1.81,7.231,.5,2.82,.081,3.15,0x142327)
 B(1.777,7.346,.642,2.52,.17,.816,0x202a2a)
 B(1.764,7.34,3.029,1.16,.084,.11,0xaba894,pane,.88)
 for(let i=0;i<8;i++){
  const x=-2.1+(i+.5)*1.275
  B(x,8.319,3.562,1.265,.093,3.04,[0x47686c,0x597a7a,0x536977,0x5f808a,0x47686f,0x517174,0x446163,0x799294][i],pane,.378+(i%3===1?.197:0))
  B(x,8.379,5.22,1.258,.027,1.318,i===7?0x839e9d:0x638584,pane,.321)
  if(i===2||i===3)continue
  B(x,8.322,.506,1.254,.109,3.06,i===7?0x62868a:0x35505a,pane,.53)
  if(i!==1&&i!==4){
   B(x,8.414,1.774,1.269,.122,.074,silver)
   continue
  }
  for(let side of duo)B(x+side*.497,8.443,.55,.039,.066,2.945,0xabb0a9)
  for(let y of [.57,3.416])B(x,8.443,y,1.022,.066,.057,0xb7bcb5)
 }
 for(let i=0;i<=8;i++){
  let x=-2.1+1.275*i
  B(x,8.42,i===3?3.574:.50,.083,.147,i===3?3.072:6.15,fin)
 }
 for(let y of [.5,3.519,6.559])B(3,8.431,y,10.25,.165,.106,fin)
 B(1.736,7.896,.5,2.51,.91,.024,0x777570,stone)
 for(let s of duo){
  // 两扇玻璃门向内敞开。暗门洞和靠合页的金属把手分开做。
  at(1.725+s*1.22,8.353,-s*1.348,()=>{
   const x=-s*.525
   B(x,0,.546,1.036,.048,2.942,0x29444b,pane,.18)
   for(let t of [0,2])B(x*t,0,.546,.057,.077,2.953,silver)
   for(let y of [.566,3.429])B(x,0,y,1.07,.077,.068,silver)
   B(-s*.878,.092,1.27,.049,.064,1.461,0xc0c1bd)
  })
 }
 B(3.548,8.499,2.281,.369,.036,.494,0xe5e1d4)
 B(3.548,8.531,2.595,.274,.032,.066,0x977b46)
 // 透明顶钢梁网格、挑檐排水管和从三楼窗下斜拉到雨棚外缘的两对钢索。
 for(let z of [8.713,9.775,10.872])B(2.594,z,7.329,12.78,.146,.173,fin)
 for(let i=-1;i<=6;i++){
  let x=-1.938+i*1.812
  B(x,9.781,7.243,.109,2.443,.225,fin)
  B(x,10.872,7.476,.21,.223,.102,silver)
 }
 B(2.592,9.778,7.478,12.857,2.456,.08,0xa9bdc0,pane,.184)
 for(let x of [-1.135,3.733]){
  B(x,8.52,9.024,.193,.256,.248,fin)
  for(let s of duo){
   B(x+s*1.806,10.824,7.489,.202,.222,.123,silver)
   overheadBar(x,8.578,9.153,x+s*1.806,10.824,7.594,.069,0xbbb7ad)
  }
 }
 B(-3.642,8.641,6.477,.091,.106,.958,0x938d81)
 B(-3.642,8.696,6.429,.173,.184,.147,0xb7aea2)
 // 2026 年学院合影：黄铜横牌下，左为研究院、右为能源学院。
 B(-3.298,8.648,5.331,1.477,.104,.985,brass,cornice)
 lettering(-3.298,8.722,5.992,'江苏省先进负碳技术',1.29,.129,black)
 lettering(-3.298,8.722,5.791,'重点实验室',.731,.155,black)
 B(-3.297,8.714,5.538,.98,.027,.021,0x785d3e)
 for(let [x,name,n] of [[-3.772,'苏州大学能源与材料创新研究院',.254],[-2.843,'苏州大学能源学院',.326]]){
  B(x,8.626,1.509,.547,.099,3.696,0xb9ae93,cornice)
  lettering(x,8.697,3.361,name,3.46,n,black,true)
 }
 // 南面三道石阶。斜板单独接在右手边，右脚立一个小提示架。
 B(3,7.81,0,10.255,1.262,.5,0xbcb7ad,stone)
 B(2.48,9.217,0,14.197,1.695,.5,0xb7b3ab,stone)
 for(let j=0;j<3;j++){
  const z=10.297+.383*j,y=.38-.127*j
  B(1.631,z,0,12.428,.402,y,0x9e998f,stone)
  B(1.631,z+.016,y,12.464,.411,.046,0xc0baae,stone)
 }
 B(8.741,11.033,.223,2.123,1.695,.079,0xd5c6b2,overheadSteel,-.235,-H)
 for(let j=0;j<6;j++)B(8.741,10.225+.33*j,0,1.631,.342,.393-.066*j,0xa9a399,stone)
 for(let s of duo)B(10.24,11.28+s*.166,.33,.842,.738,.054,0x7d7871,overheadSteel,H-.27,s*H)
 B(10.24,11.497,.385,.617,.553,.025,0xefe5dd,overheadSteel,H-.27,H)
 B(10.24,11.524,.401,.412,.052,.099,0x85413a)

 // 4. 主楼各向立面（沿入口肌理向整楼延伸）
 // 东段南面：门厅以东五层 + 门厅上方三至五层 + 门厅西侧角柱
 mainBand(20.25,8.40,0,21.1,0,5,3,1)
 mainBand(2.20,8.40,0,14.8,2,5,3,2)
 B(2.20,8.52,7.90,14.8,0.28,0.24,bandTrim,cornice)
 B(-5.30,8.52,0.50,0.56,0.32,7.40,tileWall,fired)
 // 东段北面（x=4.0..30.8）与次入口小雨棚（落于中跨 x=17.4）
 mainBand(17.4,-4.0,PI,26.6,0,5,3,3,1)
 B(17.4,-4.09,0.50,3.6,0.18,2.95,glassLobby,curtain,0.55)
 B(17.4,-4.72,3.55,4.6,1.45,0.24,mullionCol,cornice)
 B(17.4,-4.72,3.79,4.66,1.50,0.06,0x9db4be,pane,0.20)
 B(17.4,-4.55,0,4.4,1.10,0.36,0xc5c2bb,stone)
 // 东段东山墙（楼梯间南侧主窗与北侧百叶收口）
 mainBand(31.2,5.65,H,4.8,0,5,1,4)
 B(31.30,-2.45,1.20,0.20,1.50,16.8,darkTile,screenWall)
 B(31.34,-2.45,18.20,0.28,2.10,0.26,bandTrim,cornice)
 // 东段西侧露面（z=2.3..8.2）
 mainBand(-5.6,5.30,-H,5.8,0,5,1,5)
 // 西段北面（x=-21.0..3.6）与东侧露面（z=-10.2..-4.1）
 mainBand(-8.7,-10.4,PI,24.4,0,5,3,6)
 mainBand(3.8,-7.2,H,5.8,0,5,1,7)
 // 西段中庭南面（x=-20.9..-5.7）与中庭次门（落于东跨 x=-9.69）
 mainBand(-13.3,2.2,0,15.0,0,5,2,8,1)
 B(-9.69,2.29,0.50,3.4,0.18,2.95,glassLobby,curtain,0.62)
 B(-9.69,2.90,3.55,4.4,1.40,0.24,mullionCol,cornice)
 B(-9.69,2.90,3.79,4.46,1.46,0.06,0x9db4be,pane,0.22)
 B(-9.69,2.75,0,4.2,1.10,0.36,0xc5c2bb,stone)
 // 西段西山墙（z=-10.2..0.6）
 mainBand(-21.2,-4.8,-H,10.6,0,5,2,9)
 // 西短翼南面通窗。
 mainBand(-33.0,5.8,-H,9.6,1,4,2,10)
 mainBand(-27.1,0.8,PI,11.4,0,4,2,11)
 mainBand(-21.2,6.5,H,8.2,0,4,1,12)
 mainBand(-27.1,10.8,0,11.42,0,4,2,13)

 // 5. 学院附楼在主楼东南、金工车间东北。依校图改为内凹的短翼，西侧窄槽作采光院。
 // 入口开向院内，屋面和窗格按低层实验用房概括。
 at(35.36,30.01,0,()=>{
  const pale=0xc8bdae,slab=0x777674
  function mass(x,z,w,d,h){
   cover(x,z,w+.21,d+.14)
   B(x,z,0,w,d,.342,0x817b72,stone)
   B(x,z,.342,w,d,h-.342,pale,stone)
   B(x,z,h,w+.257,d+.26,.243,0x918a80,cornice)
   B(x,z,h+.242,w-.237,d-.248,.133,0x646567,roofFelt)
   for(let s of duo)B(x,z+s*d*.49,h+.245,w+.14,.207,.198,slab)
  }
  mass(4.969,-.078,7.093,14.293,7.311)
  mass(-2.592,-4.862,8.029,4.711,7.307)
  mass(-4.134,4.34,11.114,5.192,7.322)
  mass(-5.58,-.384,2.052,4.246,3.571)
  B(-7.684,1.096,0,2.156,1.317,3.464,0xa99d8d,stone)
  B(-7.674,1.093,3.464,2.403,1.537,.237,0x626260,roof)
  B(-1.472,-.264,0,6.938,4.99,.047,0xaaa69b,stone)
  function bays(x,z,a,n,len,gate=-1){
   at(x,z,a,()=>{
    const w=len/n
    for(let f=0;f<2;f++)for(let i=0;i<n;i++){
     let u=(i+.5-n*.5)*w,h=.935+3.506*f
     if(!f&&gate===i){
      B(u,.077,.184,w*.831,.178,2.657,0x335564,curtain,.642)
      B(u,.136,.21,.062,.131,2.594,mullionCol)
      B(u,.554,2.964,w+.27,1.171,.217,0x818381,cornice)
      B(u,.432,0,w+.158,.883,.171,0xb7afa1,stone)
      continue
     }
     B(u,.058,h,w*.794,.129,1.982,(i+f)%4?0x557581:0x4a6268,sash,nightV(f,i,n))
     B(u,.107,h-.137,w*.815,.225,.122,0xb0a89f,cornice)
    }
    B(0,.088,3.554,len,.201,.194,0x958c80,cornice)
   })
  }
  bays(-4.139,6.943,0,3,10.779)
  bays(4.994,7.071,0,2,6.782)
  bays(8.514,-.078,H,4,13.767)
  bays(.95,-7.217,PI,4,14.641)
  bays(-6.606,-4.851,-H,1,4.01)
  bays(-9.689,4.358,-H,1,3.937,0)
  B(-6.609,-1.058,.924,.112,1.778,1.875,0x547684,sash,.298)
  B(-7.477,.421,.9,1.762,.095,1.83,0x58828a,sash,.361)
  for(let z of [-5.607,5.696])B(8.634,z,.16,.094,.117,6.994,0x696d6a)
  for(let z of [-1.884,1.486])B(8.832,z,3.941,.64,1.175,.759,0xc4c3be,condenser)
  for(let u of [.053,1.68])B(u,-5.017,7.717,1.218,1.537,.923,0xcbcbc8,condenser)
  B(5.643,2.339,7.682,2.687,3.726,1.682,0xc5bdaf,stone)
  B(5.643,2.339,9.364,2.927,3.929,.146,0x5c5d5e,roof)
 })
 // 樱花在两侧草地上，枝杈从刷白的短树干向两边伸。右侧留一盏细柱黑灯。
 const keep=seed
 seed=10305653
 for(let s of duo){
  const x=s<0?-9.704:12.849,z=s<0?12.503:12.158
  B(x,z,0,.386,.379,1.179,0xdfddd2)
  B(x,z,1.179,.38,.368,.484,0x664a3c)
  for(let i=0;i<4;i++){
   const a=i*H+.47*s,w=1.577+.147*i
   const u=x+w*cos(a),v=z+w*sin(a)
   overheadBar(x,z,1.317,u,v,3.407+i*.297,.161,0x684837)
   overheadBar(u,v,3.397+i*.297,u+sin(a)*.817,v-cos(a)*.91,4.49+i*.256,.119,0x705341)
   B(u,v,3.166+.328*i,2.679-.119*i,2.079+i*.182,1.841,0xe6e2dd,leaf,.945)
   B(u+.219,v-.301,4.412+.329*i,2.381,2.274,1.392,0xfcfaf8,leaf,.916)
   B(u+.631*cos(a),v+.681*sin(a),4.286+.361*i,1.751,1.41,1.038,0xfff9f5,leaf,.642)
  }
  B(x,z,4.406,3.434,3.366,2.604,0xfcf8ef,leaf,.912)
  B(x+.375,z-.262,6.719,2.792,2.685,.996,0xfefdf9,leaf,.916)
  B(x-.326,z+.46,6.842,2.237,2.061,.747,0xfefcf6,leaf,.611)
  soft(x,z,6.988,5.628,0,.89)
 }
 {
  const x=14.684,z=13.684
  B(x,z,0,.288,.284,.928,0x464543)
  B(x,z,.916,.132,.135,4.637,0x343739)
  B(x,z,5.49,.465,.466,.128,0x272d2d)
  B(x,z,5.618,.397,.414,.658,0xe5e4d2,bulb,.527)
  for(let a of duo)for(let b of duo)B(x+a*.215,z+b*.215,5.594,.068,.068,.718,0x222729)
  B(x,z,6.291,.711,.719,.099,0x292d2d)
  B(x,z,6.389,.478,.467,.168,0x2b3132)
  B(x,z,6.552,.119,.12,.283,0x282e2e)
 }
 bush(-5.338,11.935,1.714,0x618045)
 bush(-5.623,11.366,1.205,0x4e7735)
 bush(11.824,10.486,1.373,0x50733b)
 // 学院交流合影中可见白墙、小青瓦和湖石，未辨明准确院角，沿西山墙复原。
 at(-35.113,.236,0,()=>{
  B(0,0,0,3.752,.319,.247,0x89877d,stone)
  B(0,0,.247,3.683,.264,2.738,0xece9dc)
  B(0,0,2.985,3.957,.522,.117,0x464741)
  B(0,0,3.102,3.898,.38,.097,0x77766e)
  B(0,0,3.199,3.824,.217,.14,0x464742)
  for(let i=0;i<18;i++)B((i-8.5)*.221,.036,3.061,.114,.609,.123,i%3?0x383b39:0x50534d)
  B(.011,.72,.02,2.476,1.203,.137,0x888676,stone)
  for(let i=-5;i<=5;i++)B(i*.203,1.164,.152,.225,.319,.192+.058*cos(i*2.371),i%2?0x7d8749:0x51683b,leaf,.203)
  for(let [x,z,y,w,d,h,c,a] of [
   [.015,.68,.163,1.051,.661,.256,0x867e70,-.159],[-.13,.726,.413,.999,.598,.383,0x938d7f,.126],
   [.233,.658,.723,.757,.748,.451,0x918b7e,-.15],[-.213,.682,.771,.438,.447,.681,0x737163,.258],
   [.123,.736,1.107,.68,.623,.791,0x8b8477,.207],[.406,.682,1.383,.458,.516,.672,0xa29b89,-.212],
   [.043,.68,1.795,1.157,.604,.406,0x726c64,.116],[-.109,.711,2.073,1.228,.749,.314,0x8d8578,-.154],
   [-.324,.639,2.347,1.113,.559,.301,0x898476,.142],[-.455,.606,2.614,.676,.393,.18,0x9f9587,-.186]
  ])B(x,z,y,w,d,h,c,stone,0,a)
  B(.183,1.089,.731,.534,.157,.397,0x948c7e,stone)
  lettering(.191,1.186,.956,'匠心',.372,.197,0x8d302a,false,false,true)
  B(-.281,1.004,.434,.572,.128,.229,0xa89d8c,overheadSteel,.129,-.234)
  B(-.067,1.093,.637,.312,.087,.156,0x635e52,overheadSteel,-.148,-.176)
  B(.11,1.082,1.207,.796,.167,.172,0x776f62,overheadSteel,-.153,.037)
  B(.039,.991,1.383,.197,.128,.334,0x45453e,stone,.217,.213)
  B(-.172,1.057,1.43,.344,.154,.272,0x948e7e,overheadSteel,.365,-.117)
  B(.352,1.003,1.611,.381,.159,.22,0x7d786d,overheadSteel,-.51,-.177)
  B(.636,.989,1.37,.326,.129,.128,0xaaa08d,overheadSteel,.964,.109)
  B(-.092,1.092,1.912,.754,.128,.149,0x605e53,overheadSteel,.139,.045)
  B(-.208,1.039,2.289,.763,.169,.187,0x938c79,overheadSteel,-.212,.132)
  B(-.581,.883,2.559,.391,.147,.187,0xab9d86,overheadSteel,.194,-.248)
 })
 seed=keep

 // 7. 实验楼屋顶机电房、冷机百叶与通风排气设备
 // 东段主屋面 (y=18.95)
 B(2.2,0.8,18.95,8.4,5.4,2.65,mechWall,stone)
 B(2.2,0.8,21.60,8.76,5.76,0.22,roofDark,roof)
 B(2.2,3.56,19.45,5.4,0.14,1.55,ink,screenWall)
 B(14.8,0.6,18.95,2.4,2.0,1.55,0xd8dcde,condenser)
 B(17.8,0.6,18.95,2.4,2.0,1.55,0xd8dcde,condenser)
 B(22.6,0.6,19.25,7.2,0.88,0.82,ductCol,cornice)
 for(let vx of [15.4,19.6,23.8])B(vx,2.2,18.95,0.68,0.68,2.15,0x7c848c,cornice)
 for(let cx of [25.6,28.2])B(cx,3.4,18.95,2.0,2.6,1.38,0xd4d8da,condenser)
 B(26.9,5.1,18.95,5.6,0.22,1.65,0x7a828a,screenWall)
 B(26.9,1.8,18.95,5.6,0.22,1.65,0x7a828a,screenWall)
 // 西段主屋面 (y=18.95)
 B(-12.8,-7.2,18.95,6.2,4.2,2.45,mechWall,stone)
 B(-12.8,-7.2,21.40,6.52,4.52,0.20,roofDark,roof)
 B(-12.8,-5.04,19.40,4.0,0.14,1.40,ink,screenWall)
 for(let cx of [-5.8,-2.8])B(cx,-7.2,18.95,2.1,2.2,1.35,0xd4d8da,condenser)
 B(-4.3,-5.8,19.15,5.2,0.72,0.68,ductCol,cornice)
 for(let vx of [-6.8,-1.8])B(vx,-8.4,18.95,0.62,0.62,1.95,0x7c848c,cornice)
 // 西短翼屋面 (y=15.32)
 B(-27.2,5.6,15.32,4.0,2.6,1.42,0xd5d9dc,condenser)
 B(-27.2,5.6,16.74,4.2,2.8,0.14,roofDark,roof)
 for(let vx of [-29.8,-24.6])B(vx,5.6,15.32,0.58,0.58,1.75,0x7c848c,cornice)
}

// 校方东区图中，金工车间在能源学院与后勤二号之间。卫星图可辨浅灰长顶、西边短跨与林下的深色北翼。
// 屋面依两条长边和西连跨，门窗与檐高按低层车间推定。
function eastMetalShop(){
 const stucco=0xc0b8aa,trim=0x8d887d,blue=0x57707a,steel=0x575d5e,dark=0x424948,step=0x9d9a90
 function shed(x,z,w,d,h,col,top){
  cover(x,z,w+.25,d+.24)
  B(x,z,0,w,d,.619,step,stone)
  B(x,z,.619,w,d,h-.619,col)
  B(x,z,h-.152,w+.634,d+.584,.195,0x696d6b,cornice)
  B(x,z,h+.043,w+.501,d+.502,.258,top,roofFelt)
  for(let s of duo)B(x,z+s*(d*.5+.221),h+.264,w+.509,.137,.128,0x888783)
 }
 shed(-15.42,.224,5.839,14.677,4.507,0xcfc7b6,0x9b9485)
 shed(2.226,-4.976,29.451,5.847,5.246,0xb8b1a6,0x52565a)
 shed(1.804,5.268,28.606,6.098,4.913,stucco,0xc4bca9)
 // 西北角向北多出窄窄一间，近处屋面和阴影分开。
 B(-11.623,-7.697,0,3.51,2.418,4.695,0xb8aea0)
 B(-11.623,-7.908,4.695,3.72,2.309,.253,0x626467,roofFelt)
 B(-11.645,-8.991,2.254,2.54,.198,1.549,blue,sash,.283)
 // 南墙上段窄高亮窗，进院一侧是两扇宽门，西端与北端另有采光带。
 function face(x,z,a,w,n,gate=-1,high=0){
  at(x,z,a,()=>{
   const q=w/n
   for(let j=0;j<n;j++){
    let u=q*(j+.5-n*.5)
    if(gate===j){
     B(u,.053,.097,q-.327,.156,3.398,dark)
     for(let s of duo){
      B(u+s*q*.219,.172,.146,q*.399,.115,2.757,0x718280)
      B(u+s*q*.219,.243,1.933,q*.329,.077,.734,0x45585e,sash,.286)
      B(u+s*.168,.267,1.132,.058,.099,.396,0x29373a)
     }
     B(u,.19,2.978,q-.561,.105,.417,blue,sash,.325)
     B(u,.521,3.68,q+.135,1.169,.159,0x737a78,cornice)
     B(u,.264,.001,q+.16,.759,.132,0xbbb4a7,stone)
    }else{
     const y=1.243+high,h=2.615-high+(j%2?.039:0)
     B(u,.053,y,q-.641,.123,h,steel)
     B(u,.126,y+.074,q-.798,.08,h-.17,(j+n)%5?blue:0x455f66,sash,.168+.093*(j%5))
     B(u,.192,y+h*.466,q-.729,.057,.06,steel)
     B(u,.109,y-.102,q-.487,.254,.139,0xa29e90,stone)
    }
    if(j>0)B(u-q*.5,.092,.582,.213,.211,3.829,0xa99f8d)
   }
   for(let s of duo)B(s*(w*.5-.084),.173,.152,.108,.127,4.587,0x606767)
  })
 }
 face(1.804,8.317,0,28.31,7,4)
 face(2.226,-7.9,PI,23.714,6,-1,.413)
 face(2.206,2.223,PI,27.637,6,1,.289)
 face(2.217,-2.052,0,28.918,7,4,.308)
 face(-18.336,.227,-H,14.286,4,-1,.39)
 face(-12.507,.081,H,3.874,1,0)
 face(16.953,-4.976,H,5.415,2,-1,.675)
 face(16.107,5.268,H,5.698,2,-1,.675)
 face(-15.42,7.565,0,5.36,2,-1,.39)
 B(-15.52,-7.189,2.191,3.73,.194,1.764,blue,sash,.336)
 // 开口朝东，狭院中央留空，沿两侧墙脚收水。
 B(2.537,.097,.017,30.084,4.272,.034,0xb4ad9f,stone)
 for(let s of duo)B(2.277,.083+s*1.642,.052,29.05,.146,.022,0x76756d,screenWall)
 for(let i=0;i<8;i++)B(-11.3+3.65*i,.088,.051,.037,3.139,.014,0x979184)
}

// 东门至凌云楼的中轴。道路分置于两边，中央是水池、花坛和步道。
function eastFountainSquare(){
 const stoneC=0xc4b4a0,lite=0xe6dac8,waterC=0x5fa9b0
 reserve(636,38,64,18.854);reserve(707.49,38,70.95,17.37)
 rect(634.671,38,61.655,17.11,'#dccfbb',0,.68)
 rect(633.88,38,59.26,16.207,'#e7dac5',0,.672)
 rect(706.94,38,64.68,15.975,'#ddd1bf',0,.47)
 function jets(x,z,b,r,h,i){
  B(x,z,b,r,r,h,0xeaffff,24,(i+.476)*.067)
  for(let j=0;j<4;j++){
   let u=cos(j*H+.44)*r*.81,v=sin(j*H+.44)*r*.81
   B(x+u,z+v,b,r*.627,r*.627,h*(.41+.16*sin((j+1)*1.69+i)),0xc5edec,24,(i+j+.18)/20)
  }
 }
 // SJ3297 从凌云楼俯看，双亭中间的方池和东面圆池各有一道窄水槽通往长池。
 const joint=0x918174,edge=0xd9cbb8,block=0xc6b6a5,iron=0x5a544c
 const C=650.27
 fill([[C-9.568,38],[C,30.174],[C+9.067,38],[C,45.826]],'#c3b6a3')
 for(let r of [6.834,7.084])track(oval(C,38,r,r,64),.128,'#d8c6af')
 for(let s of duo){
  track([[609.208,38+s*3.223],[641.361,38+s*3.223],[643.921,38+s*5.539]],.14,'#c1b09f')
  for(let k=0;k<15;k++)track([[613.057+k*2.101,38+s*2.204],[613.057+k*2.101,38+s*4.328]],.051,'#bdb19f',null,true)
 }
 function nozzle(x,z,y,r,h,i){
  B(x,z,y-.064,r*1.062,r*1.065,.129,0x827566,cornice)
  B(x,z,y+.041,r*.742,r*.737,.102,iron,cornice)
  jets(x,z,y+.127,r,h,i)
 }
 function basin(left,right,d,openW,openE,n){
  const w=right-left,m=(left+right)*.5,step=w/n
  B(m,38,.011,w,d,.201,joint)
  B(m,38,.211,w-.412,d-.435,.043,0x63969a,lake)
  for(let s of duo){
   for(let i=0;i<n;i++){
    const x=left+step*(i+.5)
    B(x,38+s*(d*.5-.139),.031,step-.014,.284,.252,i%3?block:stoneC,cornice)
    B(x,38+s*(d*.5-.129),.279,step-.012,.336,.079,i%4?lite:edge,cornice)
   }
   const gap=(s<0?openW:openE)?1.061:.018,x=m+s*(w*.5-.129),l=(d-.606-gap)*.5
   for(let j of duo){
    const z=38+j*(gap+l)*.5
    B(x,z,.026,.287,l,.258,stoneC,cornice)
    B(x,z,.279,.335,l-.012,.077,edge,cornice)
   }
  }
 }
 function channel(left,right,n){
  // 窄槽内的浅色横石下留出水面。
  const w=right-left,x=(right+left)*.5
  B(x,38,.015,w,1.212,.184,0x696661)
  B(x,38,.198,w,.993,.055,0x4d8689,lake)
  for(let a of duo){
   B(x,38+a*.558,.021,w,.203,.259,block,cornice)
   B(x,38+a*.552,.279,w-.034,.232,.081,edge,cornice)
  }
  for(let j=0;j<n;j++){
   const p=left+w*((j+.5)/n)
   B(p,38,.225,.229,.91,.079,iron)
   B(p,38,.301,.202,.902,.057,edge,cornice)
  }
 }
 basin(609.581,614.441,4.939,false,true,4)
 basin(616.512,641.012,4.305,true,true,15)
 channel(614.137,616.806,2)
 channel(640.711,644.018,3)
 // 方池呈一圈八组，长池呈单列八组。浅足座的水草与喷头交错。
 function head(x,z,r,h,i){
  const c=i%3?0x597443:0x556c41
  B(x,z,.178,r*2.568,r*2.531,.102,0x6e7467,cornice,0,i*.716)
  for(let k=0;k<6;k++){
   const a=i*.47+k*TAU/6,b=r*(1.046+.177*cos(k+i))
   B(x+b*sin(a),z+b*cos(a),.256,.183+.062*sin(a),.219,.101+.048*sin(2*a),k%2?c:0x80924d,38,.3,a)
  }
  nozzle(x,z,.279,r*.736,h,i)
 }
 for(let i=0;i<8;i++){
  const a=i*TAU/8
  head(612.011+sin(a)*1.523,38+cos(a)*1.535,.173,.498+.124*sin(i),i)
  head(618.156+i*3.03,38,.273,.813+.304*cos((i-3.5)*.914),i+8)
 }
 // 全景中的最低一圈贴地。三层水池的浅米色石板逐段留竖缝，收口用薄挑边。
 at(C,38,0,()=>{
  const rings=[[6.461,.011,.143,48],[5.612,.107,.621,48],[4.742,.57,1.101,44],[3.916,1.048,1.582,40]]
  for(let [i,[r,b,t,n]] of rings.entries()){
   const w=i?.263:.392,h=t-b
   ring(0,0,b,r-.064,.211,h,joint,cornice,n)
   const seg=Math.tan(TAU*.5/n)*2*(r+.042)
   for(let k=0;k<n;k++){
    const a=(k+.5)*TAU/n
    B(sin(a)*r,cos(a)*r,b,seg-.019,.177,h,k%5===0?0xbda997:k%3===1?stoneC:block,cornice,0,a)
   }
   ring(0,0,t-.038,r-.028,w,.074,edge,cornice,n)
   disc(0,0,t-.146,r-.103,.066,i?0x7ba9a5:0x8da7a1,lake,46)
  }
  // 中央浅碗以几圈短台阶外撇，设喷嘴和环状小喷头。
  disc(0,0,1.501,.449,.222,stoneC,cornice)
  for(let i=0;i<5;i++)disc(0,0,1.718+i*.097,.598+i*.13,.099,i<2?stoneC:block,cornice,13)
  disc(0,0,2.196,1.207,.087,lite,cornice,21)
  disc(0,0,2.279,1.018,.015,waterC,lake,19)
  nozzle(0,0,2.296,.338,1.972,1)
  for(let i=0;i<8;i++)nozzle(sin(i*TAU/8)*3.101,cos(i*TAU/8)*3.101,1.502,.152,.864+.12*sin(i*1.421),i)
 })
 // 全景近处的窄花坛在圆池正东，旁边两处黄花坛留出通往圆池的空隙。
 const flowerHeads=[0xebbb46,0xf3d07a,0xffdb68,0xffedbe,0x78638e]
 const hedgeC=0x42602e,hedgeTop=0x65853e
 at(659.068,38,0,()=>{
  B(0,0,.008,1.403,4.031,.244,stoneC,cornice)
  B(0,0,.241,1.472,4.082,.087,edge,cornice)
  B(0,0,.326,1.171,3.755,.029,0x63513f)
  for(let k=0;k<11;k++){
   const z=(k-5)*.327
   B(.067*cos(k),z,.348,.916+.115*cos(k*.712),.342,.042+.021*cos(1.071*k),0x587239,pine)
   for(let a of duo){
    const x=a*(.243+.147*cos(1.75*k)),v=z+.093*a*sin(k)
    B(x,v,.359,.18,.192,.104,0x5d823e,38)
    if((k+a)%3)B(x+.022,v,.45,.097,.11,.085,k%3?0xffe3e0:0xf0b5c9,38)
   }
  }
 })
 function seatArc(s,side,x0,x1){
  const a=atan2(x0,7.8),b=atan2(x1,3.262)
  for(let i=0;i<10;i++){
   const t=lerp(a,b,(i+.5)/10),rot=atan2(side*sin(t),s*cos(t)),w=(b-a)*.788
   const seat=(r,y,d,h,c,shrink=0)=>B(C+r*sin(rot),38+r*cos(rot),y,w-shrink,d,h,c,cornice,0,rot)
   seat(7.959,.012,.528,.318,block)
   seat(7.889,.327,.626,.097,edge,.009)
   seat(8.104,.416,.182,.322,block,.013)
   seat(8.15,.733,.162,.071,edge,.019)
  }
 }
 function stair(x,z,s,w){
  for(let k=0;k<5;k++){
   const h=.061+k*.072
   B(x,z+.327*s*k,.008,w,.33,h,k%2?stoneC:block,cornice)
   B(x,z+.327*s*k-.028*s,h,w+.019,.368,.035,edge,cornice)
  }
  B(x,z+1.705*s,.013,w,.482,.379,block,cornice)
 }
 for(let s of duo){
  // 池边五道浅级与两段弧座，台阶高度按平坦的行走地面压缩。
  stair(C,38+s*6.814,s,7.997)
  seatArc(s,1,4.16,7.423)
  seatArc(s,-1,4.16,5.709)
  for(let a of duo){
   const x=C+8.191*a,z=38+2.873*s
   B(x,z,.004,.468,.336,.021,iron,cornice)
   for(let k=-2;k<=2;k++)B(x+.081*k,z,.025,.039,.306,.014,0x86796b,cornice)
  }
  // 俯视可见两道深色狭长花带，临圆池一端向外退让。
  const outer=8.272
  function strip(x,w,inner,bloom,i){
   const z=38+s*(outer+inner)*.5,d=outer-inner
   const h=.653+.009*(i%2),q=bloom?.298:.335
   B(x,z,.011,w+.003,d,h-.081,block,cornice)
   B(x,z,h-.073,w+.006,d+.115,.097,edge,cornice)
   B(x,z,h+.022,w-.001,d-.373,q+.015*cos(i+s),i%4?hedgeC:0x476632,pine)
   B(x,z,h+q-.051,w-.019,d-.422,.112,hedgeTop,pine)
   if(d>1.488){
    B(x,z,h+q+.059,w-.012,d-1.32,.047,bloom?0x567236:0x653a35,pine)
    if(!bloom){
     B(x,z+.025,h+q+.093,w-.027,d-1.43,.049+.027*sin(i),i%3?0x6b3d34:0x693b34,pine)
     if(w>1)for(let a of duo)for(let b of duo){
      const u=x+b*.433+.085*cos(i+b),v=z+a*.476+.087*sin(i+a)
      B(u,v,h+q+.122,.869+.064*sin(i+b),.958+.146*cos(i+b),.088+.026*sin(i+b+a),i%2===0&&b===1?0x784439:0x704036,pine)
      B(u+.108,v-.056,h+q+.189,.463+.151*sin(i+a),.478+.189*cos(i+b),.061+.017*cos(i+a),i%3?0x804a40:0x764039,pine)
     }
    }
   }
  }
  for(let k=0;k<16;k++){
   const x=615.783+(k+.5)*1.7065
   strip(x,1.7065,4.615,false,k)
   // 沿水池一侧的花坛下沿是一排窄石座。
   B(x,38+4.397*s,.009,1.695,.519,.319,stoneC,cornice)
   B(x,38+4.383*s,.322,1.688,.598,.109,edge,cornice)
   B(x,38+4.59*s,.431,1.686,.156,.342,block,cornice)
  }
  for(let k=0;k<9;k++){
   const x=643.087+(k+.5)*.351
   strip(x,.351,max(4.617,sqrt(max(0,8.311**2-(x-C)**2))),false,k)
  }
  for(let k=0;k<11;k++){
   const x=654.318+(k+.5)*.337
   strip(x,.337,max(3.24,sqrt(max(0,8.31**2-(x-C)**2))),true,k)
  }
  for(let k=0;k<4;k++)strip(658.025+(k+.5)*1.396,1.396,3.24,true,k)
  for(let k=0;k<8;k++){
   const x=658.27+(k%4)*1.367+vary(-.213,.213),z=38+s*(4.816+floor(k/4)*1.866+vary(-.27,.27))
   const y=vary(1.056,1.077),c=pick(flowerHeads)
   for(let i=0;i<10;i++){
    const u=x+.637*cos(2.63*i+k),v=z+.688*sin(1.42*i+k)
    B(u,v,y-.034,.239,.261,.104,0x689446,38)
    B(u+.021,v,y+.049,.126,.123,.107+.031*cos(i+k),i%3?flowerHeads[(i+k)%4]:c,38)
   }
  }
  for(let k=0;k<18;k++){
   const x=655.887+k*.125,z=38+s*(7.334-.074*k+.393*cos(k))
   B(x,z,1.041,.22,.223,.096,0x628135,38)
   B(x,z,1.122,.143,.141,.097,flowerHeads[k%4],38)
  }
  reserve(660.37,38+5.207*s,6.32,3.837)
  for(let [x,t] of [[663.464,3.393],[663.456,8.105],[657.864,4.176],[654.67,7.959],[645.678,7.951],[616.094,7.919]]){
   const z=38+t*s,post=0x3c3a37
   B(x,z,.659,.167,.164,.536,post)
   B(x,z,1.194,.193,.188,.302,0xffe8c5,bulb,.49)
   B(x,z,1.492,.214,.211,.084,post,cornice)
   B(x,z,1.573,.146,.149,.04,post,cornice)
   for(let a of duo)for(let b of duo)B(x+.09*a,z+.088*b,1.186,.033,.031,.311,post)
   lamps.push([x,1.336,z])
  }
  // 六柱五跨，弧形金属挑臂只横跨每一根石柱。SJ3264 可见弧架中部的斜撑和小灯。
  const zinc=0x554d48
  function archBar(x,z,h,r){
   for(let k=-4;k<4;k++){
    const a=k/4,b=(k+1)/4
    overheadBar(x,z+a*r,h-.372*a*a,x,z+b*r,h-.372*b*b,.071,zinc)
    overheadBar(x+.079,z+a*r,h-.385*a*a-.024,x+.079,z+b*r,h-.385*b*b-.024,.042,0x88796b)
   }
   for(let a of duo){
    overheadBar(x,z+a*.058,h-.515,x,z+a*r*.483,h-.091,.065,zinc)
    overheadBar(x,z+a*.098,h-.527,x,z+a*r*.312,h-.213,.048,0x756a62)
   }
   B(x,z,h-.476,.258,.235,.192,0x403c38,cornice)
   B(x,z,h-.258,.158,.157,.131,0xffdcb2,bulb,.285)
   B(x,z,h-.126,.217,.196,.067,zinc,cornice)
  }
  for(let k=0;k<6;k++){
   const x=616.263+4.888*k,z=38+4.537*s
   B(x,z,.013,.53,.529,.697,stoneC,cornice)
   B(x,z,.696,.567,.566,.091,edge,cornice)
   B(x,z,.782,.427,.421,2.172,block,cornice)
   B(x,z,2.932,.43,.435,.072,0xaf9f8f,cornice)
   B(x,z,3.004,.454,.445,.126,edge,cornice)
   B(x,z,3.127,.27,.258,.1,zinc,cornice)
   archBar(x,z,3.677,1.273)
  }
  at(611.39,38+s*5.911,0,()=>{
   // 浅色四坡金属屋面。门柱与屋顶之间有宽檐枋，屋脊上保留方形收头。
   B(0,0,.009,4.426,4.398,.113,stoneC,cornice)
   B(0,0,.118,4.266,4.261,.057,edge,cornice)
   at(0,0,0,()=>{
   for(let a of duo){
    B(a*1.712,0,2.939,.365,3.775,.404,block,cornice)
    B(0,a*1.712,2.939,3.067,.366,.403,block,cornice)
    B(a*1.876,0,3.269,.089,3.798,.102,edge,cornice)
    B(0,a*1.876,3.268,3.759,.091,.105,edge,cornice)
    for(let b of duo){
     const x=a*1.712,z=b*1.712
     B(x,z,-.24,.519,.514,.333,stoneC,cornice)
     B(x,z,.092,.559,.552,.069,edge,cornice)
     B(x,z,.159,.417,.418,2.667,block,cornice)
     B(x,z,2.787,.449,.452,.168,edge,cornice)
     overheadBar(a*2.179,b*2.179,3.462,.058*a,.058*b,4.514,.085,0x83705f)
     for(let j=1;j<=5;j++){
      const q=j/6
      overheadBar(2.147*a,q*2.147*b,3.541,2.149*q*a,q*2.147*b,4.486-.955*q,.044,0x968678)
      overheadBar(q*2.147*a,2.147*b,3.541,q*2.147*a,2.149*q*b,4.486-.955*q,.044,0x968678)
     }
    }
   }
   B(0,0,3.366,4.382,4.383,.086,0x665348,cornice)
   B(0,0,3.452,4.297,4.296,.044,0xe4cead,cornice)
   for(let k=0;k<14;k++){
    const w=4.211-k*.293
    B(0,0,3.491+.0675*k,w,w+.008,.069,k%3?0xd3bfa4:0xd7c4aa,cornice)
   }
   B(0,0,4.412,.327,.324,.288,0x97836d,cornice)
   B(0,0,4.692,.364,.361,.053,iron,cornice)
   B(0,0,3.214,.413,.409,.163,0xffecca,bulb,.354)
   },.404)
   soft(0,0,4.274,4.209,0,.581)
  })
  eastJingPlazaSide(s)
  // SJ3297 里，亭子和绿篱之间有五级台阶，沿长边每隔几块石板便有短条嵌色。
  for(let k=0;k<5;k++){
   const h=.039*(k+1)
   B(614.682,38+s*(4.741+.623*k),.008,1.984,.628,h,k%2?stoneC:block,cornice)
   B(614.68,38+s*(4.708+.623*k),h,1.993,.589,.027,edge,cornice)
  }
  for(let i=0;i<20;i++){
   const x=610.135+i*2.763,z=38+s*8.754
   B(x,z,.004,.841,.291,.019,0xbaafa1,cornice)
   B(x,z,.022,.718,.221,.011,0x908579,cornice)
   B(x-.283,z,.031,.037,.218,.008,0xaca290,cornice)
   B(x+.283,z,.031,.037,.218,.008,0xaca290,cornice)
  }
  for(let k=0;k<4;k++)eastReadingBall(606.668-.121*k,38+s*(4.172+k*1.408))
  // 两道细线在亭间向小池收口，沿外圈铺地从门阶引至池边。
  track([[600.161,38+s*2.675],[608.072,38+s*2.675],[609.239,38+s*3.206]],.122,'#b4a28e')
  for(let k=0;k<6;k++)track([[601.022+k*1.506,38+s*2.749],[601.022+k*1.506,38+s*8.261]],.077,'#b9a88f')

  // 在大图和近景中都看得见的灰色镶石线，下面仍是原铺地。
  B(603.811,38+s*2.231,.004,5.326,.061,.017,0x918578,cornice)
  B(603.811+s*2.231,38,.004,.062,5.326,.016,0x918578,cornice)
  if(s>0){
   ring(603.811,38,.006,1.948,.077,.015,0x948679,cornice,40)
   ring(603.811,38,.006,1.804,.059,.016,0xa59687,cornice,8,PI/8,TAU+PI/8)
   ring(603.811,38,.006,1.542,.062,.015,0x958579,cornice,4)
   ring(603.811,38,.006,1.542,.062,.016,0xa79889,cornice,4,PI/4,TAU+PI/4)
  }
 }
 // 从凌云楼俯瞰可辨的方框、八角线和内环，画在地面贴图上。
 for(let a of duo){
  track([[601.149,38+2.231*a],[606.472,38+2.231*a]],.112,'#998e7f')
  track([[603.811+2.231*a,35.336],[603.811+2.231*a,40.664]],.112,'#998e7f')
 }
 track(oval(603.811,38,1.948,1.948,32),.114,'#988b7e')
 track(oval(603.811,38,1.847,1.847,8),.121,'#afa28c')
 track(oval(603.811,38,1.558,1.558,8,PI/8,TAU+PI/8),.132,'#9a8977')
}

// 天赐庄东区东教楼：长北翼、东北圆弧转角柱廊、东侧梯形阶梯教室、南侧阶梯教学翼与三处采光庭院
function eastTeachingCourt(){
 const F=3.5,P=0.6
 const cWall=0xede8db,cWallIn=0xe4ded0,cPier=0xf5f1e6,cPlinth=0xbab4a8
 const cApricot=0xd4a987,cApricotTop=0xdfb898,cTrim=0xe4dac7,cRoof=0x545960
 const cWin=0x455c67,cCurtain=0x495d67,cGlassDark=0x2d4552,cSoffit=0x686c70
 const cLouver=0x485058,cStep=0xcbc4b8,cGlow=0xfff0c8

 // 矩形体块（含石材勒脚、米白墙体与黑灰平屋面）
 function wing(x0,x1,z0,z1,fl,y0=0){
  let cx=(x0+x1)*.5,cz=(z0+z1)*.5,w=x1-x0,d=z1-z0,h=P+fl*F
  if(y0<=0){
   B(cx,cz,0,w,d,P,cPlinth,stone)
   B(cx,cz,P,w,d,h-P,cWall,stone)
  }else{
   B(cx,cz,y0,w,d,h-y0,cWall,stone)
  }
  B(cx,cz,h,w-.08,d-.08,.18,cRoof,roof)
  return h
 }

 // 浅杏色女儿墙（cornice=6 可积雪）
 function parapet(x0,z0,x1,z1,y,h=0.92,th=0.42){
  let cx=(x0+x1)*.5,cz=(z0+z1)*.5,dx=abs(x1-x0),dz=abs(z1-z0)
  if(dx>=dz)B(cx,cz,y,dx+th*.5,th,h,cApricot,cornice)
  else B(cx,cz,y,th,dz+th*.5,h,cApricot,cornice)
 }

 // 标准外立面：分层开窗、突出窗间柱与层间线脚（z向错位防闪烁）
 function facadeBay(x,z,ang,len,fl,opt={}){
  let y0=opt.y0||0,h=P+fl*F,yStart=y0?P+y0*F:P
  let splits=opt.splits||(len>12?2:1),pad=opt.pad??0.52
  let bays=opt.bays||max(2,round(len/3.4))
  let kind=opt.curtain?curtain:sash,col=opt.col||(opt.curtain?cCurtain:cWin)
  let seedBase=opt.seed||1
  at(x,z,ang,()=>{
   for(let j=y0;j<fl;j++){
    let wy=P+j*F+0.78,wh=F-1.42
    if(splits===1){
     let v=0.16+((seedBase*7+j*13)%11)*0.06
     B(0,0.03,wy,max(0.6,len-pad*2),0.14,wh,col,kind,v)
    }else{
     let sub=(len-pad*2-0.36*(splits-1))/splits
     for(let s=0;s<splits;s++){
      let sx=(s-(splits-1)*0.5)*(sub+0.36)
      let v=0.14+((seedBase*11+j*7+s*5)%13)*0.055
      B(sx,0.03,wy,sub,0.14,wh,col,kind,v)
     }
    }
   }
   let startI=opt.noEnds?1:0,endI=opt.noEnds?bays-1:bays
   let span=len-(opt.noEnds?0.36:0.44)
   for(let i=startI;i<=endI;i++){
    let px=(i/bays-0.5)*span
    B(px,0.11,yStart,0.44,0.28,h-yStart,cPier,stone)
   }
   if(y0===0&&!opt.noBelt)B(0,0.08,P+F-0.14,len+0.06,0.24,0.26,cTrim,cornice)
   if(!opt.noEave)B(0,0.09,h-0.16,len+0.10,0.28,0.22,cTrim,cornice)
  })
 }

 // 采光小天井内墙（通高窗带+层间实墙压条+窗间柱，兼顾精细与盒数）
 function wellWall(x,z,ang,len,fl,seed=1){
  let h=P+fl*F
  at(x,z,ang,()=>{
   B(0,0.03,P+0.75,max(1.2,len-0.8),0.14,h-P-1.45,cWin,sash,0.22+(seed%5)*0.12)
   for(let j=1;j<fl;j++)B(0,0.08,P+j*F-0.35,len-0.4,0.20,0.82,cWallIn,stone)
   for(let s of [-0.25,0.25])B(s*len,0.11,P,0.40,0.26,h-P,cPier,stone)
  })
 }

 // 阶梯折面窄竖窗带
 function stepSlit(x,z,ang,len,fl,seed=1){
  let h=P+fl*F
  at(x,z,ang,()=>{
   B(0,0.03,P+0.90,max(0.7,len-0.75),0.14,h-P-1.65,cCurtain,curtain,0.22+(seed%5)*0.11)
  })
 }

 // 屋顶楼梯间/电梯机房凸起
 function bulkhead(cx,cz,w,d,y,h=2.55){
  B(cx,cz,y,w,d,h,cWall,stone)
  B(cx,cz,y+h,w+0.28,d+0.28,0.34,cApricotTop,roof)
  B(cx,cz+d*0.5+0.03,y+0.55,w*0.56,0.12,1.15,cLouver,screenWall)
 }

 // 1. 预留三处庭院和步行空间

 cover(-14.45,-15.75,40.4,9.4)
 cover(13.05,-12.55,14.6,13.5)
 cover(27.45,-10.25,14.2,8.9)
 cover(27.6,-19.2,10.6,9.0)
 cover(25.3,-24.0,6.2,5.6)
 cover(-25.2,-7.1,14.2,8.2)
 cover(-17.25,-4.6,7.3,7.9)
 cover(-10.45,-2.7,6.4,7.3)
 cover(-3.3,-1.85,7.9,9.0)
 cover(3.2,-3.15,5.1,15.8)
 cover(6.4,12.8,11.5,16.8)
 cover(16.55,14.8,8.9,19.6)
 cover(25.25,19.65,8.5,14.6)
 cover(31.58,21.18,4.2,11.6)
 cover(27.0,6.5,10.6,11.8)
 cover(-13.6,-8.8,9.1,4.6,0,0)
 cover(-2.95,-8.7,7.2,4.7,0,0)
 cover(13.75,-0.5,16.0,10.6,0,0)

 // 2. 建筑主群体块（以平面为准，按东区地图缩放）

 const h4=P+4*F,h5=P+5*F

 // 长北翼（5层）
 wing(-34.65,-32.30,-20.40,-12.66,5)
 wing(-32.30,-18.17,-20.40,-11.21,5)
 wing(-18.17,5.75,-19.85,-11.05,5)

 // 北侧楼梯背墙留透空穿堂
 B(8.20,-10.94,0,4.90,10.18,P,cPlinth,stone)
 B(8.20,-10.94,P,4.90,10.18,F,cWall,stone)
 B(18.10,-10.94,0,4.50,10.18,P,cPlinth,stone)
 B(18.10,-10.94,P,4.50,10.18,F,cWall,stone)
 B(13.25,-10.94,P+F-0.26,5.20,10.18,0.26,cSoffit,cornice)
 wing(5.75,20.35,-16.03,-5.85,5,P+F)

 // 东北转角衔接塔与矩形核心（5层）
 B(21.325,-14.175,0,1.95,16.65,P,cPlinth,stone)
 B(21.325,-14.175,P,1.95,16.65,h5+0.9-P,cWall,stone)
 B(21.325,-14.175,h5+0.9,1.88,16.55,0.18,cRoof,roof)
 wing(22.30,34.60,-14.70,-5.85,5)

 // 西翼与南侧阶梯西段（4层，环绕西段两处小天井）
 wing(-32.30,-28.14,-11.21,-3.98,4)
 wing(-28.14,-20.89,-11.21,-2.21,4)
 wing(-20.89,-18.17,-11.21,-8.56,4)
 wing(-20.89,-13.63,-8.56,-0.68,4)
 wing(-13.63,-7.26,-6.35,0.92,4)
 wing(-9.03,-6.55,-11.05,-6.35,4)
 wing(-7.26,0.65,-6.35,2.63,4)

 // 中部南北连接翼（庭院2与主庭院之间，5层）
 wing(0.65,5.75,-11.05,4.85,5)

 // 东南阶梯教学翼（临主庭院内排5层，南侧四级阶梯退台4层）
 wing(0.65,21.75,4.85,12.40,5)
 wing(0.65,6.82,12.40,19.44,4)
 wing(6.82,12.10,12.40,21.86,4)
 wing(12.10,21.00,12.40,24.57,4)
 wing(21.00,29.50,12.40,26.96,4)
 wing(29.50,33.66,15.40,26.96,4)

 // 东侧主庭院连廊（底层架空通往院内，2-4层玻璃连廊）
 B(23.45,-5.50,0,3.30,0.70,P+F,cPier,stone)
 B(23.45,0.25,0,3.30,0.70,P+F,cPier,stone)
 B(23.45,-2.625,P+F-0.24,3.30,5.05,0.24,cSoffit,cornice)
 wing(21.75,25.15,-5.85,0.60,4,P+F)

 // 东楼梯形阶梯教室（西厅4层，东段逐级抬升的阶梯礼堂轮廓）
 wing(21.75,25.15,0.60,12.40,4)
 B(28.225,6.50,0,6.15,11.80,P,cPlinth,stone)
 B(28.225,6.50,P,6.15,11.80,12.60,cWall,stone)
 B(28.225,6.50,13.20,6.05,11.70,0.18,cRoof,roof)
 B(31.725,6.50,0,0.85,9.30,P,cPlinth,stone)
 B(31.725,6.50,P,0.85,9.30,13.05,cWall,stone)
 B(31.725,6.50,13.65,0.80,9.20,0.18,cRoof,roof)
 B(32.42,6.35,0,0.54,5.90,P,cPlinth,stone)
 B(32.42,6.35,P,0.54,5.90,13.50,cWall,stone)
 B(32.42,6.35,14.10,0.50,5.80,0.18,cRoof,roof)

 // 3. 东北圆弧转角外墙与底层柱廊（圆心 22.30,-14.70，半径 12.30）

 const cxA=22.30,czA=-14.70,nArc=6,dtA=H/nArc
 // 底层退凹弧形内芯（外侧留出可通行环形柱廊）
 for(let [dz0,dz1,dx] of [[0,3.90,8.60],[3.90,6.20,7.10],[6.20,8.20,4.70],[8.20,9.40,1.40]]){
  B(cxA+dx*0.5,czA-(dz0+dz1)*0.5,0,dx,dz1-dz0,P+F,cWallIn,stone)
 }
 // 底层退凹弧形玻璃门厅（5段）
 for(let i=0;i<5;i++){
  let t=H+(i+0.5)*(H/5),r=9.56,sw=2*r*Math.tan(H/10)+0.04
  B(cxA+sin(t)*r,czA+cos(t)*r,0.52,sw,0.22,F-0.08,cGlassDark,curtain,0.68,t)
 }
 // 底层圆弧柱廊地面与吊顶环梁（4段）
 for(let i=0;i<4;i++){
  let t=H+(i+0.5)*(H/4),r=10.95,sw=2*12.22*Math.tan(H/8)+0.04,ep=(i%2)*0.005
  B(cxA+sin(t)*r,czA+cos(t)*r,0,sw,2.62,0.16+ep,cStep,stone,0,t)
  B(cxA+sin(t)*r,czA+cos(t)*r,P+F-0.28+ep,sw,2.65,0.28-ep,cSoffit,cornice,0,t)
 }
 // 底层圆弧柱廊立柱（6根石柱+柱础）
 for(let i=0;i<6;i++){
  let t=H+0.08+i*(H-0.16)/5,r=11.75
  let px=cxA+sin(t)*r,pz=czA+cos(t)*r
  B(px,pz,0.16,0.72,0.72,0.44,cPlinth,stone,0,t)
  B(px,pz,0.60,0.58,0.58,F-0.24,cPier,stone,0,t)
 }
 // 二至五层圆弧和屋面
 for(let [dz0,dz1,dx] of [[0,5.10,11.10],[5.10,6.70,10.10],[6.70,8.50,8.50],[8.50,10.35,6.30],[10.35,11.85,3.00]]){
  let mx=cxA+dx*0.5,mz=czA-(dz0+dz1)*0.5,dd=dz1-dz0
  B(mx,mz,P+F,dx,dd,h5-(P+F),cWall,stone)
  B(mx,mz,h5,dx-0.04,dd-0.04,0.18,cRoof,roof)
 }
 // 二至五层圆弧外墙幕墙、窗间柱、挑檐与浅杏女儿墙（6段弧面）
 for(let i=0;i<nArc;i++){
  let t=H+(i+0.5)*dtA,ep=(i%2)*0.005
  let swWall=2*12.24*Math.tan(dtA*0.5)+0.03-(i===nArc-1?0.16:0)
  let swOut=2*12.38*Math.tan(dtA*0.5)+0.03
  B(cxA+sin(t)*11.48,czA+cos(t)*11.48,P+F+ep,swWall,1.50,h5-(P+F)-ep*2,cWall,stone,0,t)
  B(cxA+sin(t)*12.22,czA+cos(t)*12.22,P+F-0.14+ep,swOut,0.46,0.30,cTrim,cornice,0,t)
  for(let j=1;j<5;j++){
   let wy=P+j*F+0.78,v=0.22+((i*3+j*5)%7)*0.10
   B(cxA+sin(t)*12.28,czA+cos(t)*12.28,wy,swOut-0.36,0.16,F-1.36,cCurtain,curtain,v,t)
  }
  B(cxA+sin(t)*10.825,czA+cos(t)*10.825,h5+.045,swOut+.076,2.403,.132+ep,cRoof,roof,0,t)
  B(cxA+sin(t)*12.20,czA+cos(t)*12.20,h5+ep,swOut,0.52,0.98-ep*2,cApricot,cornice,0,t)
 }
 for(let i=0;i<=nArc;i++){
  let t=H+i*dtA
  B(cxA+sin(t)*12.34,czA+cos(t)*12.34,P+F,0.44,0.32,h5-(P+F),cPier,stone,0,t)
 }

 // 4. 浅杏色女儿墙外围与庭院收边

 // 北外沿
 parapet(-34.65,-20.20,-18.17,-20.20,h5)
 parapet(-18.17,-19.65,5.75,-19.65,h5)
 parapet(5.75,-19.10,20.35,-19.10,h5)
 parapet(20.35,-22.30,22.30,-22.30,h5+0.9,0.55)
 parapet(22.50,-26.75,22.50,-22.30,h5)
 // 西外沿
 parapet(-34.45,-20.40,-34.45,-12.66,h5)
 parapet(-34.65,-12.86,-32.30,-12.86,h5)
 parapet(-32.10,-11.21,-32.10,-3.98,h4)
 parapet(0.85,2.63,0.85,12.40,h5)
 parapet(0.85,12.40,0.85,19.44,h4)
 // 南阶梯外沿
 parapet(-32.30,-4.18,-28.14,-4.18,h4)
 parapet(-28.14,-2.41,-20.89,-2.41,h4)
 parapet(-20.89,-0.88,-13.63,-0.88,h4)
 parapet(-13.63,0.72,-7.26,0.72,h4)
 parapet(-7.26,2.43,0.65,2.43,h4)
 parapet(0.65,19.24,6.82,19.24,h4)
 parapet(6.82,21.66,12.10,21.66,h4)
 parapet(12.10,24.37,21.00,24.37,h4)
 parapet(21.00,26.76,33.66,26.76,h4)
 // 东外沿与东梯形礼堂女儿墙
 parapet(34.40,-14.70,34.40,-5.85,h5)
 parapet(25.15,-6.05,34.60,-6.05,h5)
 parapet(25.15,0.80,31.30,0.80,13.2,0.78)
 parapet(29.50,12.20,31.30,12.20,13.2,0.78)
 parapet(32.50,3.40,32.50,9.30,14.1,0.78)
 parapet(29.50,15.60,33.66,15.60,h4)
 parapet(33.46,15.40,33.46,26.96,h4)
 // 五层退四层跌落线女儿墙
 parapet(-32.30,-11.41,-18.17,-11.41,h5)
 parapet(0.65,12.20,21.75,12.20,h5)
 parapet(21.54,4.85,21.54,12.40,h5)
 // 三处采光庭院内圈女儿墙
 parapet(-18.17,-11.25,-9.03,-11.25,h5)
 parapet(-18.17,-8.36,-13.63,-8.36,h4)
 parapet(-13.63,-6.15,-9.03,-6.15,h4)
 parapet(-6.55,-11.25,0.65,-11.25,h5)
 parapet(-6.55,-6.15,0.65,-6.15,h4)
 parapet(5.75,-6.05,21.75,-6.05,h5)
 parapet(5.75,5.05,21.75,5.05,h5)
 parapet(5.55,-5.85,5.55,4.85,h5)
 parapet(21.95,-5.85,21.95,0.60,h4)

 // 5. 北侧主立面与主入口门厅

 facadeBay(-26.41,-20.40,PI,16.4,5,{bays:5,seed:1})
 facadeBay(-6.21,-19.85,PI,23.8,5,{bays:7,seed:2})
// 北向楼梯与多层开敞外廊。宽梯顶端接二层，两侧白墙包住平台。
 at(13.05,-16.03,PI,()=>{
  const rail=0x717882,cap=0xab6859
  for(const s of duo){
   B(7.06*s,2.04,0,.48,4.08,h5,cWall,stone)
   for(let j of [1,3,4])B(s*7.06,2.057,P+F*j+.252,.54,4.101,.35,cap,cornice)
  }
  for(let f=1;f<=4;f++){
   const y=P+F*f
   B(0,1.644,y-.291,13.78,3.294,.297,cPier,cornice)
   B(0,3.307,y-.126,13.74,.158,.19,cap,cornice)
   B(0,-.021,y+.292,12.92,.225,2.58,cWin,curtain,.174*f)
   for(const x of [-6.61,-4.7,-2.68,6.61])B(x,3.136,y,.394,.449,F-.391,cPier,stone)
   for(const x of [-5.62,-.231,5.412])B(x,1.37,y+F-.474,.242,.242,.075,cGlow,bulb,.9)
   const end=f===1?-2.71:6.59,w=end+6.62
   for(const h of [.414,.89])B(end-w*.5,3.217,y+h,w,.072,.064,rail,cornice)
   for(let i=0;i<=Math.round(w);i++)B(end-i*w/Math.round(w),3.217,y,.066,.073,.924,rail,cornice)
  }
  B(0,1.651,h5-.394,13.78,3.316,.396,cPier,cornice)
  B(0,1.624,h5,13.793,3.245,.182,cRoof,roof)
  B(-4.79,.016,P,3.884,.19,3,cGlassDark,curtain,.622)
  const rise=(P+F)/19
  for(let i=0;i<19;i++){
   const z=3.51+(18-i)*.379
   B(1.953,z,0,9.346,.386,(i+1)*rise,i%2?0xc5b6aa:0xd1c3b7,stone)
   if(!(i%3))for(const x of [-2.598,6.509])B(x,z,(i+1)*rise,.093,.094,1.078,rail,cornice)
  }
  for(const x of [-2.598,6.509])for(const dy of [.36,.702,1.026])
   overheadBar(x,10.332,rise+dy,x,3.51,P+F+dy,.073,rail)
 })
 // 东北衔接段北面、西面与圆弧西侧收口
 stepSlit(21.325,-22.50,PI,1.90,5,8)
 stepSlit(20.35,-20.90,-H,3.10,5,51)
 facadeBay(22.30,-24.60,-H,4.1,5,{y0:1,bays:2,curtain:true,seed:9})

 // 6. 西立面与南侧阶梯教学立面

 facadeBay(-34.65,-16.53,-H,7.7,5,{bays:2,seed:10})
 facadeBay(-32.30,-7.60,-H,7.2,4,{bays:2,seed:11})
 stepSlit(-28.14,-3.10,-H,1.72,4,12)
 stepSlit(-20.89,-1.45,-H,1.50,4,13)
 stepSlit(-13.63,0.12,-H,1.58,4,14)
 stepSlit(-7.26,1.78,-H,1.68,4,15)
 facadeBay(0.65,7.50,-H,9.7,5,{bays:3,seed:16})
 facadeBay(0.65,15.92,-H,7.0,4,{bays:2,seed:17})

 // 南侧阶梯主立面（西段5阶+东段4阶）
 facadeBay(-30.22,-3.98,0,4.1,4,{bays:2,noBelt:true,seed:18})
 facadeBay(-24.51,-2.21,0,7.2,4,{bays:2,seed:19})
 facadeBay(-17.26,-0.68,0,7.2,4,{bays:2,seed:20})
 facadeBay(-10.44,0.92,0,6.3,4,{bays:2,seed:21})
 facadeBay(-3.30,2.63,0,7.8,4,{bays:2,seed:22})
 facadeBay(3.73,19.44,0,6.1,4,{bays:2,seed:23})
 facadeBay(9.46,21.86,0,5.2,4,{bays:2,seed:24})
 facadeBay(16.55,24.57,0,8.8,4,{bays:3,seed:25})
 facadeBay(27.33,26.96,0,12.6,4,{bays:4,seed:26})
 // 东南阶梯西向折面与5层退台高窗
 stepSlit(6.82,20.65,-H,2.40,4,27)
 stepSlit(12.10,23.21,-H,2.70,4,28)
 stepSlit(21.00,25.76,-H,2.38,4,29)
 facadeBay(11.20,12.40,0,20.8,5,{y0:4,bays:5,noEnds:true,noBelt:true,seed:30})

 // 7. 东立面与东楼梯形阶梯教室立面

 facadeBay(34.60,-10.28,H,8.8,5,{bays:3,seed:31})
 facadeBay(29.88,-5.85,0,9.4,5,{bays:3,seed:32})
 // 东连廊东西两面玻璃幕墙（2-4层）
 facadeBay(25.15,-2.625,H,6.4,4,{y0:1,bays:2,curtain:true,noBelt:true,seed:33})
 facadeBay(21.75,-2.625,-H,6.4,4,{y0:1,bays:2,curtain:true,noBelt:true,seed:34})
 // 东楼梯形阶梯教室（北高窗、竖向壁柱与东端梯形竖窗）
 at(28.225,0.60,PI,()=>{
  B(0,0.03,6.60,5.20,0.14,2.40,cCurtain,curtain,0.38)
  B(0,0.03,9.75,5.20,0.14,2.10,cCurtain,curtain,0.28)
  B(-1.5,0.03,0.95,2.10,0.14,2.60,cGlassDark,sash,0.52)
  for(let i=0;i<=3;i++)B((i/3-0.5)*5.6,0.11,P,0.44,0.28,12.60,cPier,stone)
  B(0,0.08,5.85,6.15,0.24,0.28,cTrim,cornice)
  B(0,0.09,13.02,6.22,0.28,0.22,cTrim,cornice)
 })
 stepSlit(30.40,12.40,0,1.76,3,35)
 at(32.69,6.35,H,()=>{
  for(let sx of [-1.8,0,1.8])B(sx,0.04,4.20,0.82,0.14,8.40,cCurtain,curtain,0.30+(sx>0?0.24:0))
  for(let sx of [-2.7,-0.9,0.9,2.7])B(sx,0.12,P,0.42,0.28,13.50,cPier,stone)
  B(0,0.09,13.92,5.96,0.28,0.24,cTrim,cornice)
 })
 // 东南端东面与北折面
 stepSlit(29.50,13.90,H,2.96,4,36)
 facadeBay(31.58,15.40,PI,4.1,4,{bays:2,noBelt:true,seed:37})
 facadeBay(33.66,21.18,H,11.5,4,{bays:3,seed:38})

 // 8. 三处采光庭院内立面（无大面积空白墙）

 // 主庭院（庭院3）北、南、西、东内立面
 facadeBay(8.20,-5.85,0,4.7,5,{bays:2,noBelt:true,noEave:true,seed:39})
 facadeBay(18.10,-5.85,0,4.3,5,{bays:2,noBelt:true,noEave:true,seed:40})
 facadeBay(13.25,-5.85,0,5.2,5,{y0:1,bays:2,noEnds:true,curtain:true,noBelt:true,noEave:true,seed:41})
 facadeBay(13.75,4.85,PI,15.8,5,{bays:5,seed:42})
 facadeBay(5.75,-0.50,H,10.5,5,{bays:3,seed:43})
 facadeBay(21.75,2.72,-H,4.15,4,{bays:2,noBelt:true,noEave:true,seed:44})
 // 西段庭院1与庭院2采光内立面
 wellWall(-13.60,-11.05,0,9.0,5,45)
 wellWall(-15.90,-8.56,PI,4.4,4,46)
 wellWall(-11.33,-6.35,PI,4.4,4,47)
 wellWall(-2.95,-11.05,0,7.0,5,48)
 wellWall(-2.95,-6.35,PI,7.0,4,49)
 stepSlit(0.65,-8.70,-H,4.4,5,50)
 stepSlit(-6.55,-8.70,H,4.4,4,52)

 // 9. 屋顶楼梯间凸起、设备百叶与局部空调外机

 bulkhead(-31.8,-16.2,4.4,4.2,h5+0.18,2.5)
 bulkhead(2.9,-15.5,5.0,4.4,h5+0.18,2.7)
 bulkhead(16.8,8.8,4.8,4.0,h5+0.18,2.5)
 bulkhead(25.2,20.2,4.6,4.0,h4+0.18,2.4)
 // 屋顶低矮机电通风围挡
 B(-10.5,-15.5,h5+0.18,6.2,3.2,0.85,cLouver,screenWall)
 B(-10.5,-15.5,h5+1.03,6.4,3.4,0.12,cRoof,roof)
 B(27.5,-10.2,h5+0.18,5.4,3.4,0.85,cLouver,screenWall)
 B(27.5,-10.2,h5+1.03,5.6,3.6,0.12,cRoof,roof)
 // 局部背侧与庭院外机（克制点缀）
 at(-32.30,-7.60,-H,()=>acUnits(-1.8,0.22,1.65,3,F))
 at(5.75,-0.50,H,()=>acUnits(2.6,0.22,1.65,4,F))
}

// 东区田径场西侧。六段看台的尽头是平顶主席台，南面另有轻型遮阳棚。
// 东区田径场。2025 年修缮后，旧航拍里的分色看台已换成连续的蓝色台阶。
// 2026 数院体心运动会、全校运动会的南北两组现场照可对上两组看台和南端灰棚。
function eastGrandstand(){
 const saved=seed
 // 西边的跑道有一条延伸到弯道外的百米直道，终点前有白色跑道号。
 // 将细线和号码画到现有地表，避免第一视角下平行薄片闪烁。
 pen.save()
 pen.translate(555,-58)
 pen.scale(66/80,125/136)
 const trackRed='#ae4c46',chalk='#f5dcc5'
 function oval(r,w,c){
  pen.beginPath()
  pen.roundRect(-r,-28-r,2*r,56+2*r,r)
  pen.lineWidth=w
  pen.strokeStyle=c
  pen.stroke()
 }
 oval(34.265,9.978,trackRed)
 rect(-34.22,0,9.982,96.356,trackRed)
 for(let j=0;j<=8;j++){
  const r=29.423+j*1.206
  oval(r,j===0||j===8?.179:.137,chalk)
  rect(-r,0,.159,96.254,chalk)
 }
 for(let i=0;i<19;i++)rect(-29.191,-25.936+2.861*i,.091,.917,'#714f4b')
 rect(-34.25,27.872,9.931,.237,'#fae8d1')
 for(let s of duo)rect(-34.298,s*47.079,9.931,.148,chalk)
 const names=['010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001010010','111101111101111']
 for(let j=0;j<8;j++){
  const x=-30.029-j*1.206
  for(let k=0;k<15;k++)if(names[j][k]==='1')rect(x+(1-k%3)*.175,27.031-floor(k/3)*.198,.187,.202,'#ffefd8')
  for(let i=0;i<3;i++)rect(x,-20.647+i*17.478,.087,.317,'#6e7972')
 }
 pen.restore()
 const white=0xf4f3ed,edge=0xe6e7df,concrete=0xbfc4bf,blue=0x315798,blueTop=0x3664a7
 const rail=0x738f8a,dark=0x42545a,steel=0x627578
 // 靠跑道一边的白色矮墙有一排百叶。顶面和栏杆突出墙面少许。
 function grille(x,z,y,w,h){
  B(x,z,y,w,.075,h,0x858e8d)
  for(let i=0;i<5;i++)B(x,z+.04,y+h*(i+.423)/5,w+.014,.061,h*.135,0xc3c7c1,6)
  for(let s of duo){
   B(x+s*w*.5,z+.037,y-.042,.052,.1,h+.092,white)
   B(x,z+.041,y+h*(s+1)*.5-.021,w+.069,.094,.048,white)
  }
 }
 function railSpan(x,z,y,w,h,n=0){
  if(!n)n=max(1,round(w/3.038))
  B(x,z,y,w,.047,h-.066,rail,52,.817)
  B(x,z,y+h-.067,w+.059,.089,.079,rail,6)
  B(x,z,y+.031,w+.016,.074,.062,rail)
  for(let k=0;k<=n;k++)B(x-w*.5+w*k/n,z,y-.027,.094,.101,h+.084,rail)
 }
 function incline(x,a,b,c,d,h=.795){
  const n=max(3,round(hypot(a-c,b-d)/.355))
  for(let i=0;i<=n;i++){
   const t=i/n
   B(x,a+t*(c-a),b+t*(d-b)-.039,.062,.062,h+.057,rail)
  }
  for(let y of [h,.027])overheadBar(x,a,b+y,x,c,d+y,.078,rail)
 }
 function bleachers(x,w){
  const step=.345,pitch=.91
  B(x,-.064,.014,w+.024,8.29,1.024,white)
  // 九排连续蓝台阶。两端的窄半阶位于座台里侧。
  for(let j=0;j<9;j++){
   const z=3.579-j*pitch,y=1.341+j*step
   B(x,z,1.016,w,pitch+.017,y-1.016,j%2?blue:0x325da2)
   B(x,z,y-.009,w+.011,pitch-.008,.067,blueTop,6)
   for(let s of duo)B(x+s*(w*.5-.618),z+.153,y-.189,.773,.583,.387,0x3765a7,6)
  }
  B(x,4.185,.017,w+.079,.344,1.123,white)
  B(x,4.362,.896,w+.104,.361,.257,edge,6)
  railSpan(x,4.332,1.12,w,.768)
  railSpan(x,-4.093,4.123,w,.851)
  for(let s of duo){
   grille(x+s*w*.318,4.374,.296,.973,.419)
   incline(x+s*(w*.5-.103),3.98,1.278,-3.952,4.177,.807)
  }
 }
 function aisle(x,width){
  const dz=.442
  for(let j=0;j<18;j++){
   const z=4.078-j*dz,y=.229*(j+1)
   B(x,z,.018,width,dz+.013,y-.024,concrete,stone)
   B(x,z,y-.037,width+.007,dz+.019,.047,0xddded8,6)
   for(let s of duo){
    const b=x+s*width*.453,high=1.257+j*.164
    B(b,z,.018,.191,dz+.023,high,white,6)
   }
  }
  B(x,-3.974,.013,width,.709,4.138,white,6)
  B(x,-3.982,4.142,width,.722,.058,blueTop,6)
  for(let s of duo)overheadBar(x+s*width*.453,4.257,1.292,x+s*width*.453,-3.726,4.206,.142,white)
  railSpan(x,-4.086,4.191,width,.809,1)
 }
 function cabin(){
  // 南侧小棚是薄灰顶。屋面下靠背排有深色值守室，前柱落在台阶边。
  const pole=0x56616b,tin=0x717781
  at(-27.124,-.661,0,()=>{
   for(let x of [-3.619,0,3.593])for(let z of [-3.457,3.566]){
    B(x,z,1.224,.162,.177,5.265,pole)
    B(x,z,6.228,.311,.31,.272,pole)
    overheadBar(x,z,5.814,x,z*.828,6.378,.104,pole)
   }
   B(0,0,6.463,7.674,7.529,.162,0x777c81,6)
   B(0,0,6.62,7.559,7.446,.079,0x8f9294,roof)
   for(let s of duo){
    B(s*3.661,0,6.309,.178,7.382,.166,pole)
    B(0,s*3.628,6.304,7.372,.216,.173,pole)
   }
   for(let k=-2;k<=2;k++)B(k*1.191,0,6.429,.092,7.35,.081,tin)
   at(.837,-2.23,0,()=>{
    B(0,0,3.461,2.292,2.305,2.899,0x434f55)
    B(0,1.171,4.537,1.976,.117,.996,0x697777,14,.327)
    for(let s of duo)at(s*1.142,0,s*H,()=>{
     B(-.129,.032,4.541,1.73,.108,.994,0x73807f,14,.261)
     B(-.127,.092,4.481,1.821,.108,.087,pole,6)
    })
    B(0,1.171,5.541,2.17,.206,.081,pole,6)
    B(0,1.194,4.458,2.134,.148,.087,pole,6)
    B(1.429,1.699,6.115,.258,.274,.223,0xf6ebd6,bulb,.561)
   })
  })
 }
 function rostrum(){
  // 东面有一整排宽台阶，两侧各有一条凹进平台的小梯，矮墙留两只通风口。
  const cap=0xedefeb,pale=0xbfc6c3,green=0x77958b,foot=0xe7e9e4
  B(0,.099,.006,12.529,8.595,1.088,white)
  B(0,4.261,.849,12.626,.597,.261,foot,6)
  for(let s of duo)grille(s*4.922,4.406,.277,.866,.431)
  B(0,-1.943,1.06,12.537,4.606,.941,pale,6)
  for(let j=0;j<4;j++){
   const h=1.295+.232*j
   B(0,3.528-j*.904,1.057,12.512,.926,h-1.057,0xbec4c0,stone)
   B(0,3.533-j*.905,h-.037,12.54,.925,.054,0xd9dbd6,6)
  }
  railSpan(0,4.247,1.074,12.119,.387,14)
  for(let s of duo){
   for(let j=0;j<9;j++){
    const h=(j+1)*.223
    B(s*6.769,4.093-j*.568,.011,1.179,.588,h-.011,pale,stone)
    B(s*6.769,4.1-j*.568,h-.058,1.207,.578,.067,white,6)
    B(s*7.364,4.092-j*.568,.011,.181,.588,h+.132,white)
   }
   B(s*6.775,-2.698,.003,1.327,3.592,1.994,white,6)
   incline(s*7.317,4.348,.256,-.747,2.107,.739)
   incline(s*6.21,3.923,1.241,.271,2.086,.823)
   for(let d of [6.136,7.312])at(s*d,-1.698,H,()=>railSpan(0,0,2.011,2.795,.852,2))
  }
  // 背墙两扇深框方窗，正中是校运会背景板。桌和讲台均保留在外沿的宽梯上方。
  B(0,-4.119,.036,14.783,.574,5.759,white)
  B(0,-3.709,2.003,9.434,.286,3.197,0x3a4655)
  for(let k=-3;k<=3;k++)B(k*1.271,-3.559,2.006,.073,.088,3.191,0x606766)
  B(0,-3.554,4.613,9.339,.104,.079,0x666969)
  B(0,2.701,5.829,15.267,.178,.389,white,6)
  for(let s of duo){
   const x=s*6.031
   B(x,-3.858,3.03,1.105,.216,1.414,0x333b3c)
   B(x,-3.724,3.114,.963,.101,1.237,0x6e8585,15,.463)
   B(x,-3.671,4.069,1.029,.073,.083,0x394347)
   B(x,-3.672,3.11,.062,.068,.979,0x3e4546)
   B(s*7.093,-3.123,2.057,.431,1.568,3.62,white,6)
   B(s*4.86,-3.165,2.014,.382,1.484,3.744,white,6)
  }
  // 四道挑梁从背墙延伸到檐口，外侧两道各有一盏吊灯。顶沿另有朝跑道的灯组。
  for(let k of [-3,-1,1,3]){
   const x=k*1.601
   B(x,-.828,5.347,.294,6.427,.324,edge,6)
   if(abs(k)===3){
    B(x,1.086,5.072,.074,.081,.306,0x384347)
    B(x,1.174,4.927,.316,.278,.282,0x323d43)
    B(x,1.289,4.962,.223,.114,.158,0xffebcd,bulb,.486)
   }
  }
  B(0,-.926,5.623,15.233,7.415,.368,cap,6)
  B(0,-.961,5.977,15.136,7.198,.126,0x51565b,roof)
  for(let s of duo){
   B(s*7.528,-.908,5.898,.192,7.355,.327,white,6)
   for(let t of [2.971,6.766]){
    B(s*t,2.125,5.998,.771,.279,.409,0x424a4e)
    for(let k=-1;k<=1;k++)B(s*t+.204*k,2.26,6.231,.17,.094,.141,0xffefcc,bulb,.371)
   }
  }
  // 春秋校运会有临时横幅、布景和主席台桌椅，夏冬只保留固定看台。
  function eventBox(x,z,y,w,d,h,c){B(x,z,y,w,d,h,c,62,-1)}
  function eventText(x,z,y,text,span,size,c){
   const chars=Array.from(text)
   for(let j=0;j<chars.length;j++){
    const slot=letterSlot(chars[j])
    if(slot>=0)B(x+(j+.5-chars.length*.5)*span/chars.length,z,y-size*.5,size,.036,size,c,62,slot)
   }
  }
  eventBox(0,-3.472,2.016,9.126,.224,3.071,0x518eaa)
  eventBox(0,-3.328,4.83,9.044,.067,.181,0x66a2b5)
  eventBox(0,-3.328,2.17,9.044,.076,.29,0x548ca9)
  eventText(.299,-3.293,4.022,'体育强则中国强',4.396,.521,white)
  eventText(.307,-3.293,3.389,'国运兴则体育兴',4.085,.404,0xe4e9d6)
  eventBox(0,-.157,1.994,10.773,.829,.864,0x803439)
  eventBox(0,-.132,2.838,10.862,.897,.097,0x84383c)
  for(let k=-5;k<=5;k++){
   eventBox(k*.959,-.169,2.941,.377,.282,.027,0xe7e3d8)
   eventBox(k*.959+.314,-.036,2.948,.116,.113,.112,0xe5e6dc)
   eventBox(k*.96,-1.052,2.055,.688,.567,.548,0x6b4136)
   eventBox(k*.96,-1.283,2.48,.697,.138,.482,0x714538)
  }
  for(let k=-23;k<=23;k++)eventBox(k*.224,.268,2.003,.046,.058,.819,0x713038)
  eventBox(-5.834,.109,2.01,.599,.549,1.056,0x79463c)
  eventBox(-5.834,.105,2.958,.727,.653,.233,0x8f5340)
  eventBox(-5.851,.056,3.161,.033,.039,.303,0x393f40)
  eventBox(-5.835,.04,3.459,.087,.138,.072,0x313c43)
  // 两次运动会的横幅届次不同，保留赛事类型。
  eventBox(0,2.731,5.643,15.33,.183,.834,0xc63e42)
  eventText(0,2.853,6.049,'苏州大学学生、教职工体育运动会',12.559,.698,0xffecd6)
 }
 at(516.33,-58,H,()=>{
  cover(0,0,15.183,8.757)
  for(let s of duo){
   cover(s*28.628,.023,38.483,8.771)
   for(let [x,w] of [[15.27,11.58],[30.092,13.036],[43.5,8.754]])bleachers(s*x,w)
   for(let x of [22.317,37.866])aisle(s*x,2.506)
   for(let t of [9.517,47.844]){
    for(let j=0;j<9;j++){
     const z=3.57-j*.91
     B(s*t,z,.02,.217,.938,1.378+j*.345,edge,6)
    }
   }
   // 两头的沙坑紧贴看台前沿，不侵入第一条直道。
   rect(521.822,-58+s*18.906,1.473,7.297,'#d9b777',0,.083)
   rect(521.822,-58+s*18.906,1.325,7.109,'#c49c63',0,.047)
  }
  cabin()
  rostrum()
 })
 seed=saved
}

// 北校区16号楼（溢文桥东端L形老楼）：左四层灰板转角楼 + 中内凹圆门错位窄窗阶梯间 + 右三层外廊蓝窗白瓷底楼
function canalWorkshop(){
 const cPlinth=0x6f6d68,cRoof=0x76797c,cCap=0x9a9790
 const cLeftWall=0x988879,cLeftTrim=0xa4998b,cLeftEave=0x858178,cLeftSeam=0x7d7971,cLeftGlass=0x3b494e
 const cStairWall=0x94846c,cStairTrim=0x948f86,cArchLight=0xe6d49f,cPorchDark=0x524e48,cSignBand=0x3e4040,cDoorGlass=0x23252c
 const cTile=0xeeebe3,cTileLine=0xd1cec6,cRightWall=0x8a867d,cRail=0xb9b6ad,cRightTrim=0xc6c2b9,cBlueGlass=0x3e658e
 const cPipe=0x585d61,cAc=0xe8e4d9,cBracket=0x464a4d
 const vineCols=[0x3c2f27,0x4b3b30,0x584639,0x342c26]

 // 地面树障覆盖（紧贴L形主体与凹门门龛，前侧桥头步道留空）
 cover(-8.78,.05,13.75,14.90)
 cover(.60,-.35,5.30,14.00)
 cover(9.15,-10.70,12.10,36.00)

 // 局部辅助：确定性暗窗亮灯分布、雨水管、外机、深棕冬藤枝条
 function litV(a,b){return .14+((a*7+b*13)%11)*.062}
 function pipe(x,z,y0,y1,hopper=true){
  B(x,z,y0,.14,.14,y1-y0,cPipe)
  if(hopper)B(x,z,y1-.26,.28,.24,.26,cPipe,cornice)
 }
 function addAc(x,z,y,ang,withBar=true){
  at(x,z,ang,()=>{
   B(0,.19,y,.92,.36,.64,cAc,condenser)
   if(withBar)B(0,.16,y-.08,.96,.38,.08,cBracket)
  })
 }

 // 1. 左侧四层灰板转角楼 x[-15.55..-2.0], z[-7.3..7.4], 顶高约16.75
 const fL=3.70
 B(-8.775,.05,0,13.66,14.80,.48,cPlinth,cornice)
 B(-8.775,.05,.48,13.55,14.70,14.77,cLeftWall,stone)
 // 深出挑平屋顶檐口、防水屋面与女儿墙压顶（可积雪）
 B(-8.775,.05,15.25,13.78,14.92,.18,cLeftEave,cornice)
 B(-8.775,.05,15.43,14.36,15.52,.30,cLeftTrim,cornice)
 B(-8.775,.05,15.73,13.10,14.20,.14,cRoof,roof)
 B(-8.775,7.38,15.73,13.90,.36,.34,cCap,roof)
 B(-8.775,-7.28,15.73,13.90,.36,.34,cCap,roof)
 B(-15.52,.05,15.73,.36,14.30,.34,cCap,roof)
 B(-2.12,.05,15.73,.36,14.30,.34,cCap,roof)
 // 屋面小梯间设备房（总高16.75）
 B(-6.20,-2.40,15.87,4.10,3.40,.76,cLeftWall,stone)
 B(-6.20,-2.40,16.63,4.34,3.64,.12,cCap,roof)
 B(-6.20,-.68,16.02,2.10,.10,.48,ink,screenWall)

 // 临桥的老钢窗。最上层三开间下半截合用一框，下一排金边只包局部。
 const leftXs=[-13.55,-10.15,-6.75]
 function reveal(x,y,w,h){
  for(let s of duo){
   B(x+s*(w+.157)*.5,7.785,y,.157,.39,h,0xdc9d32)
   B(x,7.785,y+h*.5-.072+s*h*.5,w,.39,.144,0xecba55)
  }
 }
 for(let j=0;j<4;j++){
  let y0=.48+j*fL
  B(-8.775,7.48,y0+.58,13.76,.28,.20,cLeftSeam,cornice)
  B(-10.15,7.46,y0+2.42,10.20,.08,.10,cLeftTrim)
  for(let k=0;k<3;k++){
   const u=leftXs[k]
   B(u,7.437,y0+.76,2.68,.194,2.28,cLeftGlass,sash,litV(k+1,j+2))
   B(u,7.55,y0+2.093,2.735,.057,.072,0x423e36)
   for(let s of duo)B(u+s*.443,7.552,y0+.76,.048,.064,2.28,0x433f37)
   if(j===2&&k<2)reveal(u,y0+.706,2.856,1.568)
  }
  if(j===3)reveal(-10.15,y0+.706,9.754,1.631)
 }
 for(let px of [-15.22,-11.85,-8.45,-5.08])B(px,7.45,.48,.48,.241,14.77,cLeftTrim,stone)
 for(let sx of [-4.25,-3.35,-2.55])B(sx,7.41,.52,.06,.05,14.68,cLeftSeam)

 // 左楼-x北侧转角山墙（对应7-right图：前角1列转角窗 + 后段竖缝灰板实墙）
 at(-15.55,.05,-H,()=>{
  for(let j=0;j<4;j++){
   let y0=.48+j*fL
   B(0,.08,y0+.58,14.84,.22,.18,cLeftTrim,cornice)
   B(5.30,-.06,y0+.76,2.08,.24,2.28,cLeftGlass,sash,litV(4,j+1))
   if(j>0)B(5.30,.06,y0+2.42,2.12,.08,.10,cLeftTrim)
  }
  for(let ux of [7.06,3.92])B(ux,.05,.48,.52,.24,14.77,cLeftTrim,stone)
  for(let sx of [1.20,-2.00,-5.10])B(sx,.02,.52,.07,.05,14.68,cLeftSeam)
 })

 // 左楼-z背面立面（四层三列窗）
 at(0,-7.30,PI,()=>{
  for(let j=0;j<4;j++){
   let y0=.48+j*fL
   if(j>0)B(8.775,.08,y0+.58,13.66,.22,.18,cLeftTrim,cornice)
   for(let k=0;k<3;k++)B(13.55-k*3.40,.06,y0+.76,2.58,.24,2.22,cLeftGlass,sash,litV(k+5,j))
  }
  for(let ux of [11.85,8.45])B(ux,.05,.48,.42,.20,14.77,cLeftTrim,stone)
 })

 // 2. 中间内凹圆门与高低错位窄窗阶梯间 x[-2.0..3.2], 前墙z=6.0（内退1.4m）
 // 2019 年来访者正面近照可见两道下收月洞、细黄砖缘、右偏厅柱和左侧楼梯。
 // 分排切去弦长，前后券之间留出短洞，内厅深度及楼梯尾端按透视推定。
 const cX=.60,cY=2.063,r=1.626,foot=.968,brow=cY+r
 B(cX,-2.995,0,5.20,8.61,12.8,cStairWall,stone)
 for(let s of duo)B(cX+s*2.143,2.965,0,.914,3.316,3.787,0x4d493f)
 B(cX,2.965,3.786,5.20,3.316,9.014,cStairWall,stone)
 function shoulders(y,dy,opening,lip){
  for(let s of duo){
   let m=cX+s*(1.30+opening*.5)
   B(m,5.30,y,2.60-opening,1.40,dy,cStairWall,stone)
   B(cX+s*(opening+lip*.5),6.028,y,lip,.138,dy,cArchLight)
   B(cX+s*(opening-.103),4.589,y,.212,.327,dy,0x9e8c6c)
  }
 }
 shoulders(0,foot,1.192,.174)
 const n=18,step=(brow-foot)/n
 for(let j=0;j<n;j++){
  let y=foot+j*step,d=y+.5*step-cY,t=sqrt(r*r-d*d)
  shoulders(y,step,t,sqrt((r+.143)**2-d*d)-t)
 }
 B(cX,5.30,brow,5.20,1.40,12.80-brow,cStairWall,stone)
 B(cX,4.543,brow,1.192,.327,.163,0x92866d)
 B(cX,6.028,brow,1.258,.138,.103,cArchLight)
 B(cX,6.028,brow+.103,.727,.138,.045,cArchLight)
 for(let s of duo){
  B(cX+s*1.954,6.014,0,1.269,.128,.538,0xab9b86,stone)
  B(cX+s*1.436,6.084,.036,.269,.103,.449,0xceba92,stone)
 }
 B(.60,-.65,12.80,5.24,13.52,.26,cStairTrim,cornice)
 B(.60,-.65,13.06,4.80,12.90,.12,cRoof,roof)
 B(.45,5.96,13.06,4.90,.28,.18,cCap,roof)
 B(.45,-7.24,13.06,4.90,.28,.18,cCap,roof)
 B(cX,3.716,0,2.396,4.815,.086,0xcabdac,stone)
 B(cX,2.357,.087,2.896,2.08,.033,0x373535)
 B(cX,1.348,0,3.438,.107,3.792,cDoorGlass)
 B(1.133,2.585,.062,.178,.216,3.739,0x574e45)
 for(let j=0;j<8;j++){
  let u=-.629+.162*j,y=1.982+.139*j
  B(u,2.051,y,.179,.871,.217,0x3f3c38)
  B(u,1.582,.161,.168,.407,y-.143,0x303132)
  B(u,2.431,y+.191,.218,.123,.052,0x595549)
 }
 B(.607,1.995,.136,2.833,.196,.142,0x45413c)
 for(let s of duo){
  let x=cX+s*1.232
  B(x,5.236,0,.359,.434,.424,0x958977)
  B(x,5.228,.412,.462,.448,.267,0x254333,pine)
  B(x-.053,5.249,.661,.301,.28,.215,0x3b5640,pine)
 }
 B(-1.397,6.239,1.717,.476,.476,.849,0x656256)
 B(-1.397,6.491,1.779,.414,.039,.717,0x828376)
 overheadBar(-1.62,6.526,2.248,-1.185,6.526,2.011,.149,0x39a5bb)

 // 阶梯间高低错位窄窗：右侧三层半层高主楼梯横窗 + 左侧错位竖窄窗
 for(let i=0;i<3;i++){
  let yMain=4.85+i*2.95,ySide=4.05+i*2.85
  B(1.08,5.95,yMain,2.80,.22,1.46,0x323735,sash,litV(i+2,5))
  B(1.08,6.09,yMain-.14,2.98,.26,.16,cStairTrim,cornice)
  B(1.08,6.09,yMain+1.46,2.98,.24,.14,cStairTrim,cornice)
  B(-1.18,5.95,ySide,.86,.22,1.44,0x39372e,sash,litV(i+4,3))
  B(-1.18,6.08,ySide-.12,1.00,.24,.14,cStairTrim,cornice)
 }
 B(-.52,6.06,4.00,.34,.22,8.76,cStairTrim,stone)
 // 旧照里方形蓝标与两个错位的数字牌都在圆门右手，非楼号。
 B(.558,6.35,8.202,2.88,.178,2.671,0x875443)
 at(.558,6.485,0,()=>canalMonogram(1.332,0x144aaa),9.855)
 lettering(.558,6.478,8.873,'BLUE PARK',1.87,.207,0x382820)
 function marker(x,z,y,n){
  let p=[[-.559,-.374],[-.417,.398],[.534,.673],[.423,-.631],[-.322,-.694]]
  for(let j=0;j<p.length;j++){
   let [u,h]=p[j],[v,k]=p[(j+1)%p.length]
   overheadBar(x+u,z,y+h,x+v,z,y+k,.042,0xd6cfc0)
   B(x+u,z,y+h-.055,.109,.089,.114,0xccc6b6)
  }
  for(let [u,h,v,k] of [[-.559,-.374,-.18,-.379],[-.322,-.694,-.063,-.378],[-.417,.398,-.293,-.299],[-.212,-.301,.423,-.631]])
   overheadBar(x+u,z,y+h,x+v,z,y+k,.036,0xe9e5d7)
  B(x,z-.148,y-.136,.083,.335,.272,cBracket)
  B(x,z+.043,y-.329,.727,.081,.68,0xe5decf)
  B(x,z+.103,y-.181,.589,.05,.469,0x1b4190)
  lettering(x-.079,z+.148,y+.061,n,.343,.386,milk)
  lettering(x+.151,z+.148,y-.056,'楼',.174,.174,milk)
  for(let j=0;j<2;j++)B(x,z+.095,y-.236-.039*j,.424,.058,.017,0x78858b)
 }
 marker(2.239,6.361,4.099,'5')
 marker(4.723,7.524,6.274,'6')

 // 阶梯间-z背面错位窗与后门
 at(0,-7.30,PI,()=>{
  B(-.60,.05,.10,1.70,.22,2.55,cPorchDark,screenWall)
  for(let i=0;i<3;i++)B(-.60,.05,3.75+i*2.95,2.40,.22,1.42,cLeftGlass,sash,litV(i,6))
 })

 // 3. 右侧L形三层外廊蓝窗楼 x[3.2..15.1], z[-28.6..7.2], 顶高约14.0（后翼伸至z=-28.6）
 const fR=4.20
 // 底层：深灰勒脚 + 全段白瓷砖外墙（含正面与南侧长翼底层）
 B(9.15,-10.70,0,12.02,35.92,.44,cPlinth,cornice)
 B(9.15,-10.70,.44,11.90,35.80,4.21,cTile,stone)
 // 白瓷横分缝线与正面小浅色框板（呼应7-back右底层白墙细节，不写字）
 for(let y of [1.26,3.98]){
  B(9.15,7.21,y,11.86,.04,.06,cTileLine)
  B(15.11,-10.70,y,.04,35.76,.06,cTileLine)
 }
 // 白色横缝墙与底部镂空砖屏。影缝深处用暗砖实底，避免后墙透白。
 B(5.35,7.236,4.208,4.30,.092,8.992,0xe0dacc)
 for(let j=0;j<5;j++)B(5.35,7.288,4.946+j*1.788,4.3,.039,.036,0x918677)
 B(5.35,7.362,.096,4.313,.206,4.312,0x743e2f,fired)
 B(5.35,7.495,.058,4.351,.204,.498,0xbd7350,fired)
 B(5.35,7.496,4.296,4.409,.247,.222,0xc77f57,fired)
 for(let s of duo)B(5.35+2.042*s,7.494,.548,.253,.216,3.751,0xb76e49,fired)
 for(let j=0;j<16;j++){
  let y=.554+j*.231
  B(5.35,7.499,y,3.862,.104,.084,0xb86d48)
  for(let k=0;k<9;k++){
   let x=3.554+k*.423+(j%2)*.2115
   B(x,7.534,y+.081,.225,.136,.154,[0xc97f58,0xac6240,0xbb7553][(k*2+j)%3])
  }
 }
 B(3.976,7.626,.526,.809,.095,.874,0xb4724e,fired)
 for(let j=0;j<8;j++){
  let a=TAU*j/8,b=a+PI/4
  overheadBar(3.976+.269*cos(a),7.696,.958+.269*sin(a),3.976+.269*cos(b),7.696,.958+.269*sin(b),.061,0x8c5238)
 }
 B(3.976,7.708,.821,.073,.062,.278,0x914829)
 B(3.976,7.708,.924,.293,.063,.088,0x914829)

 // 门洞右侧砖墙折返至走道，两扇浅色带边框的牌板前后错落。
 B(3.165,6.758,0,.163,1.625,4.429,0xb97250,fired)
 for(let [x,z,w,y] of [[3.059,6.336,.438,1.096],[3.015,6.969,.722,1.026]]){
  B(x,z,y,.105,w,1.686,0x9a9181)
  B(x-.07,z,y+.043,.063,w-.071,1.598,0xcac7b7)
  B(x-.101,z,y+.801,.048,w,.04,0x948879)
 }

 // 二三层主体核（分三块无重叠衔接：前左实墙块 + 前右外廊退凹核 + 后伸长翼外廊退凹核）
 B(5.35,-.05,4.65,4.30,14.50,8.55,cRightWall,stone)
 B(10.75,-.60,4.65,6.50,13.40,8.55,cRightWall,stone)
 B(8.60,-17.95,4.65,10.80,21.30,8.55,cRightWall,stone)

 // 右楼L形平屋顶挑檐、防水屋面与女儿墙（可积雪）
 B(9.225,-10.70,13.20,12.45,36.50,.36,cRightTrim,cornice)
 B(9.15,-10.70,13.56,11.50,35.40,.14,cRoof,roof)
 B(9.15,7.12,13.56,12.20,.36,.40,cCap,roof)
 B(9.15,-28.52,13.56,12.20,.36,.40,cCap,roof)
 B(15.02,-10.70,13.56,.36,35.28,.40,cCap,roof)
 B(3.28,-10.70,13.56,.36,35.28,.40,cCap,roof)
 // 后翼屋顶低矮机电通风间
 B(8.40,-18.20,13.70,4.20,4.80,.92,cRightWall,stone)
 B(8.40,-18.20,14.62,4.44,5.04,.12,cCap,roof)
 B(8.40,-15.78,13.88,2.40,.10,.56,ink,screenWall)

 // 右楼+z正面右段外廊（x7.5..15.1, 进深1.1m）与蓝色高窗
 for(let j=0;j<2;j++){
  let yS=4.65+j*fR
  B(11.35,6.70,yS-.10,7.70,1.20,.26,cRightTrim,cornice)
  B(11.31,7.12,yS+.16,7.62,.20,1.06,cRail,stone)
  B(11.31,7.13,yS+1.22,7.66,.26,.12,cRightTrim,cornice)
  B(8.86,6.14,yS+.72,1.95,.20,2.86,cBlueGlass,sash,litV(3,j+4))
  B(11.34,6.14,yS+.72,1.95,.20,2.86,cBlueGlass,sash,litV(4,j+4))
  B(13.30,6.14,yS+.72,1.08,.20,2.86,cBlueGlass,sash,litV(5,j+4))
 }
 for(let cx of [7.62,10.12,12.56,14.98])B(cx,7.08,4.65,.34,.34,8.55,cRail,stone)
 // 右楼+z底层白瓷墙上的三扇蓝色高窗
 for(let [k,wx] of [[0,8.86],[1,11.34],[2,13.76]])B(wx,7.16,1.36,1.95,.22,2.56,cBlueGlass,sash,litV(k+1,1))

 // 右楼+x南侧长翼外廊（z[-28.6..7.2], 长35.8m, 7均匀开间）与蓝色高窗
 const southBay=35.50/7
 for(let j=0;j<2;j++){
  let yS=4.65+j*fR
  B(14.60,-11.25,yS-.10,1.20,34.70,.26,cRightTrim,cornice)
  B(15.02,-10.79,yS+.16,.20,35.62,1.06,cRail,stone)
  B(15.03,-10.79,yS+1.22,.26,35.66,.12,cRightTrim,cornice)
  B(14.55,-28.50,yS+.16,1.10,.20,1.06,cRail,stone)
 }
 for(let i=1;i<=7;i++)B(14.98,7.08-i*southBay,4.65,.34,.34,8.55,cRail,stone)
 at(15.10,-10.70,H,()=>{
  for(let i=0;i<7;i++){
   let zMid=7.08-(i+.5)*southBay-(i===0?.12:0)
   let u=-10.70-zMid,w1=i===0?3.00:3.40
   // 1层白瓷墙蓝色高窗 + 2/3层退凹外廊蓝色高窗
   B(u,-.04,1.36,w1,.22,2.56,cBlueGlass,sash,litV(i,2))
   B(u,-1.06,5.37,w1,.20,2.86,cBlueGlass,sash,litV(i+2,5))
   B(u,-1.06,9.57,w1,.20,2.86,cBlueGlass,sash,litV(i+4,7))
  }
 })

 // 右楼后伸翼-x北向内院墙（z[-28.6..-7.3], 3开间三层蓝窗）
 at(3.20,-17.95,-H,()=>{
  for(let j=0;j<2;j++)B(0,.08,4.65+j*fR-.10,21.34,.22,.22,cRightTrim,cornice)
  for(let ux of [-3.55,3.55])B(ux,.05,.44,.42,.22,12.76,cRail,stone)
  for(let i=0;i<3;i++){
   let u=-6.95+i*6.95
   for(let j=0;j<3;j++)B(u,.05,.44+j*fR+.88,4.40,.22,2.60,cBlueGlass,sash,litV(i+6,j+3))
  }
 })

 // 右楼-z东端山墙（x[3.2..15.1]）
 at(9.15,-28.60,PI,()=>{
  for(let j=0;j<2;j++)B(0,.08,4.65+j*fR-.10,11.96,.22,.22,cRightTrim,cornice)
  B(0,.05,.44,.46,.22,12.76,cRail,stone)
  for(let s of duo){
   for(let j=0;j<3;j++)B(s*2.85,.05,.44+j*fR+.88,3.20,.22,2.58,cBlueGlass,sash,litV(s>0?8:9,j+2))
  }
  // 东端小次门与简朴雨篷
  B(0,-.04,.10,1.60,.22,2.45,cPorchDark,screenWall)
  B(0,.42,2.68,2.20,.92,.16,cRightTrim,cornice)
 })

 // 4. 老式雨水管（转角与阶梯间夹角）与空调外机（含7-right实拍转角外机）
 pipe(-15.59,7.34,.45,15.42,true)
 pipe(-1.90,6.12,.35,12.82,true)
 pipe(3.10,6.12,.35,13.22,true)
 pipe(15.16,7.14,.45,13.22,true)
 pipe(15.18,-13.20,.45,13.22,false)

 addAc(-15.55,6.25,7.72,-H,true)
 addAc(-12.75,7.42,7.62,0,true)
 addAc(-9.50,7.42,3.96,0,false)
 addAc(-9.80,-7.32,7.65,PI,false)
 addAc(15.10,-5.60,4.95,H,true)
 addAc(15.10,-20.80,9.15,H,true)

 // 贴墙攀援。长枝在墙缝处分叉，保持门边、金属牌面与主要窗洞露出。
 // 材质 38 沿用季节着色，冬天落叶留下细枝。
 function vine(x,z,start,end,w,phase,weight){
  let px=x,py=start,n=ceil((end-start)/1.29)
  for(let j=1;j<=n;j++){
   let q=j*2.557+phase,nx=x+w*(.453*sin(q)+.217*cos(q*.37)),ny=lerp(start,end,j/n)
   let tx=lerp(px,nx,.599)+(j%2?1:-1)*w*(.61+.247*sin(q*3.67))
   let ty=ny-.146+.32*cos(q)
   let size=(.544+.152*sin(q))*weight,branch=weight<.591?0x816751:vineCols[j%4]
   overheadBar(px,z,py,nx,z,ny,.02+.026*weight*(1.2-j/n),branch)
   overheadBar(lerp(px,nx,.398),z,lerp(py,ny,.398),tx,z+.038,ty,.021,branch)
   if(weight>.67||sin(q)<.548){
    if(weight<.67){
     let qx=lerp(tx,nx,.339)
     overheadBar(qx,z+.038,lerp(ty,ny,.338),qx+.191*cos(q),z+.069,ty+.35,.017,0x957454)
     B(qx,z+.037,ty,size*.715,.099,size*.768,0x5a7337,38,2.52+.174*sin(q))
    }
    B(lerp(tx,nx,.272),z+.089,ty-size*.588,size,.217*weight,size*1.163,0x486534,38,2.25+.197*cos(q*3.448))
    if(weight>.67){
     B(nx,z+.057,ny-size*1.348,size*.811,.186,size*1.71,0x364f2b,38,2.37+.28*sin(q))
     B(tx,z+.121,ty-size*.259,size*.551,.194,size*.727,0x678447,38,2.193+.191*sin(q*1.776))
    }
   }
   px=nx;py=ny
  }
 }
 vine(-4.934,7.645,.116,14.531,1.167,.598,1.316)
 vine(-3.750,7.558,.558,13.066,1.237,1.098,1.031)
 vine(-2.552,7.536,.113,14.895,.74,3.771,1.217)
 vine(-1.661,6.246,.16,12.546,.55,1.137,1.293)
 vine(-1.344,6.173,.137,9.921,.449,1.721,1.091)
 vine(.167,6.256,4.395,7.996,1.344,2.914,.971)
 vine(2.648,6.245,4.066,12.719,.663,4.157,.812)
 vine(6.209,7.36,4.439,12.379,1.087,1.983,.513)
 vine(5.496,7.353,7.177,12.959,.923,.681,.496)
 vine(4.819,7.382,4.516,11.824,1.071,.411,.512)
 vine(3.667,7.353,6.854,13.055,.811,1.791,.499)
 // 2019 年夏季游记里，藤叶从洞口左壁连到白墙上沿。冬季只留下裸枝。
 for(let j=0;j<21;j++){
  const u=j%7,y=4.651+1.113*floor(j/7)+.118*sin(j)
  let x=-1.621+u*.737,w=.945+.129*sin(2.48*j),h=1.631+.26*sin(3.477*j)
  B(x,6.287+.017*(j%5),y+(j===5||j===6?.381:0),w,.183,h,0x3d642d,38,2.243+.232*sin(j))
  B(x+.247,6.369+.018*(j%4),y-.187+(j===5||j===6?.361:0),w*.577,.216,h*.543,0x547b3b,38,2.306+.29*cos(2.858*j))
 }
 for(let i=0;i<3;i++)for(let j=0;j<7;j++){
  let x=3.381+j*.634,y=9.312+i*1.058+.42*cos(j*2.693),w=.859+.154*sin(i*1.462+j)
  B(x,7.434+.016*((i+j)%5),y,w,.19,1.323,0x476331,38,2.243+.224*cos(i+j*2.874))
  if(i===0)B(x-.117,7.465,y-.876-.65*sin(j),.464,.174,1.644,0x618243,38,2.227+.208*cos(j))
 }
}

// 天赐庄东区文思楼：六层浅米灰砖教学楼，20 个转角按东区底图缩放
// 北立面(-z)复原实拍局部二层挑空细立柱窗框、方正塔楼透空大圆孔、高挑白色细旗杆与山墙双横线
function wensiHall(){
 const F=3.45,baseY=.30,roofY=baseY+6*F // 主楼6层，屋面21.0m，女儿墙顶21.95m
 const wallCol=0xd6d1c4,brickDeep=0xc5c0b3,plinth=0xa9a59b
 const trim=0xe3dfd4,stripe=0x8d8a82,deckCol=0x8d9294
 const winCol=0x334550,glassCol=0x3a5362,alu=0xc8ccc9,poleCol=0xf4f3ee

 // 地面树障覆盖（仅覆盖主体占地与南北入口门廊台阶，留空道路与北侧庭院通行）
 cover(-12.50,-9.27,25.8,9.4)
 cover(-8.30,-1.88,17.4,6.0)
 cover(-20.05,5.04,11.1,8.4)
 cover(-5.55,7.41,12.0,13.0)
 cover(8.79,-1.05,17.2,8.5)
 cover(21.30,-5.10,8.2,16.6)
 cover(20.45,5.35,8.9,4.7)
 cover(8.80,-6.50,7.6,2.8)
 cover(-5.55,14.70,5.6,1.8)

 // 局部辅助：确定性夜灯系数（无随机）
 function litVal(j,i,s){return .12+((j*5+i*3+s)%7)*.12}

 // 局部辅助：通用六层开窗立面（外侧+z，玻璃内退、砖柱出挑、水平腰线层次分明）
 function winWall(cx,cz,ang,len,bays,opt={}){
  const f0=opt.f0||0,f1=opt.f1||6,segs=opt.segs||1,bandMode=opt.bands||0
  const pad=opt.pad||.45,span=len-pad*2,seed=opt.seed||1
  const y0=baseY+f0*F,hFull=(f1-f0)*F
  at(cx,cz,ang,()=>{
   // 分层窗带（sash=14 自动绘制铝窗棂与夜灯）
   for(let j=f0;j<f1;j++){
    const wy=baseY+j*F+.84
    if(segs===1){
     B(0,.08,wy,span,.14,1.92,winCol,sash,litVal(j,0,seed))
    }else{
     const sw=span/segs-.04
     for(let i=0;i<segs;i++){
      const sx=(i+.5-segs*.5)*(span/segs)
      B(sx,.08,wy,sw,.14,1.92,winCol,sash,litVal(j,i,seed))
     }
    }
   }
   // 竖向砖墙窗间柱（突出窗面形成真实阴影凹槽）
   const nPiers=bays+1
   for(let k=0;k<nPiers;k++){
    const px=(k/bays-.5)*span
    const pw=(k===0||k===bays)?.42:.50
    B(px,.15,y0,pw,.28,hFull,wallCol,stone)
   }
   // 水平层间线脚（cornice=6）
   if(bandMode===1){
    for(let j=f0+1;j<f1;j++)B(0,.17,baseY+j*F-.10,len-.06,.32,.20,trim,cornice)
   }else if(bandMode===2){
    B(0,.17,baseY+3*F-.10,len-.06,.32,.22,trim,cornice)
    B(0,.17,roofY-.20,len-.06,.32,.22,trim,cornice)
   }
   // 山墙或高侧双横线（位于六层窗顶与女儿墙之间，突出窗柱避免穿插）
   if(opt.doubleTop){
    B(0,.18,roofY-.48,len+.08,.34,.22,stripe,stone)
    B(0,.18,roofY+.18,len+.08,.34,.22,stripe,stone)
   }
  })
 }

 // 局部辅助：空调室外机竖列（少量实景细节，紧贴窗台下方居中挂装）
 function acStack(cx,cz,ang,lx,fStart,count){
  at(cx,cz,ang,()=>{
   for(let i=0;i<count;i++)B(lx,.42,baseY+(fStart+i)*F+.08,1.06,.52,.72,0xf0ece0,condenser)
  })
 }

 // 1. 按平面拆分台基与六层主体（总包络 x[-25.5,25.3], z[-14.3,13.84]）
 const wings=[
  [-12.51,-9.265,25.58,9.07], // A 西北主翼
  [-2.91,-14.05,6.38,.50],    // A_proj 西北翼东端两跨微凸
  [-8.31,-1.88,17.18,5.70],   // B1 西中连接核
  [-20.05,5.035,10.90,8.13],  // B2 西南翼
  [-12.975,3.20,3.25,4.46],   // B3 西南凹口连桥
  [-5.535,7.405,11.63,12.87], // C 南中主突出翼
  [8.79,-1.05,17.02,8.30],    // D 东中内退长条（围合北入口前院）
  [21.30,-5.10,8.00,16.40],   // E1 东北翼
  [20.45,5.35,8.70,4.50]      // E2 东南翼外扩段
 ]
 for(const [x,z,w,d] of wings)B(x,z,0,w,d,baseY,plinth,stone)

 // 六层主体墙体：西北翼西端(x:-25.30..-18.90)在二三层真实内退1.20m形成挑空框景
 B(-9.31,-9.265,baseY,19.18,9.07,roofY-baseY,wallCol,stone)   // A_east
 B(-2.91,-14.05,baseY,6.38,.50,roofY-baseY,wallCol,stone)     // A_proj
 B(-22.10,-9.265,baseY,6.40,9.07,F,wallCol,stone)             // A_west 一层
 B(-22.10,-8.665,baseY+F,6.40,7.87,2*F,brickDeep,stone)       // A_west 二三层内退背体
 B(-22.10,-9.265,baseY+3*F,6.40,9.07,3*F,wallCol,stone)       // A_west 四至六层
 B(-8.31,-1.88,baseY,17.18,5.70,roofY-baseY,wallCol,stone)    // B1
 B(-20.05,5.035,baseY,10.90,8.13,roofY-baseY,wallCol,stone)   // B2
 B(-12.975,3.20,baseY,3.25,4.46,roofY-baseY,wallCol,stone)    // B3
 B(-5.535,7.405,baseY,11.63,12.87,roofY-baseY,wallCol,stone)  // C
 B(8.79,-1.05,baseY,17.02,8.30,roofY-baseY,wallCol,stone)     // D
 B(21.30,-5.10,baseY,8.00,16.40,roofY-baseY,wallCol,stone)    // E1
 B(20.45,5.35,baseY,8.70,4.50,roofY-baseY,wallCol,stone)      // E2

 // 2. 平屋面(roof=5 可积雪)、四周女儿墙压顶(cornice=6 可积雪)与两处低矮屋顶机房
 const decks=[
  [-9.31,-9.265,18.70,8.55],
  [-22.10,-8.665,5.90,7.50], // 西北塔楼后方屋面，避让塔墙无穿插
  [-8.31,-1.88,16.70,5.30],
  [-20.05,5.035,10.40,7.60],
  [-5.535,7.405,11.10,12.35],
  [8.79,-1.05,16.50,7.80],
  [21.30,-5.10,7.50,15.90],
  [20.45,5.35,8.20,4.05]
 ]
 for(const [x,z,w,d] of decks)B(x,z,roofY,w,d,.22,deckCol,roof)

 // 外围女儿墙（沿实际折线外缘布设，西北塔楼处让空）
 const parapets=[
  [-12.405,-13.61,12.99,.38], // NW北中
  [-2.91,-14.11,6.38,.38],    // NW北东凸段
  [.09,-9.56,.38,8.72],       // NW东临北前院
  [8.79,-5.01,17.02,.38],     // D北前院正墙
  [17.49,-9.06,.38,7.72],     // E1西临北前院
  [21.30,-13.11,8.00,.38],    // E1北山墙顶
  [25.11,-4.91,.38,16.02],    // E1东
  [24.61,5.16,.38,4.12],      // E2东
  [20.45,7.41,8.70,.38],      // E2南
  [16.29,5.16,.38,4.12],      // E2西
  [8.19,2.91,15.82,.38],      // D南
  [.09,8.28,.38,10.36],       // C东
  [-5.535,13.65,11.63,.38],   // C南
  [-11.16,9.445,.38,8.03],    // C西
  [-12.975,5.24,3.25,.38],    // B3南凹口
  [-14.79,7.075,.38,3.29],    // B2东小折
  [-20.05,8.91,10.90,.38],    // B2南
  [-25.31,5.035,.38,7.37],    // B2西
  [-21.20,1.16,8.60,.38],     // B2北临西凹院
  [-16.71,-1.88,.38,5.70],    // B1西凹院背墙
  [-21.10,-4.92,8.40,.38],    // A南临西凹院
  [-25.11,-7.855,.38,5.49]    // A西（止于塔楼南侧返回墙z=-10.60）
 ]
 for(const [x,z,w,d] of parapets)B(x,z,roofY,w,d,.95,trim,cornice)

 // 屋顶楼梯/机电小间（避开圆孔背后视线，保持圆孔透空）
 for(const [mx,mz,mw,md] of [[-5.6,5.4,5.2,4.0],[21.2,-1.6,4.2,4.8]]){
  B(mx,mz,roofY+.22,mw,md,2.05,wallCol,stone)
  B(mx,mz+md*.5+.02,roofY+.68,mw*.62,.10,1.15,0x49535b,screenWall)
  B(mx,mz,roofY+2.27,mw+.26,md+.26,.22,trim,roof)
 }

 // 3. 北立面局部二三层挑空窗边框与细立柱（x:-25.30..-18.90, y:3.75..10.65, 深1.20m真实凹腔）
 const logY0=baseY+F,logY1=baseY+3*F,logH=2*F
 B(-25.02,-13.20,logY0,.56,1.20,logH,wallCol,stone)       // 挑空西外框柱
 B(-19.18,-13.20,logY0,.56,1.20,logH,wallCol,stone)       // 挑空东外框柱
 B(-22.10,-13.22,logY0,5.28,1.24,.36,trim,cornice)      // 挑空底沿台板
 B(-22.10,-13.22,logY1-.34,5.28,1.24,.34,trim,cornice)  // 挑空顶额过梁
 B(-22.10,-13.18,baseY+2*F-.14,5.28,1.16,.28,trim,cornice) // 二三层中间楼板
 for(const cx of [-23.42,-22.10,-20.78]){
  B(cx,-13.62,logY0+.36,.22,.26,logH-.70,trim,stone)    // 三根白色浅米灰细立柱
 }
 // 挑空内侧低栏板与退凹玻璃背墙
 B(-22.10,-13.48,logY0+.36,5.24,.10,.82,alu,cornice)
 B(-22.10,-13.48,baseY+2*F+.14,5.24,.10,.82,alu,cornice)
 B(-22.10,-12.66,logY0+.42,5.16,.14,2.80,glassCol,curtain,.48)
 B(-22.10,-12.66,baseY+2*F+.22,5.16,.14,2.80,glassCol,curtain,.32)

 // 4. 西北角方正塔楼 + 阶梯围合真实透空大圆孔 + 高挑白色细旗杆（y:21.00..24.48, 旗杆至29.20m）
 const tY0=roofY,tY1=roofY+3.30,tZ=-13.25,tD=1.10
 const cX=-21.25,cY=roofY+1.65,cR=1.05 // 大圆孔直径2.10m，按实拍微偏东侧、居于塔身上部
 // 塔楼前墙实体四边围框（围绕圆孔正方形空洞 x:-22.30..-20.20, y:21.60..23.70）
 B(-22.10,tZ,tY0,6.40,tD,cY-cR-tY0,wallCol,stone)                 // 圆孔下方整条墙
 B(-22.10,tZ,cY+cR,6.40,tD,tY1-(cY+cR),wallCol,stone)             // 圆孔上方整条墙
 B(-23.80,tZ,cY-cR,3.00,tD,2*cR,wallCol,stone)                    // 圆孔西侧宽砖墙
 B(-19.55,tZ,cY-cR,1.30,tD,2*cR,wallCol,stone)                    // 圆孔东侧砖墙
 // 10层像素小阶梯精确围出透空圆形孔洞（圆内完全留空通透见天）
 const slices=10,dy=(2*cR)/slices
 for(let i=0;i<slices;i++){
  const sy=cY-cR+i*dy,ym=sy+dy*.5,u=(ym-cY)/cR
  const hx=cR*sqrt(max(0,1-u*u)),sw=cR-hx
  if(sw>.015){
   B(cX-cR+sw*.5,tZ,sy,sw,tD,dy,wallCol,stone)
   B(cX+cR-sw*.5,tZ,sy,sw,tD,dy,wallCol,stone)
  }
 }
 // 塔身正面浅砖横线点缀（避开圆孔）
 B(-23.85,-13.84,roofY+.42,2.85,.08,.16,stripe,stone)
 B(-23.85,-13.84,tY1-.42,2.85,.08,.16,stripe,stone)
 // 塔楼三维立体进深返回墙（后背下方完全敞开，保证南北双向透过圆孔均见天光）
 B(-24.97,-11.65,tY0,.66,2.10,3.30,wallCol,stone)        // 塔西侧回墙
 B(-19.23,-11.65,tY0,.66,2.10,3.30,wallCol,stone)        // 塔东侧回墙
 B(-22.10,-10.90,tY1-.68,5.08,.60,.68,wallCol,stone)     // 塔后顶横梁
 // 塔顶四边积雪压顶檐口
 B(-22.10,-13.25,tY1,6.52,1.22,.18,trim,roof)
 B(-22.10,-10.90,tY1,6.52,.72,.18,trim,roof)
 B(-24.97,-11.95,tY1,.76,1.38,.18,trim,roof)
 B(-19.23,-11.95,tY1,.76,1.38,.18,trim,roof)
 // 白色细旗杆高高突出塔顶（约4.7m，对应实拍标志性轮廓）
 B(cX,tZ,tY1+.18,.48,.48,.30,trim,cornice)
 B(cX,tZ,tY1+.48,.19,.19,2.30,poleCol,cornice)
 B(cX,tZ,tY1+2.78,.12,.12,2.10,poleCol,cornice)
 B(cX,tZ,tY1+4.88,.22,.22,.20,gold,cornice)

 // 5. 主北立面(-z)及北入口前院两侧立面复原
 // 西北翼东端两跨微凸体（对应ef05左侧前出两跨）
 winWall(-2.91,-14.30,PI,6.38,2,{bands:1,seed:2})
 // 西北翼中段四跨（对应ef05中段四列深色方窗）
 winWall(-12.50,-13.80,PI,12.80,4,{segs:2,bands:1,seed:5})
 // 5c. 西北翼西端两跨（一楼与四至六楼开窗，二三楼为上述挑空细立柱框）
 winWall(-22.10,-13.80,PI,6.40,2,{f0:0,f1:1,bands:0,seed:1})
 winWall(-22.10,-13.80,PI,6.40,2,{f0:3,f1:6,bands:1,seed:7})
 // 5d. 东中内退正北立面（面向北入口前院，一层居中设主门廊）
 winWall(8.79,-5.20,PI,17.02,5,{f0:1,f1:6,segs:2,bands:1,seed:3})
 at(8.79,-5.20,PI,()=>{
  // 一层门廊两侧翼窗与竖向门廊侧柱
  B(-5.70,.08,baseY+.84,4.20,.14,1.92,winCol,sash,.46)
  B(5.70,.08,baseY+.84,4.20,.14,1.92,winCol,sash,.34)
  for(const px of [-8.06,-3.40,3.40,8.06])B(px,.15,baseY,.46,.28,F,wallCol,stone)
 })
 // 5e. 东北翼北端山墙（显眼双横线，对应ref-21-left-1左侧山墙特征）
 at(21.30,-13.30,PI,()=>{
  B(0,.18,roofY-.52,8.12,.34,.28,stripe,stone)       // 山墙上双横线（下条）
  B(0,.18,roofY+.18,8.12,.34,.28,stripe,stone)       // 山墙上双横线（上条）
  B(0,.10,baseY+3.20,1.65,.14,14.80,glassCol,curtain,.42) // 中央细长楼梯竖窗
  for(const s of duo)B(s*3.65,.14,baseY,.62,.26,roofY-baseY,wallCol,stone)
  B(0,.16,baseY+F-.10,8.08,.30,.20,trim,cornice)
 })
 // 5f. 北入口前院东西内侧夹墙
 winWall(.28,-9.75,H,9.10,3,{bands:2,seed:4})
 winWall(17.30,-9.25,-H,8.10,3,{bands:2,seed:6})

 // 6. 北向主入口门廊台阶 & 南向次入口门廊台阶
 // 6a. 北主入口（朝北 -z，正对北侧校道入口）
 at(8.79,-5.20,PI,()=>{
  // 三级花岗岩宽台阶与入口平台
  B(0,.90,0,7.20,1.80,.36,0xcbc6bc,stone)
  B(0,2.05,0,7.50,.52,.24,0xc2bdb3,stone)
  B(0,2.55,0,7.80,.52,.12,0xb9b4aa,stone)
  // 入口退凹玻璃大门与银铝门框
  B(0,.12,.36,5.80,.20,3.30,glassCol,curtain,.82)
  B(0,.26,2.82,5.86,.14,.16,alu)
  for(const dx of [-2.88,-.96,.96,2.88])B(dx,.26,.36,.14,.16,3.30,alu)
  // 出挑门廊雨棚（带积雪顶盖）、两根门廊方柱与檐底筒灯
  B(0,1.32,3.66,7.40,2.64,.42,trim,cornice)
  B(0,1.32,4.08,7.52,2.74,.12,0xe8e4da,roof)
  for(const s of duo){
   B(s*3.15,2.28,.36,.44,.44,3.30,trim,stone)
   B(s*1.55,1.50,3.60,.52,.36,.06,0xfff2cf,bulb,.88)
  }
 })
 // 6b. 南中翼次入口（朝南 +z）
 at(-5.535,13.84,0,()=>{
  B(0,.65,0,5.20,1.30,.30,0xcbc6bc,stone)
  B(0,1.52,0,5.50,.48,.15,0xc0bbb1,stone)
  B(0,.12,.30,4.20,.20,3.15,glassCol,curtain,.68)
  B(0,1.02,3.45,5.40,2.04,.34,trim,cornice)
  B(0,1.02,3.79,5.50,2.12,.10,0xe8e4da,roof)
  for(const s of duo)B(s*2.25,1.76,.30,.34,.34,3.15,trim,stone)
 })

 // 7. 东、西、南各侧面立面（保证四面围合完整、山墙双横线呼应、无死板白墙）
 // 东立面 (+x)
 winWall(25.30,-5.10,H,16.40,5,{bands:2,doubleTop:true,seed:1})
 winWall(24.80,5.35,H,4.50,1,{bands:0,seed:5})
 // 西立面 (-x) 与西凹院三面
 winWall(-25.30,-9.265,-H,9.07,2,{f0:1,f1:6,pad:1.65,doubleTop:true,seed:2})
 winWall(-16.90,-1.88,-H,5.70,2,{bands:0,seed:3})
 winWall(-21.10,-4.73,0,8.40,2,{bands:0,seed:4})
 winWall(-21.20,.97,PI,8.60,2,{bands:0,seed:6})
 winWall(-25.50,5.035,-H,8.13,2,{f0:1,f1:6,pad:1.30,doubleTop:true,seed:7})
 winWall(-11.35,9.635,-H,8.41,3,{bands:0,seed:2})
 winWall(.28,8.47,H,10.74,3,{bands:0,seed:5})
 // 南立面 (+z)
 winWall(-20.05,9.10,0,10.90,3,{bands:2,seed:3})
 winWall(-5.535,13.84,0,11.63,4,{f0:1,f1:6,bands:2,seed:4})
 winWall(8.19,3.10,0,15.82,5,{bands:2,seed:1})
 winWall(20.45,7.60,0,8.70,3,{doubleTop:true,seed:6})
 // 两处短折角小侧面补充细长采光竖窗
 B(16.03,5.35,baseY+F,.14,1.90,15.20,glassCol,curtain,.36)
 B(-14.53,7.26,baseY+F,.14,1.60,15.20,glassCol,curtain,.44)

 // 8. 少量空调室外机实景细节（分布于东西南与内院侧墙，居中位于窗下）
 acStack(17.30,-9.25,-H,2.40,1,3)
 acStack(25.30,-5.10,H,-3.10,1,4)
 acStack(8.19,3.10,0,2.98,1,4)
 acStack(-16.90,-1.88,-H,1.20,1,3)
}

// 苏州大学蕴秀楼：五层冷灰老青砖U形宿办楼、两翼出挑淡豆绿坡顶、红砖浅拱窗楣、底层拱窗与绿色门头、白色落水管
function yunXiuResidence(){
 const F=3.26,eaveC=16.20,eaveW=16.48
 // 冷灰青砖、红砖浅拱、淡豆绿坡屋面与底层绿门头配色
 const colBrick=0x7b8185,colBrickWing=0x767c81,colBrickBay=0x747a7f
 const colPlinth=0x595f64,colTrim=0xc4c8c5,colEave=0xd1d6d3,colSill=0xc9cdc9
 const colRed=0xa4503c,colRedCap=0xb15b45,colGlass=0x465e6b,colGlassDeep=0x39505d
 const colRoof=0x82a992,colRidge=0x98baa6
 const colShopGreen=0x184b39,colShopPier=0xeae6dc
 const colPipe=0xf2f3ee,colClamp=0x878d91,colAcDark=0x3d444b,colAcLight=0xe3dfd2

 // 确定性夜窗亮灯参数，禁止随机
 const lit=(i,j,k=0)=>((i*7+j*13+k*5+3)%11)/11

 // 地面树障覆盖：严格贴合U形轮廓与底层浅挑段，楼前不加树与广场
 cover(0,-1.65,20.4,12.5)
 cover(-8.05,6.25,4.3,3.3)
 cover(8.10,6.25,4.2,3.3)
 cover(0.05,5.40,11.9,1.6)

 // 正面带两级红砖浅拱窗楣与白格细窗的标准窗
 function frontWin(x,y,w,h,v){
  B(x,.06,y,w,.14,h,tint(colGlass,1.07+v*.12),sash,v)
  B(x,.151,y,.076,.082,h,colSill,cornice)
  for(const side of duo)B(x+side*w*.491,.137,y,.058,.083,h,colTrim,cornice)
  B(x,.11,y-.13,w+.22,.24,.13,colSill,cornice)
  B(x,.09,y+h,w+.24,.20,.18,colRed,fired)
  B(x,.10,y+h+.18,w*.72,.22,.12,colRedCap,fired)
 }
 // 侧墙与内折面标准窗
 function sideWin(x,y,w,h,v){
  B(x,.06,y,w,.14,h,tint(colGlass,1.07+v*.12),sash,v)
  B(x,.151,y,.076,.082,h,colSill,cornice)
  for(const side of duo)B(x+side*w*.491,.137,y,.058,.083,h,colTrim,cornice)
  B(x,.11,y-.13,w+.20,.22,.13,colSill,cornice)
  B(x,.09,y+h,w+.22,.20,.20,colRed,fired)
 }
 // 白色落水管（竖管+檐下鹅颈弯头+管卡+底部排水弯）
 function downspout(x,z,y0,y1,dxEave,dzEave,clamps,shoe=true){
  B(x,z,y0,.13,.13,y1-y0,colPipe,cornice)
  B(x+dxEave*.45,z+dzEave*.45,y1-.04,.13+abs(dxEave)*.55,.13+abs(dzEave)*.55,.24,colPipe,cornice)
  B(x+dxEave*.85,z+dzEave*.85,y1+.18,.14,.14,.48,colPipe,cornice)
  for(let k=1;k<=clamps;k++){
   let yc=y0+(y1-y0)*(k/(clamps+1))
   B(x,z,yc,.19,.19,.08,colClamp)
  }
  if(shoe)B(x+Math.sign(dxEave)*.05,z+Math.sign(dzEave)*.05,y0-.14,.16,.18,.18,colPipe,cornice)
 }

 // 1. U形五层老青砖主体（精准按给定平面多边形分段无穿插拼合）
 // 主条体 x:-10.2..+10.2, z:-7.9..+4.6
 B(0,-1.65,0,20.52,12.62,.62,colPlinth,stone)
 B(0,-1.65,.62,20.58,12.68,.10,colTrim,cornice)
 B(0,-1.65,.62,20.40,12.50,eaveC-.62,colBrick,fired)

 // 左翼（东侧 -x）前伸段 x:-10.2..-5.9, z:+4.6..+7.9，翼顶略高于中段
 B(-8.05,6.31,0,4.42,3.30,.62,colPlinth,stone)
 B(-8.05,6.34,.62,4.48,3.30,.10,colTrim,cornice)
 B(-8.05,6.25,.62,4.30,3.30,eaveC-.62,colBrickWing,fired)
 B(-8.05,0,eaveC,4.30,15.80,eaveW-eaveC,colBrickWing,fired)

 // 右翼（西侧 +x）前伸段 x:+6.0..+10.2, z:+4.6..+7.9（一层退凹留出门头玻璃深度）
 B(8.10,6.025,0,4.20,2.85,3.58,colBrickWing,fired)
 B(10.23,6.07,0,.06,2.80,.62,colPlinth,stone)
 B(10.245,6.09,.62,.09,2.76,.10,colTrim,cornice)
 B(8.10,6.25,3.58,4.20,3.30,eaveC-3.58,colBrickWing,fired)
 B(8.10,0,eaveC,4.20,15.80,eaveW-eaveC,colBrickWing,fired)

 // 中段底层一层青砖浅挑体 x:-5.9..+6.0, z:+4.6..+6.2（上设外机平台，保留院子+z开口）
 B(.05,5.46,0,11.78,1.60,.62,colPlinth,stone)
 B(.05,5.40,.62,11.90,1.60,2.84,colBrickBay,fired)
 B(.05,5.42,3.46,11.88,1.64,.12,0x868c90,roof)
 B(.05,6.26,3.40,11.92,.22,.24,colTrim,cornice)

 // 2. 挑檐底板与清淡豆绿坡屋面（总宽|x|<=11.05, |z|<=8.82, 顶高19.56）
 // 两翼南北向四坡屋面
 B(-8.10,0,eaveW,5.70,17.30,.18,colEave,cornice)
 B(8.15,0,eaveW,5.60,17.30,.18,colEave,cornice)
 for(let i=0;i<5;i++){
  let y=eaveW+.18+i*.54,c=tint(colRoof,.94+i*.035)
  B(-8.10,0,y,5.90-i*1.04,17.64-i*1.40,.56,c,pantile,1)
  B(8.15,0,y,5.80-i*1.02,17.64-i*1.40,.56,c,pantile,1)
 }
 B(-8.10,0,19.36,.92,11.10,.20,colRidge,roof)
 B(8.15,0,19.36,.90,11.10,.20,colRidge,roof)

 // 中段东西向坡屋面（檐口略低，上层平滑咬合进两翼坡面无穿插）
 B(.05,4.96,16.04,11.90,.72,.18,colEave,cornice)
 B(.05,-8.26,16.04,11.90,.72,.18,colEave,cornice)
 const midRoof=[
  [11.90,14.10],[15.60,11.50],[16.00,8.90],[16.20,6.30],[16.25,3.70]
 ]
 for(let i=0;i<5;i++){
  let [rw,rd]=midRoof[i]
  B(.05,-1.65,16.22+i*.56,rw,rd,.58,tint(colRoof,.93+i*.035),pantile,0)
 }
 B(.05,-1.65,19.02,16.25,1.04,.22,colRidge,roof)
 // 后坡老青砖小烟囱/通风帽
 B(-2.80,-3.90,17.60,.95,.95,1.72,colBrick,fired)
 B(-2.80,-3.90,19.32,1.12,1.12,.14,colTrim,roof)

 // 3. 北立面（+z 主立面，参照实拍）
 // 左翼正面（5层竖排大窗）
 at(-8.05,7.90,0,()=>{
  for(let j=0;j<5;j++)frontWin(0,j*F+(j===0?.84:.92),1.56,j===0?1.94:1.82,lit(0,j,1))
 })
 // 右翼正面（2~5层竖排大窗）
 at(8.10,7.90,0,()=>{
  for(let j=1;j<5;j++)frontWin(0,j*F+.92,1.56,1.82,lit(4,j,1))
 })
 // 中段内凹立面（z=+4.6，2~5层三列窗+中列微错层与浅灰牌位块）
 at(0,4.60,0,()=>{
  const cols=[-3.65,.05,3.75]
  for(let ci=0;ci<3;ci++){
   for(let j=1;j<5;j++){
    let stag=(ci===1&&(j===2||j===3))?-.32:0
    let w=ci===1?1.36:1.48,h=ci===1?1.56:1.76
    frontWin(cols[ci],j*F+.88+stag,w,h,lit(ci+1,j,2))
   }
  }
  B(.05,.05,12.18,1.56,.08,.76,0xc5c9c4,stone)
 })
 // 两翼内折院墙（2~5层窄窗）
 at(-5.90,6.35,H,()=>{
  for(let j=1;j<5;j++)sideWin(0,j*F+.90,.92,1.72,lit(5,j,3))
 })
 at(6.00,6.35,-H,()=>{
  for(let j=1;j<5;j++)sideWin(0,j*F+.90,.92,1.72,lit(6,j,3))
 })

 // 4. 北面底层：中段红砖半圆拱窗+平窗、五台深色外机与右翼绿色条带门头（无字）
 at(0,6.20,0,()=>{
  // 两端红砖半圆拱窗
  for(let [idx,ax] of [-4.20,4.30].entries()){
   let v=lit(idx,0,4)
   B(ax,.06,.88,1.24,.14,1.80,tint(colGlass,.92+v*.16),sash,v)
   B(ax,.157,.884,.078,.084,1.805,colSill,cornice)
   B(ax,.11,.74,1.46,.24,.14,colSill,cornice)
   for(let s of duo)B(ax+s*.66,.09,2.46,.16,.20,.24,colRed,fired)
   B(ax,.09,2.68,1.46,.20,.16,colRed,fired)
   B(ax,.10,2.84,1.14,.22,.14,colRedCap,fired)
   B(ax,.10,2.98,.72,.22,.12,colRedCap,fired)
  }
  // 中间三扇窄长方窗
  for(let [idx,mx] of [-1.95,.05,2.05].entries()){
   let v=lit(idx+2,0,4)
   B(mx,.06,.88,1.08,.14,1.74,tint(colGlass,.92+v*.16),sash,v)
   B(mx,.149,.883,.074,.084,1.737,colTrim,cornice)
   B(mx,.11,.74,1.26,.22,.14,colSill,cornice)
   B(mx,.09,2.62,1.28,.20,.20,colRed,fired)
  }
 })
 // 一层挑台顶部五台深色空调外机与一台浅色挂机
 B(3.22,5.38,3.58,5.15,.54,.08,0x495057)
 for(let i=0;i<5;i++){
  let ux=1.05+i*1.08
  B(ux,5.38,3.66,.86,.52,.78,colAcDark,condenser)
  B(ux,5.38,4.44,.90,.56,.06,0x2f353b,roof)
 }
 B(-2.02,4.96,4.28,.96,.50,.68,colAcLight,condenser)
 B(-2.02,4.92,4.20,1.04,.58,.08,0x7e8388)

 // 邮政所的门框连接两段建筑，招牌与邮筒各自归在邮局地标下。
 B(5.96,7.035,2.68,.24,1.67,.90,colShopGreen,cornice)
 for(let px of [6.22,9.98])B(px,7.67,0,.46,.46,2.50,colShopPier,stone)
 B(8.10,7.70,2.50,4.22,.44,.12,colShopPier,stone)
 B(8.10,8.04,0,4.24,.42,.12,0xc4c1b9,stone)
 // 门头内折侧窗
 B(5.98,6.85,.45,.16,1.04,2.08,colGlassDeep,curtain,.68)
 B(5.96,6.85,.10,.20,1.22,.36,colShopPier,stone)

 // 5. 白色落水管（认真处理前后檐下弯头与一层挑台转折）
 downspout(-5.82,7.96,.24,15.86,.42,.56,3,true)
 downspout(-10.26,7.86,.24,15.86,-.52,.58,2,true)
 downspout(10.26,7.35,.24,15.86,.52,.50,2,true)
 downspout(5.88,4.72,3.58,15.46,.0,.48,2,false)
 // 中段内墙落水管经一层挑台挑檐转折落至地面（避开底层窗洞）
 downspout(-1.02,4.68,3.64,15.46,.0,.48,2,false)
 B(-1.02,5.50,3.64,.13,1.76,.12,colPipe,cornice)
 B(-1.02,6.40,.24,.13,.13,3.50,colPipe,cornice)
 B(-1.02,6.45,.10,.16,.18,.18,colPipe,cornice)
 // 南立面两角白色落水管
 downspout(-10.12,-7.96,.24,15.86,-.48,-.56,1,true)
 downspout(10.12,-7.96,.24,15.86,.48,-.56,1,true)

 // 6. 东西两侧山墙（-x 东墙、+x 西墙）
 // 东墙（-x，匹配照片前角大窗与一层侧门）
 at(-10.20,0,-H,()=>{
  for(let [ci,lz] of [-4.60,5.50].entries()){
   for(let j=0;j<5;j++)sideWin(lz,j*F+(j===0?.84:.90),1.42,j===0?1.90:1.80,lit(ci,j,5))
  }
  for(let j=1;j<5;j++){
   let v=lit(2,j,5)
   B(0,.06,j*F+.94,.88,.14,1.66,tint(colGlass,.92+v*.16),sash,v)
   B(0,.09,j*F+2.60,1.08,.20,.18,colRed,fired)
  }
  // 东侧一层偏门与踏步（前出勒脚线避免穿插）
  B(0,.12,.14,1.26,.12,2.44,0x363a3e,curtain,.22)
  B(0,.11,2.58,1.52,.22,.22,colRed,fired)
  B(0,.32,0,1.66,.46,.14,0x9fa3a6,stone)
 })
 // 西墙（+x，前角一层接商店侧窗）
 at(10.20,0,H,()=>{
  for(let j=0;j<5;j++)sideWin(4.60,j*F+(j===0?.84:.90),1.42,j===0?1.90:1.80,lit(3,j,6))
  for(let j=1;j<5;j++)sideWin(-5.50,j*F+.90,1.42,1.80,lit(4,j,6))
  for(let j=1;j<5;j++){
   let v=lit(5,j,6)
   B(0,.06,j*F+.94,.88,.14,1.66,tint(colGlass,.92+v*.16),sash,v)
   B(0,.09,j*F+2.60,1.08,.20,.18,colRed,fired)
  }
  // 西侧前角底层商铺侧窗与两台外机
  B(-5.50,.06,.78,1.46,.16,1.86,colGlassDeep,curtain,.62)
  B(-5.50,.10,.64,1.64,.22,.14,colShopPier,cornice)
  B(-5.50,.10,2.68,1.82,.24,.88,colShopGreen,cornice)
  B(2.20,.30,4.26,.94,.48,.66,colAcLight,condenser)
  B(2.20,.30,7.52,.94,.48,.66,colAcLight,condenser)
 })

 // 7. 南立面（-z 背面，老式宿舍规整排窗、连续窗台线与后门）
 at(0,-7.90,PI,()=>{
  const rearX=[-8.10,-4.05,0,4.05,8.10]
  for(let j=0;j<5;j++){
   let y=j*F+(j===0?.86:.90),h=j===0?1.86:1.78
   if(j===0){
    B(-5.55,.10,y-.13,8.30,.20,.13,colSill,cornice)
    B(5.55,.10,y-.13,8.30,.20,.13,colSill,cornice)
   }else B(0,.10,y-.13,19.40,.20,.13,colSill,cornice)
   for(let ci=0;ci<5;ci++){
    if(j===0&&ci===2)continue
    let v=lit(ci,j,7)
    B(rearX[ci],.06,y,1.44,.14,h,tint(colGlass,.92+v*.16),sash,v)
    B(rearX[ci],.09,y+h,1.66,.20,.20,colRed,fired)
   }
  }
  // 背面居中后门、小雨棚与踏步
  B(0,.12,.16,1.68,.12,2.50,colGlassDeep,curtain,.35)
  B(0,.52,2.68,2.40,1.04,.20,colTrim,cornice)
  B(0,.44,0,2.10,.78,.16,0xa5a9ac,stone)
  // 背面两台空调外机
  B(-6.10,.30,4.28,.94,.48,.66,colAcLight,condenser)
  B(6.10,.30,7.54,.94,.48,.66,colAcLight,condenser)
 })
}

// 苏州大学天赐庄养正楼（苏州大学出版社）：L形四层灰棕平顶楼、南面11列竖肋窗与灰红窗下墙、东顶独立红字镂空牌架
function yangZhengPress(){
 const wallMain=0x786d63,wallDark=0x665c53,plinthCol=0x574f48
 const ribCol=0x9a9085,ribHi=0xa59c91,sillCol=0xa8a095
 const spandrelA=0x764f47,spandrelB=0x6f4841
 const glassWin=0x354650,glassDeep=0x2c3d47,doorDark=0x26353e
 const roofTar=0x56514c,parapetWall=0x71685f,copingCol=0x9c958b
 const slabA=0x9f998f,slabB=0x8d877e,slabC=0xb0aa9f,slabD=0x7f7970
 const rustA=0x785243,rustB=0x69483b,rustC=0x875f4d
 const acCol=0xe5e0d5,acShade=0xd6d1c6,steelCol=0x4f545a
 const signRed=0xb83832,frameRed=0x64504b,braceRed=0x564746

 // 地面L形树障覆盖，保留西北内凹庭院及东/南通行道路
 cover(-0.02,6.38,21.38,12.12)
 cover(5.50,-6.09,10.30,12.90)

 // 局部辅助：绘制单段水平窗带及灰红窗下墙、混凝土窗台与楼层梁
 function bayStrip(x,z,w,d,yTop,axisX,signDir,winSegs,vSeed,topTrim=true){
  const isZ=axisX
  const floors=4,fh=3.20
  for(let j=0;j<floors;j++){
   let fy=0.50+j*fh
   // 灰红色窗下墙与浅灰窗台线
   if(isZ){
    B(x,z+signDir*0.05,fy+0.04,w,0.08,0.94,j%2?spandrelB:spandrelA,fired)
    B(x,z+signDir*0.08,fy+0.98,w+0.04,0.14,0.12,sillCol,cornice)
    if(j<3)B(x,z+signDir*0.06,fy+3.02,w+0.02,0.10,0.22,wallDark,stone)
   }else{
    B(x+signDir*0.05,z,fy+0.04,0.08,d,0.94,j%2?spandrelB:spandrelA,fired)
    B(x+signDir*0.08,z,fy+0.98,0.14,d+0.04,0.12,sillCol,cornice)
    if(j<3)B(x+signDir*0.06,z,fy+3.02,0.10,d+0.02,0.22,wallDark,stone)
   }
   // 分段铝窗棂，赋予确定性的夜间亮窗变化
   for(let k=0;k<winSegs;k++){
    let u=(k+0.5-winSegs*0.5)*(isZ?w:d)/winSegs
    let sw=(isZ?w:d)/winSegs-(isZ?.521:.054)
    if(isZ&&z>12.3)for(const side of duo)B(x+u+side*(sw*.5+.061),z+.167,fy-.024,.098,.212,3.216,0xc4bcbc,stone)
    let nVal=((vSeed+k*7+j*11)%13)/13
    let vLit=nVal>0.46?0.22+nVal*0.62:0.06
    let gCol=(k+j)%3===0?glassDeep:glassWin
    if(isZ)B(x+u,z+signDir*0.02,fy+1.10,sw,0.06,1.92,gCol,sash,vLit)
    else B(x+signDir*0.02,z+u,fy+1.10,0.06,sw,1.92,gCol,sash,vLit)
   }
  }
  // 顶层挑檐线
  if(topTrim){
   if(isZ)B(x,z+signDir*0.11,yTop-0.18,w+0.12,0.22,0.20,ribHi,cornice)
   else B(x+signDir*0.11,z,yTop-0.18,0.22,d+0.12,0.20,ribHi,cornice)
  }
 }

 // 1. 底座勒脚、四层L形主体与屋面沥青基层（无重叠分块）
 B(-3.27,6.39,0,14.88,12.22,0.50,plinthCol,stone)
 B(7.39,8.27,0,6.60,8.46,0.50,plinthCol,stone)
 B(5.50,-6.10,0,10.38,12.96,0.50,plinthCol,stone)
 B(7.39,2.22,0,6.60,3.76,0.50,plinthCol,stone)

 // 主体四层外墙：西南翼(-10.66..4.12)、东北翼(0.37..10.62)高13.30；东南3跨加高至14.35
 B(-3.27,6.38,0.50,14.78,12.08,12.80,wallMain,stone)
 B(5.495,-6.09,0.50,10.25,12.86,12.80,wallMain,stone)
 B(7.37,2.22,0.50,6.50,3.76,12.80,wallMain,stone)
 B(7.37,8.26,0.50,6.50,8.32,13.85,wallMain,stone)

 // 屋面深灰防水基层（可积雪）
 B(-3.27,6.38,13.30,14.48,11.78,0.10,roofTar,roof)
 B(5.495,-6.09,13.30,9.95,12.56,0.10,roofTar,roof)
 B(7.37,2.22,13.30,6.20,3.76,0.10,roofTar,roof)
 B(7.37,8.26,14.35,6.20,8.02,0.10,roofTar,roof)

 // 2. 南立面（z=+12.42，11列竖肋窗：4+4+3分组，灰红窗下墙与散布老式空调）
 // 左侧1-4列(-10.02..-3.14)、中段5-8列(-2.80..4.08)、右侧加高9-11列(4.76..9.98)
 bayStrip(-6.58,12.42,6.88,0,13.30,true,1,4,3,true)
 bayStrip(0.64,12.42,6.88,0,13.30,true,1,4,9,true)
 bayStrip(7.37,12.42,5.22,0,14.35,true,1,3,5,false)
 // 东南加高段顶层女儿墙腰线与檐口
 B(7.37,12.48,13.12,6.48,0.12,1.06,wallDark,stone)
 B(7.37,12.54,14.18,6.58,0.24,0.20,ribHi,cornice)
 // 南立面竖向细砼肋与分组宽柱（投影至z=12.66）
 const sRibs=[
  [-10.34,0.64,12.80,wallMain],[-8.30,0.22,12.80,ribCol],[-6.58,0.22,12.80,ribCol],[-4.86,0.22,12.80,ribCol],
  [-2.97,0.36,12.80,ribHi],[-1.08,0.22,12.80,ribCol],[0.64,0.22,12.80,ribCol],[2.36,0.22,12.80,ribCol],
  [4.42,0.68,13.85,ribHi],[6.50,0.22,13.85,ribCol],[8.24,0.22,13.85,ribCol],[10.30,0.64,13.85,wallMain]
 ]
 for(let [rx,rw,rh,rc] of sRibs)B(rx,12.539,0.50,rw+.181,.311,rh,rc,stone)
 // 南面一层中段次入口门洞（压于窗下墙前、退于竖肋内，无穿插）
 B(-1.94,12.54,0.50,1.48,0.10,2.76,doorDark,curtain,0.45)
 B(-1.94,12.58,3.26,1.66,0.22,0.18,sillCol,cornice)
 // 南面散布窗下老式白色空调外机（严格在z<=12.75内）
 const sAC=[
  [-9.16,1],[-9.16,2],[-7.44,1],[-7.44,3],[-5.72,2],[-4.00,1],
  [-1.94,2],[-0.22,1],[-0.22,3],[1.50,2],[3.22,1],[3.22,3],[5.63,2],[7.37,1]
 ]
 for(let [ax,fl] of sAC){
  B(ax,12.58,0.50+fl*3.20+0.26,0.74,0.32,0.50,(fl+Math.round(ax))%2?acCol:acShade,condenser)
 }

 // 从东吴桥望西。每排八对灰窗嵌在宽柱之间，最南端为实墙。
 B(10.705,.069,.457,.203,24.645,12.83,wallMain,stone)
 for(let i=0;i<8;i++){
  const z=-10.77+2.578*i
  bayStrip(10.822,z,0,1.628,13.30,false,1,1,i+3,false)
  for(let side of duo)B(10.943,z+.876*side,.508,.093,.088,12.74,0xbdb8af,cornice)
  // 从东面看，每扇窗分成两列，上有气窗。顶部三列能望见浅色窗帘。
  for(let j=0;j<4;j++){
   if(!j&&i===3)continue
   const y=1.60+j*3.20
   if(j===3&&(i===0||i===1||i===2||i===4)||j===2&&(i===0||i===3||i===5)){
    let t=i===4?.683:1.20
    B(10.883,z,y+1.817-t,.032,1.475,t,0xc6bbb2,6)
    if(i!==4)for(let u of duo)B(10.901,z+.452*u,y+.654,.035,.082,1.077,0xa69d98,6)
   }
   B(10.917,z,y,.073,.059,1.893,0x665d54,cornice)
   B(10.918,z,y+1.328,.071,1.509,.061,0x6e645c,cornice)
  }
 }
 B(10.925,0,13.09,.298,24.783,.318,ribCol,cornice)
 B(10.712,8.234,13.236,.255,8.238,1.133,wallMain,stone)
 B(10.722,8.216,14.18,.301,8.36,.191,ribHi,cornice)
 // 一层东侧主入口雨棚、玻璃门与低踏步
 B(10.981,-3.352,0.27,0.266,1.793,3.109,doorDark,curtain,0.68)
 B(11.076,-3.35,3.38,0.682,2.36,0.22,ribHi,cornice)
 B(11.12,-3.352,0,0.563,2.081,0.16,0x928b82,stone)
 B(11.074,-4.63,1.65,0.128,0.42,1.25,0x2e455c,cornice)
 // 沿桥向西，右端和隔一列的两组外机上下叠放。其余机位在窗脚左右交替。
 for(let i=0;i<8;i++){
  const z=-10.77+2.578*i
  for(let j=1;j<4;j++){
   if(j===3&&i===1||j===1&&(i===3||i===6||i===2))continue
   let stack=j===3&&(i===0||i===2),r=stack?1:j===3?([4,6].includes(i)?-1:1):i%2===0?-1:1
   let az=z+.412*r,base=.5+j*3.20+.802
   for(let l=0;l<=(stack?1:0);l++)B(11.086,az,base-l*.536,.411,.725,.539,(j+i)%2?acCol:acShade,condenser)
   B(11.068,az,base-(stack?.601:.065),.473,.796,.078,steelCol,6)
  }
 }
 for(let z of [-11.981,-3.05,4.441,8.79])B(10.97,z,.179,.082,.075,12.91,0xd1c8b9,cornice)

 // 4. 西山墙（x=-10.66，朝子实堂：窄竖窗带、横向腰线与底层绿色小雨棚）
 for(let j=0;j<4;j++){
  let fy=0.50+j*3.20
  B(-10.69,6.38,fy+1.06,0.08,2.10,1.90,glassDeep,sash,j===2?0.58:0.15)
  B(-10.73,6.38,fy+0.94,0.14,2.24,0.12,sillCol,cornice)
 }
 for(let [wz,wd,wc] of [[0.66,0.64,wallMain],[5.18,0.24,ribCol],[7.58,0.24,ribCol],[12.10,0.64,wallMain]]){
  B(-10.74,wz,0.50,0.20,wd,12.80,wc,stone)
 }
 for(let hy of [3.62,6.82,10.02])B(-10.73,6.38,hy,0.14,11.60,0.16,wallDark,stone)
 B(-10.75,6.38,13.12,0.20,12.16,0.20,ribHi,cornice)
 // 西侧底层小门与深绿小挑棚（外缘x>=-10.89）
 B(-10.70,9.60,0.50,0.08,1.50,2.50,doorDark,curtain,0.35)
 B(-10.77,9.60,3.02,0.24,2.15,0.22,0x2e6d56,roof)
 B(-10.78,3.60,4.00,0.24,0.70,0.48,acCol,condenser)
 B(-10.78,9.10,7.20,0.24,0.70,0.48,acShade,condenser)

 // 5. 东北翼内西立面（x=+0.37，z=-12.52..0.34，6列竖肋窗）
 bayStrip(0.37,-6.18,0,11.60,13.30,false,-1,3,6,true)
 for(let i=0;i<=6;i++){
  let iz=-11.98+i*1.933
  B(0.26,iz,0.50,0.22,i===0||i===6?0.42:0.20,12.80,i%3===0?ribHi:ribCol,stone)
 }
 for(let [az,fl] of [[-11.02,2],[-7.15,1],[-5.22,3],[-1.35,2]]){
  B(0.22,az,0.50+fl*3.20+0.26,0.28,0.70,0.48,fl%2?acCol:acShade,condenser)
 }

 // 6. 西南翼内北立面（z=+0.34，x=-10.66..0.37，5列竖肋窗）
 bayStrip(-5.25,0.34,9.80,0,13.30,true,-1,2,11,true)
 for(let i=0;i<=5;i++){
  let ix=-10.15+i*1.96
  B(ix,0.23,0.50,i===0||i===5?0.42:0.20,0.22,12.80,i%2===0?ribHi:ribCol,stone)
 }
 for(let [ax,fl] of [[-8.20,2],[-4.26,1],[-2.30,3]]){
  B(ax,0.19,0.50+fl*3.20+0.26,0.70,0.28,0.48,acCol,condenser)
 }

 // 7. 东北翼北山墙（z=-12.52，x=+0.37..10.62）
 for(let j=0;j<4;j++){
  let fy=0.50+j*3.20
  B(3.40,-12.56,fy+1.08,1.85,0.08,1.90,glassWin,sash,j===1?0.52:0.12)
  B(7.55,-12.56,fy+1.08,1.85,0.08,1.90,glassDeep,sash,j===2?0.60:0.14)
  if(j>0){
   B(3.40,-12.60,fy+0.96,2.00,0.14,0.12,sillCol,cornice)
   B(7.55,-12.60,fy+0.96,2.00,0.14,0.12,sillCol,cornice)
  }
 }
 for(let [nx,nw,nc] of [[0.68,0.62,wallMain],[5.48,0.56,ribHi],[10.31,0.62,wallMain]]){
  B(nx,-12.61,0.50,nw,0.20,12.80,nc,stone)
 }
 B(5.495,-12.63,13.12,10.34,0.22,0.20,ribHi,cornice)
 B(3.40,-12.66,7.15,0.70,0.26,0.48,acCol,condenser)
 B(7.55,-12.66,3.95,0.70,0.26,0.48,acShade,condenser)

 // 8. 屋顶周边女儿墙与浅色压顶（各段转角齐平不重叠，压顶可积雪）
 const mainPara=[
  [-10.50,6.38,0.32,12.08,true],[-4.985,0.50,10.71,0.32,false],[0.53,-5.93,0.32,13.18,true],
  [5.495,-12.36,9.61,0.32,false],[10.46,-4.21,0.32,16.62,true],[-3.11,12.26,14.46,0.32,false]
 ]
 for(let [px,pz,pw,pd,ns] of mainPara){
  B(px,pz,13.30,pw,pd,0.62,parapetWall,stone)
  B(px,pz,13.92,ns?pw+0.06:pw,ns?pd:pd+0.06,0.12,copingCol,roof)
 }
 // 东南加高段女儿墙与压顶（顶高15.03）
 const sePara=[
  [4.28,8.26,0.32,8.32,true],[10.46,8.26,0.32,8.32,true],
  [7.37,4.26,5.86,0.32,false],[7.37,12.26,5.86,0.32,false]
 ]
 for(let [px,pz,pw,pd,ns] of sePara){
  B(px,pz,14.35,pw,pd,0.56,parapetWall,stone)
  B(px,pz,14.91,ns?pw+0.06:pw,ns?pd:pd+0.06,0.12,copingCol,roof)
 }

 // 9. L形转角跃出小楼梯间（顶高15.40）
 B(2.45,2.30,13.30,2.76,3.26,1.92,0x81766c,stone)
 B(2.45,2.30,15.22,3.16,3.66,0.18,0x6a635c,roof)
 B(2.45,2.30,15.40,2.50,2.90,0.05,rustB,roof)
 B(1.04,2.30,13.40,0.10,1.08,1.62,0x434a50,screenWall)
 B(0.98,2.30,15.02,0.22,1.26,0.12,sillCol,cornice)
 B(2.45,3.96,14.35,1.50,0.08,0.64,glassDeep,sash,0.25)

 // 10. 屋顶脱色防水压板拼块与锈蚀感色斑（同层零重叠，对应实拍斑驳平顶）
 const neSlabs=[
  [2.50,-10.30,3.20,3.00,slabA],[6.00,-10.40,3.20,2.80,slabC],[8.90,-9.90,1.90,3.60,slabB],
  [2.60,-6.80,3.30,3.20,slabB],[6.15,-7.00,3.20,3.10,slabA],[8.90,-6.20,1.80,3.20,slabD],
  [2.45,-3.20,3.10,3.10,slabC],[5.95,-3.40,3.20,3.20,slabB],[8.85,-2.60,1.90,3.10,slabA],
  [2.70,-0.40,3.20,1.80,slabD],[6.15,-0.30,3.10,2.20,slabC],[8.85,1.60,1.90,3.40,slabB],
  [5.85,2.20,2.70,2.40,slabA]
 ]
 for(let [sx,sz,sw,sd,sc] of neSlabs)B(sx,sz,13.40,sw,sd,0.06,sc,roof)
 const neRust=[
  [7.80,-8.80,2.10,1.70,rustA],[4.20,-5.10,1.90,1.60,rustB],[8.50,-4.40,1.50,2.40,rustC],
  [5.20,-1.40,2.20,1.50,rustA],[8.60,0.40,1.60,1.90,rustB]
 ]
 for(let [rx,rz,rw,rd,rc] of neRust)B(rx,rz,13.46,rw,rd,0.04,rc,roof)

 const swSlabs=[
  [-8.30,2.60,3.40,3.00,slabB],[-4.60,2.55,3.20,3.10,slabA],[-1.20,2.60,2.90,3.00,slabC],
  [-8.35,6.20,3.30,3.20,slabA],[-4.65,6.25,3.40,3.20,slabC],[-1.10,6.35,3.00,3.10,slabB],
  [2.30,6.40,2.80,3.00,slabD],[-8.30,9.85,3.40,3.00,slabC],[-4.55,9.90,3.30,3.00,slabB],
  [-1.05,9.85,3.00,3.00,slabA],[2.25,9.90,2.70,3.00,slabC]
 ]
 for(let [sx,sz,sw,sd,sc] of swSlabs)B(sx,sz,13.40,sw,sd,0.06,sc,roof)
 for(let [rx,rz,rw,rd,rc] of [[-6.20,4.50,2.20,1.80,rustA],[-2.60,8.20,2.40,1.70,rustB],[1.60,8.60,1.80,1.60,rustC]]){
  B(rx,rz,13.46,rw,rd,0.04,rc,roof)
 }

 // 东南加高屋顶脱色压板、锈蚀防水补丁与排风口（上下错层零重叠）
 for(let [rx,rz,rw,rd,rc] of [
  [5.95,6.70,2.40,2.40,slabB],[8.65,6.75,2.20,2.50,slabA],[5.95,9.90,2.40,2.70,slabC],[8.65,9.95,2.20,2.70,slabD]
 ])B(rx,rz,14.45,rw,rd,0.05,rc,roof)
 B(7.45,9.40,14.50,3.40,2.10,0.04,rustA,roof)
 B(8.55,6.85,14.50,1.80,1.90,0.04,rustB,roof)
 for(let vx of [5.55,7.25,8.95])B(vx,5.15,14.45,0.72,0.68,0.44,0xb8b3aa,cornice)
 B(7.40,8.20,14.54,1.45,1.25,0.34,0x736c64,roof)

 // 屋顶零散设备、锈管道与天线杆
 B(-7.20,5.20,13.46,1.25,0.78,0.58,acShade,condenser)
 B(-5.80,5.20,13.46,1.15,0.72,0.54,acCol,condenser)
 B(-2.10,4.60,13.46,1.50,1.20,0.42,0x7d766e,cornice)
 B(-4.20,11.10,13.46,4.80,0.16,0.16,rustA,cornice)
 B(4.80,-10.80,13.46,1.20,1.05,0.44,0x7d766e,cornice)
 // 屋顶金属天线与避雷针
 B(-9.20,11.20,13.92,0.06,0.06,2.35,steelCol,cornice)
 B(-9.20,11.20,15.85,0.95,0.05,0.05,steelCol,cornice)
 B(1.20,-11.40,13.92,0.06,0.06,2.60,steelCol,cornice)
 B(1.20,-11.40,16.10,0.05,1.05,0.05,steelCol,cornice)
 B(2.45,2.30,15.45,0.06,0.06,1.55,0x6e4f43,cornice)

 // 11. 东边楼顶独立红色「苏州大学出版社」七字镂空牌架（朝正东，极细骨架与倾斜撑杆）
 for(let ry of [14.12,15.22,16.32])B(10.34,-1.87,ry,0.06,15.4,0.06,frameRed,cornice)
 for(let i=0;i<8;i++)B(10.34,-9.57+i*2.20,13.92,0.06,0.06,2.48,frameRed,cornice)
 const braceZ=[-9.57,-5.17,-.77,3.63,5.83]
 for(let bz of braceZ){
  overheadBar(8.65,bz,13.44,10.34,bz,16.26,0.065,braceRed)
  B(8.65,bz,13.38,0.32,0.32,0.14,0x726b64,stone)
 }
 for(let bz of [-7.37,-2.97,1.43,4.73]){
  overheadBar(9.35,bz,14.68,10.34,bz,14.18,0.055,braceRed)
 }
 at(10.44,-1.87,H,()=>{
  lettering(0,0,15.22,'苏州大学出版社',15.18,1.992,signRed,false,true,false)
 })
}

// 从东吴桥上可见的短端两列小窗，南侧长边六间。位置由校方楼宇目录与航拍对照。
function chunShuiHouse(){
 const grout=0xc4ad99,brickTint=0x9e6752,wallColor=0xd0c2b2,shadow=0x333e46
 const fascia=0xabadb2,meter=0xe1e3df,flashing=0x767f86
 cover(0,0,13.086,8.227)
 B(0,0,.016,13.16,8.318,.46,0x827b74,stone)
 B(0,0,.476,12.965,8.238,13.294,grout,stone)
 for(let j=0;j<4;j++){
  const y=j*3.281
  B(0,0,y+.352,13.074,8.269,1.209,brickTint,fired)
  B(0,0,y+1.574,13.027,8.283,1.96,wallColor,stone)
  for(const side of duo){
   if(j%2===0)B(0,4.187*side,y+3.419,12.94,.141,.179,flashing,cornice)
   for(let i=-2;i<4;i++){
    const x=(i-.5)*2.018
    B(x,side*4.199,y+1.659,1.209,.196,1.226,shadow,sash,.071+((i+2)*11+j*7)%8*.074)
    if(i===3||i===2&&j===3||i===-1&&j<2)B(x+.271,side*4.476,y+.841,.81,.492,.606,0xd9d9d2,condenser)
   }
   // 西端留一道背门，短边外露水管从压顶下垂。
   const x=6.562*side
   for(const z of [-2.066,2.041]){
    if(side<0&&z<0&&j===0)continue
    B(x,z,y+1.517,.166,1.355,1.526,meter,cornice)
    B(x+side*.085,z,y+1.598,.11,1.109,1.341,0x465360,sash,.19+j*.13)
   }
  }
 }
 at(-6.587,-2.02,-H,()=>{
  B(0,0,.138,2.152,.254,2.557,shadow,curtain,.62)
  B(0,.272,2.757,2.492,.916,.193,fascia,stone)
  B(0,.337,0,2.463,.811,.192,0xb6b3a9,stone)
 })
 B(0,0,13.581,13.411,8.613,.331,flashing,roof)
 for(const s of duo){
  B(s*6.512,0,13.923,.372,8.37,.919,fascia,stone)
  B(0,s*4.11,13.917,12.848,.291,.85,fascia,stone)
  B(6.491,s*3.282,.178,.197,.19,13.701,0xededde,cornice)
 }
 B(0,4.267,13.301,.963,13.61,.158,0x98a7ad,overheadSteel,.357,H)
 // 一截浅蓝铁皮和红褐色长条相接，北侧竖三组白色水箱。
 B(-3.447,.011,14.037,3.633,5.453,.207,0x62a7cb,roof)
 for(let j=0;j<9;j++)B(-4.934+j*.389,.032,14.248,.08,5.38,.087,0xb9d2de,cornice)
 for(let i=0;i<8;i++){
  B(-1.281+i*.857,.081,14.036,.668,5.327,.182,i%2?0x7a4542:0x965750,roof)
  B(-1.281+i*.857,.091,14.218,.641,.134,.127,flashing)
 }
 for(const x of [-5.173,.447,5.304]){
  B(x,-2.91,13.871,1.11,1.002,2.076,meter,stone)
  for(const k of duo)B(x+k*.268,-2.94,15.936,.241,.242,.249,0x858b88,cornice)
 }
}
// 单一、单二的南立面。两排顺着原有地块斜放，不跟草坪轴线平行。
// A pair of separate, slightly oblique faculty residences. The upper floor
// and the dark vertical stripes on the south wall are visible at 01:22.
function singleFacultyLodge(i){
 const wall=i?0xecf0ec:0xdfe6e8,stoneGrey=0xc2c6be,line=0x9daab6,cap=0xd0d4cc
 const sashBlue=0x535e64,transom=0xa1afb0,cream=0xdbe1dc,deep=0x39494e
 const W=i?33.812:32.282,D=8.217,front=D/2,w=W/4,H1=3.286,top=13.574
 const glass=[0x53676b,0x6c797c,0x48606b,0x334652,0x4f6262,0x586e77]
 cover(0,0,W,D)
 B(0,0,.018,W+.143,D+.157,.606,0x979993,stone)
 B(0,0,.604,W-.354,D-.384,top-.619,wall,63,-13.11)
 function win(x,z,y,b,h,v,wide){
  let g=glass[v%glass.length]
  B(x,z-.137,y,b,.105,h,g,66,.048+(v*53%81)/100)
  for(let q of duo){
   B(x+q*(b/2+.047),z-.117,y-.052,.109,.273,h+.12,cap)
   B(x+q*b*.478,z-.075,y,.057,.14,h,transom)
  }
  B(x,z-.051,y-.133,b+.243,.392,.147,0xc9cfc8,cornice)
  B(x,z+.096,y-.064,b+.315,.19,.091,cream,cornice)
  B(x,z-.051,y+h-.014,b+.23,.268,.104,wall)
  B(x,z-.032,y+h*.756,b,.108,.051,sashBlue)
  B(x,z-.056,y,.062,.101,h,transom)
  if(wide)for(let t of duo)B(x+t*b*.242,z-.065,y,.034,.073,h*.748,sashBlue)
 }
 function outdoorUnit(x,y,s){
  // Each cooling unit has a drip pipe, a pair of feet and an individual wall bracket.
  B(x,.413,y,.911,.484,.599,0xe1dfd5,condenser)
  for(let q of duo){
   B(x+q*.304,.301,y-.066,.052,.747,.063,0x8a918c)
   B(x+q*.304,.003,y-.431,.051,.091,.532,0x898c86)
   overheadBar(x+q*.304,.04,y-.405,x+q*.304,.461,y-.072,.041,0x889090)
  }
  B(x+s*.444,.28,y+.144,.179,.097,.103,0xb9b8a9)
  overheadBar(x+s*.478,.256,y+.185,x+s*.703,.067,y+.526,.062,0x9c9d96)
 }
 for(let s of duo)at(0,s*front,s>0?0:PI,()=>{
  B(0,-.094,.582,W,.426,.734,wall,63,-1.314)
  B(0,.023,.561,W+.115,.254,.119,cap,cornice)
  for(let r=0;r<4;r++){
   let y=1.312+H1*r,h=1.948
   B(0,-.106,y+h-.012,W,.406,r===3?.471:1.364,wall,63,-y-h)
   for(let j=0;j<4;j++){
    const x=w*(j-1.5),v=17*i+r*7+13*j
    let l=-w/2
    for(let [a,b] of s>0?[[-1.395,1.657],[1.312,1.476]]:[[-1.778,1.342],[1.823,1.221]]){
     const k=a-b/2
     B(x+(l+k)*.5,-.118,y,k-l+.01,.428,h+.013,wall,63,-y-h)
     l=a+b/2
     win(x+a,.052,y,b,h,v+(a>0?4:0),s===1)
     if(s>0&&!(i===0&&j===3&&r===0)&&!(r===1&&j%2===i&&a<0)&&!(j===0&&r===3&&a>0)){
      outdoorUnit(x+a+(a<0?-1.297:1.331),y-.317,a>0?1:-1)
     }
     if((r+j*3+i+(a>0?1:0))%5===2&&s>0){
      for(let u of duo)B(x+a+u*.657,.253,y+.128,.049,.412,.052,0x889696)
      B(x+a,.441,y+.152,1.383,.048,.046,0x909b9c)
     }
    }
    B(x+(l+w/2)*.5,-.118,y,w/2-l+.011,.428,h+.01,wall,63,-y-h)
   }
  }
  for(let j=0;j<5;j++){
   let x=w*(j-2)
   if(j>0&&j<4){
    B(x,.062,.633,.829,.312,12.584,j===2?0xa4b1bb:0x95a5b2,stone)
    for(let q of duo)B(x+q*.387,.177,.638,.072,.146,12.633,0x818e9a)
   }
   B(x+.189,.336,.233,.112,.139,13.093,0xb5bcbf)
   for(let q=0;q<7;q++)B(x+.195,.286,.632+q*1.991,.169,.259,.085,0x878c89)
  }
  B(0,.007,13.048,W+.15,.393,.477,wall,63,-13.48)
  B(0,.108,13.437,W+.209,.511,.15,cap,cornice)
  B(0,.025,13.537,W+.302,.349,.483,wall,stone)
  B(0,.029,13.979,W+.429,.413,.117,0xf1f1e4,cornice)
 })
 for(let s of duo)at(s*W/2,0,s*H,()=>{
  B(0,-.102,.583,D+.097,.397,13.36,wall,63,-13.18)
  for(let r=0;r<4;r++){
   let y=1.567+H1*r
   B(-1.877,.107,y,1.311,.159,1.613,0x4a636e,66,.321+r*.145)
   B(-1.877,.169,y-.146,1.556,.284,.163,cream)
   B(1.884,.133,y+.162,.658,.185,1.194,0x596d71,66,.241+r*.118)
   B(1.884,.174,y,.873,.226,.168,cream)
  }
  B(0,.073,13.931,D+.417,.314,.156,0xf2eee6,cornice)
  B(0,.031,.113,.091,.214,13.619,line)
  for(let q of duo)B(q*3.77,.122,.489,.164,.134,13.131,stoneGrey)
 })
 // The two stair roofs and metal-clad roof access sit well back from the eaves.
 B(0,0,13.476,W-.157,D-.18,.261,i?0x9f9d93:0x898e88,roofFelt)
 for(let j=0;j<22;j++)B((j-10.5)*(W-.295)/22,0,13.713,.061,D-.344,.061,0xc3c0ad)
 for(let s of duo){
  let x=s*w+(i?.244:-.363)
  at(x,-front,PI,()=>{
   B(0,.245,.172,3.382,.914,12.971,0xc5cace,stone)
   B(0,.611,1.031,2.648,.374,12.247,line,stone)
   for(let j=0;j<3;j++){
    B(0,.804,4.185+H1*j,1.914,.198,1.994,0x546771,66,.236+j*.23)
    B(0,.824,4.056+H1*j,2.071,.322,.144,cream,cornice)
    B(0,.846,4.219+H1*j,.089,.162,1.864,cap)
   }
   for(let q of duo){
    B(q*.46,.78,.237,.89,.322,2.435,deep,curtain,.336)
    B(q*.116,.968,1.208,.045,.141,.411,cap)
    B(q*1.218,.812,.023,.371,.554,3.398,cream)
    B(q*.468,.847,2.707,.899,.237,.666,0x5a6c70)
   }
   B(0,1.096,.026,3.156,1.354,.135,0xa6a39c,stone)
   B(0,.969,.153,2.493,1.061,.135,0xbab8b1,stone)
   B(0,1.076,3.387,3.741,1.762,.238,0xeff0e8,cornice)
   B(0,1.128,3.604,3.798,1.802,.061,0x959b97)
   B(0,1.472,3.308,.722,.168,.095,0xd7d4bf,bulb)
   B(0,-1.243,13.237,3.719,4.044,1.808,cream,stone)
   B(0,-1.256,15.032,3.925,4.284,.157,0xd7dace,cornice)
   B(0,-1.287,15.168,3.818,4.188,.074,0xb8beb6,roofFelt)
   for(let j=-1;j<=1;j++)B(j*.857,-3.276,14.251,.653,.168,.506,0x657172,sash,.77)
  })
 }
}

// 东吴桥以南的窄地块。北面是压型钢板的低顶实验用房，南侧白墙的平顶前接一段深色高跨。
function spaceOpticsCenter(){
 const chalk=0xe5e6e4,bluish=0xc4ced4,fog=0xabb4bc,brown=0x69564d
 const silver=0xb2bcc4,greyBlue=0x788896,steel=0x515c69,gl=0x425769
 function shedTop(x,z,y,w,d,rise,color,metal=false){
  at(x,z,0,()=>{
   const t=atan2(rise,d*.5),run=hypot(rise,d*.5)
   for(const s of duo){
    // 两片缓坡横跨车间，东西两头在檐下收成山墙。
    B(0,s*d*.25,y+rise*.5-.117,run+.123,w,.234,color,overheadSteel,t,s*H)
    if(metal)for(let i=-15;i<=15;i++)B(i*(w-.345)/30,s*d*.25,y+rise*.5+.095,run,.049,.083,0xc2c9cd,overheadSteel,t,s*H)
    const n=10
    for(let i=0;i<n;i++){
     const step=rise/n
     B(s*(w*.5-.572),0,y-.067+i*step,.362,(d-1.018)*(1-(i+.381)/n),step+.066,chalk,stone)
    }
   }
   B(0,0,y+rise+.03,w+.066,.275,.166,metal?0xe6ebea:0x938276,roof)
  })
 }
 // 北段，侧墙几乎无窗，小平房在靠水一侧。
 at(-.277,-33.667,0,()=>{
  cover(0,0,17.422,9.241)
  cover(.131,6.147,7.237,3.49)
  B(0,0,0,17.682,9.276,.493,0x858e92,stone)
  B(0,0,.496,17.344,9.176,4.269,chalk,stone)
  for(const s of duo){
   B(0,s*4.639,2.06,16.741,.169,2.32,0x324352,curtain,.142)
   for(let i=-3;i<=3;i++)B(i*2.724,s*4.682,.298,.236,.182,4.404,steel,stone)
   B(0,s*4.66,4.364,17.538,.274,.322,steel,cornice)
  }
  shedTop(.005,0,4.736,18.476,10.031,1.945,silver,true)
  B(.604,6.107,.04,7.493,3.838,2.829,bluish,stone)
  B(.712,7.989,.057,2.105,.204,2.23,steel,screenWall)
  B(.603,5.955,2.72,4.973,8.14,.17,0x9faab6,overheadSteel,.169,H)
  B(6.509,6.681,0,3.53,3.517,2.687,chalk,stone)
  B(6.492,6.704,2.693,3.866,3.77,.211,bluish,roof)
  B(-7.213,8.018,0,2.434,2.447,2.652,fog,screenWall)
  B(-7.201,8.026,2.585,2.946,2.693,.199,silver,roof)
  for(const x of [6.121,7.206])B(x,-4.77,.547,.334,.353,6.412,silver,cornice)
 })
 // 主楼西面一个圆窗，白墙被藤蔓覆盖；东半部沿水面起一高两低的屋脊。
 cover(0,-6.677,16.689,19.561)
 cover(-1.313,8.636,13.326,11.155)
 B(.142,-6.746,0,16.629,19.315,.586,0x8a9290,stone)
 B(-4.556,-6.746,.58,7.009,19.175,13.264,chalk,stone)
 B(-3.997,3.226,.015,7.137,3.58,13.72,chalk,stone)
 at(-8.092,-6.564,-H,()=>{
  B(-2.36,.136,.296,10.383,.42,13.172,0xd6ddd9,stone)
  B(-2.246,.422,10.735,7.784,.34,.355,0xf9f9ee,cornice)
  const y=9.051
  for(let j=0;j<17;j++){
   const dy=(j-8)*.189,w=2*sqrt(max(.025,1.62**2-dy**2))
   B(-1.672,.505,y+dy-.095,w,.174,.196,gl,sash,.269)
   for(const side of duo)B(-1.672+side*(w*.5+.087),.58,y+dy-.095,.269,.234,.198,0xc3c8c5,stone)
  }
  for(const x of [-2.416,-.951])B(x,.582,y-1.292,.162,.18,2.596,chalk)
  B(-1.622,.668,y-.754,2.987,.192,.245,chalk)
  for(let k=0;k<15;k++){
   const x=-9.05+k*1.26,n=[9,12,11,10,9,5,2,1,2,1,1,2,1,2,1][k]
   for(let j=0;j<n;j++)B(x+.22*sin(k*j*.56),.811+.092*cos(1.746*j),12.735-j*.943,1.487,.426,1.374,0x94ae82,leaf,.211+.042*((j+2*k)%5))
  }
  for(let k=0;k<5;k++)for(let j=0;j<4-(k%3);j++)B(-3.82+k*.836,.744,6.45-j*.863-.511*k,1.154,.513,1.206,0x9faa79,leaf,.323)
 })
 B(3.733,-6.746,.586,9.623,19.205,12.54,chalk,stone)
 // 向南、向北各有一片低坡，正中凸起的双坡尖顶比两侧高。
 shedTop(3.602,-6.699,14.954,10.152,8.176,1.576,0x5a504d)
 B(3.732,-6.704,13.073,9.691,7.283,1.906,chalk,stone)
 for(const s of duo){
  const z=-6.695+s*6.542
  B(3.729,z,13.752,6.391,9.923,.229,brown,overheadSteel,.267,s*H)
  for(let j=0;j<7;j++)B(3.721,z-s*(j-3)*.848,13.081,9.581,.858,.156+j*.226,chalk,stone)
  for(const x of [-.924,8.467]){
   B(x,-6.65,14.711,.338,8.851,.342,0xf1f1eb,cornice)
   B(x,-6.677+s*2.03,15.771,4.68,.33,.336,chalk,overheadSteel,.366,s*H)
  }
 }
 for(let j=0;j<5;j++){
  const z=-14.406+j*3.855
  for(let i=0;i<3;i++)B(8.584,z,1.648+i*3.557,.145,1.998,1.904,gl,sash,.338+.136*((j+i)%4))
 }
 for(let i=0;i<4;i++){
  const y=1.201+i*3.131
  for(const x of [-6.771,-4.433,2.067,4.324,6.621])B(x,-16.364,y,1.593,.21,1.738,gl,sash,.174+.127*((i+2)%5))
 }
 B(.012,-16.354,.145,2.438,.326,2.987,steel,curtain,.552)
 B(.016,-16.799,3.229,3.791,1.175,.286,0x858e91,cornice)
 B(.019,-17.024,0,3.579,1.477,.208,0xb7b6b3,stone)
 // 平屋面沿东侧的山墙排列冷却机组。
 B(-4.353,-5.794,13.837,7.429,20.911,.181,0xbcc1c2,roof)
 for(const s of duo){
  B(-4.417,-5.715+s*10.384,14.018,7.711,.23,.609,chalk,stone)
  B(-4.354+s*3.583,-5.766,14.018,.256,20.842,.57,chalk,stone)
 }
 for(let n=0;n<14;n++){
  const x=n<10?-1.999-n%3*1.233:-2.251-1.224*(n%2)
  const z=n<10?-14.172+floor(n/3)*1.269:.341+(n>=12?1.679:0)
  B(x,z,14.013,1.032,.801,1.287,0xe6e7e0,condenser)
 }
 B(-1.673,-6.081,14.051,1.769,3.066,1.821,chalk,stone)
 B(-1.678,-6.081,15.872,1.891,3.311,.167,steel,roof)
 // 窄南翼贴着水岸延伸，在尽端另有一排低矮配房。
 B(-1.482,8.771,0,12.961,10.835,6.14,chalk,stone)
 B(-1.49,8.799,6.142,13.42,11.132,.226,0xafb3b5,roof)
 for(const s of duo){
  B(-1.521+s*6.498,9.513,3.78,.245,7.947,1.495,gl,curtain,.49)
  B(-1.513+s*6.51,9.513,1.177,.238,7.932,1.592,gl,curtain,.297)
 }
 cover(-.756,26.223,13.931,8.223)
 B(-.754,26.223,0,13.93,8.109,3.82,0xd9d9cc,stone)
 B(-.772,22.168,1.375,9.911,.255,1.836,gl,curtain,.297)
 B(-.753,30.291,.184,2.614,.214,2.622,steel,screenWall)
 shedTop(-.77,26.223,3.792,14.986,9.107,1.23,0x76635e)
}

// 凤鸣楼（原彤云楼）：东端三层灰砖主楼带外廊与前出柱廊门厅，西侧错进接二层细长灰砖楼，缓坡淡灰绿瓦顶
function fengMingHall(){
 const brickGrey=0x8c9392,brickDeep=0x7f8686,brickLite=0x979d9b
 const brickRed=0x9c4d3e,archRed=0xa85543
 const plinthCol=0xc2c6c2,plinthCap=0xb1b6b2,sillCol=0xc7cbc6
 const balustCol=0xd3d6d0,corniceCol=0xd6d9d3,stepCol=0xc8cbc6
 const woodCol=0x442521,glassCol=0x2d3f48,pipeCol=0xeeefe9
 const roofTile=0x8c9890,roofRidge=0xa5afa8,soffitCol=0x68726c

 // 地面树障覆盖：严格对应三层主楼、前出入口柱廊台阶与二层细长楼足迹
 cover(-10.375,-0.26,16.45,9.22)
 cover(-6.10,4.45,4.80,2.40)
 cover(8.225,0.11,20.75,5.06)

 // 正面带两级红砖浅拱窗楣与石窗台的深色木窗（5盒；窄窗4盒）
 function frontArchWin(x,zWall,y,w,h,glow,twoStep=true){
  B(x,zWall+.08,y-.12,w+.22,.20,.12,sillCol,stone)
  B(x,zWall+.04,y,w,.14,h,woodCol)
  B(x,zWall+.10,y+.10,w-.22,.06,h-.20,glassCol,sash,glow)
  B(x,zWall+.06,y+h,w+.24,.16,.14,archRed,fired)
  if(twoStep)B(x,zWall+.06,y+h+.14,w*.64,.16,.12,brickRed,fired)
 }
 // 背面简化拱窗（落于连续红砖窗台带上，2盒）
 function backArchWin(x,zWall,y,w,h,glow){
  B(x,zWall-.05,y,w,.12,h,glassCol,sash,glow)
  B(x,zWall-.06,y+h,w+.20,.14,.16,archRed,fired)
 }
 // 东/西侧山墙拱窗（3盒，可选加石窗台）
 function sideArchWin(xWall,z,y,w,h,glow,withSill=false){
  if(withSill)B(xWall+.07,z,y-.12,.18,w+.20,.12,sillCol,stone)
  B(xWall+.04,z,y,.14,w,h,woodCol)
  B(xWall+.10,z,y+.10,.06,w-.20,h-.20,glassCol,sash,glow)
  B(xWall+.06,z,y+h,.16,w+.22,.16,archRed,fired)
 }
 // 确定性夜灯亮度（无随机）
 const lit=(i,fl)=>((i*7+fl*5+3)%11)>5?((i*3+fl*4+2)%7)/9:0

 // 1. 三层主楼左凸体块（x=-16.10..-9.70, z=-4.55..+4.05, 高12.20）
 B(-12.90,-.25,0,6.40,8.72,.65,plinthCol,stone)
 B(-12.90,-.25,.65,6.40,8.68,.07,plinthCap,cornice)
 B(-12.90,-.25,.72,6.40,8.60,3.40,brickGrey,fired)
 B(-12.90,-.25,4.12,6.40,8.70,.16,brickRed,fired)
 B(-12.90,-.25,4.28,6.40,8.60,3.70,brickGrey,fired)
 B(-12.90,-.25,7.98,6.40,8.70,.16,brickRed,fired)
 B(-12.90,-.25,8.14,6.40,8.60,3.62,brickGrey,fired)
 B(-12.90,-.25,11.76,6.40,8.72,.16,brickRed,fired)
 B(-12.90,-.25,11.92,6.40,8.80,.14,brickLite,fired)
 B(-12.90,-.25,12.06,6.40,9.02,.08,corniceCol,cornice)
 for(let y of [1.16,4.90,8.74]){
  B(-12.90,4.065,y,6.36,.05,.08,brickRed,fired)
  B(-12.90,-4.565,y,6.36,.05,.08,brickRed,fired)
 }

 // 2. 三层主楼右退体块（x=-9.70..-2.15, z=-4.55..+3.25, 高12.20）
 B(-5.925,-.65,0,7.55,7.92,.65,plinthCol,stone)
 B(-5.925,-.65,.65,7.55,7.88,.07,plinthCap,cornice)
 B(-5.925,-.65,.72,7.55,7.80,3.40,brickGrey,fired)
 B(-5.925,-.65,4.12,7.55,7.90,.16,brickRed,fired)
 B(-5.925,-.65,4.28,7.55,7.80,3.70,brickGrey,fired)
 B(-5.925,-.65,7.98,7.55,7.90,.16,brickRed,fired)
 B(-5.925,-.65,8.14,7.55,7.80,3.62,brickGrey,fired)
 B(-5.925,-.65,11.76,7.55,7.92,.16,brickRed,fired)
 B(-5.925,-.65,11.92,7.55,8.00,.14,brickLite,fired)
 B(-5.925,-.65,12.06,7.55,8.22,.08,corniceCol,cornice)
 for(let y of [4.90,8.74])B(-5.925,3.265,y,7.51,.05,.08,brickRed,fired)
 B(-2.98,3.265,1.16,1.62,.05,.08,brickRed,fired)
 for(let y of [1.16,4.90,8.74])B(-5.925,-4.565,y,7.51,.05,.08,brickRed,fired)

 // 3. 右侧二层细长楼（x=-2.15..+18.30, z=-2.14..+2.36, 檐面错进, 高8.20）
 B(8.105,.11,0,20.51,4.62,.65,plinthCol,stone)
 B(8.095,.11,.65,20.49,4.58,.07,plinthCap,cornice)
 B(8.075,.11,.72,20.45,4.50,3.40,brickGrey,fired)
 B(8.10,.11,4.12,20.50,4.60,.16,brickRed,fired)
 B(8.075,.11,4.28,20.45,4.50,3.48,brickGrey,fired)
 B(8.105,.11,7.76,20.51,4.62,.16,brickRed,fired)
 B(8.125,.11,7.92,20.55,4.70,.14,brickLite,fired)
 B(8.165,.11,8.06,20.63,4.86,.08,corniceCol,cornice)
 for(let y of [1.16,4.90]){
  B(8.075,2.375,y,20.40,.05,.08,brickRed,fired)
  B(8.075,-2.155,y,20.40,.05,.08,brickRed,fired)
  B(18.315,.11,y,.05,4.48,.08,brickRed,fired)
 }

 // 4. 左端三层开敞外廊（x=-18.52..-16.10, z=-4.40..+3.45）
 B(-17.31,-.475,0,2.42,7.85,.65,plinthCol,stone)
 B(-17.28,-.475,3.96,2.36,7.73,.16,brickDeep,fired)
 B(-17.32,-.475,4.12,2.44,7.89,.16,brickRed,fired)
 B(-17.28,-.475,7.82,2.36,7.73,.16,brickDeep,fired)
 B(-17.32,-.475,7.98,2.44,7.89,.16,brickRed,fired)
 B(-17.32,-.475,11.76,2.44,7.91,.16,brickRed,fired)
 B(-17.34,-.475,11.92,2.48,7.99,.14,brickLite,fired)
 B(-17.36,-.475,12.06,2.52,8.21,.08,corniceCol,cornice)
 // 左外廊三根通高灰砖角/中柱
 for(let [pz,pd] of [[3.10,.70],[-.475,.65],[-4.05,.70]]){
  B(-18.24,pz,.65,.56,pd,11.11,brickGrey,fired)
 }
 // 左端面（-x）两开间三层拱券与镂空栏板
 const archTops=[3.96,7.82,11.76]
 const railBases=[.65,4.28,8.14]
 for(let fl=0;fl<3;fl++){
  let yt=archTops[fl],yb=railBases[fl]
  for(let zc of [1.30,-2.25]){
   B(-18.24,zc,yt-.22,.58,2.90,.22,archRed,fired)
   for(let s of duo)B(-18.24,zc+s*1.16,yt-.56,.58,.58,.34,archRed,fired)
   if(fl===0){
    B(-18.24,zc,yb,.26,2.90,.36,balustCol,stone)
   }else{
    B(-18.24,zc,yb,.30,2.90,.14,balustCol,stone)
    B(-18.24,zc,yb+.80,.34,2.90,.14,balustCol,cornice)
    for(let j=-1;j<=1;j++)B(-18.24,zc+j*.72,yb+.14,.20,.22,.66,balustCol,stone)
   }
  }
  // 外廊正面（+z）窄开间拱券与镂空栏板
  for(let s of duo)B(-17.03+s*.65,3.17,yt-.36,.56,.58,.36,archRed,fired)
  if(fl===0){
   B(-17.03,3.17,yb,1.86,.26,.36,balustCol,stone)
  }else{
   B(-17.03,3.17,yb,1.86,.30,.14,balustCol,stone)
   B(-17.03,3.17,yb+.80,1.86,.34,.14,balustCol,cornice)
   for(let s of duo)B(-17.03+s*.36,3.17,yb+.14,.22,.20,.66,balustCol,stone)
  }
  // 外廊背面（-z）简拱与护栏，及内墙通廊门窗
  B(-17.03,-4.12,yt-.28,1.86,.56,.28,archRed,fired)
  if(fl>0)B(-17.03,-4.12,yb+.74,1.86,.26,.16,balustCol,cornice)
  B(-16.14,-.475,yb+.55,.08,2.10,2.30,glassCol,sash,lit(1,fl))
 }

 // 5. 主入口前出柱廊门厅（中心x=-6.10, 台阶至z=+5.65）
 B(-6.10,4.17,0,4.66,1.84,.62,stepCol,stone)
 for(let j=0;j<3;j++){
  B(-6.10,5.183+j*.187,0,2.90,.187,.46-j*.15,j%2?plinthCol:stepCol,stone)
 }
 for(let s of duo)B(-6.10+s*1.59,5.37,0,.28,.56,.54,plinthCol,stone)
 // 四根前廊砖柱与石柱础
 for(let [px,pw] of [[-8.14,.52],[-7.28,.36],[-4.92,.36],[-4.06,.52]]){
  B(px,4.81,.62,pw+.06,.54,.34,plinthCol,stone)
  B(px,4.81,.96,pw,.48,2.68,brickGrey,fired)
 }
 // 中央宽浅拱门洞、两侧窄券与侧廊门拱
 for(let s of duo){
  B(-6.10+s*.75,4.81,3.32,.50,.48,.32,brickGrey,fired)
  B(-6.10+s*.81,4.81,3.04,.38,.52,.28,archRed,fired)
  B(-6.10+s*1.57,4.81,3.28,.42,.50,.36,archRed,fired)
  B(-6.10+s*2.04,3.91,3.34,.50,1.32,.30,archRed,fired)
 }
 B(-6.10,4.81,3.36,1.24,.52,.22,archRed,fired)
 // 门廊檐部、红砖带、线脚装饰板、出檐与顶面
 B(-6.10,4.16,3.64,4.66,1.82,.64,brickGrey,fired)
 B(-6.10,4.18,3.66,4.72,1.84,.13,brickRed,fired)
 B(-6.10,5.08,3.84,3.40,.06,.36,sillCol,stone)
 B(-6.10,4.19,4.28,4.86,1.94,.16,corniceCol,cornice)
 B(-6.10,4.15,4.44,3.68,1.16,.08,0x8b928e,roof)
 // 门廊屋顶镂空栏板（六方墩 + 扶手地袱 + 竖栏杆）
 for(let px of [-8.14,-7.28,-4.92,-4.06])B(px,4.86,4.44,.40,.36,.80,balustCol,stone)
 for(let px of [-8.14,-4.06])B(px,3.43,4.44,.40,.36,.80,balustCol,stone)
 B(-6.10,4.86,4.44,3.68,.24,.14,balustCol,stone)
 B(-6.10,4.86,5.06,4.48,.30,.12,balustCol,cornice)
 for(let s of duo){
  B(-6.10+s*2.04,4.15,4.44,.24,1.07,.14,balustCol,stone)
  B(-6.10+s*2.04,4.15,5.06,.28,1.07,.12,balustCol,cornice)
  for(let zf of [3.93,4.37])B(-6.10+s*2.04,zf,4.58,.18,.18,.48,balustCol,stone)
 }
 for(let bx of [-.66,-.22,.22,.66])B(-6.10+bx,4.86,4.58,.18,.18,.48,balustCol,stone)
 // 门廊内退凹双开木门与拱形亮窗
 B(-6.10,3.29,.62,1.84,.14,2.66,woodCol)
 B(-6.10,3.35,.72,1.56,.06,2.42,glassCol,sash,.76)
 B(-6.10,3.36,.66,.12,.10,2.52,woodCol)
 B(-6.10,3.36,2.52,1.66,.10,.12,woodCol)
 B(-6.10,3.31,3.28,2.04,.16,.18,archRed,fired)

 // 6. 三层主楼正面老式拱窗（左凸2列×3层 + 右退楼梯间与中/右列）
 const fWinY=[1.36,5.10,8.94],fWinH=[2.08,2.02,1.92]
 for(let fl=0;fl<3;fl++){
  for(let [idx,wx] of [-14.35,-11.45].entries()){
   frontArchWin(wx,4.05,fWinY[fl],1.62,fWinH[fl],lit(idx,fl),true)
  }
  if(fl>0)frontArchWin(-6.10,3.25,fWinY[fl],1.36,fWinH[fl],lit(4,fl),true)
  frontArchWin(-2.98,3.25,fWinY[fl],1.12,fWinH[fl],lit(5,fl),true)
 }
 // 右退内角楼梯间错层窄拱窗
 frontArchWin(-8.94,3.25,6.20,.86,1.35,.64,false)
 frontArchWin(-8.94,3.25,9.65,.86,1.10,.52,false)

 // 7. 二层细长楼正面六开间老式拱窗
 for(let i=0;i<6;i++){
  let wx=-.35+i*3.40
  for(let fl=0;fl<2;fl++){
   frontArchWin(wx,2.36,fWinY[fl],1.36,fWinH[fl],lit(i+6,fl),true)
  }
 }

 // 8. 侧山墙与背面拱窗（保持360度历史完整度）
 for(let fl=0;fl<2;fl++)sideArchWin(18.30,.11,fWinY[fl],1.40,fWinH[fl],lit(12,fl),false)
 for(let [idx,wz] of [-2.25,1.05].entries()){
  sideArchWin(-2.15,wz,fWinY[2],1.20,fWinH[2],lit(idx+14,2),true)
 }
 for(let fl=0;fl<3;fl++){
  for(let [idx,wx] of [-14.35,-11.45,-7.60,-4.05].entries()){
   backArchWin(wx,-4.55,fWinY[fl],1.42,fWinH[fl],lit(idx+2,fl))
  }
 }
 for(let fl=0;fl<2;fl++){
  for(let i=0;i<5;i++){
   backArchWin(.45+i*3.85,-2.14,fWinY[fl],1.36,fWinH[fl],lit(i+9,fl))
  }
 }

 // 9. 白色落水管与檐口雨水斗
 for(let [px,pz,ph,bend] of [[-15.92,4.15,11.70,1],[-9.56,3.35,11.70,1],[-2.00,2.45,7.70,0],[18.18,2.45,7.70,0]]){
  B(px,pz,.20,.14,.14,ph,pipeCol)
  B(px,pz,.20+ph,.26,.22,.16,0xe2e4de,cornice)
  if(bend)B(px,pz+.09,.14,.14,.28,.12,pipeCol)
 }
 B(-9.70,-4.63,.20,.14,.14,11.70,pipeCol)

 // 10. 淡灰偏绿缓坡瓦顶（三层12.20+1.30=13.50，二层8.20+1.20=9.40）
 // 三层屋顶：左外廊、左凸段与右退段沿x=-16.10、-9.70无缝拼接，无穿插
 B(-17.33,-.56,12.14,2.46,8.54,.06,soffitCol,cornice)
 B(-12.90,-.26,12.14,6.40,9.14,.06,soffitCol,cornice)
 B(-5.94,-.66,12.14,7.52,8.34,.06,soffitCol,cornice)
 for(let i=0;i<5;i++){
  let y=12.20+i*.236,c=tint(roofTile,1+i*.026)
  // 左外廊缓坡段
  let vx0=-18.60+i*.56,vx1=-16.10,vz0=-4.87+i*.74,vz1=3.75-i*.76
  B((vx0+vx1)*.5,(vz0+vz1)*.5,y,vx1-vx0,vz1-vz0,.236,c,pantile,0)
  // 左凸主楼缓坡段
  let lz0=-4.87+i*.74,lz1=4.35-i*.88
  B(-12.90,(lz0+lz1)*.5,y,6.40,lz1-lz0,.236,c,pantile,0)
  // 右退主楼缓坡段
  let rx1=-2.15-i*.62,rz0=-4.87+i*.74,rz1=3.55-i*.72
  B((-9.70+rx1)*.5,(rz0+rz1)*.5,y,rx1+9.70,rz1-rz0,.236,c,pantile,0)
 }
 B(-10.45,-.56,13.38,10.90,.92,.12,roofRidge,roof)

 // 二层细长楼缓坡瓦顶（左端齐平接入三层东墙，右端收歇山/四坡）
 B(8.205,.11,8.14,20.71,4.98,.06,soffitCol,cornice)
 for(let i=0;i<5;i++){
  let y=8.20+i*.216,c=tint(roofTile,1+i*.026)
  let x0=-2.15,x1=18.60-i*.48,z0=-2.42+i*.44,z1=2.64-i*.44
  B((x0+x1)*.5,(z0+z1)*.5,y,x1-x0,z1-z0,.216,c,pantile,0)
 }
 B(7.125,.11,9.28,18.55,.72,.12,roofRidge,roof)
}

// 苏州大学本部东吴门西侧：日新楼（两层带第三层阁楼的早期西式青砖红饰住宅，全局朝向 +x东/-x西/-z北/+z南）
function riXinVilla(){
 const wallCol=0xc6d0d5,plinthCol=0x8a959d,pilasterCol=0xd8dfe2
 const redBrick=0xa85245,redBrickDark=0x8e4237
 const tileBase=0x8cb3a3,mintRoof=0x95bcb0,mintWall=0xb5ccc4
 const ridgeGrey=0x9b9a92,eaveCoping=0xa8a69d,whiteTrim=0xf0f2ee,sillCol=0xe3e5df
 const winGlass=0x45606e,winDeep=0x334d5b,doorWood=0x4c3a31,stepStone=0xc9c6bd

 // 地面树障覆盖：严格贴合地图L形+西侧凸窗轮廓，保留西北内凹角
 cover(3.61,-0.158,14.10,19.764)
 cover(-6.299,2.4595,5.718,14.529)
 cover(-9.981,0.2585,1.646,4.443)

 // 轴对齐实心体辅助
 const R=(x0,x1,z0,z1,y,h,c,k=0,v=0)=>B((x0+x1)*.5,(z0+z1)*.5,y,x1-x0,z1-z0,h,c,k,v)

 // 红砖浅拱窗眉+白石窗台+浅铝格栅窗（局部坐标 +z 朝外）
 function archWin(w,h,y,v=.35){
  B(0,.02,y,w,.16,h,winGlass,sash,v)
  B(0,.08,y-.13,w+.24,.22,.13,sillCol,stone)
  B(0,.07,y+h,w+.28,.20,.14,redBrick,fired)
  B(0,.07,y+h+.14,w*.72,.20,.13,redBrickDark,fired)
 }

 // 白色落水管（局部坐标 +z 朝外）
 function downspout(x,z,ang,h=8.68){
  at(x,z,ang,()=>{
   B(0,.10,0,.13,.13,h,whiteTrim,cornice)
   B(0,.14,h-.22,.22,.22,.22,whiteTrim,cornice)
  })
 }

 // 屋面三角老虎窗（+z 朝外，后缘深插坡面无孔洞）
 function dormer(x,z,ang,w,depth,vLit){
  at(x,z,ang,()=>{
   B(0,-depth*.5,9.02,w,depth,1.56,mintWall,stone)
   B(0,.04,9.34,w*.54,.18,1.06,winGlass,sash,vLit)
   B(0,.10,9.22,w*.62,.22,.12,whiteTrim,cornice)
   B(0,.18,10.52,w+.62,.34,.14,whiteTrim,cornice)
   for(let i=0;i<3;i++){
    let rw=(w+.74)*(1-i*.31),rd=depth+.48+i*.38,rz=-rd*.5+.30
    B(0,rz,10.60+i*.42,rw,rd,.44,tint(mintRoof,1+i*.02),pantile,1)
   }
   B(0,-(depth+1.26)*.5+.32,11.84,.44,depth+1.26,.20,ridgeGrey,roof)
  })
 }

 // 1. 一层主体墙体（y=0..4.58，内收东门、南门廊与北门廊，门廊台阶均含于占地内）
 R(-3.44,10.00,-8.80,8.30,0,4.58,wallCol,fired)
 R(10.00,10.66,-10.04,4.75,0,4.58,wallCol,fired)
 R(10.00,10.66,6.45,9.724,0,4.58,wallCol,fired)
 R(10.00,10.66,4.75,6.45,3.50,1.08,wallCol,fired)
 R(-3.44,1.80,-10.04,-8.80,0,4.58,wallCol,fired)
 R(5.40,10.00,-10.04,-8.80,0,4.58,wallCol,fired)
 R(1.80,5.40,-10.04,-8.80,3.65,.93,wallCol,fired)
 R(-3.44,-1.75,8.30,9.724,0,4.58,wallCol,fired)
 R(3.25,10.00,8.30,9.724,0,4.58,wallCol,fired)
 R(-1.75,3.25,8.30,9.724,3.72,.86,wallCol,fired)
 R(-9.158,-3.44,-4.805,9.724,0,4.58,wallCol,fired)
 R(-10.804,-9.158,-1.963,2.48,0,4.58,wallCol,fired)

 // 2. 二层主体墙体（y=4.58..9.00，临街屋檐9米）与层间浅线脚
 R(-3.44,10.66,-10.04,9.724,4.58,4.42,wallCol,fired)
 R(-9.158,-3.44,-4.805,9.724,4.58,4.42,wallCol,fired)
 R(-10.804,-9.158,-1.963,2.48,4.58,4.42,wallCol,fired)
 // 东/南/西立面二层微凸檐下压带
 R(10.64,10.72,-10.06,9.74,8.42,.16,pilasterCol,stone)
 R(-9.18,10.64,9.70,9.78,8.42,.16,pilasterCol,stone)
 R(-3.46,10.64,-10.10,-10.02,8.42,.16,pilasterCol,stone)

 // 3. 绕楼灰石勒脚（y=0..0.82）与贯通红砖腰线（y=0.82..1.08，门洞处自然断开）
 const bands=[
  [10.64,10.72,-10.08,4.75],
  [10.64,10.72,6.45,9.764],
  [-3.50,1.80,-10.10,-10.02],
  [5.40,10.64,-10.10,-10.02],
  [-9.218,-1.75,9.704,9.784],
  [3.25,10.64,9.704,9.784],
  [-3.50,-3.42,-10.02,-4.865],
  [-9.218,-3.42,-4.865,-4.785],
  [-9.218,-9.138,-4.785,-1.963],
  [-9.218,-9.138,2.48,9.704],
  [-10.864,-9.218,-2.023,2.54]
 ]
 for(let [x0,x1,z0,z1] of bands){
  R(x0,x1,z0,z1,0,.82,plinthCol,stone)
  R(x0,x1,z0,z1,.82,.26,redBrick,fired)
 }

 // 4. 第三层阁楼相交浅绿瓦坡顶（8级像素台阶，最高脊12.92米，无孔洞无闪烁）
 const stepsN=8,stepH=3.66/stepsN
 for(let i=0;i<stepsN;i++){
  let inset=(i/(stepsN-1))*7.12,y=9.00+i*stepH
  let cTile=tint(tileBase,1+i*.016)
  // 东侧南北向主坡顶（东西方向落水 v=1）
  R(-4.02+inset,11.34-inset,-10.72+inset,10.404-inset,y,stepH+.02,cTile,pantile,1)
  // 西南东西向翼屋顶（南北方向落水 v=0，与主坡顶无缝对接成L形屋谷）
  R(-9.838+inset,-4.02+inset,-5.385+inset,10.404-inset,y,stepH+.02,cTile,pantile,0)
 }
 // 暖灰台阶状相交屋脊（顶高严格 12.92m）
 R(3.26,4.06,-3.72,3.40,12.66,.26,ridgeGrey,roof)
 R(-2.84,3.26,2.11,2.91,12.64,.26,ridgeGrey,roof)
 // 主屋脊端头垂脊压帽点缀（外接端头无共面重叠）
 for(let rz of [-3.82,3.50])B(3.66,rz,12.66,.88,.20,.26,eaveCoping,roof)

 // 5. 檐口暖灰压边、东面薄荷灰绿出挑小坡顶与四面白色挑檐椽子（外挑均 <= 0.76 <= 0.82）
 // 东立面南段（门房以南）薄荷灰绿出挑小坡顶与滴水檐压
 R(10.66,11.42,-5.10,10.42,8.68,.30,mintRoof,pantile,1)
 R(11.36,11.44,-5.12,10.44,8.64,.16,eaveCoping,cornice)
 // 东立面北端（紧邻门房上方）平齐盒檐
 R(10.66,11.34,-10.72,-5.10,8.80,.20,eaveCoping,cornice)
 R(10.66,11.24,-10.66,-5.10,8.68,.12,whiteTrim,cornice)
 // 南/北/西及西北凹角暖灰檐压（顶面齐平 y=9.00 且与东檐无重叠）
 R(-9.85,10.66,10.34,10.44,8.82,.18,eaveCoping,cornice)
 R(-4.04,10.66,-10.74,-10.64,8.82,.18,eaveCoping,cornice)
 R(-9.86,-9.76,-5.40,10.34,8.82,.18,eaveCoping,cornice)
 R(-4.04,-3.94,-10.64,-5.36,8.82,.18,eaveCoping,cornice)
 R(-9.76,-4.04,-5.40,-5.30,8.82,.18,eaveCoping,cornice)

 // 白色挑檐椽子（东立面重点细化，南/北/西呼应）
 for(let i=0;i<12;i++)B(11.01,-4.75+i*1.32,8.50,.70,.16,.18,whiteTrim,cornice)
 for(let i=0;i<10;i++)B(-8.65+i*2.06,10.02,8.68,.16,.66,.16,whiteTrim,cornice)
 for(let i=0;i<6;i++)B(-2.75+i*2.52,-10.35,8.68,.16,.64,.16,whiteTrim,cornice)
 for(let i=0;i<6;i++)B(-9.48,-4.15+i*2.62,8.68,.64,.16,.16,whiteTrim,cornice)

 // 6. 西侧双层凸窗相交小坡顶（无缝插入西主屋面）
 for(let j=0;j<5;j++){
  let dBay=5.52*(1-j*.19),xEast=-8.60+j*.95
  R(-11.344,xEast,.2585-dBay*.5,.2585+dBay*.5,8.98+j*.46,.48,tint(tileBase,1+j*.02),pantile,0)
 }
 R(-10.804,-9.158,-1.72,2.24,9.00,.62,wallCol,fired)
 R(-10.804,-9.158,-1.18,1.70,9.62,.62,wallCol,fired)
 R(-10.804,-9.158,-.64,1.16,10.24,.56,wallCol,fired)
 B(-10.84,.2585,9.56,.12,.92,.72,0x556269,screenWall)
 R(-11.38,-4.72,.04,.48,11.24,.22,ridgeGrey,roof)

 // 7. 四座屋面三角老虎窗（东侧两座呼应实拍，南/北各一座对位入口）
 dormer(10.20,-1.60,H,3.4,3.8,.52)
 dormer(10.20,5.40,H,3.2,3.8,.38)
 dormer(.75,9.25,0,3.6,3.8,.60)
 dormer(3.60,-9.55,PI,3.2,3.6,.34)

 // 8. 阁楼砖烟囱（位于西中坡面，高度低于主屋脊12.92m）
 B(-2.15,-.35,10.55,1.08,1.08,1.82,redBrick,fired)
 B(-2.15,-.35,12.22,1.24,1.24,.18,redBrickDark,fired)
 B(-2.15,-.35,12.40,1.32,1.32,.14,sillCol,roof)

 // 9. 东立面（临东吴门完整长墙 x=+10.66，含圆形红砖套窗、细长三格高窗、门与雨篷、空调、落水管）
 // 9a. 关键圆形窗（z=-1.60，红砖圆形窗套+白色十字格栅）与正上方细长三格高窗
 at(10.66,-1.60,H,()=>{
  let cy=2.28
  B(0,.04,cy-.48,.96,.12,.96,winDeep,pane,.36)
  B(0,.12,cy-.44,.08,.06,.88,whiteTrim,cornice)
  B(0,.13,cy-.04,.88,.06,.08,whiteTrim,cornice)
  B(0,.08,cy+.44,.68,.22,.22,redBrick,fired)
  B(0,.08,cy-.66,.68,.22,.22,redBrick,fired)
  for(let s of duo)B(s*.55,.08,cy-.34,.22,.22,.68,redBrick,fired)
  for(let s of duo)for(let t of duo)B(s*.43,.07,cy+t*.43-.11,.24,.20,.22,redBrickDark,fired)

  // 上方细长三格高窗（红砖叠涩窗台+白色三格竖框+红砖浅拱眉）
  B(0,.07,3.44,.96,.20,.12,redBrickDark,fired)
  B(0,.10,3.56,1.24,.26,.12,redBrick,fired)
  B(0,.03,3.68,1.04,.14,2.30,winDeep,pane,.56)
  for(let s of duo)B(s*.17,.12,3.68,.07,.06,2.30,whiteTrim,cornice)
  for(let s of duo)B(s*.50,.12,3.68,.08,.08,2.30,whiteTrim,cornice)
  B(0,.13,4.82,1.00,.06,.08,whiteTrim,cornice)
  B(0,.07,5.98,1.28,.20,.14,redBrick,fired)
  B(0,.07,6.12,.86,.20,.12,redBrickDark,fired)
 })

 // 9b. 东立面各开间红砖浅拱白格栅窗（北端近门房段不设外挑构件）
 const eastWins=[
  [-7.75,1.56,1.88,2.22,.28],[-7.75,5.48,1.88,2.18,.64],
  [-3.85,1.56,1.16,2.22,.22],[-3.85,5.48,1.56,2.18,.48],
  [1.45,1.56,1.94,2.24,.72],[1.45,5.48,1.94,2.18,.35],
  [5.60,5.48,1.94,2.18,.58],
  [8.20,1.56,1.42,2.22,.30],[8.20,5.48,1.42,2.18,.44]
 ]
 for(let [wz,wy,ww,wh,wv] of eastWins)at(10.66,wz,H,()=>archWin(ww,wh,wy,wv))

 // 9c. 东立面内凹入口门与出挑雨篷（z=5.60，踏步内收于 x<=10.66）
 at(10.66,5.60,H,()=>{
  for(let s of duo)B(s*.94,-.08,0,.28,.76,3.56,pilasterCol,stone)
  B(0,-.26,0,1.66,.52,.18,stepStone,stone)
  B(0,-.48,.18,1.66,.36,.16,stepStone,stone)
  B(0,-.58,.34,1.54,.16,2.46,doorWood)
  B(0,-.50,1.38,1.18,.08,1.12,winDeep,pane,.68)
  B(0,-.52,2.88,1.56,.14,.56,winGlass,sash,.78)
  // 出挑雨篷与两侧托架（外挑至 x=11.30 <= 11.48）
  B(0,.28,3.44,2.46,.76,.16,eaveCoping,cornice)
  B(0,.28,3.60,2.52,.80,.14,mintRoof,roof)
  B(0,.62,3.40,2.52,.10,.14,redBrick,fired)
  for(let s of duo)B(s*1.04,.24,3.12,.14,.52,.32,pilasterCol,stone)
 })

 // 9d. 东立面落水管、空调外机、地下室通风口与转角壁柱
 downspout(10.66,-9.68,H,8.68)
 downspout(10.66,-5.60,H,8.68)
 downspout(10.66,9.34,H,8.68)
 at(10.66,-4.25,H,()=>{
  B(0,.28,1.14,.92,.44,.64,0xeeece4,condenser)
  B(0,.24,1.06,.98,.48,.08,0x52585e)
 })
 at(10.66,-2.75,H,()=>{
  B(0,.28,4.68,.92,.44,.64,0xeeece4,condenser)
  B(0,.24,4.60,.98,.48,.08,0x52585e)
 })
 for(let vz of [1.45,8.20])B(10.71,vz,.24,.10,.76,.40,0x2e353b,screenWall)
 for(let pz of [-9.94,9.62])B(10.66,pz,1.08,.22,.26,7.34,pilasterCol,stone)

 // 10. 南立面（z=+9.724，推定南主门廊内凹+二层三联亮窗+左右对称红砖拱窗）
 at(.75,9.724,0,()=>{
  // 三级内收花岗岩踏步（全含在 z<=9.724 内，无重叠）
  B(0,-.20,0,4.94,.40,.18,stepStone,stone)
  B(0,-.60,0,4.94,.40,.36,stepStone,stone)
  B(0,-1.11,0,4.94,.62,.54,stepStone,stone)
  // 门廊四柱、门楣与吊顶
  for(let px of [-2.32,-.95,.95,2.32])B(px,-.22,.18,.34,.36,3.56,pilasterCol,stone)
  B(0,-.22,3.62,5.12,.42,.26,pilasterCol,cornice)
  B(0,-.04,3.88,5.16,.14,.18,redBrick,fired)
  B(0,-.90,3.66,4.96,.94,.06,0xd6dbd9,cornice)
  // 门廊内双开木玻门、两侧亮窗与暖色门灯
  B(0,-1.36,.54,1.96,.18,2.52,doorWood)
  B(0,-1.28,1.52,1.56,.08,1.24,winDeep,pane,.74)
  for(let s of duo)B(s*1.58,-1.32,1.10,.92,.16,1.96,winGlass,sash,.52)
  B(0,-1.32,3.06,3.88,.16,.54,winGlass,sash,.82)
  B(0,-.62,3.62,.34,.34,.08,0xffe8a6,bulb,.9)

  // 二层门廊正上方三联大窗
  B(0,.02,5.42,3.72,.16,2.24,winGlass,sash,.66)
  for(let s of duo)B(s*.62,.10,5.42,.10,.08,2.24,whiteTrim,cornice)
  B(0,.08,5.28,3.98,.24,.14,sillCol,stone)
  B(0,.07,7.66,4.02,.20,.14,redBrick,fired)
  B(0,.07,7.80,3.20,.20,.13,redBrickDark,fired)
 })
 for(let sx of [-6.85,-3.85,5.55,8.35]){
  at(sx,9.724,0,()=>{
   archWin(1.74,2.22,1.56,sx>0?.42:.26)
   archWin(1.74,2.18,5.48,sx>0?.58:.46)
  })
 }
 downspout(-8.95,9.724,0,8.68)
 B(-6.85,9.77,.24,.76,.10,.40,0x2e353b,screenWall)

 // 11. 北立面（z=-10.04，推定北入口内凹门廊）与西北内凹角（完整保留）
 at(3.60,-10.04,PI,()=>{
  B(0,-.24,0,3.54,.48,.20,stepStone,stone)
  B(0,-.85,0,3.54,.74,.40,stepStone,stone)
  for(let s of duo)B(s*1.64,-.22,.20,.34,.38,3.36,pilasterCol,stone)
  B(0,-.20,3.50,3.70,.42,.24,pilasterCol,cornice)
  B(0,.02,3.56,3.74,.14,.18,redBrick,fired)
  // 北入口挑檐小雨棚（外挑 0.62 <= 0.82）
  B(0,.28,3.74,4.02,.68,.14,eaveCoping,cornice)
  B(0,.28,3.88,4.08,.72,.14,mintRoof,roof)
  B(0,-1.18,.40,1.84,.18,2.48,doorWood)
  B(0,-1.10,1.42,1.42,.08,1.16,winDeep,pane,.62)
  B(0,-1.14,2.92,2.46,.16,.52,winGlass,sash,.74)
  B(0,-.56,3.54,.30,.30,.08,0xffe8a6,bulb,.85)
  // 二层北入口上方窗
  archWin(2.10,2.18,5.48,.48)
 })
 for(let nx of [-.85,7.95]){
  at(nx,-10.04,PI,()=>{
   archWin(1.76,2.22,1.56,nx>0?.32:.20)
   archWin(1.76,2.18,5.48,nx>0?.52:.38)
  })
 }
 // 西北内凹角两面内墙窗、落水管与空调外机
 at(-3.44,-7.35,-H,()=>{
  archWin(1.66,2.22,1.56,.24)
  archWin(1.66,2.18,5.48,.44)
 })
 at(-6.30,-4.805,PI,()=>{
  archWin(1.66,2.22,1.56,.28)
  archWin(1.66,2.18,5.48,.50)
 })
 downspout(-3.44,-4.98,-H,8.68)
 at(-3.44,-5.95,-H,()=>{
  B(0,.28,4.68,.90,.44,.62,0xeeece4,condenser)
  B(0,.24,4.60,.96,.48,.08,0x52585e)
 })

 // 12. 西立面（x=-9.158）与西侧双层凸窗体量（x=-10.804）
 at(-10.804,.2585,-H,()=>{
  archWin(2.42,2.22,1.56,.46)
  B(0,.10,1.56,.10,.08,2.22,whiteTrim,cornice)
  archWin(2.42,2.18,5.48,.62)
  B(0,.10,5.48,.10,.08,2.18,whiteTrim,cornice)
 })
 // 凸窗南北两侧窄窗
 for(let [cz,ca] of [[-1.963,PI],[2.48,0]]){
  at(-9.98,cz,ca,()=>{
   for(let wy of [1.56,5.48]){
    B(0,.02,wy,.78,.16,2.16,winGlass,sash,.34)
    B(0,.08,wy-.12,.96,.20,.12,sillCol,stone)
    B(0,.07,wy+2.16,.98,.18,.14,redBrick,fired)
   }
  })
 }
 // 西主墙南北段红砖拱窗与落水管
 for(let wz of [-3.40,4.65,7.75]){
  at(-9.158,wz,-H,()=>{
   archWin(1.62,2.22,1.56,wz>0?.36:.22)
   archWin(1.62,2.18,5.48,wz>0?.54:.40)
  })
 }
 downspout(-9.158,-4.55,-H,8.68)
}

// 冬瑞楼（1920年代东吴旧宅，世界坐标：+x东、-x西临林荫道、-z北临红楼、+z南）
function winterVilla(){
 const wallMain=0x8b8882,wallShade=0x7c7974,plinthCol=0x726f6a,stoneTrim=0xd2cabd
 const beltCol=0xb8b1a4,sillCol=0xe7e1d3,archCol=0xa84c3c,archDark=0x8f3e30
 const tileBase=0xb54e3e,ridgeCol=0xc6604d,gutterCol=0xd9d1c1,soffitCol=0xbab2a2
 const winCol=0x39505d,doorDark=0x251c18,recessCol=0x16191d,chimBrick=0x827a73
 const vineDark=0x9ca88b,vineMid=0xd3dbb5,vineLight=0xf1f2d9

 // 地面覆盖以排除树木，保留西侧林荫道与北东凹口通行空间
 cover(-1.43,1.664,11.70,13.592)
 cover(-4.13,-6.856,6.30,3.448)
 cover(6.045,1.535,3.25,4.49)
 cover(-8.89,-2.92,3.22,3.92)

 // 按精确10点轮廓绘制无重叠水平层（勒脚、压顶、腰线）
 function polyLayer(y,h,e,c,k){
  B(-1.43,1.664,y,11.70+2*e,13.592+2*e,h,c,k)
  B(-4.13,-6.856-e,y,6.30+2*e,3.448,h,c,k)
  B(6.045+e,1.535,y,3.25,4.49+2*e,h,c,k)
 }

 // 红砖分段拱窗 + 白窗下石条 + 浅铝窗棂（4盒/窗）
 function win(x,z,y,w,h,ang,lit){
  at(x,z,ang,()=>{
   B(0,.02,y+.14,w,.08,h,winCol,sash,lit)
   B(0,.09,y,w+.24,.22,.14,sillCol,cornice)
   B(0,.07,y+.14+h,w+.28,.18,.17,archCol,fired)
   B(0,.08,y+.31+h,w*.72,.20,.13,archDark,fired)
  })
 }

 // 老虎窗（嵌入坡屋面，带红瓦小坡顶与米色封檐）
 function dormer(cx,cz,y,dir,lit){
  at(cx,cz,dir,()=>{
   B(0,-.55,y,1.76,2.10,1.46,wallShade,fired)
   B(0,.52,y+.30,1.08,.08,.96,winCol,sash,lit)
   B(0,.57,y+.18,1.26,.18,.12,sillCol,cornice)
   B(0,.62,y+1.40,1.98,.20,.14,gutterCol,cornice)
   for(let i=0;i<3;i++){
    let dw=2.16-i*.56,dd=2.65+i*.32
    B(0,-.58-i*.14,y+1.46+i*.20,dw,dd,.22,tint(tileBase,.97+i*.05),pantile,1)
   }
   B(0,-.95,y+2.06,.42,3.45,.16,ridgeCol,roof)
  })
 }

 // 突出砖砌烟囱（灰砖身、红砖颈带、石压顶与烟道口）
 function stack(x,z,y0,h){
  B(x,z,y0,1.04,.92,h-.46,chimBrick,fired)
  B(x,z,y0+h-.68,1.12,1.00,.18,archCol,fired)
  B(x,z,y0+h-.46,1.26,1.14,.22,stoneTrim,cornice)
  B(x,z,y0+h-.24,.82,.70,.24,0x514d4a,stone)
 }

 // 1. 石砌勒脚、水平压顶、主体灰砖墙与二层腰线
 polyLayer(0,.85,.06,plinthCol,stone)
 polyLayer(.85,.13,.09,stoneTrim,cornice)
 polyLayer(4.60,.16,.07,beltCol,cornice)

 // 四段不规则灰砖主墙（配合高低檐口：北中8.65、南8.35、西北8.50、东凸室8.05）
 B(-1.43,-.676,.85,11.70,8.912,7.80,wallMain,fired)
 B(-1.43,6.12,.85,11.70,4.68,7.50,wallMain,fired)
 B(-4.13,-6.856,.85,6.30,3.448,7.65,wallMain,fired)
 B(6.045,1.535,.85,3.25,4.49,7.20,wallShade,fired)

 // 檐下浅灰挑檐板底
 B(-1.43,-.676,8.48,12.46,9.68,.17,soffitCol,cornice)
 B(-1.43,6.36,8.18,12.42,5.12,.17,soffitCol,cornice)
 B(-4.13,-7.08,8.33,7.06,3.88,.17,soffitCol,cornice)
 B(6.24,1.535,7.88,3.66,5.24,.17,soffitCol,cornice)

 // 2. 四向红砖拱窗（一层窗台1.65，二层随各段檐口微调）
 // 西立面（x=-7.28，朝西-x临林荫道）
 win(-7.28,-6.85,1.65,1.35,1.92,-H,.26)
 win(-7.28,-6.85,5.42,1.35,1.82,-H,.62)
 win(-7.28,-2.92,5.45,1.62,1.86,-H,.74)
 win(-7.28,.95,1.65,1.40,1.92,-H,.58)
 win(-7.28,.95,5.45,1.40,1.84,-H,.34)
 win(-7.28,4.88,1.65,1.35,1.90,-H,.42)
 win(-7.28,4.88,5.32,1.35,1.72,-H,.68)
 win(-7.28,7.05,1.65,1.35,1.90,-H,.18)
 win(-7.28,7.05,5.32,1.35,1.72,-H,.52)

 // 南立面（z=+8.46，朝南+z）
 const southXs=[-5.40,-2.75,-.10,2.55]
 for(let i=0;i<southXs.length;i++){
  win(southXs[i],8.46,1.65,1.36,1.90,0,.22+i*.18)
  win(southXs[i],8.46,5.32,1.36,1.72,0,.72-i*.15)
 }

 // 北立面（-z，临红楼）
 for(let i=0;i<2;i++){
  let nx=i?-2.80:-5.45
  win(nx,-8.58,1.65,1.35,1.90,PI,.30+i*.25)
  win(nx,-8.58,5.40,1.35,1.80,PI,.64-i*.20)
 }
 win(-.98,-6.85,1.65,1.12,1.86,H,.36)
 win(-.98,-6.85,5.40,1.12,1.76,H,.54)
 win(2.85,-5.132,1.65,1.36,1.92,PI,.46)
 win(2.85,-5.132,5.45,1.36,1.84,PI,.28)
 win(.72,-5.132,5.45,1.32,1.84,PI,.66)
 // 北凹口一层后门与两级石踏步
 at(.72,-5.132,PI,()=>{
  B(0,.03,.85,1.32,.10,2.45,recessCol)
  B(0,.07,.85,1.12,.08,2.30,doorDark)
  B(0,.08,3.30,1.58,.18,.22,archCol,fired)
  B(0,.42,0,1.76,.84,.54,0xc2bbb0,stone)
  B(0,.94,0,1.84,.36,.26,0xb9b2a7,stone)
 })

 // 东立面（+x，含东凸室三面）
 win(4.42,-2.92,1.65,1.42,1.92,H,.48)
 win(4.42,-2.92,5.45,1.42,1.84,H,.24)
 win(7.67,.42,1.65,1.25,1.88,H,.62)
 win(7.67,.42,5.15,1.25,1.64,H,.38)
 win(7.67,2.65,1.65,1.25,1.88,H,.28)
 win(7.67,2.65,5.15,1.25,1.64,H,.74)
 win(6.05,-.71,1.65,1.04,1.84,PI,.40)
 win(6.05,-.71,5.15,1.04,1.60,PI,.56)
 win(6.05,3.78,1.65,1.04,1.84,0,.32)
 win(6.05,3.78,5.15,1.04,1.60,0,.64)
 win(4.42,6.12,1.65,1.42,1.90,H,.54)
 win(4.42,6.12,5.32,1.42,1.72,H,.30)

 // 3. 西面靠北侧入户门廊与可通行五级石台阶（最西至x=-10.50）
 at(-7.28,-2.92,-H,()=>{
  // 5级宽石台阶（宽2.56，级高0.17，含门口平台）
  for(let j=0;j<4;j++){
   let sh=.17*(j+1),sz=3.04-j*.35
   B(0,sz,0,2.56,.37,sh,j%2?0xbfb8ab:0xc7c0b3,stone)
  }
  B(0,.91,0,3.56,1.82,.85,0xc8c1b4,stone)
  B(0,1.80,.78,3.62,.14,.09,stoneTrim,cornice)

  // 台阶两侧实心低矮石护墙（随踏步逐级抬升，带浅色石压顶）
  for(let s of duo){
   let px=s*1.46
   B(px,2.98,0,.44,.44,.76,0x938d83,stone)
   B(px,2.98,.76,.50,.50,.10,stoneTrim,cornice)
   for(let j=0;j<3;j++){
    let wh=.78+j*.22,wz=2.58-j*.46
    B(px,wz,0,.36,.48,wh,0x9c968c,stone)
    B(px,wz,wh,.42,.50,.10,stoneTrim,cornice)
   }
  }

  // 门廊两侧砖柱墙与深黑色凹进门洞
  for(let s of duo)B(s*1.46,.72,.85,.44,1.44,3.18,wallMain,fired)
  B(0,.08,.85,2.48,.16,3.06,recessCol)
  B(0,.16,.85,1.68,.12,2.42,doorDark)
  B(0,.18,3.27,1.68,.10,.56,0x2f4450,sash,.72)
  B(0,.22,3.18,1.82,.14,.11,0x493d35)
  B(0,1.32,3.78,3.36,.44,.32,0x8c877f,stone)
  for(let s of duo)B(s*1.12,1.22,.85,.24,.26,2.95,0xa8a298,stone)

  // 门廊藤架木梁与朱红小坡檐
  B(0,1.68,4.02,3.72,.20,.16,0x523b2c)
  for(let rx of [-1.45,-.48,.48,1.45])B(rx,.96,4.06,.14,1.82,.14,0x523b2c)
  for(let i=0;i<3;i++){
   let pz=.96-i*.28,pd=1.92-i*.54
   B(0,pz,4.18+i*.25,3.88-i*.36,pd,.26,tint(tileBase,.95+i*.06),pantile,0)
  }
  B(0,1.94,4.10,3.94,.16,.18,gutterCol,cornice)
 })

 // 4. 多段交错朱红仿罗马筒瓦坡顶（主脊最高12.847，南段稍低11.98）
 // 主高屋顶（东西主脊，西侧四坡收拢，东侧起砖山墙，脊顶12.847）
 const n1=8,h1=3.917/n1
 for(let i=0;i<n1;i++){
  let t=i/n1,curD=9.83*(1-t*.90),wEdge=-7.74+t*3.30,eEdge=4.88
  B((wEdge+eEdge)*.5,-.676,8.65+i*h1,eEdge-wEdge,curD,h1+.02,tint(tileBase,.93+t*.14+(i%2)*.02),pantile,0)
 }
 B(.25,-.676,12.567,9.38,.68,.28,ridgeCol,roof)

 // 东侧主山墙砖三角、米色封檐与阁楼百叶窗
 for(let i=0;i<6;i++){
  let t=i/6,gd=8.912*(1-t*.86),gh=3.70/6
  B(4.20,-.676,8.65+i*gh,.44,gd,gh+.02,wallMain,fired)
  if(i<5){
   let rz=4.74-i*.86
   for(let s of duo)B(4.86,-.676+s*rz,8.74+i*.74,.18,.98,.24,gutterCol,cornice)
  }
 }
 B(4.86,-.676,12.34,.18,1.16,.24,gutterCol,cornice)
 B(4.56,-.676,8.54,.36,9.76,.18,gutterCol,cornice)
 B(4.46,-.676,10.35,.14,.92,1.04,0x3a4752,screenWall)
 B(4.50,-.676,10.25,.20,1.10,.11,sillCol,cornice)
 B(4.48,-.676,11.39,.18,1.12,.16,archCol,fired)

 // 南段稍低交接屋顶（南北脊，南端四坡，北端顺接入主高屋顶，脊顶11.98）
 const n2=7,h2=3.36/n2
 for(let i=0;i<n2;i++){
  let t=i/n2,curW=12.58*(1-t*.88),zMin=3.78-(i/6)*4.20,zMax=8.92-t*2.65
  B(-1.43,(zMin+zMax)*.5,8.35+i*h2,curW,zMax-zMin,h2+.02,tint(tileBase,.91+t*.13+(i%2)*.02),pantile,1)
 }
 B(-1.43,2.92,11.71,.66,6.84,.27,ridgeCol,roof)

 // 西北翼交接屋顶（南北脊，北端四坡，南端顺接入主高屋顶，脊顶11.66）
 const n3=6,h3=2.92/n3
 for(let i=0;i<n3;i++){
  let t=i/n3,curW=7.20*(1-t*.86),zMin=-9.03+t*2.15,zMax=-5.132+(i/5)*3.90
  B(-4.13,(zMin+zMax)*.5,8.50+i*h3,curW,zMax-zMin,h3+.02,tint(tileBase,.93+t*.12+(i%2)*.02),pantile,1)
 }
 B(-4.13,-3.92,11.42,.62,5.86,.24,ridgeCol,roof)

 // 东凸室低坡顶（东西脊，东端四坡，西端接入主东山墙，脊顶10.38）
 const n4=5,h4=2.10/n4
 for(let i=0;i<n4;i++){
  let t=i/n4,curD=5.37*(1-t*.85),xMin=4.42-(i/4)*1.20,xMax=8.11-t*1.95
  B((xMin+xMax)*.5,1.535,8.05+i*h4,xMax-xMin,curD,h4+.02,tint(tileBase,.92+t*.13+(i%2)*.02),pantile,0)
 }
 B(5.02,1.535,10.15,2.46,.58,.23,ridgeCol,roof)

 // 5. 四周米色檐沟与转角落水管
 // 主高段檐沟
 B(1.96,-5.61,8.54,5.96,.18,.22,gutterCol,cornice)
 B(-7.76,-.68,8.54,.18,9.02,.22,gutterCol,cornice)
 // 南低段檐沟
 B(-7.74,6.36,8.24,.18,5.16,.22,gutterCol,cornice)
 B(-1.43,8.94,8.24,12.76,.18,.22,gutterCol,cornice)
 B(4.88,6.36,8.24,.18,5.16,.22,gutterCol,cornice)
 // 西北翼檐沟
 B(-7.75,-7.08,8.39,.18,3.96,.22,gutterCol,cornice)
 B(-4.13,-9.05,8.39,7.38,.18,.22,gutterCol,cornice)
 B(-.51,-7.08,8.39,.18,3.96,.22,gutterCol,cornice)
 // 东凸室檐沟
 B(6.27,-1.17,7.94,3.74,.18,.22,gutterCol,cornice)
 B(8.13,1.535,7.94,.18,5.48,.22,gutterCol,cornice)
 B(6.27,4.24,7.94,3.74,.18,.22,gutterCol,cornice)
 // 四角落水管
 for(let [dx,dz,dh] of [[-7.36,8.52,8.24],[4.48,8.52,8.24],[-7.36,-8.64,8.39],[7.73,-0.76,7.94]]){
  B(dx,dz,.10,.14,.14,dh,0xbdb6a8,cornice)
 }

 // 6. 两个突出烟囱与两处老虎窗
 stack(2.65,-3.55,8.65,3.95)
 stack(-4.65,1.65,8.65,3.87)
 dormer(2.85,6.10,8.95,H,.54)
 dormer(-5.71,5.95,8.95,-H,.42)

 // 7. 西立面茂密爬藤与门廊藤架（参照实景，无地面树木）
 // 门廊顶部与两侧浓密藤冠，掩映黑色凹进门洞且不挡通行
 function ivyClump(vx,vz,vy,vw,vd,vh,vc){
  const n=ceil(vh/.94),val=vc===vineLight?.454:vc===vineMid?.298:.219
  for(let i=0;i<n;i++){
   const a=(vx+vz)*8.954+i*7.861,cc=cos(a),ss=sin(a)
   B(vx+ss*.095,vz+cc*.136,vy+i*vh/n,vw*(1+ss*.226),vd*(1+cc*.245),vh/n+.068+cc*.054,vc,leaf,val+ss*.06)
   if(n>1&&i%2===1)B(vx-vw*.382,vz+vd*.291,vy+(i-.318)*vh/n,.289,.373,.528,vineLight,leaf,val+.12)
  }
 }
 const porchVines=[
  [-9.08,-2.92,3.62,.58,3.96,.92,vineMid],
  [-8.96,-2.92,4.16,.78,3.52,.64,vineLight],
  [-8.42,-4.42,4.08,1.52,.78,.72,vineMid],
  [-8.42,-1.42,4.08,1.52,.78,.72,vineDark],
  [-9.14,-4.26,2.86,.56,.82,.96,vineDark],
  [-9.14,-1.58,2.92,.54,.78,.88,vineMid],
  [-9.18,-3.52,3.18,.44,.76,.62,vineLight],
  [-9.18,-2.32,3.26,.42,.74,.56,vineMid],
  [-8.76,-4.62,1.42,.76,.58,2.56,vineDark],
  [-8.16,-4.66,1.12,.92,.52,2.95,vineMid],
  [-8.72,-1.22,1.52,.72,.54,2.38,vineDark],
  [-8.06,-1.24,1.26,.86,.50,2.76,vineMid],
  [-7.54,-4.54,2.24,.56,.62,2.45,vineLight],
  [-7.54,-1.32,2.42,.54,.58,2.15,vineLight],
  [-8.52,-2.92,4.52,.92,2.68,.46,vineMid],
  [-7.78,-3.92,4.46,.82,1.12,.58,vineDark]
 ]
 for(let [vx,vz,vy,vw,vd,vh,vc] of porchVines)ivyClump(vx,vz,vy,vw,vd,vh,vc)

 // 西墙北段大片爬墙藤蔓（z=-8.5..-4.7，从墙根蔓至二层）
 const northWestVines=[
  [-7.44,-5.18,.30,.36,1.26,4.55,vineDark],
  [-7.52,-5.52,1.15,.44,1.18,3.75,vineMid],
  [-7.42,-6.08,.25,.32,1.02,5.65,vineDark],
  [-7.50,-6.22,2.85,.40,.92,3.12,vineLight],
  [-7.44,-7.58,.30,.36,1.12,4.85,vineDark],
  [-7.52,-7.95,1.25,.42,1.08,3.92,vineMid],
  [-7.44,-8.36,.40,.34,.68,5.85,vineMid],
  [-7.50,-8.12,4.15,.38,.96,2.42,vineLight],
  [-7.42,-5.35,4.65,.32,1.38,2.88,vineMid],
  [-7.48,-5.76,5.85,.36,.96,1.92,vineLight],
  [-7.40,-6.85,3.95,.26,1.58,1.32,vineMid],
  [-7.40,-6.85,.35,.28,1.42,1.22,vineDark],
  [-7.42,-4.78,.45,.34,.78,3.62,vineDark],
  [-7.48,-4.95,3.25,.38,.74,2.18,vineLight],
  [-6.86,-8.66,.40,1.12,.28,4.15,vineDark],
  [-6.62,-8.70,2.65,.96,.32,2.45,vineMid]
 ]
 for(let [vx,vz,vy,vw,vd,vh,vc] of northWestVines)ivyClump(vx,vz,vy,vw,vd,vh,vc)

 // 西墙南段与东南转角局部爬藤点缀
 const accentVines=[
  [-7.42,-.52,.35,.32,.96,3.45,vineDark],
  [-7.48,-.28,2.25,.36,.84,2.65,vineMid],
  [-7.40,2.35,.40,.30,1.28,4.15,vineDark],
  [-7.46,2.65,2.65,.36,1.12,2.55,vineMid],
  [-7.42,3.45,1.15,.30,.98,3.85,vineMid],
  [-7.46,3.68,3.85,.34,.92,2.15,vineLight],
  [-7.40,5.95,.45,.28,.86,2.95,vineDark],
  [-7.44,6.08,2.45,.32,.76,1.85,vineLight],
  [4.54,4.28,.40,.30,1.12,4.25,vineDark],
  [4.58,4.52,2.95,.34,.96,2.48,vineMid],
  [4.54,7.62,.45,.28,1.18,3.45,vineDark],
  [4.58,7.48,2.65,.32,.94,2.12,vineLight],
  [5.25,3.90,.40,1.22,.28,3.65,vineMid],
  [7.78,1.52,.45,.28,.96,3.15,vineDark]
 ]
 for(let [vx,vz,vy,vw,vd,vh,vc] of accentVines)ivyClump(vx,vz,vy,vw,vd,vh,vc)
}

// 天赐庄校区陶然亭（景海女师厚德亭）：开敞八角攒尖木亭
function taoRanPavilion(){
 const s8=sin(PI/8),c8=cos(PI/8)
 const rBase=2.778,hBase=.147,rCol=2.246,rFace=rCol*c8
 const woodDark=0x1b2821,woodCol=0x1f2d25,woodMid=0x26382e,woodHi=0x2f4438,jadeTrim=0x395241
 const baseCol=0xc8c3b7,soffitCol=0xede6d5,soffitShade=0xe6decb
 const roofDark=0x1d2b25,roofMid=0x24332c,ridgeCol=0x15201b

 // 地面树障覆盖（仅排树与柔和投影，不阻挡通行）
 cover(0,0,5.56,5.56,0,.72)

 // 局部辅助：以4个微错层矩形拼出严格正八边形实心体，避免共面闪烁
 function octSlab(y,r,h,col,kind){
  const w=2*r*s8,d=2*r*c8
  for(let k=0;k<4;k++){
   const eps=k*.003
   const dy=y>0?eps:0
   B(0,0,y+dy,w,d,h-eps-dy,col,kind,0,k*PI/4)
  }
 }

 // 局部辅助：以正交45度双盒叠出八瓣宝顶层，微错高防闪烁
 function octRing(y,size,h,col,kind){
  B(0,0,y,size,size,h,col,kind,0,0)
  B(0,0,y+.002,size,size,h-.004,col,kind,0,PI/4)
 }

 // 1. 压地八角石基（厚0.147、外接半径2.778，底部可走）
 octSlab(0,rBase,hBase,baseCol,stone)

 // 2. 八根乌黑偏松绿木柱、柱础与柱头斗拱装饰
 for(let i=0;i<8;i++){
  const ang=(i+.5)*PI/4
  at(sin(ang)*rCol,cos(ang)*rCol,ang,()=>{
   B(0,0,hBase,.27,.27,.14,0x2a352f,stone)
   B(0,0,.287,.21,.21,3.923,woodCol,0)
   // 柱头颈环与十字斗拱托座（位于梁底3.51以下紧贴柱身，不占通道）
   B(0,0,3.18,.27,.27,.08,woodMid,0)
   B(0,0,3.26,.318,.16,.11,woodHi,0)
   B(0,0,3.27,.16,.318,.09,woodMid,0)
   B(0,0,3.37,.36,.36,.14,woodDark,0)
  })
 }

 // 3. 八面立面结构：沿z/x四正方向留空贯通，四斜面设木凳与细栏杆（凳栏高1.13），高处通透格心与回纹花板
 for(let i=0;i<8;i++){
  const faceAng=i*PI/4
  const isBench=i%2===1
  const eps=(i%2)*.004
  at(sin(faceAng)*rFace,cos(faceAng)*rFace,faceAng,()=>{
   // 四斜面木凳与细栏杆
   if(isBench){
    B(0,-.02,hBase,1.50,.24,.09,woodDark,0)
    B(0,-.02,.237,1.48,.18,.243,woodCol,0)
    B(0,.085,.31,.72,.04,.09,jadeTrim,0)
    B(0,-.12,.48,1.50,.44,.075,woodMid,cornice)
    for(let s of duo)B(s*.62,-.26,hBase,.10,.14,.333,woodDark,0)
    for(let j=-3;j<=3;j++)B(j*.19,.03,.555,.055,.055,.495,woodCol,0)
    B(0,.03,1.05,1.50,.13,.08,woodMid,cornice)
   }

   // 上部梁底3.51：通透步步锦格心（3.51~3.93）与深色回纹花板（3.99~4.21）
   B(0,0,3.51,1.50,.14,.075,woodDark,0)
   for(let x of [-.38,0,.38])B(x,0,3.585,.048,.065,.345,woodCol,0)
   for(let s of duo){
    B(s*.565,0,3.77,.32,.055,.048,woodMid,0)
    B(s*.565,0,3.585,.044,.055,.185,woodMid,0)
    B(s*.19,0,3.68,.33,.055,.048,woodMid,0)
   }
   B(0,0,3.93,1.50,.16,.06,woodDark,0)
   B(0,-.01,3.99,1.50,.12,.22,0x17221c,0)
   B(0,.065,4.075,1.04,.035,.05,woodHi,0)
   for(let s of duo)B(s*.56,.065,4.02,.08,.035,.16,woodHi,0)
  })

  // 各面深出挑米白檐底与上覆弧面檐口（中央4.19~4.46，两侧微翘衔接角翼）
  at(0,0,faceAng,()=>{
   B(0,2.38,4.19+eps,1.16,.68,.10,soffitCol,0)
   B(0,2.39,4.29+eps,1.20,.72,.17,roofDark,roof)
   for(let s of duo){
    B(s*.73,2.38,4.27+eps,.42,.56,.11,soffitShade,0)
    B(s*.73,2.38,4.38+eps,.44,.58,.17,roofMid,roof)
   }
  })
 }

 // 4. 亭内米白顶棚封闭层与11层反宇凹面八角攒尖核心顶（4.34~6.075）
 octSlab(4.21,2.28,.14,soffitCol,0)
 const coneSteps=11
 for(let j=0;j<coneSteps;j++){
  const t=j/(coneSteps-1)
  const r=0.44+2.08*Math.pow(1-t,1.65)
  const y=4.34+j*.156
  const col=j%2?roofMid:roofDark
  octSlab(y,r,.175,col,roof)
 }

 // 5. 八条弧形垂脊、米白上翘檐角底与高挑飞角（挑角最高5.95、屋顶外接半径3.393）
 const ridgeSegs=[
  [.55,5.83,.23,.13,.24],
  [.76,5.54,.31,.135,.28],
  [1.05,5.25,.31,.14,.38],
  [1.40,4.99,.28,.145,.40],
  [1.80,4.74,.27,.15,.48],
  [2.25,4.56,.21,.155,.52],
  [2.74,4.65,.23,.16,.54],
  [3.08,4.86,.28,.14,.34],
  [3.23,5.12,.34,.12,.22],
  [3.315,5.44,.30,.10,.15],
  [3.353,5.72,.23,.08,.08]
 ]
 for(let i=0;i<8;i++){
  const colAng=(i+.5)*PI/4
  at(0,0,colAng,()=>{
   // 角部上翘三阶米白檐底
   B(0,2.47,4.30,.60,.54,.15,soffitCol,0)
   B(0,2.85,4.42,.56,.30,.15,soffitCol,0)
   B(0,3.04,4.56,.36,.24,.15,soffitShade,0)
   // 角部上翘三阶暗绿翼角屋面
   B(0,2.58,4.45,.68,.56,.21,roofDark,roof)
   B(0,2.90,4.57,.56,.36,.25,roofMid,roof)
   B(0,3.08,4.71,.36,.28,.29,roofDark,roof)
   // 沿角线贯通的弧形脊与飞翘挑角
   for(let [r,y,h,w,d] of ridgeSegs)B(0,r,y,w,d,h,ridgeCol,roof)
  })
 }

 // 6. 金色葫芦形宝顶与顶部细刹针（总高7.38）
 const gourdTiers=[
  [6.05,.10,.80,0xc7952c],
  [6.15,.09,.70,0xd6a536],
  [6.24,.08,.60,0xe0b242],
  [6.32,.12,.56,0xd4a234],
  [6.44,.12,.60,0xe4b848],
  [6.56,.10,.46,0xd4a234],
  [6.66,.10,.34,0xc08d28],
  [6.76,.16,.42,0xe6bb4d],
  [6.92,.12,.28,0xd9ad3e]
 ]
 for(let [y,h,sz,col] of gourdTiers)octRing(y,sz,h,col,cornice)
 B(0,0,7.04,.15,.15,.10,0xebc55a,cornice)
 // 顶部细宝刹针与十字饰件
 B(0,0,7.14,.044,.044,.24,0x222c27,0)
 B(0,0,7.24,.26,.030,.030,0x222c27,0)
 B(0,0,7.245,.030,.26,.020,0x222c27,0)
}

// 冬瑞楼临东吴路的圆窗和院前文保石碑。
function oldCampusStone(){
 at(-4.178,-8.602,PI,()=>{
  for(let j=0;j<11;j++){
   const v=(j-5)*.072,w=sqrt(max(.005,.43**2-v**2))
   B(0,.057,2.151+v,.108+2*w,.144,.077,0xb8553c,fired)
   B(0,.146,2.165+v*.813,1.612*w,.079,.067,0x283339)
  }
  B(0,.176,1.847,.064,.074,.686,0x534135)
  B(0,.18,2.137,.641,.086,.063,0x483833)
  B(0,.015,3.342,.932,.19,1.677,0x7c4330,fired)
  B(0,.126,3.411,.755,.072,1.516,0x374655,sash,.35)
  B(.981,.341,4.432,1.028,.765,.823,0xdad8cc,condenser)
  B(-2.442,.34,2.456,.997,.75,.825,0xe6e4d9,condenser)
  for(let j=0;j<3;j++)B(-2.457+j*.623,.123,2.764,.562,.086,.383,0xc2b8a7,stone)
 })
 at(-2.432,-14.562,PI,()=>{
  const granite=0xbbb0a1,light=0xd9d1bf
  B(0,0,.025,3.75,1.317,.22,granite,stone)
  B(0,0,.243,3.411,.962,.46,0xb3a699,stone)
  B(0,0,.701,3.611,1.102,.163,granite,cornice)
  B(0,0,.845,3.198,.558,1.695,light,stone)
  lettering(0,.303,1.548,'东吴大学旧址',2.806,.392,0x934130,false,false,true)
  lettering(0,.301,2.153,'全国重点文物保护单位',2.923,.191,0x864531)
  for(let s of duo)B(s*.628,.291,1.054,.877,.051,.103,0x9e9284)
 })
}

// 本部学术报告厅（图书馆南、红楼北，大门向西）
// 局部坐标系：+z 为西向正门，-x 为北向图书馆侧，+x 为南向红楼侧，-z 为东向背面
function dongWuLectureHall(){
 // 色板：灰青砖、窄横红砖腰线、红褐细砖雨篷、橙红坡屋顶、花岗岩踏步与深铜门框
 const brickMain=0x7c848b,brickFront=0x889098,brickShade=0x6d757d
 const redStripe=0xa25445,canopyBrick=0x9c5243
 const tileCol=0xc96e4b,ridgeCol=0xb85e3f
 const plinthCol=0x5b6168,stepCol=0xc6c3bc,cheekCol=0xd6d3cc,cheekCap=0xe2dfd8
 const copingCol=0xa8adb2,soffitCol=0xe5e3db
 const frameDark=0x3b2d26,doorGlass=0x2c4350,winGlass=0x314957,ventDark=0x3c434a

 // 局部辅助：沿 y 向上叠建像素化三角山墙及两侧可积雪压顶
 function brickGable(cx,cz,y0,w0,d,rise,steps,brickC,capH){
  const sh=rise/steps
  for(let i=0;i<steps;i++){
   const wi=w0*(1-i/steps),yi=y0+i*sh
   B(cx,cz,yi,wi,d,sh,brickC,fired)
   const edgeW=w0/(2*steps)+0.10
   for(let s of duo){
    B(cx+s*(wi*0.5-edgeW*0.25),cz,yi+sh-0.08,edgeW,d+0.04,0.10,copingCol,roof)
   }
  }
  B(cx,cz,y0+rise,max(0.36,w0/steps+0.08),d+0.04,capH,copingCol,roof)
 }

 // 局部辅助：沿 z 方向延伸的东西脊像素化橙红双坡屋顶（v=1 瓦垄顺坡向 ±x）
 function pitchedRoofZ(cx,z0,z1,y0,w0,rise,steps){
  const len=z1-z0,cz=(z0+z1)*0.5,sh=rise/steps
  for(let i=0;i<steps;i++){
   const a=i/steps,wi=w0*(1-a*0.86)
   const c=tint(tileCol,0.94+a*0.14+(i%2)*0.025)
   B(cx,cz,y0+i*sh,wi,len,sh,c,pantile,1)
  }
  B(cx,cz,y0+rise,0.68,len,0.14,ridgeCol,roof)
 }

 // 地面树障覆盖：主楼主体 + 前门左偏7级台阶 + 右前凸出灰砖墙（前方道路与入口留空）
 cover(0,-0.25,11.40,18.10)
 cover(-2.09,10.90,7.50,3.60)
 cover(2.93,8.85,2.75,1.00)

 // 1. 主礼堂主体（z -8.96..+5.60，x -5.42..+5.42，屋檐齐 6.52）
 // 各层齐平收口于 z=+5.60，按勒脚与两道窄横红砖腰线分段叠建，杜绝共面闪烁
 B(0,-1.71,0,10.96,14.62,0.58,plinthCol,stone)
 B(0,-1.695,0.58,10.90,14.59,0.08,copingCol,cornice)
 B(0,-1.68,0.66,10.84,14.56,1.92,brickMain,fired)
 B(0,-1.69,2.58,10.88,14.58,0.18,redStripe,fired)
 B(0,-1.68,2.76,10.84,14.56,3.40,brickMain,fired)
 B(0,-1.69,6.16,10.88,14.58,0.18,redStripe,fired)
 B(0,-1.70,6.34,10.94,14.60,0.18,brickFront,fired)
 // 南北两侧出挑屋檐线脚（x 至 ±5.78，y 6.34..6.52，z -9.14..+5.60）
 B(-5.625,-1.77,6.34,0.31,14.74,0.18,copingCol,cornice)
 B(5.625,-1.77,6.34,0.31,14.74,0.18,copingCol,cornice)
 // 门厅上方屋面内衬实墙（填充 z +5.60..+6.56，y 4.66..6.52）
 B(-1.50,6.08,4.66,6.20,0.96,1.86,brickMain,fired)

 // 2. 北面立面（-x 朝图书馆）：7根灰青砖凸柱 + 6扇连续竖长窗 + 窄横红砖腰线
 const bayPitch=2.32,bayCenter=-1.65
 for(let k=0;k<7;k++){
  const zk=bayCenter+(k-3)*bayPitch
  B(-5.63,zk,0,0.30,0.60,0.58,plinthCol,stone)
  B(-5.58,zk,0.58,0.32,0.52,2.00,brickShade,fired)
  B(-5.60,zk,2.58,0.32,0.56,0.18,redStripe,fired)
  B(-5.58,zk,2.76,0.32,0.52,3.40,brickShade,fired)
  B(-5.60,zk,6.16,0.32,0.56,0.18,redStripe,fired)
 }
 const northGlow=[0.22,0.56,0.34,0.68,0.42,0.26]
 at(-5.42,0,-H,()=>{
  for(let i=0;i<6;i++){
   const zw=bayCenter+(i-2.5)*bayPitch
   B(zw,0.04,1.42,1.32,0.08,4.28,frameDark,wall)
   B(zw,0.09,1.48,1.18,0.06,4.14,winGlass,sash,northGlow[i])
   B(zw,0.13,3.84,1.24,0.05,0.10,frameDark,wall)
   B(zw,0.12,1.30,1.44,0.24,0.12,copingCol,cornice)
   B(zw,0.11,5.70,1.42,0.22,0.13,copingCol,cornice)
  }
 })

 // 3. 南面立面（+x 朝红楼）：克制呼应的灰砖凸柱、两道连续红砖腰线与5扇竖窗
 B(5.55,-1.68,2.58,0.22,14.56,0.18,redStripe,fired)
 B(5.55,-1.68,6.16,0.22,14.56,0.18,redStripe,fired)
 for(let k=0;k<6;k++){
  const zk=bayCenter+(k-3)*bayPitch
  B(5.59,zk,0,0.22,0.54,0.58,plinthCol,stone)
  B(5.54,zk,0.58,0.24,0.48,2.00,brickShade,fired)
  B(5.54,zk,2.76,0.24,0.48,3.40,brickShade,fired)
 }
 const southGlow=[0.18,0.42,0.28,0.50,0.24]
 at(5.42,0,H,()=>{
  for(let i=0;i<5;i++){
   const lx=-(bayCenter+(i-2.5)*bayPitch)
   B(lx,0.06,2.86,1.12,0.10,2.74,winGlass,sash,southGlow[i])
   B(lx,0.11,2.74,1.32,0.22,0.12,copingCol,cornice)
   B(lx,0.10,5.60,1.30,0.20,0.12,copingCol,cornice)
  }
 })

 // 4. 东面背面（-z 不可见面少推定）：简朴灰砖墙、四道浅壁柱、后门与东山墙
 at(0,-8.96,PI,()=>{
  for(let px of [-4.60,-1.65,1.65,4.60]){
   B(px,0.14,0,0.52,0.16,0.58,plinthCol,stone)
   B(px,0.09,0.66,0.48,0.18,1.92,brickShade,fired)
   B(px,0.09,2.76,0.48,0.18,3.40,brickShade,fired)
  }
  // 简朴后勤小门与两扇高窗
  B(0,0.06,0.58,1.76,0.12,2.46,frameDark,wall)
  B(0,0.11,0.64,1.56,0.06,2.34,0x49545c,sash,0.16)
  B(0,0.16,3.04,2.04,0.32,0.14,copingCol,cornice)
  B(0,0.22,0,2.10,0.32,0.58,stepCol,stone)
  for(let wx of [-3.12,3.12]){
   B(wx,0.06,3.78,1.24,0.10,1.62,winGlass,sash,0.20)
   B(wx,0.11,3.66,1.40,0.22,0.12,copingCol,cornice)
  }
 })
 // 东向灰砖三角山墙（z -9.24..-8.80，y 6.52..9.04）
 brickGable(0,-9.02,6.52,11.12,0.40,2.40,7,brickMain,0.12)

 // 5. 主礼堂橙红色坡屋顶（z -8.82..+4.68，屋檐 6.52，脊顶 9.06）
 pitchedRoofZ(0,-8.82,4.68,6.52,11.56,2.40,8)

 // 6. 正面门厅台基、北侧衔接墙、弧形灰砖内墙与凹入宽玻璃门（+z 西向）
 // 门厅台基（y 0..1.33，x -5.54..+1.60，z +5.60..+9.15）
 B(-1.97,7.375,0,7.14,3.55,1.18,plinthCol,stone)
 B(-1.97,7.375,1.18,7.14,3.55,0.15,stepCol,stone)
 // 北侧主墙至雨篷左角柱间的实墙衔接（z +5.60..+6.56，x -5.44..-4.60）
 B(-5.02,6.08,1.33,0.84,0.96,1.25,brickShade,fired)
 B(-5.03,6.08,2.58,0.86,0.96,0.18,redStripe,fired)
 B(-5.02,6.08,2.76,0.84,0.96,3.40,brickShade,fired)
 B(-5.03,6.08,6.16,0.86,0.96,0.36,redStripe,fired)
 // 雨篷左端灰青砖方柱（z +6.56..+8.36，x -5.52..-4.64）
 B(-5.08,7.46,1.33,0.88,1.80,3.33,brickShade,fired)
 // 左柱与弧墙间的深暗竖向阴影缝
 B(-4.55,6.40,1.33,0.18,0.80,3.33,0x373c42,fired)
 // 门厅左侧外凸弧形灰青砖墙（5段像素曲面，呼应实拍29）
 const curveZ=[7.04,7.28,7.42,7.36,7.16]
 for(let i=0;i<5;i++){
  const cx=-4.20+i*0.52,dz=curveZ[i]-5.60
  B(cx,5.60+dz*0.5,1.33,0.52,dz,3.33,i===2?brickFront:brickMain,fired)
 }
 // 凹入式宽玻璃大门（x -1.86..+1.42，门净高 3.28：y 1.33..4.61）
 B(-0.13,6.15,1.33,3.46,1.10,3.33,0x232c35,wall)
 B(-0.22,6.82,1.33,3.22,0.16,3.28,doorGlass,curtain,0.78)
 // 深铜门框、亮窗横梃、四分竖梃、红防撞条与双开门拉手
 B(-1.86,6.91,1.33,0.10,0.18,3.28,frameDark,wall)
 B(1.42,6.91,1.33,0.10,0.18,3.28,frameDark,wall)
 B(-0.22,6.91,4.51,3.38,0.18,0.10,frameDark,wall)
 B(-0.22,6.92,3.68,3.22,0.14,0.10,frameDark,wall)
 for(let mx of [-1.14,-0.22,0.70])B(mx,6.92,1.33,0.08,0.14,3.18,frameDark,wall)
 B(-0.22,6.94,2.52,3.16,0.03,0.06,0xa83834,wall)
 for(let hx of [-0.34,-0.10])B(hx,7.01,2.16,0.04,0.08,0.78,0xcab998,cornice)
 // 门洞上方小段灰砖过梁与右端门垛收口
 B(-0.22,6.80,4.61,3.42,0.28,0.05,brickShade,fired)
 B(1.51,6.28,1.33,0.18,1.36,3.33,brickShade,fired)

 // 7. 门厅左偏7级台阶与两侧斜坡石挡墙（面阔 7.38，x -5.78..+1.60，z +9.15..+12.65，升至 1.33）
 const stepRun=0.50
 for(let j=0;j<7;j++){
  const zc=9.15+(j+0.5)*stepRun,th=1.33*(7-j)/7
  B(-2.09,zc,0,6.66,stepRun,th,tint(stepCol,1-0.028*(j%2)),stone)
  // 左右两侧阶梯状斜坡石材护栏挡墙
  for(let cx of [-5.60,1.42]){
   const ch=th+0.36
   B(cx,zc,0,0.36,stepRun,ch,cheekCol,stone)
   B(cx,zc,ch,0.38,stepRun,0.08,cheekCap,cornice)
  }
 }

 // 8. 正面偏左红褐细砖长方体雨篷 + 五个金色毛笔字「学术报告厅」
 // 白色吊顶底板与两盏嵌入式暖光筒灯
 B(-2.07,7.81,4.66,7.34,2.42,0.16,soffitCol,cornice)
 for(let lx of [-3.35,-0.45])B(lx,8.18,4.62,0.38,0.38,0.04,0xfff0c8,bulb,0.85)
 // 红褐细砖雨篷主盒体（x -5.78..+1.60，z +6.56..+9.08，y 4.82..6.38）
 B(-2.09,7.82,4.82,7.38,2.52,1.56,canopyBrick,fired)
 // 雨篷顶可积雪压顶盖板（x -5.80..+1.60，z +6.56..+9.12，顶齐 6.52）
 B(-2.10,7.84,6.38,7.40,2.56,0.14,copingCol,roof)
 // 雨篷正面居中五个金字（z +9.11 紧贴雨篷正面不闪烁）
 lettering(-2.09,9.11,5.62,'学术报告厅',5.60,0.70,0xe4b04f,false,false,true)

 // 9. 右侧稍靠前突出的灰青砖竖墙 + 最高山墙（9.164米）+ 塔顶坡屋面
 // 竖墙 x +1.62..+4.24，z +5.60..+9.28（勒脚与红腰线至 +9.30，严格 ≤ 9.31）
 B(2.93,7.45,0,2.66,3.70,0.58,plinthCol,stone)
 B(2.93,7.445,0.58,2.64,3.69,0.08,copingCol,cornice)
 B(2.93,7.44,0.66,2.62,3.68,1.92,brickFront,fired)
 B(2.93,7.45,2.58,2.66,3.70,0.18,redStripe,fired)
 B(2.93,7.44,2.76,2.62,3.68,3.40,brickFront,fired)
 B(2.93,7.45,6.16,2.66,3.70,0.18,redStripe,fired)
 B(2.93,7.44,6.34,2.62,3.68,0.18,brickFront,fired)
 // 右竖墙左侧门旁浅色小铭牌
 B(1.60,8.16,2.80,0.04,0.42,0.52,0xe8e4d8,cornice)
 // 最高灰砖三角山墙：y 6.52 起 8 级升至 9.04，压顶至 9.164（严格最高点）
 brickGable(2.93,9.05,6.52,2.62,0.46,2.52,8,brickFront,0.124)
 // 右山墙后接橙红小坡屋顶（z +4.68..+8.82，与主屋顶零重叠衔接）
 pitchedRoofZ(2.93,4.68,8.82,6.52,2.54,2.32,7)

 // 10. 最右侧退凹南辅间（x +4.26..+5.78，延续红褐细砖雨篷带与后退小坡顶）
 B(4.84,6.48,0,1.16,1.76,0.58,plinthCol,stone)
 B(4.84,6.48,0.58,1.16,1.76,2.00,brickMain,fired)
 B(4.85,6.49,2.58,1.18,1.78,0.18,redStripe,fired)
 B(4.84,6.48,2.76,1.16,1.76,1.90,brickMain,fired)
 B(5.00,7.54,4.66,1.48,2.24,0.16,soffitCol,cornice)
 B(5.01,7.54,4.82,1.50,2.28,1.56,canopyBrick,fired)
 B(5.02,7.56,6.38,1.52,2.32,0.14,copingCol,roof)
 // 南辅间上方橙红退台坡屋面（v=0 瓦垄朝向正面 +z，z +4.68 起）
 for(let i=0;i<5;i++){
  const zf=7.84-i*0.58,d=zf-4.68
  B(4.99,4.68+d*0.5,6.52+i*0.30,1.46,d,0.30,tint(tileCol,0.95+i*0.03),pantile,0)
 }

 // 11. 左侧上部灰砖三角山墙 + 中部西向橙红坡屋面（呼应实拍28与29天际线）
 // 左侧灰砖三角山墙（位于雨篷左半段之后，x -5.44..-2.18，z +7.56..+8.04）
 B(-3.81,7.80,6.52,3.26,0.48,0.16,redStripe,fired)
 brickGable(-3.81,7.80,6.68,3.26,0.48,2.22,7,brickFront,0.12)
 // 左山墙中部小百叶气窗（实拍28可见）
 B(-3.81,8.07,7.38,0.56,0.06,0.54,ventDark,screenWall)
 // 左山墙后接橙红坡屋面（z +4.68..+7.56，与主屋顶零重叠衔接）
 pitchedRoofZ(-3.81,4.68,7.56,6.52,3.20,2.26,7)
 // 中部两山墙之间的西向橙红斜坡屋顶（x -2.18..+1.62，坡面向 +z 倾斜，v=0）
 for(let i=0;i<8;i++){
  const zf=8.04-i*0.42,d=zf-4.68
  B(-0.28,4.68+d*0.5,6.52+i*0.30,3.80,d,0.30,tint(tileCol,0.94+i*0.025+(i%2)*0.02),pantile,0)
 }
 B(-0.28,4.90,8.92,3.84,0.44,0.14,ridgeCol,roof)
 // 中部坡底偏右的低矮灰砖小女儿墙与橙红小压檐（实拍29正面居中可见）
 B(0.38,7.88,6.52,2.46,0.54,0.70,brickFront,fired)
 B(0.38,7.90,7.22,2.50,0.58,0.12,redStripe,fired)
 B(0.38,7.88,7.34,2.48,0.60,0.14,ridgeCol,roof)
}

// 春晖楼（四时楼最东一栋，临河）：+x东、-x西、-z北面向东吴路、+z南
function chunHuiHouse(){
 const wallGrey=0x7b8082,wallDark=0x6d7275,brickRed=0xa65842,brickDeep=0x8c4432,brickHi=0xb66750
 const plinthCol=0xaba69b,stepA=0xb8b2a6,stepB=0xadA79b,cheekCol=0x9a958b,sillCol=0xb6b0a4
 const fasciaCol=0xdcd3be,soffitCol=0xc9bfa8,roofBase=0x6d5650,roofRidge=0x876c63
 const porchRed=0x9e382f,porchCap=0xb04137,porchTrim=0x852d26
 const winGlass=0x354b58,gateGlassCol=0x344a53,frameDark=0x483327,woodDoor=0x583f32,woodDark=0x432f25
 const ironCol=0x5a5443,ironHi=0x6e6652,pipeWhite=0xe8e4da,pipeBand=0xd2cdc1

 // 地面树障覆盖：L形主体、北东外凸门厅、西侧大拱门石阶（保留两门之间纪念底座空地）
 cover(.035,-4.097,12.20,13.16)
 cover(-2.075,6.40,7.98,7.86)
 cover(4.49,-11.71,3.30,2.08,0,.95)
 cover(-3.72,-11.48,3.26,1.66,0,.55)

 // 内部辅助：L形水平通长饰带（北块与西南翼在 z=2.478+out 处严密拼接，无重叠闪烁）
 function lBand(y,h,out,col,k=fired){
  const nZ1=-10.672-out,nZ2=2.478+out,sZ2=10.323+out
  const nX1=-6.06-out,nX2=6.13+out,sX2=1.91+out
  B((nX1+nX2)*.5,(nZ1+nZ2)*.5,y,nX2-nX1,nZ2-nZ1,h,col,k)
  B((nX1+sX2)*.5,(nZ2+sZ2)*.5,y,sX2-nX1,sZ2-nZ2,h,col,k)
 }

 // 内部辅助：层层退进的台阶状红砖拱券（局部 +z 朝外）
 function brickArch(y0,rIn,rOut,zMid,depth,segs,col){
  const dh=rOut/segs
  for(let i=0;i<segs;i++){
   const y=y0+i*dh,tMid=(i+.5)/segs,tLow=i/segs
   const inner=rIn*sqrt(max(0,1-(tMid*rOut/rIn)**2))
   const outer=rOut*sqrt(max(0,1-tLow*tLow))
   if(inner<.03){
    B(0,zMid,y,outer*2+.02,depth,dh+.016,col,fired)
   }else{
    for(let s of duo)B(s*(outer+inner)*.5,zMid,y,outer-inner+.024,depth,dh+.016,col,fired)
   }
  }
 }

 // 内部辅助：侧后方标准窄窗（石窗台 + 浅铝窗棂 + 红砖拱顶，4盒/窗）
 function sideWin(x,z,y,w,h,ang,v){
  at(x,z,ang,()=>{
   B(0,.075,y-.10,w+.24,.15,.10,sillCol,stone)
   B(0,.045,y,w,.09,h,winGlass,sash,v)
   B(0,.065,y+h,w+.20,.13,.16,brickRed,fired)
   B(0,.075,y+h+.14,w*.76,.15,.12,brickHi,fired)
  })
 }

 // 内部辅助：白色垂直落水管（雨水斗 + 管身 + 管箍）
 function downspout(x,z,hTop){
  B(x,z,hTop-.30,.24,.24,.28,pipeWhite,cornice)
  B(x,z,.08,.13,.13,hTop-.36,pipeWhite,cornice)
  B(x,z,hTop*.52,.18,.18,.08,pipeBand,cornice)
 }

 // 1. L形两层青灰砖主体、勒脚、红砖饰带与米色封檐（檐口严格 8.85m）
 B(.035,-4.097,.86,12.19,13.15,7.78,wallGrey,fired)
 B(-2.075,6.4005,.86,7.97,7.845,7.78,wallGrey,fired)
 lBand(0,.84,.06,plinthCol,stone)
 lBand(.84,.06,.04,sillCol,stone)
 for(let y of [1.08,1.56,3.06,5.04,6.52])lBand(y,.14,.025,brickRed,fired)
 // 一层顶宽红砖腰带与挑出线脚
 lBand(3.92,.64,.035,brickRed,fired)
 lBand(4.54,.16,.11,brickHi,cornice)
 // 二层檐下宽红砖饰带、挑砖与米色封檐
 lBand(7.72,.76,.035,brickRed,fired)
 lBand(8.48,.16,.11,brickDeep,fired)
 lBand(8.64,.08,.26,soffitCol,cornice)
 lBand(8.69,.16,.34,fasciaCol,cornice)

 // 2. 东侧外凸主入口红瓦小门厅（x: 2.85..6.13, z: -12.74..-10.672，顶檐高 5.54）
 B(4.49,-11.706,.86,3.28,2.068,3.60,wallGrey,fired)
 B(4.49,-11.706,0,3.38,2.14,.84,plinthCol,stone)
 B(4.49,-11.706,.84,3.34,2.10,.06,sillCol,stone)
 for(let y of [1.08,1.56,3.06])B(4.49,-11.706,y,3.32,2.10,.14,brickRed,fired)
 B(4.49,-11.706,3.92,3.34,2.12,.48,brickRed,fired)
 B(4.49,-11.706,4.38,3.44,2.20,.10,brickDeep,fired)
 // 门厅红坡门檐（半歇山/三坡收顶，北探至 -13.00m）
 for(let i=0;i<5;i++){
  const inset=i*.24
  const px1=2.59+inset,px2=6.39-inset,pz1=-13.00+inset,pz2=-10.672
  B((px1+px2)*.5,(pz1+pz2)*.5,4.46+i*.19,px2-px1,pz2-pz1,.20,tint(porchRed,1+i*.035),pantile,0)
 }
 B(4.49,-11.35,5.41,1.62,1.35,.13,porchCap,roof)
 for(let fx of [2.72,6.26])B(fx,-12.86,4.64,.16,.16,.16,porchCap,roof)
 // 门厅北立面窄窗（ref-44 最左侧）
 at(4.58,-12.74,PI,()=>{
  B(0,.08,1.58,1.22,.16,.10,sillCol,stone)
  B(0,.04,1.68,1.06,.08,1.84,frameDark)
  B(0,.065,1.74,.92,.06,1.70,winGlass,sash,.36)
  B(0,.095,2.56,.96,.05,.07,frameDark)
  B(0,.08,3.52,1.18,.14,.14,brickRed,fired)
  B(0,.10,3.64,.96,.16,.12,brickHi,fired)
  B(0,.10,3.74,.62,.16,.09,brickHi,fired)
 })
 // 门厅东侧小窗
 sideWin(6.13,-11.72,1.76,.90,1.72,H,.28)
 // 门厅西北角白落水管（ref-44 醒目白管）
 downspout(2.77,-12.81,4.44)
 B(2.77,-12.81,1.25,.18,.18,.08,pipeBand,cornice)
 B(2.77,-12.81,3.15,.18,.18,.08,pipeBand,cornice)

 // 门厅西侧主入口拱门、双扇木门、弧形亮窗与层进拱砖（面向 -x，z=-11.72）
 at(2.85,-11.72,-H,()=>{
  // 门框退凹与双扇深棕木门（含上半部格栅小窗）
  B(0,.025,.84,1.38,.05,2.14,woodDark)
  for(let s of duo){
   B(s*.33,.048,.86,.60,.05,2.04,woodDoor)
   B(s*.33,.072,2.04,.38,.04,.64,frameDark,sash,.22)
  }
  B(0,.072,.86,.08,.05,2.04,woodDark)
  B(0,.074,1.78,1.28,.05,.10,woodDark)
  // 门上弧形拱亮窗与放射格栅
  B(0,.035,2.94,1.24,.05,.56,winGlass,sash,.42)
  B(0,.075,2.90,1.34,.06,.08,frameDark)
  B(0,.075,2.98,.06,.05,.58,frameDark)
  for(let s of duo)B(s*.30,.075,2.98,.06,.05,.46,frameDark)
  // 两侧红砖门柱与柱头线脚
  for(let s of duo){
   B(s*.82,.09,.84,.30,.18,2.04,brickRed,fired)
   B(s*.84,.12,2.84,.38,.24,.10,brickHi,cornice)
   B(s*.87,.14,2.94,.44,.28,.08,brickRed,cornice)
  }
  // 三层退进拱砖门楣
  brickArch(2.94,.66,.79,.07,.12,4,brickDeep)
  brickArch(2.94,.77,.91,.13,.12,5,brickRed)
  brickArch(2.94,.89,1.02,.19,.10,5,brickHi)
  // 四级可通行石阶（向西展开至 x=1.65，留出纪念底座空地）
  for(let j=0;j<4;j++){
   const h=(4-j)*.21
   B(0,.15+j*.30,0,1.52,.32,h,j%2?stepB:stepA,stone)
   for(let s of duo)B(s*.88,.15+j*.30,0,.24,.32,h+.12,cheekCol,stone)
  }
 })

 // 3. 西侧大拱铁艺门、放射状拱窗棂、斜交花饰双扇铁门与石阶（ref-44 右侧，x=-3.72）
 at(-3.72,-10.672,PI,()=>{
  // 门洞内退凹玻璃幕与双扇内门（阶梯裁切避免穿透砖拱）
  B(0,.03,.84,2.28,.06,2.14,gateGlassCol,curtain,.56)
  B(0,.03,2.98,2.22,.06,.42,winGlass,curtain,.50)
  B(0,.03,3.40,1.82,.06,.38,winGlass,curtain,.50)
  B(0,.03,3.78,1.16,.06,.30,winGlass,curtain,.50)
  for(let s of duo)B(s*1.16,.05,.84,.08,.08,2.14,frameDark)
  // 两侧阶梯红砖门垛与石/砖柱头线脚
  for(let s of duo){
   B(s*1.32,.11,.84,.36,.22,2.04,brickRed,fired)
   B(s*1.36,.15,2.84,.48,.30,.12,brickHi,cornice)
   B(s*1.40,.18,2.96,.56,.34,.10,brickRed,cornice)
  }
  // 三层退进大拱砖门楣（外层拱顶轻触腰线）
  brickArch(2.98,1.14,1.30,.08,.14,5,brickDeep)
  brickArch(2.98,1.28,1.46,.15,.14,6,brickRed)
  brickArch(2.98,1.44,1.60,.22,.12,6,brickHi)
  // 弧形拱门放射状铁艺窗棂（横挺 + 内半圆心 + 7道台阶状放射棂）
  B(0,.12,2.93,2.34,.07,.09,ironCol,cornice)
  for(let s of duo)B(s*.31,.12,3.00,.06,.05,.22,ironHi)
  B(0,.12,3.21,.44,.05,.06,ironHi)
  B(0,.12,3.26,.055,.05,.84,ironHi)
  for(let deg of [22,46,69]){
   const rad=deg*PI/180,ca=cos(rad),sa=sin(rad)
   for(let s of duo){
    for(let k=0;k<3;k++){
     const r=.44+k*.27
     B(s*r*ca,.12,2.98+r*sa-.03,.25*ca+.045,.05,.25*sa+.045,ironHi)
    }
   }
  }
  // 双扇铁门框架、竖格栅与斜交菱形花饰
  for(let y of [.87,1.24,1.62,2.66])B(0,.12,y,2.30,.06,.065,ironCol)
  for(let rx of [-1.12,-.05,.05,1.12])B(rx,.12,.87,.065,.06,2.07,ironCol)
  for(let px of [-.77,-.41,.41,.77])B(px,.12,.87,.045,.05,2.07,ironHi)
  // 中腰四个斜交菱形花饰（每扇两朵 ◇◇ | ◇◇）
  for(let cx of [-.84,-.33,.33,.84]){
   for(let sx of duo)for(let sy of duo){
    B(cx+sx*.09,.13,1.43+sy*.065-.038,.115,.045,.082,ironHi)
   }
  }
  // 门扇上半部竖向铁花饰件
  for(let cx of [-.84,-.33,.33,.84])B(cx,.125,2.06,.16,.045,.18,ironHi)
  // 四级宽大石阶与两侧斜坡石挡墙/石柱脚（最前至 z=-12.35）
  for(let j=0;j<4;j++){
   const h=(4-j)*.21
   B(0,.20+j*.40,0,2.46,.42,h,j%2?stepB:stepA,stone)
   for(let s of duo)B(s*1.42,.20+j*.40,0,.38,.42,h+.14,cheekCol,stone)
  }
  for(let s of duo)B(s*1.42,1.63,0,.44,.14,.32,plinthCol,stone)
 })

 // 4. 北立面其余门窗（一层紧邻门厅窄窗 + 二层四组主窗，中间留空墙给纪念底座）
 // 一层门厅旁窄窗（x=+2.16，带竖向防盗铁栅与弧砖窗楣）
 at(2.16,-10.672,PI,()=>{
  B(0,.08,1.60,1.04,.16,.10,sillCol,stone)
  B(0,.04,1.70,.88,.08,1.74,frameDark)
  B(0,.065,1.76,.76,.06,1.62,winGlass,sash,.44)
  for(let bx of [-.18,.18])B(bx,.095,1.76,.04,.04,1.62,ironCol)
  B(0,.08,3.44,.98,.14,.14,brickRed,fired)
  B(0,.10,3.56,.80,.16,.12,brickHi,fired)
  B(0,.10,3.66,.48,.16,.09,brickHi,fired)
 })
 // 二层东窗（门厅红顶上方弧顶窗，x=+4.45）
 at(4.45,-10.672,PI,()=>{
  B(0,.08,5.48,1.26,.16,.10,sillCol,stone)
  B(0,.04,5.58,1.08,.08,1.76,frameDark)
  B(0,.065,5.64,.96,.06,1.64,winGlass,sash,.52)
  B(0,.095,6.44,.98,.05,.06,frameDark)
  B(0,.08,7.34,1.18,.14,.14,brickRed,fired)
  B(0,.10,7.46,.92,.16,.12,brickHi,fired)
  B(0,.10,7.56,.54,.16,.08,brickHi,fired)
 })
 // 二层中东窄窗（x=+2.16）
 at(2.16,-10.672,PI,()=>{
  B(0,.08,5.18,1.12,.16,.10,sillCol,stone)
  B(0,.04,5.28,.96,.08,2.08,frameDark)
  B(0,.065,5.34,.84,.06,1.96,winGlass,sash,.30)
  B(0,.08,7.36,1.08,.14,.16,brickRed,fired)
  B(0,.095,7.50,.82,.15,.12,brickHi,fired)
 })
 // 二层中窗与西窗（成对宽窗，分别位于底座上方与大拱门上方）
 for(let [wx,ww,v] of [[-.35,1.68,.62],[-3.72,1.94,.38]]){
  at(wx,-10.672,PI,()=>{
   B(0,.08,5.18,ww+.22,.16,.10,sillCol,stone)
   B(0,.04,5.28,ww,.08,2.08,frameDark)
   B(0,.065,5.34,ww-.14,.06,1.96,winGlass,sash,v)
   B(0,.095,5.34,.08,.05,1.96,frameDark)
   B(0,.08,7.36,ww+.18,.14,.16,brickRed,fired)
   B(0,.095,7.50,ww-.12,.15,.12,brickHi,fired)
  })
 }

 // 5. 东、南、西三面清水青灰砖窗列与白落水管
 // 东侧凸出段（x=+6.13）：北段两开间上下窗 + 南段山墙二层单窗（呼应 ref-43）
 for(let [wz,v1,v2] of [[-8.35,.26,.54],[-5.25,.48,.22]]){
  sideWin(6.13,wz,1.76,.98,1.80,H,v1)
  sideWin(6.13,wz,5.32,.98,2.02,H,v2)
 }
 sideWin(6.13,-.35,5.32,1.02,2.02,H,.44)
 // 东侧内折短墙（z=+2.478）
 sideWin(4.02,2.478,1.76,.96,1.80,0,.32)
 sideWin(4.02,2.478,5.32,.96,2.02,0,.58)
 // 东侧退进南翼（x=+1.91，ref-43 最左侧两开间）
 for(let [wz,v1,v2] of [[4.85,.34,.60],[8.05,.20,.46]]){
  sideWin(1.91,wz,1.76,1.02,1.80,H,v1)
  sideWin(1.91,wz,5.32,1.02,2.02,H,v2)
 }
 // 南立面（z=+10.323）
 for(let [wx,v1,v2] of [[-3.85,.42,.24],[-.35,.28,.52]]){
  sideWin(wx,10.323,1.76,1.08,1.80,0,v1)
  sideWin(wx,10.323,5.32,1.08,2.02,0,v2)
 }
 // 西立面（x=-6.06，五开间对称窗列）
 for(let i=0;i<5;i++){
  const wz=-7.8+i*3.9
  sideWin(-6.06,wz,1.76,1.04,1.80,-H,.20+((i*3)%5)*.11)
  sideWin(-6.06,wz,5.32,1.04,2.02,-H,.26+((i*2+1)%5)*.11)
 }
 // 侧后方五根白色落水管（东北角、东南折角、西北角、西中段、西南角）
 downspout(6.21,-10.52,8.64)
 downspout(2.03,2.60,8.64)
 downspout(-6.15,-10.50,8.64)
 downspout(-6.15,2.45,8.64)
 downspout(-5.96,10.42,8.64)

 // 6. 灰褐略红坡屋顶、东侧两段错落折角小山墙与小烟囱（最高 <= 11.66m）
 // 北主体四坡顶（外挑 0.42m <= 0.57m，顶高 11.65m）
 for(let i=0;i<6;i++){
  const t=i/6,w=13.03-t*9.8,d=13.99-t*8.8
  B(.035,-4.097,8.85+i*.43,w,d,.44,tint(roofBase,1+t*.11+(i%2)*.016),pantile,1)
 }
 B(.035,-4.097,11.43,3.36,5.32,.22,roofRidge,roof)

 // 西南翼四坡顶（错高 +0.012 避免与主屋面共面闪烁，北端咬入主屋顶）
 for(let i=0;i<5;i++){
  const t=i/5,w=8.77-t*6.4,d=9.40-t*5.4
  B(-2.075,6.02,8.862+i*.43,w,d,.44,tint(roofBase,1+t*.10+(i%2)*.015),pantile,0)
 }
 B(-2.075,6.02,11.012,2.50,4.15,.22,roofRidge,roof)

 // 东侧折角小山墙 #1（主东墙南端 x=+6.13, z=-3.20..+2.478，呼应 ref-43 主山墙）
 for(let i=0;i<5;i++){
  const gw=5.68*(1-i*.175),gy=8.85+i*.41
  B(5.96,-.36,gy,.34,gw,.42,wallGrey,fired)
  B(3.75,-.36,gy+.018,5.56,gw+.76,.41,tint(roofBase,1+i*.025),pantile,0)
  for(let s of duo)B(6.14,-.36+s*(gw*.5+.14),gy,.48,.34,.44,fasciaCol,cornice)
 }
 B(3.75,-.36,10.90,5.60,1.02,.16,roofRidge,roof)
 B(6.14,-.36,10.90,.54,1.24,.18,fasciaCol,roof)

 // 东侧折角小山墙 #2（退进东墙 x=+1.91, z=+3.95..+8.85，错落小山墙）
 for(let i=0;i<4;i++){
  const gw=4.90*(1-i*.20),gy=8.85+i*.38
  B(1.74,6.40,gy,.34,gw,.39,wallDark,fired)
  B(-.05,6.40,gy+.024,4.68,gw+.68,.38,tint(roofBase,1+i*.025),pantile,0)
  for(let s of duo)B(1.92,6.40+s*(gw*.5+.12),gy,.44,.30,.41,fasciaCol,cornice)
 }
 B(-.05,6.40,10.37,4.74,.92,.15,roofRidge,roof)
 B(1.92,6.40,10.37,.50,1.12,.17,fasciaCol,roof)

 // 屋脊砖烟囱（见 ref-43 屋面轮廓，顶高 11.64m <= 11.67m）
 B(1.15,-5.65,9.85,.92,.96,1.56,brickRed,fired)
 B(1.15,-5.65,11.41,1.08,1.12,.12,brickDeep,cornice)
 B(1.15,-5.65,11.53,1.16,1.20,.11,fasciaCol,roof)
}

// 月异楼。照片中的绿色窗棂、虎皮石勒脚与瓦顶转角为同一处外廊。
function yueYiVilla(){
 const brickMain=0x8c8a85,brickDeep=0x7c7a75,brickLite=0x9c9890
 const plinthBase=0x9a8b78,plinthWarm=0xab9578,plinthCool=0x888176,stoneTrim=0xb7b0a3,stepStone=0xa69f93
 const woodGreen=0x2a745b,woodGreenDark=0x215b48,pipeGreen=0x338369
 const glassDark=0x1e363c,soffitDark=0x424a48
 const roofGrey=0x687673,ridgeGrey=0x686e76,roofPorch=0x6c4239,ridgePorch=0x7c594f
 const acBody=0xeeeae0,acBracket=0x4d5459,brass=0xc8a45e

 function win(x,z,y,w,h,cols=2,v=.35,hasMid=false){
  // 石窗台（可积雪檐口）与石过梁
  B(x,z+.09,y-.14,w+.22,.22,.14,stoneTrim,cornice)
  B(x,z+.06,y+h,w+.24,.16,.18,brickLite,stone)
  // 退凹深色反射玻璃（带夜间亮窗）
  B(x,z+.04,y+.02,w-.14,.06,h-.10,glassDark,pane,v)
  // 绿木外框（左右窗梃与上冒头）
  for(let s of duo)B(x+s*(w*.5-.045),z+.07,y,.09,.14,h,woodGreen)
  B(x,z+.07,y+h-.09,w,.14,.09,woodGreen)
  // 绿木横亮子与竖向细格窗棂
  B(x,z+.08,y+h*.73,w-.12,.09,.075,woodGreen)
  for(let i=1;i<cols;i++){
   let mx=x-w*.5+w*i/cols
   B(mx,z+.08,y+.02,.065,.09,h-.09,woodGreen)
  }
  if(hasMid)B(x,z+.08,y+h*.37,w-.12,.08,.06,woodGreen)
 }

 // 局部辅助：绿色立式雨水管（含檐口集水斗、管箍与底端弯头）
 function downspout(x,z,y0,y1,dirX=0,dirZ=0){
  B(x,z,y0,.11,.11,y1-y0,pipeGreen)
  B(x,z,y1-.16,.24,.24,.18,woodGreenDark)
  B(x+dirX*.07,z+dirZ*.07,y0,.15,.15,.13,woodGreenDark)
  B(x-dirX*.03,z-dirZ*.03,(y0+y1)*.5,.16,.16,.09,woodGreenDark)
 }

 // 局部辅助：壁挂空调外机（朝向当前局部 +z）
 function acBox(x,z,y){
  B(x,z+.27,y,.92,.44,.64,acBody,condenser)
  for(let s of duo)B(x+s*.34,z+.21,y-.10,.08,.48,.12,acBracket)
 }

 // 局部辅助：阁楼老虎窗（局部 +z 为正立面，向 -z 嵌入主屋坡）
 function dormer(x,z,y,w=2.1,h=1.78,d=2.2,v=.52){
  B(x,z-d*.5,y,w,d,h,brickMain,fired)
  B(x,z+.08,y-.10,w+.16,.20,.11,stoneTrim,cornice)
  B(x,z+.03,y+.08,w-.36,.06,h-.32,glassDark,pane,v)
  for(let s of duo)B(x+s*(w*.5-.18),z+.06,y+.06,.09,.12,h-.26,woodGreen)
  B(x,z+.06,y+h-.26,w-.26,.12,.09,woodGreen)
  B(x,z+.07,y+.08,.065,.08,h-.32,woodGreen)
  // 三级阶梯状暗灰小人字瓦顶
  for(let i=0;i<3;i++){
   let rw=w+.56-i*.74,rh=.28
   B(x,z-d*.5+.14,y+h+i*rh,rw,d+.56,rh+.02,tint(roofGrey,.96+i*.06),pantile,1)
  }
 }

// 侧面所见虎皮石勒脚从正门台阶一直延伸到单层外廊。
 const ash=0x938f88,iv=0xcac7b8,edge=0x648e82
 function footing(w,d){
  cover(0,0,w,d)
  B(0,0,0,w+.048,d+.048,1.184,plinthBase,stone)
  B(0,0,1.174,w+.167,d+.167,.106,stoneTrim,stone)
  edges(w,d,(l,i)=>{
   const n=ceil(l/1.69)
   for(let j=0;j<n;j++){
    let x=l*((j+.5)/n-.5),t=(i+j)*1.21
    B(x,.03,.123+.213*(1+sin(t)),l/n-.052,.047,.39+.09*cos(j),j%2?plinthCool:plinthWarm,stone)
    if(l>3&&j%3===1)B(x-.29,.068,.237,.595,.075,.323,0x363b36,screenWall)
   }
  })
 }
 const w=16.881,d=12.306,zc=-1.107
 at(0,zc,0,()=>{
  footing(w,d)
  B(0,0,1.242,w,d,7.714,ash,fired)
  B(0,0,4.851,w+.067,d+.051,.145,0x7c8079,fired)
  B(0,0,8.713,w+.364,d+.359,.236,iv,6)
  B(0,0,8.968,w+.992,d+.908,.235,soffitDark,6)
  B(0,0,9.116,w+1.07,d+1.055,.203,edge,6)
  edges(w,d,(l,i)=>{
   for(let j=0;j<floor(l/.87);j++)B(-l*.5+.38+j*.87,.231,8.825,.162,.604,.202,iv,6)
   if(i===0)return
   const n=i%2?4:5
   lineOf(n,l-1.179,(x,g,j)=>{
    let hi=+((j===1&&i===1)||(j===2&&i===3))
    for(let k=0;k<2;k++){
     if(i===2&&j===2&&!k)continue
     win(x,0,1.934+k*3.912+hi*.51,hi?1.099:1.928,hi?1.656:2.169,hi?2:3,.127+.069*((i*4+j+k*3)%11),true)
    }
    if(hi)acBox(x,0,4.917)
   })
  })
  for(let s of duo)downspout(s*8.361,-6.288,.211,9.239,0,-1)
  at(.079,-6.175,PI,()=>{
   B(0,.024,1.053,2.064,.249,2.981,0x304e4c)
   B(0,.159,2.74,1.892,.116,1.078,glassDark,sash,.38)
   B(0,.759,4.248,3.498,1.689,.238,edge,5)
   at(0,.165,0,()=>steps(2.47,2.28,1.055,5,stepStone))
  })
  for(let i=0;i<9;i++){
   let t=i/9
   B(0,0,9.309+i*.386,w+1.146-12.661*t,d+1.117-12.61*t,.406,tint(roofGrey,.974+.144*t),13)
  }
  B(0,0,12.72,6.368,.872,.299,ridgeGrey,5)
  dormer(-.705,4.617,9.851,2.956,1.842,3.579,.619)
  at(0,0,PI,()=>dormer(-1.287,4.733,9.867,2.728,1.683,3.168,.24))
  B(-5.483,-2.428,10.03,.802,.914,2.747,brickDeep,fired)
  B(-5.483,-2.428,12.681,1.033,1.161,.24,iv,5)
 })
 at(0,5.046,0,()=>{
  for(let x of [-7.116,-4.787])win(x,0,1.84,1.411,2.233,2,.28,true)
  acBox(-5.971,-.024,.422)
  for(let x of [-6.758,-4.126,.398,3.547,6.663]){
   win(x,0,5.768,1.736,2.352,3,.471+sin(x)*.293,true)
   at(x,.141,0,()=>archTrim(1.868,.189,.131,.135,0x958e7f,stone,5),8.201)
  }
  B(-1.916,.069,4.948,1.571,.197,3.069,0x483e32)
  B(-1.916,.181,5.331,1.43,.044,2.537,0x855b38,18)
  B(-1.916,.208,8.033,1.733,.222,.149,0x673f35)
  acBox(5.30,.033,6.131)
 })
 // 从单开木门转至一排带上亮的绿窗，顶部为低矮四坡屋面。
 at(2.519,6.237,0,()=>{
  footing(11.853,2.427)
  B(.015,0,1.278,11.839,2.427,3.202,brickDeep,fired)
  for(let [x,b,n] of [[-5.23,.791,2],[-1.721,1.838,3],[1.222,2.797,4],[4.224,2.626,4]])win(x,1.214,1.897,b,2.04,n,.388+.266*sin(x),true)
  at(5.941,0,H,()=>win(0,0,1.894,1.648,2.006,3,.677,true))
  B(-3.69,1.221,1.136,1.696,.181,2.847,0x1f4c42)
  B(-3.69,1.346,1.317,1.445,.083,2.424,0x2d4850,3,.38)
  B(-3.69,1.439,2.002,.078,.091,.497,0xbcb08e)
  at(-3.69,1.242,0,()=>steps(2.364,2.134,1.165,5,stepStone))
  B(.104,0,4.403,12.694,3.61,.166,soffitDark)
  B(.104,0,4.532,12.865,3.735,.167,woodGreen)
  for(let i=0;i<6;i++){
   let t=i/6
   B(1.152,-1.321*t,4.696+i*.227,10.723-4.187*t,3.681-2.67*t,.238,tint(roofPorch,.981+.198*t),13)
  }
  B(-4.262,.16,4.694,3.546,3.102,.122,stoneTrim,5)
  for(let i=0;i<=10;i++)B(-5.903+.316*i,1.63,4.812,.061,.069,.816,0x3d3c39)
  for(let y of [4.916,5.58])B(-4.323,1.633,y,3.328,.091,.071,0x352f2a)
  for(let x of [-5.927,-2.729])B(x,.215,5.58,.083,2.89,.076,0x393835)
  downspout(5.778,1.413,.226,4.719,0,1)
  downspout(-5.792,1.412,.241,4.681,0,1)
 })
 downspout(5.809,5.291,5.939,9.234,0,1)
}

// 苏州大学本部秋韵楼：砖红砌体矮两层、偏中尖拱深门廊、二层右露台白栏杆、传统红褐轻巧坡顶
function qiuYunVilla(){
 const brickMain=0xbf5c41,brickTrim=0xa64933,brickPlinth=0xa2523d,plinthCap=0xb4624a
 const roofTile=0x7b3d2d,ridgeTile=0x6a3528,eaveTrim=0x66493c,soffitCol=0xd6d0c5
 const sillCol=0xe2ddd2,frameDark=0x482820,doorDark=0x261d1a,plasterCol=0xdcd7cc
 const railWhite=0xeeeae0,stepCol=0xc6c1b6,pipeCol=0x984736,acBody=0xdedbd2,acBracket=0x5e6266
 const brassHi=0xc6a152,brassLo=0xb69044,brassBack=0x694f27,glassCol=0x304552

 // 地面树障覆盖：主楼主体 + 凸出深门廊 + 门口踏步区
 cover(0,-2.724,14.04,9.72)
 cover(-0.48,4.94,5.24,5.84)
 cover(0.46,8.22,2.24,1.02,0,.55)

 // 内部辅助：真实退凹窗（暗木框 + 浅铝窗棂玻璃 + 挑出浅白窗台 + 红砖窗楣）
 function win(x,z,y,w,h,ang,v,hasLintel=true){
  at(x,z,ang,()=>{
   B(0,.03,y,w,.05,h,glassCol,sash,v)
   for(let s of duo)B(s*(w*.5+.042),.075,y,.084,.14,h+.085,frameDark)
   B(0,.075,y+h,w+.001,.14,.085,frameDark)
   B(0,.125,y-.14,w+.24,.24,.14,sillCol,cornice)
   if(hasLintel)B(0,.065,y+h+.085,w+.20,.12,.17,brickTrim,fired)
  })
 }

 // 内部辅助：底脚通气口（暗色格栅 + 浅石/砖眉）
 function vent(x,z,ang,w=.62){
  at(x,z,ang,()=>{
   B(0,.03,.18,w,.05,.34,0x1f1c1b,screenWall)
   B(0,.045,.52,w+.12,.08,.07,plinthCap,stone)
  })
 }

 // 内部辅助：老式空调外机（百叶机身 + 金属支架 + 管线）
 function oldAc(x,z,y,ang,w=.90,h=.64){
  at(x,z,ang,()=>{
   B(0,.24,y,w,.42,h,acBody,condenser)
   for(let s of duo)B(s*(w*.36),.20,y-.06,.06,.38,.06,acBracket)
   B(w*.48,.05,y+.20,.06,.06,.68,0xcac7be)
  })
 }

 // 内部辅助：竖向红褐色落水管（管身 + 管卡 + 弯头）
 function downspout(x,z,h=8.54){
  B(x,z,.14,.12,.12,h-.14,pipeCol)
  B(x,z,.04,.16,.16,.12,0x7d3a2c)
  for(let py of [2.4,5.2,7.6])B(x,z,py,.17,.17,.08,0x643025)
 }

 // 一层满铺基座勒脚与红砖墙体
 B(0,-2.724,0,13.98,9.668,.74,brickPlinth,fired)
 B(0,-2.724,.74,13.92,9.608,.10,plinthCap,stone)
 B(0,-2.724,.84,13.84,9.528,3.70,brickMain,fired)

 // 二层主楼（右翼退凹做露台，拆为无重叠块体）
 B(-2.425,-2.724,4.54,8.99,9.528,4.08,brickMain,fired)
 B(4.495,-3.454,4.54,4.85,8.068,4.08,brickMain,fired)
 // 二层右翼最右端砖墙垛（围合露台右端）
 B(6.64,1.31,4.54,.56,1.46,4.08,brickMain,fired)
 // 露台上方浅灰吊顶与正面砖额梁（无重叠拼接）
 B(4.215,1.17,8.26,4.29,1.18,.36,soffitCol,stone)
 B(4.215,1.90,7.98,4.29,.28,.64,brickMain,fired)

 // 主楼层间砖腰线与檐下砖线脚（微凸出形成砖墙立体阴影）
 B(-4.975,2.08,4.46,3.92,.08,.12,brickTrim,fired)
 B(0,-7.528,4.46,13.92,.08,.12,brickTrim,fired)
 for(let s of duo){
  B(s*6.96,-2.724,4.46,.08,9.60,.12,brickTrim,fired)
  B(s*6.96,-2.724,8.42,.09,9.62,.18,brickTrim,fired)
 }
 B(0,-7.528,8.42,13.94,.09,.18,brickTrim,fired)
 B(-4.975,2.08,8.42,3.92,.09,.18,brickTrim,fired)
 B(4.495,2.08,8.42,4.86,.09,.18,brickTrim,fired)

 // 后段实心体块（z[2.04,5.42]，紧接主楼）
 B(-0.48,3.765,0,5.24,3.31,.74,brickPlinth,fired)
 B(-0.48,3.75,.74,5.18,3.34,.10,plinthCap,stone)
 B(-0.48,3.73,.84,5.10,3.38,7.78,brickMain,fired)

 // 前段空腔门厅两侧实心砖墩（z[5.42,7.826]，留出 x[-0.42,+1.34] 深门洞）
 // 左侧宽砖墩（x[-3.03,-0.42]）
 B(-1.76,6.658,0,2.68,2.476,.74,brickPlinth,fired)
 B(-1.745,6.643,.74,2.65,2.446,.10,plinthCap,stone)
 B(-1.725,6.623,.84,2.61,2.406,7.78,brickMain,fired)
 // 右侧窄砖墩（x[+1.34,+2.07]）
 B(1.74,6.658,0,.80,2.476,.74,brickPlinth,fired)
 B(1.725,6.643,.74,.77,2.446,.10,plinthCap,stone)
 B(1.705,6.623,.84,.73,2.406,7.78,brickMain,fired)

 // 门洞上方二层砖体（y 3.92..8.62）与门厅内顶板（z[5.42,7.42], y 3.12..3.92）
 B(.46,6.623,3.92,1.76,2.406,4.70,brickMain,fired)
 B(.46,6.42,3.12,1.76,2.00,.80,plasterCol,stone)

 // 门廊三面微凸砖腰线与檐下砖带
 B(-0.48,7.866,4.46,5.18,.08,.12,brickTrim,fired)
 B(-3.07,4.933,4.46,.08,5.84,.12,brickTrim,fired)
 B(2.11,4.933,4.46,.08,5.84,.12,brickTrim,fired)
 B(-3.07,4.933,8.44,.09,5.84,.16,brickTrim,fired)
 B(2.11,4.933,8.44,.09,5.84,.16,brickTrim,fired)

 // 门上红砖尖头小拱框（y 3.12..3.92，哥特尖拱收分 + 凸出红砖拱圈）
 const archN=9,archH=.80,archDh=archH/archN,archHalf=.88
 for(let i=0;i<archN;i++){
  let t=(i+.5)/archN
  let inner=archHalf*(1-Math.pow(t,1.32))
  let fillW=archHalf-inner
  for(let s of duo){
   // 拱肩砖墙（填实至门墩边，留出中空尖拱口）
   B(.46+s*(inner+fillW*.5),7.623,3.12+i*archDh,fillW+.008,.406,archDh+.005,brickMain,fired)
   // 外凸红砖尖头拱框线脚
   B(.46+s*(inner+.082),7.868,3.12+i*archDh,.168,.082,archDh+.014,brickTrim,fired)
  }
 }
 // 尖拱顶点砖石拱心块与退凹尖拱亮窗框
 B(.46,7.874,3.88,.24,.095,.18,brickTrim,fired)
 B(.46,7.58,3.04,1.76,.14,.10,frameDark)
 B(.46,7.58,3.14,.07,.10,.72,frameDark)
 B(.46,7.56,3.14,1.52,.04,.22,0x273944,pane,.36)
 B(.46,7.56,3.36,1.04,.04,.22,0x273944,pane,.36)
 B(.46,7.56,3.58,.52,.04,.20,0x273944,pane,.36)

 // 凹进去的深门厅内墙、暗色侧门、深木大门与顶灯
 B(-0.39,6.50,.32,.06,2.16,2.80,plasterCol,stone)
 B(1.31,6.50,.32,.06,2.16,2.80,plasterCol,stone)
 B(.46,6.56,3.07,.36,.36,.05,0xfff0c8,bulb,.78)
 // 门厅内左侧暗木门扇
 B(-0.34,6.68,.48,.05,.90,2.12,doorDark)
 B(-0.34,6.68,2.60,.07,.98,.08,0x3a2d27)
 // 门厅尽头深色双开大门（z 5.47）
 B(.46,5.47,.74,1.56,.08,2.24,doorDark)
 B(.46,5.50,.74,.08,.09,2.24,0x3a2d27)
 B(.46,5.50,2.96,1.68,.12,.10,0x3a2d27)
 for(let s of duo){
  B(.46+s*.81,5.50,.74,.10,.12,2.24,0x3a2d27)
  B(.46+s*.12,5.54,1.62,.04,.07,.24,brassHi)
 }
 B(.46,5.51,2.22,1.22,.04,.58,0x2a3f4c,pane,.45)

 // 门口可通行多级石台阶（门外低踏步 z<=8.70，逐级上至门厅地坪 y0.74）
 B(.46,8.26,0,2.04,.88,.16,stepCol,stone)
 B(.46,7.62,0,1.76,.44,.32,0xc0bbb0,stone)
 B(.46,7.20,0,1.76,.44,.48,0xbab5aa,stone)
 B(.46,6.78,0,1.76,.44,.62,0xb4afa4,stone)
 B(.46,6.02,0,1.76,1.12,.74,0xc4bfb4,stone)
 for(let s of duo)B(.46+s*1.05,8.22,0,.10,.80,.22,0xb6b1a6,stone)

 // 门口左侧两块铜色小牌子（上下排布，不加文字）
 B(-0.94,7.84,2.72,.54,.025,.60,brassBack)
 B(-0.94,7.86,2.74,.48,.045,.54,brassHi,cornice)
 B(-0.94,7.84,2.16,.50,.025,.48,brassBack)
 B(-0.94,7.86,2.18,.44,.045,.42,brassLo,cornice)

 // 门廊左前角矮灰石配电/水表箱（呼应实拍16左下角灰箱，紧贴勒脚外侧无穿插）
 B(-3.37,7.20,0,.52,.82,.18,0xaeaaa0,stone)
 B(-3.37,7.20,.18,.46,.76,.96,0xcbc7be,stone)
 B(-3.37,7.59,.28,.34,.04,.74,0x7d7a73)
 B(-3.37,7.20,1.14,.54,.84,.14,0xdcd8cf,cornice)

 // 门廊山花阁楼小百叶通气窗（位于露出的砖砌山花正中）
 B(-0.48,7.85,9.56,.62,.05,.74,0x2a2523,screenWall)
 B(-0.48,7.88,9.48,.76,.12,.09,sillCol,cornice)
 B(-0.48,7.88,10.30,.72,.10,.12,brickTrim,fired)

 // 挑出浅灰混凝土露台底板
 B(4.215,1.42,4.54,4.34,1.68,.20,0xd6d2c8,cornice)
 B(4.215,2.24,4.48,4.36,.10,.08,0xb8b4aa,stone)
 // 白色栏杆上下横杆与两端立柱
 B(4.23,2.10,4.76,4.28,.11,.10,railWhite)
 B(4.23,2.10,5.68,4.30,.14,.12,0xf4f1e9,cornice)
 for(let px of [2.14,6.32])B(px,2.10,4.74,.13,.13,.98,railWhite)
 // 15根均匀排列的白色竖栏杆
 for(let i=0;i<15;i++){
  B(2.32+i*.273,2.10,4.86,.085,.085,.82,railWhite)
 }
 // 露台后退二层红砖墙上的落地玻璃门与高窗（z 0.58）
 win(3.55,.58,4.88,1.38,2.12,0,.58,true)
 win(5.22,.58,5.02,1.24,1.86,0,.34,true)

 // 正面（+z）：门廊左下一层小横窗、二层两扇高窗、左翼双层大窗、右翼偏左单大窗
 win(-1.94,7.826,1.82,1.24,.96,0,.46,true)
 win(-1.86,7.826,4.96,1.26,1.86,0,.64,true)
 win(.46,7.826,4.96,1.38,1.86,0,.38,true)
 win(-4.68,2.04,1.48,1.66,1.98,0,.52,true)
 win(-4.68,2.04,4.96,1.66,1.88,0,.28,true)
 win(3.62,2.04,1.48,1.56,1.98,0,.68,true)

 // 门廊左右侧墙窄窗（x -3.03 朝左、x +2.07 朝右）
 win(-3.03,4.75,1.54,.86,1.72,-H,.32,true)
 win(-3.03,4.75,4.96,.86,1.78,-H,.48,true)
 win(2.07,5.05,1.54,.86,1.72,H,.42,true)
 win(2.07,5.05,4.96,.86,1.78,H,.24,true)

 // 主楼左侧山墙（-x，两开间双层窗）
 for(let wz of [-4.92,-.62]){
  win(-6.92,wz,1.48,1.48,1.98,-H,.36+(wz>0?.22:0),true)
  win(-6.92,wz,4.96,1.48,1.88,-H,.54-(wz>0?.18:0),true)
 }
 // 主楼右侧山墙（+x，两开间避让前端竖排空调）
 for(let wz of [-4.92,-1.05]){
  win(6.92,wz,1.48,1.48,1.98,H,.44+(wz>0?.16:0),true)
  win(6.92,wz,4.96,1.48,1.88,H,.26+(wz>0?.32:0),true)
 }

 // 背面（-z，实际朝南：一整排规整高长窗 + 居中后院小门与两级台阶）
 for(let wx of [-5.00,-2.50,0,2.50,5.00]){
  let v2=.24+((abs(wx*2)+1)%4)*.18
  win(wx,-7.488,4.92,1.46,2.02,PI,v2,true)
  if(wx!==0){
   let v1=.32+((abs(wx*2)+2)%4)*.16
   win(wx,-7.488,1.44,1.46,2.06,PI,v1,true)
  }
 }
 // 背面居中后门与两级石踏步（最远至 z -8.028，严守 >= -8.11）
 at(0,-7.488,PI,()=>{
  B(0,.04,.44,1.36,.07,2.52,doorDark)
  B(0,.07,2.04,1.02,.04,.74,glassCol,sash,.48)
  for(let s of duo)B(s*.73,.08,.44,.10,.14,2.58,frameDark)
  B(0,.08,2.96,1.56,.14,.10,frameDark)
  B(0,.07,3.06,1.72,.13,.18,brickTrim,fired)
  B(0,.16,0,1.72,.32,.44,0xc2bdb2,stone)
  B(0,.43,0,1.86,.22,.22,stepCol,stone)
 })

 // 左翼正面两台老式空调、右山墙前端上下叠放两台老式空调、背面一台
 oldAc(-6.12,2.04,.98,0,.92,.64)
 oldAc(-5.88,2.04,4.34,0,.88,.60)
 oldAc(6.92,1.05,.98,H,.92,.64)
 oldAc(6.92,1.05,4.82,H,.88,.60)
 oldAc(-6.12,-7.488,1.02,PI,.88,.60)

 // 底脚通气口（正面左右翼、门廊两侧、山墙与背面）
 vent(-5.25,2.11,0,.60)
 vent(3.62,2.11,0,.64)
 vent(-3.10,5.45,-H,.56)
 vent(2.14,5.45,H,.56)
 vent(-6.99,-4.92,-H,.60)
 vent(-6.99,-.62,-H,.60)
 vent(6.99,-4.92,H,.60)
 vent(6.99,-1.05,H,.60)
 vent(-3.75,-7.558,PI,.62)
 vent(3.75,-7.558,PI,.62)

 // 竖向红褐色落水管（门廊右内角、右翼前角及背面两角）
 downspout(2.16,2.16,8.56)
 downspout(6.58,2.13,8.56)
 downspout(-6.80,-7.56,8.52)
 downspout(6.80,-7.56,8.52)

 // 主楼檐下轻巧封檐板与挑檐底托（x±7.42, z[-8.008,+2.560]）
 B(0,-2.724,8.52,14.54,10.26,.11,eaveTrim,cornice)
 B(0,-2.724,8.63,14.80,10.52,.05,0x583c32)

 // 主楼传统四坡红褐瓦顶（14层薄瓦阶梯，单层仅0.27厚，轻巧无笨重块感）
 const mN=14,mY0=8.64,mDh=3.78/mN
 for(let i=0;i<mN;i++){
  let t=i/mN
  let mw=14.84-10.18*t
  let md=10.568-10.14*t
  let toneCol=tint(roofTile,.95+t*.14+(i%2)*.022)
  B(0,-2.724,mY0+i*mDh,mw,md,mDh+.008,toneCol,pantile,0)
 }
 // 主屋脊（顶高 exact 12.65）与两端小脊饰
 B(0,-2.724,12.42,5.08,.52,.23,ridgeTile,roof)
 for(let s of duo)B(s*2.46,-2.724,12.44,.32,.58,.21,0x783d2e,roof)

 // 后坡一处低矮红砖烟囱（呼应旧宅群航拍，顶高12.52 <= 12.65）
 B(-2.35,-4.65,10.40,.78,.78,1.98,brickTrim,fired)
 B(-2.35,-4.65,12.38,.92,.92,.14,0x8b4a38,cornice)

 // 门廊纵脊双坡交叉屋顶：露出正面红砖山花，两侧轻巧薄瓦坡向前挑檐0.48至 z8.306
 for(let s of duo)B(-.48+s*2.96,5.22,8.58,.14,6.12,.13,eaveTrim,cornice)
 const pN=10,pY0=8.71,pDh=.278,gabDh=2.84/pN
 for(let j=0;j<pN;j++){
  let yj=pY0+j*pDh
  let outerX=3.03*(1-j*.092)
  let gw=min(5.10,max(.32,(outerX-.44)*2))
  let zBack=2.56-(yj-8.64)/.7154-.45
  let gabD=7.826-zBack
  let roofD=8.306-zBack
  // 内侧砖砌山花逐层收分（至 z7.826 完整显露红砖山花与阁楼气窗）
  B(-0.48,(7.826+zBack)*.5,8.62+j*gabDh,gw,gabD,gabDh+.012,brickMain,fired)
  // 左右两道轻巧薄瓦坡面（向前挑出山花0.48形成真实出檐阴影，y与主屋面错开杜绝闪烁）
  let toneCol=tint(roofTile,.97+j*.013+(j%2)*.02)
  for(let s of duo){
   B(-0.48+s*(outerX-.30),(8.306+zBack)*.5,yj,.60,roofD,pDh+.008,toneCol,pantile,1)
  }
 }
 // 门廊纵脊压瓦与山花前脊饰（后缘嵌入主坡内，无穿出）
 B(-0.48,3.48,11.49,.46,9.72,.19,ridgeTile,roof)
 B(-0.48,8.28,11.51,.50,.30,.20,0x783d2e,roof)
}

// 本部览秀楼：南端三层灰砖山墙主楼（红瓦双坡、米白双柱三角门头、拱门放射窗与可步行灰台阶）+ 北端两层灰砖长楼
function lanXiuFront(){
 at(0,0,H,()=>{
  // 材质色板（贴合实拍青灰砖墙、水泥勒脚、砖红窗眉窗台、红褐瓦坡、米白双柱与浅钢窗）
  const brickWall=0x8c8d89,brickDark=0x7f817d,plinthCol=0xa9a8a2,plinthCap=0xbdbbb4
  const lintelRed=0x8e4738,sillRed=0x7d453a,tileMain=0x8e4c3d,tilePorch=0x7c3e32
  const ridgeCol=0x9a5544,trimCream=0xd9d3c6,soffitDark=0x504945
  const colWhite=0xe7e0d0,colTrim=0xf0eadc,pedestalCol=0xadaaa2,plasterWarm=0xd7ccb7
  const stepCol=0xc4c2bc,glassCol=0x364d5a,sashFrame=0xdce0e2,doorWood=0x3f251c,pipeCol=0x5d6468

  // 局部坐标：南端三层主楼 (x:-15.05..-3.20, z:-7..+7) + 北端两层长楼 (x:-3.16..+15.06, z:-4.76..+5.24)
  const sx=-9.125,sw=11.85,sd=14.0
  const nx=5.95,nz=0.24,nw=18.22,nd=10.0

  // 地面树障覆盖（主体两翼 + 东正门头与台阶范围，保护入口通行）
  cover(sx,0,sw,sd)
  cover(nx,nz,nw,nd)
  cover(sx,8.55,5.1,3.3)

  // 局部辅助：灰砖墙嵌装钢窗（砖红窗眉+窗台、浅白外框、中挺、上亮横挺与自动分格夜灯玻璃）
  function win(x,z,y,w,h,v,transom=true){
   B(x,z+.04,y+h,w+.16,.18,.26,lintelRed,fired)
   B(x,z+.06,y-.14,w+.18,.22,.15,sillRed,cornice)
   B(x,z-.01,y,w,.08,h,sashFrame,wall)
   B(x,z+.02,y+.08,w-.16,.06,h-.16,glassCol,sash,v)
   B(x,z+.05,y+.06,.06,.04,h-.12,sashFrame,wall)
   if(transom)B(x,z+.05,y+h*.68,w-.12,.04,.06,sashFrame,wall)
  }

  // 局部辅助：三角山墙阁楼百叶开口（只开口不加层）
  function louver(x,z,y,w,h){
   B(x,z+.04,y+h,w+.14,.16,.20,lintelRed,fired)
   B(x,z+.05,y-.11,w+.16,.18,.12,sillRed,cornice)
   B(x,z-.01,y,w,.08,h,0xc6c3bc,wall)
   B(x,z+.03,y+.06,w-.12,.06,h-.12,0x3c4146,screenWall)
  }

  // 局部辅助：门头米白古典柱（柱基+双段略收分柱身+柱颈柱头+顶板）
  function col(x,z,y0){
   B(x,z,y0,.64,.64,.14,colTrim,cornice)
   B(x,z,y0+.14,.52,.52,.14,colWhite,stone)
   B(x,z,y0+.28,.44,.44,.90,colWhite,stone)
   B(x,z,y0+1.18,.40,.40,1.115,colWhite,stone)
   B(x,z,y0+2.295,.54,.54,.20,colTrim,cornice)
   B(x,z,y0+2.495,.70,.70,.14,colTrim,cornice)
  }

  // 局部辅助：确定性夜灯亮度
  const glow=(a,b)=>0.16+((a*7+b*5+3)%9)*0.085

  B(sx,0,0,sw+.16,sd+.16,.90,plinthCol,stone)
  B(sx,0,.88,sw+.24,sd+.24,.10,plinthCap,cornice)
  B(sx,0,.90,sw,sd,10.25,brickWall,fired)
  // 南北两侧檐下砖饰线脚与浅色檐底
  for(let s of duo){
   B(sx+s*(sw*.5+.09),0,10.88,.20,sd+.16,.18,brickDark,fired)
   B(sx+s*(sw*.5+.26),0,11.04,.54,sd+.96,.14,trimCream,cornice)
  }
  // 东西山墙底角微出挑檐头回折
  for(let s of duo)for(let t of duo){
   B(sx+s*(sw*.5+.32),t*(sd*.5+.24),10.94,.62,.48,.22,trimCream,cornice)
  }

  // 南楼东西向双坡红瓦屋顶与三角砖山墙（8级像素坡面，屋脊顶高 14.88 <= 15.07）
  const sRoofW=sw+1.16,sRoofD=sd+1.16,sSteps=8,sRise=3.36,sDz=sRise/sSteps
  for(let i=0;i<sSteps;i++){
   let y0=11.15+i*sDz
   let xOut=(sRoofW*.5)*(1-i/sSteps)
   let xIn=max(.02,(sRoofW*.5)*(1-(i+1)/sSteps)-.24)
   let bw=min(sw,2*((sRoofW*.5)*(1-(i+.5)/sSteps)-.06))
   if(bw>.15)B(sx,0,y0,bw,sd,sDz+.016,brickWall,fired)
   let rw=xOut-xIn,rc=(xOut+xIn)*.5
   let cTile=tint(tileMain,.96+i*.016)
   for(let s of duo){
    B(sx+s*rc,0,y0+.06,rw,sRoofD,sDz+.08,cTile,pantile,1)
    for(let t of duo)B(sx+s*rc,t*(sd*.5+.28),y0-.07,rw,.44,.14,trimCream,cornice)
   }
  }
  B(sx,0,14.58,.62,sRoofD+.14,.30,ridgeCol,roof)

  // 紧贴南楼北墙 x=-3.20 起至 x=15.06，杜绝共面重叠与缝隙
  const nwJoin=18.26,nxJoin=5.93
  B(6.01,nz,0,18.26,nd+.16,.90,plinthCol,stone)
  B(6.05,nz,.88,18.26,nd+.24,.10,plinthCap,cornice)
  B(nxJoin,nz,.90,nwJoin,nd,6.98,brickWall,fired)
  // 东西两侧檐口线脚与暗色檐底阴影
  for(let s of duo){
   B(5.96,nz+s*(nd*.5+.08),7.56,18.32,.18,.16,brickDark,fired)
   B(6.07,nz+s*(nd*.5+.24),7.72,18.54,.54,.16,trimCream,cornice)
   B(6.09,nz+s*(nd*.5+.42),7.70,18.58,.20,.08,soffitDark,wall)
  }

  // 北楼南北向双坡红瓦屋顶与北山墙（6级像素坡面，北檐出挑至 x=15.64 < 16.1）
  const nRoofW=18.84,nRoofX=6.22,nRoofD=nd+1.12,nSteps=6,nRise=2.40,nDz=nRise/nSteps
  for(let i=0;i<nSteps;i++){
   let y0=7.88+i*nDz
   let zOut=(nRoofD*.5)*(1-i/nSteps)
   let zIn=max(.02,(nRoofD*.5)*(1-(i+1)/nSteps)-.22)
   let bd=min(nd,2*((nRoofD*.5)*(1-(i+.5)/nSteps)-.06))
   if(bd>.15)B(nxJoin,nz,y0,nwJoin,bd,nDz+.016,brickWall,fired)
   let rd=zOut-zIn,rc=(zOut+zIn)*.5
   let cTile=tint(tileMain,.96+i*.018)
   for(let s of duo){
    B(nRoofX,nz+s*rc,y0+.05,nRoofW,rd,nDz+.08,cTile,pantile,0)
    B(15.34,nz+s*rc,y0-.07,.44,rd,.14,trimCream,cornice)
   }
  }
  B(nRoofX+.04,nz,10.34,nRoofW+.08,.56,.28,ridgeCol,roof)

  const pz=sd*.5
  // 门廊平台（z=7.00..9.08, 高0.56）+ 3级前置可步行灰色台阶（z=9.08..9.98 < 10.3，每级高差0.14）+ 暗红门垫
  B(sx,8.04,0,4.62,2.08,.56,stepCol,stone)
  for(let j=0;j<3;j++){
   let stepZ=9.23+j*.30,stepH=0.42-j*.14
   B(sx,stepZ,0,4.40,.30,stepH,tint(stepCol,1-.024*(j%2)),stone)
  }
  B(sx,7.96,.56,2.16,1.12,.03,0x6e3130,wall)

  // 两侧灰石柱墩坐于平台之上 + 压顶 + 每侧前后米白双柱（共4根独立古典柱）
  for(let s of duo){
   let cx=sx+s*1.72
   B(cx,8.04,.56,.88,2.08,.48,pedestalCol,stone)
   B(cx,8.04,1.04,.98,2.18,.10,plinthCap,cornice)
   col(cx,8.70,1.14)
   col(cx,7.52,1.14)
   // 门头纵梁
   B(cx,8.08,3.775,.52,2.16,.24,colWhite,cornice)
  }
  // 门头前额枋、深色吊顶与门廊暖灯
  B(sx,8.78,3.775,4.24,.48,.24,colWhite,cornice)
  B(sx,7.98,3.955,3.56,1.96,.10,soffitDark,wall)
  B(sx,7.98,3.875,.24,.24,.08,0xffe8a8,bulb,.85)

  // 小三角红瓦门头（6级，顶高 5.185，位于二层中窗台下方）
  const pRoofW=5.04,pRoofD=2.36,pRoofZ=pz+pRoofD*.5,pSteps=6,pRise=1.01,pDz=pRise/pSteps
  for(let i=0;i<pSteps;i++){
   let y0=3.995+i*pDz
   let xOut=(pRoofW*.5)*(1-i/pSteps)
   let xIn=max(.02,(pRoofW*.5)*(1-(i+1)/pSteps)-.20)
   let tw=min(4.10,2*((pRoofW*.5)*(1-(i+.5)/pSteps)-.14))
   if(tw>.14)B(sx,7.94,y0,tw,1.88,pDz+.014,plasterWarm,stone)
   let rw=xOut-xIn,rc=(xOut+xIn)*.5
   for(let s of duo)B(sx+s*rc,pRoofZ,y0+.04,rw,pRoofD,pDz+.06,tint(tilePorch,.96+i*.02),pantile,1)
  }
  B(sx,pRoofZ+.03,5.005,.36,pRoofD+.10,.18,ridgeCol,roof)

  // 门廊内米黄抹灰门套、深木双开玻璃门、半圆拱券与放射窗棂（逐层微错避闪烁）
  for(let s of duo)B(sx+s*1.12,pz+.06,.56,.68,.14,2.94,plasterWarm,stone)
  B(sx,pz+.06,3.30,2.92,.14,.675,plasterWarm,stone)
  B(sx,pz+.02,.56,1.62,.06,2.86,0x241713,wall)
  for(let s of duo){
   B(sx+s*.40,pz+.05,.56,.76,.06,1.98,doorWood,wall)
   B(sx+s*.40,pz+.07,1.18,.48,.04,1.20,0x2d4452,pane,.74)
   B(sx+s*.08,pz+.11,1.44,.04,.06,.24,0xc9a86a,cornice)
  }
  B(sx,pz+.08,2.50,1.64,.08,.09,0x4b2f23,wall)
  // 半圆拱门放射窗玻璃 + 砖灰券拱线脚 + 5道放射窗棂
  B(sx,pz+.05,2.58,1.50,.04,.26,0x304756,pane,.80)
  B(sx,pz+.05,2.84,1.26,.04,.24,0x304756,pane,.80)
  B(sx,pz+.05,3.08,.82,.04,.18,0x304756,pane,.80)
  at(sx,pz+.06,0,()=>{
   vault(1.56,.78,.14,plasterWarm,stone,4)
  },2.54)
  at(sx,pz+.08,0,()=>{
   archTrim(1.56,.78,.13,.14,colTrim,cornice,6)
  },2.54)
  B(sx,pz+.09,2.54,.24,.05,.14,0x4b2f23,wall)
  B(sx,pz+.09,2.56,.045,.045,.72,0x4b2f23,wall)
  for(let [dx,dy] of [[.62,.36],[.36,.62],[-.36,.62],[-.62,.36]]){
   overheadBar(sx,pz+.09,2.56,sx+dx,pz+.09,2.56+dy,.042,0x4b2f23)
  }

  const sBays=[sx-3.68,sx,sx+3.68]
  // 南楼东正面：一层2窗、二层3窗、三层3短窗、阁楼百叶
  win(sBays[0],pz,1.48,1.80,2.42,glow(0,1),true)
  win(sBays[2],pz,1.48,1.80,2.42,glow(2,1),true)
  for(let i=0;i<3;i++){
   win(sBays[i],pz,5.26,1.80,2.26,glow(i,2),true)
   win(sBays[i],pz,8.88,1.80,1.48,glow(i,3),false)
  }
  louver(sx,pz,12.15,.80,.94)

  // 实拍保留的两块小型牌子（左：门头左柱旁浅灰石牌；右：一层右窗外侧小型白牌，不放巨型招牌）
  B(sx-2.46,pz+.03,2.50,.56,.06,.46,0xc9c4b8,stone)
  B(sx-2.46,pz+.06,2.62,.42,.02,.22,0x948f85,wall)
  B(sx+5.22,pz+.03,2.84,.50,.05,.32,0xdce0e2,cornice)
  B(sx+5.22,pz+.06,2.94,.36,.02,.10,0x586269,wall)

  // 北楼东正面（z=nz+nd/2=5.24）：二层5窗贴近转角起排，一层按实拍首窗错位+向北延续校史女宿韵律
  const nEastZ=nz+nd*.5
  const nBays2=[-1.55,2.05,5.65,9.25,12.85]
  const nBays1=[0.35,5.65,9.25,12.85]
  for(let i=0;i<nBays2.length;i++)win(nBays2[i],nEastZ,4.92,1.62,2.02,glow(i+3,2),true)
  for(let i=0;i<nBays1.length;i++)win(nBays1[i],nEastZ,1.46,1.62,2.18,glow(i+4,1),true)

  // 南楼南立面（局部 -x，面对南侧小路）：4开间3层规整灰砖钢窗
  at(sx-sw*.5,0,-H,()=>{
   for(let i=0;i<4;i++){
    let u=-4.65+i*3.10
    win(u,0,1.48,1.66,2.42,glow(i+1,1),true)
    win(u,0,5.26,1.66,2.26,glow(i+2,2),true)
    win(u,0,8.88,1.66,1.48,glow(i+3,3),false)
   }
  })

  // 南楼西背面（局部 -z，对称山墙+百叶+次入口）
  at(sx,-sd*.5,PI,()=>{
   win(-3.68,0,1.48,1.80,2.42,glow(1,1),true)
   win(3.68,0,1.48,1.80,2.42,glow(3,1),true)
   for(let i=0;i<3;i++){
    let u=(i-1)*3.68
    win(u,0,5.26,1.80,2.26,glow(i+2,2),true)
    win(u,0,8.88,1.80,1.48,glow(i+1,3),false)
   }
   louver(0,0,12.15,.80,.94)
   // 西侧次入口木门与两级矮台阶
   B(0,.04,2.88,1.76,.18,.26,lintelRed,fired)
   B(0,.02,.32,1.52,.10,2.56,doorWood,wall)
   B(0,.06,1.46,1.04,.04,1.16,glassCol,pane,.52)
   B(0,.20,0,2.10,.40,.32,stepCol,stone)
   B(0,.57,0,2.10,.34,.16,tint(stepCol,.96),stone)
  })

  // 北楼西背面（局部 -z，5开间2层+后门雨篷与外机）
  at(0,nz-nd*.5,PI,()=>{
   for(let i=0;i<nBays2.length;i++){
    let u=-nBays2[i]
    win(u,0,4.92,1.62,2.02,glow(i+5,2),true)
    if(i!==2)win(u,0,1.46,1.62,2.18,glow(i+6,1),true)
   }
   // 背面居中服务门与小挑板
   let dx=-nBays2[2]
   B(dx,.04,2.82,1.64,.16,.24,lintelRed,fired)
   B(dx,.02,.28,1.42,.10,2.54,doorWood,wall)
   B(dx,.46,2.92,2.24,.96,.18,plinthCap,cornice)
   B(dx,.36,0,1.96,.72,.28,stepCol,stone)
   acUnits(-.25,.30,1.55,2,3.45)
   acUnits(-11.05,.30,1.55,2,3.45)
  })

  // 北楼北山墙（局部 +x=15.06）：两开间2层窗+阁楼小百叶
  at(15.06,nz,H,()=>{
   for(let s of duo){
    win(s*2.35,0,1.46,1.62,2.18,glow(s+2,1),true)
    win(s*2.35,0,4.92,1.62,2.02,glow(s+3,2),true)
   }
   louver(0,0,8.45,.72,.82)
  })

  // 南楼北墙西外露翼（z=-6.08 处二三层窄窗，避开北楼西檐口，增强侧面层次）
  at(sx+sw*.5,0,H,()=>{
   win(6.08,0,5.26,1.04,2.26,glow(6,2),true)
   win(6.08,0,8.88,1.04,1.48,glow(7,3),false)
  })

  // 实拍细节：门头右角与两翼转角竖向雨水管
  for(let [px,pz2,ph] of [
   [sx+2.24,pz+.06,10.95],
   [sx+sw*.5+.04,nEastZ+.16,7.65],
   [sx-sw*.5-.06,pz-.16,10.95],
   [15.02,nEastZ+.06,7.65],
   [15.02,nz-nd*.5-.06,7.65]
  ]){
   B(px,pz2,.10,.10,.10,ph,pipeCol,wall)
  }
 })
}

// 钟楼西侧龙泉，面向览秀楼。石桥是可通过的小石券，溪流两侧不设栏杆。
function longQuanRocks(){
 const grey=0x847c6d,light=0xb7ad97,lime=0x989681
 function rock(x,z,s,y,a,stalk=false){
  const d=s*(.637+.196*cos(51*x)),dx=cos(17*x)*s*.149,c=[grey,0x777365,0x92897a,0x8a8878][floor(abs(x+z)*6)%4]
  at(x,z,a,()=>{
   B(0,0,0,.83*s,d,y*.62,c,stone)
   B(.06*s,.1*d,y*.219,.94*s,d*.847,y*.432,tint(c,.98),stone,0,.178*cos(z))
   B(dx,.082*d,y*.491,s*.616,d*.964,y*.411,tint(c,1.14),stone,0,-.238*sin(x))
   B(dx*1.561,.012*d,y*.871,s*.349,d*.785,y*.129,tint(c,1.22),stone)
   if(stalk){
    B(-.365*s,-.12*d,y*.029,s*.489,d*.863,y*.28,c,stone,0,-.431)
    B(.418*s,.127*d,y*.026,.397*s,d*.57,y*.427,tint(c,.92),stone,0,.45)
   }
  })
 }
 function gravel(ps,w,rise){
  let poly=ps.map(([x,z])=>dot(x,z))
  road(poly,w,-2,{rise})
  track(poly,w+.31,'#aab071')
  track(poly,w,'#d5c6aa')
  for(let i=1;i<ps.length;i++){
   let [x,z]=ps[i-1],[u,v]=ps[i],dx=u-x,dz=v-z,n=ceil(hypot(dx,dz)/.817),a=atan2(dx,dz)
   for(let j=0;j<n;j++){
    let q=(j+.5)/n,r=.118*sin(9.4*j+3.31*i)
    B(x+dx*q+r*cos(a),z+dz*q-r*sin(a),-.017,w*(.642+.139*cos(q+i)),.557+r,.054+.02*cos(6.86*i+2*j),j%2?0xc2b79e:0xc7bba6,stone,0,a+.269*sin(x+j))
   }
  }
 }
 // 从钟楼、览秀楼及南北两条路通入园内的碎石小径。
 gravel([[-18.551,5.236],[-15.664,5.236],[-12.738,6.413],[-9.096,6.395],[-6.614,6.373],[-4.438,5.084],[-2.123,2.656],[1.66,3.05],[4.976,5.161],[10.614,7.293],[16.125,7.013],[20.441,5.481],[25.773,5.594],[27.449,5.683]],1.66,[0,0,0,.792,0,0,0,0,0,0,0,0,0])
 gravel([[-2.138,2.745],[-4.896,.827],[-6.197,-1.643],[-6.171,-5.729],[-4.821,-8.932],[-3.448,-11.616]],1.71)
 gravel([[1.66,3.05],[.852,6.61],[-.71,9.83],[-1.376,14.984],[-1.37,18.326]],1.627)
 const creek=[[-10.518,-7.168],[-10.872,-5.619],[-9.573,-3.484],[-10.203,-.506],[-9.291,2.639],[-9.1,4.894],[-9.084,7.989],[-8.707,9.271],[-7.527,10.561],[-7.722,12.988]]
 const wc=creek.map(v=>dot(...v))
 track(wc,2.684,'#827762');track(wc,1.79,'#598b86')
 for(let i=1;i<creek.length;i++){
  let [x,z]=creek[i-1],[u,v]=creek[i]
  const n=ceil(hypot(u-x,v-z)/.96)
  B((x+u)*.5,(z+v)*.5,-.024,1.923,hypot(u-x,v-z)+.324,.079+.003*i,0x4b8380,lake,0,atan2(u-x,v-z))
  for(let j=0;j<n;j++)for(let s of duo){
   const a=(j+.5)/n,q=z+(v-z)*a,f=sin(i*23.3-j*4.67+s*2.56)
   if(q>4.612&&q<8.113)continue
   rock(x+(u-x)*a+s*(1.017+.103*f),q,1.128+.2*f,.535+.229*f,.648*f)
  }
 }
 // 轻微隆起的拱桥。两端与堤岸基本平齐，桥腹留水隙。
 at(-9.096,6.395,0,()=>{
  for(let s of duo){
   B(s*1.518,.031,.023,.749,2.462,.322,0x978e7b,stone)
   for(let k of duo)rock(s*1.244,k*1.209,.716,.604,.268*k)
  }
  for(let j=-8;j<=8;j++){
   const h=.182+.61*(1-(j/8)**2),t=abs(j)
   B(j*.264,0,h-.191,.27,1.974,.191,t%4===2?0xbcb8a9:0xd2cbbc,stone)
   if(t<7)B(j*.264,0,h-.429,.27,1.698,.239,0x989386,stone)
  }
 })
 // 竖向石额。繁体「龍」与照片相同，字面略向东南。
 at(0,0,-.206,()=>{
  B(0,0,0,1.978,1.316,.162,grey,stone)
  B(.014,0,.161,1.618,1.031,.319,0x8b8270,stone)
  B(.059,0,.483,1.248,.767,.219,0x817564,stone)
  for(let j=0;j<12;j++){
   let w=1.21+.442*sin(PI*j/11)-max(j-9,0)*.21-.124*cos(1.22*j)
   B(.104*sin(j*.705)-.04,0,.694+j*.241,w,.65,.243,tint(0xab9772,1+.021*sin(j*2)),stone)
  }
  B(.142,-.09,3.478,.696,.502,.212,0xad9b7e,stone)
  lettering(-.044,.356,2.169,'龍泉',1.972,.973,0x165446,true,false,true)
 })
 at(-3.548,-1.196,.42,()=>{
  B(0,0,0,.711,.677,2.873,0xb39974,stone)
  B(-.123,-.043,2.82,.466,.587,.245,0xb39f7f,stone)
  for(let i=0;i<16;i++)B(.075*sin(i*2.34),.34,.379+i*.144,.216+.147*sin(i*5),.048,.061,0x938262)
 })
 // 石片构成的圆洞，保留正中新旧石径的通路。
 at(-6.191,-3.331,-.106,()=>{
  const r=2.262,y=2.108
  for(let j=0;j<32;j++){
   let a=(j+.5)*TAU/32,u=r*sin(a),h=y+r*cos(a)
   if(h<.082)continue
   let b=(j+1)*TAU/32,c=j*TAU/32
   overheadBar(r*sin(c),0,y+r*cos(c),r*sin(b),0,y+r*cos(b),.316,j%5===2?light:lime)
   B(u,-.125,h-.192,.351,.416,.468,tint(grey,1.07+.126*sin(j*3)),stone,0,sin(j)*.391)
  }
  for(let s of duo){
   rock(2.308*s,-.064,.988,1.412,.394*s,true)
   rock(2.754*s,.29,.733,.843,-.11*s)
  }
 })
 for(let [x,z,w,h,a] of [[-8.786,-2.889,1.654,1.964,.2],[-3.565,-4.492,.941,1.928,-.78],[-1.898,-3.836,1.59,.895,-.18],[5.41,-4.19,1.742,1.828,.73],[6.64,-4.34,1.107,1.004,.8],[2.82,-9.718,1.326,1.27,.27],[-7.56,-8.21,.754,1.135,.98],[-11.87,-3.956,1.672,.923,.39],[-10.04,11.337,1.493,1.528,.847]])rock(x,z,w,h,a,true)
 for(let s of duo)B(4.672+s*1.061,1.215,0,.329,.752,.689,grey,stone)
 B(4.672,1.214,.664,3.04,.904,.218,0x9b907c,stone)
 soft(-3.68,.159,8.84,4.946,0,.636)
}

// 东吴路西端。西门内的自助银行和蕴秀楼一楼邮局相邻。
function campusMailbox(){
 const jade=0x124939,trim=0xe1e0d4
 B(0,.05,2.546,4.456,.316,1.286,trim,6)
 B(0,.215,2.596,4.334,.146,1.17,jade,6)
 lettering(.076,.321,3.431,'中国邮政',2.501,.524,0xf9f3dc)
 lettering(.076,.321,2.952,'CHINA POST',2.487,.202,0xf5f2e4)
 for(let x of [-1.691,1.716]){
  B(x,-.113,.042,.744,.188,2.528,trim,6)
  B(x,-.006,1.674,.613,.153,.647,jade,6)
  for(let j=0;j<6;j++)B(x,.002,.461+j*.194,.402,.092,.031,0x6b7264)
 }
 B(0,-.219,.096,2.732,.183,2.448,0x435f58,curtain,.571)
 B(0,-.112,.147,2.599,.046,2.319,0x648986,pane,.297)
 B(0,.102,.023,3.965,.762,.135,0xaea699,stone)
 for(let x of [-1.294,-.474,.481,1.297])B(x,-.066,.104,.05,.082,2.391,0x373c37)
 B(0,-.054,.938,2.592,.064,.071,0x1c583d)
 for(let s of duo){
  B(s*.097,-.021,.847,.039,.098,.819,0x242d26)
  B(s*.109,.026,1.118,.034,.041,.481,0xc9c9bb)
  B(s*.893,-.034,1.829,.58,.087,.283,0xb9ccbe)
  B(s*.893,.013,1.943,.469,.047,.067,0x195941)
 }
 B(.925,.082,.144,.498,.163,.672,0xd2b048)
 B(.923,.17,.513,.136,.049,.167,0x785f31)
 B(.923,.17,.348,.383,.056,.043,0x80603e)
 for(let s of duo){
  B(s*1.715,.113,1.052,.497,.119,.072,0xabac92)
  B(s*1.715,.121,1.924,.361,.067,.052,0xd9d3bf)
 }
 // 邮局门外的两根细树干，树冠高于门头。
 for(let s of duo){
  let x=s<0?-1.116:1.912,z=s<0?2.746:.772,h=s<0?6.78:5.937
  B(x,z,.009,.318,.319,.382,0x817666)
  overheadBar(x,z,.251,x+.107*s,z+.11,h*.558,.212,0x635241)
  for(let t of duo){
   let u=x+1.113*t,v=z+.412*t
   overheadBar(x+.089*s,z+.092,h*.397,u,v,h-.138,.136,0x574535)
   B(u,v,h-1.121,2.317,2.361,1.721,0xd9dcca,65,.347+.036*t,.624*s)
   B(u+.136*t,v,h+.101,1.932,2.011,1.32,0xecf0d3,65,.272,.863*s)
   B(u+.63*t,v+.467,h-.335,1.617,1.371,.924,0xd9e5c2,65,.273,.337)
   B(u+.11,v+.31,h+1.316,.984,1.321,.426,0xf1eaca,65,.303,.517*t)
  }
 }
 // 入口外的绿色邮筒。
 at(-2.542,.868,.24,()=>{
  for(let i=0;i<4;i++){
   B(0,0,i*.002,.328,.621,.146,jade,6,0,PI*i/4)
   B(0,0,.128+i*.003,.294,.539,1.221,tint(jade,1.118),0,0,PI*i/4)
   B(0,0,1.328+i*.003,.332,.649,.089,0x195541,6,0,PI*i/4)
  }
  B(0,.245,1.04,.409,.056,.115,0x1f2825)
  B(0,.226,.597,.296,.107,.271,0xbac8b2)
  B(0,0,1.417,.444,.427,.109,0x20523e,5)
 })
}
function westBankBranch(){
 const blue=0x253c70,pearl=0xe3ded4,glass=0x658590
 cover(0,0,5.96,6.3)
 B(0,0,0,5.923,6.227,6.837,0xa6a39c,stone)
 B(0,.01,6.756,6.131,6.471,.248,0x777777,5)
 B(0,3.126,3.932,4.379,.211,2.529,glass,curtain,.35)
 B(0,3.105,.135,5.672,.213,2.806,pearl,6)
 B(.604,3.232,.213,4.099,.081,2.526,0x4f6666,curtain,.421)
 for(let x of [-1.457,-.533,.605,1.747,2.657])B(x,3.296,.134,.065,.078,2.589,0xadb4b2)
 B(.601,3.339,1.261,4.061,.03,.059,0x1a8067)
 B(.601,3.339,1.209,4.061,.03,.039,0x19436d)
 B(-2.136,3.223,.187,1.018,.159,2.302,0x733434)
 B(-2.126,3.321,1.622,.673,.077,.462,0x332c2e)
 B(-1.677,3.362,.42,.391,.144,2.046,blue)
 lettering(-1.671,3.453,2.18,'24',.362,.246,0xffcc56,false,true)
 B(0,3.277,2.832,6.016,.514,1.469,blue,6)
 lettering(.414,3.559,3.793,'交通银行',3.138,.543,0xe9eff4,false,true,true)
 for(let j=0;j<12;j++){
  let a=j*PI/6
  if(j!==8&&j!==9)B(-1.908+.326*cos(a),3.556,3.447+.327*sin(a),.117,.082,.244,0xf0f1ea,6,0,0)
 }
 B(-2.223,3.546,3.488,.128,.083,.493,0xf0f1ea)
 B(-1.832,3.583,3.332,.385,.058,.103,0xf0f1ea)
 B(-1.973,3.583,3.416,.138,.057,.093,0xf0f1ea)
 lettering(.394,3.559,3.214,'BANK OF COMMUNICATIONS',3.633,.179,0xf5f6ee,false,true)
 for(let x of [-2.163,0,2.163])B(x,3.407,2.768,.312,.221,.078,0xfff5df,bulb,.844)
 B(.012,3.392,0,5.999,.635,.148,0xc7c5bf,stone)
 at(2.963,0,H,()=>{
  for(let u of [-1.416,1.416])B(u,.052,4.058,1.129,.15,1.728,glass,sash,.332)
  B(.097,.113,2.57,1.32,.37,.924,0xdbdcd7,condenser)
 })
 // 从里向外看，银行蓝招牌右端的粉墙一直延伸到最南的石柱。
 B(4.472,2.983,.006,3.1,.394,3.036,0xb9b3a6,stone)
 B(4.472,2.977,.008,3.11,.421,.464,0x8d8980,stone)
 B(4.472,2.982,2.962,3.112,.499,.141,0x928d86,6)
 B(3.069,3.219,.169,.103,.109,3.048,0xd4cec1,6)
 B(.536,.012,6.859,5.086,6.028,.219,0x999a90,roof)
 cover(4.472,2.982,3.1,.392)
 // 巷口凸出的一开间青砖楼。银行一旁是浅色金属框的双门。
 const ash=0x898784
 cover(-4.128,-.926,2.328,8.075)
 B(-4.128,-.926,.006,2.328,8.075,6.92,ash,fired)
 B(-4.128,3.117,.071,1.654,.205,2.56,0xb3afaa,6)
 B(-4.128,3.214,.178,1.515,.084,2.364,0x526161,pane,.199)
 B(-4.128,3.279,.17,.079,.065,2.386,pearl)
 for(let u of duo)B(-4.128+.083*u,3.334,1.037,.037,.078,.457,0x474747)
 B(-4.128,3.218,.005,1.708,.434,.137,0xb2aca3,stone)
 // 蓝招牌背后的侧楼在旧照片中仍保留红砖过梁，山墙沿着墙角向后收。
 B(-1.259,-2.088,6.887,8.041,7.172,6.394,0x858484,fired)
 B(-1.264,-5.637,.007,8.015,.062,6.915,0x7d7b78,fired)
 B(-1.257,-4.361,.006,7.931,2.51,6.897,0x868483,fired)
 B(-1.259,-2.088,13.266,8.714,7.938,.25,0x9a4e3d,6)
 for(let j=0;j<6;j++)B(-1.259,-2.088,13.481+j*.341,8.864-j*1.305,8.168-j*1.253,.361,j%2?0x8c9694:0x848d8b,pantile,1)
 B(-1.259,-2.088,15.531,2.207,.481,.137,0x8e8e88,6)
 function light(q,y,w,t){
  B(q,.017,y,w,.165,1.827,0x566a69,sash,t)
  B(q,.133,y,.063,.087,1.822,0xccccbe)
  B(q,.123,y+1.144,w,.076,.068,0xc9c5b9)
  B(q,.109,y+1.817,w+.252,.235,.19,0xa75e42,fired)
  B(q,.108,y-.106,w+.163,.279,.115,0xada89d,6)
 }
 at(-4.138,3.124,0,()=>light(0,4.13,1.086,.365))
 for(let j of [0,1]){
  let y=7.721+3.241*j
  at(-1.246,1.499,0,()=>{for(let n of [-1,0,1])light(n*2.711,y,1.187,.388+.25*n+.167*j)})
  at(-1.246,-5.667,PI,()=>{for(let n of [-1,0,1])light(n*2.71,y,1.006,.232+.091*n+.137*j)})
  for(let s of duo)at(-1.263+s*4.023,-2.094,s*H,()=>{
   for(let t of duo)light(1.897*t,y,1.048,.351+t*.16+j*.135)
  })
 }
 at(-5.312,-1.211,-H,()=>{
  for(let j of [0,1])for(let x of [-2.891,-.403,2.493])light(x,1.046+j*3.37,.935,.537+.106*x)
 })
 // 白色铝合金窗扇，自动门外的两根拉手。
 for(let i=-2;i<=2;i++)B(i*.733,3.268,4.134,.052,.067,2.36,pearl)
 for(let t of duo){
  B(.601+t*.106,3.412,.796,.038,.094,1.133,pearl)
  B(.601+t*1.655,3.374,2.132,.471,.053,.192,0xebe8db)
  B(.601+t*1.655,3.406,2.175,.393,.032,.052,0x386079)
 }
 B(-2.167,3.305,.019,1.177,.808,.107,0xa49f98,stone)
 lettering(-1.67,3.451,1.442,'自助银行服务',1.334,.19,0xf6c85f,true,true)
 B(2.757,3.202,2.67,.168,.34,.19,0x676863)
 B(2.757,3.403,2.697,.143,.248,.141,0xd7d4c6)
 // 路面内的深铁灰井盖。
 for(let i=0;i<4;i++)B(-.17,4.882,.008+i*.001,.384,.772,.03,0x5e605c,0,0,i*PI/4)
 for(let j=-2;j<=2;j++)B(-.171+j*.097,4.883,.042,.044,.492,.007,0x797971)
}

// 以东面的开口组织平面。西侧为讲堂大跨，北翼靠近龙泉。
function jingYunCourt(){
 const ash=0xadada8,stoneGrey=0x93918d,band=0x935444,redwood=0x704237,paneCol=0x365252,celadon=0x8eaea0
 function casement(x,z,ang,y,w,h,i){
  at(x,z,ang,()=>{
   B(.013,.068,y,w+.11,.193,h+.123,redwood)
   B(0,.182,y+.083,w-.121,.068,h-.063,paneCol,3,.171+(.65*(i%4)/4))
   for(let s of duo)B(w*.185*s,.207,y+.051,.057,.094,h-.006,redwood)
   B(0,.227,y+h*.724,w,.096,.089,redwood)
   B(0,.233,y+h*.861,w,.051,.052,redwood)
   B(0,.157,y-.117,w+.334,.48,.164,0xc0bbae,stone)
  })
 }
 function hallRoof(w,d,y,rise,steps,col){
  let m=min(w,d),v=rise/steps
  B(0,0,y-.286,w-.17,d-.146,.353,0x445756,6)
  for(let j=0;j<steps;j++){
   const t=j/steps
   B(0,0,y+v*j,w-(m-.5)*t,d-(m-.5)*t,v+.014,tint(col,.982+t*.129),13,w<d?1:0)
  }
  B(0,0,y+rise-.013,w-m+1.274,d-m+1.189,.277,0x9db7ac,5)
 }
 function body(w,d,h,c){
  cover(0,0,w,d)
  B(0,0,0,w+.179,d+.173,.69,stoneGrey,stone)
  B(0,0,.633,w+.278,d+.257,.124,0xb7b1a4,cornice)
  B(0,0,.715,w,d,h-.69,c,fired)
  B(0,0,3.826,w+.115,d+.097,.254,band,fired)
  B(0,0,h-.267,w+.395,d+.293,.235,0xccccc1,6)
 }
 at(-4.686,0,0,()=>{
  body(12.172,29.656,4.984,0xaaaca9)
  for(let s of duo){
   for(let j=0;j<3;j++)casement(-3.673+j*3.681,14.828*s,s>0?0:PI,1.348,1.91,2.389,j+1)
   for(let j=0;j<6;j++){
    if(s<0)casement(s*6.086,-11.638+j*4.664,H*s,1.386,2.048,2.355,j+3)
   }
  }
  hallRoof(13.294,30.722,5.062,2.926,9,0x85a498)
  for(let s of duo)B(-6.21,s*14.624,.203,.159,.162,4.629,0xe7e5d8)
 })
 for(let s of duo)at(6.073,s*10.175,0,()=>{
  body(9.365,9.532,4.925,ash)
  for(let j=-1;j<=1;j++){
   casement(j*2.468-.517,s*4.766,s>0?0:PI,1.291,1.638,2.478,j+3)
   if(j)casement(j*2.774,-s*4.766,s>0?PI:0,1.244,1.643,2.531,j+3)
  }
  at(0,-s*4.766,s>0?PI:0,()=>{
   B(0,.07,.271,1.628,.257,3.182,redwood)
   B(0,.234,1.662,1.432,.104,1.798,paneCol,sash,.47)
   B(0,.651,3.689,2.819,1.511,.172,celadon,5)
   steps(2.336,1.123,.35,2)
  })
  for(let i=0;i<4;i++)casement(4.684,(i-1.5)*2.226,H,1.298,1.436,2.471,i+5)
  for(let z of [-4.523,4.514]){
   B(4.816,z,.131,.131,.117,4.439,0xe3e3dc)
   B(4.949,z,4.558,.393,.141,.173,0xe3e3dc)
   B(5.101,z,4.727,.129,.141,.255,0xe3e3dc)
  }
  // 横脊伸入西侧主坡，避免把两翼画成两座独立的方亭。
  at(-3.229,0,0,()=>hallRoof(16.868,10.768,4.954,2.636,8,celadon))
  B(-4.831,0,7.548,7.44,.626,.193,0xa2b9ab,5)
 })
 at(1.404,0,H,()=>{
  B(0,.17,.003,7.233,.618,4.493,0xbebeb9,fired)
  B(0,.494,.131,4.981,.397,3.591,0x56362d)
  B(0,.776,.212,4.488,.296,3.409,0x3b5452,curtain,.49)
  for(let j=-2;j<=2;j++)B(j*1.103,.977,.314,.147,.186,3.308,redwood)
  for(let s of duo){
   B(s*3.112,1.336,.374,.316,.316,3.759,redwood)
   B(s*3.112,1.336,.04,.548,.528,.514,stoneGrey,stone)
   B(s*3.055,.512,1.879,.716,.182,1.032,0xbca16c)
  }
  B(0,.839,3.727,7.694,2.268,.203,redwood)
  at(0,.683,0,()=>hallRoof(8.086,2.737,4.191,.782,5,celadon))
  steps(5.448,2.468,.417,3)
 })
 at(9.393,-14.951,PI,()=>{
  B(0,.041,2.355,1.369,.136,.916,0x716c60,stone)
  B(0,.053,3.409,.796,.117,.359,0x61594c)
  lettering(0,.125,2.836,'精蕴楼',1.172,.342,0xc9bc9e,false,false,true)
  B(-1.064,.181,.193,.126,.141,4.521,0xf0f0eb)
  B(-1.066,.307,4.602,.124,.456,.158,0xeeeeea)
 })
}

// 由脚下的石块逐级向草坡顶端行走。横向和纵向坡度不同，顶部是一块完整草坪。
function cherryHill(){
 const keep=seed
 cover(0,0,71.15,50.312,0,.155)
 for(let i=0;i<14;i++){
  let f=i/13,u=.412*i,w=69.3-f*27.116,d=47.815-f*25.27
  const mid=1.51*f,dz=-1.062*f
  const grass=tint(0x92bd55,.937+.118*f),a=3.765-f*2.641
  B(mid,dz,u,w-2*a,d,.417,grass,10)
  for(let side of duo){
   B(mid+side*(w/2-a*.76),dz,u,a*.482,d-a*.754,.415,grass,10)
   B(mid+side*(w/2-a*.254),dz,u,a*.529,d-a*1.942,.418,grass,10)
  }
  for(let j=0;j<6;j++){
   const px=mid-15.68+((j*13+i*5)%31),pz=dz+(j&1?-1:1)*(d*.5-.415)
   B(px,pz,u+.416,.486+j*.13,.407,.038,tint(0x92b954,1+((i+j)%4)*.053),10)
  }
  // 西边上坡的土阶，中间略窄，靠近坡顶时融入草地。
  const x=mid-w*.5+.523,z=4.892-f*6.409
  if(i<13){
   B(x,z,u+.416,1.17,2.68-(i%3)*.231,.075,i%2?0x967d51:0xb7a172,6)
   B(x-.428,z-.112,u+.321,.251,2.174,.192,i%3?0x918466:0x7f775e,6)
  }
  if(i>0&&i%3===2){
   for(let j=0;j<4;j++){
    let rx=mid+(j-1.5)*.205*w,z2=dz+d*.5-.493
    B(rx,z2,u+.415,1.925+.429*(j%3),.686,.042,tint(0x9ac560,.963+j*.028),10)
   }
  }
 }
 // 两排早樱顺着东坡。树根在各自的地面上，中央留出登坡通道。
 for(let j=0;j<3;j++)for(let k=-3;k<=3;k++){
  const t=(j*3+1)/13,x=34.06-t*12.05,z=k*4.487+(j%2)*.842
  at(x,z,0,()=>{
   let h=5.686+((k+5)*13+j*3)%7*.326
   tree(0,0,h,(k+j)%3?.842:.638,{blossom:true})
   B(0,0,0,.555,.555,1.071,0xe7dfcf)
  },.412*(2+j*3)-.045)
 }
 for(let j=0;j<8;j++){
  const x=-29.485+j*8.193+(j>3?1.25:-1.453)+(j===4?2.201:j===3?-1.451:0)
  tree(x,24.635,8.043+j%3*.281,j%2?.622:.733,{blossom:true})
  B(x,24.635,0,.611,.611,1.222,0xe8e5d6)
 }
 for(let s of duo){
  tree(-34.52,15.587*s,10.919,s>0?.281:.56)
  B(-34.52,15.587*s,0,1.032,1.032,1.325,0xe3dfd2)
 }
 tree(25.03,-23.923,12.851,.096,{pine:true})
 seed=keep
}

// 维格堂正门：暗朱红双开木门、石质门框与壁垛、两侧直条黑壁灯、三级薄石阶及深色斜顶小雨檐
function weigRedDoor(){
 const wallCol=0xc1b597,stoneCol=0xd6cab3,stoneHi=0xdfd4bf,stoneDim=0xc7bba0
 const doorMain=0x8f3023,doorPanel=0xa83e2e,doorDark=0x6b2219,glassCol=0x222f38
 const roofA=0x463834,roofB=0x3d312e,roofC=0x352a28,lampCol=0x23262a

 // 地面树障覆盖仅包住凸出石阶，前方道路留空
 cover(0,9.05,2.74,1.24,0,.42)

 // 1. 补齐底层凹槽（x±1.95, y0..4.08）与门框石质壁垛，齐平已有外墙 z=8.44
 for(let s of duo){
  B(s*1.535,8.18,0,.83,.52,4.08,wallCol,stone)         // 两侧石壁垛连至外墙
  B(s*.99,8.25,.412,.26,.66,.238,stoneHi,cornice)      // 门框底墩坐于顶阶
  B(s*.99,8.225,.65,.26,.61,2.67,stoneCol,stone)       // 两侧石质门框立柱
  B(s*1.075,8.55,.65,.07,.04,2.67,stoneHi,cornice)     // 门框外沿竖线脚
 }
 B(0,8.17,3.012,1.72,.50,.308,stoneDim,stone)          // 门眉凹嵌石额
 B(0,8.445,3.09,1.24,.05,.16,stoneCol,cornice)         // 门额内刻牌面
 B(0,8.23,3.32,2.24,.62,.12,stoneCol,cornice)          // 门套石过梁
 B(0,8.18,3.44,2.24,.52,.64,wallCol,stone)             // 雨檐上方补墙至腰线

 // 2. 阶前三级薄石阶（宽2.68深1.22，最高处y=.412）及门槛石基
 B(0,8.18,0,2.24,.52,.412,stoneCol,stone)              // 门洞内门槛石基
 B(0,9.05,0,2.68,1.22,.138,0xc8bfb0,stone)             // 第一级踏步
 B(0,8.87,.138,2.50,.86,.138,0xd4cbb9,stone)           // 第二级踏步
 B(0,8.69,.276,2.32,.50,.136,stoneHi,stone)            // 顶阶平台

 // 3. 暗朱红双开木门（宽1.72高2.6，外表面z=8.287，起于y=.412）
 B(0,8.06,.412,1.70,.20,2.58,0x1c1716)                 // 门后室内暗腔衬底
 for(let s of duo)B(s*.82,8.235,.412,.08,.12,2.60,doorDark) // 左右木门樘
 B(0,8.235,2.912,1.56,.12,.10,doorDark)                // 顶部木门樘
 B(0,8.212,.412,.02,.04,2.50,0x3b130e)                 // 中缝暗条
 for(let s of duo){
  let cx=s*.395
  B(s*.725,8.247,.412,.11,.08,2.50,doorMain)           // 门扇外挺
  B(s*.065,8.247,.412,.11,.08,2.50,doorMain)           // 门扇中挺
  B(cx,8.247,.412,.55,.08,.16,doorMain)                // 下冒头
  B(cx,8.247,1.44,.55,.08,.17,doorMain)                // 中腰横档
  B(cx,8.247,2.78,.55,.08,.132,doorMain)               // 上冒头
  B(cx,8.227,.572,.55,.04,.868,doorDark)               // 下半嵌板凹槽底
  B(cx,8.262,.632,.43,.03,.748,doorPanel)              // 下半朱红凸起嵌板
  B(cx,8.225,1.61,.55,.03,1.17,glassCol,pane,.24)      // 上半反射玻璃
  for(let mx of [.303,.487])B(s*mx,8.258,1.61,.036,.036,1.17,doorMain) // 细竖条木棂
  B(cx,8.262,2.48,.55,.036,.036,doorMain)              // 上部细横木棂
  B(s*.082,8.317,1.43,.028,.06,.22,0x3a2c22)           // 双门深铜拉手
 }
 B(0,8.299,1.49,.08,.024,.07,0xb89958)                 // 中缝黄铜锁牌

 // 4. 门两侧黑色细长直条壁灯（x=±1.89, z=8.55，附夜灯）
 for(let s of duo){
  let lx=s*1.89
  B(lx,8.49,1.82,.16,.10,.94,lampCol,cornice)          // 壁灯黑底盒
  B(lx,8.555,1.90,.08,.03,.78,0xffebb8,bulb,.85)       // 直条暖白灯体
  B(lx,8.515,2.76,.20,.15,.055,0x1f2226,roof)          // 灯顶帽
  B(lx,8.515,1.765,.20,.15,.055,0x1f2226,cornice)      // 灯底托
  B(lx,8.565,2.27,.16,.05,.04,0x1f2226,cornice)        // 中段黑铁横箍
 }

 // 5. 外挑深色斜顶小雨檐（宽3.24，顶高3.71）与两侧阶梯短撑
 B(0,8.81,3.44,2.98,.74,.08,stoneDim,cornice)          // 雨檐底托板
 B(0,8.86,3.52,3.16,.84,.07,stoneCol,cornice)          // 雨檐挑口石线脚
 B(0,8.89,3.59,3.24,.90,.04,roofA,roof)                // 斜顶雨檐下阶
 B(0,8.77,3.63,3.14,.66,.04,roofB,roof)                // 斜顶雨檐中阶
 B(0,8.65,3.67,3.04,.42,.04,roofC,roof)                // 斜顶雨檐顶阶
 B(0,8.86,3.41,.24,.16,.03,0xffefc2,bulb,.55)          // 檐底嵌入门廊小夜灯
 for(let s of duo){
  let bx=s*1.22
  B(bx,8.75,3.30,.16,.62,.14,0x4c3f39,cornice)         // 短撑上段
  B(bx,8.66,3.16,.14,.44,.14,0x423631,cornice)         // 短撑中段
  B(bx,8.56,3.02,.12,.24,.14,0x3a2f2b,cornice)         // 短撑下段
 }
}

// 维格堂门前。树篱贴近墙根，沿人行道留出粉花地被和灰石台座。
function weigGarden(){
 rect(-51.367,100,6.696,5.244,'#b9b0a2',0,.283)
 for(let i=0;i<4;i++)rect(-53.667+i*1.664,100,.073,5.241,'#a19a90')
 for(let s of duo){
  const q=100+s*11.611
  rect(-51.814,q,7.17,17.978,'#cfc6ad',0,.835)
  rect(-51.814,q,6.633,17.496,'#91a85a',0,.731)
  B(-48.394,q,0,.137,17.596,.145,0xb8afa1,stone)
  for(let v of duo)B(-51.86,q+v*8.731,.01,6.848,.176,.14,0xb2a897,stone)
  for(let i=0;i<4;i++){
   const z=100+s*(5.319+i*3.914),x=-52.962-.211*sin(i*1.043),r=1.71+.211*cos(i*3.018+s)
   B(x,z,0,.297,.327,.673,0x6c4a33)
   for(let j=0;j<6;j++){
    const w=r*[1.073,1.612,1.742,1.57,1.165,.624][j],y=.249+j*.419
    const c=tint((i+s)%2?0x4c742e:0x5b7b31,.712+.094*j+.037*sin(i+2*j))
    B(x,z,y,w,w*.601,.462,c,pine)
    B(x,z,y+.02,w*.651,w,.441,c,pine)
    if(j>=1&&j<5)B(x,z,y+.011,w*.879,w*.886,.437,tint(c,1.042),pine)
   }
   soft(x,z,3,3)
  }
  // 芝樱在春季开花，冬季露出草地。
  for(let i=0;i<21;i++){
   const z=100+s*(3.51+i*.804)
   for(let j=0;j<3;j++){
    if(s>0&&z<105.723&&j===1)continue
    let x=-48.945-j*.763-.191*sin(1.9*i+j),t=(i*17+j*3)%13
    B(x,z,.011,.621+t*.014,.849,.108+t*.011,0x729447,38)
    if(t!==1)B(x+.087*sin(t),z+.139*cos(t),.127+t*.009,.357+t*.023,.559,.063,[0xd686ae,0xeeacb1,0xda6d98,0xe9b7cc][t%4],37,t/24)
   }
  }
  for(let i=0;i<2;i++){
   const x=-50.36,z=100+s*(10.088+6.919*i)
   B(x,z,0,.217,.219,3.681,0x6a4a32)
   for(let t of duo){
    overheadBar(x,z,1.612,x+.465*t,z+.624*t,3.132,.115,0x72513d)
    B(x+.516*t,z+.716*t,2.676,1.601,1.52,1.398,0xe1edda,leaf,.402)
   }
   B(x,z,3.271,2.352,2.063,1.116,0xebf2e1,leaf,.296)
   B(x+.186,z,4.081,1.383,1.482,.766,0xf1f9e6,leaf,.333)
   soft(x,z,2.48,2.39)
  }
 }
 // Low bronze memorial on a stepped rectangular pier. Keep the inscription
 // readable at street level without putting a separate map pin over it.
 at(-49.801,104.571,H,()=>{
  B(0,0,.017,1.253,1.077,.206,0xb4a591,stone)
  B(0,0,.213,1.109,.963,.162,0xe1d1ba,stone)
  B(0,0,.372,.976,.871,1.64,0xb6a690,stone)
  B(0,0,2.011,1.01,.891,.091,0xcfbea8,cornice)
  B(0,.457,1.284,.619,.063,.387,0x34302b)
  B(0,.458,.961,.622,.066,.254,0xeee7d7,stone)
  lettering(0,.505,1.509,'李维格',.512,.142,0xd0af74,false,false,true)
  for(let j=0;j<2;j++)B(0,.499,1.335+.042*j,.433,.024,.019,0xbda576)
  for(let j=0;j<3;j++)B(0,.503,1.026+.051*j,.517,.018,.016,0x79685c)
  for(let [y,w,d,h,c] of [[2.093,.815,.546,.117,0x372f2d],[2.21,.924,.526,.201,0x443838],[2.409,.689,.506,.118,0x493d3a],[2.514,.248,.251,.106,0x403735],[2.615,.348,.345,.28,0x4e4542],[2.895,.367,.329,.124,0x615750]])B(0,0,y,w,d,h,c)
  soft(0,0,1.39,1.12)
 })
 // Hydrant beside the southern end of the flower border.
 B(-48.996,114.136,.011,.249,.263,.84,0xb83c22,6)
 B(-48.996,114.136,.445,.578,.201,.22,0xcc4324,6)
 B(-48.996,114.136,.846,.322,.345,.119,0xe85a2c,6)
 lamp(-48.241,121.316)
}

function overseasLawnBench(){
 for(let s of duo){
  const sx=s*1.322
  B(sx,.258,0,.056,.064,.656,0x262c32)
  B(sx,-.232,0,.056,.064,.656,0x262c32)
  B(sx,.013,.408,.056,.426,.054,0x2f363d)
  B(sx,.013,.18,.04,.426,.036,0x2c333a)
  B(sx,-.2855,.656,.056,.094,.366,0x2a3138)
  B(sx,.03875,.656,.056,.5545,.04,0x313840,6)
 }
 B(0,.1045,.386,2.588,.044,.048,0x252b31)
 B(0,.1045,.434,.048,.44,.022,0x2c333a)
 B(0,.2645,.456,2.588,.136,.044,0xb67747,6)
 B(0,.1045,.456,2.588,.136,.044,0xaa6b3e,6)
 B(0,-.0555,.456,2.588,.136,.044,0xb17142,6)
 B(0,-.2285,.642,2.588,.042,.106,0xa96a3d,6)
 B(0,-.2605,.783,2.588,.042,.106,0xb47445,6)
 B(0,-.2925,.924,2.588,.042,.106,0xbd7d4c,6)
}

function lawnCableStone(){
 // 草地南沿。sj878 把四行红字和上面的闪电都拍了下来。
 const red=0x9b3225,offwhite=0xe9e5d9
 B(0,0,0,.257,.257,.103,0xadaea4,stone)
 B(0,0,.095,.239,.239,.851,offwhite)
 B(0,0,.941,.25,.25,.054,0xa33727)
 B(0,0,.991,.242,.242,.023,0xbb5246)
 B(0,0,1.012,.223,.223,.015,0xcf9283,6)
 for(let r of [0,H])at(0,0,r,()=>{
  for(let i=0;i<5;i++){
   B(.023-i*.013,.124,.894-i*.019,.023+i*.003,.014,.021,red)
   B(.024-i*.013,.124,.793-i*.019,.034-i*.002,.014,.021,red)
  }
  B(.001,.124,.809,.09,.014,.021,red)
  for(let [x,c] of [[-.06,'下有电缆'],[.06,'严禁开挖']]){
   for(let j=0;j<c.length;j++){
    const glyph=letterSlot(c[j])
    if(glyph>=0)B(x,.126,.589-j*.14,.105,.009,.108,red,16,glyph)
   }
  }
 })
 soft(0,0,.393,.388)
}

// 草坪西南树下的黑杆，金属箱侧面有五道通风细缝，上下各有一道环箍。
function lawnPoleBox(){
 const pole=0x353938,steel=0x888981,edge=0x61645e,shadow=0x484c47
 B(0,0,.012,.446,.434,.27,0x858479,stone)
 B(0,0,.228,.296,.301,.643,0x474b49)
 B(0,0,.797,.216,.223,6.93,pole)
 B(0,0,7.706,.261,.255,.098,shadow,6)
 for(let y of [3.761,4.49]){
  B(0,0,y,.256,.248,.064,0x87877e,6)
  B(.019,.172,y-.017,.168,.272,.078,shadow)
 }
 at(.014,.425,-.089,()=>{
  B(0,0,3.815,.569,.431,.811,edge,6)
  B(0,.211,3.851,.526,.042,.724,steel,stone)
  B(-.224,.246,4.149,.066,.042,.076,0xbdbcb3,6)
  B(-.223,.273,4.162,.032,.023,.038,shadow)
  B(0,-.013,4.594,.658,.564,.068,0x757670,6)
  B(0,.251,4.573,.661,.051,.073,0x95968c,6)
  B(.063,-.038,4.658,.475,.37,.035,0xa9aaa2,6)
  for(let i=0;i<5;i++){
   B(.291,.012,4.139+.069*i,.031,.249,.024,shadow)
   B(.295,.008,4.161+.069*i,.034,.249,.017,steel,6)
  }
  B(.161,-.043,3.758,.061,.073,.086,pole)
  B(.163,-.164,3.712,.054,.291,.061,pole)
  B(.134,-.287,3.072,.055,.061,.676,pole)
  B(.134,-.354,3.068,.057,.179,.061,pole)
 })
 soft(0,0,.951,.944)
}

// 航拍中东9的黑色平屋面北侧有一方亮银色水箱，向南是细长的检修管线。
function eastReservoir(x,z,h){
 at(x,z,0,()=>{
  const dark=0x74777a
  B(0,0,0,3.641,2.979,.196,dark)
  B(0,0,.174,3.539,2.916,1.407,0x909aa3,6)
  for(let j=-2;j<=2;j++)for(let i of [-1.5,-.5,.5,1.5]){
   B(j*.706,i*.718,1.568,.641,.653,.098,0xd5d8d8,6)
  }
  for(let s of duo)for(let k=0;k<2;k++){
   for(let j=-2;j<=2;j++)B(j*.705,1.483*s,.535+.679*k-.299,.636,.143,.609,0xc2cace,6)
   for(let j of [-1.5,-.5,.5,1.5])B(1.793*s,j*.718,.535+.679*k-.299,.139,.647,.609,0xbbc4c6,6)
  }
  for(let j of [2.489,3.234,3.998]){
   B(j,.192,0,.641,.725,1.224,0x6f332b)
   B(j,.192,1.207,.68,.761,.161,0xabb7b7,6)
   B(j,.192,.245,.805,.198,.144,dark)
  }
  B(3.566,.198,.211,4.195,.203,.181,dark)
 },h)
}
function overseasLawn(){
 // 苏大时景 2018 年 1 月。东9楼前草地上的小雪熊，叶片做眼睛，细枝做手臂。
 // 61 号材质随积雪开关。不用常驻的遮蔽、树影和占地轮廓。
 at(487.25,29.532,1.328,()=>{
  const snow=0xedece4,light=0xfaf9ee,leaf=0x343923
  const pebble=(x,z,y,w,d,h,c)=>B(x,z,y,w+.00053,d+.00048,h+.00052,c,61)
  function lump(x,z,y,r,n,c){
   for(let j=-n;j<=n;j++){
    const b=1-(j/(n+.395))**2,s=r*2/(2*n+1),k=max(1,floor((n+.527)*Math.sqrt(b)-.091))
    const cc=tint(c,1+.015*sin(j*3.614+y*13))
    const x0=x+(j<0?.009:0),deck=y+j*s-s*.5
    for(let a=0;a<=k;){
     const at=u=>max(.63,round((n+.297)*Math.sqrt(max(.003,b-(u/(n+.51))**2))-.116))
     const d=at(a);let e=a+1
     while(e<=k&&at(e)===d)e++
     const dz=(d+.288)*s*1.884
     if(!a)pebble(x0,z,deck,(2*e-1)*s,dz,s,cc)
     else for(let v of duo)pebble(x0+v*(a+e-1)*s*.5,z,deck,(e-a)*s,dz,s,cc)
     a=e
    }
   }
  }
  lump(0,0,.258,.361,5,snow)
  lump(.022,.027,.766,.305,6,light)
  for(let v of duo){
   lump(.022+v*.223,.023,.984+v*.006,.108,3,0xf6f3e5)
   pebble(.028+v*.094,.291,.822+v*.006,.039,.05,.051,leaf)
   pebble(.027+v*.111,.293,.792+v*.006,.042,.047,.047,0x36351f)
  }
  lump(.028,.288,.691,.099,3,0xebeae0)
  pebble(.028,.394,.66,.063,.052,.023,0x3a2c20)
  for(let v of duo){
   pebble(.028+v*.039,.383,.669,.029,.054,.023,0x3f3224)
   pebble(.028+v*.058,.371,.684,.018,.044,.018,0x49382a)
  }
  for(let i=0;i<8;i++)pebble(.311+i*.031,.036,.414+i*.03,.033,.026,.033,0x736245)
  for(let i=0;i<3;i++)pebble(.472+i*.008,.032,.582+i*.032,.024,.028,.034,0x665b42)
 })
 // 东区旧运动场以西，草地一直连到桥头的林荫路。中间为窄的铺石小径。
 for(let [x,w] of [[436.09,36.862],[480.179,45.482]]){
  rect(x,29.35,w,25.133,'#c3b8a2',0,.206)
  rect(x,29.98,w-.419,22.044,'#92b553',0,.381)
  rect(x,30.29,w-.766,21.008,'#95b957',0,.438)
  rect(x,17.658,w-.163,1.877,'#ccbea8',0,.162)
 }
 // 东9楼前东半段有一条贴墙的浅色硬地，西侧树篱让出两楼之间的石径。
 rect(489.934,16.364,21.011,1.975,'#c2bfb5',0,.081)
 for(let j=0;j<10;j++)rect(480.271+j*2.117,16.342,.068,1.931,'#aca89f')
 rect(459.049,17.308,1.178,3.687,'#89a35e',0,.24)
 for(let j=0;j<4;j++){
  const z=15.948+j*.879,h=.801+.109*sin(3.96*j)
  B(459.031,z,.104,.786,.912,h,0x517544,2)
  B(459.061,z,h,.634,.831,.213,0x638947,2)
 }
 rect(456,29.909,2.892,26.386,'#9c9584')
 rect(456,29.9,2.651,26.371,'#b3ac9b')
 for(let j=0;j<28;j++)rect(456,16.863+j*.946,2.648,.073,'#9f9688')
 reserve(460.267,30.151,87.725,27.595)
 // 同一排修剪过的常绿树和浅色座椅，以草坪南边的视线为准。
 for(let x of [420.579,426.641,431.842,438.38,443.194,449.91,453.11,461.542,467.694,474.085,480.836,488.33,497.031]){
  const z=18.623+.193*sin(x),w=3.039+.305*cos(x*1.656),h=3.894+.439*sin(x*1.656)
  const c=cos(x)>.44?0x63863f:sin(x*4)>.29?0x4b7640:0x547944
  treeCount++
  busy.push([x,z,1.235])
  B(x,z,0,.178,.185,1.55,0x77583e)
  for(let s of duo)overheadBar(x,z,.483,x+s*.467,z+.139*sin(x*s),1.534,.123,0x765b3d)
  soft(x,z,w,w,0,1.238)
  rect(x,z,1.231,1.114,'#858662',0,.287)
  // 两栋楼前的常绿树修成球形，树干和低枝在木椅背后露出来。
  B(x,z,h*.232,w*.452,w*.41,h*.546,tint(c,.873),64)
  B(x,z,h*.285,w*.662,w*.647,h*.576,tint(c,.917),64)
  B(x,z,h*.351,w*.827,w*.804,h*.503,tint(c,.954),64)
  B(x,z,h*.444,w*.982,w*.593,h*.337,tint(c,.976),64)
  B(x-.036,z,h*.427,w*.574,w*.964,h*.361,c,64)
  B(x+.043,z+.014,h*.769,w*.676,w*.705,h*.13,tint(c,1.071),64)
  B(x+.036,z-.022,h*.873,w*.491,w*.438,h*.082,tint(c,1.123),64)
  B(x-.018,z-.019,h*.947,w*.279,w*.303,h*.042,tint(c,1.181),64)
  for(let s of duo){
   const shift=sin(x+s*.998)*.028
   B(x+s*w*.332,z+s*w*.316,h*(.532+shift),w*.212,w*.244,h*.198,tint(c,1.038+s*shift*2),64)
   B(x+s*w*.297,z-s*w*.337,h*(.492-shift),w*.207,w*.205,h*.225,tint(c,.995-s*shift*3),64)
  }
 }
 for(let x of [423.591,434.94,446.666,464.621,470.657,477.397,484.556,492.831]){
  rect(x,18.776,3.142,1.462,'#c6b99f',0,.176)
  at(x,18.813,0,overseasLawnBench)
  soft(x,18.791,2.734,1.044)
 }
 at(432.388,39.863,-.268,lawnCableStone)
 at(424.906,39.768,-.435,lawnPoleBox)
 // sj3192 的树荫来自草坪南侧。高枝在头顶分开，留下从路边望向屋面的空隙。
 for(let [i,x] of [422.034,437.807,445.204,452.136,464.893,472.131,481.637,490.777,498.559].entries()){
  const z=40.504+.368*sin(x),radius=3.058+.373*cos(x),h=10.261+.549*sin(x*3.385)
  const bark=0x694e3c,c=.178+.381*(1+cos(i*6.809))
  treeCount++
  busy.push([x,z,radius*.697])
  const growth=crownRoot(x,z,radius,c)
  B(x,z,.012,.421,.487,h*.443,bark)
  B(x-.027,z+.055,.021,.589,.574,.598,bark)
  B(x-.016,z+.042,.467,.494,.534,.586,0x694733)
  B(x-.006,z,h*.411,.309,.335,h*.332,0x714e34)
  for(let j=0;j<3;j++){
   const a=j*2.095+.333*sin(i),vx=cos(a)*radius,vz=sin(a)*radius
   const p=x+vx*.629,q=z+vz*.594,y=h*(.527+j*.036)
   overheadBar(x,z,h*(.339+j*.036),p,q,y,.212,bark)
   overheadBar(p,q,y,x+vx*.856,z+vz*.784,y+1.697,.131,0x6b5038)
   for(let k=0;k<3;k++){
    const dir=a+(k-1)*1.473,u=p+cos(dir)*radius*.557,v=q+sin(dir)*radius*.546
    const t=y+1.356+k*.43+.497*cos(4.134*i+3*k),cv=.28+.155*cos(3.174*j+i)+.186*k
    overheadBar(p,q,y,u,v,t,.126,0x604a35)
    B(u,v,t-.792,2.31,2.011,1.386,0xcbddbe,65,cv,dir)
    B(u-.316,v-.341,t+.255,1.973,1.832,1.023,0xe2ecd9,65,cv+.04,dir+.383)
    B(u+.81*cos(dir),v+.75*sin(dir),t-.638,1.47,1.394,1.074,0xd4e4c6,65,cv+.04,dir)
    B(u-.889*sin(dir),v+.91*cos(dir),t-.597,1.233,1.314,1.118,0xc5d8bf,65,cv-.032,dir+.215)
    B(u+.456*sin(dir),v-.72*cos(dir),t+.42,1.264,1.188,.863,0xe9f1e5,65,cv+.061)
   }
  }
  B(x-.047,z,h*.681,radius*1.178,radius*1.051,h*.214,0xcfdabd,65,c)
  B(x+.154,z+.073,h*.758,radius*1.261,radius*.874,h*.166,0xdadad5,65,c-.069,.527)
  B(x-.187,z+.041,h*.895,radius*.726,radius*.634,h*.112,0xeaf2d9,65,c,.628)
  crownTips(growth)
 }
}

// 本17与博学楼之间。四片网球场共用一圈围网，靠东西两头挂暗红色挡风布。
function westTennis(){
 const x=-174.5,z=-204.53,w=74.8,d=28.26,iron=0x2c5650
 reserve(x,z,w+1.58,d+1.86)
 rect(x,z,w+.531,d+.562,'#bebab0')
 rect(x,z,w,d,'#74a695')
 for(let i=0;i<4;i++)outdoorCourt(x+(i-1.5)*18.356,z,18.35,27.942,'campusTennis')
 function rail(cx,cz,a,l,cloth){
  at(cx,cz,a,()=>{
   let h=cloth?3.42:3.26
   B(0,0,h-.13,l,.122,.107,iron)
   B(0,0,.151,l,.105,.093,iron)
   B(0,0,.219,l,.048,h-.348,iron,35,.32)
   if(cloth){
    B(0,.042,.249,l,.082,1.86,0xa23b48)
    B(0,.039,2.097,l,.117,.081,0x693038)
   }
   const n=ceil(l/4.68)
   for(let j=0;j<=n;j++){
    let xx=l*(j/n-.5)
    B(xx,0,0,.157,.185,h,iron)
    B(xx,0,.016,.231,.252,.197,0x556662)
   }
  })
 }
 for(let s of duo){
  rail(x+s*w/2,z,s*H,d-.146,true)
  for(let u of duo)rail(x+u*(w+3.39)/4,z+s*d/2,0,(w-3.47)/2,false)
 }
 // 两侧保留进场口，北面接本16门前的小路。
 for(let s of duo)at(x,z+s*d*.5,s>0?0:PI,()=>{
  // 网门向两侧贴着围网打开，基座留缝。
  for(let dir of duo)at(dir*1.782,-.215,.174*dir,()=>{
   B(dir*.818,0,.159,1.638,.057,2.507,iron,35,.32)
   for(let y of [.141,1.308,2.598])B(dir*.818,0,y,1.683,.124,.114,iron)
   B(dir*1.591,0,.151,.105,.135,2.527,iron)
   B(dir*.061,0,.053,.136,.164,2.709,iron)
   for(let y of [.323,2.216])B(dir*.05,0,y,.176,.42,.119,0x809590,6)
  })
 })
 for(let i of [-1,1]){
  let xx=x+18.356*i
  B(xx,z,0,.126,d-.177,.112,iron)
  B(xx,z,1.992,.071,d-.181,.084,iron)
  B(xx,z,.111,.051,d-.172,1.874,iron,35,.16)
  for(let t of [-2,-1,0,1,2])B(xx,z+t*5.633,0,.128,.127,2.15,iron)
 }
}

// 东1和东2。操场一面可见两楼各有六排小窗，东1南面靠东一段向里收。
function eastTrackPair(isTwo){
 // 东2按 2021 年改造图的四个外立面。东1南墙和楼顶按航拍单独分段。
 const w=isTwo?31.02:31.63,d=11.2,hw=w/2,hd=d/2,base=.528,F=3.113,top=base+6*F
 const wallC=isTwo?0xf5f3ec:0xf1f2ef,frame=0xf8f8f4,sill=0xc6cac6,pipe=0xa3a9a9,band=isTwo?0xd9d8d0:0xc1c5c4
 const glass=isTwo?0x536773:0x415865,plinth=0x858687,deck=isTwo?0xc7c2b8:0x30333a
 const plane=isTwo?hw:-hw+w*8/11,offset=isTwo?0:1.296
 // 南侧的错台需要把屋面也退进去，留出西段的实心端墙。
 function shell(lo,hi,inset){
  const x=(lo+hi)/2,l=hi-lo,z=-inset/2,b=d-inset
  cover(x,z,l,b)
  B(x,z,0,l,b,base,plinth,stone)
  B(x,z,base,l,b,top-base,wallC)
  B(x,z,top,l,b,.127,deck,roofFelt)
  for(let k of duo){
   B(x,z+k*(b/2-.092),top,l,.186,.692,wallC)
   B(x,z+k*(b/2-.092),top+.687,l,.247,.09,frame,cornice)
   if(k<0&&lo>-hw||k>0&&hi<hw)continue
   B(x+k*(l/2-.09),z,top,.18,b-.19,.693,wallC)
   B(x+k*(l/2-.09),z,top+.69,.257,b-.19,.091,frame,cornice)
  }
 }
 shell(-hw,plane,0)
 if(!isTwo){
  shell(plane,hw,offset)
  B(plane-.095,hd-.651,top,.192,offset,.699,wallC)
  B(plane-.095,hd-.651,top+.691,.257,offset,.091,frame,cornice)
 }
 // 南面台板托住外机，北面保留窄窗。东2的上亮、两扇窗和梯间位置按 2021 立面图。
 function windowAt(x,y,b,h,lit,hood=false,variant=0){
  const tintC=lit<.154?0x384c56:lit<.43?0x465c64:lit<.76?glass:0x657781
  const slide=variant===3||variant===5||variant===11
  B(x,.036,y,b+.137,.151,h+.119,0xaaaead)
  B(x,.099,y+.046,b+.026,.103,h+.027,slide?0x283940:tintC,slide?0:curtain,lit)
  B(x,.157,y+h*.773,b+.05,.081,.082,frame)
  B(x,.172,y+h+.021,b+.121,.106,.065,frame)
  B(x,.176,y-.052,b+.202,.312,.122,frame,cornice)
  if(slide){
   const s=variant===11?-1:1,dx=s*b*.241
   B(x-dx,.173,y+.087,b*.477,.055,h*.696,tintC,curtain,lit)
   B(x+dx*.127,.213,y+.091,b*.466,.067,h*.691,0x52636b,curtain,lit*.87)
   B(x+dx*1.073,.246,y+.101,.044,.067,h*.684,frame)
   B(x-dx*.864,.251,y+.104,.046,.06,h*.679,0xe3e4dd)
   B(x,.156,y+h*.834,.056,.072,h*.199,frame)
  }else B(x,.18,y+.078,.059,.079,h-.039,frame)
  if(variant===7||variant===13){
   const s=variant===7?-1:1
   B(x+s*b*.338,.156,y+.114,b*.219,.044,h*.648,variant===7?0x9faba5:0xc1b89e)
  }
  if(hood){
   B(x,.267,y+h+.113,b+.439,.698,.139,wallC,cornice)
   for(let s of duo)B(x+s*b*.566,.142,y+.034,.083,.219,h+.081,frame)
  }
 }
 // 东1南面近照。室外机装在窗户左下方，晾衣架贴着窗台，房间里可见浅色窗帘。
 function southSill(x,y,u,j){
  const k=u*7+j,seedC=(u*17+j*31+u*j*5+19)%53/53
  if(isTwo&&!j)return
  const iron=0x858987
  B(x,.597,y+.782,1.585,.044,.056,iron)
  for(let v of duo){
   B(x+v*.755,.337,y+.771,.039,.586,.054,0x909491)
   overheadBar(x+v*.703,.124,y+.534,x+v*.703,.54,y+.788,.037,iron)
  }
  if(!j){
   B(x,.227,y+.776,1.449,.049,1.724,0x9b9f9b,52)
   for(let dy of [.834,1.672,2.466])B(x,.247,y+dy,1.505,.078,.054,0x9d9f9a)
   return
  }
  const cols=[0x465869,0x35485c,0x337f9f,0x393b47,0x7c5859,0x54515d,0xaaa99d,0x4a5867,0xd1d3ce]
  if(seedC>(isTwo?.284:.431))return
  B(x-.076,.549,y+1.089,.661,.042,.041,iron)
  const c=cols[(k+u)%9],s=(k%3-1)*.126
  if(k%4===1){
   B(x+s,.593,y+.414,.656,.083,.751,c)
   B(x+s,.517,y+1.123,.688,.153,.1,tint(c,1.152))
   if(k%3===0)for(let i of [-1,0,1])B(x+s,.647,y+.761+i*.168,.621,.041,.077,0xb6bfbd)
  }else{
   B(x+.169+s,.599,y+.389,.373,.077,.663,c)
   B(x+.169+s,.589,y+.756,.616,.094,.199,c)
   B(x+.169+s,.586,y+1.076,.057,.065,.186,0x999992)
   if(k%2){
    for(let m of duo)B(x-.344+s+m*.095,.568,y+.164,.146,.079,.744,cols[(u*3+j+4)%9])
    B(x-.345+s,.567,y+.848,.372,.089,.186,cols[(u*3+j+4)%9])
   }
  }
 }
 function face(lo,hi,z,m,back){
  at((lo+hi)/2,z,back?PI:0,()=>{
   const width=hi-lo,p=width/m
   for(let j=0;j<6;j++){
    const y=base+F*j
    if(j)B(0,.036,y-.117,width,.112,isTwo?.093:.154,band,cornice)
    if(!isTwo&&!back)B(0,.058,y+.652,width,.119,.057,0xdfdfd9,cornice)
    for(let i=0;i<m;i++){
     const x=(i+.5-m/2)*p,lit=((j*7+i*11+(back?4:0))%23)/23
     if(isTwo&&!back&&(i===2||i===9))continue
     if(!isTwo&&back&&!j&&(i===3||i===8)){
      at(x,.134,0,()=>gateGlass(1.846,2.429,.19,0x415463,0xb8bcb9,4),.249)
      B(x,.464,2.758,2.751,1.246,.152,wallC,6)
      at(x,.016,0,()=>steps(2.196,.987,.246,2))
      continue
     }
     const ix=i+(m===3?8:0),variant=(ix*11+17*j+ix*j+(isTwo?7:11)+(back?13:0))%(back?23:17)
     windowAt(x,y+.757,p*(isTwo?.476:.515),isTwo?1.729:1.644,lit,false,variant)
     if(!back){
      southSill(x,y,ix,j)
      if(variant%4===0){
       B(x-.35,.152,y+.894,.31,.067,1.089,0xb6b6af)
       B(x-.47,.185,y+.893,.062,.058,1.087,0x9fabae)
      }
     }
     if(!back&&(j||!isTwo)&&(!isTwo||i!==11)){
      const a=x-.37*p
      B(a,.385,y+.794,.648,.5,.561,variant%5?0xd7d7ce:0xc2c1bb,condenser)
      B(a,.373,y+.711,.743,.622,.087,0x808485)
      overheadBar(a-.183,.137,y+.396,a-.183,.603,y+.747,.052,0x7e807d)
      B(a-.079,.136,y+1.342,.055,.081,1.016,0xbdbdb9)
      overheadBar(a-.079,.136,y+2.328,a+.327,.148,y+2.504,.051,0xbdbdb9)
     }
    }
   }
   for(let i of (back?[.057,m-.057]:isTwo?[.086,3.109,8.884,m-.082]:m>4?[.083,3.945,7.927]:[.082,2.916])){
    B((i-m/2)*p,.209,.118,.102,.119,top-.16,pipe)
   }
  })
 }
 if(isTwo){
  face(-hw,hw,hd,12,false)
  face(-hw,hw,-hd,12,true)
 }else{
  face(-hw,plane,hd,8,false)
  face(plane,hw,hd-offset,3,false)
  face(-hw,hw,-hd,11,true)
 }
 // 篮球场近照的东山墙。窗扇在凹室内，窗口外面是有实心白栏板的小平台。
 for(let s of duo){
  const inset=s>0?offset:0
  at(s*hw,-inset/2,s*H,()=>{
   if(s<0){
    for(let j=0;j<6;j++){
     const y=base+j*F
     if(j)B(0,.045,y-.108,d-inset,.126,.114,band,cornice)
     windowAt(isTwo?s*.124:0,y+.744,.947,isTwo?1.761:1.601,.13+((5*j+s+9)%7)*.09,true)
    }
    return
   }
   const span=d-inset,pocket=isTwo?1.462:1.303,depth=.686
   for(let side of duo){
    const dx=(span-pocket)*.5,u=side*(pocket+dx)*.5
    B(u,depth*.5-.037,base,dx,depth+.082,top-base+.63,wallC)
    B(u,.668,top+.584,dx+.038,.133,.136,0xbcbdb8,6)
    for(let j=1;j<6;j++)B(u,.681,base+j*F-.144,dx+.011,.078,.193,0xbec0bf,6)
   }
   B(0,.406,top-.426,pocket+.057,.856,1.064,wallC)
   for(let j=0;j<6;j++){
    const y=base+j*F,shade=(j*7+(isTwo?7:11))%17/17
    B(0,.099,y+.196,pocket*.836,.127,2.205,tint(glass,.861+shade*.114),14,shade)
    B(-.061,.171,y+.226,.046,.087,2.134,0xb4c1be)
    if(j){
     B(0,.561,y-.178,pocket+.17,1.117,.182,0xd8d8d2,6)
     B(0,1.007,y-.026,pocket+.321,.184,.961,frame)
     for(let side of duo)B(side*(pocket*.5+.068),.778,y-.039,.153,.522,.944,wallC)
     B(0,1.031,y+.896,pocket+.331,.187,.066,0xecece9,6)
     if(!isTwo&&j%2)B(.349,.244,y+.427,.409,.067,1.328,0x344747,15,.192,.553)
    }else{
     B(0,.644,y-.014,pocket-.017,.069,2.458,0x737c7c,52)
     for(let h of [.094,.951,2.372])B(0,.649,y+h,pocket,.089,.071,0x848782)
    }
   }
   B(-pocket*.5-.144,.706,2.939,.097,.095,top-2.24,0xdcdcd8)
  })
 }
 function roofRoom(x,z,rw,rd,rh){
  B(x,z,top+.117,rw+.13,rd+.16,.132,sill,stone)
  B(x,z,top+.25,rw,rd,rh,wallC)
  B(x,z,top+.25+rh,rw+.238,rd+.247,.128,sill,roofFelt)
  B(x-rw*.5-.066,z,top+.261,.153,.914,rh-.057,0x747b80,screenWall)
 }
 if(!isTwo){
  roofRoom(5.812,-1.123,6.831,3.792,1.943)
  return
 }
 // 南立面从西向东为两窗、梯间、六窗、梯间、两窗。梯间的顶层窗跨过半层。
 for(let s of duo){
  const x=s*w*3.5/12
  roofRoom(x,-3.018,3.104,2.687,1.415)
  at(x,hd,0,()=>{
   const outer=2.736,inner=2.053
   at(0,.112,0,()=>gateGlass(inner,2.369,.203,0x354f59,0xc9ccc8,4),.229)
   at(0,.045,0,()=>steps(outer,.863,.219,2))
   B(0,.475,2.604,outer,1.105,.29,wallC,cornice)
   for(let k of duo)B(k*(outer+inner)*.25,.51,2.882,(outer-inner)/2,1.063,18.11,frame)
   B(0,.473,top-.327,outer,.989,2.119,frame)
   for(let j=0;j<5;j++){
    const y=3.756+j*F,h=j===4?2.665:1.994
    B(0,.455,y-.854,inner,.961,.863,wallC)
    B(0,.125,y,inner,.163,h+.33,0x374b55,sash,.21+.127*j)
    for(let k of [-1,0,1])B(k*.686,.706,y,.086,.078,h,0x677375)
    B(0,.723,y+h*.515,inner,.103,.099,0x818a89)
    B(0,.342,y+.251,inner-.069,.127,.128,0xc1c2b9,6)
    for(let s of duo)B(s*(inner*.5-.057),.374,y+.068,.066,.492,h-.031,0xdbdad1,6)
    B(0,.851,y-.07,inner,.329,.113,sill,cornice)
    B(0,.455,y+h,inner,.936,F-h-.825>0?F-h-.825:.156,frame)
   }
  })
 }
}

// 三步石阶和两边窄斜板。水槽在台阶南面，供水黑管贴着临街一侧。
function fangtaPorch(){
 const keep=seed
 B(-.104,17.158,.012,30.79,5.722,.498,0xb6b2a9,stone)
 for(let x of [-14.818,-12.48,-10.471,-8.349,-6.826,-4.339,-2.262,.163,2.247,4.635,6.857,9.619,11.591,13.714]){
  B(x,17.169,.508,.017,5.646,.008,0x948f84)
 }
 const q=.171
 for(let n=0;n<3;n++){
  const z=20.274+.519*n,h=.511-.17*n
  B(q,z,0,3.56,.539,h,0xaaa69f,stone)
  B(q,z+.248,h-.062,3.554,.091,.058,0xd3cec5,6)
  B(q,z+.244,h-.138,3.515,.049,.034,0x8f887f)
 }
 for(let s of duo){
  const x=q+s*2.033
  B(x,20.809,.248,1.679,.512,.078,0xb8b5ae,overheadSteel,-.304,-H)
  for(let j=0;j<8;j++)B(x,20.096+j*.194,0,.508,.21,.49-.062*j,0xa29f92,stone)
 }
 // 两根开立的水管之一略高于横匾底，尽头带折弯的小出水嘴。
 B(-8.592,20.416,.01,12.556,1.118,.496,0x918e80,63,-.518)
 B(-8.592,20.46,.496,12.522,1.087,.015,0xb7b1a7)
 B(-8.59,20.947,.495,12.571,.139,.059,0xb6b2a6,stone)
 at(.731,1.034,0,()=>{
 at(-6.347,19.426,PI,fangtaBasin,.511)
 for(let x of [-9.504,-3.185]){
  B(x,19.82,.491,.088,.083,1.751,0x242f32)
  B(x,19.82,2.217,.137,.122,.101,0x969896)
  B(x,19.82,2.312,.073,.072,2.228,0x242b2d)
  B(x,19.82,4.528,.096,.104,.112,0x9e9d95,6)
  for(let y of [1.155,1.473,3.406])B(x,19.827,y,.117,.114,.084,0x747977)
 }
 B(-2.739,19.823,4.364,.937,.067,.089,0x272e31)
 B(-2.314,19.814,4.382,.106,.112,.217,0x444748)
 B(-2.314,19.815,4.571,.122,.134,.093,0xffecc1,4,.861)
 B(-3.329,19.82,1.299,.37,.163,.27,0xe5dacf)
 })
 for(let [x,z,a,c,m] of [[-14.15,17.872,1.427,0x395358,0],[-12.541,18.226,1.269,0x395b53,1],[-11.283,18.056,1.875,0xda8758,0],[-10.018,18.125,1.132,0x51473f,1],[-8.864,17.656,.983,0xeae3d8,1],[3.665,18.673,-1.229,0xc8d4d1,1],[4.963,18.509,-1.243,0x344748,1],[6.318,18.586,-1.385,0x795457,0],[11.818,18.778,-1.168,0x3c4d60,1],[13.527,18.713,-1.409,0x526057,0]]){
  at(x,z,a,()=>parkedCycle(0,0,0,c,!!m),.516)
 }
 for(let j=0;j<4;j++){
  const h=.51-j*.126
  B(9.198,20.195+j*.409,0,3.946,.423,h,0xafaa9e,stone)
  B(9.198,20.372+j*.409,h-.041,3.962,.078,.042,0xc6c2b6,6)
 }
 for(let [x,w] of [[4.828,4.46],[13.443,4.117]]){
  B(x,20.876,.005,w,1.503,.189,0xafaba2,stone)
  B(x,20.87,.186,w-.199,1.31,.129,0x6c7544)
  B(x,21.578,.176,w+.096,.152,.101,0xd9d3bf,6)
  let tall=x>0
  const n=ceil(w*2.239)
  for(let j=0;j<n;j++){
   let u=x+(j+.5-n*.5)*(w-.233)/n
   for(let s of duo){
    let z=20.845+s*.331+.043*cos(j)
    B(u,z,.264,.511,.694,(tall?.481:.186)+.136*sin(j*2+s),[0x6d8344,0x5f793d,0x7b934d,0x546c38,0x718544][(j+s+5)%5],2)
    if(tall&&j%2===0)B(u-.088,z-.06,.615,.368,.353,.249+.126*sin(j*5),0x74934e,2)
   }
  }
 }
 B(-9.087,21.685,.007,12.081,1.275,.084,0x738146,2)
 for(let i=0;i<18;i++)B(-14.732+i*.664,21.528+.121*sin(i),.066,.745,.814,.107+.082*sin(i*2.441),0x738648,2)
 parkedCycle(-4.761,22.722,H-.061,0x974548,false)
 for(let [x,z,h] of [[-15.897,20.345,15.266],[15.899,20.379,14.965]]){
  tree(x,z,h,.309,{crown:.89,trunk:.621,evergreen:false})
  B(x,z,.03,.749,.73,1.413,0xd2d1c4)
  ring(x,z,.025,.781,.176,.207,0xaaa89d,6,12)
 }
 // 横向伸展的枝干从南端掠过台阶上方，留出斜招牌的视线。
 function limb(points,width){
  for(let i=1;i<points.length;i++)overheadBar(...points[i-1],...points[i],width*(1-.135*i),0x544134)
 }
 limb([[-15.9,20.35,2.51],[-13.83,20.124,4.842],[-10.712,20.362,5.311],[-7.167,20.304,5.844],[-4.412,20.333,6.124],[-1.812,20.067,6.494]],.455)
 limb([[-10.773,20.393,5.302],[-9.456,21.744,5.899],[-8.544,22.255,6.872],[-6.641,22.287,7.707]],.259)
 limb([[-5.128,20.334,6.061],[-4.359,20.736,6.64],[-3.175,20.724,7.344],[-1.213,20.539,7.19],[.281,20.598,6.52]],.151)
 for(let [x,z,y,r] of [[-11.399,20.922,5.847,3.894],[-8.639,22.46,6.206,3.194],[-7.824,21.766,6.993,3.24],[-4.111,20.685,6.992,2.873],[-2.272,20.229,6.701,2.841],[-1.075,20.099,6.187,2.514],[.417,20.656,5.82,1.92],[-3.47,21.832,6.367,2.765],[-6.298,20.336,6.126,2.86],[-8.499,19.472,5.775,2.966]])crown(x,z,y,r)
 function crown(x,z,y,r){
  const growth=crownRoot(x,z,r*.49,.56)
  B(x,z,y,r,r*.82,r*.57,0xc6d8ab,56,.411)
  B(x+.12,z-.293,y+r*.479,r*.826,r*.678,r*.35,0xc9dbb7,56,.416)
  B(x+r*.35,z+r*.238,y-.26,r*.591,r*.579,r*.433,0xb3c9a5,56,.402)
  crownTips(growth,growth.start,[x,z,y])
 }
 const st=5.757
 B(st,20.61,.178,.26,.28,2.616,0x605143)
 for(let s of duo){
  limb([[st,20.608,1.364],[st+s*.364,20.611,2.409],[st+s*1.628,20.503,3.916],[st+s*2.31,20.677,4.134]],.123)
  limb([[st+s*.726,20.635,2.917],[st+s*2.203,20.661,3.462],[st+s*2.409,20.557,3.944]],.077)
  crown(st+s*2.14,20.52,4.092,1.046)
  crown(st+s*1.742,20.471,4.265,.913)
  crown(st+s*.777,20.47,3.473,.812)
 }
 B(st,20.61,.197,.295,.3,1.14,0xe6deca)
 for(let s of duo){
  limb([[st,20.61,2.276],[st+s*.479,20.649,3.545],[st+s*.632,20.705,4.716],[st+s*1.806,20.466,5.896]],.192)
  limb([[st+s*.594,20.705,4.43],[st+s*1.416,20.741,4.934],[st+s*2.235,20.994,5.173]],.135)
  crown(st+s*1.435,20.712,5.315,2.094)
  crown(st+s*1.9,20.377,4.99,1.343)
 }
 crown(st,20.47,6.239,2.861)
 seed=keep
}

function fangtaBack(){
 const iron=0x65645e,cap=0xadaea2
 // The steel ladder runs up to the low kitchen parapet by the south-west return.
 at(-15.308,-16.685,-H,()=>{
  for(let x of duo){
   B(x*.448,.617,.747,.095,.1,9.823,iron)
   B(x*.448,.221,10.466,.111,.876,.106,iron,6)
   for(let j of [1.247,3.373,5.323,7.74,9.023])B(x*.448,.342,j,.116,.645,.107,iron)
  }
  for(let j=0;j<22;j++)B(0,.635,1.061+j*.392,.922,.076,.078,0x747671)
  for(let z of [-2.176,2.237]){
   B(z,.077,.058,.153,.143,8.148,cap,6)
   B(z,.11,8.169,.271,.364,.25,0x868887,6)
   for(let y of [.882,3.995,6.47])B(z,.134,y,.185,.152,.114,iron)
  }
 })
 B(0,-20.495,6.547,30.589,.264,.182,0xb8b3aa,6)
 for(let j=-4;j<5;j++){
  B(j*3.164,-20.424,6.773,2.618,.146,.677,0x525d5d,51,.608)
  B(j*3.164,-20.52,7.431,2.765,.334,.098,0xc4c0b3,6)
 }
 for(let j=0;j<5;j++){
  let z=-18.32+j*1.367
  B(15.319,z,7.339,.226,.119,2.659,0x596971,6)
  B(14.431,z-.603,9.826,2.436,1.34,.152,0x80a3a8,6)
 }
 B(-11.794,-17.487,8.263,1.245,1.106,1.193,0xa96334)
 B(-11.794,-17.487,9.435,1.306,1.149,.117,0xb67a47,6)
}

// 苏州大学本部怡远楼南入口门厅（墙完成面 z=0，+z 向南，总宽<=10.44，总高 5.12）
function yiSouthPortal(){
 const granDark=0x484f57,granMain=0x5d656d,granLight=0x737b83,granStep=0x6b727a
 const recessDark=0x2d343c,fluteCol=0x6d7680,fluteEdge=0x3a4149
 const stoneLedge=0xc2c6c7,stoneDrip=0x8d9398,friezeBg=0xd8d1c4,friezeLine=0xede6d8
 const corbelBg=0x5a6169,eaveSlab=0xb3b8bc,grooveDark=0x343a41,flangeDark=0x4a5159,copingCol=0x5e656d
 const aluDark=0x2a3138,handleSilver=0xdde3e8,glassTint=0x2d4b5a,lobbyDark=0x16222c
 const silverPlate=0xc8cfd6,whitePlate=0xf2f4f7,bronzePlate=0xb1a89b,darkPlate=0x55524e
 const frameEdge=0x838a92,redAccent=0x7c2f34,inkBar=0x2c333b,uwaBlue=0x1f4388,uwaGold=0xe0b438

 // 地面树障与柔和投影覆盖（出入口中央留空以保行走通行）
 cover(0,1.49,9.6,4.46,0,.52)

 // 苏式回纹石檐连续单元：每单元7道互不重叠的细线短条，避免共面闪烁
 function huiwenRun(span,count,y0,fh){
  const u=span/count,t=.042,dp=.048,zc=dp*.5
  const yb=y0,yt=y0+fh,yLo=y0+fh*.30,yHi=y0+fh*.70-t
  for(let i=0;i<count;i++){
   const x0=-span*.5+i*u
   B(x0+t*.5,zc,yb,t,dp,fh-t,friezeLine,cornice)
   B(x0+u*.39,zc,yt-t,u*.78,dp,t,friezeLine,cornice)
   B(x0+u*.78-t*.5,zc,yLo+t,t,dp,yt-t-(yLo+t),friezeLine,cornice)
   B(x0+u*.61,zc,yLo,u*.34,dp,t,friezeLine,cornice)
   B(x0+u*.61,zc,yb,u*.78,dp,t,friezeLine,cornice)
   B(x0+u*.22+t*.5,zc,yb+t,t,dp,yHi-(yb+t),friezeLine,cornice)
   B(x0+u*.39,zc,yHi,u*.34,dp,t,friezeLine,cornice)
  }
  B(span*.5+t*.5,zc,yb,t,dp,fh,friezeLine,cornice)
 }

 // 檐下五阶凹状石垛（下足外挑、中腰内收、上额逐级外挑托檐）
 function concaveCorbel(corner=false,sx=0){
  const tiers=[
   [4.54,.05,.20,.34,0x91979d],
   [4.59,.06,.13,.28,0x767d85],
   [4.65,.06,.16,.29,0x848b92],
   [4.71,.06,.24,.33,0x979da3],
   [4.77,.05,.34,.38,0xa9afb4]
  ]
  for(let i=0;i<tiers.length;i++){
   const [ty,th,proj,bw,col]=tiers[i]
   if(corner){
    const wTot=.18+proj,dTot=.18+proj
    B(sx*(4.30+wTot*.5),2.32+dTot*.5,ty,wTot,dTot,th,col,cornice)
   }else{
    B(0,proj*.5,ty,bw,proj,th,col,cornice)
   }
  }
 }

 // 1. 台基（高 0.286）与南侧三级薄台阶（宽 9，z=2.36 至 3.716）及门垫
 B(0,.815,0,9.0,3.09,.286,granStep,stone)
 const stepRise=.286/3,stepRun=1.356/3
 for(let j=0;j<3;j++){
  const sh=.286-j*stepRise,sz=2.36+(j+.5)*stepRun
  B(0,sz,0,9.0,stepRun,sh,j===1?0x666d75:granStep,stone)
  B(0,2.36+(j+1)*stepRun+.006,sh-.024,9.02,.012,.016,granDark,cornice)
 }
 B(0,.54,.286,2.16,.98,.014,0x7b3e2b,cornice)

 // 2. 左右深灰花岗岩门柱（居中 x=±3.451，宽 1.78，总深 2.36，外缘 z=2.357，侧面留穿廊开口）
 for(let s of duo){
  const px=s*3.451
  // 前主柱墩与底座踢脚（上下分接无重叠）
  B(px,1.917,.286,1.81,.91,.12,granDark,stone)
  B(px,1.917,.406,1.78,.88,3.123,granMain,stone)
  // 后靠墙柱墩与底座踢脚
  B(px,.217,.286,1.81,.47,.12,granDark,stone)
  B(px,.217,.406,1.78,.44,3.123,granMain,stone)
  // 侧面开口上过梁，连结前后柱墩
  B(px,.957,3.369,1.78,1.04,.16,granDark,stone)
  // 前柱墩干挂花岗岩横缝与外侧石材分格细线
  for(let gy of [.94,1.56,2.18,2.76,3.306]){
   B(px,2.361,gy,1.76,.012,.014,granDark,cornice)
   B(s*4.345,1.917,gy,.012,.86,.014,granDark,cornice)
  }
  B(s*4.345,1.917,.41,.012,.016,3.102,granDark,cornice)
 }

 // 3. 退凹门厅内墙、吊顶筒灯、暗景内厅与双开玻璃推门（门顶高 3.469）
 for(let s of duo)B(s*1.995,-.345,.286,1.13,.77,3.243,granDark,stone)
 B(0,-.345,3.469,2.86,.77,.06,granDark,cornice)
 B(0,1.19,3.489,5.12,2.30,.04,0x495058,cornice)
 for(let lx of [-1.45,0,1.45])B(lx,1.18,3.459,.24,.24,.03,0xfff0cc,bulb,.72)
 // 内厅深色玻璃背衬（退于背景墙 z=-0.74 之前）
 B(0,-.68,.286,2.82,.06,3.183,lobbyDark,curtain,.65)

 // 门洞铝框、两侧窄亮条与顶部亮窗（顶高 3.469）
 B(0,.02,.286,2.84,.12,.018,granLight,cornice)
 B(0,.02,2.46,2.74,.086,.06,aluDark,cornice)
 B(0,.02,3.409,2.86,.096,.06,aluDark,cornice)
 B(0,.02,2.52,2.74,.03,.889,glassTint,pane,.36)
 for(let sx of [-1.40,-1.05,1.05,1.40])B(sx,.02,.304,.06,.096,3.105,aluDark,cornice)
 for(let s of duo){
  B(s*1.225,.02,.304,.29,.03,2.156,glassTint,pane,.30)
  B(s*.46,.02,2.52,.04,.07,.48,aluDark,cornice)
 }

 // 双扇向外敞开玻璃推门与大型金属弧形拉手（用 overheadBar 勾勒流畅弧线）
 const arcAng=[-1.32,-.66,0,.66,1.32]
 for(let s of duo){
  at(s*1.03,.04,-s*.12,()=>{
   // 门扇上下横框、左右竖挺、玻璃与顶闭门器
   B(0,.505,.304,.055,1.01,.11,aluDark,cornice)
   B(0,.505,2.39,.055,1.01,.07,aluDark,cornice)
   B(0,.03,.414,.055,.06,1.976,aluDark,cornice)
   B(0,.98,.414,.055,.06,1.976,aluDark,cornice)
   B(0,.505,.414,.022,.89,1.976,glassTint,pane,.42)
   B(0,.22,2.40,.08,.22,.05,0x687078,cornice)
   // 门玻璃提示小标贴
   B(0,.78,1.52,.028,.12,.14,0xdfe4e8,cornice)
   B(0,.78,1.34,.028,.12,.08,0xcbd2d8,cornice)
   // 内外双侧大型弧形不锈钢拉手（C 弧向铰链侧弓出，关门成圆）
   const rArc=.44,zCen=.95,yCen=1.38
   for(let side of duo){
    const hx=side*.052
    for(let k=0;k<4;k++){
     const a0=arcAng[k],a1=arcAng[k+1]
     overheadBar(
      hx,zCen-rArc*cos(a0),yCen+rArc*sin(a0),
      hx,zCen-rArc*cos(a1),yCen+rArc*sin(a1),
      .028,handleSilver
     )
    }
   }
   // 拉手上下穿玻璃金属支脚
   for(let ang of [-1.32,1.32]){
    B(0,zCen-rArc*cos(ang),yCen+rArc*sin(ang)-.016,.116,.032,.032,0xbec6ce,cornice)
   }
  })
 }

 // 4. 深灰花岗岩门柱三块大铭牌（不虚构文字，以银牌短横及盾徽表达版式）
 const rx=3.451,pz=2.368
 // 右柱上牌：拉丝银牌
 B(rx,pz,2.19,1.10,.022,.60,frameEdge,cornice)
 B(rx,pz+.018,2.20,1.06,.024,.58,silverPlate,cornice)
 for(let dx of [-.18,0,.18])B(rx+dx,pz+.035,2.56,.11,.012,.042,redAccent,cornice)
 B(rx,pz+.035,2.35,.58,.012,.052,inkBar,cornice)
 // 右柱中牌：白底蓝字校徽牌（左盾徽内含双斜线人字金纹，右蓝短横）
 B(rx,pz,1.49,1.10,.022,.64,frameEdge,cornice)
 B(rx,pz+.018,1.50,1.06,.024,.62,whitePlate,cornice)
 B(rx-.33,pz+.035,1.72,.21,.014,.25,uwaBlue,cornice)
 overheadBar(rx-.38,pz+.044,1.87,rx-.33,pz+.044,1.77,.022,uwaGold)
 overheadBar(rx-.28,pz+.044,1.87,rx-.33,pz+.044,1.77,.022,uwaGold)
 B(rx+.13,pz+.035,1.91,.54,.012,.028,uwaBlue,cornice)
 B(rx+.13,pz+.035,1.82,.58,.012,.044,uwaBlue,cornice)
 B(rx+.13,pz+.035,1.73,.54,.012,.042,uwaBlue,cornice)
 B(rx,pz+.035,1.59,.84,.012,.032,0x3c5a8a,cornice)
 // 右柱下牌：香槟灰银牌
 B(rx,pz,.79,1.10,.022,.64,frameEdge,cornice)
 B(rx,pz+.018,.80,1.06,.024,.62,bronzePlate,cornice)
 for(let dx of [-.18,0,.18])B(rx+dx,pz+.035,1.18,.11,.012,.042,redAccent,cornice)
 B(rx,pz+.035,.97,.44,.012,.052,inkBar,cornice)
 // 左柱三块深色金属铭牌（带细银短横）
 for(let py of [.80,1.50,2.20]){
  B(-rx,pz+.014,py,1.02,.03,.56,darkPlate,cornice)
  B(-rx,pz+.034,py+.34,.52,.012,.034,0xa4abb2,cornice)
  B(-rx,pz+.034,py+.18,.66,.012,.038,0x8e959c,cornice)
 }

 // 5. 左侧自动饮料机（置于西侧门廊开口内，朝东 +x）与黄色垃圾桶
 const vx=-2.84,vz=.957,vy=.286
 B(vx,vz-.36,vy,.66,.08,.05,0x2b3137,cornice)
 B(vx,vz+.36,vy,.66,.08,.05,0x2b3137,cornice)
 B(vx,vz,vy+.05,.76,.98,1.84,0xe3e7ea,cornice)
 B(vx,vz,vy+1.89,.78,1.00,.04,0xb8c0c6,cornice)
 // 饮料机正面（+x 面）：顶部黑屏、货窗、四层彩色饮品、右侧蓝色操作带与底部取货口
 B(vx+.385,vz+.08,vy+1.52,.03,.62,.28,0x171d23,cornice)
 B(vx+.385,vz+.08,vy+.66,.03,.62,.82,0x22323d,pane,.48)
 const drinkCols=[0xc94238,0x3f8f54,0xe0a22e,0x3b7db8]
 for(let r=0;r<4;r++){
  const ry=vy+.72+r*.19
  B(vx+.398,vz+.08,ry,.016,.58,.024,0xd0d6dc,cornice)
  B(vx+.398,vz+.08,ry+.03,.016,.52,.095,drinkCols[r],cornice)
 }
 B(vx+.385,vz-.34,vy+.66,.03,.17,1.14,0x235fa8,cornice)
 B(vx+.398,vz-.34,vy+1.22,.016,.11,.18,0x172536,cornice)
 B(vx+.385,vz+.02,vy+.22,.03,.70,.28,0x1e262e,cornice)
 B(vx+.398,vz+.02,vy+.09,.016,.72,.09,0x2b629e,cornice)

 // 黄色垃圾桶（靠左内墙、左门扇旁）
 const bx=-1.64,bz=.25
 B(bx,bz,.286,.34,.30,.54,0xe2b124,cornice)
 B(bx,bz,.826,.38,.34,.04,0xd19f1a,cornice)
 B(bx,bz,.866,.35,.31,.05,0xe6b72c,cornice)
 B(bx,bz+.156,.52,.16,.014,.14,0x3c3426,cornice)

 // 以台阶顶面为基准留出净高，让两种步行视角都能走到玻璃门边。
 at(0,0,0,()=>{
  // 6. 门楣黑灰竖向凹槽带（y=3.12..3.70，高 0.58，绕正面与东西两侧）
  B(0,1.185,3.15,8.68,2.37,.52,recessDark,cornice)
  B(0,1.205,3.12,8.76,2.41,.03,fluteEdge,cornice)
  B(0,1.205,3.67,8.76,2.41,.03,fluteEdge,cornice)
  const frontFlutes=50
  for(let i=0;i<frontFlutes;i++){
   const fx=-4.28+i*(8.56/(frontFlutes-1))
   B(fx,2.395,3.15,.072,.055,.52,fluteCol,cornice)
  }
  const sideFlutes=14
  for(let s of duo){
   B(s*4.365,2.385,3.15,.075,.075,.52,0x77808a,cornice)
   for(let i=0;i<sideFlutes;i++){
    const fz=.10+i*(2.16/(sideFlutes-1))
    B(s*4.365,fz,3.15,.055,.072,.52,fluteCol,cornice)
   }
  }

  // 7. 下挑石线脚、苏式回纹石檐与中挑石线脚（y=3.70..4.54）
  B(0,1.31,3.70,9.20,2.62,.03,stoneDrip,cornice)
  B(0,1.33,3.73,9.28,2.66,.17,stoneLedge,stone)
  // 回纹底板（退进至 z=2.54，两侧 x=±4.52）
  B(0,1.27,3.90,9.04,2.54,.48,friezeBg,stone)
  // 正面11组、东西两侧各3组苏式回纹浮雕短线条
  at(0,2.54,0,()=>huiwenRun(8.80,11,3.94,.40))
  at(4.52,1.27,H,()=>huiwenRun(2.34,3,3.94,.40))
  at(-4.52,1.27,-H,()=>huiwenRun(2.34,3,3.94,.40))
  // 中挑石线脚（承托檐下凹状垛）
  B(0,1.32,4.38,9.24,2.64,.03,stoneDrip,cornice)
  B(0,1.34,4.41,9.32,2.68,.13,stoneLedge,stone)

  // 8. 檐下凹状垛（正面7垛含双转角 + 东西侧各2垛，共11垛，y=4.54..4.82）
  B(0,1.25,4.54,8.96,2.50,.28,corbelBg,stone)
  for(let i=-2;i<=2;i++)at(i*1.49,2.50,0,()=>concaveCorbel(false))
  for(let s of duo){
   concaveCorbel(true,s)
   for(let cz of [.24,1.34])at(s*4.48,cz,s*H,()=>concaveCorbel(false))
  }

  // 9. 前檐挑板、黑灰凹槽、翻边与可积雪压顶（z=0..2.985，顶高 5.12，总宽 10.32<10.44）
  B(0,1.455,4.82,9.90,2.91,.13,eaveSlab,cornice)
  B(0,1.42,4.95,9.76,2.84,.06,grooveDark,cornice)
  B(0,1.4925,5.01,10.12,2.985,.07,flangeDark,cornice)
  // 左右转角黑灰翻边折收细节（呼应实拍檐端卷边）
  for(let s of duo){
   B(s*5.08,2.945,4.94,.08,.08,.05,grooveDark,cornice)
   B(s*5.10,2.895,4.99,.08,.18,.09,flangeDark,cornice)
   B(s*5.11,2.9225,5.08,.10,.125,.04,copingCol,roof)
   B(s*5.09,.14,4.99,.06,.24,.09,flangeDark,cornice)
  }
  // 压顶四周框边与屋面平顶（roof=5 可积雪，最高处 z=0..2.985 顶高 5.12）
  B(0,2.925,5.08,10.12,.12,.04,copingCol,roof)
  B(0,.06,5.08,9.88,.12,.04,copingCol,roof)
  for(let s of duo)B(s*5.00,1.4325,5.08,.12,2.865,.04,copingCol,roof)
  B(0,1.4925,5.08,9.88,2.745,.02,0x676e76,roof)
 },.409)
}

// 苏州大学天赐庄校区激光实验楼西山墙前江南棕榈（总计124个B，半径<=1.72）
function labPalm(h,angle){
 const H0=h||5,A0=angle||0,sc=clamp(.92+(H0-4.6)*.05,.86,1.02)
 // 朴素自然配色：深褐纤维干、灰棕残叶柄鳞片、黄褐老枯叶、橄榄绿叶柄、墨绿常绿掌叶
 const bark=[0x443326,0x4b382a,0x3f2f23,0x473629,0x3c2d22,0x36281e]
 const scales=[0x6e5f50,0x7b6b59,0x625345,0x837360,0x594b3e]
 const stalkA=0x556939,stalkB=0x5f7441
 const hubCols=[0x203b25,0x244129]
 const lowCols=[0x25432a,0x2a4a2f,0x223e27]
 const midCols=[0x2b4d30,0x315435,0x26452b]
 const topCols=[0x335838,0x39603d,0x2e5133]

 // 单片裂瓣：从掌心(0,hc)沿偏角phi放射伸出
 function lobe(hc,s0,s1,y,w,th,phi,col){
  const sm=(s0+s1)*.5,len=s1-s0
  B(sin(phi)*sm,hc+cos(phi)*sm,y,w,len,th,col,0,0,phi)
 }

 // 下层/中层五裂掌状扇叶（8或9个B）
 function fullFan(az,y0,rBase,rise,sMid,sSide,sOut,droop,cols,k){
  at(0,0,az,()=>{
   const r1=rBase*.54,r2=rBase+.04,hc=rBase+.05*sc
   // 两级台阶叶柄，与树干和掌心实连
   B(0,(.05+r1)*.5,y0,.060,r1-.05,rise*.52+.032,stalkA,0)
   B(0,(rBase*.48+r2)*.5,y0+rise*.46,.054,r2-rBase*.48,rise*.55+.028,stalkB,0)
   const yH=y0+rise-.015
   // 掌心基部
   B(0,hc,yH,.26*sc,.22*sc,.085,hubCols[k&1],0)
   const skew=(k%3-1)*.028
   const aO1=-.86+skew,aI1=-.42+skew,aC=skew*.5,aI2=.42+skew,aO2=.86+skew
   if(droop){
    // 外展略垂：外侧裂瓣微下沉，中瓣分两段下垂
    lobe(hc,.02,sOut,yH-.046,.094*sc,.060,aO1,cols[2])
    lobe(hc,.02,sOut*.97,yH-.042,.094*sc,.060,aO2,cols[2])
    lobe(hc,.02,sSide,yH-.026,.104*sc,.062,aI1,cols[0])
    lobe(hc,.02,sSide*.98,yH-.022,.104*sc,.062,aI2,cols[1])
    const sCut=sMid*.52
    lobe(hc,.02,sCut,yH+.008,.110*sc,.062,aC,cols[0])
    lobe(hc,sCut-.04,sMid,yH-.084,.094*sc,.104,aC,cols[1])
   }else{
    // 外上伸展：裂瓣自掌心微抬交错展开
    const lift=rise>.14?1:0
    lobe(hc,.02,sOut,yH+(lift?.018:-.022),.094*sc,.060,aO1,cols[2])
    lobe(hc,.02,sOut*.98,yH+(lift?.022:-.018),.094*sc,.060,aO2,cols[2])
    lobe(hc,.02,sSide,yH+(lift?.046:-.006),.104*sc,.066,aI1,cols[0])
    lobe(hc,.02,sSide*.99,yH+(lift?.050:-.002),.104*sc,.066,aI2,cols[1])
    lobe(hc,.02,sMid,yH+(lift?.066:.006),.108*sc,.070,aC,cols[1])
   }
  })
 }

 // 顶层斜举嫩掌叶（三瓣+中瓣上仰两阶，共7个B）
 function topFan(az,y0,rBase,rise,sMid,sSide,k){
  at(0,0,az,()=>{
   const r1=rBase*.52,r2=rBase+.04,hc=rBase+.04*sc
   B(0,(.04+r1)*.5,y0,.052,r1-.04,rise*.54+.024,stalkA,0)
   B(0,(rBase*.44+r2)*.5,y0+rise*.48,.048,r2-rBase*.44,rise*.54+.024,stalkB,0)
   const yH=y0+rise-.018
   B(0,hc,yH,.20*sc,.18*sc,.125,hubCols[1],0)
   const sk=(k%2?.025:-.025)
   lobe(hc,.02,sSide,yH+.096,.092*sc,.135,-.46+sk,topCols[0])
   lobe(hc,.02,sSide*.96,yH+.102,.092*sc,.135,.46+sk,topCols[2])
   const sCut=sMid*.56
   lobe(hc,.02,sCut,yH+.108,.102*sc,.145,sk*.4,topCols[0])
   lobe(hc,sCut-.04,sMid,yH+.232,.084*sc,.162,sk*.4,topCols[1])
  })
 }

 at(0,0,A0,()=>{
  // 1. 直立细瘦深褐纤维老干，上窄下宽（6个B）
  const segs=[
   [0,.34,.360],
   [.32,H0*.22,.315],
   [.30+H0*.22,H0*.22,.285],
   [.28+H0*.44,H0*.22,.260],
   [.26+H0*.66,H0*.20,.240],
   [.24+H0*.86,H0*.14,.222]
  ]
  for(let i=0;i<segs.length;i++){
   const [sy,sh,sw]=segs[i]
   B(0,0,sy,sw,sw,sh,bark[i],0)
  }

  // 2. 灰棕色残旧叶柄摞压鳞片，下疏上密（12个B）
  const scTs=[.24,.36,.48,.59,.69,.76,.815,.858,.892,.922,.948,.972]
  for(let i=0;i<scTs.length;i++){
   const t=scTs[i],ang=i*2.39996
   const baseW=t<.35?.335:t<.55?.305:t<.75?.285:.292+(i-6)*.005
   const sw=baseW,sd=baseW+.048+(i>6?.022:0)
   const sh=i<4?.115:clamp(H0*.026,.122,.152)
   const off=.026+(i>6?.014:0)
   B(sin(ang)*off,cos(ang)*off,H0*t-sh*.5,sw,sd,sh,scales[i%scales.length],0,0,ang)
  }

  // 3. 树冠下少量黄褐色垂挂老枯叶（3×3=9个B）
  const dead=[
   [.95,H0-.15,.36,0x93794c,0x82683f],
   [2.88,H0-.19,.44,0x8c7246,0x9b8052],
   [5.18,H0-.17,.38,0x90764a,0x7f653d]
  ]
  for(let i=0;i<dead.length;i++){
   const [az,y0,drop,c1,c2]=dead[i],sg=i%2?1:-1
   at(0,0,az,()=>{
    B(0,.19,y0-.08,.062,.27,.082,0x7a623b,0)
    B(sg*.01,.34,y0-.46,.23*sc,.15,.42,c1,0,0,sg*.12)
    B(-sg*.02,.41,y0-.42-drop,.14*sc,.11,drop+.04,c2,0,0,-sg*.18)
   })
  }

  // 4. 树冠中心直立嫩芽（2个B）
  B(.02,.01,H0+.18,.11,.11,.25,0x4f6436,0,0,.4)
  B(.03,.02,H0+.39,.068,.068,.29,0x2f5334,0,0,.95)

  // 5. 下层外展掌叶：含两片自然下垂长叶（34个B）
  const lowFans=[
   [.12,H0-.06,.77*sc,.10,.82*sc,.70*sc,.54*sc,1],
   [1.64,H0-.03,.74*sc,.11,.76*sc,.66*sc,.51*sc,0],
   [3.26,H0-.07,.79*sc,.09,.83*sc,.71*sc,.55*sc,1],
   [4.82,H0-.04,.72*sc,.12,.74*sc,.65*sc,.50*sc,0]
  ]
  for(let i=0;i<lowFans.length;i++){
   const [az,y0,rb,rs,sm,ss,so,dr]=lowFans[i]
   fullFan(az,y0,rb,rs,sm,ss,so,dr,lowCols,i)
  }

  // 6. 中层外上方伸展主叶冠：错落疏密五叶（40个B）
  const midFans=[
   [.78,H0+.05,.67*sc,.20,.78*sc,.68*sc,.52*sc],
   [2.18,H0+.08,.64*sc,.21,.75*sc,.65*sc,.50*sc],
   [3.62,H0+.04,.69*sc,.18,.80*sc,.69*sc,.53*sc],
   [4.34,H0+.10,.61*sc,.22,.72*sc,.63*sc,.48*sc],
   [5.66,H0+.06,.66*sc,.19,.77*sc,.67*sc,.51*sc]
  ]
  for(let i=0;i<midFans.length;i++){
   const [az,y0,rb,rs,sm,ss,so]=midFans[i]
   fullFan(az,y0,rb,rs,sm,ss,so,0,midCols,i+4)
  }

  // 7. 顶层斜举嫩掌叶（21个B）
  const topFans=[
   [.42,H0+.18,.38*sc,.25,.60*sc,.44*sc],
   [2.62,H0+.22,.35*sc,.28,.56*sc,.41*sc],
   [4.98,H0+.19,.40*sc,.26,.58*sc,.43*sc]
  ]
  for(let i=0;i<topFans.length;i++){
   const [az,y0,rb,rs,sm,ss]=topFans[i]
   topFan(az,y0,rb,rs,sm,ss,i)
  }
 })
}

function westDryingRack(w,covered=false,index=0){
 const len=w
 const idx=index%6
 const rodY=1.92
 const rodZs=covered?[-.62,-.21,.21,.62]:[-.46,-.155,.155,.46]
 const usableHalf=len*.5-(covered?.30:.36)
 if(covered){
  const frameCol=0x7b8287,frameDark=0x646b70,rodCol=0xbac1c6
  const postX=len*.5-.16,postZ=1.01
  for(let sx of duo)for(let sz of duo){
   B(sx*postX,sz*postZ,0,.15,.15,.05,frameDark,cornice)
   B(sx*postX,sz*postZ,.05,.08,.08,2.21,frameCol,cornice)
  }
  for(let sz of duo)B(0,sz*postZ,2.26,len-.24,.076,.09,frameCol,cornice)
  for(let sx of duo)B(sx*postX,0,2.26,.076,postZ*2-.076,.08,frameCol,cornice)
  B(0,0,2.88,len-.18,.06,.07,frameDark,cornice)
  for(let sx of duo)for(let sz of duo){
   overheadBar(sx*postX,sz*postZ,2.34,sx*postX,0,2.91,.045,frameCol)
  }
  const tiers=[
   [0,.42,2.95,.09,0xcdd3d7],
   [.39,.364,2.86,.11,0xc5ccd1],
   [.71,.284,2.71,.17,0xbcc4ca],
   [.955,.214,2.50,.23,0xb3bcc3],
   [1.113,.114,2.27,.25,0xa9b3ba]
  ]
  B(0,0,tiers[0][2],len,tiers[0][1],tiers[0][3],tiers[0][4],roof)
  for(let i=1;i<tiers.length;i++){
   let [tz,td,ty,th,tc]=tiers[i]
   for(let s of duo)B(0,s*tz,ty,len-i*.006,td,th,tc,roof)
  }
  for(let sx of duo)B(sx*postX,0,1.843,.06,postZ*2-.08,.069,frameDark,cornice)
  for(let rz of rodZs)B(0,rz,rodY-.026,len-.30,.044,.044,rodCol,cornice)
 }else{
  const steel=0xb6bdc2,steelHi=0xcfd5d9,steelDark=0x8b9399,rodCol=0xc2c8cc
  const postX=len*.5-.24
  for(let sx of duo){
   const px=sx*postX
   B(px,0,0,.14,.14,.05,steelDark,cornice)
   B(px,0,.05,.075,.075,1.775,steel,cornice)
   B(px,0,1.825,.075,1.24,.073,steel,cornice)
   for(let t of duo){
    B(px,t*.625,1.855,.072,.076,.135,steel,cornice)
    B(px,t*.635,1.99,.116,.12,.11,steelHi,cornice)
    B(px,t*.635,2.10,.074,.076,.03,0xd4dade,roof)
    overheadBar(px,0,1.35,px,t*.49,1.84,.036,steel)
   }
  }
  for(let rz of rodZs)B(0,rz,rodY-.022,len-.04,.044,.044,rodCol,cornice)
 }
 function placeX(u,halfW){
  return u*(usableHalf>halfW?usableHalf-halfW:0)
 }
 function bedsheet(r,u,baseSpan,drop,col,skew){
  const span=clamp(baseSpan*(len/4.4),.72,1.38)
  const x=placeX(u,span*.52),z=rodZs[r],topY=rodY+.035
  B(x,z,topY-drop,span,.084,drop,col,cornice)
  B(x+skew*.035,z+skew*.038,topY-drop*.90,span*.88,.054,drop*.88,tint(col,.91),cornice)
  B(x-span*.30,z+skew*.012,topY-drop-.09,span*.32,.068,.10,tint(col,.95),cornice)
  B(x+span*.28,z-skew*.012,topY-drop-.13,span*.25,.066,.14,tint(col,.97),cornice)
 }
 function shirt(r,u,col,longSleeve,flip){
  const x=placeX(u,.30),z=rodZs[r]
  B(x,z,1.77,.036,.032,.16,0x90989e,cornice)
  B(x,z,1.18,.36,.074,.60,col,cornice)
  for(let s of duo){
   if(longSleeve)B(x+s*.225,z,1.24,.10,.060,.52,tint(col,.93),cornice)
   else B(x+s*.23,z,1.54,.11,.060,.22,tint(col,.93),cornice)
  }
  B(x+flip*.10,z+flip*.012,1.11,.14,.060,.08,tint(col,.91),cornice)
 }
 function towel(r,u,col,stripeCol,drop,flip){
  const tw=.34,x=placeX(u,tw*.52),z=rodZs[r],topY=rodY+.035
  B(x,z,topY-drop,tw,.078,drop,col,cornice)
  B(x,z,topY-drop+.07,tw+.008,.086,.055,stripeCol,cornice)
  B(x+flip*tw*.22,z+flip*.012,topY-drop-.06,tw*.44,.062,.07,tint(col,.92),cornice)
 }
 function trousers(r,u,col,flip){
  const x=placeX(u,.16),z=rodZs[r]
  B(x,z,1.80,.22,.032,.13,0x8d959b,cornice)
  B(x,z,1.60,.28,.074,.21,col,cornice)
  B(x-.074,z+flip*.008,.98,.122,.064,.63,col,cornice)
  B(x+.074,z-flip*.008,1.03,.122,.064,.58,tint(col,.92),cornice)
 }
 if(idx===0){
  bedsheet(0,-.45,.98,1.16,0xdad5ca,1)
  towel(0,.72,0x7b95a4,0x647d8c,.48,1)
  shirt(1,.28,0x455668,false,-1)
  shirt(3,-.58,0xb49d84,true,1)
  trousers(3,.18,0x383e45,1)
  towel(3,.78,0xd1c8b8,0xb5aa98,.44,-1)
  if(len>=5.0)towel(2,-.32,0x839684,0x6c7f6d,.46,1)
 }else if(idx===1){
  shirt(0,-.68,0x687a6a,false,1)
  bedsheet(0,.42,.94,1.12,0xd2cec6,-1)
  towel(1,-.12,0x9b7c7d,0x826566,.46,1)
  bedsheet(2,-.44,.96,1.20,0xd9d3c6,1)
  trousers(3,.08,0x767c82,-1)
  shirt(3,.74,0x677987,false,-1)
  if(len>=5.0)towel(1,.58,0xbfa88e,0xa48e76,.48,-1)
 }else if(idx===2){
  trousers(0,-.70,0x4e6073,1)
  shirt(0,.02,0x8d9296,true,-1)
  towel(0,.74,0xbfa88e,0xa69077,.46,1)
  bedsheet(1,.25,1.02,1.18,0xd8d2c5,-1)
  shirt(3,-.52,0x996a64,false,1)
  towel(3,.46,0x839684,0x6a7d6b,.50,-1)
  if(len>=5.0)towel(2,.35,0x7b95a4,0x627b89,.45,1)
 }else if(idx===3){
  towel(0,.18,0x7b95a4,0x637c8a,.46,-1)
  towel(0,.76,0xd1c8b8,0xb6ab98,.44,1)
  shirt(1,-.56,0x3b4148,true,1)
  shirt(2,.48,0xc8c0b2,false,-1)
  bedsheet(3,-.38,.98,1.14,0xd3d1cb,1)
  trousers(3,.68,0x383e45,-1)
  if(len>=5.0)towel(1,.44,0x9b7c7d,0x806465,.47,-1)
 }else if(idx===4){
  bedsheet(0,-.40,1.04,1.22,0xdad5ca,1)
  shirt(0,.72,0x455668,false,-1)
  towel(2,-.68,0xbfa88e,0xa58f76,.46,1)
  bedsheet(2,.36,.94,1.10,0xcfd2d4,-1)
  shirt(3,-.18,0x677987,true,1)
  towel(3,.62,0x9b7c7d,0x826667,.48,-1)
  if(len>=5.0)towel(1,-.25,0xd1c8b8,0xb6aa97,.45,1)
 }else{
  shirt(0,-.58,0xb49d84,true,1)
  trousers(0,.14,0x4e6073,-1)
  towel(1,.64,0x839684,0x6a7e6c,.46,1)
  bedsheet(2,-.32,.98,1.15,0xd7d1c6,-1)
  towel(3,-.74,0x7b95a4,0x627b8a,.48,1)
  shirt(3,.38,0x8d9296,false,-1)
  if(len>=5.0)towel(1,-.52,0xbfa88e,0xa58f76,.45,-1)
 }
}

// 男生大院巷底的阳台楼。照片中无楼号，朝向与红檐位置在图册中标为参照复原。
function westArcadeHome(w,d,f){
 const v=3.292,base=.357,h=f*v+base,front=d*.5,face=front-1.553,back=-front
 const chalk=0xf0eadc,frame=0xe8e3d6,metal=0xbab8ac,cap=0x995344
 const step=(w-.543)/7
 cover(0,0,w,d)
 B(0,0,0,w+.068,d+.072,base,0x989387,stone)
 B(0,-.78,base,w,d-1.56,h-base,chalk)
 for(let s of duo){
  let x=s*(w/2-.134)
  B(x,face+.754,base,.264,1.571,h-base,frame)
  B(x+s*.136,.612,.277,.134,.126,h-.214,metal)
  for(let j=0;j<f;j++){
   const y=j*v+base
   B(x+s*.14,-2.96,y+1.054,.129,.85,1.39,0x43525a,55,.21)
   B(x+s*.163,-2.96,y+.981,.257,1.04,.089,0x8c8781,6)
   B(x+s*.165,.611,y+.716,.172,.219,.091,0x928f88)
  }
 }
 for(let j=0;j<f;j++){
  const y=j*v+base
  if(j){
   B(0,front-.799,y-.228,w+.058,1.67,.246,frame)
   B(0,front-.102,y+.008,w-.365,.183,.88,0xe7e3d6,stone)
   B(0,front-.102,y+.88,w-.342,.246,.077,0xc4bcad,6)
  }
  B(0,back-.024,y-.149,w+.03,.197,.193,0xc6c1b7)
  for(let k=0;k<7;k++){
   const x=(k-3)*step,r=(k*17+j*7)%13,l=.12+r*.057
   if(k<6){
    let side=x+step*.5
    B(side,front-.147,y,.249,.258,v-.061,frame)
    if(j)B(side,front-.8,y,.146,1.35,1.32,frame)
    if(k===0||k===4)B(side,front+.031,y,.087,.115,v,0xb7b4a8)
   }
   if(!j&&k===1){
    B(x,face+.087,y,2.42,.232,2.68,0x5a5652)
    B(x,face+.218,y+.05,2.244,.133,2.524,0x36484f,curtain,.641)
    B(x,front-.319,2.953,3.831,2.102,.19,0xb5b0a4,6)
    B(x,front+.741,2.61,1.617,.126,.454,0x244844)
    lettering(x,front+.826,2.839,'本12',1.29,.315,ivory)
    for(let n=0;n<2;n++)B(x,front+.559-n*.357,n*.153,3.039,.523,.16,0xb5b0a5,stone)
   }else{
    B(x+.854,face+.064,y+.028,.842,.172,2.526,0x7b8180)
    B(x+.854,face+.164,y+.634,.698,.067,1.81,0x374449,51,l)
    B(x-.607,face+.057,y+.834,1.596,.181,1.675,0x4a5759,51,.99-l)
    B(x-.607,face+.13,y+.749,1.743,.243,.094,0xaaa499,6)
    if(j&&r%4!==0)B(x-1.19,face+.345,y+1.97,.834,.526,.63,0xd4d0c6,condenser)
    if(j&&r%3!==1){
     const z=front-.41
     B(x+.11,z,y+2.563,2.96,.057,.056,0x83847c)
     for(let s of duo)B(x+.11+s*1.315,z,y+2.582,.045,.043,.542,0x868781)
     for(let n=0;n<1+r%3;n++){
      let a=x-.794+.52*n+.117*(r%4),b=y+2.393,c=[0x59626d,0x434b57,0x959484,0xc5b6a6,0xd9d9ce,0x556878][(r+n*5)%6]
      B(a,z,b,.033,.034,.18,0xa1a09a)
      B(a,z,b-.738,.329,.096,.742,c)
      B(a,z,b-.257,.468,.078,.203,c)
     }
    }
   }
   if(k===1){
    B(x,back-.193,y-.062,2.815,.516,v+.024,frame)
    B(x,back-.484,y+.217,1.329,.14,2.407,0x415157,sash,l)
   }else{
    B(x,back-.038,y+1.061,1.667,.134,1.482,0x4c595d,55,l)
    B(x,back-.093,y+.959,1.844,.308,.121,0x87837b,6)
   }
  }
 }
 // The top is only partly visible between the trees. Keep the roof low.
 northFlatTop(w,d,h,0x434344,0xc2bfb5)
 B(0,front+.026,h+.085,w+.13,.226,.422,cap,pantile)
 B(0,front+.072,h+.493,w+.179,.346,.134,0xa65c46,pantile)
 B(0,front+.177,h+.013,w+.217,.129,.117,0xe9e2d3,6)
 for(let s of duo)B(s*(w*.5-.022),front-.732,h+.287,.237,1.611,.292,cap,pantile)
 B(4.693,-1.76,h+.306,6.22,.431,.159,0x888787,6)
}

function westGuardRoom(){
 const wallWhite=0xeee9df,trimWhite=0xf5f1e8,plinth=0x9a978e,capGrey=0xc8c5bc
 const seamGrey=0xb9b6ad,roofDeck=0x5a5d62,winDark=0x343a40,glassDark=0x2d3f48
 const sillGrey=0xadb2b5,gateGrey=0x666c72,steelDark=0x4d535a,handleCol=0xc8cdd0
 const canopyCol=0xc2beb0,canopyRib=0x8d9398,pipeGrey=0xbec3c6

 B(3.555,-1.50,0,3.37,3.04,.28,plinth,stone)
 B(3.545,-1.50,.28,3.35,3.00,2.74,wallWhite,wall)
 B(3.565,-1.50,3.02,3.39,3.06,.10,trimWhite,cornice)
 B(3.545,-1.50,3.12,3.05,2.70,.08,roofDeck,roofFelt)
 for(let z of [-.08,-2.92])B(3.545,z,3.12,3.35,.16,.20,capGrey,roof)
 for(let x of [1.95,5.14])B(x,-1.50,3.12,.16,2.68,.20,capGrey,roof)
 B(3.545,-1.50,2.66,3.38,3.03,.04,seamGrey,cornice)
 B(3.545,-1.49,1.06,3.38,3.01,.032,seamGrey,cornice)

 B(1.862,-1.90,1.23,.016,1.06,.94,glassDark,sash,.48)
 for(let y of [1.18,2.17])B(1.845,-1.90,y,.05,1.18,.05,winDark,cornice)
 for(let z of [-1.34,-2.46])B(1.845,z,1.23,.05,.06,.94,winDark,cornice)
 B(1.848,-1.90,1.23,.044,.04,.94,winDark,cornice)
 B(1.825,-1.90,1.12,.09,1.24,.06,sillGrey,cornice)
 B(1.858,-2.74,1.54,.024,.34,.32,0xf2efe6,cornice)
 B(1.842,-2.74,1.80,.008,.34,.06,0x8f3438,cornice)

 B(3.74,.008,1.21,1.66,.016,.96,glassDark,sash,.52)
 for(let y of [1.16,2.17])B(3.74,.025,y,1.78,.05,.05,winDark,cornice)
 for(let x of [2.88,4.60])B(x,.025,1.21,.06,.05,.96,winDark,cornice)
 B(3.74,.022,1.21,.045,.044,.96,winDark,cornice)
 B(3.74,.045,1.10,1.86,.09,.06,sillGrey,cornice)
 B(2.58,.03,2.34,.10,.06,.22,steelDark,cornice)
 B(2.58,.11,2.34,.14,.10,.18,0xfff0c8,bulb,.78)
 B(2.58,.10,2.52,.19,.16,.04,steelDark,roof)
 B(5.28,-.18,.14,.072,.072,2.88,pipeGrey,cornice)
 B(5.31,-.18,3.02,.10,.13,.14,pipeGrey,cornice)
 B(5.255,-.18,1.62,.07,.095,.045,steelDark,cornice)
 B(5.31,-.18,.04,.13,.072,.10,pipeGrey,cornice)
 B(2.96,-3.025,.04,.90,.05,2.04,0x5d646b,cornice)
 B(2.96,-3.058,1.38,.54,.016,.52,glassDark,sash,.36)
 B(3.30,-3.07,.96,.035,.04,.18,handleCol,cornice)

 B(-2.12,.02,0,.50,.48,.28,plinth,stone)
 B(-2.11,.02,.28,.48,.44,3.06,wallWhite,wall)
 B(-2.115,.02,2.24,.49,.46,.036,seamGrey,cornice)
 B(-2.13,.02,3.34,.52,.50,.12,capGrey,cornice)
 B(2.12,.15,0,.50,.26,.28,plinth,stone)
 B(2.11,.12,.28,.48,.24,3.06,wallWhite,wall)
 B(2.115,.125,2.24,.49,.25,.036,seamGrey,cornice)
 B(2.13,.14,3.34,.52,.28,.12,capGrey,cornice)

 at(0,0,0,()=>{
 B(0,.06,2.77,3.74,.07,.05,gateGrey,cornice)
 B(0,.06,2.97,3.74,.07,.05,gateGrey,cornice)
 for(let x of [-1.12,-.37,.37,1.12])B(x,.06,2.82,.04,.05,.15,gateGrey,cornice)
 B(-2.08,-2.92,-.44,.22,.22,.06,steelDark,cornice)
 B(-2.08,-2.92,-.38,.131,.131,3.40,steelDark,cornice)
 B(-2.08,-1.36,3.02,.10,3.24,.08,steelDark,cornice)
 B(1.93,-2.92,2.58,.14,.14,.473,steelDark)
 B(1.83,-1.36,3.02,.08,3.24,.08,steelDark,cornice)
 for(let z of [.16,-1.38,-2.92])B(-.12,z,3.03,3.82,.065,.07,steelDark,cornice)
 B(-.20,-1.36,3.10,4.14,3.36,.05,canopyCol,roof)
 for(let x of [-1.45,-.20,1.05])B(x,-1.36,3.15,.06,3.34,.03,canopyRib,roof)
 for(let z of [.34,-3.06])B(-.20,z,3.04,4.16,.04,.13,steelDark,cornice)

 },.44)
 for(let s of duo){
  const gx=s*1.78
  B(gx,-.62,2.24,.055,1.16,.06,gateGrey,cornice)
  B(gx,-.62,.08,.055,1.16,.06,gateGrey,cornice)
  B(gx,-.07,.14,.055,.06,2.10,gateGrey,cornice)
  B(gx,-1.17,.14,.055,.06,2.10,gateGrey,cornice)
  B(gx,-.62,1.06,.064,1.04,.075,gateGrey,cornice)
  for(let z of [-.345,-.62,-.895])B(gx,z,.14,.032,.032,2.10,gateGrey,cornice)
  B(gx,-1.12,.99,.074,.12,.21,steelDark,cornice)
  B(gx-s*.050,-1.11,.96,.026,.03,.27,handleCol,cornice)
 }
}

// West residential court. The whitewashed party wall sits inside the roofs of
// the neighbouring lane. The redrawn passage follows the western gable of B9.
function westResidenceCourt(){
 const old=seed,porcelain=0xd8d3c4,slate=0x555755
 // An uninterrupted exterior wall, low plaster repairs and a darker stone drip.
 function lime(x,z,u,v,h,p=0){
  let l=hypot(u-x,v-z),a=atan2(z-v,u-x)
  at((x+u)*.5,(z+v)*.5,a,()=>{
   cover(0,0,l,.46,0,.53)
   B(0,0,0,l+.092,.403,h,0xe1ddce)
   B(0,0,.012,l+.135,.455,.228,0x918e83,stone)
   B(0,0,h-.011,l+.167,.489,.117,0xb7ae9f,6)
   B(0,0,h+.094,l+.117,.382,.053,0xcfc7b6,6)
   const n=max(1,floor(l/2.73))
   for(let j=0;j<n;j++){
    let t=((j+1)*7+p)%11,q=l*((j+.5)/n-.5)
    B(q,0,.204,1.41+t*.12,.415,.061+t*.043,t<7?0xcdc8b9:0xbdb9ae)
    if(t%4===1){
     B(q-.423,0,h-.415,.24,.418,.42,0xd2cebf)
     B(q-.323,0,h-.212,.52,.413,.21,0xd6d2c2)
    }
    if(t===0||t===8)B(q,0,h*.649,.231,.427,.235,0x554e46)
   }
  })
 }
 function returnRoof(z,w,eave,rise,paint){
  // A short section of the adjacent lane's roof, flush with the party wall.
  at(-371.266,z,H,()=>{
   B(0,0,.15,w,3.696,eave-.15,paint)
   B(0,1.857,eave-.08,w+.193,.217,.153,0x8c8678)
   for(let i=0;i<6;i++){
    let span=w*(1-(i+.1)/6)
    B(0,0,eave+i*rise/6,span,3.652,rise/6+.01,paint)
    for(let s of duo){
     const xx=s*w*(.5-(i+.4)/12)
     B(xx,-.127,eave+(i+.2)*rise/6,w/12+.109,4.043,.217,slate,pantile)
     B(xx,1.92,eave+(i+.1)*rise/6,w/12+.131,.107,.173,0x494b48)
    }
   }
   B(0,-.112,eave+rise,.318,4.073,.187,0x565752,pantile)
  })
 }
 function oldSash(x,z,w){
  at(x,z,0,()=>{
   B(0,0,0,w,1.368,4.733,0x9c988c,33)
   B(0,0,4.716,w+.21,1.526,.172,0x565453,pantile)
   for(let i of [-1,1]){
    let x=i*w*.239
    B(x,-.693,3.049,1.12,.059,1.107,0x3d423e)
    for(let s of duo){
     B(x+s*.592,-.729,2.988,.098,.13,1.228,porcelain)
     B(x,-.727,3.571+s*.567,1.244,.119,.102,porcelain)
     for(let t of duo){
      let m=x+s*.269,n=3.573+t*.264
      for(let j=0;j<6;j++){
       let f=j*PI/3
       overheadBar(m+.203*cos(f),-.748,n+.205*sin(f),m+.202*cos(f+PI/3),-.748,n+.205*sin(f+PI/3),.086,porcelain)
      }
      B(m+s*.21,-.756,n+t*.124,.126,.087,.099,porcelain)
     }
    }
   }
  })
 }
 function archLamp(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,0,.299,.299,.327,0x9a9889,stone)
   B(0,0,.317,.14,.14,3.374,0x464845)
   overheadBar(0,0,3.633,0,.127,3.906,.106,0x444846)
   overheadBar(0,.125,3.891,0,.381,4.029,.106,0x444846)
   B(0,.617,3.988,.108,.533,.11,0x444846)
   overheadBar(0,.851,4.034,0,1.07,3.901,.107,0x444846)
   B(0,1.058,3.837,.427,.378,.114,0x454842,6)
   B(0,1.058,3.703,.317,.298,.144,0xffedce,bulb,.75)
   B(0,1.059,3.669,.21,.188,.08,0xfff1d8,bulb,.68)
   lamps.push([X+1.06*sin(A),3.73,Z+1.06*cos(A)])
  })
 }
 function rack(x,z,w,a,roof,n){
  at(x,z,a,()=>{cover(0,0,w,roof?2.417:1.396,0,roof?.88:.22);westDryingRack(w,roof,n)})
  rect(x,z,w+.778,roof?2.86:1.91,'#b6afa0',a,.169)
 }
 // Concrete forecourt and the gap between the laundry and the main block.
 reserve(-339.543,-331.37,63,57)
 rect(-340.526,-331.351,58.954,54.934,'#baafa0',0,.268)
 rect(-341.685,-319.511,54.758,16.881,'#d3cabb',.061,.22)
 rect(-340.131,-330.61,56.944,6.613,'#cbc3b3',.027,.372)
 rect(-364.448,-332.391,9.641,45.518,'#cbc6bb',.009,.682)
 rect(-334.976,-307.807,53.49,6.38,'#cbc4b5',0,.58)
 rect(-339.273,-343.949,46.84,22.339,'#c8c0b1',.147,.756)
 track([[-368.256,-305.719],[-368.14,-331.11],[-368.14,-348.094]],.153,'#746f6a')
 track([[-362.295,-328.303],[-314.6,-331.197]],.18,'#827e72')
 for(let i=0;i<6;i++)rect(-366.292,-310.67-3.153*i,5.39,.128,'#abaaa2',.013)
 lime(-369.31,-304.019,-369.31,-358.61,2.748)
 lime(-369.31,-304.019,-311.28,-304.019,2.454,4)
 lime(-369.31,-358.61,-331.719,-361.723,2.811,1)
 lime(-331.719,-361.723,-302.846,-363.758,2.677,3)
 lime(-302.846,-363.758,-249.581,-369.794,2.421,6)
 for(let [z,w,h,g,c] of [[-307.413,6.32,3.53,1.16,0xbdaf99],[-314.373,7.36,3.238,1.176,0xc3bba6],[-320.931,5.462,3.29,1.263,0xbeb7a6],[-328.097,8.513,3.429,1.414,0xaba697],[-336.03,6.859,3.104,1.198,0x969084]])returnRoof(z,w,h,g,c)
 westNeighbouringRoofs()
 oldSash(-351.917,-303.154,10.317)
 oldSash(-341.68,-303.15,9.9)
 // Two setbacks in the masonry and a narrow return towards the school.
 lime(-319.755,-304.044,-316.931,-275.51,2.136,8)
 gardenRail(-316.931,-275.51,-315.021,-250.678,2.092,'dorm')
 // The property photographs show the leaf design. The lodge faces the
 // approach path here so the adjoining court and the north path remain open.
 at(-309,-304.019,0,()=>{
  cover(1.432,-1.437,7.559,3.093,0,.73)
  westGuardRoom()
  B(0,.298,.012,3.641,.388,.074,0x9d9c91,stone)
  B(0,.614,.016,3.574,.166,.046,0x73736c)
  B(2.144,.293,1.372,.342,.069,.498,0x5d6969,6)
  B(2.144,.333,1.639,.228,.038,.094,0xbdc5bd,6)
  B(2.144,.34,1.473,.195,.044,.071,0x273f44)
 })
 gardenRail(-303.744,-304.039,-302.24,-304.039,1.959,'dorm')
 gardenRail(-302.24,-304.039,-302.24,-313.44,1.959,'dorm')
 // The narrow side beyond the gate is a service alley, not a row of trees.
 rack(-367.184,-333.608,3.612,-.007,true,0)
 rack(-367.224,-336.159,3.624,-.007,true,3)
 rack(-355.12,-305.252,5.624,0,false,1)
 rack(-348.962,-305.252,5.638,0,false,2)
 rack(-342.801,-305.243,5.631,0,false,4)
 rack(-333.813,-305.243,5.775,0,false,0)
 rack(-326.091,-305.273,5.423,0,false,5)
 rack(-312.221,-342.239,4.774,H,false,3)
 for(let [x,z,w] of [[-358.77,-310.141,7.416],[-339.152,-310.94,13.797],[-321.523,-312.076,8.697]]){
  rect(x,z,w,1.144,'#8c995b',.061,.19)
  B(x,z+.592,0,w+.121,.19,.146,0xafa799,stone,0,.061)
  for(let j=0;j<floor(w/.79);j++){
   let d=j*.79-w/2+.498
   B(x+d,z-d*.06,.024,.656,.571,.328+(j%3)*.069,0x577040,leaf,j%2?.23:.51)
  }
 }
 for(let [x,z,h,c]of [[-362.15,-309.886,6.81,.693],[-322.821,-311.891,7.046,.841],[-361.19,-348.439,9.12,.428],[-368.337,-345.073,5.576,.456],[-351.966,-353.262,11.14,.417],[-312.36,-314.44,8.654,.174],[-312.41,-326.78,7.94,.441]])tree(x,z,h,c,{crown:.798})
 archLamp(-364.038,-326.382,-H)
 archLamp(-353.482,-309.893,0)
 archLamp(-319.31,-310.21,-.202)
 archLamp(-312.112,-335.056,H)
 parkedCycle(-335.918,-309.299,-.282,0x39444c)
 parkedCycle(-327.589,-310.044,.132,0x63918b)
 parkedCycle(-312.809,-319.704,1.156,0x35444c,true)
 parkedCycle(-312.91,-317.012,H,0x825043)
 seed=old
}

// A small part of the neighbouring roofline is visible above the walls.
// These are surroundings, without their own campus labels or entrances.
function westNeighbouringRoofs(){
 at(-366.095,-365.123,.258,()=>{
  const w=11.31,d=6.832,h=12.751
  cover(0,0,w,d)
  B(0,0,0,w,d,h,0xc6b69f)
  northFlatTop(w,d,h,0x635f5a,0xb5a68f)
  for(let s of duo){
   const x=s*(w*.5-.1)
   B(x,0,0,.415,d+.149,h+.185,0xcabbaa)
   B(s*3.065,d/2+.229,.425,4.798,.661,h-.601,0xa99e8f)
   B(s*2.755,d/2+.611,.684,.123,.167,h-.701,0x848078)
   for(let j=0;j<4;j++){
    const y=.374+j*3.057
    B(s*2.817,d/2+.644,y+.475,3.927,.172,1.717,0x58605c,51,.154)
    B(s*2.834,d/2+.617,y+2.261,4.588,.448,.157,0xd1c4b2,6)
    B(s*2.833,d/2+.603,y+.174,4.483,.306,.293,0xb5ab9c,stone)
    B(s*(w/2+.135),1.481,y+1.131,.094,.665,1.14,0x5c625f,sash,.32)
   }
  }
 })
 at(-352.151,-364.643,.114,()=>{
  B(0,0,0,11.235,4.123,3.33,0xbeb5a3)
  at(0,0,H,()=>gable(4.5,11.537,3.281,1.067,0xc5beaf,0x535553,0x474947,5))
 })
 at(-341.382,-365.25,.11,()=>{
  B(0,0,0,10.628,4.686,3.248,0xb3a993)
  at(0,0,H,()=>gable(5.24,10.936,3.182,1.273,0xbdb6a5,0x5f5953,0x454245,5))
 })
}

// Both half-length courts are kept in their illustrated locations.
// Leave the south, north and side wicket clear at pedestrian height.
function westTwinCourts(){
 const old=seed,x=-286.94,z=-327.693
 const w=33.11,d=17.627
 playArea(x,z,0,w+.941,d+.711,()=>{
  rect(0,0,w+.774,d+.791,'#aa9b85')
  rect(0,0,w,d,'#96a69a')
  for(let s of duo)outdoorCourt(8.124*s,0,14.716,16.941,'westCourt')
  pitchBorder(w,d,3.431,3.031)
  for(let s of duo){
   for(let i of duo){
    B(w*s*.5,d*i*.5,.01,.269,.26,4.934,0x405550)
    B(s*(w/2-.175),d*i*.5,4.837,.619,.144,.145,0x435959)
    B(s*(w/2-.468),d*i*.5,4.653,.793,.267,.416,0x425450)
    B(s*(w/2-.468),(d/2-.142)*i,4.682,.712,.077,.318,0xfff6dd,bulb,.498)
   }
   B(s*.75,0,.016,.182,17.312,.03,0xc3bcab)
  }
  // Simple steel wicket, folded back parallel to the net.
  for(let i of duo)at(-2.968,i*(d/2-.217),0,()=>{
   B(0,0,.147,2.761,.062,1.896,0x43695b,35,.71)
   for(let q of duo)B(q*1.379,0,.118,.091,.124,1.971,0x265342)
   for(let y of [.129,1.113,2.019])B(0,0,y,2.81,.127,.092,0x265342)
   B(-1.209,0,.926,.247,.213,.192,0x46695b)
  })
 })
 for(let s of duo)rect(x,z+s*d*.537,3.064,3.467,'#bfb199',0,.162)
 rect(-261.219,-327.37,17.837,3.121,'#c4b9a4',-.027,.061)
 rect(-257.943,-337.06,4.027,20.297,'#c4b9a4',0,.327)
 track([[-307,-338.005],[-305.6,-337.893],[-285.832,-338.65],[-257.6,-339.25]],3.141,'#c9bfaa')
 reserve(-285.244,-338.043,52,4.452)
 reserve(-259.064,-330.023,16.562,24.223)
 // Paved vestibule and the bicycle bay visible against the north wall.
 for(let [a,b,h,c] of [[-305.49,-333.52,10.735,.38],[-304.912,-322.64,11.142,.746],[-266.786,-321.604,9.424,.35],[-265.47,-335.153,10.46,.543],[-256.32,-320.91,8.993,.639],[-256.646,-336.72,10.32,.372],[-254.077,-350.544,10.47,.483]]){
  rect(a,b,2.74,2.371,'#b4ab96',0,.326);rect(a,b,2.4,2.011,'#799951',0,.327)
  tree(a,b,h,c,{crown:.714})
 }
 for(let q of [-333.72,-322.28]){
  B(-267.639,q,.692,.943,4.186,.132,0x837966,6)
  for(let s of duo)B(-267.648,q+s*1.47,0,.696,.301,.711,0x6f7369)
  for(let t of [1.087,1.378])B(-267.259,q,t,.147,4.239,.204,0x846b53)
  for(let s of duo)B(-267.272,q+s*1.534,.563,.108,.14,.978,0x505e56)
 }
 for(let i=0;i<5;i++)parkedCycle(-260.938,-331.396-i*1.142,.278+.16*(i%2),[0x316557,0x51433c,0x63818d,0x383f47,0xc07a2b][i],i===1||i===2)
 // Concrete aprons at the access doors of the two long buildings.
 for(let [cx,cz,w,a] of [[-277,-290.304,41.13,.079],[-273.03,-259.461,46.02,.089],[-272.53,-274.59,44.88,.089]]){
  rect(cx,cz,w,4.24,'#d1c9b8',a,.453)
  reserve(cx,cz,w,4.71,a)
 }
 for(let u of [-299.92,-249.18]){
  let t=u< -290?-1:1
  rect(u,-281.671,3.09,49.363,'#cac0ad',0,.231)
  reserve(u,-281.617,4.614,50.118)
  for(let j=0;j<3;j++){
   tree(u+3.179*t,-303.125+j*18.126,8.726+j*.826,.278+j*.16,{crown:.757})
  }
 }
 seed=old
}

// 西门对面十梓街南侧家属区小入口、灰砌块围墙、墙外栏板、公告栏及墙内低附房
function shiziSouthWall(){
 const blkA=0x8d908d,blkB=0x979a95,blkC=0x838683,mortarCol=0x6b6d6a
 const brickOld=0x7d5144,brickDeep=0x6b463c,plasterCol=0xd4d1c8,plinthCol=0x98958d
 const drainCol=0xb7b3a9,curbCol=0xcbc7be,pierCol=0x8e8d87,pierDark=0x7a7974,pierCap=0xa4a29a
 const ironCol=0x33383d,ironBar=0x3c4147,boardFrame=0x7d8283,boardBg=0xcfd2cc,boardWhite=0xe3e5e0
 const pipeGrey=0x989ea0,poleCol=0x8e8d87,boxDark=0x353b40
 const tileDark=0x494945,tileMid=0x575651,tileLite=0x64635e,tileRidge=0x6c6d69
 const shedA=0x5c6058,shedB=0x67695f,shedDark=0x4c4f49
 const woodTrim=0xc4b08e,woodDark=0xb09a78,glassCol=0x36484e
 const annexWall=0xdad5c8,eaveCol=0xc9c5bb,noticeDark=0x3d4245
 const posterCream=0xd8cfc4,posterRed=0x8d3832,posterMint=0xd6dcd4,posterOlive=0x4a594d

 // 地面树障覆盖：保留中间宽3.35净门与门后3.5米通道不遮挡
 cover(-7.90,-2.02,12.30,4.68)
 cover(7.90,-1.96,12.30,4.82)
 cover(5.197,-3.81,4.70,0.84)

 for(let s of duo){
  B(s*8.105,.23,0,11.79,.10,.052,drainCol,stone)
  B(s*8.105,.31,0,11.79,.06,.07,curbCol,stone)
 }

 B(-12.65,0,0,2.68,.33,2.32,mortarCol,stone)
 for(let i=0;i<5;i++){
  B(-12.65,0,.07+i*.45,2.70,.365,.41,[blkA,blkB,blkC,blkA,blkB][i],stone)
 }

 B(-11.07,.01,.07,.48,.42,.37,brickDeep,fired)
 B(-11.07,.01,.44,.46,.40,1.82,brickOld,fired)
 B(-11.07,.01,2.26,.50,.44,.04,pierCap,cornice)

 B(-8.27,0,0,5.12,.33,2.32,mortarCol,stone)
 for(let i=0;i<6;i++){
  let y=.07+i*.38
  if(i===1||i===4){
   let sp=i===1?-8.55:-7.85
   B((-10.84+sp-.015)*.5,0,y,sp-(-10.84)-.015,.365,.345,i===1?blkB:blkA,stone)
   B((sp+.015-5.70)*.5,0,y,-5.70-sp-.015,.365,.345,i===1?blkC:blkB,stone)
  }else{
   B(-8.27,0,y,5.14,.365,.345,[blkA,blkB,blkC,blkB,blkA,blkC][i],stone)
  }
 }
 // 分段过渡竖缝柱 x=-5.70
 B(-5.70,.01,.07,.16,.39,2.25,pierDark,stone)

 B(-3.955,0,0,3.47,.33,1.80,mortarCol,stone)
 for(let i=0;i<5;i++){
  B(-3.955,0,.07+i*.34,3.49,.365,.31,[blkB,blkA,blkC,blkB,blkA][i],stone)
 }
 B(-3.955,0,1.80,3.49,.36,.26,brickOld,fired)
 B(-3.955,0,2.06,3.49,.37,.26,brickDeep,fired)

 B(6.455,0,0,8.47,.33,2.32,mortarCol,stone)
 for(let i=0;i<6;i++){
  let y=.07+i*.38,sp=i%2?7.35:5.65
  let cL=[blkA,blkB,blkC,blkA,blkB,blkC][i],cR=[blkB,blkC,blkA,blkB,blkC,blkA][i]
  B((2.21+sp-.015)*.5,0,y,sp-2.21-.015,.365,.345,cL,stone)
  B((sp+.015+10.70)*.5,0,y,10.70-sp-.015,.365,.345,cR,stone)
 }

 for(let s of duo){
  B(s*1.97,.01,0,.51,.49,.38,pierDark,stone)
  B(s*1.97,.01,.38,.48,.46,2.00,pierCol,stone)
  B(s*1.97,.01,2.38,.52,.50,.06,0x9b9991,cornice)
  B(s*1.97,.01,2.44,.54,.54,.07,pierCap,roof)
 }
 // 右门柱前立面小型无字标牌底板
 B(1.97,.25,1.64,.24,.02,.32,0xd8d7d0)

 // 右门柱内嵌向内打开的细薄铁门（x=+1.70，不侵占[-1.675,+1.675]）
 for(let y of [.16,1.10,2.02])B(1.70,-.73,y,.036,1.18,.04,ironCol)
 for(let z of [-.16,-1.30])B(1.70,z,.14,.04,.04,1.94,ironCol)
 for(let z of [-.39,-.62,-.85,-1.08])B(1.70,z,.20,.022,.022,1.82,ironBar)
 B(1.69,-.36,1.72,.016,.28,.20,0xdcdbd4)

 // 左门柱内侧折开的细薄铁门扇
 for(let y of [.16,2.02])B(-1.70,-.69,y,.036,1.10,.04,ironCol)
 for(let z of [-.16,-1.22])B(-1.70,z,.16,.034,.034,1.90,ironCol)

 for(let lx of [-9.02,-7.68])B(lx,.26,.052,.045,.045,.19,0x585d5f)
 B(-8.35,.26,.24,1.50,.07,1.60,boardFrame)
 B(-8.35,.31,.30,1.38,.03,1.48,boardBg)

 for(let lx of [-7.28,-5.88])B(lx,.26,.052,.045,.045,.23,0x585d5f)
 B(-6.58,.26,.28,1.58,.07,1.74,0x9da19f)
 B(-6.58,.31,.33,1.46,.03,1.64,boardWhite)
 B(-6.58,.28,2.02,1.52,.06,.04,0xc48a86)

 B(-5.05,.23,.052,.05,.05,3.40,pipeGrey)
 B(-4.42,.26,.052,.14,.14,3.60,poleCol,stone)
 B(-4.22,.23,.052,.04,.04,2.90,0x45494c)
 for(let y of [.45,1.55])B(-4.64,.21,y,.94,.04,.05,0x676c6f)
 B(-4.42,.28,1.66,.24,.11,.36,boxDark)
 B(-4.42,.338,1.74,.14,.012,.18,0xcfd3d0)
 // 门右侧墙面横走细线管
 B(3.85,.20,2.18,3.10,.032,.032,0x4a4e51)

 for(let lx of [5.55,8.05]){
  B(lx,.31,.07,.09,.09,1.05,noticeDark)
  B(lx,.225,.92,.08,.08,.08,noticeDark)
 }
 B(6.80,.34,1.12,3.06,.16,1.56,noticeDark)
 B(6.80,.23,2.34,3.02,.06,.10,0x525658)
 B(6.80,.40,2.68,3.18,.28,.07,0x4b5054,cornice)
 B(6.80,.40,2.75,3.12,.24,.04,0x5d6266,roof)
 // 左右双幅无字色块版面与中挺
 B(6.06,.43,1.22,1.38,.02,1.36,posterCream)
 B(6.06,.445,1.22,1.38,.01,.28,posterRed)
 B(6.06,.445,2.40,1.38,.01,.18,0x82342f)
 B(7.54,.43,1.22,1.38,.02,1.36,posterMint)
 B(7.54,.445,1.56,.90,.01,.52,posterOlive)
 B(6.80,.435,1.18,.07,.03,1.44,0x363a3e)

 B(-9.825,-4.10,0,8.35,.30,2.74,annexWall,stone)
 B(-13.85,-2.065,0,.30,3.77,2.56,plasterCol,stone)
 B(-5.80,-2.065,0,.28,3.77,2.62,annexWall,stone)
 B(-9.825,.24,2.30,8.35,.16,.07,0x3b3d3a)
 B(-9.825,-.42,2.37,8.35,1.50,.12,shedA,roof)
 B(-9.825,-1.92,2.50,8.35,1.54,.12,shedB,roof)
 B(-9.825,-3.48,2.64,8.35,1.62,.14,shedDark,roof)
 // 棚顶右半微隆波形脊
 B(-7.65,-.55,2.49,3.50,1.04,.10,shedDark,roof)
 B(-7.65,-.55,2.59,2.20,.84,.08,shedB,roof)

 B(-2.35,-2.065,0,.28,3.77,2.48,annexWall,stone)
 B(-3.93,-4.10,0,3.44,.30,2.86,annexWall,stone)
 // 通道西侧墙面浅色木窗
 B(-2.19,-2.25,1.08,.05,1.12,.92,glassCol,sash,.32)
 B(-2.16,-2.25,1.02,.08,1.22,.06,woodTrim,cornice)
 // 门左不规则旧瓦坡檐与瓦脊
 B(-3.93,.15,2.32,3.56,.32,.11,tileDark,cornice)
 B(-3.93,-.36,2.42,3.56,.78,.18,tileMid,pantile)
 B(-3.93,-1.04,2.62,3.56,.74,.18,tileDark,pantile)
 B(-3.93,-1.68,2.82,3.56,.72,.20,tileMid,pantile)
 B(-3.93,-2.25,3.02,3.56,.58,.20,tileLite,pantile)
 B(-3.93,-3.38,2.78,3.56,1.76,.22,tileDark,pantile)
 B(-3.93,-2.25,3.22,3.60,.30,.15,tileRidge,roof)

 B(3.84,.02,2.32,3.26,.44,.07,pierCap,cornice)
 B(3.25,.03,2.39,2.08,.48,.09,tileDark,pantile)
 B(4.86,.02,2.39,1.14,.44,.07,tileMid,roof)
 B(6.90,-.01,2.32,2.90,.42,.08,0x7d7b74,cornice)

 // 低附房移到门洞一侧，门前可见对面楼的底层。
 at(5.197,.179,0,()=>{
  B(0,-4.15,.36,4.24,.30,1.90,annexWall,stone)
  B(0,-4.15,0,4.24,.32,.36,plinthCol,stone)
  B(-.92,-3.96,1.12,1.16,.07,.70,0x45423d)
  B(-.92,-3.92,1.18,1.04,.02,.58,0xe4dfd3)
  B(-1.14,-3.905,1.26,.42,.01,.42,0xc5b8a4)
  B(.72,-3.99,1.10,1.38,.05,.96,glassCol,sash,.42)
  B(.72,-3.94,1.04,1.52,.14,.06,woodTrim,cornice)
  B(.72,-3.95,2.06,1.50,.10,.06,woodTrim,cornice)
  for(let sx of [.00,1.44])B(sx,-3.96,1.10,.06,.08,.96,woodDark)
  for(let mx of [.48,.96])B(mx,-3.955,1.10,.04,.04,.96,woodTrim)
  B(.72,-3.955,1.62,1.38,.04,.04,woodTrim)
  B(0,-3.96,2.26,4.26,.80,.19,eaveCol,cornice)
  B(0,-3.76,2.20,4.16,.40,.06,0x5c5b57)
  B(0,-3.76,2.45,4.28,.36,.18,tileMid,pantile)
  B(0,-4.00,2.63,4.28,.36,.20,tileDark,pantile)
  B(0,-4.22,2.83,4.28,.32,.20,tileMid,pantile)
  B(0,-4.30,3.03,4.30,.20,.15,tileRidge,roof)
 })

 B(9.475,-2.22,0,2.45,4.04,2.32,0xcbc7bd,stone)

 B(12.33,-2.035,0,3.26,4.43,.44,plinthCol,stone)
 B(12.33,-2.035,.44,3.26,4.43,2.14,plasterCol,stone)
 B(12.33,-2.035,2.58,2.82,4.34,.26,plasterCol,stone)
 B(12.33,-2.035,2.84,2.02,4.34,.26,plasterCol,stone)
 B(12.33,-2.035,3.10,1.16,4.34,.24,plasterCol,stone)

 B(13.15,.18,1.14,1.00,.06,.86,glassCol,sash,.30)
 B(13.15,.23,1.08,1.14,.12,.06,woodTrim,cornice)
 B(13.15,.22,2.00,1.12,.10,.06,woodDark,cornice)
 for(let sx of [12.62,13.68])B(sx,.20,1.14,.06,.07,.86,woodDark)
 B(13.15,.215,1.14,.04,.04,.86,woodTrim)

 B(13.97,-1.65,1.14,.04,1.08,.84,glassCol,sash,.28)
 B(13.975,-1.65,1.08,.05,1.18,.06,woodTrim,cornice)
 B(13.975,-1.65,1.98,.05,1.16,.06,woodDark,cornice)

 B(8.75,-1.96,2.34,1.08,4.58,.18,tileDark,pantile)
 B(9.64,-1.96,2.52,1.12,4.58,.20,tileMid,pantile)
 B(10.54,-1.96,2.72,1.14,4.58,.22,tileDark,pantile)
 B(11.44,-1.96,2.94,1.14,4.58,.22,tileMid,pantile)
 B(12.26,-1.96,3.16,1.22,4.58,.24,tileLite,pantile)
 B(13.16,-1.96,2.94,.96,4.58,.22,tileDark,pantile)
 B(13.56,-1.96,2.72,.88,4.58,.22,tileMid,pantile)
 B(12.35,.26,2.52,3.30,.16,.08,tileDark,cornice)
 B(12.35,-1.96,3.40,.34,4.58,.15,tileRidge,roof)
}

// 苏州大学本部西门十梓街北侧公交站棚（面对马路方向为 +z，宽10.1、深2.25、檐高3.21、牌底3.31）
function shiziBusShelter(){
 const zCol=-.80,eaveH=3.21,signY0=3.31
 const colSilver=0xa4aab0,frameBody=0x8a9198,frameEdge=0xb2b8be,backPlate=0x5c636b
 const steelDark=0x5d646c,steelMid=0x7a8189,eaveDark=0x3d434a,fasciaMid=0x4e545c,soffitCol=0xc7ccd0
 const plaqueBlue=0x224894,plaqueRim=0x9ba2aa

 // 覆盖棚顶投影区域以排除树木并投下浅影，+z 侧人行通行空间完全留空
 cover(0,0,10.10,2.25,0,.42)

 const cols=[-4.10,-2.20,-.20,3.75]
 for(const cx of cols){
  B(cx,zCol,0,.28,.32,.12,steelDark,stone)
  B(cx,zCol,.12,.18,.22,2.78,colSilver,cornice)
  B(cx,-.42,2.78,.12,.54,.12,steelMid,cornice)
  B(cx,.11,2.90,.12,1.66,.10,steelDark,cornice)
 }
 B(-.175,zCol,2.90,8.37,.16,.10,steelMid,cornice)

 B(0,0,3.00,9.74,1.96,.04,soffitCol,cornice)
 for(const s of duo){
  B(0,s*1.005,3.01,9.84,.05,.03,0x9fa6ad,cornice)
  B(s*4.895,0,3.01,.05,1.96,.03,0x9fa6ad,cornice)
 }
 B(0,0,3.04,9.94,2.12,.08,fasciaMid,cornice)
 B(0,0,3.12,10.10,2.25,.09,eaveDark,roof)
 B(0,0,eaveH,9.74,1.92,.03,0x585f67,roof)
 B(-1.20,.26,2.975,1.32,.14,.025,0xf6f3e4,bulb,.52)
 B(1.78,.26,2.975,2.10,.14,.025,0xf6f3e4,bulb,.52)

 const signCx=.15,signStep=.78,signZ=1.00
 for(let i=0;i<4;i++){
  const sx=signCx+(i-1.5)*signStep
  B(sx,signZ+.01,eaveH,.06,.06,signY0-eaveH,0x454c54,cornice)
  B(sx,signZ,signY0,.50,.04,.50,plaqueRim,cornice)
  B(sx,signZ+.038,signY0+.015,.47,.036,.47,plaqueBlue,cornice)
 }
 lettering(signCx,signZ+.076,signY0+.25,'苏州大学',signStep*4,.35,milk,false,true)

 const lx=-3.15
 for(const bx of [-3.975,-2.325]){
  for(const by of [.56,2.12])B(bx,zCol,by,.07,.08,.08,steelMid,cornice)
 }
 B(lx,-.815,.38,1.58,.15,1.98,frameBody,cornice)
 B(lx,-.715,2.28,1.58,.05,.08,frameEdge,cornice)
 B(lx,-.715,.38,1.58,.05,.08,frameEdge,cornice)
 for(const s of duo)B(lx+s*.75,-.715,.46,.08,.05,1.82,frameEdge,cornice)
 B(lx,-.731,.46,1.42,.018,1.82,0x326598,pane,.22)
 B(lx,-.712,1.62,1.26,.016,.54,0x4d82b4)
 B(lx,-.698,1.86,.86,.010,.08,0xcce2f4)
 B(lx,-.712,.48,1.36,.016,.30,0x214a78)
 B(lx,-.712,.80,.64,.016,.26,0x72a7d4)
 B(lx,-.712,1.06,.42,.016,.16,0x9bc7ea)
 B(lx,-.898,.47,1.42,.016,1.80,backPlate)

 const mx=-1.20
 for(const s of duo)B(mx+s*.58,-.76,0,.07,.28,.43,steelMid,cornice)
 B(mx,-.76,.35,1.09,.06,.06,steelDark)
 for(const sz of [-.835,-.685])B(mx,sz,.43,1.50,.13,.045,0xaeb4ba,cornice)

 const rx=1.775
 for(const bx of [-.07,3.62]){
  for(const by of [.56,2.08])B(bx,zCol,by,.08,.08,.08,steelMid,cornice)
 }
 B(rx,-.815,.38,3.61,.15,1.90,frameBody,cornice)
 B(rx,-.715,2.20,3.61,.05,.08,frameEdge,cornice)
 B(rx,-.715,.38,3.61,.05,.08,frameEdge,cornice)
 for(const s of duo)B(rx+s*1.765,-.715,.46,.08,.05,1.74,frameEdge,cornice)
 B(rx,-.731,.46,3.45,.018,1.74,0x273459,pane,.26)
 B(.42,-.712,.54,.58,.016,.84,0xc85449)
 B(1.00,-.712,.54,.54,.016,.50,0x43a4b3)
 B(2.08,-.712,.54,1.56,.016,.24,0xd88844)
 B(2.06,-.712,.80,1.22,.016,.26,0x4c8ab8)
 B(3.16,-.712,.54,.52,.016,.92,0xd99c52)
 B(.88,-.712,1.56,1.18,.016,.48,0x55689c)
 B(2.48,-.712,1.56,1.62,.016,.46,0x3b4f82)
 B(rx,-.898,.47,3.44,.016,1.72,backPlate)
}

// 本部西侧，清荫路、球场和十梓街。校外沿街建筑只作街景，不占手绘地图的地标。
function westStreetPlan(){
 // 把西门口与校内纵路隔开。西侧的巷子贴着本17背面走到博教楼。
 road([[-240,-211.33],[-240,-189.33],[-238,-177.33],[-235,-167.33]],5.38,1)
 road([[-235,-167.33],[-235,-147.33],[-232.5,-143.8],[-201,-143.8]],3.27)
// 十梓街正对东吴路，校外的南侧小门在行道树后面。
 hor(-110,-261.382,-128,8.5,1)
 rect(-193.45,-110,138.199,17.088,'#bbb5aa',0,2.2)
 rect(-126.2,-110.426,27.27,20.413,'#bfb9ae',0,1.61)
 rect(-188.096,-116.384,112.347,3.693,'#c5bdae',0,.32)
 rect(-185.667,-103.95,122.872,3.531,'#bdb8ac',0,.22)
 rect(-134.52,-142.77,6.352,46.947,'#c5c1b2',0,.433)
 rect(-235.66,-184.66,13.964,37.33,'#c0b5a5',0,1.55)
 reserve(-200.44,-110.333,140.39,64.806)
 reserve(-125.634,-111.336,26.821,28.693)
 // 网球场外是暗红色的环形铺地，宽角在本17与本16之间。让通行采样和材质独立。
 const red='#ad5c55'
 reserve(-177.49,-206.12,93.313,40.749)
 rect(-176.93,-205.267,90.482,37.776,'#c4b5a8',0,1.934)
 rect(-177.85,-205.886,89.221,36.538,red,0,1.543)
 rect(-206.54,-217.852,33.993,13.795,red,0,3.91)
 rect(-173.27,-188.73,80.5,3.133,'#c2b8ac',0,.69)
 rect(-220.34,-211.945,8.987,7.69,'#c4b6a3',0,1.13)
 for(let [x,z,w] of [[-196,-228.22,3.483],[-183.168,-235.4,3.458]]){
  let d=-222.33-z
  rect(x,z+d/2,w+.462,d,'#968e84',0,.21)
  rect(x,z+d/2,w,d,'#d3c8ae',0,.12)
  reserve(x,z+d/2,w+1.149,d+.43)
 }
 rect(-183.53,-248.418,32.147,2.641,'#c1b6a6',.037,.3)
 reserve(-184.06,-249.71,32.58,4.63)
 rect(-167.74,-241.25,4.645,16.01,'#c1b9a9',0,.8)
 reserve(-167.74,-242.05,5.24,18.743)
 rect(-184.815,-169.91,71.86,8.98,'#c0bcad',0,1.52)
 rect(-151.03,-161.54,41.19,5.389,'#c2baa7',0,.4)
 reserve(-187.423,-168.81,90.529,9.087)
 rect(-192.74,-145.785,5.771,37.515,'#baad9d',0,.31)
 rect(-214.548,-143.91,43.06,5.576,'#b7ada1',0,.532)
 rect(-135.037,-148.43,5.86,36.2,'#c9bba4',0,.464)
 // 博习楼南院与十梓街之间的通道。东侧拐角为临街砖房。
 road([[-164.752,-138.72],[-164.752,-129.17],[-164.752,-110]],3.983,-1)
 rect(-164.72,-129.68,54.85,5.159,'#bfb4a4',0,.76)
 rect(-164.79,-130.86,32.7,8.85,'#c6bcae',0,.38)
 rect(-192.7,-148.61,5.26,26.05,'#c7bfaa',0,.44)
}

function shiziPlane(x,z,h,p,ang=0){
 // 十梓街的悬铃木。树干下半截涂白，枝杈从车道上空伸出去。
 const growth=crownRoot(x,z,h*.349,p)
 at(x,z,ang,()=>{
  const g=h*.084,a=0x827363
  cover(0,0,1.52,1.46,0,.487)
  B(0,0,.003,1.539,1.527,.09,0x6e685a)
  for(let dir of duo){
   B(0,dir*.8,.012,1.848,.157,.166,0x9c9a8d,stone)
   B(dir*.833,0,.007,.182,1.448,.171,0xb3ae9e,stone)
  }
  B(0,0,.036,g*1.092,g*1.072,1.356,0xe3dfd2)
  B(0,0,1.391,g,g,h*.246,a)
  for(let t of duo){
   B(t*.107,t*g*.484,1.36,.328,.11,.43,0xc4bdaa)
   B(t*g*.46,-t*.15,2.06,.102,.271,.43,0x9e8b75)
   let d=.37+.027*t
   const twigs=boxes.length
   const end=[t*h*.24,t*h*d*.24,h*.639]
   twigFork(...end,t===1?.516:3.462,h*.151,.113,true)
   overheadBar(t*h*.164,t*h*.083,h*.433,t*h*.184,-t*h*.149,h*.603,g*.276,0x7b6048)
   twigFork(t*h*.184,-t*h*.149,h*.603,-t*H,h*.157,.131,true)
   overheadBar(0,0,h*.245,t*h*.164,t*h*.083,h*.433,g*.576,0x796b5c)
   overheadBar(t*h*.164,t*h*.083,h*.433,t*h*.24,t*h*d*.24,h*.639,g*.411,0x887563)
   B(t*h*.204,t*h*.065,h*d,h*.343,h*.383,h*.312,t===1?0xf4f4dd:0xd9dbc9,leaf,p)
   B(t*h*.176,t*h*.061,h*(d+.118),h*.427,h*.434,h*.156,0xf4f5e8,leaf,p)
   B(t*h*.158,-t*h*.111,h*(d+.149),h*.292,h*.326,h*.27,0xf6f7e4,leaf,p)
   crownTips(growth,twigs,[t*h*.204,t*h*.065,h*.54])
  }
  overheadBar(0,0,h*.276,.235,-.077,h*.687,g*.476,0x816556)
  twigFork(.235,-.077,h*.687,.295*h,h*.197,.185,true)
  const tip=boxes.length
  B(0,0,h*.496,h*.509,h*.636,h*.247,0xe9ebda,leaf,p)
  B(0,-.249,h*.678,h*.617,h*.541,h*.167,0xfffbec,leaf,p)
  B(0,.178,h*.818,h*.417,h*.374,h*.098,0xfffff0,leaf,p)
  B(-.631,.275,h*.889,h*.237,h*.254,h*.073,0xfffceb,leaf,p)
  crownTips(growth,tip,[0,0,h*.701])
 })
}

// 校外地标，用于辨认十梓街、博教楼与校界。照片朝北，西南角钟塔在左端。
function shiziChapel(){
 const flint=0x978c82,ash=0xa69c91,goldStone=0xd7c9af,sill=0xcfc4b4,frame=0x473330,glass=0x38404c,redTile=0xc0402b
 const wallH=12.84
 cover(0,0,34.88,16.884,0,1.12)
 B(0,0,0,34.11,14.837,.591,0x766f69,stone)
 B(0,0,.584,33.93,14.53,wallH-.587,ash,fired)
 B(.226,0,wallH-.246,33.73,14.951,.28,sill,cornice)
 // 明红瓦长屋脊和伸出侧檐的横向山墙，脊端用灰砖封檐。
 at(.036,0,H,()=>gable(14.474,32.514,wallH,3.726,flint,redTile,0x9e3328,11))
 at(.628,0,0,()=>gable(8.92,15.457,wallH+.029,3.76,ash,0xb53526,0xab3928,8))
 function windowPane(x,y,w,h,lit,arched=false){
  B(x,.079,y,w,.195,h,frame)
  B(x,.174,y+.093,w-.157,.075,h-.177,glass,27,lit)
  B(x,.133,y-.122,w+.228,.352,.142,sill,6)
  if(arched){
   for(let i=0;i<4;i++){
    const r=w*.5,a=w*sqrt(1-((i+.425)/4)**2)
    B(x,.103,y+h+i*r*.25,a,.149,r*.25+.006,frame)
    B(x,.185,y+h+i*r*.25,max(.169,a-.172),.049,r*.25+.009,glass,pane,lit)
   }
  }else B(x,.116,y+h-.017,w+.118,.254,.15,goldStone,6)
 }
 function tallArch(x,y,w,h,high=false){
  for(let s of duo){
   B(x+s*w*.5,.142,y,.212,.331,h+.055,flint,fired)
   B(x+s*w*.5,.206,y+h-.203,.326,.453,.168,goldStone,stone)
  }
  for(let s of duo)for(let i=0;i<5;i++){
   let u=(i+.5)/5,rise=w*(high?.72:.467)
   B(x+s*w*.5*(high?1-u*u:sqrt(1-u*u)),.141,y+h+i*rise*.2,.249+w*.029*i,.296,rise*.2+.031,flint,fired)
  }
 }
 function fronton(w,y,h){
  for(let j=0;j<8;j++){
   let a=w*(1-(j+.36)/8)
   B(0,-.088,y+j*h/8,a,.416,h/8+.012,ash,fired)
   for(let s of duo)B(s*a*.5,-.052,y+(j+.27)*h/8,w/16+.182,.534,h/8+.063,sill,6)
  }
 }
 // 主立面的四联圆拱与小三角门楣。照片正中央的题额自右往左读。
 at(-16.955,0,-H,()=>{
  fronton(10.112,12.29,4.644)
  for(let k of duo){
   for(let j=0;j<3;j++)windowPane(k*3.556,1.173+j*3.842,1.19,2.414,.11+.124*j)
   B(k*3.023,.121,.098,.255,.31,12.137,flint,fired)
   B(k*2.896,.17,8.396,.42,.471,.188,goldStone,6)
   B(k*2.205,.492,.03,.691,1.051,4.526,0xb3a594,fired)
   B(k*2.205,.731,4.405,.944,.914,.236,sill,6)
   overheadBar(0,.936,5.812,k*2.833,.936,4.581,.223,sill)
  }
  tallArch(0,8.39,5.373,2.747)
  for(let j=0;j<2;j++)for(let i=0;i<4;i++)windowPane((i-1.5)*1.243,4.978+j*3.684,1.015,2.183,.165+.202*j,true)
  for(let y of [4.778,8.439])B(0,.148,y,5.36,.402,.182,sill,6)
  B(0,.079,.22,3.608,.417,3.648,0x403333)
  B(0,.323,.389,2.719,.11,2.874,0x28252a)
  B(0,.428,1.105,1.54,.14,1.595,0x6c624e,27,.86)
  B(0,.716,3.237,3.847,.522,.214,sill,6)
  B(0,.761,3.449,3.921,.411,.942,0xd3b690)
  lettering(0,1.012,3.94,'堂翰約聖',3.416,.746,0x493632,false,false,true)
  B(0,.648,4.362,4.943,.698,.199,sill,6)
  for(let j=0;j<4;j++)B(0,.437,4.541+.306*j,4.474-j*1.024,.8,.328,0xb4a491,fired)
  steps(3.85,1.184,.459,3,0xb2a28c)
  B(0,0,16.837,.134,.124,1.415,0x843721)
  B(0,.014,17.94,1.26,.158,.247,0xac3822)
  B(0,.012,17.433,.228,.145,1.365,0xb93621)
 })
 // 南面中央尖券由两组双窗组成，左右是方窗、拱窗和排水管。
 for(let s of duo){
  at(.628,s*7.937,s<0?PI:0,()=>{
   B(0,-.393,0,8.94,.855,12.84,ash,fired)
   fronton(9.175,12.721,4.079)
   for(let t of duo){
    B(t*4.307,.141,.021,.682,.622,13.145,flint,fired)
    B(t*4.307,.16,13.115,.83,.72,.327,sill,6)
    tallArch(t*1.508,4.292,2.719,7.382,true)
    for(let j=0;j<3;j++)for(let v of duo)windowPane(t*1.508+v*.611,4.349+2.423*j,1.112,2.26,.217+.151*j,j===2)
    windowPane(t*1.529,1.042,1.982,2.213,.313)
   }
   B(0,.19,4.081,6.057,.45,.212,sill,6)
   B(0,.142,14.491,.441,.231,.641,frame)
  })
  at(0,s*7.238,s<0?PI:0,()=>{
   for(let j of [-9.676,-6.52,6.446,9.646,13.201,15.747]){
    const x=j*s
    for(let i=0;i<3;i++)windowPane(x,1.217+i*3.967,1.585,i===2?1.773:2.016,.19+.21*i,i===2)
    if(s===1&&j<0)B(x+.313,.465,4.405,1.136,.612,.759,0xd5d3c9,condenser)
   }
   for(let x of [-11.11,-3.979,5.584,11.453,16.654])B(x*s,.192,.306,.148,.187,12.353,0x786757)
   for(let j of [-8.095,8.31,11.546,14.551])B(j*s,.087,.16,.462,.313,12.523,flint,fired)
  })
  at(-14.657,s*6.397,0,()=>{
   const h=s>0?18.65:13.226
   B(0,0,0,5.113,4.628,h,0x988d82,fired)
   for(let j of duo)for(let k of duo){
    B(j*2.363,k*2.177,.091,.723,.794,h+.142,0x9f9388,fired)
    B(j*2.363,k*2.177,h+.177,.87,.93,.273,sill,6)
   }
   B(0,0,h-.027,5.223,4.756,.267,0x857a70,roof)
   for(let dir of [0,-H,PI,H])at(0,0,dir,()=>at(0,dir===0||dir===PI?2.308:2.552,0,()=>{
    if(s>0){
     B(0,.073,13.686,3.511,.211,3.965,0x312e2e)
     B(0,.158,13.597,3.729,.486,.237,sill,6)
     B(0,.189,13.647,.323,.273,3.606,flint,fired)
     for(let e of duo){
      for(let j=0;j<4;j++)B(e*1.812,.178,14.234+j*.702,.401,.43,.167,goldStone,stone)
      B(e*.877,.064,17.597,1.067,.191,.506,0x433d37)
     }
    }
    if(dir===0&&s===1){
     tallArch(0,5.907,2.546,4.824,true)
     windowPane(0,1.084,2.442,2.174,.151)
     for(let e of duo)windowPane(e*.612,5.315,.981,5.155,.19,true)
    }
   }))
  })
 }
 at(16.97,0,H,()=>{
  for(let j=-2;j<=2;j++)for(let k=0;k<3;k++)windowPane(j*2.653,1.18+3.791*k,1.663,2.114,.165+k*.113,k===2)
 })
}

// 民宅在校界以外，只画与校内步行视线相接的那一排。
function westStreetRow(x,z,a,w,d,n,clay,paint,order=0){
 at(x,z,a,()=>{
  const y=n*3.047+.414,dark=0x4d5458,cream=0xd1c7b3
  cover(0,0,w,d)
  B(0,0,0,w+.116,d+.127,.426,0x888179,stone)
  B(0,0,.404,w,d,y-.404,paint,order===1?stone:fired)
  B(0,0,y-.215,w+.309,d+.379,.264,cream,6)
  if(order===1)terrace(w,d,y,tint(paint,1.086),clay)
  else at(0,0,H,()=>gable(d+.034,w,y+.045,d*.23,paint,clay,tint(clay,1.147),5))
  const cols=max(2,round(w/3.576))
  for(let dir of duo)at(0,d*.5*dir,dir>0?0:PI,()=>{
   lineOf(cols,w-.576,(u,step,k)=>{
    if(dir<0&&k%2&&order===2)return
    const main=k===floor(cols/2)
    for(let j=0;j<n;j++){
     let door=main&&!j&&dir>0,base=.412+3.047*j,b=base+(door?0:.822),s=door?1.857:min(2.239,step*.551)
     let c=(j*13+k*7+order*3+17*dir+43)%17
     B(u,.049,b,s,.148,door?2.484:1.624,door?0x384348:tint(dark,.858+.025*c),order===1?sash:27,.048*c)
     B(u,.09,b-.113,s+.192,.284,.121,door?0x9e9182:cream,6)
     if(door){
      B(u,.342,b+2.509,s+.617,1.347,.163,0x847a6a,roof)
      B(u,.26,.006,s+.32,.714,.197,0xb1a698,stone)
     }else if(c%4===0&&dir>0)B(u+.358,.239,b-.77,.88,.549,.559,0xdfdacd,condenser)
    }
    if(dir>0&&k%3===0)B(u-.421*step,.177,.109,.108,.154,y-.1,tint(paint,.89))
   })
  })
  for(let j=0;j<n;j++)for(let dir of duo){
   B(dir*w*.5,1.106,1.341+j*3.047,.142,1.03,1.46,0x4c5657,27,.26)
   B(dir*(w*.5+.026),1.106,1.22+j*3.047,.249,1.261,.144,cream,cornice)
  }
 })
}

// 十梓街的悬铃木。主干在车顶以上分成数杈，侧枝从两边的人行道伸向街心。
function shiziAvenuePlane(x,z,h,p,ang=0){
 let variant=x*.737+z*.382,side=z<-110?1:-1
 const growth=crownRoot(x,z,h*.344,p)
 at(x,z,ang,()=>{
  let g=h*(.038+.004*sin(variant)),base=0x786853,bark=0x685547
  cover(0,0,1.435,1.368,0,.443)
  B(0,0,.003,1.468,1.424,.086,0x655c4b)
  for(let s of duo){
   B(0,s*.734,.012,1.794,.145,.153,0x9e9c90,stone)
   B(s*.805,0,.007,.16,1.357,.154,0xb9b4a5,stone)
   for(let j=0;j<3;j++){
    let xx=s*(.466+.067*sin(j+variant)),zz=(j-1)*.458,u=.289+.108*cos(variant+j)
    B(xx,zz,.076,.327,.293,u,j%2?0x5f7437:0x485e2c,pine)
    B(xx+.076*s,zz+.067,.077,.171,.179,u*1.47,0x6b8139,pine)
   }
  }
  // 涂白的树脚和几块剥落的浅色树皮。斜干微向车道探出。
  let a=.25*cos(variant),t=.173*sin(variant),d=.22*side,fork=h*(.253+.018*cos(3*variant))
  B(0,0,.046,g*1.34,g*1.23,.342,0xc2baa6)
  overheadBar(0,0,.229,t*.47,d*.46,1.353,g*1.071,0xe6e1d5)
  overheadBar(t*.47,d*.46,1.354,a,d*1.691,fork,g,base)
  for(let s of duo){
   B(t*.47+s*g*.436,d*.44,1.207,g*.24,g*.588,.421,0xd6d0bf)
   B(t*.47,d*.52+s*g*.497,1.145,g*.575,.084,.357,0xded9c6)
   overheadBar(a*.385+s*g*.436,d*.66,1.657,a*.681+s*g*.44,d*1.167,2.134,g*.181,0x968168)
   B(a*.28,d*.713+s*g*.454,1.784,g*.456,.118,.216,0x9f8b75)
  }
  function leafy(u,v,y,r,j,tone){
   const start=boxes.length
   let b=variant+.683*j,k=65
   function bunch(i,m,n,w,l,q,color,turn){
    B(u+i*r,v+m*r,y+n*r,w*r,l*r,q*r,tint(color,tone),k,p+.024*sin(j+turn)+.008*i,b+turn)
   }
   bunch(0,0,-.23,1.35,1.58,.749,0xe1e3cf,.141)
   bunch(.068,.074,.379,1.189,1.239,.453,0xffffef,.436)
   bunch(.105,.103,.754,.75,.896,.259,0xfafce5,.012)
   for(let q=0;q<4;q++){
    let m=b+q*1.571
    bunch(.726*cos(m),.682*sin(m),-.385+.218*cos(3*b+q),.838,.744,.541,0xe4e6d0,.236+q*.282)
    if(x>-166||q%2)
     bunch(.85*cos(m+.274),.861*sin(m+.274),-.164+.179*sin(5*b+q),.498,.649,.677,0xf2f8e1,.484+q)
   }
   crownTips(growth,start,[u,v,y])
  }
  let forks=[[-.328,.109,.613],[-.166,.431,.643],[.094,.529,.653],[.298,.208,.577],[.071,-.015,.827],[.346,.443,.785],[-.323,.348,.832]]
  if(x<-167)forks=forks.slice(0,5)
  // 门前悬铃木的分杈向人行道纵向生长，留出街口上方的树冠缺口。
  const openSky=x>-136?.427:x>-150?.526:x>-173?.736:.889+.079*cos(variant)
  const spread=x>-136?.827:x>-173?.922:1
  for(let [j,[dx,dz,dy]] of forks.entries()){
   let u=h*(dx+.074*cos(variant+j))*spread,v=h*side*(dz+.053*sin(variant*3+j))*openSky,y=h*(dy+.034*sin(j*2+variant))
   let m=.48*u+.557*cos(variant+j)+a,n=.381*v+d+.097*j*side,q=fork+(y-fork)*(.51+.109*sin(j*3))
   let r=h*(.145+.036*sin(variant*2+.67*j))*spread
   overheadBar(a,d*1.691,fork-.144,m,n,q,g*(.527+.075*(j%3)),j%2?bark:base)
   overheadBar(m,n,q,u,v,y,g*.318,bark)
   let e=u+.93*r*cos(variant+j),f=v-.814*r*sin(variant+j)
   overheadBar(m,n,q,e,f,y-.356*r,g*.173,0x5e4f41)
   leafy(u,v,y,r,j,.873+.029*j)
   twigFork(u,v,y,atan2(v-n,u-m),r*.826,g*.153,true)
   twigFork(e,f,y-.356*r,atan2(f-n,e-m),r*.548,g*.099)
   const spur=boxes.length
   B(e,f,y-.614*r,r*.779,r*.793,r*.751,0xd8debf,65,p+.03,j*.29)
   crownTips(growth,spur,[e,f,y-.356*r],true)
  }
 })
}

function westStreetDetails(){
 const saved=seed
 seed=930976131
 // 生活区南端接回校界。西巷内侧是砌墙与透空段，外侧灰瓦低屋略有转折。
 function enclose(points,kind,h=2.234){
  for(let j=1;j<points.length;j++){
   let [x,z]=points[j-1],[u,v]=points[j]
   gardenRail(x,z,u,v,h,kind)
   reserve((x+u)/2,(z+v)/2,hypot(x-u,z-v)+.326,1.228,atan2(z-v,u-x))
  }
 }
 enclose([[-315.021,-250.678],[-313.62,-247.473],[-285.47,-236.191],[-252.614,-232.007]],'dorm',2.056)
 enclose([[-252.614,-232.007],[-247.96,-198.556],[-245.326,-164.962],[-245.076,-146.18],[-240.907,-141.59],[-195.33,-141.59]],'grey',2.458)
 enclose([[-195.33,-141.59],[-195.093,-117.823]],'lime',2.139)
 westStreetRow(-258.037,-211.202,H+.047,18.376,8.57,2,0x505355,0xd1c9bc)
 westStreetRow(-256.497,-190.452,H+.069,17.783,9.12,2,0x595757,0xc7c0b4,2)
 westStreetRow(-255.196,-170.577,H+.104,16.875,9.127,2,0x584f4d,0xd7cebc)
 westStreetRow(-255.442,-153.934,H+.123,11.773,9.889,1,0x5a5550,0xb8ae9d,2)
 westStreetRow(-253.817,-136.977,H+.039,16.247,10.393,2,0x62564f,0xe5d7c3)
 westStreetRow(-251.176,-123.897,.046,19.821,8.184,2,0x575553,0xc2b49d)
 // 博教楼后侧院墙可从屋角望见，外侧保留教堂小广场。
 rect(-218.51,-129.906,45.24,21.942,'#bcb7aa',0,.754)
 rect(-234.719,-129.677,10.572,21.398,'#d4ccbb',0,.552)
 for(let i=-2;i<=2;i++)rect(-235.377+i*1.912,-129.828,.117,20.36,'#bdb7a6')
 at(-212.764,-129.708,0,shiziChapel)
 enclose([[-240.907,-141.59],[-240.844,-117.823],[-237.241,-117.823]],'dorm',2.045)
 enclose([[-232.209,-117.823],[-195.093,-117.823]],'dorm',2.212)
 gardenGate(-234.725,-117.823,0,4.49,2.346,0x303432,false,false)
 for(let s of duo)at(-232.422,-129.659+3.433*s,0,()=>{
  B(0,0,.005,.744,.746,.61,0x655949,stone)
  B(0,0,.575,.816,.818,.115,0x978b78,6)
  B(0,0,.686,.871,.896,.635,0x457042,pine)
  B(0,0,1.264,.655,.686,.518,0x588140,pine)
 })
 // 依据校方航拍和街面全景保留博习楼前两翼间的踏步、绿地、排屋缺口。
 enclose([[-195.093,-117.823],[-188.076,-117.823]],'grey',2.252)
 enclose([[-170.534,-117.823],[-167.64,-117.823]],'grey',2.249)
 enclose([[-161.839,-117.823],[-152.68,-117.823]],'grey',2.251)
 gardenGate(-164.752,-117.82,0,5.282,2.231,0x36423d,false,false)
 westStreetRow(-179.148,-121.479,0,17.778,7.378,2,0x675d57,0x9d9180,1)
 at(-143.182,-121.702,0,shiziCornerHouse)
 for(let u of [-177.033,-209.74]){
  let x=u< -168?u+3.061:u+.73
  rect(x,-138.354,11.004,10.213,'#90ac58',0,.64)
  rect(x,-138.434,11.67,2.008,'#cdc2ae',0,.216)
  tree(x-.86,-134.9,10.875,u< -168?.42:.265,{crown:.875})
  for(let dir of duo){
   hedge(x-3.937,-138.517+3.927*dir,x+3.853,-138.517+3.927*dir,.692,.717,0x637f38)
   B(x,-138.517+dir*3.38,.016,8.694,.177,.186,0xb3ab95,stone)
  }
 }
 // 站棚正面面向十梓街。两旁行道树不占候车位。
 at(-210.31,-115.921,0,shiziBusShelter)
 for(let [x,z,h,p] of [[-246.58,-115.66,11.79,.307],[-239.274,-115.961,13.01,.667],[-227.399,-115.968,14.494,.759],[-217.723,-115.846,15.924,.582],[-201.636,-115.832,13.848,.426],[-191.587,-115.942,12.661,.41],[-181.292,-115.797,15.889,.36],[-172.683,-115.681,14.48,.74],[-158.099,-115.8,13.814,.616],[-148.603,-115.943,14.162,.765],[-138.153,-115.868,14.197,.343]])shiziAvenuePlane(x,z,h,p,.065)
 // 对街，旧墙、小门与墙内家属楼。只保留临街的短短一段。
 at(-136.357,-101.727,PI,shiziSouthWall)
 enclose([[-150.347,-101.727],[-199.352,-101.727]],'grey',2.419)
 enclose([[-205.166,-101.727],[-249.12,-101.727]],'lime',2.176)
 gardenGate(-202.271,-101.737,PI,5.35,2.298,0x3d433c,false,false)
 westStreetRow(-143.478,-91.012,PI,33.837,9.614,4,0x706961,0xd4ccbf,1)
 westStreetRow(-175.986,-91.307,PI,23.429,10.892,4,0x6b6d6f,0xcfbfab,1)
 westStreetRow(-216.189,-96.756,PI+.014,19.006,6.474,2,0x574e4e,0xc8b39d)
 westStreetRow(-237.447,-96.941,PI-.032,18.42,6.508,1,0x554e4c,0xc8c6ba,2)
 rect(-153.357,-99.002,61.179,5.412,'#bcb5a4')
 for(let [i,x] of [-242.555,-232.601,-221.901,-211.327,-196.455,-185.686,-175.462,-164.675,-154.15,-144.443,-139.368,-133.568,-124.532].entries())shiziAvenuePlane(x,-103.811,11.713+i%4*1.063,.318+.059*(i%6),-.051)
 parkedCycle(-150.421,-117.169,.112,0x4a5260)
 parkedCycle(-148.099,-117.003,.139,0x844234,true)
 parkedCycle(-143.8,-102.819,.021,0x526462,true)
 for(let i=0;i<3;i++)parkedCycle(-238.421,-136.035+i*1.107,.096*i,0x32414b,i===1)
// 校墙从南侧矮柱向西折至家属区的小门。清荫路的伸缩门收在门房和街角木窗之间。
 enclose([[-114.65,-97.06],[-114.65,-93.113],[-118.749,-81.26],[-120.493,-75.037],[-120.493,18.157]],'grey',2.631)
 enclose([[-114.65,-101.727],[-122.562,-101.727]],'lime',2.73)
 at(-117.876,-100.45,0,()=>{
  B(0,0,.017,.26,.24,3.68,0x705e4d)
  for(let i=0;i<7;i++){
   let a=2.162*i,u=cos(a)*(1.63-i*.124),v=sin(a)*(1.36-i*.129),y=5.794+.46*i
   overheadBar(0,0,2.686+i*.129,u,v,y,.167,0x695743)
   B(u,v,y-.943,1.813,1.872,1.158,0x4b6e3c,64,.124,a)
   B(u-.213,v+.188,y+.061,1.452,1.42,.954,0x607c48,64,.217,a+.739)
   B(u*1.211,v*1.227,y+.202,.973,1.146,1.01,0x638047,64,.412,a)
  }
  B(.023,.032,3.834,1.964,1.908,2.66,0x425c35,64,.31)
 })
 westLanePlanting()
 westStreetFurniture()
 westCourtWalk()
 seed=saved
}

function westCourtWalk(){
 const deep=0x2f5851,ash=0x696e6a
 // 红铺地绕过西北角后贴着本17东墙展开。
 let lane=[[-219.46,-191.63],[-219.46,-212.616]]
 for(let i=0;i<=22;i++){
  const a=i*H/22
  lane.push([-209.746-cos(a)*9.714,-212.616-sin(a)*9.714])
 }
 lane.push([-169.493,-222.33])
 track(lane,6.887,'#a45b54')
 track(lane,6.196,'#b6685a')
 for(let s of [-1,0,1]){
  let pts=[[-219.46+s*1.78,-191.78]]
  for(let i=0;i<=22;i++){
   const a=i*H/22
   pts.push([-209.746-cos(a)*(9.714-1.78*s),-212.616-sin(a)*(9.714-s*1.78)])
  }
  pts.push([-170.004,-222.33+1.78*s])
  for(let i=1;i<pts.length;i++)stroke(...pts[i-1],...pts[i],.002,.077,.018,0xcf9a81)
 }
 track([[-222.717,-189.95],[-222.717,-204.59]],.288,'#736d68')
 track([[-222.717,-216.22],[-221.348,-220.844],[-218.651,-224.145],[-214.35,-225.575],[-199.4,-225.575]],.268,'#857568')
 track([[-193.07,-225.575],[-185.65,-225.575]],.218,'#716f65')
 track([[-181.03,-225.575],[-170.391,-225.575]],.22,'#6d6963')
 rect(-219.484,-189.016,9.36,4.843,'#b9aa96',0,.46)
 rect(-174.456,-219.21,3.35,3.045,'#ca9678',0,.33)
 // 南侧通道在围网外，博思楼旁小巷可一直走到博学楼西端。
 rect(-175.797,-188.854,78.451,2.824,'#bdaea0',0,.34)
 rect(-175.797,-190.074,78.451,.232,'#6e6862')
 rect(-137.148,-188.591,6.363,2.721,'#bdae9f',0,.5)
 for(let x of [-203.96,-188.51,-149.127]){
  B(x,-189.893,.009,.921,.33,.061,0x595957,18)
 }
 // 四片球场两端的高杆照明和红色风挡，场门侧放了窄凳。
 for(let x of [-211.945,-193.02,-155.921,-137.069])for(let s of duo){
  let z=-204.53+s*14.251
  B(x,z,.003,.399,.441,.322,ash,stone)
  B(x,z,.309,.239,.237,3.487,deep)
  B(x,z,3.796,.157,.167,4.72,deep)
  B(x,z,8.351,1.824,.154,.137,deep)
  for(let q of duo){
   B(x+.549*q,z,8.168,.699,.271,.518,deep,6)
   B(x+.549*q,z-.123*s,8.206,.581,.12,.363,0xf9efd9,bulb,.71)
  }
 }
 for(let [x,z,a] of [[-179.343,-218.088,PI],[-168.698,-218.088,PI],[-212.517,-193.513,-H],[-212.517,-213.558,-H]]){
  at(x,z,a,()=>{
   for(let j of duo)B(j*1.313,.134,0,.128,.534,.472,deep)
   for(let i=0;i<4;i++)B(0,-.113+i*.161,.464,3.89,.136,.105,i%2?0xb38558:0xa8794d,6)
  })
 }
 // 本16前的内凹绿地分成两片，中间保留直达踏步的小径。
 for(let [x,w,h,p] of [[-188.8,6.49,7.257,.47],[-174.997,10.521,10.458,.521]]){
  rect(x,-229.868,w,6.481,'#8faa58',0,1.011)
  for(let s of duo){
   B(x,-229.868+s*3.176,.013,w,.18,.215,0xb1ab99,stone)
   B(x+s*(w/2-.092),-229.868,.015,.185,6.255,.201,0xbdb5a6,stone)
  }
  hedge(x-w*.5+.77,-228.125,x+w*.5-.707,-228.125,.852,.88,0x5b853d)

  reserve(x,-229.868,w+.416,8.873)
 }
 // 贴着宿舍背墙和白山墙摆放几辆车，门口留出停步和转向空间。
 for(let [x,z,a,c,s] of [[-235.821,-216,H+.111,0x557483,1],[-235.862,-213.48,H+.037,0xb5813e,0],[-235.762,-211.038,H-.116,0x36595e,1],[-211.924,-241.227,H-.181,0x55545a,0],[-213.312,-241.247,H-.094,0x736251,1],[-214.638,-241.146,H+.03,0x405067,0],[-171.928,-249.133,.038,0x523d31,0],[-173.031,-249.208,.016,0x48635c,1]])parkedCycle(x,z,a,c,s)
 rect(-212.34,-241.66,8.773,6.274,'#c3b5a1',0,.42)
 reserve(-212.028,-241.673,10.55,10.649)
 reserve(-235.179,-213.24,5.648,9.461)
 reserve(-235.241,-189.057,5.124,31.442)
 rect(-235.674,-213.008,3.286,8.22,'#b8b09f',0,.41)
 for(let [x,z,h,c] of [[-211.261,-246.078,10.017,.721],[-206.731,-244.448,13.942,.31],[-244.726,-200.041,11.836,.686],[-244.896,-177.694,11.872,.43],[-242.305,-150.999,13.985,.525],[-230.269,-175.937,10.269,.81],[-225.48,-178.683,12.585,.582],[-200.537,-153.748,9.001,.332],[-198.004,-158.819,12.573,.564]]){
  tree(x,z,h,c,{crown:.836})
 }
 for(let x of [-189.236,-153.653,-201.627])lamp(x,-163.558)
 for(let [x,z] of [[-222.248,-200.63],[-217.981,-227.587],[-170.327,-225.944],[-235.925,-191.608],[-133.365,-206.65]])lamp(x,z)
 for(let i=0;i<3;i++)hedge(-250.147+i*1.07,-219.73+i*11,-249.752+i*1.07,-210.423+i*11,1.097,1.141,0x53773b)
 for(let i=0;i<8;i++){
  let z=-243.392+i*3.216
  bush(-250.684-(i<4?3.622:0),z,1.761+(i%3)*.427,0x548345)
 }
}

// 博习楼南侧十梓街路口两层旧灰砖小楼（+z 朝南临街，+x 朝东临巷）
function shiziCornerHouse(){
 const W=19,D=7.4,F=3.75,H2=F*2
 const brickGrey=0x7c7f7c,cementCol=0x73746f,cementTrim=0x8d8e88,eavesCol=0x969790
 const plinthCol=0x545551,woodFrame=0x443b35,woodGrid=0x534942,glassCol=0x2a363d
 const hoodCol=0x46524d,pipeCol=0x61676b,pipeDark=0x43484c,pipeWarm=0x5b5852
 const roofCol=0x686b6d,doorCol=0x49392f,doorStile=0x382c24,lampBox=0x393e43,lampGlow=0xfff0c6

 // 地面占位排树，保留道路与北侧通行空间
 cover(0,0,W,D)

 // 局部辅助：带凹凸木框与可见木格的窗（局部 +z 朝外，z=0 为砖墙面）
 function woodWin(u,y,ww,wh,cols,rows,glow,opt={}){
  B(u,.015,y,ww,.06,wh,woodFrame)
  B(u,.04,y+.08,ww-.16,.04,wh-.16,glassCol,pane,glow)
  for(let c=1;c<=cols;c++){
   let mx=u+(c/(cols+1)-.5)*(ww-.16)
   B(mx,.06,y+.06,.065,.05,wh-.12,woodGrid)
  }
  if(rows===1){
   B(u,.064,y+wh*.68,ww-.14,.052,.068,woodGrid)
  }else if(rows===2){
   B(u,.064,y+wh*.69,ww-.14,.052,.075,woodGrid)
   B(u,.064,y+wh*.35,ww-.14,.052,.058,woodGrid)
  }
  if(opt.sill)B(u,.085,y-.11,ww+.24,.19,.11,cementTrim,cornice)
  if(opt.lintel)B(u,.075,y+wh,ww+.22,.17,.13,cementTrim,cornice)
  if(opt.hood)B(u,.275,y+wh+.03,ww+.34,.57,.08,hoodCol,cornice)
 }

 // 局部辅助：方形小外灯（贴于灰水泥柱面）
 function wallLamp(u,y){
  B(u,.16,y,.24,.14,.24,lampBox,cornice)
  B(u,.235,y+.04,.16,.04,.16,lampGlow,bulb,.85)
 }

 B(0,0,0,W,D,H2,brickGrey,fired)
 // 南、东、西勒脚及北面门洞两侧勒脚
 B(0,D*.5+.05,0,W+.24,.14,.86,plinthCol,stone)
 B(0,D*.5+.08,0+.86,W+.36,.20,.12,cementTrim,cornice)
 for(let s of duo){
  B(s*(W*.5+.05),0,0,.14,D-.04,.86,plinthCol,stone)
  B(s*(W*.5+.08),0,.86,.20,D-.04,.12,cementTrim,cornice)
 }
 // 北面门洞中心在世界 x=-6.816（占 [-7.756,-5.876]）
 B(-8.69,-D*.5-.05,0,1.86,.14,.86,plinthCol,stone)
 B(-8.72,-D*.5-.08,.86,1.92,.20,.12,cementTrim,cornice)
 B(1.87,-D*.5-.05,0,15.50,.14,.86,plinthCol,stone)
 B(1.90,-D*.5-.08,.86,15.56,.20,.12,cementTrim,cornice)

 B(0,0,3.66,W+.30,D+.30,.28,cementTrim,cornice)
 B(0,0,7.28,W+.44,D+.44,.18,cementTrim,cornice)
 B(0,0,7.46,W+.80,D+.80,.20,eavesCol,cornice)
 B(0,0,7.50,W-.64,D-.64,.24,roofCol,roof)
 for(let s of duo){
  B(0,s*(D*.5-.17),7.66,W,.34,.68,cementCol,stone)
  B(s*(W*.5-.17),0,7.66,.34,D-.68,.68,cementCol,stone)
  B(0,s*(D*.5-.17),8.34,W+.16,.46,.12,eavesCol,roof)
  for(let j=-4;j<=4;j++){
   let u=j*2.056
   B(u,s*(D*.5+.006),7.826,1.603,.027,.396,0x504d44)
   for(let k=0;k<6;k++){
    let x=u+(k-2.5)*.252
    for(let t of duo)overheadBar(x-.106*t,s*(D*.5+.039),7.868,x+.106*t,s*(D*.5+.039),8.195,.048,0xb9b49f)
   }
  }
  B(s*(W*.5-.17),0,8.34,.46,D-.80,.12,eavesCol,roof)
 }

 for(let s of duo)for(let t of duo)B(s*9.06,t*3.26,.98,1.08,1.08,6.30,cementCol,stone)
 const innerX=[-5.112,-1.704,1.704,5.112]
 const bayX=[-6.816,-3.408,0,3.408,6.816]
 for(let s of duo){
  for(let px of innerX)B(px,s*(D*.5+.02),.98,.44,.16,6.30,cementCol,stone)
  B(s*(W*.5+.02),0,.98,.16,.44,6.30,cementCol,stone)
 }

 at(0,D*.5,0,()=>{
  const g1=[.18,.42,.26,.35,.22],g2=[.32,.16,.48,.24,.38]
  for(let i=0;i<5;i++){
   let bx=bayX[i]
   woodWin(bx,.98,2.04,2.20,2,2,g1[i],{lintel:true})
   // 一层窗眉上方灰水泥浮雕饰板（东南角带内凹阶梯饰框）
   B(bx,.04,3.36,1.82,.08,.24,cementCol,stone)
   if(i===4)B(bx,.07,3.41,.78,.06,.14,cementTrim,stone)
   // 二层南面高窗与窗沿石条
   woodWin(bx,4.67,1.94,1.98,1,1,g2[i],{sill:true})
   for(let dir of duo){
    B(bx+dir*.951,.078,4.645,.097,.081,2.046,0x753f32)
    B(bx,.079,5.666+dir*.991,1.932,.088,.116,0x7e4232)
   }
  }
  // 南面高窗上细管、竖向落水管与方形小外灯
  B(.50,.12,6.80,18.20,.05,.05,pipeDark)
  B(5.40,.13,6.94,8.40,.045,.045,pipeWarm)
  B(-5.42,.10,.10,.09,.09,7.18,pipeCol)
  B(8.38,.11,3.96,.05,.05,2.88,pipeDark)
  wallLamp(5.112,4.14)
  wallLamp(-1.704,4.14)
 })

 at(W*.5,0,H,()=>{
  // 局部 -x 对应世界 +z（南侧东南角）
  const sideZ=[-1.36,1.36],eg1=[.28,.16],eg2=[.36,.20]
  for(let i=0;i<2;i++){
   woodWin(sideZ[i],.98,1.60,2.20,2,2,eg1[i],{hood:true})
   woodWin(sideZ[i],4.67,1.56,1.98,1,1,eg2[i],{sill:true})
   for(let side of duo)B(sideZ[i]+side*.766,.076,4.645,.091,.089,2.027,0x753f32)
   B(sideZ[i],.132,6.667,1.815,.343,.122,0x75655c,6)
  }
  // 东面落水管、转角竖细管、横向细管、方形小外灯与东南角高位支架盒
  B(-2.58,.10,.10,.09,.09,7.18,pipeCol)
  B(-3.32,.13,3.28,.05,.05,3.94,pipeDark)
  B(-.28,.125,4.08,6.16,.05,.05,pipeCol)
  B(-1.82,.125,6.80,4.02,.05,.05,pipeDark)
  wallLamp(0,4.14)
  B(-3.26,.25,6.18,.06,.34,.06,pipeDark)
  B(-3.26,.44,6.22,.18,.24,.14,lampBox,cornice)
 })

 at(-W*.5,0,-H,()=>{
  const sideZ=[-1.36,1.36],wg1=[.20,.34],wg2=[.14,.30]
  B(0,.085,4.56,5.40,.19,.11,cementTrim,cornice)
  for(let i=0;i<2;i++){
   woodWin(sideZ[i],.98,1.58,2.20,1,1,wg1[i])
   woodWin(sideZ[i],4.67,1.54,1.98,0,1,wg2[i])
  }
 })

 at(0,-D*.5,PI,()=>{
  // 局部 +x 对应世界 -x（西侧），故门位设在局部 x=+6.816（世界 x=-6.816）
  const ng1=[.24,.30,.18,.38],ng2=[.20,.34,.16,.40,.26]
  B(0,.085,4.56,17.00,.19,.11,cementTrim,cornice)
  // 背面靠西入户木门、台阶、门套、亮窗与小雨篷
  B(6.816,.36,0,2.14,.74,.18,cementTrim,stone)
  B(6.816,.04,.18,1.88,.10,3.04,cementCol,stone)
  B(6.816,.06,.18,1.56,.08,2.28,doorCol)
  B(6.816,.09,.18,.08,.06,2.28,doorStile)
  B(6.816,.07,2.54,1.56,.06,.58,glassCol,pane,.44)
  B(6.816,.46,3.22,2.26,.92,.18,cementTrim,cornice)
  // 其余一层四窗与二层五窗
  for(let i=0;i<5;i++){
   let lx=-bayX[i]
   if(i>0)woodWin(lx,.98,1.94,2.20,1,1,ng1[i-1])
   woodWin(lx,4.67,1.88,1.98,0,1,ng2[i])
  }
 })
}

// 工科楼南庭。树池偏向圆洞一侧，中央灰砖和四周石板分开铺。
function gongAtriumGarden(L,R,n,s){
 const cx=.5*(L+R),cz=.5*(n+s),bx=cx+2.938,bz=n+2.613
 const length=12.384,depth=3.702
 B(cx+2.268,cz+.063,.115,15.626,6.354,.067,0x4c534e,stone)
 B(cx+2.268,cz+.063,.178,15.337,6.058,.011,0x908477,stone)
 for(let j=0;j<34;j++)B(cx-5.33+j*.456,cz+.063,.188,.018,6.043,.006,0x716b63)
 for(let j=0;j<14;j++)B(cx+2.268,cz-2.821+j*.44,.188,15.298,.022,.007,0x71675f)
 // 一圈压顶和置于格栅前的花池。树冠高低错开，让廊下留出光线。
 B(bx,bz,.153,length,depth,.309,0x8a7d6c,stone)
 B(bx,bz,.459,length+.068,depth+.082,.096,0xc9bda2,stone)
 B(bx,bz,.552,length-.277,depth-.246,.032,0x5a4531)
 for(let j=0;j<21;j++){
  let u=j/21,x=bx+(u-.47)*(length-.618),r=.336+.088*cos(x*3)
  for(let t of duo){
   let z=bz+t*(1.254+.106*sin(x*2.73))
   B(x,z,.55,.747,.476,r,t>0?0x4a7238:0x446239,2)
   B(x-.033,z,.474+r,.51,.353,r*.526,t>0?0x658c49:0x5f823d,2)
  }
 }
 for(let j=0;j<3;j++){
  at(bx+(j-1)*3.928,bz+.342*sin(j*2.439+.2),j*.849,()=>{
   const h=[4.637,5.618,4.816][j],c=[.257,.231,.271][j]
   B(0,0,.536,.233,.236,h-1.873,0x584535)
   for(let k=0;k<6;k++){
    let a=k*TAU/6,x=.911*cos(a),z=.891*sin(a),y=h*.582+.291*sin(j*2.84+a*3.17)
    overheadBar(0,0,1.429+.443*cos(k*2.146),x,z,y+.416,.133,0x553b28)
    B(x,z,y-.015,1.564,1.426,1.059,0xbdcba8,1,c,.137)
    B(x+.285*cos(a),z+.187*sin(a),y+.493,1.242,1.415,.884,0xd7e1c2,1,c,.02)
    B(.636*x,.814*z,y+1.173,1.523,1.383,.708,0xeef4dc,1,c,.106)
   }
   B(0,0,h*.624,2.59,2.416,h*.368,0xd4e4ce,1,c)
   B(-.224,.113,h*.842,1.254,1.321,h*.147,0xe7eedc,1,c)
   for(let k=0;k<11;k++){
    let a=k*2.4,r=.533+k*.076,x=r*cos(a),z=r*sin(a)
    let y=h*(.897-.082*r+.036*cos(k*2.83))
    B(x,z,y,.735+.081*sin(k),.697,.564,0xd7dfd2,1,c+.017*cos(a),k*.196)
    B(x+.099,z+.13,y+.373,.557,.549,.317,k%2?0xd2e4c4:0xf8fae1,1,c,.285)
    B(x+.336,z-.224,y+.079,.525,.478,.471,0xd8dfd6,1,c,-.173)
   }
  })
 }
 for(let t of duo)for(let i=0;i<3;i++){
  let a=t===1?1:-1
  B(cx+a*(R-cx-.803-.288*i),cz,.12,.315,3.913,(3-i)*.097,0xbcb8ac,stone)
 }
}

// 东吴门旁风化灰黄砂岩石狮与石墩，局部面朝 +z，side=-1 为面对校门左侧，+1 为右侧
function sudaStoneLion(side){
 const m=side<0?-1:1
 const inner=-m,outer=m
 // 风化灰黄砂岩配色（偏灰褐不发艳黄）
 const sandPale=0xc2b8a6,sandLight=0xb8ad98,sandMain=0xa49984
 const sandMid=0x918672,sandShade=0x7b7160,sandDark=0x5c5448
 const jawDrop=m<0?.016:0,fangH=m<0?.056:.038

 // 方形石墩（座高 0.71m，宽 1.04m，深 1.28m）
 B(0,0,0,1.04,1.28,.14,sandShade,stone)
 B(0,0,.14,.94,1.18,.06,sandMid,stone)
 B(0,0,.20,.88,1.10,.05,sandMain,stone)
 B(0,0,.25,.80,1.02,.25,sandMid,stone)
 for(let sx of duo)for(let sz of duo)B(sx*.35,sz*.46,.25,.14,.14,.25,sandLight,stone)
 B(0,0,.50,.90,1.12,.05,sandMain,stone)
 B(0,0,.55,.96,1.20,.06,sandLight,stone)
 B(0,0,.61,1.02,1.26,.10,sandLight,cornice)
 // 狮身连体薄石垫
 B(0,-.01,.71,.82,1.04,.04,sandMid,stone)

 // 蹲坐后躯、屈膝后腿与贴臀卷尾
 B(0,-.22,.75,.60,.56,.40,sandMain,stone)
 B(0,-.45,.78,.50,.16,.34,sandMid,stone)
 B(0,-.25,1.13,.52,.46,.24,sandMain,stone)
 for(let s of duo){
  B(s*.31,-.18,.76,.18,.44,.38,sandMid,stone)
  B(s*.28,-.23,1.08,.16,.30,.20,sandLight,cornice)
  B(s*.30,.05,.88,.17,.20,.22,sandMain,stone)
  B(s*.29,-.06,.75,.16,.34,.15,sandShade,stone)
  B(s*.31,.10,.75,.17,.16,.11,sandMain,stone)
 }
 // 卷尾顺外侧后胯上收
 B(outer*.04,-.51,.80,.14,.12,.14,sandShade,stone)
 B(outer*.18,-.49,.86,.18,.12,.14,sandMid,stone)
 B(outer*.31,-.42,.96,.14,.14,.20,sandMain,stone)
 B(outer*.26,-.46,1.14,.16,.14,.14,sandLight,cornice)
 B(outer*.17,-.48,1.24,.12,.12,.10,sandLight,stone)

 // 直坐胸腹、宽肩与弓背脊线
 B(0,-.08,1.06,.48,.46,.28,sandShade,stone)
 B(0,-.05,1.32,.56,.56,.32,sandMain,stone)
 B(0,.03,1.58,.64,.54,.30,sandMain,stone)
 B(0,.24,1.28,.44,.22,.28,sandMain,stone)
 B(0,.29,1.52,.46,.20,.28,sandLight,stone)
 B(inner*.015,.39,1.56,.24,.08,.18,sandLight,stone)
 B(inner*.015,.37,1.40,.18,.07,.16,sandMid,stone)
 // 弓背阶梯拱起
 B(0,-.40,1.22,.42,.20,.20,sandMid,stone)
 B(0,-.37,1.40,.48,.24,.24,sandLight,cornice)
 B(0,-.31,1.62,.52,.22,.20,sandLight,cornice)
 B(0,-.46,1.32,.16,.10,.16,sandLight,stone)
 B(0,-.44,1.48,.18,.10,.16,sandLight,cornice)
 B(0,-.38,1.64,.20,.10,.14,sandMain,cornice)
 // 粗颈与肩胁
 B(0,.06,1.82,.46,.44,.18,sandMid,stone)
 for(let s of duo){
  B(s*.32,.05,1.54,.16,.36,.30,sandMain,cornice)
  B(s*.28,-.05,1.26,.12,.34,.28,sandMid,stone)
 }

 // 垂直前足与爪下小石（外足落墩，内足微抬按石）
 B(outer*.26,.23,1.34,.20,.22,.28,sandMain,stone)
 B(outer*.25,.19,1.24,.18,.20,.14,sandMid,stone)
 B(outer*.23,.30,.88,.18,.19,.48,sandMain,stone)
 B(outer*.23,.34,.80,.17,.17,.12,sandMid,stone)
 B(outer*.23,.39,.75,.21,.20,.10,sandLight,stone)
 for(let t of [-1,0,1])B(outer*.23+t*.068,.49,.75,.052,.07,.07,sandPale,stone)

 B(inner*.25,.24,1.36,.20,.22,.28,sandMain,stone)
 B(inner*.24,.20,1.26,.18,.20,.14,sandMid,stone)
 B(inner*.22,.31,.95,.18,.19,.43,sandMain,stone)
 B(inner*.22,.36,.89,.17,.17,.11,sandLight,stone)
 B(inner*.21,.41,.84,.20,.18,.09,sandLight,stone)
 for(let s of duo)B(inner*.21+s*.055,.49,.80,.058,.065,.065,sandPale,stone)
 // 左右狮爪下小石略有区别：左狮小圆石，右狮矮伏石
 if(m<0){
  B(inner*.20,.42,.75,.17,.17,.13,sandMid,stone)
  B(inner*.20,.42,.77,.20,.13,.09,sandLight,stone)
  B(inner*.20,.42,.775,.13,.20,.08,sandLight,stone)
 }else{
  B(inner*.20,.42,.75,.19,.22,.11,sandMid,stone)
  B(inner*.20,.41,.84,.15,.16,.05,sandLight,stone)
  B(inner*.18,.50,.76,.13,.09,.10,sandLight,stone)
  B(inner*.22,.33,.755,.14,.08,.08,sandShade,stone)
 }

 // 大狮头、上翘嘴与鬃毛石珠（微向校门中轴偏转，顶高 2.62m）
 at(0,.12,-m*.12,()=>{
  // 颅芯与宽颊
  B(0,-.02,2.02,.52,.54,.48,sandMain,stone)
  B(0,.01,2.46,.42,.44,.12,sandLight,cornice)
  for(let s of duo){
   B(s*.26,.06,2.04,.14,.34,.30,sandMain,stone)
   B(s*.22,.16,1.96,.16,.24,.18,sandLight,stone)
  }
  // 浓眉与深眼窝圆目
  B(0,.26,2.34,.22,.14,.12,sandLight,stone)
  for(let s of duo){
   B(s*.16,.25,2.36,.17,.15,.11,sandLight,cornice)
   B(s*.16,.24,2.24,.14,.08,.12,sandDark,wall)
   B(s*.16,.28,2.26,.10,.07,.09,sandPale,wall)
   B(s*.16+inner*.01,.315,2.28,.05,.025,.05,sandDark,wall)
  }
  // 上翘嘴、宽鼻吻与张口下颌
  B(0,.29,2.20,.16,.16,.15,sandMain,stone)
  B(0,.32,2.10,.34,.18,.14,sandLight,stone)
  B(0,.39,2.15,.28,.14,.12,sandPale,cornice)
  B(0,.41,2.25,.18,.10,.07,sandLight,cornice)
  for(let s of duo){
   B(s*.07,.445,2.20,.048,.045,.048,sandDark,wall)
   B(s*.17,.32,2.10,.11,.14,.11,sandLight,stone)
  }
  B(0,.29,2.02-jawDrop,.30,.18,.10+jawDrop,sandDark,wall)
  for(let s of duo){
   B(s*.18,.25,2.06,.07,.12,.08,sandDark,wall)
   B(s*.095,.365,2.125-fangH,.045,.04,fangH,sandPale,wall)
  }
  B(0,.25,1.92-jawDrop,.30,.24,.11,sandMid,stone)
  B(0,.35,1.96-jawDrop,.24,.14,.09,sandMain,stone)
  B(0,.23,1.86-jawDrop,.22,.16,.08,sandShade,stone)
  // 双耳
  for(let s of duo){
   B(s*.28,.02,2.34,.11,.12,.13,sandLight,cornice)
   B(s*.30,.07,2.36,.07,.05,.08,sandShade,wall)
  }
  // 头顶鬃毛石珠（最高处恰好 2.62m）
  B(0,.11,2.51,.12,.12,.11,sandLight,cornice)
  B(0,-.02,2.52,.13,.12,.10,sandLight,cornice)
  B(0,-.15,2.48,.13,.12,.11,sandMid,cornice)
  for(let s of duo){
   B(s*.14,.14,2.48,.12,.11,.11,sandLight,cornice)
   B(s*.16,0,2.49,.13,.12,.11,sandMain,cornice)
   B(s*.16,-.14,2.45,.13,.12,.11,sandMid,cornice)
  }
  // 颊侧鬃毛石珠
  for(let s of duo){
   B(s*.27,.15,2.26,.11,.11,.11,sandMain,stone)
   B(s*.31,.04,2.13,.12,.12,.12,sandMid,stone)
   B(s*.29,.08,1.98,.12,.12,.12,sandMain,stone)
   B(s*.31,-.10,2.16,.12,.12,.12,sandMid,stone)
   B(s*.30,-.10,2.00,.12,.12,.12,sandShade,stone)
  }
  // 脑后与披肩鬃毛石珠
  B(0,-.26,2.12,.48,.20,.32,sandMid,stone)
  B(0,-.28,1.84,.56,.24,.30,sandMid,stone)
  for(let i of [-1,0,1]){
   B(i*.16,-.32,2.34,.12,.12,.12,i?sandMain:sandLight,cornice)
   B(i*.19,-.35,2.18,.13,.12,.12,i?sandMid:sandMain,stone)
   B(i*.20,-.37,2.00,.13,.13,.13,i?sandShade:sandMid,stone)
   B(i*.18,-.38,1.81,.14,.12,.12,sandShade,stone)
  }
  // 喉下鬃卷
  B(0,.26,1.805-jawDrop*.5,.14,.12,.10,sandMid,stone)
  for(let s of duo)B(s*.18,.21,1.84,.13,.12,.11,sandMain,stone)
 })
}

// 本部东吴门老式单臂路灯：墨绿黑铁基座、分段缩颈灯杆、弧形挑臂与圆弧灯罩
function alumniLamp(){
 const ironDeep=0x18211e,ironMain=0x1e2925,ironTrim=0x283530
 const hoodRim=0x2f3a36,hoodMid=0x8d9793,hoodTop=0xa8b1ad,hoodCrown=0xbdc5c1,glowCol=0xfaf3e0

 // 两块正交叠合的像素圆台，避免顶底共面闪烁
 function drum(y,w,h,c,k=cornice){
  const n=w*.68
  B(0,0,y,w,n,h,c,k)
  B(0,0,y+.002,n,w,h-.004,c,k)
 }

 // 铁质基座（底宽0.41，高0.87）
 drum(0,.410,.086,ironDeep,cornice)
 drum(.084,.354,.078,ironTrim,cornice)
 drum(.160,.302,.460,ironMain,wall)
 drum(.618,.352,.070,ironTrim,cornice)
 drum(.686,.258,.098,ironMain,cornice)
 B(0,0,.782,.186,.186,.088,ironTrim,cornice)

 // 三段缩颈细灯杆（直径0.145 -> 0.125 -> 0.105）
 B(0,0,.868,.145,.145,1.512,ironMain)
 B(0,0,2.340,.168,.168,.080,ironTrim,cornice)
 B(0,0,2.380,.125,.125,1.440,ironMain)
 B(0,0,3.780,.148,.148,.080,ironTrim,cornice)
 B(0,0,3.820,.105,.105,1.240,ironMain)

 // 杆顶弯臂连接套箍
 B(0,0,4.980,.140,.140,.055,ironTrim,cornice)
 B(0,0,5.033,.124,.124,.159,ironDeep,cornice)
 B(0,.008,5.190,.134,.138,.044,ironTrim,cornice)

 // 朝本地+z探出的6段弧形挑臂（向灯头渐细）
 const arm=[
  [0,5.190,.084],[.065,5.450,.078],[.220,5.695,.074],
  [.475,5.885,.070],[.805,6.020,.066],[1.160,6.105,.062],[1.515,6.155,0]
 ]
 for(let i=0;i<arm.length-1;i++){
  overheadBar(0,arm[i][0],arm[i][1],0,arm[i+1][0],arm[i+1][1],arm[i][2],ironMain)
 }

 // 灯颈抱箍与下框灯座
 B(0,1.505,6.110,.128,.118,.092,ironTrim,cornice)
 B(0,1.588,6.122,.206,.183,.066,hoodRim,cornice)
 B(0,1.860,6.126,.372,.420,.042,hoodRim,cornice)
 B(0,1.895,6.131,.278,.510,.036,hoodRim,cornice)

 // 乳白发光芯（灯头高约6.13，居中于z=1.84附近）
 B(0,1.890,6.098,.292,.388,.034,glowCol,bulb,.77)
 B(0,1.898,6.074,.212,.284,.026,glowCol,bulb,.77)

 // 圆弧灯罩（总长0.687，最宽0.423，前圆后收）
 B(0,1.872,6.168,.423,.340,.044,hoodMid,cornice)
 B(0,1.868,6.173,.346,.506,.042,hoodMid,cornice)
 B(0,1.874,6.178,.232,.619,.040,hoodMid,cornice)
 B(0,1.5765,6.170,.168,.160,.042,hoodMid,cornice)

 // 弧顶上壳与阶梯灯冠（可积雪）
 B(0,1.870,6.213,.342,.404,.038,hoodTop,roof)
 B(0,1.855,6.216,.214,.562,.038,hoodTop,roof)
 B(0,1.862,6.252,.208,.346,.030,hoodCrown,roof)
 B(0,1.854,6.280,.118,.222,.024,hoodCrown,roof)
 B(0,1.848,6.302,.068,.104,.020,ironTrim,roof)
}

function alumniGateBooth(){
 // 东吴门西侧小砖房：+z朝校门外大白墙，-z朝校内校训面，-x靠门洞，+x贴宣传栏
 cover(0,0,7.216,5.077)
 const wW=7.148,dW=5.029,hBody=4.12
 const rec=0.26,stT=0.06
 const cBrick=0x888d90,cWhite=0xe5e3db,cPlinth=0x73787c
 const cSill=0xc7cac8,cSillShade=0x9ea2a1,cLintel=0xd0d3d0,cLintelTop=0xdfe1dd
 const cWoodDark=0x4c3a2d,cWoodMid=0x604937,cGlass=0x2a353b
 const cSeam=0x74b8b0,cHip=0x7abdb5

 // 内部主体核心与-x/-z真实退凹砖墙外叶（总宽7.148、深5.029、墙至檐口高4.441）
 B(0.13,0.10,0,wW-rec,dW-rec-stT,hBody,cBrick,fired)

 // -x靠门洞短面砖墙外叶：留出两扇深窗与居中木门洞口
 B(-3.444,-0.03,3.28,rec,4.969,0.84,cBrick,fired)
 B(-3.444,-1.51725,0,rec,1.9945,1.44,cBrick,fired)
 B(-3.444,1.48725,0,rec,1.9345,1.44,cBrick,fired)
 B(-3.444,0,0,rec,1.04,0.22,cPlinth,stone)
 for(const [cz,dz] of [[-2.28725,0.4545],[-0.79,0.54],[0.79,0.54],[2.25725,0.3945]]){
  B(-3.444,cz,1.44,rec,dz,1.84,cBrick,fired)
 }

 // -z校训面砖墙外叶：留出两扇宽木窗洞口，+x段留作砖墙与宣传板
 B(0.13,-2.3845,0,wW-rec,rec,1.44,cBrick,fired)
 B(0.13,-2.3845,3.44,wW-rec,rec,0.68,cBrick,fired)
 for(const [cx,wx] of [[-2.937,0.754],[-0.69,0.70],[2.377,2.394]]){
  B(cx,-2.3845,1.44,wx,rec,2.00,cBrick,fired)
 }

 // +z朝校门正面大白墙（无窗），保留低矮勒脚、两侧转角壁柱与上部压线
 B(0,2.4845,0.44,wW,stT,hBody-0.44,cWhite,wall)
 B(0,2.4995,0,wW+0.04,0.09,0.44,0xc2c0b7,stone)
 for(let sx of duo)B(sx*3.394,2.5345,0.44,0.36,0.04,3.54,0xebe9e2,wall)
 B(0,2.5395,3.98,wW+0.04,0.05,0.14,0xdcdad2,cornice)

 // 勒脚压边、白砖灰缝、斑驳白灰砖肌理与三级檐口线脚
 B(0,-2.5295,0,wW+0.06,0.03,0.44,cPlinth,stone)
 B(-3.589,-1.51725,0,0.03,1.9945,0.44,cPlinth,stone)
 B(-3.589,1.48725,0,0.03,1.9345,0.44,cPlinth,stone)
 B(3.589,-0.03,0,0.03,4.969,0.44,cPlinth,stone)
 B(0,-2.5345,0.44,wW+0.08,0.04,0.05,0x9ea2a4,cornice)
 B(-3.594,-1.51725,0.44,0.04,1.9945,0.05,0x9ea2a4,cornice)
 B(-3.594,1.48725,0.44,0.04,1.9345,0.05,0x9ea2a4,cornice)

 // 水平白砖线与灰缝腰线（对照25.38秒砖缝节奏）
 B(0,-2.5225,0.92,wW,0.016,0.045,0xaab0b0,fired)
 B(0,-2.5225,1.24,wW,0.016,0.035,0x686d71,stone)
 B(0,-2.5225,3.80,wW,0.016,0.045,0xa9adad,fired)
 B(-3.582,-0.03,3.74,0.016,4.969,0.045,0xa9adad,fired)
 B(-3.582,-0.03,3.94,0.016,4.969,0.035,0x686d71,stone)

 // -z与-x立面斑驳白灰砖与风化灰砖块面
 for(const [px,py,pw,ph,pc] of [
  [-2.72,0.54,1.06,0.34,0xa7acab],
  [-1.12,0.54,1.36,0.34,0x707579],
  [1.35,0.54,1.62,0.34,0xa5aaa9],
  [-1.85,1.00,1.44,0.20,0xb1b4b3],
  [0.42,1.00,1.40,0.20,0x73787c],
  [-0.69,1.88,0.58,1.12,0xaeb1b0],
  [2.38,3.10,1.72,0.42,0xadb1b0]
 ])B(px,-2.5225,py,pw,0.016,ph,pc,fired)
 for(const [pz,py,pd,ph,pc] of [
  [-1.56,0.62,1.32,0.52,0xa8acab],
  [1.52,0.62,1.28,0.52,0x71767a],
  [-0.79,1.86,0.42,1.08,0xb0b3b2]
 ])B(-3.582,pz,py,0.016,pd,ph,pc,fired)

 // 三级挑出檐口与檐底封板（顶面标高4.441）
 B(0,0,4.12,7.24,5.12,0.13,0xd2d4cf,cornice)
 B(0,0,4.25,7.40,5.28,0.12,0xe1e2dd,cornice)
 B(0,0,4.37,7.64,5.76,0.071,0xc2c6c3,cornice)

 // -x/-z转角浅色雨水管与管卡
 B(-3.40,-2.72,4.24,0.10,0.24,0.13,0xd4d7d4,cornice)
 B(-3.40,-2.62,4.08,0.10,0.14,0.16,0xd4d7d4,cornice)
 B(-3.40,-2.60,0.22,0.09,0.09,3.86,0xd6d9d6,wall)
 for(const cy of [1.15,2.35,3.55])B(-3.40,-2.60,cy,0.13,0.11,0.05,0x555c60,cornice)
 B(-3.40,-2.65,0.06,0.10,0.18,0.16,0xc7cbc8,cornice)

 // -z校训面成排木窗窗棂（深窗框、木棂、室外窗台、双阶凸出窗楣）
 function woodWinZ(cx){
  B(cx,-2.29,1.48,1.44,0.04,1.92,cGlass,pane,0)
  for(let s of duo)B(cx+s*0.72,-2.35,1.44,0.08,0.09,2.00,cWoodDark)
  B(cx,-2.35,1.44,1.36,0.09,0.07,cWoodDark)
  B(cx,-2.35,3.37,1.36,0.09,0.07,cWoodDark)
  B(cx,-2.34,2.86,1.36,0.06,0.06,cWoodMid)
  for(let s of duo)B(cx+s*0.24,-2.34,1.51,0.055,0.06,1.86,cWoodMid)
  for(const gy of [1.96,2.41])B(cx,-2.335,gy,1.36,0.03,0.036,cWoodMid)
  B(cx,-2.53,1.33,1.72,0.23,0.11,cSill,cornice)
  B(cx,-2.56,1.28,1.66,0.11,0.05,cSillShade,stone)
  B(cx,-2.53,3.44,1.76,0.22,0.14,cLintel,cornice)
  B(cx,-2.55,3.58,1.82,0.26,0.06,cLintelTop,cornice)
 }
 woodWinZ(-1.80)
 woodWinZ(0.42)

 // -z立面宣传板（带边框、浅色底板、三张无字色块展纸与挑檐小雨披）
 B(2.38,-2.555,1.64,1.66,0.08,1.26,0x4b4640,cornice)
 B(2.38,-2.615,2.83,1.66,0.04,0.07,0x635547,cornice)
 B(2.38,-2.615,1.64,1.66,0.04,0.07,0x635547,cornice)
 for(let s of duo)B(2.38+s*0.795,-2.615,1.71,0.07,0.04,1.12,0x635547,cornice)
 B(2.38,-2.605,1.71,1.52,0.02,1.12,0xdcd8cc,wall)
 for(const [px,pc] of [[1.90,0xa44b42],[2.38,0xeae6da],[2.86,0x4e6e82]]){
  B(px,-2.622,1.84,0.42,0.014,0.84,pc,wall)
 }
 B(2.38,-2.635,2.90,1.78,0.24,0.06,0x558d87,roof)

 // -x进校短面两扇深窗（带室外窗台与双阶凸出窗楣）
 function woodWinX(cz){
  B(-3.35,cz,1.48,0.04,0.92,1.76,cGlass,pane,0)
  for(let s of duo)B(-3.41,cz+s*0.46,1.44,0.09,0.08,1.84,cWoodDark)
  B(-3.41,cz,1.44,0.09,0.84,0.07,cWoodDark)
  B(-3.41,cz,3.21,0.09,0.84,0.07,cWoodDark)
  B(-3.40,cz,1.51,0.06,0.055,1.70,cWoodMid)
  B(-3.40,cz,2.74,0.06,0.84,0.055,cWoodMid)
  B(-3.395,cz,2.12,0.03,0.84,0.036,cWoodMid)
  B(-3.59,cz,1.33,0.23,1.16,0.11,cSill,cornice)
  B(-3.62,cz,1.28,0.11,1.10,0.05,cSillShade,stone)
  B(-3.59,cz,3.28,0.22,1.20,0.14,cLintel,cornice)
  B(-3.61,cz,3.42,0.26,1.26,0.06,cLintelTop,cornice)
 }
 woodWinX(-1.56)
 woodWinX(1.56)

 // -x居中木门、门上亮窗、门楣与一个窄石踏步
 for(let s of duo)B(-3.41,s*0.48,0.22,0.10,0.08,3.06,cWoodDark)
 B(-3.41,0,3.20,0.10,0.88,0.08,cWoodDark)
 B(-3.41,0,2.66,0.10,0.88,0.07,cWoodDark)
 B(-3.36,0,2.73,0.04,0.88,0.47,cGlass,pane,0)
 B(-3.40,0,2.73,0.05,0.045,0.47,cWoodMid)
 B(-3.37,0,0.22,0.06,0.88,2.44,0x563e2e)
 B(-3.41,0,1.56,0.025,0.62,0.86,0x674b38)
 B(-3.41,0,0.44,0.025,0.62,0.84,0x674b38)
 B(-3.415,0,1.36,0.03,0.86,0.12,0x4d3729)
 B(-3.45,-0.32,1.24,0.035,0.035,0.22,0xbca474)
 B(-3.59,0,3.28,0.22,1.24,0.14,cLintel,cornice)
 B(-3.61,0,3.42,0.26,1.30,0.06,cLintelTop,cornice)
 B(-3.724,0,0,0.30,1.24,0.18,0xb3b5b0,stone)
 B(-3.734,0,0.18,0.32,1.28,0.04,0xc9cac5,cornice)

 // 青绿蓝金属小四坡屋顶（屋檐<=7.8x5.938，屋脊<=5.76，含咬口凸条与收棱）
 B(0,0,4.441,7.76,5.88,0.079,0x427c77,cornice)
 const rCols=[0x4c8c86,0x51918b,0x569690,0x5b9b95,0x60a09a,0x65a59f,0x69aaa4,0x6eafaa]
 for(let i=0;i<8;i++){
  B(0,0,4.52+i*0.1425,7.74-i*0.712,5.86-i*0.712,0.1425,rCols[i],roof)
 }
 // 正脊收棱与两端脊头（最高点5.75）
 B(0,0,5.66,2.24,0.24,0.065,0x76b8b0,roof)
 B(0,0,5.725,2.16,0.08,0.025,0x86c6be,roof)
 for(let s of duo)B(s*1.08,0,5.66,0.16,0.26,0.075,0x7ec0b8,roof)

 // 四条垂脊斜向收棱（仅沿y轴旋转，台阶状像素轮廓）
 for(let sx of duo)for(let sz of duo){
  const ang=-sx*sz*(PI/4)
  for(let j=0;j<6;j++){
   const u=j/5
   B(sx*(3.60-2.38*u),sz*(2.66-2.38*u),4.58+j*0.196,0.68,0.12,0.11,cHip,roof,0,ang)
  }
 }

 // 前后两坡纤细铁皮咬口凸条
 const zSeams=[[-2.70,2,1.78],[-1.80,3,0.88],[-0.90,4,0.10],[0,4,0.10],[0.90,4,0.10],[1.80,3,0.88],[2.70,2,1.78]]
 for(let sz of duo){
  for(const [sxPos,cnt,zStop] of zSeams){
   for(let k=0;k<cnt;k++){
    const zOut=2.92-k*0.712,zIn=Math.max(zStop,2.92-(k+1)*0.712)
    B(sxPos,sz*(zOut+zIn)*0.5,4.6425+k*0.285,0.045,zOut-zIn,0.195,cSeam,roof)
   }
  }
 }

 // 左右两坡纤细铁皮咬口凸条
 const xSeams=[[-1.05,3,2.02],[0,4,1.06],[1.05,3,2.02]]
 for(let sx of duo){
  for(const [szPos,cnt,xStop] of xSeams){
   for(let k=0;k<cnt;k++){
    const xOut=3.86-k*0.712,xIn=Math.max(xStop,3.86-(k+1)*0.712)
    B(sx*(xOut+xIn)*0.5,szPos,4.6425+k*0.285,xOut-xIn,0.045,0.195,cSeam,roof)
   }
  }
 }
}

// Above the alumni gate the trees frame the view across the avenue.
// Forks are in world space. Place the clumps on the tips, with open sky between the limbs.
function alumniPlane(x,z,h,r,variant,hue,spread,leanZ,wet=false){
 const growth=wet?null:crownRoot(x,z,r,hue)
 const bark=0x625142,light=0x786249,a=variant*1.665,d=Math.sign(x)
 const height=h*.314,w=h*.029,tx=x-.294*d,tz=z-.324*sin(a)
 const root=[x,z,1.25],fork=[tx,tz,height]
 function limb(v,t,g,c=bark){overheadBar(...v,...t,g,c)}
 function tuft(x,z,y,s,j,dir,top){
  const start=boxes.length
  const u=s*cos(dir),v=s*sin(dir),k=wet?64:65
  const t=hue+.035*sin(7.216*j+a)+.049*top
  let col=wet?0x488542:0xd4dec5
  if(wet&&variant===5)col=0x497038
  function spray(l,m,y0,b,q,g,f,rotation){
   B(x+u*l-v*m,z+v*l+u*m,y+y0*s,b*s,q*s,g*s,tint(col,(.889+top*.066)*f),k,t+.053*m,dir+rotation)
  }
  spray(0,0,-.19,1.592,1.448,.561,.997,.143)
  spray(.083,.109,.238,1.335,1.35,.534,1.123,.392)
  spray(.748,-.183,-.131,.942,.878,.582,1.064,.219)
  spray(.149,.736,-.314,1.102,.788,.491,.996,.168)
  spray(.196,-.649,-.071,.829,.817,.592,1.041,.714)
  spray(-.686,.178,-.092,.866,1.056,.523,1.073,.911)
  spray(-.014,-.135,.711,.887,.94,.295,1.171,.068)
  spray(1.062,.129,-.376,.613,.541,.513,.954,.486)
  if(j%3){
   spray(.537,.836,-.479,.54,.541,.319,.921,.639)
   spray(-.113,-.937,.265,.641,.573,.477,1.053,.194)
  }
  if(growth){
   twigFork(x,z,y,dir,s*.796,.054+s*.034,true)
   crownTips(growth,start,[x,z,y],s<1.142)
  }
 }
 B(x,z,.016,w*1.46,w*1.346,.309,0xb3ab92)
 B(x,z,.292,w*1.197,w*1.195,1.071,0xe3ddca)
 const joint=[x+.197*cos(a),z+.147*sin(a),height*.686]
 limb(root,joint,w,bark)
 limb(joint,fork,w*.923,0x635042)
 for(let j=0;j<6;j++){
  const b=j*2.47+a,rad=r*(j<4?.743:j<5?.552:.263),cx=cos(b)*rad,cz=sin(b)*rad
  const end=[tx+cx-d*spread*.512,tz+cz+leanZ,height+(h-height)*(.493+.069*j+.081*cos(2*j))]
  // This bough reaches over the return cornice above the south inscription.
  if(variant===4&&j===1){end[0]+=1.046;end[2]+=2.724}
  const knot=[(tx+end[0])*.5+.31*cos(a),(tz+end[1])*.5-.69*sin(a),height+(end[2]-height)*.526]
  limb(fork,knot,w*(.416+.047*(5-j)),j%3?bark:light)
  limb(knot,end,w*.296,bark)
  const s=r*(.294+.039*cos(j*2.5))
  tuft(...end,s,j,b,j/5)
  for(let side of duo){
   let dir=b+.996*side,extent=s*(side===1?.947:1.163)
   const tip=[end[0]+extent*cos(dir),end[1]+extent*sin(dir),end[2]+(side>0?.754:-.705)*s]
   limb(knot,tip,w*.177,0x524234)
   tuft(...tip,s*(side===1?.842:.778),j+side,dir,j/5)
  }
 }
 if(spread>2.049){
  // A long overhanging crown on the road side. Its two forks are visible from the lawn.
  let elbow=[tx-d*spread*.387,tz+leanZ*.594,h*.506],knee=[tx-d*spread*.70,tz+leanZ,h*.666]
  limb(fork,elbow,.298,0x554538)
  limb(elbow,knee,.252,0x4d3e35)
  for(let i=-1;i<=1;i++){
   let p=[knee[0]-d*spread*(.366+.139*i),knee[1]+i*2.133,h*(.69+.059*i)]
   let u=[.493*knee[0]+.507*p[0],.5*(knee[1]+p[1]),p[2]+.255+sin(i*1.116)*.147]
   limb(knee,u,.142,0x504135);limb(u,p,.095,0x614936)
   tuft(...p,.243*r,11-i,a+i*.97,i*.5+.5)
   tuft(...u,.218*r,6+i,a+i*.69,.441)
  }
 }
 treeCount++;if(wet)soft(x,z,r*1.325,r*1.134,.11,.865);soft(x,z,w*2.141,w*2.013,0,.817)
 busy.push([x,z,r*.574])
}
function alumniAvenue(){
 const restore=seed
 // The northern pair overhang the approach, the inner trees leave room for the guardhouse.
 for(let p of [
  [9.079,-116.684,17.334,5.867,0,.553,5.634,.634],
  [-10.323,-116.688,17.842,6.255,1,.273,4.688,.746,true],
  [13.814,-124.646,20.373,6.15,2,.587,12.683,2.678],
  [-14.167,-122.155,20.614,6.42,3,.386,7.139,1.047],
  [9.313,-102.446,14.107,5.824,4,.517,3.029,-.796],
  [15.262,-102.727,15.067,5.716,8,.41,2.461,.777,true],
  [-8.737,-96.638,14.467,5.277,5,.207,2.695,1.221,true],
  [7.663,-81.542,15.766,5.124,6,.268,2.619,1.64,true],
  [-8.237,-79.437,16.213,4.842,7,.209,3.173,.309,true]
 ])alumniPlane(...p)
 for(let [x,z,h,v] of [[-6.989,-97.413,16.872,.09],[-10.928,-97.02,14.218,.089],[-15.973,-98.669,13.044,.085],[10.223,-84.502,13.959,.139]]){
  cedarApproach(x,z,h,v)
  treeCount++;busy.push([x,z,1.741])
 }
 for(let [x,z,a] of [[8.114,-116.103,-.02],[-6.832,-116.36,-.04],[5.177,-94.192,-H],[-5.397,-86.726,H],[5.652,-75.715,-H]]){
  at(x,z,a,alumniLamp);lamps.push([x+1.86*sin(a),6.06,z+1.86*cos(a),7.443])
 }
 // Low profile guide case on the east lawn. Build its recess and the red title bar.
 at(13.473,-104.054,PI,()=>{
  const edge=0xdcd9ca
  B(0,0,.024,1.154,.683,.136,0xc7bba8,stone)
  B(0,0,.151,1.038,.375,2.419,edge)
  B(0,.155,.354,.891,.108,1.892,0x739a98)
  B(0,.188,2.258,1.049,.096,.242,0x97312c)
  B(0,.151,2.508,1.117,.392,.075,edge,6)
  for(let i=0;i<6;i++){
   B((i%3-1)*.235,.212,.399+.182*i,.184,.028,.376,i%3?0x799768:0x56805f)
   B(.1*sin(i*2.64),.217,.789+.217*i,.415,.022,.049,0xecd797)
  }
 })
 for(let s of duo){
  for(let i=0;i<5;i++){
   let x=s*(5.736+1.719*i),z=-117.88+.683*sin(i*1.751)
   if(i!==2)bush(x,z,1.561+.178*cos(i),i%2?0x568247:0x507836)
  }
  rect(13.36*s,-105.179,9.343,.278,'#dfba65')
 }
 for(let j=0;j<7;j++)rect((j-3)*2.262,-105.273,1.812,.222,'#edbf4b')
 for(let j=0;j<7;j++){
  let x=9.71+j*1.42
  rect(x,-104.49,1.523,1.821,'#91a34f',0,.23)
  B(x,-105.245,.001,1.409,.195,.176,0xbeb49b,stone)
  if(j!==2&&j!==3){
   B(x,-104.818,.093,1.422,.81,.222,0x477336,64)
   B(x-.064,-104.735,.306,1.418,.748,.175+.045*sin(3.957*j),0x56903e,64)
  }
 }
 seed=restore
}

// Thin trunks, whitewashed at the bottom, mark the edge of the grass on either side of the walk.
function clineCourt(){
 function lawnTree(x,z,i,h,r,big=false){
  const c=big?.557:.461,a=i*1.733,d=.27*(big?1.336:1)
  const growth=crownRoot(x,z,r,.546)
  const tx=x+.173*sin(a),tz=z+.213*cos(a)
  B(x,z,.019,d*1.618,d*1.496,.245,0x927e69)
  B(x,z,.229,d*1.095,d*1.066,1.157,0xe2decd)
  overheadBar(x,z,1.337,tx,tz,h*c,d,0x554439)
  for(let j=0;j<6;j++){
   let u=a+j*2.416,rank=j/5
   let x1=tx+cos(u)*r*(.72-rank*.27),z1=tz+sin(u)*r*.598
   let y1=h*(c+.116+.174*rank)
   let xm=(x1*.417+tx*.583),zm=z1*.539+tz*.461
   overheadBar(tx,tz,h*c-.273,xm,zm,y1-.55,d*.576,0x534335)
   overheadBar(xm,zm,y1-.55,x1,z1,y1,d*.364,0x615046)
   for(let k=0;k<3;k++){
    const R=r*(.477-.043*k),p=u-.974+k*1.645
    const cx=x1+cos(p)*r*.319,cz=z1+sin(p)*r*.262
    const y=y1+(k-1)*r*.302
    overheadBar(xm,zm,y1-.55,cx,cz,y,.076,0x584637)
    twigFork(cx,cz,y,p,R*.62,.054)
    const v=i%2?.396:.288
    B(cx,cz,y-.513*R,1.637*R,1.42*R,1.114*R,0xc9d0b4,65,v+.039*j,p)
    B(cx+.12*R,cz,y+.473*R,1.239*R,1.264*R,.767*R,0xe7eccc,65,v+.026*j,p+.44)
    B(cx-.317*R,cz+.378*R,y-.75*R,.987*R,.994*R,.561*R,0xb4b79f,65,v+.033*j,p+1.77)
    B(cx+.605*R,cz-.263*R,y-.146*R,1.04*R,.79*R,1.067*R,0xd9e3be,65,v+.026*j,p-1.41)
    if((k+j)%3)B(cx+.562*R,cz+.648*R,y-.488*R,.67*R,.57*R,.772*R,0xc8cdb7,65,v+.026*j,p-.12)
    for(let t of duo){
     let a=p+t*1.573
     let ux=cx+R*.924*cos(a),uz=cz+R*.957*sin(a),uy=y+(k-.713)*.689
     overheadBar(cx,cz,y,ux,uz,uy,.055,0x584338)
     B(ux,uz,uy-.132*R,.638*R,.579*R,.453*R,0xebf5dc,65,v+.038*j,p-.026)
     B(ux+.148*R,uz+.192*R,uy+.286*R,.45*R,.37*R,.354*R,0xe2ede0,65,v+.038*j,p+.437)
    }
   }
  }
  soft(x,z,d*3.351,d*3.289,.185,1.03)
  if(i===1||i===4){
   let d=Math.sign(x)
   for(let j=0;j<3;j++){
    let u=tx-d*(1.71+j*.416),v=tz-(.769+j*.478),y=h*(.869+.042*j)
    overheadBar(tx,tz,h*c+.014,u,v,y,.148,0x604634)
    for(let k=0;k<18;k++){
     let a=k*2.39+j*.483,rad=1.336+.781*cos(7.893*k)
     const h0=y+sin(a*.67)*1.329+.153*j
     B(u+rad*cos(a),v+sin(a)*rad,h0,1.631,1.324,1.437,0xd9dfb9,65,.446+.094*sin(k*5.271),a)
     B(u+1.443*rad*cos(a),v+sin(a)*rad*1.243,h0+.298,1.048,.925,.889,0xe5e6cc,65,.356+.079*cos(k*4.931),a+.37)
    }
   }
  }
  crownTips(growth)
  let [u,v]=dot(x,z);busy.push([u,v,r*.418]);treeCount++
 }
 // Trees along the grass follow the curb. The northernmost covers the outer stair.
 for(let p of [[-7.177,13.927,1,14.078,2.654],[-10.136,13.841,2,18.493,3.846],[-17.156,14.19,3,18.411,3.987,true],
    [7.171,14.399,4,14.81,2.718],[10.246,13.962,5,17.313,3.594],[16.639,12.943,6,17.447,4.39,true]]){
  lawnTree(...p)
 }
 for(let s of duo){
  for(let i=0;i<12;i++){
   let x=s*(2.143+i*1.315),z=11.267+2.701*(1-Math.exp(-i*.687))
   for(let j=0;j<2;j++){
    let a=x+.515*j
    if(abs(a-11.363)<1.06||abs(a-12.896)<1.054)continue
    B(a,z-.609+j*.433,.041,.922,.742,.326-.043*(i%2),j?0x88b83c:0x7bad32,64,.192,.14*sin(i*2.88))
   }
  }
  // The two sheared shrubs flank the pale entry.
  let x=s*3.662
  B(x,11.199,0,.153,.15,.624,0x524234)
  for(let j=0;j<5;j++){
   const w=[1.433,1.849,2.133,1.878,1.265][j]
   B(x,11.245,.312+j*.302,w,w*.797,.336,tint(0x397440,.89+.043*j),64,.135+.1*j,.038)
   B(x+.084,11.258,.327+j*.302,w*.917,w*.907,.313,tint(0x427940,.82+.049*j),64,.28+.081*j,.703)
   for(let q=0;q<13;q++){
    const a=.4591*q+.23*j,r=w*(.512+.062*sin(q*14.73))
    B(x+r*cos(a),11.246+r*.936*sin(a),.383+.283*j+.063*sin(2.6*q),.262,.291,.192+.071*cos(q*3.45),tint(0x416935,.822+.073*j+.185*sin(7.6*q)),64,.176,j*.81)
   }
  }
  soft(x,11.232,2.21,1.94,.234,.695)
  // Low curved curb built from angled, shallow stone segments.
  let u=s*2.092,v=11.052
  for(let j=1;j<=10;j++){
   const a=j/10*H
   let t=s*(2.092+2.812*(1-cos(a))),q=11.052+4.143*sin(a)
   stroke(u,v,t,q,.027,.144,.139,0x9fa195,stone,.036);u=t;v=q
  }
  stroke(u,v,16.826*s,v,.024,.156,.133,0xa4a898,stone)
  for(let j=0;j<32;j++){
   const x=4.958+.377*j
   if(abs(x-11.353)<.69||abs(x-7.209)<.27||s===1&&abs(x-12.856)<.924)continue
   for(let k=0;k<2;k++){
    let c=tint(0x80a337,.99+.061*sin(3.4*j)+.072*k)
    B(x*s,14.791-.567*k,.022,.427,.574,.344+.082*sin(2.62*j),c,64,.21,.122*sin(j*3.6))
   }
  }
 }
 at(12.87,12.561,-.061,geHallMemorial)
 // Irregular groundcover under the granite plinth, with a gap through the border.
 for(let j=0;j<181;j++){
  let a=2.398*j,r=sqrt(j/181),x=cos(a)*r*1.581,z=sin(a)*r*1.737
  if(abs(x)<.6&&abs(z)<.459)continue
  B(12.851+x,12.531+z,.023,.207+.08*cos(j*.76),.189+.037*sin(j*3.145),.064+.053*abs(sin(j*2.861)),tint(0x5b8a3d,.911+.243*sin(3.8*j)),64,.171,a)
 }
 // The bronze stands between window bays, next to a low, open shrub.
 for(let j=0;j<7;j++){
  const a=2.482*j,x=11.685+.786*cos(a),z=11.392+.526*sin(a),h=1.443+cos(j*.917)*.564
  overheadBar(11.699,11.344,.05,x,z,h,.049,0x61452c)
  for(let k=0;k<5;k++)B(x+.245*sin(k*2.43),z+.221*cos(k*2.84),h+.109*k,.487,.341,.202,tint(0x406233,.917+.091*k),64,.127,k*1.38)
 }
}

function geStairIvy(){
 // 葛堂外梯窗框常春藤：参照仰望实景，从右侧扶壁攀顶，先绕窗框再过窗分支与不规则垂蔓，顶部密覆三角形山花
 const winY=[1.55,5.67,9.79],winH=2.73
 const stemDark=0x4c472d,stemMid=0x5c602f,stemYoung=0x6f872c
 const colDeep=[0x466b20,0x507723,0x588226]
 const colMid=[0x66942a,0x72a12d,0x7dad31,0x6c9b2b]
 const colTip=[0x89b935,0x96c53b,0xa3cf43,0x8fc037]
 let used=0,idx=0

 function h01(k){
  const s=sin(k*12.9898+78.233)*43758.5453
  return s-floor(s)
 }

 // 枝条/须蔓连段：pts 为 [x, z, y] 点列
 function vine(pts,g0,g1,col){
  const n=pts.length-1
  for(let i=0;i<n;i++){
   if(used>=480)return
   const p=pts[i],q=pts[i+1],g=lerp(g0,g1,(i+.5)/n)
   overheadBar(p[0],p[1],p[2],q[0],q[1],q[2],g,col)
   // A run of small leaves follows each stem across the white spandrel.
   const count=ceil(hypot(q[2]-p[2],q[0]-p[0])/.164)
   for(let j=0;j<count;j++){
    let f=(j+.5)/count,dx=lerp(p[0],q[0],f),dy=lerp(p[2],q[2],f),dz=lerp(p[1],q[1],f)
    let l=h01(dx*9.155+dy*1.5),t=h01(dx*7.419+dy*23.145)
    if(dy<.28||l<(abs(dx)<1.82&&dz<.045?.72:.251))continue
    B(dx+.129*(l-.675),dz+.039,dy-.054,.074+.117*l,.081,.081+.092*t,colMid[floor(t*4)],67,t,.318*j)
   }
   used++
  }
 }

 function clearZ(x,yBot,yTop,w,zBase,inGlass){
  if(inGlass)return max(zBase,-.108)
  let zb=max(zBase,.016)
  const x0=x-w*.5,x1=x+w*.5,axMax=max(abs(x0),abs(x1))
  // 左右扶壁 x∈[±2.192,±2.538]，凸出至 z=.415
  if(yBot<15.34&&(x1>2.188&&x0<2.542||x0<-2.188&&x1>-2.542))zb=max(zb,.422)
  // 三段窗台（z=.286）与白色外窗框（z=.175）
  for(let i=0;i<3;i++){
   const yb=winY[i],yt=yb+winH
   if(x1>-2.04&&x0<2.04&&yBot<yb+.004&&yTop>yb-.162)zb=max(zb,.294)
   if(x1>-2.006&&x0<2.006&&yBot<yt+.162&&yTop>yb-.162){
    if(axMax>1.842||yBot<yb+.004||yTop>yt-.004)zb=max(zb,.184)
   }
  }
  return zb
 }

 // 单块偏黄绿叶簇
 function leafBox(x,zBase,yMid,w,d,h,tier,yaw=0,inGlass=false){
  if(used>=480)return
  idx++
  const pal=tier===0?colDeep:tier===1?colMid:colTip
  const col=pal[floor(h01(idx*1.73+tier*7.1)*pal.length)]
  const jz=((idx*29)%13)*.0024
  const jy=((idx*19)%11-5)*.0019
  const jd=((idx*17)%7-3)*.0018
  const dd=max(.045,d+jd),yy=yMid-h*.5+jy
  const rotPad=w*.5*abs(sin(yaw))
  const zb=clearZ(x,yy,yy+h,w,zBase,inGlass)
  B(x,zb+dd*.5+rotPad+jz,yy,w,dd,h,col,67,h01(idx*7.416+yy),yaw)
  used++
 }

 // ===== 1. 木质主藤、绕窗枝条与过窗垂蔓 =====
 // 右侧扶壁两股缠绕攀升主干（底至顶）
 vine([
  [2.32,.44,.04],[2.42,.45,1.65],[2.28,.45,3.45],[2.44,.45,5.35],
  [2.29,.45,7.25],[2.43,.45,9.15],[2.26,.45,11.10],[2.38,.45,13.05],
  [2.28,.44,14.55],[2.26,.44,15.36],[2.10,.14,15.46]
 ],.072,.038,stemDark)
 vine([
  [2.11,.22,.12],[2.14,.28,2.15],[2.08,.24,4.42],[2.13,.29,6.85],
  [2.09,.25,9.25],[2.14,.30,11.75],[2.10,.26,13.95],[2.02,.18,15.25]
 ],.054,.034,stemMid)
 // 右扶壁外侧缘攀藤
 vine([
  [2.58,.30,1.20],[2.62,.34,4.20],[2.59,.32,7.40],[2.63,.35,10.60],
  [2.58,.31,13.45],[2.58,.38,15.18]
 ],.044,.030,stemMid)

 // 一层窗台横蔓、右窗框与过窗分支
 vine([[2.14,.31,1.52],[1.15,.31,1.50],[.15,.31,1.51],[-.76,.30,1.52]],.042,.026,stemMid)
 vine([[1.94,.20,1.58],[1.92,.20,2.95],[1.95,.20,4.38]],.034,.026,stemMid)
 vine([[.68,.26,1.57],[.64,-.01,2.25],[.58,-.04,3.05],[.53,-.03,3.78],[.49,.20,4.26]],.032,.022,stemYoung)
 vine([[.55,-.03,3.42],[.06,-.04,3.50]],.022,.018,stemYoung)
 vine([[1.76,.06,2.05],[1.66,-.02,3.02],[1.78,.08,4.08]],.024,.018,stemYoung)
 vine([[-.62,.26,1.57],[-.58,.02,2.06]],.022,.018,stemYoung)

 // 一层窗顶与一二层窗间墙折线分枝（呼应仰望图斜向走藤）
 vine([[2.12,.21,4.42],[1.05,.20,4.40],[-.12,.20,4.43],[-1.12,.20,4.41],[-1.94,.20,4.44]],.042,.028,stemMid)
 vine([[-.18,.08,4.52],[-.76,.07,4.82],[-1.38,.08,5.16],[-1.98,.18,5.50]],.038,.028,stemMid)
 vine([[2.12,.14,5.16],[1.42,.07,4.74],[.88,.07,5.12],[.54,.12,5.42]],.034,.024,stemYoung)

 // 二层窗台横蔓与左侧窄槽攀藤
 vine([[2.12,.31,5.64],[.75,.31,5.62],[-.68,.31,5.63],[-2.02,.31,5.64]],.040,.028,stemMid)
 vine([
  [-2.06,.16,5.52],[-2.11,.14,7.15],[-2.08,.15,8.85],[-2.12,.16,10.55],
  [-2.08,.15,12.25],[-2.14,.18,13.95],[-2.14,.44,15.18]
 ],.034,.026,stemMid)

 // 二层过窗茎蔓与不规则垂蔓
 vine([[-.12,.25,5.69],[-.17,-.03,6.60],[-.21,-.04,7.55],[-.24,.20,8.38]],.028,.022,stemYoung)
 vine([[.90,.24,5.69],[.84,-.03,6.62],[.79,-.04,7.54],[.74,.20,8.38]],.028,.022,stemYoung)
 vine([[-1.12,.20,8.38],[-1.08,.04,7.52],[-1.03,.00,6.54]],.026,.018,stemYoung)
 vine([[.28,.20,8.38],[.33,.08,7.86],[.36,.04,7.26]],.024,.018,stemYoung)

 // 二三层窗间墙、三层窗台与三层垂蔓
 vine([[2.12,.16,8.62],[.72,.08,8.86],[-.68,.08,8.80],[-2.02,.16,8.64]],.038,.028,stemMid)
 vine([[2.12,.31,9.76],[.74,.31,9.74],[-.66,.31,9.75],[-2.00,.31,9.76]],.038,.028,stemMid)
 vine([[-.72,.20,12.50],[-.68,.07,11.65],[-.62,.02,10.72]],.026,.018,stemYoung)
 vine([[.06,.20,12.50],[.01,.09,11.46]],.024,.018,stemYoung)
 vine([[.86,.20,12.50],[.91,.03,11.35],[.95,-.02,10.06]],.026,.020,stemYoung)

 // 顶部实墙与三角形尖顶骨架分枝
 vine([[2.12,.14,13.15],[1.32,.07,14.35],[.64,.07,15.55],[.02,.08,16.58]],.042,.024,stemMid)
 vine([[-2.08,.14,13.25],[-1.30,.07,14.42],[-.62,.07,15.58],[-.02,.08,16.58]],.036,.024,stemMid)
 vine([[2.04,.08,13.90],[.04,.08,14.12],[-1.98,.08,13.86]],.034,.026,stemMid)

 // ===== 2. 右侧扶壁浓密攀爬叶带（底至顶） =====
 for(let i=0;i<26;i++){
  const t=i/25,y=.42+t*14.80,wave=sin(i*1.18)*.08
  const swell=t<.12?.68+t*2.6:.92+.24*sin(i*.77)
  const w=(.38+.14*h01(i*3.1))*swell,h=(.46+.16*h01(i*5.3))*(t<.1?.82:1.05)
  // 扶壁正面厚叶垫
  leafBox(2.36+wave,.425,y,w,.095+.03*h01(i*2.3),h,i%3===0?0:1,(h01(i*4.7)-.5)*.14)
  // 外层亮黄绿出挑叶簇
  if(i%3!==1){
   leafBox(2.38-wave*.7,.495+.035*h01(i*6.1),y+.07,w*.66,.085,h*.62,2,(h01(i*8.3)-.5)*.26)
  }
 }
 // 右扶壁内侧转角与墙缝叶簇（贴在 x<=2.184，自然过渡到窗框）
 for(let i=0;i<20;i++){
  const t=i/19,y=.88+t*14.22,w=.19+.05*h01(i*4.1),h=.42+.18*h01(i*3.7)
  const x=2.182-w*.5-.015*h01(i*6.7)
  leafBox(x,.19+.11*h01(i*2.9),y,w,.11+.04*h01(i*5.1),h,i%2?1:0)
 }
 // 右扶壁外侧缘立面叶簇（贴在 x>=2.546）
 for(let i=0;i<13;i++){
  const t=i/12,y=1.45+t*13.45,w=.16+.06*h01(i*5.7),h=.46+.18*h01(i*2.1)
  const x=2.548+w*.5+.012*h01(i*3.3)
  leafBox(x,.14+.14*h01(i*4.3),y,w,.10+.03*h01(i*7.1),h,i%3===2?2:1)
 }
 // 扶壁右侧横向探出短蔓（还原照片右下侧几段横爬绿枝）
 for(const [y,k] of [[4.58,0],[8.72,1],[12.58,2]]){
  leafBox(2.64,.22,y,.18,.09,.24,1,.12)
  leafBox(2.72,.12,y+.08+k*.02,.15,.08,.18,2,-.14)
 }

 // ===== 3. 一层窗与一二层窗间墙 =====
 // 一层窗台叶带（右侧浓、向左渐稀）
 const s1=[2.02,1.66,1.28,.90,.60,.26,-.08,-.42,-.64]
 for(let i=0;i<s1.length;i++){
  const x=s1[i],w=.26+.10*h01(i*4.3),h=.15+.08*h01(i*6.1)
  const onTop=i!==2&&i!==5
  leafBox(x,onTop?.18:.298,onTop?1.568+h*.5:1.54,w,.085,h,i%3===0?2:1,(h01(i*2.7)-.5)*.18)
 }
 leafBox(.65,.23,1.76,.28,.095,.24,2,.14)
 leafBox(-.60,.04,1.88,.16,.075,.22,2,-.16,true)
 // 一层右窗框与窗内右侧纤细攀蔓
 for(let i=0;i<7;i++){
  const y=1.82+i*.39,inside=i%2===1
  leafBox(inside?1.72:1.93,inside?.01:.19,y,.18,.075,.24,i%3===0?2:1,(h01(i*5.9)-.5)*.2,inside)
 }
 // 一层过窗主藤叶簇（偏右竖向轻盈攀爬，绝不盖满窗）
 for(let i=0;i<11;i++){
  const t=i/10,y=1.82+t*2.32,x=lerp(.65,.50,t)+sin(i*1.7)*.07
  leafBox(x,-.04+.03*h01(i*3.1),y,.17+.07*h01(i*7.3),.068,.16+.06*h01(i*2.9),i%2?2:1,(h01(i*4.1)-.5)*.24,true)
 }
 // 一层过窗向左短岔枝与右上侧小叶
 leafBox(.34,-.04,3.44,.18,.062,.14,2,.18,true)
 leafBox(.12,-.04,3.49,.14,.058,.12,1,-.15,true)
 leafBox(1.64,-.03,3.12,.16,.065,.18,2,.2,true)

 // 一层窗顶横带
 for(let i=0;i<8;i++){
  const x=lerp(-1.88,1.98,i/7),w=.42+.12*h01(i*3.7),h=.20+.07*h01(i*5.3)
  leafBox(x,.188,4.42+sin(i*1.3)*.04,w,.095,h,i%3===0?0:1)
  if(i%2===0||i===7)leafBox(x+.04,.245,4.46,w*.62,.08,h*.72,2,(h01(i*7.9)-.5)*.22)
 }
 // 一二层窗间墙左侧斜上弧带（还原照片醒目斜向藤带）
 for(let i=0;i<7;i++){
  const t=i/6,x=lerp(-.24,-1.88,t),y=lerp(4.56,5.44,t)+sin(t*3.14)*.08
  const w=.34+.10*h01(i*4.9),h=.25+.08*h01(i*3.3)
  leafBox(x,.03,y,w,.095,h,i%2?1:0)
  if(i<6)leafBox(x-.04,.105,y+.03,w*.68,.085,h*.68,2,(h01(i*6.3)-.5)*.24)
 }
 // 一二层窗间墙右侧折弯藤带与中段孤立叶团
 const sp12R=[
  [1.98,5.18,.38,.28,0],[1.66,4.90,.36,.26,1],[1.36,4.72,.34,.24,2],
  [1.08,4.92,.32,.24,1],[.80,5.20,.34,.24,1],[.52,5.38,.36,.22,2],
  [1.42,4.76,.24,.18,2],[1.88,5.12,.26,.20,2],
  [-.06,5.08,.44,.20,1],[.02,5.12,.26,.15,2],[-1.52,4.54,.34,.18,1],[.92,5.32,.28,.16,0]
 ]
 for(let i=0;i<sp12R.length;i++){
  const [x,y,w,h,tier]=sp12R[i]
  leafBox(x,tier===2?.105:.03,y,w,.085,h,tier,(h01(i*5.1)-.5)*.2)
 }
 // 左侧扶壁下段钩状爬藤（对应照片中左一小丛）
 leafBox(-2.07,.16,5.52,.20,.10,.30,1)
 leafBox(-2.10,.22,5.84,.18,.11,.32,2,.14)
 leafBox(-2.26,.425,5.66,.22,.085,.28,1)
 leafBox(-2.30,.48,5.94,.18,.075,.22,2,-.18)
 leafBox(-2.06,.14,6.22,.16,.09,.24,1)

 // ===== 4. 二层窗与左侧窄槽 =====
 // 二层窗台连续绿边
 for(let i=0;i<13;i++){
  const t=i/12,x=lerp(-1.94,2.04,t),w=.30+.08*h01(i*3.9),h=.16+.07*h01(i*6.7)
  const onTop=i%3!==1
  leafBox(x,onTop?.18:.298,onTop?5.688+h*.5:5.65,w,.085,h,i%3===0?2:i%2?1:0,(h01(i*2.3)-.5)*.16)
 }
 // 二层左右窗框附着叶簇
 for(let s of duo){
  for(let i=0;i<5;i++){
   const y=6.02+i*.52
   leafBox(s*(1.92+.04*h01(i*4.1+s)),.188,y,.20,.082,.28,i%2?2:1,(h01(i*5.3+s)-.5)*.18)
  }
 }
 // 二层过窗茎蔓 A（中左贯通）
 for(let i=0;i<8;i++){
  const t=i/7,y=5.92+t*2.26,x=lerp(-.14,-.24,t)+sin(i*2.1)*.06
  leafBox(x,-.03+.03*h01(i*2.7),y,.17+.06*h01(i*4.9),.068,.17+.05*h01(i*6.1),i%2?2:1,(h01(i*3.7)-.5)*.25,true)
 }
 // 二层过窗茎蔓 B（右三分之一贯通）
 for(let i=0;i<7;i++){
  const t=i/6,y=5.96+t*2.20,x=lerp(.89,.74,t)+sin(i*1.8)*.06
  leafBox(x,-.03+.03*h01(i*5.1),y,.16+.06*h01(i*3.3),.065,.17+.05*h01(i*7.1),i%2?1:2,(h01(i*4.3)-.5)*.24,true)
 }
 // 二层左偏垂蔓 C（由窗顶向下渐细垂落）
 for(let i=0;i<5;i++){
  const t=i/4,y=lerp(8.22,6.62,t),x=lerp(-1.12,-1.04,t)+sin(i*1.9)*.04
  leafBox(x,lerp(.12,.01,t),y,lerp(.20,.11,t),.065,lerp(.22,.13,t),i%2?2:1,(h01(i*6.9)-.5)*.24,true)
 }
 // 二层中右不规则短垂梢 D
 for(let i=0;i<4;i++){
  const t=i/3,y=lerp(8.24,7.30,t),x=lerp(.28,.36,t)
  leafBox(x,lerp(.13,.04,t),y,lerp(.18,.11,t),.062,lerp(.20,.12,t),2,(h01(i*8.1)-.5)*.26,true)
 }
 // 左侧扶壁内槽稀疏攀爬小丛（呼应照片中左零星爬蔓）
 const leftWisps=[
  [-2.08,6.78,.18,.26,1],[-2.09,7.48,.19,.30,2],[-2.11,8.12,.17,.28,1],
  [-2.08,8.98,.20,.32,1],[-2.10,9.62,.18,.28,2],[-2.09,10.45,.19,.30,1],
  [-2.11,11.22,.18,.28,2],[-2.08,11.98,.20,.34,1],[-2.26,10.75,.18,.24,2]
 ]
 for(let i=0;i<leftWisps.length;i++){
  const [x,y,w,h,tier]=leftWisps[i]
  leafBox(x,x<-2.19?.425:.15,y,w,.09,h,tier,(h01(i*4.7)-.5)*.18)
 }

 // ===== 5. 二三层窗间墙与三层窗 =====
 // 二三层窗间墙浓密横带（留一处小墙隙更自然）
 for(let i=0;i<11;i++){
  const t=i/10,x=lerp(-1.98,2.04,t),y=9.05+sin(i*1.6)*.14
  if(i===4)continue // 留少量浅墙透出
  leafBox(x,.03,y,.46+.10*h01(i*3.1),.095,.54+.14*h01(i*4.3),0)
 }
 leafBox(-.16,.03,8.64,.42,.09,.30,0)
 for(let i=0;i<15;i++){
  const t=i/14,x=lerp(-1.96,2.02,t),y=8.54+(i%3)*.44+sin(i*2.3)*.06
  const tier=i%3===0?2:1
  leafBox(x,tier===2?.145:.085,y,.30+.10*h01(i*5.7),.09,.28+.08*h01(i*6.3),tier,(h01(i*2.9)-.5)*.22)
 }
 // 三层窗台叶带
 for(let i=0;i<11;i++){
  const t=i/10,x=lerp(-1.94,2.02,t),w=.34+.09*h01(i*4.1),h=.18+.08*h01(i*5.9)
  const onTop=i%3!==2
  leafBox(x,onTop?.18:.298,onTop?9.808+h*.5:9.76,w,.09,h,i%2?2:1,(h01(i*3.7)-.5)*.18)
 }
 // 三层左右窗框（较二层更丰茂）
 for(let s of duo){
  for(let i=0;i<5;i++){
   const y=10.12+i*.52,w=.24+.06*h01(i*3.3+s)
   leafBox(s*(1.88+.05*h01(i*2.1+s)),.19,y,w,.095,.34,i%2?2:1,(h01(i*4.9+s)-.5)*.2)
  }
 }
 // 三层窗顶不规则垂帘（高低错落悬垂在窗上框前方，避免穿插上框）
 for(let i=0;i<11;i++){
  const t=i/10,x=lerp(-1.82,1.84,t)
  const drop=.16+.36*h01(i*7.3+1.4),y=12.50-drop*.5
  leafBox(x,.188+(i%2)*.032,y,.26+.08*h01(i*3.9),.095,.24+drop*.65,i%3===0?1:2,(h01(i*6.1)-.5)*.24)
 }
 // 三层三股过窗/垂下细蔓
 for(let i=0;i<5;i++){
  const t=i/4,y=lerp(12.22,10.76,t),x=lerp(-.72,-.63,t)+sin(i*1.7)*.04
  leafBox(x,lerp(.10,.02,t),y,lerp(.19,.11,t),.065,lerp(.20,.13,t),i%2?2:1,(h01(i*5.3)-.5)*.24,true)
 }
 for(let i=0;i<3;i++){
  const t=i/2,y=lerp(12.20,11.46,t),x=lerp(.06,.01,t)
  leafBox(x,lerp(.12,.06,t),y,lerp(.18,.11,t),.062,lerp(.18,.12,t),2,(h01(i*7.7)-.5)*.22,true)
 }
 for(let i=0;i<6;i++){
  const t=i/5,y=lerp(12.24,10.12,t),x=lerp(.86,.95,t)+sin(i*1.9)*.05
  leafBox(x,lerp(.09,-.02,t),y,lerp(.20,.12,t),.068,lerp(.20,.13,t),i%2?1:2,(h01(i*4.1)-.5)*.24,true)
 }

 // ===== 6. 顶部实墙浓密叶毯与三角形尖顶（y=12.65..16.69） =====
 // 顶部实墙底层暗绿叶毯（3行×7列错缝全覆盖）
 for(let r=0;r<3;r++){
  const y=13.06+r*.90
  for(let c=0;c<7;c++){
   const x=lerp(-1.90,1.90,c/6)+(r%2?.08:-.08)
   leafBox(x,.028,y,.66+.12*h01(r*11+c*3.7),.095,.72+.16*h01(r*7+c*5.1),0)
  }
 }
 // 顶部实墙中层饱满黄绿叶丛（4行×5列）
 for(let r=0;r<4;r++){
  const y=12.88+r*.76
  for(let c=0;c<5;c++){
   const x=lerp(-1.82,1.82,c/4)+(r%2?.14:-.14)
   leafBox(x,.092,y,.46+.12*h01(r*9+c*4.3),.105,.46+.12*h01(r*5+c*6.7),1,(h01(r*13+c*2.9)-.5)*.16)
  }
 }
 // 顶部实墙表层嫩黄绿高光簇（14簇立体起伏）
 for(let i=0;i<14;i++){
  const x=lerp(-1.88,1.92,i/13)+sin(i*2.4)*.08
  const y=12.86+((i*5)%7)*.38+.08*h01(i*4.1)
  leafBox(x,.155+.03*h01(i*3.7),y,.28+.10*h01(i*6.1),.095,.26+.08*h01(i*8.3),2,(h01(i*9.7)-.5)*.28)
 }
 // 顶部左上扶壁溢覆叶丛
 for(let i=0;i<7;i++){
  const t=i/6,y=13.65+t*1.66,front=i>=2
  const x=front?-2.28-.14*h01(i*3.7):-2.08
  leafBox(x,front?.426:.18,y,front?.34:.20,.10,.34+.08*h01(i*5.1),i%2?2:1,(h01(i*4.3)-.5)*.2)
 }

 // 顶部三角形尖顶（y=15.33 升至顶点 y=16.69，严格随三角斜边收窄不悬空）
 const gableRows=[
  [15.44,1.76,6,4,.56,.38],
  [15.74,1.28,5,3,.52,.36],
  [16.04,.80,4,3,.46,.34],
  [16.32,.38,3,2,.38,.32]
 ]
 for(let r=0;r<gableRows.length;r++){
  const [y,halfX,nBase,nTop,wBase,hBase]=gableRows[r]
  for(let i=0;i<nBase;i++){
   const x=nBase>1?lerp(-halfX,halfX,i/(nBase-1)):0
   leafBox(x,.032,y,wBase+.06*h01(r*11+i*3.1),.095,hBase+.05*h01(r*7+i*5.3),r<2&&i%2===0?0:1)
  }
  for(let i=0;i<nTop;i++){
   const x=nTop>1?lerp(-halfX*.84,halfX*.84,i/(nTop-1)):0
   leafBox(x,.128+.03*h01(r*5+i*4.7),y+.04,wBase*.62,.095,hBase*.66,2,(h01(r*9+i*6.1)-.5)*.24)
  }
 }

 leafBox(-.12,.035,16.52,.28,.095,.24,1)
 leafBox(.12,.035,16.52,.28,.095,.24,1)
 leafBox(0,.095,16.62,.32,.105,.22,2,.08)
 leafBox(0,.155,16.68,.20,.085,.16,2,-.14)
}

// 葛堂门前的铜像和花岗岩座。
function geHallMemorial(){

 cover(0,0,1.12,.84)

 // 花岗岩与铭牌配色
 const granBase=0xbab6ae,granMid=0xb2aea6,granLight=0xc8c4bc,granDark=0x9a968e,granTop=0xc3bfb7
 const plaqueEdge=0x2a2520,plaqueBlack=0x191817,plaqueGold=0xb8964e

 // 古铜胸像分明暗色阶（深影、暗铜、基铜、中亮、高光、擦亮、肩部绿锈、镜框）
 const bronzeDeep=0x221d1a,bronzeDark=0x332c26,bronzeBase=0x443b33
 const bronzeMid=0x564c42,bronzeHi=0x6a5e51,bronzeBright=0x7f7161
 const bronzePatina=0x545347,bronzeRim=0x6f6556

 B(0,0,0,1.11,.83,.145,granMid,stone)
 B(0,0,.145,1.07,.79,.02,granLight,cornice)
 B(0,0,.165,.94,.68,.125,granBase,stone)
 B(0,0,.29,.90,.64,.02,granLight,cornice)
 B(0,0,.31,.76,.52,.015,granDark,stone)
 B(0,0,.325,.78,.54,1.325,granBase,stone)
 B(0,0,1.65,.75,.51,.022,granLight,cornice)
 B(0,0,1.672,.69,.45,.014,granDark,stone)
 B(0,0,1.686,.71,.47,.054,granTop,cornice)

 B(0,.281,1.112,.544,.022,.38,plaqueEdge)
 B(0,.297,1.136,.496,.01,.332,plaqueBlack)
 B(0,.301,1.468,.532,.018,.018,plaqueGold,cornice)
 B(0,.301,1.118,.532,.018,.018,plaqueGold,cornice)
 for(let s of duo)B(s*.257,.301,1.136,.018,.018,.332,plaqueGold,cornice)
 lettering(0,.313,1.362,'葛赉恩',.267,.081,0xd5ad6f,false,false,true)
 lettering(0,.313,1.267,'JOHN W. CLINE',.391,.033,0xb49561)
 B(0,.307,1.202,.197,.009,.009,0x745b39)

 B(0,-.015,1.74,.58,.31,.055,bronzeDark)
 B(0,-.015,1.795,.68,.32,.06,bronzeBase)
 B(0,-.015,1.855,.76,.32,.075,bronzeBase)
 B(0,-.02,1.93,.70,.29,.075,bronzeBase)
 B(0,-.025,2.005,.54,.25,.07,bronzeMid)
 B(0,-.0075,2.075,.196,.195,.05,bronzeDark)

 for(let s of duo){
  B(s*.39,-.02,1.81,.10,.24,.045,bronzeDark)
  B(s*.435,-.022,1.855,.11,.25,.075,bronzeBase)
  B(s*.51,-.025,1.88,.04,.19,.085,bronzeDark)
  B(s*.415,-.022,1.93,.13,.22,.075,bronzePatina,cornice)
  B(s*.345,-.024,2.005,.15,.196,.04,bronzePatina,cornice)
  B(s*.305,-.026,2.045,.07,.18,.03,bronzeMid,cornice)
  B(s*.194,-.025,2.075,.092,.16,.037,bronzeMid,cornice)
 }

 for(let s of duo){
  B(s*.136,.164,1.74,.22,.048,.055,bronzeDark)
  B(s*.178,.1725,1.795,.26,.055,.06,bronzeBase)
  B(s*.211,.1735,1.855,.27,.057,.075,bronzeMid)
  B(s*.206,.1535,1.93,.22,.057,.075,bronzePatina)
  B(s*.173,.126,2.005,.15,.052,.07,bronzeMid)
 }

 B(0,.1585,1.795,.096,.027,.06,bronzeDark)
 B(0,.1605,1.855,.152,.031,.075,bronzeDark)
 B(0,.1435,1.93,.192,.037,.075,bronzeBase)
 B(0,.122,2.005,.196,.044,.07,bronzeBase)

 B(0,.162,1.755,.044,.044,.04,bronzeBase)
 B(0,.186,1.795,.056,.028,.06,bronzeMid)
 B(0,.19,1.855,.06,.028,.075,bronzeMid)
 B(0,.178,1.93,.048,.032,.075,bronzeMid)
 B(0,.165,2.005,.044,.042,.07,bronzeHi)

 for(let s of duo){
  B(s*.057,.162,2.035,.062,.036,.04,bronzeHi)
  B(s*.072,.123,2.075,.048,.066,.06,bronzeMid)
 }

 for(let s of duo){
  B(s*.049,.20,1.745,.046,.024,.05,bronzeMid)
  B(s*.079,.212,1.795,.062,.024,.06,bronzeHi)
  B(s*.114,.214,1.855,.076,.024,.075,bronzeHi)
  B(s*.134,.195,1.93,.076,.026,.075,bronzeHi)
  B(s*.127,.166,2.005,.058,.028,.07,bronzeMid)
  B(s*.123,.005,2.075,.05,.22,.08,bronzeBase)
 }
 B(0,-.125,2.075,.24,.04,.087,bronzeBase,cornice)

 B(0,-.1885,1.795,.48,.027,.06,bronzeDark)
 for(let s of duo){
  B(s*.175,-.1915,1.855,.24,.033,.075,bronzeBase)
  B(s*.165,-.1815,1.93,.22,.033,.075,bronzeBase)
 }
 B(0,-.1845,1.855,.11,.019,.075,bronzeDeep)
 B(0,-.168,2.005,.42,.036,.07,bronzeBase,cornice)

 B(0,.005,2.125,.176,.17,.127,bronzeBase)
 B(0,.104,2.125,.092,.028,.087,bronzeDark)
 B(0,.112,2.212,.108,.044,.012,bronzeDeep)
 for(let s of duo)B(s*.093,.015,2.135,.01,.08,.113,bronzeDark)
 B(0,-.092,2.162,.148,.024,.123,bronzeDark)

 B(0,-.004,2.31,.246,.264,.25,bronzeBase)
 B(0,.038,2.252,.194,.18,.058,bronzeBase)
 B(0,.109,2.224,.116,.038,.028,bronzeDark)
 B(0,.145,2.226,.08,.034,.038,bronzeMid)
 for(let s of duo)B(s*.1075,.045,2.256,.021,.12,.054,bronzeDark)
 B(0,-.085,2.285,.16,.066,.025,bronzeDeep)
 B(0,-.15,2.31,.196,.028,.105,bronzeDark)
 B(0,-.154,2.415,.222,.036,.145,bronzeDark)

 B(0,.142,2.264,.116,.028,.076,bronzeBase)
 B(0,.161,2.264,.068,.01,.016,bronzeDeep)
 B(0,.163,2.28,.066,.014,.015,bronzeMid)
 B(0,.161,2.295,.084,.01,.01,bronzeDeep)
 B(0,.163,2.305,.074,.014,.015,bronzeBase)
 B(0,.16,2.32,.042,.008,.02,bronzeDark)
 for(let s of duo){
  B(s*.087,.139,2.28,.058,.022,.06,bronzeDark)
  B(s*.081,.143,2.34,.078,.03,.064,bronzeMid)
  B(s*.084,.164,2.374,.06,.012,.026,bronzeHi)
 }

 B(0,.154,2.404,.032,.052,.048,bronzeMid)
 B(0,.161,2.352,.034,.066,.052,bronzeHi)
 B(0,.199,2.354,.028,.01,.024,bronzeBright)
 for(let s of duo)B(s*.025,.154,2.352,.016,.052,.022,bronzeMid)
 B(0,.159,2.34,.052,.062,.012,bronzeDeep)

 for(let s of duo){
  B(s*.061,.138,2.404,.074,.02,.048,bronzeDeep)
  B(s*.06,.153,2.418,.04,.01,.018,bronzeBase)
  B(s*.1105,.142,2.404,.025,.028,.048,bronzeBase)
 }
 B(0,.15,2.452,.048,.044,.022,bronzeMid)
 for(let s of duo)B(s*.065,.152,2.452,.082,.048,.022,bronzeHi)
 B(0,.145,2.474,.22,.034,.086,bronzeMid)
 B(0,.166,2.496,.168,.008,.04,bronzeHi)

 B(0,.184,2.43,.056,.008,.007,bronzeRim)
 for(let s of duo){
  B(s*.061,.184,2.442,.066,.008,.007,bronzeRim)
  B(s*.061,.184,2.404,.066,.008,.007,bronzeRim)
  B(s*.0315,.184,2.411,.007,.008,.031,bronzeRim)
  B(s*.0905,.184,2.411,.007,.008,.031,bronzeRim)
  B(s*.1155,.176,2.432,.043,.008,.008,bronzeRim)
  B(s*.133,.099,2.432,.008,.146,.008,bronzeRim)
 }

 for(let s of duo){
  B(s*.137,.002,2.352,.028,.048,.092,bronzeMid)
  B(s*.154,.008,2.368,.006,.026,.052,bronzeDeep)
  B(s*.134,.008,2.336,.022,.032,.016,bronzeBase)
 }

 for(let s of duo){
  B(s*.135,-.015,2.444,.024,.22,.116,bronzeDark)
  B(s*.132,.068,2.382,.018,.046,.048,bronzeDeep)
 }
 B(0,-.01,2.56,.27,.284,.056,bronzeDark)
 B(-.034,.152,2.56,.192,.04,.056,bronzeMid)
 B(-.031,.176,2.576,.118,.008,.028,bronzeBright)
 B(.097,.147,2.56,.07,.03,.048,bronzeDark)
 B(-.098,-.015,2.616,.04,.21,.024,bronzeDark,cornice)
 B(-.071,-.01,2.616,.014,.195,.014,bronzeDeep)
 B(.026,-.014,2.616,.18,.232,.03,bronzeMid,cornice)
 B(.014,-.008,2.646,.14,.172,.014,bronzeHi,cornice)
 B(0,-.163,2.56,.224,.022,.052,bronzeBase)
 B(0,-.168,2.338,.172,.008,.077,bronzeDeep)
}

// 窗外是成片树荫，自行车沿着院边放，树下的空隙连向崇远楼。
function westHallGarden(){
 let s=seed
 seed=3637971382
 rect(-87.733,-133.846,22.412,40.32,'#91a961',0,1.144)
 rect(-87.713,-133.847,21.943,3.254,'#c4bcac',0,.378)
 rect(-87.625,-149.274,21.966,4.355,'#bebbb0',0,.213)
 rect(-89.284,-120.926,2.54,14.481,'#c1baac',0,.448)
 rect(-95.919,-120.126,8.568,2.46,'#c1baac',0,.396)
 for(let z of [-147.014,-135.618,-132.086,-115.023]){
  for(let x of [-93.624,-82.51])B(x,z,.005,8.789,.157,.157,0xa9a796,stone)
 }
 for(let [x,z,h,p] of [[-91.254,-143.44,12.873,.263],[-83.349,-140.84,11.243,.183],[-79.443,-146.676,9.146,.838],[-81.201,-129.525,9.668,.134],[-83.57,-120.213,12.477,.224],[-94.03,-116.334,10.625,.081],[-79.412,-115.721,9.816,.733]]){
  tree(x,z,h,p,{trunk:.672,crown:1.051})
  bush(x+1.33,z+.789,1.156,0x55743d)
  bush(x-1.083,z-.613,1.557,0x68873e)
 }
 for(let k=0;k<7;k++){
  parkedCycle(-93.656+1.422*k,-149.541,k*.062-.183,[0x485769,0xac5d36,0x395850,0x434442][k%4],k%3===1)
 }
 for(let z of [-123.62,-143.051])at(-89.137,z,0,()=>{
  for(let x of duo)B(x*.788,0,.051,.189,.625,.48,0xb3ab9d,stone)
  for(let j=-2;j<=2;j++)B(0,j*.155,.53,2.45,.127,.086,j%2?0x895231:0x925c36)
 })
 // 挡在门房后的几株桧柏不高过山墙。长枝斜着向上收尖。
 for(let [x,z,h] of [[-112.125,-117.963,6.075],[-110.159,-119.667,9.088],[-107.991,-117.566,7.031],[-108.447,-121.752,6.92]]){
  at(x,z,0,()=>{
   cover(0,0,1.075,1.018)
   B(0,0,.013,.309,.33,h*.834,0x584436)
   for(let i=0;i<6;i++){
    let a=i*2.11+x,u=cos(a),v=sin(a),r=h*(.165-.017*i),y=h*(.251+.114*i)
    overheadBar(0,0,y*.771,u*r,v*r,y+h*.162,.113,0x584635)
    B(u*r*.764,v*r*.764,y,r*1.33,r*1.227,h*.21,i%2?0x345834:0x345536,64,.31,a)
    B(u*r,v*r,y+.175*h,r*.887,r*.862,h*.116,0x526b38,64,.39,a+.09)
    B(u*r*1.055,v*r*1.055,y+.269*h,r*.519,r*.597,h*.064,0x54753e,64,.39,a+.182)
   }
   B(0,0,h*.171,h*.191,h*.2,h*.517,0x2e5230,64,.25)
   B(0,0,h*.635,h*.147,h*.148,h*.277,0x3f6836,64,.24)
   B(0,0,h*.862,h*.078,h*.083,h*.15,0x55793b,64,.27)
   soft(0,0,2.871,2.832,0,1.138)
  })
 }
 hedge(-112.284,-116.514,-106.32,-116.514,1.06,.836,0x4f713b)
 // 沿东吴路的高树从路肩探到门顶，透出西门内侧的出口牌。
 shiziAvenuePlane(-104.733,-115.036,14.713,.236,-.13)
 shiziAvenuePlane(-85.875,-115.687,13.226,.427,-.047)
 seed=s
}

// 从校内往外看，灰杆在路南，街角有路灯。电缆从树冠下垂到檐角。
function westStreetFurniture(){
 const old=seed
 seed=8914565
 function pole(x,z,h,a){
  at(x,z,a,()=>{
   cover(0,0,.432,.437)
   B(0,0,0,.446,.444,1.369,0x9e9a8d,stone)
   B(0,0,1.354,.32,.321,h-1.337,0x8c8d87,stone)
   for(let y of [1.2,1.672,3.334,h*.615,h-.511])B(0,0,y,.361,.365,.068,0x4e5152)
   B(0,.205,1.769,.245,.083,.461,0xdecec0)
   B(0,.235,2.126,.239,.036,.062,0x354350)
   for(let m of duo){
    let y=h-.814+.652*m
    B(0,.221,y,1.682,.116,.117,0x4d5353)
    overheadBar(0,.192,y-1.052,m*.753,.184,y,.041,0x535451)
    for(let k of duo){
     B(.611*k,.221,y+.055,.094,.094,.246,0x4e5450)
     for(let j=0;j<3;j++)B(.611*k,.22,y+.11+.068*j,.152,.153,.049,0xbbbca9)
    }
   }
  })
 }
 function cable(a,b,drop){
  let p=a
  for(let j=1;j<=7;j++){
   let t=j/7,pt=[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)-4*t*(1-t)*drop]
   overheadBar(...p,...pt,.032,0x373d3f)
   p=pt
  }
 }
 // 门外南侧粉墙、树穴、旧排屋转角。
 pole(-126.745,-103.12,9.261,PI)
 pole(-137.121,-116.366,9.927,H)
 for(let i of duo){
  cable([-126.745+i*.59,-103.331,9.353],[-136.903,-116.366+i*.61,10.068],1.071)
  cable([-126.745+i*.59,-103.331,8.047],[-111.235,-100.498+i*.366,8.224],1.398)
  B(-111.228,-100.498+i*.366,8.168,.19,.156,.128,0x413b34)
  cable([-136.903,-116.366+i*.61,8.719],[-157.189,-116.291+i*.726,9.295],1.434)
 }
 pole(-157.41,-116.291,9.185,H)
 // 小黑黄桩分开两边闸机的等待区和正门，留下贯通的车道。
 for(let z of [-113.378,-106.632,-104.558])at(-122.687,z,0,()=>{
  B(0,0,0,.248,.248,.081,0x373537)
  for(let i=0;i<6;i++)B(0,0,.074+i*.126,.138,.138,.129,i%2?0x38393b:0xf8c340,6)
  B(0,0,.814,.158,.16,.063,0x353537,6)
 })
 // 东吴路这端的检修盖和两小段重新补过的路面。
 for(let [x,z,w] of [[-141.99,-106.965,1.04],[-122.84,-111.74,.784],[-109.944,-112.35,.65],[-118.447,-110.225,.759]]){
  for(let j=0;j<3;j++)B(x,z,.006+j*.002,w*.546,w,.024,0x686660,6,0,j*PI/3)
  for(let j=-2;j<=2;j++)B(x+.113*j,z,.032,.052,.463,.012,0x888783)
 }
 // 朝北的小门两旁有展开的车篷、提篮和几辆停靠的单车。人行道随门洞留白。
 parkedCycle(-131.995,-117.171,-.125,0x6c4255)
 parkedCycle(-137.321,-117.381,-.109,0x4a4f49)
 parkedCycle(-119.892,-102.266,.031,0x516f75,true)
 parkedCycle(-110.726,-115.447,.264,0x416849,true)
 for(let [x,z] of [[-136.53,-102.991],[-137.84,-117.222],[-102.572,-105.123]]){
  rect(x,z,1.012,1.424,'#aba89c',0,.035)
  for(let j=-2;j<=2;j++)rect(x+j*.178,z,.043,1.261,'#8d8c82')
 }
 // 交通银行旁的横墙贴到柱脚，压顶和潮斑与街外的矮墙区分开。
 B(-112.826,-102.587,.035,2.856,.11,.33,0x84806e,stone)
 B(-113.74,-102.666,.327,.866,.039,.309,0xaca798,stone)
 // 门房窗边的银色风扇和黑框支架。
 at(-117.689,-120.587,-H,()=>{
  for(let t of duo){
   B(t*.329,0,0,.056,.544,.073,0x303135)
   B(t*.317,0,.022,.049,.048,.832,0x373b3d)
  }
  B(0,0,.518,.804,.491,.913,0xb6b3a8,6)
  B(0,.248,.616,.675,.083,.686,0x2a3031)
  for(let j=0;j<8;j++)B(0,.29,.631+j*.082,.674,.041,.023,0x989895)
  B(0,.049,1.429,.81,.492,.047,0xd4d1bc,6)
 })
 seed=old
}

// 清荫路南口。敬贤堂外一列高而窄的落叶乔木，路西旧屋檐下让出一段人行道。
function westLanePlanting(){
 const seed0=seed
 seed=72330271
 function narrowTree(x,z,h,u,w,s){
  at(x,z,0,()=>{
   const growth=crownRoot(0,0,w*.57,.592)
   cover(0,0,1.173,1.394)
   let trunk=.024*h,base=[0,0,.317],lean=cos(x+z)*.27
   B(0,0,.012,1.035,1.263,.125,0x675742,stone)
   for(let t of duo){
    B(.549*t,0,.017,.113,1.428,.163,0xa39e8f,stone)
    B(0,.681*t,.018,1.059,.103,.174,0xb3ad9e,stone)
   }
   B(0,0,.126,trunk*1.322,trunk*1.238,.378,0x796759)
   overheadBar(...base,lean,.099,3.457,trunk,0x695547)
   overheadBar(lean,.099,3.391,lean*.6,.191,h*.68,trunk*.715,0x5f5041)
   overheadBar(lean*.6,.191,h*.635,0,0,h*.922,trunk*.455,0x685340)
   const r=w*.5
   for(let j=0;j<14;j++){
    let a=s+j*2.387,b=j/14
    let f=h*(.309+.665*b),q=r*(.861+.18*sin(z+3*j))*(1-b*b*.884)
    let v=sin(a)*q,p=cos(a)*q
    overheadBar(lean*(1-b),.119,f-1.023,p*.71,v*.74,f+.831,.131-b*.073,0x706050)
    B(p*.597,v*.673,f-.69,q*1.03,q*1.051,h*.147,0xd6dfc9,65,u+.049*sin(a+2),a)
    B(p,v,f+.031,q*.835,q*.81,h*.096,0xe9ecd4,65,u+.036*cos(a),a+.231)
    B(p*.767,v*.714,f+h*.073,q*.871,q*.891,h*.079,0xf0f2df,65,u+.026*sin(a+1),a+.447)
    if(j<9){
     B(p*1.224,v*1.166,f-.402,q*.377,q*.531,h*.055,0xc8d9bd,65,u+.071,a*1.17)
     B(p*1.063,v*1.113,f+.118,q*.637,q*.614,h*.057,0xe7ebcd,65,u+.083,a+.367)
    }
   }
   B(.041,.12,h*.926,w*.154,w*.16,h*.094,0xeaeedc,65,u+.052)
   crownTips(growth)
  })
 }
 for(let [x,z,h,u,w] of [[-122.687,-128.467,16.21,.253,4.346],[-122.537,-135.163,14.152,.318,4.13],[-122.726,-142.429,15.472,.247,4.18],[-122.419,-149.5,13.731,.381,4.36],[-133.847,-140.517,11.312,.344,4.11],[-133.451,-152.043,12.554,.438,4.63]])narrowTree(x,z,h,u,w,.313*z)
 // 伸缩门边路灯的白玻璃罩和弯臂。最靠近路口的一小块常绿地略高于路肩。
 hedge(-121.146,-123.66,-121.146,-134.714,1.238,1.127,0x566d37)
 for(let z of [-125.983,-138.468,-149.335])at(-121.849,z,0,()=>{
  B(0,0,.003,.351,.342,.234,0x595851,stone)
  B(0,0,.224,.166,.167,1.34,0x2f3833)
  B(0,0,1.56,.092,.092,2.864,0x353c35)
  overheadBar(0,0,4.34,-.214,0,4.65,.075,0x39423c)
  overheadBar(-.214,0,4.65,-.71,0,4.659,.069,0x39423c)
  overheadBar(-.71,0,4.659,-.87,0,4.47,.059,0x39423c)
  B(-.879,0,4.385,.277,.276,.131,0x3f4943)
  B(-.879,0,4.317,.477,.462,.073,0x2f3934)
  B(-.879,0,4.109,.343,.328,.21,0xe8e9dd,bulb,.768)
  B(-.879,0,4.067,.199,.183,.067,0xd5dac7,bulb,.745)
 })
 for(let [x,z,c] of [[-132.326,-129.451,0xd0cfcc],[-123.928,-144.226,0xa3adb4],[-123.938,-151.331,0xebe9e2]]){
  northParkedHatchback(x,z,x<-128?PI+.027:-.016,c)
 }
 rect(-132.551,-126.184,1.836,19.276,'#b1aaa1',0,.082)
 for(let j=0;j<18;j++){
  let z=-118.02-j*.81
  B(-132.854,z,.011,1.052,.784,.025,j%3===1?0xbfb9a9:0xc8c0b1,stone)
  for(let i=0;i<4;i++)B(-133.139+i*.148,z,.039,.062,.575,.012,0xaba391)
 }
 for(let z of [-132.42,-155.056])for(let x of [-131.705,-124.32]){
  B(x,z,.008,.35,.806,.033,0x4c4e4b)
  for(let t=-3;t<=3;t++)B(x,z+t*.102,.035,.271,.029,.019,0x94948f)
 }
 seed=seed0
}

function fangtaKitchenWindow(){
 const lit=69
 const wallTile=0xe3e5e1,wallDado=0xc8ccc9,grout=0xb8beba
 const woodBase=0xc5a882,woodRib=0xb5956d,woodTrim=0x8d7252
 const fasciaDark=0x232629,fasciaRib=0x2e3236,aluTrim=0xaeb4b8
 const steelTop=0xd7dce0,steelLip=0xb6bdc2,steelDark=0x7c848a
 const apronCol=0xcfd3d6,apronJoint=0x9ba1a6,plinthCol=0x25282c
 const greenSign=0x1e7657,greenTrim=0x379574,greenApron=0xbcc4c1
 const ledWhite=0xfff7e3,ledWarm=0xffdf94,glassCol=0x4f6870
 const redPromo=0xc92c29,yellowPromo=0xf2bc2e

 // 占地排除树木，前方 z>0 通行区留空
 cover(0,-1.125,27.7,2.25,0,.25)

 // 彩底发光餐牌辅助函数（纯色块与菜品简图，不含文字）
 function menuBox(cx,w,bg,hdr,d1,d2,d3){
  B(cx,-.545,2.38,w,.11,.68,0x2a2d31,lit)
  B(cx,-.478,2.41,w-.06,.025,.62,bg,lit)
  B(cx,-.454,2.86,w-.12,.024,.13,hdr,lit)
  B(cx,-.454,2.72,w*.42,.024,.065,0xf7f5ec,lit)
  // 菜品缩略图色块（盘底、主菜、配菜）
  B(cx-w*.24,-.454,2.45,w*.38,.024,.22,d1,lit)
  B(cx+w*.20,-.454,2.45,w*.44,.024,.25,d2,lit)
  B(cx+w*.20,-.431,2.49,w*.26,.022,.14,d3,lit)
  B(cx-w*.24,-.431,2.50,w*.18,.022,.09,0xf4e4a8,lit)
 }

 // 不锈钢菜盘辅助函数
 function dishTray(cx,cz,w,d,food,top){
  B(cx,cz,.94,w,d,.072,steelLip,lit)
  B(cx,cz,.99,w-.055,d-.055,.046,food,lit)
  B(cx+w*.10,cz,.99+.036,w*.34,d*.46,.026,top,lit)
 }

 // 刷卡机辅助函数
 function posReader(cx,cz){
  B(cx,cz,.94,.16,.14,.16,0x2e343a,lit)
  B(cx,cz+.058,1.02,.11,.028,.075,0x67b3e6,bulb,.55)
 }

 // 一、后厨底墙、两端隔墙、顶部吊顶与浅木色竖纹挡板（y=3.84..4.45）
 B(0,-2.19,0,27.7,.12,4.45,wallTile,lit)
 B(0,-2.115,0,27.5,.03,.95,wallDado,lit)
 for(let ty of [1.56,2.18])B(0,-2.115,ty,27.5,.026,.028,grout,lit)
 for(let s of duo)B(s*13.80,-1.375,0,.10,1.51,4.36,0xd4d7d4,lit)
 B(0,-1.395,4.36,27.5,1.47,.09,0xbfc2be,lit)

 // 上部暖木色竖条饰面（门牌顶 y=3.84 至天花 y=4.45）
 B(0,-.60,3.84,27.7,.12,.61,woodBase,lit)
 B(0,-.52,4.41,27.7,.04,.04,woodTrim,lit)
 B(0,-.52,3.84,27.7,.04,.035,woodTrim,lit)
 for(let i=0;i<18;i++)B(-13.10+i*1.54,-.525,3.875,.034,.028,.535,woodRib,lit)

 // 二、深炭灰竖条主门头（y=3.08..3.84）
 B(0,-.55,3.08,27.7,.14,.76,fasciaDark,lit)
 B(0,-.468,3.81,27.7,.03,.03,aluTrim,lit)
 B(0,-.468,3.08,27.7,.03,.03,aluTrim,lit)
 for(let i=0;i<20;i++)B(-8.10+i*1.14,-.468,3.11,.036,.026,.70,fasciaRib,lit)

 // 门头发光招牌文字（共23个不同字，位于 +z 面）
 lettering(-11.95,-.458,2.74,'餐具回收处',2.24,.40,milk,false,true)
 B(-3.62,-.432,3.365,1.32,.04,.185,0xf8e8cd,lit)
 lettering(.16,-.432,3.46,'正新鸡排',2.16,.50,milk,false,true)
 lettering(4.22,-.432,3.46,'千里香馄饨',2.27,.42,milk,false,true)
 lettering(6.26,-.432,3.46,'水饺',.92,.42,milk,false,true)
 lettering(7.52,-.432,3.46,'肠粉',.92,.42,milk,false,true)
 lettering(10.72,-.432,3.46,'烤盘饭',1.61,.48,milk,false,true)

 // 正新鸡排左侧圆形黄红徽标
 B(-1.32,-.446,3.26,.34,.026,.40,yellowPromo,bulb,.68)
 B(-1.32,-.446,3.31,.42,.026,.30,yellowPromo,bulb,.68)
 B(-1.32,-.446,3.36,.46,.026,.20,yellowPromo,bulb,.68)
 B(-1.32,-.422,3.33,.24,.024,.22,redPromo,bulb,.55)
 B(-1.32,-.422,3.47,.16,.024,.08,0xfff6d4,bulb,.72)

 // 2区左侧远处较模糊招牌用白色发光色块代替，不编字
 for(let sx of [-7.72,-7.30,-6.88,-5.82,-5.36,-4.86]){
  B(sx,-.438,3.36,.32,.026,.22,0xf4f5ef,bulb,.72)
 }

 // 三、主柜台、不锈钢台面、分档隔墙、橱窗立梃与橱窗灯带
 // 1区左侧回收台柜体
 B(-11.925,-.88,0,3.65,.74,.16,plinthCol,lit)
 B(-11.925,-.85,.16,3.65,.80,.72,greenApron,lit)
 B(-11.925,-.84,.88,3.65,.84,.06,steelTop,lit)
 B(-11.925,-.408,.885,3.65,.026,.06,steelLip,lit)

 // 2~5区连续主档口柜体与不锈钢台面
 B(2.72,-.88,0,22.06,.74,.16,plinthCol,lit)
 B(2.72,-.85,.16,22.06,.80,.72,apronCol,lit)
 B(2.72,-.84,.88,22.06,.84,.06,steelTop,lit)
 B(2.72,-.408,.885,22.06,.026,.06,steelLip,lit)
 for(let jx of [-8.31,-2.77,2.77,8.31])B(jx,-.438,.16,.036,.026,.72,apronJoint,lit)

 // 各档口内部全深隔墙
 for(let px of [-10.10,-8.31,-2.77,2.77,8.31])B(px,-1.40,.94,.11,1.46,2.14,0xd4d7d4,lit)

 // 橱窗不锈钢竖框与递餐横杆（保留开口以露后厨与菜盘）
 for(let mx of [-13.74,-12.02,-10.22,-8.24,-6.44,-4.62,-2.84,-2.68,-1.18,.48,2.68,2.85,4.64,6.44,8.24,8.39,10.20,12.01,13.74]){
  const mh=(mx>-2.75&&mx<2.75)?2.14:1.44
  B(mx,-.67,.94,.055,.055,mh,steelLip,lit)
 }
 for(let [rx,rw,ry] of [[-11.96,3.56,1.52],[-5.54,5.42,1.50],[0,5.38,1.56],[5.54,5.42,1.50],[11.08,5.38,1.50]]){
  B(rx,-.67,ry,rw,.048,.045,steelLip,lit)
 }
 for(let [ux,uw] of [[-5.54,5.46],[5.54,5.46],[11.08,5.44]])B(ux,-.66,2.34,uw,.06,.042,steelDark,lit)
 // 局部窄玻璃挡板（不遮挡后厨视野）
 for(let gx of [-2.52,2.50,8.56,13.56])B(gx,-.67,1.56,.34,.028,.78,glassCol,pane,.28)

 // 橱窗底部发光灯带（1、2、4、5区在餐牌下，3区在门头下）
 for(let [lx,lw,ly] of [[-11.96,3.50,2.29],[-5.54,5.36,2.33],[0,5.30,3.02],[5.54,5.36,2.33],[11.08,5.36,2.33]]){
  B(lx,-.58,ly+.028,lw,.07,.028,steelDark,lit)
  B(lx,-.58,ly,lw-.06,.05,.028,ledWhite,bulb,.88)
 }

 // 四、1区：绿色餐具回收处、后厨员工门与前方立牌/立柜
 B(-11.96,-.55,2.34,3.68,.14,.74,greenSign,lit)
 B(-11.96,-.466,3.05,3.68,.03,.03,greenTrim,lit)
 B(-11.96,-.466,2.34,3.68,.03,.03,greenTrim,lit)
 B(-13.42,-.466,2.60,.26,.026,.28,0xeaf2ed,bulb,.52)
 B(-13.42,-.442,2.66,.12,.024,.14,greenSign,lit)

 // 回收台面开口、叠放餐盘与筷勺桶
 B(-12.75,-.94,.94,1.18,.48,.035,0x353b3c,lit)
 B(-11.45,-.84,.94,.46,.34,.11,0xd8ddd8,lit)
 B(-11.45,-.84,1.05,.44,.32,.04,0x8ea09a,lit)
 B(-10.80,-.82,.94,.30,.28,.22,steelLip,lit)
 B(-10.80,-.82,1.16,.24,.22,.06,0x576164,lit)

 // 1区右侧后厨门洞墙面与玻璃员工门
 B(-9.20,-.74,2.22,1.72,.14,.86,0xd0d4d4,lit)
 B(-9.20,-.74,0,1.62,.10,.96,0xbac0c2,lit)
 B(-9.20,-.74,.96,1.46,.04,1.22,glassCol,pane,.34)
 for(let dx of [-9.96,-8.44])B(dx,-.72,0,.09,.12,2.24,aluTrim,lit)
 B(-9.20,-.72,2.18,1.62,.12,.08,aluTrim,lit)
 B(-8.62,-.66,1.04,.04,.06,.24,steelDark,lit)

 // 1区前方立式告示牌与白色立柜（冷风机/小柜，正面达 z=0）
 B(-9.68,-.22,0,.58,.32,.045,0x666b6e,lit)
 for(let s of duo)B(-9.68+s*.27,-.22,.045,.04,.045,1.58,aluTrim,lit)
 B(-9.68,-.22,.62,.52,.045,1.00,0xebeae4,lit)
 B(-9.68,-.188,1.46,.46,.024,.12,0xc84548,lit)
 B(-9.68,-.188,1.12,.42,.024,.26,0xdad6ce,lit)
 B(-9.68,-.188,.84,.42,.024,.18,0xd4c7c4,lit)

 B(-8.82,-.237,0,.72,.426,.10,0x54595e,lit)
 B(-8.82,-.237,.10,.72,.426,1.34,0xe0e2df,lit)
 B(-8.82,-.237,1.44,.70,.41,.045,0xc7cccf,lit)
 for(let ly of [.72,.92,1.12])B(-8.82,-.012,ly,.56,.024,.12,0x3c4348,lit)
 B(-8.82,-.012,1.30,.46,.024,.07,0x2b3136,lit)

 // 五、2区、4区、5区第二行亮彩餐牌（每区三块，色彩与实景一致）
 // 2区：当日主食档口（绿橙、玫红、金黄黄焖鸡）
 menuBox(-7.35,1.72,0x5dc468,0xe99f33,0xf2e8cf,0xc65b32,0x669c41)
 menuBox(-5.54,1.74,0xe63d7a,0xf5c842,0xf6e6d4,0xd9483b,0xedb848)
 menuBox(-3.73,1.72,0xf0b637,0xc8432b,0x8a4826,0xb35d2c,0x558a3c)

 // 4区：千里香馄饨、水饺、肠粉（天蓝、粉紫、浅蓝米黄）
 menuBox(3.74,1.72,0x8ccaf2,0x3c8ad6,0xf4ead8,0xd48e48,0x639947)
 menuBox(5.54,1.74,0xefc8df,0xd94b76,0xf5efe6,0xe29855,0x76a85c)
 menuBox(7.34,1.72,0xb6dcf2,0xe59c3c,0xebe2cb,0xb8763e,0x5e8e48)

 // 5区：烤盘饭、麻辣烫、麻辣拌（亮蓝、深天蓝、亮草绿）
 menuBox(9.28,1.72,0x76c2f0,0x2f74c4,0x423a38,0xc2552d,0xe8ad42)
 menuBox(11.08,1.74,0x3f9ae6,0xd94534,0xd8532e,0x528f44,0xf0c94d)
 menuBox(12.88,1.72,0x7ed968,0xe6652c,0xd66434,0xe8b544,0x4b873c)

 // 3区：正新鸡排后退小餐牌及橱窗海报、右侧蓝紫海报
 B(0,-1.48,2.46,4.52,.09,.48,0x2d2f33,lit)
 B(0,-1.425,2.49,4.42,.026,.42,0xf2c94c,bulb,.48)
 for(let bx of [-1.45,0,1.45])B(bx,-1.40,2.54,1.12,.024,.30,bx===0?redPromo:0xc96c2a,lit)
 B(-.72,-.635,1.44,.52,.028,.64,redPromo,lit)
 B(-.72,-.610,1.88,.42,.024,.14,yellowPromo,bulb,.52)
 B(-.72,-.610,1.52,.38,.024,.28,0xf4e3be,lit)
 B(2.50,-.56,1.14,.42,.04,1.16,0x39446e,lit)
 B(2.50,-.528,1.66,.26,.024,.28,0xe8d9be,lit)
 B(2.50,-.528,1.28,.30,.024,.24,0x6478b5,lit)

 // 六、菜盘、台面小陈设与 3区前方发热展示小柜子（最前正面在 z=0）
 // 2区台面菜盘与刷卡机
 dishTray(-7.62,-.92,.62,.40,0x9e532b,0x5a8e3c)
 dishTray(-6.78,-.92,.62,.40,0xe6bd4c,0xc94d32)
 dishTray(-5.88,-.92,.62,.40,0x588a42,0x9d5932)
 dishTray(-3.84,-.92,.72,.42,0x8c4724,0xdca038)
 posReader(-4.88,-.54)

 // 3区前方红黄热食展示柜（z=-0.45..0.00，最前正面严格在 z=0）
 B(1.56,-.249,0,1.48,.402,.12,plinthCol,lit)
 B(1.56,-.249,.12,1.48,.402,.76,0xd0d4d6,lit)
 B(1.56,-.036,.12,1.46,.024,.76,redPromo,lit)
 B(1.22,-.012,.22,.64,.024,.46,yellowPromo,bulb,.45)
 B(1.94,-.012,.20,.56,.024,.42,0xe87a2c,bulb,.42)
 B(1.56,-.23,.88,1.50,.44,.05,steelTop,lit)
 // 上部暖光玻璃展示柜架与金黄炸鸡盘
 for(let sx of duo)for(let sz of duo)B(1.56+sx*.70,-.23+sz*.18,.93,.042,.042,.66,steelLip,lit)
 B(1.56,-.23,1.57,1.48,.42,.048,0xd67c2c,lit)
 B(1.56,-.23,1.53,1.34,.32,.038,ledWarm,bulb,.85)
 for(let sy of [1.14,1.34])B(1.56,-.23,sy,1.36,.34,.026,steelLip,lit)
 for(let sx of [1.22,1.90])for(let sy of [1.166,1.366]){
  B(sx,-.23,sy,.54,.28,.038,steelTop,lit)
  B(sx,-.23,sy+.032,.46,.22,.056,0xd98f2e,lit)
 }
 // 3区主台面保温盘与刷卡机
 dishTray(-.25,-.92,.66,.40,0xd6892e,0xf2c85c)
 posReader(.42,-.54)

 // 4区台面前方斜立亮光小餐牌与蒸笼/馄饨菜盘
 for(let dx of [4.18,6.78]){
  B(dx,-.52,.94,.96,.15,.06,steelDark,lit)
  B(dx,-.51,1.00,.92,.09,.36,0xfff3d4,bulb,.58)
  B(dx-.22,-.454,1.08,.34,.024,.20,0xd96e3a,lit)
  B(dx+.22,-.454,1.08,.34,.024,.20,0x5a9bd4,lit)
 }
 dishTray(3.48,-.94,.64,.40,0xf0e8d4,0x5b8c42)
 dishTray(5.38,-.94,.68,.40,0xeadcc2,0xc86438)
 dishTray(7.42,-.94,.66,.40,0xe6d4b2,0x8a5832)
 posReader(5.58,-.53)

 // 5区烤盘饭一排不锈钢菜盘、调料盒与刷卡机
 dishTray(8.98,-.94,.64,.42,0xb34928,0x4e853c)
 dishTray(9.86,-.94,.64,.42,0xe5b842,0xc4512b)
 dishTray(10.74,-.94,.64,.42,0x548a40,0xdc9e36)
 dishTray(11.62,-.94,.64,.42,0x8f4c2c,0xd6402e)
 dishTray(12.50,-.94,.64,.42,0xf2efe4,0x6e8f48)
 B(13.26,-.92,.94,.42,.32,.14,steelLip,lit)
 B(13.26,-.92,1.08,.34,.22,.08,0xb8432d,lit)
 posReader(10.12,-.53)

 // 七、后厨工作台、不锈钢抽油烟罩、排烟管与厨房置物架
 for(let wx of [-11.96,-5.54,0,5.54,11.08]){
  const ww=wx<-10?3.48:5.18
  B(wx,-1.86,0,ww,.54,.84,0xc2c7c8,lit)
  B(wx,-1.86,.84,ww+.02,.56,.05,steelTop,lit)
 }
 // 2~5区不锈钢排烟罩、烟道与罩底照明
 for(let hx of [-5.54,0,5.54,11.08]){
  B(hx,-1.79,2.08,4.68,.68,.38,steelLip,lit)
  B(hx,-1.96,2.46,.76,.34,1.90,steelDark,lit)
  B(hx,-1.76,2.04,4.20,.10,.038,ledWhite,bulb,.78)
 }
 // 1区洗碗间置物架与顶灯
 B(-11.96,-1.94,1.48,3.20,.36,.045,steelLip,lit)
 B(-11.96,-1.74,2.14,2.80,.10,.038,ledWhite,bulb,.72)

 // 2~5区后厨壁挂架、煮面炉、炸炉与堆叠餐具剪影
 for(let sx of [-5.54,0,5.54,11.08])B(sx,-1.94,1.46,4.20,.34,.045,steelLip,lit)
 B(-6.20,-1.84,.89,.68,.46,.32,steelDark,lit)
 B(-4.60,-1.84,.89,.56,.44,.28,0xe8eae6,lit)
 B(-.90,-1.84,.89,.92,.48,.34,steelDark,lit)
 B(1.10,-1.92,1.505,.84,.28,.22,0xebece6,lit)
 B(4.80,-1.84,.89,.86,.48,.36,steelLip,lit)
 B(10.60,-1.84,.89,1.12,.48,.30,0x494f54,lit)
}

function fangtaWontonTray(){
 const lit=69
 const trayBed=0xcf2f35,trayWall=0xc2252b,trayLip=0xe44147,trayLipHi=0xed5258
 const bowlFoot=0xc5beae,bowlLow=0xd3ccb9,bowlMid=0xdcd6c4,bowlUpper=0xe2dcc9
 const rimLight=0xf2f2eb,rimGlaze=0xe7e7df,inkPat=0x262826,sealRed=0x99322b
 const skinHi=0xf0e9d8,skinMid=0xe2d6be,meatA=0xdba89f,meatB=0xd49f96
 const vegDark=0x336026,vegMid=0x4b7d33,vegBright=0x679440,vegStem=0x99b264
 const scallionA=0x64b33e,scallionB=0x78c44a,oilRed=0xc44e22

 // 实心正十边形阶梯层（5块交叉条，按序微错底顶高度防闪烁）
 function solidDec(y,h,r,col){
  const w=2*r*Math.tan(PI/10),d=2*r
  for(let i=0;i<5;i++){
   const eps=i*.0012
   B(0,0,y+eps,w,d,h-eps*2,col,lit,0,i*PI/5)
  }
 }
 // 空心正十边形碗壁/口沿环（奇偶段错开底顶防重叠闪烁）
 function ringDec(y,h,rOut,wall,colA,colB){
  const r=rOut-wall*.5,seg=2*rOut*Math.tan(PI/10)
  for(let i=0;i<10;i++){
   const t=i*TAU/10,eps=(i%2)*.0014
   B(sin(t)*r,cos(t)*r,y+eps,seg,wall,h-eps*2,i%2?colB:colA,lit,0,t)
  }
 }
 // 单只带馅馄饨：粉褐肉馅鼓包 + 乳白褶皱面皮 + 可选拖尾裙边
 function wonton(x,z,a,full,dz,meat){
  at(x,z,a,()=>{
   B(0,0,.148+dz,.040,.038,.025,meat,lit)
   B(-.014,.010,.145+dz,.052,.028,.020,skinHi,lit,0,.24)
   if(full)B(.018,-.016,.147+dz,.036,.024,.014,skinMid,lit,0,-.38)
  })
 }

 // 1. 纵向红色长方托盘（宽 .535，深 .627，盘底 y=0，切角圆润卷边）
 B(0,0,0,.447,.583,.012,trayBed,lit)
 for(let s of duo){
  B(s*.2345,0,0,.022,.539,.012,trayBed,lit)
  B(0,s*.3025,0,.447,.022,.028,trayWall,lit)
  B(s*.2565,0,0,.022,.539,.028,trayWall,lit)
  B(0,s*.3015,.028,.447,.024,.009,trayLip,lit)
  B(s*.2555,0,.028,.024,.539,.009,trayLipHi,lit)
 }
 for(let sx of duo)for(let sz of duo){
  const ang=sx*sz*PI/4
  B(sx*.2370,sz*.2830,.001,.062,.024,.026,trayWall,lit,0,ang)
  B(sx*.2365,sz*.2825,.027,.062,.024,.009,trayLip,lit,0,ang)
 }

 // 2. 像素阶梯白瓷碗（碗底 y=.012，碗顶 y=.207，碗高 .195，口沿外径 .436）
 solidDec(.012,.022,.104,bowlFoot)
 solidDec(.032,.048,.148,bowlLow)
 solidDec(.078,.052,.184,bowlMid)
 ringDec(.124,.056,.206,.032,bowlUpper,0xdcd5c1)
 ringDec(.176,.031,.218,.020,rimLight,rimGlaze)

 // 碗内口沿抽象深色花纹与朱红印点装饰（不做文字）
 for(const [ang,w,d,h,col] of [
  [2.68,.052,.019,.012,inkPat],
  [3.04,.019,.015,.010,sealRed],
  [-1.62,.042,.017,.011,inkPat],
  [-1.30,.018,.015,.010,sealRed],
  [-.22,.036,.017,.011,inkPat],
  [1.06,.038,.016,.011,inkPat]
 ]){
  B(sin(ang)*.187,cos(ang)*.187,.1776,w,d,h,col,lit,0,ang)
 }

 // 3. 清汤汤面（7条严丝合缝无重叠浅琥珀汤带，顶面 y=.156）
 B(0,0,.132,.384,.060,.024,0x7d6442,lit)
 for(let s of duo){
  B(0,s*.058,.132,.364,.056,.024,0x836946,lit)
  B(0,s*.112,.132,.312,.052,.024,0x8a704c,lit)
  B(0,s*.157,.132,.214,.038,.024,0x937954,lit)
 }

 // 4. 六只带馅馄饨（分布于左、中及前中汤面）
 wonton(-.048,-.088,.45,true,0,meatA)
 wonton(-.098,-.008,-.35,true,.0008,meatB)
 wonton(.004,-.044,1.15,false,.0016,meatA)
 wonton(.018,.018,-.65,true,.0004,meatB)
 wonton(-.068,.062,.85,false,.0012,meatA)
 wonton(.012,.088,-.25,true,.0020,meatB)

 // 5. 青菜簇（右侧大片卷曲生菜叶配浅绿菜梗，左前一点碎叶）
 B(.086,-.082,.148,.072,.048,.022,vegDark,lit,0,.42)
 B(.098,-.054,.152,.066,.044,.026,vegMid,lit,0,-.28)
 B(.076,-.052,.158,.016,.056,.016,vegStem,lit,0,.55)
 B(.116,-.008,.149,.056,.064,.024,vegBright,lit,0,.18)
 B(.096,.030,.147,.068,.046,.020,vegDark,lit,0,-.46)
 B(.108,.062,.151,.056,.044,.021,vegMid,lit,0,.34)
 B(.078,.086,.149,.042,.022,.015,vegStem,lit,0,-.22)
 B(-.064,.112,.148,.034,.022,.013,vegMid,lit,0,.52)

 // 6. 翠绿葱花与微露清汤的零星红油点缀
 B(-.038,-.046,.151,.013,.012,.008,scallionA,lit,0,.35)
 B(-.088,-.056,.151,.014,.011,.008,scallionB,lit,0,-.42)
 B(.028,-.082,.151,.012,.012,.008,scallionA,lit,0,.62)
 B(-.024,.028,.151,.013,.011,.008,scallionB,lit,0,.18)
 B(.015,.020,.170,.012,.011,.008,scallionA,lit,0,-.30)
 B(-.062,-.014,.150,.012,.011,.008,oilRed,lit,0,.48)
 B(.042,.064,.150,.011,.011,.008,oilRed,lit,0,-.25)
}

function fangtaFoyerDetails(){
 const lit=69,woodCol=0x9c6740,steelDark=0x52585e
 // 左前侧木面钢架工作台（桌面提示牌与置物篮）
 B(-3.66,-1.14,.74,1.46,.66,.056,woodCol,lit)
 for(let sx of duo)for(let sz of duo){
  B(-3.66+sx*.66,-1.14+sz*.26,.06,.048,.048,.68,steelDark,wall)
 }
 for(let sx of duo)B(-3.66+sx*.66,-1.14,.22,.040,.47,.040,steelDark,wall)
 B(-3.66,-1.14,.26,1.26,.50,.036,0x8f969b,lit)
 B(-4.02,-0.96,.796,.34,.048,.25,0x3a8b56,lit)
 B(-4.02,-0.922,.826,.28,.028,.19,0xf3f0e5,lit)
 B(-4.02,-0.904,.935,.20,.028,.036,0xc94836,lit)
 B(-3.22,-1.08,.796,.36,.26,.11,0x99adc0,lit)
 B(-3.30,-1.06,.906,.065,.065,.14,0xeae9e0,lit)
 B(-3.16,-1.10,.906,.065,.065,.11,0xd3e2e7,lit)
 B(-3.30,-1.06,1.046,.042,.042,.036,0x3b7ca6,lit)

 // 右前侧两张红橙色立牌（位于通道右侧，纯像素图案不编造字）
 function standee(cx,cz,ang,w,h,mainCol,headCol,barCol){
  at(cx,cz,ang,()=>{
   for(let s of duo){
    B(s*(w*.5+.021),0,.06,.044,.40,.040,0x36393d,wall)
    B(s*(w*.5+.021),0,.10,.042,.046,h+.24,0x36393d,wall)
   }
   B(0,0,.30,w,.044,h,mainCol,lit)
   B(0,.036,.30+h-.24,w-.08,.028,.19,headCol,lit)
   B(0,.036,.42,w-.10,.028,h-.40,0xf6e9c8,lit)
   B(0,.056,.42+(h-.40)*.70,w-.18,.028,.08,barCol,lit)
   B(-.03,.056,.42+(h-.40)*.42,w-.22,.028,.07,0xe89834,lit)
   B(.02,.056,.42+(h-.40)*.16,w-.26,.028,.06,0x6e3a2b,lit)
  })
 }
 standee(1.62,-.72,-.10,.62,1.12,0xd64329,0xee8a2d,0xd64329)
 standee(2.38,-.94,-.18,.58,.98,0xe25c2a,0xc63826,0xe25c2a)
}

// 方塔食堂室外不锈钢长排洗手台
function fangtaBasin(){
 const rimTop=0xdde3e7,rimLip=0x9aa3a8,steelOut=0xabb4b8,steelEnd=0xa0a9ae
 const steelIn=0xcfd6da,steelFloor=0x8d969a,frameLeg=0xa8b1b6,frameRail=0x97a0a5
 const footCol=0x586065,foamCol=0x292e32,clampCol=0x677075
 const zinc=0x97a1a7,zincLight=0xb1bbc1,zincDark=0x828c92
 const chrome=0xd2dade,chromeBright=0xe4eaee,chromeMid=0xbdc6cb
 const drainPipe=0x7e878d,drainDark=0x687177,grateDark=0x363c40,valveRed=0xb84239

 // 1. 空挖不锈钢窄水槽（x:-3.25..3.25，z:-.305..+.305，台面高.938）
 B(0,0,.690,6.424,.538,.024,steelFloor)
 B(0,.281,.690,6.476,.024,.226,steelOut)
 B(0,.261,.714,6.424,.016,.202,steelIn)
 B(0,-.281,.690,6.476,.024,.226,steelOut)
 B(0,-.261,.714,6.424,.016,.202,steelIn)
 for(let s of duo)B(s*3.225,0,.690,.026,.538,.226,steelEnd)
 // 顶部反光卷边与外翻折沿（顶面正好.938）
 B(0,.282,.916,6.500,.046,.022,rimTop,cornice)
 B(0,-.274,.916,6.500,.062,.022,rimTop,cornice)
 for(let s of duo){
  B(s*3.228,.008,.916,.044,.502,.022,rimTop,cornice)
  B(0,s*.299,.904,6.500,.012,.012,rimLip)
 }
 // 槽内两处不锈钢地漏口
 for(let s of duo){
  B(s*2.00,0,.714,.104,.104,.005,chromeMid)
  B(s*2.00,0,.719,.068,.068,.006,grateDark)
 }

 // 2. 瘦金属方管支架（五组立腿、底垫、上下纵横撑）
 for(let lx of [-3.14,-1.57,0,1.57,3.14]){
  for(let s of duo){
   B(lx,s*.255,0,.066,.066,.016,footCol)
   B(lx,s*.255,.016,.042,.042,.636,frameLeg)
  }
  B(lx,0,.652,.038,.468,.038,frameRail)
  B(lx,0,.203,.032,.468,.032,frameRail)
 }
 for(let s of duo){
  B(0,s*.255,.652,6.322,.042,.038,frameRail)
  B(0,s*.255,.202,6.240,.032,.034,frameLeg)
 }

 // 3. 背面（-z）黑保温棉供水横管、管卡与左端上水立管/阀门
 B(.010,-.344,.846,6.240,.052,.052,foamCol)
 for(let cx of [-2.40,-.80,.80,2.40])B(cx,-.334,.841,.034,.082,.062,clampCol)
 B(-3.140,-.344,.842,.060,.060,.060,zinc)
 B(-3.140,-.344,.344,.050,.050,.498,foamCol)
 B(-3.140,-.344,.284,.058,.058,.060,zincDark)
 B(-3.140,-.398,.304,.022,.050,.020,valveRed)
 B(-3.140,-.344,.020,.038,.038,.264,zincLight)
 B(-3.140,-.344,0,.084,.084,.020,footCol)
 B(3.160,-.344,.842,.060,.060,.060,zinc)

 // 4. 一字排开8只镀锌小弯头与镀铬水龙头（出水口朝+z）
 for(let i=0;i<8;i++){
  const fx=(i-3.5)*.80
  B(fx,-.344,.840,.062,.062,.064,zinc)
  B(fx,-.344,.904,.038,.038,.070,zincLight)
  B(fx,-.3075,.942,.034,.035,.032,zincDark)
  B(fx,-.272,.938,.036,.036,.094,chrome)
  B(fx,-.196,.996,.024,.116,.024,chromeBright)
  B(fx,-.151,.968,.026,.026,.028,chromeMid)
  B(fx,-.272,1.032,.024,.024,.022,zincLight)
  B(fx,-.272,1.054,.086,.018,.016,chromeBright,0,0,(i%3-1)*.16)
 }

 // 5. 槽底排水管系（双落水斗、汇流横管、吊架与右端落地立管）
 for(let s of duo){
  const dx=s*2.00
  B(dx,0,.632,.092,.092,.058,drainDark)
  B(dx,0,.492,.050,.050,.140,drainPipe)
  B(dx,0,.436,.064,.064,.056,zinc)
 }
 B(0,0,.440,3.936,.048,.048,drainPipe)
 B(2.490,0,.440,.916,.048,.048,drainPipe)
 for(let hx of [-1.57,0,1.57])B(hx,0,.488,.018,.024,.164,clampCol)
 B(2.980,0,.436,.064,.064,.056,zinc)
 B(2.980,0,.024,.050,.050,.412,drainPipe)
 B(2.980,0,0,.096,.096,.024,footCol)
 B(3.0645,0,.207,.119,.024,.024,clampCol)
}

// 东侧一层的长玻璃间。玻璃活动扇敞开，内外两道门都留净宽。
// 实拍从台阶下看能穿过这层门窗，最深处还露出第一排灯和售餐窗。
function fangtaGlazing(){
 const lit=69,frame=0xcac8bd,dark=0x494e4c,al=0xe7e5db
 B(-6.381,11.886,.39,10.152,5.153,.12,0xd1c8b8,lit)
 B(-6.381,11.772,3.977,10.22,5.683,.179,0xf3f0e9,lit)
 for(let j=0;j<9;j++){
  let x=-11.274+j*1.226
  B(x,11.726,3.928,.047,5.72,.068,j%2?0xaea99c:0xfffef2,j%2?lit:bulb,.893)
 }
 for(let z of [10.331,11.807,13.274]){
  B(-6.371,z,3.942,10.103,.034,.051,0xc5c1b3,lit)
 }
 for(let s of duo){
  B(-6.386+s*5.028,11.683,.51,.24,5.855,3.562,0xddd8c8,lit)
  B(-6.386+s*4.896,11.833,.514,.044,5.341,.863,0xb4b1a8,lit)
 }
 // 有挡板和小花窗的一段内墙，中央的双扇白门朝内敞开。
 B(-6.381,9.361,3.757,10.037,.24,1.373,0xe8e3d5,lit)
 for(let s of duo){
  let x=-6.381+s*3.19
  B(x,9.496,.51,3.811,.237,.689,0xcdc7b9,lit)
  B(x,9.529,1.193,3.875,.346,.075,frame,lit)
  B(x,9.445,2.858,3.823,.225,.933,0xe7e2d9,lit)
  for(let j=-2;j<=2;j++)B(x+j*.925,9.576,1.243,.042,.093,1.619,dark,lit)
  B(x,9.601,2.539,3.766,.073,.04,dark,lit)
  B(x,9.589,2.828,3.774,.09,.084,dark,lit)
  B(-6.38+s*1.226,9.476,.508,.158,.145,3.279,frame,lit)
  at(-6.381+s*1.275,9.475,s*1.716,()=>{
   let x=s*.594
   B(x,.027,.519,1.182,.105,1.391,0xeae7de,lit)
   B(x,.022,1.888,1.172,.124,.937,0x627376,3,.46)
   B(x,.021,2.812,1.188,.109,.754,0xe1ded4,lit)
   for(let a of duo)B(x+a*.518,.019,1.874,.147,.159,.965,0xf2efe8,lit)
   B(x,.037,.573,1.14,.136,.205,0x999f9a,lit)
   B(s*1.029,.084,1.565,.058,.115,.441,dark,lit)
  })
 }
 B(-6.387,9.664,3.782,1.01,.116,.315,0x25392e,lit)
 B(-6.387,9.731,3.817,.917,.03,.241,0x319363,lit)
 lettering(-6.387,9.761,3.936,'安全出口',.781,.202,0xfffcf0,false,true)
 // 正面在三组固定窗之间向里开门。明亮系腰和银色把手让玻璃轮廓可辨。
 B(-6.388,14.572,3.87,10.189,.157,.245,al,lit)
 for(let s of duo){
  let x=-6.381+s*3.162
  B(x,14.582,.514,3.768,.108,.262,0x5d645f,lit)
  B(x,14.589,.748,3.798,.127,.638,0xe1dbcd,lit)
  B(x,14.588,1.36,3.814,.138,.113,frame,lit)
  B(x,14.597,1.832,3.777,.068,.106,0xb24a36,lit)
  B(x,14.603,2.821,3.872,.14,.085,frame,lit)
  for(let j=0;j<4;j++){
   let u=-6.381+s*(1.252+j*1.255)
   B(u,14.626,.511,.079,.104,3.384,al,lit)
   B(u-.027,14.681,.522,.02,.021,3.349,0x8b908c,lit)
   if(j===1||j===3){
    let p=u-s*.629
    B(p,14.676,1.611,.427,.042,.714,j===1?0xf0e5c7:0xd1dbcf,lit)
    B(p,14.701,2.177,.396,.026,.119,j===1?0xbf4636:0x55806b,lit)
    for(let i=0;i<3;i++)B(p,14.707,1.703+.121*i,.305-.06*(i%2),.029,.04,0x967858,lit)
   }
  }
  // 开放的两扇门各有独立拉手，门楣净空高于行人。
  at(-6.381+s*1.258,14.523,-s*1.66,()=>{
   let p=s*.547
   for(let t of [0,1])B(s*t*1.079,0,.529,.053,.075,3.21,frame,lit)
   for(let y of [.522,2.815,3.687])B(p,0,y,1.127,.067,.058,al,lit)
   B(p,0,1.765,1.083,.068,.103,0xc64333,lit)
   for(let y of [1.325,2.13])B(s*.811,0,y,.051,.279,.055,0x8a908d,lit)
   for(let t of duo)B(s*.816,t*.121,1.306,.05,.05,.853,al,lit)
  })
 }
 B(-6.39,14.602,3.73,2.576,.126,.125,frame,lit)
 B(-6.381,14.611,3.684,2.547,.128,.094,0xa19d93,lit)
 B(-6.381,14.562,.515,2.189,1.18,.021,0x626866,lit)
 at(-6.381,14.499,0,fangtaFoyerDetails,.451)
 // 斜跑底下是两架小立牌。从东门进来，行人从牌子右边折向玻璃门。
 at(-2.589,15.459,-.177,()=>{
  for(let s of duo){
   B(s*.357,0,.51,.053,.486,.062,0x343639)
   B(s*.357,0,.534,.052,.061,1.391,0x393b3a)
  }
  B(0,0,.763,.696,.08,1.106,0xf4def4,69)
  B(0,.047,.775,.554,.026,.58,0x40788b,69)
  B(0,.049,1.358,.554,.026,.416,0xfaca58,69)
  B(0,.067,1.676,.421,.019,.071,0xa04333,69)
  for(let s of duo)B(s*.125,.069,1.103+s*.074,.181,.026,.26,0xf5e4ca,69)
 })
 B(-4.948,14.95,.517,.77,.051,1.627,0x9f382d,69)
 B(-4.948,14.988,1.516,.738,.038,.301,0xfad99a,69)
 for(let i=0;i<3;i++)B(-4.948,14.986,1.897+i*.08,.362+i*.079,.029,.037,0xece0ba,69)
}
function fangtaSouthDoor(){
 const snow=0xeeede2,al=0xb8bcb7,dk=0x573933
 at(-15.185,1,-H,()=>{
  for(let s of duo){
   B(s*3.711,.112,.509,4.821,.305,4.462,snow,48)
   B(s*2.298,.278,.511,1.819,.097,3.661,0x3e565f,51,.511)
   B(s*2.298,.33,1.951,1.837,.081,.122,0xad4237)
   B(s*1.324,.262,.51,.133,.173,4.431,al)
   B(s*1.297,.259,1.341,.075,.412,1.294,0x979c92)
   B(s*5.11,1.499,.51,.467,.464,4.507,0xe0ddd6,48)
   B(s*5.11,1.494,.519,.552,.543,.305,0x9f9990,stone)
  }
  B(0,.201,4.344,3.155,.233,.713,0xe8e6dd,48)
  B(0,.251,3.94,2.676,.271,.24,0xcaad85)
  B(0,.88,.072,12.211,2.42,.438,0xbeb8ac,stone)
  for(let j=0;j<3;j++){
   let h=.416-.138*j
   B(0,2.245+.354*j,.013,6.598,.366,h,0xb0ad9f,stone)
   B(0,2.394+.354*j,h-.029,6.627,.083,.062,0xdcd7cb,6)
  }
  B(0,1.241,4.688,12.832,2.688,.364,0xe5e1d3,6)
  for(let x of [-3.72,-.123,3.603])B(x,1.712,4.626,1.221,.403,.093,0xfde9a9,4,.625)
  B(0,2.409,4.964,12.742,.319,1.281,0xe6e4d9,6)
  lettering(0,2.617,5.586,'方塔食堂',7.147,1.128,0xad3b2f)
  B(-5.189,1.931,.714,1.112,.398,3.985,dk)
  lettering(-5.189,2.185,2.724,'方塔食堂',3.554,.92,milk,true,true)
  wallSign(0,.393,4.219,'请上二楼就餐',3.499,.481,dk)
 })
}

// 主厅以两排包木方柱分隔。膳食科的照片给出了顶灯、档口及桌椅的样式，间距据此估计。
function fangtaDining(){
 const lit=69,silver=0xb5b4ad,sheet=0xe6e3d7
 // 让地砖的拼缝止在墙脚，门口通道与门厅齐平。
 B(0,-.586,.393,30.12,21.12,.117,0xc3bdb2,lit)
 for(let j=-9;j<=9;j++)B(j*1.56,-.618,.507,.021,20.31,.009,0xa19b8f,lit)
 for(let j=-6;j<7;j++)B(0,j*1.55-.32,.506,29.84,.024,.008,0xa19c94,lit)
 B(0,-1.067,4.96,30.21,20.477,.162,0xe4e0d9,lit)
 B(0,-9.927,.509,30.12,2.125,4.467,0xd6d4c7,lit)
 at(0,-6.731,0,fangtaKitchenWindow,.51)
 for(let s of duo){
  let x=s*14.314
  B(x,-7.971,.51,1.128,2.443,4.447,0xe6dfcd,lit)
  B(x,-6.71,.51,1.22,.188,1.37,0xcac7b8,lit)
  B(x,-6.652,1.882,1.263,.086,.069,silver,lit)
  B(x,-6.718,2.574,.766,.095,.779,0x8f6c45,lit)
  B(x,-6.665,2.621,.674,.041,.688,0xf2e7cf,lit)
  for(let j=0;j<4;j++)B(x,-6.636,2.738+j*.105,.454-.069*(j%2),.026,.038,0x685c51,lit)
 }
 // 石膏吊顶夹着平行灯槽、红色方板、嵌入风口和乳白底红灯罩。
 for(let j=-3;j<=3;j++){
  const z=2.113+2.119*j
  B(0,z,4.896,29.844,.287,.067,0x2a2622,lit)
  for(let k=-2;k<3;k++)B(k*5.927,z,4.843,5.866,.167,.058,0xfffef7,lit)
  B(0,z-.949,4.949,29.751,.039,.022,0xb1ac9c,lit)
  for(let i=-4;i<5;i++){
   const x=i*3.282
   if((j*11+i*3+48)%5===0)B(x,z-.552,4.94,.802,.76,.028,0xa44735,lit)
   B(x+.53,z,4.942,.028,2.072,.024,0xb2aea4,lit)
  }
 }
 for(let x of [-8.987,0,8.985])for(let z of [-1.534,4.81]){
  B(x,z,4.891,1.673,1.483,.081,0xf2ede1,lit)
  B(x,z,4.878,1.376,1.196,.039,0x87827a,lit)
  for(let j=-4;j<=4;j++)B(x,z+j*.122,4.851,1.28,.055,.042,0xe1dfd3,lit)
 }
 for(let j=-3;j<=3;j++)for(let z of [-5.349,.614,6.686]){
  const x=j*4.114
  B(x,z,4.019,.033,.033,.941,0x777568,lit)
  B(x,z,4.143,.113,.113,.082,0xe4e1da,lit)
  for(let m=0;m<4;m++)B(x,z,4.078-m*.067,.238+m*.128,.238+m*.128,.073,m===0?0xc95c4d:0xc5483b,lit)
  B(x,z,3.83,.495,.495,.053,0xfff6d4,lit)
  B(x,z,3.805,.36,.36,.03,0xfffccb,bulb,.71)
 }
 for(let x of [-8.084,1.777,11.47])for(let z of [-1.998,3.978]){
  B(x,z,.51,1.366,1.375,.009,0xa09989,lit)
  B(x,z,.515,.817,.813,4.445,0xae916c,lit)
  B(x,z,.51,.895,.891,.203,0x5c5145,lit)
  B(x,z,4.762,.931,.94,.181,0xd2c2a5,lit)
  for(let s of duo)for(let j=-3;j<=3;j++){
   let p=j*.115
   B(x+p,z+s*.413,.717,.033,.046,4.047,0x896c4d,lit)
   B(x+s*.412,z+p,.722,.046,.036,4.041,0x876949,lit)
  }
  for(let s of duo){
   B(x,z+s*.457,2.649,.514,.054,1.383,0xf3e9ce,lit)
   B(x+.113,z+s*.49,2.838,.042,.035,1.029,0x736758,lit)
   for(let j=0;j<5;j++)B(x-.074,z+s*.491,2.816+j*.219,.123,.032,.094,0x524737,lit)
   B(x-.114,z+s*.45,2.129,.341,.047,.396,0xcc4b32,lit)
   B(x-.114,z+s*.479,2.336,.226,.027,.039,0xf5e6b7,lit)
  }
 }
 current.hallSeats=[]
 function table(x,z,i){
  current.hallSeats.push([...dot(x,z),A])
  B(x,z,.513,2.912,2.228,.009,0xb7afa5,69)
  B(x,z,.521,2.615,1.966,.009,0xa59e95,69)
  // 白椅靠背上方的提手开口，以及一对金属弯腿。
  B(x,z+.015,1.531,2.638,1.122,.087,0xf0ecd3,lit)
  B(x,z,1.442,2.464,.982,.091,0xaeaba0,lit)
  B(x,z,1.61,.016,1.114,.011,0xbbb6a5,lit)
  for(let s of duo){
   B(x+s*.904,z,.51,.142,.782,.948,0xaaa89e,lit)
   B(x+s*.905,z,.515,.235,.909,.065,0x85817b,lit)
  }
  for(let a of duo)for(let s of duo){
   if(i===3&&s===1&&a===1)continue
   const u=x+a*.667,v=z+s*(.842+.063*sin(i+a+4*s))
   at(u,v,s<0?PI+.038*sin(i+a):.073*cos(i-a),()=>{
    for(let j of duo){
     B(j*.277,0,.511,.046,.565,.049,0x787d7c,lit)
     B(j*.278,-.257,.539,.052,.054,.574,0x949a98,lit)
     B(j*.278,.25,.531,.05,.053,.747,0x949a98,lit)
    }
    B(0,0,1.083,.728,.66,.091,sheet,lit)
    B(0,.284,1.15,.685,.074,.338,0xd3d7d0,lit)
    for(let j of duo)B(j*.223,.309,1.48,.292,.083,.136,0xe2e6e0,lit)
    B(0,.326,1.611,.733,.093,.083,0xe8ebe1,lit)
   })
  }
  if(i===8)at(x+.263,z,.105,fangtaWontonTray,1.623)
  if(i%4===1){
   B(x+.732,z,1.617,.529,.407,.194,0x8ca796,lit)
   B(x+.741,z,1.813,.306,.154,.086,0xf8f3da,lit)
  }
 }
 // 入口左侧的通道直抵回收处。右侧、窗边和柱间的横道也可通行。
 let i=0
 for(let z of [-1.903,1.03,3.946,6.915]){
  for(let x of [-11.666,-2.802,5.134,8.544])table(x,z,i++)
 }
}

// 东区三座食堂。首层外墙各自留洞，北、南侧窗能望见连廊和宿舍，
// 取餐窗之后仍保留后厨的进深，临院部分仅将上下两层分开。
function eastHallShell(id,w,d,h){
 const depth=d-3,front=depth/2-2.17,five=id==='e5',four=id==='e4'
 const color=five?0xe69a6e:0xf0eee7,terra=0xdd8659,lit=69
 B(0,0,4.098,w,depth,h-4.098,color,stone)
 B(0,0,0,w,depth,.416,terra,stone)
 const edge=depth/2
 B(0,(-edge-6.97)*.5,.412,w,edge-6.97,3.714,color,stone)
 B(0,-edge,.02,w+.166,.187,1.094,terra,stone)
 for(let s of duo)at(s*w/2,0,s*H,()=>{
  B(0,-.111,.007,depth,.401,1.099,terra,stone)
  B(0,-.132,1.096,depth,.378,.187,color,stone)
  B(0,-.132,3.661,depth,.378,.457,color,stone)
  B(0,-.318,.469,depth,.042,.761,0xd6d1c5,lit)
  B(0,-.364,.464,depth,.09,.196,0x827f76,lit)
  B(0,-.181,1.218,depth,.512,.096,0xe7dfd3,lit)
  lineOf(5,depth-1.1,(x,k,i)=>{
   const span=k*.77,frame=0x676f70,closed=s===1?i===4:i===0
   // 靠后厨的一格保留磨砂窗，其他窗口用上亮、双层框和内窗台表出深度。
   for(let t of duo){
    const extra=t<0&&i===0||t>0&&i===4?.554:0
    const fill=(k-span)/2+extra
    B(x+t*(span+fill)*.5,-.134,1.273,fill+.014,.369,2.422,color,stone)
    B(x+t*(span-.047)*.5,-.023,1.283,.084,.169,2.409,frame,lit)
   }
   if(closed)B(x,-.104,1.278,span,.124,2.39,0x747e7b,lit)
   for(let t of [-1,0,1])B(x+t*span*.25,-.036,1.303,.057,.124,2.347,frame,lit)
   B(x,-.027,3.063,span+.056,.138,.062,frame,lit)
   B(x,-.094,3.119,span,.085,.56,0x40575b,sash,.35)
   B(x,-.148,3.119,span,.034,.56,0xb7c5ca,lit)
   B(x,-.008,1.296,span,.134,.089,frame,lit)
  })
 })
 const length=front+9.19,cz=(front-9.19)/2
 B(0,cz+2.17,.391,w-.597,length+.009,.074,five?0xa8a69e:four?0xbfc0bc:0xb1aba2,72,four?0:five?1:2)
 B(0,cz+2.17,4.007,w-.617,length+.025,.107,four?0xf2f0e7:five?0x35393d:0x635e57,lit)
}

// 两片玻璃门随着来人移到两侧固定玻璃背后。划出的门洞和碰撞净宽一致。
function eastHallDoors(id){
 const rail=0x646a6b,lip=0x93999a,strip=id==='e4'?0xede3c8:id==='e7'?0xdcbb93:0x9dc6cb
 B(0,.069,.015,7.539,1.147,.387,0x9d978e,stone)
 B(0,.042,.376,7.52,1.069,.089,0xd3cfc5,69)
 B(0,.402,.458,5.707,.288,.023,0x909795,69)
 B(0,.073,3.827,7.513,1.24,.349,0xacac9f,69)
 B(0,.241,3.636,5.812,.254,.221,0x53615e,69)
 B(0,.394,3.688,5.743,.197,.061,rail,69)
 for(let s of duo)B(s*1.332,.423,3.749,.115,.068,.039,0xffead4,bulb,.842)
 for(let s of duo){
  B(s*3.36,.042,.412,.943,.357,3.627,0xbbb9ad,69)
  B(s*1.433,.144,.477,.112,.151,3.169,rail,69)
  B(s*2.173,.121,.464,1.397,.071,3.211,0x405763,curtain,.39)
  B(s*2.16,.062,1.635,1.389,.076,.173,strip,69)
  B(s*2.197,.079,2.68,1.4,.08,.065,lip,69)
  B(s*3.32,-.154,.465,.95,.089,.205,0x808689,69)
  for(let l of [2.884,3.71])B(s*l,.073,.454,.116,.487,3.511,lip,69)
  const base=boxes.length,u=s*.708
  B(u,-.042,.493,1.365,.071,3.056,0x3c545c,curtain,.373)
  for(let t of duo){
   B(u+t*.665,-.044,.489,.078,.135,3.075,lip,69)
   B(u-s*.496,-.037+t*.125,1.319,.048,.052,1.021,0xc0c1b6,69)
   for(let y of [1.361,2.216])B(u-s*.496,-.039+t*.077,y,.061,.154,.042,rail,69)
  }
  B(u,-.042,1.637,1.318,.119,.176,strip,69)
  B(u,-.043,.491,1.345,.137,.145,rail,69)
  B(u,-.043,3.457,1.345,.116,.089,lip,69)
  let [x,z]=dot(0,-.039),panes=boxes.splice(base)
  for(let k=0;k<panes.length;k+=11){panes[k]-=x;panes[k+1]-=z}
  ;(current.diningDoors??=[]).push({x,z,dx:s*aa*1.458,dz:-s*bb*1.458,panes})
 }
 // 内侧深色地垫和平行防滑纹。
 B(0,-1.602,.466,3.67,1.727,.012,0x565b59,69)
 for(let i=-6;i<=6;i++)B(0,-1.597+i*.123,.477,3.53,.048,.006,0x69716d,69)
}

function eastServingBay(id,slot,width){
 const W=width,hw=W*.5,s=slot
 const five=id==='e5',four=id==='e4',topY=five?3.96:3.8,winTop=five?2.68:2.62
 const S=(x,z,y,w,d,h,c)=>B(x,z,y,w,d,h,c,69)
 const L=(x,z,y,w,d,h,c,v=.72)=>B(x,z,y,w,d,h,c,4,v)
 const steel=0xbec4c7,steelDark=0x8d9498,bowlCol=0xf2f0e8,redAcc=0xc9252b
 const pal=five?{
  plinth:0x3d3b39,skirt:0xc7b396,top:0xe3dfd6,frame:0xc8cdce,
  floor:0xb8b9b4,backLo:0x656660,backHi:0xc8c7c0,grout:0xadb0ae,
  taskL:0xfff0d4,hoodL:0xfff5e2
 }:four?{
  plinth:0x46433e,skirt:0xb58c3e,top:0xf0eee7,frame:0xdde2e3,
  floor:0xb4c2c4,backLo:0x618287,backHi:0xa9c4cb,grout:0x90adb5,
  taskL:0xe4f5fb,hoodL:0xdaf4ff
 }:{
  plinth:0x43464a,skirt:0xd9dcd8,top:0xe8ebe8,frame:0xcdd3d6,
  floor:0xb6bcbe,backLo:0x70817e,backHi:0xc3cbd0,grout:0xa7b2b8,
  taskL:0xf0f8ff,hoodL:0xedf6ff
 }

 const baseW=five?W-.16:W
 S(0,-.27,.465,baseW,.48,.10,pal.plinth)
 S(0,-.25,.565,baseW,.52,.995,pal.skirt)
 S(0,-.29,1.56,baseW,.74,.07,pal.top)
 if(five){
  for(let i=-7;i<=7;i++)S(i*baseW*.063,.016,.575,.013,.014,.975,0xa28e72)
 }else if(four){
  for(let i=-9;i<=9;i++)S(i*W*.051,.024,.575,W*.029,.035,.975,0xe4be62)
 }else{
  for(let i=0;i<5;i++){
   const ux=(i-2)*(W*.19),hi=i%2?1.08:.64
   S(ux,.014,hi,W*.165,.012,.40,i%2?0xc1c5c1:0xe5e7e3)
  }
 }

 const jambW=five?.08:.045,mulH=winTop-1.662
 for(let side of duo){
  if(five)S(side*(hw-.04),-.02,.465,jambW,.12,topY-.465,0x696255)
  else S(side*(hw-.0225),-.04,1.63,jambW,.045,mulH,pal.frame)
  S(side*W*.17,-.04,1.63,.036,.045,mulH,pal.frame)
 }
 const railW=five?W-.16:W-.09
 S(0,-.04,2.02,railW,.052,.042,pal.frame)
 S(0,-.04,2.38,railW,.052,.036,pal.frame)
 S(0,-.04,winTop-.032,five?W-.16:W,.06,.032,pal.frame)

 S(0,-1.205,.465,W,1.39,.03,pal.floor)
 S(0,-1.86,.495,W,.08,winTop-.495,pal.backLo)
 S(0,-1.86,winTop,W,.08,topY-winTop,pal.backHi)
 S(0,-1.812,1.60,W,.016,.05,pal.grout)
 S(0,-1.61,.495,W*.86,.40,1.005,steelDark)
 S(0,-1.59,1.50,W*.88,.44,.06,steel)
 S(0,-1.68,2.12,W*.72,.26,.04,steel)
 S(0,-.186,topY,W,.38,4.016-topY,0x393c3b)
 S(hw-.081,-1.113,1.439,.145,1.357,1.46,five?0x585c5b:0x677670)
 for(let i of [-1,0,1]){
  S(i*W*.288,-1.793,1.584,.042,.06,.983,0x465356)
  S(i*W*.288,-1.756,1.694,.027,.021,.761,0x889694)
 }
 if(s%2===0){
  const staffStart=boxes.length
  // 操作台后的窗口值班员。手臂在台面后，白色帽檐和口罩从柜台上方露出。
  const x=(s?-.19:.223)*W,skin=0xe9ae7d,coat=five?0xd9c29c:four?0xd1deda:0xb9cbbb
  S(x,-1.093,1.046,.603,.432,.926,coat)
  S(x,-.868,1.422,.476,.057,.429,four?0x466c76:five?0x90603b:0x56838a)
  S(x,-1.066,1.913,.464,.405,.447,skin)
  S(x,-1.107,2.272,.503,.42,.134,0x473b32)
  S(x,-1.116,2.37,.573,.479,.134,0xeee8d4)
  S(x,-1.047,2.317,.623,.607,.07,0xfff8eb)
  S(x,-.848,1.955,.478,.056,.203,0xc1dce4)
  for(let r of duo){
   S(x+r*.107,-.859,2.186,.042,.026,.068,0x2c2e2a)
   S(x+r*.289,-.92,1.66,.135,.287,.276,coat)
   S(x+r*.257,-.716,1.679,.121,.309,.131,skin)
  }
  ;(current.diningStaff??=[]).push(...boxes.splice(staffStart))
 }
 const potX=(s%2?-.21:.19)*W
 S(potX,-1.56,1.56,.30,.28,.28,0xc9cfd2)
 S(potX,-1.56,1.84,.26,.24,.04,0x6a7074)
 S(-potX*.85,-1.67,2.16,.24,.18,.15,bowlCol)
 S(-potX*.30,-1.67,2.16,.18,.16,.13,0xd4a45a)
 S(0,-1.51,2.50,W*.82,.60,.24,steel)
 S(0,-1.63,2.74,W*.46,.36,topY-2.76,steelDark)
 L(0,-1.50,2.47,W*.64,.08,.03,pal.hoodL,.74)
 L(0,-.18,winTop-.055,W*.72,.06,.025,pal.taskL,.68)

 const deckX=five&&s===0?W*.02:-W*.01,deckW=five&&s===0?W*.35:W*.38
 S(deckX,-.44,1.63,deckW,.36,.045,steelDark)
 const dishes=[
  [0xb85232,0x5f8f45,0xe2b346],
  [0xc8452e,0xdfae44,0x4e8542],
  [0x8f5638,0x679447,0xd86834],
  [0xd29c3e,0xb64532,0x558a48]
 ][s]
 for(let i=0;i<3;i++){
  const bx=deckX+(i-1)*(deckW*.315),bw=deckW*.275
  S(bx,-.44,1.675,bw,.28,.045,steel)
  S(bx,-.44,1.72,bw-.04,.22,.026,dishes[i])
 }
 const rightX=W*.31
 S(rightX,-.44,1.63,.21,.21,.055,bowlCol)
 S(rightX,-.44,1.685,.19,.19,.055,0xe7e4da)
 S(rightX,-.44,1.74,.17,.17,.05,bowlCol)
 S(W*.395,-.46,1.63,.12,.12,.16,steel)
 S(W*.395,-.46,1.79,.09,.09,.07,0x634832)
 S(rightX,-.20,1.63,.32,.21,.025,four?0xe3b95c:0xd5d8d6)
 const posX=(five&&s===0?-W*.08:(s%2?-W*.14:W*.10))
 S(posX,-.14,1.63,.16,.14,.045,0x44484d)
 S(posX,-.16,1.675,.14,.08,.075,0xdce3e8)

 if(five){
  S(hw-.04,.052,2.24,.072,.024,.12,redAcc)
  S(hw-.04,.050,2.14,.026,.018,.10,0xe0a83e)
  if(s===0){
   const wx=-W*.30
   S(wx,-.34,1.63,.50,.36,.12,redAcc)
   S(wx,-.34,2.10,.50,.36,.08,redAcc)
   for(let side of duo)S(wx+side*.225,-.34,1.75,.045,.32,.35,0xb22227)
   L(wx,-.34,1.89,.36,.24,.04,0xffdfa0,.72)
  }else{
   S(-W*.32,-.40,1.63,.30,.22,.11,redAcc)
   S(-W*.32,-.40,1.74,.26,.18,.03,0xe8d5b2)
  }
 }else if(four){
  S(-W*.32,-.40,1.63,.28,.22,.16,redAcc)
  S(-W*.32,-.40,1.79,.24,.18,.04,0x454242)
  S(-W*.31,-.19,1.63,.24,.16,.03,0xd63e36)
 }else{
  S(-W*.32,-.40,1.63,.28,.22,.12,redAcc)
  S(-W*.32,-.40,1.75,.22,.16,.035,0xe6e4dc)
  S(-W*.34,-1.812,2.08,.24,.016,.30,redAcc)
 }

 if(five){
  const iw=W-.16,boardCol=s===0?0x8c795f:s===1?0x786e64:0x766c64
  S(0,-.01,3.28,iw-.08,.08,.635,boardCol)
  S(0,.005,3.915,iw,.13,.045,0xb58f5f)
  S(0,0,3.24,iw,.11,.04,0xb58f5f)
  for(let side of duo)S(side*(iw*.5-.02),0,3.28,.04,.11,.635,0xb58f5f)
  L(0,.050,3.895,iw-.14,.020,.02,0xffeec8,.68)
  S(0,-.03,2.708,iw,.08,.487,0xe8e4dc)
  S(0,.015,2.68,iw,.05,.028,pal.frame)
  S(0,.015,3.195,iw,.05,.028,pal.frame)
  if(s===0){
   S(-iw*.39,.016,2.708,iw*.22,.016,.487,0xe27130)
   S(-iw*.07,.016,2.708,iw*.42,.016,.487,0xe8eff5)
   S(iw*.32,.016,2.708,iw*.36,.016,.487,0xefde97)
  }else if(s===1){
   S(0,.016,2.828,iw,.016,.367,0xd02f2b)
   S(0,.016,2.708,iw,.016,.12,0xf4efe7)
  }else if(s===2){
   S(-iw*.26,.016,2.708,iw*.48,.016,.487,0x284b98)
   S(iw*.24,.016,2.708,iw*.52,.016,.487,0xf1e3a8)
  }else{
   S(-iw*.25,.016,2.708,iw*.50,.016,.487,0xc84537)
   S(iw*.25,.016,2.708,iw*.50,.016,.487,0xede0c9)
  }
  const icons=[0xe09638,0x5a9a4a,0xd44634,0xe6c144]
  for(let i=0;i<4;i++)S(iw*(.16+i*.088),.028,2.74,iw*.062,.012,.14,icons[(i+s)%4])
  L(0,.056,3.175,iw-.08,.016,.02,0xfff3d8,.62)
 }else if(four){
  const boxW=W*.68,faceCol=0xf7f8f5
  S(0,-.025,2.62,W,.09,.05,0x365242)
  S(0,-.03,2.67,W,.08,.63,0x1e2024)
  S(0,.016,2.70,boxW,.032,.53,0xe5e6e0)
  S(0,.034,2.725,W*.64,.024,.48,faceCol)
  S(W*.255,.048,2.76,W*.07,.010,.17,s===3?0xf0d268:0x529c5e)
  S(W*.255,.048,2.97,W*.07,.010,.17,s===0?0xf6e6b8:0xe27e36)
  L(0,.044,3.205,W*.62,.018,.022,0xfffcf2,.74)
  S(0,-.03,3.30,W,.08,.46,0x1e2024)
  S(0,.015,3.30,boxW,.018,.46,0xdfb85e)
  for(let i=0;i<5;i++)S((i-2)*(boxW*.195),.032,3.30,boxW*.085,.020,.46,0xf0d07a)
  S(0,.005,3.76,W,.15,.04,0xe8e5dc)
  for(let side of duo)L(side*W*.18,.055,3.725,.12,.036,.035,0xffd97d,.86)
 }else{
  const headCol=s===0?0x7c7468:s===3?0x62676f:0x6e6a64
  S(0,-.01,3.16,W-.12,.08,.59,headCol)
  for(let side of duo)S(side*(hw-.03),0,3.16,.06,.09,.59,0xc9b896)
  S(0,.005,3.75,W,.15,.05,0x3e4145)
  L(0,.052,3.73,W-.18,.022,.02,0xe8f6ff,.66)
  S(0,-.03,2.65,W,.08,.475,0xe6f1f6)
  S(0,0,2.62,W,.09,.03,pal.frame)
  S(0,0,3.125,W,.09,.035,pal.frame)
  const mw=W-.08
  if(s===0){
   S(-mw*.25,.015,2.65,mw*.50,.018,.475,0xf1cf4a)
   S(mw*.25,.015,2.65,mw*.50,.018,.475,0x78c8e8)
  }else{
   S(0,.015,2.78,mw,.018,.345,s===3?0x9cc4e0:0x7ad0ec)
   S(0,.015,2.65,mw,.018,.13,s===3?0xeaf2f7:0xeef7fb)
  }
  const tags=[0xd64836,0xeb9e34,0x58a65a,0xebcb42]
  for(let i=0;i<4;i++)S((i-1.5)*(mw*.21),.028,2.74,mw*.11,.012,.16,tags[(i+s)%4])
  L(0,.036,3.105,W-.14,.016,.02,0xe8f7ff,.68)
 }

 // 灯箱以照片中可辨的品类为主，小字和看不清的档口按同类食堂估绘。四食堂有较小的白色灯箱，五和七是大字。
 const word=(four?['面食','牛肉汤','馄饨','盖浇饭']:five?['早餐  咖喱饭','自选快餐','麻辣烫','米线']:['面食','精品菜','自选快餐','炒饭'])[s]
 lettering(0,.087,four?2.967:five?3.594:3.451,word,min(W-.35,word.length*(four?.423:.564)),four?.367:.478,four?0x293945:0xfff8ed,false,!four)
 if(five||(!four&&s!==0)){
  for(let j=-3;j<=3;j++){
   const l=j*W*.129
   S(l,.048,2.766,.229,.022,.162,0xeee8d4)
   S(l,.067,2.799,.188,.021,.11,[0xca7048,0x73a067,0xd9af4f][(j+3+s)%3])
  }
 }
}

function eastStudentDining(id,w,front){
 const four=id==='e4',five=id==='e5',seven=id==='e7',m=seven?-1:1
 const light=69,slate=0x34383b,half=w*.5-.36,entry=m*(w*.5-3.95)
 const chalk=0xf1efe4,black=0x292c2e,oak=seven?0xd2a46c:four?0xe2bb83:0xd6c499
 const y0=.465,back=-6.765
 const phase=four?0:five?1:2
 for(let j=0;j<4;j++){
  const span=(w-.851)/4
  at((j-1.5)*span,back,0,()=>eastServingBay(id,j,span))
 }
 // 实景为两桌相接，较宽的十字通道避开立柱，窗前另留短排。
 const chairs=[]
 ;(current.eastSeats??=[]).push(chairs)
 const sideX=[-6.493,-2.881,1.917,seven?5.297:5.539].map(x=>x*m)
 function desk(x,z,i,j){
  let tw=seven?2.863:five?2.977:2.882,fw=tw*.5,sd=seven?.904:.924
  let rail=five?0x36322c:0x292d2f
  B(x,z,1.479,tw-.188,.932,.064,rail,light)
  B(x,z,1.533,tw,1.144,.091,oak,73,phase)
  for(let r of duo){
   let a=x+r*(fw-.163)
   for(let t of duo)B(a,z+.438*t,.474,.095,.082,1.058,rail,light)
   B(a,z,.479,.097,.939,.079,rail,light)
  }
  if(seven){
   B(x+fw-.249,z-.34,1.625,.192,.186,.008,0x63747a,light)
   B(x+fw-.249,z-.34,1.635,.098,.084,.006,0xc7c5b4,light)
  }
  for(let s of duo){
   if(seven){
    B(x,z+s*sd,1.076,tw-.149,.471,.091,oak,73,2)
    B(x,z+s*sd,.984,tw-.27,.259,.095,black,light)
    for(let r of duo){
     B(x+r*(fw-.23),z+s*sd,.474,.101,.366,.557,black,light)
     B(x+r*(fw-.23),z+s*sd*.7,.532,.095,.599,.091,black,light)
    }
   }
   for(let r of duo){
    const u=x+r*.689,shift=seven?0:.059*sin((4*i+j)*2.1+r+s*3)
    const v=z+s*(sd+shift)
    chairs.push({p:dot(u,v),id,a:A+(s>0?PI:0)})
    if(seven)continue
    const leg=four?0x303338:0xa58d60,seat=four?(s*r*((i+j)%2?1:-1)>0?0xf0efe9:0x284563):0x777665
    at(u,v,(s<0?PI:0)+shift*1.33,()=>{
     for(let t of duo){
      B(t*.252,-.231,.479,.047,.048,.632,leg,light)
      B(t*.254,.232,.481,.048,.052,five?1.013:1.084,leg,light)
     }
     B(0,0,1.074,.629,.622,.096,seat,light)
     if(four){
      B(0,.273,1.223,.657,.071,.377,seat,light)
      B(0,.299,1.593,.58,.081,.069,seat,light)
      for(let t of duo)B(t*.288,.234,1.231,.086,.12,.336,seat,light)
     }else{
      B(0,.269,1.391,.708,.066,.207,0xcdad76,light)
      B(0,.287,1.586,.639,.076,.054,0xebd29b,light)
     }
    })
   }
  }
 }
 for(let [i,z] of [-3.22,-.546,five?3.761:4.221,five?6.485:7.012].entries()){
  for(let j=0;j<(i<2?4:3);j++)desk(sideX[j],z,i,j)
 }
 for(let j of [0,1])desk(sideX[j],front+1.745,4,j)
 // 浅色包柱、柱脚、回收台、小型书架分属三个餐厅，实景看不见的背面只延续材料。
 function column(x,z){
  const post=four?0xf2f2ec:five?0xdddcd5:0xddc396
  B(x,z,.468,.756,.782,.066,0x75706a,light)
  if(four){
   B(x,z,.479,.588,.633,3.534,post,light)
   for(let k=0;k<11;k++){
    const w=.58+.091*k,h=.28
    B(x,z,.492+h*k,w,.676,h+.004,post,74,k%2)
   }
   B(x,z,3.565,1.507,.698,.056,post,light)
   for(let t of duo)overheadBar(x+t*.181,z,.671,x+t*.661,z,3.591,.068,0xdddcd6)
   for(let j of [-1,1])B(x+.201*j,z,3.626,.071,.516,.387,0xcdc2a3,light)
  }else{
   B(x,z,.48,.724,.822,3.53,post,light)
   if(five){
    B(x,z,.47,.749,.848,1.36,0xb5ab98,light)
    B(x,z,1.815,.78,.86,.087,0x81796d,light)
    for(let t of duo){
     B(x,z+t*.415,1.902,.746,.026,2.115,0xe1dfda,76)
    }
   }else{
    for(let j=-3;j<=3;j++)B(x+j*.096,z+.413,.514,.018,.022,3.45,0xc3a678,light)
    B(x,z,3.723,.94,1.019,.212,0x84827b,light)
   }
  }
  if(five){
   // 正面的 I、心形和 SUDA 竖排，墨色沿用照片中浅色描边。
   for(let dir of [0,PI])at(x,z,dir,()=>{
    lettering(.013,.468,2.704,'SUDA',1.127,.292,0x776f65,true)
    B(0,.469,3.368,.149,.022,.068,0x926554,light)
    for(let t of duo)B(t*.072,.47,3.422,.096,.021,.072,0x926554,light)
    B(0,.463,3.527,.04,.024,.149,0x7e756b,light)
   })
  }
  if(!five)for(let s of duo){
   B(x,z+s*(four?.39:.433),2.289,.496,.044,seven?.752:.341,0x365a83,light)
   for(let k=0;k<3;k++)B(x,z+s*(four?.417:.462),2.368+k*.079,.373-.033*(k%2),.014,.032,0xecebe1,light)
  }
 }
 for(let x of [-4.689*m,3.724*m])column(x,-1.883)
 column(-4.689*m,five?5.101:5.643)
 const shelfX=-m*(half-.338)
 at(shelfX,2.23,m*H,()=>{
  B(0,0,.466,2.451,.496,1.109,0xbdbbb0,light)
  B(0,0,1.568,2.564,.645,.096,0xd4d4ce,light)
  for(let t of duo){
   B(t*.598,0,1.664,.948,.412,.043,0x393f3a,light)
   B(t*.598,.237,.717,.969,.025,.548,seven?0x337e85:0x828f8a,light)
   B(t*.598,.261,1.163,.742,.038,.046,chalk,light)
  }
  if(seven){
   for(let t of [-1,0,1])B(t*.914,-.152,1.652,.082,.366,1.685,0x574334,light)
   for(let j=0;j<=4;j++)B(0,-.153,1.766+j*.376,1.934,.398,.064,0x5b4632,light)
   for(let j of [0,2,3])for(let i=-5;i<=5;i++)if(i%4!==0&&(i+j+12)%4)
     B(i*.151,-.153,1.829+j*.376,.117,.211,.223+.023*(i%3),[0xba7546,0x719294,0x937051,0x77905a][(j+i+8)%4],light)
  }else{
   for(let j=0;j<=5;j++)B(.656,-.018,1.655+j*.044,.75,.475,.039,j%2?0x858780:0x9a9d92,light)
   B(-.497,0,1.658,.246,.247,.327,0xdde2df,light)
   B(-.497,0,1.968,.086,.087,.154,0xb9bebb,light)
   B(-.453,0,2.095,.176,.071,.052,0xe1e0da,light)
  }
 })
 eastHallCeiling(id,half,m,front)
}

function eastHallCeiling(id,b,m,front){
 const four=id==='e4',five=id==='e5',dark=five?0x2c3136:0x534e49,lamp=0xfff5da
 const light=69,metal=0x777774
 for(let x of [-4.689*m,3.724*m]){
  B(x,1.388,3.769,.867,16.811,.272,four?0xf1f0e9:dark,light)
  if(four)for(let s of duo)B(x+s*.411,1.382,3.766,.042,16.84,.064,0xd4cdbf,light)
 }
 for(let z of [-5.363,2.233,front-.639]){
  B(0,z,3.766,b*2,.441,.252,four?0xeeeae1:dark,light)
  for(let x of [-2.199,5.917]){
   B(x,z,3.732,1.126,1.132,.239,0xd3d1ca,light)
   B(x,z,3.713,.922,.92,.029,0x7e807c,light)
   for(let j=-4;j<=4;j++)B(x,z+j*.096,3.704,.861,.042,.018,0xbfbfbc,light)
  }
 }
 if(four){
  // 校方 2025 年照片是蓝白色座椅。中央栅格与柜台的深浅分块在改造照片中也很清楚。
  for(let j=-10;j<=10;j++)B(j*.193-.462,1.267,3.906,.077,16.807,.104,0xd9d6cc,light)
  for(let j=-3;j<=3;j++){
   const x=j*2.583-.442
   for(let i=0;i<6;i++){
    const z=-5.823+i*2.802
    B(x,z,3.757,.032,.034,.254,0x6b603b,light)
    B(x,z,3.949,.127,.133,.056,0xae9053,light)
    disc(x,z,3.623,.129,.167,0xcda052,light,5)
    B(x,z,3.602,.153,.157,.039,0xfff3cf,bulb,.226)
   }
  }
  for(let [x,z] of [[-2.91,-3.22],[1.92,4.221],[-6.49,4.221]]){
   B(x,z,3.783,.033,.037,.219,0xc5a460,light)
   for(let j=-2;j<3;j++)disc(x,z,3.369+j*.142,.46-j*j*.044,.148,j===0?0xf13d25:0xe33520,light,6)
   for(let j=0;j<8;j++){
    let a=j*TAU/8
    B(x+cos(a)*.375,z+sin(a)*.375,3.242,.035,.033,.441,0xf89337,light)
   }
   for(let y of [3.014,3.79])B(x,z,y,.314,.333,.085,0xc7904a,light)
   B(x,z,2.867,.159,.129,.221,0xb52d1d,light)
  }
 }else{
  for(let j=-3;j<=3;j++){
   B(j*2.464,1.338,3.929,.105,16.917,.089,0x756e63,light)
   B(0,j*2.471+1.559,3.916,b*2,.111,.113,0x756e63,light)
  }
  for(let j=-2;j<=2;j++){
   const z=five?j*3.267+1.342:j*2.914+1.72
   for(let i=-2;i<=2;i++){
    let x=five?[-7.385,-2.464,.702,5.853,7.862][i+2]:[-6.861,-2.127,.343,3.086,6.874][i+2]
    B(x,z,3.748,.053,.063,.265,metal,light)
    if(five){
     if(abs(i)===2){
      disc(x,z,3.712,.432,.091,0x292c2e,light,8)
      disc(x,z,3.673,.365,.048,0xdbdad5,light,8)
     }else{
      const large=(j+i+8)%2===0
      if(large||i===0)disc(x,z,3.711,large?.671:.43,.077,large?0xb8d3e2:0xd3d0c6,light,11)
      const r=large?1.139:.901
      ring(x,z,3.655,r,.145,.141,0x212426,light,17)
      ring(x,z,3.608,r,.096,.059,0xfffcdf,bulb,17)
     }
    }else if(abs(i)===1&&abs(j)===0){
     disc(x,z,3.66,.935,.108,0x252a2c,light,13)
     disc(x,z,3.625,.86,.061,0x9bbee0,light,14)
     ring(x,z,3.609,.71,.034,.029,0x487d9a,light,14)
    }else{
     // 蜂巢状灯架。实心灯、空框和伸向相邻灯组的灯条。
     const solid=(j+i+8)%3!==0
     for(let n of [-1,0,1]){
      const cx=x+n*1.004,cz=z+(n===0?0:.574)
      if(abs(cx)>b-.609||abs(cz+1.883)<1.051&&(abs(cx-4.689)<1.029||abs(cx+3.724)<1.028)||abs(cz-5.643)<.892&&abs(cx-4.689)<1.043)continue
      ring(cx,cz,3.682,.577,.112,.127,0x323335,light,6)
      ring(cx,cz,3.637,.572,.081,.062,0xfff8e2,bulb,6)
      if(n===0&&solid)for(let k=-4;k<=4;k++){
       let width=k===0?1.173:1.173-.127*abs(k)
       B(cx,cz+k*.111,3.65,width,.115,.069,0xfcecc3,light)
      }
     }
     if(abs(z+1.887)>.79||abs(x+3.724)>.56)B(x,z-.898,3.656,.064,.687,.064,lamp,bulb,.72)
    }
   }
  }
 }
 // 窗前的窄跨。灯具中心避开能走动的地方。
 const x=-3.91*m
 for(let j=-1;j<=1;j++){
  let a=x+j*2.79
  if(four){
   B(a,front+1.774,3.483,.039,.036,.294,0x7d7055,light)
   B(a,front+1.774,3.284,.229,.224,.219,0xc59445,light)
   B(a,front+1.774,3.24,.167,.161,.052,lamp,bulb,.71)
  }else{
   ring(a,front+1.812,3.597,.735,.124,.143,dark,light,five?17:6)
   ring(a,front+1.812,3.554,.737,.089,.055,lamp,bulb,five?17:6)
  }
 }
}
