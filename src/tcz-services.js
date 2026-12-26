// 天赐庄本部、东区的配套建筑。照片以各处开放时间内能够核对的形状为准。

// 东区交通银行营业点：局部+z南临街，主体宽20.2深12.1，含雨篷与台阶严格控于x±10.75、z±7.22
function dongQuBank(){
 const wWhite=0xf2efe8,wShade=0xe6e1d7,wTrim=0xf8f6f0,plinthC=0x9a9fa3
 const roofDark=0x494f55,capOrange=0xd66b35,tileGrey=0x596169,ridgeGrey=0x464d54
 const bankBlue=0x1b428a,ledBlack=0x1d2127,ledRed=0xf03830
 const aluTrim=0xcbd2d7,aluDark=0x454d55,doorMetal=0x525a62
 const glassStore=0x325568,glassDoor=0x3c667b,glassWin=0x446374
 const stepStone=0xc7c5bf,stepShade=0xbab8b2,curbStone=0x8d9296

 // 局部辅助：在当前局部+z墙面上绘制带窗台与挑檐的窗洞
 function sashWin(lx,y,w,h,v){
  B(lx,.08,y,w,.20,h,glassWin,sash,v)
  B(lx,.18,y-.12,w+.24,.30,.12,wTrim,cornice)
  B(lx,.17,y+h,w+.28,.28,.12,wShade,cornice)
 }

 // 地面树障覆盖：左灰瓦翼、中右主营业厅、右后退副楼、前入口台阶雨篷区（留空道路）
 cover(-6.80,-0.45,6.90,10.90)
 cover(1.40,-0.15,10.00,11.80)
 cover(8.20,-0.925,4.00,9.85)
 cover(1.40,6.28,8.60,1.65,0,.55)

 // 后段主体与勒脚（退让出前门厅凹口 z+4.35..+5.65）
 B(1.40,-0.80,0,9.80,10.30,.46,plinthC,stone)
 B(1.40,-0.80,.46,9.80,10.30,5.04,wWhite,stone)

 // 前部左右实墙垛、门厅顶板与上部实墙
 B(-3.09,5.00,0,.82,1.30,.46,plinthC,stone)
 B(-3.09,5.00,.46,.82,1.30,5.04,wWhite,stone)
 B(5.89,5.00,0,.82,1.30,.46,plinthC,stone)
 B(5.89,5.00,.46,.82,1.30,5.04,wWhite,stone)
 B(1.40,5.00,3.44,8.16,1.30,2.06,wWhite,stone)
 B(1.40,5.00,3.26,8.16,1.30,.18,wShade,cornice)

 // 营业厅室内浅壁、蓝腰线、柜台与自助机（透过玻璃可见纵深）
 B(1.40,4.44,.38,7.90,.14,2.86,0xf4f1e8)
 B(1.40,4.52,2.44,7.80,.06,.38,bankBlue)
 B(0.35,4.74,.38,3.20,.42,.90,0xe3dfd6)
 B(0.35,4.74,1.28,3.28,.48,.07,0xd2cfc6)
 for(let ax of [-2.12,-1.52]){
  B(ax,4.72,.38,.46,.36,1.58,0xd7dce0)
  B(ax,4.91,1.32,.30,.03,.30,0xa8dcff,bulb,.75)
 }
 B(1.40,4.78,3.18,5.60,.20,.07,0xfff3d4,bulb,.85)

 // 深色平屋顶、四周白女儿墙与橙色薄压顶（最高 6.58m）
 B(1.40,-0.15,5.50,9.04,10.84,.16,roofDark,roof)
 B(1.40,5.46,5.50,9.80,.38,.92,wWhite,stone)
 B(1.40,-5.76,5.50,9.80,.38,.92,wWhite,stone)
 B(-3.31,-0.15,5.50,.38,10.84,.92,wWhite,stone)
 B(6.11,-0.15,5.50,.38,10.84,.92,wWhite,stone)
 // 橙色薄压顶（四角无重叠闪烁）
 B(1.40,5.48,6.42,9.96,.46,.16,capOrange,roof)
 B(1.40,-5.78,6.42,9.96,.46,.16,capOrange,roof)
 B(-3.33,-0.15,6.42,.46,10.80,.16,capOrange,roof)
 B(6.13,-0.15,6.42,.46,10.80,.16,capOrange,roof)
 // 正面女儿墙微凸分缝线脚
 B(1.40,5.69,6.28,9.84,.10,.09,wTrim,cornice)
 B(1.40,5.69,5.54,8.42,.08,.07,wShade)
 // 平屋顶低矮检修采光盖与屋面空调外机（低于女儿墙不抢轮廓）
 B(2.60,-1.85,5.66,2.10,1.70,.34,0x7d8389,cornice)
 B(2.60,-1.85,6.00,1.86,1.46,.08,0x58798a,pane,.22)
 for(let rx of [-1.45,0.05]){
  B(rx,-3.55,5.66,1.18,.86,.56,0xd5d7d4,cornice)
  B(rx,-3.55,6.22,1.22,.90,.06,0x676f76,roof)
 }

 // 正面主门脸突出壁柱与蓝底白字「交通银行」招牌（无大体量假标志）
 for(let px of [-3.12,5.92]){
  B(px,5.78,0,.76,.26,.46,plinthC,stone)
  B(px,5.78,.46,.76,.26,5.96,wWhite,stone)
  B(px,5.84,6.28,.82,.32,.14,wTrim,cornice)
 }
 B(1.40,5.80,3.92,8.32,.36,1.58,bankBlue,cornice)
 // 招牌上下左右窄银铝收边（四角无重叠）
 B(1.40,5.83,5.50,8.44,.40,.06,aluTrim,cornice)
 B(1.40,5.83,3.86,8.44,.40,.06,aluTrim,cornice)
 B(-2.79,5.83,3.92,.06,.40,1.58,aluTrim)
 B(5.59,5.83,3.92,.06,.40,1.58,aluTrim)
 lettering(1.40,6.02,4.90,'交通银行',5.20,.88,milk,false,true,false)
 lettering(1.40,6.02,4.22,'BANK OF COMMUNICATIONS',5.60,.24,0xe8f0fa,false,true,false)

 // 招牌下方窄黑底LED条与少量红色光段（无字）
 B(1.40,5.81,3.46,8.16,.34,.42,ledBlack,cornice)
 B(1.40,5.985,3.52,7.96,.02,.30,0x111418)
 for(let [lx,lw] of [[-1.75,.42],[-0.95,.26],[-0.10,.58],[0.85,.22],[1.75,.52],[2.75,.28],[3.75,.44]]){
  B(lx,6.005,3.62,lw,.024,.10,ledRed,bulb,.92)
 }

 // 入口浅出挑雨篷与吊顶筒灯（前沿 z+6.76 <= 7.22，转角无重叠）
 B(1.40,6.71,3.26,8.36,.10,.16,aluDark,cornice)
 B(-2.73,6.155,3.26,.10,1.01,.16,aluDark,cornice)
 B(5.53,6.155,3.26,.10,1.01,.16,aluDark,cornice)
 B(1.40,6.20,3.36,8.24,1.04,.07,0x637d8c,roof)
 B(1.40,6.20,3.24,8.20,1.00,.06,0xd0d4d8,cornice)
 for(let bx of [-2.10,0.20,2.60,4.90])B(bx,6.18,3.19,.08,1.02,.06,aluDark)
 for(let lx of [-1.10,1.40,3.90])B(lx,6.22,3.20,.34,.30,.04,0xfff2cf,bulb,.9)

 // 退凹玻璃门脸、双开玻璃门、铝框与玻璃上贴的小广告
 B(-1.40,5.20,.66,2.50,.14,2.56,glassStore,curtain,.62)
 B(4.20,5.20,.66,2.50,.14,2.56,glassStore,curtain,.66)
 B(1.40,5.20,.40,2.04,.12,2.10,glassDoor,pane,.82)
 B(0.11,5.20,.40,.52,.14,2.10,glassDoor,pane,.68)
 B(2.69,5.20,.40,.52,.14,2.10,glassDoor,pane,.68)
 B(1.40,5.20,2.56,3.08,.14,.66,glassDoor,pane,.70)
 // 铝框立挺、横梁、下踢脚板与门把手（横纵微错层防闪烁）
 B(1.40,5.25,3.22,8.16,.16,.08,aluTrim)
 B(1.40,5.25,2.50,8.16,.16,.08,aluTrim)
 B(-1.40,5.24,.38,2.52,.20,.28,curbStone,stone)
 B(4.20,5.24,.38,2.52,.20,.28,curbStone,stone)
 for(let mx of [-2.65,-1.40,-0.15,0.38,2.42,2.95,4.20,5.45])B(mx,5.265,.38,.09,.19,2.88,aluTrim)
 B(1.40,5.27,.40,.05,.14,2.10,aluTrim)
 for(let hx of [1.22,1.58])B(hx,5.37,1.12,.05,.09,.56,0xe2e6e9)
 for(let dx of [0.89,1.91])B(dx,5.285,1.38,.86,.02,.08,bankBlue)
 B(1.40,5.28,2.42,2.04,.06,.07,aluDark)

 // 门口透玻璃上贴的若干小广告与营业时间牌（z+5.315，不遮挡中门）
 for(let [px,py,pw,ph,pc] of [
  [-2.20,1.45,.46,.62,0xf6f5ef],[-1.72,1.52,.38,.52,0xf2d47c],
  [-0.96,1.38,.48,.66,0xf6f5ef],[-0.52,1.62,.34,.46,0xd4483f],
  [3.42,1.48,.46,.64,0xf6f5ef],[3.88,1.36,.36,.48,0x245aa8],
  [4.62,1.50,.48,.66,0xf6f5ef],[5.10,1.42,.36,.50,0xd95642]
 ])B(px,5.315,py,pw,.024,ph,pc)
 // 几张海报顶部的细蓝/红眉条与门旁深蓝营业时间小牌
 for(let [px,py,pw,pc] of [[-2.20,1.96,.46,bankBlue],[-0.96,1.93,.48,0xc93b34],[3.42,2.01,.46,bankBlue],[4.62,2.05,.48,bankBlue]]){
  B(px,5.33,py,pw,.016,.11,pc)
 }
 B(2.69,5.315,1.62,.40,.024,.54,0x1d4282)

 // 入口花岗岩平台、两级踏步、侧挡水石与一对低矮不锈钢防撞柱（z<=7.04）
 B(1.40,5.66,0,8.36,1.32,.38,stepStone,stone)
 B(1.40,5.62,.37,2.20,.95,.03,0x3c434a)
 B(1.40,6.50,0,8.36,.36,.25,stepShade,stone)
 B(1.40,6.86,0,8.36,.36,.12,stepStone,stone)
 for(let cx of [-2.86,5.66])B(cx,6.42,0,.22,1.24,.44,curbStone,stone)
 for(let bx of [-2.76,5.56]){
  B(bx,6.96,0,.13,.13,.70,0xc6cdd2)
  B(bx,6.96,.70,.14,.14,.06,0x373e45)
 }

 // 主营业厅东侧露出前转角（z+3.90..+5.65，副楼后退后可见）
 at(6.30,4.78,H,()=>{
  sashWin(0,1.18,.86,1.88,.44)
  B(0,.08,5.54,1.72,.08,.07,wShade)
 })

 // 主营业厅北侧背面（z-5.95，高窗、后勤门与空调外机）
 at(1.40,-5.95,PI,()=>{
  sashWin(-2.25,1.58,2.15,1.68,.34)
  sashWin(2.35,1.58,2.15,1.68,.48)
  B(0,.06,.12,1.26,.14,2.26,doorMetal)
  B(0,.10,.12,1.42,.18,.08,aluTrim)
  B(0,.34,2.44,1.76,.64,.16,wTrim,cornice)
  B(0,.32,0,1.64,.62,.12,stepShade,stone)
  B(-3.85,.30,.95,1.08,.56,.78,0xf2eee2,condenser)
  B(-3.85,.30,2.05,1.08,.56,.78,0xf2eee2,condenser)
  B(-3.85,.12,1.94,1.16,.18,.08,aluDark)
  B(4.58,.10,.46,.12,.12,5.08,0x767d84)
 })

 B(-6.80,-0.45,0,6.60,10.60,.48,plinthC,stone)
 B(-6.80,-0.45,.48,6.60,10.60,3.37,wWhite,stone)
 B(-6.80,-0.45,3.68,6.68,10.68,.17,wTrim,cornice)
 // 东西脊灰瓦双坡屋顶（东端齐主厅西墙 x-3.50，西端出挑至 x-10.42）
 for(let i=0;i<6;i++){
  let rd=11.26-i*1.84
  B(-6.96,-0.45,3.85+i*.24,6.92,rd,.24,tint(tileGrey,.95+i*.024),pantile,0)
 }
 B(-6.96,-0.45,5.29,6.98,.72,.12,ridgeGrey,roof)
 // 西山墙阶梯白墙嵌芯（与下墙x-10.10齐平）与通气百叶、南北檐沟
 for(let i=0;i<5;i++){
  let gd=10.56-i*1.88
  B(-10.00,-0.45,3.85+i*.24,.20,gd,.24,wWhite,stone)
 }
 B(-10.13,-0.45,4.16,.08,1.18,.56,0x49525a,screenWall)
 B(-6.96,5.19,3.78,6.92,.12,.14,aluDark,cornice)
 B(-6.96,-6.09,3.78,6.92,.12,.14,aluDark,cornice)

 // 左灰瓦翼南立面（z+4.85）
 at(-6.80,4.85,0,()=>{
  sashWin(-1.55,1.18,2.05,1.82,.38)
  sashWin(1.55,1.18,2.05,1.82,.56)
  for(let px of [-3.12,0,3.08])B(px,.07,.48,.34,.14,3.20,wShade,stone)
  B(0,.10,1.65,.76,.08,.96,0xe8e5dc,cornice)
  B(0,.15,1.72,.64,.04,.82,bankBlue)
  B(0,.14,2.82,.26,.16,.20,0xfff1c9,bulb,.75)
  B(0,.28,0,6.60,.56,.08,stepShade,stone)
 })
 // 左灰瓦翼西山墙（x-10.10）
 at(-10.10,-0.45,-H,()=>{
  sashWin(-2.35,1.22,1.90,1.76,.26)
  sashWin(2.35,1.22,1.90,1.76,.44)
  B(-4.95,.10,.48,.12,.12,3.22,0x767d84)
 })
 // 左灰瓦翼北背面（z-5.75）
 at(-6.80,-5.75,PI,()=>{
  sashWin(-1.55,1.24,1.75,1.68,.22)
  sashWin(1.55,1.24,1.75,1.68,.35)
  B(0,.08,2.40,.92,.14,.56,0x49525a,screenWall)
  B(0,.30,.98,1.08,.56,.78,0xf2eee2,condenser)
 })

 B(8.20,-0.925,0,3.80,9.65,.46,plinthC,stone)
 B(8.20,-0.925,.46,3.80,9.65,3.54,wWhite,stone)
 // 深色平屋顶、三面女儿墙与橙色薄压顶（西侧无缝贴主厅）
 B(8.08,-0.925,3.92,3.40,9.02,.14,roofDark,roof)
 B(8.20,3.74,4.00,3.80,.32,.34,wWhite,stone)
 B(8.20,-5.59,4.00,3.80,.32,.34,wWhite,stone)
 B(9.94,-0.925,4.00,.32,9.01,.34,wWhite,stone)
 B(8.22,3.76,4.34,3.92,.40,.14,capOrange,roof)
 B(8.22,-5.61,4.34,3.92,.40,.14,capOrange,roof)
 B(9.98,-0.925,4.34,.40,8.97,.14,capOrange,roof)
 B(8.15,-2.35,4.06,1.10,1.00,.24,0x7d8389,cornice)

 // 右副楼后退南立面（z+3.90）
 at(8.20,3.90,0,()=>{
  sashWin(0.66,1.18,1.64,1.80,.46)
  // 侧边员工/设备门与浅雨披、前地坪
  B(-1.02,.06,.12,1.06,.14,2.24,doorMetal)
  B(-1.02,.14,1.38,.52,.04,.64,glassDoor,pane,.48)
  B(-1.02,.10,.12,1.20,.16,.08,aluTrim)
  B(-1.02,.32,2.42,1.48,.60,.14,wTrim,cornice)
  B(-1.02,.30,0,1.36,.58,.12,stepShade,stone)
  B(0,.70,0,3.80,1.40,.08,stepStone,stone)
 })
 // 右副楼东立面（x+10.10，临侧路）
 at(10.10,-0.925,H,()=>{
  sashWin(-2.05,1.18,1.76,1.80,.34)
  sashWin(2.05,1.18,1.76,1.80,.52)
  B(0,.08,3.90,9.68,.12,.10,wTrim,cornice)
  B(0,.08,1.82,.96,.14,.74,0x49525a,screenWall)
  B(4.48,.10,.46,.12,.12,3.48,0x767d84)
 })
 // 右副楼北背面（z-5.75）
 at(8.20,-5.75,PI,()=>{
  sashWin(-0.55,1.22,1.56,1.72,.28)
  B(1.05,.30,.96,1.08,.56,.78,0xf2eee2,condenser)
 })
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

 B(-4.65,4.725,.44,8.20,19.45,6.06,wallCream,stone)
 B(-4.47,4.725,6.50,7.84,18.73,.16,deckDark,roofFelt)
 B(-4.65,14.27,6.50,8.20,.36,.92,wallCream,cornice)
 B(-4.67,14.27,7.42,8.24,.44,.12,copeCol,roof)
 B(-4.67,14.49,6.44,8.24,.08,.10,wallLight,cornice)
 B(-8.57,4.545,6.50,.36,19.09,.92,wallCream,cornice)
 B(-8.57,4.525,7.42,.44,19.05,.12,copeCol,roof)
 // 露台后缘加高白墙栏板（衔接后段矮坡屋面）
 B(-4.47,-4.82,6.50,7.84,.36,1.78,wallShade,stone)
 B(-4.47,-4.82,8.28,7.84,.42,.12,copeCol,roof)

 B(4.10,4.54,.44,9.30,19.08,8.64,wallCream,stone)
 B(-.325,14.265,.44,.45,.37,8.64,wallCream,stone)
 B(6.575,14.265,.44,4.35,.37,8.64,wallCream,stone)
 B(2.15,14.22,3.05,4.50,.28,.90,wallShade,stone)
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

 B(1.30,14.14,.44,2.16,.12,2.61,doorGlass,curtain,.55)
 for(let mx of [.22,1.30,2.38])B(mx,14.23,.44,.08,.08,1.94,aluFrame)
 B(1.30,14.23,2.38,2.24,.08,.08,aluFrame)
 B(3.45,14.14,1.15,1.26,.12,1.65,winGlass,sash,.42)
 B(1.30,14.70,0,2.60,.90,.22,stepStone,stone)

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

 B(-4.95,14.48,2.88,5.96,.06,1.02,signTrim,cornice)
 B(-4.95,14.54,2.94,5.80,.06,.90,signGreen,cornice)
 B(-4.95,14.585,3.02,5.40,.03,.08,signAccent,cornice)
 // 主入口门框、门檐与玻璃双开门
 for(let px of [-7.05,-3.35])B(px,14.57,.44,.32,.24,2.22,wallLight,cornice)
 B(-5.20,14.95,2.66,4.24,1.00,.14,wallLight,cornice)
 B(-5.20,14.96,2.80,4.30,1.02,.06,copeCol,roof)
 B(-5.20,14.51,.44,3.38,.12,2.22,doorGlass,curtain,.82)
 for(let mx of [-6.30,-5.20,-4.10])B(mx,14.60,.44,.08,.07,1.74,aluFrame)
 B(-5.20,14.60,2.18,3.40,.07,.08,aluFrame)
 for(let hx of [-5.36,-5.04])B(hx,14.66,1.16,.05,.07,.44,0xd8ccb4)
 // 主入口三级台阶（z14.45..16.45）与两侧低挡缘
 B(-5.20,14.95,0,4.40,1.00,.44,stepStone,stone)
 B(-5.20,15.70,0,4.40,.50,.29,tint(stepStone,.96),stone)
 B(-5.20,16.20,0,4.40,.50,.15,stepStone,stone)
 for(let cx of [-7.50,-2.90])B(cx,15.45,0,.20,2.00,.46,plinthCol,cornice)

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
  B(-8.83,pz,.44,.16,.40,6.06,wallShade,stone)
 }
 for(let gz of [4.0,.7,-2.6])B(-8.80,gz,1.90,.10,1.44,1.05,winGlass,sash,.30)
 // 北墙近前角绿色横条（无字）与辅门、雨檐及两级踏步（最外至 x-9.66）
 B(-8.78,11.40,2.84,.06,3.92,.96,signTrim,cornice)
 B(-8.84,11.40,2.90,.06,3.80,.84,signGreen,cornice)
 B(-8.80,11.40,.44,.10,2.04,2.18,doorGlass,curtain,.58)
 for(let mz of [10.38,11.40,12.42])B(-8.875,mz,.44,.06,.08,2.18,aluFrame)
 B(-9.20,11.40,2.62,.90,2.76,.14,wallLight,cornice)
 B(-9.22,11.40,2.76,.94,2.82,.05,copeCol,roof)
 B(-9.05,11.40,0,.60,2.56,.44,stepStone,stone)
 B(-9.50,11.40,0,.32,2.74,.22,tint(stepStone,.95),stone)

 // 蓝色铁皮棚
 B(-4.15,7.80,6.66,4.24,6.54,.14,0x7c8287,cornice)
 B(-4.15,7.80,6.80,4.10,6.40,1.86,shedBlue)
 B(-4.15,7.80,8.66,4.34,6.64,.16,shedRoof,roof)
 B(-4.15,7.80,8.82,2.56,6.56,.14,tint(shedRoof,1.08),roof)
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

