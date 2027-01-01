// 炳麟馆。校图书馆的馆舍资料列出地上八层。a102 可对照天井与折进的窗带，
// sj1340、sj1376、sj3496 可分别看见北阶、南门和两翼间露出的侧窗。
function lotusLibrary(){
 const aluminum=0xe9e7dc,fin=0xc6c8c4,dusk=0x273e42,roofdeck=0xb6b8b3
 const seat=4.419,base=7.871,crown=35.612,pitch=(crown-base)/7
 const P=(a,r,y)=>[r*sin(a),y,r*cos(a)]
 // 北面大台阶、两道百叶内棱和檐顶共同约束截面。最宽处略高于腰部。
 const radial=t=>30.072+20.128*t-18.418*t*t
 // 弧面在每个楼层中间再折一次。沿折边接出遮阳片，不让上下两层错出台阶。
 function sheet(lo,hi,upR,upL,c,k=0,v=0,u=1,h=1){
  let [a,b,e]=[lo,hi,upL].map(([x,y,z])=>new T.Vector3(x,y,z))
  const n=b.sub(a).cross(e.sub(a)).normalize()
  const p=facets.p.length/3,t=rgb(c)
  for(let [x,y,z] of [lo,hi,upR,upL]){
   const [s,r]=dot(x,z)
   facets.p.push(s,y+Y,r)
   facets.n.push(aa*n.x+bb*n.z,n.y,aa*n.z-bb*n.x)
   facets.c.push(...t,k);facets.code.push(part,v)
  }
  facets.uv.push(0,0,u,0,u,h,0,h)
  facets.i.push(p,p+1,p+2,p,p+2,p+3)
 }
 const join=(p,q,d,c)=>overheadBar(p[0],p[2],p[1],q[0],q[2],q[1],d,c)
 function skin(a,b,r0,r1,h0,h1,c,k=0,v=0,u=1,h=1){
  sheet(P(a,r0,h0),P(b,r0,h0),P(b,r1,h1),P(a,r1,h1),c,k,v,u,h)
 }
 function deck(a,b,inner,outer,y,c,k=roof){
  sheet(P(a,outer,y),P(b,outer,y),P(b,inner,y),P(a,inner,y),c,k)
 }
 cover(0,0,70.4,70.4)
 disc(0,0,0,22.114,seat,0xadaba0,stone,28)
 lotusAtrium(seat,base,pitch)
 // 隐在弧形面层后面的体块给地面和屋顶投影。南北玻璃面前没有水平的混凝土腰线。
 for(let j=0;j<7;j++){
  const r=min(radial(j/7),radial((j+1)/7))-6.388
  ring(0,0,base+j*pitch,r-1.467,5.238,pitch+.007,dusk,0,30)
 }
 for(let half of [0,PI]){
  for(let side of duo){
   // 正面深色玻璃帘两侧是两段分开的遮阳屏。由内向外，露出一条暖白横窗，再接侧翼。
   const angle=t=>half+side*t
   for(let [a0,a1,n,mode] of [[0,.293,6,0],[.293,.638,4,1],[.638,.902,3,2],[.902,1.412,5,3],[1.412,H,2,2]]){
    const screen=mode===1||mode===3
    const offset=mode===2&&a0<1?-.882:[-4.318,-.592,-3.466,.869][mode]
    const high=radial(1)+offset
    const step=(a1-a0)/n
    const range=(i)=>angle(a0+i*step)
    for(let i=0;i<n;i++){
     const a=min(range(i),range(i+1)),b=max(range(i),range(i+1))
     const spec=(i+side+3)*(mode+1)*.117
     deck(a,b,16.293,high,crown,tint(roofdeck,1.048+.021*(i%2)))
     if(i%2===0)join(P(a,22.035,crown+.024),P(a,high-.388,crown+.024),.076,0x939894)
     for(let j=0;j<14;j++){
      const y=base+pitch*j*.5,top=y+pitch*.5
      const r=radial(j/14)+offset,t=radial((j+1)/14)+offset
      if(screen){
       skin(a,b,r,t,y,top,j<3?0x2d3739:j<11?0x393f41:0x515452,23,spec+.059*floor(j/2),.792,.501)
       if(!(j%2)){
        join(P(a,r+.146,y+.063),P(b,r+.146,y+.063),.161,0x69716e)
        join(P(a,r+.222,y+.113),P(b,r+.222,y+.113),.089,0xd7d6c9)
       }
       // 细片由金属材质绘制，另有两根外挑铝带，俯视时仍能看清一层层的折线。
       for(let q of [.121,.471,.823]){
        const edge=lerp(r,t,q)+.059,h=lerp(y,top,q)
        join(P(a,edge,h),P(b,edge,h),.082,q<.2?0xe7e0ca:0xa9afb0)
       }
       join(P(a,r+.107,y),P(a,t+.107,top),.123,0xacada4)
       if(i===0||i===n-1)join(P(a,r+.167,y),P(a,t+.167,top),.082,0xd9d8ca)
      }else if(mode===0){
       const col=[0x204443,0x225552,0x2d5554,0x204b4a,0x316362,0x2d5756,0x3e686a,0x34666b,0x407674,0x447e82,0x4c8181,0x498486,0x609b9e,0x77b4b1][j]
       const hue=tint(col,1+.076*sin(i*1.81+side*.491)+.046*cos(i+j*1.984))
       skin(a,b,r,t,y,top,hue,60,.167+spec+floor(j/2)*.041)
       if(j%2===0){
        const v=j>6?.332:.215
        skin(a,b,r+.053,lerp(r,t,v)+.053,y+.032,lerp(y,top,v),j>6?0x35585a:0x263f43,curtain,.244+.038*i)
       }
       if(i===1||i===3)join(P(a,r+.054,y),P(a,t+.054,top),.066,0x344d50)
       // 夹层钢梁和最靠近侧屏的两道立梃，朝北时能透过青玻璃看到。
       if(!(j%2))join(P(a,r+.021,y+.052),P(b,r+.021,y+.052),.084,0x273e40)
       if(i===4||i===5)join(P(angle(a0+i*step),r+.036,y),P(angle(a0+i*step),t+.036,top),i===4?.084:.121,0x374b4b)
      }else{
       // 夹在两片百叶之间的窗带退到里面，深色玻璃上有米白色的窗间墙。
       const edge=j%2===0?.623:.112
       skin(a,b,r,lerp(r,t,edge),y,lerp(y,top,edge),j%2?0xbdb39b:0xd6ceba,0)
       skin(a,b,lerp(r,t,edge),t,lerp(y,top,edge),top,0x446872,curtain,spec-.18+j*.067,1.903)
       if(j%2)join(P(a,r+.065,y),P(a,t+.065,top),.087,0xcfd3cd)
       if(j%2)join(P(a,t+.012,top),P(b,t+.012,top),.131,0x858583)
      }
     }
     if(!screen)continue
     // 挑出屋面的百叶和金属骨架，两端按各自的高度收短。
     const finRise=k=>(mode===1?3.548:2.887)-(mode===1?2.09:1.741)*k/n
     const high0=finRise(i),high1=finRise(i+1)
     for(let f=0;f<max(high0,high1)-.13;f+=.598){
      const h=.193+f
      const end=high1>h?1:clamp((high0-h)/(high0-high1),0,1)
      if(end<.048)continue
      join(P(range(i),high-.197*h,crown+h),P(range(i+end),high-.197*h,crown+h),.145,aluminum)
     }
     join(P(range(i),high-.062,crown-.061),P(range(i),high-.201*high0,crown+high0),.181,aluminum)
    }
    if(!screen)continue
    for(let edge of [0,n]){
     const dir=range(edge),innermost=mode===1&&edge===0
     const step=innermost?-4.318:mode===1||edge===0?-.882:-3.466
     for(let j=0;j<14;j++){
      const y=base+pitch*j*.5,top=y+pitch*.5,r=radial(j/14),u=radial((j+1)/14)
      const v=[P(dir,r+step,y),P(dir,r+offset,y),P(dir,u+offset,top),P(dir,u+step,top)]
      if((edge===0)!==(side>0))v.reverse()
      sheet(...v,innermost?0xd5d3c9:0xc7c3b1,0)
      join(P(dir,r+offset+.057,y),P(dir,u+offset+.057,top),.321,aluminum)
     }
     join(P(dir,high,crown),P(dir,high-.334,crown+1.638),.228,aluminum)
    }
    // 底部收进架空层，框架靠几根圆柱向下承托。
    const r=radial(0)+offset
    for(let i=0;i<n;i++){
     const l=range(i),v=range(i+1),mid=(l+v)*.5
     B(sin(mid)*(r-2.263),cos(mid)*(r-2.263),base-.221,2*r*Math.tan(step*.5)+.037,4.655,.297,0xbfc0b9,stone,0,mid)
    }
    for(let i of [0,n-1]){
     if(mode===0&&i===0)continue
     const a=range(i+.42),r0=r-2.793
     at(sin(a)*r0,cos(a)*r0,a,()=>{
      B(0,0,.047,.883,.896,base-.217,0xacaea8,stone)
      B(0,0,.014,1.153,1.189,.453,0x999991,stone)
     })
    }
   }
  }
 }
 // 架空层围绕库房留通道，不在两边另加宽楼梯。
 for(let s of duo){
  let m=s*H
  ring(0,0,.119,22.666,2.176,4.042,0xb8b6a9,stone,26,m-.954,m+.954)
  ring(0,0,4.128,22.715,2.268,.287,0xdbd9ce,cornice,26,m-.954,m+.954)
  ring(0,0,4.411,20.294,2.797,4.176,0xbcb8a8,stone,24,m-.978,m+.978)
  for(let j=-3;j<=3;j++){
   let t=m+j*.208
   B(sin(t)*23.829,cos(t)*23.829,.762,2.71,.238,1.728,0x344d51,sash,.262, t)
   B(sin(t)*23.903,cos(t)*23.903,.619,2.954,.257,.175,aluminum,cornice,0,t)
  }
 }
 lotusRoof(crown)
 for(let north of [false,true])at(0,0,north?PI:0,()=>lotusStairs(north,seat,base))
}

// 校方《东吴书藏》炳麟馆二楼实拍。玻璃采光顶下面是悬环、连续楼廊和白柱。
// 只开放通往两座大阶梯的共享大厅。阅览室内部与上层平面不作推定。
function lotusAtrium(seat,base,pitch){
 const {arc,spans,pt,beam,bar}=enlingCurves()
 const ivory=0xe2dfcb,brass=0x9c8c66,light=0xecebdc,glass=0x3e585a,frame=0x455150
 const shadow=0x474d4a,iron=0x656e6f,sand=0xd6c4a8,stonework=0x878680,brown=0x6c493b
 const zenith=28.737
 disc(0,0,seat-.127,20.617,.144,0xd2c9b6,stone,60)
 ring(0,0,seat-.017,12.414,.241,.048,0x6d716c,stone,48)
 // 底层环廊背后仍然是实墙，留出南北入口。
 for(let s of duo){
  const a=s*H
  ring(0,0,seat-.039,17.997,1.893,base-seat+.141,0xa69885,stone,20,a-1.127,a+1.127)
  ring(0,0,base-.14,18.251,10.133,.339,0xc9c6b7,cornice,46,a-1.587,a+1.587)
  spans(a-1.088,a+1.088,16,(t,u,k,i)=>{
   at(16.958*sin(k),16.958*cos(k),k,()=>{
    const w=2.239
    B(0,0,seat+.299,w,.241,2.551,glass,curtain,.328+.037*(i%7))
    B(0,-.141,seat+.287,w+.023,.091,.167,iron)
    B(0,-.139,seat+2.144,w+.024,.118,.09,iron)
    B(w*.5,-.107,seat+.114,.138,.248,3.129,iron)
   })
  })
 }
 // 沿楼板的折线排布。横向透空栏杆上方补一细道扶手。
 for(let j=0;j<6;j++){
  const y=base+j*pitch,end=j===5
  ring(0,0,y-.119,18.064,9.017,.295,0xbab8a9,cornice,36)
  arc(.007,TAU+.007,48,13.239,13.827,y-.186,y+.337,light,ivory,0xb8b5ad,ivory)
  arc(.007,TAU+.007,48,13.221,13.525,y+.242,y+.496,light,ivory,sand,ivory)
  if(end)continue
  ring(0,0,y+.199,13.577,.177,1.071,0x667979,25,36)
  bar(0,TAU,36,13.431,y+1.255,.086,0x525b5c)
  ring(0,0,y+.088,16.617,.38,pitch-.023,shadow,curtain,36)
  spans(.282,TAU-.282,20,(a,b,t,i)=>{
   const r=14.69
   B(r*sin(t),r*cos(t),y-.155,.372,.158,.088,0xffefce,bulb,.623,t)
   if(j===0||i%2===0)B(16.27*sin(t),16.27*cos(t),y+.184,.177,.481,pitch-.306,0x858f89,stone,0,t)
  })
 }
 spans(0,TAU,18,(a,b,t,i)=>{
  const r=13.033,x=sin(t)*r,z=cos(t)*r
  B(x,z,seat,.638,.767,zenith-seat,ivory,stone,0,t)
  B(x,z,seat,.675,.796,1.423,0x6f675a,stone,0,t)
  B(x,z,seat+1.391,.702,.821,.084,brass,cornice,0,t)
  B(x,z,27.553,.809,.931,1.274,light,cornice,0,t)
 })
 // 通高深石材构架与二楼服务台对望。底部开口直通南门。
 for(let s of duo){
  B(s*3.137,12.236,seat,.934,1.097,zenith-seat,0x474849,stone)
  B(s*3.136,11.634,seat+.148,.774,.14,zenith-seat-.347,0x353a3b,stone)
 }
 for(let j=0;j<5;j++){
  const y=base+j*pitch
  B(0,12.319,y-.093,5.74,.913,.696,iron,cornice)
  B(0,12.05,y+.486,5.467,.367,1.313,j===0?0xc1c8c1:0x6d7978,25)
  B(0,11.88,y+1.745,5.493,.213,.122,frame)
 }
 B(0,11.647,8.208,4.406,.282,1.477,0x475257,stone)
 B(0,11.468,8.312,4.091,.163,1.216,0xbfcac2,pane,.664)
 B(0,11.645,10.41,4.712,.267,1.029,0x402b29)
 for(let s of duo)B(s*2.391,11.777,10.854,1.219,.241,.239,0x3c4041)
 for(let j=0;j<3;j++)B(0,11.497,10.638+j*.213,3.839-.247*j,.079,.097,0xb53030,bulb,.567)
 // 一圈窄玻璃顶从下方看见分格。小塔正下方是较暗的圆台和吊挂金属圆环。
 arc(0,TAU,48,.024,13.649,28.497,28.879,0xb7c0be,0x748381,0xd3e1db,0x7b8a8a)
 for(let r of [3.876,6.454,9.261,11.342,13.031])bar(0,TAU,48,r,28.431,.111,0x66706e)
 spans(0,TAU,32,(a,b,t,i)=>{
  beam(pt(a,3.641,28.354),pt(a,13.411,28.365),.097,iron)
  if(i%4===0)B(sin(a)*6.226,cos(a)*6.226,23.798,.077,.077,4.842,iron)
  B(12.16*sin(t),12.16*cos(t),28.23,.208,.223,.397,0xffefc9,bulb,.967,t)
 })
 arc(0,TAU,36,.02,3.883,25.48,28.751,0x5e6362,iron,shadow,shadow)
 for(let j=0;j<5;j++)ring(0,0,25.387+.431*j,3.801,.211,.085,0x848b87,cornice,28)
 ring(0,0,23.567,6.241,.288,.269,0x898c87,cornice,52)
 for(let s of duo)B(0,s*4.767,23.632,.143,2.931,.181,iron)
 for(let j=0;j<6;j++){
  const a=j*PI/6,r=2.123
  at(0,0,a,()=>{
   for(let i=0;i<12;i++){
    const h=i*TAU/12,k=(i+1)*TAU/12
    overheadBar(r*sin(h),0,23.701+r*cos(h),r*sin(k),0,23.701+r*cos(k),.061,0x777c79)
   }
  })
 }
 // 二楼的深色台基以窄扶手收边，通行从两侧穿过。
 for(let s of duo){
  B(3.176*s,-3.914,seat+.021,.181,6.803,.197,0x8b8b80,stone)
  B(3.176*s,-3.914,seat+.197,.114,6.671,.681,0x879993,25)
  B(3.176*s,-3.914,seat+.983,.117,6.787,.106,0x697774)
  for(let n=0;n<4;n++)B(3.177*s,-7.133+n*2.138,seat+.084,.085,.083,.979,iron)
 }
 // 二楼前台，中央低签字台与两翼棕色柜体。问询和检索终端分设。
 B(0,-8.187,seat+.017,7.264,1.771,1.096,0xaa9374,stone)
 B(0,-8.157,seat+1.079,7.487,1.956,.173,0xd1bb97,cornice)
 B(0,-9.123,seat+.434,1.149,.118,.428,0x78776a)
 for(let k of duo){
  B(2.224*k,-8.188,seat+1.164,3.01,1.667,.396,brown)
  B(2.224*k,-8.235,seat+1.512,3.176,1.951,.119,0x5d3d32)
  B(2.427*k,-7.466,seat+1.613,.869,.278,.454,0x4f5353)
  B(2.437*k,-7.623,seat+1.729,.652,.101,.234,0x658185,pane,.441)
  for(let j=0;j<3;j++){
   const z=-2.491+j*2.428
   B(k*10.237,z,seat+.003,1.028,1.421,1.067,0x736655,stone)
   B(k*10.162,z,seat+1.036,1.424,1.573,.168,sand,cornice)
   B(k*10.477,z,seat+1.167,.17,1.016,.768,0x3c4242)
   B(k*10.376,z,seat+1.224,.089,.898,.601,0x66878f,pane,.492)
   B(k*9.843,z,seat+1.18,.377,.882,.063,0x454748)
  }
 }
}
function lotusRoof(y){
 const aluminum=0xe3dfd3,coping=0x72736c
 // 内庭一圈白肋像折扇一样向天井收拢。顶层有方形小塔、检修道和排成扇面的冷凝机。
 ring(0,0,y-.244,22.163,.727,.516,coping,6,44)
 ring(0,0,y-.121,22.575,.201,.484,aluminum,6,44)
 ring(0,0,y-.113,16.553,.716,.716,aluminum,6,42)
 ring(0,0,y-5.94,16.286,.776,5.936,0x3c555b,curtain,42)
 disc(0,0,y-6.853,16.681,.948,0x536167,roof,27)
 for(let j=0;j<28;j++){
  const a=TAU*j/28
  at(0,0,a,()=>{
   B(0,15.941,y-4.691,.283,.319,4.547,aluminum,cornice)
   for(let k=0;k<8;k++){
    const u=k/8,z=5.219+k*1.317
    B(0,z,y-5.927,.312+u*.224,1.346,1.132+u*5.041,0xd9cfbd,cornice)
   }
   if(j%2===0)B(0,19.284,y+.027,.189,5.079,.136,0x888781)
  })
 }
 B(0,.812,y-6.116,7.154,7.361,9.848,0xd2ccbe,stone)
 B(0,.814,y+3.739,7.525,7.684,.251,aluminum,roof)
 B(0,.808,y+3.988,6.876,6.971,.08,0x8d8d84,roof)
 B(0,4.523,y+1.02,3.34,.115,.931,0x424f59,sash,.34)
 B(0,-2.934,y+1.684,3.872,.155,.697,0x39494c,sash,.462)
 B(0,-8.516,y-1.173,3.714,14.888,1.219,0xb5af9f,stone)
 for(let s of duo){
  B(s*.884,-2.967,y-.279,.773,.132,1.89,0x505e5e,curtain,.449)
  B(s*.566,-13.914,y+.072,.192,21.097,.218,0x888983,cornice)
  for(let h of [-1,1]){
   at(6.895*s,h*18.874,s*h*.294,()=>{
    B(0,0,y-.238,7.36,6.158,2.788,0xc9bda9,stone)
    B(0,0,y+2.542,7.523,6.411,.238,aluminum,roof)
    B(0,0,y+2.781,7.074,6.003,.075,0x69685f,roof)
    for(let k=-1;k<=1;k++){
     B(k*1.843,-.04,y+2.83,1.237,2.004,.696,k===1?0xa08373:0xb6bfbd,condenser)
     B(k*1.95,h*3.103,y+.469,1.093,.711,1.903,0xd5d6d0,condenser)
    }
   })
  }
  for(let j=-4;j<=4;j++){
   const angle=s*(H+j*.089)
   at(sin(angle)*19.271,cos(angle)*19.271,angle,()=>{
    B(0,0,y+.081,1.557,3.924,.291,coping,cornice)
    for(let z of duo)B(.026,z*.972,y+.369,1.357,1.572,1.157,0xa9b1af,condenser)
   })
  }
  for(let k of duo){
   const angle=s*(H+k*.657)
   at(sin(angle)*19.598,cos(angle)*19.598,angle,()=>{
    B(0,0,y+.016,4.097,2.827,.348,coping)
    for(let j of duo)B(j*1.013,.057,y+.361,1.712,2.347,1.879,0x8f6657,condenser)
   })
  }
 }
}


