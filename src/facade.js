// Building details. Distinct profiles are assigned in the block where the
// building is placed. No postal photos or remote textures enter the scene.
const fired=11,stone=12,pantile=13,sash=14,curtain=15,screenWall=18,condenser=19,roofFelt=49
// One 64px tile per character, shared by the four campuses.
const glyphRows=40,glyphLimit=32*glyphRows
let glyphTable=new Map(),glyphCanvas=null
function letterSlot(ch,brush=false){
 const code=(brush?'b':'p')+ch
 if(glyphTable.has(code))return glyphTable.get(code)
 if(!glyphCanvas){
  glyphCanvas=canvas(2048,64*glyphRows)
  const sheet=new T.CanvasTexture(glyphCanvas)
  sheet.magFilter=T.NearestFilter
  sheet.minFilter=T.LinearMipmapLinearFilter
  uni.tLetters.value=sheet
 }
 let n=glyphTable.size
 if(n>=glyphLimit){if(DEBUG)console.warn('Letter atlas full');return -1}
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
 const throat=-1.792,passage=5.464,lintel=3.319,span=28.902,lit=34
 // 门内沿中轴通向取餐台，暗部照明用现有的 34 号材质。
 // 校方照片未拍到的厨房和二楼仍是实墙，侧门及后场按原窗跨推定。
 B(0,0,4.571,w,d,h-4.57,white,wall)
 B(0,0,0,w+.148,d+.154,.141,0xaca99f,stone)
 B(-x+span*.5,0,.139,span,d-.4,.036,0x878987,lit)
 // 纵横两组细分缝，室内地砖不用室外积雪材质。
 for(let n=1;n<26;n++)B(-x+1.131*n,0,.166,.024,d-.724,.012,0x777b77,lit)
 for(let n=-8;n<=8;n++)B(-x+span*.5,1.131*n,.164,span-.291,.025,.017,0x767b77,lit)
 B(span*.5,0,.14,w-span,d,4.437,white)
 for(let s of duo){
  B(-x+span*.5,s*(z-.174),.137,span+.008,.348,4.441,white)
  B(0,s*(z-.119),.14,w+.112,.382,.338,0x9d9585,stone)
  const width=z-s*throat-passage/2,u=s*(z-width*.5)
  B(-x+.144,u,.137,.288,width,4.437,white)
  B(-x+.143,u,.137,.411,width-.01,.352,0x9d9585,stone)
 }
 B(x-.117,0,.14,.362,d-.121,.338,0x9d9585,stone)
 B(-x+.144,throat,lintel,.288,passage,4.58-lintel,white)
 at(-x,throat,-H,()=>{
  const lattice=0x333438,oak=0xc99869,honey=0xe3bf82,iron=0x494747
  // 照片可见中间的直通道、两排木桌和黑色方架包住的白柱。
  // 以窗跨估算桌距和灯数，不把整个后场画成就餐区。
  B(0,-span*.5,4.413,14.891,span-.45,.171,0x585551,lit)
  for(let s of duo){
   for(let j=0;j<6;j++){
    const t=-3.369-j*4.437
    const along=s*(z-.344)-throat
    if(s>0&&j===3){
     B(along,t,.169,.075,3.084,3.243,0x42545b,curtain,.356)
     for(let i=-1;i<=1;i++)B(along-.072,t+i*1.47,.17,.078,.071,3.241,alu)
     B(along-.073,t,2.669,.074,3.043,.116,alu)
    }else{
     B(along,t,1.067,.058,3.383,2.339,0x647678,sash,j%3?.485:.292)
     B(s*(z-.291)-throat,t,.941,.344,3.458,.145,0xaca99d)
    }
    B(s*4.223,t-.842,.159,.526,.519,4.282,0xd8cdb9,lit)
    if(j%2===0){
     for(let i of duo)for(let r of duo)B(4.223*s+.548*i,t-.842+.481*r,.17,.061,.061,4.341,lattice)
     for(let y of [.963,1.798,2.623,3.364,3.853,4.118]){
      for(let i of duo)B(4.223*s+.548*i,t-.842,y,.063,1.008,.064,lattice)
      B(4.223*s,t-.341,y,1.161,.068,.064,lattice)
      if(y>2.5)B(4.223*s,t-1.327,y,1.161,.068,.064,lattice)
     }
     B(s*4.223,t-.337,2.069,1.099,.044,.559,0xefe5ca,lit)
     B(s*4.223,t-.337,2.654,1.126,.059,.351,0x70905b)
     B(s*4.223,t-.284,2.132,.583,.056,.312,0xc5956c)
     B(s*4.223,t-.842,.943,1.66,1.594,.102,oak,lit)
     B(s*3.96,t-.327,1.041,.252,.238,.204,0xe9e1cc)
     B(s*3.96,t-.321,1.232,.392,.369,.248,0x527745)
    }
   }
   B(s*4.252,-14.362,3.796,.172,27.412,.212,honey,lit)
   B(s*3.932,-14.366,3.716,.048,27.415,.077,0xd87535)
   for(let t of [-3.513,-8.436,-17.491,-21.235]){
    B(s*4.953,t,3.611,.08,3.532,.057,0xec862f)
    B(s*4.953,t,4.208,.08,3.532,.057,0xda7d2e)
    for(let i of [-1,0,1])B(s*4.953,t+i*1.731,3.624,.059,.048,.61,0xe18332)
   }
   // 照片里的木椅可见横档和细腿。相邻座位略有出入，保持通道相通。
   for(let j=0;j<9;j++){
    const q=-5.636-j*2.367,u=(j===0&&s<0?2.397:2.172)*s,c=j%3?oak:0xb8865d
    B(u,q,.966,1.513,.854,.096,c,lit)
    for(let i of duo){
     for(let r of duo)B(u+i*.602,q+r*.339,.162,.067,.069,.818,iron)
     B(u+i*.602,q,.917,.073,.718,.061,iron)
     const dz=(j*7+(s+i)*3+17)%5*.023
     for(let side of duo)at(u+side*.398+((j+i+3*s+8)%3-1)*.069,q+(.742+dz+side*.039)*i,i<0?PI+.053*side:.089-2*dz,()=>{
      B(0,0,.596,.657,.434,.073,c,lit)
      for(let r of duo){
       B(.249*r,.15,.167,.058,.062,.963,0xa37550,lit)
       B(.249*r,-.174,.172,.057,.069,.448,iron)
      }
      B(0,.181,1.026,.721,.091,.148,0xc48c62,lit)
      B(0,.159,.408,.583,.045,.064,iron)
     })
    }
   }
  }
  // 檐下两侧还看得见高桌。右边靠窗的红档口与木色桌面错开。
  for(let [s,n]of [[-1,4],[1,3]])for(let j=0;j<n;j++){
   const t=-3.839-j*5.625-(s>0?3.872:0),u=s>0?7.572:-6.251
   B(u,t,1.031,1.414,2.586,.103,oak,lit)
   for(let r of duo){
    B(u,t+.934*r,.158,.592,.126,.891,lattice)
    B(u-.996*s,t+.693*r,.656,.512,.677,.104,0x8f6547,lit)
    B(u-.996*s,t+.693*r,.178,.144,.218,.495,iron)
   }
  }
  // 浅木色三角桁架与暖白吊灯，主梁下能看见橙红管线。
  for(let j=0;j<7;j++){
   const t=-1.996-4.076*j
   B(0,t,3.723,8.583,.148,.193,honey,lit)
   B(0,t-.032,3.682,8.486,.081,.044,0xb44937)
   for(let k=0;k<6;k++){
    const u=(k-3)*1.401
    overheadBar(u,t,k%2?3.845:4.418,u+1.405,t,k%2?4.418:3.845,.129,honey)
   }
   B(0,t,4.372,8.471,.132,.075,honey,lit)
   for(let s of duo)B(s*1.386,t,3.908,.083,.109,.491,honey)
   const u=j%2===0?.948:-.841
   B(u,t,3.561,.197,.197,.171,0xefe6d4,lit)
   B(u,t,3.529,.256,.25,.081,0xfffaf0,bulb,.883)
   if(j%2===0)for(let i of duo){
    B(i*3.493,t,3.568,.108,.119,.165,0xe0dfd5)
    B(i*3.493,t,3.517,.164,.143,.052,0xf9f4e9,bulb,.586)
   }
  }
  // 入口右侧为红色檐口的小档口，另一头是取餐台。
  B(6.865,-3.729,.157,3.094,2.846,1.018,0x69564c,screenWall)
  B(6.826,-3.685,1.148,3.231,2.997,.129,0xe8dacb,lit)
  B(6.914,-3.753,3.278,3.317,3.004,.684,0x973432)
  B(6.926,-3.742,3.238,3.443,3.031,.089,0xae4136)
  B(6.318,-3.293,1.253,.221,.737,.607,iron)
  B(6.289,-3.305,1.763,.289,.835,.173,0x322d2f)
  for(let j=0;j<14;j++)B(5.236,-5.132+.211*j,3.296,.061,.049,.609,0xab4840)
  B(0,-span+.085,1.031,7.691,.249,1.525,0x2b332f,curtain,.284)
  B(0,-span+.501,.154,8.119,1.211,.896,0xd8d2c3,stone)
  B(0,-span+.538,1.038,8.282,1.329,.148,0x979e9c)
  for(let i=-2;i<=2;i++){
   const u=i*1.512
   B(u,-span+.246,2.573,1.425,.114,.457,i%2?0xafa992:0xe6dcc8,lit)
   B(u,-span+.368,2.314,1.269,.327,.117,0xefe9d2,bulb,.729)
   B(u-.715,-span+.642,1.166,.066,.104,1.349,0x9f988a)
   B(u,-span+.689,1.174,1.366,.359,.161,i%3?0x64625a:0x82847f,lit)
   B(u-.168,-span+.552,1.664,.664,.074,.263,i%2?0x4b5049:0xf6e2ba,i%2?wall:lit)
   B(u+.371,-span+.396,1.271,.438,.183,.291,i%3?0x867c63:0x5e7456,lit)
   B(u,-span+1.202,1.081,1.459,.122,.071,0xc7bb9c,lit)
   B(u,-span+.988,.239,1.47,.075,.726,0x575850,screenWall)
  }
 })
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
    // 北面 2017 年街景可见沿街直梯，楼上接回食堂。卸货口挪到梯下通道以西。
    if(s<0&&k===1&&j===3){
     B(u,.084,4.355,1.556,.217,2.991,0x615f54)
     B(u,.197,4.419,1.413,.115,2.847,0x747776)
     B(u,.273,5.531,1.175,.053,1.538,glass,sash,.351)
     B(u,.302,6.91,1.26,.041,.117,alu)
     B(u-.484,.319,5.178,.053,.111,.321,alu)
     for(let side of duo)B(u+side*1.319,.11,5.144,.862,.237,2.381,glass,sash,.326)
     continue
    }
    if(k===0&&((s>0&&j===3)||(s<0&&j===4))){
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
  for(const y of [2.015,5.586,8.49])for(const s of duo){
   const width=z-s*throat-2.986
   B(s*(z-width*.5),.035,y,width-.047,.089,.046,0xb6b4ac)
  }
  at(throat,0,0,()=>{
   const surround=0xb2b3b1,bay=passage/6
   cover(0,.991,6.963,2.296,0,.52)
   B(0,.416,5.181,5.947,.876,5.178,0xb3bab6)
   for(let side of duo){
    B(3.143*side,.75,4.975,.409,1.532,5.784,0x9fa1a1,cornice)
    B(2.926*side,.437,.011,.401,.919,5.014,surround)
   }
   B(0,.747,10.423,5.931,1.568,.403,0xa0a2a2,cornice)
   B(0,.764,10.811,6.779,1.591,.076,0xbdbeba,roof)
   // 灰框左侧密排金属竖肋，右侧有分缝、校徽与校名。
   for(let i=0;i<41;i++)B(-2.859+i*.108,.901,5.328,.053,.144,5.101,i%4?0xc5ccca:0xd3dbd5)
   B(2.241,.908,5.282,1.375,.239,5.134,0xb6bab9)
   for(const y of [6.133,7.196,8.254,9.303])B(2.234,1.042,y,1.382,.052,.027,0x939895)
   for(let i=-4;i<=4;i++){
    const width=.757*sqrt(1-i*i/21)
    B(2.219,1.064,8.376+i*.082,width,.071,.084,0xb0847b)
    B(2.219,1.104,8.381+i*.082,width-.048,.026,.078,0xece8df)
    if(abs(i)<3)B(2.219,1.122,8.392+i*.082,width*.559,.024,.046,0xbaa29a)
   }
   B(2.219,1.139,8.351,.177,.023,.138,0xebe4d9)
   lettering(2.22,1.024,7.854,'苏州大学',1.098,.313,ink,false,false,true)
   B(2.205,1.073,7.626,.978,.036,.057,0x6e716f)
   lettering(.688,.971,8.249,'養天地正氣',1.867,.434,0x202632,true,false,true)
   lettering(-.008,.971,7.309,'法古今完人',1.915,.441,0x202632,true,false,true)
   B(0,1.054,5.096,6.472,1.843,.217,0xafafaa,cornice)
   for(let i of duo){
    B(i*1.544,1.686,5.011,.312,.234,.102,0x565751)
    B(i*1.544,1.702,4.978,.236,.184,.047,0xfde2a7,bulb,.681)
   }
   // 门檐上的白色校园剪影，左起是排窗、尖顶与门洞。
   for(const [u,width,height]of [[-2.152,1.241,.317],[-1.48,.405,.455],[-.964,.546,.353],[-.479,.364,.191],[.149,.444,.136],[.579,.359,.113]]){
    B(u,1.476,5.302,width,.165,height,0xf9f7f1,cornice)
    B(u,1.482,5.291+height,width+.071,.193,.061,0xfaf8ef,cornice)
   }
   for(let i=0;i<7;i++)for(let k=0;k<2;k++)B(-2.58+i*.184,1.576,5.358+k*.144,.095,.056,.082,0x909691)
   B(-1.486,1.484,5.775,.182,.165,.127,milk)
   B(-1.486,1.487,5.882,.06,.087,.093,milk)
   for(let i of [-1,1])B(-.944+.139*i,1.566,5.327,.131,.059,.197,0x7b807b)
   B(.569,1.567,5.322,.163,.056,.102,0x7a7e79)
   // 绿牌左上、右下各一道黄绿短线。六格高窗之下三对门扇向外折开。
   B(0,.512,4.011,5.486,.817,1.016,0x218364,cornice)
   lettering(-.661,.914,4.537,'北区第六食堂',3.625,.574,0xf3f2df,false,true)
   B(1.467,.943,4.149,.932,.064,.088,0xb6c653)
   B(-2.391,.949,4.874,.625,.059,.054,0xb5bc4c)
   B(0,.19,lintel+.061,passage,.281,.641,0x293843,pane,.381)
   for(let i=0;i<=6;i++)B((i-3)*bay,.373,lintel+.003,.065,.111,.702,alu)
   B(0,.397,lintel,passage+.042,.119,.085,alu)
   B(0,.399,3.946,passage+.041,.128,.074,alu)
   for(let i of [-3,-1,1,3]){
    B(i*bay,.409,.133,.074,.117,lintel-.125,alu)
    for(let side of duo){
     if(abs(i+side)>2)continue
     at(i*bay+.093*side,.895,side*.092,()=>{
      for(let r of duo)B(0,.436*r,.144,.063,.062,lintel-.166,alu)
      for(let y of [.154,3.208])B(0,0,y,.074,.931,.085,alu)
      B(side*.057,.319,1.023,.042,.044,1.218,0xbdc3bf)
      for(let y of [1.033,2.19])B(side*.038,.318,y,.117,.049,.045,0xa5a9a5)
     })
    }
   }
   B(0,1.031,.01,6.167,2.119,.137,0xc7c5bd,stone)
  })
  // 公示栏三张海报前，是架空的不锈钢长水槽。树干在槽后，水龙头朝外。
  cover(4.206,1.253,6.532,2.505,0,.354)
  const tin=0x9a9c97,frame=0x686255
  B(1.247,1.996,.056,.478,.487,.956,0x245e9a)
  B(1.247,1.996,1.011,.515,.558,.094,0x344d70)
  B(1.245,2.258,.632,.122,.041,.164,0xe3e4d8)
  for(let s of duo)B(1.247+.167*s,2.13,.009,.085,.156,.136,0x444c51)
  for(let s of duo)B(4.813+1.514*s,.637,.039,.072,.082,2.869,frame)
  B(4.813,.646,.992,3.011,.153,1.431,0x5b5c53)
  B(4.813,.738,1.034,2.937,.051,1.322,0xe1e1d5)
  B(3.836,.789,1.076,.846,.067,1.252,0x204b83)
  B(3.837,.823,1.367,.645,.036,.509,0xedeee6)
  B(4.817,.791,1.236,1.008,.069,1.076,0x8eb394)
  B(4.939,.831,1.717,.713,.044,.203,0xc2967e,wall,0,-.086)
  B(5.823,.79,1.046,.865,.069,1.265,0xa34242)
  B(5.825,.842,1.126,.774,.057,.96,0xdbc3b1)
  // 蓝、绿、红三栏的纸张，只保留浅色条纹，不补认不清的小字。
  for(let j=0;j<4;j++){
   B(3.835,.843,1.981+.062*j,.648,.021,.019,0x7191a7)
   B(5.816,.881,1.217+.208*j,.61,.029,.046,0xb1998e)
   B(4.816,.842,1.315+.079*j,.736,.048,.044,0xbac4a0)
  }
  B(4.364,.847,2.052,.163,.043,.193,0x618293)
  B(4.958,.852,2.107,.376,.034,.121,0xd4c395)
  B(4.822,.679,2.45,2.984,.103,.294,0xccc6b8)
  lettering(4.82,.723,2.602,'公示栏',.853,.196,0x4e514e)
  B(4.813,.763,2.884,3.21,1.048,.071,0x8e938d,roof)
  for(let i=-2;i<=2;i++)B(4.813+.72*i,.784,2.843,.05,1.116,.076,frame)
  // 分开建内胆、卷边、后挡板与三副双腿，能从正面看到横撑。
  B(4.169,1.785,.715,5.238,.715,.063,0x686f6c)
  for(let s of duo){
   B(4.169,1.788+.328*s,.721,5.274,.067,.273,0xb7b9b3)
   B(4.169,1.787+.329*s,.985,5.307,.085,.052,0xe0ded1)
   B(4.169+2.603*s,1.787,.773,.068,.616,.244,tin)
   B(4.169,1.788+.298*s,.294,5.286,.056,.057,tin)
  }
  B(4.169,1.437,1.014,5.276,.083,.217,0xbfc0b5)
  for(let i=-1;i<=1;i++){
   for(let s of duo)B(4.169+2.553*i,1.789+.298*s,.042,.073,.079,.697,tin)
   B(4.169+2.553*i,1.779,.292,.072,.639,.059,tin)
  }
  for(let i=0;i<6;i++){
   const u=2.023+.856*i
   B(u,1.592,1.114,.06,.284,.074,0x7e8583)
   B(u,1.712,1.064,.08,.086,.103,0xb4b9b6)
   B(u,1.571,1.18,.099,.071,.061,0x686e6b)
  }
  for(let u of [2.293,4.791]){
   B(u,1.626,.871,.109,.117,.257,0x4d8467)
   B(u,1.626,1.101,.053,.069,.087,0xc7d7ca)
  }
 })
}