// 苏州大学东区东环路门（东区东门）：现代米灰浅粉石材双梁门廊与两侧平顶门房
function dongHuanGate(){
 const stoneMain=0xe3ddd2,stoneMid=0xcfc8bc,stoneBase=0x9c9891,trimLight=0xeeeae0
 const roofGrey=0x8c9196,roofCap=0xdad5ca,pinkStone=0xdcb5a2,pinkDeep=0xc69884
 const soffitDark=0x52575e,steelDark=0x383e45,aluFrame=0xbfc5c8
 const glassWin=0x365261,glassDoor=0x2c4452,glassCanopy=0x4c6f82
 const signBack=0x463d3a,signGold=0xf7ecd2,lampWarm=0xfff1cc

 // 仅对地面实体门房与门柱基座覆盖防树，中央车行道与两侧人行道留空
 for(let s of duo){
  cover(s*14.0,1.52,9.8,9.2)
  cover(s*5.65,1.30,1.9,8.4)
 }

 // 局部辅助：绘制门房窗洞（含深色框、幕墙/窗棂、窗台与窗楣）
 function framedWindow(x,z,y,w,h,faceZ,kind,v){
  let dir=faceZ>0?1:-1
  B(x,z,y,w+.18,.14,h+.16,steelDark)
  B(x,z+dir*.05,y+.06,w,.10,h,glassWin,kind,v)
  B(x,z+dir*.14,y-.14,w+.44,.34,.14,trimLight,cornice)
  B(x,z+dir*.14,y+h+.12,w+.44,.32,.14,trimLight,cornice)
  B(x,z+dir*.09,y+h*.64,w+.04,.10,.09,aluFrame)
  for(let j=-1;j<=1;j++)B(x+j*w*.26,z+dir*.09,y+.06,.09,.12,h,aluFrame)
 }

 // 左右两侧平顶门房
 for(let s of duo){
  const gx=s*14.0,gz=1.52
  // 勒脚、石材主体与上部浅粉饰带
  B(gx,gz,0,9.60,9.00,.52,stoneBase,stone)
  B(gx,gz,.52,9.72,9.12,.10,stoneMid,cornice)
  B(gx,gz,.62,9.48,8.88,3.02,stoneMain,stone)
  B(gx,gz,3.64,9.60,9.00,.50,pinkStone,stone)
  B(gx,gz,4.14,9.44,8.84,.12,soffitDark)

  // 四角微凸石材壁柱（内侧避让门廊附壁柱）
  for(let px of [9.55,18.45]){
   for(let pz of [-2.66,5.70])B(s*px,pz,.62,.80,.72,3.02,stoneMid,stone)
  }

  // 平顶挑檐、凹陷屋面与女儿墙压顶（屋面与压顶可积雪）
  B(s*14.18,gz,4.26,10.00,9.76,.28,trimLight,cornice)
  B(gx,gz,4.54,9.00,8.20,.14,roofGrey,roof)
  B(gx,5.84,4.54,9.88,.44,.54,stoneMain,cornice)
  B(gx,-2.80,4.54,9.88,.44,.54,stoneMain,cornice)
  B(s*18.72,gz,4.54,.44,8.20,.54,stoneMain,cornice)
  B(s*9.28,gz,4.54,.44,8.20,.54,stoneMain,cornice)
  B(gx,5.84,5.08,10.02,.54,.10,roofCap,roof)
  B(gx,-2.80,5.08,10.02,.54,.10,roofCap,roof)
  B(s*18.72,gz,5.08,.54,8.10,.10,roofCap,roof)
  B(s*9.28,gz,5.08,.54,8.10,.10,roofCap,roof)

  // 屋顶低矮百叶空调设备围挡
  B(s*16.25,-0.25,4.68,2.20,1.80,.56,0x9ea3a8,screenWall)
  B(s*16.25,-0.25,5.24,2.32,1.92,.08,0xb6babd,roof)

  // 校园内侧 (-z) 值班观景窗、分缝线与檐下筒灯
  framedWindow(s*13.55,-2.95,1.20,5.20,1.88,-1,curtain,.68)
  for(let ly of [1.65,2.65])B(s*17.15,-2.96,ly,1.65,.06,.06,stoneMid)
  for(let lx of [11.6,15.6])B(s*lx,-3.14,4.22,.32,.32,.05,lampWarm,bulb,.85)

  // 东环路外侧 (+z) 值班窗、门牌饰板与檐下筒灯
  framedWindow(s*13.75,5.99,1.20,5.00,1.88,1,curtain,.62)
  B(s*17.20,6.01,1.52,1.18,.08,1.42,pinkDeep,stone)
  B(s*17.20,6.03,2.94,1.26,.12,.08,trimLight,cornice)
  B(s*17.20,6.03,1.44,1.26,.12,.08,trimLight,cornice)
  for(let lx of [11.8,15.8])B(s*lx,6.18,4.22,.32,.32,.05,lampWarm,bulb,.85)

  B(s*9.24,-0.35,.52,.16,1.50,2.40,steelDark)
  B(s*9.21,-0.35,.58,.10,1.34,2.28,glassDoor,curtain,.78)
  B(s*9.04,-0.35,2.92,.48,1.82,.14,trimLight,cornice)
  B(s*9.12,-0.35,0,.24,1.62,.26,stoneMid,stone)
  B(s*8.90,-0.35,0,.20,1.62,.14,stoneBase,stone)

  B(s*9.24,2.15,1.18,.16,2.50,1.68,steelDark)
  B(s*9.21,2.15,1.24,.10,2.34,1.54,glassWin,sash,.74)
  B(s*9.06,2.15,1.06,.42,2.78,.12,trimLight,cornice)
  B(s*9.08,2.15,2.86,.38,2.78,.12,trimLight,cornice)
  for(let wz of [1.52,2.78])B(s*9.19,wz,1.24,.10,.09,1.56,aluFrame)

  B(s*18.78,gz,.62,.12,.52,3.02,pinkStone,stone)
  for(let wz of [-0.15,3.20]){
   B(s*18.76,wz,1.20,.14,1.76,1.94,steelDark)
   B(s*18.80,wz,1.26,.10,1.60,1.82,glassWin,sash,.42)
   B(s*18.86,wz,1.06,.30,1.98,.14,trimLight,cornice)
   B(s*18.86,wz,3.14,.30,1.98,.14,trimLight,cornice)
  }

  B(s*19.09,gz,0,.58,.68,.52,stoneBase,stone)
  B(s*19.09,gz,.52,.58,.64,1.56,stoneMain,stone)
  B(s*19.09,gz,2.08,.58,.68,.26,pinkStone,stone)
  B(s*19.09,gz,2.34,.58,.76,.14,roofCap,roof)
  B(s*19.56,gz,0,.36,.84,2.62,stoneMid,stone)
  B(s*19.56,gz,2.62,.44,.92,.14,roofCap,roof)
 }

 // 中央石门柱、侧柱列岛与附壁柱
 for(let s of duo){
  for(let pz of [-1.65,4.25]){
   B(s*5.65,pz,0,1.62,1.74,.68,stoneBase,stone)
   B(s*5.65,pz,.68,1.54,1.66,.16,stoneMid,cornice)
   B(s*5.65,pz,.84,1.40,1.52,4.94,stoneMain,stone)
   for(let d of duo){
    B(s*5.65,pz+d*.785,.90,.36,.05,4.82,pinkDeep,stone)
    B(s*5.65+d*.725,pz,.90,.05,.36,4.82,stoneMid,stone)
   }
   for(let ry of [2.25,3.85,5.35])B(s*5.65,pz,ry,1.52,1.66,.14,trimLight,cornice)
   B(s*5.65,pz,5.78,1.54,1.66,.40,pinkStone,stone)
   B(s*5.65,pz,6.18,1.68,1.80,.16,trimLight,cornice)
  }

  // 前后主柱间低石岛、透空小立柱与顶部横向联系梁
  B(s*5.65,1.30,0,1.32,4.16,.46,stoneBase,stone)
  B(s*5.65,1.30,.46,1.40,4.24,.10,stoneMid,cornice)
  for(let cz of [.32,2.28]){
   B(s*5.65,cz,.56,.68,.68,.20,stoneMid,cornice)
   B(s*5.65,cz,.76,.54,.54,5.02,stoneMain,stone)
   B(s*5.65,cz,5.78,.62,.62,.40,pinkStone,stone)
   B(s*5.65,cz,6.18,.70,.70,.16,trimLight,cornice)
  }
  B(s*5.65,1.30,1.18,.12,4.10,.10,steelDark)
  B(s*5.65,1.30,.82,.10,4.10,.08,aluFrame)

  // 顶部纵向联结梁（衔接内外两道横向主梁）
  B(s*5.65,1.27,6.34,1.08,4.48,.14,soffitDark)
  B(s*5.65,1.27,6.48,1.24,4.48,1.18,stoneMain,stone)
  for(let d of duo)B(s*5.65+d*.64,1.27,6.78,.06,4.36,.58,pinkStone,stone)
  B(s*5.65,1.275,7.66,1.62,3.67,.40,trimLight,cornice)
  B(s*5.65,1.275,8.06,1.50,3.97,.14,roofCap,roof)

  // 门房内侧附壁柱（承接人行通道上方梁端，不与门房体块穿插）
  for(let pz of [-1.65,4.25]){
   B(s*8.88,pz,0,.64,1.18,.52,stoneBase,stone)
   B(s*8.88,pz,.52,.58,1.10,5.26,stoneMid,stone)
   for(let ry of [2.25,4.26])B(s*8.88,pz,ry,.64,1.18,.14,trimLight,cornice)
   B(s*8.88,pz,5.78,.64,1.16,.40,pinkStone,stone)
   B(s*8.88,pz,6.18,.70,1.24,.16,trimLight,cornice)
  }
 }

 // 双道现代横向薄窄石梁桥
 // 内侧（校园 -z 方向）主梁：朴素米灰基调 + 细长浅粉腰带 + 挑出平檐
 B(0,-1.65,6.34,18.20,1.12,.14,soffitDark)
 for(let lx of [-7.5,-4.0,-2.0,0,2.0,4.0,7.5])B(lx,-1.65,6.30,.36,.36,.05,lampWarm,bulb,.90)
 B(0,-1.65,6.48,18.36,1.36,1.18,stoneMain,stone)
 B(0,-2.35,6.78,17.90,.06,.58,pinkStone,stone)
 B(0,-2.34,6.72,17.90,.05,.06,pinkDeep)
 B(0,-2.34,7.36,17.90,.05,.06,pinkDeep)
 B(0,-0.95,6.78,17.60,.06,.58,pinkStone,stone)
 for(let rx of [-7.5,-5.65,-2.8,0,2.8,5.65,7.5])B(rx,-2.37,6.48,.14,.08,1.18,trimLight,cornice)
 B(0,-1.65,7.66,19.16,1.98,.16,trimLight,cornice)
 B(0,-1.65,7.82,19.44,2.18,.24,trimLight,cornice)
 B(0,-1.65,8.06,19.10,1.88,.14,roofCap,roof)

 // 外侧（东环路 +z 方向）主梁：浅粉主饰面 + 米灰上下线脚 + 苏州大学横额
 B(0,4.25,6.34,18.20,1.24,.14,soffitDark)
 for(let lx of [-7.5,-4.0,-2.0,0,2.0,4.0,7.5])B(lx,4.25,6.30,.36,.36,.05,lampWarm,bulb,.90)
 B(0,4.25,6.48,18.36,1.48,1.18,pinkStone,stone)
 B(0,4.25,6.48,18.44,1.56,.16,stoneMain,cornice)
 B(0,4.25,7.50,18.44,1.56,.16,stoneMain,cornice)
 for(let rx of [-7.6,-5.65,-4.68,4.68,5.65,7.6])B(rx,5.01,6.64,.14,.08,.86,trimLight,cornice)
 // 外侧深棕铜底校名牌与发光楷体「苏州大学」
 B(0,5.05,6.64,8.60,.10,.86,signBack,cornice)
 B(0,5.08,6.58,8.76,.06,.06,trimLight,cornice)
 B(0,5.08,7.50,8.76,.06,.06,trimLight,cornice)
 lettering(0,5.13,7.07,'苏州大学',6.80,.86,signGold,false,true,true)
 B(0,4.25,7.66,19.16,2.08,.16,trimLight,cornice)
 B(0,4.25,7.82,19.44,2.28,.24,trimLight,cornice)
 B(0,4.25,8.06,19.10,1.98,.14,roofCap,roof)

 for(let s of duo){
  const px=s*7.48
  for(let bz of [-0.15,1.30,2.75]){
   B(px,bz,6.56,2.46,.34,.66,stoneMain,stone)
   B(px,bz,7.22,2.52,.40,.08,roofCap,roof)
  }
  for(let lx of [6.42,8.54])B(s*lx,1.27,6.56,.14,4.48,.66,stoneMid,stone)
  // 人行雨棚钢框与采光玻璃
  B(px,-1.10,4.04,2.24,.14,.14,steelDark)
  B(px,3.70,4.04,2.24,.14,.14,steelDark)
  B(s*6.42,1.30,4.04,.14,4.66,.14,steelDark)
  B(s*8.54,1.30,4.04,.14,4.66,.14,steelDark)
  for(let rz of [.45,2.15])B(px,rz,4.04,1.96,.10,.05,aluFrame)
  B(px,1.30,4.09,1.96,4.66,.06,glassCanopy,curtain,.28)
  for(let lz of [.10,2.50])B(px,lz,4.00,.28,.28,.04,lampWarm,bulb,.82)
 }

 // 现代安保设备
 for(let s of duo){
  B(s*5.18,2.95,.56,.38,.44,1.04,0xdad8d0,cornice)
  B(s*5.18,2.95,1.60,.42,.48,.09,steelDark,roof)
  B(s*5.18,3.18,.74,.28,.04,.68,0x2f5a8c)
  B(s*4.94,2.95,1.18,.12,.16,.16,steelDark)
  for(let i=0;i<5;i++)B(s*4.84,2.95,1.24+i*.58,.08,.10,.58,i%2?0xf4f2ec:0xc93b36)

  B(s*5.10,5.45,0,.42,.36,.08,aluFrame)
  B(s*5.10,5.45,.08,.28,.24,1.56,steelDark)
  B(s*5.10,5.58,.86,.22,.04,.44,0x1e262c)
  B(s*5.10,5.60,1.16,.18,.03,.08,0x4ce07a,bulb,.85)
  B(s*5.10,5.54,1.48,.22,.18,.18,0x2b3138)
  B(s*5.10,5.63,1.52,.14,.04,.10,0xf8f6e8,bulb,.55)

  B(s*5.10,-2.68,0,.36,.32,.08,aluFrame)
  B(s*5.10,-2.68,.08,.24,.22,1.44,steelDark)
  B(s*5.10,-2.78,1.34,.20,.16,.16,0x2b3138)
  B(s*5.10,-2.86,1.38,.12,.04,.08,0x58d8ff,bulb,.65)

  // 人行道两侧刷卡/人脸识别立式机箱（居中留出宽敞步行通道，不做封闭闸翼）
  for(let gx of [6.50,8.46]){
   B(s*gx,1.30,0,.24,1.02,1.00,0xbcc2c7,cornice)
   B(s*gx,1.30,1.00,.20,.92,.05,0x28323b)
   B(s*gx,1.30,1.05,.08,.10,.26,steelDark)
   B(s*gx,1.30,1.31,.14,.20,.24,steelDark)
   B(s*gx,1.415,1.35,.10,.02,.16,0x5ca8e6,bulb,.65)
  }

  for(let [cz,dir] of [[5.18,1],[-2.58,-1]]){
   B(s*5.65,cz-dir*.12,5.12,.10,.24,.08,0x4b525a)
   B(s*5.65,cz+dir*.05,5.10,.16,.30,.14,0xf0eee8)
   B(s*5.65,cz+dir*.21,5.12,.12,.04,.10,0x22262b)
  }

  // 门房临街安保对讲箱与红蓝警灯
  B(s*10.45,6.04,1.32,.26,.12,.38,steelDark)
  B(s*10.45,6.11,1.44,.16,.03,.14,0x82b4d8,bulb,.50)
  B(s*10.45,6.05,3.26,.40,.14,.10,steelDark)
  B(s*10.35,6.06,3.36,.16,.12,.14,0xc93b36,bulb,.55)
  B(s*10.55,6.06,3.36,.16,.12,.14,0x2c68b8,bulb,.55)
 }
}

