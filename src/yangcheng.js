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

// 西侧连接体高达檐下，一教的东廊只有两层。两栋楼各自的平屋顶楼梯间留在坡顶之外。
function yCourt(first){
 const eave=17.49,w=first?70.8:78.6,d=18.32,floorH=4.226
 const left=-165,right=left+w,mid=(left+right)/2
 const fronts=first?[-109.75,-76,-42.25]:[39,81]
 const D=fronts[1]-fronts[0],opening=D-d
 const snow=0xfaf9f4,white=0xedece6,grey=0xc8c5ba,trim=0x515158,shade=0x343743,black=0x2d303b
 const glass=0x294251,sky=0x496576,base=0x6b6c6d
 function coping(w,d,y,c=trim){
  B(0,0,y,w,d,.35,c,cornice)
  B(0,0,y+.35,w-.51,d-.51,.073,0xb7ac9e,roof)
  for(let s of duo){
   B(0,s*(d/2-.09),y+.35,w,.18,.24,c,cornice)
   B(s*(w/2-.09),0,y+.35,.18,d-.369,.24,c,cornice)
  }
 }
 function rails(w,y){
  for(let i=-2;i<=2;i++)B(i*(w-.21)/4,0,y,.088,.093,1.19,trim)
  for(let i=0;i<4;i++)B(0,0,y+.24+i*.31,w,.091,i===3?.102:.061,trim)
 }
 function stair(west,idx){
  // 一教北端白楼梯、二教西端的转折楼梯和平台分开塑形。
  let special=west&&!first,sz=special?8.35:7.96,a=west?-H:H,h=first?17.02:16.21
  let front=-.46
  at(west?left-sz/2:right+sz/2,front,a,()=>{
   cover(0,0,18.73,sz)
   B(0,0,0,18.54,sz,.47,base,stone)
   B(0,-1.636,.47,18.54,sz-3.27,h-.47,white,stone)
   B(0,sz/2-3.168,.48,6.76,.212,h-.87,glass,curtain,.73)
   let recessed=first&&west
   for(let s of duo){
    B(s*6.287,sz/2-1.634,.47,6.022,3.267,h-.47,snow,stone)
    for(let j=0;j<3;j++){
     let y=.94+j*floorH
     if(!recessed)for(let col of duo){
      let x=s*(9.34+(col>0?.009:0))
      B(x,col*1.566,y, .167,1.19,2.82,glass,sash,.32+((j+idx*3+(s+1))%7)*.083)
      B(x+s*.081,col*1.566,y-.104,.182,1.38,.139,grey,cornice)
     }
     if(special)B(s*5.713,sz*.5+.041,y+2.253,2.696,.116,.747,glass,sash,.26+j*.28)
    }
    if(recessed){
     B(s*6.25,sz*.5+.052,.474,3.875,.185,h-.86,sky,curtain,.47)
     B(s*3.748,sz*.5+.091,.474,.838,.232,h-.53,trim,stone)
    }
   }
   for(let j=1;j<4;j++){
    let y=.47+j*floorH
    if(!recessed){
     B(0,sz/2-1.372,y-.348,6.549,3.811,.348,white,cornice)
     at(0,sz/2+.433,0,()=>rails(6.45,y))
    }else{
     B(0,sz/2-1.55,y-.31,6.58,3.43,.31,trim,cornice)
     B(0,sz/2+.072,y,6.6,.181,3.839,sky,curtain,.45+.08*j)
    }
   }
   if(!recessed){
    B(-3.516,sz*.5+.087,.483,.447,.252,h-.491,shade)
    B(0,sz/2-1.501,h-.39,6.595,3.481,.39,white)
   }
   if(first||!west)B(7.83,sz/2+.062,h-3.24,1.571,.211,2.25,glass,sash,.72)
   coping(18.836,sz+.43,h)
  })
 }
 function wing(idx){
  cover(0,0,w,d)
  B(0,0,0,w,d-.066,.47,base,stone)
  B(0,0,.47,w,d-3.26,eave-.47,white,stone)
  let n=first?12:13,bay=w/n
  for(let s of duo)at(0,s*d/2,s>0?0:PI,()=>{
   // 外廊为连续三层白格，四层后退到灰色檐下。
   let exterior=(s===1&&idx===fronts.length-1)||(s===-1&&!idx),glazed=exterior&&!first
   for(let i=0;i<=n;i++){
    let x=i===0?.31-w/2:i===n?w/2-.31:i*bay-w/2
    B(x,-.827,.472,.62,1.66,12.514,snow,stone)
    B(x,-.956,13.346,.339,.488,3.896,trim)
   }
   for(let j=0;j<4;j++){
    let y=.47+floorH*j
    if(j){
     B(0,-.758,y-.337,w-.052,1.821,.337,snow,cornice)
     if(j!==3)B(0,-.138,y,w-.71,.245,.652,white,stone)
     else{
      B(0,-.088,y,w-.111,.237,.22,grey)
      for(let k=0;k<3;k++)B(0,-.061,y+.417+k*.32,w-.115,.113,.071,trim)
     }
    }
    for(let k=0;k<n;k++){
     let x=(k+.5)*bay-w/2,entry=!j&&k===floor(n/2),v=.14+((j*3+k*6+idx*7+s+2)%13)*.063
     let a=j===3?.13:j?.63:.26
     B(x,-1.531,y+(entry?0:a),bay-.702,.224,entry?3.85:3.76-a,entry?glass:glazed?sky:0x304753,entry?curtain:sash,v)
     if(entry){
      for(let r=0;r<3;r++)B(x,.763-r*.302,.153*r,bay-.136,1.969-.617*r,.153,0xaca59c,stone)
      B(x,.447,y+3.621,bay+.59,1.34,.237,trim,cornice)
     }else if(j<3){
      if(glazed)B(x,-.437,y+a,.24,1.934,3.75-a,snow,stone)
      if(!glazed)B(x,-.218,y+.918,bay-.59,.084,.085,grey)
     }else if((k+idx)%2===1){
      B(x+1.203,-.786,y+.118,1.328,.697,.97,0xb8babe,condenser)
     }
    }
   }
   B(0,-.336,eave-.316,w,2.99,.29,black)
   if(!first&&idx===1&&s<0)for(let i=-1;i<=1;i++)at(i*7,-1.533,0,()=>{
    B(0,0,eave,3.837,2.92,1.76,snow,stone)
    B(0,1.49,eave+.145,3.159,.153,1.463,shade,screenWall)
    for(let j=0;j<3;j++)B(0,0,eave+1.76+j*.339,4.403-j*1.324,3.31,.34,shade,roof)
   })
  })
  for(let i=0;i<8;i++){
   let y=eave+i*.46,depth=(d+2.07)*(1-i/8)
   B(0,0,y,w+1.24,depth,.46,tint(black,1.035+.013*i),pantile)
   for(let s of duo)B(s*(w/2+.73),0,y,.332,depth-1.074,.463,snow,stone)
  }
  B(0,0,eave+3.68,w+1.295,.71,.219,trim,roof)
  for(let s of duo)B(s*(w/2+.924),0,eave+.474,.137,4.067,1.41,shade,screenWall)
 }
 function westHall(){
  const width=9.2,len=opening+.21
  cover(0,0,width,len,0,.62)
  B(0,0,4.387,width,len,12.227,white,stone)
  for(let s of duo){
   at(s*width/2,0,s*H,()=>{
    let bands=first?3:5
    B(0,.077,4.51,len-.11,.272,11.821,first?glass:0x657c86,curtain,.43)
    for(let i=0;i<=bands;i++){
     let x=(i/bands-.5)*(len-.61)
     B(x,.222,0,.368,.466,i&&i<bands?16.383:16.581,first?trim:snow)
    }
    for(let j=1;j<4;j++)B(0,.23,j*floorH+.06,len-.12,.444,first?.357:.654,first?shade:white)
    if(!first)B(0,.344,4.659,6.622,.46,11.795,snow,stone)
   })
  }
  coping(width+1,len-.014,16.614)
 }
 // 一教的三幢两层端楼。深砖墙、三格凹窗和向水敞开的白色外框。
 function annex(idx){
  const dark=0x48464a,bay=4.344
  cover(-1.818,0,13.79,12.104)
  B(-1.818,0,0,13.506,11.613,.397,base,stone)
  B(-1.818,0,.397,13.506,10.477,9.16,dark,stone)
  for(let s of duo)at(-1.816,s*5.887,s>0?0:PI,()=>{
   for(let k=-1;k<=1;k++){
    let x=k*bay
    for(let j=0;j<2;j++){
     let y=.472+j*4.408
     B(x,-.524,y,3.563,.292,3.83,0x294555,curtain,.38+((k+idx+j+3)%4)*.127)
     if(j)B(x,-.357,y-.645,3.602,.383,1.238,white,stone)
     if((k+idx*2+j+(s>0?1:0))%4!==0&&j)B(x+1.043,-.049,y+.195,1.019,.641,.912,0xd6d1c7,condenser)
    }
   }
   for(let k of [-1.5,-.5,.5,1.5])B(k*bay,-.22,.05,1.02,1.047,8.67,dark,stone)
   B(0,-.192,8.723,14.052,1.148,1.019,dark,stone)
  })
  at(-1.818,0,0,()=>coping(14.115,12.685,9.737,0x423e41))
  // 门廊向东，二楼有细金属栏杆；西面接白廊，首层可走。
  at(4.972,0,H,()=>{
   for(let j=0;j<2;j++)B(0,.064,.294+j*4.409,7.1,.182,3.84,glass,curtain,.71-.19*j)
   for(let s of duo){
    B(s*5.134,1.996,0,1.742,3.937,.291,0x918e86,stone)
    B(s*5.26,3.371,.29,1.64,1.263,8.872,snow,stone)
    if(s>0)for(let k=-1;k<=1;k++)B(s*5.95,1.716+k*.892,4.361,.446,.483,4.756,snow,stone)
   }
   B(0,1.99,3.989,12.358,4.212,.456,snow,cornice)
   B(0,2.025,8.458,12.382,4.213,.628,snow,cornice)
   B(0,2.003,9.086,12.649,4.5,.236,trim,roof)
   at(0,3.846,0,()=>rails(9.01,4.446))
   wallSign(5.289,4.044,3.469,'第一教学楼',1.53,.514,0x255783,snow,false)
  })
 }
 for(let [idx,z] of fronts.entries()){
  at(mid,z,0,()=>wing(idx))
  at(0,z,0,()=>{stair(true,idx);stair(false,idx)})
  if(idx>0)at(-167.21,z-D/2,0,westHall)
  if(first)at(-69.804,z,0,()=>annex(idx))
 }
 if(first){
  let cx=-82.341
  // 仅二层设连廊，留出十字形通道，走在廊下可以连续穿过三座端楼。
  at(cx,-76,0,()=>{
   for(let j=0;j<2;j++){
    let y=4.168+j*4.365,w=6.086,len=74.13
    B(0,0,y,w,len,.419,snow,cornice)
    if(j)B(0,0,y+.419,w-.741,len-.652,.133,0xaaa99e,roof)
    for(let z of [-D,0,D]){
     B(-3.689,z,y,1.422,6.665,.427,snow,cornice)
     B(3.598,z,y,1.226,6.635,.427,snow,cornice)
     if(j)B(0,z,y+.427,8.208,6.017,.128,grey,roof)
    }
   }
   for(let s of duo){
    for(let i=-6;i<=6;i++){
     let z=i*D/6
     if(i%6===0||abs(i)===3)continue
     B(s*2.612,z,0,.613,.502,8.534,snow,stone)
    }
    for(let z of [-36.721,36.721])B(s*2.612,z,0,.62,.62,8.536,snow,stone)
    for(let z of [-D/2,D/2]){
     B(s*2.597,z,4.587,.316,D-6.297,.787,snow)
     B(s*2.591,z,5.42,.169,D-6.308,.149,trim)
     B(s*2.646,z,8.94,.241,D-6.133,.471,white,cornice)
    }
   }
   cover(0,0,6.22,74.74,0,.23)
  })
 }
}
function yTeachingGardens(){
 const walk='#e2d6be',tile='#d3c3a8',grass='#86ae51'
 reserve(-121,-76,131,97)
 reserve(-123,60,119,77)
 rect(-118,-76,120,93,'#d2c5af',0,1)
 rect(-126,60,105,67,'#ddcfb6',0,1)
 // 由三个架空门廊向西贯穿到楼梯，两块小草坪之间的路正好穿过高连廊。
 for(let z of [-92.875,-59.125]){
  rect(-121,z,74.62,14.32,grass,0,1.91)
  rect(-68.4,z,19.83,15.61,'#83a542',0,1.056)
  for(let s of duo){
   for(let x of [-121,-68.4])rect(x,z+s*5.36,x===-121?71:19.5,1.391,'#96b754',0,.659)
   for(let x of [-141,-103])tree(x,z+s*4.11,6.973,x===-141?.32:.581)
   for(let x of [-75.29,-65.5])hedge(x-1.92,z+s*8.01,x+1.92,z+s*8.01,1.231,1.359)
  }
  rect(-121,z,131,2.34,walk)
  rect(-127.15,z,2.521,16.348,walk)
 }
 for(let z of [-109.75,-76,-42.25]){
  rect(-67.451,z,21,7.58,walk)
  rect(-82.364,z,9.82,5.8,walk)
  for(let s of duo){
   hedge(-76.465,z+s*6.924,-63.872,z+s*6.924,1.211,1.442)
   if(s<0)tree(-59.854,z+s*8.23,5.327,.467)
   else hedge(-64.487,z+s*8.041,-61.755,z+s*8.041,1.11,1.236)
   for(let x of [-58.7,-51.43])B(x,z+s*5.254,0,.86,.86,.765,0x8e9899,stone)
  }
 }
 // 水池的台阶和柳树。青砖矮墙分段，门前留口。
 reserve(-49,-76,11.04,95)
 rect(-52.483,-75.551,14.176,90.9,tile)
 for(let k=0;k<3;k++)rect(-46.598-k*.501,-75.583,.396,89.93,k===0?'#999080':walk)
 for(let j=-3;j<=3;j++)rect(-52.721,-76+j*12.59,9.3,.248,'#b2a28d')
 for(let x of [-57.49,-56.943])rect(x,-76,.176,90.433,walk)
 for(let j of [-2,-1,1,2]){
  let z=-76+Math.sign(j)*(12.77+(abs(j)-1)*8.511),x=-48.88
  B(x,z,0,2.438,8.465,.638,0x656666,stone)
  B(x,z,.638,2.612,8.459,.146,0xb3aa98,cornice)
  B(x,z,.784,2.197,8.136,.127,0x777640)
  tree(x,z,abs(j)===2?11.586:8.579,.361)
  if(abs(j)===1)bench(x-2.362,z,-H)
 }
 for(let z of [-115.67,-35.712])tree(-48.476,z,10.49,.326)
 for(let z of [-106.148,-72.18,-38.483])at(-59.186,z,0,()=>{
  B(0,0,0,.288,.288,3.942,0x3e4546)
  B(0,0,0,.704,.704,.629,0x585e5a,stone)
  for(let s of duo){
   B(.446*s,0,3.788,.892,.137,.137,0x414746)
   B(.788*s,0,2.861,.647,.581,.827,0xe2cea5,bulb,.642)
   for(let y of [2.773,3.683])B(.788*s,0,y,.751,.722,.116,0x313637)
   for(let v of duo)B(.788*s+v*.32,.264,2.871,.086,.114,.811,0x353736)
  }
 })
 // 二教在东端开口。草坪的 Y 形步道向两个门厅分流，中心是圆花坛。
 rect(-120.447,60,81.54,21.625,'#8aad50',0,2.04)
 track([[-182.79,60],[-104.42,60]],2.288,walk)
 for(let s of duo){
  track([[-111.411,60],[-99.136,60+s*5.526],[-88.031,60+s*8.957],[-74.695,60+s*9.532]],2.19,walk)
  rect(-125.558,60+s*7.1,3.321,9.65,walk)
  for(let x of [-154.1,-143.41])tree(x,60+s*6.881,6.256,.452)
 }
 fill(oval(-125.558,60,5.087,5.087),'#e8dcc2')
 fill(oval(-125.558,60,2.956,2.956),'#628338')
 ring(-125.558,60,0,2.87,.281,.337,0xa29d89,stone,16)
 tree(-125.558,60,6.125,.281)
 rect(-78.56,60,10.464,67.75,tile,0,.62)
 for(let z of [39,81])rect(-72.837,z,29.266,4.233,walk)
 for(let z of [28.923,91.095])for(let x of [-158,-146,-132,-118,-102,-87])tree(x,z,6.11,.31)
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

// 阳澄湖学生公寓。以手绘图上的十一处宿舍为索引，每一处包含前后楼翼。
// 航拍可数出四层通高阳台和檐下一排窄窗。山墙、连楼参考球场一侧近照。
function yangchengHome(i){
 const mid=i<4,wide=i!==7,west=i===0||i===2||i===4||i===7||i===8
 const width=mid?54.26:wide?48.214:46.14,half=width*.5
 const sep=mid?8.256:i===7?6.519:6.78,depth=mid?8.27:7.29
 const side=west?-1:1,scaleY=mid?.966:.902
 const white=0xf8f8f1,tile=0xf2f1e8,concrete=0xacaeab
 const charcoal=0x3c4145,dark=0x3c4047,glass=0x344957,low=0x497185
 const storey=3.379*scaleY,foot=.369,cap=foot+4*storey
 const eave=cap+1.951,top=mid?1.714:1.491
 const lit=(a,b,j)=>.142+.678*((a*11+b*5+i*7+j+4)%19)/19
 function wing(j){
  const close=j===1
  const front=depth*.5,edge=-front
  const pairs=mid?7:6,margin=3.157
  const inset=-side*margin*.5
  const span=width-margin-.716,pitch=span/pairs
  const can=front-1.432
  const attic=cap+1.024
  cover(0,0,width+.31,depth+.228)
  B(0,-.018,.042,width+.12,depth+.094,foot-.042,0x7b817e,stone)
  B(0,(edge+can)/2,foot,width,can-edge,eave-foot,tile)
  // Recessed balcony doors. An equipment rack divides each double bay.
  for(let f=0;f<4;f++){
   let y=foot+f*storey
   B(inset,can+.06,y+.139,span,.174,storey-.175,0x586361)
   B(inset,front-.722,y,span+.45,1.612,.274,white,cornice)
   B(inset,front-.069,y+.316,span,.123,.796,0x303537,25)
   B(inset,front-.02,y+1.072,span+.071,.15,.088,0x403e3e)
   for(let r=0;r<pairs;r++){
    let x=inset+(r+.5-pairs/2)*pitch
    for(let s of duo){
     let brightness=lit(r*2+s+1,f,j+1),u=x+s*pitch*.247
     B(u,can+.171,y+.357,pitch*.329,.137,storey-.71,glass,sash,brightness)
     if((r*19+f*3+i*5+j+s+3)%7===1){
      let hue=[0x93abae,0xb4bccc,0xd5c7b0,0x8b94a2][(r+i+f)%4]
      B(u+.412,can+.503,y+1.672,.653,.105,.758,hue)
     }
    }
    B(x,front-.55,y+.209,.894,.953,storey-.194,0xcaccc3,stone)
    for(let t of [0,1])B(x,front-.058,y+.507+t*1.22,.837,.352,.902,0xd8dcd5,condenser)
    B(x,front-.078,y+1.51,1.032,.566,.147,white,cornice)
   }
  }
  for(let r=0;r<=pairs;r++)B(inset+(r-pairs/2)*pitch,front-.654,foot-.03,.56,1.673,cap-foot+.573,white,stone)
  B(inset,front-.562,cap,span+.52,1.52,.932,white,stone)
  B(inset,front-.81,cap+.927,span+.42,1.333,.962,0x243746)
  for(let r=0;r<pairs;r++){
   let x=inset+(r+.5-pairs/2)*pitch
   B(x,front+.19,cap+.394,.957,.135,.411,0x586164,screenWall)
   for(let s of duo)B(x+s*pitch*.221,front-.087,attic,pitch*.348,.114,.814,low,curtain,lit(r,0,j+2))
   B(x,front-.025,attic+.021,.806,.318,.7,0xb9bdb6,condenser)
  }
  // End stair window. The other end of the pair has a flat landing.
  let end=-side*(half-margin*.5)
  B(end,front-.707,foot,margin+.034,1.51,eave-foot-.024,dark)
  B(end,front+.082,foot+.116,margin-.521,.127,eave-foot-.165,0x344348,curtain,.28)
  for(let k=0;k<4;k++){
   B(end,front+.165,foot+storey*(k+.426),margin-.736,.114,.519,0x70838a,sash,.26)
   B(end,front+.148,foot+storey*(k+.656),margin-.241,.1,.557,charcoal)
  }
  B(-side*(half-.196),front-.51,foot,.424,1.367,eave-foot,white,stone)
  B(side*(half-.213),front-.621,foot,.374,1.599,eave-foot,white)
  // North passage windows, and the blank panel with four ventilation slots.
  const store=close?side:-side
  const core=store*(half-3.585),fillW=width-6.92
  for(let f=0;f<4;f++){
   let y=foot+f*storey
   const num=pairs*2-1
   B(-store*3.129,edge-.053,y+storey-.143,fillW+.13,.23,.217,white,cornice)
   for(let k=0;k<num;k++)B(-store*3.129+(k-(num-1)*.5)*fillW/num,edge-.071,y+.528,fillW/num-.516,.213,storey-.846,0x344652,sash,lit(k,f,j+2))
  }
  B(-store*3.129,edge-.111,attic-.008,fillW,.269,.875,glass,curtain,.164)
  B(core,edge-.138,.35,6.342,.365,eave-.353,close?0x454749:white,stone)
  if(!close){
   for(let k=0;k<5;k++)B(core+(k-2)*.697,edge-.34,cap-2.956,.231,.168,2.347,0x535c61)
   for(let k=0;k<3;k++)B(core,edge-.332,foot+k*storey+1.016,1.345,.144,.574,low,sash,.19)
  }else{
   B(core,edge-.361,.43,1.345,.158,cap-.747,0x446270,curtain,.233)
   B(core,edge-.58,.1,3.618,.943,.18,concrete,stone)
   B(core,edge-.42,.264,2.662,.27,2.52,0x32464f,sash,.44)
   B(core,edge-.703,2.89,3.601,1.353,.195,0xe2e3de,cornice)
  }
  if(close){
   B(side*(half-.34),edge-.201,.442,1.165,.513,cap+.463,0x525965)
   B(side*(half-.341),edge-.457,.486,.943,.191,cap+.235,0x435763,curtain,.231)
  }
  // White gables with three vents, paired slots and a recessed corner.
  for(let s of duo)at(s*half,0,s*H,()=>{
   const outside=s===side&&i!==10,corner=close?1:-1
   let stair=corner*s*depth*.287
   if(outside&&close){
    const bay=stair*.544
    B(bay,.221,.126,depth*.728,.492,cap+.082,0xf6f4ed)
    B(bay,.318,cap+.111,depth*.758,.774,.191,0x686f76,cornice)
    B(bay+.859*s,.539,.332,.613,.243,cap-.131,0x46565e,curtain,.32)
    B(bay-.039*s,.617,.334,.819,.208,cap-.317,tile)
    for(let f=0;f<4;f++){
     let y=foot+f*storey
     B(bay-1.561*s,.508,y+1.263,.956,.211,f<3?.39:.764,0x35404d,sash,.219)
     B(bay+.859*s,.681,y+2.754,.666,.139,.18,0x505866)
    }
    B(bay-1.063*s,.552,.224,.084,.136,cap-.192,0xb4b8b4)
    B(bay-.681*s,.548,cap-.487,.369,.191,.252,0x454b51,screenWall)
   }else if(outside){
    B(stair,.061,.43,depth*.381,.272,cap+.016,0x51565d)
    B(stair,.162,cap+.425,depth*.439,.594,.197,0x747b7e,cornice)
    B(stair*1.472,.231,.381,.255,.371,cap+.15,white)
    for(let f=0;f<4;f++){
     const y=foot+f*storey
     B(stair,.185,y+.53,depth*.344,.139,storey-.878,0x51555d)
     B(stair,.297,y+storey-.32,depth*.398,.371,.185,concrete,cornice)
     B(stair,.297,y+.537,depth*.346,.076,.68,0x777e7c,25)
     B(-stair*.853,.077,y+1.226,1.148,.175,f===3?.766:.382,0x404b54,sash,.158)
    }
    B(-stair*.853,.091,cap+1.124,.87,.194,.697,0x464849,screenWall)
    B(-stair*1.359,.139,.266,.081,.147,cap+.802,0xbcbfb8)
   }else{
    B(-stair*.86,.07,.349,depth*.293,.224,eave-.4,dark,stone)
    for(let f=0;f<4;f++)B(stair*.961,.081,foot+f*storey+.938,1.084,.185,1.463,glass,sash,.147+f*.115)
   }
   for(let k=-1;k<=1;k++)B(k*.421,.075,eave+.396,.259,.231,.315,0x41494b)
   for(let u of duo)overheadBar(.004,.435,eave+top+.019,u*(depth+.98)*.501,.435,eave+.017,.16,0x53585b)
  })
  const step=top/7,rise=depth+.98
  for(let k=0;k<7;k++){
   const d=rise*(1-k/7),h=eave+k*step
   B(0,0,h,width+.016,d-rise/7+.033,step+.001,white)
   for(let s of duo)B(0,s*(d-rise/14)*.5,h-.019,width+.874,rise/14+.058,step+.034,tint(0x40454a,1+.021*k),pantile)
  }
  B(0,0,eave+top,width+1,.444,.177,0x505356,roof)
  for(let x of [-.305,.132,.327])B(x*width,-.926,eave+top-.526,.74,.783,.704,0x74797d,cornice)
 }
 for(let s of duo)at(0,s*sep,0,()=>wing(s))
 // Recess the connection so the two gables are both readable. Its
 // covered passage is walkable from either side of the courtyard.
 const length=2*sep-depth+1.243,cx=side*(half-3.065)
 at(cx,0,side*H,()=>{
  cover(0,0,length,4.431,0,.31)
  const height=3.349,span=length-.346
  B(0,0,height,length,4.282,.329,white,cornice)
  B(0,0,height+.329,length-.127,4.076,2.776,tile,stone)
  B(0,0,height+3.073,length+.056,4.338,.251,white,cornice)
  B(0,0,height+3.313,length+.126,4.462,.118,0x82827f,roof)
  for(let s of duo){
   B(0,2.069*s,height+.724,span-.652,.212,1.997,0x3b535b,curtain,.42)
   for(let j=-2;j<=2;j++)B(j*(span-.711)/6,2.175*s,height+.724,.086,.086,2.014,0x74858b)
   B(0,2.17*s,height+1.953,span-.617,.123,.097,0x555e61)
   for(let j of duo)B(j*(span*.5-.783),s*1.819,0,.456,.47,height+.024,white)
  }
 })
}

// 阳澄湖校区交通大楼单体（替代 whiteWing(95,-214,72,21)，局部原点居中，+z 为南向主立面）
function railCenter(){
 const wallWhite=0xe9eae3,wallShade=0xd8dbd4,plinthGrey=0x888d90,baseDark=0x666d70
 const towerGrey=0x5c6662,towerCap=0x747e7a,cornerDark=0x52585e,pierGrey=0x80878d
 const roofTile=0x464c55,roofRidge=0x656c76,eaveWhite=0xe3e5df
 const glassDark=0x2d4858,glassTop=0x3a5a6f,glassLobby=0x23454f,glassLouver=0x6c7465
 const canopyDark=0x485259,aluCol=0xb8c0c4,acCol=0xf0eee6,goldSign=0xe5bf5e
 const plazaCol=0xb79482,stepCol=0xcac6be,trimGrey=0x6d747a,railCol=0x565e65

 // 局部辅助：确定性夜窗亮灯参数，避免随机闪烁
 const winV=(i,j)=>0.14+(((i*7+j*5+13)%11)/11)*0.72
 // 局部辅助：空调外机（正面朝局部 +z）
 const ac=(x,z,y)=>B(x,z,y,.92,.44,.64,acCol,condenser)

 // 地面排除树木：主体 + 入口台阶与前坪（最前不超过 z13.2）
 cover(0,0,73.2,18.6)
 cover(11.2,11.0,11.6,4.4)

 // 1. 左侧主翼结构 (x-36..+3，宽39：底层退凹实心感，二三层挑出，四层退台成露台)
 B(-16.5,-0.25,0,39.0,16.5,.45,plinthGrey,stone)
 B(-16.5,-0.25,.45,39.0,16.5,3.80,baseDark,stone)
 B(-16.5,8.22,0,39.0,.44,.36,plinthGrey,cornice)
 B(-16.5,0,4.25,39.0,17.6,8.35,wallWhite,stone)
 B(-16.5,8.40,4.17,39.0,.80,.08,wallShade,cornice)
 B(-16.4,-0.20,12.60,32.4,15.6,4.05,wallShade,stone)
 // 四层左右两端齐平实墙段（框住中间10跨退凹长窗露台）
 B(-34.3,0,12.60,3.4,17.6,4.05,wallWhite,stone)
 B(1.4,0,12.60,3.2,17.6,4.05,wallWhite,stone)
 // 三层挑出顶部露台压顶与细栏杆
 B(-16.4,8.22,12.60,32.4,1.28,.14,eaveWhite,cornice)
 B(-16.4,8.74,13.48,32.2,.08,.08,railCol)

 // 2. 稍偏右灰绿竖带「交通大楼」(x+3..+6.6，出挑至 z9.65，穿出前坡檐口至 y18.48)
 B(4.8,0.20,0,3.6,18.9,.45,0x49524f,stone)
 B(4.8,0.20,.45,3.6,18.9,16.20,towerGrey,stone)
 B(4.8,7.515,16.65,3.6,4.27,1.53,towerGrey,stone)
 B(4.8,7.56,18.18,3.94,4.52,.20,towerCap,cornice)
 B(4.8,7.56,18.38,3.86,4.44,.10,0x828b87,roof)
 for(let sx of [3.06,6.54])B(sx,9.66,.45,.10,.05,17.70,0x4a5350)
 for(let sy of [4.25,8.40,12.60])B(4.8,9.67,sy,3.52,.04,.07,0x4a5350)
 lettering(4.8,9.69,13.55,'交通大楼',5.3,1.16,goldSign,true,true,true)

 // 3. 右侧主翼结构 (x+6.6..+36，宽29.4：两层玻璃入口 + 退凹竖向白槽 + 玻璃楼梯缝 + 右端半截暗灰实墙)
 // R1 入口区 (x+6.6..+15.8，前侧退凹成两层挑空门厅，北侧与邻翼齐平)
 B(11.2,-0.45,0,9.2,16.1,4.25,0x35434b,stone)
 B(11.2,-0.60,4.25,9.2,16.4,4.15,0x35434b,stone)
 B(11.2,0,8.40,9.2,17.6,4.20,wallWhite,stone)
 B(11.2,8.20,8.32,9.2,1.20,.08,wallShade,cornice)
 B(11.2,-0.20,12.60,9.2,15.6,4.05,wallShade,stone)
 B(11.2,8.22,12.60,9.2,1.28,.14,eaveWhite,cornice)
 // R2a 入口右侧窗段 (x+15.8..+20.4)
 B(18.1,-0.25,0,4.6,16.5,4.25,baseDark,stone)
 B(18.1,0,4.25,4.6,17.6,8.35,wallWhite,stone)
 B(18.1,-0.20,12.60,4.6,15.6,4.05,wallShade,stone)
 // R2b 右翼中部退凹白墙槽 (x+20.4..+24.4)
 B(22.4,-0.35,0,4.0,16.3,4.25,baseDark,stone)
 B(22.4,-0.55,4.25,4.0,16.5,8.35,wallShade,stone)
 B(22.4,-0.20,12.60,4.0,15.6,4.05,wallShade,stone)
 for(let sy of [4.25,8.30,12.38])B(22.4,8.25,sy,4.0,1.10,.22,wallWhite,cornice)
 B(24.25,8.25,4.47,.30,1.10,7.91,wallWhite,stone)
 // R2c 右侧办公窗段 (x+24.4..+29.8)
 B(27.1,-0.25,0,5.4,16.5,4.25,baseDark,stone)
 B(27.1,0,4.25,5.4,17.6,8.35,wallWhite,stone)
 B(27.1,-0.20,12.60,5.4,15.6,4.05,wallShade,stone)
 B(22.8,8.22,12.60,14.0,1.28,.14,eaveWhite,cornice)
 B(18.2,8.74,13.48,23.0,.08,.08,railCol)
 B(21.6,8.22,0,11.6,.44,.36,plinthGrey,cornice)
 // R3a 四层贯通竖向玻璃楼梯缝 (x+29.8..+31.4)
 B(30.6,-0.05,0,1.6,15.9,16.65,0x36424a,stone)
 B(30.6,8.06,.45,1.48,.26,16.0,glassDark,curtain,.46)
 for(let sy of [4.25,8.40,12.60,16.45])B(30.6,8.20,sy,1.56,.12,.18,trimGrey)
 B(30.6,-8.06,.45,1.48,.26,16.0,glassDark,curtain,.38)
 for(let sy of [4.25,8.40,12.60])B(30.6,-8.20,sy,1.56,.12,.18,trimGrey)
 // R3b 右端半截暗灰实墙 + 上段白墙 (x+31.4..+36，暗灰墙包至东山墙前半幅)
 B(33.7,4.0,0,4.6,9.6,.45,0x40464b,stone)
 B(33.7,4.0,.45,4.6,9.6,12.15,cornerDark,stone)
 B(33.7,4.0,12.56,4.72,9.72,.18,wallShade,cornice)
 B(33.7,4.0,12.74,4.6,9.6,3.91,wallWhite,stone)
 B(33.7,-4.8,0,4.6,8.0,.45,plinthGrey,stone)
 B(33.7,-4.8,.45,4.6,8.0,16.20,wallWhite,stone)
 for(let sy of [4.25,8.40])B(33.7,8.83,sy,4.52,.05,.07,0x42474c)

 // 4. 南向主立面 (+z)：左侧10跨连续韵律 + 两端齐平窗跨
 for(let sy of [4.25,8.22,12.24])B(-16.5,9.00,sy,39.0,.44,.38,wallWhite,cornice)
 for(let i=0;i<=10;i++){
  let px=-32.6+i*3.24
  B(px,8.96,4.25,.58,.36,8.35,wallWhite,stone)
  B(px,8.12,12.74,.42,.48,3.91,pierGrey,stone)
  B(px,8.12,.36,.56,.34,3.89,0x7c8386,stone)
 }
 for(let i=0;i<10;i++){
  let cx=-32.6+(i+.5)*3.24
  B(cx,8.05,1.15,2.45,.20,2.35,glassDark,sash,winV(i,1))
  B(cx,8.85,4.85,2.56,.20,2.65,glassDark,sash,winV(i,2))
  B(cx,8.85,8.95,2.56,.20,2.70,glassDark,sash,winV(i,3))
  B(cx,7.68,13.05,2.78,.22,3.15,glassTop,curtain,winV(i,4))
  B(cx,9.02,4.72,2.66,.26,.13,eaveWhite,cornice)
  B(cx,9.02,8.82,2.66,.26,.13,eaveWhite,cornice)
 }
 // 左侧露台与窗台成排空调外机（按跨距定位于柱间，无穿插）
 const acBay=(i,off)=>-32.6+(i+.5)*3.24+off
 for(let [i,off] of [[0,-.62],[0,.62],[1,-.62],[1,.62],[2,-.55],[3,-.55],[4,-.62],[4,.62],[5,-.55],[6,-.62],[6,.62],[7,-.62],[7,.62],[8,-.62],[8,.62],[9,.55]]){
  ac(acBay(i,off),8.48,12.74)
 }
 for(let [i,off] of [[0,-.62],[0,.62],[1,-.55],[2,-.55],[3,-.55],[4,-.55],[5,-.55],[6,-.62],[6,.62],[7,-.55],[8,-.62],[8,.62],[9,-.62],[9,.62]]){
  ac(acBay(i,off),9.02,8.95)
 }
 for(let i=0;i<10;i++)ac(acBay(i,-.55),9.02,4.85)
 // 左侧最西端与贴近竖带的两组齐平窗跨
 B(-35.82,8.96,4.25,.46,.36,12.40,wallWhite,stone)
 for(let bx of [-34.3,1.4]){
  B(bx,8.05,1.15,2.15,.20,2.35,glassDark,sash,winV(bx>0?12:11,1))
  B(bx,8.85,4.85,2.24,.20,2.65,glassDark,sash,winV(bx>0?12:11,2))
  B(bx,8.85,8.95,2.24,.20,2.70,glassDark,sash,winV(bx>0?12:11,3))
  B(bx,8.85,13.15,2.24,.20,2.75,glassTop,sash,winV(bx>0?12:11,4))
  for(let sy of [4.72,8.82,13.02])B(bx,9.02,sy,2.36,.26,.13,eaveWhite,cornice)
 }

 // 5. 主入口两层玻璃幕墙、雨棚、低矮台阶与暖灰红前坪 (z最远至13.0)
 B(11.2,7.66,.45,8.9,.14,3.65,0x1d2b32)
 B(11.2,7.80,.45,8.8,.22,3.65,glassLobby,curtain,.78)
 B(11.2,7.84,4.45,8.8,.24,3.88,glassLobby,curtain,.52)
 for(let mx of [7.0,9.1,11.2,13.3,15.4])B(mx,7.96,.45,.14,.22,7.90,aluCol)
 for(let my of [3.20,6.40])B(11.2,7.96,my,8.84,.22,.14,aluCol)
 B(11.2,7.98,.45,4.2,.18,.08,0x8f969c)
 for(let hx of [10.95,11.45])B(hx,8.06,1.28,.06,.12,.68,0xdcd6c4)
 // 入口挑出雨棚 (一道雨棚下实心入口，挑至 z10.46)
 B(11.2,9.02,4.12,9.16,2.84,.28,canopyDark,cornice)
 B(11.2,9.02,4.40,9.24,2.92,.08,0x667078,roof)
 B(11.2,10.46,4.06,9.24,.14,.42,0x374047,cornice)
 for(let px of [7.0,9.4,13.0,15.4])B(px,10.22,.45,.16,.16,3.67,0x3f4950)
 for(let lx of [8.4,11.2,14.0])B(lx,9.40,4.07,.50,.36,.05,0xfff1cc,bulb,.88)
 // 三级踏步与红灰铺装前坪（分段错开无重叠，z最前13.0）
 B(11.2,8.55,0,9.2,1.50,.45,stepCol,stone)
 B(11.2,9.60,0,9.6,.60,.30,0xc2beb6,stone)
 B(11.2,10.20,0,10.0,.60,.15,0xb9b5ad,stone)
 B(11.2,11.75,0,10.6,2.50,.06,plazaCol,stone)
 for(let cx of [6.1,16.3])B(cx,9.60,0,.45,1.80,.38,plinthGrey,cornice)
 // 入口上方三层双联窄窗与四层双跨长窗
 for(let sy of [8.40,12.24])B(11.2,9.00,sy,9.2,.44,.38,wallWhite,cornice)
 for(let px of [6.85,8.65,11.20,13.75])B(px,8.96,8.40,.54,.36,4.20,wallWhite,stone)
 for(let [idx,wx] of [7.75,9.55,12.85,14.65].entries()){
  B(wx,8.85,8.95,1.18,.20,2.70,glassDark,sash,winV(idx+15,3))
 }
 for(let sx of [8.65,13.75])B(sx,9.02,8.82,3.40,.26,.13,eaveWhite,cornice)
 for(let ax of [7.75,9.55,14.65])ac(ax,9.02,8.95)
 for(let [idx,wx] of [8.90,13.50].entries()){
  B(wx,7.68,13.05,3.90,.22,3.15,glassTop,curtain,winV(idx+18,4))
 }
 for(let px of [6.85,11.20])B(px,8.12,12.74,.44,.48,3.91,pierGrey,stone)
 for(let ax of [9.8,14.2])ac(ax,8.48,12.74)

 // 6. 右侧办公翼主立面细节 (R2a + 退凹槽 R2b + R2c)
 // R2a (x+15.8..+20.4，左端 15.80 竖肋与入口区共用无重叠)
 for(let sy of [4.25,8.22,12.24])B(18.1,9.00,sy,4.6,.44,.38,wallWhite,cornice)
 for(let px of [15.80,18.10,20.15])B(px,8.96,4.25,.54,.36,8.35,wallWhite,stone)
 for(let [idx,wx] of [17.08,19.12].entries()){
  B(wx,8.85,4.85,1.42,.20,2.65,glassDark,sash,winV(idx+21,2))
  B(wx,8.85,8.95,1.42,.20,2.70,glassDark,sash,winV(idx+21,3))
 }
 for(let sy of [4.72,8.82])B(18.1,9.02,sy,4.20,.26,.13,eaveWhite,cornice)
 B(18.1,8.05,1.15,3.40,.20,2.35,glassDark,sash,.36)
 for(let px of [15.80,20.15])B(px,8.12,.36,.52,.34,3.89,0x7c8386,stone)
 ac(17.08,9.02,8.95);ac(19.12,9.02,4.85)
 // R2a & R2b 四层灰橄榄格栅窗（对照实拍中右四层特殊窗格）
 B(18.1,7.68,13.05,3.90,.22,3.15,glassLouver,screenWall)
 B(22.4,7.68,13.05,3.45,.22,3.15,glassLouver,screenWall)
 for(let px of [15.80,20.25,24.45])B(px,8.12,12.74,.44,.48,3.91,pierGrey,stone)
 ac(18.2,8.48,12.74);ac(22.5,8.48,12.74)
 // R2b 退凹白槽内侧窄窗与一层暗窗
 B(21.15,7.78,4.85,.95,.20,2.70,glassDark,sash,.32)
 B(21.15,7.78,8.95,.95,.20,2.75,glassDark,sash,.44)
 B(22.4,7.86,1.15,2.80,.20,2.35,glassDark,sash,.28)
 // R2c (x+24.4..+29.8)
 for(let sy of [4.25,8.22,12.24])B(27.1,9.00,sy,5.4,.44,.38,wallWhite,cornice)
 for(let px of [24.65,26.25,27.95,29.55])B(px,8.96,4.25,.48,.36,8.35,wallWhite,stone)
 for(let [idx,wx] of [25.45,27.10,28.75].entries()){
  B(wx,8.85,4.85,1.10,.20,2.65,glassDark,sash,winV(idx+25,2))
  B(wx,8.85,8.95,1.10,.20,2.70,glassDark,sash,winV(idx+25,3))
 }
 for(let sy of [4.72,8.82])B(27.1,9.02,sy,5.00,.26,.13,eaveWhite,cornice)
 B(27.1,8.05,1.15,4.10,.20,2.35,glassDark,sash,.42)
 for(let px of [24.65,29.55])B(px,8.12,.36,.48,.34,3.89,0x7c8386,stone)
 for(let ax of [25.45,28.75])ac(ax,9.02,8.95)
 ac(27.10,9.02,4.85)
 // 地面右下角小型配电/门卫白箱（实拍可见细节）
 B(28.3,8.55,0,1.65,1.10,2.10,wallWhite,stone)
 B(28.3,8.55,2.10,1.82,1.26,.22,plinthGrey,roof)
 B(28.3,9.12,.12,.82,.06,1.72,0x5a6368)
 // R2c 四层双跨蓝灰长窗
 for(let [idx,wx] of [25.80,28.50].entries()){
  B(wx,7.68,13.05,2.30,.22,3.15,glassTop,curtain,winV(idx+29,4))
 }
 for(let px of [27.15,29.60])B(px,8.12,12.74,.42,.48,3.91,pierGrey,stone)
 for(let ax of [25.9,28.6])ac(ax,8.48,12.74)

 // 7. 北向背立面 (-z，局部旋转 PI 使空调外机与窗框朝北外侧，lx = -wx)
 at(0,-8.8,PI,()=>{
  // 左右翼横向腰线与四层北露台压顶
  for(let sy of [4.25,8.22,12.24]){
   B(16.5,.16,sy,39.0,.36,.34,wallWhite,cornice)
   B(-18.2,.16,sy,23.2,.36,.34,wallWhite,cornice)
  }
  B(16.4,-.36,12.60,32.4,.88,.14,eaveWhite,cornice)
  B(-18.2,-.36,12.60,23.2,.88,.14,eaveWhite,cornice)
  // 东侧对应西翼的10跨背面窗格与竖肋 (lx 0.2..32.6 对应 wx -0.2..-32.6)
  for(let i=0;i<=10;i++){
   let px=.2+i*3.24
   B(px,.14,4.25,.54,.30,8.35,wallWhite,stone)
   B(px,-.36,12.74,.40,.42,3.91,pierGrey,stone)
  }
  for(let i=0;i<10;i++){
   let cx=.2+(i+.5)*3.24
   B(cx,.06,4.85,2.46,.20,2.60,glassDark,sash,winV(i+3,2))
   B(cx,.06,8.95,2.46,.20,2.65,glassDark,sash,winV(i+3,3))
   B(cx,-.72,13.05,2.70,.22,3.10,glassTop,curtain,winV(i+3,4))
   if(i!==4&&i!==5)B(cx,-.22,1.15,2.30,.20,2.30,glassDark,sash,winV(i+3,1))
  }
  // 北侧两处齐平端跨窗 (wx -34.3 -> lx 34.3, wx 1.4 -> lx -1.4)
  for(let bx of [34.3,-1.4]){
   B(bx,.06,4.85,2.15,.20,2.60,glassDark,sash,.30)
   B(bx,.06,8.95,2.15,.20,2.65,glassDark,sash,.38)
   B(bx,.06,13.15,2.15,.20,2.70,glassTop,sash,.44)
  }
  // 北侧后勤次入口与小雨棚 (wx -16.4 -> lx 16.4)
  B(16.4,-.18,.10,4.2,.24,3.15,glassLobby,curtain,.55)
  B(16.4,.62,3.30,5.2,1.55,.26,canopyDark,cornice)
  B(16.4,.62,3.56,5.28,1.62,.08,0x667078,roof)
  for(let i=0;i<10;i+=2){
   ac(.2+(i+.5)*3.24,-.12,12.74)
   ac(.2+(i+.5)*3.24,.22,8.95)
  }
  // 背面楼梯间灰绿竖带 (wx 4.8 -> lx -4.8，面在 lz 0.45)
  B(-4.8,.52,3.80,1.72,.24,11.90,glassDark,curtain,.48)
  for(let sy of [6.8,9.8,12.8])B(-4.8,.62,sy,1.84,.12,.22,wallShade)
  B(-4.8,.52,.10,2.2,.22,3.05,glassLobby,curtain,.58)
  B(-4.8,1.15,3.22,3.2,1.35,.24,towerCap,cornice)
  // 背面东半翼 6 跨窗格 (wx 6.6..29.8 -> lx -29.8..-6.6)
  for(let i=0;i<=6;i++){
   let px=-6.6-i*3.86
   B(px,.14,4.25,.52,.30,8.35,wallWhite,stone)
   B(px,-.36,12.74,.40,.42,3.91,pierGrey,stone)
  }
  for(let i=0;i<6;i++){
   let cx=-6.6-(i+.5)*3.86
   B(cx,-.22,1.15,2.80,.20,2.30,glassDark,sash,winV(i+20,1))
   B(cx,.06,4.85,2.95,.20,2.60,glassDark,sash,winV(i+20,2))
   B(cx,.06,8.95,2.95,.20,2.65,glassDark,sash,winV(i+20,3))
   B(cx,-.72,13.05,3.20,.22,3.10,glassTop,curtain,winV(i+20,4))
   if(i%2===0){ac(cx,-.12,12.74);ac(cx,.22,8.95)}
  }
  // 背面最东角四层小窗 (wx 33.7 -> lx -33.7)
  for(let j=0;j<4;j++)B(-33.7,.06,1.15+j*4.0,1.75,.20,2.35,j===3?glassTop:glassDark,sash,winV(31,j))
  for(let sy of [4.25,8.22])B(-33.7,.14,sy,4.4,.32,.26,wallWhite,cornice)
 })

 // 8. 东西山墙 (x±36) 及白色阶梯三角形山花 + 山花通风竖窗
 const roofN=9,roofY0=16.95,roofStepH=.36,roofHd0=9.60,roofDz=.98,roofStripD=1.26
 // 西山墙 (x = -36，白灰墙面 + 走廊叠窗 + 侧门 + 落水管)
 at(-36.0,0,-H,()=>{
  for(let j=0;j<4;j++){
   let wy=1.15+j*3.95
   B(-3.4,.06,wy,1.65,.20,2.30,j===3?glassTop:glassDark,sash,winV(40,j))
   B(3.4,.06,wy,1.65,.20,2.30,j===3?glassTop:glassDark,sash,winV(41,j))
  }
  for(let sy of [4.25,8.22,12.24,16.36])B(0,.14,sy,17.6,.30,.28,wallWhite,cornice)
  B(0,.06,.10,2.1,.22,2.95,0x445058,sash,.35)
  B(0,.60,3.10,3.0,1.15,.22,plinthGrey,cornice)
  for(let j=1;j<4;j++)ac(-5.6,.22,1.15+j*3.95)
  for(let dx of [-8.15,7.80])B(dx,.16,.45,.14,.14,16.20,trimGrey)
  for(let i=0;i<roofN;i++){
   let gy=roofY0+i*roofStepH,gw=2*(roofHd0-i*roofDz-roofStripD)
   B(0,-.25,gy,gw,.50,roofStepH+.008,wallWhite,stone)
  }
  B(0,.06,17.55,1.15,.22,1.85,0x3c454d,screenWall)
 })
 // 东山墙 (x = +36，前半幅暗灰实墙呼应正立面，后半幅白墙叠窗，上部白色山花)
 at(36.0,0,H,()=>{
  for(let j=0;j<4;j++){
   let wy=1.15+j*3.95
   B(4.6,.06,wy,2.10,.20,2.35,j===3?glassTop:glassDark,sash,winV(45,j))
   B(4.6,.16,wy-.14,2.24,.24,.12,eaveWhite,cornice)
  }
  for(let j=1;j<3;j++)ac(2.4,.22,1.15+j*3.95)
  B(.80,.10,.45,.16,.18,12.15,0x42484e)
  for(let dx of [-8.15,7.80])B(dx,.16,.45,.14,.14,16.20,trimGrey)
  for(let i=0;i<roofN;i++){
   let gy=roofY0+i*roofStepH,gw=2*(roofHd0-i*roofDz-roofStripD)
   B(0,-.25,gy,gw,.50,roofStepH+.008,wallWhite,stone)
  }
  B(0,.06,17.55,1.15,.22,1.85,0x3c454d,screenWall)
 })

 // 9. 青灰长双坡连贯屋顶（檐口高约16.8，屋脊高20.5，前坡下4阶绕开灰绿竖带无穿插）
 // 檐口封板与白色挑檐底板 (y16.65..16.95，宽73.6，深19.32，分块无缝无重叠)
 B(-16.905,9.55,16.65,39.79,.22,.30,eaveWhite,cornice)
 B(21.705,9.55,16.65,30.19,.22,.30,eaveWhite,cornice)
 B(0,-9.55,16.65,73.60,.22,.30,eaveWhite,cornice)
 B(-16.905,0,16.65,39.79,18.88,.28,eaveWhite,cornice)
 B(21.705,0,16.65,30.19,18.88,.28,eaveWhite,cornice)
 B(4.80,-2.03,16.65,3.62,14.82,.28,eaveWhite,cornice)
 // 9级双坡青灰瓦屋面 (pantile=13, v=0)
 for(let i=0;i<roofN;i++){
  let ry=roofY0+i*roofStepH+.005
  let hd=roofHd0-i*roofDz
  let zc=hd-roofStripD*.5
  let tc=tint(roofTile,.95+i*.022)
  let rh=roofStepH+.14
  // 北坡连贯通长
  B(0,-zc,ry,73.60,roofStripD,rh,tc,pantile,0)
  // 南坡：下4阶绕开灰绿竖带 (x3..6.6)，上5阶越过竖带顶帽连贯通长
  if(i<4){
   B(-16.905,zc,ry,39.79,roofStripD,rh,tc,pantile,0)
   B(21.705,zc,ry,30.19,roofStripD,rh,tc,pantile,0)
  }else{
   B(0,zc,ry,73.60,roofStripD,rh,tc,pantile,0)
  }
 }
 // 屋脊压顶（顶高 20.50，可积雪）
 B(0,0,20.19,73.76,1.24,.31,roofRidge,roof)
 // 北坡两处低矮设备采光排风小箱
 for(let vx of [-18.0,16.5]){
  B(vx,-3.6,18.55,3.2,2.2,.72,0x7d848b,cornice)
  B(vx,-3.6,19.27,3.34,2.34,.12,roofRidge,roof)
 }
}

// 阳澄湖生活区北面的折角服务楼。平屋面沿外缘折进，中间留出通往内院的通廊。
function yServiceHouse(){
 const white=0xf1f1ed,grey=0x696f75,glass=0x304450
 function piece(x,z,a,w,d,ht,wing){
  at(x,z,a,()=>{
   cover(0,0,w,d)
   B(0,0,0,w,d,.43,0x8d8b86,stone)
   B(0,0,.43,w,d,ht-.43,white,stone)
   B(0,0,ht,w+.31,d+.31,.32,0x8e9192,cornice)
   B(0,0,ht+.31,w-.29,d-.36,.14,0xd4cbbb,roof)
   for(let s of duo){
    B(0,s*(d*.5-.03),ht+.24,w,.29,.71,white,stone)
    B(s*(w*.5-.05),0,ht+.23,.28,d-.36,.73,white,stone)
    B(0,s*d*.5,ht+.95,w+.24,.31,.126,grey,cornice)
    B(s*w*.5,0,ht+.96,.31,d-.31,.13,grey,cornice)
   }
   edges(w,d,(l,side)=>{
    if(side%2&&(wing||side===1))return
    const slots=round(l/(side===2&&!wing?2.47:3.74))
    lineOf(slots,l-1.42,(u,sw,i)=>{
     if(side===2&&!wing){
      B(u,.053,.66,sw*.46,.158,ht-1.85,glass,curtain,.137+.131*(i%4))
      for(let y of [3.82,7.607])B(u,.127,y,sw*.49,.132,.19,0x7f8180,cornice)
     }else{
      for(let j=0;j<3;j++)B(u,.07,1.19+3.58*j,sw*(wing?.57:.68),.19,1.87,glass,sash,.14+.12*((i*7+j*3)%6))
     }
    })
   })
   B(0,-.74,ht+.46,w-2,.105,.106,0x706661)
   for(let i=-1;i<=1;i++)B(i*w*.33,-.81,ht+.47,.23,.24,.56,0x706963)
  })
 }
 piece(-14.25,-1.9,0,16.7,10.2,11.1,false)
 piece(4.31,-1.64,-.04,20.63,10.66,11.17,false)
 piece(15.5,1.44,-.591,14.33,10,11.215,false)
 piece(-.03,6.45,0,15.11,7.3,10.992,true)
 B(-5.75,-7.44,0,3.14,2.51,12.2,0x727e88,stone)
 B(-5.75,-8.73,.58,1.71,.18,10.91,glass,curtain,.35)
 B(-5.75,-7.44,12.2,3.36,2.64,.28,white,6)
 // 入口一跨撤去实墙，连廊抬高
 B(-15,6.62,4.27,14.91,7.42,6.52,white,stone)
 B(-15,6.62,10.79,15.1,7.65,.51,grey,6)
 for(let j=0;j<2;j++)for(let i=0;i<4;i++)B(-19.83+3.23*i,10.37,4.87+j*3.04,2.01,.16,1.91,glass,sash,.42)
 for(let x of [-21.76,-8.25])B(x,8.94,0,.64,.67,4.291,white,stone)
 at(-15,3.27,0,()=>{
  B(0,.075,.07,8,.236,3.93,glass,curtain,.44)
  for(let i=-1;i<=1;i++)B(i*1.47,.248,.07,.126,.169,3.88,0xceccc4)
  B(0,1.14,0,9.3,2.43,.16,0xb5aca0,stone)
 })
}

// 一、二教之间的树阵与七块椭圆花坛。轴线在草坪前分流，到图书馆台阶前汇合。
function yParterre(){
 reserve(-102,-6,87,39)
 rect(-100,-6,86,33,'#d7cbb7',0,1.1)
 for(let i=-6;i<7;i++)rect(-100+i*6.257,-6,.158,32,'#bda994')
 for(let i=-2;i<3;i++)rect(-100,-6+i*6.4,85.5,.16,'#bba68f')
 patch(-92,-6,50.12,26.62,'#89ab55',0,.5)
 let border=[]
 for(let i=0;i<=6;i++){
  let x=-113.25+i*7.1,z=-6+(i%2?7:-7)
  border.push([x,z])
  fill(oval(x,z,2.79,4.12),'#5f8a3f')
  fill(oval(x,z,2.41,3.73),'#8d4344')
  for(let j=-2;j<=2;j++){
   let d=4.51-Math.abs(j)*.33
   B(x,z+j*1.28,.05,d,1.31,.73-.049*Math.abs(j),j%2?0x8f4441:0x9a5145,0)
  }
 }
 track(border.map(([x,z])=>[x,-12-z]),1.362,'#aec763')
 for(let x of [-135.5,-122])for(let i=-2;i<=2;i++){
  let z=-6+i*5.88
  if(!i)continue
  B(x,z,.083,3.25,3.23,.39,0x898266,stone)
  B(x,z,.443,2.88,2.86,.19,0x638330)
  tree(x,z,6.54,.315)
 }
 for(let s of duo)for(let j=0;j<6;j++)tree(-113+j*8.58,-6+s*15.45,5.77,.446)
 // 靠十字路口的景石
 at(-131.4,-6,H,()=>{
  B(0,0,0,12.36,3.96,.37,0x787866,stone)
  B(.21,.25,.37,10.44,2.54,1.13,0x9a7752,stone)
  B(-.14,.12,1.5,9.57,2.22,1.16,0xa87c56,stone)
  B(-1.17,.08,2.66,5.8,1.78,.47,0xac835a,stone)
  B(1.57,.25,3.13,1.28,1.5,.49,0xac835a,stone)
 })
}

// 阳澄湖校区实验楼双庭院组团：冶金楼(south=false) 与 机电学院实验楼(south=true)

function yLabCourts(south){
 const F=3.8,h1=F,h2=F*2,h3=F*3,h4=F*4
 // 实景配色：白墙、灰石勒脚、灰褐楼梯间、低层深窗、顶层灰绿窗带、深灰坡顶
 const colWall=0xf2f1eb,colShade=0xe6e4dc,colTrim=0xf7f6f0,colPlinth=0x7a7f84
 const colStair=0x736d65,colStairDark=0x5b564f
 const colWin=0x2d4452,colTopGlass=0x466561,colBridge=0x39535f,colSky=0x5e7e8c
 const colRoof=0x333840,colRidge=0x484e57,colTer=0xd5d1c6,colDeck=0x8d9195,colLouver=0x3c434a

 function litV(seed,idx,fl){
  return .16+((seed*13+idx*7+fl*5+(south?4:1))%11)*.062
 }

 // 东西向人字坡屋顶段（脊沿local X，坡沿local Z，pantile 纹理方向 v=0）
 function drawGableSeg(x0,x1,zC,dW,yBase,rise,ovL,ovR,capW,capE){
  const steps=6,dz=rise/steps,ovZ=.54
  const wBody=x1-x0,xMid=(x0+x1)*.5
  const wRoof=wBody+ovL+ovR,xRoof=xMid+(ovR-ovL)*.5
  for(let i=0;i<steps;i++){
   const t=(i+.34)/steps,dCore=dW*(1-t),y=yBase+i*dz
   // 内部白色三角形山墙实心层
   B(xMid,zC,y,wBody-.04,dCore,dz+.018,colWall,stone)
   // 南北双坡深灰屋面瓦阶（略挑出于山墙，v=0 瓦垄沿Z顺坡向下）
   const zSpan=(dW*.5+ovZ)*(1-i/steps),zInner=(dW*.5+ovZ)*(1-(i+1)/steps)
   const stripD=max(.58,zSpan-zInner+.34),zOff=(zSpan+zInner)*.5
   const cStep=tint(colRoof,.96+i*.024+(i%2)*.015)
   for(let s of duo){
    B(xRoof,zC+s*zOff,y+.04,wRoof,stripD,dz+.12,cStep,pantile,0)
   }
  }
  // 屋脊压顶（roof=5 可积雪）
  B(xRoof,zC,yBase+rise+.04,wRoof+.06,.92,.44,colRidge,roof)
  // 暴露山墙三角顶部的深色百叶窗槽
  if(capW)B(x0-.03,zC,yBase+.85,.12,1.65,1.45,colLouver,screenWall)
  if(capE)B(x1+.03,zC,yBase+.85,.12,1.65,1.45,colLouver,screenWall)
 }

 // 半缺口坡屋顶段：外侧延续深灰坡顶，内庭院侧切出明亮露台（错位平台）
 function drawHalfNotchSeg(x0,x1,zC,dW,yBase,rise,courtDir){
  const steps=6,dz=rise/steps,ovZ=.54,outDir=-courtDir
  const wSeg=x1-x0,xMid=(x0+x1)*.5
  for(let i=0;i<steps;i++){
   const t=(i+.34)/steps,halfOut=dW*.5*(1-t),y=yBase+i*dz
   // 外侧半坡白墙芯
   B(xMid,zC+outDir*(halfOut*.5),y,wSeg-.04,halfOut,dz+.018,colWall,stone)
   // 外侧深灰瓦坡（v=0 瓦垄顺Z坡向）
   const zSpan=(dW*.5+ovZ)*(1-i/steps),zInner=(dW*.5+ovZ)*(1-(i+1)/steps)
   const stripD=max(.58,zSpan-zInner+.34),zOff=(zSpan+zInner)*.5
   const cStep=tint(colRoof,.96+i*.024+(i%2)*.015)
   B(xMid,zC+outDir*zOff,y+.04,wSeg,stripD,dz+.12,cStep,pantile,0)
  }
  // 脊线收口墙与压顶
  B(xMid,zC,yBase+rise+.04,wSeg,.84,.44,colRidge,roof)
  B(xMid,zC+courtDir*.24,yBase,wSeg-.08,.36,rise+.04,colShade,stone)
  // 面向露台的高窗带
  B(xMid,zC+courtDir*.45,yBase+.85,wSeg-1.4,.12,1.95,colTopGlass,curtain,litV(9,2,4))
  // 庭院侧明亮露台地坪与白色女儿墙
  const terD=dW*.5-.46,zTer=zC+courtDir*(dW*.25+.18)
  B(xMid,zTer,yBase+.02,wSeg-.16,terD,.18,colTer,roof)
  B(xMid,zC+courtDir*(dW*.5-.16),yBase+.04,wSeg-.04,.34,.82,colTrim,cornice)
  B(xMid,zC+courtDir*(dW*.5-.16),yBase+.86,wSeg,.38,.12,colTrim,roof)
 }

 // 平顶缺口露台段（无坡屋顶，保留白色女儿墙、地坪及屋面楼梯间/采光构架）
 function drawFlatTerraceSeg(x0,x1,zC,dW,yBase,hasHatch,endW,endE){
  const wSeg=x1-x0,xMid=(x0+x1)*.5
  B(xMid,zC,yBase+.02,wSeg-.16,dW-.36,.18,colTer,roof)
  for(let s of duo){
   B(xMid,zC+s*(dW*.5-.16),yBase+.04,wSeg-.04,.34,.84,colTrim,cornice)
   B(xMid,zC+s*(dW*.5-.16),yBase+.88,wSeg,.38,.12,colTrim,roof)
  }
  if(endW)B(x0+.18,zC,yBase+.04,.34,dW-.32,.84,colTrim,cornice)
  if(endE)B(x1-.18,zC,yBase+.04,.34,dW-.32,.84,colTrim,cornice)
  if(hasHatch){
   const hw=min(3.8,wSeg*.44),hd=min(4.2,dW*.42)
   B(xMid-(endE?.6:0),zC,yBase+.20,hw,hd,1.85,colShade,stone)
   B(xMid-(endE?.6:0),zC,yBase+2.05,hw+.36,hd+.36,.22,colTrim,roof)
  }
 }

 // 灰褐竖向楼梯间（略凸出于白墙，贯通四层并带竖向采光窗与首层雨棚）
 function drawStairCore(x,zFace,dir,seed){
  const cw=3.6,proj=.46,zMid=zFace+dir*(proj*.5)
  B(x,zMid,0,cw,proj+.30,h4+.55,colStair,stone)
  B(x,zMid,h4+.55,cw+.22,proj+.42,.18,colStairDark,roof)
  // 竖向楼梯间玻璃幕墙
  B(x,zFace+dir*(proj+.05),h1+.35,cw*.52,.14,h4-h1-.85,colBridge,curtain,litV(seed,3,2))
  // 休息平台水平压条
  for(let fl=1;fl<4;fl++){
   B(x,zFace+dir*(proj+.10),fl*F-.12,cw*.66,.16,.38,colStairDark,cornice)
  }
  // 首层凹入入口门洞与小雨棚（退于墙面，不占外部通道）
  B(x,zFace+dir*(proj+.04),.06,2.2,.14,3.10,colWin,curtain,.68)
  B(x,zFace+dir*(proj+.56),3.28,3.2,1.10,.24,colTrim,cornice)
  B(x,zFace+dir*(proj+.56),3.52,3.28,1.16,.08,colDeck,roof)
 }

 // 东西山墙立面：非对称灰褐凹阳台/楼梯竖槽 + 侧窗
 function drawGableEnd(xFace,zC,dW,dir,balcSide,seed){
  const bz=zC+balcSide*(dW*.27),bw=2.85,wz=zC-balcSide*(dW*.22)
  // 灰褐竖向凹槽框与两侧竖翼
  B(xFace+dir*.08,bz,.55,.22,bw,h4-.60,colStair,stone)
  for(let s of duo){
   B(xFace+dir*.18,bz+s*(bw*.47),.55,.32,.26,h4-.60,colStairDark,stone)
  }
  // 凹槽内深色玻璃与层间栏板
  B(xFace+dir*.14,bz,1.10,.10,bw-.56,h4-1.50,colWin,sash,litV(seed,1,3))
  for(let fl=1;fl<4;fl++){
   B(xFace+dir*.24,bz,fl*F-.14,.28,bw-.18,.92,colTrim,cornice)
  }
  // 另一侧简洁白墙小窗（2-4层）
  for(let fl=1;fl<4;fl++){
   B(xFace+dir*.06,wz,fl*F+1.05,.14,1.65,1.85,colWin,sash,litV(seed,fl,fl))
  }
 }

 // 单栋东西向长翼（4层：低层深窗 + 顶层通长灰绿窗带带白柱 + 错位平台 + 缺口坡顶）
 function drawWing(cfg){
  const {x0,x1,zC,dW,courtDir,roofs,stairs,balcEnd,midPlat,seed}=cfg
  const w=x1-x0,xMid=(x0+x1)*.5
  // 1. 地面主体树障覆盖（仅覆盖楼翼占地，留空庭院）
  cover(xMid,zC,w+.4,dW+.4)

  // 2. 勒脚 + 低三层白墙芯 + 三四层挑出腰线 + 四层退凹窗芯 + 挑檐梁
  B(xMid,zC,0,w+.24,dW+.24,.56,colPlinth,stone)
  B(xMid,zC,.56,w,dW,h3-.56,colWall,stone)
  B(xMid,zC,h3-.16,w+.72,dW+.76,.34,colTrim,cornice)
  // 四层仅南北向内收，保留东西山墙完整平面，使外圈白柱与通长灰绿窗带形成真实进深阴影
  B(xMid,zC,h3+.18,w,dW-.68,F-.36,colShade,stone)
  B(xMid,zC,h4-.18,w+.76,dW+.82,.36,colTrim,cornice)

  // 3. 南北长立面：低层3层深窗（外挑白墙柱+水平窗台梁围合真凹窗）+ 顶层灰绿通长窗带带白柱
  const nPiers=max(7,round(w/4.25)),nCols=max(8,round(w/3.65))
  for(let s of duo){
   const zFace=zC+s*(dW*.5)
   // 低三层：每层3段深窗（sash=14，不同v值错落夜灯）+ 挑出水平白腰带
   for(let fl=0;fl<3;fl++){
    const wy=fl*F+(fl===0?1.08:.98),wh=fl===0?2.15:2.12
    const segW=(w-1.6)/3
    for(let k=0;k<3;k++){
     const sx=x0+.8+(k+.5)*segW
     B(sx,zFace+s*.05,wy,segW-.36,.12,wh,colWin,sash,litV(seed+s,k,fl))
    }
    // 挑出窗台/层间白墙带（比玻璃突出0.22m，形成深窗阴影）
    const sy=fl===0?.56:fl*F-.12,sh=fl===0?.54:1.08
    B(xMid,zFace+s*.13,sy,w+.10,.26,sh,colWall,stone)
   }
   // 低三层竖向白墙肋（再比腰带突出0.04m，杜绝共面闪烁）
   for(let i=0;i<=nPiers;i++){
    const px=x0+.45+(w-.9)*i/nPiers
    B(px,zFace+s*.16,.56,.58,.32,h3-.70,colTrim,stone)
   }
   // 少量空调外机沿立面规整排列
   for(let k of [.22,.76]){
    const ax=x0+w*k
    for(let fl=1;fl<3;fl++){
     B(ax,zFace+s*.36,fl*F+.56,.88,.42,.62,0xeeece4,condenser)
    }
   }
   // 顶层（4层）通长灰绿窗带（curtain=15）与前排白柱
   const topW=(w-1.0)/3
   for(let k=0;k<3;k++){
    const sx=x0+.5+(k+.5)*topW
    B(sx,zFace-s*.28,h3+.32,topW-.08,.16,F-.66,colTopGlass,curtain,litV(seed+3,k,4))
   }
   // 顶层窗带白柱列（独立立于窗带前方0.38m处，真实投影与近景层次）
   for(let i=0;i<=nCols;i++){
    const cx=x0+.32+(w-.64)*i/nCols
    B(cx,zFace+s*.11,h3+.18,.34,.32,F-.36,colTrim,stone)
   }
   // 顶层通长白窗台栏杆线
   B(xMid,zFace-s*.06,h3+.18,w-.30,.24,.56,colTrim,cornice)
  }

  // 4. 长翼中间错位挑出平台（3-4层庭院侧退台/外挑景廊，打破单调矩形）
  if(midPlat){
   const [mx0,mx1]=midPlat,mw=mx1-mx0,mx=(mx0+mx1)*.5
   const zP=zC+courtDir*(dW*.5+.68)
   // 三层底板与四层挑板 + 白色栏板与侧端短柱
   B(mx,zP,h2-.12,mw,1.36,.28,colTrim,cornice)
   B(mx,zP+courtDir*.56,h2+.16,mw,.22,.96,colTrim,cornice)
   B(mx,zP,h3-.16,mw,1.36,.32,colTrim,cornice)
   B(mx,zP+courtDir*.56,h3+.16,mw,.22,.98,colTrim,cornice)
   for(let s of duo)B(mx+s*(mw*.48),zP+courtDir*.44,h2+.14,.28,.32,F*2-.32,colTrim,stone)
  }

  // 5. 灰褐竖向楼梯间与东西山墙处理
  for(let st of stairs){
   drawStairCore(st.x,zC+st.dir*(dW*.5),st.dir,seed+st.dir*2)
  }
  drawGableEnd(x0,zC,dW,-1,balcEnd[0],seed+1)
  drawGableEnd(x1,zC,dW,1,balcEnd[1],seed+2)

  // 6. 屋顶组合（人字坡屋顶 + 缺口露台 + 半缺口露台）
  for(let r of roofs){
   if(r.t==='gable')drawGableSeg(r.a,r.b,zC,dW,h4+.18,3.85,r.ovL,r.ovR,r.capW,r.capE)
   else if(r.t==='half')drawHalfNotchSeg(r.a,r.b,zC,dW,h4+.18,3.85,courtDir)
   else drawFlatTerraceSeg(r.a,r.b,zC,dW,h4+.18,r.hatch,r.endW,r.endE)
  }
 }

 // 西端内缩架空连廊（首层完全架空通透可行走，2-3层白框玻璃廊+平屋顶）
 function drawWestBridge(xC,wB,courtHalf){
  const len=courtHalf*2
  // 仅轻度覆盖桥身正下方，防止高树穿刺桥板，不阻塞行走且不遮蔽内庭院
  cover(xC,0,wB-.2,len-.4,0,.38)
  // 首层架空柱（靠两翼端柱 + 居中留宽通道的两对细白柱）
  const colZs=south?[-courtHalf+.55,-4.5,4.5,courtHalf-.55]:[-courtHalf+.55,-3.6,3.6,courtHalf-.55]
  for(let cz of colZs){
   for(let s of duo)B(xC+s*(wB*.38),cz,0,.44,.44,h1+.10,colTrim,stone)
  }
  // 桥底吊顶与两盏暖光筒灯
  B(xC,0,h1-.10,wB,len,.36,colShade,cornice)
  for(let lz of [-2.4,2.4])B(xC,lz,h1-.16,.44,.44,.06,0xfff0c8,bulb,.85)
  // 二三层结构楼板、屋面板与可积雪屋面
  B(xC,0,h2-.12,wB+.18,len,.28,colTrim,cornice)
  B(xC,0,h3-.16,wB+.28,len,.32,colTrim,cornice)
  B(xC,0,h3+.16,wB-.40,len-.20,.14,colDeck,roof)
  // 二三层内退通长玻璃窗带与外圈白柱/女儿墙
  for(let s of duo){
   const xf=xC+s*(wB*.5)
   B(xf-s*.22,0,h1+.96,.14,len-.36,F-1.10,colBridge,curtain,litV(5,1,2))
   B(xf-s*.22,0,h2+.96,.14,len-.36,F-1.10,colBridge,curtain,litV(5,2,3))
   // 2-3层水平栏板
   B(xf-s*.06,0,h1+.26,.22,len-.10,.76,colTrim,cornice)
   B(xf-s*.06,0,h2+.16,.22,len-.10,.82,colTrim,cornice)
   // 屋顶女儿墙与压顶
   B(xf-s*.08,0,h3+.16,.28,len,.68,colTrim,cornice)
   B(xf-s*.08,0,h3+.84,.32,len,.10,colTrim,roof)
   // 竖向白色连廊框架柱
   const nCol=south?7:5
   for(let i=0;i<=nCol;i++){
    const cz=-courtHalf+.45+(len-.9)*i/nCol
    B(xf-s*.02,cz,h1+.18,.28,.32,h3-h1-.32,colTrim,stone)
   }
  }
 }

 // 东端低层有顶连廊 + 屋顶平台与中央采光天井（首层中央开敞门洞与天井上下贯通，可行走）
 function drawEastCorridor(xC,wC,courtHalf,portalH){
  const len=courtHalf*2,barW=2.35,flankD=courtHalf-portalH
  const linkD=flankD,wellW=wC-barW*2,wellD=portalH*2

  // 地面树障覆盖：南北两侧实墙翼全覆盖，中间门洞天井仅轻度避树
  for(let s of duo){
   cover(xC,s*(portalH+flankD*.5),wC+.3,flankD)
  }
  cover(xC,0,wC-.2,portalH*2,0,.35)

  // 1. 首层南北两侧体块（留空 z∈[-portalH, +portalH] 作东西向通透步行通道）
  for(let s of duo){
   const fz=s*(portalH+flankD*.5)
   B(xC,fz,0,wC+.16,flankD+.10,.52,colPlinth,stone)
   B(xC,fz,.52,wC,flankD,h1-.52,colWall,stone)
   // 东西两面首层窗
   for(let xs of duo){
    B(xC+xs*(wC*.5+.04),fz,1.08,.12,flankD-1.1,2.05,colWin,sash,litV(7,s+2,1))
   }
  }
  // 门洞四个转角柱与顶部灯光（中间通道全敞开）
  for(let xs of duo)for(let zs of duo){
   B(xC+xs*(wC*.5-.35),zs*(portalH-.24),0,.48,.48,h1+.04,colTrim,stone)
  }
  for(let xs of duo){
   B(xC+xs*(wC*.5-barW*.5),0,h1-.14,barW,portalH*2,.28,colShade,cornice)
   B(xC+xs*(wC*.5-barW*.5),0,h1-.20,.46,.46,.06,0xfff0c8,bulb,.85)
  }

  // 2. 二三层回字形廊体（东西双廊 + 南北连段，合围中央天井）
  for(let xs of duo){
   const bx=xC+xs*(wC*.5-barW*.5),xf=xC+xs*(wC*.5)
   // 东西廊楼板与屋顶挑檐
   B(bx,0,h1-.06,barW+.12,len,.24,colTrim,cornice)
   B(bx,0,h2-.12,barW+.14,len,.26,colTrim,cornice)
   B(bx,0,h3-.16,barW+.24,len,.32,colTrim,cornice)
   // 内侧临天井白墙与玻璃窗
   B(xC+xs*(wellW*.5+.14),0,h1+.18,.28,wellD+.2,h3-h1-.34,colShade,stone)
   B(xC+xs*(wellW*.5-.02),0,h1+.95,.10,wellD-.8,h3-h1-1.6,colBridge,curtain,litV(8,xs+2,2))
   // 外侧（面向庭院及东侧道路）2-3层窗带与栏板
   B(xf-xs*.20,0,h1+.96,.14,len-.40,F-1.10,colBridge,curtain,litV(8,xs+3,2))
   B(xf-xs*.20,0,h2+.96,.14,len-.40,F-1.10,colBridge,curtain,litV(8,xs+4,3))
   B(xf-xs*.06,0,h1+.20,.22,len-.10,.80,colTrim,cornice)
   B(xf-xs*.06,0,h2+.14,.22,len-.10,.84,colTrim,cornice)
   // 外侧竖向白柱
   const nEC=south?7:5
   for(let i=0;i<=nEC;i++){
    const cz=-courtHalf+.45+(len-.9)*i/nEC
    B(xf-xs*.02,cz,h1+.14,.28,.34,h3-h1-.30,colTrim,stone)
   }
  }
  // 南北端连段封闭天井南北两侧
  for(let zs of duo){
   const lz=zs*(courtHalf-linkD*.5)
   B(xC,lz,h1+.10,wellW+.12,linkD,h3-h1-.26,colWall,stone)
   B(xC,zs*(wellD*.5-.02),h1+1.05,wellW-.6,.12,h3-h1-1.7,colWin,sash,litV(6,zs+2,3))
  }

  // 3. 屋顶大平台（淡石地坪+白女儿墙）与中央采光天井
  for(let xs of duo){
   const bx=xC+xs*(wC*.5-barW*.5)
   B(bx,0,h3+.16,barW-.20,len-.20,.16,colTer,roof)
   B(xC+xs*(wC*.5-.16),0,h3+.16,.32,len,.72,colTrim,cornice)
   B(xC+xs*(wC*.5-.16),0,h3+.88,.36,len,.10,colTrim,roof)
   // 天井内圈矮女儿墙
   B(xC+xs*(wellW*.5+.14),0,h3+.16,.28,wellD+.56,.54,colTrim,cornice)
  }
  for(let zs of duo){
   const lz=zs*(courtHalf-linkD*.5)
   B(xC,lz,h3+.16,wellW+.10,linkD-.20,.16,colTer,roof)
   B(xC,zs*(wellD*.5+.14),h3+.16,wellW+.56,.28,.54,colTrim,cornice)
  }
  // 天井采光顶玻璃与白色十字肋格（纵脊略高0.03m避免交叉共面）
  B(xC,0,h3+.56,wellW+.16,wellD+.16,.12,colSky,curtain,.32)
  B(xC,0,h3+.69,.20,wellD+.36,.16,colTrim,roof)
  const nRibs=south?5:3
  for(let i=0;i<=nRibs;i++){
   const rz=-wellD*.5+wellD*i/nRibs
   B(xC,rz,h3+.68,wellW+.36,.18,.13,colTrim,roof)
  }
 }

 // 组团参数：北组(冶金楼 52x36) vs 南组(机电学院实验楼 42x46，庭院更宽敞)
 if(!south){
  // 北组：冶金楼（两翼东西微错位，总宽<=51.8，总深<=35.6）
  const dW=10.2,zN=-12.2,zS=12.2,courtHalf=zS-dW*.5
  drawWing({
   x0:-25.0,x1:21.4,zC:zN,dW,courtDir:1,seed:1,
   balcEnd:[1,-1],
   midPlat:[-11.8,-5.8],
   stairs:[{x:5.4,dir:1},{x:-13.6,dir:-1}],
   roofs:[
    {t:'gable',a:-25.0,b:-12.8,ovL:.45,ovR:.22,capW:true,capE:false},
    {t:'flat',a:-12.8,b:-6.2,hatch:true,endW:false,endE:false},
    {t:'gable',a:-6.2,b:16.4,ovL:.22,ovR:.22,capW:false,capE:false},
    {t:'flat',a:16.4,b:21.4,hatch:false,endW:false,endE:true}
   ]
  })
  drawWing({
   x0:-20.4,x1:25.0,zC:zS,dW,courtDir:-1,seed:2,
   balcEnd:[-1,-1],
   midPlat:[5.2,10.6],
   stairs:[{x:-5.8,dir:-1},{x:14.2,dir:1}],
   roofs:[
    {t:'flat',a:-20.4,b:-13.4,hatch:true,endW:true,endE:false},
    {t:'gable',a:-13.4,b:6.2,ovL:.22,ovR:0,capW:false,capE:false},
    {t:'half',a:6.2,b:12.8},
    {t:'gable',a:12.8,b:25.0,ovL:0,ovR:.45,capW:false,capE:true}
   ]
  })
  drawWestBridge(-15.6,4.6,courtHalf)
  drawEastCorridor(15.8,8.4,courtHalf,3.5)
 }else{
  // 南组：机电学院实验楼（更宽敞中庭，总宽<=41.4，总深<=45.6）
  const dW=10.6,zN=-17.0,zS=17.0,courtHalf=zS-dW*.5
  drawWing({
   x0:-20.1,x1:17.1,zC:zN,dW,courtDir:1,seed:3,
   balcEnd:[1,1],
   midPlat:[-8.0,-1.8],
   stairs:[{x:3.6,dir:1},{x:-5.4,dir:-1}],
   roofs:[
    {t:'gable',a:-20.1,b:5.9,ovL:.45,ovR:.24,capW:true,capE:false},
    {t:'flat',a:5.9,b:17.1,hatch:true,endW:false,endE:true}
   ]
  })
  drawWing({
   x0:-17.1,x1:20.1,zC:zS,dW,courtDir:-1,seed:4,
   balcEnd:[-1,1],
   midPlat:[-1.2,5.4],
   stairs:[{x:-6.4,dir:-1},{x:2.4,dir:1}],
   roofs:[
    {t:'gable',a:-17.1,b:-4.3,ovL:.45,ovR:0,capW:true,capE:false},
    {t:'half',a:-4.3,b:8.3},
    {t:'gable',a:8.3,b:20.1,ovL:0,ovR:.45,capW:false,capE:true}
   ]
  })
  drawWestBridge(-12.6,4.6,courtHalf)
  drawEastCorridor(12.2,8.6,courtHalf,4.6)
 }
}

// 阳澄湖校区单身教工宿舍（原点在占地中心，长46深12，-z为照片北立面，-x为西端阳台，+x为东端稍低屋面）
function yEmployeeRooms(){
 const wallW=0xf4f4ee,wallSh=0xe9e9e1,trimW=0xfafaf5,plinthC=0xbab6ad
 const tileC=0x3c3f47,ridgeC=0x4c505a,glassC=0x334957,glassDk=0x2a3d49
 const railDk=0x4a5058,ventC=0xedece4,doorAlu=0xcfd5d8
 const F=2.92,baseY=.60,hMain=baseY+F*6,hEast=baseY+F*5

 // 地面覆盖以排除树木并投射基础阴影
 cover(-3.7,0,38.0,11.4)
 cover(18.9,0,7.6,11.0)

 // 局部辅助：沿X轴或Z轴立面画带窗台的窗（无穿插共面）
 function winZ(cx,zFace,dir,yBot,w,h,v,kind=sash){
  B(cx,zFace+dir*.08,yBot,w,.16,h,glassC,kind,v)
  B(cx,zFace+dir*.12,yBot-.13,w+.24,.24,.13,trimW,cornice)
 }
 function winX(xFace,dir,cz,yBot,w,h,v,kind=sash){
  B(xFace+dir*.08,cz,yBot,.16,w,h,glassC,kind,v)
  B(xFace+dir*.12,cz,yBot-.13,.24,w+.24,.13,trimW,cornice)
 }
 // 阶梯不超过1米的双坡人字瓦屋面（两侧瓦面出挑+内退白色山墙端面，无遮挡穿插）
 function pitchedRoof(cxRoof,wOver,cxWall,wWall,spanZ,yStart,rise,stepsN){
  const dh=rise/stepsN,stepZ=(spanZ-2.48)/(2*(stepsN-1)),stD=stepZ+.26
  for(let i=0;i<stepsN;i++){
   let hd=spanZ*.5-i*stepZ,yCur=yStart+i*dh,gd=max(0,2*(hd-stD))
   for(let s of duo){
    B(cxRoof,s*(hd-stD*.5),yCur,wOver,stD,dh,tint(tileC,.95+i*.016),pantile,0)
   }
   if(gd>.18)B(cxWall,0,yCur,wWall,gd,dh,wallW,stone)
  }
  B(cxRoof,0,yStart+rise,wOver+.10,.96,.32,ridgeC,roof)
 }

 // 1. 主体六层白墙（x:-22.6..+15.2，西端-21.65..-17.6内凹1.4m形成真实阳台腔）
 B(-3.74,0,0,37.88,11.16,baseY,plinthC,stone)
 B(-1.2,0,baseY,32.8,11.0,hMain-baseY,wallW,stone)
 B(-20.1,.70,baseY,5.0,9.6,hMain-baseY,wallW,stone)
 B(-22.125,-4.80,baseY,.95,1.4,hMain-baseY,wallW,stone)
 // 六层主楼顶部白檐线脚
 B(-3.7,0,hMain-.24,38.08,11.32,.24,trimW,cornice)

 // 2. 最西端（-x）六层内凹阳台柱列（x:-21.65..-17.6，面向-z北立面）
 for(let j=0;j<6;j++){
  let y0=baseY+j*F,v=((j*7+3)%10)/10
  // 阳台底板出挑至z=-5.54
  B(-19.625,-4.82,y0,4.05,1.44,.22,trimW,cornice)
  // 内凹后墙大面推拉窗门
  B(-19.625,-4.18,y0+.26,3.30,.16,2.24,glassDk,sash,v)
  // 阳台实墙低栏板与深色栏杆扶手
  if(j>0){
   B(-19.625,-5.41,y0+.22,4.05,.20,.82,wallSh,stone)
   B(-19.625,-5.42,y0+1.04,4.05,.12,.22,railDk,screenWall)
   B(-19.625,-5.42,y0+1.26,4.05,.22,.09,railDk,cornice)
  }else{
   B(-19.625,-5.41,y0+.22,4.05,.20,.46,wallSh,stone)
  }
 }

 // 3. 最东端（+x）短段五层稍低体块（x:+15.2..+22.6，微收进避免共面并增强错落）
 B(18.94,0,0,7.48,10.88,baseY,plinthC,stone)
 B(18.9,0,baseY,7.4,10.72,hEast-baseY,wallW,stone)
 B(18.9,0,hEast-.22,7.58,11.02,.22,trimW,cornice)

 // 4. 北立面（-z，照片可见长立面）按实景节奏排布开窗与间距
 // [中心x, 窗宽]：西侧双宽窗→宽白墙带→中段宽窄交替→东端台阶前窄窗
 const northMain=[
  [-15.30,2.24],[-11.80,2.24],
  [-7.10,2.04],[-3.90,1.42],[-1.00,1.42],
  [2.30,2.08],[5.70,1.42],[8.60,1.42],
  [11.90,1.94],[14.12,1.02]
 ]
 for(let j=0;j<6;j++){
  let yWin=baseY+j*F+.84
  for(let i=0;i<northMain.length;i++){
   let [wx,ww]=northMain[i]
   // 一层西侧留给入口门廊，不重复开窗
   if(j===0&&i<=1)continue
   let v=((i*13+j*7+5)%17)/17
   winZ(wx,-5.50,-1,yWin,ww,1.62,v,sash)
  }
 }
 // 东端五层北立面两列开窗
 const northEast=[[17.25,1.72],[20.30,1.42]]
 for(let j=0;j<5;j++){
  let yWin=baseY+j*F+.84
  for(let i=0;i<northEast.length;i++){
   let [wx,ww]=northEast[i],v=((i*11+j*5+2)%13)/13
   winZ(wx,-5.36,-1,yWin,ww,1.60,v,sash)
  }
 }
 // 北立面部分空调外机（确定性分布）
 for(let ax of [-10.05,-2.45,4.15,10.35]){
  for(let j=1;j<5;j++){
   B(ax,-5.74,baseY+j*F+.76,.92,.48,.66,ventC,condenser)
  }
 }
 // 北立面一层西侧入口门廊（收在深12边界内，供步行近看）
 B(-13.55,-5.58,baseY,3.40,.16,2.62,glassDk,curtain,.72)
 for(let s of [-1,0,1])B(-13.55+s*1.64,-5.68,baseY,.12,.14,2.62,doorAlu)
 B(-13.55,-5.75,baseY+2.64,4.30,.50,.22,trimW,cornice)
 B(-13.55,-5.75,0,3.80,.50,.32,plinthC,stone)
 B(-13.55,-5.75,.32,3.40,.36,.28,0xc9c4ba,stone)

 // 5. 南立面（+z，宿舍向阳阳台侧，外挑严控在z<=+6.0）
 const southMain=[-19.2,-13.6,-8.0,-2.4,3.2,8.8,13.0]
 // 连续水平楼板挑檐带
 for(let j=1;j<=6;j++){
  B(-3.7,5.74,baseY+j*F-.20,37.8,.48,.20,trimW,cornice)
 }
 // 南立面竖向白色分隔翼墙
 for(let px of [-22.1,-16.4,-10.8,-5.2,.4,6.0,11.4,14.8]){
  B(px,5.73,baseY,.34,.46,hMain-baseY,wallSh,stone)
 }
 for(let j=0;j<6;j++){
  let y0=baseY+j*F
  for(let i=0;i<southMain.length;i++){
   let sx=southMain[i],bw=i===6?2.4:4.2
   let v=((i*9+j*11+4)%19)/19
   if(j===0&&(i===2||i===5)){
    // 单元南入口平开门与雨棚
    B(sx,5.58,baseY,2.60,.16,2.58,glassDk,curtain,.76)
    B(sx,5.75,baseY+2.60,3.60,.50,.20,trimW,cornice)
    B(sx,5.75,0,3.20,.50,.30,plinthC,stone)
    continue
   }
   B(sx,5.58,y0+.32,bw*.84,.16,2.24,glassC,sash,v)
   if(j>0){
    B(sx,5.90,y0,bw+.24,.18,.84,wallW,stone)
    B(sx,5.90,y0+.84,bw+.24,.10,.22,railDk,screenWall)
    B(sx,5.90,y0+1.06,bw+.24,.18,.08,railDk,cornice)
   }
  }
 }
 // 东端五层南立面阳台与窗
 for(let j=1;j<=5;j++)B(18.9,5.62,baseY+j*F-.20,7.2,.52,.20,trimW,cornice)
 for(let j=0;j<5;j++){
  let y0=baseY+j*F,v=((j*7+6)%11)/11
  B(18.9,5.44,y0+.42,4.4,.16,2.14,glassC,sash,v)
  if(j>0){
   B(18.9,5.78,y0,4.8,.18,.84,wallW,stone)
   B(18.9,5.78,y0+.84,4.8,.16,.24,railDk,screenWall)
  }
 }

 // 6. 东西两端山墙开窗（简洁梯间与端窗）
 for(let j=1;j<6;j++){
  winX(-22.6,-1,1.2,baseY+j*F+.84,1.35,1.62,((j*3+1)%7)/7,sash)
 }
 for(let j=0;j<5;j++){
  winX(22.6,1,-1.5,baseY+j*F+.84,1.30,1.60,((j*5+2)%9)/9,sash)
  winX(22.6,1,1.9,baseY+j*F+.84,1.30,1.60,((j*4+3)%9)/9,sash)
 }

 // 7. 深色人字瓦屋面（主段8级、东低段7级，每级高<=0.38m、宽<=0.68m，远小于1米）
 pitchedRoof(-3.75,38.50,-3.70,37.80,12.0,hMain,3.00,8)
 pitchedRoof(19.10,7.80,18.90,7.40,11.36,hEast,2.52,7)
 // 主屋面北坡5个白色屋面小风帽（呼应航拍细节）
 for(let vx of [-17.5,-10.5,-3.5,3.5,10.5]){
  B(vx,-1.65,hMain+1.95,.72,.82,.74,ventC,stone)
  B(vx,-1.65,hMain+2.69,.84,.94,.12,ridgeC,roof)
 }
 B(19.0,-1.55,hEast+1.65,.68,.78,.68,ventC,stone)
 B(19.0,-1.55,hEast+2.33,.80,.90,.12,ridgeC,roof)
}

// 阳澄湖校区第二食堂（局部+x朝东+z向南，山墙朝-z，三段错层转折，宽<=32深<=37高<=20）
function ySecondMess(){
 const wallW=0xf5f5ef,wallSh=0xe9e9e1,trimW=0xfbfbf6,plinthC=0xb7b3aa
 const flankC=0x8f8c86,flankDk=0x7b7872,tileC=0x3a3d45,ridgeC=0x4a4e58
 const deckC=0x95999e,glassC=0x344a58,glassDk=0x263a47,aluC=0xd0d6da
 const spandrelC=0x68737d,louverC=0x495159,soffitC=0x596068,stepC=0xcbc6bc

 // 地面分块覆盖（避开退台凹口与周边道路，防树木穿插并保留步行通行）
 cover(5.9,-1.9,14.8,16.4)
 cover(5.0,-13.3,16.6,6.8)
 cover(14.5,-4.6,2.8,15.8)
 cover(-5.3,-3.0,6.8,11.0)
 cover(-12.2,-3.8,7.4,16.2)
 cover(-5.0,6.9,7.4,9.2)
 cover(5.0,8.8,13.0,5.4)
 cover(5.9,14.0,14.8,5.4)
 cover(3.6,-17.5,10.6,2.0,0,.5)
 cover(6.5,17.5,9.2,2.0,0,.5)
 cover(14.0,13.8,1.8,4.2,0,.5)

 // 局部辅助：平屋面女儿墙与可积雪压顶（严控在各自占地边界内，相邻块零穿插）
 function flatCap(cx,cz,w,d,yDeck,hPar,col=wallW,topCol=trimW){
  B(cx,cz,yDeck,w-.68,d-.68,.14,deckC,roof)
  for(let s of duo){
   B(cx,cz+s*(d*.5-.17),yDeck,w,.34,hPar,col,cornice)
   B(cx,cz+s*(d*.5-.17),yDeck+hPar,w,.34,.12,topCol,roof)
   B(cx+s*(w*.5-.17),cz,yDeck,.34,d-.68,hPar,col,cornice)
   B(cx+s*(w*.5-.17),cz,yDeck+hPar,.34,d-.68,.12,topCol,roof)
  }
 }
 // 局部辅助：步行近景入口门廊（门廊平台+两级石踏步+四方柱+挑檐吊顶筒灯+铝框玻璃平开门）
 function walkPorch(cx,zWall,dir,w,dPorch,hCan){
  const zMid=zWall+dir*(dPorch*.5),zPlat=zWall+dir*.58
  // 门廊高台（深1.16m，稳固承托四根方柱）与外伸两级石材踏步（总深1.76m<=1.8）
  B(cx,zPlat,0,w-.20,1.16,.60,0xd5d0c7,stone)
  B(cx,zWall+dir*1.31,0,w+.16,.30,.40,stepC,stone)
  B(cx,zWall+dir*1.61,0,w+.50,.30,.20,tint(stepC,.96),stone)
  // 门廊四根白色方柱与深灰柱础（落在0.60m高台上，绝无悬空）
  for(let px of [-w*.44,-w*.18,w*.18,w*.44]){
   B(cx+px,zWall+dir*.90,.60,.44,.44,.30,0x4c5259,stone)
   B(cx+px,zWall+dir*.90,.90,.38,.38,hCan-1.10,wallW,stone)
  }
  // 挑出雨棚、深灰吊顶与嵌入式筒灯（总挑出不超dPorch）
  B(cx,zMid,hCan-.20,w+.72,dPorch-.08,.20,soffitC,cornice)
  B(cx,zMid,hCan,w+.84,dPorch,.44,trimW,cornice)
  B(cx,zMid,hCan+.44,w+.88,dPorch+.04,.12,0xe8e8e2,roof)
  for(let lx of [-w*.30,0,w*.30]){
   B(cx+lx,zWall+dir*.82,hCan-.24,.38,.38,.05,0xfff2cf,bulb,.92)
  }
  // 门厅退凹深灰铝框玻璃大门与微开玻璃门扇（无假字）
  const doorW=w*.74
  B(cx,zWall+dir*.08,.60,doorW,.16,3.55,glassDk,curtain,.82)
  B(cx,zWall+dir*.18,3.26,doorW+.10,.12,.14,aluC)
  B(cx,zWall+dir*.18,4.10,doorW+.10,.12,.14,aluC)
  for(let i=0;i<=4;i++){
   B(cx+(i/4-.5)*doorW,zWall+dir*.18,.60,.11,.14,3.55,aluC)
  }
  for(let s of duo){
   at(cx+s*doorW*.16,zWall+dir*.50,s*dir*.36,()=>{
    B(0,0,.64,.08,.76,2.56,aluC)
    B(0,0,.74,.04,.60,2.34,0x4e6e80,pane,.48)
   })
  }
 }

 // 1. 中东段主厅（Mass A）：三层高挑餐饮大厅 + 深灰高人字屋顶 + 白色山墙端面
 // 占地 x:-1.4..+13.2 (宽14.6), z:-10.0..+6.2 (深16.2), 檐高13.95, 脊高19.95

 B(5.9,-1.9,0,14.6,16.2,.60,plinthC,stone)
 B(5.9,-1.9,.60,14.6,16.2,13.35,wallW,stone)
 // 檐口白线脚
 B(5.9,-1.9,13.62,14.84,16.44,.33,trimW,cornice)

 // 深灰高人字屋顶（10级阶梯，两侧出挑瓦面+内退0.6m白色三角形山墙端面，峰值19.95<=20）
 const rSteps=10,rStart=13.95,rRise=5.60,rDh=rRise/rSteps,stW=1.04
 for(let i=0;i<rSteps;i++){
  let hw=7.90-i*.74,yCur=rStart+i*rDh,gw=max(0,2*(hw-stW))
  for(let s of duo){
   B(5.9+s*(hw-stW*.5),-1.9,yCur,stW,17.40,rDh,tint(tileC,.94+i*.015),pantile,1)
  }
  if(gw>.18)B(5.9,-1.9,yCur,gw,16.20,rDh,wallW,stone)
 }
 // 屋脊压顶（可积雪）
 B(5.9,-1.9,rStart+rRise,1.12,17.52,.40,ridgeC,roof)
 // 山墙顶部小通风百叶（嵌于-z=-10.0白色三角形山墙面）
 B(5.9,-10.08,15.45,2.20,.14,.86,louverC,screenWall)

 // 主厅北山墙（-z=-10.0）山花下方高窗带（5联深灰长高窗，呼应实拍）
 for(let i=0;i<5;i++){
  let wx=.22+i*2.84,v=((i*7+2)%11)/11
  B(wx,-10.08,10.75,2.28,.16,2.52,glassC,curtain,v)
  B(wx,-10.12,10.60,2.44,.24,.15,trimW,cornice)
 }
 for(let i=0;i<=5;i++){
  B(-1.20+i*2.84,-10.12,10.55,.30,.24,3.05,trimW,stone)
 }
 // 主厅南山墙高窗带
 for(let i=0;i<4;i++){
  let wx=.95+i*3.30,v=((i*5+3)%9)/9
  B(wx,6.28,10.85,2.60,.16,2.40,glassC,curtain,v)
 }

 // 2. 北侧退台段（Mass B）：白色错层退台（z:-16.6..-10.0，两层高9.35）+ 步行北门廊

 B(5.0,-13.3,0,16.4,6.6,.60,plinthC,stone)
 B(5.0,-13.3,.60,16.4,6.6,8.75,wallW,stone)
 // 退台与西侧高塔之间的衔接段（x:-3.2..-2.0, z:-10.0..-8.4）
 B(-2.6,-9.2,0,1.2,1.6,.60,plinthC,stone)
 B(-2.6,-9.2,.60,1.2,1.6,8.75,wallW,stone)
 // 退台平屋顶、白色女儿墙与可积雪压顶（顶高10.27）
 flatCap(5.0,-13.3,16.4,6.6,9.35,.80,wallW,trimW)
 B(-2.6,-9.2,9.35,1.2,1.6,.14,deckC,roof)
 // 退台屋面排布的空调与排风设备（实拍山墙前清晰可见）
 for(let i=0;i<5;i++){
  let ex=.4+i*2.75
  B(ex,-11.35,9.49,1.22,.82,.78,0xe6e4dc,condenser)
  B(ex,-11.35,10.27,1.28,.88,.08,0x8a9096,roof)
 }
 B(11.4,-12.5,9.49,1.90,2.20,1.15,wallSh,stone)
 B(11.4,-12.5,10.64,2.00,2.30,.12,deckC,roof)

 // 退台北立面（-z=-16.6）二层宽横窗与一层门厅窗带
 B(5.0,-16.70,4.96,16.4,.20,.24,trimW,cornice)
 for(let i=0;i<4;i++){
  let wx=-.7+i*3.80,v=((i*6+1)%10)/10
  B(wx,-16.68,5.34,3.26,.16,3.18,glassC,curtain,v)
  B(wx,-16.72,5.20,3.42,.24,.14,trimW,cornice)
 }
 for(let i=0;i<=4;i++){
  B(-2.6+i*3.80,-16.70,5.20,.46,.24,4.10,trimW,stone)
 }
 // 一层门廊两侧立面窗
 B(10.8,-16.68,1.15,3.40,.16,3.10,glassC,sash,.48)
 B(-2.3,-16.68,1.15,1.40,.16,3.10,glassC,sash,.36)
 // 退台西侧短墙窗
 B(-3.28,-13.3,5.30,.16,4.20,3.20,glassC,sash,.42)
 B(-3.28,-13.3,1.20,.16,4.20,3.00,glassC,sash,.55)
 // 北侧主入口门廊（x:-1.5..+8.7, z:-18.36..-16.6，严格在深37范围内）
 walkPorch(3.6,-16.6,-1,9.4,1.72,4.35)

 // 3. 东侧灰墙辅房（Mass C）：贴靠主厅东翼（x:+13.2..+15.8，实拍左侧灰块）

 B(14.5,-4.6,0,2.6,15.6,.60,plinthC,stone)
 B(14.5,-4.6,.60,2.6,15.6,11.95,flankC,stone)
 flatCap(14.5,-4.6,2.6,15.6,12.55,.52,flankDk,0x9ea2a6)
 // 东辅房北面深灰竖向百叶与东面辅助窗
 B(14.5,-12.48,5.40,1.48,.16,6.10,louverC,screenWall)
 for(let j=0;j<3;j++){
  let yw=1.30+j*3.85
  for(let cz of [-9.4,-4.6,.2]){
   B(15.88,cz,yw,.16,2.60,2.10,j===0?louverC:glassDk,j===0?screenWall:sash,.30+(j*.18))
  }
 }

 // 4. 白色高挑梯间与屋顶设备（Mass D）：紧邻人字屋顶西坡（x:-8.6..-2.0, 高19.35）

 B(-5.3,-3.0,0,6.6,10.8,.60,plinthC,stone)
 B(-5.3,-3.0,.60,6.6,10.8,17.00,wallW,stone)
 // 高塔与主厅之间的微凹伸缩缝墙（x:-2.0..-1.4，消除缝隙且无重叠）
 B(-1.7,-3.8,0,.60,12.4,.60,plinthC,stone)
 B(-1.7,-3.8,.60,.60,12.4,13.35,wallSh,stone)
 // 高塔顶女儿墙与压顶（18.37）
 flatCap(-5.3,-3.0,6.6,10.8,17.60,.65,wallW,trimW)
 // 屋顶高挑设备机房（x:-7.8..-2.4, z:-5.4..+1.8，顶高19.35<=20）
 B(-5.1,-1.8,17.60,5.4,7.2,1.62,trimW,stone)
 B(-5.1,-1.8,19.22,5.56,7.36,.13,0xe4e4dc,roof)
 B(-5.1,-5.48,17.95,3.20,.14,.92,louverC,screenWall)
 B(-7.88,-1.8,17.95,.14,3.60,.92,louverC,screenWall)
 // 机房前小设备箱
 for(let sx of [-6.7,-3.9]){
  B(sx,-6.95,17.74,1.35,1.15,.82,0xe2e1d9,condenser)
  B(sx,-6.95,18.56,1.42,1.22,.08,0x8d9399,roof)
 }
 // 梯间北面（-z=-8.4）两列规整方窗（实拍特征）
 for(let j=0;j<4;j++){
  let yw=5.40+j*3.05
  for(let i=0;i<2;i++){
   let wx=-6.8+i*3.0,v=((i*5+j*7+3)%11)/11
   B(wx,-8.48,yw,1.32,.16,1.68,glassC,sash,v)
   B(wx,-8.52,yw-.12,1.46,.22,.12,trimW,cornice)
  }
 }
 // 梯间西面上段突出立面窗（高于西侧低翼的部分 y>13.6）
 for(let cz of [-5.6,-.6]){
  B(-8.68,cz,14.55,.16,2.10,1.75,glassC,sash,.45)
 }

 // 5. 西侧跌落竖窗翼（Mass E）：x:-15.8..-8.6, z:-11.8..+4.2，灰色长高窗+底层柱廊

 // 底层柱廊内退墙（x:-14.6..-8.6）与沿街白柱（x=-15.54），形成真实阴影廊道
 B(-12.2,-3.8,0,7.2,16.0,.60,plinthC,stone)
 B(-11.6,-3.8,.60,6.0,15.6,4.00,wallW,stone)
 for(let i=0;i<5;i++){
  let cz=-11.2+i*3.70
  B(-15.52,cz,.60,.48,.48,4.00,wallW,stone)
 }
 // 底层柱廊内侧落地餐窗
 for(let cz of [-8.8,-3.8,1.2]){
  B(-14.68,cz,1.05,.16,3.80,3.15,glassDk,curtain,.68)
 }
 // 二三层完整出挑体块（y:4.60..12.85）与女儿墙压顶（顶高13.67）
 B(-12.2,-3.8,4.60,7.2,16.0,8.25,wallW,stone)
 B(-12.24,-3.8,4.52,7.28,16.12,.22,trimW,cornice)
 flatCap(-12.2,-3.8,7.2,16.0,12.85,.70,wallW,trimW)
 // 标志性「灰色长高窗」——北面（-z=-11.8，实拍右侧清晰可见5条竖向长高窗）
 for(let i=0;i<5;i++){
  let wx=-14.80+i*1.30,v=((i*7+4)%13)/13
  B(wx,-11.88,5.15,.78,.16,7.10,glassC,curtain,v)
  B(wx,-11.96,8.42,.82,.14,.38,spandrelC,cornice)
 }
 for(let i=0;i<=5;i++){
  B(-15.45+i*1.30,-11.96,4.76,.26,.34,8.10,trimW,stone)
 }
 // 北面一层餐窗
 B(-12.2,-11.68,1.15,4.20,.16,3.05,glassC,sash,.52)
 // 标志性「灰色长高窗」——西面（-x=-15.8，8条连续竖向长高窗与白竖肋，严控x>=-15.96）
 for(let i=0;i<8;i++){
  let wz=-10.45+i*1.90,v=((i*9+2)%15)/15
  B(-15.86,wz,5.15,.12,1.18,7.10,glassC,curtain,v)
  B(-15.90,wz,8.42,.10,1.22,.38,spandrelC,cornice)
 }
 for(let i=0;i<=8;i++){
  B(-15.84,-11.40+i*1.90,4.76,.24,.30,8.10,trimW,stone)
 }

 // 6. 东南三段转折块（Mass F）：图4东南转折布局，分中南衔接段+东南转向跌落段+东南门廊

 // F1：西南中段衔接（x:-8.6..-1.4, z:+2.4..+11.4, 高12.60）
 B(-5.0,6.9,0,7.2,9.0,.60,plinthC,stone)
 B(-5.0,6.9,.60,7.2,9.0,12.00,wallW,stone)
 flatCap(-5.0,6.9,7.2,9.0,12.60,.65,wallW,trimW)
 // F1西面与南面竖向灰长窗
 for(let i=0;i<3;i++){
  let wz=5.6+i*2.30
  B(-8.68,wz,5.10,.16,1.42,6.85,glassC,curtain,.32+i*.16)
  B(-8.74,wz,8.30,.14,1.46,.34,spandrelC,cornice)
 }
 B(-8.68,7.8,1.15,.16,5.20,3.10,glassC,sash,.46)
 for(let i=0;i<3;i++){
  let wx=-7.3+i*2.25
  B(wx,11.48,5.10,1.46,.16,6.85,glassC,curtain,.28+i*.18)
  B(wx,11.54,8.30,1.50,.14,.34,spandrelC,cornice)
 }
 B(-5.0,11.48,1.15,5.00,.16,3.10,glassC,sash,.54)

 // F2：中南转折段（x:-1.4..+11.4, z:+6.2..+11.4, 高12.60）
 B(5.0,8.8,0,12.8,5.2,.60,plinthC,stone)
 B(5.0,8.8,.60,12.8,5.2,12.00,wallW,stone)
 flatCap(5.0,8.8,12.8,5.2,12.60,.65,wallW,trimW)
 // F2屋顶采光天窗条
 B(5.0,8.8,12.74,7.6,2.2,.52,wallSh,cornice)
 B(5.0,8.8,13.26,7.0,1.7,.16,0x527588,curtain,.35)
 // F2东面三层窗带
 for(let j=0;j<3;j++){
  B(11.48,8.8,1.20+j*3.85,.16,3.40,2.45,glassC,sash,.36+j*.15)
 }

 // F3：最东南侧转向跌落块（x:-1.4..+13.2, z:+11.4..+16.6, 两层错落高9.60）
 B(5.9,14.0,0,14.6,5.2,.60,plinthC,stone)
 B(5.9,14.0,.60,14.6,5.2,9.00,wallW,stone)
 flatCap(5.9,14.0,14.6,5.2,9.60,.68,wallW,trimW)
 B(5.9,16.70,4.96,14.6,.20,.24,trimW,cornice)
 // F3南立面二层连续灰窗与白色竖肋
 for(let i=0;i<4;i++){
  let wx=.45+i*3.62,v=((i*7+5)%11)/11
  B(wx,16.68,5.38,2.98,.16,3.32,glassC,curtain,v)
 }
 for(let i=0;i<=4;i++){
  B(-1.36+i*3.62,16.72,5.20,.36,.24,4.35,trimW,stone)
 }
 // F3西侧跌落立面窗（面对西南庭院凹口）
 B(-1.48,14.0,5.35,.16,3.20,3.20,glassC,sash,.44)
 B(-1.48,14.0,1.20,.16,3.20,3.00,glassC,sash,.58)
 // F3一层南侧辅窗
 B(.1,16.68,1.20,2.20,.16,3.00,glassC,sash,.45)
 B(12.1,16.68,1.20,1.60,.16,3.00,glassC,sash,.40)
 // F3屋面设备矮箱
 B(10.4,13.6,9.74,2.8,2.2,.85,wallSh,stone)
 B(10.4,13.6,10.59,2.9,2.3,.10,deckC,roof)

 // 东南主步行入口门廊（朝南向+z，z:+16.6..+18.36，严控深<=37）
 walkPorch(6.5,16.6,1,8.2,1.72,4.35)

 // 东侧沿路次入口与小雨棚（朝向东侧校园道路与entry:[166,173]，x:+13.2..+14.8<=16）
 B(13.28,13.8,.60,.16,3.00,3.45,glassDk,curtain,.74)
 B(13.28,13.8,5.35,.16,3.40,3.25,glassC,sash,.42)
 B(14.00,13.8,4.15,1.60,4.00,.34,trimW,cornice)
 B(14.00,13.8,4.49,1.66,4.06,.10,0xe6e6de,roof)
 B(14.00,13.8,4.00,1.44,3.80,.15,soffitC,cornice)
 B(14.10,13.8,3.96,.34,.34,.04,0xfff2cf,bulb,.88)
 for(let s of duo)B(14.56,13.8+s*1.62,.60,.30,.30,3.40,wallW,stone)
 B(13.95,13.8,0,1.50,3.60,.36,stepC,stone)
 B(13.65,13.8,.36,.90,3.20,.24,0xd6d1c8,stone)
}