// B07。校图和 w1047417541 里的圆厅下接西侧长翼。校方 117.74 秒
// 从南面能辨出两片低弧顶，第三层从西南折向东北，并未封成整圆。
function sevenHall(){
 const q=enlingCurves(),{pt,spans,arc,beam,body}=q
 const chalk=0xedece6,metal=0x949b99,iron=0x555b59,seal=0x333c42
 const deck=0x888887,mullion=0xb6b9b4
 const lower=13.873,edge=15.668
 cover(0,0,25.44,24.046)
 cover(-24.48,13.177,48.639,10.956)
 cover(1.123,-.422,34.103,12.692)
 for(let s of duo)cover(0,s*12.829,16.203,5.791)
 const row=(a,b,n,r,y,h,st,c)=>{
  spans(a,b,n,(s,t,u,i)=>{
   const tone=tint(c,.9+.056*((i*11+7)%5))
   q.face4(pt(s,r,y),pt(t,r,y),pt(t,r,h),pt(s,r,h),tone,pane,.133+((i*31+23)%17)/20)
   for(const k of st)beam(pt(s,r+.044,k),pt(t,r+.044,k),.056,metal)
   for(const p of i===n-1?[s,t]:[s])B(sin(p)*(r+.042),cos(p)*(r+.042),y-.04,.068,.153,h-y+.081,mullion,cornice,0,p)
  })
 }
 // 让入口退入二楼的阴影中。南侧墙下的砖带和浅色竖框延伸至藤蔓下。
 B(0,0,.022,7.406,7.252,9.076,seal,cornice)
 body(lower-.143,.019,4.503,seal,54)
 body(edge-.208,4.558,9.055,seal,54)
 arc(0,TAU,76,.031,lower+.103,.025,.322,iron,0xa9a59c,iron)
 arc(0,TAU,84,lower-.722,edge,4.434,4.748,metal,chalk,0x686d70)
 arc(0,TAU,84,edge-.354,edge+.022,4.699,5.756,0xa24c32,0xa35236,0x63413a,0x71483a,fired)
 arc(0,TAU,84,edge-.16,edge+.077,5.747,5.823,0x9f8979)
 arc(0,TAU,84,edge-.153,edge+.066,4.498,4.582,0xb5afa4)
 row(-1.134,2.891,51,lower,.312,4.498,[1.239,3.225,3.965],0x38545c)
 row(3.393,5.17,23,lower,.312,4.498,[1.239,3.225,3.965],0x38545c)
 row(-1.228,5.161,110,edge-.011,5.794,9.001,[7.014,7.668,8.582],0x435c6c)
 arc(0,TAU,84,.016,edge+.04,8.964,9.122,iron,deck,seal)
 arc(0,TAU,84,edge-.294,edge+.091,9.043,9.497,0x70716f,0xb7b8b4,seal,0x60625f)
 arc(0,TAU,84,edge-.365,edge+.124,9.466,9.535,0xb2b2ad,0xc2c1ba)
 // 实拍里顶面有窄黑分缝，向东南露出的弧面仅有少数几道。
 for(let j=-4;j<=4;j++){
  const x=j*3.083+.592,a=Math.sqrt(15.176**2-x*x)
  B(x,0,9.116,.086,a*2,.02,0x555758,cornice)
 }
 for(let i=-3;i<=3;i++){
  const z=i*3.613+.491,a=Math.sqrt(15.193**2-z*z)
  B(0,z,9.118,2*a,.06,.014,0x656562,cornice)
 }
 // 门外两根白柱在七食堂入口单独处理，东面几列圆柱与八食堂外梯配套。
 for(let t of [.19,.451,.698,.947,1.16,2.186,2.461,2.667,3.618,3.863,4.117,4.38,4.626,4.901])
  southKitchenPier(15.074*sin(t),15.074*cos(t),.026,4.477,.303)
 sevenPortal(q)
 eightStairGallery(q)
 sevenBackHouse(q)
 sevenDucts()
}
function southKitchenPier(x,z,y,top,r){
 const {arc}=enlingCurves()
 at(x,z,0,()=>{
  B(0,0,y,r*1.39,r*1.39,top-y,0xe0ded4,cornice)
  arc(0,TAU,14,.013,r+.023,y,y+.17,0x303439,0x505256)
  arc(0,TAU,14,.015,r,y+.151,top,0xeae6db)
 })
}

