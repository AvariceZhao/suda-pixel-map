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
 const y0=.26,F=3.226,plinthH=.38
 const eaveY=y0+f*F+.06

 // 门厅楼梯间出挑与檐口尺寸，严格约束总占地 |x|<=11.696, |z|<=9.366
 const stairW=3.96,halfStair=stairW*.5
 const projD=hz>7.4?.94:1.18
 const zStair=hz+projD

 // 白墙微差、楼梯间亮白、镶灰腰线、黑褐窗框与平顶女儿墙
 const wWall=[0xedeae0,0xf0efe9,0xebe7dc,0xefeee8,0xece9df][idx]
 const wStair=[0xf5f4ee,0xf6f6f2,0xf4f2ea,0xf5f5f0,0xf3f1ea][idx]
 const cPlinth=0x878b90,cBelt=0x6a6f75,cEave=0xd3d6d8
 const cFrame=0x36312d,cSill=0x4c4743,cGlass=0x2f4049
 const cPipe=0xd4d7d5,cWire=0x2d3135,cAc=0xebe7da,cBrk=0x484c52
 const cBlue=0x2658a4,cDoor=0x2c3e48,cStep=0xbcb9b1

 // 地面排除树木：仅覆盖主体及门厅范围，保留前方行走通道
 cover(0,0,w+.30,d+.30)
 cover(0,hz+projD*.5,stairW+.30,projD+.20)

 // 局部辅助：在当前立面（z=0,+z向外）绘制黑褐窄长窗框与带夜灯窗格
 function winBox(x,z,y,ww,hh,v,withSill){
  B(x,z+.03,y,ww,.08,hh,cFrame)
  B(x,z+.06,y+.07,ww-.14,.06,hh-.14,tint(cGlass,.92+v*.15),sash,v)
  if((idx===2||idx===3)&&ww>1.2)B(x,z+.101,y+.055,.062,.047,hh-.105,cFrame)
  if(withSill)B(x,z+.08,y-.07,ww+.10,.18,.07,cSill,cornice)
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

 // 1. 建筑主体、深灰勒脚与顶檐挑板
 B(0,0,0,w+.14,d+.14,plinthH,cPlinth,stone)
 B(0,0,plinthH,w,d,eaveY-.18-plinthH,wWall,stone)
 B(0,0,eaveY-.18,w+.68,d+.76,.18,cEave,cornice)

 // 2. 各层连续镶灰腰线（主体四面 + 楼梯间三面无缝包绕，顶层贴檐底收口）
 for(let j=1;j<=f;j++){
  let yBelt=j===f?eaveY-.36:y0+j*F-.16
  let hBelt=j===f?.18:.28
  B(0,0,yBelt,w+.10,d+.10,hBelt,cBelt,stone)
  B(0,hz+.05+(projD*.5),yBelt,stairW+.10,projD,hBelt,cBelt,stone)
 }

 // 3. 南侧凸出楼梯间与下凹入口门厅（y=3.63起挑，底层退凹留阴影与低台阶）
 B(0,hz-.18+(projD+.18)*.5,3.63,stairW,projD+.18,eaveY-.18-3.63,wStair,stone)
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
 const yBelt1=y0+F-.16
 B(halfStair-.24,zStair+.06,yBelt1+.438,.22,.10,.26,0x6a473a)
 if(idx===2)blueBadge(0,zStair+.076,yBelt1+.447,8)
 // 北7的圆牌在东头短墙上，贴着第一道腰线的下沿。
 if(idx===3)at(hx,hz-1.126,H,()=>blueBadge(0,.024,yBelt1-.447,7))

 // 入口外突的楼梯间也压平收口
 B(0,hz+.46*projD,eaveY-.188,stairW+.39,projD+.697,.314,cEave,cornice)
 B(0,hz+.54*projD,eaveY+.126,stairW+.165,projD+.347,.12,0x807e7a,roof)

 // 楼梯间二层以上半层高平台窗
 for(let j=1;j<f;j++){
  let wy=y0+j*F+.56
  winBox(0,zStair,wy,1.68,1.92,.45+((idx+j)%3)*.18,true)
 }

 // 4. 南立面（+z主立面）：房间窄长窗、梯旁窄竖窗、空调外机与支架、晾衣杆、立管、电线
 const wingStart=halfStair+1.28,wingEnd=hx-.56,wingSpan=wingEnd-wingStart
 const bx0=wingStart+wingSpan*.26,bx1=wingStart+wingSpan*.78
 const southCols=[-bx1,-bx0,bx0,bx1]

 for(let j=0;j<f;j++){
  let fy=y0+j*F
  for(let k=0;k<4;k++){
   let cx=southCols[k]
   winBox(cx,hz,fy+.88,idx===3?1.638:1.34,2.00,litVal(1,k,j),true)
   // 外机位：二层及以上全列布置于窗内侧、腰线上方；一层布置于外侧两列近勒脚处
   let side=k<2?-1:1
   let acX=cx-side*(idx===3?1.317:1.12)
   if(j===0){
    if(k===0||k===3){
     B(acX,hz+.24,.56,.84,.42,.60,cAc,condenser)
     B(acX,hz+.25,.48,.80,.46,.08,cBrk)
    }
   }else{
    let ay=fy+(idx===3?.821:.25)
    B(acX,hz+.24,ay,.84,.42,.60,cAc,condenser)
    if(j<=2||idx===3)B(acX,hz+.25,ay-.08,.80,.46,.08,cBrk)
   }
  }
  // 紧邻楼梯间一侧的窄长竖窗（二层及以上）
  if(j>=1)winBox(slitSide*(halfStair+.70),hz,fy+.86,.64,2.04,litVal(2,0,j),false)
 }

 // 二、三层窗下细晾衣杆与少量确定性晾晒点缀
 const clothCols=[0x58738a,0xdcc8a4,0xb65949,0xe6e3d8,0x4e646e]
 if(idx===3){
  for(let j=1;j<f;j++)for(let [k,cx] of southCols.entries()){
   const y=y0+j*F+.834,dry=hz+.87
   B(cx,dry,y,2.164,.065,.054,0x777877)
   for(let s of duo)B(cx+s*.923,hz+.47,y,.055,.86,.055,0x636669)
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

 // 南立面四根竖向雨落立管与底部弯头
 for(let px of [-(hx-.28),-(halfStair+.12),halfStair+.12,hx-.28]){
  B(px,hz+.08,.24,.10,.10,eaveY-.44,cPipe)
 }
 for(let s of duo)B(s*(halfStair+.12),hz+.14,.10,.12,.18,.18,cPipe)

 // 一二层腰线下方水平明装电线（沿主墙绕过楼梯间凸体）
 const wireY=yBelt1-.12
 B(-(hx+halfStair)*.5,hz+.08,wireY,hx-halfStair-.24,.05,.05,cWire)
 B((hx+halfStair)*.5,hz+.08,wireY,hx-halfStair-.24,.05,.05,cWire)
 for(let s of duo)B(s*(halfStair+.08),hz+.08+projD*.5,wireY,.05,projD,.05,cWire)
 B(0,zStair+.08,wireY,stairW+.20,.05,.05,cWire)

 // 5. 北立面（-z背面）：较窄实用窗、居中走廊竖窗带、北侧小后门与少量外机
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

 // 6. 东西山墙（±x，详略区分：西侧居中走廊竖窗，东侧偏置窄窗+电表箱，无楼号字）
 at(-hx,0,-H,()=>{
  winBox(0,0,1.88,.86,.92,litVal(4,0,0),false)
  for(let j=1;j<f;j++)winBox(0,0,y0+j*F+.92,.86,1.94,litVal(4,0,j),false)
  B(-hz+.42,.08,.24,.10,.10,eaveY-.44,cPipe)
 })
 at(hx,0,H,()=>{
  for(let j=0;j<f;j++)winBox(1.55,0,y0+j*F+.96,.84,1.86,litVal(5,0,j),false)
  B(-hz+.42,.08,.24,.10,.10,eaveY-.44,cPipe)
  B(-2.10,.12,.92,.56,.22,.72,0x8c9296,cornice)
 })

 // 北9、北10顶上各有一方小白帽。另三座的东端有一整条浅色顶面。
 northFlatTop(w,d,eaveY,[0x4d4949,0x48494c,0x46464a,0x484449,0x49494e][idx],0xc7c7c0)
 const low=idx<2
 const tx=low?(idx?-1.16:1.727):2.891,tz=low?(idx?1.214:-.738):-.678
 northRoofHatch(tx,tz,eaveY+.302,low?3.45:2.847,low?3.33:2.98,low?1.235:.919,wWall,low?0xe6e1d3:0x999b99)
 if(!low){
  const l=d-1.349,x=hx-2.43
  for(let k=0;k<5;k++){
   let z=(k-2)*(l-.48)/4
   for(let s of duo)B(x+s*1.508,z,eaveY+.296,.164,.234,.582,cBelt)
   B(x,z,eaveY+.858,3.745,.24,.138,cEave)
  }
  B(x,0,eaveY+.996,3.943,l,.143,idx===4?0xb6bbba:0xd9d8cc,roof)
  for(let s of duo)B(x+s*1.822,0,eaveY+1.13,.119,l,.077,wStair,roof)
  for(let k=-2;k<=2;k++)B(x,k*l/5,eaveY+1.137,3.61,.074,.045,cEave)
  B(-4.341,1.247,eaveY+.289,.92,.831,.442,0xbdbcb3,stone)
  B(-4.341,1.247,eaveY+.731,1.154,1.013,.111,wStair,roof)
 }
}

// North-east residences. The two long rows both bend south at the east
// end. The two rows below them share a stair wing on the west.
function northLongHome(back){
 const wallC=back?0xeae8dd:0xf0eee6,rail=0xdddacf,pier=0xd0cec5,pan=0x415965
 const N=back?6:5,F=3.23,h=.427+F*N
 function rowWing(x,z,w,d,cols,end,stair){
  at(x,z,0,()=>{
   cover(0,0,w,d)
   B(0,0,0,w+.081,d+.107,.416,0x989792,stone)
   B(0,-.511,.399,w,d-1.022,h-.403,wallC,stone)
   // Balcony slabs are recessed into the south side.
   for(let side of duo)at(0,side===1?d*.5-1.025:-d*.5,side===1?0:PI,()=>{
    let gallery=side===1
    let s=(w-.6)/cols
    for(let j=0;j<N;j++){
     let py=.415+j*F
     if(gallery){
      B(0,.531,py-.135,w+.134,1.287,.164,pier,cornice)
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
       B(u,1.02,2.881,s+.491,2.261,.233,0xa8a5a0,cornice)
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
 B(wingX,wingZ,0,wingW,wingD,1.314,plinthCol,stone)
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
  arcBand(1.58,.28,0,1.32,plinthCol,stone,null,1.03)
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
 faceX(mainWest,expWinZ,-1,baseY+.90,1.68,.14,1.60,winCol,sash,glow(0,4,2))
 faceX(mainWest,expWinZ,-1,baseY+.78,1.90,.20,.12,trimWhite,cornice)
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
  B(s*4.94,front+.082,2.572,1.086,.178,.784,brass,cornice)
  if(s<0){
   lettering(-4.94,front+.192,2.825,'紫卿书院',.936,.215,0x51412d,false,false,true)
   lettering(-4.94,front+.193,3.104,'苏州大学',.704,.161,0x51412d,false,false,true)
   // 铜牌左边的侧墙上还有一块红色图案和三排小字。
   at(-6.504,front+1.342,H,()=>{
    for(let j=0;j<6;j++){
     B(-.827+.207*sin(.91*j),.04,2.418+j*.186,.216+j*.037,.059,.194,0xb02c36,6)
     if(j%2)for(let m=0;m<3;m++)B(-.128+.43*m,.039,2.574+j*.132,.332,.067,.067,j>2?0x755146:0x95393f)
    }
   })
  }else B(4.94,front+.187,2.672,.832,.062,.571,0xe4e2cf)
 }
 // 半圆形两层门廊。二层的上部是无字白墙，其下有两排通长的白框弧窗。
 const radius=3.491,arc=.466*PI,N=11,step=arc*2/N
 const strip=2*Math.tan(step*.5)
 for(let i=0;i<N;i++){
  let a=(i-5)*step
  at(0,front-.398,a,()=>{
   let r=radius,dx=(r+.038)*strip
   B(0,r-.22,.19,dx+.037,.411,1.435,0xb5b0a6,stone)
   B(0,r-.115,1.585,dx,.224,3.026,0x354454,pane,i%2?.595:.73)
   B(dx*.49,r-.031,1.583,.084,.17,3.065,white,6)
   B(0,r-.024,4.426,dx+.021,.154,.141,white,6)
   if(i===4||i===6)B(i===4?.376:-.376,r+.049,2.286,.049,.082,1.061,steel,6)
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
  B(0,z,0,8.936,run+.009,y-.037,0xada699)
  B(0,z+.012,y-.037,8.957,run+.026,.037,j%2?0xd9d0bd:0xe4dfcf)
 }
 for(let s of duo){
  const x=s*4.377
  for(let i=0;i<=8;i++)B(x,nose+i*.354,base-i*rise*1.131,.053,.053,.941,steel,6)
  for(let y of [.15,.725,.935]){
   overheadBar(x,nose,y+base,x,nose+2.866,y+.14,.062,steel)
   B(x,nose-1.554,base+y-.045,.062,3.13,.065,steel)
  }
  for(let i=0;i<6;i++)B(x,nose-.436-i*.513,base,.049,.048,.929,steel)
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
 function frontDoor(x){
  at(x,0,0,()=>{
   B(0,.091,base,5.34,.274,2.946,0x465159,curtain,.57)
   for(let j=-2;j<=2;j++)B(j*1.27,.269,base,.077,.115,2.924,0xb4b9b9)
   B(0,.283,2.698,5.271,.092,.11,0xa7afb1)
   for(let s of duo){
    B(2.941*s,.221,base,.494,.728,3.016,rail,stone)
    B(.144*s,.391,1.182,.064,.136,.762,milk)
   }
   B(0,1.196,3.225,7.986,3.012,.344,0x827367,cornice)
   B(0,1.169,3.543,8.24,3.369,.129,edge,cornice)
   for(let s of duo)B(s*1.926,1.54,3.153,1.613,.156,.079,0xfbedc3,bulb,.486)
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
   for(let a of duo)at(0,a*d/2,a>0?0:PI,()=>{
    const pitch=(w-1.127)/n
    for(let j=0;j<f;j++){
     let y=base+j*F
     if(machine)B(0,.207,y+2.829,w,.575,.137,edge,cornice)
     else B(0,.027,y+.069,w,.166,.224,rail,stone)
     for(let i=0;i<n;i++){
      const q=(i-(n-1)*.5)*pitch,u=a*q,v=((j*31+i*17+5)%37)/37
      if(a===1&&!j&&door===i){frontDoor(u);continue}
      if(i===stair){
       B(u,.291,y,pitch*.917,.596,F-.008,first?edge:machine?0xb17559:0x9c6956,first?stone:fired)
       B(u,.611,y+.43,pitch*.547,.174,F-1.027,0x35576d,curtain,.285+v*.34)
       B(u,.648,y+.334,pitch*.613,.258,.129,edge,cornice)
      }else if(machine&&!first){
       B(u,.103,y+.91,pitch*.919,.176,1.958,windowC,sash,v*.9)
       B(u-.03,.178,y+.897,.128,.137,1.991,edge)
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
 // 三四层通长窗台、窗眉与老式贴砖腰带（在北附楼屋顶之上完全可见）
 for(let j=2;j<4;j++){
  let fy=yBase+j*F,wy=fy+.94
  B(mx,-6.31,wy-.17,mw-.6,.36,.15,trimLight,cornice)
  B(mx,-6.33,wy+1.88,mw-.6,.40,.16,trimLight,cornice)
  B(mx,-6.24,fy+.06,mw-.4,.12,.70,tileBand,fired)
  B(mx,-6.27,fy-.08,mw-.2,.24,.14,trimGrey,cornice)
  for(let i=0;i<northWinX.length;i++){
   let wx=northWinX[i],ww=i>=10?3.40:3.15
   B(wx,-6.26,wy,ww,.16,1.86,winLab,sash,lit(i,j,5))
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
 const aF=3.30,aBase=.50,aTop=aBase+aF*2 // 7.10
 for(let sp of annexSpecs){
  let ax=(sp.x0+sp.x1)*.5,aw=sp.x1-sp.x0,az=-9.545,ad=6.67,step=(aw-1.8)/5
  // 附楼主体与北挑檐（北边最远 z = -12.88 - 0.40 = -13.28，严守 |z| <= 13.428）
  B(ax,az-.05,0,aw+.20,ad+.10,aBase,plinthC,stone)
  B(ax,az-.03,aBase,aw+.08,ad+.06,.68,tileDark,fired)
  B(ax,az,1.18,aw,ad,aTop-1.18,plasterDim,stone)
  B(ax,az-.14,aTop-.14,aw+.52,ad+.28,.14,roofDark,roof)
  B(ax,az-.20,aTop,aw+.80,ad+.40,.32,trimLight,cornice)
  // 低矮深灰四坡顶（顶高 7.42+1.44+0.20 = 9.06，清晰让出主楼三四层北窗）
  stepRoof(sp.x0-.40,sp.x1+.40,-13.28,-6.21,7.42,1.44,4,2.60,2.60,2.95,2.95,0)
  if(ax<-15)roofExhaust(ax,-9.60,8.25,1.5,1.1,1.05)

  // 附楼北立面 (z = -12.88)：工业化采光窗、对称砖柱、百叶与后勤门
  for(let j=0;j<2;j++){
   let fy=aBase+j*aF,wy=fy+.86
   B(ax,-12.97,wy-.16,aw-.55,.32,.14,trimLight,cornice)
   B(ax,-12.99,wy+1.80,aw-.55,.36,.15,trimLight,cornice)
   if(j===1){
    B(ax,-12.91,fy+.06,aw-.40,.12,.64,tileBand,fired)
    B(ax,-12.94,fy-.07,aw-.20,.22,.13,trimGrey,cornice)
   }
   for(let i=0;i<5;i++){
    let bx=sp.x0+.9+(i+.5)*step
    if(j===0&&i===1){
     // 后勤双开门 + 小雨篷 + 低踏步（最北 z = -13.24 < -13.428）
     B(bx,-12.92,aBase,1.86,.16,2.35,doorCol)
     B(bx,-13.06,aBase+2.42,2.30,.52,.18,trimLight,cornice)
     B(bx,-13.06,0,2.10,.36,.24,stepStone,stone)
    }else if(j===0&&i===4){
     B(bx,-12.93,wy,step*.60,.16,1.65,louverC,screenWall)
    }else{
     B(bx,-12.93,wy,step*.62,.16,1.78,winLab,sash,lit(i,j,15+sp.tag))
    }
   }
  }
  // 砖柱、排风立管与外机严格对齐窗间空隙
  for(let px of [sp.x0+.34,sp.x0+.9+2*step,sp.x0+.9+3*step,sp.x1-.34]){
   brickPier(px,-12.95,aBase,aTop-aBase,.54,.26,true,false)
  }
  ventStack(sp.x0+.9+step,-13.04,1.05,aTop-.14,0,-1)
  acUnits(sp.x0+.9+4*step,-13.08,aBase+aF+.52,1,aF)

  // 附楼东西山墙 (d = 6.67)
  for(let s of duo){
   let sx=s<0?sp.x0:sp.x1
   B(sx+s*.06,az,aBase+aF-.07,.20,ad+.08,.13,trimGrey,cornice)
   B(sx+s*.07,-12.60,aBase,.26,.48,aTop-aBase,brickCol,fired)
   for(let j=0;j<2;j++){
    let wy=aBase+j*aF+.86
    B(sx+s*.05,az,wy,.16,3.20,1.75,j===0&&s>0?louverC:winLab,j===0&&s>0?screenWall:sash,lit(j,sp.tag,18))
    B(sx+s*.10,az,wy-.16,.30,3.55,.14,trimLight,cornice)
   }
  }
 }

 // 两座北附楼间架空实验通风管桥（x[-19.3, -16.0], 高空跨越保持地面通行）
 B(-17.65,-8.60,5.65,3.30,.46,.46,ductCol,cornice)
 B(-17.65,-9.35,5.65,3.30,.36,.36,ductCol,cornice)
 for(let x of [-18.55,-16.75])B(x,-8.98,5.45,.16,1.35,.16,ductTrim)
}

// Low service buildings follow the stepped outline between the road
// and the canteen. The shop and parcel depot share one loading yard.
function northShops(parcel){
 const w=parcel?17.677:10.683,d=parcel?7.836:12.734,y=parcel?4.461:5.244
 const c=parcel?0xad7357:0xdecba3,t=parcel?0x32657c:0x347868
 cover(0,0,w,d)
 B(0,0,.014,w,d,y,c,parcel?fired:stone)
 B(0,0,.024,w+.134,d+.158,.399,0x8f8983,stone)
 northFlatTop(w-.21,d,y,parcel?0x4c494b:0x595457,parcel?0x827976:0xaaa295)
 if(parcel){
  northRoofHatch(-2.381,.243,y+.288,8.266,4.648,.667,0x6d6866,0x414046)
  B(6.766,-1.674,y+.287,2.351,1.493,.391,0xaaa7a0,condenser)
 }else{
  B(-3.616,-2.139,y+.277,2.759,4.155,.237,0x797270,roofFelt)
  for(let i of duo)B(3.611,i*1.84,y+.307,1.857,2.712,.597,0xa4a19a,condenser)
 }
 for(let s of duo)at(0,d*.5*s,s===1?0:PI,()=>{
  if(s===1){
   const door=parcel?-2.08:0,sz=parcel?10.13:w-1.07
   B(door,.041,.186,sz,.338,2.84,0x344a55,curtain,parcel?.62:.849)
   lineOf(6,sz,(x,p)=>B(door+x+p*.5,.239,.212,.093,.128,2.716,0xb3b8b2))
   B(door,.264,2.512,sz,.152,.117,0xc6c6ba)
   B(door,.259,.081,sz,.461,.164,0x9b9a92,stone)
   B(door,.381,3.116,sz+.524,.891,1.074,t)
   B(door,.88,3.027,sz+.951,1.955,.164,0xc8bfad,cornice)
   lettering(door,.869,3.713,parcel?'苏州大学快递服务中心':'教育超市',parcel?8.597:4.88,.729,0xf4f3dc,false,true)
   for(let u of duo){
    B(door+.191*u,.34,1.021,.055,.168,.59,milk)
    B(door+u*sz*.381,.242,1.29,.473,.05,.769,0xf5d7a6)
   }
   if(parcel){
    B(5.872,.175,.115,3.363,.316,2.946,0x5b6764,screenWall)
    for(let j=0;j<3;j++)for(let i=0;i<j+1;i++)B(4.649+j*.791,.695,.039+i*.462,.749,.723,.451,(i+j)%2?0xb1895d:0xcaa26e)
   }else{
    B(-.821,.742,4.164,2.811,1.317,.172,0x73746b,roof)
    for(let j=0;j<3;j++)B(3.74,.684+j*.567,.063,1.154,.547,.819,0x2c7665,screenWall)
   }
  }else{
   for(let k=-1;k<2;k++)B(k*w*.291,.051,1.742,w*.211,.164,1.42,k===1?0x676363:0x455869,k===1?screenWall:sash,.392)
   B(-w*.205,.333,2.947,1.234,.641,.846,0xc0c1bb,condenser)
  }
 })
 if(parcel)for(let j=-1;j<2;j++)B(w*.5+.081,j*2.147,1.732,.174,1.221,1.492,0x435766,sash,.201)
 else B(-w*.5-.056,-2.676,1.251,.19,4.616,1.957,0x465766,sash,.564)
}
// 浴室保留西侧长平台和东面缩短的一翼。北侧通道压缩了实景的南北长度。
function northWashHouse(){
 const bone=0xdfdad0,plinth=0x918c84,trim=0xccc6ba
 const w=16.641,d=19.785,h=7.419
 at(0,-.576,0,()=>{
  cover(0,0,w,d)
  B(0,0,.024,w,d,h-.024,bone,stone)
  B(0,0,0,w+.139,d+.109,.677,plinth,stone)
  B(0,0,3.522,w+.224,d+.229,.241,0xf1eade,cornice)
  northFlatTop(w,d,h,0x8e8b85,0xd3cdc0,1)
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
  at(-w*.5,0,-H,()=>{
   for(let f=0;f<2;f++)for(let i=-3;i<=3;i++){
    let x=i*2.672
    if(!f&&abs(i)<=1)continue
    B(x,.117,1.956+f*3.541,1.963,.257,1.146,0x6c8079,sash,.168+((i+f+5)%4)*.136)
    B(x,.145,1.813+f*3.541,2.208,.322,.142,0xe6e0d6,cornice)
   }
   for(let k of [-9.217,-4.021,4.021,9.217])B(k,.147,.335,.164,.26,7.039,0x9e8d80)
   B(0,.128,.294,6.721,.307,2.612,0x61564c)
   for(let k of duo){
    B(k*1.629,.293,.333,2.224,.194,2.272,0x44565b,curtain,.566)
    B(k*1.629,.441,.402,.103,.105,2.237,0xb1ad9c)
    B(k*1.629,.408,2.2,2.271,.141,.133,0xb1ad9c)
    B(k*3.386,1.825,.036,.343,.356,2.973,0xa6785d,fired)
   }
   B(0,1.1,2.908,8.711,2.882,.23,0x847565,cornice)
   B(0,2.24,3.095,6.782,.461,1.279,0x42727b,stone)
   lettering(0,2.502,3.732,'北区浴室',4.67,.865,0xf7f4d9,false,true)
   steps(6.438,2.164,.325,2)
  })
  for(let s of duo)at(0,s*d*.5,s===1?0:PI,()=>{
   for(let i of [-1,0,1]){
    B(4.436*i,.074,1.871,3.504,.188,1.186,0x56676a,i===0?screenWall:sash,.35)
    B(4.436*i,.092,5.216,3.492,.198,1.352,0x6b797c,screenWall)
    B(4.436*i,.145,5.073,3.733,.333,.176,0x988772)
   }
  })
 })
 // 浅色附跨跟主屋相接，南端缩进，留出与 18 号楼之间的空隙。
 at(12.022,-1.421,0,()=>{
  const u=7.401,v=17.662
  cover(0,0,u,v)
  B(0,0,.023,u,v,7.374,0xcfcabe,stone)
  northFlatTop(u,v,7.391,0xb4b3af,0xd6d2c6,-1)
  B(.43,-.328,7.678,3.251,15.44,.172,0xd5d3ce,roofFelt)
  for(let i of [-1,0,1])for(let s of duo)B(.421+s*.864,i*3.737-1.662,7.848,1.47,2.961,.401,0xc2c1be,condenser)
  for(let s of duo)B(.243,s*v*.5,4.996,4.936,.233,1.612,0x5e6863,screenWall)
  B(0,v*.5,.311,2.123,.186,2.738,0x626766,screenWall)
 })
 at(23.021,-3.682,0,()=>{
  const u=14.477,v=12.461
  cover(0,0,u,v)
  B(0,0,0,u,v,4.616,0xd4d1c8,stone)
  B(0,0,0,u+.113,v+.099,.446,plinth,stone)
  northFlatTop(u,v,4.616,0x4c494e,0x827f80)
  northRoofHatch(-1.06,-1.977,4.906,6.481,5.22,.824,0x7c7777,0x565457)
  for(let u of duo)B(4.196,u*3.149,4.899,1.315,1.63,.409,0xb2aea6,condenser)
  for(let s of duo){
   B(7.258,s*2.776,1.831,.227,3.936,1.524,0x536565,sash,.266)
   for(let i=-2;i<=2;i++){
    let door=s>0&&i===1
    B(2.723*i,s*6.237,door?.152:1.725,2.134,.22,door?2.815:1.37,door?0x737373:0x43595c,door?screenWall:sash,.348)
   }
  }
 })
}

// 北区 18 号楼。西段更长，东段退到浴室旁。
function northEighteen(){
 const wallW=0xc5bfb3,wallE=0xbfb9ad,wallA=0xb7b1a6
 const plinth=0x8d8b85,trim=0xaba59a,lintel=0xb3ada1,eaves=0xa7a298,coping=0x9a968e
 const feltW=0x5b534c,feltE=0x4c5054,feltA=0x474b4f
 const winGlass=0x405562,doorGlass=0x344c5c,aluDark=0x4a5158,pipeCol=0x5d6266,acCol=0xdcd9d0

 const wx=-5.224,wz=.951,ww=22.764,wd=6.5,wh=4.198
 const wL=wx-ww*.5,wR=wx+ww*.5,wN=wz-wd*.5,wS=wz+wd*.5
 const ex=12.056,ez=-2.128,ew=11.722,ed=6.697,eh=3.879
 const eL=ex-ew*.5,eR=ex+ew*.5,eN=ez-ed*.5,eS=ez+ed*.5
 const ax=9.75,aw=6.4,ad=1.92,az=eN-ad*.5
 const doorX=-.874,dW=2.36,dL=doorX-dW*.5,dR=doorX+dW*.5,recZ=wS-.36

 cover(wx,wz,ww+.06,wd+.05)
 cover(ex,ez,ew+.06,ed+.05)
 cover(ax,az,aw+.04,ad+.04,0,.9)

 function win(x,z,y,w,h,ang,v,shallow=false){
  at(x,z,ang,()=>{
   B(0,shallow?-.01:.01,y,w,shallow?.08:.12,h,winGlass,sash,v)
   B(0,shallow?.02:.06,y-.085,w+.16,shallow?.08:.16,.085,trim,cornice)
   B(0,shallow?.015:.045,y+h,w+.14,shallow?.07:.11,.095,lintel,cornice)
  })
 }

 function acBox(x,z,y){
  B(x,z+.21,y-.05,.94,.42,.05,pipeCol,cornice)
  B(x,z+.23,y,.86,.40,.54,acCol,condenser)
 }

 B(wx,(wN+recZ)*.5,.44,ww,recZ-wN,3.42,wallW,stone)
 B((wL+dL)*.5,(recZ+wS)*.5,.44,dL-wL,wS-recZ,3.42,wallW,stone)
 B((dR+wR)*.5,(recZ+wS)*.5,.44,wR-dR,wS-recZ,3.42,wallW,stone)
 B(doorX,(recZ+wS)*.5,3.06,dW,wS-recZ,.80,wallW,stone)
 B((wL-.04+wR)*.5,(wN-.02+recZ)*.5,0,ww+.04,recZ-wN+.02,.44,plinth,stone)
 B((wL-.04+dL)*.5,(recZ+wS+.04)*.5,0,dL-wL+.04,wS-recZ+.04,.44,plinth,stone)
 B((dR+wR+.04)*.5,(recZ+wS+.04)*.5,0,wR-dR+.04,wS-recZ+.04,.44,plinth,stone)

 B((wR+eL)*.5,(wN+eS)*.5,0,.046,eS-wN-.04,3.82,trim,stone)

 B(ex,ez,.42,ew,ed,3.13,wallE,stone)
 B((eL+eR+.04)*.5,(eN-.02+eS+.04)*.5,0,ew+.04,ed+.06,.42,plinth,stone)

 B(ax,az,.36,aw,ad,2.40,wallA,stone)
 B(ax,az-.025,0,aw+.06,ad+.01,.36,plinth,stone)

 B(wx,wz+.04,3.86,ww+.14,wd+.08,.12,eaves,cornice)
 B(wx,wz,3.90,ww-.44,wd-.44,.12,feltW,roofFelt)
 B(-12.4,wz,4.02,.36,wd-.58,.016,0x4e4740,roofFelt)
 B(-5.6,wz,4.02,.34,wd-.58,.016,0x504942,roofFelt)
 B(1.2,wz,4.02,.38,wd-.58,.016,0x4d4640,roofFelt)
 B(-9.0,wz-.52,4.02,3.10,2.10,.016,0x635b53,roofFelt)
 B(wx,wS-.11,3.98,ww,.22,.16,wallW,stone)
 B(wx,wN+.11,3.98,ww,.22,.16,wallW,stone)
 B(wL+.11,wz,3.98,.22,wd-.44,.16,wallW,stone)
 B(wR-.11,wz,3.98,.22,wd-.44,.16,wallW,stone)
 B(wx,wS-.11,4.14,ww+.04,.26,wh-4.14,coping,roof)
 B(wx,wN+.11,4.14,ww+.04,.26,wh-4.14,coping,roof)
 B(wL+.11,wz,4.14,.26,wd-.48,wh-4.14,coping,roof)
 B(wR-.11,wz,4.14,.26,wd-.48,wh-4.14,coping,roof)

 B(ex+.035,ez+.035,3.55,ew+.07,ed+.07,.12,eaves,cornice)
 B(ex,ez,3.59,ew-.42,ed-.42,.12,feltE,roofFelt)
 B(9.4,ez,3.71,.34,ed-.60,.016,0x42464a,roofFelt)
 B(14.7,ez,3.71,.34,ed-.60,.016,0x43474b,roofFelt)
 B(12.1,ez+.48,3.71,2.60,1.90,.016,0x54585c,roofFelt)
 B(ex,eS-.105,3.67,ew,.21,.155,wallE,stone)
 B(ex,eN+.105,3.67,ew,.21,.155,wallE,stone)
 B(eL+.105,ez,3.67,.21,ed-.42,.155,wallE,stone)
 B(eR-.105,ez,3.67,.21,ed-.42,.155,wallE,stone)
 B(ex,eS-.105,3.825,ew+.04,.25,eh-3.825,coping,roof)
 B(ex,eN+.105,3.825,ew+.04,.25,eh-3.825,coping,roof)
 B(eL+.105,ez,3.825,.25,ed-.46,eh-3.825,coping,roof)
 B(eR-.105,ez,3.825,.25,ed-.46,eh-3.825,coping,roof)

 B(ax,az-.025,2.76,aw+.10,ad+.05,.10,eaves,cornice)
 B(ax,az+.04,2.78,aw-.36,ad-.24,.10,feltA,roofFelt)
 B(ax-.6,az+.02,2.88,2.20,1.56,.016,0x3f4347,roofFelt)
 B(ax,eN-ad+.09,2.86,aw,.18,.13,wallA,stone)
 B(ax-aw*.5+.09,az+.09,2.86,.18,ad-.18,.13,wallA,stone)
 B(ax+aw*.5-.09,az+.09,2.86,.18,ad-.18,.13,wallA,stone)
 B(ax,eN-ad+.09,2.99,aw+.04,.22,.05,coping,roof)
 B(ax-aw*.5+.09,az+.10,2.99,.22,ad-.20,.05,coping,roof)
 B(ax+aw*.5-.09,az+.10,2.99,.22,ad-.20,.05,coping,roof)

 B(doorX,recZ+.03,.24,dW-.02,.06,2.82,0x222c33)
 for(let s of duo)B(doorX+s*(dW*.5-.05),recZ+.18,.24,.10,.36,2.82,trim,stone)
 B(doorX,recZ+.18,2.98,dW,.36,.08,lintel,cornice)
 B(doorX,recZ+.18,0,dW,.36,.24,0x9e9a92,stone)

 B(doorX,wS+.12,0,2.74,.24,.22,0xa5a198,stone)
 B(doorX,wS+.35,0,2.94,.22,.11,0x99958d,stone)
 for(let s of duo)B(doorX+s*1.44,wS+.22,0,.14,.44,.28,plinth,stone)

 B(doorX,recZ+.11,.26,2.14,.10,2.70,doorGlass,curtain,.62)
 for(let s of duo)B(doorX+s*1.06,recZ+.14,.24,.10,.14,2.74,aluDark)
 B(doorX,recZ+.14,2.90,2.22,.14,.08,aluDark)
 B(doorX,recZ+.14,2.24,2.14,.14,.08,aluDark)
 B(doorX,recZ+.14,.26,.09,.14,1.98,aluDark)
 B(doorX,recZ+.14,.26,2.14,.14,.16,0x586066)
 for(let s of duo)B(doorX+s*.13,recZ+.21,1.08,.045,.07,.44,0xcfd4d6)

 B(doorX,wS+.21,3.06,3.16,.48,.14,0x8c8982,cornice)
 B(doorX,wS+.21,3.20,3.22,.50,.05,coping,roof)
 B(doorX,wS+.455,3.05,3.18,.03,.16,aluDark,cornice)
 for(let s of duo)B(doorX+s*1.24,wS+.16,2.86,.12,.32,.20,0x7c7972,cornice)

 B(1.32,wS+.02,1.96,.84,.04,.60,0xd2d0c8,cornice)
 B(1.32,wS+.05,1.99,.78,.05,.54,0x446078,cornice)
 lettering(1.32,wS+.096,2.26,'18',.672,.365,milk)

 for(let [wxp,v] of [[-14.84,.18],[-11.31,.52],[-7.77,.12],[-4.24,.44],[3.85,.36]])win(wxp,wS,1.16,1.86,1.66,0,v)
 for(let [wxp,w2,v] of [[-14.84,1.80,.10],[-11.31,1.80,.32],[-7.77,1.80,.08],[-4.24,1.80,.26],[doorX,1.38,.42],[3.85,1.80,.14]])win(wxp,wN,1.18,w2,1.62,PI,v,true)
 for(let [wzp,v] of [[-.45,.28],[2.35,.46]])win(wL,wzp,1.16,1.56,1.62,-H,v)
 win(wR,2.72,1.18,1.38,1.56,H,.34)

 for(let [exp,v] of [[8.45,.24],[12.06,.48],[15.67,.16]])win(exp,eS,1.12,1.82,1.50,0,v)
 for(let [ezp,v] of [[-3.65,.22],[-.60,.38]])win(eR,ezp,1.12,1.54,1.50,H,v)
 win(15.55,eN,1.12,1.66,1.46,PI,.15,true)
 win(eL,-3.88,1.12,1.36,1.46,-H,.20)

 for(let [axp,v] of [[8.25,.12],[11.25,.18]])win(axp,eN-ad,1.66,1.18,.72,PI,v,true)

 at(ax+aw*.5,az,H,()=>{
  B(0,.01,.36,.94,.08,2.04,aluDark)
  B(0,.025,.38,.82,.06,1.98,0x64686b,cornice)
  B(0,.055,1.62,.52,.04,.46,winGlass,sash,.14)
  B(0,.12,0,1.02,.18,.34,plinth,stone)
 })

 for(let px of [-16.43,-13.07,-9.54,-6.01,-2.55,2.06,5.98])B(px,wS+.045,.44,.34,.09,3.42,trim,stone)
 for(let px of [-16.43,-9.54,-2.55,5.98])B(px,wN-.02,.44,.32,.04,3.42,trim,stone)
 for(let px of [6.40,10.25,13.86,17.72])B(px,eS+.045,.42,.32,.09,3.13,trim,stone)
 B(wL-.045,wz,.44,.09,.32,3.42,trim,stone)
 B(eR+.045,ez,.42,.09,.32,3.13,trim,stone)
 for(let s of duo)B(ax+s*(aw*.5-.14),eN-ad-.02,.36,.26,.04,2.40,trim,stone)

 B((wL+dL)*.5,wS+.03,3.06,dL-wL,.06,.08,lintel,cornice)
 B((dR+wR)*.5,wS+.03,3.06,wR-dR,.06,.08,lintel,cornice)
 B(ex,eS+.03,2.86,ew,.06,.08,lintel,cornice)
 B(wL-.03,wz,3.06,.06,wd,.08,lintel,cornice)
 B(eR+.03,ez,2.86,.06,ed,.08,lintel,cornice)

 for(let [rx,rz,rh] of [[-16.16,wS+.085,3.88],[6.72,eS+.085,3.57],[17.46,eS+.085,3.57]])B(rx,rz,.10,.09,.09,rh,pipeCol,cornice)

 for(let axp of [-11.31,-4.24])acBox(axp,wS,.49)
 for(let axp of [8.45,15.67])acBox(axp,eS,.47)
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
    B(0,.931,2.931,2.238,.134,1.419,0xebece5)
    B(0,1.002,3.134,.745,.065,.651,0x759788)
    B(0,1.048,3.203,.603,.052,.535,0xf0eddd)
    B(0,1.369,3.081,.512,.715,.1,0xb74421)
   })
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

// 北区操场西侧场外的几排住宅作为街景背景，不并入校内宿舍。
function northFieldRow(i){
 const w=30.038-i*.829,d=9.884,h=15.159
 cover(0,0,w,d)
 B(0,0,0,w,d,h,0xeae7dc,stone)
 B(0,0,.029,w+.107,d+.145,.78,0x9d9d97)
 const cap=i%2?0x969696:0x999b99
 at(-1.172,0,0,()=>serviceRidge(w-2.344,d+.16,h,1.818,0xe5e1d5,cap,0x858687,5))
 B(w*.5-1.148,0,h-.113,2.568,d+.367,.421,0xd6d6d2,cornice)
 B(w*.5-1.15,0,h+.309,2.129,d-.146,.062,0xaeaaa1,roofFelt)
 for(let k of duo){
  B(-1.288+k*w*.253,-2.267,h+.498,1.464,.943,1.368,0x6c7072,stone)
  B(-1.288+k*w*.253,-2.267,h+1.843,1.584,1.021,.171,0x4a5555,roof)
 }
 for(let s of duo)at(0,0,s>0?0:PI,()=>{
  for(let j=0;j<5;j++){
   let y=.057+j*3.016
   B(0,d*.5+.055,y+.324,w+.072,.126,.246,0xbec3c0,cornice)
   for(let k=-3;k<=3;k++){
    let x=k*w*.138
    if(s===1&&abs(k)===2){
     B(x,d*.5+.47,y+.203,3.556,1.015,2.658,0xe6e2d5,stone)
     B(x,d*.5+.959,y+1.072,3.462,.162,1.628,0x566770,curtain,.24+((j+i)%4)*.17)
     B(x,d*.5+.409,y+2.784,3.864,1.381,.182,0xf2efde,cornice)
    }else B(x,d*.5+.104,y+.901,2.257,.236,1.581,0x455965,sash,.186+((j*7+i*k+33)%8)*.083)
   }
  }
 })
 for(let s of duo)for(let j=1;j<5;j++)B(s*w*.5,0,.889+3.006*j,.155,1.698,1.551,0x49616c,sash,.523)
}

// The west end faces the track. Six floors per the refurbishment notice.
// The roof, metal cap and cable run are visible in the rooftop photograph.
function northArtHall(){
 const chalk=0xd7c6b6,porcelain=0xe3dacc,rust=0xb37962,plinthC=0x8c8279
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
  for(let i=-14;i<=14;i++){
   const x=i*bay
   if(i===(a===1?6:-6))continue
   const stair=(a<0?i===9:i===-9)
   if(stair)B(x,.201,.512,bay,.472,top-.557,rust,fired)
   for(let j=0;j<f;j++){
    let y=base+j*F
    const shine=(((i+14)*17+j*11+22)%37)/37
    if(stair){
     B(x,.488,y+.324,2.472,.212,2.89,0x355664,curtain,.373+j*.071)
     B(x,.579,y+.268,2.709,.252,.148,porcelain,cornice)
    }else{
     const w=j?3.144:2.673
     B(x,.066,y+.889,w,.193,2.221,0x416373,sash,shine)
     B(x,.133,y+.762,w+.235,.344,.138,0xe6dace,cornice)
     if((a<0&&shine>.498)||(a>0&&shine>.826))B(x+1.416,.433,y+.072,1.097,.732,.666,0xdddad2,condenser)
    }
   }
  }
  for(let j=0;j<6;j++){
   let y=.448+j*F
   B(0,.032,y+.017,width,.125,.221,0xbd9f8c,stone)
   if(j)B(0,.046,y-.159,width,.098,.096,0x927f72)
  }
  for(let i=-14;i<15;i+=3){
   const x=(i+.536)*bay
   B(x,.164,.217,.175,.275,top-.504,0xb7aa9d)
   B(x,.16,top-1.011,.293,.412,.553,0xb5aa9b,stone)
  }
  const d=6*bay*a
  at(d,0,0,()=>{
   B(0,.163,base,bay+.11,.435,top-base-.283,0x775b4c,stone)
   for(let j=1;j<f;j++){
    B(0,.413,base+F*j+.115,bay-.411,.248,F-.413,0x2c4a61,curtain,.352+j*.083)
    B(0,.522,base+F*j+.124,.142,.229,F-.316,0xb2bbc1)
   }
   for(let s of duo)B(s*(bay*.5+.244),.347,base,.597,1.083,top-base-.221,rust,fired)
   B(0,.434,base,bay,.166,3.213,0x354e5d,curtain,.57)
   for(let i=-2;i<=2;i++)B(i*1.095,.586,base,.126,.169,3.11,0xb6b8b7)
   B(0,.607,2.927,4.637,.162,.15,0xc3b8a6)
   for(let s of duo){
    B(.148*s,.725,1.273,.071,.154,.628,porcelain)
    B(s*4.215,2.343,.01,.437,.498,3.874,0x8e604a,fired)
    B(s*3.035,2.02,3.676,.726,.458,.137,0xfef0c7,bulb,.695)
   }
   B(0,1.456,3.76,10.36,3.296,.261,0x906251,stone)
   B(0,1.533,4.011,10.691,3.341,.152,0x763d31,cornice)
   B(0,3.042,3.93,5.734,.483,1.329,0x785143,stone)
   lettering(0,3.316,4.611,'知行楼',3.926,1.026,0xf3dbb0,false,false,true)
   steps(9.216,3.228,base,3)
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

// 苏大北区自主创新广场：严格按OSM轮廓分东侧5层长楼、西侧4层长翼与北端机房，含一层挑廊石柱、上层黑灰竖百叶与通高玻璃窗、外开窗及台阶扶手
function northInnovationBlock(){
 const stoneWhite=0xebeae3,stoneCap=0xf4f3ed,stonePier=0xdddcda
 const colStone=0xc5c8cb,colBase=0x9ba0a6,colWarm=0xd4cdc0,plinthCol=0xbab8b2
 const soffitDark=0x586068,coreDark=0x252d36,roofDeck=0x858b91
 const louverBack=0x2a3037,louverFin=0x3c434c,frameDark=0x323840,frameAlu=0x9ba3a9
 const glassMain=0x3d5c6e,glassDeep=0x314e5e,glassOpen=0x8eb0c2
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
    B(uc,.17,yStart,bw,.34,totH,stonePier,stone)
   }else if(kind==='L'){
    // 黑灰竖百叶：screenWall背板 + 少量立体竖百叶肋，控制总盒数
    B(uc,.09,yStart,bw-.04,.18,totH,louverBack,screenWall)
    let fins=max(2,min(4,round(bw/.85)))
    let step=(bw-.24)/(fins-1)
    for(let k=0;k<fins;k++){
     B(u0+.12+k*step,.25,yStart,.09,.14,totH,louverFin)
    }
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
 for(let cz of [-12.07,-8.35,-.85,2.87])colPier(-15.27,cz)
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

 // 西翼面西退凹墙 (x=-13.40)：左右通高玻璃+暖灰石柱垛，中央z=-4.6为主入口大门
 at(-13.40,-4.6,-H,()=>{
  at(-4.0,0,0,()=>groundGlassRun(3.1,2,1,1))
  at(4.0,0,0,()=>groundGlassRun(3.1,2,0,2))
  for(let s of duo)B(s*2.25,.15,y0,.54,.30,y1-y0-.14,colWarm,stone)
  // 主入口通高玻璃门厅与两扇微开玻璃平开门
  B(0,.10,y0,3.96,.20,y1-y0-.24,0x243a47,curtain,.82)
  B(0,.22,y0+2.56,4.02,.10,.14,frameAlu)
  for(let lx of [-1.96,-.98,.98,1.96])B(lx,.22,y0,.10,.12,y1-y0-.24,frameAlu)
  for(let s of duo){
   at(s*.94,.42,s*.38,()=>{
    B(0,0,y0+.04,.07,.84,2.42,frameAlu)
    B(0,0,y0+.14,.04,.68,2.18,glassOpen,pane,.52)
   })
  }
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
  // 向西挑出1.85m（最西端x=-17.55 > -17.7）的白色石质门厅雨棚与筒灯
  B(0,.92,y1-.08,7.60,1.85,.66,stoneWhite,cornice)
  B(0,.94,y1+.58,7.68,1.90,.12,stoneCap,roof)
  B(0,.88,y1-.18,7.20,1.72,.10,soffitDark)
  for(let lx of [-2.4,0,2.4])B(lx,1.05,y1-.22,.46,.38,.05,0xfff3d2,bulb,.9)
  // 入口两侧暗灰石材门套立板（留空中央通行）
  for(let s of duo)B(s*3.52,.52,y0,.36,1.04,y1-y0-.18,frameDark,stone)
  // 面西入口三级花岗岩台阶与不锈钢扶手（向西至x=-17.50）
  stairBlock(6.40,1.80,y0,3,true,true)
  // 入口北侧无障碍低坡护栏（贴近实拍柱廊扶手）
  B(-3.55,1.05,y0,.06,1.50,.06,railCol)
  B(-3.55,.35,y0,.06,.06,.78,railCol)
  B(-3.55,1.65,.12,.06,.06,.82,railCol)
  B(-3.55,1.05,y0+.74,.06,1.50,.06,railCol)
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

 // 标准层白色石质横向层间线脚（凸出立面0.04m）
 for(let ly of [y2+winH,y2+fH+winH]){
  B(-7.39,-4.6,ly,16.70,15.88,.42,stoneWhite,cornice)
  B(8.20,1.3,ly,14.48,33.48,.42,stoneWhite,cornice)
  B(6.20,-16.74,ly,10.48,2.60,.42,stoneWhite,cornice)
 }
 // 东楼4/5层间腰线
 B(8.20,1.3,y2+2*fH+winH,14.48,33.48,.42,stoneWhite,cornice)

 // 转角白色石柱墩（各外转角0.34x0.34，避免邻面交错）
 const hW=3*fH-.42,hE=4*fH-.42
 B(-15.53,-12.33,y2,.34,.34,hW,stonePier,stone)
 B(-15.53,3.13,y2,.34,.34,hW,stonePier,stone)
 B(15.23,17.83,y2,.34,.34,hE,stonePier,stone)
 B(1.17,17.83,y2,.34,.34,hE,stonePier,stone)
 B(15.23,-15.23,y2,.34,.34,hE,stonePier,stone)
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
}

// 苏大北校区丝韵楼：三段贴合平面、临街低坡屋面、红褐三层砖墙、暖白细边窄窗与南北入口
function northSilkSchool(){
 const brickCol=0x8d4738,brickDark=0x7a3c2f,ridgeCol=0x524e54
 const plinthCol=0x76736d,plinthCap=0xdad2c3
 const beltCol=0xe5dccb,trimWarm=0xe8dfd0,trimBright=0xf0e8da,trimSill=0xddd3c1
 const glassBase=0x364e5d,doorGlass=0x2c4250,doorWood=0x5a3628
 const stepCol=0xb8b2a6,stepCol2=0xaca69a,acCol=0xe5e0d4

 // 地面树障覆盖：三段主楼体与南北入口门廊，北院通行通道留空
 cover(.15,5.375,34.22,12.21)
 cover(-12.705,-2.545,8.51,3.63)
 cover(12.935,-6.045,8.65,10.63)
 cover(0,-2.40,6.20,3.34)
 cover(0,12.52,4.30,2.08)

 // 局部辅助：按边界区间生成立方体，保证相邻段严格贴合无重叠
 function rectBox(x0,x1,z0,z1,y,h,c,k=0,v=0){
  B((x0+x1)*.5,(z0+z1)*.5,y,x1-x0,z1-z0,h,c,k,v)
 }

 // 按统一外扩量 e 绘制三段贴合平面的水平层（互不重叠）
 function shellLayer(y,h,e,c,k=0){
  rectBox(-16.96-e,17.26+e,-.73-e,11.48+e,y,h,c,k)
  rectBox(-16.96-e,-8.45+e,-4.36-e,-.73-e,y,h,c,k)
  rectBox(8.61-e,17.26+e,-11.36-e,-.73-e,y,h,c,k)
 }

 const flY=[1.56,5.06,8.46],flH=[2.06,2.04,2.04]
 const litVal=k=>((k*17+5)%23)/23

 // 暖白细边窄窗：暖白边框贴墙 + 窄玻璃窗棂，下接出挑窗台无重叠
 function narrowWin(u,f,w,seedIdx){
  let y=flY[f],h=flH[f]
  B(u,.06,y-.08,w+.28,.12,h+.22,trimWarm,stone)
  B(u,.145,y,w,.05,h,tint(glassBase,.94+((seedIdx*5)%7)*.02),sash,litVal(seedIdx))
 }

 // 同组窄窗配整条出挑暖白窗台线脚
 function winRow(xs,floors,w,baseSeed){
  let x0=xs[0]-w*.5-.24,x1=xs[xs.length-1]+w*.5+.24
  for(let f of floors){
   B((x0+x1)*.5,.12,flY[f]-.22,x1-x0,.24,.14,trimSill,cornice)
   for(let i=0;i<xs.length;i++)narrowWin(xs[i],f,w,baseSeed+f*31+i*7)
  }
 }

 // 侧面竖向楼梯窗列（半层错高一层窗 + 二三层加高带中梃竖窗）
 function stairColumn(u,baseSeed){
  const tiers=[[2.15,1.78,false],[4.62,2.66,true],[8.00,2.64,true]]
  for(let i=0;i<3;i++){
   let [y,h,hasBar]=tiers[i],w=1.56
   B(u,.12,y-.22,w+.40,.24,.14,trimSill,cornice)
   B(u,.06,y-.08,w+.28,.12,h+.22,trimWarm,stone)
   B(u,.145,y,w,.05,h,tint(glassBase,.95+i*.02),sash,litVal(baseSeed+i*11))
   if(hasBar)B(u,.195,y+h*.48,w+.10,.05,.12,trimWarm,cornice)
  }
 }

 // 1. 石砌勒脚、三层红褐砖墙、双道暖白腰线与双层出挑檐口 (y 0..11.40)
 shellLayer(0,.62,.12,plinthCol,stone)
 shellLayer(.62,.12,.16,plinthCap,cornice)
 shellLayer(.74,3.44,0,brickCol,fired)
 shellLayer(4.18,.16,.12,beltCol,cornice)
 shellLayer(4.34,3.24,0,brickCol,fired)
 shellLayer(7.58,.14,.10,beltCol,cornice)
 shellLayer(7.72,3.30,0,brickCol,fired)
 shellLayer(11.02,.18,.24,trimWarm,cornice)
 shellLayer(11.20,.20,.44,trimBright,cornice)

 // 干将路沿线的深灰长顶，中间贯通一条浅檐。北侧两块小平台互不相连。
 shellLayer(11.392,.196,.165,0x524e4f,roofFelt)
 for(let i=0;i<4;i++){
  let e=1.354*i
  B(.15,5.369,11.561+i*.176,33.924,12.021-2*e,.182,i>1?0x464044:0x514b4b,roofFelt)
 }
 B(.15,5.359,12.27,33.983,.39,.146,0x867d76,roof)
 for(let s of duo){
  B(.15+16.964*s,5.379,11.572,.291,12.325,.812,0xaaa199,stone)
  B(.15+16.964*s,5.379,12.366,.372,12.418,.121,0xc4b9ab,cornice)
  B(.15,5.375+s*5.995,11.558,33.729,.257,.299,0x9d9388,cornice)
 }
 for(let u of [-11.819,-3.691,5.117,13.577]){
  for(let i=0;i<4;i++)B(u,10.639-i*1.361,11.74+i*.176,.152,1.403,.072,0x635b5a,roof)
 }
 B(-12.711,-2.513,11.577,8.311,3.487,.119,0x4c494d,roofFelt)
 B(-12.715,-4.219,11.649,8.49,.265,.243,0x898683,cornice)
 for(let s of duo)B(-12.703+4.158*s,-2.481,11.629,.238,3.321,.265,0xa49f99,cornice)
 B(12.935,-6.045,11.578,8.424,10.412,.143,0xb4ae9d,roofFelt)
 B(12.936,-4.138,11.721,8.318,4.638,.143,0x8d8981,roofFelt)
 B(12.935,-11.209,11.629,8.757,.232,.366,0xd7d1c9,cornice)
 for(let s of duo)B(12.935+4.223*s,-6.05,11.613,.236,10.248,.389,0xb5b0a3,cornice)
 B(11.61,-1.233,11.907,6.096,1.068,.219,0x638091,roofFelt)

 // 3. 北侧中段主入口门廊 (x=0, z=-0.73 朝北)：低矮三级台阶、方柱挑檐与双开木框门
 at(0,-.73,PI,()=>{
  // 入口平台与三级低矮台阶、两侧矮挡墙
  B(0,1.18,0,5.60,2.04,.62,stepCol,stone)
  B(0,2.39,0,5.60,.38,.46,stepCol2,stone)
  B(0,2.77,0,5.60,.38,.30,stepCol,stone)
  B(0,3.15,0,5.60,.38,.15,stepCol2,stone)
  for(let s of duo)B(s*2.94,1.56,0,.28,2.80,.76,plinthCol,stone)
  // 前排双柱与靠墙附柱
  for(let s of duo){
   B(s*2.36,1.92,.62,.56,.56,.30,trimSill,stone)
   B(s*2.36,1.92,.92,.40,.40,2.84,trimWarm,stone)
   B(s*2.36,1.92,3.76,.56,.56,.20,trimBright,cornice)
   B(s*2.36,.08,.74,.44,.16,3.22,trimWarm,stone)
  }
  // 门廊梁檐、挑顶与嵌入式暖光灯
  B(0,1.16,3.96,5.96,2.32,.22,trimSill,cornice)
  B(0,1.29,4.18,6.24,2.34,.34,trimWarm,cornice)
  B(0,1.27,4.52,6.40,2.54,.14,ridgeCol,roof)
  B(0,1.15,3.90,.64,.36,.06,0xfff0c8,bulb,.85)
  // 暖白门套与木框双开玻璃大门
  B(0,.06,.74,3.56,.12,3.14,trimWarm,stone)
  B(0,.16,.74,3.04,.08,2.90,doorGlass,sash,.72)
  B(0,.23,2.86,3.16,.06,.12,doorWood)
  B(0,.23,.74,.14,.06,2.12,doorWood)
  for(let s of duo)B(s*.24,.24,1.56,.06,.08,.48,0xd9c28a,cornice)
 })

 // 4. 南侧次入口门厅 (x=0, z=11.48 朝南)：两级低台阶与简洁雨篷
 at(0,11.48,0,()=>{
  B(0,.76,0,3.80,1.20,.62,stepCol,stone)
  B(0,1.54,0,3.80,.36,.40,stepCol2,stone)
  B(0,1.90,0,3.80,.36,.20,stepCol,stone)
  for(let s of duo){
   B(s*2.02,.94,0,.24,1.56,.72,plinthCol,stone)
   B(s*1.72,1.18,.62,.28,.28,3.26,trimWarm,stone)
  }
  B(0,.76,3.88,4.16,1.52,.30,trimWarm,cornice)
  B(0,.86,4.18,4.32,1.48,.16,ridgeCol,roof)
  B(0,.76,3.82,.48,.28,.06,0xfff0c8,bulb,.80)
  B(0,.06,.74,2.72,.12,3.00,trimWarm,stone)
  B(0,.16,.74,2.24,.08,2.78,doorGlass,sash,.64)
  B(0,.23,2.78,2.34,.06,.12,doorWood)
  B(0,.23,.74,.12,.06,2.04,doorWood)
 })

 // 5. 南立面（贯通长墙、分段砖壁柱与窄窗韵律）
 at(0,11.48,0,()=>{
  for(let [px,pw] of [[-16.68,.56],[-8.45,.60],[8.61,.60],[16.98,.56]]){
   for(let [by,bh] of [[.74,3.44],[4.34,3.24],[7.72,3.30]])B(px,.05,by,pw,.10,bh,brickDark,fired)
  }
  winRow([-15.05,-12.70,-10.35],[0,1,2],1.20,3)
  winRow([-6.55,-4.15],[0,1,2],1.20,19)
  winRow([0],[1,2],1.66,37)
  winRow([4.15,6.55],[0,1,2],1.20,43)
  winRow([10.45,12.93,15.41],[0,1,2],1.20,61)
 })

 // 6. 北侧三段立面（中段门廊两侧及上部、西端北面、东翼北端面）
 at(0,-.73,PI,()=>{
  winRow([-6.90,-4.65],[0,1,2],1.18,79)
  winRow([-1.10,1.10],[1,2],1.14,97)
  winRow([4.60,6.80],[0,1,2],1.18,109)
 })
 at(-12.705,-4.36,PI,()=>winRow([-2.40,0,2.40],[0,1,2],1.18,127))
 at(12.935,-11.36,PI,()=>winRow([-2.45,0,2.45],[0,1,2],1.18,149))

 // 7. 北院内侧折墙（东翼西墙 + 西端东墙，配少量空调外机）
 at(8.61,-6.045,-H,()=>{
  winRow([-3.05,-.40,2.25],[0,1,2],1.18,163)
  B(4.15,.26,1.25,1.04,.52,.78,acCol,condenser)
  B(4.15,.26,4.75,1.04,.52,.78,acCol,condenser)
 })
 at(-8.45,-2.545,H,()=>winRow([.20],[0,1,2],1.14,181))

 // 8. 东西山墙立面（含侧面竖向楼梯窗与少量老楼空调外机）
 at(-16.96,3.56,-H,()=>{
  winRow([-5.40],[0,1,2],1.18,197)
  stairColumn(-1.65,211)
  winRow([2.25,4.95],[0,1,2],1.18,223)
  B(6.85,.26,1.25,1.04,.52,.78,acCol,condenser)
  B(6.85,.26,4.75,1.04,.52,.78,acCol,condenser)
 })
 at(17.26,.06,H,()=>{
  winRow([-8.45,-5.65],[0,1,2],1.18,241)
  stairColumn(-1.65,257)
  winRow([2.35,5.35,8.35],[0,1,2],1.18,271)
  B(-10.30,.26,1.25,1.04,.52,.78,acCol,condenser)
  B(-10.30,.26,4.75,1.04,.52,.78,acCol,condenser)
 })
}

// Reading room and the L-shaped block share a narrow link in the campus
// plan. The upper gallery clears the east-west pedestrian path.
function northLibraryLink(){
 const stoneC=0x93897b,ochre=0xb89972,wallC=0xa29685
 const w=9.66,d=24.67
 B(0,-4.174,0,w,16.326,3.932,wallC,stone)
 cover(0,-4.174,w,16.326)
 B(0,0,3.914,w,d,10.532,stoneC,stone)
 B(0,7.89,3.795,w+.23,9.103,.32,0x756a61,cornice)
 B(0,0,14.438,w+.924,d+.669,.341,ochre,cornice)
 B(0,0,14.773,w+.38,d+.384,.214,0x6c625a,roof)
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  for(let j=0;j<4;j++){
   for(let i=-3;i<=3;i++){
    const x=3.353*i
    if(!j&&x*(-s)>3)continue
    B(x,.086,1.306+j*3.441,2.628,.18,2.153,0x454f50,sash,.41+((i+j+7)%3)*.177)
    B(x,.168,1.154+j*3.441,2.883,.35,.167,ochre,cornice)
   }
   if(j)B(0,.104,j*3.44+.584,d,.247,.243,0xb8aa93,cornice)
  }
  for(let i=-2;i<=2;i++)B((i+.5)*3.353,.193,4.116,.198,.253,10.203,wallC,stone)
  B(s*7.33,.415,5.616,.998,.702,.697,0xd3cdbb,condenser)
 })
}
function canalBlueSign(){
 const cobalt=0x123bac
 cover(0,0,3.254,.917)
 B(0,0,0,3.262,.764,.385,0x827468,stone)
 B(0,0,.379,3.14,.692,4.786,0xb6754f,fired)
 B(0,0,5.157,3.215,.773,.173,0x49545a,cornice)
 B(1.183,.168,0,.153,.417,5.14,0x493831)
 lettering(.543,.382,2.249,'苏州自主创新广场',3.708,.432,0x392922,true)
 lettering(.539,.381,4.424,'PARK',.896,.227,0x482c21)
 lettering(.539,.381,4.706,'BLUE',.896,.227,0x482c21)
 // Small seated blue wayfinding figure.
 B(.442,.031,5.315,.672,.487,.683,cobalt)
 B(.442,.044,5.94,.366,.358,.34,cobalt)
 B(.428,.065,6.242,.283,.263,.108,0x8fa5b3)
 for(let s of duo){
  B(.442+s*.183,.326,5.339,.234,.651,.254,cobalt)
  B(.442+s*.183,.523,4.901,.205,.233,.58,cobalt)
  B(.442+s*.183,.636,4.901,.239,.295,.17,0x122c7b)
  B(.442+s*.415,.04,5.366,.156,.183,.453,cobalt)
 }
}
function blueGardenRoom(w,d){
 const beam=0x946035
 cover(0,0,w,d)
 B(0,0,0,w+.91,d+.873,.261,0x83634c,stone)
 B(0,0,.249,w,d,.382,beam,fired)
 B(0,0,.613,w-.204,d-.218,2.979,0x3c5a58,curtain,.429)
 for(let s of duo){
  B(0,s*d*.5,3.017,w+.81,.211,.133,beam)
  B(s*w*.5,0,3.017,.223,d+.576,.149,beam)
  for(let j=-3;j<=3;j++)B(j*w/6,s*d*.5,.315,.217,.248,3.37,beam)
  for(let j=-1;j<=1;j++)B(s*w*.5,j*d*.25,.269,.244,.241,3.418,beam)
  B(s*w*.5,0,3.574,.318,d+1,.311,0x83562e)
  B(0,s*d*.5,3.589,w+1,.281,.297,0xa37444)
  if(s===1){
   B(0,s*d*.5,.218,3.225,.459,3.368,0x3d544f,curtain,.812)
   for(let i of [-1,0,1])B(i*1.51,d*.5+.203,.235,.136,.119,3.29,beam)
  }
 }
 hip(w+2.16,d+2.184,4.192,1.373,0x4e4142,.91,5)
}
function northGarden(){
 rect(454.54,-686.6,25.919,40.37,'#988b79',0,2.54)
 reserve(454.65,-686.69,26.23,42.76)
 rect(453.314,-692.476,4.142,40.738,'#c6ac8d',0,.454)
 for(let j=0;j<18;j++)rect(453.182,-691.694+j*1.313,4.113,.139,'#927257')
 at(460.33,-703.89,0,()=>blueGardenRoom(12.458,7.115))
 at(461.638,-677.624,-H,()=>blueGardenRoom(12.981,8.096))
 for(let z of [-688.239,-675.219]){
  B(447.267,z,.028,.194,.211,3.399,0x745a4a)
  B(447.267,z,3.373,5.889,5.896,.17,0x984632,roof)
  B(447.267,z,3.539,4.214,4.066,.253,0xb26b4a,roof)
  B(447.267,z,3.778,2.366,2.368,.179,0xb07b54,roof)
  B(447.267,z,.84,2.062,1.857,.143,0x73503c)
  for(let s of duo){
   B(447.267+s*1.72,z,0,.694,1.188,.453,0x524736)
   B(447.267+s*2.023,z,.387,.119,1.198,.651,0x48382f)
  }
 }
 tree(449.695,-683.862,12.158,.7)
 tree(456.593,-687.647,9.563,.176)
 tree(447.936,-703.823,13.017,.296)
 tree(466.176,-692.033,10.62,.37)
 tree(474.222,-675.337,11.49,.236)
 for(let s of duo)hedge(443.237,-696+s*3.534,463.76,-696+s*3.534,.794,.914)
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
 const sx=-6.446,sz=-.982,sw=8.694,sd=27.017,sh=10.58
 const sWest=sx-sw*.5,sEast=sx+sw*.5,sNorth=sz-sd*.5,sSouth=sz+sd*.5
 const nx=-6.02,nw=8.131,nd=23.595,nz=sNorth-nd*.5,nh=9.38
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
 for(let dz of [-12.6,-4.1,4.1,12.6])B(sWest-.07,sz+dz,.48,.14,.36,9.28,trimCol,stone)

 // 西侧南段三层普通窗（西墙6列、东墙北露4列+三层2列、南端2列）
 const sFloors=[1.24,4.38,7.52]
 for(let j=0;j<3;j++){
  for(let i=0;i<6;i++)win(sWest,sz+(i-2.5)*4.1,sFloors[j],2.35,1.76,'W',lit(i,j,1))
  for(let i=0;i<4;i++)win(sEast,-12+i*4.2,sFloors[j],2.20,1.72,'E',lit(i,j,2))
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
  for(let i=0;i<6;i++){
   const wz=nz+(i-2.5)*3.55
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
 B(doorX,15.42,3.48,5.42,1.98,.10,soffitCol,cornice)
 B(doorX,15.453,3.58,5.66,2.054,.30,eaveNorthCol,cornice)
 B(doorX,15.463,3.88,5.70,2.074,.08,copingCol,roof)
 for(let s of duo){
  B(doorX+s*2.40,15.94,.48,.34,.34,.16,plinthCol,stone)
  B(doorX+s*2.40,15.94,.64,.24,.24,2.84,trimCol,stone)
  B(doorX+s*1.25,15.52,3.44,.34,.34,.04,0xfff2cf,bulb,.85)
 }
 B(doorX,16.61,3.54,4.30,.22,.68,signRed,cornice)
 lettering(doorX,16.745,3.88,'雅思考试中心',3.76,.52,milk,false,true,false)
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
 S('nTest','雅思考试中心',418.824,-939.593,11.283,'教学','沿操场东面的小路往北，网球场背后就是考点。深灰色屋顶的窄楼往北延伸，南端折向东。',{rank:3,size:77,angle:-.91,elev:.715,entry:[424.626,-912],alias:'北区雅思考点 雅思机考考点 IELTS 苏州大学雅思考试中心'},northExamHouse)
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
 reserve(423.646,-917.965,15.27,12.639)
 rect(424.316,-917.853,13.28,11.759,'#c5c2ba',0,.583)
 rect(534.938,-954.12,42.064,9.707,'#c3bdb2',0,.81)
 reserve(534.595,-954.386,44.61,14.082)
 for(let [x,z,h] of [[406.8,-919,11.86],[435.841,-920,10.518],[437,-944.145,13.486],[468.756,-919.651,9.655],[476.39,-925.19,8.311],[493.37,-921.113,10.976],[496.819,-937.495,10.573],[514.217,-945.245,8.79],[530.21,-962.893,11.828],[560.611,-958,12.815],[576.13,-957.6,13.596]])tree(x,z,h,.261+x%7*.06)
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
 forest(402,-981,501,-949,37,9.48,13.175)
 for(let z of [-987.467,-982.572]){
  row(505.431,z,561.251,z,6.622,11.218,[.21,.36,.64,.815],{strict:true})
 }
 row(561.276,-967.223,618.65,-958.108,7.81,12.467,[.115,.32,.26,.64],{strict:true})
 for(let [x,z] of [[496.912,-968.772],[507.757,-973.455],[508.875,-964.738],[457.672,-940.441],[438.222,-939.87],[430.145,-963.421],[424.712,-967.11]])tree(x,z,12.42,.264)
 rect(485.119,-949.441,78.629,8.66,'#c5bdb0',0,.396)
 reserve(485.119,-949.441,81.523,10.592)
 reserve(460,-893.494,99.87,27.168)
 for(let x of [424.91,450.016,475.122,500.228])court(x,-893.494,13.115,23.045,false,H)
 for(let s of duo){
  B(461.566,-893.494+s*9.637,0,103.618,.189,.447,0x537555)
  for(let i=0;i<=16;i++)B(409.964+i*6.473,-893.494+s*9.637,.426,.146,.153,2.585,0x35755e)
  B(461.566,-893.494+s*9.637,2.882,103.617,.179,.165,0x42765d)
 }
 for(let i=0;i<7;i++)tree(418.584+i*13.682,-880.19,8.903+(i%3)*.637,.324+(i%2)*.111)
}