// 教育超市。东侧入口在弧墙旁，临主路的一面比西面向南多出一间。
function dongQuMarket(){
 const milky=0xe7e4d9,podium=0xb0b6b0,light=0xeef0ee,ringCol=0xe2b580
 const trim=0x9e6c48,dark=0x595e5e,grey=0x959b97,glass=0x517078
 cover(-.908,-.963,25.046,20.875)
 cover(3.193,10.353,17.079,3.282)
 function plainWing(x,z,w,d,h){
  B(x,z,0,w,d,.473,podium,stone)
  B(x,z,.451,w,d,h-.431,milky,12)
  B(x,z,2.986,w+.084,d+.072,.189,ringCol,6)
  B(x,z,4.416,w+.271,d+.25,.257,light,6)
  B(x,z,h-.139,w+.418,d+.286,.25,ringCol,6)
  B(x,z,h+.114,w+.044,d+.043,.218,milky,5)
  B(x,z,h+.279,w-.553,d-.584,.111,grey,5)
 }
 plainWing(-2.218,-.842,22.523,20.649,8.592)
 plainWing(10.276,-9.427,2.451,3.479,8.392)
 plainWing(3.002,10.342,17.012,2.771,7.324)
 // 从草地看过去，顶层比圆墙退进去。首层店面藏在深挑檐下面。
 function shopWindows(x,z,a,w,n){
  at(x,z,a,()=>{
   B(0,.052,.193,w,.237,3.672,glass,curtain,.71)
   B(0,.189,2.546,w+.092,.115,.112,0xcbd3ca)
   B(0,.183,.126,w,.172,.146,grey,stone)
   for(let i=0;i<=n;i++)B((i/n-.5)*w,.201,.176,.081,.142,3.689,0xbec9c5)
   for(let s of duo)B(s*.169,.342,.999,.063,.116,.697,0xdad5a6,6)
   B(0,.284,1.129,w,.042,.084,0xdac068)
  })
 }
 at(0,0,H,()=>{
  const cloud=0xe9ebeb,ceramic=0xe5e2d8,rail=0x929b96
  // 入口上头的一道玻璃气窗和室内灯管。
  shopWindows(-4.71,9.054,0,8.713,6)
  for(let j=-2;j<=2;j++){
   B(-4.516+j*1.572,9.241,3.369,1.096,.073,.056,0xf1eac7,bulb,.147,.212)
   B(-4.656+j*1.322,9.321,1.683,.76,.071,.658,[0x7b9db2,0xf5db94,0xebd785,0x9d7470,0x659e8f][j+2])
  }
  B(-4.677,9.254,2.3,8.881,.236,.442,0xd0d3cd)
  B(-4.669,10.191,.006,9.161,4.551,.063,0xbeb9af,6)
  B(-4.639,10.607,3.926,10.084,3.453,.341,0xbcbfbb,6)
  B(-4.641,12.259,4.053,10.334,.268,.643,cloud,6)
  B(-4.648,12.427,4.284,10.292,.092,.158,ringCol,6)
  at(-4.694,9.231,0,()=>steps(8.745,2.144,.189,2))
  // 东南转角的圆柱与白色大弧面分开。门旁淡橙色细带延伸到右边的侧招。
  for(let k=0;k<8;k++)B(-9.911,11.25,.012,1.745,1.809,8.694,cloud,6,0,k*PI/16)
  B(-9.843,10.126,0,1.821,2.389,8.676,cloud,6)
  B(-9.949,11.311,4.052,1.89,1.831,.601,ceramic,6)
  B(-9.668,11.281,8.6,2.182,1.966,.203,0xbebdbc,6)
  const cx=4.74,cz=9.121,r=4.756
  B(cx,9.414,0,9.398,1.142,4.866,cloud,6)
  B(9.941,10.205,0,2.229,2.422,4.796,cloud,6)
  for(let i=0;i<23;i++){
   const a=PI*((i+.5)/23-.5)
   at(cx,cz,a,()=>{
    B(0,2.701,.036,.681,4.11,4.671,cloud,6)
    B(0,r-.057,.027,.674,.173,.182,0xabb1ab,6)
    B(0,r-.019,2.736,.661,.099,.147,0xedd3ad,6)
    B(0,r-.017,3.576,.67,.073,.039,0xc7cbc8,6)
    B(0,r-.017,3.659,.667,.073,.033,0xcbcfce,6)
    B(0,2.733,4.678,.676,4.097,.141,0xe6e6e0,6)
   })
  }
  B(cx,cz,4.71,1.781,1.691,.105,0xdededa,6)
  B(4.794,11.113,4.68,7.249,2.111,.124,0xe0e0de,6)
  B(10.017,11.41,2.735,2.192,.073,.139,0xedd3ad,6)
  at(8.932,11.896,0,marketSideSign)
  B(5.616,13.865,2.958,.199,.23,.164,0xbcb9a6,6)
  B(5.639,13.965,2.842,.138,.196,.134,0x474e54,6)
  // 架空二楼的低栏板和门头。
  B(.411,10.16,4.636,19.698,2.6,.216,0xc7c9c5,6)
  B(.411,9.251,5.052,19.45,.413,2.492,0x485357,curtain,.396)
  for(let i=0;i<10;i++)B(-8.974+i*2.026,9.494,4.733,.192,.15,2.965,0xaeb8b8)
  B(.392,9.342,4.71,19.533,.621,.585,cloud)
  for(let i=0;i<6;i++)B(1.981+i*1.669,10.294,4.762,.671,2.592,3.586,cloud,6)
  B(5.989,11.42,4.713,9.531,.421,.768,cloud,6)
  B(.417,10.453,7.175,20.111,3.008,1.543,cloud,6)
  B(.424,10.478,8.666,20.201,3.092,.196,0xa5a6a2,6)
  B(-3.361,11.578,4.739,11.503,.196,.201,cloud,6)
  for(let i=0;i<9;i++)B(-8.311+i*1.25,11.539,4.885,.055,.064,.738,rail)
  B(-3.339,11.553,5.584,11.068,.099,.081,rail,6)
  B(-2.159,11.442,5.136,5.988,.55,1.39,0xf2f0e6,6)
  B(-2.106,11.74,5.168,5.767,.071,1.282,0x406a50,6)
  lettering(-2.112,11.792,5.819,'教育超市',4.966,.871,milk,false,true)
  B(1.948,8.634,8.788,2.339,1.197,.146,0xc4c7ba,6)
  B(-3.824,11.25,8.836,9.866,.208,.288,0xecebe1,6)
 })

 shopWindows(2.599,11.72,0,13.787,9)
 B(3.002,12.179,4.11,16.384,1.227,.434,0xaba894,6)
 for(let j=0;j<4;j++){
  let x=-2.999+3.772*j
  B(x,11.742,5.026,3.128,.184,1.793,glass,sash,.268+.116*j)
  B(x,11.759,4.921,3.366,.319,.115,light,6)
 }
 for(let j=0;j<6;j++)at(-13.485,-9.612+3.14*j,-H,()=>{
  B(0,.041,5.417,1.433,.134,1.303,glass,sash,.29)
  if(j%2===1)B(0,.46,4.659,1.203,.692,.828,light,condenser)
 })
 at(-9.142,9.501,0,()=>gateGlass(3.023,3.686,.292,glass,0xc5cecb,3))
 B(-9.146,10.454,3.784,5.46,2.46,.372,0x8b9b8e,5)
 for(let j=0;j<3;j++){
  B(6.089,5.14+1.69*j,8.988,1.474,1.451,.983,0xd1d6ce,condenser)
  B(6.063,5.14+1.69*j,9.961,1.307,1.278,.119,0x696f70,screenWall)
 }
 for(let j=0;j<2;j++){
  B(-10.67,-5.71+j*2.134,8.991,2.156,1.781,1.42,0xbebeb8,6)
  B(-10.67,-5.71+j*2.134,10.371,2.369,1.962,.134,0x929790,6)
 }
 for(let j=0;j<4;j++)B(-3.121+j*2.304,1.051,8.983,1.391,2.287,.191,0x8c9999,6)
 for(let j=0;j<3;j++)B(3.993-j*6.43,-7.193,8.996,.329,.291,.494,0xd8d8ca)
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
 wing(14.351,3.031,3.119,4.428,6.484,0xdedacb,0x6b5854)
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
    if(s<0||k<3)clerestory(x,2.376,!k,k)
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
 B(12.958,-.267,4.328,.188,1.449,1.391,glass,sash,.338)
 B(12.905,1.386,6.771,1.215,1.036,.513,0x949b98,screenWall)
 B(12.905,1.386,7.262,1.425,1.241,.107,0xc9c0b0,6)
 // 临路的窄蓝顶。檐下保留从第二级台阶到门前的净高。
 at(15.91,3.016,H,()=>{
  at(0,.093,0,()=>gateGlass(3.326,2.614,.237,0x537581,0xb0b6af,4),.264)
  for(let s of duo){
   B(s*1.93,.076,.041,.293,.302,6.236,0xf1ede2,stone)
   B(s*2.029,2.593,0,.205,.204,3.599,0x71858b)
   B(s*1.094,.058,4.546,1.314,.146,1.235,glass,sash,.605)
  }
  B(0,1.42,3.575,4.683,3.134,.175,0x536773,6)
  B(0,1.42,3.743,4.581,3.039,.141,0x547da2,overheadSteel)
  for(let i=-4;i<=4;i++)B(.507*i,1.453,3.864,.058,3.066,.068,0x83a0af)
  wallSign(0,2.959,3.537,'东区浴室',3.306,.719,0x53747a,ivory,false)
  steps(3.793,1.368,.285,2)
 })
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
 // 交行旁的长楼。白色窗间墙、浅灰连窗和端部百叶都能在高处的侧照里辨认。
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
     B(x,.049,y+.884,3.219,.189,1.898,gl,sash,((j+6)*9+i*7)%37/37)
     B(x,.115,y+.769,3.3,.263,.134,0xbbbcb7,cornice)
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
  for(let u of duo)B(u*22.519,.068,.378,.172,.228,h-.434,rail)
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
 row(.18,-18.734,PI,11,37.17,3,true,11)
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
 // 两排配楼由南北向门厅相接。平面与主楼保留绿地间隔。
 at(32.712,-6.675,-.03,()=>{
  wing(-.918,8.59,25.664,8.629,2,0,[0,1,2,3])
  wing(-3.37,-2.369,8.786,13.44,1,0,[1,3])
  wing(8.523,-8.705,16.284,8.458,1,1.756,[0,1,2,3])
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
    if(s<0)B(0,.047,h,1.089,.152,1.163,winCol,27,.18+lit(5+s,j,3)*.76)
    // 东5向桥的短墙几乎留白。侧窗和环边逐行收窄。
    const ventY=h+.663
    for(let r=-3;r<=3;r++){
     const dx=[.531,.531,.428,.302][abs(r)]
     B(s*3.355,.046,ventY+(r-.5)*.171,2*dx+.164,.116,.171,0xbec2c2,cornice)
     B(s*3.355,.102,ventY+(r-.5)*.151,2*dx,.067,.152,0x354149,pane,lit(4,j,n)*.59)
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
 for(let x of [-13.86,-9.18,-6.54,1.14,5.77,8.48,13.507]){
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

 // 4. 南北两立面布置（东5面向院子为+z南侧，东6面向院子为-z北侧，主梯间与端头非对称呼应实景）
 if(is5){
  // 东5南立面（+z，面向院子，对应照片3右侧）
  at(0,hd,0,()=>{
   singleBalc(-13.86,2.52,true,'darkDoor',21)
   narrowPair(-11.56,true,22)
   doubleBalc(-7.86,5.40,true,23)
   narrowPair(-4.16,true,24)
   stairBay(-1.66,3.00,false,25)
   singleBalc(1.14,2.50,true,'portal',26)
   narrowPair(3.44,true,27)
   doubleBalc(7.14,5.40,true,28)
   narrowPair(10.84,true,29)
   singleBalc(13.50,3.20,true,'canopyDoor',30)
   // 首层院侧水电表箱与小门墩细节
   B(-4.82,.16,.56,.58,.24,.88,0xd6d5ce,cornice)
   B(3.98,.16,.56,.58,.24,.88,0xd6d5ce,cornice)
  })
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
  // 东6北立面（-z，面向院子，对应照片3左侧、照片4正视与照片1近景；局部+x指向西）
  at(0,-hd,PI,()=>{
   singleBalc(-13.86,2.52,true,'darkDoor',1)
   narrowPair(-11.56,true,2)
   doubleBalc(-7.86,5.40,true,3)
   narrowPair(-4.16,true,4)
   singleBalc(-1.86,2.50,true,'porch',5)
   stairBay(.94,3.00,true,6)
   singleBalc(3.74,2.50,true,'porchSide',7)
   narrowPair(6.04,true,8)
   doubleBalc(9.74,5.40,true,9)
   secStairEnd(13.80,2.72,true,10)
   // 首层院侧配电箱与局部台阶缘细节
   B(-3.55,.16,.56,.58,.24,.88,0xd6d5ce,cornice)
   B(6.62,.16,.56,.58,.24,.88,0xd6d5ce,cornice)
  })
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
  cedarApproach(x,z,h,t)
  soft(x,z,3.519,3.118,0,.914)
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
 parkedCycle(-34.733,-228.237,1.134,0x943e2a,false)
 parkedCycle(-34.45,-229.47,.139,0x3c5157,true)
 parkedCycle(-34.036,-230.617,-.28,0xd9ddd8,false)
 parkedCycle(-34.283,-231.801,.355,0x337370,true)
 parkedCycle(-34.359,-239.79,.544,0x51463c,false)
 parkedCycle(-34.316,-241.233,.287,0xbdb4aa,true)
 // Two trunks nearest the photographer. Offset the boughs to leave the
 // landing and operable windows visible through the open part of the crown.
 function limb(x,z,h,tx,tz,ty,r,col,accent){
  overheadBar(x,z,h,tx,tz,ty,r,col)
  if(accent){
   B(tx,tz,ty-.634,2.647,2.467,.91,0xc6cac2,leaf,accent)
   B(tx,tz,ty-.236,3.146,3.05,.936,0xeae6df,leaf,accent)
   B(tx-.254,tz+.078,ty+.607,2.251,2.397,.742,0xf2f1e8,leaf,accent)
  }
 }
 function plane(x,z,r,s,t){
  soft(x,z,5.26,4.263,0,.745)
  treeCount++
  B(x,z,0,.455,.451,2.287,bark)
  limb(x,z,2.223,x-.293,z+s*.586,4.732,.38,bark)
  limb(x-.293,z+s*.586,4.732,x+r,z+s*1.165,9.613,.282,0x534635)
  limb(x-.273,z+s*.57,4.663,x+.454,z+1.861*s,7.375,.193,bark,t)
  limb(x+r*.57,z+s*.855,7.046,x+.286,z-1.274*s,10.216,.163,bark,t+.05)
  limb(x+r,z+s*1.165,9.45,x+r-.573,z+s*1.436,11.375,.185,bark,t)
  B(x+r,z,11.386,4.719,4.03,1.659,0xe9ebe7,leaf,t)
  B(x+r+.144,z-.162,12.882,3.4,3.137,1.268,0xfffdf9,leaf,t+.073)
 }
 plane(-35.076,-220.67,.781,1,.671)
 plane(-34.882,-238.035,.37,-1,.29)
 tree(-34.174,-246.915,11.637,.73)
 // A sparse pine with low, spreading lateral twigs.
 const u=-35.723,v=-228.056
 B(u,v,.019,.341,.343,2.26,0x594739)
 overheadBar(u,v,2.21,u+.386,v-.873,4.729,.294,bark)
 overheadBar(u+.39,v-.874,4.638,u+.813,v-1.77,9.86,.238,bark)
 for(let [dx,dz,y,w,d] of [[1.138,-2.042,6.435,2.61,2.93],[-.29,-.252,8.219,1.812,2.467],[.803,-2.668,9.83,3.639,3.153],[1.118,-1.338,10.986,2.856,3.146]]){
  overheadBar(u+.442,v-.98,y-1.93,u+dx,v+dz,y,.138,0x544534)
  B(u+dx,v+dz,y-.438,w,d,.962,0x3c7147,pine)
  B(u+dx-.06,v+dz+.19,y+.407,w*.74,d*.74,.746,0x56824b,pine)
 }
 soft(u,v,3.931,3.973,0,.598);treeCount++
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

 for(let [bx,s] of [[-5.55,1],[5.55,1],[-1.85,-1]]){
  B(bx,s*1.48,.38,1.92,.50,.11,benchTop,stone)
  for(let u of duo)B(bx+u*.66,s*1.48,0,.22,.44,.38,benchLeg,stone)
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

// 东区水塘西岸留两处平台。岸线同时用于绘图、步行拦水和立体驳岸。
function drawEastLotus(){
 const p=[[30,19],[30,5],[27.08,-1.4],[24.6,-7.6],[19.9,-12.2],[14.6,-16.1],[3.7,-15.8],[-2,-12.4],[-10.8,-11],[-14.6,-12.68],[-16,-14.7],[-17.5,-20.5],[-24,-18.5],[-27,-14],[-30,-2.6],[-22.6,-2.5],[-24,20.5],[-12,19.3],[-12,12.1],[-3.4,12.5],[-3.4,19.8]].map(([x,z])=>[559+x*.91,89.6+z*.72])
 current.lotusEdge=p
 const loop=[...p,p[0]]
 reserve(560.72,89.46,64.13,31.9)
 rect(589.026,90.572,5.66,30.95,'#c3bdb1',0,.565)
 rect(534.1,92.9,9.18,10.05,'#c7bbac')
 rect(551.78,102.64,8.56,6.219,'#d8caba')
 fill(p,'#3fa9b2')
 for(let [w,c] of [[3.08,'#b9b5a2'],[1.49,'#8d8075'],[.89,'#97cebe']])track(loop,w,c)
}
function eastPondDetails(){
 const p=current.lotusEdge,save=seed
 for(let i=0;i<p.length;i++){
  // 西南河道在第二层台阶前汇入。
  if(i===16){
   stroke(541.428,104.006,548.08,103.496,0,.631,.337,0xada79b,stone,.078)
   stroke(541.428,104.006,548.08,103.496,.337,.717,.104,0xe0d7c5,cornice,.136)
   continue
  }
  const [x,z]=p[i],[u,v]=p[(i+1)%p.length]
  stroke(x,z,u,v,0,.63,.324,0xada79b,stone,.121)
  stroke(x,z,u,v,.324,.74,.108,0xe0d7c5,cornice,.184)
 }
 // 河口与荷塘连成一片，保留两侧石岸。
 for(let i=0;i<7;i++)B(534.819,88.2+i*.774,0,6.378,.739,.283,0xbfb7aa,stone)
 for(let i=0;i<7;i++)B(548.712+i*1.027,101.224,0,1.005,4.117,.298,0xcec5b2,stone)
 // 碎石沿北岸收成弧线，西南角特意留开河口。
 for(let j=0;j<55;j++){
  let i=2+j%11,[x,z]=p[i],[u,v]=p[i+1],r=vary(.09,.956),h=vary(.217,.538)
  B(lerp(x,u,r),lerp(z,v,r)+vary(-.537,.238),0,vary(.64,1.57),vary(.685,1.47),h,tint(0x9e948a,vary(.74,1.16)),stone,0,r-.65)
 }
 for(let [x,z,b] of [[575.5,77,3.2],[579.41,79.23,3.59],[582.483,82.88,3.182],[549.45,78,2.42],[555.19,78.73,2.628],[544.83,76.46,1.976],[532.64,83.66,2.44],[586.85,98.45,1.945],[586.974,86.552,1.76],[587.042,94.855,1.687]])bush(x,z,b,0x689549)
 for(let [x,z,h,t] of [[531.167,78.465,8.25,.351],[543.412,75.842,8.968,.21],[583.772,78.843,9.96,.186],[561.261,76.782,8.71,.33],[562.539,105.071,8.485,.41],[532.738,101.72,8.468,.379],[584.09,104.74,8.9,.26]])tree(x,z,h,t)
 at(588.96,91.9,-H,eastWisteria)
 // 限制荷叶位置，给池面中央留出倒影。
 for(let i=0;i<140;i++){
  let x=vary(533.67,584.86),z=vary(76.522,102.158)
  if(!inLoop(p,x,z)||!inLoop(p,x+1,z+.71)||!inLoop(p,x-.86,z-.81))continue
  if(x>555&&x<577&&z<95&&z>85&&i%6)continue
  let w=vary(.552,1.417)
  B(x,z,.061+i*.00046,w,w,.102,pick([0x558a4a,0x6f9b44,0x87aa62,0x4f8047]),38)
  if(i%5===1)B(x+.135,z-.11,.14,.445,.39,.421,pick([0xffcad2,0xff92ad,0xfff1f8]),39)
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
   B(0,0,.393,w,d,y-.392,wallC,stone)
   B(0,0,y-.21,w+.83,d+.91,.212,0xc1c4be,cornice)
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
      let x=(i+.5-bays*.5)*p,piers=west?i>6:i>3
      if(!j&&i===bays-2){
       B(x,.15,.16,p*1.31,.433,2.535,0x2c404a,15,.37)
       B(x,.913,2.712,p*2.573,2.256,.222,plate,cornice)
       B(x,.674,0,p*1.938,1.457,.224,0xc3b7aa,stone)
       continue
      }
      let lit=((i*7+j*31+5)%17)/17
      B(x,.039,bottom+(piers?.47:1.061),p*(piers?.639:.631),.162,piers?2.056:1.654,lit>.417?glass:0x476771,piers?28:27,lit)
      B(x,.121,bottom+(piers?.411:.966),p*.711,.317,.113,plate,6)
      if(!piers&&j&&i>0&&(i+j*5)%8!==3){
       B(x+.49,.325,bottom+.42,.702,.571,.528,0xd8d7ce,19)
       B(x+.493,.351,bottom+.346,.781,.678,.087,0x727473)
      }
     }
     if(j)B(w*.327,.192,bottom+.071,w*.365,.507,.163,plate,6)
    }
    for(let i=bays-3;i<=bays;i++){
     let x=(i-bays/2)*p
     B(x,.256,2.983,.232,.599,y-3.179,wallC,stone)
    }
    B(w*.335,.754,2.789,w*.341,1.609,.246,wallC,6)
    for(let i of [1,3,6])if(i<bays)B((i-bays/2)*p,.179,.351,.116,.211,y-.578,0xc1c3bd)
   })
   at(0,-d*.5,PI,()=>{
    for(let i=0;i<bays;i++){
     if(west&&i<3)continue
     let x=(i+.5-bays*.5)*p
     for(let j=0;j<5;j++){
      let h=F*j,full=!west&&(i===1||i===3)
      B(x,.047,h+(full?.489:.978),i===bays-1?.858:1.067,.165,full?2.106:1.754,glass,28,(i*5+j*13)%19/19)
      if(j&&i%3===1&&i<bays-1){
       B(x+p*.429,.395,h+.766,.785,.644,.806,0x898c8a,19)
       B(x+p*.429,.405,h+.673,.839,.75,.113,0x424749)
      }
     }
    }
    for(let j of [1,2,3,4])B(0,.014,j*F+.196,w+.02,.109,.105,0xc2c6c3)
   })
   const dir=west?-1:1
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
 shell(6.826,-2.934,12.464,4.749,false)
 B(2.857,-.616,0,4.161,.633,y-.107,plate,stone)
 for(let i=0;i<3;i++){
  B(5.396+i*1.071,-2.785,y+.343,.978,1.232,1.176,0xb7bab6,19)
  B(5.394+i*1.071,-2.785,y+1.514,1.006,1.295,.095,0x5e605b,6)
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
 shopRow(243.539,112.217,18.612,3.53,6,false)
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
      // 旧店面的玻璃窗下有一整排深浅不同的木色横匾。
      B(0,.123,2.624,pitch-.117,.291,.884,[0x8b694f,0x795c50,0x927154,0x9a745b,0xad6e4e][j],stone)
      for(let k=-4;k<=4;k++)B(k*.392,.281,2.642,.051,.04,.856,0x83654c)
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
    B(x,.252,.145,.424,.144,.289,0x5c574c)
    B(x,.342,.17,.287,.112,.218,0xffd68b,bulb)
   }
  })
 }
 edge(189.859,25.514,189.529,88.924,17)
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

function wenxingCourts(z){
 const cx=z>-440?24.986:32.042
 reserve(cx,z,37.261,34.517)
 for(let s of duo)outdoorCourt(cx+s*8.611,z,17.262,32.494,'wenxing')
 if(z>-440)return at(cx,z,0,()=>pitchBorder(34.51,32.537,3.474,4.901))
 const oldSeed=seed
 hedge(17.29,z+17.211,47.245,z+17.211,.885,.583,0x496739)
 // 北场两道红色边线外面是矮篱。留出边门和通向本研的出口。
 for(let s of duo){
  for(let v of duo){
   const x=cx+s*18.217
   hedge(x,z+v*2.193,x,z+v*14.24,1.058,.573,0x567548)
   B(x,z+v*10.014,.03,.194,.194,10.167,0x959999)
   B(x,z+v*10.014,10.169,.223,2.38,.162,0x7a8183)
   for(let t of duo){
    const q=z+v*10.014+t*.627
    B(x,q,10.317,.236,1.056,.715,0x515659,18)
    B(x-s*.137,q,10.388,.073,.939,.576,0xe7e1c8,4,.81)
   }
  }
 }
 seed=oldSeed
}
function zonghengCars(){
 const saved=seed
 reserve(-13.657,-415.337,24.15,46.112)
 rect(-13.661,-420.784,23.06,36.623,'#ada9a0',0,.884)
 rect(-13.667,-422.272,22.13,1.938,'#7c914b',0,.547)
 hedge(-22.501,-422.237,-4.423,-422.237,1.228,.799,0x527540)
 for(let [j,z] of [-435.049,-426.89,-417.511,-405.717].entries()){
  const colors=[0x395062,0xe4e7ea,0x453e43,0x555a61,0x576c78,0x9f4156,0x2a3943,0xfcf6f0,0x4d576d]
  for(let i=0;i<=6;i++){
   let x=-23.659+3.377*i
   if(j===0||j===3||j===1&&i===0||j===2&&i===6)rect(x,z,.124,4.936,'#eae5d6')
   if(i===6||![0,2,9,10,14,16,19,20,23].includes(j*6+i))continue
   at(x+1.664,z,j%2?PI:0,()=>{
    cover(0,0,2.286,4.626)
    let c=pick(colors)
    B(0,0,.348,2.254,4.487,.842,c)
    B(0,-.138,1.186,2.111,2.895,.378,0x405364,8)
    B(0,-.212,1.56,2.021,2.427,.274,0x475a66,8)
    B(0,-.218,1.829,2.046,2.427,.147,c,cornice)
    for(let s of duo){
     B(s*1.048,-.328,1.138,.109,.135,.73,c)
     for(let t of duo){
      B(s*1.051,t*1.424,.032,.284,.888,.73,0x343437)
      B(s*.801,t*2.241,.787,.533,.111,.247,t===1?0xf0e4cc:0xbc3d33,cornice)
     }
    }
    B(0,2.245,.573,.575,.081,.209,0x325a85)
   })
  }
 }
 seed=saved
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

// 幼儿园木质滑梯组合（三座绿色尖顶小木亭、白木桥栏、木阶梯、两端白色滑梯）与右侧红漆攀爬架
function gardenPlay(){
 const whiteWood=0xede7db,whiteShade=0xdfd7c7
 const timber=0x9c7e5e,timberDark=0x7c6147,eaveWood=0xc2a482
 const roofGreen=0x2a8e43,roofGreenMid=0x37a14e,roofGreenTop=0x46b35b
 const slideWhite=0xebeeef,slideInner=0xd9dfe3,hoodRed=0x9b3a3a
 const ropeLight=0xa09380,ropeDark=0x483d37,playBlue=0x255da8
 const climbRed=0xc72d2c,climbRedDark=0xa62222

 // 地面树障覆盖：滑梯主体与右侧攀爬架分开覆盖，保留中间通行间隙
 cover(-.65,.98,8.2,4.08,0,.52)
 cover(5.25,1.13,1.44,3.64,0,.45)

 // 小木亭辅助：四柱、内收木台板与三阶绿色尖顶（4+1+4=9块/座）
 function pavilion(cx,span,eaveY,peakY,eaveCol){
  const hw=span*.5,cz=-.25,hd=.65,eaveH=.16
  for(let sx of duo)for(let sz of duo)B(cx+sx*hw,cz+sz*hd,0,.13,.13,eaveY,whiteWood)
  B(cx,cz,1.32,span-.06,1.24,.12,timber,cornice)
  const rw=span+.32,rd=1.62,rh=peakY-eaveY-eaveH
  B(cx,cz,eaveY,rw,rd,eaveH,eaveCol,cornice)
  B(cx,cz,eaveY+eaveH,rw-.18,rd-.18,rh*.36,roofGreen,roof)
  B(cx,cz,eaveY+eaveH+rh*.36,rw*.64,rd*.64,rh*.35,roofGreenMid,roof)
  B(cx,cz,eaveY+eaveH+rh*.71,rw*.28,rd*.28,rh*.29,roofGreenTop,roof)
 }

 // 阶梯式白色滑道辅助（6阶无缝拼接）
 function chute(cx,w){
  const steps=[[1.18,.16],[.92,.26],[.66,.26],[.40,.26],[.18,.22],[.04,.14]]
  for(let i=0;i<steps.length;i++){
   let [y,h]=steps[i]
   B(cx,.61+i*.44,y,w,.44,h,i%2?slideInner:slideWhite,cornice)
  }
 }

 // 1. 三座小木亭（左亭高3.98、中亭略低3.58、右亭最高4.24）
 pavilion(-3.95,1.30,2.94,3.98,whiteWood)
 pavilion(-.45,1.20,2.68,3.58,whiteShade)
 pavilion(2.65,1.30,3.12,4.24,eaveWood)

 // 左右外端护栏与背面贯通白木栏杆
 for(let x of [-4.60,3.30]){
  B(x,-.25,2.28,.07,1.16,.08,whiteWood,cornice)
  B(x,-.25,1.58,.07,1.16,.08,whiteShade)
  B(x,-.25,1.66,.06,.10,.62,whiteWood)
 }
 B(-.65,-1.01,2.28,7.98,.06,.08,whiteWood,cornice)
 B(-.65,-1.01,1.56,7.98,.06,.08,whiteShade)
 for(let x of [-3.95,-2.175,-.45,1.075,2.65])B(x,-1.01,1.64,.08,.05,.64,whiteWood)

 // 2. 左侧白木桥栏（高密竖向白木栅栏）
 B(-2.175,-.25,1.32,2.12,1.16,.12,timber,cornice)
 B(-2.175,.38,2.30,2.11,.07,.08,whiteWood,cornice)
 B(-2.175,.38,1.46,2.11,.07,.08,whiteShade)
 for(let i=0;i<7;i++)B(-3.00+i*.275,.38,1.54,.10,.05,.76,whiteWood)

 // 3. 右侧桥廊（木栏框架 + 绳网斜拉 + 蓝色滚筒点缀）
 B(1.075,-.25,1.32,1.72,1.16,.12,timber,cornice)
 B(1.075,.38,2.30,1.71,.07,.08,whiteWood,cornice)
 B(1.075,.38,1.46,1.71,.07,.08,whiteShade)
 for(let [x1,x2] of [[.30,1.075],[1.075,1.85]]){
  overheadBar(x1,.38,1.54,x2,.38,2.28,.048,ropeLight)
  overheadBar(x2,.38,1.54,x1,.38,2.28,.048,ropeLight)
 }
 B(1.52,.44,1.68,.22,.22,.42,playBlue,cornice)

 // 4. 中间正面木阶梯与扶手
 for(let i=0;i<5;i++)B(-.45,1.54-i*.24,.22+i*.22,.96,.22,.08,i%2?timberDark:timber,cornice)
 for(let sx of duo){
  let rx=-.45+sx*.49
  overheadBar(rx,1.68,.06,rx,.45,1.34,.095,timberDark)
  overheadBar(rx,1.68,.80,rx,.45,2.04,.068,whiteWood)
  B(rx,1.68,0,.09,.09,.82,whiteWood)
 }

// One end is enclosed by a tube. The red hood leads to a white flared mouth.
 for(let i=0;i<12;i++){
  let a=(i+.5)*TAU/12,dx=sin(a)*.477,dy=cos(a)*.467
  for(let [z0,y0,z1,y1,w,c] of [[.41,1.84,1.123,1.548,.278,hoodRed],[1.123,1.548,2.422,.756,.271,i%3?slideWhite:slideInner],[2.422,.756,2.967,.617,.28,slideWhite]]){
   overheadBar(-3.95+dx,z0,y0+dy,-3.95+dx,z1,y1+dy,w,c)
  }
  B(-3.95+dx*1.112,2.978,.531+dy*1.103,.239,.143,.214,0xf2f4ed,6)
 }
 for(let z of [1.106,1.683,2.353]){
  const m=1.537-(z-1.106)*.613
  for(let j=0;j<10;j++){
   let a=(j+.5)*TAU/10
   B(-3.95+.592*sin(a),z,m+.594*cos(a)-.123,.269,.107,.247,z<1.2?0x722e2d:0xc0c6c1,6)
  }
 }

 // 6. 右端白色双道滑梯（宽幅双道阶梯 + 两侧护边与中隔脊）
 chute(2.65,1.14)
 for(let ox of [-.59,0,.59])overheadBar(2.65+ox,.54,1.42,2.65+ox,2.94,.18,.11,slideWhite)
 B(2.65,.40,2.26,1.16,.08,.08,whiteWood,cornice)

 // 7. 右侧红漆攀爬架（x 4.5..6, z -0.7..3：四对高低红柱、拱顶龙门与深色绳网）
 const bays=[[-.58,1.92],[.56,2.46],[1.70,2.68],[2.84,2.16]]
 for(let i=0;i<bays.length;i++){
  let [bz,bh]=bays[i]
  for(let sx of duo)B(5.25+sx*.59,bz,0,.11,.11,bh,climbRed)
  B(5.25,bz,bh,1.29,.10,.10,climbRedDark,cornice)
  if(i===1||i===2)B(5.25,bz,bh+.10,.86,.10,.14,climbRed,roof)
  if(i<3){
   let [nz,nh]=bays[i+1]
   for(let sx of duo)overheadBar(5.25+sx*.59,bz,bh+.05,5.25+sx*.59,nz,nh+.05,.085,climbRed)
  }
 }
 for(let [rz,ry] of [[-.01,1.08],[1.13,1.38],[2.27,1.18]])B(5.25,rz,ry,1.07,.09,.09,climbRedDark,cornice)
 // 攀爬架侧面与前端斜向绳网
 overheadBar(4.66,.63,.55,4.66,1.63,2.38,.052,ropeDark)
 overheadBar(4.66,1.63,.55,4.66,.63,2.38,.052,ropeDark)
 overheadBar(4.66,1.77,.55,4.66,2.77,2.08,.052,ropeDark)
 overheadBar(4.66,2.77,.55,4.66,1.77,2.08,.052,ropeDark)
 overheadBar(5.84,.63,.55,5.84,1.63,2.38,.052,ropeDark)
 overheadBar(4.76,2.84,.24,5.74,1.70,1.42,.052,ropeDark)
 overheadBar(5.74,2.84,.24,4.76,1.70,1.42,.052,ropeDark)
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
    for(let i=-2;i<=2;i++)for(let j=0;j<2;j++)B(i*2.252,.049,.954+j*3.115,i%2?.786:1.482,.146,1.416,0x313739,sash,.327+j*.214)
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
  wuRoof(w+1.085,d+1.891,5.482,2.388,.514,.297,0x4c4a47)
 }
 at(-101.739,-396.563,0,()=>hall(13.694,9.384))
 at(-101.771,-383.315,0,()=>hall(13.664,6.358,true))
 at(-108.204,-389.722,H,()=>hall(5.057,4.724))
 kinderBoundary()
 // Blue play circle on the east side. The southern slide has two white chutes.
 rect(-89.893,-391.391,13.978,21.628,'#b9b5af',0,.375)
 B(-89.281,-394.129,.004,12.72,12.72,.036,0xbbb6aa,53)
 at(-89.507,-384.471,PI,gardenPlay)
 tree(-83.819,-381.747,10.667,.317)
 tree(-83.915,-398.379,10.827,.407)
 tree(-105.12,-415.243,14.786,.191)
 tree(-93.384,-418.443,17.925,.258)
 tree(-85.672,-424.259,17.167,.308)
 tree(-116.047,-424.349,15.954,.31)
 tree(-87.942,-409.295,15.976,.445,{trunk:.8,crown:.743})
 nurseryPath()
 for(let z of [-399.36,-388.515,-379.799])bush(-84.051,z,1.845)
 seed=state
}

// 东15向桥一面，下四层的横带和高处两层的细竖框分别处理。
function eastFifteenFront(){
 const frameCol=0xc5c4be,frameDeep=0xb3b3ad,frameTop=0xd5d4cc,sillCol=0xe9e8e0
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
 function drawWin(zWall,x0,x1,fy,j,seg,bayIdx,sideIdx){
  const wy=fy+.63,wh=j===5?1.68:1.82
  const hash=(seg*37+bayIdx*23+sideIdx*13+j*19+5)%29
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
  P(zWall,x0,x1,ly,lTop-ly,-.01,.135,louverCol,screenWall)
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

// 天赐庄校本部本研宿舍单体：row===1 为3层本研南，row===0 为4层本研北
// 天赐庄校本部本研宿舍单体：row===1 为3层本研南，row===0 为4层本研北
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
       B(x,depth+.055,y+.824,1.25,.085,.251,0x667578,52,.79)
       if((j+k+i)%3)B(x-.123*side,depth+.236,y+.671,.815,.323,.525,cAc,condenser)
       B(x,depth*.487,y+2.471,m*.572,.057,.06,cRail,6)
      }else B(x,.128,.583,m*.614,.171,.073,cTrim,6)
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
 // 衣杆只放在绿地朝楼的一侧，避开小门和灯柱。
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

// 前庄宿舍区铁艺小院门：白砖方柱配黑方灯、双曲铁艺拱梁与卷花、柱面暗铁卷纹、侧边半截围栏及向内敞开的双门扇
function frontCourtyardGate(){
 const brickWhite=0xf0eee6,plinthCol=0x9e9b93,capShade=0xa9a69f,capGrey=0xbdbab2,capLight=0xc9c6be
 const ironDark=0x23262b,ironMid=0x33373e,lampGlass=0xf4ebd2

 // 按折点序列绘制连续铁艺杆件
 function poly(pts,z,g,col){
  for(let i=1;i<pts.length;i++){
   let a=pts[i-1],b=pts[i]
   overheadBar(a[0],z,a[1],b[0],z,b[1],g,col)
  }
 }

 // 左右对称门柱、柱顶方灯、柱面竖向铁卷纹、外侧半截围栏与向内敞开约90°的门扇
 for(let s of duo){
  const px=s*2.684

  // 1. 白砖方柱与灰石柱头（柱心x±2.684，柱宽0.777，柱头顶高3.90）
  B(px,0,0,.82,.82,.16,plinthCol,stone)
  B(px,0,.16,.777,.777,3.40,brickWhite,stone)
  B(px,0,3.56,.85,.85,.07,capShade,cornice)
  B(px,0,3.63,.99,.99,.18,capGrey,cornice)
  B(px,0,3.81,.84,.84,.09,capLight,roof)

  // 2. 柱顶黑色方灯（y=3.90..4.42）
  B(px,0,3.90,.22,.22,.05,ironDark,cornice)
  B(px,0,3.95,.08,.08,.07,ironDark)
  B(px,0,4.02,.24,.24,.04,ironDark,cornice)
  B(px,0,4.06,.19,.19,.20,lampGlass,bulb,.46)
  for(let u of duo)for(let v of duo)B(px+u*.11,v*.11,4.06,.028,.028,.20,ironDark)
  B(px,0,4.26,.33,.33,.05,ironDark,roof)
  B(px,0,4.31,.21,.21,.06,ironDark,roof)
  B(px,0,4.37,.07,.07,.05,ironDark,cornice)

  // 3. 门柱正面（+z）外框与五层成对竖向暗铁卷纹（z≥0.400，与柱面0.3885错面不共面）
  for(let u of duo)B(px+u*.30,.418,.18,.034,.036,3.24,ironDark)
  for(let fy of [.18,3.386])B(px,.418,fy,.566,.036,.034,ironDark)
  for(let i=0;i<5;i++){
   let yc=.52+i*.64
   for(let u of duo){
    poly([
     [px+u*.25,yc+.14],[px+u*.16,yc+.26],[px+u*.04,yc],
     [px+u*.16,yc-.26],[px+u*.25,yc-.14]
    ],.416,.024,ironDark)
   }
  }

  // 4. 外侧半截黑铁围栏（由柱外侧至x±3.74）
  B(s*3.715,0,.08,.05,.05,2.10,ironDark)
  B(s*3.385,0,.14,.65,.042,.044,ironDark)
  B(s*3.385,0,.42,.65,.042,.038,ironDark)
  overheadBar(s*3.715,0,2.16,s*3.06,0,2.38,.044,ironDark)
  overheadBar(s*3.715,0,1.98,s*3.06,0,2.20,.036,ironDark)
  for(let fx of [3.22,3.39,3.56]){
   let fh=2.38-(fx-3.06)/.655*.22
   B(s*fx,0,.184,.026,.026,fh-.184,ironDark)
  }
  overheadBar(s*3.14,0,.20,s*3.39,0,.40,.022,ironDark)
  overheadBar(s*3.39,0,.40,s*3.64,0,.20,.022,ironDark)

  // 5. 向内（-z）敞开约88°的黑铁门扇与合页（全扇保持|x|>2.11，z∈[-2.43,-0.19]）
  for(let hy of [.52,1.94])B(s*2.265,-.22,hy,.07,.036,.042,ironMid)
  at(s*2.23,-.22,s*.04,()=>{
   B(0,0,.12,.052,.052,2.06,ironDark)
   B(0,-2.18,.12,.052,.052,2.36,ironDark)
   B(0,-1.09,.14,.042,2.128,.048,ironDark)
   B(0,-1.09,.54,.042,2.128,.040,ironDark)
   overheadBar(0,0,2.16,0,-1.09,2.26,.046,ironDark)
   overheadBar(0,-1.09,2.26,0,-2.18,2.46,.046,ironDark)
   overheadBar(0,0,1.98,0,-1.09,2.08,.034,ironDark)
   overheadBar(0,-1.09,2.08,0,-2.18,2.28,.034,ironDark)
   for(let i=1;i<=5;i++){
    let lz=-i*.363,t=-lz/2.18
    let topY=t<=.5?2.16+t*.20:2.26+(t-.5)*.40
    B(0,lz,.188,.024,.024,topY-.188,ironDark)
   }
  })

  // 6. 顶上双曲铁艺拱梁（底缘≥3.40，确保中间|x|<2.056、y<3.29完全净空）
  poly([[0,3.74],[s*.58,3.69],[s*1.16,3.57],[s*1.74,3.46],[s*2.30,3.41]],0,.052,ironDark)
  poly([[0,4.24],[s*.42,4.33],[s*.90,4.24],[s*1.38,3.98],[s*1.84,3.69],[s*2.30,3.52]],0,.056,ironDark)

  // 拱顶中央对称双卷冠饰（顶高约4.76）
  poly([[0,4.24],[s*.09,4.46],[s*.26,4.68],[s*.44,4.745],[s*.51,4.62],[s*.39,4.54]],0,.026,ironDark)

  // 拱梁间卷草纹与三瓣铁叶饰件（稀疏分布避免交叠）
  poly([[s*.32,3.80],[s*.48,4.14],[s*.76,4.16],[s*.96,3.95],[s*.84,3.80]],0,.026,ironDark)
  poly([[s*.48,3.72],[s*.64,3.86],[s*.56,3.98]],0,.024,ironDark)
  overheadBar(s*1.44,0,3.53,s*1.41,0,3.77,.056,ironDark)
  overheadBar(s*1.43,0,3.54,s*1.23,0,3.70,.048,ironDark)
  overheadBar(s*1.46,0,3.52,s*1.64,0,3.64,.048,ironDark)
  poly([[s*1.04,3.64],[s*1.16,3.96],[s*1.32,3.88]],0,.026,ironDark)
  overheadBar(s*1.74,0,3.66,s*2.08,0,3.49,.026,ironDark)
 }

 // 7. 拱心圆形铁环与内部圆弧旋纹（无文字）
 for(let i=0;i<8;i++){
  let a0=i*PI/4,a1=(i+1)*PI/4,r=.235
  overheadBar(cos(a0)*r,0,3.99+sin(a0)*r,cos(a1)*r,0,3.99+sin(a1)*r,.030,ironDark)
 }
 poly([[-.12,3.90],[-.16,4.02],[-.04,4.08],[.04,3.90],[.16,3.96],[.12,4.08]],0,.024,ironDark)
}

// 敬文书院和本前4之间的窄院。旧照中从车列尽头能望见理工实验大楼。
// 院门朝西，给南北两排宿舍的入口留出过路的空当。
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
  paving(-33.24,.013,8.339,4.32,'#bbb9ac',.284)
  paving(-30.693,.028,4.911,6.957,'#ccc9bc',.389)
  paving(33.039,.007,8.052,4.032,'#c5c1b3',.674)
  at(-29.737,0,-H,frontCourtyardGate)
  const oldSeed=seed
  for(let s of duo){
   tree(-36.31,s*6.964,9.31+.339*s,.295+.064*s)
   tree(-39.557,s*4.137,6.751+.408*s,.417+s*.068)
   tree(34.746,s*5.358,8.29+s*1.183,.29+s*.081)
   bush(-30.755,s*5.182,2.033,0x719942)
   bush(-32.74,s*5.139,1.755,0x748b42)
   bush(30.927,s*3.883,1.716,0x618344)
   for(let b=0;b<3;b++)B(-30.597-.875*b,s*(4.797-.18*b),1.254-.158*b,.21,.211,.219,0xb55744,2)
  }
  seed=oldSeed
  for(let s of duo){
   B(-29.758,s*4.752,.006,.243,2.018,.294,0x656969,stone)
   B(-29.75,s*4.752,.296,.092,2.019,1.562,0x394145,25)
   B(-29.75,s*4.754,1.851,.153,2.015,.085,0x363b3f)
  }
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
  [-350.35,-272,-277,3.547],[-328.8,-273,-277,3.54],[-349.95,-259,-254,3.461],[-328,-260,-254,3.461],
  [-354.35,-281.75,-277,3.664],[-320.15,-283.52,-277,3.723],
  [-283.81,-297.76,-306,3.427],[-282.86,-287.287,-284.045,3.473],
  [-274.67,-239.67,-229,4.785],[-275.49,-249.437,-263,3.747],
  [-273.031,-208.674,-199,4.725],[-273.92,-218.176,-229,4.084],
  [-192.92,-121.992,-114,6.148],[-153.52,-123.14,-114,3.826],[-153.52,-133.37,-136.18,3.587],
  [-210.286,-110.118,-114,4.084],[-223.41,-93.776,-85.587,3.746],
  [-164.752,-95.34,-75.84,5.614],[-164.752,-105.33,-114,3.598]
 ]
 for(let [x,a,b,w] of entries){
  let z=(a+b)/2,d=abs(a-b)+.327
  reserve(x,z,w+3.818,d+.366)
  rect(x,z,w+.523,d,'#a49a88',0,.146)
  rect(x,z,w,d,'#d7ccb4',0,.114)
  let count=round(d/2.31)
  for(let i=1;i<count;i++)rect(x,a+(b-a)*i/count,w-.14,.149,'#c1b39f')
 }
 reserve(-164.802,-89.19,31,15.44)
 reserve(-155.371,-119.578,23.995,4.983)
 reserve(-222.847,-108.125,8.37,5.487)
 patch(-164.73,-92.054,14.236,6.572,'#d1c6b7',0,.624)
 for(let s of duo)rect(-164.725+s*9.29,-85.107,13.57,2.092,'#c8bca7',0,.476)
 rectangularBay(-192.92,-120.385,10.48,3.51)
 rectangularBay(-153.52,-121.692,6.52,3.37)
 rectangularBay(-274.67,-237.91,8.62,4.09)
 rectangularBay(-273.034,-206.845,9.88,4.188)
 function rectangularBay(x,z,w,d){
  rect(x,z,w,d,'#d7cbb6',0,.291)
  reserve(x,z,w+1.27,d+1.14)
 }
}

// 东区新公寓交付航拍中，沿河两段围栏颜色和墩帽都不同。
// 白漆栏杆绕开檐下的低台，沿水的灰墩高出铁栏一截。桥头及支路均留开口。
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
  tree(tx,tz,8.614+1.427*sin(tx),.421+.137*cos(tx*.455),{trunk:.74,crown:1.118})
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
  shed(11.926,6.516,2.131,0x92958b)
  B(-9.505,.661,.073,1.427,1.057,1.827,0x765a48,18)
  B(-9.513,.671,1.899,1.737,1.235,.174,0xd8d4be,6)
  for(let x of [-6.065,-.512,6.159,14.794])B(x,.18,.09,.12,.11,1.937,0xa7a698)
 })
}

