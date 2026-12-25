// yangcheng
function yLibrary() {
  // 材质与建筑配色（贴合阳澄湖校区图书馆纯白主体与灰蓝玻璃）
  const wallW = 0xf2efe8, wallS = 0xe4e0d6, stoneBase = 0xd3cdc0;
  const trimG = 0xb4bcc2, accentG = 0x9aa2a8;
  const roofD = 0x3b4046, roofArc = 0x464b51, copingD = 0x45505c;
  const glassLobby = 0x5c6870, glassSide = 0x344d5e, glassArc = 0x3d5968, glassDark = 0x26343e;
  const gold = 0xd4a63a, hedge = 0x446832;

  // 占地边界参数：主楼 x±39, z[-6,+40]，台阶最远 z+46.5，弧楼圆心(0,-8) R42/26
  const H_MAIN = 32.6, H_ARC = 25.0;
  const CX = 0, CZ = -8;

  cover(0, 17, 79.6, 47.6);
  cover(0, 43.2, 26, 6.6);
  cover(0, -12, 82, 8);
  cover(0, -21, 76, 10);
  cover(0, -31, 60, 10);
  cover(0, -40, 40, 8);
  cover(0, -46.5, 18, 5);

  // 内部辅助：沿 -z 半圆弧（角度 H..3*H）生成分段弧带，奇偶微偏避免穿插闪烁
  const arcRing = (r, thick, y, h, col, kind = 0, n = 24, v = 0, a0 = H, a1 = 3 * H) => {
    const dA = (a1 - a0) / n;
    const half = dA * 0.5;
    const segW = 2 * (r + thick * 0.5) * (sin(half) / cos(half)) + 0.08;
    for (let i = 0; i < n; i++) {
      const a = a0 + (i + 0.5) * dA;
      const alt = (i & 1) ? 0.02 : 0;
      at(CX + sin(a) * (r + alt), CZ + cos(a) * (r + alt), a, () => {
        B(0, 0, y + alt * 0.6, segW, thick, h, col, kind, v);
      });
    }
  };

  // 2. 主长方形主体内核与正面纯白大墙
  // 中后部实心体块（缩进于侧/后柱廊幕墙之后）
  B(0, 15.1, 0, 73.2, 38.8, H_MAIN - 0.2, wallS);
  // 地面石材勒脚
  B(0, 16.5, 0, 77.6, 45.2, 0.85, stoneBase, stone);

  // 正面右翼大块纯白墙 (x: +19.0..+38.6, z: 33.9..39.7)
  B(28.8, 36.8, 0.8, 19.6, 5.8, 23.8, wallW);
  B(28.8, 37.0, 0, 19.6, 5.6, 0.85, stoneBase, stone);

  // 正面左翼大块纯白墙，左下留真实凹入小门 (x: -36.2..-33.2, y: 0..3.6)
  B(-28.8, 36.8, 3.6, 19.6, 5.8, 21.0, wallW);
  B(-37.4, 36.8, 0.8, 2.4, 5.8, 2.8, wallW);
  B(-26.1, 36.8, 0.8, 14.2, 5.8, 2.8, wallW);
  B(-37.4, 37.0, 0, 2.4, 5.6, 0.85, stoneBase, stone);
  B(-26.1, 37.0, 0, 14.2, 5.6, 0.85, stoneBase, stone);
  // 左下小门凹口、门楣与玻璃门扇
  B(-34.7, 38.4, 0, 3.2, 0.5, 3.6, glassDark, curtain, 0.55);
  B(-34.7, 39.2, 3.45, 3.4, 1.3, 0.3, stoneBase, stone);
  B(-34.7, 39.2, 0, 3.2, 1.4, 0.22, stoneBase, stone);

  // 3. 正面中央二层高凹入三联灰玻璃门厅与两侧通高格扇
  // 二层入口平台与底层台基
  B(0, 36.8, 0, 27.6, 4.8, 6.2, stoneBase, stone);
  B(0, 36.9, 6.0, 27.8, 4.9, 0.35, tint(stoneBase, 1.04), stone);
  // 凹入门厅左右内壁（形成清晰纵深阴影框）
  for (const s of duo) {
    B(s * 13.7, 37.0, 6.2, 0.8, 5.2, 18.4, wallS);
    // 底层大台阶两侧小副口凹龛
    B(s * 11.7, 39.3, 0.2, 2.8, 0.4, 4.2, glassDark, curtain, 0.35);
    B(s * 11.7, 39.6, 4.4, 3.2, 0.8, 0.35, wallS);
  }
  // 三联凹入灰玻璃幕墙 (z34.8, y6.2..24.4)
  B(0, 34.8, 6.2, 26.8, 0.6, 18.2, glassLobby, curtain, 0.78);
  // 门厅内部分层横梁与顶部深色阴影檐底
  B(0, 35.15, 12.2, 26.8, 0.3, 0.45, trimG);
  B(0, 35.15, 18.2, 26.8, 0.3, 0.45, trimG);
  B(0, 37.0, 24.3, 27.4, 5.0, 0.4, wallS);
  // 中央二层主入口深色门斗与双开玻璃门
  B(0, 35.45, 10.6, 8.2, 0.9, 0.6, glassDark);
  for (const s of duo) B(s * 3.85, 35.45, 6.2, 0.55, 0.9, 4.5, glassDark);
  B(0, 35.2, 6.2, 7.2, 0.3, 4.4, 0x2c3a42, curtain, 0.85);
  // 门厅前方两道细白通高方柱（分三联，与上方匾缝对齐）
  for (const s of duo) {
    B(s * 4.6, 38.75, 6.2, 1.05, 1.05, 18.4, wallW);
    B(s * 4.6, 38.75, 6.2, 1.35, 1.35, 0.45, stoneBase, stone);
  }

  // 门厅两端各一排三根细白色通高格扇 (x: ±14.0..±19.0)
  for (const s of duo) {
    // 背后竖向深色玻璃槽
    B(s * 16.5, 38.5, 1.4, 5.0, 0.6, 23.2, glassSide, curtain, 0.52);
    B(s * 16.5, 39.2, 0, 5.0, 1.4, 1.5, wallW);
    // 每侧三根细白通高竖肋
    for (let k = 0; k < 3; k++) {
      const fx = s * (15.25 + k * 1.25);
      B(fx, 39.45, 1.4, 0.58, 1.1, 23.2, wallW);
    }
  }

  // 4. 正面中央大台阶与两侧白矮护墙（最远 z+46.5，严守不超 +47）
  const stairN = 12, stairZ0 = 46.5, stairZ1 = 38.9, stairH = 6.2;
  const stepD = (stairZ0 - stairZ1) / stairN;
  const stepH = stairH / stairN;
  for (let i = 0; i < stairN; i++) {
    const zFront = stairZ0 - i * stepD;
    const dRun = zFront - (stairZ1 - 0.3);
    const col = (i & 1) ? stoneBase : tint(stoneBase, 0.96);
    B(0, zFront - dRun * 0.5, i * stepH, 18.0, dRun, stepH + 0.02, col, stone);
  }
  // 两侧阶梯状白矮护墙（护栏随台阶抬升至二层入口）
  const railN = 6;
  const railStepD = (stairZ0 - stairZ1) / railN;
  for (const s of duo) {
    for (let i = 0; i < railN; i++) {
      const zMid = stairZ0 - (i + 0.5) * railStepD;
      const rh = 1.55 + (i + 0.5) * (stairH / railN);
      B(s * 9.55, zMid, 0, 1.1, railStepD + 0.08, rh, wallS, stone);
      B(s * 9.55, zMid, rh, 1.26, railStepD + 0.1, 0.24, wallW, 6);
    }
    // 台阶脚两侧整洁灌木绿篱花坛（参考实拍前广场景观，止于 z45.4）
    B(s * 14.3, 43.2, 0, 7.6, 4.4, 0.45, stoneBase, stone);
    B(s * 14.3, 43.2, 0.45, 6.8, 3.6, 1.05, hedge);
  }

  // 5. 正面顶部挑出白冠带与三联白匾「图 书 馆」
  // 左右延伸白冠带（略微前挑于下方白墙，形成阴影腰线）
  for (const s of duo) {
    B(s * 29.2, 39.05, 24.6, 20.0, 2.5, 8.0, wallW);
    B(s * 29.2, 39.1, 32.0, 20.2, 2.6, 0.8, trimG, 6);
  }
  // 中央三联白匾后衬深色竖缝背板
  B(0, 39.65, 24.7, 38.4, 1.7, 7.9, glassDark);
  // 两侧端翼白块 + 三联独立白匾（四道暗缝对齐下方门厅双柱与格扇边界）
  for (const s of duo) B(s * 17.0, 40.3, 24.6, 4.4, 1.2, 8.0, wallW);
  B(-9.5, 40.3, 24.6, 9.0, 1.2, 8.0, wallW);
  B(0,    40.3, 24.6, 8.4, 1.2, 8.0, wallW);
  B(9.5,  40.3, 24.6, 9.0, 1.2, 8.0, wallW);
  // 白匾顶檐压顶线
  B(0, 40.35, 32.6, 38.8, 1.3, 0.45, wallS, 6);
  // 金色楷体横排「图 书 馆」（居中落于三块白匾之上）
  lettering(-9.5, 41.02, 28.0, '图', 4.4, 3.2, gold, false, true, true);
  lettering(0,    41.02, 28.0, '书', 4.4, 3.2, gold, false, true, true);
  lettering(9.5,  41.02, 28.0, '馆', 4.4, 3.2, gold, false, true, true);

  // 6. 中央顶部突出斜向遮阳白色格栅与天窗架
  // 后方阶梯状斜向暗色采光玻璃背衬
  for (let k = 0; k < 3; k++) {
    B(0, 39.0 - k * 0.85, 32.6 + k * 1.28, 27.6, 1.3, 1.35, glassDark, curtain, 0.35);
  }
  // 13道斜向阶梯白色遮阳格栅肋（每道4级退台，立体感强）
  const louverN = 13;
  for (let i = 0; i < louverN; i++) {
    const lx = -13.5 + i * (27.0 / (louverN - 1));
    for (let k = 0; k < 4; k++) {
      B(lx, 40.15 - k * 0.68, 32.6 + k * 1.02, 0.44, 0.96, 1.14, wallW, k === 3 ? 6 : 0);
    }
  }
  // 遮阳格栅左右斜边端墙与顶脊横梁
  for (const s of duo) {
    for (let k = 0; k < 3; k++) {
      B(s * 14.15, 39.8 - k * 0.85, 32.6 + k * 1.32, 0.72, 1.6, 1.42, wallS, k === 2 ? 6 : 0);
    }
    // 向屋面后延的白色边框梁
    B(s * 14.15, 32.5, 32.6, 0.75, 11.2, 3.9, wallS, 6);
  }
  B(0, 37.9, 36.4, 29.0, 0.95, 0.6, wallW, 6);
  // 屋顶采光天窗顶棚与横肋
  B(0, 32.5, 35.8, 27.6, 10.2, 0.45, glassSide, curtain, 0.3);
  for (let i = 0; i < 4; i++) {
    B(0, 36.2 - i * 2.8, 36.25, 28.4, 0.55, 0.45, wallW, 6);
  }

  for (const s of duo) {
    // 下部四层退入式蓝灰玻璃幕墙
    B(s * 37.1, 15.0, 0.85, 0.6, 40.4, 23.75, glassSide, curtain, 0.62);
    // 幕墙后退楼层横腰线
    for (const fy of [6.2, 12.2, 18.2]) {
      B(s * 37.48, 15.0, fy, 0.35, 40.0, 0.55, trimG);
    }
    // 侧面通高白排柱（宽柱与细柱交错，模拟实拍韵律及顶部菱块装饰）
    const sideN = 15;
    for (let i = 0; i < sideN; i++) {
      const pz = -4.5 + i * (39.0 / (sideN - 1));
      const wide = (i % 3 === 0 || i === sideN - 1);
      const pw = wide ? 1.55 : 0.72;
      B(s * 38.1, pz, 0.85, 1.45, pw, 23.75, wallW);
      if (wide && i > 0 && i < sideN - 1) {
        B(s * 38.88, pz, 21.8, 0.14, 0.95, 0.95, accentG);
      }
    }
    // 顶部深色玻璃悬挑台/空中阅览长廊 (y24.6..33.3)
    B(s * 38.0, 16.4, 24.6, 2.6, 45.2, 1.15, wallW);
    B(s * 37.55, 15.0, 25.75, 0.6, 40.6, 5.45, glassSide, curtain, 0.74);
    // 挑台深色栏杆与前后白端柱
    B(s * 38.92, 15.0, 26.8, 0.18, 40.2, 0.35, copingD);
    B(s * 38.35, 35.9, 25.75, 1.9, 1.4, 5.5, wallW);
    B(s * 38.35, -5.5, 25.75, 1.9, 1.4, 5.5, wallW);
    // 顶部挑檐白梁与深灰压顶
    B(s * 38.0, 16.4, 31.2, 2.6, 45.2, 1.4, wallW);
    B(s * 38.05, 16.4, 32.6, 2.7, 45.4, 0.7, copingD, 6);
  }

  // 8. 主楼背面（面向半圆内院立面，z-6）
  // 下部面向内院的通高白排柱与玻璃幕墙
  B(0, -4.65, 0.85, 51.0, 0.6, 23.75, glassSide, curtain, 0.58);
  for (const fy of [6.2, 12.2, 18.2]) B(0, -5.0, fy, 50.6, 0.35, 0.5, trimG);
  const backN = 15;
  for (let i = 0; i < backN; i++) {
    const bx = -24.5 + i * (49.0 / (backN - 1));
    const bw = (i % 3 === 0) ? 1.4 : 0.72;
    B(bx, -5.4, 0.85, bw, 1.2, 23.75, wallW);
  }
  // 背面顶层全景深色悬挑长廊（高出弧楼屋面，俯瞰内院与湖面）
  B(0, -5.3, 24.6, 77.6, 2.0, 1.15, wallW);
  B(0, -4.8, 25.75, 74.0, 0.6, 5.45, glassSide, curtain, 0.75);
  B(0, -5.95, 26.8, 74.0, 0.18, 0.35, copingD);
  B(0, -5.3, 31.2, 77.6, 2.0, 1.4, wallW);
  B(0, -5.35, 32.6, 78.0, 2.1, 0.7, copingD, 6);

  // 9. 主楼平屋顶与屋面机房/采光构筑物（可积雪）
  B(0, 16.8, 32.15, 75.8, 43.8, 0.5, roofD, 5);
  B(-24.0, 3.0, 32.6, 9.5, 6.2, 2.5, wallS, 6);
  B(-24.0, 3.0, 35.1, 9.7, 6.4, 0.35, roofD, 5);
  B(22.5, 5.0, 32.6, 10.5, 7.0, 2.2, wallS, 6);
  B(22.5, 5.0, 34.8, 10.7, 7.2, 0.35, roofD, 5);
  // 屋面空调主机与采光天窗条
  B(-10.5, 8.5, 32.6, 5.4, 2.2, 1.1, trimG, condenser);
  B(9.0, 10.5, 32.6, 6.0, 2.4, 1.0, trimG, condenser);
  B(0, 18.0, 32.6, 20.0, 5.2, 0.9, glassDark, curtain, 0.25);
  B(0, 18.0, 33.5, 20.4, 5.6, 0.28, trimG, 6);

  // 10. 临湖侧半圆弧翼楼（核心特色！圆心(0,-8)，外半径~41.8，内半径26，高25）
  // 外圈地面石材基座
  arcRing(40.4, 2.5, 0, 0.9, stoneBase, stone, 24);
  // 外圈四层蓝灰玻璃窗带（退后于柱廊，sash14 自动画细铝窗棂与夜灯）
  arcRing(39.4, 0.85, 0.9, 22.8, glassArc, sash, 24, 0.68);
  // 外圈三道白色层间横梁带（将立面清晰分为四层玻璃带）
  for (const fy of [6.0, 11.8, 17.6]) {
    arcRing(40.05, 0.72, fy, 1.45, wallW, 0, 24);
  }
  // 外圈顶层挑檐与白色女儿墙（可积雪）
  arcRing(40.9, 1.75, 23.6, 1.6, wallW, 6, 24);

  const pierN = 37;
  for (let i = 0; i < pierN; i++) {
    const a = H + i * (PI / (pierN - 1));
    at(CX + sin(a) * 41.0, CZ + cos(a) * 41.0, a, () => {
      B(0, 0, 0.85, 0.88, 1.38, H_ARC - 0.85, wallW);
    });
  }

  // 半圆弧翼楼平屋盖（深灰屋面，可积雪）
  arcRing(33.4, 13.6, 23.2, 0.95, roofArc, 5, 24);

  // 内院凹弧立面（围合内院，带水平白腰线、窗带与细白竖柱）
  arcRing(26.4, 1.3, 0, 1.0, stoneBase, stone, 20);
  arcRing(26.8, 0.75, 1.0, 22.6, glassArc, sash, 20, 0.60);
  for (const fy of [6.0, 11.8, 17.6]) {
    arcRing(26.35, 0.65, fy, 1.45, wallW, 0, 20);
  }
  arcRing(26.5, 1.3, 23.6, 1.6, wallW, 6, 20);
  const inPierN = 21;
  for (let i = 0; i < inPierN; i++) {
    const a = H + i * (PI / (inPierN - 1));
    at(CX + sin(a) * 25.95, CZ + cos(a) * 25.95, a, () => {
      B(0, 0, 0.9, 0.62, 0.82, H_ARC - 0.9, wallW);
    });
  }

  for (const s of duo) {
    // 衔接翼廊主体与平屋顶
    B(s * 33.4, -6.9, 0, 14.4, 3.0, 24.1, wallS);
    B(s * 33.4, -6.9, 23.2, 14.4, 3.0, 0.95, roofArc, 5);
    B(s * 26.4, -6.9, 23.6, 1.3, 3.0, 1.6, wallW, 6);
    // 两侧衔接处竖向白墙与玻璃楼梯塔（吸收主楼 x±39 至弧楼 R41.8 的体量过渡）
    B(s * 38.2, -7.6, 0, 5.6, 5.2, 30.2, wallW);
    B(s * 40.9, -7.6, 1.2, 0.45, 2.8, 28.0, glassSide, curtain, 0.8);
    B(s * 38.2, -7.6, 30.2, 5.8, 5.4, 0.65, wallS, 6);
    B(s * 38.2, -7.6, 30.1, 5.0, 4.6, 0.35, roofD, 5);
  }

  // 12. 内院铺装与绿化点缀（围合于主楼背墙与弧楼内弧之间）
  B(0, -19.0, 0, 44.0, 22.0, 0.18, stoneBase, stone);
  B(0, -29.0, 0, 28.0, 9.0, 0.18, stoneBase, stone);
  B(0, -18.5, 0.18, 22.0, 11.0, 0.24, hedge);
  B(0, -18.5, 0.16, 23.2, 12.2, 0.22, wallS, stone);
}
// 阳澄湖校区白色教学/科研楼单体：深灰人字双坡顶、白格柱通高外廊、隔间深窗与端部暗色玻璃楼梯
function whiteWing(x,z,w,d,f=4){
 const wallWhite=0xf3f2ec,wallBright=0xfaf9f3,wallShade=0xe2e1d9
 const plinthCol=0x4c535b,charcoal=0x343b43,soffitCol=0x565f68
 const roofDark=0x2a2f36,ridgeCol=0x3b424a,glassWin=0x273e4c,glassStair=0x223846,glassSlit=0x1e2e38
 const plinthH=.6,F=4.25,h=plinthH+F*f
 const endW=clamp(w*.11,5,8.4),coreW=w-endW*2,coreD=d-2.2
 let bays=clamp(round(coreW/6.2),5,13)
 if(bays%2===0)bays+=1
 const bayW=coreW/bays,midBay=(bays-1)/2
 const rise=clamp(d*.195,3.45,3.78),steps=7,stepH=rise/steps,roofBaseY=h+.08,roofSpanZ=d+1.6

 at(x,z,0,()=>{
  // 地面主体排树覆盖
  cover(0,0,w+.6,d+.6)

  // 1. 深灰基座、后退核心墙体与两端白墙实体块（无重叠面）
  B(0,0,0,w+.36,d+.36,plinthH,plinthCol,stone)
  B(0,0,plinthH,coreW,coreD,h-plinthH,wallShade,stone)
  for(let s of duo)B(s*(w*.5-endW*.5),0,plinthH,endW,d,h-plinthH,wallWhite,stone)

  // 2. 南北长立面：白格柱通高遮阳外廊、隔间深窗与白墙细竖窗
  for(let s of duo){
   let front=s>0
   at(0,s*d*.5,front?0:PI,()=>{
    // 通高主白格柱（深进隔间翼墙，构成真实遮阳纵深）
    for(let i=0;i<=bays;i++){
     let px=i===0?-coreW*.5+.27:i===bays?coreW*.5-.27:-coreW*.5+i*bayW
     B(px,-.54,plinthH,.54,1.08,h-plinthH-.22,wallBright,stone)
    }
    // 跨中次级细白格柱（主立面底层中跨留空让出入口）
    for(let i=0;i<bays;i++){
     let mx=-coreW*.5+(i+.5)*bayW
     let y0=front&&i===midBay?plinthH+F:plinthH
     B(mx,-.22,y0,.26,.44,h-y0-.22,wallWhite,stone)
    }
    // 外廊水平挑板、略退窗台栏板与内廊阴影顶板
    for(let j=1;j<f;j++){
     let yf=plinthH+j*F
     B(0,-.50,yf-.16,coreW-.04,1.20,.30,wallBright,cornice)
     B(0,-.14,yf+.14,coreW-.08,.22,.78,wallWhite,stone)
     B(0,-.59,yf-.34,coreW-.12,.46,.18,soffitCol)
    }
    B(0,-.59,h-.34,coreW-.12,.46,.18,soffitCol)

    // 隔间深窗（铝窗棂着色器 + 确定性夜灯）
    for(let j=0;j<f;j++){
     let yf=plinthH+j*F,wy=j===0?yf+.35:yf+.92,wh=j===0?F-.72:F-1.24
     for(let i=0;i<bays;i++){
      if(front&&j===0&&i===midBay)continue
      let wx=-coreW*.5+(i+.5)*bayW
      let hash=(i*13+j*17+(front?5:2))%19
      let v=hash/19,col=tint(glassWin,.92+(hash%7)*.024)
      B(wx,-.96,wy,bayW-.64,.28,wh,col,sash,v)
     }
    }

    // 主入口与背侧次入口（低挑雨棚不侵占道路）
    if(front){
     let entW=min(5.2,bayW*.88)
     B(0,-.86,plinthH,entW,.30,F-.52,glassStair,curtain,.82)
     B(0,.44,plinthH+F-.32,entW+1.3,1.08,.30,wallBright,cornice)
     B(0,.38,plinthH+F-.44,entW+1.1,.94,.12,charcoal)
     B(0,.40,0,entW+.8,.82,plinthH*.68,0x9ea2a6,stone)
    }else{
     B(0,-.86,plinthH,min(3.4,bayW*.62),.28,F-.75,glassStair,curtain,.52)
    }

    // 两端白墙上段4道细竖窗与暗色水平分缝线（高于二层连廊屋面）
    let slitY=plinthH+F*max(1,f-2)+.45,slitH=min(F*1.08,h-slitY-1.1)
    let slitStep=clamp(endW*.145,.72,.92)
    for(let exSide of duo){
     let ex=exSide*(w*.5-endW*.5)
     B(ex,.04,plinthH+F-.12,endW-.6,.08,.14,0x495159)
     for(let k=0;k<4;k++){
      let sx=ex+(k-1.5)*slitStep
      B(sx,.06,slitY,.34,.14,slitH,glassSlit,sash,.22+((k*5+(exSide>0?2:0))%7)*.09)
     }
    }

    // 檐口明亮白边与深色滴水阴线（位于瓦檐外缘之下）
    B(0,.56,h-.16,w+1.06,.36,.30,wallBright,cornice)
    B(0,.44,h-.28,w+.92,.28,.12,charcoal)
   })
  }

  // 3. 东西山墙：端部暗色玻璃楼梯、白色山墙深色断线与明亮斜檐边
  const stW=clamp(d*.30,5.0,6.2)
  for(let s of duo){
   at(s*w*.5,0,s*H,()=>{
    // 端部通高暗色玻璃楼梯间
    for(let cs of duo)B(cs*(stW*.5-.34),.24,plinthH,.68,.48,h-plinthH-.16,charcoal,stone)
    B(0,.16,plinthH,stW-1.36,.32,h-plinthH-.52,glassStair,curtain,.66)
    for(let j=1;j<f;j++)B(0,.36,plinthH+j*F-.22,stW-1.24,.14,.44,0x3c444d,cornice)
    B(0,.26,h-.56,stW+.16,.52,.42,charcoal,cornice)
    B(0,.58,plinthH+3.35,stW+.4,1.16,.28,0x464e56,cornice)
    B(0,.54,0,stW-.6,1.08,plinthH,plinthCol,stone)

    // 山墙两侧白墙转角边框与细竖窗
    for(let cs of duo){
     B(cs*(d*.5-.62),.22,plinthH,1.24,.44,h-plinthH-.16,wallBright,stone)
     let cx=cs*(stW*.5+(d*.5-stW*.5-1.24)*.5)
     B(cx,.10,plinthH+F*1.15,.62,.20,F*max(1.4,f-2.1),glassWin,sash,.36+(s>0?.12:0))
    }

    // 山墙檐口白挑线、深色水平断线与山花通风暗槽（突出白山墙面防穿插）
    B(0,.34,h-.18,d+1.44,.68,.34,wallBright,cornice)
    B(0,.24,h+.16,d*.78,.16,.34,0x2e343c,screenWall)
    B(0,.24,h+rise*.46,d*.34,.16,.56,0x2a3038,screenWall)
    B(0,.28,h+rise*.45,.26,.18,.58,wallBright,cornice)

    // 阶梯状白色三角山墙（封于瓦顶外端）与明亮白色封火山墙斜檐边
    for(let k=0;k<steps;k++){
     let yk=roofBaseY+k*stepH,rkW=roofSpanZ*(1-k/steps)
     let gkW=d*(1-k/steps)
     if(gkW>.5)B(0,.02,h+.16+k*stepH,gkW,.28,stepH,wallWhite,stone)
     let bw=roofSpanZ/(2*steps)+.36,bz=.28+(k%2)*.008
     for(let cs of duo)B(cs*(rkW*.5-roofSpanZ/(2*steps)*.42),bz,yk+.06,bw,.42,stepH+.18,wallBright,cornice)
    }
    B(0,.28,roofBaseY+rise,1.20,.44,.48,wallBright,cornice)
   })
  }

  // 4. 深灰偏黑江南人字大长双坡屋顶与屋脊（瓦面收于两侧白山墙之内）
  B(0,0,h-.18,w+.80,d+1.12,.26,0x242930,roof)
  for(let k=0;k<steps;k++){
   let a=k/steps,dz=roofSpanZ*(1-a),wx=w-.16-(k%2)*.008
   B(0,0,roofBaseY+k*stepH,wx,dz,stepH,tint(roofDark,1+a*.11+(k%2)*.018),pantile,0)
  }
  B(0,0,roofBaseY+rise,w+.72,.84,.42,ridgeCol,roof)
  B(0,0,roofBaseY+rise+.42,w+.78,.36,.14,0xdad9d0,cornice)
 })
}

