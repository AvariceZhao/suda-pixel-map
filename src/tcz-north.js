// 原丝绸工学院校舍。保留各楼自身的平面与立面。

// 苏州大学北区体育馆：浅坡灰黑屋顶+长条排气通风窗、正南两层浅色主门厅与外排人行廊、东西错落低矮副楼与连廊
function northCourtGym(){
 // w464270247 南面凸出段对准比赛厅。长墙方向和东侧门按蓝跑道、冬日午后阳光与街巷定位。
 cover(0,-1.327,53.076,22.963)
 cover(1.154,10.567,38.953,6.629)
 const [cx,cz]=dot(1.154,1.537)
 current.outdoorView=cam=>northGymOpenings(cam,cx,cz)
 at(1.154,1.537,0,()=>{
  northGymParquet()
  for(let s of duo)at(0,s*11.468,s>0?0:PI,()=>northGymSide(s))
  northGymGallery()
  northGymRoof()
  northGymEnds()
  // 门口的白铁门开向跑道。浅灰门楣和小号字牌沿用原导览的标识。
  const x=1.537
  B(x,11.79,3.648,4.248,.529,.524,0x3e5158)
  lettering(x,12.064,3.908,'北区体育馆',3.419,.445,0xe8e4d3)
  B(x,12.119,4.163,4.795,1.472,.132,0xb8baae,cornice)
  B(x,12.198,4.283,4.522,1.186,.054,0x6f7578,roofFelt)
  for(let u of duo)B(x+u*1.746,12.012,3.973,.121,.82,.219,0x606a6a)
 })
}

function northGymSide(s){
 const blue=0x57717c,bar=0x354645,plaster=0xeae7dc,green=0xb0d4b9,metal=0x968f77
 // 南北长墙。二层玻璃窗下有挑廊，再往上才是第三道窄气窗。
 // 外侧烟灰色，内侧明亮一些，地窗顶、两层窗台和檐下均断开，避免透墙。
 const span=3.074
 B(0,0,3.506,37.372,.369,.876,plaster,63,-4.349)
 B(0,0,8.527,37.371,.364,1.313,plaster,63,-9.827)
 B(0,0,11.439,37.388,.376,.496,plaster,63,-11.934)
 B(0,.188,9.67,37.43,.127,.099,0xc3c0b9,cornice)
 for(let i=0;i<12;i++){
  let u=(i-5.5)*span,center=i===6&&s>0
  let w=i===0||i===11?1.846:i%2?2.043:2.079
  function pier(p,q){
   const x=(p+q)*.5,d=q-p
   B(x,0,.017,d,.361,3.497,plaster,63,-3.523)
   B(x,.111,.011,d,.211,.329,0x797b77,stone)
   B(x,-.178,.12,d,.046,1.474,green)
   B(x,-.217,.253,d,.061,.116,0x825033)
   B(x,0,4.36,d,.367,4.192,plaster,63,-8.518)
   B(x,0,9.822,d,.359,1.646,plaster,63,-11.421)
  }
  function lights(y,h,n,c,clear=false){
   // 钢窗每格分四列，边上加一道深色通风横撑。局部留空，可以看到后排树影。
   if(!clear){
    B(u,.018,y,w,.106,h,c,pane,.326+((i*3+11+s)%8)*.039)
    B(u,-.057,y,w,.056,h,i%4===1?0xb9cfce:0xc6d4d5,pane,.188)
   }
   for(let j=-2;j<=2;j++){
    let x=u+w*j*.25
    B(x,0,y-.011,abs(j)===2?.058:j?.033:.046,clear?.083:.194,h+.021,bar)
   }
   for(let j=0;j<=n;j++){
    B(u,0,y+j*h/n-.019,w+.063,clear?.073:.187,j===0||j===n?.067:j===3?.064:.034,bar)
   }
  }
  if(i===0)pier(-18.891,u-w/2)
  else pier((i-6.5)*span+(i===1?1.846:i%2?2.079:2.043)/2,u-w/2)
  if(i===11)pier(u+w/2,18.891)
  if(!center){
   B(u,0,0,w+.007,.365,1.638,plaster,63,-1.566)
   B(u,.099,.012,w+.014,.239,.329,0x797b77,stone)
   B(u,-.178,.119,w+.01,.046,1.475,green)
   B(u,-.217,.252,w+.009,.061,.116,0x825033)
   B(u,.012,1.589,w+.123,.502,.091,plaster,cornice)
   B(u,0,3.114,w+.006,.361,.396,plaster,63)
   lights(1.659,1.476,3,blue,true)
   // 首层窗内的细横栏。
   for(let j=0;j<6;j++)B(u,-.091,1.748+j*.235,w,.032,.019,0x555b54)
  }else{
   // 沿南侧启用照片中白色双开门的位置，模型中两扇向外开。
   for(let j of duo){
    let x=u+j*w*.514
    B(x,.016,.166,.151,.443,3.448,0xbcb9a9)
    at(x,.211,-j*1.613,()=>{
     B(j*.452,0,.282,.898,.098,1.813,0xe7e6db,63)
     B(j*.451,0,2.095,.907,.109,.949,0xacbec5,pane,.383)
     for(let v of [0,.911])B(j*v,0,.272,.081,.153,2.892,milk)
     for(let y of [.322,2.04,2.993])B(j*.451,0,y,.981,.145,.107,milk)
     for(let k of duo)B(j*.819,.092*k,1.073,.049,.082,.386,metal)
    })
   }
   B(u,0,3.536,w+.194,.429,.096,milk)
   B(u,0,3.443,w-.023,.119,.103,0xb6cdd2,pane,.224)
   for(let i=0;i<3;i++)B(u,.372+i*.376,.012,3.149+i*.177,.913,.237-i*.074,0xbab7ae,stone)
  }
  B(u,.023,4.317,w+.11,.451,.101,0xd1d0c6,cornice)
  lights(4.399,4.158,7,0x6a838c,i===0||i===5||i===9)
  lights(9.822,1.638,3,0x809392,i%3===2)
  if(i%2===0){
   let p=u-span/2
   B(p,-.164,.329,.374,.315,11.477,plaster)
   B(p,.174,.225,.281,.282,11.709,0xddd9cf,63,-11.51)
   B(p,.242,.193,.363,.312,.564,0x808687,stone)
   B(p,-.302,10.924,.469,.459,.343,metal)
  }
  if(!(i%2)){
   B(u+span*.5,-.239,6.635,.384,.205,.246,0x5a645b)
   B(u+span*.5,-.369,6.717,.331,.081,.078,0x828e82)
   if(i===4||i===8||i===2){
    let a=u+span*.5
    B(a,-.236,1.734,.437,.044,.595,0xe4dfd2)
    B(a,-.267,2.004,.169,.052,.034,bar)
    B(a-.076,-.272,2.035,.029,.058,.066,bar)
    for(let j=0;j<8;j++){
     let f=PI*j/4
     B(a+.145*cos(f),-.267,1.974+.145*sin(f),.067,.027,.069,0xc43b29)
    }
    overheadBar(a-.096,-.296,1.926,a+.099,-.296,2.149,.043,0xc43b29)
    B(a,-.261,1.813,.241,.034,.029,bar)
   }
  }
 }
 const end=18.521
 // 绿网沿回廊一圈，墙前的木质长凳与栏杆之间留空。
 B(0,-.563,3.926,36.879,.035,4.797,0x62998a,35,-.968)
 B(0,-.543,8.714,36.916,.056,.048,0x47776c)
 for(let x of [-end,0,end]){
  overheadBar(x,-.611,8.707,x,-2.099,4.547,.047,0x54917c)
 }
 for(let x of [-17.315,-11.076,-4.669,1.363,7.583,13.754]){
  overheadBar(x,-.253,9.239,x,-.546,9.014,.064,bar)
  B(x,-.536,8.877,.368,.178,.278,bar)
  B(x,-.629,8.901,.265,.043,.173,0xe1d9b4,bulb,.543)
 }
}

function northGymGallery(){
 // 四面贯通的薄荷色挑台，下口在篮球架上方。东西端的栏杆照着篮板两边分格。
 const top=3.985,edge=0xafcfbd,iron=0x6a6257
 for(let s of duo)for(let short of [false,true]){
  let w=short?18.517:33.572,d=short?1.942:2.086
  let z=short?16.764:9.224
  at(0,0,short?s*H:s>0?0:PI,()=>{
   B(0,z+d*.5,top-.308,short?w:37.381,d,.308,0xd2d0bf)
   B(0,z,top-.349,w+.013,.137,.361,edge)
   for(let y of [.024,.309,.613,.946,1.223])B(0,z-.019,top+y,w+.032,.067,y>1?.081:.052,iron)
   const n=short?18:32
   for(let j=0;j<=n;j++)B((j/n-.5)*w,z-.037,top,.056,.087,1.267,iron)
  })
 }
 // 纪实画面东端有时钟、后门、二层木门。另一端为白色实墙。
 for(let s of duo)at(18.734*s,0,s*H,()=>{
  const light=0xece9e1
  function endPanel(x,w){
   B(x,0,.037,w,.366,3.642,light)
   B(x,-.181,.171,w,.079,1.422,0xb0d4bc)
   B(x,-.231,.252,w,.073,.116,0x845034)
  }
  if(s>0){
   for(let [a,b] of [[-11.436,-1.749],[1.749,8.133],[10.206,11.436]])endPanel((a+b)*.5,b-a)
   for(let [x,w] of [[0,3.498],[9.17,2.075]]){
    let jamb=x?0x77614c:0xf0eee2
    B(x,0,x?.214:3.473,w,.239,x?3.471:.232,x?0x756354:light)
    for(let q of duo){
     let p=x+q*w*.48
     B(p,-.083,.256,.123,.276,3.316,jamb)
     if(!x){
      B(p-q*w*.096,-.084,.272,.611,.132,1.131,0xd8d7ca)
      B(p-q*w*.096,-.019,1.411,.606,.089,1.29,0x768e92,pane,.528)
      B(p-q*w*.185,-.051,.255,.13,.228,2.571,milk)
     }else{
      B(x+q*.503,-.151,.396,.914,.063,2.677,0x927762)
      B(x+q*.117,-.209,1.252,.083,.105,.372,0x493834)
     }
    }
    B(x,-.146,x?3.107:3.451,w,.213,.106,jamb)
    if(!x)for(let k of duo){
     B(k*1.339,-.036,2.681,.701,.126,.726,0x688185,pane,.367)
     B(k*1.344,-.113,2.663,.728,.191,.081,milk)
     B(k*.982,-.116,2.674,.078,.194,.819,milk)
    }
   }

  }else endPanel(0,22.872)
  B(0,0,3.646,22.872,.381,8.143,light)
  for(let j=-2;j<=2;j++)B(j*5.219,-.185,3.928,.272,.324,7.829,0xe5e1d5)
  if(s>0){
   B(0,-.429,6.037,.558,.111,.522,iron)
   B(0,-.506,6.076,.464,.042,.436,0xebe9d6)
   B(.059,-.541,6.295,.141,.023,.043,0x58524d)
   B(-.036,-.542,6.196,.034,.023,.199,0x4d4b46,wall)
   const red=0x794631
   B(-9.157,-.198,3.973,1.316,.12,2.921,red)
   B(-9.157,-.271,3.986,1.174,.062,2.314,0x372a26)
   at(-8.582,-.293,-1.294,()=>{
    B(-.556,0,4.033,1.122,.098,2.282,0x8e533e)
    for(let k of duo){
     B(-.581,k*.053,5.218,.332,.049,.552,0x543729)
     B(-.584,k*.081,5.259,.237,.032,.477,0x859490,pane)
     B(-1.013,k*.066,4.987,.073,.077,.24,0xc7aa87)
    }
   })
  }
 })
}

function northGymRoof(){
 const steel=0x515653,tie=0x8a8a7c,slab=0xe0ddd1
 // 双坡薄顶下的三角钢桁架，横向系杆和灯座分开。
 function rafter(z){return 11.402+1.612*(1-abs(z)/11.455)}
 for(let j=-2;j<=2;j++){
  const x=j*6.148
  for(let s of duo){
   overheadBar(x,0,rafter(0),x,11.466*s,rafter(11.455),.145,steel)
   B(x,10.955*s,10.816,.294,.617,.471,steel)
   B(x,10.997*s,10.756,.518,.734,.144,steel)
   for(let i=0;i<4;i++){
    let u=2.746*i,v=u+2.746
    overheadBar(x,u*s,10.961,x,v*s,rafter(v),.091,steel)
    B(x,v*s,10.958,.095,.097,rafter(v)-10.94,steel)
   }
  }
  B(x,0,10.905,.147,22.754,.141,steel)
  B(x,0,10.931,.103,.118,2.088,steel)
  for(let z of [-7.573,-2.635,2.635,7.573]){
   B(x,z,10.831,.492,.627,.196,tie)
   B(x,z,10.768,.418,.526,.097,0xf3ebd5,bulb,.703)
  }
 }
 for(let j=-3;j<=3;j++){
  let z=j*2.839
  B(0,z,rafter(z)+.034,37.496,.118,.136,tie)
 }
 for(let s of duo){
  B(0,11.86*s,11.743,38.891,1.719,.175,slab)
  B(0,12.679*s,11.709,39.026,.15,.366,0x3c4246,cornice)
  for(let j=0;j<7;j++){
   let d=12.772/7,y=11.902+j*.238,z=(6.5-j)*d*s
   B(0,z,y-.153,38.451,d+.047,.246,slab)
   B(0,z,y,39.071,d+.026,.266,j%2?0x464c50:0x484e52,roofFelt)
   for(let q of duo){
    B(18.767*q,z,11.72,.331,d+.013,y-11.539,0xe4dfd2,wall)
    B(19.525*q,z,y-.14,.141,d+.081,.296,0x42494c,cornice)
    if(j===0){
     B(18.867*q,11.684*s,.238,.156,.171,11.372,0x797e7d)
     overheadBar(18.867*q,11.684*s,11.527,18.874*q,12.358*s,11.908,.157,0x797e7d)
    }
   }
  }
 }
 // 深灰脊盖与排水边，室内不另做架高采光台。
 B(0,0,13.586,39.231,.526,.163,0x53595c,cornice)
}

function northGymEnds(){
 const ivory=0xe5e3d8,steel=0x657072,frame=0x3f4c4e,glass=0x58707b,step=0xb3b2a9
 // 端部低翼沿主馆收进，东端一层留出玻璃门外通道。
 for(let s of duo){
  const d=s>0?22.436:23.198,x=s>0?23.789:-27.335
  const w=abs(x)-18.867,z=d*.5-14.113,cx=x-s*w*.5
  const h=s>0?7.884:7.767
  if(s<0){
   B(cx,z,.014,w,d,h,ivory,63,-h)
   B(cx,z,.009,w+.145,d+.121,.483,0x858481,stone)
  }else{
   for(let a of duo){
    let end=a>0?z+d*.5:z-d*.5,run=abs(end)-2.147,v=(end+a*2.147)*.5
    B(cx,v,.015,w,run,h,ivory,63,-h)
    B(cx,v,.012,w+.121,run+.033,.486,0x858481,stone)
    B(cx,a*2.138,.274,w,.15,1.302,0xb2c6b0)
    B(cx,a*2.065,.237,w,.074,.127,0x80796a)
    B(cx-.189,a*2.032,1.127,.157,.086,.202,0xd1c3a4)
   }
   B(cx,0,3.779,w,4.319,h-3.755,ivory,63,-h)
   B(cx,0,.012,w+.27,4.319,.222,0xb8b7ac)
   B(x-.156,0,3.536,.423,4.595,.337,ivory)
   for(let i of duo){
    B(x-.016,i*2.124,.12,.437,.44,3.72,ivory,63)
    B(x-.099,i*1.885,.268,.162,.147,3.279,frame)
    B(x-.103,i*1.513,.299,.123,.642,2.946,0x8eaaa1,pane,.183)
    B(x-.093,i*1.203,.278,.164,.089,3.287,frame)
    B(x-.107,i*1.521,1.147,.159,.626,.116,frame)
    B(x+.039,i*1.482,3.129,.267,.756,.117,frame)
    B(x+.646,i*.697,.016,1.244,1.349,.142,step,stone)
   }
   B(x+.749,0,3.676,1.958,5.732,.223,0x969b98,cornice)
   B(x+.666,0,3.886,1.861,5.649,.108,0x5b6062,roofFelt)
   B(cx,0,3.724,.55,.838,.093,milk,bulb,.428)
  }
  B(cx+.177*s,z,h-.33,w+.278,d+.482,.237,0xc8cbc2,cornice)
  B(cx+.177*s,z,h-.03,w+.475,d+.772,.161,0x494a48,cornice)
  B(cx+.147*s,z,h+.125,w+.346,d+.451,.207,s>0?0x655f57:0x938878,roofFelt)
  if(s<0)for(let j=-5;j<=5;j++){
   B(cx-.159,z+j*1.99,h+.325,w+.263,.056,.041,0x746d61)
  }
  for(let [len,u,v,a] of [[d,x,z,s*H],[w,cx,z+d*.5,0],[w,cx,z-d*.5,PI]])at(u,v,a,()=>{
   const n=len===d?6:2
   for(let i=0;i<n;i++){
    let p=(i+.5-n*.5)*len/n
    for(let j=0;j<2;j++){
     let w=min(2.649,len/n*.686),y=1.359+j*3.572
     if(!j&&s>0&&len===d&&abs(z-p)<3.482)continue
     B(p,.063,y,w+.083,.151,1.923,frame)
     B(p,.151,y+.073,w,.078,1.768,glass,sash,.313+((i*13+j*11)%7)*.042)
     B(p,.178,y+1.447,w+.123,.114,.083,steel)
     B(p,.152,y-.112,w+.291,.365,.131,0xd5d1c2,cornice)
    }
    if(i||len===d)B(p-len*.5/n,.047,3.853,.286,.274,h-4.067,0xd8d7ce,63,-h)
   }
   B(0,.086,3.978,len+.126,.186,.147,0xd7d6cc,cornice)
  })
 }
}

// 从相机往粒子投一条射线，只在开着的窗格和门洞里画室外天气。
function northGymOpenings(cam,cx,cz){
 const x=cam.position.x-cx,z=cam.position.z-cz,y=cam.position.y
 if(x< -18.712||x>23.825||abs(z)>11.492||(x>18.712&&abs(z)>2.153))return
 const m=cam.matrixWorld.elements,k=2*Math.tan(cam.fov*PI/360)/D
 return (a,b)=>{
  let p=(a-W*.5)*k,q=(D*.5-b)*k
  let u=m[0]*p+m[4]*q-m[8],v=m[2]*p+m[6]*q-m[10],h=m[1]*p+m[5]*q-m[9]
  let f=((v>0?11.468:-11.468)-z)/(v||1e-7),r=x+u*f,t=y+h*f
  if(x<=18.712&&abs(r)<18.7){
   if(v>0&&abs(r-1.537)<.925&&t>.32&&t<3.442)return true
   if(v<0)r=-r
   let i=floor(r/3.074)+6
   if(i<0||i>11||abs(r-(i-5.5)*3.074)>.917)return false
   return (t>1.69&&t<3.088)||(t>4.4&&t<8.524&&(i===0||i===5||i===9))||(t>9.873&&t<11.389&&i%3===2)
  }
  if(u<=0)return false
  let e=(23.78-x)/u,g=max(0,(18.734-x)/u)
  return abs(z+v*e)<1.131&&abs(z+v*g)<(x<18.734?.92:1.98)&&y+h*e>.231&&y+h*e<3.431
 }
}

function northGymParquet(){
 // 比赛照里的长木条、白圈、蓝线和黄线属于同一块地板，后排是木凳。
 const brown=0xb86c36,cream=0xfff5d8,blue=0x29518c,yellow=0xf5c142
 const boards=[0xc88044,0xc87b3e,0xc5763d,0xd18043,0xcd8444,0xcb7b44,0xbb6b3a,0xd48747]
 B(0,0,.012,37.557,22.88,.202,brown)
 const depth=22.768,width=37.357
 for(let j=0;j<78;j++){
  let z=depth*((j+.5)/78-.5),b=-width*.5
  for(let i=1;i<=5;i++){
   let a=i===5?width*.5:(i/5-.5)*width+sin(j*1.2865+i*2.46)*3.173
   B((a+b)*.5,z,.211,a-b,depth/78-.009,.046,boards[(j*19+i*29+j*i)%8])
   b=a
  }
 }
 // 白色端线与弧线从篮下延伸到中线，两侧的蓝黄边线各自收口。
 function stripe(x,z,w,d,c,y=.258){B(x,z,y,w,d,.019,c)}
 function arc(x,z,r,start,span,n,c,g=.074){
  for(let i=0;i<n;i++){
   let a=start+span*(i+.5)/n
   B(x+r*cos(a),z+r*sin(a),.265,2*r*sin(span/(2*n))+.016,g,.019,c,wall,0,H-a)
  }
 }
 stripe(0,0,.079,15.067,cream)
 arc(0,0,1.807,0,2*PI,36,cream)
 for(let s of duo){
  stripe(14*s,0,.077,15.055,cream)
  stripe(0,s*7.5,28.042,.076,cream)
  stripe(8.232*s,0,.072,4.874,cream)
  arc(s*8.236,0,1.789,s>0?H:-H,PI,19,cream)
  for(let q of duo){
   stripe(s*11.091,q*2.431,5.826,.078,cream)
   stripe(s*13.367,q*6.616,1.247,.076,cream)
  }
  arc(12.76*s,0,6.628,s>0?H:-H,PI,31,cream)
  stripe(s*8.964,0,.079,8.962,blue,.275)
  stripe(s*3.015,0,.077,8.979,blue,.275)
  stripe(0,s*4.476,17.978,.089,blue,.275)
  stripe(s*6.713,0,.063,6.11,yellow,.283)
  stripe(s*1.969,0,.067,6.114,yellow,.282)
  for(let q of duo)stripe(s*4.308,q*3.051,4.747,.066,yellow,.282)
 }
 for(let s of duo)at(s*13.137,0,s>0?-H:H,()=>{
  // 两座移动篮架的背板可透看，保留黑边和收口白网。
  const black=0x242932,iron=0x393e44,ring=0xd15526
  B(0,-1.873,.261,1.293,2.021,.195,black)
  for(let u of duo)for(let v of duo)B(.579*u,-1.894+.874*v,.264,.185,.211,.116,iron)
  for(let i=0;i<5;i++)B(0,-1.042-i*.05,.399+i*.426,1.136-i*.106,1.193-i*.081,.449,black)
  B(0,-1.267,2.445,.427,.497,.473,black)
  B(0,-.796,2.93,.238,1.135,.185,iron)
  for(let s of duo){
   overheadBar(.493*s,-2.335,.514,.273*s,-1.379,2.645,.077,iron)
   overheadBar(.128*s,-1.13,2.695,.796*s,-.045,3.827,.078,black)
   overheadBar(.54*s,-.042,3.458,.067*s,-1.104,2.701,.072,iron)
   B(.932*s,0,3.502,.068,.091,1.134,iron)
   B(.36*s,0,3.607,.041,.067,.454,cream)
   B(.314*s,-.43,1.189,.112,.062,.153,0x547c8b)
  }
  B(0,.005,3.457,1.933,.11,.101,black)
  B(0,0,4.621,1.918,.071,.054,0x9aada9)
  for(let y of [3.607,4.039])B(0,0,y,.768,.072,.039,cream)
  B(0,.094,3.591,.372,.253,.101,ring)
  for(let i=0;i<10;i++){
   let a=i*.2*PI
   B(.268*cos(a),.439+.268*sin(a),3.578,.212,.065,.083,ring,wall,0,H-a)
   if(i%2===0)overheadBar(.243*cos(a),.436+.243*sin(a),3.592,.142*cos(a+.234),.431+.142*sin(a+.234),3.146,.027,milk)
  }
 })
 // 两根移动网柱搁在东边的墙下，另一端是卷起的浅色垫子。
 for(let z of [-5.241,-4.127]){
  B(17.961,z,.27,.754,.461,.237,0x334576)
  B(17.933,z,.498,.12,.128,1.451,0x243961)
  B(17.934,z,1.966,.082,.084,.648,0x213455)
  for(let y of [.572,1.275,1.854])B(17.932,z,y,.166,.148,.067,0x495676)
  overheadBar(17.677,z,.399,17.918,z,.831,.087,0x263f64)
  B(17.91,z,2.582,.148,.092,.087,0x2d4253)
 }
 B(-18.146,3.913,.281,.409,5.326,.386,0xceb587)
 B(-18.146,3.913,.354,.538,5.337,.219,0xd7bc8b)
 for(let j of duo)B(-18.138,3.913+2.676*j,.381,.181,.056,.177,0x937153)
 for(let s of duo){
  for(let j of [-1,1])at((8.004+j*2.577)*s,10.488*s,s>0?PI:0,()=>{
   for(let k of duo)B(0,.08+k*.119,.728,4.996,.222,.119,0x894325)
   for(let u of [-2.236,0,2.236]){
    B(u,.081,.269,.109,.421,.465,0x563d31)
    B(u,.081,.265,.157,.699,.081,0x584635)
   }
  })
 }
}

// 顶板、压边与排水沟分开。相接的翼楼共用一边压顶。
// omit 为相接的一端，-1 在西，+1 在东。
function northFlatTop(w,d,h,deck,edge,omit=0){
 B(0,0,h-.032,w+.264,d+.28,.206,edge,cornice)
 B(0,0,h+.173,w-.255,d-.271,.13,deck,roofFelt)
 for(let s of duo){
  B(0,s*(d/2-.098),h+.167,w+.079,.281,.382,edge,stone)
  B(0,s*(d/2-.098),h+.546,w+.117,.315,.089,tint(edge,1.06),roof)
  if(s===omit)continue
  B(s*(w/2-.099),0,h+.17,.273,d-.475,.373,edge,stone)
  B(s*(w/2-.099),0,h+.542,.304,d-.485,.088,tint(edge,1.06),roof)
 }
}
function northRoofHatch(x,z,y,w,d,h,col,cap){
 B(x,z,y,w,d,h,col,stone)
 B(x,z+d*.5,y+h*.226,w*.593,.147,h*.576,0x444e53,screenWall)
 B(x,z,y+h,w+.24,d+.232,.142,cap,roof)
}

// 北区西侧五排老宿舍（i=0..4 由北至南，参考北7/北8实拍与北区导视）
function northShortHome(i){
 const specs=[
  [18.2,13.91,5],
  [19.32,15.42,5],
  [20.78,11.7,5],
  [21.776,12.187,5],
  [21.684,15.915,6]
 ]
 const idx=clamp(round(i||0),0,4)
 const [w,d,f]=specs[idx]
 const hx=w*.5,hz=d*.5

 // 5 层和 6 层的檐口高度不同
 const y0=.26,F=3.226,plinthH=idx===3?.627:idx===1?.492:.38
 const eaveY=y0+f*F+.06

 // 北8入口向外挑得较深。北7南边留出两处树池和一条穿过书院院门的横巷。
 const stairW=idx===2?4.292:3.96,halfStair=stairW*.5
 const projD=idx===2?1.551:idx===3?.807:hz>7.4?.94:1.18
 const zStair=hz+projD

 // 白墙微差、楼梯间亮白、镶灰腰线、黑褐窗框与平顶女儿墙
 const wWall=[0xedeae0,0xece7dc,0xedece5,0xf0eee6,0xece9df][idx]
 const wStair=[0xf5f4ee,0xf1ece1,0xf4f2ea,0xf5f5f0,0xf3f1ea][idx]
 const cPlinth=idx===1?0x827e73:idx===3?0x82837d:0x878b90,cBelt=idx===1?0x928d84:idx===2?0x838687:idx===3?0x777a78:0x6a6f75,cEave=0xd3d6d8
 const cFrame=0x36312d,cSill=0x4c4743,cGlass=0x2f4049
 const cPipe=0xd4d7d5,cWire=0x2d3135,cAc=0xebe7da,cBrk=0x484c52
 const cBlue=0x2658a4,cDoor=0x2c3e48,cStep=0xbcb9b1

 // 地面排除树木：仅覆盖主体及门厅范围，保留前方行走通道
 cover(0,0,w+.30,d+.30)
 const northEntry=idx===2
 cover(0,(northEntry?-1:1)*(hz+projD*.5),stairW+.30,projD+.20)

 // 局部辅助：在当前立面（z=0,+z向外）绘制黑褐窄长窗框与带夜灯窗格
 function winBox(x,z,y,ww,hh,v,withSill){
  B(x,z+.03,y,ww,.08,hh,cFrame)
  B(x,z+.06,y+.07,ww-.14,.06,hh-.14,tint(cGlass,.92+v*.15),sash,v)
  if((idx===2||idx===3)&&ww>1.2)B(x,z+.101,y+.055,.062,.047,hh-.105,cFrame)
  if(withSill)B(x,z+.08,y-.07,ww+.10,.18,.07,cSill,cornice)
 }

 // 从北8、北3间空隙能看到北9的米黄转角。阳面留深色大方窗、长横气窗和细灰色分缝。
 function nineWindow(x,y,v){
  const wide=1.831,glass=0x344041
  B(x,hz+.039,y,wide,.109,1.898,cFrame)
  B(x,hz+.086,y+.076,wide-.146,.071,1.741,glass,pane,v)
  for(let s of duo)B(x+s*.337,hz+.134,y+.058,.049,.063,1.762,cFrame)
  B(x,hz+.133,y+1.276,wide-.053,.087,.078,cFrame)
  B(x,hz+.121,y-.089,wide+.088,.307,.098,0x766b5d,cornice)
 }

 // 北7、北8实拍的蓝底圆牌
 function blueBadge(x,z,y,no){
  for(let [r,d,c] of [[.286,.114,0xdce1de],[.251,.156,cBlue]]){
   for(let n=0;n<4;n++)B(x,z+d*.5,y-r*(.94-.12*n),r*(.69+.389*n),d+.007*n,2*r*(.94-.12*n),c)
  }
  lettering(x,z+.207,y,String(no),.46,.453,0xfffdf2)
 }

 // 确定性房间夜灯权重（0..1，非随机）
 function litVal(side,col,fl){
  return ((idx*7+side*5+col*13+fl*17+29)%19)/19
 }

 const wingStart=halfStair+1.28,wingEnd=hx-.56,wingSpan=wingEnd-wingStart
 const bx0=wingStart+wingSpan*.26,bx1=wingStart+wingSpan*.78
 const southCols=[-bx1,-bx0,bx0,bx1]

 // 北8门口的两张反向照片：门头压住错开的一道腰线，东侧有外露的黑线，西侧挂外机和晒架。
 function eightFront(){
  const steel=0x666a69,shadow=0x353c3c,border=0x404442,iron=0x505454
  const x1=stairW*.5,canopy=3.387
  // 灰带只在前突的楼梯间跳高。蓝号牌在灰带上沿，窗下仅有一条深色窄边。
  B(0,hz+projD*.5,canopy,stairW,projD+.051,eaveY-canopy-.164,0xeeeae3)
  B(0,hz+projD*.5,canopy-.026,stairW+.034,projD+.055,.045,0x595958)
  for(let j=1;j<f;j++)B(0,hz+projD*.5+.042,y0+j*F+.326,stairW+.074,projD+.032,.331,0x828587)
  for(let j=1;j<f;j++){
   let wy=y0+j*F+.917
   B(0,zStair+.067,wy,1.697,.136,1.799,border)
   B(0,zStair+.148,wy+.059,1.575,.067,1.665,0x3a4446,pane,litVal(0,0,j))
   B(-.037,zStair+.183,wy+.039,.071,.077,1.716,0x373b3b)
   B(0,zStair+.064,wy-.067,1.738,.177,.07,0x676762)
  }
  B(0,hz+projD*.443,eaveY-.202,stairW+.328,projD+.637,.225,cEave,cornice)
  B(0,hz+projD*.533,eaveY+.022,stairW+.185,projD+.343,.148,0x938f8b,roof)
  blueBadge(.049,zStair+.042,4.039,8)
  B(1.733,zStair+.107,3.914,.24,.208,.224,0x784e3e)
  B(1.772,zStair+.05,3.399,.038,.055,.569,0xa9a499)
  // 檐下留宽阴影和内收的深色门扇。扇数和灯具按开口宽度推定。
  B(0,hz+.467,.003,stairW-.106,1.062,.176,0xaca9a0,stone)
  B(0,hz+1.304,.003,stairW-.071,.671,.087,0xa6a59d,stone)
  B(0,hz+.07,.178,stairW-.563,.157,3.183,shadow)
  for(let j=0;j<4;j++){
   let u=(j-1.5)*.848
   B(u,hz+.167,.263,.78,.067,2.264,j===1||j===2?0x41484a:0x313b3e,pane,j===1||j===2?.595:.317)
   B(u,hz+.167,2.632,.779,.073,.546,0x343b3e,pane,.558)
   if(j===1||j===2)B(.124*(j===1?-1:1),hz+.219,1.123,.048,.066,.495,0xbbbbb3)
  }
  for(let side of duo){
   B((x1-.231)*side,hz+.368,.167,.426,.759,canopy-.188,0x9a9992)
   B((x1-.131)*side,hz+.931,.082,.271,.406,canopy-.109,0xc4c0b7)
   B(side*.957,hz+.822,3.305,.241,.246,.059,0xffebc4,bulb,.779)
  }
  B(-x1-.404,hz+.07,1.226,.602,.101,.787,0x4c8c83)
  B(-x1-.404,hz+.136,1.844,.402,.043,.049,0xc2d8ca)
  // 西面窗外成排钢支架，东面窄窗旁仅有竖管和电缆。
  for(let j=0;j<f;j++){
   const y=y0+j*F+.967
   for(let k=0;k<4;k++){
    let x=southCols[k],v=litVal(1,k,j)
    B(x,hz+.036,y,1.422,.105,2.053,border)
    B(x,hz+.106,y+.054,1.301,.064,1.945,v>.6?0x445554:0x414746,pane,v)
    B(x-.074,hz+.133,y+.026,.056,.067,1.983,border)
    B(x,hz+.115,y-.058,1.516,.201,.068,steel)
    if(x<0)continue
    if((j+k)%3===1)B(x+.441,hz+.151,y+.067,.272,.033,1.908,0x938f80)
    const u=x-1.374
    B(u,hz+.271,y+.061,.834,.484,.641,j%2?0xdfddd4:0xe2e0d3,condenser)
    B(u,hz+.277,y+.011,.804,.508,.054,iron)
    if(!j)continue
    B(x,hz+.835,y,1.876,.063,.047,steel)
    for(let s of duo){
     B(x+.699*s,hz+.458,y,.061,.831,.063,steel)
     if(j<=2)overheadBar(x+.698*s,hz+.083,y-.394,x+.698*s,hz+.671,y,.048,iron)
    }
    if(j!==1&&!(k===2&&j===3))continue
    for(let m=0;m<3;m++){
     const q=x+.485*(m-1),cloth=k===2?[0xababa9,0xe1dbce,0x627084][m]:[0xe6ddcf,0x2c333e,0x3d4250][m]
     B(q,hz+.841,y-.128,.035,.055,.147,steel)
     B(q,hz+.846,y-.213,.381,.084,.096,cloth)
     B(q,hz+.859,y-.768-.037*m,.281,.097,.589+.037*m,cloth,cornice)
    }
   }
   B(0,hz+.036,y-.137,w-.047,.021,.035,0xb1b2aa)
  }
  for(let x of [-hx+.186,-6.91,-3.231,2.461,6.826,hx-.168]){
   B(x,hz+.121,.296,.098,.106,eaveY-.487,0xd7d8d2)
   for(let j=0;j<3;j++)B(x,hz+.124,1.329+j*F,.131,.147,.064,0xacaca6)
  }
  for(let s of duo){
   let x=s*x1,y=3.666
   for(let [u,v,du,dv]of [[.017,.152,1.261,.042],[1.261,.042,4.249,.338],[4.249,.338,6.228,.094],[6.228,.094,7.146,.375],[7.146,.375,hx-x1-.033,.201]])
    overheadBar(x+s*u,hz+.18,y+v,x+s*du,hz+.18,y+dv,.038,iron)
  }
  B(x1-.318,hz+.249,3.287,.081,.123,.474,iron)
 }

 // 1. 建筑主体、深灰勒脚与顶檐挑板
 B(0,0,0,w+.14,d+.14,plinthH,cPlinth,stone)
 B(0,0,plinthH,w,d,eaveY-.18-plinthH,wWall,idx>0&&idx<4?0:stone)
 B(0,0,eaveY-.18,w+.68,d+.76,.18,cEave,cornice)

 // 北8的门朝向晾衣架和石砖带。站在门里往右看，隔着树下的车列是北3的西山墙。
 const yBelt1=y0+F-.16
 at(0,0,northEntry?PI:0,()=>{
 // 2. 各层连续镶灰腰线（主体四面 + 楼梯间三面无缝包绕，顶层贴檐底收口）
 for(let j=1;j<=f;j++){
  let yBelt=j===f?eaveY-.36:y0+j*F-.16
  let hBelt=j===f?.18:idx===3?.249:.28
  B(0,0,idx===4?yBelt+.11:yBelt,w+.10,d+.10,idx===4&&j<f?.078:hBelt,idx===4?0xafb1ab:cBelt,idx>0&&idx<4?0:stone)
  if(!northEntry)B(0,hz+.05+(projD*.5),j===1?3.438:yBelt,stairW+.10,projD,j===1?.146:hBelt,cBelt,stone)
 }

 if(northEntry)eightFront()
 else{
  // 3. 正面凸出楼梯间与下凹入口门厅（y=3.63起挑，底层退凹留阴影与低台阶）
  B(0,hz-.18+(projD+.18)*.5,3.63,stairW,projD+.18,eaveY-.18-3.63,wStair,idx===3?0:stone)
  B(0,zStair+.01,3.57,stairW+.08,.12,.14,0xe3e3de,cornice)
  for(let s of duo){
   let px=s*(halfStair-.33)
   B(px,hz+.01+(projD-.01)*.5,0,.66,projD-.01,plinthH,cPlinth,stone)
   B(px,hz+.01+(projD-.01)*.5,plinthH,.66,projD-.01,3.63-plinthH,wStair,stone)
  }
  // 下凹门厅玻璃门、横梁、吊顶暖灯与侧壁公告板
  B(0,hz+.04,.26,2.24,.10,3.277,cFrame)
  B(0,hz+.08,.30,2.04,.08,3.184,cDoor,curtain,.74)
  B(0,hz+.12,.30,.08,.06,3.184,cFrame)
  B(0,hz+.12,2.10,2.06,.06,.08,cFrame)
  B(0,hz+projD*.5,3.57,stairW-1.32,projD-.02,.06,0xd6d7d3,cornice)
  B(0,hz+projD*.52,3.51,.38,.38,.05,0xfff0c8,bulb,.85)
  B(-(halfStair-.69),hz+projD*.52,1.18,.06,.66,.96,0x3c766c)

  // 门口两级接地低台阶（贴地y=0，总外伸不超zStair+0.36）
  B(0,hz+(projD+.08)*.5,0,stairW-1.32,projD+.08,.26,cStep,stone)
  B(0,zStair+.22,0,stairW-1.08,.28,.13,tint(cStep,.95),stone)

  // 楼梯间转角的灯箱与楼号牌
  const slitSide=idx%2===0?-1:1
  B(halfStair-.24,zStair+.06,yBelt1+.438,.22,.10,.26,0x6a473a)

  // 入口外突的楼梯间也压平收口
  B(0,hz+.46*projD,eaveY-.188,stairW+.39,projD+.697,.314,cEave,cornice)
  B(0,hz+.54*projD,eaveY+.126,stairW+.165,projD+.347,.12,0x807e7a,roof)

  // 楼梯间二层以上半层高平台窗
  for(let j=1;j<f;j++){
   let wy=y0+j*F+.56
   winBox(0,zStair,wy,1.68,1.92,.45+((idx+j)%3)*.18,true)
  }

  // 4. 主立面：房间窄长窗、梯旁窄竖窗、空调外机与支架、晾衣杆、立管、电线
  for(let j=0;j<f;j++){
   let fy=y0+j*F
   for(let k=0;k<4;k++){
    let cx=southCols[k]
    if(idx===3){
     // 北7阳面：外机在窗的西侧，首层和楼上都有晒架。双扇深框一直抵到灰带下。
     const y=fy+.986,dark=0x383e3c,ac=cx-1.423,v=litVal(1,k,j)
     B(cx,hz+.05,y,1.592,.094,1.993,dark)
     for(let s of duo){
      let u=cx+s*.375
      B(u,hz+.099,y+.052,.681,.046,1.877,tint(0x39494b,.96+.24*v),pane,v)
      if((j+k+(s===1?2:0))%4===1)B(u+.204*s,hz+.127,y+.063,.225,.025,1.855,0x988b76)
     }
     B(cx,hz+.056,y-.062,1.692,.265,.066,0xa09d94,cornice)
     B(ac,hz+.258,y+.019,.843,.411,.664,j%3?0xe5ded0:0xd4d1c4,condenser)
     for(let t of duo){
      let q=ac+.318*t
      B(q,hz+.259,y-.056,.056,.466,.088,cBrk)
      if(j<2)overheadBar(q,hz+.074,y-.371,q,hz+.371,y-.069,.046,cBrk)
     }
     continue
    }
    // 北8正门的对面，绿柜背后能看清白墙、小方窗和细横缝，底层东段未见外挂机。
    if(idx===1&&!j&&k>=2){
     B(cx,hz+.049,1.049,1.457,.11,1.764,0x716f6b)
     B(cx,hz+.126,1.107,1.338,.067,1.644,0x48565a,pane,litVal(1,k,j))
     B(cx,hz+.179,1.112,.061,.056,1.662,0x999b95)
     B(cx,hz+.111,.969,1.539,.239,.095,0xd8d6ca)
     continue
    }
    if(idx===1)nineWindow(cx,fy+.869,litVal(1,k,j))
    else winBox(cx,hz,fy+.88,1.34,2.00,litVal(1,k,j),true)
    // 外机位：二层及以上全列布置于窗内侧、腰线上方；一层布置于外侧两列近勒脚处
    let side=k<2?-1:1
    let acX=cx-side*(idx===1?1.394:1.12)
    if(j===0){
     if(k===0||k===3){
      B(acX,hz+.24,.56,.84,.42,.60,cAc,condenser)
      B(acX,hz+.25,.48,.80,.46,.08,cBrk)
     }
    }else{
     let ay=fy+.25
     B(acX,hz+.24,ay,.84,.42,.60,cAc,condenser)
     if(j<=2)B(acX,hz+.25,ay-.08,.80,.46,.08,cBrk)
    }
   }
   // 紧邻楼梯间一侧的窄长竖窗（二层及以上）
   if(j>=1&&idx!==3)winBox(slitSide*(halfStair+.70),hz,fy+.86,.64,2.04,litVal(2,0,j),false)
  }

  // 二、三层窗下细晾衣杆与少量确定性晾晒点缀
  const clothCols=[0x58738a,0xdcc8a4,0xb65949,0xe6e3d8,0x4e646e]
  if(idx===3){
   for(let j=0;j<f;j++)for(let [k,cx] of southCols.entries()){
    const y=y0+j*F+.948,dry=hz+.812
    B(cx,dry,y,1.918,.047,.046,0x777877)
    for(let s of duo){
     let u=cx+s*.683
     B(u,hz+.442,y,.051,.844,.052,0x797a75)
     if(j<3)overheadBar(u,hz+.062,y-.381,u,hz+.664,y,.044,0x626565)
    }
    const colors=[[0xcf4044,0x4a5147],[0xdadda2,0x305071,0xc95856],[0x403c34,0x7e7e76],[0x212c54,0xe4c9a6,0xc47645,0xeee7d6]][k]
    if(j===1||j===3&&k===1||j===4&&k===3)for(let [n,c] of colors.entries()){
     const x=cx+n*.425-.658
     B(x,dry,y-.149,.053,.034,.177,0x6e675f)
     B(x,dry,y-.22,.307,.084,.101,c)
     B(x,dry,y-.721-.065*((k+n)%3),n%3===0?.27:.318,.133,.558+.065*((k+n)%3),c,cornice)
    }
   }
  }else for(let m=0;m<4;m++){
   let fl=m<2?1:2,cx=southCols[(m+idx)%4],ry=y0+fl*F+.74
   B(cx,hz+.42,ry,1.44,.06,.05,0x676d73)
   B(cx+(m%2?.22:-.24),hz+.43,ry-.58,.44,.07,.58,clothCols[(idx+m)%5],cornice)
  }

  if(idx===1)for(let j=0;j<f;j++)for(let s of duo)
   B(s*(hx+halfStair)*.5,hz+.056,1.03+F*j,hx-halfStair-.015,.033,.036,0xb1aca2)

  // 主立面四根竖向雨落立管与底部弯头
  for(let px of [-(hx-.28),-(halfStair+.12),halfStair+.12,hx-.28]){
   B(px,hz+.08,.24,.10,.10,eaveY-.44,cPipe)
  }
  for(let s of duo)B(s*(halfStair+.12),hz+.14,.10,.12,.18,.18,cPipe)

  // 一二层腰线下方水平明装电线（沿主墙绕过楼梯间凸体）
  const wireY=yBelt1-.12
  B(-(hx+halfStair)*.5,hz+.08,wireY,hx-halfStair-.24,.05,.05,cWire)
  B((hx+halfStair)*.5,hz+.08,wireY,hx-halfStair-.24,.05,.05,cWire)
  for(let s of duo)B(s*(halfStair+.08),hz+.08+projD*.5,wireY,.05,projD,.05,cWire)
  B(0,zStair+.08,3.473,stairW+.20,.05,.05,cWire)
  for(let s of duo)B(s*(halfStair+.08),zStair+.08,wireY,.05,.05,3.482-wireY,cWire)

 }

 // 5. 背立面：较窄实用窗、居中走廊竖窗带、北侧小后门与少量外机
 at(0,-hz,PI,()=>{
  for(let j=0;j<f;j++){
   let fy=y0+j*F
   for(let k=0;k<4;k++)winBox(southCols[k],0,fy+1.04,1.16,1.76,litVal(3,k,j),false)
   if(j>=1){
    for(let s of duo)B(s*(bx1-1.10),.22,fy+.26,.80,.40,.58,cAc,condenser)
   }
  }
  // 居中走廊/水房竖向窗带（腰线自然分段）
  B(0,.03,y0+F+.36,1.52,.08,eaveY-y0-F-.76,cFrame)
  B(0,.06,y0+F+.44,1.36,.06,eaveY-y0-F-.92,cGlass,curtain,.38)
  // 底层北侧后门、小雨挑与接地踏步
  B(0,.04,.16,1.52,.10,2.24,cFrame)
  B(0,.08,.18,1.34,.06,2.14,0x49535b,sash,.22)
  B(0,.28,2.42,1.96,.56,.14,cEave,cornice)
  B(0,.26,0,1.74,.52,.16,cStep,stone)
  // 北侧两根转角雨落立管
  for(let s of duo)B(s*(hx-.28),.08,.24,.10,.10,eaveY-.44,cPipe)
 })

 })

 // 6. 过书院的西路上能看见北 7 和北 8 的圆牌。北 5 朝东这一面是棕色短牌和偏南的小窗。
 at(-hx,0,-H,()=>{
  winBox(0,0,1.88,.86,.92,litVal(4,0,0),false)
  for(let j=1;j<f;j++)winBox(0,0,y0+j*F+.92,.86,1.94,litVal(4,0,j),false)
  B(-hz+.42,.08,.24,.10,.10,eaveY-.44,cPipe)
 })
 at(hx,0,H,()=>{
  if(idx===1){
   for(let j=0;j<f;j++){
    const y=y0+j*F
    for(let dy of [.347,1.318,2.807])B(0,.013,y+dy,d,.061,.043,0xc5b59f)
    winBox(-1.871,0,y+.883,1.085,1.813,litVal(5,0,j),false)
   }
   B(hz-1.012,.08,.235,.116,.163,eaveY-.451,0xd1c4b1)
   return
  }
  if(idx===4){
   B(hz-.913,.094,2.494,.918,.135,.431,0x735043,cornice)
   lettering(hz-1.126,.194,2.71,'5',.291,.314,0xffe7b4)
   for(let j=0;j<f;j++)winBox(-hz+1.783,0,y0+j*F+.924,1.479,1.821,litVal(5,0,j),true)
   B(hz-1.782,.061,.423,.056,.102,eaveY-.529,0xedece3)
   return
  }
  if(idx===3){
   // 端午活动帐篷后，7号圆牌、青色竖牌和有横向绿贴的双门在同一面墙。
   blueBadge(-hz+1.103,.017,2.993,7)
   const x=.134,edge=0x494d49
   for(let i=0;i<3;i++)B(x,.211+.271*(2-i),0,2.188-i*.082,.469,.087*(i+1),i===0?0x999991:0xb2afa3,stone)
   B(x,.087,.251,1.733,.191,2.792,edge)
   B(x,.186,2.385,1.574,.059,.556,0x59605a,pane,.41)
   for(let s of duo){
    const u=x+.396*s
    B(u,.183,.326,.719,.077,1.994,0x454d4e,pane,.726)
    B(u,.228,1.521,.719,.034,.18,0x307562)
    B(u,.249,1.591,.367,.022,.039,0xc0ddd1)
    B(x+.113*s,.271,1.008,.046,.065,.414,0xa5aaa5)
   }
   B(x,.359,3.418,2.472,.823,.163,0xcccac4,cornice)
   B(x,.757,3.418,2.576,.119,.136,0xbbb9ae)
   B(-1.291,.088,1.366,.581,.046,.866,0x4096b3)
   B(-1.291,.114,1.718,.379,.03,.065,0xc6e5ec)
   B(-1.291,.117,1.888,.143,.035,.187,0xcfddda)
   B(3.181,.074,1.157,1.283,.09,1.896,0xaeaea9)
   B(3.181,.129,1.227,1.132,.049,1.755,0x536566,sash,.451)
   for(let j=1;j<f;j++){
    let y=y0+j*F+.917
    B(x,.077,y,.923,.097,1.917,0xb1b6b1)
    B(x,.131,y+.073,.796,.056,1.757,0x43595c,pane,litVal(5,0,j))
    B(x,.161,y+.049,.051,.049,1.827,0xa3aaa6)
   }
   for(let y of [1.143,4.081])B(0,.054,y,d,.039,.037,0x979890)
   for(let y of [4.193,4.293])B(0,.23,y,d,.036,.031,0x555a57)
   B(-hz+.153,.096,.228,.092,.127,eaveY-.424,0xd1d2c9)
   return
  }
  if(idx===2)blueBadge(-hz+1.126,.024,yBelt1-.447,8)
  for(let j=0;j<f;j++)winBox(idx===2?-.519:1.55,0,y0+j*F+.96,.84,1.86,litVal(5,0,j),false)
  B(-hz+.42,.08,.24,.10,.10,eaveY-.44,cPipe)
  B(-2.10,.12,.92,.56,.22,.72,0x8c9296,cornice)
 })

 // 北9、北10顶上各有一方小白帽。另三座的东端有一整条浅色顶面。
 northFlatTop(w,d,eaveY,[0x4d4949,0x48494c,0x46464a,0x484449,0x49494e][idx],0xc7c7c0)
 const low=idx<2
 const tx=low?(idx?-1.16:1.727):2.891,tz=low?(idx?1.214:-.738):-.678
 northRoofHatch(tx,tz,eaveY+.302,low?3.45:2.847,low?3.33:2.98,low?1.235:.919,wWall,low?0xe6e1d3:0x999b99)
 if(idx===0){
  // 北10东侧的浅色短翼，向北贴一段较窄的灰顶。
  const x=hx-2.332
  B(x,.671,eaveY+.304,3.835,9.365,.298,0x9f978b,stone)
  B(x,.671,eaveY+.601,4.117,9.748,.157,0xd7d4c9,roof)
  for(let s of duo)B(x+1.965*s,.671,eaveY+.758,.107,9.749,.067,0xe7e2d4,cornice)
  B(x-.344,-5.119,eaveY+.298,2.705,2.18,.195,0x777471,stone)
  B(x-.344,-5.119,eaveY+.49,2.841,2.318,.115,0x525054,roof)
 }
 // 从上方看，北5和北7的东段是成片的浅灰顶，西侧接暗色大屋面。
 if(idx===3||idx===4){
  const span=idx===3?4.028:4.404,x=hx-.258-.5*span
  B(x,0,eaveY+.304,span,d-.46,.203,idx===3?0xb8b8b2:0xadafaf,roof)
  B(x,0,eaveY+.506,span+.077,d-.426,.123,idx===3?0xd7d5cb:0xcccfc9,roof)
  B(x-span*.5+.046,0,eaveY+.626,.116,d-.329,.094,0xdbdcd6,cornice)
 }else if(!low){
  const l=d-1.349,x=hx-2.43
  for(let k=0;k<5;k++){
   let z=(k-2)*(l-.48)/4
   for(let s of duo)B(x+s*1.508,z,eaveY+.296,.164,.234,.582,cBelt)
   B(x,z,eaveY+.858,3.745,.24,.138,cEave)
  }
  B(x,0,eaveY+.996,3.943,l,.143,0xd9d8cc,roof)
  for(let s of duo)B(x+s*1.822,0,eaveY+1.13,.119,l,.077,wStair,roof)
  for(let k=-2;k<=2;k++)B(x,k*l/5,eaveY+1.137,3.61,.074,.045,cEave)
  B(-4.341,1.247,eaveY+.289,.92,.831,.442,0xbdbcb3,stone)
  B(-4.341,1.247,eaveY+.731,1.154,1.013,.111,wStair,roof)
 }
}

// 校界在北6东侧向南折两次，顺着北10、北4背后的路走，最后转向东环五六村。
// 位置参照校界和屋顶影像，砖脚、灰墙帽和墙高为近似。东端小路没有可靠的校门照片。
function northDormRim(){
 const warm=0xbfa285,cap=0x918b82
 function run(x,z,u,v,east=false){
  const w=hypot(u-x,v-z),n=max(1,round(w/5.126)),h=east?2.507:2.287
  at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
   cover(0,0,w,.428,0,.42)
   B(0,0,.009,w,.357,.491,0x9b836c,stone)
   B(0,0,.49,w,.294,h-.476,east?0xbd9b7a:0xd4cbb9,east?fired:wall)
   B(0,0,h,w,.412,.123,cap,cornice)
   for(let i=0;i<n;i++){
    const a=w*(i/n-.5)
    B(a,0,.015,.344,.447,h+.108,east?warm:0xb9b09c,stone)
    B(a,0,h+.117,.445,.53,.13,0xaca59a,cornice)
    // 近南墙的一小段延续旧照里的爬藤，其余墙面藏在树后。
    if(!east||i<n-9||i%4===1)continue
    const p=a+w*.423/n,s=.47*cos(i*3.741)
    overheadBar(p,.182,.255,p+s,.184,1.867,.066,0x81563d)
    for(let j of duo){
     overheadBar(p+s,.179,1.741,p+j*.647,.186,2.473,.054,0x74513b)
     B(p+j*.535,.226,2.176+.068*j,.912,.223,.479,0xe0dacf,leaf,.33+.025*(i%3))
    }
   }
  })
 }
 run(507.771,-989.213,561.696,-989.213)
 run(561.696,-989.213,561.696,-969.277)
 run(561.696,-969.277,648.043,-959.891)
 run(648.043,-959.891,648.043,-944.914)
 run(648.043,-944.914,750.325,-944.914)
 // 校界与东西向道路在东北角相交。只给铺装留口，不立门楼或开放标识。
 run(750.325,-941.047,750.325,-795.816,true)
 B(750.211,-944.914,.017,.353,.435,2.383,0xb9b09c,stone)
 B(750.211,-944.914,2.399,.438,.532,.133,0xaaa69b,cornice)
 reserve(752.579,-943.055,16.693,3.634)
 rect(752.815,-943.057,14.986,2.848,'#d8c8ac',0,.252)
 // 西端接到北6后方的树带。留出北10后巷的转角和北3、北4之间的通路。
 reserve(686.601,-942.903,120.792,4.409)
 reserve(745.088,-865.611,7.134,150.926)
 reserve(624.366,-797.538,12.873,7.256)
 const saved=seed
 seed=980211
 // 北4与北3间的行车道和成排大树在地块轮廓与卫星图中都可见。
 for(let [a,b] of [[638.494,642.703],[653.222,657.405],[673.128,691.511],[701.489,722.089],[730.961,737.312]]){
  let w=b-a,m=(a+b)*.5,z=-919.014
  rect(m,z,w,5.872,'#aca795',0,.398)
  rect(m,z,w-.393,5.462,'#97ac64',0,.314)
  reserve(m,z,w+.121,6.139)
  for(let s of duo)B(m,z+s*2.836,.015,w-.281,.181,.148,0xa9a298,stone)
  for(let i=0,n=max(1,round(w/7.429));i<n;i++){
   let x=a+w*(i+.5)/n,h=12.05+(i+a)%3*.793,r=round(h*.084*4)*.25*.673+.038
   tree(x,z,h,.254+((i+3)%5)*.074,{trunk:.673,crown:.837})
   B(x,z,.023,r,r,1.209,0xe7e6d8)
  }
 }
 // 北4门前停车通道的浅色划线。楼门和路口都留空。
 for(let [cx,n] of [[680.64,5],[703.461,4],[724.289,4]]){
  const w=2.528*n,z=-906.943
  reserve(cx,z,w+.742,5.037)
  rect(cx,z,w+.597,4.992,'#9e9d96',0,.291)
  parkingBays(cx,z+2.27,n,2.528,4.541,0,-1,0xe8dfc9)
  for(let j=0;j<n;j++){
   const x=cx+w*((j+.5)/n-.5)
   for(let s of duo)B(x+s*.693,z+1.653,.017,.441,.154,.123,0x65645e)
  }
 }
 // 北4宿舍南前庭：长椅、陶土花钵、晾衣架、分类垃圾桶与暖光矮柱灯
 northBench(691.0,-918.4,0)
 northBench(712.5,-918.4,0)
 northPlanter(699.2,-918.8,1.6,1.1)
 northPlanter(721.8,-918.8,1.6,1.1)
 northDryingRack(707.57,-918.6,0)
 northDualBin(688.8,-918.6,0)
 for(let lx of [694.0,714.0,725.8])northBollardLight(lx,-916.64)
 // 北4后巷很窄，北边的树栽在界墙外，枝叶伸进巷子。
 for(let j=0;j<14;j++){
  let x=653.732+j*7.017,z=-945.555,h=9.36+1.232*(j%4)
  tree(x,z,h,.313+.086*(j%5),{crown:.828,trunk:.57})
 }
 for(let [x,z,h] of [[659.228,-891.117,10.472],[659.33,-897.689,9.859],[659.099,-903.584,12.045],[721.146,-939.745,8.994],[734.857,-939.38,9.628]]){
  let r=round(h*.084*4)*.25*.604+.039
  tree(x,z,h,.357+.236*cos(x),{trunk:.604,crown:.814})
  B(x,z,.018,r,r,1.216,0xe6e3d9)
 }
 // 小区一侧只补树丛，不在校内增画一排住宅。
 for(let j=0;j<16;j++){
  const x=753.654+j%3*.882,z=-938.21+j*8.758
  tree(x,z,11.059+(j%5)*.872,.207+.133*(j%5),{crown:.927,trunk:.82})
  if(j%4!==1)bush(x+.46,z+3.286,3.38,j%2?0x698a3e:0x5b863d)
 }
 // 小区道路只画靠校界的一截，远端为边界外的树丛。
 tree(757.612,-945.441,10.131,.451,{trunk:.596,crown:.924})
 tree(763.132,-941.564,11.519,.247,{trunk:.722,crown:.951})
 for(let [x,z,r] of [[764.175,-943.935,3.488],[763.528,-941.184,3.104],[761.911,-939.197,2.721]])bush(x,z,r,0x608849)
 seed=saved
}

// 书院西路朝南的尽头是一段爬藤旧墙。东西向步道在墙的内侧，西端只接到北 5 楼角。
function northDormBoundary(){
 northDormRim()
 const z=-795.816,x0=633.957,x1=750.325,n=19,w=(x1-x0)/n
 cover((x0+x1)*.5,z,x1-x0,.561,0,.37)
 B((x0+x1)*.5,z,0,x1-x0,.396,.509,0x9b8975,stone)
 B((x0+x1)*.5,z,.497,x1-x0,.347,2.481,0xac8970,fired)
 B((x0+x1)*.5,z,2.971,x1-x0+.199,.481,.129,0xb7a28a,cornice)
 for(let i=0;i<=n;i++){
  let x=x0+i*w
  B(x,z,.09,.425,.505,3.074,0xb59780,stone)
  B(x,z,3.158,.522,.567,.103,0xc8b196,stone)
  if(i===n)break
  // 主枝沿墙攀爬。低处留一段褐色藤蔓，墙帽下分出短枝与少量叶簇。
  for(let k=0;k<3;k++){
   let j=i*3+k,u=x+w*(k+.367+.103*sin(i*4.4+k))/3,v=u+.387*sin(j*5.1),t=.483*cos(j*2.4)
   let h=1.698+.517*cos(j*5.242),dark=j%2?0x6e4b39:0x896147
   overheadBar(u,z-.211,.361,v,z-.214,h,.071,dark)
   overheadBar(v,z-.215,h,v+t,z-.215,2.969,.059,dark)
   overheadBar(v,z-.21,h,v-t*1.343,z-.212,2.527+.25*cos(j),.043,0x8f674b)
   if(j%3!==1)B(v+t,z-.246,2.644+.22*sin(j),.684+.289*cos(j*3.1),.226,.416,0xded9bd,leaf,.362+.017*(j%5))
  }
 }
 // 北 5 东侧树池旁的垃圾桶、南面停放的蓝色平板三轮车。
 reserve(660.981,-811.305,3.042,15.648)
 rect(660.895,-808.317,2.446,7.013,'#bcbdb1',0,.224)
 for(let i=0;i<7;i++)at(660.587,-810.863+.801*i,H,()=>{
  let c=i===4||i%3===0?0x28875c:0x2765a9
  for(let s of duo)B(s*.239,-.173,.026,.106,.21,.21,0x333434)
  B(0,0,.106,.544,.576,.416,c)
  B(0,0,.519,.606,.622,.428,c)
  B(0,-.018,.94,.653,.709,.087,tint(c,1.05),cornice)
  B(0,.318,.622,.226,.033,.153,0xdadfd4)
 })
 for(let i=0;i<3;i++){
  let x=660.645,z=-818.025+2.423*i
  B(x,z,.019,.123,.129,.643,0x805b47)
  B(x,z,.396,1.21,1.312,.648,i===1?0x5e9638:0x6b9b41,pine)
  B(x,z,1.04,.853,.879,.255,0x84ac4f,pine)
 }
 at(673.381,-797.017,.032,()=>{
  const blue=0x2569ad,rubber=0x27303a
  for(let [x,v] of [[-.624,-.427],[-.624,.427],[1.113,0]]){
   for(let j=0;j<8;j++){
    let a=j*PI*.25,b=a+PI*.25
    overheadBar(x+.302*cos(a),v,.358+.302*sin(a),x+.302*cos(b),v,.358+.302*sin(b),.093,rubber)
   }
   B(x,v,.263,.171,.168,.175,0xaeb3b4)
  }
  B(-.323,0,.513,1.781,1.091,.175,blue)
  B(-.33,0,.681,1.694,.949,.103,0x6989a5)
  for(let s of duo){
   B(-.313,s*.491,.706,1.782,.095,.338,blue)
   B(-.311+s*.86,0,.706,.089,1.091,.344,blue)
   B(-.788,s*.554,.733,.255,.043,.125,0xb83232)
  }
  B(.621,0,.397,.507,.511,.41,blue)
  B(.623,0,.804,.551,.515,.147,rubber)
  B(1.117,0,.352,.103,.112,.792,0x5b6466)
  B(1.108,0,1.115,.107,.733,.097,rubber)
  B(1.177,0,.932,.11,.24,.154,0xe2d1ae)
  soft(0,0,2.782,1.312,0,.862)
 })
 // 灰色箱体的格扇朝书院，红箱在北面，顶篷向西悬出。
 at(675.641,-813.147,H,()=>{
  let w=6.315
  cover(0,-.39,w,2.2,0,.441)
  B(0,0,0,w,1.136,.142,0xa39784,stone)
  B(0,0,.135,w,1.085,2.399,0x989da1)
  B(0,-.469,2.451,w+.137,2.202,.133,0xb6b8b9,roof)
  for(let j=-4;j<=4;j++){
   let x=j*.682
   B(x,.577,.223,.646,.088,2.184,0xa8aaac)
   B(x,.645,2.126,.373,.067,.164,0x515763,screenWall)
   B(x+.177,.657,1.245,.068,.069,.184,0x555f67)
   B(x,-.586,.335,.642,.113,1.927,0x808b96)
  }
  at(w*.5,0,H,()=>{
   B(0,.119,.238,.834,.364,1.069,0xb83628)
   B(0,.326,.309,.701,.063,.92,0xde4134)
   B(.176,.369,.684,.054,.043,.229,0xf2d0a4)
  })
 })
}

// 书院前面的岔路。实拍里的路标从南侧可读；箭头向左（北边）。
function northDormCourt(){
 northDormBoundary()
 reserve(673.665,-837.472,10.913,55.243)
 reserve(684.714,-878.65,32.281,6.792)
 reserve(646.549,-885.187,27.286,8.593)
 rect(673.793,-861.033,8.567,21.91,'#a0b468',0,.925)
 rect(673.904,-842.994,8.643,11.48,'#a3b578',0,.889)
 rect(673.991,-816.454,8.953,25.611,'#aabc75',0,.881)
 for(let x of [669.415,678.126])for(let [z,n] of [[-861.033,20.791],[-842.994,10.852],[-816.454,24.502]]){
  B(x,z,.011,.198,n,.141,0xa9a494,stone)
 }
 // 修齐主路两旁的树冠，树干根部刷白。
 for(let [x,z,h] of [[674.4,-861.793,8.23],[675.016,-844.439,7.61],[674.332,-822.636,8.99],[676.20,-804.237,7.38],[687.326,-881.31,10.03],[700.667,-882.072,9.14],[658.481,-888.613,10.577]]){
  tree(x,z,h,.366,{crown:x<660?.611:.89,trunk:x<660?.476:.65})
  B(x,z,.014,.516,.524,.937,0xdddccf,stone)
 }
 // 两侧的防撞柱和树下停放的电动车。
 for(let [x,z] of [[678.174,-865.272],[678.174,-870.932],[684.931,-863.547],[674.671,-828.794]]){
  let c=z>-829?0xc7382a:0x333b3b
  B(x,z,0,.471,.471,.128,0x525658,stone)
  B(x,z,.125,.283,.277,.741,c)
  for(let j=0;j<2;j++)B(x,z,.219+.298*j,.312,.319,.116,z>-829?0xe4ddbb:0xe2bd48)
 }
 for(let i=0;i<6;i++){
  let x=i<2?677.841+i*1.166:i<4?685.16+(i-2)*1.146:690.436+(i-4)*1.109
  parkedCycle(x,-877.881-.184*sin(i*1.4),1.811+.37*sin(i*4.671),[0x454f51,0xb6bcba,0x273943,0x657274,0x4b6d7e,0xe6e2d6][i],i!==2)
 }
 for(let j=0;j<3;j++)parkedCycle(673.242,-892.13-1.224*j,-.341-.075*j,[0x475658,0xe6dfcf,0x283e51][j],true)
 // 书院西边树下成对的球灯。
 for(let [x,z] of [[659.363,-867.856],[659.738,-836.367],[672.169,-796.598],[701.228,-796.522]]){
  const gray=0x353d40
  B(x,z,.019,.428,.436,.749,gray)
  B(x,z,.767,.173,.178,3.448,gray)
  B(x,z,4.197,1.358,.117,.133,gray)
  for(let s of duo){
   let u=x+s*.616
   B(u,z,4.032,.122,.124,.242,gray)
   B(u,z,3.979,.353,.35,.094,gray)
   for(let i=0;i<3;i++)B(u,z,3.572+i*.139,i===1?.458:.338,i===1?.458:.338,.144,0xfff5da,bulb,.766)
  }
  lamps.push([x,3.772,z])
 }
 // 实拍的南侧树池里插着两块向北的楼号指向牌。
 at(686.647,-827.525,-1.274,()=>{
  B(.69,0,.042,.151,.156,2.678,0x654938)
  for(let j=0;j<2;j++){
   let y=2.274-j*.426
   B(0,0,y,1.596,.137,.284,0x8e474a)
   B(0,.076,y+.038,1.504,.064,.208,0xf9f1e2)
   B(-.864,0,y+.081,.153,.141,.123,0x8e474a)
   B(-.785,0,y+.041,.121,.151,.204,0x8e474a)
   lettering(0,.118,y+.147,j?'10、9、8、7 号楼':'4、3、2、1 号楼',1.364,.145,0x4c3935)
  }
 })
 // 两只学生手绘的井盖。色块由模型分层，步行转头时避免与地面重叠。
 for(let [x,z,teal] of [[684.38,-840.918,false],[683.325,-826.324,true]]){
  disc(x,z,.01,.552,.047,0x6d6c68,stone,12)
  disc(x,z,.056,.489,.026,teal?0x72b8b2:0x82b442,0,12)
  for(let j=0;j<5;j++){
   let a=TAU*j/5,u=x+.269*sin(a),v=z+.265*cos(a)
   let c=j%2?0xb0d8e7:0xffefdc
   B(u,v,.081,.167,.043,.022,c)
   B(u,v,.082,.047,.151,.021,c)
   B(u,v,.102,.063,.068,.015,0xf3d66d)
  }
  for(let s of duo)B(x+s*.116,z,.081,.047,.051,.021,0x333639)
 }
 // 北8西北角的白柱和一截疏铁栅。只画实拍里能确认的短边，不截断通往北9的斜路。
 const corner=634.721,end=637.554,rail=0x979c9a
 reserve(635.609,-871.398,3.926,12.02)
 rect(635.979,-877.882,3.664,2.227,'#b8b6ad',0,.313)
 B(corner,-876.716,.006,.486,.492,.243,0x9c9c95,stone)
 B(corner,-876.716,.237,.405,.386,2.526,0xedeae1)
 B(corner,-876.716,2.744,.489,.472,.113,0xd3d6cc,cornice)
 B(corner,-876.921,1.409,.257,.051,.247,0xc9c8ba)
 for(let s of duo)B(corner+s*.141,-876.918,1.783,.044,.046,.868,0xc7c9c2)
 for(let y of [.272,2.079])B((end+corner)*.5,-876.721,y,end-corner,.071,.083,rail)
 for(let i=0;i<12;i++){
  let x=corner+.316+i*.218
  B(x,-876.719,.291,.043,.052,1.936,rail)
  B(x,-876.718,2.222,.068,.068,.083,0xb1b4aa)
 }
 northDormShadeTree(634.753,-871.843,11.817,.308)
 bush(636.155,-874.421,1.46,0x526d41)

 // 晒架前的苔缝砖带。相邻砖块不叠面，石面低于路缘，步行时可以从楼门直接跨过。
 rect(647.371,-888.357,24.488,3.572,'#8e866c',0,.242)
 B(647.224,-887.397,.006,24.016,1.246,.042,0x797d60)
 for(let i=0;i<35;i++)for(let j=0;j<3;j++){
  let x=635.577+i*.677+(j%2)*.294,z=-886.947-j*.425
  let fill=[0xb9b8ab,0xa5aa9d,0xb8b8aa,0xa7a999,0xaaa99d][(i*3+j*4)%5],h=.068+((i*5+j*3)%7)*.002
  B(x,z,.047,.206,.222,h,fill)
  for(let s of duo)B(x+s*.202,z,.047,.198,.353,h,fill)
 }
 B(646.992,-886.672,.01,23.781,.154,.139,0x999c8e,stone)
 B(659.112,-886.788,.009,.583,.153,.14,0x999c8e,stone,0,.408)
 B(659.489,-887.179,.009,.744,.153,.14,0x999c8e,stone,0,1.119)

 // 从晾架下向北望，三只独立绿柜立在东头白墙下，旁边一株棕榈。
 const gc=655.856
 B(gc,-889.403,.001,2.247,.774,.132,0x959587,stone)
 for(let j=0;j<3;j++){
  let x=gc+(j-1)*.708
  B(x,-889.404,.126,.665,.624,1.313,0x314740)
  B(x,-889.402,1.436,.688,.673,.082,0x4b675b)
  B(x,-889.076,.176,.606,.068,1.202,0x456054)
  B(x,-889.026,1.068,.376,.037,.156,0x944837)
  B(x,-889.005,1.132,.243,.025,.032,0xd6b393)
  B(x+.203,-889.024,.593,.058,.051,.199,0xb0b5a9)
 }
 at(651.206,-888.638,0,()=>labPalm(4.481,.277))
 treeCount++
 busy.push([651.206,-888.638,1.061])
 soft(651.206,-888.638,2.821,2.861,0,.946)
 bush(650.815,-889.276,1.118,0x487237)
 // 两排有交叉斜撑的晒架。门口留通道，衣服只在照片中挂满的那半排加密。
 for(let [x,z,w] of [[640.972,-888.858,6.419],[654.897,-888.774,5.393],[682.235,-883.129,5.66],[691.648,-883.244,5.443]]){
  const dense=x===654.897,metal=0x949d9d
  for(let s of duo){
   let u=x+s*(w*.5-.147)
   B(u,z,.017,.098,.096,1.998,metal)
   B(u,z,1.994,.083,1.036,.067,metal)
   for(let side of duo)overheadBar(u,z,1.524,u,z+.436*side,2.018,.059,metal)
  }
  for(let v of [-.414,-.137,.137,.414])B(x,z+v,2.032,w,.063,.064,metal)
  if(dense){
   // 绿柜与晒架之间能透过去看见墙脚。将衣物分成两段，保留中间的空隙。
   const clothes=[[-2.249,0x302e30,.889],[-1.856,0xf2f0df,.943],[-1.397,0x733340,1.02],
    [-.965,0x373b46,.847],[-.516,0xe4cbb7,.48],[1.366,0xa8d6b5,.891],[1.888,0xf3efe4,.805],[2.306,0x953d38,.918]]
   for(let [i,[off,c,h]]of clothes.entries()){
    let u=x+off,v=z+[.412,.141,-.133][i%3],y=1.872
    B(u,v,y+.052,.024,.033,.141,i%2?0x9b6d59:metal)
    for(let a of duo)overheadBar(u,v,y+.055,u+.19*a,v,y-.051,.023,metal)
    B(u,v,y-.159,.418,.086,.118,c)
    B(u,v,y-h,.342,.096,h-.116,c,cornice)
    if(i>=4&&i!==6)for(let side of duo)B(u+side*.202,v,y-.467,.092,.126,.397,c,cornice)
    if(i===7)for(let s of duo)B(u,v+.052,y-h+.122+.049*s,.354,.045,.034,0xf1ecde)
    if(i===5||i===1)B(u,v,y-.072,.186,.132,.082,tint(c,.866))
   }
  }else for(let i=-2;i<=2;i++){
   if(i===-1||x>690&&i===1)continue
   let u=x+.561*i,c=[0xdbb1b3,0x4c4947,0xe9e4d6,0x88bc96,0x6b808b][i+2]
   B(u,z+.411,1.923,.036,.058,.146,metal)
   B(u,z+.411,1.764,.457,.093,.169,c)
   B(u,z+.411,1.087,.337,.096,.704,c,cornice)
  }
 }
 // 从三只绿柜向东看，树缝里露出浅蓝、青绿两排箱门和深色窄棚。
 // 只能定位到北3西面的树带附近。靠墙摆放，不能从照片判断设施用途。
 reserve(672.282,-894.997,6.408,15.858)
 rect(672.188,-894.982,6.286,15.807,'#afa89b',0,.391)
 at(674.531,-899.632,-H,()=>{
  const shell=0x4d5252
  B(0,0,.019,3.759,1.212,.137,0x9e9b91,stone)
  B(0,0,.141,3.584,.967,1.783,shell)
  B(0,-.016,2.15,3.957,1.409,.115,0x3c423f,roof)
  for(let s of duo)B(1.811*s,0,.133,.092,1.079,2.038,shell)
  for(let i=0;i<4;i++){
   const u=.878*(i-1.5),c=i<2?0x88acc2:0x94ac52
   B(u,.507,.189,.795,.091,1.024,c)
   B(u,.504,1.227,.793,.091,.638,i<2?0xe5e6df:0x57615a)
   B(u,.559,1.416,.379,.041,.193,i<2?0x485650:c)
  }
 })
 let save=seed
 for(let [x,z,h]of [[670.915,-899.258,10.732],[670.739,-893.863,12.117]]){
  rect(x,z,1.524,1.482,'#7f8364',0,.543)
  tree(x,z,h,.414,{trunk:.516,crown:.654})
 }
 seed=save
 // 北3西南角的照片能沿硬铺看到晾架和树荫下的长车列。近墙留路，晒架脚下是暗色泥地。
 rect(683.814,-882.141,29.911,10.114,'#b9b6ad',0,.354)
 rect(687.072,-881.392,19.514,3.124,'#81855e',0,.593)
 rect(686.261,-877.943,21.051,2.824,'#a5a299',0,.325)
 for(let [x,z,h,t]of [[678.013,-881.462,13.259,.371],[683.185,-881.184,11.818,.41],[692.281,-881.042,12.757,.472]])northDormShadeTree(x,z,h,t)
 // 北3楼下的车头朝楼。最西的几辆在绿柜和晒架之间也能看到。
 for(let [x,z,a,c] of [[673.681,-889.237,-.263,0x33483f],[673.392,-890.696,-.079,0x32393b],
  [682.255,-877.845,1.86,0x434a50],[683.436,-877.912,1.59,0x4c4c4d],[688.913,-878.067,1.741,0x88716a]])parkedCycle(x,z,a,c,true)
 at(673.392,-890.696,-.079,()=>{
  B(.271,0,1.026,.557,.763,.172,0xe5e5d8,cornice)
  for(let s of duo)B(.148,s*.318,.786,.483,.147,.303,0xdedccf,cornice)
 })
 // 紫卿书院前庭长椅、陶土花钵、双分类垃圾桶、消防栓与暖光矮柱灯
 northBench(687.2,-838.8,-H)
 northBench(687.2,-827.8,-H)
 northPlanter(687.0,-836.0,1.5,1.1)
 northPlanter(687.0,-830.5,1.5,1.1)
 northDualBin(686.5,-841.6,-H)
 northHydrant(686.5,-824.8)
 northBollardLight(685.5,-836.2)
 northBollardLight(685.5,-830.3)
 // 紫卿书院圆弧门厅（step_113_shot_1.png）：入口两侧陶土花钵与柔和暖光洗墙地灯（r=2.2）
 northPlanter(691.87,-836.12,1.3,.95)
 northPlanter(691.87,-830.38,1.3,.95)
 northGroundUplight(692.39,-835.1,.34,.008,.25,0,2.2)
 northGroundUplight(692.39,-831.4,.34,.008,.25,0,2.2)
 // 北3宿舍南侧庭院：长椅、陶土花钵、紧凑晾衣架与暖光矮柱灯
 northBench(697.8,-878.8,0)
 northBench(704.8,-878.8,0)
 northPlanter(701.2,-880.6,1.8,1.1)
 northPlanter(716.0,-880.6,1.8,1.1)
 northDryingRack(709.5,-880.8,0)
 for(let lx of [696.2,706.4,717.8])northBollardLight(lx,-877.4)
}

// 北7南面的宿舍门。中秋活动注明了地点，消防演练里正好能从反面看到侧门和山墙。
// 格栅采用开门时的状态，向墙边折起。门扇折角、各柱位置和净宽按现有道路缩放。
function northZiqingThreshold(){
 const x=635.69,zk=-823.663,zn=-831.662,ze=-836.441
 const metal=0x414648,cap=0x525657,inner=0x2a3133,rim=0xa39c8f
 for(let z of [zk,zn,ze]){
  B(x,z,0,.481,.501,.142,0x6e706c,stone)
  B(x,z,.139,.365,.364,3.287,metal)
  B(x-.168,z,.18,.078,.265,3.256,cap)
  B(x,z,3.412,.392,.398,.109,metal)
  for(let y of [.563,2.452]){
   let side=z===zk?-1:1
   B(x+.119,z+.204*side,y,.134,.096,.218,inner)
   B(x+.182,z+.218*side,y+.051,.084,.081,.114,0x727678)
  }
 }
 // 北边独立的矩形小门框，往里接北7的墙头。
 const mid=(zn+ze)*.5
 B(x,mid,3.316,.38,zn-ze+.332,.214,metal)
 B(x+.033,ze,3.526,.087,.104,.22,inner)
 B(x+.03,ze,3.731,.243,.253,.194,0xfffbe5,bulb,.41)
 B(x+.03,ze,3.863,.185,.185,.111,0xfffbee,bulb,.42)
 for(let y of [.263,2.578])B(x+.844,ze,y,1.636,.084,.074,metal)
 for(let j=0;j<6;j++)B(x+.361+j*.218,ze,.276,.059,.066,2.306,metal)
 // 同一排门柱的正面竖排书院名。左右斜孔用留空的三层切口表现，顶端保留圆形绛色印记。
 at(x,zk+.847,-H,()=>{
  const sign=0xc1baac,seal=0x8e3b49
  cover(0,0,1.428,.389,0,.378)
  B(0,0,0,1.373,.309,.158,inner)
  B(0,0,.154,.784,.19,2.437,sign)
  B(0,0,2.587,1.327,.201,.848,sign)
  for(let s of duo){
   B(.503*s,-.109,.157,.224,.028,2.431,0x585a58)
   B(.659*s,0,.147,.091,.284,3.32,metal)
   for(let k=0;k<6;k++){
    const y=.154+k*.406
    B(.503*s,0,y,.222,.19,.232,sign)
    for(let j=0;j<3;j++){
     let q=y+.231+j*.058,l=.058+.036*(j-1)
     B(.392*s+l*.5*s,0,q,l,.19,.059,sign)
     B((.559+l*.5)*s,0,q,.111-l,.19,.059,sign)
    }
   }
  }
  B(0,0,3.423,1.407,.277,.084,metal)
  for(let [r,col,q] of [[.335,seal,.126],[.313,0xf4e8d8,.139],[.239,seal,.151]])
   for(let j=-4;j<=4;j++)B(0,q,3.013+(j-.5)*r/4.5,2*r*sqrt(1-(j/4.5)**2),.034,r/4.5+.002,col)
  for(let t of duo){
   B(.089*t,.182,2.895,.039,.027,.234,0xfff2dc)
   B(.102*t,.182,3.117,.131,.027,.032,0xfff2dc)
   B(.152*t,.182,3.033,.032,.027,.093,0xfff2dc)
   B(.098*t,.182,3.029,.137,.027,.029,0xfff2dc)
   B(.099*t,.182,2.878,.132,.027,.032,0xfff2dc)
  }
  B(0,.183,2.898,.036,.031,.249,0xfff2dc)
  lettering(0,.134,1.456,'紫卿书院',2.256,.504,0x232526,true,false,true)
 })
 // 顶格较宽，中段每一竖杆两端各带半格，门扇中条留长方孔。
 function panel(cx,cz,a,w){
  at(cx,cz,a,()=>{
   const rail=(u,v,y,w,d,h,c)=>B(u,v,y*.907,w,d,h*.907,c)
   const pitch=(w-.139)/8
   for(let k=0;k<=8;k++){
    let u=.0695+pitch*k
    rail(u,0,.243,k===0||k===8?.111:.054,.093,k%3===0||k===8?2.674:2.243,metal)
    if(k===0||k===8)continue
    rail(u+.052,0,.408,.134,.08,.042,cap)
    rail(u+.052,0,2.283,.134,.08,.042,cap)
    rail(u+.113,0,.263,.038,.076,.153,cap)
    rail(u+.113,0,2.288,.038,.076,.182,cap)
   }
   for(let [y,h]of [[.189,.096],[2.447,.081],[2.873,.091]])rail(w*.5,0,y,w,.098,h,metal)
   rail(w-.233,0,.253,.039,.069,2.219,cap)
   for(let j=0;j<9;j++)rail(w-.167,0,.481+.218*j,.137,.076,.041,metal)
   soft(w*.5,0,w,.363,0,.765)
  })
 }
 // 两扇门各分成两联，行人和电动车从中间通过。
 const q=1.871
 panel(x+.064,zn+.22,-.083,q)
 panel(x+.064+q*cos(.083),zn+.22+q*sin(.083),PI+.077,q-.023)
 panel(x+.145,zk-.225,.198,q)
 panel(x+.145+q*cos(.198),zk-.225-q*sin(.198),PI-.091,q-.086)
}

// 从院里往西看，白山墙紧挨着门柱，宽窗靠近宣传栏。接待日摆出的桌子不作常设物。
function northZiqingOffice(){
 at(639.065,-822.348,PI,()=>{
  const w=5.628,d=2.934,f=d*.5,ivory=0xf5f2e9,ash=0x787b7a,white=0xe4e3d9
  const charcoal=0x3d4140,alum=0xa6a9a0,tile=0x484842,reed=0xd9c7a6,lace=0xf0e2c4
  cover(0,0,w,d,0,.856)
  // 白灰勒脚止于门边，阴影中的门洞与两扇窗都向内退。
  B(0,-.168,0,w,d-.336,.391,ash,stone)
  B(0,-.168,.386,w,d-.336,2.464,ivory)
  for(let [lo,hi] of [[-w*.5,-2.003],[-.328,-.147],[.777,1.054],[2.106,w*.5]]){
   B((lo+hi)*.5,f-.166,0,hi-lo,.334,.391,ash,stone)
   B((lo+hi)*.5,f-.166,.39,hi-lo,.334,2.289,ivory)
  }
  B(0,f-.17,2.674,w,.342,.189,ivory)
  // 山墙灰瓦，上缘有一条圆脊，下缘压着比瓦稍白的封檐板。
  for(let k=0;k<7;k++){
   let depth=d*(1-k/7),y=2.844+.131*k
   B(0,0,y,w-.009,depth,.142,ivory)
   for(let a of duo)B(0,a*(depth*.5-.025),y+.089,w+.258,.484,.139,k%2?0x514f4b:tile,roof)
  }
  for(let a of duo){
   B(0,a*(f+.095),2.773,w+.203,.222,.129,ash,cornice)
   B(0,a*(f+.198),2.861,w+.27,.124,.139,0x363a39,roof)
   for(let b of duo)overheadBar(a*(w*.5+.087),0,3.849,a*(w*.5+.087),b*(f+.202),2.945,.126,charcoal)
  }
  B(0,0,3.789,w+.329,.219,.111,0x3e3f3b,roof)
  for(let [u,ww] of [[-1.1655,1.675],[1.58,1.052]]){
   B(u,f-.166,0,ww,.334,.391,ash,stone)
   B(u,f-.166,.39,ww,.334,.492,ivory)
   B(u,f-.166,2.324,ww,.334,.357,ivory)
   B(u,f-.216,.868,ww,.077,1.459,alum)
   B(u,f-.171,.927,ww-.071,.052,1.355,u<0?0x57534e:0x3f4d50,pane,u<0?.627:.429)
   B(u,f-.103,.884,.044,.075,1.428,white)
   B(u,f-.071,.874,ww+.069,.291,.056,white)
   if(u<0)for(let j=0;j<5;j++)B(u-.759+.103*j,f-.127,.951,.091,.021,1.292,j%2?0xb0a58f:0xc8bca2)
  }
  const door=.315
  B(door,f-.275,.023,.924,.09,2.66,charcoal)
  B(door,f-.222,.053,.864,.056,2.357,0x677274,pane,.729)
  B(door,f-.2,2.402,.856,.035,.227,0x404a4a)
  B(door,f+.049,0,.934,.659,.054,0x77726d,stone)
  // 深色分叉门帘，正中是一只扣环。
  for(let s of duo){
   B(door+s*.197,f-.138,.076,.381,.043,2.291,s<0?0x8a9290:0x75807f)
   overheadBar(door+s*.233,f-.098,.084,door+s*.013,f-.098,1.98,.041,charcoal)
  }
  B(door,f-.089,1.912,.036,.034,.426,charcoal)
  for(let i=0;i<8;i++){
   let a=i*PI/4
   overheadBar(door+.106*sin(a),f-.078,1.935+.127*cos(a),door+.106*sin(a+PI/4),f-.078,1.935+.127*cos(a+PI/4),.027,charcoal)
  }
  B(-.247,f+.028,2.095,.314,.055,.215,0xeff0dc)
  B(-.247,f+.062,2.099,.311,.025,.044,0x628461)
  B(-.256,f+.061,2.201,.194,.027,.039,charcoal)
  // 软布雨篷留在收短位置，前缘为连续的奶油色波浪。给折门和进门的路线留空。
  const ax=-.759,aw=3.729,run=.839
  B(ax,f+.104,2.67,aw+.177,.157,.161,0x8c856e)
  for(let j=0;j<4;j++)B(ax,f+.135+run*(j+.5)/4,2.694-j*.048,aw,.216,.074,j===0?reed:lace)
  for(let a of duo){
   const u=ax+a*aw*.469
   overheadBar(u,f+.053,2.64,u,f+run+.118,2.47,.064,alum)
   overheadBar(u,f+.04,2.383,u,f+run*.571,2.576,.046,alum)
  }
  const pitch=aw/15
  B(ax,f+run+.141,2.378,aw,.086,.198,lace)
  for(let j=0;j<15;j++){
   let u=ax+(j-7)*pitch
   B(u,f+run+.143,2.329,pitch*.833,.084,.049,lace)
   B(u,f+run+.144,2.288,pitch*.488,.082,.042,lace)
  }
  // 窗台白铁花架、成对的小花盆。
  for(let i=0;i<2;i++){
   let u=-1.74+i*.327
   for(let a of duo)B(u+a*.139,f+.122,.872,.024,.37,.037,alum)
   B(u,f+.148,.906,.28,.227,.143,white)
   B(u,f+.153,1.032,.311,.261,.043,ivory)
   B(u,f+.152,1.076,.292,.279,.116,0x597039,38,2.472)
   for(let j=0;j<5;j++)B(u+.126*sin(j*2.24),f+.154+.115*cos(j*2.24),1.155+.037*sin(j+i),.062,.065,.062,j%2?0xf2bc53:0xe89942,38)
  }
  // 木条长椅。靠背高出窗台，扶手在两头。
  at(-1.729,f+.493,0,()=>{
   const wood=0x9a572d
   for(let s of duo){
    for(let t of duo)B(.699*s,.222*t,0,.058,.059,t>0?.688:1.016,wood)
    B(.698*s,0,.654,.098,.571,.072,0x9f5b2e)
    B(.698*s,0,.351,.071,.567,.063,wood)
   }
   for(let j=-2;j<=2;j++)B(0,.105*j,.414,1.472,.094,.055,0xb26d36)
   B(0,-.223,.927,1.464,.066,.091,wood)
   for(let j=-4;j<=4;j++)B(j*.146,-.223,.464,.062,.057,.484,j%2?0x9f5a2c:wood)
   soft(0,0,1.519,.666,0,1.038)
  })
  // 粉白花沿东端外墙伸到宽窗。冬季叶片和花退去，保留枝条。
  northWallRoses(-2.541,f+.12,2.579,1.152)
 })
}

function northWallRoses(x,z,h,gain){
 let px=x,pz=z,py=.032
 for(let j=0;j<12;j++){
  let t=(j+1)/12,a=j*2.372,u=x+gain*(.114*t+.143*sin(a)),v=z+.082*cos(a),y=.024+h*t
  const len=gain*(.173+.489*t),q=u+len*sin(a*1.642),b=v+.136+.038*cos(j),o=y-.067-.127*sin(j)
  overheadBar(px,pz,py,u,v,y,.046,0x5b4b34)
  overheadBar(u,v,y,q,b,o,.033,0x485026)
  px=u;pz=v;py=y
  for(let k=0;k<3;k++){
   let r=k/2,l=k===1?.215:.171
   B(u+(q-u)*r,v+(b-v)*r,y+(o-y)*r-.071,l,l*.736,l,k%2?0x3c5a35:0x526938,38,2.041+.023*j)
  }
  if(gain>1&&j>2){
   let x2=x+.174+.331*sin(j*3.761),z2=v+.137+.061*sin(j),y2=y-.246
   overheadBar(u,v,y,x2,z2,y2,.034,0x4e5532)
   B(x2,z2,y2-.061,.247,.142,.174,0x385833,38,2.215)
   B(x2+.012,z2+.066,y2+.017,.115,.089,.078,0xf6bcb3,38)
  }
  if(j===0||j===3)continue
  for(let k=0;k<(j%3?1:2);k++){
   let p=q+.105*k,r=o-.115*k
   B(p,b+.071,r-.061,.132,.062,.122,0xeaa5a2,38)
   B(p,b+.103,r-.036,.164,.042,.071,0xffd5c3,38)
   B(p,b+.134,r-.019,.058,.033,.052,0xb45a64,38)
  }
 }
}

// 连续的灰脚白墙和木色回纹托架。三组灯箱内仅用色块区分公告和海报。
function northZiqingDisplay(){
 const x0=641.847,x1=659.261,z=-822.552,ash=0x888984,ivory=0xe9e6dc,frame=0x51443c
 let length=x1-x0,w=length/3
 at((x0+x1)*.5,z,PI,()=>{
  cover(0,0,length,.511,0,.524)
  B(0,0,0,length,.335,.488,ash,stone)
  B(0,0,.481,length,.299,1.968,ivory)
  B(0,.133,.724,length,.285,.091,0xd6d5cb,cornice)
  B(0,.225,2.347,length,.777,.091,0xb5aca0,cornice)
  for(let k=0;k<3;k++)B(0,.049+.255*k,2.537-.077*k,length+.033,.269,.102,k===0?0x645e55:0x524e45,roof)
  B(0,.707,2.365,length+.049,.074,.126,0x736d62)
  B(0,.447,1.968,length,.053,.063,frame)
  B(0,.456,2.256,length,.055,.091,frame)
  for(let j=0;j<4;j++){
   const x=length*.5-j*w
   B(x,0,0,.243,.459,.478,ash)
   B(x,0,.474,.224,.433,1.929,ivory)
   for(let s of duo)if(!(j===0&&s===1||j===3&&s===-1)){
    // 檐口的回纹逐级收进白色立柱。
    for(let k=0;k<3;k++){
     let u=x+s*(.123+.182*k),y=1.981+k*.104
     B(u+.089*s,.451,y,.197,.055,.042,frame)
     B(u+.171*s,.451,y,.037,.057,.149,frame)
    }
   }
   for(let k=0;k<3;k++){
    let y=1.971+k*.124,v=.202+.126*k
    B(x,v+.081,y,.075,.193,.048,frame)
    B(x,v+.15,y,.071,.051,.166,frame)
   }
   if(j===3)break
   const u=x-.5*w,n=j===0?5:6,p=(w-.372)/n
   B(u,.191,.794,w-.253,.104,1.184,0x98978a)
   B(u,.24,.824,w-.315,.039,1.123,0xe8e7de)
   for(let k=0;k<n;k++){
    const a=u+(k-(n-1)/2)*p,c=j===0?0xa53232:[0x487789,0xad4840,0x557984,0x68928e,0x9d6258,0x879c82][(k+2*j)%6]
    let back=j===0?0xf2eee0:k%3===2?0xd8e2de:0xecebdc
    B(a,.276,.862,p-.068,.033,1.051,back)
    B(a,.306,1.839,p-.065,.033,.077,j===0?0xbb4033:c)
    B(a,.307,.853,p-.065,.034,.036,j===0?0xbb4033:c)
    if(!j){
     B(a,.309,.952,p-.254,.033,.823,0xa43330)
     B(a,.333,1.378,p-.267,.036,.283,[0xb57440,0x305876,0x9a663d,0x64777b,0xba7b48][k])
     B(a,.357,1.247,p*.473,.028,.059,0xffd58a)
     if(k%2===1)for(let i=0;i<3;i++)B(a+.132*(i-1),.369,1.439+.049*sin(i),.075,.035,.077,0xeeeee6)
    }else{
     B(a,.31,1.492,p-.268,.038,.208,c)
     for(let i=0;i<3;i++)B(a-.017*i,.31,1.329-.093*i,p-.25-.043*i,.033,.034,0x878b86)
    }
   }
   for(let k=0;k<16;k++)B(x-w*(k+.5)/16,.446,2.165,.036,.044,.125,frame)
   B(u,.447,2.128,w,.044,.045,frame)
  }
 })
 // 车头朝向宣传栏，两辆车的挡风被颜色不同。
 for(let [x,a,c,fabric] of [[648.513,-.938,0x42555b,0xf4eee4],[649.867,-1.037,0x84344a,0xb64d73]]){
  parkedCycle(x,-823.843,a,c,true)
  at(x,-823.843,a,()=>{
   B(.391,0,.879,.304,.713,.304,fabric,cornice)
   B(.253,0,.627,.153,.603,.332,fabric,cornice)
   for(let t of duo)B(.387,.362*t,.954,.421,.135,.143,t>0?fabric:tint(fabric,.924))
   B(-.891,0,.392,.039,.287,.164,0x528d6e)
  })
 }
}

// 进门处的阔叶树在照片里有细长主干。树冠从二层往上分叉，不压到窗前的晾衣杆。
function northDormShadeTree(x,z,h,tone){
 const bark=0x66503e,size=.349+.038*cos(x*1.58),radius=h*.163
 busy.push([x,z,radius*.816])
 treeCount++
 const growth=crownRoot(x,z,radius,tone,tone<.25)
 at(x,z,0,()=>{
  B(0,0,.006,size+.02,size+.02,1.308,0xe1e0d3,stone)
  B(0,0,1.307,size,size,h*.467-1.297,bark)
  B(0,0,h*.46,size*.698,size*.711,h*.274,0x655340)
  for(let j=0;j<4;j++){
   let a=1.571*j+x*.239,r=radius*(.611+.041*cos(j*1.377+x))
   let u=r*cos(a),v=r*sin(a),y=h*(.554+.068*sin(j*2.12+x*.433))
   let m=.838+.134*cos(j*4.94+x*.385)
   overheadBar(0,0,h*.338+.296*j,.774*u,.774*v,y-.531,.145,bark)
   overheadBar(.774*u,.774*v,y-.531,u,v,y+.087*h,.096,bark)
   B(u,v,y,radius*.916*m,radius*.826,h*.176,0xe6e5d9,leaf,tone)
   B(u*.912,v*.783,y+h*.083,radius*1.104*m,radius*.937,h*.137,0xf3f2e8,leaf,tone)
  }
  B(0,0,h*.607,radius*1.62,radius*1.034,h*.225,0xebefe2,leaf,tone)
  B(-.117,.116,h*.714,radius*1.294,radius*1.583,h*.176,0xf9fbf4,leaf,tone)
  B(.147,-.091,h*.856,radius*1.133,radius*1.088,h*.097,0xffffff,leaf,tone)
  B(.314,-.314,h*.933,radius*.694,radius*.626,h*.078,0xfdfaf2,leaf,tone)
 })
 crownTips(growth)
}

// 从大台阶方向回望，树的下段刷白，黑立杆靠在植池边上。两侧树池都在步行带以外。
function northZiqingWestLane(){
 reserve(648.453,-828.219,29.927,16.624)
 rect(648.611,-828.443,29.131,16.421,'#b7b3a7',0,.522)
 rect(634.755,-833.317,5.628,6.699,'#b7b3a7',0,.402)
 northZiqingThreshold()
 northZiqingOffice()
 northZiqingDisplay()
 const z=-832.163,t=-836.548
 // 北7的门前留出连续一段铺地。院门北侧还有通往楼角的窄口。
 for(let [a,b]of [[640.438,645.924],[650.788,659.71]]){
  rect((a+b)*.5,(t+z)*.5,b-a,z-t,'#7c8959',0,.637)
  rect((a+b)*.5,(t+z)*.5,b-a-.274,z-t-.181,'#788555',0,.543)
  B((a+b)*.5,z,.003,b-a-1.081,.142,.154,0x99958a,stone)
  for(let side of duo){
   let u=side>0?b:a
   B(u,(z+t-.495)*.5,.003,.148,z-t-.487,.152,0x99958a,stone)
   B(u-.261*side,z-.241,.003,.712,.139,.157,0x99958a,stone,0,side*.753)
  }
 }
 const was=seed
 for(let [x,v,h,tone]of [[641.872,-833.778,12.871,.376],[644.757,-834.014,11.349,.419],[653.746,-833.903,12.687,.356],[656.688,-834.106,13.192,.487],[658.16,-833.722,11.981,.571]]){
  northDormShadeTree(x,v,h,tone)
  for(let i=0;i<3;i++)B(x+.502*sin(i*2.91),v+.547*cos(i*2.14),.019,.389,.413,.213+.108*sin(i*4.573),0x596e39,38,2.145+i*.056)
 }
 // 门后巷子在反向照片中被树冠遮蔽，西口两侧树列沿既有铺地排开。
 for(let [x,v,h,c] of [[624.937,-837.024,12.146,.39],[618.872,-837.449,12.697,.46],
  [611.442,-837.018,13.379,.37],[605.808,-837.287,12.826,.33],
  [624.734,-829.043,12.623,.41],[613.511,-829.101,11.496,.51],[605.417,-829.074,13.583,.34]]){
  tree(x,v,h,c,{trunk:.52,crown:.854})
  B(x,v,.012,.537,.536,1.083,0xe5dfce,stone)
 }
 seed=was
 // 细长的黑杆、拐臂和攀花。
 at(651.559,-833.291,0,()=>{
  B(0,0,0,.286,.282,.264,0x424545)
  B(0,0,.251,.126,.128,3.912,0x282e2e)
  B(0,.227,4.074,.086,.535,.103,0x282d2d)
  B(0,.437,3.783,.219,.287,.383,0x303637)
  B(0,.437,3.741,.174,.224,.056,0xfff7df,bulb,.741)
  northWallRoses(-.058,.057,2.414,.463)
 })
 // 现场树池角落的黄白兔子摆件，大小两只靠在一起。
 function rabbit(x,v,k,yellow){
  at(x,v,-.712,()=>{
   const yellowCoat=yellow?0xe2b73c:0xf6efd5
   const add=(u,q,y,w,d,h,c)=>B(u*k,q*k,y*k,w*k,d*k,h*k,c)
   add(0,0,0,.333,.277,.084,0x7e6635)
   add(0,0,.074,.303,.274,.221,yellowCoat)
   add(0,0,.287,.222,.222,.104,yellowCoat)
   add(0,.124,.26,.075,.043,.071,0x553c2a)
   add(0,0,.377,.249,.223,.198,0xfef9e4)
   for(let t of duo){
    add(.055*t,.11,.474,.026,.038,.039,0x302e2a)
    add(.062*t,0,.565,.077,.084,.188,0xfff9e4)
    add(.062*t,.041,.587,.042,.022,.134,0xefbaad)
    add(.144*t,.044,.217,.061,.094,.106,0xfff4de)
   }
  })
 }
 rabbit(651.126,-832.695,1.051,true)
 rabbit(651.612,-832.497,.677,false)
 rabbit(657.399,-832.418,.713,true)
 // 北7面向书院的短墙外有草牌、双球灯和一根带短臂的立杆。
 reserve(661.233,-842.837,3.977,12.389)
 rect(661.26,-842.862,4.028,3.388,'#bdb7a7',0,.33)
 rect(660.931,-838.618,3.233,4.649,'#8c9d63',0,.551)
 B(662.583,-838.843,.012,.171,4.316,.139,0x9a9b8d,stone)
 B(660.951,-836.693,.011,3.355,.147,.142,0x9a9b8d,stone)
 bush(659.184,-835.869,1.199,0x497337)
 at(660.9,-837.365,1.043,()=>{
  for(let s of duo)B(.267*s,0,0,.052,.056,.583,0x595e53)
  for(let [r,c,v]of [[.516,0x958862,0],[.483,0xf0edd9,.051]]){
   for(let k=-4;k<=4;k++)B(0,v,.836+(k-.5)*r/4.5,2*r*sqrt(1-(k/4.5)**2),.059,r/4.5+.002,c)
  }
  B(0,.091,.684,.372,.036,.042,0x73aca1)
  for(let j=-1;j<=1;j++)B(.097*j,.094,.862+.053*cos(j*2.91),.082,.034,.104,0x4e9e92)
 })
 at(660.422,-839.318,H,()=>{
  const d=0x2a3032
  B(0,0,0,.217,.218,.196,d)
  B(0,0,.187,.126,.121,3.153,d)
  B(.314,0,3.128,.679,.086,.087,d)
  B(-.102,0,2.419,.177,.247,.392,d)
  B(.586,0,3.188,.263,.152,.154,0xb4b3aa)
  B(.729,0,3.213,.044,.12,.101,d)
 })
 // 一方一圆的检修盖，避开原有的手绘井盖。
 let c=0x716d66
 B(655.446,-826.223,.006,.792,.686,.026,c)
 for(let i=0;i<5;i++)B(655.439,-826.472+.126*i,.031,.699,.036,.012,0x898579)
 disc(659.463,-828.645,.008,.391,.022,0x8d887f,0,9)
 disc(659.463,-828.645,.029,.293,.007,0x9f9b91,0,9)
}

// 站在紫卿书院朝北，路尽头是北 3 西段的五层窄气窗，窗旁外机从底层一直排到屋檐。
// 楼南面左手是实墙，朝东错位的短楼翼延续同一开间。
function northThirdRooms(w,cols,end,F,h){
 const white=0xf0eee7,frame=0xd2d8d4,cream=0xe3e1d9,band=0xd0cdc4
 const west=end<0,pitch=(w-.288)/cols,entry=west?6:2
 B(0,.475,.396,w-.028,1.044,h-.424,white)
 B(0,.944,.019,w-.061,.193,.385,0x84888b,stone)
 B(0,1.09,h-.286,w+.036,.582,.262,0xd1d0c7,cornice)
 for(let j=0;j<5;j++){
  let y=.415+F*j
  for(let a of [.063,1.516])B(0,1.011,y+a,w-.094,.039,.033,band)
  for(let i=0;i<cols;i++){
   let x=(i+.5-cols*.5)*pitch,v=((i*7+j*9)%23)/23
   if(!j&&i===entry){
    B(x,1.11,.277,2.506,.276,2.69,0x465058,stone)
    B(x,1.253,.324,2.261,.099,2.542,0x304959,curtain,.61)
    B(x,1.33,.342,.099,.111,2.541,frame)
    B(x,1.347,2.386,2.374,.113,.093,frame)
    B(x,1.083,2.949,2.506,.174,.551,0xb6b5b0,stone)
    B(x,1.622,3.488,3.351,1.549,.207,cream,cornice)
    B(x,1.571,.021,3.21,1.191,.241,0xabab9e,stone)
    B(x,2.238,.016,3.204,.314,.119,0xbebdb2,stone)
    continue
   }
   let sx=x+.257
   B(sx,1.053,y+.777,1.782,.147,1.877,frame)
   B(sx,1.124,y+.847,1.646,.091,1.756,0x455860,pane,.218+.575*v)
   B(sx,1.163,y+2.241,1.689,.099,.079,0xe7ebe6)
   B(sx-.027,1.192,y+.822,.064,.081,1.772,frame)
   B(sx,1.159,y+.731,1.884,.222,.104,0xdcd9cf,cornice)
   // 南面首列外机在窗的左下方，晾衣杆伸在两列之间。
   let ax=sx-1.391
   if(i!==entry||j>1){
    B(ax,1.332,y+.638,.784,.519,.656,cream,condenser)
    B(ax,1.355,y+.549,.874,.602,.083,0x717376)
    B(ax-.277,1.217,y+.412,.067,.411,.167,0x797d79)
   }
   if(j&&(west||i<4)){
    // 由北8朝东望见的杆就在气窗以下、窗台一线。外机支架下斜，两道撑杆伸出墙面。
    const yy=y+.792,metal=0x767b79
    B(sx,1.927,yy,1.984,.059,.052,metal)
    for(let s of duo){
     let u=sx+.69*s
     B(u,1.476,yy,.045,.931,.053,metal)
     if(j<=2)overheadBar(u,1.083,yy-.424,u,1.697,yy,.039,metal)
    }
    if(j===1&&i===1&&west||j>1&&(2*i+j)%9===3){
     let c=j===1?0x34373c:[0xd9ccba,0x4b595f,0x56505e,0x788696][(i+j*3)%4]
     B(sx-.166,1.931,yy-.121,.069,.059,.132,metal)
     B(sx-.166,1.931,yy-.241,.456,.087,.151,c)
     if(j===1)for(let s of duo)B(sx-.166+s*.113,1.933,yy-.873,.178,.103,.646,c,cornice)
     else B(sx-.166,1.933,yy-.753,.372,.12,.531,c,cornice)
    }
   }
  }
 }
 for(let i=0;i<cols;i+=4)B(-w*.5+i*pitch+.129,1.112,.241,.111,.172,h-.447,0xdedfd9)
 if(west){
  // 蓝底楼牌在面南立面尽头，远照不清的数字以导视图为准。
  for(let i=-3;i<=3;i++)B(-w*.5+.566,1.17,2.781+(i-.5)*.074,.516*sqrt(1-(i/3.5)**2),.109,.075,0x2c5388)
  lettering(-w*.5+.566,1.246,2.781,'3',.361,.457,0xfff7e6)
 }
}

function northLongHome(back){
 const wallC=back?0xeae8dd:0xf0eee6,rail=0xdddacf,pier=0xd0cec5,pan=0x415965
 const N=back?6:5,F=3.23,h=.427+F*N
 function rowWing(x,z,w,d,cols,end,stair){
  at(x,z,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w+.081,d+.107,.416,0x989792,stone)
   B(0,-.511,.399,w,d-1.022,h-.403,wallC,back?stone:0)
   // 北 4 的向南开间尚未见到完整近照，沿用旧模型的外廊。
   for(let side of duo)at(0,side===1?d*.5-1.025:-d*.5,side===1?0:PI,()=>{
    if(!back&&side===1){
     northThirdRooms(w,cols,end,F,h)
     return
    }
    let gallery=side===1
    let s=(w-.6)/cols
    for(let j=0;j<N;j++){
     let py=.415+j*F
     if(gallery){
      B(0,.531,py-(j===1?.088:.135),w+.134,1.287,j===1?.117:.164,pier,cornice)
      if(j){
       B(0,1.063,py,w,.187,.825,rail,stone)
       B(0,1.077,py+.822,w+.027,.201,.106,0x525d60)
      }
     }else B(0,.056,py+.031,w,.132,.165,0xb3a99d,stone)
     for(let i=0;i<cols;i++){
      let u=s*(i+.5-cols*.5)
      let c=gallery?s*.701:s*.561,door=gallery&&i===stair,lit=((j*7+i*9+N*3)%27)/27
      if(door&&!j){
       B(u,.089,.307,s*.943,.208,2.777,0x2f4148,curtain,.664)
       B(u,1.02,3.564,s+.491,2.261,.157,0xa8a5a0,cornice)
       B(u,.081,3.082,s*.964,.164,.484,0xbebbad,cornice)
       B(u,2.168,3.584,s+.54,.119,.155,0xd3cfc2,cornice)
       B(u,1.034,0,s*1.04,2.129,.279,0xa49f98,stone)
       for(let sgn of duo)B(u+sgn*.142,.255,1.051,.064,.135,.688,rail)
      }else{
       B(u,.054,py+(gallery?.435:.768),c,.178,gallery?2.239:1.734,door?0x344351:pan,sash,lit)
       if(!gallery&&lit>.531)B(u+s*.303,.328,py+.085,.858,.685,.663,rail,condenser)
      }
     }
    }
    if(gallery){
     B(0,.528,h-.243,w+.139,1.29,.255,pier,cornice)
     for(let j=0;j<=cols;j++){
      let u=(j-cols/2)*s
      if(j===stair||j===stair+1||!j||j===cols||j%2===0)B(u,.521,.369,.274,1.189,h-.371,wallC,stone)
     }
     for(let j=1;j<cols;j+=4)B((j-cols/2)*s,1.21,.266,.143,.145,h-.269,0xe3e4dd)
    }else for(let j of [-1,1])B(j*(w*.5-.378),.115,.134,.102,.196,h-.141,0xb7b4aa)
   })
   at(w*.5*end,0,end*H,()=>{
    if(!back){
     // 从北 8 楼旁朝东可见西山墙，转角一侧整片留白，后半段有小窗。
     for(let i=0;i<N;i++){
      let y=.415+i*F
      B(0,.023,y+.064,d,.063,.057,0xbab6ad)
      B(0,.021,y+1.521,d,.057,.051,0xbfbcb5)
      B(end<0?-2.496:2.496,.039,y+.876,1.084,.145,1.774,pan,sash,.326+i*.106)
     }
     B(0,.015,.267,.087,.164,h-.356,0xd4d3cc)
     return
    }
    for(let i=0;i<N;i++){
     for(let a of duo)B(a*2.94,.05,1.316+F*i,1.187,.146,1.646,pan,sash,.244+i*.123)
     if(i%2)B(0,.064,.437+i*F,d,.162,.131,0xc4bcaa)
    }
    B(0,.083,.289,.119,.178,h,0xc9c6bd)
   })
   const west=end<0
   const deck=back?(west?0xb5a99c:0xc7baaa):(west?0x49474b:0x4e4d51)
   northFlatTop(w,d,h+(west?.016:0),deck,back?0xe0d9cc:0xb4b5b1,west?0:-1)
   // 两段之间有退台，北4整个屋面较亮，北3呈深灰色。
   if(west){
    const tx=back?10.482:13.219,tz=back?-1.664:-.961
    northRoofHatch(tx,tz,h+.31,3.891,3.747,back?1.31:.984,rail,back?0x78726f:0x686a6e)
    B(tx-2.369,tz,h+.317,.934,3.634,.381,pier,stone)
    B(tx-2.369,tz,h+.695,1.057,3.839,.092,rail,roof)
   }
   for(let i=1;i<(west?5:3);i++){
    let xx=w*(i/(west?5:3)-.5)
    B(xx,0,h+(west?.335:.304),.093,d-.852,.049,tint(deck,.885),roof)
   }
  })
 }
 rowWing(back?-11.394:-10.048,back?-1.13:-1.321,back?41.78:42.12,back?15.359:14.484,12,-1,back?6:5)
 rowWing(back?20.428:21.065,1.258,back?21.83:20.221,back?15.112:13.528,6,1,3)
}
// 紫卿书院两翼学生公寓（北2宿舍 south=false，北1宿舍 south=true；正中圆形门厅另建）
function northCourtyardHome(south){
 const s=south?1:-1
 const F=3.09,floors=6,baseY=.45,topY=baseY+floors*F // 顶板 18.99，檐口与女儿墙约 19.76
 const mainX=2.346,mainW=40.597,mainD=south?16.728:17.281,mainHalfD=mainD*.5
 const mainWest=mainX-mainW*.5,mainEast=mainX+mainW*.5
 const wingX=-20.447,wingZ=s*3.618,wingW=5.021,wingD=9.985,wingHalfD=wingD*.5
 const wingWest=wingX-wingW*.5,wingOutZ=wingZ+s*wingHalfD,wingInZ=wingZ-s*wingHalfD
 const lobbyMin=-14.56,lobbyMax=14.32,lobbyH=8.41

 // 实景灰白墙体、灰绿条带、奶白挑檐与玻璃砖配色
 const wallMain=0xe9eae4,wallShade=0xdce0da
 const stripeCol=0x99a69d,plinthCol=0x89968e
 const eaveCream=0xf4f1e6,trimWhite=0xeeede6,grooveCol=0x7d8581
 const roofDeck=south?0x47474c:0x43464a,winCol=0x455f6b,stairWinCol=0x39525e
 const glassBlockCol=0xb4c0bd,glassBlockKind=44,acCol=0xf0eee5

 // 确定性夜景亮窗权重（无随机）
 const glow=(i,j,k)=>((i*7+j*13+k*5+(south?11:3))%17)/17

 // 按建筑局部坐标沿 ±Z / ±X 立面贴建构件（正面朝外）
 function faceZ(x,zWall,nDir,y,w,thick,h,c,k=0,v=0){
  B(x,zWall+nDir*(thick*.5-.02),y,w,thick,h,c,k,v,nDir<0?PI:0)
 }
 function faceX(xWall,z,nDir,y,w,thick,h,c,k=0,v=0){
  B(xWall+nDir*(thick*.5-.02),z,y,w,thick,h,c,k,v,nDir>0?H:-H)
 }

 // 地面树障覆盖：主楼、西侧窄短翼与西凸半圆楼梯间投影
 const arcZ=s*2.40
 cover(mainX,0,mainW,mainD)
 cover(wingX,wingZ,wingW,wingD)
 cover(wingWest-.68,arcZ,1.45,3.45)

 // 主楼实体与平屋顶（底裙齐平，避免侵入大厅接合面）
 B(mainX,0,0,mainW,mainD,1.32,plinthCol,stone)
 B(mainX,0,1.32,mainW,mainD,topY-1.32,wallMain,stone)
 B(mainX,0,topY+.42,mainW-.72,mainD-.72,.072,roofDeck,roofFelt)

 // 主楼顶部奶白色悬挑檐（东、南、北出挑 0.48，西侧仅在暴露段出挑，避开与短翼重叠）
 B(mainX+.24,0,topY-.04,mainW+.48,mainD+.60,.14,grooveCol,cornice)
 B(mainX+.24,0,topY+.10,mainW+.48,mainD+.96,.34,eaveCream,cornice)
 const expZ0=-s*1.3745,expZ1=-s*mainHalfD
 const expZ=(expZ0+expZ1)*.5,expW=abs(expZ1-expZ0)
 const expE0=expZ0-s*.48,expE1=expZ1-s*.48
 B(mainWest-.15,(expZ0-s*.30+expZ1-s*.30)*.5,topY-.04,.30,expW,.14,grooveCol,cornice)
 B(mainWest-.24,(expE0+expE1)*.5,topY+.10,.48,abs(expE1-expE0),.34,eaveCream,cornice)

 // 主楼女儿墙与可积雪压顶（四角错接不重叠，顶高 19.76）
 B(mainEast-.23,0,topY+.44,.46,mainD,.32,eaveCream,roof)
 B(mainX-.23,s*(mainHalfD-.23),topY+.44,mainW-.46,.46,.32,eaveCream,roof)
 B(mainX-.23,-s*(mainHalfD-.23),topY+.44,mainW-.46,.46,.32,eaveCream,roof)
 B(mainWest+.23,expZ+s*.23,topY+.44,.46,expW-.46,.32,eaveCream,roof)

 // 西侧窄短翼实体与平屋顶（高度微让 0.006 防止与主楼 1.6cm 接合面闪烁）
 B(wingX,wingZ,0,wingW,wingD,.328,0xb3b4aa,stone)
 B(wingX,wingZ,.328,wingW,wingD,.986,wallMain,stone)
 B(wingX,wingZ,1.314,wingW,wingD,topY-1.32,wallMain,stone)
 const wingRoofW=mainWest-wingWest+.015,wingRoofX=wingWest+wingRoofW*.5
 B(wingRoofX,wingZ,topY+.42,wingRoofW-.45,wingD-.72,.076,roofDeck,roofFelt)
 B(wingRoofX-.18,wingZ,topY-.04,wingRoofW+.36,wingD+.60,.14,grooveCol,cornice)
 B(wingRoofX-.24,wingZ,topY+.10,wingRoofW+.48,wingD+.96,.34,eaveCream,cornice)
 B(wingWest+.23,wingZ,topY+.44,.46,wingD,.32,eaveCream,roof)
 B(wingRoofX+.23,wingOutZ-s*.23,topY+.44,wingRoofW-.46,.46,.32,eaveCream,roof)
 B(wingRoofX+.23,wingInZ+s*.23,topY+.44,wingRoofW-.46,.46,.32,eaveCream,roof)

 // 东端的浅灰顶板、成对的深色板带和两方亮顶靠在一起。
 const rd=topY+.492
 B(mainEast-2.711,0,rd,4.493,mainD-1.042,.376,0xc1c3bf,stone)
 B(mainEast-2.711,0,rd+.376,4.729,mainD-.937,.136,0xd9dbd7,roof)
 B(mainEast-5.104,0,rd+.013,.283,mainD-1.102,.664,trimWhite,stone)
 B(-4.927,0,rd-.008,25.265,.458,.126,0x393b41,roof)
 for(let a of duo){
  const az=a*3.818
  northRoofHatch(15.247,az,rd-.004,3.519,3.585,1.349,trimWhite,0xebe8e0)
  for(let i=0;i<4;i++){
   let x=6.673+1.695*i
   for(let [z,h] of [[az-1.231,1.024],[az+1.231,.288]])B(x,z,rd,1.449,.137,h,0x929797)
   B(x,az,rd+.623,3.262,1.609,.143,0x425866,solarCollector,.284,H)
  }
  B(9.213,az-1.697,rd+.932,6.725,.378,.471,0xbcbeb6,cornice)
 }
 // 背檐与竖向玻璃砖窗相接，不再把整块楼梯帽压到西山墙上。
 B(-17.638,wingZ,rd-.01,3.456,2.163,.474,roofDeck,stone)
 B(-17.638,wingZ,rd+.464,3.621,2.397,.102,0x6b6d6a,roof)

 // 西端山墙半圆形玻璃砖楼梯间。一层为实体墙，以上各层是白色压边的玻璃砖。
 const arcX=wingWest+.44,rGlass=1.56,rRing=1.64,segN=9
 const tMax=Math.acos(.44/(rGlass+.12)),dt=(2*tMax)/segN
 const chordHalf=(rGlass+.12)*sin(tMax)

 at(arcX,arcZ,-H,()=>{
  function arcBand(r,radD,y,h,c,k,vFn,overlap=1.04){
   let rOut=r+radD*.5,segW=2*rOut*Math.tan(dt*.5)*overlap+.02
   for(let i=0;i<segN;i++){
    let t=-tMax+(i+.5)*dt,eps=(i%2)*.004
    let v=vFn?vFn(i):0
    B(sin(t)*r,cos(t)*r,y+eps,segW,radD-eps*2,h-eps*2,c,k,v,t)
   }
  }

  // 弧形两侧竖向白色收口边框与内部浅灰背衬（分段无重叠，防透空）
  for(let u of duo)B(u*(chordHalf+.04),.46,0,.26,.34,topY+.74,eaveCream,cornice)
  B(0,.57,0,2.42,.26,topY+.05,wallShade,stone)
  B(0,.85,0,1.98,.30,topY+.05,wallShade,stone)
  // 弧形屋顶内衬平顶（分段无重叠，防俯视露空）
  B(0,.57,topY+.43,2.42,.26,.091,roofDeck,roof)
  B(0,.85,topY+.43,1.98,.30,.091,roofDeck,roof)
  B(0,1.19,topY+.43,1.34,.38,.091,roofDeck,roof)

  // 一层实体半圆墙体（无玻璃砖）
  arcBand(1.58,.28,0,.332,0xb3b4aa,stone,null,1.03)
  arcBand(1.56,.24,.332,.988,wallMain,stone,null,1.03)
  arcBand(1.56,.24,1.32,2.00,wallMain,stone,null,1.03)

  // 二层至六层半圆玻璃砖窗（k=44）与白色分层压边环
  for(let j=1;j<floors;j++){
   let fy=baseY+j*F
   arcBand(rRing,.42,fy-.22,.36,eaveCream,cornice,null,1.04)
   arcBand(rGlass,.24,fy+.14,F-.36,glassBlockCol,glassBlockKind,i=>glow(i,j,9),1.03)
  }
  // 六层顶白色压边环、奶白挑檐环与可积雪顶盖环
  arcBand(rRing,.42,topY-.22,.34,eaveCream,cornice,null,1.04)
  arcBand(1.68,.50,topY+.12,.34,eaveCream,cornice,null,1.04)
  arcBand(1.66,.46,topY+.46,.30,eaveCream,roof,null,1.04)
 })

 // 西侧窄短翼西山墙两侧平墙（灰绿条带 + 白色腰线，与玻璃砖压边齐平）
 const wOutZ0=arcZ+s*(chordHalf+.17),wOutZ1=wingOutZ
 const wOutLen=abs(wOutZ1-wOutZ0),wOutMid=(wOutZ0+wOutZ1)*.5
 const wInZ0=wingInZ,wInZ1=arcZ-s*(chordHalf+.17)
 const wInLen=abs(wInZ1-wInZ0),wInMid=(wInZ0+wInZ1)*.5
 for(let j=0;j<floors;j++){
  let bandY=baseY+(j+1)*F-.56
  faceX(wingWest,wOutMid,-1,bandY,wOutLen,.08,.56,stripeCol,stone)
  faceX(wingWest,wInMid,-1,bandY,wInLen,.08,.56,stripeCol,stone)
 }
 for(let yLine of [baseY+F-.14,topY-.58]){
  faceX(wingWest,wOutMid,-1,yLine+.003,wOutLen,.14,.104,trimWhite,cornice)
  faceX(wingWest,wInMid,-1,yLine+.003,wInLen,.14,.104,trimWhite,cornice)
 }

 // 西侧窄短翼南北两长边立面（内侧面向院子门厅，外侧朝北/南）
 const wingFaceW=mainWest-wingWest,wingFaceX=wingWest+wingFaceW*.5
 for(let side of duo){
  const isOut=side>0,zFace=isOut?wingOutZ:wingInZ,nDir=isOut?s:-s
  for(let j=0;j<floors;j++){
   let fy=baseY+j*F
   faceZ(wingFaceX,zFace,nDir,fy+F-.56,wingFaceW,.08,.56,stripeCol,stone)
   if(!isOut&&j===0&&!south)continue
   let wx=isOut?wingFaceX-.15:wingFaceX-.35
   faceZ(wx,zFace,nDir,fy+.90,1.92,.14,1.62,winCol,sash,glow(j,isOut?2:3,1))
   faceZ(wx,zFace,nDir,fy+.78,2.14,.20,.12,trimWhite,cornice)
  }
  for(let yLine of [baseY+F-.14,topY-.58]){
   faceZ(wingFaceX,zFace,nDir,yLine,wingFaceW+.06,.14,.11,trimWhite,cornice)
  }
  if(isOut){
   for(let j of [1,3])faceZ(wingFaceX+1.38,zFace,nDir,baseY+j*F+.84,1.02,.52,.72,acCol,condenser)
  }
 }

 // 主楼西面暴露段（面向书院广场与树荫，高处带灰绿条带与窗）
 for(let j=1;j<floors;j++){
  faceX(mainWest,expZ,-1,baseY+(j+1)*F-.56,expW,.08,.56,stripeCol,stone)
 }
 for(let yLine of [baseY+2*F-.14,topY-.58]){
  faceX(mainWest,expZ,-1,yLine,expW+.06,.14,.11,trimWhite,cornice)
 }
 const expWinZ=wingInZ-s*2.15
 if(south){
  faceX(mainWest,expWinZ,-1,baseY+.90,1.68,.14,1.60,winCol,sash,glow(0,4,2))
  faceX(mainWest,expWinZ,-1,baseY+.78,1.90,.20,.12,trimWhite,cornice)
 }else{
  // 书院北树池外侧。圆梯下是浅色实墙，短翼尽头为双扇低百叶，
  // 转角依次有一道落水管和一扇双格高窗。向内的灰绿带墙在白柱后收口。
  const u=mainWest-1.093,wz=wingInZ+1.435
  faceZ(u,wingInZ,1,.246,1.18,.092,1.539,trimWhite,6)
  for(let i of duo){
   faceZ(u+.272*i,wingInZ,1,.328,.467,.128,1.396,0x555c59)
   for(let j=0;j<12;j++)faceZ(u+.272*i,wingInZ,1,.389+.105*j,.477,.169,.066,0xa7aaa1)
  }
  B(mainWest-.197,wingInZ+.202,.05,.125,.131,7.023,0xbcb8af)
  for(let y of [.583,1.39,3.362,6.62])B(mainWest-.17,wingInZ+.172,y,.214,.212,.065,0xaaa7a1)
  faceX(mainWest,expZ,-1,.34,expW,.068,.98,wallMain,stone)
  faceX(mainWest,wz,-1,2.422,1.145,.122,1.378,trimWhite,6)
  for(let i of duo){
   faceX(mainWest,wz+.247*i,-1,2.523,.436,.155,1.178,stairWinCol,curtain,.314)
   faceX(mainWest,wz+.247*i,-1,3.372,.439,.176,.049,trimWhite)
  }
  const end=wingInZ+2.687
  B(mainWest-.288,wz-.06,4.168,.695,2.889,.201,eaveCream,6)
  B(mainWest-.18,end,.028,.413,.312,4.145,eaveCream,6)
  for(let j=0;j<4;j++)faceX(mainWest,(end+expZ1)*.5,-1,.366+j*.791,expZ1-end,.128,.781,j%2?0xb6bfb7:0xe7e7df,6)
  faceX(mainWest,end+2.454,-1,1.786,1.522,.162,1.144,trimWhite,6)
  faceX(mainWest,end+2.454,-1,1.842,1.421,.197,1.052,stairWinCol,sash,.45)
 }
 for(let j=2;j<floors;j++){
  let fy=baseY+j*F
  faceX(mainWest,expWinZ,-1,fy+.90,1.92,.14,1.64,winCol,sash,glow(j,4,3))
  faceX(mainWest,expWinZ,-1,fy+.78,2.14,.20,.12,trimWhite,cornice)
 }

 // 主楼外侧长立面（北2朝北 / 北1朝南，10开间规则公寓窗与连续腰线）
 const bays=[-16.26,-12.42,-8.32,-4.22,-.12,3.98,8.08,12.18,16.40,20.52]
 const outZ=s*mainHalfD,outDir=s
 for(let j=0;j<floors;j++){
  let fy=baseY+j*F
  faceZ(mainX,outZ,outDir,fy+F-.56,mainW,.08,.56,stripeCol,stone)
  faceZ(mainX,outZ,outDir,fy+.78,mainW,.15,.12,trimWhite,cornice)
  for(let i=0;i<bays.length;i++){
   let bw=i===0?2.04:2.28
   faceZ(bays[i],outZ,outDir,fy+.90,bw,.14,1.62,winCol,sash,glow(i,j,4))
  }
 }
 for(let px of [-17.70,-14.38,14.28,22.38]){
  faceZ(px,outZ,outDir,0,.46,.16,topY,wallMain,stone)
 }
 for(let [ax,aj] of [[-10.35,1],[-2.15,3],[6.05,2],[10.12,4],[18.46,1],[18.46,4]]){
  faceZ(ax,outZ,outDir,baseY+aj*F+.84,1.02,.52,.72,acCol,condenser)
 }

 // 主楼朝内长立面（北2朝南 / 北1朝北；局部 -14.56<=x<=14.32 且 y<=8.41 严格留白）
 const inZ=-s*mainHalfD,inDir=-s
 const segWestW=lobbyMin-mainWest,segWestX=(mainWest+lobbyMin)*.5
 const segEastW=mainEast-lobbyMax,segEastX=(lobbyMax+mainEast)*.5

 for(let j=0;j<floors;j++){
  let fy=baseY+j*F,bandY=fy+F-.56,sillY=fy+.78
  // 灰绿条带：1F、2F 低于 8.41 仅画东西两侧；3F 顶部 9.16 以上通长
  if(bandY<lobbyH){
   faceZ(segWestX,inZ,inDir,bandY,segWestW,.08,.56,stripeCol,stone)
   faceZ(segEastX,inZ,inDir,bandY,segEastW,.08,.56,stripeCol,stone)
  }else{
   faceZ(mainX,inZ,inDir,bandY,mainW,.08,.56,stripeCol,stone)
  }
  // 白色腰线：1F-3F 低于 8.41 仅画两侧；4F-6F 通长
  if(sillY<lobbyH){
   faceZ(segWestX,inZ,inDir,sillY,segWestW,.15,.12,trimWhite,cornice)
   faceZ(segEastX,inZ,inDir,sillY,segEastW,.15,.12,trimWhite,cornice)
  }else{
   faceZ(mainX,inZ,inDir,sillY,mainW,.15,.12,trimWhite,cornice)
  }
  // 窗户：中间 7 间仅 4F-6F（y>=10.62>8.41）开窗，两侧 3 间全 6 层开窗
  for(let i=0;i<bays.length;i++){
   let inLobbyZone=i>=1&&i<=7
   if(inLobbyZone&&fy+.90<lobbyH)continue
   let bw=i===0?2.04:2.28
   faceZ(bays[i],inZ,inDir,fy+.90,bw,.14,1.62,winCol,sash,glow(i,j,6))
  }
 }
 // 朝内面竖向收口壁柱（大厅边界壁柱自 8.45 起建，不侵占留白区）
 for(let px of [-17.70,22.38])faceZ(px,inZ,inDir,0,.46,.16,topY,wallMain,stone)
 for(let px of [lobbyMin,lobbyMax])faceZ(px,inZ,inDir,lobbyH+.04,.40,.16,topY-lobbyH-.04,wallMain,stone)
 for(let [ax,aj] of [[18.46,1],[18.46,4],[-6.25,3],[1.95,4],[10.15,3]]){
  faceZ(ax,inZ,inDir,baseY+aj*F+.84,1.02,.52,.72,acCol,condenser)
 }

 // 主楼东山墙（白灰公寓窗、中轴楼梯窗带、腰线与少量外机）
 faceX(mainEast,0,1,1.32,2.56,.06,topY-1.32,wallShade,stone)
 for(let pz of [-mainHalfD+.34,mainHalfD-.34])faceX(mainEast,pz,1,0,.48,.16,topY,wallMain,stone)
 for(let j=0;j<floors;j++){
  let fy=baseY+j*F
  faceX(mainEast,0,1,fy+F-.56,mainD,.08,.56,stripeCol,stone)
  faceX(mainEast,0,1,fy+.782,mainD+.24,.15,.116,trimWhite,cornice)
  for(let side of duo){
   faceX(mainEast,side*4.55,1,fy+.90,2.10,.14,1.62,winCol,sash,glow(j,side>0?1:0,8))
  }
  if(j>0){
   faceX(mainEast,0,1,fy+.72,1.38,.14,1.94,stairWinCol,sash,glow(j,2,8))
  }
 }
 // 东山墙一层安全出口门与平雨檐
 faceX(mainEast,0,1,.08,1.76,.16,2.82,stairWinCol,curtain,.32)
 faceX(mainEast,0,1,2.94,2.54,.68,.20,eaveCream,cornice)
 for(let [az,aj] of [[-2.45,1],[2.45,2],[-2.45,4],[2.45,4]]){
  faceX(mainEast,az,1,baseY+aj*F+.84,1.02,.52,.72,acCol,condenser)
 }
}

// 紫卿书院西门。楼牌在台阶旁的条纹墙上，白色雨篷是两根斜拉杆一组。
// 外轮廓按北1 / 北2山墙的实际端点收口。东西跨度约30米，楼间净距25.46米。
function purpleSchoolHall(){
 const white=0xf1f2ed,ash=0xacb6ac,belt=0x929f97,deep=0x354651
 const edge=0xd1d6d1,steel=0x999f9e,fog=0xdce3dd,brass=0xb59c6e
 const hw=12.731,back=-14.42,front=11.88,base=1.51
 const gate=front+1.414
 cover(0,(back+front)/2,hw*2,front-back,0,.08)
 B(0,(back+front)/2,0,hw*2,front-back,.45,0x989791,stone)
 B(0,(back+front)/2,.45,hw*2,front-back,7.88,white,stone)
 B(0,(back+front)/2,8.33,hw*2-.063,front-back,.14,0x8c8e8d,roof)
 for(let s of duo){
  B(0,s<0?back+.128:front-.129,8.47,hw*2,.271,.523,edge,stone)
  B(0,s<0?back+.115:front-.104,8.987,hw*2,.313,.125,white,cornice)
  // 贴着两楼的短墙在门两侧退让，第二层的弧窗突出到花圃前面。
  const cx=s*9.664
  B(cx,front+1.55,0,6.135,3.123,.395,belt,stone)
  B(cx,front+1.55,.395,6.135,3.123,8.525,white,6)
  for(let j=0;j<8;j++)B(cx,front+3.117,.441+1.096*j,6.107,.068,1.079,j%2?0xb8c1b9:0xe6e5d9,6)
  B(cx,front+1.679,8.92,6.17,3.445,.216,white,roof)
  B(cx,front+3.245,8.76,6.24,.987,.171,0xdddcd4,6)
  B(s*6.582,front+1.511,.404,.124,3.192,8.507,edge,6)
  for(let y of [1.315,5.584]){
   B(s*10.712,front+3.171,y,1.82,.122,1.923,0xc8c9bf)
   B(s*10.712,front+3.257,y+.103,1.647,.065,1.746,0x354853,sash,s>0?.321:.513)
   B(s*10.712,front+3.449,y-.064,2.032,.621,.128,white,cornice)
   B(s*10.712,front+3.448,y+1.95,2.034,.612,.126,white,cornice)
   for(let dx of duo)B(s*10.712+.745*dx,front+3.443,y,.083,.484,1.941,white,6)
  }
  B(s*8.158,front+3.196,3.19,.811,.117,.424,0x94958c)
  B(s*8.158,front+3.263,3.234,.753,.054,.332,0xc6c7bd)
  let px=s*7.42
  for(let j=0;j<4;j++){
   let a=.616-.099*j
   B(px,front+3.204,3.401-a*.5,.218+.132*j,.092+j*.004,a,0x334e6f)
  }
  lettering(px,front+3.29,3.394,s<0?'2':'1',.519,.513,white)
  // 两扇侧窗与内墙的灰腰线，门边留出一块金属小牌。
  for(let y of [1.46,5.04,7.949])B(s*4.95,front+.031,y,3.197,.115,.388,y===1.46?belt:ash)
  B(s*4.889,front+.056,6.129,3.153,.148,1.62,deep,sash,.587)
  B(s*4.889,front+.173,6.052,3.286,.316,.159,white,cornice)
  if(s<0){
   B(-4.94,front+.082,2.572,1.086,.178,.784,brass,cornice)
   lettering(-4.94,front+.168,2.825,'紫卿书院',.936,.215,0x51412d,false,false,true)
   lettering(-4.94,front+.168,3.104,'苏州大学',.704,.161,0x51412d,false,false,true)
   // 铜牌左边的侧墙上还有一块红色图案和三排小字。
   at(-6.504,front+1.342,H,()=>{
    for(let j=0;j<6;j++){
     B(-.827+.207*sin(.91*j),.04,2.418+j*.186,.216+j*.037,.059,.194,0xb02c36,6)
     if(j%2)for(let m=0;m<3;m++)B(-.128+.43*m,.039,2.574+j*.132,.332,.067,.067,j>2?0x755146:0x95393f)
    }
   })
  }else{
   // 两块铜牌下方是蓝色波浪边篷和双门售货机。将机座接到台阶顶，留出取货通道。
   at(5.308,front,0,()=>{
    B(0,1.483,0,1.887,2.985,base,0xc4beb2,stone)
    for(let j=0;j<2;j++){
     B(-.265,.106,3.751+j*.474,.732,.167,.411,brass,cornice)
     for(let i=0;i<3;i++)B(-.266,.199,4.061+j*.474-i*.094,i===1?.571:.348,.029,.037,!j&&!i?0x944a38:0x67503c)
    }
    B(0,.653,base,1.62,1.217,1.979,0x26303c)
    for(let s of duo){
     B(s*.394,1.283,base+.273,.71,.092,1.637,0x344455,pane,.394)
     B(s*.781,1.347,base+.069,.043,.034,1.817,0x909492)
     for(let j=0;j<4;j++){
      let y=base+.546+j*.283
      B(s*.397,1.338,y,.702,.045,.047,j===0?0xb93232:0x5d7376)
      for(let m=-1;m<=1;m++)B(s*.397+.183*m,1.335,y+.053,.125,.024,.172,[0x638b9c,0xd4d2c1,0xaf5b36,0x498972][(m+2+j+s)%4])
     }
     B(s*.413,1.291,base+.072,.492,.157,.145,0x151e2a)
    }
    B(0,1.371,base+1.344,.225,.081,.362,0xd1d4cd)
    B(0,1.419,base+1.373,.183,.051,.265,0x343b43)
    B(0,.833,base+1.969,1.802,1.703,.176,0x15507a,roof)
    B(0,1.696,base+1.741,1.861,.114,.369,0x175988)
    for(let i=-3;i<=3;i++){
     B(.266*i,1.711,base+1.692,.204,.106,.088,0x164f82)
     B(.266*i,1.741,base+1.681,.149,.071,.035,0xbed4d7)
    }
    lettering(0,1.748,base+1.913,'24h 自助售货机',1.447,.179,0xfffbed)
   })
  }
 }
 // 半圆形两层门廊。二层的上部是无字白墙，其下有两排通长的白框弧窗。
 const radius=3.491,arc=.466*PI,N=11,step=arc*2/N
 const strip=2*Math.tan(step*.5)
 for(let i=0;i<N;i++){
  let a=(i-5)*step
  at(0,front-.398,a,()=>{
   let r=radius,dx=(r+.038)*strip
   B(0,r-.22,.19,dx+.037,.411,1.435,0xb5b0a6,stone)
   B(0,r-.115,1.585,dx,.224,3.026,[0x304344,0x3e5258,0x3b4c59][i%3],pane,abs(i-5)<2?.257:.544)
   B(dx*.49,r-.031,1.583,.084,.17,3.065,white,6)
   B(0,r-.024,4.426,dx+.021,.154,.141,white,6)
   // 弧门旁的浅色告示、黄蓝两张竖幅与长门把按物业近照，字迹只画色块。
   if(i===4||i===6){
    const u=i===4?.338:-.338
    B(u,r+.091,2.206,.043,.066,.979,steel,6)
    for(let y of [2.217,3.115])B(u,r+.052,y,.059,.156,.047,steel,6)
   }
   if(i===5||i===4)B(0,r+.017,3.812,.231,.057,.069,0xecead9,bulb,.861)
   if(i===5){
    B(-.012,r+.014,3.089,.384,.067,.228,0xe8dfd9)
    for(let y of [3.164,3.235])B(-.018,r+.046,y,.243,.028,.029,0x9a6462)
   }
   if(i===3){
    B(.014,r+.016,2.841,.47,.057,.77,0xc6dedd)
    for(let j=0;j<3;j++)B(.008,r+.048,3.022+j*.096,.294,.022,.043,0x96aab0)
   }
   if(i===7||i===8){
    const yellow=i===7
    B(0,r+.014,2.694,.69,.063,1.191,0xe4e5d8)
    B(0,r+.051,2.736,.616,.046,1.109,yellow?0xf5c454:0x3f4c80)
    B(.03,r+.077,3.112,.473,.051,.39,yellow?0x81b9ce:0xb8b6df)
    B(.042,r+.108,3.198,.227,.036,.145,yellow?0xf4edd6:0xd2876a)
    for(let j of [0,1])B(.006,r+.089,3.617+.098*j,j?.443:.357,.041,.048,yellow?0x504738:0xe5e4e1)
    B(0,r+.101,2.823,.482,.049,.171,yellow?0xe8dfab:0x9986ad)
   }
   B(0,r-.091,4.61,dx+.035,.33,.921,white,6)
   const span=dx+.046
   B(0,r-.038,5.508,span,.23,.557,0xebece6,6)
   B(0,r-.039,6.045,span,.113,1.725,0x476373,3,(i%4+1)*.227)
   B(span*.472,r+.056,6.047,.087,.175,1.752,white,6)
   B(0,r+.066,6.889,span,.137,.095,white,6)
   B(0,r+.052,7.753,span,.156,.109,white,6)
   B(0,r-.033,7.841,span,.237,2.245,white,6)
   B(0,r-.029,10.069,span+.041,.316,.126,edge,roof)
   // 雨篷下方有成组的浅色三角托架。
   let out=4.448
   B(0,(out+r)/2,5.033,(out+.056)*strip,out-r+.165,.086,fog,6)
   B(0,out,4.975,(out+.053)*strip,.069,.151,steel,6)
   B(0,r+.52,4.924,.045,1.096,.074,steel,6)
   overheadBar(0,r,4.608,0,out-.041,4.951,.047,0x929a91)
   if(i===3||i===7){
    const center=out-.24
    B(0,center,4.512,.037,.036,.472,0x5b5039)
    B(0,center,4.477,.231,.226,.095,0xe3b654)
    B(0,center,4.406,.453,.451,.097,0xc3322b)
    B(0,center,4.106,.641,.634,.312,0xe6362e,bulb,.83)
    B(0,center,4.025,.473,.462,.107,0xb42424)
    B(0,center,3.961,.24,.221,.072,0xe9ba47)
    B(0,center,3.611,.067,.07,.363,0xd54732)
   }
  })
 }
 // 用窄脊梁依次填满弧顶，避免俯视时露出空心。
 for(let k=0;k<12;k++){
  let t=(k+.5)/12,w=2*(radius-.109)*sqrt(1-t*t)
  B(0,front-.41+t*(radius-.107),8.338,w,.301,1.502+.007*k,0xe7e8e0,6)
 }
 B(0,front-1.693,8.381,6.764,3.647,1.647,white,6)
 B(0,front-1.651,10.026,6.851,3.779,.16,edge,roof)
 B(0,front-1.728,10.184,6.4,3.315,.043,0xadada6,roof)
 // 从上面能看到院心的八边形深色采光顶。八条边分别收口。
 at(0,-1.816,0,()=>{
  function oct(y,r,h,c,k){
   for(let j=0;j<4;j++)B(0,0,y,.828427*r,r*2,h-j*.004,c,k,0,j*PI/4)
  }
  oct(8.46,6.486,.517,0x5a6263,stone)
  oct(8.975,6.593,.181,0xd5d6ca,roof)
  oct(9.154,6.267,.205,0x344952,roof)
  oct(9.355,4.471,.197,0x3b535e,roof)
  oct(9.55,2.762,.24,0x526871,roof)
  for(let i=0;i<8;i++)at(0,0,PI*.25*i,()=>{
   B(0,6.412,9.149,5.383,.142,.212,0xb0bab9,cornice)
   overheadBar(0,.241,9.891,2.583,6.246,9.431,.132,0xa1aaa7)
  })
  oct(9.783,.783,.171,0xcad0ca,roof)
 })
 // 入口平台下只有台基。两侧留出一步宽的边道，压低不锈钢斜扶手。
 const nose=front+4.408,rise=base/10,run=.316
 B(0,front+2.224,0,8.945,4.446,base,0xc4beb2,stone)
 for(let j=1;j<=9;j++){
  let z=nose+(j-.5)*run,y=base-j*rise
  B(0,z,0,8.936,run+.009,y-.037,0x8c8074)
  B(0,z+.012,y-.037,8.957,run+.026,.037,j%2?0xb2a59b:0xb9ada1)
  B(0,z+.165,y-.044,8.953,.031,.041,0x7e726b)
 }
 for(let s of duo){
  const x=s*4.377
  for(let i=0;i<=8;i++)B(x,nose+i*.354,base-i*rise*1.131,.053,.053,.941,steel,6)
  for(let y of [.15,.725,.935]){
   overheadBar(x,nose,y+base,x,nose+2.866,y+.14,.062,steel)
   B(x,nose-(s>0?.691:1.554),base+y-.045,.062,s>0?1.452:3.13,.065,steel)
  }
  for(let i=0;i<(s>0?3:6);i++)B(x,nose-.436-i*.513,base,.049,.048,.929,steel)
 }
 // 东立面与屋后的窄院无近照。保留门窗与设备房，屋顶与两翼自然咬合。
 at(0,back,PI,()=>{
  for(let y of [1.16,4.913]){
   B(0,.061,y-.466,25.382,.182,.214,edge)
   for(let i=-4;i<=4;i++){
    if(y<2&&!i)continue
    B(i*2.79,.052,y,1.922,.127,2.04,deep,sash,.35+((i+4)*21%11)*.046)
    B(i*2.79,.151,y-.119,2.127,.254,.124,edge,6)
   }
  }
  B(0,.091,.217,3.139,.22,3.038,deep,curtain,.663)
  B(0,.196,.132,.093,.115,3.176,edge,6)
  B(0,.63,3.299,3.95,1.624,.234,white,6)
  B(0,.491,0,3.86,1.317,.191,0xc0b6a3,stone)
 })
 B(-9.25,-9.84,8.436,5.973,4.213,1.921,0xd1d4cd,stone)
 B(-9.25,-9.84,10.352,6.234,4.429,.173,white,roof)
 B(-9.25,-7.673,8.88,3.463,.139,.977,0x607070,screenWall)
 for(let s of duo)for(let j=0;j<3;j++){
  const x=s*10.294,z=-3.439+j*1.492
  B(x,z,8.451,1.236,1.196,.885,0xd7d7d3,condenser)
  B(x,z,9.33,1.121,1.064,.078,0x8f9592,screenWall)
 }
}

// The northern lab rows use different measured setbacks. Alternating masonry
// bays on the electrical lab and strip windows on the machine block follow
// the two different elevations in the campus guide.
function northScienceRoom(machine){
 const base=.42,levels=machine?6:4,F=machine?3.469:3.698
 const top=base+levels*F,core=machine?0xe2d7c0:0xdbc6ac,edge=machine?0xd4c6b4:0xe8dfd1
 const rail=0x9b8c80,vent=0x43525a,windowC=machine?0x385467:0x435664
 function labEnd(w,d,f,side){
  at(side*w/2,0,H*side,()=>{
   const stride=d*.317
   for(let j=0;j<f;j++){
    let y=base+j*F
    if(machine&&side<0){
     B(0,.107,y+.667,d*.231,.249,2.331,0x496474,sash,.147+(j%4)*.167)
     B(0,.091,y+.404,d*.254,.494,.209,edge,cornice)
    }else for(let i of duo){
     let x=i*stride
     B(x,.084,y+1.03,d*.117,.252,1.93,windowC,sash,.18+(j%4)*.156)
     B(x,.14,y+.924,d*.137,.397,.108,edge)
     if(i<0)B(x+.28,.434,y+.24,1.041,.652,.645,0xdfd8cb,condenser)
    }
   }
   for(let u of duo)B((d*.5-.211)*u,.243,.262,.168,.292,base+f*F-.16,0x9e9a8f)
   if(machine&&side<0)for(let q of duo)B(q*3.815,.032,.354,1.162,.162,top-.41,0xb37659,fired)
  })
 }
 // 列出三格高窗的黑色横框和下面的六扇门。中间两扇向里折，透过门洞能看到错开的电梯墙。
 function machineDoor(x){
  at(x,0,0,()=>{
   const black=0x222b2b,bronze=0x9f8b64,brass=0xcfbb8c,pewter=0xaab3ac
   const brown=0x8c6d5a,joints=0x735b4b,trim=0xe1d5bc,inner=34
   // 室内的蓝灰地面、吊顶板、灯盘和左墙的展板。进深由门框与后侧墙字的相对大小推定。
   B(0,-1.407,.39,5.524,4.661,.061,0x889a9f,inner)
   B(0,-1.381,3.759,5.535,4.699,.096,0xa5b0ac,inner)
   for(let j=-4;j<=4;j++)B(j*.591,-1.382,3.743,.019,4.551,.021,0x798386)
   for(let j=0;j<8;j++)B(0,.781-j*.587,3.744,5.411,.019,.023,0x858982)
   for(let s of duo){
    for(let z of [-2.42,-.682])B(s*1.175,z,3.716,.557,.551,.037,0xe6f1ea,bulb,.593)
    B(s*2.753,-1.312,.428,.084,4.563,3.349,0xb8c6c3,inner)
    B(s*2.712,-1.692,.426,.106,4.032,.074,0x6d817d,inner)
   }
   at(-2.678,-1.152,H,()=>{
    B(0,0,1.213,2.197,.075,1.758,0x963e30,inner)
    B(0,.045,1.693,2.107,.059,1.172,0xb3cbcb,inner)
    for(let y of [1.78,2.374])B(0,.08,y,2.123,.021,.068,0x406781,inner)
    for(let j=-2;j<=2;j++)B(j*.379,.08,1.988,.244,.023,.286,0x98aca0,inner)
   })
   // 后墙电梯和向前错出的一截白墙。铭牌只保留从门外能够读出的两行字。
   B(0,-3.738,.432,5.524,.153,3.308,0xb3b9b3,inner)
   B(-.772,-3.593,.434,1.496,.19,2.258,0xc8bfb2,inner)
   B(-.772,-3.507,.433,1.313,.057,2.123,0x3c4444,inner)
   for(let s of duo)B(-.772+s*.318,-3.462,.441,.612,.035,2.069,0x636f70,inner)
   B(.111,-3.543,1.334,.135,.174,.445,0x969c94,inner)
   B(.113,-3.444,1.602,.104,.033,.152,0x303b3e,inner)
   B(.119,-3.445,1.404,.059,.031,.061,0xb4bda5)
   // 从门外能看到电梯上方吊顶的收口、管道和悬灯。内侧墙角的楼梯间只做门框与后方暗色。
   B(-1.297,-2.269,3.419,2.746,.205,.324,0xadb2af,inner)
   B(-1.303,-2.478,3.246,2.762,.129,.117,0x7b3527,inner)
   B(-1.329,-2.927,2.976,2.677,.215,.225,0x8d9893,inner)
   for(let x of [-2.39,-1.415,-.263]){
    B(x,-2.478,3.217,.069,.163,.171,0x5f4c3f,inner)
    B(x,-2.927,2.947,.05,.254,.275,0x716d5e,inner)
    B(x,-2.927,3.166,.022,.031,.587,0x8d8a7c,inner)
    B(x,-2.478,3.331,.022,.027,.401,0x8d8a7c,inner)
   }
   for(let z of [-3.019,-2.726])B(-.829,z,2.874,.017,.019,.878,0x423b2e)
   B(-.829,-2.918,2.844,.157,.651,.059,0x7f8786,inner)
   B(-.829,-2.918,2.831,.139,.619,.028,0xf0ede0,bulb,.477)
   at(.055,-2.882,-H,()=>{
    B(0,0,.439,1.147,.035,2.265,0x7e817a,inner)
    B(0,.016,.442,1.026,.034,2.196,0x40474c,inner)
    for(let i=-2;i<=2;i++)B(i*.178,.043,1.387,.019,.039,1.227,0x6a5d52,inner)
    overheadBar(-.505,.048,1.754,.504,.048,2.558,.055,0x817266)
    B(0,.03,2.825,.344,.082,.153,0x367b4e,inner)
    B(-.032,.083,2.85,.041,.026,.104,0xf6f0d7,bulb,.488)
   })
   B(1.511,-2.902,.435,2.894,1.472,3.256,0xedece2,inner)
   B(1.382,-2.151,.416,2.613,.082,.063,0x7c8178,inner)
   lettering(1.374,-2.116,2.239,'苏州大学骨科研究所',2.307,.269,0x1b2725)
   lettering(1.358,-2.102,2.015,'Soochow University Orthopedic Institute',2.261,.078,0x263338)
   lettering(1.352,-2.111,2.706,'苏州大学',.662,.153,0x6d392c,false,false,true)
   for(let side of duo){
    for(let i=0;i<8;i++){
     const a=i*PI*.25
     overheadBar(1.351+side*.511+.156*cos(a),-2.126,2.695+.157*sin(a),
      1.351+side*.511+.156*cos(a+.7854),-2.126,2.695+.157*sin(a+.7854),.023,side<0?0x5f6960:0x445736)
    }
    B(1.352+side*.511,-2.115,2.642,.104,.041,.133,side<0?0xa69985:0x758572)
   }
   // 两边的柱段以细小的方砖收口，整段压在门顶下。玻璃分扇根据正面合影。
   for(let s of duo){
    B(s*3.071,.45,.417,.686,1.009,3.326,brown,48)
    for(let i=-1;i<=2;i++)B(s*(3.006+i*.148),.956,.486,.013,.019,3.251,joints)
    B(s*2.69,.901,.422,.095,.157,3.321,black)
    B(s*.889,.901,.421,.088,.154,3.293,black)
    const mid=s*1.772
    B(mid,.856,.429,1.742,.174,.082,black)
    B(mid,.925,.452,.079,.141,2.418,black)
    // 最外边的两扇玻璃是树影的暗色，内两格能看到墙上的牌。
    B(s*2.219,.884,.509,.784,.051,2.301,s<0?0x3a5150:0x41605a,inner)
    B(s*2.219,.912,1.817,.781,.019,.951,s<0?0x465c5a:0x4a6861,inner)
    B(s*2.219,.921,2.668,.782,.023,.138,0x526f69,inner)
    for(let i=0;i<3;i++){
     let x=s*(2.16+.121*i)
     overheadBar(x-.078,.946,2.238+.133*i,x+.021,.946,2.371+.133*i,.035,0x62817b)
    }
    B(s*1.329,.903,.494,.802,.049,.147,0x637674,inner)
    B(s*1.333,.911,2.648,.802,.052,.196,0x607979,inner)
    for(let q of duo){
     const u=mid+.084*q
     for(let yy of [.964,2.221])B(u,1.002,yy,.035,.119,.051,pewter)
     B(u,1.077,.811,.047,.048,1.622,bronze)
     B(u+.019,1.063,.884,.027,.054,1.461,brass)
    }
    // 开启的两扇有独立的门框、长把手和上方的液压闭门器。
    at(s*.858,.829,-s*1.563,()=>{
     const u=-s*.411
     B(u,0,.452,.819,.049,2.383,0x4a6060,inner)
     for(let t of duo){
      B(u+.388*t,0,.449,.067,.093,2.393,black)
      B(u,0,1.599+t*1.155,.861,.105,.071,black)
      B(u-s*.284,t*.086,.826,.053,.055,1.564,brass)
      for(let yy of [.997,2.223])B(u-s*.283,t*.068,yy,.036,.124,.044,pewter)
     }
    })
    B(s*.112,.838,2.767,.238,.206,.055,pewter)
    B(s*.424,.843,2.78,.403,.078,.029,black)
   }
   B(0,.906,2.839,5.436,.153,.088,black)
   B(0,.895,3.651,5.448,.161,.073,black)
   B(0,.858,2.896,5.372,.034,.091,0x617e73,inner)
   B(0,.836,3.236,.324,.051,.123,0xd3d1b1,inner)
   B(.041,.813,3.361,.023,.024,.306,black)
   // 赤陶小方砖延续到台阶立面，踏步比门廊略宽，砖缝和前缘为同一浅灰色。
   const red=0x984934,joint=0xccaf92
   B(0,2.336,0,7.467,2.965,.426,red,stone,-5.484)
   B(0,.977,0,8.099,.185,.423,0x90442f,stone,-5.484)
   for(let j=0;j<3;j++){
    const z=3.965+j*.316,h=.419-j*.136,w=7.605+.544*j,n=round(w*5.484)
    B(0,z,0,w,.333,h,0xa04f3a,stone,-5.484)
    B(0,z+.159,h-.011,w,.023,.017,joint)
    for(let i=1;i<n;i++)B(w*(i/n-.5),z+.172,h-.131,.009,.021,.127,0xbea286)
   }
   for(let j=-20;j<=20;j++)B(j*.182,2.389,.421,.01,2.919,.013,0xb58b72)
   for(let j=0;j<16;j++)B(0,.962+.182*j,.423,7.361,.011,.013,0xba9075)
   for(let s of duo){
    const px=s*3.065,pz=3.065,name=s<0?'骨科研究所':'心血管病研究所'
    B(px,pz,.425,.507,.526,3.312,brown)
    for(let i=0;i<23;i++)B(px,pz,.533+i*.134,.523,.539,.012,joints)
    for(let k of duo)for(let i=-1;i<=1;i++){
     B(px+i*.128,pz+k*.264,.459,.012,.018,3.247,joints)
     B(px+k*.256,pz+i*.132,.459,.018,.012,3.247,joints)
    }
    for(let y of [.421,3.612])B(px,pz,y,.514,.549,.166,trim,48)
    B(px,pz+.309,.947,.496,.076,2.452,0xf5efdf)
    lettering(px,pz+.365,2.866,'苏州大学',.842,.226,0x362a27,true,false,true)
    lettering(px,pz+.366,1.712,name,1.338,1.232/name.length,0x382d2a,true)
   }
   B(0,2.211,3.743,10.153,4.755,.258,0xe8dfcf,cornice)
   B(0,4.599,3.771,10.182,.171,.331,0xc6ac85,48)
   B(0,4.699,3.779,10.18,.064,.066,0x6d5b49)
   // 雨棚底面有同一根明线串联的四盏薄灯盘。
   B(0,2.27,3.716,9.617,.037,.032,0x998f7d)
   for(let i of [-1.5,-.5,.5,1.5]){
    const u=i*1.466
    B(u,2.274,3.697,.349,.261,.059,0x988f7d)
    B(u,2.274,3.668,.286,.269,.033,0xe3dab3,bulb,.569)
    B(u,2.274,3.673,.233,.327,.035,0xe3dab3,bulb,.567)
   }
  })
 }

 // 一楼会议室的窗是三格黑框，只有两侧开启扇装了两根横档。
 function conferenceBay(x,w,v,slit=false){
  const h=base+.871,rim=0x232a29,edge=0x4e5954
  B(x,.114,h,w,.231,2.249,rim)
  B(x,.222,h+.054,w-.128,.088,2.133,0x40575c,pane,v)
  if(!slit)for(let s of duo){
   const u=x+s*w*.338,b=w*.279
   B(x+s*.185*w,.254,h+.019,.079,.094,2.184,rim)
   B(u,.264,h+.131,b,.065,1.473,0x536565,pane,Math.min(v+.117,.42))
   B(u,.288,h+1.489,b,.041,.514,0x5a5548,screenWall)
   for(let j of [.371,1.254,1.578])B(u,.286,h+j,b+.054,.081,.055,rim)
   B(x+s*.225*w,.322,h+.934,.047,.064,.196,rim)
   B(x+s*.235*w,.34,h+1.076,.097,.076,.035,edge)
  }
  B(x,.281,h+1.562,w,.097,.072,rim)
  B(x,.289,h+2.124,w,.075,.047,rim)
  B(x,.171,h-.091,w+.211,.456,.103,0xd6cdbc,cornice)
 }
 function frontDoor(x){
  if(machine){machineDoor(x);return}
  at(x,0,0,()=>{
   B(0,.091,base,5.34,.274,2.946,0x465159,curtain,.57)
   for(let j=-2;j<=2;j++)B(j*1.27,.269,base,.077,.115,2.924,0xb4b9b9)
   B(0,.283,2.698,5.271,.092,.11,0xa7afb1)
   for(let s of duo){
    B(2.941*s,.221,base,.494,.728,3.352,rail,stone)
    B(.144*s,.391,1.182,.064,.136,.762,milk)
   }
   B(0,1.196,3.709,7.986,3.012,.344,0x827367,cornice)
   B(0,1.169,4.031,8.24,3.369,.129,edge,cornice)
   for(let s of duo)B(s*1.926,1.54,3.627,1.613,.156,.079,0xfbedc3,bulb,.486)
   steps(7.812,2.762,base,3)
  })
 }
 function row(x,z,w,d,n,side,stair,door,tallEnd){
  const f=levels,first=machine&&tallEnd
  at(x,z,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w+.127,d+.165,base,0x8e857b,stone)
   if(machine&&!first){
    // 主体上部连续，底层挖出约一个开间的入口。保留基座，门厅与外侧踏步齐平。
    const u=(door-(n-1)*.5)*(w-1.127)/n,depth=3.82,opening=5.587
    B(0,0,3.796,w,d,top-3.796,core,stone)
    B(0,-depth*.5,base,w,d-depth,3.378,core)
    for(let s of duo){
     const l=w*.5-u*s-opening*.5,cx=s*(w-l)*.5
     B(cx,(d-depth)*.5,base,l,depth,3.378,core)
     B(cx,d*.5,.237,l,.163,3.556,0x94745f,48)
    }
   }else B(0,0,base,w,d,top-base,first?0xceae97:core,first?fired:stone)
   B(0,0,top-.428,w+.274,d+.346,.302,edge,cornice)
   for(let a of duo)at(0,a*d/2,a>0?0:PI,()=>{
    const pitch=(w-1.127)/n
    for(let j=0;j<f;j++){
     let y=base+j*F
     if(machine){
      if(!j&&a===1&&!first){
       const doorX=(door-(n-1)*.5)*pitch
       for(let s of duo){
        const span=w*.5-doorX*s-5.03
        B(s*(w-span)*.5,.207,y+3.208,span,.575,.137,edge,cornice)
       }
      }else B(0,.207,y+2.903,w,.575,.137,edge,cornice)
     }
     else B(0,.027,y+.069,w,.166,.224,rail,stone)
     for(let i=0;i<n;i++){
      const q=(i-(n-1)*.5)*pitch,u=a*q,v=((j*31+i*17+5)%37)/37
      if(a===1&&!j&&door===i){frontDoor(u);continue}
      if(machine&&!first&&a===1&&!j&&i>=4&&i<=6){
       if(i===4){
        for(let k=0;k<4;k++)conferenceBay(-4.338+k*3.23,2.457,.195+(k*7%5)*.148)
        conferenceBay(7.506,.611,.319,true)
       }
       continue
      }
      if(i===stair){
       B(u,.291,y,pitch*.917,.596,F-.008,first?edge:machine?0xb17559:0x9c6956,first?stone:fired)
       B(u,.611,y+.43,pitch*.547,.174,F-1.027,0x35576d,curtain,.285+v*.34)
       B(u,.648,y+.334,pitch*.613,.258,.129,edge,cornice)
      }else if(machine&&!first){
       const south=a===1,touch=south&&!j,ww=pitch*(south?.608:.792)
       B(u,.11,y+.891,ww+.151,.178,2.038,touch?0xd0bfac:0x91816d,stone)
       B(u,.218,y+.953,ww,.136,1.908,south?0x3b4b50:windowC,sash,v*.932)
       B(u,.194,y+.841,ww+.215,.367,.127,0xd9cbb9,cornice)
       if(touch){
        B(u-.047,.287,y+.951,.068,.117,1.898,0x31383a)
        B(u,.291,y+2.218,ww,.078,.086,0x2b3636)
       }
      }else{
       B(u,.089,y+.983,pitch*(first?.457:.577),.206,1.918,windowC,sash,v*.94)
       B(u,.138,y+.846,pitch*(first?.522:.645),.322,.141,edge,cornice)
      }
      if(a<0&&i!==stair&&v>.773)B(u+.632,.452,y+.208,1.142,.715,.616,0xd9d7ce,condenser)
     }
    }
    for(let i=1;i<n;i+=(machine?4:3)){
     const xx=a*(i-n/2)*pitch
     if(!machine)B(xx,.121,.392,.358,.293,top-.577,0xb18367,fired)
     if(i===door||i===door+1)continue
     B(xx+.208,.271,.231,.134,.19,top-.488,0xd3d0c5)
    }
   })
   labEnd(w,d,f,side)
   // 机物楼西端与主楼呈深浅深三段。电子信息楼有一对折回的白边屋面。
   const deep=machine?(first?0x3d3e43:0x444247):tallEnd?0x515052:0x434447
   northFlatTop(w,d,top,deep,first?0x969290:0xbbb6af,side<0?1:0)
   const y=top+.302
   function curb(points,c,dy=0){
    for(let i=1;i<points.length;i++){
     let [a,b]=points[i-1],[u,v]=points[i],cx=(a+u)/2,cz=(b+v)/2
     let l=abs(a-u),t=abs(b-v)
     B(cx,cz,y+dy,l+.387,t+.386,.523+i*.002,0x777370,stone)
     B(cx,cz,y+dy+.506+i*.002,l+.426,t+.426,.137,c,roof)
    }
   }
   if(machine){
    if(first){
     B(0,0,y-.003,14.723,.317,.279,0x717273,roof)
     northRoofHatch(3.824,-4.137,y,3.218,3.914,.859,0x888480,0x616160)
    }else{
     // 浅色顶板的天井向下收，四周留出一圈深色檐沟。
     const ux=-16.337,uz=-.848
     B(ux,0,y,20.464,13.483,.296,0xc1bdb1,roof)
     B(ux,uz,y+.29,5.562,3.241,.101,0x48464a,roof)
     B(ux,uz,y+.39,4.846,2.68,.083,0x333339,roof)
     curb([[ux-2.911,uz+1.684],[ux-2.911,uz-1.684],[ux+2.911,uz-1.684],[ux+2.911,uz+1.684],[ux-2.911,uz+1.684]],0xe6e4da,.292)
     for(let q of [-24.116,-9.291])B(q,-.869,y+.294,.176,11.596,.089,0xadaca5,roof)
     northRoofHatch(-10.101,3.666,y+.285,4.762,3.688,1.328,0xd1cabb,0xe4e2d7)
     curb([[-5.868,-6.77],[-5.868,6.788]],0xe9e4d6,.153)
     curb([[-.995,-6.548],[-.995,1.727],[3.46,1.727],[3.46,6.913]],0xebe6dc)
     northRoofHatch(1.203,-3.262,y,3.896,3.692,1.817,0xd1c6b7,0x77716e)
     for(let x of [12.296,20.35])B(x,0,y,.189,13.829,.163,0x706e70,roof)
    }
   }else if(tallEnd){
    curb([[-10.79,-3.437],[.162,-3.437],[.162,8.993]],0xd9d5c8)
    northRoofHatch(3.114,-5.973,y,4.022,3.678,1.246,0xb6aa99,0x626161)
    B(5.4,2.49,y,9.617,.377,.451,0x999791,roof)
   }else{
    northRoofHatch(-19.187,-4.307,y,5.156,4.332,1.535,0x757271,0x4d4b4a)
    curb([[-8.216,-8.425],[-8.216,8.495]],0xa8a399)
    curb([[-3.145,-8.425],[-3.145,-2.72],[3.917,-2.72],[3.917,8.454]],0xdcd8cf)
    curb([[19.386,-8.361],[19.386,1.348],[23.995,1.348],[23.995,8.418]],0xe1ded3)
    northRoofHatch(14.433,2.766,y,4.914,4.885,1.824,0x9c9488,0x54545b)
    for(let dx of [0,2.198]){
     B(9.813+dx,-4.184,y,1.387,1.412,1.048,0xaea699,stone)
     B(9.813+dx,-4.184,y+1.046,1.621,1.648,.148,0xe1ded5,roof)
    }
   }
  })
 }
 if(machine){
  row(-27.097,.071,15.79,20.941,3,-1,1,-1,true)
  row(7.961,.914,54.326,14.37,11,1,7,3,false)
  // The little east outbuildings are separated by a service yard.
  for(let j=0;j<2;j++)at(44.943,-7.907+j*14.456,0,()=>{
   const d=j?8.33:9.633,h=j?4.24:7.283
   cover(0,0,17.742,d)
   B(0,0,0,17.742,d,h,j?0xbd8461:0xd4c1a4,j?fired:stone)
   for(let a of duo)at(0,a*d*.5,a>0?0:PI,()=>{
    B(0,.021,.018,17.814,.214,.38,0x9c8b7a,stone)
    for(let n=-2;n<=2;n++)for(let f=0;f<(j?1:2);f++){
     if(n===(j?-1:1)&&!f&&a>0)B(n*3.379,.143,.026,2.574,.327,2.86,0x506770,screenWall)
     else B(n*3.379,.049,1.115+3.422*f,1.962,.216,1.72,windowC,sash,(n+2)*.167+.114)
    }
   })
   northFlatTop(17.742,d,h,j?0x484345:0x535356,0xa7a29b)
  })
 }else{
  row(-11.108,1.427,64.086,17.553,13,-1,9,6,false)
  row(32.036,-1.105,22.202,18.865,5,1,1,3,true)
 }
}

// 丝绸实验楼。校方楼层表列四层，东翼与北边两座低房的高度按分段屋面和街面实拍推定。
function northSilkLab(){
 // 丝绸实验楼，北面据机物楼反打。南面和东低翼按第六食堂北侧两处全景。
 const plasterDim=0xd7d2c6,plinthC=0x8f8b83,tileDark=0xb5a48e
 const brickCol=0xa1624f,brickDeep=0x8b5040,trimLight=0xebe7dd,trimGrey=0xc1bdb4,stepStone=0xb8b3a8
 const roofTile=0x4b494b,roofCap=0x605e5e,roofDark=0x37373e
 const winLab=0x456272,louverC=0x555f67
 const ductCol=0xa8afb4,ductTrim=0x798187,doorCol=0x684a3b
 // 2017 年教育超市和美食坊对面的同一组外墙。校方楼层表、旧街景分别给出西四、东三。
 // 东翼进深及两处垂直错台以屋面为准，门的位置用铺面相对关系推算。
 const split=14.352,outer=41.87,west=-41.76,F=3.45,yBase=.56
 const mw=split-west,mx=(split+west)*.5,mz=1.24,md=14.9,yMainTop=yBase+F*4
 const front=8.69,eastFront=6.46,eastBack=-8.66
 const ex=(outer+split)*.5,ew=outer-split,ed=eastFront-eastBack,ez=(eastFront+eastBack)*.5,yEastTop=yBase+F*3
 const px0=8.512,sideX=-29.8,eastX=30.552
 cover(mx,mz,mw,md)
 cover(px0,10.654,16.405,4.388)
 cover(sideX,9.22,4.22,1.341,0,.55)
 cover(ex,ez,ew,ed)
 cover(eastX,7.123,4.434,1.231,0,.55)
 cover(-29.15,-9.545,19.70,6.67)
 cover(-5.50,-9.545,21.00,6.67)
 // 确定性窗格夜灯亮度（无随机）
 function lit(a,b,c){return .14+(((a*7+b*11+c*5+13)%13)/13)*.70}

 // 阶梯式灰黑坡屋顶（无龙脊，支持单侧贴墙收口）
 function stepRoof(x0,x1,z0,z1,y0,h,n,sW,sE,sN,sS,dir){
  let dh=h/n
  for(let i=0;i<n;i++){
   let t=i/n
   let lx0=x0+sW*t,lx1=x1-sE*t,lz0=z0+sN*t,lz1=z1-sS*t
   let col=tint(roofTile,.94+t*.09+(i%2)*.015)
   B((lx0+lx1)*.5,(lz0+lz1)*.5,y0+i*dh,lx1-lx0,lz1-lz0,dh,col,pantile,dir)
  }
  let rx0=x0+sW,rx1=x1-sE,rz0=z0+sN,rz1=z1-sS
  B((rx0+rx1)*.5,(rz0+rz1)*.5,y0+h,max(.9,rx1-rx0)+.18,max(.9,rz1-rz0)+.18,.20,roofCap,roof)
 }

 // 外墙镀锌通风立管（配卡箍与顶部排风弯头）
 function ventStack(x,z,y0,y1,nx,nz){
  let hh=y1-y0
  B(x,z,y0,.30,.30,hh,ductCol,cornice)
  for(let k of [.28,.68])B(x,z,y0+hh*k,.38,.38,.12,ductTrim)
  B(x+nx*.08,z+nz*.08,y1-.06,.42,.42,.26,ductTrim,cornice)
  B(x+nx*.10,z+nz*.10,y1+.20,.50,.50,.09,ductCol,roof)
 }

 // 砖砌附壁柱（带基础与顶帽）
 function brickPier(x,z,y0,h,w,d,cap=true,base=true){
  let sy=base?y0+.34:y0,sh=h-(base?.34:0)-(cap?.24:0)
  if(base)B(x,z,y0,w+.08,d+.08,.34,brickDeep,fired)
  B(x,z,sy,w,d,sh,brickCol,fired)
  if(cap)B(x,z,y0+h-.24,w+.10,d+.10,.24,trimLight,cornice)
 }

 // 地面可步行三级石阶
 function walkSteps(cx,zEdge,w,dirZ){
  for(let s=0;s<3;s++){
   let sh=.42-s*.14,zc=zEdge+dirZ*(.18+s*.36)
   B(cx,zc,0,w,.36,sh,tint(stepStone,1-.025*(s%2)),stone)
  }
 }

 // 门洞处截断窗台和墙裙，矮附房两樘门前保留台阶。
 function notchSill(x,z,y,w,d,h,hole,span,col=trimLight,k=cornice){
  const left=x-w/2,right=x+w/2,lo=hole-span/2,hi=hole+span/2
  B((left+lo)*.5,z,y,lo-left,d,h,col,k)
  B((hi+right)*.5,z,y,right-hi,d,h,col,k)
 }

 // 由超市一侧看，粉灰旧墙上有乳白色窗框、蓝绿玻璃与窄白窗台。
 // 格数取临树的那一列。各窗间距和被枝叶挡住的部分按相邻开间估算。
 const pink=0xdbc2b5,greyPink=0xd6c1b8,lower=0x786455,lip=0xe8e6d8,putty=0xd8d5c6
 function streetBay(x,z,wy,w,t,ground=false,n=4){
  const h=ground?1.786:1.946,top=wy+h-.092,transom=wy+h-.459,pitch=(w-.071)/n
  const frame=ground?0xb8b9a7:0xdedecf,paneC=ground?0x334741:0x395e60
  B(x,z+.04,wy-.037,w+.103,.156,h+.08,ground?0x5e5b4f:0xa29581)
  B(x,z+.128,wy,w,.091,h,frame)
  B(x,z+.164,wy+.071,w-.144,.065,h-.148,paneC,pane,t)
  B(x,z+.197,transom+.041,w-.147,.028,top-transom-.049,ground?0x385652:0x55726e,pane,t)
  B(x,z+.221,transom-.016,w,.07,.061,putty)
  for(let i=1;i<n;i++)B(x+pitch*(i-.5*n),z+.218,wy+.024,i===n*.5?.081:.051,.076,h-.04,frame)
  B(x,z+.198,wy-.135,w+.295,.46,.136,lip,cornice)
  B(x,z+.345,wy-.151,w+.244,.112,.027,0xa9a395)
  if(!ground)return
  // 首层的铁栅从窗台升起，和玻璃窗错开一小段。
  const count=round(w*4.622),dark=0x3e423b
  for(let s of duo){
   B(x+s*(w*.5-.029),z+.296,wy+.015,.057,.214,h-.029,dark)
   B(x,z+.371,wy+.032+(s+1)*(h-.109)*.5,w,.073,.056,dark)
  }
  for(let i=1;i<count;i++)B(x+w*(i/count-.5),z+.366,wy+.062,.025,.033,h-.148,0x4d5047)
  for(let y of [.418,1.32])B(x,z+.383,wy+y,w,.059,.032,0x5b6058)
 }
 function streetShade(x,z,width,h,depth){
  const u=z+depth*.483
  B(x,u,h-.142,width-.113,depth-.066,.177,0x716d65)
  B(x,u,h,width,depth,.387,0xcfcac0,48)
  B(x,u,h+.386,width+.059,depth+.061,.069,0xeee9dc,cornice)
  B(x,u,h+.456,width-.074,depth-.091,.06,0x87857d,roofFelt)
  B(x,z+depth-.122,h-.155,width-.113,.087,.083,0x5a554c)
  for(let s of duo)B(x+s*(width*.5-.141),u,h-.169,.087,depth-.068,.173,0xa69c8c,48)
 }
 function streetDrain(x,z,y,start=.394){
  B(x,z+.175,start,.114,.127,y-start+.009,0xbab5a9)
  for(let k=start+.281;k<y-.206;k+=F)B(x,z+.138,k,.172,.354,.062,0x998e80)
  if(start>.5)return
  B(x,z+.196,.207,.176,.172,.332,0x726a5e)
  B(x,z+.277,.176,.181,.269,.164,0x70675c)
 }
 function streetWall(x,z,y,w){
  B(x,z+.011,0,w,.149,.844,lower,48)
  B(x,z+.038,.837,w+.038,.172,.059,0x958173,cornice)
  B(x,z+.008,.896,w+.027,.091,y-.896,pink,63,y)
  B(x,z+.069,y-.318,w+.036,.256,.14,putty,cornice)
  B(x,z+.231,y-.168,w+.055,.419,.172,lip,cornice)
 }

 // 街景中长列上缘一条细白檐。卫星图上两坡平直，东段退入，正门上方不另起横脊。
 function pitched(x,z,w,d,y,rise,stages,abut=false){
  const dh=rise/stages
  B(x,z,y-.122,w+.316,d+.619,.136,roofDark,roof)
  B(x,z,y,w+.474,d+.922,.234,trimLight,cornice)
  B(x,z,y+.227,w+.616,d+1.077,.116,roofTile,roof)
  const depth=d+.84,step=(depth-.59)/stages,shift=abut?.173:0
  for(let j=0;j<stages;j++){
   const width=depth-j*step,level=y+.341+j*dh
   B(x+shift,z,level,w+.638-shift*1.66,width,dh,tint(roofTile,.928+.009*j+.024*(j%2)),pantile,0)
   // 浅色山墙收在瓦下面，屋顶两端不沿长边收分。
   for(let s of duo){
    if(abut&&s<0)continue
    B(x+s*(w*.5+.197),z,level-.017,.294,width-.386,dh,plasterDim,63,level+dh)
   }
  }
  B(x+shift,z,y+.34+rise,w+.724-shift*1.7,.624,.175,roofCap,roof)
 }
 function oldShell(x,z,w,d,top,east){
  let side=east?.067:0
  B(x+side,z,0,w+.244-side*2,d+.248,yBase,0x6f635c,stone)
  B(x+side,z,yBase,w+.302-side*2,d+.312,.112,0x9f9387,cornice)
  B(x,z,.672,w+.069,d+.067,.699,0x8f7c6c,48)
  B(x,z,1.365,w,d,top-1.365,0xd6c2b8,63,top-.137)
 }
 oldShell(mx,mz,mw,md,yMainTop,false)
 pitched(mx,mz,mw,md,yMainTop,2.289,11)
 oldShell(ex,ez,ew,ed,yEastTop,true)
 pitched(ex,ez,ew,ed,yEastTop,2.074,10,true)

 // 气窗上、下各有一只钝角，左右以短竖边收口。灰白斜框内是深色洞口和银灰铁条。
 function ventEye(x,z){
  const y=2.211,w=1.283,h=.676,cut=.342
  const edge=0xd7d1bf,metal=0x999a95,strip=w/17
  function hh(u){return h-(h-cut)*abs(u)/w}
  for(let s of duo){
   for(let i=0;i<17;i++){
    const u=(i+.5)*strip,half=hh(u)
    B(x+u*s,z+.009,y-half,strip+.0001,.124,2*half,0x1d1d1c)
   }
   B(x+s*w,z+.119,y-cut-.019,.083,.105,2*cut+.036,edge)
   for(let t of duo)overheadBar(x,z+.127,y+t*h,x+s*w,z+.127,y+t*cut,.095,edge)
  }
  for(let i=-5;i<=5;i++){
   const u=i*.212,half=hh(u)-.025
   B(x+u,z+.089,y-half,.034,.039,2*half,metal)
  }
 }
 // 中部三个双格窗每层都有上亮。蓝帘分落在中窗右半和东窗左半。
 function porchWindow(x,y,j,index){
  const z=front,w=1.713,h=2.016,ey=y+h-.431
  B(x,z+.063,y-.024,w+.128,.117,h+.073,0xa49385)
  B(x,z+.141,y,w,.104,h,0xebe8d9)
  for(let s of duo){
   const u=x+s*.416,draped=(index===0&&s===1)||(index===1&&s===-1)
   const p=(index===-1?0x446465:0x476565)
   B(u,z+.176,y+.073,.746,.084,h-.148,p,pane,lit(j,index+3,1)*.724)
   B(u,z+.209,ey+.053,.745,.033,.303,0x557775,pane,.277)
   if(draped){
    const bottom=y+.084+.049*((2*j+index)%3)
    B(u,z+.215,bottom,.714,.043,ey-bottom,0x395e86)
    for(let k=-2;k<=2;k++)B(u+.126*k,z+.237,bottom+.014,k%2?.044:.061,.018,ey-bottom-.023,k%2?0x52749c:0x41668e)
   }
  }
  B(x,z+.224,y+.021,.066,.072,h-.042,lip)
  B(x,z+.224,ey-.014,w,.073,.064,lip)
  B(x,z+.197,y-.112,w+.234,.407,.118,lip,cornice)
 }

 // 主入口向西偏的左侧停着一辆红车。雨挑沿墙跨到低楼一侧，翼墙下口有暗色墙裙。
 function southPorch(){
  const width=16.428,depth=3.246,y=.466,pillar=3.62
  const stoneC=0xaf9068,dark=0x8a6c48,corner=0xd1b996
  B(px0,10.215,0,width-.247,depth,y,0x958e7c,stone,-2.379)
  for(let j=0;j<3;j++){
   let z=12.038+j*.393,h=y-j*.157,w=7.435+.257*j
   B(px0,z,0,w,.409,h,0xafa797,stone,-2.416)
   B(px0,z+.196,h-.022,w+.028,.032,.038,0xcec6b5)
  }
  for(let s of duo){
   const u=px0+5.899*s,b=px0+pillar*s,g=px0+7.738*s
   const back=s<0?8.62:eastFront-.033,span=11.306-back
   B(u,(back+11.306)*.5,y,4.305,span,3.417,stoneC,63,3.878)
   B(u,11.251,y,4.26,.206,.383,0x836e57,48)
   B(u,11.276,3.506,4.28,.211,.36,0x9d7e5b,63,3.906)
   ventEye(u,11.322)
   B(b,11.355,y,.677,.773,3.409,dark,63,3.867)
   for(let j of duo){
    B(b+.303*j,11.738,y,.078,.073,3.401,corner)
    B(g+.195*j,11.433,y,.069,.071,3.361,corner)
   }
   B(b,11.355,y,.726,.797,.37,0x745942,48)
   B(b,11.355,3.549,.759,.822,.309,0xbca17b,48)
   B(g,11.341,y,.416,.172,3.399,0xa1825b,63,3.871)
   B(px0+s*3.974,12.235,0,.326,1.094,.419,0xa79a84,stone)
   B(px0+s*3.972,12.264,.417,.334,1.164,.081,0xc6bba6,cornice)
  }
  // 门窗退至挑檐之后，侧墙、暗红棕门扇与两块小黄牌按可见部分收口。
  B(px0,9.263,y,7.579,1.17,3.442,0x6f5946,63,3.784)
  B(px0,9.874,y,5.953,.232,3.283,0x37241e)
  for(let i=0;i<6;i++){
   const x=px0+(i-2.5)*.945
   B(x,9.997,y+.074,.88,.084,2.293,i<2?0x372c2a:i<4?0x432e29:0x402925,34)
   B(x,10.036,y+2.471,.883,.057,.614,0x432d26,34)
   B(x,10.048,y+.071,.886,.066,.214,0x56312b)
   B(x,10.053,y+1.217,.863,.064,.048,0x63362b)
   if(i===2||i===3){
    const s=i===2?1:-1
    B(x+.334*s,10.117,y+.689,.037,.116,1.123,0x98855e)
    B(x+.065*s,10.089,y+1.491,.269,.052,.175,0xe1b454)
   }
  }
  for(let i=-3;i<=3;i++)B(px0+i*.945,10.055,y+.03,.075,.073,3.136,0x542b22)
  B(px0,10.063,y+2.372,5.716,.093,.103,0x583328)
  B(px0,10.059,y+3.097,5.736,.097,.092,0x683e2d)
  // 贴面白灰细瓷砖，中央小牌被枝叶遮挡，只保留色块。
  streetShade(px0,9.464,width+.208,3.897,3.062)
  B(px0,9.047,3.811,width+.096,1.105,.474,0xc7c4b9,48)
  B(px0,9.036,4.279,width+.18,1.129,.083,0xe0dece,cornice)
  for(let s of duo)B(px0+s*1.78,11.072,3.704,.472,.433,.066,0xf0e7cf,bulb,.537)
  B(px0,12.515,3.914,1.034,.113,.39,0xeeebda,48)
  for(let s of duo)B(px0+.093*s,12.577,4.034,.093,.037,.129,0x696455)
 }

 // 长段窗位按开间推定，檐下入门与三列窄窗错开。西端仍留旧侧门。
 streetWall(mx,front,yMainTop-.078,mw)
 for(let j=0;j<4;j++){
  const wy=j?yBase+j*F+.86:1.027
  for(let i=0;i<10;i++){
   if(!j&&(i===2||i===9))continue
   let bx=-38.6+i*4.4
   streetBay(bx,front,wy,2.951,lit(i,j,1)*.829,!j)
  }
  if(j)for(let i=-1;i<=1;i++)porchWindow(px0+2.659*i,wy+.031,j,i)
 }
 B(-40.786,8.788,yBase+1.044,.399,.129,1.222,louverC,screenWall)
 // 西侧门和上方的窄檐退在树后。
 B(-29.8,8.797,.428,2.546,.132,2.878,0x625f50)
 B(-29.8,8.87,.446,2.418,.098,2.791,0x34433f,pane,.226)
 for(let x of [-1.197,0,1.197])B(-29.8+x,8.923,.44,.067,.112,2.806,0xb1ab97)
 B(-29.8,8.932,2.701,2.462,.101,.08,putty)
 for(let s of duo)B(-29.8+.092*s,9.006,1.223,.046,.113,.615,putty)
 streetShade(-29.8,8.691,3.619,3.835,1.197)
 walkSteps(-29.8,8.69,3.20,1)
 for(let ax of [-36.4,-18.8,-10.0,-1.2])acUnits(ax,9.028,yBase+F+.533,3,F)
 for(let [dx,j]of [[2.684,2],[1.614,3]]){
  const x=px0+dx,y=yBase+j*F-.211
  acUnits(x,9.028,y,1)
  for(let s of duo){
   B(x+.455*s,8.997,y-.046,.047,.702,.055,0x918975)
   overheadBar(x+.454*s,8.768,y-.416,x+.455*s,9.27,y-.057,.043,0x928470)
  }
  overheadBar(x+.62,9.017,y+.081,x+.79,8.798,y+.11,.047,0xb4a99e)
 }
 streetDrain(-41.39,front,yMainTop)
 streetDrain(3.451,front,yMainTop,4.321)
 southPorch()

 // 主墙与东翼之间的窄折角，贴着门挑檐的后侧。
 at(split,(front+eastFront)*.5,H,()=>{
  streetWall(0,0,yMainTop-.078,front-eastFront)
 })
 B(split+.062,-.101,yBase+F*3+.027,.216,12.959,F-.138,greyPink,63,yMainTop)


 // 东翼朝东接长。首层竖栅只在窗台以上，未将路边草坪围住。
 streetWall(ex,eastFront,yEastTop-.069,ew)
 for(let j=0;j<3;j++){
  for(let i=0;i<6;i++){
   if(!j&&(i===0||i===3))continue
   const x=split+(i+.5)*ew/6
   streetBay(x,eastFront,j?yBase+j*F+.832:1.019,2.994,lit(i,j,11)*.812,!j)
  }
 }
 // 东端拉门在第二株高树的东边，位置沿用旧估计。
 at(eastX,eastFront,0,()=>{
  B(0,.093,.418,2.954,.178,2.894,0x504d3f)
  B(0,.159,.442,2.826,.096,2.762,0x364e4e,pane,.383)
  B(0,.244,2.683,2.896,.141,.103,putty)
  for(let j=-2;j<=2;j++)B(j*.704,.231,.44,.071,.113,2.751,putty)
  for(let s of duo)B(s*.106,.31,1.285,.049,.114,.598,putty)
  streetShade(0,0,4.205,3.847,1.387)
  B(0,.525,3.665,.391,.416,.071,0xe9e5ce,bulb,.64)
  walkSteps(0,0,3.447,1)
 })
 for(let ax of [split+ew/3,split+5*ew/6])acUnits(ax,eastFront+.381,yBase+F+.563,2,F)
 streetDrain(41.52,eastFront,yEastTop)
 streetDrain(18.934,eastFront,yEastTop)

 // 机物楼反打能确认浅粉墙、蓝窗和外机。主楼最东一节收至瓦顶错台处。
 const northWinX=[-38.85,-34.10,-29.25,-24.75,-20.05,-15.55,-10.85,-6.35,-1.60,2.95,8.75,12.05]
 B(mx,-6.238,yBase+F+.022,mw-.078,.091,F*3-.091,0xd0ae9d,63,yMainTop)
 for(let j=1;j<4;j++){
  const fy=yBase+j*F,wy=fy+.94
  B(mx,-6.31,wy-.17,mw-.6,.36,.15,trimLight,cornice)
  B(mx,-6.33,wy+1.88,mw-.6,.40,.16,trimLight,cornice)
  B(mx,-6.275,fy+.06,mw-.4,.112,.684,0xd7b59e,63,wy-.15)
  B(mx,-6.27,fy-.08,mw-.2,.24,.14,trimGrey,cornice)
  for(let [i,wx] of northWinX.entries()){
   const ww=i>=10?2.278:2.294
   B(wx,-6.301,wy,ww,.212,1.86,0x3d6082,sash,lit(i,j,5))
   B(wx,-6.394,wy+1.602,ww+.136,.128,.111,0xadb4b4,cornice)
   if(i<10&&j>=2&&(2*j+i)%4===0||i===11)acUnits(wx+.316,-6.53,wy-1.036,1,F)
  }
 }
 // 北墙最东一间，矮楼留出的窄道从门边通过。
 const end=(split+5)*.5
 notchSill(end,-6.31,1.33,split-5,.36,.15,8.75,2.318)
 B(end,-6.33,3.38,split-5,.40,.16,trimLight,cornice)
 B(8.75,-6.26,yBase,2.20,.16,2.55,doorCol)
 B(8.75,-6.28,yBase+2.62,2.20,.14,.55,louverC,screenWall)
 B(12.05,-6.26,1.5,2.351,.16,1.86,winLab,sash,lit(15,0,6))
 for(let j=0;j<2;j++){
  const wy=yBase+j*F+.94
  B(-17.00,-6.26,wy,1.20,.16,1.82,winLab,sash,lit(3,j,7))
  if(!j)B(-17.00,-6.31,wy-.17,1.48,.32,.14,trimLight,cornice)
 }
 for(let px of [-41.35,5.35,10.40,14.02])B(px,-6.284,yBase,.52,.281,yMainTop-yBase,0xc49e8c,63,yMainTop)
 for(let px of [-31.6,-22.4,-13.2,-4.0])B(px,-6.28,yBase+F*2,.58,.28,F*2,0xc69e89,63,yMainTop)
 ventStack(-18.10,-6.42,1.20,yMainTop-.20,0,-1)
 ventStack(6.25,-6.42,1.20,yMainTop-.20,0,-1)
 // 西山墙回到两列窗，接南面的窄白檐。
 at(west,mz,-H,()=>{
  streetWall(0,0,yMainTop-.069,md)
  for(let j=0;j<4;j++)for(let s of duo)streetBay(s*3.52,0,j?yBase+j*F+.88:1.017,3.296,lit(s+4,j,8),!j)
  B(0,.152,yBase+1.15,1.579,.173,1.301,louverC,screenWall)
 })
 ventStack(-41.96,-4.65,1.2,yMainTop-.2,-1,0)

 // 东翼北面在窄巷后，按退入处的进深换算开间。
 for(let j=0;j<3;j++){
  const fy=yBase+j*F,wy=fy+.94
  B(ex,-8.76,wy-.17,ew-.6,.36,.15,trimLight,cornice)
  B(ex,-8.78,wy+1.88,ew-.6,.4,.16,trimLight,cornice)
  if(j>0)B(ex,-8.69,fy+.06,ew-.4,.12,.7,0xd8bfad,63,fy+.747)
  for(let i=0;i<6;i++){
   let x=split+(i+.5)*ew/6
   if(!j&&!i)B(x,-8.71,wy,2.64,.167,1.778,louverC,screenWall)
   else B(x,-8.71,wy,2.973,.16,1.855,winLab,sash,lit(i,j,12))
  }
 }
 for(let x of [split+.38,split+ew/3,split+2*ew/3,outer-.39])B(x,-8.732,yBase,.584,.288,yEastTop-yBase,0xc69f8d,63,yEastTop)
 acUnits(split+5*ew/6,-8.992,yBase+F+.568,2,F)
 ventStack(split+ew/6,-8.853,1.091,yEastTop-.17,0,-1)

 at(41.87,ez,H,()=>{
  streetWall(0,0,yEastTop-.079,ed-.058)
  for(let j=0;j<3;j++)for(let s of duo)streetBay(s*3.452,0,j?yBase+j*F+.86:1.018,3.009,lit(3+s,j,13),!j)
  B(0,.139,yBase+1.09,1.547,.186,1.202,louverC,screenWall)
  streetDrain(6.903,0,yEastTop)
 })
 // 东段向北错出的窄墙。
 for(let j=0;j<3;j++){
  let wy=yBase+j*F+.94
  B(split-.058,-7.44,wy,.14,1.25,1.76,j===0?louverC:winLab,j===0?screenWall:sash,lit(j,2,14))
  B(split-.094,-7.44,wy-.16,.26,1.55,.14,trimLight,cornice)
 }
 B(split-.09,-8.4,yBase,.261,.455,yEastTop-yBase,plasterDim,63,yEastTop)
 const annexSpecs=[
  {x0:-39.0,x1:-19.3,tag:1},
  {x0:-16.0,x1:5.0,tag:2}
 ]
 // 两处低楼的边界受树冠遮挡，沿用原占地。反打照片里低檐只到高楼的下排蓝窗以下。
 const aF=3.43,aBase=.50,aTop=aBase+aF
 for(let sp of annexSpecs){
  let ax=(sp.x0+sp.x1)*.5,aw=sp.x1-sp.x0,az=-9.545,ad=6.67,step=(aw-1.8)/5
  // 附楼主体与北挑檐（北边最远 z = -12.88 - 0.40 = -13.28，严守 |z| <= 13.428）
  B(ax,az-.05,0,aw+.20,ad+.10,aBase,plinthC,stone)
  B(ax,az-.03,aBase,aw+.08,ad+.06,.68,tileDark,fired)
  B(ax,az,1.18,aw,ad,aTop-1.18,plasterDim,stone)
  B(ax,az-.14,aTop-.14,aw+.52,ad+.28,.14,roofDark,roof)
  B(ax,az-.20,aTop,aw+.80,ad+.40,.32,trimLight,cornice)
  if(sp.tag===1){
   stepRoof(sp.x0-.40,sp.x1+.40,-13.28,-6.21,aTop+.32,.89,4,2.61,2.61,2.936,2.936,0)
  }else{
   B(ax,az-.176,aTop+.316,aw+.824,ad+.48,.194,0x97816f,roofFelt)
   for(let i=-4;i<=4;i++)B(ax+i*2.299,az-.176,aTop+.505,.096,ad+.291,.068,0xb0a08a,roof)
  }

  // 低檐下的浅墙被树篱遮住一部分。背向广场的小门位置仍为推定。
  const wy=aBase+.86
  notchSill(ax,-12.97,wy-.16,aw-.55,.32,.14,sp.x0+.9+1.5*step,2.067)
  B(ax,-12.99,wy+1.80,aw-.55,.36,.15,trimLight,cornice)
  for(let i=0;i<5;i++){
   let bx=sp.x0+.9+(i+.5)*step
   if(i===1){
    B(bx,-12.93,aBase,1.873,.171,2.35,doorCol)
    for(let s of duo)B(bx+.951*s,-13.014,aBase,.069,.056,2.346,0x534034)
    B(bx,-13.017,aBase+.013,.042,.029,2.313,0x3f3028)
    for(let s of duo)B(bx+.103*s,-13.049,aBase+.916,.036,.079,.31,0xa28b62)
    B(bx,-13.06,aBase+3.096,2.30,.52,.18,trimLight,cornice)
    B(bx,-12.973,aBase+2.377,1.868,.166,.384,louverC,screenWall)
    B(bx,-13.067,0,2.105,.478,.241,stepStone,stone)
    B(bx,-13.011,.241,2.102,.254,.201,stepStone,stone)
   }else if(i===4){
    B(bx,-12.93,wy,step*.60,.16,1.65,louverC,screenWall)
   }else{
    B(bx,-12.93,wy,step*.62,.16,1.78,0x36433f,sash,lit(i,1,15+sp.tag))
   }
  }
  // 砖柱、排风立管与外机严格对齐窗间空隙
  for(let px of [sp.x0+.34,sp.x0+.9+2*step,sp.x0+.9+3*step,sp.x1-.34]){
   brickPier(px,-12.95,aBase,aTop-aBase,.54,.26,true,false)
  }
  ventStack(sp.x0+.9+step,-13.04,1.05,aTop-.14,0,-1)
  // 附楼东西山墙 (d = 6.67)
  for(let s of duo){
   let sx=s<0?sp.x0:sp.x1
   B(sx+s*.06,az,aTop-.134,.20,ad+.08,.13,trimGrey,cornice)
   B(sx+s*.07,-12.60,aBase,.26,.48,aTop-aBase,brickCol,fired)
   B(sx+s*.05,az,wy,.16,3.20,1.75,s>0?louverC:winLab,s>0?screenWall:sash,lit(0,sp.tag,18))
   B(sx+s*.10,az,wy-.16,.30,3.55,.14,trimLight,cornice)
  }
 }
}

function northParkedHatchback(x,z,a,c){
 at(x,z,a,()=>{
  cover(0,0,1.973,4.484)
  B(0,0,.304,1.946,4.438,.718,c)
  B(0,-.185,1.014,1.825,2.881,.324,0x3c4c56,8)
  B(0,-.242,1.329,1.77,2.349,.211,0x495d6a,8)
  B(0,-.245,1.532,1.747,2.353,.133,c,cornice)
  for(let s of duo){
   B(.913*s,-.374,.972,.084,.154,.584,c)
   B(.703*s,2.213,.667,.408,.122,.235,0xeee1b8)
   B(.733*s,-2.221,.658,.418,.114,.247,0xae372d)
   B(0,s*2.24,.391,.548,.072,.176,0x36537a)
   for(let j of duo){
    B(.874*s,j*1.336,.012,.316,.663,.676,0x33373b)
    B(1.025*s,j*1.336,.15,.065,.383,.386,0xa1a29e)
   }
  }
 })
}

// 机物楼南面有一片水泥空场，台阶西边的树池带转角，东边的墙下排着自行车。
// 高树隔着东西向小路挡住了对楼。窗外的一对球灯可从座谈会照片辨认。
function northMachinePlaza(){
 const saved=seed
 seed=98117
 reserve(572.693,-878.657,57.552,9.156)
 reserve(569.147,-868.413,102.263,5.159)
 reserve(574.283,-878.411,105.853,7.069)
 // 西到路口，东到附房，粼灰地坪上沿墙留窄停车带。
 rect(574.704,-878.767,100.263,4.848,'#958f85',0,.771)
 rect(556.039,-881.414,16.045,3.017,'#a7a097',0,.312)
 rect(597.691,-881.394,32.774,3.084,'#a29d94',0,.387)
 rect(572.109,-868.379,96.416,4.366,'#7d8f53',0,.661)
 rect(570.244,-866.021,73.141,1.658,'#777c65',0,.171)
 for(let x of [531.097,536.773,542.449,548.125,591.779,597.455,603.131])rect(x,-878.951,.127,2.482,'#cbc5b3')
 northParkedHatchback(539.611,-878.792,H,0xe4e4d9)
 northParkedHatchback(600.293,-878.754,-H,0x455159)
 rect(568.481,-879.445,22.971,7.697,'#aca79c',0,.425)
 rect(577.45,-880.973,12.052,3.957,'#b8b0a2',0,.276)
 rect(565.688,-875.819,12.347,4.785,'#ada69a',0,.286)
 for(let i=-2;i<=2;i++)rect(567.772+4.041*i,-879.699,.074,6.989,'#928f85')
 rect(568.662,-878.546,22.179,.081,'#96988d')
 // 地漏和齐地窨井盖。
 for(let j of [-1,1]){
  const x=565.618+j*6.076,z=-877.881
  B(x,z,.009,.826,.756,.032,0x8a867c)
  B(x,z,.04,.671,.625,.022,0xb2ada2)
  for(let i of duo)B(x+i*.207,z,.061,.085,.104,.012,0x54585b)
 }
 B(558.278,-878.771,.015,.471,1.297,.04,0x555852)
 for(let j=-3;j<=3;j++)B(558.278,-878.771+.172*j,.056,.469,.064,.015,0x9c9b8e)
 // 现有道路边留一条种植带，西侧紧邻门前硬地。
 rect(553.038,-879.176,8.197,4.956,'#879661',0,.527)
 B(552.897,-881.699,.018,7.92,.164,.156,0xbdb9ae,stone)
 B(552.718,-876.729,.018,7.55,.164,.156,0xbdb9ae,stone)
 B(557.096,-879.521,.022,.174,4.294,.167,0xbebaae,stone)
 for(let i=0;i<3;i++){
  const a=H*(i+.5)/3
  B(556.475+.622*cos(a),-877.352+.622*sin(a),.019,.173,.351,.168,0xbdb9ad,stone,0,a)
 }
 for(let j=0;j<5;j++)parkedCycle(570.478+.979*j,-881.019+.085*sin(j*3.2),1.179+.078*j,[0x36413f,0x4b5f70,0x303d48,0x806542,0x2d4645][j])
 for(let [i,x] of [582.158,583.316,584.396].entries())parkedCycle(x,-879.664,1.726-.118*i,[0xd0d5ce,0x465060,0x54697b][i],true)
 // 沿街的白灯立在枝叶下面。
 for(let [x,z] of [[577.234,-879.021],[559.381,-868.639]]){
  B(x,z,0,.326,.328,.663,0x443f3a)
  B(x,z,.661,.134,.126,3.214,0x342e27)
  for(let s of duo){
   overheadBar(x,z,3.274,x+s*.552,z,3.659,.109,0x342e27)
   B(x+s*.564,z,3.586,.243,.247,.147,0x463f34)
   for(let i=0;i<3;i++)B(x+s*.564,z,3.716+i*.151,i===1?.516:.388,i===1?.516:.388,.159,0xfff3d1,bulb,.717)
  }
  lamps.push([x,3.921,z])
 }
 // 门前反打里，贴树池的一株白脚细树、南面树列的分杈和叶间空隙都很清晰。
 // 树冠由主枝挂住，分叉高度错开，让对面的矮檐和蓝窗从中间露出。
 function labPlaneTree(x,z,h,t,near=false){
  const k=x*.79+z*.13,width=(near?.327:.382)+.052*sin(k)
  const bark=near?0x544634:0x4d402f,reach=h*(near?.157:.207),lean=.264*sin(x)
  const shift=near?.393:.132,split=3.349+.472*sin(k*2.544)+(near?0:.319)
  treeCount++
  const growth=crownRoot(x,z,reach,t)
  busy.push([x,z,reach*.772])
  soft(x,z,width*2.46,width*2.387,0,1.048)
  function leaves(u,v,y,r,s,q){
   const a=cos(q)*r,b=sin(q)*r
   const first=boxes.length
   B(u,v,y-.197*r,1.47*r,1.274*r,.558*r,0xbac699,56,s)
   B(u+.161*a,v-.228*b,y+.233*r,1.261*r,1.199*r,.486*r,0xd4dfb4,56,s+.019)
   B(u-.379*a,v+.284*b,y+.592*r,.939*r,.857*r,.385*r,0xe6ead0,56,s+.074)
   for(let j=0;j<4;j++){
    const angle=q+j*1.611,sc=sin(angle*2.017+k)
    const dx=.707*r*sin(angle),dz=.643*r*cos(angle),yy=y+r*(.197+.304*sc)
    B(u+dx,v+dz,yy,.684*r,.761*r,.434*r,j%2?0xc6d2ac:0xe4edca,56,s+.11*sc)
    B(u+dx*1.33,v+dz*1.18,yy-r*.181,.462*r,.439*r,.337*r,0xc4cfaa,56,s-.142*sc)
   }
   twigFork(u,v,y,q,r*.772,.061,true)
   crownTips(growth,first,[u,v,y])
  }
  at(x,z,0,()=>{
   const base=near?0xdcdacf:0x61513f
   B(0,0,.008,width+.046,width+.034,.323,base)
   B(0,0,.317,width+.017,width+.013,.902,base)
   overheadBar(0,0,1.166,lean,shift,split,width,bark)
   const head=[lean*.76,shift+.28,split+.866]
   overheadBar(lean,shift,split-.147,...head,width*.72,bark)
   for(let j=0;j<5;j++){
    const angle=k+j*2.407,f=sin(angle*.881+j*.296),dx=cos(angle),dz=sin(angle)
    const start=j<2?[lean,shift,split-.085]:head
    const mid=[lean+dx*reach*.498,shift+dz*reach*.445,split+h*(.143+.131*j/5)]
    const tip=[lean+dx*reach*(.847+.097*f),shift+dz*reach*(.786+.128*f),h*(.561+.069*j+.043*f)]
    const r=reach*(.564+.113*f)
    overheadBar(...start,...mid,width*(.606-.043*j),bark)
    overheadBar(...mid,...tip,width*.319,bark)
    const spur=[tip[0]-.524*r*dz,tip[1]+.544*r*dx,tip[2]+r*.638]
    const filled=j<2||f>.17
    if(filled)overheadBar(...mid,...spur,width*.215,0x5a4d3a)
    else winterBar(...mid,...spur,width*.215,0x5a4d3a)
    leaves(...tip,r,t+.046*f,angle)
    if(filled)leaves(...spur,r*.641,t+.087,angle+.91)
   }
   // 反打里叶丛在最低的蓝窗和矮屋檐之间，下枝错开，保持沿树带的窄路通透。
   if(!near)for(let side of duo){
    const angle=(side<0?PI:0)+.582*cos(k*2.451+side)
    const end=[reach*.977*cos(angle),shift+reach*.727*sin(angle),4.926+.448*sin(k+.127)]
    const fork=[end[0]*.478,shift+.367*end[1],split+.636]
    overheadBar(lean,shift,split-.202,...fork,width*.433,bark)
    overheadBar(...fork,...end,width*.282,bark)
    leaves(...end,reach*(.53+.09*sin(k*1.868+side)),t-.063,angle)
    const twig=[end[0]*.882,end[1]+.856*cos(k*1.574),end[2]-.275]
    overheadBar(...fork,...twig,width*.15,bark)
    leaves(...twig,reach*.292,t-.025,angle+.85)
   }
   const top=[lean-.201*sin(k),shift-.18,h*.858]
   overheadBar(...head,...top,width*.482,bark)
   leaves(...top,reach*.808,t+.068,k)
  })
 }
 function hedgeTuft(x,z,w,t){
  soft(x,z,w*.887,w*.953,0,.878)
  for(let j=-1;j<=1;j++){
   let u=x+j*w*.291,c=t+.033*j,v=z+.193*cos(u*3.037),h=w*(.555+.133*sin(x+2*j))
   B(u,v,.036,w*.446,w*.592,h,0x8f9f70,56,c)
   B(u+.081,v+.112,h*.741,w*.374,w*.451,h*.562,0xb3c693,56,c+.04)
   B(u-.21,v-.016,h*1.242,w*.236,w*.244,h*.366,0xc3d1a2,56,c+.13)
   B(u-.186,v-.338,h*.297,w*.352,w*.414,h*.728,0xa7b88b,56,c+.074)
  }
 }
 for(let [x,z,h,c] of [[549.625,-879.145,9.963,.342],[555.171,-878.726,11.743,.222],[558.189,-882.044,9.968,.167],[578.805,-878.936,10.746,.301],[588.981,-878.959,10.269,.435],[596.767,-879.514,9.891,.284]]){
  labPlaneTree(x,z,h,c,true)
 }
 // 弧角树池中的黄护架与散草，位置取靠近树根的一侧，临时演练器材不常驻。
 rect(554.826,-878.534,3.899,2.868,'#98876a',0,.477)
 at(556.441,-877.629,-.15,()=>{
  const yellow=0xb79d46
  for(let k=0;k<8;k++){
   const a=PI*k/4,b=a+PI/4
   overheadBar(.344*cos(a),.344*sin(a),.052,.234*cos(a),.234*sin(a),.864,.027,yellow)
   for(let [r,y]of [[.32,.251],[.291,.523],[.239,.845]])
    overheadBar(r*cos(a),r*sin(a),y,r*cos(b),r*sin(b),y,.027,yellow)
  }
 })
 for(let j=1;j<28;j++){
  const u=552.161+4.524*(.5+.499*cos(j*2.293)),v=-878.543+1.291*sin(j*1.973)
  B(u,v,.023,.197,.258,.123+.069*cos(j*.772),0x99a66e,56,.178+j%5*.084)
  B(u+.126,v-.089,.022,.141,.197,.104+.039*sin(j*.66),0xc9c88b,56,.37)
 }
 for(let k=0;k<4;k++)B(553.599,-878.692+.212*k,.011,k===0||k===3?.753:1.023,.222,.052,0xa3917f,stone)
 // 行道树沿机物楼前广场排开。实验楼之间的几条窄路留空。
 for(let x of [539.27,554.398,562.661])rect(x,-867.455,2.641,6.798,'#a9a498',0,.061)
 for(let [j,x] of [524.941,531.118,537.053,544.50,550.192,556.669,560.962,570.173,576.331,582.558,588.671,594.022,599.419,605.218,611.813,618.317,623.681].entries()){
  const z=-868.769+.318*sin(1.86*j),h=10.813+.622*(j%4),t=.223+.099*(j%4)
  if(j>2&&j<12)labPlaneTree(x,z,h+(j===6||j===7?1.028:.376),t)
  else tree(x,z,h+.881,t,{trunk:.56,crown:.887})
  if(j>5&&j<12){
   for(let k=j===9?1:0;k<(j===6?1:2);k++)hedgeTuft(x-.921+k*2.367,z+2.349,2.53+.296*(k+j%2),k?.219:.371)
  }else if(j%3!==1&&j!==2)bush(x+1.994,z+1.747,2.324,j%2?0x568046:0x6c8954)
 }
 // 两端路口的树带转向南北，保留墙边人行通道。
 for(let x of [525.563,624.239])for(let z of [-901.618,-894.147,-886.796,-860.625,-852.672,-844.526]){
  if(x>610&&z<-874)continue
  tree(x,z,11.336+.363*cos(.82*z+x),.252+.077*cos(z),{trunk:.668,crown:.91})
 }
 seed=saved
}

// 校图里 13 和 14 位于第六食堂东侧。2017 年全景能从丝绸实验楼前看到教育超市朝北的三间门面。
// 超市和快递的分界、转到南面的后门与柜子按屋面估计。
function northShops(parcel){
 const w=parcel?14.429:8.864,d=parcel?12.319:9.648,y=parcel?4.849:4.702
 const edge=parcel?0x99948c:0xaeaa9d,front=parcel?0xaf7359:0xdac7a5
 cover(0,0,w,d)
 B(0,0,.014,w,d,y-.014,front,parcel?fired:stone)
 B(0,0,.016,w+.082,d+.093,.374,0x91897f,stone)
 northFlatTop(w-.191,d,y,parcel?0x4c4a4c:0x545052,edge)
 // 两片屋顶的高度和排水缝向不同。
 if(parcel){
  B(.465,.162,y+.302,10.862,10.846,.109,0x454447,roofFelt)
  for(let s of duo)B(5.615*s+.465,-.113,y+.302,.098,11.444,.124,0x737273,roof)
  B(-6.112,-2.448,y+.299,.787,1.348,.51,0x9d9a93,condenser)
  B(-6.112,-.798,y+.299,.787,1.348,.51,0xbcb7aa,condenser)
 }else{
  // 两处檐口接缝内的雨水管。
  B(4.534,4.411,.124,.229,.208,4.831,0x87837d)
  B(4.543,4.543,.152,.174,.149,4.76,0xaca99e)
  for(let z of [-2.839,2.844])B(0,z,y+.296,w-.651,.111,.067,0x817f7b,roof)
  B(-2.783,-1.202,y+.299,1.194,2.387,.239,0x686667,roof)
  at(6.464,-16.1,PI,northMarketStrip)
  at(0,d*.5,0,northMarketRear)
  return
 }
 const frame=0xb1b6ae,post=0x565d5c,t=0x31566d,door=-1.874,glass=0x334958
 at(0,d*.5,0,()=>{
  const span=8.96
  B(door,.048,.154,span,.222,3.322,post)
  B(door,.156,.249,span-.149,.109,3.082,glass,pane,.413)
  B(door,.243,2.788,span+.01,.112,.095,frame)
  B(door,.244,.105,span+.261,.482,.128,0x99978f,stone)
  B(door,.544,.015,span+.463,.826,.163,0xb6b1a6,stone)
  for(let s of duo){
   B(door+s*1.189,.229,.189,.108,.144,3.246,frame)
   B(door+s*.173,.336,.997,.077,.147,.825,milk)
   B(door+s*.599,.264,1.36,1.121,.066,.119,t)
   B(door+s*(span*.25+.569),.239,2.791,.071,.109,.572,frame)
   B(door+s*span*.5,.196,.051,.178,.299,3.49,edge,stone)
  }
  B(door,.242,.187,.091,.122,2.623,frame)
  B(door,.948,3.487,span+.591,1.962,.183,0xbebdb4,cornice)
  B(door,1.899,3.586,span+.655,.113,.147,0xe4dfd4,cornice)
  B(door,.343,3.691,span+.47,.749,.914,t)
  B(door,.437,4.601,span+.527,.883,.083,0x777268,roof)
  lettering(door,.759,4.145,'苏州大学快递服务中心',7.449,.657,0xfff6d8,false,true)
  for(let s of duo)B(door+s*2.281,1.327,3.408,1.386,.127,.082,0xffebc4,bulb,.61)
  // 寄存格与右侧货位，靠边收拢，给中间的双扇门留足空间。
  for(let s of duo){
   const cx=door+s*2.836
   B(cx,.244,.432,2.771,.113,1.985,0x555f65)
   for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){
    let col=(i+j)%4===0?0x718795:0xa4aba8
    B(cx+.536*i,.301,.488+j*.473,.482,.123,.413,col)
    B(cx+.536*i+.116,.378,.627+j*.473,.111,.044,.053,0x455151)
   }
  }
  B(4.922,.104,.069,3.347,.233,3.05,0x5d676a,screenWall)
  B(4.922,.143,3.052,3.567,.345,.362,0x7d776e,cornice)
  for(let i=0;i<5;i++){
   const x=4.204+i%3*.779,h=i<3?.038:.599
   B(x,.726,h,.722,.663,.55,i%2?0xb38e64:0xcaa573)
   B(x,.729,h+.001,.111,.684,.561,0xe0ca9d)
   B(x-.193,1.071,h+.239,.151,.026,.123,0xf5e8cb)
  }
 })
 B(6.733,-d*.5-.115,.282,.153,.171,y-.288,0xb5aca0)
 for(let z of [1.273,4.126])B(w*.5+.081,z,1.628,.179,1.741,1.739,0x43535b,sash,.267)
 at(12.557,-2.836,0,()=>{
  cover(0,0,5.692,5.253)
  B(0,0,.014,5.692,5.253,3.633,0xbcae98,stone)
  B(0,0,.015,5.778,5.334,.392,0x867e73,stone)
  B(-1.363,2.667,.052,1.512,.173,2.638,0x696d67,screenWall)
  B(1.053,2.665,1.179,1.976,.165,1.458,0x46555b,sash,.006)
  northFlatTop(5.692,5.253,3.631,0x5b564f,0xa8a498)
 })
 // 东北角白檐下一条窄廊通向北面。棚柱靠墙，不封闭两房之间。
 const x=11.357,z=-5.681
 for(let u of [7.514,10.016,13.111,15.318]){
  B(u,z-.617,.027,.157,.157,4.382,0x77756f)
  B(u,z,4.301,.168,2.249,.146,0x6f6960)
 }
 B(x,z,4.437,8.704,2.367,.166,0xdadbd3,roof)
 B(x,z-1.168,4.353,8.74,.121,.212,0xeee9df,cornice)
 for(let i=0;i<=5;i++)B(x+1.612*(i-2.5),z,4.594,.092,2.38,.047,0xc2c6c0)
}

// 南侧短棚的轮廓由屋顶定，棚下后场门窗只作示意，招牌和正门保留在北面。
function northMarketRear(){
 const canopy=0xbebdb4,steel=0x666a66
 B(0,.948,3.487,8.235,1.962,.183,canopy,cornice)
 B(0,1.899,3.586,8.299,.113,.147,0xd6cec1,cornice)
 B(0,.059,3.367,8.217,.237,.163,steel)
 for(let s of duo){
  B(3.722*s,1.603,.022,.116,.116,3.489,steel)
  B(3.722*s,1.603,.017,.251,.256,.34,0x827d77,stone)
  B(2.492*s,.083,1.534,1.879,.196,1.252,0x424f57,sash,.23)
  B(2.492*s,.109,1.445,2.013,.281,.089,0x99978f,stone)
  B(s*.545,.099,.101,1.064,.223,2.681,0x737a7a,screenWall)
  B(s*.089,.271,1.058,.049,.135,.215,0xbab8ab)
  B(s*2.495,.987,3.349,1.307,.108,.138,0xded8be)
 }
 B(0,.148,2.789,2.337,.328,.263,steel)
 B(0,.261,.015,2.429,.634,.086,0x99958c,stone)
}

// 三开间只有中间一扇落地门。早期店招和金字照全景，西边的第二行被车和反光挡住。
function northMarketFront(){
 const tile=0xdec9a5,pale=0xf2dfbb,soffit=0x9c8b70,frame=0x332f2b,mesh=0x2f3130
 const glass=0x25343a,metal=0xb1b6ad,silver=0xd4d8d2,stain=0x7f827f,gilt=0xfad47c
 const pitch=2.803,bay=2.372
 // 四根石柱的外角比玻璃稍深。两边的橱窗下边各留一道抛光的石台。
 for(let i of [-1.5,-.5,.5,1.5]){
  const u=pitch*i
  B(u,.216,.028,.431,.483,3.245,tile,stone)
  B(u,.461,.028,.356,.046,3.245,pale,stone)
  B(u,.238,.023,.444,.513,.18,0x746752,stone)
  B(u,.252,3.134,.465,.537,.123,soffit)
 }
 for(let side of duo){
  const u=side*pitch
  B(u,.159,.052,bay,.336,.594,tile,stone)
  B(u,.224,.611,bay+.024,.493,.089,0x51443d)
  B(u,.09,.694,bay+.026,.209,2.51,frame)
  B(u,.182,.758,bay-.109,.108,2.347,side<0?glass:0x29383c,pane,side<0?.412:.183)
  B(u,.232,2.783,bay-.114,.067,.279,0x37444a,pane,.34)
  B(u,.266,2.727,bay-.059,.091,.057,frame)
  B(u,.267,.724,bay-.058,.092,.06,0x756856)
  for(let k of duo)B(u+k*(bay*.5-.029),.298,.702,.058,.254,2.458,frame)
  lettering(u,.279,2.042,side<0?'营造舒心购物环境':'提高生活质量',side<0?2.112:1.867,.241,gilt)
  if(side<0)lettering(u,.279,1.591,'服务苏大莘莘学子',2.104,.243,gilt)
 }
 // 门洞内的黑框双扇、银色竖拉手、右边柱上的读卡器。
 B(0,.126,.018,2.445,.291,2.683,frame)
 B(0,.277,.055,2.259,.036,2.52,0x38403e,34)
 for(let k of duo){
  B(k*.549,.293,.199,1.031,.044,2.308,k<0?0x2f3533:0x374541,34)
  B(k*1.14,.307,.088,.064,.113,2.527,metal)
  B(k*.031,.314,.086,.049,.101,2.583,mesh)
  B(k*.533,.318,.102,1.116,.083,.118,0x665648)
  for(let y of [.762,1.684])B(k*.137,.389,y,.061,.181,.057,stain)
  B(k*.137,.477,.718,.062,.051,1.075,silver)
  B(k*.131,.484,.776,.027,.056,.942,0xf3fbf9)
 }
 // 反光不掩住玻璃门框。灯箱下的两条短高光入夜仍可见。
 for(let k of duo)B(.543*k,.337,2.453,.713,.039,.037,0xb8b695,34)
 B(0,.28,.013,2.464,.841,.086,0x989388,stone)
 B(0,.759,.011,2.608,.262,.052,0xbab5a8,stone)
 B(0,1.254,.013,1.956,.666,.029,0x6a4b3e)
 B(1.415,.493,1.264,.236,.128,.386,0x454547)
 B(1.414,.565,1.481,.179,.033,.117,0x7fbcbd,bulb,.32)
 B(1.416,.561,1.296,.162,.028,.115,0x282d31)
 // 灯箱下方为红色点阵屏。原片无法读清滚动内容，保留短的像素块。
 B(0,.275,2.637,2.391,.362,.548,0x1f1b1b)
 B(0,.451,2.714,2.293,.042,.39,0x401b1a)
 for(let i=0;i<9;i++)for(let j=0;j<3;j++){
  const q=(i*17+j*13)%7
  B((i-4)*.232+.022*(q%3-1),.482,2.777+j*.107,.069+.031*(q%4),.021,j===1?.059:.041,0xf95c45,34)
 }
 // 东柱边靠墙的白瓷立盆，内缘下凹，龙头先折起再向外。
 at(-4.08,1.013,0,()=>{
  soft(0,0,.812,.633,0,.847)
  const china=0xf0efe5
  B(0,0,.008,.349,.32,.089,0xe6e2d8)
  B(0,.009,.094,.225,.264,.604,china)
  B(0,0,.633,.345,.301,.159,0xe4e1d6)
  B(0,-.136,.718,.539,.518,.126,china)
  B(0,-.07,.801,.636,.455,.082,china)
  B(0,-.063,.88,.498,.348,.03,0xa9b6b3)
  for(let k of duo){
   B(.282*k,-.069,.857,.091,.451,.118,china)
   B(.261*k,.149,.86,.093,.091,.105,china,0,k*.473)
  }
  B(0,.167,.862,.487,.083,.116,china)
  B(0,-.353,.817,.656,.208,.173,china)
  B(0,-.292,.979,.077,.068,.236,0x8e9088)
  B(0,-.225,1.168,.082,.232,.057,silver)
  B(0,-.119,1.129,.077,.056,.061,stain)
  B(.054,-.277,1.22,.178,.04,.022,silver)
 })
 northMarketSign()
}

// 教育超市老灯箱，淡蓝上色、下缘为一条绿色草板。倾斜大字用现有字库的四格。
function northMarketSign(){
 const roofC=0x6e8088,blue=0x234f82,scarlet=0x9a2c2e,face=.713,lit=34
 B(0,.277,3.196,8.846,.796,1.487,roofC)
 B(0,.684,3.25,8.758,.044,1.364,0xaad7e4,lit)
 B(0,.69,4.29,8.753,.045,.32,0x9bcde1,lit)
 B(0,.692,3.249,8.753,.045,.231,0x91b661,lit)
 B(0,.697,3.246,8.753,.046,.134,0x709838,lit)
 B(0,.345,4.683,8.851,.828,.069,0x8b9d9b,cornice)
 for(let i=0;i<23;i++){
  let w=.084+.012*(i%4),u=i*.365-4.102
  B(u,.715,3.363,w,.017,.055+.021*((i*13)%5),i%2?0x8fb742:0xb6cb5c,lit)
 }
 // 六边形蓝框的两端收进一角，中间是浅红色的箭头。
 const ux=-3.721,uy=3.971
 for(let j=-4;j<=4;j++){
  let half=j>0?.402-.041*j:.402+.041*j
  B(ux,face+.024,uy+j*.091-.043,half*2,.046,.094,blue)
  if(abs(j)<4)B(ux,face+.053,uy+j*.091-.042,half*2-.205,.047,.096,0xe8eeee,lit)
 }
 for(let j=-2;j<=2;j++){
  const w=.334-.084*abs(j)
  B(ux+.122-w*.233,face+.084,uy+j*.073-.037,w,.039,.076,0xdf8374,lit)
 }
 lettering(-2.612,face+.04,4.038,'江苏省',1.139,.366,scarlet)
 lettering(3.227,face+.04,4.159,'苏州大学',1.311,.33,scarlet)
 lettering(3.227,face+.04,3.798,'北区连锁店',1.464,.289,scarlet)
 lettering(.008,face+.052,3.568,'JIANGSU SCHOOL SUPPLY SUPERMARKET',5.156,.198,scarlet)
 let i=0
 for(let ch of '教育超市'){
  let id='northMarket/'+ch
  if(!glyphTable.has(id)){
   let k=glyphTable.size
   if(k>=glyphLimit||!glyphCanvas)break
   const g=glyphCanvas.getContext('2d')
   g.save()
   g.translate(k%32*64+32,floor(k/32)*64+32)
   g.transform(1,0,-.134,1,0,0)
   g.font='bold 54px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif'
   g.textAlign='center'
   g.textBaseline='alphabetic'
   g.fillStyle='#fff'
   const m=g.measureText(ch)
   g.fillText(ch,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,53)
   g.restore()
   glyphTable.set(id,k)
   uni.tLetters.value.needsUpdate=true
  }
  B(.151+(i++-1.5)*1.039,face+.061,3.639,1.039,.04,.984,scarlet,16,glyphTable.get(id))
 }
}

// 食堂北檐向东延伸的一排店面，临街面齐平。从西往东依次是窄暗铺、三跨红招、白招、超市和营业厅。
function northMarketStrip(){
 const dark=0x343330,cream=0xded1b4,alu=0xaeb2a7,black=0x262f2f
 const edge=0x9b9486,roofH=4.836,h=4.818
 // 西段贴着食堂下层窗线，东段在原有深色屋顶和沿街檐口之间补足进深。
 function shape(u,v,w,d){
  cover(u,v,w,d)
  B(u,v,.011,w,d,h,0xcdbb9c,stone)
  B(u,v,.018,w+.009,d,.234,0x948d7b,stone)
  B(u,v,roofH-.01,w,d,.137,0x545050,roofFelt)
 }
 shape(15.494,-.797,9.212,1.594)
 shape(-.015,-4.081,21.806,8.162)
 shape(6.462,-9.731,8.862,3.141)
 B(4.592,.09,roofH-.056,31.064,.518,.244,edge,cornice)
 B(4.592,.066,roofH+.187,31.084,.514,.081,0xa7a494,roof)
 B(20.022,-.716,roofH,.178,1.722,.209,edge,cornice)
 B(-10.85,-3.972,roofH,.165,8.318,.203,edge,cornice)
 B(10.803,-4.786,roofH,.166,6.731,.173,edge,roof)
 for(let x of [-6.379,-4.435,4.433,9.044,17.737]){
  const d=x>10?1.53:7.76
  B(x,-d*.5-.137,roofH+.119,.092,d,.083,0x756d65,roof)
 }
 function storefront(u,w,swing=false,print=false){
  const frame=swing?0x969891:0x454440
  B(u,.094,.137,w,.199,3.198,black)
  B(u,.191,2.738,w-.118,.118,.504,0x31464a,pane,.329)
  B(u,.229,2.665,w,.089,.085,frame)
  B(u,.227,.147,w,.122,.139,0x858177)
  for(let s of duo){
   const q=u+s*w*.472
   B(q,.223,.147,.074,.132,3.192,frame)
  }
  if(swing){
   for(let s of duo){
    B(u+s*w*.233,.217,.274,w*.442,.052,2.377,print?0x384749:0x383e3b,pane,.348)
    B(u+s*.029,.232,.208,.046,.116,2.448,frame)
    for(let y of [1.07,1.665])B(u+s*.121,.344,y,.048,.174,.051,alu)
    B(u+.123*s,.432,.989,.055,.052,.824,0xd7d7c9)
    B(u+s*w*.23,.27,.245,w*.442,.071,.138,frame)
   }
   B(u,.376,.127,w,.491,.062,0xb0aba0,stone)
  }else{
   B(u,.208,.178,w-.173,.103,.581,cream,stone)
   B(u,.283,.728,w-.132,.258,.066,dark)
   B(u,.202,.797,w-.166,.071,1.869,print?0x30454e:0x2f3a3a,pane,.374)
  }
 }
 function top(u,w,c,t){
  B(u,.28,3.332,w,.75,1.447,c,34)
  B(u,.321,3.279,w,.821,.089,t,cornice)
  B(u,.289,4.749,w,.827,.082,0xa6a091,cornice)
 }
 // 超市西边的白牌和红色图形，字样在老图里看不真切。
 top(6.752,4.64,0xe4e0d2,0xdcd2bb)
 storefront(5.281,1.694,true)
 storefront(7.604,2.939)
 B(8.964,.211,.122,.195,.494,3.172,cream,stone)
 B(6.145,.213,.122,.136,.432,3.188,0xbab494)
 for(let i=-3;i<=3;i++)B(5.307,.704,3.983+i*.108,.854-.045*i*i,.058,.111,0xb44739)
 for(let j=0;j<3;j++)B(5.086+j*.187,.743,3.855+j*.043,.103,.047,.349-j*.057,0xf6e6ca)
 // 绘出杯沿和把手，隐去无法确认的商标名。
 for(let j=0;j<4;j++){
  const w=.654+.058*j
  B(7.012,.731,3.826+j*.076,w,.057,.081,0x8d533b)
 }
 B(7.021,.729,3.78,.674,.072,.051,0x89513c)
 B(7.523,.729,4.048,.222,.069,.047,0xa46547)
 B(7.534,.73,3.917,.181,.067,.044,0xa46547)
 B(7.626,.73,3.951,.049,.064,.137,0xa46547)
 for(let u of [6.81,7.005,7.207]){
  overheadBar(u,.714,4.189,u+.077,.714,4.296,.034,0x915734)
  overheadBar(u+.075,.714,4.296,u-.006,.714,4.413,.033,0x975c38)
 }
 B(7.171,.708,3.703,2.345,.064,.058,0xb49472)
 // 西边第三跨是蓝色卷帘，另两跨为玻璃门。只保留旧照片中清晰可读的历史店招。
 top(13.414,8.684,0x993d2f,0xbd7b65)
 lettering(13.417,.697,4.034,'金陵美食坊',6.128,.909,0xf4e6c8)
 for(let j=0;j<=3;j++)B(9.198+j*2.807,.257,.119,.25,.571,3.211,cream,stone)
 for(let u of [10.597,13.426])storefront(u,2.583,true)
 B(16.235,.162,.156,2.596,.31,3.035,0x527795)
 B(16.237,.266,3.016,2.754,.596,.312,0x496685,cornice)
 for(let i=0;i<21;i++)B(16.237,.329,.209+i*.136,2.506,.052,.025,0x3e627d)
 B(16.239,.346,.152,2.533,.121,.089,0x3a4144)
 top(18.928,2.344,0x493f35,0x777164)
 storefront(18.932,2.287,true)
 B(19.971,.22,.134,.257,.577,3.163,edge,stone)
 // 教育超市东端，配电箱后还有一截窄橱窗。白底红标与橙色短牌共用长灯箱的下缘。
 top(-5.422,1.98,0xc5d5d9,0xb3b8ae)
 storefront(-5.42,1.911)
 B(-5.406,.699,3.343,1.926,.064,.163,0x729645)
 top(-8.665,4.506,0xf0ede3,0xc4bba8)
 B(-9.919,.676,3.408,1.879,.055,1.295,0xdc5a2a,34)
 lettering(-9.944,.748,4.012,'4G+',1.551,.577,milk)
 // 只取白牌上的红色轮廓，避免将不同年份的店铺当成今天的入驻信息。
 for(let j of [-1,1])for(let k of [-1,1]){
  const x=-7.701+.188*j,y=4.072+.126*k
  overheadBar(x-.184,.721,y,x,.721,y+.127,.079,0xba3629)
  overheadBar(x,.721,y+.127,x+.184,.721,y,.079,0xba3629)
  overheadBar(x+.184,.721,y,x,.721,y-.131,.079,0xba3629)
  overheadBar(x,.721,y-.131,x-.184,.721,y,.079,0xba3629)
 }
 for(let k of duo)overheadBar(-7.91,.721,4.096+.128*k,-7.488,.721,4.079-.131*k,.065,0xba3629)
 storefront(-7.863,2.802,true,true)
 storefront(-10.153,1.553,false,true)
 for(let u of [-10.834,-9.327,-6.438])B(u,.194,.136,.171,.491,3.146,edge)
 at(0,0,0,northMarketFront,.126)
 at(0,0,0,northMarketCabinet,.126)
}

function northMarketCabinet(){
 const edge=0x8f8679
 at(-5.396,.899,-.083,()=>{
  B(0,0,.008,1.033,.631,.217,0x8a8a7b,stone)
  B(0,0,.216,.937,.593,1.629,0x8e9491)
  B(0,0,1.847,1.018,.664,.077,0xc1c1b4)
  B(0,.302,.284,.831,.053,1.457,0xa8aaa4)
  B(.298,.342,.942,.039,.061,.171,0x4d5151)
  B(0,.33,1.403,.221,.044,.146,0xe8bd74)
  for(let i=0;i<5;i++)B(0,.329,.44+.067*i,.528,.035,.033,0x5a625e)
 })
 at(-6.379,1.237,.247,()=>{
  B(0,0,.015,.614,.572,.113,0x827970)
  B(0,0,.102,.532,.131,1.749,0xe5e3d2)
  B(0,.073,.169,.471,.054,1.621,0xb53e32)
  lettering(0,.137,.995,'复印',.857,.395,milk,true)
  overheadBar(0,-.27,.113,0,0,1.766,.084,edge)
 })
}

// 贴街的灰褐色直梯由东向西抬高，尽头平台往南折回食堂。
function northShopStair(){
 const n=25,d=.281,w=1.687,x0=573.492,z=-829.181,col=0xd8d8ce
 const y0=.127,h=.169,top=y0+n*h,xt=x0-n*d-.806
 for(let j=0;j<n;j++){
  const x=x0-(j+.5)*d,y=y0+(j+1)*h
  B(x,z,max(.013,y-.54),d+.003,w,min(.54,y-.013),j%2?0x998d7a:0x938571,stone)
  B(x+d*.422,z,y-.033,.057,w+.008,.033,0xbdb29f)
 }
 B(xt,z,top-.271,1.629,w,.274,0xac9c87,stone)
 B(xt,-826.772,top-.279,1.689,3.212,.279,0xada18d,stone)
 for(let s of duo){
  const p=z+s*.786
  const y=y0+h*.5
  overheadBar(x0-.086,p,y-.268,xt+.758,p,top-.361,.177,0x8a8479)
  overheadBar(x0-.086,p,y+1.01,xt+.758,p,top+1.008,.069,col)
  overheadBar(x0-.086,p,y+.544,xt+.758,p,top+.542,.049,col)
  for(let j=0;j<=n;j++){
   const x=x0-(.313+j)*d
   B(x,p,y0+h*min(j+1,n)-.081,j%5===0?.063:.037,j%5===0?.065:.041,1.136,col)
  }
  B(xt+.653*s,z+.039,.043,.244,.238,top-.267,0x877d6e,stone)
  B(xt+.779*s,-826.821,top+.984,.073,3.254,.072,col)
  B(xt+.779*s,-826.821,top+.512,.056,3.254,.045,col)
  for(let i=0;i<=12;i++)B(xt+.777*s,-828.373+i*.252,top,i%6===0?.064:.041,.059,1.027,col)
 }
 B(xt-.013,z-.799,top+.998,1.533,.059,.064,col)
 B(xt-.801,z,top+.991,.064,w,.066,col)
 for(let i=0;i<=6;i++){
  B(xt-.804,z-.794+i*.265,top,.047,.051,1.026,col)
  B(xt-.799+i*.262,z-.801,top,.046,.047,1.026,col)
 }
 soft(569.139,z,8.859,1.723,0,1.309)
}

// 沿街往东可见小白岗亭。靠北的铝门收在树下，这里和书院的灰色铁门分开处理。
function northShopKiosk(){
 const shell=0xeeeae1,clad=0x858884,al=0xb9bfb8,dark=0x343b3c
 reserve(621.128,-829.017,5.337,4.822)
 rect(621.066,-828.664,5.128,4.926,'#bab6aa',0,.228)
 at(620.574,-828.981,-H,()=>{
  cover(0,0,2.788,2.166)
  B(0,0,.007,2.691,2.148,.159,0x999689,stone)
  B(0,0,.163,2.596,2.079,2.506,shell,48)
  // 最短边上是左方窗、右侧窄门和两者之间的白牌。
  B(-.611,1.064,1.033,1.059,.188,1.091,dark)
  B(-.611,1.143,1.103,.947,.068,.939,0x405059,pane,.541)
  B(-.607,1.177,1.046,.048,.067,1.051,0x767e78)
  B(-.604,1.128,.991,1.173,.279,.072,clad)
  B(.789,1.084,.152,.836,.133,2.142,0x626d6e)
  B(.794,1.146,.201,.727,.082,2.036,0x969e9a)
  B(.783,1.194,1.381,.566,.045,.691,0x66716e,screenWall)
  B(.506,1.229,.961,.068,.083,.109,0x343a38)
  B(.152,1.115,.861,.256,.118,1.581,0x353e40)
  B(.151,1.189,.924,.206,.076,1.473,milk)
  for(let i=0;i<7;i++)B(.151,1.235,1.065+i*.187,.114-.019*(i%2),.017,.084,dark)
  // 白山墙和浅灰铁皮檐。
  for(let j=0;j<8;j++)B(0,0,2.663+j*.072,2.622-j*.329,2.088,.081,shell)
  for(let a of duo){
   for(let j=-4;j<=4;j++)overheadBar(0,j*.309,3.293,1.513*a,j*.309,2.624,.291,clad)
   overheadBar(.031,1.391,3.333,1.536*a,1.391,2.642,.107,0xbfc2bb)
   B(1.491*a,0,2.563,.106,2.832,.107,0x606b6d)
  }
  B(0,0,3.312,.139,2.832,.114,0x939b98,roof)
 })
 // 屋角的一丛草和侧向栅栏。铺装与棚边的小巷都留空。
 rect(622.815,-829.179,2.098,3.113,'#849555',0,.342)
 for(let i=0;i<9;i++){
  const z=-830.307+i*.301,u=622.071+.24*sin(i*4.49)
  B(u,z,.026,.537,.433,.292+.177*cos(i*1.61),0xadba83,56,.36+.091*sin(i*.688))
  B(u+.217,z+.087,.072,.457,.367,.367+.206*sin(i*2.59),0xc5d69c,56,.49+.076*cos(i*2.183))
 }
 // 折叠门退到路北的绿带中。没有额外的拦杆横过步行路面。
 at(620.811,-836.983,0,()=>{
  const metal=0x909796
  for(let i=0;i<8;i++){
   let v=(i-3.5)*.231
   for(let s of duo){
    B(.294*s,v,.097,.069,.085,1.414,i%2?al:metal)
    if(i<7){
     overheadBar(.296*s,v,.293,.296*s,v+.235,1.411,.032,al)
     overheadBar(.296*s,v,1.411,.296*s,v+.235,.293,.032,al)
    }
   }
   B(0,v,1.474,.602,.087,.084,al)
   B(0,v,.083,.647,.116,.109,dark)
  }
  B(0,.944,.071,.757,.263,1.549,metal)
  B(-.417,.951,.36,.101,.217,1.03,0x3e5056)
  B(-.479,.955,1.216,.033,.181,.106,0x924431)
  for(let i=0;i<=11;i++)B(.033,-1.128-i*.216,.069,.069,.073,1.526,0x565e5e)
  for(let y of [.236,1.442])B(.039,-2.269,y,.084,2.647,.075,0x656968)
 })
}

// 俯视可见店东泊车和南侧硬地。超市门前按街景留出树下的步行带。
function northShopYard(){
 reserve(601.746,-810.924,44.52,34.804)
 // 第三人称回退到路南时，树丛和树干避开两家门口的视线。
 reserve(592.182,-787.144,22.416,8.318)
 rect(597.977,-800.898,34.369,12.126,'#c2bbae',0,.537)
 rect(617.774,-809.044,6.524,28.919,'#b5aea5',0,.472)
 rect(610.951,-812.462,10.678,14.925,'#bab5a8',0,.462)
 rect(603.286,-823.957,39.105,10.046,'#a69e92',0,.444)
 rect(588.941,-818.105,11.168,8.253,'#b0a89b')
 rect(624.167,-826.497,3.704,4.645,'#a9a597',0,.59)
 // 分段的窄暗排水格让卸货区与人行面有个区别。
 for(let x of [587,596.973]){
  const w=x<590?8.63:9.668
  rect(x,-800.647,w,10.216,'#c9c1b3',0,.175)
  for(let i=0;i<5;i++)rect(x,-796.793-i*1.581,w-.284,.086,'#b9b4aa')
  for(let s of duo)rect(x+s*(w*.5-.077),-800.126,.127,9.452,'#a7a198')
 }
 for(let x of [584.115,590.062,594.088,600.025,603.207]){
  B(x,-803.794,.012,2.387,.245,.053,0x6a6c67)
  for(let i=-5;i<=5;i++)B(x+i*.208,-803.794,.063,.051,.268,.014,0xa19e91)
 }
 // 店面贴着街，门口是一层台阶的浅砖步道。白脚树距檐下约两米。
 reserve(584.677,-828.239,42.067,6.177)
 rect(584.872,-828.849,42.585,3.897,'#bdb5a5',0,.287)
 B(588.662,-828.746,.011,32.028,3.368,.115,0xafa590,stone,-3.576)
 B(588.662,-830.423,.011,32.101,.148,.117,0xb7afa1,stone)
 northShopStair()
 northShopKiosk()
 for(let [x,z,h,t] of [[588.451,-829.811,12.138,.346],[593.627,-829.822,13.247,.423],[598.271,-829.826,11.987,.388]]){
  northDormShadeTree(x,z,h,t)
  B(x,z,.117,1.168,1.132,.028,0x7b6a50)
  B(x,z,.018,.452,.446,1.288,0xe4e2d6,stone)
  B(x,z,1.216,.427,.418,1.435,0x604937)
  B(x,z,2.593,.411,.404,1.253,0x624935)
  B(x,z,3.801,.399,.413,1.267,0x654c38)
  for(let side of duo){
   B(x+.58*side,z,.119,.083,1.198,.079,0x99958b,stone)
   B(x,z+.558*side,.119,1.121,.082,.079,0x9c998d,stone)
  }
 }
 at(600.851,-829.828,0,()=>parkedCycle(0,0,-.319,0xb63525,true),.126)
 // 2017 年正对丝绸实验楼。西侧树下车尾朝南，东侧树池边是一排自行车。
 reserve(580.542,-838.844,46.733,8.671)
 rect(580.318,-837.541,13.396,4.539,'#77776e',0,.611)
 rect(574.925,-837.671,2.743,4.963,'#716f64',0,.472)
 rect(580.592,-835.772,8.882,1.189,'#7d7d73',0,.358)
 rect(602.527,-840.331,4.572,10.099,'#818073',0,.577)
 for(let x of [576.816,580.856,584.94])rect(x,-837.097,.045,3.631,'#62635c')
 rect(580.219,-837.876,13.313,.054,'#5c6056')
 for(let [x,w] of [[564.973,17.118],[594.677,11.806]]){
  const west=x<580,z=west?-839.098:-840.104,d=west?7.348:9.327
  rect(x,z,w,d,'#687d50',0,.834)
  rect(x,z,w-.157,d-.321,'#65784b',0,.471)
  B(x,-835.448,.008,w,.146,.132,0x8d8e7c,stone)
  for(let s of duo)B(x+s*(w*.5-.067),z,.011,.143,d,.129,0x8a8b7c,stone)
 }
 // 沿用两厢车的朝向和轴距，把前挡风玻璃、后舱短玻璃与车顶错开。车色见街景。
 at(574.911,-837.702,PI+.014,()=>{
  const body=0xb53b32,side=0x99332a,glass=0x39494e,rubber=0x292b2a,bright=0xb1b4ac
  cover(0,0,1.816,4.137)
  soft(0,-.042,2.456,5.06,0,1.167)
  B(0,0,.172,1.656,3.862,.417,0x393a37)
  B(0,-.02,.271,1.781,4.014,.438,side)
  B(0,-.052,.675,1.754,3.927,.179,body)
  B(0,-.339,.833,1.754,3.294,.134,body)
  B(0,-.263,.893,1.741,3.103,.107,0xc35148)
  B(0,-.461,.948,1.684,2.339,.491,glass)
  B(0,-.481,1.391,1.699,2.417,.087,0xb9473c,cornice)
  B(0,-.521,1.465,1.613,2.188,.052,0xc75545,cornice)
  // 发动机盖与前后玻璃，车尾带短檐。
  B(0,1.439,.856,1.184,1.701,.098,0xbf4b40,overheadSteel,.144,H)
  B(0,.929,1.165,.736,1.649,.064,0x455b63,overheadSteel,.728,H)
  B(0,-1.756,1.122,.516,1.599,.06,0x34464b,overheadSteel,-1.144,H)
  for(let i=0;i<5;i++){
   let u=i*.093
   B(0,.902-u*.496,.962+u,.488-u,1.65,.093,glass,overheadSteel,0,H)
   B(0,-1.714+u*.217,.973+u,.237-u*.407,1.621,.094,glass,overheadSteel,0,H)
  }
  B(0,-1.701,1.373,1.658,.213,.067,side)
  B(0,-1.806,1.345,.726,.04,.051,0xad5248)
  B(0,-1.886,.955,1.612,.161,.098,body)
  for(let s of duo){
   B(s*.832,-.444,.959,.091,.124,.479,0x432f2b)
   B(s*.844,-1.472,.947,.092,.212,.482,body)
   B(s*.864,-.423,.966,.064,2.25,.053,0x484442)
   B(s*.843,.921,1.161,.777,.073,.061,body,overheadSteel,.715,H)
   B(s*.811,-1.761,1.138,.516,.089,.066,side,overheadSteel,-1.194,H)
   B(s*.891,.817,.979,.201,.187,.081,0x393736)
   B(s*.986,.823,1.018,.159,.237,.124,body)
   for(let z of [-.834,.254])B(s*.892,z,.821,.042,.184,.041,bright)
   B(s*.68,1.985,.715,.329,.12,.137,0xf2eccf)
   B(s*.694,-2.008,.697,.249,.081,.183,0xc7412c)
   B(s*.694,-2.012,.732,.253,.086,.057,0xf0b25c)
   B(0,s*2.012,.324,1.736,.139,.118,0x5a4740)
   B(0,s*2.041,.481,.473,.128,.157,0x324f6a)
   for(let z of [-1.239,1.277]){
    B(s*.851,z,.096,.194,.494,.474,rubber)
    B(s*.853,z,.096,.494,.196,.474,rubber,overheadSteel,.785,H)
    B(s*.946,z,.151,.047,.348,.341,bright)
    B(s*.967,z,.188,.04,.258,.268,0x706f64)
    for(let a of [0,H])B(s*.993,z,.295,.269,.02,.044,0xbab8ad,overheadSteel,a,H)
   }
  }
 })
 for(let i=0;i<7;i++)parkedCycle(584.574+i*.602,-837.024+.156*sin(i*1.701),1.304+.226*sin(i*3.389),[0x647586,0x366364,0x675e4e,0x394558,0x365e46,0x6f5d52,0x4b5661][i])
 // 白球灯的黑杆顶部弯出两臂，球灯下还有一小段暗色托盘。
 for(let x of [571.426,592.317]){
  const z=-836.298,dark=0x302d28
  B(x,z,.021,.251,.26,.471,0x42443f)
  B(x,z,.448,.115,.116,2.781,dark)
  B(x,z,3.144,.159,.146,.108,0x46453e)
  for(let s of duo){
   let u=0,v=3.197
   for(let j=1;j<=4;j++){
    let a=j*PI/8,n=.594*sin(a),y=3.197+.451*(1-cos(a))
    overheadBar(x+u*s,z,v,x+n*s,z,y,.063,dark)
    u=n;v=y
   }
   B(x+s*u,z,v-.022,.221,.214,.104,0x45423e)
   for(let j=0;j<4;j++){
    const w=j===0||j===3?.338:.513
    B(x+s*u,z,v+.079+.128*j,w,w,.133,0xfff6d3,bulb,.563)
   }
  }
  lamps.push([x,3.921,z])
 }
 // 大香樟的侧枝压在临街窗台上方。较小的桧柏和枫树留在檐口下。
 for(let [x,z,h,k]of [[558.734,-838.141,12.283,1],[565.668,-837.924,13.044,0],[572.143,-838.913,11.622,2],[590.439,-838.385,12.671,1],[598.305,-837.772,13.426,0]]){
  treeCount++
  busy.push([x,z,2.346])
  soft(x,z,8.213,7.072,0,1.24)
  soft(x,z,1.778,1.317,0,1.254)
  at(x,z,.079*k,()=>lawCamphor(h,k))
 }
 function trimmedRow(x,z,width,n){
  const span=width/n
  for(let j=0;j<n;j++){
   const u=x+j*span,h=.563+.062*sin(j*2.591)
   B(u,z,.087,span+.008,.753,h,0x54723c,64,j*.139)
   B(u+.066,z-.038,h+.079,span-.156,.704,.136,0x62814b,64,j*.172)
   soft(u,z,span*1.106,.987,0,.723)
  }
 }
 trimmedRow(589.557,-835.885,2.039,3)
 trimmedRow(593.22,-835.885,6.901,8)
 trimmedRow(560.488,-835.986,8.653,8)
 function silkCypress(x,z,h){
  treeCount++
  busy.push([x,z,.912])
  soft(x,z,2.024,2.068,0,1.122)
  B(x,z,.013,.199,.212,1.144,0xe1ddd0)
  B(x,z,1.111,.186,.187,h*.652,0x483e32)
  for(let i=0;i<6;i++){
   const y=1.141+(h-1.141)*i/6,r=h*(.138-i*.016)
   B(x,z,y,r*1.813,r*1.764,(h-1.147)/5.633,0x315539,64,.366+.07*i)
   for(let j=0;j<3;j++){
    const a=i*.911+j*2.096
    B(x+r*.842*cos(a),z+r*.806*sin(a),y-.052,r*.728,r*.653,h*.133,0x395f42,64,.362+.149*j)
   }
  }
 }
 silkCypress(595.81,-841.366,5.346)
 // 红枫的枝梢沿低翼的窗边伸出，树冠分成几片，林下还能看见竖栅。
 function smallMaple(x,z){
  treeCount++
  const growth=crownRoot(x,z,2.184,.91)
  busy.push([x,z,1.086])
  B(x,z,.008,.209,.214,1.417,0x665141)
  for(let j=0;j<6;j++){
   const a=2.396*j,c=cos(a),s=sin(a),r=1.371-.119*(j%3)
   const y=3.28+.831*sin(j*1.071),u=x+r*c,v=z+r*s
   overheadBar(x,z,1.016+j*.059,x+.653*c,z+.609*s,2.086+.58*sin(a),.108,0x594737)
   overheadBar(x+.653*c,z+.609*s,2.086+.58*sin(a),u,v,y+.052,.077,0x574738)
   const first=boxes.length
   B(u,v,y-.214,1.689,1.245,.62,0xa94632,64,.521+j*.122)
   B(u-.331*c,v-.288*s,y+.29,1.524,1.221,.424,0xab4a39,64,.441+j*.088)
   for(let i=0;i<4;i++){
    const b=i*1.637+a
    B(u+.746*sin(b),v+.57*cos(b),y-.291+.219*sin(b),.827,.693,.496,i%2?0x923a32:0xb55339,64,.577+i*.09)
   }
   crownTips(growth,first,[u,v,y],false,true)
  }
 }
 smallMaple(592.467,-842.535)
 // 店东屋顶旁留出卸货通道和少量车位，窄巷仍通往快递点。
 const z=-822.269
 parkingBays(613.155,z-2.403,3,2.673,4.806,0,1,0xefe4d1)
 for(let [x,a,c] of [[610.482,PI,0xe8e5df],[613.155,.036,0xb1b4b0]]){
  northParkedHatchback(x,z,a,c)
 }
 // 第六食堂西入口广场：校园公告栏、休息长椅、双分类垃圾桶、消防栓
 northNoticeBoard(525.5,-809.6,-H,'食堂公告')
 northBench(524.0,-818.6,0)
 at(0,0,0,()=>northBench(526.74,-818.1,0),.063)
 northDualBin(522.4,-811.4,-H)
 northHydrant(522.2,-819.8)
 // 北区浴室西广场：长椅、须知栏、垃圾桶
 northNoticeBoard(525.6,-779.6,-H,'浴室须知')
 northBench(524.0,-787.2,0)
 northBench(527.6,-787.2,0)
 northDualBin(522.3,-780.2,-H)
 // 北区快递服务中心与教育超市东侧广场：彩色快递柜阵列、电动车充电棚、P标牌、垃圾桶与消防栓
 northParcelBank(619.2,-804.6,-H,6)
 northChargingShed(616.8,-814.6,-H,6.8)
 northPSign(607.4,-825.2,0)
 northDualBin(614.2,-798.8,PI)
 northHydrant(606.8,-803.2)
 // 食堂西门与教超南路清晰3D斑马线
 cross(518,-809.2,4.8,H,5)
 cross(586.5,-794,3.8,0,5)
}
// 工科楼东南草坪旁看到的三排高窗。长墙的两条灰带压在窄窗上方，
// 西门上有低平的雨棚和空调。背后两段窄屋面据卫星图，南北长度略做压缩。
function northWashHouse(){
 const bone=0xecebe5,plinth=0x989790,trim=0xb2babc,frame=0xe0e3dd
 const w=16.641,d=17.336,h=11.982
 at(0,-.576,0,()=>{
  cover(0,0,w,d)
  B(0,0,.021,w,d,h-.021,bone,stone)
  B(0,0,0,w+.139,d+.109,.524,plinth,stone)
  northFlatTop(w,d,h,0x8e8b85,0xd3d3cc,1)
  northRoofHatch(2.592,-.491,h+.283,3.404,6.077,1.235,0xbab5ab,0x535253)
  // 西南角的褐色设备组以及沿东缘展开的白灰色面。
  B(-3.883,3.384,h+.278,5.537,6.454,.193,0x776962,roofFelt)
  for(let x of [-5.686,-3.195]){
   B(x,3.555,h+.454,1.976,4.709,.686,0x8c6956,screenWall)
   B(x,3.563,h+1.118,2.074,4.81,.201,0x966a57,roof)
  }
  for(let z of [1.257,5.597]){
   B(-1.445,z,h+.843,3.996,.166,.178,0xb6b0a4)
   B(.457,z,h+.27,.151,.174,.662,0xb9b1ad)
  }
  B(-.19,-4.357,h+.302,13.119,.163,.109,0xb1a799,roof)
  B(-6.673,-.715,h+.301,.155,7.345,.105,0xb1a89a,roof)
  function highWindow(x,y,span,n){
   B(x,.066,y,span,.183,.923,0x697b7e,sash,.246+(n%4)*.102)
   B(x,.129,y-.075,span+.137,.227,.094,frame,cornice)
   B(x,.105,y+.923,span+.286,.225,.337,trim,stone)
   for(let i=0;i<=n;i++)B(x+span*(i/n-.5),.157,y,.091,.069,.934,frame)
  }
  at(-w*.5,0,-H,()=>{
   for(let k=0;k<3;k++){
    let y=2.457+k*3.967
    B(0,.075,y+.928,d+.082,.182,.341,trim,stone)
    for(let j of [-1,0,1]){
     if(!j&&!k)continue
     highWindow(j*5.503,y,4.94,7)
    }
   }
   // 雨水管沿灰带断开的位置落地，北部一跨略向上抬。
   for(let k of [-8.156,-2.836,2.817,8.162])B(k,.266,.212,.117,.129,12.224,0x879293)
   B(-5.609,.135,11.815,5.758,.285,.811,0xd2d5d2,stone)
   B(-5.572,.17,12.622,6.037,.325,.127,0x989c9f,roof)
   B(-.514,.136,.168,6.578,.325,2.791,0x404948)
   B(-.537,.303,.331,6.437,.191,2.419,0x3e5054,curtain,.324)
   for(let i=-2;i<=2;i++)B(-.532+i*1.457,.404,.231,.108,.128,2.556,0xa4a39b)
   B(-.531,.425,2.292,6.411,.123,.103,0xb1aea6)
   B(-.533,.271,2.834,6.848,.447,.189,0x77665d)
   for(let k of duo)B(k*3.559-.525,1.255,.018,.213,.245,2.981,0xafa8a1,stone)
   B(-.536,1.06,2.935,8.437,2.305,.228,0x948581,cornice)
   B(-.534,2.169,2.782,8.274,.15,.506,0x976f62)
   lettering(-.552,2.316,3.036,'北区浴室',3.893,.532,0xffefd9)
   B(-3.116,1.054,3.154,1.382,1.031,.119,0x89837c,stone)
   for(let j=0;j<2;j++)B(-3.115,1.087,3.286+j*.665,1.218,.786,.643,0xc9c8c0,condenser)
   B(-3.869,.616,3.207,.125,.148,1.563,0x705e54)
   B(-3.43,.663,4.628,.979,.156,.164,0x705e54)
   at(-.542,.331,0,()=>steps(6.752,1.835,.228,2))
   B(-4.236,.234,3.148,1.031,.367,1.25,0x3e7567)
  })
  for(let s of duo)at(0,s*d*.5,s===1?0:PI,()=>{
   for(let k=0;k<3;k++){
    let y=2.464+k*3.967
    B(0,.064,y+.919,w+.069,.171,.339,trim,stone)
    for(let i of [-1,0,1])highWindow(5.151*i,y,4.115,6)
   }
   for(let u of duo)B(u*7.78,.156,.461,.158,.231,11.827,0xa7aca9)
  })
 })
 // 侧跨向北退，为浴室和 18 号楼之间留巷。
 at(12.022,-2.143,0,()=>{
  const u=7.401,v=14.873
  cover(0,0,u,v)
  B(0,0,.023,u,v,11.532,0xd6d5cd,stone)
  northFlatTop(u,v,11.549,0xb4b3af,0xd6d2c6,-1)
  B(.43,-.328,11.865,3.251,13.265,.172,0xd5d3ce,roofFelt)
  for(let i of [-1,0,1])for(let s of duo)B(.421+s*.864,i*3.737-.718,12.045,1.47,2.961,.401,0xc2c1be,condenser)
  for(let s of duo)for(let k=0;k<3;k++){
   if(k||s<0)B(.243,s*v*.5,1.915+k*3.78,4.936,.233,1.441,0x5e6863,screenWall)
   B(.112,s*(v*.5+.055),3.366+k*3.78,6.621,.269,.207,trim,stone)
  }
  B(0,v*.5,.311,2.123,.186,2.738,0x626766,screenWall)
  for(let j=1;j<=2;j++)for(let i=-1;i<=1;i++)B(u*.5+.06,i*4.142,1.915+j*3.78,.236,3.314,1.431,0x647377,screenWall)
 })
 at(23.021,-3.343,0,()=>{
  const u=14.477,v=11.783
  cover(0,0,u,v)
  B(0,0,0,u,v,4.616,0xd4d1c8,stone)
  B(0,0,0,u+.113,v+.099,.446,plinth,stone)
  northFlatTop(u,v,4.616,0x4c494e,0x827f80)
  northRoofHatch(-1.06,-1.977,4.906,6.481,5.22,.824,0x7c7777,0x565457)
  for(let k of duo)B(4.196,k*3.149,4.899,1.315,1.63,.409,0xb2aea6,condenser)
  for(let s of duo){
   B(7.258,s*2.776,1.831,.227,3.936,1.524,0x536565,sash,.266)
   for(let i=-2;i<=2;i++){
    let door=s>0&&i===1
    B(2.723*i,s*(v*.5+.006),door?.152:1.725,2.134,s<0?.103:.22,door?2.815:1.37,door?0x737373:0x43595c,door?screenWall:sash,.348)
   }
  }
 })
}

// 工科楼全景向东的小路正对这座楼的西北角。二至四层的钢窗绕过转角，
// 窗下是高而浅的实墙。东头退到浴室一侧，保留屋面影像的短翼和小附屋。
function northEighteen(){
 const wall=0xe1e1dc,edge=0xedefe8,band=0xcacbc7,base=0x8f8c85
 const trim=0x6a7173,pane=0x44545d,sill=0xa9a9a3,pipe=0x8c9293
 const w=22.764,d=7.071,wx=-5.224,wz=.854,L=wx-w*.5,N=wz-d*.5,S=wz+d*.5
 const xE=12.056,zE=-2.128,wE=11.722,dE=6.697,L2=xE-wE*.5,N2=zE-dE*.5,S2=zE+dE*.5
 const f=3.103,cap=12.842,y0=3.684
 function block(x,z,b,t,h,c,roofC,open){
  at(x,z,0,()=>{
   cover(0,0,b,t)
   B(0,0,0,b+.112,t+.109,.42,base,stone)
   B(0,0,.418,b,t,h-.418,c,stone)
   northFlatTop(b,t,h,roofC,band,open)
   for(let k of [-1,0,1])B(k*b*.28,0,h+.311,.178,t-.625,.034,tint(roofC,.891),roofFelt)
   B(.154,-.589,h+.304,2.719,1.89,.062,tint(roofC,1.095),roofFelt)
  })
 }
 block(wx,wz,w,d,cap,wall,0x675e58,1)
 block(xE,zE,wE,dE,cap-.315,0xd6d6cf,0x5d5c60,-1)
 B(6.155,-.819,.02,.145,3.812,cap-.361,band,stone)
 // 临巷小附屋。灰褐色顶保持低位，留出东翼上部的采光。
 at(10.023,N2-.755,0,()=>{
  const a=5.723,b=1.529
  cover(0,0,a,b)
  B(0,0,0,a,b,3.053,0xc4c3ba,stone)
  B(0,0,3.039,a+.24,b+.19,.16,0x79736d,cornice)
  B(0,0,3.193,a-.22,b-.26,.094,0x544e4d,roofFelt)
  for(let s of duo)B(1.472*s,-.81,1.798,1.57,.158,.82,pane,sash,.31)
 })
 // 西门位于悬挑的楼角下。西北两面的连续窗分三组，转角处只留一根白柱。
 const bayX=L-.916,bayZ=N-.696,bayW=3.624,bayD=3.474
 B(bayX+bayW*.5,bayZ+bayD*.5,y0,bayW,bayD,cap+.616-y0,wall,stone)
 B(bayX+bayW*.5,bayZ+bayD*.5,y0-.124,bayW+.042,bayD+.065,.16,band,cornice)
 B(bayX+bayW*.5,bayZ+bayD*.5,cap+.609,bayW+.096,bayD+.098,.085,0xbebcb3,roof)
 function wrap(w,n){
  const step=(w-.246)/n
  for(let k=0;k<3;k++){
   let y=y0+.124+k*3.026
   B(0,.043,y,w-.209,.114,1.086,band,stone)
   B(0,.061,y+1.078,w-.253,.148,1.769,pane,sash,.175+((k+n)%3)*.157)
   B(0,.136,y+1.031,w-.204,.148,.083,sill,cornice)
   B(0,.146,y+2.321,w-.239,.062,.072,trim)
   B(0,.105,y+2.848,w-.165,.194,.105,trim,cornice)
   for(let i=1;i<n;i++){
    const x=(i-n/2)*step
    B(x,.079,y+.025,.049,.093,1.034,0xb5b7b4)
    B(x,.144,y+1.083,.063,.064,1.751,trim)
   }
  }
  for(let s of duo)B(s*(w*.5-.063),.139,y0-.067,.194,.189,cap-y0+.765,edge,stone)
 }
 at(bayX,bayZ+bayD*.5,-H,()=>wrap(bayD,4))
 at(bayX+bayW*.5,bayZ,PI,()=>wrap(bayW,5))
 at(L,-.561,-H,()=>{
  B(0,.056,.317,2.758,.19,2.821,0x42494f)
  for(let s of duo){
   B(s*.569,.163,.391,1.036,.133,2.12,0x384550,curtain,.58)
   B(s*.114,.264,1.139,.048,.084,.64,0xe0dfcd)
   B(s*1.352,.155,.385,.167,.355,2.753,edge,stone)
  }
  B(0,.225,2.589,2.402,.068,.381,0x53646b,sash,.35)
  B(0,.064,3.026,3.09,.169,.575,edge,stone)
  B(0,.138,3.563,3.128,.464,.159,edge,cornice)
  steps(3.464,1.63,.406,3,0xa47764)
  B(1.751,.141,1.992,.789,.129,.585,0x2e5483)
  lettering(1.751,.253,2.307,'18',.672,.361,milk)
  B(-1.906,.093,.039,.215,.198,13.214,pipe)
  B(2.091,.174,3.166,.119,.188,10.384,pipe)
 })
 // 北面窗间是宽白柱，下面的灰色窗裙不贯通。南面及东端参照西端窗距。
 function bay(x,y,w,h,v,apron){
  B(x,.049,y,w,.17,h,pane,sash,v)
  B(x,.113,y+h-.027,w+.159,.202,.116,trim,cornice)
  B(x,.129,y-.077,w+.123,.223,.082,sill,cornice)
  if(apron)B(x,.043,y-.893,w-.071,.104,.779,band,stone)
  B(x,.147,y-.022,.063,.075,h+.039,trim)
 }
 for(let k=0;k<4;k++){
  const y=1.215+k*f
  for(let i=0;i<6;i++){
   const x=L+1.923+3.772*i,v=.153+((k*7+i*3)%8)*.088
   at(x,S,0,()=>bay(0,y,2.285,1.681,v,k>0))
   if(i)at(x,N,PI,()=>bay(0,y,1.944,1.627,.806-v*.691,k>0))
  }
  for(let i=-1;i<=1;i++){
   at(xE+i*3.714,S2,0,()=>bay(0,y-.091,2.272,1.695,.31+((i+1+k)%4)*.128,k>0))
   if(k||i===1)at(xE+i*3.714,N2,PI,()=>bay(0,y-.087,2.063,1.644,.269+((k-i+1)%4)*.132,k>0))
  }
  at(xE+wE*.5,zE,H,()=>bay(-.441,y-.101,2.686,1.658,.14+.107*k,k>0))
  at(L2,N2+1.22,-H,()=>bay(0,y-.125,1.342,1.549,.254+.102*k,k>0))
  at(L,2.857,-H,()=>bay(0,y,1.31,1.631,.156+.141*k,false))
 }
 for(let x of [-12.834,-1.535,5.974])B(x,S+.101,.241,.122,.124,12.893,pipe)
 for(let x of [L+3.632,L+14.956,5.792])B(x,N-.089,.407,.19,.136,12.479,0xc4c5c1)
 B(17.649,S2+.086,.084,.131,.163,12.741,pipe)
 for(let [x,z] of [[-10.91,S],[-3.36,S],[8.33,S2]])for(let k=0;k<3;k++){
  let y=.561+k*f
  B(x,z+.186,y-.059,.983,.411,.079,trim)
  B(x,z+.212,y,.864,.384,.517,0xd9dad4,condenser)
 }
}

// 以工科楼南路的旧全景为准。半身铜像站在红石座上，周围是单独的一圈矮篱，
// 再往东南才是溢文桥。按近景的侧影、正面旧照的立领和小块铭牌还原。
function northSilkGarden(){
 reserve(469.056,-741.948,7.979,19.589)
 reserve(455.147,-743.885,11.442,17.176)
 rect(469.061,-742.173,7.359,16.901,'#97b465',0,.89)
 rect(467.982,-741.762,6.992,2.019,'#b6af95',0,.732)
 at(469.038,-741.615,-1.981,()=>{
  cover(0,0,2.36,2.391,0,.546)
  B(0,0,.019,1.967,1.813,.172,0xa9816e,stone)
  B(0,0,.191,1.549,1.415,.227,0x895446,stone)
  B(0,0,.415,1.247,1.179,1.317,0x99584b,stone)
  B(0,0,1.731,1.193,1.155,.474,0xa86a57,stone)
  B(0,.584,1.731,1.193,.039,.023,0xc49176)
  B(0,.594,1.34,.457,.049,.213,0x7d4c41)
  B(0,.603,1.003,.323,.052,.142,0x81493c)
  const bronze=0x574d40,light=0x736558,green=0x45504c
  B(0,-.083,2.201,.984,.748,.144,green,stone)
  B(0,-.089,2.343,1.117,.781,.294,bronze,stone)
  B(0,-.074,2.624,1.423,.733,.187,bronze)
  B(0,-.063,2.779,1.23,.676,.169,light)
  B(0,-.063,2.944,.812,.527,.106,green)
  B(0,-.048,3.02,.41,.423,.172,light)
  B(0,-.035,3.135,.498,.516,.442,bronze)
  B(0,-.048,3.573,.428,.473,.08,green)
  B(0,-.061,3.653,.335,.386,.045,light)
  B(0,.217,3.256,.112,.103,.157,light)
  B(0,.203,3.133,.36,.091,.088,0x6e604e)
  for(let s of duo){
   B(s*.263,-.012,3.231,.073,.137,.172,light)
   B(s*.141,.243,3.378,.153,.043,.033,0x2f3933)
   B(s*.091,.179,3,.118,.077,.108,0x817367)
   B(s*.603,-.029,2.584,.116,.565,.229,green)
  }
  B(0,.48,2.248,.714,.084,.404,0xc5ac76,cornice)
  lettering(0,.545,2.395,'郑辟疆',.568,.169,0x473e30,false,false,true)
  B(0,.547,2.521,.367,.036,.035,0x614d3a)
  // 中间的方篱与后排绿篱有间隔，侧面留出园路。
  for(let s of duo){
   B(0,s*1.924,.02,4.369,.525,.551,0x6c913e,pine)
   B(s*1.924,0,.021,.534,3.425,.548,0x69933c,pine)
   for(let k=-2;k<=2;k++)B(.771*k,s*1.917,.534,.815,.484,.114+(k%2)*.073,0x88a950,pine)
  }
 })
 for(let [x,z] of [[469.958,-747.374],[469.446,-736.104]]){
  tree(x,z,9.779,.339,{crown:.791,trunk:.674})
  B(x,z,.041,.523,.527,1.057,0xd9d8c6,stone)
 }
 // 广角照中棕榈旁双球灯、白刷树干和短篱分列在园路两侧。
 let x=470.637,z=-767.286
 B(x,z,.019,.327,.344,1.062,0x292e2c)
 B(x,z,1.079,.127,.124,3.293,0x293030)
 for(let s of duo){
  overheadBar(x,z,4.006,x+s*.481,z,4.398,.095,0x2f3535)
  B(x+.493*s,z,4.027,.101,.104,.376,0x2e3331)
  B(x+.493*s,z,3.94,.286,.283,.095,0x363c39)
  B(x+.493*s,z,3.579,.365,.371,.386,0xffefce,bulb,.741)
 }
 lamps.push([x,3.817,z])
}
// 继续教育学院考点路线图上，工科楼南侧草坪的西南角另有一个小门岗。
// 其余一段道路保持敞开。门卫室开窗和遮阳篷参照南门，形制为示意。
function northInnerPost(){
 const wallC=0xd5d5cd,slateC=0x4c595d,blue=0x345a7b
 reserve(444.244,-777.716,7.893,5.177)
 rect(442.693,-777.51,9.917,5.297,'#bcbab0',0,.46)
 at(444.349,-777.487,-H,()=>{
  cover(0,0,3.979,3.442,0,.466)
  B(0,0,.01,3.62,3.046,.204,0x878b88,stone)
  B(0,0,.211,3.441,2.974,.837,wallC,stone)
  B(0,0,1.042,3.367,2.915,1.527,0x405464,curtain,.444)
  for(let s of duo){
   for(let t of duo)B(s*1.633,t*1.423,.034,.156,.163,2.694,wallC)
   for(let j of [-1,1])B(j*.586,s*1.447,1.018,.068,.132,1.608,slateC)
   B(0,s*1.458,2.237,3.239,.112,.082,slateC)
   B(0,s*1.459,1.018,3.447,.17,.121,0xe8e5dc,cornice)
   B(1.677*s,.145,1.021,.132,.066,1.595,slateC)
  }
  B(.461,-1.507,.192,1.018,.117,2.23,0x445461,screenWall)
  B(-.649,1.512,1.193,.453,.081,.557,0xe6e0d3)
  B(0,.067,2.562,3.92,3.549,.183,wallC,cornice)
  B(0,.079,2.745,3.979,3.567,.132,0x73828d,roof)
  B(0,1.701,2.361,3.783,.238,.417,blue)
  lettering(0,1.861,2.563,'门岗',.941,.374,0xfff9ed)
  B(-1.799,2.418,.019,.498,.522,1.097,blue)
  B(-1.799,2.418,1.116,.591,.581,.163,0xdee3e8)
 })
}

// 草坪以南通往 18 号楼的小路，老全景里能看到路缘成行的棕榈和矮篱。
function northGongLane(){
 reserve(482.1,-771.984,70.762,15.873)
 for(let [j,x] of [463.46,474.61,486.92,497.36,506.32].entries()){
  let z=-767.651+(j%2)*.357,h=5.479+(j*17%7)*.373
  B(x,z,0,.436,.442,h,0x826348)
  B(x,z,h-.888,.656,.662,1.087,0x775239)
  for(let k=0;k<6;k++)B(x,z,h*.166+k*.624,.469,.466,.123,0x5d4934)
  for(let k=0;k<6;k++)at(x,z,k*TAU/6+j*.966,()=>{
   let green=[0x628745,0x47763f,0x40754c][(k+j)%3]
   B(0,.458,h+.17,.571,1.193,.357,green,pine)
   B(0,1.262,h+.342,.958,.915,.306,tint(green,1.115),pine)
   B(0,1.808,h+.067,.867,.608,.479,green,pine)
   B(0,2.146,h-.484,.477,.336,.735,tint(green,.919),pine)
   if(k%2)B(0,1.015,h+.69,.512,.956,.658,tint(green,1.186),pine)
  })
  B(x,z,h+.69,.677,.676,.659,0x628e4b,pine)
  soft(x,z,3.157,3.391,0,1.06)
 }
 for(let j=0;j<4;j++)B(490.22+j*6.03,-775.362,0,5.813,1.106,.677,j%2?0x7daa49:0x79a44b,pine)
 // 考点近照里，西侧坡道下停着几辆单车和电动车，车头朝向有轻微差异。
 rect(425.138,-798.015,10.781,3.343,'#bbb6a9',.171,.578)
 for(let [j,x] of [422.335,423.388,424.633,425.737,426.942,428.019].entries()){
  parkedCycle(x,-797.067-.171*(x-422)+.134*(j%3),H-.221+(j%3)*.091,[0x273744,0x385270,0x552e2a,0xa1a3a2,0x292f43,0x36645e][j],j===0||j===3||j===4)
 }
 // 西裙房前有不连续的矮灌丛，卷帘口留出通行位置。
 for(let [j,z] of [-854.48,-852.232,-849.553,-837.144,-834.502,-832.241,-830.119,-827.901,-825.761].entries()){
  let x=416.514+.288*(j%3)
  bush(x,z,1.64+.124*((j+2)%3),[0x5c8734,0x53793e,0x739649][j%3])
  B(x-.317,z+.784,.033,1.114,1.27,.699,0x507b34,pine)
  for(let k=0;k<5;k++){
   const u=x+.856*sin(k*2.357+j),v=z+.735*cos(k*2.357+j)
   const r=.657+.14*((j+2*k)%3),h=.157+.15*((j+3*k)%4)
   B(u,v,h,r,.853*r,.487*r,0x4a712f,pine,0,k*.771)
   B(u-.139,v+.112,h+.361*r,.852*r,.724*r,.493*r,[0x648343,0x6d8248,0x769846][(j+k)%3],pine,0,k*.69)
  }
 }
 reserve(415.579,-843.844,5.208,6.432)
 rect(417.294,-843.86,3.56,4.317,'#b2ae9c',.019,.231)
 rect(417.966,-844.221,1.616,19.826,'#c5bdad',0,.411)
 rect(415.695,-819.272,1.781,8.724,'#c3bdae',0,.378)
 // 时景近照里的树后是少量车顶，画面左手有双叉扁圆灯。
 // 车位位置和数量只作示意，不占用贴跑道的南北路或卷帘正对的步道。
 rect(407.892,-849.631,15.765,15.741,'#afaca2',0,.377)
 rect(410.207,-844.107,12.375,3.735,'#bcb5a4',0,.293)
 parkingBays(409.992,-851.587,4,2.734,4.971,H,1,0xeee9d6)
 for(let [j,c] of [[0,0x5c3b40],[1,0xc3c7c6],[3,0x455365]]){
  northParkedHatchback(412.287+.168*(j%2),-855.687+j*2.734,j===1?-H+.031:H-.034,c)
 }
 northPSign(415.6,-858.6,0)
 // 工科楼南前庭：深石板导向碑、休息长椅、花钵、消防栓、双分类垃圾桶与暖光矮柱灯
 northMonolith(444.4,-795.4,0)
 northBench(460.0,-796.2,0)
 northBench(472.0,-796.2,0)
 northBench(484.0,-796.2,0)
 northPlanter(444.8,-797.0,2.0,1.3)
 northPlanter(456.8,-796.4,2.0,1.3)
 northHydrant(441.8,-793.8)
 northDualBin(442.2,-796.4,0)
 northBollardLight(435.4,-781.5)
 northBollardLight(435.4,-788.0)
 northBollardLight(440.6,-786.0)
 northBollardLight(440.6,-791.8)
 // 工科楼南草坪实景红色「I ♥ SUDA」立体雕塑（step_121_shot_1.png），配深石基座与柔和地埋洗墙灯
 northILoveSuda(468.0,-786.5,0)
 cross(513.0,-772.327,3.9,0,5)
 at(406.344,-841.123,.488,()=>{
  const dark=0x3a3d43
  B(0,0,.011,.484,.467,.379,dark)
  B(0,0,.345,.219,.218,4.672,dark)
  for(let s of duo)overheadBar(0,0,4.731,s*.454,0,5.831,.091,dark)
  B(0,0,5.808,1.87,.554,.127,dark)
  B(0,0,5.801,1.506,.864,.143,dark)
  B(0,0,5.927,1.33,.678,.071,dark)
  B(0,0,5.71,1.187,.42,.099,0xffe8af,bulb,.744)
 })
 lamps.push([406.344,5.727,-841.123])
 // 低灌丛尽头的细干，树梢散开。老照片中没有可辨认的树种标记。
 treeCount++
 busy.push([415.756,-856.545,1.484])
 soft(415.756,-856.545,2.722,2.833,0,.761)
 at(415.756,-856.545,0,()=>{
  const bark=0x6d5746
  B(0,0,.019,.166,.192,2.096,bark)
  overheadBar(0,0,2.059,-.217,.149,4.112,.129,bark)
  for(let j=0;j<7;j++){
   let u=1.234*cos(j*2.784),v=1.171*sin(j*2.784),h=4.787+j*.338
   overheadBar(-.11,.073,2.964+j*.104,.84*u,.76*v,h-.791,.086,bark)
   overheadBar(.84*u,.76*v,h-.791,u,v,h,.065,bark)
   B(u,v,h-.288,1.037,1.117,.714,0xb0c59b,leaf,.361+j*.017)
   B(u-.293,v+.243,h+.277,.817,.761,.567,0xb9cba5,leaf,.406+j*.016)
  }
 })
 // 侧门雨篷下的铺地和楼前空隙，保留照片画面两侧的树冠。
 reserve(482.534,-842.159,14.163,12.601)
 rect(475.603,-847.254,7.233,6.787,'#c8c4bb',.03,.661)
}

// 蓝跑道与草地见航拍，分道、端线及球门网按手绘和校内比赛照片估算。
function northAthletics(){
 const x=347,z=-842.326,w=77,d=119.634
 reserve(x,z,w,d)
 runningTrack(x,z,w,d,{lanes:6,radius:39.473,pitch:1.254,base:'#305d88',marks:true,runOut:[24.168,27.113]})
 pen.save();pen.translate(x,z);pen.scale(w/80,d/136)
 function lane(r,c,thick=0){
  pen.beginPath();pen.roundRect(-r,-28-r,r*2,56+r*2,r)
  if(thick){pen.strokeStyle=c;pen.lineWidth=thick;pen.stroke()}
  else{pen.fillStyle=c;pen.fill()}
 }
 lane(42.011,'#cec7ae')
 lane(40.463,'#628b65')
 // 知行楼俯拍可数到七条白线。南面两个转弯外还有直道向前伸出的蓝铺面。
 for(let side of duo){
  let end=side<0?52.168:55.113,ps=[[side*39.444,27.916],[side*39.444,end]]
  for(let i=0;i<=14;i++){
   let y=(end-28)*(14-i)/14
   ps.push([side*sqrt(39.29**2-y**2),y+28])
  }
  fill(ps,'#386788')
 }
 lane(39.444,'#305d88')
 for(let j=0;j<=6;j++){
  let r=39.473-1.254*j
  lane(r,j===0||j===6?'#e8f4ed':'#e1edf0',j>0&&j<6?.194:.257)
  if(j<6)for(let s of duo){
   rect(s*(r-.627),s*(20.662-j*2.298),1.161,.165,'#c1d2dc')
   rect(s*(r-.627),s*19.85,.872,.122,'#dfc184')
  }
 }
 for(let q of duo){
  rect(q*35.683,-q*22.373,7.574,.242,'#d4dee4')
  for(let i=0;i<6;i++)rect(q*(32.561+i*1.254),-q*23.196,.417,.319,'#c2d0cf')
 }
 lane(31.798,'#85a759');pen.clip()
 for(let j=-7;j<=7;j++)rect(0,j*8.146,64.193,8.164,j%2?'#84a64f':'#8aac55')
 // 北半草地有淡白边线、禁区和罚球弧，南头是连成一片的草坪。
 function mark(ps){track(ps,.227,'#c5d1a2',null,true)}
 const half=23.455,len=43.069
 mark([[-half,16.337],[-half,-len],[half,-len],[half,16.337]])
 mark([[-half,0],[half,0]])
 mark(oval(0,0,6.611,7.245))
 mark([[-12.437,-len],[-12.437,-30.261],[12.437,-30.261],[12.437,-len]])
 mark([[-6.21,-len],[-6.21,-38.708],[6.21,-38.708],[6.21,-len]])
 mark(oval(0,-34.109,5.73,6.286,20,-.885,.885))
 for(let v of [0,-34.108])rect(0,v,.379,.372,'#cad1a1')
 pen.restore()
 // 2016 年草场侧照、2020 年戌时和知行楼俯拍都是轻便白架，背面两根弧管，不挂网。
 function goal(x,z,angle,width=5.296,height=2.187,white=0xf2f1e5){
  at(x,z,angle,()=>{
   const half=width*.5
   for(let side of duo){
    let u=side*half
    B(u,0,.014,.089,.091,height,white)
    B(u,-.756,.017,.079,1.592,.068,white)
    const arc=[[0,height-.021],[-.486,height-.341],[-.902,height-.894],[-1.229,height-1.451],[-1.512,.059]]
    for(let j=1;j<arc.length;j++){
     let [a,b]=arc[j-1],[c,d]=arc[j]
     overheadBar(u,a,b,u,c,d,.072,white)
    }
   }
   B(0,0,height-.051,width+.094,.092,.088,white)
  })
 }
 for(let q of duo)goal(x,z+q*len*d/136,q<0?0:PI)
 goal(319.987,-830.114,H,4.943,2.074,0xd9d8c8)
}

// 两次师生运动会和一次消防运动会的照片能相互对正。主席台朝东，对面是工科楼。
// 屋檐下有三支灯管，后墙两根壁柱，台前是平直的矮檐和栏杆。
function northTrackRostrum(){
 const chalk=0xded9cc,shade=0xb6b0a2,glass=0x434b50,edge=0xeee9db
 const y=2.314,h=6.427
 cover(0,-.031,14.45,6.689,0,.644)
 B(0,-.334,.007,13.965,5.961,y-.223,chalk,stone)
 B(0,-.438,.019,14.112,5.986,.397,0x908d81,stone)
 for(let j=-1;j<=1;j++){
  // 台下的三组气窗沿着挑檐走。老照片里两头能看见深褐色小门。
  let u=j*3.874
  B(u,2.658,1.412,2.723,.157,.668,0x483d34)
  for(let i=0;i<5;i++)B(u,2.743,1.473+i*.124,2.719,.096,.049,0x70665a)
  if(!j)continue
  B(u+j*.706,2.657,.069,1.287,.141,1.386,0x625347)
  B(u+j*.706,2.776,.017,1.369,.27,.129,0x918779,stone)
  B(u+j*.708,2.74,.146,.057,.081,1.251,0x483d34)
  for(let s of duo)B(u+j*.708+s*.109,2.818,.732,.049,.081,.235,0xb9ad8a)
  B(j*2.028,2.832,1.889,.258,.692,.233,0xc0b8a8,cornice)
 }
 B(0,-.031,y-.251,14.24,6.51,.266,0xcec8b8,cornice)
 B(0,-.028,y+.013,14.121,6.439,.061,0xb7ada2,stone)
 B(0,-3.083,y+.071,14.084,.459,h-y,0xe4dfd4)
 // 台侧和背墙留几处斑驳的旧灰泥。
 for(let [u,dy,w] of [[-3.404,.71,.16],[-3.221,.693,.221],[-2.781,.496,.312],[-2.433,.739,.563],[-2.462,.793,.134],[-.679,2.083,.46],[.472,1.226,.841],[.803,1.157,.294],[1.159,1.174,.468],[1.366,1.201,.236],[2.785,2.479,.471],[3.311,2.411,.193],[4.354,.81,.738]])B(u,-2.843,y+dy,w,.036,.084+abs(u%1)*.063,0xd3cbbc)
 for(let s of duo){
  B(s*1.622,-2.741,y+.067,.347,.343,h-y,chalk)
  B(s*1.645,-2.513,y+1.509,.115,.134,.147,0x5b554b)
  B(s*1.666,-2.557,y+1.603,.049,.056,.604,0xa99f8b)
  B(s*1.666,-2.557,y+2.202,.051,.053,.093,0x938977)
  B(s*4.102,-.303,y+.071,.427,.473,h-y,edge)
  B(s*4.102,-.303,y+.071,.461,.506,.231,0xcec6b5)
  B(s*3.886,-.31,y+2.091,.047,.207,.287,0xd3be97)
  B(s*3.886,-.368,y+2.343,.046,.087,.126,0xd5c3a0)
  B(s*5.244,.557,y+.064,.336,.456,h-y,edge)
  // 侧屋的方格窗，朝内一面也开窗。角柱保留旧照里的黑色扩音器。
  B(s*6.165,-1.337,y+.061,1.773,3.724,3.188,chalk,stone)
  B(s*6.16,-1.335,y+3.229,2.018,3.915,.231,shade,cornice)
  B(s*6.123,.563,y+.822,1.372,.166,1.549,glass,sash,.269)
  B(s*6.123,.67,y+1.477,1.386,.084,.083,0x605a50)
  B(s*5.489,.698,y+2.678,.193,.33,.219,0x3a3e3d)
  B(s*5.462,.889,y+2.426,.289,.283,.447,0x393934)
  B(s*5.465,1.044,y+2.418,.224,.096,.279,0x56564e,screenWall)
  at(s*5.282,-1.565,-H*s,()=>{
   B(0,.021,y+.636,1.852,.128,1.61,glass,sash,.324)
   for(let j=0;j<3;j++)B(0,.107,y+.938+j*.389,1.873,.064,.061,0x5c564e)
  })
  // 两端小楼梯沿台侧落到地面，不占跑道。
  let rise=(y+.063)/12,run=.296
  B(s*7.883,2.275,.031,1.677,1.787,y+.04,0xbab5aa,stone)
  for(let k=1;k<=11;k++){
   let u=1.383-(k-.5)*run,top=y+.063-k*rise
   B(s*7.885,u,.019,1.674,run+.016,top-.021,k%2?0xc2bcb1:0xd1cabb,stone)
  }
  for(let x of [7.084,8.648]){
   overheadBar(x*s,1.376,y+.956,x*s,-1.885,1.142,.071,0x717773)
   for(let k=0;k<4;k++)B(s*x,1.387-k*1.084,y+.023-k*.717,.064,.065,.921,0x7f8480)
   if(x>8){
    B(s*x,2.251,y+.943,.072,1.727,.07,0x7f8480)
    B(s*x,3.082,y+.064,.064,.063,.935,0x7f8480)
   }
  }
 }
 // 宽悬臂遮阳板与三支灯管。
 B(0,.062,h-.091,10.867,6.995,.418,0xd6d0c1,cornice)
 B(0,.05,h+.318,10.988,7.112,.135,0xb7b1a5,roof)
 B(0,.051,h+.453,10.565,6.717,.051,0x72736f,roofFelt)
 for(let x of [-2.919,0,2.919]){
  B(x,1.765,h-.168,1.254,.185,.086,0x635f59)
  B(x,1.765,h-.224,1.137,.122,.069,0xffefd3,bulb,.527)
 }
 // 旧照台前的鲜花只在运动会摆放。平日露出低矮的浅色翻边与檐口水痕。
 B(0,3.069,y+.069,14.182,.327,.182,0xd8d1bd,cornice)
 B(0,3.126,y-.248,14.221,.288,.366,0xcec8b8)
 B(0,3.581,h-.084,10.859,.087,.473,0xc1b9a8)
 for(let i=0;i<42;i++){
  let u=-5.315+i*.255,w=.045+(i*7%13)*.007,l=.054+((i*5+7)%9)*.05
  if(i%7===3)continue
  B(u,3.628,h+.387-l,w,.042,l,i%4?0xb1aa9e:0xa49d91)
  if(i%3===1)B(u+w*.821,3.629,h+.387-l*.508,w*.647,.042,l*.508,0xb8b09f)
 }
 for(let x of [-4.719,-1.24,2.299,3.062])B(x,3.276,y-.196,.052,.057,.417,0xb4aa9b)

}

function northTrackEdge(){
 const z=-842.326,x=302.976,post=0x999285
 at(x,z,H,northTrackRostrum)
 reserve(x,z,9.912,18.271)
 rect(x+.052,z,8.796,18.738,'#b4aea0',0,.219)
 // 树后是老实墙，浅抹灰与旧砖基交替，中央与主席台后墙顺接。
 for(let s of duo){
  let q=z+s*10.232,t=s>0?-781.632:-905.851,len=abs(t-q),mid=(q+t)*.5
  at(299.675,mid,H,()=>{
   let n=round(len/4.504),w=len/n
   cover(0,0,len,.542,0,.474)
   B(0,0,0,len,.398,.743,0x9c7961,fired)
   B(0,0,.725,len,.352,1.679,0xd7d2c4,stone)
   B(0,0,2.398,len,.494,.137,post,cornice)
   for(let j=0;j<=n;j++){
    let u=(j-n*.5)*w
    B(u,0,.034,.309,.54,2.494,0xb9ad9d,stone)
    B(u,0,2.516,.414,.646,.126,post,cornice)
   }
  })
  // 侧墙退半步，台阶底端留出双向走道。
  B(299.069,z+s*8.571,.019,.41,3.413,2.303,0xd3cbbc,stone)
  B(299.069,z+s*8.571,2.31,.484,3.406,.132,post,cornice)
  for(let q of [6.956,10.226]){
   B(299.388,z+s*q,.019,.647,.366,2.303,0xd3cbbc,stone)
   B(299.388,z+s*q,2.31,.658,.414,.149,post,cornice)
  }
 }
 // 旧照里跑道边只有及腰的黑绿栏杆。两侧分段，正中的通道与球场背后都留口。
 function lowFence(x,z,w,a=0){
  at(x,z,a,()=>{
   const ink=0x304d43,m=round(w/2.534)
   for(let j=0;j<=m;j++){
    let u=w*(j/m-.5)
    B(u,0,.033,.093,.099,1.052,ink)
    if(j===m||!j)B(u,0,.018,.266,.255,.164,0x909389,stone)
   }
   for(let y of [.173,.937])B(0,0,y,w,.101,.078,ink)
   B(0,0,.245,w-.046,.07,.689,0x355048,25)
  })
 }
 for(let [u,a,b] of [[306.847,-897.774,-855.79],[306.847,-829.508,-788.691],[386.684,-897.665,-869.451],[386.684,-865.348,-847.647],[386.684,-837.211,-812.729],[386.684,-808.187,-784.023]])lowFence(u,(a+b)*.5,b-a,H)
 northCourtRailings()
 // 2021 年台上全景可见前沿矮栏、两端台阶和树干。栏杆两端退开，各留一处出入口。
 lowFence(307.982,z,20.227,H)
 // 北面通往体育馆，西侧与网球场的窄路都留门洞，中段另有开放通道。
 for(let [u,v,t,r] of [[306.847,-897.774,315.812,-903.407],[315.812,-903.407,336.411,-904.657],[340.346,-904.657,344.18,-904.657],[361.287,-904.657,378.412,-903.412],[378.412,-903.412,386.684,-897.665]])lowFence((u+t)*.5,(v+r)*.5,hypot(t-u,r-v),atan2(v-r,t-u))
 reserve(303.611,z,7.817,126.223)
 // 西墙边的树荫不封死台阶入口。矮草只到树脚，近墙是一条人行带。
 for(let [a,b] of [[-902.771,-855.492],[-829.209,-791.516]]){
  rect(301.508,(a+b)*.5,2.287,b-a,'#b7afa0',0,.513)
  rect(301.508,(a+b)*.5,1.946,b-a,'#c4b9a3',0,.455)
 }
 // 北区操场东侧：三层蓝色观众看台、高架记分牌、场边长椅与北口旗杆
 northTrackBleachers(389.19,-840.73,H)
 northTrackScoreboard(389.5,-879.4,-H)
 northFlagpole(347.0,-907.0)
 for(let bz of [-823.0,-828.0,-853.87,-859.29])northBench(388.4,bz,-H)
 rect(307.041,z,1.735,21.559,'#aaa497',0,.29)
 rect(307.041,z,1.518,21.546,'#c4bfb5',0,.24)
 for(let s of duo){
  rect(304.385,z+s*11.87,7.757,2.947,'#bbb2a2',0,.371)
  rect(304.385,z+s*11.87,7.737,2.649,'#ccc3b1',0,.368)
 }
 northCourtExercise()
}

function northCourts(){
 // 卫星影像中五个等距深色点与知行楼顶两幅俯拍相合，五对篮架并列。
 // 2012 年照片和 2020 年《未时》都能见到灰底白线、长底座的绿架和无网橙红篮圈。
 const z=-772.239,d=16.641,field='#a6a7a1',key='#a0a29e',paint='#e1e0ce'
 rect(342.811,z,87.602,d+1.121,field,0,.248)
 reserve(342.811,z,87.807,d+1.622)
 for(let k=0;k<5;k++){
  const x=307.611+k*17.64,w=15.211,h=17.317,b=w*.424,e=h*.411
  // 三分弧、罚球虚线和禁区细线共用球场地面着色，不在混凝土上叠另一层面。
  current.courts.push([...dot(x,z),A,w*.5,h*.5,4,[field,field,key]])
  pen.save()
  pen.translate(x,z)
  rect(0,0,b*2+.277,e*2+.277,paint)
  rect(0,0,b*2,e*2,field)
  rect(0,0,b*2,.144,paint)
  fill(oval(0,0,b*.24,e*.129),key)
  track(oval(0,0,b*.24,e*.129),.151,paint)
  for(let s of duo){
   rect(0,e*s*.793,b*.65,e*.416,key)
   track([[-b*.327,e*s],[-b*.327,e*s*.586],[b*.327,e*s*.586],[b*.327,e*s]],.126,paint,null,true)
   track(oval(0,e*s*.586,b*.24,e*.129,20,s<0?H:-H,s<0?3*H:H),.138,paint,null,true)
   track(oval(0,e*s*.888,b*.896,e*.48,32,s<0?-H:H,s<0?H:3*H),.132,paint,null,true)
   at(x,z+s*7.133,s>0?PI:0,()=>northCourtFrame(k,s))
  }
  pen.restore()
 }
}

function northCourtFrame(index,s){
 const frame=0x519b85,arm=0x60ac97,post=0x55a78a,wire=0x32816d
 const dark=0x306b5c,metal=0x454742,bright=index===4&&s<0
 const edge=bright?0xa49d8c:0x494943,enamel=bright?0xeee9de:0xe4dfd2
 // 后部配重与角部短脚。斜拉杆是立柱后方的两道细杆，落在配重近末端。
 soft(0,-.496,1.712,2.331,0,.792)
 for(let sx of duo)for(let z of [-1.312,.211]){
  B(.497*sx,z,.008,.134,.151,.117,dark)
  B(.497*sx,z,.022,.113,.128,.061,0x7d7d6e)
 }
 B(0,-.536,.085,1.171,1.819,.194,frame)
 B(0,-.536,.269,1.192,1.842,.036,arm,cornice)
 B(0,.289,.11,.949,.091,.128,0x5da088)
 for(let m of duo){
  B(m*.598,-.557,.124,.043,1.657,.042,dark)
  for(let v of [-1.245,-.89,.089])B(m*.598,v,.137,.056,.048,.046,0x596158)
  B(m*.284,-1.162,.246,.12,.132,.167,wire)
  overheadBar(m*.284,-1.191,.361,m*.067,-.354,2.716,.058,arm)
  B(m*.119,-.284,2.698,.054,.084,.102,dark)
 }
 // 槽钢立柱在靠后的转点接斜肩，折向前梁后再托起篮板。
 // 角色的碰撞高度为 3.11，保留篮板下方通行余量。
 const lift=.307
 B(0,0,.297,.184,.201,2.292+lift,post)
 B(0,-.079,.308,.157,.162,2.27+lift,wire)
 B(0,.021,.313,.269,.317,.11,frame)
 lettering(0,.126,1.622,'金陵体育',.574,.133,0x985447,true)
 at(0,0,0,()=>{
  overheadBar(0,-.344,2.444,0,.731,2.926,.169,frame)
  B(0,1.161,2.837,.174,.966,.174,arm)
  B(0,.722,2.826,.207,.109,.186,frame)
  for(let m of duo){
   B(.106*m,-.306,2.416,.051,.094,.079,0x434845)
   at(m*.096,1.26,m*H,()=>{
    lettering(-.038*m,.016,2.927,'金陵',.314,.137,0x8e4936)
    B(-.046*m,.027,2.858,.311,.028,.019,0x8e4936)
   })
   B(.094*m,.811,2.994,.076,.104,.076,wire)
   overheadBar(0,1.051,2.952,.666*m,1.57,3.027,.047,wire)
   overheadBar(.086*m,.798,3.024,.717*m,.867,3.068,.049,wire)
   overheadBar(.717*m,.867,3.068,.717*m,1.036,3.862,.047,wire)
   overheadBar(.717*m,1.036,3.862,.717*m,1.574,3.915,.053,wire)
   for(let h of [2.943,3.876]){
    B(.717*m,1.57,h,.11,.094,.093,0x3c6054)
    B(.717*m,1.508,h+.019,.059,.045,.062,metal)
   }
  }
  const z=1.631
  B(0,z,2.886,1.837,.079,1.218,edge)
  B(0,z-.051,2.937,1.766,.037,1.123,0xcccac2)
  B(0,z+.051,2.934,1.747,.04,1.128,enamel)
  B(0,z+.084,2.993,.633,.045,.468,edge)
  B(0,z+.108,3.036,.526,.027,.376,enamel)
  B(0,z+.138,2.908,.186,.077,.164,0xb45b3b)
  B(0,z+.208,3.021,.121,.179,.053,0x973e29)
  for(let t of duo){
   B(t*.061,z+.185,2.941,.036,.042,.033,metal)
   overheadBar(t*.061,z+.169,2.93,t*.177,z+.593,3.055,.018,0x97482d)
  }
  ring(0,z+.507,3.041,.236,.032,.033,0xa44229,0,14)
 },lift)
}

function northCourtRailings(){
 // 球场北面的窄水泥坐台和绿漆铁栏在两代场地照片里位置一致。
 // 球架背后的上横杆和中横杆之间敞开，竖杆只在下方。东边的栏杆在出入口折弯下去。
 function run(x,z,length,a,north=false){
  at(x,z,a,()=>{
   let ink=0x28664e,cap=0x39775c,lip=north?.254:.079,top=lip+1.057
   let cnt=round(length/2.247)
   if(north){
    B(0,0,.001,length,.528,.223,0x8d887c,stone)
    B(0,0,.219,length+.014,.549,.044,0xa39f92,cornice)
    for(let j=1;j<cnt;j+=2)B(length*(j/cnt-.5),0,.033,.024,.536,.209,0x736f67)
   }
   for(let j=0;j<=cnt;j++){
    let u=length*(j/cnt-.5)
    B(u,0,north?.251:.017,.063,.074,top-(north?.251:.017)+.013,ink)
    B(u,0,lip-.016,.109,.121,.079,0x3c5445)
   }
   for(let t of [.061,.818,1.056])B(0,0,lip+t-.024,length+.021,.054,.048,t>1?cap:ink)
   B(0,0,lip+.073,length-.107,.041,.734,ink,52,.958)
   for(let s of duo){
    let x=s*length*.5
    B(x,0,top-.062,.077,.076,.079,cap)
    B(x*.9996,0,top-.018,.053,.06,.049,cap)
    B(x,0,top-.294,.079,.088,.071,0x4d694f)
   }
  })
 }
 for(let [a,b] of [[299.238,319.711],[323.667,339.817],[349.261,361.26],[366.476,386.657]])run((a+b)*.5,-763.396,b-a,0)
 for(let [a,b] of [[299.237,319.688],[323.672,343.712],[350.918,361.61],[365.744,386.656]])run((a+b)*.5,-781.138,b-a,0,true)
 for(let [a,b]of [[-781.126,-774.331],[-770.513,-763.42]])run(386.684,(a+b)*.5,b-a,H)
 // 东边出入口这两段有圆角扶手，端头可见铰接处与管口。
 at(386.684,-772.422,H,()=>{
  for(let s of duo){
   let x=1.931*s
   B(x,0,.043,.097,.117,1.014,0x23563d)
   overheadBar(x,0,1.04,x+.073*s,0,1.137,.084,0x327153)
   B(x+.196*s,0,1.095,.266,.085,.087,0x31694e)
   for(let j of [.209,.827]){
    B(x,.066,j,.102,.074,.097,0x514f3d)
    B(x,.119,j+.019,.048,.041,.062,0xb49558)
   }
  }
 })
}

function northCourtExercise(){
 // 从知行楼俯瞰，跑道南弯的东角有一条浅色铺装。树两边各有一组器械。
 const pad=383.083,mid=-787.814
 rect(pad,mid,5.821,12.894,'#cec4ad',0,.293)
 rect(pad,mid,5.619,12.497,'#d8ceb8',0,.231)
 for(let j=-3;j<=3;j++)rect(pad,mid+1.642*j,5.599,.088,'#a69f89')
 for(let s of duo)rect(pad+s*.996,mid,.081,12.428,'#bcb29f')
 reserve(374.652,-785.417,22.62,7.918)
 // 高架沿南北向跨两节。黑色接头和黄色横格在《未时》远景里都分得开。
 const blue=0x315e98,yellow=0xe4b54c,end=0x263537,stem=0x264e77
 at(367.659,-785.011,0,()=>{
  soft(0,0,1.468,5.621,0,.47)
  for(let sx of duo){
   let x=sx*.433
   for(let k of [-1,0,1]){
    let z=k*2.536
    B(x,z,.003,.287,.286,.089,0x89877b,stone)
    B(x,z,.069,.117,.122,2.408,blue)
    B(x,z,.083,.156,.153,.223,stem)
    B(x,z,2.446,.126,.132,.072,k?0xcca854:end)
    for(let t of [2.059,2.237])B(x,z,t,.131,.132,.106,end)
   }
   for(let z of [-1.268,1.268]){
    B(x,z,2.273,.061,2.429,.063,yellow)
    B(x,z,2.083,.056,2.128,.053,yellow)
    for(let q of duo){
     B(x,z+q*1.184,2.259,.075,.24,.083,end)
     B(x,z+q*1.045,2.091,.055,.054,.219,yellow)
    }
   }
  }
  for(let j=-6;j<=6;j++){
   let z=j*.393,c=j%3===1?0xa88749:yellow
   B(0,z,2.269,.808,.051,.052,c)
   for(let s of duo)B(s*.39,z,2.256,.108,.079,.076,end)
  }
 })
 // 高杠另一侧可见三道蓝色弯头和两段黄杆。尺寸按地面透视收短。
 at(376.86,-786.36,0,()=>{
  soft(0,0,.623,4.116,0,.478)
  for(let j of [-1,0,1]){
   const z=j*1.882
   B(0,z,.008,.247,.249,.106,0x89877b,stone)
   B(0,z,.068,.109,.118,2.093,blue)
   B(0,z,.081,.159,.163,.191,stem)
   B(0,z,1.516,.124,.14,.219,end)
   for(let s of duo){
    if(s*j>0)continue
    let x=s*.124
    overheadBar(0,z,2.127,0,z+x,2.269,.104,blue)
    B(0,z+s*.168,2.222,.121,.102,.095,end)
   }
  }
  for(let s of duo)B(0,.941*s,2.241,.059,1.527,.061,yellow)
 })
}

function northCourtVerges(){
 // 操场西南和东南草地各有一株窄冠乔木，枝下露出刷白的树干。
 for(let [x,z,h,t] of [[320.343,-785.175,9.272,.473],[373.26,-785.031,10.644,.323]]){
  busy.push([x,z,2.243])
  treeCount++
  const growth=crownRoot(x,z,2.14,t)
  B(x,z,.006,.293,.296,1.046,0xe8e7df,stone)
  B(x,z,1.051,.264,.257,h*.673,0x594635)
  B(x,z,h*.723,.137,.167,h*.201,0x66503d)
  for(let j=0;j<9;j++){
   let a=j*2.399+x*.34,u=.892+.473*sin(a*.73+z),k=1.181-.052*j
   let x1=x+cos(a)*u*k,z1=z+sin(a)*u*k,y=h*(.401+.051*j)
   overheadBar(x,z,y-.942,x1,z1,y+.314,.104,0x735141)
   B(x1,z1,y-.444,1.474*k,1.505*k,1.489,0xe4e7df,leaf,t+.047*sin(a))
   B(x1-.102,z1+.089,y+.463,1.297*k,1.29*k,1.381,0xf4f3e9,leaf,t+.069*cos(a))
  }
  B(x,z,h*.451,1.916,1.961,h*.274,0xe4e8db,leaf,t)
  B(x,z,h*.701,1.625,1.784,h*.201,0xf4f4e9,leaf,t+.041)
  B(x,z,h*.829,1.215,1.246,h*.139,0xfaf8f1,leaf,t-.023)
  crownTips(growth)
 }
 // 知行楼西望的照片中，最西篮板外还有一根白色双球灯柱。
 at(303.471,-782.528,.06,()=>{
  B(0,0,.014,.272,.255,.336,0xb4aea1,stone)
  B(0,0,.279,.129,.126,4.128,0xe5e0d4)
  for(let s of duo){
   overheadBar(0,0,4.297,s*.311,0,4.571,.062,0x64625a)
   B(s*.34,0,4.471,.214,.217,.224,0xf4f2df,bulb)
   B(s*.34,0,4.405,.149,.153,.317,0xf4f2df,bulb)
  }
  lamps.push([303.471,4.594,-782.528])
 })
}
// 南门外面是两间白房和石墙。向里是道闸与蓝帘岗亭，通往知行楼的主路从中间穿过。
// 干将路一侧围墙的走向参考全景，亮色旧广告牌未沿用。保留东侧小路和人行通道。
function northGateCourt(){
 const ivory=0xf2f1ed,iron=0x394950,alum=0xbfc7c9,steel=0x6b737d
 function railing(x,z,w,h,col=ivory){
  for(let y of [.112,h-.127])B(x,z,y,w,.092,.086,col)
  B(x,z,.179,w-.145,.074,h-.266,col,25)
  for(let s of duo){
   B(x+s*(w*.5-.053),z,.084,.093,.124,h-.094,col)
   B(x+s*(w*.5-.053),z,0,.197,.328,.118,iron)
  }
 }
 // 西侧石墙折向院内，东侧白墙上有成片常绿藤叶，尽端为阶梯压顶。
 at(-16.61,-4.651,H,()=>{
  cover(0,0,9.371,.589,0,.612)
  B(0,0,0,9.375,.555,2.438,0xc7bfae,stone)
  B(0,0,2.427,9.405,.606,.169,0xe2dacf,cornice)
  for(let j=0;j<5;j++){
   let x=-3.712+j*1.864
   B(x,.295,.067,.032,.044,2.327,0xaaa293)
   B(x,-.756,0,1.911,1.028,1.441+j%3*.127,0x538339,pine)
  }
  for(let y of [.713,1.568])B(0,.301,y,9.329,.065,.045,0xada597)
 })
 function ivy(a,b,z,jog){
  let len=b-a,m=(a+b)*.5
  cover(m,z,len,.648,0,.737)
  B(m,z,0,len,.483,.373,0x908e85,stone)
  B(m,z,.362,len,.391,1.615,0xe3e1d9,stone)
  B(m,z,1.972,len+.06,.469,.133,iron,cornice)
  for(let i=0,n=ceil(len/3.4);i<n;i++){
   let x=a+(i+.5)*len/n,k=(5*i+3)%7
   B(x,z-.258,1.412,len/n+.022,.717,.934+k*.041,0x446b3f,pine)
   B(x,z+.046,1.868,len/n+.033,.715,.588+k*.031,i%2?0x4a7a41:0x558343,pine)
   B(x+.112,z+.247,1.373,len/n-.517,.325,.679+k*.053,0x497641,pine)
   for(let j=0;j<3;j++){
    let h=.263+.138*((i+j*5)%6)
    B(x+(j-1)*.708,z+.382,1.574-h,.392,.164,h+.301,0x598b4c,pine)
   }
  }
  if(jog)for(let i=0;i<3;i++){
   B(b+.428+.829*i,z,0,.837,.476,2.043+.367*i,ivory,stone)
   B(b+.428+.829*i,z,2.043+.367*i,.881,.542,.119,iron,cornice)
  }
 }
 ivy(16.927,36.311,-.263,true)
 ivy(47.406,72.278,.428,true)
 // 侧墙藤蔓攀进东侧校名墙的一角；小铁门在柱子和石墙之间。
 for(let i=0;i<6;i++){
  let x=15.941+i*.223,z=.115+i*.007
  B(x,z,4.032-.083*(i%3),.283,.387,.166+.171*(i%3),i%2?0x496c37:0x466a32,pine)
  if(i>1)B(x,z+.115,3.443-.296*(i%2),.141,.086,.607+.31*(i%2),0x52773d,pine)
 }
 for(let [x,y,h,d] of [[16.843,2.276,1.577,.81],[17.264,2.127,1.651,.732],[17.751,1.792,1.603,.687],[18.314,1.708,1.253,.633]]){
  B(x,-.211,y,.714,d,h,0x456d3d,pine)
  B(x+.147,.027,y+.116,.588,.441,h*.726,0x56823c,pine)
 }
 at(7.286,-.151,0,()=>railing(0,0,1.714,1.886,iron))
 at(-8.074,-1.132,H,()=>railing(0,0,1.852,1.603,iron))
 for(let j=0;j<4;j++){
  let z=-5.601+j*2.123
  at(-3.214,z,H,()=>railing(0,0,2.083,.941))
  B(-3.214,z+.991,.939,.113,.112,.074,ivory)
 }
 // 蓝卷帘岗亭与抬起的道闸。位置按生态港启用后内移约十米处理。
 at(-5.171,-8.505,0,()=>{
  cover(0,0,2.69,3.219)
  B(0,0,0,2.384,2.817,.214,0x8c8981,stone)
  B(0,0,.204,2.255,2.646,2.438,0xd5d5cf)
  B(0,0,.944,2.287,2.679,1.661,0x354e57,curtain,.82)
  for(let s of duo){
   B(s*1.166,0,1.133,.087,2.517,.923,0x4879ad,sash,.26)
   B(s*1.189,-.323,1.968,.091,1.986,.626,0x397bcb)
   B(0,s*1.352,1.917,2.145,.062,.674,0x4792d9)
   B(0,s*1.382,1.859,2.156,.075,.073,0x87abc8)
   for(let k of duo)B(s*1.097,k*1.306,.093,.107,.123,2.606,alum)
  }
  B(0,0,2.605,2.531,2.942,.188,alum,cornice)
  B(0,0,2.789,2.341,2.783,.117,ivory,roof)
  // 路边近照可见蓝帘下露出一截玻璃，收费板朝车行道，浅色排水管绕过外上角。
  for(let y of [.903,1.896,2.582])B(.007,1.366,y,2.194,.073,.05,alum)
  B(1.19,0,.932,.091,.062,1.661,alum)
  B(1.202,.128,.123,.079,2.146,.747,0x2457a0)
  at(1.245,.647,H,()=>{
   lettering(0,0,.552,'P',.53,.452,ivory)
   for(let j=0;j<6;j++)B(.451-.216*j,.004,.326,.051,.017,.034,ivory)
  })
  for(let j=0;j<4;j++)B(1.243,-.311,.291+j*.125,.028,.994,.029,0x96c1e8)
  B(1.089,1.453,.192,.087,.087,1.892,alum)
  overheadBar(1.089,1.453,2.078,.948,1.453,2.364,.085,alum)
  B(.948,1.417,2.318,.123,.149,.128,steel)
  B(1.714,0,0,.457,.574,1.469,steel,stone)
  B(1.714,0,1.318,.481,.596,.191,0x35393e)
  B(1.72,.303,1.367,.358,.047,.089,0xea6e3c,bulb,.624)
  B(1.784,.066,1.499,.127,.128,3.488,ivory)
  for(let j=0;j<4;j++)B(1.785,.064,1.773+.902*j,.137,.144,.297,0xb73830)
 })
 for(let x of [3.699,5.239]){
  B(x,-8.711,0,.324,1.708,.962,steel)
  B(x,-8.711,.96,.338,1.733,.124,alum,cornice)
  B(x,-8.193,1.065,.241,.357,.112,iron)
  B(x,-7.839,.752,.179,.073,.069,0x82c98f,bulb,.72)
 }
 // 校园道路牌上用色块标出四个图标，下排小字简化处理。
 at(-4.827,-13.416,0,()=>{
  const ink=0x31393d,rim=0x963938
  B(0,0,0,.078,.078,2.911,steel)
  B(0,0,1.845,1.112,.061,1.737,ink)
  B(0,.036,1.88,1.038,.013,1.665,0xeae9e1)
  lettering(0,.046,3.382,'校园道路',.927,.181,ink)
  for(let i=0;i<4;i++){
   let x=i%2?.255:-.255,y=i>1?2.512:2.986
   B(x,.059,y-.133,.397,.032,.266,rim)
   B(x,.059,y-.196,.266,.031,.393,rim)
   B(x,.079,y-.113,.328,.02,.226,i===3?0x314a8d:ivory)
   B(x,.078,y-.162,.222,.021,.324,i===3?0x314a8d:ivory)
   if(i===1)lettering(x,.091,y,'20',.264,.197,ink)
   else{
    overheadBar(x-.134,.113,y+.137,x+.134,.113,y-.137,.033,rim)
    if(i===3)overheadBar(x-.134,.113,y-.137,x+.134,.113,y+.137,.033,rim)
    else B(x,.097,y-.021,.203,.012,.042,ink)
   }
  }
  for(let y of [1.983,2.069,2.155])B(.003,.056,y,.767,.017,.026,steel)
 })
 // 入口蓝底停车牌与成对球灯。右侧门房背后留出向东绕行的口。
 at(5.786,-12.38,0,()=>{
  B(0,0,0,.101,.101,2.197,steel)
  B(0,0,2.132,.763,.097,.894,0x2f61a2)
  lettering(0,.069,2.664,'P',.502,.651,ivory)
  B(0,.079,2.284,.486,.045,.051,ivory)
 })
 for(let s of duo){
  let x=s*5.609
  B(x,-18.491,0,.228,.224,.674,iron)
  B(x,-18.491,.642,.117,.113,3.259,iron)
  B(x,-18.491,3.703,1.215,.121,.133,iron)
  for(let i of duo){
   B(x+i*.523,-18.491,3.811,.172,.176,.169,steel)
   B(x+i*.523,-18.491,3.97,.356,.362,.347,0xfff4d4,bulb,.64)
  }
 }
}

// 西门浅灰色挑檐横跨巷口，北面较低的一片灰蓝顶靠着栏杆。
// 屋面轮廓据卫星，檐下立柱、梁、灯及内收门扇的样式为推定。
function northWestCover(){
 const steel=0x465456,bar=0x66716e,rim=0xcdcabc,base=0x8b8a7f,glass=0xdfe8e6
 function shelter(cx,cz,w,d,high){
  const h=high?4.553:3.711,rail=high?0x5e6764:0x576c6e,skin=high?0x92948e:0x77909b
  const step=high?.147:.093,n=high?4:3
  at(cx,cz,0,()=>{
   cover(0,0,w,d,0,.354)
   B(0,0,h-.178,w,d,.203,high?rim:0xbec7c4,cornice)
   B(0,0,h-.197,w-.477,d-.549,.047,high?0x9c9e97:0x8c9a97)
   for(let t of duo){
    // 薄侧檐和端头压边，近墙的柱脚避开两条南北向路。
    B(t*(w*.5-.017),0,h-.218,.127,d+.153,.324,rail,cornice)
    B(0,t*(d*.5-.073),h-.232,w+.122,.187,.257,high?0x777e78:0x576a70,cornice)
    B(0,t*(d*.5-.067),h-.031,w+.146,.214,.099,high?0xdfdcd1:0x93a8b0)
   }
   // 垂脊沿进深放置，浅坡面有压缝和窄滴水边。
   for(let j=0;j<n;j++){
    let span=w*(1-j/n),y=h+.017+step*j
    B(0,0,y,span-.018,d+.211,step+.012,skin,roofFelt)
    for(let t of duo){
     B(t*(span*.5-.083),0,y+.014,.148,d+.264,step+.031,rail)
     B(0,t*(d*.5+.093),y+.005,span-.052,.083,step,high?0xabaea7:0x768d92)
    }
   }
   B(0,0,h+step*n+.024,.422,d+.352,.125,rail,roof)
   const posts=high?[-4.08,4.066]:[cx-3.744,cx+3.749],front=high?1.501:1.436,back=high?-2.053:-2.217
   for(let x of posts){
    B(x-cx,0,h-.438,.226,d-.286,.262,steel)
    for(let z of [front,back]){
     const u=x-cx,v=z-cz,s=z>0?1:-1
     B(u,v,.012,.318,.363,.263,base,stone)
     B(u,v,.264,.175,.214,h-.54,steel)
     B(u,v,h-.839,.235,.239,.522,bar)
     B(u,v,.264,.205,.235,.278,bar)
     overheadBar(u,v,h-(high?1.315:.712),u,v+s*(high?1.853:.891),h-.397,.098,steel)
     overheadBar(u,v,h-.921,u*.714,v,h-.364,.097,rail)
    }
   }
   for(let z of [front,back]){
    B((posts[1]+posts[0])*.5-cx,z-cz,h-.397,posts[1]-posts[0],.223,.224,rail)
   }
   for(let v of [-.366,0,.366]){
    B(0,d*v,h-.331,w-.471,.13,.157,bar)
    for(let side of duo){
     const u=w*side*.218
     B(u,d*v,h-.405,1.057,.186,.103,steel)
     B(u,d*v,h-.469,.913,.157,.074,0xffedce,bulb,.683)
    }
   }
   if(high)for(let s of duo){
    // 细槽悬在两根题字柱后，原有柱灯留在雨檐内。
    B(3.493*s-cx,-cz,h-.336,.602,.609,.171,bar)
    B(3.493*s-cx,-cz,4.168,.17,.179,.183,steel)
   }
  })
 }
 shelter(-.305,.652,10.007,10.644,true)
 shelter(-10.157,-.386,8.964,7.929,false)
 // 北面矮栏余下的一段窄顶接在蓝棚外。
 B(-17.527,-1.046,2.747,5.942,2.308,.155,0xd9dace,cornice)
 B(-17.527,-1.047,2.888,5.997,2.331,.082,0x888f89,roofFelt)
 for(let x of [-14.799,-20.036])B(x,-1.916,.015,.131,.153,2.736,steel)
 // 门岗窗下不做出挑台阶。雨棚下仅在栏边摆一张短凳。
 for(let x of [-11.983,-10.587,-9.158]){
  B(x,-.646,.014,.138,.421,.388,bar)
  B(x,-.431,.384,.108,.085,.514,steel)
 }
 for(let i=-1;i<=1;i++)B(-10.557,-.658+i*.15,.398,3.128,.137,.068,0x836549)
 for(let i=0;i<2;i++)B(-10.574,-.423,.599+.167*i,3.096,.079,.127,0x745a44)
 // 东侧看门岗，柜台在窗扇下缘，窄窗与双扇分开。
 at(6.91,-2.549,PI,()=>{
  B(.958,.125,1.132,2.347,.292,.107,rim,cornice)
  for(let j of [-1,0,1])B(.958+j*.995,.132,1.225,.073,.121,1.373,glass)
  B(.958,.158,2.244,2.101,.134,.062,glass)
  B(-1.651,.155,1.283,.081,.109,.338,0xd6c7a1)
  B(.053,.106,2.681,4.942,.215,.127,0x6f7977)
 })
 at(6.91,1.663,0,()=>{
  B(.045,.169,1.095,5.109,.438,.154,base,cornice)
  B(0,.162,2.188,4.797,.083,.073,glass)
  for(let x of [-2.273,-1.516,-.759,0,.759,1.516,2.273])B(x,.152,1.214,.074,.097,1.347,glass)
  B(.053,.144,2.632,5.203,.359,.11,0x586a6b)
  B(.053,.343,2.658,5.197,.075,.122,0xb8bdb1)
 })
}
function northWestLane(){
 // 面向墙外的西面。门洞南边有两块彼此分开的浅平顶和红瓦顶。
 const c=0xe9e5d9,t=0xaba499,b=0x405b54
 for(let s of duo){
  B(3.489*s,0,0,1.103,1.346,3.46,c,stone)
  B(3.489*s,0,.017,1.182,1.477,.562,0x7d7872,stone)
  B(3.489*s,0,3.441,1.314,1.523,.236,0x9e9d95,cornice)
  B(3.489*s,0,3.677,.539,.558,.388,0xf8e6bd,bulb,.64)
  B(3.489*s,0,4.062,.631,.66,.111,0x53625e)
  B(s*3.491,.687,.708,.665,.098,2.38,s===1?0x865944:0x7f3330,stone)
  B(s*3.491,.758,2.771,.551,.054,.093,0xeec393)
  B(s*3.491,.747,.834,.518,.046,.055,0xeec393)
  lettering(s*3.49,.758,1.817,s<0?'苏州大学':'北区西门',1.735,.412,0xffefd1,true,false,s<0)
  // 按门宽示意两扇向内收起的铁门。门端不到纵向路缘，门洞仍可双向通行。
  at(s*2.811,-1.529,H,()=>{
   for(let y of [.264,.639,1.947])B(0,0,y,2.534,.097,.105,b)
   B(0,0,.713,2.411,.087,1.311,b,25)
   B(0,0,.352,2.503,.083,.277,0x48605a)
   for(let q of duo)B(q*1.211,0,.186,.113,.124,1.988,b)
   B(1.078,0,.012,.204,.137,.223,0x353b39)
   B(.925,-s*.068,.984,.162,.107,.168,0x9d9586)
   for(let y of [.398,1.76])B(-1.179,s*.085,y,.264,.186,.135,0x657069)
  })
 }
 // 北面的矮墙、间断的金属栏片和窄顶。
 B(-12.641,-.035,0,17.113,.589,.681,t,stone)
 for(let k=0;k<6;k++){
  let x=-5.327-k*2.848
  B(x-1.379,-.032,.664,.392,.595,1.969,c,stone)
  B(x-1.379,-.037,2.602,.562,.696,.181,t,cornice)
  for(let j=-2;j<=2;j++)B(x+j*.493,-.022,.671,.091,.161,1.603,b)
  for(let y of [.781,2.148])B(x,-.019,y,2.869,.189,.117,0x597067)
 }
 northWestCover()
 at(6.91,-.445,0,()=>{
  const w=5.331,d=4.202
  cover(0,0,w,d)
  B(0,0,.004,w,d,3.098,c,stone)
  B(0,0,.027,w+.087,d+.081,.57,0x888785,stone)
  edges(w,d,(l,i)=>{
   if(i===2){
    B(-1.3,.043,.11,1.087,.119,2.397,b,screenWall)
    B(.955,.049,1.233,2.065,.126,1.354,0x455762,sash,.47)
   }else if(i!==1){
    B(0,.059,1.211,l-.669,.137,1.361,0x455762,curtain,.49)
    for(let j of duo)B(.139*l*j,.144,1.165,.086,.093,1.515,0xdadacb)
    B(0,.103,1.113,l-.476,.285,.13,t,cornice)
   }
  })
  terrace(w,d,3.194,0xe8e6d9,0x5b6064,0,roofFelt)
  B(0,0,3.481,w-1.077,d-1.048,.073,0x777771,roofFelt)
 })
 at(13.708,-.168,0,()=>{
  cover(0,0,7.054,3.995)
  B(0,0,0,7.054,3.995,2.883,0xe6dcca,stone)
  B(0,0,.069,7.115,4.053,.36,0xaba190,stone)
  for(let s of duo)at(0,1.998*s,s===1?0:PI,()=>{
   for(let i of [-1,0,1])
    B(i*2.133,.065,i===s?.082:1.163,i===s?1.139:1.375,.142,i===s?2.349:1.198,0x555d5f,i===s?screenWall:sash,.31)
  })
  serviceRidge(7.112,4.115,2.882,.997,0xe9d9c6,0xc57048,0x904631,5)
 })
}

// 西侧把门卫室、原有栅栏分别接向场外住宅和院落。范围据手绘及校界，墙高、墙色示意。
// 云端下的北区，最西篮架以北，墙脚一小片蓝灰顶藏在树冠下。
function northFenceShelter(){
 const frame=0x626f71,light=0xa2b3b2,seat=0x665443
 rect(301.842,-787.92,3.797,11.502,'#c3bbae',0,.324)
 reserve(302.151,-788.615,4.315,12.744)
 at(301.883,-789.752,H,()=>{
  const w=5.791,d=3.798,h=3.692,half=w*.5
  cover(0,0,w,d,0,.574)
  // 南北向过人，在墙边留短凳。薄板逐级抬升，斜撑在两端。
  for(let j=0;j<6;j++){
   let z=d*.5-(j+.5)*d/6,y=h+.083*j
   B(0,z,y,w+.218,d/6+.017,.11,j%2?0x5e808b:0x577987,roofFelt)
   for(let q of [-2,-1,0,1,2])B(w*q*.223,z,y+.098,.057,d/6+.024,.067,0x829ba3)
  }
  for(let s of duo){
   B(0,s*(d*.5-.076),h+(s<0?.376:-.087),w+.241,.157,.211,light)
   let x=s*(half-.309)
   for(let q of duo){
    let z=1.566*q
    B(x,z,.009,.271,.267,.083,0x959384,stone)
    B(x,z,.091,.112,.11,h+(q<0?.311:-.151),frame)
    B(x,z,.091,.147,.147,.164,0x8b9698)
   }
   overheadBar(x,1.81,h-.068,x,-1.78,h+.374,.132,frame)
   overheadBar(x,1.566,2.921,x,.827,3.774,.089,frame)
   overheadBar(x,-1.566,3.093,x,-.844,3.962,.089,frame)
   for(let k of [-1,1])B(s*1.284,k*.899,h+(k<0?.175:-.034),2.697,.11,.119,frame)
  }
  for(let k of [-1,0,1])B(k*1.331,-1.427,.015,.126,.411,.383,frame)
  for(let k of [-1,0,1])B(.023,-1.413+.127*k,.395,3.383,.105,.081,seat)
  B(.012,-1.597,.702,3.317,.109,.177,0x77634c)
  for(let q of duo)B(q*1.346,-1.589,.344,.09,.092,.489,frame)
 })
 // 低平行杆的位置按墙前亮线估计，不挡从树下走向球场的通道。
 for(let x of [303.076,303.734]){
  for(let q of duo){
   B(x,-785.417+q*.971,.011,.238,.232,.097,0xa39f92,stone)
   B(x,-785.417+q*.971,.104,.073,.079,.858,frame)
  }
  B(x,-785.417,.916,.077,2.252,.089,0x999e94)
 }
 for(let [x,z,h,t] of [[296.836,-789.72,13.966,.254],[297.452,-797.551,14.927,.396],
  [296.877,-806.547,12.793,.338],[298.106,-819.318,13.841,.426],[296.479,-849.259,13.515,.291]])northDormShadeTree(x,z,h,t)
}
function northGateShade(){
 // 铺到西侧转角，消去门外半圆形土斑，不改变原有路网。
 rect(247.028,-759.013,4.023,6.023,'#b7b1a2',0,.143)
 rect(247.112,-759.005,4.195,5.298,'#9e9b93',0,.153)
 // 门外窄巷只种靠西一侧，沿校界的转角以及门口均留开。
 for(let [x,z,w,d] of [[246.912,-775.064,2.766,20.337],[246.912,-745.536,2.766,16.231],
  [266.324,-749.318,1.563,7.286],[270.624,-754.097,9.871,1.244],[273.392,-763.734,10.51,1.137]]){
  reserve(x,z,w+.181,d+.212)
  rect(x,z,w,d,'#89965b',0,.365)
  if(w<d)B(x+w*.5-.061,z,.015,.148,d,.125,0xa8a38f,stone)
  else B(x,z+(z<-760?1:-1)*(d*.5-.066),.015,w,.163,.147,0xaaa596,stone)
 }
 for(let [x,z,h,t] of [[246.957,-766.49,9.832,.39],[247.014,-774.011,10.195,.283],
  [246.963,-781.517,8.538,.451],[247.015,-751.151,9.443,.391],[247.023,-743.443,8.755,.322],
  [266.455,-748.297,13.944,.273],[267.169,-753.766,13.612,.319],[274.934,-753.927,15.49,.378],
  [268.656,-763.824,12.497,.291],[276.561,-763.973,14.803,.376],[290.317,-763.818,13.608,.291],
  [267.014,-739.276,12.498,.459],[266.241,-766.302,10.318,.279]])northDormShadeTree(x,z,h,t)
 for(let [x,z,size] of [[246.887,-765.461,1.611],[246.71,-768.138,1.818],[246.866,-771.283,1.546],
  [247.117,-780.189,1.331],[246.932,-770.032,1.793],[246.866,-781.995,1.939],
  [246.866,-752.697,1.37],[246.929,-750.039,1.581],[246.99,-748.223,1.24],
  [246.915,-746.112,1.808],[246.676,-742.088,1.649],[266.433,-747.117,1.668],
  [266.68,-749.433,1.412],[266.354,-751.218,1.291],[268.734,-754.029,1.051],
  [273.638,-753.884,1.256],[275.097,-754.124,1.271],[270.642,-763.733,1.038],
  [272.935,-763.87,1.142],[275.848,-763.766,1.069]])bush(x,z,size,z<-763?0x51763e:0x61833f)
 // 北面有栏杆的一侧停两辆小车，离主路内缘留出通道。
 parkedCycle(257.223,-769.286,H-.172,0x576566)
 parkedCycle(257.272,-772.042,H+.059,0x843e3c,true)
 // 北区西门：红白道闸、石墩防撞柱、消防栓、低矮暖光柱灯与北侧斑马线
 northBoomBarrier(258.67,-756.49,-H,3.6)
 northStoneBollard(253.4,-756.3)
 northStoneBollard(253.4,-757.5)
 northStoneBollard(253.4,-761.8)
 northHydrant(258.1,-763.3)
 northBollardLight(254.2,-762.7)
 northBollardLight(254.2,-755.3)
 cross(262,-764.8,6.1,H,6)
 // 北区南门（干将东路178号）：门牌铭牌、道闸、P标牌、垃圾桶、消防栓与暖光柱灯
 northAddressPlaque(401.2,-671.5,0)
 northBoomBarrier(399.16,-677.36,0,3.6)
 northPSign(403.5,-676.8,0)
 northHydrant(401.6,-679.2)
 northDualBin(401.8,-682.4,-H)
 northBollardLight(391.4,-673.2)
 northBollardLight(400.8,-673.2)
 // 北区南门东侧「苏州大学」校名石墙柔和暖光地埋洗墙灯（step_34_shot_1.png）
 for(let ux of [406.0,408.5,411.0])northGroundUplight(ux,-667.75,.34)
}
function northWestPerimeter(){
 // 门外小巷沿校界走，绕过红顶小屋再向东拐。转弯处不拉直墙。
 rect(251.148,-810.666,5.029,158.952,'#bdb6a9',0,.49)
 rect(251.148,-810.666,4.113,158.283,'#9e9b93',0,.402)
 rect(255.786,-733.664,12.522,5.203,'#bdb6a9',0,.431)
 rect(255.786,-733.664,12.994,4.083,'#9e9b93',0,.397)
 reserve(251.148,-810.666,5.119,159.021)
 reserve(255.786,-733.664,12.625,5.287)
 for(let [a,b] of [[-853.621,-780.195],[-741.768,-737.805]])at(255.747,(a+b)*.5,-H,()=>{
  const len=b-a,n=round(len/4.891),stoneC=0x999891
  cover(0,0,len,.579,0,.533)
  B(0,0,.016,len,.429,.598,stoneC,stone)
  B(0,0,.609,len,.369,1.594,0xd8d4c7,wall)
  B(0,0,2.184,len,.497,.147,0x82847d,cornice)
  for(let i=0;i<=n;i++){
   let x=len*(i/n-.5)
   B(x,0,.044,.384,.581,2.293,0xc9c6b9,stone)
   B(x,0,2.33,.486,.655,.141,stoneC,cornice)
  }
 })
 northGateShade()
}

// 西北角两排横楼在校界外，归入小区。屋顶、阳台与山墙据航拍，背面和层数参照周围住宅。
function northFieldRow(i){
 const w=i?29.747:30.673,d=i?8.537:9.136,f=2.918,base=.331,top=base+6*f
 const wallC=i?0xe7e3d8:0xe7e8e2,cap=0xe9e5da,band=i?0xc9beb2:0xc1c4c2,stoneC=0x888579
 const glass=0x445765,steel=0x717775,roofColor=i?0x505960:0x5b6467
 cover(0,.368,w+.478,d+1.512)
 B(0,0,0,w+.144,d+.156,.469,stoneC,stone)
 B(0,0,.463,w,d,top-.451,wallC,wall)
 // 住宅东山墙露在树冠上。白墙、深灰瓦、窗间灰色窄边，北排中间一道窗略向外凸。
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let y of [3.12,8.98,top-.344])B(0,.048,y,d+.122,.151,.128,band,cornice)
  if(s===1&&!i){
   B(0,.175,.319,2.248,.517,top-.486,0xc0c3bf,stone)
   for(let j=0;j<6;j++){
    let y=base+j*f
    B(0,.536,y+.682,1.708,.175,1.821,0x38494f,sash,.131+(j%3)*.04)
    B(0,.583,y+.497,2.118,.462,.193,cap,cornice)
    B(0,.629,y+2.388,1.893,.385,.166,0x747b77,cornice)
   }
   for(let q of duo)B(q*1.109,.279,.411,.118,.699,top-.433,0xe8e8e3)
   B(0,.401,top-.279,2.687,1.088,.201,0x686969,cornice)
  }else for(let j=0;j<6;j++)for(let q of s>0?duo:[1]){
   let x=2.468*q,y=base+f*j+.859
   B(x,.073,y,1.546,.156,1.445,glass,sash,.153+((j+q+3*i+8)%5)*.11)
   B(x,.137,y-.087,1.717,.283,.093,cap,cornice)
  }
  if(s<0||i)B(0,.054,.113,.183,.177,top-.116,band)
  B(0,.092,top+.237,.855,.191,.462,0x4c5656,screenWall)
  B(0,.163,top+.641,1.06,.361,.085,cap,cornice)
 })
 for(let j=0;j<6;j++){
  let h=base+j*f
  B(0,d*.5+.056,h+.071,w+.11,.193,.119,band,cornice)
  B(0,-d*.5-.052,h+.062,w+.089,.172,.131,band,cornice)
  for(let k=0;k<8;k++){
   let x=(k-3.5)*3.543,light=.121+((k*11+j*5+i*13)%19)*.03
   if([0,3,4,7].includes(k)){
    let shade=j===5&&k%2?0xa6c4cf:cap
    // 单元两端外挑，中央两户阳台并排，部分封入玻璃窗。
    B(x,d*.5+.476,h+.011,3.446,1.066,.963,wallC,stone)
    B(x,d*.5+.491,h+.917,3.46,1.078,1.702,glass,curtain,light)
    B(x,d*.5+.497,h+2.62,3.551,1.205,.256,shade,cornice)
    for(let s of duo)B(x+s*1.672,d*.5+.504,h+.793,.133,1.127,1.891,cap)
    // 玻璃窗扇并排，最上层几户的遮阳板伸出檐口。
    B(x,d*.5+1.058,h+2.29,3.284,.115,.067,cap)
    for(let m of duo)B(x+m*.555,d*.5+1.059,h+.992,.072,.118,1.597,0xe7e9e4)
    if(j===5&&((i+k)%2||k===4)){
     const b=i===k?0x71998d:0x8ea5a9
     B(x,d*.5+1.056,h+2.673,3.674,1.137,.113,b,cornice)
     B(x,d*.5+1.578,h+2.579,3.682,.132,.205,b)
     for(let q of duo)overheadBar(x+q*1.49,d*.5+1.053,h+2.082,x+q*1.49,d*.5+1.566,h+2.608,.066,steel)
    }
    if(j>0&&(k+3*j+i)%5===2){
     B(x,d*.5+1.186,h+.929,3.336,.331,.054,steel)
     for(let q of duo)B(x+q*1.352,d*.5+1.149,h+.889,.071,.459,.081,steel)
    }
   }else{
    B(x,d*.5+.063,h+.817,1.967,.169,1.601,glass,sash,light)
    B(x,d*.5+.168,h+.732,2.132,.304,.092,cap,cornice)
    if(j&&(j+k+i)%3){
     B(x+.746,d*.5+.262,h+.194,.783,.465,.502,0xe2dccd,condenser)
     B(x+.754,d*.5+.264,h+.145,.856,.497,.068,steel)
    }
   }
   B(x,-d*.5-.078,h+.972,1.611,.169,1.314,glass,sash,.196+(k*3+j*7+i)%11*.027)
   B(x,-d*.5-.162,h+.891,1.761,.315,.096,cap,cornice)
  }
 }
 for(let q of duo){
  B(q*(w*.5-.298),d*.5+.166,.084,.124,.137,top-.139,steel)
  at(q*7.085,-d*.5,PI,()=>{
   B(0,.175,.133,1.548,.474,top-.211,band,stone)
   B(0,.443,.203,1.374,.172,2.766,0x3f5353,screenWall)
   B(0,.524,2.977,1.337,.098,.339,glass,sash,.326)
   B(0,.849,3.424,2.494,1.718,.167,cap,cornice)
   B(0,.875,3.586,2.597,1.726,.093,roofColor,roof)
   B(.963,.124,1.637,.461,.172,.473,0x43638a)
   B(0,.708,.016,2.12,1.587,.19,stoneC,stone)
   for(let j=1;j<6;j++)B(0,.426,base+j*f+(j===1?.572:-.021),1.074,.147,j===1?1.336:1.709,0x506265,sash,.263)
  })
 }
 // 低坡灰瓦顶下的雨槽和两组排气短管。
 at(0,0,0,()=>serviceRidge(w+.111,d+.455,top,1.458,wallC,roofColor,0x494f53,7))
 for(let q of duo){
  let x=q*7.089
  B(x,-1.527,top+.648,.984,.873,1.146,0xa3a19a,stone)
  B(x,-1.527,top+1.781,1.125,1.074,.147,0x6b7372,roof)
  B(0,q*(d*.5+.421),top-.046,w+.716,.148,.171,0x596771)
 }
}

// 西门内侧院子在手绘中有一排转角窄屋、一排很长的南北向屋面和两座独立小屋。
// 航拍只能分清深浅屋面。层数、开门位置和檐下构件按旧式低层附房推测。
function northFieldAnnexes(){
 const dark=0x46474c,grey=0x686564,tan=0xbeada0,white=0xe0d8c7,wallC=0xddd5c2
 const stoneC=0x968e81,steel=0x59656a,glass=0x455860
 function shell(w,d,h,c,tile,rise){
  cover(0,0,w+.42,d+.55)
  B(0,0,0,w+.144,d+.139,.469,stoneC,stone)
  B(0,0,.467,w,d,h-.434,c,wall)
  B(0,0,h-.336,w+.225,d+.244,.169,tan,cornice)
  serviceRidge(w,d,h,rise,c,tile,0x554f4a,6)
  for(let s of duo){
   B(0,s*(d*.5+.324),h-.127,w+.418,.136,.152,steel)
   B(s*(w*.5-.237),d*.5+.136,.173,.113,.166,h-.231,steel)
  }
 }
 function windowBay(u,y,wide,v){
  B(u,.071,y,wide,.165,1.502,glass,sash,v)
  B(u,.168,y+.959,wide+.021,.076,.063,steel)
  B(u,.126,y-.093,wide+.216,.293,.113,0xd7d0c2,cornice)
  B(u,.11,y+1.501,wide+.313,.256,.146,tan,cornice)
 }
 function porch(u,c,wide=1.709){
  B(u,.067,.179,wide+.237,.233,2.487,c,stone)
  B(u,.188,.229,wide,.139,2.322,0x415450,curtain,.438)
  B(u,.271,.229,.087,.099,2.301,steel)
  B(u,.274,2.128,wide+.029,.107,.087,steel)
  B(u,.72,3.432,wide+.927,1.536,.137,0x8b8a80,cornice)
  for(let s of duo)overheadBar(u+s*wide*.447,.115,3.079,u+s*wide*.447,1.199,3.437,.062,steel)
  B(u,.671,.013,wide+.639,1.389,.251,stoneC,stone)
  B(u,1.536,.012,wide+.616,.373,.121,tan,stone)
 }
 // 北头短横屋与东南方向的低长翼相交。保留沿西面走到主路的豁口。
 at(282.852,-842.447,0,()=>{
  const w=17.463,d=7.445,h=4.047
  shell(w,d,h,white,grey,1.03)
  at(0,-d*.5,PI,()=>{
   for(let i=-2;i<=2;i++)if(i)windowBay(i*3.373,1.115,2.217,.337+i*.066)
   porch(0,0x98978d,2.159)
  })
  at(0,d*.5,0,()=>{
   windowBay(-6.781,1.079,1.776,.285)
   windowBay(-4.493,1.079,1.772,.137)
   windowBay(7.056,1.053,1.633,.278)
  })
  for(let q of duo)at(w*.5*q,0,q*H,()=>{
   windowBay(.462,1.239,2.548,.427)
   B(-2.396,.153,2.081,.682,.212,.449,steel,screenWall)
  })
 })
 at(284.316,-825.251,H,()=>{
  const w=26.973,d=8.722,h=4.28
  shell(w,d,h,wallC,dark,1.139)
  for(let q of duo)at(0,d*.5*q,q>0?0:PI,()=>{
   for(let k=-3;k<=3;k++){
    let x=k*3.657
    if((q<0&&k===-1)||(q>0&&k===1))porch(x,0xbca88f)
    else windowBay(x,1.203,k%2?1.877:2.317,.229+((k+9)%4)*.079)
    if(k%3===0&&k)B(x,.301,.513,.916,.48,.613,0xd4cdbf,condenser)
   }
  })
  at(-w*.5,0,-H,()=>{
   for(let q of duo)windowBay(2.054*q,1.064,2.256,.285)
   B(0,.087,4.207,1.076,.249,.552,0x564a3e,screenWall)
  })
  B(13.457,0,4.518,1.327,.345,.233,0x76695a,cornice)
 })
 // 操场墙内的狭长浅檐，朝院子开两扇板门。
 at(296.074,-829.722,-H,()=>{
  shell(13.702,4.03,3.096,0xcfb29a,0x8b6251,.741)
  for(let i of [-1,0,1])B(i*4.226,2.104,i?.193:1.443,3.056,.213,i?2.286:1.056,i?0x5e635b:glass,i?screenWall:sash,.31)
  B(0,2.346,2.836,13.92,.662,.111,steel,roof)
 })
 // 南边长屋向院子开门，临路一面留密排窄窗和老式百叶。
 at(271.995,-790.913,H,()=>{
  const w=48.172,d=9.284,h=4.177
  shell(w,d,h,0xceb597,0x685853,1.505)
  for(let q of duo)at(0,d*.5*q,q>0?0:PI,()=>{
   B(0,.073,.373,w,.168,.55,0xa17358,fired)
   for(let i=-6;i<=6;i++){
    let x=i*3.641
    if(q>0&&(i===-4||i===3)){
     porch(x,0xa69482,2.476)
    }else if(q<0&&(i===-3||i===5)){
     B(x,.096,1.281,2.227,.223,1.437,0x586362,screenWall)
     B(x,.166,2.713,2.543,.425,.156,tan,cornice)
    }else windowBay(x,q>0?1.172:1.631,q>0?2.029:1.539,.231+((i+10)%6)*.044)
    if(i%3===-1||i%3===2)B(x+1.742,.112,.016,.364,.345,h-.15,0xdacfba,stone)
   }
  })
  for(let s of duo)at(s*w*.5,0,s*H,()=>{
   for(let q of duo)windowBay(1.991*q,1.261,2.226,.273)
   B(0,.091,4.042,1.014,.267,.818,0x4f4943,screenWall)
  })
 })
 // 两处独立短屋面，一深一浅。院门前空地保持贯通。
 at(290.381,-788.627,0,()=>{
  shell(8.971,9.671,3.473,white,0x8c6b5a,.991)
  at(0,4.835,0,()=>{
   porch(-1.853,0xa59782,1.534)
   windowBay(1.437,1.147,2.35,.334)
  })
  for(let q of duo)at(q*4.486,0,q*H,()=>{
   for(let u of duo)windowBay(u*2.374,1.113,1.861,.203)
  })
 })
 at(283.861,-799.12,0,()=>{
  cover(0,0,5.283,4.981)
  B(0,0,0,5.283,4.981,2.979,0xb67754,fired)
  B(0,0,2.969,5.765,5.421,.189,0xd0bda4,cornice)
  B(0,0,3.153,5.592,5.376,.086,0x666261,roofFelt)
  B(-.759,2.551,.086,2.319,.196,2.38,0x496462,screenWall)
  B(1.491,2.53,1.266,1.286,.135,1.116,glass,sash,.25)
  for(let q of duo)B(q*2.707,0,1.751,.149,2.567,.711,glass,sash,.17)
 })
}

// 运动场以西的校界折向东，北面的两排住宅及车道在苏大北小区内。
// 民居侧用朴素的实墙，南边院门的样式和豁口宽度按小径推测。
function northFieldPrecinct(){
 northCourtVerges()
 northFenceShelter()
 const edge=0xa79e90,cap=0x7b756e,iron=0x42534b
 at(282.453,-893.627,0,()=>northFieldRow(0))
 at(281.956,-862.494,0,()=>northFieldRow(1))
 // 两栋住宅之间的小巷和回车处，与西侧外巷连通。
 rect(273.116,-878.317,44.981,5.221,'#bfb9ad',0,.24)
 rect(273.116,-878.317,44.965,4.186,'#a19e94',0,.25)
 reserve(273.116,-878.317,45.117,5.53)
 for(let [x,z] of [[282.453,-893.627],[281.956,-862.494]]){
  rect(x,z-6.096,29.352,4.947,'#c3bcb2',0,.278)
  rect(265.597,z-6.387,6.239,3.452,'#c3bcb2',0,.28)
  reserve(x,z-6.047,29.452,4.877)
  reserve(265.624,z-6.417,6.258,3.685)
 }
 for(let j=0;j<2;j++){
  let x=273.404+j*14.459
  rect(x,-883.128,11.986,4.765,'#aaa79d',0,.163)
  parkingBays(x,-881.092,4,2.786,4.048,0,-1,0xe5dec8)
  for(let q of duo){
   let u=x+q*1.405
   for(let d of duo)B(u+d*.843,-884.577,.028,.381,.191,.157,0x625e58)
  }
  reserve(x,-883.116,12.068,4.795)
 }
 parkedCycle(297.053,-872.024,.102,0x416b6e,true)
 parkedCycle(296.799,-870.989,-.175,0xa0553c)
 // 校界向东收进两排楼下。给既有的南北道路保留完整路宽。
 function wallRun(x,z,w,a=0){
  at(x,z,a,()=>{
   const n=max(1,round(w/4.127))
   cover(0,0,w,.476,0,.429)
   B(0,0,.009,w,.338,.512,0x9a765e,fired)
   B(0,0,.516,w,.263,1.551,0xd6d0bf,stone)
   B(0,0,2.066,w,.377,.127,cap,cornice)
   for(let i=0;i<=n;i++){
    let u=w*(i/n-.5)
    B(u,0,.079,.337,.419,2.106,0xc8bda3,stone)
    B(u,0,2.173,.422,.489,.156,cap,cornice)
   }
  })
 }
 wallRun(256.549,-853.621,1.613)
 wallRun(283.174,-853.621,32.867)
 // 老墙沿南侧长屋拐到院门，另一段回到篮球场的南边。
 wallRun(273.393,-764.882,12.518)
 wallRun(293.546,-764.882,11.197)
 wallRun(299.165,-773.261,16.758,H)
 for(let s of duo){
  let x=283.307+s*3.612
  B(x,-764.889,.017,.619,.643,2.583,0xcfc5b1,stone)
  B(x,-764.888,2.584,.797,.853,.161,cap,cornice)
  B(x,-764.887,.033,.712,.725,.473,edge,stone)
  B(x,-766.551,.158,.119,3.108,1.677,iron,25)
  for(let y of [.196,1.613])B(x,-766.567,y,.154,3.268,.127,iron)
  B(x,-768.159,.029,.178,.186,1.849,iron)
 }
 // 入口直达小院，在南北两排矮房间可以绕到西门内侧。
 function path(x,z,w,d){
  rect(x,z,w+.417,d+.418,'#a79c89',0,.348)
  rect(x,z,w,d,'#c6b9a3',0,.267)
  reserve(x,z,w+.757,d+.759)
 }
 path(283.312,-772.826,5.287,20.141)
 path(285.929,-783.076,16.793,7.526)
 path(281.756,-792.569,3.381,12.731)
 path(278.514,-816.749,2.283,16.082)
 path(279.447,-795.721,2.349,27.685)
 path(286.822,-804.882,18.97,4.711)
 path(291.738,-820.509,3.199,32.429)
 path(293.25,-843.238,2.478,14.596)
 path(292.51,-837.626,3.945,2.163)
 path(278.527,-850.103,31.224,3.337)
 path(275.992,-828.233,4.037,24.269)
 path(271.793,-835.995,3.393,29.628)
 path(269.451,-822.161,14.648,3.563)
 northFieldAnnexes()
 // 低檐下的排水沟和树池示意。
 rect(297.861,-814.211,.334,14.313,'#8c8779')
 const savedSeed=seed
 seed=110097
 for(let [x,z,h,c] of [[269.325,-831.532,12.821,.375],[271.504,-817.932,9.172,.551],[295.622,-843.483,12.951,.439],[295.108,-800.661,9.813,.066],[287.183,-776.418,8.974,.783],[289.317,-872.852,11.02,.354],[269.374,-872.845,9.651,.633],[280.432,-873.53,9.415,.427],[296.145,-880.699,11.372,.387],[266.694,-884.276,8.558,.643],[287.424,-909.307,9.649,.364]]){
  const prev=treeCount
  tree(x,z,h,c,{crown:.792,trunk:.649})
  if(treeCount>prev){
   const w=round(h*.084*4)*.25*.65+.037
   B(x,z,.042,w,w,1.143,0xe4e2d6,stone)
  }
 }
 // 临住宅小巷的绿化带与外巷的转角。
 for(let u of [268.42,274.535,280.656,286.786,292.847]){
  B(u,-875.242,.02,5.609,.547,.524,0x5f8b44,pine)
  B(u,-875.242,.539,5.173,.467,.219,0x73a246,pine)
 }
 for(let z of [-847.451,-814.796,-775.616]){
  let x=z<-838?268.921:z<-800?295.346:293.819
  rect(x,z,3.596,3.621,'#8c9653',0,.16)
  B(x,z,.017,3.124,3.129,.249,0x779049,pine)
  tree(x,z,z<-838?8.353:9.178,.394,{trunk:.712,crown:.78})
 }
 seed=savedSeed
 // 停车处、院落与墙角不额外生成大树。
 reserve(282.573,-806.465,30.334,84.442)
}

// The west end faces the track. Six floors per the refurbishment notice.
// The roof, metal cap and cable run are visible in the rooftop photograph.
// 2026 年艺术学院照片和 2025 年装修照片可用同一对吊杆、两列百叶与窄窗对正。
// 南门向东偏离楼体中点，外挑板没有落地柱，院徽位于二层中梃。
function northArtPortal(base,F,top){
 const white=0xf3f1eb,mid=0xdad9d3,clay=0xb36046,charcoal=0x36363b,metal=0xa9aeb1
 const fascia=4.104,glass=0x52717d,screen=0x667178
 cover(0,2.238,13.725,4.44,0,.55)
 B(0,.366,base,15.963,.816,fascia-base+.048,clay,fired)
 B(0,.323,.019,16.014,.984,.534,0x8d8c88,stone)
 B(0,.369,fascia,16.118,.939,.212,0x676668,cornice)
 for(let s of duo){
  // 两端窄窗内收，墙面比中间的铝合金玻璃与百叶略浅。
  let x=6.357*s
  B(x,.208,fascia+.131,3.767,.519,top-fascia-.389,white,stone)
  B(s*4.422,.389,fascia+.137,.344,1.011,top-fascia-.382,0xe9e7e2,stone)
  B(s*8.409,.151,fascia+.107,.267,.528,top-fascia-.377,mid,stone)
  for(let j=0;j<6;j++){
   let z=j?.484:.816,y=base+F*j
   B(x,z,y+.881,1.236,.115,1.794,0x3f4746)
   B(x,z+.059,y+.946,1.091,.123,1.676,j?0x546574:0x354655,pane,.287+(j%3)*.253)
   B(x,z+.136,y+.913,.078,.083,1.767,j?metal:0x685c54)
   if(j)B(x,z+.106,y+3.359,3.692,.193,.236,mid,cornice)
  }
  // 室外门洞两侧灰色窄柱，内层暗框，玻璃外另有门把手。
  for(let u of [1.809,3.968])B(u*s,.794,base,u>2?.269:.467,.505,3.586,charcoal)
  B(s*2.959,.769,base,1.704,.286,3.516,0x354857,curtain,.37)
  B(s*2.977,.947,2.826,1.683,.127,.126,0x383637)
  for(let i of duo)B(s*2.937+i*.109,.969,1.294,.049,.137,1.064,0xaca293)
  B(s*1.812,1.063,3.002,.114,.115,.187,0xf2eee0,bulb,.461)
 }
 B(0,.709,base,3.307,.312,3.587,0x2c404f,curtain,.737)
 B(0,.935,2.821,3.229,.202,.268,charcoal)
 B(0,.946,base,.073,.194,3.418,0x554d43)
 for(let s of duo)B(s*.166,1.099,1.347,.049,.162,.746,0xbeb9a7)
 // 深灰色的四行英文在东侧砖墙上。
 for(let [i,str] of ['SCHOOL','OF ART','SOOCHOW','UNIVERSITY'].entries()){
  let w=.147*str.length
  lettering(4.243+w*.5,.844,3.388-i*.248,str,w,.219,0x412f28)
 }
 // 通长幕墙每层四格，两翼百叶与上悬窗分开。
 B(0,.339,4.292,8.574,.955,top-4.463,0x273a43)
 for(let j=1;j<6;j++){
  let y=base+F*j+.144
  B(0,.829,y,4.505,.147,F-.148,glass,pane,.288+j*.083)
  for(let u=0;u<4;u++)B(0,.942,y+u*.896,4.507,.129,.085,metal)
  for(let s of duo){
   let x=s*3.214
   B(x,.828,y,1.808,.136,F-.149,0x424a4e)
   for(let i=0;i<10;i++)B(x,.983,y+i*.365,1.811,.184,.115,0x9fa6a8)
  }
 }
 for(let s of duo){
  for(let u of [2.295,4.167])B(s*u,.924,fascia+.142,.139,.225,top-fascia-.462,metal)
  for(let j of [2,4]){
   let y=base+F*j+1.087
   B(s*.599,.988,y,1.063,.094,.725,0x7e9cac,pane,.337)
   B(s*.599,1.067,y-.07,1.063,.119,.126,metal)
  }
 }
 B(0,1.024,fascia+.142,.117,.142,top-fascia-.447,metal)
 // 悬臂门楣和两道外拉杆。砖墙外的端部比顶板略向内收。
 B(0,2.09,fascia-.184,12.741,3.216,.367,0x424348,cornice)
 B(0,2.108,fascia+.189,12.814,3.288,.086,screen,roof)
 for(let i=-4;i<=4;i++)B(i*1.343,2.159,fascia-.22,.038,2.961,.047,0x2a3032)
 for(let s of duo){
  B(s*4.432,.961,5.786,.174,.187,.182,0x5e5959)
  overheadBar(s*4.432,.968,5.846,s*5.046,3.365,4.416,.096,metal)
  B(s*5.046,3.372,4.376,.179,.207,.106,0xa13c3a)
 }
 for(let j=-4;j<=4;j++)B(j*.973,3.505,4.381,.061,.083,.817,metal)
 lettering(0,3.636,4.838,'苏州大学艺术学院',7.746,1.075,0xfefdf4,false,true)
 // 学院的红色六角篆印。以方块排线，保持玻璃背板的透空。
 const badge=0xcf1f34
 B(0,1.179,6.352,1.437,.152,1.134,badge)
 for(let s of duo)for(let j=0;j<4;j++){
  let center=6.919+s*(.608+.094*j)
  B(0,1.178,center-.049,1.241-j*.29,.141,.101,badge)
 }
 const inlay=(x,y,w,h)=>B(x*.069,1.286,(y-h*.5)*.066+6.914,w*.069,.061,h*.066,0xfffcf1)
 for(let [x,y,w,h] of [[0,8,17,1.1],[-4.55,9.2,1.1,2.1],[4.55,9.2,1.1,2.1],[-3.46,.82,1.1,13.87],[-3.4,5.37,7.28,1.13],[-2,2.72,10.2,1.13],[-5.902,1.36,1,2.224],[-1.32,1.36,1,2.224],[-3.4,0,7.28,1.13],[-3.4,-2.59,7.29,1.1],[1.537,2.85,1.11,10.35],[4.934,5.365,3.98,1.14],[6.567,2.25,1.116,6.43],[5.381,-.502,3.086,1.155],[4.073,.04,1.074,5.338],[5.441,-2.452,3.125,1.106],[0,-5.219,14.53,1.107],[0,-7.74,17,1.102],[0,-10.127,8.636,1.11],[-4.402,-9,1.111,2.356],[4.402,-9,1.111,2.356]])inlay(x,y,w,h)
 // 台阶侧壁与两端树池。中间留整幅开敞平台。
 B(0,2.037,.05,12.472,2.095,base-.054,0xbfbab1,stone)
 for(let i=0;i<4;i++)B(0,3.222+i*.346,.02,12.425,.368,base-.021-i*.117,i%2?0xc4bfb6:0xd6d1c7,stone)
 for(let s of duo){
  B(6.367*s,2.805,.017,.401,3.467,.626,0xa7a49c,stone)
  B(6.367*s,2.805,.638,.459,3.502,.088,0xd7d1c4,cornice)
 }
}
// 主入口左右为白色壁柱与落地长窗。远离主门的窗列尚未拍全，按邻近开间延续。
function northArtFront(width,base,F,top,bay){
 const white=0xefeee8,gray=0xb7b8b2,glazing=0x4b626b
 const edge=width*.5,portal=bay*6
 for(let side of duo){
  let l=side<0?-edge:portal+8.35,r=side<0?portal-8.35:edge
  const n=round((r-l)/3.407),pitch=(r-l)/n,mid=(l+r)*.5
  // 校友植树合照能看见首层赭红抹灰、隔开两窗的一段清水红砖和顶端灰色包边。
  B(mid,.077,base,r-l,.283,3.489,0xba6b54)
  B(mid,.123,.009,r-l,.337,.517,0x9e9488,stone)
  B(mid,.239,3.961,r-l,.483,.298,0x858b8e,cornice)
  B(mid,.213,3.912,r-l,.493,.049,0x554741)
  B(mid,.071,4.251,r-l,.227,top-4.643,white)
  for(let i=0;i<=n;i++){
   const p=l+i*pitch,bricks=!(i%2)||i===n
   if(bricks){
    let t=p+(i===0?.478:i===n?-.478:0)
    B(t,.246,.521,.952,.216,3.402,0xb36550,fired)
    for(let q of duo)B(t+q*.469,.255,.512,.062,.243,3.417,0x9b563e)
   }
   B(p,.196,4.241,.94,.346,top-4.656,0xe7e6de)
   B(p,.482,3.967,.029,.034,.279,0x515960)
   if(i&&i<n&&(i%5===0||side<0&&i===n-2)){
    let x=p+.584
    B(x,.279,.401,.091,.104,3.562,0xa96653)
    B(x,.257,4.227,.109,.124,top-4.583,0xc6c1b5)
    B(x,.527,3.921,.09,.107,.536,0xe3e1d6)
    for(let t of [3.916,4.432])B(x,.422,t,.099,.31,.086,0xe3e1d6)
   }
  }
  for(let i=0;i<n;i++){
   let x=l+(i+.5)*pitch,stair=abs(x+bay*9)<1.742
   // 上方一扇通长气窗，底下是对分窗。几扇窗帘拉到一半。
   for(let j=0;j<6;j++){
    const y=base+F*j,q=((j*19+i*7+14)%31)/31
    const h=stair?2.869:j?2.566:2.391,w=stair?1.628:pitch*(j?.542:.509)
    const bottom=y+(stair?.271:j?.697:.793),split=h*(j?.679:.634)
    let frame=j?0x707d7f:0x9aa6a4
    if(j)B(x,.158,bottom-.471,pitch-.092,.128,.024,gray)
    B(x,.226,bottom-.066,w+.127,.162,h+.147,j?0x7d898b:0x6f4a39)
    B(x,.312,bottom,w,.093,h,stair?0x46535a:glazing,pane,.146+q*.706)
    B(x,.379,bottom+split,w,.079,.071,frame)
    B(x,.393,bottom,.064,.073,split+.026,frame)
    B(x,.323,bottom-.067,w+.106,.197,.064,j?gray:0x986650,cornice)
    if(!j){
     for(let s of duo)if((i*13+(s===1?7:1))%11>1){
      let t=x+w*.247*s,open=(i*11+(s===1?2:8))%7
      let length=split*(open===2?.336:open===1?.689:.975)
      B(t,.368,bottom+split-length,w*.439,.041,length,open===3?0x6b7677:0x788984)
      B(t,.391,bottom+split-length,w*.424,.037,.032,0x99a29e)
     }
    }
   }
  }
 }
 at(portal,0,0,()=>northArtPortal(base,F,top))
}

// 校方的“艺馨园”建成照里，砖墙与台阶前是花境、弧形花架和深色耐候钢板。
function northArtGarden(){
 // 从西边车棚往知行楼入口走，楼边有窄砖路，路边的铁拱、纪念树和银色叶片可从两张校友照对上。
 const iron=0x393c35
 reserve(383.145,-724.714,20.49,8.418)
 rect(381.791,-725.286,17.986,1.863,'#b7a08c',0,.091)
 for(let i=0;i<6;i++){
  let z=-726.097+i*.321
  rect(381.861,z,17.639,.029,'#847669')
  for(let j=0;j<23;j++){
   let x=373.468+j*.742+.342*(i%2)
   const accent=(i+j*3)%7===2,light=(i+j*5)%4===0
   rect(x,z+.164,.674,.272,accent?'#a87965':light?'#c6b7a5':'#b9a08b')
   if(j>=2)B(x,z+.164,.009,.718,.293,.059,accent?0xa87a69:light?0xc6b7a5:0xb9a997)
  }
 }
 rect(383.61,-722.549,7.288,3.426,'#97a56a',0,.533)
 rect(384.984,-723.381,1.376,1.364,'#80684b',0,.581)
 rect(385.523,-721.127,4.559,.646,'#cab5a5',-.044,.247)
 // 压弯的两道细管跨过通道，拱脚落在两侧泥地，正中可步行通过。
 at(386.713,-725.19,H,()=>{
  for(let s of duo){
   let z=s*.243,r=1.329
   for(let q of duo){
    B(q*r,z,.028,.047,.052,2.004,iron)
    B(q*r,z,.017,.139,.147,.127,0x8e867a,stone)
    for(let j=0;j<3;j++)B(q*r,z,.648+j*.539,.074,.076,.083,0x574d3f)
   }
   for(let j=-7;j<7;j++){
    const l=PI*j/14,u=PI*(j+1)/14
    overheadBar(r*sin(l),z,2.027+r*cos(l),r*sin(u),z,2.027+r*cos(u),.041,iron)
   }
  }
  for(let a of [-1.494,-.764,0,.764,1.494])B(1.329*sin(a),0,2.006+1.329*cos(a),.037,.533,.041,iron)
  for(let q of duo)for(let y of [.676,1.348])B(1.329*q,0,y,.035,.531,.041,iron)
  for(let q of duo)for(let j=0;j<6;j++)B(q*1.33+.062*sin(j*1.16),.197,.147+j*.133,.128,.134,.181,0xf3f3ef,leaf,.281+.029*j)
 })
 at(384.986,-723.383,-.079,northArtSapling)
 for(let i=0;i<8;i++){
  let x=384.683+.433*i
  B(x,-728.219,.011,.453,.487,.412+.043*cos(4*i),0x496942,pine)
  B(x,-728.241,.352,.401,.397,.132+.054*sin(5*i),0x617c44,pine)
 }
 at(385.779,-722.313,.131,northArtLeaf)
 northArtBorders()
 tree(380.884,-727.553,7.248,.341,{pine:true,trunk:.578,crown:.74})
 tree(406.048,-725.799,7.128,.292,{crown:.774})
}

function northArtBorders(){
 // 建成照里的浅色踏板和细石小路，三只木墩集中在尽头，左右是粉紫花丛。
 const pale=0xc9c0ac,steel=0x654237
 rect(390.145,-722.616,5.461,3.751,'#94785b',0,.447)
 rect(390.145,-722.611,1.516,3.806,'#c9b39e',0,.517)
 rect(390.083,-723.065,5.687,1.117,'#c7b4a4',0,.36)
 for(let [x,z,a,w,d] of [[390.079,-724.074,.041,1.048,.62],[390.104,-723.274,-.067,.879,.638],[390.204,-722.553,.028,.924,.589],[390.271,-721.881,-.025,.861,.543],[391.413,-723.012,.226,1.076,.603],[392.577,-723.116,-.107,1.026,.594],[388.929,-723.107,-.099,.936,.612]]){
  B(x,z,.008,w,d,.046,pale,stone,0,a)
  B(x+.043,z+.015,.049,w*.756,d+.054,.008,0xd1cabb,stone,0,a)
 }
 for(let [i,x] of [389.584,390.093,390.715].entries()){
  let z=-721.442+[.056,.293,-.149][i],h=[.541,.652,.478][i]
  for(let j=0;j<2;j++){
   let w=j?.327:.356
   B(x,z,.016,w,w,h-.033,j?0xad764d:0xa56d47,wall,0,j*.785)
   B(x,z,h-.024,w+.006,w+.006,.047+j*.004,0xd7ad82,cornice,0,j*.785)
  }
  for(let a of [.216,1.307,2.917,4.771,5.892])B(x+.171*cos(a),z+.171*sin(a),.042,.024,.023,h-.113,0x825438)
 }
 function cluster(x,z,w,t,n){
  B(x,z,.024,w*.866,w*.793,w*.438,0x587c49,pine)
  B(x-.076,z+.051,.062+w*.341,w*.711,w*.711,w*.238,0x709150,pine)
  for(let j=0;j<5;j++){
   const a=1.2566*j+z,u=x+w*.507*cos(a),v=z+w*.521*sin(a),h=.136+.058*cos(j*1.923+x)
   overheadBar(x,z,.103,u,v,h+.081,.071,0x4b6736)
   B(u,v,h,.162,.167,.155,0x739053,pine)
   B(u-.036,v+.027,h+.104,.124,.159,.109,0x89a65b,pine)
   B(u+.066*cos(a),v+.073*sin(a),h+.213,w*.341,.074,.032,j%2?0x7e985b:0x62834c,overheadSteel,.583+.133*cos(3*a),-a)
  }
  for(let j=0;j<3;j++){
   let a=j*2.237+x,x1=x+w*.271*cos(a),z1=z+w*.262*sin(a),q=w*(.319+.036*cos(x+j))
   if(t===1){
    let tip=.766+.149*sin(x*17.754+j)
    B(x1,z1,.142,.036,.044,tip,0x64813e)
    for(let i=0;i<4;i++){
     let s=i%2?1:-1,u=.107-i*.012
     B(x1+s*.042,z1,tip-.112+i*.118,u,u,.136,n)
     if(i%2===0)B(x1,z1+.037,tip-.081+i*.118,u*.767,.107,.097,tint(n,1.113))
    }
   }else{
    B(x1,z1,w*.516,q,q,.137,n)
    B(x1+.039,z1,w*.516+.092,q*.613,q*.701,.112,tint(n,1.073))
    B(x1-.061,z1+.031,w*.516+.059,q*.683,q*.613,.104,tint(n,.923),0,0,.582)
   }
  }
 }
 for(let [x,z,h,t,c] of [[388.053,-724.037,.913,0,0xb49ac8],[388.907,-724.025,.716,1,0xcc5c9b],[391.541,-724.045,.809,0,0xb5b9d7],[392.351,-724.017,.613,1,0xeccac8],
  [388.816,-722.149,.624,0,0xbb92bd],[389.023,-721.512,.623,1,0xf1dcc4],[391.605,-721.895,.881,0,0xbb9bd0],[392.265,-721.961,.722,0,0x96a6c6],
  [391.352,-721.28,.554,1,0xaa4f84],[391.984,-721.377,.598,1,0xf6dbc6],[388.62,-721.168,.553,1,0xc1618e]])cluster(x,z,h,t,c)
 // 褐色折板从花丛西边露出来，浅铜色起伏面只在朝向小径的一面可见。
 at(388.071,-721.734,.941,()=>{
  for(let q of duo){
   B(-.131,.579*q,.018,.531,.102,2.174,steel)
   B(-.162,.585*q,.012,.559,.131,.107,0x4b322d)
  }
  B(-.129,.001,2.087,.532,1.211,.114,0x674239)
  B(-.227,.006,.314,.111,1.071,1.493,0x65463a,wall)
  B(.041,.014,.729,.181,1.078,1.146,0x67453d)
  for(let j=0;j<6;j++)B(.076-.038*j,.019,.657+j*.155,.196,1.036,.187,0x55352c)
  for(let i=0;i<7;i++){
   let a=.032*cos(i*1.413),z=-.373+.114*i
   B(.251+a,z,1.126+a,.309,.192,.261+2*a,0xa78368,47,0,.319*cos(i))
   B(.405+a,z-.014,1.227+a,.123,.118,.139+.066*sin(i),0xd7ae7c,47,0,.697*cos(i))
  }
 })
}

function northArtSapling(){
 // 校友纪念树是几根细干，脚下有倾斜的小铭牌。树牌字样在照片中看不清。
 soft(0,0,1.743,1.669,0,.69)
 for(let j=0;j<4;j++){
  let a=.54+j*1.731,u=cos(a),v=sin(a),h=2.958+.274*j,wood=0x604937
  let x=u*.372,z=v*.351
  overheadBar(u*.147,v*.136,0,x,z,h,.072,wood)
  B(u*.149,v*.134,0,.087,.077,.443,0x533e2e)
  for(let q of duo){
   let tx=x+u*.266+v*q*.328,tz=z+v*.297-u*q*.373,y=h+.388+.237*q
   overheadBar(x*.788,z*.772,h*.693,tx,tz,y,.046,wood)
   B(tx,tz,y-.396,.754,.706,.594,0xe0dbd6,leaf,.585+.042*q)
   B(tx+.092,tz-.057,y+.081,.657,.623,.429,0xf7f1e5,leaf,.653+.044*j)
   B(tx-.097,tz+.114,y-.546,.469,.489,.501,0xdeddd0,leaf,.505+.074*q)
  }
 }
 B(0,0,3.824,.851,.813,.588,0xeee9dd,leaf,.747)
 B(.215,.018,4.247,.646,.567,.473,0xf3f2e8,leaf,.682)
 // 一块向砖路倾斜的折弯金属牌，原照看不清的字只保留三行墨迹。
 B(-.664,-.197,.014,.04,.429,.343,0x838984)
 B(-.518,-.197,.461,.431,.447,.043,0xcbd0cc,overheadSteel,.778)
 for(let j of [-1,0,1])B(-.543+j*.042,-.197,.502+j*.041,.017,j?.17:.082,.009,0x606962,overheadSteel,.778)
}

function northArtLeaf(){
 // 银色叶片的两翼用斜板相接。叶脉只在上面微微凸起，西端叶柄高于中央。
 const rim=0xbdc6ca,n=23,len=3.198,pitch=len/n
 soft(0,.079,3.287,1.668,0,.89)
 B(.181,0,.014,1.158,.539,.151,0x53575b,47)
 B(.147,0,.121,1.671,.671,.061,0x727879,47)
 function shape(t){
  let m=2*t-1
  let w=.143+.694*sin(PI*t)**.784*(.68+.646*t)
  return [len*(t-.5),.045*sin(6.27*t),.329+.172*m*m+.025*cos(t*6.377),w]
 }
 for(let i=0;i<n;i++){
  let t=(i+.5)/n,[x,z,y,w]=shape(t),delta=.081+.031*sin(4.273*t)
  B(x,z,y-.173,pitch+.01,w*1.393,.171,0xa4aeb4,47)
  B(x,z,y-.191,pitch+.011,w*1.247,.056,0x878e92,47)
  if(w>.495)B(x,z,y-.232,pitch+.011,w*.877,.078,0x838a91,47)
  B(x,z,y+.052,pitch+.036,.068,.051,0xe7e7e3,47)
  for(let s of duo){
   // 两侧的卷边高度不同，顶面保留长条反光。
   let r=w*(s>0?1.024:.979),h=delta*(s>0?.852:1.254)
   let col=s>0?0xb7c1c6:0xd4d9dd
   for(let [a,b] of [[0,.662],[.659,1]]){
    let rise=(b*b-a*a)*h,width=(b-a)*r
    B(x,z+s*(a+b)*.5*r,y-.104+.5*h*(a*a+b*b),hypot(width,rise)+.031,pitch+.011,.169,col,overheadSteel,atan2(rise,width),-s*H)
   }
   B(x,z+r*s,y+h-.071,pitch+.026,.064,.141,rim,47)
   if(i>=3&&i<19&&i%3===0){
    let [u,v,k,l]=shape(t+.041),[p,q,m,o]=shape(t+.083)
    overheadBar(x,z,y+.086,u,v+.469*l*s,k+.073+.229*h,.031,0xe7eaec)
    overheadBar(u,v+.469*l*s,k+.073+.229*h,p,q+.846*o*s,m+.733*h+.073,.031,0xd5dce2)
   }
  }
 }
 B(-1.631,-.026,.342,.194,.21,.127,0xc5d3d6,47)
 B(-1.643,-.033,.428,.199,.166,.101,0xbac2c9,47)
 B(-1.714,-.022,.309,.102,.129,.09,0x92989c,47)
}

function northArtHall(){
 const chalk=0xe3e0d6,porcelain=0xebe8df,rust=0xa9684e,plinthC=0x8c8279
 const f=6,F=3.687,top=.51+f*F,base=.51,width=136.684,depth=17.664
 const bay=4.647
 cover(0,0,width,depth)
 B(0,0,0,width+.18,depth+.216,.634,plinthC,stone)
 B(0,0,.633,width,depth,top-.633,chalk,stone)
 B(0,0,3.961,width+.37,depth+.432,.359,porcelain,cornice)
 B(0,0,top-.683,width+.284,depth+.441,.433,porcelain,cornice)
 terrace(width,depth,top,0xd4d3ce,0x656363,0,roofFelt)
 B(width*.5-1.288,0,top+.283,1.889,depth-.835,.122,0xb7b8b3,roofFelt)
 for(let x of [-24.661,-8.197,43.121]){
  B(x,-6.338,top+.266,2.118,1.474,.376,0xaaa59a,stone)
  B(x,-6.34,top+.643,1.735,1.028,.096,0x353f40,screenWall)
 }
 for(let a of duo)at(0,a*depth*.5,a>0?0:PI,()=>{
  B(0,-.142,top+.765,width+.278,.565,.125,0xc6c8cd,cornice)
  B(0,.082,top+.908,width,.053,.057,0x775d51)
  if(a>0){
   northArtFront(width,base,F,top,bay)
   return
  }
  // 篮球场旧照能数清三扇格窗和两处楼梯错台。2019 年发布的师生体育节
  // 照片里，窄窗两边已改为粉色窗下墙、米白宽柱。2020 年留培基地
  // 篮球赛近照能看到树后的赭红底层、深色挑檐和窗间空调。
  const frame=0x8b9796,piers=0xe3e3da,glass=0x39515d
  B(0,.014,.582,width-.176,.161,top-.895,0xedece2)
  B(0,.104,.557,width-.223,.169,3.474,0xba705c)
  B(0,.274,3.947,width-.157,.741,.197,0x535759,cornice)
  B(0,.613,4.125,width-.179,.079,.071,0x6a6d70)
  for(let i=-14;i<=14;i++){
   const x=i*bay,stair=i===10||i===-12,narrow=stair||i===-1
   const q=stair?1.073:.152
   if(stair){
    B(x,.495,.523,bay-.093,1.132,top-.136,0xe6e4db)
    for(let s of duo)B(x+s*(bay*.5-.182),.677,.559,.248,.934,top-.237,0xd3d1c4)
    B(x,.681,top+.213,bay+.229,1.723,.36,0xc0beb4,cornice)
    B(x,.687,top+.557,bay+.335,1.781,.148,0x8f9690,roof)
   }else if(narrow){
    B(x,.144,.584,bay-.302,.171,top-.896,0xeae9de)
   }
   for(let j=0;j<f;j++){
    const y=base+j*F,v=.176+(((i+14)*17+j*11+22)%37)*.013
    if(i===-6&&j===0)continue
    const w=narrow?1.359:j?2.636:2.489,h=narrow?1.849:2.301
    if(!narrow&&j>0){
     // 窗台以下的暖粉色饰面只在窗洞宽度内。层间线较细，楼梯间通高留白。
     B(x,.139,y-.518,w+.116,.145,1.432,i%4===1?0xe9ac97:0xecbaa6)
     B(x,.199,y-.507,w+.171,.067,.068,0xbca091,cornice)
    }
    B(x,q+.074,y+.84,w+.139,.173,h+.103,j?frame:0x5c534e)
    const tone=j?((i+j)%4?glass:0x57727c):0x3b4a4f
    B(x,q+.178,y+.881,w,.091,h,tone,pane,v)
    B(x,q+.243,y+.834+.752*h,w+.052,.079,.068,0xadb5b2)
    if(narrow)B(x,q+.231,y+.869,.068,.054,h,frame)
    else for(let s of duo)B(x+s*.429,q+.237,y+.864,.067,.058,h+.059,0x8f9e9c)
    B(x,q+.184,y+.742,w+.241,.32,.113,piers,cornice)
    if(!narrow&&j>0&&j<4&&i!==-6&&v>.441){
     const col=x+1.786
     B(col,.504,y+.561,1.017,.567,.633,0xdadbd1,condenser)
     B(col,.455,y+.485,1.059,.715,.091,0xa9aca7,cornice)
    }
    if(!j&&!narrow)B(x,.397,y+1.63,w-.085,.045,.049,0x555550)
   }
   if(i<14&&i!==-6&&i!==-7){
    let u=x+bay*.5
    B(u,.147,4.131,1.66,.18,top-4.557,piers)
    B(u,.257,4.138,.212,.071,top-4.566,0xdad9ce)
    if(i%4===0){
     B(u+.161,.293,.164,.087,.118,top+.055,0xafb4ad)
     B(u+.162,.299,top-.884,.242,.217,.361,0x959f9a,cornice)
    }
   }
  }
  B(0,.193,top-.449,width+.094,.539,.333,0xb8b6ae,cornice)
  B(0,.293,top-.512,width+.134,.353,.083,0x6f7b79)
  // 门口落在树后，仍沿南楼梯间的轴线处理。
  at(-6*bay,.124,0,()=>{
   B(0,.127,base,bay,.372,3.201,0x3b4d57,curtain,.531)
   for(let i=-2;i<=2;i++)B(i*1.094,.344,base,.101,.141,3.18,0xc7cecb)
   B(0,.409,2.948,4.548,.177,.12,frame)
   for(let s of duo){
    B(.154*s,.454,1.251,.077,.154,.671,porcelain)
    B(s*4.139,2.333,.024,.447,.486,3.767,0xb6aaa1,stone)
    B(s*3.139,1.736,3.726,.764,.309,.086,0xffefc7,bulb,.497)
   }
   B(0,1.485,3.793,9.687,3.149,.247,0xbab6ae,cornice)
   B(0,1.507,4.037,9.816,3.265,.147,0x96938f,roof)
   steps(9.193,3.267,base,3)
  })
 })
 for(let a of duo)at(a*width*.5,0,a*H,()=>{
  for(let i of duo){
   let u=i*4.75
   for(let j=0;j<f;j++){
    B(u,.067,1.509+j*F,1.897,.18,2.117,0x406072,sash,.349+j*.09)
    B(u,.171,1.366+j*F,2.266,.429,.159,porcelain,cornice)
   }
   B(7.746*i,.118,.242,.178,.265,top-.382,0x918579)
   B(.872*i,.089,1.052,.358,.394,top-1.399,0xae8372,fired)
  }
  B(0,-.137,top+.765,depth+.248,.546,.125,0xc6c8cd,cornice)
 })
 for(let i of [-9,6]){
  const x=i*bay
  B(x,-.77,top+.26,6.23,6.691,2.574,0xa69e91,stone)
  B(x,-.744,top+2.819,6.689,7.115,.26,0xb3aea6,cornice)
  B(x,2.657,top+.796,4.122,.198,1.715,0x5d635d,screenWall)
  for(let u of duo)B(x-4.071,u*1.914,top+.317,1.584,3.251,1.434,0x929793,condenser)
 }
 B(-59.711,-4.57,top+.27,6.073,3.858,1.463,0x888c8a,stone)
 B(-59.711,-4.57,top+1.72,6.507,4.321,.182,0xbcbebb,cornice)
 for(let x of [-62.348,-59.711,-57.074])B(x,-4.093,top+1.885,.095,2.84,1.28,0x646869)
 for(let i of duo)B(-59.711,-4.094+i*1.384,top+3.107,5.429,.107,.134,0x626763)
 for(let k=0;k<2;k++)B(.004,-7.84+k*.254,top+.333,131.548,.176,.139,k?0x816852:0x544f48)
}

// Xiasi has two long roof ridges and a short wing shifted towards the hall.
// 北区屋面上的八角与多角构件。每一对边共用一个矩形，避免薄面闪烁。
function northFacetCap(n,r,y,h,c,k){
 const w=2*r*Math.tan(PI/n)
 for(let j=0;j<n*.5;j++)B(0,0,y,w,r*2,h-.006*j,c,k,0,j*TAU/n)
}
// 遐思楼西段长平台。在树梢上方还能看见八角形的深色顶盖。
function northThinkingDeck(w,d,h,west){
 const col=0x4b494d
 northFlatTop(w,d,h,west?col:0x504e50,0x7e7d7c,west?1:-1)
 if(!west){
  B(-w*.5+.084,0,h+.295,.259,d-.112,.474,0xcdc9be,cornice)
  B(1.919,-5.347,h+.294,5.661,4.176,.701,0x646163,stone)
  B(1.919,-5.409,h+.98,5.899,4.217,.151,0x514d54,roofFelt)
  for(const x of [-4.884,7.153])B(x,-d*.5+2.55,h+.291,.197,4.864,.103,0x38363d,roof)
  return
 }
 for(const x of [-9.954,-4.821,1.943,9.084,15.333,20.414,24.36]){
  B(x,-d*.5+2.454,h+.301,.161,4.617,.094,0x38363c,roof)
 }
 B(28.282,d*.5-1.616,h+.269,1.93,1.384,.618,0xcecbc6,condenser)
 B(27.561,-d*.5+1.619,h+.285,3.453,2.526,.653,0x757074,stone)
 B(27.561,-d*.5+1.619,h+.926,3.636,2.712,.131,0x585760,roofFelt)
 const tower=-18.986
 at(tower,-.713,0,()=>{
  northFacetCap(8,4.233,h+.275,.319,0x94928d,cornice)
  northFacetCap(8,3.982,h+.555,1.477,0x54505a,stone)
  for(let i=0;i<8;i++)at(0,0,i*PI/4,()=>{
   B(0,4.027,h+.813,2.406,.113,.925,0x374048,sash,.33)
   B(0,4.094,h+1.999,3.457,.278,.306,0xd1ccc3,cornice)
  })
  northFacetCap(8,4.022,h+1.987,.206,0x454349,roofFelt)
  northFacetCap(8,3.33,h+2.16,.168,0x393940,roofFelt)
 })
 B(tower-5.577,-1.937,h+.273,3.851,8.185,.457,0x45434a,stone)
 B(tower-5.577,-1.937,h+.711,4.11,8.431,.156,0x555257,roofFelt)
 B(tower+1.286,d*.5-1.333,h+.297,1.74,1.139,.51,0xcecbc2,condenser)
}

// 北区艺术楼群。室内只延伸公开空间的步行体验，展陈、楼梯和灯具为示意。
function northArtStair(x,z,a,width,start,end,len,count){
 at(x,z,a,()=>{
  const step=len/count,dy=(end-start)/count,iron=0x454848,tread=0xd9d2c4
  for(let i=0;i<count;i++){
   let u=step*(i+.5),v=start+dy*i
   B(u,0,v-.268,step+.025,width,dy+.268,i%2?0xc3b8a6:0xcebfaa,stone)
   B(u,0,v+dy-.053,step+.05,width+.03,.064,tread,cornice)
   B(u-.472*step,0,v+dy-.02,.052,width-.11,.025,0x887058)
   if(i===0||i===count-1||i%3===0)for(let s of duo)B(u,s*(width*.5-.069),v+dy,.093,.094,1.233,iron)
  }
  for(let s of duo){
   const u=s*(width*.5-.069)
   for(const y of [-.196,.537,1.261]){
    overheadBar(0,u,start+y+dy*.5,len,u,end+y+dy*.5,y<0?.196:y<1?.051:.119,y>1?0x84553e:iron)
   }
  }
 })
}
function northArtRail(x,z,u,v,y,num,col=0x4c5152){
 const len=hypot(u-x,v-z)
 at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
  B(0,0,y-.021,len+.069,.158,.134,0xada292,stone)
  B(0,0,y+1.168,len+.088,.136,.129,0x875136)
  B(0,0,y+.934,len,.071,.071,col)
  for(let i=0;i<=num;i++){
   const w=i%4===0?.091:.044
   B((i/num-.5)*len,0,y+.091,w,w+.014,1.084,col)
  }
 })
}
function northArtLamp(x,z,top,drop=.294){
 B(x,z,top-drop,.056,.054,drop+.01,0x564c44)
 B(x,z,top-drop-.12,.416,.442,.129,0x61564b)
 B(x,z,top-drop-.271,.31,.304,.159,0xffe6b8,bulb,.98)
}
function northArtDoor(w,y,head,col=0x3b4447,thin=false){
 // 两边的固定玻璃各收进一格，中间留足行走净宽。
 const gap=min(3.44,w*.68),frame=0xc7b99e
 for(let s of duo){
  let x=s*(w+gap)*.25
  B(x,0,y,(w-gap)*.5,.147,head-y,0x385160,curtain,.388)
  for(let u of [w,gap])B(s*u*.5,.002,y,.102,.237,head-y+.079,col)
  for(let h of [y+.131,y+1.501,head-.127])B(x,.017,h,(w-gap)*.5,.189,.079,frame)
  if(!thin)at(s*(gap*.5-.053),-.112,s*.068,()=>{
   B(0,-.703,y,.084,1.39,head-y-.11,0x456473,curtain,.54)
   B(0,-1.397,y,.159,.103,head-y-.026,col)
   B(-s*.116,-1.19,y+.807,.13,.095,.948,0xd8ba84)
   for(let v of [.063,1.312,head-y-.111])B(0,-.692,y+v,.14,1.39,.067,col)
  })
 }
 B(0,0,head,w+.105,.264,.131,col)
}
// 像素小稿自绘，用藏青、暖红、月白和金色区分几幅构成习作。
function northStudyFrame(x,z,y,a,n,scale=1){
 at(x,z,a,()=>{
  const colors=[0x285258,0xc56045,0xd6ae60,0x708e80,0x444956]
  B(0,0,0,1.986*scale,.104,1.693*scale,0x624834)
  B(0,.061,.06*scale,1.865*scale,.044,1.581*scale,0xf1ebdd)
  if(n%3===0){
   for(let i=-2;i<=2;i++){
    let h=(i===0?1.091:abs(i)===1?.793:.623)*scale
    B(i*.295*scale,.107,.283*scale,.297*scale,.042,h,colors[(i+7)%5])
    B(i*.295*scale,.139,.384*scale,.112*scale,.042,h*.56,0xf3dcc4)
   }
  }else if(n%3===1){
   for(let i=0;i<6;i++){
    B((i-2.5)*.25*scale,.098,(.211+.106*(i%3))*scale,.249*scale,.04,.91*scale,colors[(i+n)%5])
    B((i-2.5)*.25*scale,.14,(.566+.085*i)*scale,.251*scale,.042,.115*scale,0xf5e2be)
   }
  }else{
   for(let k=0;k<5;k++){
    let y=(.32+.232*k)*scale
    B((k%2?.14:-.14)*scale,.1,y,(1.26-.084*k)*scale,.041,.211*scale,colors[(k+n)%5])
   }
  }
 },y)
}
function northStudioCoolers(x,z,y,n,a){
 at(x,z,a,()=>{
  B(0,0,y,1.95*n+.61,1.731,.22,0x918d86,stone)
  for(let i=0;i<n;i++)at((i-(n-1)*.5)*1.95,0,0,()=>{
   for(let u of duo)B(u*.562,0,y+.201,.164,1.331,.275,0x55595a)
   B(0,0,y+.434,1.668,1.183,1.486,0xbdc0bb,stone)
   for(let u of duo)B(0,u*.603,y+.63,1.381,.056,1.113,0x636d70,screenWall)
   for(let u of duo)at(.382*u,0,0,()=>{
    northFacetCap(8,.338,y+1.906,.097,0x666b68,roof)
    northFacetCap(8,.254,y+1.988,.044,0x464a46,roof)
    B(0,0,y+2.026,.117,.123,.048,0x9b9fa0)
   })
  })
  B(0,-.796,y+.293,n*1.863,.182,.152,0x9f9c98)
 })
}

// 遐思楼。北侧两段宽度按轮廓分开，南侧折点向东错开一段，保留西端的八角顶。
function northThinkingHall(){
 const F=3.724,base=.377,upper=base+F,top=base+F*4
 const sill=0xeee1ce,ash=0xcbbba6,wallC=0xba7959,frame=0x435157
 function vestibule(u,z,d,short){
  const w=5.218
  at(u,z,0,()=>{
   // 前后门面对夹道。穿堂的两边用深窗套、挂画和室内长凳分隔。
   B(0,0,.003,w+.246,d-.081,base-.002,0xd6c9ba,stone)
   B(0,0,upper-.208,w+.085,d+.093,.215,0xf2ebda,cornice)
   for(let s of duo){
    B(s*1.815,0,base-.011,.081,d-.136,.025,0x94694b)
    at(s*w*.5,0,-s*H,()=>{
     B(0,.04,base-.022,d-.129,.285,3.651,0xe8dbca,stone)
     B(0,.241,base-.024,d-.032,.203,.253,0x705243)
     for(let k of duo){
      let loc=k*(short?4.659:4.816)
      B(loc,.202,base+.932,3.746,.197,2.304,0x405a60,sash,.53+k*.15)
      B(loc,.304,base+.87,3.922,.272,.151,ash,stone)
      for(let f of [-1.26,1.26])B(loc+f,.309,base+.944,.096,.143,2.263,frame)
     }
     if(short&&s===-1){
      B(0,.204,.683,4.029,.146,2.581,0x826142)
      for(let k of duo)northStudyFrame(k*.937,.293,1.245,0,k+2,.86)
     }else{
      B(0,.203,1.102,4.365,.223,2.382,0xf2eadd,stone)
      for(let i=-1;i<=1;i++)northStudyFrame(i*1.361,.332,1.757+.067*i,0,i+(s>0?4:2),.598)
      for(let e of duo)B(e*1.132,.521,base,.137,.382,.438,0x514e47)
      B(0,.525,base+.412,2.693,.582,.108,0x895138)
     }
    })
    at(0,s*d*.5,s===1?0:PI,()=>{
     let main=s===-1,cap=main?3.331:1.853,b=main?3.449:3.117
     northArtDoor(w-.116,base,3.634,frame,true)
     for(let t of duo){
      B(t*2.738,.192,.182,.433,.798,3.86,0xc6ab89,stone)
      B(t*2.731,.211,.116,.609,.919,.482,0x715443,stone)
      B(t*2.711,.602,2.133,.195,.192,.854,frame)
      B(t*2.711,.719,2.239,.146,.092,.609,0xffe6a8,bulb,.804)
      if(main&&!short){
       B(t*2.816,cap-.446,0,.294,.293,3.697,0x72645b)
       B(t*2.816,cap-.446,0,.542,.509,.703,0xa59381,stone)
       B(t*2.811,cap-.454,3.603,.482,.471,.173,0xbda883)
      }
     }
     B(0,.55,.019,6.086,1.22,base-.023,0xcdbdaa,stone)
     at(0,1.091,0,()=>steps(main?6.277:5.363,main?2.265:1.382,base,3))
     B(0,cap*.5,3.771,b*2,cap+.174,.19,sill,cornice)
     B(0,cap*.5,3.957,b*2+.242,cap+.311,.176,0x5a534e,roofFelt)
     for(let j of duo)B(j*1.648,cap*.571,3.707,.411,.229,.091,0xffedc5,bulb,.876)
     B(0,cap+.131,3.718,b*2+.204,.21,.326,0x725840)
     if(main){
      if(!short)wallSign(0,cap+.221,3.639,'遐思楼',3.898,.837,0x653925,0xffe2a3,false)
      for(let t of duo)B(t*2.044,cap*.506,4.097,.074,cap*.932,.083,0xc1ac8c)
     }
    })
   }
   for(let i=-2;i<=2;i++)B(0,3.036*i,upper-.279,1.377,.211,.096,0xfff2d3,bulb,.767)
  })
 }
 function wing(x,z,w,d,n,west){
  at(x,z,0,()=>{
   cover(0,0,w,d)
   const gap=5.22,c=(gap+w)/4
   for(let s of duo){
    B(s*c,0,.012,(w-gap)*.5+.031,d+.133,.486,0x8d7767,stone)
    B(s*c,0,.472,(w-gap)*.5,d,upper-.454,wallC,fired)
   }
   B(0,0,upper-.016,w,d,top-upper+.016,wallC,fired)
   B(0,0,top-.561,w+.259,d+.241,.247,sill,cornice)
   const edge=west?-1:1
   for(let a of duo)at(0,a*d*.5,a>0?0:PI,()=>{
    const pitch=(w-1.209)/n
    for(let j=0;j<4;j++){
     let y=base+j*F
     if(j)B(0,.021,y-.113,w+.019,.297,.226,ash,cornice)
     for(let i=-(n-1)*.5;i<=n*.5;i++){
      let u=i*pitch
      if(!i){
       if(!j)continue
       // 两道楼梯窗一明一暗，中央竖框从雨篷收至屋檐。
       const gate=a<0
       B(0,.163,y-.107,4.143,.493,F-.018,gate?0xd3bda1:0x9c6047,stone)
       B(0,.426,y+.264,gate?2.832:3.267,.139,2.898,0x3d586a,curtain,.414+j*.114)
       if(gate){
        for(let m of [-1.495,-.491,.491,1.495])B(m,.539,y+.087,.127,.279,3.303,sill,cornice)
        B(0,.543,y+3.256,3.101,.248,.143,ash,stone)
       }else{
        B(0,.515,y+.626,3.239,.131,.082,frame)
        B(0,.518,y+2.807,3.248,.136,.069,frame)
       }
       continue
      }
      const sheet=j===3&&west,wide=i===-1||i===1?2.589:sheet?3.593:3.103
      const v=(i+13+2.617*j+7*a)%12/12
      const glass=sheet?0x57737a:0x3d606e
      B(u,.063,y+(sheet?.716:1.001),wide,.205,sheet?2.494:2.138,glass,sash,v)
      B(u,.191,y+(sheet?.626:.891),wide+.211,.349,.124,sill,cornice)
      if(j===3||!west)B(u,.174,y+3.172,wide+.313,.417,.132,ash,cornice)
      // 上悬窗交错外挑，暗色边框和窗洞阴影保留一层深度。
      if(!sheet&&(i+7*j+3*a+27)%5===0){
       B(u+wide*.283,.213,y+2.583,wide*.303,.137,.507,0x68818a,pane,v)
       B(u+wide*.283,.313,y+2.542,wide*.302,.109,.069,frame)
      }
     }
    }
    for(let s of duo){
     B(s*2.315,.086,3.787,.282,.447,top-4.011,sill,stone)
     B(s*(w*.5-.495),.051,.402,.283,.407,top-.57,ash,stone)
     B(s*(w*.5-.495),.331,.182,.124,.136,top-.273,0x6c685d)
     for(let k=0;k<4;k++)B(s*(w*.5-.495),.358,.758+F*k,.195,.166,.096,0xb3b1a8)
    }
    for(let i=-2;i<=2;i++){
     if(!west||!i)continue
     B(i*pitch*2.479,.088,.373,.206,.314,top-.613,0xa2644c,fired)
    }
   })
   at(edge*w*.5,0,edge*H,()=>{
    B(0,.095,.137,2.884,.267,top-.261,0xa1634d,fired)
    for(let j=0;j<4;j++){
     let y=base+F*j
     B(0,.068,y-.066,d,.376,.168,sill,cornice)
     for(let s of duo){
      B(s*4.168,.108,y+.913,west?2.172:2.816,.173,2.247,0x466174,sash,.275+j*.126)
      B(s*4.168,.162,y+.831,west?2.315:2.931,.417,.128,ash,cornice)
     }
     if(west)for(let k=-1;k<=1;k++)B(.691*k,.26,y+.582,.399,.145,2.476,0x40535f,sash,.461)
    }
   })
   vestibule(0,0,d,!west)
   northThinkingDeck(w,d,top,west)
   if(west){
    northStudioCoolers(10.872,4.414,top+.297,2,0)
    B(10.83,.052,top+.318,.219,7.171,.116,0x978f85)
    B(3.36,-3.546,top+.344,15.138,.191,.123,0x948e85)
   }else northStudioCoolers(4.113,4.942,top+.301,1,0)
  })
 }
 wing(-11.323,-1.521,59.104,15.91,13,true)
 wing(29.369,1.892,22.28,15.591,5,false)
 // 南立面的接缝比北面靠东，两翼在折面处露出窄墙和雨水管。
 B(19.306,7.998,.021,2.165,3.333,14.997,0xbb785a,fired)
 B(19.306,9.714,.167,2.231,.364,14.795,0xcfaf93,stone)
 B(20.496,9.877,.243,.159,.153,14.826,0x796656)
 for(let j=0;j<4;j++)B(19.257,9.926,1.319+F*j,.772,.156,2.124,0x42535e,sash,.508)
}
// The west-facing opening is aligned with the gallery from the auditorium.
function northYiyang(){
 const base=.383,upper=4.285,F=3.738,top=upper+F*3
 const bone=0xf0ebdf,ash=0xd5d0c2,lead=0x515055,metal=0x516165,rust=0x96543b
 const east=7.388,west=-8.306,north=-15.079,south=9.557,porch=-2.761,d=south-north
 // 轮廓在东南角斜收。北段和西面抬高的通道相接。
 cover(0,porch,16.612,24.635)
 cover(2.566,11.613,9.731,4.316)
 const center=(east+west)*.5,W=east-west
 B(center,porch,0,W,d,base,0xcec1b1,stone)
 B(center,porch,top-.457,W+.319,d+.282,.439,bone,cornice)
 B(center,porch,upper+F-.272,W,d,top-upper-F-.149,0xb76f56,fired)
 B(center,porch,upper+F-.302,W-.17,d-.134,.069,0xd5cbb9,stone)
 // 南、北两间与厅之间的墙面。保留双层通高的进门空间。
 B(center,-12.682,base-.014,W-.47,4.792,7.465,0xdccfb9,stone)
 B(center,6.834,base-.011,W-.479,5.132,7.464,0xe4d9c5,stone)
 for(let s of duo){
  let z=s>0?4.218:-10.214
  for(let j=0;j<2;j++){
   const y=j?upper:base
   for(let t of duo){
    B(t*5.164,z,y,3.294,.326,3.453,0x805136)
    B(t*5.164,z-.191*s,y+.178,3.083,.098,2.99,0x3c5760,curtain,.521)
    B(t*5.164,z-.272*s,y+2.511,3.081,.123,.097,0xddc29e)
    for(let x of [-.769,.769])B(t*5.164+x,z-.26*s,y+.163,.069,.103,2.98,bone)
   }
  }
  at(-.287,z-.277*s,s>0?PI:0,()=>{
   for(let i=-1;i<=1;i++)northStudyFrame(i*2.064,0,1.456,0,i+1,.934)
   if(s===1)wallSign(0,0,5.377,'逸扬楼',4.953,1.228,0x513d30,0xf7ead2,false)
  })
 }
 // 通往西面连桥的楼梯。外廊、连廊和楼梯尽头共用同一个标高。
 northArtStair(4.351,-7.374,PI,3.347,base,upper,9.211,18)
 B(-6.571,-2.972,upper-.292,3.678,14.426,.292,0xe4dace,stone)
 B(1.27,1.921,upper-.285,12.042,3.91,.285,0xe4dacd,stone)
 northArtRail(-4.795,-5.625,-4.795,-.038,upper,12)
 northArtRail(-4.839,-.038,7.237,-.038,upper,28)
 B(1.313,3.91,upper-.363,12.437,.601,.492,0xd5c9b9,stone)
 for(let x of [-4.981,5.557]){
  B(x,.439,base,.491,.478,3.727,0xa86444,fired)
  B(x,.439,3.728,.678,.627,.272,bone,cornice)
  for(let z of [1.841,-8.719])northArtLamp(x,z,7.737,.021)
 }
 for(let n=0;n<3;n++){
  B(2.71-4.867*n,-2.873,.381,3.196,.063,.023,0x956649)
  B(-4.426+4.593*n,-2.764,7.686,2.371,.24,.078,0xffe4bd,bulb,.864)
  B(-3.188+4.394*n,1.813,3.886,2.171,.219,.131,0xffe4bd,bulb,.844)
 }
 at(center,porch,0,()=>{
  northFlatTop(W,d,top,0x4c494e,0x777375)
  northRoofHatch(-2.875,-.844,top+.257,5.938,6.54,.742,0x766859,0x3a373b)
  B(-2.864,3.481,top+.291,5.81,2.721,.367,0x816959,roofFelt)
  B(2.668,-2.69,top+.297,.224,16.183,.127,0x7f7c75,roof)
  northStudioCoolers(5.256,-3.536,top+.296,2,H)
  for(let j of [-1,1])B(3.721,1.137+j*.193,top+.338,2.229,.103,.11,0xd8d3c8)
 })
 // 西墙按桥洞切出通道。二层落地窗和首层高侧窗在室内也有窗框。
 at(west,porch,-H,()=>{
  for(let j=0;j<4;j++){
   const y=j?upper+(j-1)*F:base
   B(0,.022,y-.143,d+.14,.671,.174,bone,cornice)
   for(let i=-2;i<=2;i++){
    let x=i*d/5
    if(j===1&&i===1){
     const passage=1.915-porch
     for(let u of duo){
      let left=u<0?x-d/10:passage+1.556,right=u<0?passage-1.556:x+d/10
      B((left+right)*.5,0,y,right-left+.04,.462,3.651,0xb97358,fired)
      B(passage+u*1.593,-.236,y,.122,.369,3.57,0x7c5136)
     }
     B(passage,-.053,7.666,3.279,.709,.336,0x77492f)
     continue
    }
    B(x,0,y,d/5+.011,.456,j===0?3.899:3.699,0xb67558,fired)
    for(let u of (j<2&&abs(i)<2?duo:[1])){
     B(x,.236*u,y+.925,3.121,.197,2.108,0x426371,sash,.477+i*.081)
     B(x,.324*u,y+.782,3.364,.384,.155,bone,cornice)
    }
   }
   for(let k of [-11.763,11.763])B(k,.272,y,.237,.226,F,0xb49076)
  }
 })
 // 东面两道明廊在中部接楼梯，白色水平带沿整列转到南端。
 at(east,porch,H,()=>{
  const lip=2.776,bay=d/5
  for(let j=0;j<=4;j++){
   let y=j?upper+(j-1)*F:base
   B(0,lip*.5,y-.254,d+.167,lip+.431,.251,0xd3caba,stone)
   B(0,lip,y-.382,d+.371,.311,.415,bone,cornice)
   B(0,lip+.025,y-.416,d+.321,.216,.066,0x887d6f)
   if(j===4)break
   for(let i=-2;i<=2;i++){
    let u=i*bay
    if(j===0&&i===0||j===1&&i===-1){
     let gap=4.686
     at(u,0,0,()=>northArtDoor(gap,y,j?y+3.292:y+3.368,0x553c2a,true))
     B(u,0,y+3.417,bay+.05,.341,j?.277:.471,0xdbcdb7)
     for(let s of duo)B(u+s*(bay+gap)*.25,.002,y,(bay-gap)*.5+.06,.331,3.47,bone,stone)
     continue
    }
    B(u,0,y,bay+.01,.326,j?F:3.914,0xb87858,fired)
    if(j>0&&i===0){
     B(0,.097,y,4.26,.394,F-.017,ash,stone)
     for(let t=-1;t<=1;t++)B(t*1.08,.293,y+.412,.927,.134,2.826,0x406277,sash,.441+t*.17)
    }else{
     for(let v of (j<2&&abs(i)<2?duo:[1])){
      B(u,.19*v,y+.934,3.391,.143,2.182,0x44626e,sash,.591+.15*sin(1.664*i+j))
      B(u,.231*v,y+.799,3.494,.349,.147,bone,cornice)
     }
    }
   }
   for(let i=0;i<=5;i++){
    const u=(i-2.5)*bay
    B(u,lip-.171,y,.282,.318,j?3.731:3.883,!j?ash:bone,stone)
    if(j===0){
     B(u,lip-.171,0,.52,.531,.802,0x877f70,stone)
     B(u,lip-.171,.795,.534,.552,.081,bone,cornice)
    }
    if(i<5&&!(i%2))B(u+bay*.5,1.462,(j?F:3.902)+y-.317,.771,.153,.078,0xffecce,bulb,.821)
   }
   if(j===0)continue
   B(0,lip-.006,y+.02,d+.131,.183,.449,bone,stone)
   B(0,lip+.016,y+1.17,d+.093,.131,.111,0x5b6669)
   for(let i=-14;i<=14;i++)B(i*.842,lip-.013,y+.449,.065,.079,.743,0x556161)
   for(let u of duo)B(u*(d*.5-.06),lip*.5,y+.026,.19,lip,1.134,ash,stone)
  }
  for(let n of duo)B(n*3.333,3.096,3.154,.083,.109,.934,0x574a37)
  B(0,3.143,3.742,6.932,1.339,.182,0x918b82,roof)
  B(0,3.733,3.563,7.026,.352,.461,bone,cornice)
  wallSign(0,3.961,3.578,'逸扬楼',3.284,.811,0x593429,0xffebc2,false)
  at(0,2.869,0,()=>steps(5.41,1.968,.383,3))
  for(let n of duo){
   B(n*3.611,3.348,.036,.983,1.011,.767,0x8e6450,stone)
   B(n*3.611,3.348,.042,1.054,1.077,.146,0xbba28e)
   B(n*3.611,3.348,.753,1.258,1.242,.118,0xeee0ce,stone)
   for(let i=0;i<9;i++){
    const h=1.241+.069*(i%4),u=n*3.611+.447*sin(1.732*i),v=3.348+.414*cos(1.732*i)
    overheadBar(n*3.611,3.348,.832,u,v,h,.085,0x436643)
    B(u,v,h-.203,.405,.356,.292,i%2?0x476637:0x61803e,pine)
    if(i%2)B(u,v,h+.019,.167,.193,.137,i%3?0xe5b76b:0xc25342,leaf,.792)
   }
  }
 })

 for(let s of duo)at(center,s>0?south:north,s>0?0:PI,()=>{
  B(0,0,.012,W+.552,.515,.512,0x918373,stone)
  B(0,0,.489,W+.281,.338,top-.673,0xb57458,fired)
  for(let j=0;j<4;j++){
   let y=j?upper+(j-1)*F:base
   B(0,.089,y-.105,W+.387,.434,.214,bone,cornice)
   for(let i=-1;i<=1;i++){
    if(s===1&&i>=0&&j<3)continue
    let x=i*5.05
    B(x,.234,y+.927,2.761,.177,2.064,0x476475,sash,.614+i*.117)
    B(x,.217,y+.827,2.953,.511,.124,ash,cornice)
   }
  }
 })
 // 西面折回楼身，东南角收成斜面，窗带按转角逐面折过去。
 const outline=[[-1.63,9.406],[-2.463,13.714],[2.127,14.233],[6.448,11.79],[7.388,9.406]]
 for(let i=0;i<4;i++){
  let [x,z]=outline[i],[u,v]=outline[i+1],l=hypot(u-x,v-z)
  at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
   B(0,-.13,.011,l+.188,.489,.542,0x867670,stone)
   B(0,-.081,.526,l+.166,.367,10.951,0xe1d2b7,stone)
   for(let j=0;j<3;j++){
    const y=j?upper+(j-1)*F:base
    B(0,.115,y-.079,l+.211,.391,.184,bone,cornice)
    B(0,.162,y+.842,l-.427,.209,2.119,0x445f6d,curtain,.437+.076*j)
    B(0,.29,y+2.553,l-.392,.069,.077,0xd1c6ac)
    for(let k of duo)B(k*(l*.5-.176),.256,y+.786,.211,.246,2.276,0xc2b59d,stone)
    if(l>3)B(0,.296,y+.859,.073,.094,2.044,0xdacfb9)
   }
   B(0,-.181,11.401,l+.468,.989,.296,bone,cornice)
   B(0,-.161,11.65,l+.266,.29,.483,0x756c65,roof)
  })
 }
 for(let i=0;i<12;i++){
  let u=(i+.5)/12,z=9.465+u*4.488,a=-1.68-.709*u,b=7.322-.892*min(1,u*2)+min(0,.5-u)*8.511
  B((a+b)*.5,z,11.481,b-a-.173,.398,.222+.007*(i%2),0x565457,roofFelt)
 }
}
// 天赐庄北区学术报告厅（位于遐思楼南侧、逸扬楼西侧）
// 多边形两层浅米墙主体、老砖柱、乳白檐带、南门两座八角侧塔与中央红褐色攒尖顶、扇面宽台阶及东向架空连通廊
function northSmallTheater(){
 const wallBeige=0xe6dcc8,wallShade=0xd8ceb8,plinthCol=0x8c503f,plinthCap=0xc9bfa8
 const brickCol=0xa15540,brickDark=0x8d4836,creamBand=0xefe8d7,creamDim=0xe3dac6
 const roofDark=0x3e4046,roofMid=0x494850,roofTop=0x595861,roofRim=0x55555e,greyTrim=0x73777d
 const tileRed=0xad5c49,winGlass=0x3c5c6e,doorGlass=0x2c4757,aluCol=0xc9cfcd,stepA=0xd1cabe,stepB=0xc5beb2

 // 东北角折入，十段外墙组成的平面（逆时针，+z为南入口，+x东侧衔接连通廊）
 const poly=[
  [10.0,-6.087],[6.977,-7.971],[-7.0,-8.37],[-10.2,-5.17],[-10.6,3.10],
  [-7.4,8.50],[-2.6,9.61],[3.4,9.90],[7.4,7.60],[10.1,3.77]
 ]
 const rcx=0.0,rcz=0.35

 // 地面主体与双塔、入口踏步区排除树木（东向连通廊下方道路留空，保护行走）
 cover(0.0,0.2,20.2,16.6)
 cover(-7.25,7.75,5.8,5.8)
 cover(7.55,7.35,5.8,5.8)
 cover(0.4,9.75,7.2,3.0,0,.65)
 soft(15.18,1.915,10.2,3.2,0,.4)

 // 缩放多边形辅助
 function scalePoly(s){
  return poly.map(([x,z])=>[rcx+(x-rcx)*s,rcz+(z-rcz)*s])
 }

 // 沿多边形边绘制封闭环带（奇偶微抬避免转角共面闪烁）
 function polyRing(pts,y,w,h,col,kind,ext=0.08){
  for(let i=0;i<pts.length;i++){
   let [x1,z1]=pts[i],[x2,z2]=pts[(i+1)%pts.length]
   let dx=x2-x1,dz=z2-z1,len=hypot(dx,dz),ang=atan2(-dz,dx)
   let eps=(i%2)*0.005
   B((x1+x2)*.5,(z1+z2)*.5,y+eps,len+ext,w,h-eps*2,col,kind,0,ang)
  }
 }

 // 凸多边形水平分条填充（用于浅灰黑屋顶顶板，避免穿插与重叠）
 function fillPolySlab(pts,y,h,col,kind,strips=6){
  let zMin=1e9,zMax=-1e9
  for(let [,z] of pts){if(z<zMin)zMin=z;if(z>zMax)zMax=z}
  let span=(zMax-zMin-0.08)/strips
  function xSpan(z){
   let xl=1e9,xr=-1e9
   for(let i=0;i<pts.length;i++){
    let [x1,z1]=pts[i],[x2,z2]=pts[(i+1)%pts.length]
    if((z1<=z&&z2>=z)||(z2<=z&&z1>=z)){
     let dz=z2-z1
     if(abs(dz)>1e-5){
      let x=x1+(z-z1)*(x2-x1)/dz
      if(x<xl)xl=x;if(x>xr)xr=x
     }
    }
   }
   return [xl,xr]
  }
  for(let s=0;s<strips;s++){
   let za=zMin+0.04+s*span,zb=za+span
   const [xl,xr]=xSpan((za+zb)*.5),dy=s%2?.009:0
   if(xr-xl>.02)B((xl+xr)*.5,(za+zb)*.5,y,xr-xl+.116,span+.024,h-dy,col,kind)
  }
 }

 // 楼座和屋顶分开，留出通高的展厅。北侧楼梯沿墙折向架空廊。
 const hallLevel=.599,upper=4.285
 fillPolySlab(scalePoly(.971),.072,hallLevel-.072,0xd7cabc,stone,32)
 northArtStair(-5.048,-4.592,0,3.33,hallLevel,upper,10.466,18)
 // 北面为画墙，前方两幅可以从楼梯上近看。
 for(let j=-2;j<=2;j++)at(.043-j*2.819,-6.896-.091*j,-.026,()=>{
  const y=3.44-j*.738
  B(0,0,y-.55,2.599,.249,3.103,0xd8be9e,stone)
  northStudyFrame(0,.174,y+.247,0,j+3,1.023)
  B(0,.153,y+2.485,1.513,.437,.12,0xd5d1bc,cornice)
  B(0,.244,y+2.45,1.329,.093,.061,0xffdfa7,bulb,.81)
 })
 // 夹层走道。其东端和连桥齐平，下方保持架空。
 const west=5.32,right=9.942
 B((west+right)*.5,-1.401,upper-.306,right-west,9.77,.306,0xe1d8c9,stone)
 B(6.955,3.374,upper-.335,3.369,1.487,.319,0xddcfbe,stone)
 B(west,-1.106,upper-.406,.23,10.419,.294,0x824c39,fired)
 for(let z of [-5.834,2.994]){
  B(5.796,z,hallLevel,.42,.447,3.376,0xae7053,fired)
  B(5.796,z,3.641,.574,.59,.347,0xf0e3d1,cornice)
 }
 northArtRail(west,-2.892,west,4.023,upper,16)
 northArtRail(west,4.023,8.478,4.023,upper,8)
 northArtRail(8.478,4.045,9.738,3.29,upper,4)
 northArtRail(5.267,-6.267,9.143,-6.267,upper,8)
 for(let z of [-3.562,.935])northArtLamp(7.598,z,3.969,.173)
 // 门内两侧的画屏、展墩与条凳避开南北向的通路。
 for(let k=0;k<2;k++)at(-6.584,.428+k*3.817,H+(k?-.294:0),()=>{
  B(0,0,.596,3.108,.241,3.234,0xebe6db,stone)
  B(0,.001,3.823,3.261,.484,.177,0x825139)
  B(0,.001,.584,3.291,.822,.207,0xad9785)
  northStudyFrame(0,.153,1.418,0,k+1,1.256)
  for(let s of duo)B(s*.774,.196,3.81,.168,.146,.127,0xffe0bb,bulb,.91)
 })
 for(let s of duo){
  at(s*3.263,5.46,s*.158,()=>{
   B(0,0,.568,1.453,1.227,1.091,0xe1dfd6,stone)
   B(0,0,1.64,1.53,1.302,.113,0x927559)
   for(let i=0;i<5;i++){
    B(.134*sin(i*1.296),.153*cos(i*1.268),1.734+i*.258,.745-i*.078,.421,.289,i%2===1?0xac583f:0xc18d50,wall,0,i*.556*s)
   }
  })
  at(s*2.682,-1.06,0,()=>{
   for(let u of duo)B(u*.943,0,.57,.202,.73,.549,0x48443e)
   for(let j=-1;j<=1;j++)B(0,j*.289,1.073,2.668,.241,.136,0x8d4b2c)
  })
 }
 // 接续室外多边形顶，中心为层叠的十二边形藻井。
 at(-.742,.328,PI/12,()=>{
  for(let i=0;i<12;i++)at(0,0,i*PI/6,()=>{
   B(0,5.074,8.363,2.789,.382,.426,0xae7852)
   B(0,2.627,8.456,.137,4.964,.239,0x714c39)
   B(0,3.764,8.25,2.141,.162,.267,0xe3c49b)
   B(0,3.783,8.203,1.841,.101,.062,0xffda85,bulb,.86)
   if(i%2===1)northArtLamp(0,5.144,8.363,.71)
  })
  northFacetCap(12,2.12,8.272,.556,0x79503a,cornice)
  northFacetCap(12,1.896,8.198,.142,0xffe4b6,bulb)
  for(let s of duo){
   B(.745*s,0,8.173,.063,3.417,.111,0x684128)
   B(0,.745*s,8.162,3.52,.068,.115,0x684128)
  }
  for(let i=0;i<12;i++)at(0,0,i*PI/6,()=>{
   B(0,3.762,.603,2.06,.114,.021,0x915e44)
   B(0,3.562,.604,1.941,.087,.021,0xb99968)
  })
 })
 // 多边形外墙：勒脚、浅米墙、老砖柱、乳白檐带与竖向报厅高窗
 // 局部坐标系：+x沿边方向，+z朝外
 function drawBayWindow(ux,w,vLit){
  B(ux,0.06,2.02,w,0.14,5.48,winGlass,sash,vLit)
  B(ux,0.16,1.88,w+0.34,0.34,0.16,creamBand,cornice)
  B(ux,0.15,4.14,w+0.18,0.28,0.28,creamBand,cornice)
  B(ux,0.14,7.48,w+0.30,0.30,0.18,creamBand,cornice)
  const north=abs(A-PI)<.08||abs(A+PI)<.08
  const low=north?6.394:4.521
  B(ux,-.817,low,w-.092,.104,7.416-low,0x77939a,sash,vLit+.149)
  for(let t of duo)B(ux+t*w*.502,-.864,low-.069,.107,.174,7.522-low,0xb09c7e)
  B(ux,-.898,low-.122,w+.19,.245,.143,0xe9dac4,cornice)
  B(ux,-.901,7.359,w+.224,.215,.123,0xa4886a)
 }

 for(let k=0;k<poly.length;k++){
  let i=k-1
  let [x1,z1]=poly[k],[x2,z2]=poly[(k+1)%poly.length]
  let dx=x2-x1,dz=z2-z1,len=hypot(dx,dz),ang=atan2(-dz,dx)
  let mx=(x1+x2)*.5,mz=(z1+z2)*.5,eps=(k%2)*0.004

  at(mx,mz,ang,()=>{
   if(i===5){
    // 南面主入口立面（P5->P6，宽6.01m）：退凹门廊玻璃门、出挑雨篷、二层竖向高窗与扇面宽台阶
    // 门厅左右实体侧返墙与老砖门柱
    for(let s of duo){
     B(s*2.82,-0.58,0.60,0.52,1.22,3.26,brickCol,fired)
     B(s*2.86,0.08,0.60,0.68,0.46,7.96,brickCol,fired)
    }
    // 二层入口上部浅米墙、三联竖向高窗与乳白压顶
    B(0,-0.40,4.36,len+0.28,0.80,4.22,wallBeige,stone)
    B(0,0.12,4.46,4.76,0.30,0.22,creamBand,cornice)
    B(0,0.06,4.68,4.46,0.16,3.04,winGlass,sash,0.74)
    for(let ux of [-0.76,0.76])B(ux,0.14,4.66,0.28,0.28,3.08,creamBand,stone)
    B(0,0.14,7.70,4.76,0.32,0.22,creamBand,cornice)
    B(0,-.839,4.69,4.465,.168,2.917,0x7f999d,sash,.877)
    for(let u of [-2.249,-.76,.76,2.249])B(u,-.895,4.632,.161,.273,3.083,creamBand,cornice)
    for(let y of [4.567,7.59])B(0,-.896,y,4.732,.327,.172,creamBand,cornice)
    B(0,0.18,8.16,len+0.42,0.52,0.50,creamBand,cornice)
    B(0,0.16,8.66,5.20,0.44,0.38,creamDim,cornice)

    northArtDoor(5.174,hallLevel,3.802,0x46362e)
    B(0,-.301,3.829,5.537,.374,.522,0x422c23)
    B(0,1.371,3.911,5.611,.157,.599,0x583930,cornice)
    lettering(0,1.467,4.216,'学术报告厅',3.362,.562,0xf5deb2,false,true,true)
    for(let t of duo){
     B(t*2.851,.363,2.042,.311,.273,.856,0x5a463d)
     B(t*2.851,.49,2.176,.245,.146,.556,0xffd894,bulb,.878)
     B(t*2.836,.325,.572,.834,.561,.48,plinthCol,fired)
    }
    // 雨篷下挂暖灯，最窄点也保留步行净空。
    B(0,0.02,3.82,6.64,2.34,0.16,wallShade,cornice)
    B(0,0.06,3.96,6.88,2.44,0.38,creamBand,cornice)
    B(0,0.08,4.34,7.00,2.52,0.14,roofMid,roof)
    B(0,1.28,3.94,6.92,0.14,0.42,creamDim,cornice)
    for(let lx of [-2.0,0,2.0])B(lx,0.46,3.765,0.38,0.34,0.058,0xfff0c8,bulb,0.9)

    // 扇面宽台阶（4级，每级高0.15m，向+z呈扇形展开，可顺畅走到玻璃门下）
    B(0,-0.58,0,6.36,1.32,0.60,stepA,stone)
    const fanSteps=[
     [0.24,0.46,0.45,6.40,1.22,stepB,0.22],
     [0.68,0.46,0.30,7.10,1.32,stepA,0.25],
     [1.12,0.46,0.15,7.80,1.40,stepB,0.28]
    ]
    for(let [fz,fd,fh,fw,ww,sc,fa] of fanSteps){
     B(0,fz,0,fw,fd,fh,sc,stone)
     for(let s of duo){
      let wx=s*(fw*.5+ww*.42)
      B(wx,fz-0.14,0,ww,fd+0.02,fh-0.004,sc,stone,0,-s*fa)
     }
    }
    // 踏步两侧低矮收边侧墙
    for(let s of duo)B(s*3.22,-0.12,0,0.32,1.42,0.72,plinthCap,cornice)
    return
   }

   if(i===8){
    const cut=-1.915+mz+.003,r=cut+1.599
    B(0,-.39,0,len+.18,.828,upper,brickCol,fired)
    B((r+len*.5)*.5,-.358,upper-.016,len*.5-r+.062,.774,4.378,wallBeige,stone)
    B(0,-.38,7.669,len+.18,.791,.989,wallBeige,stone)
    B(0,.12,8.188,len+.27,.51,.417,creamBand,cornice)
    B(0,.06,4.109,len+.04,.314,.139,creamBand,cornice)
    B(0,.065,.601,len+.13,.441,.179,creamBand,cornice)
    for(let u of [-3.031,.297,3.314]){
     B(u,.106,1.179,2.194,.142,2.085,winGlass,sash,.441)
     B(u,.176,1.049,2.391,.291,.152,creamBand,cornice)
    }
    for(let u of [.323,3.351]){
     B(u,.11,4.906,1.927,.125,2.24,winGlass,sash,.531)
     B(u,.171,4.786,2.19,.19,.147,creamBand,cornice)
    }
    for(let u of [r+.134,len*.5-.166]){
     B(u,.048,upper,.284,.429,3.793,brickCol,fired)
     B(u,-.825,upper,.187,.093,3.468,0x6c4933)
    }
    B(cut,-.821,7.671,3.271,.117,.165,0x6c4933)
    return
   }
   // 普通折边标准立面：深砖勒脚 + 压顶 + 浅米主体墙 + 乳白腰带 + 乳白顶檐
   B(0,-0.34,0,len+0.26,0.92,0.72,plinthCol,fired)
   B(0,-0.30,0.72+eps,len+0.30,1.02,0.14,plinthCap,cornice)
   B(0,-0.40,0.84,len+0.22,0.80,7.74,wallBeige,stone)
   B(0,0.06,4.16+eps,len+0.28,0.32,0.28,creamBand,cornice)
   B(0,0.14,8.16+eps,len+0.42,0.52,0.48,creamBand,cornice)

   if(i===-1){
    drawBayWindow(.081,1.718,.481)
   }else if(i===0){
    for(let n=-2;n<=2;n++)B(n*3.268,.115,.86,.446,.442,7.339,brickCol,fired)
    for(let n=0;n<4;n++)drawBayWindow((n-1.5)*3.268,2.129,.329+(n%3)*.24)
   }else if(i===1){
    // 西北斜边（4.53m）：1根转角老砖柱 + 1扇高窗
    B(-len*.5+0.22,0.12,0.84,0.68,0.46,7.34,brickCol,fired)
    drawBayWindow(0.05,1.88,0.42)
   }else if(i===2){
    // 西立面（8.28m）：2根老砖柱 + 2扇高窗
    for(let px of [-len*.5+0.22,0.0])B(px,0.12,0.84,0.66,0.44,7.34,brickCol,fired)
    drawBayWindow(-2.05,1.98,0.55)
    drawBayWindow(2.05,1.98,0.34)
   }else if(i===3){
    // 西南斜边（6.28m，南端嵌入西塔）：北半段1根老砖柱 + 1扇高窗
    B(-len*.5+0.22,0.12,0.84,0.66,0.44,7.34,brickCol,fired)
    drawBayWindow(-1.12,1.82,0.62)
   }else if(i===4){
    // 南西肩墙（4.93m，西端嵌入西塔）：东半段1扇窄高窗
    B(0.88,0.06,2.08,1.32,0.14,5.32,winGlass,sash,0.48)
    B(0.88,0.16,1.94,1.62,0.32,0.16,creamBand,cornice)
    B(0.88,0.15,4.14,1.48,0.28,0.28,creamBand,cornice)
   }else if(i===6){
    // 南东肩墙（4.61m，东端嵌入东塔）：西半段1扇窄高窗
    B(-0.82,0.06,2.08,1.32,0.14,5.32,winGlass,sash,0.58)
    B(-0.82,0.16,1.94,1.62,0.32,0.16,creamBand,cornice)
    B(-0.82,0.15,4.14,1.48,0.28,0.28,creamBand,cornice)
   }else if(i===7){
    // 东南斜边（4.69m，西端嵌入东塔）：东端转角老砖柱
    B(len*.5-0.22,0.12,0.84,0.68,0.46,7.34,brickCol,fired)
   }
  })
 }

 // 大厅中央的红褐色多边形顶高于外围一圈深灰色屋面。
 polyRing(scalePoly(1.017),8.64,.694,.319,greyTrim,cornice,.22)
 polyRing(scalePoly(1.024),8.942,1.211,.409,roofDark,roof,.197)
 fillPolySlab(scalePoly(.989),8.818,.457,roofDark,roofFelt,28)
 fillPolySlab(scalePoly(.928),9.224,.237,roofMid,roofFelt,28)
 polyRing(scalePoly(.932),9.27,.527,.253,roofRim,roof,.192)
 at(-.742,.328,PI/12,()=>{
  northFacetCap(12,6.011,9.395,.365,0x44404a,roofFelt)
  northFacetCap(12,5.802,9.746,1.125,0x8a7b72,stone)
  for(let i=0;i<12;i++)at(0,0,i*PI/6,()=>{
   B(0,5.817,9.874,2.758,.121,.771,0x4a5057,screenWall)
   B(0,5.95,10.625,3.181,.275,.226,0xe0d3bf,cornice)
  })
  const r=5.976,dh=.279
  for(let j=0;j<9;j++){
   let a=r-.644*j,y=10.798+j*dh
   northFacetCap(12,a,y,dh+.054,tint(tileRed,.94+.011*j),pantile)
   if(j<8)for(let k=0;k<12;k++){
    let t=(k+.5)*PI/6,b=(a-.286)/cos(PI/12)
    B(b*sin(t),b*cos(t),y+.151,.134,.709,.217,0x974d3d,roof,0,t)
   }
  }
  northFacetCap(8,.451,13.282,.33,0x684138,roof)
  B(0,0,13.584,.224,.235,.339,0x493f3d,roof)
 })

 // 手绘图保留一对小塔。树影遮住西侧，东侧能看到灰黑色顶。
 function drawTower(tx,tz,winFacets){
  const n=8,dAng=TAU/n,rWall=2.66
  at(tx,tz,0,()=>{
   // 底座、红砖八角筒身、乳白腰带、乳白顶檐、灰色挑檐收边
   for(let i=0;i<n;i++){
    let t=(i+.5)*dAng,eps=(i%2)*0.004
    let seg=(r)=>2*r*Math.tan(dAng*.5)+0.06
    B(sin(t)*2.74,cos(t)*2.74,0,seg(2.86),0.56,0.82,plinthCol,stone,0,t)
    B(sin(t)*rWall,cos(t)*rWall,0.82+eps,seg(2.78),0.52,7.62-eps*2,brickCol,fired,0,t)
    B(sin(t)*2.78,cos(t)*2.78,4.46+eps,seg(2.90),0.34,0.30-eps*2,creamBand,cornice,0,t)
    B(sin(t)*2.84,cos(t)*2.84,8.44+eps,seg(2.98),0.44,0.36-eps*2,creamBand,cornice,0,t)
    B(sin(t)*2.98,cos(t)*2.98,8.80+eps,seg(3.16),0.44,0.22-eps*2,greyTrim,roof,0,t)
   }
   // 外露面竖向楼梯高窗与砖角肋
   for(let idx=0;idx<winFacets.length;idx++){
    let fi=winFacets[idx],t=(fi+.5)*dAng
    B(sin(t)*2.92,cos(t)*2.92,2.05,0.92,0.18,5.15,winGlass,sash,0.44+idx*0.16,t)
    B(sin(t)*2.98,cos(t)*2.98,1.90,1.18,0.28,0.16,creamBand,cornice,0,t)
    B(sin(t)*2.98,cos(t)*2.98,7.18,1.18,0.28,0.16,creamBand,cornice,0,t)
   }
   for(let k=0;k<n;k++){
    let cAng=k*dAng
    let inBack=(tx<0&&(k===2||k===3))||(tx>0&&(k===5||k===6))
    if(!inBack)B(sin(cAng)*2.92,cos(cAng)*2.92,0.82,0.26,0.26,7.62,brickDark,fired,0,cAng)
   }
   at(0,0,PI/8,()=>{
    northFacetCap(n,3.061,8.734,.359,greyTrim,cornice)
    northFacetCap(n,2.842,9.066,.265,0x44424a,roofFelt)
    northFacetCap(n,2.079,9.296,.224,0x48464d,roofFelt)
   })
  })
 }
 drawTower(-7.25,7.75,[0,6,7])
 drawTower(7.55,7.35,[0,1,7])

 // 东西向过街廊。沿用图上两栋楼间的连接关系，廊下净空不低于 3.5。
 const bx0=9.77,bx1=20.704,blen=bx1-bx0,bcx=(bx0+bx1)*.5,bcz=1.915
 B(bcx,bcz,upper-.432,blen,3.678,.432,0xd4d0c7,stone)
 for(let s of duo){
  let wz=bcz+s*1.753
  B(bcx,wz,upper-.64,blen,.357,.612,creamBand,cornice)
  B(bcx,wz,upper-.071,blen,.253,.917,brickCol,fired)
  B(bcx,wz,upper+.813,blen,.426,.158,creamBand,cornice)
  B(bcx,wz,7.453,blen,.371,.431,creamBand,stone)
  B(bcx,wz+s*.163,7.848,blen+.17,.264,.29,greyTrim,roof)
  B(bcx,wz-s*.192,5.411,blen,.094,.119,0x7b513f)
  for(let k=0;k<=4;k++){
   let px=bx0+.348+k*(blen-.696)/4
   B(px,wz,upper+.885,.336,.312,2.473,brickCol,fired)
   B(px,wz-s*.136,5.178,.083,.108,.291,greyTrim)
   if(k===4)continue
   let wx=px+(blen-.696)/8
   B(wx,wz,6.958,2.27,.122,.52,winGlass,curtain,.308+.11*k)
   B(wx,wz,6.908,2.29,.14,.079,aluCol)
   B(wx,wz,5.227,.063,.135,2.219,aluCol)
   // 下层视窗透空，人在桥上能看见北侧长楼和南侧树带。
   for(let u of duo)B(wx+u*.546,wz,5.209,.037,.073,.237,aluCol)
  }
 }
 B(bcx,bcz,7.798,blen,3.523,.265,wallShade,stone)
 B(bcx,bcz,8.022,blen,3.959,.225,roofMid,roof)
 B(bcx,bcz,8.211,blen,3.307,.118,roofTop,roof)
 for(let i of [-1,0,1]){
  B(bcx+i*3.369,bcz,7.752,.681,.18,.063,0xffedc8,bulb,.85)
  B(bcx+i*3.369,bcz,3.809,.728,.236,.087,0xffe9cf,bulb,.8)
 }
 for(let s of duo){
  B(bcx+s*(blen*.5-1.541),bcz,upper-.025,.089,3.112,.043,0xa37553)
  B(bcx,bcz+s*1.247,upper-.028,blen,.081,.043,0xa37553)
 }
}
// 自主创新广场 / SUDA创新生态港。按北区 2 号楼平面、南门照片、改造后的访客照与新闻复原。
function northInnovationBlock(){
 const stoneWhite=0xebeae3,stoneCap=0xf4f3ed,stonePier=0xdddcda
 const colStone=0xc5c8cb,colBase=0x9ba0a6,colWarm=0xd4cdc0,plinthCol=0xbab8b2
 const soffitDark=0x586068,coreDark=0x252d36,roofDeck=0x858b91
 const louverBack=0x2a3037,louverFin=0x3c434c,frameDark=0x323840,frameAlu=0x9ba3a9
 const glassMain=0x506573,glassDeep=0x354e56,glassOpen=0x8eb0c2
 const stepA=0xcbc9c3,stepB=0xbebcb6,railCol=0xcfd5da

 // 地面树障覆盖：严格贴合OSM轮廓与面西入口台阶区
 cover(-7.35,-4.6,16.9,16.0)
 cover(8.2,1.3,14.6,33.6)
 cover(6.2,-16.7,10.6,2.8)
 cover(-16.65,-4.6,2.1,7.8,0,.75)

 // 竖向标高常量：首层挑廊高4.2m，标准层3.6m
 const y0=.48,y1=4.68,y2=5.40,fH=3.60,winH=3.18

 // 内部辅助：单根一层挑廊石柱（底座+柱身，位于y0..y1）
 function colPier(x,z){
  B(x,z,y0,.90,.90,.22,colBase,stone)
  B(x,z,y0+.22,.84,.84,y1-y0-.22,colStone,stone)
 }

 // 内部辅助：上悬外开窗（2级像素台阶向外支起，仅沿y轴定位，避免斜转与重面）
 function openAwning(x,zBase,yBot,w,h){
  let hHalf=h*.5
  B(x,zBase+.06,yBot+hHalf,w,.10,hHalf,glassOpen,pane,.32)
  B(x,zBase+.17,yBot,w,.13,hHalf+.01,glassOpen,pane,.48)
 }

 // 内部辅助：台阶与不锈钢扶手（局部+z朝外下降，run总进深，h总高）
 function stairBlock(w,run,h,cnt,railBoth=true,midRail=false){
  let du=run/cnt
  for(let i=0;i<cnt;i++){
   let sh=h*(1-i/cnt)
   B(0,(i+.5)*du,0,w,du+.01,sh,i%2?stepB:stepA,stone)
  }
  const addRail=rx=>{
   let topY=h+.86,endY=.86
   B(rx,.12,h,.06,.06,.88,railCol)
   B(rx,run*.5,h*.5,.06,.06,.88,railCol)
   B(rx,run-.10,.06,.06,.06,.82,railCol)
   // 分段阶梯式扶手横杆，避免倾斜穿插
   B(rx,run*.25,topY-.14,.07,run*.50,.06,railCol)
   B(rx,run*.75,endY+.12,.07,run*.50,.06,railCol)
   B(rx,run*.50,endY+.12,.07,.07,topY-endY-.20,railCol)
  }
  if(railBoth){for(let s of duo)addRail(s*(w*.5-.14))}
  if(midRail)addRail(0)
 }

 // 内部辅助：一层退凹通高玻璃幕墙（置于局部z=0核心面外侧0..0.24）
 function groundGlassRun(len,nDiv,openIdx=-1,seed=0){
  B(0,.12,y0,len,.24,.42,colBase,stone)
  B(0,.10,y0+.42,len-.06,.18,y1-y0-.56,glassDeep,curtain,.34+(seed%4)*.12)
  B(0,.22,y0+2.68,len-.02,.08,.12,frameAlu)
  B(0,.22,y1-.22,len-.02,.08,.12,frameDark)
  let dx=len/nDiv
  for(let i=0;i<=nDiv;i++){
   let lx=-len*.5+i*dx
   B(lx,.22,y0+.42,.10,.10,y1-y0-.56,i===0||i===nDiv?frameDark:frameAlu)
  }
  if(openIdx>=0&&openIdx<nDiv){
   let ox=-len*.5+(openIdx+.5)*dx
   openAwning(ox,.20,y0+1.42,min(1.25,dx*.76),1.18)
  }
 }

 // 内部辅助：上层组合立面（局部z=0为核心面，0..0.34为幕墙与竖百叶区，楼板挑檐至0.38无重面）
 function facadeRun(yStart,floors,bays,seedOff){
  let yTop=yStart+floors*fH-.42,totH=yTop-yStart
  for(let b=0;b<bays.length;b++){
   let [u0,u1,kind,openF]=bays[b],bw=u1-u0,uc=(u0+u1)*.5
   if(kind==='P'){
    B(uc,.132,yStart,bw,.257,totH,frameDark)
    B(uc,.296,yStart,.097,.146,totH,0x88847c)
   }else if(kind==='L'){
    // 南门石墙背后可见连续横百叶和深色竖梃。用与图书馆相同的金属遮阳板材质。
    for(let j=0;j<floors;j++)B(uc,.128,yStart+j*fH,bw-.046,.248,winH,0x2c3d45,23,(j+b*3+seedOff)%9*.111)
    for(let s of duo)B(uc+s*(bw*.5-.058),.294,yStart,.096,.114,totH,louverFin)
   }else if(kind==='G'){
    // 通高玻璃窗：按层设玻璃与差异化夜灯v，竖梃贯通层间
    for(let j=0;j<floors;j++){
     let fy=yStart+j*fH
     let lit=.18+(((seedOff+b*5+j*7)%9)/9)*.64
     B(uc,.09,fy,bw-.06,.18,winH,glassMain,curtain,lit)
     if(j===openF){
      let ox=uc+(b%2?-.22:.22)*bw
      openAwning(ox,.18,fy+.72,min(1.18,bw*.32),1.04)
     }
    }
    let divs=max(1,round(bw/2.7))
    for(let m=1;m<divs;m++){
     B(u0+bw*m/divs,.24,yStart,.09,.12,totH,frameDark)
    }
   }
  }
 }

 // 西翼基座 (x -15.7..1.0, z -12.5..3.3)
 B(-7.35,-4.6,0,16.7,15.8,y0,plinthCol,stone)
 // 东侧贯通长楼基座 (x 1.0..15.4, z -15.4..18.0)
 B(8.2,1.3,0,14.4,33.4,y0,plinthCol,stone)
 // 北端机房基座 (x 1.0..11.4, z -18.0..-15.4)
 B(6.2,-16.7,0,10.4,2.6,y0,plinthCol,stone)

 // 一层内退深色核心（与外柱线保持约2m进深挑廊，x=3.30处无缝相接）
 B(-5.05,-4.6,y0,16.7,11.2,y1-y0-.14,coreDark)
 B(8.2,1.2,y0,9.8,29.0,y1-y0-.14,coreDark)
 // 一层挑廊深灰吊顶（内收于二层石质挑檐下）
 B(-7.33,-4.6,y1-.14,16.66,15.72,.14,soffitDark)
 B(8.18,1.3,y1-.14,14.36,33.32,.14,soffitDark)

 // 西翼西侧立柱（中段z=-4.6留7.5m宽主入口门廊）
 for(let cz of [-12.07,2.87])colPier(-15.27,cz)
 // 西翼南侧与北侧挑廊立柱
 for(let cx of [-11.10,-6.90,-2.70]){colPier(cx,2.87);colPier(cx,-12.07)}
 // 内拐角与东楼西侧（西南庭院）挑廊立柱
 for(let cz of [2.87,7.77,12.67,17.57])colPier(1.43,cz)
 // 东楼南端立柱
 for(let cx of [5.95,10.45,14.97])colPier(cx,17.57)
 // 东楼东侧全长挑廊立柱
 for(let cz of [-14.97,-10.32,-5.67,-1.02,3.63,8.28,12.93])colPier(14.97,cz)
 // 东楼西北小凹角立柱
 colPier(1.43,-14.97)

 // 校方访客合影里的门口。自动平移门上方有四扇气窗，两侧各一列四块铭牌。
 at(-13.40,-4.6,-H,()=>{
  for(let s of duo){
   at(4.39*s,0,0,()=>groundGlassRun(2.287,2,-1,1))
   B(s*2.971,.153,y0,.724,.331,y1-y0-.08,0xe4d9c5,stone)
   for(let j=0;j<4;j++){
    const y=y0+1.098+j*.521
    B(s*2.966,.342,y,.642,.066,.482,s<0?0xbc934d:0xbab5a4,cornice)
    for(let k=0;k<2;k++)B(s*2.967,.388,y+.139+k*.103,k?.438:.318,.033,.043,s<0?0x644337:0x755e52)
   }
  }
  B(0,.081,y0,5.208,.169,y1-y0-.069,0x273e49,curtain,.686)
  B(0,.212,y0+2.321,5.153,.136,.272,0xb3aba0)
  B(0,.227,y0+2.426,.147,.169,.134,0x433e3c)
  for(let i=-2;i<=2;i++)B(1.289*i,.194,y0+2.598,.077,.133,1.524,frameDark)
  for(let s of duo){
   B(s*2.513,.194,y0,.164,.104,2.336,0x9e9a8f)
   B(s*1.776,.196,y0,.091,.114,2.321,0xc4bdaf)
   B(s*1.292,.231,y0,.929,.093,2.313,0x425e6a,pane,.543)
   B(s*.847,.294,y0,.082,.069,2.323,frameAlu)
  }
  B(0,.303,y0,.041,.078,2.309,frameDark)
 })
 // 西翼南侧退凹玻璃墙 (z=1.00，双联外开窗呼应实拍)
 at(-5.2,1.00,0,()=>{
  groundGlassRun(16.2,6,1,3)
  openAwning(-1.35,.20,y0+1.42,1.22,1.18)
 })
 // 西翼北侧退凹玻璃墙 (z=-10.20)
 at(-5.2,-10.20,PI,()=>groundGlassRun(16.2,6,4,4))
 // 东楼西侧（西南庭院）退凹玻璃墙 (x=3.30, z 1.0..15.7)
 at(3.30,8.35,-H,()=>{
  groundGlassRun(14.6,5,3,5)
  // 庭院侧玻璃辅门
  B(-1.45,.18,y0,2.20,.14,2.62,0x27404e,curtain,.74)
  B(-1.45,.26,y0+2.58,2.28,.10,.12,frameAlu)
 })
 // 东楼南侧退凹玻璃墙 (z=15.70, x 3.3..13.1)
 at(8.2,15.70,0,()=>{
  groundGlassRun(9.7,4,0,6)
  B(0,.18,y0,2.30,.14,2.64,0x27404e,curtain,.76)
 })
 // 东楼东侧退凹玻璃墙 (x=13.10, z -13.3..15.7)
 at(13.10,1.20,H,()=>{
  groundGlassRun(28.8,9,2,7)
  openAwning(6.4,.20,y0+1.42,1.26,1.18)
 })

 at(-15.70,-4.6,-H,()=>{
  // 黄白色方柱向前与二层挑廊齐平，门前是四道宽石阶，参照照片移除中央扶手。
  B(0,-1.043,y1-.183,7.383,2.239,.168,0xeeeadf,cornice)
  B(0,.036,y1-.117,7.754,.277,.833,stoneWhite,cornice)
  for(let s of duo){
   B(s*3.756,-.168,y0,.823,.739,y1-y0-.074,0xf7f2e7,stone)
   for(let i=0;i<2;i++)B(s*(1.172+1.307*i),-.672,y1-.214,.239,.216,.038,0xfff2d9,bulb,.74)
  }
  stairBlock(7.331,1.454,y0,4,false,false)
 })
 // 西南内院挑廊局部台阶与扶手（位于L形凹院内，不超出建筑包络）
 at(1.00,10.2,-H,()=>stairBlock(4.40,1.35,y0,3,true,false))
 // 东楼南侧挑廊嵌入式局部台阶与扶手（不超出z=18.0）
 at(8.2,16.75,0,()=>stairBlock(4.40,1.25,y0,3,true,false))

 // 二层底石质挑檐（环绕三部分，x=0.96与z=-15.46处无缝拼接）
 B(-7.40,-4.6,y1,16.72,15.92,y2-y1,stoneWhite,cornice)
 B(8.21,1.3,y1,14.50,33.52,y2-y1,stoneWhite,cornice)
 B(6.21,-16.76,y1,10.50,2.60,y2-y1,stoneWhite,cornice)

 // 上层内退核心（内收0.34m以供百叶与玻璃幕墙嵌装，无共面冲突）
 B(-7.01,-4.6,y2,16.70,15.12,3*fH-.42,coreDark)
 B(8.20,1.3,y2,13.72,32.72,4*fH-.42,coreDark)
 B(6.20,-16.36,y0,9.72,2.60,y2+3*fH-.42-y0,stonePier,stone)

 // 上层细深灰横框与窗下的灰金属板连成通长深色带。
 for(let ly of [y2+winH,y2+fH+winH]){
  B(-7.39,-4.6,ly,16.70,15.88,.42,0x4b555b,cornice)
  B(8.20,1.3,ly,14.48,33.48,.42,0x4b555b,cornice)
  B(6.20,-16.74,ly,10.48,2.60,.42,0x4b555b,cornice)
 }
 // 东楼4/5层间腰线
 B(8.20,1.3,y2+2*fH+winH,14.48,33.48,.42,0x4b555b,cornice)

 // 转角白色石柱墩（各外转角0.34x0.34，避免邻面交错）
 const hW=3*fH-.42,hE=4*fH-.42
 B(-15.53,-12.33,y2,.34,.34,hW,0x555d62,stone)
 B(-15.53,3.13,y2,.34,.34,hW,0x555d62,stone)
 B(15.23,17.83,y2,.34,.34,hE,0x555d62,stone)
 B(1.17,17.83,y2,.34,.34,hE,0x555d62,stone)
 B(15.23,-15.23,y2,.34,.34,hE,0x555d62,stone)
 B(1.17,-15.23,y2+3*fH,.34,.34,winH,stonePier,stone)
 B(1.17,-17.83,y0,.34,.34,y2+hW-y0,stonePier,stone)
 B(11.23,-17.83,y0,.34,.34,y2+hW-y0,stonePier,stone)

 // 6.1 西翼西立面 (x=-15.36, 4层：2-4层共3层，宽15.12)
 at(-15.36,-4.6,-H,()=>facadeRun(y2,3,[
  [-7.56,-4.20,'L',-1],[-4.20,-3.64,'P',-1],[-3.64,3.64,'G',1],[3.64,4.20,'P',-1],[4.20,7.56,'L',-1]
 ],1))
 // 6.2 西翼南立面 (z=2.96, 2-4层，x -15.36..1.00 宽16.36，中心-7.18)
 at(-7.18,2.96,0,()=>facadeRun(y2,3,[
  [-8.18,-5.18,'L',-1],[-5.18,-4.66,'P',-1],[-4.66,.06,'G',0],[.06,.58,'P',-1],[.58,3.28,'L',-1],[3.28,3.80,'P',-1],[3.80,8.18,'G',2]
 ],2))
 // 6.3 西翼北立面 (z=-12.16, 2-4层，x -15.36..1.00)
 at(-7.18,-12.16,PI,()=>facadeRun(y2,3,[
  [-8.18,-3.80,'G',1],[-3.80,-3.28,'P',-1],[-3.28,-.58,'L',-1],[-.58,-.06,'P',-1],[-.06,4.66,'G',0],[4.66,5.18,'P',-1],[5.18,8.18,'L',-1]
 ],3))

 // 6.4 东楼东立面 (x=15.06, 5层：2-5层共4层，z -15.06..17.66 宽32.72)
 at(15.06,1.30,H,()=>facadeRun(y2,4,[
  [-16.36,-11.70,'G',1],[-11.70,-11.16,'P',-1],[-11.16,-8.00,'L',-1],[-8.00,-7.46,'P',-1],
  [-7.46,-1.40,'G',2],[-1.40,-.86,'P',-1],[-.86,2.10,'L',-1],[2.10,2.64,'P',-1],
  [2.64,8.70,'G',0],[8.70,9.24,'P',-1],[9.24,12.20,'L',-1],[12.20,12.74,'P',-1],[12.74,16.36,'G',3]
 ],4))
 // 6.5 东楼南立面 (z=17.66, 2-5层，x 1.34..15.06 宽13.72)
 at(8.20,17.66,0,()=>facadeRun(y2,4,[
  [-6.86,-3.86,'L',-1],[-3.86,-3.32,'P',-1],[-3.32,3.32,'G',1],[3.32,3.86,'P',-1],[3.86,6.86,'L',-1]
 ],5))
 // 6.6 东楼西立面-西南庭院段 (x=1.34, 2-5层，z 2.96..17.66 宽14.70，中心10.31)
 at(1.34,10.31,-H,()=>facadeRun(y2,4,[
  [-7.35,-4.45,'L',-1],[-4.45,-3.93,'P',-1],[-3.93,1.25,'G',0],[1.25,1.77,'P',-1],[1.77,4.25,'L',-1],[4.25,4.77,'P',-1],[4.77,7.35,'G',2]
 ],6))
 // 6.7 东楼西立面-西北小凹段 (x=1.34, 2-4层，z -15.06..-12.16 宽2.90)
 at(1.34,-13.61,-H,()=>facadeRun(y2,3,[[-1.45,1.45,'L',-1]],7))
 // 6.8 东楼西立面-5层高出西翼屋面段 (x=1.34, 仅5层，z -15.06..2.96 宽18.02，中心-6.05)
 at(1.34,-6.05,-H,()=>facadeRun(y2+3*fH,1,[
  [-9.01,-5.90,'L',-1],[-5.90,-5.36,'P',-1],[-5.36,.10,'G',0],[.10,.64,'P',-1],[.64,3.40,'L',-1],[3.40,3.94,'P',-1],[3.94,9.01,'G',-1]
 ],8))
 // 6.9 东楼北立面-东北露明段 (z=-15.06, 2-5层，x 11.40..15.06 宽3.66，中心13.23)
 at(13.23,-15.06,PI,()=>facadeRun(y2,4,[[-1.83,1.25,'L',-1],[1.25,1.83,'P',-1]],9))
 // 6.10 东楼北立面-5层高出北端机房段 (z=-15.06, 仅5层，x 1.34..11.40 宽10.06，中心6.37)
 at(6.37,-15.06,PI,()=>facadeRun(y2+3*fH,1,[
  [-5.03,-1.20,'G',-1],[-1.20,-.68,'P',-1],[-.68,1.90,'L',-1],[1.90,2.42,'P',-1],[2.42,5.03,'G',-1]
 ],10))

 // 北立面：设备黑灰竖百叶与底层检修门
 at(6.20,-17.66,PI,()=>{
  facadeRun(y2,3,[[-4.86,-1.10,'L',-1],[-1.10,-.54,'P',-1],[-.54,.96,'G',-1],[.96,1.52,'P',-1],[1.52,4.86,'L',-1]],11)
  // 机房一层设备百叶与金属检修门
  B(-2.75,.12,y0,3.60,.24,y1-y0-.14,louverBack,screenWall)
  B(2.90,.12,y0,3.20,.24,y1-y0-.14,louverBack,screenWall)
  B(.10,.12,y0,1.65,.22,2.85,0x454d55,stone)
  B(.10,.25,y0+1.15,.08,.06,.45,railCol)
 })
 // 机房东西两侧百叶
 at(1.34,-16.36,-H,()=>facadeRun(y2,3,[[-1.12,1.12,'L',-1]],12))
 at(11.06,-16.36,H,()=>facadeRun(y2,3,[[-1.12,1.12,'L',-1]],13))
 B(1.22,-16.36,y0,.24,2.20,y1-y0-.14,louverBack,screenWall)
 B(11.18,-16.36,y0,.24,2.20,y1-y0-.14,louverBack,screenWall)

 // 8.1 西翼4层平顶压檐与屋面 (顶高17.28)
 const rW=y2+3*fH-.42
 B(-7.46,-4.6,rW,16.84,16.16,.68,stoneWhite,cornice)
 B(-7.12,-4.6,rW+.68,16.16,14.80,.18,roofDeck,roof)
 // 西翼三面女儿墙与可积雪白色压顶
 B(-15.48,-4.6,rW+.68,.48,15.84,.66,stoneWhite,stone)
 B(-7.14,3.08,rW+.68,16.20,.48,.66,stoneWhite,stone)
 B(-7.14,-12.28,rW+.68,16.20,.48,.66,stoneWhite,stone)
 B(-15.48,-4.6,rW+1.34,.58,15.96,.16,stoneCap,roof)
 B(-7.12,3.08,rW+1.34,16.16,.58,.16,stoneCap,roof)
 B(-7.12,-12.28,rW+1.34,16.16,.58,.16,stoneCap,roof)
 // 西翼屋顶条形采光窗与低矮设备风井
 B(-7.4,-4.6,rW+.86,6.80,2.60,.52,stonePier,cornice)
 B(-7.4,-4.6,rW+1.38,6.20,2.05,.14,0x527588,curtain,.28)
 B(-11.8,-7.8,rW+.86,2.80,2.20,.72,louverBack,screenWall)
 B(-11.8,-7.8,rW+1.58,2.94,2.34,.10,stoneCap,roof)

 // 8.2 北端机房平顶压檐与排风井 (顶高17.18)
 B(6.21,-16.79,rW,10.66,2.70,.68,stoneWhite,cornice)
 B(6.20,-16.48,rW+.68,9.44,2.08,.18,roofDeck,roof)
 B(6.20,-17.78,rW+.68,10.40,.46,.58,stoneWhite,stone)
 B(1.22,-16.50,rW+.68,.46,2.10,.58,stoneWhite,stone)
 B(11.18,-16.50,rW+.68,.46,2.10,.58,stoneWhite,stone)
 B(6.20,-17.78,rW+1.26,10.50,.56,.14,stoneCap,roof)
 B(1.22,-16.47,rW+1.26,.56,2.06,.14,stoneCap,roof)
 B(11.18,-16.47,rW+1.26,.56,2.06,.14,stoneCap,roof)
 B(6.20,-16.55,rW+.86,4.20,1.40,.68,0x9ea5ab,condenser)
 B(6.20,-16.55,rW+1.54,4.36,1.54,.10,roofDeck,roof)

 // 8.3 东侧5层长楼平顶压檐与屋顶楼梯间机房 (顶高21.06，屋顶机房23.16)
 const rE=y2+4*fH-.42
 B(8.20,1.3,rE,14.76,33.76,.76,stoneWhite,cornice)
 B(8.20,1.3,rE+.76,13.40,32.40,.18,roofDeck,roof)
 // 东楼四面女儿墙与可积雪白色压顶（转角错开无重叠）
 B(1.23,1.3,rE+.76,.50,33.40,.76,stoneWhite,stone)
 B(15.17,1.3,rE+.76,.50,33.40,.76,stoneWhite,stone)
 B(8.20,-15.15,rE+.76,13.44,.50,.76,stoneWhite,stone)
 B(8.20,17.75,rE+.76,13.44,.50,.76,stoneWhite,stone)
 B(1.23,1.3,rE+1.52,.60,33.50,.16,stoneCap,roof)
 B(15.17,1.3,rE+1.52,.60,33.50,.16,stoneCap,roof)
 B(8.20,-15.15,rE+1.52,13.34,.60,.16,stoneCap,roof)
 B(8.20,17.75,rE+1.52,13.34,.60,.16,stoneCap,roof)
 // 屋顶退台电梯机房与百叶围挡
 B(7.8,-2.2,rE+.94,6.60,7.80,2.18,stoneWhite,stone)
 B(4.44,-2.2,rE+1.44,.14,5.40,1.18,louverBack,screenWall)
 B(11.16,-2.2,rE+1.44,.14,5.40,1.18,louverBack,screenWall)
 B(7.8,-2.2,rE+3.12,7.10,8.30,.24,stoneCap,roof)
 B(8.2,8.6,rE+.94,6.20,5.20,.96,louverBack,screenWall)
 B(8.2,8.6,rE+1.90,6.40,5.40,.12,roofDeck,roof)
 B(8.2,-10.2,rE+.94,5.40,3.80,.88,0xa5acb2,condenser)
 B(8.2,-10.2,rE+1.82,5.60,4.00,.10,roofDeck,roof)
 // 2026 年改造后，“SUDA创新生态港”红字立在楼顶。朝干将路布置，钢架高度推定。
 const signY=rE+1.716
 for(let s of duo)B(8.2,17.582,signY+.773+s*.382,12.501,.079,.062,0x4e5051)
 for(let i=-4;i<=4;i++)B(8.2+i*1.439,17.578,signY-.241,.079,.098,1.607,0x52595e)
 lettering(4.612,17.737,signY+.807,'SUDA',4.438,1.482,0xc52a28,false,true)
 lettering(10.488,17.737,signY+.831,'创新生态港',7.237,1.664,0xc52a28,false,true)
}

// 校方地点对应校内东西向长楼，原来用的折形轮廓在眼科医院用地内。
// 北立面的三层窗、四列空调和车棚据全景。南门和小屋脊按屋面影像，开间为估计。
function northSilkSchool(){
 const w=43.812,d=12.314,base=.509,F=3.373,top=base+3*F
 const wallC=0xd2c7ac,warm=0xe6ddc3,light=0xefe9d8,steel=0x878988,plinth=0x8d877c
 const dark=0x283d37,glass=0x3c5148,line=0xb4ad9e,tile=0x56504c
 cover(0,0,w+.227,d+.219)
 cover(0,d*.5+1.103,6.031,2.558)
 B(0,0,0,w+.187,d+.195,base,plinth,stone)
 B(0,0,base-.012,w,d,top-base,wallC,wall)
 B(0,0,base,w+.294,d+.236,.123,0xbeb7a7,cornice)
 for(let y of [base+F-.073,base+2*F-.072,top-.183]){
  B(0,0,y-.031,w+.192,d+.189,.132,line,cornice)
  B(0,0,y+.093,w+.256,d+.253,.063,warm,cornice)
 }
 B(0,0,top-.144,w+.718,d+.969,.18,light,cornice)
 const n=9,pitch=.209,run=(d+1.274)/(2*n)
 for(let j=0;j<n;j++){
  let len=2*(n-j)*run,y=top+j*pitch
  B(0,0,y,w,len-.631,pitch+.027,wallC,wall)
  for(let s of duo){
   const z=s*(len-run)*.5
   B(0,z,y+.032,w+.692,run+.061,pitch+.079,s>0?tile:0x4f4a47,pantile)
   B(s*(w*.5+.316),0,y+.012,.213,len+.023,pitch+.089,0x70645c,cornice)
  }
 }
 B(0,0,top+n*pitch+.021,w+.991,.406,.213,0x6b6059,roof)
 for(let s of duo){
  B(s*(w*.5+.342),0,top+n*pitch+.222,.321,.49,.131,0x877970,roof)
  B(0,s*(d*.5+.62),top+.012,w+.718,.167,.186,0x71665f,cornice)
 }
 function windowUnit(x,y,span,hh,lit){
  B(x,.053,y-.036,span+.204,.126,hh+.158,line,stone)
  B(x,.117,y,span,.118,hh,dark)
  B(x,.186,y+.087,span-.153,.086,hh-.151,glass,pane,lit)
  for(let q of duo)B(x+q*span*.163,.228,y+.067,.071,.083,hh-.113,0x30423e)
  B(x,.227,y+hh*.767,span-.112,.081,.071,dark)
  B(x,.176,y-.134,span+.343,.348,.14,warm,cornice)
 }
 for(let s of duo)at(0,s*d*.5,s<0?PI:0,()=>{
  const garden=s<0
  for(let i=-6;i<=6;i++){
   let x=i*3.278
   for(let j=0;j<3;j++){
    let y=base+j*F,v=.119+((7*i+13*j+97)%17)*.022
    if(!garden&&i===0)continue
    windowUnit(x,y+.728,2.118,1.837,v)
    if(garden&&(j?[-3,-1,2,5].includes(i):i%2===0)){
     let u=x+.854,h=j?y+.067:.152
     B(u,.394,h,.918,.544,.619,0xd6d3c7,condenser)
     B(u,.381,h-.079,1.004,.621,.082,0x737675)
     B(u+.441,.16,h+.29,.381,.145,.107,0x8a8984)
     if(j)for(let q of duo)B(u+q*.292,.191,h-.294,.056,.197,.246,0x70736c)
    }
   }
  }
  for(let q of duo){
   let x=(w*.5-.492)*q
   B(x,.129,.131,.135,.193,top-.17,steel)
   B(x,.136,top-.421,.269,.324,.293,0x8c8e84,cornice)
   for(let j=0;j<3;j++)B(x,.171,base+j*F+.427,.191,.252,.087,0xbdb6a8)
  }
  if(garden)return
  // 门廊与主屋相接的小山墙。台阶收在墙内步道以北。
  B(0,.318,base,4.43,.788,top-base,wallC,wall)
  for(let j=1;j<3;j++){
   at(0,.712,0,()=>windowUnit(0,base+.766+F*j,2.499,1.829,.41))
   B(0,.348,base+F*j-.071,4.457,.872,.136,line,cornice)
  }
  B(0,.569,base,3.314,.47,2.88,0x715642)
  B(0,.788,base+.078,3.038,.148,2.677,0x314842,curtain,.533)
  for(let i=-1;i<=1;i++)B(i*.815,.889,base+.063,.093,.102,2.696,0x624c3e)
  B(0,.901,base+2.084,3.064,.114,.123,0x725441)
  for(let q of duo){
   let x=q*2.159
   B(q*.125,.963,base+.938,.046,.094,.571,0xb4996a)
   B(x,1.731,base,.488,.494,.354,plinth,stone)
   B(x,1.734,base+.348,.349,.374,2.774,warm,stone)
   B(x,1.736,3.607,.527,.566,.222,light,cornice)
   B(q*2.109,.634,3.752,.247,.284,top-3.628,warm,stone)
  }
  B(0,1.038,3.822,5.156,2.219,.232,warm,cornice)
  B(0,1.113,4.039,5.37,2.311,.138,0x786f64,roof)
  B(0,2.177,3.732,3.044,.157,.631,0x5f382b)
  lettering(0,2.278,4.047,'丝韵楼',2.147,.548,0xffe0ac,false,false,true)
  B(0,1.278,3.742,.427,.422,.086,0xffe4ad,bulb,.731)
  B(0,1.044,.011,5.118,2.031,base,plinth,stone)
  for(let j=0;j<3;j++)B(0,2.207+.323*j,.009,5.117,.337,(3-j)*.126,j%2?0xb9af9d:0xc9bead,stone)
  for(let j=0;j<7;j++){
   let y=top+j*.238,span=(7-j)*.781
   B(0,.341,y,span-.327,.729,.261,wallC,wall)
   for(let q of duo)B(q*(span-.39)*.5,-1.799,y+.073,.448,5.921,.29,tile,pantile)
  }
  B(0,-2.37,top+1.719,.447,7.029,.186,0x71665c,roof)
 })
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let j=0;j<3;j++)for(let q of duo)windowUnit(q*2.716,base+.719+F*j,1.499,1.821,.211+j*.077)
  B(0,.126,top+.09,.897,.27,.727,0x514b40,screenWall)
  B(0,.18,top+.794,1.079,.355,.113,warm,cornice)
 })
 // 北面最靠东一段有深色弧顶单车棚。
 at(16.089,-d*.5-1.566,PI,()=>{
  const l=10.488,metal=0x535956
  for(let j=0;j<=4;j++){
   let x=(j-2)*(l-.351)/4
   for(let q of duo)B(x,q*1.154,.004,.077,.083,2.24,metal)
   B(x,0,2.181,.083,2.483,.082,metal)
  }
  for(let j=-4;j<=4;j++){
   let h=2.141+.658*Math.sqrt(1-(j/4.08)**2)
   B(0,j*.312,h,l,.352,.125,0x434b4c,roofFelt)
   for(let q of duo)B(q*l*.5,j*.312,h-.049,.088,.357,.154,0x767b76)
  }
  for(let q of duo)B(0,q*1.172,2.141,l,.098,.136,metal)
  for(let [x,c] of [[-4.148,0x848b8f],[-3.34,0xb65543],[-1.587,0x314353],[1.071,0x609096],[3.681,0x35434b]])
   parkedCycle(x,.032,H-.179,c)
 })
}

// 西侧 L 形楼的轮廓来自手绘图和校内相邻楼的测绘。校园目录与导览楼号不一，
// 保留独立的折楼，不将其并入丝韵楼，也不改动溢文桥东的 16 号楼入口。
function northSilkWestWing(){
 const wallC=0xcecbc1,trim=0xf0e8d9,ash=0x9c9b92,blue=0x455b66,top=10.627
 function block(x,z,w,d){
  cover(x,z,w,d)
  B(x,z,.022,w+.081,d+.081,.378,0x90897e,stone)
  B(x,z,.388,w,d,top-.432,wallC,stone)
  for(let y of [3.717,7.055])B(x,z,y,w+.166,d+.165,.162,0xe1dcd1,cornice)
  B(x,z,top-.049,w+.517,d+.502,.23,trim,cornice)
  B(x,z,top+.178,w+.021,d+.031,.137,0x6d6c69,roofFelt)
 }
 // 东侧窄翼的北端留一道退台。南端短翼朝西伸出。
 block(0,0,9.16,33.758)
 block(-10.502,10.706,11.872,12.412)
 function faceRow(x,z,a,span,cols,door=false){
  at(x,z,a,()=>{
   for(let j=0;j<3;j++)for(let i=0;i<cols;i++){
    let u=span*((i+.5)/cols-.5),h=.434+3.369*j
    if(door&&!j&&i===floor(cols/2)){
     B(u,.132,.199,2.726,.285,2.951,0x51616a,curtain,.523)
     B(u,.222,.211,.136,.177,2.95,ash)
     B(u,.547,3.521,3.465,1.381,.174,trim,cornice)
     B(u,.631,.018,3.131,1.297,.224,ash,stone)
     B(u,1.423,.014,3.137,.324,.105,0xb5ae9f,stone)
     continue
    }
    B(u,.051,h+.793,1.731,.165,1.768,blue,sash,.17+(j*11+i*7)%15*.036)
    B(u,.152,h+.697,1.993,.291,.113,trim,cornice)
    if(j&&i%3===1)B(u+.47,.295,h+.075,.819,.479,.532,0xcac4b4,condenser)
   }
   B(0,.11,top+.285,span,.261,.353,0xb3b4b0,stone)
   B(0,.138,top+.629,span+.162,.325,.096,trim,cornice)
   for(let s of duo)B(s*(span*.5-.201),.112,.173,.132,.213,top-.09,ash)
  })
 }
 faceRow(0,-16.879,PI,9.16,2)
 faceRow(4.58,0,H,33.758,9,true)
 faceRow(-4.58,-6.196,-H,21.368,6)
 faceRow(-10.5,4.5,PI,11.841,3,true)
 faceRow(-16.438,10.706,-H,12.412,4)
 faceRow(-5.916,16.921,0,21.031,6)
 northRoofHatch(-.542,-8.471,top+.309,3.512,4.381,1.263,wallC,0x777570)
}
function northSilkCourt(){
 const x=347.581,z=-694.701
 reserve(347.57,-695.584,47.574,14.142)
 reserve(x,-671.204,51.033,5.852)
 rect(347.336,z,43.91,9.48,'#b8ad9c',0,.691)
 rect(x,-693.712,5.267,12.479,'#cabca7',0,.26)
 // 知行楼南有方形与八角形花坛。细链围着两侧小草坪，南北、东西各留一条通路。
 function chain(x,z,w,a){
  at(x,z,a,()=>{
   const iron=0x555554,n=round(w/2.063)
   for(let j=0;j<n;j++){
    let u=w*(j/n-.5),v=u+w/n,m=(u+v)*.5
    B(u,0,.016,.082,.081,.583,iron)
    B(u,0,.587,.116,.119,.104,0x686c65)
    overheadBar(u,0,.556,m,0,.33,.044,iron)
    overheadBar(m,0,.33,v,0,.557,.044,iron)
   }
  })
 }
 for(let s of duo)for(let a of [-14.324,-5.571,5.574,14.326]){
  let u=x+a,v=z+s*2.929,inner=abs(a)<8,w=inner?5.741:8.619,d=3.138
  rect(u,v,w+.287,d+.281,'#958a76',0,.393)
  rect(u,v,w,d,'#89aa55',0,.174)
  B(u,v,.009,w,d,.106,0x86a04b,pine)
  for(let q of duo){
   chain(u,v+q*d*.5,w,q>0?PI:0)
   chain(u+q*w*.5,v,d,q>0?-H:H)
  }
  if(s<0&&inner){
   for(let i=0;i<8;i++){
    let t=(i+.5)*TAU/8,dx=w*.337*cos(t),dz=d*.311*sin(t)
    B(u+dx,v+dz,.108,.542,.515,.369,0x78a242,pine)
    B(u+dx+.046,v+dz,.458,.216,.195,.127,i%2?0xdca4a2:0xeab154)
   }
  }
 }
 for(let a of [-9.696,9.696]){
  rect(x+a,z,2.162,9.273,'#cbbda4',0,.263)
  for(let i=0;i<8;i++){
   let t=TAU*i/8
   rect(x+a+2.413*sin(t),z+2.413*cos(t),2.093,.872,'#d1c1a8',t,.12)
  }
 }
 rect(x,z,6.121,3.524,'#c7b8a2',0,.537)
 for(let j=-3;j<=3;j++)rect(x,z+j*1.268,3.09,.068,'#aa9b86')
 const previous=seed
 seed=101183
 for(let [u,v,h,t] of [[332.253,-697.559,12.674,.375],[335.838,-691.704,10.891,.039],[358.879,-697.731,13.029,.337],[351.998,-691.651,7.632,.062],[327.578,-690.294,8.624,.33],[367.786,-691.416,9.027,.057],[373.602,-695.732,13.611,.376]]){
  tree(u,v,h,t,{crown:.839,trunk:.675})
  const w=round(h*.084*4)*.25*.677+.049
  B(u,v,.032,w,w,1.273,0xefeada,stone)
 }
 seed=previous
 at(311.731,-690.301,0,northSilkWestWing)
 reserve(318.661,-692.061,4.931,8.327)
 rect(319.543,-690.283,6.579,6.038,'#b8b4a8',0,.559)
 rect(301.298,-688.85,4.239,9.543,'#bdb7ab',0,.387)
 reserve(301.298,-688.85,4.911,9.827)
 northSilkWall()
 // 丝韵楼小院：休息长椅、公告栏、双分类垃圾桶与暖光矮柱灯
 northBench(341.0,-699.4,0)
 northBench(354.2,-699.4,0)
 northNoticeBoard(339.2,-689.183,PI,'丝韵公告')
 northDualBin(355.32,-689.23,PI)
 northBollardLight(344.2,-699.53)
 northBollardLight(351.0,-699.53)
}

function northSilkWall(){
 const iron=0x3a4144,light=0xe7e5dc,tile=0xc6b9a9
 // 小院的矮墙上是黑色铁栅，西角小屋及一排细红柱棚依全景和屋面示意。
 function grille(x,z,w,a=0){
  at(x,z,a,()=>{
   let n=round(w/3.156)
   cover(0,0,w,.617,0,.587)
   B(0,0,.015,w,.371,.485,0xa59e91,stone)
   B(0,0,.497,w,.449,.108,light,cornice)
   B(0,0,.577,w,.088,1.447,iron,25)
   for(let y of [.682,1.841])B(0,0,y,w,.117,.107,iron)
   for(let i=0;i<=n;i++){
    let u=w*(i/n-.5)
    B(u,0,.024,.413,.473,2.148,light,stone)
    B(u,0,2.143,.51,.555,.156,0xbcb6ae,cornice)
   }
  })
 }
 reserve(287.136,-701.563,19.346,10.818)
 grille(281.881,-704.222,29.118)
 grille(267.322,-686.527,35.391,H)
 at(292.515,-699.533,H,()=>{
  cover(0,0,7.143,6.021)
  B(0,0,0,7.143,6.021,3.134,light,stone)
  B(0,0,.032,7.241,6.114,.362,0x8a877d,stone)
  B(-1.696,3.052,.19,1.532,.192,2.448,0x4d605e,curtain,.38)
  B(1.241,3.057,1.047,2.538,.2,1.572,0x364d4b,sash,.21)
  B(-1.694,3.437,.023,1.781,.845,.18,0x969589,stone)
  B(0,0,3.129,7.623,6.583,.201,0xd6c6b3,cornice)
  for(let k=0;k<5;k++)B(0,0,3.319+k*.206,7.625-k*.659,6.613-k*1.312,.227,k%2?0x9a4937:0xad5040,pantile)
  B(0,0,4.348,4.436,.347,.157,0x803d31,roof)
 })
 for(let i=0;i<4;i++){
  let x=279.807+i*2.951
  for(let q of duo)B(x,-701.951+q*1.039,.025,.094,.092,2.361,0x7a3f36)
 }
 B(284.233,-701.946,2.353,9.274,2.488,.123,0x795e58,roof)
 // 干将路沿街墙向东衔接原南门，西侧留出医院车道，不占南门、楼南小路或沿街人行道。
 function panels(a,b){
  const z=-668.851,m=(a+b)*.5,len=b-a,n=round(len/2.273)
  cover(m,z,len,.554,0,.562)
  B(m,z,.009,len,.463,2.397,tile,stone)
  B(m,z,2.394,len+.134,.544,.194,light,cornice)
  for(let i=0;i<=n;i++)B(a+len*i/n,z+.22,.191,.037,.082,2.196,0xa39889)
  for(let y of [.722,1.528])B(m,z+.224,y,len,.073,.039,0xb0a393)
  for(let i=0;i<n;i+=3){
   let w=min(3,n-i)*len/n-.477,u=a+len*i/n+w*.5+.21
   B(u,z+.447,.012,w,.512,.256,0xb0a598,stone)
   B(u,z+.451,.248,w-.125,.443,.387,0x568444,pine)
  }
 }
 panels(267.322,272.711)
 panels(282.001,379.392)
}

// Reading room and the L-shaped block share a narrow link in the campus
// plan. The upper gallery clears the east-west pedestrian path.
function northLibraryLink(){
 const stoneC=0x93897b,ochre=0xb89972,wallC=0xa29685
 const w=9.66,d=24.67
 B(0,-4.255,0,w,16.164,3.932,wallC,stone)
 cover(0,-4.255,w,16.164)
 B(0,0,3.914,w,d,10.532,stoneC,stone)
 B(0,7.89,3.795,w+.23,9.103,.32,0x756a61,cornice)
 B(0,0,14.438,w+.924,d+.669,.341,ochre,cornice)
 B(0,0,14.773,w+.38,d+.384,.214,0x6c625a,roof)
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let j=0;j<4;j++){
   for(let i=-3;i<=3;i++){
    const x=3.353*i
    if(!j&&x*(-s)>3)continue
    let y=1.306+j*3.441
    B(x,.086,y,2.33,.18,2.153,0x455859,28,.24+((i+j+7)%4)*.137)
    for(let v of duo)B(x+v*.389,.168,y,.063,.078,2.152,0x474840)
    for(let yy of [1.073,1.608])B(x,.167,y+yy,2.344,.081,.059,0x353a36)
    B(x,.168,1.154+j*3.441,2.883,.35,.167,ochre,cornice)
   }
   if(j)B(0,.104,j*3.44+.584,d,.247,.243,0xb8aa93,cornice)
  }
  for(let i=-2;i<=2;i++)B((i+.5)*3.353,.193,4.116,.198,.253,10.203,wallC,stone)
  B(s*7.33,.415,5.616,.998,.702,.697,0xd3cdbb,condenser)
 })
}
function canalBlueSign(){
 const mark=0x402b25
 cover(0,0,3.254,.917)
 B(0,0,0,3.262,.764,.385,0x827468,stone)
 B(0,0,.379,3.14,.692,4.786,0xb6754f,fired)
 B(0,0,5.157,3.218,.773,.162,0x49545a,cornice)
 B(1.537,.026,.327,.149,.751,4.834,0x424c53)
 lettering(.237,.384,2.239,'苏州自主创新广场',3.55,.408,mark,true)
 lettering(-.048,.383,2.239,'SCIENCE AND TECHNOLOGY INDUSTRIAL PARK',3.474,.087,mark,true)
 lettering(.942,.393,3.661,'PARK',.681,.218,mark)
 lettering(.942,.393,3.916,'BLUE',.681,.218,mark)
 at(.933,.393,0,()=>canalMonogram(.636,mark),4.527)
 at(.335,.008,0,()=>canalFigure(.944),5.304)
}
// 两处照片的蓝色图记。用横隔与斜肋画出搁在砖面上的厚度。
function canalMonogram(w,c){
 for(let j of [-1,0,1]){
  B(0,0,j*.48*w-.045*w,1.041*w,.101*w,.09*w,c)
  B(.352*j*w,0,.054*w,.164*w,.086*w,.399*w,c)
  overheadBar((.352*j-.039)*w,0,-.048*w,(.352*j+.064)*w,0,-.425*w,.156*w,c)
 }
}
// 导视小人顶端是交叉的白环，手撑在墙沿，双腿垂在牌面前。
function canalFigure(k){
 const blue=0x073bc8,shadow=0x092992
 function slab(x,z,y,w,d,h,c=blue){B(x*k,z*k,y*k,w*k,d*k,h*k,c)}
 function rib(x,z,y,u,v,h,d,c=blue){overheadBar(x*k,z*k,y*k,u*k,v*k,h*k,d*k,c)}
 slab(0,.043,0,.523,.426,.568)
 slab(0,.051,.56,.463,.39,.153)
 slab(0,.059,.708,.369,.342,.125)
 slab(0,.258,.587,.169,.061,.114,shadow)
 for(let s of duo){
  slab(s*.159,.317,.014,.177,.673,.175)
  slab(s*.159,.564,-.48,.173,.197,.608)
  slab(s*.159,.614,-.516,.199,.279,.107,shadow)
  rib(s*.144,.058,.744,s*.433,.094,.105,.124)
  slab(s*.479,.107,0,.202,.193,.082)
  rib(s*.152,.06*s,.811,s*.047,-.086*s,1.006,.062,0xe0e5ee)
  rib(s*.047,-.086*s,1.006,-s*.092,-.058*s,1.061,.066,0xf9f4f0)
 }
}
// 桥头 2016 年蓝色导视。轮廓依旧照，图内小地块仅示意。
function canalMapSign(){
 cover(0,0,1.283,.627)
 B(0,0,0,1.264,.611,2.224,0xe3d9ce,stone)
 B(0,.315,.373,.963,.044,1.689,0x102482)
 B(0,.351,.422,.974,.055,.24,0xf1efe1)
 lettering(0,.397,.542,'苏州自主创新广场',.89,.097,0x214477)
 for(let [x,y,w,d] of [[-.327,1.392,.105,.892],[-.204,1.773,.19,.143],[-.161,1.52,.135,.143],[-.072,1.383,.246,.097],[.069,1.172,.416,.159],[.178,.968,.178,.092],[-.074,.925,.127,.16]])
  B(x,.351,y-d*.5,w,.053,d,x<-.2?0x61bfc5:0xcbdfce)
 at(.172,0,0,()=>canalFigure(.659),2.213)
}
function blueGardenRoom(w,d,coffee=false){
 const beam=0x996136,cap=0xb67b44,tie=0x764727,metal=0x33393a,base=.342
 const roofTone=0x45403f,X=w/2,Z=d/2
 cover(0,0,w,d)
 B(0,0,.016,w+.458,d+.427,.203,tie)
 B(0,0,.213,w+.511,d+.436,.129,0xad7c52)
 // 两座亭子的长窗有整块落地玻璃和方形黑框小窗。咖啡屋窗外另有蓝色斜篷。
 function wall(width,n,entry,lights,hoods){
  const b=width/n
  B(0,0,3.488,width+.294,.221,.157,cap)
  for(let j=0;j<=n;j++){
   let x=j*b-width*.5
   if(j<n)B(x,0,base,.166,.173,3.206,beam)
   if(j===n)continue
   let u=x+b*.5,shade=lights&&(!entry||abs(u)>1)
   let glass=[0x4b554c,0x364640,0x47564f][(j+(entry?2:1))%3]
   if(entry&&abs(u)<1){
    if(!coffee){
     B(u,0,base,b-.138,.103,2.898,glass,curtain,.757)
     for(let s of duo){
      B(u+.46*b*s,.069,base,.069,.075,2.922,tie)
      B(u+.064*s,.142,1.323,.036,.121,.367,0xccaa67)
     }
    }
    continue
   }
   B(u,0,3.249,b-.142,.136,.244,beam)
   B(u,0,base,b-.14,.113,.148,cap)
   if(!shade){
    if(coffee&&j===1){
     B(u,0,.485,b-.124,.093,.855,glass,curtain,.267)
     B(u,0,1.296,b-.141,.125,.095,beam)
     B(u,0,2.856,b-.141,.093,.463,glass,curtain,.292)
     B(u,0,2.834,b-.146,.14,.061,tie)
    }else B(u,0,.484,b-.139,.092,2.816,glass,curtain,.152+.152*(j%4))
    B(u,0,.49,.077,.174,2.789,beam)
    continue
   }
   let q=min(1.258,b*.61)
   B(u,0,.478,b-.136,.093,.738,glass,curtain,.27)
   B(u,0,1.211,b-.151,.181,.104,cap)
   B(u,0,2.772,b-.087,.113,.506,glass,curtain,.177)
   B(u,0,2.683,b-.142,.173,.119,beam)
   for(let s of duo){
    let outer=b*.5-.073,inner=q*.5+.032
    B(u+s*(outer+inner)*.5,0,1.311,outer-inner,.092,1.379,glass,curtain,.354)
    B(u+s*inner,0,.491,.099,.168,2.214,beam)
    B(u+s*q*.5,.076,1.299,.079,.093,1.388,metal)
    B(u,.078,1.946+.656*s,q,.089,.072,metal)
   }
   if(!coffee)B(u,0,1.322,q,.075,1.343,glass,curtain,.651)
   if(hoods){
    const blue=0x235b8d
    B(u,.298,2.853,.721,q+.21,.047,blue,overheadSteel,-.493,-H)
    B(u,.594,2.521,q+.21,.063,.203,blue)
    for(let s of duo)B(u+s*(q*.5+.083),.298,2.642,.539,.041,.119,0x193b5d,overheadSteel,-.26,-H)
    B(u,.631,2.569,.463,.022,.022,0x87a8bf)
    for(let k=-3;k<=3;k++)B(u+k*.057,.631,2.607,.033,.022,.034,0xb1c7c9)
   }
  }
 }
 for(let s of duo){
  at(0,s*Z,s===1?0:PI,()=>wall(w,coffee?3:5,s===1,true,coffee))
  at(s*X,0,s*H,()=>wall(d,coffee?3:4,false,!coffee,false))
 }
 if(!coffee){
  // 老校照中的四坡玻璃亭，灰瓦下露出浅木色檐板。
  B(0,0,3.418,w+1.171,d+1.184,.164,0xb2763f)
  for(let i=0;i<7;i++){
   let a=i*(d+.867)/7
   B(0,0,3.575+i*.21,w+1.334-a*1.193,d+1.358-a,.219,roofTone,roof)
  }
  B(0,0,5.037,max(.578,w+.611-d*1.193),.795,.166,0x605450,roof)
  return
 }
 // 河畔咖啡屋是单脊双坡，临河的窄面封以木条，门廊则外挑出第二个小山花。
 function pitch(wall,reach,rise,col){
  for(let s of duo){
   let pitch=atan2(-rise*s,wall)
   B(wall*s*.5,0,3.421+rise*.5,hypot(wall,rise)+.096,reach,.157,roofTone,overheadSteel,pitch)
   for(let e of duo)B(wall*s*.5,e*reach*.5,3.357+rise*.5,hypot(wall,rise)+.103,.12,.178,col,overheadSteel,pitch)
  }
  B(0,0,3.498+rise,.187,reach+.13,.121,roofTone,roof)
 }
 at(0,0,H,()=>pitch(Z+.673,w+1.177,1.272,cap))
 for(let s of duo){
  at(s*X,0,s*H,()=>{
   for(let i=-17;i<=17;i++){
    let u=i*Z/17
    B(u,0,3.436,.149,.139,1.369-abs(u)*1.272/(Z+.673),i%2?beam:cap)
   }
  })
  if(s<0)B(0,s*(Z+.61),3.353,w+1.292,.117,.212,cap)
  else for(let t of duo)B(t*(X+2.274)*.5,Z+.61,3.353,X-.98,.117,.212,cap)
  for(let j=-4;j<=4;j++)overheadBar(j*(w-.471)/8,0,4.61,j*(w-.471)/8,Z*s,3.597,.119,tie)
  for(let j=0;j<8;j++){
   let z=s*(.196+j*.377)
   B(0,z,4.66-abs(z)*.341,.358,w-.063,.087,j%3?0x986335:0xa57246,overheadSteel,-.327*s,-H)
  }
 }
 B(0,0,4.529,w+.353,.213,.231,tie)
 for(let j of [-1,0,1])B(j*w*.27,0,3.487,.135,d+.171,.154,beam)
 const out=Z+2.246
 // 次屋脊与主屋脊相交时逐条收短，木檐不会切入室内顶棚。
 const half=1.944,tip=out+.813,theta=atan2(1.219,half)
 for(let s of duo){
  for(let j=0;j<12;j++){
   let x=(j+.5)*half/12,y=4.725-x*1.219/half,z=.133+1.826*x
   B(x*s,(z+tip)*.5,y-.077,.209,tip-z,.147,roofTone,overheadSteel,-s*theta)
   B(x*s,(z+tip+.388)*.5,y-.178,.207,tip-z-.408,.074,j%3?0x906239:0xb58554,overheadSteel,-s*theta)
  }
  B(s*half*.5,tip,3.987,hypot(half,1.219)+.096,.145,.182,0xbb824e,overheadSteel,-s*theta)
  B(s*half,4.72,3.361,.092,2.759,.188,cap)
  overheadBar(s*1.879,3.736,3.394,0,.273,4.519,.137,tie)
 }
 B(0,tip*.5,4.692,.169,tip+.044,.093,roofTone,roof)
 B(0,Z+1.219,.021,3.891,2.478,.321,beam)
 for(let j=0;j<10;j++)B(0,Z+.154+.232*j,.333,3.846,.218,.031,j%2?0xab7547:0xb77f50)
 B(0,out+.423,.028,3.743,.417,.158,0x94603e)
 B(0,out+.39,.175,3.814,.421,.023,0xaf7957)
 for(let s of duo){
  B(s*1.617,out,.339,.197,.203,3.251,0xad743e)
  B(s*1.617,Z+.909,3.316,.197,2.882,.222,beam)
  overheadBar(s*1.721,out,3.463,0,out,4.648,.113,beam)
 }
 B(0,out,3.526,3.548,.197,.158,cap)
 B(0,out,3.668,.111,.127,.965,cap)
 // 照片里的暖吊灯、深色柜台与咖啡机从窗洞可见。吧台具体摆位推定。
 for(let j=-2;j<=2;j++){
  let x=j*1.807,y=2.836+.113*sin(j*2.221)
  B(x,-.394,y,.032,.036,4.61-y,0x45362b)
  B(x,-.394,y-.072,.095,.097,.111,metal)
  B(x,-.394,y-.231,.104,.117,.166,0xffca76,bulb,.78)
  B(x,-.394,y-.203,.138,.131,.112,0xffde95,bulb,.911)
 }
 B(-1.486,-1.104,.34,4.476,.879,1.02,0x3e3831)
 B(-1.486,-1.104,1.346,4.621,.962,.088,0x242729)
 B(-1.718,-1.025,1.429,1.274,.559,.486,0x757775)
 B(-1.718,-.778,1.734,1.329,.219,.213,0x3e4343)
 B(-1.718,-.803,1.481,1.116,.162,.184,0x282829)
 B(-1.718,-.739,1.432,1.216,.391,.081,0xaca18c)
 for(let j=0;j<3;j++){
  let x=-2.129+j*.368
  B(x,-.642,1.773,.169,.14,.063,0xbab09f)
  B(x,-.719,1.617,.052,.064,.143,0xafa58f)
  B(x,-1.047,1.923,.161,.173,.145,0xd7ccad)
  B(x,-1.047,2.049,.184,.193,.048,0xe6e2ca)
  B(x,-.591,.395,.159,.151,.838,0x282728)
  B(x,-.591,1.206,.216,.152,.053,0x786e64)
 }
 for(let j=0;j<29;j++)B(-1.468+(j-14)*.154,-.643,.453,.104,.061,.829,j%3?0x352b23:0x47372e)
 for(let j=0;j<5;j++){
  B(-.853+.197*j,-.86,1.43,.128,.125,.189+.082*(j%3),j<2?0xd3c6ad:0x574433)
  if(j<3){
   let x=-2.381-j*.64
   B(x,-Z+.143,2.417,.029,.031,.921,0x3b2b22)
   B(x,-Z+.143,2.137,.349,.074,.437,0x5e4634)
   B(x,-Z+.191,2.157,.293,.039,.391,0xd6c9a9)
   B(x,-Z+.214,2.268,.217,.029,.177,0x8f6147)
  }
 }
 for(let s of duo){
  B(2.998,s*.86,.347,.089,.093,.774,tie)
  B(2.998,s*.86,1.114,1.275,.628,.082,cap)
 }
}
function northGarden(){
 // 玻璃木亭据 2016 校照。另据 2019 访客照片、2020 年咖啡屋报道把单脊亭
 // 靠向河岸。树下几幢房的相对位置、朝向和间距是推定，仍给桥西路留空。
 rect(455.583,-682.964,27.328,20.584,'#938574',0,2.54)
 rect(458.176,-706.211,32.919,13.578,'#918679',0,1.571)
 reserve(454.65,-686.69,26.23,42.76)
 reserve(461.76,-706.2,30.389,14.247)
 at(468.722,-706.881,0,()=>blueGardenRoom(9.761,6.117,true))
 at(461.638,-677.624,-H,()=>blueGardenRoom(12.981,8.096))
 function board(u,z,x,v,w=2.47){
  let a=atan2(x-u,v-z),d=hypot(x-u,v-z)
  const n=ceil(d/.369)
  rect((u+x)/2,(v+z)/2,w,d+.056,'#a17d5e',a)
  for(let j=0;j<n;j++)rect(lerp(u,x,(j+.5)/n),lerp(z,v,(j+.5)/n),w,d/n-.024,j%3?'#c09b73':'#bd926a',a)
 }
 board(453.266,-692.922,453.266,-687.513)
 board(453.266,-688.127,454.875,-685.113)
 board(454.875,-685.742,454.875,-677.612)
 board(454.714,-677.612,457.774,-677.612)
 board(468.722,-700.775,468.722,-698.967,3.716)
 // 低矮的石灯、灌木和蓝色小人导视。
 at(451.453,-690.227,PI,canalMapSign)
 at(455.509,-689.65,0,()=>{
  B(0,0,.011,.47,.47,.248,0xbeb3a4,stone)
  B(0,0,.23,.303,.316,.423,0x7b6f62)
  B(0,0,.464,.395,.394,.183,0xf0d695,bulb,.811)
  for(let s of duo)for(let t of duo)B(s*.182,t*.183,.397,.064,.064,.294,0xc0b7a4)
  B(0,0,.663,.979,.964,.087,0xb9b0a2)
  B(0,0,.744,.64,.657,.092,0xcfc7b8)
  B(0,0,.809,.294,.281,.181,0xdad2bf)
 })
 lamps.push([455.509,.56,-689.65,2.4])
 for(let [u,v,w] of [[450.834,-689.462,1.083],[451.39,-689.007,.761],[455.231,-690.592,.808],[456.412,-689.83,.866],[458.726,-685.009,.827],[460.024,-685.105,.942],[462.88,-690.224,1.867]])bush(u,v,w,0x486635)
 // 原木栈道边的暗色铁椅与浅褐遮阳伞。桌下留细脚，替换原先实心长凳。
 function table(x,z,canopy=true){
  at(x,z,0,()=>{
   const dark=0x393936
   B(0,0,.011,.432,.434,.076,0x73716a)
   B(0,0,.071,.081,.081,canopy?3.095:.75,dark)
   B(0,0,.762,1.394,.795,.075,dark)
   if(canopy){
    for(let j=0;j<4;j++){
     const w=3.573-.794*j,y=3.172+.119*j
     B(0,0,y,w,.513*w,.129,0x9c805f)
     B(0,0,y+.007,.51*w,w,.123,0xa58866)
     B(0,0,y+.011,.779*w,.784*w,.124,0xb29671)
    }
    B(0,0,3.631,.113,.142,.157,0x5d4c3b)
   }
   for(let s of duo){
    const u=s*1.061
    B(u,0,.434,.501,.556,.076,dark)
    for(let p of duo){
     B(u-s*.194,p*.216,.012,.042,.042,.453,dark)
     B(u+s*.209,p*.216,.012,.043,.048,.954,dark)
    }
    B(u+s*.217,0,.557,.058,.414,.329,0x545248,25)
    B(u+s*.217,0,.891,.058,.494,.061,dark)
   }
   soft(0,0,2.944,1.984)
  })
 }
 table(447.267,-686.219)
 table(447.267,-675.317)
 table(454.903,-704.151)
 table(461.84,-702.16,false)
 at(461.84,-702.16,0,()=>{
  for(let s of duo)for(let t of duo){
   B(1.516*s,1.37*t,0,.117,.13,3.14,0x463038)
   B(1.486*s,1.37*t,.197,.197,.186,1.197,0x783341)
   B(1.439*s,1.37*t,1.317,.262,.194,1.151,0x8d3542)
   B(1.382*s,1.37*t,2.452,.349,.199,.714,0x87313e)
  }
  for(let j=0;j<4;j++)B(0,0,3.123+j*.149,3.706-.787*j,3.402-.685*j,.159,j>2?0x8d3944:0x85403c)
  B(0,0,3.709,.362,.373,.176,0x722935)
 })
 // 朝街一排立体字，前方是条形矮花池。字高和弧标为近似。
 at(458.543,-699.994,0,()=>{
  let c=0x827e73
  B(0,0,.01,9.236,.642,.183,0x514c42)
  B(0,.425,.023,9.247,.224,.281,0x907764,stone)
  for(let i=-13;i<=13;i++)B(i*.335,.425,.293,.277,.202,.14+.086*sin(i),0x556d3b,pine)
  function strokeAt(x,a,b,u,v){overheadBar(x+a,0,.231+b,x+u,0,.231+v,.127,c)}
  let letters=[
   [[0,0,0,1],[0,1,.517,1],[.517,1,.677,.795],[.677,.795,.527,.517],[0,.517,.527,.517],[.527,.517,.681,.212],[.681,.212,.536,0],[0,0,.536,0]],
   [[0,0,0,1],[0,0,.58,0]],
   [[0,1,0,.21],[0,.21,.176,0],[.176,0,.507,0],[.507,0,.667,.21],[.667,.21,.667,1]],
   [[0,0,0,1],[0,0,.652,0],[0,.529,.577,.529],[0,1,.651,1]],
   [[0,0,0,1],[0,1,.529,1],[.529,1,.681,.754],[.681,.754,.529,.514],[0,.514,.529,.514]],
   [[0,0,.367,1],[.367,1,.743,0],[.115,.323,.623,.323]],
   [[0,0,0,1],[0,1,.529,1],[.529,1,.681,.754],[.681,.754,.529,.514],[0,.514,.529,.514],[.373,.514,.686,0]],
   [[0,0,0,1],[0,.473,.691,1],[.243,.656,.704,0]]
  ]
  for(let i=0;i<8;i++)for(let seg of letters[i])strokeAt(-4.312+i*1.051+(i>3?.427:0),...seg)
  for(let i of duo){
   overheadBar(-.65+i*.376,-.239,1.276,-.65+i*.245,-.239,1.582,.166,0x149bbb)
   overheadBar(-.65+i*.245,-.239,1.582,-.65+i*.121,-.239,1.643,.16,0x129fba)
  }
  B(-.648,-.241,1.657,.759,.326,.137,0x25b5d4)
  B(-.648,-.241,1.787,.548,.253,.101,0x22b6d6)
 })
 // 河边白刷树脚、球形路灯和两株低棕榈在照片及旧全景中都能看到。
 at(463.954,-700.476,0,()=>{
  B(0,0,0,.37,.371,.34,0x2d4e72)
  B(0,0,.309,.121,.131,2.779,0x355c80)
  B(0,0,3.057,.263,.255,.156,0x666561)
  B(0,0,3.19,.382,.394,.387,0xeae5d8,bulb,.85)
  B(0,0,3.547,.247,.257,.078,0xeae5d8)
 })
 lamps.push([463.954,3.38,-700.476,5.8])
 tree(449.695,-683.862,12.158,.7)
 tree(456.593,-687.647,9.563,.176)
 tree(447.936,-703.823,13.017,.296)
 tree(467.416,-691.488,10.62,.37)
 tree(474.222,-675.337,11.49,.236)
 for(let [u,v,h] of [[473.263,-701.379,12.921],[463.444,-710.815,11.861],[471.416,-711.712,13.727],[457.751,-701.814,11.584],[457.482,-709.456,12.736]]){
  // 低处分杈的老树，树下可见玻璃墙和字牌。白刷段略宽于上部树干。
  at(u,v,0,()=>{
   const stem=h*.041,turn=(u+v)*.671,top=h*.583
   B(0,0,.017,stem+.029,stem+.026,1.184,0xd0cbbb)
   B(0,0,1.182,stem,stem,.193*h,0x634834)
   const junction=1.122+.193*h
   overheadBar(0,0,junction,.389,-.188,top,stem*.771,0x523c2d)
   for(let j=0;j<7;j++){
    let a=j*TAU/7+turn,r=h*(.249+.089*cos(3.851*j+turn)),x=r*sin(a),z=r*cos(a)
    let y=top+.781*sin(6.481*u+j*3.1),t=.227+.063*sin(2.34*j+turn)
    if(u>461&&v<-697&&v>-703&&z<0)y+=1.622
    let p=1.688+.454*sin(1.431*j+turn)
    overheadBar(.132,-.063,junction+.494,x*.574,z*.574,y-1.16,.19,0x574233)
    overheadBar(x*.574,z*.574,y-1.16,x,z,y,.14,0x524332)
    B(x,z,y-.323,p*1.27,p*1.31,p*.725,0xccdac7,leaf,t,a)
    B(x+p*.18,z-.213,y+.239,p*1.52,p*1.3,p*.849,0xe7eadd,leaf,t,a)
    B(x-.281,z+.185,y+p*.821,p*1.13,p*1.17,p*.567,0xfafbe7,leaf,t,a)
    B(x*.656,z*.702,y+.887,p*1.39,p*1.43,p*1.232,0xf4f7ea,leaf,t,a)
   }
   B(.397,-.133,h*.582,h*.39,h*.382,h*.271,0xe4e6d8,leaf,.294)
   B(.088,-.49,h*.811,h*.281,h*.259,h*.168,0xebf2df,leaf,.294)
   soft(0,0,5.414,5.57)
  })
  busy.push([u,v,2.418]);treeCount++
 }
 for(let [u,v,h] of [[472.871,-690.121,3.471],[475.784,-686.245,3.187]]){
  at(u,v,0,()=>labPalm(h,.594))
  soft(u,v,2.472,2.285)
  busy.push([u,v,1.365]);treeCount++
 }
 // 石驳岸沿原水道折线收头，桥口及北侧道路不加石块。
 for(let j=0;j<10;j++){
  let z=-712.416+1.356*j,x=481+9*(z+725)/44-8.51
  B(x,z,.005,.537,1.356,.264+.047*cos(j*2.873),j%3?0x8b7b69:0x857363,stone,0,atan2(9,44))
  if(j%3)B(x+.13,z,.224,.582,.77,.207,0x527445,38,2.346+.171*sin(j))
 }
 hedge(442.671,-699.577,453.795,-699.577,.687,.714)
 hedge(470.276,-699.577,473.398,-699.577,.699,.658)
 hedge(443.237,-692.422,451.339,-692.422,.702,.718)
 hedge(455.267,-692.422,463.76,-692.422,.702,.718)
 // 溢文桥两岸滨水长椅与暖光矮柱灯（夜间柔光映河，不眩目）
 northBench(472.0,-692.2,H)
 northBench(472.0,-702.8,H)
 northBench(500.5,-692.0,-H)
 for(let [lx,lz] of [[475.3,-692.6],[475.3,-699.4],[498.3,-692.6],[498.3,-699.4]])northBollardLight(lx,lz)
 // 北区图书馆前庭：公告栏、陶土花钵、长椅、垃圾桶、消防栓、暖光柱灯与斑马线
 northNoticeBoard(537.89,-724.01,0,'图书馆公告')
 northPlanter(541.5,-723.0,1.6,1.1)
 northPlanter(550.8,-723.0,1.6,1.1)
 northBench(557.47,-722.95,0)
 northBench(538.49,-722.18,0)
 northDualBin(552.6,-722.6,0)
 northHydrant(536.36,-722.24)
 northBollardLight(541.2,-720.6)
 northBollardLight(551.2,-720.6)
 northGroundUplight(543.8,-723.6,.34,.008,0,-.25,2.2)
 northGroundUplight(548.6,-723.6,.34,.008,0,-.25,2.2)
 northPlanter(554.4,-723.0,1.4,.95)
 cross(546.2,-717,6.2,0,6)
}

// 从北往南，三排屋脊分别贯通、错一档、错两档。最后一排才是 8、7、6 号楼。
// 西端为橙红色坡顶，最东一小段露出灰白的设备平台。
function northCourseRoof(w,d,h,c,n){
 const end=n===6||n===9||n===10, cap=end?min(6.627,w*.38):0
 const l=w-cap,half=d*.5,steps=7,rise=2.034,pitch=rise/steps
 const main=n===6?0xbf6852:n===8?0xcc6d50:0xc56a50
 const east=n===6?l*.568:0,rim=0xd9d5c8
 at(-cap*.5,0,0,()=>{
  B(0,0,h-.163,l-.017,d+.406,.285,0xf3eadc,cornice)
  for(let i=0;i<steps;i++){
   let span=(d+.648)*(1-i/steps),z=(span-(d+.653)*.5/steps)*.5,y=h+.107+pitch*i
   B(0,0,y,l-.044,span,pitch+.024,c,stone)
   for(let s of duo){
    B(-east*.5,s*z,y+.018,l-east+.203,(d+.65)*.5/steps+.112,pitch+.108,s>0?main:0x965045,pantile)
    if(east)B((l-east)*.5+.073,s*z,y+.012,east+.073,(d+.65)*.5/steps+.118,pitch+.113,0x635f62,pantile)
    B(s*(l*.5-.021),0,y+.105,.292,span+.112,pitch+.121,rim,cornice)
   }
  }
  B(-east*.5,0,h+rise+.163,l-east+.162,.471,.283,0x904538,pantile)
  if(east)B((l-east)*.5+.074,0,h+rise+.161,east+.079,.475,.269,0x555053,roof)
  // 朝北的短平台嵌入坡面，屋脊不被挑断。
  let k=round(l/9.734)
  for(let i=0;i<k;i++){
   let x=(i+.5-k*.5)*l/k, mid=(i%2===1||n===7)
   let len=min(l/k-1.43,mid?4.568:3.414)
   B(x,-half+1.766,h-.097,len,3.786,mid?1.758:1.403,0xb7aaa2,stone)
   B(x,-half+1.773,h+(mid?1.644:1.296),len+.197,3.973,.181,mid?0xc1bab4:0x918781,roofFelt)
   B(x,-half-.149,h+.145,len*.587,.116,.686,0x505659,screenWall)
   if(!mid)B(x-len*.18,-half+1.216,h+1.464,.8,.798,.593,0x9a8979,stone)
  }
 })
 if(!end)return
 at(l*.5,0,0,()=>{
  northFlatTop(cap-.146,d-.054,h+.22,0xbdb8ad,0xe2e0d8,-1)
  northRoofHatch(.23,-d*.183,h+.477,cap*.707,d*.493,1.574,0xccc6bc,0xd7d2ca)
  for(let i of [-1,0,1])B(i*cap*.25,d*.322,h+.518,cap*.186,1.59,.446,0xe5e3d8,condenser)
  B(-cap*.5+.051,0,h+.184,.243,d+.149,.659,rim,cornice)
 })
}
function northCourseCluster(n){
 if(n!==4)return northTennisOffice(n)
 const w=11.662,d=15.876,f=4,c=0xe5ddd2,nx=3,nz=4,base=.354,F=3.344,top=base+F*f
 const sh=0xc6baa9
 cover(0,0,w,d)
 B(0,0,0,w-.013,d+.178,base,0x94928c,stone)
 B(0,0,base,w-.012,d,top-base,c,stone)
 northFlatTop(w,d,top,0x525259,0xd6d3c7)
 northRoofHatch(-1.714,1.505,top+.277,6.145,3.891,.691,0xb3aca9,0x656066)
 for(let i=0;i<4;i++){
  let side=i%2,cnt=side?nz:nx,span=(side?d:w)-1.242,inc=span/cnt
  at(0,0,i*H,()=>at(0,(side?w:d)*.5,0,()=>{
   const door=1
   for(let j=0;j<f;j++){
    const by=base+j*F
    if(j)B(0,.06,by-.117,span+1.215,.177,.194,sh,cornice)
    for(let col=0;col<cnt;col++){
     const x=(col+.5-cnt*.5)*inc
     if(i===0&&!j&&col===door){
      B(x,.091,by-.014,2.258,.251,3.18,0x344954,curtain,.483)
      for(let m of [-1,0,1])B(x+m*1.061,.25,by,.082,.121,3.139,0xb6b4a6)
      B(x,.277,by+2.328,2.196,.118,.099,0xb6b4a6)
      for(let m of duo)B(x+.194*m,.359,by+.926,.068,.109,.701,0xd6cbaf)
      B(x,.276,by+3.204,2.95,1.636,.182,0x928b7c,cornice)
      for(let m of duo)B(x+m*1.184,.252,.018,.255,.52,3.53,0xd3c0aa,stone)
      B(x,.658,.007,2.689,1.413,.175,0xbebbb3,stone)
      B(x,.383,.182,2.541,.813,.158,0xcac8bc,stone)
      B(x+1.547,.146,2.548,.808,.155,.81,0x48576b)
      lettering(x+1.547,.273,2.966,String(n),.637,.668,ivory)
      continue
     }
     const ww=inc*(side?.443:.558)
     B(x,.055,by+.789,ww+.214,.161,1.949,sh,cornice)
     B(x,.143,by+.92,ww,.112,1.701,i===2?0x60777c:0x425b67,sash,.164+((j*3+col*8+i+n)%13)*.052)
     B(x,.126,by+.78,ww+.274,.356,.158,0xf2e8d9,cornice)
     if(i===0&&j&&(j*17+col+n)%3===0)B(x+.191,.22,by+.062,.965,.577,.651,0xd9d5cd,condenser)
    }
   }
   if(i===0||i===2)for(let s of duo)B(s*(span*.5+.342),.116,.563,.094,.116,top-.665,0xefede6)
  }))
 }
}

// 北6宿舍在电子信息楼的北边，西南角向外延伸，和教学楼 6 号楼分开。
function northSixHome(){
 const c=0xebe9da,top=16.482
 for(let [x,z,w,d] of [[0,-3.369,18.953,9.711],[-5.839,4.851,7.238,6.911]])at(x,z,0,()=>{
  cover(0,0,w,d)
  B(0,0,0,w,d,top,c,stone)
  B(0,0,0,w+.138,d+.142,.485,0x88887c,stone)
  B(0,0,top,w+.213,d+.22,.264,0xd2cdc1,cornice)
  northFlatTop(w,d,top+.245,x?0x5b5658:0x49484c,0xc3bdad)
  if(x){
   northRoofHatch(.973,1.443,top+.544,3.36,2.66,1.298,0xd9d5c6,0xe5e4dd)
   for(let v of duo)B(.973+.871*v,1.143,top+1.978,1.018,1.438,.247,0xb9b7b3,condenser)
  }else B(w*.415,-.364,top+.536,2.465,d-.723,.132,0x9a948f,roofFelt)
 })
 for(let [x,z,a,n,w,door] of [[-5.839,8.306,0,2,6.983,1],[3.579,1.488,0,3,11.265,-1],[0,-8.225,PI,5,18.696,-1],[9.482,-3.371,H,2,9.074,-1],[-9.488,.013,-H,5,15.866,-1],[-2.218,4.894,H,1,6.473,-1]]){
  at(x,z,a,()=>{
   for(let i=0;i<5;i++){
    const base=.227+3.251*i
    B(0,.079,base+2.741,w+.186,.169,.224,0xb3b4af)
    for(let j=0;j<n;j++){
     const u=w*((j+.5)/n-.5)
     if(!i&&door===j){
      B(u,.054,.087,2.29,.134,3.183,0x374345,curtain,.37)
      for(const m of [-1,0,1])B(u+1.101*m,.166,.111,.11,.128,3.144,0xbbc0b9)
      B(u,.198,2.491,2.252,.116,.099,0xbbc0b9)
      for(const m of duo)B(u+.189*m,.25,1.093,.061,.14,.676,0xd1c7b6)
      B(u-1.677,.132,1.677,.852,.161,1.162,0x2e5968)
      lettering(u-1.677,.261,2.26,'北6',.944,.449,0xece9dd,true)
      B(u,.278,3.604,2.868,1.246,.196,0xbabab3,cornice)
      B(u,.638,.009,2.807,1.216,.178,0xc1c1bc,stone)
      continue
     }
     B(u,.059,base+.814,n===1?1.733:2.135,.183,1.82,0x4d5c62,sash,.22+((i+j*5)%9)*.059)
     if(!a&&i%2===1)B(u+.567,.285,base+.099,1.072,.58,.656,0xe2dfd2,condenser)
    }
   }
  })
 }
}
// 苏大北区雅思考试中心：L形平面，西侧分北低南高两段深炭灰平屋面（北段东移并设小窗与浅色檐），东向两层短翼南墙设主入口
function northExamHouse(){
 const wallCol=0xebeae4,wallNorth=0xe5e4dd,plinthCol=0xb5b7b6
 const trimCol=0xd6d7d4,sillCol=0xdcdcd7,eaveNorthCol=0xf3f2ec
 const parapetCol=0xeeede8,copingCol=0xdadbd8,roofDark=0x383c42
 const winCol=0x415b6b,winNorthCol=0x475e6c,doorGlass=0x2e4a5b
 const aluCol=0xcbd1d4,soffitCol=0x5a6066,signRed=0x7c262b,stepCol=0xc9c7c0

 // 局部定位与尺寸：西侧南段三层、西侧北段略低且向东错移约0.43、东向短翼两层
 const sx=-6.446,sz=2.4175,sw=8.694,sd=20.218,sh=10.58
 const sWest=sx-sw*.5,sEast=sx+sw*.5,sNorth=sz-sd*.5,sSouth=sz+sd*.5
 const nx=-6.02,nw=8.131,nd=18.114,nz=sNorth-nd*.5,nh=9.38
 const nWest=nx-nw*.5,nEast=nx+nw*.5,nNorth=nz-nd*.5
 const ew=14.882,ex=sEast+ew*.5,ez=8.783,ed=11.287,eh=7.23
 const eEast=ex+ew*.5,eNorth=ez-ed*.5,eSouth=ez+ed*.5
 const doorX=5.802

 // 地面覆盖以排除树木，门廊覆盖止于台阶前缘，留空道路通行
 cover(sx,sz,sw+.3,sd+.3)
 cover(nx,nz,nw+.3,nd+.3)
 cover(ex,ez,ew+.3,ed+.3)
 cover(doorX,15.68,5.9,2.46,0,.72)

 const lit=(a,b,c,lo=.14,hi=.82)=>lo+((a*7+b*13+c*5)%11)/10*(hi-lo)

 // 单扇普通窗（sash着色器）与出挑窗台板
 function win(x,z,y,w,h,dir,v,col=winCol){
  const a=dir==='S'?0:dir==='N'?PI:dir==='E'?H:-H
  at(x,z,a,()=>{
   B(0,.06,y,w,.14,h,col,sash,v)
   B(0,.10,y-.11,w+.22,.22,.11,sillCol,cornice)
  })
 }

 // 深炭灰平屋面（roofFelt）+ 窄白边女儿墙 + 顶部压顶与外挑檐口
 function flatRoof(cx,cz,w,d,wallTop,totalH,eaveOut,eaveCol,eaveSnow,open){
  const pt=.32,ct=.40,parH=totalH-wallTop-.10
  B(cx,cz,wallTop,w-pt*2,d-pt*2,.14,roofDark,roofFelt)
  B(cx,cz-d*.5+pt*.5,wallTop,w,pt,parH,parapetCol,stone)
  B(cx,cz+d*.5-pt*.5,wallTop,w,pt,parH,parapetCol,stone)
  B(cx-w*.5+pt*.5,cz,wallTop,pt,d-pt*2,parH,parapetCol,stone)
  B(cx+w*.5-pt*.5,cz,wallTop,pt,d-pt*2,parH,parapetCol,stone)
  const capY=totalH-.10,capIn=d-pt-ct
  B(cx,cz-d*.5+pt*.5,capY,w+(ct-pt),ct,.10,copingCol,roof)
  B(cx,cz+d*.5-pt*.5,capY,w+(ct-pt),ct,.10,copingCol,roof)
  B(cx-w*.5+pt*.5,cz,capY,ct,capIn,.10,copingCol,roof)
  B(cx+w*.5-pt*.5,cz,capY,ct,capIn,.10,copingCol,roof)
  const eH=.18,eY=wallTop-eH,sH=.06
  const wO=open.w?eaveOut:0,eO=open.e?eaveOut:0
  const nW=w+wO+eO,nX=cx+(eO-wO)*.5
  if(open.n){
   B(nX,cz-d*.5-eaveOut*.5,eY,nW,eaveOut,eH,eaveCol,cornice)
   if(eaveSnow)B(nX,cz-d*.5-eaveOut*.5,wallTop,nW,eaveOut,sH,copingCol,roof)
  }
  if(open.s){
   B(nX,cz+d*.5+eaveOut*.5,eY,nW,eaveOut,eH,eaveCol,cornice)
   if(eaveSnow)B(nX,cz+d*.5+eaveOut*.5,wallTop,nW,eaveOut,sH,copingCol,roof)
  }
  if(open.w){
   B(cx-w*.5-eaveOut*.5,cz,eY,eaveOut,d,eH,eaveCol,cornice)
   if(eaveSnow)B(cx-w*.5-eaveOut*.5,cz,wallTop,eaveOut,d,sH,copingCol,roof)
  }
  if(open.e){
   B(cx+w*.5+eaveOut*.5,cz,eY,eaveOut,d,eH,eaveCol,cornice)
   if(eaveSnow)B(cx+w*.5+eaveOut*.5,cz,wallTop,eaveOut,d,sH,copingCol,roof)
  }
 }

 // 1. 西侧南段主体（三层，高10.58，白墙浅灰水泥质感）
 B(sx,sz+.04,0,sw+.16,sd+.08,.48,plinthCol,stone)
 B(sx,sz,.48,sw,sd,9.44,wallCol,stone)
 flatRoof(sx,sz,sw,sd,9.92,sh,.12,trimCol,false,{n:1,s:1,w:1,e:1})

 // 西侧南段浅灰水泥层间线脚与西立面浅壁柱
 for(let y of [3.58,6.72]){
  B(sWest-.05,sz,y,.10,sd,.16,trimCol,cornice)
  B(sx,sSouth+.05,y,sw,.10,.16,trimCol,cornice)
  B(sEast+.05,(sNorth+eNorth)*.5,y,.10,eNorth-sNorth,.16,trimCol,cornice)
 }
 for(let dz of [-9.791,-3.851,3.851,9.791])B(sWest-.07,sz+dz,.48,.14,.36,9.28,trimCol,stone)

 // 西侧南段三层普通窗（西墙5列、东墙北露3列+三层2列、南端2列）
 const sFloors=[1.24,4.38,7.52]
 for(let j=0;j<3;j++){
  for(let i=0;i<5;i++)win(sWest,sz+(i-2)*3.835,sFloors[j],2.35,1.76,'W',lit(i,j,1))
  for(let i=0;i<3;i++)win(sEast,-5.936+i*3.64,sFloors[j],2.20,1.72,'E',lit(i,j,2))
  for(let s of duo)if(j||s<0)win(sx+s*2.05,sSouth,sFloors[j],1.95,1.74,'S',lit(s+2,j,3))
 }
 for(let i=0;i<2;i++)win(sEast,5.6+i*4.2,7.62,2.20,1.62,'E',lit(i,2,4))

 // 2. 西侧北段主体（略低高9.38，东错移，小窗+浅色檐区分，不加楼梯间）
 B(nx,nz-.04,0,nw+.16,nd+.08,.44,plinthCol,stone)
 B(nx,nz,.44,nw,nd,8.38,wallNorth,stone)
 flatRoof(nx,nz,nw,nd,8.82,nh,.28,eaveNorthCol,true,{n:1,s:0,w:1,e:1})

 // 北段浅灰层间线条与紧凑三层小窗
 for(let y of [3.22,6.02]){
  B(nWest-.04,nz,y,.08,nd,.12,trimCol,cornice)
  B(nEast+.04,nz,y,.08,nd,.12,trimCol,cornice)
  B(nx,nNorth-.04,y,nw,.08,.12,trimCol,cornice)
 }
 const nFloors=[1.24,4.04,6.84]
 for(let j=0;j<3;j++){
  for(let i=0;i<5;i++){
   const wz=nz+(i-2)*3.441
   win(nWest,wz,nFloors[j],1.24,1.28,'W',lit(i,j,5,.08,.56),winNorthCol)
   win(nEast,wz,nFloors[j],1.24,1.28,'E',lit(i,j,6,.08,.56),winNorthCol)
  }
  for(let s of duo)win(nx+s*1.85,nNorth,nFloors[j],1.24,1.28,'N',lit(s+3,j,7,.08,.56),winNorthCol)
 }

 // 3. 东向短翼主体（两层，高7.23，深灰平屋面浅白女儿墙）
 B(ex+.08,ez,0,ew,ed+.16,.479,plinthCol,stone)
 const pZ0=sSouth+.08,pZ1=eSouth+.08
 B(sEast,(pZ0+pZ1)*.5,0,.16,pZ1-pZ0,.48,plinthCol,stone)
 B(ex,ez,.48,ew,ed,6.16,wallCol,stone)
 flatRoof(ex,ez,ew,ed,6.64,eh,.12,trimCol,false,{n:1,s:1,w:0,e:1})

 // 东向短翼层间线脚与端角浅壁柱
 B(ex,eNorth-.05,3.56,ew,.10,.16,trimCol,cornice)
 B(eEast+.05,ez,3.56,.10,ed,.16,trimCol,cornice)
 const canL=doorX-2.83,canR=doorX+2.83
 B((sEast+canL)*.5,eSouth+.05,3.56,canL-sEast,.10,.16,trimCol,cornice)
 B((canR+eEast)*.5,eSouth+.05,3.56,eEast-canR,.10,.16,trimCol,cornice)
 B(eEast+.07,eNorth+.28,.48,.14,.36,6.00,trimCol,stone)
 B(eEast+.07,eSouth-.28,.48,.14,.36,6.00,trimCol,stone)
 B(sEast-.07,eSouth-.28,.48,.14,.36,6.00,trimCol,stone)

 // 东向短翼两层普通窗（南立面左右对齐、入口上方居中宽窗，北/东立面均匀排布）
 const eFloors=[1.24,4.38]
 for(let j=0;j<2;j++){
  for(let wx of [-.25,1.95])win(wx,eSouth,eFloors[j],1.60,1.76,'S',lit(wx>0?2:1,j,8))
  for(let wx of [9.45,11.45])win(wx,eSouth,eFloors[j],1.45,1.76,'S',lit(wx>10?4:3,j,8))
  for(let i=0;i<4;i++)win(ex+(i-1.5)*3.35,eNorth,eFloors[j],2.05,1.76,'N',lit(i,j,9))
  for(let i=0;i<3;i++)win(eEast,ez+(i-1)*3.30,eFloors[j],1.90,1.76,'E',lit(i,j,10))
 }
 win(doorX,eSouth,4.38,3.20,1.74,'S',lit(2,1,11))

 // 东向短翼南墙主入口。
 // 平台与三级台阶（高0.48）
 B(doorX,15.323,0,5.56,1.634,.48,stepCol,stone)
 B(doorX,16.33,0,4.60,.38,.32,0xcfcdc6,stone)
 B(doorX,16.71,0,4.60,.38,.16,stepCol,stone)
 for(let s of duo)B(doorX+s*2.54,16.52,0,.48,.76,.48,plinthCol,stone)

 // 退凹石质门套、玻璃双开门与浅铝框
 for(let s of duo)B(doorX+s*2.14,14.603,.48,.42,.354,3.00,trimCol,stone)
 B(doorX,14.463,.48,3.86,.074,3.00,0x222c34)
 B(doorX,14.56,.48,3.84,.12,2.96,doorGlass,curtain,.72)
 B(doorX,14.65,3.34,3.86,.07,.12,aluCol)
 B(doorX,14.65,2.62,3.86,.07,.10,aluCol)
 for(let i=0;i<=4;i++)B(doorX+(i-2)*.95,14.66,.48,.08,.08,2.96,aluCol)
 for(let s of duo)B(doorX+s*.16,14.74,1.28,.05,.08,.62,0xded5be,cornice)

 // 出挑雨棚、立柱、筒灯与「雅思考试中心」暗红底短牌
 B(doorX,15.42,3.679,5.42,1.98,.10,soffitCol,cornice)
 B(doorX,15.453,3.779,5.66,2.054,.30,eaveNorthCol,cornice)
 B(doorX,15.463,4.079,5.70,2.074,.08,copingCol,roof)
 for(let s of duo){
  B(doorX+s*2.40,15.94,.48,.34,.34,.16,plinthCol,stone)
  B(doorX+s*2.40,15.94,.64,.24,.24,3.039,trimCol,stone)
  B(doorX+s*1.25,15.52,3.639,.34,.34,.04,0xfff2cf,bulb,.85)
 }
 B(doorX,16.61,3.683,4.30,.22,.68,signRed,cornice)
 lettering(doorX,16.745,4.023,'雅思考试中心',3.76,.52,milk,false,true,false)

 // 西边小门略退后，折角处另有一道下水管。门型、雨檐和院里的告示牌按入口照片线索简化。
 at(sx+2.05,sSouth,0,()=>{
  const shade=0x4f5856
  B(0,.087,.36,2.023,.174,2.893,0xb9bdb9,stone)
  B(0,.208,.368,1.816,.153,2.76,0x2d3c42,pane,.109)
  for(let i of [-1,0,1])B(i*.897,.331,.387,.073,.095,2.739,shade)
  B(0,.329,2.588,1.827,.098,.128,shade)
  for(let i of duo){
   B(i*.15,.402,1.27,.059,.091,.529,aluCol)
   B(i*.449,.324,.401,.868,.051,.247,shade)
  }
  B(0,.583,.004,2.682,1.233,.18,plinthCol,stone)
  B(0,.45,.178,2.466,.94,.189,sillCol,stone)
  B(0,.552,3.587,2.793,1.258,.136,soffitCol,cornice)
  B(0,.557,3.716,2.863,1.292,.108,wallCol,cornice)
  B(-1.879,.102,1.346,.955,.203,1.483,shade)
  B(-1.874,.224,1.439,.796,.068,1.286,wallCol)
  B(-1.881,.271,2.551,.804,.035,.156,signRed)
  for(let j of duo)B(-1.868+.188*j,.271,1.673,.316,.039,.636,0xcfd6cf)
 })
 for(let [x,z,h] of [[sEast-.298,sSouth,9.617],[sWest+.273,sSouth,9.611],[eEast-.608,eSouth,6.45],[sEast+.451,eSouth,6.421]]){
  B(x,z+.211,.199,.107,.147,h-.179,0xb9bdb6)
  B(x,z+.215,.023,.172,.173,.489,0x7b8581)
  B(x,z+.218,h-.349,.243,.214,.273,trimCol)
 }
 for(let j=0;j<3;j++){
  B(sx-1.116,sSouth+.262,.556+3.143*j,.903,.59,.569,0xd6d6cb,condenser)
  for(let i of duo)B(sx-1.121+i*.305,sSouth+.338,.477+3.143*j,.069,.627,.089,0x727d7c)
 }
 // 短翼转角补灰色勒脚，两侧窗间墙上设小灯。
 B(eEast+.159,ez,.377,.265,ed-.124,.239,plinthCol,stone)
 for(let p of [.85,10.45])at(p,eSouth,0,()=>{
  B(0,.134,2.893,.116,.283,.386,soffitCol)
  B(0,.368,2.967,.289,.232,.194,0xf6ebcf,bulb,.772)
  B(0,.374,3.152,.359,.283,.089,soffitCol)
 })
}

// 操场东北角两层白楼。2012 和 2013 年运动会照片有西侧高窗和南面的窄窗。
// 深色房顶、东侧白山墙与西侧凸出按屋面影像处理。未核实名称，不附会考点。
function northPitchHouse(){
 const w=32.018,d=15.337,h=7.271,cloud=0xe5e5de,gray=0xbfc2bd,ledge=0xf2efe5
 const stoneC=0x929892,blue=0x47555e,frame=0x737870
 cover(0,0,w+.488,d+.512)
 B(0,0,.014,w+.187,d+.159,.535,stoneC,stone)
 B(0,0,.541,w,d,h-.539,cloud,wall)
 B(0,0,3.387,w+.191,d+.232,.108,0xbfc1bb,cornice)
 B(0,0,h-.448,w+.328,d+.516,.189,gray,cornice)
 B(0,0,h-.267,w+.824,d+.875,.274,ledge,cornice)
 B(0,0,h+.012,w+.629,d+.611,.094,0x706d68,roof)
 B(0,0,h+.107,w+.431,d+.516,.114,0x464646,roofFelt)
 for(let s of duo){
  B(0,s*(d*.5+.257),h+.219,w+.381,.127,.106,0x72716d,roof)
  B(s*(w*.5+.157),0,h+.22,.256,d+.615,.112,0x73716e,roof)
 }
 // 西侧小段另起一道檐，窗前为连续的浅色矮墙。
 northRoofHatch(-12.572,-1.451,h+.235,4.442,6.789,.553,0x918f84,0x56565a)
 at(-w*.5,0,-H,()=>{
  B(0,.097,3.439,d-.478,.256,3.414,0xe3e4df,wall)
  B(0,.222,.481,d-.582,.255,.233,gray,cornice)
  // 从工科楼向西看，端头三樘高窗开间不等，横气窗压低，窗前是浅色实墙。
  const gaps=[[-5.213,2.812,4],[.013,1.931,3],[4.765,1.792,3]]
  for(let [x,width,n] of gaps){
   B(x,.264,4.337,width+.264,.226,1.995,0xf0efe6)
   B(x,.351,4.438,width,.08,1.797,0x343c44,pane,.088+.047*n)
   for(let j=0;j<=n;j++)B(x+(j/n-.5)*width,.441,4.448,.069,.087,1.776,0x898780)
   B(x,.447,5.739,width+.079,.094,.111,0x8b8981)
   B(x,.376,4.322,width+.327,.448,.127,ledge,cornice)
   pair(x,1.143,width*.793,.171+.011*n)
  }
  B(0,.343,3.451,d-.483,.277,.147,ledge,cornice)
  for(let x of [-3.116,2.197]){
   B(x,.225,.397,.257,.214,6.197,0xdedfd8)
   B(x,.322,.41,.109,.091,5.963,0xe6e5dc)
  }
  B(0,.318,6.649,d+.218,.486,.114,gray,cornice)
  for(let s of duo)B(s*7.149,.329,.123,.123,.172,6.795,frame)
 })
 // 南面窄窗反复出现，深色玻璃上保留横气窗与中央分格。
 function pair(x,y,span,v,wide=false){
  B(x,.028,y-.094,span+.264,.18,1.986,0xc8cac5,wall)
  B(x,.132,y,span,.125,1.748,blue,pane,v)
  if(wide)for(let s of duo)B(x+.1667*s*span,.213,y+.022,.068,.115,1.701,frame)
  else B(x,.213,y+.022,.083,.115,1.701,frame)
  B(x,.221,y+1.292,span+.039,.109,.068,frame)
  B(x,.243,y-.122,span+.377,.382,.123,ledge,cornice)
 }
 at(0,d*.5,0,()=>{
  for(let [i,x] of [-14.015,-10.773,-7.547,-3.259,-.038,3.214,7.24,10.571,13.91].entries()){
   let span=i===2||i===6?2.161:i===4?1.438:1.653
   pair(x,4.507,span,.122+(i%4)*.037,span>2)
   pair(x,1.061,span,.192+((i+7)%3)*.052,span>2)
  }
  for(let x of [-5.384,5.214]){
   B(x,.183,.151,.112,.177,6.609,0xb5b7ad)
   B(x,.187,6.39,.324,.276,.352,gray)
   B(x,.215,.035,.175,.214,.62,0x8d918b)
  }
  for(let s of duo){
   let x=s*(w*.5-.593)
   B(x,.234,.047,.141,.201,6.804,frame)
   B(x,.186,6.428,.371,.296,.417,gray)
  }
  B(0,.311,6.796,w+.643,.567,.173,ledge,cornice)
 })
 at(0,-d*.5,PI,()=>{
  for(let i=-3;i<=3;i++){
   let x=i*4.382
   for(let j=0;j<2;j++)pair(x,1.211+3.425*j,2.416,.18+((j+i+4)%5)*.053)
  }
  for(let q of duo)B(q*10.944,.401,.394,1.029,.704,.668,0xb3bebd,condenser)
 })
 at(w*.5,0,H,()=>{
  for(let j=0;j<2;j++)for(let q of duo)pair(q*3.926,1.258+j*3.267,1.791,.224)
  B(0,.157,.214,2.243,.326,2.622,0x48585c,curtain,.339)
  B(0,.334,.224,.09,.08,2.628,0xbfc1bb)
  B(0,.745,3.488,3.192,1.643,.177,ledge,cornice)
  B(0,.645,.024,2.983,1.465,.209,stoneC,stone)
  B(0,1.538,.02,2.972,.346,.121,gray,stone)
 })
}

// 北区 5 号楼。短墙的深红竖牌、蓝色包边和深色窗框取自招生简章实拍。
function northTrainingBase(){
 const blue=0x4982a0,sky=0x558dab,edge=0x335769,paper=0xe8eae6,glass=0x354947
 const w=10.312,d=21.384,face=d*.5,F=3.519
 cover(0,0,w+.057,d+.087)
 B(0,0,.006,w,d,10.832,paper)
 B(0,0,.009,w+.113,d+.142,.349,0x757f80,stone)
 B(0,0,10.726,w+.531,d+.312,.346,sky,cornice)
 B(0,face+.129,10.472,w-.189,.187,.623,paper)
 B(0,face+.228,11.083,w-.187,.084,.049,0x979c9d)
 for(let j=0;j<=4;j++)B((w-.265)*(j*.25-.5),face+.199,10.848,.037,.059,.282,0x979c9d)
 B(0,0,11.034,w-.474,d-.453,.216,0x77746b,roofFelt)
 for(let s of duo){
  B(5.161*s,0,3.167,.334,d+.201,.499,blue)
  B(5.14*s,10.666,3.231,.254,.245,7.609,edge)
  B(5.132*s,-10.686,.321,.219,.218,10.538,blue)
 }
 function unit(x,y,wall=false){
  let ox=wall?.412:.332
  if(wall){
   for(let q of duo){
    B(x+q*.327,.357,y-.174,.066,.64,.059,edge)
    overheadBar(x+q*.327,.049,y-.499,x+q*.327,.591,y-.152,.049,edge)
   }
  }
  B(x,ox,y-.109,.907,.626,.733,0xd4d8d5,condenser)
  B(x-.417,ox,y-.098,.081,.656,.694,0x434f53,screenWall)
  B(x+.485,.081,y-.367,.038,.071,1.017,0xb9bdb2)
 }
 for(let [length,u,v,a,front] of [[w,0,face,0,true],[d,w/2,0,H,false],[w,0,-face,PI,false],[d,-w/2,0,-H,false]]){
  at(u,v,a,()=>{
   const side=length===d,east=a===H,count=side?5:2
   for(let j=0;j<3;j++){
    const y=.136+F*j
    for(let k=0;k<2;k++)B(0,.024,y+.832+1.843*k,length-.154,.057,.023,0x889396)
    for(let i=0;i<count;i++){
     if(front&&(!j||j===1&&!i||j===2&&i))continue
     const x=side?(i-2)*4.061:(front?[-3.203,.777][i]:[-2.212,2.212][i])
     const span=side?[2.214,1.916,2.048,2.135,2.085][i]:2.327
     let u=span-.094,bot=y+.921,tall=1.889
     B(x,.079,bot-.084,span+.182,.198,tall+.156,front?0x586363:blue,cornice)
     B(x,.181,bot,span,.114,tall,0x212f30)
     B(x,.247,bot+.07,u-.091,.07,tall-.136,glass,pane,.19+((j*5+i*7+4)%13)*.042)
     B(x,.288,bot+1.429,u,.069,.079,0x242d2e)
     B(x,.29,bot+1.384,u,.044,.031,0x929991)
     for(let q of duo){
      const t=x+q*u*.17
      B(t,.296,bot+.048,.067,.075,1.405,0x2a3134)
      B(t-.027,.332,bot+.051,.023,.054,1.389,0x74817d)
     }
     B(x+.111,.292,bot+1.474,.057,.08,.441,0x233032)
     if(east&&(i===2||i===3)&&j===2){
      // 顶层中间两扇窗向外推开，外机承板沿墙高低错开。
      let s=i===2?1:-1
      at(x-s*u*.103,.313,-.364*s,()=>{
       B(.282*s,0,bot+.109,.622,.063,1.213,0x53736f,pane,.173)
       for(let q of [0,.591])B(q*s,.016,bot+.057,.044,.069,1.362,0x34403d)
       for(let yy of [.087,1.352])B(.294*s,.014,bot+yy,.632,.077,.053,0x293637)
      })
     }
     let deep=side&&i&&(j===1||j===2&&i>1)
     B(x,deep?.372:.121,bot-.131,span+.277,deep?.834:.346,.096,front?paper:sky,cornice)
    }
   }
   if(front){for(let x of [-1.62,4.329])B(x,.037,.338,.024,.063,10.681,0x878e8c)}
   else for(let k=1;k<count;k++)B(-length*.5+length*k/count,.035,.319,.023,.048,10.323,0x9aa19e)
   if(east){
    unit(-2.914,7.613,true)
    overheadBar(-2.441,.093,8.744,-1.148,.119,7.618,.049,0xc2c1b9)
    overheadBar(-1.149,.111,7.622,.309,.122,7.314,.046,0xc5c6ba)
    for(let i of [1,2,3,4]){
     const x=(i-2)*4.061+.059,y=3.832
     B(x,.392,y-.239,1.316,.874,.136,0xcdcfc7,cornice)
     if(i>1)unit(x,y)
     if(i>1){
      let o=x-.093
      B(o,.341,6.907,1.291,.847,.155,0xd6d5c7,cornice)
      if(i>=3)unit(o,7.171)
     }
    }
    for(let x of [0,4.024,8.101]){
     B(x-.868,.345,5.347,.032,.062,1.137,0xc6c9c7)
     overheadBar(x-.868,.345,5.361,x-.263,.452,4.346,.041,0xbabfb6)
    }
   }else if(side)for(let j of [1,2])for(let x of [-4.207,3.003,7.837])unit(x,3.591*j-.169,true)
  })
 }
 northTrainingStair()
 northTrainingSign()
 for(const z of [-6.273,1.082]){
  B(-4.423,z,11.227,1.024,2.869,.241,0x575653,roofFelt)
  B(-4.778,z,11.464,.248,2.994,.212,0x86807c,stone)
 }
}

function northTrainingStair(){
 // 申时正面照里朝南的白色实墙梯，远端平台在门牌下方，红棕单门在左侧。
 const ice=0xe8e8df,cap=0xdadbd2,tread=0xbebdb5,door=0x783821
 const x=3.223,z=13.011,rise=.1587,d=.2736
 cover(2.097,13.983,4.178,6.613)
 B(x,11.887,.019,2.199,2.308,15*rise-.017,ice,63)
 B(x,11.878,15*rise-.067,2.143,2.266,.072,0xcacac2,stone)
 for(let j=0;j<15;j++){
  let y=rise*(j+1),v=z+(14.5-j)*d
  B(x,v,.012,2.013,d+.004,y-.014,tread,stone)
  B(x,v+d*.429,y-.066,2.041,.077,.068,0xd8d7d1,cornice)
  for(let s of duo){
   let t=x+1.063*s
   B(t,v,0,.157,d+.002,y+.882,ice,63,-y-.887)
   B(t,v,y+.872,.191,d+.013,.069,cap,cornice)
  }
 }
 for(let s of duo)overheadBar(x+1.063*s,z,15*rise+.979,x+1.063*s,z+15*d,rise+.923,.159,ice)
 B(x+1.063,11.867,2.279,.169,2.304,1.041,ice)
 B(x+1.063,11.877,3.299,.204,2.391,.083,cap,cornice)
 // 背向镜头的最后几步按门位向西折。二层平台不叠在东面窗前。
 let u=x-1.079,run=.301,top=22*rise
 for(let j=0;j<7;j++){
  let q=u-(j+.5)*run,y=(j+16)*rise
  B(q,11.898,y-.323,run+.003,2.216,.326,tread,stone)
  B(q,12.947,y-.447,run+.002,.174,1.345,ice,63,-y-.861)
  B(q,12.957,y+.871,run+.008,.207,.094,cap,cornice)
 }
 overheadBar(u,12.952,15*rise+.965,u-7*run,12.952,top+.959,.137,ice)
 B(-1.275,11.898,top-.214,2.644,2.221,.216,ice,stone)
 B(-1.286,12.959,top-.182,2.649,.182,1.101,ice,63,-4.39)
 B(-1.286,12.966,top+.897,2.714,.214,.081,cap,cornice)
 B(-2.539,11.913,top-.18,.182,2.235,1.103,ice)
 B(-2.539,11.912,top+.88,.22,2.282,.096,cap,cornice)
 B(-2.509,12.874,.014,.226,.243,3.36,0xd4d3cc)
 // 小门压出两层木框，猫眼和竖把手分在中线两边。
 for(let [u,y,w] of [[-1.292,.133,1.273],[-1.528,top,1.366]]){
  B(u,10.814,y-.023,w+.127,.245,2.537,0x684636)
  B(u,10.974,y,w,.103,2.421,door)
  B(u,11.039,y+.173,w-.227,.053,2.122,0x502a21)
  B(u,11.077,y+.213,w-.334,.045,2.014,0x9d5734)
  for(let v of [.347,1.048])B(u,11.115,y+v,w-.464,.047,v<1?.521:1.027,0x7c3a23)
  B(u,11.146,y+1.439,.051,.047,.062,0xcbb58e)
  B(u+w*.363,11.137,y+.919,.061,.067,.227,0xd9caad)
 }
 B(-1.293,11.076,.017,1.621,.783,.106,tread,stone)
}

function northTrainingSign(){
 const wine=0x803d32,slip=0x5a3028,pale=0xf1ebdf,navy=0x1e3860
 // 参考「酉时」高清近景的圆角棕牌。下方的 5 号楼是另装的蓝字。
 at(3.621,10.747,0,()=>{
  for(let [w,h] of [[1.377,5.084],[1.339,5.219],[1.263,5.339],[1.144,5.398]]){
   B(0,.112,7.387-h*.5,w,.206,h,wine)
  }
  for(let y of [5.134,6.672,8.222,9.536])B(.031,.05,y,1.41,.121,.046,slip)
  for(let [r,t] of [[.629,.174],[.558,.361],[.446,.506],[.228,.611]]){
   B(-.033,.239,9.444-t/2,r,.053,t,pale)
  }
  B(-.033,.275,9.226,.318,.061,.419,0xc5c0b4)
  for(let r of [-1,0,1])B(-.039+.103*r,.319,9.292,.061,.047,.264-.083*abs(r),pale)
  B(-.294,.237,7.551,.409,.077,1.313,0xece9df)
  lettering(-.294,.298,8.206,'教育部',1.262,.409,0x402629,true)
  lettering(.264,.268,6.987,'出国留学培训基地',4.174,.509,pale,true)
  // 在同一页字图上放五个顺时针旋转的词，共五格，不把英文竖牌逐字倒排。
  let top=7.465
  for(let [word,h]of [['CSCSE',.477],['Study',.406],['Abroad',.471],['Training',.587],['Base',.367]]){
   const id='north5/'+word
   if(!glyphTable.has(id)){
    let k=glyphTable.size
    if(k>=glyphLimit||!glyphCanvas)break
    const g=glyphCanvas.getContext('2d')
    g.save()
    g.translate(k%32*64+32,floor(k/32)*64+32)
    g.rotate(H)
    g.font='bold 50px Arial,sans-serif'
    g.fillStyle='#fff'
    g.textAlign='center'
    g.textBaseline='alphabetic'
    let m=g.measureText(word)
    g.fillText(word,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,59)
    g.restore()
    glyphTable.set(id,k)
    uni.tLetters.value.needsUpdate=true
   }
   B(-.293,.26,top-h,.231,.043,h,pale,16,glyphTable.get(id))
   top-=h+.037
  }
  lettering(.224,.083,3.991,'5',1.055,1.177,navy)
  lettering(.91,.079,3.962,'号楼',.642,.329,navy,true)
 })
}

function northTrainingBoundary(){
 // 按「申时」的巷口照片，门后还有白楼，画面里可见两根方柱、门扇和西侧旧墙。
 // 铁门所属院落未核实，只画能看见的段落，门扇朝内收，留出原有的通行线。
 const rail=0x404747,trim=0xa5a7a1,gate=0xe1ded7,white=0xebebe1
 at(519.125,-955.326,0,()=>{
  cover(-3.862,0,3.567,.412,0,.53)
  cover(2.833,0,2.136,.437,0,.431)
  for(let [x,w] of [[-3.862,3.519],[2.947,1.865]]){
   B(x,0,.011,w,.337,2.417,0xcccac3,63,2.405)
   B(x,0,.024,w+.02,.363,.291,0x8b8980,stone)
   B(x,0,2.406,w+.088,.422,.088,trim,cornice)
  }
  B(-3.899,.179,1.457,2.086,.112,.673,0xb0aba0)
  for(let s of duo)B(-3.893+s*.502,.235,1.499,.973,.075,.578,0xe4e1d9,63,-2.066)
  B(-3.682,.221,.641,1.669,.128,.392,0x5098a1)
  for(let j of [-1,0,1])B(-3.648+.439*j,.298,.803,.293,.048,.064,0xd1ece3)
  for(let s of duo){
   let x=1.864*s
   B(x,0,.031,.559,.609,2.574,gate,63,2.56)
   for(let j=1;j<=4;j++)B(x,.009,.48*j,.574,.616,.034,0xc5c6bf)
   B(x,0,2.607,.626,.684,.099,trim,cornice)
   B(x,0,.039,.579,.651,.226,0xb7b4aa,stone)
   for(let v of [.444,2.143])B(x-s*.231,.077,v,.218,.165,.154,rail)
   at(x-.271*s,.071,-s*1.201,()=>{
    for(let j=0;j<=10;j++){
     B(-.1461*j*s,0,.147,j===0||j===10?.067:.031,.051,2.126,rail)
     if(j>0&&j<10)B(-.1461*j*s,0,.453,.059,.063,.089,trim)
    }
    for(let h of [.147,.453,2.122,2.266])B(-.731*s,0,h,1.509,.073,.054,rail)
    B(-1.327*s,.078,1.041,.077,.111,.236,0x635a51)
    if(s>0){
     B(-.774,.079,1.79,1.133,.071,.369,0xc6e0cf)
     B(-.777,.139,2.076,1.107,.048,.05,0x3c7f71)
     B(-1.164,.142,1.918,.132,.035,.131,0xb15a42)
     for(let h of [1.855,1.942])B(-.687,.129,h,.694,.028,.04,0x718684)
    }
   })
  }
  // 两部贴着墙的小车和一只深色挡风罩。
  parkedCycle(-3.162,1.253,1.245,0x485960,true)
  parkedCycle(-4.348,1.207,.749,0xb06472,true)
  B(-2.981,1.186,.827,.711,.836,.488,0x3c4246,wall,0,-.306)
  B(-2.913,1.191,1.286,.698,.639,.086,0x485055,wall,0,-.306)
  B(-3.429,2.128,.557,.224,.081,.099,0x4c9b91,wall,0,-.269)
 })
 // 车道旁的蓝底 P 牌与树下矮灰箱。
 at(522.389,-943.247,-.067,()=>{
  B(0,0,.006,.094,.119,2.332,0x8b8b83)
  B(0,0,1.807,.695,.096,.821,0x2a6698)
  lettering(0,.069,2.338,'P',.482,.571,white)
  B(.194,.079,1.933,.044,.041,.157,white)
  for(let s of duo)overheadBar(.194,.079,2.111,.194+.082*s,.079,2.044,.033,white)
  B(-.102,.076,1.947,.209,.051,.045,white)
  B(.853,.919,.035,.673,.544,1.053,0x626d69)
  B(.883,.937,1.059,.687,.578,.09,trim)
 })
}

function northTrainingStreet(){
 // 从网球场东边看向巷口。两条路缘止于路口，在网球场边让出门洞。
 const before=seed
 seed=541107
 const kerb=0xa6a698
 for(let [x,a,b] of [[515.136,-946.661,-915.708],[515.124,-908.303,-896.085],[515.183,-890.983,-882.152],
  [520.939,-945.806,-915.91],[520.904,-908.178,-881.249]]){
  B(x,(a+b)*.5,.003,.178,b-a,.158,kerb,stone)
  if(x>518){
   // 低矮绿篱的根部露土，路灯旁可看到修剪后的散枝。
   const n=ceil((b-a)/1.677),step=(b-a-.177)/n
   for(let j=0;j<n;j++){
    let z=a+.089+(j+.5)*step,h=.682+.067*sin(z*.724)
    B(x+.598,z,.046,.14,.126,h*.667,0x786048)
    B(x+.64,z,.195,.723,step+.089,h-.099,0x42673d,pine)
    B(x+.624,z+.019,h-.159,.843,step-.051,.361+.042*cos(j*3.01),0x597e38,pine)
    if(j%3===0)B(x+.542,z-.314,h+.079,.737,.783,.176,0x709146,pine)
   }
  }
 }
 rect(513.626,-934.664,2.911,22.078,'#9ba471',0,.369)
 rect(513.399,-921.759,3.207,3.397,'#96a366',0,.478)
 rect(511.357,-921.362,1.434,3.378,'#9ea86d',0,.269)
 rect(514.709,-902.001,1.136,11.509,'#94a969',0,.449)
 rect(514.726,-886.717,1.083,8.138,'#92a366',0,.441)
 // 枝干在行人头顶分叉，白色干基靠两边路缘错开。
 for(let [x,z,h,t] of [[514.339,-887.488,14.947,.301],[514.651,-901.375,16.361,.338],[514.291,-906.588,11.951,.475],
  [514.819,-921.161,16.511,.261],[513.897,-934.751,12.891,.408],[514.071,-939.805,13.112,.455],
  [523.741,-886.909,15.288,.379],[522.726,-898.073,13.826,.239],[523.116,-904.887,15.188,.472],
  [523.282,-921.486,14.187,.415],[523.547,-929.562,14.469,.244],[522.876,-938.557,11.906,.287],
  [525.593,-944.084,13.371,.343],[513.126,-957.241,12.811,.371],[524.241,-953.713,14.413,.281]]){
  northDormShadeTree(x,z,h,t)
  // 上方一枝明显伸进街心。支叉抬到步行和车辆视线之上，留下训练楼的转角。
  if(z> -914&&z< -883&&x>518)continue
  const s=x<518?1:-1,run=x>518?5.286:4.178,r=run+.782*cos(z*.913)
  let ex=x+r*s,ez=z+.818*sin(x*1.277),k=.819*t+.079
  let u=x+r*s*.571,v=z+1.483*cos(z*.811+x),level=h*(.536+.085*sin(x+z*.937))
  let a=x+r*s*.242,b=v*.363+z*.637,y=level*.738
  overheadBar(x,z,h*(.274+.067*cos(x+z)),a,b,y,.269,0x614c40)
  overheadBar(a,b,y,u,v,level,.221,0x614d3b)
  overheadBar(u,v,level,ex,ez,h*.677,.176,0x5b483c)
  for(let j of duo){
   let p=u+r*s*.281,q=v+j*1.623
   overheadBar(u,v,level,p,q,h*.644,.107,0x5c483a)
   B(p,q,h*.599,2.429,2.573,h*.182,0xebeadd,leaf,t+.051*j)
   B(p+s*.516,q+.289*j,h*.691,2.291,2.713,h*.146,0xeaebe6,leaf,k+.102*j)
  }
  B(ex,ez,h*.637,3.263,3.321,h*.192,0xe6eadd,leaf,t)
  B(ex-.486*s,ez+.671,h*.803,2.763,3.091,h*.127,0xf1f2e6,leaf,k)
 }
 for(let [x,z,h,t] of [[524.342,-919.366,7.977,.292],[525.297,-926.416,9.225,.316],[524.998,-937.214,8.971,.319],
  [523.904,-900.307,8.186,.361],[513.217,-928.471,4.587,.438]]){
  tree(x,z,h,t,{trunk:.616,crown:.756})
 }
 for(let [x,z,w] of [[523.514,-953.901,2.284],[524.534,-953.221,2.622],[512.692,-921.223,1.282],[513.477,-924.679,1.549],[514.38,-919.372,1.164],[513.332,-932.284,1.172],[511.27,-921.38,.957],[501.875,-921.488,1.899]]){
  bush(x,z,w,0x628447)
 }
 // 转角新栽的两棵小树不遮楼号，西边一株的树冠略高于二层。
 northDormShadeTree(501.283,-920.639,8.971,.365)
 for(let [x,z,h] of [[512.213,-922.585,3.361],[513.472,-925.213,4.738]]){
  B(x,z,0,.107,.109,h*.727,0x60493a)
  for(let j=0;j<6;j++){
   let a=j*2.376+x,r=.221+.115*(j%4),u=x+cos(a)*r,v=z+sin(a)*r,y=h*(.467+.089*j)
   overheadBar(x,z,y*.669,u,v,y,.044,0x674c36)
   B(u,v,y-.233,.649,.679,.593,0xdce1d3,leaf,.325+.039*(j%4))
   B(u+.104,v-.071,y+.235,.578,.518,.386,0xf4efe6,leaf,.391+.079*(j%4))
  }
 }
 // 车只摆在楼前铺装里。留出红门、白梯、蓝牌下的视线。
 northParkedHatchback(503.016,-918.415,PI-.051,0x912f28)
 northParkedHatchback(512.719,-917.975,PI+.027,0xaaa79a)
 // 黑杆双球灯下的照明箱，近处有两块蓝色指向牌。
 for(let [x,z,sign] of [[522.467,-884.971,true],[522.291,-929.042,false]])at(x,z,-.028,()=>{
  const pole=0x463e37,w=0xf2f1e8
  B(0,0,.009,.153,.144,3.724,pole)
  B(0,0,.019,.238,.228,.419,0x3b3d38)
  B(0,0,3.421,.293,.216,.242,0x312f2b)
  B(0,.097,3.129,.323,.156,.214,0x4a4b42)
  B(0,.194,3.169,.271,.052,.146,0x869593)
  B(0,.229,3.194,.196,.035,.074,w,bulb)
  for(let s of duo){
   let pts=[[0,3.493],[.059,3.731],[.168,3.832],[.314,3.854],[.456,3.775],[.516,3.597]]
   for(let i=1;i<pts.length;i++){
    let [l,y]=pts[i-1],[r,t]=pts[i]
    overheadBar(s*l,0,y,s*r,0,t,.037,pole)
   }
   let u=.269*s
   B(u,0,3.739,.079,.083,.101,pole)
   B(u,0,3.681,.21,.218,.058,0x47433c)
   for(let [q,h] of [[.333,.173],[.294,.282],[.179,.339]])B(u,0,3.512-h*.5,q,q,h,w,bulb)
  }
  lamps.push([x,3.507,z])
  if(!sign)return
  for(let j of [0,1]){
   let y=1.225+j*.586
   B(-.067,.108,y,.509,.071,.445,0x3575a8)
   B(-.067,.154,y+.015,.479,.044,.407,j?0x2f78b5:0x366199)
   if(j){
    lettering(-.055,.193,y+.334,'苏州大学',.246,.062,w)
    lettering(-.068,.193,y+.199,'出国留学培训基地',.436,.057,w)
    B(-.217,.199,y+.075,.093,.04,.021,w)
    for(let q of duo)overheadBar(-.272,.196,y+.085,-.237,.196,y+.085+.029*q,.016,w)
   }else{
    B(.004,.189,y+.251,.249,.039,.101,0x25bdad)
    for(let i=0;i<5;i++)B(-.213+.033*i,.188,y+.276-.021*i,.041,.033,.042+.042*i,0x33d3bf)
    for(let i=0;i<2;i++)B(.031+.037*i,.184,y+.067+.047*i,.179-.069*i,.036,.018,0xe3e5d7)
   }
  }
 })
 seed=before
}

// 工科楼以北。入口、楼号和球场数量参考校方导览与考点路线图。
// 网球场北侧的小楼。导视给出西到东 8、7、6，三个轮廓与门洞的对应按小路位置推定。
// 三段红瓦屋脊在校界凹进的住宅一侧，编号留在南边三个分开的短楼上。
function northTennisOffice(n){
 const long=n===7,west=n===8
 const [w,d,f,nx,entry,wallC,cap,metal]=west?[12.766,8.278,2,4,3,0xe6e4d8,0x686769,0x545e61]:
  long?[20.662,7.468,3,6,1,0xe7e7e1,0x696864,0x476177]:
       [13.129,5.946,2,4,1,0xe9e8e0,0xa9a69d,0x547484]
 const F=long?3.179:3.281,base=.348,top=base+f*F,front=d*.5,step=(w-1.393)/nx,door=(entry+.5-nx*.5)*step
 const rail=long?0x8b9ca1:west?0x888982:0x78909b,stoneC=0x97978f,sill=0xd6d5ca,pale=0xefede4,dark=0x37494e
 cover(0,0,w+.314,d+.374)
 cover(door,front+.759,3.385,1.468,0,.525)
 B(0,0,.007,w+.154,d+.15,base-.005,stoneC,stone)
 B(0,0,base,w,d,top-base,wallC)
 for(let j=1;j<f;j++)B(0,0,base+j*F-.04,w+.094,d+.136,.118,sill,cornice)
 // 西楼略出檐，中央长楼屋面低暗，东端保留浅色平台。
 B(0,0,top-.185,w+.168,d+.257,.221,metal,cornice)
 if(west){
  B(0,0,top+.031,w+.673,d+.734,.177,pale,cornice)
  B(0,0,top+.201,w+.721,d+.814,.09,cap,roofFelt)
  for(let i=1;i<=4;i++)B(0,0,top+.271+.109*(i-1),w+.667,(d+.794)*(1-i/5),.126,cap,roofFelt)
  B(0,0,top+.703,w+.795,.252,.097,0x807d75,roof)
 }else{
  northFlatTop(w,d,top+.041,cap,wallC)
  if(long)northRoofHatch(door,-1.211,top+.334,3.284,3.557,.79,0xc0bcb2,0x83817b)
  else{
   northRoofHatch(4.318,-.727,top+.334,2.855,3.183,1.349,0xd7d3c9,0x988e84)
   for(let s of duo)B(-3.665+s*.687,-1.626,top+.349,1.077,.741,.678,0xe2dfd6,condenser)
  }
 }
 function opening(x,y,bay,light,side=false){
  let h=side?1.363:1.826
  B(x,.059,y-.079,bay+.158,.15,h+.167,sill,cornice)
  B(x,.127,y,bay,.08,h,side?0x57656b:0x425863,pane,light)
  B(x,.196,y+h*.718,bay+.057,.091,.071,rail)
  B(x,.209,y-.123,bay+.331,.342,.124,pale,cornice)
  if(side||bay<1.83)B(x,.209,y,.069,.081,h,rail)
  else for(let s of duo)B(x+s*bay*.206,.212,y,.066,.088,h,rail)
 }
 for(let s of duo)at(0,s*front,s>0?0:PI,()=>{
  for(let i=0;i<nx;i++){
   let x=(i+.5-nx*.5)*step,k=s>0?i:nx-1-i
   for(let j=0;j<f;j++){
    let y=base+F*j,v=.183+((k*3+n+j*7)%11)*.044
    if(k===entry){
     if(s>0&&j===0)continue
     if(long&&s<0){
      if(j===0){
       B(x,.131,.19,1.577,.272,2.211,metal,curtain,.358)
       B(x,.299,.242,.056,.075,2.05,pale)
       B(x,.341,.002,1.896,.706,.184,sill,stone)
      }else opening(x,y-.814,1.82,v)
      continue
     }
    }
    let ww=step*(s>0?(long?.684:.651):.557)
    opening(x,y+.778,ww,v)
    if(j>0&&k!==entry&&(k+n+j)%3===0){
     B(x-.162,.309,y+.057,.916,.579,.574,0xdcdcd3,condenser)
     for(let t of duo)B(x-.155+t*.322,.273,y-.026,.061,.617,.084,0x63676a)
    }
   }
  }
  for(let t of duo){
   let x=t*(w*.5-.338)
   B(x,.157,.21,.131,.133,top-.341,0xa4aaa5)
   B(x,.155,.12,.201,.194,.625,0x797b75)
   B(x,.132,top-.491,.247,.247,.321,sill)
  }
 })
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let j=0;j<f;j++){
   if(west&&s<0)for(let q of duo)opening(q*1.715,base+j*F+1.208,1.831,.184+j*.15,true)
   else opening(1.254*s,base+j*F+1.299,.917,.296+.167*j,true)
  }
  B(-1.32*s,.078,.443,.913,.148,.868,0x999c96,screenWall)
 })
 at(door,front,0,()=>{
  // 两级浅台，两扇木色或蓝灰色框门，保留门前落脚面。
  const post=long?1.361:1.243
  B(0,.792,.008,2*post+.494,1.662,.164,0xb1aea4,stone)
  B(0,.567,.172,2*post+.389,1.192,.176,0xc7c5bc,stone)
  B(0,.105,base,2.227,.213,2.689,0x323f41)
  B(0,.219,base+.089,2.025,.12,2.487,dark,curtain,.24)
  for(let i of [-1,0,1])B(i*1.034,.306,base,.079,.082,2.609,0xbfbfb5)
  for(let y of [base+.121,base+2.056,base+2.608])B(0,.303,y,2.119,.067,.066,sill)
  for(let s of duo){
   B(.155*s,.371,base+.816,.048,.105,.569,0xe3d6ae)
   B(s*post,.344,.334,.234,.731,3.298,west?0xb8afa2:sill,stone)
   B(s*post,.347,.18,.301,.744,.583,stoneC,stone)
   if(long)B(s*post,1.209,.162,.135,.149,3.458,metal)
  }
  B(0,.773,3.614,2*post+.533,1.767,.157,metal,cornice)
  B(0,.763,3.769,2*post+.614,1.796,.14,pale,cornice)
  B(0,.792,3.905,2*post+.367,1.658,.064,0x797977,roof)
  B(0,.876,3.546,.641,.225,.074,0xfff3da,bulb,.627)
  // 牌设在套柱外，走近后不被檐口遮住。
  let side=west?1:-1
  const plaque=side*(post+.446)
  B(plaque,.251,1.886,.654,.504,.731,metal)
  lettering(plaque,.529,2.253,String(n),.45,.553,ivory)
 })
}
// 北面新湘苑的三排背景。南排逐段向北退，东端落到短平台。
// 时景 sj3197 可见浅暖墙、白色封阳台及灰色窗间格，sj7 远处多为白色窗带。
function northRedSteps(){
 for(let [row,x,z,w,d,bays,levels,n] of [
  [0,449.85,-937.615,21.422,9.688,6,5,8],[0,468.185,-939.183,15.248,9.576,4,5,7],
  [0,483.913,-941.738,16.208,9.449,4,5,6],
  [1,451.167,-958.387,19.891,10.214,6,5,11],[1,475.208,-962.871,28.191,10.214,8,5,9],
  [2,470.281,-979.542,50.347,10.214,14,6,10]
 ])at(x,z,0,()=>{
  const F=2.929,base=.431,top=F*levels+base+(n%4)*.035
  const body=row===0?0xebcfaf:row===1?0xe8e2d8:0xe2dfd7
  const pale=0xf1efe6,sill=0xb6b5ae,shadow=0x6f7067
  cover(0,0,w,d)
  B(0,0,.007,w+.151,d+.097,base,0x9b998e,stone)
  B(0,0,base,w-.016,d,top-base,body)
  northCourseRoof(w,d,top,body,n)
  const step=(w-1.044)/bays
  for(let i=0;i<bays;i++){
   const a=(i+.5-bays*.5)*step,balcony=i%4===1||i%4===2||(bays%4===2&&i===bays-1),sw=step*.901
   const landing=i%4===1
   at(a,d*.5,0,()=>{
    if(balcony){
     B(0,.512,.124,sw,1.046,top-.149,pale)
     B(0,.568,.048,sw+.062,1.112,.546,sill,stone)
     B(0,.585,top-.161,sw+.193,1.334,.21,0xd1ccc0,cornice)
     for(let j=0;j<levels;j++){
      let y=base+j*F,closed=(i*5+j*3+n)%7!==0
      B(0,1.041,y+.797,sw-.203,.143,1.936,closed?0x526364:0x35423f,closed?sash:pane,.143+((i*3+n+j)%9)*.049)
      B(0,1.096,y+.637,sw+.044,.222,.176,closed?pale:shadow,cornice)
      if(!row){
       B(0,1.151,y+2.343,sw-.19,.119,.073,sill)
       if(closed)B(0,1.148,y+.816,.064,.115,1.865,pale)
       else{
        B(0,1.179,y+1.227,sw-.068,.094,.072,0x63655f)
        for(let k=-2;k<=2;k++)B(k*sw*.153,1.178,y+.763,.047,.083,.472,0x63655f)
       }
      }
     }
    }else{
     for(let j=0;j<levels;j++){
      let y=base+j*F
      B(0,.083,y+.882,step*.648,.197,1.615,0x4c5d60,sash,.138+((i+2*j+n)%7)*.067)
      B(0,.136,y+.824,step*.694,.317,.097,pale,cornice)
      if((i+j+n)%3===1)B(i%2?.566:-.566,.293,y+.079,.886,.526,.584,0xddd9ce,condenser)
     }
    }
   })
   at(a,-d*.5,PI,()=>{
    if(landing){
     B(0,.191,.127,sw*.844,.456,top-.182,row?0xd2cfc7:0xdbc2a3)
     B(0,.432,.164,1.739,.123,2.216,0x455357,curtain,.145)
     B(0,.37,.006,2.013,.863,.159,sill,stone)
     B(0,.459,2.442,2.207,.889,.145,0xaeada5,cornice)
    }
    for(let j=landing?1:0;j<levels;j++)B(0,landing?.466:.09,base+F*j+(landing?-.635:.999),step*(landing?.449:.614),.184,1.536,0x55656a,sash,.132+((n+2*j+i)%11)*.046)
   })
  }
  for(let s of duo){
   let exposed=s===1?n===6||n===9||n===10:n===8||n===11||n===10
   if(!exposed)continue
   at(w*.5*s,0,s*H,()=>{
    B(.19,.114,.471,.151,.17,top-.563,sill)
    for(let j=0;j<levels;j++)B(s*2.677,.097,base+j*F+1.136,1.291,.216,1.19,0x516064,sash,.249+.093*((j+n)%4))
   })
  }
 })
}
function northTennisRow(S){
 for(let [n,x,z,h,entry,door,front] of [[8,446.244,-921.858,7.869,453.886,450.509,-917.719],[7,467.751,-924.576,11.147,462.933,462.934,-920.842],[6,487.281,-923.953,8.757,482.042,485.814,-920.98]]){
  const name='北区'+n+'号楼'
  const desc=n===8?'网球场北面有三座小楼，8号楼在最西边。沿着西侧的小路往北，拐进白楼后面的小院就是雅思考点。':n===7?'7号楼夹在两座小楼之间，门在长窗左边。楼后的巷子对面是一排错开的红瓦屋顶。':'从国际培训学院往西，先看到6号楼的浅色屋顶。门前的小路通往网球场。'
  S('nCourse'+n,name,x,z,h,'教学',desc,{rank:5,size:n===7?42:35,angle:n===7?-.525:.455,entry:[entry,-912],alias:'北校区'+n+'号楼 北校区'+'六七八'[n-6]+'号楼 北区教学办公楼'+(n===6?' 苏州医学院 社会培训':'')},()=>northCourseCluster(n))
  let cx=(entry+door)*.5,cz=(front-912)*.5
  reserve(cx,cz,6.55+abs(entry-door),-912-front)
  rect(door,cz,3.888,-912-front,'#c7c2b6',0,.317)
  if(n!==7)rect(cx,-915.656,3.392+abs(entry-door),3.315,'#c7c2b6',0,.233)
 }
 // 小巷向西折过8号楼，隔着一排老树可望见雅思中心侧墙。
 for(let [x,z,w,d] of [[455.121,-920.634,2.927,17.297],[444.794,-927.981,19.289,2.138],[455.759,-929.328,4.122,4.706],
  [476.983,-930.334,42.546,2.477],[479.426,-921.886,2.261,19.458],[496.879,-931.909,2.853,32.571]]){
  reserve(x,z,w+.667,d+.517)
  rect(x,z,w,d,'#bfb9ab',0,.384)
 }
 northRedSteps()
}
function northTennisTrees(){
 // 住宅一侧的断续墙脚、灌木与小楼前窄花台。保持支路和巷口敞开。
 function border(x,z,w,d,shade){
  reserve(x,z,w+.173,d+.217)
  rect(x,z,w,d,'#97905d',0,.189)
  for(let s of duo){
   B(x,z+s*(d*.5-.064),.013,w,.126,.196,0xb0ad9e,stone)
   B(x+s*(w*.5-.067),z,.017,.126,d-.194,.188,0xb4af9f,stone)
  }
  const cnt=ceil(w/1.221)
  for(let i=0;i<cnt;i++){
   let h=.622+.157*cos(i*3.17+x),c=shade?0x466837:0x5a7c40
   let a=x+(i+.5-cnt*.5)*(w-.476)/cnt
   B(a,z,.031,w/cnt+.061,d*.727,h,c,pine)
   B(a+.096,z-.05,h*.807,w/cnt+.047,d*.802,.267+.117*sin(i+x),tint(c,1.109),pine)
   if((i+Math.floor(x))%4===0)bush(a,z-.052,d*.898,tint(c,1.183))
  }
 }
 for(let [x,z,w,d,c] of [[443.964,-916.554,6.738,1.299,1],[459.265,-918.772,2.691,2.438,0],
  [471.264,-919.001,11.009,1.891,1],[490.934,-919.343,5.769,1.576,0],[446.445,-930.173,11.043,.878,1],
  [466.722,-932.154,13.843,1.006,1],[490.309,-933.259,7.979,1.281,0]])border(x,z,w,d,c)
 // 白漆树干在白楼和小院之间断续出现，树冠在檐口以上合拢。
 for(let [x,z,h,t] of [[439.036,-929.691,15.804,.317],[452.987,-930.173,14.914,.359],
  [463.277,-932.068,11.211,.271],[475.817,-932.248,13.579,.347],[484.997,-933.216,11.744,.532],
  [479.774,-933.165,12.638,.347],[445.129,-916.386,11.787,.365],[468.261,-918.525,13.518,.435],
  [477.271,-916.987,10.734,.295],[492.128,-916.953,14.279,.441]])northDormShadeTree(x,z,h,t)
 rect(490.635,-928.151,6.782,1.916,'#b7b0a1',0,.231)
 parkedCycle(489.106,-928.101,.277,0x3b555f)
 parkedCycle(492.34,-927.853,-.386,0x75413e,true)
}
function northExamPlan(){
 // 短翼前铺装一直延到长翼次门。台阶、两个花箱和院角的小树给窄巷让路。
 rect(419.839,-936.614,23.112,3.242,'#bebdb4',0,.338)
 rect(413.271,-938.255,10.356,2.982,'#c5c3b8',0,.252)
 rect(432.032,-941.493,4.649,13.758,'#bdbfb4',0,.496)
 rect(432.885,-936.616,6.409,3.315,'#bdbfb4',0,.397)
 reserve(420.161,-936.851,24.611,3.815)
 reserve(433.653,-941.571,5.169,14.213)
 function planter(x,z,size){
  B(x,z,.018,size*.691,size*.631,.141,0x8b7c67,stone)
  B(x,z,.148,size*.794,size*.733,.338,0xb8ab95,stone)
  B(x,z,.469,size*.889,size*.845,.074,0xd7d2c1)
  B(x,z,.543,size*.68,size*.671,.041,0x574032)
  B(x,z,.566,.129,.144,.529,0x594536)
  B(x,z,.772,size*.846,size*.818,.513,0x4a7038,pine)
  B(x-.026,z+.028,1.184,size*.697,size*.73,.29,0x68874a,pine)
  B(x-.112,z-.127,1.437,size*.362,size*.419,.18,0x81a459,pine)
 }
 for(let [x,z,w] of [[421.192,-936.355,.736],[428.173,-936.361,.714],[416.177,-938.695,.664]])planter(x,z,w)
 for(let [x,z,w] of [[409.131,-938.224,1.48],[410.549,-938.487,1.48],[418.843,-936.872,1.273],[430.372,-936.835,1.512],
  [432.348,-942.406,1.128],[432.391,-943.61,1.193],[432.699,-945.578,1.425],[432.765,-947.028,1.277],
  [409.814,-936.539,1.832],[417.968,-950.717,1.521],[418.292,-952.132,1.91],[418.063,-954.931,1.533]])bush(x,z,w,0x56723f)
 for(let [x,z,h,t] of [[409.733,-936.198,11.791,.335],[433.095,-944.991,13.94,.269],[420.766,-960.411,11.27,.224],[433.756,-964.887,14.704,.361]])northDormShadeTree(x,z,h,t)
 // 网球场对面的白楼在老照片里只露出上面一层。沿路留连续矮灌丛，近巷口逐渐收低。
 for(let [x,z,w,d] of [[410.245,-916.274,16.751,1.247],[425.676,-916.269,11.782,1.123],[398.906,-924.259,.742,14.075]]){
  rect(x,z,w,d,'#887f59',0,.186)
  B(x,z,.018,w,d,.132,0xb6afa2,stone)
  if(w>d){
   let n=ceil(w/1.174)
   for(let i=0;i<n;i++){
    let a=x+w*((i+.5)/n-.5),sinA=sin(a*1.361),h=.763+.214*sinA
    B(a,z,.154,w/n+.078,d*.759,h,0x416137,pine)
    B(a,z-.039,.147+h*.647,w/n+.134,d*.81,h*.436+.227,0x5d793f,pine)
    if(i%3===0)B(a+.088,z-.089,h+.361,w/n*.685,d*.58,.229,i%2?0x724337:0x718e42,pine)
   }
  }else{
   for(let i=-6;i<=6;i++)B(x,z+1.034*i,.142,.64,1.144,1.119+.183*sin(2*i),i%2?0x537437:0x456437,pine)
  }
 }
 for(let [x,z,h,t] of [[403.396,-916.409,13.288,.374],[418.067,-916.331,11.598,.451],[430.212,-916.265,10.735,.263],[399.067,-928.36,13.532,.327]])northDormShadeTree(x,z,h,t)
}
function northCourses(S){
 S('nTest','雅思考试中心',418.824,-952.31,11.283,'教学','沿操场东侧往北，先看到网球场对面的白楼。绕过白楼东侧，后面的小院里有一座深灰屋顶的折角楼。',{rank:3,size:77,angle:-.91,elev:.715,entry:[424.626,-934.02],alias:'北区雅思考点 雅思机考考点 IELTS 苏州大学雅思考试中心'},northExamHouse)
 S('nTrain','国际培训学院',506.281,-933.743,11.688,'教学','白色楼梯从南面折上二层。沿着蓝窗框向右看，转角的棕红竖牌下写着5号楼。',{rank:2,size:48,angle:.679,entry:[505.174,-912],alias:'北区5号楼 北校区5号楼 北区五号楼 出国留学培训基地 教育部'},northTrainingBase)
 S('nFour','北区4号楼',521.291,-968.482,15.403,'教学','从电子信息楼北侧向北拐进小院，西边是4号楼，东边是北6宿舍。',{rank:5,size:49,angle:-.684,entry:[520.29,-949.443],alias:'北校区4号楼 北校区四号楼'},()=>northCourseCluster(4))
 S('nSix','北6宿舍',545.794,-969.375,18.902,'生活','在电子信息楼北边的小院里，西南角有一个向外伸出的小楼梯间。',{rank:4,size:46,angle:.583,short:'北6',entry:[541.781,-949.443],alias:'北区学生宿舍 北校区宿舍 北区北6宿舍 北六宿舍 北6号宿舍'},northSixHome)
 northTennisRow(S)
 reserve(505.654,-918.953,19.172,8.221)
 rect(505.114,-918.983,18.982,8.789,'#c4bcac',0,.416)
 reserve(519.09,-956.16,15.347,9.964)
 rect(519.09,-955.927,11.386,10.117,'#c1bdae',0,.37)
 northTrainingBoundary()
 northTrainingStreet()
 at(417.527,-924.812,0,northPitchHouse)
 northExamPlan()
 reserve(418.637,-934.921,39.636,5.141)
 rect(418.355,-934.698,37.742,3.736,'#c5c2ba',0,.39)
 reserve(436.468,-930.216,5.168,37.957)
 rect(435.732,-924.837,5.213,4.296,'#b4b2a5',0,.269)
 rect(534.938,-954.12,42.064,9.707,'#c3bdb2',0,.81)
 reserve(534.595,-954.386,44.61,14.082)
 for(let [x,z,h] of [[404.472,-937.347,11.86],[403.698,-953.529,10.518],[440.617,-944.047,13.486],[459.74,-918.452,9.655],[439.129,-924.777,8.311],[494.854,-933.09,10.976],[494.116,-937.495,10.573],[514.217,-945.245,8.79],[530.21,-962.893,11.828],[560.611,-958,12.815],[576.13,-957.6,13.596]])tree(x,z,h,.261+x%7*.06,x>430&&x<497?{trunk:.611,crown:.61}:{})
 northTennisTrees()
 reserve(427.117,-954.763,12.989,9.575)
 forest(402,-981,501,-949,37,9.48,13.175)
 for(let z of [-987.467,-982.572]){
  row(505.431,z,561.251,z,6.622,11.218,[.21,.36,.64,.815],{strict:true})
 }
 row(561.276,-967.223,618.65,-958.108,7.81,12.467,[.115,.32,.26,.64],{strict:true})
 for(let [x,z] of [[496.912,-968.772],[507.757,-973.455],[508.875,-964.738],[461.731,-946.165],[450.357,-945.181],[430.145,-963.421],[424.712,-967.11]])tree(x,z,12.42,.264)
 rect(485.119,-949.441,78.629,8.66,'#c5bdb0',0,.396)
 reserve(485.119,-949.441,81.523,10.592)
 reserve(460,-893.494,99.87,27.168)
 reserve(405.055,-893.494,13.317,5.022)
 reserve(514.68,-893.494,7.505,5.022)
 rect(405.244,-893.494,11.278,3.876,'#bcb6a8',0,.351)
 rect(514.129,-893.494,7.549,3.876,'#bcb6a8',0,.351)
 // 四处场地横向并排，白色窄边带下挂深绿球网，网中间略低。
 for(let x of [424.91,450.016,475.122,500.228]){
  const z=-893.494,green=0x35614f,hem=0xe1e0d3,line='#e9eee0'
  // 线心间距保留原图 22.075 × 11.1545，网在东西向场地正中，长边沿 X 轴。
  const halfW=5.57725,halfD=11.0375,single=halfW*.751,service=halfD*.586
  current.courts.push([...dot(x,z),A+H,halfW/.704,halfD/.822,2,['#508f7e','#3a8a80','#35614f']])
  rect(x,z,24.836,16.481,'#508f7e',0,.189)
  rect(x,z,22.261,11.337,line)
  rect(x,z,21.889,10.972,'#3a8a80')
  for(let s of duo){
   rect(x,z+s*single,21.938,.153,line)
   rect(x+s*service,z,.163,2*single,line)
   rect(x+s*(halfD-.088),z,.176,.149,line)
  }
  rect(x,z,2*service,.157,line)
  reserve(x,z,24.926,16.711)
  at(x,z,H,()=>{
   B(0,0,.119,12.219,.055,.808,green,35,.121)
   for(let s of duo){
    let u=s*6.084
    B(u,0,.035,.139,.143,1.066,green)
    B(u,0,.023,.326,.352,.103,0x8c9387,stone)
    B(u,0,1.089,.161,.155,.076,hem)
    overheadBar(0,0,.964,u,0,1.077,.087,hem)
    overheadBar(0,0,.089,u,0,.113,.05,0x436553)
    for(let i=0;i<3;i++)B((i+.5)*2.031*s,0,.909,2.001,.054,.023+i*.047,green,35,.117)
   }
   B(0,0,.037,.119,.069,.942,hem)
  })
 }
 for(let s of duo){
  B(461.566,-893.494+s*9.637,0,103.618,.189,.447,0x537555)
  for(let i=0;i<=16;i++)B(409.964+i*6.473,-893.494+s*9.637,.426,.146,.153,2.585,0x35755e)
  B(461.566,-893.494+s*9.637,2.882,103.617,.179,.165,0x42765d)
  B(461.566,-893.494+s*9.637,.446,103.466,.069,2.446,0x347358,35,.456)
  // 在原立柱之间补球网。短边朝两条路，各留有 3.9 米的开口。
  let x=s<0?409.964:513.532
  for(let v of duo){
   let g=x-.982*s,t=-893.494+v*2.022
   for(let w of duo){
    B(g+w*.843,t,.047,.106,.131,2.471,0x38614c)
    B(x,t,.603+w*.306,.197,.185,.134,0xb6c0a7)
   }
   for(let y of [.147,1.114,2.446])B(g,t,y,1.694,.139,.089,0x427559)
   B(g,t,.214,1.611,.072,2.231,0x39664d,35,.289)
   B(g+.543*s,t+.088*v,1.108,.307,.099,.106,0xa7b4a7)
   B(g-.502*s,t-.068*v,1.124,.307,.103,.101,0xa8b5a7)
  }
  for(let v of duo)at(x,-893.494+v*5.782,H,()=>{
   B(0,0,0,7.612,.167,.369,0x537555)
   B(0,0,.368,7.614,.075,2.518,0x347358,35,.456)
   B(0,0,2.879,7.778,.169,.165,0x42765d)
   B(0,0,.315,.127,.164,2.564,0x35755e)
   B(v*3.803,0,.027,.217,.217,3.031,0x406e59)
   B(v*3.804,0,3.043,.261,.257,.131,0x91a28e,cornice)
  })
 }
 for(let i=0;i<7;i++)tree(418.584+i*13.682,-880.19,8.903+(i%3)*.637,.324+(i%2)*.111)
}

// 从溢文桥向东，长楼南面是一条夹在短翼和展厅之间的林荫道。
// 沿街的矮基透栏按校地边线取向，围栏断开处保留图中的步行联系。
function northStudioCourt(){
 const iron='dorm'
 function kerb(x,z,u,v){
  const len=hypot(u-x,v-z)
  at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
   B(0,0,.008,len,.236,.178,0xa5a19b,stone)
   for(let s of duo)B(s*(len*.5-.168),0,.006,.427,.291,.212,0xbeb8aa,stone)
  })
 }
 function rails(arr){
  for(let i=1;i<arr.length;i++)gardenRail(...arr[i-1],...arr[i],2.057,iron)
 }
 function brickPier(x,z){
  B(x,z,.016,.919,.892,.442,0x82776d,stone)
  B(x,z,.453,.782,.756,1.964,0x97563e,fired)
  B(x,z,2.391,.936,.921,.136,0xd4be9e,cornice)
  B(x,z,2.498,.785,.792,.169,0x585355,roof)
 }
 rails([[511.32,-658.193],[518.55,-653.552]])
 rails([[527.103,-636.313],[528.87,-628.767],[539.705,-623.079],[552.794,-616.772],[560.453,-616.341]])
 rails([[570.413,-616.146],[578.837,-615.823]])
 rails([[585.102,-613.669],[589.969,-613.648],[598.092,-611.46],[605.114,-616.107],[613.522,-624.107],[613.527,-625.332]])
 rails([[614.861,-634.454],[616.004,-649.182],[616.487,-670.976]])
 for(let [x,z]of [[560.453,-616.341],[570.413,-616.146],[578.837,-615.823],[585.102,-613.669],[613.527,-625.332],[614.861,-634.454]])brickPier(x,z)
 // 衔接既有路面的铺装只写入地表，不另加大面积平板。
 function path(ps,w,c='#cbc2b2'){
  track(ps,w+.621,'#a59988',null,true)
  track(ps,w,c,null,true)
 }
 path([[605.894,-644.282],[605.941,-638.439],[610.07,-634.883],[610.221,-625.803],[604.277,-621.639],[603.374,-617.724],[598.786,-614.367]],3.113)
 path([[581.964,-644.891],[607.417,-644.762]],3.498)
 path([[564.853,-617.564],[565.066,-613.773]],8.658,'#d9cbb6')
 path([[562.601,-613.166],[573.114,-613.419],[579.641,-613.604],[584.427,-613.607]],2.535)
 path([[553.677,-651.138],[553.677,-642.248]],3.822)
 path([[594.369,-648.181],[594.369,-644.356]],4.352)
 path([[522.927,-648.417],[552.84,-648.199],[581.797,-648.219],[588.555,-644.232]],2.423)
 path([[520.72,-672.577],[521.083,-648.736],[524.557,-641.704]],2.571)
 path([[594.369,-664.375],[594.369,-669.571]],6.253)
 for(let [x,z,w]of [[533.63,-669.411,16.524],[570.032,-669.411,18.458],[595.251,-666.52,16.844]])rect(x,z,w,2.331,'#c7bba9',0,.172)
 for(let s of duo){
  kerb(565.03+s*4.479,-616.05,565.03+s*4.479,-613.776)
  kerb(553.677+s*2.119,-647.007,553.677+s*2.119,-642.776)
  kerb(605.99,-629.886+s*3.623,609.171,-629.886+s*3.623)
  kerb(594.37+s*3.229,-668.818,594.37+s*3.229,-664.971)
 }
 // 东侧林带里的慢行车位、砖铺的休息带和排水格栅。
 rect(609.967,-639.173,6.368,3.561,'#c5c0b6',0,.231)
 for(let i=0;i<5;i++){
  let x=607.58+i*1.137
  B(x,-639.05,.016,.09,2.627,.018,0xf2ece0,6)
  if(i===2)continue
  parkedCycle(x+.347,-639.141,1.198+.064*sin(i*2.431),[0x26383e,0x62625f,0x9d2b3b,0x625c5a,0x4d808b][i],i===1||i===3)
 }
 for(let [x,z,a]of [[560.218,-643,PI],[546.117,-643,PI],[537.058,-643,PI],[570.546,-643,PI],[612.336,-659.614,H]]){
  rect(x,z,4.827,2.866,'#baaf99',a,.318)
  at(x,z,a,()=>{
   for(let u of duo)B(u*1.242,0,.018,.266,.833,.657,0x525451)
   for(let k=-1;k<=1;k++)B(0,k*.301,.656,3.537,.269,.152,0x945632)
   B(0,-.376,.811,3.568,.121,.493,0xb07649)
  })
 }
 for(let [x,z,a,n]of [[555.192,-670.413,0,4],[593.25,-667.438,0,5],[607.024,-628.69,H,4],[563.371,-614.12,0,5]]){
  at(x,z,a,()=>{
   for(let i=0;i<n;i++){
    B(i*.295,0,.003,.278,.468,.049,0x837d74)
    for(let u of duo)B(i*.295+u*.071,0,.047,.043,.367,.026,0x4c4843)
   }
  })
 }
 // 展厅与街道之间的窄花台。行走与街道转弯处留空。
 for(let [x,z,l,a]of [[542.135,-620.512,8.516,-.447],[575.167,-616.73,5.094,-.038],[612.139,-624.633,3.458,.719],[614.276,-651.417,10.43,1.482]]){
  at(x,z,a,()=>{
   B(0,0,.008,l,1.042,.501,0x9a593b,fired)
   B(0,0,.495,l+.087,1.137,.118,0xe1cfb5,stone)
   let n=floor(l/.743)
   for(let k=0;k<n;k++){
    let u=(k+.5-n/2)*l/n
    B(u,0,.589,.836,.868,.342+.149*cos(k*3.821),k%2?0x426936:0x5c7e3b,pine)
    if(k%3===0)B(u,.148,.828,.331,.612,.276,0xe3b988,leaf,.896)
   }
  })
 }
}

// ============================================================
// 北区街景与庭院精细构件库（Cycle 1 Polish）
// ============================================================
function northBench(x,z,a=0){
 at(x,z,a,()=>{
  const iron=0x383c3e,wood=0x9d6b3f,woodD=0x7c502b
  for(let s of duo){
   B(s*.72,0,.008,.12,.56,.08,0x8a877e,stone)
   B(s*.72,0,.08,.09,.48,.38,iron)
   B(s*.72,-.21,.42,.08,.07,.44,iron)
   B(s*.72,.02,.60,.08,.44,.06,iron)
  }
  for(let k=-1;k<=1;k++)B(0,k*.15,.44,1.68,.12,.06,k===0?woodD:wood)
  B(0,-.23,.64,1.68,.06,.14,wood)
  B(0,-.24,.81,1.68,.06,.12,woodD)
 })
}

function northBollardLight(x,z){
 at(x,z,0,()=>{
  B(0,0,.008,.28,.28,.08,0x8d8b82,stone)
  B(0,0,.08,.17,.17,.48,0x2e3438)
  B(0,0,.56,.14,.14,.20,0xffebb8,bulb,.42)
  for(let s of duo)for(let t of duo)B(s*.075,t*.075,.55,.028,.028,.22,0x2c3235)
  B(0,0,.76,.22,.22,.07,0x3a4044,cornice)
  B(0,0,.83,.14,.14,.04,0x454c50)
 })
 lamps.push([x,.68,z,2.4])
}

function northHydrant(x,z){
 at(x,z,0,()=>{
  const red=0xb82e29,brass=0xcbb27b
  B(0,0,.008,.36,.36,.08,0x949188,stone)
  B(0,0,.08,.24,.24,.10,red,stone)
  B(0,0,.18,.18,.18,.48,red)
  B(0,0,.64,.25,.25,.08,red,cornice)
  B(0,0,.72,.17,.17,.12,red)
  B(0,0,.84,.08,.08,.07,brass)
  for(let s of duo)B(s*.13,0,.46,.10,.11,.11,brass)
  B(0,.12,.46,.10,.08,.10,brass)
 })
}

function northDualBin(x,z,a=0){
 at(x,z,a,()=>{
  B(0,0,.008,1.16,.54,.08,0x9a978e,stone)
  for(let [s,col,topCol,lbl] of [[-1,0x24659e,0x1b4c78,'回收'],[1,0x367547,0x285735,'其他']]){
   const u=s*.28
   B(u,0,.08,.48,.42,.74,col)
   B(u,.16,.54,.36,.12,.22,0x1e2426)
   B(u,0,.82,.52,.46,.14,topCol,cornice)
   B(u,0,.96,.38,.36,.05,0x3a4042)
   lettering(u,.222,.36,lbl,.32,.12,0xf4f0e4,false,false,true)
  }
 })
}

function northNoticeBoard(x,z,a=0,title='校园公告'){
 at(x,z,a,()=>{
  const frame=0x39444c,trim=0x829098
  B(0,0,.008,2.72,.44,.12,0x9a968c,stone)
  for(let s of duo){
   B(s*1.20,0,.12,.11,.11,2.24,frame)
   B(s*1.20,0,.12,.20,.20,.14,trim)
  }
  B(0,0,.86,2.46,.16,1.38,frame)
  B(0,0,.88,2.34,.18,1.26,0xe8e5db)
  B(0,.095,1.98,2.34,.04,.22,0x1e4d7a)
  lettering(0,.12,2.08,title,1.36,.15,0xf5f1e6,false,false,true)
  const cols=[0xc84f45,0x3b80a8,0x4c9a6e,0xdba03d]
  for(let i=0;i<4;i++){
   const px=-.82+i*.55
   B(px,.098,1.02,.42,.03,.76,0xf7f5ef)
   B(px,.116,1.62,.38,.02,.12,cols[i])
   for(let k=0;k<4;k++)B(px,.114,1.12+k*.11,.34,.015,.03,0x8b9092)
  }
  B(0,.06,2.24,2.82,.72,.10,0x445158,roof)
  B(0,.06,2.34,2.74,.58,.08,0x58666e,cornice)
 })
}

function northPSign(x,z,a=0){
 at(x,z,a,()=>{
  B(0,0,.008,.34,.34,.14,0x96948c,stone)
  B(0,0,.14,.09,.09,2.46,0x5f686e)
  B(0,.05,2.32,.66,.08,.66,0xf2efe6,cornice)
  B(0,.08,2.38,.56,.05,.54,0x1f5c99)
  lettering(0,.11,2.65,'P',.32,.34,0xffffff,false,false,true)
 })
}

function northStoneBollard(x,z){
 B(x,z,.008,.38,.38,.09,0x9b988e,stone)
 B(x,z,.09,.40,.40,.36,0xc2bfb2,stone)
 B(x,z,.43,.30,.30,.12,0xd5d2c6,stone)
}

function northBoomBarrier(x,z,a=0,span=3.6){
 at(x,z,a,()=>{
  const yel=0xe8b93a,blk=0x262a2d,red=0xc6322b,wht=0xf4f1ea
  B(0,0,.008,.48,.44,.12,0x8e8d85,stone)
  B(0,0,.12,.38,.34,.92,yel)
  B(0,0,.84,.42,.38,.18,blk)
  B(0,.18,.68,.20,.05,.18,red)
  const n=max(6,round(span/.45)),seg=span/n
  for(let i=0;i<n;i++)B(-(i+.5)*seg-.18,0,.92,seg+.01,.07,.09,i%2?wht:red)
 })
}

function northAddressPlaque(x,z,a=0){
 at(x,z,a,()=>{
  B(0,0,.008,1.54,.38,.14,0x8f8c83,stone)
  B(0,0,.14,1.38,.24,.98,0x2b3236,stone)
  B(0,0,1.12,1.46,.30,.08,0xb8aa8e,cornice)
  lettering(0,.13,.76,'干将东路178号',1.16,.18,0xf4ead2,false,false,true)
  lettering(0,.13,.46,'苏州大学北校区',1.02,.15,0xd8cbb0,false,false,true)
 })
}

function northMonolith(x,z,a=0){
 at(x,z,a,()=>{
  const slate=0x2c363e,accent=0x8e2d28,gold=0xe7d6ad
  B(0,0,.008,1.32,.66,.20,0x99958b,stone)
  B(0,0,.20,1.08,.44,2.85,slate)
  B(0,0,3.05,1.16,.50,.14,0x404a52,cornice)
  B(-.48,0,.20,.14,.48,2.85,accent)
  lettering(.06,.23,2.52,'工科楼',.78,.28,gold,false,false,true)
  lettering(.06,.23,1.98,'机电工程 ↑',.78,.15,0xeef0ea,false,false,true)
  lettering(.06,.23,1.64,'电子信息 ↑',.78,.15,0xeef0ea,false,false,true)
  lettering(.06,.23,1.26,'图书馆 →',.74,.14,0xd6dfe3,false,false,true)
  lettering(.06,.23,.94,'第六食堂 ↗',.76,.14,0xd6dfe3,false,false,true)
 })
}

function northPlanter(x,z,w=1.8,d=1.2,a=0){
 at(x,z,a,()=>{
  B(0,0,.008,w+.16,d+.16,.10,0x9e9a90,stone)
  B(0,0,.10,w,d,.40,0x9d5e43,fired)
  B(0,0,.48,w+.10,d+.10,.08,0xd7c8b2,stone)
  B(0,0,.52,w-.22,d-.22,.07,0x524536)
  for(let i=-1;i<=1;i++){
   const sx=i*(w*.26)
   B(sx,0,.56,.46,.52,.30+.06*(i===0?1:0),i===0?0x46733b:0x598541,pine)
   if(i!==0)B(sx,.08,.82,.18,.18,.12,i<0?0xdca44c:0xc96259)
  }
 })
}

function northParcelBank(x,z,a=0,cols=6){
 at(x,z,a,()=>{
  const w=cols*1.12,d=.82,h=2.12
  const palette=[0xf2b531,0x3f8f4f,0x2f6ba3,0xd96e2c,0x3f8f4f,0xf2b531]
  B(0,0,.008,w+.28,d+.36,.12,0x96938a,stone)
  B(0,0,.12,w,d,h,0x363e44)
  for(let i=0;i<cols;i++){
   const px=(i-(cols-1)*.5)*1.12
   B(px,.36,.24,.98,.14,1.82,palette[i%palette.length])
   for(let r=0;r<4;r++)B(px,.44,.34+r*.42,.86,.03,.32,0xf4f1ea)
   if(i===2){
    B(px,.45,1.18,.48,.05,.38,0x1f2b36)
    B(px,.47,1.22,.38,.03,.28,0x64b5dc,bulb,.35)
   }
  }
  B(0,.16,2.24,w+.42,d+.68,.12,0x3d4850,roof)
  B(0,.16,2.36,w+.30,d+.50,.06,0x5a6872,cornice)
  lettering(0,.51,2.28,'快递驿站',1.56,.16,0xf4f1e6,false,false,true)
 })
}

function northChargingShed(x,z,a=0,len=6.8){
 at(x,z,a,()=>{
  const d=2.45,h=2.25,steel=0x414a4f,poly=0x7fa0ad,org=0xd96e2c
  B(0,0,.008,len+.24,d+.24,.09,0xaba79d,stone)
  for(let s of duo)for(let px of [-len*.45,0,len*.45]){
   B(px,s*d*.42,.09,.11,.11,h,steel)
  }
  B(0,0,h+.09,len+.22,d+.26,.09,steel)
  B(0,0,h+.18,len+.12,d+.14,.06,poly,pane,.48)
  for(let i=-2;i<=2;i++){
   const px=i*1.22
   B(px,-.78,.09,.18,.14,.86,org)
   B(px,-.70,.72,.12,.06,.18,0x272c30)
   B(px,-.78,.95,.22,.18,.08,0xf4efe4)
  }
  B(0,-.84,1.28,len-.6,.08,.36,0x255d8f)
  lettering(0,-.79,1.46,'电动车充电棚',1.86,.16,0xf5f1e6,false,false,true)
 })
}

function northTrackBleachers(x,z,a=0){
 at(x,z,a,()=>{
  const len=15.02,steel=0x4d555a,blue=0x2c6196,stepC=0xc2beb2
  B(0,0,.008,len+.4,2.8,.12,0x99958b,stone)
  for(let t=0;t<3;t++){
   const py=-.78+t*.78,h=.52+t*.56
   B(0,py,.12,len,.76,h,t===0?stepC:steel)
   B(0,py,h+.12,len,.68,.10,blue)
  }
  for(let s of duo)B(s*(len*.5-.08),.12,.12,.12,2.4,2.24,steel)
  B(0,1.16,2.14,len,.10,.10,steel)
 })
}

function northTrackScoreboard(x,z,a=0){
 at(x,z,a,()=>{
  const dark=0x22292e,frame=0x434d54
  B(0,0,.008,4.6,.72,.16,0x96938a,stone)
  for(let s of duo)B(s*1.75,0,.16,.20,.22,2.85,frame)
  B(0,0,2.82,4.4,.34,1.98,frame)
  B(0,.16,2.98,4.0,.08,1.66,dark)
  lettering(0,.22,4.24,'北区田径场',1.68,.24,0xf5e5ab,false,false,true)
  lettering(-1.0,.22,3.58,'00:00',.98,.32,0xe86442,false,false,true)
  lettering(1.0,.22,3.58,'00 : 00',1.06,.28,0x7cd398,false,false,true)
 })
}

function northFlagpole(x,z){
 at(x,z,0,()=>{
  B(0,0,.008,1.46,1.46,.24,0x8d8980,stone)
  B(0,0,.24,1.02,1.02,.32,0xc5c0b4,stone)
  B(0,0,.56,.16,.16,9.2,0xd8dad6)
  B(0,0,9.76,.22,.22,.22,0xd9b355,cornice)
  B(.82,0,8.12,1.56,.07,1.04,0xc82f28)
  B(.28,.045,8.76,.24,.04,.24,0xf2c84b)
 })
}

// ============================================================
// Cycle 2（Wave 7）实景精雕构件：I♥SUDA草坪雕塑、洗墙地灯、宿舍晾衣架
// ============================================================
function northGroundUplight(x,z,lampY=.34,baseY=.008,ox=0,oz=-.25,r=2.2){
 at(x,z,0,()=>{
  B(0,0,baseY,.30,.24,.10,0x343a3e,stone)
  B(0,0,baseY+.10,.22,.16,.07,0xffebb8,bulb,.44)
  B(0,.09,baseY+.12,.26,.04,.09,0x2a2f32)
 })
 lamps.push([x+ox,lampY,z+oz,r])
}

function northDryingRack(x,z,a=0){
 at(x,z,a,()=>{
  const metal=0x9ba3a4
  B(0,0,.008,3.30,.98,.08,0xa29f95,stone)
  for(let s of duo){
   const u=s*1.48
   B(u,0,.08,.08,.08,1.82,metal)
   B(u,0,1.86,.07,.86,.06,metal)
   for(let side of duo)overheadBar(u,0,1.42,u,side*.38,1.86,.045,metal)
  }
  for(let v of [-.34,0,.34])B(0,v,1.89,3.04,.05,.05,metal)
  // 几件柔和色块的宿舍衣物
  for(let [u,v,c,h] of [[-.96,.34,0xebe6d9,.74],[-.42,0,0x6e8fa8,.68],[.18,.34,0xd8a8ab,.78],[.78,-.34,0x58656e,.66]]){
   B(u,v,1.76,.36,.07,.10,c)
   B(u,v,1.76-h,.30,.08,h-.08,c,cornice)
  }
 })
}

// 工科楼南草坪实景红色「I ♥ SUDA」立体雕塑（基座锚入草坪坡面 y=0.05..0.72，顶高 2.86m）
function northILoveSuda(x,z,a=0){
 at(x,z,a,()=>{
  const red=0xc72926,redD=0x9f1e1c,cream=0xf4efe4,stoneBase=0x8d897f
  // 1) 深石台阶基座（稳固穿过约0.54m隆起草坪，不浮空不陷字）
  B(0,0,.05,8.50,1.36,.48,stoneBase,stone)
  B(0,0,.53,8.16,1.06,.19,0xb9b4a6,stone)
  // 2) 红色连续剪影底座条带（左侧东吴门拱形 + 钟楼剪影浮雕 + 右侧白底校徽角标）
  B(-.18,0,.72,7.56,.44,.46,red)
  B(-.18,.225,.72,7.56,.03,.08,cream)
  // 东吴门剪影微浮雕
  B(-3.12,.18,1.08,.96,.14,.32,redD)
  B(-3.12,.225,.80,.28,.06,.30,cream)
  // 钟楼剪影微浮雕
  B(-1.82,.18,1.04,.46,.14,.44,redD)
  B(-1.82,.225,1.26,.22,.08,.14,cream)
  // 右侧白色角标（苏州大学）
  B(3.48,.02,.72,.66,.46,.46,cream)
  B(3.48,.25,.82,.46,.03,.24,red)
  // 3) 立体大写「I ♥ SUDA」（字高 1.68m，厚 0.36m）
  const y0=1.18,H1=1.68,T=.26,D=.36
  // I
  B(-3.24,0,y0,.30,D,H1,red)
  B(-3.24,0,y0,.78,D,T,red)
  B(-3.24,0,y0+H1-T,.78,D,T,red)
  // ♥ 立体阶梯爱心（带柔和奶油色内纹点缀）
  B(-1.84,0,y0,.26,D,.22,red)
  B(-1.84,0,y0+.22,.62,D,.24,red)
  B(-1.84,0,y0+.46,1.02,D,.28,red)
  B(-1.84,0,y0+.74,1.34,D,.36,red)
  B(-1.84,0,y0+1.10,1.28,D,.24,red)
  for(let s of duo){
   B(-1.84+s*.34,0,y0+1.34,.56,D,.20,red)
   B(-1.84+s*.34,0,y0+1.52,.32,D,D*.34,red)
  }
  B(-1.84,.185,y0+.84,.48,.04,.34,cream)
  // S
  B(-.32,0,y0,.92,D,T,red)
  B(-.32,0,y0+H1*.5-T*.5,.92,D,T,red)
  B(-.32,0,y0+H1-T,.92,D,T,red)
  B(-.65,0,y0+H1*.5,.26,D,H1*.5,red)
  B(.01,0,y0,.26,D,H1*.5,red)
  // U
  B(.92,0,y0,.92,D,T,red)
  for(let s of duo)B(.92+s*.33,0,y0,.26,D,H1,red)
  // D
  B(1.81,0,y0,.26,D,H1,red)
  B(2.14,0,y0,.72,D,T,red)
  B(2.14,0,y0+H1-T,.72,D,T,red)
  B(2.47,0,y0+T,.26,D,H1-2*T,red)
  // A（两根斜柱 + 中横杆）
  overheadBar(2.92,0,y0+.06,3.34,0,y0+H1-.06,.24,red)
  overheadBar(3.76,0,y0+.06,3.34,0,y0+H1-.06,.24,red)
  B(3.34,0,y0+.58,.62,D,.22,red)
  // 4) 前侧三盏柔和暖光洗雕塑地灯（柔光不眩目）
  for(let ux of [-2.5,0,2.5]){
   B(ux,.94,.52,.28,.22,.10,0x343a3e,stone)
   B(ux,.94,.62,.20,.14,.07,0xffebb8,bulb,.44)
   const [lx,lz]=dot(ux,.66)
   lamps.push([lx,.92,lz,2.6])
  }
 })
}