// 拍摄日期在 2025 年的膳食中心照片与 MPA 的入口照可互校。微开的门扇、
// 柱脚黑圈、门框倾斜方向和上方的红字都能分辨，未转录广告和餐饮公司名。
function sevenPortal({pt,face4,spans,beam,arc}){
 const milkStone=0xe9e5d9,sandstone=0xbfbdb2,alum=0x9d9f9d,seal=0x333839
 const dark=0x283c43,blue=0x425761
 at(0,0,PI,()=>{
  for(let j=0;j<3;j++){
   const r=17.423-j*.328
   arc(-.457,.457,19,j===2?12.464:r-.387,r,.008,.163*(j+1),0x979289,0xc2bcaf,seal)
   arc(-.457,.457,19,r-.039,r+.027,.163*(j+1)-.075,.163*(j+1)+.003,0xd0cbbb)
   ring(0,0,.073,r-.209,.218,.161*j+.037,0xafa99e,stone,13,-.448,.448)
  }
  spans(-.448,.448,12,(s,t)=>{
   beam(pt(t,13.752,.49),pt(t,16.73,.49),.016,0xaba89d)
  })
  // 檐底整齐排列的白色方灯。柱子的中心与横匾的两端相对。
  for(let i=-3;i<=3;i++){
   const t=.157*i,r=14.876
   B(sin(t)*r,cos(t)*r,4.377,.489,.491,.07,0x454847,cornice,0,t)
   B(sin(t)*r,cos(t)*r,4.359,.386,.395,.032,0xfff6da,bulb,.789,t)
  }
  for(let s of duo)southKitchenPier(s*4.748,14.845,.481,4.52,.425)
  // 弧形网板边框和沿切线分开的六个立体红字。
  arc(-.389,.389,22,15.123,15.931,4.459,6.393,0xdedacd,0xd0cbc1,0x9b9993)
  arc(-.381,.381,22,15.92,15.995,4.576,6.281,0xd8d4ce,0xe1dcd7,0xb1b1aa,0xdcd5cb,48)
  for(let y of [4.457,6.263])arc(-.389,.389,22,15.917,16.052,y,y+.117,0xf5f0e3)
  for(let j=-6;j<=6;j++){
   const t=j*.064
   B(16.028*sin(t),16.028*cos(t),4.551,abs(j)===6?.115:.026,.049,1.758,0xe1ddd4,cornice,0,t)
  }
  for(let j=0;j<6;j++){
   const t=(j-2.5)*.053+.026
   at(16.108*sin(t),16.108*cos(t),t,()=>lettering(0,0,5.47,'独墅湖七食堂'[j],.936,.891,0xd82436,false,true))
  }
  at(-2.505,15.894,-.156,()=>kitchenCrest(0,.014,5.456,.867))
  // 门扇后退半米，保留玻璃侧窗和门楣上的四格横窗。
  B(0,13.446,.433,7.062,.224,3.994,dark,cornice)
  B(0,13.602,.505,6.959,.118,3.847,0x4c656c,pane,.391)
  for(let x of [-3.45,-1.763,-.03,1.714,3.401])B(x,13.744,.479,.068,.183,3.977,alum,cornice)
  for(let y of [.523,2.997,3.806,4.229])B(0,13.751,y,6.968,.224,.081,alum,cornice)
  const left=-3.141
  for(let i=0;i<6;i++){
   const dx=left+.906*i,st=i===3
   at(dx,13.919,st?-.798:0,()=>{
    B(.434,0,.487,.838,.091,2.431,i%2===0?blue:0x38515a,pane,i===1?.612:.214)
    for(let x of [.032,.863])B(x,.011,.49,.072,.118,2.433,alum,cornice)
    for(let y of [.494,2.84])B(.449,.021,y,.908,.131,.084,alum,cornice)
    const x=i%2===0?.713:.152
    B(x,.166,1.152,.044,.055,.618,0xbebdb5,cornice)
    for(let y of [1.155,1.71])B(x,.109,y,.049,.132,.05,0xbebdb5,cornice)
   })
  }
  // 穿孔铝板的斜边为连续平面，后槽、浅色包边与门扇相互错开。
  const incline=(a,b,u,v,low,high,back,front,c)=>{
   const p=[a,low,front],q=[b,low,front],r=[v,high,front],s=[u,high,front]
   const m=[a,low,back],n=[b,low,back],w=[v,high,back],l=[u,high,back]
   face4(p,q,r,s,c,c===milkStone?cornice:48);face4(m,p,s,l,sandstone,cornice)
   face4(q,n,w,r,sandstone,cornice);face4(r,w,l,s,milkStone,cornice)
   face4(n,m,l,w,sandstone,cornice);face4(q,p,m,n,seal,cornice)
  }
  incline(2.241,3.271,2.792,3.822,.481,3.919,13.624,14.198,milkStone)
  incline(2.353,3.176,2.864,3.697,.552,3.776,14.183,14.229,0xc6c3b8)
  B(.222,13.924,3.433,6.442,.531,.481,milkStone,cornice)
  B(.253,14.212,3.516,6.262,.049,.338,0xd7d1c4,48)
  B(0,13.702,.056,7.45,.904,.421,0xc0bcad,stone)
 })
}
// 方格组成的双圈校徽。周沿的小字在照片中无法辨清。
function kitchenCrest(x,z,y,w){
 for(let i=-6;i<=6;i++){
  const n=Math.sqrt(1-(i/6.521)**2)*w,t=y+(i-.5)*w/13
  B(x,z,t,n,.083,w/12.892,0x7d4245,cornice)
  if(abs(i)<6)B(x,z+.041,t,n-.127*w,.047,w/12.892,0xf5efdf,cornice)
  if(abs(i)<4)B(x,z+.083,t,n*.593,.049,w/12.892,0x344c62,cornice)
 }
 for(let t=0;t<13;t++)B(x+.367*w*sin(t*TAU/13),z+.098,y+.363*w*cos(t*TAU/13)-w*.039,w*.053,.019,w*.074,0x455a66,cornice)
 for(let j=-2;j<=2;j++)B(x+j*w*.079,z+.121,y-w*.161,w*.038,.028,w*(.279-.044*abs(j)),0xd6d8d4,cornice)
 B(x,z+.122,y+w*.106,w*.407,.031,w*.057,0xbbc4c1,cornice)
 B(x,z+.118,y-w*.189,w*.364,.029,w*.042,0xc5c7c1,cornice)
}

