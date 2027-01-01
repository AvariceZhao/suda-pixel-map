// Historic buildings. The pixels in each opening are solids, so doors have depth at grazing angles.
function archway(x,z,y,w,d,h,c,point=false){
 // opening fits directly between side posts
 let rise=w*(point?.65:.39),n=max(3,ceil(w/2))
 for(let i=1;i<=n;i++){
  let f=i/n,g=1-(i-1)/n,k=w*.5*(1-(point?g**.7:sqrt(1-((i-.36)/n)**2)))
  if(k>.012)for(let s of duo)B(x+s*(w-k)*.5,z,y+h-rise*g,k+.02,d,rise/n+.024,c)
 }
}
function fan(x,z,y,w,h,c=brick,glass=0x354154,point=false,grid=true){
 B(x,z,y,w,.42,h,glass,3,ran())
 archway(x,z+.23,y,w,.19,h,c,point)
 if(grid){
  B(x,z+.247,y,w,.14,.45,cream,6)
  B(x,z+.245,y+h*.57,w,.14,.17,tint(c,1.3));B(x,z+.247,y,.17,.15,h-.21,tint(c,1.22))
 }
}
function crest(w,d,y,c){
 for(let s of duo)for(let j of duo){
  B(s*(w/2-.8),j*(d/2-.8),y-1.11,2.18,2.18,2.88,c);B(s*(w/2-.8),j*(d/2-.8),y+1.75,2.3,2.3,.37,tint(c,1.27),5)
 }
 for(let s of duo){
  for(let i=-1;i<=1;i++)B(i*w*.214,s*(d-.98)*.5,y,1.49,1.32,1.06,c,6)
  for(let i=-1;i<=1;i++)B(s*(w-.98)*.5,i*d*.214,y,1.32,1.48,1.06,c,6)
 }
}
function handClock(x,z,y,r,clockColor=0x33495a,frame=ivory){
 for(let i=-3;i<=3;i++){
  let w=(i===0?1:abs(i)<=2?.86:.527)*r
  B(x,z,y+(i-.5)*r*.297,w*2+r*.44,.41,r*.32,frame)
  B(x,z+.22,y+(i-.5)*r*.258,w*2,.2,r*.27,clockColor,4,.32)
 }
 let [u,v]=dot(x,z+.46);dials.push([u,v,y+Y,r,A,clockColor>0x898989?0x282127:0xfff0c1])
 B(x,z+.37,y-.15*r,r*.27,.31,r*.3,frame)
}
// 林堂。南面的五开间敞廊、两翼实墙和北面的方形钟塔互相错开。
// 门内仅模拟轴线视野和步行净空。北侧台阶能直接走到南面草坪。
function clockHall(){
 const ash=0x938b7e,red=0xab5840,grey=0xa09985,brick=heritageBrick
 const stoneTrim=0xc4b694,cream=0xdbc9a4,base=1.052,eaves=15.654
 const wood=0x55362d,glass=0x393f40,pale=0xdad4bc
 // The masonry is split along the walk-through and behind the two galleries.
 cover(0,0,42.41,20.079)
 B(0,-.099,.038,42.162,19.972,base-.038,0x9a5140,brick)
 B(0,-1.694,5.266,14.236,16.573,10.158,ash,brick)
 B(0,8.366,14.784,14.316,3.321,.69,red,brick)
 for(let s of duo){
  const cx=s*14.071
  B(cx,-.029,base,14.126,19.78,14.459,ash,brick)
  B(s*4.407,-1.715,base,5.593,16.545,4.261,0x74665d,brick)
  B(cx,-.061,.027,14.303,20.166,1.043,0xa95a46,brick)
  for(let [y,h,k,col] of [[1.022,.167,stone,stoneTrim],[5.917,.642,brick,red],[10.801,.112,stone,stoneTrim],[14.488,.991,brick,red]]){
   B(cx,-.048,y,14.203,19.976,h,col,k)
  }
  for(let y of [1.18,6.511,14.463,15.391])B(cx,-.058,y,14.281,20.086,.096,y>11?0x8b402f:0xbdab8f,brick)
  for(let j=0;j<4;j++){
   const u=cx+(j-1.5)*2.957
   B(u,10.022,.264,.372,.109,.295,0x392c28)
   if(s>0||j===0||j===3)at(u,9.919,0,()=>casement(1.768,1.429,2.625,.226+.12*j))
   if(s>0){
    for(let k of [0,1])at(u,9.932,0,()=>casement(6.98+4.624*k,1.344,2.342,.178+.095*((j+2*k)%7),false,k===1&&j<2))
   }
  }
  for(let j=0;j<3;j++)at(s*21.113,-.016,s*H,()=>{
   for(let k=0;k<4;k++){
    at((k-1.5)*4.793,0,0,()=>casement([1.866,6.947,11.567][j],1.571,2.448,.274+.08*((k+j)%5),false,k===2&&j===1))
   }
  })
  for(let i=0;i<7;i++){
   let u=3.426+i*2.649
   at(s*u,-9.942,PI,()=>{
    casement(1.699,1.487,2.963,.282+.093*(i%3),true)
    if(s<0&&i<=2){
     // Round vents over the shallow red-brick arches at the rear of the hall.
     casement(6.078,1.538,2.329,.386+.057*i,true)
     for(let k=-5;k<=5;k++){
      const q=k/5.57
      B(0,.136,9.554+q*.502,1.025*allenRound(q),.217,.116,0x3f3432)
     }
     allenBead(0,.267,9.6,.508,.491,0,TAU,16,.142,0xa5563c)
     allenBead(0,.315,9.6,.411,.397,0,TAU,16,.054,stoneTrim)
    }else casement(6.919,1.57,2.48,.232+.07*i,true)
    casement(11.521,1.487,2.569,.24+.09*(i%5),false,s===1&&i===4)
    if(i===2||i===4){
     B(0,.271,1.093,1.078,.344,.541,0xc4bba6,condenser)
     for(let a of duo)B(a*.419,.302,1.051,.078,.356,.079,0x55473c)
    }
   })
  }
  for(let x of [7.379,17.173,20.866]){
   B(s*x,-9.939,1.109,.326,.36,14.186,0x867e73,brick)
   B(s*x,-10.103,14.499,.374,.154,.873,red,brick)
  }
  B(s*7.214,9.992,1.067,.394,.391,14.478,0x8d4433,brick)
  for(let x of [7.079,11.264,17.214]){
   B(s*x,10.143,.227,.121,.127,15.521,0xbab4a6)
   B(s*x,10.141,15.161,.244,.217,.513,0x978e81)
   for(let y of [1.614,5.586,9.781,14.624])B(s*x,10.156,y,.18,.203,.121,0x6d6963)
  }
  B(s*7.527,-10.273,.225,.118,.151,15.456,0x807e78)
 }
 function casement(y,w,h,v,arch=false,open=false){
  B(0,.047,y-.047,w+.189,.113,h+.153,0x50392e)
  B(0,.095,y+.029,w,.121,h-.082,glass,66,-v)
  B(0,.164,y+.032,.077,.065,h-.102,wood)
  B(0,.168,y+h*.747,w+.029,.084,.101,wood)
  B(0,.11,y-.163,w+.381,.359,.147,stoneTrim,cornice)
  if(arch){
   allenBead(0,.185,y+h-.132,w*.579,.24,0,PI,10,.137,0x924930)
   B(0,.112,y+h,w+.331,.195,.176,red,brick)
  }else{
   B(0,.11,y+h-.011,w+.293,.251,.188,0xb6a88f,stone)
   B(0,.137,y+h-.045,w+.066,.106,.071,0x4d3c32)
  }
  if(open)for(let s of duo){
   B(s*w*.58,.459,y+.078,w*.491,.067,h*.676,pale,stone,0,-s*1.064)
   B(s*w*.571,.497,y+.176,w*.384,.041,h*.598,glass,66,-v,-s*1.064)
  }
 }
 allenPassage(base)
 allenArcade(base)
 allenWestWindow()
 B(0,0,eaves-.296,42.599,20.621,.317,red,brick)
 B(0,0,eaves-.105,42.927,20.987,.114,0x703a2f,cornice)
 B(0,0,eaves+.016,43.581,21.17,.208,0x964431,cornice)
 // Yellow hipped roof. Its ridge is low enough to see the three openings on the tower.
 for(let j=0;j<13;j++){
  const t=j/13
  B(0,0,eaves+.214+j*.228,43.703-t*16.051,21.474-t*21.39,.234,tint(0xf6c458,1.025+.082*t),roof)
 }
 B(0,0,18.822,28.388,.481,.108,0xffd679,roof)
 for(const sign of duo)for(const s of duo){
  overheadBar(sign*21.78,s*10.661,15.956,sign*13.883,0,18.896,.124,0xecaf45)
 }
 at(0,0,0,allenClockTower,1.119)
 allenNorthPorch(base)
 for(let s of duo)at(s*24.219,-15.423,0,()=>allenSideWing(s))
}
// Inside, the visible sequence of rooms is approximate. Both portals stay open.
function allenPassage(base){
 const wood=0x523428,frame=0x382821,glass=0x444341
 B(0,-1.564,base-.027,3.481,17.188,.041,0x928578,stone,-1.229)
 for(let s of duo){
  B(s*1.586,-1.577,base-.012,.184,16.886,4.298,0xa59076,stone)
  B(s*1.472,-1.562,base+.011,.071,16.828,.488,0x77543c)
  for(let k=0;k<3;k++){
   let z=-7.256+k*5.516
   B(s*1.481,z,base+.018,.124,1.536,3.589,wood)
   B(s*1.417,z,base+1.314,.083,1.268,1.831,glass,66,-.168)
   B(s*1.401,z,base+3.275,.126,1.587,.091,frame)
   B(s*1.391,z+.438,base+1.116,.078,.073,.158,0xac9062)
  }
  at(0,s<0?-10.069:6.714,s<0?PI:0,()=>{
   for(let j of duo){
    B(j*1.522,.062,base,.312,.414,3.922,frame)
    B(j*1.365,-.709,base+.02,.15,1.413,3.439,wood)
    B(j*1.294,-.729,base+.756,.055,1.139,2.271,0x373a32,66,-.241)
    B(j*1.214,-1.178,base+1.161,.077,.092,.542,0xac8552)
    B(j*1.528,.253,base+.023,.409,.213,.524,0x8e7861,stone)
   }
   B(0,.039,base+3.441,3.136,.327,.83,frame)
   B(0,.101,base+3.56,2.658,.261,.607,0x52493c,66,-.366)
   B(0,.128,base+4.215,3.451,.421,.115,0xbbab91,cornice)
  })
 }
 for(let j=0;j<4;j++){
  B(0,-8.399+j*4.41,5.171,3.162,.273,.126,0x776455)
  B(0,-6.402+j*4.21,5.134,.736,.371,.142,0xa99978)
  B(0,-6.402+j*4.21,5.08,.613,.289,.087,0xf6d493,bulb,.794)
 }
}
// Five bays on all three floors. The centre storey has depressed arches, the
// upper one has much thinner supports, and only the lower rail is pierced stone.
function allenArcade(deck){
 const dx=2.846,limestone=0xc6b595,ivory=0xd7c5a3,ash=0x9a907e,red=0xa5513b,brick=heritageBrick
 const rail=0x3c3432,wood=0x462d25,woodLight=0x623a30
 function diamond(x){
  at(x,9.956,0,()=>{
   for(let j=-3;j<=3;j++){
    let gap=[.057,.133,.21,.252][3-abs(j)]
    for(let s of duo)B(s*(.389+gap)*.5,0,deck+.161+(j+3)*.078,.39-gap,.289,.082,limestone,stone)
   }
   B(0,-.009,deck-.004,.783,.323,.177,limestone,stone)
   B(0,-.008,deck+.695,.78,.336,.081,ivory,stone)
  })
 }
 for(let i=-2;i<=2;i++){
  let x=i*dx
  B(x,9.817,.038,dx+.014,.689,deck-.078,0xa44e43,brick)
  if(i){
   for(let s of duo)B(x+s*1.343,10.163,.086,.098,.099,.868,0x85472f,brick)
   B(x,10.168,.302,.312,.125,.232,0x4e3431)
   B(x,10.177,.238,.205,.123,.36,0x4e3431)
   for(let n=-1;n<=1;n++)diamond(x+n*.778)
   B(x,9.959,deck+.758,2.532,.374,.13,ivory,cornice)
  }
 }
 at(0,10.095,0,()=>{
  steps(3.63,2.083,deck,5,0xc6b9a7)
  for(let s of duo){
   B(s*1.939,2.023,.031,.263,.203,.257,0xb6a891,stone)
   for(let j=0;j<5;j++)B(s*1.95,.223+j*.415,.02,.308,.423,deck+.078-j*.204,0xc4b390,stone)
   B(s*.868,1.67,.295,.291,.071,.093,0x45372c)
  }
 })
 for(let fl=0;fl<3;fl++){
  const y=[deck,5.883,10.531][fl],top=[5.885,10.531,15.489][fl]
  const pier=[.449,.481,.282][fl],rise=[1.182,.439,1.219][fl]
  const centre=[5.494,9.979,14.407][fl],spring=centre-rise
  const base=fl===2?red:fl===1?limestone:0xb4a286,full=fl!==2
  B(0,8.264,y-.126,14.207,3.517,.144,0xa4937f,stone,-1.841)
  B(0,9.884,centre,14.276,.546,top-centre,fl?0xa6523c:ash,brick)
  B(0,9.941,y-.145,14.495,.671,.16,fl===2?red:limestone,cornice)
  for(let i=-2;i<=2;i++){
   const x=i*dx,w=dx-pier+.017
   if(i||fl){
    B(x,6.646,y+.011,1.918,.321,3.876,wood)
    B(x,6.768,y+.205,1.627,.194,3.431,0x383435,66,-(.237+(.092*((i+9+fl)%6))))
    B(x,6.866,y+.138,.079,.114,3.568,woodLight)
    for(let h of [1.022,2.896,3.62])B(x,6.862,y+h,1.899,.092,.104,woodLight)
    B(x,6.819,y+3.877,2.173,.156,.117,0x796355)
   }
   at(x,9.813,0,()=>{
    const c=fl===2?0x9c432e:fl===1?0xa6533e:0xbb7756
    collegeArch(w,spring,rise,0,.636,allenRound,c,brick,fl===1?8:14,[
     [0,.083,.274,.165,fl===2?0x7f3623:0x98482e,brick],
     [.083,fl===1?.188:.147,.316,.178,j=>tint(c,1+.093*sin(18.56*j)),brick]
    ])
    if(fl===0)allenBead(0,.423,spring,w*.5+.25,rise+.246,0,PI,19,.095,limestone)
    if(fl===1)allenBead(0,.437,spring,w*.5+.264,rise+.261,0,PI,20,.093,ivory)
    if(fl===2)allenBead(0,.429,spring,w*.5+.115,rise+.126,0,PI,21,.043,0xba6951)
    if(fl){
     for(let j=-6;j<=6;j++)B(j*.181,.016,y+.074,.044,.05,1.057,rail)
     for(let h of [.118,.935,1.064])B(0,.03,y+h,2.481,.089,.049,rail)
     B(0,.029,y+1.091,2.512,.122,.075,woodLight,cornice)
    }
   })
  }
  for(let j=0;j<6;j++){
   const x=(j-2.5)*dx
   if(full){
    B(x,9.803,y,pier,.689,centre-y,base,stone)
    B(x,9.819,y-.018,pier+.064,.759,1.017,fl?0x9b816d:limestone,stone)
    B(x,9.827,spring-.117,pier+.118,.799,.13,ivory,cornice)
    B(x,9.912,spring,pier,.508,centre-spring,fl?limestone:ash,brick)
    if(fl===1&&j&&j<5){
     B(x,9.854,y+.106,pier+.103,.802,.929,0x98725d,brick)
     B(x,9.873,y+.985,pier+.152,.829,.111,ivory,stone)
     B(x,9.826,y+.156,pier,.463,.436,red,brick)
    }
   }else{
    B(x,9.79,y,pier+.223,.771,.982,red,brick)
    B(x,9.816,y+.941,pier+.291,.831,.162,limestone,stone)
    B(x,9.813,y+1.087,pier,.522,spring-y-1.055,ivory,stone)
    for(let k=0;k<2;k++){
     B(x,9.819,spring-.194+k*.079,pier+.102+k*.094,.658+k*.091,.091,limestone,stone)
    }
    B(x,9.813,spring,pier,.621,centre-spring,red,brick)
    B(x,10.137,y+.289,.206,.043,.363,0xb48e6b)
   }
  }
  if(fl===2){
   B(0,10.042,14.789,14.33,.336,.121,0x8a3626,brick)
   for(let k=-10;k<=10;k++)B(k*.671,10.183,14.833,.23,.194,.464,0x89432e,brick)
   B(0,10.164,15.244,14.413,.387,.155,0xa34e35,cornice)
  }
 }
}

// 林堂西侧跨两层的玫瑰窗。窗心、内外圈、放射形窗棂和下部六格分别搭建。
// 石窗棂。以正上方为一条主肋，圆心四瓣，外层每两肋之间各有三瓣小拱。
function allenRoseTracery(r){
 const c=0xc2c3a7,light=0xd6d2b5,shade=0xabae94
 function petal(a,points,g,z,col=c){
  let si=sin(a),co=cos(a),x0,h0
  for(let [u,v] of points){
   let x=(u*co-v*si)*r,y=(u*si+v*co)*r
   if(x0!==undefined)overheadBar(x0,z,h0,x,z,y,g*r,col)
   x0=x;h0=y
  }
 }
 allenBead(0,.104,0,r,r,0,TAU,52,.059*r,c)
 allenBead(0,.132,0,r*.353,r*.353,0,TAU,28,.042*r,light)
 allenBead(0,.158,0,r*.097,r*.097,0,TAU,14,.049*r,c)
 for(let j=0;j<4;j++){
  const t=H*j
  petal(t,[[.093,0],[.354,0]],.049,.132,c)
  petal(t,[[.215,0],[.276,.018],[.315,.058],[.309,.122],[.27,.145],[.231,.133],[.26,.181],[.244,.247],[.181,.26],[.133,.231],[.145,.27],[.122,.309],[.058,.315],[.018,.276],[0,.215]],.024,.128,c)
 }
 for(let j=0;j<12;j++){
  const a=j*PI/6
  petal(a,[[.347,0],[.71,0]],.042,.105,c)
  petal(a,[[.722,0],[.983,0]],.029,.078,shade)
  // Behind each trefoil a second arch comes up to the perimeter.
  petal(a,[[.696,0],[.81,.033],[.895,.09],[.936,.172],[.938,.251],[.898,.322],[.824,.368],[.724,.377],[.603,.348]],.033,.092,c)
  petal(a,[[.7,0],[.77,.025],[.796,.083],[.789,.131],[.756,.158],[.719,.143],
   [.753,.194],[.747,.245],[.709,.276],[.66,.282],[.697,.313],[.701,.363],[.655,.386],[.598,.349]],.037,.144,light)
 }
}
function allenWestWindow(){
 const stoneLace=0xc4c6ac,buff=0xd4c5a4,rim=0xa45741,glass=0x455963
 at(-14.075,10.028,0,()=>{
  const y=11.658,r=2.068
  B(0,-.093,8.112,4.764,.243,5.925,0x90887f,heritageBrick)
  for(const s of duo)at(s*4.337,-.112,0,()=>{
   B(0,.064,7.891,1.37,.266,4.194,0x4b3729)
   B(0,.217,7.986,1.228,.188,3.94,0x294047,pane,.259)
   collegeArch(1.263,11.283,.685,.304,.169,allenRound,0x938676,heritageBrick,11,
    [[.051,.265,.344,.234,rim,heritageBrick],[0,.06,.435,.114,stoneLace]])
   B(0,.302,7.753,1.665,.372,.171,buff,cornice)
   B(0,.349,9.183,1.368,.208,.161,stoneLace)
   B(0,.31,8.077,.067,.082,1.095,0x342824)
   for(let j of duo){
    B(j*.603,.336,9.209,.093,.135,2.094,stoneLace)
    B(j*.202,.379,9.266,.073,.129,1.034,stoneLace)
    for(let h of duo)overheadBar(j*.21,.381,10.186,j*.209+h*.172,.381,10.528,.073,stoneLace)
    overheadBar(j*.599,.376,10.423,0,.376,10.219,.082,stoneLace)
    overheadBar(j*.595,.352,10.505,j*.355,.352,10.992,.085,stoneLace)
    overheadBar(j*.368,.369,10.965,0,.369,10.579,.076,stoneLace)
   }
   at(0,.302,0,()=>{
    allenBead(0,.076,0,.475,.475,0,TAU,16,.078,stoneLace)
    for(let i=0;i<5;i++){
     const a=TAU*i/5
     allenBead(.252*cos(a),.096,.249*sin(a),.174,.176,a-1.997,a+1.997,6,.054,stoneLace)
    }
   },11.251)
  })
  B(0,.161,8.016,4.296,.224,y+r-8.014,glass,pane,.478)
  B(0,.279,7.915,4.696,.464,.152,buff,cornice)
  B(0,.332,8.301,4.308,.115,.512,0x31424a)
  for(let s of duo)B(s*2.113,.262,8.012,.136,.329,3.674,buff,stone)
  collegeArch(2*r+.076,y,r+.033,.326,.16,allenRound,0x8b7e71,heritageBrick,23,
   [[.035,.299,.372,.208,rim,heritageBrick],[.334,.078,.427,.188,0x884533,heritageBrick]])
  B(0,.372,8.558,4.222,.177,.11,stoneLace)
  for(let j=-3;j<=3;j++){
   const x=.692*j,h=y-sqrt(max(.02,r*r-x*x))
   B(x,.369,7.951,.12,.169,h-7.961,stoneLace)
   if(j!==3){
    let u=x+.346
    allenBead(u,.407,8.989,.336,.257,0,PI,9,.079,stoneLace)
    for(let s of duo){
     overheadBar(u+.328*s,.411,8.728,u+.182*s,.411,9.064,.08,stoneLace)
     overheadBar(u+.336*s,.401,9.017,u,.401,9.487,.093,stoneLace)
    }
    if(abs(j+.5)>1.08)overheadBar(u,.402,9.406,u,.402,y-sqrt(max(.02,r*r-u*u)),.083,stoneLace)
   }
  }
  for(let s of duo)for(let j=0;j<2;j++){
   const x=s*(1.482+j*.283),v=y-sqrt(r*r-x*x)
   overheadBar(s*(1.125+j*.294),.398,9.212,x,.398,v,.108,stoneLace)
   overheadBar(s*(2.076-j*.241),.403,9.229,x,.403,v,.087,stoneLace)
  }
  at(0,.282,0,()=>allenRoseTracery(r),y)
 })
}

// Clock tower. Keep the pier at the north wall, set back from the grass.
// The sectors and four dial hands are geometry. No photographs enter the scene.
function allenBead(x,z,y,w,h,a,b,n,gauge,c){
 for(let j=0;j<n;j++){
  const l=lerp(a,b,j/n),u=lerp(a,b,(j+1)/n)
  overheadBar(x+w*cos(l),z,y+h*sin(l),x+w*cos(u),z,y+h*sin(u),gauge,c)
 }
}
function allenRound(u){return sqrt(max(0,1-u*u))}
function allenClockTower(){
 const red=0x9d5641,light=0xbd7657,pale=0xbcae91,ash=0x91816b,cap=0xb7aa8f,ink=0x292623
 const y=21.761,r=.938
 function dial(){
  // Mineral surround, raised key, blue ring of twelve lights and a six-point star.
  for(let j=-14;j<=14;j++){
   const f=j/14.51,d=allenRound(f)
   B(0,.108,y+1.354*f-.048,2.709*d,.233,.099,pale,stone)
   B(0,.217,y+1.028*f-.036,2.054*d,.131,.076,0x292528)
   B(0,.317,y+r*f-.034,2*r*d,.093,.071,0x253355,bulb,.093)
   if(abs(j)<8){
    const a=j/7.56
    B(0,.367,y+.424*a-.03,.846*allenRound(a),.031,.061,0x637174)
   }
  }
  B(0,.216,y+1.084,.29,.11,.273,0xcebb9b,stone)
  allenBead(0,.238,y,1.365,1.365,0,PI,22,.062,0x998971)
  allenBead(0,.273,y,1.055,1.055,0,TAU,40,.062,0xd5c9ad)
  allenBead(0,.371,y,r,r,0,TAU,38,.065,0x453d36)
  allenBead(0,.389,y,.43,.43,0,TAU,21,.048,ink)
  for(let k=0;k<6;k++){
   const a=TAU*k/6,b=a+TAU/6
   overheadBar(.412*cos(a),.392,y+.412*sin(a),.208*cos(a+PI/6),.392,y+.208*sin(a+PI/6),.028,0x262524)
   overheadBar(.412*cos(b),.395,y+.412*sin(b),.208*cos(a+PI/6),.395,y+.208*sin(a+PI/6),.028,0x262524)
  }
  for(let k=0;k<60;k++){
   const a=TAU*k/60,si=sin(a),co=cos(a)
   if(k%5===0){
    const lo=k%15?.872:.686
    overheadBar(.435*si,.381,y+.435*co,lo*si,.381,y+lo*co,.034,0x4c4539)
   }
   overheadBar(.875*si,.39,y+.875*co,.907*si,.39,y+.907*co,k%5?.021:.034,0xcaad7d)
   if(!(k%15))lettering(.773*si,.411,y+.781*co,k?String(k/5):'12',k?.152:.262,.221,0xe6cf9c)
  }
  B(0,.435,y-.088,.176,.186,.176,0x54452d)
  B(0,.54,y-.047,.092,.031,.093,0xbe9b62)
  const [u,v]=dot(0,.458)
  dials.push([u,v,y+Y,r,A,0x201f25,1])
 }
 function parapet(){
  // Four actual stepped holes. Looking up through the top band reveals the sky.
  B(0,.033,23.578,3.988,.373,.676,0x958770,stone)
  B(0,.222,23.568,4.083,.235,.098,cap,cornice)
  B(0,.195,24.168,3.996,.155,.066,0x82765f)
  for(let s of duo)for(let j=0;j<2;j++){
   const x=s*(.898+.556*j)
   B(x,.242,23.715,.334,.055,.191,0x897960)
   for(let i of duo)B(x+.193*i,.257,23.692,.05,.064,.266,0xa79980)
   allenBead(x,.251,23.906,.193,.171,.0,PI,6,.043,0xafa087)
  }
  for(let k=0;k<9;k++){
   let d=.027+[0,.08,.123,.175,.192,.175,.125,.081,0][k],bot=24.235+.061*k
   let left=-2.007
   for(let x of [-1.685,-1.073,1.073,1.685,2.007+d]){
    B((left+x-d)*.5,-.021,bot,x-d-left+.006,.307,.065,0xa39679,stone)
    left=x+d
   }
  }
  B(0,-.021,24.783,4.107,.389,.084,0x89765e,cornice)
  B(0,.186,23.59,1.066,.277,.954,0xb7a891,stone)
  B(0,.327,23.687,.925,.055,.76,0x96846c)
  B(0,.363,23.739,.848,.049,.664,0xafa186)
  B(0,.237,24.507,1.116,.302,.068,cap,cornice)
  for(let s of duo){
   for(let p of duo){
    overheadBar(.349*s,.387,24.067,.376*s,.387,24.053+.301*p,.026,0x796952)
    overheadBar(.376*s,.388,24.053+.301*p,.201*s,.389,24.059+.223*p,.027,0x796952)
    overheadBar(.201*s,.389,24.059+.223*p,0,.39,24.06+.274*p,.024,0x796952)
   }
  }
  lettering(0,.403,24.055,'1903',.664,.221,0x635640)
  for(let j=-3;j<=3;j++)B(j*.561,.129,23.273,.142,.231,.237,pale,stone)
  for(let j=-2.5;j<3;j++)allenBead(j*.561,.215,23.289,.207,.162,0,PI,7,.043,light)
 }
 at(0,-7.873,0,()=>{
  B(0,0,14.283,4.704,4.772,9.295,red,heritageBrick)
  for(const s of duo)for(const t of duo){
   B(2.173*s,2.197*t,15.316,.489,.484,8.106,0x985540,heritageBrick)
   B(2.195*s,2.205*t,23.239,.455,.488,1.115,0xb6a687,stone)
   B(2.135*s,2.167*t,24.217,.391,.411,.582,0xa3957b,stone)
   B(2.159*s,2.188*t,24.781,.398,.439,.084,0x89765e,cornice)
  }
  for(const h of [16.989,19.887,20.817,21.629,22.455]){
   B(0,0,h,4.878,4.921,h<19?.184:.244,pale,stone)
  }
  edges(4.704,4.772,(l,idx)=>{
   if(idx===2){
    B(0,.035,7.452,4.774,.431,9.642,0x81776e,heritageBrick)
    B(0,.178,15.182,4.827,.328,.268,pale,stone)
    B(0,.241,16.981,4.811,.247,.161,cap,stone)
    for(let x of [-1.702,-.653,.653,1.702]){
     B(x,.269,8.057,.174,.417,6.594,0x766e64,heritageBrick)
     B(x,.284,15.326,.162,.387,1.652,0x81786c,heritageBrick)
    }
    for(let [bot,ht] of [[7.279,2.573],[11.397,2.794],[15.52,1.321]]){
     B(0,.298,bot,1.186,.216,ht,0x553827)
     B(0,.393,bot+.061,1.039,.089,ht-.114,0x454343,66,-.316)
     B(0,.364,bot-.124,1.424,.482,.133,cap,stone)
    }
   }
   for(let j=-1;j<=1;j++)at(j*1.038,.081,0,()=>{
    B(0,.062,17.351,.599,.231,2.207,0x2c2422)
    for(let h=0;h<11;h++)B(0,.183,17.472+h*.161,.592,.132,.074,0x704637)
    B(0,.147,19.144,.606,.102,.433,0x572a21)
    collegeArch(.585,19.14,.351,.226,.17,allenRound,pale,stone,6,[[0,.067,.316,.071,0xcdad8b]])
    B(0,.109,17.33,.822,.361,.106,cap,cornice)
    for(let s of duo)B(s*.423,.211,17.521,.122,.173,2.201,0x884734,heritageBrick)
   })
   B(0,.182,19.731,3.716,.422,.237,pale,stone)
   B(0,.255,20.006,3.953,.324,.092,0xd7c7a5,cornice)
   dial()
   parapet()
  })
  B(0,0,23.518,4.566,4.627,.105,0x756753,roof)
  for(let j of duo)B(j*1.066,.423,23.626,.732,.792,.589,0x5b5652,screenWall)
  pole(0,0,23.579,5.162,.21,.119)
 })
}

// 校内街景中，从大门沿林荫道向南，门厅两侧有一对矮小的砖房。
function allenSideWing(side){
 const ash=0x877e70,red=0xab5340,w=side===1?15.787:15.923,d=9.922
 cover(0,0,w,d)
 B(0,0,0,w+.219,d+.118,.624,0x868377,stone)
 B(0,0,.629,w,d,3.964,ash,fired)
 B(0,0,.646,w+.173,d+.283,.896,red,fired)
 B(0,0,4.187,w+.263,d+.276,.442,red,fired)
 for(let s of duo){
  at(s*w/2,0,H*s,()=>lineOf(3,8.97,(x,u,k)=>{
   B(x,.037,1.725,1.833,.173,2.196,0xdad3b9)
   B(x,.143,1.836,1.639,.111,1.919,0x324557,sash,.278+.154*k)
   B(x,.099,3.903,2.223,.206,.176,red,fired)
   B(x,.144,4.077,1.319,.184,.139,red,fired)
   B(x,.156,1.686,2.016,.322,.145,0xcebe9e,cornice)
  }))
  at(0,s*d*.5,s>0?0:PI,()=>lineOf(7,w-.865,(x,u,k)=>{
   if(k===1&&s===-1){
    B(x,.064,.017,1.883,.237,3.61,0x533d33,screenWall)
    B(x,.34,3.714,2.753,1.053,.202,0xd1bc9f,cornice)
   }else{
    B(x,.122,1.561,1.694,.214,2.17,0x38454b,sash,.163+.147*((k+3)%5))
    B(x,.159,1.492,1.937,.283,.153,0xc8bda3,cornice)
    B(x,.141,3.79,2.046,.209,.191,red,fired)
   }
  }))
 }
 for(let i=0;i<7;i++){
  B(0,0,4.557+i*.264,w+1.011-i*1.115,d+1.033-i*1.458,.281,tint(0x605d54,.96+.024*i),pantile)
 }
 B(0,0,6.395,8.877,.446,.237,0x776d5c,roof)
}

// Sun Hall. X points north and the front faces east across the main lawn.
// The stair tower stands beyond the north end. The opposite end is a hip
// with a paired attic light, not a second tower.
const heritageBrick=68
function jingHall(){
 const firstBox=boxes.length
 const W=37.824,D=17.46,wallTop=19.963
 const brick=0xb56248,clay=0xbe6547,sienna=0xc27551,terra=0xc56945,rub=0x9f4c35
 const blush=0xd68862,soot=0x825844,umber=0x542e24,red=0x7c3c2a,cill=0xc68e68
 const ash=0xb0a58f,cream=0xd0bea4,pale=0xdecdb5,sand=0xc2b29c,dust=0xa39582
 const iron=0x55453e,roofLine=0x725646,light=0xbca58a
 const shallow=u=>sqrt(max(0,1-u*(.674+.326*u)))
 const lancet=u=>1-.355*u-.645*u*u
 const attic=u=>1-.396*u-.604*u*u
 const glass=[0x704942,0x624542,0x81615a,0x866956,0x7d5b50,0x66433a]
 const front=8.73
 function stoneCap(x,z,y,w,d,s=.94){
  B(x,z,y,w,d,.107*s,dust)
  B(x,z,y+.092*s,w+.095,d+.097,.148*s,cream,stone)
  B(x,z,y+.218*s,w+.156,d+.155,.074*s,pale,cornice)
 }
 // Each opening is cut all the way through the exterior skin. The glass is
 // behind the arch, so the same reveals remain visible from an acute angle.
 function lightBay(level,span,ix,side){
  let y=[1.202,5.614,10.407,15.591][level],h=[2.225,3.197,3.184,2.811][level]
  let w=min(span-.843,[2.164,2.31,2.263,2.191][level]),b=w/2
  const n=level===1?4:level===3?6:7
  const rise=[0,.423,.847,.833][level],crown=y+h-rise,top=y+h
  const seed=19*side+ix*17+level*11+21,wood=seed%3===0?0x77402f:0x703726
  const near=side===0||side===3
  const profile=level===1?shallow:level===3?attic:lancet
  for(let s of duo){
   B(s*(span+w)*.25,-.237,y,(span-w)*.5+.005,.475,h+.011,brick,heritageBrick)
   B(s*(b+.024),-.168,y,.094,.386,h-rise+.033,0xa6563c,heritageBrick)
   B(s*(b-.037),-.249,y,.086,.178,h-rise+.046,wood)
   if(level){
    B(s*(b+.112),-.021,y,.189,.182,h-rise+.012,clay,heritageBrick)
    B(s*(b+.104),.037,y+h-rise-.098,.237,.145,.16,sienna)
    if(near)B(s*(b-.137),-.261,y,.046,.109,h-rise,0x613327)
   }
  }
  B(0,-.342,y,w,.158,h,glass[seed%6],66,-(.087+(seed*31%94)*.009))
  B(0,-.212,y,w,.17,.083,wood)
  B(0,-.198,y+.023,.078,.167,h-.042,red)
  B(0,-.206,y+h*(level===0?.716:.694),w-.012,.148,.084,wood)
  if(near){
   for(let s of duo)B(s*w*.251,-.248,y+.034,.035,.078,h-.266,wood)
   B(0,-.236,y+.325*h,w-.013,.129,.037,wood)
   if(level===1&&ix%3===2){
    B(0,-.14,y+h*.49,.193,.051,.088,iron)
    B(.064,-.09,y+h*.49,.056,.097,.159,0x8b7050)
   }
  }
  if(level){
   const ledge=level===3?0xc98160:0xd27d51
   collegeArch(w,crown,rise,-.231,.471,profile,clay,heritageBrick,n,[
    [0,.244,.032,.19,ledge,heritageBrick],...(near?[[.243,.101,.081,.177,level===1?0x955033:rub]]:[])
   ])
   B(0,.013,y-.151,w+.297,.509,.152,level===3?cream:cill,stone)
   B(0,.036,y-.066,w+.41,.565,.091,level===3?pale:0xe0ad80,cornice)
   if(near)B(0,.004,y-.202,w+.163,.337,.063,0xa96a4c)
  }else{
   B(0,-.238,top-.068,w+.021,.284,.087,wood)
   B(0,.086,top-.011,w+.31,.434,.372,sand,stone)
   B(0,.145,top+.314,w+.655,.51,.145,cream,stone)
   B(0,.183,top+.439,w+.759,.559,.097,pale,cornice)
   for(let s of duo){
    B(s*(b+.044),.052,top-.218,.207,.259,.233,0xb89f81,stone)
    B(s*(b+.016),.023,y,.125,.237,h-.214,brick,heritageBrick)
   }
   B(0,-.003,y-.165,w+.438,.43,.178,0xce845e,stone)
   B(0,.065,y-.062,w+.473,.512,.077,0xdd906b,cornice)
  }
 }
 function wallStrip(span,num,side,offset=0){
  B(0,-.165,.022,span,.68,.797,brick,heritageBrick)
  B(0,-.209,.808,span,.547,.405,brick,heritageBrick)
  B(0,-.124,.036,span+.021,.767,.131,dust,stone)
  for(let [bot,top] of [[3.424,5.615],[8.803,10.411],[13.578,15.596],[18.396,wallTop]])
   B(0,-.241,bot,span,.487,top-bot+.006,brick,heritageBrick)
  const unit=span/num
  for(let j=0;j<num;j++){
   at(unit*(j+.5)-span/2,0,0,()=>{
    for(let i=0;i<4;i++)lightBay(i,unit,j+offset,side)
   })
  }
  // The pale frieze below the attic has narrow, individually cut dentils.
  for(let [y,h,d,c,k] of [
   [4.181,.153,.307,0x9b6145,stone],[4.312,.376,.381,sand,stone],[4.68,.184,.596,pale,cornice],
   [9.545,.113,.18,sienna,heritageBrick],[9.662,.127,.222,0xa8593b,heritageBrick],
   [14.01,.113,.254,soot],[14.119,.121,.441,sand],[14.227,.712,.461,0xc6b39a,stone],
   [14.937,.119,.56,ash],[15.037,.204,.681,cream,cornice],[15.246,.089,.416,soot],
   [19.031,.105,.276,0xa46648],[19.293,.12,.379,ash,stone],[19.406,.138,.437,dust,stone],
   [19.539,.126,.588,cream,cornice],[19.662,.244,.686,roofLine],[19.891,.076,.744,0x503c34]
  ])B(0,d*.333-.088,y,span+.044,d,h+.006,c,k||0)
  for(let j=0;j<5*num;j++){
   let x=(j+.5)*unit/5-span/2
   B(x,.143,19.074,.326,.314,.273,sand,stone)
   if(side===0||side===3)B(x,.184,14.781,.313,.331,.193,0xdbc8ab)
  }
  for(let j=0;j<=num;j++){
   let x=j*unit-span/2
   for(let [y,h,d,c] of [[.13,4.069,.421,0xb96143],[4.779,9.278,.592,0xc76c44],[15.204,3.943,.433,0xc16d4a]]){
    B(x,.078,y,.619,d,h,c,heritageBrick)
    for(let s of duo)B(x+s*.296,.091,y,.184,d*.73,h-.024,clay,heritageBrick)
   }
   B(x,.112,4.907,.72,.546,.113,cill,stone)
   B(x,.171,5.018,.642,.471,.199,sienna)
   B(x,.118,13.723,.691,.578,.301,sienna,heritageBrick)
   B(x,.061,14.312,.482,.633,.707,0xc8bbaa,stone)
   B(x,.196,18.857,.697,.421,.271,sienna,heritageBrick)
  }
 }
 function wastePipe(){
  B(0,.535,.327,.132,.13,19.088,0x70594a)
  B(-.04,.59,.414,.042,.046,18.992,0x958675)
  B(0,.517,19.233,.268,.272,.332,0x624f43)
  for(let j=0;j<7;j++){
   B(0,.481,1.155+2.791*j,.188,.297,.122,0x58453a)
   B(0,.236,1.139+2.791*j,.123,.363,.178,iron)
  }
  overheadBar(0,.524,.433,0,.772,.157,.147,0x5d4537)
 }
 cover(0,0,W,D)
 B(0,0,.038,W-.918,D-.917,wallTop-.058,rub,heritageBrick)
 const centre=3.597,wing=W/2-centre
 for(let s of duo){
  at((W*.5+centre)*s/2,front,0,()=>wallStrip(wing,4,0,s<0?0:4))
  at((W*.5+centre)*s/2,-front,PI,()=>wallStrip(wing,4,2,s<0?0:4))
  at(s*W*.5,0,H*s,()=>wallStrip(D,4,s===1?1:3))
  for(let q of duo){
   let x=s*(W/2-.126),z=q*(front-.079)
   B(x,z,.017,.763,.813,19.882,0xba6548,heritageBrick)
   B(x,z,.046,.861,.929,.892,ash,stone)
   for(let y of [4.502,14.936,19.443])stoneCap(x,z,y,.89,.88)
   at(s*(W/2-.648),q*front,q===1?0:PI,wastePipe)
   at(s*3.963,q*front,q===1?0:PI,wastePipe)
  }
 }
 // The central west bay is a shallow projection, in line with the enlarged dormer.
 B(0,-8.452,.009,centre*2,1.409,19.813,brick,heritageBrick)
 at(0,-9.575,PI,()=>wallStrip(centre*2,2,2,9))
 // The upper pair of lights shares a banded relieving arch. The centre
 // spandrels are stone, while the end tower has red brick blind recesses.
 function pairedLights(end){
  const redStone=j=>floor((j+1)/3)%2?0x91432d:0xe5d9be
  let badge=end?0xc77c58:0xd8c6a6
  B(0,.069,11.731,4.393,.169,7.918,0x9a503d,heritageBrick)
  for(let s of duo){
   for(let i=0;i<10;i++){
    B(s*1.974,.226,11.82+.753*i,.414,.359,.747,i%2?0x974b34:0xdfcfae,i%2?heritageBrick:stone)
   }
   B(s*1.719,.15,11.864,.179,.269,7.48,0xba6043,heritageBrick)
   for(let [y,h] of [[12.23,2.193],[16.881,2.218]]){
    let x=.847*s
    B(x,.176,y,1.535,.174,h,end?0x664335:0x8e6054,66,s>0?-.336:-.221)
    B(x,.271,y+h*.654,1.59,.136,.113,woodColour)
    B(x,.258,y,.063,.149,h,0x87442e)
    B(x,.291,y-.164,1.714,.375,.186,cill,stone)
    if(y>16){
     at(x,0,0,()=>collegeArch(1.574,y+h-.357,.387,.266,.176,shallow,0xb15e46,heritageBrick,5,[[0,.181,.334,.141,blush]]))
    }else B(x,.217,y+h-.023,1.674,.313,.182,0xcd7854,heritageBrick)
   }
  }
  B(0,.239,11.793,.193,.26,3.028,0xc3684a,heritageBrick)
  B(0,.269,16.859,.187,.27,2.417,0xc16a46,heritageBrick)
  B(0,.237,14.49,3.546,.304,.296,badge,stone)
  B(0,.296,16.541,3.678,.369,.323,badge,stone)
  if(!end)at(0,.172,0,sunStonePanels,14.781)
  else for(let i=0;i<8;i++)B(-1.38+.393*i,.202,14.81,.338,.24,1.698,0xbc8058,heritageBrick)
  const ogee=u=>1-.198*u-.802*u*u
  for(let j=0;j<17;j++){
   const u=(j+.54)/17,l=ogee(u)*3.556
   B(0,.114,19.026+.185*j,l,.143,.188,j%3===0?0xcba68b:0xcc8f6a,stone)
  }
  collegeArch(3.555,19.172,3.018,0,0,ogee,clay,heritageBrick,21,[
   [0,.422,.292,.372,redStone,stone],[.422,.149,.179,.371,rub,heritageBrick]
  ])
  // Two trefoils beneath a lozenge, between the timber transoms and the pointed head.
  for(let s of duo){
   at(s*.854,0,0,()=>collegeArch(1.57,19.09,1.014,0,0,lancet,0,0,9,[[0,.186,.271,.179,rub,stone]]))
   overheadBar(s*.028,.261,19.093,s*1.417,.261,20.619,.127,0xe7d0a9)
   overheadBar(s*.001,.288,21.776,s*.856,.288,20.813,.148,0x8c543d)
   overheadBar(s*.856,.288,20.813,s*.027,.288,19.842,.15,0x975237)
  }
  for(let j=-3;j<=3;j++){
   const w=.171*(4.239-abs(j))
   B(0,.29,20.768+.151*j,w,.089,.165,0xb76a52+(j%2?0x080705:0),stone)
  }
 }
 const woodColour=0x783e2c
 function parapet(w,d,y,h=.84,outer=false){
  edges(w,d,(l,k)=>{
   const count=max(3,round(l/(outer?1.481:1.376)))
   B(0,-.073,y-.555,l,.303,.579,clay,heritageBrick)
   B(0,.008,y-.114,l+.141,.383,.111,sienna,cornice)
   for(let j=0;j<count;j++){
    let x=-l/2+(j+.5)*l/count,ww=l/count*.562
    B(x,-.101,y-.047,ww,.564,h,clay,heritageBrick)
    B(x,-.093,y+h-.137,ww+.136,.617,.153,outer?0xd28b62:0xdba579,stone)
    B(x,-.082,y+h-.003,ww+.206,.702,.085,cream,cornice)
    for(let side of duo){
     B(x+side*ww*.32,.111,y-.601,.135,.244,.726,0xcc7551,heritageBrick)
     B(x+side*ww*.321,.153,y-.557,.137,.236,.119,rub)
    }
    B(x,.112,y-.749,.306,.192,.228,terra,heritageBrick)
    B(x,.139,y-.871,.156,.161,.166,sienna)
   }
  })
 }
 function turret(w,d,y,end){
  B(0,.003,y-.173,w-.137,d-.145,.191,0xb67d68,stone)
  B(0,0,y-.06,w-1.336,d-1.171,.155,0x92756b,roofFelt)
  for(let s of duo){
   B(s*(w/2-.69),-.157,y+.057,.152,d-1.279,.104,0xb59984)
   B(0,s*(d/2-.749),y+.057,w-1.265,.153,.098,0xcbac88)
   for(let j=0;j<3;j++)B((j-1)*1.269,s*1.049,y+.073,1.233,1.968,.044,0x79564b,roofFelt)
  }
  parapet(w,d,y,.846)
  for(let s of duo)for(let t of duo){
   let x=s*(w/2-.256),z=t*(d/2-.224)
   B(x,z,.08,1.037,1.078,y+.786,sienna,heritageBrick)
   B(x,z,.011,1.297,1.374,.933,sand,stone)
   stoneCap(x,z,.928,1.271,1.277)
   for(let l of [18.835,19.268,19.713])B(x,z,l,1.098,1.132,.452,cream,stone)
   for(let [a,b] of [[.34,.48],[.48,.326]]){
    B(x+s*a,z+t*b,1.171,.346,.343,17.641,0xc76342,heritageBrick)
    B(x+s*a,z+t*b,20.156,.345,.35,y-19.785,0xc76c4b,heritageBrick)
    B(x+s*a,z+t*b,18.782,.371,.379,1.396,0xd7c7b0,stone)
   }
   B(x,z,y+.442,1.173,1.201,.312,terra,heritageBrick)
   stoneCap(x,z,y+.747,1.277,1.45)
   B(x,z,y+1.019,1.068,1.176,.285,0xbfaa8b,stone)
   B(x,z,y+1.28,1.199,1.234,.155,pale,cornice)
  }
 }
 function tower(end){
  let w=end?6.259:7.266,d=end?6.33:7.215,y=end?24.161:24.118
  // The square stair tower and entrance tower overhang different alignments.
  cover(0,0,w,d)
  B(0,0,.019,w,d,y-.044,brick,heritageBrick)
  B(0,0,.019,w+.199,d+.226,.889,ash,stone)
  for(let s of duo){
   at(s*w/2,0,H*s,()=>{
    B(0,.074,.969,d-.946,.186,22.881,clay,heritageBrick)
    for(let h of [4.474,14.323,18.931]){
     B(0,.133,h,d-.376,.334,.346,h===18.931?cream:sienna,stone)
     B(0,.131,h+.336,d-.33,.424,.149,h===18.931?pale:cill,cornice)
    }
    for(let r of [0,1,2,3]){
     let bottom=[1.633,5.674,10.909,15.373][r]
     for(let t of duo){
      B(t*.973,.146,bottom,1.413,.159,2.728,0x834634,heritageBrick)
      B(t*.973,.199,bottom+.21,1.159,.113,2.327,r===3?0x755448:0xa4543c,r===3?66:heritageBrick,-.415)
      B(t*.973,.224,bottom-.069,1.654,.337,.202,0xd48458,stone)
      B(t*.988,.192,bottom+2.623,1.493,.249,.187,0xd48661)
     }
    }
    for(let j=-1;j<=1;j++){
     let x=j*1.33
     B(x,.159,20.127,.614,.199,1.668,rub)
     B(x,.235,20.212,.402,.062,1.416,0x653d35)
     B(x,.173,21.736,.867,.328,.204,blush,stone)
    }
   })
  }
  turret(w,d,y,end)
  at(0,d*.5,0,()=>{
   if(end){
    B(0,.033,1.06,4.62,.19,10.99,terra,heritageBrick)
    for(let j=0;j<2;j++){
     let y=1.672+j*5.31
     for(let t of duo){
      B(t*.89,.15,y,1.42,.126,3.442,0x5b4143,66,-.361)
      B(t*.89,.19,y+1.908,1.478,.115,.173,0x7c3825)
      at(t*.89,0,0,()=>collegeArch(1.506,y+2.901,.615,.238,.135,lancet,clay,heritageBrick,5,[[0,.179,.293,.106,sienna,heritageBrick]]))
     }
     B(0,.214,y-.198,3.953,.494,.212,ash,stone)
    }
   }else{
    B(0,.007,.21,4.519,.01,10.127,0x99513b,heritageBrick)
    at(0,.024,0,sunEntryDoors)
   }
   pairedLights(end)
  })
 }
 at(0,11.341,0,()=>tower(false))
 at(18.881,8.926,0,()=>tower(true))
 // The porch has three genuinely open entrances. There is no wall or
 // collision proxy across any opening. The red double door sits behind it.
 function court(){
  const dx=3.056,dz=3.139,th=1.814,R=3.972,start=5.134,vault=start+R
  const hTop=11.013
  const arch=u=>1-.192*u-.808*u*u
  soft(0,0,7.971,8.253,0,.754)
  B(0,.019,.005,8.195,8.306,.094,0xb3a794,stone)
  for(let i=-2;i<=2;i++)for(let j=-3;j<=3;j++){
   let col=[0xb6aa94,0xc3b4a0,0xbcae97,0xb5ab97][(i*i+3*j*j+i+9)%4]
   B(i*1.582,j*1.156,.083,1.563,1.14,.046,col,stone)
  }
  for(let s of duo)for(let t of duo){
   const x=s*dx,z=t*dz
   cover(x,z,th,th)
   B(x,z,.074,th,th,10.47,0xb65b40,heritageBrick)
   B(x,z,.031,2.036,2.031,.926,cream,stone)
   B(x,z,.932,2.058,2.048,.174,0xcebba1,stone)
   B(x,z,1.097,1.946,1.956,.135,0xb6a58e)
   // Stepped plan on each pier; two outer buttresses taper into each corner.
   function shoulders(){
    B(0,.93,.057,.818,.787,1.036,0xd9c8a9,stone)
    B(0,.951,1.077,.736,.735,3.677,sienna,heritageBrick)
    for(let q of duo){
     B(q*.328,.885,1.004,.19,.497,3.768,terra,heritageBrick)
     B(q*.267,.801,5.406,.207,.512,3.125,clay,heritageBrick)
    }
    B(0,.84,5.296,.547,.669,3.612,sienna,heritageBrick)
    B(0,.739,9.226,.521,.491,1.536,terra,heritageBrick)
    for(let y of [4.621,8.431]){
     B(0,.978,y,.895,.896,.162,dust,stone)
     for(let j=0;j<9;j++){
      const b=1-j/10
      B(0,.758+.229*b,y+.133+.084*j,.73+.144*b,.448+.459*b,.098,tint(cream,.936+.006*j),stone)
     }
    }
   }
   if(t===1)at(x+.287*s,z,0,shoulders)
   at(x,z+t*.285,s*H,shoulders)
   B(x+s*.548,z+t*.561,.053,.918,.951,1.176,sand,stone)
   B(x+s*.675,z+t*.652,1.126,.57,.576,8.757,0xc66c48,heritageBrick)
   B(x+s*.691,z+t*.699,9.11,.78,.774,.281,cill,stone)
   B(x+s*.691,z+t*.699,9.361,.879,.819,.157,blush)
  }
  edges(dx*2,dz*2,(l,k)=>{
   if(k===2)return
   const w=l-th
   // A continuous shadow gap lies between the three courses of moulded red brick.
   collegeArch(w,start,R,0,th-.013,arch,0xa34b34,heritageBrick,20,[
    [0,.146,.869,.291,0xbc6246,heritageBrick],[.144,.102,.947,.202,0x813a2d],
    [.246,.13,.97,.293,0xca6c48,heritageBrick],[.376,.102,.959,.187,rub],
    [.477,.15,1.033,.224,0xcd7151,heritageBrick],[.632,.084,.884,.227,0x995135],
    [0,.153,-.877,.171,sienna,heritageBrick],[.142,.168,-.909,.103,0x904330]
   ])
   for(let s of duo){
    for(let [offset,b,z,d,c] of [[.063,.155,.887,.298,clay],[.201,.105,.974,.207,0x803c2c],
       [.312,.141,.974,.293,0xcb7450],[.438,.094,.977,.188,0x9b5039],[.558,.161,1.032,.224,sienna],[.084,.166,-.856,.15,terra]]){
     let x=(w/2+offset)*s
     B(x,z,1.05,b,d,start-1.044,c,heritageBrick)
     B(x,z,.129,b+.022,d+.102,.962,sand,stone)
     B(x,z,5.031,b+.041,d+.067,.179,cill,stone)
    }
    B(s*(w*.5+.403),.945,.024,1.127,.516,1.091,cream,stone)
    B(s*(w*.5+.419),.958,1.085,1.084,.548,.091,pale,cornice)
    B(s*2.244,.921,8.312,.414,.269,1.15,0x944331,heritageBrick)
    B(s*2.244,.957,8.406,.279,.224,.87,sienna,heritageBrick)
    B(s*2.244,1.037,8.664,.197,.103,.333,0xbd7a5c)
   }
   B(0,-.007,vault-.013,w+.006,th,1.723,clay,heritageBrick)
   for(let [y,h,d,c] of [[9.847,.11,.139,rub],[9.946,.131,.233,blush],[10.102,.217,.27,0x9a5038],[10.321,.113,.431,sienna],[10.421,.118,.492,0x845135],[10.524,.112,.565,cill]]){
    B(0,.854+d*.431,y,l+th+.343,d,h+.022,c,cornice)
   }
   for(let j=-6;j<=6;j++){
    const x=j*.582
    B(x,.977,9.548,.307,.257,.412,0xd17452,heritageBrick)
    B(x,1.027,9.504,.172,.223,.306,terra,heritageBrick)
    B(x,1.097,10.074,.316,.296,.244,0xc66944)
    B(x,1.137,10.169,.348,.27,.136,0xd1825c)
   }
  })
  // Four diagonal ribs and the central hanging lamp are visible when looking up.
  B(0,0,10.318,8.054,8.117,.719,0xbf6a48,heritageBrick)
  B(0,0,10.238,5.048,5.044,.152,0x98705d,stone)
  for(let s of duo)for(let t of duo){
   let x=2.746*s,z=2.781*t
   overheadBar(x,z,8.31,.696*x,.696*z,9.536,.229,cill)
   overheadBar(.696*x,.696*z,9.536,0,0,10.164,.201,cill)
  }
  B(0,0,9.618,.071,.078,.728,iron)
  B(0,0,9.463,.558,.561,.181,0x553f35)
  B(0,0,9.163,.343,.375,.339,0xe5c798,bulb)
  B(0,0,9.104,.395,.418,.083,iron)
  B(0,0,10.951,7.832,7.927,.104,0x947c6e,roofFelt)
  parapet(7.799,7.978,11.096,.684,true)
  for(let s of duo)for(let t of duo){
   let x=s*3.624,z=t*3.699
   B(x,z,10.487,.782,.748,1.512,0xbb6944,heritageBrick)
   stoneCap(x,z,11.859,.976,.97,.938)
  }
 }
 at(0,18.867,0,court)
 // Under the vault only scattered skylight reaches the back wall. Bake this
 // soft light into the enclosed bricks once, without another GPU shadow pass.
 for(let i=firstBox;i<boxes.length;i+=11){
  let dx=boxes[i]-X,dz=boxes[i+1]-Z,y=boxes[i+2]-Y
  let x=abs(dx*aa-dz*bb),z=dx*bb+dz*aa
  if(x>=4.057||z<14.936||z>22.902||y>10.454||boxes[i+7]===bulb)continue
  let side=ease(clamp((4.04-x)/1.954,0,1)),front=ease(clamp((22.918-z)/1.713,0,1))
  let dim=min(side,front)*(.397+.207*clamp((y-2.3)/7.1,0,1))
  if(z<15.631)dim+=.137*(1-dim)
  if(y<.244)dim*=.74
  boxes[i+6]=tint(boxes[i+6],1-dim)
 }
 sunSlateRoof(W,D,wallTop)
 sunHallIvy()
}

// The ridgeline stops before the end walls. Two eastern dormers face the lawn,
// three face the west yard, and a smaller twin light faces south beside a flue.
function sunSlateRoof(W,D,y){
 const slate=0xc63744,scarlet=0xd74655,lead=0xd47573,cap=0xed8987,dark=0x842934
 const brick=0xb56045,cream=0xdbc7a6,sand=0xbfa990,timber=0x71342d
 const w=W+1.447,d=D+1.265,run=8.576,fall=5.326,off=w*.5-run
 B(0,0,y-.088,w-.079,d-.083,.164,0x75453c)
 let n=28
 for(let i=0;i<n;i++){
  let r=i/n,k=r*run
  B(0,0,y+i*fall/n,w-2*k,d-2*k,fall/n+.014,tint(slate,.936+.088*r+.031*cos(i*.779)),pantile)
 }
 B(0,0,y+fall,off*2+1.256,d-run*2-.263,.196,scarlet,pantile)
 B(0,0,y+fall+.164,off*2+.938,.317,.185,0xe46467)
 for(let s of duo){
  B(0,s*(d/2-.064),y-.103,w,.229,.244,0x6f3a32)
  B(s*(w/2-.066),0,y-.134,.228,d,.281,0x764538)
  for(let t of duo){
   overheadBar(off*s,t*.442,y+fall+.244,(w*.5-.153)*s,(d*.5-.217)*t,y+.081,.164,0xe75f64)
   B(s*(w/2-.554),t*(d/2-.561),y-.06,.879,.867,.353,sand,stone)
   B(s*(w/2-.534),t*(d/2-.53),y+.266,1.044,1.019,.171,cream,cornice)
  }
  for(let x of [-14.651,-7.188,0,7.188,14.651])overheadBar(x,s*.548,y+fall+.15,x,s*(d/2-.182),y+.192,.082,lead)
 }
 function lantern(width,deep,lo,mid=false,south=false){
  const h=south?1.981:2.27,th=lo+h,b=width/2
  B(0,-deep/2,lo-.278,width,deep,h+.289,0xb03941,heritageBrick)
  B(0,-.017,lo-.068,width+.195,.297,.201,0xe46053)
  for(let s of duo){
   let x=s*width*.22,g=width*.389
   B(x,.062,lo+.072,g,.129,h-.215,south?0x342828:0x634544,66,-.632+s*.129)
   B(x,.132,lo+h*.68,g,.084,.109,timber)
   B(x,.131,lo+.063,.084,.111,h-.198,timber)
   B(x,.117,lo+.048,g+.098,.191,.141,lead)
   B(s*b*.872,.092,lo,.226,.252,h,0xc24644)
   B(s*(b+.033),-1.313,lo+.289,.131,1.412,h-.561,0xa04946,66,-.334)
  }
  if(south){
   at(-.884*width*.451,.078,-1.165,()=>{
    for(let t of [0,.47,.957])B(t,.054,lo+.179,.059,.093,h-.266,cream)
    for(let i=0;i<4;i++)B(.485,.054,lo+.199+i*(h-.375)/3,1.007,.088,.065,cream)
   })
  }
  B(0,.069,lo,.287,.25,h+.104,scarlet)
  const ht=mid?1.528:1.185
  for(let k=0;k<9;k++){
   let u=k/9
   B(0,-deep*.5+.018,th+k*ht/9,(width+.716)*(1-.944*u),deep+.817,ht/9+.017,
    k?0xda414d:dark,pantile,1)
  }
  B(0,-deep*.5+.009,th+ht-.023,.233,deep+1,.187,lead)
  for(let s of duo){
   overheadBar(0,.409,th+ht+.088,s*(b+.361),.409,th+.09,.134,0xf27576)
   overheadBar(0,.417,th+ht-.046,s*(b+.282),.417,th-.018,.135,0x963034)
  }
 }
 for(let s of duo){
  at(9.839*s,7.131,0,()=>lantern(4.148,5.95,y+1.311))
  at(9.682*s,-7.1,PI,()=>lantern(4.166,5.771,y+1.317))
 }
 at(0,-9.371,PI,()=>lantern(6.398,8.463,y+1.044,true))
 at(-17.236,.023,-H,()=>lantern(4.713,5.66,y+1.407,false,true))
 function flue(x,z,w,d,top){
  B(x,z,y+.087,w,d,top-y-.154,0xc3633d,heritageBrick)
  for(let s of duo)B(x+s*w*.38,z,y+.218,.232,d+.157,top-y-.49,0xd97950,heritageBrick)
  B(x,z,top-.35,w+.232,d+.169,.244,cream,stone)
  B(x,z,top-.133,w+.38,d+.3,.206,0xdbc6aa,cornice)
  B(x,z,top+.013,w-.306,d-.219,.089,0x483531)
 }
 flue(-18.021,2.861,.991,.879,24.976)
 flue(-11.503,-7.786,.953,.607,22.363)
 flue(2.844,5.423,1.408,2.411,25.987)
}

// Hand-drawn strokes for the four raised characters. X runs left-to-right on each face.
const tabletInk={
 '學':[
  [[10,2],[6,4],[4,4]],[[4,4],[5,13]],[[5,7],[9,6.6]],[[5,10.4],[9,10]],
  [[12,3],[19,7]],[[18.4,1.5],[16,4.6],[12,7]],[[12.4,8.4],[19,12]],[[18.4,7.9],[15.6,10.6],[11.7,12.5]],
  [[22,3.1],[27,2.4],[26,12.5]],[[22,6.8],[26,6.4]],[[22,10],[26,9.7]],
  [[3,13.8],[1.8,18]],[[3,14.9],[12,14],[25,13.3],[30,13.5],[27,16.5]],
  [[9,18.2],[21.5,17],[16,21]],[[14,20.5],[16,22.5],[16.8,26],[16.1,29.5],[15.1,30.3],[11.3,28.4]],
  [[4.5,23.8],[8,23.6],[19.4,22.6],[27.3,22.5]]
 ],
 '大':[
  [[4.2,13.4],[6,13.8],[17,12.7],[25.5,11.6],[27.4,12]],
  [[14.4,2.3],[16.3,3.6],[16,10.7],[14.8,17.4],[12.7,22.1],[9.2,26],[5.4,28.1],[2.9,29.2]],
  [[16.1,13.3],[19.5,18.7],[23.8,24.1],[28.5,27.8],[30.3,28.3],[26.5,28.1],[22.4,23.9]]
 ],
 '吳':[
  [[10.7,3],[12,10.1]],[[11.7,3.6],[21.6,2.5],[23,3.7],[21.3,9.1]],
  [[12.2,9.3],[22.6,8.6]],[[6.4,8.5],[7.2,9.4],[7.2,15.2],[17.1,13.7],[24.6,13.3],[23.3,18.4]],
  [[3.3,20.1],[13.8,19.4],[26.8,18.8],[29,19.1]],
  [[16.6,14.8],[15.4,20.7],[13.3,24.3],[9.6,27.5],[4,30]],
  [[16.5,20.1],[20.4,23.1],[24.8,27.5],[29.7,29.3],[26.8,29.1],[24,27.6]]
 ],
 '東':[
  [[5.1,7.5],[7.5,7.6],[17,6.4],[26.3,5.4]],[[6.8,11.3],[8.8,21.1]],
  [[7.6,11.9],[22.9,10.1],[25.6,10.5],[23.9,18.1],[23.2,19.6]],
  [[9.3,15.9],[23.8,14.3]],[[9,20],[22.9,18.4]],
  [[15,1.4],[16.4,2.6],[16,18.7],[16.2,30.3]],
  [[14.5,20.3],[11.3,23.9],[6.7,27.1],[2.3,29.1]],
  [[17.4,20],[22.2,23.6],[26,26.1],[30.2,27.6],[26.6,27.9],[23.8,26.4]]
 ]
}
const letterRuns=new Map()
function inkPixels(char){
 if(letterRuns.has(char))return letterRuns.get(char)
 const n=40,g=canvas(n).getContext('2d',{willReadFrequently:true})
 if(tabletInk[char]){
  g.scale(n/32,n/32);g.lineCap='round';g.lineJoin='round'
  for(let stroke of tabletInk[char]){
   let a=stroke[0],b=stroke[stroke.length-1]
   g.lineWidth=char==='大'?2.43:char==='學'?1.73:2.09
   g.beginPath();for(let [x,y]of stroke)g.lineTo(x,y);g.stroke()
   if(b[0]-a[0]>6){g.beginPath();g.ellipse(b[0]-.42,b[1]-.11,1.66,g.lineWidth*.657,.23,0,TAU);g.fill()}
  }
 }else{
  g.font='bold 36px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif'
  g.textAlign='center';g.textBaseline='alphabetic'
  let m=g.measureText(char)
  g.fillText(char,n/2,(n+m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)
 }
 const pixels=g.getImageData(0,0,n,n).data,runs=[]
 for(let y=0;y<n;y++)for(let x=0;x<n;){
  let l=x
  while(x<n&&pixels[(y*n+x)*4+3]>94)x++
  if(x>l)runs.push([((l+x)/2-n/2)/n,(n/2-y-.5)/n,(x-l)/n,1/n])
  x++
 }
 letterRuns.set(char,runs);return runs
}
function raisedLine(x,z,y,text,w,h,c,k=0,depth=.091){
 let advance=w/text.length
 for(let [i,char] of Array.from(text).entries())for(let [u,v,a,b]of inkPixels(char))
  B(x+(i-(text.length-1)*.5)*advance+u*h,z,y+v*h,a*h,depth,b*h*1.008,c,k,.71)
}
// 东吴大学旧门。由北侧正视图量取拱洞、柱宽、边门和檐线的比例。
function oldGate(){
 const plaster=0xf9f6eb,warm=0xede9db,line=0xded6c6,rock=0xc4bcac,cap=0xb9b1a7
 const W=4.991,R=2.476,V=4.724
 function opening(x,w,y,h,d,band){
  at(x,0,0,()=>{
   at(0,0,0,()=>vault(w,h,d,plaster,wall,19),y)
   for(const s of duo)at(0,s*(d/2+.017),0,()=>{
    archTrim(w,h,band,.081,line,wall,21)
   },y)
   for(const s of duo)B(s*(w*.5+band*.48),0,.025,band,d+.101,y,line)
   eastWuGrille(w,y,h,x===0)
  })
 }
 B(0,0,V+R,8.122,.927,2.788,plaster,63,-9.894)
 opening(0,W,V,R,.935,.075)
 for(let s of duo){
  const x=3.303*s
  B(x,0,.491,1.6,1.204,9.409,plaster,63,-7.371)
  B(x,0,0,1.719,1.343,.772,rock,stone)
  B(x,0,.77,1.752,1.373,.101,line,cornice)
  B(x,0,7.293,1.651,1.345,.152,warm)
  B(x,0,7.436,1.732,1.523,.13,line,cornice)
  B(x,0,7.564,1.883,1.637,.26,plaster)
  B(x,0,7.819,1.948,1.76,.12,warm,cornice)
  for(let j=0;j<4;j++)B(x,0,9.421+j*.129,1.62+j*.115,1.333+j*.169,.131,j%2?plaster:warm,cornice)
  const a=s*7.198
  B(a,0,0,1.185,.882,6.139,plaster,63,-6.117)
  B(a,0,0,1.254,.983,.675,rock,stone)
  B(a,0,.673,1.31,1.099,.098,line,cornice)
  B(s*5.353,0,4.82,2.534,.847,1.385,plaster,63,-6.093)
  opening(s*5.353,2.511,3.583,1.241,.855,.074)
  B(s*5.914,0,6.027,3.827,1.037,.204,warm,cornice)
  B(s*5.977,0,6.23,3.93,1.154,.162,plaster,cornice)
  // 抹灰的内凹弧形肩线。
  for(let j=0;j<13;j++){
   const h=1.397*(1-j/12.88)**2.14,t=(4.149+j*.144)*s
   B(t,0,6.389,.151,.731,max(.036,h),plaster)
   B(t,0,6.349+h,.154,.969,.118,warm,cornice)
  }
 }
 for(let j=0;j<3;j++)B(0,0,9.809+j*.126,8.448+j*.23,1.491+j*.207,.132,j===2?cap:warm,cornice)
 // 题额正背各有自己的边线和字号。
 B(0,.49,7.927,4.761,.08,1.348,0xc3bcb0)
 for(let v of duo){
  B(0,v*.51,7.773,4.878,.15,.079,0xb9b4a4)
  B(0,v*.52,7.843,4.882,.153,.051,warm)
  B(0,v*.542,9.318,4.842,.169,.094,warm,6)
  for(let j=0;j<3;j++)B(0,v*(.565+j*.038),9.428+j*.132,5.038,.214,.083,j===0?0xd6cfc1:plaster,cornice)
 }
 for(let u of duo){
  B(u*3.303,0,.11,1.747,1.357,.55,0xe0dacb,63,-.842)
  B(u*3.303,0,.057,1.756,1.363,.112,0x958d80,stone)
  B(u*3.303,0,.644,1.751,1.381,.111,warm)
  for(let v of duo){
   B(u*3.303,.621*v,7.064,1.604,.188,.072,0xddd7cb)
   B(u*3.303,.634*v,7.131,1.684,.263,.107,warm)
   B(u*3.303,.673*v,7.236,1.727,.311,.071,plaster)
   B(u*5.868,.467*v,5.922,3.641,.135,.085,line)
   if(v>0)B(u*7.816,0,0,.155,.978,.695,0xc4bba9,stone)
  }
 }
 B(0,.519,7.973,4.688,.113,1.252,0xf8f6ed,63,-9.226)
 raisedLine(0,.625,8.613,'學大吳東',4.361,.976,0x252526,wall,.051)
 at(0,0,PI,()=>{
  B(0,.476,7.953,4.671,.094,1.288,0xf7f4ea)
  lettering(.174,.549,8.594,'務服民人為意全心全',3.879,.424,0x69534a,false,false,true)
  lettering(-1.996,.55,8.594,'一九五一級贈刻',.979,.147,0x6a5a50,true,false,true)
  for(const s of duo)lettering(s*3.273,.628,4.262,s>0?'養天地正氣':'法古今完人',4.55,.815,0x28252b,true,false,true)
 })
 // Four short columns carved on the eastern pier behind the lion.
 for(let [j,chars] of ['民國三','十七年','戊辰級','重建'].entries()){
  lettering(-6.932-j*.168,.455,2.395+(3-chars.length)*.088,chars,chars.length*.177,.153,0x5c5344,true,false,true)
 }
 gateDetails()
 soft(0,0,16.48,1.47)
}

function eastEaves(w,d,y,h=4,c=0x435061){
 hip(w,d,y,h,c,.92)
 for(let s of duo)for(let t of duo){
  for(let i=0;i<4;i++)B(s*(w*.5-1.8+i*.63),t*(d*.5-1.8+i*.6),y+.55+i*.49,2.11-i*.39,2.11-i*.39,.98,tint(c,1+i*.08),5)
 }
}
// Four elevations of Wenxing Ge. The battered base, tower, front hall and
// white entrance wall are independent masses. The ridge rises at the corners.
function wuRoof(w,d,y,h,rise=.54,cap=.4,c=0x474748,crest=null){
 const N=9,dy=h/N,r=d*.5,dr=r/N,trim=0x868079
 for(let s of duo){
  for(let i=0;i<N;i++){
   const f=i/N,g=(i+1)/N,z=r-(i+.5)*dr,b=y+h*pow(f,1.34),height=h*(pow(g,1.34)-pow(f,1.34))+.06
   B(0,s*z,b-.276,w-2.6*(1-f),dr+.035,height+.256,tint(c,1+f*.136),pantile)
   for(let t of duo){
    const u=rise*pow(1-f,2.35)
    B(t*(w/2-1.03*(1-f)),s*z,b-.24+u*.38,.62*(1-f)+.14,dr+.022,height+.24,c,pantile)
    B(t*(w/2-.36*(1-f)),s*z,b-.22+u,.828*(1-f)+.134,dr+.03,height+.243,0x504e4a,pantile)
    overheadBar(t*(w/2+f*.07),s*(z+dr/2),b+u+.25,t*(w/2+g*.07),s*(z-dr/2),b+height+rise*pow(1-g,2.35)+.19,.166,trim)
   }
  }
  B(0,s*(r-.08),y-.354,w-2.617,.22,.23,0x393435,40,1)
  if(!crest&&cap>.15){
   B(0,s*.12,y+h,w+.443,.19,.11,0x999386,cornice)
   B(0,s*.138,y+h+.101,w-.6,.133,cap,0x5a5350,40,1)
   for(let t of duo){
    B(t*w*.477,s*.106,y+h+.203,.803,.325,cap+.258,0x8b8580,stone)
    B(t*(w/2+.21),s*.083,y+h+.328,.361,.338,cap+.436,0x888681,stone)
   }
  }
 }
 if(crest){at(0,0,0,()=>crest(w),y+h+.028);return}
 B(0,0,y+h+.083+cap,w+.23,.52,.166,trim,cornice)
 if(cap>.2)for(let j=-2;j<=2;j++)B(w*.171*j,0,y+h+.037,j===0?.69:.277,.498,cap+(j===0?.323:.068),0x9f998c,stone)
}
function wuLimeWall(x,z,w,h,a=0){
 at(x,z,a,()=>{
  B(0,0,0,w,.487,.586,0x696563,stone)
  B(0,0,.586,w,.443,h-.586,0xf3eddb)
  B(0,0,h-.032,w,.622,.136,0x706961,cornice)
  B(0,0,h+.104,w,.861,.152,0x373738,pantile)
  B(0,0,h+.256,w,.482,.137,0x4c4b4b,pantile)
 })
}
function pagoda(){
 const shell=0xf1ede0,light=0xfff8ea,tile=0x46464b,dark=0x352626,timber=0x512c20,grit=0xaba28f
 // One illustration unit here is about 0.81 m. Width to total height is 8.6 : 28.
 cover(0,0,14.74,14.74);cover(0,8.327,6.583,2.522)
 for(let [z,y,w,d,h,col] of [[-.48,0,14.679,13.41,1.344,0x928d7f],[-.33,1.344,13.983,12.909,1.318,0x9f9b8e],[0,2.662,12.828,12.184,1.418,0xada898]]){
  B(0,z,y,w,d,h-.115,col,stone)
  B(0,z,y+h-.115,w+.118,d+.134,.115,tint(col,1.096),cornice)
 }
 for(let u of duo){
  // The two short flights meet on a landing under the southern arch.
  for(let j=0;j<11;j++){
   let x=8.77-j*.569,a=8.332+(10-j)*.168,y=(j+1)*.272
   B(u*x,a,0,.579,2.401,y,grit,stone)
   B(u*x,a+1.157,y,.082,.078,.909,0xdfded3,cornice)
   if(j===10)continue
   overheadBar(u*x,a+1.157,y+.902,u*(x-.569),a+.989,y+1.174,.112,0xe6e4d7)
  }
  B(u*1.815,9.514,2.98,.105,.093,1.01,light)
  overheadBar(u*3.086,9.489,3.894,u*1.815,9.514,3.894,.113,light)
 }
 B(0,7.913,0,5.684,3.257,2.992,0xa09988,stone)
 for(let j=0;j<4;j++)B(0,6.245+j*.485,2.99,3.231,.492,(4-j)*.274,grit,stone)
 const levels=[4.08,11.578,17.46,22.788,25.593],widths=[10.307,9.811,9.376,9.052]
 for(let j=0;j<4;j++){
  let w=widths[j],y=levels[j],h=levels[j+1]-y,start=j===0?.016:j===3?.418:.292
  let a=j===0?1.513:j===3?1.001:.956,hh=j===0?2.925:j===3?1.635:1.782
  B(0,0,y,w-1.356,w-1.356,h-.08,0x352a2d)
  edges(w,w,(_,k)=>{
   let l=(w-a)*.5
   for(let s of duo)B(s*(a+l)*.5,-.357,y,k%2?l-1.426:l,.714,h-.081,j<3?0xeae4d5:shell,63,y+h)
   if(k%2)for(let s of duo)B(s*(a/2+.3565),-.355,y,.715,.71,h-.087,j<3?0xeae4d5:shell,63,y+h)
   if(start>.022)B(0,-.355,y,a,.71,start,j<3?0xeae4d5:shell,63,y+h)
   B(0,-.355,y+start+hh,a,.71,h-hh-start-.081,j<3?0xeae4d5:shell,63,y+h)
   if(j<3){
    for(let s of duo)for(let m=0;m<3;m++){
     let u=[.076,.244,.472,.5][m]*a
     B(s*(a-u)*.5,-.36,y+hh+start-[.327,.154,.047][m]*a,u,.714,[.173,.107,.047][m]*a,j<3?0xeae4d5:shell,63,y+h)
    }
    B(0,-.572,y+start,a,.12,hh*.54,0x532f25,40,.715)
   }else B(0,-.195,y+start,a,.129,hh,0x372e2c,40,.802)
   if(j>0){
    // A timber lower shutter across the opening. Leave the recessed upper arch in shade.
    let bottom=y+start, lintel=bottom+hh*(j===3?.96:.461)
    B(0,-.115,bottom+.019,.073,.134,lintel-bottom-.02,0x593426)
    for(let s of duo){
     B(s*(a*.5-.049),-.105,bottom,.081,.239,hh*(j===3?1:.731),0x452f2b)
     B(0,-.178,bottom+.038+(s>0?lintel-bottom-.065:0),a-.102,.167,.068,0x624134)
     if(j===3)B(s*a*.232,-.121,bottom+.096,.044,.059,hh-.173,0x936451)
     else B(s*.222,-.193,bottom+.073,.322,.11,lintel-bottom-.122,0x73413a)
    }
    B(0,-.108,bottom+hh*.468,a,.128,.065,0x613529)
    if(j===3)B(0,-.137,bottom+hh*.866,a,.122,.088,0x402a25)
   }
   if(j!==0)B(0,-.271,y+start-.105,a+.087,.828,.105,0x91857b,stone)
   if(j===0){
    B(0,-.625,y+.019,a,.211,hh*.736,k===0?0x5d4037:0x574339,40,.927)
    for(let s of duo)B(.144*s,-.453,y+.888,.079,.103,.157,gold,cornice)
   }
  })
  B(0,0,y+h-.096,w+.124,w+.124,.097,j===2?0xdbd9cc:0x686058,cornice)
  if(j===2){
   // 早秋照片里东面窗孔偏北有个小方孔，朝南的一面也有较浅的方槽。
   B(2.833,w*.5+.006,y+4.261,.203,.017,.364,0x635854)
   B(w*.5+.006,-2.649,y+3.27,.017,.23,.396,0x4c433e)
  }
 }
 // A tiled pyramidal roof with deep concave diagonals and upswept tips.
 B(0,0,25.571,11.03,11.03,.198,0x392e2a)
 let R=7.594,N=13,dr=R/N
 const peak=(f,u)=>25.978+5.217*pow(f,1.666)+2.077*pow(1-f,3.5)*pow(u,3.89)
 for(let k=0;k<4;k++)at(0,0,k*H,()=>{
  for(let j=-10;j<=10;j++)B(j*.492,5.128,25.478,.301,1.03,.284,j%2?0xd4c9b7:0xbab19d,cornice)
  for(let i=0;i<N;i++){
   let f=i/N,g=(i+1)/N,r=R-i*dr,m=i<3?6:i<6?4:i<9?2:1,edge=r-dr
   let p=peak(f,1),q=peak(g,1)
   for(let j=0;j<m;j++){
    let a=edge*(j/m),b=edge*(j+1)/m
    let y=peak(f,(a+b)/(2*r-dr)),prev=peak(max(0,f-1/N),a/r)
    let foot=min(y-.39,prev-.126)
    for(let s of duo)B(s*(a+b)*.5,r-dr*.5,foot,b-a+.012,dr+.012,y-foot,0x434246,pantile,k%2)
   }
   let b=peak(f,(r-dr)/r)
   B(r-dr*.5,r-dr*.5,min(p-.48,b-.173),dr+.018,dr+.018,p-min(p-.48,b-.173),0x615c57,pantile,k%2)
   overheadBar(r,r,p+.144,r-dr,r-dr,q+.144,.258,0x878179)
   if(i===0)overheadBar(r-.083,r-.083,p+.063,r+.225,r+.225,p+.88,.184,0x878179)
  }
 })
 for(let [y,w,h] of [[30.83,1.212,.827],[31.621,.632,.331],[31.935,.952,.281],[32.174,1.106,.415],[32.57,.842,.29],[32.859,.432,.184],[33.035,.663,.373],[33.394,.34,.266],[33.66,.083,1.056]])B(0,0,y,w,w,h,0x62574b,cornice)
 // Guixiang Hall. Keep the doorway aligned with the wall opening and the stair.
 const front=24.43,back=12.03
 cover(0,18.23,20.34,12.41);cover(-13.53,18.76,6.97,10.899)
 B(0,18.23,0,20.49,12.391,.576,0xb4aea3,stone)
 B(0,18.23,.576,20.56,12.444,.194,0xd4cabe,stone)
 for(let s of duo){
  at(0,s>0?front:back,s>0?0:PI,()=>{
   steps(4.316,1.855,.704,4,grit)
   for(let x of [-9.935,-6.002,-2.135,2.135,6.002,9.935]){
    B(x,-.299,.768,.493,.493,.304,0xbeb39e,stone)
    B(x,-.299,1.072,.292,.292,4.668,dark)
   }
   B(0,-.289,5.17,20.234,.473,.5,timber)
   B(0,-.297,5.517,20.534,.568,.085,0x986547,cornice)
   for(let t of duo){
    B(t*5.971,-1.946,.771,8.131,.283,.973,0x352024)
    B(t*5.971,-1.939,1.744,8.111,.274,3.281,0x292629,40,.47)
    B(t*5.971,-1.931,5.025,8.131,.283,.625,dark)
    for(let i=0;i<=6;i++)B(t*(1.962+1.329*i),-1.921,.771,.096,.473,4.758,timber)
    B(t*5.973,-1.918,4.66,8.105,.395,.14,timber)
   }
   B(0,-1.963,4.219,3.815,.221,1.35,0x302932,40,.19)
  })
  // The side of Guixiang Hall seen through the trees from the courts.
  at(s*10.104,18.23,H*s,()=>{
   B(0,-.113,.768,12.293,.444,5.117,0xf4f2e2,63,5.89)
   B(0,-.067,5.883,12.298,.537,.264,0xe6e1c9,63)
   for(let i=0;i<9;i++){
    let t=i/9,u=t+1/9,foot=6.14+3.074*pow(t,1.34),top=6.14+3.074*pow(u,1.34)
    B(0,-.058,foot,12.286*(1-t),.543,top-foot+.013,0xf4f1df,63,top)
    for(let q of duo){
     B(q*(6.273-6.273*(t+u)*.5),-.022,foot-.101,.714,.596,top-foot+.273,0x414140,pantile)
     B(q*(6.274-6.274*(t+u)*.5),-.019,foot-.196,.713,.601,.102,0x716755,cornice)
    }
   }
   // Shallow moon vent cut in the white side wall. The horizontal bars sit in front of the backing.
   for(let i=-4;i<=4;i++){
    let width=Math.sqrt(.64*.64-i*i*.017424)*2
    B(0,.134,4.891+i*.132,width,.071,.137,0x483f32)
    for(let v of duo)B(v*width*.5,.159,4.891+i*.132,.103,.117,.141,0x958975,stone)
   }
   for(let i=-2;i<=2;i++){
    let d=Math.sqrt(.626*.626-i*i*.053)*2
    B(i*.23,.19,4.939-d*.5,.041,.054,d,0x887863)
    B(0,.19,4.918+i*.231,d,.055,.039,0x8c7d63)
   }
  })
 }
 B(0,24.436,4.328,3.909,.28,1.315,0xc3833e,cornice)
 B(0,24.558,4.409,3.742,.142,1.15,0x9a3522)
 lettering(0,24.696,4.987,'殿香桂',3.004,.977,0xffcd73,false,true,true)
 B(0,18.23,5.656,20.042,12.612,.31,0x483029)
 B(0,18.23,5.613,8.573,8.573,.068,0x353e78,41)
 for(let x of [-7.835,-4.976,4.976,7.835])B(x,18.23,1.096,.905,1.254,4.252,0x623d2d)
 at(0,18.23,0,()=>wuRoof(21.872,14.27,6.061,3.074,.628,.396,0x454343))
 at(-13.58,18.714,0,()=>{
  B(0,0,0,6.699,11.147,.502,grit,stone)
  B(0,-.648,.502,6.59,9.572,3.997,shell)
  B(0,4.203,.522,5.456,.19,2.986,0x402e2a,40,.418)
  for(let s of duo)B(s*2.653,5.18,.5,.228,.228,3.856,dark)
  at(0,5.574,0,()=>steps(3.973,1.575,.505,3,grit))
  wuRoof(6.986,12.22,4.475,2.343,.426,.115,tile)
 })
 for(let s of duo){
  if(s>0)wenxingEastScreen()
  else wuLimeWall(17.817*s,8.886,45.855,3.637,H)
  wuLimeWall(10.859*s,31.711,13.952,3.555)
  B(2.852*s,31.711,0,2.633,.817,5.412,shell)
  B(2.852*s,31.711,0,2.702,.893,.608,0x746c63,stone)
  B(1.613*s,31.711,.035,.307,1.106,3.759,0xc0b4a2,stone)
  B(1.463*s,31.352,.064,.181,1.04,3.637,0x743521)
 }
 wuLimeWall(0,-14.038,36.083,3.616)
 // Two camphors flank the entrance. The inscription stele stands in the west bed.
 for(let s of duo){
  at(8.755*s,34.684,0,()=>{
   tree(0,-.12,7.559,s===1?.262:.226)
   hedge(-2.616,.45,2.63,.45,1.553,1.03,0x52733c)
  })
  hedge(s*12.309,-8.842,s*12.309,5.084,1.66,1.313,0x5e803b)
  hedge(s*8.762,-9.124,s*2.144,-9.124,1.446,1.513,0x5d783e)
  tree(13.497*s,s===1?-9.583:-7.54,s===1?10.847:13.852,s===1?.319:.572)
  tree(14.093*s,s===1?8.377:3.381,s===1?8.676:11.867,s===1?.166:.415)
 }
 at(-4.818,34.776,0,()=>{
  B(0,0,0,2.553,1.246,.309,0xbfa886,stone)
  B(0,0,.308,2.266,1.042,.365,0xc7ae8d,stone)
  B(0,0,.666,2.376,1.18,.192,0xd6bd96,stone)
  B(0,0,.845,2.001,.417,1.561,0xc4ac8e,stone)
  lettering(0,.244,1.636,'文星阁',1.538,.49,0x715345,false,false,true)
 })
 B(0,31.711,3.773,3.088,.816,1.635,shell)
 B(0,31.711,3.623,3.571,1.111,.417,0xc4bbaa,stone)
 B(0,32.128,4.244,1.772,.182,.886,0x3d3128)
 B(0,32.205,4.303,1.566,.138,.771,0xb69872,stone)
 for(let j of duo)B(j*.256,32.301,4.551,.111,.029,.316,0x866d57)
 B(2.321,32.142,1.673,.708,.217,2.339,0x86341f)
 lettering(2.325,32.319,2.853,'文星阁',1.95,.552,0xffd571,true,true,true)
 B(0,31.71,5.314,8.776,1.171,.316,dark)
 at(0,31.711,0,()=>wuRoof(9.138,3.38,5.942,.844,.283,.086))
}

// 苏州大学本部尊师轩：北端歇山翘檐开敞亭、中段临水挑檐长廊、南端白山墙室内茶室及两处上岸石阶
function zunShiXuan(){
 // 江南园林配色（取自实景照：粉墙、青灰石脚、栗壳暗红木构、黛瓦黑顶）
 const wallWhite=0xf2efe6,wallBright=0xf6f4ec,wallShade=0xe4e0d5
 const stoneLight=0xbcb5a7,stoneMid=0xa69f91,stoneWet=0x7a7468,stoneDark=0x5c5850
 const deckCol=0xc9c3b7,deckEdge=0xb1aaa0
 const redDark=0x66221f,redBeam=0x561c1a,redRail=0x782a26,redBench=0x7f3128
 const tileMain=0x3c4147,tileDeep=0x32373d,ridgeGrey=0x6f747a,ridgeWhite=0xeae6dc
 const frameDark=0x3b4046,glassWarm=0x324652,woodRail=0x6c3228

 // 地面/临水主体树障覆盖（排除树木穿插，留空主路 z=-12.5 区域）
 cover(-15.40,0,9.6,7.6)
 cover(.35,0,22.4,4.9)
 cover(16.58,-2.84,10.4,9.8)
 cover(-15.37,-5.39,3.6,3.6,0,.55)
 cover(6.60,-4.72,3.6,4.9,0,.55)

 // 局部辅助：水中石脚墩（暗湿基脚 + 浅灰石柱身）
 function pier(x,z,topY=.84,w=.50,d=.50){
  B(x,z,creekLine-.21,w+.04,d+.04,.43,stoneWet,stone)
  B(x,z,creekLine+.22,w,d,.04-creekLine,stoneMid,stone)
  B(x,z,.26,w,d,topY-.26,stoneLight,stone)
 }
 // 局部辅助：暗红细柱与方形石柱础
 function col(x,z,y0=1.48,y1=4.88,s=.20){
  B(x,z,y0,s+.12,s+.12,.14,stoneLight,stone)
  B(x,z,y0+.14,s,s,y1-y0-.14,redDark,0)
 }
 // 局部辅助：沿 X 向暗红矮栏（含三道横扶手与均布竖棂，避开柱位）
 function railX(xs,z){
  let x0=xs[0],x1=xs[xs.length-1],len=x1-x0,cx=(x0+x1)*.5
  B(cx,z,2.19,len,.11,.08,redRail,cornice)
  B(cx,z,1.89,len,.06,.05,redDark,0)
  B(cx,z,1.56,len,.08,.06,redDark,0)
  for(let i=0;i<xs.length-1;i++){
   let a=xs[i],b=xs[i+1],sp=b-a
   for(let k=1;k<=3;k++)B(a+sp*k*.25,z,1.60,.055,.055,.60,redRail,0)
  }
 }
 // 局部辅助：沿 Z 向暗红矮栏
 function railZ(zs,x,perBay=3){
  let z0=zs[0],z1=zs[zs.length-1],len=z1-z0,cz=(z0+z1)*.5
  B(x,cz,2.19,.11,len,.08,redRail,cornice)
  B(x,cz,1.89,.06,len,.05,redDark,0)
  B(x,cz,1.56,.08,len,.06,redDark,0)
  for(let i=0;i<zs.length-1;i++){
   let a=zs[i],b=zs[i+1],sp=b-a
   for(let k=1;k<=perBay;k++)B(x,a+sp*k/(perBay+1),1.60,.055,.055,.60,redRail,0)
  }
 }
 // 局部辅助：靠栏坐凳（美人靠，收于栏内侧不占中央走道）
 function benchX(x0,x1,z,legs){
  let len=x1-x0,cx=(x0+x1)*.5
  B(cx,z,1.89,len,.42,.07,redBench,cornice)
  B(cx,z,1.81,len-.08,.34,.08,redBeam,0)
  for(let i=0;i<legs;i++){
   let lx=x0+.22+(len-.44)*(legs>1?i/(legs-1):.5)
   B(lx,z,1.48,.10,.30,.33,redBeam,0)
  }
 }
 function benchZ(z0,z1,x,legs){
  let len=z1-z0,cz=(z0+z1)*.5
  B(x,cz,1.89,.42,len,.07,redBench,cornice)
  B(x,cz,1.81,.34,len-.08,.08,redBeam,0)
  for(let i=0;i<legs;i++){
   let lz=z0+.22+(len-.44)*(legs>1?i/(legs-1):.5)
   B(x,lz,1.48,.30,.10,.33,redBeam,0)
  }
 }
 // 局部辅助：飞檐翘角（4 级像素渐进挑起）
 function cornerTip(x,z,sx,sz,y0,dx,dz){
  for(let k=0;k<4;k++){
   let f=(k+1)/4,tx=x+sx*dx*f,tz=z+sz*dz*f,ty=y0+k*.075+f*f*.16
   let s=.38-k*.045
   B(tx,tz,ty,s,s,.11,k===3?ridgeGrey:tileDeep,roof)
  }
 }
 // 局部辅助：上岸 6 级石阶（宽 3.26，由 zStart=-3.64 伸至 zEnd=-7.14，单级高 0.211<=0.27，深 0.583>=0.50）
 function stairFlight(cx,zStart,zEnd){
  const n=6,run=zStart-zEnd,u=run/n
  for(let j=0;j<n;j++){
   let hTop=1.48*(n-j)/(n+1),zc=zStart-(j+.5)*u
   B(cx,zc,0,3.26,u,hTop-.05,j%2?stoneMid:stoneLight,stone)
   B(cx,zc,hTop-.05,3.26,u,.05,j%2?deckEdge:deckCol,cornice)
  }
 }
 // 局部辅助：白山墙八角漏窗（立长八角灰框 + 退凹亮窗 + 细花格）
 function octWindow(cx,zFace,yMid,vLit){
  // 外框 3 层切角轮廓（总宽 1.08、高 1.76）
  B(cx,zFace+.02,yMid-.60,1.08,.10,1.20,frameDark,stone)
  B(cx,zFace+.02,yMid+.60,.76,.10,.16,frameDark,stone)
  B(cx,zFace+.02,yMid+.76,.48,.10,.12,frameDark,stone)
  B(cx,zFace+.02,yMid-.76,.76,.10,.16,frameDark,stone)
  B(cx,zFace+.02,yMid-.88,.48,.10,.12,frameDark,stone)
  // 退凹窗玻（微亮夜灯）
  B(cx,zFace+.05,yMid-.54,.84,.08,1.08,glassWarm,sash,vLit)
  B(cx,zFace+.05,yMid+.54,.54,.08,.18,glassWarm,sash,vLit)
  B(cx,zFace+.05,yMid-.72,.54,.08,.18,glassWarm,sash,vLit)
  // 漏窗内部细格棂（横竖微错 0.004 防交叉闪烁）
  B(cx,zFace+.09,yMid-.68,.07,.06,1.36,frameDark,0)
  B(cx,zFace+.094,yMid+.18,.84,.06,.07,frameDark,0)
  B(cx,zFace+.094,yMid-.24,.84,.06,.07,frameDark,0)
 }

 // ① 北端歇山翘檐开敞亭 (x: -20.00..-10.80, z: -3.64..+3.64, 地板走面 y=1.48)

 const pavFrontX=[-19.72,-17.98,-16.26,-14.54,-12.82,-11.08]
 const pavBackX=[-19.72,-17.32,-13.42,-11.08] // 中央留空 x=-15.37，净宽 3.68>=3.35

 // 1.1 水下石脚与白色基座
 for(let x of pavFrontX)pier(x,3.32,.84,.54,.54)
 for(let x of pavBackX)pier(x,-3.32,.84,.54,.54)
 for(let z of [-1.66,1.66])pier(-19.68,z,.84,.52,.52)
 // 退后暗色石砌阴影核心（与前排石脚拉开进深阴影）
 B(-15.40,-.35,0,8.20,5.20,.84,stoneDark,stone)
 B(-15.43,0,.82,9.26,7.38,.09,stoneMid,cornice)
 B(-15.40,0,.91,9.20,7.28,.47,wallWhite,stone)
 B(-15.40,0,1.38,9.20,7.28,.10,deckCol,stone) // 走面顶精确 y=1.48，x=-10.80 与长廊齐接
 B(-15.40,3.67,1.38,9.20,.06,.09,deckEdge,cornice)

 // 1.2 亭柱、红矮栏与周边坐凳
 for(let x of pavFrontX)col(x,3.42,1.48,4.88,.22)
 for(let x of pavBackX)col(x,-3.42,1.48,4.88,.22)
 for(let z of [-1.72,1.72])col(-19.72,z,1.48,4.88,.22)
 for(let z of [-2.10,2.10])col(-11.08,z,1.48,4.88,.22) // 过渡口 z∈(-2.0,2.0) 全畅通

 railX(pavFrontX,3.42)
 railX([-19.72,-17.32],-3.42)
 railX([-13.42,-11.08],-3.42)
 railZ([-3.42,-1.72,1.72,3.42],-19.72,3)
 railZ([2.10,3.42],-11.08,2)
 railZ([-3.42,-2.10],-11.08,2)

 // 亭内靠栏坐凳（完全避开中央通路与 -z 缺口）
 benchX(-19.50,-11.30,3.04,5)
 benchX(-19.50,-17.50,-3.04,2)
 benchX(-13.24,-11.30,-3.04,2)
 benchZ(-2.78,2.78,-19.34,4)

 // 1.3 亭檐枋、穿枋、雀替与吊顶梁（所有净空底面 y>=4.86，净高>=3.38）
 B(-15.40,3.42,4.86,8.88,.24,.28,redDark,0)
 B(-15.40,-3.42,4.86,8.88,.24,.28,redDark,0)
 B(-19.72,0,4.86,.24,7.06,.28,redDark,0)
 B(-11.08,0,4.86,.24,7.06,.28,redDark,0)
 // 外檐装饰横枋
 B(-15.40,3.52,5.02,9.10,.14,.14,redBeam,cornice)
 B(-15.40,-3.52,5.02,9.10,.14,.14,redBeam,cornice)
 B(-19.82,0,5.02,.14,7.18,.14,redBeam,cornice)
 B(-10.98,0,5.02,.14,7.18,.14,redBeam,cornice)
 // 室内顶梁与纵檩（梁上托檩，全部 y>=4.92 无穿插）
 for(let x of [-17.98,-16.26,-14.54,-12.82])B(x,0,4.92,.20,6.68,.20,redBeam,0)
 for(let z of [-1.85,1.85])B(-15.40,z,5.12,8.50,.18,.14,redBeam,0)
 // 柱顶雀替挂落（仅置外檐非通行口）
 for(let i=0;i<pavFrontX.length-1;i++){
  let a=pavFrontX[i],b=pavFrontX[i+1]
  B(a+.28,3.42,4.62,.34,.14,.24,redRail,0)
  B(b-.28,3.42,4.62,.34,.14,.24,redRail,0)
 }
 for(let z of [-2.95,-2.15,2.15,2.95])B(-19.72,z,4.62,.14,.34,.24,redRail,0)
 for(let x of [-19.44,-17.60,-13.14,-11.36])B(x,-3.42,4.62,.34,.14,.24,redRail,0)

 // 1.4 歇山翘檐黑瓦顶 (y: 4.96..8.78，南端最远 x=-21.28, z=±4.58)
 B(-15.40,0,4.96,10.22,8.42,.10,redBeam,0)
 B(-15.40,0,5.05,10.42,8.60,.07,wallShade,cornice)
 // 下段四坡檐裙（4 级凹曲举折，pantile v=0 沿 z 坡落）
 const skirt=[
  [10.50,8.66,5.10,.26,tileMain],
  [9.86,7.94,5.36,.28,tileDeep],
  [9.14,7.14,5.64,.30,tileMain],
  [8.34,6.28,5.94,.32,tileDeep]
 ]
 for(let [w,d,y,h,c] of skirt)B(-15.40,0,y,w,d,h,c,pantile,0)
 // 上段双坡歇山屋身（5 级收分至正脊，固定长度 6.60 形成南北山花）
 const upper=[
  [6.64,5.48,6.26,.34,tileMain],
  [6.64,4.46,6.60,.36,tileDeep],
  [6.64,3.40,6.96,.38,tileMain],
  [6.64,2.30,7.34,.38,tileDeep],
  [6.64,1.22,7.72,.38,tileMain]
 ]
 for(let [w,d,y,h,c] of upper)B(-15.40,0,y,w,d,h,c,pantile,0)
 // 南北两侧山花白墙与暗色博风压边
 for(let sx of duo){
  let gx=-15.40+sx*3.32
  for(let i=0;i<4;i++){
   let gw=4.90-i*1.16,gy=6.28+i*.44
   B(gx,0,gy,.18,gw,.44,wallBright,stone)
   for(let sz of duo)B(gx+sx*.09,sz*(gw*.5+.14),gy,.24,.34,.48,tileDeep,roof)
  }
 }
 // 歇山正脊与两端翘尾吻兽
 B(-15.40,0,8.08,6.88,.44,.16,ridgeGrey,roof)
 B(-15.40,0,8.24,6.76,.36,.12,ridgeWhite,cornice)
 B(-15.40,0,8.36,6.96,.46,.16,tileDeep,roof)
 for(let sx of duo){
  B(-15.40+sx*3.44,0,8.52,.34,.40,.14,ridgeGrey,roof)
  B(-15.40+sx*3.56,0,8.64,.24,.30,.14,ridgeWhite,roof)
 }
 // 四条斜垂戗脊 + 四角飞檐翘角
 for(let sx of duo){
  for(let sz of duo){
   for(let k=0;k<4;k++){
    let f=k/3
    let rx=-15.40+sx*(3.42+f*1.82),rz=sz*(2.75+f*1.58),ry=6.22-f*1.04
    B(rx,rz,ry,.48,.42,.20,ridgeGrey,roof)
   }
   cornerTip(-15.40+sx*5.22,sz*4.30,sx,sz,5.12,.54,.16)
  }
 }

 // ② 长廊正段 (x: -10.80..+11.50, z: -2.30..+2.30, 走面高 1.48，北段 x=6.6 开岸口)

 const corFrontX=[-9.105,-7.130,-5.155,-3.180,-1.205,.770,2.745,4.720,6.600,8.480,9.930,11.360]
 const corBackX=[-9.105,-7.130,-5.155,-3.180,-1.205,.770,2.745,4.720,8.480,9.930,11.360] // 跳过 6.60 留 3.56m 通口

 // 2.1 水下石脚与白粉基座
 for(let x of corFrontX)pier(x,2.00,.84,.48,.48)
 for(let x of corBackX)pier(x,-2.00,.84,.48,.48)
 B(.35,-.52,0,21.60,2.40,.84,stoneDark,stone)
 B(.35,0,.82,22.30,4.68,.09,stoneMid,cornice)
 B(.35,0,.91,22.30,4.60,.47,wallWhite,stone)
 B(.35,0,1.38,22.30,4.60,.10,deckCol,stone) // 走面顶精确 y=1.48
 B(.35,2.33,1.38,22.30,.06,.09,deckEdge,cornice)
 B(-3.04,-2.33,1.38,15.52,.06,.09,deckEdge,cornice)

 // 2.2 密排暗红细柱、红矮栏与内置靠栏坐凳
 for(let x of corFrontX)col(x,2.10,1.48,4.88,.20)
 for(let x of corBackX)col(x,-2.10,1.48,4.88,.20)

 // 临河侧整排矮栏；岸侧在 x=4.72..8.48 彻底断开（净宽 3.56>=3.35）
 railX([-11.08,...corFrontX],2.10)
 railX([-11.08,-9.105,-7.130,-5.155,-3.180,-1.205,.770,2.745,4.720],-2.10)
 railX([8.480,9.930,11.360],-2.10)
 // 东端临河侧收口短栏（与茶室白山墙角衔接）
 B(11.36,1.98,2.19,.10,.30,.08,redRail,cornice)
 B(11.36,1.98,1.56,.08,.30,.64,redDark,0)

 // 长廊两侧靠栏坐凳（内边 z=±1.61，留出 3.22m 宽中央直线通行道）
 benchX(-10.85,11.18,1.82,11)
 benchX(-10.85,4.58,-1.82,8)
 benchX(8.62,11.18,-1.82,2)

 // 2.3 廊顶纵梁、穿枋与柱旁雀替（底面全部 y>=4.86，净高>=3.38）
 B(.26,2.10,4.86,22.44,.22,.26,redDark,0)
 B(.26,-2.10,4.86,22.44,.22,.26,redDark,0)
 B(.26,2.22,5.00,22.44,.12,.14,redBeam,cornice)
 B(.26,-2.22,5.00,22.44,.12,.14,redBeam,cornice)
 for(let x of corBackX)B(x,0,4.92,.18,4.06,.18,redBeam,0)
 B(.26,0,5.10,22.36,.18,.16,redBeam,0)
 // 临河侧与岸侧柱旁雀替（门洞 4.72..8.48 内侧不设障碍）
 for(let x of corFrontX)B(x,2.10,4.64,.52,.12,.22,redRail,0)
 for(let x of corBackX){
  if(x===4.720)B(x-.18,-2.10,4.64,.30,.12,.22,redRail,0)
  else if(x===8.480)B(x+.18,-2.10,4.64,.30,.12,.22,redRail,0)
  else B(x,-2.10,4.64,.50,.12,.22,redRail,0)
 }

 // 2.4 长廊挑檐黑瓦坡顶 (y: 4.98..6.64，错开亭裙高度防闪烁，东端止于 x=11.49)
 B(.40,0,4.98,22.14,5.88,.09,redBeam,0)
 B(.40,0,5.06,22.16,5.98,.06,wallShade,cornice)
 const corRoof=[
  [22.18,6.04,5.12,.30,tileMain],
  [22.18,4.66,5.42,.31,tileDeep],
  [22.18,3.24,5.73,.31,tileMain],
  [22.18,1.80,6.04,.30,tileDeep]
 ]
 for(let [w,d,y,h,c] of corRoof)B(.40,0,y,w,d,h,c,pantile,0)
 B(.40,0,6.34,22.18,.42,.12,ridgeGrey,roof)
 B(.40,0,6.46,22.14,.32,.08,ridgeWhite,cornice)
 B(.40,0,6.54,22.20,.44,.12,tileDeep,roof)

 // ③ 两处朝岸边 (-z) 上岸石阶 (x=-15.37 南凉亭, x=6.60 长廊南段，宽 3.26 至 z=-7.14)

 // 3.1 南凉亭石阶 (直接衔接南亭 -z 边 z=-3.64 至 z=-7.14)
 stairFlight(-15.37,-3.64,-7.14)

 // 3.2 长廊南段踏步出挑平台 (z=-2.30..-3.64，顶面与走廊齐平 y=1.48) + 6 级石阶 (至 z=-7.14)
 B(6.60,-2.97,1.38,3.26,1.34,.10,deckCol,stone)
 B(6.60,-2.97,.91,3.26,1.34,.47,wallWhite,stone)
 B(6.60,-2.99,.82,3.34,1.30,.09,stoneMid,cornice)
 B(6.60,-2.97,0,2.76,1.08,.82,stoneDark,stone)
 pier(5.22,-3.40,.82,.44,.44)
 pier(7.98,-3.40,.82,.44,.44)
 stairFlight(6.60,-3.64,-7.14)

 // ④ 南端白山墙室内茶室 (x: 11.50..20.63, z: -7.60..+1.93，北侧暗红花格门与木栏)

 const txMid=16.065,tzMid=-2.835,tw=9.13,td=9.53

 // 4.1 临水石砌驳岸基座与北侧露台 (总范围 x<=21.66, z>=-7.60，接缝对齐无重叠)
 B(txMid,tzMid,0,tw,td+.10,.34,stoneWet,stone)
 B(txMid,tzMid,.34,tw,td+.06,.82,stoneMid,stone)
 B(txMid,tzMid,1.16,tw,td+.14,.10,stoneLight,cornice)
 // 北侧临水窄露台 (x: 20.63..21.65, z: -7.48..+1.90)
 B(21.14,-2.79,0,1.02,9.38,.34,stoneWet,stone)
 B(21.14,-2.79,.34,.98,9.34,.84,stoneMid,stone)
 B(21.14,-2.79,1.18,1.04,9.40,.10,deckCol,stone)

 // 4.2 白粉山墙主体与东西退阶山尖 (y: 1.26..8.46)
 B(txMid,1.75,1.26,tw,.36,4.28,wallBright,stone)   // 西面正白山墙（前沿 z=+1.93）
 B(txMid,-7.42,1.26,tw,.36,4.28,wallWhite,stone)   // 东面岸侧白山墙（z=-7.60）
 B(11.68,tzMid,1.26,.36,td-.72,4.28,wallWhite,stone) // 南墙（与长廊相接）
 B(16.00,tzMid,1.26,8.28,td-.74,4.28,0x2c2422,0)   // 室内暗影核（令北侧花格门窗具纵深感）

 // 东西双山墙阶梯状山尖（6 级收分，严格收于坡顶轮廓内）
 const gableTiers=[
  [8.70,5.54,.48],
  [7.36,6.02,.48],
  [5.92,6.50,.48],
  [4.42,6.98,.48],
  [2.88,7.46,.48],
  [1.34,7.94,.52]
 ]
 for(let [gw,gy,gh] of gableTiers){
  B(txMid,1.75,gy,gw,.36,gh,wallBright,stone)
  B(txMid,-7.42,gy,gw,.36,gh,wallWhite,stone)
 }

 // 4.3 东山墙特征：两扇八角漏窗 + 山尖圆形砖雕气窗 (对照图 49)
 octWindow(14.32,1.91,3.16,.56)
 octWindow(16.72,1.91,3.16,.62)
 // 山尖高处圆形装饰窗/砖雕 (x=16.065, y=7.42)
 B(txMid,1.93,7.14,1.02,.08,.56,ridgeGrey,stone)
 B(txMid,1.93,7.70,.68,.08,.22,ridgeGrey,stone)
 B(txMid,1.93,6.92,.68,.08,.22,ridgeGrey,stone)
 B(txMid,1.96,7.20,.74,.06,.44,wallBright,stone)
 B(txMid,1.96,7.64,.46,.06,.16,wallBright,stone)
 B(txMid,1.96,7.04,.46,.06,.16,wallBright,stone)
 B(txMid,1.99,7.32,.30,.05,.20,frameDark,0)

 // 4.4 东西山墙灰白黑飞檐博风压顶（沿山墙斜边出挑，完整露出白山墙与圆窗）
 for(let [gz,sz] of [[2.03,1],[-7.70,-1]]){
  for(let sx of duo){
   for(let i=0;i<6;i++){
    let gx=txMid+sx*(5.00-i*.82),gy=5.46+i*.51
    B(gx,gz,gy,1.04,.36,.24,ridgeGrey,cornice)
    B(gx+sx*.04,gz+sz*.05,gy+.22,1.10,.42,.24,tileDeep,roof)
   }
  }
 }

 // 4.5 北侧立面 (x=20.63 面)：柱脚、暗红柱、三开间暗红花格门窗与临水木栏
 const nthCols=[1.68,-1.25,-4.40,-7.34]
 for(let cz of nthCols)col(20.52,cz,1.28,5.38,.22)
 // 门槛石、檐枋与横披横梁
 B(20.46,-2.83,1.28,.34,9.24,.18,stoneLight,stone)
 B(20.52,-2.83,5.20,.24,9.34,.26,redDark,0)
 B(20.42,-2.83,4.68,.20,9.10,.16,redBeam,0)

 // 东间花格窗 (z: -1.14..+1.57)
 B(20.38,.215,1.46,.16,2.70,.92,redDark,0) // 实木裙板
 B(20.32,.215,2.38,.12,2.68,2.30,glassWarm,sash,.64)
 for(let lz of [-.60,.215,1.03])B(20.41,lz,2.38,.09,.07,2.30,redRail,0)
 for(let ly of [2.98,3.62,4.24])B(20.414,.215,ly,.09,2.68,.07,redRail,0)
 B(20.36,.215,4.84,.12,2.68,.36,glassWarm,sash,.42)

 // 中间四扇暗红花格长门 (z: -4.29..-1.36)
 B(20.38,-2.825,1.46,.16,2.92,.78,redBeam,0)
 B(20.32,-2.825,2.24,.12,2.90,2.44,glassWarm,sash,.78)
 for(let lz of [-4.22,-3.52,-2.825,-2.13,-1.43])B(20.42,lz,1.46,.10,.08,3.22,redRail,0)
 for(let ly of [2.22,3.12,4.02])B(20.424,-2.825,ly,.10,2.92,.08,redRail,0)
 for(let lz of [-3.87,-3.17,-2.48,-1.78])B(20.405,lz,2.28,.07,.05,2.38,redDark,0)
 B(20.36,-2.825,4.84,.12,2.90,.36,glassWarm,sash,.55)

 // 西间花格窗 (z: -7.23..-4.51)
 B(20.38,-5.87,1.46,.16,2.70,.92,redDark,0)
 B(20.32,-5.87,2.38,.12,2.68,2.30,glassWarm,sash,.50)
 for(let lz of [-6.68,-5.87,-5.06])B(20.41,lz,2.38,.09,.07,2.30,redRail,0)
 for(let ly of [2.98,3.62,4.24])B(20.414,-5.87,ly,.09,2.68,.07,redRail,0)
 B(20.36,-5.87,4.84,.12,2.68,.36,glassWarm,sash,.36)

 // 北侧临水矮木栏 (x=21.52, z=-7.36..+1.82)
 const railPosts=[1.82,.29,-1.24,-2.77,-4.30,-5.83,-7.36]
 for(let pz of railPosts)B(21.52,pz,1.28,.14,.14,.78,woodRail,cornice)
 B(21.52,-2.77,1.98,.12,9.24,.09,woodRail,cornice)
 B(21.52,-2.77,1.44,.09,9.20,.08,redBeam,0)
 for(let i=0;i<railPosts.length-1;i++){
  let a=railPosts[i],b=railPosts[i+1]
  B(21.52,a+(b-a)*.33,1.50,.06,.06,.48,redRail,0)
  B(21.52,a+(b-a)*.67,1.50,.06,.06,.48,redRail,0)
 }
 // 东端木栏收口转折至东山墙角
 B(21.08,1.82,1.98,.92,.12,.09,woodRail,cornice)
 B(21.08,1.82,1.44,.90,.09,.54,redBeam,0)

 // 4.6 南墙（走廊端暗红花格门 + 西侧岸边格窗）与西山墙立面
 // 走廊尽端 x=11.50 茶室入口花格门（位于 x=10.6 以外，不占走道）
 B(11.49,-.05,1.48,.16,3.20,.14,stoneLight,stone)
 B(11.48,-.05,1.62,.14,3.16,.76,redBeam,0)
 B(11.46,-.05,2.38,.10,3.04,2.24,glassWarm,sash,.68)
 B(11.45,-.05,4.62,.16,3.24,.18,redDark,0)
 for(let lz of [-1.60,-.82,-.05,.72,1.50])B(11.45,lz,1.62,.12,.09,3.06,redRail,0)
 for(let ly of [2.38,3.14,3.90])B(11.446,-.05,ly,.11,3.14,.08,redRail,0)

 // 南墙岸侧格窗 (x=11.50, z=-5.35)
 B(11.47,-5.35,2.54,.12,2.50,1.96,glassWarm,sash,.42)
 for(let ly of [2.48,4.50])B(11.45,-5.35,ly,.16,2.66,.12,redDark,0)
 for(let lz of [-6.64,-5.35,-4.06])B(11.45,lz,2.54,.14,.10,2.00,redDark,0)
 B(11.446,-5.35,3.50,.12,2.54,.08,redRail,0)

 // 西山墙面向岸边与主路：两扇红框格窗与高位透气窗 (z=-7.60)
 for(let [wx,vl] of [[14.15,.44],[17.98,.38]]){
  B(wx,-7.61,2.48,2.16,.12,1.94,glassWarm,sash,vl)
  for(let ly of [2.42,4.42])B(wx,-7.63,ly,2.32,.14,.12,redDark,0)
  for(let ox of [-1.10,0,1.10])B(wx+ox,-7.63,2.48,.11,.14,1.98,redDark,0)
  B(wx,-7.634,3.44,2.20,.12,.08,redRail,0)
 }
 B(txMid,-7.62,7.14,.74,.10,.62,frameDark,stone)
 B(txMid,-7.65,7.22,.50,.08,.44,glassWarm,sash,.25)

 // 4.7 茶室双坡黑瓦屋顶、白灰黑正脊与四角飞檐 (ridge 沿 z，pantile v=1 沿 ±x 坡落)
 // 南北两侧出挑檐口吊顶与椽条带（止于山墙内侧 z=-7.58..+1.90，不遮挡白山墙）
 for(let sx of duo){
  B(txMid+sx*4.96,-2.84,5.32,.96,9.48,.10,redBeam,0)
  B(txMid+sx*5.06,-2.84,5.41,.92,9.50,.07,wallShade,cornice)
 }
 // 7 级凹曲坡面黛瓦 (x: 10.70..21.43, z: -7.58..+1.90，紧贴双山墙内侧)
 const teaRoof=[
  [10.72,5.48,.35,tileMain],
  [9.40,5.83,.38,tileDeep],
  [7.96,6.21,.42,tileMain],
  [6.44,6.63,.45,tileDeep],
  [4.84,7.08,.47,tileMain],
  [3.16,7.55,.48,tileDeep],
  [1.46,8.03,.47,tileMain]
 ]
 for(let [rw,ry,rh,c] of teaRoof)B(txMid,-2.84,ry,rw,9.48,rh,c,pantile,1)

 // 正脊（灰座 + 白线 + 黛瓦脊顶）与前后山墙脊端翘头、屋脊花饰
 B(txMid,-2.84,8.50,.46,10.22,.14,ridgeGrey,roof)
 B(txMid,-2.84,8.64,.36,10.14,.12,ridgeWhite,cornice)
 B(txMid,-2.84,8.76,.48,10.30,.14,tileDeep,roof)
 for(let sz of duo){
  let fz=-2.84+sz*5.08
  B(txMid,fz,8.90,.38,.36,.12,ridgeGrey,roof)
  B(txMid,fz+sz*.08,9.01,.26,.26,.11,ridgeWhite,roof)
 }
 // 屋脊中段两处精致小脊饰（呼应图 49 正脊白饰）
 B(txMid,-1.10,8.90,.30,.58,.14,ridgeWhite,roof)
 B(txMid,-4.62,8.90,.30,.58,.14,ridgeWhite,roof)

 // 茶室四角飞檐翘角（严格位于 x<=21.75, z>=-8.02）
 for(let sx of duo){
  for(let sz of duo){
   cornerTip(txMid+sx*5.26,-2.84+sz*4.89,sx,sz,5.46,.30,.16)
  }
 }
}

// 景海女师旧址。中间五孔，木门上方的石匾夹在两道凸出的砖柱间。
// 实拍中侧廊退在正厅后，廊的尽头各有一段三开间山墙。
function redHouse(){
 const basalt=0x736a5a,ash=0x89796c,quoin=0x938473,red=0xae5038,fire=0xb4573a
 const dark=0x492f2a,cream=0xe8d5b4,iron=0x392f2c,grey=0xaaa28e,tile=0xae4436
 const f=.991,level=5.819,top=f+level*2,back=-8.733
 const mid=10.471,outer=32.487,corner=25.384,start=13.92
 const centre=9.95,side=5.727
 function coping(x,z,y,w,d,tone=red){
  B(x,z,y,w+.18,d+.206,.19,tint(tone,.88),fired)
  B(x,z,y+.194,w+.383,d+.352,.09,tone,cornice)
 }
 function roofEdge(x,z,w,d){
  B(x,z,top-.203,w+.239,d+.215,.216,fire,fired)
  B(x,z,top,w+.454,d+.484,.148,0x734237,cornice)
  B(x,z,top+.147,w+.762,d+.683,.174,tile,pantile)
  B(x,z,top+.301,w+.914,d+.824,.132,0x84342c,cornice)
 }
 // 灰砖间的两条细红砖带在转角连起来。底部的深色通气口开在踢脚线上。
 function block(x1,x2,z1,z2,h=top){
  let w=x2-x1,d=z2-z1,x=(x1+x2)/2,z=(z1+z2)/2
  B(x,z,.031,w,d,h-.033,ash,fired)
  B(x,z,.017,w+.091,d+.101,.8,basalt,stone)
  B(x,z,.748,w+.149,d+.148,.208,red,fired)
  for(let y of [2.071,4.993,7.88,10.809])B(x,z,y,w+.101,d+.135,.207,fire,fired)
  coping(x,z,6.363,w,d)
  B(x,z,top-.646,w+.12,d+.139,.236,red,fired)
 }
 function pipe(x,z,to=top){
  B(x,z,.27,.125,.117,to-.24,0xdcd8c8,cornice)
  B(x,z,.089,.194,.18,.484,0x958e80,stone)
  B(x,z,to-.512,.321,.308,.313,0xd2cfc4,stone)
  B(x,z,to-.24,.417,.354,.174,0xe7dfd3)
  for(let y of [1.47,4.791,7.141,10.537])B(x,z,y,.177,.153,.081,0x69635d)
 }
 // 小拱窗、木格窗和正厅的两扇玻璃门。亮子在木横楣上方。
 function window(x,z,y,w,h,door=false,arched=true,frame=dark){
  const j=door?.14:.109
  B(x,z+.063,y,w+.23,.176,h+.125,frame)
  B(x,z+.154,y+.06,w,.073,h-.064,door?0x25312e:0x37433e,pane,door?.14:.39)
  for(let s of duo)B(x+s*(w/2+.026),z+.168,y,.113,.154,h+.012,frame)
  if(door){
   for(let i=-2;i<=2;i++)B(x+w*i/6,z+.192,y,.089,.128,h-.799,frame)
   for(let a of [.13,.842,1.642,2.485,3.155])B(x,z+.191,y+a,w,.137,a===3.155?.138:.071,frame)
   for(let s of duo){
    B(x+s*w*.224,z+.193,y+3.18,.094,.126,h-3.143,frame)
    B(x+s*.138,z+.326,y+1.183,.043,.052,.567,0xc18f52)
    for(let t of [1.205,1.729])B(x+s*.138,z+.271,y+t,.074,.115,.049,0x8a673a)
   }
  }else{
   B(x,z+.174,y,w*.053,.113,h,frame)
   for(let v of [h*.444,h*.767])B(x,z+.176,y+v,w+.115,.114,j*.77,frame)
   B(x,z+.144,y-.19,w+.467,.396,.159,0x9f6853,stone)
   B(x,z+.194,y-.048,w+.362,.226,.085,0xc69a79,cornice)
  }
  if(arched){
   const a=w*.116
   B(x,z+.098,y+h-.095,w+.21,.151,a+.19,frame)
   for(let i=0;i<7;i++){
    const t=(i-3)/3,ht=.09+(1-t*t)*a
    B(x+t*w*3/7,z+.178,y+h-.117,w/7+.003,.067,ht,door?0x564031:0x2d3937)
   }
   at(x,z+.18,0,()=>archTrim(w+.186,a,.191,.154,red,fired,5),y+h-.103)
  }else{
   B(x,z+.126,y+h,w+.374,.248,.232,red,fired)
   B(x,z+.16,y+h+.053,.349,.26,.328,0xb78065,stone)
  }
 }
 function lampDrop(x,z,h){
  B(x,z,h-.072,.82,.789,.075,0xb59272,stone)
  for(let a of duo)for(let b of duo){
   B(x+a*.344,z+b*.342,h-.088,.261,.257,.082,0xb2987d,stone)
   B(x+a*.343,z+b*.341,h-.109,.136,.146,.068,0xe7cbb3)
  }
  B(x,z,h-.127,.466,.481,.08,0xefdbc6)
  B(x,z,h-.278,.062,.07,.253,iron)
  B(x,z,h-.322,.421,.422,.102,iron)
  B(x,z,h-.662,.265,.266,.364,0xffdda0,bulb,.703)
  for(let u of duo)for(let v of duo)B(x+u*.145,z+v*.145,h-.649,.036,.04,.34,iron)
  B(x,z,h-.704,.338,.334,.079,iron)
  B(x,z,h-.79,.093,.089,.108,iron)
 }
 function balusters(x,z,y,w,n){
  B(x,z,y,w+.033,.415,.179,0xceaf8d,stone)
  B(x,z,y+.162,w+.073,.452,.094,cream,cornice)
  B(x,z,y+1.16,w+.069,.401,.145,cream,stone)
  B(x,z,y+1.284,w+.111,.467,.092,0xf0dabb,cornice)
  lineOf(n,w-.074,u=>{
   B(x+u,z,y+.239,.119,.147,.936,cream)
   B(x+u,z,y+.23,.193,.201,.15,0xd6c1a4)
   B(x+u,z,y+.725,.219,.231,.241,cream)
   B(x+u,z,y+1.064,.192,.198,.097,0xe3c9a5)
  })
 }
 // 柱间的弧形砖拱收在白色抹灰的廊顶。入口上方的拱比侧边宽。
 function archBay(x,z,y,w,front,wide=false,open=false){
  let y0=y+3.879,r=wide?.49:.382
  const rise=wide?.538:.443,depth=front?.875:.547
  at(x,z,0,()=>vault(w,r,depth,red,fired,6),y0)
  at(x,z+depth*.49,0,()=>archTrim(w,r,rise,.158,fire,fired,9),y0)
  B(x,z,y0+r-.008,w+.013,depth,level-3.879-r+.013,ash,fired)
  B(x,z+depth*.5,y0+r+rise+.014,w+.012,.076,.085,red,fired)
  if(!open)balusters(x,z+.019,y,w,wide?10:front?7:5)
 }
 function row(front,x1,x2,bays,z){
  const depth=front?3.43:2.917
  const dh=front?.587:.4
  const w=x2-x1,x=(x1+x2)/2
  let where=x1+dh
  const unit=(w-dh*2)/(front?5.39:bays)
  const piers=[]
  for(let j=0;j<=bays;j++){
   const thick=(j===0||j===bays)?dh*2:front&&(j===2||j===3)?1.016:.58
   piers.push([where,thick])
   B(where,z-.408,.014,thick,.924,top-.026,quoin,fired)
   B(where,z-.406,.011,thick+.141,1.147,.523,basalt,stone)
   for(let a of [.615,2.021,4.794,6.357,7.839,10.61,12.084]){
    B(where,z-.404,a,thick+.112,1.048,.18,red,fired)
    if(a===2.021||a===6.357||a===7.839){
     B(where,z-.404,a+.176,thick+.229,1.179,.129,fire,cornice)
     B(where,z-.408,a+.291,thick+.154,1.077,.065,0x974630)
    }
   }
   where+=unit*(front&&j===2?1.39:1)
  }
  for(let i=0;i<bays;i++){
   const a=piers[i],b=piers[i+1],l=a[0]+a[1]/2,u=b[0]-b[1]/2
   const cx=(l+u)*.5,wide=front&&i===2
   for(let k=0;k<2;k++){
    let y=f+k*level,opening=wide&&!k
    archBay(cx,z-.39,y,u-l,front,wide,opening)
    // 廊下的灰砖和红砖窗楣都在檐下的阴影里。
    B(cx,z-depth+.047,y,u-l+.336,.068,level-.189,0x5b4a41,fired)
    B(cx,z-depth+.081,y+1.062,u-l+.322,.051,.166,0x783b2c,fired)
    B(cx,z-depth+.081,y+4.386,u-l+.322,.051,.162,0x763a2b,fired)
    window(cx,z-depth+.084,y+(opening?.036:.438),opening?3.313:wide?3.285:front?2.424:1.576,opening?4.041:3.573,opening)
    lampDrop(cx,z-depth*.519,y+level-.263)
   }
   if(!wide){
    B(cx,z-.421,0,u-l,.903,f,quoin,fired)
    B(cx,z+.067,.51,.57,.065,.242,0x393635,screenWall)
   }
  }
  for(let y of [f,f+level,top]){
   B(x,z-depth*.5,y-.25,w,depth+.038,.263,y===f?0x998776:0xd5c0a8,stone)
   B(x,z-.193,y-.169,w+.136,.474,.177,y===top?red:0xad775c,cornice)
  }
  B(x,z-.23,6.212,w,.561,.274,red,fired)
 }
 // 六丛低矮地被沿用原来两条矮篱的随机序列，避免改变其他地点的树形。
 for(let s of duo)for(let j=0;j<3;j++){
  B(s*(3.453+j*1.792),centre+.47,.267,1.71,.653,vary(.18,.382),tint(0x567439,vary(.87,1.08)),leaf,.188)
 }
 // 正厅后墙与回廊之间保留可走的空间，台阶上能从一端走到另一端。
 cover(0,.34,mid*2,18.611)
 block(-mid,mid,back,centre-3.43)
 B(0,(back+centre)/2,.021,mid*2,centre-back,f-.026,basalt,stone)
 row(true,-mid,mid,5,centre)
 const sign=5.941
 B(0,centre+.108,sign-.436,4.182,.2,.853,0xd5b895,stone)
 B(0,centre+.129,sign+.421,4.225,.265,.072,red,cornice)
 lettering(0,centre+.231,sign+.119,'THE LAURA HAYGOOD MEMORIAL',3.985,.193,0x362822)
 lettering(0,centre+.232,sign-.193,'1903',.922,.273,0x352924)
 at(0,centre+.027,0,()=>steps(3.938,2.19,f,5,0xc1ac95))
 for(let s of duo){
  B(s*1.97,centre+1.059,0,.22,2.24,.288,0xad9380,stone)
  for(let i=0;i<5;i++)B(s*1.993,centre+.264+i*.436,.239,.267,.44,f*(1-i/5)+.119,0xbca68e,stone)
  for(let j=0;j<2;j++){
   const y=f+j*level
   at(s*(mid-.292),centre-1.936,s*H,()=>archBay(0,0,y,2.578,false,false,false))
  }
  at(s*mid,(back+centre-3.43)*.5,s*H,()=>{
   lineOf(3,13.431,u=>{for(let h of [1.89,7.711])window(u,0,h,1.563,2.83,false,false)})
  })
  pipe(s*(mid+.11),centre-1.117)
 }
 at(0,back,PI,()=>lineOf(6,19.509,x=>{
  for(let h of [1.88,7.699])window(x,0,h,1.799,2.823,false,false)
 }))
 roofEdge(0,(back+centre)/2,mid*2,centre-back)
 at(0,(back+centre)/2,0,()=>hip(21.788,19.576,top+.487,3.721,tile,.79,11))
 at(0,4.008,0,()=>gable(6.257,2.855,15.052,1.862,0x784331,tile,tile,8))

 for(let s of duo){
  const x=(start+corner)/2,ext=(corner+outer)/2,span=outer-start,depth=side-back
  cover(s*(outer+start)/2,(back+side)/2,span,depth)
  // 每翼靠内的四孔廊，一端通向两楼之间的院子，另一端是砖墙。
  at(s*x,0,0,()=>{
   const hw=(corner-start)/2
   block(-hw,hw,back+.132,side-2.917)
   B(0,(back+.135+side)/2,.021,hw*2,depth-.135,f-.027,basalt,stone)
   row(false,-hw,hw,4,side)
   at(-s*(hw-.213),side-1.704,-s*H,()=>{
    for(let j=0;j<2;j++)archBay(0,0,f+j*level,2.276,false,false,!j)
    steps(1.983,1.491,f,5,0xada390)
   })
   at(-s*(hw+.025),.966,-s*H,()=>{
    for(let h of [1.219,7.261])window(0,0,h,1.643,3.444)
   })
   at(0,back+.132,PI,()=>lineOf(4,hw*2-.714,t=>{
    for(let h of [1.83,7.648])window(t,0,h,1.54,2.748,false,false)
   }))
   roofEdge(0,(back+.127+side)/2,hw*2,depth-.127)
   // 横脊沿面阔方向延伸，接入端墙的双坡檐。
   for(let j=0;j<9;j++){
    let u=j/9
    B(0,(back+side)/2,top+.391+j*.282,hw*2+.764,depth+.802-u*(depth-.104),.299,j%2?tile:0xb04b3b,pantile)
   }
   B(0,(back+side)/2,top+2.919,hw*2+.912,.815,.298,0x963e33,cornice)
  })
  at(s*ext,0,0,()=>{
   const half=(outer-corner)/2,face=side+.357
   block(-half,half,back-.088,face)
   for(let j=-1;j<=1;j++){
    for(let y of [1.989,7.805])window(j*2.052,face,y,j?1.203:1.552,j?2.8:3.014,false,!j,j?0x5d3430:dark)
    B(2.084*j,face+.116,.492,.51,.129,.244,0x423733,screenWall)
    at(0,back-.09,PI,()=>{for(let y of [1.987,7.798])window(j*2.07,0,y,1.31,2.759,false,false)})
   }
   at(s*half,(face+back)*.5,s*H,()=>{
    lineOf(5,12.888,u=>{
     for(let h of [1.818,7.651])window(u,0,h,1.343,2.914,false,false)
    })
   })
   B(0,face+.07,11.621,1.983,.187,1.194,red,fired)
   at(0,face+.217,0,()=>archTrim(1.896,1.013,.204,.23,0xb25b42,fired,9),11.43)
   for(let i=-3;i<=3;i++)B(i*.25,face+.196,11.592,.067,.06,.893-i*i*.039,0x994536)
   B(0,face+.127,12.437,2.747,.193,.341,ash,fired)
   // 门楣上面的三角与老虎窗形状不同，为端墙本身升起的红瓦山尖。
   const d=face-back+.692
   B(0,(face+back)*.5,top-.125,2*half+.661,d,.35,0x914631,fired)
   for(let j=0;j<10;j++){
    const u=(half+.084)*(1-(j+.53)/10),y=top+.167+j*.207
    B(0,(face+back)*.5,y,u*2,d-.599,.214,j===2?red:ash,fired)
    for(let a of duo)B(u*a,(face+back)*.5,y+.023,.571,d+.57,.299,j%2?tile:0xb65040,pantile,1)
   }
   B(0,(face+back)*.5,top+2.215,.437,d+.714,.272,0xa74537)
   for(let a of duo)pipe(a*(half-.072),face+.189)
  })
  // 内转角实拍中下部是红砖窗套，楼上另有一扇小横窗，转角留白落水管。
  const throat=(mid+start)*.5
  at(s*throat,0,0,()=>{
   const hw=(start-mid)*.5
   block(-hw+.018,hw-.018,back+.311,-1.173)
   window(0,-1.173,1.473,1.606,3.197,false,false)
   window(0,-1.173,7.98,1.659,1.567,false,false)
   B(0,-1.011,6.096,hw*2+.132,.235,.584,0xc1a688,stone)
   pipe(s*(hw-.145),-.967)
   at(0,back+.311,PI,()=>{for(let j of [1.768,7.681])window(0,0,j,1.428,2.896,false,false)})
   roofEdge(0,(back-.861)*.5,hw*2,-1.484-back)
   at(0,(back-.861)*.5,0,()=>hip(hw*2+.423,-.973-back,top+.393,1.035,tile,.563,4))
  })
  // 拱廊前的低灌木、通风口和靠台阶两旁的界石。
  for(let x of [3.204,5.221,7.188,8.761]){
   let u=s*x
   B(u,centre+.683,.017,x>8?1.434:1.979,1.237,.137,0x807b5f,stone)
   B(u,centre+.723,.154,x>8?1.384:1.782,.954,.272,0x456132,leaf,.218)
   if(x>7)B(u,centre+.684,.247,1.308,.839,.991,0x557336,leaf,.21)
  }
  for(let u of [start+.976,start+3.753,corner-3.156,corner-1.26]){
   B(s*u,side+.741,.033,1.926,1.035,.256,0x697b4c)
   B(s*u,side+.726,.259,1.623,.982,.792,0x4d7938,leaf,.223)
   B(s*u,side+.745,.967,1.035,.725,.256,0x61813f,leaf,.194)
  }
  B(2.441*s,centre+.725,0,.423,.376,1.132,0xb4a18b,stone)
  B(2.441*s,centre+.725,1.099,.477,.446,.138,cream,stone)
 }
}

// 只在这里使用成对的宽冠树。枝条上方长出小叶簇，两个向内的主枝留出门口的视线。
function jingHaiCanopy(g,x,z,sign){
 const d=sign>0?1:-1,h=d>0?.52:0
 // 白灰刷至第一次分叉以下。根颈比树干宽，树牌在靠近铺地的一面。
 const bark=0x5c4536,pale=0xc8c8b1
 B(x,z,.018,1.702,1.512,.381,pale)
 B(x,z,.363,1.407,1.354,1.177,0xe1dcc7)
 B(x+.067*d,z,1.49,1.301,1.24,1.94+h,bark)
 for(let j=0;j<4;j++){
  const a=j*H+.432+sign*.178
  B(x+cos(a)*.731,z+sin(a)*.731,.076,.828,.431,.364,0xc7c6ae,stone,0,-a)
 }
 B(x-d*.29,z+.66,1.893,.679,.098,.367,0x244d42)
 B(x-d*.29,z+.723,2.13,.516,.034,.031,0xdcd7b5)
 for(let j=0;j<3;j++)B(x-d*.29,z+.722,1.981+.042*j,.384,.031,.014,0xacbaa2)
 const origin=[x,z,2.324+h]
 function branch(v,b,t,n,tone=bark){
  overheadBar(...v,...b,n,tone)
  overheadBar(...b,...t,n*.72,tone)
 }
 function canopy(t,r,q,small){
  const [a,b,y]=t,idx=boxes.length
  const pitch=.147+.029*(q%4)+vary(-.01,.01)
  r*=vary(.654,.792)
  B(a,b,y-.376*r,r*1.267,r*1.115,.769*r,0xdeebda,65,pitch)
  if(!small){
   B(a+.096*r*d,b+.061*r,y+.342*r,.961*r,.814*r,.346*r,0xf8fbeb,65,pitch+.017)
   B(a-.146*r*d,b-.306*r,y-.124*r,.79*r,.953*r,.656*r,0xe5ead8,65,pitch-.021)
  }
  crownTips(g,idx,t,small)
  if(!small)for(let k=0;k<4;k++){
   const phi=k*H+q*.831,r1=vary(.49,.7)*r
   const X=a+cos(phi)*r1,Z=b+sin(phi)*r1,Y=y+vary(-.271,.49)*r
   let i=boxes.length
   B(X,Z,Y-.174*r,r*.662,r*.671,r*.408,k&1?0xe1e7de:0xd1dfcf,65,pitch+.018*k)
   B(X+.035*r,Z-.022*r,Y+.238*r,r*.469,r*.457,r*.192,0xf6f7eb,65,pitch+.012*k)
   crownTips(g,i,[X,Z,Y],true)
  }
 }
 for(let [j,v] of [
   [-1.85,.72,6.113,-6.273,1.465,11.54,-10.315,1.395,14.324,4.91],
   [1.312,-.542,7.329,5.233,-1.453,11.375,7.801,-.106,13.211,5.208],
   [.552,2.473,6.618,1.84,5.789,11.173,2.685,8.403,13.342,4.902],
   [-.319,-1.445,7.773,-3.274,-2.463,13.941,-4.533,-3.64,17.491,5.757],
   [1.254,1.343,9.034,2.536,1.471,14.528,2.881,2.764,18.917,6.733],
   [-1.219,1.539,8.713,-3.304,3.79,13.41,-6.881,5.123,16.675,5.285]
  ].entries()){
   const pt=k=>[x+d*v[k]+(j%2?-.28:.24),z+v[k+1]+h*(j%2?-1:1),v[k+2]+h*(2-j%4)]
   const a=pt(0),b=pt(3),c=pt(6)
   const t=[(a[0]+b[0])*.5+.34*d,(a[1]+b[1])*.5,a[2]*.315+b[2]*.685]
   const y=[(c[0]+b[0])*.5-.552*d,(c[1]+b[1])*.5+.351,b[2]*.377+c[2]*.623]
   branch(origin,a,t,j<2?.698:.547)
   branch(t,b,c,.357,0x624c3b)
   const left=[b[0]-.543*d,b[1]+1.574,b[2]+1.632],right=[y[0]+2.213*d,y[1]-.771,y[2]+2.447]
   branch(b,left,[left[0]-1.716*d,left[1]+.273,left[2]+1.013],.241,0x694f3b)
   branch(b,y,right,.231,0x695240)
   canopy(c,v[9],j,false)
   canopy([left[0]-1.716*d,left[1]+.273,left[2]+1.013],v[9]*.744,j+3,false)
   canopy(right,v[9]*.715,j+1,true)
   if(j>1)canopy(b,v[9]*.731,j+2,false)
 }
}
function jingHaiSquare(){
 const saved=seed
 // 全景里两侧草地由低石栏围合，灰砖场地里隔几步有一方青砖。
 rect(40,-118.282,64.927,13.618,'#c6c2b5',0,.7)
 rect(40,-119.029,28.699,17.929,'#c9c5b9',0,.386)
 for(let i=-3;i<=3;i++)for(let j=0;j<4;j++){
  const x=40+i*3.55,z=-115.521-j*3.524
  if(abs(i)<=2&&j>=2)continue
  rect(x,z,.988,1.023,'#81917b')
  for(let s of duo)rect(x+.176*s,z,.023,1.026,'#aaafa1')
 }
 for(let j=-9;j<=9;j++)rect(40+j*1.278,-117.879,.046,8.238,'#b7b3a9')
 for(let j=0;j<12;j++)rect(40,-114.279-j*.638,24.371,.037,'#b9b4ab')
 for(let s of duo){
  const x=40+s*14.177,z=s<0?-118.254:-118.616
  const c=40+s*21.263
  rect(c,-117.957,17.05,7.926,'#8b9d60',0,1.623)
  rect(40+s*12.281,-124.839,2.601,10.816,'#bbb7a6',0,.616)
  for(let j=0;j<6;j++)rect(40+s*12.281,-122.321-j*.961,2.59,.078,'#a6a192')
  for(let i=0;i<6;i++){
   const u=40+s*(12.732+i*3.014)
   B(u,-114.462,.01,.319,.341,.619,0xb3ad9a,stone)
   B(u,-114.462,.607,.373,.382,.079,0xd2cbb7,stone)
   if(i<5)B(u+s*1.507,-114.462,.389,2.801,.216,.18,0xc6beaa,stone)
  }
  B(40+s*12.697,-117.311,.407,.174,4.135,.184,0xbbae93,stone)
  for(let j=0;j<3;j++)B(40+s*12.697,-115.245-2.068*j,.027,.311,.305,.622,0xaca692,stone)
  ring(x,z,.011,1.752,.285,.187,0x9f9c83,stone,15)
  rect(x,z,3.507,3.507,'#81895a',0,1.75)
  soft(x,z,5.684,4.155,0,1.32)
 }
 // 西翼楼下的自行车与石质文保牌。
 for(let i=0;i<4;i++)parkedCycle(17.841+i*1.079,-123.601-i*.159,.368+.093*i,[0x264f51,0x586269,0x554741,0x454648][i],i===2)
 B(47.028,-117.059,.007,2.591,.666,.231,0xa8a293,stone)
 B(47.028,-117.059,.241,2.179,.361,1.343,0xe3ded1,stone)
 lettering(47.028,-116.851,1.182,'江苏省文物保护单位',1.537,.173,0x904933)
 lettering(47.028,-116.851,.799,'景海女子师范学校旧址',1.985,.206,0x944330)
 reserve(40,-130.172,66.354,23.967)
 reserve(40,-115.69,56.297,6.93)
 // 红楼（景海女子师范学校旧址 1903）前庭长椅、陶土花钵与柔光暖洗墙灯
 heritageBench(31.5,-116.8,0)
 heritageBench(50.8,-116.8,0)
 heritagePlanter(34.61,-119.42,1.5,.91)
 heritagePlanter(45.39,-119.42,1.5,.91)
 for(let ux of [32.88,47.12])heritageUplight(ux,-119.886)
 seed=saved
}
function museumHall(){
 const ochre=0xa76241,stonework=0x594439,sill=0xddd5b9,trim=0xf4f3e7,frame=0xc0bfaa,oak=0x4a3126
 cover(0,0,34,20);cover(0,11.3,12.5,3.3)
 B(0,0,0,34.4,20.4,.78,0xbdb599,stone)
 B(0,0,.75,34.23,20.23,2.46,stonework,22)
 B(0,0,3.18,34,20,7.86,ochre,fired)
 B(0,0,10.73,34.6,20.6,.39,0xe4aa74,6)
 B(0,0,11.12,35.2,21.2,.38,sill,6)
 hip(35.9,21.65,11.88,3.06,0x91392d,.36,6)
 // Paired rows of windows above a rough stone plinth.
 edges(34,20,(l,k)=>{
  let n=k%2?5:9
  lineOf(n,l-1,(x,d,j)=>{
   if(k===0&&abs(x)<5) return
   let w=d-.75
   B(x,.12,3.2,w,.24,1.4,0x3f5050,sash,.065*j)
   B(x,.16,3.15,w+.3,.38,.13,sill,6)
   B(x,.14,4.18,w,.25,.068,frame)
   B(x,.094,4.85,w,.24,.84,0x655d54,22)
   B(x,.087,5.96,w,.22,3.58,0x445957,sash,.58-j*.032)
   for(let i=1;i<=3;i++)B(x,.211,6.02+i*.792,w,.088,.063,frame,6)
   at(x,.295,0,()=>vault(w,w*.452,.159,ochre,fired,7),9.54-w*.452)
   at(x,.373,0,()=>archTrim(w,w*.453,.191,.241,0x834729,fired,7),9.525-w*.452)
   B(x,.378,9.59,.194,.212,.764,0xc39369,stone)
   B(x,.175,5.84,w+.14,.43,.17,0xd69869,6)
  })
  for(let dir of duo){
   B(dir*(l*.5-.76),.21,.7,.79,.59,10.05,stonework,22)
   B(dir*(l*.5-1.23),.39,.29,.15,.18,10.77,0x8b573a,6)
  }
 })
 // White stone arch, clerestory and an inset double door.
 B(0,10.72,0,11.38,2.36,11.97,ochre,fired)
 for(let s of duo){
  B(s*4.91,11.92,.12,1.79,1.23,11.92,0x886046,22)
  B(s*4.91,11.96,0,1.89,1.36,.83,trim,stone)
  B(s*4.91,11.96,11.86,2.03,1.53,.43,trim,6)
 }
 B(0,11.12,11.83,8.96,2.52,.53,sill,6)
 B(0,11.1,12.34,8.21,2.29,.42,trim,6)
 B(0,11.986,5.85,5.64,.2,4.29,0x565e4d,curtain,.47)
 for(let j=-3;j<=3;j++)B(j*.733,12.124,5.88,.069,.077,4.2,trim,6)
 for(let j=0;j<=6;j++)B(0,12.135,5.93+j*.662,5.65,.08,.063,trim,6)
 at(0,12.296,0,()=>vault(5.925,2.918,.223,ochre,fired,34),7.26)
 for(let j=0;j<25;j++){
  let a=(j-12)*PI/25
  B(3.062*sin(a),12.487,7.212+3.132*cos(a)-.268,.429,.516+.006*(j%2),.536,trim,overheadSteel,-a)
 }
 for(let s of duo){
  B(s*3.08,12.35,0,.51,.66,7.26,trim,stone)
  B(s*2.39,12.36,0,1.19,.81,4.52,trim,stone)
  for(let j of [2.13,2.42,2.71])B(s*j,12.816,0,.14,.15,4.32,0xe9e9de)
  B(s*2.41,12.45,4.19,1.29,1.1,.31,trim,6)
 }
 B(0,12.04,0,3.78,.24,4.43,0x312425)
 for(let s of duo){
  B(s*.76,12.207,.14,1.44,.163,3.73,oak,fired)
  B(s*.76,12.33,.89,1.12,.142,2.47,0x392d26)
  B(s*.76,12.337,3.5,1.17,.14,.26,0x856041)
  B(s*.13,12.42,1.59,.063,.12,.62,0xe7bd70)
 }
 B(0,12.31,4.38,6.09,.77,1.62,trim,6)
 B(0,12.69,4.58,5.88,.21,1.23,0x792d21,6)
 lettering(0,12.844,5.19,'館物博學大州蘇',5.32,.788,0xffebbc,false,false,true)
 B(0,12.56,5.85,6.54,.89,.24,trim,6)
 B(0,12.66,0,3.68,1.3,.126,0xa29984,stone)
 // The former gymnasium's white stone sign is still in place above the
 // red museum board. Both inscriptions read from right to left.
 B(0,12.248,10.914,7.346,.751,1.981,0xb9b5a8,stone)
 B(0,12.627,11.032,7.058,.121,1.719,0xe2dfcf,cornice)
 for(let s of duo){
  B(s*3.496,12.738,11.027,.128,.174,1.743,0xaca798,stone)
  B(0,12.736,11.851+s*.821,6.974,.146,.102,0xb8b4a1,stone)
 }
 lettering(0,12.827,11.927,'館育體',5.674,1.12,0x3c413f,false,false,true)
 B(0,12.617,10.491,.382,.342,.448,0xd8d3c1,stone)
 B(0,12.634,10.783,.53,.357,.185,0xe4dfcc,cornice)
 // Small opening light within the arched transom.
 B(0,12.283,7.49,1.638,.207,.703,0x262d2e)
 for(let s of duo){
  B(s*.823,12.407,7.456,.069,.098,.804,0xdadbd0)
  B(0,12.442,7.823+s*.374,1.713,.168,.069,0xdadbd0)
 }
 // Black plant pots stand beside the two rough stone piers.
 for(let s of duo){
  at(s*6.847,13.174,0,()=>{
   soft(0,0,1.66,1.391)
   B(0,0,.045,.927,.854,.481,0x2c2827)
   B(0,0,.473,1.142,1.071,.51,0x393632)
   B(0,0,.932,1.239,1.163,.157,0x1d1e1b)
   B(0,0,1.087,.999,.961,.03,0x554336)
   B(0,0,1.112,.31,.311,.469,0x62432e)
   for(let i=0;i<13;i++){
    const a=i*2.399+.48*s,u=.662+i*.041,y=2.407-i*.055
    at(0,0,a,()=>{
     overheadBar(0,0,1.467,.733*u,0,y,.132,i%2?0x58762b:0x496323)
     overheadBar(.711*u,0,y,1.482*u,0,y-.251,.174,i%2?0x779f35:0x69902e)
     B(.731*u,0,y-.045,.52,.258,.133,i%2?0x749735:0x61832a,pine)
    })
   }
  })
  B(s*6.512,10.663,.042,.142,.125,11.073,0x784731)
  B(s*11.276,10.518,.227,.132,.145,10.839,0x754731)
 }
 // Lamps immediately flank the doorway at a lower level than the sign.
 for(let s of duo){
  B(s*4.991,12.713,4.17,.279,.282,.815,0x382c28)
  B(s*4.991,12.869,4.252,.221,.213,.589,0xffe2a5,bulb)
  B(s*4.991,12.731,4.832,.397,.487,.151,0x372923,cornice)
 }
}
function scienceHall(){
 const pale=0xf6f2e8,trim=0xa5b6b4,slate=0x4e6668,recess=0x95918b,window=0x425869
 // The flat service roofs sit inside a sloping collar, not under a single hip.
 function cap(w,d,y){
  B(0,0,y-.21,w+.82,d+.82,.38,trim,6)
  edges(w+.232,d+.232,(l,i)=>{
   B(0,.216,y-.318,l,.146,.076,0xe1c694,bulb,.192)
   B(0,-1.441,y+1.849,l-2.771,.168,.105,0xeacf9b,bulb,.336)
  })
  B(0,0,y+.12,w+1.32,d+1.32,.42,pale,6)
  B(0,0,y+.53,w-.09,d-.09,.11,0x756f6c,5)
  for(let j=0;j<4;j++){
   let a=w+.49-j*1.32,b=d+.49-j*1.32
   edges(a,b,(l,i)=>B(0,-.46,y+.58+j*.56,l,1.19,.62,tint(slate,1+.062*j),pantile,i%2))
  }
  edges(w-4.57,d-4.57,l=>B(0,0,y+2.79,l+.55,.58,.43,0xd7e3df,6))
  if(w>21)for(let j=-1;j<=1;j++){
   B(-w*.18,j*2.05,y+.64,4.1,1.57,1.15,0xc1c3b8,6)
   B(-w*.18,j*2.05,y+1.79,3.87,1.39,.17,0x838d91,screenWall)
  }
 }
 function colonnade(w,d,forward=false){
  let f=5,F=4.17,h=f*F+1
  cover(0,0,w,d)
  B(0,0,0,w,d,h,pale,stone)
  B(0,0,0,w+.38,d+.38,.75,0xb5aea0,stone)
  edges(w,d,(l,i)=>{
   if(forward&&!(i%2)){
    // Three bays of continuous ribbons with narrow tall flanking windows.
    B(0,.074,.943,l-2.236,.214,h-1.513,recess,6)
    for(let k of duo){
     for(let t of [.018,.566])B((l*.5-1.48-t*5.667)*k,.443,.368,1.224,1.254,h+.046,pale,stone)
    }
    for(let f=0;f<5;f++){
     const y=1.238+4.089*f
     for(let t of duo)B(t*(l*.5-3.239),.246,y,2.733,.276,3.112,window,sash,.333+.164*f)
     B(0,.306,y,15.973,.228,2.642,window,sash,.112+.133*f)
     B(0,.323,y+2.643,16.028,.488,1.354,pale,stone)
     for(let t of duo)B(t*5.741,.471,y+.208,.407,.311,3.956,pale,6)
    }
    return
   }
   if(forward&&i%2){
    for(let j=0;j<f;j++)B(-l*.31,.06,1.34+j*F,2.19,.29,2.91,window,sash,.25)
    B(-l*.195,.18,0,.45,.41,h,trim)
    return
   }
   let n=max(2,round((l-2)/4.44))
   B(0,.092,.83,l-2.14,.24,h-1.36,recess)
   lineOf(n,l-2.29,(x,sp,a)=>{
    for(let j=0;j<f;j++)B(x,.27,1.45+j*F,sp-.66,.23,2.47,window,sash,((j+1)*13+a*9)%19/21)
   })
   for(let j=0;j<f;j++){
    let y=j*F+4.07
    B(0,.34,y,l-1.71,.51,1.23,j===f-1?trim:0xc6c9bf,stone)
    if(j<f-1)for(let t=0;t<2;t++)B(0,.53,y+.29+.48*t,l-1.43,.33,.18,0x889894)
   }
   at(0,.51,0,()=>verticalPiers(l-2.08,n,.61,h-.73,.67,1.13,pale))
  })
  cap(w+1.8,d+1.8,h+.09)
 }
 for(let s of duo){
  at(s*39.4,-9.96,0,()=>colonnade(34.1,18.7))
  at(s*43.42,15.51,0,()=>colonnade(25.89,15.51,true))
  at(s*17.39,-6.5,0,()=>{
   let w=13.93,d=26.65
   cover(0,0,w,d)
   B(0,0,0,w,d,29.6,pale,stone)
   B(0,0,0,w+.34,d+.37,1.16,0xb6afa2,stone)
   edges(w,d,(l,i)=>{
    if(i%2){
     for(let j=0;j<5;j++)B(4.2,.18,j*4.23+1.35,3,.36,2.7,window,sash,.57)
     B(0,.11,23.12,l,.58,1.32,trim)
     return
    }
    B(0,.19,.85,7.3,.62,20.47,recess)
    for(let j=0;j<5;j++){
     let y=1.31+4.08*j
     for(let u of duo)B(1.82*u,.58,y,2.92,.22,2.76,window,sash,.3+((j+3*u+6)%3)/4.44)
     for(let t=0;t<3;t++)B(0,.73,y+2.91+.36*t,7.35,.43,.2,trim)
    }
    B(0,.78,.87,.53,.56,21.18,pale)
    for(let u of duo){
     B(u*5.45,.29,.22,2.87,.99,23.27,pale,stone)
     B(u*5.98,.7,20.42,.89,.92,10.51,trim,stone)
    }
    B(0,.47,21.51,12.86,1.19,.78,trim,stone)
    B(0,.48,22.29,10.43,.29,5.83,0xe8e6da,stone)
    B(0,.76,22.94,5.64,.42,4.39,trim,stone)
    B(0,.98,23.34,4.65,.16,3.57,window,sash,.39)
    B(0,.51,27.99,13.47,1.32,.71,trim,6)
   })
   B(0,0,28.63,w+.83,d+.87,.56,trim,6)
   B(0,0,29.21,w-.83,d-1.04,2.34,0x4b5552,screenWall)
   edges(w+.55,d+.99,(l,i)=>verticalPiers(l-1,i%2?6:3,29.19,2.4,.71,1.09,pale))
   B(0,0,31.39,17.6,29.57,.64,ivory,6)
   edges(17.31,29.17,(l,i)=>B(0,.124,31.275,l,.13,.122,0xf1d8ae,bulb,.236))
   hip(17.91,29.71,32.54,4.51,slate,.95,6)
   for(let v of duo)at(0,v*11.73,v===1?0:PI,()=>gable(9.86,2.39,32.6,3.83,pale,0xa7b4b8,trim,7))
  })
 }
 // A single high span frames the rear lawn. Thin side links enclose
 // the two light courts, leaving the middle of the gateway open.
 for(let s of duo){
  at(s*52.07,3.690,0,()=>{
   cover(0,0,6.44,9.229)
   if(s===1){
    B(0,0,4.763,6.472,9.35,16.944,pale,stone)
    B(-.966,0,0,4.54,9.35,4.763,pale,stone)
    for(let q of duo)B(2.272,4.072*q,0,1.919,1.189,4.769,pale,stone)
   }else B(0,0,0,6.472,9.35,21.707,pale,stone)
   for(let t of duo)at(3.247*t,0,t*H,()=>{
    const alcove=s===1&&t===1
    for(let i=alcove?1:0;i<5;i++){
     B(0,.103,.951+i*4.17,7.275,.29,2.965,window,sash,.2+i*.137)
     B(0,.182,3.95+i*4.17,8.155,.429,.373,trim,6)
    }
    for(let k of duo)B(k*1.289,.227,alcove?4.763:.31,.322,.418,alcove?16.793:21.245,pale,stone)
   })
   B(0,0,21.534,6.903,9.32,.741,trim,6)
   B(0,0,22.259,5.878,9.51,.376,0x73827e,5)
  })
 }
 B(0,-4.6,16.33,21.4,17.62,.89,0xbcb9ab,stone)
 B(0,-4.6,17.2,21.4,17.6,4.61,pale,stone)
 for(let s of duo)at(0,-4.6+8.91*s,s>0?0:PI,()=>{
  B(0,.36,17.31,21.38,1.05,1.6,trim,stone)
  B(0,.39,19.22,21.39,.91,2.38,window,sash,.68)
  verticalPiers(21,6,19.01,2.7,.41,1.44,pale)
  B(0,.86,17.11,1.37,.27,1.85,0xb18450,stone)
 })
 at(0,-4.6,0,()=>cap(21.19,19.48,21.98))
 sciencePorch()

}
function lingHall(){
 // 正面朝东，塔楼东西面各六扇窗，面向操场和荷花塘的一侧各八扇。
 const tile=0xeeeae1,pink=0xdabdab,trim=0xe6dfd3,lime=0xf4f1e7,line=0xb8ab9c
 const face=0x355361,deep=0x223641,blue=0x28424a,steel=0x5b6260,base=0xa69282
 const W=26.443,D=26.885,Z=-10.473,F=Z+D*.5,C=59.686
 const pillar=(x,z,f,w,h,c)=>B(x,z,f,w,w,h,c,cornice)
 function slit(x,y,w,h,t){
  const v=((t*19+7)%67)/67,high=((t*137+343)%103)/103
  // 浅色外挑窗眉，窗洞内保留下侧两小扇，卷帘高度随格而变。
  B(x,.056,y,w+.158,.184,h+.159,0x99978a,cornice)
  B(x,.139,y+.093,w,.109,h,high>.42?blue:0x334d52,14,v>.73?.548+.178*v:.061+.344*v)
  B(x,.158,y+h+.102,w+.316,.423,.074,trim,cornice)
  B(x,.178,y+.021,w+.24,.321,.093,0xddd6c8,cornice)
  if(high>.288){
   const blind=min(.77,high*.868)*h
   B(x,.204,y+h+.067-blind,w-.063,.049,blind,v>.79?0x408582:v>.477?0x386e6c:0x315957,cornice)
  }
  B(x,.218,y+.543,w-.032,.062,.048,0x9caaa5,cornice)
  if(w>1.12)B(x,.233,y+.105,.046,.056,.428,0xb0b1a6,cornice)
 }
 cover(0,15.26,26.184,33.16)
 at(0,Z,0,()=>{
  cover(0,0,W,D)
  B(0,0,0,W,D,C,tile)
  B(0,0,.003,W+.316,D+.317,.814,base,stone)
  edges(W,D,(L,n)=>{
   const side=n%2,b=L*.5
   for(let s of duo){
    const u=s*(b-1.088)
    B(u,.087,.804,2.172,.197,C-.805,trim)
    B(s*(b-2.344),.158,1.145,.461,.096,C-1.568,side?0x435567:0xd8cebf,cornice)
    B(s*(b-.198),.226,14.257,.384,.167,C-14.172,0xebdfc6,bulb,.117)
    if(side)B(s*(b-2.52),.211,14.248,.171,.141,C-14.619,0xd8c8b6,bulb,.121)
   }
   B(0,.123,7.44,.281,.195,29.292,0x4a5253,cornice)
   B(0,.126,37.463,.282,.198,13.882,0x4a5253,cornice)
   for(let j=0;j<13;j++){
    const y=11.737+3.047*j
    B(0,.116,y-.612,L-.097,.184,j===0||j===8?.211:.117,0xd7c8b9,cornice)
    for(let s of duo)for(let i=0;i<(side?4:3);i++){
     const x=s*(side?[1.94,4.459,6.983,9.478]:[2.818,5.194,8.207])[i]
     if(j===0&&n===0&&abs(x)<8.13)continue
     if(j===0&&side&&x*(n===1?-1:1)>-3.25)continue
     slit(x,y,side?1.7:i===1?.853:1.56,1.821,(j+1)*37+i*13+(s+2)*7+n*43)
    }
   }
   // 低层窗间有突出的竖带，两条裙楼只挡住靠东的一段。
   for(let j=0;j<3;j++){
    B(0,.1,3.81+j*3.846,L-.101,.213,.236,pink,cornice)
    for(let s of duo)for(let i=0;i<(side?4:3);i++){
     const x=s*(side?[1.935,4.478,6.988,9.481]:[2.784,5.187,8.286])[i]
     if((side&&x*(n===1?-1:1)>-3.16)||n===0)continue
     slit(x,.967+j*3.619,side?1.619:i===1?.921:1.715,2.117,(n+3)*43+i*19+s*2+j*11)
     if(j===0)B(x+.918,.206,.771,.376,.282,10.773,lime,cornice)
    }
   }
   B(0,.118,50.784,b*2+.026,.204,.294,pink,cornice)
   B(0,.167,57.312,L+.093,.256,.157,0xd5c6b8,cornice)
   // 顶层的窄长窗跨两层，中间是玻璃板上的金属圆方纹。
   for(let s of duo)for(let i=0;i<(side?3:2);i++){
    const x=s*(side?[4.656,7.131,9.587]:[5.195,8.214])[i]
    const w=!side&&!i?.87:1.623
    B(x,.105,51.596,w+.195,.265,5.368,0xa49f91,cornice)
    B(x,.239,51.721,w,.125,5.138,blue,14,.19+.103*i)
    B(x,.317,52.217,w-.061,.054,1.71,0x387273,cornice)
    B(x,.316,54.761,w-.061,.047,1.67,0x325c60,cornice)
    B(x,.348,54.103,w+.074,.106,.154,0x909995,cornice)
    B(x,.267,56.933,w+.29,.387,.111,lime,cornice)
   }
   B(0,.191,50.988,7.176,.532,8.78,0x59767d,cornice)
   B(0,.458,51.128,6.933,.137,8.497,0x385766,curtain,.183)
   for(let j=-3;j<=3;j++){
    B(j*1.159,.55,51.082,.056,.083,8.605,0x6c8585,cornice)
    B(0,.562,55.324+j*1.242,7.075,.087,.063,0x536973,cornice)
   }
   const mark=(r,count,angle,gauge)=>{
    for(let i=0;i<count;i++){
     const a=angle+i*TAU/count,d=angle+(i+1)*TAU/count
     overheadBar(r*sin(a),.664,55.33+r*cos(a),r*sin(d),.664,55.33+r*cos(d),gauge,0xb7a789)
    }
   }
   mark(2.364,24,0,.111);mark(2.344,4,0,.122);mark(2.608,4,PI/4,.109)
   for(let s of duo){
    B(s*(b-1.445),.186,58.55,.18,.191,2.156,0x8c8982,cornice)
    B(s*(b-1.445),.244,60.49,.291,.275,.268,0xbeb7a8,cornice)
    B(s*7.773,.178,58.645,8.385,.481,.976,lime,cornice)
    B(s*7.681,.421,59.494,8.297,.438,.172,0xf0e6ce,bulb,.117)
   }
  })
  // 两个开敞暗角之间是一列小竖肋，挑檐上有两排照明小盒。
  B(0,0,C-.089,22.681,22.874,4.429,0x485657)
  edges(24.26,24.313,(l,n)=>{
   B(0,.162,C-.149,16.861,1.698,2.735,tile,cornice)
   B(0,.733,62.249,16.876,.403,1.574,0x465354,cornice)
   for(let s of duo){
    B(s*11.743,.352,59.601,.822,1.528,4.357,tile,cornice)
    B(s*11.752,1.113,59.664,.387,.141,4.267,0xf0e6cf,bulb,.124)
   }
   for(let j=-3;j<=3;j++){
    const x=2.269*j
    B(x,.938,C+.014,.167,.635,4.076,trim,cornice)
    B(x,1.238,62.317,.272,.427,1.429,lime,cornice)
    B(x,1.412,62.484,.36,.367,.377,0x70716c,cornice)
    B(x,1.529,62.645,.311,.233,.108,0xe1d4b9,bulb,.131)
   }
  })
  B(0,0,63.799,28.929,29.023,.443,trim,cornice)
  B(0,0,64.227,29.647,29.791,.361,lime,bulb,.111)
  B(0,0,64.583,29.934,30.089,.334,tile,cornice)
  const rise=.66
  for(let i=0;i<18;i++){
   const w=29.362-i*1.606,red=i<9,c=red?0xbe4b54:0x454852
   B(0,0,64.914+i*rise,w,w+.122,rise+.009,tint(c,1.0+i*.006),red?13:roof)
  }
  for(let s of duo)for(let t of duo){
   overheadBar(14.722*s,14.771*t,65.623,.092*s,.094*t,76.904,.178,0x914941)
   overheadBar(7.542*s,7.594*t,71.305,.161*s,.164*t,76.973,.104,0xc57964)
  }
  for(let n=0;n<4;n++)at(0,0,n*H,()=>{
   for(let j=0;j<2;j++){
    const r=14.528-7.251*j,y=65.436+5.944*j
    const p=j?5:10
    for(let k=0;k<p;k++){
     const x=r*1.857*((k+.5)/p-.5)
     B(x,r,y,.404,.438,.24,0x513d3b)
     B(x,r+.13,y+.218,.312,.267,.128,0xcba58f,bulb,.022)
    }
    B(0,r+.168,y-.059,2*r-.084,.136,.171,j?0x8b564b:0xbd6255,bulb,j?.062:.021)
    for(let side of duo){
     for(let m=0;m<6;m++){
      const rx=14.675-.806*(m+j*9),z=rx+.081
      B(side*rx,z,65.572+(m+j*9)*rise,.187,.187,.169,0xdda15c,bulb,.032)
     }
    }
   }
  })
  B(0,0,76.756,.551,.561,.517,steel,cornice)
  B(0,0,77.208,.142,.143,2.352,0x5d6462,cornice)
 })
 // 裙楼外墙从西往东是两对窗、一处加宽跨和三对窗。南面西头底层挑空。
 function wingGlass(x,y,w,h,code,guard=false){
  const v=((code*67+23)%79)/79
  B(x,.048,y,w+.132,.131,h+.164,0x887f73,cornice)
  B(x,.12,y+.071,w,.086,h,v>.417?0x36524e:0x29454a,curtain,v*.599)
  const count=w>4?5:2
  for(let j=1;j<count;j++)B(x-w*.5+j*w/count,.18,y+.074,.06,.08,h,0x56615e,cornice)
  for(let q of [.239,.772])B(x,.181,y+h*q,w-.013,.079,.061,steel,cornice)
  if(v>.571)B(x+.008,.169,y+h*.319,w-.068,.034,h*(.367+.255*v),0x326566,cornice)
  if(!guard&&count===2){
   for(let a of duo)B(x+a*w*.247,.187,y+.088,.047,.057,h*.204,steel,cornice)
   if(v>.332&&v<.449){
    const u=x+w*.24
    B(u,.293,y+.074,w*.395,.331,.05,0x717471,cornice)
    for(let a of duo)overheadBar(u+a*w*.19,.44,y+.087,u+a*w*.19,.213,y+h*.239,.041,0x7c817b)
   }
  }
  B(x,.105,y-.019,w+.228,.384,.107,trim,cornice)
  if(guard){
   B(x,.264,y+.954,w,.073,.076,0x727673,cornice)
   for(let j=0;j<23;j++)B(x+(j-11)*w*.043,.258,y+.036,.037,.074,.949,steel,cornice)
  }
 }
 function wingAC(s){
  // 航拍中机组集中在屋面西半部，南侧三列较长。白框内是竖向深灰百叶。
  for(let row=0;row<3;row++){
   const x=s*(row-1)*2.089,count=(s<0?8:6)-row*2,z0=s<0?-11.937:-11.228
   for(let a of duo)B(x+a*.397,z0+(count-1)*1.153,14.318,.164,count*2.327,.185,0xa8a8a2,cornice)
   for(let i=0;i<count;i++){
    const z=z0+i*2.306
    B(x,z,14.494,1.226,1.351,1.74,0xf0f0e9,cornice)
    for(let a of duo){
     B(x+.114*a,z+.676*a,14.58,.777,.042,1.557,0x6a777c,18)
     B(x+.614*a,z,14.644,.049,.896,1.435,0xb8b9af,18)
    }
    B(x,z,16.225,.969,1.098,.081,0xbebdb1,cornice)
    B(x,z,16.306,.822,.822,.021,0x8a9290,19)
   }
  }
  for(let j=0;j<2;j++){
   const z=-14.228-j*.769
   B(0,z,14.479,6.257,.213,.192,trim,cornice)
   B(-s*3.041,z-1.098,14.485,.206,2.376,.206,trim,cornice)
  }
  for(let j=0;j<4;j++)B(-s*3.223+1.876*s*j,-19.966,14.314,.737,.601,.591,0xc8cbc4,19)
 }
 for(let s of duo)at(s*16.823,7.198,0,()=>{
  const w=9.054,d=41.48,half=w*.5,E=d*.5,open=s<0
  cover(0,0,w,d)
  if(open){
   B(0,0,3.702,w,d,10.168,tile,stone)
   B(0,3.257,0,w,34.966,3.705,tile,stone)
   B(-s*2.401,-17.483,0,4.251,6.515,3.703,tile,stone)
   B(s*2.101,-17.53,.02,4.821,6.569,.094,0xb8aea2,cornice)
   for(let u of [-20.369,-14.528])for(let a of [4.217,.003]){
    pillar(s*a,u,.102,.623,3.611,lime)
    pillar(s*a,u,.039,.664,.795,base)
    pillar(s*a,u,.83,.652,.154,pink)
   }
   B(s*4.237,-17.454,3.493,.581,6.559,.316,trim,cornice)
   B(s*2.13,-20.42,3.507,4.815,.577,.281,trim,cornice)
   at(-s*.274,-17.531,s*H,()=>{
    wingGlass(0,1.032,4.23,2.131,75)
    B(0,1.928,3.581,1.172,.228,.077,0xffeed3,bulb,.118)
   })
  }else B(0,0,0,w,d,13.87,tile,stone)
  for(let a of duo){
   const outside=a===s
   at(a*half,0,a*H,()=>{
    const runs=outside?[-18.986,-15.77,-12.554,-9.338,.327,3.543,6.759,9.975,13.191,16.407]:[-2.988,.269,3.526,6.783,10.04,13.297,16.554,19.211]
    for(let j=0;j<3;j++){
     const y=.963+j*4.179
     B(0,.097,y+2.856,d+.016,.225,.227,pink,cornice)
     for(let [i,u] of runs.entries()){
      if(j===0&&((outside&&open&&i<2)||(!outside&&i>=6)))continue
      const x=-a*u
      wingGlass(x,y,outside?2.142:i===7?1.573:2.047,2.254,(a+3)*67+(s+2)*4+i*13+j*28)
     }
     if(outside){
      const x=a*4.486
      wingGlass(x,y-(j===2?.561:0),5.498,j===2?2.984:2.232,(s+3)*38+j*41,j===2)
      if(j!==2)for(let b of duo){
       B(x+b*3.024,.195,y-.151,.207,.389,2.656,0xae9988,cornice)
       B(x+b*2.848,.25,y-.065,.162,.427,2.452,trim,cornice)
       B(x,.197,y+1.095+b*1.336,6.249,.382,.176,0xb5a491,cornice)
       B(x,.248,y+1.095+b*1.232,5.898,.444,.127,0xe5dbca,cornice)
      }
     }
    }
    for(let u of outside?[-20.411,-14.193,-7.761,-1.329,5.103,11.535,17.967]:[-1.359,5.154,11.667,17.881]){
     const start=outside&&open&&u<-14?3.699:.033
     B(-a*u,.119,start,.267,.116,14.729-start,lime,cornice)
    }
    B(0,.108,13.149,d+.045,.236,1.432,pink,cornice)
    for(let u of [-19.154,-12.722,-6.29,.142,6.574,13.006,19.438]){
     B(-a*u,.184,14.459,.192,.37,.338,0x918a80,cornice)
     B(-a*u,.368,14.522,.261,.087,.132,0xffdda5,bulb,.126)
    }
    if(!outside)for(let u of [15.762,18.814]){
     const x=-a*u
     B(x,.082,.884,1.68,.195,2.819,0x6b685d,cornice)
     B(x,.188,.98,1.479,.082,2.562,deep,15,.199)
     B(x,.244,.973,.082,.09,2.575,steel,cornice)
     B(x,.241,3.041,1.531,.107,.065,trim,cornice)
     B(x,.308,3.643,1.938,.693,.122,trim,cornice)
    }
   })
  }
  at(0,E,0,()=>{
   const x=-s*3.448
   for(let j=0;j<3;j++){
    const y=.541+4.21*j
    B(0,.102,y+3.281,w+.155,.236,.266,pink,cornice)
    B(x,.132,y,1.949,.268,3.427,deep,15,.111+j*.276)
    B(x,.288,y,.067,.114,3.471,steel,cornice)
    for(let b of [1.11,2.588])B(x,.282,y+b,1.928,.089,.079,steel,cornice)
    B(x,.256,y-.184,2.168,.399,.193,trim,cornice)
   }
   B(s*.992,.138,.053,6.876,.299,.724,base,stone)
   B(s*3.828,.156,.779,.994,.231,12.658,0xe7dfd3,stone)
   B(0,.112,13.146,w+.191,.259,1.43,pink,cornice)
   B(x,.198,12.162,2.02,.214,2.41,tile,stone)
  })
  at(0,-E,PI,()=>{
   for(let j=0;j<3;j++){
    B(0,.103,3.767+4.21*j,w+.108,.233,.209,pink,cornice)
    if(j||!open)B(s*3.569,.128,1.049+4.21*j,.49,.188,2.303,deep,15,.176)
   }
   B(0,.151,13.098,w+.127,.246,1.454,pink,cornice)
  })
  terrace(w,d,14.04,trim,0x383b41)
  // 浅色接缝穿过黑屋面，四角和檐口边留出排水空间。
  for(let j=0;j<6;j++)B(0,-16.089+j*6.439,14.321,w-.838,.066,.026,0x63646a,cornice)
  for(let a of duo)B(a*3.386,0,14.322,.091,d-1.478,.031,0x605d61,cornice)
  for(let j=0;j<4;j++){
   const z=10.027+j*2.694
   B(-s*3.786,z,14.322,.229,.19,.345,0x848487,cornice)
   B(-s*3.813,z,14.663,.336,.286,.173,0xe8ded1,cornice)
  }
  wingAC(s)
 })
 // 从门廊外的低平台，分两段登到主厅。两翼的底层门厅低于中间的平台。
 const low=.853,halfRise=3.159,landing=5.464
 const tan=0xc5b7a4,tread=0xd2c5b4,riser=0xaf9e8a,trimstone=0xdacdbb
 function stair(x,z,w,d,n,b,t,sides=false){
  const a=d/n,h=(t-b)/n
  for(let i=0;i<n;i++){
   const y=t-i*h,u=z+a*(i+.5)
   B(x,u,0,w,a+.006,y-.041,i%2?0xb6a492:0xc1b19f,stone)
   B(x,u+.018,y-.048,w+.013,a+.042,.048,i%3?tread:0xcfc0ad,cornice)
   if(sides)for(let s of duo){
    B(x+s*(w*.5+.156),u,.019,.321,a+.007,y+.203,base,stone)
    B(x+s*(w*.5+.156),u+.029,y+.205,.369,a+.065,.085,trimstone,cornice)
   }
  }
 }
 B(0,17.067,0,24.671,22.462,low,0xd2c6b6,stone)
 for(let x of [-11.2,-8.236,8.236,11.2])B(x,23.78,low-.018,.031,8.922,.033,tan,cornice)
 stair(0,28.297,10.571,2.302,5,0,low)
 for(let s of duo){
  stair(s*9.482,28.297,5.859,2.294,5,0,low)
  for(let i=0;i<5;i++){
   const y=low*(5-i)*.2
   B(s*5.923,28.527+i*.46,.014,1.232,.463,y+.149,riser,stone)
   B(s*5.923,28.537+i*.46,y+.158,1.267,.481,.077,tan,cornice)
  }
 }
 stair(0,17.83,10.469,6.409,12,low,halfRise,true)
 B(0,17.265,0,10.867,1.138,halfRise,trimstone,stone)
 stair(0,10.294,10.467,6.407,12,halfRise,landing,true)
 B(0,6.615,0,11.155,7.372,landing-.111,tan,stone)
 B(0,6.636,landing-.116,11.223,7.295,.116,tread,cornice)
 for(let s of duo){
  const x=s*5.948
  // 下层玻璃门在花池下方退入，门前另有窄阶。
  B(s*8.997,9.734,.129,6.772,13.642,5.282,trim,stone)
  B(s*8.993,16.628,1.984,5.405,.263,2.61,deep,curtain,.183)
  for(let j=-2;j<=2;j++){
   B(s*8.993+j*1.21,16.777,2.011,.054,.086,2.548,steel,cornice)
   B(s*8.993+j*1.21,16.786,3.047,.389,.104,.051,0xa3a299,cornice)
  }
  B(s*8.993,16.787,4.044,5.176,.119,.091,0x83817b,cornice)
  B(s*8.991,17.19,.031,6.681,1.558,1.883,tan,stone)
  B(s*8.989,16.659,4.403,4.682,.294,.132,0x60635f,cornice)
  B(s*8.989,16.738,4.379,4.447,.179,.081,0xede6d3,bulb,.102)
  stair(s*9.005,17.963,5.346,2.906,6,low,1.904)
  B(s*8.99,16.714,4.566,6.688,2.554,.781,trim,stone)
  B(s*8.992,15.038,5.324,6.723,5.892,.267,tread,cornice)
  B(s*9.011,15.243,5.59,6.39,5.234,.314,0xa7947d,stone)
  B(s*9.014,15.232,5.885,6.414,5.265,.134,trimstone,cornice)
  B(s*9.017,15.242,6.014,5.922,4.938,.047,0x765f42)
  for(let j=-2;j<=2;j++){
   B(s*9.018+1.182*j,15.262,6.034,1.198,4.845,.533+.033*cos(j+s),0x44602d,pine)
   B(s*9.016+1.185*j,15.268,6.532,1.175,4.74,.128+.061*sin(j+s),0x68833e,pine)
  }
  // 两侧靠梯的条石墙，以台阶转折处为界收短。
  B(s*5.861,12.392,.052,.607,10.741,5.722,tan,stone)
  B(s*5.861,12.392,5.724,.651,10.788,.129,trimstone,cornice)
  B(s*5.86,16.786,.661,.761,1.347,5.163,0xcbbba9,stone)
  for(let j=0;j<5;j++)B(s*5.863,17.47,3.231+j*.556,.774,.067,.046,0xad967e)
  // 东端的两根通高独柱及次排柱。
  B(x,26.833,.137,1.051,1.224,14.604,lime,cornice)
  B(x,26.857,.081,1.355,1.554,1.932,base,stone)
  B(x,26.888,2.007,1.399,1.589,.119,tan,cornice)
  B(x,26.848,2.123,1.122,1.316,.834,trim,stone)
  B(x,26.837,2.955,1.109,1.292,.244,pink,cornice)
  B(x,26.83,13.879,1.116,1.299,.326,trim,cornice)
  B(x,21.663,.828,.934,.958,11.63,tile,cornice)
  B(x,21.67,.777,1.039,1.101,.932,tan,stone)
  B(x,21.664,7.95,.982,1.017,1.278,trim,stone)
  B(x,24.266,12.183,.934,5.627,1.225,trim,cornice)
  B(s*9.323,21.649,12.189,5.916,.867,1.133,tile,cornice)
  B(s*9.368,24.316,12.943,.355,6.211,.39,tile,cornice)
 }
 B(0,26.813,12.168,25.091,.822,2.408,pink,stone)
 B(0,26.823,11.836,25.26,1.143,.339,trim,cornice)
 B(0,26.82,14.576,25.176,1.023,.129,lime,cornice)
 for(let j=-4;j<=4;j++)B(2.35*j,26.861,14.694,.218,.168,.115,0x9e988d,cornice)
 // 主门的网格石材框在平面上略微外弯，门洞内为一对圆柱、玻璃门和灰紫色挑檐。
 const lip=z=>F+1.552-.0191*z*z
 for(let i=-6;i<=6;i++){
  const x=i*1.309,z=lip(x)
  at(x,z,-.0379*x,()=>{
   const b=abs(i)>3?landing:12.029
   B(0,-.334,b,1.344,.689,14.403-b,0xb9ad9c,cornice)
   for(let j=0;j<8;j++){
    const y=landing+j*1.094
    if(y<b-.192)continue
    B(0,.021,y,1.289,.071,1.064,j%3===2?0xd6cdbc:0xddd6c5,cornice)
   }
   B(0,.026,14.198,1.349,.161,.422,0x864947,cornice)
  })
 }
 B(0,F+.063,landing,8.913,.224,6.724,deep,cornice)
 for(let i=-2;i<=2;i++){
  const x=i*1.143
  B(x,F+.217,landing+.055,1.104,.176,2.965,0x314854,curtain,.163+.133*i)
  B(x,F+.319,landing+.094,.049,.088,2.753,steel,cornice)
  B(x,F+.37,landing+1.072,.351,.081,.046,0xa6a598,cornice)
 }
 B(0,F+.293,landing+2.331,5.938,.184,.132,0x878884,cornice)
 B(0,F+.178,9.732,8.119,.289,2.267,0x819699,curtain,.146)
 for(let i=-5;i<=5;i++)B(i*.708,F+.352,9.919,.058,.082,2.007,0x929686,cornice)
 for(let s of duo){
  const x=s*3.704
  disc(x,F+1.007,landing,.508,.213,base,cornice,9)
  disc(x,F+1.007,landing+.191,.391,6.221,0xcbbcaa,cornice,9)
  disc(x,F+1.007,11.829,.471,.189,tan,cornice,9)
  B(s*10.582,F+.121,landing,3.943,.271,8.382,tile,stone)
  for(let y of [6.249,10.173]){
   B(s*10.27,F+.31,y,.496,.139,2.312,deep,15,.212)
   B(s*10.541,F+.294,y-.476,3.777,.147,.157,pink,cornice)
  }
 }
 // 门前的小灰檐前低后高，下侧是窄托架，灯具吊在门前上方。
 B(0,F+2.214,9.344,hypot(3.837,.967),8.327,.153,0x8f838b,overheadSteel,atan2(-.967,3.837),-H)
 B(0,F+4.116,8.751,8.431,.222,.284,0x786b70,cornice)
 for(let i=-9;i<=9;i++)overheadBar(i*.437,F+.297,9.976,i*.437,F+4.125,9.017,.053,0xb2a6a6)
 for(let s of duo){
  B(s*4.393,F+.259,landing,.373,.511,6.616,steel,cornice)
  B(s*4.06,F+2.139,8.732,.174,3.843,.174,0x645c5c,cornice)
  overheadBar(s*4.06,F+.283,9.86,s*4.06,F+4.125,8.834,.132,0x75676c)
  B(s*3.018,F+.347,landing+.037,.089,.139,2.867,0x747875,cornice)
 }
 for(let i=-2;i<=2;i++){
  B(i*1.622,F+3.365,8.786,.069,.078,.264,steel,cornice)
  B(i*1.622,F+3.365,8.711,.289,.258,.091,0xffebc6,bulb,.113)
 }
 for(let i=-2;i<=2;i++)B(i*1.158,F+.312,landing+.573,1.054,.081,.067,0xb4bdc0,cornice)
}

// 前厅台阶外铺石，两角各有几株树和窄灯架。林荫道南面接荷花塘。
function eastLingCourt(){
 const old=seed
 seed=106624701
 reserve(557.62,63.847,64.671,9.263)
 reserve(553.874,15.056,47.948,2.842)
 reserve(523.161,54.481,24.721,7.124)
 rect(584.166,38,15.989,25.482,'#dbd0bc',0,.497)
 for(let i=-3;i<=3;i++)rect(586.422,38+i*3.493,11.684,.093,'#c4b9a4')
 for(let i=0;i<=3;i++)rect(581.126+i*3.477,38,.087,24.687,'#c1b69e')
 rect(555.961,64.137,69.236,8.685,'#c9bda9',0,.853)
 rect(555.451,60.51,47.317,1.693,'#d7cbb6',0,.453)
 rect(531.324,57.611,10.094,14.072,'#d3c4af',0,.635)
 rect(554.151,14.94,46.833,2.546,'#d7cab7',0,.214)
 function spotlights(x,z,a){
  at(x,z,a,()=>{
   const dark=0x484943
   for(let s of duo){
    B(s*.456,0,.006,.222,.241,.182,0xb9ad98,cornice)
    B(s*.456,0,.184,.069,.074,1.452,dark)
    B(s*.349,0,1.567,.428,.341,.248,dark)
    B(s*.349,.169,1.633,.341,.102,.142,0xf6e7c2,bulb,.123)
   }
   B(0,0,1.492,1.142,.096,.074,dark)
  })
 }
 function sapling(x,z,h,t,b){
  tree(x,z,h,t,{trunk:.747,crown:b,lime:min(1.297,h*.156)})
 }
 for(let s of duo){
  const z=38+s*17.065
  rect(581.278,z,6.811,8.373,'#8ca364',0,.866)
  rect(584.712,38+s*15.432,5.097,5.808,'#8ca364',0,.781)
  track([[579.174,38+s*12.779],[584.506,38+s*12.795],[587.112,38+s*13.245]],.229,'#baaa8f')
  for(let i=0;i<3;i++)bush(579.73+.704*i,38+s*(13.931+.191*i),2.312-.326*i,0x567b3b)
  bush(583.511,38+s*16.44,2.634,0x709141)
  sapling(581.337,z,8.28+.783*s,s>0?.33:.571,1.171)
  eastReadingBall(579.41,38+s*12.275)
  spotlights(585.074,38+s*13.958,-H)
  spotlights(583.639,38+s*18.924,-H-.22*s)
 }
 // 北墙外，一排树沿着田径场的围网。
 for(let [j,x] of [537.574,544.156,551.182,558.783,566.547,573.394].entries()){
  rect(x,14.946,1.637,1.498,'#89755a',0,.323)
  sapling(x,14.926,9.143+1.27*sin(j*1.39),.281+.082*j,.919)
 }
 // 南门廊前的深色矮花箱，树荫下停有单车。
 for(let x of [524.146,528.532,532.912,537.306,544.972]){
  B(x,65.689,.012,2.785,.648,.397,0xac9883,stone)
  B(x,65.688,.399,2.969,.701,.119,0xd1c0ad,cornice)
  B(x,65.686,.515,2.676,.547,.287,0x5e7531,pine)
  B(x+.084,65.674,.731,2.784,.563,.319,0x693b39,pine)
 }
 rect(564.344,62.091,23.418,4.392,'#9aac75',0,1.078)
 rect(545.378,61.965,4.253,4.196,'#889e64',0,.688)
 for(let x of [545.289,555.73,564.019,572.645]){
  const h=x<553?8.783:6.669+.739*sin(x)
  sapling(x,62.157,h,.375+.178*sin(x*.74),1.057)
  bush(x+1.09,63.066,1.933,0x637f36)
  bush(x-1.06,61.354,1.59,0x5f873c)
 }
 for(let [i,x] of [538.99,539.91,540.841,541.758].entries())parkedCycle(x,58.823+.152*sin(i),H+.113*cos(i),[0x454444,0x928d7b,0x385b69,0xaf5940][i],i%2===0)
 for(let i=0;i<4;i++)parkedCycle(548.432+i*.928,60.917+.203*cos(i),H-.092*sin(i),[0xca6e38,0x46474b,0x7e8689,0x3e616e][i],i%3===2)
 // 取自荷塘北望照片，白色小车停在南楼西口。
 at(539.406,62.391,-.091,()=>{
  const paint=0xebe8db,glass=0x35464d
  B(0,0,.233,4.137,1.748,.647,paint)
  B(.093,0,.868,3.499,1.694,.186,paint)
  B(.183,0,1.034,3.247,1.664,.372,glass)
  B(.314,0,1.394,2.954,1.518,.137,glass)
  B(.318,0,1.525,2.932,1.474,.132,paint,cornice)
  B(-1.983,0,.414,.219,.99,.263,glass)
  for(let s of duo){
   B(-2.061,s*.627,.616,.103,.414,.208,0xfffcd5)
   B(2.061,s*.568,.567,.144,.351,.261,0xbb4032)
   for(let x of [-.971,.17,1.102])B(x,s*.817,.979,.096,.11,.563,paint)
   for(let x of [-1.346,1.289]){
    B(x,.831*s,.019,.642,.298,.594,0x38383b)
    B(x,.978*s,.164,.354,.054,.349,0x929493,cornice)
   }
  }
  soft(0,0,4.349,1.938)
 })
 seed=old
}

// 王健法学院。沿草坪的是行政区，东面是教学区。两组的主轴各自穿过一座中庭。
// 以中衡设计的一层和三层平面为据，保留两个标高的直廊和三楼的四分之一圆弧廊。
function lawHouse(){
 const grey=0x828281,orange=0xd2824e,trim=0xddceb5,ash=0xc7baaa
 const metal=0xbcc7c9,silver=0xd7dedd,sill=0x666f78,glass=0x637e8e,earth=0x525457
 const brickwork=46,level=1.59,top=15.726,stoneFloor=0xd4c9b6
 function stair(x,z,a,w,d,n=11,rails=false){
  at(x,z,a,()=>{
   steps(w,d,level,n,ash)
   for(let i=0;i<n;i++)B(0,(i+.932)*d/n,level*(1-i/n)-.062,w+.034,.079,.057,0xe0d7c3,6)
   for(let s of duo){
    if(rails){
     for(let i=0;i<=5;i++)B(s*(w/2-.12),d*i/5,level*(1-i/5),.095,.096,1.18,sill)
     for(let h of [.486,.83,1.19])overheadBar(s*(w/2-.12),0,h+level,s*(w/2-.12),d,h,.083,metal)
    }else{
     for(let i=0;i<n;i++)B(s*(w/2+.146),(i+.5)*d/n,0,.314,d/n+.015,level*(1-i/n)+.163,0xc7bdaa,stone)
     for(let s2 of duo)overheadBar(s*(w/2+.146+s2*.093),0,level+.165,s*(w/2+.146+s2*.093),d,.301,.193,0xd8cebe)
    }
   }
  })
 }
 // The circular openings have straight feet. Build each visible voussoir as
 // a pitched block so the inner rim stays circular when approached on foot.
 function moon(x,z,r,w,wall=0){
  at(x,z,0,()=>{
   const free=!wall,b=r+w,a=2.568,cy=level+r*1.208,fall=cy+b*cos(a),gap=r*sin(a)
   const dep=free?1.392:1.126,n=free?32:26,len=2*b*Math.tan(a/n)
   if(wall){
    let rows=38,dy=(cy+b-level)/rows
    for(let j=0;j<rows;j++){
     let y=level+j*dy,u=y>=fall?sqrt(max(0,(r+.57*w)**2-(y+.5*dy-cy)**2)):gap+.58*w
     for(let s of duo)B(s*(wall+u)*.5,0,y,wall-u+.026,.766,dy+.001,orange,brickwork)
    }
    B(0,0,cy+b,wall*2,.767,top-cy-b,orange,brickwork)
    for(let s of duo)at(0,s*.4,s===1?0:PI,()=>lineOf(5,wall*1.852,(a,sp,j)=>{
     B(a,.021,13.292,1.025,.132,.979,0x383535)
     B(a,.092,13.322,.913,.072,.754,0x746c63,pane,.19*j)
     B(a,.154,13.24,1.092,.196,.107,0xdfc5aa,stone)
    }))
   }
   for(let j=0;j<n;j++){
    let t=((j+.5)*2/n-1)*a,cs=cos(t),sn=sin(t),d=dep+(j%2)*.007
    B(sn*(r+.5*w),0,cy+cs*(r+.5*w)-w/2,len+.012,d,w,tint(trim,1-.026*(j%3)),overheadSteel,-t)
    // Thin radial joint on the two stone faces, not a full dark stripe.
    if(j){
     const t0=t-a/n,m=r+.509*w
     for(let s of duo)B(sin(t0)*m,s*(dep/2+.004),cy+cos(t0)*m-.463*w,.024,.017,.926*w,0x9e9285,overheadSteel,-t0)
    }
   }
   for(let s of duo){
    const w0=free?1.365:1.163*w,x=s*(gap+w0*.5),h=fall-level+.74*w
    B(x,0,level,w0,dep+.064,h,trim,stone)
    B(s*(gap+w0+.475*w),0,level,1.03*w,dep+.119,w*1.19,trim,stone)
    for(let t of duo)at(s*(gap+w0+.367*w),t*(dep/2+.07),t===1?0:PI,()=>{
     const sc=.685*w
     B(0,.014,level+w*.244,sc,.047,sc,0xb3a58d)
     B(0,.043,level+w*.316,sc*.81,.019,sc*.8,trim)
     B(.071*s*t,.065,level+w*.476,sc*.634,.035,sc*.17,0xaca088)
     B(.252*w*s*t,.065,level+w*.477,sc*.139,.034,sc*.456,0xaca088)
    })
   }
  })
 }
 function block(x1,x2,z1,z2){
  const x=(x1+x2)/2,z=(z1+z2)/2,w=x2-x1,d=z2-z1
  soft(x,z,w,d)
  B(x,z,0,w,d,top,grey,brickwork)
  B(x,z,.011,w+.133,d+.125,level-.009,ash,stone)
  B(x,z,top-.21,w+.168,d+.164,.352,metal,6)
  B(x,z,top+.14,w-.394,d-.398,.143,earth,5)
  for(let s of duo){
   B(x+s*(w/2-.121),z,top+.104,.28,d,.436,metal,cornice)
   B(x,z+s*(d/2-.117),top+.104,w,.28,.442,metal,cornice)
  }
 }
 function marker(x,z,w,y=3.48){
  B(x,z+.141,y,w,.168,.624,0x805522)
  B(x,z+.243,y+.041,w-.101,.061,.523,0xd59d45,6)
  for(let i=0;i<2;i++)B(x,z+.295,y+.223+i*.183,w*(i?.7:.512),.022,.042,0x8f542a)
 }
 // All facade helpers face local +Z. The street-facing wall is mostly
 // solid, in contrast with the three storeys of recessed court windows.
 function wing(w,n,edge=0){
  if(edge)B(edge*(w/2-.716),.046,level,1.435,.139,top-level-.193,orange,brickwork)
  lineOf(n,w-1.175,(x,dx,i)=>{
   let l=dx*.387
   B(x,.063,13.337,l,.168,.927,0x25282c)
   B(x,.164,13.346,l*.84,.046,.657,0x47505a,pane,.232*i)
   B(x,.219,13.226,l+.091,.134,.142,0xacaaa2,stone)
  })
 }
 function courtWindows(w,n,door,display=false){
  lineOf(n,w-.345,(x,dx,i)=>{
   const entrance=i===door||i===door+1
   for(let j=0;j<3;j++){
    if(!j&&display)continue
    let width=j?1.019:entrance?dx-.406:1.067,y=j?2.42+j*4.575:level,h=j?1.946:3.136
    B(x,.034,y,width+.087,.188,h+.087,j?0x38373b:0x302c2b)
    B(x,.133,y+.034,width-.137,.101,h-.244,j?0x384752:entrance?0x53402e:0x3c4a4e,entrance&&!j?curtain:sash,.34*j+.168*i)
    B(x,.147,y+h-.079,width+.123,.309,.132,0x575658,brickwork)
    if(!j&&entrance){
     B(x,.197,y+h-.414,width+.117,.112,.149,0x5d4c3a)
     B(x,.243,y+.009,width-.083,.179,h-.398,0x6f5037)
     for(let v of duo){
      B(x+v*(width*.5-.073),.297,y+.062,.103,.142,h-.508,0x503927)
      B(x+v*(width*.5-.096),.351,y+.023,.047,.092,h-.442,0x957350)
     }
     B(x,.338,y+.884,width*.481,.061,1.377,0x392f29)
     B(x,.385,y+.944,width*.441,.057,1.256,0x415453,pane,.214*i)
     B(x,.392,y+.118,width-.127,.067,.142,0x8a7357)
     B(x,.338,y+2.505,width-.134,.207,.143,0x997658)
     B(x+(i===door?1:-1)*width*.347,.465,y+1.024,.062,.062,.761,0xdfbd83)
     for(let a of [1.077,1.712])B(x+(i===door?1:-1)*width*.347,.396,y+a,.071,.144,.064,0xa68355)
    }
    if(j===1)B(x,.231,y+.716,width+.082,.083,.078,0xc2c1b6)
   }
   if(display){
    // 照片只足以辨认陈列位置，画框内避免杜撰人名和文字。
    const w=1.119,shade=[0xc4ac81,0xe2d4b3,0xe3c199,0xc6aa77][i%4]
    B(x,.172,3.111,w+.109,.207,1.457,0x3a342c)
    B(x,.285,3.158,w+.034,.088,1.359,shade)
    B(x,.343,3.211,w-.109,.077,1.241,0x3c3936)
    B(x,.381,3.243,.767,.058,.192,0xe0d1ad)
    B(x,.396,3.508,.704,.05,.946,0x242626)
    B(x,.398,3.527,.623,.056,.217,0x7f725c)
    B(x,.404,3.721,.414,.061,.101,0xa3906f)
    B(x+.014*(i%3),.405,3.846,.392,.077,.431,shade)
    B(x+.013*(i%3),.413,4.169,.428,.083,.181,i%2?0x706452:0x4e483e)
    for(let a of [-1,1])B(x+a*.18,.441,3.589,.092,.036,.206,shade,0,0,a*.187)
    B(x-.044,.424,3.308,.461,.021,.036,0x75654a)
   }else if(i>0&&(i===door||i===door+2)){
    marker(x-dx/2+(i===door?-.097:.097),.013,.506,3.513)
    marker(x-dx/2+(i===door?-.097:.097),.013,.507,2.754)
   }
  })
 }
 function roofLight(x,z,w,d){
  const y=17.766
  B(x,z,y,w,d,.082,0xb9d4da,45)
  for(let s of duo){
   B(x+s*(w/2-.111),z,top-.394,.32,d,2.538,metal,stone)
   B(x,z+s*(d/2-.111),top-.386,w,.326,2.535,0xb8c8cf,curtain,.211)
   B(x,z+s*(d/2-.096),top-.361,w,.394,.346,metal,stone)
   lineOf(6,w,j=>B(x+j,z+s*(d/2-.094),top-.337,.115,.38,2.317,silver,cornice))
   B(x,z+s*(d/2-.121),y-.084,w+.129,.399,.233,silver,cornice)
   B(x+s*(w/2-.127),z,y-.079,.379,d+.12,.24,silver,cornice)
   B(x+s*(w/2-.344),z,top-.754,.359,d,.357,metal,6)
  }
  for(let i=0;i<=Math.round(d/3.16);i++){
   const t=z-d/2+.221+(d-.442)*i/Math.round(d/3.16)
   B(x,t,y-.396,w,.153,.414,sill)
   for(let s of duo)B(x+s*(w/2-.355),t,top-.474,.24,.255,2.285,sill)
   if(i%2)for(let s of duo){
    B(x+s*w*.227,t,y-1.718,.044,.045,1.376,earth)
    B(x+s*w*.227,t,y-1.955,.321,.33,.251,0xffe7b8,4)
   }
  }
  B(x,z,y-.322,.224,d,.347,sill)
 }
 function span(x,z,w,d,n=2){
  for(let i=0;i<n;i++){
   const y=5.833+i*4.672
   B(x,z,y,w,d,.812,0xd3d1c8,stone)
   B(x,z,y-.073,w+.015,d+.147,.11,0x9a9d98,cornice)
   for(let s of duo){
    let t=z+s*(d/2-.158)
    B(x,t,y+.81,w,.103,.696,0x889b9d,curtain,.427)
    B(x,t,y+1.721,w,.156,.095,0x724e33)
    lineOf(8,w,(u)=>B(x+u,t,y+.802,.057,.175,.957,0x4b4b47))
   }
   for(let s of [-2,-1,1,2])B(x+s*w*.171,z,y-.127,.297,.274,.096,0xfff2ce,4)
  }
 }
 function landing(x,z,w,d){
  B(x,z,.026,w,d,level-.026,stoneFloor,stone,-.926)
  B(x,z,level-.088,w+.083,d+.052,.089,stoneFloor,stone,-.926)
  for(let s of duo)B(x+s*(w/2-.521),z,level-.01,.158,d-.088,.019,0xa8a097)
 }
 // 一层平面里，西楼东端、教学楼北端和弧廊东端的入口
 // 分别通向两座中庭。在贯通的一层，砖墙只落在通道两旁。
 const ceiling=5.821,wallGrey=0x868481
 function hallBase(x1,x2,z1,z2){
  const w=x2-x1,d=z2-z1,x=x1+.5*w,z=z1+.5*d
  B(x,z,.015,w,d,level-.017,ash,stone,-.787)
  B(x,z,ceiling,w,d,top-ceiling,grey,brickwork)
  B(x,z,ceiling-.173,w+.016,d+.026,.195,0xdfddd6,stone,-.897)
  B(x,z,top-.249,w+.138,d+.165,.416,metal,6)
  B(x,z,top+.139,w-.122,d-.14,.145,earth,5)
  for(let v of duo){
   B(x+v*(w/2-.116),z,top+.128,.267,d,.378,metal,6)
   B(x,z+v*(d/2-.12),top+.11,w,.277,.392,metal,6)
  }
  if(w>4)for(let v of duo)B(x,z+v*(d/2-.612),level-.009,w,.126,.017,0x958d80,6)
  soft(x,z,w,d,0,1.112)
 }
 // 门外的窄侧窗、深色门框与明亮的气窗。通向庭院的门扇贴边打开。
 function portal(w,doors=false){
  const ink=0x494749,h=ceiling-level
  B(0,0,level+h-.207,w+.296,.381,.208,ink)
  B(0,.033,level+h-.957,w,.162,.781,0x62777e,pane,.191)
  B(0,.056,level+h-.988,w,.291,.111,0x3e4044)
  for(let j=-2;j<=2;j++)B(j*w*.182,.088,level+h-.965,.094,.172,.846,metal)
  for(let v of duo){
   const x=(w*.5-.162)*v
   B(x,0,level,.314,.545,h-.032,ink)
   B(x,.278,level+.137,.211,.026,h-.551,0x817c74)
   B(x,.043,level,.412,.584,.214,0x928b80,stone)
   if(!doors)continue
   at(x-v*.244,.051,-v*.052,()=>{
    B(0,-.676,level,.107,1.426,h-.965,ink)
    B(0,-.677,level+.218,.125,1.243,h-1.328,0x5f777c,pane,.119)
    for(let y of [1.081,2.305])B(0,-.689,level+y,.174,1.308,.072,metal)
    B(-v*.152,-1.134,level+.886,.086,.086,1.091,silver)
    for(let y of [.941,1.928])B(-v*.116,-1.137,level+y,.172,.078,.053,metal)
   })
  }
 }
 function ceilingSpot(x,z,y=ceiling-.181){
  B(x,z,y-.042,.498,.465,.055,0x928b7c)
  B(x,z,y-.074,.337,.332,.042,0xfff5d7,bulb,.82)
 }
 function passage(){
  // 行政区的横向短厅和向南转折的小门。
  hallBase(10.383,26.084,174.056,182.84)
  B(17.953,174.492,level,14.721,.842,ceiling-level,grey,brickwork)
  B(16.967,181.841,level,13.103,1.993,ceiling-level,grey,brickwork)
  B(27.307,180.324,level,.678,1.318,ceiling-level,grey,brickwork)
  B(26.056,174.844,level,2.037,1.566,ceiling-level,grey,brickwork)
  for(let s of duo){
   B(10.674,178.396+2.751*s,level,.613,1.946,ceiling-level,0x786f67,brickwork)
   B(10.441,178.395+1.984*s,level,.203,.415,ceiling-level,0xbcb4a1,stone)
  }
  at(10.385,178.394,-H,()=>portal(3.818))
  at(26.973,177.51,H,()=>portal(4.097))
  at(25.695,182.81,0,()=>portal(4.406))
  B(23.337,181.651,level,.391,2.407,ceiling-level,wallGrey,brickwork)
  B(27.719,181.852,level,.425,2.064,ceiling-level,wallGrey,brickwork)
  B(27.124,181.784,.065,2.115,2.409,level-.071,ash,stone,-.756)
  B(27.023,182.139,ceiling-.109,2.295,1.852,.397,metal,stone)
  B(26.512,177.744,ceiling-.198,1.155,7.343,.496,metal,stone)
  B(27.395,180.937,level,.907,.617,ceiling-level,wallGrey,brickwork)
  B(24.294,178.646,level-.027,3.637,4.597,.021,stoneFloor,stone,-.825)
  for(let i=0;i<5;i++){
   let x=12.55+2.721*i
   ceilingSpot(x,178.188)
   B(x,175.033,2.876,1.466,.187,1.832,0x484445)
   B(x,175.141,2.939,1.347,.071,1.699,0xd4cebb)
   for(let j=0;j<5;j++){
    let u=x-.463+j*.235
    B(u,175.192,3.457,.217,.031,.844,0x708376+1458*i+256*j)
    B(u,175.219,3.61,.206,.033,.133,0xc9bc9f)
   }
   for(let j=0;j<3;j++)B(x,175.19,3.096+j*.099,j===2?.924:.575,.036,.024,0x908c7f)
  }
  for(let j=0;j<2;j++){
   const x=14.084+j*6.155
   B(x,180.645,level,3.972,.28,3.453,0x3b3533)
   for(let s of duo){
    B(x+s*.982,180.489,level,1.879,.09,3.341,0x684932)
    B(x+s*.983,180.39,level+1.372,1.371,.12,1.573,0x384243,pane,.21)
    B(x+s*.148,180.364,level+.99,.052,.085,.997,0xc4ae87)
   }
  }
  // 直廊东端开门进入教学区北部，弧廊通过南部小厅接入同一中庭。
  hallBase(64.825,67.348,174.127,180.213)
  B(66.086,174.679,level,2.529,1.096,ceiling-level,grey,brickwork)
  B(66.082,179.758,level,2.521,.856,ceiling-level,grey,brickwork)
  at(64.851,177.252,-H,()=>portal(4.171,true))
  ceilingSpot(66.662,177.243)
  hallBase(56.905,67.355,208.722,215.133)
  for(let s of duo){
   const v=s===1?214.561:209.346
   B(62.13,v,level,10.447,1.175,ceiling-level,grey,brickwork)
   B(62.127,v-s*.607,level,10.465,.114,.249,0x827769,stone)
   B(62.135,v-s*.599,level+2.997,10.427,.113,.321,0xc8baa6,stone)
  }
  at(56.932,211.972,-H,()=>portal(4.136,true))
  at(67.352,211.976,H,()=>portal(4.141))
  for(let i=0;i<4;i++){
   ceilingSpot(58.57+i*2.36,211.97)
   B(58.73+i*2.096,210.025,level+.557,1.565,.367,2.41,0x4b4742,screenWall)
   for(let s of duo)B(58.74+i*2.096+s*.389,210.213,level+.794,.723,.059,1.442,0x607276,pane,.19*i)
  }
 }
 // 草坪南端正对的行政区入口。
 block(-10.26,-2.379,162.553,174.144)
 block(10.379,17.8,162.553,174.147)
 passage()
 block(-3.878,-2.37,174.141,182.84)
 landing(4,172.695,12.82,20.296)
 stair(4,162.548,PI,12.944,4.162)
 stair(4,182.846,0,7.174,3.937)
 moon(4,163.775,5.054,.816)
 moon(4,182.425,2.764,.487,6.391)
 for(let s of duo){
  const u=s<0?-6.3195:14.0895
  at(u,162.553,PI,()=>wing(s<0?7.881:7.421,4,s))
  at(4+s*6.379,168.301,-s*H,()=>courtWindows(11.494,6,2))
  at(4+s*6.379,174.36,-s*H,()=>B(0,.024,5.333,1.463,.211,10.432,metal,stone))
  if(s<0)at(4+s*6.379,178.977,-s*H,()=>courtWindows(7.58,4,1))
  else at(10.379,178.977,-H,()=>lineOf(4,7.538,x=>{
   for(let y of [7.317,11.921]){
    B(x,.084,y,1.171,.219,1.552,0x302e2c)
    B(x,.154,y+.11,.949,.114,1.343,0x536573,sash,.411)
   }
  }))
  at(u+s*(s<0?3.94:3.713),168.335,s*H,()=>wing(11.566,5))
  at(u,174.141,0,()=>wing(7.496,4))
 }
 at(18.22,182.84,0,()=>wing(15.713,7))
 // Secondary gallery at right angles to the north-south skylight.
 B(18.232,178.553,15.485,15.719,8.661,2.249,metal,stone)
 B(18.231,178.557,17.724,15.842,8.807,.148,0xb6ced7,45)
 B(17.984,178.508,17.861,.126,8.687,.074,silver)
 roofLight(4,172.685,12.962,20.517)
 span(4,176.284,12.837,2.116)
 B(4,181.817,11.293,12.602,.508,4.232,sill,screenWall)
 for(let x of [-5.862,12.482,15.447,23.703])acUnits(x,x===23.703?177.61:172.322,16.052,1)


 // Silver glass ribbons share the same vertical section at the curved
 // gallery, the semicircular reading room and the long, straight bridge.
 function ribbon(w,d,outer,inside,idx){
  let pad=(idx%2)*.009
  B(0,0,10.034+pad,w,d,.981,metal,6)
  B(0,0,10.99,w-.018,d-.187,3.754,idx%5===2?0x959faa:0x8197a7,77,(idx*.539)%1)
  B(0,0,14.717+pad,w,d,1.096,metal,6)
  for(let s of duo){
   const t=(s>0?outer:inside),z=s*(d/2-.041)
   if(t<=0)continue
   B(0,z,14.152,t,.126,.666,0x889baa,screenWall)
   B(0,z+s*.052,14.749,t+.021,.074,.112,0xd4dadd,cornice)
   for(let y of [11.064,11.948,13.026,14.183])B(0,z+s*.034,y,t,.137,.084,metal,6)
   B(0,z+s*.046,10.975,.091,.209,3.891,silver,6)
   if(idx%3===1){
    B(.327*t,z+s*.025,12.064,t*.232,.111,.886,0x48606b,pane,.315)
    B(.327*t,z+s*.115,12.859,t*.255,.307,.095,silver)
   }
  }
 }
 // 按一层及二层平面把教学中庭东边的两处楼梯间掏空。
 // 楼梯分两跑，半层平台靠外墙。两道短桥与两边的回廊同高。
 const first=6.659,second=11.33
 function eastStairs(e){
  const x=e+5.864,x1=88.345,near=180.14,far=208.81
  const edge=87.821,lo=80.852,hi=85.318,hw=2.612
  const m=(level+first)*.5,dh=m-level
  const n=12,c=0xc6c2b7
  const n0=182.958,n1=205.807
  function wall(x0,x1,z0,z1,y,h,c,k=brickwork,v=0){
   B((x0+x1)/2,(z0+z1)/2,y,x1-x0,z1-z0,h,c,k,v)
  }
  function panel(x0,x1,z0,z1,y,h,t){
   wall(x0,x1,z0,z1,y-h,h,t,stone,-.973)
  }
  function rail(x,z,u,v,y,t,posts=5){
   const g=0x8f9694
   for(let j=0;j<=posts;j++){
    const a=j/posts
    B(x+(u-x)*a,z+(v-z)*a,y+(t-y)*a-.093,.079,.088,1.293,g,6)
   }
   for(let h of [.372,.816,1.149])overheadBar(x,z,y+h,u,v,t+h,h>1?.095:.055,h>1?0x764a2d:g)
  }
  function run(a,b,z){
   const delta=(hi-lo)/n
   for(let j=0;j<n;j++){
    const h=dh*(j+1)/n,y=a+h,t=b>0?lo+j*delta:hi-(j+1)*delta
    const x=t+delta*.5
    B(x,z,y-.312,delta+.019,2.425,.312,c,stone,-.943)
    B(x-b*(delta*.5-.036),z,y-.062,.086,2.438,.069,0x858587,stone)
    for(let s of duo)B(x,z+s*.912,y-.007,delta+.017,.139,.016,0x766f65,stone)
   }
   for(let d of duo){
    const s=z+d*1.133
    rail(lo,s,hi,s,b>0?a:a+dh,b>0?a+dh:a,5)
   }
  }
  soft((x+x1)*.5,(near+far)*.5,x1-x,far-near)
  panel(x,x1,near,far,level,level-.015,ash)
  wall(x,x1,near,far,10.458,top-10.458,grey)
  wall(x-.056,x1+.057,near-.054,far+.045,top-.2,.327,metal,6)
  wall(x,x1,near,far,top+.102,.157,earth,5)
  for(let u of [x+.116,x1-.116])B(u,(near+far)/2,top+.107,.266,far-near,.434,metal,6)
  for(let u of [near+.111,far-.111])B((x+x1)/2,u,top+.108,x1-x,.258,.445,metal,6)
  wall(edge,x1,near,far,level,10.469-level,grey)
  wall(x,edge,near,n0-hw,level,10.47-level,grey)
  wall(x,edge,n0+hw,n1-hw,level,10.461-level,grey)
  wall(x,edge,n1+hw,far,level,10.468-level,grey)
  for(let [k,z] of [[1,n0],[-1,n1]]){
   const z0=z-hw,z1=z+hw
   const rise=z-k*1.288,back=z+k*1.288
   panel(x-.277,lo+.032,z0,z1,first,.821,0xd1cdc3)
   panel(hi-.024,edge,z0,z1,m,.331,c)
   run(level,1,rise)
   run(m,-1,back)
   // 梯井中间的矮隔墙跟随踏步，外墙的高窗在转身平台正前方。
   wall(lo+.072,hi-.132,z-.088,z+.094,level,dh+.744,0xa7a298,stone)
   if(k>0)rail(lo-.072,z0+.053,lo-.074,z,first,first,3)
   if(k<0)rail(lo-.081,z+.148,lo-.082,z1-.079,first,first,3)
   B(edge-.084,z,m+.481,.216,3.546,4.241,0x4d5152)
   B(edge-.205,z,m+.577,.074,3.361,4.029,0x7394a8,77,.769)
   for(let a of [-1,0,1])B(edge-.262,z+a*.982,m+.507,.109,.078,4.177,metal)
   B(edge-.247,z,m+3.434,.109,3.461,.122,metal)
   ceilingSpot(86.219,z,10.462)
   for(let y of [level,first]){
    // 楼层牌贴着侧墙，正反方向各一块，离开楼梯间不碰墙。
    let t=y===level?rise:back
    at(x-.068,t,-H,()=>{
     for(let v of duo)B(v*1.194,-.07,y,.156,.297,3.449,0x625844)
     B(0,-.037,y+3.369,2.514,.269,.213,0x5d5246)
     B(0,.051,y+3.566,2.499,.324,.434,0x38493e)
     lettering(0,.248,y+3.764,y===level?'通往二楼':'通往一楼',1.437,.232,0xf3eddc)
    })
    ceilingSpot(x+.778,t,y===level?first-.821:10.46)
   }
   B(x-.047,z,level,.298,.155,8.899,0xb6ac97,stone)
  }
 }
 // 沿挑空边缘的木扶手。遇到横桥或环形平台便断开。
 function atriumRails(e){
  const clear=3.401,end=5.917
  for(let j=0;j<2;j++){
   const y=j===0?first:second
   for(let s of duo){
    const z0=175.262,z1=207.432
    B(e+s*(clear+end)*.5,(z0+z1)*.5,y-.862,end-clear,z1-z0,.864,0xdadad3,stone,-.934)
    B(e+s*(clear+.112),(z0+z1)*.5,y-.929,.252,z1-z0,.085,0x6e726f,6)
    for(let [a,b] of [[z0,180.464],[182.818,198.484],[200.993,206.291]]){
     let z=(a+b)*.5,x=e+s*(clear+.181),n=Math.ceil((b-a)/1.914)
     B(x,z,y+.002,.106,b-a,.831,0x93a6ab,77,.064)
     B(x,z,y+.943,.132,b-a+.076,.092,0x714a30)
     for(let i=0;i<=n;i++){
      const t=a+(b-a)*i/n
      B(x,t,y,.086,.084,.969,0x5e635e)
      B(x,t,y+.631,.176,.058,.059,0xe0dac6)
     }
    }
    for(let i=0;i<9;i++){
     const z=177.96+i*3.42
     ceilingSpot(e+s*4.689,z,y-.87)
    }
   }
   for(let [z,d] of [[181.642,2.414],[199.738,2.537]]){
    B(e,z,y-.854,clear*2+.021,d,.854,0xd8d6cc,stone,-.912)
    for(let s of duo){
     const t=z+s*(d/2-.081)
     B(e,t,y+.004,7.122,.108,.851,0x94aaaf,77,.174)
     B(e,t,y+.935,7.298,.141,.095,0x6a422b)
     B(e,t,y-.884,7.018,.237,.061,0x9a9891)
     lineOf(6,7.111,u=>B(e+u,t,y,.071,.106,.976,0x565c60))
    }
    for(let i of [-2,-1,1,2])ceilingSpot(e+i*1.279,z,y-.869)
   }
   // 平面中南端的环形洞口。弧形内圈退两道，木扶手以不锈钢夹件固定。
   const z=212.201,r=3.521,n=40
   B(e,z-4.986,y-.857,11.754,2.037,.858,0xe4e2dc,stone,-.936)
   B(e,z+4.804,y-.864,11.756,2.528,.863,0xdcdad4,stone,-.936)
   for(let s of duo){
    B(e+s*4.848,z,y-.859,2.351,8.371,.862,0xdeddd8,stone,-.936)
   }
   ring(e,z,y-.849,r+.964,1.931,.855,0xdcdad3,stone,n)
   ring(e,z,y-.944,r+.094,.247,.098,0xa4a6a2,6,n)
   ring(e,z,y-.992,r+.293,.178,.149,0xeeebe5,6,n)
   ring(e,z,y+.011,r+.14,.085,.826,0x9eacb0,77,n)
   ring(e,z,y+.916,r+.141,.149,.094,0x764e36,0,n)
   for(let i=0;i<20;i++){
    let t=i*TAU/20
    B(e+sin(t)*(r+.144),z+cos(t)*(r+.144),y,.063,.077,.963,0x484c4e,6,0,t)
    if(!(i%2))ceilingSpot(e+sin(t)*4.651,z+cos(t)*4.651,y-.88)
   }
   // 上层走廊临近北端的圆门时有两小段护栏。
   for(let s of duo){
    const x=e+s*4.686
    B(x,175.328,y,2.387,.126,.851,0x8a9da1,77,.171)
    B(x,175.319,y+.93,2.467,.138,.092,wood)
    B(x,175.328,y,.071,.206,.985,0x676968)
   }
   // 外圈北侧的栏杆挡住挑空，在两个纵向通道内留足通行宽度。
   B(e,206.365,y,7.206,.111,.871,0x98aab1,77,.122)
   B(e,206.36,y+.944,7.246,.133,.095,wood)
   lineOf(6,7.183,u=>B(e+u,206.38,y,.068,.073,.984,sill))
   B(e,z+5.867,y,11.591,.255,3.734,0x829497,curtain,.482)
   B(e,z+5.841,y+3.688,11.689,.355,.458,0x757474,stone)
   B(e,z+5.725,y+.819,11.58,.159,.081,0x5e5950)
   for(let k=-2;k<=2;k++)B(e+2.205*k,z+5.731,y,.075,.154,3.324,metal)
   for(let s of duo)B(e+s*5.783,z+.324,y,.261,10.924,3.521,0x9c9b94,brickwork)
  }
 }
 own('lawEast',()=>{
  // The longer building has two narrower end projections and a tall light
  // well. The entrance looks north at the former gymnasium across the lane.
  const e=73.217
  block(58.512,e-5.864,180.138,208.806)
  eastStairs(e)

  block(e+5.862,89.791,208.72,215.135)

  block(e+5.869,e+8.392,174.127,180.214)
  landing(e,194.628,11.751,41.012)
  stair(e,174.124,PI,9.121,4.784,12)
  moon(e,174.588,3.786,.614,5.883)
  for(let s of duo){
   at(e+s*7.123,174.127,PI,()=>wing(2.537,1))
   at(e+s*8.392,177.124,s*H,()=>wing(6.016,3))
   if(s<0)at(e-5.864,181.832,H,()=>courtWindows(3.667,2,0))
   else at(e+s*5.864,177.724,-s*H,()=>courtWindows(4.821,3,1))
   if(s<0)at(e-5.864,192.568,H,()=>courtWindows(17.894,9,1,true))
   else at(e+5.864,194.388,-H,()=>courtWindows(17.448,8,1))
   if(s<0)at(e-5.864,205.271,H,()=>courtWindows(7.397,4,1))
   else at(e+5.864,211.852,-H,()=>courtWindows(6.073,3,1))
   at(s<0?58.512:88.345,194.467,s*H,()=>{
    wing(28.553,13)
    lineOf(7,26.517,(x,dx,i)=>{
     B(x,.046,1.59,1.946,.22,8.738,0x4d5052)
     B(x,.152,1.782,1.664,.113,8.274,0x657e8a,curtain,i*.226)
     B(x,.22,5.826,1.917,.166,.68,metal,stone)
     B(x-1.526,.013,1.59,.452,.093,8.879,orange,brickwork)
    })
   })
   at(s<0?56.905:89.791,211.976,s*H,()=>wing(6.24,3))
   at(e+s*11.695,180.138,PI,()=>wing(6.212,3))
   // Lower stone benches in the lobby. Leave the full centre aisle open.
   for(let z of s<0?[186.86,192.823,198.714]:[187.857,194.124]){
    const x=e+s*4.827
    for(let f of duo)B(x,z+f*1.239,level,.633,.37,.562,0x928d86,stone)
    B(x,z,level+.56,.94,3.184,.275,0xb2a694,stone)
   }
   if(s>0){
    for(let u of [182.914,205.774])at(e+5.853,u,-H,()=>{
     for(let i of duo){
      B(i*1.246,.041,11.804,1.171,.215,2.096,0x504e46)
      B(i*1.246,.174,11.91,1.017,.06,1.879,0x5e747a,sash,.218)
     }
    })
   }
   for(let z of [183.181,185.384,201.621,206.423])acUnits(e+s*6.989,z,16.035,1)
  }
  roofLight(e,192.831,13.562,37.692)
  roofLight(e,211.97,32.94,6.873)
  atriumRails(e)
  // Four wedge-shaped ground floor classrooms leave an opening between
  // them. The reading room overhangs their curved walls on both sides.
  const rad=16.427,count=24
  for(let j=0;j<count;j++){
   let a=(j+.5)*PI/count-H,t=Math.tan(.5*PI/count),shift=(j%2)*.012
   at(e,215.121,a,()=>{
    at(0,rad-3.34,0,()=>ribbon(2*rad*t+.035,6.691,2*rad*t,2*(rad-6.69)*t,j))
    if(j<10||j>=14){
     B(0,9.715,0,2*13.192*t+.018,6.866,10.057,grey,fired)
     B(0,9.717,.021,2*13.22*t+.035,7.072,level-.021,ash,stone)
     B(0,13.167,level,.21,.234,8.581,orange,brickwork)
     B(-.537,13.175,level+.083,.551,.184,8.318,0x96989a,brickwork)
     B(-.237,13.267,level,.046,.074,8.381,0xe1cfb9)
     B(.411,13.242,2.041,.698,.184,7.569,0xb1b8bb,stone)
     for(let h of [1.933,7.319]){
      B(.445,13.336,h,.656,.143,2.446,0xc0c6c8,6)
      B(.445,13.415,h+.059,.547,.057,2.301,0x8497a3,77,(.18*j)%1)
      B(.445,13.423,h+1.946,.661,.067,.056,silver)
     }
     B(.446,13.316,4.351,.686,.172,2.944,0xa2acb0,stone)
     B(0,6.126,level,2*t*6.112,.367,8.49,0x938b7e,brickwork)
     B(0,5.912,level+.015,2*t*5.452,.121,3.046,0x46403d,curtain,.14)
    }
    B(0,5.037,.022,t*20.441+.014,10.083,level-.047+shift,stoneFloor,stone)
    B(0,7.077,11.051,t*22.431+.038,8.273,4.624+shift,metal,6)
    // 天井上方仅留玻璃顶透光，南面的半圆屋面在檐口与其接合。
    B(0,1.568,15.422,t*6.431+.015,3.174,.24+shift,metal,6)
    if(j%4===2)B(0,8.944,15.632,.056,14.572,.081,0xd3dcdb,cornice)
   })
  }
  landing(e,221.859,5.929,13.655)
  for(let s of duo){
   at(e+s*3.078,224.706,-s*H,()=>courtWindows(7.534,3,1))
   B(e+s*3.237,225.036,0,.423,7.174,10.271,grey,brickwork)
   B(e+s*3.22,227.931,1.592,.557,.338,8.476,orange,brickwork)
   B(e+s*8.947,216.58,0,5.809,3.146,10.244,grey,brickwork)
  }
  stair(e,228.671,0,5.796,4.956,12,true)
  B(e,226.357,5.846,6.438,3.572,.771,metal,stone)
  B(e,228.083,6.622,6.349,.165,3.427,0x688491,curtain,.133)
  for(let y of [7.724,8.853])B(e,228.209,y,6.341,.098,.114,metal)
 })
 function pedestal(x,z){
  for(let a of [0,.524,1.047]){
   B(x,z,level,1.048,1.039,.254,0xa79f8a,stone,0,a)
   B(x,z,level+.241,.973,.965,.214,0xb5ab94,stone,0,a)
   B(x,z,2.026,.909,.898,.117,0xd9cdb7,stone,0,a)
   B(x,z,2.126,.766,.759,7.554,0xc6c5bd,0,0,a)
   B(x,z,9.599,.897,.911,.241,0xd5cdbf,0,0,a)
  }
  B(x,z,9.813,1.078,1.081,.154,0xc2b9a7)
 }
 // Above the camphor trees, just one enclosed storey turns through 90°.
 const cx=56.945,cz=181.21,R=30.887,n=27
 at(24.963,179.581,0,()=>ribbon(8.619,4.632,8.633,8.633,1))
 for(let i=0;i<n;i++){
  const a=(i+.5)*H/n,u=Math.tan(H*.5/n)*2
  at(cx-R*cos(a),cz+R*sin(a),a-H,()=>{
   ribbon(u*(R+3.477)+.017,6.826,u*(R+3.414),u*(R-3.407),i)
   B(0,0,.012,u*(R+3.502)+.026,6.981,level-.024+(i%2)*.01,0xc6bcb1,stone)
   for(let j=0;j<6;j++){
    let v=3.667+j*.342
    B(0,-v,0,u*(R-v+.24)+.023,.363,(6-j)*.228,0xcabcaa,stone)
    B(0,v,0,u*(R+v+.244)+.012,.362,(6-j)*.229,0xcdbfae,stone)
   }
   if(i%3===2&&i!==8&&i!==5&&i!==11){
    B(0,-3.235,1.533,1.433,.721,.387,0xa0968d,stone)
    B(0,-3.235,1.919,1.538,.772,.211,0xb5a89b,stone)
   }
   B(0,0,10.011,u*(R+3.442)+.036,6.821,.042,0xbdbeb9,stone)
   if(i%2===1)B(0,0,9.985,.039,6.802,.038,0x8c908f)
   for(let s of duo)B(0,s*1.778,9.988,u*(R+s*1.781)+.017,.028,.033,0x8f928e)
   soft(0,0,2.274,7.514,0,.625)
  })
 }
 // 曲廊内侧的水池。两道贴水矮岸沿同一条水线铺设，在小桥两侧断开。
 const saved=seed
 seed=476136
 const bank=(a,v)=>{
  let r=23.17+.355*sin(4*a)+.324*cos(a*7)+v
  return [cx-r*cos(a),cz+r*sin(a)]
 }
 for(let j=0;j<44;j++){
  const start=.126+j*1.304/44,end=start+1.304/44
  for(let s of duo){
   const a=bank(start,s*1.802),b=bank(end,s*1.802),z=(a[1]+b[1])*.5
   if(z>193.638&&z<196.35)continue
   stroke(...a,...b,.009,.352,.165,0x887e70,stone,.095)
   const t=(start+end)*.5
   for(let k=0;k<4;k++){
    const [u,v]=bank(start+k*.0073,s*(1.796+vary(-.114,.112)))
    B(u,v,.156,vary(.151,.283),vary(.143,.231),vary(.044,.137),tint(0xaa9d87,vary(.73,1.26)),0,0,vary(-1.46,1.56))
   }
   if(s===-1&&j%3===2){
    const [u,v]=bank(t,-2.872)
    for(let k=0;k<5;k++){
     let v0=v+vary(-.643,.638)
     if(abs(v0-195)<1.734||abs(u-45)<1.421)continue
     let x=u+vary(-.543,.537),h=vary(.177,.463)
     B(x,v0,.055,.641,.713,h,0x42604a,pine)
     B(x,v0,h,.446,.528,h*.546,0x4d7650,pine)
    }
   }
  }
 }
 for(let s of duo){
  for(let i=0;i<7;i++){
   let u=34.443+.912*i
   B(u,195+s*1.006,.274,.887,.156,.086,0xb2a895,stone)
  }
 }
 // 两排石柱各七根，留出从中间几根柱子走下台阶、过小桥的空隙。
 for(let j=0;j<7;j++){
  const a=.142+j*.218
  at(cx-R*cos(a),cz+R*sin(a),a-H,()=>{
   for(let s of duo)pedestal(0,s*2.226)
   B(0,0,9.864,1.56,6.654,.161,0xb4b1a7,cornice)
   ceilingSpot(0,0,9.856)
  })
 }
 // 池边石凳、树牌与香樟下草丛，分组避开踏步。
 for(let [x,z,r] of [[39.193,187.243,2.475],[52.773,190.616,2.672],[47.611,198.454,1.694],[41.721,191.825,1.617],[49.671,185.974,2.123]]){
  for(let j=0;j<31;j++){
   const t=TAU*j/31,u=x+cos(t)*r*ran(),v=z+sin(t)*r*ran()
   if(abs(u-45)<1.888||abs(v-195)<1.668)continue
   B(u,v,.006,.77,.691,vary(.114,.338),tint(0x45643f,vary(.83,1.147)),pine,0,t)
  }
  const side=x>=45?-1:1
  at(x+side*.862,z+.26,side*H,()=>{
   for(let v of duo)B(v*.364,0,.042,.067,.074,.962,0x544b3b)
   B(0,0,.733,1.186,.103,.545,0x706447,stone)
   B(0,.064,.791,1.058,.063,.436,0xded8c6)
   for(let j=0;j<3;j++)B(-.097,.103,.885+j*.103,j===2?.451:.679,.027,.031,j===2?0x5f5544:0x817961)
  })
 }
 seed=saved
 // Straight link at the third floor. A separate balustraded path runs
 // below it. The stairs at its midpoint lead into the garden.
 at(45.427,177.186,0,()=>{
  ribbon(39.541,5.762,39.517,39.517,3)
  for(let s of duo){
   B(0,s*2.859,11.092,39.562,.142,3.797,0x8ca8b9,77,s>.1?.135:.456)
   lineOf(18,39.526,x=>B(x,s*2.982,10.927,.101,.119,4.011,metal))
   B(0,s*2.967,11.747,39.543,.107,.087,metal)
  }
  B(0,0,1.224,39.375,4.826,.366,stoneFloor,stone,-.854)
  for(let j=-2;j<=2;j++)B(0,j*.986,9.997,39.516,.034,.048,0x737979)
  for(let j=-12;j<=12;j++){
   const a=j*1.571
   B(a,0,9.994,.04,5.761,.053,0x7e8581)
   if(!(j%3))for(let s of duo){
    B(a+.63,s*1.473,9.981,.363,.36,.066,0x6c7a78)
    B(a+.63,s*1.473,9.962,.254,.247,.033,0xffebc2,bulb)
   }
  }
  for(let s of duo)B(0,2.298*s,1.57,39.534,.128,.029,0x918774,6)
  for(let s of duo)for(let k of duo){
   let x=9.829*k-.208,z=s*2.34
   for(let y of [1.928,2.213,2.519,2.812])B(x,z,y,15.448,.067,.074,y>2.8?0xb4bcb8:0x858e8e,6)
   lineOf(9,15.486,j=>{
    B(x+j,z,1.588,.102,.104,1.276,0x80898a)
    B(x+j,z,1.568,.188,.165,.129,0x586464)
   })
  }
  for(let x of [-16.33,-9.04,-3.496,3.02,9.869,16.27])B(x,0,.021,.387,2.481,1.251,0xa79f8e,stone)
  soft(0,0,39.697,5.722,0,.591)
 })
 stair(45,174.777,PI,3.447,3.916,10,true)
 stair(45,179.59,0,3.444,3.91,10,true)
 // A narrow crossing above the reflecting pool.
 B(37.156,195,.041,6.462,2.145,.26,0xb0a799,stone)
 for(let i=0;i<5;i++)B(34.547+i*1.309,195,.295,1.276,2.181,.053,0xc5b7a5,stone)
}

// Dongwu Bridge. The bank view and overhead view come from the same graded
// strip as the walker, pedestrians and route. Heights are illustration units.
function bridge(){
 const p=[],half=3.92,sill=half-.24,rail=0x85bfaf,cap=0xaddac7,cement=0xd4cabe
 // The lower turn approaches from the south. It crosses UNDER the start
 // of the straight span before rising around the west-bank garden.
 for(let i=0;i<=16;i++){
  let t=i/16,a=t*H
  p.push({x:120+25.1*sin(a),z:68+34*cos(a),y:.024+1.14*t*t})
 }
 for(let i=1;i<=36;i++){
  let a=H+i*TAU/48
  p.push({x:128+17.1*sin(a),z:68+17.1*cos(a),y:1.164+5.52*i/36})
 }
 const join=p.length-1
 // x, z, elevation and their first derivatives dz/dx, dy/dx.
 // Keep the east road clear, then use the full approach to the next junction.
 const grades=[
  [128,85.1,6.684,0,.0685],[150,83.7,8.48,-.107,.082],
  [176,80.5,9.94,-.14,0],[194,77.76,9.64,-.167,-.037],
  [211,74.65,8.96,-.203,-.037],[226,71.28,8.42,-.224,-.035],
  // 从河畔横跨东13、东5和东15北面，沿兴吴路落到东21西侧的路口。
  [254,65.793,7.432,-.163,-.032],[272,62.853,6.873,-.185,-.031],
  [290,59.284,6.297,-.217,-.038],[310,55.126,5.189,-.172,-.071],
  [323,53.692,4.066,-.069,-.107],[347,52.103,1.016,-.074,-.116],
  [360,50.616,.076,-.166,-.003],
  [373.773,48.49,.061,-.1446,-.003]
 ]
 const blend=(a,b,da,db,l,t)=>lerp(a,b,ease(t))+l*t*(1-t)*((1-t)*da-t*db)
 for(let i=1;i<grades.length;i++){
  let [x,z,y,dz,dy]=grades[i-1],[u,v,h,dv,dh]=grades[i],l=u-x,n=ceil(l/3.4)
  for(let j=1;j<=n;j++){
   let t=j/n
   p.push({x:x+t*l,z:blend(z,v,dz,dv,l,t),y:blend(y,h,dy,dh,l,t)})
  }
 }
 for(let a of [p.slice(0,join+1),p.slice(join)]){
  road(a.map(q=>[q.x,q.z]),half*2,0,{deck:a.map(q=>q.y)})
 }
 // Miter the edges at the shared station. No plate overlaps the next one.
 for(let i=0;i<p.length;i++){
  let a=p[max(0,i-1)],b=p[i],c=p[min(p.length-1,i+1)]
  let u=atan2(b.z-a.z,b.x-a.x),v=atan2(c.z-b.z,c.x-b.x)
  if(!i)u=0
  if(i===p.length-1)v=u
  let m=1+cos(v-u)
  b.nx=-(sin(u)+sin(v))/m;b.nz=(cos(u)+cos(v))/m
  b.depth=i<=join?1.03:1.17+.39*max(0,1-min(abs(b.x-149),abs(b.x-190))/8)
 }
 const eastExit=p.findIndex((q,i)=>i>join&&q.x>=197.383)
 const vertex=(a,d,h)=>[a.x+a.nx*d,a.y+h,a.z+a.nz*d]
 function quad(a,b,c,d,col,kind=0){
  let f=facets,n=f.p.length/3,[r,g,k]=rgb(col)
  let normal=V(...b).sub(V(...a)).cross(V(...d).sub(V(...a))).normalize()
  for(let v of [a,b,c,d]){
   f.p.push(...v);f.n.push(normal.x,normal.y,normal.z)
   f.c.push(r,g,k,kind);f.code.push(part,0);f.uv.push(0,0)
  }
  f.i.push(n,n+1,n+2,n,n+2,n+3)
 }
 // 中跨以两排灯为界。伸缩缝两边各立一柱，灯心和东端梯口仍用原坐标。
 const waterStart=p.findIndex((q,i)=>i>join&&q.x>=146.8)
 const waterRail=i=>(i>=waterStart&&i<eastExit)||(i<p.length-1&&i>join&&p[i].x>=317)
 function waterPanel(i,side){
  const [x,y,z]=vertex(p[i],side*sill,0),[u,h,v]=vertex(p[i+1],side*sill,0)
  const run=hypot(u-x,v-z),grade=(h-y)/run,tilt=atan2(h-y,run)
  const offset=j=>j===waterStart||j===eastExit?0:(j-join)%4===2?.228:(j-join)%4===0?.151:0
  const l=offset(i),r=run-offset(i+1),span=r-l,atY=t=>y+grade*t
  // 球头与桥板共用同一批三角面。八边经圈加五道纬带，小尺寸仍有连续的高光。
  function knob(t){
   const [cx,cz]=dot(t,0),cy=atY(t)+1.907,f=facets,n=f.p.length/3
   const [rr,gg,bb]=rgb(0x9ad3bc)
   for(let j=0;j<=5;j++)for(let k=0;k<8;k++){
    const a=k*PI/4,b=j*PI/5,nx=sin(b)*cos(a),ny=cos(b),nz=sin(b)*sin(a)
    f.p.push(cx+.115*nx,cy+.114*ny,cz+.115*nz);f.n.push(nx,ny,nz)
    f.c.push(rr,gg,bb,6);f.code.push(part,0);f.uv.push(0,0)
    if(j===5)continue
    let m=n+8*j+k,q=n+8*j+(k+1)%8
    if(j)f.i.push(m,q,m+8)
    if(j<4)f.i.push(q,q+8,m+8)
   }
  }
  at(x,z,atan2(z-v,u-x),()=>{
   function post(t){
    B(t,0,atY(t)+.223,.146,.153,1.574,rail,6)
    B(t,0,atY(t)+1.767,.159,.165,.042,cap,6)
    knob(t)
   }
   if(i===waterStart)B(0,0,y+.195,.206,.204,1.61,rail,6)
   else post(l)
   if(r<run)post(r)
   // 灯下的深色细立管直落石缘，两个球头从两边让开，不挡原灯体。
   if(i!==waterStart&&(i-join)%4===2){
    B(0,0,y+.217,.142,.144,1.493,0x35413c,6)
    B(0,0,y+.237,.21,.182,.094,0x42574f,6)
   }
   // 长线脚与桥面同坡，只接进立柱，双柱之间不连通。
   function bar(alt,thick,wide,tint){
    const mid=(l+r)*.5
    B(mid,0,atY(mid)+alt,span/cos(tilt)+.018,wide,thick,tint,overheadSteel,tilt)
   }
   bar(.476,.062,.092,rail)
   bar(1.412,.062,.101,rail)
   bar(1.642,.084,.133,cap)
   // 每格八根鼓腹小立杆与三对细花杆，卷云只在上、下两道窄带内。
   for(let t of [.069,.143,.35,.429,.571,.65,.857,.931]){
    const a=l+t*span,b=atY(a)
    B(a,0,b+.526,.038,.041,.902,rail,6)
    B(a,0,b+.756,.063,.062,.443,0x82bfa9,6)
    B(a,0,b+.931,.103,.073,.086,0x76b69d,6)
   }
   for(let t of [.246,.5,.754]){
    const a=l+t*span
    for(let s of duo){
     const b=a+s*.074
     B(b,0,atY(b)+.527,.035,.043,.902,rail,6)
     function curl(path,gauge,col){
      for(let j=1;j<path.length;j++){
       const [w,k]=path[j-1],[d,q]=path[j],m=a+s*w,n=a+s*d
       overheadBar(m,0,atY(m)+k,n,0,atY(n)+q,gauge,col)
      }
     }
     curl([[0,1.473],[.086,1.502],[.134,1.576],[.109,1.633],[.067,1.621],[.048,1.574]],.024,0x93cdb6)
     curl([[0,.607],[.077,.54],[.133,.607],[.074,.677]],.025,rail)
    }
   }
  })
 }
 current.bridgeSolids=[];by.bridge.boxes=[]
 for(let i=0;i<p.length-1;i++){
  let a=p[i],b=p[i+1]
  let A=(r,h)=>vertex(a,r,h),D=(r,h)=>vertex(b,r,h)
  // Swept cross-sections supply top, both sides and soffit. Adjacent spans
  // share end vertices, even where the ramp leaves the circle.
  function band(lo,hi,floor,top,color,kind=0,toFloor=floor){
   let l0=A(lo,floor),r0=A(hi,floor),l1=D(lo,toFloor),r1=D(hi,toFloor)
   let t0=A(lo,top),s0=A(hi,top),t1=D(lo,top),s1=D(hi,top)
   quad(t0,s0,s1,t1,color,kind)
   quad(l0,l1,r1,r0,color,kind)
   quad(l0,t0,t1,l1,color,kind)
   quad(r0,r1,s1,s0,color,kind)
   if(!i)quad(l0,r0,s0,t0,color,kind)
   if(i===p.length-2)quad(l1,t1,s1,r1,color,kind)
  }
  function paintLine(l,r,y,col){
   quad(A(l,y),A(r,y),D(r,y),D(l,y),col,6)
  }
  // Proxies are used for picking, overhead clearance and the third-person
  // camera only. No additional geometry or draw calls for these volumes.
  function solid(r,w,bottom,top){
   let [x,y,z]=A(r,0),[u,h,v]=D(r,0),length=hypot(u-x,v-z)
   let c=(u-x)/length,s=(z-v)/length,base=(y+h)/2+bottom,thick=top-bottom
   let q={x:(x+u)/2,z:(z+v)/2,w:length/2+.065,d:w/2,base,top:base+thick,c,s,kind:0,n:part,deck:true,slope:(h-y)/length}
   current.bridgeSolids.push(q)
   by.bridge.boxes.push([q.x,q.z,q.base,q.w,q.d,thick,c,s])
  }
  band(-2.97,2.97,-a.depth,-.42,0xb0a89c,0,-b.depth)
  band(-half,half,-.5,-.055,cement)
  band(-half+.24,half-.24,-.08,0,0x77797d,26)
  solid(0,2*half,-max(a.depth,b.depth),0)
  if(a.x>=317)solid(0,6.16,-max(a.y,b.y)-.12,-.441)
  paintLine(-.095,.095,.027,0xeeb944)
  // 白色短线在东15临近东5的两个桥面分段上成对出现。
  if(a.x>=303&&a.x<310){
   const row=t=>d=>{const u=D(d,.04);return A(d,.04).map((v,k)=>lerp(v,u[k],t))}
   const L=row(.326),R=row(.594)
   for(let j=0;j<6;j++){
    const lo=(j-2.5)*1.003-.191,hi=lo+.382
    quad(L(lo),L(hi),R(hi),R(lo),0xece9db,6)
   }
  }
  // 桥西和东岸旋梯前后的横线，与东5附近两组短线分开画。
  if((i>join&&a.x>130&&a.x<176&&(i-join)%5===3)||i===eastExit-3||i===eastExit+4){
   const row=t=>d=>{const u=D(d,.047);return A(d,.047).map((v,k)=>lerp(v,u[k],t))}
   let l=row(.42),r=row(.533)
   quad(l(-3.432),l(3.432),r(3.432),r(-3.432),0xf3eee2,6)
  }
  if(i===39||i===40||i===eastExit){
   for(let j=0;j<7;j++){
    let u=-3.44+j*1.02
    paintLine(u,u+.51,.052,0xf5f0de)
   }
  }
  for(let side of duo){
   if(side===1&&(i===39||i===40)||side===-1&&i===eastExit)continue
   let r=side*sill
   band(r-.235,r+.235,-.075,.24,0xe9e4d9,6)
   // 东15对面的北侧石缘有一方铁箅。按坡面插值，箅条与缝隙共边。
   if(side<0&&a.x>346.9&&a.x<347.1){
    const point=(t,d)=>{
     const v=D(r+d,.258)
     return A(r+d,.258).map((x,k)=>lerp(x,v[k],t))
    }
    const panel=(s,t,l,h,c)=>quad(point(s,l),point(s,h),point(t,h),point(t,l),c,6)
    const iron=0x454849
    panel(.205,.216,-.139,.209,iron)
    panel(.431,.442,-.139,.209,iron)
    panel(.216,.431,-.139,-.109,iron)
    panel(.216,.431,.176,.209,iron)
    for(let k=0;k<9;k++){
     let t=.216+k*.215/9
     panel(t,t+.011,-.109,.176,0x1b2122)
     panel(t+.011,t+.215/9,-.109,.176,0x555a57)
    }
   }
   if(waterRail(i))waterPanel(i,side)
   else{
    band(r-.067,r+.067,.445,.55,rail,6)
    band(r-.083,r+.083,1.295,1.429,rail,6)
    band(r-.119,r+.119,1.56,1.726,cap,6)
   }
   // The spiral has a yellow/black curb. Approaches have a plain stone
   // curb. There is no continuous white stripe beside the handrail.
   if(i<=join){
    const face=r-.238*side
    const stripe=(s,h)=>A(face,h).map((x,k)=>lerp(x,D(face,h)[k],s))
    for(let j=0;j<2;j++)quad(stripe(j/2,.004),stripe((j+1)/2,.004),stripe((j+1)/2,.216),stripe(j/2,.216),j?0x403e37:0xc19f3e,6)
   }
   solid(r,.46,0,1.73)
  }
 }
 // Rounded post caps, interrupted where the square lamps meet the handrail.
 function finial(x,z,y,a){
  B(x,z,y,.142,.141,.148,rail,6,0,a)
  B(x,z,y+.133,.239,.237,.063,rail,6,0,a)
  B(x,z,y+.19,.291,.29,.14,0x92cabd,6,0,a)
  B(x,z,y+.329,.221,.222,.054,0xa9d8c1,6,0,a)
  B(x,z,y+.382,.113,.118,.029,cap,6,0,a)
 }
 // 东坡南栏杆上的黄黑行人提示牌，牌面朝桥上。
 function crossingSign(){
  const lift=.273
  B(0,0,0,.079,.078,1.811+lift,0x816d46,6)
  at(0,0,0,()=>{
   const sun=0xffce42,ink=0x352b28
   for(let i=0;i<14;i++){
    const w=1.381-.091*i,y=1.295+i*.087
    B(0,0,y,w,.062,.0875,sun,6)
    B(0,-.037,y,w,.021,.0875,0x7e8180,6)
    if(i===0||i===13)continue
    B(0,.036,y,w-.067,.033,.087,ink,6)
    if(i>1&&i<12)B(0,.056,y,w-.22,.031,.087,sun,6)
   }
   B(-.043,.086,2.036,.117,.024,.117,ink)
   B(.007,.086,1.819,.126,.023,.218,ink)
   for(let [x,y,u,h] of [[-.01,1.971,-.175,1.85],[-.175,1.85,-.146,1.76],[.059,1.978,.122,1.878],[.122,1.878,.199,1.901],[0,1.84,-.077,1.747],[-.077,1.747,-.177,1.623],[.036,1.84,.088,1.724],[.088,1.724,.19,1.64]])overheadBar(x,.083,y,u,.083,h,.042,ink)
   for(let k=-3;k<=3;k++)overheadBar(k*.132,.074,1.523,k*.091,.074,1.594,.044,ink)

   // 面向楼东侧的是灰色背板，固定条收在牌边以内。
   for(let [y,w] of [[1.536,.913],[1.919,.515]])B(0,-.067,y,w,.061,.072,0x555855,6)
   B(0,-.086,1.327,.062,.077,.651,0x656866,6)
  },lift)
 }
 // The open pale-green rail is low enough to see the river while walking.
 for(let i=0;i<p.length;i++){
  let a=p[i],b=p[i+1],angle=atan2(a.nx,a.nz)
  for(let side of duo){
   if(waterRail(i)||side===1&&i===40)continue
   let [x,y,z]=vertex(a,side*sill,.195)
   B(x,z,y,.206,.204,1.61,rail,6,0,angle)
   if(i<=join&&(i%3===0||!b))B(x,z,y+1.53,.286,.284,.163,cap,6,0,angle)
   if(i>join&&(i-join)%4!==2&&!(a.x>343&&a.x<345))finial(x,z,y+1.524,angle)
   if(!b||side===1&&i===39||side===-1&&i===eastExit)continue
   let [u,h,v]=vertex(b,side*sill,.52),m=i>join?8:ceil(hypot(u-x,v-z)/.589)
   for(let j=1;j<m;j++){
    let t=j/m
    let cx=lerp(x,u,t),cz=lerp(z,v,t),base=lerp(y+.31,h,t)
    B(cx,cz,base,.078,.08,.824,rail,6,0,angle)
    if(i>join){
     if(j===4){
      B(cx,cz,base+.785,.146,.14,.449,rail,6,0,angle)
      finial(cx,cz,base+1.22,angle)
     }
     B(cx,cz,base+.325,.142,.137,.162,0x67ab93,6,0,angle)
     B(cx,cz,base+.153,.138,.106,.086,rail,6,0,angle)
     B(cx,cz,base+.591,.138,.106,.086,rail,6,0,angle)
    }
   }
  }
  if(i>join&&a.x>343&&a.x<345){
   const [x,y,z]=vertex(a,sill,1.713)
   at(x,z,angle-H,()=>crossingSign(),y)
  }
  if(i>join&&(i-join)%4===2){
   // 桥面实拍里，东坡的扶手上是黑色短脚的四方灯，两侧相对。
   for(let s of duo){
    const [x,y,z]=vertex(a,s*sill,1.697)
    B(x,z,y,.172,.171,.473,0x35413c)
    B(x,z,y+.46,.474,.478,.109,0x303934)
    B(x,z,y+.54,.412,.411,.549,0xd4c393,4,.72)
    for(let j of duo)for(let k of duo)B(x+.212*j,z+.212*k,y+.54,.036,.036,.563,0x3a423e)
    B(x,z,y+1.082,.689,.674,.123,0x37443f)
    B(x,z,y+1.2,.513,.494,.098,0x38433e)
    B(x,z,y+1.29,.231,.249,.127,0x38433e)
    if(x>155&&x<177&&z>71&&z<92){
     ;(current.railLights??=[]).push([x,y+.832,z])
     lamps.push([x,y+.832,z,8.28])
    }else lamps.push([x,y+.832,z])
   }
  }
  if(i===23||i===34||i===46){
   // Slender lighting columns sit over the kerb, outside both lanes.
   let [x,y,z]=vertex(a,-sill,0)
   B(x,z,y,.208,.208,5.82,0x4e6568)
   B(x,z,y+5.78,.46,.46,.17,0x354b50)
   B(x,z,y+5.92,.43,.43,.5,0xffedbd,4,.91)
   B(x,z,y+6.42,.5,.5,.14,0x4b5d60,6)
   lamps.push([x,y+6.12,z])
  }
 }
 // Separate supports touch the banks, never the navigable channel, the
 // carriageway on Moye Road, or the lower turn of the approach.
 function pier(a,wide=false){
  let h=a.y-a.depth,angle=atan2(a.nx,a.nz)
  at(a.x,a.z,angle,()=>{
   let w=wide?2.19:1.51,spread=wide?4.78:3.43
   if(a.x<117){
    B(0,0,creekLine-.114,w+.65,spread+.54,.34,0x7b796c,stone)
    B(0,0,creekLine+.226,w+.65,spread+.54,-creekLine-.226,0xaaa496,stone)
   }
   B(0,0,0,w+.65,spread+.54,min(h,.65),0xb9b4a6)
   B(0,0,.29,w,spread,h-.28,0xc9c1b2)
   B(0,0,h-.53,w+.4,5.82,.76,0xbdb5a7)
   B(0,0,h-.16,w+.67,6.16,.33,0xd4ccbd)
   soft(0,0,w+.7,spread+.8)
  })
 }
 for(let i of [23,30,37,44,50])pier(p[i])
 for(let x of [131,150,191,217,228,248,263,282,298,317]){
  let a=p.slice(join).reduce((u,v)=>abs(v.x-x)<abs(u.x-x)?v:u)
  pier(a,x>144&&x<208)
 }
 // 东岸小梯独立于西岸螺旋车道。俯视照片 f0_49.8 为向北开口，
 // 坡道从东侧绕到西侧，低端沿河岸直行，校方 a61.18 也能看到这一处。
 {
  const a=p[eastExit],b=p[eastExit+1]
  const x=(a.x+b.x)*.5,z=(a.z+b.z)*.5,angle=atan2(a.z-b.z,b.x-a.x)
  const top=(a.y+b.y)*.5,landingW=hypot(a.x-b.x,a.z-b.z)
  const edge=1.682,rt=1.555,r=6.372,start=6.318,n=30,m=7,count=n+m
  const h=(top-.024)/count,off=landingW*.5
  at(x,z,angle,()=>{
   const g=dot(off,-start-r)
   reserve(...g,18.636,19.376,A)
   let path=[[0,0],[0,-start]],deck=[top,top],run=[]
   B(0,-(start+edge+3.548)*.5,top-.418,landingW,start+edge-3.548,.369,cement,6)
   B(0,-(start+edge+3.525)*.5,top-.053,landingW-.036,start+edge-3.525,.095,0xe2dfd0,6)
   // 平台栏杆只封外缘，桥头与首步之间保持三面转弯余量。
   function guard(x,z,u,v){
    const count=ceil(hypot(u-x,v-z)/.624)
    stroke(x,z,u,v,top-.118,.199,.326,cement,6)
    stroke(x,z,u,v,top+.295,.116,.103,rail,6)
    stroke(x,z,u,v,top+1.421,.172,.116,cap,6)
    for(let j=0;j<=count;j++)B(lerp(x,u,j/count),lerp(z,v,j/count),top,.109,.11,1.471,rail)
   }
   guard(-off+.089,-3.66,-off+.089,-start-rt)
   guard(-off+.089,-start-rt,off,-start-rt)
   guard(off-.089,-3.66,off-.089,-start+rt)
   // 台阶内外沿随梯段转折，弧形踏步共用边界点，避免方块穿插。
   for(let j=0;j<=count;j++){
    const q=1.5*PI*min(1,j/n),nx=sin(q),nz=cos(q)
    const x=off+nx*r,z=-start-r+nz*r+max(0,j-n)*.887
    let y=top-j*h
    run.push({x,z,y,nx,nz})
    path.push([x,z]);deck.push(y)
    if(j===4||j===12||j===21||j===28){
     B(x,z,0,.921,.904,y-.329,0xb6b2a5,stone)
     B(x,z,y-.939,.721,2.712,.467,cement,6,0,q)
     B(x,z,0,1.227,1.26,.368,0x908e85,stone)
    }
   }
   const pts=path.map(([u,v])=>dot(u,v))
   road(pts,edge*2,0,{deck,stairs:true})
   const point=(t,s,y)=>{let [u,v]=dot(t.x+t.nx*s,t.z+t.nz*s);return [u,y,v]}
   for(let j=0;j<count;j++){
    let a=run[j],b=run[j+1],topY=(a.y+b.y)*.5
    let startL=point(a,-edge,topY),startR=point(a,edge,topY),endL=point(b,-edge,topY),endR=point(b,edge,topY)
    const down=topY-h
    quad(startL,startR,endR,endL,j%2?0xd2cec0:0xe2dccc,6)
    quad(endL,endR,point(b,edge,down),point(b,-edge,down),0xb1b2a9)
    let lowerL=point(a,-edge,a.y-.476),lowerR=point(a,edge,a.y-.476)
    let lowerU=point(b,-edge,b.y-.476),lowerV=point(b,edge,b.y-.476)
    quad(lowerL,lowerU,lowerV,lowerR,0x999a94)
    quad(startL,endL,lowerU,lowerL,cement)
    quad(startR,lowerR,lowerV,endR,cement)
    // 踏面下方保留净空，落地段在台阶最低点离开。
    const [x0,z0]=pts[j+2],[x1,z1]=pts[j+3],d=hypot(x1-x0,z1-z0)
    const solid={x:(x0+x1)*.5,z:(z0+z1)*.5,w:d*.5+.052,d:edge,base:topY-.476,top:topY,c:(x1-x0)/d,s:(z0-z1)/d,kind:0,n:part,deck:true,slope:(b.y-a.y)/d}
    current.bridgeSolids.push(solid)
    by.bridge.boxes.push([solid.x,solid.z,solid.base,solid.w,edge,.476,solid.c,solid.s])
    for(let s of duo){
     const x=a.x+s*a.nx*rt,z=a.z+s*a.nz*rt,u=b.x+s*b.nx*rt,v=b.z+s*b.nz*rt
     stroke(x,z,u,v,topY-.157,.217,.348,cement,6,.086)
     B(x,z,a.y-.127,.119,.12,1.592,rail,6)
     B((x+u)*.5,(z+v)*.5,topY+.25,.073,.081,1.174,rail)
     overheadBar(x,z,a.y+.342,u,v,b.y+.342,.105,rail)
     overheadBar(x,z,a.y+1.453,u,v,b.y+1.453,.169,cap)
     if(j%3===0)B(x,z,a.y+1.49,.181,.178,.109,rail,6)
     if(j===count-1)B(u,v,.017,.187,.194,1.508,rail)
    }
   }
   const foot=pts[pts.length-1]
   road([foot,[194.91,77.8],[193.224,89]],3.639,-1)
   track([foot,[194.91,77.8],[193.224,89]],3.941,'#d2c9b7',null,true)
   B(off-.421,-start-.536,0,.831,.862,top-.407,0xbab7aa,stone)
  })
 }

 // West-side stairs meet the circular road at its existing elevation.
 // The two flights share one landing over the narrow canal.
 const landing=p[40].y,foot=102.65,edge=2.65,run=11.6,risers=20
 B(104.12,68,landing-.57,7.01,edge*2,.55,cement,6)
 B(102.65,68,0,2.8,3.04,landing-.48,0xbab4a7)
 B(100.77,68,landing,.22,2*edge,1.48,rail)
 let steps=[]
 for(let s of duo){
  let start=68+s*edge,end=start+s*run
  // Level access from the riverbank path on each side.
  road([[91,end+s*1.25],[foot,end+s*1.25],[foot,end]],3.65,-1)
  steps.push([foot,end],[foot,start])
  for(let j=0;j<risers;j++){
   let z=start+s*run*(j+.5)/risers,y=landing*(1-(j+.5)/risers)
   B(foot,z,0,3.94,run/risers+.008,y,j%2?0xded8c9:0xd4cfc0,6)
   for(let k of duo){
    let x=foot+k*1.815
    B(x,z,y-.28,.214,run/risers+.025,.5,cement,6)
    B(x,z,y+1.13,.194,run/risers+.034,.274,rail,6)
    if(j%2===0||j===risers-1)B(x,z,y,.131,.137,1.36,rail,6)
   }
  }
  for(let x of [100.83,104.46]){
   B(x,start,landing,.196,.196,1.51,rail,6)
   B(x,start,landing+1.42,.26,.252,.16,cap,6)
  }
  for(let y of [.18,.65,1.27])B(105.93,start,landing+y,3.13,.152,.17,rail,6)
  for(let x of [105.2,106.2,107.32])B(x,start,landing,.132,.135,1.42,rail,6)
 }
 road([steps[0],steps[1],[foot,68],steps[3],steps[2]],3.9,0,{deck:[.022,landing,landing,landing,.022],stairs:true})
 road([[foot,68],[p[40].x,68]],5.29,0,{deck:[landing,landing],stairs:true})
 // The approach crosses a second, narrow canal at grade.
 track([[92,102],[120,102]],7.16,'#77797d',null,true)
 roadStripe([[95,102],[120,102]],.18,0xeeb944,null,false)
 for(let side of duo){
  let z=102+3.69*side
  roadStripe([[95,102+side*3.19],[120,102+side*3.19]],.16,0xf4f0df,null,false)
  let length=15.52,n=9,x=104.31+length/2
  B(x,z,0,length,.35,.34,cement,6)
  B(x,z,.32,length,.15,.2,rail,6)
  B(x,z,1.3,length,.16,.15,cap,6)
  for(let i=0;i<=n;i++)B(104.4+i*(length-.18)/n,z,.31,.163,.18,1.15,rail,6)
 }
 // Low clipped planting gives a height reference inside the green.
 for(let s of duo){
  let x=130+s*3.52,z=67.7-s*4.2
  ring(x,z,0,2.78,1.63,1.12,0x628e36,2,12,.2*PI+s*H,1.37*PI+s*H)
  ring(x,z,1.1,2.73,1.39,.54,0x85aa3e,2,12,.2*PI+s*H,1.37*PI+s*H)
  soft(x,z,5.4,5.2,0,.51)
 }
 // 东15北侧用挡墙收坡，东13、东5西侧的两条路及东5东侧的通道均从桥下穿过。
 for(let i=0;i<p.length-1;i++){
  let a=p[i],b=p[i+1]
  if(i>18&&a.x<317)continue
  for(let side of duo){
   let r=side*3.08,A=vertex(a,r,-.37),B=vertex(b,r,-.37)
   if(A[1]<=0&&B[1]<=0)continue
   let v=[[A[0],-.07,A[2]],[B[0],-.07,B[2]],B,A]
   if(side<0)v.reverse()
   quad(...v,0xbeb7a8)
  }
 }
}

// The two newer gateways share the old inscription. Dushu Lake has a
// dressed arch surround. The Future campus gate has a flush white finish.
function campusArch(lakeSide=false){
 const face=lakeSide?0xf8f4ef:0xfffef5,shadow=lakeSide?0xddd8ce:0xe7e2d7
 const cap=lakeSide?0xcbc7bd:0xe8e7da,edge=0xf3efe5
 for(let s of duo){
  B(6.57*s,0,0,3.02,3.62,20.06,face)
  B(6.57*s,0,0,3.34,4.05,.91,shadow,12)
  B(6.57*s,0,14.19,3.55,4.29,.43,edge,6)
  B(6.57*s,0,14.58,3.72,4.66,.37,shadow,6)
  B(6.57*s,0,15.01,3.85,4.85,.34,face,6)
  B(6.57*s,0,18.92,3.52,4.11,.54,edge,6)
  B(6.57*s,0,19.42,3.82,4.51,.32,face,6)
  B(15.02*s,0,0,2.83,3.13,13.51,face)
  B(15.02*s,0,0,3.13,3.51,.88,shadow,12)
  B(10.84*s,0,10.21,5.58,3.11,3.03,face)
  at(10.84*s,0,0,()=>vault(5.61,2.91,3.12,face,0,9),7.35)
  B(12.1*s,0,13.13,8.99,3.49,.39,shadow,6)
  B(12.1*s,0,13.51,9.54,3.86,.44,cap,5)
  for(let k=0;k<6;k++)B((8.19+k*.39)*s,0,13.91,.43,3.26,1.81*(1-k*.158),edge)
  if(lakeSide){
   gardenWall(16.4*s,0,20.2*s,0,4.85)
   for(let t of duo)B(10.84*s,1.57*t,9.9,.76,.39,.97,edge,stone)
  }
 }
 B(0,0,14.71,10.34,3.35,5.59,face)
 at(0,0,0,()=>vault(10.18,5.22,3.36,face,0,14),9.52)
 for(let s of duo)at(0,0,s<0?PI:0,()=>{
  if(lakeSide){
   at(0,1.69,0,()=>archTrim(10.19,5.22,.64,.15,edge,stone,16),9.52)
   for(let j of duo)B(j*5.17,1.79,.93,.23,.16,8.67,edge,6)
  }
  B(0,1.744,15.11,9.72,.173,3.43,face,6)
  B(0,1.827,15.16,9.65,.19,.104,shadow,6)
  raisedLine(0,1.869,16.79,'學大吳東',8.39,1.833,0x302d32)
  B(0,1.69,18.64,10.31,.48,.23,edge)
 })
 B(0,0,19.65,17.21,4.64,.51,edge,6)
 B(0,0,20.16,17.62,4.99,.44,cap,5)
 B(0,0,20.59,17.87,5.16,.32,face,5)
 soft(0,0,33.36,4.14)
}

// 原游泳池上方的博物馆后展厅。与旧体育馆隔设备带相接，四面坡瓦围合屋顶采光口。
function museumExtension(){
 const brown=0x84412d,brick=0x994b36,cap=0x8f4031,porcelain=0xeee4d3
 const dark=0x372e26,slate=0x6d7477,glass=0x3c4852
 const w=25.671,d=13.881
 cover(0,0,w,d)
 B(0,0,0,w+.161,d+.238,.982,0x766053,22)
 B(0,0,.982,w,d,11.148,brown,fired)
 for(const s of duo){
  at(w*.5*s,0,s*H,()=>{
   for(let i=0;i<5;i++){
    const x=(i-2)*2.497
    B(x,.056,1.168,1.571,.153,8.144,dark,sash,.109+.066*i)
    for(const side of duo)B(x+side*.888,.135,1.091,.181,.211,7.487,porcelain,stone)
    B(x,.131,1.047,1.973,.375,.196,0xc9946c,cornice)
    B(x,.147,3.86,1.51,.16,.152,slate)
    B(x,.147,6.769,1.51,.16,.159,slate)
    at(x,.166,0,()=>{
     vault(1.645,.832,.196,brown,fired,6)
     archTrim(1.735,.857,.184,.278,porcelain,stone,7)
    },8.544)
   }
   B(0,.147,10.956,d,.29,.214,0xda9663,cornice)
  })
 }
 for(const s of duo){
  at(0,d*.5*s,s<0?PI:0,()=>{
   for(let j=-3;j<=3;j++){
    const x=3.191*j
    B(x,.072,2.056,1.879,.203,6.317,glass,sash,.377+.089*j)
    B(x,.178,7.294,1.864,.193,1.064,dark,sash,.361)
    for(let side of duo)B(x+side*1.014,.164,2.017,.167,.194,5.614,0xb58465,stone)
    at(x,.189,0,()=>vault(1.974,1.031,.093,brick,fired,7),7.453)
    B(x,.154,1.9,2.265,.273,.276,0xbb7d56,stone)
   }
   B(0,.037,10.801,25.731,.221,.313,porcelain,cornice)
  })
 }
 // 西侧矮连房的平台与三排小机组
 B(-.917,8.282,.014,20.387,3.185,7.848,0xac8868,fired)
 B(-.92,8.287,7.856,20.469,3.314,.324,slate,roof)
 for(let i=0;i<6;i++)for(const s of duo){
  B(-7.378+i*1.535,8.359+s*.494,8.186,1.161,.851,1.092,0xdfdfd8,condenser)
  B(-7.378+i*1.535,8.359+s*.494,9.285,.715,.567,.071,0x5b6265,cornice)
 }
 // 红瓦四坡收向同一口白色方井。
 B(0,0,11.891,w+.681,d+.554,.406,porcelain,cornice)
 B(0,0,12.295,w+.356,d+.276,.193,0x424342,roof)
 for(let i=0;i<10;i++){
  const l=w+.932-1.483*i,b=d+.779-.653*i
  const h=12.353+i*.283,dx=(l-10.752)*.5,dz=(b-7.157)*.5
  for(let s of duo){
   B(s*(l-dx)*.5,0,h,dx,b,.303,tint(cap,1.17+.028*(i%2)),pantile,1)
   B(0,s*(b-dz)*.5,h+.01,10.752,dz,.302,tint(cap,1.093+.022*(i%2)),pantile)
  }
 }
 for(let s of duo){
  B(s*5.277,0,12.482,.237,7.18,2.571,porcelain,stone)
  B(0,s*3.494,12.482,10.344,.198,2.571,porcelain,stone)
 }
 for(let x of [-3.086,0,3.086])for(let z of [-2.079,0,2.079]){
  B(x,z,12.476,1.608,1.341,1.272,glass,curtain,.353)
  B(x,z,13.748,1.841,1.607,.146,0xe7e6d9,roof)
  B(x,z,13.894,1.496,1.261,.088,0xcdd3cd,roof)
 }
}

// 北门连廊。中间是多圈砖券尖顶门楼，侧廊转折后通向两翼配房。
// 这里的 -z 通往东吴门。拱券肋、栏杆、铁栅和台阶均为可见实体。
function allenNorthPorch(deck){
 const red=0xa4573d,reveal=0x854332,cap=0xccc0a4,ash=0x7e7567,iron=0x373433,brick=heritageBrick
 const side=13.184,start=3.279,bay=(side-start)/4
 const flat=t=>sqrt(max(0,1-.945*t-.055*t*t))
 function arcade(width,n){
  const dx=width/n,spring=4.419,rise=.392
  B(0,-.004,4.813,width,.589,.837,red,brick)
  B(0,-.03,5.778,width+.021,.752,.121,0xa9462f,cornice)
  B(0,-.068,5.317,width,.773,.116,reveal,brick)
  B(0,-.045,5.659,width,.786,.134,reveal,brick)
  for(let i=0;i<n;i++){
   const x=(i+.5)*dx-width*.5
   at(x,.019,0,()=>{
    collegeArch(dx-.265,spring,rise,-.023,.575,flat,red,brick,6,
     [[0,.108,.248,.145,red,brick],[.103,.082,.332,.069,0x873e2b,brick]])
    for(let k=-2;k<=2;k++)B(k*dx*.172,.281,5.428,.121,.161,.244,0x874130,brick)
    B(0,.108,5.039,dx+.012,.466,.094,0x8f4430,brick)
   })
  }
  for(let i=0;i<=n;i++){
   const x=i*dx-width*.5
   B(x,0,deck,.577,.624,1.259,red,brick)
   B(x,0,deck+.021,.633,.69,.126,0x844632,brick)
   B(x,0,2.258,.628,.716,.129,cap,stone)
   B(x,0,2.387,.408,.434,.108,0xafa088,stone)
   B(x,0,2.494,.336,.387,.076,cap,stone)
   B(x,0,2.569,.244,.331,1.652,0xbfb39d,stone)
   B(x,0,2.583,.293,.257,1.635,0xb8ab93,stone)
   B(x,0,4.117,.311,.378,.095,cap,stone)
   B(x,0,4.188,.412,.45,.142,0xac9d85,stone)
   for(let s of duo){
    B(x+s*.221,.181,4.214,.06,.176,.109,cap,stone)
    B(x+s*.191,.221,4.286,.103,.142,.076,cap,stone)
   }
   B(x,0,4.339,.531,.595,.107,cap,stone)
   B(x,0,4.433,.276,.559,.451,red,brick)
  }
 }
 function annex(s){
  const u=s*(start+2*bay)
  B(u,-11.648,.012,bay*4+.282,3.433,deck-.037,0x974e39,brick)
  B(u,-11.692,deck-.053,bay*4+.345,3.546,.065,0xad9e87,stone,-1.841)
  B(u,-11.602,5.281,bay*4+.252,3.819,.351,0x685345)
  at(u,-13.124,PI,()=>arcade(4*bay,4))
  for(let j=0;j<5;j++){
   B(u,-13.213+j*.737,5.841+j*.087,bay*4+.339,.746,.153,j?0x987257:0x9f4128,pantile)
  }
  B(u,-13.451,5.851,bay*4+.367,.328,.103,0xbf954e,roof)
  for(let j=0;j<4;j++){
   let x=s*(start+bay*(j+.5))
   B(x,-13.377,.382,.322,.118,.293,0x463932)
   B(x,-13.383,.447,.453,.122,.168,0x463932)
  }
  const L=7.088
  B(s*14.765,-15.086,.013,3.497,10.155,deck-.011,0x90432d,brick)
  B(s*14.697,-15.125,deck-.054,3.695,10.249,.073,0xb3a58e,stone,-1.841)
  B(s*14.871,-15.326,5.311,3.699,10.421,.551,0x6a5442)
  at(s*side,-16.667,-H*s,()=>arcade(L,3))
  for(let j=0;j<5;j++)B(s*(13.281+.735*j),-15.317,5.869+.087*j,.758,10.531,.176,j?0x9e805b:0xa64a35,pantile,1)
  B(s*13.624,-13.239,5.39,1.107,1.107,.333,0x733421,brick)
  for(let j=0;j<3;j++)B(s*14.756,-19.525+j*2.434,5.236,.309,.637,.093,0xedc58e,bulb,.761)
  // Shallow slab joints and masonry covers underneath the gallery.
  for(let j=0;j<3;j++){
   B(s*14.495,-13.537-j*2.435,deck+.011,2.269,.031,.004,0x89806f)
  }
 }
 for(let s of duo){
  annex(s)
  at(s*8.209,-20.284,0,()=>{
   const step=3.684
   for(let i=-1;i<=1;i++){
    const x=i*step
    B(x,0,.026,step+.004,.397,.958,0x985239,brick)
    B(x,0,.981,step+.004,.454,.092,0x975941,cornice)
    for(let j of duo){
     for(let k=0;k<4;k++){
      const w=1.227-k*.164
      B(x+j*(1.863-.5*w),.007,1.064+k*.092,w,.393,.097,0x9c553c,brick)
      B(x+j*(1.843-.5*w),.003,1.149+k*.093,w+.045,.436,.035,0xc28d68)
     }
    }
    for(let n=-6;n<=6;n++){
     let r=x+n*.221
     B(r,0,1.029,.042,.061,1.078,iron)
     B(r,0,2.067,.084,.091,.094,iron)
     B(r,0,2.159,.036,.054,.087,iron)
    }
    for(let h of [1.195,1.757,1.969])B(x,0,h,step,.076,.06,iron)
   }
   for(let j=-1.5;j<=1.5;j++){
    const x=step*j
    B(x,0,.013,.924,.823,1.023,0x985438,brick)
    B(x,0,1.009,.743,.704,1.374,ash,brick)
    B(x,0,2.374,.902,.872,.115,cap,stone)
    for(let k=0;k<4;k++)B(x,0,2.487+k*.045,.828-.134*k,.791-.121*k,.049,0xb1a68e,stone)
   }
   at(s*1.429,-.852,PI,()=>allenMemorial(s>0))
  })
 }
 at(0,-13.561,PI,()=>{
  const spring=3.623,r=1.592
  B(0,-1.57,.016,6.66,3.564,deck-.024,0x96836c,stone)
  B(0,-1.588,deck-.06,6.534,3.642,.081,0xbdaf99,stone,-1.841)
  for(let s of duo){
   B(s*2.514,-.298,deck,1.754,.591,2.646,ash,brick)
   B(s*2.798,.064,deck,1.238,.363,2.574,ash,brick)
   B(s*1.939,.023,deck,.637,.277,2.624,0x847963,stone)
   B(s*2.515,-.058,spring,1.843,.571,2.233,red,brick)
   for(let j=0;j<3;j++){
    let x=s*(1.647+.241*j),z=.209+.093*j
    B(x,z,deck,.344,.353,.133,0xb6a997,stone)
    B(x,z,deck+.114,.303,.299,.108,cap,stone)
    B(x,z,deck+.202,.227,.27,2.121,0xbaa88f,stone)
    B(x,z,deck+.213,.281,.178,2.114,0xc9b79d,stone)
    B(x,z,3.309,.304,.338,.127,0xae9c87,stone)
    B(x,z,3.419,.384,.391,.125,0x938671,stone)
    B(x,z,3.524,.508,.428,.135,0xc9b99c,stone)
    B(x,z+.141,3.483,.131,.148,.117,0xd6c6aa,stone)
    B(x,z+.136,3.368,.052,.066,.118,0x9a8768)
    for(let k=0;k<3;k++)B(x,z+.143,deck+.116+.069*k,.346-k*.038,.081,.034,0xb19f81,stone)
    for(let k=0;k<4;k++)B(x+.092*s,z+.093,deck+.402+k*.427,.04,.056,.121,0xb0a389,stone)
    for(let q of duo)B(x+q*.117,z+.156,3.44,.065,.118,.092,0xbfaf96)
   }
   // Side-to-side passage behind the jambs. The small returns sit above head level.
   at(s*3.236,-1.859,s*H,()=>{
    collegeArch(2.985,3.638,1.402,0,.516,allenRound,red,brick,15,[[0,.156,.232,.146,0x973f2e,brick]])
    B(0,0,5.032,3.18,.54,.971,red,brick)
    for(let q of duo){
     B(q*1.519,0,deck,.25,.562,4.148,ash,brick)
     B(q*1.516,0,3.52,.472,.702,.158,cap,stone)
    }
   })
  }
  collegeArch(2*r,spring,r,-.054,.594,allenRound,red,brick,22,[
    [0,.12,.118,.316,0x7d3523,brick],[.111,.073,.221,.291,0xb36242,brick],
    [.18,.117,.223,.346,0x8f3f29,brick],[.289,.073,.289,.363,0xb3613e,brick],
    [.356,.126,.24,.376,0x95402d,brick],[.474,.062,.352,.344,0xca774d,brick],
    [.531,.095,.204,.474,0x9d4a31,brick],[.619,.064,.293,.567,0xb06742,brick]])
  B(0,-.048,spring+r,3.421,.609,.673,red,brick)
  B(0,-1.929,5.543,6.542,3.257,.317,0x79442e,brick)
  for(let j=0;j<21;j++){
   let w=6.817*(1-j/21)
   B(0,-1.562,5.831+j*.171,w,3.762,.178,0xb55f3d,brick)
  }
  for(let s of duo){
   const a=atan2(3.745,3.614)
   B(1.798*s,-1.511,7.504,5.213,4.071,.279,0x766250,overheadSteel,-s*a)
   overheadBar(0,.533,9.516,3.627*s,.533,5.778,.293,cap)
   overheadBar(0,.586,9.607,3.635*s,.586,5.866,.099,0xddd1b2)
   overheadBar(0,.587,9.296,3.484*s,.587,5.699,.093,0x8c7963)
   B(3.382*s,.457,5.681,.483,.603,.211,cap,stone)
   overheadBar(0,.561,9.129,3.181*s,.561,5.898,.131,0x88513d)
   overheadBar(0,.438,8.808,2.449*s,.438,6.37,.074,0x8f452e)
  }
  B(0,.333,7.023,.511,.109,.818,0xe6d7b8,stone)
  B(0,.328,7.092,.621,.07,.876,0x8c482c)
  for(let i=0;i<6;i++)B(0,.333,7.833+i*.056,.506-.078*i,.116,.062,0xe0ccad,stone)
  B(0,.391,6.982,.638,.104,.101,0x9b5637)
  steps(6.144,2.88,deck,5,0xc4b69f)
  for(let sign of duo){
   for(let i=0;i<5;i++)B(sign*3.183,.292+i*.575,0,.344,.583,deck+.143-i*.21,0xb7a58c,stone)
   B(sign*1.296,2.312,.325,.402,.068,.107,0x4c4039)
  }
 })
}

// 校园小院、庭前的纪念像以低精度青铜剪影表达。
function memorialBase(){
 const base=0xbeb3a0,bronze=0x46504d
 B(0,0,0,1.187,1.081,.095,0x928a7d,stone)
 B(0,0,.094,1.022,.916,.114,base,stone)
 B(0,0,.207,.895,.731,1.28,base,stone)
 B(0,.379,.957,.564,.053,.374,0x48443b)
 B(0,0,1.482,.946,.81,.102,0xd4c6b0,stone)
 B(0,0,1.576,.788,.49,.33,bronze)
 B(0,0,1.753,1.012,.467,.254,bronze)
 B(0,0,2.006,.304,.328,.182,0x394342)
 B(0,.016,2.152,.454,.422,.545,bronze)
 B(0,.02,2.664,.39,.361,.103,0x3c4849)
 B(0,.234,2.343,.112,.128,.131,bronze)
}

// 尊师桥并不沿河。保留跨河石桥的六段短折线，连接钟楼路与水榭。
function zunShiCrossing(){
 const pts=[[99.56,-24],[103.171,-25.267],[106.378,-24.085],[108.129,-25.598],[112.291,-25.136],[115.447,-26.612],[118.286,-26.612]]
 const trim=0xb6afa2,shaft=0xaea593,slab=0xc5b8a5
 const l=[],r=[]
 for(let i=0;i<pts.length;i++){
  let [x,z]=pts[i],[x0,z0]=pts[max(0,i-1)],[x1,z1]=pts[min(pts.length-1,i+1)]
  let len=hypot(x1-x0,z1-z0)
  l.push([x-(z1-z0)*1.691/len,z+(x1-x0)*1.691/len])
  r.push([x+(z1-z0)*1.691/len,z-(x1-x0)*1.691/len])
  B(x,z,creekLine-.16,1.437,2.355,.28-creekLine,0x8b8577,stone)
  B(x,z,-.072,2.54,2.614,.465,0x928774,stone)
 }
 for(let i=1;i<pts.length;i++){
  let [x,z]=pts[i-1],[u,v]=pts[i],d=hypot(x-u,z-v),a=atan2(z-v,u-x)
  at((x+u)/2,(z+v)/2,a,()=>{
   let h=.428+.004*i
   B(0,0,h-.307,d+1.73,3.537,.307,tint(slab,.99+(i%2)*.021),stone)
   for(let j=1;j<4;j++)B(d*(j/4-.5),0,h,.038,3.236,.011,0xa49686)
  })
  for(let rail of [l,r]){
   let [a,b]=rail[i-1],[c,d]=rail[i],an=atan2(b-d,c-a),len=hypot(c-a,b-d)
   B((a+c)/2,(b+d)/2,.39,len+.187,.274,.198,shaft,stone,0,an)
   B((a+c)/2,(b+d)/2,1.219,len+.184,.302,.213,trim,stone,0,an)
   for(let j=0;j<=ceil(len/1.863);j++){
    let p=j/ceil(len/1.863)
    if(j===0&&i!==1)continue
    B(lerp(a,c,p),lerp(b,d,p),.488,.289,.287,.779,shaft,stone,0,an)
   }
  }
 }
 for(let [x,z,a] of [[99.478,-24,-H],[118.295,-26.612,H]]){
  at(x,z,a,()=>steps(3.491,1.768,.369,3,trim))
 }
 // 近岸的石驳岸与方形栏柱，按观景方向留缺口。
 for(let [x,z0,z1] of [[101.066,-79.12,-26.771],[101.418,-21.41,7.65]]){
  let n=round((z1-z0)/3.23)
  B(x,(z0+z1)*.5,0,.615,z1-z0,.264,0xa39a89,stone)
  B(x,(z0+z1)*.5,.843,.294,z1-z0,.231,0xbeb8aa,stone)
  for(let j=0;j<=n;j++){
   let z=lerp(z0,z1,j/n)
   B(x,z,.194,.409,.421,.987,shaft,stone)
   B(x,z,1.131,.46,.475,.072,trim,6)
   if(!j||j===n){
    B(x,z,1.199,.392,.404,.258,trim,stone)
    B(x,z,1.445,.478,.482,.063,shaft,stone)
   }
  }
 }
 road(pts,3.451,-2,{deck:[.432,.436,.44,.444,.448,.452,.452],stairs:true})
 // 尊师轩东侧水畔步道：长椅、陶土花钵与柔和粉墙洗墙灯
 heritageBench(122.4,-47.0,-H)
 heritageBench(122.4,-55.0,-H)
 heritagePlanter(122.4,-44.8)
 heritagePlanter(122.4,-58.2)
 for(let uz of [-46.5,-50.0,-53.5])heritageUplight(116.8,uz)
}

// Keep the reflecting pool clear of the foot of the portico steps.
function lawGardenPlan(){
 rect(36.64,190.84,103.159,57.73,'#94b669',0,13.491)
 rect(73.217,200.741,38.68,67.332,'#c1b7a5',0,7.414)
 rect(53.141,166.576,75.01,17.489,'#a4c36c',0,2.171)
 rect(73.217,167.855,23.54,20.09,'#cebfaa',0,3.526)
 rect(4,174.872,32.472,30.847,'#c3b69d',0,4.376)
 rect(40.51,175.868,43.22,17.524,'#88a758',0,2.924)
 rect(3.641,159.657,15.932,5.148,'#c8baa5')
 const pool=[]
 for(let i=0;i<=26;i++){
  const a=.126+i*1.304/26,r=23.17+.355*sin(4*a)+.324*cos(a*7)
  pool.push([56.945-r*cos(a),181.21+r*sin(a)])
 }
 river(pool,3.467,true)
 track(pool,3.47,'#478b8f')
 track(pool,2.51,'#4a8889')
 track(pool,1.27,'#518d8e')
 // 步道绕过老树，院内结点铺拼石。靠近岸边的一圈卵石由水边几何补齐。
 const path=[[45,183.311],[45,188.898],[44.654,194.912],[45.594,198.277],[50.437,201.837],[56.643,200.921]]
 track(path,2.295,'#9a9685')
 track(path,2.08,'#b1ad94')
 rect(44.921,190.908,4.144,6.459,'#b4ad95',0,1.816)
 for(let j=0;j<12;j++){
  rect(44.902,188.12+j*.511,3.879,.065,'#929482')
  for(let i=0;i<4;i++)rect(43.24+i*.91+(j%2)*.436,188.376+.511*j,.054,.549,'#9c9e8b')
 }
 rect(37.912,195,7.411,2.144,'#9e9583')
 rect(18.914,194.882,30.15,3.094,'#c4b59b',0,.581)
 rect(41.88,195.006,8.384,2.251,'#c9b893',0,1.011)
 rect(4,189.691,3.632,13.772,'#d4c3a7',0,1.684)
}
function lawGardenPaths(){
 const stairs=(ps,deck,w=2.844)=>road(ps,w,0,{deck,stairs:true})
 hor(156,-70,96,5.2);ver(96,148,219,3.976)
 stairs([[4,156],[4,158.39],[4,162.551],[4,182.842],[4,186.79],[4,195]],[0,0,1.59,1.59,0,0])
 stairs([[73.217,156],[73.217,169.341],[73.217,174.127],[73.217,228.675],[73.217,233.631]],[0,0,1.59,1.59,0])
 ver(45,156,170.858,3.294)
 stairs([[45,170.858],[45,174.777],[45,179.59],[45,183.5]],[0,1.59,1.59,0])
 ver(45,183.5,195,2.562)
 stairs([[4,195],[20.962,195],[25.291,195],[32.956,195],[35.299,195],[40.38,195],[42,195],[45,195]],[0,0,1.59,1.59,.34,.34,0,0],2.793)
 road([[73.217,233.631],[80.62,233.631],[89.128,229.455],[96,219]],3.124)
}
// 正门两株与院子里的五株香樟。大枝在矮处分杈，向水面和台阶上方横伸。
// 枝梢下保留几簇较低的叶，廊下可以从树枝之间看到另一侧的圆门。
function lawOldCanopy(x,z,h,i){
 const saved=seed
 const g=crownRoot(x,z,h*.459,.237,true)
 seed=g.key
 const bark=0x504339,stem=0x47362c
 const gate=i===4||i===5
 const dir=gate?(x<4?.456:PI-.392):1.716+.592*(i%3)
 const v=(x,z,y)=>[x,z,y]
 function twig(a,b,w,c){overheadBar(...a,...b,w,c)}
 function sprig([u,t,y],r,q,edge){
  const idx=boxes.length
  let val=.179+vary(-.053,.06),a=cos(q)*r,b=sin(q)*r
  const c=tint(0xbdd6bb,vary(.924,1.063))
  B(u,t,y-.25*r,r,.937*r,.521*r,c,65,val)
  B(u-.041*a,t-.029*b,y+.258*r,.783*r,.701*r,.269*r,0xdef2c8,65,val+.033)
  B(u+a*.296,t+b*.313,y-.131*r,.736*r,.682*r,.436*r,0xd6f2c8,65,val-.019)
  if(!edge){
   B(u-.444*b,t+.461*a,y+.057*r,.442*r,.521*r,.324*r,0xcddabf,65,val+.038)
   B(u+.399*b,t-.38*a,y-.217*r,.464*r,.517*r,.292*r,c,65,val+.013)
  }
  crownTips(g,idx,[u,t,y],edge)
 }
 const phi=dir+(i%2?-.411:.448)
 const r=h*.0676,y0=1.528
 const X=x+cos(phi)*.579,Z=z+sin(phi)*.579
 const p=v(x,z,.224),q=v(x+.151*cos(phi),z+.151*sin(phi),y0),join=v(X,Z,3.461+vary(-.196,.37))
 B(x,z,.043,r*1.26,r*1.197,.359,0xd9d5c5)
 B(x,z,.373,r,r*.97,1.113,0xddd9c7)
 B(q[0],q[1],1.321,r*.914,r*.919,.327,0xe6dfc8)
 B(q[0],q[1],1.62,r*.799,r*.841,1.483,bark)
 twig(q,join,r*.894,bark)
 for(let j=0;j<5;j++){
  const a=j*TAU/5+.19
  twig(p,v(x+cos(a)*r*.946,z+sin(a)*r*.933,.09),.299,0xb9b5a6)
 }
 const arms=gate?6:5
 for(let j=0;j<arms;j++){
  const t=dir+j*TAU/arms+vary(-.149,.113),cs=cos(t),sn=sin(t)
  const reach=h*(j===0?(gate?.577:.59):vary(.321,.539))
  function pt(u,v,k){
   return [X+cs*u*reach-sn*v*reach,Z+sn*u*reach+cs*v*reach,k]
  }
  const a=pt(.173,vary(-.125,.126),4.827+.462*(j%3))
  const apex=h*(!j?(gate?.831:.618):.694+.166*(j%3)/2)
  const b=pt(.567,vary(-.106,.113),max(apex*.726,6.427))
  const end=pt(1,0,apex)
  twig(join,a,.461+.203*(j===0),stem)
  twig(a,b,.404,bark)
  twig(b,end,.296,stem)
  for(let s of duo){
   const side=pt(.743,s*vary(.21,.342),apex+vary(-.757,1.636))
   const bud=pt(.824,s*.576,side[2]+.791)
   twig(b,side,.185,bark)
   twig(side,bud,.093,bark)
   sprig(bud,h*.127,t+s*1.042,true)
   sprig(side,h*.191,t+s*.471,false)
   const tip=pt(1.139,s*.172,apex+vary(.2,1.217))
   twig(end,tip,.104,bark)
   sprig(tip,h*.154,t+s*.314,true)
  }
  sprig(end,h*.221,t,false)
  sprig(b,h*.183,t,true)
  const a1=pt(.244,-.153,apex+.978),a2=pt(.322,.096,h*.895)
  twig(a,a1,.254,bark);twig(a1,a2,.185,bark)
  sprig(a1,h*.251,t,false);sprig(a2,h*.23,t,false)
 }
 sprig([X,Z,h*.938],h*.298,phi,false)
 soft(x,z,2.628,2.61,0,1.133)
 seed=saved
}

function lawCamphors(){
 const trees=[
  [-16.231,164.611,13.431],[-17.244,176.784,12.811],[-11.772,181.46,12.623],[-10.856,149.068,13.864],[-4.467,154.264,15.474],[12.6,154.186,16.113],[20.459,150.629,13.721],
  [39.193,187.243,14.622],[52.773,190.616,12.742],[47.872,191.364,8.656],[47.611,198.454,13.448],
  [53.133,198.952,9.736],[41.721,191.825,15.422],[49.671,185.974,13.49],
  [31.169,167.911,12.341],[19.085,188.177,12.449],[8.404,189.562,12.683],
  [61.559,165.874,13.55],[85.81,162.467,12.414],[57.014,158.904,11.152],
  [1.88,199.89,13.82],[2.214,207.611,11.552],[11.794,210.457,13.806],[21.587,215.154,12.611],[-4.442,208.221,11.214],[6.495,201.481,12.906],[15.215,198.94,11.364],
  [28.46,207.33,11.632],[36.565,214.598,13.016],[49.741,220.704,11.327]
 ]
 for(let [i,[x,z,h]] of trees.entries()){
  if([4,5,7,8,10,12,13].includes(i))lawOldCanopy(x,z,h,i)
  else if(i===9||i===11){
   // 树下两丛阔叶灌木给门前和水边留出通道。
   for(let j=0;j<7;j++){
    let t=j*2.427
    B(x+.686*cos(t),z+.735*sin(t),.041,1.213,1.143,.537+(j%3)*.253,0x577d50,pine)
   }
  }else at(x,z,i*2.104,()=>lawCamphor(h,i))
  soft(x,z,8.3,7.83,.41)
  busy.push([x,z,3.757]);if(i!==9&&i!==11)treeCount++
 }
 for(let x of [55.94,59.141,62.55,65.13,81.36,84.67,87.412])bush(x,168.524,2.623,0x517435)
 for(let s of duo){
  for(let j=0;j<4;j++)bush(4+s*(8.783+j*2.655),160.743,2.215,0x56743f)
  for(let j=0;j<6;j++)bush(73.217+s*(5.117+1.547*j),230.718-.257*j*j,2.797,0x4c7436)
 }
}

function wenxingEastScreen(){
 // 面向球场的灰瓦墙。木窗是透空的，站到外面能从格心看见院子。
 const stoneC=0x746e61, plaster=0xf2efdc, trim=0xd9d0bc, clay=0x494848
 const a=-14.039,b=31.814,x=17.817
 const bays=9,step=(b-a)/bays
 at(x,(a+b)*.5,H,()=>{
  const length=b-a
  B(0,0,.007,length,.482,.574,0x666863,stone)
  B(0,0,.562,length,.526,.095,0x716f67,cornice)
  B(0,0,.642,length,.448,.741,plaster,34)
  B(0,0,2.299,length,.452,.738,plaster,34)
  for(let j=0;j<bays;j++){
   const u=(j+.5-bays*.5)*step
   for(let s of duo){
    B(u+s*(step+.912)*.25,0,1.382,(step-.91)*.5,.448,.919,plaster,34)
    B(u+s*.444,0,1.349,.058,.494,.993,trim)
    B(u,0,1.84+s*.45-.027,.977,.501,.061,trim)
   }
   B(u,0,1.402,.798,.238,.78,0x595e50,35,.04)
   at(u,0,0,()=>{
    for(let t of duo){
     B(.358*t,.016,1.443,.067,.174,.796,stoneC)
     B(0,.017,1.831+.345*t,.717,.171,.059,stoneC)
     B(.087*t,.034,1.769,.047,.197,.171,stoneC)
     B(0,.034,1.823+t*.082,.218,.201,.049,stoneC)
     for(let s of duo){
      overheadBar(t*.352,.045,1.843,0,.045,1.843+s*.348,.054,stoneC)
      B(t*.27,.044,1.828+s*.222,.049,.208,.099,stoneC)
      B(t*.248,.045,1.825+s*.271,.098,.209,.044,stoneC)
     }
    }
   })
  }
  B(0,0,3.026,length,.508,.143,0xcdbeac,stone)
  B(0,0,3.164,length,.62,.114,clay,cornice)
  B(0,0,3.277,length,.854,.135,0x292a2b,pantile)
  B(0,0,3.406,length,.718,.213,clay,pantile)
  B(0,0,3.612,length,.418,.174,0x393b38,pantile)
  B(0,0,3.778,length,.218,.112,0x5a5752,pantile)
  // 远看是瓦带，走到跟前能分辨一上一下的瓦当。
  for(let i=0;i<118;i++){
   let u=(i-58.5)*length/118
   B(u,.375,3.285,.192,.143,.127,i%4?0x47484b:0x414449,6)
   B(u,.302,3.502,.181,.193,.132,0x535551,6)
  }
 })
}

function wenxingLamps(x,z,variant){
 at(x,z,0,()=>{
  const c=0x315b4d,stem=0x477b6b
  const top=6.653+.135*variant
  B(0,0,0,.313,.294,.399,0x686960,stone)
  B(0,0,.364,.156,.155,top-.355,stem,6)
  B(.037,0,top-.139,.182,2.011,.113,c,6)
  B(.013,.094,1.12,.174,.071,.436,0x698375)
  for(let i=-1;i<2;i++){
   const v=i*.671
   B(0,v,top,.352,.573,.421,0x34443e)
   B(.19,v,top+.034,.069,.494,.33,0x1d3530)
   B(.248,v,top+.069,.054,.388,.235,0xe0d5a4,bulb,.71)
   B(.172,v,top+.386,.328,.556,.054,c)
  }
 })
 lamps.push([x+.313,7.825,z])
}

function wenxingWalk(){
 const oldSeed=seed
 // 树干和两组三联灯在漏窗外。球场西沿只有两端留有短网。
 rect(-24.077,-404.362,7.441,43.817,'#b7ac91',0,.89)
 rect(-26.687,-405.12,2.298,44.318,'#768e4a')
 rect(-23.292,-404.677,3.846,44.269,'#bdb7a5')
 for(let j=0;j<7;j++){
  const z=[-423.112,-418.474,-413.329,-406.529,-400.792,-395.137,-389.854][j],x=-26.614+.222*cos(j*2.74)
  let h=[11.043,8.21,7.752,9.581,12.014,11.56,12.367][j]
  at(x,z,0,()=>{
   B(0,0,.014,1.741,1.72,.112,0x6b6f4d)
   wenxingCamphor(j,h,[0x598339,0x739c34,0x598236,0x669234,0x477331,0x517336,0x385a29][j],[3.38,3.144,3.078,3.426,3.782,3.366,3.595][j],[.423,-.388,.321,-.27,-.536,.454,-.734][j])
   soft(0,0,h*.66,h*.62,0,.95)
  })
  treeCount++;busy.push([x,z,2.177])
 }
 for(let [x,z,h,v] of [[-25.674,-385.944,17.177,.12],[-34.131,-383.933,16.292,.156],[-36.751,-380.74,18.142,.246],[-40.327,-381.033,16.638,.189],[-20.318,-425.888,14.824,.14]]){
  cedarApproach(x,z,h,v)
  busy.push([x,z,1.857]);treeCount++
 }
 for(let z of [-411.667,-397.655])wenxingLamps(-21.275,z,z<-400?1:0)
 // 文星东路两旁有一排梧桐，路东还有一条窄草带和停放自行车的空地。
 rect(30.173,-404,10.257,36.421,'#9ab361',0,1.84)
 rect(40.817,-403.511,6.594,36.315,'#c7bda3',0,.96)
 for(let j=0;j<7;j++){
  const z=-434.793+j*8.228
  shiziPlane(15.361+.174*sin(j),z,10.183+1.672*cos(2.132*j),.29+.032*j,j*.417)
  tree(26.06-.251*sin(j),z+.732,10.46+1.886*cos(4.982*j),.264+.063*j,{lime:1.143})
 }
 for(let s of duo){
  hedge(32.379,-414.421+s*8.392,32.375,-407.482+s*8.392,1.113,.762,0x538848)
  for(let j=0;j<6;j++){
   let z=-404.196+s*(6.57+1.083*j)
   parkedCycle(39.127+.341*cos(1.56*j),z,H+.093*sin(j),[0x4b6e71,0x3c4c51,0xad6d32,0x7d5242,0x496076,0x435456][j],j===4)
  }
 }
 seed=oldSeed
}

// The trunks in front of the lattice windows are slim, and fork just above the wall.
// The white gable should remain visible between the last two crowns.
function wenxingCamphor(j,h,c,r,lean){
 const bark=0x543d2c, limb=0x513826
 function stem(x,z,y,u,v,b,w,col){overheadBar(x,z,y,u,v,b,w,col)}
 const turn=.89*j,hi=3.343+.385*sin(turn*2.63)
 B(0,0,.012,.514,.511,.25,0x68594a)
 B(.017,0,.226,.397,.42,.841,0xdbd7ca)
 stem(.018,0,.996,.075,lean*.35,2.419,.382,bark)
 stem(.075,lean*.35,2.361,.113,lean,hi,.344,limb)
 const color=[.899,1.026,.943,.956,1.068,1.151]
 function tuft(x,z,y,s,a,f){
  let vx=s*cos(a),vz=s*sin(a),q=sin(y*19.711+x*8.77-z*11.1)
  B(x,z,y-s*.6,s*1.481,s*1.32,s*1.011,tint(c,f*.914),64,0,a)
  B(x+vx*.052,z+vz*.097,y+s*.12,s*1.262,s*1.183,s*.621,tint(c,f*1.054),64,0,a-.41)
  B(x+vx*.692,z+vz*.676,y-s*.461,s*.785,s*.84,s*.663,tint(c,f*.967),64,0,a*.74)
  B(x-vz*.663,z+vx*.661,y-s*.388,s*.73,s*.668,s*.592,tint(c,f),64,0,a+.226)
  B(x+vz*.527,z-vx*.726,y-s*.197,s*.679,s*.672,s*.634,tint(c,f*1.033),64,0,a+.913)
  B(x+vx*.162,z+vz*.17,y+s*.695,s*.847,s*.737,s*(.286+.039*q),tint(c,f*1.128),64,0,a+.17)
  B(x+vx*.906,z+vz*.931,y-s*.438,s*.451,s*.421,s*.405,tint(c,f*.882),64,0,a+.275)
 }
 for(let i=0;i<6;i++){
  const a=turn+.067*sin(1.6*j)+i*2.397,reach=i<3?.714:i<5?.505:.139
  const x=r*reach*cos(a),z=lean+r*reach*sin(a),y=hi+(h-hi)*([.36,.407,.478,.613,.65,.816][i]+.041*sin(i*13.41+j))
  const mx=x*.544,mz=lean+(z-lean)*.441,my=hi+(y-hi)*.516
  stem(.108,lean,hi-.206,mx,mz,my,i===5?.207:.173,bark)
  stem(mx,mz,my,x,z,y,.115,limb)
  const u=x+.951*cos(a+1.505),v=z+.832*sin(a+1.505)
  stem(mx,mz,my,u,v,y-.069,.109,bark)
  tuft(x,z,y,min(1.833,r*(.411+.087*sin(a*1.799))),a,color[i])
  if(i<5)tuft(u,v,y+.617*r*.29,r*.31,a+1.505,color[i]*1.026)
 }
}

// The photographed gates open to the inside. The bars in the fanlight stay put.
function eastWuGrille(w,spring,h,central){
 const goldPaint=0xcaa048,rim=0xdfbf72,under=0x896332,iron=0x62513a
 const rods=central?22:11,gap=(w-.084)/rods,full=central?.808:.038
 function scroll(x,y,g,rise,c){
  const d=g*.5,m=rise*.5,bar=.018
  // The four little turns around the lozenge are separate from the front rail.
  for(let t of duo){
   for(let s of duo){
    let u=x+d*s*.96,v=y+t*m*.777
    overheadBar(x,0,y,u,0,v,bar,c)
    overheadBar(u,0,v,x+s*d*.69,0,y+t*m*.933,.019,c)
    overheadBar(x+s*d*.69,0,y+t*m*.933,x+s*d*.38,0,y+t*m*.839,.018,c)
    B(x+s*d*.386,0,y+t*m*.761-.017,.024,.03,.055,c)
   }
  }
 }
 B(0,0,spring-.044,w,.109,.085,under)
 B(0,.059,spring-.028,w,.024,.055,rim)
 if(central){
  B(0,-.003,spring+full-.028,w-.228,.071,.054,goldPaint)
  for(let i=0;i<rods;i++)scroll((i+.5-rods*.5)*gap,spring+full*.5,gap,full,goldPaint)
 }
 for(let i=0;i<=rods;i++){
  let u=(i-rods*.5)*gap,top=h*sqrt(max(.006,1-(u*2/w)**2))
  B(u,.017,spring,.023,.042,top+.018,goldPaint)
  if(central)B(u,.035,spring+.338,.046,.052,.063,under)
 }
 const diag=central?2.382:1.197,height=spring-(central?.41:.175)
 for(let a of duo){
  const pivot=a*(w*.5-.072)
  // Three iron hinge straps pass into the stone reveal.
  for(let y of [.324,height*.574,height-.205]){
   B(pivot,-.056,y,.183,.193,.092,iron)
   B(pivot,-.101,y-.051,.096,.114,.196,under)
   B(pivot,-.105,y+.143,.102,.124,.038,goldPaint)
  }
  const firstBar=boxes.length
  at(pivot,-.118,H,()=>{
   const count=central?11:5,step=(diag-.132)/count,low=central?.331:.246
   for(let x of [0,diag])B(x,0,.068,.078,.098,height-.078,under)
   for(let y of [.106,low-.056,height*.387,height-.648,height-.399,height-.052]){
    B(diag*.5,0,y,diag+.024,.083,.049,goldPaint)
    if(y<.2||y>height-.2)B(diag*.5,.036,y+.046,diag+.057,.026,.027,rim)
   }
   if(central){
    B(diag*.5,.003,low+.842,diag,.088,.05,under)
    for(let i=0;i<count;i++)scroll(.066+step*(i+.5),low+.416,step,.842,goldPaint)
   }
   for(let i=0;i<=count;i++){
    let u=i*step+.066
    B(u,.01,.156,.025,.043,height-.039,goldPaint)
    // Each spear sits below the fixed rail when the leaves are folded closed.
    B(u,.01,height+.015,.065,.068,.041,under)
    if(central){
     B(u,.012,height+.057,.077,.048,.059,goldPaint)
     B(u,.012,height+.116,.052,.05,.05,rim)
     B(u,.012,height+.166,.02,.023,.041,goldPaint)
    }
   }
   let lockH=height*.394
   B(diag-.111,.006,lockH-.201,.227,.169,.422,under)
   B(diag-.135,.017,lockH-.149,.283,.185,.281,goldPaint)
   for(let s of duo){
    let z=s*.136
    B(diag-.129,z,lockH+.067,.056,.087,.065,iron)
    B(diag-.129,z+s*.051,lockH-.076,.036,.041,.179,under)
    B(diag-.129,z+s*.043,lockH-.116,.058,.058,.062,iron)
   }
  })
  if(central){
   // Store the leaf relative to the hinge. Only the location of the open
   // leaf matters for collision, since it is fully open before arrival.
   const [x,z]=dot(pivot,-.118),bars=boxes.splice(firstBar)
   for(let i=0;i<bars.length;i+=11){bars[i]-=x;bars[i+1]-=z}
   ;(current.wuGates??=[]).push({x,z,bars,len:diag,n:part,side:a})
  }
 }
}

function sunEntryDoors(){
 // 精正楼（原孙堂）门廊后墙正中入口：尖拱拼石门套、对开红木门与上方木格双联窗
 // +z 朝向草坪，背贴 z=0 实心砖墙；横向限 x±2.404，外凸 z<.501，不调用 cover
 const stoneLight=0xded9ce,stoneMid=0xd0cac0,stoneWarm=0xc6bfb2,stoneDark=0xb6afa3
 const brickDark=0x5d332a,brickMid=0x7c3e32,brickWarm=0x8d4738
 const woodDeep=0x3a231c,woodMid=0x4a2d24,woodTrim=0x58372c
 const doorCore=0x57191b,doorPanel=0x712224,doorFrame=0x7f292a,doorTrim=0x4d1b1a
 const metalDark=0x37302b,metalGrip=0x4a413a
 const box=(x,z0,z1,y0,y1,w,c,k=0,v=0)=>B(x,(z0+z1)*.5,y0,w,z1-z0,y1-y0,c,k,v)

 // 尖拱圆心（右半弧），使外眉线在 y=3.545 处起券于 x=2.31，顶点精确收敛于 y=5.42
 const xc=-2.00,yc=.5955
 const archX=(r,y)=>{
  let dy=y-yc,v=r*r-dy*dy
  return v>0?max(0,sqrt(v)+xc):0
 }

 // 1. 门洞门槛、石柱础与红砖浅石交替门边（y=.105..3.545）
 box(0,.225,.415,.105,.142,3.61,stoneDark,stone)
 for(let s of duo){
  // 石基座与退台线脚（x=±1.85..±2.38）
  box(s*2.115,0,.455,.105,.60,.53,stoneMid,stone)
  box(s*2.105,0,.425,.60,.70,.50,stoneLight,stone)
  // 浅石雕块与暗砖带交替镶边（退进错层，避免共面）
  const courses=[
   [.70,1.03,0],[1.03,1.39,1],[1.39,1.73,0],[1.73,2.09,1],
   [2.09,2.43,0],[2.43,2.79,1],[2.79,3.12,0]
  ]
  for(let [y0,y1,isStone] of courses){
   if(isStone)box(s*2.105,0,.402,y0,y1,.51,stoneLight,stone)
   else box(s*2.08,0,.348,y0,y1,.44,brickDark,fired)
  }
  // 起券柱头与挑檐线脚
  box(s*2.10,0,.415,3.12,3.43,.54,stoneMid,stone)
  box(s*2.09,0,.468,3.43,3.545,.62,stoneLight,stone)
  // 内凹浅石门框线脚（x=±1.805..±1.865）
  box(s*1.835,0,.285,.105,3.43,.06,stoneWarm,stone)
 }

 // 2. 实木门套、对开红木扇、三层嵌框门板与低调门把手（y=.105..3.545，总宽约3.48）
 for(let s of duo)box(s*1.77,0,.225,.105,3.545,.07,doorTrim)
 box(0,0,.212,.105,3.745,.072,doorTrim)
 // 门扇顶部微弧额板（直边主体止于 3.545，上接弧形门头）
 const crownSteps=[[3.545,3.60,3.42,doorFrame],[3.60,3.655,2.96,doorPanel],[3.655,3.705,2.26,doorFrame],[3.705,3.745,1.32,doorPanel]]
 for(let i=0;i<crownSteps.length;i++){
  let [y0,y1,w,c]=crownSteps[i]
  box(0,0,.172+(i%2)*.008,y0,y1,w,c)
 }
 for(let s of duo){
  // 单扇门心底板（x=±.015..±1.735，双扇合宽 3.47）
  box(s*.875,0,.110,.105,3.545,1.72,doorCore)
  // 三道竖向门挺（外挺、内挺、中挺）
  box(s*1.635,.105,.180,.105,3.545,.20,doorFrame)
  box(s*.115,.105,.180,.105,3.545,.20,doorFrame)
  box(s*.875,.105,.176,.445,3.385,.15,doorFrame)
  // 四道横向门冒头（镶嵌于外内门挺之间）
  for(let [y0,y1] of [[.105,.445],[1.32,1.56],[2.86,3.04],[3.385,3.545]]){
   box(s*.875,.105,.188,y0,y1,1.32,doorFrame)
  }
  // 左右两列×三层凸起嵌框门心板
  for(let cx of [.505,1.245]){
   for(let [y0,y1] of [[.50,1.265],[1.615,2.805],[3.08,3.345]]){
    box(s*cx,.105,.148,y0,y1,.47,doorPanel)
   }
  }
  // 低调金属护脚条与暗铜门把手
  box(s*.875,.180,.198,.115,.295,1.52,metalDark)
  box(s*.145,.180,.202,1.22,1.64,.065,metalDark)
  box(s*.145,.202,.244,1.28,1.31,.030,metalDark)
  box(s*.145,.202,.244,1.55,1.58,.030,metalDark)
  box(s*.145,.244,.268,1.27,1.59,.028,metalGrip)
 }

 // 3. 挑起的灰白拼石尖拱门楣与内凹拱心石壁（最高顶点精确至 y=5.420）
 // 门顶微弧石券边（分隔红木门头与尖拱拱心）
 const subRim=[[1.54,1.79,3.545,3.63],[1.16,1.58,3.63,3.71],[.66,1.22,3.71,3.78]]
 for(let i=0;i<subRim.length;i++){
  let [x0,x1,y0,y1]=subRim[i]
  for(let s of duo)box(s*(x0+x1)*.5,0,.268+(i%2)*.010,y0,y1,x1-x0,i%2?stoneMid:stoneDark,stone)
 }
 box(0,0,.286,3.745,3.845,1.44,stoneMid,stone)

 // 拱心浅灰石壁填心（阶梯拟合尖拱内腔）
 const tympN=8,tympY0=3.74,tympY1=4.90
 for(let i=0;i<tympN;i++){
  let y0=tympY0+(tympY1-tympY0)*i/tympN
  let y1=tympY0+(tympY1-tympY0)*(i+1)/tympN
  let w=max(.36,archX(4.80,(y0+y1)*.5)*2+.08)
  box(0,0,.132+(i%2)*.004,y0,y1,w,i%2?stoneWarm:stoneMid,stone)
 }
 // 拱心内凹盲券浅浮雕框
 const blindN=5,bY0=3.84,bY1=4.68
 for(let i=0;i<blindN;i++){
  let y0=bY0+(bY1-bY0)*i/blindN,y1=bY0+(bY1-bY0)*(i+1)/blindN
  let xOut=archX(4.62,y0),xIn=max(.10,archX(4.62,y1)-.12)
  for(let s of duo)box(s*(xIn+xOut)*.5,.130,.174+(i%2)*.008,y0,y1,max(.12,xOut-xIn),stoneLight,stone)
 }
 box(0,.130,.186,4.66,4.78,.32,stoneLight,stone)

 // 内层退台石拱线脚（R=4.86）
 const inN=7,inY0=3.545,inY1=4.84
 for(let i=0;i<inN;i++){
  let y0=inY0+(inY1-inY0)*i/inN,y1=inY0+(inY1-inY0)*(i+1)/inN
  let xOut=archX(4.86,y0),xIn=max(.12,archX(4.86,y1)-.13)
  for(let s of duo)box(s*(xIn+xOut)*.5,0,.248+(i%2)*.010,y0,y1,max(.13,xOut-xIn),i%2?stoneWarm:stoneDark,stone)
 }
 box(0,0,.266,4.81,4.96,.34,stoneDark,stone)

 // 灰白拼石尖拱主券（R=5.11，交错色阶与微差进深表现切石拼砌）
 const mainCols=[stoneLight,stoneMid,0xe5e0d6,stoneWarm]
 const mainN=10,mY0=3.545,mY1=5.22
 for(let i=0;i<mainN;i++){
  let y0=mY0+(mY1-mY0)*i/mainN,y1=mY0+(mY1-mY0)*(i+1)/mainN
  let xOut=archX(5.11,y0),xIn=max(.14,archX(5.11,y1)-.32)
  let zFront=.376+(i%2)*.016,col=mainCols[i%4]
  for(let s of duo)box(s*(xIn+xOut)*.5,0,zFront,y0,y1,max(.20,xOut-xIn),col,stone)
 }
 // 主券拱心石
 box(0,0,.418,4.92,5.34,.36,stoneLight,stone)

 // 外挑石质尖拱眉线与两端水平收头（顶点精确至 y=5.420）
 for(let s of duo)box(s*2.24,0,.478,3.545,3.66,.28,stoneLight,stone)
 const hoodN=10,hY0=3.58,hY1=5.28
 for(let i=0;i<hoodN;i++){
  let y0=hY0+(hY1-hY0)*i/hoodN,y1=hY0+(hY1-hY0)*(i+1)/hoodN
  let xOut=archX(5.2226,y0),xIn=max(.14,archX(5.2226,y1)-.14)
  let zFront=.456+(i%2)*.012,col=i%2?stoneMid:stoneLight
  for(let s of duo)box(s*(xIn+xOut)*.5,0,zFront,y0,y1,max(.14,xOut-xIn),col,stone)
 }
 box(0,0,.476,5.24,5.35,.58,stoneLight,stone)
 box(0,0,.486,5.35,5.42,.26,0xe7e2d8,stone)

 // 4. 上方木质小方格双联窗（y=6.38..9.74，窗总宽 3.57，窗套砖券窗台外宽 4.28）
 // 窗台石板、托座与内侧深棕木窗台板（底部精确落在 y=6.38）
 box(0,0,.330,6.38,6.46,4.06,stoneDark,stone)
 box(0,0,.448,6.46,6.60,4.28,stoneMid,stone)
 box(0,0,.285,6.60,6.64,3.57,woodDeep)
 for(let s of duo)box(s*1.90,0,.385,6.38,6.46,.22,stoneLight,stone)

 // 窗洞两侧红砖浅石镶边（x=±1.785..±2.14，总外宽 4.28）
 for(let s of duo){
  box(s*1.825,0,.275,6.60,9.26,.08,woodDeep)
  const wCourses=[[6.60,7.04,1],[7.04,7.48,0],[7.48,7.92,1],[7.92,8.36,0],[8.36,8.80,1],[8.80,9.26,0]]
  for(let [y0,y1,isBrick] of wCourses){
   if(isBrick)box(s*1.98,0,.335,y0,y1,.29,brickMid,fired)
   else box(s*1.985,0,.368,y0,y1,.31,stoneMid,stone)
  }
 }

 // 顶部微弧红砖券与拱心石（外宽 4.28，顶高精确至 y=9.74）
 box(0,0,.145,9.26,9.52,3.60,brickDark,fired)
 box(0,0,.285,9.24,9.31,3.57,woodDeep)
 const archTop=[
  [1.74,2.14,9.26,9.58,stoneMid,stone,.382],
  [1.26,1.74,9.30,9.63,brickWarm,fired,.360],
  [.78,1.26,9.34,9.67,brickDark,fired,.376],
  [.26,.78,9.37,9.70,brickWarm,fired,.360]
 ]
 for(let [x0,x1,y0,y1,col,k,zf] of archTop){
  for(let s of duo)box(s*(x0+x1)*.5,0,zf,y0,y1,x1-x0,col,k)
 }
 box(0,0,.415,9.35,9.74,.52,stoneLight,stone)

 // 深暗棕木窗外框、中挺与上亮窗横挺（窗总宽 3.57，x=±1.785）
 for(let s of duo)box(s*1.725,0,.228,6.64,9.26,.12,woodDeep)
 box(0,0,.236,6.64,6.74,3.33,woodDeep)
 box(0,0,.236,9.16,9.26,3.33,woodDeep)
 box(0,0,.268,6.64,9.26,.18,woodDeep)
 box(0,.268,.295,6.72,9.18,.055,woodMid)
 box(0,0,.255,8.42,8.55,3.33,woodDeep)
 box(0,.14,.278,8.55,8.59,3.33,woodMid)

 // 左右双联窗扇木格与 66 号细分木格玻璃（不同 v 值表现自然窗帘深浅）
 const curtainLow=[[-.24,-.36],[-.28,-.34]]
 const curtainTop=[[-.20,-.26],[-.22,-.30]]
 for(let bi=0;bi<2;bi++){
  let s=duo[bi],cx=s*.8775
  // 下部双开木格窗扇外框与中间竖挺
  box(cx-.7575,.09,.178,6.74,8.42,.06,woodMid)
  box(cx+.7575,.09,.178,6.74,8.42,.06,woodMid)
  box(cx,.09,.184,6.74,8.42,.07,woodMid)
  box(cx,.09,.164,6.74,6.805,1.455,woodMid)
  box(cx,.09,.164,8.355,8.42,1.455,woodMid)
  // 下扇横向细木格条
  box(cx,.09,.148,7.28,7.32,1.455,woodTrim)
  box(cx,.09,.148,7.83,7.87,1.455,woodTrim)
  // 下扇两片木格窗玻璃
  for(let pi=0;pi<2;pi++){
   let px=cx+duo[pi]*.3815
   box(px,0,.090,6.78,8.38,.71,0x74534b,66,curtainLow[bi][pi])
  }
  // 上部亮窗中竖挺与上下木框
  box(cx,.09,.182,8.59,9.16,.065,woodMid)
  box(cx,.09,.164,8.59,8.645,1.575,woodMid)
  box(cx,.09,.164,9.105,9.16,1.575,woodMid)
  // 上亮窗两片木格玻璃
  for(let pi=0;pi<2;pi++){
   let px=cx+duo[pi]*.394
   box(px,0,.090,8.63,9.12,.77,0x74534b,66,curtainTop[bi][pi])
  }
 }
}

// 精正楼门楼上方双联窗之间的浅黄石板凹雕长条（并排2块，宽3.502，高1.77，背贴z=0，前凸至z=0.286）
function sunStonePanels(){
 const sillCol=0xeee3c8,frameCol=0xe4d7b7,ribCol=0xe0d3b2
 const bevelCol=0xd6c7a3,backCol=0xcbbb98,cellCol=0xbdae8b,grooveCol=0xa99977
 const gapBack=0x6b4534,gapShade=0x583728,gapBrick=0x7e523e
 const pw=1.67
 // 局部辅助：按前后范围 [z0, z1] 落盒，避免共面穿插
 const box=(x,z0,z1,y,w,h,c,k=0)=>B(x,(z0+z1)*.5,y,w,z1-z0,h,c,k)

 // 1. 两块石板正中的窄棕砖墙间隙（宽0.162，x=-0.081..0.081）
 box(0,0,.072,0,.162,1.77,gapBack,fired)
 for(let s of duo)box(s*.065,.072,.094,0,.032,1.77,gapShade,0)
 for(let cy of [.36,.90,1.44])box(0,.072,.104,cy,.098,.048,gapBrick,fired)

 // 2. 左右并排两块浅黄凹雕石板（x=-1.751..-0.081 与 0.081..1.751）
 for(let s of duo){
  const cx=s*.916

  // 石板整体背底（贴z=0砖墙）
  box(cx,0,.116,0,pw,1.77,backCol,stone)

  // 上方出挑窗台线与两道水平小分隔线（顶y=1.77，最前z=0.286）
  box(cx,.116,.286,1.656,pw,.114,sillCol,cornice)
  box(cx,.116,.148,1.608,pw-.036,.048,grooveCol,0)
  box(cx,.116,.218,1.536,pw,.072,ribCol,stone)
  box(cx,.116,.154,1.498,pw-.036,.038,grooveCol,0)

  // 下缘石台、外框立边与退台内倒角边框
  box(cx,.116,.244,0,pw,.138,frameCol,stone)
  for(let side of duo)box(cx+side*.7675,.116,.236,.138,.135,1.36,frameCol,stone)
  box(cx,.116,.190,.138,1.4,.042,bevelCol,0)
  box(cx,.116,.190,1.456,1.4,.042,bevelCol,0)
  for(let side of duo)box(cx+side*.677,.116,.190,.180,.046,1.276,bevelCol,0)

  // 两条主竖向浮雕分隔肋，将凹槽划分为三格
  for(let side of duo){
   box(cx+side*.229,.116,.200,.180,.066,1.276,ribCol,stone)
   box(cx+side*.229,.200,.226,.228,.028,1.18,sillCol,0)
  }

  // 三格低对比度几何刻纹与竖向浮雕条（不写文字）
  for(let i=-1;i<=1;i++){
   const bx=cx+i*.458
   box(bx,.116,.130,.218,.344,1.2,cellCol,0)
   for(let side of duo)box(bx+side*.114,.130,.174,1.322,.116,.096,bevelCol,0)
   box(bx,.130,.172,.218,.344,.076,bevelCol,0)
   box(bx,.130,.174,.332,.068,.41,ribCol,0)
   box(bx,.130,.174,.848,.068,.41,ribCol,0)
   box(bx,.130,.188,.742,.124,.106,frameCol,0)
   for(let side of duo)box(bx+side*.118,.130,.162,.388,.036,.814,bevelCol,0)
  }
 }
}

// 精正楼前老香樟单树：向上圆拱浓密分层冠、斜开叉主干、老根隆起与暗调短白涂层
function sunCamphor(scale = 1, variant = 0) {
 const s = scale > 0 ? scale : 1
 const vi = ((Math.round(variant) % 10) + 10) % 10
 const seed0 = (Math.imul(vi + 1, 0x9e3779b1) ^ 0x517cc1b7) >>> 0
 const PI2 = Math.PI * 2

 // 确定性哈希，按 variant 生成不同姿态与枝叶错落，不依赖全局随机
 function rnd(n) {
  let x = (seed0 ^ Math.imul((n + 1) | 0, 0x85ebca6b)) >>> 0
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296
 }
 function rng(n, a, b) { return a + (b - a) * rnd(n) }
 function clp(v, a, b) { return v < a ? a : v > b ? b : v }

 // 树干树皮、暗调短白涂与叶簇季节乘色表（严格在 0xc5ccbc..0xe7ebd1）
 const barkDeep = 0x43362d, barkMain = 0x4f4035, barkWarm = 0x5b4a3d, barkTwig = 0x544538
 const limeSoil = 0x7e7a70, limeDark = 0x9d998e, limeMain = 0xaaa69b, limeEdge = 0x8f8b80
 const leafCols = [0xc5ccbc, 0xc9d0bf, 0xcfd5c2, 0xd4dac6, 0xdadfc9, 0xe0e5cd, 0xe7ebd1]

 const baseSeason = rng(1, 0.22, 0.36)
 const mirror = vi % 2 === 0 ? 1 : -1

 // 缩放后的木质块与斜枝输出
 function woodBox(x, z, y, w, d, h, col, yaw = 0) {
  B(x * s, z * s, y * s, w * s, d * s, h * s, col, 0, 0, yaw)
 }
 function branch(x1, z1, y1, x2, z2, y2, g, col) {
  overheadBar(x1 * s, z1 * s, y1 * s, x2 * s, z2 * s, y2 * s, g * s, col)
 }

 // 缩放后的叶簇输出：约束单块 <= 3.16m、冠底 >= 4.95m、冠顶 <= 17.62m、|z| <= 4.56m、|x| <= maxX
 function leafBox(x, z, y, w, d, h, colIdx, sOff, yaw, maxX = 5.38) {
  w = clp(w, 0.36, 3.16)
  d = clp(d, 0.34, 3.16)
  h = clp(h, 0.30, 2.25)
  const cs = Math.abs(Math.cos(yaw)), sn = Math.abs(Math.sin(yaw))
  const hx = 0.5 * (w * cs + d * sn)
  const hz = 0.5 * (w * sn + d * cs)
  const limX = Math.max(0.2, maxX - hx)
  const limZ = Math.max(0.2, 4.56 - hz)
  x = clp(x, -limX, limX)
  z = clp(z, -limZ, limZ)
  if (y < 4.95) y = 4.95
  if (y + h > 17.62) y = 17.62 - h
  const ci = clp(Math.round(colIdx), 0, leafCols.length - 1)
  const sv = clp(baseSeason + sOff, 0.18, 0.44)
  B(x * s, z * s, y * s, w * s, d * s, h * s, leafCols[ci], 65, sv, yaw)
 }

 // 1. 老樟树根部隆起与暗调短白涂层（基部 y=0，白涂高约 0.86..1.00m）
 const trunkD = 0.526
 const coatH = rng(2, 0.85, 0.99)
 const leanX = mirror * rng(3, 0.08, 0.25)
 const leanZ = (vi % 3 === 0 ? -1 : 1) * rng(4, 0.04, 0.15)
 const forkY = rng(5, 3.74, 4.30)
 const midY = forkY * 0.54
 const midX = leanX * 0.48 + rng(6, -0.05, 0.05)
 const midZ = leanZ * 0.48 + rng(7, -0.04, 0.04)
 const forkX = leanX + rng(8, -0.06, 0.06)
 const forkZ = leanZ + rng(9, -0.05, 0.05)

 // 根颈基座两层交错八角轮廓（避开共面闪烁）
 woodBox(0, 0, 0, trunkD * 1.18, trunkD * 1.14, 0.20, limeSoil, rng(10, 0, 0.6))
 woodBox(0.01, -0.01, 0.02, trunkD * 1.12, trunkD * 1.16, 0.16, barkDeep, rng(11, 0.7, 1.3))

 // 5 道放射状老根隆起与抓地根脊
 for (let i = 0; i < 5; i++) {
  const ra = (i * PI2) / 5 + rng(20 + i, -0.24, 0.24) + vi * 0.41
  const rOut = rng(25 + i, 0.50, 0.70)
  const rTop = rng(30 + i, 0.58, 0.88)
  const rx = Math.cos(ra), rz = Math.sin(ra)
  branch(rx * rOut, rz * rOut, 0.07, rx * 0.15, rz * 0.15, rTop, rng(35 + i, 0.17, 0.22), i % 2 ? barkDeep : barkMain)
  woodBox(rx * (rOut * 0.82), rz * (rOut * 0.82), 0, rng(40 + i, 0.24, 0.32), rng(45 + i, 0.34, 0.46), rng(50 + i, 0.14, 0.23), barkDeep, ra)
 }

 // 很短的暗调白涂干段与手刷边缘过渡
 const cYaw = rng(55, 0, 0.7)
 woodBox(midX * 0.16, midZ * 0.16, 0.15, trunkD * 0.90, trunkD * 0.88, coatH - 0.15, limeMain, cYaw)
 woodBox(midX * 0.18, midZ * 0.18, 0.17, trunkD * 0.86, trunkD * 0.88, coatH - 0.19, limeDark, cYaw + 0.785)
 for (let i = 0; i < 3; i++) {
  const ea = (i * PI2) / 3 + rng(56 + i, -0.3, 0.3) + vi * 0.6
  woodBox(midX * 0.22 + Math.cos(ea) * 0.19, midZ * 0.22 + Math.sin(ea) * 0.19, coatH - 0.09 + i * 0.02, 0.22, 0.16, rng(60 + i, 0.10, 0.17), i === 1 ? barkMain : limeEdge, ea)
 }

 // 2. 上部主干与树皮纵肋（白涂之上斜向自然弯曲至主分叉）
 branch(midX * 0.22, midZ * 0.22, coatH - 0.07, midX, midZ, midY, trunkD, barkMain)
 branch(midX, midZ, midY - 0.06, forkX, forkZ, forkY, trunkD * 0.91, barkDeep)
 for (let i = 0; i < 2; i++) {
  const fa = i * Math.PI + rng(65 + i, 0.2, 0.9) + vi * 0.5
  woodBox(midX * 0.85 + Math.cos(fa) * 0.18, midZ * 0.85 + Math.sin(fa) * 0.18, coatH + 0.25 + i * 0.65, 0.15, 0.18, rng(67 + i, 1.15, 1.55), barkWarm, fa)
 }

 // 3. 五根斜开叉一级主枝（4 根外展主枝 + 1 根偏心中心主干）与二级分枝骨架
 const twist = mirror * rng(70, -0.18, 0.18)
 const baseAngles = [
  0.26 + twist + rng(71, -0.16, 0.16),
  Math.PI - 0.28 + twist + rng(72, -0.16, 0.16),
  Math.PI + 0.32 + twist + rng(73, -0.16, 0.16),
  -0.30 + twist + rng(74, -0.16, 0.16)
 ]

 const lowerLobes = []
 const midLobes = []
 const peakLobes = []
 const twigAnchors = []

 for (let i = 0; i < 4; i++) {
  const ang = baseAngles[i]
  const ca = Math.cos(ang), sa = Math.sin(ang)
  const ex = forkX + ca * rng(80 + i, 1.62, 2.08)
  const ez = clp(forkZ + sa * rng(84 + i, 1.08, 1.48), -2.05, 2.05)
  const ey = forkY + rng(88 + i, 2.55, 3.45)

  const angU = ang + rng(92 + i, -0.20, 0.20)
  const tx = ex + Math.cos(angU) * rng(96 + i, 1.25, 1.72)
  const tz = clp(ez + Math.sin(angU) * rng(100 + i, 0.72, 1.15), -2.75, 2.75)
  const ty = ey + rng(104 + i, 2.75, 3.55)

  // 一级主枝两段折弯，冠下 5m 处清晰可见斜开叉
  branch(forkX, forkZ, forkY - 0.10, ex, ez, ey, 0.315 - i * 0.008, i % 2 ? barkMain : barkDeep)
  branch(ex, ez, ey - 0.06, tx, tz, ty, 0.215, barkWarm)

  // 二级枝 A：向外下肩展开，托起底层外侧大叶团
  const aA = ang + rng(108 + i, -0.24, 0.24)
  const sxA = clp(ex + Math.cos(aA) * rng(112 + i, 1.25, 1.65), -3.45, 3.45)
  const szA = clp(ez + Math.sin(aA) * rng(116 + i, 0.72, 1.15), -2.65, 2.65)
  const syA = clp(ey + rng(120 + i, -0.55, 0.45), 6.05, 7.65)
  branch(ex, ez, ey - 0.04, sxA, szA, syA, 0.145, barkMain)
  lowerLobes.push([sxA, szA, syA + 0.35, aA])

  // 二级枝 B：斜向上外展开，托起中上层圆拱叶团
  const aB = angU + rng(124 + i, -0.28, 0.28)
  const sxB = clp(tx + Math.cos(aB) * rng(128 + i, 0.65, 1.05), -3.30, 3.30)
  const szB = clp(tz + Math.sin(aB) * rng(132 + i, 0.45, 0.85), -2.55, 2.55)
  const syB = clp(ty + rng(136 + i, 0.85, 1.65), 10.2, 12.6)
  branch(tx, tz, ty - 0.04, sxB, szB, syB, 0.132, barkTwig)
  midLobes.push([sxB, szB, syB + 0.30, aB])

  // 二级枝 C：横向穿插侧枝，丰富冠内骨架并留出透气分叉
  const aC = ang + (i % 2 ? 0.62 : -0.62) + rng(140 + i, -0.14, 0.14)
  const mx = (ex + tx) * 0.52, mz = (ez + tz) * 0.52, my = (ey + ty) * 0.52
  const sxC = clp(mx + Math.cos(aC) * rng(144 + i, 0.95, 1.40), -3.75, 3.75)
  const szC = clp(mz + Math.sin(aC) * rng(148 + i, 0.65, 1.05), -2.95, 2.95)
  const syC = my + rng(152 + i, 0.45, 1.15)
  branch(mx, mz, my, sxC, szC, syC, 0.108, barkTwig)

  twigAnchors.push([ex, ez, ey, sxA, szA, syA, aA])
  twigAnchors.push([tx, tz, ty, sxB, szB, syB, aB])
 }

 // 中心上升主枝：支撑高圆拱树顶与第 5 组错位肩部叶团
 const cx1 = forkX + rng(160, -0.40, 0.40)
 const cz1 = forkZ + rng(161, -0.30, 0.30)
 const cy1 = forkY + rng(162, 3.85, 4.45)
 const cx2 = cx1 + rng(163, -0.52, 0.52)
 const cz2 = cz1 + rng(164, -0.38, 0.38)
 const cy2 = cy1 + rng(165, 3.65, 4.25)
 branch(forkX, forkZ, forkY - 0.08, cx1, cz1, cy1, 0.325, barkDeep)
 branch(cx1, cz1, cy1 - 0.06, cx2, cz2, cy2, 0.215, barkMain)

 // 第 5 组低肩与中层错位侧枝（打破四向对称，强化 +x/-x 舒展与前后层次）
 const aLow5 = (mirror > 0 ? 0 : Math.PI) + rng(166, -0.45, 0.45)
 const lx5 = clp(cx1 + Math.cos(aLow5) * rng(167, 2.45, 3.10), -3.45, 3.45)
 const lz5 = clp(cz1 + Math.sin(aLow5) * rng(168, 1.25, 1.85), -2.65, 2.65)
 const ly5 = rng(169, 6.65, 7.65)
 branch(cx1, cz1, cy1 - 0.65, lx5, lz5, ly5, 0.138, barkWarm)
 lowerLobes.push([lx5, lz5, ly5 + 0.35, aLow5])

 const aMid5 = (mirror > 0 ? Math.PI : 0) + rng(170, -0.55, 0.55)
 const mx5 = clp(cx2 + Math.cos(aMid5) * rng(171, 2.05, 2.65), -3.25, 3.25)
 const mz5 = clp(cz2 + Math.sin(aMid5) * rng(172, 1.15, 1.75), -2.55, 2.55)
 const my5 = rng(173, 10.75, 12.25)
 branch(cx2, cz2, cy2 - 0.75, mx5, mz5, my5, 0.132, barkMain)
 midLobes.push([mx5, mz5, my5 + 0.30, aMid5])

 // 3 根冠顶主分枝，支撑向上圆拱的顶部叶团
 const peakSpin = vi * 0.73 + rng(175, -0.25, 0.25)
 for (let i = 0; i < 3; i++) {
  const pa = peakSpin + (i * PI2) / 3 + rng(176 + i, -0.24, 0.24)
  const px = cx2 + Math.cos(pa) * rng(180 + i, 1.20, 1.85)
  const pz = clp(cz2 + Math.sin(pa) * rng(184 + i, 0.90, 1.40), -2.05, 2.05)
  const py = rng(188 + i, 14.15, 15.15)
  branch(cx2, cz2, cy2 - 0.05, px, pz, py, 0.128, barkTwig)
  peakLobes.push([px, pz, py + 0.25, pa])
 }

 // 4. 分叉处露出的 10 根细枝梢（近看叶团间隙与冠底可见）
 for (let i = 0; i < 10; i++) {
  const anc = twigAnchors[i % twigAnchors.length]
  const t = rng(200 + i, 0.38, 0.88)
  const bx = anc[0] + (anc[3] - anc[0]) * t
  const bz = anc[1] + (anc[4] - anc[1]) * t
  const by = anc[2] + (anc[5] - anc[2]) * t
  const ta = anc[6] + (i % 2 ? 0.55 : -0.55) + rng(210 + i, -0.25, 0.25)
  const len = rng(220 + i, 0.85, 1.45)
  const tx = clp(bx + Math.cos(ta) * len, -4.55, 4.55)
  const tz = clp(bz + Math.sin(ta) * len * 0.72, -3.75, 3.75)
  const ty = clp(by + rng(230 + i, -0.35, 0.95), 5.35, 14.4)
  branch(bx, bz, by, tx, tz, ty, rng(240 + i, 0.060, 0.084), barkTwig)
 }

 // 5. 分层叶团构建：每团兼顾大叶团、中层叠块与小碎片，杜绝大方球
 function buildLobe(cx, cz, cy, ang, tier, baseId) {
  const isPeak = tier === 2
  const isMid = tier === 1
  const bigCount = isPeak ? 2 : 3
  const midCount = isPeak ? 4 : 5

  // 大叶团（底层偏暗背阴，上外偏亮，单边严格 <= 3.04m）
  for (let k = 0; k < bigCount; k++) {
   const id = baseId + k * 9
   const a = ang + (k - 1) * 1.15 + rng(id, -0.38, 0.38)
   const rad = k === 0 ? rng(id + 1, 0.08, 0.32) : rng(id + 1, 0.42, 0.84)
   const bx = cx + Math.cos(a) * rad * (isPeak ? 0.82 : 1.04)
   const bz = cz + Math.sin(a) * rad * 0.76
   const bw = isPeak ? rng(id + 2, 1.98, 2.66) : rng(id + 2, 2.22, 3.04)
   const bd = isPeak ? rng(id + 3, 1.68, 2.24) : rng(id + 3, 1.82, 2.50)
   const bh = isPeak ? rng(id + 4, 1.24, 1.66) : rng(id + 4, 1.32, 1.86)
   const by = cy - bh * (k === 0 ? 0.56 : 0.38) + (k === 2 ? 0.32 : 0) + rng(id + 5, -0.22, 0.28)
   const col = (isPeak ? 3 : isMid ? 2 : 1) + (k === 0 ? -1 : k === 2 ? 1 : 0)
   leafBox(bx, bz, by, bw, bd, bh, col, rng(id + 6, -0.05, 0.05), a + rng(id + 7, -0.6, 0.6))
  }

  // 中层叠叶块（层叠出挑，塑造起伏云团与明暗退台）
  for (let k = 0; k < midCount; k++) {
   const id = baseId + 36 + k * 9
   const a = ang + (k - (midCount - 1) * 0.5) * 0.88 + rng(id, -0.30, 0.30)
   const rx = isPeak ? rng(id + 1, 0.55, 1.20) : rng(id + 1, 0.78, 1.48)
   const rz = rx * 0.76
   const px = cx + Math.cos(a) * rx
   const pz = cz + Math.sin(a) * rz
   const pw = isPeak ? rng(id + 2, 1.18, 1.72) : rng(id + 2, 1.28, 1.94)
   const pd = isPeak ? rng(id + 3, 1.02, 1.48) : rng(id + 3, 1.08, 1.62)
   const ph = isPeak ? rng(id + 4, 0.78, 1.15) : rng(id + 4, 0.82, 1.26)
   const yShift = k === 0 ? -0.58 : k === midCount - 1 ? 0.74 : rng(id + 5, -0.25, 0.58)
   const py = cy + yShift - ph * 0.35
   const col = (isPeak ? 4 : isMid ? 3 : 2) + (yShift > 0.35 ? 2 : yShift < -0.35 ? -2 : 0)
   leafBox(px, pz, py, pw, pd, ph, col, rng(id + 6, -0.06, 0.06), a + rng(id + 7, -0.8, 0.8))
  }

  // 外缘与枝梢小碎片（柔和像素轮廓，形成疏密碎叶质感）
  for (let k = 0; k < 6; k++) {
   const id = baseId + 96 + k * 9
   const a = ang + (k - 2.5) * 0.74 + rng(id, -0.32, 0.32)
   const rx = isPeak ? rng(id + 1, 0.82, 1.42) : rng(id + 1, 1.05, 1.72)
   const rz = rx * 0.74
   const fx = cx + Math.cos(a) * rx
   const fz = cz + Math.sin(a) * rz
   const fw = rng(id + 2, 0.44, 1.02)
   const fd = rng(id + 3, 0.40, 0.88)
   const fh = rng(id + 4, 0.34, 0.72)
   const yShift = (k % 3 === 0 ? -0.68 : k % 3 === 1 ? 0.25 : 0.96) + rng(id + 5, -0.18, 0.24)
   const fy = cy + yShift - fh * 0.3
   const col = (isPeak ? 5 : isMid ? 4 : 3) + (yShift > 0.55 ? 2 : yShift < -0.35 ? -2 : 0)
   leafBox(fx, fz, fy, fw, fd, fh, col, rng(id + 6, -0.07, 0.07), a + rng(id + 7, -1.0, 1.0))
  }
 }

 for (let i = 0; i < 5; i++) {
  const lb = lowerLobes[i]
  buildLobe(lb[0], lb[1], lb[2], lb[3], 0, 300 + i * 160)
 }
 for (let i = 0; i < 5; i++) {
  const lb = midLobes[i]
  buildLobe(lb[0], lb[1], lb[2], lb[3], 1, 1150 + i * 160)
 }
 for (let i = 0; i < 3; i++) {
  const lb = peakLobes[i]
  buildLobe(lb[0], lb[1], lb[2], lb[3], 2, 2000 + i * 160)
 }

 // 6. 冠心中上层衔接云团（保持浓密向上圆拱，同时保留下部主叉透空）
 for (let i = 0; i < 12; i++) {
  const id = 2500 + i * 8
  const a = (i * 2.39996) + vi * 0.52
  const tier = i / 11
  const radX = (1 - tier * 0.58) * rng(id, 1.15, 2.35)
  const radZ = radX * 0.78
  const bx = cx1 * 0.45 + Math.cos(a) * radX
  const bz = cz1 * 0.45 + Math.sin(a) * radZ
  const by = 8.4 + tier * 6.3 + rng(id + 1, -0.35, 0.35)
  const big = i < 6
  const bw = big ? rng(id + 2, 2.05, 2.78) : rng(id + 2, 1.25, 1.88)
  const bd = big ? rng(id + 3, 1.75, 2.34) : rng(id + 3, 1.05, 1.56)
  const bh = big ? rng(id + 4, 1.25, 1.72) : rng(id + 4, 0.80, 1.22)
  const col = 2 + Math.round(tier * 3.6)
  leafBox(bx, bz, by, bw, bd, bh, col, rng(id + 5, -0.05, 0.05), a + rng(id + 6, -0.5, 0.5))
 }

 // 7. 冠底 5m 沿口垂落小叶簇（深色背阴，形成浓密起伏的檐下阴影线）
 for (let i = 0; i < 10; i++) {
  const id = 2700 + i * 7
  const a = (i * PI2) / 10 + vi * 0.37 + rng(id, -0.20, 0.20)
  const rx = rng(id + 1, 2.25, 4.15)
  const rz = rng(id + 2, 1.75, 3.25)
  const bx = Math.cos(a) * rx
  const bz = Math.sin(a) * rz
  const by = rng(id + 3, 5.02, 6.18)
  leafBox(bx, bz, by, rng(id + 4, 0.62, 1.26), rng(id + 5, 0.55, 1.08), rng(id + 6, 0.42, 0.78), i % 3 === 0 ? 0 : 1, rng(id + 7, -0.05, 0.03), a)
 }

 // 8. 冠顶受光圆拱收顶（稳定总高约 17.5m，顶部自然起伏非尖顶）
 const topX = cx2 * 0.55 + rng(2850, -0.45, 0.45)
 const topZ = cz2 * 0.55 + rng(2851, -0.35, 0.35)
 for (let i = 0; i < 6; i++) {
  const id = 2860 + i * 7
  const isCap = i === 0
  const a = (i * 2.15) + vi * 0.8
  const r = isCap ? rng(id, 0.05, 0.32) : rng(id, 0.65, 1.75)
  const tx = topX + Math.cos(a) * r * 1.08
  const tz = topZ + Math.sin(a) * r * 0.82
  const tw = isCap ? rng(id + 1, 1.55, 2.05) : rng(id + 1, 0.68, 1.38)
  const td = isCap ? rng(id + 2, 1.32, 1.75) : rng(id + 2, 0.60, 1.18)
  const th = isCap ? rng(id + 3, 0.82, 1.02) : rng(id + 3, 0.46, 0.88)
  const ty = isCap ? (17.50 - th + rng(id + 4, -0.06, 0.08)) : rng(id + 4, 15.85, 16.62)
  leafBox(tx, tz, ty, tw, td, th, isCap ? 6 : (i % 2 ? 6 : 5), rng(id + 5, -0.04, 0.06), a)
 }

 // 9. 少数自然单独伸出的枝条（3 组：低侧翼、对侧中肩、上肩斜挑，带细枝与散碎叶团）
 const shoots = [
  // [起始叶团, 伸出方位角, 抬升, 伸长]
  [lowerLobes[vi % 2 === 0 ? 0 : 1], (mirror > 0 ? 0 : Math.PI) + rng(2920, -0.38, 0.38), rng(2921, -0.15, 0.55), rng(2922, 1.35, 1.75)],
  [midLobes[vi % 2 === 0 ? 2 : 3], (mirror > 0 ? Math.PI : 0) + rng(2923, -0.38, 0.38), rng(2924, 0.45, 1.10), rng(2925, 1.25, 1.65)],
  [peakLobes[vi % 3], peakLobes[vi % 3][3] + rng(2926, -0.30, 0.30), rng(2927, 0.55, 1.05), rng(2928, 1.05, 1.45)]
 ]
 for (let i = 0; i < 3; i++) {
  const id = 2940 + i * 30
  const [src, dir, dy, reach] = shoots[i]
  const sx = src[0], sz = src[1], sy = src[2] - 0.15
  // 侧向以 ±x 为主、限制 z 幅度，突出香樟宽翼舒展感
  const mx = clp(sx + Math.cos(dir) * (reach * 0.54), -4.55, 4.55)
  const mz = clp(sz + Math.sin(dir) * (reach * 0.36), -3.55, 3.55)
  const my = clp(sy + dy * 0.46, 5.55, 15.8)
  const ex = clp(sx + Math.cos(dir) * reach, -5.05, 5.05)
  const ez = clp(sz + Math.sin(dir) * (reach * 0.62), -3.85, 3.85)
  const ey = clp(sy + dy, 5.75, 16.45)

  branch(sx, sz, sy, mx, mz, my, 0.082, barkTwig)
  branch(mx, mz, my, ex, ez, ey, 0.056, barkTwig)

  // 沿伸出枝与梢端分布 5 块小碎叶团，保持枝条可读性
  for (let k = 0; k < 5; k++) {
   const u = 0.42 + k * 0.165
   const lx = sx + (ex - sx) * u + rng(id + 3 + k * 5, -0.26, 0.26)
   const lz = sz + (ez - sz) * u + rng(id + 4 + k * 5, -0.22, 0.22)
   const ly = sy + (ey - sy) * u + rng(id + 5 + k * 5, -0.18, 0.22)
   const lw = k === 4 ? rng(id + 6 + k * 5, 0.46, 0.72) : rng(id + 6 + k * 5, 0.52, 0.94)
   const ld = lw * rng(id + 7 + k * 5, 0.76, 0.96)
   const lh = lw * rng(id + 8 + k * 5, 0.54, 0.76)
   leafBox(lx, lz, ly - lh * 0.32, lw, ld, lh, i === 2 ? 6 : (k > 2 ? 5 : 4), rng(id + 9 + k * 5, -0.05, 0.06), dir + k * 0.55, 5.50)
  }
 }
}

// A break between the two rows of trees keeps Sun Hall visible across the lawn.
// The rest of the planting frames the opening, as seen from inside the portico.
function sunHallGrounds(){
 function camphor(x,z,k,t,a=0){
  at(x,z,a,()=>sunCamphor(k,t))
  treeCount++;busy.push([x,z,2.734*k])
  soft(x,z,7.632*k,7.176*k,a,.847)
  soft(x,z,2.317,2.309,a,1.111)
 }
 function curb(x,z,u,v,h=.134){
  let dist=hypot(u-x,v-z),n=max(1,round(dist/1.561))
  for(let i=0;i<n;i++){
   let j=i/n,l=(i+.99)/n
   stroke(lerp(x,u,j),lerp(z,v,j),lerp(x,u,l),lerp(z,v,l),.028,.216,h,tint(0xb4ad9e,1+.033*sin(i*2.55)),stone)
  }
 }
 function lowShrub(x,z,r,k){
  B(x,z,.011,.117,.134,r*.852,0x584637)
  for(let j=0;j<=16;j++){
   let a=j*2.41+k,h=.247+.789*j/16,d=r*(1.043-.954*h)*.855
   let w=r*(.62+.224*cos(j*3.55))
   B(x+d*cos(a),z+d*sin(a),r*h*.818,w,.691*w,.49*w,tint(0x456232,.991+.137*sin(j*6.713+k)),64,.167,a)
  }
  soft(x,z,r*1.671,r*1.53,.111,.57)
 }
 reserve(-54.73,48,12.937,45.593)
 reserve(-88.611,53.721,12.836,21.127)
 // The square directly at the front is paved. Between the doors and the lawn
 // a fine joint line runs out to each curb, with room to approach from the sides.
 rect(-52.909,48,8.929,11.758,'#bab4a4',0,.554)
 for(let i=-4;i<=4;i++)rect(-52.748,48+i*1.297,8.627,.059,'#a19e92')
 for(let s of duo){
  const z=48+s*13.491
  rect(-53.317,z,9.556,15.223,'#849c50',0,.761)
  rect(-60.89,48+12.144*s,5.786,15.038,'#b5ae91',0,.871)
  track([[-53.681,48+4.306*s],[-53.681,48+5.343*s],[-56.013,48+6.611*s],[-59.797,48+6.611*s]],2.591,'#c7beaa')
  track([[-60.978,48+6.49*s],[-60.978,48+16.024*s]],1.953,'#cac3b0')
  curb(-48.612,48+s*6.111,-48.612,48+s*19.386)
  curb(-48.623,48+s*6.094,-52.197,48+s*6.094)
  curb(-52.197,48+s*6.094,-55.468,48+s*7.986)
  curb(-55.468,48+s*7.986,-58.254,48+s*7.986)
  curb(-58.254,48+s*7.986,-58.254,48+s*17.014)
  for(let j=0;j<8;j++)lowShrub(-56.917+.319*sin(j*2.657),48+s*(9.223+j*1.017),.714+.427*cos(3.448*j),j)
  for(let j=0;j<4;j++)lowShrub(-51.412+.271*sin(j*2.26),48+s*(15.455+j*1.029),.714+.281*cos(1.993*j),j)
  for(let j=0;j<47;j++){
   let r=1.138+.822*sin(j*.677)
   let x=-51.967+r*cos(j*2.472),u=48+s*(12.739+r*sin(j*2.472))
   B(x,u,.051,.36,.312,.135+.126*sin(j*5.717),tint(0x65823a,.924+.111*cos(j*1.786)),64,.436,j*.738)
  }
 }
 // Match the distant and close rows independently. The second row sits behind
 // the lamps, with the taller crowns beyond the ends of the house.
 for(let p of [
   [-52.453,35.128,.882,1,-.215],[-56.145,30.789,1.026,8,.377],[-50.624,28.116,.934,3,.846],
   [-51.521,61.742,1.064,7,.339],[-55.926,58.961,.48,1,-.377],[-54.228,66.367,1.094,2,-.714],
   [-36.882,27.959,.919,9,.277],[-36.456,34.489,.84,6,.745],
   [-37.337,64.439,1.071,0,.518],[-37.014,71.774,.984,5,.711],
   [-87.162,30.524,1.055,5,.146],[-87.331,45.923,.916,6,.098],[-89.203,61.534,.968,4,.233],[-96.096,55.127,1.085,3,.191],[-108.117,63.887,.795,1,.152]
 ])camphor(...p)
 rect(-92.128,95.278,38.607,13.072,'#78934b',-.177,.633)
 for(let s of duo){
  let c=95.337+s*5.86
  curb(-108.452,c-2.936,-77.137,c+2.726,.108)
  track([[-109.57,c-2.989+s*1.092],[-76.389,c+2.781+s*1.092]],1.827,'#b6b29e')
 }
 for(let p of [[-79.736,98.165,.854,6],[-85.875,100.761,.72,4],[-88.169,93.784,.882,8],[-93.273,95.619,.918,7],[-99.431,91.747,.829,1],[-104.196,94.59,.965,3]])camphor(...p)
 for(let j=0;j<12;j++)lowShrub(-106.939+j*2.637,95.512+(j-6)*.473+sin(j)*2.672,1.573+.616*cos(j*7.112),j)
 for(let [x,z] of [[-99.173,73.957],[-83.294,76.855],[-100.288,101.712],[-83.654,104.714]]){
  rect(x,z,3.443,4.429,'#afa797',-.18,.136)
  for(let j=-2;j<=2;j++)rect(x+j*.122,z-.673*j,3.137,.057,'#d0c7b5',-.18)
 }
 reserve(-92.719,97.439,36.476,43.728,-.179)
 // 精正楼（孙堂）东前庭：长椅、陶土花钵与柔和砖拱洗墙灯
 heritageBench(-49.27,42.88,H)
 heritageBench(-49.27,53.12,H)
 heritagePlanter(-53.6,43.12,1.62,.85)
 heritagePlanter(-53.6,52.88,1.62,.85)
 for(let uz of [46.48,49.52])heritageUplight(-55.91,uz,.125)
 // 维正楼（葛堂）西前庭对称布置：长椅、陶土花钵与柔和石拱洗墙灯
 heritageBench(49.6,44.45,-H)
 heritageBench(49.6,51.55,-H)
 heritagePlanter(53.09,42.11)
 heritagePlanter(53.09,53.89)
 for(let uz of [45.25,50.75])heritageUplight(54.08,uz)
}

// The older photographs show a dark veil of ivy over the southern bays and
// trailing from the porch. Keep the centre panel and the north tower legible.
function sunHallIvy(){
 function hanging(x,z,y,w,d,seed){
  let n=max(6,round(w/.282))
  for(let j=0;j<n;j++){
   let s=j+seed,top=y+.063*sin(4.337*s),len=d*(.317+.326*sin(s*2.174)+.262*sin(s*1.93)**2+.12*cos(s*.835))
   const a=x-w*.5+(j+.5)*w/n,b=z+.077*sin(s*2.291)
   let px=a,pz=b,py=top
   for(let k=0;k<max(1,round(len/.166));k++){
    let t=s*8.84+k*1.43,u=px+.091*sin(t),v=pz+.028*cos(t),h=py-.156-.041*cos(t*.55)
    if(k%2||k===0)overheadBar(px,pz,py,u,v,h,.028,0x5c5133)
    const c=tint(k<4?0x486932:0x526934,.839+.171*cos(t*3.1)+.131*cos(t*1.165))
    B(u,v,h,.261+.086*cos(t*.881),.135+.061*sin(t),.205+.058*sin(t*3.33),c,67,.236+.345*cos(t),t)
    if(k%3===0)B(u+.132,v+.087,h+.052,.169,.102,.186,tint(c,1.16),67,s*.077+.414,t+.273)
    px=u;pz=v;py=h+.024
   }
  }
 }
 hanging(-10.496,9.306,19.894,13.005,2.466,14)
 hanging(-5.919,9.288,19.784,4.412,4.249,55)
 hanging(-10.748,9.229,15.327,7.911,.781,23)
 hanging(13.476,9.228,19.969,4.749,1.524,309)
 at(-3.633,11.37,-H,()=>hanging(.143,.603,24.171,6.56,2.409,31))
 hanging(-1.415,23.052,10.719,2.789,1.199,131)
 hanging(3.272,23.027,10.958,1.075,2.291,154)
 at(3.047,18.937,H,()=>hanging(-.96,1.219,10.873,4.778,1.616,106))
 // Drip and guard at the junction with the porch.
 for(let s of duo){
  B(s*3.976,9.264,.267,.117,.131,14.779,0x885041)
  overheadBar(s*3.976,9.264,14.937,s*4.106,9.344,15.689,.138,0x815041)
  B(s*4.101,9.343,15.578,.124,.134,3.877,0x965740)
  for(let j of [2.121,5.702,11.964,17.385])B(s*(j>16?4.105:3.976),9.222,j,.201,.418,.071,0x51463c)
 }
}
// The west edge adjoins low grey roofs. The wall height, cap and planting
// behind those tree crowns are estimated, with no invented entrances.
function westFacultyEdge(){
 const line=[[-120.493,18.157],[-120.493,62.549],[-121.308,66.314],[-121.308,114.621],[-118.659,126.167],[-114.312,141.999],[-105.801,153.006]]
 for(let j=1;j<line.length;j++){
  let [x,z]=line[j-1],[u,v]=line[j],n=round(hypot(u-x,v-z)/4.631),y=2.386+.173*(j===4)
  stroke(x,z,u,v,.037,.482,.449,0x8f8d84,stone)
  stroke(x,z,u,v,.467,.382,y-.482,j%2?0xd7d7cd:0xdfdfd5,63,.041)
  stroke(x,z,u,v,y-.024,.528,.113,0xb3b3a6,cornice,.139)
  stroke(x,z,u,v,y+.053,.777,.129,0x434749,pantile,.184)
  stroke(x,z,u,v,y+.169,.487,.105,0x5e6564,pantile,.109)
  stroke(x,z,u,v,y+.266,.156,.127,0x707574,roof,.085)
  for(let q=0;q<n;q++){
   let a=q/n,px=lerp(x,u,a),pz=lerp(z,v,a)
   B(px,pz,.023,.623,.693,.464,0x838580,stone)
   B(px,pz,.444,.492,.548,y-.336,0xe3e0d4,63,-y)
   B(px,pz,y+.088,.872,.87,.205,0x4d5150,roof)
   B(px,pz,y+.271,.661,.638,.13,0x68706c,roof)
   if(q%3===2){
    let r=lerp(x,u,(q+.36)/n),s=lerp(z,v,(q+.36)/n)
    for(let k=0;k<16;k++){
     let dx=.34+.236*cos(2.342*k)
     B(r+dx,s+.437*sin(k*5.32),1.626+.716*cos(k*.327),.441,.372,.34,tint(0x58743e,.83+.24*cos(k)),67,.074*k,k*.747)
    }
   }
  }
 }
 // The tall narrow crowns rise above the western end of the white dormitory row.
 for(let [x,z,h] of [[-118.884,59.353,17.122],[-118.872,68.713,14.826],[-118.573,76.826,20.34],[-118.467,84.975,18.753],[-118.716,94.227,17.818],[-118.875,108.032,21.192],[-117.471,117.268,17.833],[-116.313,128.056,19.281]]){
  B(x,z,.052,.497,.479,h*.701,0x584934)
  B(x,z,.064,.535,.514,.978,0xbbbdac)
  for(let k=0;k<8;k++){
   let y=h*(.234+.096*k),d=h*(.147-.0071*k)*(k<1?.813:1)
   let c=tint(0x38674b,.834+.053*k)
   B(x,z,y,d*1.17,d*1.083,h*.141,c,2,.114,k*.793)
   for(let i=0;i<5;i++){
    let a=2.398*i+k*.357
    let w=d*(.413+.133*sin(.817*k+5.217*i))
    B(x+cos(a)*d*.536,z+sin(a)*d*.517,y+.383*sin(3.37*i),w,w*1.312,h*.106,tint(c,1+.204*sin(3.318*k+i)),2,.311,a*.933)
   }
  }
  soft(x,z,4.356,4.614,.466,1.086);treeCount++
 }
}

// Two very different edges to the same building. Deep clipped shrubs and
// broad camphors on the grass side. Two slender trees within the north rail.
function allenGardens(){
 const garden=0x536e36,shadowLeaf=0x3c5d2f
 function camphor(x,z,sz,v,a){
  at(x,z,a,()=>sunCamphor(sz,v))
  busy.push([x,z,sz*2.077]);treeCount++
  soft(x,z,sz*7.918,sz*8.768,a,.891)
  soft(x,z,sz*2.088,sz*2.247,a,.696)
 }
 function shrub(x,z,w,d,h,seed,c){
  const N=h>2.6?44:h>1.5?31:14
  B(x,z,.024,w*.096,d*.153,h*.636,0x4e4131)
  B(x,z,h*.121,w*1.16,d*1.32,h*.562,tint(c,.878),64,.356,seed*.181)
  for(let j=0;j<N;j++){
   let a=seed+j*2.395,v=j/N,sz=(N===44?.484:.578)+.107*sin(seed+4.719*j)
   let b=sqrt(max(0,1-v*v))*(.711+sin(a*1.77)*.071),u=cos(a)*w*b,t=sin(a)*d*b
   B(x+u,z+t,h*(.066+.791*v),sz*w,sz*d,min(h*.469,h*.201+.25*v),tint(c,.884+.127*v+.146*sin(5.71*j+seed)),64,.153,a*.192)
  }
  soft(x,z,w*2.142,d*2.249,.05,.922)
 }
 function curb(x,z,u,v,w=.182){
  let n=max(1,round(hypot(u-x,v-z)/1.926))
  for(let j=0;j<n;j++){
   let t=j/n,k=(j+.99)/n
   stroke(lerp(x,u,t),lerp(z,v,t),lerp(x,u,k),lerp(z,v,k),.05,w,.102,tint(0xaba697,.978+.043*sin(j)),stone)
  }
 }
 reserve(0,0,48,29)
 reserve(0,-16.12,33.118,13.241)
 reserve(0,14.317,56.075,8.933)
 rect(0,-18.223,6.087,9.387,'#c1b7a2',0,.287)
 rect(.072,14.915,5.137,6.094,'#c5bead',0,.435)
 for(let k=0;k<7;k++){
  rect(0,-16.988-.834*k,5.486,.031,'#afa897')
  rect(0,12.313+.791*k,5.137,.045,'#afa089')
 }
 for(let s of duo){
  rect(s*8.292,-16.828,9.274,6.683,'#8ba85e',0,.557)
  rect(s*8.251,-21.298,8.074,1.42,'#71854d',0,.384)
  curb(s*3.521,-16.226,s*3.521,-20.18)
  curb(s*8.986,-21.929,s*4.374,-21.929)
  curb(s*4.374,-21.929,s*3.631,-21.497)
  curb(s*10.321,-21.905,s*16.816,-21.905)
  camphor(s*6.925,-16.858,s===1?.801:.867,s===1?5:2,s*.32)
  for(let j=0;j<3;j++)shrub(s*(5.036+j*3.031),-18.813,.975,.689,.461+.245*sin(2.431*j+s),j+.234,garden)
  for(let j=0;j<22;j++){
   let x=s*(4.823+j*.346)
   if(abs(x-s*9.632)<.82)continue
   B(x,-21.115+.215*sin(j*2.72),.026,.441,.526,.184+.096*sin(j*4.248),tint(0x4c682e,.9+.181*sin(j*5.116)),64,.34,j*.31)
  }
  rect(s*18.585,13.302,21.319,5.998,'#7e974e',0,.732)
  curb(8.191*s,10.524,s*8.191,14.954)
  curb(8.191*s,14.954,s*9.486,16.169)
  curb(s*9.486,16.169,s*28.836,16.169)
  for(let j=0;j<6;j++){
   const x=s*(9.068+j*2.424)
   shrub(x,12.317+.357*sin(x),j===0?1.56:j===1||j===3?2.814:2.128,1.74,(s<0?[3.41,6.343,4.492,6.519,5.237,4.306]:[4.112,5.979,4.813,6.733,5.529,3.945])[j],s+j*.633,j%2?shadowLeaf:garden)
  }
  for(let j=0;j<9;j++)shrub(s*(9.369+j*1.724),14.485+.177*sin(1.343*j),1.074,.733,1.049+.413*sin(4.671*j+s),s+j,garden)
  for(let j=0;j<5;j++){
   let y=s*(-6.19+j*3.504)
   shrub(s*22.602,y,1.028,1.746,1.586+.383*cos(2.714*j+s),j,garden)
  }
  camphor(22.547*s,13.935,s<0?1.044:1.058,s<0?0:4,s*.211)
  camphor(27.04*s,9.917,1.112,s<0?6:3,s*.621)
  camphor(28.451*s,1.914,.907,s<0?1:5,s*1.75)
 }
 shrub(-6.873,11.442,1.262,1.193,1.576,2.949,0x547132)
 shrub(-11.811,14.464,1.56,1.127,5.796,2.781,0x567e3b)
 shrub(-16.602,14.074,1.919,1.177,5.973,1.667,0x557734)
 for(let s of duo){
  // The sign at the western gatepost faces the road.
  if(s>0)continue
  const x=3.519*s
  B(x,-20.906,.037,.078,.078,.848,0x564831)
  B(x,-20.895,.806,.651,.137,.569,0x775338)
  B(x,-20.974,.851,.573,.044,.484,0xddd2b9)
  B(x,-21.019,1.128,.334,.018,.042,0x866349)
  for(let i=0;i<3;i++)B(x,-21.019,1.023-i*.056,.427-i*.028,.019,.022,0xb6aa95)
 }
 // 林堂（钟楼）南前庭英文校训铭牌、石阶暖光柱灯与双侧长椅
 at(5.2,15.2,0,()=>{
  B(0,0,.008,1.52,.44,.16,0x8b867d,stone)
  B(0,0,.16,1.38,.30,1.06,0x2a2f32,stone)
  B(0,0,1.22,1.46,.36,.09,0x8d7a55,cornice)
  B(0,.156,.26,1.24,.03,.86,0x1f2427)
  lettering(0,.178,.86,'UNTO A FULL',1.02,.15,0xe7d6a8,false,false,true)
  lettering(0,.178,.65,'GROWN MAN',.92,.15,0xe7d6a8,false,false,true)
  lettering(0,.178,.42,'1903 · 林堂',.76,.13,0xc7b68a,false,false,true)
 })
 for(let s of duo){
  at(s*3.8,16.4,0,()=>{
   B(0,0,.008,.28,.28,.08,0x8b877d,stone)
   B(0,0,.08,.16,.16,.48,0x2e3438)
   B(0,0,.56,.13,.13,.20,0xffebb8,bulb,.42)
   B(0,0,.76,.22,.22,.07,0x3b4144,cornice)
  })
  const [lx,lz]=dot(s*3.8,16.4)
  lamps.push([lx,Y+.68,lz,2.4])
  at(s*12.5,17.6,0,()=>{
   const iron=0x35393b,wood=0x8f6037
   for(let u of duo){
    B(u*.72,0,.008,.12,.54,.08,0x89857c,stone)
    B(u*.72,0,.08,.09,.46,.38,iron)
    B(u*.72,-.21,.42,.08,.07,.44,iron)
   }
   for(let k=-1;k<=1;k++)B(0,k*.15,.44,1.68,.12,.06,wood)
   B(0,-.23,.64,1.68,.06,.14,wood)
   B(0,-.24,.81,1.68,.06,.12,0x734b29)
  })
 }
}

// Cycle 2（Wave 7）历史建筑庭院共享精细构件：铸铁木长椅、陶土花钵、柔和暖光洗墙地灯
function heritageBench(x,z,a=0){
 at(x,z,a,()=>{
  const iron=0x35393b,wood=0x8f6037
  for(let u of duo){
   B(u*.72,0,.008,.12,.54,.08,0x89857c,stone)
   B(u*.72,0,.08,.09,.46,.38,iron)
   B(u*.72,-.21,.42,.08,.07,.44,iron)
  }
  for(let k=-1;k<=1;k++)B(0,k*.15,.44,1.68,.12,.06,wood)
  B(0,-.23,.64,1.68,.06,.14,wood)
  B(0,-.24,.81,1.68,.06,.12,0x734b29)
 })
}

function heritagePlanter(x,z,w=1.5,d=1.0,a=0,level=0){
 at(x,z,a,()=>{
  B(0,0,.008,w+.16,d+.16,.10,0x9a958b,stone)
  B(0,0,.10,w,d,.38,0x9a593d,fired)
  B(0,0,.46,w+.10,d+.10,.08,0xd7c8b2,stone)
  B(0,0,.50,w-.20,d-.20,.07,0x524536)
  for(let i=-1;i<=1;i++){
   const sx=i*(w*.26)
   B(sx,0,.54,.42,.48,.28+.06*(i===0?1:0),i===0?0x46733b:0x598541,pine)
   if(i!==0)B(sx,.06,.78,.16,.16,.10,i<0?0xdca44c:0xc96259)
  }
 },level)
}

function heritageUplight(x,z,level=0){
 at(x,z,0,()=>{
  B(0,0,.008,.28,.24,.10,0x343a3e,stone)
  B(0,0,.10,.20,.16,.07,0xffebb8,bulb,.40)
 },level)
 lamps.push([x,level+.30,z,2.2])
}

// 林堂（钟楼）北院前小型铜像纪念碑：east=true 为东侧（52图左）杨永清，false 为西侧（52图右）林乐知
function allenMemorial(east){
 // 灰花岗石、铭牌与风化青铜色板
 const gDark=0x7e7d78,gMid=0x91908a,gShaft=0x9e9c95,gLight=0xadaaa2,gCap=0xb5b2a9,gBevel=0x878680
 const plaqueBg=0x202325,plaqueRim=0x6b5c42,plaqueRule=0x8f7e58
 const brDeep=0x35332d,brBase=0x424841,brWarm=0x55574c,brPatina=0x4d574c,brOxide=0x63695a,brVerdigris=0x7a8271

 // 1. 灰花岗石基座（起点 y=0，宽 .98，深 .78，顶高 1.674，双层叠座+柱身+压顶）
 B(0,0,0,.98,.78,.135,gDark,stone)
 B(0,0,.135,.93,.73,.025,gMid,stone)
 B(0,0,.160,.85,.66,.130,gMid,stone)
 B(0,0,.290,.77,.59,.034,gLight,stone)
 B(0,0,.324,.72,.556,.024,gBevel,stone)
 B(0,0,.348,.684,.524,1.128,gShaft,stone)
 B(0,0,1.476,.664,.504,.028,gBevel,stone)
 B(0,0,1.504,.744,.578,.036,gMid,stone)
 B(0,0,1.540,.808,.634,.076,gCap,cornice)
 B(0,0,1.616,.736,.568,.032,gLight,stone)
 B(0,0,1.648,.668,.512,.026,gMid,stone)

 // 2. 正面黑铭牌、古铜边框、下衬浅牌与中文名
 const plaqueMidY=1.142
 B(0,.272,.964,.456,.026,.356,plaqueBg)
 B(0,.275,1.320,.492,.032,.018,plaqueRim,cornice)
 B(0,.275,.946,.492,.032,.018,plaqueRim,cornice)
 for(let s of duo)B(s*.237,.274,.964,.018,.030,.356,plaqueRim,cornice)
 for(let s of duo)for(let t of duo)B(s*.232,.293,plaqueMidY+t*.187-.007,.014,.008,.014,plaqueRule,cornice)
 B(0,.287,1.262,.348,.006,.009,plaqueRule)
 B(0,.287,1.013,.348,.006,.009,plaqueRule)
 B(0,.265,.787,.425,.010,.145,gDark,stone)
 B(0,.270,.795,.413,.014,.133,0xe4ded1)
 lettering(0,.295,.861,east?'杨永清':'林乐知',.358,.106,0x252225)

 // 3. 铜像底托（接于 y=1.674 之上）
 B(0,-.010,1.674,.580,.420,.034,brDeep,cornice)
 B(0,-.010,1.708,.516,.372,.024,brPatina,cornice)
 B(0,-.010,1.732,.456,.332,.020,brDeep)

 if(east){
  // 4A. 杨永清半身像（平直西装肩、V形翻领与领带、露颈、齐整短背头，顶高 2.840）
  B(0,-.010,1.752,.548,.348,.092,brBase)
  B(0,-.004,1.844,.648,.384,.098,brPatina)
  B(0,.002,1.942,.748,.416,.112,brBase)
  B(0,.186,1.770,.380,.072,.276,brWarm)
  B(0,-.186,1.786,.520,.078,.262,brDeep)
  for(let s of duo)B(s*.332,.024,1.868,.128,.342,.184,brOxide,0,0,s*.14)

  // 西装肩胸与斜肩退台
  B(0,-.004,2.054,.796,.424,.148,brBase)
  B(0,-.016,2.202,.692,.386,.068,brPatina,cornice)
  B(0,-.024,2.270,.488,.334,.042,brOxide,cornice)
  for(let s of duo){
   B(s*.408,-.012,2.042,.086,.346,.144,brWarm,0,0,-s*.10)
   B(s*.352,-.012,2.186,.148,.312,.044,brVerdigris,cornice,0,-s*.08)
   B(s*.238,.198,2.036,.254,.076,.178,brWarm,0,0,-s*.14)
   B(s*.214,-.028,2.266,.126,.246,.042,brPatina,cornice,0,-s*.08)
  }
  B(0,-.208,2.066,.668,.064,.158,brPatina)

  // 西装V领、衬衫与领带块面
  B(0,.206,2.044,.212,.048,.236,brDeep)
  B(0,.222,2.144,.152,.036,.152,brOxide)
  B(0,.240,2.062,.044,.024,.196,brWarm)
  B(0,.246,2.248,.058,.026,.042,brPatina)
  for(let s of duo){
   B(s*.078,.238,2.028,.082,.038,.128,brPatina,0,0,-s*.22)
   B(s*.128,.232,2.148,.092,.042,.134,brVerdigris,cornice,0,-s*.26)
   B(s*.096,.086,2.288,.054,.138,.062,brOxide,0,0,-s*.32)
  }
  B(0,-.058,2.298,.312,.258,.054,brBase,cornice)

  // 颈部
  B(0,.004,2.312,.196,.206,.168,brBase)
  B(0,.096,2.326,.128,.052,.138,brWarm)
  B(0,-.092,2.332,.164,.062,.146,brDeep)

  // 头部简洁块面与服帖短背头
  B(0,.066,2.448,.156,.122,.036,brDeep)
  B(0,.016,2.476,.252,.276,.288,brBase)
  B(0,.148,2.484,.148,.068,.078,brWarm)
  B(0,.156,2.562,.178,.060,.096,brWarm)
  B(0,.146,2.658,.208,.062,.026,brDeep)
  B(0,.148,2.684,.212,.064,.074,brOxide,cornice)
  B(0,.186,2.586,.036,.032,.074,brWarm)
  for(let s of duo){
   B(s*.108,.078,2.496,.064,.144,.186,brPatina,0,0,-s*.20)
   B(s*.136,-.004,2.568,.034,.054,.088,brWarm)
   B(s*.132,-.024,2.658,.038,.178,.106,brDeep,0,0,s*.08)
   B(s*.072,.128,2.742,.094,.088,.044,brOxide,cornice,0,-s*.10)
  }
  B(0,.005,2.754,.264,.318,.050,brDeep,cornice)
  B(0,-.006,2.804,.214,.268,.024,brPatina,cornice)
  B(0,-.014,2.828,.158,.202,.012,brVerdigris,cornice)
  for(let s of duo)B(s*.067,.174,2.638,.046,.019,.023,brDeep)
  B(0,-.126,2.556,.232,.074,.204,brDeep)
  B(0,-.144,2.642,.196,.054,.128,brPatina)
 }else{
  // 4B. 林乐知半身像（厚重高领圆肩外衣、垂胸长胡须、饱满后梳卷发，顶高 2.842）
  B(0,-.010,1.752,.564,.362,.094,brBase)
  B(0,-.004,1.846,.668,.398,.100,brPatina)
  B(0,.002,1.946,.768,.432,.112,brBase)
  B(0,.196,1.772,.420,.078,.282,brWarm)
  B(0,-.192,1.786,.544,.082,.268,brDeep)
  for(let s of duo)B(s*.346,.016,1.868,.134,.354,.186,brOxide,0,0,s*.14)

  // 圆浑外衣双肩与高翻领
  B(0,-.006,2.058,.792,.434,.138,brBase)
  B(0,-.016,2.196,.696,.396,.072,brPatina,cornice)
  B(0,-.024,2.268,.512,.352,.054,brOxide,cornice)
  for(let s of duo){
   B(s*.404,-.014,2.036,.092,.352,.148,brWarm,0,0,-s*.14)
   B(s*.348,-.014,2.174,.156,.318,.048,brVerdigris,cornice,0,-s*.12)
   B(s*.224,.206,2.026,.272,.076,.186,brPatina,0,0,-s*.12)
   B(s*.242,.166,2.186,.132,.142,.068,brOxide,cornice,0,-s*.16)
   B(s*.146,.216,2.164,.118,.056,.132,brOxide,cornice,0,-s*.20)
   B(s*.142,.098,2.286,.076,.152,.072,brWarm,0,0,-s*.26)
  }
  B(0,-.212,2.066,.676,.068,.164,brPatina)
  B(0,.232,1.988,.124,.036,.248,brDeep)
  B(0,-.048,2.316,.348,.282,.062,brBase,cornice)

  // 垂胸长胡须与颈衬
  B(0,-.012,2.338,.224,.228,.148,brDeep)
  B(0,.172,2.248,.132,.100,.076,brPatina)
  B(0,.166,2.324,.192,.116,.092,brWarm)
  B(0,.156,2.416,.236,.120,.098,brOxide,cornice)
  B(0,.164,2.514,.208,.092,.052,brVerdigris,cornice)
  B(0,.212,2.356,.114,.040,.142,brVerdigris,cornice)
  for(let s of duo)B(s*.112,.104,2.378,.074,.124,.168,brPatina,0,0,-s*.18)

  // 头部简洁块面与浓密后梳卷发
  B(0,.008,2.484,.264,.288,.282,brBase)
  B(0,.156,2.566,.196,.064,.078,brWarm)
  B(0,.148,2.644,.218,.062,.028,brDeep)
  B(0,.150,2.672,.226,.068,.086,brOxide,cornice)
  B(0,.190,2.578,.040,.034,.070,brWarm)
  for(let s of duo){
   B(s*.148,.008,2.568,.036,.064,.092,brDeep)
   B(s*.150,-.014,2.616,.062,.216,.150,brPatina,0,0,s*.10)
   B(s*.136,-.044,2.498,.056,.170,.128,brDeep,0,0,s*.14)
   B(s*.084,.124,2.740,.108,.102,.046,brVerdigris,cornice,0,-s*.12)
  }
  B(0,.002,2.752,.296,.336,.052,brPatina,cornice)
  B(0,-.008,2.804,.250,.284,.026,brOxide,cornice)
  B(0,-.016,2.830,.188,.218,.012,brVerdigris,cornice)
  for(let s of duo)B(s*.063,.18,2.633,.049,.028,.024,brDeep)
  B(0,-.140,2.464,.268,.088,.294,brDeep)
  B(0,-.162,2.556,.226,.062,.186,brPatina)
 }
}

// 钟楼路单挑鹅颈路灯：黑灰金属细立杆、法兰地脚螺栓、弯曲鹅颈、深色伞盖与磨砂白椭球灯泡
function allenLaneLantern(){
 const iron=0x2e343a,ironDark=0x252a2f,ironLight=0x3a4148
 const capDark=0x292f34,capMid=0x32393f,capTop=0x3a4249
 const bolt=0xa4acb2,cz=.64

 // 四块等宽矩形按 45° 步进拼成正八边形，微偏高度消除共面闪烁
 function oct(z,y,d,h,col,kind,v=0){
  const w=d*.414214
  for(let i=0;i<4;i++){
   const e=i*.0007
   B(0,z,y+e,d,w,h-e*2,col,kind,v,i*PI/4)
  }
 }

 // 金属地脚法兰盘（最大顶角半径 .211<=.22）与四颗膨胀螺丝
 oct(0,0,.39,.034,ironDark,cornice)
 for(let sx of duo)for(let sz of duo)B(sx*.112,sz*.112,.031,.032,.032,.031,bolt,cornice)

 // 铸铁阶梯基座套筒与细长分节金属主立杆
 B(0,0,.031,.180,.180,.081,ironDark,cornice)
 B(0,0,.112,.136,.136,.428,iron,cornice)
 B(0,0,.540,.164,.164,.050,ironLight,cornice)
 B(0,0,.590,.092,.092,1.630,iron,cornice)
 B(0,0,2.220,.078,.078,1.490,iron,cornice)
 B(0,0,3.600,.106,.106,.050,ironLight,cornice)

 // 小弯曲鹅颈挑臂（向 +z 拱起，最高外缘 y=4.04）
 const neck=[
  [0,3.690],[.022,3.815],[.095,3.930],[.205,3.996],
  [.335,4.014],[.465,3.992],[.588,3.926],[cz,3.845]
 ]
 for(let k=0;k<neck.length-1;k++){
  overheadBar(0,neck[k][0],neck[k][1],0,neck[k+1][0],neck[k+1][1],.052,iron)
 }

 // 伞盖顶箍与三层退台深色圆伞盖（宽 .64，顶面可积雪）
 B(0,cz,3.818,.130,.130,.054,ironDark,cornice)
 oct(cz,3.672,.64,.044,capDark,cornice)
 oct(cz,3.711,.48,.059,capMid,roof)
 oct(cz,3.765,.295,.057,capTop,roof)

 // 白色磨砂椭球形灯泡（中心 y=3.54, z=.64，直径 .325，高 .43）
 B(0,cz,3.325,.144,.144,.046,0xfff6db,bulb,.88)
 oct(cz,3.368,.260,.092,0xfff6db,bulb,.88)
 oct(cz,3.455,.325,.157,0xfff6db,bulb,.88)
 oct(cz,3.607,.276,.069,0xfff6db,bulb,.88)
 B(0,cz,3.676,.180,.180,.079,0xfff6db,bulb,.88)
}

// The two rows stop at the crossing just south of the gate. Vary the reach
// of the crowns so the white gate remains visible through the arch.
function allenLane(){
 for(let p of [
  [-6.375,-30.513,15.423,5.273,13,.249,4.93,1.302,true],
  [6.913,-31.757,16.128,5.636,10,.341,4.58,1.196,true],
  [-5.623,-39.379,16.731,5.214,11,.238,5.119,-.581],
  [5.791,-41.361,13.913,4.722,12,.387,4.963,-1.895],
  [-6.137,-49.386,17.933,5.572,17,.487,4.281,1.744],
  [6.618,-51.281,16.788,5.153,14,.591,4.646,-.866],
  [-5.894,-60.884,15.881,5.734,16,.468,5.001,.936],
  [5.476,-62.423,17.155,6.002,15,.375,5.101,-1.212],
  [-13.68,-33.63,13.721,4.947,25,.691,2.092,.671,true],
  [12.213,-34.461,12.883,4.345,19,.622,1.975,-1.245,true],
  [-15.436,-55.871,14.692,5.987,21,.416,2.287,1.774],
  [14.346,-50.227,15.288,5.349,23,.239,1.651,1.129]
 ])alumniPlane(...p)
 for(let s of duo){
  reserve(5.12*s,-46.6,5.62,40.342)
  for(let z of [-27.966,-39.191,-50.32,-61.428]){
   const x=s*3.703
   at(x,z,-s*H,allenLaneLantern)
   lamps.push([x-s*.64,3.543,z,5.266])
   soft(x,z,.731,.756,0,.696)
  }
  // Low granite kerbs with rounded corners at the crossing.
  for(let [z0,z1] of [[-27.682,-67.574],[-72.812,-97.274]]){
   let x=3.149*s
   const n=round(abs(z1-z0)/1.861)
   for(let j=0;j<n;j++){
    const t=(z1-z0)/n
    B(x,z0+(j+.5)*t,.017,.241,-t-.016,.144,tint(0x95917b,.986+.052*sin(j*1.2345)),stone)
    if(j%7===1){
     B(x-s*.324,z0+(j+.5)*t,.014,.37,.674,.019,0x595a4f)
     for(let k=-2;k<=2;k++)B(x-s*.33,z0+(j+.5)*t+.111*k,.025,.292,.053,.016,0x383937)
    }
   }
   for(let [z,v] of [[z0,1],[z1,-1]]){
    stroke(x,z,x+s*.689,z+v*.664,.017,.229,.144,0x9c9984,stone)
    stroke(x+s*.681,z+v*.66,x+s*5.469,z+v*.66,.017,.234,.144,0x928d7c,stone)
   }
  }
  // Ground cover around the trunks. Each little patch is independent of the other districts.
  for(let j=0;j<33;j++){
   const x=s*(4.11+.623*cos(j*1.962)),z=-28.3-1.181*j
   if(j%5===0||j%7===3)continue
   for(let i=0;i<5;i++){
    const a=j*.795+i*2.391
    B(x+.374*cos(a),z+.291*sin(a),.013,.333,.297,.091+.133*abs(cos(a*2.77)),tint(0x54803d,1.012+.146*sin(a)),64,.172,a)
   }
  }
 }
}


// 苏大航拍 2024 00:24/00:27。双塔底层架空，长阶抵达二层，
// 圆洞贯穿平台。保留圆洞下的通道，沿两侧都能走到草坪。
function sciencePorch(){
 const steel=0xc5c7c2,rim=0x333536,stoneC=0x86827e,trim=0xaeaca4,dark=0x4b4b4b
 const level=4.91,base=4.178,front=7.211,rear=-9.112,axis=-1.19,r=4.474
 const [cx,cz]=dot(0,axis)
 groundKeep(cx,cz,20.729,17.346)
 // Non-overlapping slabs, with a stepped, open curve under the balustrade.
 function slab(x,u,z,v){
  if(u-x<=.0002||v-z<=.0002)return
  const w=u-x,d=v-z,X=(x+u)*.5,Z=(z+v)*.5
  B(X,Z,base,w,d,.596,0x484443,6)
  B(X,Z,base+.595,w,d,level-base-.595,0x666668,126)
 }
 slab(-10.27,-r,rear,front);slab(r,10.27,rear,front)
 const n=40
 for(let j=0;j<n;j++){
  const x=r*(j*2/n-1),u=x+2*r/n,d=sqrt(max(0,r*r-((x+u)*.5)**2))
  slab(x,u,rear,axis-d);slab(x,u,axis+d,front)
 }
 function rail(x,z,u,v,height=level,l=1.361){
  const d=hypot(u-x,v-z),a=atan2(z-v,u-x),n=max(1,ceil(d/1.433))
  for(let j=0;j<=n;j++)B(lerp(x,u,j/n),lerp(z,v,j/n),height,.083,.085,l,0x8c8e8e,6)
  for(let y of [.357,.721,.996,1.307])B((x+u)*.5,(z+v)*.5,height+y,d+.033,y>1.2?.094:.052,y>1.2?.085:.047,steel,6,0,a)
 }
 const steps=44
 for(let j=0;j<steps;j++){
  const a=TAU*(j+.5)/steps,len=2*Math.tan(PI/steps)
  for(let [rad,y,thick,h,c]of [[r,base-.037,.326,.778,rim],[r,level,.405,.246,0x282c2d],
   [r+.043,level+.245,.408,.063,trim],[r,level+.773,.052,.049,steel],[r,level+1.391,.088,.077,steel]]){
   B(sin(a)*rad,axis+cos(a)*rad,y,rad*len+.034,thick,h,c,6,0,a)
  }
  if(j%2===0)B(sin(a)*r,axis+cos(a)*r,level+.256,.083,.096,1.189,0x898b8c,6,0,a)
 }
 const w=10.142,start=17.682
 for(let s of duo){
  // The front edges either side of the stair sit on four dark piers.
  for(let z of [5.727,-7.791]){
   B(s*7.284,z,-.023,.864,.924,4.292,0x76716f,stone)
   B(s*7.284,z,.042,.926,.987,.668,0x575250,stone)
   B(s*7.284,z,3.893,1.136,1.081,.334,0x535151,6)
  }
  B(s*7.294,axis,3.784,.756,15.628,.413,0x454444,6)
  B(s*7.638,front,base-.172,5.318,.274,.87,0x514b47,6)
  rail(s*5.166,front,s*10.113,front)
  rail(0,rear,s*10.121,rear)
  for(let i=0;i<3;i++){
   B(s*8.831,.833-i*3.86,4.045,.184,1.627,.139,0xffe1a3,bulb,.531)
   const [x,z]=dot(s*8.831,.833-i*3.86)
   lamps.push([x,Y+4.097,z,2.313])
  }
  for(let k=0;k<4;k++){
   const y=level+k*4.074
   // Shallow return balconies recessed between the two tower walls.
   B(s*9.638,-1.738,y-.354,1.352,4.221,.382,0xaeaead,6)
   B(s*9.568,-1.734,y+.022,.803,3.706,2.967,0x33383e,6)
   if(k)B(s*8.968,-1.749,y,.206,4.201,.953,0xa2b5b1,6)
   else{
    B(s*9.113,-1.747,y+.091,.135,2.758,2.759,0x4c5c64,121,.121)
    for(let z of [-3.147,-1.747,-.347])B(s*8.971,z,y+.023,.097,.081,2.911,steel,6)
   }
  }
 }
 // The broad entrance flight has an intermediate landing. The ground
 // remains clear on each side. The south balustrade is continuous.
 function flight(s,count,bottom,tip,w){
  const depth=abs(tip-bottom),landing=.836,step=(depth-landing)/count
  const halfway=count>>1
  for(let j=0;j<count;j++){
   const y=.081+(j+1)*(level-.081)/count
   const p=j*step+(j>halfway?landing:0),d=step+(j===halfway?landing:0)
   const z=bottom-s*(p+d*.5)
   B(0,z,-.027,w,d+.003,y+.025,j%2?0x9d9188:0xa89b8e,stone)
   B(0,z+s*(d*.5-.014),y-.057,w-.025,.066,.057,0xccc1b0,6)
   for(let t of duo)B(t*w*.5,z,-.026,.264,d+.004,y+.213,0x68615d,stone)
  }
  for(let t of duo){
   let x=t*w*.5
   const points=[[bottom,.125],[bottom-s*step*halfway,level*.521],[bottom-s*(step*halfway+landing),level*.546],[tip,level]]
   for(let j=1;j<points.length;j++){
    const [a,y]=points[j-1],[b,h]=points[j]
    const m=ceil(abs(b-a)/1.719)
    for(let i=0;i<m;i++)B(x,lerp(a,b,i/m),lerp(y,h,i/m),.111,.11,1.333,0x918e89,6)
    for(let q of [.631,1.286])overheadBar(x,a,y+q,x,b,h+q,q<1?.067:.109,steel)
   }
   B(x,tip,level,.125,.122,1.312,steel,6)
   B(x,bottom,.131,.334,.332,.448,dark,stone)
  }
 }
 flight(1,23,start,front,w)
 // 2016/11 南草坪朝北。楼下连续的黑色檐口包住东、西两组宣传栏。
 for(let j=0;j<3;j++){
  let y=level+4.073*j
  for(let s of duo){
   B(s*9.293,-6.491,y+.029,1.981,3.284,2.977,0x2f3439,6)
   B(s*8.113,-6.847,y-.312,.676,3.934,.367,0xb3b0a6,stone)
   if(j)B(s*8.113,-6.877,y+.046,.415,3.874,.714,0x9c9b95,6)
  }
 }
 B(0,rear-.064,base-.131,20.441,.266,.837,0x706159,6)
 for(let i=-6;i<=6;i++)B(i*1.538,rear-.178,base-.143,.032,.06,.841,0x534945,6)
 B(0,rear-.238,level-.121,20.431,.104,.114,0xada89b,6)

 // Thin stone rims beneath the upper glazed gallery repeat the lower span.
 for(let s of duo){
  B(0,4.33+s*.54,16.149,20.69,.243,.223,0x747977,6)
  B(0,-13.394+s*.111,16.149,20.619,.146,.212,0x7d827f,6)
 }
}