// 校方航拍从看台向西，两列场地共三对背靠背的球架。场地南北两侧都留出入口。
function eastTrackCourts(){
 const x=481.327,z=-73.853,w=41.214,d=47.163,frame=0xdedfd9
 playArea(x,z,0,w+.95,d+1.434,()=>{
  rect(0,0,w+.913,d+.938,'#9b8d81')
  rect(0,0,w,d,'#ae5955')
  const u=w/3,v=d/2,b=u*.426,e=v*.426
  for(let i=-1;i<=1;i++)for(let j of duo){
   const px=i*u,pz=j*v/2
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
    at(px,pz+k*(e+.401),k>0?PI:0,()=>dushuHoop(frame))
   }
   pen.restore()
  }
  // 西侧开口对着东1和东2之间的小路。中线低网在端部断开，方便沿场边通行。
  for(let s of duo){
   const opening=s<0?-5.44:5.44
   for(let t of duo){
    const seg=(w-4.492)/2
    sideNet(t*(w-seg)/2,s*d/2,seg,0,2.86)
    const len=d/2-opening*t-2.257
    sideNet(s*w/2,t*(d-len)/2,len,H,2.127)
   }
   for(let p of [-u,0,u]){
    const a=w*.5*s
    B(a,p,.017,.216,.214,6.335,0x70817d)
    B(a,p,6.211,.231,1.459,.142,0x596765)
    for(let j of duo)B(a-.196*s,p+.422*j,6.299,.576,.537,.302,0x525d5f)
    for(let j of duo)B(a-.213*s,p+.422*j,6.254,.529,.489,.062,0xfff6d7,bulb,.741)
   }
  }
  sideNet(0,0,w-5.889,0,1.628,1)
 })
}