function lotusStairs(north,seat,base){
 const cream=0xe1d5bd,light=0xebe2cd,tread=0xb9a995,dark=0x505359
 const iron=0x73756e,metal=0xbbc9c4,glass=0x214149
 const z0=26.541,z1=north?41.441:38.362,w=north?28.284:18.825
 const stepN=24,run=(z1-z0)/stepN,rise=seat/stepN
 // 厚平台下面是内收的第一层。南端正对草坪的门口有挑出的小玻璃篷。
 B(0,22.858,.012,w+.259,7.367,seat-.012,tread,stone)
 B(0,23.087,seat-.196,w+.56,7.417,.213,cream,stone)
 // 南北两面中间为敞门，收进平台的玻璃框后是二楼共享大厅。
 const gate=north?4.945:6.717,open=north?2.637:3.489
 B(0,21.277,base-.214,15.71,2.014,.314,cream,stone)
 for(let s of duo){
  B(s*(gate+8.388)*.5,21.029,seat+.027,8.429-gate,2.354,base-seat-.041,0xc9c9bf,stone)
  B(s*8.214,21.443,.011,.819,4.296,base-.011,0xb4b6b1,stone)
  B(s*(gate+open)*.5,21.117,seat+.026,gate-open,.288,base-seat-.173,glass,curtain,.524)
  const n=north?2:3
  for(let j=0;j<=n;j++)B(s*(open+j*(gate-open)/n),21.307,seat+.043,.11,.218,base-seat-.179,metal,cornice)
  for(let y of [.183,1.323,2.882])B(s*(gate+open)*.5,21.345,seat+y,gate-open,.19,.112,metal,cornice)
  B(s*open,20.263,seat+.078,.116,1.676,3.064,glass,curtain,.703)
  B(s*open,19.465,seat+.066,.173,.12,3.099,metal,cornice)
  for(let y of [.103,1.314,2.989])B(s*open,20.248,seat+y,.161,1.681,.103,metal,cornice)
  for(let y of [1.058,1.889])B(s*(open-.149),19.746,seat+y,.27,.071,.078,light)
  B(s*(open-.251),19.75,seat+.976,.077,.081,1.043,0xb58c57)
 }
 B(0,21.214,base-.266,2*gate+.104,.494,.129,0x78868a,cornice)
 B(0,21.261,base-.283,2.401,.372,.088,0xfff3d6,bulb,.923)
 if(!north){
  B(0,22.714,base-.168,8.728,3.384,.146,0x92b6aa,roof)
  for(let i=-3;i<=3;i++){
   const x=i*1.396
   B(x,22.737,base-.258,.129,3.568,.173,0xd6d3bd,cornice)
   if(i%2===0)overheadBar(x,21.232,base+.267,x,24.144,base-.068,.072,metal)
  }
  B(0,24.434,base-.24,8.847,.111,.153,0xbfcacc,cornice)
  for(let s of duo){
   B(s*4.91,21.521,seat+2.635,2.441,.197,.426,0x303c39,cornice)
   B(s*6.857,24.31,seat+.036,.562,.531,.617,0x4c4643)
   B(s*6.857,24.31,seat+.663,.173,.144,.397,0x6e603b)
   B(s*6.857,24.31,seat+.977,1.291,.973,.282,0x7b9b3d,pine)
   B(s*6.857,24.31,seat+1.17,.774,.673,.206,0xa1af48,pine)
  }
 }else{
  B(5.864,22.251,base-.833,.979,.11,.596,0x203f58)
  lettering(5.866,22.319,base-.523,'503',.796,.275,cream)
 }
 // 北、南踏步的坡度和宽度不同。四级花台及石刻馆名只出现在朝北门的一面。
 for(let i=0;i<stepN;i++){
  const z=z0+(i+.5)*run,y=seat-i*rise
  B(0,z,0,w,run+.006,y,i%6===0?0xc5b79f:tread,stone)
  B(0,z+run*.5,y-.068,w+.034,.051,.074,cream,cornice)
 }
 for(let j=north?0:1;j<(north?4:3);j++){
  const dz=run*6,z=z0+(j+.5)*dz,y=seat-6*j*rise,h=6*rise
  const bed=north?7.217:6.371
  B(0,z,y-h+.044,bed,dz-.042,h+.081,0xb1a18a,stone)
  B(0,z+.173,y+.081,bed-.401,dz-.537,.714,j%2?0x7fa635:0x5d8124,pine)
  for(let u=-2;u<=2;u++)B((bed-.45)/5*u,z+.123,y+.706,(bed-.538)/5,dz-.761,.243+.075*cos(j+u),j%2?0xb6c836:0x9dbd37,pine)
  if(north){
   for(let i=0;i<11;i++){
    const c=(i-5)*.55,dy=.078+.057*sin(i*5.17+j)
    B(c,z+.536,y+.843,.531,.817,dy+.107,i%3?0x87a34d:0x6f9142,pine)
    B(c,z+dz*.5-.147,y+.511+dy,.533,.226,.263,(i+j)%3?0x75984a:0x6a9044,pine)
   }
  }
  for(let s of duo)B(s*(bed*.5-.047),z,y-h+.052,.293,dz-.014,h+.373,light,stone)
 }
 for(let s of duo){
  const x=s*(w*.5+.346)
  // 实拍中扶墙有三段斜边，落脚处和中间平台的压顶水平收齐。
  for(let j=0;j<3;j++){
   const z=z0+j*8*run,y=seat-j*8*rise
   for(let k=0;k<8;k++){
    const h=y+.693-(k>5?6:k)*rise*1.327
    B(x,z+(k+.5)*run,0,.683,run+.009,h,cream,stone)
   }
   overheadBar(x,z,y+.831,x,z+6*run,y+.831-8*rise,.719,light)
   B(x,z+7*run,y-8*rise+.467,.719,2*run+.021,.719,light,stone)
   overheadBar(x,z,y+1.248,x,z+6*run,y+1.248-8*rise,.099,iron)
   B(x,z+7*run,y-8*rise+1.199,.104,2*run+.059,.103,iron)
   for(let t of [0,3,6])B(x,z+run*t,y+1.027-t*8*rise/6,.089,.093,.213,iron)
  }
  B(x,z0-1.25,seat-.193,.717,2.593,1.394,cream,stone)
  if(north){
   // 两侧窄坡道与不锈钢栏杆，坡顶接回沿楼弧形平台。
   const out=x+s*1.912
   for(let j=0;j<24;j++)B(out,z0+(j+.5)*run,.012,3.294,run+.011,seat-j*rise,0xc9bda7,stone)
   for(let h of [.396,.733,1.098])overheadBar(out+s*1.512,z0,seat+h,out+s*1.512,z1,h,.074,iron)
   for(let j=0;j<=8;j++)B(out+s*1.512,z0+j*run*3,seat-j*rise*3+.028,.097,.101,1.109,iron)
  }
 }
 if(north){
  for(let s of duo)B(s*1.85,z1-.274,.029,.338,.511,.296,dark)
  B(0,z1-.049,.234,7.481,.809,.122,0x383a38,stone)
  B(0,z1-.16,.252,7.384,.701,1.658,0x505259,stone)
  B(0,z1-.179,1.885,7.273,.694,.081,0x818079,stone)
  for(let s of duo)B(s*3.663,z1+.02,.294,.168,.417,1.585,0x4f5253)
  B(0,z1+.214,.281,7.315,.062,1.59,0x55555a)
  lettering(0,z1+.281,1.087,'炳麟图书馆',5.848,1.112,0xf2d5a6,false,false,true)
  for(let j=-2;j<=2;j++){
   B(j*1.097,z1+.712,.013,.423,.399,.221,0x313437)
   B(j*1.097,z1+.658,.187,.462,.378,.154,0x393c3e)
   B(j*1.097,z1+.782,.288,.379,.249,.101,0xfce6c3,bulb,.672)
  }
 }
 // 沿两侧附楼的下沉通道收在楼体下面，南面临近自行车位。
 for(let s of duo){
  B(s*10.344,20.668,.019,4.047,5.684,base-.297,0xb8b7ae,stone)
  if(!north)B(s*10.316,23.578,5.824,2.018,.149,.824,0x435050,sash,.14)
  if(!north){
   B(s*11.456,23.619,2.616,.603,.156,.588,0x4b6253,cornice)
   B(s*11.456,23.615,3.147,.423,.176,.146,0xffedcf,bulb,.638)
  }
 }
}

function bingPlazas(){
 const saved=seed
 // 浅灰方格铺装沿前院通向北侧校门，两端弯向医学院和生化楼。
 rect(0,-245.422,102.311,21.747,'#ccc7b9',0,.41)
 rect(0,-264.71,30.162,28.127,'#d6d1c5',0,.43)
 rect(0,-164.879,56.345,12.917,'#cfc5b4',0,.986)
 for(let j=-8;j<=8;j++){
  let x=j*6.274
  rect(x,-245.419,.085,21.611,'#b2ad9f')
  if(abs(j)<3)rect(x,-264.675,.088,27.801,'#b7b4ab')
 }
 for(let z of [-240.983,-246.586,-252.208])rect(0,z,101.992,.095,'#a29e91')
 for(let z of [-256.591,-263.081,-269.571,-276.061])rect(0,z,29.897,.108,'#afa99d')
 for(let s of duo){
  for(let x of [20.061,28.286,36.511,44.736])for(let z of [-249.286,-239.988]){
   if(x<25&&z>-243)continue
   rect(s*x,z,.84,5.116,'#9c9a91')
  }
  // 北面草坡在环形通道边收边，东侧草坪上有四个浅色方盖。
  const x0=s*29.984
  rect(x0,-234.981,22.391,8.973,'#80954e',0,.682)
  for(let k=0;k<3;k++){
   const v=k*.967
   B(x0,-234.924+.277*k,.013+k*.241,22.174-v,8.803-v,.251,0x8ca64d,pine)
  }
  B(x0,-239.523,.012,22.748,.388,.303,0xb1a997,stone)
  B(x0,-239.499,.309,22.748,.448,.116,0xccc4b6,cornice)
  for(let u of duo)B(s*(29.986+u*11.069),-234.937,.007,.292,8.816,.348,0x948b79,stone)
  for(let j=0;j<2;j++)B(s*(23.571+j*4.152),-236.284,.735,3.696,1.318,.342,s>0?0x657f3a:0x6b4438,pine)
  if(s>0)for(let u of duo)for(let v of duo){
   B(35.023+u*1.166,-234.648+v*1.18,.754,1.793,1.814,.221,0x9f9d8f,stone)
   B(35.023+u*1.166,-234.646+v*1.181,.981,1.691,1.701,.128,0xc4cbbe,cornice)
  }
  const path=oval(0,-200,31.632,31.634,25,s>0?.672:-2.352,s>0?2.352:-.672)
  track(path,8.229,'#87826f')
  track(path,7.273,'#9b9c8c')
  for(let i=1;i<path.length;i++){
   const f=(p,r)=>[p[0]*r,-200+(p[1]+200)*r]
   stroke(...f(path[i-1],.876),...f(path[i],.876),.039,.293,.248,0xbab7a8,stone,.052)
   if(i>5&&i<23)stroke(...f(path[i-1],1.132),...f(path[i],1.132),.014,1.211,.621,i%2?0x65853c:0x6c8b49,pine,.112)
  }
  // 北墙临广场，馆侧有一段横穿弧形步道的浅色条石，两翼之间留出沿草坡向北的路。
  rect(s*44.457,-197.454,20.451,11.204,'#cac7b7',0,.192)
  for(let u of [36.475,41.434,46.393,51.352])rect(s*u,-197.455,.089,11.119,'#b0ae9f')
  for(let u of [41.438,49.093])rect(s*u,-197.527,1.295,7.476,'#a7a598')
  track([[s*44.487,-203.066],[s*44.487,-216.112],[s*42.413,-225.329],[s*42.419,-232.119]],2.28,'#bfbba9')
  rect(s*23.992,-161.703,22.203,5.631,'#c3c1ad',0,.304)
  rect(s*19.226,-160.073,4.282,2.156,'#aaa598',0,.157)
  for(let i=0;i<6;i++){
   const x=s*(17.724+.605*i),z=-160.231-.197*(i%2)
   parkedCycle(x,z,H+s*(.073*cos(i*3.524)-.041),[0x354a51,0x3b7371,0x6c757e,0x444649,0x874d3e,0x89a2a9][i],i===4)
  }
  for(let k=0;k<=6;k++)B(s*(17.421+k*.605),-160.144,.008,.067,2.044,.014,0xeee9dd,6)
  // p19 的路口有瘦长的黑灯柱，两个出入口之间留出横穿的路。
  for(let x of [21.514,46.573]){
   B(s*x,-237.381,.021,.243,.327,4.338,0x394145)
   B(s*x,-237.379,4.313,.23,.302,.882,0xffe9bd,bulb,.738)
   B(s*x,-237.374,5.191,.343,.408,.189,0x384145)
  }
 }
 seed=saved
}


// 北陆缘和医学楼航拍中的树下铺地，圆厅东面弧窗外有浅色栏杆、停放的自行车和树池。
// 仅补既有行人道与建筑之间的铺装，不改主路或路网节点。
function medicalAprons(){
 const saved=seed,slab='#c6bfad',joint='#a29f93'
 rect(124.451,-235.248,17.166,12.471,slab,0,.609)
 rect(134.073,-235.457,5.786,4.052,'#c3bdaf')
 reserve(125.984,-235.427,20.335,13.612)
 dushuMedSteps()
 rect(105.427,-229.995,7.173,5.872,slab,0,.222)
 rect(105.415,-251.736,7.041,7.284,slab,0,.251)
 reserve(108.721,-299.768,24.122,13.377)
 rect(65.231,-261.562,3.646,13.456,slab,0,.314)
 rect(65.274,-220.893,3.551,11.784,slab,0,.207)
 rect(65.113,-197.922,3.499,9.324,slab,0,.334)
 rect(97.325,-186.645,50.311,4.859,slab,0,.31)
 rect(114.977,-183.741,7.037,8.901,'#cbc5b4',0,.352)
 for(let x of [111.82,113.925,116.03,118.135])rect(x,-183.574,.068,8.233,joint)
 for(let x of [82.784,103.526]){
  rect(x,-187.354,7.385,2.511,'#8da055',0,.335)
  B(x,-187.343,.036,7.512,2.579,.189,0xaaa797,stone)
  B(x,-187.351,.22,7.233,2.263,.123,0x8a9c56,pine)
  for(let j=-2;j<=2;j++)B(x+1.347*j,-187.428,.33,1.364,1.678,.571+.129*sin(x*j),j%2?0x587440:0x608240,pine)
 }
 seed=saved
}