// 八食堂在二楼。MPA 照片里外梯左贴玻璃墙，右手一列圆柱，顶端向左拐。
// 校方 4K 航拍中东端白色挑楼下可见台阶，下跑隐在树里的部分沿柱列估排。
function eightStairGallery(q){
 const {arc,beam,pt,spans}=q
 const panel=0x45626a,alum=0x969d9b,rail=0x505955,stoneEdge=0xc1bdb2
 const ceiling=0x747675,shadow=0x414440,slate=0x717273
 const x=17.16,z=3.925,w=2.561,run=7.419,rise=4.656
 // 挑楼底下只保留两列柱，不将楼下的暗部做成实体墙。
 B(16.261,-1.355,8.818,7.463,10.625,.506,ceiling,cornice)
 B(19.918,-1.367,8.708,.252,10.736,.587,0xd5d6ce,cornice)
 for(let z of [-6.123,-1.57,3.583]){
  southKitchenPier(19.036,z,.012,8.923,.375)
  B(19.036,z,.014,.817,.836,.152,0x40444a,cornice)
  B(17.834,z,8.708,4.237,.106,.249,0x62666a,cornice)
 }
 B(19.753,-1.232,4.324,.208,10.323,.47,slate,cornice)
 B(19.687,1.092,4.376,.123,5.715,.274,0x9a9991,cornice)
 B(19.279,-1.237,4.278,1.029,10.199,.266,alum,cornice)
 B(15.828,-4.966,rise-.329,7.596,3.184,.329,0xb9b3a8,stone)
 arc(1.897,2.361,12,14.447,17.803,4.286,rise,alum,stoneEdge,slate)
 // 转角挑台顺着曲面的窗廊收回。面向树丛的上层外走廊有数处圆形筒灯。
 arc(1.895,2.295,11,15.465,17.883,8.721,9.197,0xb2b3ad,0x959894,ceiling)
 q.rail(1.948,2.358,8,17.672,rise,1.087,rail,.073)
 for(let y of [rise+.469,rise+1.084])B(18.003,-6.498,y,3.108,.077,.07,rail,cornice)
 B(18.04,-6.439,rise-.043,3.151,.127,1.118,rail,cornice)
 for(let t of [2.026,2.171,2.276]){
  const u=17.518
  southKitchenPier(u*sin(t),u*cos(t),4.632,8.841,.237)
  B(16.688*sin(t),16.688*cos(t),8.636,.246,.244,.123,0xfff4d5,bulb,.719,t)
 }
 for(let y of [5.032,5.427,5.718])B(19.472,-4.945,y,.062,3.16,.063,rail,cornice)
 for(let i=0;i<=3;i++)B(19.474,-3.42-i,4.603,.065,.066,1.175,rail,cornice)
 // 玻璃下沿与第一层的暖色踢脚线，朝北的一扇门略开。
 B(15.077,.072,.176,1.127,7.941,4.032,panel,pane,.367)
 for(let i=0;i<=7;i++)B(15.652,3.93-i*1.118,.125,.086,.072,4.262,alum,cornice)
 for(let y of [.414,1.432,2.745,3.717,4.234])B(15.623,.021,y,.162,7.878,.075,alum,cornice)
 B(14.691,3.803,.079,1.844,.219,4.134,0x445967,pane,.735)
 for(let u of [14.011,14.865,15.671])B(u,3.912,.063,.078,.123,4.235,alum,cornice)
 for(let y of [.192,1.432,2.745,3.717,4.233])B(14.819,3.919,y,1.819,.123,.048,alum,cornice)
 B(15.765,-1.246,.201,.233,10.41,.247,0x474a49,cornice)
 B(15.662,-.372,4.433,.141,8.822,4.289,0x374b54,curtain,.479)
 for(let z of [3.841,2.697,1.552,.407,-.737,-1.884,-3.026])B(15.768,z,4.46,.129,.061,4.365,alum,cornice)
 for(let y of [4.72,6.026,7.445,8.124])B(15.779,.444,y,.106,7.436,.074,alum,cornice)
 // 从楼梯上几级向左看，门框有一道蓝条，外开的玻璃扇停在栏杆内侧。
 at(15.751,-4.6,H,()=>{
  B(0,.048,rise,2.391,.159,3.608,0x30474b,pane,.279)
  for(let x of [-1.142,.066,1.198])B(x,.181,rise,.074,.121,3.668,alum,cornice)
  for(let y of [rise+.041,7.457,8.209])B(0,.179,y,2.365,.131,.071,alum,cornice)
  B(.635,.123,rise+.163,1.043,.069,2.532,0x4a6365,pane,.483)
  B(.624,.201,6.236,1.084,.041,.138,0x277183,cornice)
 })
 at(15.847,-3.459,.817,()=>{
  B(.483,.023,rise+.116,.909,.074,2.528,0x405962,pane,.361)
  for(let x of [.046,.935])B(x,.04,rise+.065,.052,.127,2.688,alum,cornice)
  for(let y of [4.724,6.365,7.365])B(.485,.041,y,.969,.129,.065,alum,cornice)
  B(.449,.084,6.401,.814,.05,.144,0x286781,cornice)
  B(.852,.169,5.484,.041,.047,.561,0xbdb796,cornice)
 })
 at(x,z,0,()=>{
  const steps=27,d=run/steps,h=rise/steps
  const colors=[0x26abc1,0xfff8df,0xefb61c,0xec742a]
  for(let i=0;i<steps;i++){
   const y=(i+1)*h,up=i*d,c=colors[i%4]
   B(0,-up-d*.5,.013,w,d+.011,y-.014,0x98948d,stone)
   B(0,-up-d*.492,y-.067,w+.036,d+.026,.071,stoneEdge,cornice)
   B(0,-up+.013,y-h+.011,w-.34,.035,h-.028,c,cornice)
   // 保留彩色踏面和两端图标，密集的宣传文字没有另造内容。
   for(let s of duo)B(s*(w*.5-.325),-up+.035,y-h+.037,.094,.016,.081,i%3?0xeee7cc:0xbc8e44,cornice)
  }
  for(let s of duo){
   const u=s*1.248
   for(let i=0;i<=8;i++)B(u,-run*i/8,rise*i/8+.023,.065,.073,.991,rail,cornice)
   for(let y of [.298,.542,.772,1.013])overheadBar(u,.011,y+.019,u,-run,rise+y+.021,y>1?.071:.039,rail)
   B(u,.069,.018,.097,.195,.151,rail,cornice)
   B(u,-run-.711,rise+1.003,.066,1.476,.073,rail,cornice)
   B(u,-run-1.429,rise,.079,.078,1.058,rail,cornice)
  }
  // 校方照片里的自选餐小广告贴在内侧栏杆，端头有黄底圆立牌。
  at(-1.216,0,H,()=>{
   const h=u=>rise*u/run
   for(const [x0,x1]of[[.36,2.464],[4.223,6.947]]){
    const point=(x,y,t=.012)=>[x,h(x)+y,t]
    q.face4(point(x0,.185),point(x1,.185),point(x1,.857),point(x0,.857),0xf3efea,cornice)
    for(let y of [.181,.847])beam(point(x0,y),point(x1,y),.067,0xf5bd13)
    const start=x0+.294
    for(let i=0;i<3;i++){
     const px=start+i*.351
     lettering(px,.047,h(px)+.502,'自选餐'[i],.296,.247,0x212733,false,true)
    }
    const u=x1-.448
    B(u,.041,h(u)+.331,.363,.023,.346,0xc05827,cornice)
    for(let dx of [-.081,.081])for(let dy of [.387,.549])B(u+dx,.065,h(u)+dy,.119,.018,.126,dx<0?0xcd8d55:0x9b573a,cornice)
   }
  })
  B(1.209,-7.342,rise+.042,.071,.087,1.128,0xbe7e31,cornice)
  for(let i=-3;i<=3;i++)B(1.213,-7.289,rise+.724+.074*i,.535-.027*i*i,.074,.075,0xf0bd04,cornice)
  for(let s of duo)B(1.213+.078*s,-7.231,rise+.821,.049,.034,.086,0xfff1b7,cornice)
  B(1.213,-7.228,rise+.68,.172,.044,.037,0xfff0b2,cornice)
  // 到二楼要左转进门，前方为灰底黄字的方牌。
  B(.338,-9.613,4.645,2.499,.223,1.395,0x535e55,cornice)
  for(let s of duo)B(.337+1.256*s,-9.615,4.636,.072,.236,1.471,0x424440,cornice)
  lettering(-.11,-9.452,5.374,'8',.819,.946,0xffe3a1,false,true)
  lettering(.766,-9.452,5.341,'食堂',1.152,.546,0xffe9b5,false,true)
  for(let i=0;i<5;i++)B([-.729,-.689,1.374,1.392,-.746][i],-9.482,[5.17,5.779,5.203,5.79,5.484][i],.135,.061,.127,[0xc2dc48,0xf5db48,0xebc837,0xe54e35,0x50b8bf][i],bulb,.68)
 })
 // 横匾的银白底、深蓝弧线和圆柱上的竖排金字。
 B(17.239,4.128,3.444,4.834,.206,1.077,0xe3e3df,cornice)
 B(17.711,4.244,3.716,3.859,.079,.786,0x1237a0,cornice)
 B(15.471,4.242,3.741,.134,.052,.751,0xe3e4e1,cornice)
 for(let i=0;i<7;i++){
  const dx=.517-.046*i
  B(15.789+i*.024,4.248,4.434-(i+1)*.102,dx,.061,.105,0x1743a6,cornice)
 }
 lettering(17.925,4.318,4.198,'独墅湖八食堂',3.281,.541,0xe9f4ff,false,true)
 lettering(18.906,4.319,3.855,'请上二楼就餐',.971,.153,0xe6f4ff,false,true)
 kitchenCrest(15.221,4.294,4.034,.548)
 B(17.085,3.884,4.456,5.369,.651,.153,0x727777,cornice)
 B(17.085,4.022,4.521,5.364,.577,.054,0x9a9d9c,cornice)
 B(17.659,3.506,4.49,4.269,1.091,.157,0x787b78,cornice)
 B(15.235,4.29,3.457,.727,.046,.33,0xddded8,cornice)
 lettering(15.231,4.337,3.624,'苏州大学',.681,.145,0x264784,false,false,true)
 for(let i=0;i<12;i++){
  const q=15.555+i*.206
  B(q,4.301,3.933-.147*sin(i*.241),.222,.014,.018,0x508dcc,cornice)
 }
 // 柱脚的浅色弧形花槽。
 B(19.003,3.962,.893,.592,.096,1.943,0xb1a28a,cornice)
 lettering(19.003,4.04,1.859,'独墅湖八食堂',1.856,.327,0xffdf90,true,true)
 for(let s of duo)B(19.003+s*.274,4.025,.908,.019,.028,1.929,0xf4c875,bulb,.35)
 for(let s of duo)for(let i=-3;i<3;i++){
  const phi=t=>[19.003+.274*sin(t*PI/6),1.861+s*(.957+.139*cos(t*PI/6)),4.023]
  beam(phi(i),phi(i+1),.025,0xf2ca7f)
 }
 // 柱下小蓝牌和黄线包边。
 B(18.864,4.011,.483,.478,.093,.322,0xf0ede5,cornice)
 B(18.864,4.078,.721,.49,.05,.076,0x3f5f8b,cornice)
 B(18.844,4.094,.561,.264,.026,.053,0x516684,cornice)
 B(19.047,4.083,.485,.106,.032,.112,0xbc5e46,cornice)
 at(19.036,3.583,0,()=>{
  arc(-1.191,1.242,10,.284,.807,.008,.221,0xe7e2d7)
  for(let i=0;i<10;i++){
   const t=-1.101+.239*i
   B(sin(t)*.578,cos(t)*.578,.178,.228,.224,.183+(i%3)*.073,i%3?0x41672d:0x557e38,2,.173,t)
   if(i%3===1)B(sin(t)*.586,cos(t)*.586,.381,.108,.106,.109,0xdf4648)
  }
 })
}