// 阳澄湖校区合院教学楼/行政楼：平行白墙坡顶楼栋 + 东西低层通透连接廊骨架（保留中庭空地与底层通道）
function yCourt(x,z,ds,w=73,len=88,f=4){
 const wingD=18.7
 if(ds<=1){whiteWing(x,z,w,wingD,f);return}
 const step=len/(ds-1),gap=step-wingD
 for(let j=0;j<ds;j++)whiteWing(x,z-len*.5+j*step,w,wingD,f)
 if(gap<=4)return

 const wallWhite=0xf3f2ec,wallBright=0xfaf9f3,plinthCol=0x4c535b
 const charcoal=0x343b43,deckCol=0x687078,glassBridge=0x294150
 const connW=clamp(w*.135,7.6,10.4),inset=clamp(w*.025,1.4,2.4)
 const h1=4.55,h2=8.85,span=gap-.04
 const passW=clamp(gap*.44,6.0,12.0),sideLen=(span-passW)*.5
 const sideBays=max(1,round(sideLen/4.8))

 for(let s of duo){
  let cx=x+s*(w*.5-inset-connW*.5)
  for(let j=0;j<ds-1;j++){
   let gz=z-len*.5+(j+.5)*step
   at(cx,gz,0,()=>{
    // 连廊范围排树覆盖，保持中庭大草坪与底层穿行通道畅通
    cover(0,0,connW+.8,gap,0,1.0)

    // 1. 两侧通高白格柱骨架（中跨底层完全敞开作为东西低楼通道）
    let zCols=[]
    for(let dir of duo){
     zCols.push(dir*passW*.5)
     for(let m=1;m<=sideBays;m++)zCols.push(dir*(passW*.5+sideLen*(m/sideBays)-.34*(m===sideBays?1:0)))
    }
    for(let cs of duo){
     for(let zc of zCols)B(cs*(connW*.5-.34),zc,0,.68,.68,h2,wallBright,stone)
     // 二层内收水平白栏板与顶层女儿墙压顶
     B(cs*(connW*.5-.31),0,h1+.33,.24,span-.16,.68,wallWhite,stone)
     B(cs*(connW*.5-.04),0,h2+.33,.36,span-.04,.38,wallBright,cornice)
    }

    // 2. 底层通道两侧内退玻璃门厅（通道内 y0..4.55 全空可通行）
    if(sideLen>1.6){
     for(let dir of duo){
      let sz=dir*(passW*.5+sideLen*.5)
      B(0,sz,0,connW-1.80,sideLen-.30,.45,plinthCol,stone)
      B(0,sz,.45,connW-2.10,sideLen-.48,h1-.45,wallWhite,stone)
      for(let cs of duo){
       let v=.34+((j*5+(s>0?2:0)+(dir>0?3:0)+(cs>0?1:0))%7)*.09
       B(cs*(connW*.5-.94),sz,.72,.22,sideLen-.84,h1-1.05,glassBridge,curtain,v)
      }
     }
    }

    // 3. 通道顶面横梁与外侧低挑入口雨棚
    for(let dir of duo)B(0,dir*passW*.5,h1-.38,connW-.72,.56,.38,wallBright,stone)
    B(s*(connW*.5+.52),0,h1-.28,1.04,passW+.80,.28,wallBright,cornice)
    B(s*(connW*.5+.46),0,h1-.40,.92,passW+.60,.12,charcoal)

    // 4. 二层通长玻璃连廊、白挑板屋檐与屋顶骨架横梁
    B(0,0,h1,connW+.32,span,.33,wallBright,cornice)
    B(0,0,h1+.33,connW-2.10,span-.12,h2-h1-.33,wallWhite,stone)
    for(let cs of duo){
     let v=.42+((j*7+(s>0?3:1)+(cs>0?2:0))%9)*.06
     B(cs*(connW*.5-.94),0,h1+1.01,.22,span-.38,h2-h1-1.26,glassBridge,curtain,v)
    }
    B(0,0,h2,connW+.42,span,.33,wallBright,cornice)
    B(0,0,h2+.33,connW-.70,span-.40,.12,deckCol,roof)
    for(let p=0;p<4;p++){
     let pz=(p-1.5)*passW*.28
     B(0,pz,h2+.45,connW-.44,.36,.32,wallBright,cornice)
    }
   })
  }
 }
}
// 阳澄湖校区行政楼：双长坡屋脊白色四层院落楼，前端双深青玻璃竖井与内凹门厅退台
function yAdmin(){
 const cWall=0xf2f3ef,cWallBright=0xf7f8f4,cWallShade=0xe4e6e1
 const cPlinth=0x8d9298,cBeam=0xe2dfd5,cStepA=0xd4d2ca,cStepB=0xc8c6be
 const cRoof=0x3d454e,cRoofTop=0x4a535d,cDeck=0x687078,cCoping=0x4f5760
 const cShaft=0x1c4b52,cGlass=0x274f59,cLobbyGlass=0x1e454e
 const cSpandrel=0x2e4c53,cAlu=0x87999e,cSeam=0xc8cdc9,cLouver=0x363f47

 // 地面树障与阴影覆盖：两翼、前门厅与台阶、后连廊，以及无阴影中庭防生树
 cover(-15.5,0,12.2,76.2)
 cover(15.5,0,12.2,76.2)
 cover(0,31.6,19.0,13.6,0,.92)
 cover(0,39.8,15.6,3.4,0,.35)
 cover(0,-26.75,19.0,7.6,0,.85)
 cover(0,1.0,19.0,48.2,0,0)
 cover(0,-34.25,19.0,7.6,0,0)

 const floorH=4.0,baseY=.65,eaveY=baseY+floorH*4 // 16.65
 const corniceTop=eaveY+.45 // 17.10

 // 辅助：绘制单侧长立面（窗带、楼层腰梁、挑窗台与竖向白柱，各层进深错开防闪烁）
 function drawWingSide(cx,sideSign,z0,z1,segs,pierCount,hasEntry){
  let len=z1-z0,zc=(z0+z1)*.5,segLen=len/segs
  let xGlass=cx+sideSign*5.65,xBeam=cx+sideSign*5.71,xSill=cx+sideSign*5.91,xPier=cx+sideSign*5.78
  for(let f=0;f<4;f++){
   let y0=baseY+f*floorH
   let splitEntry=hasEntry&&f===0
   if(splitEntry){
    // 一层外侧中部留出次入口门洞，左右腰梁与窗台分段收口
    let halfSpan=(len-4.4)*.5
    for(let d of duo){
     let sz=zc+d*(2.2+halfSpan*.5)
     B(xBeam,sz,y0,.30,halfSpan,.56,cWallShade,stone)
     B(xSill,sz,y0+.46,.10,halfSpan,.12,cWallBright,cornice)
    }
   }else{
    B(xBeam,zc,y0,.30,len,.56,cWallShade,stone)
    B(xSill,zc,y0+.46,.10,len,.12,cWallBright,cornice)
   }
   if(f===3)B(xBeam,zc,y0+3.36,.30,len,.64,cWallShade,stone)
   // 分段窗带（确定性夜灯亮度）
   for(let k=0;k<segs;k++){
    let kz=z0+(k+.5)*segLen
    let lit=.14+((f*5+k*3+(sideSign>0?1:2))%7)*.09
    if(splitEntry&&k===1){
     // 外侧一层中部次入口凹槽与薄挑雨棚（外缘不超过±21.85）
     B(xGlass,kz,y0,.18,4.2,3.14,cLobbyGlass,curtain,.68)
     B(cx+sideSign*5.94,kz,y0+3.14,.74,4.8,.22,cBeam,cornice)
     B(cx+sideSign*5.94,kz,y0+3.36,.76,4.86,.08,cCoping,roof)
     let sideW=(segLen-4.6)*.5
     if(sideW>.4){
      for(let d of duo)B(xGlass,kz+d*(2.3+sideW*.5),y0+.58,.18,sideW,2.78,cGlass,sash,lit)
     }
    }else{
     B(xGlass,kz,y0+.58,.18,segLen-.06,2.78,cGlass,sash,lit)
    }
   }
  }
  // 竖向结构白柱（突出于腰梁与窗台，无共面穿插）
  for(let i=0;i<=pierCount;i++){
   let pz=z0+len*(i/pierCount)
   let pw=i===0||i===pierCount?.68:.52
   let shift=i===0?.34:i===pierCount?-.34:0
   B(xPier,pz+shift,baseY,.44,pw,eaveY-baseY,cWallBright,stone)
  }
 }

 // 辅助：绘制单翼10级深灰长坡屋顶与前后白色山墙
 function drawPitchedRoof(cx,z0,z1){
  let len=z1-z0,zc=(z0+z1)*.5
  let steps=10,rise=4.30,stepH=rise/steps,halfW=6.38
  let roofShades=[0x384049,0x3a424b,0x3d454e,0x3f4750,0x424a53,0x444c56,0x464f59,0x49525c,0x4b545f,0x4e5762]
  for(let i=0;i<steps;i++){
   let yi=corniceTop+i*stepH
   let hw0=halfW*(1-i/steps),hw1=halfW*(1-(i+1)/steps)
   let innerHalf=max(0,hw1-.12)
   if(innerHalf>.08){
    B(cx,zc,yi,innerHalf*2,len,stepH,cWall,stone)
   }
   let slopeW=hw0-innerHalf
   for(let s of duo){
    // 深灰瓦坡向前后山墙各出挑0.48米形成真实山墙阴影
    B(cx+s*(innerHalf+slopeW*.5),zc,yi,slopeW,len+.96,stepH,roofShades[i],pantile,1)
   }
  }
  // 屋脊压顶（可积雪）与两侧深灰天沟檐口
  B(cx,zc,corniceTop+rise,.96,len+1.16,.38,cRoofTop,roof)
  for(let s of duo)B(cx+s*6.28,zc,corniceTop-.14,.26,len+.24,.16,cRoof,cornice)
  // 前后白色山墙顶部暗百叶通风窗与线脚
  for(let end of duo){
   let gz=end>0?z1:z0
   B(cx,gz+end*.06,corniceTop+.04,11.1,.14,.18,cWallBright,cornice)
   B(cx,gz+end*.05,corniceTop+1.62,2.7,.12,.78,cLouver,screenWall)
   B(cx,gz+end*.09,corniceTop+1.52,2.94,.16,.12,cWallBright,cornice)
   B(cx,gz+end*.09,corniceTop+2.40,2.94,.16,.12,cWallBright,cornice)
  }
 }

 // 辅助：绘制前/后端平顶玻璃竖井塔楼（isFronttrue 为朝+z端突出深青竖井）
 function drawWingTower(s,isFront){
  let cx=s*15.5
  let zNear=isFront?30.5:-31.5,zFar=isFront?38.0:-38.0
  let dir=isFront?1:-1,len=abs(zFar-zNear),zc=(zNear+zFar)*.5
  let deckY=isFront?17.10:16.65,paraTop=isFront?17.95:17.20
  let shaftRecess=isFront?1.32:1.02
  let zFace=zFar,zCoreEnd=zFar-dir*1.55

  // 勒脚与后段实墙体块（宽度12.12，外缘21.56<22，与主楼微错0.06防共面）
  B(cx,zc,0,12.12,len,baseY,cPlinth,stone)
  let coreLen=abs(zCoreEnd-zNear),coreZc=(zNear+zCoreEnd)*.5
  B(cx,coreZc,baseY,12.12,coreLen,deckY-baseY,cWall,stone)

  // 朝端面左右白色框墙（外侧厚实白墙、内侧竖向白柱，镜像对称）
  let outerW=isFront?4.96:5.16,innerW=isFront?2.68:2.76,shaftW=12.12-outerW-innerW
  let xOuter=s*(21.56-outerW*.5),xInner=s*(9.44+innerW*.5)
  let xShaft=s*(9.44+innerW+shaftW*.5)
  let frameZc=(zCoreEnd+zFace)*.5,frameD=abs(zFace-zCoreEnd)
  B(xOuter,frameZc,baseY,outerW,frameD,paraTop-baseY,cWallBright,stone)
  B(xInner,frameZc,baseY,innerW,frameD,paraTop-baseY,cWallBright,stone)

  // 顶部跨越玻璃竖井的白色门楣梁，围合成深邃矩形框
  let lintelBot=isFront?16.75:16.15
  B(xShaft,frameZc,lintelBot,shaftW,frameD,paraTop-lintelBot,cWallBright,stone)

  // 显眼的深青色玻璃竖井（深凹进白框内，层间暗梁与竖向铝挺错开进深防闪烁）
  let zGlass=zFace-dir*shaftRecess,zSpan=zGlass+dir*.16,zMul=zGlass+dir*.22
  B(xShaft,zSpan,baseY,shaftW-.04,.20,.16,cPlinth,cornice)
  for(let f=0;f<4;f++){
   let fy0=baseY+f*floorH+(f===0?.16:0)
   let fy1=f===3?lintelBot:(baseY+(f+1)*floorH-.42)
   let lit=isFront?(.62-.12*f+(s>0?.06:0)):(.22+.09*f)
   B(xShaft,zGlass,fy0,shaftW-.04,.22,fy1-fy0,cShaft,curtain,lit)
   if(f<3)B(xShaft,zSpan,fy1,shaftW-.04,.20,.42,cSpandrel,cornice)
  }
  for(let m of [-.34,0,.34]){
   B(xShaft+m*shaftW,zMul,baseY+.16,.12,.16,lintelBot-baseY-.16,cAlu)
  }

  // 端面与外侧墙水平石材分缝（三层腰线）
  for(let f=1;f<=3;f++){
   let sy=baseY+f*floorH-.06
   B(xOuter,zFace+dir*.03,sy,outerW-.08,.06,.10,cSeam)
   B(s*21.59,zc,sy,.06,len-.16,.10,cSeam)
  }
  // 前端塔楼外侧靠近山墙处的细长采光竖缝
  if(isFront){
   B(s*21.56,32.4,baseY+floorH,.12,1.25,floorH*3-.6,cShaft,curtain,.32)
   for(let f=1;f<=3;f++)B(s*21.60,32.4,baseY+f*floorH-.18,.14,1.35,.22,cWallBright,cornice)
  }

  // 平顶灰屋面与深灰女儿墙压顶（侧女儿墙止于前框背侧、压顶严丝合缝零重叠）
  B(cx,coreZc,deckY,11.3,coreLen-.5,.16,cDeck,roof)
  let sideZ0=zNear+dir*.54,sideWallLen=abs(zCoreEnd-sideZ0),sideWallZc=(sideZ0+zCoreEnd)*.5
  let copEnd=zFace-dir*.52,sideCopLen=abs(copEnd-sideZ0),sideCopZc=(sideZ0+copEnd)*.5
  for(let edge of duo){
   let ex=cx+edge*5.86
   B(ex,sideWallZc,deckY,.40,sideWallLen,paraTop-deckY,cWallBright,stone)
   B(ex,sideCopZc,paraTop,.48,sideCopLen,.20,cCoping,roof)
  }
  B(cx,zFace-dir*.26,paraTop,12.20,.52,.20,cCoping,roof)
  if(isFront){
   // 前端平屋顶低矮检修风口（低于女儿墙不破坏轮廓）
   B(cx,33.6,deckY+.16,2.6,2.1,.68,cWallShade,stone)
   B(cx,33.6,deckY+.84,2.74,2.24,.10,cCoping,roof)
  }
 }

 // 1. 东西两翼主体（四层长体块、坡屋顶白山墙、前后玻璃竖井塔楼）
 for(let s of duo){
  let cx=s*15.5
  // 主体基座、内退白墙体芯与挑出白檐口（z-31.5..+30.5）
  B(cx,-.5,0,12.12,62.0,baseY,cPlinth,stone)
  B(cx,-.5,baseY,11.12,62.0,eaveY-baseY,cWall,stone)
  B(cx,-.5,eaveY,12.52,62.0,.45,cWallBright,cornice)

  // 外侧全长四层立面（x±21.5，62米长，10跨韵律）
  drawWingSide(cx,s,-31.5,30.5,3,10,true)
  // 内侧中庭立面（z-23.0..+25.0，48米长，8跨，避开前后连廊交界）
  drawWingSide(cx,-s,-23.0,25.0,3,8,false)

  // 前后连廊与主翼交界处的内侧齐平实墙收口与四层高窗（消除缝隙）
  for(let [jz0,jz1] of [[25.0,30.5],[-31.5,-23.0]]){
   let jlen=jz1-jz0,jzc=(jz0+jz1)*.5
   B(s*9.69,jzc,baseY,.50,jlen,eaveY-baseY,cWall,stone)
   B(s*9.37,jzc,baseY+floorH*3+.58,.14,jlen-.9,2.74,cGlass,sash,.28)
   B(s*9.36,jzc,baseY+floorH*3+.46,.16,jlen-.6,.12,cWallBright,cornice)
  }

  // 深灰长坡屋顶与前后白色山墙
  drawPitchedRoof(cx,-31.5,30.5)
  // 前端突出深青色玻璃竖井塔楼与后端收口塔楼
  drawWingTower(s,true)
  drawWingTower(s,false)
 }

 // 2. 朝+z中央内凹三层连接门厅、一层浅色石梁门廊与灰顶小退台
 // 2.1 一层门厅平台与前侧四级宽台阶（最大延伸至 z41.4 < 42）
 B(0,36.7,0,18.88,4.6,baseY,cStepA,stone)
 for(let i=0;i<4;i++){
  let sh=baseY*(1-(i+1)/5),sz=39.0+(i+.5)*.60
  B(0,sz,0,14.6,.60,sh,i%2?cStepB:cStepA,stone)
 }
 for(let s of duo){
  B(s*7.55,40.2,0,.50,2.40,.74,cBeam,cornice)
  B(s*8.62,39.5,0,1.64,1.0,.18,cStepB,stone)
 }

 // 2.2 一层退凹玻璃门厅、浅色石梁门廊与灰顶小退台（y0.65..5.24）
 B(0,35.0,baseY,18.4,.24,3.60,cLobbyGlass,curtain,.74)
 B(0,35.16,3.25,18.4,.14,.14,cAlu)
 for(let i=-4;i<=4;i++)B(i*2.15,35.16,baseY,.12,.16,3.60,cAlu)
 B(0,36.30,4.24,17.44,2.60,.18,0x636a70,cornice)
 for(let lx of [-5.2,0,5.2])B(lx,36.60,4.18,.52,.36,.06,0xfff2cf,bulb,.86)

 // 前排浅色石梁、两根侧向联系石梁与四根石方柱（中部留宽8.2m开敞通行口）
 B(0,38.02,4.24,18.88,.84,.68,cBeam,stone)
 B(0,38.06,4.92,18.88,.96,.16,0xeeece3,cornice)
 for(let px of [-8.96,-4.1,4.1,8.96]){
  B(px,37.92,baseY,.78,.78,.34,cPlinth,stone)
  B(px,37.92,baseY+.34,.68,.68,3.25,cWallBright,stone)
 }
 for(let s of duo)B(s*9.08,35.60,4.24,.72,4.00,.68,cBeam,stone)
 B(0,35.60,4.42,17.44,4.00,.38,cDeck,roof)
 B(0,38.06,5.08,18.88,.26,.16,cCoping,roof)

 // 2.3 二至三层内凹中央连接体块与标志性白色竖片（z25.0..34.4, 顶高12.92）
 B(0,29.50,baseY,18.88,8.20,11.60,cWall,stone)
 // 朝+z二三层深青玻璃幕墙、浅石横梁与9片白色竖片
 B(0,33.76,5.02,18.6,.24,3.34,cShaft,curtain,.52)
 B(0,33.76,8.96,18.6,.24,3.12,cShaft,curtain,.36)
 B(0,33.98,8.36,18.88,.64,.60,cBeam,stone)
 B(0,34.08,8.90,18.88,.72,.10,cWallBright,cornice)
 B(0,34.00,12.08,18.88,.70,.68,cWallBright,stone)
 for(let i=-4;i<=4;i++){
  // 白色竖片自灰顶小退台竖向贯通至三层女儿墙，外凸形成深影
  B(i*2.10,34.14,4.80,.34,.72,7.96,cWallBright,stone)
 }

 // 朝中庭(-z)内立面：一层敞开玻璃门厅台阶、二三层玻璃与白竖片
 B(0,25.24,baseY,17.8,.24,3.70,cLobbyGlass,curtain,.62)
 B(0,24.60,4.35,18.88,1.20,.24,cBeam,cornice)
 B(0,24.40,0,12.0,1.20,.44,cStepA,stone)
 B(0,23.50,0,12.0,.70,.22,cStepB,stone)
 B(0,25.26,5.02,18.4,.24,3.34,cGlass,curtain,.40)
 B(0,25.26,8.96,18.4,.24,3.12,cGlass,curtain,.28)
 B(0,25.12,8.36,18.88,.54,.60,cWallShade,stone)
 B(0,25.10,12.08,18.88,.60,.68,cWallBright,stone)
 for(let i=-3;i<=3;i++)B(i*2.55,25.04,4.59,.30,.56,8.17,cWallBright,stone)

 // 三层中央连厅灰平屋面、女儿墙压顶与低矮采光天窗
 B(0,29.50,12.25,18.88,8.20,.18,cDeck,roof)
 B(0,34.08,12.76,18.88,.86,.16,cCoping,roof)
 B(0,25.08,12.76,18.88,.68,.16,cCoping,roof)
 B(0,29.50,12.43,6.4,2.8,.48,cWallShade,cornice)
 B(0,29.50,12.91,5.8,2.2,.14,cGlass,curtain,.18)

 // 3. 开敞中庭简洁石材铺地（无树木与其他杂项元素，清晰可见）
 B(0,1.0,0,18.88,48.0,.10,0xd9d8d0,stone)
 for(let s of duo)B(s*6.2,1.0,.10,1.8,46.4,.03,0xcbcac1,stone)
 for(let tz of [-11.0,1.0,13.0])B(0,tz,.10,17.2,1.4,.03,0xcbcac1,stone)

 // 4. 后部退凹三层连接廊桥（一层开敞柱廊可通达中庭，二三层白色竖片玻璃连廊）
 B(0,-26.75,0,18.88,7.6,.12,0xd4d3cb,stone)
 for(let px of [-7.4,-2.5,2.5,7.4]){
  for(let pz of [-23.6,-29.9]){
   B(px,pz,.12,.64,.64,4.12,cWallBright,stone)
  }
 }
 B(0,-26.75,4.24,18.88,7.5,.34,cWallShade,cornice)
 B(0,-26.75,4.58,18.88,6.6,6.98,cWall,stone)
 // 连廊前后（朝中庭与朝-z）窗带、横梁与白色竖片
 for(let faceSign of duo){
  let fz=-26.75+faceSign*3.45,bz=-26.75+faceSign*3.58,vz=-26.75+faceSign*3.66
  B(0,fz,5.12,18.4,.24,3.04,cGlass,curtain,faceSign>0?.34:.26)
  B(0,fz,8.76,18.4,.24,2.68,cGlass,curtain,faceSign>0?.24:.38)
  B(0,bz,4.58,18.88,.48,.54,cWallShade,stone)
  B(0,bz,8.16,18.88,.48,.60,cWallShade,stone)
  B(0,bz,11.44,18.88,.54,.62,cWallBright,stone)
  for(let i=-3;i<=3;i++)B(i*2.55,vz,4.58,.28,.54,7.48,cWallBright,stone)
 }
 // 后连廊平灰屋顶与压顶
 B(0,-26.75,11.56,18.88,6.6,.18,cDeck,roof)
 for(let faceSign of duo)B(0,-26.75+faceSign*3.62,12.06,18.88,.64,.16,cCoping,roof)
}
// 阳澄湖校区第一食堂：双不对称银灰/深灰坡顶、白色竖窗长墙、深灰竖向塔体、大台阶与空中连接廊
function yRestaurant(){
 const wallWhite=0xf2f1eb,wallShade=0xe4e3dc,trimWhite=0xfaf9f3
 const plinthCol=0xb6b3ac,stepA=0xd7d3ca,stepB=0xcac6bd,cheekCol=0xbfbbb2
 const towerDark=0x454b52,towerDeep=0x363c43,towerCap=0xdcdcd6
 const roofSilver=0xbec6ce,roofSilverAlt=0xb1bac3
 const roofSlate=0x76808a,roofSlateAlt=0x6b757f,roofDeck=0x868d94
 const glassDark=0x2c4452,glassCurtain=0x3c5f70,glassTeal=0x346572
 const aluLight=0xcfd5da,portalRed=0x9e3430,canopyBlue=0x7fa4ba,shadowVoid=0x232b32

 // 地面树障覆盖：主体 40x35 + 门前大台阶（最远至 +z20.2，绝不侵入东侧道路）
 cover(0,0,40.4,35.4)
 cover(-6.0,18.8,17.0,2.8)

 // 内部辅助：生成不对称台阶状双坡屋顶（含前后退凹白山墙与可积雪屋面出挑）
 function pitchedRoof(xL,xR,xPeak,zBack,zFront,yBase,rise,tiers,colA,colB,notchLeftZ){
  let dh=rise/tiers,dRoof=zFront-zBack,czRoof=(zBack+zFront)*.5
  let zCoreBack=zBack+.55,zCoreFront=zFront-.60,dCore=zCoreFront-zCoreBack,czCore=(zCoreBack+zCoreFront)*.5
  let spanL=xPeak-xL,spanR=xR-xPeak
  for(let i=0;i<tiers;i++){
   let t0=i/tiers,t1=(i+1)/tiers,y=yBase+i*dh
   let xl0=xL+spanL*t0,xl1=xL+spanL*t1
   let xr0=xR-spanR*t0,xr1=xR-spanR*t1
   let c=(i%2)?colB:colA
   // 退凹白色三角山墙内核（前后均缩进，避免与坡面穿插）
   let coreW=(xr1-xl1)-.12
   if(coreW>.2)B((xl1+xr1)*.5,czCore,y,coreW,dCore,dh+.02,wallWhite,stone)
   // 左侧坡面条（低层遇后左深灰角塔时自动避让）
   let zbL=(notchLeftZ!==null&&i<2)?notchLeftZ:zBack
   let dL=zFront-zbL,czL=(zbL+zFront)*.5
   let wL=(xl1-xl0)+.42
   B((xl0+xl1)*.5-.08,czL,y,wL,dL,dh+.10,c,roof)
   // 右侧坡面条
   let wR=(xr0-xr1)+.42
   B((xr0+xr1)*.5+.08,czRoof,y,wR,dRoof,dh+.10,c,roof)
  }
  // 屋脊压顶（可积雪）
  B(xPeak,czRoof,yBase+rise,.96,dRoof+.12,.26,tint(colA,1.08),roof)
  // 前后山墙底部阴影挑檐线脚（后左遇角塔时避让）
  B((xL+xR)*.5,zFront-.28,yBase-.14,xR-xL-.20,.58,.16,wallShade,cornice)
  let bxL=notchLeftZ!==null?-16.80:xL+.10
  B((bxL+xR)*.5,zBack+.28,yBase-.14,xR-bxL-.10,.58,.16,wallShade,cornice)
 }

 // 1A 左侧主厅体块 (x:-19.8..-1.8, z:-17.0..+14.0; 一层西侧内退形成真实骑廊与雨棚出挑)
 B(-10.45,-1.50,0,17.30,31.00,.46,plinthCol,stone)
 B(-10.45,-1.50,.46,17.30,31.00,3.64,wallShade,stone)
 B(-10.80,-1.50,4.10,18.00,31.00,8.25,wallWhite,stone)
 // 左侧前角实墙翼墩 (x:-19.8..-14.2, z:+14.0..+16.6)
 B(-17.00,15.30,0,5.60,2.60,.46,plinthCol,stone)
 B(-17.00,15.30,.46,5.60,2.60,11.89,wallWhite,stone)
 // 入口上方二层白色主檐梁体块与三层挑檐压梁 (x:-14.2..-1.8, z:+14.0..+16.6)
 B(-8.00,15.30,7.65,12.40,2.60,1.70,wallWhite,stone)
 B(-8.00,15.30,11.85,12.40,2.60,.50,wallWhite,cornice)

 // 1B 中右高坡顶主厅体块 (x:-1.8..+11.4, z:-17.0..+12.6，退后于前侧塔体与连廊)
 B(4.80,-2.20,0,13.20,29.60,.46,plinthCol,stone)
 B(4.80,-2.20,.46,13.20,29.60,11.79,wallWhite,stone)
 // 连廊下方一二层实墙背衬（衔接主入口大厅与中右主厅，上方留空突显架空连廊）
 B(.70,13.30,0,5.00,1.40,7.65,wallShade,stone)

 // 1C 右侧三层平顶翼楼 (x:+11.4..+19.8, z:-16.6..+13.8) 与衔接暗柱廊 (x:+7.6..+11.4, z:+12.6..+13.8)
 B(15.60,-1.40,0,8.40,30.40,.46,plinthCol,stone)
 B(15.60,-1.40,.46,8.40,30.40,11.89,wallWhite,stone)
 B(9.50,13.20,0,3.80,1.20,.46,plinthCol,stone)
 B(9.50,13.20,.46,3.80,1.20,11.89,wallWhite,stone)
 // 右侧前角微挑白体块 (x:+16.6..+19.9, z:+13.8..+14.6)
 B(18.25,14.20,0,3.30,.80,.46,plinthCol,stone)
 B(18.25,14.20,.46,3.30,.80,12.24,wallWhite,stone)
 // 右翼平屋面（可积雪）
 B(15.55,-1.40,12.35,8.10,29.80,.18,roofDeck,roof)

 // 2. 两个不对称并排银灰/深灰坡顶（总高约 17.0 米）
 // 左坡顶：亮银灰立边金属坡屋面（脊高 15.85，微偏左不对称，后左低檐避让深灰角塔）
 pitchedRoof(-20.00,-1.65,-11.20,-17.20,17.10,12.35,3.50,10,roofSilver,roofSilverAlt,-12.25)
 // 右坡顶：深蓝灰不对称高坡屋面（脊高 16.95，脊偏左，退后起势，总高含屋脊压顶 17.21）
 pitchedRoof(-1.65,11.80,3.40,-17.30,13.30,12.25,4.70,11,roofSlate,roofSlateAlt,null)
 // 双坡屋面天沟暗槽
 B(-1.65,-2.00,12.18,.72,30.00,.34,0x58616a,roof)

 // 3. 三处深灰竖向塔体（前右主塔体 + 后左角塔 + 后右角塔）
 // 3A 前侧标志性深灰竖向塔体 (x:+3.2..+7.6, z:+12.5..+17.3, 高 14.35)
 B(5.40,14.90,0,4.40,4.80,.46,towerDeep,stone)
 B(5.40,14.90,.46,4.40,4.80,13.44,towerDark,stone)
 B(5.40,14.90,13.90,4.52,4.92,.36,towerCap,cornice)
 B(5.40,14.90,14.26,4.56,4.96,.12,0xe8e7e0,roof)
 // 主塔正面立体边框、竖向幕墙与层间灰带
 B(3.52,17.39,.46,.68,.22,13.44,towerDeep,stone)
 B(7.28,17.39,.46,.68,.22,13.44,towerDeep,stone)
 B(5.40,17.39,13.48,4.44,.22,.42,towerDeep,cornice)
 B(5.40,17.28,3.85,2.20,.16,9.45,glassCurtain,curtain,.48)
 for(let ty of [4.25,7.75,11.15])B(5.40,17.39,ty,2.45,.22,.44,0x646b73,cornice)
 // 主塔底层侧入口门洞与踏步
 B(5.40,17.28,.18,2.10,.18,3.25,glassDark,curtain,.66)
 B(5.40,17.45,3.43,2.50,.44,.22,towerCap,cornice)
 B(5.40,17.56,0,2.50,.52,.18,stepB,stone)
 // 主塔右侧微凹竖向窗缝
 B(7.64,15.65,4.20,.14,1.25,8.80,glassDark,sash,.36)

 B(-18.40,-14.90,0,3.20,5.00,.46,towerDeep,stone)
 B(-18.40,-14.90,.46,3.20,5.00,12.09,towerDark,stone)
 B(-18.40,-14.90,12.55,3.30,5.10,.30,towerCap,cornice)
 B(-18.40,-14.90,12.85,3.34,5.14,.10,0xe6e6df,roof)
 // 后左角塔西面 (-x) 竖向玻璃条、层间横档与底层门
 B(-19.96,-14.90,3.70,.16,1.85,8.40,glassCurtain,curtain,.52)
 for(let ly of [4.15,7.75,11.15])B(-20.03,-14.90,ly,.18,2.10,.36,towerCap,cornice)
 B(-19.96,-14.90,.16,.18,2.05,3.15,glassDark,curtain,.72)
 B(-20.02,-14.90,3.32,.24,2.40,.20,canopyBlue,cornice)
 // 后左角塔背面 (-z) 竖向百叶窗
 B(-18.40,-17.38,4.20,1.45,.16,7.60,0x3c434a,screenWall)
 B(-18.40,-17.42,.46,1.65,.14,3.10,glassDark,sash,.30)

 // 3C 后右深灰角塔（呼应 f2_59.5 远端右侧暗灰转角，x:+16.4..+20.0, z:-17.0..-12.2）
 B(18.20,-14.60,0,3.60,4.80,.46,towerDeep,stone)
 B(18.20,-14.60,.46,3.60,4.80,12.14,towerDark,stone)
 B(18.20,-14.60,12.60,3.70,4.90,.32,towerCap,cornice)
 B(18.20,-14.60,12.92,3.74,4.94,.10,0xe6e6df,roof)
 B(19.98,-14.60,4.20,.14,1.95,7.90,glassCurtain,sash,.34)
 for(let ry of [7.75,11.15])B(20.02,-14.60,ry,.16,2.15,.34,towerCap,cornice)
 B(18.20,-16.98,4.20,1.60,.16,7.60,0x3c434a,screenWall)

 // 4. 正立面 (+z) 门前大台阶、高台门厅、红框玻璃入口与退台通廊
 // 入口高台地坪 (x:-14.2..+3.2, z:+14.0..+16.6, 高 2.10)
 B(-5.50,15.30,0,17.40,2.60,1.98,plinthCol,stone)
 B(-5.50,15.30,1.98,17.52,2.68,.12,stepA,stone)
 B(-5.50,16.58,1.96,17.56,.16,.16,trimWhite,cornice)
 for(let j=0;j<8;j++){
  let hStep=2.10*(1-j/8),zStep=16.60+(j+.5)*.45
  B(-6.00,zStep,0,15.20,j<7?.46:.45,hStep,j%2?stepB:stepA,stone)
 }
 // 台阶左右梯级护栏墙（三段阶梯收分，止于 z20.15）
 for(let sx of [-13.95,1.95]){
  for(let k=0;k<3;k++){
   let zc=16.60+(k+.5)*1.18,hc=2.68-k*.66
   B(sx,zc,0,.64,1.20,hc,cheekCol,stone)
   B(sx,zc,hc,.72,1.24,.12,trimWhite,cornice)
  }
 }
 // 台阶中央轻质双段金属扶手
 for(let k=0;k<3;k++){
  let zh=17.05+k*1.25,yh=2.05-k*.62
  B(-6.00,zh,yh,.10,.10,.88,aluLight)
  B(-6.00,zh+.52,yh+.76,.12,1.18,.08,aluLight)
 }

 // 退凹入口玻璃大厅 (z14.15, x:-14.2..+3.2, y:2.10..7.65)
 B(-5.50,14.08,2.10,17.20,.16,5.55,shadowVoid)
 B(-5.50,14.26,2.14,17.00,.24,5.48,glassDark,curtain,.74)
 B(-5.50,14.42,5.35,17.06,.18,.16,aluLight)
 for(let mx of [-13.4,-10.8,-1.2,1.0,2.8])B(mx,14.42,2.14,.14,.18,5.48,aluLight)
 // 门厅外挑主梁下方两根承重方柱与吊顶筒灯
 for(let cx of [-12.60,.95])B(cx,15.85,2.10,.58,.58,5.55,wallWhite,stone)
 B(-8.00,15.25,7.55,12.20,2.30,.12,0x3c434a,cornice)
 for(let lx of [-11.5,-7.8,-4.2,-.6])B(lx,15.45,7.49,.42,.42,.06,0xfff2d0,bulb,.92)

 // 中央标志性深红框玻璃主门（呼应 f2_54 与 f2_59.5 入口红门头）
 B(-6.00,14.55,5.32,6.40,.42,.92,portalRed,fired)
 for(let s of duo)B(-6.00+s*2.96,14.55,2.10,.48,.42,3.22,portalRed,fired)
 B(-6.00,14.48,2.14,5.44,.22,3.18,0x274252,curtain,.86)
 B(-6.00,14.62,4.55,5.48,.16,.14,aluLight)
 for(let dx of [-8.68,-6.90,-5.10,-3.32])B(dx,14.62,2.14,.12,.18,3.18,aluLight)

 // 左主厅正立面二层大白横梁饰面、左翼墩窗与三层深凹通窗
 B(-10.80,16.64,7.65,18.08,.18,1.72,trimWhite,cornice)
 B(-10.80,16.66,7.55,18.08,.22,.12,wallShade,cornice)
 // 左翼墩正面竖向细窗与底层辅助门
 B(-17.00,16.62,4.65,1.15,.18,6.30,glassDark,sash,.40)
 B(-17.00,16.66,7.65,1.35,.22,.32,wallWhite,cornice)
 B(-17.00,16.62,.46,1.85,.18,3.10,glassDark,curtain,.55)
 B(-17.00,16.72,3.56,2.20,.36,.18,trimWhite,cornice)
 // 三层退凹玻璃长窗廊（位于左坡顶山墙下方，x:-14.2..-1.8, y:9.35..11.85）
 B(-8.00,14.90,9.35,12.20,.16,2.50,shadowVoid)
 B(-8.00,15.35,9.40,12.10,.22,2.40,glassCurtain,curtain,.46)
 B(-8.00,15.95,9.35,12.30,1.25,.14,wallShade,cornice)
 B(-8.00,15.95,11.75,12.30,1.25,.12,0x454d55,cornice)
 for(let gx of [-11.6,-8.6,-5.6,-2.6])B(gx,15.55,9.38,.36,.42,2.46,wallWhite,stone)
 // 中右高坡顶山墙下三层退凹高窗（z12.62, x:-1.6..+3.1）
 B(.75,12.62,9.20,4.50,.18,2.65,glassCurtain,curtain,.38)
 for(let cx of [-.8,.75,2.3])B(cx,12.72,9.20,.18,.18,2.65,aluLight)
 B(.75,12.74,9.08,4.70,.24,.16,trimWhite,cornice)

 // 5. 空中连接廊（架空于左主厅 x-1.8 与前右深灰塔体 x+3.2 之间，z:+13.4..+16.1, y:7.65..11.65）
 B(.70,14.75,7.65,5.00,2.70,.52,trimWhite,cornice)
 B(.70,14.75,7.55,4.90,2.56,.10,0x464e56,cornice)
 B(.70,14.75,8.17,4.92,2.10,2.88,shadowVoid)
 B(.70,15.98,8.22,4.96,.20,2.78,glassTeal,curtain,.68)
 B(.70,13.52,8.22,4.96,.20,2.78,glassTeal,curtain,.52)
 B(.70,16.12,9.42,5.02,.16,.16,aluLight)
 B(.70,16.12,8.24,5.02,.18,.14,0x58626b)
 for(let bx of [-1.45,-.38,.70,1.78,2.85]){
  B(bx,16.12,8.17,.13,.18,2.88,aluLight)
  B(bx,13.42,8.17,.13,.16,2.88,aluLight)
 }
 B(.70,14.75,11.05,5.04,2.82,.48,trimWhite,cornice)
 B(.70,14.75,11.53,5.08,2.86,.12,0xe6e8ea,roof)

 // 6. 右侧三层翼楼正立面 (+z, x:+7.6..+19.9)：双层白色竖向遮阳肋列 + 三层横窗 + 右端格窗方盒
 // 塔体与右翼衔接竖向凹窗缝
 B(7.92,13.84,.55,.62,.20,11.20,glassDark,curtain,.42)
 B(7.92,13.92,7.75,.68,.24,.46,wallShade,cornice)
 // 一二层深凹暗窗与 9 道醒目白色竖肋（呼应 f2_54 塔体右侧密集竖条白肋）
 B(12.25,13.84,.60,8.10,.20,3.45,glassDark,sash,.54)
 B(12.25,13.84,4.45,8.10,.20,3.25,glassDark,sash,.46)
 B(12.25,13.98,4.05,8.30,.36,.42,wallShade,cornice)
 B(12.25,14.08,7.70,8.45,.56,.65,trimWhite,cornice)
 for(let i=0;i<9;i++){
  let fx=8.25+i*1.00
  B(fx,14.12,.46,.32,.56,7.26,trimWhite,stone)
 }
 // 三层横向暗色带窗与顶部白色女儿墙
 B(12.25,13.86,8.45,8.05,.20,2.55,glassCurtain,curtain,.42)
 for(let rx of [10.25,12.25,14.25])B(rx,13.98,8.45,.16,.18,2.55,aluLight)
 B(12.25,13.94,11.00,8.40,.28,1.35,wallWhite,stone)
 // 右端微挑白体块正面：3x3 整齐暗窗阵列（呼应 f2_54 最右端格窗立面）
 for(let row=0;row<3;row++){
  let wy=1.15+row*3.45
  for(let col=0;col<3;col++){
   let wx=17.15+col*1.10
   let v=.20+((row*3+col*5)%8)*.08
   B(wx,14.62,wy,.62,.16,1.85,glassDark,sash,v)
  }
 }
 B(18.25,14.65,7.80,3.34,.14,.14,wallShade,cornice)
 B(18.25,14.20,12.70,3.36,.88,.14,trimWhite,roof)

 for(let i=0;i<11;i++){
  let wz=-10.80+i*2.52
  let v2=.18+((i*5+2)%9)*.08,v3=.16+((i*7+4)%9)*.08
  // 三层与二层成排深色窄高竖窗
  B(-19.82,wz,8.45,.18,1.12,2.75,glassDark,sash,v3)
  B(-19.82,wz,4.55,.18,1.12,2.80,glassDark,sash,v2)
 }
 // 12 道竖向浅凸白色壁柱，强化长墙阴影韵律
 for(let i=0;i<12;i++){
  let pz=-12.06+i*2.52
  B(-19.86,pz,4.10,.20,.34,8.18,trimWhite,stone)
 }
 // 长墙二层腰线与顶檐压线（避让后左深灰角塔）
 B(-19.88,2.15,4.10,.26,28.90,.36,trimWhite,cornice)
 B(-19.88,2.15,12.06,.24,28.90,.30,trimWhite,cornice)
 // 一层内退骑廊玻璃立面、白色方柱与浅蓝灰挑出雨棚（整体保持在 x>-20.0 内）
 for(let i=0;i<3;i++){
  let gz=-7.20+i*8.60
  B(-19.16,gz,.52,.18,7.40,3.08,glassDark,curtain,.48+i*.12)
 }
 for(let i=0;i<7;i++){
  let cz=-11.20+i*4.15
  B(-19.58,cz,0,.44,.44,4.10,wallWhite,stone)
 }
 B(-19.56,9.40,3.62,.84,7.60,.24,canopyBlue,cornice)
 B(-19.56,9.40,3.86,.86,7.64,.08,0xdbe5ec,roof)
 B(-19.56,9.40,0,.80,6.40,.14,stepA,stone)

 // 8. 右侧立面 (+x, x+19.8, z:-12.0..+14.2)
 for(let i=0;i<3;i++){
  let ez=-8.40+i*8.20
  let v2=.22+i*.16,v3=.34+((i+1)%3)*.16
  B(19.82,ez,4.55,.18,6.20,2.70,glassCurtain,sash,v2)
  B(19.82,ez,8.45,.18,6.20,2.65,glassCurtain,curtain,v3)
 }
 for(let px of [-11.9,-4.3,3.9,11.9])B(19.86,px,.46,.22,.48,11.88,trimWhite,stone)
 for(let ey of [4.15,7.85])B(19.86,.60,ey,.24,26.20,.30,trimWhite,cornice)
 // 右侧底层窗与次入口雨棚
 B(19.82,-4.40,.75,.18,5.80,2.75,glassDark,sash,.44)
 B(19.82,6.40,.18,.18,2.80,3.15,glassDark,curtain,.58)
 B(19.90,6.40,3.38,.20,3.60,.26,towerCap,cornice)
 B(19.90,6.40,3.64,.22,3.64,.08,0xe6e6df,roof)

 // 9. 背面立面 (-z, z-17.0, x:-16.6..+16.4)：二三层餐饮窗带、后勤百叶与装卸雨棚
 // 左主厅背面窗带
 for(let rx of [-12.6,-5.8]){
  B(rx,-17.02,4.55,5.20,.18,2.65,glassCurtain,sash,.36)
  B(rx,-17.02,8.45,5.20,.18,2.65,glassCurtain,sash,.44)
 }
 for(let px of [-15.8,-9.2,-2.4])B(px,-17.06,.46,.46,.22,11.80,trimWhite,stone)
 B(-9.10,-17.06,7.80,14.00,.24,.28,trimWhite,cornice)
 // 中右高厅背面通长窗带
 B(4.80,-17.02,4.55,10.60,.18,2.65,glassCurtain,curtain,.32)
 B(4.80,-17.02,8.45,10.60,.18,2.65,glassCurtain,curtain,.40)
 for(let mx of [.8,4.8,8.8])B(mx,-17.08,4.45,.20,.20,6.75,aluLight)
 B(4.80,-17.06,7.80,11.80,.24,.28,trimWhite,cornice)
 // 右翼背面窗
 B(13.90,-16.62,4.55,3.40,.18,2.60,glassCurtain,sash,.30)
 B(13.90,-16.62,8.45,3.40,.18,2.60,glassCurtain,sash,.38)
 // 背面一层厨房后勤百叶、装卸门与微挑雨棚（保持在 z>-17.48 内）
 for(let lx of [-11.8,4.8])B(lx,-17.02,.85,4.20,.18,2.75,0x49525b,screenWall)
 B(13.80,-16.62,.85,3.60,.18,2.75,0x49525b,screenWall)
 B(-4.60,-17.02,.10,3.40,.20,3.25,0x3c454e,screenWall)
 B(-4.60,-17.20,3.40,4.60,.44,.26,towerCap,cornice)
 B(-4.60,-17.20,3.66,4.66,.48,.08,0xe6e6df,roof)
 at(0,-16.96,PI,()=>{
  acUnits(8.2,.20,1.1,2,3.6)
  acUnits(-1.2,.20,1.1,2,3.6)
 })

 // 10. 右翼平屋顶女儿墙压顶与机电设备（呼应 f2_59.5 屋面机房与天窗细节，避让后右角塔）
 B(15.60,13.60,12.35,8.40,.42,.52,wallWhite,cornice)
 B(15.60,13.60,12.87,8.48,.48,.10,trimWhite,roof)
 B(13.90,-16.40,12.35,5.00,.42,.52,wallWhite,cornice)
 B(13.90,-16.40,12.87,5.08,.48,.10,trimWhite,roof)
 B(19.60,.60,12.35,.42,25.60,.52,wallWhite,cornice)
 B(19.60,.60,12.87,.48,25.68,.10,trimWhite,roof)
 B(9.50,13.60,12.35,3.80,.42,.52,wallWhite,cornice)
 B(9.50,13.60,12.87,3.84,.48,.10,trimWhite,roof)
 // 屋面百叶机电围挡、采光天窗与排烟风道
 B(15.40,-6.20,12.53,4.80,6.20,1.15,0x9ca4ac,screenWall)
 B(15.40,-6.20,13.68,5.00,6.40,.12,0x828a92,roof)
 B(15.40,3.60,12.53,4.20,5.20,.88,0xb8bec4,cornice)
 B(15.40,3.60,13.41,4.34,5.34,.12,0x889098,roof)
 B(15.40,9.40,12.53,4.40,2.80,.54,0xa9b0b6,cornice)
 B(15.40,9.40,13.07,3.90,2.30,.14,glassCurtain,curtain,.32)
 for(let vz of [-1.8,.2])B(13.80,vz,12.53,1.25,1.25,.95,0x9098a0,cornice)
}
// 阳澄湖校区交通大楼南翼：深灰双坡顶四层白色外廊主楼、东侧三层联翼、水边低矮圆厅与交接露台台阶
function yTrafficWing(){
 const wallWhite=0xf4f3eb,wallShade=0xe6e4da,plinthCol=0x8d9297,frameGrey=0x52565d
 const trimLight=0xf8f7f1,deckDark=0x3b4047,roofDark=0x3d414a,eaveDark=0x2f343c
 const glassDeep=0x335364,glassWin=0x3c5b6c,aluTrim=0xcfd5d8,railDark=0x455059
 const pierStone=0x8f8e88,stepStone=0xd6d2c8

 cover(56,-155,45.8,17.0)
 cover(75,-139.2,13.8,15.6)
 cover(52,-143.6,25.0,19.4)
 cover(52,-143.6,19.4,25.0)
 cover(52,-143.6,19.8,19.8,PI/4)

 // 局部辅助：圆弧折段（奇偶微偏避免共面闪烁）
 const cx=52.0,cz=-143.6
 function arcBand(r,thick,y,h,n,t0,t1,c,kind=0,vFn=null,extra=1.03){
  let dt=(t1-t0)/n
  for(let i=0;i<n;i++){
   let t=t0+(i+.5)*dt
   let segW=2*(r+thick*.5)*Math.tan(abs(dt)*.5)*extra+.02
   let eps=(i%2)*.006
   let v=vFn?vFn(i):0
   B(cx+sin(t)*r,cz+cos(t)*r,y+eps,segW,thick,h-eps*2,c,kind,v,t)
  }
 }

 function chordDisc(r,y,h,n,zMin,c,kind=0){
  let zMax=cz+r-.12,step=(zMax-zMin)/n
  for(let i=0;i<n;i++){
   let zc=zMin+(i+.5)*step
   let edge=max(abs(zc-step*.5-cz),abs(zc+step*.5-cz))
   let hw=sqrt(max(.04,r*r-edge*edge))
   let eps=(i%2)*.005
   B(cx,zc,y+eps,hw*2,step+.02,h-eps*2,c,kind)
  }
 }

 // 局部辅助：栏杆段（底坎 + 竖向金属栏栅 + 白色扶手压顶）
 function railRun(x,z,y,len,ang=0,h=1.16){
  at(x,z,ang,()=>{
   B(0,0,y,len,.24,.22,trimLight,cornice)
   B(0,0,y+.22,len-.06,.12,h-.36,railDark,screenWall)
   B(0,0,y+h-.14,len+.08,.28,.14,trimLight,cornice)
  })
 }

 // 1. 主楼：四层深灰坡顶白色外廊楼
 // 占地 x33.4..78.6 (宽45.2), z-163.2..-146.8 (深16.4), 檐口高16.20, 屋脊高21.60
 B(56,-155,0,45.6,16.8,.60,plinthCol,cornice)
 // 内退主楼核（南面退入1.8m形成真实外廊阴影深度，北面退入0.8m）
 B(56,-155.5,.60,44.0,13.8,15.60,wallWhite,stone)
 // 左右全进深山墙（西侧临水、东侧收口）
 B(33.9,-155,.60,1.0,16.4,15.60,wallWhite,stone)
 B(78.1,-155,.60,1.0,16.4,15.60,wallWhite,stone)

 // 南立面大开间外廊结构（7跨：x34.0..78.0，第5跨 x65.43..71.71 为通高玻璃楼梯间）
 const mX0=34.0,bayW=44.0/7
 const flY=[.60,4.60,8.45,12.30]
 const slabY=[4.45,8.30,12.15,15.82]

 // 南立面外挑水平层间楼板（分左右两段避开楼梯间竖框，真实出挑1.9m）
 for(let sy of slabY){
  B(49.72,-147.65,sy,31.44,1.95,.36,trimLight,cornice)
  B(74.86,-147.65,sy,6.30,1.95,.36,trimLight,cornice)
 }
 // 顶层深挑檐底面暗影装饰带
 B(49.72,-147.35,16.08,31.44,1.35,.16,wallShade,cornice)
 B(74.86,-147.35,16.08,6.30,1.35,.16,wallShade,cornice)

 // 南立面独立外廊柱列（8根柱立于 z-147.0，与退后墙面间形成通透廊架）
 for(let i=0;i<=7;i++){
  let px=mX0+i*bayW
  B(px,-147.0,.60,.58,.66,15.60,wallWhite,stone)
 }

 // 底层西段外廊踏步与低台
 B(42.8,-147.55,.54,18.2,1.65,.14,stepStone,stone)
 B(74.86,-147.55,.54,6.4,1.65,.14,stepStone,stone)
 B(49.72,-147.05,.60,31.2,.24,.18,wallShade,cornice)

 // 南立面6个教室/外廊开间（i0..4 与 i6；中间 i2,3 紧邻圆厅露台，做通透廊架）
 for(let i of [0,1,2,3,4,6]){
  let bx=mX0+(i+.5)*bayW
  let isLoggia=(i===2||i===3)
  // 开间居中细竖柱（加强大开间比例感与阴影）
  B(bx,-147.15,.60,.24,.34,15.55,wallShade,stone)
  for(let f=0;f<4;f++){
   let fy=flY[f],fh=f===0?3.50:3.20
   let lit=((i*5+f*3+2)%9)/9
   // 退后窗面：通透廊架底层/二层用大面积幕墙玻璃，其余用铝棂窗
   let useCurtain=isLoggia&&f<2
   B(bx,-148.52,fy+(useCurtain?.08:.36),bayW-.78,.24,useCurtain?fh+.18:fh-.32,useCurtain?glassDeep:glassWin,useCurtain?curtain:sash,lit)
   // 二至四层外廊栏板/护栏（中段二层为通透栏栅，i1,4 二层向露台敞开，其余为白色实栏板+压线）
   if(f>0){
    if(isLoggia&&f===1){
     B(bx,-146.92,fy+.22,bayW-.66,.12,.82,railDark,screenWall)
     B(bx,-146.92,fy+1.04,bayW-.58,.24,.12,trimLight,cornice)
    }else if(!(f===1&&(i===1||i===4))){
     B(bx,-146.94,fy+.16,bayW-.62,.24,.96,wallWhite,cornice)
     B(bx,-146.92,fy+1.12,bayW-.58,.28,.10,frameGrey)
    }
   }
   // 非中段开间二至四层侧面隐蔽空调外机位（呼应实拍外立面细节）
   if(f>0&&!isLoggia){
    B(bx+bayW*.36,-147.82,fy+.30,1.02,.52,.78,0xeeece2,condenser)
   }
  }
 }

 // 标志性通高玻璃楼梯间连接体（x65.43..71.71，呼应实拍深灰框竖向玻璃转折）
 const stX=mX0+5.5*bayW
 B(stX-2.92,-147.15,.60,.52,1.95,15.65,frameGrey,stone)
 B(stX+2.92,-147.15,.60,.52,1.95,15.65,frameGrey,stone)
 B(stX,-147.15,15.88,6.36,2.05,.40,frameGrey,cornice)
 B(stX,-147.42,3.85,5.36,.28,12.02,glassDeep,curtain,.68)
 for(let sy of [4.45,8.30,12.15])B(stX,-147.25,sy,5.42,.42,.34,trimLight,cornice)
 // 楼梯间底层通透玻璃门厅与挑板雨棚
 B(stX,-147.55,.60,4.80,.26,3.25,glassDeep,curtain,.82)
 B(stX,-146.90,3.82,5.60,1.25,.24,frameGrey,cornice)

 // 北立面（朝向北侧道路与北翼，保持齐整四层教学楼开间与次入口）
 for(let sy of slabY)B(56,-162.62,sy,44.4,.52,.34,trimLight,cornice)
 for(let i=0;i<=7;i++)B(mX0+i*bayW,-162.58,.60,.52,.44,15.60,wallWhite,stone)
 // 北侧楼梯间竖向深灰框与通高玻璃
 B(stX,-162.72,.60,5.60,.62,15.62,frameGrey,stone)
 B(stX,-163.06,1.20,3.20,.16,14.20,glassDeep,curtain,.58)
 B(stX,-162.80,15.92,5.88,.76,.32,trimLight,cornice)
 for(let i of [0,1,2,3,4,6]){
  let bx=mX0+(i+.5)*bayW
  for(let f=0;f<4;f++){
   if(f===0&&i===2)continue
   let fy=flY[f],lit=((i*7+f*4+1)%11)/11
   B(bx,-162.46,fy+.55,bayW-1.15,.22,2.42,glassWin,sash,lit)
  }
 }
 // 北侧主入口玻璃门与薄挑雨棚（不超出 z-163.5）
 B(49.72,-162.50,.60,4.20,.26,3.30,glassDeep,curtain,.76)
 B(49.72,-162.95,3.92,5.20,1.02,.24,trimLight,cornice)
 B(49.72,-162.92,0,4.80,1.08,.56,stepStone,stone)

 for(let sy of [4.45,8.30,12.15])B(33.36,-155,sy,.24,16.5,.28,trimLight,cornice)
 for(let s of duo)B(33.38,-155+s*7.78,.60,.28,.82,15.60,wallShade,stone)
 for(let f=0;f<4;f++){
  let fy=flY[f]
  for(let s of duo){
   B(33.36,-155+s*3.45,fy+.75,.20,3.60,2.25,glassWin,sash,((f*3+(s>0?2:5))%7)/7)
  }
 }
 B(33.36,-155,.60,.22,2.20,2.90,frameGrey,screenWall)
 // 西山墙阁楼深色百叶气窗
 B(33.42,-155,17.45,.26,3.20,1.35,frameGrey,screenWall)

 // 东端山墙露明段（x78.6，z-163.2..-146.8）
 for(let sy of [4.45,8.30,12.15])B(78.64,-155,sy,.24,16.5,.28,trimLight,cornice)
 for(let f=0;f<4;f++)B(78.64,-155.8,flY[f]+.75,.20,5.20,2.25,glassWin,sash,((f*4+3)%9)/9)

 // 主楼深灰双坡人字屋顶（y16.20..21.60，白色人字山墙 + 出挑深灰檐口，可积雪）
 B(56,-155,16.20,45.8,16.9,.28,trimLight,cornice)
 for(let s of duo)B(56,-155+s*8.30,16.44,45.9,.38,.18,eaveDark,roof)
 const mRoofN=7,mRoofY0=16.46,mRoofH=4.80,mDz=mRoofH/mRoofN
 for(let i=0;i<mRoofN;i++){
  let t=(i+.35)/mRoofN,dep=16.8*(1-t*.92),yi=mRoofY0+i*mDz
  // 白色山墙芯体（两端露明白色人字山墙）
  B(56,-155,yi,45.1,dep-.40,mDz+.02,wallWhite,stone)
  // 南北两侧深灰筒瓦坡面（向东西微挑形成黑瓦白墙封檐线）
  for(let s of duo){
   B(56,-155+s*(dep*.5-.46),yi,45.9,1.42,mDz+.18,tint(roofDark,1+i*.016),pantile,0)
  }
 }
 // 主楼屋脊压顶（最高点 y21.26+0.3421.60m，可积雪）
 B(56,-155,21.26,45.95,1.22,.34,tint(roofDark,1.18),roof)
 for(let vx of [44.5,67.5])B(vx,-155,19.15,1.40,1.20,1.15,wallShade,cornice)

 // 2. 东侧三层联翼（替换原东侧3层副楼）
 // 占地 x68.4..81.6 (宽13.2), z-146.8..-131.6 (深15.2), 檐口12.30, 屋脊16.05
 B(75,-139.2,0,13.6,15.6,.60,plinthCol,cornice)
 B(75,-139.2,.60,13.0,15.0,11.70,wallWhite,stone)
 // 东翼与主楼北侧衔接暗缝收口
 B(75,-146.8,.60,13.2,.36,11.70,wallShade,stone)
 // 环绕三层的水平白色楼板出挑腰线（呼应主楼层高基准 4.45 / 8.30 / 12.15）
 for(let sy of [4.45,8.30,12.15])B(75,-139.2,sy,13.6,15.5,.34,trimLight,cornice)

 // 东翼西立面（x68.4，面向圆厅东侧庭院，水平带窗+竖肋+侧门雨棚）
 for(let i=0;i<=3;i++)B(68.40,-146.0+i*4.52,.60,.44,.48,11.70,wallWhite,stone)
 for(let f=0;f<3;f++){
  for(let j=0;j<3;j++){
   if(f===0&&j===0)continue
   let wz=-143.74+j*4.52
   B(68.46,wz,flY[f]+.52,.22,3.68,2.55,glassWin,sash,((f*5+j*2+1)%8)/8)
  }
 }
 B(68.44,-143.74,.60,.26,2.80,3.20,glassDeep,curtain,.72)
 B(68.10,-143.74,3.88,.95,3.50,.24,frameGrey,cornice)

 // 东翼东立面（x81.6）
 for(let i=0;i<=3;i++)B(81.60,-146.0+i*4.52,.60,.44,.48,11.70,wallWhite,stone)
 for(let f=0;f<3;f++){
  for(let j=0;j<3;j++){
   B(81.54,-143.74+j*4.52,flY[f]+.52,.22,3.68,2.55,glassWin,sash,((f*3+j*4+2)%9)/9)
  }
 }

 // 东翼南山墙立面（z-131.6，朝向滨水：左侧深灰竖向楼梯间条带 + 横向带窗 + 入口踏步）
 B(70.15,-131.52,.60,2.85,.62,11.72,frameGrey,stone)
 B(70.15,-131.20,1.25,1.55,.16,10.30,glassDeep,curtain,.52)
 B(70.15,-131.48,12.18,3.10,.76,.28,trimLight,cornice)
 for(let f=1;f<3;f++){
  let fy=flY[f]
  B(76.35,-131.62,fy+.56,7.60,.24,2.45,glassWin,sash,((f*4+5)%7)/7)
  B(76.35,-131.42,fy+.42,8.10,.46,.16,trimLight,cornice)
  B(76.35,-131.46,fy+3.05,8.10,.36,.16,wallShade,cornice)
 }
 B(76.35,-131.60,.60,7.20,.24,3.25,glassDeep,curtain,.78)
 B(76.35,-131.10,3.92,5.00,1.10,.24,frameGrey,cornice)
 B(76.35,-130.90,0,5.20,1.60,.52,stepStone,stone)

 // 东翼南北向深灰双坡顶（y12.30..16.05，南向白色三角山墙与主楼垂直交错）
 B(75,-139.2,12.30,13.8,15.6,.24,trimLight,cornice)
 for(let s of duo)B(75+s*6.78,-139.2,12.50,.36,15.7,.16,eaveDark,roof)
 const eRoofN=5,eRoofY0=12.54,eRoofH=3.20,eDz=eRoofH/eRoofN
 for(let i=0;i<eRoofN;i++){
  let t=(i+.35)/eRoofN,wid=13.6*(1-t*.90),yi=eRoofY0+i*eDz
  B(75,-139.2,yi,wid-.36,15.0,eDz+.02,wallWhite,stone)
  for(let s of duo){
   B(75+s*(wid*.5-.46),-139.2,yi,1.38,15.7,eDz+.16,tint(roofDark,1+i*.02),pantile,1)
  }
 }
 B(75,-139.2,15.74,1.10,15.75,.31,tint(roofDark,1.18),roof)
 B(75,-131.62,13.45,2.40,.24,1.05,frameGrey,screenWall)

 // 3. 水边低矮圆厅（最高 < 7.82m）
 // 圆心 (52, -143.6)，外缘半径 14.35 -> x37.65..66.35, z-146.0..-129.25（不越界）
 const arcN=12,tMin=-1.75,tMax=1.75

 // 底层临水退台两级弧形石阶基座 + 实心底盘
 arcBand(14.12,.56,0,.28,arcN,tMin,tMax,stepStone,stone,null,1.03)
 arcBand(13.62,.76,0,.56,arcN,tMin,tMax,0xe0ddd4,stone,null,1.03)
 chordDisc(13.45,0,.56,6,-146.0,0xe0ddd4,stone)

 // 一层退凹圆筒：内衬暗核 + 底层窗台线 + 弧形蓝灰反射玻璃幕墙 + 暖灰实墙段 + 竖铝梃
 chordDisc(12.60,.56,3.80,6,-146.0,0x2a353e)
 arcBand(13.20,.38,.56,.34,arcN,tMin,tMax,0xbab7ae,cornice,null,1.03)
 // 弧形主体：中偏西南 2 跨为实拍暖灰弧形实墙体，其余 10 跨为蓝灰反射玻璃幕墙
 const dt=(tMax-tMin)/arcN
 for(let i=0;i<arcN;i++){
  let t=tMin+(i+.5)*dt,segW=2*13.15*Math.tan(dt*.5)*1.01+.02,eps=(i%2)*.005
  let isSolid=(i===4||i===5)
  B(cx+sin(t)*13.12,cz+cos(t)*13.12,.90+eps,segW,isSolid?.52:.34,3.44-eps*2,isSolid?pierStone:glassDeep,isSolid?stone:curtain,isSolid?0:(.35+((i*3)%5)*.13),t)
 }
 // 13根竖向浅铝幕墙立梃
 for(let i=0;i<=arcN;i++){
  let t=tMin+i*dt
  B(cx+sin(t)*13.24,cz+cos(t)*13.24,.56,.18,.38,3.78,aluTrim,0,0,t)
 }
 // 暖灰弧墙底部凹口入口门框与低挑楣线
 B(cx+sin(-.32)*13.38,cz+cos(-.32)*13.38,.56,2.10,.26,2.75,glassDeep,curtain,.65,-.32)
 B(cx+sin(-.32)*13.45,cz+cos(-.32)*13.45,3.30,2.50,.40,.18,trimLight,cornice,0,-.32)
 // 圆厅北侧衔接一层实体与东西侧透光连廊（z-148.4..-146.0，与主楼无缝收口）
 B(52.0,-147.2,.56,21.6,2.40,3.88,0x2d3841)
 B(41.15,-147.2,.56,.24,2.05,3.72,glassDeep,curtain,.52)
 B(62.85,-147.2,.56,.24,2.05,3.72,glassDeep,curtain,.48)

 // 一层顶外挑白色圆弧挑檐 + 可积雪顶边 + 退台外沿矮护栏（y4.32..5.26）
 arcBand(13.52,1.52,4.32,.44,arcN,tMin,tMax,trimLight,cornice,null,1.03)
 arcBand(13.62,1.38,4.74,.08,arcN,tMin,tMax,0xfbfaf5,roof,null,1.03)
 arcBand(14.12,.22,4.80,.46,arcN,tMin,tMax,trimLight,cornice,null,1.03)

 // 上层退台圆筒：内收至 r12.45，反射高窗 + 三圈水平白色栅格 + 白色女儿墙 + 深灰平屋面
 arcBand(12.38,.34,4.76,1.54,arcN,tMin,tMax,glassDeep,curtain,i=>.28+((i*4+1)%5)*.14,1.02)
 // 三圈标志性水平白色弧形栅格（与内退高窗间留出真实暗影槽）
 for(let ly of [5.04,5.46,5.88]){
  arcBand(12.88,.24,ly,.13,arcN,tMin,tMax,trimLight,cornice,null,1.03)
 }
 // 水平栅格竖向细支撑肋（每两跨一根，共7根）
 for(let i=0;i<=arcN;i+=2){
  let t=tMin+i*dt
  B(cx+sin(t)*12.82,cz+cos(t)*12.82,4.78,.14,.32,1.48,aluTrim,0,0,t)
 }
 // 上层弧形白色女儿墙外沿与可积雪压顶（高 7.10m）
 arcBand(12.82,.56,6.26,.70,arcN,tMin,tMax,trimLight,cornice,null,1.03)
 arcBand(12.84,.62,6.96,.14,arcN,tMin,tMax,0xfaf9f4,roof,null,1.03)
 chordDisc(12.66,6.22,.20,7,-146.0,deckDark,roof)

 B(50.3,-141.2,6.42,6.8,.22,.14,frameGrey)
 B(48.8,-144.6,6.42,5.0,.22,.14,frameGrey)
 for(let i=0;i<4;i++)B(47.3+i*2.0,-141.2,6.52,1.18,.74,.90,0xf2f0e6,condenser)
 for(let i=0;i<3;i++)B(46.8+i*2.0,-144.6,6.52,1.18,.74,.90,0xf2f0e6,condenser)

 // 4. 圆厅与主楼交接露台围栏与退台台阶
 // 上层交接桥面露台（连接主楼通透廊架与圆厅屋面平台，顶面 y6.42，护栏顶 y7.78 < 7.82m）
 B(52.0,-147.18,6.16,11.6,2.46,.26,trimLight,cornice)
 B(52.0,-147.18,6.42,11.2,2.28,.10,deckDark,roof)
 for(let s of duo)B(52.0+s*5.4,-146.3,4.45,.42,.42,1.72,wallWhite,stone)

 // 交接露台与圆厅北缘白色围栏（护栏高度 y6.52..7.78，不超 7.82m）
 railRun(46.35,-147.25,6.52,2.55,H,1.26)
 railRun(57.65,-147.25,6.52,2.55,H,1.26)
 railRun(42.95,-146.02,6.52,6.60,0,1.26)
 railRun(61.05,-146.02,6.52,6.60,0,1.26)
 // 围栏转角与分段白色立柱（8根）
 for(let [rx,rz] of [[46.35,-148.42],[46.35,-146.02],[57.65,-148.42],[57.65,-146.02],[39.75,-146.02],[43.05,-146.02],[61.05,-146.02],[64.25,-146.02]]){
  B(rx,rz,6.52,.26,.26,1.26,trimLight,cornice)
 }

 // 西北侧二层至圆厅露台退台台阶（5级石梯由 y4.60 升至 y6.42，配阶梯栏板）
 for(let i=0;i<5;i++){
  let sx=41.55+i*.92,sh=.36*(i+1)
  B(sx,-146.90,4.60,.94,1.65,sh,i%2?stepStone:0xe2dfd6,stone)
 }
 B(43.65,-146.02,4.60,4.80,.24,1.92,trimLight,cornice)
 B(43.65,-147.76,4.60,4.80,.22,1.92,wallShade,cornice)

 // 东侧交接二层退台观景露台与围栏（y4.60..5.76，衔接主楼二层廊架与楼梯间）
 B(61.2,-146.90,4.42,6.8,1.85,.22,trimLight,cornice)
 railRun(61.2,-146.04,4.64,6.70,0,1.12)
 for(let px of [57.9,61.2,64.4])B(px,-146.04,4.64,.24,.24,1.12,trimLight,cornice)

 // 西北滨水侧底层退台台阶（x34.2..37.4, z-146.8..-142.8，6级步阶+阶梯矮墙，不越河岸）
 B(35.8,-146.40,0,3.20,1.10,1.20,0xe0ddd4,stone)
 B(35.8,-142.65,0,3.20,.50,.18,stepStone,stone)
 for(let i=0;i<6;i++){
  let sz=-145.60+i*.52,sh=1.20-i*.18
  B(35.8,sz,0,2.72,.54,sh,i%2?stepStone:0xe0ddd4,stone)
 }
 for(let s of duo){
  B(35.8+s*1.52,-145.45,0,.32,2.40,1.42,trimLight,cornice)
  B(35.8+s*1.52,-143.65,0,.32,1.60,.82,trimLight,cornice)
 }

 // 东侧庭院入口退台台阶（圆厅与东翼间留出步行通道，3级宽踏步衔接楼梯间入口）
 for(let i=0;i<3;i++){
  B(66.5,-145.6+i*.68,0,3.10,.70,.60-i*.18,i%2?stepStone:0xe2dfd6,stone)
 }
 for(let s of duo)B(66.5+s*1.66,-145.0,0,.24,2.20,.78,trimLight,cornice)
}
function yArch(){
 // 阳澄湖校区济学路正门：三段退台白色后墙、背侧平屋面、两侧小窗、细金色校名与蓝灰三角钢桁架格栅雨棚
 const wallMain=0xf3f2ec,wallShade=0xe6e5de,wallTop=0xfaf9f4
 const plinthCol=0x8c9296,trimDark=0x4a5760,soffitCol=0xd6d8d4
 const roofHi=0xc9cece,roofMid=0xb8bfc2,roofLow=0x6b7275
 const steelMain=0x567486,steelLight=0x6f8d9f,steelDark=0x3c5463,steelCap=0x7f9dad
 const glassBlue=0x3a5a6e,glassGuard=0x2f4b5c,frameDark=0x374852
 const goldText=0xaa7027

 // 两侧分开 cover 排除树木，中间主通道 x-8.3..+8.3 完全留空保障通行
 for(let s of duo){
  cover(s*16.55,-.55,16.2,5.0)
  cover(s*12.0,5.5,6.8,5.8)
 }

 // 一、中央最高一级白色后墙与门廊上部 (x-11.8..+11.8, z-2.95..+1.80, 顶高17.47)
 for(let s of duo){
  // 主通道两侧承重白墙墩 (内缘 |x|>8.42，严守净空)
  B(s*10.15,-.575,0,3.42,4.88,.85,plinthCol,cornice)
  B(s*10.15,-.575,.85,3.30,4.75,6.50,wallMain,stone)
  B(s*8.48,-.575,7.05,.14,4.84,.30,wallTop,cornice)
  // 通道内侧壁灯细部
  B(s*8.47,-.575,4.10,.10,.34,.52,frameDark)
  B(s*8.44,-.575,4.18,.06,.22,.32,0xffeec2,bulb,.72)
  // 正面端角竖向阴角立挺
  B(s*11.62,1.83,.85,.36,.12,15.95,wallShade,stone)
 }
 // 主通道上方过梁底板与高墙体 (y>7.35 避让7m净空)
 B(0,-.575,7.35,17.0,4.75,.30,soffitCol,cornice)
 B(0,-.575,7.65,23.6,4.75,8.65,wallMain,stone)
 B(0,1.82,11.90,23.1,.06,.10,wallShade)
 B(0,-2.97,11.90,23.1,.06,.10,wallShade)
 // 顶层背侧平屋面与四周女儿墙、暗色线脚及白色水平压顶
 B(0,-.575,16.30,22.7,3.95,.20,roofHi,roof)
 B(0,1.60,16.30,23.6,.40,.63,wallMain,stone)
 B(0,-2.75,16.30,23.6,.40,.63,wallMain,stone)
 for(let s of duo)B(s*11.60,-.575,16.30,.40,3.95,.63,wallMain,stone)
 B(0,1.76,16.93,23.76,.24,.18,trimDark)
 B(0,-2.91,16.93,23.76,.24,.18,trimDark)
 for(let s of duo)B(s*11.76,-.575,16.93,.24,4.43,.18,trimDark)
 B(0,1.64,17.11,24.06,.68,.36,wallTop,roof)
 B(0,-2.73,17.11,24.06,.66,.36,wallTop,roof)
 for(let s of duo)B(s*11.64,-.55,17.11,.68,3.70,.36,wallTop,roof)
 // 正背两面上部左右两侧蓝灰小方窗
 for(let s of duo){
  B(s*9.85,1.82,13.15,1.44,.14,1.44,frameDark)
  B(s*9.85,1.84,13.25,1.24,.10,1.24,glassBlue,sash,.45)
  B(s*9.85,1.88,13.25,.09,.06,1.24,frameDark)
  B(s*9.85,1.88,13.83,1.24,.06,.09,frameDark)
  B(s*9.85,1.86,13.06,1.56,.20,.10,wallTop,cornice)
  B(s*9.85,-2.97,13.25,1.24,.12,1.24,glassBlue,sash,.35)
  B(s*9.85,-2.99,13.12,1.48,.16,.12,wallTop,cornice)
 }
 // 正面墙顶部居中一行细金色简体校名
 lettering(0,1.86,16.04,'苏州大学',7.3,1.3,goldText,false,false,true)

 // 二、中级退台白墙翼部 (|x|11.8..17.6, z-2.75..+1.35, 顶高11.42)
 for(let s of duo){
  B(s*14.70,-.70,0,5.88,4.22,.85,plinthCol,cornice)
  B(s*14.70,-.70,.85,5.80,4.10,9.75,wallMain,stone)
  // 侧通道后方门卫室落地窗与边框
  B(s*13.15,1.38,.85,2.50,.18,3.75,glassGuard,curtain,.65)
  B(s*13.15,1.42,4.60,2.70,.24,.18,frameDark,cornice)
  B(s*13.15,1.42,.80,2.70,.24,.14,plinthCol,cornice)
  // 中级墙面上部暗槽与背面采光窗
  B(s*15.20,1.38,9.15,2.75,.14,.38,trimDark)
  B(s*14.70,-2.78,1.75,2.60,.14,2.15,glassBlue,sash,.45)
  B(s*14.70,-2.80,1.62,2.80,.18,.13,wallTop,cornice)
  // 中级背侧平屋面、女儿墙、暗线与白色压顶
  B(s*14.55,-.70,10.60,5.30,3.40,.18,roofMid,roof)
  B(s*14.70,1.18,10.60,5.80,.34,.42,wallMain,stone)
  B(s*14.70,-2.58,10.60,5.80,.34,.42,wallMain,stone)
  B(s*17.43,-.70,10.60,.34,3.42,.42,wallMain,stone)
  B(s*14.70,1.30,11.02,5.88,.20,.12,trimDark)
  B(s*14.70,-2.70,11.02,5.88,.20,.12,trimDark)
  B(s*17.55,-.70,11.02,.20,3.80,.12,trimDark)
  B(s*14.75,1.22,11.14,5.92,.56,.28,wallTop,roof)
  B(s*14.75,-2.62,11.14,5.92,.56,.28,wallTop,roof)
  B(s*17.46,-.70,11.14,.56,3.28,.28,wallTop,roof)
 }

 // 三、外侧低翼白墙 (|x|17.6..24.5, z-2.55..+0.90, 顶高6.32)
 for(let s of duo){
  B(s*21.05,-.825,0,7.00,3.58,.85,plinthCol,cornice)
  B(s*21.05,-.825,.85,6.90,3.45,4.75,wallMain,stone)
  B(s*21.05,.92,.85,.08,.06,4.75,wallShade)
  B(s*23.55,.92,4.55,.46,.08,.46,frameDark)
  B(s*21.05,-2.58,2.05,2.10,.14,1.65,glassBlue,sash,.28)
  // 低翼深灰背侧平屋面、女儿墙与白色压顶
  B(s*20.90,-.825,5.60,6.45,2.80,.16,roofLow,roof)
  B(s*21.05,.74,5.60,6.90,.32,.36,wallMain,stone)
  B(s*21.05,-2.39,5.60,6.90,.32,.36,wallMain,stone)
  B(s*24.34,-.825,5.60,.32,2.81,.36,wallMain,stone)
  B(s*21.05,.86,5.96,6.98,.18,.10,trimDark)
  B(s*21.05,-2.51,5.96,6.98,.18,.10,trimDark)
  B(s*24.46,-.825,5.96,.18,3.19,.10,trimDark)
  B(s*21.11,.78,6.06,7.02,.52,.26,wallTop,roof)
  B(s*21.11,-2.43,6.06,7.02,.52,.26,wallTop,roof)
  B(s*24.37,-.825,6.06,.52,2.69,.26,wallTop,roof)
 }

 // 四、雨棚前后排四对立柱与两侧人行通道框架 (所有柱内缘 |x|>8.62)
 for(let s of duo){
  for(let cx of [9.30,14.60]){
   for(let fz of [3.50,7.75]){
    B(s*cx,fz,0,1.36,1.36,.55,plinthCol,cornice)
    B(s*cx,fz,.55,1.14,1.14,3.00,wallMain,stone)
    B(s*cx,fz,3.55,1.24,1.24,.23,steelDark,cornice)
    B(s*cx,fz,3.78,.62,.62,3.57,steelMain)
   }
   // 前后立柱间纵向联系梁
   B(s*cx,5.625,5.45,.36,3.70,.35,steelDark)
   B(s*cx,5.625,7.45,.42,3.72,.42,steelMain)
  }
  // 侧人行通道门头横梁与上格条
  for(let fz of [3.50,7.75])B(s*11.95,fz,5.45,4.70,.42,.38,steelDark,cornice)
  B(s*11.95,7.75,6.48,4.70,.24,.22,steelLight)
 }

 // North-side security window and folded entrance barriers.
 at(-11.95,6.15,0,()=>{
  B(0,0,0,3.62,3.34,1.06,0xc9c4b4,stone)
  B(0,0,1.06,3.44,3.19,2.16,glassGuard,curtain,.45)
  for(let a of duo)for(let b of duo)B(a*1.7,b*1.59,1.06,.18,.17,2.23,frameDark)
  B(0,.43,3.26,4.47,4.42,.4,0xa03b34,6)
  B(0,2.47,2.91,4.39,.55,.43,0x822d23,6)
 })
 for(let s of duo){
  B(s*7.24,7.73,0,.64,.77,1.64,0x565863,6)
  B(s*7.24,7.73,1.33,.71,.83,.21,0xf4c253,6)
  for(let i=0;i<4;i++)B(s*(7.67+i*.27),7.73,.08,.16,.49,1.38,0xdedcce,6)
 }

 // 五、前方蓝灰色三角钢桁架雨棚与透空格栅顶 (z+3.08..+8.20，与后墙留明显间隙)
 const nStep=11,uDx=17.60/nStep,lDx=17.40/nStep,slope=.305
 for(let fz of [3.50,7.75]){
  // 水平主横梁 (底高7.35，净空充裕)
  B(0,fz,7.45,29.8,.52,.42,steelMain,cornice)
  B(0,fz,7.35,29.8,.60,.10,steelDark)
  // 桁架顶节点与下弦尖顶节点
  B(0,fz,12.38,1.40,.54,.48,steelCap,roof)
  B(0,fz,11.36,1.24,.44,.42,steelDark)
  // 透空三角内部竖向腹杆 (中柱顶杆、内腹杆、主柱延长杆)
  B(0,fz,7.87,.32,.34,4.51,steelDark)
  for(let s of duo){
   B(s*4.40,fz,7.87,.28,.32,3.05,steelDark)
   B(s*9.30,fz,7.87,.32,.34,1.59,steelDark)
   // 双弦杆之间短竖腹杆
   for(let [wx,wy,wh] of [[2.20,10.85,.58],[6.80,9.90,.56],[12.00,7.95,.56],[15.00,7.00,.54]]){
    B(s*wx,fz,wy,.22,.30,wh,steelDark)
   }
   // 台阶状上弦梁与下弦梁
   for(let i=0;i<nStep;i++){
    let eps=(i%2)*.006
    let ux=.60+(i+.5)*uDx,uy=12.38-(i+1)*uDx*slope
    B(s*ux,fz,uy,uDx+.14,.52+eps,.50,steelLight,roof)
    let lx=.55+(i+.5)*lDx,ly=11.36-(i+1)*lDx*slope
    B(s*lx,fz,ly,lDx+.14,.42+eps,.495,steelMain)
   }
   // 挑檐端头封板
   B(s*18.08,fz,6.06,.34,.54,1.44,steelDark,cornice)
  }
 }

 // 透空格栅顶：中央台阶纵檩脊 + 前后向等距钢格栅肋
 B(0,5.625,12.44,1.26,.34,.40,steelDark,roof)
 B(0,5.625,12.74,.36,5.14,.24,steelCap,roof)
 for(let s of duo){
  for(let i=0;i<nStep;i++){
   let eps=(i%2)*.006
   let ux=.60+(i+.5)*uDx,uy=12.38-(i+1)*uDx*slope
   B(s*ux,5.625,uy,uDx+.14,.32+eps,.50,steelDark,roof)
   B(s*ux,5.625,uy+.28,.24,5.10,.24,steelLight,roof)
  }
 }

 // 前后桁架横梁拉杆 + 后排桁架与白墙间隙联系钢撑
 for(let tx of [-4.40,0,4.40])B(tx,5.625,7.45,.30,3.72,.38,steelDark)
 B(0,2.52,12.42,.30,1.48,.32,steelDark)
 for(let s of duo){
  B(s*4.60,2.52,11.02,.26,1.48,.28,steelDark)
  B(s*9.30,2.52,9.56,.28,1.48,.30,steelDark)
  B(s*9.30,2.52,7.50,.32,1.48,.32,steelDark)
  B(s*13.40,2.30,7.50,.28,1.92,.30,steelDark)
 }
}
// 阳澄湖校区工程训练中心：两座南北向长跨工业实训厂房，局部+z朝西
function yTrainingHalls(){
 const roofBlueA=0x6f8598,roofBlueB=0x5d7488,roofTrim=0x8aa0b2
 const cladA=0x8ea2b1,cladB=0x7c91a2,plinthCol=0x586068
 const steelDark=0x3d4954,doorPanel=0x6d7883,doorRib=0x55606b
 const bumperYel=0xefb81c,bumperBlk=0x2c3136,winBlue=0x456b82,winDeep=0x315064
 const fasciaWhite=0xf6f6f0,gutterCol=0x4d5965

 function drawHall(isEast){
  const W=46,D=20,wallCol=isEast?0xebedf0:0xf2f1ea
  const roofCol=isEast?roofBlueB:roofBlueA,cladCol=isEast?cladB:cladA
  const eaveY=10.45,roofBase=10.85,roofRise=2.60

  // 地面树障覆盖：厂房主体与西侧装卸雨棚前坪（不阻塞通行）
  cover(0,0,W+.6,D+.6)
  cover(0,11.15,42,2.3,0,.28)
  if(isEast)cover(-15.5,-11.0,7.2,2.2,0,.35)

  // 宽大凹入式推车门 + 黄色防撞角 + 短雨棚
  function trolleyDoor(cx,openW,doorH,hasGantry){
   // 深凹门洞顶梁与重型钢框
   B(cx,9.45,doorH,openW+.36,1.22,5.60-doorH,steelDark,cornice)
   for(let s of duo)B(cx+s*(openW*.5-.14),9.42,0,.28,1.16,doorH,steelDark)
   // 内退实心分段推拉/卷帘门扇与采光观察条
   B(cx,8.95,.06,openW-.24,.24,doorH-.06,doorPanel,stone)
   B(cx,9.09,1.15,openW-.36,.08,.12,doorRib)
   B(cx,9.09,2.15,openW-.36,.08,.12,doorRib)
   B(cx,9.09,3.10,openW-.56,.10,.62,winDeep,sash,.42)
   if(hasGantry)B(cx,9.62,doorH-.26,openW-.40,.56,.22,0x2f3a44,cornice)
   // 两侧黄色防撞角与前置防撞立柱
   for(let s of duo){
    let bx=cx+s*(openW*.5+.24)
    B(bx,10.02,.18,.42,.42,1.28,bumperYel,cornice)
    B(bx,10.04,0,.46,.46,.18,bumperBlk)
    B(bx,10.05,.68,.46,.46,.24,bumperBlk)
    B(cx+s*(openW*.5+.54),10.82,0,.26,.26,1.06,bumperYel,cornice)
   }
   // 悬挑短雨棚（双坡钢板 + 边梁 + 悬吊拉杆 + 棚底照明）
   B(cx,10.65,doorH+.60,openW+1.56,1.35,.22,roofCol,roof)
   B(cx,11.62,doorH+.42,openW+1.56,1.12,.20,steelDark,roof)
   B(cx,12.20,doorH+.34,openW+1.66,.16,.28,steelDark,cornice)
   for(let s of duo){
    let rx=cx+s*(openW*.5+.36)
    B(rx,10.92,doorH+.22,.16,1.88,.24,steelDark)
    B(rx,10.82,doorH+.78,.14,1.62,.14,steelDark)
   }
   B(cx,11.02,doorH+.32,1.16,.26,.08,0xfff0c8,bulb,.85)
  }

  // 1. 厂房主体内核（前下部退进1.2米以形成真实凹入门洞）
  B(0,-.60,0,W+.18,18.80,.74,plinthCol,stone)
  B(0,-.60,.74,W,18.80,4.86,wallCol,stone)
  B(0,0,5.60,W,D,3.88,wallCol,stone)
  B(0,0,9.48,W+.16,D+.16,.97,cladCol,cornice)
  B(0,0,eaveY,W+.72,D+.72,.40,fasciaWhite,cornice)

  // 2. 西向主立面一层实体墙段与低窗（按5.6m柱网留出门洞）
  const segs=isEast
   ?[[-23.0,-16.1],[-11.9,-2.8],[2.8,11.6],[16.4,23.0]]
   :[[-23.0,-16.4],[-11.6,-5.2],[5.2,11.6],[16.4,23.0]]
  segs.forEach(([a,b],idx)=>{
   let sw=b-a,cx=(a+b)*.5,ww=sw-1.5
   B(cx,9.40,0,sw,1.20,.74,plinthCol,stone)
   B(cx,9.40,.74,sw,1.20,4.86,wallCol,stone)
   if(ww>1.6){
    let isLouv=isEast&&idx===0
    B(cx,9.98,1.72,ww,.20,2.35,isLouv?0x4c5864:winBlue,isLouv?screenWall:sash,.28+idx*.14)
    B(cx,10.10,1.58,ww+.32,.32,.16,fasciaWhite,cornice)
    B(cx,10.10,4.08,ww+.32,.32,.16,cladCol,cornice)
   }
  })

  // 3. 东西两馆差异化门厅与推车门布置
  if(!isEast){
   // 西馆（机加/综合实训）：南北对称两座宽大推车门 + 中央玻璃接待展厅
   trolleyDoor(-14.0,4.8,4.15,false)
   trolleyDoor(14.0,4.8,4.15,false)
   // 中央挑出深灰门套与通透双层玻璃入口
   for(let s of duo)B(s*5.05,9.95,0,.44,1.35,5.60,steelDark,stone)
   B(0,9.95,5.20,10.54,1.35,.44,steelDark,cornice)
   B(0,9.12,.14,9.60,.26,5.02,winDeep,curtain,.72)
   B(0,9.28,3.45,9.66,.18,.14,0xcbd2d6)
   for(let mx of [-3.2,0,3.2])B(mx,9.28,.14,.14,.20,5.02,0xcbd2d6)
   // 入口雨棚与克制铭牌
   B(0,10.80,4.18,9.80,1.50,.22,roofCol,roof)
   B(0,11.78,4.04,9.80,.96,.18,steelDark,roof)
   B(0,12.25,3.96,9.92,.14,.26,steelDark,cornice)
   for(let s of duo){
    B(s*3.6,10.90,4.36,.14,1.62,.14,steelDark)
    B(s*2.2,11.10,3.94,.92,.24,.08,0xfff2cc,bulb,.88)
   }
   B(0,10.55,0,9.20,1.30,.14,0xc8c4bc,stone)
   B(0,10.72,4.44,5.40,.22,.76,steelDark,cornice)
   lettering(0,10.86,4.83,'工程训练中心',4.65,.54,0xf5f6f0,false,true,false)
  }else{
   // 东馆（重型焊装/锻造）：中央加宽龙门推车门 + 南侧推车门 + 北侧工具间检修入口
   trolleyDoor(0,5.6,4.55,true)
   trolleyDoor(14.0,4.8,4.15,false)
   // 北侧工具间与百叶检修门
   B(-14.0,9.12,.10,3.80,.24,3.15,winDeep,sash,.52)
   B(-14.0,9.18,3.35,3.96,.24,1.35,0x495561,screenWall)
   for(let s of duo)B(-14.0+s*2.02,9.42,0,.24,1.16,4.80,steelDark)
   B(-14.0,10.78,3.82,4.80,1.56,.22,roofCol,roof)
   B(-14.0,11.62,3.68,4.84,.48,.22,steelDark,cornice)
   for(let s of duo){
    B(-14.0+s*1.95,10.62,3.52,.14,1.30,.20,steelDark)
    B(-14.0+s*2.24,10.30,0,.22,.62,1.02,bumperYel,cornice)
   }
   B(-14.0,10.40,0,4.20,1.00,.14,0xc4c1ba,stone)
   // 东馆特色外置配电百叶箱与钢系梁
   B(-19.2,10.22,.74,1.85,.44,2.20,0x64707c,screenWall)
   B(-19.2,10.22,2.94,1.98,.52,.14,steelDark,roof)
   B(-17.8,10.14,.74,.18,.26,5.00,steelDark)
   for(let s of duo)B(0,s*10.14,5.48,W+.24,.28,.24,steelDark,cornice)
  }

  // 4. 长跨结构柱网、连续高窗与东侧背立面
  for(let i=0;i<=8;i++){
   let px=-22.4+i*5.6
   let isCenter=i===4
   B(px,10.10,isCenter?5.60:.74,.52,.36,isCenter?3.88:8.74,fasciaWhite,stone)
   B(px,-10.10,.74,.52,.36,8.74,fasciaWhite,stone)
  }
  // 前后连续工业高窗带（4段确定性夜灯）
  for(let s of duo){
   for(let i=0;i<4;i++){
    let wx=-16.8+i*11.2,v=((i*3+(isEast?2:1))%5)*.16+.20
    B(wx,s*9.98,6.65,10.65,.20,2.42,winBlue,sash,v)
   }
   B(0,s*10.10,6.46,W-.40,.34,.20,fasciaWhite,cornice)
   B(0,s*10.10,9.08,W-.40,.34,.22,cladCol,cornice)
   // 檐口金属天沟与落水管（紧贴实墙柱边，绝不遮挡门洞）
   B(0,s*10.46,eaveY-.04,W+.80,.26,.24,gutterCol,cornice)
   for(let dx of [-21.9,-5.9,5.9,21.9])B(dx,s*10.22,.74,.16,.18,9.65,gutterCol)
  }
  // 东向背立面一层工业条窗与安全出口
  for(let i=0;i<4;i++){
   let wx=-16.8+i*11.2,isVent=isEast&&i===0
   B(wx,-9.98,1.85,8.20,.20,2.30,isVent?0x4b5662:winBlue,isVent?screenWall:sash,.22+(i%3)*.22)
   B(wx,-10.10,1.68,8.50,.30,.18,fasciaWhite,cornice)
  }
  B(isEast?11.2:-11.2,-9.96,.08,2.40,.22,2.95,0x47525d,screenWall)
  B(isEast?11.2:-11.2,-10.62,3.12,3.40,1.32,.22,steelDark,roof)

  // 5. 白/灰蓝金属板低坡双坡屋顶（6级平滑像素坡度，y 10.85..13.45）
  const rLayers=6,dy=roofRise/rLayers
  for(let i=0;i<rLayers;i++){
   let t=i/rLayers,sd=(D+1.16)*(1-t*.82)
   B(0,0,roofBase+i*dy,W+1.16,sd,dy+.02,tint(roofCol,.94+t*.12),roof)
   if(i<rLayers-1){
    for(let s of duo)B(s*22.92,0,roofBase+i*dy,.36,sd-1.35,dy+.02,wallCol,stone)
   }
  }
  // 屋面纵向压型钢板压条与屋脊盖板
  B(0,0,roofBase+roofRise-.04,W+1.26,1.10,.20,roofTrim,roof)
  for(let s of duo){
   B(0,s*4.20,roofBase+1.52,W+1.18,.20,.14,roofTrim,roof)
   B(0,s*7.80,roofBase+.66,W+1.18,.20,.14,roofTrim,roof)
  }

  // 6. 南北山墙立面（立柱、高窗、山墙通风百叶与白色坡檐压顶）
  for(let s of duo){
   at(s*23.0,0,s*H,()=>{
    for(let px of [-5.6,0,5.6])B(px,.10,.74,.52,.34,8.74,fasciaWhite,stone)
    B(0,.02,6.65,15.60,.20,2.42,winBlue,sash,.36)
    B(0,.12,6.46,16.20,.32,.18,fasciaWhite,cornice)
    B(0,.12,9.08,16.20,.32,.20,cladCol,cornice)
    B(0,.06,11.15,5.60,.22,1.25,0x495460,screenWall)
    // 山墙下层检修门与小雨棚
    B(s*3.4,.04,.08,2.60,.22,3.05,0x4d5863,screenWall)
    B(s*3.4,.52,3.18,3.50,1.02,.20,steelDark,roof)
    B(-s*2.8,.02,1.85,4.60,.20,2.20,winBlue,sash,.30)
    // 阶梯状白色山墙压顶线脚
    for(let k=0;k<3;k++){
     let gy=roofBase+.18+k*.78,gd=9.4-k*2.7
     for(let side of duo)B(side*gd,.52,gy,2.95,.26,.24,fasciaWhite,roof)
    }
    if(isEast)B(0,.06,1.20,2.20,.26,5.20,0x506578,cornice)
   })
  }
  if(isEast){
   B(-15.5,-10.95,0,6.40,1.90,3.85,0x67737f,stone)
   B(-15.5,-11.92,.55,4.60,.14,2.45,0x3f4a56,screenWall)
   B(-15.5,-10.95,3.85,6.66,2.14,.20,steelDark,roof)
   B(-13.4,-10.85,4.05,.62,.62,2.40,0x7f8b96,cornice)
   B(-17.4,-10.85,4.05,.62,.62,1.90,0x7f8b96,cornice)
  }

  // 7. 顶部采光带与排风设施（总高 < 14.47m）
  if(!isEast){
   // 西馆：通长脊顶高侧采光天窗带
   B(0,0,13.38,35.20,4.20,.30,fasciaWhite,cornice)
   B(0,0,13.68,34.50,3.76,.54,winBlue,curtain,.38)
   for(let i=0;i<7;i++)B(-16.2+i*5.4,0,13.66,.16,4.06,.58,fasciaWhite)
   B(0,0,14.22,36.20,4.85,.24,roofTrim,roof)
   for(let s of duo){
    B(s*20.2,0,13.36,2.20,2.10,.78,0x6d7883,screenWall)
    B(s*20.2,0,14.14,2.50,2.40,.22,steelDark,roof)
   }
  }else{
   // 东馆：三段错落采光天窗亭 + 屋顶轴流排风箱与联络风管
   for(let cx of [-14.2,0,14.2]){
    B(cx,0,13.38,9.20,4.50,.30,fasciaWhite,cornice)
    B(cx,0,13.68,8.70,4.04,.54,winBlue,curtain,.44)
    for(let mx of [-3.0,0,3.0])B(cx+mx,0,13.66,.16,4.34,.58,fasciaWhite)
    B(cx,0,14.22,9.80,5.08,.24,roofTrim,roof)
   }
   for(let s of duo){
    B(s*7.1,0,13.36,2.40,2.50,.84,0x576370,screenWall)
    B(s*7.1,0,14.20,2.70,2.80,.24,steelDark,roof)
   }
   B(0,-2.85,13.02,16.40,.72,.64,0x8c97a2,cornice)
   B(0,2.85,13.02,16.40,.72,.64,0x8c97a2,cornice)
  }
 }

 at(224,-162,-H,()=>drawHall(0))
 at(254,-162,-H,()=>drawHall(1))
}

