// Building details. Distinct profiles are assigned in the block where the
// building is placed. No postal photos or remote textures enter the scene.
const fired=11,stone=12,pantile=13,sash=14,curtain=15,screenWall=18,condenser=19
let glyphTable=new Map(),glyphCanvas=null
function letterSlot(ch,brush=false){
 const code=(brush?'b':'p')+ch
 if(glyphTable.has(code))return glyphTable.get(code)
 if(!glyphCanvas){
  glyphCanvas=canvas(1024)
  const sheet=new T.CanvasTexture(glyphCanvas)
  sheet.magFilter=T.NearestFilter
  sheet.minFilter=T.LinearMipmapLinearFilter
  uni.tLetters.value=sheet
 }
 let n=glyphTable.size
 if(n>=256){if(DEBUG)console.warn('Letter atlas full');return -1}
 const g=glyphCanvas.getContext('2d'),x=n%16*64,z=floor(n/16)*64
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
function terrace(w,d,y,parapet=0xe9e2d0,deck=0x929596,lift=0){
 B(0,0,y-.19,w+.46,d+.46,.34,parapet,6)
 B(0,0,y+.15,w-.58,d-.58,.13,deck,5)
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
 newFive:    [0xe8e9df,0x687b81,0xd6dfdd,0x44595f,0x64787a,'gallery',0],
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
 const lower=style==='gardenCourt'?0xb9b19c:style==='newFive'?0x718887:shaft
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
     B(0,1.34,y+.11,w-.51,.26,style==='newFive'?1.25:.94,grid?0x435356:rail,grid?screenWall:6)
     B(0,1.36,y+(style==='newFive'?1.33:1.11),w-.35,.29,.17,style==='newFive'?0x435365:rail)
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
    let count=style==='newFive'?3:floor(n*.5)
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
   }else if(style==='gardenCourt'||style==='newFive'||style==='textile'){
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
// 天赐庄北区第六食堂：两层暖白石材平顶盒体、左偏灰框挑出门套、竖向槽纹、绿牌平开门与右侧公告栏
function northSixHall(){
 const wallWarm=0xebe4d8,wallShade=0xe2dace,plinthCol=0xb8b3aa,seamCol=0xa29d95
 const frameFront=0xa2a6aa,frameDeep=0x8d9297,parapetGrey=0x9a9fa4,roofDeck=0x8d9296
 const fluteBack=0xc4cbc8,fluteA=0xe2e7e4,fluteB=0xd6ddd9,glassDark=0x2a4250,glassWin=0x446576
 const aluLight=0xd2d6d4,signGreen=0x2f8545,signLime=0x8cc248

 // 地面树障覆盖：主体 + 左偏门套前坪 + 右侧公告栏与洗手池
 cover(0,0,42.4,19.4)
 cover(-6.4,10.8,14.6,3.0)
 cover(7.6,10.9,12.4,2.8)

 // 1. 错落主楼体：左侧低体块 (x-21..-13.4, 高10.4) 与中右高体块 (x-13.4..+21, 高12.6)
 B(-17.2,0,0,7.6,19.0,.55,plinthCol,cornice)
 B(-17.2,0,.55,7.6,19.0,8.75,wallWarm,stone)
 B(-17.2,0,9.30,7.68,19.12,.90,parapetGrey,cornice)
 B(-17.2,0,10.20,7.0,18.2,.18,roofDeck,roof)
 // 左侧屋顶女儿墙压顶 (高10.52)
 B(-17.2,9.34,10.20,7.76,.46,.32,0xaab0b5,roof)
 B(-17.2,-9.34,10.20,7.76,.46,.32,0xaab0b5,roof)
 B(-20.82,0,10.20,.46,18.24,.32,0xaab0b5,roof)

 B(3.8,0,0,34.4,19.0,.55,plinthCol,cornice)
 B(3.8,0,.55,34.4,19.0,10.75,wallWarm,stone)
 B(3.8,0,11.30,34.52,19.12,1.06,parapetGrey,cornice)
 B(3.8,0,12.36,33.5,18.2,.20,roofDeck,roof)
 // 主体屋顶四周女儿墙压顶 (高12.72)
 B(3.8,9.34,12.36,34.60,.46,.36,0xaab0b5,roof)
 B(3.8,-9.34,12.36,34.60,.46,.36,0xaab0b5,roof)
 B(20.82,0,12.36,.46,18.24,.36,0xaab0b5,roof)
 B(-13.22,0,12.36,.46,18.24,.36,0xaab0b5,roof)

 // 正面暖白石材分缝线（高低错落的横向线条）
 for(let y of [3.85,7.55,9.26])B(-17.2,9.52,y,7.4,.08,.07,seamCol)
 for(let y of [3.85,7.55,11.26])B(10.8,9.52,y,20.2,.08,.07,seamCol)
 // 右侧大白墙暗缝
 for(let x of [6.4,13.6])B(x,9.51,.55,.07,.06,10.72,0xd2cbc0)

 // 2. 左偏挑出灰石门套 (x-13.4..+0.6, 宽14.0, 挑出至 z12.2, 顶高13.94)
 // 门套左右竖腿（上段挑出至 z12.2，下段内收形成阴影门厅）
 B(-12.85,10.85,5.35,1.10,2.70,8.45,frameFront,stone)
 B(-0.05,10.85,5.35,1.30,2.70,8.45,frameFront,stone)
 B(-12.85,10.45,0,1.10,1.90,5.35,frameDeep,stone)
 B(-0.05,10.45,0,1.30,1.90,5.35,frameDeep,stone)
 B(-6.50,10.85,12.85,11.60,2.70,.95,frameFront,cornice)
 B(-6.40,10.85,13.80,14.16,2.82,.14,0xb0b4b8,roof)
 B(-6.50,10.85,5.35,11.60,2.70,.80,frameDeep,cornice)
 // 挑板底面两盏嵌入式筒灯
 for(let lx of [-9.5,-3.5])B(lx,11.35,5.29,.42,.42,.06,0xfff3d4,bulb,.9)

 // 3. 门套上部退凹主景墙 (x-12.3..-0.7, y6.15..12.85)
 // 左侧竖向槽纹饰面板 (x-12.3..-3.5, 宽8.8)
 B(-7.90,9.88,6.15,8.80,.76,6.70,fluteBack,stone)
 for(let i=0;i<19;i++){
  let fx=-12.06+i*.462
  B(fx,10.39,6.18,.22,.28,6.64,i%2?fluteB:fluteA,stone)
 }
 // 槽纹底缘苏大校园剪影白浮雕（呼应实拍门头微缩轮廓）
 for(let [rx,rw,rh] of [[-11.15,1.35,.88],[-11.15,.34,1.22],[-9.55,.95,.62],[-8.65,.62,.42],[-7.25,.85,.46],[-6.15,.68,.38],[-4.95,.62,.32]]){
  B(rx,10.62,6.16,rw,.16,rh,0xf5f3ed,cornice)
 }
 lettering(-4.85,10.63,10.22,'養天地正氣',3.35,.58,0x1d2125,true,false,true)
 lettering(-6.18,10.63,9.24,'法古今完人',3.35,.58,0x1d2125,true,false,true)

 // 右侧平滑灰板 + 红色圆形校徽与暗色铭牌线 (x-3.5..-0.7)
 B(-2.10,9.98,6.15,2.80,.96,6.70,0xc6cac9,stone)
 for(let sy of [8.25,10.55])B(-2.10,10.48,sy,2.76,.05,.06,0x8c9092)
 B(-2.10,10.50,10.36,1.16,.06,1.16,0xf4f2ec,cornice)
 B(-2.10,10.54,10.48,.92,.05,.92,0x9e2d35)
 B(-2.10,10.57,10.62,.64,.05,.64,0xf7f5ef)
 B(-2.10,10.60,10.74,.38,.05,.38,0x8f2b33)
 B(-2.10,10.51,9.02,1.68,.06,.34,0x2e3338)
 B(-2.10,10.51,8.74,1.52,.05,.10,0x555b60)

 // 4. 一层绿色横牌「北区第六食堂」与玻璃平开门
 B(-6.50,10.75,3.86,11.40,.36,1.42,signGreen,cornice)
 B(-2.55,10.95,4.02,2.45,.05,.15,signLime)
 lettering(-7.75,10.98,4.58,'北区第六食堂',7.4,.96,0xf4f8ef,false,true,false)

 // 门厅室内深灰框、亮窗玻璃与敞开式银框平开门
 B(-6.50,9.62,0,11.20,.26,3.86,0x222c34)
 B(-6.50,9.86,.08,11.00,.28,3.74,glassDark,curtain,.78)
 B(-6.50,10.04,3.70,11.06,.22,.16,aluLight)
 B(-6.50,10.04,2.62,11.06,.22,.16,aluLight)
 for(let i=0;i<=5;i++)B(-12.0+i*2.20,10.04,.08,.15,.22,3.74,aluLight)
 // 几扇向外开启的铝框玻璃门扇（不挡通行）
 for(let [dx,ang] of [[-11.88,.32],[-7.62,.28],[-3.22,-.28],[-1.12,-.32]]){
  at(dx,10.58,ang,()=>{
   B(0,0,.10,.12,.92,2.52,aluLight)
   B(0,0,.22,.06,.72,2.24,0x4c6876,pane,.45)
  })
 }
 // 入口低踏面石材地坪
 B(-6.50,10.85,0,13.60,2.70,.12,0xcac6be,stone)

 // 5. 右侧室外配套：蓝色垃圾桶、不锈钢洗手槽、带棚公告栏
 B(1.65,11.20,0,.68,.62,1.12,0x1e64b4,cornice)
 B(1.65,11.20,1.12,.72,.66,.14,0x2e353b,roof)

 // 不锈钢洗手池 (x2.7..12.5, z11.65)
 B(7.60,11.65,.74,9.80,.66,.32,0xcbd0d3,cornice)
 B(7.60,11.35,1.06,9.80,.08,.22,0xdce0e2)
 for(let i=0;i<5;i++)B(2.95+i*2.32,11.65,0,.12,.58,.74,0x9ca2a7)
 for(let i=0;i<4;i++)B(4.10+i*2.32,11.44,1.10,.10,.20,.14,0x889096)

 // 右侧带雨棚公告栏 (x5.9..12.9, z10.35)
 for(let sx of [6.05,12.75])B(sx,10.35,0,.18,.22,3.62,0x54504b)
 B(9.40,10.32,3.68,7.25,.80,.14,0x7e848a,roof)
 B(9.40,10.78,3.52,7.25,.66,.12,0x8d9399,roof)
 B(9.40,10.35,2.98,6.56,.18,.42,0xa8a49c,cornice)
 B(9.40,10.35,1.18,6.56,.24,1.66,0xd8d5ce,stone)
 for(let y of [1.14,2.84])B(9.40,10.42,y,6.68,.30,.10,0x5a5652)
 B(7.35,10.49,1.34,1.42,.05,1.34,0x2b5ea8)
 B(9.40,10.49,1.34,1.88,.05,1.34,0xe8ba6f)
 B(11.45,10.49,1.34,1.42,.05,1.34,0xb83c39)

 // 6. 左右山墙与背面立面（保持两层食堂真实窗带、厨房百叶与外机）
 // 西侧 (-x, 低体块高10.4)
 at(-21.0,0,-H,()=>{
  B(0,.10,1.25,13.6,.22,2.45,glassWin,sash,.42)
  B(0,.10,5.20,13.6,.22,2.65,glassWin,sash,.56)
  for(let y of [1.10,5.05])B(0,.22,y,14.2,.36,.18,wallShade,cornice)
  for(let lx of [-4.5,0,4.5])B(lx,.18,1.15,.36,.32,6.80,wallWarm,stone)
 })
 // 东侧 (+x, 高体块高12.6)
 at(21.0,0,H,()=>{
  B(-1.8,.10,1.25,11.0,.22,2.55,glassWin,sash,.48)
  B(0,.10,5.55,14.4,.22,2.95,glassWin,sash,.64)
  for(let y of [5.40,8.55])B(0,.22,y,15.0,.36,.18,wallShade,cornice)
  for(let lx of [-4.8,0,4.8])B(lx,.18,5.45,.38,.32,3.15,wallWarm,stone)
  // 东侧次入口与小雨棚
  B(6.0,.10,.10,2.8,.24,3.10,glassDark,curtain,.62)
  B(6.0,.72,3.25,3.8,1.50,.28,parapetGrey,cornice)
  B(6.0,.72,3.53,3.88,1.58,.08,0xb0b5ba,roof)
 })
 // 北侧背面 (-z, 宽42)
 at(0,-9.5,PI,()=>{
  // 背面二层连续餐饮窗带与一层厨房百叶/窗
  for(let i=0;i<4;i++){
   let rx=-13.8+i*9.2
   let isLow=rx>9.5
   B(rx,.10,isLow?5.15:5.65,7.4,.22,isLow?2.65:3.05,glassWin,sash,.35+(i%3)*.22)
   B(rx,.22,isLow?5.00:5.50,7.8,.34,.18,wallShade,cornice)
   if(i<3)B(rx,.10,1.35,6.6,.22,2.40,i===1?0x505a62:glassWin,i===1?screenWall:sash,.38)
  }
  for(let px2 of [-18.6,-9.2,0,9.2,17.8])B(px2,.16,.55,.58,.32,px2>12?8.7:10.7,wallShade,stone)
  // 背面货梯/厨房后门小雨棚
  B(14.5,.10,.10,3.2,.24,3.05,0x49535c,screenWall)
  B(14.5,.75,3.22,4.2,1.55,.28,parapetGrey,cornice)
  acUnits(-16.5,.38,1.4,2,3.6)
  acUnits(4.6,.38,1.4,2,3.6)
 })

 B(12.2,-2.6,12.56,7.4,5.2,1.02,wallShade,stone)
 B(12.2,-2.6,13.58,7.7,5.5,.14,0x9fa5aa,roof)
 B(12.2,.04,12.74,4.8,.14,.68,ink,screenWall)
 for(let i=0;i<3;i++){
  let vx=-2.2+i*3.4
  B(vx,-3.8,12.56,2.1,2.6,.86,0xc5c9cc,cornice)
  B(vx,-3.8,13.42,2.24,2.74,.10,0x8f969c,roof)
 }
 // 采光天窗条
 B(1.5,2.4,12.56,9.2,2.6,.56,0xaab1b6,cornice)
 B(1.5,2.4,13.12,8.6,2.1,.16,0x567b8e,curtain,.32)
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