// 西长翼只有约十米进深。三层窗洞的数量和高低取自 117.74 秒，
// 从宿舍望去，西端底层是砖墙，上一层窄窗、空调外机与顶层横窗并不对齐。
function sevenBackHouse(q){
 const white=0xe7e6de,cap=0xf4f0e6,gray=0x747977,grid=0x8f9290
 const frame=0xcdcbc2,brick=0x9c492f,warm=0xb26b52,glass=0x35434a
 const dark=0x525859,sill=0x34393b
 const bay=(u,t,l,h,k,clear=false)=>{
  B(u,.023,t,l+.169,.214,h+.17,0x484b4c,cornice)
  B(u,.124,t+.058,l,.124,h,tint(glass,.89+.105*(k%3)),pane,.175+((k*7)%13)/16)
  for(let j of duo)B(u+j*(l*.5+.026),.193,t+.019,.078,.118,h+.068,frame,cornice)
  for(let j of [0,h+.036])B(u,.212,t+j,l+.125,.143,.083,frame,cornice)
  if(!clear){
   if(l>.96)for(let j of duo)B(u+j*l*.242,.208,t+.046,.052,.081,h-.018,frame,cornice)
   else B(u,.195,t+.083,.061,.094,h-.108,frame,cornice)
   B(u,.216,t+h*.765,l+.01,.097,.047,frame,cornice)
  }
 }
 // 两片服务楼和短连楼穿过圆厅上方，东面有伸到车棚方向的白挑端。
 B(-24.288,13.146,.012,48.561,10.698,.229,sill,stone)
 B(-24.288,13.146,.221,48.561,10.697,4.267,brick,fired)
 B(-24.288,13.146,4.319,48.561,10.695,8.942,gray,stone)
 B(-4.812,5.636,9.019,9.674,4.691,4.331,gray,stone)
 B(5.219,-1.167,9.081,29.629,10.573,4.195,gray,stone)
 B(-5.813,6.102,.263,6.343,5.697,9.008,sill,stone)
 B(19.056,-1.181,9.047,2.044,10.623,4.354,white,stone)
 for(let u of [-48.387,-46.341]){
  B(u,13.155,.203,.497,10.849,12.972,white,cornice)
  B(u,18.568,4.196,.498,.347,9.192,white,stone)
 }
 B(-47.426,18.598,4.069,2.469,.324,9.385,white,stone)
 B(-46.385,18.734,.063,4.534,.387,4.068,0x95422e,fired)
 // 西侧尽端由窄窗与突出楼梯口组成，低矮白色水平线在楼角折回。
 at(-48.555,13.174,-H,()=>{
  B(.013,.052,.192,10.832,.192,12.95,white,stone)
  B(2.063,.164,.291,4.448,.223,11.929,brick,fired)
  for(let j=0;j<3;j++){
   bay(-3.629,1.156+j*4.17,.963,2.768,j)
   bay(-1.467,1.156+j*4.17,.963,2.768,j+3)
  }
  B(2.046,.298,.214,3.493,.192,2.766,glass,screenWall,.411)
  B(2.046,.721,2.812,3.939,1.43,.223,cap,cornice)
 })
 at(-24.288,18.467,0,()=>{
  B(.946,.067,4.141,46.437,.197,.194,white,cornice)
  B(.839,.056,8.632,46.181,.199,.162,grid,cornice)
  // 楼顶檐线正下方的方窗有窄台和白框。西端与空调机交错。
  for(let i=0;i<17;i++){
   const x=-21.159+i*2.545
   bay(x,9.456,i===0?.541:1.149,i===0?1.518:1.419,i)
   if(i%3===0||i===8)B(x+.413,.248,10.522,.327,.148,.344,0x6b828b,pane,.294,.127)
  }
  for(let i=0;i<21;i++){
   const x=-21.37+i*2.07
   if(i>5&&i<9)continue
   bay(x,5.037,.643,1.659,i+1,true)
   if(i<5||i===17)B(x,.397,4.593,.864,.627,.61,0xd3d1c8,condenser)
  }
  for(let i=0;i<12;i++){
   const x=-20.729+i*3.636
   if(i===0||i===8||i===10){
    B(x,.141,.267,1.862,.205,2.998,0x485853,screenWall)
    B(x,.832,3.216,2.472,1.751,.153,white,cornice)
    B(x,.666,.025,2.42,1.43,.306,0xbab4ac,stone)
   }else bay(x,.877,1.434,2.072,i)
  }
 })
 // 长翼靠建筑学院一侧留出停车和卸货的位置。树冠下的低窗按南墙间距估排。
 at(-31.181,7.783,PI,()=>{
  B(1.123,.047,.252,32.48,.127,3.802,0xad5b42,fired)
  for(let i=0;i<11;i++){
   const x=-13.047+i*2.731
   if(i!==3&&i!==4)bay(x,.997,1.362,2.062,i)
   bay(x,5.311,.929,1.652,i+3)
   bay(x,9.618,1.358,1.455,i+5)
  }
  B(-3.528,.128,.151,4.926,.243,3.212,0x676b69,screenWall)
  B(-3.528,1.026,3.17,6.329,2.246,.228,white,cornice)
  for(let i of duo)B(-3.528+i*2.876,1.927,.061,.117,.14,3.182,0x545655,cornice)
  for(let y of [4.22,8.829])B(.358,.101,y,33.933,.291,.181,white,cornice)
 })
 // 厨房与圆厅相交时露出的一排白框，东端只有一道细窗。
 at(10.046,4.084,0,()=>{
  B(7.538,.038,9.068,4.963,.211,4.387,white,stone)
  for(let i=0;i<7;i++)bay(-8.614+i*2.109,9.825,1.094,1.475,i)
  bay(7.87,9.756,.424,1.858,5,true)
 })
 at(5.232,-6.43,PI,()=>{
  for(let j=-5;j<=5;j++)bay(j*2.372,9.801,1.097,1.501,j+5)
 })
 at(-9.606,.635,-H,()=>{
  for(let j=-2;j<=2;j++)bay(j*2.361,9.775,1.228,1.462,j+4)
 })
 at(20.062,-1.143,H,()=>{
  B(0,.031,9.052,10.614,.223,4.373,0xe1e0d6,stone)
  bay(2.37,9.855,.677,1.836,1,true)
  bay(-1.593,9.759,1.332,1.741,2)
 })
 // 各段女儿墙按 L 形边界单独收口，花白的墙头与深色沥青屋面之间有一道黑缝。
 for(let [x,z,w,d,i]of [[-24.276,13.147,48.669,10.751,0],[-4.788,5.944,9.743,4.261,1],[5.229,-1.167,29.704,10.604,2]]){
  B(x,z,13.085+i*.013,w,d,.274,0x585c59,cornice)
  B(x,z,13.294+i*.01,w-.113,d-.111,.103,0x767977,roof)
  const a=Math.floor(w/3.61)
  for(let j=0;j<a;j++)B(x+((j+.5)/a-.5)*w,z,13.389+i*.01,.059,d-.203,.023,0x505456,6)
  for(let s of duo)B(x,z+d*.254*s,13.395+i*.01,w-.152,.052,.021,0x4c5251,6)
 }
 const turns=[[-48.61,7.728],[-9.632,7.728],[-9.632,-6.497],[20.134,-6.497],[20.134,4.15],[.036,4.15],[.036,18.517],[-48.61,18.517]]
 turns.forEach(([a,b],i)=>{
  const [u,v]=turns[(i+1)%turns.length]
  stroke(a,b,u,v,12.409,.343,1.449,white,stone,.181)
  stroke(a,b,u,v,13.823,.418,.146,cap,cornice,.207)
  stroke(a,b,u,v,13.947,.28,.052,0x858887,6,.029)
 })
 // sj414 能看到东头白墙爬满垂藤，枝条顺着二层窗框和梁底向下。
 // 藤沿着白色柱角盘上去，错开东外梯与匾额前的视线。
 B(19.968,3.627,.021,.429,.789,9.158,0xd7d3c6,stone)
 function ivy(x,z,a,y,top,reach,k){
  at(x,z,a,()=>{
   const n=Math.max(3,Math.ceil((top-y)*1.22)),dy=(top-y)/n
   for(let j=0;j<n;j++){
    const w=.69+sin(j*3.578+k)*.115,p=.694*k+1.298*j
    const f=.101+.083*cos(p)
    B(.049*cos(p),f,y+j*dy,reach*w,.331+.065*sin(p),dy+.083,0x9db993,65,.193+.072*sin(p))
    for(let s of duo)B(s*(reach*.36+.081*cos(p*1.21)),f+.092,y+dy*(j+.104),.367+.12*cos(s+p*1.43),.241,dy*(.81+.177*sin(s+p)),0xc0d5a6,65,.286+.109*sin(p+s))
   }
  })
 }
 ivy(20.15,3.523,H,.181,13.286,1.243,.088)
 ivy(19.966,3.935,0,4.463,13.613,1.228,.781)
 ivy(20.207,2.425,H,8.734,12.638,1.463,2.312)
 ivy(19.051,4.232,0,8.741,12.641,1.252,1.468)
 ivy(18.032,4.239,0,8.65,10.28,1.515,1.119)
 ivy(16.936,4.195,0,8.983,9.873,1.958,2.738)
 // 2022 年的夏秋近照中，细窗西侧仍露出一整条灰白墙角，
 // 窗下方却有数道朝下垂的细藤，攀过转角直到梁底。
 ivy(19.86,4.174,0,6.615,13.513,1.361,1.21)
 ivy(20.187,1.103,H,9.186,12.576,1.417,1.517)
 ivy(19.031,4.219,0,7.143,11.132,1.018,2.131)
 ivy(16.687,4.198,0,8.211,9.875,2.353,2.179)
 ivy(15.211,4.186,0,8.469,10.136,1.363,1.982)
 for(let j=0;j<8;j++){
  const y=9.175+j*.358
  B(16.036+.19*sin(j*.797),4.283,y,.266,.212,.474,0xb4ccb1,65,.176+.039*(j%3))
 }
 for(let j=0;j<19;j++){
  const t=.966+j*.0236,r=15.795,y=9.115
  const l=.202+.716*(1+sin(5.173*j+.472))*.5
  B(sin(t)*r,cos(t)*r,y-l,.403,.272,l,0xbcd5ae,65,.17+(j%7)*.019,t)
  B(sin(t)*r,cos(t)*r,y-l-.162,.204,.166,.224,0xabc997,65,.174+.055*cos(t*11),t)
 }
}