// 从田径场往西，东1与东2之间的长棚端部是一小块青蓝色。
function eastCourtLane(){
 const save=seed
 const frame=0xdae0df,cap=0x5a6e80
 reserve(435.221,-79.793,36.732,22.66)
 rect(435.269,-80.19,36.79,3.816,'#c3c1b4',0,.256)
 rect(435.168,-75.499,36.648,6.192,'#d2cabc',0,.322)
 rect(435.157,-70.364,36.686,3.81,'#c3b9ab',0,.251)
 rect(435.569,-83.461,36.575,2.865,'#92b073',0,.494)
 rect(435.348,-104.197,36.916,3.5,'#c1b9aa',0,.321)
 // 东2两处南门通向食堂方向的东西路。楼前保留台阶和两条短路，避开树干。
 reserve(436.435,-52.897,33.472,9.057)
 rect(435.961,-55.674,35.425,3.299,'#c7bfb2',0,.284)
 for(let s of duo){
  const x=436.46+s*9.0475
  rect(x,-51.911,3.269,9.336,'#d1c6b8',0,.219)
  rect(x,-55.461,4.987,3.461,'#bcb5ae',0,.17)
  rect(x+s*4.492,-51.874,3.044,4.247,'#93b26f',0,.391)
  tree(x+s*4.492,-51.874,5.139+s*.219,.331,{crown:.918})
 }
 rect(436.541,-51.735,10.147,4.044,'#91af70',0,.458)
 for(let x of [433.027,439.336])tree(x,-51.911,4.694,.281)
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

function cedarApproach(x,z,h=20.5,v=.26){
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

    if(hasBough){
     let bR=max(.45,r+bw*.12)
     let bY1=max(5.12,cy-.38-sig(240+t)*.22)
     let bY2=max(bY1+.24,cy+bh*.32)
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
  cedarApproach(x,z,h,v)
  soft(x,z,3.55,2.97,0,.839)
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
  B(x,z,0,.334,.346,2.116,0x6b5743)
  overheadBar(x,z,1.965,x+s*.86,z-.677,7.186,.283,0x674a35)
  overheadBar(x+.374*s,z-.235,4.063,x+2.126*s,z+.79,6.031,.214,0x654937)
  overheadBar(x+.493*s,z-.15,4.572,x-s*.94,z-1.066,6.581,.17,0x584a3a)
  for(let [dx,dz,y,b,t] of [[1.374,.577,5.461,1.884,.55],[.837,-.368,6.671,4.253,.399],[.883,-.298,7.616,3.216,.227],[-.862,-1.145,6.191,2.346,.314],[2.156,.106,6.013,2.865,.246],[.593,.638,8.655,1.986,.781]])
   B(x+s*dx,z+dz,y,b,b*.82,1.339,t>.3?0xd4e2c8:0xbdd2b1,leaf,t)
  treeCount++
  soft(x,z,4.44,3.477,0,.891)
 }
 // The east-side line of cycles continues south, grouped away from the door.
 for(let i=0;i<4;i++)parkedCycle(-30.134+(i%3)*.218,-227.732+i*1.256,-.423+i*.146,
  [0x6d4237,0x345e6b,0xa39b89,0x355952][i],i===2)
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
 wuLimeWall(-108.883,-427.338,33.337,2.493)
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
  for(let s of duo)at(0,s*3.087,s<0?PI:0,()=>{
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
 for(let j=0;j<6;j++)rect(-89.582,-422.38+j*.248,4.924,.135,j%2?'#706e65':'#dbce9c')
 rect(-99.78,-411.43,14.12,7.018,'#7a9254',0,.689)
 rect(-107.155,-409.919,6.676,10.977,'#8f9e5c',0,.716)
 for(let j=0;j<7;j++)rect(-105.88+.218*cos(j),-407.525-j*1.126,1.254,.816,'#ccc8b7',.087*sin(j),.069)
 at(-99.561,-411.39,0,kinderBeds)
 at(-108.225,-410.572,.145,kindergartenRopeNet)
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
   B(s*2.943,.255,1.469,1.104,.106,.731,0x604838,6)
   for(let j=0;j<3;j++)B(s*2.943,.323,1.991-.127*j,.811-j*.141,.036,.064,0xd8c494)
  }
  B(0,-.326,3.886,3.276,.44,1.123,0x916441,cornice)
  B(0,-.158,3.929,3.181,.182,1.034,0x422524)
  lettering(0,.001,4.456,'苏州大学幼儿园',2.925,.442,0xfdd683,false,true,true)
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
 for(let j=0;j<11;j++)B(-89.361,-403.998+j*.312,.012,4.26,.203,.044,j%2?0x968e82:0xb5ac97,6)
 for(let j=0;j<2;j++)for(let t of duo)B(-89.478+t*(3.03+j*.954),-400.998,.005,.218,.22,.042,0xe6e0d2,6)
 // The mature deciduous trees near the wall have a whitewash strip on the trunks.
 for(let [x,z,h,c] of [[-83.757,-393.471,9.215,.235],[-84.081,-405.236,12.786,.327],[-93.566,-401.689,15.961,.365],[-107.583,-403.294,8.726,.708]]){
  const trunk=h>15?.8:1
  tree(x,z,h,c,{trunk,crown:h>15?.619:.872})
  let w=round(h*.084*4)*.25*trunk+.039
  B(x,z,.084,w,w,1.454,0xe3ddc8)
  B(x,z,.079,w+.185,w+.193,.106,0x977e66,6)
  ring(x,z,.013,w*.891,.124,.15,0xb2a692,6,12)
 }
 for(let [x,z,w] of [[-105.12,-415.243,1.285],[-93.384,-418.443,1.53],[-87.942,-409.295,1.034],[-83.915,-398.379,1.047],[-85.672,-424.259,1.535]]){
  B(x,z,.055,w,w,1.473,0xd5d2bd)
  B(x,z,.041,w+.365,w+.388,.127,0xb9b2a0,6)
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
 gardenGate(x0,gateZ,-H,4.54,2.468,0x373c3d,false,false)
 gardenRail(x0,-508.64,x0,-511.663,2.467,'dorm')
 gardenRail(x0,-511.663,62.444,-511.663,2.462,'dorm')
 gardenRail(x0,-503.6,x0,-500.472,2.457,'dorm')
 for(let j of duo){
  const z=gateZ+j*2.53
  B(x0-.385,z,1.541,.103,.368,.669,0x455f62,6)
  B(x0-.443,z,1.865,.042,.296,.173,0xc9d7c7)
  B(x0-.03,z,2.982,.271,.276,.179,0x354240)
  B(x0-.03,z,3.116,.211,.224,.263,0xf3d995,bulb,.64)
  B(x0-.022,z,3.384,.325,.331,.088,0x46484b,6)
 }
 // The wall turns back at the north end. A lamp beside the grass faces the court.
 for(let z of [-514.973,-517.094,-519.183,-521.226]){
  B(60.293,z,.021,.249,.245,.614,0x606560)
  B(60.293,z,.563,.266,.278,.123,0xd4b874,6)
 }
 rect(57.518,-505.022,5.833,39.872,'#c5bcac',0,.39)
 rect(46.743,-512.633,16.873,13.481,'#9ba764',0,.881)
 rect(49.868,-508.581,12.915,3.765,'#c5b9a8',0,.527)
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
