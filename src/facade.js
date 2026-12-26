// Building details. Distinct profiles are assigned in the block where the
// building is placed. No postal photos or remote textures enter the scene.
const fired=11,stone=12,pantile=13,sash=14,curtain=15,screenWall=18,condenser=19,roofFelt=49
let glyphTable=new Map(),glyphCanvas=null
function letterSlot(ch,brush=false){
 const code=(brush?'b':'p')+ch
 if(glyphTable.has(code))return glyphTable.get(code)
 if(!glyphCanvas){
  glyphCanvas=canvas(2048,1024)
  const sheet=new T.CanvasTexture(glyphCanvas)
  sheet.magFilter=T.NearestFilter
  sheet.minFilter=T.LinearMipmapLinearFilter
  uni.tLetters.value=sheet
 }
 let n=glyphTable.size
 if(n>=512){if(DEBUG)console.warn('Letter atlas full');return -1}
 const g=glyphCanvas.getContext('2d'),x=n%32*64,z=floor(n/32)*64
 g.save()
 g.translate(x+32,z+32)
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic'
 g.font=brush?'bold 56px "KaiTi","STKaiti","Kaiti SC","Noto Serif CJK SC","SimSun",serif':'bold 53px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif'
 const m=g.measureText(ch)
 g.fillText(ch,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,57)
 g.restore()
 glyphTable.set(code,n);uni.tLetters.value.needsUpdate=true
 return n
}
// Position is the centre of a line. Each character is a separate, shallow
// panel, allowing upright vertical inscriptions on a pillar or a wall.
function lettering(x,z,y,text,length,size,c=milk,vertical=false,lit=false,brush=false){
 let chars=Array.from(text)
 chars.forEach((ch,i)=>{
  if(ch===' ')return
  let u=(i+.5-chars.length*.5)*length/chars.length,n=letterSlot(ch,brush)
  if(n<0)return
  B(x+(vertical?0:u),z,y-(vertical?u:0)-size*.5,size,.036,size,c,lit?17:16,n)
 })
}
function lineOf(n,width,action){
 let step=width/n
 for(let i=0;i<n;i++)action((i+.5-n*.5)*step,step,i)
}
function terrace(w,d,y,parapet=0xe9e2d0,deck=0x929596,lift=0,surface=roof){
 B(0,0,y-.19,w+.46,d+.46,.34,parapet,6)
 B(0,0,y+.15,w-.58,d-.58,.13,deck,surface)
 edges(w,d,(l,i)=>B(0,-.13,y+.12,l,.43,.69,parapet,6))
 if(lift&&min(w,d)>5){
  at((w*.31)*Math.sign(lift),-d*.19,0,()=>{
   let a=min(7,w*.22),b=min(4.8,d*.46)
   B(0,0,y+.27,a,b,2.22,parapet,stone)
   B(0,b/2+.017,y+.69,a*.72,.14,1.24,ink,screenWall)
   B(0,0,y+2.46,a+.31,b+.42,.25,tint(parapet,1.12),5)
  })
 }
}
function steps(w,depth,h,count=6,col=0xc9c3b8){
 let u=depth/count
 for(let j=0;j<count;j++){
  let t=h*(1-j/count)
  B(0,(j+.5)*u,0,w,u+.02,t,tint(col,1-.029*(j%2)),stone)
 }
}
function solarTubes(w,n=4){
 lineOf(n,w,(x,step)=>{
  B(x,0,0,step*.91,2.8,.55,0x717c89,6)
  for(let i=0;i<3;i++)B(x,.82-.88*i,.53+.26*i,step*.87,.86,.27,[0x42789b,0x5391a8,0x376b88][i],5)
  B(x,-1.49,1.07,step*.92,.64,.72,0xe8e3d8,6)
 })
}
function verticalPiers(w,n,y,h,b,d,c,kind=stone){
 for(let j=0;j<=n;j++)B(w*(j/n-.5),0,y,b,d,h,c,kind)
}
// A stepped arch in a plane. The upper surface closes flush against the spandrel.
function vault(w,h,depth,c,k=stone,n=7){
 for(let i=0;i<n;i++){
  let a=w*.5*(1-sqrt(1-((i+.5)/n)**2))
  for(let s of duo)B(s*(w-a)*.5,0,h*i/n,a+.012,depth,h/n+.012,c,k)
 }
}
function archTrim(w,r,band,d,c,kind=stone,segments=11){
 const a=w/2
 for(let i=0;i<segments;i++){
  let t=(i+.5)/segments
  let inner=a*sqrt(max(0,1-((t*(r+band))/r)**2)),outer=(a+band)*sqrt(max(0,1-(i/segments)**2))
  for(let s of duo)B(s*(outer+inner)*.5,0,(r+band)*i/segments,outer-inner+.033,d,(r+band)/segments+.019,c,kind)
 }
}
function gateGlass(w,h,d=.39,c=0x355566,frame=0x999e98,n=4){
 B(0,0,0,w,d,h,c,curtain,.796)
 B(0,d*.5,h*.78,w,.12,.16,frame)
 for(let i=0;i<=n;i++)B((i/n-.5)*w,d*.5,0,.108,.128,h,frame)
 for(let s of duo)B(s*.235,d*.5+.093,h*.32,.062,.13,h*.3,0xe0d2ac,6)
}
function wallSign(x,z,y,txt,span,h,paint=0x6a3528,letter=milk,glow=true){
 B(x,z,y,span,.38,h,paint,6)
 lettering(x,z+.21,y+h*.5,txt,span*.90,min(h*1.04,span/txt.length),letter,false,glow)
}
function frieze(w,d,y,h,c,kind=fired){
 edges(w,d,l=>B(0,.08,y,l+.34,.28,h,c,kind))
}
function acUnits(x,z,y,n,f=3.6){
 for(let i=0;i<n;i++)B(x,z,y+i*f,1.29,.61,.87,0xf2eee2,condenser)
}
function glazedBay(w,h,n,c=0x3c6676,trim=0xb3bbb7,floors=1){
 B(0,.061,0,w,.35,h,c,curtain,.25)
 verticalPiers(w,n,0,h,.16,.66,trim)
 for(let j=1;j<floors;j++)B(0,.28,h*j/floors-.27,w,.13,.5,trim)
}
// Triangular gable that reads clearly against a roof even from a walking camera.
function gable(w,d,y,h,c,edge,ridge,steps=8){
 let dz=h/steps
 for(let i=0;i<steps;i++){
  let a=w*(1-(i+.31)/steps)
  B(0,0,y+i*dz,a,d,dz+.022,c,fired)
  for(let s of duo)B(s*a*.5,0,y+i*dz,w/(2*steps)+.52,d+1.34,dz+.32,edge,pantile,1)
 }
 B(0,0,y+h,1.22,d+1.65,.58,ridge,5)
}