// 阳澄湖校区机器人与微系统研究中心：白墙黛瓦双实验楼、山墙柱网蓝玻璃与架空连廊
function yRobotCourts(){
 const wallPure=0xf5f4ee,wallShade=0xe4e5e0,plinthCol=0x6b727a
 const charcoal=0x373f48,slateMid=0x525b66,tileRoof=0x31363e,tileRidge=0x494f59
 const blueGlass=0x3b6d8e,blueDeep=0x2a5470,aluLight=0xd0d7dd

 function drawWing(isEast){
  const W=38,D=19,F=isEast?4.15:4.05,baseY=.72
  const eaveY=baseY+F*4,roofBase=eaveY+.44,roofRise=3.78
  // 西楼局部-z朝向中庭，东楼局部+z朝向中庭
  const courtSide=isEast?1:-1

  // 地面树障覆盖：主楼占地与西侧主入口踏步区
  cover(0,0,W+.6,D+.6)
  if(!isEast)cover(0,10.75,14.0,2.5,0,.32)
  else cover(4.4,10.35,7.4,1.9,0,.28)

  // 1. 建筑内核（中庭侧底层退进形成遮荫柱廊，上层满宽形成真实出挑）
  B(0,-courtSide*.65,0,W+.22,D-1.0,.72,plinthCol,stone)
  B(0,courtSide*8.70,0,W+.18,1.80,.26,0x9fa3a6,stone)
  B(0,-courtSide*.55,baseY,W-.40,17.10,F,wallShade,stone)
  B(0,0,baseY+F,W-.40,18.20,F*3,wallShade,stone)
  // 各层出挑白石腰线与顶层大檐口
  for(let j=1;j<=3;j++){
   let ly=baseY+j*F-.20
   B(0,0,ly,W+.18,D+.16,.34,wallPure,cornice)
  }
  B(0,0,eaveY-.12,W+.90,D+1.04,.56,wallPure,cornice)

  // 2. 南北山墙柱网 + 深灰实底 + 竖向蓝玻璃（参考实拍192山墙构图）
  for(let s of duo){
   at(s*19.0,0,s*H,()=>{
    // 深灰山墙底板与突出白柱网框架
    B(0,-.06,baseY,14.20,.24,eaveY-baseY,charcoal,stone)
    for(let sx of [-8.55,8.55])B(sx,.16,baseY,1.92,.66,eaveY-baseY,wallPure,stone)
    for(let cx of [-4.2,0,4.2])B(cx,.20,baseY,.62,.64,eaveY-baseY,wallPure,stone)
    for(let j=1;j<=3;j++)B(0,.16,baseY+j*F-.18,17.80,.56,.34,wallPure,cornice)
    // 山墙内嵌双条高蓝玻璃幕墙与外侧退凹窗廊
    for(let gx of [-2.1,2.1])B(gx,.10,baseY+.45,3.25,.22,eaveY-baseY-.90,blueGlass,curtain,gx>0?.56:.38)
    for(let bx of [-6.35,6.35]){
     B(bx,.06,baseY+.55,2.55,.20,eaveY-baseY-1.05,blueDeep,sash,.34)
     // 二三层退凹小阳台挑板与栏杆
     for(let j of [1,2]){
      let by=baseY+j*F
      B(bx,.32,by-.06,2.85,.66,.20,wallPure,cornice)
      B(bx,.56,by+.14,2.85,.12,.92,aluLight,screenWall)
     }
    }
    // 阶梯状白墙山尖、顶部三角蓝玻采光窗与白色坡檐线脚
    const gSteps=5,gdy=roofRise/gSteps
    for(let k=0;k<gSteps;k++){
     let gw=(D-.6)*(1-(k+.28)/gSteps)
     B(0,-.02,roofBase+k*gdy,gw,.34,gdy+.03,wallPure,stone)
    }
    B(0,.12,roofBase+.42,4.80,.20,1.65,blueGlass,curtain,.32)
    B(0,.22,roofBase+.40,.22,.22,1.72,wallPure)
    for(let k=0;k<3;k++){
     let ty=roofBase+.25+k*1.12,tx=8.2-k*2.55
     for(let side of duo)B(side*tx,.38,ty,2.95,.36,.28,wallPure,roof)
    }
   })
  }

  // 3. 东西长立面：深凹白柱网 + 连续蓝玻璃幕墙 + 水平铝遮阳板
  for(let s of duo){
   let isCourt=s===courtSide
   for(let i=0;i<=8;i++){
    let px=-17.6+i*4.4
    // 避让西楼中轴三层门厅及两栋中庭侧深灰交通核
    if(!isEast&&s>0&&i===4){
     B(px,s*9.36,baseY+F*3,.64,.70,F,wallPure,stone)
     continue
    }
    if(isCourt&&((!isEast&&i===5)||(isEast&&i===1)))continue
    B(px,s*9.36,isCourt?.26:baseY,.64,.70,eaveY-(isCourt?.26:baseY),wallPure,stone)
   }
   // 四层蓝玻璃幕墙（3段确定性夜灯亮度）
   for(let j=0;j<4;j++){
    let wy=baseY+j*F+.36,wh=F-.78
    let gz=isCourt&&j===0?s*8.14:s*9.22
    for(let seg=0;seg<3;seg++){
     let sx=(seg-1)*11.6,sw=seg===1?11.2:11.0
     if(!isEast&&s>0&&j<3&&seg===1)continue
     let v=((j*3+seg*2+(isEast?1:0))%6)*.12+.18
     B(sx,gz,wy,sw,.24,wh,j===0&&isCourt?blueDeep:blueGlass,curtain,v)
    }
   }
   // 二层与四层水平亮铝遮阳鳍片（突出科研实验楼立面识别度）
   for(let j of [1,3])B(0,s*9.52,baseY+j*F+F-.44,35.60,.42,.14,aluLight,cornice)
   // 中庭侧一层退凹柱廊暖色筒灯（避开深灰交通核实体段）
   if(isCourt){
    let bulbXs=isEast?[-4.4,4.4,13.2]:[-13.2,-4.4,13.2]
    for(let lx of bulbXs)B(lx,s*8.85,baseY+F-.24,.56,.34,.08,0xfff2cc,bulb,.84)
   }
  }

  // 4. 左右两栋实验楼差异化造型（门厅、深灰楼梯塔与屋顶科研构筑）
  if(!isEast){
   // 西楼（面向校园主路）：三层高挑玻璃研发展示门厅 + 深灰悬挑雨棚
   for(let s of duo)B(s*4.45,9.75,0,.74,1.56,baseY+F*3+.15,wallPure,stone)
   B(0,9.75,baseY+F*3-.15,9.64,1.62,.52,wallPure,cornice)
   B(0,8.76,.36,8.40,.28,F*3-.55,blueDeep,curtain,.76)
   for(let fx of [-2.4,0,2.4])B(fx,9.64,.36,.16,.24,F*3-.55,aluLight)
   // 自动感应双开玻璃门与低调深灰横额（无夸张题字）
   B(0,9.02,.36,4.20,.24,3.15,0x213d50,curtain,.86)
   for(let dx of [-2.12,2.12])B(dx,9.14,.36,.14,.22,3.18,aluLight)
   B(0,9.34,3.55,8.46,.32,.46,charcoal,cornice)
   B(0,10.58,4.36,10.40,1.76,.22,charcoal,roof)
   B(0,11.68,4.24,10.40,.64,.20,slateMid,roof)
   B(0,11.96,4.16,10.52,.14,.28,charcoal,cornice)
   for(let s of duo){
    B(s*3.9,10.72,4.54,.14,1.72,.14,aluLight)
    B(s*2.3,10.90,4.14,.92,.26,.08,0xfff2cf,bulb,.90)
   }
   B(0,10.35,0,9.60,1.40,.36,0xc8c5bd,stone)
   B(0,11.35,0,9.80,.88,.18,0xd4d0c7,stone)
   // 西楼中庭侧偏置深灰交通核（外凸至 -9.85，冲出黛瓦屋顶至22.2m）
   B(4.4,-7.15,0,4.40,5.40,21.85,charcoal,stone)
   B(4.4,-7.15,21.85,4.76,5.76,.35,slateMid,roof)
   B(4.4,-9.90,1.20,1.65,.18,19.40,blueGlass,curtain,.72)
   for(let j=1;j<=4;j++)B(4.4,-9.96,baseY+j*F-.15,2.30,.22,.28,wallPure,cornice)
   B(4.4,-9.88,20.75,2.60,.18,.82,0x272e36,screenWall)
   // 四层朝向南连廊露台的观景挑台
   B(11.0,-9.85,baseY+F*3-.08,4.60,1.10,.26,wallPure,cornice)
   B(11.0,-10.32,baseY+F*3+.18,4.60,.14,1.02,blueGlass,pane,.28)
   B(11.0,-10.32,baseY+F*3+1.20,4.66,.18,.10,aluLight)
  }else{
   // 东楼（微系统精密实验楼）：中庭侧科研入口 + 西北角深灰竖塔(22.75m) + 屋顶洁净间
   B(4.4,8.92,.26,5.20,.26,3.65,blueDeep,curtain,.70)
   B(4.4,9.12,3.68,5.40,.26,.28,charcoal,cornice)
   B(4.4,10.22,4.08,6.60,1.88,.24,charcoal,roof)
   B(4.4,11.12,3.98,6.68,.16,.24,aluLight,cornice)
   B(4.4,10.20,3.96,1.10,.26,.08,0xfff2cc,bulb,.86)
   for(let s of duo)B(4.4+s*2.65,10.22,4.30,.14,1.60,.12,aluLight)
   B(4.4,9.85,0,5.60,1.20,.26,0xc9c6be,stone)
   B(4.4,10.65,0,5.80,.66,.13,0xd5d2c9,stone)
   // 西北中庭转角深灰仪器/电梯塔（对齐柱网 -13.2，外凸至 +9.85，总高22.75m）
   B(-13.2,7.15,0,4.40,5.40,22.40,charcoal,stone)
   B(-13.2,7.15,22.40,4.78,5.78,.35,slateMid,roof)
   B(-13.2,9.90,1.20,1.85,.18,19.80,blueGlass,curtain,.68)
   B(-15.44,7.15,18.20,.18,2.20,3.40,blueGlass,curtain,.52)
   for(let j=1;j<=4;j++)B(-13.2,9.96,baseY+j*F-.15,2.50,.22,.28,wallPure,cornice)
   // 屋顶洁净风室与精密测试百叶方舱（错落轮廓，顶高22.58m）
   B(3.2,-1.20,17.50,13.20,7.80,4.20,0x454f59,screenWall)
   B(3.2,-1.20,21.70,13.60,8.20,.36,wallPure,cornice)
   B(3.2,-1.20,22.06,12.80,7.40,.14,slateMid,roof)
   for(let rx of [-1.8,3.2,8.2])B(rx,-1.20,22.20,2.20,2.40,.38,0x73818f,roof)
   B(0,-9.56,.74,8.40,.22,3.10,0x434d57,screenWall)
   B(0,-9.62,3.86,8.80,.32,.18,wallPure,cornice)
   at(0,-9.5,PI,()=>{
    acUnits(-11.2,.36,1.35,3,F)
    acUnits(11.2,.36,1.35,3,F)
   })
  }

  // 5. 苏式黛瓦双坡屋顶（6级深灰坡面，带中庭侧玻璃采光天窗）
  const rSteps=6,rdy=roofRise/rSteps
  for(let i=0;i<rSteps;i++){
   let t=i/rSteps,sd=(D+1.40)*(1-t*.86)
   B(0,0,roofBase+i*rdy,W+1.40,sd,rdy+.03,tint(tileRoof,.94+t*.14),pantile,0)
  }
  B(0,0,roofBase+roofRise-.04,W+1.80,1.06,.40,tileRidge,roof)
  for(let s of duo)B(0,s*10.22,roofBase-.06,W+1.44,.26,.24,charcoal,cornice)
  // 面向中庭坡面的通长斜屋面采光窗带
  let skyX=isEast?-2.0:-6.6
  B(skyX,courtSide*4.60,roofBase+1.65,12.60,2.80,.52,charcoal,cornice)
  B(skyX,courtSide*4.85,roofBase+1.98,12.10,2.40,.32,blueGlass,curtain,.36)
  B(skyX,courtSide*4.50,roofBase+2.28,12.80,2.95,.16,tileRidge,roof)
 }

 // 东西两栋主实验楼
 at(224,-217,-H,()=>drawWing(0))
 at(255,-217,-H,()=>drawWing(1))

 // 6. 东西双楼间两座架空玻璃连廊（地面中庭完全留空通行）
 at(239.5,-217,-H,()=>{
  // 排除中庭及连廊下方随机树木，保持开敞通行院落
  cover(15.0,0,7.0,12.0,0,.44)
  cover(-7.6,0,4.8,12.0,0,.32)
  cover(3.6,0,14.8,10.6,0,0)

  // 南端主两层架空科研连廊（lx15.0，底部4.65m全净空，贴墙细柱留出9.6m宽通道）
  for(let lx of [12.6,17.4])for(let lz of [-5.1,5.1])B(lx,lz,0,.54,.54,4.68,wallPure,stone)
  B(15.0,0,4.65,6.40,12.60,.58,wallPure,cornice)
  B(15.0,0,4.55,5.80,11.60,.12,charcoal)
  for(let lz of [-2.4,2.4])B(15.0,lz,4.48,1.10,.34,.08,0xfff2cc,bulb,.86)
  // 二三层全景蓝玻璃幕墙与白色结构肋框
  for(let s of duo)B(15.0+s*2.86,0,5.23,.28,12.20,7.38,blueGlass,curtain,s>0?.58:.46)
  B(15.0,0,8.85,6.56,12.60,.36,wallPure,cornice)
  for(let s of duo)for(let lz of [-3.6,-1.2,1.2,3.6])B(15.0+s*2.98,lz,5.20,.38,.36,7.46,wallPure,stone)
  // 连廊顶层可上人玻璃观景露台
  B(15.0,0,12.60,6.80,12.80,.46,wallPure,cornice)
  B(15.0,0,13.06,6.00,12.20,.14,slateMid,roof)
  for(let s of duo){
   B(15.0+s*3.08,0,13.06,.14,12.10,1.06,blueGlass,pane,.26)
   B(15.0+s*3.08,0,14.12,.20,12.20,.10,aluLight)
  }

  // 中北侧三层高空无柱玻璃天桥（lx-7.6，底高8.65m，地面零柱全通透）
  B(-7.6,0,8.65,4.40,12.60,.44,wallPure,cornice)
  B(-7.6,0,8.56,1.15,.36,.08,0xfff2cc,bulb,.80)
  for(let s of duo)B(-7.6+s*1.96,0,9.09,.24,12.20,3.06,blueGlass,curtain,.62)
  for(let s of duo)for(let lz of [-3.2,0,3.2])B(-7.6+s*2.04,lz,9.06,.26,.30,3.12,wallPure,stone)
  B(-7.6,0,12.15,4.64,12.80,.36,wallPure,cornice)
  B(-7.6,0,12.51,4.40,12.40,.14,slateMid,roof)
 })
}