// 117.74 秒的西侧低脊向圆厅转折，风道有锈色、浅灰两种，
// 东端天窗分成蓝灰色小格。小机组数量取可辨认的部分。
function sevenDucts(){
 const rust=0x874c38,gray=0x949c9e,metal=0xbac2bf,light=0xd4d7d1
 const dark=0x414a4b,base=13.387
 function curb(x,z,w,d,h=1,c=light){
  B(x,z,base,w+.146,d+.131,.178,dark,cornice)
  B(x,z,base+.152,w,d,h,c,screenWall)
  B(x,z,base+h+.137,w+.056,d+.068,.129,c,cornice)
 }
 function pipe(a,b,c,t,h,l,col){
  stroke(a,b,c,t,base+l,h,.496,col,6,.056)
  for(let i=.116;i<1;i+=.277){
   const x=lerp(a,c,i),z=lerp(b,t,i)
   B(x,z,base+.033,.155,.162,l+.096,dark,cornice)
   B(x,z,base+l-.046,.197,h+.032,.583,tint(col,.83),6,0,atan2(b-t,c-a))
  }
 }
 function array(x,z,n,s){
  for(let j=0;j<n;j++){
   const u=x+(j-(n-1)*.5)*.969
   curb(u,z,.912,1.099,.94)
   B(u,z+.019,14.569,.695,.772,.07,dark,6)
   disc(u,z+.042,14.625,.271,.04,0x2d3439,6,7)
   B(u,z+.023,14.646,.065,.562,.029,metal,cornice,0,.417)
  }
  B(x,z+s*.742,base+.124,n*.986,.119,.141,gray,cornice)
 }
 // 西翼一排风机，平行管线在转角处折向屋脊。
 for(let [x,z,w,d,h,c]of [[-32.089,11.831,1.104,2.123,1.139,rust],[-28.567,10.402,1.151,1.643,1.152,light],[-24.867,10.836,1.043,1.219,.987,metal],[-20.471,10.192,1.312,1.398,1.083,rust],[-18.051,15.709,.976,.964,1.241,gray],[-14.936,11.48,1.301,1.222,1.171,light],[-12.338,9.227,.837,.844,.677,rust],[-8.667,3.141,.941,.963,1.266,light],[-6.121,-2.621,1.748,2.067,1.664,0xb2c1c4],[-3.315,-2.27,1.234,2.012,.964,rust],[13.911,.691,1.241,1.111,.962,metal]]){
  curb(x,z,w,d,h,c)
 }
 for(let [a,b,c,d,r,h,col]of [
  [-34.571,15.676,-32.083,11.69,.761,.478,rust],
  [-29.069,16.803,-28.568,10.538,.713,.596,0x784235],
  [-28.452,11.064,-24.85,11.065,.563,.664,light],
  [-24.754,10.976,-23.337,15.386,.798,.712,metal],
  [-23.327,15.332,-26.967,15.328,.802,.706,metal],
  [-18.113,15.79,-20.833,10.582,.841,.566,rust],
  [-20.333,10.608,-18.131,10.637,.674,.781,rust],
  [-15.129,11.068,-16.119,14.726,.716,.556,light],
  [-12.281,9.277,-12.268,16.856,.432,.413,gray],
  [-8.576,11.354,-7.98,-3.717,.664,.523,dark],
  [-6.158,-2.721,-5.713,3.379,.991,.681,light],
  [-6.183,3.626,.811,3.573,.394,.515,dark],
  [11.56,.549,14.219,.443,.464,.717,dark],
  [10.924,-4.667,10.961,-.87,.466,.546,gray]
 ])pipe(a,b,c,d,r,h,col)
 for(let [x,z,s]of [[-2.74,5.899,-1],[-2.746,8.526,1],[5.239,-3.934,-1],[5.242,.271,1]])array(x,z,4,s)
 for(let i=0;i<6;i++)for(let z of [-4.111,.284])B(8.441+i*.567,z,13.391,.236,1.349,.648,dark,cornice)
 for(let i=0;i<5;i++)B(-11.792-i*.509,16.785,13.403,.231,1.094,.576,dark,cornice)
 curb(-5.277,14.827,2.826,3.881,2.039,0xa85533)
 B(-5.218,16.868,14.292,.871,.146,.54,0xe8dcc0,cornice)
 B(-5.276,14.815,15.671,2.886,3.969,.073,metal,roof)
 curb(-7.748,13.811,1.416,2.773,1.749,0xc1b6a3)
 curb(-2.044,15.138,.706,.816,.624,metal)
 B(17.459,-3.522,13.372,4.579,4.993,.273,0x464c46,cornice)
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)B(16.021+i*1.427,-5.239+j*1.137,13.627,1.381,1.103,.103,j%2?0x7295a3:0x789aa8,pane,.12)
 // 较低的西北弧顶上也有可辨的小型设备，不能遮掉朝北的分缝。
 for(let i=0;i<4;i++){
  const t=3.961+.267*i,r=13.423
  B(sin(t)*r,cos(t)*r,9.11,.856,.741,.515,i%3?0xbfc9c5:0x979c9b,condenser,.213,t)
 }
}