// wall, stair bay, guard rail, window, top, exposure of galleries, roof rise
const housing={
 gardenCourt:[0xf6f1e3,0xada994,0xd6c6b2,0x3f5559,0x655f53,'ac',1.39],
 gallery:    [0xf6f5eb,0x989ea2,0xf7f6ed,0x4d646f,0x686e6c,'gallery',0],
 qianZhuang: [0xf8f7ef,0xd6d6cd,0xf7f8f4,0x526469,0x696e6c,'pair',0],
 graduate:   [0xf2f2e9,0x929da1,0x8b9595,0x455f70,0x535864,'ac',1.7],
 oldSeven:   [0xeee9da,0xd6cfb9,0xeae5cf,0x35484f,0x5f6060,'ac',2.05],
 westCourt:  [0xf1e8d9,0xaba693,0xebe8d5,0x3d5766,0x8d6860,'ac',1.21],
 track:      [0xe9e9df,0x8d9994,0xe0e4de,0x465764,0x746d64,'gallery',0],
 eastRows:   [0xf1e9d5,0xacae9e,0xc7c4ba,0x416574,0x777c76,'pair',0],
 visiting:   [0xf2e2cf,0x9a7261,0xf4efe5,0x416878,0x7b746c,'bay',1.89],
 riverside:  [0xeeebdf,0x788787,0xd3ddd7,0x496978,0x6b6e68,'ac',0],
 textile:    [0xe0d8c9,0xb2664e,0xe5ded4,0x465c6c,0x91503f,'bay',2.59],
 annex:      [0xe7e2d1,0x988975,0xf1e6d7,0x40576c,0x735a4d,'ac',2.09],
 westHall:   [0xe2e5df,0xa09c91,0xe0e1d8,0x354d58,0x8e8472,'gallery',3.29],
 eastHall:   [0xf4f1e6,0xaaa494,0xe9e8df,0x4c686a,0x908875,'bay',3.47],
 phase2:     [0xe1dfd9,0xb76242,0xd3ccc1,0x3e5963,0x918372,'gallery',2.69],
 faculty:    [0xe9e6d8,0x8b826d,0xb6997c,0x465e6a,0x73736a,'pair',2.21],
 canal:      [0xf4f4ed,0x505258,0xf6f6ee,0x314758,0x404049,'grid',3.72],
 southCourt: [0xf6f5ef,0x52545a,0xfafaf4,0x354b51,0x444149,'grid',3.7]
}
function hallResidence(w,d,f,style,o){
 const [face,shaft,rail,glass,top,mode,rise]=housing[style]
 let F=o.F||3.48,h=F*f+.65,z=d/2
 let n=max(3,round((w-1.9)/(style==='gardenCourt'?4.08:4.44))),dx=(w-1.73)/n
 const strip=mode==='gallery',grid=mode==='grid',ac=mode==='ac',long=site===1&&f===5
 const id=spots[part-1].id,shift=Array.from(id).reduce((v,c)=>v+c.charCodeAt(0),0)
 const stepX=style==='gallery'?w*.34:style==='phase2'?-w*.33:grid?w*.36:0
 const doorAt=grid?-w*.34:stepX
 const lower=style==='gardenCourt'?0xb9b19c:shaft
 cover(0,0,w,d)
 B(0,0,0,w+.23,d+.27,.97,lower,stone)
 B(0,0,.95,w,d,h-.95,face,style==='textile'?fired:stone)
 for(let s of duo){
  let front=s>0,open=front&&!ac
  at(0,z*s,front?0:PI,()=>{
   for(let j=0;j<f;j++){
    let y=.56+F*j
    if(open&&strip||open&&grid){
     B(0,.064,y+.27,w-1.32,.27,2.76,0x646d6b)
     B(0,.68,y,w-.48,1.76,.234,rail,6)
     B(0,1.34,y+.11,w-.51,.26,.94,grid?0x435356:rail,grid?screenWall:6)
     B(0,1.36,y+1.11,w-.35,.29,.17,rail)
    }
    lineOf(n,w-1.73,(x,dx,i)=>{
     let pair=mode==='pair'&&i%3!==1,balc=open&&!strip&&!grid&&(mode==='bay'||pair)
     let num=(shift+17*i+11*j+(front?0:3))%23,t=num/23
     let ratio=ac?.49:grid?.79:.633
     B(x,.172,y+(open?.51:.82),dx*ratio,.27,open?2.43:1.96,tint(glass,.915+t*.175),sash,t)
     if(balc&&j>0){
      let thick=mode==='pair'?.96:.76
      B(x,.66,y-.06,dx+.04,1.53,.24,rail,6)
      B(x,1.32,y+.18,dx,.23,thick,rail,6)
      B(x+dx*.44,.72,y+.14,.24,1.31,thick,rail)
      B(x,1.37,y+thick+.14,dx+.03,.31,.13,shaft)
     }
     if(j&&open&&(balc||strip||grid)&&num%7===0){
      let cloth=[0xe6b754,0xb8d3d4,0xc6a796,0x5e8590,0xe1e2db,0x707b9d][(i+2*j+shift)%6]
      B(x-.43,1.52,y+.75,1.08,.12,.94,cloth,6)
      B(x+.51,1.51,y+1.19,.57,.1,.52,0xe9e7d7)
     }
     if(ac&&front)B(x,.29,y+.61,dx*.53+.28,.56,.2,0xe3e2d4,6)
    })
    if(!front&&(long||grid||style==='eastRows'||style==='riverside'))B(0,.21,y+F-.05,w+.2,.52,.28,tint(face,1.06),6)
   }
   if(ac||!front&&o.ac){
    for(let k=0;k<n;k+=2){
     let x=(k-(n-2)*.5)*dx
     acUnits(x,.52,.67+(shift%2?.31:1.08),f,F)
     if(ac)B(x+.81,.18,0,.107,.29,h,shaft)
    }
   }
   if(open&&grid)at(0,1.01,0,()=>verticalPiers(w-1.36,n,.53,h-.35,.49,1.49,face))
   if(open&&strip){
    let count=floor(n*.5)
    at(0,1.01,0,()=>verticalPiers(w-.91,max(2,count),.54,h-.47,.31,1.11,face))
    B(0,.73,h-.28,w+.14,1.94,.43,face,6)
   }
   if(!front||grid||style==='phase2'||style==='gallery'){
    let t=front?stepX:-stepX,u=grid?4.8:min(4.57,w*.171)
    B(t,.69,.18,u,front?1.76:1.01,h+.17,shaft,stone)
    B(t,front?1.61:1.24,1.49,u*.41,.16,h-2.24,glass,curtain,.74)
    for(let k=1;k<f;k++)B(t,front?1.69:1.31,k*F+.54,u*.55,.21,.49,face)
    if(!front)B(t,.83,h-.22,u+.4,1.99,.41,rail,6)
   }
   if(front&&!o.noEntry){
    let a=grid||style==='gallery'||style==='phase2'?1.77:strip?1.48:.38
    at(doorAt,a,0,()=>{
     B(0,-.07,0,4.01,.68,3.52,lower,stone)
     B(0,.38,.12,2.99,.31,3.11,0x344c52,sash,.27)
     B(0,.47,3.21,5.61,2.43,.36,rail,6)
     B(0,.71,0,4.4,1.84,.29,0xc5bdab,6)
    })
   }
  })
  at(w*.5*s,0,H*s,()=>{
   if(long||grid){
    B(0,.05,.69,d,.18,h-.74,grid?face:shaft,stone)
    if(long)for(let j=0;j<=f;j++)B(0,.23,.52+j*F,d+.61,.47,.32,milk,6)
    else for(let i of duo){
     B(i*d*.435,.1,.66,1.18,.47,h-.5,shaft)
     for(let j=0;j<f;j++)B(i*1.39,.18,j*F+1.5,.82,.19,1.98,glass,sash,.35)
    }
   }else if(style==='gardenCourt'||style==='textile'){
    for(let j=0;j<f;j++)B(0,.11,j*F+1.54,1.54,.22,1.92,glass,sash,j%3*.315)
   }else{
    B(0,.08,.63,d*.35,.29,h-.51,shaft,stone)
    B(0,.25,1.76,d*.141,.21,h-3.05,glass,curtain,.36)
   }
   if(w>20&&style!=='oldSeven'&&!grid&&style!=='faculty'){
    const label=spots[part-1].name.replace('宿舍','').replace('公寓','')
    if(label.length<=6)wallSign(-s*d*.244,.42,h*.65,label,min(4.72,d*.49),1.84,0x3e6a72,milk,false)
   }
  })
 }
 if(grid||long){
  // Contrasting gable ends and, on the second phase, red stairwell spines.
  B(0,0,h-.19,w+.59,d+.81,.53,face,6)
  at(0,0,H,()=>gable(d+.16,w,h+.34,rise,grid?0xf3f2ea:face,top,tint(top,1.33),5))
  for(let s of duo)B(w*.502*s,0,h+.79,.51,3.97,1.23,0x424950,screenWall)
  if(style==='phase2')B(-w*.33,0,h-.85,3.87,d+.81,2.56,shaft,fired)
 }else if(rise)hip(w+1.34,d+1.47,h+.49,rise,top,style==='oldSeven'?.1:.55,4)
 else{
  terrace(w,d,h,face,top,shift%2?1:-1)
  if(w>29)at(-w*.081,-d*.12,0,()=>solarTubes(w*.321,3),h+.28)
 }
}
// 饮食服务中心 2025.10 的北区第六食堂。按平开门比例定宽，
// 官方图没有标方向。结合长轴、入口右侧的墙角和西面道路，门头暂放在西端。
function northSixHall(){
 const w=46.672,d=20.18,h=9.285,x=w*.5,z=d*.5
 const white=0xf2ece3,light=0xe9e5df,grey=0xa2a4a5,alu=0xc8cdcc,ink=0x3c484c
 const ledge=0xd0ccc4,glass=0x3f5761,deck=0x45444a
 cover(0,0,w,d)
 B(0,0,0,w+.148,d+.154,.478,0x9d9585,stone)
 B(0,0,.461,w,d,h-.456,white,wall)
 B(0,0,h-.531,w+.116,d+.114,.541,grey,cornice)
 B(0,0,h+.009,w-.264,d-.24,.126,deck,roofFelt)
 for(let s of duo){
  B(0,s*(z-.082),h,w+.129,.237,.255,0x86878a,roof)
  B(s*(x-.096),0,h,.278,d-.478,.255,0x8b8d90,roof)
 }
 // 楼的长边是两行餐厅窗和一段厨房百叶。竖向划分和后门按窗跨推定。
 for(let s of duo)at(0,s*z,s>0?0:PI,()=>{
  B(0,.064,4.551,w-.124,.146,.252,0xddd9cc,cornice)
  B(0,.057,8.438,w+.028,.145,.086,0xdedcd6)
  const step=4.437
  for(let j=0;j<10;j++){
   const u=step*(j-4.5)
   let back=s<0?j<=2:j>=8
   for(let k=0;k<2;k++){
    let y=k*4.07
    if(k===0&&((s>0&&j===3)||(s<0&&j===1))){
     B(u,.08,.098,3.043,.236,3.347,s>0?0x334448:0x6f7573,s>0?curtain:screenWall,.377)
     for(let i of [-1,0,1])B(u+i*1.497,.244,.126,.104,.118,3.357,alu)
     B(u,.239,2.71,3.073,.115,.123,alu)
     B(u,.815,3.598,4.162,1.775,.188,0x959b9a,cornice)
     B(u,.677,0,3.777,1.491,.139,0xbab9b0,stone)
     continue
    }
    B(u,.083,y+.998,3.515,.208,2.511,back?0x778280:glass,back?screenWall:sash,.218+((k*3+j*7+s+9)%11)*.053)
    B(u,.157,y+.894,3.726,.378,.124,ledge,cornice)
    if(s<0&&k&&j%3===1)B(u+.88,.37,y+.091,1.244,.76,.728,0xdadad2,condenser)
   }
   if(j<9)B(u+step*.5,.113,.48,.451,.259,8.244,light,stone)
  }
 })
 at(x,0,H,()=>{
  for(let j=0;j<4;j++)for(let f=0;f<2;f++)B((j-1.5)*4.678,.139,1.451+4.083*f,3.644,.303,1.953,j===0?0x647377:glass,j===0?screenWall:sash,.324+.071*j)
  B(0,.135,4.517,d,.319,.218,0xe9dfcb,cornice)
 })
 // 灰框内的细肋板、深色竖排校训、校徽及一排白色校园剪影。
 at(-x,0,-H,()=>{
  for(const y of [2.015,5.586,8.49])B(0,.035,y,d-.044,.089,.046,0xb6b4ac)
  at(-1.792,0,0,()=>{
   cover(0,.937,6.381,2.116,0,.52)
   B(0,.416,4.889,5.598,.876,5.164,0xc3c8c6)
   for(let side of duo){
    B(3.053*side,.75,4.568,.48,1.532,5.719,grey,stone)
    B(2.573*side,.467,.018,.342,.947,4.779,0xb2b2ae,stone)
   }
   B(0,.746,10.013,5.718,1.565,.364,grey,cornice)
   B(0,.764,10.361,6.594,1.59,.089,0xb8bcba,roof)
   for(let i=0;i<33;i++)B(-2.706+i*.124,.894,5.163,.071,.116,4.807,i%3?0xd2d6d4:0xdde1de)
   B(2.127,.914,5.091,1.348,.18,4.923,0xbabfbc)
   for(const y of [7.224,9.187])B(2.118,1.014,y,1.396,.029,.024,0x8d9592)
   for(let i=-2;i<3;i++){
    let span=sqrt(1-i*i/7.3)
    B(2.123,1.094,8.379+i*.169,.798*span,.048,.169,0xe9e8e3)
    if(abs(i)!==2)B(2.123,1.125,8.415+i*.162,.573*span,.036,.134,0xacaaa2)
   }
   B(2.123,1.158,8.412,.269,.027,.163,0xf0ebe0)
   lettering(2.126,1.073,7.794,'苏州大学',1.141,.298,ink,false,false,true)
   B(2.132,1.03,7.506,.949,.036,.053,0x737672)
   lettering(.716,1.032,7.87,'養天地正氣',1.951,.415,0x252a32,true,false,true)
   lettering(.039,1.032,6.933,'法古今完人',1.941,.412,0x252a32,true,false,true)
   B(0,1.04,4.808,6.065,1.14,.286,0x9b9e9e,cornice)
   for(let i of duo)B(i*1.367,1.124,4.753,.244,.261,.063,0xf9e8c7,bulb,.738)
   for(const [u,width,height]of [[-2,.987,.315],[-1.367,.282,.497],[-.716,.529,.381],[-.31,.259,.17],[.308,.495,.125],[.723,.223,.197]]){
    B(u,1.156,5.063,width,.165,height,0xf7f6f0,cornice)
    B(u,1.156,5.057+height,width+.059,.186,.068,0xf8f7ee,cornice)
   }
   for(let i=0;i<5;i++)B(-2.353+i*.225,1.254,5.134,.096,.058,.127,0x949a96)
   B(-1.363,1.164,5.602,.168,.164,.181,milk)
   // 绿底门楣，下方有五格高窗，铝合金外开扇。
   B(0,.486,3.629,4.876,.777,1.071,0x367c49,cornice)
   lettering(-.465,.929,4.174,'北区第六食堂',3.458,.472,0xf5f9ed,false,true)
   B(1.804,.894,3.775,.95,.075,.1,0xb2ce64)
   B(0,.154,.118,4.849,.362,3.538,0x35464f,curtain,.707)
   for(let i=-2;i<=3;i++)B((i-.5)*.944,.374,.139,.07,.111,3.47,alu)
   B(0,.399,2.517,4.798,.128,.095,alu)
   B(0,.405,3.544,4.822,.125,.081,alu)
   for(let [i,a] of [[-2,.259],[-1,.222],[0,.19],[2,-.147]]){
    at(.945*i,.866,a,()=>{
     B(0,0,.217,.079,.881,2.241,0x5e7476,pane,.461)
     for(let r of duo)B(0,.426*r,.134,.077,.062,2.412,alu)
     for(let t of [.155,2.444])B(0,0,t,.087,.919,.081,alu)
    })
   }
   B(0,.922,.007,5.564,1.938,.14,0xc7c5bd,stone)
  })
  // 公告栏和沿墙长水池，水槽前留出通行带。
  cover(4.394,.808,6.16,1.621,0,.354)
  B(1.567,.886,.017,.521,.636,1.013,0x245e9a)
  B(1.567,.885,1.029,.542,.659,.146,0x354d70)
  B(1.566,1.214,.452,.174,.038,.249,0xe3e4d8)
  for(let s of duo)B(4.993+1.549*s,.492,.058,.112,.139,2.835,0x645d4f)
  B(4.993,.493,1.103,3.107,.168,1.581,0x64655b)
  B(4.993,.587,1.17,2.965,.059,1.387,0xe7e4d6)
  B(3.966,.639,1.203,.812,.066,1.284,0x2a557e)
  B(5.481,.643,2.214,1.943,.062,.283,0xac4d48)
  B(5.381,.631,1.326,1.583,.083,.689,0xa1b2a8)
  B(4.993,.611,2.923,3.686,.975,.097,0x8b8d85,roof)
  B(4.611,1.076,.704,5.148,.658,.211,0xb7bbb9)
  for(let i=0;i<5;i++){
   B(2.222+1.19*i,1.15,.038,.065,.107,.687,0x969796)
   if(i<4)B(2.712+1.231*i,.902,.898,.091,.206,.154,0x918d83)
  }
 })
}

