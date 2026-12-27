// 原丝绸工学院校舍。保留各楼自身的平面与立面。

// 苏州大学北区体育馆：浅坡灰黑屋顶+长条排气通风窗、正南两层浅色主门厅与外排人行廊、东西错落低矮副楼与连廊
function northCourtGym(){
 const wallMain=0xede9e1,wallFront=0xf3efe6,wallEast=0xf5f3ed,wallWest=0xebe6dc
 const trimLight=0xf6f3eb,trimMid=0xd9d4ca,plinthCol=0x82878d,plinthDark=0x666c73
 const roofDark=0x464d56,roofMid=0x505862,roofCap=0x5a626d,fasciaDark=0x3c434b
 const glassHall=0x385567,glassFoyer=0x325063,glassWing=0x365263,aluCol=0xc8cfd4
 const ventDark=0x48515a,stepCol=0xcfcac0,deckCol=0xdad5cc,signBg=0x354654

 // 地面树障覆盖：主馆、正南门厅与台阶、东西副楼及连廊、北侧安全出口
 cover(0,-1.4,53.6,24.4)
 cover(1.15,13.7,39.2,8.0)
 cover(-33.3,-4.1,9.2,17.8)
 cover(-27.8,-2.2,4.0,7.4)
 cover(33.45,4.3,9.4,19.8)
 cover(27.85,3.9,4.0,7.6)
 cover(0,-14.0,26.0,2.6)

 // 局部辅助：沿阶梯绘制多级暗灰浅坡屋顶（支持沿东西或南北收坡，kind=5 可积雪）
 function shallowRoof(cx,cz,y0,w,d,tiers,stepH,stepW,stepD,baseCol,topCol){
  for(let i=0;i<tiers;i++){
   let dw=w-i*stepW,dd=d-i*stepD
   let col=i===tiers-1?topCol:tint(baseCol,1+i*.045)
   B(cx,cz,y0+i*stepH,dw,dd,stepH,col,roof)
  }
 }

 // 1. 主馆核心矩形体块 (-26.3,-12.9) 至 (26.3,10.1), 宽52.6 深23.0
 B(0,-1.4,0,52.6,23.0,.75,plinthCol,stone)
 B(0,-1.4,.75,52.6,23.0,9.15,wallMain,stone)
 // 主馆顶檐下深灰阴影压带
 B(0,-1.4,9.90,52.84,23.24,.62,fasciaDark,cornice)

 // 2. 主馆南立面（面对蓝色跑道：二层门厅上方高窗带、东西暴露翼墙与结构壁柱）
 // 暴露的西南/东南翼段勒脚微凸线脚
 B(-22.0,10.14,0,8.6,.12,.75,plinthDark,stone)
 B(23.15,10.14,0,6.3,.12,.75,plinthDark,stone)
 // 东西两侧通高结构柱（避开门厅范围）与门厅上方对应柱列
 for(let px of [-26.0,-22.0,-18.0,20.3,23.2,26.0]){
  B(px,10.18,.75,.56,.34,9.15,trimMid,stone)
 }
 for(let px of [-12.6,-7.2,-1.8,3.6,9.0,14.4]){
  B(px,10.18,7.54,.52,.32,2.36,trimMid,stone)
 }
 // 主馆南立面高窗通长窗台与过梁线脚（位于中央门头雨棚之上，无遮挡穿插）
 B(0,10.18,7.56,52.4,.28,.16,trimLight,cornice)
 B(0,10.18,9.56,52.4,.28,.18,trimLight,cornice)
 // 11段高窗玻璃带（curtain=15 自动窗格与夜灯）
 const southBays=[[-24.0,3.4],[-20.0,3.4],[-15.3,4.8],[-9.9,4.8],[-4.5,4.8],[.9,4.8],[6.3,4.8],[11.7,4.8],[17.2,5.0],[21.75,2.3],[24.6,2.2]]
 for(let i=0;i<southBays.length;i++){
  let [bx,bw]=southBays[i]
  B(bx,10.12,7.72,bw,.18,1.84,glassHall,curtain,.22+((i*3)%5)*.13)
 }
 // 主馆南立面西侧暴露翼墙二层窗与一层通风百叶
 B(-22.0,10.16,3.72,8.4,.24,.22,trimMid,cornice)
 B(-24.0,10.12,4.35,3.2,.18,2.15,glassHall,sash,.34)
 B(-20.0,10.12,4.35,3.2,.18,2.15,glassHall,sash,.48)
 B(-24.0,10.12,1.30,3.2,.18,1.95,ventDark,screenWall)
 B(-20.0,10.12,1.30,3.2,.18,1.95,glassHall,sash,.28)
 // 主馆南立面东侧暴露翼墙
 B(23.15,10.16,3.72,6.1,.24,.22,trimMid,cornice)
 B(23.15,10.12,4.35,4.6,.18,2.15,glassHall,sash,.40)
 B(23.15,10.12,1.30,4.6,.18,1.95,ventDark,screenWall)

 // 3. 主馆北立面（z=-12.9，9跨结构柱、高窗带、下层通风百叶与两处安全出口）
 at(0,-12.9,PI,()=>{
  B(0,.06,0,52.8,.14,.75,plinthDark,stone)
  for(let i=0;i<=9;i++){
   let px=-25.9+i*(51.8/9)
   B(px,.18,.75,.56,.34,9.15,trimMid,stone)
  }
  B(0,.16,4.05,52.4,.26,.22,trimMid,cornice)
  B(0,.18,7.22,52.4,.28,.16,trimLight,cornice)
  B(0,.18,9.50,52.4,.28,.18,trimLight,cornice)
  for(let i=0;i<9;i++){
   let bx=-25.9+(i+.5)*(51.8/9),bw=4.95
   B(bx,.12,7.38,bw,.18,2.12,glassHall,sash,.18+((i*4+1)%5)*.12)
   if(i!==2&&i!==6){
    let isVent=i%2===1
    B(bx,.12,1.45,4.4,.18,2.15,isVent?ventDark:glassHall,isVent?screenWall:sash,.24+((i*2)%4)*.14)
   }
  }
  // 北侧两处安全出口与小型防雨挑檐（挑出至局部 z=-15.3，留足退界）
  for(let ex of [-11.5,11.5]){
   B(ex,.12,.10,3.2,.20,3.15,0x304554,curtain,.45)
   B(ex,.22,3.10,3.5,.24,.18,aluCol)
   B(ex,.88,3.30,4.2,1.76,.26,trimLight,cornice)
   B(ex,.88,3.56,4.3,1.86,.10,roofMid,roof)
   B(ex,.95,0,3.8,1.90,.30,stepCol,stone)
   B(ex,2.15,0,3.9,.50,.15,0xc4beb4,stone)
  }
  // 背面辅助设备外机
  for(let ax of [-20.0,-3.0,3.0,20.0])B(ax,.34,4.45,1.25,.56,.86,0xebe7dc,condenser)
 })

 // 4. 主馆东西山墙
 for(let s of duo){
  at(s*26.3,-1.4,s*H,()=>{
   B(0,.06,0,23.2,.14,.75,plinthDark,stone)
   // 西侧连廊在主馆局部 z[-5.4,+1.0] (旋转-H后对应 local x[-4.0,+2.4])
   // 东侧连廊在主馆局部 z[+0.6,+7.2] (旋转+H后对应 local x[-8.6,-2.0])
   let pierXs=s<0?[-11.2,-5.0,3.4,11.2]:[-11.2,-1.0,5.2,11.2]
   for(let px of pierXs)B(px,.18,.75,.56,.34,9.15,trimMid,stone)
   B(0,.16,4.85,22.8,.24,.22,trimMid,cornice)
   B(0,.18,7.38,22.8,.26,.16,trimLight,cornice)
   // 山墙上部三段高窗/百叶
   for(let i=-1;i<=1;i++){
    let isVent=i===0
    B(i*6.8,.12,7.54,5.2,.18,1.95,isVent?ventDark:glassHall,isVent?screenWall:sash,.28+(i+1)*.14)
   }
   // 浅坡屋顶山花阶梯封墙（严密收口，无透空缝隙）
   for(let i=0;i<4;i++){
    let gw=22.4-i*4.6
    B(0,-.04,10.52+i*.30,gw,.48,.31,wallMain,stone)
   }
   B(0,.12,10.82,5.6,.18,.72,ventDark,screenWall)
  })
 }

 // 5. 主馆浅坡灰黑屋顶
 // 挑檐底板与四面深灰檐口封边（总范围 x[-27.2,27.2], z[-13.8,11.0]）
 B(0,-1.4,10.52,54.2,24.6,.18,0x343a41,cornice)
 B(0,10.90,10.60,54.4,.32,.26,fasciaDark,cornice)
 B(0,-13.70,10.60,54.4,.32,.26,fasciaDark,cornice)
 for(let s of duo)B(s*27.04,-1.4,10.60,.32,24.4,.26,fasciaDark,cornice)
 // 南北挑檐下方外露屋架挑梁（近景阴影细节）
 for(let i=-6;i<=6;i++){
  let rx=i*4.2
  B(rx,10.52,10.26,.22,.82,.26,0x525a63,cornice)
  B(rx,-13.32,10.26,.22,.82,.26,0x525a63,cornice)
 }
 // 5级浅坡灰黑主屋顶
 shallowRoof(0,-1.4,10.76,54.4,24.8,5,.25,.28,4.1,roofDark,roofMid)
 // 屋面横向金属站缝肋条（远看呈现浅坡金属屋面层次）
 for(let i=-4;i<=4;i++){
  let sx=i*5.8
  B(sx,-1.4,11.01,.18,20.2,.08,0x3a4048,roof)
  B(sx,-1.4,11.51,.18,12.2,.08,0x3e454e,roof)
 }

 // 6. 主馆屋顶长条排气通风窗
 // 呈现航拍图中蓝跑道北端树后的“两段低矮暗灰色屋顶”轮廓
 B(0,-1.4,11.96,39.4,4.9,.16,fasciaDark,cornice)
 B(0,-1.4,12.12,38.8,4.3,.74,0x2a3138)
 for(let s of duo){
  at(0,-1.4+s*2.32,s>0?0:PI,()=>{
   B(0,.04,12.08,39.2,.18,.12,roofCap,cornice)
   B(0,.04,12.78,39.2,.18,.14,roofCap,cornice)
   for(let i=0;i<=8;i++){
    B(-19.2+i*4.8,.08,12.12,.22,.22,.72,fasciaDark)
   }
   for(let i=0;i<8;i++){
    let vx=-16.8+i*4.8,isLouv=i%2===0
    B(vx,.04,12.18,4.45,.16,.60,isLouv?ventDark:glassHall,isLouv?screenWall:sash,.24+((i*3)%4)*.15)
   }
  })
 }
 // 天窗东西端头封墙与通风百叶
 for(let s of duo){
  at(s*19.6,-1.4,s*H,()=>{
   B(0,0,12.12,4.7,.28,.76,roofMid,stone)
   B(0,.12,12.24,3.0,.14,.48,ventDark,screenWall)
  })
 }
 // 长条通风窗两级挑出暗灰顶盖
 B(0,-1.4,12.88,40.6,5.9,.22,roofDark,roof)
 B(0,-1.4,13.10,40.2,3.4,.16,roofCap,roof)

 // 7. 正南两层浅色入口凸出体块 (-17.7,10.1) 至 (20.0,13.55) + 主门厅 + 外排人行廊
 // 7a. 门廊抬高台基、主台阶与两侧步梯
 B(1.15,12.95,0,37.7,5.70,.60,deckCol,stone)
 B(1.15,15.82,0,37.8,.16,.60,plinthCol,stone)
 // 主入口4级宽石阶
 for(let j=0;j<4;j++){
  B(1.15,16.00+j*.38,0,16.5,.40,.48-j*.12,j%2?0xc7c2b8:stepCol,stone)
 }
 // 台阶两侧石砌挡墙与压顶
 for(let ex of [-7.42,9.72]){
  B(ex,16.56,0,.64,1.56,.68,trimMid,stone)
  B(ex,16.56,.68,.72,1.64,.08,trimLight,cornice)
 }
 // 外排人行廊东西两端辅助踏步（开放通行）
 for(let sx of [-15.9,18.2]){
  B(sx,16.04,0,3.2,.44,.40,stepCol,stone)
  B(sx,16.46,0,3.2,.42,.20,0xc5c0b6,stone)
 }

 // 7b. 左右两层浅色入口翼体（西段 x[-17.7,-6.5]，东段 x[+8.8,+20.0]，深 z[10.1,13.55]）
 for(let [cx,side] of [[-12.1,-1],[14.4,1]]){
  B(cx,11.825,.60,11.2,3.45,5.82,wallFront,stone)
  // 二层突出横线条与一二层间腰带
  B(cx,13.62,3.48,11.3,.28,.32,trimLight,cornice)
  B(cx,13.60,6.10,11.3,.26,.22,trimLight,cornice)
  // 一层外廊内侧带窗墙（退凹阴影区）与二层连续铝框横窗
  B(cx,13.58,1.22,9.6,.20,2.14,glassWing,sash,side<0?.42:.56)
  B(cx,13.58,4.02,9.8,.20,1.98,glassWing,curtain,side<0?.36:.50)
  // 竖向浅色结构壁肋分隔窗格
  for(let k=-1;k<=1;k++)B(cx+k*3.25,13.66,.60,.36,.32,5.82,trimLight,stone)
  B(cx+side*5.38,13.66,.60,.46,.34,5.82,trimMid,stone)
  // 入口翼体东西外端山墙（z[10.1,13.55]）的端窗与腰线
  at(cx+side*5.6,11.825,side*H,()=>{
   B(0,.12,3.48,3.45,.24,.28,trimLight,cornice)
   B(0,.08,4.06,2.0,.18,1.90,glassWing,sash,.34)
   B(0,.08,1.30,2.0,.18,1.96,glassWing,sash,.44)
  })
 }

 // 7c. 中央两层通高主门厅
 B(1.15,11.45,.60,15.3,2.70,5.82,0x27333d)
 for(let px of [-6.25,8.55])B(px,13.20,.60,.52,.82,5.82,trimLight,stone)
 // 一、二层通高蓝灰玻璃幕墙（退凹于 z=12.88）
 B(1.15,12.88,.68,14.2,.24,2.76,glassFoyer,curtain,.74)
 B(1.15,12.88,3.70,14.2,.24,2.58,glassFoyer,curtain,.52)
 // 铝框横向主梁与7跨竖向立挺
 B(1.15,13.02,3.44,14.4,.32,.26,aluCol)
 B(1.15,13.02,6.24,14.4,.30,.18,aluCol)
 for(let i=0;i<=7;i++){
  B(-5.95+i*(14.2/7),13.02,.68,.16,.28,5.70,aluCol)
 }
 // 中央三组双开玻璃大门框与门把手（精准落于中间三跨立挺之间）
 for(let dx of [-.88,1.15,3.18]){
  B(dx,13.10,2.84,1.90,.22,.14,aluCol)
  for(let hs of duo)B(dx+hs*.14,13.18,1.38,.06,.12,.56,0xe6decc)
 }

 // 7d. 外排人行廊柱列、通长檐口与中央挑出主门头雨棚
 // 10根外廊方柱（z=15.42，中央留出9.3m开阔主入口跨度）
 const colXs=[-17.3,-13.7,-10.1,-6.5,-3.5,5.8,8.8,12.4,16.0,19.6]
 for(let cx of colXs){
  let major=cx===-3.5||cx===5.8
  let cw=major?.66:.52
  B(cx,15.42,.60,cw+.14,cw+.14,.46,plinthDark,stone)
  B(cx,15.42,1.06,cw,cw,4.92,wallFront,stone)
  B(cx,15.42,5.98,cw+.14,cw+.14,.20,trimLight,cornice)
 }
 // 外排人行廊纵向主梁与连接主体的横向联系梁
 B(1.15,15.42,6.14,37.8,.58,.36,trimLight,cornice)
 for(let bx of [-17.3,-13.7,-10.1,-6.5,8.8,12.4,16.0,19.6]){
  B(bx,14.48,6.14,.42,1.86,.34,trimMid,cornice)
 }
 // 外廊通长悬挑檐口（含吊顶、白色檐板、深灰屋面压顶，总高7.00）
 B(1.15,13.10,6.44,38.4,6.00,.12,0xbab5ac,cornice)
 B(1.15,13.10,6.56,38.6,6.14,.32,trimLight,cornice)
 B(1.15,13.10,6.88,38.7,6.24,.12,roofMid,roof)
 // 外廊吊顶暖色筒灯（夜晚勾勒人行廊空间）
 for(let lx of [-15.5,-11.9,-8.3,-5.0,7.3,10.6,14.2,17.8]){
  B(lx,14.55,6.38,.42,.42,.06,0xfff0c8,bulb,.85)
 }
 // 中央主门厅抬高挑檐雨棚（紧贴主墙 z=10.10 挑出至 z=16.58，顶高7.52位于主馆高窗窗台之下）
 B(1.15,13.30,6.92,17.2,6.40,.12,0xada9a1,cornice)
 B(1.15,13.34,7.00,17.5,6.48,.40,trimLight,cornice)
 B(1.15,13.34,7.40,17.7,6.60,.12,roofDark,roof)
 // 雨棚下方四道装饰肋与两盏入口筒灯
 for(let rx of [-5.8,-1.2,3.5,8.1])B(rx,14.90,6.82,.28,2.90,.12,trimMid,cornice)
 for(let lx of [-1.2,3.5])B(lx,15.65,6.86,.52,.42,.06,0xfff2cc,bulb,.92)
 // 主门头深灰底牌与「北区体育馆」铭牌字
 B(1.15,16.62,6.895,7.262,.16,.691,signBg,cornice)
 lettering(1.15,16.754,7.237,'北区体育馆',5.64,.592,milk,false,true,false)

 // 8. 西侧低矮连廊与靠北退进的西副楼（西翼 x[-37.3,-29.3] 宽8.0, z[-12.4,+4.2] 深16.6）
 // 8a. 西连廊 x[-29.3,-26.3], z[-5.4,+1.0]
 B(-27.8,-2.2,0,3.0,6.4,.48,plinthCol,stone)
 B(-27.8,-2.2,.48,3.0,6.4,.68,wallWest,stone)
 B(-27.8,-2.2,3.42,3.0,6.4,.58,wallWest,stone)
 B(-27.8,-2.2,1.16,2.8,5.8,2.26,0x2a353e)
 for(let s of duo){
  at(-27.8,-2.2+s*3.2,s>0?0:PI,()=>{
   B(0,.04,1.16,2.7,.18,2.26,glassWing,sash,s>0?.46:.28)
   B(0,.10,1.08,2.9,.22,.12,trimMid,cornice)
   B(0,.10,3.42,2.9,.22,.12,trimMid,cornice)
   for(let mx of [-.9,.9])B(mx,.10,1.16,.12,.18,2.26,aluCol)
  })
 }
 B(-27.8,-2.2,4.00,2.98,6.8,.32,trimLight,cornice)
 B(-27.8,-2.2,4.32,2.98,6.9,.14,roofMid,roof)

 // 8b. 西副楼（2层低矮副楼，退进靠北，南北脊浅坡暗灰屋顶，顶高8.34）
 B(-33.3,-4.1,0,8.0,16.6,.60,plinthCol,stone)
 B(-33.3,-4.1,.60,8.0,16.6,6.48,wallWest,stone)
 B(-33.3,-4.1,3.70,8.24,16.84,.26,trimMid,cornice)
 B(-33.3,-4.1,7.08,8.7,17.3,.32,trimLight,cornice)
 shallowRoof(-33.3,-4.1,7.40,8.8,17.4,3,.26,2.1,1.6,roofDark,roofCap)
 B(-33.3,-4.1,8.18,2.4,12.4,.16,roofCap,roof)
 // 西副楼西立面（4跨窗带与壁柱）
 at(-37.3,-4.1,-H,()=>{
  for(let i=0;i<=4;i++)B(-7.9+i*3.95,.14,.60,.42,.26,6.48,trimMid,stone)
  B(0,.14,1.22,15.6,.22,.14,trimLight,cornice)
  B(0,.14,4.38,15.6,.22,.14,trimLight,cornice)
  for(let i=0;i<4;i++){
   let wx=-5.92+i*3.95
   B(wx,.08,1.36,3.1,.18,2.02,glassWing,sash,.22+((i*3)%4)*.15)
   B(wx,.08,4.52,3.1,.18,2.02,glassWing,sash,.30+((i*2+1)%4)*.14)
  }
 })
 // 西副楼南立面（面对操场侧：侧门、小雨棚与二层双窗）
 at(-33.3,4.2,0,()=>{
  B(0,.14,4.38,6.6,.22,.14,trimLight,cornice)
  for(let wx of [-1.75,1.75])B(wx,.08,4.52,2.5,.18,2.02,glassWing,sash,wx<0?.38:.52)
  B(-1.85,.08,1.36,2.4,.18,2.02,glassWing,sash,.34)
  B(1.85,.08,.60,2.2,.20,2.65,glassFoyer,curtain,.58)
  B(1.85,.66,3.30,3.2,1.36,.24,trimLight,cornice)
  B(1.85,.66,3.54,3.3,1.44,.08,roofMid,roof)
  B(1.85,.62,0,2.8,1.24,.40,stepCol,stone)
  B(1.85,1.40,0,2.9,.42,.20,0xc4beb4,stone)
 })
 // 西副楼北立面与东立面（一层窗严密避开西连廊 z[-5.4,+1.0]）
 at(-33.3,-12.4,PI,()=>{
  for(let px of [-3.7,3.7])B(px,.14,.60,.42,.24,6.48,trimMid,stone)
  B(0,.08,4.52,5.4,.18,2.00,glassWing,sash,.26)
  B(0,.08,1.36,5.4,.18,2.00,ventDark,screenWall)
  B(0,.14,4.38,5.8,.22,.14,trimLight,cornice)
 })
 at(-29.3,-4.1,H,()=>{
  B(-4.6,.08,4.52,5.2,.18,2.00,glassWing,sash,.34)
  B(4.6,.08,4.52,5.2,.18,2.00,glassWing,sash,.42)
  B(-6.7,.08,1.36,2.2,.18,1.95,glassWing,sash,.28)
  B(4.8,.08,1.36,4.8,.18,1.95,ventDark,screenWall)
 })

 // 9. 东侧连廊与靠南突出的东端白色带窗翼楼（呼应航拍图东端白楼+暗灰屋顶）
 // 9a. 东连廊 x[+26.3,+29.4], z[+0.6,+7.2]
 B(27.85,3.9,0,3.1,6.6,.48,plinthCol,stone)
 B(27.85,3.9,.48,3.1,6.6,.64,wallEast,stone)
 B(27.85,3.9,3.72,3.1,6.6,.56,wallEast,stone)
 B(27.85,3.9,1.12,2.9,6.0,2.60,0x28343d)
 for(let s of duo){
  at(27.85,3.9+s*3.3,s>0?0:PI,()=>{
   B(0,.04,1.12,2.8,.18,2.60,glassFoyer,curtain,s>0?.56:.32)
   for(let mx of [-.95,0,.95])B(mx,.10,1.12,.12,.18,2.60,aluCol)
  })
 }
 B(27.85,3.9,4.28,3.08,7.0,.34,trimLight,cornice)
 B(27.85,3.9,4.62,3.08,7.1,.14,roofMid,roof)

 // 9b. 东端白色带窗翼楼 x[+29.4,+37.5] 宽8.1, z[-5.0,+11.8] 深16.8（比西翼明显靠南，顶高8.92）
 B(33.45,3.4,0,8.1,16.8,.60,plinthCol,stone)
 B(33.45,3.4,.60,8.1,16.8,6.92,wallEast,stone)
 B(33.45,3.4,3.94,8.34,17.04,.28,0xe5e2da,cornice)
 B(33.45,3.4,7.52,8.8,17.5,.34,trimLight,cornice)
 shallowRoof(33.45,3.4,7.86,8.9,17.6,3,.30,2.1,1.6,roofDark,roofCap)
 B(33.45,3.4,8.76,2.4,12.6,.16,roofCap,roof)
 // 东翼楼东立面（航拍最显眼的白色长立面：明快白墙+两排深色横窗带+白壁柱，最大x<=38.24）
 at(37.5,3.4,H,()=>{
  for(let i=0;i<=4;i++)B(-8.0+i*4.0,.14,.60,.44,.26,6.92,trimLight,stone)
  B(0,.14,1.28,15.8,.22,.14,0xe5e2da,cornice)
  B(0,.14,4.58,15.8,.22,.14,0xe5e2da,cornice)
  for(let i=0;i<4;i++){
   let wx=-6.0+i*4.0
   B(wx,.08,4.72,3.2,.18,2.18,glassWing,sash,.32+((i*3+1)%4)*.15)
   if(i<3){
    B(wx,.08,1.42,3.2,.18,2.15,glassWing,sash,.26+((i*2)%4)*.16)
   }else{
    // 北端次入口与浅出挑雨棚
    B(wx,.08,.60,2.1,.20,2.65,glassFoyer,curtain,.48)
    B(wx,.36,3.30,2.6,.74,.22,trimLight,cornice)
   }
  }
 })
 // 东翼楼南立面（面向蓝色跑道：二层宽横窗、一层侧厅入口与独立雨棚台阶）
 at(33.45,11.8,0,()=>{
  B(0,.14,4.58,6.8,.22,.14,0xe5e2da,cornice)
  B(0,.08,4.72,6.2,.18,2.18,glassWing,sash,.54)
  for(let mx of [-1.05,1.05])B(mx,.14,4.72,.20,.22,2.18,trimLight)
  B(-1.95,.08,1.42,2.3,.18,2.15,glassWing,sash,.42)
  B(1.65,.08,.60,2.8,.20,2.85,glassFoyer,curtain,.64)
  B(1.65,.78,3.52,3.8,1.56,.26,trimLight,cornice)
  B(1.65,.78,3.78,3.9,1.64,.08,roofMid,roof)
  for(let cx of [.05,3.25])B(cx,1.34,.60,.24,.24,2.92,wallEast,stone)
  B(1.65,.74,0,3.6,1.48,.45,stepCol,stone)
  B(1.65,1.62,0,3.7,.44,.30,0xc6c1b7,stone)
  B(1.65,2.04,0,3.8,.42,.15,stepCol,stone)
 })
 // 东翼楼北立面与西立面（一层窗严密避开东连廊 z[+0.6,+7.2]）
 at(33.45,-5.0,PI,()=>{
  for(let px of [-3.7,3.7])B(px,.14,.60,.44,.24,6.92,trimLight,stone)
  B(0,.08,4.72,5.6,.18,2.15,glassWing,sash,.30)
  B(0,.08,1.42,5.6,.18,2.15,glassWing,sash,.24)
  B(0,.14,4.58,6.0,.22,.14,0xe5e2da,cornice)
 })
 at(29.4,3.4,-H,()=>{
  B(-4.4,.08,4.78,5.6,.18,2.10,glassWing,sash,.38)
  B(4.6,.08,4.78,4.8,.18,2.10,glassWing,sash,.46)
  B(-5.6,.08,1.42,4.2,.18,2.10,ventDark,screenWall)
  B(6.1,.08,1.42,3.2,.18,2.10,glassWing,sash,.40)
 })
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
  rect(cx,z-2.258,w,.13,'#e7e0d0')
  for(let i=0;i<=n;i++)rect(cx+w*(i/n-.5),z,.124,4.541,'#e8dfc9')
  for(let j=0;j<n;j++){
   const x=cx+w*((j+.5)/n-.5)
   for(let s of duo)B(x+s*.693,z+1.653,.017,.441,.154,.123,0x65645e)
  }
 }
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
 soft(x,z,radius*2.07,radius*1.865,0,1.316)
 at(x,z,0,()=>{
  B(0,0,.006,size+.02,size+.02,1.308,0xe1e0d3,stone)
  B(0,0,1.307,size,size,h*.467-1.297,bark)
  B(0,0,h*.46,size*.698,size*.711,h*.274,0x655340)
  for(let j=0;j<4;j++){
   let a=1.571*j+x*.239,r=radius*(.611+.041*cos(j*1.377+x))
   let u=r*cos(a),v=r*sin(a),y=h*(.554+.068*sin(j*2.12+x*.433))
   let m=.838+.134*cos(j*4.94+x*.385)
   overheadBar(0,0,h*.338+.296*j,.774*u,.774*v,y-.531,.145,bark)
   overheadBar(.774*u,.774*v,y-.531,u,v,y+.487,.096,bark)
   B(u,v,y,radius*.916*m,radius*.826,h*.176,0xe6e5d9,leaf,tone)
   B(u*.912,v*.783,y+h*.083,radius*1.104*m,radius*.937,h*.137,0xf3f2e8,leaf,tone)
  }
  B(0,0,h*.607,radius*1.62,radius*1.034,h*.225,0xebefe2,leaf,tone)
  B(-.117,.116,h*.714,radius*1.294,radius*1.583,h*.176,0xf9fbf4,leaf,tone)
  B(.147,-.091,h*.856,radius*1.133,radius*1.088,h*.097,0xffffff,leaf,tone)
  B(.314,-.314,h*.933,radius*.694,radius*.626,h*.078,0xfdfaf2,leaf,tone)
 })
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
  [611.442,-837.018,13.379,.37],[605.808,-837.287,12.826,.33],[598.451,-837.191,11.474,.43],
  [624.734,-829.043,12.623,.41],[613.511,-829.101,11.496,.51],[605.417,-829.074,13.583,.34],[596.623,-829.089,11.733,.38]]){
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
 // 两所 2026 年同一场活动的近景。红方砖三步，白底竖牌挂在两根棕色砖柱朝南的一面。
 function machineDoor(x){
  at(x,0,0,()=>{
   const black=0x293037,glass=0x557273,brown=0x866756,trim=0xcfc3b2
   // 门洞后的小段浅灰色门厅，顺着中缝向里能看见电梯。
   B(0,.042,base,5.641,.125,3.367,0xbfc5bc)
   B(-.423,.117,.437,1.079,.112,1.958,0x636c6e)
   for(let s of duo)B(-.423+s*.234,.201,.436,.441,.071,1.883,0x838b8b)
   B(.247,.183,1.263,.104,.079,.249,0x636c67)
   B(0,.457,.393,4.799,.942,.049,0x97a4a5)
   for(let s of duo){
    B(s*2.791,.436,base,.915,1.021,3.372,brown,fired)
    B(s*1.724,.893,base,1.242,.097,2.528,glass,curtain,.586)
    B(s*2.298,.942,base,.088,.122,3.321,black)
    B(s*1.075,.934,base,.094,.132,3.251,black)
    // 玻璃扇向中间露出窄缝，门把为浅色长条。
    at(s*.979,.821,-s*1.317,()=>{
     B(0,0,.462,.981,.072,2.437,0x3b5156,curtain,.437)
     for(let t of duo){
      B(.451*t,0,.452,.083,.088,2.481,black)
      B(0,0,1.654+t*1.202,.98,.089,.083,black)
     }
     B(-.297*s,.064,1.008,.056,.099,1.257,trim)
    })
   }
   B(0,.918,2.904,4.703,.148,.104,black)
   B(0,.883,3.003,4.498,.091,.718,0x4f6765,curtain,.588)
   for(let s of duo)B(s*.763,.956,2.967,.074,.102,.779,black)
   // 与台面齐平的深红地砖及左右收宽的三层踏步。
   const red=0xa0503c,joint=0xc8886d
   B(0,2.336,0,7.467,2.965,.424,red)
   B(0,1.047,0,8.141,.319,.427,0x964532)
   for(let j=0;j<3;j++){
    let z=3.965+j*.316,h=.416-j*.136,w=7.605+.544*j
    B(0,z,0,w,.334,h,0x984935,fired)
    B(0,z+.139,h-.024,w,.029,.034,joint)
   }
   for(let j=-14;j<=14;j++)B(.254*j,2.393,.423,.016,2.938,.013,0x803f32)
   for(let j=0;j<12;j++)B(0,1.019+.241*j,.426,7.336,.015,.012,0x813f2e)
   for(let s of duo){
    const px=s*2.697,pz=3.122,name=s<0?'骨科研究所':'心血管病研究所'
    B(px,pz,.425,.522,.537,3.312,brown)
    for(let i=0;i<23;i++)B(px,pz,.53+i*.134,.537,.551,.012,0x715747)
    for(let i=-1;i<=1;i++)B(px+i*.127,pz+.273,.454,.014,.021,3.244,0x6c5341)
    for(let y of [.421,3.62])B(px,pz,y,.507,.553,.151,trim,stone)
    B(px,pz+.323,.912,.512,.081,2.522,0xefede2)
    lettering(px,pz+.358,2.887,'苏州大学',.935,.239,0x433830,true,false,true)
    const n=name.length
    lettering(px,pz+.358,1.657,name,1.311,1.278/n,0x47372d,true)
   }
   B(0,1.967,3.746,10.153,4.267,.255,0xe8dfcf,cornice)
   B(0,4.101,3.771,10.182,.171,.331,0xc6ac85,fired)
   B(0,4.197,3.779,10.18,.064,.066,0x6d5b49)
   for(let a of [-3.677,0,3.677]){
    B(a,3.341,3.689,.319,.31,.083,0xac9f81)
    B(a,3.341,3.663,.267,.251,.051,0xffecc2,bulb,.563)
   }
  })
 }

 // 一楼会议室的窗是三格黑框，只有两侧开启扇装了两根横档。
 function conferenceBay(x,w,v){
  const h=base+.932,rim=0x2d3131
  B(x,.108,h,w,.225,1.936,rim)
  B(x,.219,h+.067,w-.144,.089,1.808,0x445b60,pane,v)
  for(let s of duo){
   B(x+s*.175*w,.264,h+.053,.076,.087,1.844,rim)
   for(let j of [.408,1.216])B(x+s*.33*w,.266,h+j,w*.318,.089,.066,rim)
   B(x+s*.216*w,.291,h+.923,.045,.069,.226,0x232426)
  }
  B(x,.137,h-.108,w+.234,.396,.113,0xd6cdbc,cornice)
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
   B(0,0,base,w,d,top-base,first?0xceae97:core,first?fired:stone)
   B(0,0,top-.428,w+.274,d+.346,.302,edge,cornice)
   if(machine&&!first)B(0,d*.5,.237,w,.163,3.547,0x97745f,fired)
   for(let a of duo)at(0,a*d/2,a>0?0:PI,()=>{
    const pitch=(w-1.127)/n
    for(let j=0;j<f;j++){
     let y=base+j*F
     if(machine)B(0,.207,y+2.903,w,.575,.137,edge,cornice)
     else B(0,.027,y+.069,w,.166,.224,rail,stone)
     for(let i=0;i<n;i++){
      const q=(i-(n-1)*.5)*pitch,u=a*q,v=((j*31+i*17+5)%37)/37
      if(a===1&&!j&&door===i){frontDoor(u);continue}
      if(machine&&!first&&a===1&&!j&&i>=4&&i<=6){
       if(i===4)for(let k=0;k<4;k++)conferenceBay(-4.733+k*3.302,2.579,.214+(k*7%5)*.148)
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

// 天赐庄北区丝绸实验楼：四层老式实验主楼 + 南偏东楼梯门廊 + 北错三层东楼 + 北侧两座二层长附楼
function northSilkLab(){
 // 老实验楼材质配色：灰白粉刷、局部暗红砖柱、老式米褐贴砖、深灰瓦顶与金属风管
 const plaster=0xe3dfd5,plasterDim=0xd7d2c6,plinthC=0x8f8b83
 const tileBand=0xc7b9a4,tileDark=0xb5a48e,brickCol=0xa1624f,brickDeep=0x8b5040
 const trimLight=0xebe7dd,trimGrey=0xc1bdb4,stepStone=0xb8b3a8
 const roofTile=0x4c4c50,roofCap=0x605e5e,roofDark=0x37373e
 const winLab=0x456272,winDeep=0x334d5d,aluCol=0xbec4c7,louverC=0x555f67
 const ductCol=0xa8afb4,ductTrim=0x798187,doorCol=0x684a3b

 // 地面树障覆盖（避开周边道路，保护南侧入口与人行踏步）
 cover(-11.275,1.24,60.97,14.90)
 cover(10.0,10.65,12.2,4.35)
 cover(-29.8,9.25,4.2,1.35,0,.55)
 cover(30.54,-1.48,22.66,14.36)
 cover(30.54,6.25,4.5,1.3,0,.55)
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

 // 屋顶实验室排风帽/风箱
 function roofExhaust(x,z,y0,w,d,h){
  B(x,z,y0,w,d,h,ductCol,cornice)
  B(x,z+d*.5+.02,y0+h*.22,w*.76,.06,h*.54,louverC,screenWall)
  B(x,z,y0+h,w+.24,d+.24,.12,ductTrim,roof)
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

 const F=3.45,yBase=.56,yMainTop=yBase+F*4 // 14.36

 const mx=-11.275,mw=60.97,mz=1.24,md=14.90
 B(mx,mz,0,mw+.26,md+.26,yBase,plinthC,stone)
 B(mx,mz,yBase,mw+.32,md+.32,.12,trimGrey,cornice)
 B(mx,mz,.68,mw+.08,md+.08,.70,tileBand,fired)
 B(mx,mz,1.38,mw,md,yMainTop-1.38,plaster,stone)
 B(mx,mz,yMainTop-.16,mw+.68,md+.68,.16,roofDark,roof)
 B(mx,mz,yMainTop,mw+1.08,md+1.08,.44,trimLight,cornice)
 // 主楼四坡灰黑瓦顶（顶高 14.80+2.40+0.20 = 17.40）
 stepRoof(-42.30,19.75,-6.75,9.23,14.80,2.40,6,6.20,6.20,7.20,7.20,0)
 northRoofHatch(-25.34,-.613,15.1,4.007,3.184,2.882,0xd6d1c5,0xedeadf)
 B(-25.34,-.613,18.124,3.281,2.387,.08,0x686565,roof)

 // 2a. 门廊西侧长段 x[-41.76, 4.00]（10开间横向实验采光窗墙）
 for(let j=0;j<4;j++){
  let fy=yBase+j*F,wy=fy+.94
  // 连续窗台板与上窗眉遮阳板（与窗面严格错开防共面）
  B(-18.88,8.79,wy-.17,45.2,.36,.15,trimLight,cornice)
  B(-18.88,8.81,wy+1.88,45.2,.40,.16,trimLight,cornice)
  if(j>0){
   B(-18.88,8.72,fy+.06,45.4,.12,.70,tileBand,fired)
   B(-18.88,8.75,fy-.08,45.6,.24,.14,trimGrey,cornice)
  }
  for(let i=0;i<10;i++){
   let bx=-38.6+i*4.40
   if(j===0&&i===2)continue
   B(bx,8.74,wy,3.04,.16,1.86,winLab,sash,lit(i,j,1))
  }
 }
 // 一层两侧实用百叶排风口
 for(let bx of [-40.62,2.92])B(bx,8.75,yBase+1.10,.44,.14,1.35,louverC,screenWall)
 // 西段局部砖柱（每两跨一根）与细窗间肋
 for(let px of [-41.35,-32.0,-23.2,-14.4,-5.6,3.55])brickPier(px,8.76,yBase,yMainTop-yBase,.68,.34)
 for(let px of [-36.4,-27.6,-18.8,-10.0,-1.2])B(px,8.74,1.38,.30,.24,yMainTop-1.38,plasterDim,stone)
 // 西侧次入口（x = -29.8, 配雨篷与可步行石阶）
 B(-29.8,8.74,yBase,2.80,.18,2.86,winDeep,curtain,.74)
 B(-29.8,8.84,yBase+2.76,2.88,.14,.12,aluCol)
 for(let s of duo)B(-29.8+s*1.38,8.84,yBase,.12,.14,2.84,aluCol)
 B(-29.8,8.84,yBase,.10,.14,2.76,aluCol)
 B(-29.8,9.24,yBase+3.02,3.50,1.16,.24,trimLight,cornice)
 B(-29.8,9.24,yBase+2.92,3.34,1.04,.10,trimGrey)
 walkSteps(-29.8,8.69,3.20,1)
 // 空调外机（居中置于1.36m窗间墙空隙，无遮挡）与落水管
 for(let ax of [-36.4,-18.8,-10.0,-1.2])acUnits(ax,8.98,yBase+F+.56,3,F)
 for(let rx of [-41.58,3.78])B(rx,8.82,yBase,.14,.14,yMainTop-yBase,ductTrim)

 // 2b. 门廊东侧短段 x[16.00, 19.21]
 brickPier(18.86,8.76,yBase,yMainTop-yBase,.66,.34)
 for(let j=0;j<4;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(17.35,8.74,wy,1.95,.16,1.86,winLab,sash,lit(11,j,2))
  B(17.35,8.79,wy-.17,2.30,.36,.15,trimLight,cornice)
  B(17.35,8.81,wy+1.88,2.30,.40,.16,trimLight,cornice)
  if(j>0){
   B(17.35,8.72,fy+.06,2.80,.12,.70,tileBand,fired)
   B(17.35,8.75,fy-.08,2.95,.24,.14,trimGrey,cornice)
  }
 }

 const px0=10.0,pw=12.0,pz=10.215,pd=3.05
 // 门廊台基（起点 z=8.82 避主楼台基共面）与可步行踏步（最南端 z = 12.82 < 13.428）
 B(px0,10.315,0,pw+.20,2.99,yBase,plinthC,stone)
 walkSteps(px0,11.74,7.10,1)
 for(let s of duo)B(px0+s*3.72,12.28,0,.34,1.08,.48,trimGrey,stone)
 // 一层退凹门厅与两侧实体砖柱墩
 for(let s of duo){
  B(px0+s*4.90,pz,yBase,2.20,pd,F,plaster,stone)
  brickPier(px0+s*5.72,11.80,yBase,F,.58,.30,false,true)
  B(px0+s*4.82,11.76,yBase+.12,1.06,.12,F-.24,tileBand,fired)
  B(px0+s*4.82,11.78,yBase+1.05,.92,.14,1.65,winLab,sash,.46)
  // 门廊前排两根独立方柱
  B(px0+s*2.55,11.40,yBase,.68,.68,.30,brickDeep,fired)
  B(px0+s*2.55,11.40,yBase+.30,.56,.56,F-.54,brickCol,fired)
  B(px0+s*2.55,11.40,yBase+F-.24,.66,.66,.24,trimLight,cornice)
 }
 // 退凹玻璃入口墙（位于 z = 9.85，形成真实门廊深影）
 B(px0,9.72,yBase,7.60,.36,F,plasterDim,stone)
 B(px0,9.94,yBase+.04,4.60,.18,2.95,winDeep,curtain,.86)
 B(px0,10.04,yBase+2.92,4.72,.14,.14,aluCol)
 B(px0,10.04,yBase+2.18,4.72,.14,.12,aluCol)
 for(let k=-2;k<=2;k++)B(px0+k*1.14,10.04,yBase+.04,.11,.14,2.92,aluCol)
 for(let s of duo){
  B(px0+s*.28,10.12,yBase+1.10,.07,.10,.52,trimLight)
  B(px0+s*3.05,9.95,yBase+.96,1.15,.16,1.82,winLab,sash,.64)
 }
 // 门廊出挑雨篷与嵌入式筒灯（最南端 z = 12.66 < 13.428）
 B(px0,11.96,yBase+F-.08,11.60,1.40,.34,trimLight,cornice)
 B(px0,11.96,yBase+F-.16,11.30,1.30,.08,trimGrey)
 B(px0,11.96,yBase+F+.26,11.68,1.46,.08,roofCap,roof)
 for(let s of duo)B(px0+s*1.55,11.95,yBase+F-.20,.44,.44,.05,0xfff1cc,bulb,.90)
 // 二至四层楼梯间主体与竖向采光窗（挑檐与主楼挑檐错接防共面）
 B(px0,pz,yBase+F,pw,pd,F*3,plaster,stone)
 B(px0,10.56,yMainTop-.16,pw+.56,3.06,.16,roofDark,roof)
 B(px0,10.725,yMainTop,pw+.88,2.99,.44,trimLight,cornice)
 for(let rx of [4.26,6.48,13.52,15.74])brickPier(rx,11.80,yBase+F,F*3,.54,.30,true,false)
 for(let s of duo)B(px0+s*4.64,11.76,yBase+F+.10,1.64,.12,F*3-.25,tileBand,fired)
 // 中央楼梯间通高玻璃窗（三段错层休息平台横梁）
 for(let k=0;k<3;k++){
  let gy=yBase+F+.45+k*3.20
  B(px0,11.77,gy,6.10,.16,2.85,winDeep,curtain,.52+k*.11)
  B(px0,11.87,gy+2.88,6.40,.34,.28,trimLight,cornice)
 }
 for(let k=-2;k<=2;k++)B(px0+k*1.50,11.84,yBase+F+.42,.13,.18,9.35,aluCol)
 B(px0,11.78,yMainTop-.68,5.60,.14,.42,louverC,screenWall)
 // 门廊正面两侧附窗与东西侧墙退台小窗
 for(let j=1;j<4;j++){
  let fy=yBase+j*F,wy=fy+.94
  for(let s of duo){
   B(px0+s*4.64,11.78,wy,1.16,.16,1.82,winLab,sash,lit(j,s+2,3))
   B(px0+s*4.64,11.83,wy-.17,1.42,.30,.14,trimLight,cornice)
   B(px0+s*4.64,11.84,wy+1.84,1.42,.34,.15,trimLight,cornice)
   let sx=px0+s*6.0
   B(sx+s*.05,10.35,wy,.16,1.55,1.82,winLab,sash,lit(j,s+4,4))
   B(sx+s*.10,10.35,wy-.17,.26,1.85,.14,trimLight,cornice)
   B(sx+s*.08,10.22,fy-.08,.22,pd+.10,.14,trimGrey,cornice)
  }
 }
 // 楼梯门廊交叉坡顶（每层与主屋顶 y 错开，无缝插入主坡面，无共面）
 for(let i=0;i<5;i++){
  let t=i/5
  let lx0=3.56+5.40*t,lx1=16.44-5.40*t,lz0=6.80-3.60*t,lz1=12.22-2.48*t
  B((lx0+lx1)*.5,(lz0+lz1)*.5,14.85+i*.36,lx1-lx0,lz1-lz0,.36,tint(roofTile,.95+t*.08),pantile,1)
 }
 B(px0,6.10,16.65,1.18,7.00,.16,roofCap,roof)

 // 统一对齐砖柱与开间坐标，保证窗、砖柱、排风管互不遮挡
 const northWinX=[-38.85,-34.10,-29.25,-24.75,-20.05,-15.55,-10.85,-6.35,-1.60,2.95,8.75,15.50]
 // 从机物楼门前看，低檐后有浅粉色墙面、成排蓝窗和窗边的外机。
 // 结合楼宽和树干的空隙调了开间。遮挡的西端与东楼仍按原有屋面。
 B(mx,-6.238,yBase+F+.022,mw-.078,.091,F*3-.091,0xd0ae9d,stone)
 for(let j=1;j<4;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(mx,-6.31,wy-.17,mw-.6,.36,.15,trimLight,cornice)
  B(mx,-6.33,wy+1.88,mw-.6,.40,.16,trimLight,cornice)
  B(mx,-6.275,fy+.06,mw-.4,.112,.684,0xd7b59e,fired)
  B(mx,-6.27,fy-.08,mw-.2,.24,.14,trimGrey,cornice)
  for(let i=0;i<(j===1?10:northWinX.length);i++){
   let wx=northWinX[i],ww=i>=10?2.724:2.294
   B(wx,-6.301,wy,ww,.212,1.86,0x3d6082,sash,lit(i,j,5))
   B(wx,-6.394,wy+1.602,ww+.136,.128,.111,0xadb4b4,cornice)
   if(i<10&&j>=2&&(2*j+i)%4===0)acUnits(wx+.316,-6.53,wy-.804,1,F)
  }
 }
 // 北侧东段外露区 x[5.0, 19.21]（一二层与三四层对齐开间）
 for(let j=0;j<2;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(12.10,-6.31,wy-.17,13.6,.36,.15,trimLight,cornice)
  B(12.10,-6.33,wy+1.88,13.6,.40,.16,trimLight,cornice)
  if(j===1){
   B(12.10,-6.24,fy+.06,13.8,.12,.70,tileBand,fired)
   B(12.10,-6.27,fy-.08,13.9,.24,.14,trimGrey,cornice)
  }
  if(j===0){
   B(8.75,-6.26,yBase,2.20,.16,2.55,doorCol)
   B(8.75,-6.28,yBase+2.62,2.20,.14,.55,louverC,screenWall)
   B(15.50,-6.26,wy,3.40,.16,1.86,winLab,sash,lit(15,j,6))
  }else{
   for(let bx of [8.75,15.50])B(bx,-6.26,wy,3.40,.16,1.86,winLab,sash,lit(round(bx),j,6))
  }
 }
 // 两座北附楼间窄院天井位 x[-19.3, -16.0]（一二层采光窗）
 for(let j=0;j<2;j++){
  let wy=yBase+j*F+.94
  B(-17.00,-6.26,wy,1.20,.16,1.82,winLab,sash,lit(3,j,7))
  B(-17.00,-6.31,wy-.17,1.48,.32,.14,trimLight,cornice)
 }
 // 主楼北立面砖柱、空调外机与两根镀锌排风立管
 for(let px of [-41.35,5.35,12.15,18.86])brickPier(px,-6.28,yBase,yMainTop-yBase,.64,.30,true,false)
 for(let px of [-31.6,-22.4,-13.2,-4.0])B(px,-6.28,yBase+F*2,.58,.28,F*2,brickCol,fired)
 for(let ax of [11.15,13.15])acUnits(ax,-6.50,yBase+.75,3,F)
 ventStack(-18.10,-6.42,1.20,yMainTop-.20,0,-1)
 ventStack(6.25,-6.42,1.20,yMainTop-.20,0,-1)

 for(let pz of [-5.80,1.24,8.28])brickPier(-41.84,pz,yBase,yMainTop-yBase,.32,.66)
 for(let j=0;j<4;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(-41.83,mz,fy-.08,.24,md+.12,.14,trimGrey,cornice)
  if(j>0)B(-41.80,mz,fy+.06,.12,md-.30,.70,tileBand,fired)
  for(let wz of [-2.28,4.76]){
   B(-41.82,wz,wy,.16,3.45,1.86,winLab,sash,lit(round(wz+5),j,8))
   B(-41.87,wz,wy-.17,.36,3.85,.15,trimLight,cornice)
   B(-41.89,wz,wy+1.88,.40,3.85,.16,trimLight,cornice)
  }
 }
 B(-41.82,1.24,yBase+1.15,.16,1.60,1.30,louverC,screenWall)
 ventStack(-41.96,-4.65,1.20,yMainTop-.20,-1,0)

 // 主楼东端：南侧外露条带 z[5.70, 8.69]（1-4层）+ 东楼屋顶上方四层墙体 z[-6.21, 5.70]
 for(let j=0;j<4;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(19.26,7.20,wy,.16,1.65,1.86,winLab,sash,lit(14,j,9))
  B(19.31,7.20,wy-.17,.32,1.98,.14,trimLight,cornice)
  B(19.33,7.20,wy+1.88,.36,1.98,.15,trimLight,cornice)
  if(j>0)B(19.24,7.20,fy+.06,.12,2.50,.70,tileBand,fired)
 }
 for(let wz of [-3.6,0.2,3.8])B(19.26,wz,yBase+F*3+.94,.16,2.45,1.86,winLab,sash,lit(round(wz+6),3,10))
 B(19.31,-.10,yBase+F*3+.77,.32,10.8,.15,trimLight,cornice)
 B(19.33,-.10,yBase+F*3+2.82,.36,10.8,.16,trimLight,cornice)
 for(let pz of [-5.80,5.30])B(19.28,pz,yBase+F*3,.28,.58,F,brickCol,fired)
 B(19.26,-1.7,yBase+F*3+1.15,.14,1.10,1.10,louverC,screenWall)

 const ex=30.54,ew=22.66,ez=-1.48,ed=14.36,yEastTop=yBase+F*3 // 10.91
 // 东楼台基与贴砖高度微错0.01防交界共面
 B(ex+.06,ez,0,ew+.12,ed+.24,yBase-.01,plinthC,stone)
 B(ex+.08,ez,yBase-.01,ew+.16,ed+.30,.12,trimGrey,cornice)
 B(ex+.04,ez,.67,ew+.08,ed+.08,.70,tileBand,fired)
 B(ex,ez,1.37,ew,ed,yEastTop-1.37,plaster,stone)
 B(ex+.15,ez,yEastTop-.15,ew+.30,ed+.62,.15,roofDark,roof)
 B(ex+.25,ez,yEastTop,ew+.50,ed+1.00,.41,trimLight,cornice)
 // 东楼西端北错段屋顶下方小山花封板（z[-8.66, -6.21]）
 B(19.28,-7.44,yEastTop+.41,.20,2.30,.95,plasterDim,stone)
 // 东楼三坡灰黑瓦顶（西端贴紧主楼东墙，东端最大 x = 42.37 < 42.7）
 stepRoof(19.21,42.37,-9.16,6.20,11.32,2.20,5,0,5.60,6.90,6.90,0)
 B(23.084,-3.214,12.48,5.522,2.496,.785,0x85817b,roof)

 // 6a. 东楼南立面 (z = 5.70, 五开间 + 居中东楼入口)
 for(let j=0;j<3;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(ex,5.80,wy-.17,ew-.60,.36,.15,trimLight,cornice)
  B(ex,5.82,wy+1.88,ew-.60,.40,.16,trimLight,cornice)
  if(j>0){
   B(ex,5.73,fy+.06,ew-.40,.12,.70,tileBand,fired)
   B(ex,5.76,fy-.08,ew-.20,.24,.14,trimGrey,cornice)
  }
  for(let i=0;i<5;i++){
   let bx=21.54+i*4.50
   if(j===0&&i===2)continue
   B(bx,5.75,wy,3.04,.16,1.86,winLab,sash,lit(i,j,11))
  }
 }
 for(let px of [19.60,28.28,32.80,41.48])brickPier(px,5.77,yBase,yEastTop-yBase,.64,.32)
 for(let px of [23.80,37.28])B(px,5.75,1.38,.28,.22,yEastTop-1.38,plasterDim,stone)
 // 东楼南侧次入口（x = 30.54, 雨篷 + 可步行三级踏步）
 B(ex,5.75,yBase,3.00,.18,2.88,winDeep,curtain,.78)
 B(ex,5.85,yBase+2.78,3.10,.14,.12,aluCol)
 B(ex,5.85,yBase+2.10,3.10,.14,.10,aluCol)
 for(let s of duo)B(ex+s*1.48,5.85,yBase,.12,.14,2.86,aluCol)
 B(ex,5.85,yBase,.10,.14,2.78,aluCol)
 B(ex,6.32,yBase+3.02,3.84,1.26,.26,trimLight,cornice)
 B(ex,6.32,yBase+2.92,3.68,1.14,.10,trimGrey)
 B(ex,6.25,yBase+2.88,.42,.42,.05,0xfff1cc,bulb,.86)
 walkSteps(ex,5.70,3.40,1)
 for(let ax of [23.80,37.28])acUnits(ax,5.98,yBase+F+.56,2,F)
 B(41.68,5.82,yBase,.14,.14,yEastTop-yBase,ductTrim)

 // 6b. 东楼北立面 (z = -8.66, 与南立面砖柱网严格对齐)
 for(let j=0;j<3;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(ex,-8.76,wy-.17,ew-.60,.36,.15,trimLight,cornice)
  B(ex,-8.78,wy+1.88,ew-.60,.40,.16,trimLight,cornice)
  if(j>0){
   B(ex,-8.69,fy+.06,ew-.40,.12,.70,tileBand,fired)
   B(ex,-8.72,fy-.08,ew-.20,.24,.14,trimGrey,cornice)
  }
  for(let i=0;i<5;i++){
   let bx=21.54+i*4.50
   if(j===0&&i===0)B(bx,-8.71,wy,2.60,.16,1.80,louverC,screenWall)
   else B(bx,-8.71,wy,3.04,.16,1.86,winLab,sash,lit(i,j,12))
  }
 }
 for(let px of [19.60,28.28,32.80,41.48])brickPier(px,-8.73,yBase,yEastTop-yBase,.62,.30,true,false)
 acUnits(37.28,-8.95,yBase+F+.56,2,F)
 ventStack(23.80,-8.86,1.10,yEastTop-.18,0,-1)

 // 6c. 东楼东山墙 (x = 41.87, 最大外挑 < 42.3 < 42.7)
 for(let pz of [-8.28,-1.48,5.32])brickPier(41.94,pz,yBase,yEastTop-yBase,.30,.64)
 for(let j=0;j<3;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(41.94,ez,fy-.08,.22,ed+.10,.14,trimGrey,cornice)
  if(j>0)B(41.91,ez,fy+.06,.12,ed-.30,.70,tileBand,fired)
  for(let wz of [-4.95,2.00]){
   B(41.93,wz,wy,.16,3.30,1.86,winLab,sash,lit(round(wz+6),j,13))
   B(41.98,wz,wy-.17,.34,3.70,.15,trimLight,cornice)
   B(42.00,wz,wy+1.88,.38,3.70,.16,trimLight,cornice)
  }
 }
 B(41.93,-1.48,yBase+1.10,.16,1.50,1.25,louverC,screenWall)
 B(41.98,-8.46,yBase,.14,.14,yEastTop-yBase,ductTrim)

 // 6d. 东楼西端北错外露墙 (x = 19.21, z[-8.66, -6.21])
 for(let j=0;j<3;j++){
  let wy=yBase+j*F+.94
  B(19.16,-7.44,wy,.14,1.25,1.76,j===0?louverC:winLab,j===0?screenWall:sash,lit(j,2,14))
  B(19.11,-7.44,wy-.16,.26,1.55,.14,trimLight,cornice)
 }
 B(19.14,-8.40,yBase,.26,.46,yEastTop-yBase,brickCol,fired)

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
  B(ax,-12.97,wy-.16,aw-.55,.32,.14,trimLight,cornice)
  B(ax,-12.99,wy+1.80,aw-.55,.36,.15,trimLight,cornice)
  for(let i=0;i<5;i++){
   let bx=sp.x0+.9+(i+.5)*step
   if(i===1){
    B(bx,-12.92,aBase,1.86,.16,2.35,doorCol)
    B(bx,-13.06,aBase+2.42,2.30,.52,.18,trimLight,cornice)
    B(bx,-13.06,0,2.10,.36,.24,stepStone,stone)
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
 for(let [x,z,h,c] of [[549.625,-879.145,9.963,.342],[555.171,-878.726,11.743,.222],[558.189,-882.044,9.968,.067],[578.805,-878.936,10.746,.301],[588.981,-878.959,10.269,.435],[596.767,-879.514,9.891,.284]]){
  tree(x,z,h,c,{trunk:.697,crown:c<.1?.96:.747})
  const w=round(h*.084*4)*.25*.697+.024
  B(x,z,.014,w,w,.973,0xdbd7c9)
 }
 // 门口反打可从中部树杈之间看见低檐和蓝窗。
 for(let x of [539.27,554.398,562.661])rect(x,-867.455,2.641,6.798,'#a9a498',0,.061)
 for(let [j,x] of [524.941,531.118,537.053,544.50,550.192,556.669,560.962,570.173,576.331,582.558,588.671,594.022,599.419,605.218,611.813,618.317,623.681].entries()){
  const z=-868.769+.318*sin(1.86*j),oy=j===6||j===7?3.914:1.224,h=10.813+.622*(j%4)
  const trunk=round(h*.084*4)*.25*.676
  B(x,z,.008,trunk+.011,trunk+.011,oy+.023,0x70503e)
  at(x,z,0,()=>tree(0,0,h,.223+.099*(j%4),{trunk:.676,crown:oy>3?.873:1.009}),oy)
  if(j%3!==0)for(let s of duo)overheadBar(x,z,2.892,x+s*1.357,z+.21*s,oy+h*.425,.219,0x694933)
  if(j>5&&j<12){
   for(let k=0;k<(j===6?1:2);k++)bush(x-.921+k*2.367,z+2.349,2.53+.296*(k+j%2),k?0x527538:0x5a7c3e)
  }else if(j%3!==1&&j!==2)bush(x+1.994,z+1.747,2.324,j%2?0x568046:0x6c8954)
 }
 // 两端路口的树带转向南北，保留墙边人行通道。
 for(let x of [525.563,624.239])for(let z of [-901.618,-894.147,-886.796,-860.625,-852.672,-844.526]){
  if(x>610&&z<-874)continue
  tree(x,z,11.336+.363*cos(.82*z+x),.252+.077*cos(z),{trunk:.668,crown:.91})
 }
 seed=saved
}

// 校图把快递点标在教育超市东边。俯视能分清西低东深的两块暗顶、南棚、东北白檐和独立小屋。
// 沿街门窗尚无可靠近照。招牌只用地图名，陈列是表示用途的像素小景。
function northShops(parcel){
 const w=parcel?14.429:8.864,d=parcel?12.319:9.648,y=parcel?4.849:4.702
 const edge=parcel?0x99948c:0xaeaa9d,front=parcel?0xaf7359:0xdac7a5
 const frame=0xb1b6ae,post=0x565d5c,t=parcel?0x31566d:0x30705e
 const door=parcel?-1.874:0,glass=parcel?0x334958:0x3d595b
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
 }
 at(0,d*.5,0,()=>{
  // 南侧小广场。西侧是一道开敞窄棚，东侧入口旁有深灰色卷门。
  const span=parcel?8.96:7.644
  B(door,.048,.154,span,.222,3.322,post)
  B(door,.156,.249,span-.149,.109,3.082,glass,pane,parcel?.413:.731)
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
  B(door,1.899,3.586,span+.655,.113,.147,parcel?0xe4dfd4:0xd6cec1,cornice)
  B(door,.343,3.691,span+.47,.749,.914,t)
  B(door,.437,4.601,span+.527,.883,.083,0x777268,roof)
  lettering(door,.759,4.145,parcel?'苏州大学快递服务中心':'教育超市',parcel?7.449:4.217,.657,0xfff6d8,false,true)
  for(let s of duo)B(door+s*2.281,1.327,3.408,1.386,.127,.082,0xffebc4,bulb,.61)
  if(!parcel){
   // 玻璃后的低货架、两边的深色细柱和一叠手提篮。
   for(let s of duo){
    const x=s*2.526
    for(let j=0;j<3;j++){
     let h=.617+j*.451
     B(x,.251,h,2.176,.147,.077,0x9c9785)
     for(let i=0;i<7;i++){
      let v=(i*5+j*3+s+8)%7,c=[0xb0704a,0x7f994d,0xc8a867,0x758878,0x798b99,0xc0b295,0x9f5642][v]
      B(x+(i-3)*.294,.238,h+.077,.238,.087,.174+(v%3)*.063,c)
     }
    }
    B(x,.251,.189,2.369,.129,.432,t)
    B(x,.269,.482,2.354,.116,.059,0xbdbda6)
    B(3.722*s,1.603,.022,.116,.116,3.489,post)
    B(3.722*s,1.603,.017,.251,.256,.34,0x827d77,stone)
   }
   B(2.728,1.169,.012,1.088,.704,.072,0x434f43)
   for(let j=0;j<5;j++){
    B(2.728,1.169,.072+j*.143,1.102,.713,.138,t,screenWall)
    B(2.728,1.169,.198+j*.143,1.138,.774,.051,0x699988)
   }
   B(2.728,1.169,.816,.933,.523,.045,0x1e4140)
  }else{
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
  }
 })
 // 后侧为小窗、通风口和装卸场。北面窄白檐转到东边的小屋。
 at(0,-d*.5,PI,()=>{
  for(let i=-1;i<=1;i++){
   const x=i*w*.295
   B(x,.067,1.483,w*.214,.157,1.499,i===1?0x76736e:0x475a63,i===1?screenWall:sash,.226)
   B(x,.113,1.389,w*.225,.234,.099,edge)
  }
  for(let s of duo)B((w*.5-.302)*s,.115,.282,.153,.171,y-.288,0xb5aca0)
  if(!parcel)B(-2.621,.294,3.327,1.244,.598,.776,0xbfb6aa,condenser)
 })
 if(!parcel)return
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

// 俯视图能看见临北停放的几辆车，南边则是超市和快递点共享的硬铺地面。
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
 // 留出靠东的通道，与不设门的北边空场连通。车位线与车辆涂装按比例简化。
 const z=-822.269
 for(let [cx,n] of [[588.979,3],[602.373,4],[613.155,3]]){
  const w=n*2.673
  rect(cx,z+2.353,w,.105,'#e5ddcc')
  for(let i=0;i<=n;i++)rect(cx+w*(i/n-.5),z,.117,4.806,'#efe4d1')
 }
 for(let [x,a,c] of [[586.306,PI,0xe8e5df],[603.7095,PI-.051,0x343c42],[613.155,.036,0xb1b4b0]]){
  northParkedHatchback(x,z,a,c)
 }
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
 for(let j=0;j<=4;j++)rect(412.478,-857.055+j*2.734,4.971,.193,'#eee9d6')
 for(let [j,c] of [[0,0x5c3b40],[1,0xc3c7c6],[3,0x455365]]){
  northParkedHatchback(412.287+.168*(j%2),-855.687+j*2.734,j===1?-H+.031:H-.034,c)
 }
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
 pen.save();pen.translate(x,z);pen.scale(w/80,d/136)
 function lane(r,c,thick=0){
  pen.beginPath();pen.roundRect(-r,-28-r,r*2,56+r*2,r)
  if(thick){pen.strokeStyle=c;pen.lineWidth=thick;pen.stroke()}
  else{pen.fillStyle=c;pen.fill()}
 }
 lane(42.011,'#cec7ae')
 lane(40.463,'#628b65')
 lane(39.444,'#2d6da9')
 for(let j=0;j<=8;j++){
  let r=39.473-1.254*j
  lane(r,j===0||j===8?'#e8f4ed':'#e1edf0',j>0&&j<8?.234:.319)
  if(j<8)for(let s of duo){
   rect(s*(r-.627),s*(20.662-j*2.298),1.204,.196,'#c1d2dc')
   rect(s*(r-.627),s*19.85,.877,.125,'#e4bc71')
  }
 }
 for(let q of duo)rect(q*34.453,-q*22.373,10.146,.275,'#c4d6dd')
 lane(29.267,'#88a653');pen.clip()
 for(let j=-6;j<=6;j++){
  rect(0,j*8.281,59.94,8.295,j%2?'#82a651':'#87ab57')
 }
 function mark(ps){track(ps,.331,'#dce1b4',null,true)}
 const half=23.455,len=43.069
 mark([[-half,-len],[half,-len],[half,len],[-half,len],[-half,-len]])
 mark([[-half,0],[half,0]]);mark(oval(0,0,6.611,7.245))
 for(let q of duo){
  mark([[-12.437,len*q],[-12.437,30.261*q],[12.437,30.261*q],[12.437,len*q]])
  mark([[-6.21,len*q],[-6.21,38.708*q],[6.21,38.708*q],[6.21,len*q]])
  mark(oval(0,34.109*q,5.73,6.286,20,q>0?2.256:-.885,q>0?4.025:.885))
  rect(0,q*34.108,.329,.364,'#cbcf97')
 }
 rect(0,0,.524,.51,'#dbd7ae')
 pen.restore()
 for(let q of duo)at(x,z+q*len*d/136,q<0?0:PI,()=>{
  const half=3.316,frame=0xe9e7d8,net=0xb4beb1,h=2.367
  for(let s of duo){
   let u=s*half
   B(u,0,.023,.132,.144,h,frame)
   B(u,-.717,.027,.135,1.554,.093,frame)
   B(u,-.312,h-.095,.128,.714,.116,frame)
   overheadBar(u,-.617,h-.07,u,-1.435,.074,.077,frame)
   B(u,-.512,.102,.069,.893,2.184,net,35,.177)
   B(u,-1.153,.097,.069,.482,1.018,net,35,.175)
  }
  B(0,0,h-.056,6.798,.143,.121,frame)
  B(0,-1.379,.046,6.733,.119,.114,frame)
  B(0,-.644,h-.108,6.572,.081,.077,net)
  B(0,-1.263,.128,6.571,.069,1.267,net,35,.28)
  B(0,-.868,1.389,6.574,.067,.898,net,35,.28)
  for(let i=-5;i<=5;i++){
   let u=i*half/6
   overheadBar(u,-.016,h-.019,u,-.673,h-.092,.024,net)
   overheadBar(u,-.673,h-.093,u,-1.401,.126,.025,net)
  }
 })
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
 for(let [a,b] of [[297.26,319.711],[323.667,339.817],[349.261,361.26],[366.476,386.14]])lowFence((a+b)*.5,-763.396,b-a)
 // 2021 年台上全景可见前沿矮栏、两端台阶和树干。栏杆两端退开，各留一处出入口。
 lowFence(307.982,z,20.227,H)
 // 北面通往体育馆，西侧与网球场的窄路都留门洞，中段另有开放通道。
 for(let [u,v,t,r] of [[306.847,-897.774,315.812,-903.407],[315.812,-903.407,336.411,-904.657],[340.346,-904.657,344.18,-904.657],[361.287,-904.657,378.412,-903.412],[378.412,-903.412,386.684,-897.665]])lowFence((u+t)*.5,(v+r)*.5,hypot(t-u,r-v),atan2(v-r,t-u))
 // 篮球场的东边以矮栏收口，延续旧照片中的通透边界。
 for(let [a,b] of [[-780.21,-774.782],[-770.127,-763.415]])lowFence(386.684,(a+b)*.5,b-a,H)
 reserve(303.611,z,7.817,126.223)
 // 西墙边的树荫不封死台阶入口。矮草只到树脚，近墙是一条人行带。
 for(let [a,b] of [[-902.771,-855.492],[-829.209,-791.516]]){
  rect(301.508,(a+b)*.5,2.287,b-a,'#b7afa0',0,.513)
  rect(301.508,(a+b)*.5,1.946,b-a,'#c4b9a3',0,.455)
 }
 rect(307.041,z,1.735,21.559,'#aaa497',0,.29)
 rect(307.041,z,1.518,21.546,'#c4bfb5',0,.24)
 for(let s of duo){
  rect(304.385,z+s*11.87,7.757,2.947,'#bbb2a2',0,.371)
  rect(304.385,z+s*11.87,7.737,2.649,'#ccc3b1',0,.368)
 }
 // 师生运动会的照片里有蓝黄双杠。放在弯道边，不占跑道。
 for(let j=0;j<2;j++){
  at(376.765+j*2.313,-793.429,0,()=>{
   for(let d of duo){
    for(let side of duo)B(.416*d,side*.913,0,.099,.112,1.241,0x254e66)
    B(.416*d,0,1.239,.121,2.19,.106,0xd8a338)
   }
  })
 }
}

// 知行楼顶可见沿蓝跑道一列绿色篮架，四片并列，篮板朝南北。
function northCourts(){
 const z=-772.239,d=16.489
 rect(340.78,z,89.14,d+.712,'#bfb6a1',0,.66)
 reserve(340.78,z,90.212,d+1.548)
 for(let k=0;k<4;k++){
  const x=307.811+k*21.945
  rect(x,z,12.916,d-.806,'#ece6d0')
  rect(x,z,12.543,d-1.149,'#b5ad9d')
  rect(x,z,12.573,.161,'#ebe9d9')
  track(oval(x,z,1.444,1.444),.167,'#e9e1ce')
  for(let s of duo){
   let bz=z+7.447*s
   rect(x,bz-s*1.684,4.082,3.37,'#e9e3d4')
   rect(x,bz-s*1.603,3.727,3.211,'#aca291')
   track(oval(x,bz-s*3.294,1.508,1.508),.173,'#e7e2d2')
   at(x,bz,s>0?PI:0,()=>{
    B(0,-.321,.023,1.135,1.219,.266,0x4b9775)
    B(0,-.382,.217,.198,.246,3.292,0x3e8c6e)
    B(0,.221,3.354,.191,1.473,.215,0x4b9b7d)
    // 留培基地篮球赛合影里的深框白板、黑色瞄准框与橙色篮圈。
    B(0,.926,2.931,2.238,.147,1.419,0x303236)
    B(0,1.006,2.997,2.109,.043,1.291,0xf2f0eb)
    B(0,1.037,3.107,.769,.041,.611,0x343338)
    B(0,1.063,3.173,.631,.044,.481,0xf0ede8)
    for(let q of duo){
     overheadBar(q*.078,-.379,2.287,q*.078,.555,3.398,.115,0x408468)
     overheadBar(0,-.371,3.433,q*.866,.836,4.085,.083,0x448f72)
    }
    B(0,1.138,3.192,.211,.245,.131,0xb03f22)
    ring(0,1.469,3.209,.263,.049,.064,0xe05123,0,12)
    ring(0,1.47,2.851,.164,.029,.028,0xeae7d5,0,7)
    for(let i=0;i<7;i++){
     let t=TAU*i/7,u=cos(t),v=sin(t)
     overheadBar(u*.256,1.469+v*.253,3.219,u*.161,1.47+v*.164,2.869,.026,0xe4dfc9)
    }
   })
  }
 }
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
 B(-13.271,-1.046,2.443,13.049,2.375,.191,0xebeae0,cornice)
 B(-13.271,-1.047,2.633,12.769,2.071,.054,0xc0beb4,roofFelt)
 for(let i=0;i<4;i++)B(-6.894-4.238*i,-2.052,0,.176,.151,2.453,b)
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
}

// 西北角两排横楼在校界外，归入小区。屋顶、阳台与山墙据航拍，背面和层数参照周围住宅。
function northFieldRow(i){
 const w=i?29.747:30.673,d=i?8.537:9.136,f=2.918,base=.331,top=base+6*f
 const wallC=i?0xded9cc:0xd7d7d2,cap=0xe9e5da,band=i?0xc9beb2:0xc1c4c2,stoneC=0x888579
 const glass=0x445765,steel=0x717775,roofColor=i?0x758896:0x82939f
 cover(0,.368,w+.478,d+1.512)
 B(0,0,0,w+.144,d+.156,.469,stoneC,stone)
 B(0,0,.463,w,d,top-.451,wallC,wall)
 // 西立面素墙，东侧两列短窗对着操场。
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let y of [3.12,8.98,top-.344])B(0,.048,y,d+.122,.151,.128,band,cornice)
  for(let j=0;j<6;j++)for(let q of s>0?duo:[1]){
   let x=2.468*q,y=base+f*j+.859
   B(x,.073,y,1.546,.156,1.445,glass,sash,.153+((j+q+3*i+8)%5)*.11)
   B(x,.137,y-.087,1.717,.283,.093,cap,cornice)
  }
  B(0,.054,.113,.183,.177,top-.116,band)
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
 // 低坡灰蓝顶下的雨槽和两组排气短管。
 at(0,0,0,()=>serviceRidge(w+.111,d+.455,top,1.458,wallC,roofColor,0x67727a,7))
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
  for(let i=-2;i<=2;i++)rect(x+2.786*i,-883.116,.092,4.048,'#e5dec8')
  rect(x,-885.087,11.169,.088,'#e5dec8')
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
 const white=0xf1efe8,gray=0xc9c7be,glazing=0x475f68
 const edge=width*.5,portal=bay*6
 for(let side of duo){
  let l=side<0?-edge:portal+8.35, r=side<0?portal-8.35:edge
  const n=round((r-l)/3.407),pitch=(r-l)/n,mid=(l+r)*.5
  B(mid,.077,base,r-l,.283,3.461,0xb36b54,fired)
  B(mid,.167,3.961,r-l,.339,.293,0x7e7f7b,cornice)
  B(mid,.071,4.251,r-l,.227,top-4.643,white,stone)
  for(let i=0;i<n;i++){
   let x=l+(i+.5)*pitch,w=pitch-.904
   let stair=abs(x+bay*9)<1.742
   B(x-pitch*.5,.192,.589,.723,.364,top-.946,white,stone)
   for(let j=0;j<6;j++){
    const y=base+F*j,q=((j*19+i*7+14)%31)/31
    const h=stair?2.996:j?2.676:2.249
    const bottom=y+(stair?.316:j?.482:.789)
    B(x,.204,bottom,w,.171,h,stair?0x4e6473:glazing,pane,.183+q*.672)
    B(x,.286,bottom+h*.712,w,.107,.102,0x868e8f)
    B(x-.079,.304,bottom,.087,.112,h,0x979c9a)
    B(x,.299,bottom-.112,w+.07,.253,.112,j?gray:0x935642,cornice)
   }
  }
  B(r,.188,.591,.716,.379,top-.968,white,stone)
 }
 at(portal,0,0,()=>northArtPortal(base,F,top))
}

// 校方的“艺馨园”建成照里，砖墙与台阶前是花境、弧形花架和深色耐候钢板。
function northArtGarden(){
 const steel=0x654336
 reserve(386.045,-723.555,11.64,6.829)
 rect(385.767,-723.508,10.671,4.64,'#735940',0,1.556)
 rect(386.493,-724.095,8.301,4.557,'#886947',0,1.412)
 const plants=[0x58763d,0x708743,0x608c4b,0x759c60],flowers=[0xf8ebbd,0xf3839b,0xe1b5eb,0xf3f1dd,0xfcad78,0xb189de]
 for(let j=0;j<3;j++)for(let i=0;i<13;i++){
  if(!j&&(i===0||i===12))continue
  let x=381.568+i*.709+.201*(j%2),z=-725.063+j*1.246+.309*(i%3)
  let h=.359+((11*i+7*j)%7)*.08,c=plants[(i+j*3)%4]
  B(x,z,.018,.857,.827,h,c,leaf,.33)
  B(x+.163,z-.205,h-.04,.528,.586,.162,tint(c,1.12),leaf,.376)
  let k=(i*7+j*17)%6
  if((i+j)%3===0)continue
  B(x,z,h+.067,.087,.077,.387,c,pine)
  B(x,z,h+.386,.218,.206,.233,flowers[k],cornice)
  B(x-.109,z+.131,h+.301,.196,.233,.148,flowers[k],cornice)
 }
 // 花境边缘的矮木墩、线架和深棕色竖板。
 for(let [i,x] of [382.386,385.681,389.433].entries()){
  B(x,-721.858,.012,.486,.444,.416+i*.113,0xa46f43)
  B(x,-721.868,.423+i*.113,.471,.456,.087,0xc79a63)
 }
 for(let s of duo){
  B(387.312+s*.622,-724.221,0,.05,.057,1.631,steel)
  B(387.312+s*.516,-724.221,1.602,.208,.067,.186,steel)
  B(387.312+s*.354,-724.221,1.762,.225,.067,.154,steel)
 }
 B(387.312,-724.221,1.882,.587,.068,.083,steel)
 B(380.729,-722.363,0,.694,.216,2.414,steel)
 B(381.141,-722.142,0,.147,.643,2.428,0x492f25)
 B(380.079,-722.293,0,.477,.221,1.762,0x714535)
 tree(383.347,-726.136,6.175,.341,{pine:true})
 tree(406.048,-725.799,7.128,.292,{crown:.774})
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

function northThinkingHall(){
 const F=3.64,top=15.012,bone=0xe4d3ba
 function wing(x,z,w,d,n,dir){
  at(x,z,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w+.111,d+.125,.576,0x998679,stone)
   B(0,0,.566,w,d,top-.566,0xbb7c5f,fired)
   B(0,0,top-.667,w+.334,d+.432,.334,bone,cornice)
   for(let a of duo)at(0,a*d*.5,a>0?0:PI,()=>{
    const q=(w-1.18)/n
    for(let j=0;j<4;j++){
     const y=.432+F*j
     B(0,.099,y-.051,w,.308,.263,bone,cornice)
     for(let i=0;i<n;i++){
      const u=q*(i-(n-1)*.5),v=(12*i+7*j+3)%29/29
      if(a<0&&i===(n-1)/2){
       if(!j){
        B(u,.157,.402,q*.911,.364,2.86,0x3b4851,curtain,.43)
        for(let s of [-1,0,1])B(u+1.053*s,.386,.402,.075,.135,2.754,bone,cornice)
        B(u,.392,2.614,q*.937,.139,.117,bone)
        B(u,1.207,3.16,q+1.773,2.767,.282,0xcfb79a,cornice)
        B(u,1.232,3.433,q+1.791,2.783,.131,0x7d604e,roof)
        at(u,.297,0,()=>steps(q*1.214,2.54,.426,3))
       }else{
        B(u,.203,y,q,.498,F-.04,0xcba382,stone)
        B(u,.477,y+.348,q*.47,.19,2.877,0x48636d,curtain,.434)
       }
      }else{
       B(u,.048,y+.872,q*.689,.193,2.227,0x445c69,sash,v)
       B(u,.203,y+.706,q*.766,.553,.167,bone,cornice)
       if((a>0&&i%2===1)||(a<0&&i%4===0))B(u+.569,.429,y+.099,1.101,.666,.614,0xc7c9bc,condenser)
      }
     }
    }
    for(let k=0;k<=n;k+=2)B((k-n/2)*q,.093,.354,.269,.427,top-.497,0xbd947d,stone)
   })
   at(dir*w*.5,0,dir*H,()=>{
    for(let j=0;j<4;j++)for(let s of duo)B(s*3.877,.039,1.48+F*j,1.797,.184,2.145,0x466174,sash,.248+j*.083)
    B(0,.093,.082,1.913,.313,top-.288,0xb29079,stone)
   })
   northThinkingDeck(w,d,top,dir<0)
  })
 }
 wing(-11.323,-1.521,59.104,15.91,13,-1)
 wing(29.369,1.892,22.28,15.591,5,1)
}

// The west-facing opening is aligned with the gallery from the auditorium.
function northYiyang(){
 const w=16.612,d=24.635,F=3.713,h=15.235,bone=0xe8e2d6,stoneC=0xdbd4c9,tileC=0xb98067
 const y0=.383,z0=-2.761,x0=w*.5
 cover(0,z0,w,d);cover(2.566,11.613,9.731,4.316)
 B(0,z0,.012,w+.119,d+.133,.47,0x91857c,stone)
 B(0,z0,.458,w,d,h-.458,tileC,fired)
 B(0,z0,h-.469,w+.47,d+.48,.43,bone,cornice)
 at(0,z0,0,()=>{
  northFlatTop(w,d,h,0x4d4a50,0x85817e)
  northRoofHatch(-3.245,-.906,h+.264,6.061,6.676,.902,0x695d56,0x38363e)
  B(-3.226,3.428,h+.289,5.594,2.756,.449,0x856956,roofFelt)
  B(2.742,-2.63,h+.296,.175,16.126,.112,0x817c78,roof)
  for(let [u,v]of [[-1.671,-7.493],[5.781,-4.88],[5.736,-2.41],[3.226,6.163]]){
   B(u,v,h+.293,.949,1.289,.336,0xc9c8c0,condenser)
  }
 })
 for(let s of duo)at(s*x0,z0,s*H,()=>{
  for(let j=0;j<4;j++){
   let y=y0+j*F
   B(0,.097,y-.053,d,.216,.188,bone,cornice)
   for(let i=-2;i<=2;i++){
    let x=4.721*i
    if(s<0&&i===1&&j===1)continue
    if(s>0&&i===0){
     if(!j){
      B(0,.159,y0,4.211,.362,2.871,0x394652,curtain,.382)
      for(let k=-2;k<=2;k++)B(k*1.031,.327,y0,.081,.117,2.814,0xabaaa1)
      B(0,.336,2.722,4.329,.175,.137,0xc2beb5)
      B(0,1.141,3.204,7.095,2.939,.255,stoneC,cornice)
      B(0,1.193,3.458,7.425,2.991,.128,0x999181,roofFelt)
      for(let u of duo)B(u*2.413,1.967,0,.339,.331,3.226,0xc8c3b9,stone)
      steps(4.492,2.517,y0,3)
     }else{
      B(0,.278,y,3.996,.697,F-.028,stoneC,stone)
      for(let n=-1;n<=1;n++)B(n*.875,.656,y+.446,.702,.199,2.782,0x3a5766,sash,.28+j*.091)
     }
    }else{
     B(x,.064,y+.862,3.144,.248,2.116,0x395769,sash,((27+5*i+9*j)%31)/31)
     B(x,.15,y+.751,3.373,.444,.119,bone,cornice)
     if((s<0&&i<0)||i===2)B(x+.873,.428,y+.094,1.117,.731,.642,0xd5d0c3,condenser)
    }
   }
  }
  for(let k of [-11.822,11.822])B(k,.147,.197,.178,.285,14.807,0xae8871)
  // 影像东面露出的浅色分层带，按外廊压顶处理。
  if(s>0){
   for(let j=1;j<=4;j++){
    const y=y0+j*F-.141
    B(0,1.151,y,d+.211,2.098,.229,0xece9df,cornice)
    B(0,2.181,y-.119,d+.276,.268,.444,0xf4efe4,cornice)
    if(j===4)continue
    B(0,2.137,y+.327,d+.034,.169,.41,0xdcd9cc,stone)
    B(0,2.126,y+1.192,d+.028,.134,.094,0xb9bbb7,cornice)
    for(let c=-10;c<=10;c++)B(c*1.186,2.131,y+.726,.049,.062,.493,0x818885)
   }
   for(let k of [-11.984,-7.086,-2.364,2.364,7.086,11.984]){
    B(k,2.034,3.983,.243,.261,11.102,0xe5e0d7,stone)
    if(abs(k)>4.05)B(k,2.036,.11,.245,.263,3.922,0xd0cbbe,stone)
    if(abs(k)>10)for(let j=1;j<=3;j++)B(k,1.168,y0+j*F+.173,.189,1.84,.762,bone,stone)
   }
  }
 })
 for(let s of duo)at(0,z0+d*.5*s,s>0?0:PI,()=>{
  for(let i=-1;i<=1;i++)for(let f=0;f<4;f++){
    if(i>=0&&s===1&&f<3)continue
    B(5.083*i,.046,1.339+f*F,2.534,.167,2.173,0x406579,sash,.447+.069*f)
    B(5.083*i,.212,1.225+f*F,2.924,.513,.123,bone,cornice)
  }
 })
 B(2.581,11.658,.029,9.738,4.228,11.193,0xcdad8b,stone)
 B(2.581,11.725,11.22,10.32,4.69,.361,bone,cornice)
 for(let j=0;j<3;j++){
  B(2.581,13.819,1.27+F*j,7.629,.184,2.019,0x3a5965,curtain,.342+.136*j)
  for(let s of duo){
   B(2.581+2.036*s,13.932,1.228+j*F,.193,.264,2.23,stoneC)
   B(2.581+4.93*s,11.957,1.161+j*F,.256,1.904,2.123,0x425e66,sash,.28+j*.179)
  }
 }
 B(2.581,11.725,11.573,10.074,4.188,.182,0x4c4748,roofFelt)
 B(2.581,13.792,11.724,10.178,.178,.294,0x94918c,stone)
 for(let s of duo)B(2.581+4.944*s,11.529,11.736,.236,4.319,.271,0x928b86,roof)
}

// 天赐庄北区学术报告厅（位于遐思楼南侧、逸扬楼西侧）
// 多边形两层浅米墙主体、老砖柱、乳白檐带、南门两座八角侧塔与中央红褐色攒尖顶、扇面宽台阶及东向架空连通廊
function northSmallTheater(){
 const wallBeige=0xe6dcc8,wallShade=0xd8ceb8,plinthCol=0x8c503f,plinthCap=0xc9bfa8
 const brickCol=0xa15540,brickDark=0x8d4836,creamBand=0xefe8d7,creamDim=0xe3dac6
 const roofDark=0x3e4046,roofMid=0x494850,roofTop=0x595861,roofRim=0x55555e,greyTrim=0x73777d
 const tileRed=0xad5c49,winGlass=0x3c5c6e,doorGlass=0x2c4757,aluCol=0xc9cfcd,stepA=0xd1cabe,stepB=0xc5beb2

 // 局部平面9边形折线（逆时针，+z为南入口，+x东侧衔接连通廊）
 const poly=[
  [10.0,-7.70],[-7.0,-8.37],[-10.2,-5.17],[-10.6,3.10],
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

 // 1. 主体核心实体衬里（藏于外墙内侧，确保实体不中空）
 B(0.7,-1.1,0,16.0,11.2,8.82,wallBeige,stone)
 B(0.1,5.9,0,11.2,3.4,8.82,wallBeige,stone)

 // 2. 多边形主楼9段立面：勒脚、浅米墙、老砖柱、乳白檐带与竖向报厅高窗
 // 局部坐标系：+x沿边方向，+z朝外
 function drawBayWindow(ux,w,vLit){
  B(ux,0.06,2.02,w,0.14,5.48,winGlass,sash,vLit)
  B(ux,0.16,1.88,w+0.34,0.34,0.16,creamBand,cornice)
  B(ux,0.15,4.14,w+0.18,0.28,0.28,creamBand,cornice)
  B(ux,0.14,7.48,w+0.30,0.30,0.18,creamBand,cornice)
 }

 for(let i=0;i<poly.length;i++){
  let [x1,z1]=poly[i],[x2,z2]=poly[(i+1)%poly.length]
  let dx=x2-x1,dz=z2-z1,len=hypot(dx,dz),ang=atan2(-dz,dx)
  let mx=(x1+x2)*.5,mz=(z1+z2)*.5,eps=(i%2)*0.004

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
    B(0,0.18,8.16,len+0.42,0.52,0.50,creamBand,cornice)
    B(0,0.16,8.66,5.20,0.44,0.38,creamDim,cornice)

    // 退凹玻璃门与银铝门框（z_local=-1.14，入口完全敞通可走到门下）
    B(0,-1.14,0.60,4.88,0.24,3.22,doorGlass,curtain,0.84)
    B(0,-1.00,2.88,4.92,0.18,0.14,aluCol)
    for(let k=-2;k<=2;k++)B(k*1.18,-1.00,0.60,0.11,0.18,3.22,aluCol)
    for(let s of duo)B(s*0.24,-0.88,1.58,0.06,0.12,0.56,0xd8cfb8)

    // 入口出挑雨篷（净高3.82m，下设暖色筒灯）
    B(0,0.02,3.82,6.64,2.34,0.16,wallShade,cornice)
    B(0,0.06,3.96,6.88,2.44,0.38,creamBand,cornice)
    B(0,0.08,4.34,7.00,2.52,0.14,roofMid,roof)
    B(0,1.28,3.94,6.92,0.14,0.42,creamDim,cornice)
    for(let lx of [-2.0,0,2.0])B(lx,0.46,3.76,0.38,0.34,0.06,0xfff0c8,bulb,0.9)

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

   // 普通折边标准立面：深砖勒脚 + 压顶 + 浅米主体墙 + 乳白腰带 + 乳白顶檐
   B(0,-0.34,0,len+0.26,0.92,0.72,plinthCol,fired)
   B(0,-0.30,0.72+eps,len+0.30,1.02,0.14,plinthCap,cornice)
   B(0,-0.40,0.84,len+0.22,0.80,7.74,wallBeige,stone)
   B(0,0.06,4.16+eps,len+0.28,0.32,0.28,creamBand,cornice)
   B(0,0.14,8.16+eps,len+0.42,0.52,0.48,creamBand,cornice)

   if(i===0){
    // 北立面（17.01m）：5根老砖柱 + 4扇报厅竖向高窗
    for(let k=0;k<5;k++){
     let px=-7.55+k*3.775
     B(px,0.12,0.84,0.64,0.42,7.34,brickCol,fired)
    }
    for(let k=0;k<4;k++)drawBayWindow(-5.66+k*3.775,2.24,0.28+(k%3)*0.22)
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
   }else if(i===8){
    // 东立面（11.47m，南段z∈[0.225,3.605]接水平连通廊，北段外露）
    for(let px of [-2.02,1.82,len*.5-0.22])B(px,0.12,0.84,0.64,0.42,7.34,brickCol,fired)
    drawBayWindow(-0.10,1.94,0.46)
    drawBayWindow(3.66,1.94,0.68)
    // 连通廊下方底层附窗
    B(-3.92,0.06,1.18,2.16,0.14,2.06,winGlass,sash,0.36)
    B(-3.92,0.15,1.06,2.42,0.30,0.14,creamBand,cornice)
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

 // 5. 东面水平连通廊（x[9.81,20.556]，长10.746，宽3.38，中心z1.915，廊下净高>3.8m，+X端口预留敞开）
 const bx0=9.81,bx1=20.556,blen=bx1-bx0,bcx=(bx0+bx1)*.5,bcz=1.915,bw=3.38
 // 廊底纵梁与贴墙牛腿（净高4.05m，牛腿底3.86m，均大于3.8m不阻通行）
 for(let s of duo){
  B(bcx,bcz+s*1.28,4.05,blen,0.34,0.20,roofRim,cornice)
  B(bx0+0.68,bcz+s*1.28,3.86,1.36,0.38,0.19,plinthCap,cornice)
 }
 // 廊道底板与南北乳白下檐带
 B(bcx,bcz,4.25,blen,bw,0.50,wallBeige,stone)
 for(let s of duo)B(bcx,bcz+s*(bw*.5+0.04),4.24,blen,0.14,0.52,creamBand,cornice)
 // 南北侧墙、窗台、连续水平长窗与老砖肋柱（东端x=20.556不封墙，留出对接洞口）
 for(let s of duo){
  let wz=bcz+s*(bw*.5-0.20)
  B(bcx,wz,4.75,blen,0.40,0.90,wallBeige,stone)
  B(bcx,wz+s*0.06,5.60,blen,0.48,0.14,creamBand,cornice)
  B(bcx,wz+s*0.06,7.54,blen,0.52,0.44,creamBand,cornice)
  for(let k=0;k<5;k++){
   let px=bx0+0.44+k*2.465
   B(px,wz+s*0.04,4.75,0.48,0.48,2.80,brickCol,fired)
  }
  for(let k=0;k<4;k++){
   let wx=bx0+1.67+k*2.465
   B(wx,wz+s*0.04,5.74,1.96,0.22,1.80,winGlass,sash,0.45+(k%2)*0.22)
  }
 }
 // 廊道内顶板、暖色灯带与浅灰黑低坡屋顶
 B(bcx,bcz,7.60,blen,bw-0.64,0.36,wallShade,stone)
 for(let lx of [12.8,17.5])B(lx,bcz,7.54,1.40,0.34,0.06,0xfff0c8,bulb,0.85)
 B(bcx,bcz,7.96,blen,bw+0.24,0.26,roofMid,roof)
 B(bcx,bcz,8.22,blen,bw-1.08,0.24,roofTop,roof)
 for(let s of duo)B(bcx,bcz+s*(bw*.5+0.12),7.92,blen,0.16,0.14,greyTrim,cornice)
 // 东端对接门框上下收口（敞开洞口，方便接入逸扬楼）
 B(bx1-0.10,bcz,7.52,0.20,bw-0.44,0.44,creamDim,cornice)
 B(bx1-0.10,bcz,4.72,0.20,bw-0.80,0.10,stepA,stone)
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
 const configs={
  4:[11.662,15.876,4,0xe5ddd2,3,4],
  6:[16.208,10.684,3,0xeadac1,4,3],
  7:[15.248,10.537,3,0xe8d9bf,4,3],
  8:[21.422,10.51,3,0xe7d8be,5,3]
 }
 const [w,d,f,c,nx,nz]=configs[n],east=n===4,base=.354,F=3.344,top=base+F*f+(n%4)*.04
 const sh=east?0xc6baa9:0xd2baa3
 cover(0,0,w,d)
 B(0,0,0,w-.013,d+.178,base,0x94928c,stone)
 B(0,0,base,w-.012,d,top-base,c,stone)
 if(east){
  northFlatTop(w,d,top,0x525259,0xd6d3c7)
  northRoofHatch(-1.714,1.505,top+.277,6.145,3.891,.691,0xb3aca9,0x656066)
 }else northCourseRoof(w,d,top,c,n)
 for(let i=0;i<4;i++){
  let side=i%2,cnt=side?nz:nx,span=(side?d:w)-1.242,inc=span/cnt
  // 相接的山墙只在露出的那一档开窗。
  const joint=side&&!east&&!(i===1&&n===6||i===3&&n===8)
  at(0,0,i*H,()=>at(0,(side?w:d)*.5,0,()=>{
   const door=n===8?3:n===7?0:1
   for(let j=0;j<f;j++){
    const by=base+j*F
    if(j&&!joint)B(0,.06,by-.117,span+1.215,.177,.194,sh,cornice)
    for(let col=0;col<cnt;col++){
     if(joint&&col!==0)continue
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
  for(let s of duo)win(sx+s*2.05,sSouth,sFloors[j],1.95,1.74,'S',lit(s+2,j,3))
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
  B(0,.097,.516,d-.478,.256,6.337,0xe3e4df,wall)
  B(0,.222,.481,d-.582,.255,.233,gray,cornice)
  for(let j=-1;j<=1;j++){
   let x=j*4.393
   B(x,.223,4.868,3.096,.134,1.311,blue,pane,.159+(j+1)*.08)
   for(let i=-2;i<=2;i++)B(x+i*.77,.311,4.858,.089,.066,1.343,0xc1c6c0)
   B(x,.329,4.765,3.408,.313,.13,ledge,cornice)
  }
  B(0,.343,3.451,d-.483,.277,.147,ledge,cornice)
  for(let x of [-4.417,0,4.417]){
   B(x,.323,1.069,1.597,.158,1.685,blue,sash,.156)
   B(x,.403,.959,1.786,.267,.117,ledge,cornice)
  }
  B(0,.318,6.649,d+.218,.486,.114,gray,cornice)
  for(let s of duo)B(s*7.149,.329,.123,.123,.172,6.795,frame)
 })
 // 南面窄窗反复出现，深色玻璃上保留横气窗与中央分格。
 function pair(x,y,span,v){
  B(x,.028,y-.094,span+.264,.18,1.986,0xc8cac5,wall)
  B(x,.132,y,span,.125,1.748,blue,pane,v)
  B(x,.213,y+.022,.083,.115,1.701,frame)
  B(x,.221,y+1.292,span+.039,.109,.068,frame)
  B(x,.243,y-.122,span+.377,.382,.123,ledge,cornice)
 }
 at(0,d*.5,0,()=>{
  for(let i=-4;i<=4;i++){
   let x=i*3.491
   pair(x,4.553,i%3?1.479:1.678,.207+((i+7)%4)*.059)
   pair(x,1.061,1.562,.246+((i+7)%3)*.052)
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
 const blue=0x436279,glass=0x40555b,clad=0xecebe3,fold=0xc1c8c9
 const w=10.312,d=21.384,f=3.519
 cover(0,0,w+.026,d+.022)
 B(0,0,0,w,d,10.819,clad,wall)
 B(0,0,.023,w+.108,d+.098,.617,0x707b85,stone)
 B(0,0,3.229,w+.176,d+.196,.372,blue,wall)
 B(0,0,10.751,w+.451,d+.384,.289,0x658799,cornice)
 B(0,0,10.993,w-.463,d-.444,.224,0x76716b,roofFelt)
 for(let s of duo){
  B(5.142*s,10.677,.312,.214,.245,10.524,blue,wall)
  B(5.142*s,-10.676,.312,.219,.218,10.517,blue,wall)
 }
 for(let [len,u,v,a,front] of [[w,0,d*.5,0,true],[d,w*.5,0,H,false],[w,0,-d*.5,PI,false],[d,-w*.5,0,-H,false]]){
  at(u,v,a,()=>{
   const side=len===d,count=side?5:2
   for(let floor=0;floor<3;floor++){
    const y=.128+f*floor
    for(let j=0;j<2;j++)B(0,.023,y+1.295+j*1.695,len-.183,.069,.027,fold)
    for(let i=0;i<count;i++){
     const x=side?(i-2)*3.989:(front?[-2.719,.985][i]:[-2.212,2.212][i])
     const span=side?(i%2?2.074:2.462):2.213
     if(front&&!floor)continue
     B(x,.092,y+.867,span+.296,.226,1.902,blue,cornice)
     B(x,.227,y+.953,span+.103,.084,1.748,0x222d36)
     B(x,.278,y+1.007,span-.077,.067,1.628,glass,sash,.223+((floor*5+i*7+4)%13)*.046)
     B(x,.192,y+.827,span+.351,.529,.129,0x54758c,cornice)
     if(side&&floor>0&&i>0){
      let ex=x-.67
      B(ex,.421,y-.078,1.113,.857,.144,0xc1c5c5,cornice)
      if(i===1||i===4||i===3&&floor===1)B(ex,.359,y+.074,.957,.623,.728,0xdce1dd,condenser)
     }
    }
   }
   for(let j=1;j<count;j++)B(-len*.5+len*j/count,.039,.62,.034,.086,10.161,fold)
  })
 }
 // 南端小门与转角铭牌
 B(-1.12,10.68,.236,3.683,.183,3.349,0x313c46,curtain,.552)
 for(let x of [-2.964,-1.12,.724])B(x,10.809,.275,.115,.148,3.27,0x648092,wall)
 B(-1.12,10.853,2.237,3.663,.062,.121,0x778891)
 B(-1.12,11.379,3.551,4.529,1.493,.186,0x446174,cornice)
 for(let j=0;j<2;j++)B(-1.12,11.747-j*.337,.154*j,4.417,1.872-j*.643,.154,0xc1c0b9,stone)
 const wine=0x703831
 B(3.693,10.859,4.006,1.827,.242,5.929,wine)
 B(3.693,10.865,3.827,1.551,.239,6.264,wine)
 B(3.693,11.003,9.087,.694,.069,.58,ivory)
 B(3.693,11.012,9.155,.802,.075,.447,ivory)
 lettering(4.018,11.046,6.581,'出国留学培训基地',4.303,.505,milk,true)
 lettering(3.366,11.045,8.024,'教育部',1.494,.449,milk,true)
 lettering(3.366,11.043,5.657,'CSCSE',1.934,.311,0xe6c6b1,true)
 lettering(3.987,10.803,2.548,'5',1.617,1.811,0x212e49)
 lettering(4.813,10.792,2.453,'号楼',.718,.351,0x212e49,true)
 for(const z of [-6.273,1.082]){
  B(-4.423,z,11.212,1.024,2.869,.257,0x575653,roofFelt)
  B(-4.778,z,11.464,.248,2.994,.212,0x86807c,stone)
 }
}

// 工科楼以北。入口、楼号和球场数量参考校方导览与考点路线图。
function northCourses(S){
 S('nTest','雅思考试中心',418.824,-952.31,11.283,'教学','沿操场东侧往北，先看到网球场对面的白楼。绕过白楼东侧，后面的小院里有一座深灰屋顶的折角楼。',{rank:3,size:77,angle:-.91,elev:.715,entry:[424.626,-934.02],alias:'北区雅思考点 雅思机考考点 IELTS 苏州大学雅思考试中心'},northExamHouse)
 S('nTrain','国际培训学院',506.281,-933.743,11.688,'教学','北校区5号楼。白色外墙用蓝边收口，转角上有出国留学培训基地的竖牌。',{rank:2,size:48,angle:.679,entry:[505.174,-912],alias:'北区5号楼 北校区5号楼 北区五号楼 出国留学培训基地 教育部'},northTrainingBase)
 S('nFour','北区4号楼',521.291,-968.482,15.403,'教学','从电子信息楼北侧向北拐进小院，西边是4号楼，东边是北6宿舍。',{rank:5,size:49,angle:-.684,entry:[520.29,-949.443],alias:'北校区4号楼 北校区四号楼'},()=>northCourseCluster(4))
 S('nSix','北6宿舍',545.794,-969.375,18.902,'生活','在电子信息楼北边的小院里，西南角有一个向外伸出的小楼梯间。',{rank:4,size:46,angle:.583,short:'北6',entry:[541.781,-949.443],alias:'北区学生宿舍 北校区宿舍 北区北6宿舍 北六宿舍 北6号宿舍'},northSixHome)
 for(let [n,x,z,entry] of [[8,449.85,-928.782,453.886],[7,468.185,-932.117,462.933],[6,483.913,-935.865,482.042]]){
  let name='北区'+n+'号楼'
  let desc=n===8?'这一排最西面的小楼，往西经过雅思考试中心，就到操场了。':n===7?'红瓦屋顶在这里折了一下，向西连着8号楼，往东北是6号楼。':'这一排的东端有一块浅色屋顶平台。东面是国际培训学院，往南能看到网球场。'
  S('nCourse'+n,name,x,z,n===7?12.982:12.922,'教学',desc,{rank:5,size:52,angle:n===7?-.525:.455,entry:[entry,-912],alias:'北校区'+n+'号楼 北校区'+'六七八'[n-6]+'号楼 北区教学办公楼'+(n===6?' 苏州医学院 社会培训':'')},()=>northCourseCluster(n))
  reserve(entry,(z-912)*.5,7.657,-912-z)
  rect(entry,(z-912)*.5,4.486,-912-z,'#cec6b8',0,.493)
 }
 reserve(504.132,-918.283,12.784,8.178)
 rect(505.154,-919.566,6.611,11.941,'#c7bfb5',0,.518)
 at(417.527,-924.812,0,northPitchHouse)
 reserve(418.637,-934.921,39.636,5.141)
 rect(418.355,-934.698,37.742,3.736,'#c5c2ba',0,.39)
 reserve(436.468,-930.216,5.168,37.957)
 rect(435.732,-924.837,5.213,4.296,'#b4b2a5',0,.269)
 rect(534.938,-954.12,42.064,9.707,'#c3bdb2',0,.81)
 reserve(534.595,-954.386,44.61,14.082)
 for(let [x,z,h] of [[404.472,-937.347,11.86],[403.698,-953.529,10.518],[442.78,-943.667,13.486],[468.756,-919.651,9.655],[476.39,-925.19,8.311],[493.37,-921.113,10.976],[496.819,-937.495,10.573],[514.217,-945.245,8.79],[530.21,-962.893,11.828],[560.611,-958,12.815],[576.13,-957.6,13.596]])tree(x,z,h,.261+x%7*.06)
 // 北界的两排低层背景楼，沿小路错位布置。
 for(let [j,x,z] of [[0,465.595,-960.631],[1,470.281,-979.542]]){
  at(x,z,0,()=>{
   for(let [u,v,w] of (j?[[0,0,50.347]]:[[-14.428,2.244,19.891],[9.613,-2.24,28.191]])){
    at(u,v,0,()=>{
     cover(0,0,w,10.214)
     B(0,0,0,w,10.214,12.132,0xe8e3d9,stone)
     northCourseRoof(w,10.214,12.141+v*.015,0xe8e3d9,j?10:u<0?11:9)
     for(let s of duo)for(let k=0;k<4;k++){
      let m=round(w/3.67)
      for(let col=0;col<m;col++)B((col+.5-m*.5)*w/m,s*5.187,.994+k*3.043,2.149,.21,1.532,0x455559,sash,.186+((k*11+col)%7)*.083)
     }
    })
   }
  })
 }
 reserve(427.117,-954.763,12.989,9.575)
 forest(402,-981,501,-949,37,9.48,13.175)
 for(let z of [-987.467,-982.572]){
  row(505.431,z,561.251,z,6.622,11.218,[.21,.36,.64,.815],{strict:true})
 }
 row(561.276,-967.223,618.65,-958.108,7.81,12.467,[.115,.32,.26,.64],{strict:true})
 for(let [x,z] of [[496.912,-968.772],[507.757,-973.455],[508.875,-964.738],[457.672,-940.441],[441.357,-938.283],[430.145,-963.421],[424.712,-967.11]])tree(x,z,12.42,.264)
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
  rect(x,z,24.836,16.481,'#508f7e',0,.189)
  rect(x,z,22.261,11.337,line)
  rect(x,z,21.889,10.972,'#3a8a80')
  for(let s of duo){
   rect(x,z+s*4.081,21.938,.153,line)
   rect(x+s*5.923,z,.163,8.219,line)
   rect(x+s*10.718,z,.556,.149,line)
  }
  rect(x,z,11.941,.157,line)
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