// 文体中心 2024 年施工照片右下角能辨出七食堂前的六条停车线。
// 东端柱下停车区对着八食堂彩梯。旧图上没有一圈封住路口的围墙。
function sevenForecourt(){
 const before=seed
 const paint=(ps,c)=>fill(ps.map(a=>dot(...a)),c)
 const path=(ps,w,c)=>track(ps.map(a=>dot(...a)),w,c,null,true)
 const bed=(ps,c)=>{
  path([...ps,ps[0]],.39,'#b6b6a4')
  paint(ps,c||'#789455')
 }
 const stone='#b9b6a9',slab='#c3beb3'
 const circle=(s,t,r,n)=>Array.from({length:n+1},(_,i)=>[r*sin(lerp(s,t,i/n)),r*cos(lerp(s,t,i/n))])
 reserve(171.247,173.814,92.995,43.026)
 // 西翼南北两侧均有铺地，北院和停车巷在西端相接。
 paint([[-54.722,3.627],[-41.816,3.53],[-32.263,1.809],[-16.87,-3.251],[-15.067,-19.979],[18.888,-20.062],[26.494,-19.921],[29.896,-13.215],[30.513,22.468],[19.21,22.993],[10.342,21.056],[-28.661,21.619],[-52.187,22.155],[-54.936,18.937]],stone)
 paint([...circle(-1.974,2.486,16.747,41),[19.986,8.454],[15.7,18.062],[-9.33,20.41]],slab)
 path([[-54.921,4.329],[-31.862,3.812],[-19.171,-.422]],4.012,'#aeada3')
 paint([[-18.461,-19.989],[17.266,-19.989],[16.459,-10.42],[8.885,-10.277],[1.034,-14.712],[-14.421,-9.266]],'#b3b1a6')
 for(let j=0;j<17;j++)path([[-7.429+j*.937,-19.986],[-7.429+j*.937,-14.042]],.025,'#9e9d92')
 for(let j=0;j<9;j++)path([[-7.517,-19.73+j*.722],[7.687,-19.73+j*.722]],.026,'#aaa89b')
 // 入口留出步行通道。白漆框内自行车首尾朝向不同。
 for(let i=0;i<7;i++){
  let x=-4.969-1.348*i,l=1.994+.873*i
  path([[x,-19.897],[x,-19.897+l]],.083,'#f4f2df')
  if(i<6)path([[x,-19.887],[x-1.355,-19.887]],.082,'#e7e6de')
 }
 path([[-4.961,-17.985],[-13.043,-12.654]],.086,'#f1ede1')
 for(let [x,z,a,i]of [[-5.866,-18.512,.59,1],[-7.385,-18.61,1.261,0],[-9.334,-16.094,1.712,2],[-10.851,-17.875,.586,3],[-12.461,-15.442,.368,1],[10.442,-16.149,1.121,2],[11.99,-16.204,1.196,3]]){
  parkedCycle(x,z,a,[0x4f906e,0xe4aa23,0x387888,0xbebbb0][i],i===2)
 }
 for(let j=0;j<6;j++)path([[21.014,7.472+j*1.776],[26.241,7.472+j*1.776]],.081,'#e7e8dc')
 path([[21.015,7.464],[21.015,16.365],[26.19,16.365],[26.19,7.467]],.083,'#e7e8dc')
 for(let j=0;j<8;j++)parkedCycle(22.268+(j%2)*2.542,8.082+Math.floor(j/2)*1.541+(j%2)*.332,-.21+.163*(j%3),[0x375957,0xcf8236,0x676f73,0x394450,0x77afa3][j%5],j%3!==0)
 bed([[-50.31,1.47],[-44.56,-6.535],[-31.543,-6.17],[-18.452,-8.175],[-17.721,-3.972],[-31.549,1.271]])
 bed([[-26.39,-16.438],[-17.157,-18.066],[-14.559,-16.713],[-14.341,-9.677],[-26.375,-8.193]],'#779948')
 bed([[12.873,-17.781],[17.983,-19.146],[20.152,-17.722],[20.348,-8.355],[15.081,-8.542]],'#7b9946')
 bed([[21.518,-11.522],[26.31,-12.91],[26.283,5.458],[21.653,5.467]],'#85a058')
 bed([[1.146,16.838],[11.847,12.995],[15.355,16.335],[11.886,21.394],[2.727,20.75]])
 for(let [x,z,h,t]of [[-50.138,-3.107,9.716,.452],[-40.841,-4.466,10.835,.633],[-32.533,-6.317,12.754,.243],[-21.364,-4.153,10.341,.371],[-16.042,-15.151,10.481,.163],[16.944,-14.291,10.278,.559],[23.487,-11.495,11.657,.226],[23.784,-3.106,12.246,.124],[23.614,3.806,10.173,.223],[8.717,17.579,8.659,.378],[3.487,18.471,9.326,.452],[-18.381,20.31,8.432,.174],[-31.244,20.324,6.324,.316]]){
  tree(x,z,h,t,{trunk:.661,crown:.92})
 }
 hedge(21.846,-8.106,21.866,4.78,.758,.91,0x718b42)
 hedge(4.351,16.441,11.623,14.746,.815,1.191,0x47743a)
 hedge(-48.428,19.776,-43.022,19.792,1.142,1.658,0x476c39)
 // 东侧两排车位到林荫带间保持敞开，沿街能走到台阶前。
 path([[30.243,20.628],[38.321,17.735],[44.011,13.194],[53.876,10.711]],3.513,'#c4beac')
 path([[28.318,-10.747],[36.221,-14.137],[40.031,-17.382]],2.952,'#c7c0ab')
 seed=before
}