// 独墅湖七八食堂：弧形玻璃幕墙、砖红腰带、两根圆白柱、巨型白色数字7门框、白匾红字「独墅湖七食堂」及低层三层配楼
function sevenHall(){
 const stoneWhite=0xeee9dd,stoneTrim=0xf7f3ea,stoneGrey=0xd9d5cc
 const brickBand=0xb35a40,brickDark=0x9a4933,dripDark=0x585f66,roofDeck=0x8d949a
 const curtainBlue=0x4e7086,curtainDeep=0x375567,aluMullion=0xcfd6da,spandrelCol=0x7f8f9b
 const signBg=0xede9df,signRed=0xd83b38,colBase=0x393f45

 // 地面树障覆盖：66x24主楼体 + 前侧弧形雨篷与踏步区（不超 z+14）
 cover(0,-0.9,66.4,22.6)
 cover(0,11.4,31.6,5.2)

 // 局部辅助：沿圆心 (0, cz) 绘制圆弧折段（奇偶微偏避免相邻段共面闪烁）
 const cz=-40.65
 function arcBar(r,w,h,y,n,tMax,c,kind,vFn,overlap=1.02){
  let dt=(2*tMax)/n
  for(let i=0;i<n;i++){
   let t=-tMax+(i+.5)*dt,segW=2*r*Math.tan(dt*.5)*overlap+.02
   let eps=(i%2)*.004
   let v=vFn?vFn(i):0
   B(sin(t)*r,cz+cos(t)*r,y+eps,segW,w,h-eps*2,c,kind,v,t)
  }
 }

 // 1. 弧形入口三级踏步与门廊平台 (最高处 z<13.85, 抬高0.54)
 arcBar(54.25,.50,.18,0,9,.265,0xcac6be,stone,null,1.03)
 arcBar(53.78,.54,.36,0,9,.265,0xd2cec6,stone,null,1.03)
 arcBar(52.40,2.50,.54,0,9,.285,0xdad6ce,stone,null,1.04)
 B(0,9.10,0,30.8,3.2,.54,0xdad6ce,stone)

 // 2. 两根圆白柱（8段圆柱环 + 深灰柱础，立于弧形檐口下方）
 for(let s of duo){
  let tc=s*.146,cx=sin(tc)*52.82,czCol=cz+cos(tc)*52.82
  ring(cx,czCol,.54,.50,.40,.34,colBase,stone,8)
  ring(cx,czCol,.88,.46,.36,4.22,0xede8de,stone,8)
  ring(cx,czCol,4.96,.51,.40,.14,stoneTrim,cornice,8)
 }

 // 3. 一层退凹弧形玻璃幕墙与挑檐吊顶 (y0.54..5.10)
 // 退凹弧形玻璃与竖向铝框
 const g1N=9,g1T=.285,g1R=50.75,g1Dt=(2*g1T)/g1N
 for(let i=0;i<g1N;i++){
  let t=-g1T+(i+.5)*g1Dt,sw=2*g1R*sin(g1Dt*.5)-.04
  B(sin(t)*g1R,cz+cos(t)*g1R,.64,sw,.28,4.34,curtainDeep,curtain,.42+((i*3)%5)*.10,t)
 }
 for(let i=0;i<=g1N;i++){
  let t=-g1T+i*g1Dt
  B(sin(t)*(g1R+.08),cz+cos(t)*(g1R+.08),.54,.18,.34,4.52,aluMullion,0,0,t)
 }
 arcBar(g1R+.08,.32,.14,.54,g1N,g1T,0x7d848a,cornice,null,1.02)
 // 门廊顶部深灰吊顶与嵌入式筒灯
 arcBar(52.10,2.95,.22,4.96,9,.295,0x636a70,cornice,null,1.04)
 for(let i=-2;i<=2;i++){
  let tl=i*.092
  B(sin(tl)*52.25,cz+cos(tl)*52.25,4.90,.56,.38,.06,0xfff2cf,bulb,.92,tl)
 }
 // 弧形门廊两侧退凹收口红砖墙（平滑衔接弧形柱廊与两侧翼楼）
 for(let s of duo)B(s*15.55,8.85,.54,1.10,2.20,4.62,brickBand,fired)

 // 4. 白色巨型数字「7」门框与玻璃平开门 (坐落于两根圆白柱之间)
 // 数字7上横梁与前缘立体嵌框
 B(.50,10.74,3.58,9.80,.62,.94,0xe6e0d3,stone)
 B(.50,11.06,4.42,9.84,.08,.10,stoneTrim,cornice)
 B(.50,11.06,3.58,9.84,.08,.10,stoneTrim,cornice)
 B(-4.35,11.06,3.58,.12,.08,.94,stoneTrim,cornice)
 // 数字7右斜竖腿（7级像素台阶沿 y 下降并向左倾斜，呈现鲜明数字7轮廓）
 const legSteps=7,legH=3.04/legSteps
 for(let i=0;i<legSteps;i++){
  let ly=3.58-(i+1)*legH,lx=4.55-i*.215
  B(lx,10.74,ly,1.62,.62,legH+.01,0xe6e0d3,stone)
  B(lx+.76,11.06,ly,.11,.08,legH+.01,stoneTrim,cornice)
  B(lx-.76,11.06,ly,.11,.08,legH+.01,stoneTrim,cornice)
 }
 // 巨型7门框内的六扇玻璃平开门与亮窗
 B(-.82,10.42,.56,6.50,.24,3.02,0x27404e,curtain,.82)
 B(-.82,10.56,2.68,6.56,.20,.14,aluMullion)
 for(let i=0;i<=6;i++)B(-4.07+i*1.083,10.56,.56,.11,.20,3.02,aluMullion)
 // 中央一扇微开的平开门与门把手
 at(-.82,10.82,.35,()=>{
  B(0,0,.58,.08,.92,2.08,aluMullion)
  B(0,0,.68,.04,.74,1.86,0x4a6b7d,pane,.5)
 })
 for(let hx of [-2.05,.38])B(hx,10.68,1.38,.06,.12,.52,0xd8d0be)

 // 5. 白匾红字「独墅湖七食堂」（切向实体背板无缝嵌入弧面，无悬空）
 B(0,12.18,5.16,17.80,1.24,2.20,signBg,stone)
 // 白匾四周微凸线脚边框
 B(0,12.82,7.26,18.00,.14,.14,stoneTrim,cornice)
 B(0,12.82,5.12,18.00,.14,.14,stoneTrim,cornice)
 for(let s of duo)B(s*8.93,12.82,5.12,.14,.14,2.28,stoneTrim,cornice)
 // 白匾左侧校徽（红环白底蓝芯，呼应实拍）
 B(-5.75,12.83,5.68,1.24,.06,1.24,0xb83539,cornice)
 B(-5.75,12.86,5.80,1.00,.05,1.00,0xf8f6f0)
 B(-5.75,12.89,5.96,.68,.05,.68,0x364d70)
 B(-5.75,12.91,6.12,.36,.05,.36,0xebe7de)
 // 红色正体「独墅湖七食堂」（仅七食堂，不加八食堂文字）
 lettering(1.25,12.86,6.28,'独墅湖七食堂',10.6,1.46,signRed,false,true,false)

 // 6. 连续砖红腰带（弧肩衔接 + 两侧翼楼 + 东西北立面，y5.15..7.35）
 // 白匾左右两侧的弧形砖红肩段
 for(let s of duo){
  for(let i=0;i<3;i++){
   let t=s*(.168+(i+.5)*.048),r=52.95,sw=2*r*Math.tan(.024)*1.04+.04
   let eps=(i%2)*.004
   B(sin(t)*r,cz+cos(t)*r,5.16+eps,sw,.65,2.20-eps*2,brickBand,fired,0,t)
   B(sin(t)*(r+.06),cz+cos(t)*(r+.06),5.06+eps,sw,.72,.12,dripDark,cornice,0,t)
  }
 }

 // 7. 二三层圆弧蓝灰玻璃幕墙与弧形挑檐 (y7.36..15.35, 10段平滑圆弧)
 const g2N=10,g2T=.306,g2R=52.85,g2Dt=(2*g2T)/g2N
 for(let i=0;i<g2N;i++){
  let t=-g2T+(i+.5)*g2Dt,sw=2*g2R*sin(g2Dt*.5)-.03
  let vx=.22+((i*3)%5)*.14,vx3=.18+((i*4+2)%5)*.13
  // 二层与三层弧面玻璃
  B(sin(t)*g2R,cz+cos(t)*g2R,7.40,sw,.34,3.45,curtainBlue,curtain,vx,t)
  B(sin(t)*g2R,cz+cos(t)*g2R,11.15,sw,.34,3.50,curtainBlue,curtain,vx3,t)
  // 二三层层间深铝腰线
  B(sin(t)*(g2R+.06),cz+cos(t)*(g2R+.06),10.82+(i%2)*.004,sw+.08,.44,.36,spandrelCol,cornice,0,t)
 }
 // 圆弧幕墙竖向亮铝立挺
 for(let i=0;i<=g2N;i++){
  let t=-g2T+i*g2Dt
  B(sin(t)*(g2R+.10),cz+cos(t)*(g2R+.10),7.36,.20,.42,7.32,aluMullion,0,0,t)
 }
 // 圆弧屋面挑檐与可积雪女儿墙压顶 (最高 z12.95)
 arcBar(53.20,1.25,.58,14.66,10,.31,stoneWhite,cornice,null,1.03)
 arcBar(53.24,1.35,.16,15.24,10,.31,stoneTrim,roof,null,1.03)

 // 居中后段核心体块 (x-16..+16, z-12..+7.6，完全退于一层弧形幕墙之后，无穿插)
 B(0,-2.2,0,32.0,19.6,.54,0x8d8882,cornice)
 B(0,-2.2,.54,32.0,19.6,14.12,stoneWhite,stone)
 B(0,-2.2,14.66,31.4,19.0,.28,roofDeck,roof)
 // 二三层弧厅内衬黑灰背腔与弓形屋面（衔接矩形核心与圆弧幕墙）
 B(0,8.65,7.36,28.8,2.10,7.28,0x2f3a44)
 arcBar(50.35,4.90,.30,14.66,9,.295,roofDeck,roof,null,1.05)

 // 左右对称两翼：中翼 (|x|16..28.8, z-12..+9.8) + 端头微退台 (|x|28.8..33, z-11.6..+9.3)
 for(let s of duo){
  // 中翼主体（前端 z+9.8 与弧形肩部无缝衔接）
  B(s*22.4,-1.1,0,12.8,21.8,.54,0x8d8882,cornice)
  B(s*22.4,-1.1,.54,12.8,21.8,4.62,brickBand,fired)
  B(s*22.4,-1.1,5.16,12.92,21.96,2.20,brickBand,fired)
  B(s*22.4,-1.1,7.36,12.8,21.8,7.30,stoneWhite,stone)
  B(s*22.4,-1.1,14.66,12.2,21.0,.28,roofDeck,roof)

  // 端头微退台体块（降低0.34并略内收，增强三层低层配楼层次）
  B(s*30.9,-1.15,0,4.2,20.9,.54,0x8d8882,cornice)
  B(s*30.9,-1.15,.54,4.2,20.9,6.82,brickDark,fired)
  B(s*30.9,-1.15,7.36,4.2,20.9,6.98,stoneGrey,stone)
  B(s*30.9,-1.15,14.34,3.8,20.2,.26,roofDeck,roof)

  // 正面中翼窗带、砖红腰带线条与竖向白肋
  B(s*22.4,9.90,5.06,12.9,.32,.14,dripDark,cornice)
  B(s*22.4,9.92,7.32,12.9,.36,.18,stoneTrim,cornice)
  B(s*22.4,9.88,1.15,10.2,.24,3.15,curtainDeep,sash,.55)
  B(s*22.4,9.88,7.95,11.2,.24,2.55,curtainBlue,curtain,.48)
  B(s*22.4,9.88,11.35,11.2,.24,2.55,curtainBlue,curtain,.36)
  B(s*22.4,9.96,10.68,12.6,.34,.24,stoneTrim,cornice)
  for(let px of [16.5,20.4,24.4,28.3])B(s*px,9.96,7.36,.44,.42,7.30,stoneTrim,stone)
  B(s*30.9,9.36,7.95,2.6,.22,5.85,curtainBlue,sash,.30)
  B(s*31.9,9.42,7.36,.52,.36,6.98,brickBand,fired)
  B(s*29.9,9.42,7.36,.46,.36,6.98,stoneTrim,stone)
  // 端头退台一层侧辅助门与小雨篷
  B(s*30.9,9.36,.10,2.4,.24,3.15,curtainDeep,curtain,.64)
  B(s*30.9,9.95,3.30,3.2,1.35,.26,stoneTrim,cornice)
  B(s*30.9,9.95,3.56,3.28,1.42,.08,0xb0b6bc,roof)

  // 左右两侧山墙 (±x, 位于 x±33.0)
  at(s*33.0,-1.15,s*H,()=>{
   B(0,.10,1.25,14.6,.22,2.80,curtainDeep,sash,.42)
   B(0,.16,5.16,20.9,.30,2.20,brickBand,fired)
   B(0,.22,7.32,21.1,.34,.18,stoneTrim,cornice)
   B(0,.10,7.95,16.2,.22,2.50,curtainBlue,curtain,.45)
   B(0,.10,11.35,16.2,.22,2.45,curtainBlue,curtain,.32)
   for(let sx of [-6.4,0,6.4])B(sx,.18,7.36,.46,.36,6.98,stoneTrim,stone)
   for(let sx of [-9.2,9.2])B(sx,.18,7.36,.68,.38,6.98,brickBand,fired)
  })
 }

 // 9. 背面立面 (-z, 宽66, 三层窗带、砖红腰带、后勤卸货雨篷与空调外机)
 at(0,-12.0,PI,()=>{
  B(0,.16,5.16,57.6,.30,2.20,brickBand,fired)
  B(0,.22,7.32,57.8,.34,.18,stoneTrim,cornice)
  B(0,.22,10.72,57.4,.30,.20,stoneTrim,cornice)
  for(let i=0;i<6;i++){
   let rx=-23.5+i*9.4
   B(rx,.10,7.95,7.6,.22,2.50,curtainBlue,curtain,.32+(i%3)*.18)
   B(rx,.10,11.35,7.6,.22,2.50,curtainBlue,curtain,.24+((i+1)%3)*.18)
   if(i!==2&&i!==3)B(rx,.10,1.35,7.0,.22,2.65,i%2?0x505a62:curtainDeep,i%2?screenWall:sash,.40)
  }
  for(let i=0;i<=6;i++)B(-28.2+i*9.4,.18,7.36,.48,.36,7.30,stoneTrim,stone)
  // 背面居中厨房后勤入口、卷帘百叶与卸货雨篷
  B(0,.10,.10,11.6,.24,3.45,0x49535c,screenWall)
  B(0,1.05,3.62,13.4,2.10,.34,stoneTrim,cornice)
  B(0,1.05,3.96,13.5,2.18,.10,0xa8afb5,roof)
  for(let sx of [-6.0,6.0])B(sx,1.85,0,.32,.32,3.62,0x646b72)
  acUnits(-18.8,.38,1.5,2,3.4)
  acUnits(18.8,.38,1.5,2,3.4)
 })

 // 10. 屋顶女儿墙压顶、中央采光天窗与低矮机电设备（总高控制在 15.8）
 B(0,-11.78,14.66,57.8,.50,.52,stoneTrim,cornice)
 B(0,-11.78,15.18,57.9,.56,.12,0xfbf8f0,roof)
 for(let s of duo){
  B(s*22.4,9.62,14.66,13.0,.50,.52,stoneTrim,cornice)
  B(s*22.4,9.62,15.18,13.1,.56,.12,0xfbf8f0,roof)
  B(s*28.60,-1.1,14.66,.48,21.2,.52,stoneTrim,cornice)
  B(s*30.9,9.10,14.34,4.4,.44,.44,stoneTrim,cornice)
  B(s*30.9,-11.38,14.34,4.4,.44,.44,stoneTrim,cornice)
  B(s*32.80,-1.15,14.34,.48,20.9,.46,stoneTrim,roof)
 }
 // 中央采光天窗廊（呼应前弧厅，顶高 15.76）
 B(0,2.2,14.94,16.8,5.4,.64,stoneGrey,cornice)
 B(0,2.2,15.58,15.8,4.6,.18,0x557b90,curtain,.35)
 // 两侧低矮百叶机电围挡与排烟风道
 for(let s of duo){
  B(s*17.5,-3.2,14.94,8.2,5.6,.74,0xa5acb2,screenWall)
  B(s*17.5,-3.2,15.68,8.4,5.8,.10,0x8d959c,roof)
  B(s*6.2,-5.6,14.94,3.6,3.2,.68,0xc4c9cd,cornice)
  B(s*6.2,-5.6,15.62,3.74,3.34,.10,0x929aa1,roof)
 }
}
