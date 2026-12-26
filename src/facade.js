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