// 共青广场。图书馆南面的旗台在草坪上，靠枫香路，和中间的圆铺地有一段距离。
// 远景看不清圆心文字，保留双圈和浅色的放射状拼砖。
// 校方航拍 102 至 104 秒可见中央圆铺地、旗台以及南端的小弧坪。
// 中央纹样只画可分辨的双圈，孔位和南侧低矮花带按航拍透视估排。
function bingGreenStone(){
 const {spans,arc}=enlingCurves()
 const slab=0xede7d7,border=0xaaa28f,joint=0xada593,bronze=0x95816c
 at(0,-112,0,()=>{
  disc(0,0,.007,4.085,.066,slab,stone,28)
  for(let [u,v,c,h] of [[.018,1.929,0xe8dfcc,.086],[1.935,2.138,bronze,.102],[2.142,2.747,0xd5c4a6,.093],[2.751,2.926,bronze,.098],[2.931,3.989,slab,.085],[3.996,4.119,border,.079]]){
   arc(0,TAU,48,u,v,.016,h,c,c,border,c,stone)
  }
  for(let j=0;j<24;j++){
   let t=TAU*j/24
   B(3.462*sin(t),3.462*cos(t),.063,.037,1.083,.033,joint,stone,0,t)
   if(j%2)continue
   B(2.423*sin(t),2.423*cos(t),.081,.123,.478,.029,bronze,stone,0,t)
  }
  for(let s of duo){
   // 沿东西方向铺成长条浅石板，接缝落在两道细窄的收边里。
   for(let j=0;j<22;j++){
    const u=s*(4.811+j*1.511)
    B(u,0,.005,1.493,2.728,.055,j%3?0xe6decd:0xded6c3,stone)
    for(let k of duo)B(u,1.437*k,.011,1.502,.138,.054,0xc0b7a2,stone)
   }
  }
 })
 // 旗台下收成两层石阶，短柱之间拉两道白钢索。人行从侧方登台。
 for(let s of duo){
  B(s*3.535,-138.315,.072,.352,2.764,.152,0xaca493,stone)
  B(2.451*s,-137.068,.417,1.472,.048,.061,0x99a3a3)
  for(let j=0;j<3;j++)B((1.9+j*.487)*s,-137.067,.285,.061,.071,.329,0xaab1ae)
  B(s*1.183,-139.015,.271,.474,.332,.156,0x6e7874)
  B(s*1.183,-139.018,.413,.344,.251,.074,0xffdf9f,bulb,.821)
 }
 for(let i=0;i<3;i++)B(0,-137.913,.516+i*.147,.837-i*.117,.813-i*.118,.168,i===2?0xb4bbba:0xaaa99f,stone)
 // 半圆铺地在主路北侧，窄花带与路之间的地面保持通行。
 at(-.044,-57.866,0,()=>{
  arc(H+.029,3*H-.029,36,.036,7.714,.012,.092,0xdbd5c5,0xe9e6d7,0xb4ae9d)
  arc(H+.066,3*H-.066,36,6.371,6.632,.079,.117,0xb3aa9a,0xb8b0a1)
  for(let j=0;j<15;j++){
   const t=H+.195+j*.194
   B(4.018*sin(t),4.018*cos(t),.077,.047,4.57,.032,0xcac4b5,stone,0,t)
  }
  B(0,-8.959,.019,10.173,.851,.159,0x887e69,stone)
  B(0,-8.965,.159,9.975,.717,.301,0x58733b,pine)
  for(let j=-9;j<=9;j++){
   const y=.427+.047*sin(3.43*j)
   B(j*.523,-8.957,y-.208,.493,.694,.292,j%3?0x698744:0x768b53,pine)
   B(j*.523,-8.976,y+.061,.328,.391,.121,j%3?0xbec08c:0xd1c6a4,cornice)
  }
 })
}
function bingGreen(){
 const old=seed
 rect(0,-103.692,74.832,89.383,'#98b658',0,1.281)
 for(let i=-6;i<=6;i++){
  rect(i*5.622,-103.619,5.614,89.267,i%2?'#a1ba5c':'#9cb656')
 }
 // 航拍中的浅色修剪带沿东西方向分段，树下草色稍深。
 for(let j=0;j<21;j++){
  const z=-145.491+j*4.139
  for(let s of duo){
   rect(17.763*s,z,35.418,3.896,j%2?'#8ba14827':'#cad47224')
   rect(s*35.042,z,3.174+.677*sin(j*2.39),4.165,'#51693833',0,.275)
  }
 }
 track([[-40.72,-112],[40.72,-112]],3.341,'#d4cdb8',null,true)
 track([[-40.72,-112],[40.72,-112]],2.85,'#eee7d7',null,true)
 for(let i=-14;i<=14;i++)rect(i*2.859,-112,.062,2.771,'#b8b1a2')
 for(let [r,c] of [[4.176,'#b8b09d'],[4.095,'#efeada'],[2.964,'#807769'],[2.687,'#d4c6ae'],[2.122,'#8f816f'],[1.897,'#eee8d5']]){
  fill(oval(0,-112,r,r,40),c)
 }
 for(let i=0;i<12;i++){
  const a=i*TAU/12
  rect(2.427*sin(a),-112+2.427*cos(a),.213,.533,'#8d8371',a)
  rect(3.479*sin(a),-112+3.479*cos(a),.057,.967,'#c2b6a3',a)
 }
 track([[-37.714,-143.611],[37.714,-143.611]],2.713,'#aba08c',null,true)
 track([[-37.714,-143.611],[37.714,-143.611]],2.229,'#c4b9a5',null,true)
 rect(0,-139.681,8.965,6.116,'#b4aa98',0,.165)
 for(let k=0;k<6;k++)rect(0,-142.257+k*1.017,8.591,.989,k%2?'#dcd2c1':'#d8d0be')
 own('dGreen',()=>{
  bingGreenStone()
  B(0,-138.271,.008,7.483,3.023,.136,0xbeb5a4,stone)
 B(0,-138.018,.145,6.811,2.511,.143,0xe1d8c7,stone)
 B(0,-137.912,.288,1.011,.977,.263,0x9a9d95,stone)
 })
 // 旗杆和绳索跟随原先的场景层，地名锚点仍落在草坪中央。
 pole(0,-137.912,.537,16.648,.427)
 for(let s of duo){
  B(s*.251,-137.953,.435,.072,.094,15.387,0xc1c6c2)
  B(s*.211,-137.914,15.775,.135,.104,.197,0xd5d8d1)
 }
 for(let s of duo)for(let x of [1.709,3.214]){
  B(x*s,-137.056,.183,.131,.132,.536,0xb4b9ad,6)
  B(x*s,-137.056,.716,.219,.215,.144,0xcccfc7,6)
 }
 for(let s of duo)B(s*2.472,-137.056,.599,1.511,.073,.065,0xadada1,6)
 // 一期北门方向的方形树池，沿着馆名石牌前的深灰色铺地折向两侧。
 for(let s of duo){
  reserve(s*26.796,-254.497,27.091,8.316)
  rect(s*27.451,-255.484,24.895,1.721,'#948675',0,.137)
  B(s*27.451,-255.484,.016,24.192,1.486,.517,0x703c3e,pine)
  for(let k=0;k<3;k++){
   const x=s*(16.812+9.274*k),z=-252.422
   B(x,z,.006,3.414,3.325,.389,0x757970,stone)
   B(x,z,.392,3.532,3.409,.119,0x93958a,6)
   B(x,z,.511,2.948,2.842,.174,0x61803f,pine)
   tree(x,z,8.59+.658*sin(3.727*k),.321+.099*k,{trunk:.469,crown:.622})
   B(x,z,.593,.438,.442,1.111,0xe8e3d9,6)
   soft(x,z,3.853,3.799)
  }
 }
 seed=old
}


// 公教区钟塔。校方航拍 99.15、104.1、105.6 秒分别朝南北两面，能看清挑檐下的透空支架。
// 南北面有钟，西侧是凸出的玻璃井，东面窄窗退在砖墙之间。塔的南缘紧挨 301 西端。
function teachingClock(){
 const dark=0x535052,brickline=0xd0d2c8,trim=0xeeede2,steel=0x596365,light=0xa3a9a6
 const west=-3.532,east=5.391,mid=(east+west)*.5,w=east-west,depth=7.358,edge=depth*.5
 const paneCol=0x728989,roofY=38.186
 cover(0,0,11.014,depth+.343)
 B(mid,0,0,w+.076,depth+.071,.462,0x505050,stone)
 B(mid,0,.457,w,depth,roofY-.45,dark,fired)
 B(mid,0,roofY,w+.171,depth+.149,.147,0x535756,roof)
 const stripes=[.68,5.125,9.57,14.015,18.46,22.905,27.35,33.747,38.083]
 for(let s of duo){
  at(mid,s*edge,s<0?PI:0,()=>{
   for(let y of stripes)for(let off of (y<28?[0,.473]:[0]))B(0,.031,y+off,w+.07,.115,.116,brickline,6)
   for(let y of [7.233,16.124,25.018])B(0,.062,y,4.452,.143,.486,trim,6)
   for(let k of [-1,0,1])B(1.983*k,.047,34.556,.625,.129,3.546,trim,6)
   handClock(0,.149,30.774,1.758,0xe1bd68,0x292323)
   // 金色面盘上的双刻度和内侧小六边形，指针仍由场景时间驱动。
   for(let i=0;i<12;i++){
    const a=TAU*i/12,sx=sin(a),sy=cos(a)
    for(let u of duo)overheadBar(1.216*sx+.051*u*sy,.498,30.774+1.216*sy-.051*u*sx,1.58*sx+.066*u*sy,.498,30.774+1.58*sy-.066*u*sx,.052,0x4a3b34)
    if(i%2===0)overheadBar(.882*sx,.476,30.774+.882*sy,.882*sin(a+PI/3),.476,30.774+.882*cos(a+PI/3),.058,0xead197)
   }
  })
 }
 // 西侧玻璃转到两角，井架上部延伸至金属百叶。
 const gx=-4.451
 B(gx,0,.011,2.021,depth-.481,.479,0x47484a,stone)
 B(gx+.14,0,.473,1.721,depth-.696,37.621,0x445052,6)
 B(-5.229,0,.402,.277,depth-.466,37.78,paneCol,curtain,.382)
 for(let s of duo)B(gx,s*(edge-.202),.45,1.865,.162,37.673,paneCol,curtain,.346)
 for(let k=-2;k<=2;k++)B(-5.402,k*1.737,.376,.135,.147,37.837,steel,6)
 for(let y=1.027,j=0;y<37.98;y+=1.116,j++)B(gx-.059,0,y,1.974,depth-.117,j%4===0?.168:.084,j%4===0?light:steel,6)
 at(east,0,H,()=>{
  B(0,.081,.214,2.537,.178,37.811,0x536368,curtain,.31)
  for(let s of duo){
   B(s*1.258,.174,.19,.125,.131,38.012,steel,6)
   for(let y of stripes)for(let off of y<28?[0,.473]:[0])B(s*2.485,.052,y+off,2.464,.114,.113,brickline,6)
  }
  for(let j=0;j<19;j++)B(0,.188,1.018+1.998*j,2.558,.127,.119,light,6)
  B(0,.25,0,2.921,.711,.162,0xc5bdab,stone)
  B(0,.274,.149,.091,.141,2.881,light,6)
  B(0,.323,3.087,3.222,.877,.205,brickline,6)
 })
 // 井顶是透空百叶架。两组斜撑透过横杆能看见天空。
 const cage=-3.391
 B(cage,0,38.15,4.311,7.119,.232,0x384243,6)
 for(let s of duo){
  for(let i=-1;i<=1;i++)B(cage+2.062*i,s*3.503,38.25,.136,.119,9.48,steel,6)
  for(let i=-1;i<=1;i++)B(cage+s*2.079,1.76*i,38.248,.149,.134,9.465,steel,6)
  for(let t of duo)overheadBar(cage+s*2.02,-3.416,42.997+t*4.519,cage+s*2.02,3.416,42.997-t*4.519,.129,steel)
  for(let j=0;j<=16;j++){
   const y=38.61+j*.541
   B(cage,3.528*s,y,4.266,.141,.135,0x505956,6)
   B(cage+2.117*s,0,y,.131,6.969,.126,0x495256,6)
  }
 }
 B(cage,0,47.672,4.417,7.289,.205,light,roof)
 for(let s of duo)for(let x of [1.53,4.732])B(x,2.756*s,38.323,.213,.216,4.683,trim,6)
 // 薄挑檐的上面平，弧线在下缘。
 for(let j=0;j<12;j++){
  const x=-3.762+(j+.5)*.834,q=(j+.5)/6-1,h=1.096-.982*q*q
  B(x,0,42.992,.837,8.209,.137,0xc7cecb,roof)
  for(let s of duo)B(x,4.046*s,43.010-h,.826,.137,h,0xb7c0bf,6)
 }
 B(4.811,-2.65,43.008,.091,.098,6.31,trim,6)
 B(4.807,-2.646,49.301,.062,.068,1.11,trim,6)
}

// 301 与 302 之间的两层露天连廊。航拍 66 秒和《下课铃声响起之后》可见细柱、白栏和净空。
// 栏杆按体素间距分段。通道地面沿东西方向连续，踏步只在树池两端。
function teachingCrossings(){
 const saved=seed
 const lo=-107.122,hi=-90.754,span=hi-lo,mid=(hi+lo)/2
 const steel=0x777f7c,gray=0xc6c5bb,edge=0xe1dfd3
 rect(99.299,-98.883,67.167,16.421,'#bdb4a2',0,.161)
 rect(98.971,-101.937,67.781,4.519,'#d5cdbb',0,.183)
 rect(124.221,-98.931,23.612,16.044,'#cdc6b5',0,.334)
 rect(70.946,-102.181,13.341,5.629,'#c9c2b2',0,.228)
 for(let x of [76.996,109.713]){
  for(let j of [1,2]){
   const y=j*4.022
   B(x,mid,y-.304,2.323,span,.304,0x89897d,6)
   B(x,mid,y-.041,2.397,span+.014,.099,0xbcb7a7,stone)
   for(let u of duo){
    const side=x+u*1.13
    B(side,mid,y-.317,.201,span,.277,gray,6)
    for(let k=0;k<4;k++)B(side,mid,y+.253+k*.294,.061,span,k===3?.088:.049,k===3?edge:0xb5b8af,6)
    for(let k=0;k<9;k++)B(side,lo+.214+k*(span-.428)/8,y+.049,.069,.081,1.102,gray,6)
   }
   for(let z of [lo,hi])B(x,z,y+.025,2.121,.587,2.983,0x486474,curtain,.317+j*.174)
  }
  for(let z of [-99.112,-93.685])for(let s of duo){
   const u=x+s*1.075
   B(u,z,.013,.253,.233,7.746,steel,6)
   B(u,z,.003,.348,.347,.397,0x939184,stone)
   for(let y of [3.507,7.533])B(u,z,y,.281,.687,.251,0xa9aaa4,6)
  }
  for(let j=0;j<=5;j++)rect(x,lo+.413+j*2.912,4.578,.063,'#aca595')
 }
 // 向东望去，前后两处栏廊间的树池边缘低于上层步道。
 for(let [x,z,width] of [[81.524,-94.604,5.278],[98.741,-95.467,12.723],[118.133,-95.116,5.612]]){
  rect(x,z,width+.38,3.694,'#948d7e',0,.303)
  B(x,z,.012,width,3.403,.512,0xaab7b3,stone)
  B(x,z,.516,width+.068,3.481,.132,gray,6)
  B(x,z,.639,width-.548,2.922,.095,0x88854f,pine)
  const n=round(width/1.176)
  for(let i=0;i<n;i++){
   const h=.459+.169*cos(i*2.41+x)
   B(x+(i-(n-1)*.5)*(width-.694)/n,z+.188*sin(3.413*i),.719,(width-.658)/n+.084,2.425,h,i%3===0?0x678546:0x758f4a,pine)
  }
  for(let side of duo)for(let j=0;j<3;j++)B(x+(width/2+.281+j*.451)*side,z,.009,.492,3.421,.489-.157*j,0xaba796,stone)
 }
 for(let x of [74.659,111.927]){
  const rowZ=x<90?-100.414:-96.441
  rect(x,rowZ+.716,2.687,2.291,'#a6a090',0,.119)
  for(let j=0;j<3;j++)parkedCycle(x+.123*cos(j),rowZ+.716*j,.064*j,[0x405b63,0x574d4e,0x557781][j],j===2)
 }
 // 公教楼 301/302 连廊柱脚与中庭树池踏步转角黄黑警示柱（p1_36:03）。
 const safetyPost=(px,pz)=>{
  B(px,pz,.008,.18,.18,.08,0x8a8b84,stone)
  B(px,pz,.088,.11,.11,.68,0xe6bc49,6)
  for(const y of [.26,.54])B(px,pz,y,.125,.125,.12,0x2d3135,6)
  B(px,pz,.768,.13,.13,.06,0x2d3135,6)
 }
 for(const x of [76.996,109.713])for(const s of duo)for(const z of [-105.6,-92.2])safetyPost(x+s*1.35,z)
 for(const px of [92.0,105.5])for(const s of duo)safetyPost(px,-95.467+s*1.85)
 seed=saved
}

