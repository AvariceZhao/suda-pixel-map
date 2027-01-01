// 天赐庄本部、东区的配套建筑。照片以各处开放时间内能够核对的形状为准。

// 校方位置图将交行标在东区小河东岸。北端窄台阶式轮廓来自地图，正面取东21宿舍交付时的远照。
function dongQuBank(){
 const pale=0xeeeae1,edge=0xd68d68,roofC=0x44464b,blue=0x174981
 const black=0x262c32,frame=0xbac1bd,stoneC=0xb8b2a9,glass=0x395566
 function wing(x,z,w,d,h){
  cover(x,z,w+.086,d+.064)
  B(x,z,0,w,d,.351,0x999790,stone)
  B(x,z,.35,w,d,h-.35,pale)
  B(x,z,h,w+.077,d+.074,.171,edge,cornice)
  B(x,z,h+.164,w-.128,d-.127,.036,roofC,roofFelt)
 }
 wing(-5.267,-.026,1.849,6.846,3.463)
 wing(5.237,-.527,1.711,6.245,3.761)
 wing(3.939,-3.683,2.33,3.846,4.009)
 wing(-5.489,-3.869,1.565,1.184,3.716)
 // 营业厅中央进深比两边大，门内退。深色平屋面只有细压边。
 cover(.018,.037,8.727,8.247)
 B(.018,-.535,0,8.708,7.002,.319,0x9c9f98,stone)
 B(.018,-.535,.313,8.708,7.002,4.809,pale)
 for(let s of duo)B(.018+s*4.178,3.586,0,.352,1.242,5.12,pale)
 B(.018,3.584,2.94,8.017,1.246,2.176,pale)
 B(.018,.099,5.118,8.366,7.91,.099,roofC,roofFelt)
 for(let s of duo){
  B(.018+s*4.251,.088,5.113,.217,8.26,.241,pale)
  B(.018+s*4.251,.088,5.354,.276,8.322,.094,edge,cornice)
  B(.018,.086+s*4.024,5.109,8.304,.211,.234,pale)
  B(.018,.086+s*4.024,5.344,8.354,.281,.103,edge,cornice)
 }
 B(-1.072,-2.612,5.216,.12,.15,.296,0xb3b6b4)
 B(2.458,2.486,5.218,.212,.193,.134,0x787770)
 B(.016,4.291,3.687,8.155,.36,.854,blue)
 B(.019,4.452,3.552,8.116,.074,.189,0x146caa)
 lettering(.071,4.502,4.207,'交通银行',3.566,.618,milk,false,true)
 lettering(.071,4.502,3.822,'BANK OF COMMUNICATIONS',3.427,.13,0xc6d6e1,false,true)
 B(.018,4.225,3.057,8.091,.349,.49,0x171c22)
 for(let i=0;i<9;i++){
  let x=(i-4)*.837
  B(x,4.427,3.208,.512,.064,.178,0xe52d21,bulb,.708)
  B(x+.122,4.447,3.146,.334,.059,.042,0x9b2322)
 }
 B(.021,4.289,2.9,8.139,.746,.155,edge,cornice)
 B(.022,4.599,2.863,8.132,.162,.069,0xd5cdbf)
 // 门外支柱、门框、玻璃上的告示和拉手。
 B(.01,3.28,.201,8.064,.181,2.727,black)
 for(let i=0;i<8;i++){
  let u=(i-3.5)*.986
  B(u,3.386,.285,.934,.081,2.462,i===3||i===4?glass:0x41535a,pane,.615)
  B(u-.476,3.43,.264,.064,.162,2.497,frame)
  if(i<3||i===6){
   B(u,3.469,1.154,.495,.044,.665,0xe0ded5)
   B(u,3.498,1.632,.442,.032,.077,i===0?0x984735:0x5886a7)
  }
 }
 B(.02,3.421,2.416,7.962,.166,.079,frame)
 B(.02,3.45,.224,7.967,.157,.094,frame)
 for(let s of duo){
  B(.021+s*.146,3.574,.978,.053,.094,.729,0xd9cbb4)
  B(s*2.561,3.767,2.865,.307,.268,.075,0xfff0c9,bulb,.81)
 }
 B(.012,3.88,.015,8.165,1.84,.279,stoneC,stone)
 B(.012,4.996,.012,8.313,.449,.126,0xc7c2bb,stone)
 // 低矮西跨也有一条蓝色门额；东侧是退后的短白墙。
 B(-5.267,3.417,.181,1.61,.126,2.514,0x5d6057,curtain,.25)
 B(-5.262,3.49,2.472,1.813,.135,.481,blue)
 for(let i=0;i<4;i++)B(-5.806+i*.339,3.571,2.679,.198,.054,.043,0xb8c7ce)
 for(let x of [-5.794,-5.269,-4.746])B(x,3.489,.199,.055,.109,2.326,0x93968c)
 B(-5.264,3.795,.01,1.842,.846,.16,stoneC,stone)
 B(5.266,2.624,.204,1.397,.072,3.412,0xe8e4db)
 for(let j=0;j<3;j++){
  B(-3.182+j*2.079,-4.083,2.376,1.497,.143,1.584,glass,sash,.288+j*.097)
  B(6.126,-2.392+j*1.861,1.333,1.272,.103,1.407,glass,sash,.284, H)
 }
 B(-6.231,-.167,1.603,.119,2.909,1.226,glass,sash,.282)
 B(2.629,-4.214,.363,1.213,.39,2.436,0x657077)
 B(-2.597,-4.359,.125,1.147,.624,.713,0xe6e4dd,condenser)
}

// 数信处办公楼和服务大厅。平面北端错一跨，南侧留出东西向的校内通道。
// 学校仅公布了入口位置图。灰顶以俯视影像为准，立面、窗格与门牌位置按校园低层服务用房示意。
function eastDataOffice(){
 const plaster=0xd9d6cb,frame=0xabaca6,sashC=0x536e78,dark=0x56636a
 function mass(x,z,w,d){
  cover(x,z,w+.119,d+.114)
  B(x,z,0,w,d,.324,0x8c9189,stone)
  B(x,z,.324,w,d,6.641,plaster,stone)
  B(x,z,3.247,w+.121,d+.137,.174,0xb8b8ae,cornice)
  B(x,z,6.861,w+.311,d+.31,.319,0x989990,cornice)
  B(x,z,7.18,w+.12,d+.12,.076,0x8e9091,roofFelt)
 }
 mass(0,1.784,11.629,7.042)
 mass(2.198,-3.534,7.233,3.594)
 for(let [x,z,w,d] of [[0,5.243,11.704,.191],[5.713,-.022,.186,10.437],[-5.719,1.799,.191,6.962],[2.174,-5.248,7.277,.192],[-3.627,-1.673,4.325,.157],[-1.328,-3.481,.204,3.569]]){
  B(x,z,7.252,w,d,.316,0xc5c3ba)
  B(x,z,7.563,w+.036,d+.051,.064,0x868882,cornice)
 }
 function bays(x,z,a,n,w,idx=-1){
  at(x,z,a,()=>{
   const span=w/n
   for(let j=0;j<n;j++)for(let i=0;i<2;i++){
    if(j===idx&&!i)continue
    const u=(j+.5-n*.5)*span,y=.931+i*3.309
    B(u,.059,y,span*.755,.144,1.949,dark)
    B(u,.14,y+.052,span*.705,.077,1.819,sashC,sash,.223+.135*((j+2*i)%4))
    B(u,.09,y-.106,span*.802,.251,.132,0xbdbbb1,cornice)
   }
  })
 }
 bays(0,5.305,0,3,11.278,1)
 bays(5.8145,0,H,3,10.087)
 bays(-5.8145,1.784,-H,2,6.773)
 bays(2.198,-5.331,PI,2,6.914)
 bays(-3.612,-1.737,PI,1,3.463)
 bays(-1.421,-3.533,-H,1,3.286)
 at(0,5.46,0,()=>gateGlass(3.106,2.857,.394,0x3a505a,frame))
 B(0,5.431,2.869,3.106,.271,.539,0x4e656e,curtain,.254)
 B(0,5.529,3.392,3.144,.138,.129,0x9da09c)
 B(0,6.01,3.571,4.141,1.664,.19,0x797e79,cornice)
 B(0,6.821,3.401,4.177,.117,.554,0x3f6479)
 lettering(0,6.902,3.681,'服务大厅',2.316,.477,milk)
 B(0,5.773,.012,3.835,1.122,.168,0xbcb8ad,stone)
 B(0,6.532,.012,4.101,.442,.087,0xb2afa7,stone)
 B(-1.956,5.347,1.059,.46,.147,1.537,0xbeb291,cornice)
 lettering(-1.956,5.448,1.833,'数信处',1.152,.346,0x242a2a,true)
 for(let x of [-5.457,5.477])B(x,5.368,.113,.091,.138,6.714,0x7c837e)
 for(let z of [-3.349,.008,3.349])B(6.086,z,3.566,.593,1.138,.741,0xd1d1c6,condenser)
 for(let i=0;i<2;i++)B(3.213+i*1.423,-3.235,7.255,1.091,1.392,.746,0xc8c9bf,condenser)
}

// 位置图上河西后勤二号楼东端是一座独立窄楼。小平顶偏米灰，西沿三处暗点按风帽处理。
function eastConstructionOffice(){
 const lime=0xe6e1d5,cap=0x78766e,plinth=0x928e85,glass=0x526c76,off=0xb4b5ad
 const w=9.554,d=15.907,t=7.271
 cover(0,0,w+.143,d+.169)
 B(0,0,0,w+.148,d+.143,.494,plinth,stone)
 B(0,0,.486,w,d,t-.479,lime)
 B(0,0,3.738,w+.179,d+.177,.162,0xc4beb0,cornice)
 B(0,0,t-.347,w+.234,d+.241,.255,0xb8b3a7,cornice)
 B(0,0,t-.091,w+.283,d+.29,.189,0xb8b3a7,cornice)
 B(0,0,t+.096,w-.211,d-.225,.088,0xbcb9ad,roofFelt)
 for(let s of duo){
  B(s*(w*.5-.024),0,t+.102,.221,d+.151,.381,0xcac4b7,stone)
  B(s*(w*.5-.024),0,t+.481,.273,d+.179,.092,0xe2dbca,cornice)
  B(0,s*(d*.5-.042),t+.102,w-.268,.239,.379,0xcfcbbd,stone)
  B(0,s*(d*.5-.042),t+.479,w-.216,.254,.095,0xe1dacc,cornice)
 }
 for(let i=-1;i<=1;i++){
  B(-3.535,i*4.497,t+.174,.943,.939,.154,0xa69f91)
  B(-3.535,i*4.497,t+.321,.768,.754,.317,0x666560,screenWall)
  B(-3.535,i*4.497,t+.627,.896,.873,.089,0x494d4e,roof)
 }
 function lite(x,y,width,tone){
  B(x,.061,y,width,.134,1.896,0x616b6a)
  B(x,.136,y+.073,width-.134,.067,1.745,glass,sash,tone)
  B(x,.132,y-.094,width+.214,.263,.108,off,cornice)
 }
 for(let s of duo){
  at(0,s*d/2,s>0?0:PI,()=>{
   for(let j=-1;j<=1;j++)for(let i=0;i<2;i++){
    if(s>0&&!i&&!j)continue
    lite(j*2.994,1.303+i*3.244,1.981,.286+.147*i+.133*j)
   }
  })
  at(s*w/2,0,s*H,()=>{
   for(let j=-2;j<=2;j++)for(let i=0;i<2;i++){
    let x=j*3.137
    if(j===-s&&i){
     B(x,.045,4.446,2.363,.117,2.06,0x597785,curtain,.42)
     B(x,.141,5.311,2.37,.128,.068,0x717f81)
    }else lite(x,1.257+i*3.373,2.168,.319+.101*((j+i+4)%4))
    if(i&&(j+2)%2===0)B(x,.343,3.821,1.142,.695,.766,0xe1e1d8,condenser)
   }
   for(let p of duo)B(7.653*p,.116,.122,.106,.114,6.887,0x696e69)
  })
 }
 at(0,8.07,0,()=>gateGlass(2.448,2.887,.312,0x395360,off))
 B(-1.584,8.037,1.035,.385,.119,1.693,0xc3b699,cornice)
 lettering(-1.584,8.123,1.883,'基本建设处',1.469,.275,0x383932,true)
 B(0,8.717,3.084,4.071,1.721,.156,cap,cornice)
 B(0,8.717,3.234,4.168,1.778,.065,0x858889,roof)
 B(0,8.599,.003,3.729,1.421,.254,0xb6b4aa,stone)
 B(0,9.491,.003,4.067,.428,.122,0xc3beb2,stone)
 for(let x of duo){
  B(x*1.816,9.261,.247,.083,.086,2.883,0x545c5f)
  B(x*.841,8.744,3.012,.353,.314,.073,0xefe4c5,bulb,.523)
 }
}

// 东吴桥东头办公室、银行和教工餐厅的临河一侧。
// Walkway along the bank and the windows. Raised long courses meet the
// slant of the street; two full-depth openings remain beside the planters.
function culturePaving(){
 const edge=x=>x<397?45.137+(397-x)*.14461-5.284:45.137+.01772*(x-397)-5.278
 for(let [a,b,maxZ,skip] of [[374.553,381.787,34.466,0],[381.787,388.387,34.471,1],[388.387,407.789,37.621,2]]){
  const n=ceil((b-a)/1.72),W=(b-a)/n
  for(let i=0;i<n;i++){
   const x=a+W*i,u=x+W,s=edge(x),q=edge(u)
   const y=.129
   const L=skip===1?38.694:s-.484,R=skip===1?38.694:q-.484
   const t=skip===2&&i===n-3
   const k=t?min(R-.045,38.478):maxZ
   function tile(l,r,l0,r0){
    if(l>=l0||r>=r0)return
    landQuad([x,y,l],[x,y,l0],[u,y,r0],[u,y,r],[0,1,0],0xc4bdb1,120)
    for(let z of [[l,r,-1],[l0,r0,1]]){
     let p=[[x,-.035,z[0]],[u,-.035,z[1]],[u,y,z[1]],[x,y,z[0]]]
     landQuad(...(z[2]<0?p.reverse():p),[0,0,z[2]],0x999487,6)
    }
   }
   tile(maxZ,maxZ,t?k:L,t?k:R)
   const mid=(x+u)*.5
   B(mid,(q+s)*.5-.182,-.014,hypot(W,s-q)-.013,.379,.206,0xbfb8aa,6,0,atan2(s-q,W))
   if(t||skip===1){
    const h=t?38.468:38.711
    B(mid,h+.48,-.006,W-.013,.944,.14,0x756047,105)
    B(mid,h-.039,-.008,W-.017,.107,.167,0xb1ada0,6)
   }
  }
 }
}
function bookWindowsStreet(){
 const old=seed;seed=407312
 groundKeep(390.664,38.9,34.695,4.195)
 // Short purple-leaf hedges under the bank sign frame the paved gap.
 for(let [x,z,n] of [[375.604,40.853,4],[380.582,40.511,3]]){
  at(x,z,.1436,()=>{
   const w=.551*n
   B(0,0,-.017,w,.819,.22,0xaba596,stone)
   B(.019,.015,.194,w-.085,.708,.275,0x617934,pine)
   for(let i=0;i<n;i++){
    const u=(i+.5)*.551-w*.5
    B(u,-.094,.431,.555,.811,.332+.12*sin(3.11*i+x),i%3===1?0x603543:0x542d39,pine)
    B(u-.046,.284,.327,.573,.276,.239+.064*sin(z+i),i%2?0x678730:0x729141,pine)
   }
  })
 }
 // Curved street return and a compact disc luminaire, not the bridge lantern.
 at(390.219,39.916,0,()=>{
  B(0,0,0,.377,.358,.286,0x494942,6)
  B(0,0,.274,.157,.159,3.47,0x555855)
  B(0,0,3.734,.069,.068,.618,0x596259)
  overheadBar(0,0,4.076,0,.274,4.381,.091,0x575e5b)
  for(let k=0;k<4;k++){
   B(0,.325,4.311,.587,.639,.086,0xfbeec9,bulb,.37,k*.392699)
   B(0,.325,4.39,.681,.729,.136,0x3b403e,6,0,k*.392699)
   B(0,.325,4.526,.516,.561,.049,0x797e71,6,0,k*.392699)
  }
 })
 at(394.569,39.243,0,()=>parkedCycle(0,0,-1.323,0x916885,true),.127)
 for(let [x,z,a,c] of [[400.597,41.884,H-.024,0xf1f0e8],[407.353,42.021,H-.052,0x282f39]]){
  at(x,z,a,()=>roadSedan(c),.037)
  soft(x,z,6.175,2.831,-.023,.936)
 }
 // The left bank is the other willow visible above the black rail.
 at(360.907,36.616,-1.742,()=>eastBankWillow())
 busy.push([360.907,36.616,5.838]);treeCount++
 seed=old
}
function eastServiceYards(){
 const saved=seed
 seed=10355293
 // 后勤楼和基建处之间保留林下通道。小门前两道铺装接原有树列。
 reserve(344.083,28.351,33.11,21.731,.126)
 rect(345.29,35.776,21.546,8.745,'#bdbcb1',.126,.527)
 rect(346.924,39.472,5.571,7.877,'#c5c1b6',.126,.273)
 rect(335.846,25.555,4.346,33.327,'#bdb7aa',.126,.628)
 rect(344.574,14.112,27.751,3.761,'#bfb8aa',.126,.382)
 rect(359.16,22.917,3.948,24.745,'#bfb8aa',.126,.245)
 rect(355.871,34.447,14.01,3.368,'#c7beb1',.126,.422)
 for(let [x,z,h,t] of [[354.532,35.4,7.479,.334],[335.924,36.474,8.789,.277],[330.638,22.237,9.288,.253],[339.12,33.646,10.643,.423],[353.485,26.489,9.936,.349],[354.108,20.166,9.895,.413],[348.88,10.172,8.76,.274],[330.225,14.504,9.454,.327],[310.877,17.042,9.643,.285],[295.742,20.197,10.494,.417],[281.991,15.758,11.735,.29],[339.213,10.452,8.484,.493]])tree(x,z,h,t,{trunk:.754})
 hedge(338.973,26.43,339.716,31.213,.791,.737,0x497a45)
 hedge(353.679,28.981,354.132,31.672,.918,.773,0x537438)
 hedge(312.664,32.452,321.013,31.388,.754,.659,0x5f873c)
 hedge(290.483,35.211,299.542,34.065,.757,.713,0x65863e)
 for(let x of [301.893,310.205])bush(x,35.621+(301-x)*.125,1.452,0x548143)
 // 灰顶服务大厅前的窄院和短桥。原有小河的西栏保留，东岸近桥处补细绿栏。
 reserve(385.048,-4.184,23.528,15.249)
 rect(383.73,1.922,20.492,3.821,'#c5c3b8',0,.219)
 rect(387.98,-4.795,2.061,14.16,'#c0baae',0,.413)
 rect(389.514,-10.828,16.316,1.844,'#b9b5aa',0,.267)
 for(let j=0;j<8;j++)rect(380.927,1.195+j*.354,4.97,.049,'#a7a397')
 function iron(x,z,u,v,n){
  const run=hypot(x-u,z-v),line=0x407b6d
  at((x+u)/2,(z+v)/2,atan2(z-v,u-x),()=>{
   B(0,0,.325,run,.064,.656,0x477669,52)
   for(let i=0;i<=n;i++){
    const a=run*(i/n-.5)
    B(a,0,.329,.095,.122,.852,line)
    B(a,0,1.18,.152,.152,.081,0x8aaba0,cornice)
   }
   for(let y of [.396,.963,1.127])B(0,0,y,run+.073,.081,.067,line)
  })
 }
 iron(372.984,-11.901,372.984,2.39,5)
 iron(372.984,7.664,372.984,41.748,10)
 B(374.886,41.746,.011,3.91,.28,.352,0xa8a291,stone)
 iron(372.984,41.746,376.733,41.746,1)
 // 银行两端低翼之间留门前通道。宿舍侧影像里的弧头树池和黑色双球灯在右手边。
 reserve(382.313,23.814,17.034,34.862)
 rect(382.685,36.355,17.651,12.585,'#c8c6b9',.073,.416)
 rect(379.117,15.691,10.573,16.731,'#bcb8ab',0,.401)
 rect(387.59,21.362,2.619,29.563,'#bbb7ac',0,.219)
 rect(393.805,39.323,24.841,4.407,'#c2beb4',.068,.452)
 for(let j=0;j<9;j++)rect(381.041,34.567+j*.872,13.541,.054,'#a09e91')
 for(let x of [378.452,382.561])B(x,35.337,.027,.147,.146,.728,0x858782)
 for(let [x,z,h,t] of [[374.562,-9.083,8.367,.362],[389.772,-5.643,9.548,.462],[391.506,.484,11.342,.281],[395.693,-3.742,8.45,.24],[385.951,13.821,10.743,.412],[378.263,14.735,9.411,.307],[381.323,20.225,10.251,.554],[374.628,19.585,8.911,.227],[386.427,36.567,10.269,.395],[404.279,39.282,9.362,.487]])tree(x,z,h,t,{trunk:.692,crown:.90})
 at(385.085,39.724,.097,()=>{
  B(.172,0,.013,6.205,1.332,.212,0xaaa694,stone)
  B(.183,0,.226,5.953,1.127,.189,0x647d45,2)
  for(let s of duo){
   for(let k=0;k<4;k++){
    B(.175+s*3.023,0,.013,1.147,1.148,.184,0xaca699,stone,0,k*PI/8)
    B(.175+s*3.011,0,.198,.956,.953,.211,0x678143,2,0,k*PI/8)
   }
   for(let j=-2;j<=2;j++){
    B(.174+s*1.918+j*.393,-.045,.396,.411,.919,.339+.053*sin(7.83*j),j%2?0x522e38:0x613846,pine)
    B(.172+s*1.891+j*.391,.447,.402,.433,.282,.115+.048*sin(8.13*j),0x78913d,pine)
   }
  }
  B(.452,0,.181,.262,.267,.533,0x434847)
  B(.452,0,.686,.109,.108,2.123,0x3c4545)
  for(let s of duo){
   let x=.452+.39*s,y=2.743+s*.199
   overheadBar(.452,0,y-.35,x,0,y,.067,0x414948)
   B(x,0,y-.069,.229,.23,.093,0x313736)
   B(x,0,y,.357,.357,.353,0xe4e7df,bulb,.541)
   B(x,0,y+.026,.404,.403,.287,0xe9ece4,bulb,.541,.787)
  }
 })

 // 教育超市东立面。两株行道树在门廊外，浅色方砖沿路收边，电瓶车靠两端停放。
 reserve(408.319,24.915,10.286,29.498)
 rect(407.856,24.763,10.671,28.538,'#cbc8bd',0,.432)
 for(let k=0;k<36;k++)rect(408.672,10.991+k*.773,8.846,.052,'#aaa69a')
 for(let k=0;k<11;k++)rect(405.033+k*.747,24.796,.051,28.164,'#b9b4a7')
 for(let [tx,tz,h,t] of [[411.344,17.733,9.816,.233],[411.251,31.372,10.146,.423],[410.462,12.25,9.261,.345],[410.561,36.953,8.875,.537]]){
  B(tx,tz,.012,1.509,1.501,.123,0xaca694,stone)
  B(tx,tz,.124,1.237,1.26,.047,0x746852)
  if(tz<13||tz>35){
   tree(tx,tz,h,t,{crown:1.04,trunk:.628})
   continue
  }
  // 两株老树的主枝在雨檐前分叉，树冠抬高，露出下面的深色招牌。
  B(tx,tz,.031,.363,.379,3.983,0x684834)
  B(tx,tz,.088,.451,.449,.351,0x725741)
  for(let i=0;i<4;i++){
   let a=H*i+(tz>25?.24:.668),u=tx+1.433*cos(a),v=tz+1.431*sin(a),y=5.114+i*.241
   overheadBar(tx,tz,3.579,u,v,y,.226,0x624735)
   overheadBar(u,v,y,u+.945*cos(a),v+.972*sin(a),y+1.173,.151,0x6d4e39)
   B(u,v,y+.262,2.516,2.329,2.482,i%2?0xe9ece7:0xd3d8d1,leaf,t)
   B(u+.733*cos(a),v+.686*sin(a),y+.927,2.164,2.171,1.451,0xf0f2ef,leaf,t+.035)
   B(u-.201,v-.191,y+2.319,2.346,2.465,1.074,0xeeefec,leaf,t)
  }
  B(tx,tz,h*.625,4.114,4.673,2.828,0xe8eae7,leaf,t)
  B(tx+.146,tz+.389,h*.853,3.498,3.637,1.754,0xf8f7f5,leaf,t+.017)
  soft(tx,tz,6.138,5.755,0,.84)
  busy.push([tx,tz,2.856]);treeCount++
 }
 for(let j=0;j<4;j++)parkedCycle(410.821+.089*sin(j),13.585+.84*j,(j%3)*.094-.514,[0x5c8b88,0x872920,0x6a7176,0x2c615a][j],j%2===1)
 for(let j=0;j<4;j++)parkedCycle(410.779+.138*sin(j),32.914+.833*j,-.266-.101*j,[0x386986,0x417673,0x423b31,0x2b4458][j],j%2===0)
 for(let j=0;j<3;j++)parkedCycle(407.85-.899*j,37.44,H+.23+.078*j,[0x3f605e,0x765142,0xb4b0a3][j],j%2===0)
 // 东区主干道实拍细节（p1 268s/270s/272s/275s/290s/300s）：交行前高清3D黄色网格禁停线、东吴桥东落坡黄色实线（在网格线前收止，避免压过网格与斑马线）、四食堂门前减速带与消防通道黄框。
 yellowGrid(378.032,47.871,5.926,7.789,.1436,[2.784,4.857])
 pavementLabel(378.032,47.871,4.857,2.784,.1436-H,['消防车道','禁止占用'],0xe9b94a)
 pavementLabel(415,-27.5,3.848,3.467,0,['消防通道','禁止停车'],0xdcb84a)
 speedBump(415,-18.964,5.473,0)
 // 实拍 p1_275s：过斑马线东侧北缘平行车位（两席，避开斑马线与教超树池）
 bookWindowsStreet()
 eastBridgeLanding()
 eastCanteenStreet()
 seed=saved
}

// The geometry after 04:25 in the ride is still a railed bridge. The
// newer dorm is complete. Keep the permanent mirror, not the temporary
// blue warning for works vehicles seen while the site was fenced.
function eastBridgeLanding(){
 const steel=0x515b59,red=0xcf3435,yel=0xe8bc4d
 // Slim wrapped height bar. The upright at the canal end rests on the
 // paving, the south end of the tube projects a little beyond its post.
 at(374.861,48.317,.1436,()=>{
  let h=3.986
  for(let s of duo){
   const z=4.653*s
   B(0,z,-.027,.279,.281,.238,0x848581,stone)
   B(0,z,.207,.182,.187,.047,0x525451)
   B(0,z,.241,.114,.114,h-.248,yel,118,1)
   for(const y of [.397,2.576,3.832])B(0,z,y,.155,.154,.077,0x8e8880,6)
   B(0,z,h-.034,.149,.158,.141,yel,6)
   overheadBar(0,z,3.793,0,z-.211*s,h,.052,0x60605d)
  }
  B(0,.043,h,.118,9.573,.118,0xf1cc56,118)
  // Yellow paired sign by the northern post, visible on the ride west.
  // The left column is legible in the east-campus vlog. The soft characters
  // of the warning on the right are represented by a short equivalent.
  at(.031,-5.273,H,()=>{
   const ink=0x382c1d
   B(0,0,.022,.078,.066,3.395,0x525856,6)
   B(0,0,1.984,1.031,.092,1.437,ink,6)
   B(0,.038,2.009,.981,.059,1.388,0xe8b546,6)
   B(0,.072,2.042,.018,.029,1.317,0x81602c,6)
   lettering(-.237,.09,2.701,'看手机 听耳机',1.267,.183,ink,true)
   lettering(.237,.09,2.701,'走路骑车要当心',1.267,.183,ink,true)
   B(0,0,.004,.219,.242,.137,0x848278,stone)
  })
 })
 // A red yield triangle sits outside the railing, looking back up the ramp.
 at(365.311,53.742,.1436-H,()=>{
  B(0,0,.041,.307,.318,.143,0x909282,stone)
  B(0,0,.174,.081,.083,3.557,0x8c9390)
  for(let y of [2.907,3.465])B(0,.045,y,.169,.121,.082,steel)
  B(0,.113,2.736,1.017,.061,.893,0xc92329,117)
  lettering(0,.152,3.308,'让',.362,.341,0x212524)
 })
 // The ribbed reverse is what a rider sees. A smaller pale reflective disc
 // on the other side looks diagonally across the junction.
 at(372.461,53.951,-H+.521,()=>{
  B(0,0,.048,.289,.281,.173,0x898881,6)
  B(0,0,.219,.079,.084,2.821,steel)
  B(0,-.144,2.337,1.069,.12,1.069,red,117,1)
  B(0,-.216,2.419,.905,.037,.905,0xe8dbc0,117,2)
  for(let j=0;j<8;j++){
   const a=j*PI*.25
   overheadBar(.091*cos(a),-.086,2.864+.091*sin(a),.469*cos(a),-.086,2.864+.469*sin(a),.042,0xde5b54)
  }
  B(0,-.069,2.789,.169,.172,.142,0x808780)
  B(0,.027,2.811,.143,.067,.091,0x747874)
 })
 // Galvanized railing over the small channel, at the far end of the stone curb.
 for(let s of duo)at(372.362+.53*s,48.719+s*3.644,.146,()=>{
  const z=.014+s*.045
  B(0,z,.276,1.402,.303,.044,0x454844)
  for(let k=-6;k<=6;k++)B(k*.109,z,.319,.038,.298,.022,0x757673,6)
 })


 // 6) 兴吴路 / 四食堂南口校园导向指路牌（p1 285s 对角转角）
 at(418.7,40.2,-H,()=>{
  B(0,0,.008,.36,.36,.16,0x99978f,stone)
  B(0,0,.16,.12,.12,3.10,0x434a4d)
  for(let [y,txt,dir] of [[2.88,'东区食堂 ↑',0],[2.46,'东区浴室 ↑',0],[2.04,'凌云楼 →',1],[1.62,'← 东吴桥',-1]]){
   B(dir*.22,.02,y-.16,1.38,.08,.32,0x274d6e)
   B(dir*.22,.02,y+.15,1.38,.09,.04,0xc9b482)
   lettering(dir*.22,.07,y,txt,1.18,.18,0xf4f0e5,false,false,true)
  }
  B(0,0,3.26,.22,.22,.12,0xc9b482,6)
 })
}

// 东区食堂宿舍轴线（x=415）实拍街道家具（p1 285s/290s/295s/305s/315s & p2 02:30 & p3 09:10-10:00）：
// 红白弹性警示柱、三座红色社会主义核心价值观立牌、双联玻璃公告栏、绿色旧衣回收箱与垃圾桶、
// 绿/白/红三组快递柜、带橙色充电桩的电动车充电棚。
function eastCanteenStreet(){
 const stoneC=0xc2bfb2,red=0xb82e29,cream=0xf2eee5,darkRoof=0x3f4347
 // Four canteen to the bathhouse. The stones, tree wells and safety
 // strips are visible in both directions of the walk (cut 04:45–05:20).
 const white=0xece9de,iron=0x494f4e
 function flexPost(x,z,paint,light){
  B(x,z,-.018,.199,.216,.152,0x625e57,6)
  for(let i=0;i<6;i++)B(x,z,.128+i*.136,.12,.12,.14,i%2===0?paint:light,6)
  B(x,z,.927,.14,.14,.047,paint,6)
 }
 for(let j=0;j<5;j++)flexPost(411.47-.543*max(0,j-2)**2,-10.88+j*.966,red,white)
 stoneSphere(412.79,-14.326,.446,.023)
 stoneSphere(418.309,-14.235,.401,.043)
 for(let x of [413.963,417.514])flexPost(x,-14.277,0x343735,0xe7ba36)
 // The brick apron and the lozenge-shaped top of the lantern turn with
 // the corner; the narrow advertising panels face the arriving walker.
 for(let [i,x,z] of [[0,418.922,-11.83],[1,420.67,-12.25],[2,421.786,-12.25],[3,422.902,-12.25]]){
  at(x,z,i===0?-.776:-.263,()=>{
   B(0,0,.021,1.019,.404,.209,0x9e9b91,stone)
   for(let s of duo)B(s*.394,0,.202,.078,.12,2.278,0x812338)
   B(0,0,.474,.824,.093,1.98,0xa8203c)
   B(0,0,2.423,.912,.146,.132,0x8a2537,6)
   const cols=[['苏州','大学'],['富强','民主'],['文明','和谐'],['自由','平等']][i]
   for(let s of duo)at(0,.059*s,s<0?PI:0,()=>{
    for(let j of [0,1])lettering(j*.335-.173,.015,1.717,cols[j],.699,.283,0xf9e1c2,true)
    roadDisc(0,.018,.802,.145,.022,0xe4cba7)
   })
  })
 }
 // Recessed lid, return opening, weather cover, instruction sticker and
 // the separate cylindrical receptacle on the canteen side.
 at(410.81,-39.03,H,()=>{
  B(0,0,.035,1.606,1.133,.107,0x96948a,stone)
  B(0,0,.153,1.47,.941,1.584,0x379557)
  B(0,-.128,1.707,1.482,.723,.531,0x58a668)
  B(0,.071,2.135,1.517,1.131,.119,0x99bf8f,6)
  B(0,.412,1.712,1.432,.134,.345,0x225a45)
  B(0,.422,1.697,1.398,.177,.142,0x638f74)
  B(0,.483,.508,1.153,.046,.789,0xd6cea8)
  B(0,.515,.523,1.019,.027,.136,0xa38651,6)
  lettering(0,.526,1.096,'旧衣回收',.913,.168,0x465d4e)
  for(let k=-1;k<2;k++)B(.271*k,.521,.784,.183,.017,.181,k===0?0x82a366:0xb7744e,6)
  for(let t of [0,PI/4])B(1.357,0,.138,.476,.471,1.198,0x355c48,0,0,t)
  B(1.357,0,1.321,.526,.535,.149,0x264536,6)
  B(1.357,.24,1.032,.279,.026,.203,0x1b322e)
  for(let k=0;k<2;k++){
   const x=2.037+k*.553
   B(x,0,.104,.523,.598,1.043,k?0x3e555c:0x6d7672)
   B(x,.296,.848,.41,.048,.182,0x252e2e,6)
   B(x,0,1.136,.55,.626,.084,iron,6)
   B(x,.317,.42,.289,.045,.244,k?0x498586:0xb0aca0)
  }
 })
 // Two public notice cases. The eave overhang is a row of projecting
 // steel arms under a jade-green translucent roof.
 function noticeBoard(x,z,l){
  at(x,z,-H,()=>{
   const n=round(l/2.32),step=l/n
   for(let j=0;j<=n;j++){
    const u=(j-n/2)*step
    B(u,0,-.013,.386,.381,.296,0x9b978c,stone)
    B(u,0,.233,.172,.204,2.527,0x64726d,6)
    B(u,.425,2.627,.115,1.183,.127,0x4c6163,6)
    overheadBar(u,0,2.202,u,.73,2.659,.082,0x506768)
   }
   for(let j=0;j<n;j++){
    const u=(j+.5-n/2)*step,blue=(j%3===0||j===n-1)
    B(u,0,.694,step-.09,.166,1.761,iron,6)
    B(u,.092,.78,step-.221,.043,1.569,blue?0x3a7291:0xcfd5ce)
    B(u,.121,2.096,step-.316,.031,.181,blue?0xc2d8de:0x9a4942)
    for(let i=-1;i<=1;i++){
     const t=u+i*(step-.33)/3
     B(t,.127,1.07,(step-.494)/3,.016,.897,i===1&&blue?0x78abbb:0xe9e5cf)
     for(let b=0;b<3;b++)B(t,.14,1.24+b*.195,(step-.611)/4,.012,.04,0x899497,6)
    }
    B(u,.116,.79,step-.261,.109,.081,0x7c8588,6)
   }
   B(0,.392,2.769,l+.34,1.335,.065,0x548686,6)
   B(0,1.057,2.722,l+.373,.064,.122,0x335457,6)
   for(let j=0;j<2*n+1;j++)B((j-n)*step*.5,.413,2.81,.043,1.292,.029,0x799d9e,6)
  })
 }
 noticeBoard(419.287,-39.12,6.564)
 noticeBoard(419.24,-72.79,7.263)
 noticeBoard(419.237,-54.86,7.486)

 // Green lockers by No. 5, red on the same wall as No. 7, then white
 // on the far side, opposite the blue parcel tent. The door sizes vary.
 parcelBank(405.21,-58.89,H,10.81,0x6da541,0x81ae52,0x3d6a37,0x50595b,0)
 parcelBank(405.93,-87.46,H,11.968,0xa92b3d,0x982639,0x541f29,0x646764,1)
 parcelBank(418.951,-105.387,-H,24.982,0xe1e2db,0xd5d9ce,0x8c9089,0x656d6f,2)

 // Plane trees along both sides of the canteen row. Long branches
 // lean towards the lane, leaving the dorm walls clear at first-floor height.
 for(const [x,z,h,t,r] of [
  [410.61,-18.365,9.84,.493,1.05],[410.67,-34.231,11.252,.64,1.197],
  [419.256,-33.662,10.458,.341,.962],[419.94,-43.683,10.92,.728,.921],
  [419.366,-60.81,10.518,.474,1.146],[419.21,-67.225,10.226,.345,.987],
  [419.547,-77.76,10.121,.665,1.244],[418.998,-86.375,12.027,.42,1.114],
  [420.451,-90.353,12.56,.691,1.276],[421.851,-105.223,10.679,.393,.87],
  [421.304,-114.746,11.574,.43,1.187],[411.531,-124.017,11.38,.367,1.066]
 ]){
  const inCourt=x<412&&z>-50,base=inCourt?.114:.029
  if(inCourt){
   const reach=1.411
   B(x,z,.093,reach,reach,.052,0x73563f,6)
   for(let s of duo){
    B(x+.75*s,z,.065,.116,1.606,.151,0xa09d8b,stone)
    B(x,z+.75*s,.065,1.389,.115,.151,0xaaaa9c,stone)
   }
   for(let i=0;i<8;i++){
    const a=i*.785
    B(x+.512*cos(a),z+.532*sin(a),.134,.429,.402,.296+.065*sin(i),i%2?0x76883a:0x507334,pine)
   }
  }
  tree(x,z,h,t,{crown:r,trunk:.756,lime:base+1.075})
 }
 function globes(x,z,rot){
  at(x,z,rot,()=>{
   const pole=0x3d4440
   B(0,0,.019,.439,.423,.201,0x88897f,stone)
   B(0,0,.207,.283,.279,.824,0xe1dfd0,stone)
   B(0,0,1,.132,.139,3.914,pole)
   B(0,0,4.833,.251,.248,.171,pole)
   B(0,0,4.594,1.494,.109,.108,pole)
   for(let s of duo){
    overheadBar(0,0,4.124,.597*s,0,4.631,.07,pole)
    B(.656*s,0,4.668,.123,.122,.272,pole)
    B(.656*s,0,4.889,.325,.325,.16,0xffe4b2,bulb,.421)
    B(.656*s,0,5.041,.474,.474,.246,0xffefd1,bulb,.481)
    B(.656*s,0,5.28,.308,.307,.127,0xffe6aa,bulb,.401)
   }
   B(0,0,5.012,.085,.082,.247,pole)
  })
  lamps.push([x,5.162,z,3.56])
 }
 globes(418.856,-31.934,H)
 globes(418.732,-64.588,H)
 globes(418.69,-89.219,H)
 // Delivery bikes stand parallel behind the eastern row of trees.
 for(let i=0;i<6;i++)parkedCycle(405.941+.827*i,-75.793+.128*cos(i),-.305+.068*sin(i*5.5),[0x342e2a,0x868d91,0x36606c,0x2e3349,0xc5b7b1,0x5c3c30][i],i%3!==1)
 for(let i=0;i<3;i++)parkedCycle(407.817+.672*i,-64.817+.062*sin(i),.283+.065*cos(i*4.2),[0x40464b,0x812f3c,0x65836b][i],i%2===0)


 // 6) 东侧有顶电动车充电棚 + 橙色充电桩（p2 02:30 & p3 09:10），落在海外3与东2之间开阔空地
 reserve(424.8,-39.0,5.6,8.8)
 rect(424.8,-39.0,5.0,8.2,'#b5b3a9',0,.14)
 at(424.8,-39.0,-H,()=>{
  const w=7.6,d=4.4
  cover(0,0,w,d)
  for(let px of [-3.4,0,3.4])for(let pz of [-1.85,1.85]){
   B(px,pz,.008,.22,.22,.16,0x8e8e86,stone)
   B(px,pz,.16,.11,.11,2.42,0x4b5c63)
  }
  for(let i=-2;i<=2;i++)B(0,i*.92,2.56+.10*(2-abs(i)),w+.5,.96,.12,i%2?0x454d52:0x535c62,6)
  // 橙色充电桩（p2 02:30）
  B(-2.7,-1.55,.01,.28,.24,.18,0x8e8e86,stone)
  B(-2.7,-1.55,.19,.42,.26,1.28,0xe6842c)
  B(-2.7,-1.40,1.02,.28,.04,.24,0x2b3e47)
  // 棚内两排单车/电动车
  for(let j=0;j<6;j++){
   parkedCycle(-2.4+j*1.02,.15+.08*sin(j),.08*cos(j),[0x3e6f7a,0x8a3a30,0x474f54,0x2f5e48,0xd4d2ca,0x46638c][j],j%2===0)
  }
 })
 eastExpressShelter()
 eastBarberShop()
 eastAcademicCourtyards()
}

// 第五/七食堂实拍红色安全横幅立架（p1_308s / p1_314s）与东区八大教学/科研楼前庭院家具：
// 财经楼、文辉楼、文成楼、文思楼、东区教学楼（含红白弹性警示柱）、能源材料院、校医院、金工车间。
function eastAcademicCourtyards(){
 const iron=0x3c4347,wood=0x8c6244,roofC=0x454a4e,cream=0xf3eee3,red=0xb82e29
 // 1) 五食堂与七食堂东沿红色“严禁私拉乱接”安全警示横幅立架（面向东侧 x=415 主干道）
 for(let [bz,txt] of [[-63.045,'严禁私拉乱接电线为电动车充电'],[-90.49,'严禁私拉乱接电线为电动车充电']]){
  at(410.64,bz,H,()=>{
   for(let px of duo)B(px*1.884,0,.069,.321,.332,.162,0x97968e,stone)
   for(let px of duo)B(px*1.884,0,.171,.094,.094,2.153,iron)
   B(0,0,1.42,4.34,.08,.76,red)
   B(0,.046,1.47,4.18,.03,.66,0xc93a32)
   lettering(0,.066,1.80,txt,3.82,.24,0xfff3d4,false,false,true)
   B(0,0,2.24,4.52,.14,.08,0x8f221e,6)
  })
 }
 // 通用庭院家具构件
 function bench(x,z,a){
  at(x,z,a,()=>{
   for(let s of duo)B(s*.72,0,.008,.12,.42,.40,iron)
   for(let k=-1;k<=1;k++)B(0,k*.15,.41,1.86,.11,.06,wood,6)
   B(0,-.19,.58,1.86,.06,.30,wood,6)
  })
 }
 function notice(x,z,a,title='学院公告'){
  at(x,z,a,()=>{
   B(0,0,.008,2.40,.52,.15,0x9b9990,stone)
   for(let s of duo)B(s*1.04,0,.15,.10,.10,2.08,iron)
   B(0,0,.76,2.08,.12,1.24,iron)
   B(0,.065,.84,1.88,.04,1.08,0xe8e5dc)
   B(0,.085,1.60,1.68,.03,.15,0x274f78)
   lettering(0,.096,1.68,title,1.42,.13,cream,false,false,true)
   B(0,.09,1.12,1.64,.03,.46,0xbac9d4)
   B(0,0,2.20,2.56,.64,.12,roofC,cornice)
  })
 }
 function bins(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.008,.96,.52,.10,0xa6a398,stone)
   B(-.23,0,.10,.38,.40,.92,0x3a6e82,6)
   B(.23,0,.10,.38,.40,.92,0x5e6366,6)
   B(-.23,0,1.02,.41,.43,.10,0x2d5868,6)
   B(.23,0,1.02,.41,.43,.10,0x494d50,6)
  })
 }
 function hydrant(x,z){
  B(x,z,.008,.26,.26,.14,0x918f87,stone)
  B(x,z,.14,.18,.18,.52,red,6)
  B(x,z,.66,.22,.22,.08,0xd13e36,6)
  B(x,z,.74,.10,.10,.09,0x8f221e,6)
  for(let s of duo)B(x+s*.13,z,.40,.08,.10,.10,0xc9423a,6)
 }
 function bollLamp(x,z){
  B(x,z,.008,.22,.22,.60,iron,6)
  B(x,z,.60,.18,.18,.22,0xfff0cc,bulb,.30)
  B(x,z,.82,.24,.24,.06,0x2c3236,6)
  lamps.push([x,.71,z,2.5])
 }
 function elasticBollard(x,z){
  B(x,z,.008,.22,.22,.08,0x8e8d85,stone)
  for(let k=0;k<5;k++)B(x,z,.08+k*.17,.11,.11,.17,k%2?cream:red,6)
 }
 // 2) 财经楼（finance）
 bench(654.2,52.8,0);notice(650.2,53.43,0,'东吴商学院');bins(662.2,53.52,0);hydrant(664.2,53.2);bollLamp(656.0,51.8)
 // 3) 文辉楼（wenhui）
 bench(635.2,23.2,PI);notice(643.5,23.2,PI,'文辉楼公告');bins(642.8,18.2,-H);hydrant(643.2,21.0);bollLamp(635.5,24.2)
 // 4) 文成楼（wenc）
 bench(699.2,41.5,0);notice(701.5,45.2,0,'文成楼公告');bins(697.75,45.98,-H);hydrant(699.2,46.36);bollLamp(695.0,42.5)
 // 5) 文思楼（wensi）
 bench(637.5,112.0,0);notice(645.8,113.5,-H,'文思楼公告');bins(645.8,116.2,-H);hydrant(645.5,119.0);bollLamp(637.8,110.2)
 // Original east court street furniture sits beside the western approach.
 bench(714.461,100.901,0);bench(718.831,100.919,0)
 notice(739.098,101.304,0,'东教楼公告');bins(720.942,100.71,0);hydrant(742.996,108.911)
 at(0,0,0,()=>{
  for(let bx of [738.786,740.617,742.433])elasticBollard(bx,111.09)
  bollLamp(737.916,110.71);bollLamp(743.514,110.834)
 },.084)
 // 7) 能源材料院（energy）
 bench(309.5,-20.2,PI);notice(321.5,-20.2,PI,'能源学院');bins(323.5,-21.2,PI);hydrant(307.5,-21.5);bollLamp(311.5,-20.5)
 // 8) 校医院（clinic）
 bench(278.5,-96.0,-H);notice(278.5,-91.0,-H,'校医院公告');bins(278.5,-86.5,-H);hydrant(277.2,-103.0);bollLamp(277.5,-99.0)
 // 9) 金工车间（eastWorks，垃圾桶避开东侧树木 328.85,2.17）
 bench(325.2,2.8,PI);notice(317.0,2.8,PI,'金工车间');bins(327.2,2.8,PI);hydrant(313.8,2.6);bollLamp(322.8,3.2)
}


// 在浴室北墙后保留理发店的临巷小门。箭头和服务点牌在更远的院墙上。
// 巷口、棚下的单车和两处指引有连续画面，内侧门脸的开间为估算。
function eastBarberShop(){
 const cx=393.083,cz=-110.502,cream=0xefece3,roofC=0x525353,blue=0x435966,red=0xba2842
 const steel=0x6f7473,trim=0x827773,ink=0x393e3f
 reserve(cx,cz,7.639,5.423)
 groundKeep(cx,cz,8.661,5.713)
 at(cx,cz,H,()=>{
  cover(0,0,4.643,6.944)
  B(0,0,.012,4.723,7.03,.188,0xa5a29b,stone)
  B(0,0,.196,4.643,6.944,3.643,cream,6)
  B(0,0,3.826,4.853,7.117,.149,0xb7b4ac,cornice)
  B(0,0,3.969,4.728,7.063,.073,roofC,roofFelt)
  B(0,3.516,.24,4.139,.157,3.035,trim,6)
  for(let j=-2;j<=2;j++){
   const x=.8*j,u=j==1||j===2
   B(x,3.593,.36,.741,.06,2.856,u?0x263744:blue,121,u?.584:.641)
   B(x,3.629,2.536,.748,.059,.049,ink,6)
   if(u)B(x+(j===1?.3:-.3),3.667,1.159,.03,.071,.438,0xb6bbb5,6)
   else B(x,3.622,.31,.745,.052,.493,0xbec0bb,6)
  }
  B(.958,3.781,.028,2.162,.473,.15,0xb4ada4,stone)
  B(0,3.652,3.321,4.477,.354,.461,red)
  lettering(0,3.857,3.542,'东区美发店',2.474,.296,0xf7efdb)
  B(0,3.745,3.983,4.752,.755,.094,0x7a7372,cornice)
  B(0,4.067,3.918,3.942,.056,.054,0xffdeb1,bulb,.643)
  const [lx,lz]=dot(0,4.062)
  lamps.push([lx,Y+3.932,lz,2.563])
  for(let i=-1;i<=1;i++){
   B(2.323,2.193*i,1.514,.08,1.362,.875,0x8d8a7e,6)
   B(2.368,2.193*i,1.581,.053,1.231,.748,0x557078,sash,.383)
  }
  B(2.592,1.282,1.369,.459,.849,.644,0xd9d8d0,condenser)
 })
 // North wall and the actual shelter outside it. Keep the southern access
 // lane clear to the rear of the bathhouse and towards the west.
 at(409.155,-125.167,0,()=>{
  B(0,.041,1.03,1.931,.071,.964,red,6)
  B(0,.087,1.041,1.912,.028,.027,0xf5ebcf,6)
  lettering(0,.101,1.707,'理发店',1.713,.471,0xfffaec)
  lettering(.132,.101,1.265,'师生服务点',1.293,.172,0xfdf2df)
  B(-.674,.108,1.214,.227,.033,.075,0xf8f6e9,6)
  for(let s of duo)overheadBar(-.817,.107,1.25,-.714,.107,1.25+s*.104,.044,0xf8f6e9)
 })
 groundKeep(408.876,-119.312,7.659,10.005)
 // The shuttered white booth steps out in front of the bicycle shelter.
 at(407.199,-116.367,H,()=>{
  cover(0,0,2.234,3.412)
  B(0,0,.011,2.234,3.412,2.587,0xdadbd4,6)
  for(let x of [-.431,.585]){
   B(x,1.729,.019,.98,.09,2.353,0x717774,6)
   for(let j=0;j<21;j++)B(x,1.774,.027+j*.109,.894,.035,.097,0xbfc0b9,6)
  }
  B(0,0,2.574,2.476,3.731,.157,0x4e5656,6)
  B(0,0,2.723,2.537,3.834,.064,0x858580,6)
  B(-1.112,.539,.93,.066,1.919,1.213,0x393e3c,6)
  B(-1.148,.539,.982,.052,1.762,1.108,0x273133,121,.256)
  B(-1.266,.497,.886,.321,2.039,.101,0xdeddd5,6)
 })
 at(407.32,-120.003,H,()=>{
  for(let x of [-2.214,.013,2.217]){
   for(let s of duo){
    B(x,s*1.704,.028,.096,.093,2.641,steel,6)
    overheadBar(x,s*1.704,2.173,x,s*.958,2.633,.055,ink)
   }
   B(x,0,2.597,.109,3.966,.111,ink,6)
  }
  B(0,0,2.717,4.946,4.139,.079,0x858981,roofFelt)
  for(let z of [-2.014,-.924,.034,1.011,2.031])B(0,z,2.626,4.965,.066,.109,0x535d62,6)
  for(let i=-6;i<=6;i++)B(i*.389,.002,2.797,.032,4.078,.042,0x9b9e93,6)
  for(let i=-2;i<=2;i++)parkedCycle(.787*i,-.72,H+.147*sin(i*3.77),[0x344151,0x754b3e,0x4c5057,0x3c3734,0x2b4347][i+2],i!==1)
 })
 for(let j=0;j<6;j++){
  const z=-118.037-j*.753
  B(409.253,z,.051,.628,.727,.658,0x31582b,2,.173,.027)
  B(409.288,z,.561,.611,.785,.251,0x497038,2,.193,.026*cos(j))
 }
 for(let j=0;j<7;j++)parkedCycle(410.832+.084*sin(j*2.74),-116.355-.824*j,-.08+.093*cos(j),[0x29343d,0x656e6f,0x274147,0x76493c,0x263230,0x4a4143,0x455961][j],j%4!==2)
 // Housekeeping cabinet beside the south corner of the collection point.
 at(410.882,-95.877,H,()=>{
  B(0,0,.053,.776,.522,1.471,0x9c2530,6)
  B(0,.262,.105,.671,.041,1.327,0xbc2536,6)
  B(.217,.288,.721,.063,.039,.129,0xd8d1c4,6)
  B(0,0,1.491,.833,.576,.068,0x852833,cornice)
 })
}



// 东区浴室东侧。南面能看到装袋的格笼，沿路向北走则看到深灰绿侧帘。
// 两段实拍在岗亭、货笼和棚布位置上稍有差别，采用沿街敞口的状态。
function eastExpressShelter(){
 const cx=408.706,cz=-109.215
 const blue=0x1b55a0,deep=0x12376d,iron=0x505963,steel=0x7d8789,canvas=0x474f43
 reserve(cx,cz,6.827,7.963)
 groundKeep(cx,cz,7.2,8.186)
 at(cx,cz,H,()=>{
  soft(0,0,6.881,5.538,0,.738)
  const hw=3.439,hd=2.86,lift=1.178
  for(let x of [-hw,hw]){
   at(0,0,0,()=>{
   for(let z of [-hd,0,hd]){
    B(x,z,.006-lift,.178,.192,.097,iron,6)
    B(x,z,.09-lift,.061,.061,lift+(z===0?2.883:2.394),iron,6)
    B(x,z,1.911,.088,.08,.156,steel,6)
   }
   // Latticed braces under a canvas ridge, tied to each leg.
   for(let s of duo){
    overheadBar(x,0,2.885,x,s*hd,2.379,.069,steel)
    B(x,hd*s*.5,2.273,.063,hd,.047,iron,6)
    for(let k=0;k<4;k++){
     let z0=hd*s*k/4,z1=z0+hd*s/4
     overheadBar(x,z0,2.316,x,z1,2.713-k*.11,.032,iron)
     overheadBar(x,z0,2.713-k*.11,x,z1,2.316,.032,iron)
    }
   }
   B(x,-.073,.196-lift,.041,hd*2+.083,2.093+lift,x>0?canvas:deep,6)
   for(let i=0;i<8;i++)B(x+Math.sign(x)*.016,(i-3.5)*.703,.203-lift,.033,.062,2.05+lift,x>0?0x414b42:blue,6)
   B(x,hd,1.781,.083,.114,.593,x>0?canvas:0x85323a)
   for(let i=0;i<4;i++)B(x,-hd+(i*1.63+.356),2.061,.072,1.611,.325,x>0?0x1c4990:blue,6)
   },lift)
  }
  at(0,0,0,()=>{
  // Continuous pairs of sloping roof planes, with folded blue edges.
  for(let s of duo){
   const span=hd+.188
   const tile=(z,u,y,h,width,x,col,thick)=>{
    B(x,s*(z+u)*.5,(y+h-thick)*.5,hypot(u-z,h-y)+.01,width,thick,col,overheadSteel,atan2(h-y,u-z),-s*H)
   }
   tile(0,span,3.067,2.491,7.154,0,s===1?blue:0x1c4e92,.078)
   for(let j=-5;j<=5;j++){
    const x=.706*j
    tile(0,span,3.117,2.538,.036,x,j%3===0?0x376ca8:0x1d4f8d,.029)
    tile(0,span-.071,2.998,2.435,.037,x,iron,.047)
    B(x,span*s,2.135,.063,.046,.32,0x1d4b91,6)
   }
   B(0,span*s,2.116,7.153,.064,.392,s>0?0x194e91:deep,6)
   B(0,span*s,2.101,7.172,.086,.029,0x3567ae,6)
   for(let x of [-hw,-hw*.5,0,hw*.5,hw])B(x,span*s,2.077,.019,.092,.431,0x778598,6)
   B(0,hd*s,2.284,hw*2,.082,.071,iron)
   for(let j=-2;j<2;j++){
    const a=j*hw/2,b=(j+1)*hw/2
    overheadBar(a,hd*s,2.281,b,hd*s,2.42,.035,steel)
    overheadBar(b,hd*s,2.281,a,hd*s,2.42,.035,iron)
   }
  }
  B(0,0,3.086,7.182,.162,.058,0x2868b4,6)
  for(let x of [-hw,hw])overheadBar(x,hd,2.352,x*.853,hd,1.76,.022,0xb7ab94)
  },lift)
  function crate(x,z,turn,packages,color){
   at(x,z,turn,()=>{
    const zinc=color||0x939b9a
    B(0,0,.145,1.268,.913,.071,0x636c70,6)
    B(0,0,.207,1.291,.928,.037,zinc,6)
    for(let s of duo){
     for(let k of duo){
      B(.528*s,.35*k,.082,.099,.073,.077,steel,6)
      B(.543*s,.346*k,.012,.132,.091,.116,0x353633,6)
      B(.624*s,.445*k,.216,.036,.036,.887,zinc,6)
     }
     const y=s>0?.744:1.073
     for(let k=0;k<4;k++){
      const h=.306+(y-.306)*k/3
      B(0,.442*s,h,1.215,.016,k<3?.013:.036,zinc,6)
      B(s*.617,0,.305+k*.257,k<3?.015:.033,.878,k<3?.015:.036,zinc,6)
     }
     for(let i=-5;i<6;i++)B(i*.108,s*.443,.244,.014,.017,y-.236,zinc,6)
     for(let i=-3;i<4;i++)B(s*.621,i*.111,.244,.015,.018,.841,zinc,6)
    }
    for(let [j,v] of packages.entries()){
     const q=j%2,ox=(q-.5)*.582,oz=.04*cos(j),h=.247+floor(j*.5)*.332
     at(ox,oz,.057*sin(j*3.93),()=>{
      B(0,0,.013,.548,.732,.274,v,6)
      B(0,0,.277,.463,.65,.061,tint(v,1.065),6)
      B(0,0,.037,.567,.748,.057,tint(v,.782),6)
      B(.045,.375,.133,.173,.012,.088,0xdcdccc,6)
     },h)
    }
   })
  }
  crate(-2.718,1.132,.02,[0x8e8871,0x646961,0xa49470,0x5f7363,0x647570,0x677e67,0xc19c6f])
  crate(-1.353,1.117,-.058,[0x88977c,0x6d8a6c,0x939577,0x879783,0x748c74,0x98a085,0x899177,0x788871],0x808d91)
  crate(2.372,1.849,.052,[])
  crate(2.613,2.984,-.096,[0x53554d,0x718573],0x858169)
  for(let i=0;i<4;i++){
   const h=.873+.162*sin(i*3.911),x=-2.792+i*.711
   B(x,-.459,.052,.746,1.06,h,i%2?0x55574d:0x896d4c,6)
   B(x,-.452,h+.051,.683,1.034,.516,i%2?0x416291:0x69785e,6)
   B(x-.097,-.438,1.476+h-.925,.553,1.011,.393,i%2?0xc29b70:0x304b72,6,0,.074)
  }
  for(let j=0;j<4;j++){
   const y=sin(j*2.187)
   B(-.496+j*.036,.836,.342*j+.046,.582,.796,.339,j%2?0x526271:0x606351,6,0,y*.18)
   B(-.493+j*.037,.841,.342*j+.099,.608,.805,.066,0x414b4a,6,0,y*.18)
  }
  // A narrow way between stacks remains open to the white parcel booth.
  B(1.787,-.331,.133,.804,1.018,.78,0x2d3131,6)
  B(1.787,-.331,.916,.865,1.075,.096,0x212929,6)
  for(let s of duo)for(let t of duo)B(1.787+s*.321,-.331+t*.433,.017,.144,.124,.141,0x161d20,6)
  // The low grey partition ends at the trailing leg.
  B(-3.491,.312,.038,.064,2.874,.329,0x4b5582,6)
 })
 // 留在浴室北侧错台里的白色活动房，正面凹入小蓝雨篷。
 at(403.437,-109.817,H,()=>{
  cover(0,0,2.964,3.049)
  const panel=0xe1e3e4
  B(0,0,.018,2.896,3.018,2.966,panel,6)
  for(let i=-1;i<=1;i+=2){
   B(1.476*i,0,.288,.074,3.061,2.665,0xcdd1d2,6)
   for(let j=0;j<11;j++)B(i*.996,1.51,.143+j*.243,.907,.044,.018,0xc0c4c3,6)
  }
  B(0,0,2.956,3.091,3.314,.115,0x597691,6)
  B(0,1.518,.018,1.531,.066,2.364,0x403e39,6)
  B(0,1.571,.112,1.414,.049,2.194,0x21302e,121,.593)
  B(0,1.937,2.418,1.881,.917,.122,0x2469ab,cornice)
  B(0,2.363,2.304,1.919,.082,.146,0x204886,6)
 })
}


// 东区东门（凌云楼方向）实拍交通标识（wave2_tcz/p3_main_0_60s.jpg 00:39 & p3_grid_3.jpg 00:09:40）：
// 双车道入口红圈白底“10”限速牌 + 蓝色箭头导向牌 + 北侧绿化带三联红色镂空价值观宣传牌。
// Local axes follow the sign. Faceted rings also read as round from the side.
function roadDisc(x,z,y,r,d,col,kind=6){
 const n=12,ds=r*2/n
 for(let i=0;i<n;i++){
  const h=ds*(i+.5)-r
  B(x,z,y+h-ds*.5,sqrt(r*r-h*h)*2,d,ds+.0003,col,kind)
 }
}
function stoneSphere(x,z,r=.37,y=0){
 at(x,z,0,()=>{
  B(0,0,-.039,r*1.24,r*1.24,.104,0x777461,stone)
  const h=r*.25
  for(let j=0;j<8;j++){
   const t=(j-3.5)*h,w=2*sqrt(r*r-t*t)
   const c=tint(0xb9b6a8,.924+.021*j)
   for(let b of [0,PI/4])B(0,0,.044+j*h,w*.883,w*.883,h+.001,c,stone,0,b)
  }
  soft(0,0,r*2.67,r*2.51,0,1.029)
 },y)
}
function eastDirectionBoard(x,z,a,rows){
 // The red cap and the grey, bilingual face are distinct from the black
 // LED frame. A narrow shadow return continues around the back of the post.
 const w=1.052,white=0xf5f3ec
 at(x,z,a,()=>{
  B(0,0,-.021,w+.15,.495,.196,0x858481,stone)
  B(0,0,.173,w,.229,3.506,0x455463,6)
  B(0,0,3.67,w+.015,.239,.631,0x872036,6)
  B(0,0,4.291,w+.03,.246,.036,0x6d1c30,6)
  for(const side of duo)at(0,.117*side,side>0?0:PI,()=>{
   B(0,0,.187,w-.021,.025,3.471,0x7e909d)
   lettering(0,.021,3.986,'苏州大学',.858,.216,white,false,false,true)
   lettering(0,.021,3.796,'SOOCHOW UNIVERSITY',.806,.056,white)
   for(const [i,[arr,label,en]] of rows.entries()){
    const h=3.405-i*.379
    if(arr)lettering(-.39,.022,h-.046,arr,.176,.179,white)
    const sz=min(.106,.739/label.length)
    lettering(-.24+.5*sz*label.length,.023,h,label,sz*label.length,sz,white)
    const k=min(.039,.702/en.length)
    lettering(-.24+.5*k*en.length,.023,h-.123,en,k*en.length,k*1.41,0xedeede)
   }
  })
  B(0,.125,.255,.87,.019,.024,0x4e616a)
 },.034)
}
function gateFork(){
 // View looking west from the entrance, immediately before turning north.
 const metal=0x464d50,trim=0xbfc0bb
 eastDirectionBoard(742.74,22.66,1.022,[
  ['↑','游泳馆','Natatorium'],['←','敬文图书馆','Jingwen Library'],
  ['','文辉楼','Glory Building'],['','凌云楼','Aspiration Building'],
  ['','体育场','Stadium'],['','校医院','University Hospital'],
  ['','东吴桥','Soochow Bridge'],['↙','财经科学馆','Finance & Economy'],['','文思楼','Contemplation Building']
 ])
 // The nearby information screen is unlit in the recording.
 at(742.87,20.38,H-.281,()=>{
  for(let s of duo){
   B(s*.915,0,-.025,.485,.459,.201,0xaeaaa0,stone)
   B(s*.915,0,.163,.161,.179,2.74,0x81898c,6)
   B(s*.915,0,.155,.312,.279,.101,0x666b6c,6)
  }
  B(0,0,1.717,2.966,.267,2.193,0xaeb3b3,6)
  B(0,.124,1.87,2.681,.055,1.888,0x434647,6)
  B(0,-.142,1.794,2.819,.049,2.067,0x878f8f,6)
  for(let i=-4;i<=4;i++)B(i*.273,-.17,2.306,.019,.037,1.128,0x777e7d,6)
  B(0,0,3.886,3.017,.309,.072,0x919698,6)
 })
 at(739.016,21.767,H-.142,()=>{
  for(let s of duo){
   B(s*.36,0,0,.704,.684,1.293,s>0?0x313939:0xe4e1da)
   B(s*.36,.337,.797,.419,.03,.329,0x1d2829)
   B(s*.36,0,1.288,.71,.706,.099,0x5a6262,6)
  }
  B(0,0,-.011,1.519,.73,.141,metal)
  B(-1.366,0,.032,.486,.436,1.347,0xb4ada1,6)
  B(-1.366,.226,.959,.328,.036,.318,metal)
  B(-1.366,0,1.379,.496,.44,.085,trim,6)
 })
 B(740.64,22.91,.025,.414,.391,.439,metal)
 B(740.64,22.91,.414,.18,.18,6.32,metal)
 B(740.64,22.91,6.67,.37,.346,.145,trim,6)
 B(740.948,22.91,6.744,.788,.161,.098,metal)
 B(741.461,22.91,6.72,.633,.422,.127,metal)
 B(741.461,22.91,6.644,.481,.346,.088,0xffe7a2,bulb,.476)
 lamps.push([741.461,6.583,22.91,3.1])
 for(let [x,z,h,t] of [[740.99,19.01,10.67,.42],[738.67,15.5,10.96,.68],[735.88,20.2,9.404,.32],[740.64,9.67,10.22,.53]]){
  tree(x,z,h,t,{crown:1.121,trunk:.742})
 }
 for(let i=0;i<7;i++){
  const x=737.91+.557*i,z=20.55-.29*i
  B(x,z,.04,1.252,.895,.771+.249*cos(i*4.37),[0x426432,0x567c3f,0x447743][i%3],pine)
 }
}
// Southbound from the East Gate, TCZ walking film 01:12–01:47.
// Cars sit above the tree strip. A strip of ramp at the ends meets the
// campus road. The white coach is on the opposite, covered bicycle side.
// Looking back from 东教楼, the driveway comes to the wide stair.
// The service road curves around the projecting corner. Cameras at
// 01:44–02:19 show the bus apron, shrubs and spotlights in one sequence.
// The eastern edge turns behind the teaching wing. The hand map shows a
// planted perimeter here. Wall bays and shrub spacing away from the gate
// are estimated from the visible return rather than a surveyed elevation.
function studyEastEdge(){
 const old=seed;seed=405130
 const curve=[[768.547,104.014],[770.558,103.998],[773.989,101.859],[777.026,102.226],[780.981,104.939],
  [784.237,110.852],[785.184,123.517],[785.96,165.476],[785.191,176.977],
  [781.277,182.846],[773.118,189.777],[763.421,192.682],[748.115,193.04],[730.453,192.764]]
 const stoneBase=0x9f9284,bars=0x657671
 for(let j=1;j<curve.length;j++){
  const [x,z]=curve[j-1],[u,v]=curve[j],w=hypot(u-x,v-z),panels=ceil(w/4.811),gap=w/panels
  at(x,z,atan2(z-v,u-x),()=>{
   B(w*.5,0,-.114,w+.039,.389,.723,stoneBase,stone)
   B(w*.5,0,.598,w+.052,.461,.081,0xd4c3af,6)
   for(let i=0;i<panels;i++){
    const t=(i+.5)*gap
    B(t,0,.671,gap-.213,.21,1.212,0xcdbbaf,stone)
    B(t,0,1.866,gap-.207,.291,.081,0xe7d2bd,6)
    for(const h of [1.964,2.391])B(t,0,h,gap-.203,.076,.069,bars)
    for(let b=0;b<9;b++)B(t+(b-4)*(gap-.193)/9,0,1.923,.041,.037,.545,bars)
    if(j>1||i){
     B(i*gap,0,-.082,.379,.442,2.657,0xd1c0b1,stone)
     B(i*gap,0,2.571,.433,.501,.115,0xbfb09e,6)
    }
    if(j===1)continue
    for(let h of [-1,0,1]){
     const tx=t+gap*h*.292
     B(tx,.713,.012,gap*.354,.974,.689+.138*sin(3*tx+j),0x566f34,pine)
     B(tx+.071,.628,.531,gap*.309,.857,.326+.177*sin(tx*4.9+j),0x708344,pine)
    }
    if((i+j)%2===1&&j!==5)tree(t,-.782,8.44+1.155*sin(3.117*j+4.982*i),.36+.16*cos(j+i),{trunk:.741,lime:1.139,crown:.946})
   }
  })
 }
 seed=old
}
function studyApron(){
 studyEastEdge()
 const old=seed,green=0x80ae3e,ink=0x363e42,metal=0x747a78
 seed=838927
 reserve(739.707,113,72.335,17.042)
 reserve(747.519,154.341,56.281,50.394)
 groundKeep(743.817,115.129,63.425,9.081)
 rect(742.469,114.836,65.471,10.571,'#bbb5a9')
 rect(751.563,119.881,16.477,4.833,'#b8b3a8')
 // Broom-finished pours. The run-out abuts the first stair and ends
 // at the two planted islands, rather than burying the new roadside trees.
 function slab(x0,z0,x1,z1){
  const nx=ceil((x1-x0)/4.699),nz=ceil((z1-z0)/3.982)
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const dx=(x1-x0)/nx,dz=(z1-z0)/nz,x=lerp(x0,x1,(i+.5)/nx),z=lerp(z0,z1,(j+.5)/nz)
   B(x,z,-.091,dx-.022,dz-.021,.178,[0xbfb9ac,0xc4bcae,0xc1baae,0xc5bdb2][(i*41+j*13)%4],100)
  }
 }
 slab(708.054,110.657,773.568,116.893)
 slab(708.054,116.893,744.594,119.164)
 slab(754.071,116.893,758.039,120.473)
 for(const [j,x] of [715.23,729.476].entries()){
  at(x,113.613,H,()=>roadCoach(j?0x3081a7:0x24699a,true),.082)
  soft(x,113.613,13.875,4.035,0,1.132)
 }
 at(766.674,114.076,H,()=>roadCoach(green,true),.087)
 soft(766.438,114.076,13.884,4.016,0,1.197)
 // The short blue folding canopy sits in front of the bus, at the
 // inside corner beside the steps. Silver scissors fold under the eaves.
 at(758.183,113.956,0,()=>{
  const blue=0x395996
  for(const s of duo)for(let j of duo){
   B(1.211*s,1.27*j,.088,.084,.084,2.47,0xbfbfb4)
   B(1.211*s,1.27*j,.092,.219,.213,.152,metal,6)
  }
  for(let j=0;j<6;j++)B(0,0,2.393+.147*j,2.761-.431*j,2.857-.445*j,.158,tint(blue,.911+j*.052),6)
  B(0,0,3.244,.147,.156,.117,0xdee6e4,6)
  for(let j=0;j<4;j++){
   at(0,0,j*H,()=>{
    B(0,1.281,2.139,2.571,.08,.321,blue,6)
    if(j!==2)B(0,1.245,.097,2.43,.054,2.107,0x314e89,6)
    for(let k=-2;k<=2;k++){
     if(j!==2)B(.428*k,1.274,.125,.124,.073,1.973,0x36528e,6)
     for(let t of duo)overheadBar(.477*k-.247*t,1.314,2.066,.477*k+.247*t,1.314,2.379,.036,0x8393a4)
    }
   })
  }
 })
 // Small green waste separation cabinets beside the stair tower.
 at(757.192,120.283,PI,()=>{
  B(0,0,.037,3.198,1.042,1.83,0x414c41)
  B(0,0,1.862,3.296,1.142,.137,0x5c665e,6)
  for(let i=0;i<4;i++){
   let x=(i-1.5)*.778
   B(x,.519,.171,.747,.097,1.161,0x79a843,6)
   B(x,.516,1.353,.735,.075,.447,0x55644f,6)
   B(x,.559,1.451,.503,.039,.193,0x303a36,6)
   B(x,.576,1.184,.319,.039,.051,ink,6)
   B(x,.577,.817,.237,.039,.163,0xdddfbf,6)
  }
 })
 // Repeated pale posts, low line and clipped shrubs in front of the long north wing.
 for(let j=0;j<11;j++){
  const x=706.384+j*3.464,z=121.61+.083*cos(j)
  bush(x,z,2.263+.233*sin(j*1.949),[0x4e6d2d,0x50733c,0x415e2a][j%3])
 }
 for(let i=0;i<8;i++){
  let x=706.037+5.302*i
  B(x,119.787,.019,.065,.065,1.051,metal)
  B(x,119.787,1.057,.084,.084,.087,0xd0cbbd,6)
  if(i<7)B(x+2.651,119.787,.934,5.317,.047,.056,0xe0dfcb,6)
 }
 for(let x of [708.244,729.504,743.689]){
  B(x,119.653,.018,.309,.314,.192,0xb0afa1,stone)
  B(x,119.653,.209,.111,.117,1.492,0x454c4a)
  B(x,119.656,1.608,.581,.287,.461,0x484d4b)
  B(x,119.803,1.694,.458,.081,.263,0xd2d8c5,bulb,.478)
 }
 // The barriers sit on the verge facing drivers as they arrive.
 at(744.199,102.909,PI-.069,()=>{
  for(let s of duo){
   B(s*1.208,0,.014,.149,.777,.113,0x575653)
   B(s*1.208,0,.122,.072,.057,1.145,metal)
  }
  for(let y of [.319,1.211])B(0,0,y,2.417,.055,.057,0x7e8883)
  for(let i=-7;i<=7;i++)B(.142*i,0,.349,.025,.026,.871,0x8c9591,6)
  B(0,.043,.437,1.966,.062,.701,0xefe4d3,6)
  B(0,.079,.477,1.886,.036,.621,0x284f85,6)
  lettering(.133,.111,.781,'P',.446,.48,0xf0ede2,false,false,true)
  for(let t of duo)overheadBar(.736,.106,.789,.526,.106,.789+.199*t,.064,0xeae8d8)
  for(let i=0;i<4;i++)B(-.766+.166*i,.117,.653,.056,.033,.184,0xdedcce,6)
 })
 // Leaves are swept against the planted edge along the western leg.
 for(let side of duo){
  const z=107+side*6.498
  for(let j=0;j<5;j++){
   if(j===3&&side<0)continue
   const x=676.481+j*7.171+.651*cos(j+side),a=z+.311*cos(j*.41)
   tree(x,a,10.58+1.27*sin(2.11*j+side),.42+.093*(j%4),{crown:1.271,trunk:.816,lime:1.19})
  }
 }
 for(let x of [724.558]){
  tree(x,100.183,10.221+1.182*cos(x),.466,{crown:1.111,trunk:.741,lime:1.078})
 }
 for(let x of [713.884,734.78,745.12])tree(x,177.47,10.111,.31,{trunk:.781,lime:1.214})
 seed=old
}
function wencServiceBay(){
 const saved=seed
 seed=410135
 const wall=0x9a998e,cap=0xc3baaa,asphalt=0x797d7b
 const a=71.682,b=98.02,west=759.066,east=767.323,deck=.806
 const center=(a+b)*.5
 groundKeep(762.718,87.548,9.856,32.56)
 function lap(u,v,y0,y1,col=asphalt,T=6){
  const rise=(y0-y1)/(v-u),len=sqrt(1+rise*rise)
  landQuad([west,y0,u],[west,y1,v],[east,y1,v],[east,y0,u],[0,1/len,rise/len],col,T)
  for(let x of [west,east]){
   const p=[[x,y0,u],[x,-.081,u],[x,-.081,v],[x,y1,v]]
   landQuad(...(x===east?p.reverse():p),[x===east?1:-1,0,0],wall,stone)
  }
 }
 B((west+east)/2,center,-.046,east-west,b-a,deck+.046,asphalt,6)
 B(west-.021,center,.006,.136,b-a,.724,wall,stone)
 B(west-.019,center,.716,.188,b-a,.097,cap,6)
 for(let j=0;j<=10;j++)B(west-.09,a+.371+j*2.549,.031,.031,.022,.681,0x7e7869,6)
 lap(b,b+5.624,deck,.048)
 for(let i=0;i<8;i++){
  let z=a+1.74+3.229*i
  B(762.147,z-1.584,deck+.004,5.891,.087,.012,0xe7e5d7,6)
  for(let j of duo)B(west+1.161,z+.776*j,deck,.137,.641,.122,0x5d5a50,6)
  if(i===5)continue
  const color=[0xf2f3e9,0x363e49,0xc4c8cc,0x873f3b,0x344252,0xf1efe5,0xc13f42,0xeae6db][i]
  at(762.672+.168*cos(2.334*i),z+.063*sin(i),(i===3||i===7?-H:H)+.018*sin(2.177*i),()=>roadSedan(color,i%3===0),deck+.002)
 }
 B(762.147,a+26,deck+.004,5.891,.087,.012,0xe7e5d7,6)
 B(766.414,center,deck+.004,.106,b-a,.012,0xede7ca,6)
 // Street side drains and hedges grow in the soil below the retaining wall.
 for(let z of [65.341,78.241,96.738]){
  B(755.649,z,-.023,.407,.886,.076,0x4a4b46,6)
  for(let k=-4;k<=4;k++)B(755.649,z+k*.092,.051,.342,.036,.019,0x848477,6)
 }
 for(let [j,z] of [65.04,67.137,72.433,78.292,80.318,84.899,87.13,91.345,93.321,97.636].entries()){
  const x=758.077+.174*cos(j)
  for(let i=0;i<7;i++){
   let u=i*2.399
   B(x+.361*sin(u),z+.707*cos(u),.058,.692+.183*sin(u*.71),.772,.711+.151*sin(u*2.155),[0x536734,0x587b3e,0x637b36][(i+j)%3],pine)
   if(i%2===0)B(x+.362*sin(u),z+.68*cos(u),.569,.591,.678,.327+.129*cos(u),i===2?0x7a873b:0x667d37,pine)
  }
 }
 // East wall windows and downpipes of 文成楼 sit beyond the rear legs.
 // Leave an opening for each street tree and the junction at both ends.
 for(let [mid,n] of [[60.612,6],[70.675,6],[79.943,5],[88.329,5]])wencBikeRoof(743.733,mid,n)
 pavementLabel(750.799,59.54,4.823,2.861,PI,['消防通道','禁止占用'])
 at(747.119,82.892,PI,()=>roadCoach(0xe9e6d6,true,true),.031)
 soft(747.119,82.892,3.974,13.608,0,1.097)
 seed=saved
}
function wencBikeRoof(x,z,n){
 const steel=0x636158,cap=0x96988f,shadow=0x5d5954
 const w=2.558,d=n*.992+.413
 at(x,z,0,()=>{
  B(0,0,-.131,w,d,.231,0x979381,stone)
  for(let i=0;i<n;i++){
   const t=(i-(n-1)*.5)*.994
   if(i!==1||z<72){
    const shade=[0x413d36,0x4d6a7b,0x979783,0x782d28,0x4d4a47,0x2f3b43][i%6]
    at(0,0,0,()=>parkedCycle(.024+.073*sin(i),t,-.022+.067*sin(3.5*i),shade,i%4!==2),.102)
   }
  }
  for(let s of duo){
   B(1.181*s,0,2.896,.062,d,.097,steel)
   B(1.226*s,0,2.957,.109,d+.06,.135,cap)
   for(let k of duo){
    const tx=s*1.139,tz=k*(d*.5-.128)
    B(tx,tz,.079,.167,.167,.277,shadow,6)
    B(tx,tz,.35,.078,.078,2.573,steel)
    overheadBar(tx,tz,2.427,tx*.468,tz,3.086,.058,steel)
    overheadBar(tx,tz,2.437,tx,tz*.711,2.898,.046,steel)
    overheadBar(tx,tz,2.904,0,tz,3.246,.079,steel)
   }
   const slope=.243,width=1.322
   // Pitched sides are solid sheet sections. Long metal ribs follow the fall.
   B(s*.641,0,3.064,width,d+.118,.078,0x797972,overheadSteel,-s*slope,0)
   for(let i=0;i<=n+1;i++){
    B(s*.641,(i/(n+1)-.5)*d,3.131,width,.044,.024,cap,overheadSteel,-s*slope)
   }
  }
  B(0,0,3.264,.174,d+.122,.092,cap,6)
  soft(0,0,2.864,d+.413,0,1.057)
 },.006)
}
function eastGateDetails(){
 const red=0xc4322b,blue=0x225a94,steel=0x5d6469,cream=0xf5f1e8
 function speedLimit10(x,z){
  at(x,z,H,()=>{
   B(0,0,.008,.32,.32,.14,0x94938c,stone)
   B(0,0,.14,.09,.09,2.85,steel)
   // 上方蓝底白字“P”停车牌（实拍 p3_26s）
   B(0,.06,3.02,.64,.06,.68,blue,6)
   lettering(0,.105,3.36,'P',.44,.44,cream,false,false,true)
   // 下方红圈白底“10”圆牌
   roadDisc(0,.06,2.51,.393,.07,red)
   roadDisc(0,.105,2.51,.316,.038,cream)
   lettering(0,.14,2.51,'10',.44,.32,0x25282b,false,false,true)
  })
 }
 // 东门两侧一上一下的 P 与限速盘。灰色双腿显示屏在北侧岔口。
 speedLimit10(761.04,30.41)
 speedLimit10(761.36,44.946)
 for(const z of [30.14,46.122]){
  at(756.89,z,0,()=>{
   B(0,0,.008,.47,.51,.12,0x8f8e88,stone)
   B(0,0,.12,.39,.44,.943,0xedaa2d,6)
   B(0,0,1.048,.324,.38,.088,0xf2b338,6)
   B(0,0,.937,.425,.459,.082,0x725022,6)
  })
 }
 // 进门的树池边有红色镂空立架，后方留出窄缝可以看见落杆。
 for(let idx=0;idx<3;idx++){
  at(758.08+idx*.98,29.09,0,()=>{
   B(0,0,.008,.93,.33,.141,0x938c7f,stone)
   for(let s of duo)B(s*.395,0,.14,.07,.08,2.31,red)
   for(let y of [.29,.862,2.407])B(0,0,y,.86,.07,.07,red)
   for(let side of duo)overheadBar(.355*side,0,.296,-.355*side,0,.846,.043,red)
   B(0,0,.869,.794,.061,1.521,0xad2035)
   const rows=[['富强民主','文明和谐'],['自由平等','公正法治'],['爱国敬业','诚信友善']][idx]
   for(let i=0;i<2;i++)lettering(i?.167:-.167,.043,1.882,rows[i],.91,.205,cream,true)
   roadDisc(0,.046,1.226,.148,.025,0xdec8b4)
  })
 }
 gateFork()

 // 东区快递/浴室对面东侧草坪一处红色镂空宣传板（p3_grid_3 00:09:40，避开七食堂东阶与红快递柜）
 at(422.1,-84.55,-H,()=>{
  B(0,0,.008,2.8,.32,.14,0x9b998f,stone)
  for(let px of [-1.25,0,1.25])B(px,0,.14,.08,.09,1.95,red)
  for(let y of [.38,1.98])B(0,0,y,2.62,.08,.10,red)
  B(0,0,.92,2.42,.06,.98,0xd03830)
  lettering(0,.055,1.41,'文明校园 · 有序停放',2.1,.24,cream,false,false,true)
 })
 eastPlazaPolish()
 eastReadingBust()
 eastGymSwimForecourtPolish()
}

// 凌云楼前广场实拍细节（p3_68s / p3_012_109_grid / p3_east_1m_13m）：
// 灰银双面导向立碑、蓝底“禁止使用各种鸣笛”标牌、花岗岩方花钵、木条长椅与低矮暖光庭院灯柱。
function eastPlazaPolish(){
 const granite=0xb8b2a5,cap=0xd6d0c4,iron=0x3c4246,wood=0x8c6244,mono=0x7c868a

 // 2) 广场北入口蓝底“禁止使用各种鸣笛 / No alarm”指示牌（p3_012_109_grid）
 at(608.5,29.5,H,()=>{
  B(0,0,.008,.30,.30,.14,0x95948d,stone)
  B(0,0,.14,.09,.09,1.98,iron)
  B(0,.05,1.52,.98,.08,.76,0x1d5e9c)
  B(0,.095,1.56,.90,.03,.68,0x276fb3)
  lettering(0,.118,2.04,'禁止鸣笛',.76,.20,0xf6f6f2,false,false,true)
  lettering(0,.118,1.72,'No alarm',.66,.12,0xd8e8f5,false,false,true)
 })
 // 花带池侧原有一排石座，木面装在柱间，避开石靠背。
 for(const s of duo){
  for(let i=0;i<5;i++){
   const u=616.263+(i+.5)*4.888
   for(let j=-1;j<=1;j++){
    B(u,38+s*(4.23+j*.121),.431,3.838,.098,.049,j?wood:0x996f49,6)
    for(let end of duo)B(u+end*1.725,38+s*(4.23+j*.121),.479,.035,.033,.006,iron,6)
   }
  }
 }
 // 小亭侧台阶留空，花钵摆在西侧两片铺地。
 for(const side of duo)for(let dx of [601.31,604.69]){
  const z=38+side*6.126
  B(dx,z,.005,.871,.871,.546,granite,stone)
  B(dx,z,.54,.938,.938,.07,cap,cornice)
  B(dx,z,.601,.868,.868,.049,0x685039)
  for(let j=0;j<6;j++){
   const u=dx+.246*cos(1.047*j),v=z+.246*sin(1.047*j)
   B(u,v,.642,.35,.314,.241+.095*sin(j*4.49),j%2?0x617e32:0x477237,pine)
   B(u,v,.871+.095*sin(j*4.49),.147,.139,.102,j%2?0xd59886:0xe7d4a5,38)
  }
 }
}

// 敬文图书馆前区实拍细节（p2_280s）：朱敬文铜像与阶梯式米白大理石基座、入口石柱车挡、木条长椅与单车架。
function eastReadingBust(){
 const marble=0xebe6d9,marbleTrim=0xd5cec0,bronze=0x4a6f62,bronzeHi=0x5d8576
 // 1) 朱敬文铜像（1905-1996，实拍 p2_280s 置于南入口玻璃门厅左侧绿化沿前）
 at(694.8,12.6,0,()=>{
  B(0,0,.008,1.38,1.18,.18,marbleTrim,stone)
  B(0,0,.18,1.12,.92,.14,marble,stone)
  B(0,0,.32,.92,.72,1.18,marble,stone)
  B(0,0,1.50,1.02,.82,.10,marbleTrim,cornice)
  // 前立面铭牌“朱敬文”
  B(0,.37,.72,.62,.04,.46,0xf4f1ea)
  lettering(0,.398,1.00,'朱敬文',.52,.18,0x4c4a45,false,false,true)
  lettering(0,.398,.80,'1905-1996',.48,.09,0x6e6a61,false,false,true)
  // 青铜半身像（肩胸+领带+头颅）
  B(0,0,1.60,.58,.34,.44,bronze,6)
  B(0,.15,1.64,.10,.06,.34,0x3c594f)
  B(0,0,2.04,.22,.22,.14,bronze,6)
  B(0,.01,2.18,.30,.32,.36,bronzeHi,6)
  B(0,-.02,2.46,.32,.34,.11,0x3b594e,6)
 })
 // 2) 入口石柱车挡、两侧木条长椅与西侧便民自行车架
 for(let bx of [697.8,704.0]){
  B(bx,23.2,.008,.34,.34,.10,0xa8a498,stone)
  B(bx,23.2,.10,.24,.24,.58,0xc8c3b6,stone)
  B(bx,23.2,.68,.28,.28,.08,0xdad5c9,stone)
 }
 for(let [bx,bz,ba] of [[692.0,19.5,H],[719.5,19.5,-H]]){
  at(bx,bz,ba,()=>{
   for(let s of duo)B(s*.72,0,.008,.12,.42,.40,0x3d4347)
   for(let k=-1;k<=1;k++)B(0,k*.15,.41,1.86,.11,.06,0x8c6244,6)
  })
 }
 for(let j=0;j<4;j++)parkedCycle(692.2,13.5+j*.86,.12,[0x386986,0x6e4f3e,0x495054,0x2f6351][j],j%2===0)
}

// 东区体育馆与游泳馆前区两侧石柱车挡与观赛长椅（避开24m主台阶与hor(-41)车道）。
function eastGymSwimForecourtPolish(){
 for(let [bx,bz] of [[686.5,-46.2],[725.86,-46.2]]){
  at(bx,bz,0,()=>{
   for(let s of duo)B(s*.72,0,.008,.12,.42,.40,0x3e4447)
   for(let k=-1;k<=1;k++)B(0,k*.15,.41,1.92,.11,.06,0x8e6346,6)
  })
 }
 for(let bx of [683.8,689.2,724.8,730.2,642.5,649.5]){
  const bz=bx<660?-44.6:-44.9
  B(bx,bz,.008,.32,.32,.10,0xa29f94,stone)
  B(bx,bz,.10,.22,.22,.56,0xcbc6b9,stone)
  B(bx,bz,.66,.26,.26,.08,0xdcd7cb,stone)
 }
}

// 彩虹楼（大学生心理健康教育研究中心），位于校医院三翼合围东侧空地，正对 z=-98.066 雕花石桥。
// 配色与立面严格取自小龙同学视频 p3_670s.jpg（东立面竖向彩条开间）与 p3_684s.jpg（南山墙四道横彩带与竖排白字）。
function eastRainbowHall(){
 const cx=354.3,cz=-102.0,w=11.0,d=14.4,F=3.30,base=.38,h=base+3*F
 const blue=0x2d80b4,sage=0x6b9b83,coral=0xe07e6e,berry=0xb83c60,ochre=0xe5be69,slate=0x4d5d65
 const sashC=0xf2f3ef,glass=0x4a6676,roofC=0x44494e,awnC=0x6f3b35
 reserve(cx,cz,12.2,15.8)
 rect(361.2,-100.0,2.8,7.6,'#c7c3b7',0,.24)
 rect(cx+2.6,cz+3.9,10.2,3.4,'#c7c3b7',0,.24)
 at(cx,cz,0,()=>{
  cover(0,0,w,d)
  B(0,0,0,w+.16,d+.16,base,0x9e9d95,stone)
  B(0,0,base,w,d,h-base,0xe9e7e0)
  // 南山墙（朝 z=-94.8 石桥与等轴视角）：严格对应 p3_684s.jpg 自下而上四道横彩带（玫红/珊瑚/豆绿/天蓝）+ 深灰细分隔带
  at(0,d*.5,0,()=>{
   for(let [y0,bh,col] of [
    [base,2.78,berry],
    [base+2.78,.16,slate],
    [base+2.94,2.80,coral],
    [base+5.74,.16,slate],
    [base+5.90,2.50,sage],
    [base+8.40,.16,slate],
    [base+8.56,1.34,blue]
   ]){
    B(0,.04,y0,w+.06,.12,bh,col)
   }
   // 左侧两层白框三扇窗
   for(let wy of [base+3.65,base+7.32]){
    B(-2.8,.10,wy,2.55,.10,1.65,sashC)
    B(-2.8,.145,wy+.08,2.30,.05,1.48,glass,pane,.34)
    for(let sx of [-.75,.75])B(-2.8+sx,.17,wy+.08,.07,.05,1.48,sashC)
    B(-2.8,.18,wy-.08,2.72,.18,.08,0xd9d8d0,cornice)
   }
   // 左侧两台白色空调外机（p3_684s.jpg）
   for(let ay of [base+3.95,base+7.65])B(-4.85,.34,ay,.86,.56,.62,0xe8e8e2,condenser)
   // 一楼暗红棕色瓦面入口雨棚
   B(-2.7,.56,base+2.45,3.25,1.12,.14,awnC,pantile,0)
   B(-2.7,.56,base+2.34,3.25,1.08,.11,0x57302c,6)
   B(-2.7,.12,base,2.15,.14,2.28,0x3f4c52,curtain,.45)
   // 竖排白色校名与中心全称（p3_684s.jpg）
   lettering(1.55,.15,base+4.95,'大学生心理健康教育研究中心',6.15,.46,0xf7f5ef,true,false,true)
   lettering(2.75,.15,base+4.55,'苏州大学',3.45,.62,0xf7f5ef,true,false,true)
   // 右侧落水管
   B(4.65,.14,base,.12,.12,h-base,0x3b635a)
  })
  // 东立面（朝小河与雕花石桥）与西立面：对应 p3_670s.jpg 竖向彩虹拼接彩带 + 白框窗 + 空调外机
  const cols=[blue,ochre,coral,sage,berry]
  for(let side of duo){
   at(side*w*.5,0,side*H,()=>{
    const n=5,bw=d/n
    for(let i=0;i<n;i++){
     const u=(i+.5-n*.5)*bw
     const c0=cols[i],c1=cols[(i+2)%5],c2=cols[(i+4)%5]
     B(u,.04,base,bw+.02,.12,F,c0)
     B(u,.04,base+F,bw+.02,.12,F,c1)
     B(u,.04,base+2*F,bw+.02,.12,F,c2)
     for(let f=0;f<3;f++){
      const wy=base+f*F+.98
      if(side>0&&f===0&&i===2){
       // 东向主入口与柔和夜间暖光壁灯（r=2.0）
       B(u,.10,base,1.72,.14,2.35,0x354954,curtain,.52)
       B(u,.56,base+2.42,2.45,1.08,.14,awnC,pantile,0)
       B(u,.56,base+2.32,2.45,1.04,.10,0x57302c,6)
       B(u,.24,base+2.18,.26,.18,.24,0xffe8b8,bulb,.42)
       B(u,.24,base+2.40,.32,.22,.06,0x3c342e,6)
       lamps.push([cx+w*.5+.65,base+2.18,cz,2.0])
       continue
      }
      B(u,.10,wy,1.78,.10,1.58,sashC)
      B(u,.145,wy+.08,1.58,.05,1.42,glass,pane,.28+f*.12)
      B(u,.17,wy+.08,.06,.05,1.42,sashC)
      B(u,.18,wy-.07,1.94,.16,.07,0xdcdbd4,cornice)
      if((i+f)%2===0)B(u+bw*.36,.32,wy-.10,.72,.48,.52,0xe8e8e2,condenser)
     }
    }
    for(let y of [base+F,base+2*F])B(0,.10,y-.08,d+.08,.10,.15,slate)
   })
  }
  // 北立面
  at(0,-d*.5,PI,()=>{
   const n=4,bw=w/n
   for(let i=0;i<n;i++){
    const u=(i+.5-n*.5)*bw
    B(u,.04,base,bw+.02,.12,F,cols[(i+1)%5])
    B(u,.04,base+F,bw+.02,.12,F,cols[(i+3)%5])
    B(u,.04,base+2*F,bw+.02,.12,F,cols[i%5])
    for(let f=0;f<3;f++){
     const wy=base+f*F+.98
     B(u,.10,wy,1.64,.10,1.54,sashC)
     B(u,.145,wy+.08,1.44,.05,1.38,glass,pane,.25+i*.11)
    }
   }
   for(let y of [base+F,base+2*F])B(0,.10,y-.08,w+.08,.10,.15,slate)
  })
  // 深灰挑檐与双坡屋面
  B(0,0,h-.06,w+.66,d+.66,.20,slate,cornice)
  B(0,0,h+.14,w+.42,d+.42,.22,roofC,roof)
  for(let i=0;i<5;i++)B(0,0,h+.36+i*.18,w-i*1.85,d-.20,.19,tint(roofC,.95+i*.03),pantile,1)
  B(0,0,h+1.26,.55,d-.18,.18,0x3a3f44,roof)
  // 东入口踏步（实心落地，无悬空）与通往雕花石桥的低矮暖光引导灯柱（r=2.0）
  for(let i=0;i<2;i++)B(w*.5+.32+i*.34,0,0,.36,2.65,i===0?.36:.18,0xc7c3b7,stone)
 })
 B(361.2,-98.8,.008,.22,.22,.60,0x3b4145,6)
 B(361.2,-98.8,.60,.18,.18,.22,0xffe8b8,bulb,.42)
 B(361.2,-98.8,.82,.24,.24,.06,0x2c3236,6)
 lamps.push([361.2,.71,-98.8,2.0])
}

// 第四教室。在致远楼东南角、林荫道内侧，轮廓来自独立的小矩形。
// 第四教室老灰瓦双坡屋顶：横向通脊沿x、瓦垄沿z，含白灰粉刷带、瓦当与三角形山墙
function fourthTileRoof(){
 const wallW=19.667,roofW=20.72,yWall=5.668
 const tileBase=0x525558,wadangCol=0x3e4146,dripCol=0x9b9e9c,soffitCol=0x3b3e42
 const limeCol=0xe2dfd5,gableBase=0xcbc7bd,ridgeLime=0xdedbd2
 const ridgeBase=0x45484c,ridgeCap=0x4b4e52,ridgeTop=0x5c5f63

 // 墙顶白灰粉刷带（坐落于外墙顶 y=5.668 之上，不遮挡下方门窗）
 B(0,0,yWall,19.86,10.14,.18,limeCol,cornice)

 // 檐底过渡与挑檐暗影层（z向不重叠，避免共面闪烁）
 const yEave=5.848
 B(0,0,yEave,wallW,9.92,.09,gableBase,stone)
 for(let s of duo){
  B(0,s*5.17,yEave,20.60,.42,.09,soffitCol,cornice)
  B(0,s*5.41,yEave,20.68,.06,.09,dripCol,pantile,0)
 }

 // 檐口瓦当带（沿x通长出挑至 z=±5.46，pantile v=0 使瓦垄沿z）
 const ySlope=5.938
 for(let s of duo)B(0,s*5.425,ySlope,roofW,.07,.16,wadangCol,pantile,0)

 // 12阶双坡老灰瓦面与内收三角形山墙（每阶高0.196、进深收进0.39，悬山出挑至x=±10.36）
 const tiers=12,dy=.196,dz=.39,stripD=.63
 for(let i=0;i<tiers;i++){
  const yi=ySlope+i*dy
  const zOut=5.39-i*dz,zIn=zOut-stripD
  const t=i/tiers
  const tileCol=tint(tileBase,.91+t*.14+(i%2?-.022:.018))
  const gableCol=tint(gableBase,.98+t*.035)
  B(0,0,yi,wallW,zIn*2,dy,gableCol,stone)
  for(let s of duo)B(0,s*(zIn+stripD*.5),yi,roofW,stripD,dy,tileCol,pantile,0)
 }
 // 顶阶合脊瓦面
 const yApex=ySlope+tiers*dy
 B(0,0,yApex,roofW,1.42,dy,tint(tileBase,1.06),pantile,0)

 // 横向通脊：脊底压瓦、脊座、白灰粉刷脊身、压顶瓦冠、顶脊线与两端脊吻（最高点 8.93）
 const yRidge=yApex+dy
 for(let s of duo)B(0,s*.44,yRidge,roofW,.16,.06,0x484b50,pantile,0)
 B(0,0,yRidge,roofW,.72,.11,ridgeBase,roof)
 B(0,0,yRidge+.11,19.96,.42,.16,ridgeLime,cornice)
 B(0,0,yRidge+.27,19.96,.56,.104,ridgeCap,roof)
 B(0,0,yRidge+.374,19.96,.30,.07,ridgeTop,roof)
 for(let s of duo){
  B(s*10.17,0,yRidge+.11,.38,.54,.224,0x46494d,roof)
  B(s*10.22,0,yRidge+.334,.28,.42,.11,0x56595d,roof)
 }
}
// The second floor and open south gallery can be seen between the trees
// on either side of the grey lodge in the 2017 campus street panoramas.
function fourthRoom(){
 const w=19.667,d=9.955,h=7.591
 const brick=0x898177,plinth=0xa39d93,cap=0xddd6c9,sill=0xb5afa6,clay=0x794f44
 const lintel=0x6c5f54,glass=0x354748
 cover(0,0,w,d)
 B(0,-1.438,0,w+.051,d-2.825,.788,plinth,stone)
 B(0,-1.438,.786,w,d-2.876,h-.786,brick,33)
 B(0,-1.438,.692,w+.133,d-2.737,.16,sill,cornice)
 B(0,-1.432,3.998,w+.056,d-2.775,.156,0xa09786,33)
 B(0,0,h-.239,w+.148,d+.133,.257,lintel,cornice)
 at(0,0,0,fourthTileRoof,h-5.668)
 function oldFrame(x,y,width,n){
  B(x,.053,y-.051,width+.226,.148,2.07,lintel)
  B(x,.125,y,width,.088,1.975,glass,30,n)
  B(x,.166,y-.153,width+.354,.318,.167,sill,cornice)
  B(x,.121,y+1.984,width+.352,.157,.12,0xaa9180,33)
 }
 function door(x,j){
  B(x,.036,.36,1.815,.142,2.809,0x372b26)
  B(x,.122,.425,1.657,.117,2.28,0x624537)
  B(x,.177,2.736,1.536,.042,.372,0x40555a,pane,.572)
  for(let t of duo){
   B(x+t*.391,.208,1.42,.654,.067,1.202,0x354448,pane,.293+j*.045)
   B(x+t*.389,.211,.567,.636,.056,.68,0x553730)
   B(x+t*.141,.276,1.073,.047,.086,.343,0xb5a490)
  }
 }
 // The west gable is a plain wall. The two-storey veranda continues around
 // the south corner. Windows facing away from the walk are approximate.
 at(0,-d*.5,PI,()=>lineOf(6,18.536,(x,b,i)=>{
  for(let j=0;j<2;j++)oldFrame(x,1.248+j*3.702,1.489,.149+.122*i)
 }))
 for(let t of duo)at(t*w*.5,-1.421,t*H,()=>{
  for(let s of duo){
   if(t>0)for(let j=0;j<2;j++)oldFrame(s*1.76,1.267+j*3.713,1.448,.439+s*.249)
   B(s*3.237,.216,.117,.139,.143,h-.157,0xdbd6c7)
   B(s*3.241,.263,.132,.163,.37,.178,0xa69885)
  }
  B(0,.08,3.662,7.018,.216,.134,0x826859,33)
 })
 at(0,2.102,0,()=>lineOf(6,18.953,(x,b,i)=>{
  if(i===1||i===4)door(x,i)
  else oldFrame(x,1.291,1.42,.258+.11*i)
  oldFrame(x,4.848,1.396,.765-.09*i)
 }))
 // The brick piers are set just inside the light balcony band.
 B(0,3.596,0,w+.124,3.003,.369,0xafa798,stone)
 B(0,3.578,.364,w+.211,3.16,.08,0xd0cbbb,cornice)
 B(0,3.546,3.672,w+.09,3.143,.355,0xcec8bb,cornice)
 B(0,4.967,4.029,w-.023,.205,.902,0xe9e9de)
 B(0,5.043,4.883,w+.057,.273,.117,0xf4f1e9,6)
 B(0,5.03,4.105,w+.193,.16,.102,0xbebdb6)
 for(let j=-3;j<=3;j++){
  let x=3.154*j
  B(x,4.679,.432,.564,.604,3.26,0x92887f,33)
  B(x,4.698,.445,.692,.658,.365,plinth,stone)
  B(x,4.679,3.585,.61,.621,.143,cap,cornice)
  B(x,4.594,4.017,.516,.484,3.336,0x857b72,33)
 }
 for(let s of duo){
  B(s*9.641,3.527,4.018,.269,2.94,.9,0xe1e1dc)
  B(s*9.631,3.532,4.887,.336,2.993,.111,cap,cornice)
  B(s*9.661,4.981,.039,.124,.121,h-.09,0xa09881)
 }
 at(1.58,5.158,0,()=>steps(2.609,1.057,.316,2,0xc5bdad))
 at(7.859,5.158,0,()=>steps(2.614,1.037,.318,2,0xc4bca9))
 B(0,4.923,7.227,w+.145,.374,.195,clay,cornice)
 B(0,5.038,7.427,w+.237,.274,.126,0x473f38)
}
// The lodge and capped stone post are separate from the long building.
// Baidu's campus imagery shows their location but the notice is unreadable.
function fourthYard(){
 at(-39.622,-269.338,0,fourthBrickLodge)
 at(-45.934,-265.566,0,()=>{
  const sandstone=0xaa9578
  B(0,0,0,.841,.821,.274,0x837563,stone)
  B(0,0,.264,.649,.653,3.669,sandstone,stone)
  B(0,0,3.916,1.091,1.103,.115,0xa4896b,cornice)
  B(0,0,4.022,.934,.915,.153,0xc0a789,stone)
  B(0,0,4.172,.748,.726,.16,0xb6a080,stone)
  B(0,0,4.322,.565,.553,.09,0x917d65)
  B(0,0,4.411,.65,.654,.089,0xb09877,cornice)
  disc(0,0,4.499,.226,.148,0xceb592,stone,6)
  disc(0,0,4.636,.154,.083,0xc9ab84,stone,6)
  for(let y of [1.913,2.707,2.902])B(-.056,.341,y,.133,.114,.096,0x705743)
 })
 const oldSeed=seed
 hedge(-44.28,-265.401,-39.526,-265.401,1.093,.914,0x527535)
 hedge(-34.451,-265.47,-27.735,-265.47,.974,.813,0x60893e)
 hedge(-27.782,-265.53,-27.782,-271.665,.918,.796,0x54823f)
 hedge(-44.961,-265.832,-44.961,-270.13,.924,.991,0x658440)
 for(let [x,z,size] of [[-33.877,-270.845,1.919],[-29.105,-270.193,2.136],[-31.023,-268.668,2.095],[-32.117,-266.607,1.112],[-42.17,-265.907,1.064]])bush(x,z,size)
  // Fine branches over the lodge leave the roof and window grille visible.
 for(let [x,z,t] of [[-34.317,-267.517,.316],[-44.81,-270.846,.373]]){
  B(x,z,0,.251,.247,2.669,0x715344)
  for(let s of duo){
   overheadBar(x,z,2.545,x+s*.884,z+.521*s,5.923,.181,0x694d3d)
   overheadBar(x+.62*s,z+s*.395,4.945,x+1.284*s,z-.747,6.06,.129,0x6c5144)
   B(x+s*.929,z+.49*s,5.519,1.839,2.219,1.104,0xc9daaf,leaf,t)
   B(x+s*1.197,z-.839,5.848,1.527,1.778,.713,0xbfcfa1,leaf,t)
  }
  B(x,z+.087,6.414,2.89,2.489,1.248,0xe5e5c2,leaf,t+.075)
  B(x+.085,z+.113,7.649,1.723,1.708,.723,0xe3ecc8,leaf,t)
  treeCount++
  soft(x,z,2.561,2.37,0,.782)
 }
 seed=oldSeed
 rect(-32.974,-273.71,14.531,2.476,'#c5c0ad',0,.33)
 rect(-29.891,-273.58,2.878,2.668,'#cac2ae',0,.38)
 rect(-36.135,-273.729,2.79,2.895,'#c9c2ad',0,.33)
 rect(-37.215,-265.128,2.447,2.601,'#d1c9b9',0,.096)
 rect(-47.559,-268.341,2.017,9.738,'#c8c2ae',0,.22)
 rect(-44.017,-273.673,8.816,1.943,'#c1bba8',0,.22)
 rect(-41.096,-265.077,12.92,1.204,'#bbaf98',0,.13)
}

// 莘园南面。低矮的入口横穿前后进深，中段越过连续的高窗。
// 方塔东面。航拍里北段是蓝棚与褐色设备，后方灰顶露出两根细管。
function xinYuanBath(){
 const wallCream=0xf5efe5,wallShade=0xe6dfd1,wallLight=0xf7f3e9,plinthCol=0xbdb8ad
 const copeCol=0x7c7670,deckDark=0x524c4a,pitchDark=0x45464b,pitchEdge=0x56575d
 const signGreen=0x2d9b62,signTrim=0xe8eee6,signAccent=0x9cd9b4
 const shedBlue=0x3b7ec2,shedRoof=0x5093d4,shedTrim=0x2a5f94
 const equipBrown=0x734d3e,equipDark=0x4e3932,pipeGrey=0x5c6269
 const winGlass=0x415f70,doorGlass=0x2d4857,aluFrame=0xdbe0de,stepStone=0xc9c3b8

 function sideWin(x,z,y,len,h,dir,v){
  const ox=dir<0?-1:1
  B(x+ox*.05,z,y,.10,len,h,winGlass,sash,v)
  B(x+ox*.09,z,y-.12,.18,len+.16,.12,wallLight,cornice)
  B(x+ox*.09,z,y+h,.18,len+.16,.14,wallLight,cornice)
 }

 cover(0,0,17.6,29.0)
 cover(-5.20,15.45,5.0,2.1,0,.55)
 cover(-9.20,11.40,1.0,2.9,0,.45)

 B(0,0,0,17.50,28.90,.44,plinthCol,cornice)

 B(-4.65,4.725,4.036,8.2,19.45,2.464,wallCream,stone)
 B(-4.65,2.069,.44,8.2,14.138,3.596,wallCream,stone)
 B(-4.65,14.044,3.993,8.2,.812,.049,wallCream,stone)
 B(-7.339,13.969,.44,2.821,.961,3.574,wallCream,stone)
 B(-2.125,10.048,.44,3.15,1.82,3.595,wallShade,stone)
 B(-4.143,11.613,.448,2.729,.767,3.553,wallCream,stone)
 B(-.926,12.082,.449,.751,2.411,3.526,wallCream,stone)
 B(-4.47,4.725,6.50,7.84,18.73,.16,deckDark,roofFelt)
 B(-4.65,14.27,6.50,8.20,.36,.92,wallCream,cornice)
 B(-4.67,14.27,7.42,8.24,.44,.12,copeCol,roof)
 B(-4.67,14.49,6.44,8.24,.08,.10,wallLight,cornice)
 B(-8.57,4.545,6.50,.36,19.09,.92,wallCream,cornice)
 B(-8.57,4.525,7.42,.44,19.05,.12,copeCol,roof)
 // 露台后缘加高白墙栏板（衔接后段矮坡屋面）
 B(-4.47,-4.82,6.50,7.84,.36,1.78,wallShade,stone)
 B(-4.47,-4.82,8.28,7.84,.42,.12,copeCol,roof)

 B(4.10,4.54,3.778,9.30,19.08,5.302,wallCream,stone)
 B(4.10,2.899,.44,9.30,15.798,3.339,wallCream,stone)
 B(6.575,12.42,.44,4.35,3.253,3.338,wallCream,stone)
 B(1.924,10.992,.44,4.962,.497,3.338,wallCream,stone)
 B(-.325,14.265,.44,.45,.37,8.64,wallCream,stone)
 B(6.575,14.265,.44,4.35,.37,8.64,wallCream,stone)
 B(2.15,14.22,3.694,4.50,.28,.256,wallShade,stone)
 B(2.15,14.28,3.95,4.50,.40,.14,wallLight,cornice)
 B(2.15,14.34,5.58,4.50,.52,.22,wallLight,cornice)
 B(2.15,14.22,5.80,4.50,.28,.85,wallShade,stone)
 B(2.15,14.28,6.65,4.50,.40,.14,wallLight,cornice)
 B(2.15,14.34,8.28,4.50,.52,.22,wallLight,cornice)
 B(2.15,14.265,8.50,4.50,.37,.58,wallCream,stone)

 for(let r=0;r<2;r++){
  const ry=r?6.79:4.09
  B(1.15,14.14,ry,1.98,.12,1.49,winGlass,sash,r?.62:.78)
  B(.11,14.17,ry,.10,.18,1.49,aluFrame)
  B(2.19,14.17,ry,.10,.18,1.49,aluFrame)
  B(1.15,14.235,ry,.09,.07,1.49,aluFrame)
  B(2.48,14.22,ry,.48,.28,1.49,wallShade,stone)
  B(3.45,14.14,ry,1.26,.12,1.49,winGlass,sash,r?.46:.72)
  B(2.77,14.17,ry,.10,.18,1.49,aluFrame)
  B(4.13,14.17,ry,.10,.18,1.49,aluFrame)
  B(3.45,14.235,ry,.08,.07,1.49,aluFrame)
 }

 bathThresholds()

 // 右段平屋顶、四周栏板、深色压顶与屋面小气窗盒
 B(4.10,4.725,9.08,8.58,18.73,.16,deckDark,roofFelt)
 B(4.10,14.27,9.08,9.30,.36,.64,wallCream,cornice)
 B(4.10,14.27,9.72,9.38,.44,.12,copeCol,roof)
 B(4.10,-4.82,9.08,9.30,.36,.64,wallCream,cornice)
 B(4.10,-4.82,9.72,9.38,.44,.12,copeCol,roof)
 B(-.37,4.725,9.08,.36,18.73,.64,wallCream,cornice)
 B(-.37,4.725,9.72,.44,18.65,.12,copeCol,roof)
 B(8.57,4.725,9.08,.36,18.73,.64,wallCream,cornice)
 B(8.57,4.725,9.72,.44,18.65,.12,copeCol,roof)
 B(4.10,14.49,8.98,9.34,.08,.10,wallLight,cornice)
 B(4.15,3.80,9.24,1.45,1.75,.36,0x8b8984,cornice)
 B(4.15,3.80,9.60,1.57,1.87,.08,copeCol,roof)

 // 右段高出露台一侧（-x 内墙）竖向壁柱与高窗阴影节奏
 for(let pz of [11.6,7.0,2.4,-2.2])B(-.60,pz,6.66,.10,.34,2.42,wallShade,stone)
 for(let wz of [9.3,4.7,.1])B(-.59,wz,7.32,.08,1.48,1.18,winGlass,sash,.28)

 // 绿色横檐下有独立的北向店面。向西转过直角是沿整排外墙的浴室台阶。
 at(-8.75,11.384,-H,campusGrocery)
 // 附墙落水管、卡箍与表箱，绕到侧巷在两条门边分别收口。
 for(let u of [-8.344,-.728,7.963]){
  let y=u<-.65?7.391:9.691
  B(u,14.644,u===-.728?3.938:.193,.151,.177,y-(u===-.728?4.012:.254),0x9c9b94,6)
  if(u!==-.728)B(u,14.742,.166,.155,.353,.175,0x706d68,6)
  B(u,14.461,y-.252,.162,.519,.173,0xb4b0a4,6)
  for(let h=u===-.728?4.955:.681;h<y;h+=2.137)B(u,14.608,h,.228,.324,.073,0x73756d)
 }
 B(-8.881,6.684,1.094,.275,1.018,1.424,0x8e9896,6)
 B(-9.048,6.684,1.165,.125,.881,1.283,0xc0c9c4)
 B(-9.124,6.684,2.069,.079,.631,.171,0x455654)
 B(-9.024,6.695,2.453,.113,.124,2.407,0xb4b1a9)

 // 左段正面靠右单扇二层窄窗（照片中紧邻高段交界处）
 B(-1.55,14.50,4.10,1.24,.10,1.46,winGlass,sash,.65)
 B(-1.55,14.54,3.98,1.44,.18,.12,wallLight,cornice)
 B(-1.55,14.54,5.56,1.44,.18,.14,wallLight,cornice)
 for(let fx of [-2.18,-1.55,-.92])B(fx,14.575,4.10,.08,.06,1.46,aluFrame)

 const northWins=[10.6,7.3,4.0,.7,-2.6]
 for(let i=0;i<northWins.length;i++){
  sideWin(-8.75,northWins[i],4.15,1.62,1.70,-1,.36+(i%3)*.18)
 }
 for(let pz of [13.85,8.95,5.65,2.35,-.95,-4.30]){
  B(-8.83,pz,pz>8.9?3.981:.44,.16,.40,pz>8.9?2.519:6.06,wallShade,stone)
 }
 for(let gz of [4.0,.7,-2.6])B(-8.80,gz,1.90,.10,1.44,1.05,winGlass,sash,.30)


 // 蓝色铁皮棚
 B(-4.15,7.80,6.66,4.24,6.54,.14,0x7c8287,cornice)
 B(-4.15,7.80,6.80,4.10,6.40,1.86,shedBlue)


 for(let rz of [5.40,7.80,10.20])B(-6.23,rz,6.80,.06,.14,1.86,shedTrim)
 B(-6.23,9.00,6.84,.06,1.02,1.58,shedTrim,cornice)
 // 褐色器械主机与散热百叶
 B(-5.45,.55,6.66,4.60,5.00,.18,0x524c48,cornice)
 B(-5.45,.55,6.84,4.40,4.80,2.26,equipBrown,stone)
 B(-5.45,.55,9.10,4.56,4.96,.16,equipDark,roof)
 B(-5.45,2.99,7.35,3.10,.08,1.25,0x3b312e,screenWall)
 B(-7.69,.55,7.35,.08,3.30,1.25,0x3b312e,screenWall)
 // 褐色器械右侧辅助机箱与连接风管
 B(-2.05,-.45,6.66,1.75,3.20,1.56,0x8a7d72,cornice)
 B(-2.05,-.45,8.22,1.85,3.30,.14,0x625a54,roof)
 B(-2.05,-3.345,7.45,.42,2.59,.42,pipeGrey,cornice)

 // 蓝色折板棚有一高一低两面和端部收边，相邻设备箱靠墙排布。
 for(let i=0;i<7;i++){
  const x=-4.15+(i-3)*.606
  B(x,7.8,8.623+(.185-.063*abs(i-3)),.61,6.718,.136,i%2?0x4a8cc1:0x548ec3,5)
  B(x+.231,7.8,8.739+(.185-.063*abs(i-3)),.056,6.722,.056,0x7da9ce,6)
 }
 B(-4.15,7.8,8.938,.155,6.78,.061,0x8cb2d2)
 B(-4.128,11.041,6.874,3.937,.137,1.693,0x37699b)
 for(let i=-6;i<=6;i++)B(-4.11+i*.292,11.108,6.991,.052,.04,1.612,0x508bb2,6)
 for(let s of duo){
  B(-4.13+s*1.993,7.815,8.347,.159,6.638,.236,0x2b527b,6)
  B(-4.09+s*1.891,11.222,6.657,.101,.148,1.814,shedTrim)
  for(let j=0;j<3;j++)B(-4.096+s*1.483,2.848+j*.46,6.791,.125,.139,.514,0x9a9487)
  B(-4.096+s*1.483,3.691,7.295,.132,2.509,.123,0xb9b5a6,6)
 }
 // 辅机检修路、两道保温管、绕过高墙的上水立管。
 for(let j=0;j<2;j++){
  const x=-1.047-j*.36
  B(x,5.379,6.98,.186,8.767,.185,0xaeb3ad,6)
  B(x,9.746,6.997,.171,.172,.842,0x8c8f8a,6)
  B(x-.428,9.751,7.732,.987,.174,.178,0xb9b7ae,6)
  B(x,.985,6.925,.19,.213,.683,0x8e9490,6)
  for(let t=0;t<5;t++)B(x,1.622+t*1.806,6.91,.251,.092,.253,0x797c75)
 }
 for(let i=0;i<5;i++)B(-7.051,3.861+i*1.171,6.653,1.363,1.064,.087,0x867f74,6)
 for(let x of [-7.511,-3.451]){
  B(x,.513,9.143,.137,4.724,.187,0x855c45)
  for(let z of [-1.659,2.687])B(x,z,6.828,.147,.186,2.441,0x523c30)
 }

 B(0,-9.725,.44,17.50,9.45,7.38,wallCream,stone)
 // 深灰阶梯矮坡屋顶（前缘齐 z-5.00 不穿插，背侧及两侧微出檐）
 B(0,-9.86,7.82,18.06,9.72,.48,pitchEdge,roof)
 B(0,-9.86,8.30,16.40,8.20,.46,pitchDark,roof)
 B(0,-9.86,8.76,14.20,6.50,.46,tint(pitchDark,1.04),roof)
 B(0,-9.86,9.22,11.80,4.70,.46,tint(pitchDark,1.08),roof)
 B(0,-9.86,9.68,9.20,2.80,.46,pitchEdge,roof)
 B(0,-9.86,10.14,7.60,.85,.14,0x62646b,roof)
 // 后方深灰矮坡顶上两根竖向细管（左略低12.14，中左较高12.72，均<13）
 B(-6.28,-10.15,9.22,.62,.62,.30,0x4b4f55,cornice)
 B(-6.28,-10.15,9.52,.34,.34,2.48,pipeGrey,cornice)
 B(-6.28,-10.15,12.00,.50,.50,.14,0x3b3f45,roof)
 B(-2.35,-9.86,10.28,.66,.66,.32,0x4b4f55,cornice)
 B(-2.35,-9.86,10.60,.36,.36,1.96,tint(pipeGrey,1.12),cornice)
 B(-2.35,-9.86,12.56,.54,.54,.16,0x3b3f45,roof)

 // 后段北侧功能窗与檐下暗带
 B(-8.80,-9.725,7.48,.10,9.45,.34,0x6c6e72,cornice)
 for(let rz of [-7.5,-11.6]){
  B(-8.80,rz,4.55,.10,2.50,1.55,winGlass,sash,.34)
  B(-8.80,rz,1.65,.10,2.30,1.60,0x475058,screenWall)
 }

 for(let bx of [-4.2,4.0]){
  B(bx,-14.50,4.60,4.50,.10,1.35,winGlass,sash,.28)
  B(bx,-14.53,4.48,4.68,.16,.12,wallLight,cornice)
 }
 B(-4.2,-14.50,1.45,3.20,.10,1.65,0x465058,screenWall)

 // 南墙（+x）：高段少量高窗与后段高窗，立面整洁留白，不超 x+10
 for(let sz of [8.5,3.0,-2.2])sideWin(8.75,sz,6.85,1.95,1.25,1,.30)
 for(let sz of [5.8,.4])sideWin(8.75,sz,4.15,1.75,1.15,1,.38)
 sideWin(8.75,-9.8,4.65,3.10,1.25,1,.25)
}

// 东环路看向东门。2021 和 2022 年街景里，中间完全敞开，石墙向两侧退一层。
// 面向街道时，南墙为英文，北墙为中文。门洞退入石墙内，后侧按校园内全景收口。
function dongHuanGate(){
 const old=seed
 const rose=0xe1cdbf,rose2=0xd4bbae,join=0xb19788,base=0xa09186,cap=0xe6d4c7
 const dark=0x3e474c,trim=0xcfcdc1,glass=0x41616c,bronze=0x896036,gold=0xb68a4a
 const gap=6.448,step=21.919,wing=33.034,H1=6.867,H2=4.432
 // 砖缝不画在同一平面。前墙上小块的色差和两边整齐的短墙对应。
 function facing(a,b,z,B0,t,n,rows,s,main=true){
  const w=(b-a)/n,h=(t-B0)/rows
  B(s*(a+b)*.5,z-.116,B0,b-a,.217,t-B0,join,6)
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const shade=[1,.987,.964,.995,.99,1.018][(i*7+j*5+(s>0?2:0))%6]
   B(s*(a+w*(i+.5)),z+.007,B0+h*j+.018,w-.041,.088,h-.04,tint(main?rose:rose2,shade),6)
  }
 }
 function shutter(x,z,y,w,h){
  B(x,z,y,w,.184,h,dark,6)
  B(x,z+.097,y+.082,w-.16,.11,h-.16,glass,15,.284)
  B(x,z+.164,y+h*.747,w-.09,.102,.082,trim)
  B(x,z+.141,y-.116,w+.144,.299,.117,0xc7b8ae,6)
  for(let v of [-.34,0,.34])B(x+v*w,z+.184,y+.074,.069,.094,h-.158,trim)
 }
 function roofEdge(a,b,y,d,s){
  const x=s*(a+b)*.5,w=b-a
  B(x,.974-d*.5,y-.133,w+.136,d+.188,.176,cap,6)
  B(x,.974-d*.5,y+.027,w-.226,d-.218,.109,0xa69a90,roofFelt)
  for(let k of duo)B(x+k*(w*.5-.047),.974-d*.5,y+.018,.116,d-.024,.144,rose2,6)
  for(let k of duo)B(x,.974-d*.5+k*(d*.5-.047),y+.019,w-.037,.117,.156,rose2,6)
 }
 // 门两边是一对能穿过石墙的小门和嵌入墙体的值班窗。
 for(let s of duo){
  const c=0xe1c6b7,margin=gap+1.084,room=12.826,y=3.611,back=-2.506,d=3.38
  cover(s*(gap+step)*.5,-.691,step-gap,d+.213)
  B(s*(gap+step)*.5,-.817,y,step-gap,d,H1-y-.098,rose2,stone)
  B(s*(gap+margin)*.5,-.816,0,margin-gap,d,y+.01,rose2,stone)
  B(s*(room+step)*.5,-.816,0,step-room,d,y+.01,rose2,stone)
  B(s*(gap+margin)*.5,-.81,.012,margin-gap+.046,d+.152,.383,base,stone)
  B(s*(room+step)*.5,-.81,.012,step-room+.041,d+.166,.387,base,stone)
  // 横向石缝贯通门房、边墙。浅色短檐与门头分开。
  facing(gap,step,1.076,y,H1-.125,7,4,s)
  facing(gap,margin,1.076,.383,y,1,4,s)
  facing(room,step,1.076,.383,y,4,4,s)
  facing(room-.791,room,1.076,.377,y,1,4,s)
  B(s*(room-.402),-.817,0,.786,d,y,c,stone)
  B(s*(gap+step)*.5,-.822,H1-.326,step-gap+.035,d+.041,.221,0xcdb9ac,6)
  roofEdge(gap,step,H1,3.484,s)
  for(let h of [.401,1.191,1.989,2.797,3.627,4.393,5.169,5.965]){
   B(s*(gap+.036),-.816,h,.127,d+.093,.046,join)
   B(s*(step-.026),-.816,h,.115,d+.126,.045,join)
  }
  B(s*(room-.394),-.841,0,.839,d+.153,.379,base,stone)
  const p=(margin+room-.788)*.5
  B(s*p,-.819,3.432,4.548,d+.433,.179,0x9f8d80,6)
  B(s*p,1.279,3.431,4.983,1.137,.194,0xcecbc1,6)
  B(s*p,1.787,3.432,4.91,.129,.147,0x7b8581)
  B(s*p,1.316,3.374,1.368,.222,.059,0xfff1c4,bulb,.858)
  B(s*p,back+.027,3.406,4.743,.343,.224,0xd4beb1,6)
  for(let i of [-1,1]){
   B(s*p+i*1.676,1.255,3.398,.086,.891,.182,0x73736e)
   overheadBar(s*p+i*1.676,1.121,3.844,s*p+i*1.676,1.664,3.622,.069,0x646868)
  }
  // 门洞一侧的金属窗框与亮灯的侧窗。
  at(12.006*s,-.576,-s*H,()=>shutter(0,.037,1.044,2.286,1.67))
  at((room+step)*.5*s,back,PI,()=>{
   shutter(1.884*s,.047,1.034,3.393,1.699)
   B(-1.963*s,.041,.046,1.522,.19,2.564,0x424440,6)
   B(-1.963*s,.127,.141,1.312,.124,2.381,0x5c6966,15,.286)
   B(-1.963*s,.217,2.053,1.35,.108,.077,trim)
   B(-1.962*s,.253,.051,1.663,.547,.104,0xb4aca1,stone)
   B(-1.369*s,.221,1.036,.069,.126,.452,0xd7d6c7)
  })
  // 门内侧的闸机不挡中间通道。
  for(let j of [0,2]){
   const x=s*(7.991+1.735*j)
   B(x,-.373,.015,.343,1.549,.897,0x929d9d,6)
   B(x,-.362,.882,.379,1.596,.126,0x3f5255,6)
   B(x,.141,1.003,.234,.231,.349,0x42555b)
   B(x,.267,1.191,.157,.071,.088,0x7be2a6,bulb,.523)
  }
  // 门口浅色窄杆、折合的短栏和照明。
  B(s*(gap+.431),.217,H1+.083,.067,.072,1.849,0xc4c7be)
  B(s*(gap+.415),.221,H1+1.901,.11,.09,.113,0xc1c6bf,6)
  B(s*(gap+.477),1.207,4.609,.361,.334,.407,0x9b3429,6)
  B(s*(gap+.468),1.39,4.669,.258,.092,.24,0xffbf82,bulb,.83)
  B(s*5.589,.11,.013,.803,.726,.203,0x8c8983,stone)
  B(s*5.597,.139,.198,.671,.526,1.06,0xb7c2c2,6)
  B(s*5.598,.126,1.238,.701,.554,.149,0x364550,6)
  B(s*5.597,.418,.859,.474,.064,.181,0x436263,6)
  B(s*5.588,.164,1.32,.101,.11,.695,0xb1b6ab,6)
  B(s*5.588,.173,1.941,.344,.245,.259,0x454e51,6)
  // 英文侧的长匾和中文侧的书法字放在低墙上。
  const w=wing-step
  B(s*(wing+step)*.5,.579,0,w,.639,H2,rose2,stone)
  B(s*(wing+step)*.5,.612,.01,w+.107,.778,.347,base,stone)
  facing(step,wing,1.071,.354,H2-.104,5,5,s)
  B(s*(wing+step)*.5,.707,H2-.107,w+.158,1.01,.136,cap,6)
  B(s*(wing+step)*.5,.671,H2+.018,w+.069,.867,.096,0xd8bfb2,6)
  const name=s>0?'苏州大学':'SOOCHOW UNIVERSITY',span=s>0?17.214:15.801
  const x=s*23.011,h=s>0?2.432:2.173,size=s>0?2.062:1.112
  lettering(x+.043,1.166,h-.074,name,span,size,bronze,false,false,s>0)
  lettering(x,1.218,h,name,span,size,gold,false,false,s>0)
  // 校名墙两端交替出现蓝绿窄玻璃和浅石板。围墙到开口处折回校园。
  const n=9,spacing=3.621,Q=wing+n*spacing
  if(s<0){
   B(-wing,.965,.011,.492,1.611,4.254,rose2,stone)
   B(-wing,4.507,.019,.558,7.496,3.326,rose2,stone)
   B(-wing,4.491,3.319,.637,7.591,.132,cap,6)
   B(-wing,4.519,.021,.673,7.547,.283,base,stone)
   B(-23.049,1.911,.006,19.861,1.311,.162,base,stone)
   for(let j=0;j<17;j++)B(-13.851-j*1.147,1.917,.151,1.149,1.097,.672+.09*sin(j),0x627741,pine)
  }
  at(0,s<0?8.392:0,0,()=>{
   soft(s*(Q+wing)*.5,.516,n*spacing,.696,0,.81)
   B(s*(Q+wing)*.5,.619,0,n*spacing,.761,.389,base,stone)
   B(s*(Q+wing)*.5,.627,4.207,n*spacing,.789,.194,0xdac9bf,6)
   for(let j=0;j<n;j++){
    let a=wing+spacing*j,b=a+spacing-.781,x=s*(a+b)*.5
    B(x,.561,.384,b-a,.583,3.849,0xd3bdae,stone)
    facing(a,b,.974,.398,4.215,1,5,s)
    const m=s*(b+.389)
    B(m,.558,.384,.781,.441,3.862,0x95b7bb,6)
    B(m,.834,.481,.684,.193,3.651,0xa7ced1,6)
    for(let k of duo)B(m+k*.369,.847,.358,.084,.372,3.905,0xabb9b8,6)
    B(m,.943,2.207,.734,.122,.101,0x8fa6a5,6)
   }
   B(s*(Q+.42),.673,0,.871,.922,4.346,rose,stone)
   B(s*(Q+.42),.668,4.313,.918,1.042,.172,cap,6)
   B(s*(Q+.52),-.638,.021,.713,2.28,3.368,rose2,stone)
   for(let j=0;j<4;j++)B(s*(Q+.52),-.631,.558+j*.755,.747,2.292,.043,join)
   // 贴墙低绿篱，背面留出窄步道。
   const begin=s<0?wing:13.188,length=Q-begin
   B(s*(Q+begin)/2,1.894,0,length,1.302,.183,0xaba191,stone)
   for(let i=0;i<27;i++){
    const q=s*(begin+length/27*(i+.5)),h=.61+.083*cos(i*2.483+s)
    B(q,1.861,.151,length/27+.023,1.181,h,i%3?0x627840:0x526f3d,2)
    B(q,1.871,h+.112,length/27-.053,.985,.202,i%4?0x89a350:0x9b9049,2)
   }
  })
 }
 // 外侧红伞和门房前的红色折叠棚，采用 2022 街景中的南侧布置。
 function roundShade(x,z){
  soft(x,z,2.281,2.299,0,.541)
  B(x,z,0,.438,.433,.143,0x6f6c60,stone)
  B(x,z,.125,.084,.083,3.186,0xb2b3aa,6)
  for(let i=0;i<4;i++){
   const w=2.727-i*.58
   B(x,z,3.21+i*.135,w,w*.492,.155,0xb02d37,6)
   B(x,z,3.211+i*.135,w*.49,w,.154,0xad3441,6)
   B(x,z,3.217+i*.135,w*.794,w*.795,.148,0xca4343,6)
  }
  B(x,z,3.745,.145,.146,.159,0x6f5050,6)
 }
 for(let s of duo){
  roundShade(5.139*s,2.057)
  // 手推式短栏分隔两侧小门与中央车道。
  B(6.647*s,2.642,.152,.082,2.894,.895,0xb9c3bc,52)
  for(let y of [.161,1.004])B(6.647*s,2.628,y,.123,2.927,.094,0xe3e6db,6)
  for(let j of [1.263,2.614,4.036])B(6.647*s,j,.046,.118,.121,1.039,0xd2d7cf,6)
 }
 at(-9.759,3.859,0,()=>{
  soft(0,0,4.317,3.677,0,.542)
  for(let s of duo)for(let t of duo){
   B(s*2.068,t*1.817,.023,.096,.102,3.326,0xb7afa3,6)
   B(s*2.068,t*1.817,0,.351,.371,.212,0xc2b4a2,stone)
  }
  B(0,0,3.199,4.41,3.974,.252,0xa12936,6)
  for(let j=0;j<7;j++)B(0,0,3.427+.13*j,4.422-j*.538,3.97-j*.55,.136,j<3?0xbb3841:0xc83c49,6)
  B(0,0,4.326,1.158,.573,.107,0xab373f,6)
 })
 seed=old
}

// 教育超市。东侧入口在弧墙旁，临主路的一面比西面向南多出一间。
function dongQuMarket(){
 // 从东边草坪看，左为教育超市，右为教工餐厅。弧墙下层和二楼分别有浅杏色腰线。
 const white=0xe7e8e5,cream=0xeeede7,apricot=0xdeb58a,steel=0x71797a,shade=0x9d9d94
 const glass=0x4e6b76,dark=0x3a464a,bronze=0x3d3029,oak=0xdbb379
 function plain(x,z,w,d,h){
  cover(x,z,w+.12,d+.163)
  B(x,z,0,w,d,.393,shade,stone)
  B(x,z,.387,w,d,h-.389,white)
  B(x,z,2.752,w+.071,d+.087,.214,apricot,cornice)
  B(x,z,6.184,w+.145,d+.131,.167,apricot,cornice)
  B(x,z,h-.228,w+.259,d+.242,.255,apricot,cornice)
  B(x,z,h+.026,w+.074,d+.081,.327,cream,cornice)
  B(x,z,h+.347,w-.411,d-.378,.109,0x535556,roofFelt)
 }
 plain(.968,-.843,16.179,20.642,9.662)
 plain(10.066,-9.437,2.006,3.453,9.489)
 plain(2.159,10.648,18.545,2.362,9.662)
 function plate(x,z,w,d,h=6.026){
  B(x,z,h,w,d,.19,0xacaea8)
  B(x,z,h+.174,w,d+.093,.197,apricot,cornice)
  B(x,z,h+.366,w,d,.713,white,cornice)
 }
 at(0,0,H,()=>{
  // 门头在一层玻璃上方。两跨之间一根白柱，右跨是一排暖色小灯。
  B(-4.716,9.13,.142,9.102,.178,5.817,dark)
  for(let i=0;i<9;i++){
   let u=-8.681+i*1.002
   B(u,9.213,.161,.975,.088,2.427,i%3?0x334954:0x405d66,pane,.618)
   B(u,9.216,4.134,.97,.096,1.714,0x3a4952,pane,.319)
   B(u,9.272,5.378,.983,.067,.061,0x758082)
   for(let j=0;j<2;j++)B(u-.196+j*.392,9.287,4.678+.524*j,.27,.064,.039,0xe9e9d9,bulb,.542,.224)
   B(u-.475,9.31,.179,.079,.109,5.681,0x454747)
  }
  B(-4.7,9.301,.008,9.26,.202,.194,shade,stone)
  B(-4.662,9.331,2.33,9.29,.108,.079,0xb8b9af)
  B(-4.672,9.316,2.102,9.217,.079,.059,0x77837d)
  for(let i of [0,1,4,5,8])B(-8.714+i*1.018,9.304,1.045,.776,.056,.199,i%2?0x949c81:0x7a8677)
  B(-4.602,9.325,4.034,9.327,.156,.117,0xa7a7a1)
  B(-4.175,9.388,.074,.291,.275,5.939,0xe3e2db)
  B(-2.116,9.351,2.6,3.876,.247,1.432,0xd1d2cc)
  B(-2.116,9.498,3.318,3.86,.058,.041,0xa4a7a0)
  // Graduate vlog 02:57–03:04. Yellow-panel sign over the grocery,
  // LED strip between it and the square New Year paper on the glass.
  B(-6.854,9.404,2.672,5.146,.267,1.277,0xeebe31,6)
  B(-6.854,9.542,3.908,5.198,.055,.058,0xc99724,6)
  B(-6.854,9.542,2.643,5.193,.051,.062,0xf1dc82,6)
  for(let i=0;i<5;i++)B(-9.422+i*1.283,9.541,2.704,.016,.015,1.206,0xcba038,6)
  lettering(-7.143,9.581,3.482,'江苏省 教育超市',4.147,.463,0x213161)
  lettering(-7.158,9.588,3.149,'JIANGSU SCHOOL SUPPLY SUPERMARKET',4.108,.103,0x102d57)
  lettering(-5.124,9.589,2.882,'苏大东校区店',1.349,.176,0x273550)
  B(-6.683,9.399,2.135,2.479,.119,.435,0x312d32,6)
  lettering(-6.68,9.471,2.351,'欢迎入店购物',2.216,.313,0xfb513f,false,true)
  for(let s of duo){
   const x=-6.72+s*1.096
   for(let i=-4;i<=4;i++)B(x,9.425,1.491+i*.046,(5-abs(i))*.093,.05,.047,0xb93029,6)
   lettering(x,9.461,1.523,'福',.243,.225,0xf3c97c)
  }

  for(let s of duo){
   B(-6.703+s*.16,9.42,1.059,.059,.121,.689,0xd9d1b8)
   B(-1.921+s*.14,9.42,1.065,.059,.121,.687,0xd9d1b8)
  }
  for(let j=0;j<5;j++){
   let u=-3.824+j*.792
   B(u,9.655,2.141,.222,.216,.531,0x835329)
   B(u,9.655,2.202,.233,.23,.389,0xe9b255,bulb,.423)
   B(u,9.652,2.575,.046,.046,.232,0x54412c)
  }
  B(-4.781,10.567,.01,9.548,3.182,.129,0xc8c5b9,stone)
  B(-4.775,12.325,.003,9.617,.387,.062,0xcac8bc,stone)
  plate(-4.372,10.656,10.491,3.287)
  for(let j=0;j<4;j++)B(-8.104+j*2.386,10.846,5.987,.387,.383,.077,0xf7edcd,bulb,.547)
  // 左侧大圆柱直达上横梁，梁和上层露台间留一整条挑空。
  for(let i=0;i<7;i++)B(-9.866,11.143,.027,1.775,1.827,10.389,white,cornice,0,i*PI/14)
  B(-9.836,10.157,0,1.838,2.377,10.366,white)
  for(let y of [2.729,6.197,9.26])for(let i=0;i<5;i++)B(-9.866,11.143,y,1.837,1.881,.17,apricot,cornice,0,i*PI/10)
  B(.064,11.346,9.248,21.379,1.744,.155,apricot,cornice)
  B(.064,11.346,9.401,21.38,1.744,1.107,white)
  B(.064,11.346,10.507,21.465,1.82,.146,apricot,roof)
  B(10.176,10.392,0,1.444,2.457,9.375,white)
  B(10.176,11.679,2.751,1.472,.126,.198,apricot,cornice)
  B(10.176,11.675,6.197,1.466,.123,.171,apricot,cornice)
  // 弧形低墙，露台上缘是连续金属圆管栏杆，后退的二楼仍为圆弧窗。
  const cx=4.746,cz=9.104,r=4.768,n=23
  cover(cx,10.671,9.247,3.937)
  B(cx,cz,0,9.393,1.279,7.045,white)
  for(let i=0;i<n;i++){
   let a=PI*((i+.5)/n-.5)
   at(cx,cz,a,()=>{
    B(0,2.658,.012,.672,4.191,7.074,white)
    B(0,r-.046,.012,.671,.16,.175,0x9d9f99)
    for(let y of [2.756,6.186])B(0,r-.018,y,.665,.097,.196,0xe5c49f,cornice)
    for(let y of [3.611,3.684])B(0,r-.016,y,.664,.061,.019,0xb0b2af)
    B(0,2.602,7.043,.677,4.404,.089,0xdbded8,cornice)
    B(0,r-.101,7.448,.664,.05,.056,steel)
    if(i%2===1)B(0,r-.101,7.126,.048,.049,.352,steel)
   })
  }
  for(let k=0;k<13;k++){
   let a=PI*((k+.5)/13-.5)
   at(cx,8.976,a,()=>{
    B(0,1.273,7.084,.668,2.678,2.473,0xe1e2de)
    B(0,1.283,9.531,.691,2.764,.18,0xbcbbb4,cornice)
    if(k%2===1){
     B(0,2.631,7.156,.567,.149,1.795,0x384144)
     B(0,2.729,7.244,.466,.059,1.621,0x4c5e67,pane,.241)
     B(0,2.761,8.237,.54,.081,.074,0x252b2d)
     if(k===1||k===5)B(0,2.838,8.492,.627,.495,.072,0x61727a,overheadSteel,H-.278,H)
    }
   })
  }
  // 南端露台的横杆比圆墙栏杆密。
  B(-4.515,9.168,7.081,8.928,.211,1.965,0x596d76,curtain,.25)
  B(-4.19,9.283,7.072,.371,.277,2.185,cream)
  for(let j=0;j<3;j++)B(-4.552,12.156,7.221+.214*j,9.307,.072,.059,0x535a59)
  for(let j=0;j<7;j++)B(-9.05+j*1.494,12.156,7.079,.064,.074,.612,0x5f6560)
  // 教工餐厅小牌贴在圆墙的南端，北边用较新义诊照片里的浅色侧招。
  at(.082,10.597,-1.235,()=>{
   B(0,.023,2.721,1.981,.18,1.151,0x352f2b,screenWall)
   B(0,.14,2.963,1.806,.071,.651,0x254458)
   lettering(0,.199,3.275,'教工餐厅',1.51,.358,0xeae5d9)
  })
  at(8.996,11.776,0,marketSideSign)
  B(5.616,13.873,3.168,.187,.143,.174,0xc0bcab)
  B(5.617,13.94,3.084,.037,.068,.102,0x454d51)
 })
 // South face at 04:35–04:39. The brown fascia wraps back over the
 // brick return. East-facing entrance under the terrace is a separate shop.
 const fascia=0x4f403f,returnC=0x382923,metal=0x8f9186
 const windowShade=0x31434a
 for(let h of [4.013,7.163]){
  B(2.109,11.944,h-.165,18.688,.269,.159,0xceb3a3,6)
  for(let i=0;i<6;i++){
   const x=-5.522+3.04*i,w=i===0&&h<5?2.875:1.678
   B(x,11.901,h,w,.114,2.061,dark)
   B(x,11.979,h+.058,w-.071,.064,1.967,i%2?0x37515b:0x38484c,121,.287+.091*(i%3))
   B(x,12.028,h+.046,.047,.063,1.997,metal,6)
   B(x,12.027,h+1.464,w-.058,.069,.065,metal,6)
   B(x,11.981,h-.048,w+.161,.236,.084,0xe0ded7,6)
   for(let s of duo)B(x+s*(w*.5-.021),12.019,h,.041,.059,2.033,0xbab9ad,6)
  }
  if(h<5){
   B(-4,11.933,4.018,.569,.128,2.061,glass,pane,.313)
   B(-1.514,11.911,4.019,1.467,.121,2.061,glass,pane,.337)
   B(-1.597,12.023,5.482,1.557,.085,.056,metal,6)
   B(-1.815,12.017,4.018,.042,.069,2.018,metal,6)
  }
 }
 // Double conduit and fan on the upper return.
 for(let x of [-.879,-.742])B(x,12.062,3.837,.093,.089,5.974,0xb7b1a7,6)
 B(-.667,12.226,9.44,1.047,.529,.642,0xd7d3ca,condenser)
 for(let s of duo)B(-.667+s*.376,12.171,9.342,.068,.611,.096,steel,6)
 // Three fascia levels and a shadow gap across the glass.
 B(2.117,12.079,2.874,18.649,.666,1.006,fascia)
 B(2.119,12.412,3.827,18.701,.072,.081,0x928782,6)
 B(2.116,12.396,2.846,18.572,.064,.069,0x413436)
 for(let x of [-4.932,9.184]){
  B(x,12.439,2.591,2.979,.081,.872,returnC)
  for(let s of duo)B(x+s*1.537,12.477,2.778,.086,.083,.749,0x413232,6)
  B(x,12.471,3.496,3.142,.086,.078,0x362a27)
 }
 B(-6.952,10.587,2.849,.541,3.695,1.037,fascia)
 B(-6.974,10.412,.123,.249,3.132,2.752,0xa66550,brick)
 B(-7.122,8.916,.101,.114,.158,2.77,0xad887d,6)
 // Projecting name and the small circular relief, visible from the bridge.
 for(let i=0;i<22;i++){
  const t=i*TAU/22
  B(-2.886+.242*cos(t),12.479,3.331+.224*sin(t),.068,.09,.062,0xd3c6c2,6)
 }
 for(let i=-2;i<=2;i++)B(-2.885+.065*i,12.482,3.267,.041,.076,.118-.015*abs(i),0xd4c7bd,6)
 lettering(2.448,12.437,3.311,'苏州大学文化创意体验店',9.071,.591,0x2f2825)
 lettering(2.427,12.517,3.349,'苏州大学文化创意体验店',9.071,.591,0xeae5d9,false,true)
 for(let x of [-6.793,-3.172,-.593,7.369,11.071]){
  B(x,12.098,.128,.435,.479,2.788,cream)
  B(x,12.122,.071,.463,.478,.342,0xb5b0a7,stone)
 }
 for(let [x,w,count] of [[-4.973,3.105,1],[3.395,7.476,5],[9.221,3.269,2]]){
  B(x,11.931,.247,w,.181,2.498,windowShade,121,.53)
  B(x,12.043,2.139,w,.097,.053,0x727c79)
  B(x,12.034,.271,w,.122,.257,0x9c978c,stone)
  for(let k=0;k<=count;k++)B(x+w*(k/count-.5),12.056,.245,.043,.112,2.419,steel)
  for(let i=0;i<count;i++){
   const u=x+w*((i+.5)/count-.5)
   B(u,12.046,2.237,w/count-.131,.028,.237,0x967956,bulb,.192)
  }
 }
 // The glazed bay displays a light T-shirt, a tote and an open fan on risers.
 for(let [x,c,y] of [[-5.436,0xdddcd1,1.329],[-4.281,0xc3bdb3,1.133]]){
  B(x,12.153,.492,.061,.077,1.538,0x6c6051,6)
  B(x,12.174,y,.638,.092,.684,c,6)
  B(x,12.201,y+.692,.294,.092,.067,0x354447)
  for(let s of duo)B(x+s*.384,12.167,y+.389,.186,.093,.268,c,6)
 }
 for(let j=-5;j<=5;j++){
  const t=j*.173
  overheadBar(-4.656,12.246,.589,-4.657+.659*sin(t),12.246,.599+.576*cos(t),.14,j%2?0xb59c6f:0xcdb481)
 }
 B(-5.984,12.204,.544,.379,.176,.411,0x6d8547,6)
 B(-5.994,12.209,.927,.181,.065,.121,0xbc9e6a,6)
 // Recessed entrance, brushed-metal handle, low three-step threshold.
 B(-1.881,11.961,.397,2.061,.231,2.438,0x20292b)
 B(-2.388,12.097,.493,.858,.109,2.242,0x263039,121,.186)
 B(-1.242,12.168,.489,.521,.097,2.286,0x404c4f,121,.248,1.133)
 B(-1.383,12.404,1.169,.037,.048,.781,0xbdb7a7,6)
 B(-1.681,12.201,2.571,1.630,.243,.055,0xffedbe,bulb,.68)
 for(let i=0;i<3;i++){
  const z=12.346+i*.409,y=.498-.138*i
  B(-3.664,z,-.074,6.979,.418,y+.074,0x9f9689,stone)
  B(-3.641,z+.061,y-.014,7.026,.371,.041,0xc2b8a6,6)
 }
 // Two condensers, protected by the slatted silver enclosure.
 for(let x of [.368,1.413])B(x,12.486,.091,.933,.56,1.111,0xbfbfb6,condenser)
 for(let side of duo)B(.91+side*1.199,12.584,.071,.086,1.033,.923,0x8c8c84)
 for(let i=0;i<11;i++)B(.91,13.081,.127+i*.079,2.438,.056,.044,i%2?0xc1c2ba:0xdcded2,6)
 for(let i=0;i<4;i++)B(-.281+i*.797,13.092,.072,.047,.052,.941,0x929891)
 for(let j=0;j<7;j++){
  const x=2.563+j*.665
  B(x,12.716,.019,.633,1.297,.227,0xb9b6a8,stone)
  B(x,12.698,.215,.705,.937,.449+.103*sin(j*2.65),j<4?0x846233:0x5f7637,pine)
 }
 for(let u of [-5.54,6.14])
  B(u,12.101,2.802,1.267,.362,.035,0xffdda8,bulb,.293)


 for(let k=0;k<6;k++)at(-7.133,-9.569+3.18*k,-H,()=>{
  for(let f=0;f<2;f++)B(0,.046,1.375+4.426*f,1.693,.164,1.649,glass,sash,.41+.12*f)
  if(k%2)B(0,.338,4.669,1.172,.63,.765,cream,condenser)
 })

 at(1.999,-11.198,PI,()=>{
  for(let k=-2;k<=2;k++)for(let j=0;j<2;j++)B(k*2.842,.051,1.102+j*4.077,2.103,.108,2.155,glass,sash,.285+j*.166)
 })
 for(let j=0;j<3;j++){
  B(-5.369,2.36+1.706*j,10.123,1.371,1.476,1.129,0xd1d4d0,condenser)
  B(-5.369,2.36+1.706*j,11.251,1.266,1.355,.072,0x626967,screenWall)
 }
 B(-2.341,-6.786,10.118,7.428,3.485,2.443,0xe5e7de)
 B(-2.341,-6.786,12.554,7.729,3.782,.187,0x4b91bf,roof)
 for(let j=0;j<12;j++)B(-5.978+j*.661,-6.786,12.731,.053,3.764,.059,0x397899)
 B(-3.915,-4.981,10.127,1.174,.145,1.963,0x3d5360)
 B(-3.904,-4.421,12.173,1.756,1.287,.089,0x387eac,roof)
 for(let j=0;j<4;j++)B(1.412+j*1.889,1.371,10.121,1.227,2.113,.175,0x7d9194,roof)
}

function eastBathRooms(){
 const stoneC=0xc6c3b9,mortar=0xe6e3d8,glass=0x79939a,band=0xb88d77
 // 西翼在北端折向东，和东侧长楼围出小凹院。校方招租说明确认浴室两层，
 // 配房高差和高窗、屋面的风帽按现有屋顶色块与轮廓简化。
 function wing(x,z,w,d,t,base,cap){
  cover(x,z,w,d)
  B(x,z,.006,w,d,t-.036,base,stone)
  B(x,z,.034,w+.084,d+.116,.501,0x919993,stone)
  B(x,z,t-.242,w+.188,d+.228,.237,band,6)
  at(x,z,0,()=>terrace(w,d,t+.18,0xe6e0d4,cap,0,roofFelt))
 }
 function clerestory(x,y,vent=false,sky=0){
  B(x,.076,y,1.718,.165,.93,0x979f9b)
  B(x,.167,y+.084,1.524,.091,.747,vent?0x50686a:glass,vent?screenWall:sash,.273+sky*.056)
  B(x,.129,y-.106,1.811,.305,.133,stoneC,6)
 }
 wing(-14.448,.028,3.754,11.171,4.013,stoneC,0xcfcac1)
 wing(-6.76,-4.093,11.691,3.041,4.012,stoneC,0xcfcac1)
 wing(-4.946,1.808,3.77,6.68,5.768,0xd9d6c9,0x72695e)
 wing(4.872,1.784,15.916,6.701,6.738,mortar,0x505254)
 wing(14.351,1.934,3.119,10.046,6.484,0xcec6ba,0x6b5854)
 // 东端在南边稍稍突出。西端的短门廊通向后场。
 B(12.974,5.378,.035,5.931,.531,6.264,mortar,stone)
 B(12.978,5.326,6.286,6.113,.793,.338,band,6)
 B(12.995,5.303,6.607,6.075,.73,.204,0x8e7970,6)
 for(let s of duo){
  at(4.872,1.784+s*3.35,s===1?0:PI,()=>{
   B(s>0?-1.445:0,.042,3.184,s>0?13.021:15.931,.178,.233,band,6)
   lineOf(7,15.486,(x,p,k)=>{
    if(s>0&&x>4.93)return
    for(let f=0;f<2;f++)clerestory(x,1.875+f*3.137,k===0||k===6,k)
   })
   for(let x of [-5.541,1.081])B(x,.241,.185,.134,.148,6.281,0xf6f1e3)
  })
  at(-14.448+1.877*s,.028,s*H,()=>{
   lineOf(5,10.922,(x,p,k)=>{
    if(s>0&&k<3)clerestory(x,2.376,!k,k)
   })
  })
  at(-6.719,-4.093+s*1.522,s>0?0:PI,()=>{
   for(let j=-2;j<=2;j++)clerestory(j*2.163,2.486,j===1,j+2)
  })
 }
 for(let f=0;f<2;f++)for(let k=-1;k<=1;k++)at(12.965+k*1.988,5.634,0,()=>clerestory(0,1.737+3.192*f,k===1,f*4))
 at(-6.837,1.795,-H,()=>{
  for(let x of [-1.956,.162,2.251])clerestory(x,3.533,x<0)
  B(.482,.136,.136,1.484,.272,2.494,0x616d6e,18)
  B(.482,.546,2.677,2.142,1.272,.152,0xb1b9b2,6)
 })
 B(-4.947,5.205,1.774,2.351,.167,1.49,0x8f9695,screenWall)
 B(-4.948,5.199,4.085,2.597,.162,.968,glass,sash,.426)
 B(-14.473,5.645,.01,1.608,.188,2.697,0x608586,18)
 B(-14.464,5.867,3.212,2.897,1.171,.16,0xb9c1b3,6)
 B(-14.465,5.705,3.466,1.789,.165,.347,0x526376,18)
 for(let x of [.427,7.608]){
  B(x,.518,7.19,2.54,2.318,1.23,0xb79e8e,stone)
  B(x,1.697,7.33,1.841,.186,.77,0x556666,screenWall)
  B(x,.518,8.408,2.811,2.601,.164,0xb9ad9d,cornice)
 }
 for(let i=0;i<5;i++){
  const x=2.229+i*1.57
  B(x,3.369,7.193,.486,.506,.719,0xb6b8b0)
  B(x,3.369,7.898,.613,.619,.163,0xe0d8cf,6)
 }
 B(-4.991,.111,6.191,1.151,1.138,.494,0x949b98,screenWall)
 B(-4.991,.111,6.674,1.425,1.378,.108,0xc9c0b0,6)
 B(12.877,-.327,.081,.188,2.464,6.381,mortar,stone)

 B(12.905,1.386,6.771,1.215,1.036,.513,0x949b98,screenWall)
 B(12.905,1.386,7.262,1.425,1.241,.107,0xc9c0b0,6)
 // 庄先湾桥向东南看，西边低楼有一条暗蓝色长檐，檐上露出一高一低的灰褐色方箱。
 const tileGrey=0x8e8075,flashing=0x536d85
 at(-16.326,.028,-H,()=>{
  B(0,.071,.514,11.168,.157,2.966,tileGrey,stone)
  B(0,.134,.391,11.226,.202,.238,0xa79e91,stone)
  B(0,.176,3.451,11.361,.294,.183,0x394e60,cornice)
  B(0,.211,3.629,11.419,.251,.817,flashing,6)
  B(0,.229,4.444,11.505,.289,.097,0x75808c,cornice)
  for(let j=-3;j<=3;j++){
   B(j*1.791,.186,.493,.125,.134,2.98,0xafa08e,stone)
   B(j*1.791,.352,3.665,.059,.047,.752,0x6a8093)
  }
  for(let x of [-3.966,.166,4.086]){
   B(x,.157,2.596,1.085,.101,.538,0x8e8a7f)
   B(x,.19,2.644,.971,.085,.428,0x525c58,screenWall)
   B(x,.203,2.541,1.189,.188,.086,0xc7beac,cornice)
  }
  B(0,.125,1.213,11.097,.156,.076,0xb2a38f)
  for(let y of [1.424,1.706])B(0,.193,y,11.077,.092,.048,0x756960)
 })
 for(let [x,w,h,shade]of [[-9.751,4.631,2.031,0xaf9989],[-5.727,3.414,1.697,0x9b8779]]){
  B(x,-4.013,4.443,w,2.483,h,shade,stone)
  B(x,-4.012,4.415,w+.084,2.52,.244,0x82766c,cornice)
  B(x,-4.012,4.425+h,w+.101,2.598,.134,0xc0b3a3,cornice)
  for(let i=-1;i<=1;i++)B(x+i*w*.316,-5.267,4.59,.093,.115,h-.26,0x8b7969)
  B(x,-2.737,4.739,w*.733,.127,.912,0x595d59,screenWall)
  B(x,-2.652,5.693,w*.783,.343,.131,0xad9988,cornice)
 }
 // 设备间到后院留带门框的窄边，门外走廊和小院互通。
 at(-12.515,.211,H,()=>{
  B(.049,.032,.061,1.473,.113,2.214,0x787a74)
  B(.048,.106,.146,1.294,.096,2.107,0x586467,screenWall)
  B(.053,.202,.269,.076,.055,1.831,0x9c9e95)
  B(.216,.214,.859,.058,.067,.407,0xd8d2c1)
  B(0,.496,2.393,1.818,1.066,.147,0x707875,cornice)
  for(let k of duo)B(k*.763,.368,2.283,.106,.766,.119,0x66716f)
 })
 for(let i=0;i<4;i++){
  const z=-1.858+1.317*i
  B(-7.457,z,.079,.622,.584,.126,0xbab2a3,stone)
  B(-7.446,z,.186,.537,.483,1.425,0xc2beb0)
  B(-7.446,z,1.576,.654,.542,.111,0x8c8e84,cornice)
  B(-7.446,z,1.67,.133,.141,1.039,0xaaa595)
 }
 B(-7.451,.102,2.651,.159,5.559,.163,0xb3b3a8)
 B(-7.452,-2.655,2.651,1.276,.163,.163,0xb3b3a8)
 B(-7.451,2.838,2.649,1.246,.159,.171,0xaaaa9f)

 // 东门前两级素混凝土，玻璃门和木轮椅露在同一条白檐下。
 // 时刻和牌面为拍摄当时的环境细节，并非开放时间公告。
 at(15.911,2.807,H,()=>{
  const paint=0xf6f6f1,bronze=0x5e463d,dark=0x332c29,green=0x205134
  B(0,.079,.011,8.313,.163,3.811,paint,6)
  B(0,1.008,3.751,8.812,2.433,.238,0xf2f2ea,cornice)
  B(0,2.199,3.791,8.843,.124,.204,0xe6e3da,6)
  for(let i=-1;i<=1;i++){
   B(i*2.498,.069,5.113,1.151,.16,.912,0x858580)
   B(i*2.498,.134,5.187,1.015,.094,.768,glass,i===1?sash:screenWall,.278)
  }
  B(-.272,.667,.013,7.918,1.584,.389,0xaaa698,stone)
  B(-1.884,.736,.384,4.381,1.424,.053,0x8b8981,6)
  B(-.337,1.879,.006,7.075,.913,.207,0xaaa89d,stone)
  B(-.337,1.661,.179,7.075,.485,.224,0xbebbad,stone)
  for(let j=-3;j<4;j++)B(j*.99-.337,1.691,.402,.008,.406,.003,0x969080,6)
  for(let s of duo){
   const w=s>0?.77:.458
   B(s>0?3.161:-4.115,1.941,.008,w,1.16,.406,0xb5b09e,stone)
  }
  // Portal, narrow aluminium uprights and paired rubber door seals.
  at(-2.155,.112,0,()=>{
   B(0,.079,.424,3.182,.178,2.484,bronze,6)
   B(0,.13,.426,3.036,.124,2.395,dark,6)
   for(let j=0;j<4;j++){
    const x=(j-1.5)*.746
    B(x,.181,.533,.701,.039,2.218,j===2?0x172322:0x20282a,121,j===1||j===2?.611:.421)
    B(x+.363,.215,.441,.044,.072,2.352,0x85685a,6)
    B(x,.221,1.539,.699,.052,.142,0x37754a,6)
    B(x-.071,.241,1.543,.466,.043,.134,0x8cc93b,6)
    B(x+.245,.246,1.581,.089,.039,.067,0xdcecc6,6)
   }
   B(0,.224,2.727,3.14,.073,.064,0x73564c,6)
   B(0,.183,2.847,.226,.123,.086,0x312e28,6)
   B(0,.284,.439,3.192,.209,.065,0x766e64,6)
  })
  at(.565,.213,0,()=>{
   B(0,0,2.158,1.917,.073,.81,green,6)
   lettering(0,.058,2.691,'东区浴室',1.393,.302,ivory,false,false,true)
   lettering(-.491,.057,2.339,'开放时间',.684,.154,0xe5e3c7)
   lettering(.329,.057,2.339,'14:00-23:00',1.053,.133,0xe5e3c7)
  })
  at(2.937,.211,0,()=>{
   B(0,0,2.213,2.022,.074,.756,0xbee4ed,6)
   for(let i=0;i<9;i++)B((i-4)*.222,.029,2.233,.222,.056,.712,[0xf1e7cd,0xebe9d4,0xf0ede1,0xe4efd9,0xd6e6e2,0xc8e0e6,0xadd6e4,0x95cadc,0x74bddc][i],6)
   for(let i=0;i<5;i++)lettering((i-2)*.361,.082,2.723,'东区美发店'[i],.31,.31,[0xc97728,0xbe5034,0x9c4047,0x913c71,0x664987][i],false,false,true)
   lettering(-.366,.086,2.389,'浴室后侧',1.065,.247,0x28567d)
   B(.439,.098,2.364,.419,.046,.062,0x497299,6)
   for(let s of duo)overheadBar(.562,.104,2.39,.472,.104,2.39+s*.078,.035,0x37618b)
  })
  // Each side of a seat is a wooden rim with six spokes.
  function cartSeat(cx,darkWood){
   at(cx,.708,0,()=>{
    const oak=darkWood?0x6b4734:0xb67b47,rim=darkWood?0x442f27:0x805332
    for(let s of duo){
     const x=.607*s
     for(let j=0;j<12;j++){
      const a=j*PI/6,b=a+PI/6
      overheadBar(x,.318*cos(a),.331+.318*sin(a),x,.318*cos(b),.331+.318*sin(b),.055,rim)
      if(j%2===0)overheadBar(x,0,.33,x,.305*cos(a),.33+.305*sin(a),.035,oak)
     }
     B(x,.005,.282,.083,.102,.095,rim)
     overheadBar(x,-.216,.095,x,-.339,.891,.048,rim)
     B(x,0,.633,.08,.595,.037,rim,6)
     for(let t of duo)B(s*.531,t*.174,.066,.068,.078,.384,rim,6)
    }
    for(let i=-2;i<=2;i++)B(0,i*.112,.431,1.163,.099,.041,oak,6)
    for(let j=-7;j<=7;j++)overheadBar(j*.073,-.218,.457,j*.073,-.321,.846,.052,oak)
    B(0,-.316,.832,1.232,.076,.078,rim,6)
    B(0,-.329,.902,.917,.063,.04,oak,6)
   },.407)
  }
  cartSeat(.318,true)
  cartSeat(1.885,false)
  // Two short rubber bollards at the ends of the loose black/yellow cord.
  for(let [x,z] of [[-1.348,2.728],[-1.299,5.472],[-3.762,2.698]]){
   B(x,z,.008,.378,.361,.071,0x363434,6)
   for(let i=0;i<4;i++){
    let w=.214-i*.038
    B(x,z,.074+i*.149,w,w,.156,0x282933,6)
   }
  }
  for(let i=0;i<24;i++)B(-1.348+i*.002,.1144*i+2.78,.615-.223*sin(PI*i/23),.021,.116,.023,i%2?0x25252a:0xf3cf4c,6)
  parkedCycle(-.48,3.829,1.822,0x302c39,true)
  parkedCycle(.731,4.632,-1.291,0x303234,true)
  for(let i=0;i<3;i++){
   const x=-4.093,z=1.264+i*.428
   B(x,z,.408,.221,.232,.194,i===2?0x8b4e3b:0x705860,6)
   B(x,z,.57,.252,.26,.05,0x95705e,6)
   B(x,z,.616,.285,.246,.157,i===1?0x60455a:0x678939,2,.334,i*1.256)
  }
 })
 // Shrubs in the shaded recess next to the exit. Slim culms lean out of
 // two clumps, not the low windows where the outdoor units hang.
 at(13.629,8.429,H,()=>{
  B(0,0,.02,3.872,1.018,3.688,0xb6afa3,stone)
  B(0,.512,3.488,3.965,.224,.166,0xe2dfd4,cornice)
  B(-.03,.775,1.763,1.171,.554,.754,0xdad9cf,condenser)
  for(let s of duo)B(s*.404,.773,1.711,.081,.592,.067,0x686761,6)
 })
 for(let x of [11.589,14.922]){
  for(let j=0;j<8;j++){
   const a=j*2.388,s=x+.362*sin(a),t=8.924+.213*cos(a)
   const h=4.09+1.192*sin(a*3.134),dx=.573*sin(a),dz=.367*cos(a)
   overheadBar(s,t,.021,s+dx,t+dz,h,.038,0x697138)
   for(let k=0;k<3;k++){
    const q=k*.153+.632
    B(s+dx*q,t+dz*q,h*q,.833,.391,.341,[0x455924,0x627937,0x53692d][k],2,.331+.122*k,a)
   }
  }
 }


}

// 后勤办公区。前排沿河岸微斜，靠里的两座坡顶顺院墙转向。
// 两栋办公楼和医院都保留了各自的体量。这里只共用一片双坡瓦面。
function serviceRidge(w,d,y,r,wallC,tile,cap,n=7){
 let dy=r/n,ds=d/2/n
 B(0,0,y-.12,w+.42,d+.49,.19,cap,cornice)
 for(let j=0;j<n;j++){
  let b=y+j*dy,u=d/2-j*ds
  B(0,0,b,w,u*2-ds*.64,dy+.016,wallC,stone)
  for(let s of duo)B(0,s*(u-ds*.34),b+.022,w+.641,ds+.309,dy+.152,tile,pantile)
 }
 B(0,0,y+r+.01,w+.874,.541,.312,cap,roof)
}
function eastCourtyardOffices(){
 canalRear()
 // 朝引桥的矮楼是平顶，背后住宅的深色双坡屋面从它的檐口以上露出。
 at(-.716,9.883,.103,()=>{
  const w=44.76,d=7.42,y=7.366,c=0xedece3,recess=0xa49d8d,glass=0x374b50,n=11,p=(w-.47)/n
  cover(0,0,w,d)
  B(0,-.302,0,w,d-.603,y,0xd7d3c4,stone)
  B(0,-.301,0,w+.24,d-.46,.469,0x8a8884,stone)
  at(0,3.107,0,()=>{
   for(let j=0;j<=n;j++){
    let x=(j-n/2)*p
    B(x,.282,0,.504,.978,7.175,c,stone)
    B(x,.331,0,.549,.967,.354,0x908774)
   }
   for(let s of [-1,1])B(s*21.987,.312,.355,.683,.792,6.848,c)
   for(let j=-5;j<=5;j++){
    let x=j*p,lit=(7*(j+7)%19)/19
    if(j){
     B(x,.059,1.363,p-.421,.229,1.891,glass,15,lit)
     B(x,.238,1.223,p-.411,.524,.153,c,6)
     B(x,.079,.462,p-.415,.237,.782,recess,stone)
    }
    B(x,.047,4.386,p-.454,.182,2.172,glass,15,1-lit)
    for(let upper of [false,true]){
     if(!j&&!upper)continue
     const b=upper?4.386:1.363,h=upper?2.172:1.891
     B(x,.187,b+h-.49,p-.477,.078,.066,0x98a4a2)
     for(let s of duo)B(x+s*(p-.451)*.172,.163,b,.064,.079,h,0x9eaaa4)
    }
    B(x,.208,4.277,p-.408,.561,.147,c,6)
    B(x,.178,3.262,p-.439,.433,1.019,0xe1e1d6,stone)
    B(x,.212,6.557,p-.419,.641,.342,recess)
   }
   B(0,.197,.248,3.531,.418,2.938,0x243841,15,.688)
   B(0,2.094,3.491,7.496,4.255,.28,0xb2b2ad,6)
   B(0,4.182,3.439,7.62,.245,.411,0xded7c6,6)
   B(0,1.413,.008,6.817,2.494,.275,0xbdb5a6,stone)
   for(let s of duo){
    B(s*3.406,3.818,0,.384,.381,3.52,0xeae8db,stone)
    B(s*3.406,3.818,0,.463,.461,.414,0x938f88)
    B(s*3.406,3.818,3.279,.461,.468,.236,0xd5cdbf,6)
    B(s*1.693,.428,.278,.11,.114,2.942,0xe9e4d5,6)
    B(s*.12,.472,1.032,.062,.113,.827,0xc6beb0)
   }
   B(0,.437,2.657,3.503,.094,.082,0xd8d3c5)
   B(0,.429,.271,.109,.102,2.913,0xd8d3c5)
   B(0,.677,6.944,w+.317,.555,.279,c,6)
  })
  at(0,-3.71,PI,()=>{
   lineOf(13,w-1.09,(x,q,i)=>{
    for(let k of [0,1]){
     let door=i===6&&!k
     B(x,.072,door?.145:1.23+k*3.27,door?2.647:2.181,.181,door?2.728:1.709,glass,door?15:27,(i*3+k*5)%11/11)
    }
   })
   B(0,.171,3.443,w,.356,.266,c,6)
  })
  for(let s of duo){
   at(w*s*.5,0,H*s,()=>{
    B(0,.042,0,7.41,.201,7.224,0xe4dfce,stone)
    B(0,.167,6.747,7.46,.177,.201,recess)
    B(s*3.237,.178,0,.124,.173,7.12,0xb2b0a2)
    if(s===1)for(let j of [0,1])B(-1.272,.186,1.259+j*3.265,1.673,.217,1.926,glass,27,.448)
   })
  }
  B(0,0,7.132,45.22,8.437,.257,c,6)
  B(0,0,7.389,45.057,8.243,.187,0x827b72,5)
  for(let u of duo){
   B(0,4.107*u,7.514,45.197,.243,.321,0x675f55,6)
   B(22.441*u,0,7.479,.379,8.117,.312,0x5e5a55,6)
  }
  for(let j=-5;j<=5;j++)B(j*3.813,.143,7.573,.09,7.631,.042,0x79716b,5)
 })
}

function eastHouseOffice(){
 // 后勤二号楼在河西、基建处西边。灰顶据俯拍，白色窗间墙、成排宽窗和百叶按附近同类楼推定。
 const w=45.54,d=8.36,f=3,F=3.419,h=10.635
 const paint=0xecece6,rail=0xb9b9b4,deck=0x757673,gl=0x3b5360
 cover(0,0,w,d)
 B(0,0,0,w+.16,d+.166,.488,0x797b76,stone)
 B(0,0,.485,w,d,h-.485,paint,stone)
 for(let s of duo)at(0,s*d*.5,s>0?0:PI,()=>{
  for(let i=0;i<f;i++){
   let y=.398+i*F
   B(0,.012,y+2.859,w-.326,.144,.323,0x979c9d,stone)
   for(let j=-5;j<=5;j++){
    const x=j*3.87
    if(j===0&&!i){
     B(0,.118,.321,3.445,.279,2.55,0x314655,curtain,.62)
     B(0,.278,2.251,3.546,.139,.126,0xc4c8c3)
     for(let xx of [-1.08,0,1.08])B(xx,.261,.329,.093,.097,2.007,0xd5d4cc)
     for(let u of duo)B(u*.106,.314,1.137,.056,.101,.671,0xe3e3d7)
     B(0,.829,2.842,4.829,1.932,.273,0x857d73,cornice)
     B(0,.447,.021,4.962,1.415,.304,rail,stone)
     if(s>0){
      B(0,1.802,2.703,4.832,.135,.594,0x544f49,cornice)
      lettering(0,1.89,2.996,'后勤2号楼',3.012,.519,ivory)
      B(0,1.468,.012,5.269,.738,.151,0xd0d0c6,stone)
     }
    }else{
     const vv=((j+6)*9+i*7)%37/37
     B(x,.058,y+.854,3.223,.145,1.955,0x515c62)
     B(x,.146,y+.938,3.095,.087,1.793,vv>.49?gl:0x516976,sash,vv)
     B(x,.154,y+.761,3.335,.283,.129,0xbbbcb7,cornice)
     if((5*j+3*i+19*s)%7===0){
      const u=x+(j%2?1:-1)*1.012
      B(u,.19,y+.976,.866,.056,1.271,0x263637)
      B(u,.291,y+1.574,1.182,.873,.048,0x54717b,overheadSteel,H-.167,H)
     }
     if(s<0&&(i+j+1)%2)B(x,.392,y+.097,1.004,.746,.658,0xd5d7d2,condenser)
    }
   }
   for(let k of duo){
    let x=k*21.878
    B(x,.037,y+.129,.859,.136,3.161,0x6d7881,screenWall)
    for(let m=0;m<3;m++)B(x+k*.304,.127,y+.588+m*.824,.19,.109,.2,0xc08d4d)
   }
  }
  for(let j=-5;j<=5;j++)if(j%2)B((j-Math.sign(j)*.5)*3.87,.113,.433,.487,.247,h-.464,paint,stone)
  for(let u of duo){
   B(u*22.519,.068,.378,.172,.228,h-.434,rail)
   B(u*13.563,.197,.296,.128,.174,h-.286,0x747e7d)
   if(s>0)B(u*13.58,.253,.081,.148,.374,.288,0x5f6968)
  }
 })
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let i=0;i<f;i++){
   for(let u of duo)B(u*1.773,.086,1.462+i*F,1.394,.194,1.635,0x536375,sash,.4)
   B(0,.053,.436+i*F,8.36,.159,.117,rail,cornice)
  }
  B(0,.065,10.934,.948,.148,.605,0x555951,screenWall)
 })
 serviceRidge(w,d,h,2.321,paint,0x696b6a,0x525659,10)
 for(let j of [-3,-2,0,2,3]){
  let x=j*6.138+1.837
  for(let dx of duo)B(x+dx*.222,.697,h+1.986,.125,.143,.63,0xc6c6c0)
  B(x,.698,h+2.441,.638,.228,.115,deck,cornice)
 }
}

// 校医院两处入口门廊细部：main=true 为左侧主入口（四坡暗红陶瓦雨棚+立体红字“校医院”），false 为右侧较浅入口（可见搭接横梁与灯泡）
function clinicPortico(main=true){
 const fasciaCol=0xede9e0,trimCol=0xf5f2ea,beamCol=0xdcd7cd,soffitCol=0xd5d0c7
 const colCol=0xe6e1d5,colBase=0xc8c3b9,colCap=0xdad5c9
 const stepTop=0xc7c2b9,stepMid=0xbab5ac,stepLow=0xaea9a0
 const tileBase=0x6b302a,tileRidge=0x7a3831,tileShadow=0x4e2420
 const frameCol=0xf3f0e9,kickCol=0xe8e5dd,handleCol=0xd5d8da
 const glassDoor=0x2a4654,glassTop=0x325160,signRed=0xe8372c,bracketCol=0x462320

 // 8段实心圆柱
 function pillar(cx,cz,y0,h,r){
  B(cx,cz,y0,r*2+.08,r*2+.08,.08,colBase,stone)
  const rMid=r*.62,thick=r*.76,segW=2*(rMid+thick*.5)*Math.tan(PI/8)+.008
  for(let i=0;i<8;i++){
   let t=(i+.5)*PI/4,eps=(i%2)*.002
   B(cx+sin(t)*rMid,cz+cos(t)*rMid,y0+.08+eps,segW,thick,h-.14-eps*2,colCol,stone,0,t)
  }
  B(cx,cz,y0+h-.06,r*2+.08,r*2+.08,.06,colCap,cornice)
 }

 // 白框玻璃双开门与多格亮窗（各构件错层进深，共17盒）
 function doorBay(w,y0,h){
  const topY=y0+h,transY=topY-.68,kickH=.16
  for(let s of duo)B(s*(w*.5-.06),.11,y0,.12,.22,h,frameCol,cornice)
  B(0,.11,topY-.11,w-.24,.22,.11,frameCol,cornice)
  B(0,.09,y0+kickH,w-.24,.10,transY-y0-kickH,glassDoor,curtain,.70)
  B(0,.09,transY+.11,w-.24,.10,topY-.11-transY-.11,glassTop,sash,.60)
  B(0,.13,transY,w-.24,.18,.11,frameCol,cornice)
  B(0,.13,y0,w-.24,.14,kickH,kickCol,cornice)
  B(0,.14,y0+.90,w-.24,.158,.08,frameCol,cornice)
  for(let u of [-.25,0,.25])B(w*u,.13,y0,u===0?.11:.09,.16,h-.11,frameCol,cornice)
  for(let u of [-.375,-.125,.125,.375])B(w*u,.165,transY+.11,.045,.04,topY-.11-transY-.11,frameCol)
  for(let s of duo)B(s*.14,.24,y0+.82,.05,.08,.44,handleCol,cornice)
 }

 if(main){
  // 三级台阶与门廊平台（z=0..3.15，可供步行）
  B(0,1.275,0,7.40,2.55,.42,stepTop,stone)
  B(0,2.70,0,7.64,.30,.28,stepMid,stone)
  B(0,3.00,0,7.88,.30,.14,stepLow,stone)
  B(0,.17,.42,3.44,.34,.03,0xb0aba2,stone)

  // 两侧米白圆柱与靠墙附柱（柱间净宽约5.74，通畅步行）
  for(let s of duo){
   pillar(s*3.10,2.26,.42,2.70,.23)
   B(s*3.10,.11,.42,.42,.22,2.70,colCol,stone)
  }

  // 白底檐口、连梁、内凹吊顶与门廊顶灯（y=3.12..3.54）
  B(0,2.54,3.12,8.70,.64,.42,fasciaCol,cornice)
  B(0,2.89,3.42,8.80,.06,.09,trimCol,cornice)
  for(let s of duo){
   B(s*4.375,1.43,3.42,.05,2.86,.09,trimCol,cornice)
   B(s*3.10,1.11,3.12,.52,2.22,.42,beamCol,cornice)
   B(s*3.855,1.11,3.22,.99,2.22,.32,fasciaCol,cornice)
  }
  B(0,.15,3.12,5.68,.30,.42,beamCol,cornice)
  B(0,1.26,3.38,5.68,1.92,.16,soffitCol,cornice)
  B(0,1.32,3.31,.36,.26,.07,0x8e8a82,cornice)
  B(0,1.32,3.24,.22,.18,.07,0xfff2c8,bulb,.85)

  // 白框玻璃门与亮窗（立于门槛之上，无穿插）
  doorBay(3.40,.45,2.67)

  // 暗红陶瓦四坡雨棚与两侧白色斜脊（y=3.54..4.69）
  B(0,2.92,3.51,8.80,.12,.03,tileShadow)
  const tiers=7,dh=1.04/tiers
  for(let i=0;i<tiers;i++){
   let d=2.98-i*.37,w=8.84-i*.72
   B(0,d*.5,3.54+i*dh,w,d,dh,tint(tileBase,.96+i*.022+(i%2)*.02),pantile,0)
  }
  B(0,.22,4.58,4.48,.44,.11,tileRidge,roof)
  for(let s of duo)overheadBar(s*4.34,2.92,3.62,s*2.24,.40,4.60,.13,0xf0ece2)

  // 瓦面上立体红字“校医院”（正面可读，带背后暗色支架与立柱）
  B(0,2.61,3.90,3.20,.05,.05,bracketCol)
  for(let sx of [-1.40,0,1.40]){
   B(sx,2.38,3.90,.06,.41,.05,bracketCol)
   B(sx,2.61,3.68,.06,.05,.22,bracketCol)
  }
  lettering(0,2.798,4.161,'校医院',4.882,1.066,signRed,false,false,true)
 }else{
  // 较浅入口三级台阶与平台（z=0..2.48，可供步行）
  B(0,.94,0,7.10,1.88,.42,stepTop,stone)
  B(0,2.03,0,7.36,.30,.28,stepMid,stone)
  B(0,2.33,0,7.62,.30,.14,stepLow,stone)
  B(0,.16,.42,3.34,.32,.03,0xb0aba2,stone)

  // 两侧米白圆柱与靠墙附柱
  for(let s of duo){
   pillar(s*3.05,1.64,.42,2.72,.22)
   B(s*3.05,.12,.42,.44,.24,2.84,colCol,stone)
  }

  // 白底檐口、错层搭接横梁与凹顶吊顶（y=3.14..3.65）
  B(0,1.73,3.14,8.10,.58,.51,fasciaCol,cornice)
  B(0,2.05,3.53,8.20,.06,.09,trimCol,cornice)
  for(let s of duo){
   B(s*4.075,1.01,3.53,.05,2.02,.09,trimCol,cornice)
   B(s*3.05,.72,3.26,.44,1.44,.39,beamCol,cornice)
   B(s*3.66,.72,3.34,.78,1.44,.31,fasciaCol,cornice)
  }
  B(0,1.31,3.30,5.66,.26,.35,0xd4cfc5,cornice)
  B(0,.14,3.26,5.66,.28,.39,beamCol,cornice)
  for(let s of duo)B(s*1.32,.73,3.38,.20,.90,.14,0xd6d1c6,cornice)
  B(0,.73,3.52,5.66,.90,.13,soffitCol,cornice)

  // 棚下可见吸顶灯座与发光灯泡
  B(0,.76,3.45,.34,.24,.07,0x8c877f,cornice)
  B(0,.76,3.38,.14,.14,.07,0xeae6dc,cornice)
  B(0,.76,3.23,.18,.18,.15,0xfff3c2,bulb,.92)

  // 白框玻璃门与多格亮窗（立于门槛之上，无穿插）
  doorBay(3.30,.45,2.59)

  // 较浅暗红陶瓦雨棚（无字，y=3.65..4.56）
  B(0,2.08,3.62,8.22,.12,.03,tileShadow)
  const tiers=6,dh=.80/tiers
  for(let i=0;i<tiers;i++){
   let d=2.14-i*.30,w=8.26-i*.42
   B(0,d*.5,3.65+i*dh,w,d,dh,tint(tileBase,.96+i*.026+(i%2)*.02),pantile,0)
  }
  B(0,.19,4.45,6.12,.38,.11,tileRidge,roof)
  for(let s of duo)overheadBar(s*4.06,2.08,3.72,s*3.06,.34,4.47,.11,0x7b3a32)
 }
}

// 东区校医院。航拍可见东端白墙小窗。体检照的两道矮瓦檐按西侧浅凹口对齐。
// 门所在方向和照片没有拍到的三面按平面推定，保留西边偏心的小天井。
function clinicMain(){
 const plaster=0xf6f5f2,trim=0xfdfbf7,base=0xa6a6a3,f=3.574,frame=0xcdd3d4,vision=0x517080
 function volume(x0,x1,z0,z1,hue,top){
  let cx=(x0+x1)*.5,cz=(z0+z1)*.5,w=x1-x0,d=z1-z0
  cover(cx,cz,w,d)
  B(cx,cz,0,w+.074,d+.071,.45,base,stone)
  B(cx,cz,.443,w,d,top-.433,hue)
  B(cx,cz,top-.301,w+.203,d+.199,.273,0xe2e1da,cornice)
  B(cx,cz,top-.067,w+.515,d+.492,.187,trim,cornice)
  B(cx,cz,top+.107,w-.123,d-.139,.133,0x87827f,roof)
  for(let s of duo){
   B(cx,cz+s*(d*.5-.127),top+.115,w,.204,.264,plaster,cornice)
   B(cx+s*(w*.5-.108),cz,top+.118,.199,d-.472,.261,plaster,cornice)
  }
 }
 // 中庭留空 x -12.31..-3.32，z -4.23..6.64
 volume(-19.33,19.563,-18.734,-4.23,plaster,11.362)
 volume(-19.61,19.141,6.64,18.503,plaster,11.281)
 volume(-16.917,-12.31,-4.23,6.64,0xeeeae4,7.633)
 volume(-3.32,10.443,-4.23,6.64,0xf0efec,7.751)
 volume(10.443,19.542,-4.23,1.153,0xf6f4ef,11.336)
 // 三扇白框气窗。把空调箱、窗托和窗下细缝跟起伏各异的外墙分开。
 function row(x,z,a,n,span,levels,service=false,seed=1,start=0){
  at(x,z,a,()=>{
   lineOf(n,span,(u,dx,j)=>{
    for(let k=start;k<levels+start;k++){
     const w=min(2.174,dx*.711),y=k*f+1.437,ly=(((k+seed)*29+j*7)%31)/31
     B(u,.048,y-.067,w+.198,.132,2.001,frame)
     B(u,.131,y,w,.079,1.849,tint(vision,.877+.199*ly),sash,ly)
     B(u,.145,y-.105,w+.24,.234,.105,0xe9e8df,cornice)
     if(service&&j<n-1&&(j*9+k*7+seed)%4!==0){
      B(u+dx*.516,.312,y-.639,.87,.628,.626,0xe1e0d5,condenser)
      B(u+dx*.52,.31,y-.731,.956,.657,.093,0x9b9e9d,cornice)
     }
    }
   })
  })
 }
 row(-.184,18.503,0,11,37.29,3,true,4)
 // 庄先湾路公交亭后面的北墙。两列窄窗及中间大窗落在同一块三段式挑板上。
 at(.126,-18.734,PI,()=>{
  const warm=0xeeeae0,steel=0xc7c8c2,trim=0xf8f6f1
  const center=-6.657,depth=1.357,W=12.447
  B(center,depth*.483,7.448,W,depth,3.812,warm)
  B(center,depth*.478,11.263,W+.087,depth+.173,.282,0xdedbd4,cornice)
  B(center,depth*.484,11.534,W+.772,depth+.502,.221,trim,cornice)
  B(center,depth*.451,11.733,W+.219,depth+.356,.131,0x90918d,roof)
  for(let i=-1;i<=1;i++)B(center+i*4.187,.888,7.287,4.064,1.844,.228,0xd0cdc6,cornice)
  for(let i=0;i<=3;i++)B(center+(i-1.5)*4.169,.799,7.163,.234,1.757,.487,0xc2bfb6,cornice)
  for(let k=0;k<3;k++){
   const y=1.581+k*f
   function casement(x,z,w,h,j){
    const v=((k+1)*7+j*19)%29/29
    B(x,z+.043,y-.066,w+.212,.152,h+.182,steel)
    B(x,z+.133,y,w,.079,h,0x526471,pane,v)
    B(x,z+.185,y+h*.741,w+.079,.05,.076,trim)
    B(x,z+.186,y-.002,.106,.051,h+.054,trim)
    if(w>3.214)for(let s of duo)B(x+s*w*.25,z+.197,y,.077,.066,h,trim)
    B(x,z+.109,y-.149,w+.297,.378,.138,0xe4dfd5,cornice)
   }
   if(k){
    B(-14.241,.071,y+.576,1.174,.161,.928,0x464e58,sash,.362)
    B(-14.241,.191,y+.576,.068,.066,.919,trim)
   }
   for(let i=-1;i<=1;i++)casement(center+i*4.187,k===2?depth:0,k===2?(i?1.355:3.866):i<0?1.611:2.438,k===2?1.998:1.868,i+1)
   for(let i=0;i<3;i++)casement(2.564+i*4.51,0,2.491,1.831,i+4)
  }
  for(let [x,z,y,w] of [[-10.933,depth,7.792,1.036],[-2.342,depth,7.784,1.075],[-2.209,0,4.283,1.012],[2.584,0,4.339,1.143],[11.416,0,4.228,1.055]]){
   B(x,z+.381,y,w,.635,.78,0xd0cdc2,condenser)
   B(x,z+.356,y-.101,w+.123,.694,.117,0x818487,cornice)
   B(x+.545*w,z+.197,y+.196,.103,.166,1.209,0xc3c3b9)
  }
  for(let [x,y,h]of [[-5.097,4.531,2.738],[-4.558,4.704,2.559],[4.582,4.262,2.307],[4.082,4.227,2.433],[18.677,.207,11.152]]){
   B(x,.187,y,.149,.216,h,0xd8d7cc)
   B(x,.188,y+h*.341,.203,.263,.091,0xa9a299)
  }
 })
 row(-19.33,-16.96,-H,1,2.593,3,false,5)
 row(-16.917,1.205,-H,4,10.151,2,false,7)
 row(-18.055,-4.23,0,1,1.948,3,false,9)
 row(-10.026,-4.23,0,4,13.235,1,false,4,2)
 for(let [x,z] of [[-17.115,-3.902],[-13.381,-3.904]]){
  B(x,z,7.873,.879,.659,.624,0xe6e4d9,condenser)
  B(x,z,7.775,.971,.653,.105,0xacaca6,cornice)
 }
 row(-7.785,-4.23,0,2,8.011,2,false,21)
 row(-7.785,6.64,PI,2,8.157,3)
 row(-12.31,1.308,H,3,9.683,2)
 row(-3.32,1.271,-H,3,9.69,2,true,12)
 row(19.563,-11.473,H,5,13.26,3)
 row(19.563,-1.624,H,2,4.712,3)
 row(19.141,12.556,H,2,8.503,3)
 // 两处门廊之间低一层，玻璃楼梯间以上下两扇外推小窗换气。
 function portal(x,z,main){
  at(x,z,-H,()=>{
   const w=main?5.264:5.561,h=6.81
   B(0,.082,4.091,w+.217,.18,h+.17,0x425669)
   B(0,.176,4.162,w,.085,h,0x597c9c,curtain,main?.214:.836)
   for(let j=-2;j<=2;j++)B(j*w/5,.231,4.11,.051,.077,h+.109,0x344957)
   for(let y of [4.995,5.914,6.987,8.446,9.634])B(0,.221,y,w+.02,.07,.054,0x364a5a)
   for(let i of [0,1]){
    const dx=(-1.5+(main?0:3))*w/5,y=i?8.473:5.957
    for(let j=0;j<4;j++)B(dx,.556-j*.077,y+j*.233,w/5-.092,.091,.248,0x486984,curtain,.27)
    B(dx,.567,y-.063,w/5,.147,.083,0x293e52)
    for(let s of duo)overheadBar(dx+s*(w*.1-.057),.571,y,dx+s*(w*.1-.057),.29,y+.923,.071,0x364754)
   }
   for(let s of duo)B(s*(w/2+.221),.125,4.119,.238,.267,h+.344,trim,cornice)
   clinicPortico(main)
  })
 }
 portal(-19.33,-9.657,true)
 portal(-19.61,12.007,false)
 row(14.892,6.64,PI,3,8.522,3,true,14)
 row(14.973,1.153,0,2,8.403,3,false,12)
 row(10.443,3.877,H,2,5.284,2)
 for(let [x,z,h] of [[19.357,6.92,11.251],[19.368,18.203,11.219],[19.804,-18.331,11.249],[-19.577,-18.204,11.251],[-19.824,18.13,11.25]]){
  B(x,z,.272,.148,.141,h-.255,0xdcded9)
  for(let i=0;i<3;i++)B(x,z,1.202+i*f,.182,.188,.088,0x9da29d)
 }
 // 77.25 与 79.56 秒的檐口交会在北翼的东端。高处是灰瓦，外圈两道白檐。
 function canopy(x,z,w,d,level,rise,bias,shade){
  at(x,z,0,()=>{
   B(0,0,level+.243,w-.13,d-.13,.239,plaster)
   B(0,0,level+.462,w+.223,d+.204,.146,0xdae0df,cornice)
   B(0,0,level+.576,w+.13,d+.136,.18,0x746c69,cornice)
   const n=8,b=min(w,d)-.59
   for(let i=0;i<n;i++){
    let t=i/n,inc=rise/n
    B(0,0,level+.732+i*inc,w+.16-t*b*bias,d+.178-t*b,inc+.018,tint(shade,1+i*.012),pantile)
   }
   B(0,0,level+.723+rise,w-b*bias+.233,.55,.142,0x777574,roof)
  })
 }
 canopy(.088,-11.472,39.313,14.918,11.362,2.463,.965,0x7e7876)
 canopy(-9.847,12.611,19.914,12.141,11.281,2.235,.89,0x88817d)
 canopy(9.775,12.622,19.286,12.173,11.281,1.596,1.18,0x777572)
 B(-.115,13.892,11.466,6.261,7.363,1.079,trim)
 canopy(-.115,13.896,6.728,7.677,12.082,1.528,1,0x8f8781)
}

function eastHealthCentre(){
 const lime=0xeee8dd,honey=0xd2baa4,gran=0x9b9489,brick=0xa5644b,edge=0x876053,blue=0x355465
 function wing(x,z,w,d,levels,cap,sides){
  at(x,z,0,()=>{
   const F=3.613,h=F*levels+.475
   cover(0,0,w,d)
   B(0,0,0,w+.13,d+.127,.534,gran,stone)
   B(0,0,.526,w,d,h-.526,lime,stone)
   B(0,0,h-.395,w+.21,d+.207,.248,honey,cornice)
   for(let si of sides){
    const span=si%2?d:w,len=si%2?w:d
    at(0,0,si*H,()=>at(0,len*.5,0,()=>{
     const n=max(1,round((span-.795)/3.621)),dx=(span-1.131)/n
     for(let i=0;i<levels;i++){
      if(i)B(0,.044,i*F+.422,span,.16,.174,0xd5c4b4,cornice)
      for(let j=0;j<n;j++){
       let xx=(j+.5-n*.5)*dx,l=(i*7+j*17+si*2)%37/37
       if(si===0&&levels===1&&j===1){
        B(xx,.079,.25,dx*.782,.174,2.538,blue,curtain,.51)
        B(xx,.432,2.791,dx*.99,1.126,.175,gran,cornice)
        B(xx,.315,.019,dx*.97,.898,.228,honey,stone)
       }else{
        let y=F*i+1.361,sz=si%2?.48:.656
        B(xx,.068,y,dx*sz,.161,1.713,blue,sash,l)
        B(xx,.17,y-.114,dx*sz+.218,.296,.125,0xc4b6aa,cornice)
        if(si===2&&j%3===i)B(xx,.373,y-.914,.971,.749,.716,0xc3c1b2,condenser)
       }
      }
     }
     if(span>18)for(let a of duo)B(a*(span*.5-.34),.116,.114,.126,.246,h-.122,0xb2a598)
    }))
   }
   if(cap)serviceRidge(w,d,h,cap,lime,brick,edge)
   else terrace(w,d,h,0xe2d7c3,0x777b7d,0)
  })
 }
 at(-9.228,.211,-.045,clinicMain)
 // 白楼西边两间矮屋，一座灰色单坡小屋，另一座紧靠主楼的棕瓦双檐。
 at(19.161,-26.428,0,()=>{
  const t=5.293
  cover(0,0,6.484,8.654)
  B(0,0,0,6.484,8.654,t,0xd4d5d1)
  B(0,0,0,6.573,8.702,.401,0x959a95,stone)
  B(0,0,t-.063,6.674,8.819,.153,0x727779,cornice)
  B(.296,0,t+.078,7.361,8.934,.115,0x777c80,roofFelt)
  at(0,-4.326,PI,()=>{
   B(-1.268,.061,3.692,1.006,.137,1.147,0xf2eee5)
   B(-1.268,.129,3.771,.87,.094,.991,0x3f5058,pane,.34)
   B(-1.272,.187,3.773,.069,.072,.989,0xebe6db)
   B(2.215,.122,.086,.086,.167,4.409,0xbdc1bd)
  })
  at(-3.249,0,-H,()=>{
   B(-.834,.044,3.548,.962,.153,1.219,0x51585d,sash,.289)
   B(-.834,.154,3.462,1.112,.282,.107,0xf1eee6,cornice)
  })
  B(1.357,4.397,.293,1.681,.165,2.72,0x635e54,screenWall)
  for(let x of [-1.38,1.257])B(x,4.389,3.761,1.211,.156,1.181,0x51585d,sash,.261)
 })
 at(5.572,-22.314,-.043,()=>{
  const w=9.829,d=6.096
  cover(0,0,w,d)
  B(0,0,0,w,d,4.621,0xe7e1d7)
  B(0,0,.018,w+.083,d+.127,.379,0x9f9f96,stone)
  for(let j=-1;j<=1;j++)B(j*2.436,-d*.5-.064,2.311,1.324,.149,1.249,0x535b5b,sash,.34)
  B(-w*.5-.073,.372,.062,.161,1.835,2.623,0x6e6961,18)
  for(let i=0;i<6;i++)B(0,0,4.624+i*.184,w+.633-i*.962,d+.511-i*.966,.193,0x976c55,pantile)
  B(0,0,5.722,w-5.182,.461,.154,0x815e4f,roof)
  for(let i=0;i<4;i++)B(-.783,-3.499+i*.231,3.109+i*.163,7.569-i*.326,1.149-i*.081,.176,0x916350,pantile)
 })
 // 庄先湾桥西侧的临街白楼。楼前七个开间，顶层窗扇向外推，西山墙有折返室外梯。
 function northAnnex(){
  const w=20.868,d=9.121,F=3.524,base=.346,top=base+3*F,white=0xf2f3ef,blue=0x657583
  const sashC=0xe8e9e3
  cover(0,0,w,d)
  B(0,0,.007,w+.131,d+.118,base,0xb2b6b4,stone)
  B(0,0,base,w,d,top-base,white)
  for(let j=0;j<3;j++){
   const flr=base+j*F
   for(let y of [flr+1.017,flr+2.938])B(0,0,y,w+.073,d+.077,.187,blue)
  }
  for(let s of duo){
   at(0,s*d*.5,s===-1?PI:0,()=>{
    for(let i=0;i<7;i++){
     const u=(i-3)*2.929
     for(let j=0;j<3;j++){
      const y=base+j*F+1.191,l=((5*i+11*j+7*s+31)%19)/19
      if(s>0&&i<2&&j===0)continue
      B(u,.045,y-.061,1.882,.109,1.867,0xa2aaa8)
      B(u,.112,y-.015,1.814,.081,1.776,sashC)
      B(u,.16,y+.038,1.709,.049,1.667,tint(0x42535d,.921+l*.167),pane,l)
      B(u,.192,y+1.224,1.768,.053,.068,sashC)
      B(u,.193,y+1.254,.064,.056,.452,sashC)
      for(let k of duo){
       B(u+.288*k,.194,y+.021,.06,.058,1.22,sashC)
       if(s<0&&j===2&&i%3!==1&&k===(i%2===0?1:-1)){
        // 外开小扇和固定的中扇留出暗缝。
        at(u+.652*k,.375,k*.655,()=>{
         B(0,0,y+.043,.532,.086,1.197,sashC)
         B(0,.051,y+.109,.429,.036,1.082,0x687884,pane,l)
        })
       }
      }
      B(u,.17,y-.078,1.929,.283,.063,sashC,cornice)
     }
    }
    for(let x of [-10.087,1.531,10.07]){
     B(x,.157,.177,.126,.154,top-.201,0xe1dfd8)
     for(let j=0;j<3;j++)B(x,.149,1.401+F*j,.173,.199,.072,0x999b99)
    }
   })
  }
  at(0,-d*.5,PI,()=>{
   function ac(x,y,w,h,c){
    B(x,.379,y,w,.513,h,c,condenser)
    for(let s of duo){
     B(x+s*(w*.383),.272,y-.111,.085,.578,.098,0x70767a)
     B(x+s*(w*.383),.093,y-.256,.082,.107,.483,0x75777b)
    }
    B(x+.466*w,.121,y+h*.5,.064,.073,1.057,0xcfcfc5)
   }
   for(let i=-1;i<4;i++)ac((i-.5)*2.929-.224,8.502+(i%2)*.178,.865,.587,i===1?0xc8c6b9:0xdadad2)
   ac(-.929,3.388,.847,.606,0xd3d2c6)
   ac(.017,3.378,.953,1.136,0xc9c6ba)
   ac(-4.217,3.462,.858,.559,0xd2d1c5)
   ac(9.823,2.221,.817,.651,0xc0c2b8)
  })
  B(0,0,top-.226,w+.457,d+.687,.19,0xc7cccd,cornice)
  B(0,0,top-.049,w+.894,d+.967,.328,blue,cornice)
  B(0,0,top+.254,w+.833,d+.915,.113,0x566577,cornice)
  for(let i=0;i<6;i++){
   B(0,0,top+.358+i*.131,w+.653-i*1.421,d+.757-i*1.571,.14,0x95665b,pantile)
  }
  B(0,0,top+1.181,w-7.41,.484,.117,0xa57165,roof)
  // 楼梯两跑之间留空，朝路一侧的转台下支起单柱。
  at(-w*.5,0,-H,()=>{
   const mid1=-3.237,mid2=.268,rise=F*.5,concrete=0xecece7
   cover(-1.497,1.267,5.882,2.534)
   for(let x of [mid1-.427,mid2+.411]){
    B(x,2.278,.046,.274,.292,7.165,white)
    B(x,2.278,.004,.369,.386,.211,0xa1a5a2,stone)
   }
   for(let f=0;f<=2;f++){
    let y=base+f*F
    B(mid2,.094,y,1.261,.197,2.263,0x63473d)
    B(mid2,.217,y+.15,.99,.066,1.934,0x866254,18)
    B(mid2-.387,.262,y+.895,.046,.077,.467,0xc8aea0)
    B(2.157,.059,y+.815,1.377,.133,1.453,0x526063,sash,.284)
    B(2.157,.152,y+.772,1.528,.312,.086,sashC,cornice)
    B(mid2,1.222,y-.194,1.487,2.492,.2,concrete,cornice)
    B(mid2+.655,1.227,y,.169,2.487,1.035,white)
    B(mid2,2.397,y,1.383,.161,1.031,white)
    if(f===2)continue
    B(mid1,1.215,y+rise-.19,1.419,2.477,.199,concrete,cornice)
    B(mid1-.656,1.216,y+rise,.173,2.487,1.029,white)
    B(mid1,2.396,y+rise,1.377,.157,1.028,white)
    for(let flight=0;flight<2;flight++)for(let i=0;i<10;i++){
     const x=-2.529+(.5+i)*.2067,z=flight?.666:1.793,b=y+rise*(flight===1?1+(i+1)*.1:1-(i+.019)*.1)
     B(x,z,b-.369,.209,1.191,.367,0xb5b3ad,cornice)
     if(flight&&f){
      B(x,z+.544,b-.221,.065,.067,1.159,0x656c71)
      B(x,z+.544,b+.887,.213,.085,.108,0x565b5c)
     }else B(x,z+.544,b-.282,.211,.172,1.298,white)
    }
   }
  })
 }
 // 两排配楼由南北向低门厅相接。主楼和院子间保留小路。
 at(32.712,-6.675,-.03,()=>{
  wing(-.918,8.59,25.664,8.629,2,0,[0,1,2,3])
  wing(-2.318,-6.389,8.671,20.635,1,0,[1,3])
  at(3.516,-20.448,.026,northAnnex)
  B(-1.757,4.321,0,4.95,1.403,4.137,0xe2d6c3,stone)
  B(-1.756,4.323,4.106,5.395,1.597,.218,0x898780,roof)
 })
}

// 苏州大学天赐庄东区东5、东6宿舍楼（n=5为东5，n=6为东6；+z朝南）
function dongWuLiu(n){
 const is5=n===5
 const W=30.319,D=8.448,hw=W*.5,hd=D*.5
 const wallCol=0xf0efe9,balcCol=0xf5f4ee,shaftCol=0xf4f3ec,trimCol=0xe3e2da
 const plinthCol=0xaeaca5,darkHead=0x3f3c3b,canopyTop=0x6b727a,canopyUnder=0x555c64
 const winCol=0x3c515d,toiletCol=0x374c58,stairWin=0x415b6a,doorGlass=0x2f4b5a
 const acCol=0x595f66,pipeCol=0xdad9d1
 const yF1=3.26,dF=2.98,yTop=18.22

 // 地面树障覆盖（含挑阳台与挑檐投影，不侵占院内道路与出入口通行）
 cover(0,0,W+.6,D+1.8)

 // 确定性亮窗哈希，避免随机波动
 const lit=(a,b,c)=>((a*37+b*17+c*13+(is5?7:19))%19)/19

 // 1. 主体6层白墙、首层勒脚、腰线与檐口压顶、山墙
 B(0,0,0,W+.18,D+.18,.36,plinthCol,stone)
 B(0,0,.36,W,D,yTop-.36,wallCol,stone)
 B(0,0,3.16,W+.12,D+.12,.14,trimCol,cornice)
 B(0,0,yTop,W+.46,D+.72,.32,trimCol,cornice)
 for(let sx of duo)for(let sz of duo){
  B(sx*(hw-.14),sz*(hd-.06),.36,.34,.22,yTop-.36,trimCol,stone)
 }

// 本部方向航拍看见西侧方窗，桥坡上回望，北端是一列圆形气窗。
 B(0,0,18.53,W-.49,D-.251,.14,is5?0x555659:0x484c51,roofFelt)
 for(let s of duo){
  B(0,s*(hd-.075),18.514,W,.272,.541,wallCol,stone)
  B(0,s*(hd-.038),19.037,W+.057,.287,.092,0xbcbcbb,6)
  B(s*(hw-.04),0,18.52,.286,D-.32,.629,wallCol,stone)
  at(s*hw,0,s*H,()=>{
   for(let j=0;j<6;j++){
    const h=(j===0?0:yF1+(j-1)*dF)+.87
    if(s<0||!is5)B(0,.047,h,1.089,.152,1.163,winCol,27,.18+lit(5+s,j,3)*.76)
    // 东5向桥的短墙两角留八角气窗。南面的内转角在院内照片中也能看到。
    const ventY=h+.663
    for(let end of (is5||s<0?duo:[-1])){
     const x=end*s*3.433
     for(let r=-3;r<=3;r++){
      const dx=[.477,.477,.374,.207][abs(r)]
      B(x,.062,ventY+(r-.5)*.174,2*dx+.166,.087,.175,0x556461,6)
      B(x,.106,ventY+(r-.5)*.151,2*dx,.074,.152,0x617676,pane,.136+lit(4,j,n)*.429)
     }
     B(x,.162,ventY-.026,1.012,.068,.061,0x42514e)
    }
    if(j>0){
     B(0,.049,h-1.047,D+.018,.127,.064,0xc7cbc7)
     B(-s*.215,.039,h+.56,D-2.552,.108,.053,0xced2cc)
    }
   }
   B(-s*3.923,.086,.57,.096,.145,18.391,pipeCol)
  })
 }
 const towerX=is5?-1.66:-.94
 for(let [cx,cz,w,d,height] of [[towerX,-1.446,3.508,3.062,1.71],[10.826,1.314,2.181,1.962,1.311],[-11.772,1.378,1.447,1.342,1.271]]){
  B(cx,cz,18.653,w,d,height,0xd7d7ce,stone)
  B(cx,cz,18.653+height,w+.191,d+.165,.173,0x868584,6)
  B(cx,cz+d*.5+.023,18.821,w*.558,.097,height*.644,0x4a5455,18)
 }
 for(let k of [-12.37,-9.29,-6.2,-3.13,3.126,6.227,9.293,12.36]){
  B(k,-1.701,18.663,1.31,1.837,.789,0xafa9a4,19)
  if((k<0)===is5)B(k,1.032,18.681,.991,1.421,.917,0xa7a39c,19)
 }
 for(let x of (is5?[-13.15,-7.36,-4.466,1.626,5.478,9.316,13.154]:[-12.796,-6.649,-3.739,2.258,5.911,9.579,13.228])){
  let p=is5?x:-x
  for(let s of duo){
   B(p,s*(hd+.041),18.521,1.983,1.688,.571,balcCol,stone)
   B(p,s*(hd+.036),19.092,1.745,1.537,.27,wallCol,6)
   B(p,s*(hd+.073),19.362,1.287,1.382,.239,wallCol,6)
  }
 }

 // 内嵌部件：6层微凸双槽白阳台（含中隔板、落水管、深灰空调与退凹窗）
 function doubleBalc(cx,w,detail,seed){
  let hSide=yTop-.12-3.32
  B(cx-w*.5+.09,.41,3.32,.18,.78,hSide,balcCol,stone)
  B(cx,.41,3.32,.18,.78,hSide,balcCol,stone)
  B(cx+w*.5-.09,.41,3.32,.18,.78,hSide,balcCol,stone)
  B(cx,.90,.36,.08,.07,yTop-.42,pipeCol)
  B(cx,.45,yTop-.12,w+.06,.86,.16,trimCol,cornice)
  for(let j=1;j<=5;j++){
   let y=yF1+(j-1)*dF
   B(cx,.45,y-.10,w+.06,.86,.20,trimCol,cornice)
   B(cx,.76,y+.10,w+.02,.16,1.02,balcCol,stone)
   if(detail){
    for(let k of duo){
     let wx=cx+k*w*.245
     B(wx,.06,y+.42,w*.38,.14,1.76,winCol,sash,lit(seed,j,k+2))
    }
    // 深灰空调外机藏于双槽上部侧墙
    B(cx-w*.34,.34,y+2.02,.76,.32,.54,acCol,condenser)
    if(j<5||(seed+j)%2===0)B(cx+w*.34,.34,y+2.02,.76,.32,.54,acCol,condenser)
   }else{
    B(cx,.06,y+.42,w-.56,.14,1.74,winCol,sash,lit(seed,j,1))
    B(cx+(j%2?1:-1)*w*.33,.34,y+2.02,.76,.32,.54,acCol,condenser)
   }
  }
  // 首层双窗及外机
  for(let k of duo)B(cx+k*w*.245,.06,1.08,w*.35,.14,1.58,winCol,sash,lit(seed,0,k+3))
  if(detail)B(cx-w*.34,.34,2.48,.76,.30,.52,acCol,condenser)
 }

 // 内嵌部件：6层微凸单槽白阳台（首层支持普通窗、亮门厅、深色门头、次入口灰雨篷）
 function singleBalc(cx,w,detail,gMode,seed){
  let hSide=yTop-.12-3.32
  B(cx-w*.5+.09,.41,3.32,.18,.78,hSide,balcCol,stone)
  B(cx+w*.5-.09,.41,3.32,.18,.78,hSide,balcCol,stone)
  B(cx,.45,yTop-.12,w+.04,.86,.16,trimCol,cornice)
  for(let j=1;j<=5;j++){
   let y=yF1+(j-1)*dF
   B(cx,.45,y-.10,w+.04,.86,.20,trimCol,cornice)
   B(cx,.76,y+.10,w+.01,.16,1.02,balcCol,stone)
   B(cx,.06,y+.42,w-.58,.14,1.74,winCol,sash,lit(seed,j,1))
   if(detail?j<=4:j%2===1)B(cx-w*.24,.34,y+2.02,.74,.32,.54,acCol,condenser)
  }
  if(gMode==='porch'){
   B(cx-.84,.06,1.087,.46,.131,1.604,toiletCol,sash,.619)
   B(cx-.95,.232,2.043,.799,.378,.619,0xacaaa1,condenser)
  }else if(gMode==='porchSide'){
   B(cx+.486,.062,1.009,.64,.149,1.721,toiletCol,sash,.74)
   B(cx+.574,.123,.82,.91,.217,.093,shaftCol,cornice)
  }else if(gMode==='portal'){
   // 主雨篷旁白色亮门厅（呼应照片1与照片4）
   B(cx,.56,0,w-.08,1.12,.14,0xc5c2b9,stone)
   B(cx,.16,.14,w-.36,.30,2.82,shaftCol,stone)
   B(cx,.28,.14,w-.82,.16,2.56,doorGlass,curtain,.92)
   B(cx,.387,2.235,w-.653,.085,.077,0x97a6aa)
   B(cx,.398,.162,.086,.073,2.084,0x97a6aa)
  }else if(gMode==='darkDoor'){
   // 端头深色门头与入户门（呼应照片1东端深色门牌门头）
   B(cx,.52,0,w-.16,1.04,.14,0xc2bfb7,stone)
   B(cx,.16,.14,w-.56,.28,2.56,0x34383d)
   B(cx,.26,.14,w-.96,.14,2.40,doorGlass,curtain,.82)
   B(cx,.30,2.70,w-.22,.42,.42,darkHead,cornice)
  }else if(gMode==='canopyDoor'){
   // 端头次入口与灰雨篷（雨篷外沿|z|=5.54<=5.83，顶低于二层挑板）
   B(cx,.56,0,w-.26,1.12,.14,0xc2bfb7,stone)
   B(cx,.22,.14,w-1.08,.18,2.44,doorGlass,curtain,.84)
   B(cx,.26,2.58,w-.52,.36,.34,darkHead,cornice)
   B(cx,.68,2.92,2.96,1.28,.14,canopyUnder,cornice)
   B(cx,.68,3.06,2.96,1.28,.09,canopyTop,roof)
   for(let k of duo)B(cx+k*1.28,1.18,0,.18,.18,2.92,0x6e737a)
  }else{
   B(cx,.06,1.08,w-.64,.14,1.58,winCol,sash,lit(seed,0,2))
  }
 }

 // 内嵌部件：6层窄卫生间窗（双窄竖窗+居中落水管）
 function narrowPair(cx,detail,seed){
  B(cx,.06,.36,.08,.09,yTop-.38,pipeCol)
  for(let j=0;j<6;j++){
   let y=j===0?1.16:yF1+(j-1)*dF+.68
   if(detail){
    for(let k of duo)B(cx+k*.45,.06,y,.44,.14,1.48,toiletCol,sash,.32+lit(seed,j,k+4)*.62)
   }else{
    B(cx,.06,y,1.08,.14,1.48,toiletCol,sash,.28+lit(seed,j,2)*.58)
   }
  }
 }

 // 内嵌部件：主楼梯间竖筒、错层梯间大窗与首层门头/灰雨篷（|z|<=5.764<=5.83）
 function stairBay(cx,w,pitched,seed){
  const start=pitched?3.622:.36
  B(cx,.22,start,w,.44,yTop-start,shaftCol,stone)
  for(let k of duo)B(cx+k*(w*.5-.08),.46,start,.14,.08,yTop-start,trimCol)
  for(let j=0;j<5;j++){
   let y=4.65+j*dF-(j===4?.12:0)
   B(cx,.47,y,1.62,.14,1.46,stairWin,sash,.78+(j%3)*.06)
   B(cx,.50,y-.10,1.76,.18,.10,trimCol,cornice)
  }
  if(pitched){
   // 东6朝北。入户门两边留出竖联和通风窗，雨篷的白色侧边接住楼梯间。
   at(cx,.144,0,eastSixPorch)
   B(cx,.063,.417,5.741,.149,2.602,0xf0f0e9,6)
   B(cx,.152,3.367,w,.311,.266,shaftCol,6)
   B(cx+2.285,.492,.028,.448,.524,.922,0xf2ecda,6)
   B(cx+2.285,.757,.691,.361,.052,.115,0xca7760)
   B(cx+2.285,.748,.253,.325,.072,.074,0xb34943)
   return
  }
  // 首层入口踏步与门洞（与地面相接）
  B(cx,.64,0,w+.12,1.28,.14,0xc4c0b7,stone)
  B(cx,.46,.14,2.28,.34,2.72,0x343a40)
  B(cx,.56,.14,1.98,.16,2.56,doorGlass,curtain,.90)
  B(cx,.653,.136,.067,.049,2.124,0x89959c)
  B(cx,.666,2.217,2.208,.068,.096,0x747e82)
  for(let k of duo)B(cx+k*.133,.714,.965,.063,.086,.638,0xd3d8ce)
  B(cx,.56,2.82,2.66,.32,.34,darkHead,cornice)
  lettering(cx,.746,2.995,'东'+n+'宿舍',1.34,.261,ivory)
   // 东5院侧与背侧平板灰雨篷+门廊灯（外沿|z|=4.224+1.50=5.724<=5.83）
   B(cx,.84,3.14,2.96,1.32,.18,canopyUnder,cornice)
   B(cx,.84,3.32,2.96,1.32,.10,canopyTop,roof)
   B(cx,1.08,3.08,.56,.32,.06,0xfff0c8,bulb,.86)
   for(let k of duo)B(cx+k*1.32,1.32,0,.22,.22,3.14,shaftCol,stone)
 }

 // 内嵌部件：次端头楼梯间/窗列（东6西端次入口灰雨篷，或背侧端头窗列）
 function secStairEnd(cx,w,hasCanopy,seed){
  if(hasCanopy){
   B(cx,.16,.36,w-.12,.32,yTop-.36,shaftCol,stone)
   for(let j=1;j<=5;j++){
    let y=yF1+(j-1)*dF+.62
    B(cx,.34,y,1.12,.14,1.44,stairWin,sash,.55+lit(seed,j,3)*.35)
   }
   B(cx,.62,0,w-.20,1.24,.14,0xc2bfb7,stone)
   B(cx,.32,.14,1.68,.16,2.56,doorGlass,curtain,.82)
   // 西侧小门独立挑一段窄瓦檐，两头的白边压住灰瓦。
   B(cx,.34,2.63,2.181,.416,.214,trimCol,cornice)
   for(let i=0;i<4;i++){
    B(cx,.477+i*.278,3.283-i*.162,2.383,.329,.184,0x464f5c,pantile)
    for(let k of duo)B(cx+k*1.208,.462+i*.281,3.177-i*.162,.154,.35,.315,0xaeb1af,cornice)
   }
   B(cx,.627,2.561,2.393,1.261,.173,0xd1d1cd,cornice)
   B(cx,.462,2.47,.711,.386,.096,0xffefca,bulb,.58)
   for(let k of duo)B(cx+k*1.069,.262,.088,.211,.46,2.543,shaftCol,6)
  }else{
   for(let j=0;j<6;j++){
    let y=j===0?1.12:yF1+(j-1)*dF+.68
    B(cx,.06,y,1.48,.14,1.54,winCol,sash,lit(seed,j,5))
   }
   B(cx-.68,.28,yF1+2.02,.72,.32,.54,acCol,condenser)
   B(cx+.68,.28,yF1+2*dF+2.02,.72,.32,.54,acCol,condenser)
  }
 }

 // 东5朝南、东6朝北。院中照片里小窗都是两两相邻，两侧分属不同阳台。
 // 一格小窗靠左、下一格靠右，外机在开间分隔墙两侧成对。尺度适配缩短的院墙。
 function yardFace(){
  const cx=is5?-1.66:.94,ex=is5?1:-1,full=hw-.09
  const plaster=0xf1efe8,parapet=0xf3f2ed,edge=0xbbbeb4,ash=0xc9c9c2
  const mullion=0x758480,blueGrey=0x566969,cap=0x586267
  function dryLine(x,y,idx){
   B(x,.566,y+2.493,.971,.052,.051,0x8f958e)
   const fabrics=[0x485d6d,0x324452,0xb2b5ae,0x42585d,0x6f6763,0x364252,0x956655,0x657789,0xd9d8d3]
   if((idx*23+floor(idx/9))%17>6)return
   const c=fabrics[(idx*7+5)%9],u=x+((idx%5)-2)*.068,z=.573
   if(idx%5===0){
    B(u,z,y+1.649,.481,.078,.827,c)
    B(u,z,y+2.409,.496,.121,.098,tint(c,1.148))
   }else if(idx%3===1){
    for(let s of duo)B(u+s*.098,z,y+1.561,.163,.047,.822,c)
    B(u,z,y+2.334,.419,.056,.149,c)
   }else{
    B(u,z,y+1.671,.362,.057,.69,c)
    B(u,z,y+2.068,.53,.067,.163,c)
    B(u,z,y+2.32,.063,.052,.165,0x8c8a84)
    if(idx%2===0)B(u+.289,z-.094,y+1.812,.264,.053,.571,fabrics[(idx+4)%9])
   }
  }
  function bank(lo,hi,m,side,code){
   const p=(hi-lo)/m,dir=side*ex
   for(let k=0;k<m;k++){
    const sign=(k%2?-1:1)*dir,c=lo+(k+.5)*p
    const x=cx+dir*c,bx=x-sign*p*.149,sx=x+sign*p*.351,bw=p*.697
    const corner=k===m-1&&hi===full-dir*cx
    B(sx,.361,.316,p*.304,.681,yTop-.236,plaster)
    if(k%2===0)B(x+dir*p*.477,.742,.274,.071,.104,yTop-.223,0xd7d8cd)
    // 横窗的中隔板与最外侧山墙相接。首层同样有实心矮栏。
    if(k%2===0||k===m-1)B(x-sign*(p*.5-.034),.423,.346,.102,.884,yTop-.245,parapet)
    for(let j=0;j<6;j++){
     const idx=n*323+code+k+17*j,y=j?yF1+(j-1)*dF:.169
     const light=lit(code,k+3,j+2),hasGate=!j&&lo<2&&k===0
     if(hasGate)continue
     const opening=((idx*37+floor(idx/7))%19)<4,variant=(idx*67+floor(idx/11))%23
     B(sx,.725,y+.844,p*.164,.089,1.47,opening?0x506969:0x8ea9a7,15,.163+light*.641)
     B(sx,.774,y+2.005,p*.181,.057,.053,mullion)
     if(opening){
      B(sx+sign*.015,.862,y+.877,p*.177,.064,1.082,mullion,6,0,sign*.724)
      B(sx+sign*.012,.899,y+.931,p*.137,.073,.981,0x95afa8,15,.214,sign*.724)
     }
     B(bx,.126,y+.314,bw*.765,.105,2.024,variant<6?0x3e5151:variant<13?0x516464:0x5e6d6b,15,light)
     if(variant%3===0){
      B(bx-.184,.192,y+1.011,.328,.069,.862,variant<11?0xbab9af:0x819694)
      B(bx-.053,.215,y+1.014,.043,.063,.858,0xaaaa9d)
     }
     if(variant%7===1)B(bx+.237,.264,y+1.056,.304,.069,.796,0x354946,15,.155,-.472)
     B(bx,.186,y+1.889,bw*.774,.064,.056,mullion)
     B(bx+.098,.184,y+.362,.054,.062,1.476,0x82908a)
     B(bx,.431,y-.106,bw+.034,.996,.203,ash,6)
     const bw1=corner?bw-.221:bw+.042,u=corner?bx-dir*.111:bx
     B(u,.799,y-.019,bw1,.159,1.033,parapet)
     B(u,.803,y+.989,bw1+.023,.221,.074,edge,6)
     if(corner){
      const end=x+dir*(p*.5-.132)
      B(end,.684,y-.012,.358,.161,1.029,parapet,0,0,dir*.714)
      B(end,.689,y+.995,.381,.218,.068,edge,6,0,dir*.714)
     }
     const ax=bx-sign*(bw*.5-.195)
     // 灰白机组固定在隔墙上端，正下方留出窗扇与衣物的空间。
     B(ax,.394,y+2.051,.298,.445,.456,light>.69?0xc6c4b7:0xd9d7ca,condenser)
     B(ax,.388,y+1.982,.318,.493,.072,0x939789)
     if(j)dryLine(bx,y,idx)
    }
   }
  }
  function smallHood(x,w,h,depth){
   const rise=.584
   B(x,.678,h-.171,w+.229,depth+.18,.194,0xd6d7cf,6)
   for(let i=0;i<5;i++){
    const z=.122+depth*(i+.5)/5,y=h+rise*(4-i)*.25
    B(x,z,y,w,depth*.229,.159,cap,pantile)
    for(let s of duo)B(x+s*(w*.5+.057),z,y-.064,.121,depth*.224,.254,ash,6)
   }
   B(x,depth+.122,h-.053,w+.041,.123,.128,0x434d52)
   const count=round(w/.18)
   for(let i=0;i<count;i++){
    const a=x+((i+.5)/count-.5)*w
    B(a,depth+.184,h+.021,.094,.088,.113,0x637075)
   }
   B(x,.859,h-.228,.667,.291,.069,0xffefd7,bulb,.492)
  }
  function smallStair(x,w){
   for(let s of duo)B(x+s*(w*.5-.063),.383,.317,.124,.803,yTop-.317,0x878e91,6)
   B(x,.226,.327,w-.104,.473,yTop-.221,plaster)
   for(let j=1;j<=5;j++){
    let y=yF1+(j-1)*dF+.707
    B(x,.516,y,1.281,.128,1.361,0x394c50,15,lit(76,j,n))
    B(x,.572,y-.037,1.413,.163,.091,ash,6)
    B(x,.581,y+.874,1.317,.076,.067,mullion)
   }
   B(x,.607,.006,w+.212,1.292,.142,0xb3b4af,stone)
   B(x,.513,.139,w-.482,.171,2.357,0x35494e,15,.217)
   B(x,.597,.156,.083,.116,2.313,0x6f7776)
   B(x,.616,2.011,w-.447,.081,.071,0x96a09f)
   smallHood(x,w+.251,2.718,1.328)
  }
  // 小灰瓦下是白铝门，右手一排落地晾晒架。上行窗上的红色小块按门厅装饰简化。
  function fiveEntry(){
   B(cx,.322,3.071,2.701,.752,yTop-3.013,plaster)
   B(cx,.389,yTop-.258,2.738,.825,.306,0xd4d3cc,6)
   for(let j=1;j<=5;j++){
    const y=yF1+(j-1)*dF+.526
    B(cx,.719,y,1.586,.158,1.557,0x556665,15,lit(22,j,7))
    B(cx,.826,y+1.023,1.673,.083,.091,mullion)
    B(cx,.824,y,.083,.082,1.514,mullion)
    B(cx,.763,y-.085,1.743,.206,.099,0xc6c6c1,6)
   }
   B(cx,.317,.001,4.875,.777,3.263,plaster)
   B(cx,.943,.016,2.648,1.144,.133,0xc7c4b9,stone)
   B(cx,.761,.148,2.352,.136,2.495,0x33434a,15,.157)
   B(cx+.536,.846,.276,1.012,.036,1.837,0x536969,15,.422)
   B(cx-.598,.846,.249,1.035,.043,1.892,0x29383a)
   B(cx-.842,1.212,.218,.979,.084,1.931,0x4d6569,15,.216,-.939)
   for(let s of duo)B(cx-.842+s*.291,1.212+s*.388,.173,.064,.068,2.012,0xb8c6c2)
   for(let y of [.217,1.175,2.095])B(cx-.842,1.212,y,1.017,.103,.055,0xbdc2be,6,0,-.939)
   B(cx,.836,.156,.083,.105,2.479,0xd5d8d3)
   B(cx,.826,2.138,2.414,.107,.086,0xcdcfcb)
   for(let s of duo){
    B(cx+s*1.195,.824,.174,.112,.118,2.473,0xdbdcd7)
    B(s<0?cx-.589:cx+.119,s<0?1.592:.919,.964,.053,.11,.74,0xbab5a7)
    B(cx+s*1.824,.738,.82,.691,.139,1.54,blueGrey,14,.441)
    B(cx+s*1.837,.817,2.136,.726,.073,.066,mullion)
    for(let k=0;k<2;k++)B(cx+s*(.256+k*.597),.833,2.305,.181,.057,.218,0xb63e2e)
   }
   smallHood(cx,4.943,2.814,1.442)
  }
  const dir=-ex,edgeStair=cx+dir*8.353
  bank(1.356,full-ex*cx,8,1,101)
  bank(1.357,7.152,4,-1,118)
  bank(9.556,full-dir*cx,2,-1,142)
  smallStair(edgeStair,2.396)
  if(is5)fiveEntry()
  else stairBay(cx,3,true,6)
 }
 if(is5){
  at(0,hd,0,yardFace)
  // 上桥后越过东15，圆窗右边依次能看到小开间、凹廊和白色实心栏板。
  at(0,-hd,PI,()=>{
   for(let j=0;j<6;j++){
    let h=j?yF1+(j-1)*dF:.117
    for(let i=-4;i<=4;i++){
     const x=i*3.291,v=lit(4,j,i+5)
     const door=!j&&i===1
     B(x,.071,h+(door?.061:.552),door?2.577:2.346,.174,door?2.636:1.912,winCol,door?15:27,v)
     if(door){
      B(x,.711,2.923,3.308,1.428,.158,canopyTop,roof)
      B(x,.632,.042,3.126,1.266,.176,plinthCol,stone)
     }else if(j&&i!==1){
      B(x,.488,h-.109,3.251,.983,.225,0xd3d5cd,6)
      B(x,.908,h+.115,3.198,.154,.983,balcCol,stone)
      B(x,.942,h+1.096,3.24,.19,.073,trimCol,cornice)
      if((j*3+i+5)%3)B(x+1.034,.413,h+1.929,.783,.416,.56,0x67696a,condenser)
     }
    }
    if(j)B(4.973,.193,h-.103,.171,.412,2.957,0xc7cbc7)
   }
   for(let j=-4.5;j<5;j++)B(3.291*j,.489,3.246,j===-4.5||j===4.5?.397:.188,.954,14.982,wallCol)
   B(.02,.549,18.012,W-.07,1.096,.195,trimCol,cornice)
  })
 }else{
  at(0,-hd,PI,yardFace)
  // 东6南立面（+z，按同组规律推断）
  at(0,hd,0,()=>{
   secStairEnd(-13.80,2.72,false,11)
   doubleBalc(-9.74,5.40,false,12)
   narrowPair(-6.04,false,13)
   singleBalc(-3.74,2.50,false,'win',14)
   stairBay(-.94,3.00,false,15)
   singleBalc(1.86,2.50,false,'win',16)
   narrowPair(4.16,false,17)
   doubleBalc(7.86,5.40,false,18)
   narrowPair(11.56,false,19)
   secStairEnd(13.86,2.60,false,20)
  })
 }
}

// Hongyuan's pavement scene is based on the bicycle row in 鸿远秋色.
// It sits inside the roadside planting strip, away from the through route.
function parkedCycle(x,z,ang,c,scooter=false){
  const rubber=0x283039,steel=0x889599
  at(x,z,ang,()=>{
   if(abs(Y)<.23)groundKeep(X,Z,2.286,.783,A)
   const r=scooter?.286:.38,L=scooter?.632:.697
   const joint=(a,b,u,v,t,col)=>overheadBar(a,0,b,u,0,v,t,col)
   for(let s of duo){
    let q=s*L,y=r+.028
    for(let i=0;i<10;i++){
     let a=TAU*i/10,b=a+TAU/10
     joint(q+cos(a)*r,y+sin(a)*r,q+cos(b)*r,y+sin(b)*r,scooter?.114:.066,rubber)
    }
    for(let j=1;j<=3;j++){
     let co=cos(j*PI/3)*r,si=sin(j*PI/3)*r
     joint(q-co,y-si,q+co,y+si,.018,steel)
    }
    B(q,0,y-.053,.107,.174,.112,steel)
    soft(q,0,.663,.235,0,1.009)
   }
   if(scooter){
    B(-.453,0,.292,.691,.406,.391,c)
    B(-.459,0,.639,.772,.481,.203,0x464444)
    B(-.761,-.005,.553,.152,.364,.104,0xa33821)
    B(.039,0,.238,.861,.39,.118,0x566163)
    joint(.339,.336,.476,.95,.198,c)
    B(.489,0,.856,.303,.348,.179,c)
    B(.644,0,.9,.05,.249,.096,0xffefcd)
   }else{
    joint(-L,r,-.057,.417,.064,c)
    joint(-L,r,-.274,.922,.047,steel)
    joint(-.061,.416,-.268,1.046,.063,c)
    joint(-.271,.918,.477,.948,.074,c)
    joint(-.047,.4,.472,.917,.053,c)
    B(-.267,0,.973,.361,.215,.095,rubber)
    B(-.054,0,.284,.253,.079,.242,steel)
    B(-.043,0,.363,.054,.5,.064,rubber)
   }
   joint(L,r,.45,1.161,.066,0x404246)
   B(.45,0,1.126,.058,.611,.053,steel)
   for(let s of duo)B(.448,s*.301,1.106,.083,.158,.098,rubber)
   overheadBar(-.242,-.029,.398,-.344,-.19,.018,.041,steel)
   soft(0,0,1.991,.425,0,.944)
  })
 }

function hongYuanLane(){
 const bark=0x635041
 // The old classrooms are framed by very tall, slim conifers.
 // Keep the walks through both courts and the western doorway open.
 for(let [x,z,h,t] of [[-71.2,-221.75,19.41,.294],[-55.825,-219.415,16.528,.45],
  [-84.123,-214.632,18.559,.32],[-47.128,-214.243,21.48,.451]]){
  treeCount++
  busy.push([x,z,1.438])
  B(x,z,0,.521,.519,h*.843,0x654936)
  soft(x,z,3.639,3.397,0,.928)
  for(let i=0;i<7;i++){
   const y=h*(.289+.098*i),r=h*(.134-.015*max(0,i-1))
   B(x,z,y,r*1.769,r*1.486,h*.132,i%2?0xcbd5bf:0xd7e3d3,leaf,t)
   B(x+.092,z-.089,y+.258,r*1.136,r*1.855,h*.125,i%2?0xd6dfcf:0xe0eadc,leaf,t+.027)
  }
 }
 // The grove between the two halls is open below the lower branches.
 for(let [x,z,h,t] of [
  [-70.564,-247.757,15.346,.188],[-55.215,-246.967,16.23,.383],
  [-81.731,-251.751,19.842,.312],[-42.29,-253.824,17.814,.25],
  [-74.935,-257.718,21.35,.379],[-51.165,-255.708,17.947,.237],
  [-84.072,-268.492,21.38,.216],[-78.55,-268.811,19.76,.281],
  [-72.27,-268.623,20.411,.169],[-68.872,-266.67,18.227,.527],
  [-56.672,-267.135,20.55,.227],[-52.771,-269.918,16.711,.437],
  [-85.434,-256.447,16.962,.277],[-80.461,-258.464,22.514,.23]
 ]){
  treeCount++
  busy.push([x,z,1.624])
  const growth=crownRoot(x,z,2.33,.694);growth.russet=true
  cedarApproach(x,z,h,t,true)
  crownTips(growth)
 }
 reserve(-77.14,-267.76,20.46,6.885)
 reserve(-74.21,-255.18,28.442,7.979)
 rect(-63.671,-267.549,5.892,13.19,'#c7bca8',0,.616)
 reserve(-63.174,-250.828,9.112,18.849)
 rect(-62.744,-251.283,6.742,18.386,'#c1b8a3',0,.842)
 rect(-62.725,-243.762,8.946,4.774,'#c2bcb3',0,.243)
 reserve(-31.514,-233.745,12.831,35.309)
 rect(-31.021,-234.13,7.114,32.081,'#bfb7a9',0,1.4)
 rect(-34.728,-235.477,3.126,5.721,'#c1bcae',0,.433)
 rect(-91.267,-232.921,12.827,4.744,'#c9c1b4',0,.367)
 for(let i=0;i<9;i++)rect(-31.116,-248.209+i*3.493,6.5,.104,'#aeaba5')
 // The eastern wall in the 2019 autumn view. The front wheels are
 // angled into the planted edge, with room to move along the paving.
 at(-33.514,-225.306,-1.861,()=>{hyTrailBike(0xdb433b);soft(0,0,2.22,.396,0,.858)})
 for(let [x,z,a,c,n] of [[-34.256,-228.386,2.962,0x28636b,0],[-33.974,-229.492,-2.806,0xe4e6e2,1],[-34.146,-231.186,2.713,0x485155,0]]){
  at(x,z,a,()=>{
   hyScooter(c,n)
   soft(0,0,1.833,.475,0,.921)
  })
 }
 parkedCycle(-34.321,-230.399,.047,0x776354,false)
 parkedCycle(-34.359,-239.79,.544,0x51463c,false)
 parkedCycle(-34.316,-241.233,.287,0xbdb4aa,true)
 // The closest tree forks at window height. Where the boughs separate the
 // brickwork shows through. Don't fill the gap with a single solid crown.
 function limb(a,b,w,c=0x544436){
  overheadBar(a[0],a[1],a[2],b[0],b[1],b[2],w,c)
 }
 let branchTree=null
 function cluster(x,z,h,r,t,dir,tone=0xf6f1e2){
  const first=boxes.length
  const xx=cos(dir)*r,zz=sin(dir)*r
  B(x,z,h-r*.216,1.13*r,.993*r,.493*r,tint(tone,.887),56,t)
  B(x+xx*.16,z+zz*.192,h+r*.147,.997*r,.954*r,.462*r,tone,56,t+.028)
  B(x+xx*.591,z+zz*.54,h-.121*r,.683*r,.614*r,.441*r,tint(tone,.918),56,t-.031)
  B(x-zz*.481,z+xx*.542,h-.297*r,.616*r,.742*r,.437*r,tint(tone,.873),56,t+.086)
  B(x+zz*.39,z-xx*.42,h+.501*r,.617*r,.651*r,.412*r,tint(tone,1.094),56,t+.051)
  B(x+xx*.813,z+zz*.777,h-.285*r,.426*r,.414*r,.286*r,tint(tone,.847),56,t+.092)
  // Smaller lobes follow the branch tips. Keep the canopy legible from below.
  for(let k=0;k<(r>.69?8:4);k++){
   const a=k*2.401+dir, f=sin(x*31.71+z*19.371+k*2.033),s=(.179+.048*f)*r
   let u=x+.602*cos(a)*r,b=z+.566*sin(a)*r,y=h+(.049+.282*f)*r
   B(u,b,y-s*.61,2.473*s,2.198*s,1.505*s,tint(tone,.925+f*.142),56,t+f*.141,a*.18)
   if(f<.214)B(u+1.516*s*cos(a),b+1.257*s*sin(a),y-s*.45,s*1.324,s*1.406,s*1.092,tint(tone,.908),56,t-.063)
  }
  if(branchTree){
   if(!branchTree.green&&r>.71)twigFork(x,z,h,dir,r*.779,.075)
   crownTips(branchTree,first,[x,z,h],r<.85)
  }
 }
 function crown(root,branches){
  for(let [p,w,r,t,dir,col] of branches){
   limb(root,p,w)
   const [x,z,h]=p
   cluster(x,z,h,r,t,dir,col)
   if(r>.78){
    let tip=[x+r*.86*cos(dir+.86),z+r*.95*sin(dir+.86),h-r*.303]
    limb(p,tip,.055)
    cluster(...tip,.493*r,t-.045,dir+.794,col)
    if(t>.49){
     tip=[x+r*.58*sin(dir+.14),z+r*.714*cos(dir+.14),h+.632*r]
     limb(p,tip,.043)
     cluster(...tip,.51*r,t+.088,dir+1.425,col)
    }
   }
  }
 }
 const base=[-35.18,-219.169,.057],fork=[-35.093,-220.067,4.874]
 treeCount++
 branchTree=crownRoot(base[0],base[1],3.946,.664)
 B(base[0],base[1],.003,.341,.361,.517,0x655139)
 limb(base,[-35.066,-219.347,1.223],.302,0xdddbd0)
 limb([-35.066,-219.347,1.177],fork,.212,0x56473a)
 const lead=[-34.935,-221.43,8.773],bough=[-34.937,-222.814,6.403]
 limb(fork,lead,.151)
 limb(fork,bough,.109)
 limb([-35.113,-220.057,4.693],[-34.85,-220.731,9.318],.096)
 crown(bough,[
  [[-34.889,-224.772,7.142],.078,.961,.487,-1.545,0xd8dfcb],
  [[-35.036,-224.679,7.86],.066,.771,.553,-.724],
  [[-34.787,-224.193,8.724],.091,.792,.646,.356],
  [[-34.857,-225.877,7.454],.082,.543,.424,.729]
 ])
 crown(lead,[
  [[-34.914,-224.812,9.415],.108,.956,.671,-.213],
  [[-34.722,-225.911,10.853],.088,.892,.642,-1.08],
  [[-33.386,-223.844,10.614],.085,1.203,.497,.469],
  [[-34.175,-223.379,12.069],.153,1.478,.595,.89],
  [[-34.491,-222.568,9.069],.109,.874,.427,.346,0xd8e4c4],
  [[-34.186,-222.28,8.037],.091,.772,.68,.693],
  [[-34.85,-220.731,9.318],.113,1.204,.561,2.419],
  [[-34.234,-219.524,10.524],.099,1.234,.596,-.617],
  [[-34.281,-221.164,11.918],.095,1.572,.619,1.236]
 ])
 crown([-34.991,-220.491,7.159],[
  [[-35.393,-220.391,6.592],.082,.913,.657,.412],
  [[-33.367,-220.639,7.691],.062,1.224,.473,.883]
 ])
 branchTree=null
 // The much smaller evergreen between the two lower windows.
 const stem=[-35.993,-221.133,3.883]
 limb([-35.931,-221.192,.011],stem,.176,0x58402d)
 limb(stem,[-35.777,-221.178,6.069],.129)
 crown(stem,[
  [[-35.432,-223.394,4.085],.074,.781,.292,1.047,0x97b586],
  [[-35.527,-222.939,4.913],.074,.935,.362,-.091,0x9aaf91],
  [[-35.676,-221.022,4.336],.064,.89,.207,1.034,0xb5c8a4],
  [[-35.723,-222.141,5.766],.073,.948,.173,1.673,0x98ac90],
  [[-35.357,-223.234,5.163],.057,.678,.361,-.894,0xabb89b]
 ])
 // 低矮常绿树的枝端在灰色腰带上方，墙边仍能看见下排横窗。
 crown(stem,[
  [[-35.718,-221.507,4.794],.058,.777,.227,1.214,0x91a781],
  [[-35.498,-222.621,4.287],.063,.915,.314,-.419,0xc9be8c],
  [[-35.586,-223.337,3.736],.051,.602,.222,-.572,0xb7bf9d]
 ])
 // A leaning trunk between the bicycle and the two stacked condensers.
 const root=[-35.682,-227.462,.027],split=[-35.444,-228.063,3.714],elbow=[-35.137,-228.619,4.147],high=[-34.982,-229.781,8.274]
 treeCount++
 branchTree=crownRoot(root[0],root[1],3.118,.653)
 limb(root,split,.239,0x584639)
 limb(split,elbow,.213,0x46382c)
 limb(elbow,high,.19)
 limb(high,[-34.736,-231.668,11.516],.149)
 crown(high,[
  [[-35.531,-231.539,6.894],.11,1.21,.377,-1.682,0xa5b98f],
  [[-34.751,-232.086,5.969],.137,1.107,.364,-.837,0xc4be9f],
  [[-34.419,-230.666,8.52],.112,1.756,.231,1.083,0x9caf92],
  [[-34.022,-228.437,9.983],.11,1.842,.304,.215,0xb6c1a8],
  [[-34.985,-231.895,11.419],.119,2.264,.426,.523,0xc3d5ae],
  [[-33.296,-229.531,11.936],.104,1.772,.192,2.813,0xb7ca9e],
  [[-33.536,-230.966,12.932],.139,1.49,.236,1.064,0xd1debb]
 ])
 const twig=[-34.655,-231.927,5.882]
 limb(high,twig,.082)
 limb(twig,[-34.716,-232.148,4.174],.052)
 for(let [x,z,y,r] of [[-34.607,-232.103,4.399,.751],[-34.856,-232.632,4.756,.733],[-34.419,-232.055,5.203,.81]]){
  cluster(x,z,y,r,.423,-.616,0xc4c19c)
 }
 branchTree=null
 for(let [x,z,h,t] of [[-35.341,-226.686,2.478,.471],[-35.221,-232.846,1.758,.358],[-35.738,-219.871,2.026,.322]]){
  const mid=[x+.213*sin(z*2.151),z-.088,h*.48]
  limb([x-.241,z+.187,0],mid,.044)
  for(let j of [-1,0,1]){
   const tip=[x+.416*cos(j*2.89),z+j*.689-.195*cos(z),h+sin(z*7.4+j*1.6)*.542]
   limb(mid,tip,.031)
   cluster(...tip,.296,t+j*.048,j+.614,0xc6c6a2)
   let p=[tip[0]+.118,tip[1]-.316,tip[2]-.349+j*.211]
   limb(tip,p,.026)
   cluster(...p,.182,t-j*.047,j+.315,0xc0d1ab)
  }
 }
 // Higher leaves approach the pavement from the row at the right edge.
 branchTree=crownRoot(-32.431,-226.338,2.387,.566)
 const over=[-31.475,-227.972,10.009]
 limb(high,over,.163)
 crown(over,[
  [[-29.699,-227.095,9.084],.147,1.741,.192,.798,0xc1d4b5],
  [[-30.181,-226.719,9.921],.131,1.889,.243,1.348,0xc0cfc1],
  [[-31.334,-229.61,10.046],.123,1.771,.289,1.721,0xe0ebcd],
  [[-32.186,-230.458,9.235],.122,1.484,.211,2.674,0xa7b49a]
 ])
 const upper=[-30.29,-222.297,9.479]
 limb(lead,upper,.116)
 crown(upper,[
  [[-29.642,-220.191,9.538],.119,1.874,.176,.541,0xc2ceb4],
  [[-29.485,-222.269,9.519],.12,1.242,.189,.533,0xc0caa4]
 ])
 // Move the farther trees out of the door's sightline.
 for(let [x,z,h,t] of [[-34.882,-238.035,12.467,.272],[-34.174,-246.915,11.637,.73]]){
  treeCount++
  branchTree=crownRoot(x,z,2.736,t,t<.283)
  const y=h*.422,p=[x+.761,z-1.416,y+.493]
  limb([x,z,0],[x,z,y],.454,bark)
  limb([x,z,y-.41],p,.346)
  limb(p,[x,z-.477,h-.875],.276)
  for(let i=0;i<8;i++){
   let a=i*2.509, r=2.339*(1.-i*.063)
   let tip=[x+r*sin(a),z-.763+r*cos(a),y+h*(.134+i*.051)]
   limb([x,z-.631,y+(tip[2]-y)*.559],tip,.133,bark)
   cluster(...tip,1.781+.215*sin(a),t+.063*cos(a),a,0xd2dec5)
  }
  cluster(x,z-.313,h-.689,1.589,t,.382)
 }
 // A broken band of grass and fallen leaves. The footpath itself is level.
 for(let i=0;i<31;i++){
  const z=-220.522-i*.395,x=-36.079-.361*cos(i*2.974)
  for(let j=0;j<3;j++){
   const r=sin(i*34.73+j*5.76)
   B(x+j*.186,z+.14*r,.015,.072+.03*j,.083,.097+.069*r,0xabb87e,leaf,.38+.124*r,j*.472)
  }
 }
 for(let i=1;i<=249;i++){
  let w=sin(i*317.461),x=-36.758+(1.041+sin(i*107.161))*(i%5?.948:2.456),z=-226.779+6.405*w
  B(x,z,.019+.017*(i%3),.118+.023*w,.084,.023,[0xcd8133,0xa65a21,0xdeae4d,0xd77430,0xdbc662][i%5],57,0,i*2.533)
 }
}

function eastWisteria(){
 const colCol=0xe4e6e0,plinthCol=0xc9ccc5,beamCol=0xd8dbd4,tieCol=0xdadcd6
 const rafterA=0xeceee9,rafterB=0xe7e9e4,benchTop=0xe0e2dc,benchLeg=0xc7cac4
 const barkA=0x574e42,barkB=0x63594a,barkC=0x4f473c

 cover(0,0,24.03,4.414,0,.48)

 const colXs=[-11.1,-7.4,-3.7,0,3.7,7.4,11.1]
 for(let cx of colXs){
  for(let s of duo){
   B(cx,s*1.48,0,.42,.42,.16,plinthCol,stone)
   B(cx,s*1.48,.16,.32,.32,2.90,colCol,stone)
  }
 }

 for(let s of duo)B(0,s*1.48,3.06,24.02,.36,.37,beamCol,cornice)
 for(let cx of colXs)B(cx,0,3.16,.22,2.60,.27,tieCol,cornice)

 for(let i=0;i<33;i++){
  B(-11.84+i*.74,0,3.43,.13,4.414,.32,i%2?rafterB:rafterA,roof)
 }

 for(let [bx,s] of [[-5.55,1],[5.55,1],[-1.85,-1],[-9.25,-1],[9.25,-1]]){
  B(bx,s*1.48,.38,1.92,.50,.11,benchTop,stone)
  for(let u of duo)B(bx+u*.66,s*1.48,0,.22,.44,.38,benchLeg,stone)
 }
 // 紫藤花架四角石柱车挡与梁下暖光吊灯
 for(let ex of [-11.8,11.8])for(let s of duo){
  B(ex,s*1.82,.008,.28,.28,.12,plinthCol,stone)
  B(ex,s*1.82,.12,.20,.20,.52,colCol,stone)
  B(ex,s*1.82,.64,.24,.24,.06,beamCol,cornice)
 }
 for(let lx of [-9.25,-3.7,3.7,9.25]){
  B(lx,0,3.12,.04,.04,.16,0x45494a)
  B(lx,0,2.92,.26,.26,.22,0xfff0cc,bulb,.58)
  B(lx,0,3.08,.30,.30,.06,0x3a3e40,6)
 }

 function clump(x,z,w,d,h,v,wide){
  B(x,z,0,w,d,h*.62,0xb3bfac,leaf,v)
  B(x+(w>1.2?.07:-.05),z,h*.62,w*.72,d*.74,h*.38,0xe7eddf,leaf,v+.06)
  if(wide)B(x+w*.72,z-(z>0?.03:-.03),0,w*.44,d*.76,h*.48,0xd1dace,leaf,v+.03)
 }
 for(let [x,z,w,d,h,v,wide] of [
  [-9.65,1.88,1.48,.62,.92,.25,true],
  [-2.65,1.89,1.04,.58,.76,.34,false],
  [1.05,1.88,1.44,.62,1.02,.29,true],
  [8.20,1.90,1.06,.58,.82,.38,false],
  [10.22,1.89,1.16,.60,.86,.31,false],
  [-8.35,-1.90,1.12,.56,.78,.36,false],
  [6.35,-1.90,1.18,.56,.80,.41,false]
 ])clump(x,z,w,d,h,v,wide)

 function climbVine(cx,s,dir){
  let cz=s*1.48
  B(cx-dir*.265,cz+s*.10,0,.10,.11,.94,barkA)
  B(cx-dir*.03,cz+s*.225,.88,.25,.11,.86,barkB)
  B(cx+dir*.22,cz+s*.09,1.68,.11,.12,.88,barkC)
  B(cx+dir*.13,cz+s*.245,2.50,.16,.11,.94,barkB)
 }
 for(let [cx,s,dir] of [[-7.4,1,1],[0,1,-1],[7.4,1,1],[-3.7,-1,-1],[3.7,-1,1]]){
  climbVine(cx,s,dir)
 }

 for(let [x,z,w] of [[-8.2,1.32,3.6],[-3.8,-1.26,3.4],[-.4,1.28,3.9],[3.6,-1.30,3.5],[7.2,1.34,4.1],[10.1,.95,2.4]]){
  B(x,z,3.755,w,.11,.08,barkA)
 }

 for(let [x,z,y,w,d,h,c,v] of [
  [-10.45,.30,3.76,2.70,2.30,.44,0x52843a,.26],
  [-9.80,-1.05,3.79,2.50,1.60,.40,0x487834,.32],
  [-7.55,.62,3.77,2.95,2.35,.52,0x5a8e3e,.29],
  [-6.85,-.92,3.81,2.80,1.85,.45,0x4a7b36,.37],
  [-4.75,.45,3.83,2.70,2.40,.54,0x5f9440,.24],
  [-4.05,-1.10,3.78,2.55,1.70,.42,0x4d7e38,.41],
  [-2.15,.18,3.76,2.35,2.15,.40,0x56893c,.45],
  [-1.55,-1.08,3.80,2.10,1.55,.38,0x467632,.49],
  [.25,.68,3.82,3.10,2.30,.54,0x5c913f,.28],
  [.65,-.95,3.77,2.75,1.80,.46,0x4a7b36,.35],
  [2.95,.28,3.79,2.50,2.20,.46,0x588c3d,.42],
  [3.45,-1.05,3.84,2.40,1.75,.44,0x4c7e37,.47],
  [5.45,.60,3.76,2.85,2.35,.52,0x609541,.31],
  [6.15,-.92,3.81,2.70,1.85,.48,0x4d8038,.39],
  [8.05,.52,3.83,2.80,2.40,.50,0x5a8f3e,.27],
  [8.65,-1.08,3.78,2.45,1.65,.42,0x497a35,.44],
  [10.45,.36,3.77,2.55,2.25,.42,0x568b3c,.33],
  [10.60,-1.02,3.80,2.15,1.55,.38,0x477733,.51]
 ])B(x,z,y,w,d,h,tint(0xedefdd,.66+(c>>8&255)*.0022),leaf,v)

 for(let [x,z,y,w,d,h,c,v] of [
  [-10.20,.05,4.18,1.75,1.65,.34,0x6ea243,.28],
  [-7.40,.25,4.26,2.05,1.85,.44,0x76aa46,.25],
  [-5.15,.15,4.34,2.15,1.80,.48,0x7db14b,.23],
  [-4.40,-.75,4.19,1.65,1.25,.36,0x689c40,.36],
  [-1.95,-.05,4.14,1.60,1.50,.30,0x6a9d41,.43],
  [.15,.32,4.33,2.25,1.90,.46,0x79ad48,.26],
  [1.15,-.65,4.21,1.70,1.30,.35,0x689b3f,.38],
  [3.15,.05,4.22,1.75,1.55,.34,0x70a344,.41],
  [5.60,.28,4.27,2.15,1.85,.45,0x7ab049,.30],
  [6.65,-.68,4.24,1.65,1.30,.36,0x699c40,.40],
  [8.25,.20,4.31,1.95,1.75,.42,0x74a846,.27],
  [10.35,.08,4.16,1.65,1.55,.32,0x6ca042,.35]
 ])B(x,z,y,w,d,h,tint(0xedefdd,.66+(c>>8&255)*.0022),leaf,v)

 for(let [x,z,y,w,d,h,c,v] of [

  [-10.95,1.96,3.18,.88,.36,.52,0x588c3d,.27],
  [-9.10,1.94,3.26,.72,.34,.44,0x649841,.33],
  [-7.25,1.95,3.04,1.08,.38,.66,0x54883b,.25],
  [-5.35,1.97,3.14,.86,.36,.56,0x679b42,.31],
  [-3.25,1.93,3.28,.64,.32,.42,0x518339,.44],
  [-1.15,1.96,3.16,.78,.36,.54,0x5f923f,.36],
  [.45,1.97,2.98,1.12,.38,.72,0x55893b,.28],
  [2.35,1.94,3.24,.74,.34,.46,0x649741,.40],
  [4.25,1.96,3.12,.92,.36,.58,0x5c903e,.32],
  [6.15,1.95,3.20,.82,.34,.50,0x689c42,.35],
  [7.65,1.97,3.02,1.06,.38,.68,0x52853a,.26],
  [9.45,1.95,3.18,.84,.34,.52,0x629640,.38],
  [11.05,1.92,3.26,.68,.32,.44,0x578a3c,.46],
  [5.10,1.76,2.92,.44,.22,.46,0x6ea244,.34],

  [-10.10,-1.94,3.22,.82,.34,.48,0x4d7e37,.35],
  [-7.05,-1.96,3.14,.96,.36,.56,0x56893c,.29],
  [-4.15,-1.95,3.06,1.04,.38,.64,0x518339,.33],
  [-1.65,-1.93,3.28,.66,.32,.42,0x5d903e,.45],
  [.85,-1.95,3.18,.88,.34,.52,0x4f8138,.37],
  [3.55,-1.96,3.08,.98,.38,.62,0x588c3d,.30],
  [5.95,-1.94,3.22,.78,.34,.48,0x619440,.41],
  [8.45,-1.95,3.14,.92,.36,.56,0x52853a,.34],
  [10.55,-1.92,3.26,.68,.32,.44,0x4c7d36,.50],
  [-.35,-1.76,3.00,.42,.20,.40,0x5f923f,.42],

  [-6.15,.68,3.04,.46,.34,.38,0x598c3d,.31],
  [-.65,-.62,3.06,.44,.32,.36,0x52853a,.39],
  [4.55,.72,3.00,.48,.34,.42,0x619440,.28],
  [8.20,-.58,3.05,.44,.32,.37,0x56893c,.36]
 ])B(x,z,y,w,d,h,tint(0xedefdd,.66+(c>>8&255)*.0022),leaf,v)

 function raceme(x,z,yTop,len,w,colA,colB,v){
  let h1=len*.54,h2=len-h1
  B(x,z,yTop-h1,w,w*.92,h1,colA,37,v)
  B(x,z,yTop-len,w*.62,w*.60,h2,colB,37,v)
 }
 for(let [x,z,yTop,len,w,cA,cB,v] of [

  [-8.65,1.94,3.44,.66,.26,0xc7a4ed,0xebd0ff,.28],
  [-4.95,1.98,3.48,.70,.28,0xb396df,0xe5bbff,.42],
  [-.85,2.01,3.46,.68,.26,0xc5a2eb,0xf0dbff,.35],
  [2.85,1.96,3.48,.72,.28,0xb396df,0xe5bbff,.52],
  [4.45,2.03,3.52,.84,.30,0xb396df,0xe8c4ff,.61],
  [5.90,1.94,3.46,.76,.28,0xc7a4ed,0xf1ddff,.48],
  [7.95,2.04,3.54,.90,.32,0xb396df,0xe5bbff,.72],
  [9.85,1.96,3.48,.74,.28,0xc4a1ea,0xedd4ff,.58],

  [-3.15,-1.96,3.45,.68,.26,0xc5a2eb,0xe5bbff,.38],
  [5.15,-1.98,3.48,.74,.28,0xb396df,0xedd4ff,.64],
  [4.95,.72,3.42,.60,.24,0xc7a4ed,0xf1ddff,.46],
  [8.55,-.68,3.42,.62,.24,0xb396df,0xe5bbff,.55]
 ])raceme(x,z,yTop,len,w,cA,cB,v)

 for(let [x,z,yTop,len,w,c,v] of [
  [-8.15,1.80,3.40,.46,.18,0xefd8ff,.32],
  [-4.35,1.82,3.38,.44,.17,0xe5bbff,.44],
  [3.55,2.05,3.46,.52,.19,0xe5bbff,.56],
  [4.90,1.80,3.40,.50,.18,0xf2dfff,.66],
  [6.55,2.04,3.48,.56,.20,0xc6a3ec,.50],
  [8.45,1.86,3.42,.54,.19,0xe5bbff,.74],
  [9.25,2.05,3.46,.48,.18,0xf1ddff,.60],
  [10.85,1.92,3.40,.46,.18,0xc9a7ef,.54],
  [2.35,-1.88,3.42,.48,.18,0xe5bbff,.40],
  [7.45,-1.92,3.44,.52,.19,0xc7a4ed,.68]
 ])B(x,z,yTop-len,w,w*.9,len,c,37,v)
}

// 东区荷花塘。西北亭台把北角的水线略向南推，沿用原来东岸和两座方台的位置。
// 西南角狭河从斜向接入。只画水口两侧石岸，沿用校园原有的河道中心线。
function drawEastLotus(){
 const p=[[586.3,103.28],[586.3,93.2],[583.643,88.592],[581.386,84.128],[577.109,80.816],
  [572.286,78.008],[562.367,78.224],[557.18,80.672],[549.172,81.68],[545.714,80.47],
  [544.44,79.016],[543.794,77.53],[535.794,77.53],[534.43,79.52],[531.7,87.728],
  [538.434,87.8],[537.16,104.36],[548.08,103.496],[548.08,98.312],[555.906,98.6],[555.906,103.856]]
 current.lotusEdge=p
 reserve(560.72,89.46,64.13,31.9)
 reserve(525.101,89.875,10.716,27.163)
 rect(589.026,90.572,5.66,30.95,'#c3bdb1',0,.565)
 rect(534.1,92.9,9.18,10.05,'#c7bbac')
 rect(551.78,102.64,8.56,6.219,'#d8caba')
 // 仅为树下铺地。向北接靠凌云楼的沿塘小路，留出西南河口。
 track([[525.82,100.077],[526.343,90.716],[526.821,80.335],[528.569,76.221],[534.999,75.828],
  [549.8,75.777],[558.698,76.711],[564.119,76.944],[572.416,76.303],[578.402,77.267],[584.612,79.973],[589.04,83.04]],2.933,'#b6a893')
 track([[525.82,100.077],[526.343,90.716],[526.821,80.335],[528.569,76.221],[534.999,75.828],
  [549.8,75.777],[558.698,76.711],[564.119,76.944],[572.416,76.303],[578.402,77.267],[584.612,79.973],[589.04,83.04]],2.628,'#d4c8b4')
 track([[526.11,90.716],[531.54,90.716]],4.894,'#c7bca8')
 rect(539.648,75.788,9.405,3.59,'#cabbaa',0,.408)
 track([[535.452,104.386],[540.27,101.927],[544.39,96.868]],5.401,'#538f88')
 fill(p,'#508c81')
 // 在池腹保留一带有细纹的水面。
 track([[539.084,88.623],[545.813,92.232],[556.049,90.884],[565.335,91.212],[575.196,92.206],[580.129,94.571]],6.542,'#498c85')
 track([[544.887,85.159],[548.179,89.266],[552.329,95.165],[557.292,99.653]],4.729,'#478783')
 const edges=[p.slice(0,16).concat([[537.51,99.816]]),[[542.098,103.97],...p.slice(17),p[0]]]
 for(let line of edges){
  for(let [w,c] of [[1.462,'#958674'],[.97,'#7b7869'],[.665,'#729c8c']])track(line,w,c,null,true)
 }
 // 树荫下的深水色和荷丛之间的浅斑，仍由原来的地表着色器处理水纹。
 track([[534.046,86.853],[536.181,81.446],[540.066,79.43],[543.494,80.769]],1.274,'#427f7a')
 track([[583.859,99.29],[583.349,91.769],[578.422,84.131],[572.171,80.23]],1.963,'#407f7a')
 track([[556.192,100.656],[570.478,100.995],[579.534,101.266]],1.413,'#458782')
}
function eastPondDetails(){
 const p=current.lotusEdge,save=seed
 seed=106342851
 const cap=0xdfd2bc,side=0xc7bba7,shade=0xa39480,dark=0x544e47,tileC=0xd4c4ae
 function bollard(x,z,h=1.026){
  B(x,z,.009,.182,.185,h*.638,0x36393a,cornice)
  B(x,z,h*.631,.174,.173,h*.311,0xfff2d3,bulb,.196)
  B(x,z,h*.926,.203,.202,h*.067,0x343635,cornice)
  for(let k of duo)B(x+.083*k,z+.077*k,h*.613,.032,.032,h*.351,0x3d3e3a)
 }
 function facing(x,z,u,v,high=.503){
  const len=hypot(u-x,v-z),n=ceil(len/1.659)
  stroke(x,z,u,v,.003,.456,.168,0x787362,stone,.066)
  stroke(x,z,u,v,.169,.415,high-.228,shade,stone,.044)
  for(let j=0;j<n;j++){
   const t0=(j+.009)/n,t1=(j+.991)/n
   const line=(h,w,b,c)=>stroke(lerp(x,u,t0),lerp(z,v,t0),lerp(x,u,t1),lerp(z,v,t1),b,w,h,c,cornice)
   line(.133,.486,.031,j%3===1?0x928977:0x908370)
   line((high-.246)*.5,.458,.166,j%3?0xb6a892:0xbaa994)
   line((high-.246)*.5,.465,(high+.105)*.5,side)
   line(.079,.535,high-.077,j%4?cap:0xd7cbb5)
  }
 }
 function rocks(i){
  const [x,z]=p[i],[u,v]=p[i+1],d=hypot(u-x,v-z),n=ceil(d/.718)
  for(let j=0;j<n;j++){
   const t=(j+.467)/n,a=lerp(x,u,t),b=lerp(z,v,t),rot=atan2(z-v,u-x)
   for(let k=0;k<2;k++){
    const off=k?.412:-.137,w=vary(.706,1.171),len=vary(.787,1.265)
    const col=pick([0xa49784,0xa39a8e,0xb8ad97,0x958a7c,0xa99e91])
    B(a+sin(rot)*off+vary(-.139,.139),b+cos(rot)*off+vary(-.146,.146),.01,w,len,k?vary(.339,.524):vary(.111,.296),col,stone,0,rot+vary(-.59,.64))
   }
  }
 }
 // 以 p 的顺序环绕水面。北岸是不规则石坡，东侧和南侧由三道石条驳岸。
 facing(...p[0],...p[1],.692)
 for(let i=1;i<=10;i++)rocks(i)
 for(let i=12;i<=13;i++)rocks(i)
 facing(...p[14],...p[15],.314)
 facing(...p[15],537.51,99.819,.345)
 // 水口从 (537.50,99.92) 到 (541.92,103.98)，两侧石墙向南折回，水路中间留空。
 facing(537.51,99.819,534.92,103.23,.414)
 facing(534.92,103.23,531.214,105.118,.418)
 facing(541.92,103.99,540.774,105.42,.435)
 facing(541.92,103.99,...p[17],.401)
 for(let i=17;i<20;i++)facing(...p[i],...p[i+1],.319)
 facing(...p[20],...p[0],.594)
 // 西岸 SJ1729、SJ2281。栏柱刻竖线，柱头嵌圆纹，栏板有实心、开孔和留空三种。
 function rail(x,z,u,v,n,b,type=0,skip=0){
  const len=hypot(u-x,v-z),d=len/n
  at(x,z,atan2(z-v,u-x),()=>{
   B(len*.5,0,b,len,.192,.098,side,cornice)
   B(len*.5,0,b+.705,len,.196,.136,0xcab9a2,cornice)
   B(len*.5,0,b+.837,len,.201,.026,cap,cornice)
   for(let j=0;j<=n;j++){
    if(j===0&&skip===1||j===n&&skip===2)continue
    const a=j*d
    B(a,0,b,.237,.238,1.011,side,cornice)
    B(a,0,b+1.004,.26,.259,.057,cap,cornice)
    for(let s of duo){
     for(let c of duo)B(a+.06*c,s*.121,b+.097,.018,.014,.626,shade)
     B(a,s*.121,b+.756,.172,.013,.179,shade)
     B(a,s*.133,b+.771,.118,.023,.149,0xd5c5ac,cornice)
     B(a,s*.134,b+.798,.157,.021,.094,0xd6c5af,cornice)
    }
   }
   for(let j=0;j<n;j++){
    const a=(j+.5)*d,w=d*.561
    if(type===1&&j%2===1)continue
    for(let s of duo)B(a+s*w*.54,0,b+.093,.113,.146,.634,0xb4a38d,cornice)
    if(type===2){
     for(let s of duo){
      B(a+s*w*.397,0,b+.266,w*.232,.124,.286,side,cornice)
      B(a+s*w*.264,0,b+.334,w*.074,.113,.133,side,cornice)
     }
     B(a,0,b+.101,w,.126,.207,side,cornice)
     B(a,0,b+.515,w,.124,.204,side,cornice)
    }else{
     B(a,0,b+.108,w,.116,.597,side,cornice)
     for(let s of duo){
      B(a,s*.059,b+.193,w-.143,.019,.407,0xaa9985)
      B(a,s*.072,b+.215,w-.197,.018,.365,0xd1c2a9)
     }
    }
   }
  })
 }
 function patio(x,z,w,d,h,a,n){
  at(x,z,a,()=>{
   B(0,0,.004,w,d,h-.026,0xb4a18b,stone)
   for(let k=0;k<n;k++)B(0,(k+.5)*d/n-d*.5,h-.034,w-.088,d/n-.022,.034,k%4===1?0xd8c6ad:0xdccfba,cornice)
   for(let k=1;k<13;k++)B(w*(k/13-.5),0,h-.007,.021,d-.033,.011,k%4?0xbcad97:0xb3856f)
   for(let s of duo)B(s*w*.354,0,h-.004,.087,d-.019,.013,0xbc8b72,cornice)
  })
 }
 patio(534.739,90.895,6.707,6.053,.283,0,16)
 rail(531.705,87.921,538.246,87.921,3,.283,1)
 rail(538.246,87.921,537.808,93.906,3,.283,0,1)
 rail(537.808,93.906,535.799,93.906,1,.283,1,1)
 rail(535.799,93.906,535.46,100.677,3,.107,0,1)
 B(536.61,97.191,.006,2.291,6.751,.117,side,cornice,0,-.055)
 bollard(535.349,94.369,1.071)
 bollard(531.067,87.58,1.037)
 bush(530.562,85.954,2.113,0x577e42)
 bush(529.407,94.73,2.104,0x688740)
 bush(530.564,95.292,2.492,0x668c44)
 // 南边平台向水中凸出一截，南侧留出登台的缺口。
 patio(551.978,101.543,7.691,5.803,.298,0,14)
 rail(548.284,98.597,555.69,98.858,3,.298,1)
 rail(548.284,98.597,548.299,103.889,2,.298,1,1)
 rail(555.69,98.858,555.683,104.041,2,.298,0,1)
 bollard(547.662,104.651,.961)
 bollard(556.411,104.548,1.025)
 // 小亭外沿稍稍向水上凸出，底下几根深灰石桩在近水面的位置留通透的空隙。
 at(539.674,75.866,0,()=>{
  for(let x of [-3.617,-1.674,-.731,.731,1.674,3.617]){
   const z=abs(x)>2?1.658:2.134
   B(x,z,.008,.391,.42,.317,0x756f67,stone)
   B(x,z,.306,.433,.483,.158,0xa69682,cornice)
  }
  B(0,-.552,.011,9.215,2.729,.336,side,stone)
  B(0,.043,.292,9.164,3.924,.211,0xbab09e,cornice)
  B(0,.048,.496,9.248,4.102,.093,cap,cornice)
  for(let j=-3;j<=3;j++){
   const u=.735*j,t=2.893-.105*j*j
   B(u,t*.5+.107,.346,.733,t,.167,side,cornice)
   B(u,t*.5+.11,.511,.738,t+.035,.081,cap,cornice)
  }
  for(let s of duo){
   B(0,s*1.498,3.853,3.648,.465,.303,0xb4a48d,cornice)
   B(s*1.498,0,3.853,.465,2.568,.302,0xb4a48d,cornice)
   for(let t of duo){
    const x=1.498*s,z=1.498*t
    B(x,z,.583,.552,.554,.338,shade,cornice)
    B(x,z,.918,.582,.58,.094,cap,cornice)
    B(x,z,1.006,.447,.442,2.668,side,cornice)
    B(x,z,3.668,.492,.501,.21,0xb6a78d,cornice)
    overheadBar(2.411*s,2.411*t,4.304,.101*s,.101*t,5.29,.091,0xa3927c)
    for(let j=1;j<5;j++){
     const u=j*.189
     overheadBar(2.365*s,2.365*t*u,4.366,2.365*s*u,2.365*t*u,5.237-.871*u,.043,0xaa9479)
     overheadBar(2.365*s*u,2.365*t,4.366,2.365*s*u,2.365*t*u,5.237-.871*u,.043,0xaa9479)
    }
   }
  }
  B(0,0,4.144,4.647,4.632,.114,0x76695c,cornice)
  B(0,0,4.25,4.814,4.809,.063,0x94816f,cornice)
  for(let j=0;j<13;j++){
   const w=4.698-j*.355
   B(0,0,4.307+j*.071,w,w,.072,j%2?0xd3bfa5:0xdac8ac,cornice)
  }
  B(0,0,5.224,.374,.367,.342,0x9c8c77,cornice)
  B(0,0,5.56,.428,.429,.091,0x766956,cornice)
  B(0,0,3.953,.432,.427,.204,0xffebc2,bulb,.201)
  soft(0,0,4.676,4.663,0,.603)
 })
 for(let s of duo){
  rail(539.674+s*4.569,77.819,539.674+s*2.387,77.819,1,.591,2)
  rail(539.674+s*2.387,77.819,539.674+s*1.306,78.636,1,.591,2,1)
 }
 rail(538.368,78.636,540.98,78.636,1,.591,2,1)
 for(let x of [535.034,544.323]){
  B(x,75.88,.01,.746,3.412,.16,shade,cornice)
  B(x,75.882,.162,.739,3.428,.079,side,cornice)
 }
 // 北面登台宽阶和亭东的石长凳。
 for(let i=0;i<3;i++)B(539.674,73.622+.227*i,.009,3.343,.234,.119+i*.162,i%2?side:cap,cornice)
 function bench(x,z,a=0){
  at(x,z,a,()=>{
   for(let s of duo)B(s*.722,0,.009,.258,.398,.339,shade,cornice)
   B(0,0,.343,2.09,.56,.146,side,cornice)
  })
 }
 bench(546.71,77.27,-.19)
 bench(572.36,76.503,-.159)
 // 78.67 秒和 80.94 秒两帧都能分清浅色弧阶、内侧半圆草地和外沿一列独立白柱。
 const centre=561.642,street=73.497
 function arc(rx,rz,a){return [centre+rx*sin(a),street+rz*cos(a)]}
 fill([[centre-4.426,street],...oval(centre,street,4.426,1.379,24,-H,H)],'#86a856')
 for(let j=0;j<3;j++){
  const rx=4.39+j*.761,rz=1.286+j*.387,b=.119+.097*(2-j)
  for(let k=-11;k<11;k++){
   const a=k*H/11,q=(k+1)*H/11
   const [x,z]=arc(rx,rz,a),[u,v]=arc(rx,rz,q)
   const d=.437+.397*abs(sin(a+.071))**4
   stroke(x,z,u,v,.004,d,b-.034,k%3?side:shade,cornice,.067)
   stroke(x,z,u,v,b-.036,d+.042,.049,cap,cornice,.042)
  }
 }
 for(let j=0;j<8;j++){
  const a=(j-3.5)*.397,[x,z]=arc(6.456,2.366,a),r=atan2(2.366*sin(a),6.456*cos(a))
  B(x,z,.011,.311,.287,.177,0xb2a995,cornice,0,r)
  B(x,z,.171,.214,.179,3.004,0xf4f2df,cornice,0,r)
  B(x,z,3.159,.216,.183,.049,0xf5ecd5,cornice,0,r)
  B(x+.077*sin(r),z+.077*cos(r),.241,.085,.046,2.832,0xe2ddcc,cornice,0,r)
 }
 for(let [x,z,w] of [[546.977,78.687,2.017],[549.068,79.153,2.584],[551.579,79.188,2.774],[553.776,78.914,2.295],[555.356,78.471,1.882]]){
  // 矮灌木修剪成圆拱。顶层面积小于下面的整枝带。
  for(let k=0;k<4;k++){
   const a=w*[.793,.92,.754,.489][k]
   B(x,z,k*w*.146,a,a*.895,.175*w,[0x456432,0x527839,0x668941,0x72954a][k],pine)
  }
  soft(x,z,w,w)
 }
 // 入口南翼树带向两头延伸，白柱前留出无树的扇面。
 for(let [x,z,h,t] of [[530.416,80.294,7.447,.308],[545.844,74.191,10.73,.22],[580.81,78.673,8.595,.256],[574.376,74.44,10.403,.688],[562.539,105.071,8.485,.41],[532.738,101.72,8.468,.379],[582.962,104.575,8.49,.245],[519.446,79.112,9.371,.235],[518.678,97.515,8.198,.182]])tree(x,z,h,t,{trunk:.726,crown:h>10?.773:.903})
 bollard(553.652,77.413,.987)
 bollard(570.954,77.733,1.031)
 // SJ2269 紫藤架南端有一处花木覆盖的短桥，桥下仍能看见石墩间的水面。
 // 三段浅折线让桥头贴住两边的石岸。步行路仍沿东岸原位穿过花架。
 at(582.695,100.546,.659,()=>{
  for(let x of [-3.22,-1.136,1.139,3.142])for(let z of [-.612,.658]){
   B(x,z,.003,.459,.486,.234,0x6d6959,stone)
   B(x,z,.231,.433,.464,.389,0x9e9281,stone)
   B(x,z,.606,.558,.566,.116,shade,cornice)
  }
  for(let j=-2;j<=2;j++){
   const x=j*1.854,z=.055*j*j
   B(x,z,.658,1.864,2.174,.147,shade,cornice)
   B(x,z,.798,1.866,2.132,.307,side,cornice)
   B(x,z,1.101,1.862,2.191,.065,cap,cornice)
   B(x,z,1.159,1.856,1.872,.063,0x796247)
   for(let i=-2;i<=2;i++){
    const u=x+i*.359,t=z+sin(j*1.223+i)*.556
    B(u,t,1.207,.676,.892,.356+.138*sin(i*1.792+j),0x638442,38)
    B(u+.067,t-.086,1.465,.449,.562,.218+.096*cos(j+i),0x729746,38)
    if((i+j)%3!==1)B(u,t-.124,1.665,.142,.167,.093,0xf3cf64,38)
   }
  }
 })
 // 介于紫藤架和荷塘之间的矮墙与矮灯。
 for(let z of [85.958,91.454,96.538,102.382])bollard(586.712,z,.997)
 for(let [x,z,w] of [[576.554,79.038,1.919],[579.41,81.371,2.737],[582.927,85.26,2.369],[584.776,88.734,2.109],[586.645,93.433,1.444],[586.916,99.223,1.441],[578.263,104.131,1.603],[574.118,104.167,1.777],[565.247,104.329,1.863],[560.026,104.503,1.911]])bush(x,z,w,0x628145)
 // 挂在东岸上方的柳条。冬季细梢收起，树干和主枝保留。
 at(576.022,103.943,0,()=>{
  B(0,0,.003,.416,.427,4.941,0x68503d)
  for(let j=0;j<8;j++){
   const a=j*TAU/8,x=sin(a)*1.946,z=cos(a)*1.946
   overheadBar(0,0,3.435,x,z,5.665,.168,0x67513c)
   B(x*.814,z*.814,5.486,2.021,2.29,1.169+.371*sin(j),0x689646,38)
   B(x*.664,z*.664,6.441,2.075,2.431,.735+.414*sin(j),0x84a246,38)
   for(let k=-2;k<=2;k++){
    const w=x+.595*cos(k*2.93+j*.471),d=z+.393*k,h=1.554+.787*sin(j*2.193+k)+.323*k
    B(w,d,5.863-h,.143,.167,h+.058,k%2?0x719739:0x5d893c,38)
    B(w+.025,d,5.322-h,.082,.084,.582,0x83a846,38)
   }
  }
 })
 at(588.96,91.9,-H,eastWisteria)
 // 紫藤长廊梁下四盏暖光吊灯（世界坐标，与 eastWisteria 旋转一致）
 for(let lx of [-9.25,-3.7,3.7,9.25])lamps.push([588.96,3.02,91.9+lx,2.6])
 // SJ2281 与 SJ1305 中西岸春花树的斜枝，留出石栏、亭下和对岸的视线。
 function peach(x,z,a,h){
  at(x,z,a,()=>{
   B(0,0,.003,.149,.163,1.497*h,0x68503e)
   for(let j=0;j<6;j++){
    const t=j*2.399,r=(1.011+.422*sin(j+2))*h
    const u=r*sin(t),v=r*cos(t),y=(2.723+.55*cos(j*1.204))*h
    overheadBar(0,0,h*(.689+.135*j),u,v,y,.108,0x664b37)
    for(let k of duo){
     const b=u+.498*k,q=v+.416*sin(t+k),c=y+.616+.288*cos(j)
     overheadBar(u,v,y,b,q,c,.058,0x634c3b)
     for(let m=0;m<3;m++){
      const s=m*.297+.267
      B(lerp(u,b,s),lerp(v,q,s),lerp(y,c,s),.434,.394,.259,0xbcd29c,38)
      B(lerp(u,b,s)-.063,lerp(v,q,s)+.117,lerp(y,c,s)+.106,.255,.251,.227,m===2?0xf9b8cc:0xdb839d,37,.273)
     }
    }
   }
  })
 }
 peach(531.938,94.76,.711,1.112)
 peach(533.897,99.229,-.685,1.358)
 peach(532.219,86.814,.787,1.176)
 peach(584.347,84.183,.342,1.264)
 // 圆而略有缺口的荷叶，水中带梗高叶。春秋保留叶面，夏天开花，冬天露水。
 function pad(x,z,w,h,t){
  const c=pick([0x528345,0x598f4d,0x709948,0x79a956,0x4f8647,0x639739])
  if(h>.275)B(x,z,.008,.041,.042,h,0x607440,38)
  B(x,z,h,w,w*.662,.065,c,38,.238,t)
  B(x,z,h-.004,w*.683,w*.942,.067,c,38,.124,t)
  B(x+.082*w,z-.088*w,h+.057,w*.382,w*.454,.05,tint(c,1.081),38,.371,t)
  if(w>1.095)B(x-w*.216,z+.183*w,h+.051,w*.315,w*.315,.071,tint(c,1.104),38)
 }
 function lotus(x,z,h,k){
  const tip=[0xf595b0,0xec769d,0xf3b8c1,0xf0a1b6][k%4]
  B(x,z,.015,.044,.043,h+.025,0x597042,39)
  if(k%3){
   for(let j=0;j<5;j++){
    const a=j*TAU/5,r=.158-.051*sin(k+1)
    B(x+r*sin(a),z+r*cos(a),h,.163,.226,.122+.056*cos(j+k),tip,39,.152,a)
    B(x+r*sin(a)*.65,z+r*cos(a)*.65,h+.086,.131,.15,.141+.053*sin(j),0xffc9d4,39,.11,a)
   }
   B(x,z,h+.208,.123,.127,.109,0xf8d274,39)
  }else{
   B(x,z,h,.195,.193,.169,0x94a34b,39)
   B(x,z,h+.096,.167,.162,.194,tip,39)
   B(x,z,h+.283,.102,.104,.098,0xffc3d3,39)
  }
 }
 // SJ1211 的粉花间夹着高低错开的叶面。靠水口和亭下留出倒影。
 let n=0
 for(let j=0;j<471;j++){
  const x=vary(533.101,585.606),z=vary(78.279,103.42),q=(x-550.9)/5.927+(z-95.3)/4.638
  if(!inLoop(p,x,z)||!inLoop(p,x+.969,z+.841)||!inLoop(p,x-.919,z-.972))continue
  if(x<544&&z<82.267||x<543&&z>98.3||x>579.13&&z>96.512)continue
  if(x>556&&x<578&&z<95&&z>85&&j%4)continue
  if(cos(1.79*q)+sin(.418*x-.166*z)<-.846&&j%2)continue
  const w=vary(.578,1.284),h=.04+.512*pow(ran(),1.72)
  pad(x,z,w,h,vary(0,TAU))
  if(n%6===0||n%13===3)lotus(x+.242,z-.265,h+.288+.341*ran(),n)
  if(n%4===1)pad(x-.426,z+.295,w*.619,h*.53,.769)
  if(n%8===3)B(x+.174,z+.247,.009,.059,.051,.676,0x805c37,57)
  n++
 }
 // 增补一层荷花塘前景与东西观景台周边密簇荷叶及盛开粉荷（实拍 p2_grid2 / p3_east）
 for(let j=0;j<220;j++){
  const x=vary(534.5,584.2),z=vary(79.5,102.6)
  if(!inLoop(p,x,z)||!inLoop(p,x+.7,z+.6)||!inLoop(p,x-.7,z-.6))continue
  if(x<543.5&&z<82.5||x<543&&z>98.2)continue
  const w=vary(.52,1.12),h=.05+.42*pow(ran(),1.55)
  pad(x,z,w,h,vary(0,TAU))
  if(j%4===0)lotus(x+.18,z-.16,h+.24+.28*ran(),n+j)
 }
 seed=save
}

// 东吴桥北侧沿河四层白墙墨灰坡顶宿舍楼（不含桥边平顶矮楼及后排红顶楼）
function canalRear(){
 const wallWhite=0xf0f2ec,balcWhite=0xf6f7f2,wallRecess=0xd8ddd7,plinthCol=0xb4b8b3
 const roofDark=0x3a4745,eaveDark=0x2c3736,ridgeCol=0x52605d
 const winDark=0x2e434f,doorGlass=0x283c48,railGrey=0x6f777d,handRail=0x525a61
 const shedBlue=0x2d79b8,shedBlueEdge=0x1f5c90,pipeCol=0x9ba2a6
 const F=3.00,coreTop=12.16,roofRise=2.74

 // 像素台阶状双坡墨灰（带微深绿调）斜屋顶，山墙内填白墙，檐口与坡面可积雪
 function pitchedRoof(cx,cz,len,dep,steps){
  let dh=roofRise/steps,outerD=dep+.94
  for(let i=0;i<steps;i++){
   let y=coreTop+i*dh
   let wIn=dep*(1-(i+.24)/steps)
   B(cx,cz,y,len,wIn,dh,wallWhite,stone)
   let halfOut=outerD*.5*(1-i/steps),slopeD=outerD/(steps*2)+.34
   let col=tint(roofDark,1+i*.035),stepLen=len+.58-(i%2)*.012
   for(let s of duo){
    B(cx,cz+s*(halfOut-slopeD*.5),y+.04,stepLen,slopeD,dh+.12,col,roof)
   }
  }

  B(cx,cz,coreTop+roofRise,len+.64,.76,.286,ridgeCol,roof)
 }

 // 正立面(+z)凸出白阳台开间：实心白栏板、深色窄窗带、上部灰色栏杆
 function solidBalcBay(bx,bw,zCore,bzOut,seed,opts){
  let bd=bzOut-zCore,zc=(zCore+bzOut)*.5
  let shortLeft=opts&&opts.shortLeft
  let pierD=shortLeft?bd-.86:bd-.14,baseD=shortLeft?bd-.86:bd-.12
  // 底层退凹窗与托柱
  B(bx,zCore+baseD*.5,0,bw-.06,baseD,.38,plinthCol,stone)
  B(bx,zCore+.11,.96,bw-.96,.22,1.66,winDark,sash,.22+(seed%3)*.16)
  B(bx-bw*.5+.18,zCore+pierD*.5,.38,.34,pierD,2.72,wallWhite,stone)
  B(bx+bw*.5-.18,zCore+(bd-.14)*.5,.38,.34,bd-.14,2.72,wallWhite,stone)
  B(bx,zCore+(bd-.20)*.5,.38,.32,bd-.20,2.72,wallWhite,stone)
  // 二至四层白阳台与深色窄窗带
  for(let j=1;j<=3;j++){
   let yb=.10+j*F,v=((seed*5+j*7)%11)/11*.78+.12
   B(bx,zc+.02,yb-.10,bw+.04,bd+.06,.22,balcWhite,cornice)
   B(bx,bzOut-.09,yb+.12,bw-.02,.18,.88,balcWhite,cornice)
   B(bx,bzOut-.03,yb+1.06,bw-.22,.12,.10,railGrey)
   B(bx,bzOut-.36,yb+1.02,bw-.46,.22,1.48,winDark,sash,v)
   B(bx,bzOut-.15,yb+2.50,bw-.02,.30,.32,balcWhite,cornice)
  }
  // 阳台两侧实墙、中分隔板及顶层封板
  for(let s of duo)B(bx+s*(bw*.5-.13),zc-.02,3.10,.26,bd-.04,8.82,wallWhite,stone)
  B(bx,zc-.06,3.10,.24,bd-.12,8.82,wallWhite,stone)
  B(bx,zc+.03,11.92,bw+.08,bd+.10,.20,balcWhite,roof)
  B(bx,zc+.04,12.12,bw+.12,bd+.12,.04,eaveDark,roof)
  if(opts&&opts.ac){
   B(bx+bw*.5-.72,bzOut+.18,6.28,.94,.42,.66,0xf0ede2,condenser)
  }
  if(opts&&opts.eastReturn){
   B(bx+bw*.5+.02,bzOut-.62,7.12,.14,.76,1.42,winDark,sash,.38)
   B(bx+bw*.5+.05,bzOut-.62,6.98,.20,.88,.12,balcWhite,cornice)
  }
 }

 // 正立面(+z)微退凹灰栏杆阳台与底层单元入口门
 function railBalcBay(bx,bw,zCore,bzOut,seed,wide){
  let bd=bzOut-zCore,zc=(zCore+bzOut)*.5
  let dx=wide?bx+1.25:bx
  // 底层单元门、玻璃门扇、门套与雨棚
  B(dx,zCore+.66,0,2.56,1.32,.22,plinthCol,stone)
  B(dx,zCore+.11,.22,1.88,.24,2.36,doorGlass,curtain,.68)
  for(let s of duo)B(dx+s*1.03,zCore+.18,.22,.18,.34,2.60,balcWhite,cornice)
  B(dx,zCore+.18,2.58,2.24,.34,.24,balcWhite,cornice)
  B(dx,zc+.14,2.82,2.92,bd+.34,.22,balcWhite,cornice)
  B(dx,zc+.14,3.04,2.96,bd+.38,.06,eaveDark,roof)
  if(wide){
   B(bx-1.55,zCore+.10,1.02,2.10,.22,1.62,winDark,sash,.36)
   B(bx-1.55,zCore+.22,.90,2.24,.32,.12,balcWhite,cornice)
  }else{
   for(let s of duo)B(bx+s*1.54,zCore+.18,0,.84,.36,.42,plinthCol,stone)
  }
  // 二至四层灰栏杆挑台与退凹窄窗
  for(let j=1;j<=3;j++){
   let yb=.10+j*F,v1=((seed*3+j*5)%9)/9*.74+.14
   B(bx,zc+.02,yb-.10,bw-.04,bd+.04,.22,balcWhite,cornice)
   B(bx,bzOut-.08,yb+.12,bw-.06,.16,.28,balcWhite,cornice)
   B(bx,bzOut-.07,yb+.40,bw-.14,.10,.76,railGrey,screenWall)
   B(bx,bzOut-.06,yb+1.16,bw-.06,.14,.09,handRail)
   if(wide){
    B(bx-1.55,zCore+.10,yb+.86,2.15,.22,1.66,winDark,sash,v1)
    B(bx+1.55,zCore+.10,yb+.86,2.15,.22,1.66,winDark,sash,((seed*7+j*4)%9)/9*.72+.16)
   }else{
    B(bx,zCore+.10,yb+.86,bw-.96,.22,1.66,winDark,sash,v1)
   }
  }
  if(wide){
   B(bx,zc-.04,3.10,.28,bd-.10,8.82,wallWhite,stone)
  }else{
   for(let s of duo)B(bx+s*(bw*.5-.12),zc-.04,3.10,.22,bd-.10,8.82,wallWhite,stone)
  }
  B(bx,zc+.02,11.92,bw-.02,bd+.06,.20,balcWhite,roof)
  B(bx,zc+.03,12.12,bw,bd+.08,.04,eaveDark,roof)
 }

 // 东西两侧山墙：竖窗列、空调外机、屋檐下两小窗与雨水管
 function gableWall(gx,dir,cz,seed,acCount){
  let wz=cz-1.40
  for(let j=0;j<4;j++){
   let wy=1.08+j*F,v=((seed+j*3)%7)/7*.62+.18
   B(gx+dir*.08,wz,wy,.18,.84,1.66,winDark,sash,v)
   B(gx+dir*.14,wz,wy-.10,.24,.98,.11,balcWhite,cornice)
  }
  for(let j=0;j<acCount;j++){
   B(gx+dir*.28,cz-.18,4.22+j*F,.46,.92,.66,0xf0ede2,condenser)
  }
  // 屋檐下左右两个小窗
  for(let s of duo){
   let sz=cz+s*1.36
   B(gx+dir*.08,sz,12.24,.18,.72,.68,winDark,sash,.24)
   B(gx+dir*.13,sz,12.14,.22,.84,.10,balcWhite,cornice)
  }
  // 山墙北角竖向雨水管
  B(gx+dir*.10,cz-4.10,.40,.14,.14,11.65,pipeCol)
 }

 // 北侧背立面(-z)：四层规整窗带、连续窗台线与少量外机
 function backFacade(cx,len,zBack,cols,seed){
  let span=len-2.40,step=span/cols
  for(let j=0;j<4;j++){
   let wy=1.08+j*F
   B(cx,zBack-.10,wy-.11,len-.30,.20,.12,balcWhite,cornice)
   for(let i=0;i<cols;i++){
    let wx=cx+(i+.5-cols*.5)*step
    let v=((seed*3+i*5+j*7)%13)/13*.72+.12
    B(wx,zBack-.08,wy,min(2.20,step*.56),.18,1.58,winDark,sash,v)
   }
  }
  for(let s of duo){
   B(cx+s*len*.26,zBack-.28,4.20+(s>0?F:0),.92,.44,.66,0xf0ede2,condenser)
  }
 }

 at(-10.95,-5.563,-.091,()=>{
  cover(0,0,22.8,10.3)
  cover(-9.86,5.20,4.2,1.7)

  B(-1.01,-.75,0,20.72,8.60,.55,plinthCol,stone)
  B(-1.01,-.75,.55,20.72,8.60,coreTop-.55,wallWhite,stone)
  B(-1.01,-.75,coreTop,20.64,9.10,.10,eaveDark,cornice)
  pitchedRoof(-1.01,-.75,20.72,8.60,6)

  solidBalcBay(-7.55,6.60,3.55,5.25,1,{shortLeft:true})
  railBalcBay(-1.00,6.50,3.55,4.65,2,true)
  solidBalcBay(5.70,6.90,3.55,5.05,3,{ac:true})

  // 西山墙(-x)与背立面(-z)
  gableWall(-11.37,-1,-.75,4,3)
  backFacade(-1.01,20.72,-5.05,4,5)

  // 西南角一楼小蓝棚（f0实景照片中可见，控制在外扩1米以内）
  B(-9.92,5.21,0,3.94,1.62,.12,plinthCol,stone)
  for(let sx of [-11.80,-8.04])for(let sz of [4.48,5.94])B(sx,sz,.12,.12,.12,2.34,handRail)
  B(-11.84,5.21,.12,.10,1.46,2.30,wallRecess,stone)
  B(-9.92,4.83,2.62,4.04,.92,.14,shedBlue,roof)
  B(-9.92,5.61,2.46,4.04,.88,.14,tint(shedBlue,1.08),roof)
  B(-9.92,6.03,2.36,4.06,.12,.14,shedBlueEdge,cornice)
 })

 at(.482,-4.501,-.091,()=>{
  cover(0,-.15,4.4,9.0)
  B(0,-.15,0,4.24,8.80,.55,plinthCol,stone)
  B(0,-.15,.55,4.34,8.80,11.10,wallWhite,stone)
  // 较低平屋面与女儿墙压顶（顶高12.16，明显低于两翼15.186坡顶）
  B(0,-.15,11.65,4.20,8.64,.15,roofDark,roof)
  for(let s of duo){
   B(0,-.15+s*4.26,11.65,4.22,.28,.45,balcWhite,cornice)
   B(0,-.15+s*4.26,12.10,4.24,.32,.06,eaveDark,roof)
  }
  // 梯间正面(+z)单元门、雨棚与半层梯间窗列
  B(0,4.78,0,2.64,1.08,.22,plinthCol,stone)
  B(0,4.22,.22,2.16,.18,2.56,wallRecess,stone)
  B(0,4.28,.22,1.88,.22,2.40,doorGlass,curtain,.76)
  for(let s of duo)B(s*1.04,4.32,.22,.18,.28,2.62,balcWhite,cornice)
  B(0,4.32,2.62,2.26,.28,.22,balcWhite,cornice)
  B(0,4.82,2.84,3.10,1.22,.22,balcWhite,cornice)
  B(0,4.82,3.06,3.14,1.26,.06,eaveDark,roof)
  B(0,4.26,3.34,2.42,.10,8.16,wallRecess,stone)
  for(let k=0;k<3;k++){
   let wy=4.05+k*2.92
   B(0,4.34,wy,2.06,.18,1.72,winDark,sash,.66-k*.08)
   B(0,4.38,wy-.10,2.20,.26,.11,balcWhite,cornice)
  }
  // 梯间背面(-z)后门与半层窗
  B(0,-4.58,.12,1.52,.18,2.32,winDark,sash,.28)
  B(0,-4.78,2.48,2.14,.58,.18,balcWhite,cornice)
  for(let k=0;k<3;k++){
   let wy=4.05+k*2.92
   B(0,-4.60,wy,1.76,.18,1.64,winDark,sash,.52)
   B(0,-4.64,wy-.10,1.90,.24,.10,balcWhite,cornice)
  }
 })

 at(10.819,-3.539,-.091,()=>{
  cover(0,0,20.2,10.3)

  B(.905,-.775,0,18.31,8.55,.55,plinthCol,stone)
  B(.905,-.775,.55,18.31,8.55,coreTop-.55,wallWhite,stone)
  B(.905,-.775,coreTop,18.23,9.05,.10,eaveDark,cornice)
  pitchedRoof(.905,-.775,18.31,8.55,6)

  solidBalcBay(-4.45,7.00,3.50,5.10,6,null)
  railBalcBay(1.05,4.00,3.50,4.55,7,false)
  solidBalcBay(6.35,6.60,3.50,5.35,8,{eastReturn:true})

  // 东山墙(+x)与背立面(-z)
  gableWall(10.06,1,-.775,9,2)
  backFacade(.905,18.31,-5.05,3,10)
 })
}

// 东吴桥东坡边的两栋错位楼翼。西侧深色通高端窗只占南端的一条，非整面山墙。
function canalThirteen(){
 const wallC=0xecf0ec,base=0x9a9a95,plate=0xd6dcd9,edge=0x4f5658
 const glass=0x3b545d,y=15.841,F=3.121
 function shell(x,z,w,d,west){
  at(x,z,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w+.064,d+.142,.394,base,stone)
   B(0,0,.393,w,d,y-.392,wallC,west?stone:wall)
   B(0,0,y-.263,w+(west?.83:1.44),d+(west?.91:1.361),.279,0xc1c4be,cornice)
   B(0,0,y,w+.87,d+.944,.289,edge,roof)
   B(0,0,y+.287,w+.24,d+.22,.052,0x847e77,roof)
   for(let k of duo){
    B(0,k*(d/2+.274),y+.223,w+.73,.298,.252,0x585957,roof)
    B(k*(w/2+.251),0,y+.241,.312,d+.593,.243,0x565856,roof)
   }
   const bays=west?10:6,p=(w-.412)/bays
   at(0,d*.5,0,()=>{
    for(let j=0;j<5;j++){
     const bottom=F*j
     for(let i=0;i<bays;i++){
      if(!west&&i<2)continue
      let x=(i+.5-bays*.5)*p,piers=west&&i>6
      if(west&&!j&&i===bays-2){
       B(x,.15,.16,p*1.31,.433,2.535,0x2c404a,15,.37)
       B(x,.913,2.712,p*2.573,2.256,.222,plate,cornice)
       B(x,.674,0,p*1.938,1.457,.224,0xc3b7aa,stone)
       continue
      }
      let lit=((i*7+j*31+5)%17)/17
      B(x,.039,bottom+(piers?.47:1.061),p*(piers?.639:.631),.162,piers?2.056:1.654,lit>.417?glass:0x476771,piers?28:27,lit)
      B(x,.121,bottom+(piers?.411:.966),p*.711,.317,.113,plate,6)
      if(!piers&&j&&i>0&&(!west||(i+j*5)%8!==3)){
       B(x+.49,.325,bottom+.42,.702,.571,.528,0xd8d7ce,19)
       B(x+.493,.351,bottom+.346,.781,.678,.087,0x727473)
      }
     }
     if(west&&j)B(w*.327,.192,bottom+.071,w*.365,.507,.163,plate,6)
    }
    if(west)for(let i=bays-3;i<=bays;i++){
     let x=(i-bays/2)*p
     B(x,.256,2.983,.232,.599,y-3.179,wallC,stone)
    }
    if(west)B(w*.335,.754,2.789,w*.341,1.609,.246,wallC,6)
    for(let i of [1,3,6])if(i<bays)B((i-bays/2)*p,.179,.351,.116,.211,y-.578,0xc1c3bd)
   })
   // 引桥上的连续近景：东段从街边往内共六开间，前三扇配外机，
   // 第五扇窄，第六扇在半层休息平台。转角处一对横窗面向西段树冠。
   at(0,-d*.5,PI,()=>{
    if(west){
     for(let i=3;i<bays;i++){
      const q=(i+.5-bays*.5)*p
      for(let j=0;j<5;j++){
       B(q,.061,1.076+j*F,1.159,.167,1.528,glass,28,((i+j*6)%17)/17)
       B(q,.138,.983+j*F,1.313,.21,.111,0xc9ccc7,6)
      }
     }
     B(.166,.162,.197,.127,.148,15.49,0xb5bbb8,6)
     return
    }
    const outline=0x464b4a
    for(let i=0;i<6;i++){
     let x=[-5.131,-3.073,-1.061,1.052,2.861,4.882][i]
     let w=[1.199,1.186,1.171,1.095,.781,1.61][i]
     for(let j=0;j<5;j++){
      let y=j*F+(i===5?.319:.988),height=i===5?.979:1.691
      B(x,.047,y,w,.135,height,outline,6)
      B(x,.132,y+.057,w-.097,.071,height-.107,i<3?0x4e4e57:0x3e484a,curtain,((i*11+j*13+3)%19)/19)
      B(x,.19,y+.035,.054,.049,height-.082,outline)
      B(x,.18,y+height*.704,w-.052,.053,.054,outline)
      B(x,.141,y-.068,w+.102,.206,.093,0xb7b8b3,6)
      if(j&&i<3){
       let u=x-.83
       B(u,.323,y+.139,.591,.519,.451,0xc6c6bb,19)
       B(u,.32,y+.043,.643,.591,.081,0x686862)
       overheadBar(u-.186,.087,y-.254,u-.186,.519,y+.038,.058,0x4c5150)
      }
     }
    }
    for(let j=1;j<5;j++){
     B(-3.268,.252,j*F+1.053,5.982,.077,.059,0x676762)
     B(-3.272,.217,j*F+1.131,5.977,.081,.053,0x747066)
    }
    for(let [x,sz] of [[-6.063,.093],[-.078,.089],[6.074,.141]])B(x,.102,.256,sz,.137,y-.41,0xabb2ae,6)
    // 浅墙上的藤沿窗间空隙往上爬，西端较密。
    for(let k=0;k<5;k++){
     let root=[-5.968,-2.128,-.154,3.689,5.921][k]
     for(let i=0;i<(k===2?12:k===0?11:k===3?8:6);i++){
      let a=root+.131*sin(i*2+k),b=root+.131*sin((i+1)*2+k)
      let y=.244+i*1.061
      overheadBar(a,.212,y,b,.216,y+1.066,.047,0x6d6044)
      if(i%3===1)continue
      const s=(i+k)%2?1:-1
      overheadBar(a,.218,y+.233,a+s*.353,.221,y+.572,.042,0x706547)
      for(let j=0;j<3;j++)B(a+s*(.173+j*.124),.251,y+.439+j*.087,.16,.094,.139,j===1?0x55703e:0x6f844a,2)
     }
    }
   })
   if(!west)at(-w*.5,-.236,-H,()=>{
    for(let j=0;j<5;j++){
     const t=.787+F*j
     for(let k of duo){
      B(k*1.381,.039,t,2.144,.167,1.858,0x465255,15,((j*13+k+9)%16)/16)
      B(k*1.381,.135,t+1.288,2.167,.092,.102,0xc9cbca,6)
      for(let o of duo)B(k*1.381+o*.37,.135,t,.067,.066,1.808,0x4a504f)
     }
     B(0,.107,t-.095,4.994,.222,.121,0x9f9f96,6)
    }
   })
   // 西1门旁，东侧山墙每层两扇窄窗，向门内望能看到西翼端部的一对小高窗。
   at(w*.5,0,H,()=>{
    if(west){
     B(0,.063,.277,d-.022,.192,y-.466,0xecebe4,wall)
     for(let j=0;j<5;j++)for(let s of duo){
      const q=s*1.047,v=1.826+F*j
      B(q,.199,v,1.271,.117,.767,0x49545b,15,.063+(j%3)*.152)
      B(q,.233,v-.073,1.374,.201,.093,0xd3d4cf,6)
     }
     for(let q of [-2.221,-.038,2.095])B(q,.193,.215,.098,.121,y-.241,0xcacbcc,6)
     return
    }
    const span=d*.218,frame=0x555453,alu=0xa8a6a1
    B(0,.027,0,d+.018,.161,.657,0x999890,stone)
    for(let j=0;j<5;j++){
     const b=.857+j*F
     for(let k of duo){
      let x=k*span
      B(x,.08,b,1.244,.161,1.925,frame,6)
      B(x,.157,b+.078,1.116,.089,1.771,j<3?0x404b51:0x645e63,curtain,.116+((3*j+k+5)%7)*.103)
      B(x,.214,b+.078,.062,.047,1.76,frame)
      B(x,.218,b+1.464,1.142,.058,.069,frame)
      B(x,.228,b+.126,1.136,.047,1.323,alu,52)
      if(j<3)B(x,.241,b+.13,1.163,.071,.073,frame)
     }
     for(let t of [b-.073,b+1.916])B(0,.152,t,span*2+1.382,.245,.097,0x918f87,6)
    }
    for(let k of duo){
     B(k*(d*.5-.129),.092,.236,.133,.177,y-.344,0xbabeb8,6)
     B(k*(d*.5-.189),.138,y-.436,.267,.318,.198,0xa7a7a2,6)
    }
    // 冬季街景里留下的老藤集中在墙脚和下两层，避开高处的窗框。
    for(let i=0;i<3;i++){
     let n=5+i,x=-1.733+i*1.545
     for(let j=0;j<n;j++){
      const y=.231+j*.923,a=x+.207*sin(2.295*j+i*1.253),b=x+.207*sin(2.295*(j+1)+i*1.253)
      overheadBar(a,.298,y,b,.299,y+.924,.063,0x675f45)
      if((j+i)%2===0)continue
      let q=j%2?.623:-.634
      overheadBar(a,.3,y,a+q,.301,y+.357,.042,0x685943)
      for(let r=0;r<3;r++)B(a+q*.73+r*.094,.315,y+.225+.119*r,.178,.086,.167,r?0x60723c:0x627d46,2)
     }
    }
   })
   if(!west)return
   const dir=-1
   at(dir*w*.5,0,dir*H,()=>{
    for(let j=0;j<5;j++){
     B(.318*d,.074,1+j*F,1.028,.203,2.088,glass,28,(j*.43)%1)
     if(j)B(0,.043,j*F+.181,d,.139,.107,plate,6)
    }
    B(-d*.423,.158,.253,.133,.165,y-.42,0xc0c7c6)
   })
  })
 }
 shell(-4.086,1.944,18.279,5.11,true)
 shell(6.826,-3.593,12.464,6.067,false)
 B(2.857,-.616,0,4.161,.633,y-.107,plate,stone)
 for(let i=0;i<3;i++){
  B(5.396+i*1.071,-3.775,y+.343,.978,1.232,1.176,0xb7bab6,19)
  B(5.394+i*1.071,-3.775,y+1.514,1.006,1.295,.095,0x5e605b,6)
 }
 B(2.971,-4.69,y+.333,1.089,1.152,.682,0xdddfd6,19)
 for(let j=0;j<3;j++)B(-8.766+4.287*j,2.34,y+.325,.367,.421,.196,0x595953)
}

// 东11短翼在河岸一边。航拍能同时看到三道屋面及其间的两扇门。
// 近景中首层后来换成小高窗，二层五扇宽窗下的金属挑杆仍保留。
function canalEleven(){
 const base=0xeeeede,stoneC=0x939692,strip=0x405565,trim=0x4a5153,iv=0xf1f2ee
 const a=-14.22,b=-8.913,c=.628,d=14.225,zm=1.872,dep=9.317,low=7.021,mid=9.935,top=12.836
 function coping(x,z,w,d,h,deck,open=false){
  B(x,z,h-.211,w+.287,d+.329,.202,0xd8d8d1,cornice)
  B(x,z,h-.024,w+.312,d+.352,.141,trim,6)
  B(x,z,h+.117,w-.124,d-.163,.096,deck,roofFelt)
  for(let k of duo){
   B(x,z+k*(d*.5-.075),h+.122,w,.151,.531,iv,stone)
   B(x,z+k*(d*.5-.075),h+.649,w+.062,.199,.082,trim,6)
   if(k>0&&open)continue
   B(x+k*(w*.5-.071),z,h+.123,.141,d-.256,.503,iv,stone)
   B(x+k*(w*.5-.071),z,h+.644,.182,d-.242,.082,trim,6)
  }
 }
 function pane(x,off,y,w,h,lit){
  B(x,off,y,w,.131,h,strip,27,lit)
  B(x,off+.016,y-.097,w+.088,.237,.103,0xb9bcb8,6)
 }
 // 西端上下层错开，北侧只开一扇边窗。上口包深灰薄檐。
 const wx=(a+b)/2,w=b-a,wz=-.571,dw=12.233
 cover(wx,wz,w,dw)
 B(wx+.245,wz,0,w-.317,dw+.128,.381,stoneC,stone)
 B(wx+.235,wz,.368,w-.47,dw,3.077,iv,stone)
 B(wx,wz,3.443,w,dw,low-3.442,iv,stone)
 B(wx,wz,3.337,w+.093,dw+.077,.119,0xd6d8d3,6)
 coping(wx,wz,w,dw,low,0xc4c1b8,true)
 B(b-.072,-4.295,low+.214,.151,4.71,.479,iv,stone)
 B(b-.066,-4.295,low+.69,.213,4.747,.086,trim,6)
 at(a,wz,-H,()=>{
  const step=2.357
  for(let i=-2;i<=2;i++){
   const x=step*i
   pane(x,.037,4.313,1.866,1.86,[.886,.177,.655,.278,.811][i+2])
   B(x,.143,4.369,1.875,.049,1.745,trim,52)
   for(let s of duo)B(x+.743*s,.261,4.072,.063,.676,.073,trim)
   if(i>=-1&&i<=1)B(x+.622,.324,4.352,.514,.426,.52,0xd2d2c9,condenser)
  }
  B(0,.542,4.067,11.676,.093,.078,trim)
  for(let j=0;j<7;j++)pane(-5.439+j*1.162,-.408,2.469,.557,.478,.191+.092*(j%3))
  B(-1.746,-.365,1.854,8.208,.136,.076,0xcacac3)
  for(let [x,w] of [[3.261,1.16],[5.029,1.515]]){
   B(x,-.401,.179,w,.201,2.607,0x324751,27,.631)
   B(x,-.284,.194,w,.05,2.544,trim,52)
   B(x,-.231,.079,w+.263,.511,.157,0xb8b6aa,stone)
   B(x,-.159,2.736,w+.086,.669,.096,0xc1c7c3,6)
  }
  for(let x of [-3.542,4.065]){
   B(x,.129,3.328,.101,.162,3.706,0x626659)
   B(x,-.158,3.268,.103,.674,.119,0x626659)
   B(x,-.359,.024,.116,.133,3.342,0x79807b)
  }
 })
 at(wx,-6.687,PI,()=>{
  pane(1.821,.048,4.185,.709,1.95,.614)
  B(0,.083,3.111,w+.041,.171,.118,0xbfbfb5,6)
 })
 at(b,-4.384,H,()=>pane(.029,.05,4.126,1.686,1.834,.463))
 // 面向一、二级露台的门和天沟。步长按窗间距折算，后侧窗列只取概形。
 function stage(start,end,h,last){
  const x=(start+end)/2,w=end-start,y=last?mid:low
  cover(x,zm,w,dep)
  B(x,zm,0,w,dep+.14,.411,stoneC,stone)
  B(x,zm,.403,w,dep,h-.401,iv,last?wall:stone)
  coping(x,zm,w,dep,h,last?0x4a4c50:0xc5c1b8,!last)
  at(start,zm,-H,()=>{
   B(.026,.078,y+.194,.657,.158,2.067,0x344553,28,.336)
   B(.021,.136,y+2.235,.898,.324,.115,trim,6)
   B(2.919,.08,y+.157,.084,.164,h-y-.079,0x8b908b)
   for(let i=-1;i<=1;i++)B(1.819*i,.104,h+.061,.071,.124,.592,0x727776)
  })
  at(x,zm-dep*.5,PI,()=>{
   const n=last?5:4,p=(w-.325)/n
   for(let f=1;f<(last?4:3);f++)for(let i=0;i<n;i++){
    const u=(i+.5-n/2)*p,yy=1.148+f*2.974
    pane(u,.044,yy,p*(last?.56:.498),1.458,.116+.074*((i*3+f*2)%11))
    if(!(i%3===2&&f===1))B(u+.324,.249,yy-.599,.744,.465,.48,0xd2d5cf,condenser)
   }
   B(0,.13,h-1.007,w-.173,.261,.152,0xc1c2bd,6)
  })
 }
 stage(b,c,mid,false)
 stage(c,d,top,true)
 for(let [x0,x1,h,n,f] of [[a,b,low,2,2],[b,c,mid,3,3],[c,d,top,4,4]]){
  at((x0+x1)*.5,x0===a?5.547:zm+dep*.5,0,()=>{
   // 莫邪路向西北望，最东一段的南墙只有三排窗，下面是一整段白墙。
   if(x0===c){
    const frame=0xe4e4d9,alu=0xbabbb4,face=0xf1eee3
    B(0,.103,0,13.738,.317,2.653,0xd2d0c5,stone)
    B(0,.135,0,13.77,.401,.273,0x8b8980,stone)
    B(0,.102,2.661,13.711,.443,.163,0xa09d93,6)
    B(-4.866,.167,2.805,3.667,.375,10.13,face,stone)
    B(-3.157,.357,2.717,.271,.478,10.229,0xe4e1d7,stone)
    B(-4.866,.259,12.758,4.006,.967,.208,0xd8d7ce,6)
    B(1.037,.231,12.666,8.744,.619,.187,0xe4e3d8,6)
    B(4.781,.181,2.749,.156,.292,9.941,0xc6c8c2)
    for(let k=0;k<3;k++)for(let j=0;j<7;j++){
     let x=[-5.997,-4.329,-2.127,-.375,1.401,3.227,5.654][j],y=3.703+k*3.022,z=j<2?.374:.081
     if(k===2&&j===6)continue
     const w=j<2?.97:1.214
     B(x,z,y,w+.137,.146,1.745,frame,6)
     B(x,z+.073,y+.074,w,.105,1.587,0x53616a,curtain,((j*3+2*k+5)%17)/17)
     B(x,z+.151,y+1.301,w,.049,.058,alu)
     B(x,z+.149,y+.074,.061,.052,1.235,alu)
     B(x,z+.134,y-.082,w+.176,.369,.108,0xd3cfc1,6)
     if(!k){
      B(x,z+.181,y+.029,w+.044,.064,1.611,0x66635c,52)
      B(x,z+.246,y+.932,w+.074,.067,.061,0x77766e)
     }
     if(j!==1&&!(j===0&&!k)){
      const u=x-(j<2?.566:.688)
      B(u,z+.341,y+.126,.612,.407,.496,0xd3d2c9,condenser)
      B(u,z+.364,y+.068,.693,.474,.068,0x807e76)
      B(u+.222,z+.248,y-.262,.049,.051,.324,0xa4967e)
     }
    }
    for(let j=0;j<3;j++)B(-2.333+j*.738,.196,top+.18,.674,.713,.727,0xbabbb6,condenser)
    return
   }
   const w=x1-x0,p=(w-.32)/n
   for(let i=0;i<n;i++)for(let j=0;j<f;j++){
    let x=(i+.5-n/2)*p,y=1.066+3.036*j
    pane(x,.057,y,p*.642,1.757,.078+.103*((i+3*j)%9))
   }
   B(w*.5-.167,.093,.064,.123,.133,h-.129,0x9b9d99)
  })
 }
 at(d,zm,H,()=>{
  // 临街山墙的中央是上下两扇窄窗。围墙与墙脚能看到一条爬藤。
  B(0,.057,.101,dep,.182,2.598,0xd8d6cb,wall)
  B(0,.119,2.667,dep+.166,.271,.163,0xa8a499,6)
  for(let k=0;k<2;k++){
   const y=3.792+3.082*k
   B(.055,.074,y,1.239,.147,1.852,0xe9e8dd,6)
   B(.055,.162,y+.079,1.077,.069,1.671,0x5d6c72,curtain,k?.55:.33)
   B(.055,.219,y+1.321,1.118,.047,.074,0xbabcb7)
   B(.055,.221,y+.086,.071,.047,1.241,0xbabcb7)
   B(.055,.203,y-.094,1.307,.297,.115,0xbbb8ae,6)
  }
  for(let side of duo)B(side*4.413,.158,.067,.138,.139,12.468,0xbab9af)
  for(let k=0;k<10;k++){
   let q=-4.481+.897*k
   overheadBar(q,.269,2.727+.243*sin(k),q+.902,.276,2.727+.243*sin(k+1),.051,0x7d705e)
   if(k%2===0){
    let h=2.278+.381*cos(k)
    overheadBar(q,.275,2.727+.243*sin(k),q+.163,.272,h,.032,0x857562)
    overheadBar(q+.163,.272,h,q+.518,.271,h+.141,.029,0x8a7661)
    for(let i=0;i<3;i++)B(q+.119+i*.104,.281,h+.161*i,.115,.064,.107,i===0?0x76804c:0x5c6949,2)
   }
  }
  for(let j=0;j<6;j++)overheadBar(4.079+.182*sin(j),.263,2.731+j*1.165,4.079+.182*sin(j+1),.27,3.897+j*1.165,.069,0x69614b)
 })
 for(let [x,z] of [[-7.939,.649],[-7.951,2.427],[-7.995,3.579],[-6.246,-.621],[-3.723,-.664],[-4.469,4.867],[-2.721,4.776]]){
  B(x,z,mid+.191,.319,.286,.062,0x6f6c68)
 }
 for(let j=0;j<3;j++)B(-9.341,3.555+j*.574,low+.188,.653,.432,.593,0xaeaead,condenser)
 B(d-.853,zm,top+.219,1.096,dep-.85,.102,0xbdb5ad,roofFelt)
 B(c+6.227,zm,top+.202,.146,dep-.405,.106,0xbcb6b1)
 B(c+6.238,zm-.175,top+.21,11.962,.141,.13,0xc7c1b3)
 // 北边两座配房。从桥上能看见其中一段是窄灰双坡顶。
 for(let [cx,cz,len,d] of [[-.257,-5.279,9.777,2.812],[11.108,-5.615,5.898,3.745]]){
  at(cx,cz,0,()=>{
   cover(0,0,len,d)
   B(0,0,0,len,d,3.738,base,stone)
   at(0,-d*.5,PI,()=>lineOf(len>8?4:2,len-.168,(x,p,j)=>{
    B(x,.073,j?1.234:.173,p*.724,.208,j?1.686:2.731,strip,27,.256+.17*j)
   }))
   at(-len*.5,0,-H,()=>B(0,.071,.839,d*.647,.174,2.21,strip,15,.471))
   for(let i=0;i<4;i++){
    B(0,0,3.736+i*.256,len,d*(1-i*.24),.26,base,stone)
    for(let s of duo)B(0,s*(d*.5*(1-i*.244)-.113),3.812+i*.256,len+.472,d*.166+.336,.264,0x68696a,pantile)
   }
   B(0,0,4.786,len+.556,.664,.183,0x464b50,5)
  })
 }
}

// 桥头北起三间用灰绿色面砖，窗顶留窄横气窗，两块灰檐挑出墙外。
// 旧店名不复刻，2024 年校方航拍里白墙与灰檐已经重新粉刷。
function eastMoYeTraining(j,p){
 const stoneC=0xb4b9b0,white=0xe4e3d6,edge=0x6a7266,glass=0x354850
 if(j<3){
  B(0,-.222,.013,p+.019,.693,3.618,stoneC,stone)
  B(0,.063,3.318,p+.013,.185,.439,stoneC,stone)
  for(let k of duo){
   B(k*(p*.5-.082),.145,3.597,.277,.337,j?2.839:2.728,stoneC,stone)
   B(k*(p*.5-.082),.041,6.272,.196,.317,.784,white,wall)
  }
  const w=p-.504
  B(0,.064,3.727,w,.121,1.998,glass,15,.41)
  B(0,.076,5.866,w,.138,.464,0x546164,15,.12)
  B(0,.202,5.708,w+.206,.427,.159,edge,6)
  B(0,.135,3.709,.077,.072,2.583,edge,6)
  if(j>0){
   B(0,.571,6.426,p-.077,1.473,.211,0xc7c5b9,6)
   B(0,1.261,6.598,p-.111,.149,.097,0x9c9d94,6)
   for(let k of duo)B(k*(p*.5-.089),.396,6.324,.186,.756,.748,0xd4d3c9,stone)
   B(0,.127,.019,w-.141,.129,2.872,0x343e43,15,.233)
   B(0,.227,.014,.066,.079,2.781,0x626661,6)
   B(0,.234,2.317,w-.243,.086,.075,0x7b7770,6)
   B(0,.456,.009,w+.046,.797,.144,0xb8b1a0,stone)
   if(j===1){
    for(let k of duo){
     B(k*.948,.269,.144,.891,.187,2.083,edge,52)
     for(let r of [.18,.444,1.155,1.917,2.198])B(k*.948,.266,r,.913,.167,.076,0x858378)
    }
   }else{
    for(let k of duo)B(k*.094,.258,.951,.046,.064,.391,0xb2a99e)
   }
  }else{
   B(0,.159,3.691,2.976,.087,.081,white,6)
   B(0,.159,4.718,2.976,.087,.081,white,6)
   B(0,.256,.022,w,.122,2.493,0xc7b996,6)
   for(let k=0;k<14;k++)B(0,.348,.134+k*.162,w,.081,.045,0xd8cdb4)
   for(let k=0;k<6;k++)B((k-2.5)*(w+.071)/6,.469,2.292+k*.073,(w+.071)/6+.004,.644,.159,0xc4b995,6)
   B(w*.5,.477,.016,.113,.146,2.933,0x694d41,6)
  }
 }else{
  const w=p-.296
  B(0,.067,3.96,w,.152,2.345,glass,15,.439)
  B(0,.139,3.926,w+.106,.171,.128,white,6)
  B(0,.136,5.892,w+.148,.157,.092,white,6)
  B(0,.152,3.938,.079,.113,2.347,white,6)
  B(0,.555,6.453,w+.181,1.396,.227,0xd2d0c4,6)
  for(let k of duo)B(w*.506*k,.219,3.511,.169,.627,3.477,0xdbdace,stone)
  if(j===3){
   // 梁下按地图保留通道，用两边退开的栅门收边。
   for(let k of duo)B(k*(p*.5-.22),-.064,0,.289,.427,3.38,0x9a978d,52)
   B(0,.011,3.176,p,.261,.233,0xdfd8c6,6)

  }
 }
}

// 东吴桥下。2019、2020 两次街景都拍到西边白柱铁栏和靠街一排单车。
// 漫游仍能从桥下走到对街，通道宽度按现有步行网留出。
function eastMoYeUnderpass(){
 const old=seed,ash=0xb3ae9f,iron=0x374748
 reserve(246.706,65.336,8.88,21.107,-.078)
 reserve(263.09,70.432,8.291,19.119,-.056)
 function railing(x,z,u,v,n,tall){
  let L=hypot(x-u,z-v),a=atan2(z-v,u-x)
  at((u+x)*.5,(v+z)*.5,a,()=>{
   const h=tall?2.04:1.035
   B(0,0,.038,L,.119,h,iron,52)
   B(0,0,.166,L,.161,.089,iron,6)
   B(0,0,h-.116,L,.157,.089,iron,6)
   if(tall)B(0,0,h-.311,L,.088,.068,iron,6)
   for(let j=0;j<=n;j++){
    let q=L*(j/n-.5)
    if(!tall){B(q,0,.014,.122,.123,h+.06,0x586957);continue}
    B(q,0,0,.418,.431,2.014,0xdfdbcf,wall)
    B(q,0,1.993,.517,.525,.109,0x99988c,6)
    B(q,0,2.087,.397,.403,.126,0xb8b4ae,6)
   }
  })
 }
 rect(247.987,65.029,5.362,22.733,'#b9b3a7',-.075,.144)
 rect(249.664,55.16,5.595,12.189,'#bbb4a9',-.332,.188)
 rect(261.663,71.376,3.211,12.32,'#c5beae',-.057,.13)
 railing(245.221,69.964,246.338,57.199,3,true)
 at(245.176,69.982,.011,()=>{
  B(0,.218,.974,.418,.061,.711,0xc59248,6)
  B(0,.263,1.412,.357,.037,.147,0xf2dcaf)
 })
 // 成组停放，外侧留出桥下人行道。
 const colors=[0x41494e,0x773f35,0x2c5670,0x759496,0xaebcb6,0x514843]
 for(let j=0;j<11;j++){
  let z=68.409-j*1.255,x=246.879+j*.107
  parkedCycle(x,z,.173+.255*cos(j*2.071),colors[(j+1)%6],j<5||j>8)
 }
 parkedCycle(245.918,80.037,-1.519,0x823937,true)
 // 双格回收箱靠近双挑灯。
 at(247.549,78.601,H-.052,()=>{
  for(let k of duo){
   B(k*.268,0,.033,.514,.421,.858,0x414442,6)
   B(k*.268,.215,.064,.443,.088,.661,k>0?0x6b5141:0x915539,6)
   B(k*.268,.251,.588,.181,.052,.103,0xbbad99)
   B(k*.268,.207,.831,.527,.521,.102,0x6c7471,6)
  }
  B(0,.032,.023,.082,.49,.951,0xc8ccbc,6)
 })
 // 小棚嵌在楼北侧，圆圈、窄窗和向后退的门洞见桥下近景。
 at(264.7,71.869,-H-.055,()=>{
  const w=3.074
  cover(0,0,w,4.312)
  B(0,0,0,w,4.074,2.336,0xdad8c9,6)
  B(0,0,.014,w+.044,4.116,.199,0x999688,stone)
  B(0,.026,2.316,w+.127,4.438,.151,0x535951,6)
  for(let k=-4;k<=4;k++)B(0,k*.492,2.461+k*.047,w+.103,.519,.106,0x666860,roof)
  B(-.688,2.055,.087,.996,.121,1.899,0x454949,6)
  B(-.347,2.135,.089,.243,.085,1.864,0xa4a494,6)
  B(.81,2.059,1.061,.781,.137,.81,0x8d8055,15,.333)
  B(.81,2.142,.995,.832,.144,.087,0xbab6aa,6)
  for(let i=0;i<10;i++){
   let a=TAU*i/10,b=TAU*(i+1)/10
   overheadBar(.091+cos(a)*.277,2.201,1.841+sin(a)*.277,.091+cos(b)*.277,2.201,1.841+sin(b)*.277,.073,0x3c3e3e)
  }
  for(let k=0;k<4;k++)B(-.226,.255+k*.51,2.391,.103,.213,.126,0x404848)
 })
 // 引桥北侧沿路弯折的深绿矮栏与绿篱。
 railing(263.934,61.773,264.857,54.373,5,false)
 railing(264.857,54.373,269.751,45.279,4,false)
 for(let j=0;j<=4;j++){
  let u=j/4,x=265.288+u*1.134,z=61.721-7.365*u
  bush(x,z,1.733+.324*cos(j),0x557e44)
 }
 for(let [x,z,h,t] of [[266.412,58.944,8.441,.458],[267.346,52.994,9.331,.362],[270.893,48.869,9.821,.591],[242.239,54.861,10.947,.381],[247.832,49.446,9.884,.214]]){
  tree(x,z,h,t,{crown:.832})
  B(x,z,.014,.662,.663,1.039,0xcfcfba,6)
 }
 // 桥侧绿冠遮住西翼下层窗，东面窗前是较矮的树。
 for(let [x,z,h] of [[217.052,81.271,9.384],[220.429,81.153,10.182],[224.747,80.869,10.272],[227.084,80.456,8.872],[239.512,78.467,6.129]])tree(x,z,h,.327,{crown:.826})
 for(let j=0;j<4;j++)bush(232.836+j*1.913,77.711+j*.187,1.152,0x577846)
 seed=old
}

// 东吴桥南的斑马线连接两座门。路西门房独立，路东则从白楼底层的两根圆柱之间穿过。
// 2020 年街景里两扇铁门合拢，游戏中向院内打开，留下步行入口。
function eastMoYeGateway(){
 const old=seed,angle=H-.056,ash=0x8e908b,light=0xe7e5db,glass=0x344a52,metal=0x394041
 reserve(245.057,89.614,8.263,28.736,-.056)
 reserve(263.827,97.83,11.057,13.686,-.056)
 for(let [x,z,w,d] of [[245.792,85.838,5.39,20.531],[245.887,97.64,5.681,9.657],[260.652,87.311,3.299,20.741],[262.482,97.971,9.036,7.878]])rect(x,z,w,d,'#c1bbad',-.056)
 function leaf(side,x,z,w,a,solid){
  at(x*side,z,-a*side,()=>{
   let c=solid?0x333637:0x787a73
   soft(0,0,w,.148,0,.545)
   if(solid)B(0,0,.086,w,.117,1.243,c,6)
   for(let k of duo)B(k*(w*.5-.056),0,.071,.109,.15,2.682,c,6)
   const n=solid?10:12,p=w/n,b=solid?1.269:.128
   for(let j=1;j<n;j++){
    let q=(j-n*.5)*p,t=(j%2?.117:0)+2.619
    B(q,0,b,.058,.091,t-b,c,6)
    if(!solid)B(q,0,t-.023,.097,.115,.11,0x999e96,6)
   }
   for(let y of solid?[.048,1.274,2.457]:[.085,.398,1.189,1.339,2.465])B(0,0,y,w,.126,.082,c,6)
   B(side*(-w*.5+.172),.104,1.043,.052,.097,.412,0x948c72,6)
   for(let k of duo)B(k*(w*.5-.223),0,.021,.153,.148,.131,0x313b40)
  })
 }
 function bed(x,z,w,d,angle,c,planted=true){
  at(x,z,angle,()=>{
   soft(0,0,w,d,0,.751)
   B(0,0,0,w,d,.372,c,stone)
   B(0,0,.359,w+.045,d+.045,.101,tint(c,1.182),6)
   B(0,0,.454,w-.192,d-.214,.043,0x7f674d)
   let n=round(w/.732)
   for(let i=0;i<n;i++){
    let u=(i+.5-n*.5)*(w-.373)/n,h=planted?.48+.183*cos(i*5.473):.174
    B(u,0,.449,(w-.404)/n+.039,d-.309,h,i%2?0x64843c:0x61793f,2)
    if(planted)B(u-.094,.038,.439+h,(w-.641)/n-.036,d-.688,.327,i%2?0x7f9548:0x748e42,2)
   }
  })
 }
 at(244.647,98.047,angle,()=>{
  for(let k of duo){
   let u=k*3.072
   B(u,0,.023,.637,.682,3.728,0x713d33,stone)
   B(u,0,.003,.677,.719,.613,0x543830,stone)
   B(u,0,3.695,.723,.761,.171,0x67352b,6)
   for(let i=1;i<6;i++)B(u,0,.608+i*.521,.649,.697,.027,0x9b6b5b)
   for(let i of [.531,2.324])B(k*2.77,-.116,i,.194,.189,.138,metal)
   leaf(k,2.554,-1.327,2.75,1.427,false)
  }
  // 红褐石门柱南接实墙，到卷帘门处为止。
  B(-4.799,-.085,0,3.056,.37,2.366,0x773f35,stone)
  B(-4.806,-.085,2.344,3.108,.489,.131,0x603d35,6)
  B(-4.738,-.085,.012,2.851,.426,.344,0x69453b,stone)
  at(5.277,-1.103,0,()=>{
   cover(0,0,4.439,3.999)
   B(0,0,.012,4.428,3.993,.738,0xbbbcb2,wall)
   B(0,0,.749,4.396,3.961,2.527,light,wall)
   B(0,0,3.22,4.797,4.418,.172,0xeae6da,6)
   B(0,0,3.384,4.672,4.282,.108,ash,roofFelt)
   B(.047,0,3.46,4.32,3.957,.087,0x777974,roofFelt)
   function sash(u,z,w){
    B(u,z,.758,w,.134,1.691,metal,6)
    B(u,z+.071,.834,w-.141,.087,1.543,glass,curtain,.252)
    for(let s of duo)B(u+w*s*.177,z+.133,.831,.056,.052,1.572,metal)
    B(u,z+.133,2.087,w-.065,.064,.077,metal)
    B(u,z+.066,.695,w+.069,.236,.102,ash,6)
   }
   sash(-.374,2.009,3.53)
   at(.068,-2.011,PI,()=>sash(0,0,2.64))
   at(-2.214,.682,-H,()=>sash(0,0,2.531))
   B(-2.202,-1.259,.011,.184,1.273,2.461,metal,6)
   B(-2.293,-1.251,.067,.103,1.119,2.32,glass,15,.517)
   B(-2.359,-.843,.829,.076,.072,.588,0xc4c3b8,6)
   B(-1.866,.697,2.458,.922,2.787,.151,0x6d7671,6)
   B(-.412,1.934,2.458,3.767,.73,.151,0x697370,6)
   for(let j of [-1,1])B(j*1.443,-2.022,.213,.111,.095,2.954,0x9e9e95,6)
   B(-1.312,2.233,2.407,.338,.072,.094,0xffe5b4,bulb,.621)
   B(-2.154,1.922,.441,.151,.171,2.124,0x454d51)
  })
 })
 bed(245.109,102.523,2.901,1.783,angle,0x908c80,false)
 bed(246.137,92.349,4.249,1.694,angle,0x949185)
 tree(245.149,102.777,6.818,.316,{crown:.601})
 tree(245.963,91.469,4.532,.069,{crown:.798})
 // 实拍门房北侧是深色栏杆和间隔排列的白柱，一直延伸到桥下。
 at(245.054,82.823,H-.017,()=>{
  const L=15.508
  B(0,0,0,L,.314,.259,0x858780,stone)
  B(0,0,.253,L,.164,1.737,metal,52)
  for(let y of [.298,1.716,1.898])B(0,0,y,L,.098,.096,metal,6)
  for(let j=-2;j<=2;j++){
   let q=j*L/4
   B(q,0,0,.433,.449,2.041,light,wall)
   B(q,0,1.994,.491,.508,.142,0x8c8c85,6)
   B(q,0,2.124,.398,.407,.077,0xb3b4ab,6)
   if(j===0){
    B(q,.239,1.041,.409,.072,.748,0xa55a59,6)
    for(let k=0;k<3;k++)B(q,.279,1.195+k*.196,.299,.038,.082,0xe3d5cd)
   }
  }
 })
 for(let [x,z,h,t] of [[243.629,87.432,4.976,.387],[243.942,79.78,7.447,.254],[244.014,76.149,6.827,.413]])tree(x,z,h,t,{crown:z<83?.493:.72})
 for(let j=0;j<6;j++)bush(244.018,77.498+j*2.263,1.325+j%2*.219,0x597a46)
 at(247.034,93.607,angle,()=>{
  B(0,0,0,.214,.219,6.409,0x535450,6)
  B(0,0,.049,.356,.329,.866,0x464b49,6)
  B(-.207,0,6.297,.675,.173,.129,0x404a4a,6)
  B(-.448,.037,6.369,.398,.445,.237,0xb0aca0,6)
  B(-.449,.221,6.361,.339,.112,.129,0x484d4b)
 })
 // 马路东面的门廊，路侧两根圆柱，楼上白色立面中间是长窗，花坛夹住车道。
 at(263.663,97.831,-H-.056,()=>{
  const w=7.586,d=5.523
  soft(0,0,w,d,0,.886)
  B(0,0,3.47,w,d,3.684,light,stone)
  B(0,0,3.352,w+.067,d+.064,.143,0xdfdbcc,6)
  B(0,0,7.098,w+.064,d+.303,.185,0xedebde,6)
  B(0,0,7.261,w,d-.021,.131,0x8d8980,roofFelt)
  for(let s of duo){
   B(0,s*2.757,7.25,w,.222,.346,0xbbb6ae,6)
   B(0,s*2.786,6.412,w,.147,.126,0xc7c6bf,6)
   let x=s*3.021
   for(let j of [0,1]){
    B(x,2.362,0,j?.394:.744,j?.791:.434,3.416,light,wall)
    B(x,2.362,0,j?.491:.784,j?.823:.503,.236,ash,stone)
   }
   for(let a of [-.7854,.7854])B(x,2.362,.107,.728,.475,3.279,0xe9e7de,wall,0,a)
   B(s*2.283,-2.322,0,.528,.532,2.953,light,wall)
   B(s*2.283,-2.322,2.941,.582,.591,.203,ash,6)
   B(s*3.143,-2.322,.038,1.268,.156,1.176,metal,6)
   B(s*3.143,-2.322,1.208,1.265,.141,1.731,metal,52)
   leaf(s,2.036,-3.303,2.03,1.577,true)
   at(0,s*2.792,s===1?0:PI,()=>{
    B(0,0,4.379,3.806,.137,1.761,glass,15,.212)
    for(let k of [-1,-.5,.5,1])B(1.836*k,.071,4.369,.077,.114,1.78,light,6)
    B(0,.087,5.719,3.788,.101,.101,light,6)
    B(0,.081,4.257,3.928,.273,.122,0xcfcec6,6)
    for(let k of duo){
     B(k*2.736,.012,4.721,.954,.087,.912,0xccccc3,6)
     B(k*2.736,.067,4.792,.822,.065,.754,0xe5e4d8,stone)
    }
   })
   B(s*1.256,.758,3.291,1.433,.214,.076,0xfff6da,bulb,.381)
  }
  // 校方 2024 航拍中浅黄招牌已经撤下，仍能看清下方浅灰卷帘。
  B(-7.167,2.699,2.374,6.696,.364,1.166,0xe7e4d7,wall)
  B(-7.167,2.781,2.362,6.777,.364,.087,0xaaa99f,6)
  for(let v of [-8.602,-5.211]){
   B(v,2.376,.053,3.24,.169,2.306,0x9e9f96,6)
   for(let j=0;j<13;j++)B(v,2.506,.128+j*.177,3.19,.107,.053,0xc2bfb0)
  }
 })
 bed(261.233,92.916,3.354,2.063,-H-.056,0xaca392)
 bed(260.926,102.978,3.651,1.963,-H-.056,0x9b9284)
 tree(261.346,92.433,4.187,.343,{crown:.589})
 bush(261.464,102.884,1.562,0x758644)
 at(261.239,90.292,-H-.056,()=>{
  B(0,0,0,.339,.363,10.803,0xb6ab98,stone)
  for(let k of [6.266,7.872,10.248])B(0,0,k,.465,.459,.146,0x747369,6)
  B(0,0,9.091,.286,1.443,.149,0x89877d,6)
  for(let k of duo)B(0,k*.527,9.224,.211,.198,.267,0x486464,6)
 })
 seed=old
}

// 2020 年 3 月莫邪路公开街景。门面保留当时的配色与分间，不绘商标和联系方式。
function eastMoYeShops(){
 const old=seed,white=0xe9e7da,slateC=0x444a4c,stoneC=0x918f86,front=H-.056
 // 过街位置留空，按路缘折线把两侧人行道铺到店前。
 for(let [x,z,w,d] of [[246.34,111.647,3.782,22.03],[258.679,111.518,1.872,22.065],[258.672,136.178,4.22,16.957],[244.396,138.925,3.489,22.367],[243.857,153.404,2.644,7.277]]){
  rect(x,z,w,d,'#c0b9ae',-.055,.101)
  for(let k=0;k<6;k++)rect(x+.054*d*(.5-k/6),z-d*(.5-k/6),w,.064,'#aaa69e',-.055)
 }
 // 用街景能分辨的窄店面表达河侧三段房屋最东的一间，独立于宿舍标签。
 at(224.944,152.262,-.122,()=>at(8.602,0,H,()=>{
  cover(0,0,5.218,8.794)
  B(0,-.316,0,5.202,8.381,3.293,0xccc8b9,stone)
  B(0,0,3.21,5.347,8.952,.223,0xbcb8ab,6)
  B(0,0,3.43,5.27,8.862,.193,0x53565a,roofFelt)
  for(let s of duo){
   B(2.47*s,4.146,0,.231,.754,3.357,0x8b443d,stone)
   B(1.921*s,3.973,.146,.866,.207,2.229,0x41616a,15,.51)
   B(1.384*s,4.029,.018,.184,.291,2.451,0xb2b3ac)
  }
  B(0,3.997,.012,2.627,.201,2.459,0x29383f,curtain,.332)
  B(0,4.108,1.933,2.622,.131,.082,0xbbc0bc)
  B(-.945,4.28,.035,.709,.388,1.442,0x86aaa9,6)
  B(-.945,4.306,1.438,.723,.446,.227,0xe8e8dc,6)
  B(0,4.39,2.368,5.392,.357,1.347,0xb14337,6)
  B(0,4.419,3.709,5.445,.493,.086,0x873b32,6)
  B(0,4.417,2.323,5.463,.473,.101,0x743832,6)
  for(let s of duo)B(s*1.287,4.608,2.711,1.637,.056,.104,0xe5c9a3)
  // 不给低屋落牌楼号，红底与实景一样朝路。
  lettering(0,4.611,3.094,'电动车',3.132,.695,0xffefdf)
  for(let s of duo)B(s*.694,4.111,2.132,.474,.145,.083,0xffe7b1,bulb,.812)
 }))
 rect(241.878,153.191,8.334,6.966,'#b8b4aa',-.084,.218)
 rect(242.195,141.551,5.904,10.546,'#bcb7ad',-.056,.211)
 reserve(241.79,147.482,7.137,20.518,-.054)
 for(let j=0;j<5;j++)parkedCycle(242.091+.183*cos(j),140.121+j*1.17,-.31+.092*j,[0x4a626b,0x53524f,0x913f38,0x555d63,0x547073][j],j!==3)
 parkedCycle(239.382,155.744,.316,0x517071,true)
 // 红匾旁的矮栏，保留楼南面的小路。
 at(240.516,150.289,-.122,()=>{
  B(0,0,0,5.265,.287,.264,0x989487,stone)
  for(let j=-3;j<=3;j++)B(j*.849,0,.241,.088,.096,.673,0x7e8b86)
  B(0,0,.871,5.171,.118,.076,0xc1c6be,6)
  B(-1.258,4.798,0,.518,.594,1.03,0x4e747c)
  B(-1.258,4.785,1.022,.574,.66,.128,0x3c5056,6)
 })
 // 卷帘门的不同宽度和旧彩色梁。
 function roller(x,z,w,h,c=0x83827f){
  B(x,z,.014,w,.123,h,c,6)
  for(let k=0;k<14;k++)B(x,z+.082,(k+.5)*h/14,w-.039,.056,.047,tint(c,1.149))
  B(x,z+.082,.052,w,.123,.097,0x484c4d)
  for(let s of duo)B(x+s*(w*.5+.053),z+.054,.016,.107,.143,h+.081,0x676763)
 }
 function shopRow(x,z,w,d,n,low){
  reserve(x,z,w+.247,d+.414,front)
  rect(x,z,w+.427,d+1.344,'#aaa99e',front,.23)
  at(x,z,front,()=>{
   const h=low?4.95:5.469,p=w/n
   cover(0,0,w,d)
   B(0,-.171,0,w,d-.339,h,0xc7c5b9,stone)
   B(0,0,h-.067,w+.224,d+.144,.185,0x565852,6)
   B(0,0,h+.112,w+.056,d+.036,.106,0x6d6e68,roofFelt)
   const plane=d*.5
   for(let j=0;j<n;j++){
    let u=(j+.5-n*.5)*p,c=(low?[0x7b4a42,0x794d43,0x765048,0xac712c]:[0x8d672f,0xb38536,0x974236,0xb48b3c,0x75413b,0xb5913f])[j]
    B(u,plane-.106,0,p,.313,3.179,c,stone)
    roller(u,plane+.044,p-.46,2.569,j%2?0x77756f:0x88867f)
   }
   B(0,plane-.131,3.186,w,.366,low?1.017:1.373,low?0xb4b2a9:0x95443b,stone)
   for(let k of duo)B(0,plane+.086,low?3.699+.535*k:3.867+.695*k,w+.079,.13,.17,0x5c5952,6)
   B(0,plane-.123,h-.192,w+.095,.492,.263,0x464a45,6)
   if(low)B(w*.36,plane+.106,2.631,p+.217,.642,.601,0xb88737,6)
   for(let i=0;i<9;i++){
    let a=w*(i/9-.5),b=w*((i+1)/9-.5)
    overheadBar(a,plane+.159,h-.46+.251*sin(i),b,plane+.153,h-.46+.251*sin(i+1),.067,0x645641)
    if(i%2===1)overheadBar(a,plane+.143,h-.524,a+.511,plane+.193,h-1.007-.316*cos(i),.045,0x665e52)
   }
  })
 }
 shopRow(243.539,112.874,17.248,3.53,6,false)
 shopRow(242.91,132.586,8.474,2.839,4,true)
 // 东侧是图文店和带暖黄、深灰横匾的小店，北接大玻璃窗的二层楼。
 reserve(262.351,133.742,11.638,8.548,-H-.056)
 rect(262.528,133.73,12.497,9.379,'#c7c0b0',-H-.056,.123)
 at(263.365,133.527,-H-.056,()=>{
  const w=11.281,p=w/3
  cover(0,0,w,7.323)
  B(0,-.316,0,w,6.693,3.387,0xd6cfc0,stone)
  B(0,-.083,3.318,w+.288,7.414,.148,0x7a776b,6)
  B(0,-.083,3.456,w+.25,7.362,.123,0x939187,roofFelt)
  for(let j=0;j<3;j++){
   const x=p*(j-1),c=[0xcda075,0xe4ab37,0x565953][j]
   B(x,3.439,2.446,p-.025,.591,1.107,c,6)
   B(x,3.743,2.385,p-.024,.442,.117,tint(c,1.089),6)
   if(j<2)roller(x,3.114,p-.37,2.397,j?0xa9a9a1:0x6a706c)
   else{
    B(x,3.09,.178,p-.391,.159,2.158,0x304246,curtain,.672)
    B(x,3.195,.187,.073,.103,2.147,0xacb5af)
    B(x,3.18,1.998,p-.317,.118,.093,0xb8b8ad)
    B(x,3.496,.014,p-.274,1.008,.182,0xc0b8a7,stone)
   }
   B(x-p*.5,3.274,.031,.23,.695,2.461,0xbcb6a7,stone)
  }
  lettering(-p,3.781,3.013,'图文广告',2.622,.514,0x514638)
  B(0,3.805,2.669,.865,.132,.861,0x5d4635,6)
  B(0,3.869,2.849,.514,.113,.467,0xefdfb9,6)
  for(let q of [-p*.5,p*.5]){
   B(q,3.744,.014,.447,.461,.541,0x787871)
   B(q,3.758,.537,.667,.68,.619,0x577845,2)
   B(q,3.755,1.13,.451,.433,.336,0x73904d,2)
  }
 })
 // 花窗院墙从店面南端接向葑门北站。八段波浪灰瓦，花窗本身留空。
 reserve(260.992,158.131,15.714,39.616,-.056)
 rect(258.543,158.471,5.976,39.665,'#c2bdb1',-.056,.165)
 at(260.468,158.588,-H-.056,()=>{
  const n=8,W=38.874,w=W/n,p=.609
  soft(0,0,W,.517,0,.71)
  B(0,0,0,W,.434,.296,0x807f7b,stone)
  B(0,0,.291,W,.379,.767,white,stone)
  B(0,0,2.119,W,.381,.44,white,stone)
  for(let j=0;j<n;j++){
   let x=(j+.5-n*.5)*w
   for(let s of duo){
    B(x+s*(w*.5+p)*.5,0,1.053,w*.5-p,.383,1.078,white,stone)
    B(x+s*(p-.026),0,.997,.115,.43,1.174,0x8e8a80,6)
    B(x,0,1.584+s*.526,p*2,.431,.104,0xaaa399,6)
    for(let z of [-.094,.094]){
     overheadBar(x-s*.537,z,1.577,x,z,1.577+s*.493,.087,0xb9ad94)
     overheadBar(x+s*.537,z,1.577,x,z,1.577+s*.493,.087,0xb9ad94)
    }
    overheadBar(x-.538,.018,1.584+s*.475,x+.538,.018,1.584-s*.475,.071,0xa49d87)
   }
   B(x,0,1.067,.061,.134,1.035,0xaaa38a,6)
   for(let i=0;i<12;i++){
    const t=(i+.5)/12,u=x+(t-.5)*w,y=2.882+.291*cos(t*TAU)
    B(u,0,2.551,w/12,.381,y-2.55,white,stone)
    B(u,0,y-.018,w/12+.003,.667,.173,0x66635e,6)
    B(u,0,y+.134,w/12+.003,.757,.143,0x434a4f,roof)
    B(u,0,y+.268,w/12+.003,.454,.135,0x585b58,roof)
   }
  }
 })
 // 双挑灯、覆瓦候车亭和木凳。牌面只写站名。
 function pairedLamp(x,z){
  at(x,z,front,()=>{
   B(0,0,0,.371,.378,1.175,0x343738,6)
   B(0,0,1.155,.159,.156,6.572,0x383b3c,6)
   for(let s of duo){
    overheadBar(0,0,7.194,s*.481,0,7.658,.107,0x474749)
    overheadBar(s*.481,0,7.658,s*.936,0,7.525,.104,0x464747)
    B(s*.903,0,6.584,.444,.419,.886,0x454343,6)
    B(s*.903,0,6.713,.46,.439,.601,0xffefc0,bulb,.62)
    B(s*.903,0,7.421,.512,.493,.113,0x3b3f40,6)
   }
  })
 }
 pairedLamp(244.946,133.224)
 pairedLamp(247.482,79.847)
 pairedLamp(245.815,103.846)
 pairedLamp(243.671,151.217)
 at(257.321,165.671,-H-.056,()=>{
  const w=14.748
  soft(0,-.384,w,1.791,0,.69)
  B(0,-.83,.024,w,.379,3.251,white,stone)
  for(let x of [-6.974,-1.093,1.134,6.974]){
   B(x,-.644,0,.536,.761,3.366,0xe3dcc9,stone)
   B(x,-.637,0,.641,.802,.419,0x434445,stone)
  }
  for(let x of [-3.933,4.022]){
   B(x,-.566,.769,4.631,.193,2.103,0x444849,6)
   B(x,-.442,.93,4.335,.113,1.803,x<0?0xf3e9d5:0xb34b39,6)
   for(let j=0;j<10;j++)B(x-1.829+.41*j,-.376,1.18,.336,.032,1.092,x<0?[0x699db2,0x93b75f,0xb56767,0x9377a7,0xe2b967][j%5]:0xce6b54)
   for(let s of duo)B(x+s*1.804,.064,0,.167,.499,.438,0x4d5051,6)
   for(let i=-1;i<=1;i++)B(x,.064+i*.191,.428,4.576,.172,.094,0x916343,6)
  }
  // 站名下方有一块六角浅蓝牌，北端是绿色线路表。
  for(let i=-3;i<=3;i++){
   const w=1.034-max(0,abs(i)-1)*.237
   B(0,-.545,1.623+i*.162,w,.161,.164,0x758884,6)
   B(0,-.446,1.644+i*.161,w*.806,.093,.163,0x9eb9b9)
  }
  B(-6.973,-.257,.744,.449,.079,1.96,0x3e7254,6)
  for(let j=0;j<8;j++)B(-6.971,-.197,1.181+j*.119,.328,.052,.056,0xd1d7c2)
  B(-3.92,-.348,2.412,2.426,.085,.067,0x986248)
  B(4.022,-.348,2.406,2.775,.074,.063,0xe3c284)
  B(4.027,-.347,1.03,3.237,.072,.077,0xf4ca8c)
  // 站亭两端留出突出的深色檐口和白色小山墙。
  for(let i=0;i<4;i++){
   B(0,-.127,3.263+i*.125,w+.303-i*.083,2.201-i*.432,.141,0x444a4e,roof)
   for(let j of [-4.04,4.04])B(j,.465,3.334+i*.126,4.361-i*.044,1.771-i*.358,.157,0x555d5d,roof)
  }
  for(let j of [-5.946,-2.015,2.015,5.946])B(j,.266,3.184,.281,1.473,.134,0xdae0db,6)
  B(0,-.126,3.742,w+.347,.279,.151,0x373c3d,6)
  B(0,.915,3.173,2.784,.253,.511,0x2c394f,6)
  lettering(0,1.061,3.439,'葑门北',2.009,.473,0xf2f6fe,false,true)
  B(-7.939,-.497,0,.632,.536,1.112,0x5e6e69,6)
  B(-7.939,-.504,1.086,.715,.621,.152,0x464e4e)
 })
 // 白墙外双杆。按公开街景留下横担和浅色箱体的剪影。
 at(258.444,150.74,-H-.056,()=>{
  for(let s of duo){
   B(s*1.298,0,0,.239,.244,8.374,0xb1aa9d,stone)
   for(let j=0;j<5;j++)B(s*1.298,0,.32*j,.256,.257,.305,j%2?0xc77451:0xf1e9de)
  }
  for(let s of duo){
   B(s*1.298,0,7.647,.48,.91,.131,slateC,6)
   B(s*1.298,.311,7.776,.153,.154,.268,0x617074)
   B(s*1.298,-.351,7.776,.153,.154,.268,0x617074)
   B(s*1.298,0,5.171,.379,.408,.266,0x6d7679,6)
   B(s*.358,0,4.92,.177,.177,.342,slateC,6)
   B(s*.358,0,5.174,.263,.265,.066,0x929ea2,6)
   overheadBar(s*1.298,.302,7.993,s*.338,.36,5.213,.057,0x434a49)
  }
  for(let s of [-.351,.311])overheadBar(-1.291,s,7.998,1.291,s,7.998,.046,0x495358)
  B(0,0,3.748,3.039,.574,.154,slateC,6)
  B(0,0,3.897,1.279,.817,.944,0x818d91,6)
  B(0,0,4.822,1.327,.911,.143,0xa5a8a4,6)
  for(let i=-4;i<=4;i++)B(i*.129,.445,3.935,.069,.091,.71,slateC)
 })
 seed=old
}

// 东吴桥东岸，顺旋梯下到后勤院，再沿河走向红瓦楼。
// 校方镜头里，莫邪路东边的白楼面对护城河。遮挡处按相邻开间补齐。
function eastMoYeApproach(){
 eastMoYeShops()
 eastMoYeGateway()
 eastMoYeUnderpass()
 const old=seed,wallC=0xeeeadd,glass=0x435864,baseC=0x918d83
 // 后勤院内是有分缝的浅灰铺地，临河靠树的一侧保留草地。
 reserve(227.846,49.362,46.277,28.932,.11)
 reserve(201.279,57.472,22.584,51.178)
 reserve(202.071,28.601,22.948,15.574)
 const apron=[[208.121,37.407],[247.512,33.201],[255.827,39.122],[245.907,57.662],[212.285,64.003]]
 fill(apron,'#c0bbb0')
 pen.save()
 pen.clip()
 for(let i=1;i<9;i++){
  const t=i/9
  track([[lerp(208.121,247.512,t),lerp(37.407,33.201,t)],[lerp(212.285,251.676,t),lerp(64.003,59.797,t)]],.157,'#918e8698')
 }
 for(let i=1;i<=5;i++){
  const t=i/6
  track([[lerp(208.121,212.285,t),lerp(37.407,64.003,t)],[lerp(255.827,259.991,t),lerp(32.273,58.869,t)]],.136,'#94908896')
 }
 pen.restore()
 const toCourt=[[193.405,71.304],[194.175,74.438],[205.112,72.919],[211.344,68.217],[214.808,61.844]]
 track(toCourt,3.112,'#afa999')
 track(toCourt,2.737,'#c4beaf')
 road([...toCourt,[228.886,48.514],[238.84,42.435]],2.77,-1)
 // 从绿地转入小院，东边的短栏在后勤楼门前留口。
 at(249.191,51.67,-H-.479,()=>{
  const L=12.539
  B(0,0,0,L,.31,.314,0xaba79d,stone)
  B(0,0,.31,L,.322,.081,0xd7d3c5,6)
  B(0,0,.396,L,.058,1.076,0x475858,52)
  for(let y of [.513,1.294,1.429])B(0,0,y,L,.103,.083,0x4b5959)
  for(let j=-2;j<=2;j++)pillar(j*(L/4),0,j===-2)
 })
 function pillar(x,z,gate=false){
  let c=gate?.598:.393,h=gate?2.057:1.697
  B(x,z,0,c+.102,c+.092,.332,0xa59f90,stone)
  B(x,z,.327,c,c,h-.326,0xe3e0d2,stone)
  B(x,z,h-.022,c+.125,c+.125,.115,0x797c74,6)
  B(x,z,h+.092,c+.052,c+.052,.081,0x9d998e,6)
 }
 at(256.348,36.723,-H-.427,()=>{
  B(0,0,0,4.339,.289,.374,0xb7b1a5,stone)
  B(0,0,.352,4.337,.069,1.124,0x445755,52)
  for(let y of [.369,1.33,1.483])B(0,0,y,4.336,.109,.077,0x59665f)
  pillar(2.138,0,true)
  pillar(-2.138,0)
 })
 // 白墙西端旁的浅绿小坪和短棚，屋檐靠墙收住。
 rect(201.532,31.135,22.958,12.135,'#b6b1a4',.103,.283)
 rect(201.835,31.29,22.271,11.447,'#79ab9c',.103,.187)
 at(209.439,31.434,.103,()=>{
  cover(0,0,8.21,3.911,0,.514)
  for(let u of [-3.953,-1.317,1.317,3.953])for(let s of duo)B(u,s*1.754,0,.133,.133,3.427,0x7f8580)
  for(let s of duo)B(0,s*1.78,3.241,8.117,.152,.183,0x626d6d)
  B(0,0,3.415,8.572,4.131,.169,0xb1b7b4,6)
  for(let j=0;j<5;j++)B(0,.823*(j-2),3.569+j*.053,8.518,.879,.113,j%2?0xbcc5c7:0xcdd0ca,6)
 })
 for(let [x,z,h,c] of [[193.562,47.038,9.441,.211],[192.319,52.717,7.845,.449],[202.716,43.774,6.271,.24],[202.401,85.761,10.297,.349],[200.737,92.073,9.092,.546],[198.947,97.212,10.217,.214]])tree(x,z,h,c,{crown:.941})
 for(let [x,z,w] of [[191.518,55.873,1.819],[199.765,50.105,1.836],[205.539,86.823,1.978],[198.115,100.736,2.462]])bush(x,z,w,0x63984c)
 // 街东的白色楼段有窄气窗、挑出的灰檐和挑空柱廊。两段之间留出通往东5东6的横街。
 function frontage(x,z,L,d,n,wide){
  const ang=-H-.058,T=d*.5,h=wide?6.665:7.156,pitch=(L-.281)/n,u=wide?1:3
  reserve(x,z,L+.224,d+2.319,ang)
  rect(x,z,L+.534,d+2.557,'#c6c0b4',ang,.167)
  at(x,z,ang,()=>{
   const beam=3.463
   cover(0,0,L,d,0,1.112)
   B(0,0,beam,L,d,h-beam,wallC,stone)
   B(0,0,beam-.139,L+.123,d+.171,.216,0xc5c2b8,6)
   for(let j=0;j<=n;j++){
    const pos=(j-n/2)*pitch
    for(let s of duo){
     B(pos,s*(T-.252),0,.361,.424,beam,0xe4e1d6,stone)
     B(pos,s*(T-.251),0,.399,.459,.259,baseC)
    }
   }
   for(let j=0;j<n;j++){
    const v=(j+.5-n*.5)*pitch
    if(j!==u){
     B(v,-.403,0,pitch+.015,d-.848,beam-.081,0xd6d4ca,stone)
     B(v,-.401,0,pitch+.023,d-.75,.413,baseC,stone)
    }
    for(let s of duo)at(v,s*T,s===1?0:PI,()=>{
     if(!wide&&s===1){eastMoYeTraining(j,pitch);return}
     const w=(wide||j<2?pitch-.495:pitch-1.045)
     const y=wide?3.753:4.281,ht=wide?2.172:1.723
     const v=(j*7+s+14)%19/19
     B(0,.049,y,w,.139,ht,glass,wide?15:27,v)
     B(0,.147,y-.107,w+.093,.255,.119,0xe4e3d9,6)
     B(0,.119,y+ht-.398,w+.021,.092,.069,0xd2d6d2)
     B(.01,.118,y,.073,.099,ht,0xd1d3cd)
     if(wide)for(let k of duo)B(k*w*.24,.112,y,.047,.071,ht-.018,0xafbeba)
     if(j===u)return
     if(s===1&&wide){
      // 校方航拍已经看不到木色招牌，宽窗下是一条平整的浅梁。
      B(0,.123,2.624,pitch-.117,.291,.884,0xe8e7db,wall)
      B(0,.168,2.571,pitch-.072,.366,.114,0xaaa99f,6)
      if(j===2){
       B(0,.006,.011,pitch-.381,.101,2.589,0x949086,screenWall)
       for(let i=0;i<15;i++)B(0,.069,.098+.162*i,pitch-.48,.044,.041,0xc0bdb1)
      }
     }
     let door=wide?j===n-2:j===n-1||j===0
     let q=s===1?-.813:-.034
     B(0,q,door?.147:1.081,door?1.639:2.17,.161,door?2.444:1.482,glass,door?15:27,1-v)
     if(door){
      B(0,q+.379,.008,2.129,.812,.157,0xc9c7bc,stone)
      B(0,q+.332,2.543,2.328,.767,.133,0xa6a9a2,6)
      B(0,q+.114,2.088,1.642,.071,.082,0xd4d6cf)
      B(0,q+.106,.144,.065,.096,2.431,0xc2c8c4)
      for(let k of duo){
       B(.786*k,q+.109,.155,.091,.108,2.417,0xd5d7d1,6)
       B(.126*k,q+.157,.831,.053,.107,.62,0xabb8b7,6)
      }
     }
    })
   }
   for(let s of duo){
    B(s*(L*.5-.108),0,0,.233,d,beam,wallC,stone)
    B(0,s*(T+.019),h-.586,L+.137,.249,.166,0xaaa69d,6)
    B(0,s*(T+.084),h+.144,L+.36,.177,.306,0xb2b1a9,6)
    B(s*L*.5,0,h+.14,.169,d+.264,.311,0xaaa89e,6)
   }
   B(0,0,h-.059,L+.536,d+.607,.209,0xe1ded6,6)
   B(0,0,h+.142,L-.113,d+.042,.107,0x7d7b73,roofFelt)
   // 楼下通向横街的小过道，梁下的地板不抬高。
   const bay=(u+.5-n*.5)*pitch
   for(let s of duo)B(bay+s*(pitch/2-.069),0,0,.148,d,beam-.134,0xd7d5cd,stone)
   B(bay,0,3.253,1.003,.218,.084,0xfff9e5,bulb,.232)
  })
 }
 frontage(264.487,83.528,21.171,5.161,6,false)
 frontage(262.957,111.517,19.738,5.833,5,true)
 // 东13南墙边能辨认出分两处停放的两轮车，院中央通道留空。
 for(let j=0;j<4;j++)parkedCycle(218.522+j*1.263,91.455+j*.124,-.934+.103*(j%3),[0x63716e,0x535e64,0x826b5c,0x606e77][j],j===2)
 for(let j=0;j<2;j++)parkedCycle(237.925+j*1.277,91.783+j*.143,-1.108+j*.156,j?0x726658:0x436972,j===1)
 // 东11贴近河的短翼外有一条窄平台，东10和这一排之间只留楼间道。
 at(211.507,136.302,-H-.101,()=>{
  B(0,0,0,12.013,1.383,.138,0xb4b6ae,stone)
  B(0,.642,.126,12.082,.127,.051,0x97978e,6)
  for(let j=-3;j<=3;j++)B(j*1.779,.023,.126,.036,1.282,.022,0x898e88)
 })
 reserve(223.792,155.938,31.673,13.384,-.121)
 reserve(201.584,166.103,20.136,21.06,-.082)
 // 东11以南夜景里，岸上的树冠连续，幼树下有斜撑。步道和水箱之间留一段过人空隙。
 for(const [x,z,h,t] of [[198.114,149.226,10.38,.222],[202.886,155.744,11.728,.434],[197.001,160.977,10.446,.257],[201.847,166.162,11.262,.551],[195.149,170.291,7.124,.326],[241.216,160.241,9.017,.305],[237.553,161.586,9.847,.441],[231.418,165.71,8.188,.644],[214.627,163.837,9.187,.359]]){
  tree(x,z,h,t)
  if(x>199)continue
  at(x,z,0,()=>{
   for(let i=0;i<3;i++){
    const a=i*2*PI/3
    overheadBar(.873*cos(a),.873*sin(a),.031,.161*cos(a),.161*sin(a),1.944,.106,0x987255)
   }
   B(0,0,1.832,h*.093,h*.093,.151,0x716456)
  })
 }
 // 向南可绕过树荫，再回到宿舍门前。
 const bank=[[190.013,175.998],[199.273,175.821],[208.5,174.2]]
 track(bank,3.657,'#bbb199')
 track(bank,3.216,'#d4c9b2')
 road([[193.224,89],[192.917,130],...bank],3.216,-1)
 seed=old
}

// 临河步道与东11、东12楼前。路网按手绘图保留，河栏顺弯道，
// 将照片中本来紧邻河岸的小屋、水箱及晾衣架留在宿舍一侧。
function canalServiceYard(){
 const steel=0x434f51,coping=0xbcb9a8
 function edge(x,z,u,v,n){
  const len=hypot(u-x,v-z)
  at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
   soft(0,0,len,.416,0,.413)
   B(0,0,0,len,.427,.387,0x989688,stone)
   B(0,0,.365,len,.536,.122,coping,6)
   B(0,0,.513,len,.048,1.138,steel,52)
   for(let y of [.612,1.412,1.604])B(0,0,y,len,.105,.087,steel)
   for(let i=0;i<n;i++){
    const x=len*(i/n-.5)
    B(x,0,.417,.162,.164,1.294,steel)
    B(x,0,1.707,.186,.183,.111,0x8c8373)
    B(x,.216,.145,.424,.294,.378,0x5c574c)
    B(x,.393,.423,.467,.248,.278,0xffd68b,82,.646)
    B(x,.401,.712,.588,.269,.061,0x564639)
    const [lx,lz]=dot(x,.498)
    ;(current.quayLights??=[]).push([lx,.562,lz,1])
    lamps.push([lx,.562,lz,4.319])
   }
  })
 }
 edge(189.888,25.514,189.851,32.13,2)
 edge(189.832,35.35,189.529,88.924,14)
 edge(189.529,88.924,189.178,130,11)
 edge(189.178,130,186.145,175.993,12)
 B(186.145,175.993,.417,.162,.164,1.294,steel)
 track([[193.224,89],[192.917,130],[190.013,175.998]],6.671,'#b7af9b',null,true)
 track([[193.224,89],[192.917,130],[190.013,175.998]],6.198,'#d3cab7',null,true)
 reserve(193,130,7.266,79.074,.054)
 // 小屋及晾衣台靠近红瓦楼，步道留在屋前门外。
 rect(199.111,118.32,11.219,9.097,'#b9b4a7',-.087,.52)
 rect(199.811,125.266,15.882,2.694,'#c9bfa9',-.024,.156)
 rect(205.227,118.647,3.742,2.975,'#cfbfab',-.101,.168)
 rect(205.329,132.363,4.989,2.015,'#b9b6ae',-.095,.152)
 rect(204.257,144.476,6.399,2.017,'#b9b6ae',-.095,.135)
 rect(204.47,138.428,1.927,11.645,'#c0c0b7',-.089,.157)
 rect(204.835,121.891,2.398,5.758,'#c4b9a9',0,.057)
 reserve(199.861,118.14,10.699,8.789)
 at(201.039,118.561,-.101,()=>{
  cover(0,0,4.259,3.626)
  B(0,0,0,4.234,3.622,.278,0x938d84,stone)
  B(0,0,.259,4.172,3.572,2.343,0xe4e5de,stone)
  B(0,0,2.582,4.546,3.962,.185,0x93948c,6)
  B(0,0,2.764,4.482,3.939,.126,0x535a5c,roofFelt)
  B(2.084,.338,.114,.157,1.32,2.122,0x7a8988,18)
  B(2.225,.332,2.247,.672,1.649,.125,0xe1ded1,6)
  B(-.652,-1.806,1.371,1.911,.119,.719,0x465962,27,.121)
  B(-.083,1.812,1.411,2.317,.138,.719,0x566771,27,.774)
  for(let s of duo){
   B(1.527*s,-4.633,0,.297,5.721,1.373,0xe5e6dc,stone)
   B(1.527*s,-4.632,1.349,.351,5.793,.14,0x515957,6)
   B(1.527*s,-7.473,0,.491,.503,1.88,0xe3dfd5,stone)
   B(1.527*s,-7.452,1.855,.567,.568,.184,0x74766b,6)
  }
 })
 // 镀锌水箱的方形拼板和顶上检修盖。树影下看不清的管路只画出主干。
 rect(199.485,137.724,11.22,17.649,'#b3b2aa',-.101,.571)
 reserve(199.279,137.771,10.813,17.025,-.101)
 for(let [x,z,n] of [[197.526,134.117,4],[197.011,139.831,3]]){
  at(x,z,-.104,()=>{
   const w=n*.961
   B(0,0,0,2.424,w+.328,.31,0x929086,stone)
   B(0,0,.301,2.098,w,1.739,0x99a5ab,6)
   for(let j=0;j<n;j++){
    let p=(j+.5-n*.5)*.961
    for(let f=0;f<2;f++)B(0,p,.416+.852*f,2.212,.865,.717,0xbcc5c7,6)
    B(0,p,2.037,2.012,.844,.086,0xbabebe)
   }
   B(.501,.096,2.123,.531,.483,.104,0x6e7578)
   B(1.158,-w*.42,.074,.115,.137,1.936,0x727c7d)
   B(1.107,-w*.42,1.897,.211,.147,.118,0x727c7d)
  })
 }
 for(let z of [131,136.876,142.659])bush(197.43-.08*(z-131),z,1.947,0x426643)
 // 旧照片里沿西窗排着晾衣杆，低于二层挑杆。隔开挂衣处与通路。
 at(202.254,137.061,-H-.101,()=>{
  for(let u of [-5.133,0,5.133]){
   B(u,0,0,.274,.432,.168,0x868982,stone)
   B(u,0,.151,.099,.092,1.936,0x556366)
   B(u,0,2.042,.098,1.029,.086,0x748588)
  }
  for(let s of duo)B(0,.382*s,2.091,10.52,.069,.069,0xa3a7a1)
  const colors=[0xe4e2da,0xa2554d,0xede7d2,0xabc4c8,0x684d46,0xa4b7c9]
  for(let j=0;j<8;j++){
   const q=-4.253+j*1.103+(j>=4?.437:0),y=1.197+.207*cos(3.445*j)
   B(q,.388,y,.634,.095,2.1-y,colors[(5*j+2)%6])
   if(j%3===2)B(q,.449,y+.14,.625,.036,.097,0x5d777c)
  }
 })
}

// 东区东12（河畔公寓）：最西红瓦坡顶两层白楼，及东北侧顺次错开的两幢低女儿墙平屋顶小白楼
function canalTwelve(){
 const wMain=0xf2f2ec,wShade=0xe4e5dd,wTrim=0xf7f7f2,plinthCol=0x8d9296,beltCol=0xe5e6de
 const tileBase=0xa95b4f,vergeCol=0x515860,ridgeCol=0x616870,deckCol=0x9ba09e,copeCol=0xd6d8d2
 const winCol=0x3a5768,doorCol=0x354752,sillCol=0xdadcd6,ventCol=0x333c44,shadeCol=0x4c5250
 const steelCol=0x4a5661,treadCol=0x626f7a,pipeCol=0xf6f7f2,acCol=0xeeeae0,lightCol=0xfff0c8

 // 局部辅助：绘制低女儿墙平屋顶小白楼（含勒脚、腰线、挑檐、屋面与压顶）
 function flatBlock(w,d,h,beltY){
  const deckY=h-.50,paraTop=h-.08
  B(0,0,0,w+.10,d+.10,.36,plinthCol,stone)
  B(0,0,.36,w,d,deckY-.50,wMain,stone)
  B(0,0,beltY,w+.12,d+.12,.16,beltCol,cornice)
  B(0,0,deckY-.14,w+.20,d+.20,.14,wTrim,cornice)
  B(0,0,deckY,w-.56,d-.56,.10,deckCol,roof)
  // 四周低女儿墙及屋面压顶（转角错开无穿插）
  for(let s of duo){
   B(0,s*(d*.5-.13),deckY,w,.26,paraTop-deckY,wMain,cornice)
   B(0,s*(d*.5-.13),paraTop,w+.04,.30,.08,copeCol,roof)
   B(s*(w*.5-.13),0,deckY,.26,d-.54,paraTop-deckY,wMain,cornice)
   B(s*(w*.5-.13),0,paraTop,.30,d-.54,.08,copeCol,roof)
  }
  B(-w*.22,-d*.16,deckY+.10,1.05,.88,.28,wShade,cornice)
 }

 // 1. 最西面红瓦两层白楼：中心(-7.65, 0)，长11.04(x)，深7.77(z)，总高8.57
 cover(-7.65,0,11.2,7.9)
 at(-7.65,0,0,()=>{
  const ww=11.04,wd=7.77,eaveY=5.82
  // 勒脚、内收主墙芯（为南北深窗口留出真实进深）、楼层腰线与檐口线脚
  B(0,0,0,ww+.12,wd+.12,.42,plinthCol,stone)
  B(0,0,.42,ww,wd-.42,eaveY-.50,wMain,stone)
  B(0,0,2.96,ww+.18,wd+.18,.14,beltCol,cornice)
  B(0,0,eaveY-.08,ww+.22,wd+.28,.08,wTrim,cornice)

  // 红瓦双坡屋顶（屋脊沿x，6级像素台阶坡面 + 深灰山墙封檐边 + 屋脊盖瓦）
  const rSteps=6,dy=(8.37-eaveY)/rSteps
  for(let i=0;i<rSteps;i++){
   const yi=eaveY+i*dy,gi=wd*(1-(i+.5)/rSteps),zOut=4.22-i*.65,zIn=gi*.5+.008
   const dz=zOut-zIn,zMid=(zOut+zIn)*.5
   B(0,0,yi,ww,gi,dy,wMain,stone)
   for(let s of duo){
    B(0,s*zMid,yi,ww+.08,dz,dy,tint(tileBase,.94+i*.026),pantile,0)
    // 西、东两侧深灰山墙封檐（微出挑形成山墙阴影）
    B(-ww*.5-.14,s*zMid,yi,.20,dz+.04,dy,vergeCol,roof)
    B(ww*.5+.12,s*zMid,yi,.16,dz+.04,dy,vergeCol,roof)
   }
  }
  B(0,0,8.37,ww+.48,.74,.20,ridgeCol,roof)
  for(let s of duo)B(0,s*4.24,eaveY-.04,ww+.34,.16,.14,vergeCol,roof)

  // 南立面（+z）与北立面（-z）：壁柱与窗间墙围合出四开间深窗口 + 南面空调外机
  for(let s of duo){
   const south=s>0
   at(0,s*(wd*.5),south?0:PI,()=>{
    for(let px of [-5.20,-2.60,0,2.60,5.20]){
     const end=abs(px)>5
     B(px,-.105,end?.42:.425,.64,.21,eaveY-(end?.50:.51),wMain,stone)
    }
    B(0,-.115,.425,ww-.16,.19,.595,wShade,stone)
    B(0,-.115,2.62,ww-.16,.19,.92,wMain,stone)
    B(0,-.115,5.24,ww-.16,.19,eaveY-5.325,wMain,stone)
    const bays=[-3.90,-1.30,1.30,3.90]
    for(let j=0;j<4;j++){
     const bx=bays[j]
     // 一层与二层深凹窗扇
     B(bx,-.165,1.025,1.94,.08,1.59,winCol,sash,south?[.20,.46,.16,.58][j]:[.14,.32,.22,.44][j])
     B(bx,-.165,3.545,1.94,.08,1.69,winCol,sash,south?[.62,.28,.54,.18][j]:[.38,.16,.48,.24][j])
     if(south)B(bx,.03,3.44,2.04,.20,.10,sillCol,cornice)
    }
    if(south){
     // 南面二层局部深色遮阳帘与空调外机
     B(-1.30,.12,4.78,1.76,.32,.42,shadeCol,cornice)
     for(let [ax,ay] of [[-2.60,1.72],[2.60,1.72],[-2.60,3.62],[2.60,3.62]]){
      B(ax,.22,ay,.84,.42,.58,acCol,condenser)
     }
    }else{
     for(let ax of [-2.60,2.60])B(ax,.22,3.62,.84,.42,.58,acCol,condenser)
     B(-ww*.5+.18,.14,0,.13,.13,eaveY-.10,pipeCol)
    }
   })
  }

  // 西山墙（-x，局部+lx朝南，+lz朝西出挑）：左二层双窄窗、峰下通气孔、右上下门雨棚、外挂铁梯与白落水管
  at(-ww*.5,0,-H,()=>{
   // 左侧二层窄窗×2
   for(let j=0;j<2;j++){
    const lx=[-2.36,-1.24][j]
    B(lx,.03,3.72,.68,.08,1.48,winCol,sash,j?.56:.24)
    B(lx,.10,3.60,.80,.18,.10,sillCol,cornice)
    B(lx,.09,5.20,.80,.16,.10,sillCol,cornice)
   }
   // 屋顶下居中通气孔
   B(0,.03,6.72,.52,.08,.64,ventCol,screenWall)
   B(0,.09,6.62,.62,.16,.09,sillCol,cornice)
   // 靠右二层小门与深灰小雨棚
   B(1.08,.04,3.10,.88,.08,1.94,doorCol,sash,.34)
   B(1.08,.45,5.10,1.36,.90,.09,vergeCol,roof)
   B(1.08,.36,5.19,1.36,.72,.08,vergeCol,roof)
   // 靠右一层小门与挑檐
   B(1.08,.04,.04,.88,.08,2.18,doorCol,sash,.18)
   B(1.08,.28,2.24,1.22,.56,.10,sillCol,cornice)
   B(1.08,.30,0,1.18,.60,.08,plinthCol,stone)

   // 外挂二层铁梯上平台（高差3.1，贴腰线外缘起挑，不超|x|<14.8）
   B(1.07,.64,2.96,1.26,1.10,.14,treadCol,cornice)
   for(let sx of [.50,1.64])B(sx,1.08,0,.11,.11,2.96,steelCol)
   // 平台栏杆（西边及北端）
   for(let sx of [.50,1.64])B(sx,1.08,3.10,.09,.09,.96,steelCol)
   B(1.07,1.08,3.96,1.22,.09,.09,steelCol,cornice)
   B(1.07,1.08,3.52,1.22,.07,.07,steelCol)
   B(.50,.59,3.96,.09,1.00,.09,steelCol,cornice)
   B(.50,.59,3.52,.07,.98,.07,steelCol)

   // 贴西墙向+z（局部+lx）下行的像素风外挂铁梯（10级踏步，止于西南角内不横穿南立面）
   const nSt=10,run=2.16/nSt,drop=3.10/nSt
   for(let k=0;k<nSt;k++){
    const sx=1.70+(k+.5)*run,sy=3.10-(k+1)*drop
    B(sx,.61,sy,run,.96,.22,treadCol,cornice)
    B(sx,1.08,sy+.97,.094,.108,.211,steelCol,cornice)
    if(k%2===1)B(sx,1.08,sy+.20,.08,.08,.80,steelCol)
   }
   overheadBar(1.64,1.08,4.026,3.84,1.08,.951,.112,steelCol)
   overheadBar(1.634,1.08,3.042,3.874,1.08,.093,.165,steelCol)
   B(2.67,1.08,0,.10,.10,1.56,steelCol)

   // 西南角与西北角白落水管
   B(3.74,.14,0,.13,.13,eaveY-.22,pipeCol)
   B(3.92,.14,eaveY-.22,.36,.13,.13,pipeCol)
   B(-3.74,.14,0,.13,.13,eaveY-.12,pipeCol)
  })

  // 东山墙（+x）：屋顶下通气孔与二层窄窗
  at(ww*.5,0,H,()=>{
   B(0,.03,6.72,.52,.08,.64,ventCol,screenWall)
   B(.95,.03,3.76,.74,.08,1.44,winCol,sash,.22)
  })
 })

 // 2. 中楼：中心(1.676, 0.116)，宽5.94，深7.31，高6.36（低女儿墙平屋面）
 cover(1.676,.116,6.0,7.4)
 at(1.676,.116,0,()=>{
  const mw=5.94,md=7.31,mh=6.36
  flatBlock(mw,md,mh,2.98)
  // 南立面：二层三开间窗、一层两窗一门与空调外机
  at(0,md*.5,0,()=>{
   for(let j=0;j<3;j++){
    const bx=[-1.84,0,1.84][j]
    B(bx,.03,3.66,1.10,.08,1.46,winCol,sash,[.48,.22,.62][j])
    B(bx,.10,3.55,1.24,.18,.10,sillCol,cornice)
    B(bx,.09,5.12,1.24,.16,.10,sillCol,cornice)
    if(j<2){
     B(bx,.03,1.02,1.10,.08,1.46,winCol,sash,j?.36:.18)
     B(bx,.10,.92,1.24,.18,.10,sillCol,cornice)
    }else{
     B(bx,.03,.04,1.04,.08,2.38,doorCol,sash,.30)
     B(bx,.12,2.44,1.24,.24,.10,sillCol,cornice)
    }
   }
   for(let ax of [-.92,.92])B(ax,.22,3.44,.82,.40,.56,acCol,condenser)
   B(-mw*.5+.16,.13,0,.12,.12,mh-.64,pipeCol)
  })
  // 北立面：上下三列窗与通长窗台线
  at(0,-md*.5,PI,()=>{
   for(let j=0;j<3;j++){
    const bx=[-1.84,0,1.84][j]
    B(bx,.03,1.02,1.08,.08,1.44,winCol,sash,[.16,.38,.24][j])
    B(bx,.03,3.66,1.08,.08,1.44,winCol,sash,[.32,.52,.18][j])
   }
   B(0,.09,.92,mw-.60,.16,.09,sillCol,cornice)
   B(0,.09,3.55,mw-.60,.16,.09,sillCol,cornice)
  })
  // 西侧与东侧立面（东侧开向半开放小门廊）
  at(-mw*.5,0,-H,()=>B(.4,.03,3.66,.86,.08,1.44,winCol,sash,.26))
  at(mw*.5,0,H,()=>{
   for(let j=0;j<2;j++)B([-1.45,1.45][j],.03,3.66,1.12,.08,1.44,winCol,sash,j?.42:.20)
   B(-1.65,.03,.04,1.02,.08,2.36,doorCol,sash,.35)
  })
 })

 // 中楼与东楼之间一层半开放小门廊（廊下净宽1.86、净高3.19，完全不阻挡南北通行）
 at(5.838,2.75,0,()=>{
  B(0,0,3.246,2.36,2.64,.24,wTrim,cornice)
  B(0,0,3.486,2.14,2.34,.06,deckCol,roof)
  for(let s of duo)B(0,s*1.24,3.486,2.36,.16,.22,wTrim,roof)
  for(let sx of duo)for(let sz of duo)B(sx*1.04,sz*1.17,0,.22,.22,3.246,wTrim,stone)
  B(0,0,3.186,.36,.36,.06,lightCol,bulb,.85)
 })

 // 3. 东楼：中心(9.524, 0.727)，宽4.99，深6.22，高6.13（屋面与中楼错开）
 cover(9.524,.727,5.05,6.3)
 at(9.524,.727,0,()=>{
  const ew=4.99,ed=6.22,eh=6.13
  flatBlock(ew,ed,eh,2.88)
  // 南立面：二层双窗、一层左半开放小门廊与右窗、空调外机
  at(0,ed*.5,0,()=>{
   for(let j=0;j<2;j++){
    const bx=[-1.22,1.22][j]
    B(bx,.03,3.52,1.26,.08,1.42,winCol,sash,j?.54:.26)
    B(bx,.10,3.42,1.40,.18,.10,sillCol,cornice)
    B(bx,.09,4.94,1.40,.16,.10,sillCol,cornice)
   }
   // 一层左半开放入口挑檐与双细柱
   B(-1.22,.03,.04,1.06,.08,2.36,doorCol,sash,.36)
   B(-1.22,.43,2.66,1.72,.86,.20,wTrim,roof)
   for(let sx of [-2.00,-.44])B(sx,.78,0,.16,.16,2.66,wTrim,stone)
   // 一层右窗、空调与东端白落水管
   B(1.22,.03,.98,1.24,.08,1.40,winCol,sash,.22)
   B(1.22,.10,.88,1.38,.18,.10,sillCol,cornice)
   for(let ax of [0,1.92])B(ax,.22,3.34,.80,.40,.54,acCol,condenser)
   B(ew*.5-.16,.13,0,.12,.12,eh-.64,pipeCol)
  })
  // 北立面
  at(0,-ed*.5,PI,()=>{
   for(let j=0;j<2;j++){
    const bx=[-1.22,1.22][j]
    B(bx,.03,.98,1.22,.08,1.40,winCol,sash,j?.34:.16)
    B(bx,.03,3.52,1.22,.08,1.40,winCol,sash,j?.24:.46)
   }
   B(0,.09,.88,ew-.60,.16,.09,sillCol,cornice)
   B(0,.09,3.42,ew-.60,.16,.09,sillCol,cornice)
  })
  // 西侧立面（面向两楼间小门廊）
  at(-ew*.5,0,-H,()=>{
   B(1.15,.03,3.52,1.04,.08,1.40,winCol,sash,.30)
   B(1.55,.03,.04,1.02,.08,2.32,doorCol,sash,.28)
  })
  // 东侧立面
  at(ew*.5,0,H,()=>{
   for(let j=0;j<2;j++)B([-1.32,1.32][j],.03,3.52,1.08,.08,1.40,winCol,sash,j?.18:.42)
   B(0,.03,.98,1.32,.08,1.40,winCol,sash,.24)
   B(0,.09,3.42,ed-.80,.16,.09,sillCol,cornice)
   B(ed*.5-.18,.13,0,.12,.12,eh-.64,pipeCol)
  })
 })
}

// 本研篮球场。校方体育照片与东吴物业实拍里都是带铰链的单立柱，背板背面有横肋。
// 底线外的立柱和斜拉杆使用淡绿色漆，篮圈和网底高于步行角色。
function graduateHoop(){
 const sage=0x80b398,deep=0x55886d,lit=0x98c9a4,bolt=0x7a7972
 cover(0,-.23,1.26,1.44,0,.42)
 B(0,-.022,.006,.521,.483,.061,deep,6)
 B(0,-.023,.06,.343,.352,.211,sage)
 for(let i of duo)for(let j of duo)B(i*.201,-.016+j*.189,.066,.059,.063,.058,bolt)
 B(0,0,.263,.269,.286,5.837,sage)
 B(0,0,6.079,.298,.334,.086,lit)
 B(0,-.147,.773,.148,.046,.302,0xe4ede3)
 B(0,0,4.509,.327,.351,.275,deep)
 for(let k of [4.569,4.722,5.951]){
  B(0,-.19,k,.432,.101,.062,deep,6)
  for(let s of duo)B(s*.166,-.252,k+.01,.034,.025,.037,bolt)
 }
 // 一对 V 杆吊起白背板，圆弧撑拆成三折，另有竖向调节杆。
 B(0,1.017,4.586,.316,1.949,.153,sage)
 B(0,1.017,4.729,.343,1.92,.042,lit)
 for(let side of duo){
  overheadBar(side*.101,.061,4.011,side*.101,.214,4.298,.084,deep)
  overheadBar(side*.101,.21,4.298,side*.101,.456,4.482,.084,deep)
  overheadBar(side*.101,.455,4.482,side*.101,.824,4.623,.084,deep)
  overheadBar(side*.122,.075,5.98,side*.103,1.109,4.811,.077,sage)
  overheadBar(side*.103,1.109,4.811,side*.894,1.981,5.914,.086,deep)
  B(side*.094,-.244,4.609,.041,.076,1.432,deep)
 }
 B(0,1.097,4.759,.366,.229,.133,deep)
 for(let k of [4.744,5.857])B(0,1.965,k,2.126,.114,.089,deep)
 for(let s of duo)B(s*.947,1.972,4.769,.093,.124,1.077,deep)
 B(0,2.113,4.414,2.629,.079,1.667,0xe7e5db)
 for(let k=0;k<7;k++)B(0,2.059,4.512+k*.242,2.548,.036,.043,0x95948a)
 for(let s of duo)B(s*1.319,2.103,4.372,.072,.125,1.753,0x445250)
 for(let k of [4.364,6.058])B(0,2.112,k,2.692,.107,.074,0x425050)
 for(let k of [4.567,5.164])B(0,2.176,k,.886,.035,.059,0x424946)
 for(let s of duo)B(s*.427,2.177,4.587,.052,.044,.632,0x424946)
 B(0,2.195,4.511,.299,.106,.158,0xb93b2e,6)
 B(0,2.289,4.625,.158,.217,.039,0xca4931,6)
 const rim=2.688
 ring(0,rim,4.598,.345,.044,.057,0xc7432a,6,12)
 for(let j=0;j<10;j++){
  const a=j*TAU/10
  for(let s of duo)overheadBar(.339*cos(a),rim+.339*sin(a),4.598,.18*cos(a+s*.774),rim+.18*sin(a+s*.774),3.971,.018,j%2?0xb07c67:0xe9e7da)
 }
}

function wenxingCourts(z){
 const cx=z>-440?-3.264:32.042
 reserve(cx,z,37.261,34.517)
 for(let s of duo)outdoorCourt(cx+s*8.611,z,17.262,32.494,'wenxing')
 if(z>-440)return at(cx,z,0,()=>{
  // 塔侧中段没有高网。南北两端有短围挡，北侧接向停车区的绿篱。
  for(let s of duo){
   sideNet(0,s*16.341,34.586,0,s<0?3.853:2.746)
   sideNet(17.317,s*9.251,14.061,H,3.423)
   sideNet(-17.401,s*14.116,4.413,H,s<0?3.851:2.096)
  }
 })
 const oldSeed=seed
 function bed(x,z,len,a){
  // 绿篱边的小护栏在演练照片左侧可见，中央不封口。
  at(x,z,a,()=>{
   const rod=0x6b776d
   for(let s of duo){
    B(0,s*.526,.011,len+.014,.151,.176,0xb1afa0,stone)
    B(0,s*.512,.697,len+.027,.063,.058,rod)
    let n=Math.ceil(len/2.157)
    for(let i=0;i<=n;i++)B(len*(i/n-.5),s*.512,.141,.061,.072,.568,rod)
   }
  })
 }
 hedge(17.29,z+17.211,47.245,z+17.211,.885,.583,0x496739)
 bed(32.267,z+17.211,29.955,0)
 // Low green backstop inside the planting strip. The side gates stay open.
 sideNet(32.082,z+16.493,33.878,0,2.991)
 for(let s of duo)sideNet(cx+s*17.213,z+11.171,10.478,H,2.984)
 // 两侧保留端部开口和中间的穿行带，换掉旧版的细灰灯片。
 for(let s of duo){
  for(let v of duo){
   const x=cx+s*18.217,cz=z+v*10.014
   hedge(x,z+v*2.193,x,z+v*14.24,1.058,.573,0x567548)
   bed(x,z+v*8.216,12.047,H)
   lamps.push([x-s*.205,10.737,cz,6.19])
   B(x,cz,.023,.453,.447,.643,0x747975)
   B(x,cz,.608,.279,.273,.741,0x9ba49d)
   B(x,cz,1.338,.162,.171,8.966,0xa7acaa)
   B(x,cz,10.216,.197,2.745,.148,0x788183)
   for(let t of duo){
    const q=cz+t*.738
    B(x,q,10.293,.233,1.114,.875,0x51595c,18)
    B(x-s*.133,q,10.353,.078,.984,.719,0xc4cbc7)
    for(let j=0;j<4;j++)B(x-s*.181,q+(j-1.5)*.238,10.409,.044,.19,.636,0xece9cc,4,.82)
    B(x+s*.15,q,10.336,.102,.164,.636,0x717673)
    overheadBar(x,cz,9.931,x,q,10.276,.066,0x808784)
   }
  }
 }
 seed=oldSeed
}
// 48:10–48:28. White bay lines become ochre T ends at the central aisle.
// Wheel stops and electrical boxes are on the hedge side. Leave several
// spaces empty so the view through to the pale green hoops stays open.
function zonghengCars(){
 const hold=seed
 seed=48231
 reserve(-3.288,-430.304,35.693,20.464)
 paveCourt(-21.844,-440.661,14.378,-421.598,0xaaa79e,124,
  [[-20.928,-433.493,12.345,-432.272],[-20.688,-422.009,-17.713,-421.593]])
 paveCourt(14.378,-432.197,18.151,-428.653,0xa5a39e,124)
 hedge(-20.247,-432.846,11.814,-432.846,.836,.791,0x446633)
 hedge(-20.491,-421.089,13.881,-421.092,1.039,1.213,0x476437)
 for(let z of [-433.451,-432.26])B(-4.44,z,-.022,33.451,.158,.208,0x877f6d,stone)
 let black=0x3b3d39,ochre=0xd9a944
 for(let [z,z1,stop,d,n,w]of [[-440.01,-434.071,-434.452,1,9,3.606],[-428.176,-422.004,-422.486,1,9,3.596]]){
  const start=-20.551
  for(let j=0;j<=n;j++){
   const x=start+w*j
   roadStripe([[x,z+.936*d],[x,z1]],.114,0xdedbd1,null,false)
   roadStripe([[x,z],[x,z+1.061*d]],.132,ochre,null,false)
   roadStripe([[x-.413,z],[x+.421,z]],.139,ochre,null,false)
   if(j===n)continue
   const u=x+w*.5
   for(let k=0;k<5;k++){
    let a=u+(k-2)*.427
    B(a,stop,.021,.427,.248,.153,k%2?ochre:black,6)
    B(a,stop,.152,.424,.179,.074,k%2?0xe8b652:0x42433f,6)
   }
   B(u,stop+.657*d,.027,3.61,.129,.111,0xada59a,6)
  }
 }
 for(let [j,z,a,c]of [[1,-436.966,-.092,0x385468],[6,-436.889,.011,0xdae1e1],[8,-436.967,-.054,0x373538],[1,-425.017,-.044,0xb8b1a6],[2,-425.001,.019,0x3f5053],[4,-424.933,.052,0xd5d3c4],[7,-425.024,.019,0x3a393c]]){
  campusPark(-20.551+(j+.5)*(z< -430?3.606:3.596),z,PI+a,c)
 }
 at(12.912,-433.934,0,()=>{
  B(0,0,.025,2.037,1.102,.247,0x80796a,stone)
  for(let s of duo){
   B(.453*s,0,.267,.877,.921,1.419,0xd7d9cf,6)
   B(.447*s,0,1.662,.91,.953,.097,0xb5bcb4,6)
   B(.442*s,-.465,1.042,.363,.026,.146,0x9b653a,6)
   for(let j=0;j<5;j++)B(.451*s,-.471,.478+j*.059,.493,.041,.026,0x888b82,6)
  }
 })
 seed=hold
}

// 塔旁幼儿园三层主楼：暖赤红四坡顶（左端微凸）、米白墙体、黑框分隔大窗、上下外平台与转折铁梯
function kinderMain(){
 const wallCol=0xf3ecd8,plinthCol=0x9c9e9a,accentCol=0xd6d4ce
 const fasciaCol=0xcf7b6e,dripCol=0xe5dcc6,eaveCol=0x87342c
 const roofBase=0xb84237,ridgeCol=0xcd5546
 const frameCol=0x1e252b,glassCol=0x243440,sillCol=0xe4dcc8
 const platCol=0xded8ca,steelCol=0xbec2c4,treadCol=0xd6d4ce,railCol=0xdfe1dd,pipeCol=0x8c9296

 // 地面树障覆盖（楼梯区采用轻阴影避免产生大块黑影）
 cover(0,-0.45,21.0,8.2)
 cover(-6.85,4.005,7.2,1.0)
 cover(0.15,4.92,7.1,2.7,0,0.28)

 // 局部窗体辅助：在当前立面（局部+z向外）绘制黑框、玻璃、窗台及可选横竖分隔条
 function framedWin(x,y,w,h,cols,transom,v,kind=curtain){
  B(x,0.04,y,w,0.12,h,frameCol)
  B(x,0.101,y+0.07,w-0.14,0.06,h-0.14,glassCol,kind,v)
  B(x,0.08,y-0.10,w+0.16,0.22,0.10,sillCol,cornice)
  if(transom)B(x,0.119,y+h-0.44,w-0.08,0.064,0.07,frameCol)
  for(let k=1;k<cols;k++)B(x-w*0.5+w*k/cols,0.123,y+0.04,0.07,0.07,h-0.08,frameCol)
 }

 // 1. 勒脚、三层米白主体与檐口饰带（主体与左侧微凸翼分块拼接，无共面穿插）
 B(0,-0.45,0,20.92,8.13,0.48,plinthCol,stone)
 B(-6.85,4.065,0,7.22,0.90,0.48,plinthCol,stone)

 B(0,-0.45,0.48,20.80,8.01,9.68,wallCol,stone)
 B(-6.85,4.005,0.48,7.10,0.90,9.68,wallCol,stone)

 // 檐下线脚、粉红赤陶檐口带与屋檐底边（总墙高 10.51）
 B(0,-0.45,10.06,21.00,8.21,0.10,dripCol,cornice)
 B(-6.85,4.105,10.06,7.30,0.90,0.10,dripCol,cornice)
 B(0,-0.45,10.16,21.16,8.37,0.29,fasciaCol,cornice)
 B(-6.85,4.185,10.16,7.46,0.90,0.29,fasciaCol,cornice)
 B(0,-0.45,10.45,21.88,9.09,0.10,eaveCol,roof)
 B(-6.85,4.545,10.45,8.18,0.90,0.10,eaveCol,roof)

 // 2. 暖赤红四坡顶与左凸翼支坡（7级台阶坡面 + 屋脊压顶，总顶高 12.70，升幅 2.19）
 const tiers=7,yRoof=10.55,dh=1.97/tiers
 for(let i=0;i<tiers;i++){
  let f=i/tiers,wM=21.88-8.20*f,dM=9.09-8.20*f,wL=8.18-8.20*f
  let zFront=-0.45+dM*0.5,col=tint(roofBase,0.96+f*0.14+(i%2)*0.015)
  B(0,-0.45,yRoof+i*dh,wM,dM,dh,col,pantile,0)
  B(-6.85,zFront+0.45,yRoof+i*dh,wL,0.90,dh,col,pantile,1)
 }
 B(0,-0.45,12.52,13.70,0.60,0.18,ridgeCol,roof)
 B(-6.85,0.295,12.52,0.60,0.89,0.18,ridgeCol,roof)

 // 3. 东向主立面（+z）：左凸翼双列黑框窗、中偏左退凹门洞、右端三层宽窗
 const winY=[0.88,4.30,7.72]
 at(0,4.455,0,()=>{
  for(let j=0;j<3;j++){
   framedWin(-8.85,winY[j],1.25,1.78,2,false,0.22+j*0.24)
   framedWin(-5.75,winY[j],3.00,1.78,3,true,0.68-j*0.20)
  }
 })
 at(0,3.555,0,()=>{
  // 右端宽窗与窗间浅灰竖向饰带
  for(let j=0;j<3;j++){
   framedWin(6.65,winY[j],4.10,1.78,4,true,0.28+((j+1)%3)*0.24)
  }
  B(6.65,0.02,2.68,4.10,0.04,1.50,accentCol,stone)
  B(6.65,0.02,6.10,4.10,0.04,1.50,accentCol,stone)

  // 中偏左一至三层玻璃出入口门洞
  const doorY=[0.14,3.56,7.02],doorH=[2.54,2.58,2.54]
  for(let j=0;j<3;j++){
   B(-1.95,0.04,doorY[j],2.24,0.12,doorH[j],frameCol)
   B(-1.95,0.1,doorY[j]+0.06,2.10,0.06,doorH[j]-0.12,glassCol,curtain,0.72-j*0.18)
   B(-1.95,0.121,doorY[j]+doorH[j]-0.52,2.16,0.064,0.07,frameCol)
   B(-1.95,0.128,doorY[j]+0.04,0.07,0.07,doorH[j]-0.08,frameCol)
  }
  // 一层入户踏步
  B(-1.95,0.42,0,2.60,0.84,0.14,sillCol,stone)
 })

 // 4. 中偏左上下外平台与转折外挂铁梯（全构件均在 z <= 6.26）
 for(let py of [6.80,3.34]){
  B(-1.925,4.2675,py,2.75,1.425,0.22,platCol,cornice)
  B(-1.925,4.93,py+1.14,2.75,0.06,0.07,railCol,cornice)
  B(-1.925,4.93,py+0.22,2.75,0.08,0.08,railCol,cornice)
  B(-3.26,4.6775,py+1.14,0.06,0.445,0.07,railCol,cornice)
  for(let i=0;i<5;i++)B(-3.22+i*0.65,4.93,py+0.30,0.05,0.05,0.84,railCol,cornice)
 }
 // 平台外侧细钢柱
 for(let px of [-3.24,-0.62])B(px,4.90,0,0.13,0.13,6.80,steelCol,cornice)

 // 上段铁梯（三层平台向右下行至二层转折平台）
 for(let i=0;i<9;i++){
  B(-0.38+i*0.333,4.28,6.62-i*0.384,0.38,1.00,0.11,treadCol,cornice)
 }
 overheadBar(-0.55,3.72,6.90,2.45,3.72,3.44,0.12,steelCol)
 overheadBar(-0.55,4.84,6.90,2.45,4.84,3.44,0.12,steelCol)
 overheadBar(-0.55,4.86,7.96,2.45,4.86,4.50,0.06,railCol)
 overheadBar(-0.55,4.86,7.48,2.45,4.86,4.02,0.045,railCol)
 for(let i=0;i<5;i++){
  let t=0.10+i*0.20
  B(-0.25+i*0.60,4.86,6.90-3.46*t+0.06,0.045,0.045,0.97,railCol,cornice)
 }

 // 二层外挑转折平台与细钢支架
 B(3.00,4.89,3.34,1.12,2.58,0.16,platCol,cornice)
 for(let [sx,sz] of [[3.48,3.68],[3.48,6.10],[2.50,6.10]])B(sx,sz,0,0.13,0.13,3.34,steelCol,cornice)
 B(3.52,4.89,4.46,0.06,2.58,0.07,railCol,cornice)
 B(3.52,4.89,3.98,0.052,2.58,0.05,railCol,cornice)
 B(2.97,6.15,4.46,1.04,0.06,0.07,railCol,cornice)
 B(2.97,6.15,3.98,1.04,0.052,0.05,railCol,cornice)
 for(let lz of [3.68,4.90,6.12])B(3.52,lz,3.50,0.044,0.044,0.96,railCol,cornice)

 // 下段转折铁梯（二层转折平台折返向左下行至地面）
 for(let i=0;i<9;i++){
  B(2.28-i*0.333,5.60,3.16-i*0.375,0.38,1.00,0.11,treadCol,cornice)
 }
 overheadBar(2.45,5.06,3.44,-0.55,5.06,0.08,0.12,steelCol)
 overheadBar(2.45,6.14,3.44,-0.55,6.14,0.08,0.12,steelCol)
 overheadBar(2.45,6.16,4.50,-0.55,6.16,1.14,0.06,railCol)
 overheadBar(2.45,6.16,4.02,-0.55,6.16,0.66,0.045,railCol)
 for(let i=0;i<5;i++){
  let t=0.10+i*0.20
  B(2.15-i*0.60,6.16,3.44-3.36*t+0.06,0.045,0.045,0.97,railCol,cornice)
 }
 B(-1.25,5.60,0,1.48,1.32,0.08,sillCol,stone)

 // 5. 北侧山墙立面（+x，照片右侧可见：两列叠窗与前侧浅灰竖带）
 at(10.40,-0.45,H,()=>{
  B(-1.30,0.015,0.50,1.58,0.03,9.08,accentCol,stone)
  for(let j=0;j<3;j++){
   framedWin(-1.30,winY[j],1.46,1.78,2,true,0.34+j*0.20)
   framedWin(1.70,winY[j]+0.03,0.88,1.72,1,false,0.62-j*0.18,sash)
  }
 })

 // 6. 南侧山墙立面（-x，与北侧呼应）
 at(-10.40,0,-H,()=>{
  B(1.25,0.015,0.50,1.58,0.03,9.08,accentCol,stone)
  for(let j=0;j<3;j++){
   framedWin(1.25,winY[j],1.46,1.78,1,false,0.26+j*0.22,sash)
   framedWin(-2.05,winY[j]+0.03,0.88,1.72,1,false,0.58-j*0.16,sash)
  }
 })

 // 7. 西侧背面立面（-z：四列教室窗与三层通长窗台线）
 at(0,-4.455,PI,()=>{
  for(let j=0;j<3;j++){
   B(0,0.08,winY[j]-0.10,17.80,0.22,0.10,sillCol,cornice)
   for(let i=0;i<4;i++){
    let wx=-7.20+i*4.80
    B(wx,0.04,winY[j],2.90,0.12,1.74,frameCol)
    B(wx,0.106,winY[j]+0.07,2.76,0.06,1.60,glassCol,sash,0.18+((i+j)%4)*0.21)
   }
  }
 })

 // 8. 四角立面落水管与檐下汇水弯头
 for(let [px,pz] of [[10.33,3.62],[-10.33,4.52],[-10.33,-4.52],[10.33,-4.52]]){
  B(px,pz,0.06,0.11,0.11,10.12,pipeCol,cornice)
  B(px,pz,10.18,0.14,0.22,0.28,pipeCol,cornice)
 }
}

// 园方设施页，面向蓝色圆场。屋脊和角柱上的棕榈叶分开做。
function gardenPlay(){
 const white=0xf4efdd,shade=0xd7ccb6,oak=0xbb9061,deck=0x967049,dark=0x614337
 const slide=0xf0f3ef,side=0xe2e6de,lip=0xd2d9d6,blue=0x325ba0
 const rope=0xcab79b
 cover(-.575,-.07,8.005,2.055,0,.6)
 for(let [x,z,w,d] of [[-3.88,1.753,1.31,2.23],[-.45,1.115,1.18,1.835],[2.65,1.562,1.58,2.299],[4.554,4.695,1.428,9.656]])cover(x,z,w,d,0,.417)
 // 斜面沿着真实的端点接缝，避免从滑梯侧边看到踏步断面。
 function sheet(x,z,y,u,v,h,d,t,c){
  const run=hypot(u-x,v-z)
  B((x+u)/2,(z+v)/2,(y+h-t)*.5,hypot(run,h-y)+.014,d,t,c,overheadSteel,atan2(h-y,run),atan2(z-v,u-x))
 }
 function palm(x,z,y,h,s,turn){
  B(x,z,y,.081,.08,h,0x7b8573)
  B(x,z,y+h-.134,.133,.133,.19,0x187355)
  at(x,z,turn,()=>{
   for(let k=0;k<5;k++){
    const a=k*TAU/5,dx=cos(a)*s,dz=sin(a)*s,b=y+h+.147*s+.05*sin(k*3)
    const c=[0x26ac70,0x168564,0x3cbb7f,0x299458,0x249f76][k]
    sheet(0,0,y+h-.031,dx*.482,dz*.482,b,.235*s,.061,c)
    sheet(dx*.474,dz*.474,b,dx*.94,dz*.94,b-s*.336,.194*s,.066,tint(c,.94))
   }
   B(0,0,h+y-.035,.164,.169,.147,0x3dac60)
  })
 }
 function tower(x,half,e,top,style){
  at(x,-.227,0,()=>{
   for(let a of duo)for(let b of duo){
    let u=a*half,v=b*.663
    B(u,v,0,.109,.109,e+.03,white)
    B(u,v,.034,.149,.146,.123,0xad9b85)
    B(u,v,e-.232,.158,.164,.168,shade)
    B(u,v,1.259,.153,.146,.202,oak)
   }
   B(0,0,1.294,2*half+.069,1.398,.158,deck)
   for(let s of duo)B(s*half,0,e-.126,.158,1.594,.142,oak)
   if(style===1){
    for(let j=0;j<5;j++)B(0,0,e+j*.095,1.686-j*.296,1.715-j*.297,.101,tint(0xbdb3a6,1+j*.027),roof)
    B(0,0,e-.091,1.723,1.754,.119,0xefe8da,cornice)
    return
   }
   const c=style?0xe6bd7e:0xd8ccad,fl=style?0xc39460:0xeae4cd
   for(let s of duo){
    let p=.892*s
    if(style){
     sheet(0,p,e,0,0,top,1.808,.133,c)
     for(let j=-3;j<=3;j++)sheet(j*.238,p,e+.071,j*.238,0,top+.071,.018,.021,0xcda575)
     B(0,p,e-.109,1.847,.093,.135,fl,cornice)
    }else{
     sheet(p,0,e,0,0,top,1.781,.118,c)
     for(let v of duo)sheet(p,v*.879,e-.029,0,v*.879,top,.1,.13,fl)
     B(p,0,e-.097,.086,1.817,.145,fl,cornice)
    }
    at(0,0,style?s*H:s<0?PI:0,()=>{
     for(let i=0;i<4;i++)B(0,.648,e+(top-e)*.218*i,1.584-i*.358,.089,(top-e)*.221,i%2?0x967757:0x9f805e)
     B(0,.719,e-.068,1.58,.121,.126,fl)
     B(0,.704,e+.018,.079,.062,.396,fl)
    })
   }
   B(0,0,top-.06,style?1.846:.123,style?.123:1.808,.158,fl,cornice)
  })
 }
 tower(-3.847,.674,3.205,3.79,0)
 tower(-.45,.617,2.886,3.411,1)
 tower(2.65,.687,3.206,3.707,2)
 for(let p of [[-4.523,-.892,3.201,.376,.434,.4],[-3.173,.439,3.218,.048,.499,-.1],[-1.074,-.892,2.886,.764,.532,.146],[.167,-.892,2.886,.651,.43,.72],[1.964,.441,3.206,.123,.57,.421],[2.491,-.892,3.73,.411,.558,.747]])palm(...p)
 // 左桥为白木栏，另一段是配蓝色滚筒的绳桥。
 for(let [lo,hi,pale] of [[-3.17,-1.067,true],[.168,1.963,false]]){
  let center=(lo+hi)/2,span=hi-lo
  B(center,-.207,1.312,span,1.05,.131,deck)
  for(let z of [-.83,.39]){
   B(center,z,1.414,span,.113,.096,pale?white:oak)
   B(center,z,2.54,span,.079,.095,pale?white:shade)
   if(pale){
    B(center,z,1.895,span,.074,.1,shade)
    for(let j=0;j<9;j++){
     let x=lo+(j+.5)*span/9
     B(x,z+.042,1.398,.116,.071,1.397,white)
     B(x,z+.041,2.79,.078,.077,.066,white)
    }
   }else{
    for(let j=0;j<5;j++){
     let x=lo+j*span/5,u=x+span/5
     overheadBar(x,z,1.496,u,z,2.596,.032,rope)
     overheadBar(u,z+.012,1.513,x,z+.012,2.563,.032,rope)
    }
    B(center,z,2.123,span,.044,.043,rope)
   }
  }
 }
 for(let i=0;i<4;i++){
  B(1.139,.507,1.328+.209*i,.236,.215,.181,i%2?blue:0x4679ab)
  B(1.139,.51,1.298+.209*i,.161,.163,.039,0xe4b962)
 }
 B(1.139,.485,1.19,.082,.074,1.357,0xa79780)
 B(-4.522,-.24,2.312,.067,1.379,.09,white)
 for(let i=0;i<5;i++)B(-4.526,-.715+.244*i,1.452,.061,.106,.893,white)
 for(let i=0;i<7;i++)B(-.45,2.05-i*.25,.105+i*.191,.982,.236,.079,i%2?oak:deck,cornice)
 for(let s of duo){
  let x=-.45+s*.527
  overheadBar(x,2.14,.059,x,.381,1.353,.124,dark)
  overheadBar(x,2.14,.877,x,.381,2.241,.076,white)
  B(x,2.12,0,.088,.09,.938,white)
  B(x,2.12,.926,.11,.111,.085,oak)
  for(let i=1;i<=4;i++)B(x,2.133-i*.332,.057+i*.249,.043,.047,.837,shade)
 }
 // 暗红色过渡筒与白色开口。压圈沿筒壁收口。
 const tube=[[-3.847,.318,1.942],[-3.847,.914,1.847],[-3.908,1.488,1.536],[-4.017,2.484,.747],[-4.021,3.019,.616]]
 for(let i=0;i<12;i++){
  const a=(i+.5)*TAU/12,ox=.49*sin(a),oy=.474*cos(a)
  for(let j=1;j<tube.length;j++){
   const [x,z,y]=tube[j-1],[u,v,h]=tube[j]
   overheadBar(x+ox,z,y+oy,u+ox,v,h+oy,.268,j===1?0x872f33:j===2?0xa74c45:i%3?slide:side)
  }
  B(-4.021+ox*1.118,3.028,.554+oy*1.134,.296,.157,.171,0xf5f4ed,overheadSteel,-a)
  B(-4.021+ox*.846,2.844,.576+oy*.835,.263,.279,.094,i<3||i>8?0x889698:0xb2bfbd,overheadSteel,-a)
 }
 for(let [x,z,y] of tube.slice(1,-1)){
  for(let j=0;j<10;j++){
   let a=(j+.5)*TAU/10
   B(x+.594*sin(a),z,y+.597*cos(a)-.097,.226,.091,.196,z<1.44?0x78312d:0xc0c6bf,6)
  }
 }
 for(let s of duo)B(-4.021+s*.316,2.843,.018,.109,.15,.297,0xb9b4a2)
 // 双道滑梯的落地段由陡转平。
 const run=[[.318,1.412],[.826,1.348],[2.489,.289],[2.791,.194],[3.084,.185]]
 for(let j=1;j<run.length;j++){
  let [z,y]=run[j-1],[v,h]=run[j]
  for(let s of duo)sheet(2.65+s*.324,z,y,2.65+s*.324,v,h,.651,.088,side)
  for(let s of [-1,0,1]){
   let x=2.65+s*.652
   sheet(x,z,y+.073,x,v,h+.073,.077,.229,slide)
   overheadBar(x,z,y+.189,x,v,h+.189,.064,0xf5f6f1)
  }
 }
 for(let s of duo){
  B(2.65+s*.554,2.915,.029,.122,.219,.13,lip)
  overheadBar(2.65+s*.65,.428,2.184,2.65+s*.65,.837,1.525,.073,white)
 }
 B(2.65,.414,2.526,1.351,.083,.087,white)
 gardenNetBridge()
}

// 从木堡侧面接出的编织网筒在角柱之间转弯，末端降到沙地边。
function gardenNetBridge(){
 const red=0xb62a32,cap=0x8c3035,rope=0xe4d6bd,knotted=0x624d49
 const track=[[3.322,-.223,2.077,0],[3.746,-.219,2.056,.021],[4.157,-.091,2.113,.612],[4.427,.231,2.211,1.116],[4.513,.736,2.209,H],[4.516,1.467,2.056,H],[4.516,2.349,1.813,H],[4.516,3.241,1.627,H],[4.516,4.007,1.686,H],[4.516,4.747,1.717,H],[4.516,5.446,1.684,H],[4.516,6.061,1.881,H],[4.516,6.731,2.093,H],[4.516,7.462,1.909,H],[4.516,8.16,1.564,H],[4.516,8.607,1.27,H]]
 const point=(row,t)=>{
  let [x,z,y,a]=row,r=sin(t)*.55
  return [x-r*sin(a),z+r*cos(a),y+.592*cos(t)]
 }
 function join(a,b,q,c){overheadBar(...a,...b,q,c)}
 for(let j=0;j<track.length;j++){
  let row=track[j],next=track[j+1],rim=j===0||j===4||j===7||j===9||j===12||!next
  const color=j<=5?rope:knotted
  for(let n=0;n<12;n++){
   let u=n*TAU/12,v=(n+1)*TAU/12
   let a=point(row,u),b=point(row,v)
   join(a,b,rim?.042:.029,rim?(j===0?0x9e8061:red):color)
   if(!next)continue
   join(a,point(next,u),n%3===0?.038:.024,color)
   if(n%2===0||j>=4)join(a,point(next,j%2?v:u-TAU/12),.022,j<=5?0xc5b69c:0x846964)
  }
 }
 for(let j of [4,7,9,12,15]){
  const [x,z,y]=track[j]
  for(let t of duo){
   const u=x+.584*t
   B(u,z,0,.078,.081,y+.362,red)
   B(u,z,y+.351,.093,.094,.065,cap)
   B(u,z,y-.036,.094,.091,.089,cap)
   B(u,z,0,.114,.11,.102,0x948e7d)
  }
  B(x,z,y-.643,1.216,.071,.068,red)
 }
 for(let s of duo){
  const x=4.516+s*.55
  for(let j=0;j<3;j++)overheadBar(x,8.607,1.29-j*.227,x,9.464,.593-j*.222,.047,knotted)
  B(x,9.464,0,.082,.082,.739,red)
 }
 for(let j=0;j<6;j++)B(4.516,8.675+j*.156,.624-j*.102,1.111,.091,.053,0x87554c)
}

// 苏大园内两层红砖白窗小楼：正面 +z 朝南，临街侧面 -x 朝西，不含西侧白色附楼与花草
function gardenBrickHouse(){
 const brickMain=0xbc674a,brickBand=0xa8583e,brickLintel=0x9f4f38
 const plinthCol=0x8f8a7f,eaveLow=0xb8b2a6,eaveTop=0xc9c3b6
 const roofBase=0x887465,ridgeCol=0x7c6a5d,triRed=0xd45b52
 const winWhite=0xf3f0e6,sillCol=0xdad5c8,eastFrame=0x3c3f41,ironCol=0x222629
 const glassSouth=0x3b5362,glassEast=0x2e4351,doorWood=0x5c3e30
 const stepTop=0xd2ccc0,stepLow=0xc3bdb0,pipeCol=0x4a5055

 const W=9.9,D=10.7,F=3.62,wallH=F*2 // 两层层高 3.62，墙顶 y=7.24

 // 地面主体树障覆盖与接触阴影（不侵入东侧街面与南侧步道）
 cover(0,0,W+.3,D+.3)

 // 1. 墙脚勒脚、两层暖红砖主体、层间砖带与双层混凝土挑檐
 B(0,0,0,W+.12,D+.12,.52,plinthCol,stone)
 B(0,0,.52,W,D,wallH-.52,brickMain,fired)
 B(0,0,F-.07,W+.10,D+.10,.14,brickBand,fired)
 B(0,0,wallH-.06,W+.32,D+.32,.14,eaveLow,cornice)
 B(0,0,wallH+.08,W+.86,D+.86,.18,eaveTop,cornice)

 // 2. 灰棕色浅坡四坡顶（6级台阶收分 + 短脊，最高 y=9.34）与南侧小三角浅红装饰
 const roofY=wallH+.26,roofSteps=6,stepH=.28
 for(let i=0;i<roofSteps;i++){
  let t=i/roofSteps
  let rw=10.90-9.40*t,rd=11.70-9.40*t
  B(0,0,roofY+i*stepH,rw,rd,stepH,tint(roofBase,1+t*.10+(i%2)*.015),pantile,1)
 }
 B(0,0,roofY+roofSteps*stepH,.90,1.70,.16,ridgeCol,roof)
 // 南坡上部四级退台浅红三角装饰（严格贴合四坡台阶、无共面穿插）
 B(0,3.84,8.35,3.20,.78,.28,triRed,roof)
 B(0,3.06,8.63,2.15,.78,.28,triRed,roof)
 B(0,2.28,8.91,1.15,.78,.28,triRed,roof)
 B(0,1.36,9.19,.48,1.06,.13,triRed,roof)

 // 局部辅助：白框小木窗（框外置、玻璃严格在砖墙之外、配外挑窗台板）
 function whiteWin(lx,wy,w,h,v){
  B(lx,.025,wy-.07,w+.24,.07,h+.18,winWhite,cornice)
  B(lx,.085,wy,w,.07,h,glassSouth,sash,v)
  B(lx,.11,wy-.16,w+.36,.24,.10,sillCol,cornice)
 }

 // 局部辅助：沿街深框长条窗（配砖过梁、外挑石灰窗台板，一楼加黑铁格栅）
 function streetWin(lx,wy,h,v,grille){
  B(lx,.025,wy-.05,1.16,.07,h+.12,eastFrame,0)
  B(lx,.085,wy,1.00,.07,h,glassEast,sash,v)
  B(lx,.11,wy-.15,1.32,.24,.12,sillCol,cornice)
  B(lx,.03,wy+h+.07,1.24,.08,.18,brickLintel,fired)
  if(grille){
   for(let oz of [-.34,0,.34])B(lx+oz,.155,wy-.02,.04,.045,h+.05,ironCol,0)
   B(lx,.165,wy+h*.32,1.08,.045,.045,ironCol,0)
   B(lx,.165,wy+h*.68,1.08,.045,.045,ironCol,0)
  }
 }

 // 3. 南立面（+z，主立面）：二楼三扇白框小木窗、一楼两侧白窗、居中木门亮窗与石灰门槛台阶
 at(0,D*.5,0,()=>{
  const bays=[-3.15,0,3.15],v2=[.22,.58,.34]
  for(let i=0;i<3;i++)whiteWin(bays[i],4.66,1.28,1.66,v2[i])
  whiteWin(-3.15,1.22,1.28,1.64,.46)
  whiteWin(3.15,1.22,1.28,1.64,.28)
  // 居中入口木门、门头亮窗与二级石灰门槛台阶（最外 z=5.97<=6）
  B(0,.03,.36,1.60,.08,2.74,winWhite,cornice)
  B(0,.085,.36,1.32,.07,1.98,doorWood,0)
  B(0,.085,2.40,1.32,.07,.60,glassSouth,sash,.66)
  B(0,.13,3.10,1.84,.28,.14,sillCol,cornice)
  B(0,.22,0,2.04,.46,.36,stepTop,stone)
  B(0,.52,0,2.24,.20,.18,stepLow,stone)
  // 南西角竖向落水管
  B(-4.68,.08,.12,.10,.10,7.02,pipeCol,0)
  B(-4.68,.20,7.14,.14,.28,.14,pipeCol,0)
 })

 // 4. 西立面（-x，临街侧墙）：二楼三扇长条窗、一楼三扇加黑铁格栅、南端空调外机、石灰台阶与落水管
 at(-W*.5,0,-H,()=>{
  const bays=[-3.15,0,3.15],v2=[.30,.64,.20],v1=[.52,.24,.42]
  for(let i=0;i<3;i++){
   streetWin(bays[i],4.48,2.00,v2[i],false)
   streetWin(bays[i],1.06,1.94,v1[i],true)
  }
  // 临街南端低位空调外机、支架与白色弯管（最外 x=5.47<=5.59）
  B(-4.38,.28,.66,.86,.48,.66,0xefece2,condenser)
  B(-4.38,.24,.60,.88,.44,.06,0x52565a,0)
  B(-4.72,.07,1.32,.07,.07,1.43,0xeae7de,0)
  B(-4.56,.07,2.75,.36,.07,.07,0xeae7de,0)
  // 西墙根石灰台阶踏石（最外 x=5.48<=5.59）
  B(-1.62,.26,0,1.34,.48,.22,stepLow,stone)
  B(-1.62,.27,.22,1.40,.52,.06,stepTop,cornice)
  // 西北角落水管、檐下弯头与底口
  B(4.86,.09,.14,.11,.11,7.00,pipeCol,0)
  B(4.86,.20,7.14,.16,.30,.14,pipeCol,0)
  B(4.86,.16,.08,.12,.20,.12,0x3f4448,0)
 })

 // 5. 北立面（-z，背墙）：三开间二楼白窗、一楼双窗与后门门槛
 at(0,-D*.5,PI,()=>{
  const bays=[-3.15,0,3.15],v2=[.18,.44,.26]
  for(let i=0;i<3;i++)whiteWin(bays[i],4.66,1.28,1.66,v2[i])
  whiteWin(-3.15,1.22,1.28,1.64,.32)
  whiteWin(3.15,1.22,1.28,1.64,.16)
  B(0,.06,.34,1.18,.08,2.24,doorWood,0)
  B(0,.10,2.58,1.44,.20,.14,sillCol,cornice)
  B(0,.20,0,1.56,.40,.34,stepTop,stone)
 })

 // 6. 东立面（+x，朝向院内）：简洁对称两列白窗
 at(W*.5,0,H,()=>{
  whiteWin(-2.25,4.66,1.16,1.66,.24)
  whiteWin(2.25,4.66,1.16,1.66,.48)
  whiteWin(-2.25,1.22,1.16,1.64,.36)
  whiteWin(2.25,1.22,1.16,1.64,.18)
 })
}

// 西院宿舍：东端白色山墙上只有中间一列小窗，红瓦两坡顶和山墙齐平。
// 方塔西巷的宿舍群。朝巷一侧是东山墙，坡顶和楼层以校方航拍为准。
function gardenResidence(i){
 const num=16-i,plaster=[0,0xf6f3eb,0xf7f6ed,0xded8ce][i],tile=[0,0xbb5940,0xd16e49,0xc56141][i]
 const w=27.76,d=11.174,F=3.193,base=.43,alum=0xe8e6da,metal=0x5b574f,pipe=0xd5d4c9
 const linens=[
  [1,1,2,0x353946],[1,1,0,0xeee9de],[1,2,1,0x657e95],[1,2,-2,0xc17270],[1,3,3,0xe5ded2],
  [2,2,3,0xc7daed],[2,2,1,0x41454b],[2,1,1,0xf3eada],[2,3,-1,0x688a97],
  [3,1,2,0xe9d7bc],[3,2,-1,0x526e82]
 ]
 const facadeY=13.35,frame=0x928c81,glass=0x35454a
 cover(0,0,27.88,11.289)
 westDormEdges(w,d,i)
 B(0,0,0,w+.126,d+.135,base+.018,0xaaa093,stone)
 B(0,0,base,w,d,facadeY-base,plaster)
 // 西侧背光较重，本13在2017年的照片里呈灰褐色。本14、15是刷白的外墙。
 if(i===3)B(0,0,.397,w+.059,d+.052,2.871,0xb8aea1,stone)
 function win(x,y,width,hi,v,barred){
  B(x,.037,y-.045,width+.116,.139,hi+.084,frame)
  B(x,.122,y,width,.098,hi,glass,51,barred?-v:v)
  B(x,.127,y-.126,width+.201,.314,.123,0xc1b9aa,cornice)
 }
 function entrance(main){
  const f=main?2.02:2.45,v=main?3.194:3.143,ww=main?3.056:3.617
  B(0,.045,0,f+.19,.198,v+.143,0x948d7d)
  B(0,.142,.077,f,.139,v-.066,alum)
  B(0,.225,2.487,f-.134,.047,.609,0x293638,pane,.066)
  for(let p of duo){
   B(p*f*.249,.227,.236,f*.5-.125,.065,2.148,0x36494d,pane,.35)
   B(p*.113,.298,1.144,.052,.083,.447,metal)
  }
  B(0,.301,.007,f+.278,.716,.116,0xbeb5a9,stone)
  B(0,.688,3.376,ww,1.554,.182,i===3?0xb7a68d:alum,cornice)
  B(0,1.484,3.368,ww+.092,.106,.291,i===3?0x958471:alum,cornice)
  B(0,.71,3.551,ww-.112,1.402,.073,0x999388,roof)
  if(main){
   B(0,.211,3.257,1.169,.149,.106,0xffefd3,bulb,.69)
   B(-2.092,.065,2.466,.976,.143,.596,0x334362)
   lettering(-2.092,.164,2.766,'本'+num,.867,.322,0xf6ede3)
   // 各楼巷口的弯臂灯做成三段像素折线，灯罩有外翻边。
   B(2.269,.148,3.246,.113,.225,.718,metal)
   B(2.269,.718,3.875,.098,1.179,.099,metal)
   B(2.269,1.32,3.672,.108,.115,.288,metal)
   B(2.269,1.32,3.491,.327,.332,.217,0x4d4c47)
   B(2.269,1.32,3.422,.581,.576,.081,0x575451)
   B(2.269,1.32,3.338,.391,.394,.094,0xf0e4c6,bulb,.86)
  }
 }
 // 朝南的生活窗能看到晾晒架，朝北的房间从树间能辨出防护条。
 for(let s of duo){
  at(0,s*d/2,s<0?PI:0,()=>{
   for(let j=0;j<4;j++)for(let k=-3;k<=3;k++){
    const x=3.708*k,y=base+j*F,v=(((k+3+i)*13+j*7+(s<0?9:0))%31+1)/33,south=s>0
    if(!j&&!k&&south&&i!==3){entrance(false);continue}
    const width=south?2.026:1.923
    win(x,y+.733,width,1.779,v,!j)
    const dx=i===3?1.406:-1.394
    const hasAC=(south&&j!==0)&&!(i===3&&k===-1&&j===3)||(!south&&k%2!==0&&j<3)
    if(hasAC){
     const h=y+.681+(i===3?.32:0)
     B(x+dx,.383,h,.803,.617,.592,0xece7dc,condenser,v)
     B(x+dx,.37,h-.085,.851,.742,.095,0x746e60,cornice)
    }
    if(south&&j>0){
     const h=y+.873
     B(x,.936,h,2.372,.054,.053,metal)
     for(let e of duo)B(x+e*.964,.534,h-.026,.056,.878,.066,0x756b61)
     // 局部晾晒衣物只加在实景中有晾衣杆的楼面。
     const match=linens.find(([a,b,c])=>a===i&&b===j&&c===k)
     if(match){
      let p=x+(v-.42)*.862,col=match[3]
      B(p,.941,h-.89,.642,.078,.932,col)
      if(v<.49)B(p,.937,h-.306,1.111,.064,.245,col)
      else B(p,.987,h-.719,.683,.064,.104,tint(col,.788))
      if(k===1||k===2)B(p-.532,.938,h-.606,.228,.08,.629,i===1?0xcaa69b:0xebeadf)
     }
    }
   }
   for(let p of [-12.987,-5.487,5.513,12.901]){
    B(p,.145,.254,.119,.139,13.104,pipe,cornice)
    B(p,.11,12.811,.207,.334,.563,pipe,cornice)
   }
  })
  at(s*w/2,0,s*H,()=>{
   for(let j=0;j<4;j++){
    if(s>0&&!j){entrance(true);continue}
    win(0,base+F*j+.77,i===3?1.322:1.274,1.627,.736-j*.159,s<0&&!j)
   }
   B(0,.033,13.971,.384,.108,.523,0x8b8178,screenWall)
   if(i===3)for(let j=1;j<=3;j++)B(0,.041,base+j*F-.164,11.054,.067,.053,0xbbb4a9)
  })
 }
 const n=10,dh=.249
 for(let j=0;j<n;j++){
  let h=facadeY+j*dh,depth=d*(1-j/n)
  B(0,0,h,w-.003*j,depth,dh+.012,plaster)
  for(let s of duo){
   B(0,s*depth*.5,h+.199,w+.729,.717,dh+.087,tint(tile,.945+.088*j/n),pantile)
   for(let t of duo)B(t*(w*.5+.163),s*depth*.5,h-.149,.39,.67,.393,0xe2d1ba,cornice)
  }
 }
 B(0,0,16.028,w+.842,.637,.27,tint(tile,.781),pantile)
 for(let x of [-11.6,-4.471,6.53,11.184])B(x,x<0?-3.093:3.142,14.633,.189,.238,.632,0x857364,cornice)
}

// 方塔西侧。园门上方题字按校方《苏大幼儿园》，灰瓦屋与西侧红顶教室分开。
function kinderCourtyard(){
 const lime=0xf5f1e4,ash=0x5a5451,timber=0x91392c
 const state=seed
 reserve(-103.5,-403.842,43.69,48.761)
 rect(-104.12,-401.996,41.3,41.051,'#c5bbaa',0,.71)
 at(-120.26,-392.17,H,kinderMain)
 at(-119.793,-412.992,0,gardenBrickHouse)
 at(-120.389,-405.442,0,()=>{
  for(let s of duo)B(s*1.645,-1.423,0,.154,.27,3.391,lime)
  B(0,0,3.368,3.604,4.724,.242,0xe9dfce,cornice)
  for(let s of duo)B(s*1.73,0,3.566,.143,4.661,.61,0xbd6757)
 })
 // Utility wing along the narrow north lane. A white gable sits above the two red bands.
 at(-104.172,-420.943,H,()=>{
  cover(0,0,9.911,12.907)
  B(0,0,0,9.904,12.903,.472,0x968e87,stone)
  B(0,0,.472,9.847,12.829,8.834,lime)
  for(let n=0;n<2;n++)B(0,0,3.082+n*3.114,9.975,12.94,.239,0x974641,cornice)
  for(let s of duo){
   at(0,s*6.417,s<0?PI:0,()=>{
    for(let i=0;i<3;i++)B(-1.66,.056,.962+i*3.104,i===2?1.423:.968,.158,1.312,0x334044,sash,.143+i*.291)
    if(s>0){
     B(1.011,.092,.057,2.705,.216,2.52,0x513934,40,.374)
     B(.912,.665,2.714,3.782,1.633,.291,ash,pantile)
     for(let i=0;i<2;i++)B(1.423,.562,4.285+i*2.86,3.313,1.132,.243,ash,pantile)
    }
   })
   at(s*4.919,0,s*H,()=>{
    for(let i=-2;i<=2;i++)for(let j=s>0?1:0;j<2;j++)B(i*2.252,.049,.954+j*3.115,i%2?.786:1.482,.146,1.416,0x313739,sash,.327+j*.214)
    B(0,.421,5.797,11.248,.895,.216,ash,pantile,1)
    for(let t of duo)B(.965*t,.046,7.302,.697,.133,1.021,0x42332f)
   })
  }
  for(let i=0;i<7;i++){
   let w=9.867-i*1.417
   B(0,0,9.3+i*.325,w,12.808,.329,lime)
   for(let s of duo)B(w*s*.5,0,9.325+i*.325,.847,13.365,.319,0x897971,pantile,1)
  }
  B(0,0,11.547,.823,13.514,.204,0x77645b,cornice)
 })
 // The small timber court. Lattice screens face the yard. Keep the roof crest light.
 const hall=(w,d,entry=false)=>{
  cover(0,0,w,d)
  B(0,0,0,w,d,.367,0xc1b7ab,stone)
  for(let s of duo){
   B(s*(w*.5-.169),0,.352,.337,d,4.658,lime)
   for(let i=0;i<7;i++)B(s*(w*.5-.168),0,5.007+i*.38,.335,d*(1-i/7),.389,lime)
   at(0,s*(d*.5-.36),s>0?0:PI,()=>{
    B(0,0,4.101,w,.625,1.016,timber)
    for(let t of duo){
     let l=w*.5-1.75
     B(t*(1.514+l*.5),0,.33,l,.293,.935,timber)
     B(t*(1.514+l*.5),0,1.263,l,.236,2.874,0x843024,40,.452)
     for(let k of [1.578,1.566+l/2,w/2-.494])B(t*k,.164,.364,.223,.252,4.137,0x622c24)
    }
    if(!entry)B(0,0,.369,3.111,.24,3.86,0x843127,40,.59)
   })
  }
  B(0,0,4.924,w,d,.47,timber)
  wuRoof(w+1.085,d+1.891,5.482,2.388,.514,.297,0x44423f,gardenRidge)
  gardenHallFrame(w,d,entry)
 }
 at(-101.739,-396.563,0,()=>hall(13.694,9.384))
 at(-101.771,-383.315,0,()=>hall(13.664,6.358,true))
 at(-108.204,-389.722,H,()=>hall(5.057,4.724))
 kinderBoundary()
 // Blue play circle on the east side. The southern slide has two white chutes.
 rect(-89.893,-391.391,13.978,21.628,'#b9b5af',0,.375)
 B(-89.281,-395.274,.002,12.708,22.774,.035,0xb0ada5,53)
 at(-89.507,-384.471,PI,gardenPlay)
 nurseryPath()
 kindergartenShade()
 at(-84.081,-405.236,-H,nurseryTreeFort)
 gardenShadeEdge()
 seed=state
}

// 东15对面的柏树贴近桥北缘，桥东端还能看见一棵阔叶树。
// 老照片里的南侧绿篱低于扶手，给楼门和原有两侧的小路留出开口。
function eastFifteenPlanting(){
 function cypress(x,z,h,start,r,t){
  const green=[0x326049,0x355a3f,0x315442,0x416749][t%4]
  B(x,z,0,.372,.367,h*.843,0x695748)
  soft(x,z,3.048*r,2.764*r,0,1.02);soft(x,z,.674,.702)
  busy.push([x,z,r*.971]);treeCount++
  for(let i=0;i<6;i++){
   const y=start+(h-start)*i/6
   const a=r*[.734,.963,1,.77,.496,.241][i]
   const dx=.153*sin(i+t),dz=-.184+.077*cos(i*3+t)
   B(x+dx,z+dz,y,a*1.717,a*1.375,(h-start)*.186,tint(green,.789+.071*i),2)
   for(let s of duo){
    const u=x+dx+s*a*.703,v=z+dz+s*a*.139*cos(i*4+s)
    B(u,v,y+(h-start)*.032,.76*a,.882*a,(h-start)*.154,tint(green,.843+.053*i+s*.033),2)
    if(i%2!==0&&i!==5)B(u+s*.08,v,y+(h-start)*.176,.441*a,.525*a,(h-start)*.084,tint(green,1.066+i*.031),2)
   }
  }
  B(x+.059,z-.092,h-.257,.247,.263,.725,tint(green,1.245),2)
  for(let s of duo){
   const u=x+s*.421*r,v=z-.139+s*.173,y=h-2.376+.415*sin(t*5.271)
   B(u,v,y,.461,.459,1.591,tint(green,1.013),2)
   B(u+s*.084,v,y+1.454,.229,.274,.657,tint(green,1.136),2)
  }
 }
 for(let [i,p] of [
  [319.637,49.466,12.552,6.768,1.21],
  [323.132,48.951,13.339,6.044,1.384],
  [326.929,48.617,11.928,5.197,1.368],
  [330.421,48.201,12.952,4.168,1.621],
  [333.78,47.752,11.915,3.73,1.463],
  [337.552,47.192,12.446,3.097,1.568],
  [341.208,46.986,12.075,2.668,1.582],
  [344.786,46.871,10.731,2.144,1.627],
  [348.329,46.634,11.924,2.124,1.714],
  [351.838,46.317,10.697,1.977,1.657]
 ].entries())cypress(...p,i)
 const prev=seed
 tree(354.87,45.921,10.984,.439,{crown:.872,trunk:.822})
 tree(321.508,42.316,13.952,.272,{crown:.614,trunk:.586})
 seed=prev
 function privet(x,z,u,v,h,b){
  const len=hypot(u-x,v-z),n=ceil(len/.736)
  at((x+u)/2,(z+v)/2,atan2(z-v,u-x),()=>{
   soft(0,0,len,b+.364,0,.653)
   B(0,0,.044,len,b*.918,.182,0x968e7a,stone)
   B(0,0,.215,len-.143,b*.841,h*.612,0x3d6141,2)
   lineOf(n,len,(p,w,i)=>{
    const c=[0x547648,0x517546,0x43693e,0x4e7146,0x5e7b43][i%5]
    B(p,0,.458,w+.041,b,h*(.43+.088*sin(i*7.729)),c,2)
    B(p+.067,.027,h*.665+.276,w*.697,b*.807,h*(.219+.066*cos(2.677*i)),tint(c,1.122),2)
   })
  })
 }
 privet(324.692,61.154,339.877,60.867,1.462,.386)
 privet(344.159,56.656,357.492,55.346,1.327,.579)
}

// 东15向桥一面，下四层的横带和高处两层的细竖框分别处理。
function eastFifteenFront(no=15){
 const frameCol=no===17?0xd5d7d0:0xc5c4be,frameDeep=no===17?0xbac0bd:0xb3b3ad,frameTop=0xd5d4cc,sillCol=0xe9e8e0
 const glassBase=0x566569,voidCol=0x1b2126,shadowCol=0x3a4044,dripCol=0x8d8e88
 const louverCol=0x434542,louverBar=0x999a92,louverFin=0x363835,aluCol=0xc9ceca
 const doorGlass=0x35505d,doorBack=0x21282f,stepCol=0xbcb9b0
 const clothCols=[0x8e3333,0xd8d6ce,0x4c6072,0xc8c3b6]
 const F=3.04,baseY=.64

 // 贴附北墙向 -z 出挑，dz0..dz1 唯一分层避免共面叠面，最北不超 0.5
 const P=(zWall,x0,x1,y,h,dz0,dz1,c,k=0,v=0)=>{
  B((x0+x1)*.5,zWall-(dz0+dz1)*.5,y,x1-x0,dz1-dz0,h,c,k,v,PI)
 }

 // 单个窗户单元：支持日夜差异亮度、局部滑窗打开与少量内侧挂物
 // 从东吴桥上看，滑开的窗扇叠在中央，细灰框后还有一层深色窗洞。
 // 东端近景逐扇排，向西被树和透视遮挡的部分用稀疏变化延续。
 function bridgeWindow(z,x0,x1,fy,j,seg,b,side){
  const h=j===5?1.682:1.817,y=fy+.631,top=fy+(j===5?1.858:1.941)
  const eastKey=b===0?0:b===1?1+side:3
  // 每行自西向东。0 合窗，1/2 开一侧，3 两侧退开，4 留一道窄缝。
  const current=[[0,4,3,2],[1,3,3,1],[3,2,3,3],[0,3,1,2],[4,1,4,0],[0,0,2,4]]
  const code=(13*j+7*b+19*side+seg*5)%23
  const mode=seg?current[j][eastKey]:[2,4,0,0,0,0,1,0,0,4,3,0,4,2,0,0,1,0,0,1,0,4,0][code]
  const tintC=[0x777e79,0x606963,0x76807a,0x4d5853,0x737e80,0x656c69][(code+j)%6]
  const light=.065+((b*13+side*7+j*17+seg*19+4)%29)/33
  const reveal=code%4===0?0x7c7d78:0x888982,rail=0x9fa49e
  const edgeL=x0+.048,edgeR=x1-.048,a=(edgeR-edgeL)*.25
  const l=edgeL+(mode===1||mode===3?a:mode===4?a*.383:0)
  const r=edgeR-(mode===2||mode===3?a:0)
  const bar=(c,start,end,depth,col,width=.047)=>P(z,c-width/2,c+width/2,start,end-start,.028,depth,col)
  P(z,x0,x1,y,h,-.015,.019,code%3?0x26302f:0x191f21)
  for(let x of [x0+.022,x1-.022])bar(x,y,y+h,.214,reveal,.056)
  for(let [start,end,s] of [[edgeL,l,-1],[r,edgeR,1]]){
   if(end-start<.079)continue
   const mid=(start+end)/2,offset=(end-start)*.31,dep=code%2===0?.071:.083
   P(z,start,end,top-.121,.074,.026,dep,0x4b4b44)
   P(z,mid+s*offset-.037,mid+s*offset+.037,y+.067,top-y-.187,.023,dep,0x484844)
   if(code%3===0)P(z,start+.023,end-.023,y+.043,.137,.021,.054,0x383a3a)
  }
  // 上亮窗比下扇深，框口留一条暗缝，台面向外收边。
  P(z,edgeL,edgeR,top+.015,y+h-top-.037,.022,.077,tint(tintC,.792),3,light*.84)
  bar((x0+x1)*.5,top+.019,y+h-.006,.132,0x9c9f98,.05)
  P(z,x0,x1,top-.023,.054,.014,.194,rail)
  P(z,x0,x1,y-.015,.065,.018,.196,0xa3a69e)
  P(z,x0,x1,y+h-.048,.051,.025,.249,0x6c6c65)
  // 中部半透明玻璃分在内外两道轨道上。最靠东的几间只拉了一半帘。
  const veil=seg?j===2&&b===1||j===3&&eastKey===1:code===5||code===14
  for(let k=0;k<4;k++){
   let p=max(edgeL+k*a,l),q=min(edgeL+(k+1)*a,r)
   if(q-p<.03)continue
   const stack=k===1&&l>edgeL+.02||k===2&&r<edgeR-.02
   const screen=veil&&(k===1||k===2)
   const dep=stack?.143:k%2?.097:.126
   const c=screen?0xb1b2ab:stack?tint(tintC,1.103):tint(tintC,k%2?.963:.887)
   P(z,p,q,y+.043,top-y-.048,.031,dep,c,3,light)
   if(screen&&q-p>.394)P(z,p+.133,p+.182,y+.071,top-y-.112,dep-.008,dep+.008,0x979d96)
   if(k>0&&p>l+.04)bar(p,y+.036,top-.01,.164,rail,.037)
  }
  if(l>edgeL+.016)bar(l,y+.03,top-.012,.202,rail,.052)
  if(r<edgeR-.016)bar(r,y+.03,top-.012,.204,rail,.052)
  if(mode===3)bar(l+.047,y+.037,top-.023,.161,0x858b89,.035)
  // 近处少数开窗可以看见白衫、藏青色衣物和一件红衣。物件收在窗框内。
  function clothes(center,span,col,long){
   const width=min(.294,span*.58),v=top-.124,shirt=long?.796:.567
   P(z,center-.018,center+.018,v-.046,.173,.024,.056,0xb4ad9a)
   P(z,center-width*.68,center+width*.68,v-.069,.054,.032,.079,0x85827a)
   P(z,center-width*.45,center+width*.45,v-shirt,shirt-.059,.031,.093,col)
   for(let s of duo){
    const u=center+s*width*.54
    P(z,u-.042,u+.042,v-.271,.184,.034,.104,tint(col,.927))
   }
   P(z,center+.026,center+.049,v-shirt+.031,shirt-.174,.089,.104,tint(col,.836))
  }
  if(seg&&b===1){
   if(side===1&&j===1){
    clothes(r+(edgeR-r)*.414,edgeR-r,0xad3839,true)
    for(let t of [.354,.642]){
     const x=edgeL+(l-edgeL)*t
     P(z,x-.046,x+.061,top-(t>.5?.452:.318),t>.5?.321:.179,.062,.118,t>.5?0xdad7ce:0x9eaa74)
    }
   }
   if(side===1&&j===0)clothes(r+(edgeR-r)*.272,edgeR-r,0xe2e3dc,true)
   if(side===0&&j===1)P(z,r+.063,edgeR-.113,top-.952,.713,.021,.078,0x33455c)
   if(side===0&&j===2){
    clothes(r+(edgeR-r)*.634,edgeR-r,0x3a6090,true)
    P(z,r+(edgeR-r)*.56,r+(edgeR-r)*.67,top-.565,.291,.091,.116,0xc6c7bc)
   }
   if(side===1&&j===3)clothes(edgeL+(l-edgeL)*.422,l-edgeL,0xc8c8bb,true)
  }else if(seg&&b===2&&j===2)clothes(edgeL+(l-edgeL)*.452,l-edgeL,0xd1cfc4,true)
  else if(mode===1&&code===6&&j<3)clothes(edgeL+(l-edgeL)*.4,l-edgeL,0xa4a699,false)
 }
 function drawWin(zWall,x0,x1,fy,j,seg,bayIdx,sideIdx){
  if(no===15)return bridgeWindow(zWall,x0,x1,fy,j,seg,bayIdx,sideIdx)
  const wy=fy+.63,wh=j===5?1.68:1.82
  const hash=(seg*37+bayIdx*23+sideIdx*13+j*19+5+(no-15)*7)%29
  const v=.08+((seg*13+bayIdx*17+sideIdx*11+j*23+3)%19)*.044
  const gCol=tint(glassBase,.93+v*.16)
  // 前景东段主开间与西段局部楼层呈现滑窗打开
  const isFgOpen=seg===1&&bayIdx===1&&j>=1&&j<=4&&(j+sideIdx)%2===0
  const isOpen=isFgOpen||hash%9===0||hash%13===2
  if(!isOpen){
   P(zWall,x0,x1,wy,wh,-.02,.155,gCol,sash,v)
   return
  }
  const ww=x1-x0,openW=ww*.33,openRight=(bayIdx+sideIdx+j)%2===0
  if(openRight){
   const sp=x1-openW
   P(zWall,x0,sp,wy,wh,-.005,.175,gCol,sash,v)
   P(zWall,sp+.01,x1,wy+.01,wh-.02,-.015,.085,voidCol,wall)
   P(zWall,sp-.03,sp+.04,wy+.01,wh-.02,.025,.205,aluCol,wall)
   if(isFgOpen||seg===1&&bayIdx===0&&j===2){
    const cx=sp+openW*.52
    P(zWall,cx-.13,cx+.13,wy+.42,wh*.56,.065,.115,clothCols[(j+sideIdx)%4],wall)
   }
  }else{
   const sp=x0+openW
   P(zWall,x0,sp-.01,wy+.01,wh-.02,-.015,.085,voidCol,wall)
   P(zWall,sp,x1,wy,wh,-.005,.175,gCol,sash,v)
   P(zWall,sp-.04,sp+.03,wy+.01,wh-.02,.025,.205,aluCol,wall)
   if(isFgOpen||seg===0&&bayIdx===3&&j===2){
    const cx=x0+openW*.48
    P(zWall,cx-.13,cx+.13,wy+.42,wh*.56,.065,.115,clothCols[(j+sideIdx+1)%4],wall)
   }
  }
 }

 // 深色竖向百叶条（含窗台高度横分条，前景宽百叶加立体斜片）
 function drawLouver(zWall,x0,x1,fy,j,heavy=false){
  const ly=j===0?.74:fy-.01,lTop=j===5?18.28:fy+2.65
  if(no===15){
   P(zWall,x0,x1,ly,lTop-ly,-.01,.117,0x363932)
   const n=j===5?13:16
   for(let i=0;i<n;i++)P(zWall,x0+.017,x1-.018,ly+(lTop-ly)*(i+.5)/n,.037,.113,.173,0x7e8077)
   P(zWall,x0,x1,fy+.533,.078,.113,.203,louverBar)
   return
  }
  P(zWall,x0,x1,ly,lTop-ly,-.01,.135,louverCol,screenWall)
  if(j<4)for(let i=0;i<8;i++)P(zWall,x0+.023,x1-.023,ly+.129+i*.328,.053,.119,.194,louverBar,wall)
  P(zWall,x0+.02,x1-.02,fy+.54,.08,.015,.185,louverBar,wall)
  if(heavy){
   P(zWall,x0+.04,x1-.04,fy+1.26,.06,.125,.22,louverFin,wall)
   P(zWall,x0+.04,x1-.04,fy+1.92,.06,.125,.22,louverFin,wall)
  }
 }

 // 公共水平框架：顶部檐底压条、五六层收进层间线、四五层粗挑线、低层楼板线与窗顶阴影
 function drawBands(zWall,xMin,xMax,doorBreakX){
  // 顶层檐底水平主框（18.51 紧贴 18.52 檐底）与滴水阴线
  P(zWall,xMin,xMax,18.24,.27,-.032,.488,frameCol,cornice)
  P(zWall,xMin,xMax,18.18,.07,.01,.435,dripCol,wall)
  // 第5与第6层之间的退凹层间横线（让上两层窄竖框更突出）
  P(zWall,xMin,xMax,15.42,.42,-.018,.255,frameDeep,stone)
  P(zWall,xMin,xMax,15.75,.10,-.008,.325,frameCol,cornice)
  // 第4与第5层之间的粗挑水平分隔框（含顶面高光与底面阴影）
  P(zWall,xMin,xMax,12.38,.38,-.032,.488,frameCol,cornice)
  P(zWall,xMin,xMax,12.75,.08,.02,.498,frameTop,cornice)
  P(zWall,xMin,xMax,12.31,.08,.01,.435,dripCol,wall)
  // 第1~3层水平楼板横框（二三层之间略加出挑强化节奏）
  for(let j=0;j<3;j++){
   const by=baseY+j*F+2.62,mid=j===1
   P(zWall,xMin,xMax,by,.42,mid?-.028:-.022,mid?.415:.365,frameCol,cornice)
  }
  // 勒脚顶细收边线（西段门洞处断开）
  P(zWall,xMin,doorBreakX??xMax,.64,.12,-.008,.325,frameCol,cornice)
  // 各层窗顶深色遮阳阴影条
  for(let j=0;j<6;j++){
   const fy=baseY+j*F,sx1=j===0&&doorBreakX!=null?doorBreakX:xMax
   const sy=j===5?18.13:fy+2.44,sh=j===5?.14:j===3?.20:.19
   P(zWall,xMin,sx1,sy,sh,-.025,.195,shadowCol,wall)
  }
 }

 const zW=-4.95
 const wPiers=[[-21.05,-20.65],[-15.215,-14.755],[-9.32,-8.86],[-3.425,-2.965],[2.47,2.93],[5.73,6.13]]
 drawBands(zW,-21.05,6.13,2.93)
 // 西段通高凸出灰色主框立柱
 for(const [px0,px1] of wPiers)P(zW,px0,px1,.65,17.84,-.04,.46,frameCol,stone)

 // 西段 4 组标准成对窗开间（左/右整窗 + 东侧百叶条 + 上两层粗竖带）
 for(let b=0;b<4;b++){
  const x0=wPiers[b][1],x1=wPiers[b+1][0]
  const divX0=x1-.84,divX1=x1-.64,mx=(x0+divX0)*.5
  // 百叶分隔细柱、低四层退凹中柱、上两层突出窄竖带中柱
  P(zW,divX0,divX1,.65,17.83,-.035,.275,frameDeep,stone)
  P(zW,mx-.12,mx+.12,.65,11.75,-.03,.235,frameDeep,stone)
  P(zW,mx-.18,mx+.18,12.80,5.70,-.038,.395,frameCol,stone)
  for(let j=0;j<6;j++){
   const fy=baseY+j*F,hi=j>=4,halfM=hi?.16:.10
   P(zW,x0-.02,divX0+.02,fy+.50,.14,-.012,.305,sillCol,cornice)
   drawWin(zW,x0-.02,mx-halfM,fy,j,0,b,0)
   drawWin(zW,mx+halfM,divX0+.02,fy,j,0,b,1)
   drawLouver(zW,x1-.66,x1+.02,fy,j,false)
   if(hi)P(zW,x0-.02,divX0+.02,fy+1.94,.07,.035,.215,frameTop,wall)
  }
 }

 // 西段靠错位处单开间 W0（底部简化为平齐凹门洞，二至六层单窗+百叶）
 P(zW,4.87,5.07,3.28,15.20,-.035,.275,frameDeep,stone)
 for(let j=1;j<6;j++){
  const fy=baseY+j*F
  P(zW,2.91,4.89,fy+.50,.14,-.012,.305,sillCol,cornice)
  drawWin(zW,2.91,4.89,fy,j,0,4,0)
  drawLouver(zW,5.05,5.75,fy,j,false)
  if(j>=4)P(zW,2.91,4.89,fy+1.94,.07,.035,.215,frameTop,wall)
 }
 // 底部简化门洞（无外凸楼梯间，最北出挑 0.485）
 P(zW,3.20,5.46,.01,.15,-.01,.455,stepCol,stone)
 P(zW,3.19,5.47,.15,2.52,-.015,.20,doorBack,wall)
 P(zW,3.26,5.40,.17,2.41,.18,.275,doorGlass,curtain,.78)
 P(zW,4.285,4.375,.18,2.39,.255,.315,aluCol,wall)
 P(zW,3.25,5.41,2.08,.09,.26,.325,aluCol,wall)
 P(zW,2.91,3.21,.02,2.65,-.025,.425,frameCol,stone)
 P(zW,5.45,5.75,.02,2.65,-.025,.425,frameCol,stone)
 P(zW,2.90,5.76,2.65,.37,-.03,.485,frameCol,cornice)

 const zE=-5.85
 const ePiers=[[6.15,6.55],[9.35,9.81],[17.37,17.83],[20.65,21.05]]
 drawBands(zE,6.15,21.05,null)
 // 东段通高凸出灰色主框立柱
 for(const [px0,px1] of ePiers)P(zE,px0,px1,.65,17.84,-.04,.46,frameCol,stone)

 // 东段错位旁单开间 E0（单窗 + 东侧百叶条）
 P(zE,8.47,8.67,.65,17.83,-.035,.275,frameDeep,stone)
 for(let j=0;j<6;j++){
  const fy=baseY+j*F
  P(zE,6.53,8.49,fy+.50,.14,-.012,.305,sillCol,cornice)
  drawWin(zE,6.53,8.49,fy,j,1,0,0)
  drawLouver(zE,8.65,9.37,fy,j,false)
  if(j>=4)P(zE,6.53,8.49,fy+1.94,.07,.035,.215,frameTop,wall)
 }

 // 东段前景宽双窗主开间 E1（左右整窗 + 两侧深色百叶条 + 上两层粗竖带）
 P(zE,10.33,10.53,.65,17.83,-.035,.275,frameDeep,stone)
 P(zE,16.30,16.52,.65,17.83,-.035,.275,frameDeep,stone)
 P(zE,13.275,13.555,.65,11.75,-.03,.235,frameDeep,stone)
 P(zE,13.225,13.605,12.80,5.70,-.038,.395,frameCol,stone)
 for(let j=0;j<6;j++){
  const fy=baseY+j*F,hi=j>=4,halfM=hi?.17:.12
  P(zE,10.51,16.32,fy+.50,.14,-.012,.305,sillCol,cornice)
  drawWin(zE,10.51,13.415-halfM,fy,j,1,1,0)
  drawWin(zE,13.415+halfM,16.32,fy,j,1,1,1)
  drawLouver(zE,9.79,10.35,fy,j,false)
  drawLouver(zE,16.50,17.39,fy,j,true)
  if(hi)P(zE,10.51,16.32,fy+1.94,.07,.035,.215,frameTop,wall)
 }

 // 东段东端宽窗开间 E2
 for(let j=0;j<6;j++){
  const fy=baseY+j*F
  P(zE,17.81,20.67,fy+.50,.14,-.012,.305,sillCol,cornice)
  drawWin(zE,17.81,20.67,fy,j,1,2,0)
  if(j>=4)P(zE,17.81,20.67,fy+1.94,.07,.035,.215,frameTop,wall)
 }
}

// 研南三层、研北四层。开间和楼梯间的错层关系见两套竣工图。
function graduatePair(row){
 const south=row===1
 const floors=south?3:4
 const F=3.33
 const W=south?27.81:39.41
 const hw=W*.5
 const zN=-5.85,zS=7.40
 const zWallN=-5.48,zWallS=5.64
 const zBalcIn=zWallS
 const wallH=floors*F
 const peakY=south?13.62:16.85
 const roofRise=peakY-wallH
 const endPad=.06,endT=.38
 const xFace=hw-endPad
 const innerW=(xFace-endT)*2

 // 材质与配色（呼应实拍白墙、深灰瓦、白色成对实心栏板、深色空调外机）
 const cWall=0xf2f1e9,cWallSh=0xe5e4db,cPlinth=0xbab9b1,cTrim=0xe2e1d8
 const cParapet=0xf7f7f1,cSlab=0xe8e7df,cEaveDark=0x313134
 const cTile=0x4b5159,cRidge=0x5f6670,cCoping=0xe9e8e0
 const cWin=0x3a5362,cStair=0x425e6e,cGrille=0x8c9694
 const cAc=0x747779,cPipe=0xd2d5d0,cHole=0x232930,cRail=0x8d949a
 const clothCols=[0xe6b2b6,0xd7e3ea,0xf3f1e8,0x4c6076,0xd9a85d,0x7c9389,0xc76d5d,0x555c66]
 const curtCols=[0xebe4d4,0xcbd8df,0xddccc7,0xd8dfd5,0xe4d8bc,0xc0c9d3]

 // 非对称偏脊两段错台屋面控制点
 const zRidge=-1.75,zStep=2.15
 const yN=wallH+1.08
 const yS=wallH+.58
 const yStepHi=wallH+roofRise*.56
 const yStepLo=wallH+roofRise*.42

 // 投影对齐的树障覆盖（不加大块阴影）
 cover(0,(zN+zS)*.5,W,zS-zN)
 if(south)cover(-hw-.40,2.75,.80,3.60,0,.35)

 // 局部辅助：确定性夜晚亮窗系数（0..1，无随机）
 function nightV(a,b,c){
  let n=Math.imul(a*1103515245+b*12345+c*2654435761+(south?37:91),1597334677)
  return (((n^(n>>>15))>>>0)%100)/100
 }

 // 局部辅助：给定高度 y 求端墙南北边界 z（山墙高出瓦面以盖住瓦边厚度）
 const yNg=yN+.22,ySg=yS+.22,yStepLog=yStepLo+.22,yStepHig=yStepHi+.22
 function gableSpan(y){
  let zl=y<=yNg?(y<yN-.22?zWallN:zN):zN+(zRidge-zN)*((y-yNg)/(peakY-yNg))
  let zr
  if(y<=ySg)zr=zS
  else if(y<=yStepLog)zr=zS+(zStep-zS)*((y-ySg)/(yStepLog-ySg))
  else if(y<=yStepHig)zr=zStep
  else zr=zStep+(zRidge-zStep)*((y-yStepHig)/(peakY-yStepHig))
  return [zl,zr]
 }

 // 1. 主体核心盒体与南北檐口（严格收于两端山墙之内）
 const coreD=zWallS-zWallN,coreZ=(zWallN+zWallS)*.5
 B(0,coreZ,0,innerW,coreD,.42,cPlinth,stone)
 B(0,coreZ,.42,innerW,coreD,wallH-.42,cWall)

 // 南檐下黑线阴影带与挑檐压口、北檐下暗槽与压口
 B(0,(zWallS+7.32)*.5,wallH,innerW,7.32-zWallS,.46,cEaveDark,cornice)
 B(0,7.28,wallH+.46,innerW,.24,.12,cParapet,cornice)
 B(0,(zN+zWallN)*.5,wallH+.52,innerW,zWallN-zN,.42,cEaveDark,cornice)
 B(0,(zN+zWallN)*.5,wallH+.94,innerW,zWallN-zN,.14,cParapet,cornice)

 // 对照原南立面与航拍。研南两端是单间阳台，研北的中间一组横跨三间。
 const groups=south?[1,2,2,2,1]:[1,2,2,3,2,2]
 const module=innerW/(south?8:12)
 let left=-innerW*.5,bi=0
 for(let p=0;p<groups.length;p++){
  let count=groups[p],span=count*module,x=left+span*.5
  const pier=count===1?.67:.79,w=span-(p===0||p===groups.length-1?pier*.47:pier)
  let px=x+(p===0?-.216:p===groups.length-1?.216:0)
  // The front of each balcony casts a real shadow over the recessed windows.
  B(x,6.392,.023,span-.012,1.521,.194,cPlinth,stone)
  B(x,7.016,.211,span-.021,.159,.789,cWallSh)
  B(x,7.044,1,span-.006,.222,.103,cTrim,6)
  B(x,6.82,1.098,span-.128,.055,2.053,cGrille,52,.938)
  B(x,6.822,2.15,span-.095,.149,.047,cGrille)
  if(p>0){
   B(left,6.222,0,.361,1.206,wallH-.123,cWall)
   B(left,6.869,.071,.084,.134,wallH-.173,cPipe,6)
   B(left,6.888,wallH-.512,.231,.177,.363,0xb8bdba)
  }
  for(let j=1;j<floors;j++){
   let y=j*F
   B(px,6.484,y-.145,w,1.781,.205,cSlab,6)
   B(px,7.314,y+.043,w-.076,.17,1.057,cParapet)
   B(px,7.331,y+1.097,w+.028,.225,.084,cTrim,6)
   B(px,7.328,y+1.248,w-.037,.058,.067,cRail,6)
   for(let t of duo){
    B(px+t*(w/2-.088),6.594,y+.037,.155,1.553,1.058,cParapet)
    B(px+t*(w/2-.082),6.611,y+1.082,.186,1.577,.095,cTrim,6)
   }
  }
  for(let l=0;l<count;l++,bi++){
   let bx=left+(l+.5)*module,side=l===0?-1:1
   if(l>0)B(bx-module/2,6.152,.187,.128,.992,wallH-.24,cWallSh)
   const doorX=bx-side*module*.196,winX=bx+side*module*.184
   const doorW=module*.299,winW=module*.385
   for(let j=0;j<floors;j++){
    let fy=j*F
    let vD=nightV(bi,j,1),vW=nightV(bi,j,2)
    // 退凹阳台门与相邻寝室窗（保留真实进深阴影）
    B(doorX,zWallS+.07,fy+.18,doorW,.14,2.32,tint(cWin,.92+vD*.14),sash,vD)
    B(winX,zWallS+.07,fy+.94,winW,.14,1.56,tint(cWin,.92+vW*.14),sash,vW)

    // 深色空调外机（不越过 z=7.40）
    let hasAc=j===0?(bi%2===1):((bi+j*3)%7!==0)
    if(hasAc){
     let acX=bx+side*(module*.32)
     let acY=j===0?fy+2.30:fy+.28
     B(acX,7.341,acY,.815,.39,.545,cAc,condenser)
    }

    if(j>0){
     // 部分滑开窗帘（左右与宽窄不一，错落出现）
     let cm=(bi*4+j*5+(south?2:1))%7
     if(cm===1||cm===3||cm===6){
      let cw=.34+((bi+j)%3)*.13
      let cCol=curtCols[(bi*3+j)%curtCols.length]
      B(winX-winW*.5+cw*.5+.04,zWallS+.19,fy+.98,cw,.06,1.48,cCol,cornice)
     }
     if(cm===2||cm===5||cm===6){
      let cw=.32+((bi*2+j)%3)*.14
      let cCol=curtCols[(bi*2+j*3+1)%curtCols.length]
      B(winX+winW*.5-cw*.5-.04,zWallS+.19,fy+.98,cw,.06,1.48,cCol,cornice)
     }

     // 不整齐出现的悬挂衣物与搭晒被褥
     let lm=(bi*3+j*2+(south?1:4))%7
     let clothN=lm===0||lm===3?0:(lm===2||lm===5?2:1)
     if(clothN>=1){
      let c1=clothCols[(bi*3+j*5)%clothCols.length]
      if(lm===6){
       // 搭在实心白栏板顶的被褥
       B(bx-side*.28,7.17,fy+.76,1.18,.28,.54,c1,cornice)
      }else{
       let cw=.44+((bi+j)%3)*.12,ch=.62+((bi*2+j)%3)*.14
       B(bx-.52+((bi+j)%2)*.24,6.78,fy+1.52+((bi+j)%2)*.14,cw,.08,ch,c1,cornice)
      }
     }
     if(clothN===2){
      let c2=clothCols[(bi*5+j*2+3)%clothCols.length]
      let cw=.38+((bi+j*2)%3)*.12,ch=.56+((bi+j)%3)*.16
      B(bx+.46-((bi+j)%2)*.18,6.84,fy+1.64-((bi+j)%2)*.12,cw,.08,ch,c2,cornice)
     }
    }
   }
  }
  left+=span
 }

 // 3. 深灰瓦非对称偏脊屋顶（北部尖高，南坡两段错台，收于山墙内）
 const tileW=innerW+.02
 // 北坡 7 级阶梯瓦面（严格收于 zN..-1.75 且低于白山墙压顶）
 const nSteps=7
 for(let i=0;i<nSteps;i++){
  let t0=i/nSteps,t1=(i+1)/nSteps
  let za=zN+(zRidge-zN)*t0,zb=min(zRidge,zN+(zRidge-zN)*t1+.03)
  let ya=yN-.06+(peakY-.28-(yN-.06))*t0,yb=yN-.06+(peakY-.28-(yN-.06))*t1
  B(0,(za+zb)*.5,ya-.08,tileW,zb-za,yb-ya+.12,tint(cTile,.95+t0*.09+(i%2)*.02),pantile,0)
 }
 // 屋脊压顶与脊线（可积雪，最高点精确为 peakY）
 B(0,zRidge,peakY-.24,tileW,.68,.16,cRidge,roof)
 B(0,zRidge,peakY-.08,tileW,.34,.08,tint(cRidge,1.08),roof)

 // 南坡上段（北翼主坡，6 级阶梯瓦面）
 const uSteps=6
 for(let i=0;i<uSteps;i++){
  let t0=i/uSteps,t1=(i+1)/uSteps
  let za=max(zRidge,zRidge+(zStep-zRidge)*t0-.03),zb=zRidge+(zStep-zRidge)*t1
  let ya=peakY-.28-(peakY-.28-(yStepHi-.04))*t1
  let yb=peakY-.28-(peakY-.28-(yStepHi-.04))*t0
  B(0,(za+zb)*.5,ya-.08,tileW,zb-za,yb-ya+.12,tint(cTile,1.04-t0*.08+(i%2)*.02),pantile,0)
 }
 // 南坡北翼错台立面与檐下暗线
 B(0,zStep-.06,yStepLo-.06,tileW,.20,yStepHi-yStepLo+.06,cWallSh,cornice)
 B(0,zStep+.04,yStepHi-.16,tileW,.24,.10,cEaveDark,cornice)

 // 南坡下段（阳台上方缓坡，6 级阶梯瓦面，严格不越过 zS）
 const lSteps=6
 for(let i=0;i<lSteps;i++){
  let t0=i/lSteps,t1=(i+1)/lSteps
  let za=max(zStep,zStep+(zS-zStep)*t0-.03),zb=zStep+(zS-zStep)*t1
  let ya=yStepLo-.06-(yStepLo-yS)*t1
  let yb=yStepLo-.06-(yStepLo-yS)*t0
  B(0,(za+zb)*.5,ya-.06,tileW,zb-za,yb-ya+.10,tint(cTile,.98-t0*.06+(i%2)*.02),pantile,0)
 }
 // 屋顶内衬实心防漏光（严格收于各坡瓦面之下）
 B(0,-1.65,wallH,innerW-.2,7.40,.96,cWallSh)
 B(0,-.82,wallH+.96,innerW-.2,5.55,yStepHi-wallH-1.12,cWallSh)
 B(0,4.22,wallH+.46,innerW-.2,4.35,.26,cWallSh)

 // 屋脊旁小排风烟道（南楼1处，北楼2处，低于屋脊 peakY）
 const vents=south?[-6.2]:[-11.8,9.6]
 for(let vx of vents){
  B(vx,zRidge-.55,peakY-1.08,.96,.84,.88,cWallSh)
  B(vx,zRidge-.55,peakY-.20,1.08,.96,.08,cRidge,roof)
 }

 // 4. 西/东两端通体白色山墙（盖住屋顶瓦边厚度，西墙仅中心窄长窗与偏北圆孔）
 const zWin=.592,winEndW=1.38,winEndH=1.88
 const zCirc=-1.498,yCirc=wallH+roofRise*.50,rCirc=.458
 const gCourses=13,gDy=roofRise/gCourses

 for(let s of duo){
  let gx=s*(xFace-endT*.5)
  let gOut=s*xFace
  // 山墙底座
  B(gx,(zWallN+zS)*.5,0,endT,zS-zWallN,.42,cPlinth,stone)

  if(s>0){
   B(gx,(zWallN+zS)*.5,.42,endT,zS-zWallN,wallH-.42,cWall)
   at(gOut,0,H,()=>gradEastDetail(south))
  }else{
  // 朝球场的西立面，中央的窄窗与端部小窗分两列。
  let zA=zWallN,zB=zWin-winEndW*.5,zC=zWin+winEndW*.5,zD=zS
  B(gx,(zA+zB)*.5,.42,endT,zB-zA,wallH-.42,cWall)
  B(gx,(zC+zD)*.5,.42,endT,zD-zC,wallH-.42,cWall)
  // 窗间墙垛
  B(gx,zWin,.42,endT,winEndW,.92-.42,cWall)
  for(let j=0;j<floors;j++){
   let wy=j*F+.92
   let topY=wy+winEndH
   let nextY=j<floors-1?(j+1)*F+.92:wallH
   B(gx,zWin,topY,endT,winEndW,nextY-topY,cWall)
   // 中心窄长窗（凹进玻璃 + 外窗框 + 窗台 + 过梁）
   let vE=nightV(s+3,j,7)
   B(gx-s*.06,zWin,wy,.14,winEndW-.06,winEndH-.04,tint(cWin,.92+vE*.14),sash,vE)
   B(gOut+s*.01,zWin,wy-.08,.08,winEndW+.16,.09,cTrim,cornice)
   B(gOut+s*.01,zWin,topY-.02,.07,winEndW+.12,.08,cTrim,cornice)
   for(let ms of duo)B(gOut+s*.01,zWin+ms*(winEndW*.5+.01),wy,.06,.07,winEndH,cTrim,cornice)
  }
  for(let j=0;j<3;j++){
   let y=1.715+F*(j+(south?0:1))
   B(gOut-.043,6.421,y,.12,.461,.837,0x374650,51,.27)
   B(gOut-.107,6.421,y-.065,.196,.559,.09,0xc6c4ba,6)
  }
  }
  // 端墙层间细横缝
  for(let j=1;j<floors;j++)B(gOut+s*.01,(zWallN+zS)*.5,j*F-.03,.04,zS-zWallN-.08,.06,cTrim)

  // 上部非对称偏脊白墙（像素台阶，并给偏北圆孔留出真实洞口）
  for(let i=0;i<gCourses;i++){
   let y0=wallH+i*gDy,y1=y0+gDy,ym=(y0+y1)*.5
   let [zl,zr]=gableSpan(ym)
   let dyc=abs(ym-yCirc)
   if(dyc<rCirc){
    let cw=sqrt(max(.04,rCirc*rCirc-dyc*dyc))
    let hl=zCirc-cw,hr=zCirc+cw
    if(hl>zl+.04)B(gx,(zl+hl)*.5,y0,endT,hl-zl,gDy+.01,cWall)
    if(zr>hr+.04)B(gx,(hr+zr)*.5,y0,endT,zr-hr,gDy+.01,cWall)
   }else{
    B(gx,(zl+zr)*.5,y0,endT,zr-zl,gDy+.01,cWall)
   }
  }
  // 偏北檐下圆孔内凹暗背、百叶与内圈修边（无共面穿插）
  B(gx-s*.08,zCirc,yCirc-rCirc-.04,.10,rCirc*2+.06,rCirc*2+.08,cHole)
  for(let ly of [-.14,.14])B(gx+s*.03,zCirc,yCirc+ly-.02,.08,rCirc*1.5,.04,0x3d444c)
  for(let ts of duo){
   B(gx+s*.10,zCirc+ts*(rCirc-.04),yCirc-.19,.08,.08,.38,cTrim,cornice)
   B(gx+s*.10,zCirc,yCirc+ts*(rCirc-.03)-.04,.08,.64,.08,cTrim,cornice)
  }

  // 山墙顶缘白色压顶（沿坡中点贴合，盖住瓦片端头厚度，可积雪）
  for(let i=0;i<3;i++){
   let t0=i/3,t1=(i+1)/3,tm=(t0+t1)*.5
   let za=max(zN,zN+(zRidge-zN)*t0-.02),zb=zN+(zRidge-zN)*t1+.02
   let ym=yNg+(peakY-yNg)*tm
   B(gx,(za+zb)*.5,ym-.08,endT+.08,zb-za,.14,cCoping,roof)
  }
  B(gx,zRidge,peakY-.12,endT+.08,.76,.12,cCoping,roof)
  for(let i=0;i<2;i++){
   let t0=i/2,t1=(i+1)/2,tm=(t0+t1)*.5
   let za=zRidge+(zStep-zRidge)*t0-.02,zb=zRidge+(zStep-zRidge)*t1+.02
   let ym=peakY-(peakY-yStepHig)*tm
   B(gx,(za+zb)*.5,ym-.08,endT+.08,zb-za,.14,cCoping,roof)
  }
  for(let i=0;i<2;i++){
   let t0=i/2,t1=(i+1)/2,tm=(t0+t1)*.5
   let za=zStep+(zS-zStep)*t0-.02,zb=min(zS,zStep+(zS-zStep)*t1+.02)
   let ym=yStepLog-(yStepLog-ySg)*tm
   B(gx,(za+zb)*.5,ym-.08,endT+.08,zb-za,.14,cCoping,roof)
  }

  // 端墙两侧窄雨管、雨水斗与固定抱箍（严格收于 W 内）
  for(let [pz,ph] of [[zWallN+.34,wallH+.72],[zS-.32,wallH+.46]]){
   B(gOut+s*.01,pz,.04,.08,.10,ph,cPipe,cornice)
   B(gOut+s*.01,pz,ph-.06,.10,.18,.16,cTrim,cornice)
   for(let cy of [2.8,6.2])B(gOut+s*.01,pz,cy,.10,.13,.06,cRail)
  }
 }

 // 5. 本研南西墙地面售货机与管线细节（仅 row===1，不超西侧 0.81）
 if(south){
  let wx=-xFace
  // 售货机地坪垫台与侧缘路牙
  B(wx-.39,2.80,0,.78,3.40,.08,cPlinth,stone)
  for(let sz of [1.14,4.46])B(wx-.39,sz,.08,.76,.08,.08,cTrim,cornice)

  // 北侧浅粉米色自助机（带遮雨顶棚）
  B(wx-.33,2.22,.08,.64,1.00,1.82,0xecd9d6,cornice)
  B(wx-.38,2.22,1.88,.76,1.12,.14,0xf3e3e0,roof)
  B(wx-.66,2.22,1.06,.05,.62,.54,0x313a42)
  B(wx-.66,2.22,.66,.05,.46,.16,0x5a636b)
  B(wx-.66,2.58,1.18,.04,.14,.22,0xcbd2d8)
  for(let cz of [1.72,2.72])B(wx-.58,cz,.92,.16,.05,.96,0xe4d0cd,cornice)

  // 南侧白蓝饮料自动售货机（橱窗、彩色饮料排、取货口与顶檐）
  B(wx-.35,3.52,.08,.68,1.14,1.90,0xf0f2f3,cornice)
  B(wx-.37,3.52,1.98,.74,1.18,.08,0x4b8fb8,roof)
  B(wx-.70,3.58,.74,.04,.74,1.02,0xdaf0f7,bulb,.35)
  for(let [ry,rc] of [[1.52,0xdf5848],[1.28,0x4898c8],[1.04,0x5ba85a],[.82,0xe6b64c]]){
   B(wx-.72,3.58,ry,.03,.66,.12,rc)
  }
  B(wx-.70,3.06,.74,.05,.20,1.04,0x4b8fb8,cornice)
  B(wx-.70,3.52,1.80,.05,1.12,.16,0x3d7da4,cornice)
  B(wx-.70,3.52,.22,.05,.82,.34,0x2d343b)
  B(wx-.70,3.06,.56,.05,.16,.14,0x2b3238)

  // 售货机北侧深色垃圾箱与支架
  B(wx-.29,1.18,.12,.54,.72,.78,0x473f3b,cornice)
  B(wx-.29,1.18,.90,.58,.76,.08,0x322d2a,roof)
  for(let tz of [.84,1.52])B(wx-.29,tz,0,.52,.06,.12,0x36312e)

  // 实拍 dw4351-4 西墙电表盒与横穿暗管 + 西南角小消防栓
  B(wx-.12,-4.72,2.42,.22,.46,.56,0xd8dad6,cornice)
  B(wx-.04,-1.05,3.18,.07,7.60,.07,cPipe)
  B(wx-.04,3.15,3.02,.07,4.20,.07,cPipe)
  B(wx-.04,-4.72,1.20,.06,.06,1.24,cPipe)
  B(wx-.16,6.12,.04,.16,.16,.58,0xc43b33,cornice)
  B(wx-.16,6.12,.62,.20,.20,.08,0xd94b42,roof)
 }

 // Two separate stair towers. Their landings and short horizontal windows
 // alternate by half a storey. From the north the blank end bay is on the left.
 at(0,zWallN,PI,()=>{
  const parts=south?[['end',2],['stair',.79],['balcony',3],['stair',.79],['balcony',2]]:[['end',2],['stair',.935],['balcony',2],['balcony',2],['balcony',2],['stair',.935],['balcony',2]]
  let m=innerW/parts.reduce((n,s)=>n+s[1],0),edge=-innerW*.5
  for(let [i,[mode,bays]] of parts.entries()){
   const w=m*bays,center=edge+w*.5
   edge+=w
   at(center,0,0,()=>{
    if(mode==='stair'){
     let d=south?.906:.726
     B(0,d*.5,.092,w-.019,d,wallH+.776,cWallSh)
     B(0,d*.471,wallH+.732,w+.11,d+.282,.213,cSlab,6)
     B(0,-.976,wallH+.886,w+.067,2.242,1.081,0xc3c4bc,stone)
     B(0,-.983,wallH+1.936,w+.262,2.431,.128,0x8d9698,6)
     for(let j=1;j<2*floors-2;j++){
      let y=2.168+j*F*.5
      if(y<3.53||y>wallH-.215)continue
      B(0,d+.027,y,w*.61,.151,.786,cStair,51,.28+.115*j)
      B(0,d+.078,y-.086,w*.68,.233,.091,cTrim,6)
      B(.022,d+.125,y,.058,.06,.806,0xc5cbc4)
     }
     if(south&&i===3){nanYuanThreshold(w,d);return}
     B(0,d+.039,.104,w*.794,.182,2.812,0x435355,51,.63)
     B(0,d+.116,.076,.092,.084,2.855,0xadafa5)
     for(let u of duo){
      B(u*w*.425,d+.175,.033,.136,.392,2.958,0xcfcdc2,stone)
      B(u*.136,d+.194,1.072,.063,.103,.607,0xe5dfcb,6)
     }
     B(0,d+.13,2.874,w+.373,.897,.257,0xebe7dd,6)
     B(0,d+.58,2.961,w+.482,.156,.257,0x979993,6)
     B(0,d+.45,3.172,w-.089,.144,.289,0xbec3bd,52,.75)
     B(0,d+.448,3.437,w+.189,.206,.104,0xd2d6ce,6)
     B(0,d+.28,.016,w+.145,.812,.157,0xb7b3a5,stone)
     B(0,d+.45,2.778,.736,.206,.103,0xffe6ae,bulb,.42)
     return
    }
    if(mode==='end'){
     for(let j=0;j<floors;j++)for(let s of duo){
      let x=s*m*.47
      B(x,.057,j*F+.982,m*.564,.153,1.719,cWin,51,nightV(j,i,s))
      B(x,.16,j*F+.853,m*.619,.199,.128,0xcacabc,6)
     }
     return
    }
    const depth=south?1.293:.946
    B(-w*.485,.107,.046,.14,.231,wallH+.327,cPipe,6)
    for(let j=0;j<floors;j++){
     const y=j*F
     if(south)nanYuanRail(w,bays,y,depth,i,j)
     if(j){
      B(0,depth*.5,y-.126,w-.597,depth,.177,cSlab,6)
      B(0,depth-.049,y+.032,w-.649,.173,1.083,cParapet)
      B(0,depth,y+1.079,w-.479,.212,.111,cTrim,6)
      for(let t of duo)B(t*(w*.5-.381),depth*.5,y+.036,.147,depth,1.127,cParapet)
     }
     for(let k=0;k<bays;k++){
      const x=m*(k+.5-bays*.5),side=k===0?-1:1
      B(x,.053,y+(j?.238:.65),m*.544,.162,j?2.518:2.047,cWin,51,nightV(j,k,i))
      B(x+.127*side,.172,y+.711,.067,.064,1.952,0xb3c1c1)
      if(j){
       if(!south)B(x,depth+.055,y+.824,1.25,.085,.251,0x667578,52,.79)
       if((j+k+i)%3)B(x-.123*side,south?depth-.424:depth+.236,y+(south?.189:.671),.815,.323,.525,cAc,condenser)
       B(x,depth*.487,y+2.471,m*.572,.057,.06,cRail,6)
      }else{
       B(x,.128,.583,m*.614,.171,.073,cTrim,6)
       if(south){
        let ux=x+.925
        B(ux,.362,.786,.805,.419,.642,0xb5b4ac,condenser)
        B(ux+.49,.238,.133,.073,.091,1.533,0xb5b5ab)
        B(ux+.375,.235,1.324,.257,.086,.077,0xb4b4ad)
        B(x+.068,.147,2.417,m*.679,.16,.089,0x37424c)
        B(x+.917,.169,1.38,.057,.172,1.278,0x424548)
        for(let t of duo)B(x+1.335*t,depth-.13,2.572,.061,.449,.072,0x626261)
       }
      }
     }
    }
   })
  }
 })
}

// 东五、东六间的消防通道。演练照片有方砖铺地、路边雨水箅、
// 绿篱、靠墙木台、晾衣横杆和成排自行车，通道中间保持敞开。
function dongFiveSixYard(){
 const stoneC=0xb3b1a6,steel=0x626967
 const old=seed
 function verge(x,z,w,a){
  rect(x,z,w,2.043,'#b0ab9e',a,.149)
  for(let k=0;k<5;k++)rect(x+sin(a)*(.437*k-.874),z+cos(a)*(.437*k-.874),w,.061,'#85827b',a)
  for(let k=-floor(w*.9);k<=floor(w*.9);k++)rect(x+cos(a)*k*.54,z-sin(a)*k*.54,.057,1.887,'#8c8981',a)
  at(x,z,a,()=>{
   B(0,-.922,.01,w,.177,.128,stoneC,stone)
   B(0,.929,.01,w,.167,.127,stoneC,stone)
   for(let u of [-w*.371,w*.365]){
    B(u,-1.252,.014,.872,.381,.042,0x535959)
    for(let s=-3;s<=3;s++)B(u+s*.103,-1.253,.055,.045,.34,.027,0x888d89)
   }
  })
 }
 rect(290.168,93.487,32.421,12.063,'#95938c',0,.547)
 verge(282.319,100.869,10.627,-.037)
 verge(298.945,101.485,10.512,-.037)
 verge(282.574,87.734,10.338,.065)
 verge(298.894,86.666,10.052,.065)
 for(let [tx,tz] of [[283.777,102.805],[298.976,103.244]]){
  rect(tx,tz,8.426,2.458,'#80985b',-.037,.284)
  at(tx,tz,-.037,()=>{
   for(let s of duo){
    bush(2.841*s,.002,.934,0x4e7142)
    bush(3.441*s,.134,.781,0x54743f)
   }
   B(0,2.928,.04,6.914,.81,.151,0x574b41)
   for(let j=0;j<11;j++)B((j-5)*.624,2.931,.187,.597,.843,.076,j%3?0x806855:0x705d4b)
  })
 }
 // 两排架子留出宿舍门前的过道。
 for(let [tx,tz,len] of [[282.728,83.961,6.035],[298.451,82.541,5.526]])at(tx,tz,.114,()=>{
  for(let s of duo){
   const q=s*(len*.5-.456)
   B(q,0,.013,.432,.479,.159,stoneC,stone)
   B(q,0,.169,.081,.096,1.934,steel)
   B(q,0,2.064,.087,.864,.097,steel)
   for(let r of duo)overheadBar(q,0,1.489,q,r*.392,2.015,.067,steel)
  }
  for(let s of duo)B(0,.338*s,2.136,len,.082,.067,0x949793)
 })
 for(let i=0;i<6;i++)parkedCycle(279.114+i*1.225,81.277-i*.13,.523+.093*(i%3),[0x566c74,0x3e5958,0x665b54,0x554547][i%4],i%3===1)
 for(let i=0;i<4;i++)parkedCycle(299.921+i*1.147,79.011-i*.123,-.515+.16*(i%3),i%2?0x517580:0x787777,i===1)
 for(let i=0;i<2;i++){
  let x=278.028+i*1.097
  B(x,84.767,0,.432,.441,.117,0x4a4741)
  B(x,84.767,.115,.286,.349,.638,i?0xe0b449:0xc5aa43)
  B(x,84.767,.328,.297,.398,.126,0x53534a)
 }
 // 东5一侧晾晒架夹在两排车中间。白墙西段有草带，靠门和车位的地方是浅色硬地。
 rect(297.749,81.378,15.493,7.246,'#bab7ab',.114,.197)
 rect(289.895,82.946,4.825,9.819,'#bfb9ad',.018,.161)
 rect(281.608,82.237,3.11,8.87,'#b5b0a6',.062,.164)
 rect(290.678,105.003,5.959,4.673,'#bfb9ab',-.034,.179)
 rect(281.311,105.079,3.112,4.176,'#c5beb3',-.03,.161)
 // 内街的铺装从桥下小路接到横巷。保持现有路幅和接缝。
 rect(310,93.978,4.745,66.049,'#9c998f',0,.164)
 rect(304.905,93.474,5.768,8.604,'#9b998f',0,.226)
 for(let j=-4;j<=4;j++)rect(310,93.772+j*7.146,4.732,.067,'#85867e')
 for(let j=0;j<7;j++){
  const u=294.526+j*1.365
  parkedCycle(u,83.858-(u-298.46)*.114,1.157+.117*sin(j*5.28),[0x91a7ad,0x8b9948,0x535555,0x4e5658,0xbfc2b5,0x798395,0x343b40][j],j!==2)
 }
 for(let j=0;j<4;j++)parkedCycle(295.263+1.175*j,79.594-j*.139,1.326-.139*cos(j),j%3?0x718891:0xc0b5a7,j===3)
 at(298.451,82.541,.114,()=>{
  // 双杆上露出的毛巾、晾晒夹与横向折边按近照取色。具体悬挂顺序为示意。
  for(let [k,u] of [-2.018,-1.213,-.516,.115,.944,1.78].entries()){
   const shade=[0xb3a3b6,0xc3c6b8,0xd3d1c6,0xcac4af,0x9fb5bd,0xe1d4bc][k]
   const h=.571+.084*(k%3),w=[.649,.609,.467,.566,.724,.613][k],z=k%3===2?-.338:.338
   B(u,z+.047,2.135-h,w,.067,h,shade)
   B(u,z,2.107,w,.141,.101,tint(shade,1.069))
   B(u,z+.076,2.179-h,w,.037,.038,tint(shade,.83))
   for(let s of duo)B(u+s*w*.361,z+.066,2.088,.042,.104,.168,s<0?0x7b766f:0x97a29a)
  }
 })
 // 方格检修盖及两个提孔，不臆写无法确认的字。
 at(291.951,85.321,.067,()=>{
  B(0,0,.006,1.177,.994,.021,0x8b8c84)
  for(let s of duo){
   B(0,s*.489,.025,1.181,.044,.021,0x666b65)
   B(s*.581,0,.025,.042,.968,.021,0x666b65)
  }
  for(let i=-4;i<=4;i++)B(i*.114,0,.024,.024,.938,.016,0xaca99d)
  for(let i=-3;i<=3;i++)B(0,i*.119,.026,1.121,.024,.017,0xb3b0a4)
  B(0,.287,.041,.779,.144,.019,0x929083)
  for(let s of duo)B(.457*s,.076,.043,.135,.056,.016,0x4b504e)
 })
 // 入户门边的灰色立柜、果皮箱和灯杆旁小牌。
 at(280.314,105.878,-.037,()=>{
  B(0,0,0,.939,.682,1.877,0x9a9e9a,stone)
  B(0,-.362,.242,.776,.091,1.522,0xb4b6b0,6)
  B(0,-.408,1.474,.569,.053,.184,0xb56936)
  B(0,0,1.863,1.008,.828,.109,0x797d78,6)
 })
 B(296.539,101.569,.533,.06,.134,1.136,steel)
 B(296.546,101.599,1.084,.711,.123,.631,0x9c4236,6)
 B(296.546,101.528,1.367,.481,.063,.067,0xffefca)
 seed=old
}

// 东6宿舍主入口门廊：灰瓦小坡顶、白灰分层封檐、白过梁与侧中柱、四扇白铝框玻璃门、窗花、双红灯笼及浅黄竖联底框
function eastSixPorch(){
 const plaster=0xf0efe9,plasterShade=0xe3e2dc,plinthCol=0x8c8f92
 const stepTop=0xbec0bc,stepLow=0xb0b2ae,tileCol=0x454d56,copingCol=0x9aa0a6,eaveTrim=0xe7e8e3
 const aluCol=0xdce1e2,aluShade=0xc5ccce,glassCol=0x2c4554,recessDark=0x1e2830
 const cutoutRed=0xc92a24,lanternRed=0xd42620,lanternDeep=0xb01b18,tasselGold=0xe8b938
 const frameDark=0x4e3b2b,paperCream=0xeddca0,handleCol=0x90989e,lampBody=0x3f464d,lampGlow=0xfff0c4

 // 覆盖门廊占地排除树木，前方道路留空
 soft(0,.614,4.066,1.221,0,.47)

 // 1. 两级浅台阶 (总高 0.18，挑出至 z=1.22)
 B(0,.44,0,3.76,.88,.18,stepTop,stone)
 B(0,1.05,0,4.04,.34,.09,stepLow,stone)

 // 2. 侧柱、中柱（带深灰勒脚）与白色过梁 (净空 y=2.64)
 for(let s of duo){
  B(s*1.685,.23,.18,.33,.46,.30,plinthCol,stone)
  B(s*1.68,.22,.48,.32,.44,2.16,plaster,wall)
 }
 B(0,.21,.18,.30,.42,.30,plinthCol,stone)
 B(0,.20,.48,.30,.40,2.16,plaster,wall)
 B(0,.24,2.64,3.74,.48,.12,plaster,cornice)

 // 3. 四扇白色铝框玻璃门（左右各双扇）、上亮窗、门把手与红窗花
 for(let s of duo){
  let bx=s*.835
  B(bx,.02,.18,1.37,.04,2.46,recessDark,wall) // 深色背板防墙体穿模
  B(bx,.07,.40,1.25,.06,1.68,glassCol,pane,.35) // 门扇蓝灰玻璃
  B(bx,.07,2.18,1.25,.06,.38,glassCol,pane,.42) // 上亮窗玻璃
  for(let u of duo)B(bx+u*.655,.11,.18,.06,.14,2.46,aluCol,wall) // 左右边框
  B(bx,.10,.18,1.25,.12,.22,aluCol,wall) // 门底铝板
  B(bx,.1075,2.08,1.25,.135,.10,aluCol,wall) // 上亮横梁
  B(bx,.1075,2.56,1.25,.135,.08,aluCol,wall) // 顶框
  B(bx,.13,.40,.09,.06,1.68,aluCol,wall) // 双扇中缝竖挺
  B(bx,.125,2.18,.05,.05,.38,aluShade,wall) // 上亮中梃
  for(let u of duo){
   B(bx+u*.335,.1225,1.08,.58,.045,.07,aluCol,wall) // 门扇中腰横档
   B(bx+u*.10,.145,1.18,.032,.09,.36,handleCol,wall) // 门把手
  }
  // 上亮窗玻璃小红色窗花 (每侧4枚，贴玻璃前表面)
  for(let dx of [-.46,-.19,.19,.46])B(bx+dx,.115,2.34,.12,.03,.18,cutoutRed,wall)
 }

 // 4. 左右浅黄竖联与暗色边框
 for(let s of duo){
  let cx=s*2.134
  B(cx,.018,1.10,.22,.036,1.34,paperCream,wall)
  for(let u of duo)B(cx+u*.13,.028,1.10,.04,.056,1.34,frameDark,cornice)
  B(cx,.028,1.06,.30,.056,.04,frameDark,cornice)
  B(cx,.028,2.44,.30,.056,.04,frameDark,cornice)
  lettering(cx,.059,1.768,s>0?'先天下之忧而忧':'后天下之乐而乐',1.194,.148,0xb3432d,true,false,true)
 }

 // 5. 两盏红色吊灯笼（带金盖与黄穗，悬于雨篷底板下）
 for(let s of duo){
  let lx=s*.835,lz=.90
  B(lx,lz,2.57,.035,.035,.17,tasselGold,wall) // 吊杆
  B(lx,lz,2.53,.22,.22,.04,tasselGold,cornice) // 顶金盖
  B(lx,lz,2.27,.34,.34,.26,lanternDeep,bulb,.55) // 灯笼内腹
  B(lx,lz,2.32,.44,.44,.16,lanternRed,bulb,.72) // 灯笼外鼓
  B(lx,lz,2.22,.22,.22,.05,tasselGold,cornice) // 底金托
  B(lx,lz,2.02,.06,.06,.20,tasselGold,wall)
  lettering(lx,lz+.247,2.396,"福",.154,.156,0xffd367,false,false,true) // 黄穗
 }

 // 6. 门厅顶棚门灯
 B(0,.86,2.69,.28,.28,.061,lampBody,cornice)
 B(0,.86,2.64,.22,.22,.05,lampGlow,bulb,.88)

 // 7. 悬挑雨篷底板、4阶灰瓦小坡顶与两侧白灰分层封檐 (宽5.80, 挑出1.58, 最高3.60)
 B(0,.77,2.74,5.52,1.54,.14,plasterShade,cornice) // 挑檐底板
 B(0,1.505,2.71,5.52,.09,.03,eaveTrim,cornice) // 前檐滴水线
 for(let i=0;i<4;i++){
  let d=1.56-i*.39
  B(0,d*.5,2.88+i*.14,5.52,d,.14,tint(tileCol,1+i*.03),pantile,0) // 灰瓦坡顶自内向外交错降低
 }
 B(0,.07,3.44,5.52,.14,.07,copingCol,roof) // 靠墙泛水脊
 for(let s of duo){
  let sx=s*2.82
  B(sx,.78,2.71,.12,1.56,.41,plaster,cornice) // 侧面白色封檐底层
  for(let i=1;i<4;i++){
   let d=1.56-i*.39
   B(sx,d*.5,2.98+i*.14,.12,d,.14,plaster,cornice) // 白色封檐阶梯抬升
  }
  for(let i=0;i<4;i++){
   let z0=(3-i)*.39,d=i===0?.41:.39
   B(sx,z0+d*.5,3.12+i*.14,.16,d,.06,copingCol,roof) // 顶部灰色封檐压顶
  }
 }
}

// 敬文书院/本研院口花铁门：双立柱与柱灯、双条黑线拱顶、中心卷草S花结、向院内敞开的通透双扇栏门
function jingwenCourtyardGate(){
 const iron=0x23272b,ironDark=0x1b1e22
 const plaster=0xeeeae0,trimCol=0xe7e3d8,capCol=0xf2eee4,capTop=0xd8d5cc
 const plinthCol=0x7b7d7b,plinthEdge=0x979994,lampGlass=0xfff0c8
 const halfSpan=2.18,leafLen=2.12,x0=.071

 // 连接三维折线杆件，形成连贯卷草与弧线
 function poly(pts,gauge,col=iron){
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i]
   overheadBar(a[0],a[1],a[2],b[0],b[1],b[2],gauge,col)
  }
 }

 // 拱形双条黑线方程（净高3.18，中轴微凹呈双肩弧拱）
 function yLow(t){
  return 3.202+.358*(.5+.5*cos(t*PI))
 }
 function yUp(t){
  const c=.5+.5*cos(t*PI)
  return 3.275+.745*Math.pow(c,.78)-.055*Math.exp(-t*t*55)
 }

 // 门扇上沿弧线（铰链端约2.38，自由端至2.705即底0.085+高2.62）
 function gTop(p){
  return 2.36+.325*(1-(1-p)*(1-p))
 }
 function gFrieze(p){
  return gTop(p)-.25
 }

 at(61.345,-506.119,0,()=>{
  // 1. 南北两侧白墙灰脚立柱、柱头檐口、柱面卷草与柱顶柱灯（顶高4.09）
  for(let s of duo){
   const pz=s*2.53
   cover(0,pz,.68,.84)

   // 灰脚柱础与白墙柱身（横宽x=0.51，深z=0.70）
   B(0,pz,0,.56,.75,.44,plinthCol,stone)
   B(0,pz,.44,.54,.73,.06,plinthEdge,cornice)
   B(0,pz,.50,.51,.70,2.76,plaster,wall)

   // 分级挑檐柱头与顶台
   B(0,pz,3.26,.59,.78,.09,trimCol,cornice)
   B(0,pz,3.35,.65,.84,.10,capCol,cornice)
   B(0,pz,3.45,.46,.58,.06,capTop,roof)

   // 柱顶古典庭院柱灯（玻璃bulb亮度0.73，灯顶4.09）
   B(0,pz,3.51,.19,.19,.04,iron,cornice)
   B(0,pz,3.55,.065,.065,.13,iron,cornice)
   B(0,pz,3.68,.155,.155,.04,ironDark,cornice)
   B(0,pz,3.72,.165,.165,.21,lampGlass,bulb,.73)
   for(let rx of duo)for(let rz of duo)B(rx*.088,pz+rz*.088,3.71,.022,.022,.23,ironDark,cornice)
   B(0,pz,3.93,.255,.255,.04,iron,cornice)
   B(0,pz,3.97,.155,.155,.06,iron,roof)
   B(0,pz,4.03,.044,.044,.06,ironDark,roof)

   // 黑铁细框内四组背靠背的卷草，正背面都能看见焊点和小卷头。
   for(let fx of duo){
    const faceX=fx*.273
    for(let t of duo)B(faceX,pz+t*.299,.148,.041,.032,3.058,ironDark)
    for(let y of [.139,3.185])B(faceX,pz,y,.036,.626,.035,ironDark)
    for(let j=0;j<4;j++){
     const y=.529+j*.761
     for(let u of duo){
      // 相邻两组在弧腰处相交，末端向柱边折回。
      let curve=(v,pts)=>poly(pts.map(([a,b])=>[faceX,pz+u*a,y+v*b]),.021)
      for(let v of duo)curve(v,[[0,0],[.055,.216],[.145,.327],[.231,.316],[.264,.236],[.214,.172],[.162,.189]])
      poly([[faceX,pz+u*.262,y-.021],[faceX,pz+u*.184,y+.004],[faceX,pz+u*.083,y-.073],[faceX,pz,y-.183],[faceX,pz-u*.049,y-.268]],.019)
      for(let v of duo)B(faceX,pz+u*.159,y+v*.189-.021,.033,.047,.044,ironDark)
     }
     for(let t of duo)B(faceX,pz+t*.299,y-.021,.061,.051,.055,0x5e6260)
    }
   }
  }

  // 2. 拱顶双条黑线主梁（嵌入立柱3cm，跨距4.36m）
  const lowPts=[],upPts=[]
  for(let i=0;i<=16;i++){
   const t=-1+2*i/16
   lowPts.push([0,t*(halfSpan+.03),yLow(t)])
  }
  for(let i=0;i<=18;i++){
   const t=-1+2*i/18
   upPts.push([0,t*(halfSpan+.03),yUp(t)])
  }
  poly(lowPts,.044)
  poly(upPts,.046)

  // 3. 拱心花纹卷草S花结与拱上卷草王冠（最高至4.47）
  overheadBar(0,0,3.56,0,0,3.965,.024,iron)
  overheadBar(0,0,3.965,0,0,4.15,.026,iron)
  for(let s of duo){
   const archCurve=(pts,g=.022,col=iron)=>poly(pts.map(([u,y])=>[0,s*u,y]),g,col)

   // 拱内中心对称S花结与底托卷涡
   archCurve([[0,3.60],[.14,3.64],[.24,3.76],[.20,3.90],[.09,3.93],[.08,3.83]],.023)
   archCurve([[.24,3.76],[.30,3.63],[.21,3.57],[.16,3.64]],.021)

   // 拱顶中央双层高卷草S花冠（顶缘4.458+0.012=4.47）
   archCurve([[0,3.965],[.08,4.04],[.13,4.16],[.18,4.30],[.27,4.42],[.38,4.458],[.47,4.41],[.48,4.31],[.40,4.28]],.024)
   archCurve([[.11,4.13],[.23,4.16],[.35,4.10],[.37,3.99],[.28,4.02]],.021)

   // 拱内两翼连贯卷草S花纹、三瓣黑铁叶饰与端角小卷
   archCurve([[.38,3.84],[.35,3.93],[.48,3.92],[.58,3.79],[.64,3.60],[.76,3.49],[.87,3.55],[.82,3.65]],.022)
   archCurve([[.65,3.86],[.82,3.81],[.97,3.72],[1.01,3.58],[.92,3.56],[.91,3.66]],.021)
   overheadBar(0,s*1.22,3.35,0,s*1.22,3.62,.070,ironDark)
   overheadBar(0,s*1.20,3.36,0,s*1.06,3.54,.054,ironDark)
   overheadBar(0,s*1.24,3.35,0,s*1.39,3.49,.054,ironDark)
   B(0,s*1.22,3.33,.055,.095,.055,ironDark)
   archCurve([[1.36,3.53],[1.46,3.51],[1.59,3.41],[1.68,3.29],[1.82,3.26],[1.92,3.31],[1.84,3.35]],.021)
   archCurve([[1.94,3.32],[2.04,3.24],[2.13,3.24],[2.09,3.28]],.020)

   // 拱背两翼三组顺势卷草花结
   archCurve([[.56,3.92],[.62,4.08],[.75,4.13],[.88,4.03],[.93,3.88],[.82,3.91]],.021)
   archCurve([[1.04,3.74],[1.12,3.89],[1.26,3.91],[1.39,3.81],[1.43,3.67],[1.33,3.70]],.021)
   archCurve([[1.54,3.50],[1.64,3.63],[1.78,3.63],[1.90,3.52],[1.84,3.43]],.020)
  }

  // 4. 向院内(+x)敞开90度的南北双扇通透栏门（底0.085，高2.62，远端x=63.56）
  for(let s of duo){
   const leafZ=s*2.11,midX=x0+leafLen*.5
   cover(midX,leafZ,2.20,.28,0,.55)

   // 门扇边框立柱、底横梁与中下部横档
   B(x0,leafZ,.085,.048,.048,gTop(0)+.02-.085,iron)
   B(x0+leafLen,leafZ,.085,.048,.048,2.62,iron)
   B(midX,leafZ,.085,leafLen-.048,.044,.044,iron)
   B(midX,leafZ,.34,leafLen-.048,.036,.036,iron)

   // 铰链连接片与门端锁盒
   for(let hy of [.46,2.02])B(x0,s*2.145,hy,.042,.085,.045,iron)
   B(x0+leafLen-.03,leafZ,.96,.09,.056,.16,ironDark)

   // 门扇顶部双道弧形上梁
   const topRail=[],subRail=[]
   for(let i=0;i<=6;i++){
    const p=i/6,px=x0+p*leafLen
    topRail.push([px,leafZ,gTop(p)])
    subRail.push([px,leafZ,gFrieze(p)])
   }
   poly(topRail,.040)
   poly(subRail,.030)

   // 九根通透竖栏杆
   for(let i=1;i<=9;i++){
    const p=i/10,px=x0+p*leafLen
    B(px,leafZ,.129,.024,.024,gTop(p)-.135,iron)
   }

   // 门扇花纹：下中三瓣叶饰、双层对称S卷草、中央椭圆环与两侧竖向S藤
   const leafCurve=(pts,g=.019,col=iron)=>poly(pts.map(([px,py])=>[px,leafZ,py]),g,col)
   overheadBar(midX,leafZ,.37,midX,leafZ,.66,.056,ironDark)
   overheadBar(midX-.02,leafZ,.38,midX-.15,leafZ,.56,.044,ironDark)
   overheadBar(midX+.02,leafZ,.38,midX+.15,leafZ,.56,.044,ironDark)

   for(let du of duo){
    leafCurve([[midX+du*.06,.44],[midX+du*.22,.54],[midX+du*.34,.78],[midX+du*.28,1.04],[midX+du*.12,1.15],[midX+du*.14,1.02]])
    leafCurve([[midX+du*.10,1.48],[midX+du*.28,1.62],[midX+du*.36,1.88],[midX+du*.26,2.15],[midX+du*.10,2.24],[midX+du*.13,2.10]])
   }
   const ringPts=[]
   for(let k=0;k<=6;k++){
    const ang=k*TAU/6
    ringPts.push([midX+cos(ang)*.20,1.32+sin(ang)*.18])
   }
   leafCurve(ringPts)

   leafCurve([[x0+.24,.62],[x0+.44,.86],[x0+.24,1.24],[x0+.44,1.60],[x0+.25,1.88],[x0+.36,1.92]])
   leafCurve([[x0+1.88,.66],[x0+1.68,.94],[x0+1.88,1.36],[x0+1.68,1.76],[x0+1.87,2.08],[x0+1.76,2.12]])

   // 门扇上下花边卷环
   for(let pc of [.14,.38,.62,.86]){
    const uL=x0+(pc-.08)*leafLen,u1=x0+(pc-.04)*leafLen,u2=x0+(pc+.05)*leafLen,uR=x0+(pc+.08)*leafLen
    leafCurve([[uL,gFrieze(pc-.08)+.03],[u1,gTop(pc-.04)-.03],[u2,gTop(pc+.05)-.03],[uR,gFrieze(pc+.08)+.04]])
    leafCurve([[uL,.14],[u1,.32],[u2,.32],[uR,.14]])
   }
  }
 })
}

// 本前5和本前4之间的窄院。旧照中从车列尽头能望见理工实验大楼。
// 巷口朝西，给两排宿舍的入口留出过路的空当。
function qianZhuangLane(){
 const a=-.057
 reserve(68.293,-594.04,80.276,13.466,a)
 reserve(68.681,-570.396,57.743,9.667,a)
 reserve(69.883,-616.547,51.519,8.243,a)
 rect(69.764,-616.938,49.448,6.637,'#91b364',a,.685)
 rect(68.891,-571.67,55.669,3.834,'#c9c6b8',a,.436)
 rect(68.34,-568.864,6.972,6.127,'#c6c3b6',a,.717)
 at(69.5,-594.091,a,()=>{
  const paving=(x,z,w,d,c,r)=>rect(...dot(x,z),w,d,c,a,r)
  paving(0,0,59.81,8.351,'#bbb7ab',.317)
  paving(0,0,52.679,3.964,'#9b9b91',.32)
  for(let x of [-13.94,13.964])paving(x,-.007,10.837,8.822,'#c6c1b9',.305)
  for(let x of [-14.258,14.49])paving(x,-22.842,3.819,7.233,'#ccc5b5',.318)
  for(let s of duo){
   B(0,s*1.902,.006,20.749,.152,.094,0xaca99e,6)
   B(0,s*3.494,.015,20.719,.161,.191,0xa7a497,stone)
   B(0,s*2.667,.005,20.847,1.727,.021,0xb6b4aa)
   for(let x of [-7.3,-3.69,.486,5.965,9.373]){
    B(x,s*2.093,.025,.753,.317,.056,0x555753)
    B(x,s*2.167,.048,.683,.131,.07,0x8e9089,23)
   }
   for(let x of [-25.428,22.075])paving(x,s*2.813,5.741,1.661,'#aaa89f',.197)
  }
  const bikes=[0x6c8082,0x842e27,0x41494e,0xd4c3a4,0x477579,0x373e4e,0x545767]
  for(let [i,x] of [-9.31,-8.41,-7.59,-6.383,-5.344,-4.417,-1.315,-.37,.57,1.493,4.82,5.83,6.93,8.03,9.19].entries()){
   const s=i%3?1:-1,z=s*(2.899-.134*(i%2))
   parkedCycle(x,z,s*1.094+.095*(i%5),bikes[(i*3)%bikes.length],i%4===0)
  }
  // 朝向理工楼的那一侧停得比较密，门前给推车过路留够空间。
  for(let [i,x] of [-8.3,-7.386,-5.374,-4.347,-3.254,-.202,2.863,4.139,5.484,8.137,9.32].entries())
   parkedCycle(x,-2.914,-1.313+.111*sin(i*5),bikes[(i*2+2)%7],i%4===2)
  for(let x of [-24.5,23.43]){
   for(let j=0;j<3;j++){
    const s=x<0?1:-1
    parkedCycle(x+.977*j,s*2.989,s*(.972+.104*j),bikes[(j+2)%7],j===1)
   }
  }
  // 西口的树和前方两丛低灌木让开车道。门内外衔接同一条人行路。
  paving(-27.11,.013,4.965,4.32,'#bbb9ac',.284)
  paving(-26.106,.028,3.933,6.957,'#ccc9bc',.389)
  paving(33.039,.007,8.052,4.032,'#c5c1b3',.674)
  // 西口平接人行道，保留两个排水口。
  for(let s of duo)B(-28.586,1.733*s,.006,.458,.275,.039,0x585955,23)
  const oldSeed=seed
  for(let s of duo){
   tree(-24.561,s*6.847,9.31+.339*s,.295+.064*s)
   tree(-20.832,s*5.994,6.751+.408*s,.417+s*.068)
   tree(34.746,s*5.358,8.29+s*1.183,.29+s*.081)
   bush(-25.486,s*4.318,1.572,0x719942)
   bush(-21.922,s*4.234,1.539,0x748b42)
   bush(30.927,s*3.883,1.716,0x618344)
   for(let b=0;b<3;b++)B(-25.141-.327*b,s*(4.227-.056*b),.821-.097*b,.21,.211,.219,0xb55744,2)
  }
  seed=oldSeed
 })
}

// 纵横楼北侧白色单排悬挑自行车棚及室外停车设施（局部原点为车棚中心，-z前沿开放）
function behindZongheng(){
 const steelMain=0xf2f4f6,steelShade=0xe3e7eb,steelRail=0xdbe0e4
 const canopyWhite=0xf6f8fa,canopySoft=0xedf1f4,skyBlue=0x9bc8e0
 const padCol=0xcac6bc,curbCol=0xd5d2ca,boxFace=0x5c84a6,ledCol=0xf4f9ff

 // 1. 室外停车硬化地坪与后缘限位路沿（前沿-z平齐开放，便于排车）
 B(0,0,0,29.40,3.88,.04,padCol,stone)
 B(0,1.68,.04,29.20,.42,.08,curbCol,stone)

 // 2. 后缘防撞下杆、充电横杆与4组对称充电盒（紧贴后柱前侧，不占停放区）
 B(0,1.535,.30,28.68,.07,.07,steelRail,cornice)
 B(0,1.53,.98,28.68,.08,.08,steelMain,cornice)
 for(let bx of [-12.24,-4.08,4.08,12.24]){
  B(bx,1.43,.88,.36,.12,.30,steelMain,cornice)
  B(bx,1.357,.99,.26,.025,.12,boxFace)
 }

 // 3. 8组等距白钢矩形细柱（位于后缘z=+1.68）、45度悬挑斜撑、45度纵向隅撑与悬挑斜梁
 const cols=8,spanX=28.56,stepX=spanX/(cols-1)
 for(let i=0;i<cols;i++){
  let cx=-spanX*.5+i*stepX
  // 柱脚法兰与白钢矩形细柱（y0.12..3.22）
  B(cx,1.68,.12,.28,.32,.05,steelRail,cornice)
  B(cx,1.68,.17,.14,.22,3.05,steelMain)
  // 45度前伸悬挑斜撑（最低点>=2.78，精准衔接悬挑斜梁）
  overheadBar(cx,1.68,2.82,cx,1.19,3.31,.075,steelShade)
  // 45度纵向隅撑（衔接后侧纵梁，呼应实拍柱顶三角支撑）
  if(i>0)overheadBar(cx,1.68,2.82,cx-.45,1.68,3.27,.07,steelShade)
  if(i<cols-1)overheadBar(cx,1.68,2.82,cx+.45,1.68,3.27,.07,steelShade)
  // 悬挑斜梁（由后缘微升至前沿，承载极薄挑檐）
  overheadBar(cx,1.91,3.29,cx,-1.91,3.40,.085,steelMain)
 }
 // 两端后侧白色雨水管
 for(let s of duo)B(s*14.28,1.835,.12,.07,.07,3.17,steelShade)

 // 4. 纵向主梁、檩条与四周极薄白色封边檐口（总宽29.50，总深3.94，顶高3.49）
 B(0,1.68,3.22,29.36,.15,.09,steelMain,cornice)
 B(0,.75,3.29,29.36,.08,.06,steelShade,cornice)
 B(0,-.55,3.33,29.36,.08,.05,steelShade,cornice)
 B(0,1.94,3.29,29.50,.06,.07,canopySoft,cornice)
 B(0,-1.94,3.415,29.50,.06,.075,canopyWhite,roof)
 for(let s of duo)overheadBar(s*14.715,1.91,3.325,s*14.715,-1.91,3.45,.065,canopyWhite)

 // 5. 白色通透极薄棚顶与两条淡蓝高透采光长条（分块衔接，无共面重叠闪烁）
 B(0,1.53,3.32,29.36,.76,.045,canopyWhite,roof)
 B(0,.10,3.38,29.36,1.30,.045,canopyWhite,roof)
 B(0,-1.43,3.44,29.36,.96,.045,canopyWhite,roof)
 for(let [sz,sy] of [[.95,3.35],[-.75,3.41]]){
  // 两端白色封头与柱位横肋
  for(let s of duo)B(s*14.395,sz,sy,.57,.40,.04,canopyWhite,roof)
  for(let i=1;i<cols-1;i++)B(-spanX*.5+i*stepX,sz,sy,.34,.40,.04,canopyWhite,roof)
  // 7跨淡蓝透光采光长条
  for(let j=0;j<cols-1;j++){
   let bx=-spanX*.5+(j+.5)*stepX
   B(bx,sz,sy,3.74,.40,.04,skyBlue,pane,.14)
  }
 }

 // 6. 棚底4盏条形照明灯（居中于中白板下方，夜间微亮）
 for(let lx of [-12.24,-4.08,4.08,12.24])B(lx,.10,3.33,1.65,.12,.05,ledCol,bulb,.55)
}

// 白墙右侧外挑“中国移动 5G”侧招牌（原点为白墙右缘地面安装点，面朝 +z）
function marketSideSign(){
 const frameTop=0xeae5d9,frameSide=0xe4dfd2,frameBot=0xdcd6c8
 const panelCol=0xf2f5f7,bracketCol=0x7a8086,wireCol=0x2a2f35
 const badgeYel=0xf3e4a8,hornRed=0xc84339,baseDark=0x384048

 B(1.775,0,3.38,3.55,.246,.08,frameTop,5)
 B(1.775,0,2.61,3.55,.246,.08,frameBot,6)
 B(.045,0,2.69,.09,.246,.69,frameSide,6)
 B(3.505,0,2.69,.09,.246,.69,frameSide,6)
 B(1.775,-.021,2.69,3.37,.204,.69,panelCol,6)

 for(let bx of [.36,1.735]){
  for(let by of [2.74,3.26])B(bx,-.361,by,.07,.531,.065,bracketCol,6)
 }

 B(.42,.126,2.86,.38,.092,.08,badgeYel,6)
 B(.42,.126,2.94,.62,.092,.10,badgeYel,6)
 B(.42,.126,3.04,.74,.092,.32,badgeYel,6)
 B(.42,.126,3.36,.62,.092,.12,badgeYel,6)
 B(.42,.126,3.48,.38,.092,.10,badgeYel,5)
 B(.17,.126,3.48,.12,.072,.10,hornRed,6)
 B(.16,.126,3.58,.10,.072,.10,hornRed,5)
 B(.42,.122,2.74,.60,.084,.12,baseDark,6)

 B(1.24,.095,2.91,.25,.024,.25,0x1b6db2,6)
 B(1.24,.107,2.99,.17,.012,.09,0x5eb348,6)
 lettering(2.04,.102,3.06,'中国移动',1.12,.26,0x165aa0,false,true)
 lettering(3.04,.102,3.04,'5G',.62,.30,0x124e96,false,true)

 B(.12,-.02,2.48,.16,.14,.13,0x4c535a,6)
 B(.22,-.10,2.408,.028,.028,.202,wireCol,6)
 B(.38,-.10,2.380,.348,.028,.028,wireCol,6)
 B(.54,-.10,2.208,.028,.028,.172,wireCol,6)
 B(.84,-.10,2.180,.628,.028,.028,wireCol,6)
 B(1.14,-.10,2.208,.028,.028,.142,wireCol,6)
 B(1.14,-.282,2.322,.028,.336,.028,wireCol,6)
}

// 本新5紧靠方塔食堂。上方看是深色长平顶和中段单独的梯屋。
// 南边的走廊与北窗参照同区旧宿舍，层高与栏杆式样是估计值。
// 天赐庄本新5宿舍：北外廊、中央楼梯立面与平屋面红色竖板檐口
function new5NorthGallery(){
 const F=3.401,wingW=18.15,wingX=12.425
 const wallBase=0xeeeae0,plinthCol=0xb5b1a7,stepCol=0xc8c4ba
 const slabCol=0xddd9ce,soffitCol=0xc9c6bc,roofDark=0x5e6469
 const railWall=0xf4f2ea,railCap=0xfaf9f3,colWhite=0xf6f5ee,frameWhite=0xf5f4ec
 const glassDark=0x2b414c,winGlass=0x3b5868,stairGlass=0x365060
 const eaveRed=0xad4c3f,eaveRedAlt=0x934237,eaveCap=0xb85647

 // 1. 两侧开敞北外廊结构（底层开放无栏板，2-4层实体白栏板高1.04带白压条，每侧6根细圆白柱）
 for(let s of duo){
  // 底层台基与外廊地面（y=0..0.47）
  B(s*wingX,.883,0,wingW,1.766,.47,plinthCol,stone)
  B(s*wingX,1.986,0,wingW,.461,.289,stepCol,stone)
  B(s*wingX,2.396,0,wingW+.021,.371,.143,slabCol,stone)
  // 2-4层外廊挑板、檐下纵梁与白栏板
  for(let k=1;k<4;k++){
   const fk=.47+F*k
   B(s*wingX,.883,fk-.22,wingW,1.766,.22,slabCol,cornice)
   B(s*wingX,1.637,fk-(k===1?.251:.42),wingW,.28,k===1?.042:.20,soffitCol,wall)
   // 白色实体栏板与顶端白压条（总高0.95+0.09=1.04）
   B(s*wingX,1.67,fk,wingW,.18,.95,railWall,wall)
   B(s*wingX,1.69,fk+.95,wingW+.06,.22,.09,railCap,cornice)
   // 外端与楼梯凹口侧的短折返栏板（避免与前压条共面重叠）
   B(s*21.41,.761,fk,.18,1.537,1.031,railWall,cornice)
   B(s*3.44,1.085,fk,.18,.928,1.031,railWall,cornice)
  }
  // 顶层外廊顶板、纵梁与可积雪平屋面边带（至y=14.074）
  B(s*wingX,.883,13.854,wingW,1.766,.22,slabCol,cornice)
  B(s*wingX,1.50,13.654,wingW,.28,.20,soffitCol,wall)
  B(s*wingX,.811,14.069,18.114,1.693,.154,roofDark,roofFelt)

  // 细圆白柱（每侧6根，以45°双正交柱体构成八角细圆柱，高度错开避免端面闪烁）
  for(let i=0;i<6;i++){
   const cx=s*(3.66+i*3.504)
   B(cx,1.739,.47,.20,.20,13.384,colWhite,wall,0,0)
   B(cx,1.739,.474,.20,.20,13.376,colWhite,wall,0,PI*.25)
  }

  // 2. 两侧各5间寝室（白框上部深色玻璃及上亮窗门 + 旁边窄窗）
  for(let k=0;k<4;k++){
   const fk=.47+F*k
   for(let i=0;i<5;i++){
    const bx=s*(3.66+(i+.5)*3.504)
    const lv=((k*7+i*5+(s>0?3:1))%11)/11
    const doorX=bx-s*.62,winX=bx+s*.66
    // 寝室门：白框及下段实门板 + 上部深色玻璃与上亮窗（sash自动绘制铝棂）
    B(doorX,.04,fk,1.04,.12,2.62,frameWhite,wall)
    B(doorX,.10,fk+1.04,.80,.08,1.48,glassDark,sash,lv*.65)
    // 门旁窄窗
    B(winX,.06,fk+1.04,.88,.16,1.48,winGlass,sash,lv)
   }
  }
 }

 // 3. 中央楼梯段实墙（x=-3.35..+3.35，外墙z=0.61，凹进于外廊）
 B(0,.315,0,6.70,.63,.47,plinthCol,stone)
 B(0,.305,.47,6.70,.61,13.604,wallBase,48)
 B(0,.27,14.069,6.725,.562,.163,roofDark,roofFelt)
 for(let s of duo)B(s*3.25,.62,.47,.20,.10,13.55,tint(wallBase,1.03),stone)

 // 一层3米宽两级浅台阶、小门楣与白色双扇玻璃门
 B(0,.92,0,3.00,.58,.47,stepCol,stone)
 B(0,1.38,0,3.00,.34,.31,0xc1bdb3,stone)
 B(0,1.72,0,3.00,.34,.16,stepCol,stone)
 B(0,.914,3.657,2.66,.655,.16,railCap,cornice)
 B(0,.63,.47,2.22,.12,2.69,frameWhite,wall)
 B(0,.69,.57,1.96,.08,2.48,0x2a414d,pane,.68)
 B(0,.725,.55,.11,.08,2.52,frameWhite,wall)
 B(0,.715,2.48,2.02,.08,.10,frameWhite,wall)
 B(0,.715,.55,2.02,.08,.24,frameWhite,wall)
 for(let s of duo)B(s*.15,.77,1.38,.05,.06,.36,0xd8dce0,cornice)

 // 错半层的小横三段窗（3处半层平台）与顶部双格小窗
 for(let m=0;m<3;m++){
  const wy=3.62+F*m
  for(let ux of [-.84,0,.84])B(ux,.64,wy,.70,.12,.86,stairGlass,sash,.58+m*.08)
  B(0,.67,wy-.08,2.58,.18,.08,railCap,cornice)
 }
 for(let ux of [-.46,.46])B(ux,.64,12.66,.74,.12,.64,stairGlass,sash,.52)
 B(0,.67,12.58,1.84,.18,.08,railCap,cornice)
 B(-1.741,.936,13.466,2.945,.862,.212,slabCol,cornice)

 // 两侧长窄通风窗
 for(let s of duo){
  for(let j=0;j<3;j++)B(s*2.18,.64,4.62+F*j,.40,.12,1.88,0x344c58,sash,.42+j*.08)
 }

 // 4. 平屋面红色小竖板檐口与积雪盖（y=14.074以上至最顶14.58，中段随楼梯凹进）
 B(0,.624,14.02,6.657,.129,.477,eaveRedAlt,cornice)
 for(let i=0;i<6;i++)B(-3.33+(i+.5)*6.66/6,.69,14.01,.46,.08,.49,eaveRed,cornice)
 B(0,.64,14.496,6.579,.24,.093,eaveCap,roof)

 for(let s of duo){
  // 外廊上方红色檐口底板、18片红色小竖板与顶面积雪盖
  B(s*12.445,1.74,14.02,18.23,.12,.48,eaveRedAlt,cornice)
  for(let i=0;i<18;i++)B(s*(3.35+(i+.5)*wingW/18),1.82,14.01,.46,.08,.49,eaveRed,cornice)
  B(s*12.45,1.77,14.50,18.34,.24,.08,eaveCap,roof)
  // 外侧端头与楼梯凹口折返段红色竖板及积雪盖
  B(s*21.50,.84,14.02,.12,1.68,.48,eaveRedAlt,cornice)
  for(let rz of [.45,1.25])B(s*21.58,rz,14.01,.08,.44,.49,eaveRed,cornice)
  B(s*21.52,.825,14.493,.20,1.65,.096,eaveCap,roof)
  B(s*3.39,1.115,14.02,.12,1.13,.48,eaveRedAlt,cornice)
  B(s*3.29,1.18,14.01,.08,.46,.49,eaveRed,cornice)
  B(s*3.38,1.085,14.493,.20,1.13,.097,eaveCap,roof)
 }

 // 5. 零星晾晒衣物（避开底层，仅点缀数处）
 for(const [s,k,i,cw,ch,cc] of [
  [-1,1,1,.92,.68,0x5d8499],
  [-1,2,3,.62,.58,0xe4b558],
  [-1,3,0,.86,.64,0xdfe3dc],
  [1,1,3,.74,.62,0xc87464],
  [1,2,1,.96,.72,0x769478],
  [1,3,4,.58,.54,0x677c96]
 ]){
  const fk=.47+F*k,lx=s*(3.66+(i+.5)*3.504+.22)
  B(lx,1.84,fk+1.04-ch,cw,.07,ch,cc,cornice)
 }
}

// 本新5：健身场能看到红色矮檐和北外廊，楼顶小间以及外廊中断的位置从上方辨认。
function fangtaNewFive(){
 const w=43,d=13.5,h=14.074,F=3.401,wallC=0xeeeae0,stoneC=0xada99e,rail=0xe5e1d6
 const shade=0xac5546,glass=0x354649,inkC=0x485759,trim=0xd1cabe
 cover(0,.034,w,d+.859)
 B(0,.908,0,w+.046,11.792,.496,0x8d8d81,stone)
 B(0,.883,.494,w,d-1.766,h-.494,wallC,48)
 // 北墙与檐下廊分建，南墙是推定的居室面。
 at(0,-4.984,PI,new5NorthGallery)
 at(0,6.75,0,()=>{
  for(let k=0;k<4;k++){
   let y=.47+F*k
   for(let s of duo)for(let j=0;j<5;j++){
    const x=s*(3.97+j*3.83),n=((21*k+j*17+(s>0?7:0))%29+1)/31
    B(x,.059,y+.823,2.227,.176,1.829,0x80817b)
    B(x,.142,y+.883,2.086,.099,1.704,glass,51,k?n:-n)
    B(x,.106,y+.718,2.384,.436,.109,stoneC,cornice)
    if(k&&n>.197){
     B(x+s*1.447,.434,y+.429,.853,.642,.581,wallC,condenser)
     B(x+s*1.447,.396,y+.347,.897,.77,.095,inkC)
    }
   }
   if(!k)continue
   B(0,.109,y+.745,2.195,.276,1.728,glass,sash,.28+k*.175)
   B(0,.213,y+.585,2.423,.38,.162,stoneC,cornice)
  }
  for(let a of duo)for(let x of [1.868,9.527,17.226])B(a*x,.121,.353,.125,.184,h-.369,0xc4c4ba)
  B(0,.06,.155,3.194,.212,2.699,0xbbc1ba)
  B(0,.192,.246,2.909,.196,2.476,0x344853,sash,.378)
  B(0,.327,.171,.107,.113,2.593,0x939899)
  B(0,.987,3.511,4.797,2.13,.268,trim,cornice)
  B(0,1.018,3.76,4.963,2.243,.11,rail,roof)
  B(0,1.048,3.428,1.518,.238,.106,0xffedce,bulb,.765)
  B(0,.377,0,3.911,.934,.21,0xbbbaae,stone)
  B(0,1.113,0,4.136,.582,.104,0xc0bdb2,stone)
 })
 for(let s of duo)at(s*w/2,0,s*H,()=>{
  for(let j=0;j<4;j++){
   B(s*.814,.063,1.441+F*j,1.311,.174,1.774,glass,51,j?.622-.096*j:-.65)
   B(s*.814,.124,1.301+F*j,1.448,.327,.155,stoneC,cornice)
  }
  B(s*-6.562,.062,.315,.117,.142,h-.327,0xd3cfc1)
  B(s*5.892,-.257,.181,1.693,.546,h-.228,wallC,48)
  if(s>0)wallSign(-2.816,.109,2.19,'本新5',1.845,.687,0x344e5c,milk,false)
 })
 // 红檐薄边绕到两端。
 B(0,.86,h-.243,w+.247,11.928,.244,rail,cornice)
 B(0,.82,h,42.933,11.91,.253,0x48474d,roofFelt)
 B(0,6.766,h-.024,w+.12,.246,.603,shade)
 B(0,6.756,h+.555,w+.208,.321,.083,0xded4c4,cornice)
 for(let s of duo){
  B(s*21.422,.807,h-.012,.277,11.696,.594,shade)
  B(s*21.46,.797,h+.563,.324,11.771,.079,0xded4c4,cornice)
 }
 B(-1.168,-1.124,h+.239,5.766,4.838,1.921,0xd3d4ce,stone)
 B(-1.168,-3.598,h+.808,3.674,.113,.834,0x585b5d,screenWall)
 B(-1.168,-1.136,h+2.151,6.076,5.082,.184,0x424349,roof)
 B(-1.168,-3.589,h+2.322,6.16,.24,.08,0xd7d5cf,roof)
 for(let x of [-18.443,-11.771,8.223,12.124,15.971])B(x,1.238,h+.248,.497,.583,.391,0x8f8b88,stone)
 B(11.855,-1.853,h+.249,3.849,.331,.191,0x8e8c8b,cornice,0,.276)
}

// 衔接已有街道。小块石铺地和指示牌只作步行导向。
function westDoorways(){
 const entries=[
  [-350.35,-325.33,-330.33,3.547],[-328.8,-326.33,-330.33,3.54],[-349.95,-312.33,-307.33,3.461],[-328,-313.33,-307.33,3.461],
  [-354.35,-335.08,-330.33,3.664],[-320.15,-336.85,-330.33,3.723],
  [-283.81,-351.09,-359.33,3.427],[-282.86,-340.617,-337.375,3.473],
  [-274.67,-293,-282.33,4.785],[-275.49,-302.767,-316.33,3.747],
  [-273.031,-262.004,-252.33,4.725],[-273.92,-271.506,-282.33,4.084],
  [-192.92,-175.322,-167.33,6.148],[-153.52,-176.47,-167.33,3.826],[-153.52,-186.7,-188.84,3.13],
  [-210.286,-163.448,-167.33,4.084],[-223.41,-147.106,-138.917,3.746],
  [-164.752,-148.67,-129.17,5.614],[-164.752,-158.66,-167.33,3.598]
 ]
 for(let [x,a,b,w] of entries){
  let z=(a+b)/2,d=abs(a-b)+.327
  reserve(x,z,w+3.818,d+.366)
  rect(x,z,w+.523,d,'#a49a88',0,.146)
  rect(x,z,w,d,'#d7ccb4',0,.114)
  let count=round(d/2.31)
  for(let i=1;i<count;i++)rect(x,a+(b-a)*i/count,w-.14,.149,'#c1b39f')
 }
 reserve(-164.802,-142.52,31,15.44)
 reserve(-155.371,-172.908,23.995,4.983)
 reserve(-222.847,-161.455,8.37,5.487)
 patch(-164.73,-145.384,14.236,6.572,'#d1c6b7',0,.624)
 for(let s of duo)rect(-164.725+s*9.29,-138.437,13.57,2.092,'#c8bca7',0,.476)
 rectangularBay(-192.92,-173.715,10.48,3.51)
 rectangularBay(-153.52,-175.022,6.52,3.37)
 rectangularBay(-274.67,-291.24,8.62,4.09)
 rectangularBay(-273.034,-260.175,9.88,4.188)
 function rectangularBay(x,z,w,d){
  rect(x,z,w,d,'#d7cbb6',0,.291)
  reserve(x,z,w+1.27,d+1.14)
 }
}

// 东区新公寓交付航拍中，沿河两段围栏颜色和墩帽都不同。
// 白漆栏杆绕开檐下的低台，沿水的灰墩高出铁栏一截。桥头及支路均留开口。
// 东15到东18的河西岸。路灯、栏杆和小路以东21交付照为参照。
// 东17的两只猫画在楼边，一只靠墙，一只坐在灌木旁。
function eastDormBanks(){
 const pale=0xb7b6ab,post=0x394344,iron=0x717d78
 function bank(x,z,u,v,turn=false){
  const l=hypot(u-x,v-z),n=max(1,round(l/4.742))
  at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
   soft(0,0,l,.702,0,.451)
   B(0,0,.014,l,.378,.326,0x969688,stone)
   B(0,0,.335,l,.493,.128,0xb0ac9e,6)
   B(0,0,.442,l,.067,1.318,iron,52,1)
   for(let f of [.484,1.587,1.771])B(0,0,f,l,.109,.076,0x77817d)
   for(let i=0;i<=n;i++){
    const a=l*(i/n-.5)
    if(i<n)B(a+l/(2*n),0,.305,.094,.139,1.51,iron)
    if(!i&&turn)continue
    B(a,0,0,.527,.522,.47,0x87877c,stone)
    B(a,0,.469,.438,.442,1.461,i%2?0xc2c3ba:pale,48)
    B(a,0,1.914,.532,.526,.101,0x838477,6)
   }
  })
 }
 bank(369.137,57.747,369.137,77.059)
 bank(369.137,81.426,369.137,97.939)
 bank(369.137,101.487,369.137,113.482)
 bank(369.137,113.482,373.16,124.552,true)
 bank(373.16,124.552,375.45,126.735,true)
 // 黑色球形灯沿河交错。路口的栏杆在过桥处断开。
 function globe(x,z){
  const c=0x303c3e
  B(x,z,0,.306,.306,.271,c)
  B(x,z,.23,.119,.119,2.74,c)
  B(x,z,2.934,.28,.28,.078,0x847d67)
  B(x,z,3.004,.337,.337,.143,0xecd49a,bulb,.843)
  B(x,z,3.142,.479,.474,.261,post)
  B(x,z,3.399,.363,.368,.095,c)
  B(x,z,3.467,.174,.181,.082,post)
  lamps.push([x,3.071,z,2.8]);soft(x,z,.663,.673,0,.446)
 }
 for(let [x,z] of [[368.582,62.947],[368.591,89.664],[368.57,108.546],[371.088,120.228]])globe(x,z)
 for(let [x,z] of [[359.992,69.281],[359.984,90.637],[360.003,115.534],[359.968,132.933]])globe(x,z)
 function border(x,z,w,d,green=false){
  rect(x,z,w,d,green?'#96ac6f':'#bebdb2',0,.231)
  if(!green)return
  for(let s of duo)B(x+s*w*.5,z,.006,.149,d,.126,0xc2c0ab,6)
  for(let s of duo)B(x,z+s*d*.5,.003,w,.156,.132,0xc6c3b8,6)
 }
 const old=seed
 for(let [z,v] of [[62.435,95.112],[100.655,137.41]]){
  border(361.351,(z+v)*.5,2.268,v-z)
  for(let x of [360.247,362.414])B(x,(z+v)*.5,.004,.156,v-z,.087,0xceccbd,stone)
 }
 for(let z of [76.025,118.258]){
  border(357.873,z,6.965,3.25)
  reserve(357.978,z,7.22,3.576)
  border(358.124,z-3.636,3.78,3.358,true)
  for(let i=0;i<3;i++)bush(357.058+i*1.063,z-3.759+sin(i*2.63)*.298,.958,[0x527745,0x658448,0x768858][i])
  border(358.234,z+4.483,3.998,4.861,true)
  tree(358.595,z+4.965,7.635,.227,{crown:.83})
  for(let i=0;i<2;i++)bush(357.22+i*1.779,z+3.619,.977,0x5c8148)
  for(let i=0;i<3;i++)B(361.26,z+(i-1)*.966,.001,1.872,.107,.027,0x928e81)
 }
 border(357.998,91.714,4.117,5.036,true)
 tree(357.822,91.856,7.14,.482,{crown:.683})
 for(let i=0;i<3;i++)bush(357.137+i*1.162,93.371,.945,i===2?0x608f42:0x557638)
 for(let z of [72.46,89.189,106.48,116.624]){
  let x=z<114?368.544:369.487
  bush(x,z,.781,0x68894c)
  bush(x-.075,z+1.037,.87,0x608455)
 }
 reserve(359.732,118.274,5.696,37.15)
 reserve(359.614,78.377,5.761,33.882)
 seed=old

 function cat(x,z,a,calico){
  at(x,z,a,()=>{
   const ink=0x36332f,chalk=0xf4eedb,orange=0xc77637,fur=calico?chalk:ink
   soft(0,0,.618,.662,0,1.727)
   // 坐姿的后腿比胸脯宽，尾巴沿脚边绕到身前。
   B(0,-.062,.053,.296,.336,.192,fur)
   B(.137,-.053,.031,.119,.252,.145,calico?orange:ink)
   B(-.137,-.064,.039,.127,.231,.146,ink)
   B(0,.036,.163,.262,.286,.246,fur)
   B(.002,.152,.149,.193,.133,.205,chalk)
   for(let s of duo){
    B(.076*s,.123,.026,.09,.103,.194,chalk)
    B(.081*s,.15,.011,.112,.123,.064,chalk)
   }
   B(-.143,-.216,.028,.228,.083,.088,ink)
   B(-.229,-.055,.026,.092,.296,.092,ink)
   B(-.216,.124,.031,.102,.093,.083,calico?orange:ink)
   B(-.188,.178,.034,.097,.062,.064,calico?0x986437:0x46413d)
   if(calico){
    B(.073,-.097,.202,.167,.159,.134,ink)
    B(-.104,.037,.201,.098,.221,.168,orange)
   }
   // 屈坐，前爪露在毛领下面。黑白那只头略歪，三花的橘尾尖搭在两爪之间。
   B(-.004,.174,.172,.161,.122,.144,chalk)
   B(0,.188,.282,.206,.091,.061,0xe9e3cd)
   B(.007,.17,.326,.216,.103,.056,chalk)
   if(calico){
    B(-.119,.206,.021,.104,.073,.051,0xde8e36,0,0,-.237)
    B(-.072,.231,.024,.075,.068,.049,0xf1aa4a,0,0,-.338)
   }else{
    B(.104,.118,.314,.047,.086,.082,ink)
    B(-.037,.042,.374,.164,.123,.058,ink)
   }
   at(.003,.098,calico?-.192:.186,()=>{
    const cream=0xfff5e1,shadow=0x292627,ginger=0xe88d36
    B(0,-.007,.371,.263,.206,.196,fur)
    B(0,.027,.386,.273,.156,.141,fur)
    B(0,.011,.537,.216,.163,.047,ink)
    B(.068,.092,.439,.124,.066,.131,ink)
    B(-.067,.093,.44,.122,.059,.118,calico?orange:ink)
    if(calico){
     B(-.05,.101,.528,.109,.052,.043,ginger)
     B(-.108,.014,.529,.046,.166,.041,orange)
     B(-.019,.136,.399,.046,.021,.033,0xd68137)
     B(.118,.067,.39,.028,.081,.064,ink)
    }
    for(let s of duo){
     const c=calico&&s<0?orange:ink
     B(s*.092,.003,.545,.088,.095,.048,c)
     B(s*.104,-.001,.586,.069,.071,.038,c)
     B(s*.12,-.009,.62,.041,.052,.03,c)
     B(s*.097,.053,.565,.046,.016,.027,0xb87b71)
     B(s*.108,.037,.59,.026,.017,.026,0xd89585)
     const sx=s*.062
     if(calico){
      B(sx,.128,.46,.044,.018,.039,0xaeaa59)
      B(sx,.138,.458,.019,.011,.046,0x27241c)
      B(sx-.005,.145,.487,.01,.006,.01,cream)
      B(sx,.131,.503,.048,.011,.009,0x242423)
     }else{
      overheadBar(s*.036,.129,.477,s*.064,.131,.484,.009,0x161912)
      overheadBar(s*.064,.13,.484,s*.087,.13,.47,.009,0x161912)
      B(sx,.131,.475,.028,.006,.006,0x979a60)
     }
     B(s*.042,.128,.402,.062,.048,.041,cream)
     B(s*.069,.113,.418,.036,.041,.024,chalk)
     overheadBar(s*.003,.159,.409,s*.033,.159,.402,.004,0x955e50)
     for(let i=-1;i<=1;i++){
      let reach=.157+.026*(1-abs(i))
      overheadBar(s*.054,.154,.424+i*.009,s*reach,.169-i*.018,.428+.032*i,.0025,0xe2d3bb)
     }
    }
    B(.005,.11,.368,.118,.071,.083,chalk)
    B(0,.121,.433,.049,.032,.064,chalk)
    B(.005,.119,.491,.028,.029,.029,chalk)
    B(.002,.151,.408,.006,.013,.018,0x684538)
    B(0,.154,.432,.04,.023,.019,calico?0xb57556:0x915e56)
    B(.002,.157,.424,.024,.022,.011,0x79443a)
   })
   // 落叶围着猫留出脚印。偏转和颜色只与局部编号有关。
   for(let i=0;i<39;i++){
    const t=i*2.39996+.21,r=.291+(i%17)*.028,u=r*cos(t),v=r*sin(t)*.739
    if(!calico&&.856*v+.516*u>.37||calico&&.87*v-.493*u>.259)continue
    const c=[0xb59150,0x8c693b,0xc59361,0xaeb365,0x5d6f31,0xa99464][i%6]
    B(u,v,.009+.004*(i%4),.069,.034,.016,c,0,0,-t)
    if(i%4===0){
     for(let s of duo)overheadBar(u,v,.014,u+s*.043,v-.021,.087+.047*s,.013,s<0?0x779c42:0x97b450)
    }else if(i%3===0)overheadBar(u,v,.016,u+.079,v+.095,.042,.006,0xdbc597)
   }
  })
 }

 border(359.48,109.212,1.15,4.695,true)
 for(let [x,z,w,d] of [[359.506,109.256,.936,4.554],[358.142,114.542,3.532,2.876]]){
  rect(x,z,w,d,'#a69d7d',0,.239)
  for(let i=0;i<16;i++){
   const u=x+w*.422*sin(i*1.879),v=z+d*.434*cos(i*2.863)
   B(u,v,.012,.095,.052,.031,[0x91764e,0xb4a068,0xbd9453,0x837857][i%4],0,0,i*.639)
   if(i%2===1&&abs(v-110.479)>.352&&abs(v-113.695)>.287){
    B(u-.056,v,.032,.062,.061,.123,0x798852,2)
    B(u-.097,v+.025,.042,.033,.052,.161,0x939e5d,2)
   }
  }
 }
 for(let [x,z,s] of [[357.407,113.568,.475],[358.038,113.773,.638],[358.827,114.667,.776],[358.958,114.178,.354],[356.74,113.507,.53]])bush(x,z,s,0x598049)
 // 东17墙角的窄挂管和齐腰扶手，照片只拍到贴近墙脚的一段。
 const xo=358.748
 B(xo,110.236,.078,.071,.066,3.175,0x86877c,6)
 B(xo+.026,110.239,.068,.097,.092,.181,0x7a7e76,6)
 for(let y of [.381,1.173,2.761])B(xo,110.238,y,.143,.115,.046,0x6d736d)
 overheadBar(xo,110.237,3.236,xo-.096,110.237,3.447,.071,0x979992)
 for(let y of [.883,1.084])B(xo+.079,109.296,y,.054,1.684,.048,0xb6bbb8)
 for(let z of [108.452,109.305,110.125])B(xo+.079,z,.026,.049,.048,1.065,0x9ca8a4)
 for(let i=0;i<53;i++){
  let z=109.028+(i*.51)%2.318,x=358.944+.883*((i*3.35)%2.326)/2.326
  if(hypot(x-359.402,z-110.479)<.334)continue
  for(let q of duo)overheadBar(x,z,.021,x+q*.047,z+.051*sin(i),.043+.081*abs(sin(i*2.55)),.014,(i+q)%3?0xb6a360:0x7d9846)
 }
 cat(359.402,110.479,1.028,false)
 cat(359.631,113.695,2.087,true)
 at(359.631,113.695,2.087,leafyCorner17)
}

function eastWaterCourts(){
 const iron=0x374744,enamel=0xe1e7e4
 function rail(x,z,u,v,bank=false,white=false,joined=false){
  const run=hypot(u-x,v-z),h=bank?1.819:1.163,base=bank?.449:.141
  const c=white||!bank?enamel:iron,n=max(1,round(run/(bank?5.146:2.2)))
  at((u+x)/2,(z+v)/2,atan2(z-v,u-x),()=>{
   soft(0,0,run+.153,bank?.554:.297,0,.379)
   B(0,0,0,run,bank?.416:.235,base,bank?0x92938a:0xd2cebf,stone)
   B(0,0,base,run,bank?.503:.271,.092,bank?0xb8b8ab:0xe7e4d9,6)
   B(0,0,base+.157,run,.049,h-base-.157,c,52,bank?0:1)
   for(let y of [base+.197,h-.229,h-.052])B(0,0,y,run,.096,.062,c)
   for(let i=0;i<=n;i++){
    const px=run*(i/n-.5)
    if(!bank){
     B(px,0,.142,.113,.128,h-.058,c)
     continue
    }
    if(!i&&joined){B(px+run/(2*n),0,base+.122,.111,.114,h-base-.051,c);continue}
    const w=white?.696:.604
    B(px,0,.023,w+.091,.54,.697,0x9f9f95,stone)
    B(px,0,.716,w,.447,1.427,white?0xe5e5dc:0xb7b7ac,stone)
    B(px,0,2.129,w+.129,.593,.139,0x7d7f76,6)
    if(white)B(px,0,2.262,w+.013,.447,.082,0x686e69,6)
    if(i<n)B(px+run/(2*n),0,base+.122,.111,.114,h-base-.051,c)
   }
  })
 }
 for(let [z,v] of [[56.36,76.3],[82.336,97.413],[102.008,112.835]])rail(374.462,z,374.462,v,true)
 rail(374.462,112.835,377.429,120.159,true,false,true)
 rail(377.429,120.159,417.738,120.159,true,false,true)
 rail(428.314,117.117,446.67,112.773,true,true)
 rail(446.67,112.773,506.623,112.773,true,true,true)

 // 南面架空层外的深色便道绕开草地，白栏杆在西头的台阶前断开。
 rect(396.128,74.801,43.148,14.237,'#626971',0,1.618)
 rect(396.5,99.427,43.688,21.697,'#626971',0,1.427)
 rect(376.623,87.346,3.565,15.133,'#697079',0,1.142)
 rect(396.222,116.703,39.351,5.394,'#656b71',0,1.89)
 function lawn(x,z,w,d){
  rect(x,z,w+.626,d+.638,'#d0cdbe',0,.948)
  rect(x,z,w,d,'#86ab65',0,.713)
 }
 for(let s of duo)for(let j=0;j<2;j++)lawn(395.74+(4.472+j*8.852)*s,73.292,6.714,4.072)
 for(let j=-1;j<=1;j++)lawn(394.65+j*10.7,99.24,8.59,6.33)
 // 东22北翼西端的低处通风井与小台阶，留出入口和横向通道。
 const x=378.184,z=88.62
 B(x+.755,z,0,2.226,4.884,.119,0x9a9c94,stone)
 B(x+1.228,z,.107,.925,3.271,1.996,0x677176,18)
 B(x+1.235,z,2.093,1.131,3.515,.144,0x98a5a7,6)
 rail(x-.378,z-2.537,x-.378,z+2.493)
 rail(x-.378,z-2.537,x+1.851,z-2.537)
 rail(x-.378,z+2.493,x+1.851,z+2.493)
 rail(380.452,92.512,384.02,92.512)
 rail(380.452,92.512,379.475,91.49)
 rail(384.02,92.512,384.02,91.107)
 for(let i=0;i<4;i++)B(375.697,94.962-i*.465,0,1.936,.478,.102+i*.106,0xc1beb1,stone)
 B(375.697,92.359,0,1.943,2.043,.418,0x70757d,stone)
 rail(376.559,91.289,376.559,94.811)
 rail(379.908,116.786,386.034,116.786)
 rail(379.908,116.786,379.143,115.924)
 rail(386.034,116.786,386.034,115.376)
 // 新公寓与老住宅之间的隔栏，在东西向通道两侧收头。
 rail(418.25,82.457,418.25,96.267)
 rail(418.25,103.199,418.25,117.853)
 const prev=seed
 for(let [tx,tz] of [[375.435,74.742],[375.762,84.973],[375.926,96.471],[375.951,102.721],[377.483,116.663]]){
  tree(tx,tz,8.728+.95*sin(tz),.244,{crown:.72})
 }
 for(const [tx,tz] of [[430.238,115.447],[437.773,113.751],[444.157,112.418],[451.765,112.214],[459.002,112.23],[471.074,112.224],[478.184,112.226]]){
  tree(tx,tz,max(8.58,8.614+1.427*sin(tx)),.421+.137*cos(tx*.455),{trunk:.688,crown:.928})
 }
 seed=prev
}

// 教工住宅南排。西南角是矮院，院门和各段小棚在交付航拍前景可辨，
// 北面住宅之间有树，照片没有显示每户都带院墙。
function eastResidenceYards(){
 const wallC=0xebe9db,ash=0x989890,cap=0x646a69,h=1.973
 rect(443.447,105.317,32.523,1.474,'#cfcabc',0,.161)
 function run(x1,x2){
  const w=x2-x1,n=max(1,round(w/3.436)),x=(x1+x2)*.5
  soft(x,0,w,.664,0,.517)
  B(x,0,0,w,.398,.293,ash,stone)
  B(x,0,.286,w,.311,h-.286,wallC,stone)
  B(x,0,h-.023,w,.427,.142,cap,6)
  for(let j=0;j<=n;j++){
   const u=x1+w*j/n
   B(u,0,0,.431,.474,h+.117,j%3?0xb0afa4:0xa8a79b,stone)
   B(u,0,h+.105,.534,.587,.143,0x777b71,6)
  }
 }
 function door(x,c){
  B(x,-.015,.021,1.513,.189,h-.023,0x585650)
  B(x,.062,.039,1.376,.093,h-.129,c,18)
  B(x+.411,.119,.956,.167,.112,.135,0xb1a47b)
  B(x,0,h-.041,1.943,.612,.126,cap,6)
 }
 function shed(x,w,d,c){
  B(x,-d+.092,.093,w,.194,1.981,0x9d9d96,stone)
  for(let s of duo)B(x+s*(w*.5-.064),-d*.5,.074,.171,d,2.171,0xbaafa0,stone)
  B(x,-d*.5,2.24,d+.392,w+.217,.157,c,overheadSteel,-.113,H)
  const n=round(w/.564)
  for(let j=0;j<n;j++)B(x+((j+.5)/n-.5)*w,-d*.5,2.391,d+.424,.061,.055,0xabb0ad,overheadSteel,-.113,H)
  B(x,.173,2.134,w+.281,.144,.109,0x727a79,6)
 }
 at(443.847,104.763,-.021,()=>{
  run(-15.837,-8.288)
  door(-7.411,0x947055)
  run(-6.534,6.325)
  door(7.202,0x71665a)
  run(8.079,15.461)
  at(-15.862,-4.292,-H,()=>run(-4.192,4.192))
  at(15.456,-1.915,-H,()=>run(-1.754,1.754))
  shed(-12.065,7.093,2.247,0x60686d)
  shed(-3.646,3.793,2.063,0x7c7d76)
  shed(3.243,2.463,2.092,0x3479a1)
  B(3.243,-1.222,2.49,2.584,2.336,.081,0x3189b5,overheadSteel,-.113,H)
  for(let j=-3;j<=3;j++)B(3.243+j*.295,-1.224,2.565,2.574,.047,.044,0x619db7,overheadSteel,-.113,H)
  shed(11.926,6.516,2.131,0x92958b)
  B(-9.505,.661,.073,1.427,1.057,1.827,0x765a48,18)
  B(-9.513,.671,1.899,1.737,1.235,.174,0xd8d4be,6)
  B(-9.508,1.285,1.862,1.682,.117,.112,0x937752)
  for(let x of [-14.281,-7.411,7.202,14.263]){
   B(x,.158,.057,.282,.121,.641,0xbab8aa,stone)
   B(x,.236,.634,.328,.158,.094,0x7a7d73,cornice)
  }
  for(let x of [-6.065,-.512,6.159,14.794])B(x,.18,.09,.12,.11,1.937,0xa7a698)
 })
 // 沿楼后侧有一条窄路。屋檐下的单元门前各留一小块浅灰踏步。
 for(let i=0;i<4;i++){
  const z=52.182+i*13.412
  rect(443.31+i*.223,z,37.426,2.443,'#b9b9af',-.033,.184)
  rect(443.31+i*.223,z-.327,37.438,1.58,'#cccbc0',-.033,.115)
 }
 for(let i=0;i<3;i++){
  const z=54.819+i*14.218
  rect(486.99,z,41.839,2.618,'#b5b4ad',-.027,.169)
  rect(486.99,z-.304,41.791,1.678,'#c9c9be',-.027,.14)
 }
 rect(426.333,78.426,2.135,54.819,'#bcbab1',-.026,.27)
 rect(460.646,78.63,2.045,54.739,'#c2c1b7',-.019,.319)
 rect(506.393,74.004,2.675,41.834,'#bdbdb2',-.017,.235)
 rect(466.012,75.702,1.671,42.879,'#c6c3b8',-.009,.2)
 rect(507.17,101.189,1.79,11.822,'#bcbaaf',-.022,.182)
 // 南排与河边都能看到停车的白线。河岸斜收，保留中间车道和西侧的开口。
 function car(x,z,a,c,suv=false){
  const d=suv?4.02:3.841,e=d*.5,w=1.782,t=suv?1.526:1.354
  at(x,z,a,()=>{
   const grey=0x565e63,paneC=0x35485a,steel=0x878d90
   soft(0,0,w+.165,d+.169,0,1.238)
   B(0,0,.233,w-.121,d-.131,.327,grey)
   B(0,0,.389,w,d-.134,.427,c)
   B(0,-.082,.812,w-.136,d-.441,.111,c,cornice)
   B(0,-.213,.911,w-.221,d*.661,t-.924,paneC)
   B(0,-.267,t-.089,w-.249,d*.55,.157,c,cornice)
   B(0,d*.26,t-.441,.626,w-.258,.091,paneC,overheadSteel,.658,H)
   B(0,-d*.381,t-.387,.454,w-.254,.088,paneC,overheadSteel,-.725,H)
   B(0,e-.067,.444,.991,.074,.227,0x3a4348,screenWall)
   B(0,e-.05,.285,1.666,.136,.119,steel)
   B(0,e-.016,.365,.449,.072,.166,0x416487)
   B(0,-e+.041,.462,.439,.061,.162,0x3e6795)
   B(0,-e+.074,.317,1.611,.099,.116,grey)
   for(let s of duo){
    B(s*.654,e-.039,.594,.383,.112,.132,0xebe9dc)
    B(s*.676,-e+.05,.619,.326,.101,.186,0xab4437)
    B(s*.793,-.232,.898,.066,.108,t-.898,grey)
    B(s*.889,.593,.914,.187,.204,.124,c)
    if(suv)B(s*.65,-.304,t+.085,.063,1.724,.066,steel)
    for(let k of duo){
     B(s*.791,d*.303*k,.023,.314,.626,.547,0x363a3c)
     B(s*.951,d*.303*k,.142,.042,.342,.312,0xa3a59f)
    }
   }
  })
 }
 fill([[424.52,111.872],[446.593,111.872],[446.606,112.604],[428.309,116.936],[424.52,116.958]],'#929899')
 // 教工宿舍南侧与河边车位升级为高清3D实体标线（替代旧2D模糊线条）
 for(let i=0;i<3;i++)B(424.818+i*2.448,114.319,.012,.13,4.42,.018,0xf2eee2)
 B(427.256,116.472,.012,4.94,.13,.018,0xf2eee2)
 B(433.969,114.356,.012,4.88,.11,.018,0xf0eadd)
 for(let s of duo)B(433.969+s*2.393,113.271,.012,.11,2.25,.018,0xf0eadd)
 car(426.038,114.278,PI-.012,0xecece6,true)
 car(428.475,114.233,PI+.031,0xc7cccd)
 car(433.941,113.238,H+.033,0x476e98)
 // 树荫下的非机动车靠北。东边的白车、深色车与蓝车朝向道路。
 rect(477.128,102.111,21.769,8.039,'#aaaca6',0,.331)
 rect(476.948,103.794,20.737,4.408,'#939897',0,.12)
 parkingBays(476.965,105.99,8,2.549,4.16,0,-1,0xeeeee4)
 for(let [i,c] of [0xeaece6,0,0xedece6,0x316895,0x42484c,0,0xdfe4e0,0].entries()){
  const u=468.046+i*2.549
  B(u,102.146,.014,1.181,.131,.124,0x998e79)
  if(c)car(u+.041*cos(i),103.916+.016*sin(i),(i===4?PI:0)+.029*sin(i*4.137),c,i===2||i===4)
 }
 // 院东西两端有窄路，开口留在折墙外。只放低矮灌木，不挡门和车道。
 const saved=seed
 for(let [x,z] of [[429.277,104.974],[435.195,105.13],[441.124,105.228],[453.697,105.39],[458.448,105.488],[461.249,104.793],[465.686,104.786]]){
  rect(x,z,1.623,.693,'#808464',0,.138)
  bush(x,z,.817+.133*cos(x),0x5f8b4a)
 }
 seed=saved
 // 照片上的白色路灯和灰色细杆分立在车道与树之间。
 function light(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.04,.287,.266,.362,0x8f9187,stone)
   B(0,0,.386,.119,.12,3.678,0xe6e6e0)
   overheadBar(0,0,4.037,0,.382,4.287,.112,0xcacac2)
   B(0,.612,4.214,.228,.614,.152,0xe1e3df,cornice)
   B(0,.673,4.168,.194,.403,.065,0xf3efd8,bulb,.451)
  })
 }
 light(430.243,114.526,PI)
 light(465.637,103.631,0)
 B(460.693,102.465,.041,.195,.191,7.435,0x929995,stone)
 B(460.693,102.465,7.182,1.226,.137,.122,0x999d9a)
 for(let j=-1;j<2;j++)B(460.693+j*.424,102.462,7.288,.136,.128,.227,0xc8cfcb)
}

// 住宅东侧树下能看见少量两轮车。车架与车位之间留一条横向小路。
function eastResidenceCycles(){
 const steel=pick([0x787f7c,0x899998,0x707c80])
 for(let j=0;j<11;j++){
  if(ran()<.19)continue
  const c=pick([0x9d6a4b,0x3c7385,0x74772c,0x6c6c72])
  const u=468.144+j*1.464+(j>=6?2.267:0)
  parkedCycle(u,99.146+.093*cos(j),H+.171*sin(j*1.74),c,j%3===2)
 }
 for(let [x,w] of [[471.779,8.642],[482.185,7.096]]){
  B(x,100.372,.468,w,.096,.064,steel,cornice)
  for(let j=-1;j<=1;j++)B(x+j*w*.491,100.372,.019,.075,.104,.531,steel)
 }
 cover(477.15,99.252,20.217,2.912,0,.32)
}

// 南院与球场之间的小河。东20以东沿河有五间低屋，葑门路上的
// 石栏为五格花板，西端接一幢有红窗的小楼，东端折向白墙。
function eastDormBranch(){
 const water=[[374.245,122.325],[373.991,128.512],[373.965,139.419],[374.361,147.585],[374.574,158.641],[374.453,165.582],[374.604,172.192],[375.725,177.314],[375.894,179.973]]
 // 此处只有两米多宽，依紧邻球场的实测岸线分层绘制。
 function strokeBank(points,size,col){track(points,size,col,null,true)}
 for(let [u,c] of [[3.141,'#968e7d'],[2.573,'#695e52'],[2.176,'#369da5'],[1.431,'#64bfb4'],[.672,'#48aeb5']])strokeBank(water,u,c)
 for(let i=1;i<water.length;i++)rivers.push([...water[i-1],...water[i],1.088])
 reserve(373.008,155.746,7.144,46.548)
 // 衔接支河上方的东西向步道。
 rect(374.003,130.4,4.295,5.338,'#afa996',0,.055)
 rect(374.003,130.4,4.315,4.625,'#d5c8aa',0,.053)
 for(let i=-2;i<=2;i++)rect(374.003+.744*i,130.4,.061,4.601,'#b9ac94',0,.013)
 const iron=0x404f4e,granite=0xb1ada0,stoneCap=0xd2cfbe
 function rails(x,z,u,v,h=1.29,white=false){
  const l=hypot(u-x,v-z),n=max(1,round(l/2.735)),c=white?0xd9d9cc:iron
  at((u+x)*.5,(v+z)*.5,atan2(z-v,u-x),()=>{
   soft(0,0,l,.332,0,.337)
   B(0,0,0,l,.221,.201,0x8e9084,stone)
   B(0,0,.187,l,.055,h-.261,c,52,1)
   for(let y of [.238,h-.334,h-.094])B(0,0,y,l,.091,.08,c)
   for(let i=0;i<=n;i++){
    const x=l*(i/n-.5)
    B(x,0,.013,.119,.135,h+.064,c)
    B(x,0,h+.045,.163,.153,.089,white?stoneCap:0x586361)
   }
  })
 }
 // 横路在球场北边跨河，靠东22的一段保留原有白色立柱。
 for(let z of [127.831,132.942]){
  rails(371.753,z,376.315,z,1.093,true)
  for(let x of [371.771,376.301]){
   B(x,z,0,.468,.44,.511,granite,stone)
   B(x,z,.46,.259,.271,.806,stoneCap,6)
   B(x,z,1.252,.347,.36,.112,0xc2c0b5)
  }
 }
 rails(375.169,133.176,375.54,147.835,1.975)
 rails(375.563,148.112,375.814,172.105,1.969)
 rails(375.815,172.119,376.726,175.622,1.831)
 rails(372.71,133.383,372.901,145.276)
 rails(373.193,145.595,373.312,164.826)
 rails(373.319,165.164,373.449,172.089)
 // 低屋按岸线错落。靠路一面只能看到局部，门窗分格为估计。
 function hut(x,z,w,d,h,a,type){
  at(x,z,a,()=>{
   const c=[0xe2e0d5,0xd7d8ce,0xe6e3d7,0xdcd7c8,0xd8d6cd][type],gray=0x7f8886
   cover(0,0,w,d)
   B(0,0,0,w+.076,d+.088,.287,0x97958c,stone)
   B(0,0,.273,w,d,h-.273,c)
   B(0,0,h-.111,w+.209,d+.224,.178,0x72777a,6)
   if(type===2||type===4){
    B(0,0,h+.051,w+.091,d+.108,.106,0x707576,49)
    for(let s of duo)B(0,s*(d*.5-.02),h+.132,w+.096,.166,.269,c)
    B(.28,.941,h+.141,.998,.782,.442,0xa6a6a1,18)
    B(.28,.941,h+.568,1.089,.885,.091,0xbabbb2,6)
   }else{
    const rise=.614,run=w*.5+.157,ang=atan2(rise,run)
    for(let i=0;i<6;i++)B(0,0,h+.003+i*.101,w*(1-(i+.06)/6),d-.056,.102,c)
    for(let s of duo)B(s*run*.5,0,h+.016+rise*.5,hypot(rise,run),d+.261,.127,0x666c6c,overheadSteel,ang,s>0?PI:0)
    B(0,0,h+.645,.214,d+.361,.108,0x818580,roof)
   }
   at(w*-.5,0,-H,()=>{
    let n=d>3.971?3:2
    lineOf(n,d-.265,(t,b,i)=>{
     if(i===(type%2?0:n-1)){
      B(t,.045,.062,b*.797,.132,2.176,0x4c595a,18)
      B(t,.091,2.227,b*.885,.414,.129,gray,6)
     }else{
      B(t,.037,1.104,b*.816,.156,1.034,0x49616a,55,(i+type+1)/8)
      B(t,.103,1.012,b*.87,.276,.11,0xcacabb,6)
     }
    })
   })
  })
 }
 hut(371.385,147.473,2.371,3.376,2.964,.046,0)
 hut(371.592,152.695,2.613,2.917,2.747,.055,1)
 hut(371.684,161.492,2.726,5.019,3.146,.063,2)
 hut(371.768,168.468,2.66,5.078,2.785,.074,3)
 hut(360.148,169.286,2.992,5.185,3.234,PI+.059,4)
 // 临街红棂窗、平台护栏和瓦檐。小楼只表现临街一面和屋顶。
 at(371.426,176.494,0,()=>{
  const w=3.017,d=6.211,white=0xe7e4dc,redFrame=0x7a4437
  cover(0,0,w,d)
  B(0,0,0,w,d,6.205,white)
  B(0,3.117,.11,2.692,.162,2.478,0x373c3a,curtain,.64)
  B(0,3.242,.014,2.751,.46,.144,0xa9a59a,stone)
  B(0,3.388,.119,1.172,.258,.064,0x99524a)
  for(let s of duo){
   B(s*1.164,3.196,.131,.299,.16,2.444,0x583c34)
   B(s*.841,3.21,.152,.096,.191,2.372,0x734238)
   B(s*.107,3.296,.958,.057,.071,.674,0xc3b295)
   for(let k=0;k<3;k++)B(s*.588,3.244,.412+.399*k,.361,.065,.06,0x69574d)
  }
  B(0,3.279,2.163,2.719,.119,.098,0x8d5944)
  B(0,3.242,2.43,2.658,.143,.101,0x674134)
  B(0,3.258,2.243,1.437,.082,.071,0xd6bf93,bulb,.467)
  B(.142,3.224,.153,.087,.083,2.421,iron)
  B(0,3.195,2.55,w+.116,.322,.841,0xe8e5dc,6)
  B(0,3.122,3.386,2.886,.131,2.311,0x4e4542,15,.182)
  for(let i=-4;i<=4;i++)B(i*.349,3.232,3.343,.057,.098,2.441,redFrame)
  for(let j=0;j<=5;j++)B(0,3.238,3.379+.469*j,2.889,.104,.059,redFrame)
  B(0,.13,5.913,w+.244,d+.339,.342,0x87877c,6)
  B(0,0,6.234,w+.112,d+.118,.127,0xa6a69d,49)
  for(let s of duo){
   B(s*1.483,1.709,6.355,.08,2.794,.795,iron,52,1)
   B(s*1.485,1.709,7.14,.078,2.813,.065,iron)
   at(s*1.508,-.54,H*s,()=>{
    for(let i=-1;i<=1;i++){
     B(i*1.469,.065,3.834,.825,.158,1.502,0x5f5550,54,.33+i*.126)
     B(i*1.469,.071,1.064,.772,.164,1.103,0x51555a,54,.56+i*.132)
    }
    B(.935,.211,2.674,.798,.518,.602,0xc7c5bf,condenser)
   })
  }
  B(0,3.093,6.352,2.971,.081,.786,iron,52,1)
  B(0,3.093,7.128,2.992,.096,.083,iron)
  B(0,-1.727,6.335,2.612,2.288,1.123,white)
  for(let i=0;i<6;i++)B(0,-1.727,7.457+.113*i,2.64*(1-(i+.23)/6),2.328,.14,white)
  for(let s of duo)B(s*.709,-1.717,7.736,1.597,2.531,.143,0x525c60,overheadSteel,.458,s>0?PI:0)
 })
 // 五格石栏的西端一格实心，其余用分段石板留出云形透孔。
 function panel(x,z,w,n,a,solid){
  at(x,z,a,()=>{
   const dx=w/n,c=0xb9b7ad
   soft(0,0,w+.19,.531,0,.509)
   B(0,0,0,w+.157,.438,.195,0x888982,stone)
   B(0,0,.181,w+.064,.237,.084,granite,6)
   B(0,0,1.033,w+.062,.209,.124,c,6)
   for(let i=0;i<=n;i++){
    let u=(i-n/2)*dx
    const thick=i%2===0||i===n
    B(u,0,.227,thick?.193:.112,.233,.921,c,stone)
    if(!thick)continue
    B(u,0,1.12,.238,.279,.107,stoneCap,6)
    B(u,0,1.226,.176,.217,.143,granite)
    B(u,0,1.363,.135,.182,.061,0xa0a199)
   }
   lineOf(n,w,(u,p,i)=>{
    B(u,0,.241,.201,.167,.222,c,stone)
    B(u,0,.889,.196,.171,.148,c,stone)
    B(u,0,.462,p-.076,.154,.121,c)
    B(u,0,.804,p-.076,.154,.108,c)
    if(i===solid)B(u,0,.562,p-.077,.163,.26,c)
    else for(let s of duo){
     B(u+s*p*.357,0,.548,p*.245,.148,.268,c)
     B(u+s*p*.177,0,.563,p*.182,.149,.081,c)
     B(u+s*p*.178,0,.742,p*.187,.151,.091,c)
    }
   })
  })
 }
 panel(375.987,180.067,5.897,5,0,0)
 panel(378.934,179.113,1.901,2,H,-1)
 function whiteWall(x,z,w,windows=false){
  B(x,z,0,w,.398,.27,0x938f85,stone)
  B(x,z,.253,w,.313,2.418,0xe8e6df)
  B(x,z,2.642,w+.152,.545,.152,0x465055,6)
  for(let i=0;i<3;i++)B(x,z,2.781+.094*i,w+.216,.839-.224*i,.112,0x45494c,pantile)
  if(windows)for(let i of [-1,0,1]){
   B(x+i*.906,z+.167,.719,.686,.137,1.487,0xb6b8b4,6)
   B(x+i*.906,z+.243,.806,.473,.08,1.31,0x424b4f,50)
  }
 }
 whiteWall(382.53,178.166,7.289)
 whiteWall(394.378,178.206,3.456,true)
 rails(396.116,178.206,416.817,178.206,2.274)
 rails(378.94,176.734,378.94,178.025,2.193)
 rect(386.965,178.293,19.749,3.318,'#b9b6a7',0,.139)
 rect(389.122,177.177,5.982,5.474,'#aca998',0,.183)
 for(let i=0;i<3;i++)rect(389.188,175.324+.522*i,5.741,.085,'#827e73',0,.027)
 for(let x of [392.218,392.05,391.882,391.714,391.546,391.378,391.21]){
  B(x,178.209,.066,.083,.346,1.469,0xaab0ae)
  B(x,178.211,1.443,.142,.366,.114,0xd3d5d1)
  B(x,178.211,.021,.147,.43,.136,iron)
 }
 B(392.54,178.216,0,.292,.382,1.628,0x798287)
 B(392.526,178.223,1.559,.337,.43,.124,0xbbc1bd)
 parkedCycle(381.703,178.916,.028,0x629894,true)
 B(383.419,179.206,.029,.113,.111,2.457,0x4f5958)
 B(383.419,179.204,2.214,2.261,.107,.502,0x30528b)
 lettering(383.419,179.275,2.468,'葑门路',1.853,.339,0xe9ebdf)
 const old=seed
 for(let [x,z,v] of [[380.251,176.261,.363],[384.887,176.292,.417],[399.557,176.757,.315],[406.189,176.595,.239],[413.286,176.369,.556]])tree(x,z,6.831+1.134*sin(x),v,{crown:.796})
 seed=old
}

// 葑门路以北、教工住宅隔河的一段。支河以南的学校和居民楼作街景，
// 不给它们分配校内地标。校方两段航拍可以辨认临河白楼及树列。
function eastSouthShore(){
 const saved=seed
 seed=220861
 const chalk=0xe9eae1,white=0xecece5,light=0xd1d5d3,iron=0x465358,gray=0x899193,slate=0x585e64
 function verge(x,z,w,d,c,a=0){
  rect(x,z,w,d,c,a,.207)
 }
 function canopy(x,z,h,t,r=.781){
  tree(x,z,h,t,{crown:r,trunk:.703})
 }
 function grill(x,z,u,v,h=1.963,net=false,pale=false){
  const w=hypot(x-u,z-v),n=max(1,round(w/(net?3.617:3.99))),a=atan2(z-v,u-x)
  const c=net?0x547963:pale?0xc2c6c0:0x5a655f
  at((x+u)*.5,(z+v)*.5,a,()=>{
   soft(0,0,w,.26,0,.311)
   B(0,0,.009,w,.237,.216,0xa1a396,stone)
   B(0,0,.211,w,.082,h-.235,c,net?35:52,net?.658:.215)
   for(let y of [.221,h*.624,h-.084])B(0,0,y,w,.11,.07,c)
   for(let j=0;j<=n;j++){
    const q=(j/n-.5)*w
    B(q,0,.018,.138,.156,h+.078,c)
    B(q,0,h+.081,.171,.192,.064,pale?0xd4d5ca:c)
    if(!net&&j%2===0){
     B(q,0,.018,.376,.369,.527,0x8d9188,stone)
     B(q,0,.538,.319,.327,h-.426,pale?0xd4d6cb:0xa1a69a,stone)
     B(q,0,h+.066,.463,.422,.142,0x7f857f,cornice)
    }
   }
  })
 }
 // 葑门路白墙的三孔花格东面是灰栏杆。西面窄门通到场地边的竖向便道。
 const sx=395.935,sz=149.396
 function play(){
  const w=18.326,d=29.264,ink='#eef2d9',tartan='#965045',lines='#ece1d3',field=['#649950','#5d9843','#6ca44d']
  reserve(394,154.43,36,41)
  verge(397.066,149.183,38.111,30.917,'#b4ae9e')
  verge(395.572,149.093,32.463,30.414,'#7d9a72')
  verge(383.864,153.976,3.279,39.478,'#c4bfb0')
  verge(389.278,172.016,5.679,8.336,'#bab7ac')
  verge(387.49,172.281,9.32,3.459,'#b6b5aa')
  verge(409.713,149.348,3.419,30.821,'#b6b4a5')
  verge(414.831,149.46,8.199,3.277,'#bdb9ac')
  runningTrack(sx,sz,w,d,{radius:39.471,pitch:1.541,lanes:6,base:tartan,ink:lines})
  pen.save()
  pen.translate(sx,sz)
  pen.scale(w/80,d/136)
  for(let [r,c] of [[40.412,'#8f9c80'],[39.471,tartan],[30.188,'#679c53']])rect(0,0,r*2,56+r*2,c,0,r)
  for(let i=0;i<=6;i++){
   const r=39.471-1.541*i
   pen.beginPath();pen.roundRect(-r,-28-r,r*2,56+r*2,r)
   pen.strokeStyle=lines;pen.lineWidth=i&&i<6?.314:.493;pen.stroke()
  }
  pen.restore()
  // 2022 交付照里跑道为红褐色，草坪深浅交替。
  const fw=11.598,fd=18.483,b=fw*.448,t=fd*.439
  current.courts.push([sx,sz,0,fw*.5,fd*.5,5,field])
  pen.save();pen.translate(sx,sz)
  rect(0,0,fw,fd,field[0])
  for(let i=0;i<12;i++)rect(0,(i-5.5)*t/6,b*2,t/6+.04,field[1+i%2])
  track([[-b,-t],[b,-t],[b,t],[-b,t],[-b,-t]],.131,ink)
  track([[-b,0],[b,0]],.136,ink)
  track(oval(0,0,b*.247,b*.247,32),.115,ink)
  for(let s of duo){
   for(let [u,v] of [[.535,.269],[.257,.097]]){
    const q=b*u,r=t*(1-v)*s
    track([[-q,t*s],[-q,r],[q,r],[q,t*s]],.124,ink)
   }
   at(sx,sz+s*t,s===1?0:PI,()=>{
    const post=0xf0eee2
    for(let a of duo){
     B(a*1.347,0,.024,.092,.093,1.471,post)
     B(a*1.347,.449,.039,.073,.921,.068,post)
     overheadBar(a*1.347,.884,.084,a*1.347,.281,1.443,.061,0x919d8d)
    }
    B(0,0,1.483,2.788,.103,.089,post)
    B(0,.832,.123,2.621,.053,1.019,0xc9d8c3,35,-.704)
    for(let j=-3;j<=3;j++)overheadBar(j*.389,.034,1.461,j*.389,.838,1.131,.028,0xb7c4af)
    for(let a of duo)B(a*1.308,.427,.111,.049,.764,1.04,0xc1cfc8,35,-.667)
   })
  }
  pen.restore()
  grill(380.437,134.924,380.434,165.129,2.791,true)
  grill(411.97,134.901,411.97,147.722,2.851,true)
  grill(411.97,151.354,411.97,164.365,2.851,true)
  grill(380.444,134.914,382.092,134.914,2.731,true)
  grill(385.613,134.914,411.962,134.914,2.731,true)
  for(let j=0;j<5;j++){
   canopy(378.715,136.811+j*7.091,8.725+.812*cos(j*1.754),.24+.11*j,.636)
   if(j!==2)canopy(414.862,136.608+j*6.683,8.37+1.14*sin(j),.397+.086*j,.623)
  }
 }
 play()
 function ridged(w,d,h,r,paint,tile){
  const rise=atan2(r,d*.5),len=hypot(d*.5,r)+.317
  for(let j=0;j<8;j++)B(0,0,h+r*j/8-.089,w-.038,d*(1-(j+.346)/8),r/8+.018,paint)
  for(let s of duo){
   B(0,s*(d*.25+.116),h+r*.5-.143,len,w+.548,.197,tile,overheadSteel,rise*s,H)
   B(0,s*(d*.5+.234),h-.216,w+.54,.162,.173,slate,cornice)
  }
  B(0,0,h+r-.086,w+.657,.273,.147,0x676d70,cornice)
 }
 // 学校东侧能看见两排灰顶楼，中间为露空的连廊。朝河的三道棕色槽在山墙上。
 function classroom(x,z,w,d,n,front,kind){
  const h=12.316,r=1.063,floor=3.081,tint=kind===1?0xe8e8e1:0xecece6
  const fen=0x3c4c54,trim=0xd4d6d2
  const face=front>0?0:PI
  cover(x,z,w,d,0,.726)
  at(x,z,face,()=>{
   const depth=d*.5,p=(w-1.053)/n,wall=depth-1.293
   B(0,-.651,.041,w,d-1.302,h-.067,tint,stone)
   B(0,-.65,.003,w+.076,d-1.221,.427,0x91968e,stone)
   B(0,depth-.666,.017,w,1.373,.157,0xb3b5ae,stone)
   for(let s of duo)B(s*(w*.5-.344),depth-.572,0,.703,1.223,h-.184,tint,stone)
   for(let i=0;i<=n;i++){
    const u=p*(i-.5*n)
    B(u,depth-.181,.041,.302,.349,h-.264,tint,stone)
    B(u,depth-.16,.036,.381,.383,.369,0xa9aba5,stone)
    if(i===n)continue
    const q=u+p*.5
    for(let level=0;level<3;level++){
     const y=.167+level*floor
     if(!level&&(i===0||i===n-1)){
      B(q,wall+.056,y,p-.667,.157,2.529,0x43535c,curtain,.174)
      B(q,wall+.161,y+1.937,p-.472,.157,.107,0x6d777c,cornice)
      B(q,wall+.164,y+.08,.109,.141,2.267,0xa7adaf)
     }else{
      B(q,wall+.047,y+.42,p-.66,.168,2.239,fen,27,.15+.068*((i+level*4+kind)%6))
      B(q,wall+.163,y+.344,p-.481,.287,.093,trim,cornice)
     }
     if(level){
      B(q,depth-.145,y,p-.252,.101,.899,0x384a4d,52,.51)
      B(q,depth-.147,y+.862,p-.178,.121,.076,0x3c4b4f)
      const u=q+p*(kind===1?.247:-.231),span=p*.241
      B(u,depth-.095,y+.014,span,.148,2.672,0x667276,18)
      for(let j=1;j<9;j++)B(u,depth+.026,y+j*.284,span+.059,.141,.048,0x939b9a,cornice)
     }else if(i===2||i===n-2){
      B(q,depth-.137,.233,p-.252,.123,.731,iron,52,.472)
      B(q,depth-.138,.941,p-.148,.154,.062,iron)
     }
    }
    // 连续高窗之间用浅色小柱收口。沿街照片还可分辨顶部的深灰色窗框。
    for(let s of duo){
     const v=q+s*p*.25
     B(v,depth-.256,9.992,p*.5-.21,.152,1.798,0x485b67,27,.419+.123*sin(q))
     B(v,depth-.117,9.906,p*.5-.176,.276,.101,trim,cornice)
    }
    B(q,depth-.167,9.346,.139,.314,2.817,tint)
    for(let level=0;level<4;level++){
     const y=.823+floor*level
     B(q,-depth-.019,y,p-.793,.179,1.83,0x465a67,27,.064*((level+2*i+kind)%12))
     B(q,-depth-.107,y-.113,p-.554,.248,.11,trim,cornice)
    }
   }
   for(let j=1;j<=3;j++)B(0,depth-.532,j*floor-.086,w+.058,1.431,j===3?.511:.278,j===3?trim:0xc9ceca,cornice)
   B(0,depth-.652,h-.386,w+.073,1.417,.332,tint,cornice)
   B(0,depth-.636,9.296,w-.019,1.322,.72,tint)
   B(0,0,h-.185,w+.314,d+.436,.182,0xc4c8c2,cornice)
   ridged(w,d,h,r,tint,kind===2?0x656169:0x646568)
   for(let s of duo)at(s*w*.5,0,s*H,()=>{
    if(kind===0&&s<0){
     for(let i=-1;i<=1;i++){
      B(i*1.155,.047,1.435,.171,.112,9.252,0x715443,cornice)
      B(i*1.155,.081,1.655,.286,.093,4.699,0x995b4e,cornice)
     }
     B(0,.096,.016,d*.616,.221,.497,0x875646,stone)
    }else if(kind===0){
     // 交付照右下角是面向操场的西墙。四道棕槽只在墙的北半边，外机架在南半边。
     B(0,.119,10.988,d+.104,.362,.213,0xc6c8c5,cornice)
     B(0,.078,10.92,d+.138,.254,.093,0x949790)
     B(0,.083,.031,d+.115,.287,.547,0xa2a59b,stone)
     for(let j=0;j<4;j++){
      const q=-3.054+j*.667
      B(q,.098,6.111,.379,.193,4.205,0xd5d3c9,cornice)
      B(q,.143,6.167,.267,.154,4.106,0x744839,cornice)
      B(q-.126,.242,6.155,.052,.067,4.123,0x4c3930)
     }
     B(2.11,.071,1.946,3.54,.153,8.181,0xc5c8c4,stone)
     for(let j=0;j<3;j++){
      const y=.66+j*3.006
      B(1.68,.146,y+.513,1.011,.224,1.831,0x364854,27,.117+.13*j)
      if(!j)continue
      B(2.078,.339,y,3.218,.874,.183,0x89939b,cornice)
      B(2.078,.752,y+.163,3.199,.096,.731,0x505960,52,.491)
      B(2.079,.759,y+.877,3.277,.115,.071,0x566268)
      for(let s of duo){
       B(2.078+1.552*s,.36,y+.162,.081,.813,.741,0x525c61,52,.407)
       B(2.078+1.556*s,.366,y+.888,.115,.819,.069,0x5e696e)
       B(2.154+.932*s,.444,y+.199,.874,.458,.641,0xbabeb9,19)
      }
     }
     B(2.106,.355,9.674,3.438,.859,.211,0xadb2af,cornice)
    }else{
     for(let level=1;level<4;level++)for(let j=-1;j<=1;j++){
      B(j*1.392+s*.481,.025,level*floor+.694,.923,.153,1.689,0x384a54,27,.214+.224*j)
     }
     for(let q of [-.294,.294])B(q-s*2.721,.04,6.026,.206,.145,5.682,0xb7b7ae)
     if(kind===2&&s<0)B(-1.238,.089,.138,2.714,.209,2.537,0x514f4b,curtain,.092)
    }
   })
  })
 }
 // 临河面和葑门路一侧的开窗各不相同。两条既有横巷仍可连续通行。
 classroom(441.116,132.237,29.218,8.234,6,-1,0)
 classroom(440.724,152.376,28.711,7.913,6,1,1)
 classroom(405.823,169.726,24.527,7.788,5,1,2)
 classroom(439.141,169.714,25.661,7.286,5,1,3)
 // 校方视频 74.73 秒。两端楼梯在露台之间，二层以上连廊侧面敞开。
 at(453.261,142.337,0,()=>{
  const span=12.466
  for(let s of duo){
   const z=s*5.224
   B(0,z,0,2.635,2.481,12.653,white,stone)
   B(0,z,12.61,2.843,2.738,.258,0x737c7c,cornice)
   for(let j=0;j<4;j++)B(1.348,z,j*3.038+.878,.149,1.933,1.894,0x43525a,27,.241)
   B(.097,z,12.859,1.272,1.368,.478,0xc2c4bb,stone)
  }
  for(let i=0;i<3;i++){
   const y=3.731+i*2.991
   B(0,0,y,2.531,span,.251,0xb2b7b4,cornice)
   for(let s of duo){
    B(s*1.231,0,y+.135,.173,span,.419,white,cornice)
    B(s*1.27,0,y+.541,.079,8.393,.569,iron,52,.813)
    B(s*1.268,0,y+1.088,.089,8.454,.092,gray)
   }
  }
 })
 // 葑门路白墙后的树沿用旧位置。街景中春花沿枝梢散开，夏季只留绿叶。
 at(384.887,176.292,0,()=>{
  for(let j=0;j<19;j++){
   const a=j*2.39996,r=j<11?1.986+.106*cos(j*3.137):j<16?1.334:.73
   const u=r*cos(a),v=r*sin(a),h=(j<11?5.896:j<16?7.705:8.55)+.618*cos(j*1.861)
   overheadBar(.176*u,.176*v,3.816+.115*j,u,v,h+.076,.087,0x745c46)
   for(let s of duo){
    const x=u+s*.157,z=v+.127*sin(j*.833),y=h+s*.217
    B(x,z,y-.263,.489,.431,.382,0xe4e6d5,1,.35+.218*cos(j*1.158))
    B(x,z,y,.402,.399,.539,s>0?0xae88c4:0x9573ab,37,.37+.017*j)
    B(x+s*.061,z,y+.462,.234,.214,.347,0xc3a3d5,37,.33+.02*j)
   }
  }
 })
 // 两处过水路面沿用已有道路。栏杆收在两侧，南岸小路从栏杆背后接到横巷。
 function bank(){
  reserve(465.111,121.131,79.666,3.721)
  reserve(517.254,120.387,6.014,3.718)
  reserve(536.321,129.931,40.542,2.973)
  const path=[[424.592,126.869],[447.382,120.81],[460.16,120.365],[464.71,120.342],[518.847,120.826],[536.394,113.832],[549.391,114.647],[589.405,114.618],[592.272,114.69]]
  track(path,2.492,'#969589')
  track(path,2.065,'#c5c2b5')
  grill(376.384,127.064,418.874,127.069,1.614,false,true)
  grill(418.844,127.106,418.872,120.003,1.344,false,true)
  grill(418.872,120.003,417.797,120.145,1.344,false,true)
  grill(425.152,125.114,425.137,117.909,1.346,false,true)
  grill(425.137,117.909,428.265,117.136,1.351,false,true)
  grill(425.16,125.127,447.189,119.294,1.863)
  grill(447.187,119.295,507.543,119.295,1.891)
  grill(507.551,119.291,507.551,112.827,1.346,false,true)
  grill(507.557,112.829,506.644,112.774,1.346,false,true)
  grill(514.417,112.802,514.417,119.232,1.324,false,true)
  grill(514.417,119.239,518.661,119.211,1.76)
  grill(518.663,119.212,533.41,112.642,1.76)
  // 荷花塘南侧主干道（z=109）跨入塘河道的短桥与两侧石栏护缘。
  {
   const bx=532.0,bz=109.0,bw=12.4,bd=6.2
   reserve(bx,bz,bw+1.2,bd+1.8)
   rect(bx,bz,bw,bd,'#9a9992')
   for(let s of duo){
    const rz=bz+s*(bd*.5+.12)
    rect(bx,bz+s*(bd*.5-.28),bw,.58,'#d2ccbe')
    for(let j=-3;j<=3;j++)rect(bx+j*1.65,bz+s*(bd*.5-.28),.07,.58,'#a39c8f')
    B(bx,rz,.01,bw,.26,.34,0x8f9086,stone)
    B(bx,rz,.34,bw+.08,.34,.1,0xc9c6ba,6)
    B(bx,rz,.44,bw,.06,.78,0x465358,52,1)
    for(let ry of [.5,.92,1.18])B(bx,rz,ry,bw,.1,.065,0x5a655f)
    for(let k=-2;k<=2;k++){
     const px=bx+k*3.0
     B(px,rz,.02,.32,.32,.52,0x8d9188,stone)
     B(px,rz,.52,.28,.28,.72,0xd2d3c9,stone)
     B(px,rz,1.22,.36,.36,.09,0x7f857f,cornice)
    }
   }
  }
  function walk(x,z,w,d){
   rect(x,z,w,d,'#b4b1a9')
   for(let s of duo){
    rect(x+s*(w*.5-.317),z,.487,d,'#cecabd')
    for(let j=-2;j<=2;j++)rect(x+s*(w*.5-.317),z+j*d*.185,.511,.07,'#a39c8f')
   }
   for(let k of duo)rect(x,z+d*.482*k,w,.091,'#918f86')
  }
  walk(422.011,122.008,5.828,7.075)
  walk(510.989,115.969,6.298,6.412)
  // 临河侧能看到一排密树。白色围栏旁留间隔，水面处没有植入树干。
  for(let [j,[x,z]] of [[380.709,127.689],[386.466,127.675],[397.56,127.706],[404.72,127.665],[412.18,127.688]].entries()){
   canopy(x,z,8.361+.623*cos(j*1.63),.212+j*.075,.761)
  }
  // 西侧弧道外的矮灯和岸栏也出现在交付照里。
  for(let x of [390.113,407.212]){
   B(x,127.663,.012,.216,.202,.314,0x838c88,stone)
   B(x,127.665,.269,.096,.096,3.224,0xb9c3c0)
   B(x+.162,127.669,3.415,.415,.087,.104,0xaeb9b6)
   B(x+.369,127.672,3.358,.351,.204,.139,0xd6ddd8,bulb,.446)
  }
  for(let j=0;j<5;j++)B(425.726,129.209+j*1.271,.073,.658,1.359,.729+.111*cos(j*2.083),0x598052,2)
  // 靠近外廊和岸边小屋的树冠适当收窄，保留屋檐和临水的行走净空。
  for(let [j,[x,z,crown]] of [[430.999,126.523,.516],[435.743,125.426,.841],[441.131,124.549],[446.141,124.211],[451.24,124.049],[456.717,124.699],[461.555,124.349],[467.489,124.732],[473.386,124.822],[478.644,124.402],[484.132,124.654],[489.713,123.412],[493.829,123.222,.741],[504.366,124.193,.745],[516.835,124.118],[521.066,123.593],[524.845,121.779],[530.063,119.424],[536.081,117.636],[542.329,117.693],[546.934,118.027],[555.058,118.917],[561.174,118.263],[566.441,117.373],[572.338,118.008],[579.072,117.604],[585.893,118.155]].entries()){
   const k=.27+.192*sin(j*2.231)
   canopy(x,z,8.796+.451*cos(j*3.616),max(.182,k),crown??(.965+.086*cos(j*4.027)))
   if(j>1&&j%4!==2){
    const u=x+.703,v=z-.301
    bush(u,v,1.383+.301*cos(x),j%2===1?0x4e824b:0x56844f)
   }
  }
  for(let j=0;j<12;j++){
   const x=449.7+j*4.473
   B(x,119.027,.009,2.169,.361,.352,j%3?0x486b43:0x658343,2)
   B(x+1.113,119.026,.141,.723,.45,.481,j%2?0x436d47:0x5a8a47,2)
  }
 }
 bank()
 // 依次按 511407840、839、838 的折线退台关系处理。只画外部住宅体量。
 function dwelling(x,z,w,d,f,a,v,ends=3){
  const h=f*2.65+.33,c=[0xe9e8dd,0xdedfd8,0xecebe3,0xe1e3df][v%4],roofC=[0x656763,0x69727a,0x65666c,0x77736c][v%4]
  const b=d*.5,n=max(1,round(w/5.523)),dx=(w-.47)/n
  at(x,z,a,()=>{
   cover(0,0,w,d,0,.61)
   B(0,0,.017,w,d,h,c,stone)
   B(0,0,.008,w+.059,d+.104,.429,0x969893,stone)
   B(0,b,h-.271,w+.089,.226,.114,0xc4c3b8,cornice)
   const old=v%3!==2
   for(let j=0;j<n;j++){
    const u=(j+.5-.5*n)*dx,q=dx*.594
    B(u-.138*dx,-b-.074,0,.239,.215,h-.226,0xcecfc7)
    for(let k=0;k<f;k++){
     const y=k*2.65+.229,j0=(v+j*2+k*5)%11,lit=(j0+1)/16
     if(old){
      B(u+.144*dx,b+.373,y+.578,q,.79,1.608,j0%3?0x60777d:0x546779,sash,lit)
      B(u+.144*dx,b+.326,y-.077,q+.076,.927,.764,j0===8?0xc5cfce:0xd5d7d3,cornice)
      if(k===f-1)B(u+.144*dx,b+.396,y+2.166,q+.139,.936,.138,0xb3b5ae,cornice)
     }else B(u+.164*dx,b+.064,y+.823,q-.238,.155,1.454,0x506575,55,lit)
     B(u-.317*dx,b+.054,y+.741,dx*.216,.141,1.566,0x586b73,30,lit)
     if(j0===3||j0===7)B(u-.295*dx,b+.228,y+.096,.656,.461,.474,0xc0c3bc,19)
     if(k===0&&j%2===1){
      B(u,-b-.056,.064,1.353,.144,2.117,0x566366,screenWall)
      B(u,-b-.217,2.299,1.66,.636,.147,0xc6c5bc,cornice)
     }else B(u,-b-.043,y+.736,dx*.684,.126,1.433,0x475962,27,lit*.791)
    }
    if((v+3*j)%5===1)B(u,b+.834,2.66*(1+v%(f-1))+.137,q-.087,.692,.104,0x657c89,cornice)
   }
   for(let s of duo){
    if(!(ends&(s<0?1:2)))continue
    for(let j=0;j<f;j++){
     const y=j*2.65
     B(s*w*.5,0,y+.355,.108,d+.051,.116,0xc1c1b9,cornice)
     if(v%2!==0||j>0)B(s*w*.5,-b*.271,y+1.264,.159,.911,.884,0x53606b,30,.27)
    }
   }
   ridged(w,d,h,.939,c,roofC)
   if(w>10.5)for(let i=0;i<2;i++){
    const u=(i-.5)*w*.479
    B(u,-.798,h+.506,.932,.971,.571,0xc8c8bd)
    B(u,-.799,h+1.061,1.034,1.089,.119,0x7d8480,cornice)
   }
  })
 }
 function vergeLane(x,z,u,v,w=2.114){
  track([[x,z],[u,v]],w+.273,'#aba898')
  track([[x,z],[u,v]],w,'#c7c3b4')
 }
 function hut(x,z,w,d,a,east){
  const h=east?3.315:3.019
  at(x,z,a,()=>{
   cover(0,0,w,d,0,.421)
   B(0,0,.022,w,d,h,0xe3e2d7,stone)
   B(0,0,.014,w+.084,d+.057,.345,0x9d9f97,stone)
   for(let s of duo){
    B(-w*.238,s*d*.493,.92,w*.264,.251,1.169,0x54666d,27,.288)
    B(w*.26,s*d*.497,.036,1.136,.199,2.17,0x606969,screenWall)
   }
   ridged(w,d,h,.473,0xe3e2d7,east?0x92958f:0x6e716b)
  })
 }
 // 临水的空地在早年视频里还没有密草，近期校方航拍能看到草坪和岸边白色小屋。
 verge(498.625,131.67,19.411,14.824,'#86ae58')
 verge(534.009,125.967,37.964,12.565,'#8cb35f')
 verge(552.744,122.29,19.942,7.436,'#8ca860')
 vergeLane(425.097,138.254,458.704,138.899,1.861)
 vergeLane(425.053,164.968,456.755,165.119,1.614)
 vergeLane(459.659,122.148,460.816,174.151,1.995)
 vergeLane(488.039,124.662,488.423,138.892,1.425)
 vergeLane(465.279,137.946,505.829,138.023,1.789)
 vergeLane(467.434,158.465,504.295,158.727,1.672)
 vergeLane(503.966,123.536,505.243,175.008,2.113)
 vergeLane(515.517,130.048,556.721,130.169,1.817)
 vergeLane(514.009,147.526,555.224,147.441,2.214)
 vergeLane(553.711,118.599,553.641,174.532,2.423)
 vergeLane(571.527,118.131,571.571,146.006,1.417)
 vergeLane(555.291,135.699,585.718,135.584,1.686)
 vergeLane(555.091,146.074,587.211,145.94,2.371)
 hut(498.973,127.515,7.487,3.867,-.123,false)
 dwelling(475.67,132.565,21.674,6.472,4,-.064,5)
 dwelling(473.26,152.721,15.923,6.672,5,-.058,1,1)
 dwelling(489.572,151.499,16.502,6.775,5,-.058,1,2)
 dwelling(473.947,169.953,18.411,6.215,4,-.047,6,1)
 dwelling(486.323,169.177,6.237,6.205,4,-.047,6,0)
 dwelling(493.541,168.849,8.149,5.975,4,-.047,6,2)
 // 东侧隔街的长排屋、折角楼与两列较短的白楼。停车带与行道树之间留出通路。
 dwelling(531.634,138.309,32.296,7.371,5,-.092,3)
 dwelling(538.641,154.81,18.416,6.055,4,-.065,2,1)
 dwelling(545.195,164.719,12.866,5.473,4,H-.065,2,2)
 dwelling(521.888,156.491,11.934,5.311,4,-.073,4)
 dwelling(527.575,169.322,17.961,6.155,4,-.04,1)
 for(let i=0;i<2;i++){
  dwelling(563.722-.32*i,130.069+i*10.72,12.364,5.254,5,-.043,1+i)
  dwelling(579.387-.184*i,130.552+i*10.821,13.612,5.201,5,-.057,4+i)
 }
 for(let [j,[u,v,crown=.702]] of [[425.794,158.169,.561],[431.784,145.995],[437.029,146.072,.648],[442.268,146.102],[447.933,146.088,.642],[457.601,149.442],[457.84,155.449],[457.661,168.272],[464.019,146.311],[472.81,145.927],[481.889,145.983,.613],[494.829,145.872],[497.686,133.933],[516.353,131.459,.536],[518.051,151.791,.587],[530.805,149.08,.598],[540.319,150.292,.578],[551.731,142.851],[551.687,139.021],[552.034,121.385],[586.601,123.223],[567.321,122.639],[579.63,122.814]].entries()){
  canopy(u,v,8.308+.971*cos(j*2.961),.266+.141*sin(j*3.775),crown)
 }
 // 文思楼西南方的浅灰停车带。按卫星视图中的开口留中间通道，
 // 车位数、灯位和车色只表现空实关系。
 function parking(){
  verge(571.152,161.916,31.352,24.295,'#babbaf')
  verge(571.118,162.095,30.571,23.382,'#a6a9a4')
  verge(589.722,162.179,7.395,4.823,'#abaea7')
  verge(555.142,162.208,3.044,4.808,'#bfc0b6')
  verge(570.763,149.396,4.726,5.061,'#bebdb4')
  function compact(u,v,a,c,suv){
   const tire=0x3e4346,d=suv?4.203:3.951,wind=0x394c5a,b=d*.5
   at(u,v,a,()=>{
    B(0,0,.239,1.691,d,.569,c)
    B(0,-.172,.805,1.719,d-.451,.127,c,cornice)
    B(0,-.104,.916,1.527,d*.685,.274,wind)
    B(0,-.186,1.182,1.468,d*.551,suv?.331:.213,wind)
    B(0,-.213,suv?1.503:1.386,1.522,d*.512,.117,c,cornice)
    B(0,b-.018,.438,.966,.109,.204,0x4f5559)
    B(0,b+.019,.349,.426,.089,.146,0x456787)
    B(0,-b-.015,.474,.428,.082,.144,0x406790)
    for(let s of duo){
     B(s*.664,b-.032,.599,.318,.135,.148,0xf3f1dc)
     B(s*.658,-b+.026,.635,.336,.136,.148,0xac4544)
     B(s*.759,-.147,.923,.065,.107,.529,c)
     B(s*.873,.568,.911,.198,.219,.101,c)
     if(suv)B(s*.61,-.194,1.617,.064,1.626,.059,gray)
     for(let q of duo){
      B(s*.782,q*b*.589,.027,.306,.629,.584,tire)
      B(s*.946,q*b*.589,.166,.041,.339,.286,0x9da4a2)
     }
    }
    soft(0,0,2.153,d+.257)
   })
  }
  const base=557.382,slot=2.52
  for(let i=0;i<2;i++){
   const z=i?168.692:155.608,dir=i?-1:1
   rect(571.201,z,28.074,5.673,'#a3a5a1')
   // 南岸停车场11席高清3D标线（替代旧2D模糊线条）
   parkingBays(base+slot*5.5,z+2.48*dir,11,slot,4.96,0,-dir,0xedeee5)
   for(let j=0;j<11;j++){
    const k=i*11+j,x=base+slot*(j+.5)
    if(!i&&j===5)continue
    B(x,z-dir*2.051,.02,1.101,.163,.124,0x999582,stone)
    if([1,4,8,12,13,16,20].includes(k))continue
    const c=[0xebece6,0xb1b5b2,0x505962,0xe5e5df,0x426281,0x6d757b,0xf1efec][(k*5)%7]
    compact(x+.068*cos(x),z+.097*sin(x),((dir>0)!==(k%4===0)?0:PI)+.027*sin(x*1.443),c,k%5===1)
   }
  }
  for(let [j,x] of [558.375,565.27,576.227,583.924].entries()){
   verge(x,151.645,2.16,1.44,'#7c905e')
   canopy(x,151.634,7.587+.355*sin(j*3.115),.419+.128*cos(x),.756)
  }
  for(let x of [557.091,585.516]){
   B(x,159.833,.023,.296,.286,.396,0x827c74,stone)
   B(x,159.833,.382,.128,.123,4.949,0x758183)
   B(x,159.836,5.303,.183,.913,.135,gray)
   for(let s of duo)B(x,159.834+.514*s,5.278,.362,.414,.115,0xe8e4d2,bulb,.364)
  }
 }
 parking()
 // 沿街折角墙接原伸缩门口，留出人行道与桥头横路。
 verge(390.308,169.916,5.17,11.033,'#b4b8b3')
 verge(394.429,165.079,12.841,1.273,'#babbb2')
 verge(409.81,164.914,17.769,.912,'#babcb3')
 verge(407.113,174.429,23.986,1.109,'#bbbeb1')
 verge(437.162,174.473,24.54,1.165,'#bfc0b4')
 for(let j=0;j<6;j++)rect(389.423,168.421+j*1.144,4.918,.067,'#93978f')
 for(let x of [392.424,397.086,405.356,412.403]){
  rect(x,174.184,.481,.693,'#777f79')
  for(let j=0;j<4;j++)rect(x,173.958+j*.143,.355,.047,'#acb3ac')
 }
 grill(426.504,177.961,438.361,177.971,1.934)
 grill(442.826,177.948,455.739,177.939,1.934)
 verge(440.627,176.775,3.827,7.218,'#b2b5a8')
 for(let [x,z] of [[417.276,174.467],[427.145,174.65],[443.522,174.614],[448.121,174.362],[458.177,172.264],[481.691,174.027],[497.699,174.381],[541.241,172.774],[548.263,173.116]]){
  bush(x,z,1.331+.176*cos(x),0x6b8f50)
 }
 seed=saved
}

// 校方航拍从看台向西，两列场地共三对背靠背的球架。场地南北两侧都留出入口。
// 校方 2026 年数院运动会的跨场视线，东侧能看见泳池屋架、低绿网和球场高网。
function eastTrackEdge(){
 const saved=seed
 // 看台背面有一排高树。主分枝从墙后向上分开，树冠在檐口以上。
 for(let [i,z] of [-14.072,-21.741,-31.042,-38.134,-44.527,-46.542,-53.028,-61.874,-70.283,-76.337,-84.134].entries()){
  const x=510.368+.167*cos(z)
  rect(x,z,1.631,2.328,'#8e9f63',0,.236)
  const clustered=z< -27&&z> -72
  if(!clustered){tree(x,z,9.871+1.193*sin(z*2.167),.347+.169*sin(z),{crown:.906,trunk:.741});continue}
  const h=6.774+.663*(1+sin(z)),r=3.235+.331*cos(i),c=.217+.416*(1+sin(z*2.131))*.5
  const bark=i%2?0x675443:0x73553e
  busy.push([x,z,.691])
  treeCount++
  B(x,z,.006,.478,.459,h*.793,bark)
  B(x,z,.006,.622,.586,.379,0x6b523e)
  soft(x,z,5.098,5.646,0,1.216)
  for(let j=0;j<4;j++){
   const a=j*H+.327*sin(i),u=r*cos(a),v=r*sin(a)
   overheadBar(x,z,h*(.511+.027*j),x+u*.289,z+v*.353,h*.863,.229,bark)
   overheadBar(x+u*.289,z+v*.353,h*.863,x+u*.614,z+v*.616,h+.431,.164,bark)
   B(x+u*.59,z+v*.62,h+.274*cos(a),r*1.09,r*1.016,r*.826,0xd0d7c5,1,c)
   B(x+u*.614,z+v*.488,h+.611,r*1.137,r*1.323,r*.808,0xd0d7c5,1,c)
  }
  B(x,z,h+1.162,r*1.924,r*1.726,r*.918,0xd6dbcf,1,c)
  B(x+.123,z+.083,h+2.346,r*1.583,r*1.537,r*.676,0xd2d8c9,1,c)
  B(x-.238,z+.264,h+3.179,r*1.305,r*1.175,r*.584,0xd2d8c9,1,c)
 }
 // 东区运动会照片里，围场是白色预制矮座加独立绿网片。弯道
 // 和栏网之间仍有草肩，背面接看台，临路侧留出能双向通过的门口。
 const fe=0x426f5e,frame=0x638575,top=0x779687,seat=0xe1dfd4
 const N=-125.06,S=3.822,L=512.083,R=589.858
 function panel(width,gate=false,frontage=false){
  const high=gate?2.224:frontage?2.593:2.053,bottom=gate?.172:frontage?.777:.406
  B(0,0,bottom+.045,width-.101,.042,high-bottom-.083,gate?0x386452:0x3c6354,35,.589)
  for(let h of [bottom,high-.049])B(0,0,h,width,.071,.055,frame)
  for(let s of duo)B(s*(width*.5-.033),0,bottom,.063,.073,high-bottom,fe)
  if(gate){
   B(0,0,.317,width,.077,.087,fe)
   overheadBar(-width*.465,0,.361,width*.465,0,high-.082,.066,fe)
   B(width*.5-.141,0,.816,.109,.116,.172,0xa4a699)
  }
 }
 const postEnds=new Set()
 function run(x,z,u,v,green=0){
  const len=hypot(x-u,z-v),angle=atan2(z-v,u-x),south=z===S&&v===S
  const n=max(1,round(len/(south?3.854:3.727))),span=len/n,head=south?2.592:2.059
  at((x+u)/2,(z+v)/2,angle,()=>{
   B(0,0,-.058,len,.325,.148,0xb7b6aa,6)
   for(let k=0;k<n;k++){
    const t=span*(k+.5-n*.5),m=(k*17+round(x+z))%5
    const rise=south?.624:.319
    B(t,0,.073,span-.009,.325,rise,m===2?0xb6b4a8:0xc2bfb5,stone)
    B(t,0,rise+.059,span-.016,.354,.066,seat,6)
    if(south){
     B(t,-.151,.092,span-.013,.081,.146+.063*sin(k),0x787862,6)
     for(let s of duo)B(t+span*.316*s,0,.697,.059,.099,.113,fe)
    }
    at(t,0,0,()=>panel(span-.154,false,south))
    if(green){
     const h=(green===1?.957:.706)+.104*sin(x+k*1.612)
     B(t,-.639,.026,span-.031,.763,h,m===3?0x507346:0x4b733e,2)
     B(t,-.607,h,span-.131,.606,.118,0x62874f,2)
    }
   }
   for(let k=0;k<=n;k++){
    if(k===0||k===n){
     const a=k===0?x:u,b=k===0?z:v
     // Share each corner post, and leave the jambs to the gates.
     if(a!==L&&(a!==R||b!==N&&b!==S))continue
     const end=a+','+b
     if(postEnds.has(end))continue
     postEnds.add(end)
    }
    const t=span*(k-n*.5)
    const low=south?.749:.449
    B(t,0,.034,.211,.361,low-.041,0xafa696,stone)
    B(t,0,low-.016,.076,.106,head-low+.038,fe)
    B(t,0,head,.112,.118,.044,top,6)
    for(let y of [low+.161,head-.173])B(t,0,y,.233,.126,.045,frame)
   }
  })
 }
 function gate(x,z,w,a,depth,wide=false){
  // 两扇门分别朝内贴边，石门限在开口处收至路面。
  at(x,z,a,()=>{
   for(let s of duo){
    const pivot=s*w*.5
    B(pivot,0,-.064,.427,.427,.278,seat,6)
    B(pivot,0,.193,.223,.246,2.096,fe)
    B(pivot,0,2.289,.248,.254,.084,top,6)
    const l=w*.471
    if(depth>l)at(pivot+.156*s,l*.5,.066*s+H,()=>panel(l,true))
    else at(pivot+s*l*.5,.296,0,()=>panel(l,true))
    for(let h of [.302,1.412])B(pivot,.12,h,.214,.106,.167,0x849489)
    // Paved wings taper into the grass at both sides of the opening.
    B(s*(w*.5+.081),depth*.5,.003,.158,depth,.072,0xbdb5a5,6)
   }
   B(0,0,.002,w,.458,.044,0xaaa89c,6)
   const [a,b]=dot(0,-1.824),[c,d]=dot(0,depth)
   track([[a,b],[c,d]],w-.12,wide?'#b4ad9d':'#c1b8a2',null,true)
  })
 }
 // East entrance and north path. The stands form the solid side to the west.
 run(R,N,R,-45.19,1);run(R,-36.65,R,S,1)
 run(L,N,537.31,N,1);run(541.9,N,R,N,1)
 run(L,-108.601,L,N);run(L,S,L,-12.901)
 gate(R,-40.92,8.54,-H,3.184,true)
 gate(539.605,N,4.59,0,4.445)
 // 南弯和凌云楼之间的车行道，两排树中间保留完整路幅。
 run(552.547,S,522.17,S);run(516.138,S,L,S);run(R,S,557.453,S)
 // Closed pair of light green, tubular-framed gates beside the grandstand.
 for(const side of duo){
  const x=519.154+side*2.997
  B(x,S,.028,.523,.473,2.778,0xb9b6aa,stone)
  B(x,S,2.798,.536,.481,.047,0xccc5b6,6)
  B(x+.033*side,S+.237,.135,.052,.011,2.512,0x756c62,6)
  at(519.154+side*1.365,S,0,()=>{
   panel(2.636,true)
   B(-side*1.252,.052,.851,.118,.118,.196,0x7a8783,6)
   for(let y of [.431,1.866])B(side*1.314,0,y,.221,.119,.091,frame)
  })
 }
 gate(555,S,4.906,PI,1.263)
 ;(current.aprons??=[]).push([555,10.238,1,0,3.21],[539.605,-132,1,0,4])
 const trees=[514.539,523.963,529.439,535.758,542.373,548.849,561.229,567.773,574.237,580.923,587.291]
 current.southWells=[]
 reserve(551.1,4.53,79.338,4.07)
 seed=6526107
 for(let [i,x] of trees.entries()){
  const z=6.062+.047*cos(i*2.753)
  const h=10.783+1.265*sin(i*1.492)+.427*cos(i*5.116)
  rect(x,z,1.825,1.296,'#8b785d',0,.187)
  tree(x,z,h,.421+.207*sin(i*1.721),{trunk:.84,crown:1.107+.061*cos(i*2),lime:1.247+.074*sin(i*2.91)})
  current.southWells.push([x,z])
 }
 // The two worn yellow stripes follow the gutter, not the centreline.
 for(let dz of [0,.307]){
  roadStripe([[510.564,7.449+dz],[589.829,7.449+dz],[591.047,7.368+dz],[592.087,7.092+dz],[592.729,6.717+dz]],.141,0xcfab53,null,false)
 }
 // Square pale screw caps and perforated lower sleeve of the black columns.
 for(const [i,x] of [512.326,532.73,545.776,564.21,584.181].entries()){
  const z=6.371,iron=0x323639
  at(x,z,0,()=>{
   B(0,0,.044,.392,.392,.205,0x6c6b65,stone)
   B(0,0,.246,.287,.287,.109,iron)
   B(0,0,.346,.186,.186,5.193,iron)
   B(0,0,1.711,.211,.211,1.204,0x414448)
   B(0,0,2.913,.207,.207,.044,0x777d7f)
   for(let j=0;j<8;j++)for(let s of duo){
    const y=1.776+j*.144
    for(let u of duo){
     B(u*.051,s*.106,y,.026,.006,.026,0xb8b9b2,6)
     B(s*.106,u*.051,y,.006,.026,.026,0xb8b9b2,6)
    }
   }
   B(0,0,5.531,.242,.242,.152,0x495253)
   overheadBar(0,0,5.107,0,.69,5.588,.066,iron)
   B(0,.41,5.541,.108,.853,.094,iron)
   B(0,1.061,5.476,.388,.735,.17,0x4b5252)
   B(0,1.099,5.419,.347,.524,.071,0xfbebc1,bulb,.533)
   soft(0,0,.621,.62,0,.566)
  })
  lamps.push([x,5.421,z+1.099,3.79])
 }
 // The tiled sill is raised under the closed gate. Only the adjacent
 // leaf opening at the crown of the bend has a level apron.
 B(519.154,4.195,.028,5.421,1.084,.292,0xb7afa2,stone)
 for(let k=-3;k<=3;k++)B(519.154+k*.774,4.203,.318,.765,1.162,.044,0xcec3ac,6)
 stoneSphere(513.16,6.122,.302,.147)
 for(const x of [551.734,558.19])stoneSphere(x,6.252,.323,.131)


 for(let [lx,lz] of [[551.8,3.33],[558.2,3.33],[590.8,-45.8],[590.8,-36.0]]){
  B(lx,lz,.008,.22,.22,.64,0x3b4246,6)
  B(lx,lz,.64,.19,.19,.24,0xfff0cc,bulb,.32)
  B(lx,lz,.88,.24,.24,.06,0x2c3236,6)
  lamps.push([lx,.76,lz,2.5])
 }
 seed=saved
}
// 天赐庄东区，文辉楼北侧。现校图把空地横向压窄，按照片保留四块并排的蓝紫网球场和南边条纹足球场。
function eastSmallPitch(){
 const saved=seed,x=615.887,z=-70.914,w=30.53,d=46.91,tz=-108.786,tw=7.656,td=18.832
 const tx=x-1.5*tw,steel=0x376455,net=0x305748,light=0xe5ead8,edge=0xe6e6de
 seed=104799
 reserve(x,-85.716,33.966,82.418)
 rect(x,-85.879,31.245,80.837,'#b6b6a4',0,.312)
 rect(x,-96.516,31.77,3.421,'#bfbcae')
 rect(x,-121.28,31.428,3.136,'#bbb6a7')
 // 在俯视底图和步行地表使用同一组中心、边线和门区尺寸。
 const bw=w*.448,bh=d*.439,field=['#558e40','#629d46','#77ae4c'],chalk='#f5f8e6'
 current.courts.push([x,z,0,w*.5,d*.5,5,field])
 rect(x,z,w,d,field[0])
 pen.save()
 pen.translate(x,z)
 for(let j=0;j<12;j++)rect(0,(j-5.5)*bh/6,bw*2,bh/6+.011,field[1+j%2])
 function touchLine(ps,r=.19){track(ps,r,chalk,null,true)}
 touchLine([[-bw,-bh],[bw,-bh],[bw,bh],[-bw,bh],[-bw,-bh]])
 touchLine([[-bw,0],[bw,0]])
 touchLine(oval(0,0,bw*.247,bw*.247,48))
 rect(0,0,.277,.277,chalk)
 for(let s of duo){
  const arc=bw*.206,spot=bh*.798,theta=Math.acos(clamp(bh*.067/arc,-1,1))
  for(let [u,v]of [[.535,.269],[.257,.097]]){
   const radius=bw*u,t=bh*(1-v)*s
   touchLine([[-radius,bh*s],[-radius,t],[radius,t],[radius,bh*s]])
  }
  const a=s>0?PI:0
  touchLine(oval(0,spot*s,arc,arc,20,a-theta,a+theta))
  rect(0,spot*s,.266,.266,chalk)
  for(let r of duo){
   const b=s>0?(r>0?PI:H):(r>0?-H:0)
   touchLine(oval(bw*r,bh*s,.462,.462,7,b,b+H))
  }
 }
 pen.restore()
 // 北侧四场共用围网，网球双打边线、两片发球区和中栏是独立尺寸。
 const ts=['#409c89','#5e6cb3','#555f9e']
 for(let i=0;i<4;i++){
  const u=tx+i*tw,e=td*.411,b=tw*.352
  current.courts.push([u,tz,0,tw*.5,td*.5,2,ts])
  rect(u,tz,tw+.012,td,ts[0])
  rect(u,tz,b*2+.212,e*2+.209,chalk)
  rect(u,tz,b*2-.083,e*2-.083,ts[1])
  for(let s of duo){
   rect(u+b*s*.751,tz,.141,e*2,chalk)
   rect(u,tz+e*s*.586,b*1.499,.144,chalk)
   rect(u,tz+e*s*.98,.136,.339,chalk)
  }
  rect(u,tz,.151,e*1.172,chalk)
  // 中心稍低的白色网带，两端有绿色网柱和卷网轮。
  at(u,tz,0,()=>{
   for(let s of duo){
    const b0=s*(b+.451)
    B(b0,0,.017,.122,.122,1.186,0x2d5c47)
    B(b0,0,1.186,.168,.163,.097,0x456f5c)
    B(b0,.124,.658,.137,.169,.197,steel)
    B(b0+.091*s,.181,.741,.153,.051,.047,0x9daca1)
    overheadBar(0,0,.931,b0,0,1.024,.081,0xf1eedb)
    B(b0*.5,0,.119,abs(b0),.051,.778,0x314744,35,-.93)
    B(b0*.5,0,.073,abs(b0),.059,.047,0x3f5754)
   }
   B(0,0,.044,.041,.082,.919,0xe6e8db)
  })
 }

 // 东区运动会合照里球场有两层网，外缘高而细，底部是矩形硬网框。灯架双头。
 function screen(x,z,a,len,H0,gate=0,opening=3.16){
  const h=2.487,head=3.255
  function section(left,right){
   const n=max(1,round((right-left)/4.911)),span=(right-left)/n
   for(let j=0;j<=n;j++){
    const k=left+span*j
    B(k,0,.024,.089,.092,H0,j%2?steel:0x457064)
    B(k,0,.019,.18,.187,.217,0x67776d)
    B(k,0,h-.092,.137,.126,.134,0x426557)
    if(j===n)continue
    const u=k+span*.5
    B(u,0,.167,span-.093,.056,h-.247,net,35,.475)
    B(u,0,h+.023,span-.094,.053,H0-h-.169,0x345d4b,35,-.219)
    for(let y of [.117,h-.055])B(u,0,y,span,.082,.066,0x4c745e)
    B(u,0,.132,.061,.074,h-.137,0x57715f)
    overheadBar(k,0,H0-.079,u,0,H0-.201,.042,steel)
    overheadBar(u,0,H0-.201,k+span,0,H0-.079,.042,steel)
   }
  }
  at(x,z,a,()=>{
   if(!gate){section(-len*.5,len*.5);return}
   const l=gate-opening*.5,r=l+opening
   section(-len*.5,l);section(r,len*.5)
   for(let u of [l,r]){
    B(u,.024,.016,.167,.144,head+.187,0x4f7860)
    for(let y of [.494,1.956])B(u,.09,y,.182,.131,.159,0x869085)
   }
   B(gate,0,head+.079,opening,.161,.137,0x486f5a)
   B(gate,0,head+.221,opening,.051,H0-head-.364,net,35,-.21)
   B(gate,0,H0-.144,opening,.054,.048,steel)
   // 两扇侧开贴在网旁，门洞处不跨底杆。
   for(let s of duo){
    const u=gate+s*(opening*.742)
    B(u,.158,.116,opening*.465,.055,h-.161,0x476d57,35,.773)
    for(let y of [.116,1.307,h-.059])B(u,.158,y,opening*.475,.08,.071,0x4b765e)
    for(let k of duo)B(u+k*opening*.231,.156,.154,.066,.08,h-.173,0x41664f)
   }
  })
 }
 function lights(u,v,a){
  at(u,v,a,()=>{
   const pole=0x346a76
   B(0,0,.016,.356,.333,.364,0x777c78)
   B(0,0,.378,.159,.183,7.524,pole)
   B(0,-.037,.739,.248,.188,.354,0x84918d)
   B(0,0,7.804,.973,.128,.089,pole)
   for(let s of duo){
    B(s*.325,.014,7.861,.116,.17,.213,pole)
    B(s*.325,.027,8.062,.376,.484,.213,0x748182,overheadSteel,-.718,H)
    B(s*.325,.173,8.008,.304,.419,.062,0xe4e3da,overheadSteel,-.718,H)
    B(s*.325,.223,8.027,.427,.063,.163,0xe3ede8,pane,.619)
   }
  })
 }
 for(let s of duo){
  screen(x+s*15.489,z,s*H,47.332,5.826,s*.337)
  screen(x,z+s*23.657,s<0?PI:0,30.958,5.826,8.516)
  screen(x+s*15.487,tz,s*H,19.45,4.726)
  screen(x,tz+s*9.723,s<0?PI:0,30.973,4.726,-7.561,2.082)
  for(let v of [-16.446,16.446])lights(x+15.304*s,z+v,-s*H)
  lights(x+s*9.344,tz-9.49,0)
  lights(x+s*9.344,tz+9.5,PI)
 }
 // 正式小球门与靠边的训练用门。后撑杆向底座斜收，近看能透过方眼看到草地。
 function goal(u,v,a,b,h,t){
  at(u,v,a,()=>{
   const paint=0xeeeeda,mesh=0xc9d6ca
   B(0,0,h,b+.133,.121,.121,paint)
   B(0,-t,.057,b,.107,.091,0xc2c6bd)
   B(0,-t,h*.737,b,.075,.064,paint)
   B(0,-t,.138,b-.073,.052,h*.737-.14,mesh,35,-.911)
   for(let s of duo){
    B(s*b*.5,0,.017,.113,.119,h,paint)
    B(s*b*.5,-t*.5,.033,.097,t+.098,.111,paint)
    B(s*b*.5,-t,.075,.076,.071,h*.73,0xbcc1b9)
    B(s*b*.5,-t*.5,.134,.051,t-.071,h*.737-.14,mesh,35,-.873)
    overheadBar(s*b*.5,-t,h*.743,s*b*.5,0,h,.071,paint)
    overheadBar(s*b*.5,-t,.152,s*b*.5,-t*.023,h*.917,.049,0xc5c8bb)
   }
   for(let j=1;j<8;j++)overheadBar((j/8-.5)*b,-t,h*.75,(j/8-.5)*b,0,h,.018,mesh)
  })
 }
 for(let s of duo){
  goal(x,z+s*bh,s<0?0:PI,4.037,2.054,1.186)
  goal(x+s*14.197,z-12.982,-s*H,2.739,1.576,.803)
 }
 goal(x+14.223,z-8.928,-H,2.763,1.598,.809)

 // 北边靠路的一道蓝色长棚，檩条下可见后墙和瘦立柱。
 at(x,-124.643,0,()=>{
  const blue=0x416b95,cap=0x517fa7
  B(0,0,.009,26.691,2.466,.167,0xc0bfb5)
  B(0,-1.038,.121,26.464,.104,2.394,0x93aab5,screenWall)
  for(let i=0;i<=7;i++){
   const u=(i-3.5)*3.766
   for(let s of duo)B(u,s*.951,.075,.113,.117,s<0?2.426:2.587,0x7390a2)
   B(u,0,2.477,.117,2.333,.119,blue)
   overheadBar(u,.946,2.085,u,.442,2.528,.081,0x758c95)
   if(i<7)B(u+1.878,-.387,.209,3.033,.453,.366,0xb7b6a8,stone)
  }
  for(let i=0;i<4;i++){
   const v=(i-1.5)*.697
   B(0,v,2.541+i*.068,26.991,.721,.11,blue,roof)
   B(0,v+.314,2.618+i*.068,26.997,.053,.069,cap,roof)
  }
  for(let i=0;i<25;i++)B((i-12)*1.077,0,2.708,2.793,.042,.042,cap,overheadSteel,.096,-H)
  B(0,1.392,2.479,27.052,.137,.264,0x507da4)
  soft(0,0,26.891,2.726)
 })
 for(let [i,v]of [-122.813,-118.307,-114.118,-55.344,-49.477].entries()){
  tree(633.744-.422*cos(i),v,7.847+.686*sin(i),.231+.088*cos(i*1.451),{trunk:.683,crown:.843})
 }
 // 让停放器材与网之间仍有窄通道，靠游泳馆较窄的地方留空。
 for(let s of duo){
  hedge(x+s*12.405,-120.641,x+s*9.339,-120.641,.658,.746,0x516e42)
  hedge(x+s*6.144,-120.641,x+s*1.746,-120.641,.658,.764,0x516e42)
 }
 for(let [i,v] of [-111.728,-104.264,-91.412,-80.228,-62.617,-52.129].entries()){
  const u=590.989+.107*cos(i),h=9.641+1.338*sin(i),c=.219+.064*cos(i+.122)
  tree(u,v,h,c,{trunk:.635,crown:.821})
  B(u,v,.057,round(h*.084*4)*.25*.635+.059,round(h*.084*4)*.25*.635+.049,1.292,0xe0dfd3)
 }

 // 体、图两馆之间按东西向短排布车。用铺装和线区分车位，正中留一条宽道。
 reserve(707.014,-39.194,9.643,29.162)
 function parked(x,z,a,col,long){
  const d=long?4.491:4.203,w=1.917,glass=0x455764
  at(x,z,a,()=>{
   B(0,0,.264,w-.11,d,.526,col)
   B(0,-.172,.78,w,d-.451,.155,col)
   B(0,-.217,.925,w-.19,d*.655,.293,glass)
   B(0,-.237,1.205,w-.217,d*.556,.194,glass)
   B(0,-.247,1.396,w-.228,d*.553,long?.164:.112,col,cornice)
   B(0,d*.5-.029,.346,w-.119,.109,.141,0x51565b)
   B(0,d*.5-.074,.575,1.16,.194,.158,0x394247)
   B(0,d*.5+.043,.371,.382,.057,.152,0x416588)
   for(let s of duo){
    B(s*.721,d*.5-.026,.61,.288,.09,.162,0xe3e3ce)
    B(s*.733,-d*.5+.012,.612,.309,.131,.166,0xa2443a)
    B(s*.837,-.218,.917,.071,.101,.512,col)
    B(s*.978,d*.155,.916,.17,.222,.116,col)
    for(let k of duo){
     B(s*.816,k*d*.309,.028,.332,.65,.591,0x383c40)
     B(s*.993,k*d*.309,.162,.036,.371,.338,0x929599)
    }
   }
   soft(0,0,w+.431,d+.132)
  })
 }
 for(let j=0;j<4;j++){
  const x=j%2?721.529:691.508,z=j<2?-47.579:-34.189,s=j<2?1:-1
  reserve(x,z,17.343,6.997)
  rect(x,z,17.142,5.596,'#a7a59c',0,.426)
  // 东区体育馆南侧路旁6席高清3D车位标线（替代旧2D模糊线条）
  parkingBays(x,z+s*2.46,6,2.761,4.85,0,-s,0xeae8d9)
  for(let i=0;i<6;i++){
   const u=x+(i-2.5)*2.761,id=j*6+i
   B(u,z-s*2.098,.024,1.084,.172,.113,0xa69e8b)
   if([1,3,6,9,10,13,15,16,20,23].includes(id))continue
   parked(u+.062*sin(id),z+.157*cos(id),((s>0)!==(id%4===0)?0:PI)+sin(id)*.032,[0xeeeeea,0x707d88,0xc8c7c2,0x53646b,0xe6e4e1,0x40536b,0xefece4][id%7],!(id%3))
  }
 }
 for(let [i,[u,v]]of [[678.332,-47.763],[678.994,-34.677],[733.799,-47.671],[734.034,-34.872],[702.74,-33.996],[710.362,-34.717]].entries()){
  tree(u,v,9.306+1.171*cos(i),.18+.04*sin(i),{trunk:.642,crown:.875})
 }
 seed=saved
}
function eastTrackCourts(){
 const x=481.327,z=-73.853,w=41.214,d=47.163
 // 运动场内向西拍的校方近照，浅绿色单柱、透明篮板白框和上白下红的挂网。
 function hoop(){
  const pole=0x77a69a,dark=0x618a80,paint=0xf3ecdf,ring=0xb94836
  B(0,-.166,.003,.493,.481,.129,0x838a82)
  B(0,-.168,.112,.307,.292,.437,0x76a295)
  B(0,-.169,.281,.191,.216,3.006,pole)
  B(0,.498,3.052,.214,1.536,.143,pole)
  overheadBar(0,-.158,2.625,0,.414,3.11,.096,dark)
  for(let s of duo){
   overheadBar(0,.043,3.124,s*.768,.955,3.702,.059,pole)
   overheadBar(s*.764,.956,3.702,s*.783,1.212,3.767,.052,pole)
   overheadBar(0,.583,3.096,s*.719,1.195,3.017,.057,pole)
  }
  // 框外留透，朝对面看得见另一副球架和楼房。
  for(let y of [2.944,4.039])B(0,1.238,y,1.862,.084,.061,paint,6)
  for(let s of duo){
   B(s*.907,1.238,2.967,.061,.081,1.088,paint)
   B(s*.304,1.251,3.026,.038,.052,.437,paint)
  }
  B(0,1.239,2.918,1.832,.109,.075,pole)
  for(let y of [3.023,3.47])B(0,1.259,y,.639,.064,.049,paint)
  B(0,1.312,2.979,.127,.151,.139,0x973629)
  for(let i=0;i<8;i++){
   const a=i*PI*.25,angle=a+.392699
   B(sin(a)*.238,1.596+cos(a)*.238,3.044,.216,.048,.051,ring,6,0,a)
   const x=.228*sin(angle),z=1.596+.228*cos(angle)
   const u=.171*sin(angle+.307),v=1.596+.171*cos(angle+.307)
   overheadBar(x,z,3.047,u,v,2.848,.029,0xe3e1d6)
   overheadBar(u,v,2.851,.13*sin(angle-.174),1.596+.13*cos(angle-.174),2.637,.031,ring)
  }
 }
 function edgeFence(x,z,w,a){
  const n=round(w/2.928)
  at(x,z,a,()=>{
   B(0,0,.027,w,.249,.206,0x8a8478,stone)
   B(0,0,.223,w,.051,1.688,0x989d9a,52,.687)
   for(let y of [.253,.676,1.288,1.888])B(0,0,y,w,.072,.053,0x939c9b,6)
   for(let j=0;j<=n;j++)B((j/n-.5)*w,0,.037,.101,.106,1.954,0x929997)
  })
 }
 // 灯面成对安在一根细立杆上，向场内略倾。开口位置仍依原图里横巷端头。
 function lamp(){
  const pole=0x89928e
  B(0,0,.013,.261,.274,.263,0x8a8981)
  B(0,0,.227,.11,.119,6.084,pole)
  B(0,.024,5.987,1.464,.109,.074,0x434946)
  B(.094,.064,5.541,.17,.173,.31,0xaaaead)
  for(let s of duo){
   const x=s*.344
   B(x,.024,6.043,.633,.167,.413,0x3c4344)
   for(let k=-1;k<=1;k++)for(let j=0;j<2;j++)B(x+k*.181,.121,6.087+j*.178,.143,.033,.144,0xa8aaa0,bulb,.44)
  }
 }
 playArea(x,z,0,w+.95,d+1.434,()=>{
  rect(0,0,w+.913,d+.938,'#9b8d81')
  rect(0,0,w,d,'#ae5955')
  const u=w/3,v=d/2,b=u*.426,e=v*.426
  for(let i=-1;i<=1;i++)for(let j of duo){
   const px=i*u,pz=j*v/2
   current.courts.push([...dot(px,pz),A,u*.5,v*.5,1,['#ae5955','#55a086','#ac5651']])
   pen.save()
   pen.translate(px,pz)
   rect(0,0,b*2+.279,e*2+.279,'#f6edd4')
   rect(0,0,b*2,e*2,'#55a086')
   rect(0,0,b*2,.167,'#f6edd4')
   fill(oval(0,0,1.31,1.31),'#ae5955')
   track(oval(0,0,1.319,1.319),.164,'#f6edd4')
   for(let k of duo){
    rect(0,k*e*.791,3.883,e*.421,'#ac5651')
    track([[-1.936,e*k],[-1.936,e*k*.58],[1.936,e*k*.58],[1.936,e*k]],.168,'#f6edd4')
    track(oval(0,k*e*.583,1.316,1.316,18,k<0?H:-H,k<0?3*H:H),.172,'#f6edd4')
    track(oval(0,k*e*.982,b*.821,e*.532,24,k<0?-H:H,k<0?H:3*H),.148,'#f6edd4')
    at(px,pz+k*(e+.401),k>0?PI:0,hoop)
   }
   pen.restore()
  }
  // 东1、东2山墙正对着西侧浅色铁栅。东西向挡球网显著高于边栏。
  for(let s of duo){
   const opening=s<0?-5.44:5.44
   for(let t of duo){
    const seg=(w-(s<0?5.354:4.492))/2
    edgeFence(t*(w-seg)/2,s*d/2,seg,0)
    const len=d/2-opening*t-2.257
    edgeFence(s*w/2,t*(d-len)/2,len,H)
   }
   for(let p of [-u,0,u])at(w*.499*s,p,-s*H,lamp)
  }
  B(0,0,.279,w-5.889,.052,5.346,0x535c5e,35,-.817)
  B(0,0,5.607,w-5.863,.061,.073,0x585f5d)
  for(let i=-2;i<=2;i++)B(i*(w-5.964)*.25,0,.019,.123,.125,5.896,0x696f70)
 })
 // 2026 年数院场边照片中，栅栏外有两排高树。东研入口的位置按楼中轴留空。
 reserve(479.988,-101.587,34.094,7.615)
 rect(479.928,-102.993,32.751,3.853,'#afa997',0,.174)
 rect(479.988,-99.714,3.617,4.954,'#b9b29e',0,.177)
 for(let j=0;j<5;j++)rect(479.988,-97.563-j*1.063,3.613,.047,'#989789')
 const hold=seed
 for(let [j,z] of [[0,-99.644],[1,-48.838]]){
  for(let x of [464.845,470.335,475.166,485.534,490.277,496.143]){
   rect(x,z,1.573,1.496,'#839667',0,.185)
   tree(x,z,7.724+.846*cos(x+j*2.715),.236+.087*sin(x*3.114),{crown:1.037,trunk:.906})
  }
 }
 seed=hold
}

// 从田径场往西，东1与东2之间的长棚端部是一小块青蓝色。
// 庄先湾路南侧。沿街白墙和行道树之间留出人行道，莫邪路站在校医院北翼的挑窗前面。
// 校方航拍 74.77 至 77.65 秒，从田径场朝西看，东9靠北墙的蓝檐分成两截。
// 对面只看得到暗色铺面上停着东西，并无足够依据再建一排有顶车棚。
// 海外2北门口的短石路。篮球场南边铁栅外有停靠的自行车和电动车。
function overseasTwoEntrance(){
 reserve(479.446,-35.166,33.435,16.734)
 rect(479.449,-33.163,32.969,5.809,'#b1b0a8',0,.187)
 rect(479.447,-36.729,3.816,15.674,'#c4bdaf',0,.219)
 for(let i=0;i<13;i++)rect(479.451,-29.582-i*1.127,3.764,.058,'#a8a595')
 for(let s of duo){
  const x=479.43+s*9.186
  rect(x,-41.189,10.476,3.113,'#8b9696',0,.227)
  for(let j=0;j<5;j++){
   const u=x+(j-2)*1.894,n=s*2+j+2
   parkedCycle(u,-41.091+.122*sin(n),1.253+.076*sin(n),[0x545b59,0xa3babf,0xe5dabf,0x748388,0x94b8b7,0x684435][n%6],j!==3)
  }
  for(let k of [-1,1]){
   const u=x+k*3.292
   rect(u,-37.134,2.18,2.046,'#84915f',0,.163)
   const keep=seed
   tree(u,-37.134,6.896+.213*sin(u),.263+.073*cos(u),{crown:.986})
   seed=keep
  }
 }
}

function eastNineCourt(){
 const zinc=0x839498,rail=0x616d70,light=0xacaea5
 const save=seed
 reserve(479.492,-6.503,35.889,18.972)
 rect(479.59,1.013,34.644,4.112,'#b1b1a8',0,.181)
 rect(479.594,-8.642,34.882,5.688,'#a3ae8a',0,.418)
 rect(479.549,-10.879,34.521,4.338,'#adada3',0,.274)
 rect(479.366,-6.159,3.064,17.255,'#cec9bc',0,.167)
 for(let j=0;j<12;j++)rect(479.367,-14.14+j*1.455,2.921,.067,'#b2afa6')
 // 东9北面的两片短檐遮住靠墙停放的车，门口一直通到浅色横路。
 for(let [i,x] of [471.085,488.42].entries()){
  const width=i===0?12.337:12.491
  rect(x,1.651,width+.269,2.701,'#808c91',0,.159)
  at(x,1.608,0,()=>{
   soft(0,0,width,2.734,0,.756)
   const color=0x516b7a
   for(let z of [-1.209,1.177]){
    B(0,z,3.112,width+.038,.131,.171,rail,6)
    B(0,z,3.25,width+.075,.157,.111,color,6)
   }
   for(let k=-3;k<=3;k++){
    const z=k*.367,y=3.266+.189*(1-k*k/9),a=atan2(k*.042,.367)
    B(0,z,y,.371/cos(a),width,.091,color,overheadSteel,a,H)
    for(let k2 of duo)B(k2*width*.5,z,y-.062,.392/cos(a),.092,.173,rail,overheadSteel,a,H)
   }
   for(let j=-2;j<=2;j++){
    const u=j*(width*.25-.083)
    for(let s of duo){
     B(u,s*1.11,.022,.155,.168,.207,light,stone)
     B(u,s*1.11,.181,.094,.097,3.061,zinc)
     overheadBar(u,s*1.101,3.182,u,s*.612,3.351,.077,rail)
     overheadBar(u,s*.616,3.351,u,0,3.434,.072,rail)
    }
    B(u,.012,3.088,.091,2.366,.099,zinc,6)
   }
   B(0,.723,.641,width-.291,.066,.088,zinc)
   for(let j=-2;j<=2;j++)B(j*2.938,.725,.016,.074,.067,.653,zinc)
  })
  // 北边的车子零散地靠着树下的小路，浅铺地上留有空档。
  const x0=x-.284
  rect(x0,-10.677,11.587,2.646,'#727f85',0,.181)
  for(let j=0;j<9;j++)rect(x0+(j-4)*1.389,-10.676,.072,2.197,'#98a29f',.108)
  for(let t of [-2,0,2])B(x0+t*2.639,-11.775,.041,.069,.082,.657,zinc)
  B(x0,-11.774,.642,10.663,.072,.071,zinc)
  for(let j=0;j<4;j++){
   const n=i*4+j,paint=[0x4e585b,0x608797,0x885f4a,0x9daab1,0xbaac91,0x77746e,0x809995,0x535659][n]
   parkedCycle(x+(j-1.5)*2.466+.167*sin(n),1.493,1.037+.181*cos(n*2.047),paint,n%3===0)
   if(i===0&&j===0||i===1&&j===2)continue
   parkedCycle(x0+(j-1.5)*2.492-.126*cos(n),-10.659,-1.164+.083*sin(n),tint(paint,1.067),n%3!==2)
  }
 }
 // 航拍中间有一块浅色南北铺地。草坪与树穴都留在旁边。
 for(let x of [468.337,473.881,485.163,490.075]){
  rect(x,-7.368,2.038,2.087,'#819962',0,.238)
  tree(x,-7.389,4.916+.687*sin(3.212*x),.336+.152*sin(x),{crown:.772,trunk:.792})
 }
 at(483.062,-13.859,.372,()=>{
  B(0,0,.019,.312,.304,.264,0x92948b)
  B(0,0,.261,.107,.115,3.613,light)
  for(let s of duo){
   overheadBar(0,0,3.638,s*.461,0,3.973,.081,zinc)
   B(s*.443,0,3.962,.366,.219,.133,0xf3e9c7,bulb,.443)
   B(s*.445,0,4.088,.418,.264,.072,zinc,6)
  }
 })
 seed=save
}

// 航拍 74.84 秒，海外3楼脚前有两道浅色砖带。一排停放的单车在树影里。
function eastThirdCourt(){
 const save=seed
 const steel=0x818b8a,grey=0xb4b6ac
 rect(435.817,-14.86,32.227,2.737,'#bebdb3',0,.137)
 for(let x of [426.501,445.151]){
  rect(x,-11.542,2.802,9.455,'#d5cec0',0,.132)
  for(let k=0;k<6;k++)rect(x,-14.555+k*1.23,2.644,.063,'#bbb8ad')
  for(let s of duo)rect(x+s*1.345,-11.037,.074,8.914,'#aeaca1')
 }
 for(let [x,span] of [[422.337,4.561],[435.829,14.559],[449.524,4.119]]){
  rect(x,-10.138,span,2.833,'#848c8b',0,.198)
  B(x,-11.166,.561,span-.237,.07,.072,steel)
  for(let i=0;i<=(span>6?4:1);i++){
   const u=x+(i/(span>6?4:1)-.5)*(span-.322)
   B(u,-11.167,0,.067,.08,.602,steel)
   B(u,-11.164,.036,.137,.138,.127,grey)
  }
 }
 const colors=[0x51626c,0xe1e2da,0xbda991,0x586f75,0x6e8989,0xd1cabd,0x71504a]
 for(let [i,x] of [421.637,423.359,429.735,431.21,432.62,435.014,436.641,437.973,440.144,441.659,448.357,450.434].entries()){
  const scooter=i===1||i===2||i===6||i===8||i===9
  parkedCycle(x,-10.078+.086*cos(i),-1.364+.127*cos(x),colors[(i*3+1)%7],scooter)
 }
 for(let x of [430.181,440.662]){
  rect(x,-7.119,1.896,1.942,'#92a676',0,.235)
  tree(x,-7.107,5.316+.492*sin(3.973*x),.39+.121*sin(x),{crown:.789,trunk:.862})
 }
 // 近走道一侧可辨浅色分叉灯杆。灯头角度和尺寸估计。
 at(424.257,-7.964,.088,()=>{
  B(0,0,.027,.323,.298,.352,0x9fa19b)
  B(0,0,.334,.116,.116,3.161,grey)
  for(let side of duo){
   overheadBar(0,0,3.181,side*.496,0,3.684,.091,steel)
   B(side*.488,0,3.642,.349,.201,.169,0xeee6cc,bulb,.443)
   B(side*.491,0,3.793,.398,.242,.094,steel,6)
  }
 })
 seed=save
}

function eastNorthBoundary(){
 const old=seed,wallC=0xf1eee3,shadow=0xd6d2c6,base=0x9e9f98,dark=0x48494a
 const porphyry=0xaba7a0,post=0x818788,iron=0x465154,hedgeC=0x426745
 function wallRun(a,b,z,h=2.45){
  const w=b-a,cx=(a+b)*.5
  cover(cx,z,w,.436,0,.66)
  B(cx,z,.008,w,.425,.317,base,stone)
  B(cx,z,.291,w,.326,h-.312,wallC)
  const n=round(w/5.208)
  for(let i=0;i<=n;i++)B(a+i*w/n,z,.285,.236,.457,h-.311,0xe3e0d5,cornice)
  B(cx,z,h-.092,w+.062,.549,.214,shadow,cornice)
  B(cx,z,h+.123,w+.092,.677,.128,0x5a5a57,pantile)
  B(cx,z,h+.247,w+.11,.443,.118,dark,pantile)
  B(cx,z,h+.359,w+.129,.212,.095,0x5a5a59,roof)
 }
 function walk(a,b){
  const w=b-a,x=(a+b)*.5
  rect(x,-126.498,w,3.207,'#cbc4b8',0,.092)
  rect(x,-127.936,w,.193,'#a6a49c')
  rect(x,-127.386,w,.184,'#dbce9f')
  const n=round(w/2.246)
  for(let i=0;i<n;i++)rect(a+i*w/n,-126.497,.062,2.974,'#9a9894')
 }
 function kerb(x,z){
  B(x,z,0,.41,.331,.135,porphyry,stone)
  B(x,z,.096,.126,.126,1.804,post,cornice)
 }
 function streetLamp(x,z){
  B(x,z,.01,.257,.242,1.738,0x44698a)
  B(x,z,1.732,.182,.167,6.123,0xe6e8e7,cornice)
  overheadBar(x,z,6.86,x,z-1.635,7.761,.101,0xcacfcc)
  B(x,z-1.857,7.683,.327,1.142,.156,0xb3b8b9,cornice)
  B(x,z-1.934,7.614,.292,.888,.074,0xffefc9,bulb,.59)
 }
 function powerPole(x,z,band){
  B(x,z,.009,.272,.26,9.819,0xa7a49c,stone)
  B(x,z,.006,.319,.308,1.67,band)
  for(let i=0;i<3;i++)B(x,z,.269+.486*i,.331,.319,.221,band===0x343736?0xefb542:0xe98553)
  for(let y of [8.072,9.316]){
   B(x,z,y,.129,2.099,.131,iron,cornice)
   for(let a of [-1,0,1]){
    B(x,z+.86*a,y+.126,.131,.169,.257,0xa0a594)
    B(x,z+.86*a,y+.296,.197,.232,.079,0x7a827b)
   }
  }
 }
 reserve(320.121,-119.13,85.065,17.56)
 reserve(391.711,-125.049,39.783,5.333)
 reserve(435.928,-124.177,34.927,8.166)
 reserve(371.379,-123.326,4.001,54.13)
 walk(276.11,362.41)
 walk(369.581,412.584)
 walk(417.471,453.135)
 wallRun(280.531,361.815,-124.919,2.671)
 wallRun(374.494,411.013,-125.399,2.253)
 wallRun(418.877,452.311,-124.728,2.396)
 // 西头转角后有方形漏窗，窗花中空。院墙前还有一道贴着树下的铁栏。
 at(280.628,-124.833,-H,()=>{
  const w=17.024
  B(w*.5,0,.012,w,.408,.371,base,stone)
  B(w*.5,0,.367,w,.314,.643,wallC)
  B(w*.5,0,1.985,w,.311,.685,wallC)
  B(w*.5,0,2.651,w,.496,.139,shadow,cornice)
  B(w*.5,0,2.78,w,.663,.172,0x525252,pantile)
  B(w*.5,0,2.947,w,.358,.176,dark,roof)
  for(let i=0;i<4;i++){
   const u=(i+.5)*w/4
   for(let s of duo){
    B(u+s*1.31,0,1.007,1.645,.311,.981,wallC)
    B(u+s*.532,0,1.012,.133,.397,.987,shadow)
    B(u,0,1.496+s*.539,1.189,.408,.126,shadow)
   }
   for(let j=-2;j<=2;j++)B(u+j*.175,0,1.015,.062,.119,.973,0xa8a69b)
   for(let j=-2;j<3;j++)B(u,0,1.503+j*.172,.943,.121,.063,0xa6a69b)
  }
 })
 reserve(278.243,-116.611,4.95,16.37)
 B(276.171,-114.966,.133,.117,14.411,.112,iron)
 B(276.171,-114.966,.785,.117,14.411,.108,iron)
 for(let j=0;j<=56;j++)B(276.179,-122.138+j*.256,.019,.062,.064,.934,iron)
 for(let i=0;i<3;i++){
  const x=276.601,z=-120.921+.873*i,t=[2.079,1.418,1.642][i]
  B(x,z,.034,.858,.793,.205,base,stone)
  B(x,z,.243,.715,.71,t,0xc7cbca)
  B(x,z,.243+t,.791,.76,.087,0xd5d5cf,cornice)
  B(x-.369,z,.423,.062,.599,t-.284,0xdeddd7)
 }
 at(279.885,-126.894,PI,()=>{
  kerb(0,0)
  B(0,0,1.728,2.261,.134,.694,0x184c87)
  lettering(0,.083,2.119,'庄先湾路',1.928,.424,0xf2f4fa)
  B(0,.09,1.844,1.721,.051,.041,0xe2e7e4)
 })
 for(let i=0;i<3;i++){
  tree(278.654,-121.164+i*4.415,9.994-.667*i,.226,{crown:.723})
  B(278.654,-121.164+i*4.415,.031,.922,.918,.934,0xece9da)
 }
 for(let k=0;k<3;k++)bush(278.314,-109.567+k*1.317,2.158-.127*k,0x845943)
 // 莫邪路站。白墙前是一排绿篱，候车处凹进去。窄站牌与大幅告示之间为座椅。
 for(let [a,b]of [[282.19,306.145],[316.441,336.34],[419.688,451.813]]){
  const z=a>400?-125.366:-125.686
  rect((a+b)*.5,z,b-a+.291,1.252,'#74835d',0,.172)
  hedge(a,z,b,z,.863,1.193,hedgeC)
 }
 for(let i=0;i<8;i++){
  const x=285.49+2.728*i
  B(x,-125.68,.331,1.9,.842,.722,0x6b8055,2)
 }
 at(311.275,-126.144,PI,()=>{
  const w=9.062,co=0x716a5d,alum=0x918675
  for(let x of [-3.981,-2.099,.537,3.901]){
   B(x,-.591,.018,.129,.145,2.645,co,cornice)
   B(x,-.599,.013,.221,.255,.197,0x747678,stone)
   B(x,-.047,2.431,.139,1.514,.123,alum,cornice)
  }
  B(0,-.039,2.514,w,1.928,.144,co,cornice)
  B(0,-.04,2.655,w+.026,1.995,.081,0xb0a997,cornice)
  for(let x of [-3.032,2.226]){
   const w=x<0?1.716:3.161
   B(x,-.594,.501,w,.222,1.714,0x57524c)
   B(x,-.443,.619,w-.165,.106,1.505,x<0?0xe8e2cc:0x4e91ae)
   B(x,-.365,1.893,w-.193,.056,.141,x<0?0xc55c45:0x5fabb0)
   if(x<0)for(let j=0;j<6;j++)B(x,-.362,.787+.179*j,w-.315,.054,.079,j%2?0x82875e:0xa49571)
   else{
    for(let j=0;j<4;j++)B(x-.897,-.375,.712,.259,.054,.32+j*.109,0x79bbc1)
    B(x+.413,-.372,1.44,1.463,.051,.062,0xdbd9aa)
    B(x+.413,-.371,1.247,1.222,.053,.067,0x96c6cd)
   }
  }
  for(let x of [-1.779,.236])B(x,-.396,.012,.116,.349,.486,co,cornice)
  B(-.769,-.206,.446,2.551,.456,.082,alum,cornice)
  B(-.769,-.484,.941,2.542,.085,.083,co,cornice)
  for(let i=-1;i<=1;i++)B(i*.602,.827,2.731,.457,.181,.454,0x252f61)
  lettering(0,.941,2.957,'莫邪路',1.806,.447,0xfcf8e9)
  for(let s of duo){
   B(4.521,.029+s*.227,.021,.511,.437,.881,0xbcc5c5,cornice)
   B(4.521,.03+s*.227,.817,.529,.449,.227,0x3d4749,cornice)
  }
 })
 // 便道上的混凝土杆与白蓝路灯。主楼北窗间有低树丛，配楼北侧保持开阔。
 for(let [x,z]of [[283.448,-127.114],[317.188,-127.07],[353.714,-127.255],[384.759,-127.087],[407.579,-127.095]])streetLamp(x,z)
 const poles=[[281.362,-127.207],[318.572,-126.631],[352.422,-126.221],[380.195,-126.184],[410.289,-126.083]]
 for(let [x,z] of poles)powerPole(x,z,x<335?0x343736:0xd9d7c5)
 for(let i=1;i<poles.length;i++){
  const [x,z]=poles[i-1],[u,v]=poles[i]
  for(let s of duo){
   for(let j=0;j<4;j++){
    const from=j*.25,to=from+.25,y=t=>9.692-2.146*t*(1-t)
    overheadBar(lerp(x,u,from),lerp(z,v,from)+s*.86,y(from),lerp(x,u,to),lerp(z,v,to)+s*.86,y(to),.04,0x5a5a55)
   }
  }
 }
 for(let x of [285.361,292.978,315.914,327.971]){
  const z=-119.821+sin(x)*1.229
  tree(x,z,x>326?4.227:2.83+.241*sin(x),.297,{crown:.832})
 }
 tree(360.871,-120.773,11.916,.217,{crown:.887})
 tree(361.48,-112.81,9.115,.286)
 // 东3东边的灰瓦墙有爬藤，墙外停放处留一方蓝底白字的 P 牌。
 for(let i=0;i<6;i++){
  const x=420.136+5.838*i,z=-121.117+.76*sin(i)
  tree(x,z,8.734+sin(i*3.147+i*.974),.247,{crown:1.071})
  bush(x,-123.545,2.141+.347*cos(i),0x416341)
  B(x,-125.018,.527,1.273,.37,1.813+.392*sin(i),0x3e6342,2)
  B(x+.268,-125.073,2.291,1.093,.426,.613,0x48653d,2)
  B(x-.536,-125.054,2.007,.795,.383,.644,0x547447,2)
 }
 B(434.914,-125.975,.043,29.431,.067,.617,0x495446,52)
 B(434.914,-125.975,.638,29.431,.095,.067,0x495446)
 for(let i=0;i<7;i++)B(420.228+4.886*i,-125.975,.062,.095,.118,.689,iron)
 at(435.187,-126.839,PI,()=>{
  kerb(0,0)
  B(0,0,1.668,.736,.124,.867,0xe9eeec)
  B(0,.078,1.717,.643,.063,.789,0x164e92)
  lettering(0,.135,2.121,'P',.641,.661,0xf8f8f7)
 })
 B(442.637,-126.107,.013,.863,.63,.143,base,stone)
 B(442.637,-126.064,.163,.763,.532,1.263,0xb7bfbf,cornice)
 B(442.632,-126.343,.239,.64,.063,1.046,0xb0b6b3,cornice)
 B(442.632,-126.08,1.416,.813,.611,.076,0x9ea8a5,cornice)
 // 北区边界3席平行车位升级为高清3D标线（替代旧2D模糊线条）
 parkingBays(431.72,-128.41,3,6.363,1.60,0,-1,0xe4dabe)
 // 主楼北面墙头能看到几丛扇形叶。
 for(let [x,z,h] of [[287.011,-120.126,3.282],[297.465,-115.233,3.527],[304.483,-115.674,3.772],[310.743,-116.327,3.272]]){
  B(x,z,0,.238,.241,h,0x8f7047)
  for(let i=0;i<7;i++){
   const t=x+i*TAU/7,u=cos(t),v=sin(t),rise=.53+.256*cos(i*2.37)
   overheadBar(x,z,h-.272,x+u*.725,z+v*.725,h+rise,.156,0x51723f)
   B(x+u*.839,z+v*.839,h+rise-.265,.937,.586,.363,i%2?0x477244:0x4c7037,2,0,-t)
   B(x+u*1.231,z+v*1.231,h+rise-.512,.57,.473,.352,0x3d663c,2,0,-t)
  }
 }
 // 庄先湾桥南侧，水道沿东3和食堂后墙向南。东西通道用短桥跨过，留出路面。
 function ditch(x,a,b,w,high){
  const points=[[x,a],[x,b]],len=b-a,z=(a+b)*.5
  for(let [u,c]of [[.438,'#887d69'],[0,'#379ea6'],[-.427,'#88d4c8'],[-.879,'#49aeb6']])track(points,w+u,c,null,true)
  rivers.push([x,a+w*.5,x,b-w*.5,w*.5])
  reserve(x,z,w+.522,len)
  for(let s of duo){
   const u=x+s*(w*.5+.096),rail=s<0&&high
   B(u,z,.003,.164,len,.271,0x938e80,stone)
   B(u,z,.268,.218,len,.076,0xb5b0a2,cornice)
   if(!rail)continue
   B(u,z,.334,.048,len,.587,0x4a5950,52)
   for(let y of [.38,.863,.986])B(u,z,y,.093,len,.068,0x4e5a55)
   const n=ceil(len/5.438)
   for(let i=0;i<=n;i++)B(u,a+.121+(len-.242)*i/n,.348,.136,.136,.756,0x505b55)
  }
 }
 ditch(371.085,-154.826,-137.834,4.266,false)
 ditch(371.114,-126.503,-99.279,2.185,true)
 for(let [a,b] of [[-96.889,-48.423],[-43.564,2.426],[7.572,43.255]])ditch(371.422,a,b,2.936,true)
 for(let z of [-98.066,-46,5.007])for(let s of duo){
  if(z<-80){
   // 实拍（小龙 11:00/11:10）：心理健康中心/彩虹楼旁小桥为雕花石栏杆，带扇形纹板与卷云抱鼓端头，东北角有消防栓。
   const n=3,p=1.28,len=n*p,slab=0xd2cfc4,stoneC=0xc2bfb2,cap=0xe2dfd4
   at(371.337,z+s*1.081,s>0?0:PI,()=>{
    B(0,0,.008,len+.52,.36,.16,stoneC,stone)
    B(0,0,.84,len+.14,.16,.11,slab,cornice)
    for(let j=0;j<=n;j++){
     const x=(j-.5*n)*p
     B(x,0,.16,.19,.23,.78,slab,stone)
     B(x,0,.94,.22,.25,.07,cap,cornice)
     B(x,0,1.01,.15,.17,.08,slab)
     if(j===n)continue
     const u=x+p*.5
     B(u,0,.22,p-.15,.10,.56,stoneC,stone)
     B(u,.055,.28,p-.25,.06,.44,slab)
     B(u,0,.76,p-.08,.15,.05,slab,cornice)
     // 扇形浅浮雕
     for(let r of [-.24,0,.24])overheadBar(u,.092,.30,u+r,.092,.64,.042,stoneC)
    }
    // 卷云抱鼓端头
    for(let e of duo)for(let i=0;i<3;i++){
     B((len*.5+.15+i*.12)*e,0,.14,.13,.24,[.62,.42,.50][i],slab,stone)
    }
   })
   if(s<0){
    B(373.85,z-1.52,.01,.24,.24,.18,0x8b867d,stone)
    B(373.85,z-1.52,.19,.18,.18,.44,0xb8352f)
    B(373.85,z-1.52,.63,.22,.22,.08,0xc9423a)
    B(373.85,z-1.52,.71,.12,.12,.09,0x8f2924)
   }
   continue
  }
  const run=4.477,edge=2.195
  B(371.337,z+s*edge,.033,run,.196,.204,0xb1aa9e,stone)
  B(371.337,z+s*edge,.874,run,.101,.087,0x7a817f,cornice)
  for(let i=-1;i<=1;i++)B(371.337+run*.465*i,z+s*edge,.231,.136,.135,.698,0x787e7b)
 }
 // 街景的栏板两侧各有一朵圆花，西端有四字题名，端部收成卷云形。
 function balustrade(z,side){
  const n=5,p=1.685,len=n*p,slab=0xd7d6d0,stoneC=0xc8c6bd,cap=0xe9e8e1
  at(374.013,z,side>0?0:PI,()=>{
   cover(0,0,len+.539,.434,0,.419)
   B(0,0,.008,len+.612,.489,.161,stoneC,stone)
   B(0,0,.954,len+.163,.171,.132,slab,cornice)
   for(let j=0;j<=n;j++){
    const x=(j-.5*n)*p
    B(x,0,.164,.214,.267,.984,slab,stone)
    B(x,0,1.124,.243,.279,.077,cap,cornice)
    B(x,0,1.199,.177,.198,.153,slab)
    B(x,0,1.343,.109,.113,.103,slab)
    if(j===n)continue
    let u=x+p*.5
    B(u,0,.286,p-.154,.121,.563,stoneC,stone)
    B(u,.062,.347,p-.263,.074,.456,slab)
    B(u,0,.816,p-.074,.163,.061,slab,cornice)
    if(j===(side>0?0:n-1)){
     lettering(u,.137,.568,'庄先湾桥',1.202,.293,0xa34f40,false,false,true)
     continue
    }
    for(let s of duo){
     const cx=u+s*.299
     B(cx,.111,.438,.237,.054,.286,stoneC)
     B(cx,.113,.491,.331,.059,.174,stoneC)
     B(cx,.141,.541,.221,.038,.081,slab)
     B(cx,.144,.468,.071,.041,.226,slab)
    }
   }
   for(let s of duo)for(let i=0;i<5;i++)B((len*.5+.148+i*.112)*s,0,.126,.116,.284,[.767,.654,.489,.422,.506][i],slab,stone)
  })
 }
 balustrade(-126.715,-1)
 balustrade(-137.401,1)
 rect(373.926,-137.102,11.011,1.901,'#ccc5b7',0,.075)
 rect(374.108,-126.631,10.294,1.992,'#ccc5b7',0,.075)
 // 桥南往东望得到深色墙头、河堤上的一排植物和浴室西边的蓝檐。
 at(373.356,-118.072,-H,()=>wallRun(-7.255,7.382,0,1.833))
 for(let i=0;i<8;i++){
  const x=372.726+.114*cos(i),z=-124.526+i*1.875
  B(x,z,.274,.596,1.643,.638+sin(i)*.293,0x4c6c45,2)
  B(x+.049,z-.455,.732,.612,.653,.391+cos(i)*.194,0x5d7745,2)
 }
 seed=old
}

// 东2两扇门对着横路。俯拍里门前有一条东西向浅银色窄棚，两侧呈深色。
// 前后均不封墙，留出两处正对台阶的穿行口。柱距和棚下停车分布按比例缩放。
function dongSecondShade(){
 const origin=437.321,z=-51.438,length=26.377,r=length*.5
 const frame=0x72868d,steel=0xabb6b6,tin=0xc7cece
 reserve(436.163,-52.786,34.778,9.65)
 rect(435.961,-55.643,35.425,3.305,'#c7bfb6',0,.268)
 rect(436.561,z,34.891,6.462,'#acaa9f',0,.279)
 rect(437.181,z-.081,26.832,3.477,'#938f86',0,.292)
 for(let x of [427.4125,445.5075]){
  rect(x,-51.877,3.167,9.273,'#d0c9bd',0,.184)
  rect(x,-55.461,4.985,3.441,'#bdb7a9',0,.215)
  for(let j=0;j<=4;j++)rect(x,-54.831+j*1.425,3.119,.097,'#bcb7ac')
 }
 for(let [x,w] of [[421.149,3.709],[452.216,1.797]]){
  rect(x,z,w,4.203,'#94ae6a',0,.346)
  tree(x,z,x<430?5.317:4.353,.31,{trunk:.71,crown:.876})
 }
 at(origin,z,0,()=>{
  soft(0,0,length,3.287,0,.787)
  for(let i=-4;i<=4;i++){
   const p=i*.376,y=3.383+.319*(1-i*i/16),a=atan2(i*.04,.376)
   B(0,p,y,.379/cos(a),length,.112,i===0?0xd6dddb:tin,overheadSteel,a,H)
   for(let s of duo)B(s*r,p,y-.066,.411/cos(a),.125,.181,frame,overheadSteel,a,H)
  }
  for(let s of duo){
   B(0,s*1.636,3.267,length+.166,.133,.173,frame,6)
   B(0,s*1.256,3.377,length,.091,.139,steel,6)
   B(0,s*.647,3.49,length,.086,.137,steel,6)
  }
  for(let ax of [424.473,425.615,429.211,432.739,436.407,440.029,443.712,447.301,450.171]){
   const x=ax-origin
   for(let s of duo){
    B(x,s*1.363,.012,.184,.179,.231,0x868986,stone)
    B(x,s*1.364,.228,.104,.109,3.212,frame)
    B(x,s*1.362,3.181,.167,.234,.135,steel,6)
    overheadBar(x,s*1.365,3.377,x,s*.681,3.565,.092,frame)
    overheadBar(x,s*.681,3.565,x,0,3.62,.092,frame)
   }
  }
 })
 // 台阶之间的停车架与门口错开，左右都能看到立柱落地。
 for(let j=0;j<3;j++){
  const x=431.004+j*3.598
  for(let u of [-1.487,1.487])B(x+u,z-.939,.041,.083,.079,.758,frame)
  B(x,z-.943,.751,3.081,.093,.079,steel)
 }
 for(let [i,x] of [430.02,431.15,432.513,434.962,436.201,437.423,438.801,441.231,442.69,448.433,449.396].entries()){
  parkedCycle(x,z+.018+.131*sin(1.726*i),1.118+.14*cos(i),[0x4c6b76,0x825a57,0x747569,0x497b82,0xa3854d][i%5],i%3===1)
 }
}

function eastCourtLane(){
 const save=seed
 const frame=0xdae0df,cap=0x5a6e80
 reserve(435.221,-79.793,36.732,22.66)
 rect(435.269,-80.19,36.79,3.816,'#c3c1b4',0,.256)
 rect(435.168,-75.499,36.648,6.192,'#aca99e',0,.322)
 // 蓝棚在航拍中可以确定到东端。往西一段在树影里，按深色铺地表现。
 rect(435.344,-75.442,31.885,3.72,'#818589',0,.169)
 rect(427.265,-75.428,10.728,3.429,'#949798',0,.169)
 for(let s of duo)rect(427.187,-75.444+s*1.769,10.843,.137,'#aeaeab')
 rect(435.157,-70.364,36.686,3.81,'#c3b9ab',0,.251)
 rect(435.569,-83.461,36.575,2.865,'#92b073',0,.494)
 rect(435.348,-104.197,36.916,3.5,'#c1b9aa',0,.321)
 dongSecondShade()
 reserve(435.77,-105.423,35.641,5.575)
 rect(389.611,-113.161,43.507,1.474,'#c6bbad',0,.213)
 rect(389.333,-126.254,35.55,2.107,'#c9bfad',0,.218)
 rect(369.986,-125.892,6.857,2.298,'#c9bfad',0,.218)
 rect(389.684,-115.106,4.68,4.079,'#cdbfb1',0,.31)
 rect(410.685,-116.917,2.313,9.182,'#c6bdb1',0,.277)
 rect(410.238,-121.19,7.586,2.487,'#c6bdb1',0,.277)
 for(let x of [422.21,427.541,433.22,438.27,443.52,448.523]){
  const z=-86.535+.091*sin(x)
  tree(x,z,4.187+.471*cos(x),.248+.061*sin(x),{crown:.91})
  rect(x,z,2.33,2.233,'#89aa63',0,.247)
 }
 at(441.55,-75.452,0,()=>{
  cover(0,0,17.336,3.792)
  for(let s of duo){
   for(let k=-3;k<4;k++){
    B(2.768*k,1.8*s,0,.123,.113,2.47,frame)
    B(2.768*k,1.8*s,.041,.184,.178,.157,0x929c9a)
   }
   B(0,s*1.81,2.313,17.435,.159,.197,0xbfc8c4,6)
   if(s===1){
    B(0,s*1.741,.607,16.541,.061,1.601,0xb2c2c6,curtain,.311)
    B(0,s*1.748,.559,16.746,.119,.131,0x738b96)
   }
  }
  for(let k=-4;k<=4;k++){
   const z=k*.454,h=2.432+.397*(1-k*k/16)
   const slope=atan2(k*.049625,.454),panel=.469/cos(slope)
   B(0,z,h,panel,17.456,.186,cap,overheadSteel,slope,H)
   for(let s of duo)B(8.735*s,z,h-.044,panel+.017,.138,.246,0x435769,overheadSteel,slope,H)
  }
  for(let k=-3;k<=3;k++){
   for(let i=-4;i<=4;i++){
    const z=i*.455,h=2.432+.397*(1-i*i/16)
    B(2.768*k,z,h-.099,.498,.103,.134,0xb0c0c5,overheadSteel,atan2(i*.049625,.454),H)
   }
  }
  for(let s of duo)at(s*8.318,0,s*H,()=>{
   B(0,.008,.203,3.688,.11,2.253,frame)
   B(0,.095,.272,2.617,.121,1.797,0x438ba3,curtain,.318)
   B(0,.121,2.121,3.213,.237,.137,0x778f96,6)
   for(let u of duo){
    B(u*1.61,.105,.089,.343,.132,2.304,0xf8f8e9)
    B(u*.634,.168,.251,.059,.114,1.903,frame)
   }
  })
 })
 for(let i of [0,1,2,4,5,6,9,10,12]){
  parkedCycle(434.29+i*1.175,-75.976+.114*cos(i),.261-.09*cos(i),[0x475047,0x97563e,0x578a89,0x3f4f5e][i%4],i%3===1)
 }
 at(451.164,-73.038,0,()=>{
  B(0,0,.022,.322,.321,.359,0x7b7b76)
  B(0,0,.359,.124,.141,4.012,0x818b8b)
  B(0,0,4.278,.136,1.434,.127,0x778185,6)
  for(let s of duo)B(.069,.534*s,4.379,.455,.39,.237,0xfbfbf0,bulb,.377)
 })
 seed=save
}

function cedarApproach(x,z,h=20.5,v=.26,deciduous=false){
 function sig(n){
  let s=sin(x*12.9898+z*78.233+h*3.719+v*19.137+n*43.371)*43758.5453
  return s-floor(s)
 }

 const baseRot=sig(1)*TAU
 const trunkW=clamp(h*.0235,.40,.54)*(.94+sig(2)*.14)
 const whiteH=1.26+sig(3)*.24
 const y0=max(5.25,h*(.275+sig(4)*.038))
 const span=max(8.5,h-y0)
 const maxR=min(3.15,(2.48+(h-18)*.085)*(.88+sig(5)*.22))
 const cDeep=0xb7cbb1,cMid=0xc6d8bf,cLit=0xd6e3ca,cTop=0xe3ecd5

 function tuft(ang,dist,by,bw,bd,bh,col,rotOff=0){
  let halfDiag=hypot(bw*.5,bd*.5)
  let r=max(0,min(dist,3.30-halfDiag))
  let cy=max(5.15,by)
  B(cos(ang)*r,sin(ang)*r,cy,bw,bd,bh,col,leaf,v,-ang+rotOff)
  return [r,cy]
 }

 at(x,z,baseRot,()=>{
  let yMid1=y0+span*.24
  let yMid2=y0+span*.62
  let yTop=h-.882
  B(0,0,0,trunkW*1.24,trunkW*1.24,.36,0xe4e0d4)
  B(0,0,.36,trunkW*1.04,trunkW*1.04,whiteH-.36,0xf0ede3)
  B(0,0,whiteH,trunkW*.88,trunkW*.88,yMid1-whiteH,0x6f422e)
  B(0,0,yMid1,trunkW*.62,trunkW*.62,yMid2-yMid1,0x7a4a34)
  B(0,0,yMid2,trunkW*.36,trunkW*.36,max(.5,yTop-yMid2),0x84533b)

  const tiers=[
   [.02,.76,2,1],
   [.14,.94,2,1],
   [.27,1.00,3,1],
   [.40,.88,3,1],
   [.53,.70,2,1],
   [.66,.51,3,0],
   [.78,.34,3,0]
  ]

  for(let t=0;t<tiers.length;t++){
   let [uBase,rScale,nOut,hasBough]=tiers[t]
   let tierAng=t*2.39996+(sig(10+t)-.5)*.55
   let R=maxR*rScale

   for(let k=0;k<nOut;k++){
    let idx=t*5+k
    let ang=tierAng+k*(TAU/nOut)+(sig(20+idx)-.5)*.62
    let reach=R*(.76+sig(60+idx)*.30)
    let bw=clamp(reach*(.64+sig(90+idx)*.24),.72,1.95)
    let bd=clamp(reach*(.48+sig(120+idx)*.24),.58,1.55)
    let bh=clamp(span*(.064+sig(150+idx)*.029)*(1.06-uBase*.35),.65,1.48)
    let dist=max(.24,reach-bw*.46)
    let by=y0+span*uBase+(sig(180+idx)-.45)*(span*.068)
    let rotOff=(sig(200+idx)-.5)*.48
    let col=uBase>.58?(k%2?cTop:cLit):uBase>.32?(k===0?cLit:cMid):(k===0?cMid:cDeep)
    let [r,cy]=tuft(ang,dist,by,bw,bd,bh,col,rotOff)
    if(!hasBough)overheadBar(0,0,cy-.287,cos(ang)*r,sin(ang)*r,cy+.291,.076,0x754931)

    if(hasBough){
     let bR=max(.45,r+bw*.12)
     let bY1=max(5.12,cy-.38-sig(240+t)*.22)
     let bY2=max(bY1+.24,cy+bh*.32)
     if(deciduous)twigFork(cos(ang)*bR,sin(ang)*bR,bY2,ang,bw*.416,.053,true)
     overheadBar(cos(ang)*.06,sin(ang)*.06,bY1,cos(ang)*bR,sin(ang)*bR,bY2,.122-t*.011,t%2?0x6b402c:0x744631)
    }
   }

   {
    let cAng=tierAng+1.18+sig(220+t)*.78
    let cDist=R*(.07+sig(210+t)*.127)
    let cW=clamp(R*(.745+sig(225+t)*.167),.88,2.24)
    let cD=clamp(R*(.719+sig(230+t)*.144),.88,2.12)
    let cH=clamp(span*(.117+sig(235+t)*.018),1.1,2.116)
    let cY=y0+span*uBase-span*.036+sig(238+t)*.34
    tuft(cAng,cDist,cY,cW,cD,cH,t>3?cMid:cDeep,(sig(245+t)-.5)*.5)
   }
  }

  let a1=7*2.39996+(sig(260)-.5)*.5
  let a2=a1+2.55+(sig(261)-.5)*.4
  tuft(a1,maxR*.14,y0+span*.845,max(.68,maxR*.34),max(.56,maxR*.28),clamp(span*.068,.82,1.12),cMid,.18)
  tuft(a2,maxR*.10,y0+span*.885,max(.56,maxR*.27),max(.48,maxR*.23),clamp(span*.064,.76,1.04),cLit,-.22)
  tuft(a2+1.2,.08,y0+span*.924,.56,.50,clamp(span*.058,.70,.95),cLit,.42)
  let tipH=clamp(span*.060,.74,1.05)
  B(0,0,h-tipH,.32,.30,tipH,cTop,leaf,v,-a2-.25)
  overheadBar(0,0,yTop-.221,0,0,h-tipH*.5,.079,0x795644)
  if(!deciduous)return
  // Upper whorls grow shorter with height.
  for(let j=0;j<15;j++){
   const a=baseRot+j*2.397,f=(j+.61)/15,q=y0+span*f
   let R=maxR*(1.-.801*f)*(.563+.281*sig(500+j))
   let xx=cos(a)*R,zz=sin(a)*R
   winterBar(0,0,q-.485,xx,zz,q,.092-.043*f,0x79523d)
   twigFork(xx,zz,q,a,.541-.369*f,.047)
  }
 })
}

// 鸿远楼与第四教室之间的单层灰褐清砖小屋（+z为南，坐标原点在建筑几何中心）
function fourthBrickLodge(){
 const W=7.62,D=6.11,hw=W*.5,hd=D*.5
 const brickCol=0x867f74,brickArch=0x746c61,brickKey=0x8d8579
 const plinthCol=0x9d9b93,plinthCap=0xaaa79e,sillCol=0xb0ada3
 const woodEave=0x523127,woodCove=0x45281f,soffitCol=0xd6d0c4
 const tileCol=0x4b5056,tileDrip=0x3d4248,ridgeCol=0x575d64
 const gableWhite=0xedeae1,gableTrim=0xdcd8ce
 const doorFrame=0x1b2e40,doorLeaf=0x213a52,doorPanel=0x27445f
 const winWhite=0xf1efe7,glassCol=0x24333d
 const boardWhite=0xeeece4,boardRim=0x888d91

 cover(0,0,W,D)

 function grilleWin(w,bars,glow,withLintel=false){
  const innerW=w-.09
  B(0,.032,.935,w+.10,.064,.055,sillCol,cornice)
  B(0,-.065,.99,w,.05,.045,winWhite)
  B(0,-.065,2.445,w,.05,.045,winWhite)
  for(let s of duo)B(s*(w*.5-.0225),-.065,1.035,.045,.05,1.41,winWhite)
  B(0,-.085,1.035,innerW,.02,1.41,glassCol,pane,glow)
  B(0,-.052,2.08,innerW,.044,.05,winWhite)
  for(let i=0;i<bars;i++){
   let gx=(i+.5)/bars*innerW-innerW*.5
   B(gx,-.055,1.035,.036,.032,1.045,winWhite)
  }
  B(0,-.055,2.13,.036,.032,.315,winWhite)
  if(withLintel)B(0,.01,2.49,w+.08,.02,.07,brickArch,33)
 }

 B(0,-.0875,0,W+.08,6.015,.68,plinthCol,stone)
 B(-.995,3.0075,0,5.71,.175,.68,plinthCol,stone)
 B(3.395,3.0075,0,.91,.175,.68,plinthCol,stone)
 B(0,-.095,.68,W+.11,6.03,.04,plinthCap,cornice)
 B(-1.0025,3.015,.68,5.725,.19,.04,plinthCap,cornice)
 B(3.4025,3.015,.68,.925,.19,.04,plinthCap,cornice)
 B(2.40,3.06,0,1.18,.28,.08,plinthCap,stone)

 B(0,0,.72,W-.24,D-.24,2.46,0x2a2e32,wall)
 B(-2.6175,2.995,.72,2.385,.12,2.46,brickCol,33)
 B(-.80,2.995,.72,1.25,.12,.27,brickCol,33)
 B(-.80,2.995,2.49,1.25,.12,.69,brickCol,33)
 B(.8425,2.995,.72,2.035,.12,2.46,brickCol,33)
 B(2.40,2.995,2.46,1.08,.12,.72,brickCol,33)
 B(3.375,2.995,.72,.87,.12,2.46,brickCol,33)
 B(-2.94,-2.995,.72,1.74,.12,2.46,brickCol,33)
 B(0,-2.995,.72,2.06,.12,2.46,brickCol,33)
 B(2.94,-2.995,.72,1.74,.12,2.46,brickCol,33)
 for(let s of duo){
  B(s*1.55,-2.995,.72,1.04,.12,.27,brickCol,33)
  B(s*1.55,-2.995,2.49,1.04,.12,.69,brickCol,33)
 }
 B(3.75,-2.1725,.72,.12,1.525,2.46,brickCol,33)
 B(3.75,1.2225,.72,.12,3.425,2.46,brickCol,33)
 B(3.75,-.95,.72,.12,.92,.27,brickCol,33)
 B(3.75,-.95,2.49,.12,.92,.69,brickCol,33)
 B(-3.75,-1.6975,.72,.12,2.475,2.46,brickCol,33)
 B(-3.75,1.6975,.72,.12,2.475,2.46,brickCol,33)
 B(-3.75,0,.72,.12,.92,.27,brickCol,33)
 B(-3.75,0,2.49,.12,.92,.69,brickCol,33)

 for(let s of duo)B(2.40+s*.505,2.985,.08,.07,.09,2.18,doorFrame)
 B(2.40,2.985,2.19,1.08,.09,.07,doorFrame)
 B(2.40,2.965,.08,.94,.04,2.11,doorLeaf)
 B(2.40,2.993,.22,.66,.016,.74,doorPanel)
 B(2.40,2.993,1.10,.66,.016,.90,doorPanel)
 B(2.03,3.012,1.02,.045,.05,.16,0xc8c0a9)
 // 门洞上方略凹浅拱券砖（退于南墙外皮约0.035m）
 B(2.40,2.955,2.26,1.08,.03,.20,0x676057,33)
 for(let s of duo){
  B(2.40+s*.43,2.995,2.26,.22,.05,.12,brickArch,33)
  B(2.40+s*.43,2.995,2.38,.22,.05,.08,brickCol,33)
  B(2.40+s*.22,2.995,2.31,.20,.05,.12,brickArch,33)
 }
 B(2.40,3.00,2.34,.24,.06,.12,brickKey,33)

 at(-.80,hd,0,()=>grilleWin(1.25,4,.34,true))
 at(hw,-.95,H,()=>grilleWin(.92,3,.28,true))
 at(-hw,0,-H,()=>grilleWin(.92,3,.22,false))
 at(-1.55,-hd,PI,()=>grilleWin(1.04,3,.24,false))
 at(1.55,-hd,PI,()=>grilleWin(1.04,3,.30,false))
 at(hw,1.40,H,()=>{
  B(0,.02,1.24,1.32,.04,.94,boardRim,cornice)
  B(0,.046,1.28,1.24,.016,.86,boardWhite,cornice)
  B(0,.065,2.18,1.38,.13,.032,0x787d81,cornice)
 })

 B(0,0,3.18,W+.08,D+.08,.13,woodEave,cornice)
 B(0,0,3.31,W+.24,D+.24,.05,woodCove,cornice)
 B(0,0,3.36,9.54,8.02,.08,soffitCol,cornice)
 for(let s of duo){
  B(0,s*4.04,3.31,9.66,.06,.15,woodEave,cornice)
  B(s*4.80,0,3.31,.06,8.02,.15,woodEave,cornice)
 }

 // 檐口带沟槽瓦当边条（南北向瓦沟用0，东西向转1）
 for(let s of duo){
  B(0,s*4.08,3.43,9.70,.02,.08,tileDrip,pantile,0)
  B(s*4.84,0,3.43,.02,8.14,.08,tileDrip,pantile,1)
 }
 const nLow=5,dy=.136
 for(let i=0;i<nLow;i++){
  let t0=i/nLow,t1=(i+1)/nLow
  let rx0=lerp(4.83,1.82,t0),rx1=lerp(4.83,1.82,t1)
  let rz0=lerp(4.07,2.115,t0),rz1=lerp(4.07,2.115,t1)
  let yi=3.46+i*dy,c=tint(tileCol,.95+i*.02)
  let zIn=rz1-.05,xIn=rx1-.05
  for(let s of duo){
   B(0,s*(rz0+zIn)*.5,yi,rx0*2,rz0-zIn,dy,c,pantile,0)
   B(s*(rx0+xIn)*.5,0,yi,rx0-xIn,zIn*2,dy,tint(c,.97),pantile,1)
  }
 }
 // 屋顶内腔封板，避免斜视漏缝
 B(0,0,3.854,3.56,4.14,.283,0x373b40,wall)
 const nUp=5
 for(let j=0;j<nUp;j++){
  let t0=j/nUp,t1=(j+1)/nUp
  let rz0=lerp(2.115,.16,t0),rz1=lerp(2.115,.16,t1)
  let yj=4.14+j*dy,zIn=rz1-.05,c=tint(tileCol,1.05+j*.016)
  for(let s of duo)B(0,s*(rz0+zIn)*.5,yj,3.84,rz0-zIn,dy,c,pantile,0)
  // 东西端退凹短白色山花（x=±1.75）
  B(0,0,yj,3.50,zIn*2,dy,gableWhite,stone)
 }
 // 山花底边细压线
 for(let s of duo)B(s*1.76,0,4.14,.04,3.44,.045,gableTrim,cornice)

 B(0,0,4.80,3.66,.28,.08,0x464b51,roof)
 B(0,0,4.88,3.65,.18,.07,ridgeCol,roof)
 for(let s of duo){
  B(s*1.855,0,4.89,.14,.20,.08,ridgeCol,roof)
  B(s*1.945,0,4.91,.10,.16,.075,tint(ridgeCol,1.08),roof)
 }
 for(let s of duo)for(let t of duo){
  let u0=s*1.86,v0=t*2.11,y0=4.15
  let u1=s*4.82,v1=t*4.06,y1=3.58
  let ang=atan2(v0-v1,u1-u0),segL=hypot(u1-u0,v1-v0)/3+.04
  for(let k=0;k<3;k++){
   let m=(k+.5)/3
   B(lerp(u0,u1,m),lerp(v0,v1,m),lerp(y0,y1,m)-.04,segL,.16,.11,ridgeCol,roof,0,ang)
  }
  B(s*4.86,t*4.095,3.54,.14,.13,.12,tint(ridgeCol,1.08),roof,0,ang)
 }
}

// The southern group of cedars is visible above the eaves from the east.
// Low, lean-to blue roofs shelter the cycles on each side of the main walk.
function zhiYuanGreen(){
 const oldSeed=seed
 reserve(-69.04,-278.178,43.155,22.124)
 reserve(-92,-300.822,8.118,21.372)
 rect(-63.886,-275.45,6.095,13.797,'#c6baa6',0,.39)
 rect(-81.62,-281.22,32.691,3.386,'#c5b9ab',0,.613)
 rect(-92.758,-302.25,9.568,2.509,'#d5cebd',0,.44)
 rect(-64,-316.329,7.443,11.691,'#c6c3b6',0,.55)
 for(let [x,z,u] of [[-78.461,-285.532,13.23],[-54.847,-286.63,9.246]]){
  const w=u+.646
  reserve(x,z,w+.787,4.592)
  rect(x,z,w+.535,3.767,'#b9b5aa',0,.36)
  for(let t of [-1,0,1]){
   B(x+t*u*.478,z-.61,0,.122,.135,3.36,0x5c6061)
   B(x+t*u*.478,z-.61,0,.229,.265,.261,0x8d8880,stone)
   overheadBar(x+t*u*.478,z-.616,2.388,x+t*u*.478,z+1.414,3.581,.087,0x575958)
   B(x+t*u*.478,z+.241,3.304,.094,3.446,.123,0x676664)
  }
  for(let n=-1;n<=1;n++){
   B(x,z+n*1.144,3.467+n*.148,w,1.212,.179,tint(0x526680,1+n*.071),roof)
   B(x,z+.581+n*1.144,3.423+n*.148,w+.067,.077,.194,0x3c5270,cornice)
  }
  for(let j=0;j<4;j++){
   const c=[0x604842,0x3f4747,0x568594,0x827565][j]
   parkedCycle(x+(j-1.63)*1.389,z+.635+(j%2)*.106,1.527-.35*(j%3),c,j===2)
  }
 }
 for(let [x,z,h,v] of [
  [-88.582,-275.173,18.026,.216],[-82.37,-274.862,17.71,.316],[-76.34,-275.278,19.613,.381],
  [-71.054,-275.253,22.143,.162],[-68.572,-271.553,19.62,.243],[-69.667,-284.637,18.56,.329],
  [-58.723,-273.15,18.763,.34],[-53.74,-275.924,18.938,.22],[-50.665,-274.382,17.732,.329],
  [-50.643,-282.715,17.112,.173],[-88.47,-283.214,16.264,.092],
  [-92.662,-309.417,15.124,.349],[-94.323,-294.746,17.111,.487]
 ]){
  treeCount++
  busy.push([x,z,1.624])
  const growth=crownRoot(x,z,2.414,.644);growth.russet=true
  cedarApproach(x,z,h,v,true)
  crownTips(growth)
 }
 for(let x of [-68.711,-59.334]){
  hedge(x,-289.833,x,-282.961,1.066,1.02,0x527835)
 }
 for(let x of [-73.39,-55.803]){
  const z=-289.092
  B(x,z,.036,.247,.25,5.087,0x5a4533)
  for(let j=0;j<8;j++){
   const a=j*PI*.25,y=5.16+(j%3)*.316
   overheadBar(x,z,4.922,x+1.275*sin(a),z+1.275*cos(a),y,.251,0x546837)
   B(x+1.169*sin(a),z+1.169*cos(a),y-.421,.541,.911,.694,0xb6cb97,leaf,.19,a)
  }
 }
 // Two small broadleaf trees flank the steps, lower than the tall cedars.
 for(let [x,z,s] of [[-67.861,-245.215,-1],[-58.018,-245.724,1]]){
  const growth=crownRoot(x,z,2.081,.553)
  B(x,z,0,.334,.346,2.116,0x6b5743)
  overheadBar(x,z,1.965,x+s*.86,z-.677,7.186,.283,0x674a35)
  overheadBar(x+.374*s,z-.235,4.063,x+2.156*s,z+.106,6.682,.214,0x654937)
  overheadBar(x+.493*s,z-.15,4.572,x-s*.94,z-1.066,6.581,.17,0x584a3a)
  for(let [dx,dz,y,b,t] of [[1.374,.577,5.461,1.884,.55],[.837,-.368,6.671,4.253,.399],[.883,-.298,7.616,3.216,.227],[-.862,-1.145,6.191,2.346,.314],[2.156,.106,6.013,2.865,.246],[.593,.638,8.655,1.986,.781]])
   B(x+s*dx,z+dz,y,b,b*.82,1.339,t>.3?0xd4e2c8:0xbdd2b1,leaf,t)
  treeCount++
  crownTips(growth)
 }
 // The east-side line of cycles continues south, grouped away from the door.
 for(let i=0;i<2;i++){
  at(-33.757+i*.246,-220.437+i*1.047,-.182+i*.183,()=>{
   hyTrailBike(i?0xe6e7df:0x54565a)
   soft(0,0,2.05,.39,0,.94)
  })
 }
 seed=oldSeed
}

// 本13和本14之间，山墙朝清荫路的小门房。临路留出转向和走到窗下的空间。
function fangtaSideLane(){
 const lime=0xe7e1d2,iron=0x485254
 const state=seed
 reserve(-134.24,-399.7,4.25,57.1)
 for(let z of [-421,-401,-378]){
  rect(-134.132,z,6.274,3.541,'#c5bba8',0,.513)
  rect(-136.287,z+1.938,1.29,.219,'#8c8c7f')
  for(let s of duo)for(let j=0;j<3;j++)rect(-133.2-j*.66,z+s*1.482,.241,.126,'#a9a197')
 }
 rect(-139.331,-388.128,8.858,3.039,'#c8bcaa',0,.49)
 own('b14',()=>{
  at(-138.038,-391.826,H,()=>{
   const w=3.112,d=6.138
   cover(0,0,w+.098,d+.11)
   B(0,0,0,w+.11,d+.074,.339,0xaba091,stone)
   B(0,0,.334,w,d,2.732,lime)
   for(let j=0;j<5;j++){
    let a=w*(1-j/5),y=3.054+j*.193
    B(0,0,y,a,d-.004*(j+1),.201,lime)
    for(let s of duo)B(s*a/2,0,y+.122,.521,d+.536,.232,0x514d48,pantile,1)
   }
   B(0,0,4.092,.482,6.772,.186,0x435749,roof)
   B(.413,3.105,.032,1.124,.177,2.203,0xb8b2a3)
   B(.413,3.176,.071,.957,.084,2.087,0x4b3228)
   B(.413,3.229,.084,.052,.036,2.06,0x795743)
   B(.193,3.262,1.088,.128,.058,.066,0xd5bd8c)
   for(let j of [-1.7,.392])B(-1.578,j,1.056,.137,1.341,1.122,0x374545,51,-.19)
  })
  at(-135.221,-394.51,H,()=>{
   for(let side of duo){
    B(side*.862,0,0,.306,.328,2.383,lime)
    B(side*.862,0,2.354,.39,.441,.107,0xd9d0b9,stone)
   }
   B(0,0,2.172,1.632,.21,.158,iron)
   for(let k=-3;k<=3;k++)B(k*.176,.032,.143,.044,.059,2.048,iron)
   B(0,.068,.136,1.381,.08,.448,0x515b58)
   B(0,.081,1.23,1.465,.078,.075,iron)
   B(0,.124,1.389,.971,.095,.542,0x75948e)
   for(let t=0;t<2;t++)B(-.068,.18,1.79-.102*t,.52+.113*t,.033,.042,lime)
  })
  B(-133.864,-396.124,0,.386,.82,1.838,0x316957)
  B(-133.854,-396.124,1.822,.529,.898,.116,0x426859)
  B(-133.649,-396.124,1.219,.082,.539,.422,0x688f75)
 })
 westGardenCompound()
 seed=state
}

// 方塔食堂西北，街景里的小区绿地在学校对面。只取与外廊相望的一小段。
function new5Edge(){
 const before=seed
 reserve(-157.971,-473.681,44.804,11.115)
 rect(-158.117,-469.606,43.471,2.964,'#bdae94',0,.611)
 for(let x of [-177.541,-170.41,-158,-152.558,-146,-139.031]){
  rect(x,-474.124,x===-158?3.989:2.067,10.291,'#c5b69d',0,.503)
 }
 for(let [x,z,span] of [[-174,-474.788,3.09],[-163.726,-473.594,5.289],[-143.341,-474.383,1.976]]){
  hedge(x-span*.5,z,x+span*.5,z,1.12,1.041,0x628743)
  hedge(x-span*.5,z+1.459,x+span*.5,z+1.459,1.083,.823,0x77a14b)
 }
 for(let [x,z,h,c] of [[-174.25,-475.19,9.64,.161],[-164.521,-473.19,9.68,.32],[-143.38,-474.247,10.319,.189],[-136.77,-475.29,8.413,.41]])tree(x,z,h,c,{trunk:.717,crown:.76})
 for(let x of [-173.44,-163.945]){
  for(let s of duo)B(x+s*.941,-476.421,0,.335,.938,.614,0xa7a395,stone)
  B(x,-476.421,.599,3.197,1.094,.275,0xccb99e,stone)
 }
 // 绿地里的小型双人漫步机和扭腰盘。
 at(-149.283,-474.897,0,()=>{
  rect(-149.283,-474.897,4.911,4.84,'#777373',0,.436)
  const steel=0xcdbc9d,red=0xa45132
  for(let q of [-1,0,1]){
   B(q*1.76,0,.005,.206,.207,1.967,steel)
   B(q*1.76,0,0,.341,.368,.201,red)
   B(q*1.76,0,1.91,.261,.262,.107,red)
  }
  B(0,0,1.628,3.711,.149,.143,0xe8e1ca)
  for(let j of [-1,1])for(let s of [-1,1]){
   let x=j*.88+s*.449
   B(x,0,.288,.087,.131,.938,steel);B(x,.042,.19,.446,.721,.125,0x853f31)
  }
  B(0,-1.658,0,.227,.232,1.584,steel)
  B(0,-1.658,1.526,2.423,.194,.149,0x984832)
  for(let s of duo){
   B(s*.886,-1.641,0,.504,.504,.21,steel)
   B(s*.886,-1.641,.196,.951,.957,.133,0xaa8764,cornice)
  }
 })
 seed=before
}

// 院墙的实体基座负责挡人，透空部分在远处只保留上下横梁。
function gardenRail(x,z,u,v,h=2.41,style='iron'){
 const l=hypot(u-x,v-z),n=max(1,round(l/3.954)),a=atan2(z-v,u-x)
 const metal=style==='iron'||style==='dorm',redBase=style==='iron'
 const c=redBase?0x674a3d:style==='grey'?0x998e80:0xa59a88
 const col=style==='dorm'?0x465650:0x282e2a,plinth=style==='dorm'?.686:redBase?.473:.531
 at((x+u)/2,(z+v)/2,a,()=>{
  soft(0,0,l+.06,.689,0,.467)
  B(0,0,0,l,.397,plinth,c,redBase?fired:stone)
  if(!metal){
   B(0,0,plinth,l,.343,h-plinth,style==='grey'?0xb4ab99:0xe4dfcc,style==='grey'?33:0)
   B(0,0,h-.041,l+.04,.423,.138,0xc2b9ab,6)
   B(0,0,h+.095,l+.09,.557,.128,0x716b63,pantile)
   B(0,0,h+.218,l+.134,.286,.105,0x625f5c,pantile)
  }else{
   B(0,0,plinth-.045,l,.456,.101,redBase?0x9b4936:0xb6ae9d,6)
   B(0,0,plinth+.086,l,.062,h-plinth-.144,col,52,redBase?1:0)
   for(let y of [plinth+.14,h-.296,h-.088])B(0,0,y,l,.134,.078,col)
  }
  for(let j=0;j<=n;j++){
   let lx=l*(j/n-.5),p=metal?(redBase?.132:.306):.449
   if(redBase){
    B(lx,0,.406,.118,.15,h-.342,0x262d28)
    B(lx,0,h+.034,.173,.192,.083,0x353934,6)
    continue
   }
   B(lx,0,.03,p+.028,.514,plinth+.159,0x93897d,stone)
   B(lx,0,plinth+.082,p,.478,h-plinth+.058,metal?0xc9c2b2:0xd8d1bf,metal?stone:0)
   B(lx,0,h+.113,p+.118,.623,.132,0xb2a897,6)
   B(lx,0,h+.243,p+.032,.52,.086,0x80796e,6)
  }
 })
}
// The dormitory gates fold against the inside of the fence. The wider
// forecourt at the kindergarten allows an inward swing.
function gardenGate(x,z,a,span,h,col,white=false,arc=true){
 const pier=white?.608:.514,body=white?0xeee9da:0xc9bfa9
 at(x,z,a,()=>{
  for(let s of duo){
   let cx=s*(span+pier)*.5
   B(cx,0,0,pier+.074,.829,.574,0x7b7972,stone)
   B(cx,0,.565,pier,.731,h-.364,body,white?0:stone)
   B(cx,0,h+.116,pier+.067,.872,.173,body,6)
   B(cx,0,h+.281,pier+.234,.942,.133,white?0xe2e1d4:0x8e8b80,6)
   B(cx,0,h+.412,pier+.104,.813,.112,white?0xf3efe1:0xa69b8e,6)
   at(span*.5*s,white?-.094:-.444,-s*(white?1.436:3.007),()=>{
    let L=span*.5-.033,w=L*.5
    for(let e of [.044,L-.061])B(-e*s,0,.115,.103,.127,h-.169,col)
    for(let y of [.138,.787,h-.435])B(-w*s,0,y,L,.099,.088,col)
    B(-w*s,0,.201,L-.163,.056,.491,col)
    let n=round(L/.211)
    for(let j=1;j<n;j++){
     let p=j/n,cap=h-(arc?.313*(1-p)*(1-p):.007)
     B(-p*L*s,0,.702,.042,.061,cap-.668,col)
     B(-p*L*s,0,cap-.08,.084,.087,.13,col)
    }
    for(let j=0;j<4;j++){
     let p=(j+.5)/4
     B(-p*L*s,0,h-.172-(arc?.31*(1-p)*(1-p):.015),L/4+.024,.112,.121,col)
    }
    for(let y of [.397,h-.537])B(-.06*s,0,y,.162,.184,.236,0x585947,6)
    B(-(L-.211)*s,.058,1.117,.061,.104,.367,0x96805f,6)
   })
   soft(cx,0,pier+.48,1.246,0,.761)
  }
 })
}

// 苏大幼儿园室外种植地：木桩种植床、起伏轮胎拱、便道小黄书屋与靠墙长椅
function kinderBeds(){
 // 1. 沿x轴排列的4只起伏黑色轮胎半圆拱（台阶状圆弧，露出地面均高约0.69）
 const tires=[
  [-4.60,1.05,.48,.29,.16],
  [-3.58,1.08,.50,.30,.22],
  [-2.58,1.04,.47,.28,.19],
  [-1.58,1.07,.50,.30,.23]
 ]
 for(let t=0;t<tires.length;t++){
  const [tx,tz,R,r,cy]=tires[t],ih=cy+r,dy=ih/5,ch=(R-r)*.5
  // 拱洞两侧分5层水平像素台阶，严防重叠闪面
  for(let j=0;j<5;j++){
   const y0=j*dy,ym=y0+dy*.5
   const xo=Math.sqrt(Math.max(.001,R*R-(ym-cy)*(ym-cy)))
   const xi=Math.sqrt(Math.max(.0004,r*r-(ym-cy)*(ym-cy)))
   const d=j%2?.265:.285,c=j%2?0x2b3036:0x22262b
   for(let s of duo)B(tx+s*(xo+xi)*.5,tz,y0,xo-xi,d,dy,c)
  }
  // 拱顶2层台阶闭合圆弧
  for(let k=0;k<2;k++){
   const y0=ih+k*ch,ym=y0+ch*.5
   const xo=Math.sqrt(Math.max(.01,R*R-(ym-cy)*(ym-cy)))
   B(tx,tz,y0,xo*2,k?.265:.285,ch,k?0x22262b:0x2a2f35)
  }
 }

 // 2. 三丛低矮圆木桩长方种植床（苗圃高0.23-0.35）与深色土壤小绿苗
 // 与轮胎拱间距>2.04，与后缘设施间距>2.03
 const beds=[
  // [cx,cz,土壤宽,土壤深,x向桩数,z向桩数,桩基高,土高,土块,绿苗]
  [1.88,1.94,1.60,.92,9,4,.28,.20,
   [[-.34,.14,.64,.32,.025,0x493526],[.32,-.15,.62,.30,.022,0x322319]],
   [[-.42,.16,.225,.42,1],[.06,.18,.20,-.35,0],[.38,-.14,.222,.28,0]]
  ],
  [1.88,.44,1.60,.82,9,4,.23,.16,
   [[-.36,-.12,.62,.28,.024,0x473324],[.34,.13,.60,.26,.020,0x34241a]],
   [[-.40,-.12,.184,-.38,0],[-.06,.16,.16,.48,0],[.38,.14,.180,-.24,0]]
  ],
  [4.38,1.22,1.14,1.84,7,9,.31,.22,
   [[-.14,-.42,.50,.66,.026,0x493526],[.16,.42,.48,.64,.022,0x322319]],
   [[-.16,-.54,.246,.32,0],[.22,-.16,.22,-.45,0],[-.20,.22,.22,.26,1],[.18,.52,.242,-.32,0]]
  ]
 ]
 const stakeCols=[0x563723,0x4b2f1d,0x613f28]
 const leafCols=[0x68ae3c,0x78c046,0x5a9e35]
 for(let b=0;b<beds.length;b++){
  const [bx,bz,sw,sd,nx,nz,baseH,soilH,clods,sprouts]=beds[b]
  const st=.10,gap=.015,fullW=sw+2*(gap+st),px=fullW/nx,wk=px-.024
  const innerD=sd-.02,pz=innerD/nz,dk=pz-.024
  // 前后两排圆木桩围挡
  for(let s of duo){
   const rz=bz+s*(sd*.5+gap+st*.5)
   for(let i=0;i<nx;i++){
    const sx=bx+(i+.5-nx*.5)*px
    const sh=baseH+((i*5+b*3+(s>0?1:0))%3)*.018
    B(sx,rz,0,wk,st,sh,stakeCols[(i+b+(s>0?1:0))%3])
   }
  }
  // 左右两排圆木桩围挡（严格收于前后排之间，不重叠）
  for(let s of duo){
   const rx=bx+s*(sw*.5+gap+st*.5)
   for(let i=0;i<nz;i++){
    const sz=bz+(i+.5-nz*.5)*pz
    const sh=baseH+((i*7+b*2+(s>0?2:0))%3)*.018
    B(rx,sz,0,st,dk,sh,stakeCols[(i*2+b+(s>0?0:2))%3])
   }
  }
  // 深色耕作土壤与表面起伏土块
  B(bx,bz,0,sw,sd,soilH,0x3b2a1e)
  for(let k=0;k<clods.length;k++){
   const [cx,cz,cw,cd,ch,cc]=clods[k]
   B(bx+cx,bz+cz,soilH,cw,cd,ch,cc)
  }
  // 几株小绿苗（幼茎+展开叶片）
  for(let k=0;k<sprouts.length;k++){
   const [gx,gz,gy,ang,big]=sprouts[k]
   B(bx+gx,bz+gz,gy,.038,.038,.075,0x4c8831,2)
   B(bx+gx,bz+gz,gy+.075,.15,.068,.042,leafCols[(k+b)%3],2,0,ang)
   if(big)B(bx+gx,bz+gz,gy+.117,.08,.075,.038,0x86cc50,2,0,-ang)
  }
 }

 // 3. 后缘便道小黄书屋（总高1.27，朝向+z）
 at(-1.65,-2.46,0,()=>{
  // 黄色立柱与底座托架
  B(0,0,0,.20,.20,.04,0xc8951c)
  B(0,0,.04,.13,.13,.40,0xe3ae24)
  for(let s of duo)B(s*.12,0,.35,.10,.11,.09,0xd19c1c)
  // 出挑底板与主体墙板
  B(0,0,.44,.72,.56,.05,0xebc034,6)
  B(0,-.19,.49,.64,.08,.44,0xe6b528)
  for(let s of duo)B(s*.28,.03,.49,.08,.36,.44,0xf0c132)
  // 内部隔板与彩色小图书
  B(0,.01,.68,.47,.30,.03,0xdba822)
  B(-.15,0,.49,.10,.18,.15,0xd44d3e)
  B(-.01,0,.49,.10,.18,.17,0x3b7ab5)
  B(.14,0,.49,.11,.18,.14,0x559c4a)
  B(-.10,0,.71,.12,.18,.15,0xf2ece0)
  B(.09,0,.71,.11,.18,.13,0xd96e2b)
  // 退凹玻璃窗、白色门框与侧面白色小画卡
  B(0,.185,.535,.46,.018,.06,0x93b9c5,3,.25)
  B(0,.228,.49,.58,.034,.045,0xf4f1e6)
  B(0,.228,.885,.58,.034,.045,0xf4f1e6)
  for(let s of duo)B(s*.265,.228,.535,.05,.034,.35,0xf4f1e6)
  for(let s of duo)B(s*.332,.03,.62,.018,.20,.18,0xf5f0e2)
  // 黄色三角山墙芯与白色台阶坡屋顶（顶高1.27，可积雪）
  B(0,-.01,.93,.58,.42,.06,0xebc034)
  B(0,-.01,.99,.40,.42,.08,0xebc034)
  B(0,-.01,1.07,.20,.42,.08,0xebc034)
  for(let s of duo){
   B(s*.37,0,.93,.14,.66,.06,0xebe7dc,5)
   B(s*.285,0,.99,.15,.66,.08,0xf2efe5,5)
   B(s*.185,0,1.07,.15,.66,.08,0xebe7dc,5)
  }
  B(0,0,1.15,.34,.66,.07,0xf5f2e9,5)
  B(0,0,1.22,.14,.68,.05,0xfaf8f2,5)
 })

 // 4. 后缘靠墙棕色木长椅（幼儿园小尺度，座高0.52，朝向+z）
 at(.55,-2.48,0,()=>{
  // 四条木腿、侧撑与横档
  for(let s of duo){
   B(s*.62,.18,0,.08,.08,.465,0x523420)
   B(s*.62,-.21,0,.08,.08,.88,0x4d301d)
   B(s*.62,-.015,.16,.055,.30,.06,0x5a3924)
   B(s*.62,-.015,.40,.065,.30,.065,0x5a3924)
  }
  B(0,.18,.40,1.15,.055,.06,0x583823)
  B(0,-.21,.20,1.15,.055,.055,0x4c2f1d)
  // 三条木座板（顶面严格为0.52）
  B(0,.19,.465,1.56,.125,.055,0x7a4f31,6)
  B(0,.045,.465,1.56,.125,.055,0x6f462b,6)
  B(0,-.095,.465,1.56,.115,.055,0x674128,6)
  // 靠背木条与微拱起顶部轮廓
  B(0,-.145,.59,1.54,.045,.12,0x6a4329)
  B(0,-.145,.73,1.54,.045,.12,0x754b2e)
  B(0,-.145,.87,1.48,.045,.05,0x6c452a,6)
  B(0,-.145,.92,1.06,.045,.035,0x784d30,6)
  B(0,-.145,.955,.58,.045,.03,0x7f5234,6)
 })
}

// 方塔在东，食堂在北。蓝色场地往北是门卫小屋，原祠堂的接待门在南。
function kinderBoundary(){
 const lime=0xf1eddf,steel=0x222c29,edge=0x5f605d,stoneBase=0x777779
 const rail=gardenRail
 // 校内全景中，靠路的矮墙托着黑铁栏，外墙上的雨水管从挑檐接下来。
 rail(-125.562,-427.331,-125.562,-379.131,2.291,'iron')
 for(let z of [-427.324,-418.475,-407.31,-402.922,-381.612,-379.138]){
  B(-125.556,z,0,.496,.514,.497,0x745749,stone)
  B(-125.556,z,.483,.456,.432,1.951,lime)
  B(-125.556,z,2.398,.585,.577,.159,0xa3a29a,6)
  B(-125.556,z,2.55,.518,.512,.099,0x6d716c,pantile)
 }
 for(let z of [-402.34,-394.926,-385.04,-382.142]){
  B(-124.859,z,.158,.14,.131,9.832,0xe3e3dd)
  B(-124.879,z,9.919,.286,.173,.272,0xc2c8c2,6)
  for(let y of [1.743,4.455,8.001])B(-124.873,z,y,.164,.206,.069,0x8e928a)
 }
 B(-124.769,-392.17,.136,.144,20.674,.55,0x5e5f5d,stone)
 B(-124.806,-392.17,.658,.198,20.609,.132,0xb54e3e,6)
 // 南、东两边灰瓦粉墙。北侧的小门与圆场同轴。
 wuLimeWall(-114.541,-379.109,21.982,2.685)
 wuLimeWall(-91.397,-379.109,17.266,2.692)
 wuLimeWall(-82.619,-403.277,48.541,2.689,H)
 wuLimeWall(-118.26,-427.338,14.75,2.493)
 kinderLodge()
 kinderExterior()
 wuLimeWall(-84.776,-427.338,4.421,2.492)
 for(let [x,z] of [[-82.624,-379.138],[-82.62,-427.359]]){
  B(x,z,0,.641,.636,2.783,lime)
  B(x,z,2.715,.795,.79,.182,edge,6)
  B(x,z,2.895,.598,.617,.208,0x4a4746,pantile)
 }
 gardenGate(-89.643,-427.363,PI,4.543,2.433,steel,true)
 // The white gate lodge has its window towards the play court. The short
 // front wall returns under a shallow hipped roof, with a sheltered threshold.
 at(-94.895,-423.84,0,()=>{
  cover(0,0,4.074,6.293)
  B(0,0,0,4.221,6.31,.391,stoneBase,stone)
  B(0,0,.379,4.091,6.173,2.904,lime)
  at(0,3.087,0,()=>{
   B(-.238,.035,1.073,2.851,.176,1.772,0x354446,51,.628)
   B(-.238,.136,.924,3.039,.363,.154,0xb8b5a9,6)
   B(-.238,.107,1.051,.104,.164,1.819,0xe2e2d8)
  })
  at(2.031,-.286,H,()=>{
   B(1.063,.052,.093,1.122,.23,2.558,0x5b605b)
   B(1.063,.141,1.267,.939,.122,1.235,0x34444c,51,.754)
   B(1.063,.244,.034,1.383,.565,.123,0xb3b0a2,stone)
   B(-1.137,.087,1.024,2.34,.18,1.676,0x465756,51,.18)
   B(-1.137,.146,.948,2.538,.347,.146,0xb3b2ac,6)
   B(.077,.588,2.816,5.522,1.338,.153,0xaecee0,6)
   for(let k=0;k<5;k++)B(-1.961+k,0.267,2.952,.128,.545,.128,0x798184)
  })
  B(0,0,3.233,4.561,6.616,.18,0x797871,6)
  for(let j=0;j<6;j++)B(0,0,3.412+j*.192,4.968-j*.767,7.082-j*.687,.207,0x736b61,pantile)
  B(0,0,4.629,.491,3.656,.191,0x55514e,5)
  for(let j=0;j<4;j++){
   let x=-1.29+j*.784
   B(x,3.191,1.938,.647,.074,.51,j%2?0x998457:0x8a6b4b,6)
   B(x,3.242,2.222,.356,.043,.051,0xd7cc9b)
   B(x,3.242,2.089,.511,.043,.03,0xd7cc9b)
  }
 })
 // 灰色石板通向门房，两侧树下留种植地。
 rect(-89.446,-421.84,5.849,14.414,'#bcb9ae',0,.242)
 // 幼儿园入口减速带升级为高清3D黄黑实体减速带（替代旧2D条纹）
 speedBump(-89.582,-421.76,4.924,0)
 rect(-99.78,-411.43,14.12,7.018,'#7a9254',0,.689)
 rect(-107.155,-409.919,6.676,10.977,'#8f9e5c',0,.716)
 for(let j=0;j<7;j++)rect(-105.88+.218*cos(j),-407.525-j*1.126,1.254,.816,'#ccc8b7',.087*sin(j),.069)
 at(-99.561,-411.39,0,kinderBeds)
 at(-108.225,-410.572,.145,kindergartenRopeNet)
 at(-112.624,-409.973,-.182,strawDesk)
 for(let j=0;j<8;j++)B(-92.363,-426.84+j*.745,.017,.224,.728,.141,j%2?0xe9b438:0x49484a,6)
 // 祠堂门前的木台、格扇和门边小路。
 rect(-101.801,-379.712,4.578,5.311,'#beb4a5',0,.288)
 for(let j=-2;j<=2;j++)B(-101.773+j*.571,-379.541,.018,.558,2.315,.113,0xaf8461,6)
 at(-101.771,-379.124,0,()=>{
  for(let s of duo){
   at(1.583*s,-.117,-s*1.41,()=>{
    for(let j=0;j<=8;j++)B(-s*(.028+j*.185),0,.132,.061,.086,3.494,steel)
    for(let y of [.132,1.239,3.122,3.54])B(-s*.773,0,y,1.554,.119,.104,steel)
    B(-s*.754,.022,.273,1.371,.081,.756,0x332826,40,.17)
   })
   B(s*1.948,0,0,.539,.599,3.819,lime)
   B(s*1.948,0,3.807,.739,.836,.116,0xd7cfbc,cornice)
   B(s*1.948,0,.027,.624,.693,.533,stoneBase,stone)
  }
  B(0,-.326,3.916,2.851,.44,1.023,0x896239,cornice)
  B(0,-.158,3.974,2.766,.182,.926,0x422524)
  lettering(0,.001,4.456,'苏州大学幼儿园',2.421,.418,0xe6b961,false,true,true)
  for(let s of duo){
   B(s*1.293,-.037,4.045,.033,.057,.79,0xb49461)
   B(0,-.041,4.44+s*.384,2.642,.057,.033,0xac824f)
   for(let v of duo)B(s*1.234,-.032,4.44+v*.329,.082,.056,.084,0xb29565)
  }
 })
 // 场地喷绘由校方活动照定位，教室外的花盆避开东向楼梯。
 for(let [x,z] of [[-110.153,-399.757],[-109.376,-397.245],[-115.156,-385.952],[-115.096,-388.53]]){
  B(x,z,.026,.845,.716,.527,0x9c5a42,fired)
  B(x,z,.495,.947,.792,.107,0xc48162,6)
  B(x,z,.597,.774,.655,.626,0x608041,2)
  B(x-.118,z,.937,.532,.428,.553,0x7a9c42,2)
 }
}

// 清荫路西院。三排宿舍共用外围，东面两条楼间巷各留门口，西侧不作为校园通路。
function westGardenCompound(){
 const old=seed,iron=0x364b43,edge=-132.853,rear=-170.622,north=-427.811,south=-365.396
 function kiosk(x,z,a,w){
  at(x,z,a,()=>{
   B(0,0,.831,w,.114,1.237,iron)
   B(0,.071,.936,w-.195,.073,1.014,0xcad4c4)
   for(let j=0;j<3;j++){
    let q=(j-1)*w*.309,t=j===2?.111:0
    B(q,.131,1.024,w*.259,.063,.843-t,[0xecebdc,0xe5e4d7,0xeae7d7][j])
    B(q,.174,1.717-t,w*.192,.035,.068,j===0?0xa74430:0x456777)
    for(let k=0;k<4;k++)B(q,.176,1.164+k*.112,w*(k%2?.151:.181),.031,.027,0x89908a)
   }
   for(let s of duo)B(s*(w*.5-.166),-.011,.045,.127,.199,1.329,iron)
   B(0,.016,2.037,w+.294,.529,.122,0x446456,6)
  })
 }
 function entrance(z,width){
  const a=z-width*.5-.239,b=z+width*.5+.239
  gardenGate(edge,z,H,width,2.417,iron)
  at(edge,z,H,()=>{
   for(let s of duo){
    let q=(width*.5+.249)*s
    B(q,.372,1.436,.379,.063,.491,0x577371,6)
    B(q,.431,1.694,.231,.069,.101,0xb3bab2,6)
    B(q,.438,1.513,.213,.064,.074,0x224544)
    B(q,0,2.902,.236,.264,.151,0x3d4944,6)
    B(q,0,3.041,.224,.256,.218,0xf5dbab,bulb,.34)
    B(q,0,3.252,.344,.364,.096,0x4c4a40,6)
   }
   // Flat threshold and a small linear drain on the street side.
   B(0,.029,.009,width+.044,.76,.068,0xb2aea1,stone)
   B(0,.642,.017,width-.312,.176,.044,0x686764)
   for(let j=-7;j<=7;j++)B(j*.253,.641,.042,.133,.137,.038,0x464b47)
  })
  return [a,b]
 }
 own('b13',()=>{
  gardenRail(rear,south,edge,south,2.352,'lime')
  gardenRail(rear,-387.98,rear,south,2.284,'grey')
  const [a,b]=entrance(-388,4.297)
  gardenRail(edge,b,edge,south,2.184,'dorm')
  gardenRail(edge,a,edge,-397.94,2.163,'dorm')
  // Small return wall between the gate lodge and the recessed green wicket.
  gardenRail(edge-.017,-390.482,-134.947,-390.482,1.978,'lime')
  rect(-137.243,-388.041,11.193,4.126,'#c5b9a6',0,.269)
  rect(-135.482,-377.009,3.925,23.766,'#c6bbab',0,.236)
  rect(-153.759,-368.693,28.774,3.418,'#c6b9a8',0,.711)
  rect(-149.812,-366.852,18.117,1.196,'#97a659',0,.221)
  for(let x of [-157.284,-152.342,-147.4,-142.458]){
   B(x,-367.08,.026,.347,.403,.285,0x978f80,stone)
   B(x,-367.08,.274,.117,.144,2.43,0x827f73)
   B(x,-367.08,2.667,.139,1.033,.127,0x817c72,6)
  }
  for(let j of duo)B(-149.87,-367.08+j*.37,2.712,15.158,.075,.071,0x898780)
  for(let [x,w,h,c] of [[-155.185,1.533,1.702,0xe4ddd2],[-153.782,.762,1.298,0x6989a5],[-149.466,1.979,1.512,0xb3c7bf],[-146.372,.916,1.03,0xb07869]]){
   B(x,-366.71,2.748-h,w,.086,h,c)
   B(x,-366.71,2.709,w+.031,.123,.106,tint(c,.841),6)
  }
  kiosk(-133.324,-381.924,-H,2.472)
  for(let i=0;i<3;i++)parkedCycle(-139.176-i*.945,-384.919,H+.181-i*.115,[0x938150,0x325466,0x56605c][i],i===2)
 })
 own('b14',()=>{
  gardenRail(rear,-410.24,rear,-388.341,2.276,'grey')
  const [a,b]=entrance(-410.25,4.287)
  gardenRail(edge,b,edge,-398.229,2.196,'dorm')
  gardenRail(edge,north,edge,a,2.219,'dorm')
  rect(-135.028,-400.767,3.856,17.913,'#c6bca9',0,.21)
  rect(-149.481,-392.329,4.025,5.396,'#cbbfa9',0,.471)
  rect(-149.104,-409.468,32.015,4.033,'#c1b5a3',0,.487)
  kiosk(-133.366,-404.644,-H,2.470)
  for(let j=0;j<4;j++)parkedCycle(-143.24-j*1.083,-393.941,-H+.122*j,[0x9f4f47,0x56645c,0xc59937,0x515963][j],j===1)
  // West-side sheds share narrow paving with the small service path.
  rect(-167.849,-397.663,5.156,57.102,'#c6bdaa',0,.458)
 })
 own('b15',()=>{
  gardenRail(rear,north,rear,-410.597,2.283,'grey')
  gardenRail(rear+.294,north,edge-.267,north,2.357,'lime')
  rect(-135.227,-418.453,4.697,15.924,'#c5bca9',0,.535)
  rect(-151.002,-413.077,3.635,4.84,'#cec0ad',0,.413)
  for(let i=0;i<3;i++)parkedCycle(-161.381+i,-413.183,H+i*.057,[0x445757,0x515365,0x88897e][i],i===0)
  B(-135.204,-427.135,.125,2.746,.443,.428,0xb7b5a3,stone)
  for(let x of [-136.16,-135.199,-134.168]){
   B(x,-427.109,.529,.682,.617,.49,0x765144,fired)
   B(x,-427.107,1.021,.744,.692,.579,0x5e883a,2)
  }
 })
 for(let [x,z] of [[-133.441,-416.316],[-133.646,-425.831],[-133.443,-398.412],[-133.502,-373.373]]){
  hedge(x,z-.753,x,z+.876,.941,1.061)
 }
 tree(-133.438,-416.538,10.337,.176,{crown:.795})
 tree(-133.646,-424.761,10.7,.163,{crown:.785})
 seed=old
}

function nurseryPath(){
 // Low wooden stakes separate the vegetable plots from the gate approach.
 for(let [x,z,a,n] of [[-95.926,-407.707,0,17],[-101.796,-407.774,0,19],[-93.516,-409.392,H,12],[-109.336,-413.556,0,12]]){
  at(x,z,a,()=>{
   B(0,0,.374,n*.286,.086,.104,0x967958,6)
   for(let j=0;j<n;j++){
    let h=.653+.127*sin(j*.476),q=.286*(j+.5-n/2)
    B(q,-.082,.01,.166,.104,h,0xb3956b,6)
    B(q,-.082,h,.118,.101,.063,0xbba077,6)
   }
  })
 }
 for(let j=0;j<9;j++){
  const a=j*.499,x=-105.364+.181*sin(a),z=-406.577-j*1.008
  B(x,z,.014,1.118+sin(j)*.134,.782,.047,j%3?0xaca694:0xc3bdb0,6,0,.092*cos(j))
  B(x+.853,z+.184,.011,.317,.216,.054,0xbfb3a3,6,0,a)
  B(x-.723,z+.179,.014,.199,.336,.046,0xa4a193,6,0,-a)
 }
 for(let [x,z] of [[-99.035,-406.92],[-104.66,-407.131],[-110.054,-407.29],[-94.031,-411.869],[-101.896,-414.556],[-94.586,-397.325],[-83.508,-390.126]]){
  for(let j=0;j<5;j++){
   let a=j*TAU/5,h=.25+.073*cos(a)
   overheadBar(x,z,.08,x+.344*cos(a),z+.355*sin(a),h+.146,.165,j%2?0x76a653:0x93b94c)
   B(x+.248*cos(a),z+.276*sin(a),h+.009,.197,.177,.168,0x739d41,2,0,a)
   if(j%3===0)B(x+.255*cos(a),z+.263*sin(a),h+.18,.124,.113,.094,j===3?0xd68431:0xe3b95a,6)
  }
 }
 // Narrow kerbs around the patch. Avoid painting over the paved circle.
 for(let [x,z,w,d] of [[-97.714,-407.592,8.234,.147],[-103.404,-407.558,2.687,.146],[-93.317,-411.504,.155,7.705],[-107.818,-406.494,3.486,.163]]){
  B(x,z,.003,w,d,.084,0xc0b7a7,6)
 }

}

// 幼儿园草地红褐裙边扁顶圆锥攀爬绳网（六边形，中心 0,0，底 0，总计 205 个方块）
function kindergartenRopeNet(){
 const sides=6,rad=1.806,rTop=.255,yTop=1.838,railG=.078,railY=.422-railG*.5
 const frameCol=0x5c3a30,frameDark=0x472c24,frameLit=0x70483c
 const ridgeRope=0x695043,ropeCol=0x7c6656,ropeRing=0x877160
 const nodeCols=[0x234cb3,0x1a9a84,0x1f76ad] // 靛蓝 / 青绿 / 蔚青三色交错节点
 const tiers=[.2,.4,.6,.8]
 const lerpVal=(a,b,t)=>a+(b-a)*t

 // 中央红褐立柱与扁顶锚固冠（顶高精确 1.974）
 B(0,0,0,.24,.24,.064,frameDark,stone)
 B(0,0,.064,.162,.162,.32,frameDark,cornice)
 B(0,0,.384,.126,.126,1.366,frameCol,cornice)
 B(0,0,1.75,.26,.26,.056,frameDark,cornice)
 B(0,0,1.806,.36,.36,.068,frameCol,cornice)
 B(0,0,1.874,.34,.34,.052,frameLit,roof,0,PI/4)
 B(0,0,1.926,.17,.17,.048,frameDark,roof)

 // 六边形外框、6 根短立柱（高 0.47）、12 根主放射绳、4 层同心横绳及下段加密绳网
 for(let i=0;i<sides;i++){
  const a0=(i+.5)*PI/3,a1=(i+1.5)*PI/3,midA=(i+1)*PI/3
  const s0=sin(a0),c0=cos(a0),s1=sin(a1),c1=cos(a1)
  const bx0=s0*rad,bz0=c0*rad,bx1=s1*rad,bz1=c1*rad
  const tx0=s0*rTop,tz0=c0*rTop,tx1=s1*rTop,tz1=c1*rTop

  // 顶部六角锚固耳与扁顶冠环
  B(tx0,tz0,1.8,.072,.072,.07,frameDark,cornice,0,a0)
  overheadBar(tx0,tz0,yTop,tx1,tz1,yTop,.054,frameCol)

  // 外围短立柱（底脚、柱身、套环、球顶，总高 0.470）
  B(bx0,bz0,0,.168,.168,.056,frameDark,stone,0,a0)
  B(bx0,bz0,.056,.106,.106,.28,frameCol,cornice,0,a0)
  B(bx0,bz0,.336,.138,.138,.092,frameDark,cornice,0,a0)
  B(bx0,bz0,.428,.118,.118,.026,frameLit,cornice,0,a0+PI/4)
  B(bx0,bz0,.454,.072,.072,.016,frameDark,roof,0,a0)

  // 沿外轮廓浅底横杆（顶高 0.422）及绳网绑扎卡扣
  overheadBar(bx0,bz0,railY,bx1,bz1,railY,railG,frameCol)
  for(let q=1;q<=3;q++){
   const u=q*.25
   B(lerpVal(bx0,bx1,u),lerpVal(bz0,bz1,u),.34,.068,.092,.086,frameDark,cornice,0,midA)
  }

  // 6 根角脊主绳 + 6 根面中放射绳（共 12 根自中顶向下放射）
  overheadBar(tx0,tz0,yTop,bx0,bz0,railY,.05,ridgeRope)
  overheadBar((tx0+tx1)*.5,(tz0+tz1)*.5,yTop,(bx0+bx1)*.5,(bz0+bz1)*.5,railY,.038,ropeCol)

  // 下半部宽面 2 根四分点加密斜绳（自第 2 层横绳连至外框）
  const rSub=lerpVal(rTop,rad,tiers[1]),ySub=lerpVal(yTop,railY,tiers[1])
  for(const u of [.25,.75]){
   overheadBar(
    lerpVal(s0*rSub,s1*rSub,u),lerpVal(c0*rSub,c1*rSub,u),ySub,
    lerpVal(bx0,bx1,u),lerpVal(bz0,bz1,u),railY,.03,ropeCol
   )
  }

  // 4 层同心六边形横向交织绳与靛蓝/青色醒目节点
  for(let lv=0;lv<tiers.length;lv++){
   const t=tiers[lv],rl=lerpVal(rTop,rad,t),yl=lerpVal(yTop,railY,t)
   const lx0=s0*rl,lz0=c0*rl,lx1=s1*rl,lz1=c1*rl
   overheadBar(lx0,lz0,yl,lx1,lz1,yl,.034,ropeRing)

   const cCol=nodeCols[(lv===0?i:i*4+lv)%3]
   const mCol=nodeCols[(lv===0?i+2:i*4+2+lv)%3]
   B(lx0,lz0,yl-.044,.088,.088,.088,cCol,cornice,0,a0)
   B((lx0+lx1)*.5,(lz0+lz1)*.5,yl-.039,.078,.078,.078,mCol,cornice,0,midA)

   if(lv>=1){
    for(const q of [1,3]){
     const u=q*.25,qCol=nodeCols[(i*4+q+lv)%3]
     B(lerpVal(lx0,lx1,u),lerpVal(lz0,lz1,u),yl-.035,.07,.07,.07,qCol,cornice,0,midA)
    }
   }
  }
 }
}

function westDormEdges(w,d,i){
 const gutter=0x98988e
 for(let s of duo)at(0,d*.5*s,s<0?PI:0,()=>{
  // Stone margins next to the facade, interrupted by the low kitchen doors.
  for(let t of duo){
   let gap=s>0&&i!==3?1.65:.04,width=w/2-gap
   let dx=t*(gap+width/2)
   B(dx,.452,.009,width,.904,.057,0xc0b7a6,stone)
   B(dx,.896,.014,width,.132,.092,gutter)
   B(dx,.256,.059,width,.184,.019,0x656b68)
  }
  for(let x of [-12.987,-5.487,5.513,12.901]){
   B(x,.282,.205,.161,.278,.164,0xa29e90,6)
   B(x,.482,.081,.464,.543,.046,0x757469)
   for(let j=-2;j<=2;j++)B(x+j*.081,.459,.124,.047,.412,.026,0x4e5652)
   for(let l of [1.61,4.16,7.33,10.625])B(x,.152,l,.162,.171,.074,0x8d8b83)
  }
  B(0,.241,13.159,w+.408,.221,.191,0xa99582,6)
  B(0,.351,13.238,w+.536,.113,.105,0x7e756f,6)
  for(let j=-2;j<=2;j++){
   let x=j*5.51+1.796
   if(!j&&s>0&&i!==3)continue
   for(let n=0;n<3;n++)B(x+.158*n,1.032,.022,.086,.074,.223-.036*n,0x6f8c43,2,0,n*.37)
  }
 })
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let t of duo)B(3.631*t,.38,.012,4.096,.765,.061,0xbeb39d,stone)
  for(let t of duo)B(3.629*t,.769,.013,4.107,.169,.067,gutter,6)
 })
}

// 研南与研北之间。沿球场一侧的西门有航拍和地面照片，东侧折廊按原图。
function graduateCourt(){
 const old=seed
 const x0=61.345,gateZ=-506.119
 const white=0xebe9dc,trim=0xaaa89d,grey=0x575653,tile=0x42484b
 reserve(80.701,-506.354,47.195,14.873)
 rect(79.908,-506.024,44.162,9.678,'#bdb5ab',0,.532)
 rect(61.983,gateZ,16.284,4.483,'#cbc1b0',0,.238)
 rect(105.991,gateZ,23.029,3.628,'#c7bca9',0,.263)
 // West entrance on the paved strip behind the lawns.
 jingwenCourtyardGate()
 gardenRail(x0,-508.64,x0,-511.663,2.467,'dorm')
 gardenRail(x0,-511.663,62.444,-511.663,2.462,'dorm')
 gardenRail(x0,-503.6,x0,-500.472,2.457,'dorm')
 // The wall turns back at the north end. A lamp beside the grass faces the court.
 for(let z of [-514.973,-517.094,-519.183,-521.226]){
  B(60.293,z,.021,.249,.245,.614,0x606560)
  B(60.293,z,.563,.266,.278,.123,0xd4b874,6)
 }
 rect(57.518,-505.022,5.833,39.872,'#c5bcac',0,.39)
 rect(46.743,-512.633,16.873,13.481,'#9ba764',0,.881)
 // The camera in the court looks through the curls onto a bright hedge and a smaller red hedge.
 // Keep the path running south to the vending machines, and a separate cut through to the lawns.
 rect(48.321,-507.386,9.824,13.088,'#929e63',0,.792)
 rect(53.487,-506.476,4.183,15.392,'#c1b9a6',0,.354)
 rect(47.92,-501.78,13.006,2.014,'#c0b59f',0,.427)
 rect(47.257,-495.21,13.85,8.068,'#91a75b',0,.733)
 rect(57.451,-509.721,5.588,29.361,'#c2baa9',0,.42)
 for(let [x,z,u,v,w,h,c] of [
  [51.32,-515.19,51.32,-503.71,.834,.537,0x8dae42],
  [50.874,-503.49,44.883,-503.49,.746,.551,0x8ea842],
  [52.933,-499.79,52.933,-494.183,.822,.588,0x829d36],
  [51.985,-499.977,45.123,-499.977,.838,.527,0x92a945],
  [48.642,-515.192,48.642,-504.298,.844,.708,0x785240],
  [48.352,-499.296,48.352,-494.549,.889,.679,0x714839]
 ]){
  hedge(x,z,u,v,w,h,c)
  stroke(x,z,u,v,.016,w+.192,.124,0xa6a092,stone,.048)
 }
 for(let [x,z,r,c] of [[45.09,-514.101,2.064,0x547737],[46.58,-512.756,2.166,0x708e3e],[43.15,-507.923,1.546,0x748946],[45.741,-505.643,2.012,0x547844],[45.612,-495.616,1.392,0x63803e]])bush(x,z,r,c)
 // Grey cabinet on the garden side and a square cover just beyond the jambs.
 B(51.885,-504.22,.009,1.076,1.539,.192,0x827d75,stone)
 B(51.862,-504.235,.191,.838,1.391,1.585,0x626664,6)
 B(51.904,-504.254,1.748,1.098,1.56,.109,0x494f50,6)
 for(let s of duo){
  B(52.293,-504.236+s*.331,.255,.048,.634,1.375,0x707473,6)
  B(52.327,-504.237+s*.066,.868,.044,.028,.174,0x30393d)
  B(52.33,-504.242+s*.328,.328,.037,.396,.265,0x434748,52,.063)
 }
 B(61.817,-506.063,.006,.748,.776,.032,0x78736b,6)
 B(61.811,-506.06,.033,.663,.704,.014,0x958d80,stone)
 for(let s of duo)B(61.818,-506.06+s*.25,.045,.11,.032,.009,0x57534c)
 // Narrow concrete seams in the landing are part of the ground texture.
 for(let j=0;j<6;j++)rect(54.845+j*2.492,-506.079,.034,4.271,'#aaa393',0,.176)
 for(let j of duo)rect(61.06,-506.119+j*1.53,11.841,.032,'#a49d91',0,.216)
 for(let j=-1;j<=1;j++){
  let x=64.17+1.163*j
  parkedCycle(x,-509.787,3.43+.093*j,[0x395858,0x697c81,0x96714d][j+1],j===0)
 }
 for(let j=0;j<=3;j++)parkedCycle(75.109+j*1.182,-502.289,2.802+.071*j,[0x627778,0x99494b,0x546259,0x595c67][j],j===2)
 // Suzhou-style covered passage, with three arms and a small square pavilion.
 // Keep the two approaches across the line of the posts clear.
 function gallery(x,z,u,v,spans,opening){
  const L=hypot(x-u,z-v),a=atan2(z-v,u-x)
  // Keep the main through-bay in line with the west gate.
  const posts=Array.isArray(spans)?spans:Array.from({length:spans+1},(_,j)=>L*j/spans)
  at((x+u)/2,(z+v)/2,a,()=>{
   B(0,0,.003,L,2.44,.092,0xc7bdae,stone)
   for(let side of duo){
    B(0,side*1.061,3.763,L+.117,.229,.274,white,6)
    B(0,side*1.136,3.976,L+.211,.335,.186,grey,6)
    for(let j=0;j<posts.length;j++){
     const x=posts[j]-L/2
     B(x,side*1.068,.082,.308,.291,.347,0x98978c,stone)
     B(x,side*1.068,.412,.216,.222,3.412,white)
     B(x,side*1.068,3.569,.34,.302,.264,0xd2cfc2,6)
     if(j+1===posts.length||opening.includes(j))continue
     const width=posts[j+1]-posts[j],w=width-.196,cx=x+width/2
     B(cx,side*1.066,.091,w,.17,.181,trim,6)
     B(cx,side*1.066,.256,w,.092,.576,0xb6b7ac,52,.374)
     B(cx,side*1.067,.811,w,.194,.136,white,6)
     for(let t of duo)B(cx+t*w*.258,side*1.069,.384,.425,.155,.326,0xd4d4c8)
    }
   }
   for(let j=0;j<5;j++)B(0,0,4.135+j*.159,L+.371,2.927-j*.574,.168,tile,pantile)
   B(0,0,4.906,L+.318,.331,.173,grey,6)
  })
 }
 gallery(98.72,-510.986,98.72,-502.779,[0,2.727,7.007,8.207],[1,2])
 gallery(91.112,-500.863,96.762,-500.863,2,[0])
 gallery(89.763,-499.69,89.763,-495.477,2,[0])
 at(98.717,-500.856,0,()=>{
  B(0,0,.012,4.311,4.164,.115,0xb2b0a2,stone)
  for(let s of duo){
   B(0,1.757*s,3.783,4.166,.257,.343,white,6)
   B(s*1.76,0,3.743,.256,4.045,.378,white,6)
   for(let v of duo){
    B(v*1.768,s*1.752,.103,.417,.422,.453,0x989789,stone)
    B(v*1.768,s*1.752,.531,.296,.312,3.305,white)
    B(v*1.768,s*1.752,3.574,.452,.51,.322,0x9d9b91,6)
   }
  }
  for(let j=0;j<8;j++){
   let w=5.185-.594*j
   B(0,0,4.057+j*.231,w,w,.258,tile,pantile)
   for(let t of duo)for(let u of duo)B(t*(w/2-.192),u*(w/2-.189),4.255+j*.231,.535,.548,.245,0x5b5d57,6)
  }
  B(0,0,5.889,.684,.684,.29,grey,5)
  B(0,0,6.172,.362,.37,.362,0x434448,5)
  B(0,0,3.465,.473,.47,.333,0xf9daac,bulb,.864)
 })
 for(let s of duo){
  let z=gateZ+s*1.94
  B(98.73,z,.013,3.211,.165,.066,0x757978,6)
  for(let j=-6;j<=6;j++)B(98.729+j*.228,z,.075,.126,.137,.018,0x515654)
 }
 // Low stone edge along the bicycle parking area and the approach to the gate.
 rect(108.106,-500.578,12.039,5.37,'#9eac64',0,.58)
 hedge(103.633,-503.263,111.464,-503.263,.642,.736,0x708346)
 tree(104.78,-499.112,10.971,.178,{crown:.783})
 tree(111.66,-501.256,11.328,.32,{crown:.753})
 tree(109.968,-512.373,12.236,.186,{crown:.764})
 seed=old
}

// 本研南北宿舍东山墙局部表皮：左段像素阶梯六边窗与中偏左走廊窗（z=0为平墙，+z向外，+x向北）
function gradEastDetail(south){
 const wallWhite=0xf2f1e8,trimGrey=0x90979c,capDark=0x5b636b,plinthCol=0x848a8f
 const aluCol=0xd0d7da,hexGlass=0x33414a,corGlass=0x364752
 const F=3.33

 // 按 [z0, z1] 厚度摆放立方体，确保精确控制出挑深度与无共面穿插
 function P(x,z0,z1,y,w,h,c,k=0,v=0){
  B(x,(z0+z1)*.5,y,w,z1-z0,h,c,k,v)
 }

 // 像素阶梯竖长六角窗：外框严格锁定 0.83 x 1.34，内含深灰玻璃、浅铝窗框与灰色压边
 function hexWin(cx,cy,v){
  // 5层对称阶梯玻璃（z至0.06）与浅铝窗框（z至0.14）、外圈灰压边（z至0.22）
  const bands=[
   [-.15,.30,.62,.340,.060,.3925,.045],
   [.15,.22,.46,.275,.090,.350,.060],
   [-.37,.22,.46,.275,.090,.350,.060],
   [.37,.19,.30,.195,.090,.285,.090],
   [-.56,.19,.30,.195,.090,.285,.090]
  ]
  for(let i=0;i<bands.length;i++){
   const [dy,bh,gw,ax,aw,tx,tw]=bands[i]
   P(cx,-.005,.06,cy+dy,gw,bh,hexGlass,pane,v)
   for(let s of duo){
    P(cx+s*ax,-.005,.14,cy+dy,aw,bh,aluCol,0)
    // 上下末段灰压边延伸至平顶/平底压顶处，闭合斜角
    const ty=i===3?cy+.37:i===4?cy-.615:cy+dy
    const th=i>=3?.245:bh
    P(cx+s*tx,-.005,.22,ty,tw,th,trimGrey,stone)
   }
  }
  // 六角窗上下水平铝框（±0.56..±0.615）与灰压顶/窗台（±0.615..±0.670）
  P(cx,-.005,.145,cy+.56,.48,.055,aluCol,0)
  P(cx,-.005,.145,cy-.615,.48,.055,aluCol,0)
  P(cx,-.005,.24,cy+.615,.52,.055,trimGrey,cornice)
  P(cx,-.005,.26,cy-.67,.54,.055,trimGrey,cornice)
 }

 // 偏南左段一列3只六角窗（x=-6.44，中心距3.33）
 const hexYs=south?[2.44,5.75,9.08]:[5.75,9.08,12.41]
 const hexVs=south?[.38,.18,.56]:[.22,.64,.34]
 for(let i=0;i<3;i++)hexWin(-6.44,hexYs[i],hexVs[i])

 if(south){
  // 研南三层东面走廊窗：2层与3层（3.33..9.99）两处窄凸平台，中心 x=-0.74 宽 1.86
  const cx=-.74
  for(let i=0;i<2;i++){
   const y0=F*(i+1),v=i?.26:.58
   // 底部白色退台墙裙、凸出窄平台板与灰色压边
   P(cx,-.005,.30,y0+.56,1.68,.34,wallWhite,stone)
   P(cx,-.005,.40,y0+.90,1.82,.14,wallWhite,cornice)
   P(cx,-.005,.43,y0+1.04,1.86,.07,trimGrey,cornice)
   // 两侧浅白窗腮形成真实凹进阴影
   for(let s of duo)P(cx+s*.775,-.005,.26,y0+1.11,.13,1.64,wallWhite,stone)
   // 凹进深灰走廊窗与浅铝外框、上亮横挺、中竖挺
   P(cx,-.005,.09,y0+1.13,1.38,1.60,corGlass,sash,v)
   P(cx,.07,.17,y0+1.11,1.42,.06,aluCol,0)
   P(cx,.07,.17,y0+2.69,1.42,.06,aluCol,0)
   for(let s of duo)P(cx+s*.68,.07,.17,y0+1.17,.06,1.52,aluCol,0)
   P(cx,.08,.17,y0+2.18,1.30,.055,aluCol,0)
   P(cx,.085,.185,y0+1.17,.055,1.52,aluCol,0)
   // 顶部窗楣、两侧灰托脚、出挑白檐与两级深灰斜挑顶（最远突出0.44）
   P(cx,-.005,.34,y0+2.75,1.68,.18,wallWhite,stone)
   for(let s of duo)P(cx+s*.875,-.005,.39,y0+2.75,.07,.18,trimGrey,cornice)
   P(cx,-.005,.415,y0+2.93,1.84,.14,wallWhite,cornice)
   P(cx,-.005,.44,y0+3.07,1.86,.08,capDark,roof)
   P(cx,-.005,.29,y0+3.15,1.82,.07,capDark,roof)
  }
 }else{
  // 研北四层东面走廊窗：四层上下对齐，中心 x=0.176 宽 3.35，0..13.32，留实心栏板
  const cx=.176
  // 底层灰勒脚、贯通四层的两侧白墙竖框与内嵌竖向浅铝窗挺
  P(cx,-.005,.40,0,3.35,.16,plinthCol,stone)
  for(let s of duo){
   P(cx+s*1.57,-.005,.38,.16,.17,13.04,wallWhite,stone)
   P(cx+s*1.452,.08,.18,1.15,.06,11.89,aluCol,0)
   P(cx+s*.48,.085,.19,1.15,.06,11.89,aluCol,0)
  }
  const corVs=[.24,.62,.42,.18]
  for(let j=0;j<4;j++){
   const y0=j*F,pBot=j?y0:.16
   // 实心白栏板、灰色栏板压顶与深灰宽窗
   P(cx,-.005,.35,pBot,2.97,y0+1.06-pBot,wallWhite,stone)
   P(cx,-.005,.42,y0+1.06,2.97,.09,trimGrey,cornice)
   P(cx,-.005,.09,y0+1.15,2.90,1.90,corGlass,sash,corVs[j])
   // 浅铝上下框、通长上亮横挺与右侧窗扇细竖挺
   P(cx,.08,.18,y0+1.15,2.844,.06,aluCol,0)
   P(cx,.08,.18,y0+2.99,2.844,.06,aluCol,0)
   P(cx,.08,.175,y0+2.42,2.844,.055,aluCol,0)
   P(cx+.96,.08,.17,y0+1.21,.045,1.21,aluCol,0)
   // 层间白窗楣与挑出灰色压边（顶层用 roof 可积雪，最远突出0.43）
   P(cx,-.005,.36,y0+3.05,2.97,.16,wallWhite,stone)
   P(cx,-.005,.43,y0+3.21,3.35,.12,j===3?capDark:trimGrey,j===3?roof:cornice)
  }
 }
}

// 幼儿园绳网左侧原木茅草伞亭、小木桌与原木墩座凳（局部中心柱 0,0；檐高 2.54，总高 3.49）
function strawDesk(){
 const baseCol=0xd6cdb8,baseShade=0xc6bca6,baseTop=0xdfd7c3
 const logMain=0x8d6542,logShade=0x7c5637,collarCol=0x6b4b30,collarDark=0x5b3f27
 const bambooCol=0xa89352,bambooRing=0x8f7a40,underOuter=0x463624,underInner=0x382a1c
 const fringeA=0xf0e2b3,fringeB=0xd6bb7d,ribA=0xefe1b0,ribB=0xe3cf94
 const plankCols=[0x8c7258,0x836950,0x93795e,0x876d53],frameWood=0x6c533c,legWood=0x775c43
 const stumpBark=0x6e4e34,stumpBarkDark=0x5e422b,stumpTop=0xe1ca9e,stumpCore=0xd3b786
 const tanOct=Math.tan(PI/8)

 cover(0,0,3.24,3.24,0,.78)

 B(0,0,0,.48,.48,.13,baseCol,stone)
 B(0,0,.002,.474,.474,.126,baseShade,stone,0,PI/4)
 B(0,0,.13,.38,.38,.11,baseTop,stone)
 B(0,0,.132,.374,.374,.106,baseCol,stone,0,PI/4)
 B(0,0,.24,.26,.26,3.08,logMain)
 B(0,0,.243,.254,.254,3.074,logShade,0,0,PI/4)
 // 柱身抱箍：下环承接八向竹撑，上环承接檐下暗顶
 B(0,0,1.98,.33,.33,.13,collarCol)
 B(0,0,1.983,.324,.324,.124,collarDark,0,0,PI/4)
 B(0,0,2.54,.33,.33,.136,collarCol)
 B(0,0,2.543,.324,.324,.13,collarDark,0,0,PI/4)

 for(let i=0;i<8;i++){
  let t=i*PI/4,s=sin(t),c=cos(t),ep=(i%4)*.003
  // 斜向竹撑：自柱身抱箍斜撑至八边形檐圈
  overheadBar(s*.14,c*.14,2.04,s*1.12,c*1.12,2.57,.062,bambooCol)
  // 八边形竹檐圈（底边齐檐高 2.54）
  B(s*1.12,c*1.12,2.54+ep,2*1.155*tanOct+.02,.07,.068-ep*2,bambooRing,0,0,t)
  // 外圈深色檐下（被草檐包覆，仰视可见深色暗影）
  B(s*1.18,c*1.18,2.58+ep,2*1.40*tanOct,.44,.10-ep*2,underOuter,0,0,t)
  // 内圈深色檐下（向中心柱抬升，形成锥形檐底）
  B(s*.56,c*.56,2.676+ep,2*.98*tanOct,.84,.13-ep*2,underInner,0,0,t)
 }

 const tiers=[
  [1.34,1.610,2.54,.17,0xe6d49b,0xddc689],
  [.95,1.380,2.69,.17,0xd8bf80,0xe2ce93],
  [.65,1.110,2.84,.17,0xe7d69f,0xdac385],
  [.37,.830,2.99,.17,0xd6bd7e,0xe4d197],
  [.13,.550,3.14,.16,0xe8d7a1,0xdbc487]
 ]
 for(let k=0;k<tiers.length;k++){
  let [rIn,rOut,yb,th,colA,colB]=tiers[k],rc=(rIn+rOut)*.5,rd=rOut-rIn,sw=2*rOut*tanOct+.01
  for(let i=0;i<8;i++){
   let t=i*PI/4,ep=(i%4)*.003
   B(sin(t)*rc,cos(t)*rc,yb+ep,sw,rd,th-ep*2,i%2?colA:colB,roof,0,t)
  }
 }
 // 檐口参差草须与八向浅黄稻草脊纤维
 for(let i=0;i<8;i++){
  let t=i*PI/4,th=(i+.5)*PI/4
  B(sin(t)*1.594,cos(t)*1.594,2.54+(i%2?.005:.002),.78,.08,.075,i%2?fringeA:fringeB,cornice,0,t)
  overheadBar(sin(th)*.26,cos(th)*.26,3.43,sin(th)*1.70,cos(th)*1.70,2.715,.066,i%2?ribA:ribB)
 }
 // 亭顶扎束茅草帽（总高精确 3.49）
 B(0,0,3.28,.54,.54,.11,0xdec88c,roof)
 B(0,0,3.283,.534,.534,.104,0xd4ba7c,roof,0,PI/4)
 B(0,0,3.388,.28,.28,.102,0xcab072,roof)
 B(0,0,3.391,.274,.274,.096,0xdcc588,roof,0,PI/4)

 at(0,.84,0,()=>{
  for(let j=0;j<4;j++)B(0,(j-1.5)*.14,.54,1.06,.125,.05,plankCols[j])
  for(let s of duo){
   B(s*.35,0,.48,.06,.50,.061,frameWood)
   B(s*.35,0,.16,.05,.54,.05,frameWood)
   for(let v of duo)overheadBar(s*.35,v*.18,.51,s*.35,v*.28,.025,.052,legWood)
  }
  B(0,0,.485,.68,.05,.05,frameWood)
  B(0,0,.163,.70,.054,.044,legWood)
 })

 function stump(sx,sz,r,h,ang){
  let w=r*1.86,tw=r*1.66
  B(sx,sz,0,w,w,h-.02,stumpBark,0,0,ang)
  B(sx,sz,.002,w-.006,w-.006,h-.024,stumpBarkDark,0,0,ang+PI/4)
  B(sx,sz,h-.023,tw,tw,.023,stumpTop,0,0,ang)
  B(sx,sz,h-.021,tw-.006,tw-.006,.02,stumpCore,0,0,ang+PI/4)
 }
 stump(-.30,1.38,.16,.32,.20)
 stump(.32,1.38,.155,.31,.55)
 stump(-.88,.78,.165,.33,.35)
 stump(.88,.74,.16,.32,.12)
 stump(-.76,-.66,.165,.34,.42)
}

// 院子里的老树从矮处分出几根侧枝。小树也有独立树干，不把树冠压进窗洞。
function courtShade(x,z,height,radius,width,turn,hue,base='soil'){
 const h=height,r=radius,w=width,fork=base==='house'?3.45:min(4.169,h*(.287+.046*cos(2.3*turn)+.023*sin(z)))
 let [u,v]=dot(x,z)
 busy.push([u,v,.736*r])
 treeCount++
 const growth=crownRoot(x,z,r,hue,hue<.275)
 soft(x,z,w*2.43,w*2.43,0,1.37)
 at(x,z,turn,()=>{
  const c=0x66513d,light=0x81654b,deep=0x513d31
  B(0,0,0,w,w*.924,fork+.21,c)
  B(0,0,.009,w*.967,w*.899,fork+.197,light,0,0,.723)
  if(base==='lime'){
   B(0,0,.052,w+.037,w*.924+.04,1.111,0xd1cfc0)
   B(0,0,.054,w*1.013,w*.955,1.133,0xdbdbcc,0,0,.723)
  }
  if(base!=='house'){
   for(let j=0;j<5;j++){
    let a=j*1.257,x=cos(a),z=sin(a)
    overheadBar(.182*w*x,.184*w*z,w*.75,.983*w*x,.983*w*z,.104,w*.267,base==='lime'?0xd6d3c4:deep)
   }
  }
  // 树心和四周交错的叶丛。下层偏冷，上层枝梢颜色较亮。
  function clump(x,z,y,m,t,ang,k){
   const first=boxes.length
   const pale=(k+.56),th=max(.381,t*.49)
   B(x,z,y,m*1.46,m*1.427,t*.802,tint(0xd3d9d2,pale),1,hue,ang)
   B(x+m*.165,z-m*.135,y+.213*t,1.786*m,1.536*m,th,tint(0xe3efe1,pale),1,hue,ang-.06)
   B(x-.112*m,z+.058*m,y+.703*t,1.042*m,1.23*m,.296*t,0xfffeed,1,hue,ang+.058)
   B(x-.748*m,z+.358*m,y+.322*t,.561*m,.517*m,.397*t,tint(0xe8edd7,pale),1,hue,ang+.214)
   B(x+.761*m,z-.641*m,y+.398*t,.416*m,.538*m,.465*t,0xebeeda,1,hue,ang)
   crownTips(growth,first,[x,z,y+t*.286])
  }
  let topStart=max(fork+.136,h*.636)
  overheadBar(0,0,fork-.192,-r*.118,r*.094,topStart+.88,w*.552,c)
  clump(-r*.118,r*.094,topStart,r*.642,h-topStart,.109,.543)
  for(let j=0;j<5;j++){
   let a=TAU*j/5+.374*turn,dx=cos(a),dz=sin(a),p=cos(j*4.121+turn)
   const mx=r*(.325+.117*p)*dx,mz=r*(.325-.081*p)*dz,my=fork+.16+(h-fork)*(.168+.073*p)
   const tx=r*dx*(.639+.05*p),tz=r*dz*(.599+.06*p),ty=fork+.481*(h-fork)+.284*p
   let y=max(fork+.243,ty-.116*h+.461*sin(j*4.66+turn))
   let y0=max(1.643,fork-.114-(base==='house'?0:.863)*(1-cos(p+turn+j))*.776)
   if(!growth.green)twigFork(tx,tz,ty,a,r*.297,w*.138,true)
   overheadBar(.09*w*dx,.1*w*dz,y0,mx,mz,my,w*(.395+.027*p),j%2?c:deep)
   overheadBar(mx,mz,my,tx,tz,ty,w*.258,deep)
   let xx=tx+.264*r*dz,zz=tz-.264*r*dx
   overheadBar(mx,mz,my,xx,zz,ty+.341,w*.155,light)
   clump(tx,tz,y,r*(.386+.077*p),min(.374*h,h-y-.039),.176*p,.332+.055*p)
   const first=boxes.length
   B(xx,zz,ty-.296,r*.424,r*.36,.197*h,0xd3dacf,1,hue,.125*p)
   B(xx+.106*r*dx,zz+.024*r,ty+.032*h,r*.45,r*.418,.116*h,0xf7f7ec,1,hue,.039*p)
   if(j%2===0)B(tx+.142*r*dx,tz+.175*r*dz,y-.19,.36*r,.312*r,.456,0xadbfa4,1,hue,.245*p)
   crownTips(growth,first,[xx,zz,ty+.341],true)
  }
 })
}

function kindergartenShade(){
 // 南墙上方的树荫高过滑梯，给中间的三个屋脊留空。
 courtShade(-83.959,-381.207,12.33,4.368,.561,.237,.255)
 courtShade(-87.719,-380.398,14.772,5.176,.627,-.47,.314)
 courtShade(-92.381,-381.054,12.14,3.498,.521,.53,.372)
 courtShade(-83.545,-384.734,9.013,3.146,.29,-.532,.695)
 courtShade(-84.022,-393.285,12.827,4.414,.607,.183,.372)
 at(-83.909,-399.674,-.488,()=>lawCamphor(13.811,1));treeCount++
 courtShade(-84.081,-405.236,13.382,4.669,.457,.026,.474,'house')
 courtShade(-93.743,-401.891,13.886,4.889,.697,.454,.298,'lime')
 courtShade(-107.594,-403.951,8.089,2.384,.362,-.194,.731)
 courtShade(-105.087,-415.228,9.279,2.723,.389,.334,.365)
 courtShade(-111.652,-414.232,10.562,3.337,.419,.548,.281)
 courtShade(-109.65,-405.845,7.939,2.377,.297,.943,.571)
 courtShade(-93.446,-418.193,14.328,4.365,.728,.812,.214,'lime')
 courtShade(-85.672,-424.259,16.337,5.522,.881,1.288,.347,'lime')
 courtShade(-116.047,-424.349,15.762,5.29,.877,.315,.381)
 courtShade(-87.942,-409.295,14.773,5.171,.762,2.34,.436,'lime')
 for(let [x,z,r] of [[-84.022,-393.285,.719],[-83.909,-399.674,.835],[-93.743,-401.891,.835],[-93.446,-418.193,.853],[-85.672,-424.259,1.065],[-87.942,-409.295,.995]]){
  ring(x,z,.034,r,.13,.125,0xb2a697,6,12)
  B(x,z,.017,r*1.35,r*1.37,.083,0x7c684f,stone,0,.34)
 }
 // 蓝场尽端可见树下的白墙、花窗和叶子。
 at(-84.279,-379.347,PI,()=>trailingIvy(2.531,2.925,13,1.628))
 at(-92.479,-379.347,PI,()=>trailingIvy(3.54,2.955,4,1.021))
 at(-82.862,-387.114,-H,()=>trailingIvy(5.164,2.946,7,1.127))
 for(let z of [-382.638,-386.877,-389.761,-396.845,-403.383])at(-82.853,z,-H,()=>{
  B(0,0,.921,1.334,.067,1.171,0x978f80)
  B(0,.041,.996,1.207,.055,1.015,0x525c51)
  for(let k of duo){
   B(k*.55,.072,.995,.064,.051,1.019,0xd8d5c6)
   B(0,.073,1.489+k*.467,1.12,.063,.074,0xdcd7c5)
   for(let j of [-1,0,1])B(.325*j,.071,1.352,.454,.055,.047,0xc2c0b2,overheadSteel,k*.72)
   for(let j of [-1,0,1])B(.325*j,.072,1.648,.453,.059,.047,0xcac6ba,overheadSteel,k*.72)
  }
  B(0,.061,.912,1.439,.159,.082,0xd3cdbc,cornice)
 })
 // 小木桌和攀爬网相邻，曲线卵石路在草里折向北侧。
 rect(-109.89,-410.804,9.327,9.079,'#8c9b60',0,.639)
 rect(-84.196,-385.612,2.413,9.812,'#7c9159',0,.76)
 for(let j=0;j<14;j++){
  let t=j/13,x=-112.507+2.488*t+.413*sin(5.34*t),z=-405.637-t*9.777
  let a=atan2(-2.488-2.204*cos(5.34*t),9.777)
  rect(x,z,1.139,1.009,'#cebfa4',a,.51)
  for(let k=0;k<5;k++){
   let dx=(k%3-1)*.357+.132*sin(j*k*1.513),dz=(k>2?-.17:.16)+.067*cos(3*j+k)
   B(x+dx,z+dz,.01,.197+.052*sin(j-k),.152+.063*cos(j+k),.047+.014*sin(j*1.115+k),[0xe5d5b7,0xbba78f,0xc7bba1,0xbdb9ae][(j+k)%4],stone,0,j*.328+k*.997)
  }
 }
}

// 苏大幼儿园架空浅木树屋与矮木桩栏杆平台（预留原点 0.63m 树干方洞，面向 +z）
function nurseryTreeFort(){
 const cSun=0xe8c47e,cPlank=0xdcb268,cHoney=0xd5a55b,cWarm=0xc9964c
 const cDeckA=0xd9ac64,cDeckB=0xcca057,cPost=0xbe8b43,cBeam=0x9c6e37
 const cTrim=0xe2b970,cCap=0xedd090
 const deckY=.68,wallTop=2.26,rTop=2.81,rSlope=.4469,rZ0=-1.20,rZ1=1.12
 const rY=ax=>rTop-rSlope*ax
 cover(0,-.04,2.30,2.04,0,.72)
 cover(.51,1.50,1.88,1.12,0,.52)
 function slopeX(x1,y1,x2,y2,z1,z2,h,c){
  const dx=x2-x1,dy=y2-y1,len=hypot(dx,dy)
  B((x1+x2)*.5,(z1+z2)*.5,(y1+y2-h)*.5,len,z2-z1,h,c,overheadSteel,atan2(dy,dx),0)
 }
 function slopeZ(x,z1,y1,z2,y2,w,h,c){
  const dz=z2-z1,dy=y2-y1,len=hypot(dz,dy)
  B(x,(z1+z2)*.5,(y1+y2-h)*.5,len,w,h,c,overheadSteel,atan2(dy,dz),-H)
 }
 function plankWall(x,z,w,d,y0,y1,n,alongX){
  const dy=(y1-y0)/n
  for(let i=0;i<n;i++){
   const t=i%2?.005:0,col=i%2?cHoney:cWarm
   B(x,z,y0+i*dy,alongX?w:d+t,alongX?d+t:w,dy,col,wall)
  }
 }
 function winCross(x,z,y0,h,span,alongX,outDir,hasTop){
  const yc=y0+h*.5-.018,so=outDir*.02
  if(alongX){
   B(x,z+so,y0-.036,span+.06,.092,.04,cTrim,cornice)
   if(hasTop)B(x,z+so,y0+h-.004,span+.06,.084,.04,cTrim,cornice)
   B(x,z,y0,.036,.05,h,cBeam,wall)
   B(x,z,yc,span,.044,.036,cBeam,wall)
  }else{
   B(x+so,z,y0-.036,.092,span+.06,.04,cTrim,cornice)
   if(hasTop)B(x+so,z,y0+h-.004,.084,span+.06,.04,cTrim,cornice)
   B(x,z,y0,.05,.036,h,cBeam,wall)
   B(x,z,yc,.044,span,.036,cBeam,wall)
  }
 }
 for(let sx of duo)for(let sz of duo)B(sx*1.10,sz>0?.92:-1.00,0,.11,.11,wallTop,cPost,wall)
 for(const [px,pz] of [[0,-1.00],[-1.10,0],[1.10,0]])B(px,pz,0,.095,.095,deckY-.02,cBeam,wall)
 for(const [px,pz,ph] of [[-.38,.96,1.38],[-.38,1.90,1.42],[.62,1.90,1.42],[1.40,1.90,1.42],[1.40,.96,1.42]]){
  B(px,pz,0,.10,.10,ph,cPost,wall)
 }
 for(const [px,pz] of [[-.38,1.90],[.62,1.90],[1.40,1.90],[1.40,.96]])B(px,pz,1.42,.136,.136,.032,cCap,cornice)
 B(0,-1.00,.515,2.28,.08,.12,cBeam,wall)
 B(-1.10,-.04,.515,.08,1.92,.12,cBeam,wall)
 B(1.10,-.04,.515,.08,1.92,.12,cBeam,wall)
 B(.15,.92,.515,2.58,.08,.12,cBeam,wall)
 B(-.38,1.43,.515,.08,.96,.12,cBeam,wall)
 B(1.40,1.43,.515,.08,.96,.12,cBeam,wall)
 B(.51,1.90,.515,1.88,.08,.12,cBeam,wall)
 for(let sz of duo)B(0,sz*.36,.53,2.10,.07,.105,cBeam,wall)

 // 树屋内架空木地板（四块围合树干洞 + 洞口护边）
 for(let sx of duo){
  B(sx*.92,-.04,deckY-.045,.38,1.94,.045,cDeckA,cornice)
  B(sx*.52,-.04,deckY-.045,.38,1.94,.045,cDeckB,cornice)
 }
 B(0,-.67,deckY-.045,.63,.68,.045,cDeckA,cornice)
 B(0,.63,deckY-.045,.63,.60,.045,cDeckB,cornice)
 for(let s of duo){
  B(0,s*.355,deckY-.01,.77,.06,.042,cTrim,cornice)
  B(s*.355,0,deckY-.01,.06,.65,.042,cTrim,cornice)
 }
 // 屋前偏右侧空平台木板条（5 条横向木板留缝）
 for(let i=0;i<5;i++)B(.51,1.058+i*.196,deckY-.045,1.88,.18,.045,i%2?cDeckB:cDeckA,cornice)
 // 正面 +z 山墙：左四格方窗 [-0.96,-0.48]，右敞口木门 [+0.36,+0.96] 接前平台
 plankWall(-.762,.925,.565,.068,deckY,1.40,2,true)
 B(-1.002,.925,1.40,.085,.068,.52,cHoney,wall)
 plankWall(-.06,.925,.84,.068,deckY,1.92,3,true)
 B(1.002,.925,deckY,.085,.068,1.24,cWarm,wall)
 B(0,.925,1.92,2.09,.072,wallTop-1.92,cHoney,wall)
 winCross(-.72,.925,1.40,.52,.48,true,1,true)
 for(let dx of [.345,.975])B(dx,.948,deckY,.04,.052,1.235,cTrim,wall)
 B(.66,.948,1.915,.68,.056,.048,cTrim,cornice)
 // 背面 -z 山墙：右侧小方窗 [+0.38,+0.88]
 plankWall(-.332,-1.005,1.425,.068,deckY,wallTop,3,true)
 plankWall(.712,-1.005,.665,.068,deckY,1.40,2,true)
 B(.962,-1.005,1.40,.165,.068,.52,cHoney,wall)
 B(.712,-1.005,1.92,.665,.072,wallTop-1.92,cWarm,wall)
 winCross(.63,-1.005,1.40,.52,.50,true,-1,false)
 // 前后山墙三角木板（4 级阶梯贴合斜屋顶底面）
 const gSteps=[[2.26,.10,1.90],[2.36,.13,1.32],[2.49,.13,.74],[2.62,.11,.24]]
 for(const zG of [.925,-1.005]){
  for(let i=0;i<gSteps.length;i++){
   const [gy,gh,gw]=gSteps[i]
   B(0,zG,gy,gw,.068+(i%2)*.004,gh,i%2?cWarm:cHoney,wall)
  }
 }
 // 左侧 -x 檐墙（前半开窗 [+0.355,+0.865]）与右侧 +x 檐墙（后半开窗 [-0.945,-0.435]）
 plankWall(-1.105,-.295,1.30,.068,deckY,wallTop,3,false)
 plankWall(-1.105,.61,.51,.068,deckY,1.40,2,false)
 B(-1.105,.61,1.92,.072,.51,wallTop-1.92,cHoney,wall)
 winCross(-1.105,.61,1.40,.52,.51,false,-1,false)

 plankWall(1.105,.215,1.30,.068,deckY,wallTop,3,false)
 plankWall(1.105,-.69,.51,.068,deckY,1.40,2,false)
 B(1.105,-.69,1.92,.072,.51,wallTop-1.92,cHoney,wall)
 winCross(1.105,-.69,1.40,.52,.51,false,1,false)
 const roofBands=[[.01,.17,true],[.18,.34,true],[.35,.545,false],[.555,.75,false],[.76,.955,false],[.965,1.16,false],[1.17,1.365,false]]
 for(let i=0;i<roofBands.length;i++){
  const [a0,a1,split]=roofBands[i],col=i%2?cPlank:cSun
  for(let s of duo){
   const x1=s>0?a0:-a1,x2=s>0?a1:-a0
   const y1=rY(s>0?a0:a1),y2=rY(s>0?a1:a0)
   if(split){
    slopeX(x1,y1,x2,y2,rZ0,-.328,.044,col)
    slopeX(x1,y1,x2,y2,.328,rZ1,.044,col)
   }else slopeX(x1,y1,x2,y2,rZ0,rZ1,.044,col)
  }
 }
 // 屋脊压条（前后分段让出树干）与洞口屋面木框
 B(0,(rZ0-.328)*.5,rTop,.11,-.328-rZ0,.042,cCap,roof)
 B(0,(.328+rZ1)*.5,rTop,.11,rZ1-.328,.042,cCap,roof)
 for(let s of duo){
  B(0,s*.355,2.575,.68,.054,.055,cBeam,wall)
  const x1=s>0?.34:-.39,x2=s>0?.39:-.34
  slopeX(x1,rY(s>0?.34:.39)-.01,x2,rY(s>0?.39:.34)-.01,-.335,.335,.06,cTrim)
 }
 for(const zB of [rZ0+.015,rZ1-.015]){
  for(let s of duo){
   const x1=s>0?.01:-1.365,x2=s>0?1.365:-.01
   slopeX(x1,rY(s>0?.01:1.365)-.038,x2,rY(s>0?1.365:.01)-.038,zB-.022,zB+.022,.072,cWarm)
  }
 }
 for(let s of duo)B(s*1.355,(rZ0+rZ1)*.5,2.125,.046,rZ1-rZ0-.08,.06,cBeam,wall)
 for(let s of [0,1]){
  const ry=s?1.33:.78,rk=s?cornice:wall,rc=s?cTrim:cPost
  B(-.38,1.43,ry,.06,.86,.048,rc,rk)
  B(1.40,1.43,ry,.06,.86,.048,rc,rk)
  B(.12,1.90,ry,.92,.06,.048,rc,rk)
 }
 for(let i=0;i<4;i++){
  const sz=1.14+i*.193,sx=-.18+i*.20
  B(-.38,sz,.828,.036,.072,.502,i%2?cHoney:cPlank,wall)
  B(1.40,sz,.828,.036,.072,.502,i%2?cPlank:cHoney,wall)
  B(sx,1.90,.828,.072,.036,.502,i%2?cHoney:cPlank,wall)
 }
 // 三级原木小台阶、斜梯梁、底层短木桩与斜扶手
 for(let i=0;i<3;i++)B(1.01,2.01+i*.13,.468-i*.17,.66,.145,.042,i%2?cDeckB:cDeckA,cornice)
 for(const sx of [.66,1.36])slopeZ(sx,1.90,.60,2.31,.06,.054,.105,cBeam)
 for(const sx of [.64,1.38]){
  B(sx,2.31,0,.08,.08,.76,cPost,wall)
  slopeZ(sx,1.90,1.34,2.31,.72,.06,.048,cTrim)
 }
}

// 岑家祠堂灰瓦屋顶主脊花格：灰白薄石压折、黑白交错镂空菱格、双线勾边与两端上翘卷角
function gardenRidge(w){
 const half=w*.5
 // 暖灰白旧石、风化深灰压顶与深灰黑暗槽花瓦色板
 const stoneHi=0xc4bbaf,stoneLight=0xbcb4a7,stoneBase=0xaca397,stoneMid=0x8c8177
 const capDark=0x5e605d,darkGroove=0x36393e,darkFrame=0x43464b
 const darkLatA=0x32363b,darkLatB=0x3e4248

 const innerW=w-.68,nBays=w<11.6?7:11,bayPitch=innerW/nBays
 const stileW=w<8?.12:.13,bayClear=bayPitch-stileW,railW=innerW+stileW,railHalf=railW*.5

 // 1. 底部脊座与下双线压折（正反面对称）
 B(0,0,0,w+.04,.56,.11,stoneBase,stone)
 B(0,0,.11,w-.08,.42,.046,darkGroove,cornice)
 B(0,0,.156,w+.02,.52,.062,stoneHi,cornice)
 B(0,0,.218,w-.16,.40,.036,darkGroove,cornice)
 B(0,0,.254,railW,.44,.041,stoneLight,stone)

 // 脊心居中下部浮雕纹饰（呼应实拍中轴压脊饰）
 B(0,0,.09,.54,.58,.13,stoneBase,stone)
 B(0,0,.118,.34,.61,.074,darkFrame,cornice)
 B(0,0,.13,.16,.64,.05,stoneHi,cornice)

 // 2. 上部花格框条、双线暗槽与灰白薄石压折顶（中段顶高 0.724）
 B(0,0,.555,railW,.44,.042,stoneLight,stone)
 B(0,0,.597,w-.64,.38,.039,darkGroove,cornice)
 B(0,0,.636,w-.60,.56,.052,stoneHi,cornice)
 B(0,0,.688,w-.64,.44,.036,capDark,roof)

 // 3. 中段黑白交错镂空菱格与灰白浮雕方堵（奇数分格：两端镂空、正中浮雕）
 const yBot=.295,yTop=.555,yH=yTop-yBot,yMid=(yBot+yTop)*.5

 for(let j=0;j<=nBays;j++){
  B(-innerW*.5+j*bayPitch,0,yBot,stileW,.42,yH,stoneLight,stone)
 }
 for(let i=0;i<nBays;i++){
  const cx=-innerW*.5+(i+.5)*bayPitch
  if(i%2===0){
   // 镂空花格：深灰黑交叉菱形条（斜向错厚防穿插闪烁）+ 灰白交点石结
   const cells=max(2,round(bayClear/.31)),dx=bayClear/cells,x0=cx-bayClear*.5
   for(let k=0;k<cells;k++){
    const u0=x0+k*dx,u1=u0+dx
    overheadBar(u0+.01,0,yBot+.01,u1-.01,0,yTop-.01,.058,darkLatA)
    overheadBar(u0+.01,0,yTop-.01,u1-.01,0,yBot+.01,.048,darkLatB)
    B((u0+u1)*.5,0,yMid-.028,.072,.088,.056,stoneHi,cornice)
   }
  }else{
   // 灰白双线勾边浮雕方堵
   B(cx,0,yBot,bayClear,.28,yH,darkFrame,cornice)
   B(cx,0,yBot+.032,bayClear-.07,.34,yH-.064,stoneLight,stone)
   B(cx,0,yMid-.031,bayClear*.54,.38,.062,stoneMid,cornice)
   B(cx,0,yMid-.056,min(.15,bayClear*.22),.41,.112,stoneHi,cornice)
  }
 }

 // 4. 左右两端上翘角饰与卷角脊吻（外挑至 ±(half+0.31)，尖顶高 1.075）
 for(let s of duo){
  // 端头石座收口
  B(s*(half+.09),0,0,.14,.48,.125,stoneBase,stone)
  B(s*(half+.08),0,.125,.14,.42,.129,stoneLight,cornice)

  // 卷角脊吻主体及正反面凹纹卷眼
  const cheekW=half+.075-railHalf
  B(s*(railHalf+cheekW*.5),0,.254,cheekW,.32,.34,stoneBase,stone)
  B(s*(half+.01),0,.52,.28,.24,.26,stoneLight,cornice)
  B(s*(half+.10),0,.68,.18,.16,.21,stoneMid,cornice)
  B(s*(half-.08),0,.38,.16,.36,.13,darkGroove,cornice)
  B(s*(half-.07),0,.415,.08,.39,.06,stoneHi,cornice)

  // 上沿薄石压折转入翘角的过渡领口
  B(s*(half-.25),0,.64,.10,.42,.058,stoneHi,cornice)
  for(let q of duo){
   overheadBar(s*(half-.31),q*.095,.664,s*(half-.02),q*.095,.778,.086,stoneHi)
   overheadBar(s*(half-.31),q*.112,.606,s*(half-.02),q*.112,.718,.042,darkGroove)
  }
  overheadBar(s*(half-.32),0,.68,s*(half-.02),0,.794,.106,capDark)
  for(let q of duo){
   overheadBar(s*(half-.04),q*.064,.778,s*(half+.215),q*.064,1.023,.072,stoneHi)
  }
  overheadBar(s*(half-.04),0,.796,s*(half+.215),0,1.041,.062,capDark)
  overheadBar(s*(half+.08),0,.78,s*(half+.29),0,.875,.042,stoneMid)
  overheadBar(s*(half+.06),0,.60,s*(half+.28),0,.655,.040,stoneMid)
 }
}

// 南入口和祠堂内院。横梁、柱脚和檐口参考园方活动照片与苏大时景。
function gardenHallFrame(w,d,entry){
 const umber=0x48291f,woodRed=0x6f2e25,crimson=0x8b3e2e,edge=0xb5a899
 for(let s of duo)at(0,s*(d/2-.36),s===1?0:PI,()=>{
  const corn=1.33
  B(0,.577,4.683,w-.31,.924,.281,umber)
  B(0,.579,4.963,w-.14,.918,.167,0x763d30)
  B(0,.812,4.526,w-.387,.481,.176,woodRed)
  B(0,1.016,4.647,w-.417,.071,.048,0xaf6941)
  B(0,.434,4.146,w-.533,.155,.174,0x622d23)
  B(0,.418,4.295,w-.51,.246,.051,0xab623f)
  B(0,.266,4.031,w-.411,.293,.128,0x532a21)
  const count=ceil((w-1.438)/.277)
  for(let j=0;j<count;j++){
   let x=(j+.5-count*.5)*(w-1.486)/count
   B(x,1.056,4.966,.134,.627,.203,j%2?0x4c2f25:0x58342a)
   B(x,corn,5.161,.17,.227,.181,0x49443f)
   B(x,corn+.083,5.205,.106,.096,.082,0x242627)
   B(x,corn-.052,5.092,.105,.169,.082,0x948171)
  }
  for(let side of duo){
   const positions=w<6?[1.615]:[1.645,w*.291,w/2-.599]
   for(let cx of positions){
    const x=cx*side
    B(x,.357,.343,.322,.331,4.19,woodRed)
    B(x,.36,.405,.299,.324,3.786,0x7b3927,0,0,.703)
    B(x,.342,.129,.433,.433,.346,0x948d83,stone)
    B(x,.343,.476,.378,.387,.123,0xb2ab9d,stone)
    B(x,.536,4.238,.537,.635,.106,crimson)
    B(x,.684,4.33,.293,.754,.203,umber)
    B(x,.656,4.47,.661,.685,.126,woodRed)
    for(let t of duo){
     overheadBar(x+.09*t,.499,3.811,x+.636*t,.492,4.294,.093,woodRed)
     overheadBar(x+.048*t,.531,4.066,x+.452*t,.527,4.303,.052,0xa26344)
     B(x+.325*t,.481,4.188,.174,.145,.111,crimson)
    }
   }
   if(w<6)continue
   const l=w*.5-1.979
   B(side*(1.574+l/2),.162,1.194,l,.189,.113,0x59271f)
   for(let k=0;k<8;k++){
    let u=(1.692+l*(k+.5)/8)*side
    B(u,.18,.468,l/8-.052,.09,.591,0x763125)
    B(u,.219,.544,l/8-.14,.068,.443,crimson)
    B(u,.18,1.342,.041,.054,2.634,0x582a20)
   }
   B(side*(1.619+l*.5),.168,3.421,l,.107,.094,0x51211d)
   B(side*(1.619+l*.5),.186,3.552,l,.085,.076,crimson)
  }
  if(!entry){
   for(let j=0;j<4;j++){
    let x=(j-1.5)*.761
    B(x,.132,.373,.747,.083,.953,0x903a2d)
    B(x,.164,.501,.595,.061,.695,0x682b24)
    B(x,.195,.617,.424,.049,.473,0x813829)
    for(let t of duo)B(x+.334*t,.166,1.305,.066,.097,2.714,0x5f241c)
    B(x,.206,2.759,.705,.067,.066,0x532822)
   }
   for(let t of duo){
    B(t*.096,.231,1.622,.037,.064,.214,0xb18b4e)
    B(t*.098,.208,1.659,.076,.088,.07,0xc89336)
   }
   B(0,.498,.13,3.216,.936,.242,0xada396,stone)
   B(0,1.088,.03,3.55,.514,.139,edge,cornice)
  }
 })
 for(let side of duo)at(w*.5*side,0,H*side,()=>{
  B(0,.009,.042,d+.055,.094,.492,0x89857b,stone)
  B(0,.036,.526,d+.079,.121,.092,0xbeb5a4,stone)
  for(let t of duo){
   B((d*.5-.256)*t,-.095,.548,.36,.375,4.559,0xf3eee1)
   B((d*.5-.26)*t,.041,4.663,.456,.168,.424,woodRed)
   for(let i=0;i<5;i++){
    let f=i/5,y=5.333+2.041*pow(f,1.34),h=5.333+2.041*pow(f+.2,1.34)-y
    B(t*d*(.45-f*.5),.012,y-.092,d*.107,.214,h+.112,0x888279,stone)
   }
  }
 })
}

function gardenShadeEdge(){
 // 小拱架位于滑筒和绿地边界之间，藤叶沿弧顶攀附。
 at(-83.873,-387.665,PI+.019,()=>{
  const frame=0xe3d9b4
  for(let z of [-.319,.317]){
   for(let s of duo)B(s*.522,z,.015,.038,.038,1.646,frame)
   for(let j=0;j<10;j++){
    let a=j*PI/10,b=(j+1)*PI/10
    overheadBar(.522*cos(a),z,1.651+.55*sin(a),.522*cos(b),z,1.651+.55*sin(b),.042,frame)
    if(z<0&&j%2===1)B(.522*cos(a),0,1.622+.55*sin(a),.044,.681,.047,frame)
   }
  }
  for(let t of duo){
   for(let k=0;k<5;k++)B(.521*t,0,.215+.315*k,.034,.666,.035,frame)
   for(let j=0;j<9;j++){
    let u=j/8,a=.097+.756*max(0,(u-.69)*3.226),x=(u>.69?.542*cos(a):.488+.066*sin(j*.786))*t
    B(x,.256,u*2.053+.052,.157+.083*cos(j),.184,.286,0x5d8945,2,0,a)
    if((j+(t>0?1:0))%3===0)B(x+.055,.356,u*2.053+.254,.081,.063,.088,0xe8e1c1,6)
   }
  }
 })
 // 枝叶伸离山墙，树根落在蓝色圆场外。灰瓦下方的白墙只做压脚与转角。
 at(-93.734,-398.616,.186,()=>{
  soft(0,0,6.842,7.078,0,1.417)
  let trunk=0x5e4a39
  B(0,0,.026,.462,.41,3.027,trunk)
  B(0,0,.041,.422,.387,2.989,0x765a42,0,0,.631)
  for(let s of duo){
   overheadBar(0,0,.376,s*.314,.357,.103,.116,trunk)
   overheadBar(0,0,2.391,.514,s*.481,4.583,.315,trunk)
   overheadBar(.514,s*.481,4.53,.851,s*1.63,6.569,.215,trunk)
   overheadBar(.786,s*1.324,6.036,2.932,s*1.421,8.233,.154,trunk)
   overheadBar(.469,s*.435,4.475,.163,s*2.131,5.984,.197,trunk)
  }
  B(.747,-.118,6.753,3.608,4.861,3.175,0xd7dfc7,1,.302)
  for(let [x,z,y,r] of [[1.022,2.128,5.676,1.432],[.335,-1.93,5.494,1.273],[2.886,-1.527,7.177,1.72],[2.21,1.719,6.73,1.94],[.791,.38,8.614,2.446]]){
   B(x,z,y,r*1.672,r*1.523,1.596,0xc4d3b5,1,.324)
   B(x+.109,z-.168,y+.827,r*1.857,r*1.653,1.365,0xefedd7,1,.324)
   B(x-.201,z-.146,y+2.014,r*1.317,r*1.495,.908,0xfdfcea,1,.323)
   for(let s of duo)B(x+s*r*.771,z+.28*s,y+.428,r*.652,r*.71,.83,0xd3dec1,1,.319)
  }
  ring(0,0,.047,.592,.083,.101,0xb3ad9b,6,14)
 })
 // 蓝场外侧草丛、角落里的小花和白墙边的矮叶。
 for(let [x,z,n,a] of [[-83.197,-391.652,11,H],[-84.259,-382.04,8,-.585],[-90.481,-379.762,12,0],[-94.641,-389.411,5,H],[-94.226,-399.935,6,H],[-109.926,-415.15,12,0],[-102.959,-414.733,6,0],[-112.851,-407.424,6,.4],[-110.454,-411.817,5,H]]){
  at(x,z,a,()=>{
   for(let i=0;i<n;i++){
    let u=(i-n/2)*.352,h=.205+.069*sin(x*.73+i*3.51),v=.126*sin(2.118*i+z)
    B(u,v,.042,.416,.383,h,i%2?0x66894a:0x56763a,2)
    for(let s of duo)B(u+s*.111,v+.104*s,h-.007,.258,.188,.104,i%3?0x84a445:0x649c45,overheadSteel,s*.985,i*.782)
    if(i%4===0)B(u+.077,v+.069,h+.108,.091,.084,.068,0xefe2c5,6)
   }
  })
 }
}

// 鸿远楼前并列停放的校园电动车/小踏板（+x 车头，y=0 地面，原点为车正中地面）
// c: 车漆色；version: 0 青黑紧凑电轻摩，1 灰白经典小踏板
function hyScooter(c,version=0){
 const v1=version===1||version===true
 const paint=c!=null?c:(v1?0xe9ebe7:0x2e666e)
 const paintHi=tint(paint,1.07),paintLo=tint(paint,.86)
 const tireCol=0x22262b,rubberCol=0x292d33,seatCol=v1?0x272b30:0x22262a
 const darkTrim=v1?0x343940:0x262b30,darkMetal=0x3f464e
 const alloyCol=v1?0xc2c9ce:0x9aa3aa,hubCol=v1?0x7d868e:0x464e56
 const plateBlue=0x2e9e9e,mirrorGlass=0x9ab6c6
 const headLight=0xfafdf5,tailRed=0xd92e28,turnAmber=0xe89c2e

 const axleX=.604,wheelR=.265,tireW=v1?.084:.078
 const rMid=(wheelR-tireW*.5)/cos(PI/12),rSpoke=rMid-tireW*.42

 // 12段轮胎 + 8根细辐条（4根贯通斜杆）+ 轮毂/电机鼓（每轮17盒，共34盒）
 function drawWheel(wx,isRear){
  for(let i=0;i<12;i++){
   let a0=(i-.5)*TAU/12,a1=(i+.5)*TAU/12
   overheadBar(wx+cos(a0)*rMid,0,wheelR+sin(a0)*rMid,wx+cos(a1)*rMid,0,wheelR+sin(a1)*rMid,tireW,tireCol)
  }
  for(let k=0;k<4;k++){
   let a=k*PI/4+PI/8,dx=cos(a)*rSpoke,dy=sin(a)*rSpoke
   overheadBar(wx-dx,0,wheelR-dy,wx+dx,0,wheelR+dy,.017,alloyCol)
  }
  let hr=isRear?.068:.046
  B(wx,0,wheelR-hr,hr*2,isRear?.092:.090,hr*2,hubCol,cornice)
 }
 drawWheel(axleX,false)
 drawWheel(-axleX,true)

 // 前减震双叉、联板、转向立管、后平叉、双后减震与单侧撑脚（13盒）
 for(let s of duo){
  overheadBar(axleX,s*.068,wheelR,.542,s*.068,.425,.038,v1?alloyCol:darkTrim)
  overheadBar(.542,s*.068,.425,.482,s*.068,.585,.026,alloyCol)
  overheadBar(-axleX,s*.076,wheelR,-.240,s*.088,.225,.034,darkMetal)
  overheadBar(-.565,s*.090,.295,-.420,s*.092,.595,.020,darkMetal)
  overheadBar(-.520,s*.090,.390,-.450,s*.092,.535,.034,v1?0x3b4248:alloyCol)
 }
 B(.482,0,.562,.056,.172,.044,darkMetal,cornice)
 overheadBar(.455,0,.720,.380,0,1.035,.062,darkTrim)
 overheadBar(-.140,.115,.165,-.240,.215,.0115,.022,darkMetal)

 // 车架、脚踏板与电池盒轮廓（version 0 露电池盒+管架13盒；version 1 包覆裙板+储物桶12盒）
 if(!v1){
  B(-.010,0,.155,.610,.250,.125,darkTrim,wall)
  B(.010,0,.280,.570,.310,.026,rubberCol,wall)
  B(-.225,0,.300,.165,.210,.312,darkTrim,wall)
  for(let s of duo){
   B(-.010,s*.140,.172,.570,.036,.098,paint,cornice)
   B(-.010,s*.160,.212,.450,.010,.024,paintHi,cornice)
   overheadBar(.250,s*.095,.270,.420,s*.065,.680,.032,darkMetal)
   overheadBar(-.240,s*.095,.320,-.440,s*.095,.615,.030,darkMetal)
   B(-.230,s*.185,.215,.048,.075,.024,alloyCol,cornice)
  }
 }else{
  B(-.010,0,.150,.630,.270,.072,darkTrim,wall)
  B(.020,0,.276,.560,.340,.028,rubberCol,wall)
  B(.295,0,.270,.085,.330,.065,darkTrim,wall)
  B(-.230,0,.295,.190,.260,.348,darkTrim,wall)
  for(let s of duo){
   B(.010,s*.158,.188,.620,.056,.106,paint,cornice)
   overheadBar(-.180,s*.148,.255,-.450,s*.138,.570,.068,paint)
   overheadBar(-.200,s*.172,.310,-.580,s*.148,.575,.026,darkTrim)
   B(-.270,s*.182,.265,.085,.042,.030,alloyCol,cornice)
  }
 }

 // 座垫（座面约.735，与后轮间留真实通透空隙）、后尾板、扶手与尾灯（v0 11盒；v1 13盒）
 if(!v1){
  B(-.390,0,.606,.460,.230,.040,darkTrim,wall)
  B(-.185,0,.644,.140,.180,.082,seatCol,wall)
  B(-.400,0,.644,.340,.255,.091,seatCol,wall)
  B(-.585,0,.654,.095,.230,.088,seatCol,wall)
  for(let s of duo){
   B(-.410,s*.125,.578,.390,.034,.070,paint,cornice)
   overheadBar(-.570,s*.112,.635,-.745,s*.102,.678,.022,darkMetal)
  }
  B(-.750,0,.666,.024,.225,.024,darkMetal,cornice)
  B(-.628,0,.582,.048,.155,.052,darkTrim,wall)
  B(-.656,0,.590,.016,.135,.034,tailRed,0)
 }else{
  B(-.290,0,.642,.340,.270,.093,seatCol,wall)
  B(-.575,0,.666,.280,.245,.090,seatCol,wall)
  for(let s of duo){
   B(-.370,s*.142,.548,.350,.052,.105,paint,cornice)
   B(-.635,s*.114,.592,.250,.048,.082,paintHi,cornice)
   overheadBar(-.670,s*.108,.682,-.825,s*.094,.715,.026,alloyCol)
   B(-.762,s*.080,.606,.026,.042,.046,turnAmber,0)
  }
  B(-.830,0,.702,.034,.212,.026,alloyCol,cornice)
  B(-.620,0,.630,.285,.185,.042,darkTrim,wall)
  B(-.772,0,.600,.032,.112,.058,tailRed,0)
 }

 // 前后阶梯弧形轮罩挡泥板 + 小蓝色尾牌与反光片（13盒）
 const fw=v1?.116:.098,rw=v1?.114:.102
 const fFendCol=v1?paint:darkTrim,rFendCol=v1?paintLo:darkTrim
 B(axleX,0,.556,.210,fw,.026,fFendCol,cornice)
 B(.774,0,.518,.145,fw-.006,.042,fFendCol,cornice)
 B(.888,0,.464,.094,fw-.016,.058,fFendCol,cornice)
 B(.448,0,.516,.118,fw-.008,.044,fFendCol,cornice)
 B(.525,0,.568,.090,.084,.024,darkMetal,wall)
 B(-.390,0,.525,.175,rw-.012,.058,darkTrim,wall)
 B(-.595,0,.556,.270,rw,.026,rFendCol,cornice)
 B(-.788,0,.506,.135,rw,.054,rFendCol,cornice)
 B(-.884,0,.370,.062,rw,.140,darkTrim,wall)
 B(-.910,0,.260,.028,rw-.008,.120,darkTrim,wall)
 B(-.931,0,.288,.014,.142,.092,plateBlue,cornice)
 B(-.941,0,.322,.006,.104,.022,0xf2f6fa,cornice)
 B(-.922,0,.398,.014,.056,.020,0xd83228,cornice)

 // 前挡板、内护膝板与前大灯/日行灯（v0 10盒；v1 11盒）
 B(.295,0,.290,.075,v1?.350:.290,.295,darkTrim,wall)
 B(.370,0,.575,.095,v1?.380:.310,.365,darkTrim,wall)
 B(.315,0,.720,.028,.145,.115,tint(darkTrim,1.24),wall)
 if(!v1){
  B(.495,0,.595,.175,.300,.155,paint,cornice)
  B(.465,0,.748,.155,.280,.195,paintHi,cornice)
  for(let s of duo)overheadBar(.310,s*.145,.330,.445,s*.148,.915,.042,paintLo)
  B(.562,0,.625,.048,.135,.265,darkTrim,wall)
  B(.593,0,.735,.022,.118,.088,headLight,0)
  B(.590,0,.688,.018,.138,.022,0xcceeff,0)
 }else{
  B(.515,0,.595,.215,.360,.165,paint,cornice)
  B(.555,0,.586,.145,.230,.020,darkTrim,wall)
  B(.485,0,.758,.195,.350,.190,paintHi,cornice)
  for(let s of duo){
   overheadBar(.320,s*.180,.330,.460,s*.182,.920,.056,paintLo)
   B(.612,s*.110,.695,.026,.044,.125,0xf2f8ff,0)
  }
  B(.602,0,.628,.056,.145,.275,darkTrim,wall)
 }

 // 仪表龙头罩、车把、握把、刹把与后视镜（含镜总宽.775，顶高<=1.336；v0 17盒；v1 18盒）
 if(!v1){
  B(.390,0,1.045,.095,.165,.058,darkTrim,wall)
  B(.352,0,1.062,.028,.125,.036,0x7bd8e8,0)
  B(.425,0,1.075,.065,.175,.055,paint,cornice)
 }else{
  B(.415,0,.985,.185,.340,.125,paint,cornice)
  B(.512,0,1.005,.026,.190,.082,headLight,0)
  B(.335,0,1.025,.055,.240,.078,darkTrim,wall)
  B(.435,0,1.110,.052,.230,.095,0x3b4d5a,0)
 }
 for(let s of duo){
  overheadBar(.380,s*.035,1.032,.332,s*.232,1.045,.028,v1?alloyCol:darkMetal)
  overheadBar(.332,s*.232,1.045,.308,s*.352,1.042,.036,rubberCol)
  B(.338,s*.214,1.020,.050,.050,.054,darkTrim,wall)
  B(.372,s*.284,1.028,.018,.112,.016,alloyCol,cornice)
  overheadBar(.346,s*.205,1.062,.372,s*.322,1.258,.014,v1?alloyCol:darkMetal)
  if(!v1){
   B(.378,s*.3385,1.240,.030,.098,.096,darkTrim,cornice)
   B(.360,s*.3385,1.249,.010,.080,.078,mirrorGlass,0)
  }else{
   B(.382,s*.325,1.250,.032,.125,.082,paint,cornice)
   B(.363,s*.325,1.258,.010,.106,.066,mirrorGlass,0)
  }
 }
}

// 鸿远楼前红白黑山地车（局部 +x 为车头，两轮中点在 x=z=0，地面 y=0）
function hyTrailBike(c=0xd83b32){
 const frameRed=c||0xd83b32,frameWhite=0xf2f1ec,frameBlack=0x23262b
 const tireFront=0x24272b,tireRear=0x1e2125,rimBright=0xe2e5e8
 const metalDark=0x484e56,metalLight=0xaeb5bc,cableCol=0x1b1d21
 const rx=-.629,fx=.629,cy=.362,rad=.362,c16=cos(PI/16)

 // 16 边细圆环（底边与前后外缘精确落于地面与半径边界，奇偶微差防共面闪烁）
 function wheelRing(cx,rOuter,g,col){
  const r=(rOuter-g*.5)/c16
  for(let i=0;i<16;i++){
   const a0=(i+.5)*TAU/16,a1=(i+1.5)*TAU/16
   overheadBar(cx+cos(a0)*r,0,cy+sin(a0)*r,cx+cos(a1)*r,0,cy+sin(a1)*r,i%2?g:g-.002,col)
  }
 }
 // 6 根穿心直径构成 12 根辐条，交错微小 z 偏置避免花鼓处闪烁
 function wheelSpokes(cx,r,zOff,col){
  for(let i=0;i<6;i++){
   const a=i*PI/6+PI/12,dx=cos(a)*r,dy=sin(a)*r,z=(i%2?1:-1)*zOff
   overheadBar(cx-dx,z,cy-dy,cx+dx,z,cy+dy,.01,col)
  }
 }
 // 分段配色管件（用于红白黑相间车架）
 function segBar(x0,z0,y0,x1,z1,y1,g,stops){
  for(let i=0;i<stops.length;i++){
   const [t0,t1,col]=stops[i],gg=i%2?g-.002:g
   overheadBar(
    x0+(x1-x0)*t0,z0+(z1-z0)*t0,y0+(y1-y0)*t0,
    x0+(x1-x0)*t1,z0+(z1-z0)*t1,y0+(y1-y0)*t1,
    gg,col
   )
  }
 }

 // 前轮：较纤细黑胎暗圈、亮银辐条、简洁花鼓与左侧刹车卡钳
 wheelRing(fx,rad,.048,tireFront)
 wheelSpokes(fx,.32,.005,0xc6ccd2)
 B(fx,0,cy-.02,.04,.114,.04,0x5a6168)
 B(fx-.031,-.058,cy+.02,.036,.03,.046,frameBlack)

 // 后轮：略宽黑胎 + 实拍可见的明亮银白内圈 + 钢色辐条、飞轮与左卡钳
 wheelRing(rx,rad,.056,tireRear)
 wheelRing(rx,.309,.024,rimBright)
 wheelSpokes(rx,.292,.006,0x9aa2aa)
 B(rx,0,cy-.021,.042,.122,.042,metalDark)
 B(rx,.045,cy-.04,.08,.016,.08,0x555b62)
 B(rx,.054,cy-.028,.056,.014,.056,0x9aa1a8)
 B(rx+.027,-.058,cy+.036,.038,.03,.044,frameBlack)

 // 车架关键节点（硬尾山地车几何，保持前后三角大面积镂空）
 const bbx=-.145,bby=.315
 const stx=-.295,sty=.805
 const jtx=-.277,jty=.746
 const spx=-.338,spy=.947
 const fax=.502,fay=.729
 const htbx=.464,htby=.838
 const httx=.419,htty=.969
 const dtx=.456,dty=.862
 const ttx=.429,tty=.940

 // 红白黑相间车架
 overheadBar(htbx,0,htby,httx,0,htty,.042,frameWhite)
 overheadBar(httx,0,htty,.409,0,.998,.034,frameBlack)
 segBar(ttx,0,tty,jtx,0,jty,.036,[[0,.34,frameRed],[.34,.74,frameWhite],[.74,1,frameBlack]])
 segBar(dtx,0,dty,bbx,0,bby,.044,[[0,.33,frameWhite],[.33,.70,frameRed],[.70,1,frameBlack]])
 segBar(bbx,0,bby,stx,0,sty,.036,[[0,.32,frameBlack],[.32,.72,frameWhite],[.72,1,frameRed]])
 B(bbx,0,bby-.026,.052,.088,.052,frameBlack)
 for(const s of duo){
  segBar(jtx,s*.032,jty,rx,s*.060,cy,.02,[[0,.52,frameWhite],[.52,1,frameBlack]])
  overheadBar(bbx,s*.034,bby,rx,s*.060,cy,.022,frameBlack)
 }
 B(-.361,0,.643,.022,.078,.022,frameBlack)
 B(stx,0,sty-.014,.046,.046,.028,frameBlack)
 overheadBar(stx,0,sty,spx,0,spy,.026,frameBlack)

 // 双侧避震前叉：上深色内管、下白色外筒、叉肩与叉桥
 B(htbx,0,htby-.017,.054,.132,.034,frameBlack)
 B(fax,0,fay-.012,.03,.128,.026,frameBlack)
 for(const s of duo){
  overheadBar(htbx,s*.056,htby,fax,s*.056,fay,.024,metalDark)
  overheadBar(fax,s*.056,fay,fx,s*.056,cy,.032,frameWhite)
 }

 // 把立、微抬车把、把套、双侧刹把与车头线管（13 盒，最高约 1.08m）
 overheadBar(.411,0,.992,.476,0,1.042,.03,frameBlack)
 for(const s of duo){
  overheadBar(.476,0,1.042,.432,s*.315,1.066,.022,0x2d3238)
  overheadBar(.449,s*.195,1.057,.432,s*.315,1.066,.032,0x1c1e22)
  B(.458,s*.172,1.035,.038,.034,.036,frameBlack)
  overheadBar(.472,s*.176,1.050,.514,s*.258,1.032,.012,metalLight)
 }
 overheadBar(.468,-.165,1.042,.538,-.078,.942,.01,cableCol)
 overheadBar(.538,-.078,.942,.432,-.022,.840,.01,cableCol)
 overheadBar(.468,.165,1.042,.532,.072,.928,.01,cableCol)
 overheadBar(.532,.072,.928,.494,.026,.770,.01,cableCol)

 // 黑白坐垫与导轨（5 盒，顶高约 1.00m）
 for(const s of duo)overheadBar(-.395,s*.026,.960,-.275,s*.022,.958,.01,metalDark)
 B(-.382,0,.956,.145,.138,.034,0x1f2226)
 B(-.252,0,.958,.125,.068,.028,0x1f2226)
 B(-.335,0,.990,.210,.056,.012,frameWhite)

 // 牙盘、曲柄、两侧脚蹬、链条与后拨（17 盒，传动位于右侧 +z）
 const crR=.078,crG=.016
 for(let i=0;i<6;i++){
  const a0=i*TAU/6,a1=(i+1)*TAU/6
  overheadBar(bbx+cos(a0)*crR,.056,bby+sin(a0)*crR,bbx+cos(a1)*crR,.056,bby+sin(a1)*crR,i%2?crG:crG-.002,0x343940)
 }
 overheadBar(bbx,.072,bby,bbx+.132,.072,bby-.105,.022,frameBlack)
 overheadBar(bbx,-.072,bby,bbx-.132,-.072,bby+.105,.022,frameBlack)
 B(bbx+.132,.090,bby-.113,.016,.044,.016,0x8f969e)
 B(bbx+.132,.132,bby-.117,.088,.076,.024,0x202327)
 B(bbx-.132,-.090,bby+.097,.016,.044,.016,0x8f969e)
 B(bbx-.132,-.132,bby+.093,.088,.076,.024,0x202327)
 overheadBar(bbx,.056,bby+.076,rx,.054,cy+.036,.012,0x3b4047)
 overheadBar(bbx,.056,bby-.076,rx+.016,.068,cy-.126,.012,0x3b4047)
 overheadBar(rx,.064,cy,rx-.034,.070,cy-.062,.018,0x26292e)
 overheadBar(rx-.034,.070,cy-.062,rx+.016,.070,cy-.126,.016,frameBlack)
 B(rx+.016,.070,cy-.144,.036,.016,.036,0x3b4047)

 // 左侧后支撑与落地支脚（3 盒，底面精确落于地面 y=0）
 B(-.555,-.058,.340,.044,.030,.046,frameBlack)
 overheadBar(-.555,-.062,.352,-.455,-.195,.016,.02,frameBlack)
 B(-.455,-.195,0,.042,.048,.022,0x1a1c20)
}

// 东17三花猫背后及两侧的八角金盘阔叶丛（仅植物，局部坐标以猫身中心地面为原点，+z 朝向猫头与镜头）
function leafyCorner17(){
 const cBark=0x4b5234,cStem=0x446830,cPet=0x5d873b
 const cInk=0x164427,cDeep=0x1f5c32,cMid=0x2f783b,cBright=0x4d9741,cLime=0x7db942,cBud=0x9acc4e

 // 掌状分裂叶辅助：沿局部倾斜叶面按放射裂片拼出下垂台阶轮廓，旋转仅绕 y 轴
 // detail: 2=全裂片两段(7裂另加掌心亮脉), 1=前中3裂两段/后2裂单段, 0=全单段
 function palmLeaf(cx,cz,cy,R,yaw,tilt,nLobes,detail,cols){
  const fx=sin(yaw),fz=cos(yaw),rx=cos(yaw),rz=-sin(yaw)
  const ct=cos(tilt),st=sin(tilt),droop=0.14/max(R,0.1)
  const phis=nLobes===7?[-2.08,-1.38,-0.68,0,0.68,1.38,2.08]:nLobes===5?[-1.95,-0.96,0,0.96,1.95]:[-1.35,-0.45,0.45,1.35]
  const lens=nLobes===7?[0.64,0.84,0.96,1,0.96,0.84,0.64]:nLobes===5?[0.68,0.9,1,0.9,0.68]:[0.8,1,0.98,0.78]

  // 掌心基板
  const hubD=max(0.036,R*0.36*ct+0.02),hubH=max(0.024,R*0.28*st+0.016)
  B(cx,cz,cy-hubH*0.5,R*0.4,hubD,hubH,cols[0],2,0,yaw)
  // 大型主叶掌心亮黄绿放射脉点
  if(detail===2&&nLobes===7){
   const vh=max(0.02,R*0.16*st+0.012)
   B(cx+fx*0.012,cz+fz*0.012,cy+0.014,R*0.22,max(0.028,R*0.2*ct+0.012),vh,cols[3],2,0,yaw)
  }

  function seg(phi,rMid,segL,w,col,eps){
   const u=sin(phi)*rMid,v=cos(phi)*rMid
   const px=cx+u*rx+v*ct*fx,pz=cz+u*rz+v*ct*fz
   const py=cy-v*st-droop*rMid*rMid+eps
   const ux=sin(phi)*rx+cos(phi)*ct*fx,uz=sin(phi)*rz+cos(phi)*ct*fz
   const d=max(0.022,segL*hypot(ux,uz)+0.008)
   const h=max(0.022,segL*abs(cos(phi))*st*0.92+0.018)
   B(px,pz,py-h*0.5,w,d,h,col,2,0,atan2(ux,uz))
  }

  const wBase=(nLobes===7?0.235:0.255)*R,wTip=(nLobes===7?0.13:0.145)*R
  for(let i=0;i<phis.length;i++){
   const phi=phis[i],L=R*lens[i],eps=(i%2)*0.004
   const twoSeg=detail===2||(detail===1&&abs(phi)<1.5)
   const inCol=i%2===0?cols[1]:cols[2]
   const outCol=(i===1||i===3||i===4)?cols[3]:cols[2]
   if(twoSeg){
    seg(phi,0.44*L,0.46*L,wBase,inCol,eps)
    seg(phi,0.83*L,0.36*L,wTip,outCol,eps)
   }else{
    seg(phi,0.57*L,0.72*L,wBase*0.76,i%2?cols[2]:cols[1],eps)
   }
  }
 }

 // 三株根茎（根部均在 |x|<0.5, z∈[-0.54,-0.42]）
 // 株1：左侧主株
 B(-0.34,-0.48,0,0.044,0.044,0.08,cBark,2)
 overheadBar(-0.34,-0.48,0.06,-0.4,-0.47,0.44,0.036,cBark)
 overheadBar(-0.4,-0.47,0.42,-0.42,-0.42,0.82,0.03,cStem)
 // 株2：中后主株
 B(0.04,-0.5,0,0.042,0.042,0.08,cBark,2)
 overheadBar(0.04,-0.5,0.06,0.08,-0.51,0.46,0.034,cBark)
 overheadBar(0.08,-0.51,0.44,0.03,-0.47,0.84,0.028,cStem)
 // 株3：右侧主株
 B(0.36,-0.46,0,0.044,0.044,0.08,cBark,2)
 overheadBar(0.36,-0.46,0.06,0.44,-0.47,0.46,0.036,cBark)
 overheadBar(0.44,-0.47,0.44,0.42,-0.4,0.84,0.03,cStem)

 // 上层靠镜头垂落阔叶（末端全部高于 y=0.865，z<=+0.07）
 // 左上特大垂叶（亮脉+深翠掌裂，呼应实拍左上主叶）
 overheadBar(-0.42,-0.42,0.82,-0.34,-0.15,1.13,0.022,cPet)
 palmLeaf(-0.34,-0.15,1.13,0.25,0.22,0.72,7,2,[cLime,cDeep,cMid,cBright])

 // 右上特大墨绿垂叶（深裂下垂，呼应实拍右上主叶）
 overheadBar(0.42,-0.4,0.84,0.34,-0.14,1.12,0.022,cStem)
 palmLeaf(0.34,-0.14,1.12,0.25,-0.24,0.78,7,2,[cMid,cInk,cDeep,cLime])

 // 顶部居中嫩黄绿叠叶（形成浓淡交替层次）
 overheadBar(0.03,-0.47,0.84,0.03,-0.22,1.17,0.02,cPet)
 palmLeaf(0.03,-0.22,1.17,0.19,-0.08,0.65,5,2,[cBud,cBright,cLime,cBud])

 // 右上角亮绿迎光叶
 overheadBar(0.42,-0.4,0.84,0.56,-0.25,1.15,0.019,cPet)
 palmLeaf(0.56,-0.25,1.15,0.16,-0.48,0.56,5,1,[cLime,cMid,cBright,cLime])

 // 后侧上层衬底叶（丰富侧视与背面叶冠）
 overheadBar(-0.42,-0.42,0.82,-0.53,-0.58,1.04,0.02,cStem)
 palmLeaf(-0.53,-0.58,1.04,0.18,0.65,0.55,5,0,[cDeep,cInk,cDeep,cMid])

 overheadBar(0.03,-0.47,0.84,0.02,-0.64,1.08,0.02,cStem)
 palmLeaf(0.02,-0.64,1.08,0.18,2.95,0.45,5,0,[cMid,cDeep,cMid,cBright])

 // 中层猫后及左右两侧阔叶（均退在 z<=-0.27，避开猫身）
 // 左侧下垂掌裂叶（叶尖受光泛黄绿）
 overheadBar(-0.4,-0.47,0.44,-0.54,-0.42,0.77,0.02,cStem)
 palmLeaf(-0.54,-0.42,0.77,0.2,0.42,0.92,5,2,[cMid,cInk,cBright,cLime])

 // 猫耳正后方墨绿衬叶
 overheadBar(0.08,-0.51,0.46,-0.07,-0.5,0.66,0.019,cStem)
 palmLeaf(-0.07,-0.5,0.66,0.18,0.12,0.82,5,1,[cDeep,cInk,cDeep,cMid])

 // 右中后暗绿叠叶
 overheadBar(0.44,-0.47,0.46,0.54,-0.57,0.78,0.019,cStem)
 palmLeaf(0.54,-0.57,0.78,0.17,-0.68,0.65,5,1,[cDeep,cInk,cMid,cDeep])

 // 右侧横展阔叶
 overheadBar(0.44,-0.47,0.44,0.55,-0.46,0.45,0.019,cStem)
 palmLeaf(0.55,-0.46,0.45,0.18,-0.45,0.52,5,1,[cMid,cDeep,cMid,cBright])

 // 低层两侧嫩叶与猫后萌芽丛
 // 左下受光嫩叶
 overheadBar(-0.37,-0.48,0.22,-0.55,-0.45,0.34,0.017,cPet)
 palmLeaf(-0.55,-0.45,0.34,0.16,0.52,0.54,5,1,[cBud,cBright,cLime,cBud])

 // 猫右后嫩黄绿小芽叶两簇
 overheadBar(0.08,-0.51,0.44,0.23,-0.44,0.54,0.016,cPet)
 palmLeaf(0.23,-0.44,0.54,0.14,-0.18,0.58,4,0,[cBud,cBright,cLime,cBud])

 overheadBar(0.06,-0.5,0.18,0.22,-0.44,0.3,0.016,cPet)
 palmLeaf(0.22,-0.44,0.3,0.13,0.25,0.48,4,0,[cLime,cMid,cBright,cLime])

 // 左后下暗绿衬底叶
 overheadBar(-0.36,-0.48,0.2,-0.28,-0.6,0.26,0.016,cStem)
 palmLeaf(-0.28,-0.6,0.26,0.14,0.15,0.42,4,0,[cDeep,cInk,cDeep,cMid])

 for(let s of duo){
  overheadBar(.271*s,-.454,.527,.227*s,-.074,.894,.021,cStem)
  palmLeaf(.227*s,-.074,.894,.223,-.57*s,.955,7,2,s<0?[cBright,cMid,cBright,cLime]:[cMid,cInk,cDeep,cMid])
  overheadBar(s*.41,-.38,.359,.33*s,-.037,.54,.017,cDeep)
  palmLeaf(.33*s,-.037,.54,.165,-.414*s,.926,5,1,[cLime,cBright,cMid,cBright])
 }
 // 枝杈萌芽嫩心（细柄托起初展黄绿小叶）
 overheadBar(-0.42,-0.42,0.82,-0.37,-0.38,0.91,0.014,cLime)
 B(-0.39,-0.37,0.9,0.036,0.068,0.032,cBud,2,0,0.48)
 B(-0.34,-0.37,0.91,0.034,0.064,0.03,cLime,2,0,-0.42)

 overheadBar(0.03,-0.47,0.84,0.12,-0.41,0.93,0.014,cLime)
 B(0.1,-0.4,0.92,0.034,0.066,0.03,cBud,2,0,0.35)
 B(0.15,-0.4,0.93,0.034,0.062,0.028,cBright,2,0,-0.52)
}

function nanYuanThreshold(w,d){
 // 南苑的西边楼梯口。门楣不是整片灰板，红瓦雨篷下有向外折开的黑色栅门。
 const black=0x313534,frame=0x4b5457,ash=0x9f978a
 const width=w+.388
 B(0,d+.025,.123,w*.799,.093,2.443,0x232d2c)
 B(0,d+.11,2.046,w*.763,.134,.498,0x41575e,51,.38)
 B(0,d+.121,2.015,w*.804,.14,.082,frame)
 for(let s of duo){
  B(s*w*.425,d+.161,.08,.143,.318,2.735,0xd1cbc0,stone)
  B(s*w*.363,d+.131,.117,.063,.17,2.043,black)
  // 内玻璃门和两边金属门框。
  B(s*w*.182,d+.106,.194,w*.346,.141,1.807,0x465b5e,pane,.253)
  B(s*.035,d+.174,.152,.046,.091,1.936,frame)
  B(s*.107,d+.233,.934,.036,.058,.344,0xbaa983)
  at(s*(w*.386),d+.251,.983*s,()=>{
   for(let j=0;j<9;j++)B(-s*(.02+.096*j),0,.148,.022,.038,1.893,black)
   for(let y of [.162,.396,1.169,1.925,2.019])B(-s*.394,0,y,.827,.061,.038,black)
   B(-s*.784,.023,.934,.058,.059,.213,ash)
  })
  // 两片石质侧板和从墙上挑出的扁铁。
  B(s*(width*.5-.05),d+.513,2.305,.133,1.038,.679,0xe1d8c4,stone)
  B(s*w*.427,d+.396,2.421,.086,1.051,.083,0x66635a)
  overheadBar(s*w*.429,d+.078,1.974,s*w*.429,d+.87,2.417,.061,0x6e665d)
 }
 B(0,d+.046,2.484,width,.271,.08,0xa47858)
 // 红瓦檐按现场照片的小坡度，边缘有细齿和一层半圆形收边。
 for(let j=0;j<6;j++){
  let z=d+.078+j*.166,y=2.899-j*.0637
  B(0,z,y,width-.085,.211,.083,j%2?0xa3543f:0xb2654a,pantile,.77)
  for(let i=0;i<15;i++)B((i-7)*(width-.186)/15,z+.038,y+.055,.067,.199,.058,0xc68159,6)
 }
 B(0,d+.952,2.518,width-.109,.152,.096,0x95513e)
 B(0,d+.562,2.474,.452,.215,.051,0xffecc1,bulb,.632)
 // 两枚墨绿色凸字分别立在墙面，上方紧接楼梯平台带窗。
 for(let k=0;k<2;k++){
  let x=(k-.5)*.65,t=k?'苑':'南'
  lettering(x+.023,d+.042,3.334,t,.522,.489,0x8d8775)
  lettering(x,d+.069,3.361,t,.526,.495,0x356453)
 }
 B(0,d+.469,.007,w+.139,1.187,.134,0xb8aea2,stone)
 B(0,d+.987,.121,w+.176,.139,.031,0x827765,6)
 B(-w*.461,d+.251,1.359,.276,.215,.427,0xe4e2d3,6)
 B(-w*.461,d+.368,1.625,.199,.037,.087,0x9b4334)
 B(w*.475,d+.267,1.298,.306,.226,.638,0x666661,6)
 B(w*.475,d+.383,1.537,.22,.057,.287,0x263638)
 B(w*.475,d+.424,1.676,.163,.042,.094,0x8ca9a6,bulb,.431)
}

// 研南门口的矮墙和楼上每开间一组的回字透气砖。对照竣工图北立面。
function nanYuanRail(w,bays,y,depth,i,j){
 let cap=0xb7b8ad
 if(!j){
  B(0,depth*.467,.013,w-.398,depth-.014,.126,0xb7afa5,stone)
  B(0,depth-.065,.098,w-.207,.179,.268,0xadaeaa,stone)
  B(0,depth-.074,.357,w-.184,.171,.716,0xece9df)
  B(0,depth-.06,1.061,w-.082,.267,.094,cap,6)
  for(let u of duo){
   B(u*(w*.5-.188),depth*.5,.126,.167,depth,1.012,0xe7e3d9)
   B(u*(w*.5-.18),depth*.461,1.04,.236,depth-.153,.105,cap,6)
  }
  if(i===2){
   for(let k of [-1,0,1])nanYuanDrying(k*(w-.766)/3,depth*.695,3.212,1-k)
  }else{
   B(0,depth*.775,2.766,w-.37,.056,.068,0x64645e)
   for(let u of duo)B(u*(w*.5-.686),depth*.776,2.686,.049,.053,.553,0x545d5d)
  }
  if(i===4){
   B(0,depth-.057,1.149,w-.261,.074,2.068,0x6e7676,52,.777)
   B(0,depth-.058,2.18,w-.216,.124,.039,0x818887)
   B(.205,depth-.041,1.112,.076,.132,2.089,0x808886)
  }
  return
 }
 const lift=y+.767,d=depth+.036,stain=0x77786e,tile=0xd2d0c8
 for(let k=0;k<bays;k++){
  let x=(k+.5-bays*.5)*(w-.726)/bays
  B(x,d,lift,1.53,.044,.304,0x444b4d)
  for(let u of [-1,0,1]){
   let a=x+u*.487
   B(a-.174,d+.034,lift+.071,.06,.073,.239,tile)
   B(a+.178,d+.037,lift+.074,.06,.075,.239,tile)
   B(a,d+.035,lift+.054,.401,.067,.055,tile)
   B(a,d+.031,lift+.212,.199,.079,.039,stain)
   B(a,d+.032,lift+.201,.04,.076,.085,tile)
  }
 }
 B(0,depth+.032,y+1.09,w-.497,.223,.07,cap,6)
}

// 本研南一层走廊顶板吊装晾衣杆、圆形夹子晾晒架与长袖衣物（默认 kind=0 对应实拍，1/2 减少件数并换白蓝色）
function nanYuanDrying(x,z,y,kind=0){
 at(x,z,0,()=>{
  const mode=((kind|0)%3+3)%3
  const rodCol=0xb8bec2,ironCol=0x8e959a,ironDark=0x666d73
  const rackWhite=0xf1f0e8,rackShade=0xdeddd4

  // 1. 楼板底面吊装横杆（两端吊杆、顶板法兰、抱箍与短斜撑）
  B(0,0,-.436,2.90,.026,.026,rodCol)
  for(const s of duo){
   B(s*1.26,0,-.024,.088,.088,.024,ironDark)
   B(s*1.26,0,-.440,.022,.022,.416,ironCol)
   B(s*1.26,0,-.448,.042,.042,.048,ironDark)
   overheadBar(s*1.26,0,-.190,s*1.12,0,-.418,.014,ironDark)
  }

  // 空衣架（钩头、斜肩与下横档）
  function emptyHanger(hx,hz,ang,col){
   at(hx,hz,ang,()=>{
    B(0,0,-.466,.014,.042,.064,col)
    overheadBar(0,0,-.464,-.172,0,-.550,.013,col)
    overheadBar(0,0,-.464,.172,0,-.550,.013,col)
    B(0,0,-.560,.348,.013,.013,col)
   })
  }

  // 长袖带袖口上衣（衣架挂钩、领口微凹、衣身垂褶及左右微斜长袖与收窄袖口）
  function longSleeveShirt(hx,hz,ang,main,shade,light,cuff,hanger){
   at(hx,hz,ang,()=>{
    B(0,0,-.466,.016,.044,.064,hanger)
    B(0,0,-.528,.014,.014,.064,hanger)
    overheadBar(0,0,-.522,-.205,0,-.602,.015,hanger)
    overheadBar(0,0,-.522,.205,0,-.602,.015,hanger)
    B(-.122,0,-.648,.148,.062,.056,main)
    B(.122,0,-.648,.148,.062,.056,main)
    B(0,-.020,-.648,.112,.020,.044,shade)
    B(0,0,-.908,.368,.068,.262,main)
    B(0,.004,-1.148,.392,.074,.244,main)
    B(0,.005,-1.186,.398,.080,.040,shade)
    B(-.072,.038,-1.135,.078,.022,.435,light)
    B(.082,.037,-1.115,.068,.020,.395,shade)
    B(-.228,.004,-.875,.098,.060,.255,main,0,0,.09)
    B(-.258,.010,-1.165,.088,.054,.295,light,0,0,.13)
    B(-.268,.012,-1.235,.072,.048,.074,cuff,0,0,.13)
    B(.228,-.003,-.885,.098,.060,.265,shade,0,0,-.07)
    B(.254,-.007,-1.175,.088,.054,.295,main,0,0,-.11)
    B(.263,-.009,-1.245,.072,.048,.074,cuff,0,0,-.11)
   })
  }

  // 对折搭挂在衣架上的毛巾（前后两片自然错层与浅色装饰条）
  function drapedTowel(hx,hz,ang,w,len,mainCol,shadeCol,stripeCol,hangerCol){
   at(hx,hz,ang,()=>{
    B(0,0,-.466,.015,.042,.062,hangerCol)
    overheadBar(0,0,-.464,-w*.52,0,-.555,.013,hangerCol)
    overheadBar(0,0,-.464,w*.52,0,-.555,.013,hangerCol)
    B(0,0,-.576,w,.052,.032,mainCol)
    B(0,.017,-.574-len,w,.022,len,mainCol)
    B(0,-.017,-.574-len*.92,w*.98,.022,len*.92,shadeCol)
    B(0,.022,-.574-len+.08,w+.004,.018,.052,stripeCol)
    B(0,.017,-.574-len-.024,w+.002,.024,.026,shadeCol)
   })
  }

  // 圆形带夹子白色晾晒架（长吊杆稍低、八段圆环、四根斜拉辐条、夹挂小件与毛巾）
  function clipRack(rx,rz,radius,ringY,hubY,hubCol,items,towels,emptyClips){
   B(rx,0,-.462,.020,.044,.060,rackShade)
   overheadBar(rx,0,-.460,rx,rz,hubY+.032,.014,rackShade)
   B(rx,rz,hubY,.064,.064,.040,hubCol)
   const segW=2*(radius+.01)*Math.tan(PI/8)+.006
   for(let i=0;i<8;i++){
    const t=i*PI/4+.18,eps=(i%2)*.002
    B(rx+sin(t)*radius,rz+cos(t)*radius,ringY+eps,segW,.020,.024-eps*2,i%2?rackWhite:rackShade,0,0,t)
   }
   for(let i=0;i<4;i++){
    const t=i*H+.35
    overheadBar(rx+sin(t)*.024,rz+cos(t)*.024,hubY+.014,rx+sin(t)*(radius-.008),rz+cos(t)*(radius-.008),ringY+.016,.011,rackShade)
   }
   for(const [ang,yawOff,w,d,len,col,accCol,accH,clipCol] of items){
    const px=rx+sin(ang)*radius,pz=rz+cos(ang)*radius
    B(px,pz,ringY-.054,.018,.026,.058,clipCol,0,0,ang)
    B(px,pz,ringY-.052-len,w,d,len,col,0,0,ang+yawOff)
    if(accCol)B(px,pz,ringY-.052-len-accH+.004,w+.004,d+.004,accH,accCol,0,0,ang+yawOff)
   }
   for(const [ang,yawOff,w,len1,len2,col1,col2,stripeCol,clipCol] of towels){
    const px=rx+sin(ang)*radius,pz=rz+cos(ang)*radius
    const ox=sin(ang)*.012,oz=cos(ang)*.012
    B(px,pz,ringY-.054,.020,.028,.058,clipCol,0,0,ang)
    B(px,pz,ringY-.052-len1,w,.026,len1,col1,0,0,ang+yawOff)
    B(px+ox,pz+oz,ringY-.050-len1-len2,w+.006,.028,len2+.004,col2,0,0,ang+yawOff*1.3)
    B(px+ox,pz+oz,ringY-.050-len1-len2+.055,w+.010,.032,.044,stripeCol,0,0,ang+yawOff*1.3)
   }
   for(const [ang,clipCol] of emptyClips){
    B(rx+sin(ang)*radius,rz+cos(ang)*radius,ringY-.052,.017,.025,.056,clipCol,0,0,ang)
   }
  }

  if(mode===0){
   // 实拍主款式：左圆形白色晾晒架（5件白/浅黄小件+2条毛巾），右粉色长袖带袖口上衣，中间与左端错落空衣架
   emptyHanger(-1.04,0,.32,0xd7d6ce)
   emptyHanger(-.05,0,-.42,0xc5cbd0)
   emptyHanger(.32,0,.38,0xd4c3a4)
   clipRack(-.54,.02,.22,-1.11,-.955,0xeee09c,[
    [-2.15,.14,.135,.024,.23,0xf4f2ea,0xefe19c,.046,0xeee09c],
    [-1.35,-.16,.145,.026,.28,0xeeece4,0xf2e6ac,.052,0xf4f3eb],
    [-.48,.18,.082,.024,.22,0xf6f5ef,0xead98e,.058,0xf4f3eb],
    [-2.92,-.12,.088,.022,.25,0xe8e7de,0xf1e8ba,.044,0xeee09c],
    [.42,-.18,.095,.024,.24,0xf5f4ed,0,0,0xf4f3eb]
   ],[
    [1.18,.12,.165,.31,.24,0xf2eee3,0xe8e3d5,0xead88c,0xf4f3eb],
    [2.22,-.15,.172,.33,.25,0xe4eaef,0xd5dfe7,0xb0c4d4,0xf4f3eb]
   ],[
    [-.92,0xf4f3eb],[-1.75,0xeee09c],[1.70,0xf4f3eb]
   ])
   longSleeveShirt(.86,.01,-.20,0xdc858c,0xc77078,0xe89ba2,0xc36871,0xc9b492)
  }else if(mode===1){
   // 变体1：减少件数并改白蓝色，左侧浅蓝长袖，右侧较稀疏圆形夹架（3件白蓝小件+1条毛巾）
   longSleeveShirt(-.78,.02,.24,0x8ab3d1,0x739cb9,0xa2c6e0,0x6b90ad,0xd8dce0)
   emptyHanger(-.10,0,-.36,0xc9d3dc)
   clipRack(.44,-.02,.19,-1.07,-.925,0xa4c6de,[
    [-1.95,.15,.125,.024,.22,0xf3f6f9,0x9bc0dc,.044,0xa4c6de],
    [-.45,-.14,.088,.024,.24,0xdbe8f2,0xf5f7fa,.048,0xf2f4f7],
    [1.95,.12,.110,.024,.21,0xf1f4f7,0,0,0xa4c6de]
   ],[
    [.85,-.14,.155,.29,.22,0xf2f5f8,0xe3ecf3,0x7fa9cb,0xf2f4f7]
   ],[
    [-1.15,0xf2f4f7],[2.85,0xa4c6de]
   ])
   emptyHanger(1.00,0,.30,0xd6dde3)
  }else{
   // 变体2：最稀疏白蓝组合，左侧白色浅蓝袖口长袖，右侧两只衣架错落搭挂蓝白毛巾
   longSleeveShirt(-.74,.01,-.18,0xf1f3f5,0xdce3ea,0xf8f9fb,0x9ab9d4,0xd4d9de)
   emptyHanger(-.18,0,.36,0xc8d3dc)
   drapedTowel(.22,.02,-.26,.30,.86,0x95bad6,0x7ea5c4,0xedf2f6,0xd5dce2)
   drapedTowel(.70,-.01,.22,.26,.72,0xf2f5f8,0xe2e9f0,0x8cb3d1,0xc6d0d9)
   emptyHanger(1.03,0,-.32,0xd7dde3)
  }
 },y)
}


// 华丰楼、继续教育学院之间的丁字路口，实拍 41:39–42:52。
// 留出石阶前的横向通行空间，两辆斜停的车在北楼转角以内。
function studentsCourt(){
 const iron=0x434243,steel=0x979996,walk=0xabaaa3,curb=0x969995,ivoryC=0xebe8df
 const paint=0xe2b858,stoneC=0xb7b5a7,oxblood=0x79343c
 let saveSeed=seed
 reserve(26.84,-640.11,45.537,25.17)
 reserve(36.827,-653.23,12.98,5.745)
 reserve(33.47,-630.36,28.88,15.789)
 reserve(7.201,-632.891,14.418,10.372)
 const region=[[2.454,-645.859,13.613,-627.449],[22.826,-645.852,33.744,-633.239]]
 const bed=[21.82,-629.634,33.996,-627.569]
 paveCourt(4.771,-645.82,34.274,-627.366,walk,124,[...region,bed],1)
 paveCourt(33.81,-652.691,43.531,-645.421,walk,124,[],1)
 paveCourt(34.274,-645.421,37.476,-627.392,walk,124,[[34.293,-631.874,35.942,-629.563]],1)
 paveCourt(43.149,-647.968,48.979,-623.403,0xa7a69f,124,[[46.393,-641.53,49.217,-623.382]],1)
 paveCourt(43.531,-649.311,65.003,-643.19,0xadaaa2,124,[],1)
 paveCourt(65.003,-649.311,101.112,-645.121,0xadaaa2,124,[],1)
 for(let x of [46.982,53.49]){
  B(x,-645.981,-.013,.516,3.39,.088,0xd3d1c5,6)
 }
 // Reflector and two secondary road drains at the corner.
 function grate(x,z,a){
  at(x,z,a,()=>{
   groundKeep(X,Z,.721,.403,A)
   B(0,0,.025,.656,.351,.054,0x686b69,6)
   for(let i=-3;i<=3;i++)B(i*.08,0,.078,.036,.275,.011,0x343737,6)
  })
 }
 grate(36.757,-632.622,H);grate(14.477,-627.298,0)
 // 41:49 正对学生工作部的黄框。圆角段两根黄线共用一个弯心。
 function line(list){roadStripe(list,.098,paint,null,false)}
 function arc(x,z,r,a,b,n=7){
  return Array.from({length:n+1},(_,i)=>[x+cos(lerp(a,b,i/n))*r,z+sin(lerp(a,b,i/n))*r])
 }
 for(let j=0;j<2;j++){
  let r=3.707+.254*j
  line([[21.689,-630.851+r],...arc(33.752,-630.851,r,H,0),[33.752+r,-634.035]])
  line([[33.925+r,-634.473],[33.925+r,-640.08]]);line([[33.925+r,-644.97],[33.925+r,-650.151]])
  line([[11.131,-630.851+r],[13.257,-630.851+r]])
  // Painted further south in scienceLandscape too.
  line([[22.142-.254*j,-608.68],...arc(25.139,-618.258,3.058+.254*j,PI+.051,PI+H),[36.445,-621.316-.254*j]])

 }
 pavementLabel(27.748,-624.141,4.655,3.559,0,['消防通道','禁止占用'],paint)
 // Rounded granite bollards, with a clear gap for walkers behind each one.
 for(let i=0;i<3;i++)at(14.729+2.793*i,-627.996,0,()=>{
  let c=i===1?0xbab9b0:0xb3b1a6
  groundKeep(X,Z,.765,.765,0)
  for(let [j,w] of [.483,.586,.618,.591,.513,.36].entries()){
   for(let a of [0,PI*.25])B(0,0,.028+.089*j,w,w,.094,tint(c,.885+.032*j),stone,0,a)
  }
  soft(0,0,.87,.87,0,1.052)
 })
 function curbRun(ps,w=.174,y=.192){
  for(let i=1;i<ps.length;i++){
   let [x,z]=ps[i-1],[u,v]=ps[i]
   stroke(x,z,u,v,-.066,w,y+.066,curb,6,.016)
  }
 }
 curbRun([[13.475,-627.742],[13.475,-644.927],[3.083,-644.927]])
 curbRun([[46.413,-641.559],[46.413,-623.218],[48.947,-623.218]])
 hedge(47.193,-641.043,47.193,-623.882,1.394,1.431,0x385b33)
 hedge(47.895,-622.51,47.819,-621.448,1.266,1.299,0x30512d)
 const trim=arc(33.752,-630.851,2.946,H,0)
 curbRun([[21.807,-629.665],[21.807,-627.905],...trim,[36.698,-634.289],[34.186,-634.289]],.152,.178)
 hedge(22.917,-628.823,33.492,-628.823,1.335,.716,0x788437)
 hedge(33.617,-628.867,35.427,-630.684,1.328,.731,0x677d33)
 hedge(35.63,-630.941,35.613,-633.542,1.382,.694,0x6f8640)
 for(let i=0;i<14;i++){
  let x=22.901+.778*i,z=-628.39+.112*cos(i*2)
  B(x,z,.127,.93,.735,.546,i%3===1?0x64632c:0x736c37,2,.364)
  if(i%4!==1)for(let j=0;j<3;j++)B(x+.085*j,z+.182,.722+.055*sin(i+j),.096,.112,.079,j?0xd88991:0xd55d82,2,.031)
 }
 // Silver poster cabinets. The one at the east is seen from the back.
 function board(x,z,a,w,reverse=false){
  at(x,z,a,()=>{
   for(let s of duo){
    B(s*(w*.5-.114),0,-.066,.083,.105,3.815,steel,6)
    B(s*(w*.5-.114),0,-.054,.258,.211,.233,curb,6)
   }
   B(0,0,3.629,w+.184,.381,.119,0xbcbeb6,6)
   B(0,0,1.055,w,.168,2.319,0xb1b0a8,6)
   B(0,.099,1.139,w-.17,.055,2.141,reverse?0x903242:0xb5274d,6)
   B(0,-.094,1.129,w-.183,.044,2.18,0x62666a,6)
   if(reverse)for(let s of duo){
    B(s*(w*.5-.46),-.136,1.158,.044,.067,2.139,0x787d7b,6)
    for(let h of [1.231,2.98])B(s*(w*.5-.452),-.148,h,.114,.075,.091,0xa4a39e,6)
   }
   B(0,.147,2.977,w*.129,.019,.129,0xe9d49f)
   for(let y of [2.062,2.535]){
    let count=y>2.3?16:12
    for(let i=0;i<count;i++){
     const tx=(i-(count-1)*.5)*w/19
     B(tx,.144,y,w/25,.033,.088,ivoryC,6)
     if((i+1)%4)B(tx+.038,.145,y+.085,.053,.03,.067,0xeddfcb,6)
    }
   }
  })
 }
 board(5.741,-628.91,0,4.923)
 board(11.012,-628.91,0,4.36)
 board(24.536,-628.948,PI,3.834,true)
 // Two boxes, junction collar and the angled camera above the signs.
 at(8.498,-628.759,0,()=>{
  B(0,0,.013,.239,.238,5.845,0x343739,6)
  for(let y of [3.122,4.109]){
   B(0,0,y-.133,.285,.272,.152,iron,6)
   B(0,.243,y,.401,.271,.442,0xc6c9bf,6)
  }
  B(0,1.286,5.571,.136,2.706,.113,0x38393b,6)
  B(0,2.481,5.303,.139,.12,.348,0x343636,6)
  B(0,2.497,5.179,.217,.414,.186,0xd8d8d3,6)
  B(.004,2.696,5.194,.131,.029,.126,iron,6)
 })
 for(let [x,z,h,k]of [[3.953,-632.013,6.976,.682],[9.504,-634.264,7.33,.231],[11.438,-631.664,6.725,.9],[8.139,-638.923,8.127,.337],[11.646,-641.693,7.023,.864]]){
  tree(x,z,h,k,{lime:.756})
 }
 hedge(3.122,-630.409,12.892,-630.409,1.034,1.764,0x4a6836)
 // A squat hydrant in the gap between the campaign board and the cycles.
 B(24.131,-631.186,.028,.38,.38,.2,0x89302e,6)
 B(24.131,-631.186,.211,.276,.276,.588,0xb03b3a,6)
 B(24.131,-631.186,.661,.51,.172,.133,0x813637,6)
 B(24.131,-631.186,.792,.378,.368,.094,0xa1312f,6)
 const bikes=[0x465563,0x292f31,0x8d2934,0x415559,0x538997,0x29313b,0xceafac,0xdad9d0,0x3b4156]
 for(let j=0;j<9;j++){
  if(j===5)continue
  parkedCycle(25.287+.982*j,-631.648+.12*sin(j*11),-H+.131*sin(j*5),bikes[(7*j)%9],j!==1)
 }
 for(let j=0;j<20;j++){
  if(j===5||j===14)continue
  parkedCycle(45.053+.128*cos(j*5),-641.396+j*.932,PI-.142*sin(j*3),bikes[(j+3)%9],j!==10&&j!==17)
 }
 for(let j=0;j<2;j++)parkedCycle(49.057+1.102*j,-645.221,H+.117,bikes[j+3],true)
 // Shallow wall and the screen with a blue landscape by the north office.
 B(38.724,-652.697,.008,9.584,.218,2.78,0xeeeee9,6)
 for(let s of duo){
  B(38.719+2.912*s,-652.546,.003,.499,.622,3.222,0xdadad3,6)
  B(38.719+2.912*s,-652.485,3.204,.556,.711,.084,0xb6bbb9,6)
 }
 B(38.733,-652.558,.538,5.437,.128,1.74,0x8e9c9d,6)
 for(let j=0;j<4;j++)B(36.721+1.326*j,-652.486,.767,1.249,.084,1.411,0xb5bdbe,121,.273)
 B(38.743,-652.421,2.261,5.798,.487,.177,0x798795,6)
 for(let j=0;j<2;j++)B(38.68,-651.867-.246*j,.003+.17*j,9.486,1.642-.473*j,.176,0x9b9a93,stone)
 B(42.049,-649.397,.041,2.734,1.236,.347,0x7c7d7c,stone)
 hedge(41.371,-649.4,43.041,-649.395,.892,.788,0x42672e)
 for(let j=0;j<6;j++){
  let r=j*.994,x=42.112+.691*cos(r),z=-649.647+.672*sin(r)
  overheadBar(42.137,-649.551,.243,x,z,2.561+.751*sin(j*7),.114,0x778443)
  B(x,z,2.281+.751*sin(j*7),1.018,.426,.273,0x67843e,2,.176,-r)
 }
 for(let s of duo)B(42.062+.96*s,-648.529,.163,.117,.12,2.859,iron,6)
 B(42.062,-648.527,1.087,2.732,.188,1.902,0x403e40,6)
 B(42.062,-648.417,1.205,2.478,.088,1.666,0x244d89,6)
 for(let i=-4;i<=4;i++){
  B(42.081+.265*i,-648.361,1.223,.284,.03,.284+.14*cos(i),0x427272,6)
  if(i%2===0)B(42.071+.227*i,-648.361,2.153,.18,.025,.068,0xadc9e4,6)
 }
 seed=saveSeed
}



// 理工楼南草坪。黑色对开路灯、石凳和双格果皮箱见 39:58–41:39。
// 每盏的灯盘在两个悬臂下，晕光只在灯罩外的小范围生成。
function planeTreeLamp(x,z,yaw=0){
 const cast=0x292d35,lip=0x373a41
 groundKeep(x,z,.427,.427)
 at(x,z,yaw,()=>{
  B(0,0,-.088,.561,.561,.226,0x666765,stone)
  for(let [y,w,h] of [[.107,.415,.251],[.336,.364,.996],[1.306,.407,.129],[1.418,.289,.188],[1.585,.163,5.164],[6.707,.231,.116],[6.801,.123,.171]]){
   B(0,0,y,w,w,h,cast,6)
   if(w>.24)B(0,0,y,w*.821,w*.821,h,lip,6,0,.773)
  }
  for(let s of duo){
   overheadBar(0,0,6.595,s*.831,0,6.812,.108,cast)
   overheadBar(s*.831,0,6.812,s*1.097,0,6.626,.106,cast)
   B(s*1.053,0,6.587,.791,.617,.11,cast,6)
   B(s*1.053,0,6.454,.687,.551,.143,0x4b4c4c,6)
   B(s*1.053,0,6.292,.562,.41,.165,0xf8ebbc,bulb,.65)
   B(s*1.053,0,6.216,.416,.313,.091,0xffedc2,bulb,.745)
   let [u,v]=dot(s*1.053,0)
   lamps.push([u,Y+6.361,v,3.781])
  }
 })
}
function twinLitterBin(x,z,a=0){
 at(x,z,a,()=>{
  const frame=0x372629
  groundKeep(X,Z,1.312,.632,A)
  for(let s of duo){
   B(.634*s,0,.011,.082,.657,1.606,frame,6)
   B(.322*s,0,.119,.573,.557,.941,0x28272c,6)
   B(.322*s,0,1.014,.599,.586,.067,0x242223,6)
   for(let j=-3;j<=3;j++)for(let q of duo)B(.322*s+j*.085,q*.288,.116,.059,.044,.918,j%2?0x73443a:0x623637,6)
   for(let j=-2;j<=2;j++)B(.682*s,j*.121,.123,.04,.108,.916,0x77483d,6)
   B(.323*s,.327,.664,.583,.048,.341,s>0?0x2d9985:0x3477ab,6)
   for(let j=0;j<3;j++)B(.325*s,.358,.745+j*.064,.404-.061*abs(1-j),.021,.022,0xf0f0e1,6)
  }
  for(let j=-2;j<=2;j++)B(0,j*.167,1.622-abs(j)*.049,1.58,.181,.081,j===2?frame:0x533a36,6)
  B(0,0,.026,1.417,.667,.111,frame,6)
  B(0,0,1.102,.047,.553,.491,frame,6)
  soft(0,0,1.73,.927,0,1.016)
 })
}
function streetHydrant(x,z){
 at(x,z,.181,()=>{
  groundKeep(X,Z,.591,.558)
  const red=0xb12d30,pale=0xd15a4a,dark=0x8a3633
  for(let [y,w,h,c] of [[-.06,.489,.218,dark],[.102,.311,.672,red],[.421,.402,.142,pale],[.751,.396,.306,red],[1.014,.46,.062,dark],[1.071,.356,.107,pale],[1.159,.167,.11,red]]){
   B(0,0,y,w,w,h,c,6)
   B(0,0,y,.804*w,.804*w,h,tint(c,.937),6,0,PI/4)
  }
  for(let a of [0,H,-H])at(0,0,a,()=>{
   B(0,.235,.75,.227,.306,.213,red,6)
   B(0,.366,.721,.269,.093,.271,pale,6)
   B(0,.434,.789,.116,.069,.135,dark,6)
  })
 })
}
function scienceLandscape(line){
 const old=seed,granite=0xb6b2a2,edging=0x898d88,limestone=0xb7b5ad
 seed=1221189
 reserve(20.381,-587.076,37.82,65.874)
 reserve(18.231,-538.947,38.211,60.116)
 reserve(-1.261,-551.721,14.014,66.234)
 // Follow both tangents of each bend rather than stamping paint at the
 // segment endpoints. The worn lines stop at the entrance by the hydrant.
 function westOfGarden(j){
  let d=3.313-j*.246
  const normals=line.slice(1).map(([x,z],i)=>{
   let dx=x-line[i][0],dz=z-line[i][1],len=hypot(dx,dz)
   return [dz/len,-dx/len]
  })
  const [x,z]=line[1]
  let out=[[22.142-.254*j,-608.68]]
  for(let i=1;i<line.length-1;i++){
   const [u,v]=line[i],[x1,z1]=normals[i-1],[x2,z2]=normals[i]
   const f=d/(1+x1*x2+z1*z2)
   out.push([u+f*(x1+x2),v+f*(z1+z2)])
  }
  roadStripe([...out,[3+d,-550.659]],.109,0xd9b159,null,false)
  roadStripe([[3+d,-545.025],[3+d,-506.112]],.105,0xcfaf56,null,false)
  roadStripe([[3+d,-504.561],[3+d,-495.679]],.105,0xeac05a,null,false)
 }
 for(let j=0;j<2;j++)westOfGarden(j)
 // Rows of square fired tiles end on either side of the plane trees. A
 // paving slit follows the grass, leaving soil and low tufts in each pit.
 const pits=[-553.152,-544.791,-536.318,-527.23,-518.48]
 const holes=pits.map(z=>[-5.342,z-1.056,-3.528,z+1.056])
 paveCourt(-5.504,-558.052,-.867,-511.584,0xc8c3b4,125,holes)
 paveCourt(-5.679,-513.763,-2.75,-511.801,0xafa99f,124)
 for(let i=0;i<pits.length;i++){
  const z=pits[i],x=-4.396
  groundKeep(x,z,2.377,2.348)
  B(x,z,-.028,1.867,2.115,.128,0x786249,116)
  B(x+.051,z,.081,1.336,1.439,.092,0x675237,116)
  for(let s of duo){
   B(x+s*.902,z,-.039,.104,2.216,.199,0xb0a595,stone)
   B(x,z+s*1.055,-.039,1.747,.115,.199,0x978f84,stone)
  }
  for(let j=0;j<14;j++){
   let a=j*TAU/14
   const u=x+.627*cos(a),v=z+.627*sin(a)
   B(u,v,.107,.391,.251,.123+landNoise(i,j)*.163,j%3===1?0x506735:0x577939,2,.109,-a)
   B(u-.039,v+.014,.206,.147,.143,.087+landNoise(i,j)*.228,j%5?0x607c3a:0x819149,2,.071)
  }
  tree(x,z,12.129+(i%3)*.613,.327+.089*i,{trunk:.714,crown:1.091})
 }
 for(let z of [-549.632,-540.553,-532.568,-522.973]){
  at(-5.143,z,H,()=>{
   groundKeep(X,Z,.831,2.736)
   for(let s of duo){
    B(.886*s,0,.006,.298,.638,.651,0x999489,stone)
    B(.886*s,0,.561,.328,.654,.115,0x8f8b83,stone)
   }
   B(0,0,.647,2.576,.692,.123,0xb3ada1,stone)
   B(0,0,.765,2.54,.648,.048,0xccc5b6,stone)
   soft(0,0,2.676,.961,0,1.11)
  })
 }
 // Low stone edging and the road-side runnel. Keep gaps at the path ends.
 for(let j=0;j<27;j++){
  let z=-557.142+j*1.686
  B(-.956,z,-.033,.236,1.681,.201,j%3===0?0x999990:edging,stone)
  B(-.972,z,.166,.201,1.68,.032,granite,6)
  B(-.711,z,-.084,.232,1.679,.151,0x817f76,6)
  if(j===6||j===17||j===25){
   groundKeep(-.7,z,.687,.827)
   B(-.607,z,.062,.411,.674,.018,0x545852,6)
   for(let u=-3;u<=3;u++)B(-.608,z+u*.084,.079,.34,.034,.014,0x232826,6)
  }
 }
 for(let z of [-555.626,-544.911,-535.188,-526.515,-517.339,-508.971])
  tree(8.491+.118*cos(z),z,11.86+.661*sin(z),.423,{trunk:.657,crown:1.197})
 for(let [x,z] of [[-3.866,-533.906],[8.993,-503.22],[17.982,-564.657],[26.749,-583.201],[25.611,-601.043],[24.661,-618.086]])planeTreeLamp(x,z,x>0?.035:PI)
 twinLitterBin(7.779,-545.051,-H)
 twinLitterBin(-.647,-509.09,H)
 twinLitterBin(23.863,-613.111,-H-.075)
 streetHydrant(13.172,-557.664)
 // Three wire baskets at the beginning of the small path across the green.
 for(let j=-1;j<=1;j++){
  let z=-547.709+j*1.397
  at(10.934-.095*sin(j),z,-.161*j,()=>{
   groundKeep(X,Z,.537,.52)
   B(0,0,-.026,.582,.573,.133,0xadab9f,stone)
   B(0,0,.058,.446,.466,.252,0x919183,stone)
   B(0,0,.272,.366,.354,.291,0xab9c6c,stone)
   for(let k=0;k<10;k++){
    let a=k*.2*PI,u=cos(a),v=sin(a)
    overheadBar(u*.394,v*.394,.041,u*.245,v*.245,1.087,.027,0x706b58)
    for(let [r,y] of [[.358,.311],[.303,.678],[.254,1.061]])
     overheadBar(u*r,v*r,y,cos(a+.2*PI)*r,sin(a+.2*PI)*r,y,.029,0x716c59)
   }
  })
 }
 // Blue keep-clear sign. Its letters face the oncoming walker.
 at(24.856,-603.968,-.076,()=>{
  groundKeep(X,Z,.397,.367)
  B(0,0,-.053,.089,.087,2.557,0x555555,6)
  B(0,0,1.356,.942,.113,1.518,0xb9b9ae,6)
  B(0,.065,1.388,.876,.051,1.45,0x287caa,6)
  lettering(.185,.116,2.103,'校园道路',1.286,.281,0xfff5e7,true)
  lettering(-.19,.116,2.106,'严禁停车',1.286,.281,0xfff5e7,true)
 })
 // Granite inspection covers visible just beyond the turning point.
 function utility(x,z,w,d,a){
  at(x,z,a,()=>{
   groundKeep(X,Z,w+.363,d+.357,A)
   B(0,0,-.105,w,d,.237,0x787870,stone)
   B(0,0,.117,w-.11,d-.12,.042,0x95958c,stone)
   for(let s of duo)B(s*(w*.5-.2),0,.159,.034,.146,.016,0x555954,6)
  })
 }
 utility(27.512,-587.351,1.066,2.048,-.059)
 utility(29.103,-587.363,1.262,1.828,-.098)
 utility(17.847,-553.883,1.448,1.589,.053)
 // Shade and flowering groundcover under the trees by Qianzhuang.
 for(let [x,z,h,f] of [
  [11.198,-539.331,9.345,.223],[15.012,-530.461,10.348,.296],[13.039,-521.681,8.613,.746],
  [22.44,-514.315,8.775,.348],[31.734,-530.062,10.119,.37],[23.05,-536.171,9.067,.631],
  [33.165,-542.19,8.747,.413],[27.478,-542.866,7.662,.416],
  [19.481,-552.874,8.697,.242],[26.417,-555.927,9.403,.243],[32.721,-560.541,8.517,.286],
  [22.232,-559.633,6.526,.311],[31.177,-565.371,8.718,.26],[26.012,-567.773,7.968,.229],
  [31.441,-573.642,10.574,.197],[35.317,-577.188,8.583,.291],
  [29.566,-579.851,8.235,.794],[34.481,-584.933,8.109,.891],[34.169,-590.864,11.537,.493],
  [32.528,-597.798,9.915,.181],[28.519,-596.595,12.766,.226],[29.145,-604.863,7.394,.809],
  [33.497,-609.326,8.197,.196],[30.645,-613.774,8.753,.448],[26.016,-611.165,7.447,.375]
 ])tree(x,z,h,f,{trunk:.667,crown:1.134,evergreen:f<.29})
 hedge(13.593,-537.936,13.416,-515.166,1.266,1.417,0x447135)
 hedge(27.518,-593.458,34.98,-592.846,1.283,1.254,0x3f6536)
 hedge(25.712,-594.793,32.638,-594.671,1.762,1.153,0x5d8337)
 groundKeep(33.974,-582.59,2.188,22.842,-.052)
 hedge(34.508,-571.992,33.429,-593.189,1.573,1.081,0x416136)
 hedge(13.121,-605.691,13.213,-615.69,1.222,.949,0x6a8c39)
 hedge(13.431,-616.249,13.287,-619.369,1.284,1.078,0x6d8633)
 for(let j=0;j<19;j++){
  let x=26.997+landNoise(j,517)*4.527,z=-603.357+.877*j
  bush(x,z,.766+landNoise(6,j)*1.237,j%3?0x58863c:0x678743)
 }
 for(let i=0;i<10;i++){
  let x=-73.898+i*7.357
  tree(x,-517.445-.135*sin(i),6.938+.482*sin(i*5),.432,{trunk:.474,crown:.685,lime:.739})
 }
 seed=old
}



// The bronze quadrupod is in line with the namesake stone and the tall
// opening. The flanged vessel and the raised stone podium are separate.
function campusVessel(){
 const ash=0xa69c89,bronze=0x2d342e,cut=0x192725,patina=0x455348
 at(-46,-631.422,0,()=>{
  cover(0,0,5.502,4.156)
  groundKeep(X,Z,6.078,5.066)
  for(let j=0;j<4;j++)B(0,0,j*.153,5.811-j*.361,4.156-j*.259,.164,j%2?ash:0xb4a893,stone)
  B(0,0,.588,4.749,3.477,.534,0x958b7b,stone)
  B(0,0,1.106,4.833,3.555,.164,0xd4c8b0,6)
  for(let s of duo)for(let t of duo){
   let x=s*1.404,z=t*.754
   B(x,z,1.255,.41,.437,.284,cut,6)
   B(x,z,1.501,.35,.369,.655,bronze,6)
   B(x,z,2.026,.442,.484,.496,bronze,6)
   B(x,z,2.313,.551,.517,.267,cut,6)
   for(let j=0;j<4;j++)B(x,z+.212*t,1.552+.187*j,.265,.106,.113,patina,6)
  }
  for(let i=0;i<6;i++){
   let w=3.228+.135*i,d=1.948+.095*i,y=2.399+.221*i
   B(0,0,y,w,d,.233,bronze,6)
   for(let s of duo)B(s*(w*.5-.103),0,y,.109,d+.22,.238,cut,6)
  }
  for(let q of duo)at(0,1.226*q,q>0?0:PI,()=>{
   for(let j of [-1,0,1]){
    const x=1.076*j
    B(x,0,2.782,.922,.112,.709,cut,6)
    for(let s of duo){
     B(x+s*.306,.044,2.825,.081,.115,.608,patina,6)
     B(x+s*.237,.076,3.18,.265,.133,.089,patina,6)
     B(x+s*.155,.107,3.077,.115,.128,.119,bronze,6)
     B(x+s*.118,.069,2.926,.238,.111,.088,patina,6)
    }
    B(x,.07,2.877,.107,.107,.533,bronze,6)
   }
   for(let y of [2.687,3.515])B(0,.031,y,3.769,.114,.083,cut,6)
  })
  B(0,0,3.695,4.262,2.64,.161,cut,6)
  for(let s of duo){
   B(0,s*1.249,3.839,4.313,.181,.236,bronze,6)
   B(s*2.049,0,3.839,.204,2.481,.236,bronze,6)
   for(let q of duo)B(s*1.793,q*.659,3.946,.249,.249,.883,cut,6)
   B(s*1.793,0,4.713,.262,1.424,.234,bronze,6)
  }
  B(0,0,3.839,3.881,2.306,.03,0x1a201c,6)
 })
 for(let s of duo)for(let j=0;j<2;j++){
  const x=-46+s*4.375,z=-632.05+j*3.32
  groundKeep(x,z,3.357,3.068)
  B(x,z,-.022,3.361,2.652,.446,0xa39987,stone)
  B(x,z,.393,3.411,2.686,.097,0xc7bcab,stone)
  B(x,z,.445,3.046,2.421,.104,0x5d523f,6)
  for(let u=-2;u<=2;u++)for(let t=-2;t<=2;t++){
   let a=landNoise(u+38*j,t,s)
   B(x+.592*u,z+.486*t,.519,.601,.498,.193+.143*a,a>.726?0x849f48:a>.343?0x577635:0x4d662d,2,.314)
   if(a>.213)B(x+.586*u,z+.447*t,.731+.116*a,.286,.232,.123,a>.681?0xc35261:0xa78f52,38,.447)
  }
 }
 for(let j=0;j<3;j++)B(-46,-635.975+.387*j,-.036,4.71-j*.294,.397,.153+j*.149,j%2?0xb7a58e:0x958c7c,stone)
}
function plazaBallLamp(x,z,angle=0){
 const col=0x2c3339
 groundKeep(x,z,.634,.634)
 at(x,z,angle,()=>{
  B(0,0,.019,.499,.487,.211,0x5e6364,stone)
  B(0,0,.201,.342,.341,1.307,col,6)
  B(0,0,1.444,.396,.39,.103,0x464848,6)
  B(0,0,1.533,.146,.154,4.796,col,6)
  for(let s of [-1,0,1]){
   let x=s*.677,y=s?5.925:6.594
   if(s)overheadBar(0,0,5.197,x,0,5.737,.097,col)
   B(x,0,y-.267,.331,.331,.136,0x4e4d46,6)
   for(let j=-2;j<=2;j++){
    let w=[.617,.548,.342][abs(j)]
    B(x,0,y+.103+j*.123,w,w,.128,0xf5edc2,bulb,.718)
   }
  }
  lamps.push([X,Y+6.027,Z,4.572])
 })
}
function plazaPin(x,z){
 B(x,z,-.062,.38,.383,.137,0x95978f,stone)
 B(x,z,.048,.217,.209,.613,0x282d33,6)
 B(x,z,.657,.221,.223,.19,0xeae2b4,bulb,.63)
 B(x,z,.831,.229,.227,.175,0x282d32,6)
 for(let j=0;j<2;j++)B(x,z,.687+.088*j,.236,.233,.036,0x575558,6)
}
function campusPark(x,z,a,c,suv=false){
 groundKeep(x,z,suv?2.981:2.821,suv?6.393:5.926,a)
 at(x,z,a,()=>{
  roadSedan(c,suv,true)
  soft(0,0,2.812,6.223,0,.964)
 },.031)
}



// North gate photograph 00:24 and 00:27, then the return walk at 43:13–44:47.
function northTerrace(){
 const hold=seed,stoneC=0xbbb6ac,dark=0x363840,ink=0xeddaae,white=0xf1ecdd
 seed=4011613
 reserve(-50.727,-612.141,129.553,101.76)
 reserve(-118.271,-611.881,38.448,93.632)
 reserve(-119.916,-661.939,33.64,9.384)
 reserve(-2.139,-654.514,23.784,23.389)
 const plaza=0xaaa9a3,pale=0xbdb8af,strip=0xb5b0a6
 // Square-tiled sidings branch off a grooved concrete entry.
 paveCourt(-75.862,-628.031,-16.13,-619.016,plaza,125)
 paveCourt(-75.862,-619.016,-56.278,-601.972,plaza,125)
 paveCourt(-35.725,-619.016,-16.13,-601.972,plaza,125)
 paveCourt(-114.113,-626.924,-75.862,-619.038,0xbab5ac,125)
 paveCourt(-16.13,-627.495,4.522,-619.361,strip,124)
 paveCourt(-58.498,-669.173,-33.324,-653.272,0xaaa8a0,124)
 paveCourt(-60.589,-653.272,-52.237,-628.031,0xb3b1ac,125)
 paveCourt(-39.763,-653.272,-31.412,-628.031,0xb3b1ac,125)
 paveCourt(-100.863,-658.542,-58.498,-652.496,strip,124)
 paveCourt(-33.324,-658.542,-1.226,-652.496,strip,124)
 // Tiled lane directly outside each wing, through to the grass on either side.
 for(let s of duo){
  const t=-46+27.819*s
  paveCourt(t-2.528,-618.991,t+2.528,-574.584,0xa5a59f,125,[
   [t-3.1,-619.012,t+3.1,-601.979]])
  for(let j=0;j<4;j++){
   const x=-46+s*(10.339+4.332*j)
   roadStripe([[x,-627.777],[x,-602.816]],.086,0x817d78,null,false)
  }
  // The corners are small-leaved, rounded shrubs, backed against the wall.
  for(let j=0;j<5;j++){
   const x=-46+s*(13.121+3.213*j),z=-605.873-j%2*.166
   tree(x,z,5.374+.216*cos(j),.227,{trunk:.769,evergreen:true,crown:.948})
   bush(x+.24,z+.29,1.538,0x4e712f)
  }
  for(let i=0;i<3;i++){
   const x=-46+s*26.871,z=-607.581-i*5.741
   tree(x,z,6.11+.376*i,.262,{trunk:.788,crown:.86,evergreen:true})
  }
  for(let j=0;j<3;j++){
   const x=-46+s*(33.947+j*9.131)
   tree(x,-620.826,6.316+.183*j,.232,{crown:.802,evergreen:true,trunk:.73})
  }
  hedge(-46+s*34.676,-619.941,-46+s*54.974,-619.895,.824,.861,0x486331)
  for(let [x,z]of [[15.628,-653.274],[15.547,-630.345],[12.838,-608.009]])plazaBallLamp(-46+s*x,z,.153*s)
  for(let i=0;i<4;i++)plazaPin(-46+s*(18.946+i*4.718),-627.878)
  for(let i=0;i<3;i++)plazaPin(-46+s*18.131,-650.469+8.147*i)
  for(let x of [15.685,34.016])plazaPin(-46+s*x,-652.045)
 }
 // Three white and two darker cars at the seminar wing. The middle is
 // kept clear of the altar, the flight, and the two tower entrances.
 for(let [x,z,a,c,tall] of [
  [-69.477,-609.371,H,0x34404a,true],[-69.421,-613.489,H,0xdddfde,false],
  [-69.486,-617.095,H,0xe2dfd6,true],[-67.841,-620.963,H,0x424648,false],
  [-59.216,-612.647,-H,0x303441,true],[-32.928,-619.248,-H,0x34353b,true],
  [-22.543,-609.267,-H,0xe1e2db,true],[-22.61,-612.114,-H,0x333c42,false],
  [-22.607,-620.926,-H,0xdeddd6,false],[-36.768,-644.192,PI,0x334555,true],
  [-55.223,-636.813,0,0x363c48,true]
 ])campusPark(x,z,a,c,tall)
 for(let sign of duo){
  for(let j=0;j<3;j++){
   let x=-46+sign*(21.164+2.808*j)
   roadStripe([[x,-624.181],[x,-606.542]],.071,0x83817b,null,false)
  }
 }
 // A short yellow box on the western branch. Two wheels cannot straddle
 // a raised walk: the crossing and the side court share the same height.
 yellowGrid(-76.056,-623.371,6.331,5.157,0)
 for(let x of [-80.711,-86.457])plazaPin(x,-628.479)
 // The tourist notice and two sets of traffic signs along the central island.
 at(-27.337,-631.14,H,()=>{
  for(let q of duo)B(q*1.781,0,-.093,.164,.171,3.352,0x848b8e,6)
  B(0,0,.894,3.752,.23,2.364,0x8e999b,6)
  B(0,.151,1.061,3.525,.101,2.092,0xd7dccd,6)
  B(0,.205,2.867,3.42,.027,.177,0x2c6457,6)
  B(0,.216,1.864,2.954,.047,.154,0xb5b19c,6)
  for(let j=-2;j<=2;j++){
   B(j*.604,.228,1.305,.478,.025,.388,j===2?0x9eb3b7:0x89ac6e,6)
   B(j*.596,.228,2.085,.482,.026,.508,j===1?0xeac987:0x9bbe8f,6)
  }
 })
 for(let x of [-60.911,-30.902]){
  at(x,-651.874,PI,()=>{
   B(0,0,.016,.129,.14,2.963,0x596264,6)
   B(0,0,1.812,1.73,.144,2.196,0x8d9091,6)
   B(0,.099,1.891,1.626,.087,2.04,0xdedfd7,6)
   for(let s of duo)for(let j of [0,1]){
    const y=2.648+.77*j
    at(s*.381,.188,0,()=>{
     for(let [dy,w]of [[.25,.317],[.19,.488],[.139,.569]]){
      B(0,0,y-dy,w,.064,dy*2,0xad3237,6)
      B(0,.051,y-dy*.771,w*.78,.042,dy*1.542,white,6)
     }
    })
    B(.381*s,.262,y-.121,.235,.04,.228,0x2a333a,6)
   }
  })
 }
 campusVessel()
 northTraffic()
 scienceDrive()
 labBicycleRows()
 seed=hold
}



// 43:20–43:57 the drive in front of the two gate rooms, blue ticket booth
// and the short striped islands. The curb cuts align with the vehicle lanes.
function northTraffic(){
 const black=0x292e32,white=0xede8df,canary=0xe9b740
 for(let s of duo){
  let x=-46+s*17.431
  for(let j of [-1,1]){
   let u=x+1.721*j
   B(u,-658.113,.113,1.33,.623,.917,0xc6bfae,condenser)
   B(u,-658.095,.976,1.381,.702,.082,0xdcd9d0,6)
   for(let t of duo)B(u+.46*t,-658.233,.007,.095,.253,.135,0x878882,6)
  }
  twinLitterBin(x-s*.075,-657.105)
  let i=-46+s*8.273
  at(i,-661.355,0,()=>{
   B(0,0,-.037,1.017,2.94,.283,0x626363,stone)
   for(let e of duo)for(let k=-4;k<=4;k++)B(e*.519,k*.317,.046,.048,.304,.225,(k%2)===0?black:canary,6)
   B(0,0,.235,.812,1.92,1.161,0x587482,6)
   B(0,0,1.393,.798,1.946,1.494,0x195976,121,.16)
   for(let e of duo){
    B(0,e*.97,.297,.783,.095,.293,0x3990a4,6)
    for(let f of duo)B(f*.361,e*.954,.231,.081,.091,2.791,0x6b706f,6)
   }
   B(0,0,2.842,1.086,2.169,.139,0x737a7e,6)
  })
  const j=-46+s*11.536
  for(let z of [-663.922,-661.442]){
   B(j,z,-.044,.676,.893,.219,black,stone)
   B(j,z,.17,.493,.634,1.468,z< -663?0x5b7883:0x3d5374,6)
   B(j,z,1.378,.589,.632,.307,0x434542,6)
   B(j,z+.287,1.533,.298,.143,.207,0x4b878f,6)
   B(j,z,1.68,.103,.102,.911,0x626b6c,6)
   B(j,z,2.546,.247,.437,.18,0xbfc6bf,6)
  }
  // An adjacent retractable barrier is upright.
  for(let k=0;k<9;k++)B(j+.34*s,-661.662,1.091+k*.311,.119,.131,.313,k%2?white:0xa73532,6)
  const dx=-46+s*10.253
  for(let [i,u] of [-1.695,1.694].entries())roadStripe([[dx+u,-665.891],[dx+u,-658.973]],.093,white,null,false)
  const z=-661.85,v=s>0?-1:1
  roadStripe([[dx,z-1.446*v],[dx,z+1.415*v]],.255,white,null,false)
  for(let t of duo)roadStripe([[dx,z+1.405*v],[dx+t*.505,z+.45*v]],.191,white,null,false)
  for(let j=0;j<2;j++){
   let q=-46+s*(7.981+j*.686)
   B(q,-658.429,.024,.411,.427,.064,0x753934,6)
   for(let i=0;i<4;i++)B(q,-658.429,.077+i*.179,.319-i*.057,.319-i*.057,.185,i===2?white:0xc44733,6)
  }
  for(let z of [-653.261,-649.47])for(let j of [0,1]){
   let u=-46+s*(5.596+j*.588)
   B(u,z,.113,.244,.263,.757,0x8a8e8a,6)
   for(let k=0;k<3;k++)B(u,z,.134+k*.241,.258,.284,.091,0x874047,6)
  }
 }
 // Along the inside curb, boxwood and a low security camera aimed at the bend.
 for(let [x,z,h]of [[-21.518,-658.67,9.117],[-16.347,-659.293,10.053],[-8.354,-658.875,7.131],
    [-69.483,-660.129,8.314],[-74.996,-660.308,7.332],[-82.53,-660.064,9.883]]){
  tree(x,z,h,.213,{trunk:.713,crown:.89,evergreen:true})
 }
 hedge(-21.877,-657.944,-8.051,-657.947,1.084,.877,0x507435)
 hedge(-69.814,-658.956,-91.628,-658.71,1.314,.948,0x59753a)
 for(let x of [-23.719,-66.766]){
  B(x,-657.891,-.055,.19,.22,5.213,0x3f4b4d,6)
  for(let j=0;j<2;j++){
   B(x,-657.699,3.221+.846*j,.337,.233,.467,0xc6cdc1,6)
   B(x,-657.652,4.771+.263*j,.242,.61,.162,0x929a95,6)
  }
 }
 // At the turn just east of the first garden, the yellow line turns
 // sharply to the right between the teaching block and the exhibition.
 for(let j=0;j<2;j++){
  const points=[],r=3.374+.254*j
  for(let i=0;i<=7;i++){
   let a=H*(1-i/7)
   points.push([3.201-r*sin(a),-630.518+r*cos(a)])
  }
  roadStripe([[3.201-r,-645.188],...points,[11.131,-630.518+r]],.091,0xd6ad5b,null,false)
 }
}

function labBicycleRows(){
 // South colonnade seen from the lawn in the university album, sj3594.
 let colours=[0x506578,0x3a4549,0x505150,0x70333c,0xcfcabe,0x40535e,0x7e6849,0x2b383d]
 paveCourt(-96.541,-574.821,5.311,-569.103,0xaaa9a5,125)
 paveCourt(-73.295,-581.991,-18.604,-574.821,0xafa99e,125)
 for(let s of duo){
  const x=-46+19.188*s
  at(x,-572.742,0,()=>{
   for(let j=-2;j<=2;j++){
    B(j*3.681,0,.043,.18,.166,3.778,0x354441,6)
    B(j*3.681,0,3.721,.121,1.336,.157,0x394845,6)
   }
   B(0,0,3.644,15.787,1.124,.117,0x4a5154,6)
   for(let j=-12;j<=12;j++)B(j*.642,0,3.725,.178,1.881,.143,0x444a4a,6)
   for(let i=0;i<4;i++){
    const x=(i-1.5)*3.68
    B(x,0,1.079,3.651,.16,2.304,0x49555a,6)
    B(x,.103,1.202,3.472,.133,2.081,i===1?0x709f9d:0x76a6b0,6)
    B(x,.184,2.969,3.39,.043,.264,i%2?0x943b47:0x39657b,6)
    for(let k=0;k<3;k++){
     let u=x+1.106*(k-1)
     B(u,.192,1.413,.999,.048,1.429,0xe2e4d7,6)
     B(u,.222,2.124,.796,.018,.561,(i+k)%3?0x629299:0xc88583,6)
     for(let j=0;j<3;j++)B(u,.219,1.612+.131*j,.643-.073*j,.012,.039,0x7c8686,6)
    }
   }
  })
  for(let j=-7;j<=7;j++){
   if(j===2||j===-4)continue
   const dx=.973*j,k=(j+9+3*s)%8
   parkedCycle(x+dx,-571.06+.137*sin(j),H+.212*cos(j*7),colours[(k+8)%8],j===-3||j===5)
  }
  for(let j=0;j<3;j++){
   let x=-46+s*(7.231+.971*j)
   parkedCycle(x,-578.148+.19*sin(j),-H+.127*cos(7*j),colours[(j+4)%8],j%3===1)
  }
  for(let j=0;j<3;j++)tree(-46+s*(35.657+8.337*j),-571.664,6.594+.573*j,.217,{evergreen:true,crown:.931,trunk:.619})
 }
}



// Bus turnout and the smaller west portal. The parked coaches stand
// perpendicular to the two runs of planted grass paving.
function scienceDrive(){
 let hold=seed
 seed=914703
 const chip=0x949493
 paveCourt(-133.81,-658.313,-108.004,-627.831,0x939677,119)
 paveCourt(-128.048,-627.82,-115.519,-618.203,0xa6a399,124)
 paveCourt(-113.187,-619.016,-108.822,-568.725,0xa3a29b,124)
 paveCourt(-109.031,-604.438,-99.011,-593.428,0xaaa7a0,124)
 paveCourt(-129.294,-617.88,-118.163,-570.771,0x999e83,119)
 for(let [i,x] of [-122.891,-117.844,-112.899].entries()){
  const z=-636.321+.42*sin(i)
  groundKeep(x,z,3.911,13.57)
  at(x,z,-.036-.023*i,()=>{
   roadCoach(i?0xe5dcc5:0xe9e7dd,true,i===2)
   soft(0,0,4.231,14.259)
  },.029)
 }
 parkingBays(-117.877,-628.708,3,5.014,15.031,0,-1,0xdddab3)
 // Central grass joints and the narrow black wheel stops are physical.
 for(let j=0;j<10;j++){
  let z=-611.345+j*4.137
  for(let s of duo)B(-126.568,z+s*.839,.019,.259,1.177,.146,0x353735,6)
  if(![2,4,5,7].includes(j))continue
  campusPark(-123.747+.234*sin(j),z,H+.03*sin(j),j===4?0x545554:0xf0f0e9,j===8)
 }
 parkingBays(-119.303,-592.739,10,4.137,8.163,H,-1,0xc2c4b8)
 for(let i=0;i<16;i++){
  let z=-618.164+i*3.219
  if(z> -605&&z< -593)continue
  B(-109.627,z,-.04,.207,3.22,.193,chip,stone)
  B(-109.604,z,.136,.227,3.219,.037,0xaca799,6)
 }
 for(let z of [-616.884,-610.71,-590.923,-584.104,-577.513]){
  const x=-106.991+.094*cos(z)
  tree(x,z,7.969,.332,{crown:1.068,trunk:.612})
 }
 for(let j=0;j<4;j++)stoneSphere(-108.283,-602.824+2.756*j,.339)
 for(let z of [-612.883,-585.091,-572.076])planeTreeLamp(-120.143,z,.203)
 twinLitterBin(-111.193,-619.714,-H-.22)
 // The white inspection lamp has two short arms and a small downward head.
 for(let z of [-606.282,-597.694,-578.36]){
  at(-108.631,z,H,()=>{
   B(0,0,-.016,.154,.129,3.837,0x8d9793,6)
   for(let s of duo){
    B(s*.341,0,3.509,.649,.157,.142,0xa4a592,6)
    B(s*.613,0,3.317,.243,.249,.198,0x7c8179,6)
    B(s*.613,0,3.251,.178,.168,.081,0xf5e9bc,bulb,.521)
   }
  })
 }
 hedge(-132.29,-617.252,-132.341,-571.161,2.34,2.441,0x426332)
 hedge(-132.161,-571.282,-119.374,-571.808,1.951,2.288,0x425a29)
 for(let z of [-615.774,-607.63,-599.834,-591.481,-583.547,-576.959])tree(-135.833,z,11.203,.174,{crown:.721})
 for(let i=0;i<4;i++)tree(-126.688+i*2.35,-573.416,10.841+sin(i),.071,{pine:true,crown:.641})
 // Recessed side portal set between the masses of the west wing.
 at(-101.453,-598.881,-H,()=>{
  for(let j=0;j<3;j++)B(0,1.731-.336*j,.003,6.395,2.729-.68*j,.178+.155*j,0xb0aaa0,stone)
  for(let s of duo){
   B(3.025*s,1.441,.029,.715,.749,4.37,0xe5e6e1,stone)
   B(3.025*s,1.441,.01,.807,.797,1.163,0x9e9889,stone)
  }
  B(0,1.287,4.159,6.327,2.604,.419,0x979a9a,stone)
  B(0,1.388,4.523,6.401,2.567,.243,0xb9c0bb,6)
  B(0,-1.319,.271,5.438,.718,3.896,0x272c30,6)
  for(let j=-2;j<=2;j++){
   B(j*1.137,-.913,.476,j===2||j===-2?.911:1.124,.221,2.937,0x3d494e,121,.155)
   B(j*1.147,-.782,1.632,1.121,.047,.112,0xa24b46,6)
  }
 })
 for(let i=0;i<6;i++)tree(-129.326+5.345*i,-647.637-.393*sin(i),6.451+.841*cos(i),.216,{crown:.885})
 seed=hold
}


function parcelBank(x,z,a,len,body,rim,reveal,roof,kind){
 const white=0xece9de
 const pale=kind===2,rx=kind===1,deck=pale?.148:.166
 at(x,z,a,()=>{
  B(0,0,-.025,len+.267,1.134,deck+.023,0x8c8b83,stone)
  B(0,0,deck-.012,len,.797,2.422,reveal,6)
  B(0,0,deck, len+.028,.843,.171,body,6)
  const n=round(len/.855),step=len/n
  for(let i=0;i<n;i++){
   const u=(i+.5-n*.5)*step
   if(rx){
    B(u,.404,deck+2.108,step-.009,.101,.337,body,6)
    lettering(u,.461,deck+2.267,String.fromCharCode(65+(i%26)),.201,.223,white)
   }
   if(pale&&i%4===0){
    B(u,.438,deck+2.207,.411,.058,.181,0xdfa654,6)
    lettering(u,.478,deck+2.289,String(1+floor(i/4)),.16,.121,0xfff1cb)
   }
   const rows=rx?[.136,.491,.964,1.247,1.547,1.835,2.108]:
                 pale?[.107,.547,.938,1.231,1.535,1.833,2.198,2.39]:
                   [.128,.61,.954,1.334,1.73,2.083,2.394]
   for(let j=1;j<rows.length;j++){
    const h=rows[j]-rows[j-1],v=deck+rows[j-1],touch=i%6===2&&(j===4||j===5)
    const out=!touch&&(i*13+j*17+kind)%23===1
    B(u,.413,v+.009,step-.031,.067,h-.018,touch||out?0x293737:(i+j)%8?body:rim,6)
    if(out){
     const rot=1.134
     B(u-step*.483+cos(rot)*step*.463,.456+sin(rot)*step*.463,v+.013,step*.927,.053,h-.021,body,6,0,-rot)
     B(u,.487,v+.021,step*.782,.097,.037,0x687776)
    }else if(touch)B(u,.456,v+.066,step*.684,.03,h-.146,j===5?0x1f3b46:0x5a777e,6)
    else if(!mobile||j===3)B(u+step*.324,.453,v+h*.382,step*.124,.024,.046,pale?0x889091:0xd5d4bc,6)
   }
   if(!pale&&i%4===2)B(u,.478,deck+1.824,.397,.033,.271,0xe7e4d4,6)
  }
  B(0,.143,deck+2.434,len+.317,1.249,.134,roof,6)
  B(0,.738,deck+2.42,len+.284,.09,.166,0x666b6a,6)
  for(let q=-1;q<=1;q+=2)B(q*(len*.5+.032),0,deck,.076,.901,2.44,rim,6)
  if(pale)B(0,.903,.046,len+.157,1.04,.112,0x8ca69a,6)
  if(!rx&&!pale)lettering(.036,.792,deck+2.494,'快递自提',.827,.117,0xe5eddd)
 })
}


// 从理工楼西边的侧道绕到方塔，林荫下的取件小街。
// 视频 45:28–46:39。所有新增的雨篦、晾晒架、工位和车辆都在路边。
// 车棚和舍间道以北的楼距按手绘图缩短，方塔的外梯仍朝东。
function sevenApproach(){
 const hold=seed
 seed=401234
 const stoneC=0xb4b1a3,white=0xece8d9
 // A cluster at the corner, wheels pointing in both directions. Keep a
 // passage behind the line of stone drums along the cross street.
 for(let i=0;i<3;i++){
  let z=-566.894+1.974*i
  groundKeep(-76.437,z,.635,.635)
  B(-76.437,z,.029,.587,.602,.412,0x98968f,stone,0,.122+.161*i)
  B(-76.437,z,.434,.476,.493,.236,0xb6b4ab,stone,0,.122+.161*i)
  B(-76.437,z,.652,.481,.496,.062,stoneC,6,0,.122+.161*i)
 }
 paveCourt(-79.964,-562.172,-61.829,-558.226,0xb3aea2,124,[[-78.733,-561.472,-77.322,-559.75]])
 const paints=[0x243434,0x5b8b84,0xe2d6bd,0x9a3f39,0x3c4455,0xdadce2,0x34363f,0x6c535b,0x5d7977]
 for(let i=0;i<14;i++){
  const x=-76.438+i*.999
  parkedCycle(x,-560.003+.173*sin(i*1.657),H+.145*sin(i*2.343),paints[i%9],i!==1&&i!==9)
 }
 for(let j=0;j<5;j++){
  const z=-559.319+.178*j
  B(-79.312,z,.035,.28,.183,.097,0x6b604f,6)
  B(-79.312,z,.127,.143,.121,.766,j%2?0xe1a332:white,6)
  B(-79.312,z,.792,.149,.126,.062,0xc34c37,6)
 }
 // Parking is split into small bays, not repeated across the entire verge.
 const ash=0x90967f,dash=0xcbbf9b
 paveCourt(-97.501,-560.798,-86.218,-546.119,ash,119,[[-91.37,-553.061,-89.192,-550.89]])
 paveCourt(-105.081,-546.113,-86.208,-543.985,0x84856e,119,[[-100.769,-546.22,-98.234,-544.095]])
 paveCourt(-79.734,-557.542,-71.494,-530.195,0x8f9a79,119,[
  [-79.762,-553.331,-77.35,-551.236],[-79.738,-542.178,-77.377,-540.153],[-79.789,-532.406,-77.505,-529.981]])
 for(let [z,side,n,step] of [[-556.963,-1,2,3.611],[-548.953,-1,1,3.037],[-547.16,1,2,3.648],[-536.297,1,2,3.761]]){
  parkingBays(side<0?-87.563:-78.941,z,n,step,side<0?8.852:7.273,H,side,dash)
 }
 campusPark(-75.19,-545.319,-H-.074,0xb0b4b0)
 campusPark(-75.36,-538.122,-H+.058,0x414549,true)
 campusPark(-75.137,-534.404,-H-.061,0xf4f3ed)
 campusPark(-91.371,-548.873,H+.011,0x272932,true)
 for(let [x,z,h,t,w] of [ [-78.04,-560.547,13.384,.183,.842],[-78.583,-552.179,13.017,.22,.894],
  [-78.693,-541.164,14.75,.16,1.242],[-78.642,-531.414,12.175,.176,.829],[-90.287,-551.992,14.539,.201,1.12],
  [-99.559,-545.153,15.793,.143,.911],[-92.826,-544.422,11.371,.193,.812]]){
  tree(x,z,h,t,{trunk:.724,lime:1.119,crown:w})
 }
 for(let z of [-556.723,-532.731])planeTreeLamp(-71.12,z,-H)
 for(let [x,z,a] of [[-66.712,-554.96,-.053],[-65.034,-534.861,-.239],[-50.525,-558.943,.026]]){
  // Narrow, backless concrete benches on the west lawn.
  at(x,z,a,()=>{
   groundKeep(X,Z,2.637,.636,A)
   for(let s of duo)B(.932*s,0,-.039,.221,.404,.491,0x847c75,stone)
   B(0,0,.431,2.663,.633,.178,0xb0a99b,6)
   B(0,0,.598,2.634,.625,.039,0xbeafa2,6)
   soft(0,0,2.65,.799)
  })
 }
 // Laundry on free-standing poles. The video shows largely empty spans.
 const zinc=0xa6a59e
 for(let j=0;j<3;j++){
  const x=-73.044+9.521*j,z=-522.184-.228*j
  for(let k=0;k<4;k++){
   const u=x+2.812*k
   B(u,z,-.048,.145,.149,2.508,zinc,6)
   B(u,z,.02,.245,.273,.22,0x777467,stone)
   B(u,z,2.379,.113,1.644,.108,0xb1aea7,6)
  }
  for(let s of duo)B(x+4.217,z+s*.723,2.423,8.821,.099,.101,0xbdc2bb,6)
 }
 paveCourt(-79.397,-529.923,-75.431,-513.098,0x868866,119,[[-79.334,-525.683,-77.136,-523.114],[-79.173,-517.71,-77.238,-515.841]])
 for(let z of [-524.528,-516.758])tree(-78.278,z,11.819,.169,{trunk:.751,crown:.918,lime:1.381})
 tree(-63.647,-555.553,7.583,.632,{trunk:.784,crown:.755})
 tree(-60.204,-555.723,6.381,.615,{trunk:.772,crown:.681})
 // The end wall is set in thin turf above the road drain.
 B(-76.594,-502.218,.03,.245,16.462,.428,0x827e76,stone)
 for(let z of [-511.147,-496.243]){
  B(-77.64,z,.019,2.217,.217,.277,0x88857d,stone)
  B(-77.64,z,.257,2.176,.203,.057,0xb8b4a3,6)
 }
 parkedCycle(-78.207,-513.029,-H+.081,0xf4eadd,true)
 thinCat(-76.193,-520.34)
 seed=hold
}
function thinCat(x,z){
 // The black cat crossing the open-cell paving at 46:26.
 const p=0x242329
 at(x,z,-.537,()=>{
  groundKeep(X,Z,.918,.367,A)
  for(let s of duo)for(let t of duo){
   const x=s*.171+.056*t*s
   B(x,t*.079,.019,.064,.061,.246,p,6)
   B(x+.021,t*.079,.014,.093,.068,.058,0x2f2b2b,6)
  }
  B(0,0,.204,.51,.207,.201,p,6)
  B(-.021,0,.397,.336,.173,.047,0x383336,6)
  B(.227,0,.324,.197,.211,.181,p,6)
  for(let s of duo){
   B(.202,.072*s,.47,.082,.055,.096,0x201f25,6)
   B(.326,.046*s,.433,.014,.033,.025,0x988554,6)
  }
  B(.319,0,.363,.083,.124,.07,0x353033,6)
  overheadBar(-.225,0,.347,-.418,.02,.565,.05,p)
  overheadBar(-.418,.02,.565,-.649,.03,.588,.035,p)
  soft(0,0,.873,.384)
 })
}


// The western service lane also has a hedge, a transformer enclosure and
// a wall behind the shops. At 45:13 the electric poles stand over the hedge.
function sevenBack(){
 const hold=seed
 seed=1093874
 const dust=0x77766e
 reserve(-127.37,-543.33,18.59,52.79)
 hedge(-134.926,-569.16,-135.173,-490.686,2.317,2.872,0x416132)
 hedge(-132.955,-565.756,-119.173,-565.818,2.479,2.498,0x405738)
 for(let i=0;i<8;i++){
  let z=-561.485+9.382*i, x=-137.185+sin(i)*.266
  tree(x,z,10.449+1.864*cos(i),.161+.028*i,{trunk:.785,crown:1.142})
 }
 hedge(-118.855,-560.187,-118.836,-505.651,1.74,1.44,0x4b6933)
 hedge(-108.251,-562.233,-108.201,-548.113,1.493,1.265,0x57703a)
 for(let [x,z]of [[-121.984,-562.622],[-128.287,-563.367]]){
  B(x,z,-.006,.448,.445,9.789,0x99978b,stone)
  for(let y of [5.984,8.427,9.149]){
   B(x,z,y,.767,2.166,.123,0x504e49,6)
   for(let j of duo){
    B(x,z+j*.84,y+.095,.183,.163,.427,0x332a27,6)
    for(let k=0;k<3;k++)B(x,z+j*.84,y+.199+k*.112,.221,.223,.038,0x5c4d3b,6)
   }
  }
 }
 for(let z of [-.824,.832])for(let y of [8.978,9.691]){
  overheadBar(-121.984,-562.622+z,y,-125.138,-562.994+z,y-.166,.034,0x2e2e2e)
  overheadBar(-125.138,-562.994+z,y-.166,-128.287,-563.367+z,y,.034,0x2e2e2e)
 }
 B(-125.107,-562.991,3.003,5.446,2.781,.345,dust,6)
 B(-125.104,-562.981,3.321,4.821,2.516,2.181,0x537177,6)
 for(let j=-8;j<=8;j++)B(-125.11+j*.254,-564.291,3.445,.094,.186,1.816,0x779292,6)
 for(let j of [-1,0,1])B(-125.107+j*1.526,-562.79,5.478,.298,.315,.768,0x5d4635,6)
 // A plant strip with three broad old trunks behind the parcel canopy.
 for(let [x,z]of [[-104.944,-533.244],[-105.009,-526.78],[-103.294,-516.113],[-96.424,-513.056],[-103.578,-546.331]]){
  tree(x,z,12.311+.936*sin(x),.177,{lime:1.246,crown:1.045,trunk:.743})
  for(let i=0;i<4;i++)bush(x+(i-1.5)*1.178,z+.881,.929+.254*sin(i*3),0x53773c)
 }
 // Three worn seams in the concrete at the post room, like those in 46:20.
 for(let [x,z,a,u]of [[-85.598,-508.122,.837,5.342],[-85.194,-498.677,-.493,4.562],[-82.722,-489.07,.021,3.995]]){
  let p=[[x,z]]
  for(let j=1;j<=12;j++){
   const y=a+.538*sin(j*3.933)
   p.push([p[j-1][0]+u*cos(y)/12,p[j-1][1]+u*sin(y)/12])
  }
  roadStripe(p,.031,0x746d66,null,false)
 }
 for(let z of [-555.87,-539.041,-526.889,-503.044]){
  let x=z< -510?-86.427:-85.77
  groundKeep(x,z,.588,.914)
  B(x,z,.008,.485,.814,.033,0x434543,6)
  for(let i=-5;i<=5;i++)B(x,z+.071*i,.039,.47,.034,.019,0x77766d,6)
  for(let i of duo)B(x+.217*i,z,.039,.047,.812,.027,0x69665e,6)
 }
 seed=hold
}


// 2024 aerial 00:03 & 00:24. The two worn grey apartment blocks back
// onto a lower strip of black tiles. The tree belt hides the rear yards.
function wallSeven(){
 const hold=seed
 seed=36813
 const frame=0x736d65,tile=0x4e4b4a
 function oldBlock(x,z,w,d,h,count,angle){
  const body=0xa29e91,tan=0xc3bcac
  at(x,z,angle,()=>{
   const r=w*.5,f=d*.5,step=w/count
   cover(0,0,w,d)
   B(0,0,-.129,w,d,.827,0x76736c,stone)
   B(0,0,.689,w,d,h-.689,body,stone)
   B(0,0,h-.108,w+.186,d+.32,.409,0x77716b,6)
   B(0,0,h+.268,w+.17,d+.327,.176,0x51504d,roof)
   for(let j=0;j<count;j++){
    const u=(j+.5)*step-r
    if(j%3===1){
     B(u,-.206,h+.417,step+.157,d*.787,.716,body,stone)
     B(u,-.206,h+1.133,step+.292,d*.808,.217,tile,roof)
     B(u,.618,h+1.35,.79,1.334,.722,frame,stone)
    }
    let bay=j%3===0
    if(bay){
     B(u,f+.393,.41,2.742,1.402,h-.317,tan,stone)
     B(u,f+.398,h+.086,3.138,1.506,.318,frame,roof)
    }
    let edge=f+(bay?1.136:.043)
    for(let k=0;k<5;k++){
     const y=k*(h-.186)/5+.938
     if(!bay||k){
      B(u,edge,y,bay?1.668:2.12,.166,1.702,0x455153,sash,.085+.062*((j+k)%6))
      B(u,edge+.082,y-.115,bay?1.813:2.34,.228,.161,bay?0x8e8677:tan,6)
      if(!bay&&k&&(j+k)%3!==2)B(u+1.464,edge+.219,y-.183,.852,.522,.66,0xcecdc3,condenser)
      if(k===0&&j%2===1)for(let p=-4;p<=4;p++)B(u+p*.214,edge+.207,y-.028,.038,.045,1.796,frame,6)
     }else{
      B(u,edge,.185,1.728,.182,2.486,0x4b4542,6)
      B(u,edge+.352,2.678,2.369,1.13,.167,frame,6)
     }
     B(u,-f,y,1.634,.131,1.661,0x415152,sash,.23+.065*((j+3*k)%6))
     for(let s of duo)if(j===0)B(s*r,.435,y,.121,1.191,1.672,0x3e4b4d,sash,.206)
    }
    if(bay)B(u+1.51,f+.132,.064,.189,.224,h+.18,0x847b70,6)
   }
  })
 }
 oldBlock(-127.183,-536.294,21.678,11.416,16.472,5,H+.013)
 oldBlock(-127.654,-510.633,21.32,11.707,16.346,5,H+.021)
 // White houses with overhanging shallow tiles north of the taller blocks.
 at(-126.68,-554.562,H+.012,()=>{
  cover(0,0,8.541,11.301)
  B(0,0,-.049,8.542,11.299,6.683,0xdad6cb,stone)
  for(let j=0;j<7;j++){
   const w=8.554*(1-j/7)
   B(0,0,6.631+j*.31,w,11.255,.316,0xe3dfd1,6)
   for(let s of duo)B(s*w*.501,0,6.606+j*.31,.989,12.12,.255,0x44434a,pantile,1)
  }
  B(0,0,8.767,.581,12.331,.236,0x3b3a40,roof)
  for(let j=-1;j<=1;j++){
   B(j*2.738,5.667,4.264,1.564,.157,1.612,0x495352,sash,.231+.269*j)
   B(j*2.74,5.675,.984,1.45,.168,1.53,0x454647,sash,.284)
  }
 })
 // Locker wall, rain marks below the ridge and an old barred window.
 for(let [a,b]of [[-544.331,-533.863],[-533.858,-523.66],[-523.642,-509.121]]){
  let z=(a+b)*.5,h=a< -534?3.203:2.419
  B(-99.581,z,-.049,.568,b-a,h+.077,0x908874,stone)
  B(-99.566,z,h-.051,.698,b-a-.012,.234,0x777369,stone)
  B(-99.563,z,h+.171,.633,b-a,.085,0x605b58,pantile)
  for(let i=0;i<7;i++){
   let off=a+.641+(b-a-1)*landNoise(i,33+a)
   B(-99.264,off,.144,.067,.051+landNoise(i,b)*.228,.231+.586*landNoise(b,77+i),0x797561,6)
  }
 }
 at(-103.581,-539.692,H,()=>{
  cover(0,0,9.341,7.402)
  B(0,0,-.071,9.341,7.401,7.592,0xa69983,stone)
  B(0,0,7.517,9.778,7.829,.37,0x5c5953,roof)
  for(let i=-1;i<=1;i++){
   const x=i*2.866
   B(x,3.725,4.617,1.755,.223,1.962,0x424844,sash,.341)
   for(let j=-4;j<=4;j++)B(x+j*.198,3.962,4.471,.039,.062,2.258,0xaba394,6)
   for(let j of [4.495,5.046,6.658])B(x,3.936,j,1.845,.066,.062,0xaaa296,6)
  }
  B(1.129,3.927,3.413,1.183,.617,.804,0xdcdccd,condenser)
 })
 seed=hold
}


// At 46:00 the vegetable cabinets stand end-on below a charcoal fascia,
// with a separate white cupboard just outside on the southern side.
function vegetableKiosk(){
 const hold=seed
 seed=1063913
 const steel=0x525861,silver=0x9fa2a2,green=0x59a634
 paveCourt(-96.888,-543.997,-86.418,-511.229,0xa3a199,124,[
  [-96.899,-526.799,-93.016,-523.549],[-95.027,-535.729,-92.713,-533.087]])
 at(-92.373,-539.492,H,()=>{
  const w=7.338,d=4.811
  groundKeep(X,Z,w+.113,d+.379,A)
  soft(0,0,w,d)
  B(0,0,-.053,w,d,.247,0x777771,stone)
  B(0,-2.317,.112,w,.196,3.214,0x4d684b,6)
  B(0,0,3.286,w+.141,d+.124,.268,0x525660,6)
  B(0,0,3.549,w+.024,d+.017,.062,0x777c7c,roof)
  B(0,2.417,2.699,w+.106,.237,.858,steel,6)
  B(.668,2.543,3.109,4.523,.02,.56,0x646b6b,6)
  lettering(.658,2.561,3.117,'校园智慧微菜场',3.949,.486,0xf6f2e6,false,true)
  lettering(-2.574,2.559,3.091,'生鲜',.882,.356,0xf1f6db)
  B(-2.558,2.557,2.903,.921,.023,.037,green,6)
  for(let s of duo){
   B(s*3.579,-.036,.182,.169,d,3.177,s<0?0x587578:0x3e8c36,6)
   B(s*3.556,2.36,.19,.195,.219,2.565,steel,6)
   B(s*3.524,2.478,.303,.092,.023,2.326,s<0?0x8e9990:0x859898,6)
   B(s*1.604,.049,3.13,.156,3.175,.086,0xeeffe6,bulb,.216)
   B(s*3.008,2.204,.226,.906,.099,2.399,s<0?0x0e7969:0x9fb76f,6)
   for(let j=0;j<3;j++)B(s*3.005,2.261,.731+j*.643,.64,.031,.277,j%2===0?0x82bc64:0xd1d99a,6)
  }
  for(let [x,v]of [[-2.884,1],[-.343,-1],[.343,1],[2.884,-1]]){
   B(x,.007,.188,.662,3.552,2.259,0x376935,6)
   B(x,1.802,.235,.654,.054,2.227,x>1.6?green:silver,6)
   B(x,1.841,1.836,.555,.025,.519,x>1.6?0x6ab649:0xe2e0d8,6)
   B(x,1.863,2.224,.473,.026,.074,0x8e633a,6)
   for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const z=-1.385+i*.698,y=.212+j*.444
    B(x+.335*v,z,y,.047,.659,.413,j===1&&i===3?0x4d8238:(i+j)%3?0x63a239:0x67af30,6)
    if(!mobile||i>2)B(x+.362*v,z+.219,y+.108,.023,.055,.197,0x344635,6)
    if((3*i+j)%5===1)B(x+.372*v,z-.088,y+.098,.018,.18,.128,0xe0ca79,6)
   }
  }
  for(let x of duo)B(x*1.623,0,.197,.817,d-.129,.011,0x919389,6)
  // Street-side drop box with a shallow cantilever.
  B(-4.774,1.777,.039,1.273,1.313,2.214,0xe2e2db,6)
  B(-4.772,2.434,.825,1.071,.061,1.36,0xa7aaa2,6)
  B(-4.773,2.468,1.09,1.069,.067,.891,0x768692,6)
  B(-4.776,1.938,2.227,1.373,1.749,.098,0xece9df,6)
 })
 tree(-93.869,-534.765,14.923,.226,{trunk:.735,crown:.94,lime:1.218})
 parkedCycle(-96.023,-542.125,.231,0x383343,true)
 seed=hold
}



// The two banks face east, with older white doors set further back.
function sevenPackage(){
 const hold=seed
 seed=118994
 for(let z of [-530.214,-519.799]){
  parcelBank(-89.709,z,H,7.448,0xac2e41,0xba3b4c,0x562c34,0x596266,1)
  at(-89.709,z,H,()=>{
   for(let q=0;q<2;q++){
    const x=(q?.777:-2.028)
    B(x,.554,1.214,.791,.053,.591,0xcfcbab,6)
    B(x,.585,1.247,.675,.039,.446,0x304445,6)
    B(x,.608,1.399,.641,.032,.066,0x779491,6)
   }
   B(3.249,.51,.136,.538,.068,1.129,0xcb8f49,6)
   B(3.25,.549,.908,.386,.021,.147,0x57463c,6)
  })
 }
 for(let z of [-530.012,-519.878])parcelBank(-96.127,z,H,6.644,0xe3e5de,0xb6bdbc,0x505453,0x6a747c,2)
 tree(-94.746,-525.089,13.929,.181,{trunk:.792,crown:.898,lime:1.272})
 for(let j=0;j<6;j++){
  B(-90.886,-525.994+.406*j,.049,.841,.362,.382,0x365a5b,6)
  B(-90.883,-525.995+.406*j,.411,.892,.382,.078,0x9cb4ac,6)
 }
 B(-90.883,-524.99,.03,1.05,2.862,.092,0x649495,6)
 // Wheeled wire cages along the receiving edge, behind the kerb.
 for(let [z,a] of [[-520.818,.062],[-518.947,-.081],[-517.066,.241]]){
  at(-87.685,z,H+a,()=>{
   const zinc=0x828886
   B(0,0,.17,1.592,.977,.114,0x80817e,6)
   for(let s of duo){
    for(let t of duo){
     B(s*.667,t*.37,.061,.146,.092,.164,0x414547,6)
     B(s*.741,t*.446,.214,.043,.049,1.159,0x767978,6)
    }
    for(let y of [.377,.756,1.108,1.362]){
     B(0,s*.451,y,1.514,.035,.038,zinc,6)
     B(s*.738,0,y,.031,.898,.037,zinc,6)
    }
    for(let i=1;i<8;i++)B(-.736+.184*i,s*.451,.27,.026,.024,1.072,zinc,6)
    for(let i=1;i<5;i++)B(.739*s,-.452+.181*i,.27,.024,.023,1.072,zinc,6)
   }
   soft(0,0,1.71,1.051)
  })
 }
 // The temporary collection canopy between the final locker and the office.
 at(-91.319,-513.459,H,()=>{
  const red=0x922d46
  for(let s of duo)for(let t of duo)B(s*1.853,t*1.843,-.027,.065,.064,2.641,0xb3b0a5,6)
  B(0,0,2.461,3.938,3.889,.233,red,6)
  for(let u=0;u<7;u++)B(0,0,2.69+u*.132,3.842-.54*u,3.817-.528*u,.147,u%2?red:0x9f3044,6)
  B(-.177,.788,.958,2.762,.951,.129,0xbcb8ad,stone)
  for(let u of duo)B(u*1.072-.172,.788,.025,.137,.822,.946,0x646666,6)
  B(0,-1.775,.039,3.381,.468,1.786,0x767d81,6)
  B(-.161,.819,1.071,.678,.427,.451,0xb3976b,6)
  B(-.163,.813,1.516,.109,.431,.017,0xcfbd95,6)
  soft(0,0,3.688,3.494)
 })
 seed=hold
}


// White service office, low gable and a separate blue-roofed annex.
// The green parcel sacks sit on the paving, clear of the asphalt lane.
function serviceDoor(){
 const dark=0x454748,iron=0x6b6a68,leafy=0x4a6752
 paveCourt(-105.877,-511.229,-85.593,-495.86,0xaaa89e,124)
 at(-94.643,-505.672,H,()=>{
  const w=10.321,d=8.739,f=d/2,pale=0xdbdad3
  cover(0,0,w,d)
  groundKeep(X,Z,w+.81,d+.831,A)
  B(0,0,-.081,w,d,.451,0x7c7b73,stone)
  B(0,0,.369,w,d,3.988,pale,6)
  B(0,0,4.331,w+.233,d+.28,.231,0x787776,6)
  B(0,0,4.553,w+.12,d+.12,.126,0x737983,roof)
  for(let x of [-3.654,3.648]){
   B(x,f,.861,1.651,.146,2.219,dark,6)
   B(x,f+.074,.943,1.479,.067,2.074,0x314044,121,.283)
   B(x,f+.117,.874,.055,.047,2.216,iron,6)
   B(x,f+.112,2.241,1.584,.044,.071,iron,6)
   B(x,f+.609,.058,2.967,.792,.231,0x867f71,stone)
   for(let i=-2;i<=2;i++)B(x+.548*i,f+.585,.221,.581,.718,.492+.127*cos(i+x),i%2?0x466136:0x4c653b,1,.253)
  }
  B(0,f,.086,2.673,.197,3.021,0x525755,6)
  B(0,f+.123,.164,2.464,.141,2.883,0x202629,6)
  for(let s of duo){
   B(s*1.15,f+.23,.136,.203,.086,2.879,0x657571,6)
   B(s*1.075,f+.28,1.303,.331,.056,.138,0x2a657a,6)
   B(1.172*s,f+.631,2.938,.102,1.531,.098,dark,6)
  }
  B(1.825,f+.111,1.734,.632,.112,.991,0x716c5b,6)
  for(let i=0;i<4;i++)B(1.825,f+.18,2.445-i*.109,.481,.066,.034,0x574a3a,6)
  B(-1.89,f+.068,1.383,.72,.057,.99,0xd1cdb3,6)
  B(0,f+.469,.021,2.662,.842,.184,0xa9a394,stone)
  B(0,f+1.119,.021,2.17,.476,.066,0x733735,6)
  for(let k=0;k<5;k++)B(0,f+.149+k*.243,3.214-.063*k,3.052,.264,.124,leafy,6)
  for(let k=-7;k<=7;k++)B(.198*k,f+1.251,2.786+.035*(abs(k)%2),.196,.136,.253,leafy,6)
  B(0,f+.271,3.631,w+.071,.732,1.341,0x494c56,6)
  B(0,f+.645,3.672,w-.081,.039,1.222,0x246390,6)
  lettering(0,f+.68,4.52,'苏州大学快递服务中心',6.391,.512,milk)
  lettering(.03,f+.68,3.978,'Express Service Center of Soochow University',7.62,.242,milk)
  for(let i=0;i<9;i++){
   const u=-4.321+.201*i
   B(u,0,4.521+i*.119,.224,d+.237,.149,0x52575c,6)
   B(-u,0,4.521+i*.119,.224,d+.237,.149,0x595c60,6)
  }
  B(0,0,4.53,5.367,d+.123,1.068,0x606269,roof)
  B(0,0,5.561,5.62,d+.221,.114,0x494e53,roof)
  B(4.899,f+1.075,.075,.802,.749,1.178,0x396041,6)
  B(4.89,f+1.126,1.255,.861,.824,.112,0x315a39,6)
  for(let i=0;i<8;i++){
   const col=[0x698069,0x65795d,0x637960,0x858c78,0x728472][i%5],u=1.063+((i%5)*.776),height=i<5?.061:.899
   at(u+(i>=5?.472:0),f+1.67+.083*cos(i),.296*sin(i*3.416),()=>{
    B(0,0,height,.736,.769,.64,col,6)
    B(0,0,height+.625,.626,.637,.181,col,6)
    B(.06,0,height+.786,.357,.268,.101,0x748369,6)
    B(.063,0,height+.879,.314,.241,.047,0x46513d,6)
    B(.266,.379,height+.273,.061,.036,.278,0x83907b,6)
   })
  }
  B(1.691,f+1.57,1.766,.868,.729,.568,0xd6c7aa,6,0,.371)
  B(1.691,f+1.57,2.333,.135,.748,.028,0xe3dbbf,6,0,.371)
  for(let j=0;j<5;j++)B(-.559,f+2.411,.06+j*.058,.431,.294,.06,j%2?0x6f8291:0xd2cdbd,6,0,sin(j)*.067)
 })
 at(-95.614,-497.395,H,()=>{
  const w=6.17,d=10.72
  cover(0,0,w,d)
  B(0,0,-.066,w,d,3.775,0xdddcd6,6)
  B(0,5.393,1.041,1.24,.11,1.901,0x485251,sash,.23)
  B(0,5.891,.048,5.477,.772,.136,0xa6a191,stone)
  B(0,5.937,.148,5.431,.698,.647,0x486634,1,.319)
  for(let j=0;j<9;j++){
   let u=w*(1-j/9)
   B(0,0,3.705+j*.203,u,d,.212,0x5d6264)
   for(let s of duo)B(s*u*.5,0,3.691+j*.203,.592,d+.423,.198,0x45484a,pantile,1)
  }
  B(0,0,5.511,.548,d+.443,.224,0x4a4e52,roof)
  B(-1.252,6.899,.057,1.61,.994,1.102,0x687759,6)
  B(-1.233,6.919,1.16,1.433,.944,.712,0xa48e6e,6)
  B(-1.237,6.923,1.874,.171,.956,.028,0xcabb93,6)
  B(.124,7.023,.047,.781,.744,.782,0x778369,6)
 })
 parkedCycle(-87.608,-500.695,H*.677,0x36373d,true)
}


// Low 5G shop at the bend immediately north of the canteen service alley.
// The entrance, blue graphic and vents all face toward the hall opposite.
function telecomHut(){
 const dark=0x313135,blue=0x2069ad
 paveCourt(-94.651,-495.86,-84.171,-483.117,0x918e8a,120)
 paveCourt(-84.171,-491.664,-82.989,-483.813,0xa9a49b,124)
 at(-90.817,-488.674,H,()=>{
  let w=8.483,d=7.732,t=d/2
  cover(0,0,w,d)
  groundKeep(X,Z,w+.178,d+.539,A)
  B(0,0,-.047,w,d,.274,0x7b7570,stone)
  B(0,0,.217,w,d,3.486,0xdfddd5,6)
  B(0,0,3.697,w+.267,d+.117,.166,0x4281a7,6)
  for(let i=-18;i<=18;i++)B(.227*i,0,3.881-.009*abs(i),.242,d+.13,.103,0x518cb8,6)
  B(0,0,3.783,w+.128,d+.117,.119,0x6a98b7,roof)
  B(0,t,.12,w,.182,3.448,dark,6)
  B(0,t+.126,.111,7.973,.177,2.955,0x283135,6)
  for(let j=0;j<3;j++){
   let x=-2.881+j*1.368
   B(x,t+.243,.237,1.302,.117,2.794,j===2?0x293842:0x33444b,121,.328)
   B(x,t+.311,1.33,1.33,.068,.151,0x4192ac,6)
   B(x-.652,t+.316,.201,.068,.052,2.861,0x817d77,6)
   if(j===1)for(let q of duo)B(x+.094*q,t+.371,1.132,.042,.052,.486,0xb7b8b2,6)
  }
  B(-3.253,t+.358,.221,.76,.083,1.106,0x225486,6)
  lettering(-3.248,t+.41,.862,'办理',.539,.233,milk)
  lettering(-3.248,t+.41,.552,'宽带',.539,.233,milk)
  // Wide blue graphic panel; no external image or live QR code.
  B(2.162,t+.249,.211,3.639,.115,2.827,0x378ebb,6)
  for(let j=0;j<6;j++)B(2.162,t+.314,.211+j*.454,3.619,.045,.461,tint(0x3f88b1,.876+j*.045),6)
  lettering(2.333,t+.359,1.668,'5G',1.28,.647,milk)
  B(.612,t+.357,1.051,.481,.061,1.047,0x7cbbd6,6)
  B(0,t-.113,3.149,w+.294,1.621,.377,dark,6)
  B(0,t-.01,3.522,w+.242,1.419,1.292,blue,6)
  B(2.936,t+.747,3.528,2.489,.122,1.292,0xf0efdf,6)
  lettering(2.923,t+.831,4.156,'5G',1.794,.794,0x1e618d)
  lettering(-.822,t+.719,4.354,'中国电信',3.392,.679,milk,false,true,true)
  lettering(-.875,t+.722,3.819,'CHINA TELECOM',2.635,.239,milk)
  // Cooler, drain grate, small perpendicular red blade.
  B(4.388,t-.281,2.188,.147,1.161,.774,0xa44335,6)
  at(4.467,t-.281,H,()=>lettering(0,.013,2.574,'mi',.721,.403,milk))
  B(4.422,t-2.59,.233,.677,1.279,.981,0xc1c3bd,condenser)
  B(3.13,t+1.273,.027,1.648,1.896,.065,0x595956,6)
  for(let i=0;i<9;i++)B(2.394+i*.184,t+1.273,.084,.093,1.867,.038,0x8a8786,6)
  B(-1.016,t+.685,.047,4.133,.927,.16,0xa8a59e,stone)
  B(-1.02,t+1.292,.043,4.181,.376,.074,0x9d9a9a,stone)
 })
}


// Low white gate room and the barred windows facing the cross street.
// The old cottage behind the sign is separated from the red-roofed wing.
function kinderLodge(){
 const dark=0x363a3c,lime=0xd7d5cb,alum=0x989582,trim=0x706e64
 const wall=-427.232,front=-427.602
 B(-101.712,wall,-.051,18.365,.618,3.418,lime,6)
 B(-101.708,front+.09,0,18.307,.157,.399,0x757266,stone)
 B(-104.166,-426.428,-.041,12.828,.993,3.446,lime,6)
 B(-103.983,-427.012,3.386,13.61,2.176,.238,0x847b71,pantile)
 B(-101.65,-427.874,3.384,18.737,.329,.184,0x645f57,6)
 for(let x of [-108.852,-106.322,-103.807,-101.294,-98.783,-94.601]){
  const w=1.813
  B(x,front+.065,.776,w+.215,.174,2.214,0xa49f95,6)
  B(x,front-.046,.934,w,.104,1.934,0x334245,121,.165)
  for(let j=-5;j<=5;j++)B(x+.173*j,front-.225,.844,.044,.054,2.093,alum,6)
  for(let y of [.816,1.334,2.347,2.924])B(x,front-.213,y,w+.07,.065,.056,0x88867d,6)
  B(x,front-.206,.699,w+.134,.345,.13,0xbbbab0,6)
  B(x,front-.164,2.963,w+.123,.236,.079,0xc6c4b6,6)
 }
 for(let x of [-110.68,-100.029,-92.763]){
  B(x,front-.089,.053,.139,.157,3.459,0xc8c8bd,6)
  for(let y of [.741,1.788,2.273])B(x,front-.104,y,.205,.184,.074,trim,6)
 }
 at(-96.814,-428.572,PI,()=>{
  B(0,0,.036,1.511,.286,2.892,0x343433,6)
  B(0,.143,.224,1.31,.039,2.031,0x305369,6)
  lettering(0,.185,1.868,'入园须知',1.042,.204,0xf4de85)
  for(let j=0;j<4;j++)B(-.022,.177,1.138+j*.133,.892+j*.048,.022,.039,0xc3cdb2,6)
  B(-.189,.181,.641,.787,.028,.292,0xdb8035,6)
  B(.411,.177,.553,.302,.032,.622,0xe1d8be,6)
  B(0,.177,2.294,1.32,.051,.493,0x813438,6)
  lettering(0,.219,2.532,'苏大幼儿园',1.187,.207,0xff7d45,false,true)
  B(0,0,.031,1.611,.688,.118,0x453e33,6)
 })
 for(let [x,u]of [[-100.97,-97.784],[-95.912,-93.47],[-110.177,-103.492]]){
  let n=ceil((u-x)/.577)
  B((x+u)/2,-428.482,.021,u-x,.819,.317,0x64584b,stone)
  for(let j=0;j<n;j++){
   let d=.778+.064*sin(j*4.571+x)
   B(x+(u-x)*(j+.5)/n,-428.436,.337,.611,.776,d,0x446034,1,.213)
   B(x+(u-x)*(j+.51)/n,-428.454,d+.24,.571,.692,.156,0x59804a,1,.251)
   for(let a of duo){
    const breadth=landNoise(j,a,x),col=breadth>.396?0x588041:0x6a8743
    const ax=x+(u-x)*(j+.49+.221*a)/n
    B(ax,-428.829,.432+.211*breadth,.303,.189,.339+.099*sin(j),col,2,.245,.138*a)
    if(j%3!==1||a<0)B(ax-.043,-428.579+.113*a,d+.292,.261,.282,.117+.161*breadth,0x74944e,2)
   }
  }
 }
 B(-102.346,-428.273,.076,1.176,.597,.984,0xc9c6b9,condenser)
 for(let i of duo)B(-102.346+i*.386,-428.238,.023,.116,.728,.117,0x777365,stone)
 // Retractable yellow gate on the western service side, parked open.
 at(-115.911,-429.082,.027,()=>{
  let n=7,bar=0xe1ad4f
  for(let t=0;t<=n;t++){
   let x=-3.426+t*.978
   for(let s of duo){
    if(t<n)overheadBar(x,0,.278+(s>0?.995:0),x+.978,0,.278+(s<0?.995:0),.089,t%3===1?dark:bar)
    if(t%2===0)B(x,.128*s,.026,.132,.112,.154,0x494740,6)
   }
   if(t%2===0)B(x,0,.151,.117,.364,.202,dark,6)
   if(t===0||t===n)B(x,0,.14,.143,.178,1.188,bar,6)
  }
  for(let y of [.209,1.28]){
   for(let j=-4;j<=4;j++)B(.774*j,0,y,.774,.168,.129,j%3===0?dark:bar,6)
  }
 })
 for(let j=0;j<4;j++)parkedCycle(-117.725+1.271*j,-431.056-.123*sin(j),H+.146*j,[0x6f3631,0x344043,0x33363d,0x938675][j],j!==3)
 hedge(-123.584,-431.46,-120.346,-430.898,1.237,1.345,0x4f6838)
}


// 清荫路北侧。园方的「我们开学啦」与探校 47:13–47:24
// 拍到门柱、车位白线、爬藤告示栏和门房防护窗。保留通行时的开门状态。
function kinderExterior(){
 const hold=seed
 seed=70411
 const post=0xc8c7be,moss=0x275540,g=0x457845
 const paint=0xdbd6c8
 // Queue apron and guardhouse. Lay the white stripes after the stone.
 paveCourt(-112.203,-434.992,-82.605,-427.28,0xa7a493,124)
 paveCourt(-92.253,-427.267,-87.304,-406.874,0xaba89d,124)
 paveCourt(-110.135,-441.156,-85.141,-439.638,0xaea798,125)
 for(let i=0;i<=6;i++){
  const x=-111.28+2.953*i
  roadStripe([[x,-434.245],[x,-429.515]],.116,paint,null,false)
  if(i%2===1)roadStripe([[x-.292,-434.323],[x+.347,-434.323]],.091,paint,null,false)
 }
 for(let s of duo){
  const x=-89.643+2.217*s
  roadStripe([[x,-428.224],[x,-433.767]],.111,paint,null,false)
  for(let j=0;j<4;j++){
   const z=-429.411-j*1.291
   roadStripe([[x-s*.09,z],[x-s*.452,z]],.067,0xdcb252,null,false)
  }
 }
 // The fascia is raised enough to keep the player's head below the beam.
 at(-89.643,-430.491,PI,()=>{
  const w=4.343,d=5.419
  groundKeep(X,Z,w+.35,d+.268,A)
  soft(0,0,w,d)
  for(let s of duo){
   const side=2.067*s
   for(let i of [-2.548,-.012,2.527]){
    B(side,i,.039,.086,.094,3.723,0x9c9d95,6)
    B(side,i,.035,.286,.249,.075,0x757570,6)
   }
   for(let j=0;j<2;j++){
    let v=-2.539+2.537*j
    for(let t of duo){
     overheadBar(side+t*.027,v,3.257,side+t*.027,v+1.241,2.417,.059,post)
     overheadBar(side+t*.027,v+1.241,2.417,side+t*.027,v+2.53,3.257,.059,post)
    }
    B(s*1.816,v+1.247,.274,.052,2.422,.053,0x9b9e98,6)
    B(s*1.816,v+1.247,1.177,.057,2.421,.068,post,6)
    for(let t of duo){
     B(s*1.816,v+1.247+t*1.093,.119,.067,.069,1.118,0x89918e,6)
     B(s*1.816,v+1.247+t*1.093,.074,.376,.197,.056,0x535351,6)
    }
    for(let j=0;j<10;j++)B(s*1.819,v+.231+j*.227,.274,.041,.038,.918,post,6)
   }
   B(side,0,3.503,.082,d,.104,post,6)
   B(side,0,3.396,.257,d,.316,moss,6)
   for(let t=0;t<16;t++)B(side,-d*.5+.178+t*.341,3.328-.079*(t%2),.274,.339,.129,moss,6)
  }
  for(let j=0;j<=7;j++){
   let span=w*(1-.106*j)
   B(0,0,3.663+.092*j,span,d+.117,.108,j===0?0x254634:0x326048,6)
  }
  for(let s of duo)B(0,s*d*.5,3.428,w,.156,.319,0x27513c,6)
  B(.017,2.799,3.48,3.439,.093,.591,0x276043,6)
  lettering(.189,2.862,3.798,'苏州大学幼儿园',2.428,.328,0xe5e1cb,false,false,true)
  B(-1.362,2.859,3.597,.353,.046,.357,0xebdfbd,6,0,.061)
  B(-1.372,2.885,3.698,.201,.042,.163,0x96673d,6)
  for(let s of duo){
   B(s*1.635,2.78,3.172,.572,.083,.304,s<0?0xa34942:0x7fb354,6)
   lettering(s*1.635,2.836,3.328,s<0?'出口':'入口',.412,.191,0x252d25)
  }
  for(let z of [-1.747,1.691]){
   B(0,z,.027,.381,.394,.059,0x696966,6)
   B(0,z,.079,.088,.081,.961,0xc1c3bd,6)
   B(0,z,1.035,.142,.151,.173,0x545656,6)
  }
  B(0,-.021,.952,.052,3.424,.101,0xb33245,6)
 })
 // Greenery spilling over the five-panel noticeboard left of the queue.
 for(let i=0;i<5;i++){
  const u=-86.567+i*.811,z=-427.943
  B(u,z,.744,.816,.182,1.576,0x7f8175,6)
  B(u,z-.094,.904,.752,.068,1.321,0xd5d2ba,6)
  B(u,z-.134,1.986,.721,.034,.177,0x977b5e,6)
  B(u,z-.138,1.373,.626,.041,.489,[0xa2ada6,0xc9ad84,0x83adab,0xb2a89d,0xccacaa][i],6)
  for(let j=0;j<3;j++)B(u,z-.147,.997+j*.093,.525+j*.038,.043,.026,0x989787,6)
 }
 B(-84.958,-428.474,.037,4.276,.759,.279,0x787767,stone)
 for(let j=0;j<10;j++){
  const x=-86.463+.361*j
  B(x,-428.475,.262,.453,.682,.605+.093*cos(j),j%2?0x416632:0x577841,1,.185)
  const q=landNoise(j,558)
  B(x,-428.766,.353+.127*q,.276,.206,.324+.086*sin(j),j%3?0x4e7739:0x608040,2,.13,q*.31)
  if(j%3!==0)B(x+.059,-428.524,.702,.256,.261,.13+.248*q,0x749344,2)
  B(x,-427.42,2.679+.089*sin(j),.711,1.11,.511+.198*cos(j),j%3?g:0x60903e,1,.328)
  if(j%2)B(x,-427.71,2.815+.121*sin(j),.577,.842,.435,0x578744,1,.307)
 }
 for(let u of [-86.944,-82.992])B(u,-428.043,.149,.101,.112,2.376,0x636656,6)
 // The short brown covered return along the eastern verge.
 at(-82.216,-431.008,-H,()=>{
  for(let s of duo){
   for(let x of [-2.264,0,2.264])B(x,s*.769,.017,.131,.117,2.981,0x755343,6)
   B(0,s*.767,2.906,4.683,.173,.149,0x614739,6)
   for(let y of [.153,1.128])B(0,s*.753,y,4.62,.061,.082,0x925e46,6)
   for(let t=0;t<18;t++)B(-2.177+t*.254,s*.753,.188,.045,.043,.969,0x935f49,6)
  }
  B(0,0,3.024,4.977,2.027,.136,0x43685c,6)
  for(let i=0;i<5;i++)B(0,0,3.159+.062*i,4.93,1.983-.382*i,.082,0x496e62,6)
 })
 seed=hold
}


// Two parallel lanes beside 纵横楼. The old camphors sit in raised
// circular planters between a quiet strip against the facade and the
// through lane. TCZ 47:35–48:08, white trunks over mondo grass.
function avenueIslands(){
 const hold=seed
 seed=47537
 paveCourt(-75.389,-457.791,-4.088,-443.024,0xa7a59e,124)
 paveCourt(-6.932,-457.683,.159,-446.712,0xa5a399,124,[[-5.291,-455.889,-3.191,-451.999]])
 // The through lane and near frontage are both exposed concrete.
 // Keep firm strips through the breaks in the curb at both entrances.
 const z=-447.357
 function islandRound(x,z,r){
  const n=14,sand=0x696454
  groundKeep(x,z,r*2+.34,r*2+.34)
  for(let j=0;j<n;j++){
   let a=TAU*(j+.5)/n,x1=x+sin(a)*r,z1=z+cos(a)*r
   let d=2*r*Math.tan(PI/n)
   B(x1,z1,-.057,d+.012,.196,.303,0x8b8476,stone,0,a)
   B(x1,z1,.229,d+.027,.204,.052,j%3?0xaca596:0xb4ad9f,6,0,a)
   if(j%2===0)B(x+sin(a)*r*.692,z+cos(a)*r*.692,.136,d*1.369,.653,.039,sand,6,0,a)
   let u=x+sin(a)*r*.642,v=z+cos(a)*r*.642
   B(u,v,.176,.647,.548,.254+.141*cos(a*7),j%3?0x3a552e:0x55723d,1,.234,a)
   for(let k=0;k<(mobile?1:3);k++){
    const t=a+.31*k,x2=u+.235*cos(t),z2=v-.235*sin(t)
    overheadBar(u,v,.305,x2,z2,.416+landNoise(j,x+k)*.301,.071+k*.021,k%2?0x385c35:0x546d35)
   }
  }
  B(x,z,.102,1.381,1.347,.097,sand,6)
  tree(x,z,12.142+cos(x)*1.765,.226,{crown:1.145,trunk:.781,lime:1.416})
  soft(x,z,3.942,3.153)
 }
 for(let [x,r] of [[-70.297,1.219],[-57.908,1.221],[-48.635,1.136],[-36.023,1.176]])islandRound(x,z,r)
 // A low planted median between the old trees ends before the turn.
 for(let [x,u]of [[-68.934,-64.554],[-56.518,-49.914]]){
  const w=u-x,X0=(u+x)/2
  B(X0,z,.017,w,1.838,.224,0x766745,6)
  for(let s of duo){
   B(X0,z+s*.976,-.035,w+.136,.187,.277,0x8f8a7b,stone)
   B(X0,z+s*.976,.228,w+.131,.203,.041,0xb2ab99,6)
   B(X0+s*w*.5,z,-.025,.163,1.809,.301,0x969081,stone)
  }
  const n=ceil(w/.53)
  for(let i=0;i<n;i++)for(let v of duo){
   let sx=x+.324+(w-.669)*i/max(1,n-1),sz=z+v*.482+.084*cos(i*.59)
   B(sx,sz,.196,.571,.805,.067+.113*sin(i*2.442),i%2?0x586734:0x707f48,1,.354)
  }
 }
 // The blue-black MPV is parallel to the kerb opposite the entrance.
 campusPark(-43.891,-447.312,H+.012,0x242e3c,true)
 campusPark(-68.084,-453.683,-H-.073,0xe5e6e4)
 parkedCycle(-56.112,-448.061,.432,0x36333a,false)
 for(let j=0;j<4;j++)parkedCycle(-33.916+.135*j,-447.506+.84*j,H+.515+.173*sin(j),[0x7b684f,0x672f32,0xd0c6b6,0x505c64][j],j>1)
 // Leaf litter over grass and slightly crowned soil to the south of the lane.
 for(let [x,z,h,t]of [[-73.415,-437.508,11.721,.29],[-70.727,-429.961,10.121,.324],[-67.779,-434.18,15.845,.211],[-65.531,-439.229,11.063,.28],[-57.951,-437.647,14.821,.353],[-51.953,-434.976,12.389,.526],[-48.034,-438.932,13.544,.117],[-42.473,-434.416,16.125,.176],[-34.241,-436.864,11.824,.31],[-29.822,-433.04,12.145,.222]]){
  tree(x,z,h,t,{trunk:.74,crown:.995,lime:1.385})
 }
 for(let [x,z] of [[-64.138,-435.612],[-59.164,-432.65],[-51.418,-439.174],[-37.846,-436.081]]){
  for(let j=0;j<8;j++){
   const a=6.2831*j/8,u=x+.744*sin(a),v=z+.831*cos(a)
   if(inLane(u,v,.292))continue
   B(u,v,.097,.629,.589,.184+.089*sin(j),j%2?0x688343:0x6c883e,1,.62)
  }
 }
 planeTreeLamp(-59.139,-438.327)
 planeTreeLamp(-31.141,-438.738)
 for(let y of [0,1,2]){
  const x=-54.681+12.127*y,z=-450.139+.294*y
  groundKeep(x,z,.907,.693)
  B(x,z,.028,.691,.492,.024,0x66655f,6)
  B(x,z,.044,.637,.447,.013,0x878179,6)
  for(let i=-3;i<=3;i++)B(x+.081*i,z,.054,.043,.326,.009,0x6b6761,6)
 }
 seed=hold
}


// 照片中三道门只有中央有灰砖抱柱。下层铁条窗、外机和一排小乔木沿墙。
function zonghengEntries(){
 const hold=seed
 seed=48219
 const ivory=0xe2e0d5,mt=0x8c8b84
 for(let [x,u]of [[-72.884,-65.755],[-58.593,-43.918],[-35.764,-21.017],[-13.769,-6.357]]){
  const z=(x< -62||x> -15)?-456.719:-455.851,w=u-x
  let n=ceil(w/.811)
  B((u+x)*.5,z,.016,w,1.237,.142,0x6e644f,stone)
  for(let s of duo)B((u+x)*.5,z+s*.684,-.06,w+.045,.168,.287,0xa09782,stone)
  for(let j=0;j<n;j++){
   const v=(j+.5)/n,ax=lerp(x,u,v),p=landNoise(j,47)
   B(ax,z,.157,w/n+.031,1.131,.774+p*.128,0x4d6d36,1,.226)
   B(ax,z+.06,.859+.057*p,w/n+.026,1.076,.271+p*.06,j%3?0x70883e:0x627738,1,.326)
   for(let s of duo){
    let b=landNoise(j,104,s)
    if(b>.221)B(ax+s*.157,z+.573,.243+.253*p,.36+.163*b,.194,.353+.166*b,0x598139,2,.05,.081*s)
    if(b>.359)B(ax+s*.156,z+.34*b,1.033+.079*p,.312,.394,.103+.147*b,0x7e9947,2)
   }
  }
  for(let j=0;j<(w<9?1:3);j++){
   let X=lerp(x,u,(j+.45)/(w<9?1:3))
   B(X,z+.135,.536,.123,.131,2.417,0x644330,113,-1)
   for(let k=0;k<4;k++){
    let a=1.57*k+.307*j
    overheadBar(X,z+.135,1.417,X+.553*sin(a),z+.283+.491*cos(a),2.009+.152*k,.071,0x73503b)
    B(X+.507*sin(a),z+.33+.439*cos(a),1.798+.209*k,.938,.629,.847,k%2?0x5e7935:0x6e903b,1,.524)
   }
   B(X,z+.279,2.543,1.166,.981,.938,0x758f41,1,.499)
  }
 }
 // Dark, tiled entrance piers and recessed stone plaque.
 at(-39.709,-456.978,0,()=>{
  for(let s of duo){
   B(2.194*s,.936,.278,.564,1.237,3.511,0x6a6561,fired)
   B(2.194*s,.937,.286,.644,1.268,.281,0x817a71,stone)
   B(1.793*s,1.388,2.978,.251,.237,.738,ivory,6)
   B(1.602*s,1.387,3.195,.321,.221,.518,ivory,6)
   B(s*1.567,1.391,3.372,.46,.235,.256,ivory,6)
   B(s*1.233,.826,.911,.084,.051,1.409,0xb2aea4,6)
  }
  B(0,1.484,3.538,5.561,.343,.271,ivory,6)
  B(0,1.487,3.969,3.354,.283,.487,ivory,6)
  B(0,1.641,3.821,2.659,.078,.542,0xb1a792,6)
  lettering(.015,1.698,4.096,'纵横楼',1.733,.458,0xe3c083,false,false,true)
  B(0,1.406,4.36,5.613,.706,.161,0xd9d8cc,6)
  B(0,1.341,4.496,5.713,.873,.096,0x969386,6)
 })
 // Sloped bronze information plate to one side of the main steps.
 at(-36.358,-454.919,.207,()=>{
  B(0,0,.028,.623,.381,.864,0x403d35,6)
  B(0,0,.029,.951,.673,.139,0x4e4439,6)
  for(let k=-4;k<=4;k++){
   const y=1.093-.066*k
   B(0,.08*k,y,1.146,.141,.109,0x514133,6)
   B(0,.083*k,y+.111,1.011,.099,.031,k%2?0xaa9159:0x907445,6)
  }
 })
 for(let [x,z]of [[-58.99,-455.521],[-34.389,-454.757],[-7.271,-454.861]]){
  B(x,z,.032,.117,.132,4.647,0x50534e,6)
  for(let s of duo){
   overheadBar(x,z,4.342,x+.655*s,z,4.758,.094,0x4c534d)
   B(x+.644*s,z,4.682,.609,.538,.135,0x626967,6)
   B(x+.644*s,z,4.451,.469,.416,.236,0xf2edcd,bulb,.571)
   B(x+.644*s,z,4.369,.281,.344,.087,0xbbb797,6)
  }
 }
 // Grey extensions on the lower row match the air-conditioning units
 // visible at 47:35 and 47:54. Keep drainage stacks clear of the doors.
 for(let [u,v]of [[-62.218,9],[-39.71,7],[-17.202,9]]){
  const d=v===7?3.049:2.511,f=v===7?-457.287:-458.011
  for(let k=0;k<v;k++){
   let x=u+(k-(v-1)*.5)*d
   if(k===(v-1)*.5)continue
   if(k>0&&k<v-1&&abs(k-(v-1)*.5)>1){
    let cx=x-.48*d
    B(cx,f+.478,1.721,.789,.528,.675,0xd2d4c9,condenser)
    for(let s of duo)B(cx+.291*s,f+.532,1.608,.077,.58,.111,mt,6)
    B(cx-.322,f+.237,2.368,.085,.092,.337,0x999b91,6)
   }
   const w=v===7?1.538:1.224
   for(let j=-3;j<=3;j++)B(x+j*w*.142,f+.316,1.181,.031,.038,2.092,0x4e5251,6)
   for(let y of [1.189,2.219,3.243])B(x,f+.338,y,w,.048,.046,0x56534c,6)
  }
 }
 seed=hold
}

// Between the graduate courts and the dining lawn. The south edge has a
// protected swept corner and a chain of small transverse service covers.
function gardenFireLane(){
 const seed0=seed,cream=0xccc0ab,metal=0x353939
 reserve(38.343,-431.096,28.149,15.773)
 for(let j of [0,1]){
  let t=.241*j
  oldLine([[22.892+t,-435.016],[23.197+t,-437.925],[24.019+t,-439.326-t],[25.633,-440.056-t],[37.631,-440.074-t],[41.671,-440.22-t],[44.143,-440.332-t],[46.337,-440.506-t]],.132,j?0xd4aa48:0xcfa74c)
 }
 pavementLabel(32.779,-442.903,4.537,2.942,-H,['消防通道','禁止占用'],0xd4ac56)
 for(let [x,z,a] of [[26.827,-440.045,0],[39.184,-440.075,0],[45.247,-440.423,.083],[21.89,-435.363,H]]){
  serviceLid(x,z,.636,.374,a,0,0x666362)
 }
 serviceLid(29.533,-444.437,.916,.823,0,1)
 serviceLid(25.915,-438.691,1.204,.774,-.06,3,cream)
 serviceLid(27.615,-438.872,.668,.599,-.061,3,cream)
 at(26.774,-437.896,-H-.168,()=>{
  B(0,0,-.123,.314,.314,.266,0x928e82,stone)
  B(0,0,.051,.116,.121,3.811,metal,6)
  B(0,.119,2.745,1.377,.122,1.377,0xc3372f,117,3)
  B(0,-.104,2.754,1.345,.08,1.347,0x777a73,117,1)
  for(let h of [2.959,3.842])B(0,-.168,h,.462,.056,.083,metal,6)
 })
 // The white utility marker, two clipped spheres and red-leaved group.
 B(39.262,-438.388,-.12,.283,.28,1.057,0xe9e8db,6)
 B(39.262,-438.388,.919,.322,.317,.078,0xe6e6db,6)
 for(let [x,z,w]of [[33.84,-429.882,2.589],[38.472,-432.14,1.843],[40.489,-427.622,3.122]]){
  bush(x,z,w,0x4a7136)
 }
 for(let [x,z,h,v] of [[45.91,-437.192,8.57,.854],[46.821,-433.218,7.72,.898],[47.891,-428.321,9.48,.25],[46.863,-423.279,8.65,.856],[48.039,-417.268,7.915,.805],[47.47,-412.463,8.281,.288],[46.945,-405.748,9.314,.846],[46.992,-400.285,8.971,.814]]){
  tree(x,z,h,v,{darkLeaf:v>.74,evergreen:false,crown:.998,trunk:.577})
 }

 // Return path to the two bicycle rows stays clear under the small trees.
 twinLitterBin(26.439,-431.375,-H)
 B(27.611,-434.133,.01,1.118,1.836,.286,0x806f54,stone)
 for(let i=-3;i<=3;i++)B(27.487,-434.21+i*.218,.142,.666,.231,.59+.125*sin(i),0x557034,2,.21)
 for(let [x,z]of [[30.461,-425.568],[28.743,-425.584]]){
  B(x,z,.038,1.448,.691,1.778,0x8d9b8b,6)
  B(x,z,1.802,1.513,.746,.11,0xa6aea1,6)
  B(x,z+.321,.254,1.282,.089,1.441,0x78877a,6)
  for(let j=0;j<4;j++)B(x,z+.378,.296+j*.082,1.083,.044,.031,0x4e5d57,6)
 }
 seed=seed0
}


// Concrete apron under the two round columns, across the service court
// and down to the tiled bath entrance. Preserve a bend around the lawn.
function canteenApron(){
 const hold=seed,white=0xeae6d8
 reserve(58.61,-439.729,15.021,45.268)
 reserve(78.139,-420.478,32.262,10.452)
 groundKeep(60.774,-439.323,7.79,42.411,0)
 paveCourt(52.443,-471.987,64.082,-423.413,0xaaa9a4,124,[],1)
 paveCourt(64.082,-439.224,65.724,-423.413,0xababa5,124,[],1)
 paveCourt(49.814,-446.964,52.443,-441.18,0xaaa9a4,124,[],1)
 paveCourt(50.328,-441.18,52.443,-435.361,0xaaa9a4,124,[],1)
 paveCourt(51.242,-435.361,52.443,-423.413,0xaaa9a4,124,[],1)
 paveCourt(52.443,-423.413,93.776,-416.383,0xaba9a2)
 // Blue, silver and cream electric bikes frame the front opening. Leave
 // the route to the right-hand door and both basin lanes free.
 function box(x0,x1,z,u){
  roadStripe([[x0,z],[x1,z],[x1,u],[x0,u],[x0,z]],.094,white,null,false)
 }
 box(55.842,58.604,-462.061,-455.771)
 box(56.461,59.253,-443.959,-431.175)
 box(56.353,59.215,-468.972,-462.382)
 for(let [x,z,a,col,ev]of [[57.133,-461.129,1.166,0x484948,1],[57.147,-458.446,1.374,0x166677,1],[56.936,-456.762,.96,0xd7cbb6,0],[57.337,-463.513,1.128,0x444a43,0],[57.772,-467.788,.744,0xb4b9ac,1],[57.417,-442.793,-1.862,0x474446,1],[57.635,-437.102,1.212,0x383338,1],[57.678,-435.327,1.248,0xcdcaba,0],[57.593,-433.994,1.535,0x653639,1],[57.689,-431.943,1.233,0xd4dbd7,1],[50.878,-439.668,-1.78,0x302e33,1],[51.306,-437.562,.976,0x366984,0]]){
  parkedCycle(x,z,a-H,col,!!ev)
 }
 serviceLid(55.321,-453.572,.832,.793,.028,1)
 serviceLid(58.032,-452.839,.847,.842,-.027,2)
 serviceLid(55.474,-448.827,.884,.882,0,2)
 serviceLid(60.946,-446.481,.667,.675,0,2)
 serviceLid(54.828,-438.488,.866,.889,.099,1)
 serviceLid(58.462,-427.448,.799,.786,0,2)
 serviceLid(66.163,-422.954,.848,.827,.037,2)
 serviceLid(65.905,-420.133,.864,.881,.07,2)
 serviceLid(61.537,-422.171,.792,.785,.021,1)
 serviceLid(59.857,-447.662,.713,.326,H,0)
 serviceLid(54.763,-426.684,.784,.461,-.037,0)
 serviceLid(60.012,-456.848,.63,.327,H,0)
 oldLine([[55.483,-462.328],[55.492,-455.443]],.133)
 oldLine([[55.152,-462.328],[55.161,-455.443]],.109)
 // Keep the basin lane and the rear door accessible down the last wall.
 for(let j=0;j<4;j++)parkedCycle(79.348+j*1.485,-424.036,-H+.12*j,j===1?0x663731:0x444a4a,j!==2)
 seed=hold
}


function bathedCorner(){
 const hold=seed
 reserve(56.954,-404.836,17.548,23.168)
 groundKeep(61.661,-406,6.017,17.124,0)
 paveCourt(52.443,-416.383,64.983,-397.773,0xaaa9a5,124,[],1)
 paveCourt(64.983,-416.383,93.823,-414.485,0xaaa9a5,124)
 paveCourt(48.768,-423.413,52.443,-398.135,0xa8a79e,124,[],1)
 const col=[0x693234,0x667680,0xc9c3bc,0x415044,0x383c3d,0x946e49]
 for(let [j,z] of [-422.33,-420.845,-419.111,-417.718,-416.217,-412.029,-410.839,-409.502,-405.893,-404.441,-402.285,-399.574].entries()){
  parkedCycle(50.654+.342*cos(j),z,.224*sin(j)+PI*(j%3===1),col[(j*7+1)%6],j%4!==2)
 }
 roadStripe([[48.906,-423.048],[52.093,-423.048],[52.093,-413.268],[48.921,-413.268],[48.906,-423.048]],.098,0xe9e4d5,null,false)
 roadStripe([[48.896,-412.875],[52.13,-412.875],[52.13,-398.39],[48.913,-398.39],[48.896,-412.875]],.098,0xe9e4d5,null,false)
 for(let z of [-414.649,-404.671,-398.96]){
  serviceLid(59.156,z,.944,.937,.071,2)
 }
 serviceLid(68.013,-419.248,.689,.712,0,2)
 serviceLid(66.445,-418.636,.854,.855,.156,2)
 serviceLid(58.437,-400.36,.716,.454,H,0)
 serviceLid(59.071,-411.981,.682,.38,H,0)
 serviceLid(64.069,-416.338,.676,.245,H,0)
 twinLitterBin(47.343,-420.551,H)
 speedBump(56.962,-397.268,5.858,0)
 seed=hold
}

function bathThresholds(){
 // Looking east: women's opening, two notices, men's opening and a
 // square window. Privacy walls close each entrance beyond the sill.
 const tile=0xf3f0eb,shade=0xddd9ce,chrome=0xa19e94,grey=0x50545a,glass=0x313c42
 const panel=0xe3e0d6
 B(-.017,14.506,3.929,16.603,.197,.377,tile,6)
 B(-.956,14.249,.442,2.124,.405,3.512,tile,stone)
 B(-6.959,14.408,.444,3.479,.198,3.522,tile,stone)
 B(-5.12,12.421,.444,1.233,3.161,3.521,shade,stone)
 B(3.791,14.231,.444,1.264,.492,3.544,tile,stone)
 B(4.328,12.497,.444,.44,2.999,3.331,tile,stone)
 B(6.578,14.454,.452,4.34,.232,3.231,tile,stone)
 B(5.842,14.612,1.752,1.789,.099,1.765,glass,121,.062)
 for(let s of duo){
  B(5.842+.87*s,14.713,1.725,.092,.126,1.804,tile,6)
  B(5.842,14.699,2.624+.878*s,1.812,.147,.079,panel,6)
 }
 B(5.849,14.71,1.758,.063,.142,1.767,panel,6)
 for(let i=0;i<4;i++)B(5.36+.906*i,14.591,3.61,.811,.04,.089,shade,6)
 B(-.2,15.231,4.151,17.028,1.777,.18,shade,6)
 B(-.2,16.092,4.112,17.118,.16,.282,tile,6)
 for(let j=-1;j<=1;j++)B(j*4.89,15.583,4.086,.537,.218,.069,0xffde9b,bulb,.473)
 // Pale tiled stair wraps the end corner of the western face. Keep its
 // joints slightly offset so the four nosings remain visible from above.
 for(let j=0;j<4;j++){
  let span=16.091-.236*j,t=.471-.128*j,d=j===0?1.921:.419,z=j===0?15.281:16.44+(j-1)*.414
  B(.008,z,-.056,span,d,t+.054,j%2?0xdad5ca:0xe0dcd3,stone)
  B(.008,z+d*.5,t-.029,span+.037,.044,.023,0xada9a1,6)
  for(let i=-6;i<=6;i++)B(1.172*i,z,t-.004,.014,d-.036,.008,0xb3b1a7,6)
 }
 // Two offset glass lobbies, returning door leaves and opaque kick plates.
 for(let [x,w,label]of [[-3.534,3.294,'女'],[1.781,3.269,'男']])at(x,14.463,0,()=>{
  let lo=-w*.5,hi=w*.5
  B(0,-2.327,.469,w+.105,.226,3.269,0x4f4b47,6)
  B(0,-1.819,.461,w,.693,3.272,0x343132,6)
  B(0,-.683,.436,w,1.59,.045,0x998f85,stone)
  B(0,-1.043,3.679,w,2.276,.286,shade,6)
  B(0,.032,3.679,w+.099,.094,.412,glass,121,.081)
  B(0,.098,3.635,w+.176,.122,.057,panel,6)
  B(0,.061,4.033,w+.049,.163,.063,panel,6)
  for(let s of duo){
   let edge=s*(hi-.053)
   B(edge,-.791,.483,.134,1.901,2.571,0xc0bdb3,stone)
   B(edge,.038,.463,.11,.161,3.523,panel,6)
   let sub=s*(hi-.484)
   B(sub,.015,.499,.782,.13,.999,tile,6)
   B(sub,.008,1.499,.823,.116,2.169,glass,121,.105)
   for(let h of [.523,1.422,3.579])B(sub,.079,h,.829,.16,.078,shade,6)
   B(s*(hi-.878),.058,.476,.079,.151,3.199,panel,6)
   B(s*(hi-.837),.122,3.678,.071,.12,.36,panel,6)
  }
  // Door leaf stands inside the return, with a narrow metal pull.
  at(hi-.879,-.021,-1.41,()=>{
   B(-.436,0,.512,.811,.103,2.437,0xede9df,6)
   B(-.439,.061,1.645,.732,.039,1.095,0x34373a,121,.086)
   B(-.737,.105,1.322,.037,.053,.238,chrome,6)
  })
  B(hi-.429,.139,3.828,.226,.031,.211,tile,6)
  lettering(hi-.423,.171,3.919,label,.209,.193,0x342c29)
  B(hi-.427,.149,3.692,.422,.041,.137,0xe1eddd,6)
  lettering(hi-.425,.171,3.761,'入口',.328,.131,0x33534c)
  if(label==='男'){
   // The opaque transom keeps the pale lettering legible over the window.
   B(-.113,.174,3.657,1.536,.06,.394,0x3e4144,6)
   lettering(-.113,.222,3.856,'浴 室',1.135,.305,0xf4f0eb)
  }
  B(0,.458,.471,1.071,.056,.014,0xb58825,6)
  for(let j=0;j<6;j++)B(j*.194-.481,.458,.483,.092,.068,.011,0x272d2f,6,0,.317)
 })
 // Public notices and movable belt stands. A full-height person may pass
 // between the two rows and along the tread without crossing a rail.
 for(let [x,h]of [[-1.859,2.277],[-.678,2.258]]){
  B(x,14.511,h-.294,1.042,.074,.727,0xdfebd8,6)
  B(x,14.562,h+.279,1.024,.073,.146,0x69a859,6)
  for(let j=0;j<3;j++)B(x,14.571,h-.167+j*.114,.73-j*.137,.065,.033,j===0?0x41814a:0x737d62,6)
 }
 for(let x of [-5.014,-2.038,.252,3.328]){
  for(let z of [14.877,15.984]){
   for(let j=0;j<3;j++)B(x,z,.477+j*.004,.353,.206,.042-j*.009,chrome,6,0,j*PI/3)
   B(x,z,.507,.057,.063,.966,0x858582,6)
   B(x,z,1.459,.087,.078,.111,grey,6)
  }
  B(x,15.43,1.436,.035,1.102,.076,0x9c2b4e,6)
 }
}


// Grocery on the short northern face of the bath building. The glazed
// entrance turns the corner; the small enamel sink is at its street end.
function campusGrocery(){
 const white=0xe9e6dc,base=0x9a9c94,trim=0xd0cec0,green=0x8db84c,glass=0x394c4a
 B(0,-2.372,.424,4.472,5.323,.055,0xaca99d,stone)
 B(0,-2.462,3.961,4.436,5.192,.089,0xf1ebde,6)
 B(.164,-1.043,3.864,2.811,.488,.121,0xffeaba,4,.817)
 B(0,-4.991,.438,4.373,.12,3.574,0x626b5c,6)
 B(-1.652,-3.636,.666,1.115,2.239,3.209,0x748372,6)
 B(-.203,-3.346,.523,2.031,1.757,2.977,0x354441,77,.678)
 // Freezer and three short runs of bottles only immediately behind glass.
 for(let j=0;j<3;j++){
  B(-.349,-2.382,1.481+j*.482,2.266,.36,.079,trim,6)
  for(let i=0;i<8;i++){
   const x=-1.218+i*.228,c=[0xb04b35,0xbaa850,0x588565,0xd1cdb5,0x5a7a8d][(i+2*j)%5]
   B(x,-2.366,1.557+j*.482,.176,.226,.274,c,6)
   B(x,-2.366,1.829+j*.482,.086,.085,.073,0xeee6d9,6)
  }
 }
 B(.01,-1.819,.497,1.789,.796,.911,0xad3536,6)
 B(.01,-1.794,1.398,1.85,.92,.125,0xcccfc5,6)
 B(-.009,-1.738,1.522,1.687,.664,.051,glass,121,.215)
 B(.034,-1.372,.822,.318,.129,.309,0xeae3d4,6,0,.73)
 for(let x of [-2.18,2.143]){
  B(x,-2.414,.431,.234,5.02,3.524,white,stone)
  B(x,.017,.071,.328,.399,3.97,white,stone)
  B(x,.039,.025,.378,.391,.65,base,6)
 }
 B(-.537,.107,3.694,2.78,.114,.321,glass,121,.383)
 lettering(-.521,.195,3.855,'恒 信 教 育 超 市',2.057,.212,0xe1eab6)
 B(-1.795,.067,.475,.123,.183,3.332,trim,6)
 B(-1.892,-.003,1.376,.319,.162,1.687,glass,121,.457)
 B(.784,.029,.432,.129,.21,3.337,white,6)
 B(1.474,.117,.451,1.301,.217,3.193,white,6)
 B(1.443,.239,1.145,1.189,.033,1.817,0x6bb895,6)
 B(1.459,.281,2.283,.914,.052,.466,0xe3c962,6)
 lettering(1.457,.314,2.513,'欢迎',.66,.222,0x446154)
 lettering(1.45,.302,1.724,'购物愉快',1.039,.214,0x385e5e)
 // Green overhang seen almost edge-on walking from the dining lift.
 at(0,0,0,()=>{
 B(-2.821,.963,3.637,10.127,2.164,.153,0x92b775,6)
 for(let x of [-7.793,-5.417,-2.243,2.076]){
  overheadBar(x,.157,3.029,x,1.906,3.628,.079,0x70876b)
  B(x,1.033,3.579,.081,1.993,.107,base,6)
 }
 B(-.007,1.956,3.53,4.819,.339,1.297,0x6d8d48,6)
 B(-.007,2.144,3.652,4.697,.113,1.099,green,6)
 for(let h of [3.553,4.788])B(-.007,2.179,h,4.861,.103,.08,white,6)
 lettering(-.35,2.27,4.196,'校园超市',3.016,.503,white,false,false,true)
 B(1.588,2.232,3.919,.398,.102,.527,0xc7d0bb,6)
 B(1.588,2.29,4.328,.466,.077,.111,0x39463c,6)
 B(1.588,2.294,4.057,.412,.079,.132,0x5b7655,6)
 },.491)
 for(let j=0;j<4;j++){
  let h=.464-.129*j,z=j===0?.668:1.479+(j-1)*.391
  B(-.393,z,-.038,3.436,j===0?1.256:.392,h+.038,0xe1dccd,stone)
  B(-.393,z+(j===0?.619:.174),h-.021,3.458,.053,.022,0xbcb7a8,6)
 }
 // White porcelain basin attached outside the jamb, with a black drain.
 at(1.919,.873,0,()=>{
  B(0,0,.06,.267,.326,.963,0xd2c7ad,6)
  B(0,0,.913,.68,.563,.151,0xe9dfcb,6)
  B(0,-.24,1.023,.712,.132,.47,white,6)
  for(let i of duo)B(i*.329,0,1.062,.086,.581,.172,white,6)
  B(0,.268,1.057,.706,.076,.181,white,6)
  B(0,-.134,1.303,.082,.237,.075,0x898883,6)
  B(0,-.214,1.171,.114,.156,.173,0x747c77,6)
  B(.09,.009,1.067,.077,.077,.023,0x6b6d68,6)
  B(.237,-.291,.011,.12,.126,.87,0x343637,6)
  B(.187,-.294,.017,.767,.248,.093,0x565856,6)
 })
 for(let x of [-7.183,-5.393]){
  B(x,.277,.166,.968,.547,1.744,0xa8aaa2,6)
  for(let j=0;j<2;j++)B(x,.481,.189+j*.827,.932,.436,.766,0xc2c4b9,condenser)
  B(x+.526,.257,1.08,.072,.144,2.442,0x777568,6)
 }
 for(let x of [-9.287,-6.012,-3.723]){
  B(x,.158,2.27,1.767,.109,1.109,0x303d42,121,.264)
  for(let j=-5;j<=5;j++)B(x+.167*j,.279,2.181,.034,.044,1.293,0x666963,6)
  for(let y of [2.164,2.739,3.474])B(x,.251,y,1.817,.101,.053,0x60615f,6)
 }
}