function dsh(){
 begin(1,{cx:0,cz:0,radius:560,texSize:820,area:'一期',scale:1.54})
 island([[-399,-318],[-17,-334],[338,-334],[374,-276],[382,-73],[392,10],[394,261],[323,292],[162,300],[-141,337],[-324,358],[-353,328],[-386,118]])
 // Wenjing Road divides the two phases
 let main=x=>42-.179*x
 let strip=(x,u,delta=0,w=8,type=1)=>road([[x,main(x)+delta],[u,main(u)+delta]],w,type)
 let rowed=(x,u,del,h=11)=>row(x,main(x)+del,u,main(u)+del,9.8,h,[.16,.39,.53,.71,.89],{strict:true})
 // 足球场北段窄水渠在道路西侧，东门前被硬质广场打断，南段回到琴房河网。
 river([[-237.194,-89.801],[-234.535,-84.241],[-232.3,-78]],7.913,true)
 river([[-232.3,-78],[-232.3,-43],[-234.611,1.42],[-232.4,38.49],[-226.282,58.84]],8.31,true)
 yard(0,-271,136,65);yard(0,-200,103,88);yard(0,-18,139,71)
 yard(195,92,86,121);yard(-162,164,77,65)
 yard(0,-319,94,30)
 rect(0,-107,90,99,'#90bd52')
 for(let j=0;j<8;j++)rect(0,-148+12*j,88,6,'#a4ca62')
 // 文景路的分隔带在车行道中线，步行导航沿其南侧绕行。
 road([[-375,main(-375)],[378,main(378)]],17,2,{
  walkPath:[[-375,0],[-184,0],[-176,3.92],[-125,3.92],[-118,0],[378,0]].map(([x,d])=>[x,main(x)+d])
 })
 // 03:43 蓝白路灯、石墩与铁笼处，深沥青转为浅色板路。保持原道路中心和交叉口。
 road([[-348,main(-348)-20],[-102.185,main(-102.185)-20]],6,1,{surface:'concrete',flatEnd:true})
 // 音乐学院外路沿着 601 南缘西弯，路口实拍与 OSM 73510535 一致。
 const bend=dushuMusicElbow()
 const elbow=bend.pts[bend.pts.length-1]
 road([[-102.185,main(-102.185)-20],elbow],6,1,{surface:'asphalt',flatStart:true})
 road([[-60,-41.183],...bend.pts],6.356,1,{surface:'asphalt',noCenter:true})
 strip(41,204,-21,6.42);strip(-323,-5,20,7.5);strip(119,362,20,7.5)
 // north
 // 球场北侧路沿向外让出双坡棚的位置，两头仍和原来的校内横路相接。
 const sportNorth=-318.25
 road([[-363,-307],[83,-307],[129,sportNorth],[212,sportNorth],[253,-307],[340,-307],[348,-305.34]],10.7,1,{
  edgeGap:(x,z,side)=>side>0&&x>65.33&&x<136.873
 })
 ver(-363,-307,main(-363),9.4,1);ver(348,-305.34,main(348),9.2,1)
 for(let x of [-293,-216,-159,-60,60,204,280])ver(x,x===-159?-154:x===204?sportNorth:-307,x===-293?-154:x===-159?main(x)-20:x===-60?-41.183:main(x),x===60||x===-60?9:6.41,1,x===280?{walkLane:.828,edgeGap:(x,z)=>z>-167.944&&z< -145.921}:{})
 road([[139,sportNorth],[139,-185],[145.635,-178.365],[145.635,-129.18],[139,-122.545],[139,main(139)]],5.8,1);road([[348,-154],[355.376,-154],[359.162,-153.693],[366.306,-153.693],[373.3,-154]],3.53)
 // 北门校名石位于中轴，行人与车辆在两侧分流，步行线沿西面通道进校。
 // 入校要绕过校名墙。门房与校名字墙之间分别是出、入车道，不让人行砖路穿过石墙。
 for(let s of duo)road([[s*17.884,-322.836],[s*17.884,-307]],12.224,1,{
  flatStart:true,noCenter:true,walkPath:[[0,-329],[0,-324.4],[s*14.946,-324.473],[s*14.946,-321.61],[s*14.957,-313.89],[s*14.831,-310.062],[0,-307]]})
 ver(0,-307,-245,9,0,{flatStart:true})
 road([[-293,-245.4],[-216,-255],[-60,-255],[-36,-245],[204,-245]],6.31,1)
 road([[-191.26,-255],[-191.26,-212.4],[-185.81,-201.51],[-185.81,-154]],3.71)
 hor(-242.6,-363,-293,4.221)
 hor(-206.14,-310.35,-293,3.1)
 hor(-154,-363,-43,8.39,1);hor(-154,43,121.766,8.39,1,{flatEnd:true})
 hor(-154,121.766,145.635,8.39,0,{flatStart:true,noCenter:true})
 for(const s of duo)road([[-43,-154],[-38,-154+1.951*s],[38,-154+1.951*s],[43,-154]],3.652,1)
 ver(0,-155.951,-152.049,4.14,1)
 roadStripe([[139,-310.556],[139,-187.491]],.156,0xe4b54e,[3.548,5.123])
 yellowGrid(139,-245.025,5.084,6.073,0)
 hor(-213.858,139,204,5,1);hor(-182,204,348,6.32,1);hor(-127,203,348,7.16,1);hor(-77,204,348,4.3,1)
 hor(-54,-363,-60,5.44,1);hor(-51,60,139,5.87,1);ver(-247,-54,main(-247)-20,4.5,1)
 // 保留原步行线，球场东侧有白色纵列车位，门前是铺砖的人行面。
 road([[-252.28,-154],[-252.28,-111.042],[-251.11,-100.331],[-251.11,-54]],8.477,1,
  {noCenter:true,walkPath:[[-255.176,-154],[-255.176,-54]]})
 road([[-251.566,-104.211],[-236.108,-104.211]],6.107,1,{noCenter:true})
 reserve(-240.68,-104.542,13.944,11.897)
 for(let s of duo)ver(44*s,-154,-55,4.42)
 hor(-112,-60,60,3.8);hor(-55,-60,60,5.1,1)
 // 二期南侧的折线沿校界转弯。各纵路止于路心交点，外侧留出完整的人行道。
 const south=x=>261-(x-119)/27
 for(let [x,z] of [[-323,338],[-218,252],[-117,326.23],[-5,282],[119,261],[238,south(238)],[310,south(310)],[362,252]]){
  if(x===238){
   // 体育馆和球场之间的砖道。北端接公体楼，南端在七八食堂对面接上校园主路。
   ver(x,main(x)+20,25.188,6.8,1,{flatEnd:true})
   ver(x,25.188,149,4.626,-1,{surface:'brick',flatStart:true,flatEnd:true})
   ver(x,149,z,6.8,1)
  }else if(x===310)ver(x,main(x)+20,z,6.8,1,{walkLane:.314,noCenter:true})
  else ver(x,main(x),z,x===-117||x===119?9.4:6.8,1)
 }
 road([[-323,338],[-117,326.23],[-5,282],[119,261],[362,252]],7.9,1)
 road([[-323,226],[-117,220],[-5,209],[119,198],[199,198.53],[238,198.19],[310,198.47],[362,198.76]],6.233,1)
 hor(145,-323,-218,4);hor(155,-117,-5,5.67,1);road([[-5,155],[12.51,155],[19.377,147.86],[19.377,132.63],[27.67,124.144],[119,124.144]],4.331);hor(114,-85,-5,2.4);ver(-69,105.8,114,2.45);hor(149,119,388.17,6,1)
 // 文体中心前廊下的服务道。两侧只铺一车宽，连续人行砖道在门口保持标高。
 hor(112.329,119,238,3.606,-1,{surface:'asphalt',walkLane:.371})
 ;(current.aprons??=[]).push([123.52,112.329,1,0,2.274])
 // 公体楼南檐前是紧靠球场的窄步道，没有横穿的机动车路。
 hor(70.521,238,310,2.894,-1,{surface:'pavers'})
 hor(81,310,362,6.2,1);hor(226,-350.31,-323,6.384,1);hor(252,-264,-117,4.35);ver(-264,252,288,4.388);hor(288,-264,-192,4.107);ver(-192,252,288,4.32);ver(199,198.53,south(199),4.52,1)
 // The crossing from the practice rooms continues to the opposite gate.
 road([[-159,main(-159)-20],[-144.75,main(-144.75)+20]],6.194,0,{surface:"asphalt"})
 road([[-144.75,main(-144.75)+20],[-139.71,102.434],[-117,102.434]],4.713,-1)
 // 一期音乐学院西侧的地道口和二期玻璃顶入口都直接接到沥青车道。
 road([[-60,-41.183],[-40.091,-41.183],[-39.857,-13.553]],7.129,1,{noCenter:true})
 road([[-5,79.64],[-11.621,79.64]],9.693,1,{noCenter:true})
 // 药学院西门出来先过黄格。北侧两轮停车，南侧是树岛与停车格。
 hor(107.209,-117,-103.097,9.55,0,{surface:'asphalt',flatEnd:true})
 ver(-108.837,90.435,143.258,3.708,0,{surface:'asphalt',flatStart:true,flatEnd:true})
 // 对齐药学院西门与文综楼东院，两者在现有图上的交接处错开。
 road([[-117,107.209],[-124.84,107.209],[-126.587,108.52],[-127.185,110.037],[-127.185,127.879]],4.38,0,
  {surface:'brick',flatEnd:true})
 dushuCanals()
 paved()
 cross(-149.072,main(-149.072),17.464,.364,14)
 // 分隔带止于路口两端，在偏东的过街道旁让出等灯位置。
 at(-151.875,main(-151.875),.177,()=>{
  const saved=seed
  for(let s of duo){
   const start=s>0?7.71:5.52
   for(let j=0;j<16;j++)B(s*(start+j*.916),0,.018,.917,1.579,.226,j%2?0x424346:0xe6bc49,stone)
   // 路口两端增设斜切石质端帽与黄黑警示柱（对照 wave1 08_dsh_dSouth_zoom.png）。
   B(s*(start-.61),0,.018,.31,1.38,.226,0x55575a,stone)
   B(s*(start-.78),0,.018,.16,1.02,.19,0x64676b,stone)
   B(s*(start-.56),0,.244,.12,.12,.48,0xe6bc49,6)
   B(s*(start-.56),0,.52,.135,.135,.11,0x2e3134,6)
   hedge(s*start,0,s*(start+13.731),0,1.341,.841,0x528037)
  }
  seed=saved
 })
 reserve(-151.875,main(-151.875),23.65,32.581,.364)
 for(let x of [-206,-107,-50,50,129,195,301])cross(x,main(x),15.4,.177,12)
 // 门两侧都是折入校门的车道，减速区和黄网格布置在横向道路上。
 roadStripe([[-58.992,-307],[82.827,-307]],.163,0xe4bf61,[4.371,5.819])
 dshOne();dshTwo()
 rowed(-352,343,-10);rowed(-326,359,10)
 // 北侧排水沟和两侧窄河道都略带斜率，树干沿校道一侧的岸线排开。
 row(-360,-314.18,-44,-316.484,9,12,[.21,.24,.35,.65,.72,.85])
 row(44,-316,346,-316,9,12,[.21,.24,.35,.65,.72,.85])
 row(-371,-298,-369.71,78,9,13,[.15,.25,.44,.72,.98])
 row(354.153,-286,358.747,-173,9.6,13);row(359,-135,359,-21,9.6,13)
 lampRow(-352,114,362,-15,33);lampRow(-353,-299,-95.75,-299,42)
 lamp(78.611,-296.497)
 lamp(118.714,-304.341)
 lampRow(161.5,-299,333,-299,42)
 // 北外侧一排水杉，西、南只补原树列的空档。南门前留出绕过灌丛的步道。
 const prior=seed
 for(const [xs,z,slim] of [
  [[-38.644,-27.682,-22.201,-16.719,-11.238,-5.757,5.206,10.687,16.168,21.649,27.13,32.611,38.092],-37.074,true],
  [[-33.454,-25.254,-8.854,23.946,32.146],37.307,false],
  [[-12.575,1.395,8.38,15.365],null,false]
 ]){
  for(let i=0;i<xs.length;i++){
   const dx=z===null?-45.01:xs[i],dz=z===null?xs[i]:z
   const a=-308.168+dx*cos(.149)+dz*sin(.149),b=-103.866-dx*sin(.149)+dz*cos(.149)
   if(inLane(a,b,.818)||busy.some(([p,q])=>hypot(p-a,q-b)<3.167))continue
   tree(a,b,10.381+2.173*cos(i*1.812+xs[0]),slim?.731:.233,{crown:slim?.623:.789,trunk:.546})
  }
 }
 seed=prior
 dushuWave2Polish()
 dushuPassage();dushuA04Street();dushuShopLane();dushuSquarePlant();dushu56Front();dushuPianoLane();dushuArtApron();dushuPharmaTerrace();dushuArtsCourt();dushuNorthPromenade();dushuRenaiRoad();dushuFitnessLane();dushuCourtsWalk();dushuSouthGymLife();dushuDormEast();dushuSportsBoundary();dushuArenaApron();dushuMedNorth();dushuCanteenMarket();dushuMealApproach();dushuSupplyStreet()
}
function dshOne(){
 let S=(id,n,x,z,h,c,desc,opt={})=>spot(id,n,x,z,h,c,desc,{zone:'独墅湖 · 一期',...opt})
 S('bing','炳麟图书馆',0,-200,41,'教学','四级绿篱和金字馆名朝北，南门上方有玻璃雨篷。沿两侧台阶登上二楼，走进共享大厅，可以看到层层回廊和放射状采光顶。',{rank:0,size:158,elev:.47,angle:.36,alias:'水晶莲花 炳麟馆 莲花图书馆 炳麟图书馆503',entry:[0,-245]})
 stamp('bing',0,-200,0,lotusLibrary)
 bingPlazas()
 S('dGate','一期北门',0,-315,7,'校门','校名墙两面都有金色的「蘇州大學」和英文校名。两边的门房上有横向百叶，白栏将车道和步行入口分开。过了黄网格，四座石墩后就是通往炳麟图书馆的广场。',{rank:0,angle:2.911,size:91,elev:.358,alias:'仁爱路199号 北大门',entry:[0,-324.4]})
 reserve(0,-318,76,13);stamp('dGate',0,-316,PI,dushuMainEntrance)
 own('dGate',dushuNorthGate)
 S('dArch','东吴门',139,-154,10.1,'校门','沿枫香路往东，是白色三拱门和两列校训。穿过门洞，从旗台边回看，门额从右向左读作「東吳大學」。门西南树下的石头上刻着「北陆缘」。',{rank:2,angle:-1.676,elev:.736,size:31,entry:[139,-154],alias:'北陆缘 东吴大学旧址牌楼 三拱门'})
 stamp('dArch',139,-154,H,lakeSoochowArch)
 reserve(139,-154,3.855,17.532)
 S('enling','恩玲艺术中心',4,-16,28.42,'生活','面对中心草坪的北门有两片错开的白色弧檐。从深色台阶或东边的坡道上来，穿过前厅，能看见木色舞台和一排排红座椅。',{short:'恩玲艺术中心',rank:0,angle:3.039,elev:.389,size:79,alias:'恩玲学生活动中心 大剧场 恩玲艺术馆504',entry:[0,-55]})
 S('music','音乐学院',-39.65,9.84,14.175,'教学','505 号小圆的北门藏在白色挑檐下。进门能看见三角钢琴，沿弧梯登上环廊，抬头正对放射状天窗。',{rank:2,angle:-2.711,elev:.423,size:54,short:'音乐学院',entry:[-60,2.76],alias:'音乐学院505 音乐楼 505号楼 恩玲报告厅 恩玲艺术中心 小音乐厅 小圆厅'})
 reserve(-18,-8.5,93,57)
 stamp('enling',4,-16,0,artHall)
 S('dGreen','中心草坪',0,-105,3,'风景','共青广场的浅色步道横穿草坪。脚下是两圈相套的拼石，北面旗台正对炳麟图书馆。往南经过半圆形铺地，就到恩玲艺术中心。',{rank:4,angle:-.12,size:178,entry:[0,-112],alias:'共青广场 独墅湖一期中心草坪 草坪旗台'})
 bingGreen()
 at(4,-16,0,enlingPlanting)
 boxHot('dGreen',0,-105,76,90,.61)
 const A=makeZone('独墅湖 · 一期')
 for(let [num,x,z,desc] of [
  [404,100.3,-286.72,'北墙西半段的爬藤顺着窗框长到屋檐。灰窗前有一列蓝桶。两樘白色卷门在东，短廊从楼顶连到 403。'],
  [403,97.8,-261.39,'从炳麟图书馆北广场向东看，西端的玻璃梯间旁有一排深灰方格窗。楼后短廊架在北院上方，连向 404。'],
  [402,94.9,-221.08,'朝一期篮球场的圆厅下有两层弧窗，金色牌匾绕过玻璃门。门前是弧形台阶和棋盘格砖，另一侧的连廊从车道上方穿过。'],
  [401,93.4,-195.32,'从北陆缘向西看，深色砖墙夹着玻璃梯间。沿街向西是浅色竖窗和一排藏在灰砖格子里的小窗。']
 ]){
  const id=num===402?'med':'med'+num
  A(id,'医学楼'+num,x,z,21.36,'教学',desc,{entry:[60,z],angle:num===401?.658:-2.668,elev:.568,size:num>402?97:89,rank:num===402?1:4,short:num===402?'医学部':'医学楼'+num,alias:'医学部 苏州医学院 医学楼群 '+num+'号楼'},()=>dushuMedical(num))
 }
 own('med',medCourtLink)
 medicalAprons()
 reserve(95.2,-274.58,59.31,24)
 reserve(93.8,-207.01,53.19,25.446)
 reserve(106,-241.5,14.6,33)
 // 航拍可见南院以铺装为主，低绿篱之间留出掉头的方场，两座院子都有树池。
 for(let [x,z,w] of [[101.296,-273.635,54.67],[91.836,-208.216,34.938]]){
  rect(x,z,w,12.421,'#c7c0ae',0,.352)
  const south=z>-250
  for(let s of duo){
   const tx=south?(s>0?101.916:80.566):(s>0?116.184:86.553),tz=z+(south?-.557:1.011)*s
   rect(tx,tz,south?4.366:12.32,south?3.121:5.88,'#938d77',0,.556)
   rect(tx,tz,south?4.056:11.993,south?2.842:5.531,'#8da057',0,.486)
   tree(tx,tz,5.6,s>0?.61:.27)
  }
  if(south){
   rect(90.716,z-4.456,10.449,2.309,'#85a456',0,.572)
   for(let j=0;j<5;j++)B(94.268+2.452*j,z+4.114,.009,.121,3.769,.016,0xe0daca,6)
  }else{
   for(let j=0;j<5;j++)rect(104.02+j*.823,z,.117,11.983,'#aaa291')
  }
 }
 S('medicine501','医学部501',39.332,-178.614,5.82,'教学','从医学楼往西看，玻璃斜墙沿炳麟馆东南面弯过去。往北走到端墙，门边有四扇白框长窗。',{size:99,angle:1.286,elev:.736,entry:[60,-198.41],alias:'医学部 501号楼'})
 stamp('medicine501',0,-200,0,()=>libraryCrescent(1))
 S('lecture502','学术报告厅502',-39.189,-178.792,5.82,'教学','炳麟图书馆西侧一楼。北面两扇窄窗朝向侧广场，南端入口旁有一排停在树下的自行车。',{size:98,angle:-1.115,elev:.71,entry:[-60,-198.41],alias:'学术报告厅 502号楼 炳麟图书馆报告厅'})
 stamp('lecture502',0,-200,0,()=>libraryCrescent(-1))
 A('public303','公教楼303',99.82,-139.478,22.16,'教学','从东吴门向西，依次经过挑出屋面的玻璃梯间、三组灰砖窗框和高门廊。再往西还有一组窗，转角的玻璃梯间旁爬满藤蔓。',{size:93,rank:3,angle:2.511,elev:.461,entry:[101,-154],alias:'公共教学楼303 303公教楼'},()=>eastPublicPair(303))
 A('public','公教楼302',90.318,-113.164,23.74,'教学','北面是铺着拼砖的夹院。深门廊两旁的白墙上开着四个一组的方孔。绕到楼南，两层带白色栏杆的连廊通往 301，桥下能一直走到钟塔。',{size:82,rank:1,angle:-.802,elev:.656,entry:[60,-113],alias:'公共教学楼302 302公教楼'},()=>eastPublicPair(302))
 A('public304','公教楼304',124.762,-121.948,34.6,'教学','朝水公园的浅灰玻璃在南墙转过角。白柱围着底层门廊，往西能从架空处走进公教楼的小院。顶层露台上方有间橙色小屋。',{size:74,angle:1.056,elev:.472,rank:3,entry:[139,-118],alias:'公共教学楼304'},()=>eastPublicPair(304))
 A('public301','公教楼301',100.43,-84.608,22.937,'教学','东侧玻璃梯间的两边有露台。沿着南墙往西，五组深窗框夹着一处高门廊。最西端向南折回，爬藤一直爬到小院的二层窗台。',{size:99,rank:2,angle:.697,elev:.601,entry:[94,-51],alias:'公共教学楼301 301公教楼'},teachingSouth)
 S('dClock','钟塔',70.867,-94.421,48.2,'风景','贴着 301 西端的灰砖塔。南北两面都有金色钟盘，朝草坪的玻璃井一直升到弧形挑檐的背后。从塔边的连廊下能走进公教楼之间的院子。',{rank:3,angle:-.728,elev:.512,size:95,entry:[60,-98.84]})
 stamp('dClock',70.867,-94.421,0,teachingClock)
 publicCourtGarden()
 // 钟塔缩回楼边，避免西口步道长出树干。304 柱脚的石台在铺装上收边。
 reserve(70,-100.485,4.422,3.728)
 rect(117.016,-115.014,8.976,13.578,'#c3bdaf',0,.399)
 rect(125.726,-110.737,16.767,3.743,'#ddd5be',0,.246)
 rect(134.16,-122.244,5.279,24.818,'#cdc4af',0,.327)
 for(let z of [-116.888,-123.02,-129.152])rect(134.361,z,4.736,.086,'#a79d8d')
 for(let x of [118.181,121.558,124.935,128.312,131.689])rect(x,-110.975,.083,3.218,'#a7a394')
 reserve(109,-97.12,50.11,12.61)
 reserve(109,-68.86,28.741,20.1)
 reserve(99.6,-172.04,67.42,27.188)
 rect(99.43,-180.56,62.953,8.514,'#c2c1b6',0,.672)
 rect(101,-173.124,5.131,30,'#d4caaf')
 for(let x of [76,87,115,126])tree(x,-166.45,8.43,x>100?.56:.17)
 teachingCrossings()
 rect(100.78,-67.94,5.161,29.96,'#d5c8af')
 rect(94.114,-72.985,17,5.124,'#d5c8af')
 // 南墙门廊的石阶从小路上抬起，走到西端，铺地沿内角接上阶梯教室。
 rect(104.459,-74.837,11.071,7.787,'#cfc4ae',0,.241)
 rect(85.426,-72.636,10.667,6.825,'#c0b7a7',0,.295)
 rect(85.417,-69.977,8.816,3.211,'#cec6b5',0,.257)
 for(let j=-2;j<=2;j++)for(let x of [84.946,104.581])rect(x+1.759*j,-73.092,.067,4.993,'#a49d92')
 rect(115.464,-75.571,9.442,3.197,'#92a45e',0,.457)
 B(115.444,-75.63,.016,9.485,3.256,.163,0xb4aea0,stone)
 B(115.444,-75.632,.172,9.157,2.926,.084,0x839447,pine)
 for(let j=-4;j<=4;j++){
  B(115.463+1.011*j,-75.62+.14*cos(j),.25,1.069,2.449,.424+.147*sin(2.813*j),j%2?0x5c7836:0x709044,pine)
 }
 rect(130.885,-80.284,8.372,4.184,'#d4c8b2',0,.348)
 rect(134.951,-84.714,2.294,16.707,'#bfb9a4')
 rect(124.744,-104.139,3.479,13.644,'#d9d2be')

 tree(71.6,-64.277,6.782,.46)
 for(let j of [116.834,126.193])tree(j,-66.277,6.782,.46)
 S('water','水公园',168,-133,5.76,'风景','东吴门东侧是环湖跑道。顺着西岸的铁链石板路往南走，转上横跨荷塘的木桥。桥中间的小岛有一排石板，走过石板就到了水杉下的双亭。',{rank:3,angle:.35,size:171,entry:[193.7,-108.6],alias:'木桥 湖心亭 水杉 荷花池 围湖跑道 环湖跑道'})
 boxHot('water',172,-125,39,127,1.21)
 dushuWaterPark()
 lakeArchCourt()
 reserve(279,-154,40,51)
 rect(278.8,-153,36.32,45.97,'#c6c1b5',0,1.2)
 rect(280,-153,7.32,46.83,'#92918e',0,.51)
 rect(314.5,-139.5,49.619,11.21,'#cecbc0',0,1.03)

 A('dFood','一期二三食堂',242,-153,15,'生活','西边的弧窗朝向水公园。从绿牌下上楼，沿百叶连廊可以走到一食堂。三食堂的红黄门头在北端。',{rank:2,size:88,angle:1.015,entry:[280,-146],alias:'一期食堂 二食堂 三食堂 205 学生食堂'},()=>eastDiningPair(true))
 A('dOne','一期一食堂',315,-153,15,'生活','从东门往西穿过架空层，绕到南面能看到绿色的一食堂招牌。沿彩色踏步上楼，右手是餐厅，左手是连廊。',{rank:2,size:96,angle:-.625,entry:[315,-127],alias:'一期食堂 105 学生食堂 教育超市 教超'},()=>eastDiningPair(false))
 tree(271.26,-173.72,12.591,.115)
 reserve(227.519,-170.226,12.21,4.526)
 A('dEast1','一期东门',362,-154,5.1,'校门','松涛街的人行横道正对一期东门，灰色门房两片挑檐在双柱上方接拢。往西穿过一食堂底层，再从连廊下穿过去就到水公园。',{rank:2,entry:[362,-154],size:48,angle:1.081,alias:'独墅湖北区东门 一期生活区东门 松涛街'},()=>at(0,0,H,()=>dushuSideGate('east1')))
 reserve(361.72,-154,15.875,37.948)
 for(let s of duo)for(let x of [353.681,364.813])tree(x,-154+s*14.931,11.755,.285)
 // 从外廊看，临街各对宿舍的山墙与楼梯间相互镜像。面向中路的低门厅
 // 占据两翼间的一段，不能用分散在两楼正中的独立雨棚代替。
 // 北栋号、南栋号、组团中心、当地轴线、前后翼的错位和间距、门厅偏心与进深。
 const firstPairs=[
  [209,208,243.94,-274.5,-.014,9.767,26.89,6.437,16.684],
  [207,206,243.02,-214.5,-.014,.212,26.93,19.723,16.115],
  [204,203,244.27,-100.825,.106,-9.848,20.188,16.481,16.639],
  [202,201,243.01,-49.136,.106,.399,23.244,20.049,15.781],
  [109,108,314.5,-274.625,.226,.103,25.363,-9.83,26.234],
  [107,106,314.5,-213.625,.226,-.155,25.391,-8.974,28.012],
  [104,103,314.5,-100.95,.199,.219,19.812,-9.434,26.997],
  [102,101,314.5,-50.73,.213,.122,23.139,-9.002,27.883]
 ]
 for(let [top,bot,cx,cz,a,dx,dz,offset,depth] of firstPairs){
  const east=top<200,short=!east&&(top===209||top===204)
  const w=east?46:short?39.5:56,d=east?13:11.2
  const fresh=[102,107,204].includes(top),faceEast=east?-1:1
  const gap=dz-d,hx=cx+offset*cos(a),hz=cz-offset*sin(a)
  const fx=hx+faceEast*depth*.5*cos(a),fz=hz-faceEast*depth*.5*sin(a)
  const passageZ=fz+(fx-280)*Math.tan(a)
  const idFor=n=>n===207?'dDorm':'dHome'+n
  // 共用门厅两侧各有一个到达点。路网的支线跟着铺装走，停在台阶前。
  const entryX=fx+faceEast*3.784*cos(a),entryZ=fz-faceEast*3.784*sin(a)
  const landing=side=>[entryX+side*1.673*sin(a),entryZ+side*1.673*cos(a)]
  road([[280,passageZ],[entryX,entryZ]],3.16,-1)
  road([landing(-1),landing(1)],1.77,-1)
  for(let side of duo){
   const n=side<0?top:bot,other=side<0?bot:top
   const rebuilt=[101,107,203,204].includes(n),north=east&&galleryNorth(n)
   const x=cx+side*(dx*cos(a)+dz*sin(a))*.5,z=cz+side*(dz*cos(a)-dx*sin(a))*.5
   let elevation=rebuilt?'灰砖底层上是重新粉刷的白墙，阳台内收，栏杆换成了细密的金属竖杆。':
    east?'松涛街一侧，灰砖山墙的'+(north?'北':'南')+'边有一列青绿色玻璃。转过楼角，白色外廊从楼下一直排到屋檐。':
    short?'靠水的短楼。南面九个开间之外向东挑出三跨，北面是凸窗、两道楼梯间和一层玻璃翼。':
    '五层分户阳台上面还有一层通长外廊。北侧三处梯间夹着成对凸窗，东端三跨悬在门厅上方。'
   if(n===204)elevation='面向二三食堂的墙面成组挑出，两道楼梯间嵌在白框里。转过灰砖山墙就是东侧门厅。'
   if(n===104)elevation='朝一食堂的架空廊里停着自行车，上方是六排白色外廊。靠西的灰砖山墙上有两扇宽窗。'
   const label=elevation+'和独'+other+'共用'+(east?'西':'东')+'侧的门厅。'+(n===104?'楼前的白花篱绕着路角转了个弯。':'')
   const alias='一期学生宿舍 学生公寓 独墅湖'+n+'幢 '+n+'号楼'
   A(idFor(n),'独'+n+'宿舍',x,z,23,'生活',label,{a,rank:n===207||n===102?2:5,size:short?78:92,angle:a+.693,short:n===207?'一期北宿舍':n===102?'一期南宿舍':'独'+n,entry:landing(side),alias},()=>{
    at(0,0,north?PI:0,()=>{
     if(rebuilt)renovatedHall(w,d,6,n,offset-depth*.5+dx*.5)
     else firstDorm(n,w,d,!east&&side>0?offset-depth*.5-dx*.5:null)
    })
   })
  }
  // 同一门厅只绘制一次。东排连接段较深，临水一排的门厅较短。
  const owner=top===102?bot:top
  stamp(idFor(owner),hx,hz,a+faceEast*H,()=>{
   if(top===104||top===204)dushuDiningLobby(gap+.054,depth,top===204)
   else if(fresh)dushuRenovatedLobby(gap+.054,depth,top===102)
   else dushuOriginalLobby(gap+.054,depth,top)
  })
  if(!east){
   // 食堂前的全景里，门厅两侧是长花池和低矮白花灌木，并没有一堵围墙。
   reserve(fx,fz,3.342,gap+14.037,a)
   stamp(idFor(owner),fx,fz,a,()=>{
    const saved=seed
    for(let u of duo){
     const z=u*(gap*.5+3.683),r=3.211
     B(.479,z,.001,1.223,6.537,.233,0x99968b,stone)
     hedge(.432,z-r,.432,z+r,1.104,1.164,0x48753b)
     for(let j=0;j<7;j++)B(.726+.156*cos(j),z-2.637+j*.874,1.078+.128*sin(j+u),.469,.441,.337,j%3?0xf1f0e8:0xdee5ce,6)
    }
    seed=saved
   })
  }
  const len=abs(fx-280)/cos(a)
  // 对面的楼梯间在院内，可以从两栋之间向宿舍侧院走。
  const alley=faceEast*(depth*.5+4.169)
  const u=hx-alley*cos(a),v=hz+alley*sin(a)
  rect(u,v,9.279,clamp(gap*.589,3.557,5.643),'#cfcaaf',a,.393)
  const tx=cx-faceEast*(w*.5+3.918)*cos(a),tz=cz+faceEast*(w*.5+3.918)*sin(a)
  rect((tx+u)*.5,(tz+v)*.5,hypot(tx-u,tz-v)+.441,3.476,'#d1c09d',a,.469)
  reserve((tx+u)*.5,(tz+v)*.5,hypot(tx-u,tz-v)+7.519,4.836,a)
  if(east)reserve(tx,tz,10.417,5.71,a)
  rect((fx+280)*.5,(fz+passageZ)*.5,len+.574,clamp(gap*.819,5.346,9.734),'#d2c9b8',a,.559)
  reserve((fx+280)*.5,(fz+passageZ)*.5,len+1.072,gap+.64,a)
  if(!east&&!fresh)at(cx,cz,a,()=>westDormGarden(top,gap,offset-depth*.5))
 }
 dushuDormLane()

 S('dNorthBall','一期篮球场',170,-266,4.5,'运动','三块绿地红边的篮球场由水公园向北排。西侧的树下有紫色云梯、绳桥和一排双杠，东侧树荫下是快递点。',{rank:4,size:93,angle:.592,elev:.835,entry:[171,-245],alias:'独墅湖北区篮球场 一期篮球场 菜鸟驿站 快递 健身器材'})
 own('dNorthBall',dushuNorthHoops)
 dushuCourtsLane()
 for(let z of [-290.814,-264.758,-228.199])boxHot('dNorthBall',170,z,17,23,.53)
 for(let [j,z] of [-292,-260.1,-225,-187].entries()){
  const n=910-j,id=n===908?'material':'material'+n,w=[38,46,55.6,59.21][j],x=-357.2+w*.5
  const note=['沿仁爱路的六层楼翼。楼梯间的爬藤从西北角绕进长排窗下。','比北邻多一层。沿西面白色窄窗往南走，经过架空的门洞可到 908。','一头沿着西侧通道接 909，另一侧与 907 之间夹着院士实验楼。','南面的窗带上，浅色竖片一层层错开。两层高的门廊朝向林荫路，东侧有一小段突出墙面的白色平顶。'][j]
  A(id,'材料大楼'+n,x,z,j===0?25.14:28.437,'教学',note,{size:j===2?134:102,rank:j===2?1:4,entry:[-293,z-1.37],angle:j<2?-2.277:-1.969,elev:.476,short:j===2?'材料大楼':'材料楼'+n,alias:'材料与化学化工学部 材料楼 '+n+'号楼'},()=>materialPodium(n,w))
  if(j===3)continue
  let d=[18.4,21.6,24.5][j],wLink=j===2?6.714:9.628,zc=z+6.75+d*.5
  stamp(id,-356.827+wLink*.5,zc,0,()=>materialSpine(j,d))
  const x0=j===2?-349:-346,xx=-298
  reserve((x0+xx)*.5,zc,xx-x0,d)
  rect((x0+xx)*.5,zc,xx-x0,d,'#c7c5b8',0,1)
  if(j<2)for(let i=0;i<3;i++){
   rect(-340+i*12.15,zc,8.82,d-9.14,'#94b568',0,1.181)
   tree(-340+i*12.15,zc,7.1+(i+j)%3,.62)
  }
 }
 A('d911','院士实验楼911',-327.63,-206.16,22.231,'教学','在 907 和 908 之间的天井里。两道浅色采光架横跨屋面，从东侧能看到竖窗和短雨棚。',{size:71,angle:1.098,elev:.772,entry:[-293,-206],alias:'院士楼 911号楼'},academicianLab)
 A('d912','材化部912',-261.79,-183.743,46.032,'教学','十二层的高楼。东西两面灰色端墙里的长窗都偏向南侧，南北两面有错排的白色竖片。楼北的树下有一条通往 901 小院的车道。',{size:111,angle:-2.499,elev:.293,rank:2,entry:[-257,-154],alias:'材料与化学化工学部 材料楼 912号楼'},chemistryTower)
 // 907 门前是开敞的浅铺地，避开林带。院士楼东侧留出通到路口的甬道。
 reserve(-328.478,-172.188,57.68,15.773)
 rect(-328.478,-173.39,56.47,14.582,'#d2c8b7',0,.577)
 rect(-330.217,-162.161,8.787,9.224,'#d8cebe',0,.375)
 reserve(-330.217,-162.161,9.787,11.224)
 for(let j=0;j<10;j++){
  const x=-353.319+j*5.363
  if(j!==4&&j!==5)B(x,-169.065,.009,.186,4.769,.016,0xeee8d9,6)
 }
 reserve(-303.58,-206.14,17.486,6.53)
 reserve(-257.02,-165.489,20.872,14.59)
 rect(-257.03,-167.858,18.584,9.426,'#d4ccc0',0,.568)
 rect(-257.03,-162.043,7.418,13.49,'#e1d3bc',0,.369)

 for(let [j,[x,z,h,notes]] of [
  [-271.74,-262.39,12.33,'夹在 906 和蚕学楼之间的三层小楼。屋顶末端有一处浅色挑檐。'],
  [-238.28,-269.94,9.971,'楼身狭长，东边朝院子的那一端稍微宽一些。'],
  [-244.27,-289.84,15.49,'从北面看，深灰色墙上开着细长的横窗，屋顶有一圈浅色的通风设备。'],
  [-271.82,-285.43,19.713,'位于这组实验楼西北角。西南面留出一个凹角，北墙有一片爬藤。']
 ].entries()){
  const n=903+j
  A('dAnimal'+n,'动物实验室'+n,x,z,h,'教学',notes,{rank:5,entry:[j%3===0?-293:-216,z+(j===2?-3.75:j===0?5.811:1.54)],size:53,angle:-2.368,elev:.534,a:.224,alias:'实验楼 '+n+'号楼'},()=>darkAnimal(n))
 }
 A('silkworm','蚕学实验室',-248.871,-231.959,12.54,'教学','浅色平屋顶沿小路斜放。西端山墙收成折角，东面隔着树阵是生化楼。',{rank:2,size:83,a:.212,angle:-.431,entry:[-216,-237.77],short:'蚕学实验室',alias:'902 蚕学实验室902 蚕学楼'},()=>silkResearch(902))
 // 压缩的手绘图上仍让 901 和 912 在同一侧，南端相隔一段车道。
 A('d901','901号楼',-251.717,-211.34,8.194,'教学','912 北侧的两层灰楼，东面隔着一排树能看到生化楼。灰顶西边有一块浅色院坪，再往西是蓝色小屋顶。',{size:58,angle:-2.794,a:.244,elev:.653,entry:[-216,-199.714],alias:'化学品仓库'},()=>silkResearch(901))
 reserve(-219.793,-236.82,7.382,6.203)
 rect(-222.291,-237.816,7.311,4.21,'#c4c0af',.208,.417)
 reserve(-255.193,-211.159,32.931,28.635,.235)
 reserve(-238.146,-199.243,41.024,5.864)
 rect(-261.403,-211.835,22.224,19.164,'#b9b9af',.238,.329)
 rect(-258.772,-209.819,7.586,20.364,'#c6c6bd',.243,.223)
 rect(-248.083,-199.814,59.694,5.177,'#a7a9a3',0,.317)
 rect(-264.417,-196.913,28.191,2.128,'#c5c4b8',0,.281)
 rect(-259.207,-210.555,.156,18.068,'#808682',.242)
 rect(-259.051,-210.531,.127,18.061,'#d4d5c7',.242)
 for(let i=0;i<4;i++){
  const z=-216.293+i*4.385
  rect(-258.516+(z+210.147)*.248,z,7.876,.086,'#a2a69e',.236)
 }
 rect(-251.937,-202.479,10.145,3.816,'#b5b7af',.118,.347)
 // 航拍里生化楼西面是一条树荫路。浅线折进树下的停车位，入口不设门。
 for(let [z,n]of [[-231.413,4],[-212.713,3],[-185.423,6]]){
  const len=n*2.822
  reserve(-209.588,z,6.23,len+.53)
  rect(-209.819,z,5.994,len+.25,'#9e9f98',0,.261)
  parkingBays(-212.431,z,n,2.822,5.29,H,1,0xebe9d6)
 }
 silkYard()

 for(let [no,x,z,w,d,ex,ez,desc] of [
  [703,-148,-291,90,16,-149,-307,'北侧一排的深色墙上，窗框交错凸出。最上面两层白色横带向西探出。'],
  [706,-155,-273.45,47,18,-150,-255,'703 南面较短的一翼。西头两层窗带比下面的楼体伸得更远。'],
  [702,-143.5,-239.58,81,15,-141,-255,'最东头朝南转过弯，灰砖墙外有几组突出的白色窗框。'],
  [705,-152.57,-222.106,41.928,18,-191.26,-222.1,'生化楼群中间的一排短楼，西端最上两层的玻璃窗在转角错开。'],
  [701,-122.56,-203.68,104,14,-60,-203.68,'两座长楼靠近东端的地方连在一起，最南排有白色横带和一列底层通廊。'],
  [704,-146.37,-189.87,35.364,11.84,-185.81,-189.87,'紧挨着 701 的南北两翼。楼顶设备台和最上两层的挑檐从空中看很明显。']
 ]){
  let id=no===702?'bio':'bio'+no
  A(id,'生化楼'+no,x,z,25.14,'教学',desc,{size:no>=704?96:138,rank:no===702?2:5,entry:[ex,ez],angle:no>=704?-.72:-2.533,elev:.494,short:no===702?'生化楼':'生化楼'+no,alias:'生物 化学 生化楼 '+no+'号楼'},()=>lifeScienceBar(no,w,d))
  if(no===703)stamp(id,-108.972,-273.316,0,()=>scienceReturn(no,11.474,19.456))
  if(no===702)stamp(id,-109.245,-222.589,0,()=>scienceReturn(no,11.957,19.211))
  if(no===701){
   stamp(id,-120.986,-173.39,0,()=>lifeScienceBar(700,100,18.6))
   stamp(id,-106.77,-189.761,0,()=>scienceReturn(no,8.671,14.579))
   rect(-166,-165.61,43,15.4,'#cdbfae',0,.54)
  }
 }
 for(let z of [-277.242,-224.228,-189.578])rect(-121.28,z,9.241,10.164,'#c7bba5',0,1.744)
 for(let i=0;i<4;i++){
  tree(-201.826,-296+i*10.446,9.456+1.144*i,.747)
  tree(-281.314,-236.891+i*8.913,8.932+i%2,.314)
 }

 // 两组文科艺术楼。保留原来“艺术学院”和“政治与公共管理学院”的定位链接。
 A('publicAff','政治与公共管理学院',-108.69,-137.36,21.81,'教学','606 号楼的灰色长墙北面是生化楼。西端接 607，往南穿过院子是 605。',{rank:3,short:'公共管理学院',size:123,angle:.417,elev:.652,entry:[-109,-154],alias:'文科艺术楼606 606号楼 政管学院 公共管理学院'},()=>northLiberal(606))
 A('arts605','文科艺术楼605',-94.78,-109.99,21.775,'教学','两组深灰色窗墙之间留着一道开口，东边的白色长框一直伸到屋顶。',{rank:4,size:82,angle:.436,entry:[-60,-111.3],alias:'605号楼 公共管理学院'},()=>northLiberal(605))
 A('arts607','文科艺术楼607',-144.43,-117.633,28.18,'教学','西南端的小高楼。南面有连续阳台，朝着院子的东墙上是成排的方窗。',{rank:4,size:79,angle:.735,entry:[-159,-116.4],alias:'607号楼 政管学院 马克思主义学院'},()=>northLiberal(607))
 own('arts605',()=>studioPassage(-104.43,-116.69,-104.43,-129.485,4.181,true))
 rect(-118.63,-115.12,37.44,26,'#d6cab6',0,2.1)
 rect(-129.78,-115.829,11.14,18.9,'#86af60',0,1.21)
 tree(-129.67,-112.47,8.32,.15);tree(-129.37,-121.17,6.341,.735)
 for(let i=0;i<7;i++)tree(-134+10.235*i,-97.403+1.334*cos(i),9.567+1.749*cos(i*1.19),.168+i*.123)
 // 西侧水院。以圆角小池表示手绘图中的狭长池塘。
 pond(-121.182,-78.44,40,16.144,7.71)
 for(let s of duo)for(let i=0;i<5;i++){
  let x=-142.87+10.59*i,z=-78.44+s*(13.21+1.08*cos(i))
  if(!inLane(x,z,1))tree(x,z,6.527+(i%3)*1.232,.496+i*.073)
 }
 A('arts604','文科艺术楼604',-129.68,-39.73,17.97,'教学','浅色屋面上排着十座斜面天窗。向南伸出的黑柱连廊接到 602，走廊尽头能见到彩色涂鸦。',{rank:4,angle:.54,size:72,entry:[-129.68,-54],alias:'604号楼 艺术学院'},artTopLight)
 A('arts602','文科艺术楼602',-134.62,-15.43,17.896,'教学','面向音乐广场的一侧有一扇跨两层的方窗，窗下是退进去的深廊。北侧连廊一直通向 604。',{rank:4,size:62,angle:.314,a:.203,entry:[-159,-15.25],alias:'602号楼 艺术学院'},artWindowBox)
 A('art','艺术学院',-89.45,-16.21,24.33,'教学','沿着红檐画廊走到转角，低平台上有两折钢梯。东北角的深灰小楼高出两层，北面玻璃墙向上收窄。',{rank:2,size:96,angle:1.136,elev:.464,entry:[-60,-29.323],alias:'文科艺术楼603 艺术楼 603号楼'},artBentStudio)
 A('arts601','文科艺术楼601',-118.273,24.341,18.37,'教学','从音乐广场拾级而上，玻璃雨篷下是展厅入口。五边形红砖音乐厅从两翼之间高出一层，南边白柱上爬着藤。',{rank:2,size:81,angle:-.214,elev:.593,entry:[-159,21.63],alias:'601号楼 音乐厅 艺术学院 601音乐厅 苏州大学美术馆 音乐广场'},artPentagon)
 own('arts602',()=>{
  artOpenPassage(-146.431,-34.438,-139.976,-20.155,3.624,true)
  artOpenPassage(-122.375,-14.469,-111.212,-12.133,3.42)
 })
 own('arts601',()=>{
  artOpenPassage(-107.465,4.668,-104.847,-1.787,3.131)
 })
 artSquare()
 reserve(-348.434,16.23,25.287,14.861)
 rect(-346.91,16.714,23.842,9.816,'#cbbda9',.199,.762)
 for(let [x,z] of [[-255.63,26.798],[-261.84,-2.674],[-277.3,-26.9]]){
  reserve((x-247)*.5,z,-247-x+3.118,10.882)
  rect((x-247)*.5,z,-247-x+2.362,6.613,'#c3b29e',0,.287)
 }
 S('piano','琴房',-187.29,4.185,5.39,'生活','独立的小白房沿着弯曲的石板路排成三列。穿过中间的草坪，可以走到水边。',{rank:3,size:104,angle:1.016,elev:.844,alias:'音乐 小白屋 小白房',entry:[-159,37.36]})
 own('piano',()=>{
  pianoGarden()
 })
 S('dSouth','一期南门',-157.233,55.105,4.627,'校门','小白琴房旁的南门，带灰色小坡顶。过文景路的斑马线就是二期北门。',{rank:2,size:58,angle:.568,entry:[-157.233,55.105],alias:'文景路 独墅湖北区南门 琴房南门'})
 reserve(-157.233,55.105,34.167,9.36,.364)
 stamp('dSouth',-157.233,55.105,.364,()=>dushuSideGate('south'))
 for(let [x,z,h] of [[-169,52,12.68],[-173.847,55.35,9.16],[-148.728,48.742,11.74],[-136.7,46.7,12.158],[-143.661,53.781,11.86]])tree(x,z,h,.294)
 for(let s of duo){
  // 图书馆与中央草坪之间的枫香路。出入口和草坪两侧留出过街通道。
  for(let j=0;j<9;j++){
   let x=s*(5.62+j*5.57)
   if(abs(x)>41&&abs(x)<47)continue
   for(let z of [-147.72,-160.24]){
    if(z<-154&&(abs(x)<7||abs(abs(x)-33)<1.6||s>0&&abs(x-28)<1.6))continue
    let h=9.487+1.077*cos(2.371*x+z)
    const tx=z<-154&&(j===3||j===4)?s*(j===3?21.764:29.847):x
    tree(tx,z,h,.915+.074*abs(sin(x*2.56+z)),{lime:1.47})
   }
  }
  for(let m of [11,29]){
   rect(s*m,-154,13.94,1.72,'#a2a581',0,.76)
   hedge(s*m-6.06,-154,s*m+6.06,-154,1.114,.869,0x568342)
   for(let j=-2;j<=2;j++)bush(s*m+j*2.62,-154,1.466,0x427546)
  }
  bikeRack(s*46.44,-234.25,12.808,-s*.658)
  row(s*39,-143.04,s*39,-62,7.46,13,[.82,.91,.942,.966]);row(s*50,-292,s*50,-251,7.5,12,[.62,.4,.86])
  row(s*51,-142.98,s*51,-57,8.81,12,[.21,.41,.53,.72])
  for(let z of [-140,-123,-99,-75]){bench(s*41,z,-s*H);lamp(s*45,z)}
  flowers(s*26,-284,20,3.2,22);flowers(s*26,-260,20,3,22)
  for(let z of [-310,-293,-276,-259,-241,-224,-207,-190,-173])lamp(s*54,z)
 }
 A('experts','专家楼',-325,12,14.852,'生活','802 的西墙有三组高低错开的玻璃窗。东侧的玻璃梯塔朝着院子，两排教工宿舍之间另有连廊。',{size:107,entry:[-363,19.421],a:.21,rank:2,angle:1.177,elev:.673,alias:'专家楼802 专家公寓'},visitorsLodge)
 const teachingHomes=[
  [801,-284.754,34.476,.247,26.798,'南边一排较宽。南墙的白窗上下错开，东端阳台朝着水渠，西北角小塔伸出屋面。'],
  [803,-291.741,1.163,.13,-2.674,'五层长翼伸向水渠，东端两排阳台一层层向前挑出。西头经玻璃连廊接 804。'],
  [804,-302.079,-22.57,.186,-26.9,'最北面较短的一排，浅灰隔板和白色凸窗朝南，山墙两列阳台下方留出架空廊。']
 ]
 for(const [j,[n,x,z,a,entry,desc]] of teachingHomes.entries())
  A('dTeacher'+j,'教工宿舍'+n,x,z,j?15.22:18.904,'生活',desc,{a,size:85,angle:1.03,elev:.573,rank:4,entry:[-247,entry],alias:'教职工公寓 教师宿舍 教职工宿舍'+n},()=>dFacultyHomes(j))
 // 总图在 804 北端标出自行车棚，在 802 西边和 801 南边留出停车带。
 reserve(-310.515,-42.334,13.181,6.821,.147)
 reserve(-287.943,50.329,41.173,6.525,.247)
 rect(-310.515,-42.334,11.631,5.883,'#bfb9ad',.147,.437)
 rect(-287.943,50.329,39.213,5.988,'#bbb9b1',.247,.285)
 stamp('dTeacher2',-310.515,-42.334,.147,()=>{
  const saved=seed
  bikeRack(0,0,9.679)
  seed=saved
 })
 parkingBays(-287.943+sin(.247)*2.592,50.329+cos(.247)*2.592,9,4.009,5.183,.247,-1,0xeae8df)
 rect(-339.865,13.972,8.293,57.491,'#c1bcb0',.21,.531)
 reserve(-339.865,13.972,7.876,56.319,.21)
 for(let u of duo){
  const distMid=u*17.432
  const cx=-339.865+distMid*sin(.21),cz=13.972+distMid*cos(.21)
  parkingBays(cx-cos(.21)*3.082,cz+sin(.21)*3.082,4,3.571,6.163,.21+H,1,0xeee8d8)
 }
 rect(-286.94,16.476,65.77,5.94,'#aa8567',.194,.231)
 rect(-285.88,-10.672,69.78,4.31,'#a69377',.153,.234)
 for(let j=0;j<7;j++){
  const x=-313.106+j*8.675
  for(let s of duo){
   tree(x,16.51-(x+287)*.197+s*4.944,10.3+sin(j)*1.889,.218+j*.07)
   if(j>0)tree(x-3.77,-10.93-(x+286)*.159+s*3.22,8.497+cos(j),.172+j*.052)
  }
 }
 row(-241,-42,-239.612,45.746,7.24,9.737,[.225,.191,.348])
 row(-222.565,-143.91,-223.99,-65.287,9.619,12.558,[.214,.311,.488],{strict:true})
 row(-245.246,-143.086,-245.573,-64.853,8.31,10.745,[.315,.542,.244,.366])
 S('dPitch','一期足球场',-308.168,-103.866,5.8,'运动','从白色琴房向西过河，一道白色长棚把球场分成南北两块。东侧网门旁是两间灰房子，棚下有一排排黑脚长凳，走到南场尽头还能见到绿墙上的白色靶框。',{rank:2,angle:1.041,elev:.686,size:122,entry:[-255.176,-111.583],alias:'独墅湖一期 北区足球场 绿茵场 操场'})
 own('dPitch',dushuFirstPitch);boxHot('dPitch',-308.168,-103.866,86,70,.55,0,.149)

 rect(198.993,-153,3.462,37.86,'#d9cdb1',0,.62)
 rect(214.59,-154,14.77,29.53,'#d4cbbb',0,.64)
 rect(315,-134,38,7.56,'#d8d0bb',0,.64)
 dushuDiningSquare()
 reserve(198,-152,11,39);reserve(214,-153,12,29.24)
 forest(-349,-291,-67,-60,203,8,15);forest(-356,-130,-227,60,168,8,15)
 forest(-198,-126,-163,-18,42,8,16);forest(70,-297,339,-47,238,6,13)
 reserve(0,-273,38,59);forest(-64,-299,57,-250,36,6,9)
}
function dshTwo(){
 let S=(id,n,x,z,h,c,desc,opt={})=>spot(id,n,x,z,h,c,desc,{zone:'独墅湖 · 二期',...opt})
 S('dGate2','二期北门',-146.588,83.08,5.057,'校门','与一期南门隔文景路相望。灰瓦门房在路西，行人可以走东侧的斑马线。进门向西是文综楼，向东是药学院。',{rank:2,angle:PI+.093,size:59,entry:[-146.588,83.08],alias:'文景路 独墅湖南区北门'})
 reserve(-146.588,83.08,38.866,8.68,.364)
 stamp('dGate2',-146.588,83.08,PI+.364,()=>dushuSideGate('north'))
 for(let [x,z,h] of [[-162,96,12.86],[-127,85.5,12.77],[-134.61,95,12.736],[-159.66,99.45,11.076]])tree(x,z,h,.241)
 const B2=makeZone('独墅湖 · 二期')
 reserve(-194,164,135,114)
 rect(-182.1,176.48,114.12,82.047,'#cbc6ba',0,2.64)
 rect(-218,181.833,7.044,78.32,'#8f9091',0,1.534)
 rect(-218,143.963,6.493,29.68,'#8f9091')
 rect(-185.2,177.21,64.83,5.631,'#b5b1aa',0,.84)
 rect(-186.94,161.91,37.536,4.36,'#b1aeaa',0,.94)
 for(let z of [151.269,168.431,190.397,204.17])for(let x of [-207.83,-196.741,-185.653])rect(x,z,9.47,3.166,'#96b468',0,.87)
 pond(-153.42,191.88,49.42,37.41,12.647)
 humanitiesBank()
 for(let j=0;j<4;j++){
  const n=1001+j,w=65-j*2,x=-229.16-w*.5,z=210-j*17
  let desc=['东端竖起银灰色的波浪百叶，底层是一排白柱。走到南面，能看见长窗外的竖向遮阳板。','二期文综楼的四排教学楼之间有两处长院。面向东侧广场，红砖廊桥下面可以穿行。','南侧教学楼转角有一小段深色玻璃。向东出门，走廊连接着文综楼1002和1004。','四排教学楼里最靠北的一栋。深灰色的楼梯间对着文综楼前的广场。'][j]
  B2(j===1?'liberal':'liberal'+n,'文综楼'+n,x,z,21.056,'教学',desc,{rank:j===1?1:4,angle:1.029,size:j===1?123:97,entry:[-218,z],short:j===1?'文综楼':'文综'+n,alias:'文科综合楼 '+n+'号楼'},()=>liberalBar(n,w))
 }
 S('media','凤凰传媒学院',-244.28,127.82,23.98,'教学','凤凰传媒学院和文学院同在文综楼1005。沿楼下的路往南走，就到四排文综教学楼。',{rank:2,short:'传媒学院',size:89,angle:.69,entry:[-240,145],alias:'传媒楼 新闻传播 文科综合楼1005'})
 S('literature','文学院',-170.34,140.94,24.27,'教学','从药学院出门，绕过树岛可见文综楼1005橙色竖窗下的高挑门廊。穿过二层连桥，沿院内的灰砖路可以走到钟塔旁。',{rank:2,size:132,angle:.69,entry:[-218,146],alias:'文科综合楼1005 文综楼1005 文学院 教育学院 社会学院 唐文治书院'})
 S('artsClock','文综楼钟塔',-162.903,162.464,32.85,'风景','临水的红砖方塔。每层砖墙上有两列小方孔，往上是四条红色竖肋。看时间要找上方钢架里的白色方钟。',{rank:3,short:'文综钟塔',size:75,angle:.734,entry:[-117,163],alias:'二期钟楼 文科综合楼钟塔 红砖钟塔'})
 humanitiesComplex()
 for(let [x,z,h] of [[-136.2,171.81,9.82],[-146.7,213.8,11.5],[-158.6,214.8,10.5],[-133,213.6,12.732],[-168.057,171.885,9.338],[-185.65,168.49,9.52],[-207.92,190.397,7.54],[-196.74,204.17,6.82],[-207.83,151.269,7.78]]){
  if(z>171&&z<173)humanitiesWillow(x,z,h,x<-160?.33:.817)
  else tree(x,z,h,.37+(h%1)*.297)
 }
 {
  const saved=seed
  humanitiesWillow(-146.778,171.527,10.266,.681)
  seed=saved
 }
 // 楼栋坐标保留原有到达点。西翼到达点在林荫道，北翼经院内步道进入。
 for(let [i,x,z,u,v] of [[0,-63,131,-63,155],[1,-71.5,97,-69,106]])S('yunxuan'+i,'云轩楼E0'+(i+1),x,z,23,'教学',i?'沿着草坪北缘走，灰砖墙上是一排白色百叶。绕到西北角，爬藤旁的蓝牌写着 E02。':'云轩楼南翼。沿车棚从西向东走，抬头能看见深色窗带和两层高的白色窗柱。',{rank:4,entry:[u,v],size:86,angle:i?2.554:.464,alias:'药学院云轩楼 E0'+(i+1)})
 S('pharm','药学院',-81.2,114,23,'教学','西门两侧的深灰挑窗高低不同。楼后草坪向东敞开，朝向庭院的灰砖墙上有几排错开的横窗。',{rank:2,size:114,angle:-.913,entry:[-117,114],alias:'云轩楼 药学部'})
 reserve(-74.74,113.86,73.848,72.524)
 reserve(-28.751,114,41.232,6.397)
 rect(-70.04,112.04,35.725,27.524,'#97b967',0,1.315)
 rect(-41.573,112.57,27.192,29.94,'#9dbe68',0,5.51)
 rect(-63,147.05,9.241,10.284,'#c7c2b3',0,.541)
 rect(-69,104.62,2.52,9.215,'#c7c6bb')
 rect(-63,119.267,2.763,9.697,'#c6c5b9')
 rect(-85.693,114,5.037,2.927,'#c4c6b5')
 rect(-106.398,113.88,4.038,52.995,'#bdbaaf',0,.5)
 rect(-108.058,107.625,6.871,9.839,'#cfc9b8',0,.617)
 track([[-112.03,114],[-107.396,114],[-104.257,110.861],[-104.257,107.07]],2.529,'#c7c2b8')
 rect(-83.314,148.23,30.726,2.069,'#c1c1b7',0,.349)
 rect(-84.353,145.795,23.317,4.423,'#b1b2ab',0,.201)
 rect(-55.15,148.24,26.164,2.083,'#c1c1b7',0,.335)
 track([[-85,114],[-22.957,114]],3.223,'#ede2c4')
 track([[-85,114],[-22.751,114]],2.4,'#e3cd9f')
 track([[-69,105.8],[-69,114]],2.45,'#d9c4a0')
 stamp('pharm',-101,86,0,pharmacyCourt)
 tree(-80.66,104.94,8.623,.31);tree(-47,120,7.6,.21);tree(-38,109,8.9,.41)
 {
  const saved=seed
  for(let [x,z,h,v] of [[-82.364,119.691,10.388,.286],[-72.672,121.76,7.837,.385],[-55.016,103.082,8.736,.572],[-53.442,121.143,7.312,.397],[-44.191,101.641,9.533,.36],[-42.238,137.986,8.196,.213],[-99.159,150.182,9.239,.457],[-90.82,150.109,8.537,.214],[-82.61,150.141,9.257,.273],[-74.238,150.072,8.832,.448],[-52.121,150.065,8.994,.419],[-92.666,80.715,8.971,.375],[-83.413,80.496,9.316,.213],[-68.381,79.854,7.632,.562]])tree(x,z,h,v,{crown:.837})
  for(let [x,z,w] of [[-85.781,104.736,1.729],[-85.543,106.604,1.686],[-85.52,108.273,1.54],[-80.38,106.658,1.241],[-78.611,107.191,1.596],[-77.191,107.102,1.302],[-97.271,143.099,1.711],[-53.477,144.349,1.427],[-51.836,144.347,1.596],[-50.323,144.401,1.596]])bush(x,z,w,0x669443)
  seed=saved
 }
// 商学院与建筑学院共享北草坪，中间留出无车行道的整片绿地。
 rect(60.927,98.136,91.08,45.712,'#9cc264',0,6.31)
 reserve(57.387,97.471,97.657,59.235)
 reserve(60.142,65.096,41.378,25.353,.166)
 const forecourt=[[14.781,87.335],[28.233,80.879],[40.611,79.423],[44.157,77.687],[46.81,72.354],[50.408,69.183],[55.299,67.214],[64.484,65.839],[68.093,66.167],[72.459,68.055],[76.309,72.078],[78.889,73.249],[96.961,71.068],[99.638,70.673],[119,64.019]]
 road([[-5,89.24],...forecourt],3.69)
 for(const [w,c] of [[4.913,'#aa8168'],[4.381,'#e7dbcc'],[4.018,'#c4c3ba']])track(forecourt,w,c)
 track([[14.781,87.335],[-5,89.24]],3.51,'#d6cdbe')
 rect(60.32,65.611,12.82,5.675,'#d2cec2',.166,.78)
 B2('goldBiz','金螳螂商学院',58,55,21.57,'教学','草坪边一弯白栏杆，正对红砖墙上的白石拱门。门上方的窗格像一把打开的扇子。往两边看，各有四扇白边长窗。',{rank:1,size:101,angle:.49,elev:.568,entry:[60,68.12],a:.166,alias:'金螳螂商学院 商学院'},goldBizHall)
 at(58,55,.166,goldBizGarden)
 for(const [x,z,h,t] of [[44.605,67.828,7.711,.327],[75.941,67.446,7.828,.413],[35.091,87.142,11.28,.324],[42.1,99.326,9.636,.46],[27.831,113.012,14.791,.335],[61.433,104.616,8.833,.721],[68.567,89.142,9.543,.345],[84.927,83.779,9.688,.296],[89.824,101.118,14.106,.425],[74.658,117.236,9.86,.33],[29.488,107.312,8.926,.72],[17.461,116.71,9.586,.528],[17.584,92.941,11.643,.729],[60.845,119.672,12.318,.25]]){
  rect(x,z,3.621,3.621,'#839550',0,1.81);tree(x,z,h,t)
 }
 // C02 北面的低台阶和耐候钢校名雕塑。C01 与 C02 地面各自有入口。
 track([[43.54,123.589],[43.54,129.44]],7.644,'#cecabd')
 reserve(64,125.337,74.914,12.258)
 reserve(54.079,146.559,62.15,15.732)
 reserve(56.457,186.161,65.011,11.161)
 rect(54.618,144.519,63.015,4.866,'#b9b9ad',0,.3)
 rect(54.042,185.877,62.823,4.584,'#d0c9bb',0,.618)
 track([[37.645,185.774],[37.645,205.15]],5.091,'#d1cdbd')
 ver(37.645,185.775,205.253,4.967)
 track([[85.12,186.009],[90.781,186.009],[98.6,178.18],[98.6,124.113]],3.923,'#c9c5bb')
 B2('goldschool','金螳螂建筑与城市环境学院',62.967,135.701,20.919,'教学','C02 的北门临草坪，耐候钢雕塑正对着长长的白色校名墙。绕到南面，窗户换成了两排窄长的竖窗。东侧连廊通向 C01。',{rank:2,short:'金螳螂建筑学院',size:103,angle:2.68,elev:.622,entry:[43.54,124.144],alias:'建筑学院 金螳螂建筑与环境学院 C02 建筑学院教学楼'},architectureStudios)
 stamp('goldschool',50.686,116.288,PI-.147,architectureSculpture)
 B2('goldOne','建筑学院教学楼C01',54,165.5,20.996,'教学','深灰砖楼围着一口方天井，转到西面能看到退进的走廊和一列棕色竖格栅。朝东是文体中心。',{rank:3,angle:-.453,elev:.683,short:'建筑楼C01',entry:[37.645,186.132],size:94,alias:'金螳螂建筑学院 C01'},goldOneStudios)
 for(const [x,z,h,t] of [[30.9,121.14,12,.31],[36.52,118.23,9.235,.328],[82.983,121.319,12.493,.55],[22.159,151.937,10.12,.837],[16.62,180.347,12.38,.253],[29.444,191.629,10.188,.252],[53.532,193.201,12.218,.377],[72.858,191.377,9.766,.512],[88.693,189.639,10.01,.341],[95.291,183.93,10.109,.622]])tree(x,z,h,t)
 row(107.113,79.51,106.347,182.233,9.167,12.578,[.342,.328,.754,.45,.743])
 row(9.024,119.344,8.866,199.612,9.67,11.934,[.284,.664,.318,.379])

 S('arena','文体中心',184,85.342,29,'运动','银色折板幕墙下，三条红色跑道绕着二层白柱廊。主馆有蓝、绿、金三色看台，收拢的活动座椅紧挨木地板，白色钢网架横跨球场。',{rank:0,size:174,angle:.641,elev:.586,alias:'二期体育馆 体育中心 文体中心体育馆 二层跑道 气排球场',entry:[183,149]})
 rect(184,87.065,81.38,114.227,'#d0d2cc',0,3.752)
 reserve(184,87.065,81.38,114.227)
 // 小剧场和主阶两旁的草坡也参与底图投影，树影落在树干附近而非地下。
 rect(164.68,135.044,23.654,20.054,'#9fb960')
 rect(204.411,134.956,26.448,20.069,'#a3bd61')
 stamp('arena',184,85.342,0,dshGym)
 S('sports','公共体育馆',272,48,24.45,'运动','朝球场的一面，红砖竖墙之间嵌着白色三角凹槽。公体楼 111 羽毛球馆里，五张球网一字排开，金色窗帘前悬着两排白色灯箱。',{rank:3,size:98,angle:-.831,entry:[238,38.412],alias:'公共体育楼 公体楼 公体馆 羽毛球馆 羽毛球室 111'})
 rect(272,69.632,61.64,4.728,'#b1afa2',0,.17)
 reserve(272,70.45,64.328,8.82)
 stamp('sports',272,48,0,sportsBlock)
 S('dBall','二期篮球场与排球场',273.89,115.294,5.2,'运动','两组蓝绿篮球场之间是浅绿色排球场。单柱篮架上，两根斜拉杆从横臂中段分向篮板两角。靠五六食堂的一侧有红棚和浅粉色排椅。',{rank:3,short:'篮球排球场',size:101,angle:1.064,elev:.741,entry:[310,115.27],alias:'独墅湖二期南区北篮球场 南区南篮球场 排球场'})
 own('dBall',dushuSouthGames);boxHot('dBall',273.89,108.694,61,72.2,.55)
 S('dCanteen','五六食堂',333,110,22,'生活','南院两块绿色招牌上下错开。五食堂门厅的爱心茶水台上摆着保温桶和电子秤，对面的木格栅上挂着食安监管屏。二楼六食堂的档口连成一排，灯箱映在浅色地砖上。',{rank:2,size:106,angle:-1.05,entry:[310,108],alias:'二期食堂 五食堂 六食堂 第五食堂 第六食堂 独五 独六 A05'})
 rect(318.8,110,9.7,35.3,'#cecbbe',0,1)
 reserve(319,110,11,37)
 // 东南院子的空地与室外阶梯接在一起，架空区也铺到三根落地柱下。
 reserve(337.544,127.485,40.821,28.872)
 reserve(355.627,109,6.714,38.481)
 rect(335.78,119.465,33.31,25.729,'#c3c0b7',0,.829)
 rect(335.614,135.831,6.169,19.564,'#d2cfc4',0,.603)
 rect(316.036,118.959,10.286,19.688,'#c3bfb3',0,.761)
 rect(351.234,111.467,9.913,37.644,'#bdbbb1',0,.567)
 rect(344.878,128.998,8.062,7.233,'#849f50',0,1.136)
 {
  const saved=seed
  hedge(341.677,125.784,348.069,125.784,.966,.622,0x728b36)
  hedge(355.182,97.536,355.182,112.354,1.379,.704,0x893f32)
  for(let k=0;k<4;k++)parkedCycle(354.812+k*.23,117.11+k*1.992,k%2?.149:.412,[0x247071,0x5380a5,0x8f9a94,0xd35c33][k],k===1)
  seed=saved
 }
 stamp('dCanteen',336,110,-H,d56Hall)
 S('seven','七八食堂',178.304,172.253,15.99,'生活','文体中心对面，白色数字 7 框着食堂的玻璃门。沿着圆厅外墙走到东面，蓝色横匾下的彩色楼梯通往二楼八食堂。',{rank:3,size:94,angle:2.761,elev:.536,entry:[178.304,149],alias:'七食堂 八食堂 第七食堂 第八食堂 B07 七八食堂'})
 stamp('seven',178.304,172.253,0,sevenHall)
 at(178.304,172.253,0,sevenForecourt)
 // 平面图可见六个近方形门厅接在长翼之间。B05/06 的入口朝东，另五组朝西。
 // 车道在 02 / 03 两排之间，正对着七八食堂的南面。
 const pairs=[
  ['A07','A06',336.283,19,44,36,310,325.14,9.44],
  ['A04','A03',333,161,185.1,36,310,322.01,9.87],
  ['A02','A01',333,210.87,234.43,36,310,322.11,10.15],
  ['B04','B03',268,161.19,185.11,45,238,254.22,11.374],
  ['B02','B01',268,210.88,234.25,45,238,253.36,12.461],
  ['B06','B05',159,210.24,234.71,58,199,179.14,13.677]
 ]
 const doorId=no=>no==='B02'?'southDorm':'dHome'+no
 for(let [a,b,x,n,s,w,street,m,d] of pairs){
  const east=street>x,mid=(n+s)*.5+.75,sign=east?1:-1,side=m+sign*d*.5
  const label='独'+a+' 和独'+b+' 共用'+(east?'东':'西')+'侧门厅。'
  const details=a==='A04'?'八级台阶上方是白色挑檐。玻璃门两边的竖匾写着厚德载物、自强不息，灯笼下还挂有一排小旗。':a==='A07'?'独 A07 一楼设有校医院独墅湖校区门诊部。':a==='B04'?'北楼靠近篮球场。看灰瓦屋面下的红砖楼梯间和一对落地长窗。':a==='B02'?'院子西边有一列砖红色楼梯窗。往东走，长窗之间露出一块块橙色方砖。':'从南面看，灰瓦脊下排着集热器，白色栏板之间是一列列砖红色竖格。'
  for(let [no,z] of [[a,n],[b,s]]){
   const id=doorId(no)
   const hint=no==='B03'?'朝南的长窗间隔着深灰窄格，东头山墙上爬着藤蔓。':no==='B01'?'最南排的屋脊分为错开的两段，白色窗台下是成列的橙色方格。':details
   // 分开两栋的到达点，保留公共台阶正对着的中线。
   const tz=mid+(no===a?-1.332:1.332)
   B2(id,'独'+no+'宿舍',x,z,21,'生活',label+(east?(no==='B06'?'北楼南面有一座砖红色楼梯间，食堂就在它背后。':'南楼朝向林荫道。留意西面的深色墙面和长窗之间的橙色小方块。'):hint),{rank:no==='B02'||no==='A06'?2:5,size:east?69:74,angle:east?(no==='B06'?.194:.437):-.982,elev:east?.511:.636,short:'独'+no,entry:[street,tz],alias:'二期学生宿舍 学生公寓 '+no+'号楼'+(no==='A07'?' 独墅湖校区门诊部':''),...(id==='southDorm'?{}:{})},()=>east?dushuLongPair(no==='B06'):dushuhuSouthHome(no,w,no===b))
   if(no===b&&!east){
    const dx=x+(east?9.31:-6.5)
    reserve(dx,z+7.41,10.26,3.98)
    rect(dx,z+7.16,5.18,2.65,'#cbc1b2',0,.31)
   }
  }
  const len=abs(side-street)-1.83
  rect(side+sign*len*.5,mid,len,7.261,'#d1cbbd',0,.596)
  reserve(side+sign*len*.5,mid,len,9.4)
  stamp(doorId(a),m,mid,sign*H,()=>dushuPairHall(s-n-9.944,d,a==='A04',!east&&a[0]==='B'))
  // 向内的花园只放低矮绿化。临街灌木让开两栋宿舍的共用门。
  const old=seed
  for(let signZ of duo){
   const dz=mid+signZ*4.673
   // 独 B 西门外的人行带贴着林荫道，把绿篱收在踏步两侧，给自行车留出走廊。
   const setback=!east&&a[0]==='B'?3.36:1.95
   if(a!=='A07')hedge(side+sign*1.18,dz,side+sign*max(2.25,len-setback),dz,1.036,.681)
   tree(m-sign*(d*.5+3.12),mid+signZ*2.833,6.774+signZ*.484,signZ>0?.403:.187)
  }
  seed=old
 }

 // 五六食堂南院通向下沉小街。中间留给连桥和侧梯，西北角有一小片黄绿篱。
 {
  const old=seed
  hedge(315.14,125.671,317.619,125.671,1.211,.716,0xaeb039)
  hedge(315.121,125.621,315.121,129.421,1.215,.702,0x9da336)
  hedge(315.14,129.422,317.386,129.422,1.156,.644,0xb2b23f)
  // 两条宿舍间的短道从侧门分开，避开通往公共门厅的台阶。
  for(let z of [31.881,173.821,223.496]){
   const eastHall=z<50?3.8:0
   rect(342.128+eastHall*.5,z,31.421-eastHall,2.326,'#c5bfb3',0,.391)
   reserve(342.103+eastHall*.5,z,31.486-eastHall,2.704)
   for(let sign of duo){
    const x=sign>0?348.365:339.469
    hedge(x-2.184,z+sign*1.846,x+2.184,z+sign*1.846,.741,.539,0x6a9337)
    tree(x,z+sign*4.122,7.275+sign*.48,sign>0?.375:.603,{crown:.891})
   }
  }
  // 五六食堂和 A04 之间、南侧宿舍排间的树冠与停放的车。数量和树位按航拍估计。
  for(let [x,z] of [[320.842,140.068],[323.916,140.039],[348.761,140.852],[355.83,157.642],[355.869,185.815],[355.806,209.376],[355.879,230.731],[320.183,244.751],[339.276,244.433],[347.337,244.52],[335.598,55.745],[349.695,56.277]]){
   tree(x,z,8.117+(z%4)*.719,.192+(x%2)*.245,{crown:.917})
  }
  for(let z of [156.637,164.881,181.629,190.218,206.819,214.924,230.956,240.222]){
   tree(302.286+sin(z),z,9.854+.481*(z%6),.131+(z%4)*.164,{crown:1.044})
  }
  for(let [x,z] of [[317.912,143.284],[347.418,193.442],[341.636,243.264],[325.192,53.313]]){
   rect(x,z,5.076,2.317,'#bfb9ac',0,.287)
   reserve(x,z,5.183,2.368)
   for(let j=-1;j<=1;j++)parkedCycle(x+1.166*j,z+.159*j,1.269+j*.133,[0x1f654d,0xbb6040,0x5589a2][j+1],j===1)
  }
  seed=old
 }

 // B01 至 B04 的门厅朝西，内院走道从门厅后面的树下通向东侧。
 // 航拍里的树冠略高于三楼窗台，院内的铺地、停放的车辆和坐凳按相邻公寓估排。
 {
  const safe=seed
  for(let z of [173.9,223.315]){
   const k=z<200?0:1
   reserve(278.26,z,43.326,11.928)
   rect(277.75,z,36.251,2.488,'#cfc8ba',0,.49)
   rect(295.019,z,2.153,13.676,'#beb6a8',0,.297)
   rect(260.814,z,3.297,6.682,'#d3cebf',0,.489)
   for(let [u,v]of [[267.606,3.784],[275.616,-4.169],[284.528,3.576],[288.525,-3.297]]){
    tree(u+(k?-.269:.139),z+v,7.428+(u%4)*.632,.227+u%2*.246,{crown:.947})
   }
   for(let s of duo){
    const x=s<0?267.776:282.876
    hedge(x-2.836,z+s*1.723,x+2.836,z+s*1.723,.587,.481,s>0?0x77933c:0x60923e)
    for(let j=-1;j<=1;j++)B(275.679+j*.402,z+s*1.754,.016,.332,.678,.071,0xcfc7b5,stone)
    const bx=271.229+s*.591,bz=z+s*3.18
    B(bx,bz,.418,2.787,.448,.107,0xb47a44)
    for(let u of duo)B(bx+u*1.104,bz,.007,.192,.40,.42,0x837f77,stone)
    B(262.077,z+s*1.652,.703,.138,.134,.101,0xffe0a4,bulb,.74)
    B(262.077,z+s*1.652,.019,.169,.173,.692,0x495151)
   }
   for(let s of duo){
    const dz=z+s*(s>0?9.797:9.651)
    rect(243.505,dz,2.493,4.629,'#bdb9aa',0,.235)
    reserve(243.504,dz,2.539,4.666)
    for(let j=-1;j<=1;j++){
     const idx=(k*2+3+j+s)%5
     parkedCycle(243.413+.087*j,dz+j*1.213,s*.221+j*.108,[0x597b9c,0x3c775e,0xcf7738,0x606169,0x506784][idx],idx===1)
    }
   }
  }
  for(let [x,z]of [[242.462,157.079],[242.563,190.172],[242.424,206.786],[242.48,238.519],[242.251,244.173]]){
   tree(x,z,8.161+z%2*.632,.35+(z%3)*.128,{crown:.846})
  }
  for(let x of [249.262,257.889,268.652,277.985,286.579,295.135]){
   tree(x,247.531-.015*(x-249.262),10.682+.316*(x%4),.252+(x%3)*.171,{crown:1.104})
  }
  track([[244.893,243.088],[269.728,243.087],[272.183,241.931],[295.026,241.925],[295.028,229.954]],2.275,'#bcb7aa')
  track([[295.02,216.788],[295.03,201.48]],1.966,'#c5bfb3')
  reserve(295.024,175.079,2.281,42.22)
  reserve(295.024,221.843,2.269,41.51)
  reserve(268.779,242.663,49.78,2.305)
  track([[295.02,180.44],[295.034,195.482]],1.928,'#c9c2b9')
  track([[295.02,167.313],[295.02,154.156],[279.117,154.156]],1.958,'#c9c2b9')
  seed=safe
 }
 dushuLongGarden()
 S('dEast','二期东门',375,149,4.885,'校门','松涛街边的水道在校门两侧断开。南边是浅色石墙，北边是白色门房。从五六食堂和独 A04 之间一直往西走，就能看到球场。',{rank:3,size:52,angle:1.325,entry:[375,149],alias:'独墅湖南区东门 二期生活区东门 松涛街'})
 stamp('dEast',375,149,H,()=>dushuSideGate('east2'))
 reserve(375,149,13.59,30.594)
 {
  const old=seed
  reserve(385.771,148.962,11.881,11.253)
  for(let z of [135.679,162.862]){
   tree(370.629,z,8.623,.455,{crown:.916})
   hedge(377.334,z,381.987,z,.976,.569,0x668739)
  }
  seed=old
 }
 S('dWest','二期西门',-335.779,226,4.914,'校门','星湖街边的校名石墙上嵌着金字。面向校园，左边是文综楼，右边是唐楼高楼和圆顶报告厅。',{rank:3,size:67,angle:-1.247,entry:[-335.779,226],alias:'独墅湖南区西门 星湖街 唐楼西门'})
 stamp('dWest',-335.779,226,-H,()=>dushuSideGate('west'))
 reserve(-335.779,226,12.464,33.72);reserve(-345.816,226,26.398,18.56)
 for(let s of duo){
  row(371.6,149+s*16.484,371.6,149+s*76.366,7.11,12.21,[.24,.337,.639,.688],{strict:true})
  row(-338,226+s*16.274,-338,226+s*43.37,5.73,12.73,[.326,.128,.481],{strict:true})
 }
 reserve(-226.447,285.212,156.54,96.435)
 yard(-229,292,151,78,.07)
 rect(-231.58,269.343,54.672,27.121,'#91b869',0,3.021)
 rect(-157.38,269.81,53.4,26.137,'#95bd63',0,2.482)
 row(-311,315,-311,244,7.79,12.272,[.231,.333,.52,.62])
 row(-298.35,330.3,-165.125,329.01,8.29,9.274,[.288,.371,.633,.73])
 for(let [tx,tz] of [[-253.67,260.28],[-246.18,278.417],[-216.744,277],[-210,259.44],[-174,277],[-168,260],[-147.433,276.12]])tree(tx,tz,8.32,.319)
 B2('storeHall','唐楼',-229,292,60,'教学','独墅湖二期西南角的唐仲英医学研究院大楼。沿星湖街是银灰色的 A 楼，南边是横向展开的 B 楼，银色圆顶报告厅在两楼的转角。',{size:171,rank:1,angle:-.966,elev:.421,entry:[-229,252],alias:'唐仲英医学研究院大楼 唐仲英医学研究院 医学院A楼 医学院B楼 唐楼A楼 唐楼B楼 西南楼群 南侧建筑群'},southBlock)
 rect(59.6,61,40,10,'#a4bf65',.166,1.82)
 rect(59.6,62.68,5.7,12.1,'#d9cbaf',.166,.23)
 reserve(59,55,65,25)
 S('dBlue','二期网球场',-58.57,182.257,4.882,'运动','药学院以南，十二片蓝色网球场排成两行，东边还有四片篮球场。绿网下挂着防风布，围栏的开口旁有深绿色长椅。',{short:'网球场',rank:3,size:116,angle:-.604,elev:.784,entry:[-5,182.25],alias:'独墅湖南区网球场 蓝色篮球场'})
 own('dBlue',dushuBlueCourts);boxHot('dBlue',-58.57,182.257,91.71,41,.55,0,.0136)

 // 2026 年 9 月迎新现场，二期公寓图板与六层楼门柱蓝牌相合。
 // 财务部住宿费表也列出了独 B08、B09。
 B2('dHomeB09','独B09宿舍',58.486,216.981,38.451,'生活','2026 年秋季启用的第四批学生公寓。北楼共十二层，白色楼梯间旁有一条深灰色窗带。沿楼东侧往南走可到新公寓内院。',{rank:4,size:91,a:.056,angle:2.681,elev:.442,short:'独B09',entry:[58.486,203.368],alias:'独墅湖校区学生宿舍（四批） 独墅湖二期 南区新宿舍北楼 B09号楼 独B09'},()=>dushuFourthHome(true))
 B2('dHomeB08','独B08宿舍',60.412,251.311,21.134,'生活','第四批学生公寓里较低的六层楼，两段屋面排满蓝灰色太阳能板。朝北的门口有蓝色楼牌，门前的黄路缘沿着新栽的树拐弯。',{rank:4,size:86,a:.056,angle:-.384,elev:.521,short:'独B08',entry:[60.412,270.924],alias:'独墅湖校区学生宿舍（四批） 独墅湖二期 南区新宿舍南楼 B08号楼 独B08'},()=>dushuFourthHome(false))
 at(59.449,234.146,.056,dushuFourthYard)
 row(-333,346.42,-152,335.38,10.1,11,[.34,.23,.63,.78,.14]);forest(-354,133,-334,302,75,7,13);forest(72,69,115,186,48,6,12);row(-332,131,-332,306,9.4,13);row(-108,316,353,264,10,13,[.07,.23,.41,.48,.669,.81])
 row(-299,231,-112,226,9,11,[.41,.153,.22,.631],{strict:true});row(373,8,373,247,10,11,-1,{strict:true})
 {
  const count=floor((294-88)/8.9),tones=[.137,.266,.41,.53,.68,.941]
  for(let i=0;i<=count;i++){
   const door=i===2||i===3
   const z=lerp(88,294,i/count)+(i===2?-3.55:i===3?3.47:0)
   tree(-110+vary(-.7,.7),z+vary(-.67,.67),12*vary(.79,1.13),pick(tones)+ran()*.03,{crown:door?.76:1})
  }
 }
 row(110,56,110,251,8.76,13,[.11,.24,.33,.45,.71,.81],{strict:true})
 reserve(226.295,83.89,19.728,122.051)
 tree(228.43,30.17,9.7,.411)
 row(229,65.9,229,239,9.7,11,[.21,.35,.64,.86])
 row(103,209,-109,221,9,12,[.17,.58,.73,.96],{strict:true})
 forest(-319,135,-126,299,150,8,14);forest(-104,226,70,266,76,6,11)
 forest(-90,80,108,154,75,7,14);forest(128,38,357,245,114,6,12)
 lampRow(-305,300,330,245,27)
}
