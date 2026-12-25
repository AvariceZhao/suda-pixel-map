// wujiang
function futureGymHall() {
  // 苏州大学未来校区体育馆（53×39，高约20，+z为主立面，中心为原点）
  cover(0, 0, 53, 39);

  const cCore = 0x181c21;
  const cFin = 0x242930;
  const cFinTop = 0x2c323a;
  const cSoffit = 0x1d2127;
  const cGlass = 0x2a495a;
  const cGlassHi = 0x2f5468;
  const cRailGlass = 0x7b9eb2;
  const cSteel = 0x8e98a0;
  const cMull = 0x20252b;
  const cWarm = 0xffdfa0;
  const cAccent = 0xa8432b;
  const cStair = 0x8f887f;
  const cCheek = 0x5c5148;
  const cPlinth = 0xb9bec2;
  const cRoof = 0x4b5158;

  // 炭黑多层水平条状挑檐：1个内退暗核 + n层外挑薄肋，避免共面穿插
  function ribBand(cx, cz, y, w, d, h, nFins, topSnow) {
    const finH = h / (nFins * 1.65 - 0.65);
    const gap = finH * 0.65;
    B(cx, cz, y + finH, w - 0.56, d - 0.56, h - finH * 2, cCore);
    for (let i = 0; i < nFins; i++) {
      const fy = y + i * (finH + gap);
      const isTop = i === nFins - 1;
      const fh = isTop ? (y + h - fy) : finH;
      const col = i === 0 ? cSoffit : (isTop ? cFinTop : cFin);
      B(cx, cz, fy, w, d, fh, col, (isTop && topSnow) ? 6 : 0);
    }
  }

  // 沿X向布置暗色竖向窗梃
  function mullX(cx, z, y, w, h, n) {
    lineOf(n, w, x => B(cx + x, z, y, 0.22, 0.24, h, cMull));
  }

  // 沿Z向布置暗色竖向窗梃
  function mullZ(x, cz, y, d, h, n) {
    lineOf(n, d, dz => B(x, cz + dz, y, 0.24, 0.22, h, cMull));
  }

  // 1. 低矮地台与架空铺装
  B(7.5, 0, 0, 38.0, 38.8, 0.2, cPlinth, stone);
  B(-19.0, -0.3, 0, 15.0, 35.4, 0.2, cPlinth, stone);
  B(22.8, 12.0, 0.02, 7.2, 13.6, 0.16, 0xc9cdd0, stone);

  // 主馆东侧三层主体（x: -11.6..+26.5）
  // 2. 底层内退玻璃大厅与东侧大架空（y: 0.2..4.5）
  B(4.4, -0.1, 0.2, 30.2, 32.8, 4.3, cCore);
  B(4.4, 16.5, 0.2, 30.6, 0.24, 4.3, cGlass, curtain, 0.58);
  B(4.4, -16.7, 0.2, 30.6, 0.24, 4.3, cGlass, curtain, 0.42);
  B(19.7, -0.1, 0.2, 0.24, 33.2, 4.3, cGlass, curtain, 0.52);
  B(-10.9, -0.1, 0.2, 0.24, 32.8, 4.3, cGlass, curtain, 0.35);
  mullX(4.4, 16.66, 0.2, 29.6, 4.3, 11);
  mullX(4.4, -16.86, 0.2, 29.6, 4.3, 9);
  mullZ(19.86, -0.1, 0.2, 31.8, 4.3, 8);

  // 东侧深架空结构柱（两排）与檐底暖色筒灯
  for (const px of [21.8, 25.0]) {
    for (const pz of [-13.5, -4.5, 14.5]) {
      B(px, pz, 0.2, 0.54, 0.54, 4.3, cMull);
    }
  }
  lineOf(7, 29.0, x => B(5.5 + x, 17.9, 4.42, 0.34, 0.34, 0.08, cWarm, 4, .31));
  lineOf(6, 28.0, dz => B(23.2, dz, 4.42, 0.34, 0.34, 0.08, cWarm, 4, .31));

  // 前立面主入口陶红点缀框（靠主副体交界处）
  B(-9.8, 16.88, 0.2, 0.52, 0.72, 4.3, cAccent, fired);
  B(-5.2, 16.88, 0.2, 0.52, 0.72, 4.3, cAccent, fired);
  B(-7.5, 16.88, 3.88, 5.12, 0.72, 0.62, cAccent, fired);
  B(-7.5, 16.8, 0.2, 4.0, 0.2, 3.65, 0x203846, curtain, 0.78);

  // 东侧架空区外露钢梯（面向+z起步，向-z攀升入二层挑檐底）
  const stairN = 11;
  const stairRun = 7.6 / stairN;
  const stairRise = 4.28 / stairN;
  for (let i = 0; i < stairN; i++) {
    const sz = 13.6 - (i + 0.5) * stairRun;
    const sy = 0.2 + i * stairRise;
    const base = max(0.2, sy - 0.34);
    B(23.2, sz, base, 2.32, stairRun + 0.04, sy + stairRise - base, cStair);
  }
  // 阶梯状青铜色双侧梯梁护板
  for (let i = 0; i < 6; i++) {
    const sz = 13.3 - i * 1.24;
    const sy = 0.22 + i * 0.72;
    for (const side of duo) {
      B(23.2 + side * 1.26, sz, sy, 0.2, 1.28, 1.38, cCheek);
    }
  }

  // 3. 一重炭黑挑檐（二层外挑露台板，东侧最宽）
  ribBand(7.45, 0, 4.5, 38.1, 38.6, 1.4, 4, false);

  // 4. 二层外圈透明玻璃栏板 + 内退玻璃大厅（y: 5.9..10.1）
  const rY = 5.9;
  const rH = 1.38;
  // 栏板底部槽钢、玻璃面板与顶扶手
  B(7.45, 19.08, rY, 37.8, 0.16, 0.16, cMull);
  B(7.45, 19.08, rY + 0.16, 37.8, 0.12, rH - 0.28, cRailGlass, curtain, 0);
  B(7.45, 19.08, rY + rH - 0.12, 37.8, 0.18, 0.12, cSteel);

  B(26.28, 0, rY, 0.16, 38.0, 0.16, cMull);
  B(26.28, 0, rY + 0.16, 0.12, 38.0, rH - 0.28, cRailGlass, curtain, 0);
  B(26.28, 0, rY + rH - 0.12, 0.18, 38.0, 0.12, cSteel);

  B(7.45, -19.08, rY, 37.8, 0.16, 0.16, cMull);
  B(7.45, -19.08, rY + 0.16, 37.8, 0.12, rH - 0.28, cRailGlass, curtain, 0);
  B(7.45, -19.08, rY + rH - 0.12, 37.8, 0.18, 0.12, cSteel);

  // 栏板金属立柱与东侧楼梯上口玻璃围护
  lineOf(10, 36.4, x => B(7.45 + x, 19.08, rY, 0.14, 0.18, rH, cSteel));
  lineOf(10, 36.6, dz => B(26.28, dz, rY, 0.18, 0.14, rH, cSteel));
  lineOf(8, 36.0, x => B(7.45 + x, -19.08, rY, 0.14, 0.18, rH, cSteel));
  B(21.7, 5.2, rY, 0.16, 4.2, 1.15, cRailGlass, curtain, 0);
  B(23.2, 3.1, rY, 3.0, 0.16, 1.15, cRailGlass, curtain, 0);

  // 二层内退玻璃幕墙与檐底暖光
  B(4.8, 0, 5.9, 30.6, 32.4, 4.2, cCore);
  B(4.8, 16.4, 5.9, 31.0, 0.24, 4.2, cGlassHi, curtain, 0.72);
  B(4.8, -16.4, 5.9, 31.0, 0.24, 4.2, cGlass, curtain, 0.45);
  B(20.3, 0, 5.9, 0.24, 32.8, 4.2, cGlassHi, curtain, 0.68);
  B(-10.7, 0, 5.9, 0.24, 32.4, 4.2, cGlass, curtain, 0.4);
  mullX(4.8, 16.56, 5.9, 30.0, 4.2, 10);
  mullX(4.8, -16.56, 5.9, 30.0, 4.2, 8);
  mullZ(20.46, 0, 5.9, 31.4, 4.2, 8);
  lineOf(8, 30.0, x => B(5.6 + x, 17.8, 10.02, 0.34, 0.34, 0.08, cWarm, 4, .31));
  lineOf(6, 26.0, dz => B(21.8, dz, 10.02, 0.34, 0.34, 0.08, cWarm, 4, .31));

  // 5. 二重炭黑挑檐（东侧较一层内缩，露出二层露天观景台）
  ribBand(5.8, 0, 10.1, 34.8, 38.2, 1.4, 4, false);

  // 6. 三层下段横长高窗（y: 11.5..13.3）
  B(5.2, 0, 11.5, 30.6, 32.2, 1.8, cCore);
  B(5.2, 16.3, 11.5, 31.0, 0.24, 1.8, cGlass, curtain, 0.42);
  B(5.2, -16.3, 11.5, 31.0, 0.24, 1.8, cGlass, curtain, 0.35);
  B(20.7, 0, 11.5, 0.24, 32.6, 1.8, cGlass, curtain, 0.42);
  B(-10.3, 0, 11.5, 0.24, 32.2, 1.8, cGlass, curtain, 0.35);
  for (const sx of [-10.1, 20.5]) {
    for (const sz of [-16.1, 16.1]) {
      B(sx, sz, 11.5, 0.85, 0.85, 1.8, cMull);
    }
  }
  mullX(5.2, 16.46, 11.5, 29.2, 1.8, 9);
  mullX(5.2, -16.46, 11.5, 29.2, 1.8, 8);
  mullZ(20.86, 0, 11.5, 30.6, 1.8, 7);

  // 7. 三重炭黑挑檐（微向外展）
  ribBand(6.0, 0, 13.3, 35.6, 38.6, 1.4, 4, false);

  // 8. 三层上段暖光高窗（y: 14.7..16.7）
  B(5.2, 0, 14.7, 30.6, 32.2, 2.0, cCore);
  B(5.2, 16.3, 14.7, 31.0, 0.24, 2.0, cGlassHi, curtain, 0.68);
  B(5.2, -16.3, 14.7, 31.0, 0.24, 2.0, cGlass, curtain, 0.42);
  B(20.7, 0, 14.7, 0.24, 32.6, 2.0, cGlassHi, curtain, 0.62);
  B(-10.3, 0, 14.7, 0.24, 32.2, 2.0, cGlass, curtain, 0.42);
  for (const sx of [-10.1, 20.5]) {
    for (const sz of [-16.1, 16.1]) {
      B(sx, sz, 14.7, 0.85, 0.85, 2.0, cMull);
    }
  }
  mullX(5.2, 16.46, 14.7, 29.2, 2.0, 9);
  mullX(5.2, -16.46, 14.7, 29.2, 2.0, 8);
  mullZ(20.86, 0, 14.7, 30.6, 2.0, 7);

  // 9. 四重顶层重檐炭黑大挑檐（最厚、出挑最远，顶层可积雪）
  ribBand(6.15, 0, 16.7, 36.9, 39.0, 2.4, 6, true);

  // 10. 主馆屋面、女儿墙与采光天窗
  B(6.15, 0, 19.1, 32.2, 34.0, 0.24, cRoof, 5);
  B(6.15, 17.2, 19.1, 32.8, 0.4, 0.72, cFinTop, 6);
  B(6.15, -17.2, 19.1, 32.8, 0.4, 0.72, cFinTop, 6);
  B(22.35, 0, 19.1, 0.4, 34.0, 0.72, cFinTop, 6);
  B(-10.05, 0, 19.1, 0.4, 34.0, 0.72, cFinTop, 6);
  // 两组馆顶条形天窗与设备格栅井
  for (const sz of [-6.2, 6.2]) {
    B(5.2, sz, 19.34, 18.0, 4.2, 0.55, cMull);
    B(5.2, sz + 2.18, 19.4, 17.4, 0.16, 0.45, cRailGlass, curtain, 0.25);
    B(5.2, sz - 2.18, 19.4, 17.4, 0.16, 0.45, cRailGlass, curtain, 0.25);
    B(5.2, sz, 19.89, 18.4, 4.6, 0.22, cRoof, 5);
  }
  B(17.8, -11.0, 19.34, 5.2, 6.0, 0.85, 0x5c6268, screenWall);
  B(17.8, -11.0, 20.19, 5.4, 6.2, 0.12, cRoof, 5);

  // 左侧退台副体（x: -26.5..-12.0，略内退）
  // 主副体交界暗色收口连廊
  B(-11.8, -0.4, 0.2, 0.9, 30.8, 14.2, cCore);

  // 副体底层玻璃与挑檐
  B(-18.6, -0.3, 0.2, 12.2, 30.2, 4.3, cCore);
  B(-18.6, 15.0, 0.2, 12.6, 0.24, 4.3, cGlass, curtain, 0.55);
  B(-18.6, -15.6, 0.2, 12.6, 0.24, 4.3, cGlass, curtain, 0.35);
  B(-24.9, -0.3, 0.2, 0.24, 30.6, 4.3, cGlass, curtain, 0.45);
  mullX(-18.6, 15.16, 0.2, 11.4, 4.3, 5);
  mullZ(-25.06, -0.3, 0.2, 29.2, 4.3, 7);
  lineOf(4, 10.5, x => B(-18.6 + x, 16.1, 4.42, 0.32, 0.32, 0.08, cWarm, 4, .31));

  ribBand(-19.25, -0.3, 4.5, 14.5, 34.8, 1.4, 4, false);

  // 副体二层透明栏板与玻璃幕墙
  B(-19.25, 16.92, rY, 14.2, 0.16, 0.16, cMull);
  B(-19.25, 16.92, rY + 0.16, 14.2, 0.12, rH - 0.28, cRailGlass, curtain, 0);
  B(-19.25, 16.92, rY + rH - 0.12, 14.2, 0.18, 0.12, cSteel);
  B(-26.32, -0.3, rY, 0.16, 34.2, 0.16, cMull);
  B(-26.32, -0.3, rY + 0.16, 0.12, 34.2, rH - 0.28, cRailGlass, curtain, 0);
  B(-26.32, -0.3, rY + rH - 0.12, 0.18, 34.2, 0.12, cSteel);
  lineOf(5, 13.0, x => B(-19.25 + x, 16.92, rY, 0.14, 0.18, rH, cSteel));
  lineOf(8, 32.8, dz => B(-26.32, -0.3 + dz, rY, 0.18, 0.14, rH, cSteel));

  B(-18.6, -0.3, 5.9, 12.2, 30.2, 4.2, cCore);
  B(-18.6, 15.0, 5.9, 12.6, 0.24, 4.2, cGlassHi, curtain, 0.65);
  B(-18.6, -15.6, 5.9, 12.6, 0.24, 4.2, cGlass, curtain, 0.4);
  B(-24.9, -0.3, 5.9, 0.24, 30.6, 4.2, cGlassHi, curtain, 0.58);
  mullX(-18.6, 15.16, 5.9, 11.4, 4.2, 5);
  mullZ(-25.06, -0.3, 5.9, 29.2, 4.2, 7);
  lineOf(4, 10.5, x => B(-18.6 + x, 16.1, 10.02, 0.32, 0.32, 0.08, cWarm, 4, .31));

  ribBand(-19.25, -0.3, 10.1, 14.5, 34.8, 1.4, 4, false);

  // 副体降高三层高窗与顶部挑檐
  B(-18.6, -0.3, 11.5, 11.8, 29.4, 1.8, cCore);
  B(-18.6, 14.6, 11.5, 12.2, 0.24, 1.8, cGlass, curtain, 0.48);
  B(-18.6, -15.2, 11.5, 12.2, 0.24, 1.8, cGlass, curtain, 0.35);
  B(-24.7, -0.3, 11.5, 0.24, 29.8, 1.8, cGlass, curtain, 0.48);
  mullX(-18.6, 14.76, 11.5, 11.0, 1.8, 5);
  mullZ(-24.86, -0.3, 11.5, 28.0, 1.8, 7);

  ribBand(-19.35, -0.3, 13.3, 14.3, 35.0, 1.8, 5, true);
  B(-19.35, -0.3, 15.1, 11.8, 31.0, 0.22, cRoof, 5);
  B(-19.35, 15.4, 15.1, 12.2, 0.36, 0.56, cFinTop, 6);
  B(-19.35, -16.0, 15.1, 12.2, 0.36, 0.56, cFinTop, 6);
  B(-25.35, -0.3, 15.1, 0.36, 31.0, 0.56, cFinTop, 6);
}

function futureExchangeHall() {
  // 苏州大学未来校区学术交流中心（79×33，6层高约35，+z为主立面，中心为原点）
  cover(0, 0, 79, 33);

  const cStone = 0xd7d0c3;
  const cLip = 0xe4ded2;
  const cSign = 0xdcd5c8;
  const cShadow = 0x262c34;
  const cMull = 0x2d3640;
  const cCol = 0x3b4148;
  const cGlass = 0x375d75;
  const cGlassAlt = 0x32556b;
  const cLobby = 0x213948;
  const cRail = 0x8ea9ba;
  const cBrick = 0x8e4532;
  const cRoof = 0x9aa0a4;
  const cScreen = 0xc5c2ba;
  const cWhite = 0xf7f4ec;

  function slabBand(x1, x2, z1, z2, y, h, lipKind, eL, eR, eB, eF) {
    const lipH = 0.24;
    const lip = 0.25;
    B((x1 + x2) / 2, (z1 + z2) / 2, y, x2 - x1, z2 - z1, h - lipH, cStone, stone);
    const lx1 = x1 - (eL ? lip : 0);
    const lx2 = x2 + (eR ? lip : 0);
    const lz1 = z1 - (eB ? lip : 0);
    const lz2 = z2 + (eF ? lip : 0);
    B((lx1 + lx2) / 2, (lz1 + lz2) / 2, y + h - lipH, lx2 - lx1, lz2 - lz1, lipH, cLip, lipKind);
  }

  // 沿X向布置幕墙竖梃（区间 [x1, x2]）
  function mullionsX(x1, x2, z, y, h, n) {
    const cx = (x1 + x2) / 2;
    lineOf(n, x2 - x1 - 1.4, dx => B(cx + dx, z, y, 0.2, 0.24, h, cMull));
  }

  // 沿Z向布置山墙竖梃（区间 [z1, z2]）
  function mullionsZ(x, z1, z2, y, h, n) {
    const cz = (z1 + z2) / 2;
    lineOf(n, z2 - z1 - 2.0, dz => B(x, cz + dz, y, 0.24, 0.2, h, cMull));
  }

  // 关键立面错位X坐标（与实拍结构网格对齐）：
  // 4F左缺口 [-17.4..-12.4]，1-2F主入口 [-12.4..-4.0]，5-6F中央大缺口 [-4.0..+3.6]，3F右缺口 [+12.6..+17.0]，5F右端字牌墙 [+29.0..+39.4]

  // 1. 地面石材基座与主入口踏步
  B(0, 0, 0, 79.0, 33.0, 0.22, 0xbec2c4, stone);
  B(-8.2, 15.8, 0.22, 8.8, 1.8, 0.08, 0xcfd2d3, stone);

  // 2. 主体内部暗核（1-4F整块，5-6F分左右双翼与后部连体，确保无透光漏缝）
  B(0, -1.05, 0.22, 74.8, 26.58, 22.63, cShadow);
  B(-21.1, 0, 24.05, 33.6, 29.4, 9.3, cShadow);
  B(21.1, 0, 24.05, 34.4, 29.4, 9.3, cShadow);
  B(-0.2, -3.5, 24.05, 8.2, 22.4, 9.3, cShadow);

  // 1F：全周内退首层架空廊 + 1-2F双层通高主入口（y: 0.22..5.35）
  // 首层幕墙
  B(-25.1, 14.55, 0.22, 25.0, 0.24, 5.13, cLobby, curtain, 0.55);
  B(17.7, 14.55, 0.22, 43.0, 0.24, 5.13, cLobby, curtain, 0.55);
  B(0, -14.55, 0.22, 75.4, 0.24, 5.13, cLobby, curtain, 0.42);
  for (const sx of duo) {
    B(sx * 37.65, 0, 0.22, 0.24, 29.2, 5.13, cLobby, curtain, 0.45);
  }
  // 主入口双层通高玻璃门厅（y: 0.22..10.85，中间设暗色雨篷横梁）
  B(-8.2, 13.95, 0.22, 8.0, 0.24, 4.1, cLobby, curtain, 0.78);
  B(-8.2, 13.95, 4.72, 8.0, 0.24, 6.13, cLobby, curtain, 0.65);
  B(-8.2, 14.85, 4.32, 8.1, 2.2, 0.4, cMull);
  for (const dx of [-2.4, 0, 2.4]) {
    B(-8.2 + dx, 14.12, 0.22, 0.22, 0.24, 10.63, cMull);
  }
  // 1-2F 主入口两侧通高浅色石材立框
  B(-12.4, 15.1, 0.22, 0.68, 2.6, 10.63, cStone, stone);
  B(-4.0, 15.1, 0.22, 0.68, 2.6, 10.63, cStone, stone);

  // 首层外廊结构柱（避让主入口开口）
  lineOf(4, 21.5, dx => B(-25.5 + dx, 15.45, 0.22, 0.46, 0.46, 5.13, cCol));
  lineOf(6, 36.5, dx => B(18.0 + dx, 15.45, 0.22, 0.46, 0.46, 5.13, cCol));
  lineOf(10, 68.0, dx => B(dx, -15.45, 0.22, 0.46, 0.46, 5.13, cCol));
  for (const sx of duo) {
    lineOf(4, 22.0, dz => B(sx * 38.45, dz, 0.22, 0.46, 0.46, 5.13, cCol));
  }

  // 2F楼板石材横带（主入口前部断开，后部保持连贯）
  slabBand(-39.25, -12.74, -16.25, 16.25, 5.35, 0.7, stone, true, false, true, true);
  slabBand(-3.66, 39.25, -16.25, 16.25, 5.35, 0.7, stone, false, true, true, true);
  slabBand(-12.74, -3.66, -16.25, 13.8, 5.35, 0.7, stone, false, false, true, false);

  // 2F：双翼横长玻璃幕墙（y: 6.05..10.85）
  B(-25.8, 15.3, 6.05, 25.8, 0.24, 4.8, cGlass, curtain, 0.48);
  B(17.7, 15.3, 6.05, 42.6, 0.24, 4.8, cGlass, curtain, 0.52);
  B(0, -15.3, 6.05, 76.6, 0.24, 4.8, cGlassAlt, curtain, 0.4);
  for (const sx of duo) {
    B(sx * 38.25, 0, 6.05, 0.24, 30.6, 4.8, cGlass, curtain, 0.45);
    mullionsZ(sx * 38.42, -15.2, 15.2, 6.05, 4.8, 6);
  }
  mullionsX(-38.6, -12.8, 15.46, 6.05, 4.8, 6);
  mullionsX(-3.6, 38.8, 15.46, 6.05, 4.8, 10);
  mullionsX(-38.6, 38.6, -15.46, 6.05, 4.8, 14);

  // 3F楼板通长石材横带（横跨主入口顶部）
  slabBand(-39.25, 39.25, -16.25, 16.25, 10.85, 0.9, stone, true, true, true, true);

  // 3F：偏右内退缺口 + 全长玻璃栏板（y: 11.75..16.85）
  B(-13.4, 15.25, 11.75, 51.2, 0.24, 5.1, cGlass, curtain, 0.58);
  B(28.0, 15.25, 11.75, 21.4, 0.24, 5.1, cGlass, curtain, 0.55);
  B(0, -15.25, 11.75, 76.6, 0.24, 5.1, cGlassAlt, curtain, 0.42);
  // 3F前立面浅阳台通长玻璃栏板
  B(-13.4, 15.98, 11.75, 51.2, 0.14, 1.1, cRail, curtain, 0);
  B(28.0, 15.98, 11.75, 21.4, 0.14, 1.1, cRail, curtain, 0);
  // 3F右侧内退灰空间缺口（x: +12.6..+17.0，内壁嵌红砖）
  B(12.5, 14.55, 11.75, 0.64, 3.65, 5.1, cStone, stone);
  B(12.92, 14.5, 11.75, 0.18, 3.3, 5.1, cBrick, fired);
  B(17.1, 14.55, 11.75, 0.64, 3.65, 5.1, cStone, stone);
  B(14.8, 12.75, 11.75, 4.0, 0.24, 5.1, cLobby, curtain, 0.35);
  B(14.8, 15.85, 11.75, 3.9, 0.14, 1.15, cRail, curtain, 0);
  for (const sx of duo) {
    B(sx * 38.25, 0, 11.75, 0.24, 30.6, 5.1, cGlass, curtain, 0.48);
    mullionsZ(sx * 38.42, -15.2, 15.2, 11.75, 5.1, 6);
  }
  mullionsX(-38.6, 12.1, 15.42, 11.75, 5.1, 12);
  mullionsX(17.5, 38.6, 15.42, 11.75, 5.1, 5);
  mullionsX(-38.6, 38.6, -15.42, 11.75, 5.1, 14);

  // 4F楼板通长石材横带
  slabBand(-39.25, 39.25, -16.25, 16.25, 16.85, 1.0, stone, true, true, true, true);

  // 4F：偏左错位空中庭院 + 东侧超长通透幕墙（y: 17.85..22.85）
  B(-28.1, 15.25, 17.85, 21.0, 0.24, 5.0, cGlass, curtain, 0.52);
  B(13.3, 15.25, 17.85, 50.8, 0.24, 5.0, cGlass, curtain, 0.62);
  B(0, -15.25, 17.85, 76.6, 0.24, 5.0, cGlassAlt, curtain, 0.42);
  // 4F底部浅色栏板裙墙与前缘玻璃扶手
  B(-28.1, 16.02, 17.85, 21.0, 0.32, 0.85, cStone, stone);
  B(13.3, 16.02, 17.85, 50.8, 0.32, 0.85, cStone, stone);
  B(13.3, 16.02, 18.7, 50.8, 0.14, 0.55, cRail, curtain, 0);
  // 4F偏左空中庭院缺口（x: -17.4..-12.4，左内侧醒目红砖壁面）
  B(-17.4, 14.45, 17.85, 0.68, 3.85, 5.0, cStone, stone);
  B(-16.96, 14.4, 17.85, 0.2, 3.55, 5.0, cBrick, fired);
  B(-12.4, 14.45, 17.85, 0.68, 3.85, 5.0, cStone, stone);
  B(-12.84, 14.4, 17.85, 0.18, 3.55, 5.0, cBrick, fired);
  B(-14.9, 12.55, 17.85, 4.4, 0.24, 5.0, cLobby, curtain, 0.35);
  B(-14.9, 15.85, 17.85, 4.3, 0.14, 1.15, cRail, curtain, 0);
  for (const sx of duo) {
    B(sx * 38.25, 0, 17.85, 0.24, 30.6, 5.0, cGlass, curtain, 0.5);
    mullionsZ(sx * 38.42, -15.2, 15.2, 17.85, 5.0, 6);
  }
  mullionsX(-38.6, -17.8, 15.42, 17.85, 5.0, 5);
  mullionsX(-12.0, 38.6, 15.42, 17.85, 5.0, 12);
  mullionsX(-38.6, 38.6, -15.42, 17.85, 5.0, 14);

  // 5F重基准通长石材横带（全楼最厚实水平腰线，底部兼作中央空中庭院地面）
  slabBand(-39.25, 39.25, -16.25, 16.25, 22.85, 1.2, 6, true, true, true, true);

  // 5F-6F：中央两层通高红砖峡谷中庭 + 双翼错位 + 右端字牌实墙
  B(-4.15, 15.58, 24.05, 0.72, 1.72, 9.3, cStone, stone);
  B(3.75, 15.58, 24.05, 0.72, 1.72, 9.3, cStone, stone);
  // 中央峡谷左右两面标志性红砖内墙（贯通至屋顶女儿墙）
  B(-3.65, 11.75, 24.05, 0.28, 7.9, 10.45, cBrick, fired);
  B(3.25, 11.75, 24.05, 0.28, 7.9, 10.45, cBrick, fired);
  // 峡谷内退玻璃连廊、5F/6F栏板与顶部退进挑梁
  B(-0.2, 7.85, 24.05, 6.7, 0.24, 9.3, cGlassAlt, curtain, 0.45);
  B(-0.2, 15.5, 24.05, 6.8, 0.14, 1.2, cRail, curtain, 0);
  B(-0.2, 10.35, 28.45, 6.62, 5.1, 0.72, cStone, stone);
  B(-0.2, 12.82, 29.17, 6.62, 0.14, 1.15, cRail, curtain, 0);
  B(-0.2, 11.4, 33.42, 6.62, 7.2, 0.83, 0xc7bfb2, stone);

  // 5F幕墙（左翼全长 + 右翼中段）
  B(-21.6, 15.3, 24.05, 34.0, 0.24, 4.4, cGlass, curtain, 0.52);
  B(16.5, 15.3, 24.05, 24.8, 0.24, 4.4, cGlass, curtain, 0.48);
  B(0, -15.3, 24.05, 76.6, 0.24, 4.4, cGlassAlt, curtain, 0.4);
  B(-38.25, 0, 24.05, 0.24, 30.6, 4.4, cGlass, curtain, 0.45);
  B(38.25, -2.0, 24.05, 0.24, 26.6, 4.4, cGlass, curtain, 0.45);
  mullionsX(-38.4, -4.6, 15.46, 24.05, 4.4, 8);
  mullionsX(4.2, 28.8, 15.46, 24.05, 4.4, 6);
  mullionsX(-38.4, 38.4, -15.46, 24.05, 4.4, 14);
  mullionsZ(-38.42, -15.2, 15.2, 24.05, 4.4, 6);
  mullionsZ(38.42, -15.2, 11.2, 24.05, 4.4, 5);

  // 5F最右端标志性实墙石板与“学术交流中心”字牌
  B(34.2, 15.72, 24.05, 10.42, 1.36, 4.4, cSign, stone);
  B(38.92, 13.15, 24.05, 0.98, 3.78, 4.4, cSign, stone);
  lettering(34.2, 16.52, 26.15, '学术交流中心', 7.6, 1.0, cWhite, false, true);
  B(34.2, 16.46, 25.52, 6.8, 0.1, 0.14, 0xede8dc);

  // 6F楼板石材横带（于中央峡谷处断开，左右双翼齐平竖框外缘）
  slabBand(-39.25, -4.51, -16.25, 16.25, 28.45, 0.8, stone, true, false, true, true);
  slabBand(4.11, 39.25, -16.25, 16.25, 28.45, 0.8, stone, false, true, true, true);
  slabBand(-4.51, 4.11, -16.25, 7.8, 28.45, 0.8, stone, false, false, true, false);

  // 6F幕墙（左右双翼全长）
  B(-21.6, 15.3, 29.25, 34.0, 0.24, 4.1, cGlass, curtain, 0.45);
  B(21.6, 15.3, 29.25, 34.4, 0.24, 4.1, cGlass, curtain, 0.45);
  B(0, -15.3, 29.25, 76.6, 0.24, 4.1, cGlassAlt, curtain, 0.35);
  for (const sx of duo) {
    B(sx * 38.25, 0, 29.25, 0.24, 30.6, 4.1, cGlass, curtain, 0.4);
    mullionsZ(sx * 38.42, -15.2, 15.2, 29.25, 4.1, 6);
  }
  mullionsX(-38.4, -4.6, 15.46, 29.25, 4.1, 8);
  mullionsX(4.2, 38.6, 15.46, 29.25, 4.1, 8);
  mullionsX(-38.4, 38.4, -15.46, 29.25, 4.1, 14);

  // 屋顶通长石材挑檐（可积雪）
  slabBand(-39.25, -3.79, -16.25, 16.25, 33.35, 0.9, 6, true, false, true, true);
  slabBand(3.39, 39.25, -16.25, 16.25, 33.35, 0.9, 6, false, true, true, true);
  slabBand(-3.79, 3.39, -16.25, 7.8, 33.35, 0.9, 6, false, false, true, false);

  // 山墙及背立面建筑收口（双层石材转折边与背侧次入口雨篷）
  for (const sx of duo) {
    B(sx * 38.92, -14.8, 17.85, 0.72, 1.8, 5.0, cStone, stone);
    B(sx * 38.92, 14.8, 29.25, 0.72, 1.8, 4.1, cStone, stone);
    B(sx * 38.92, -14.8, 6.05, 0.72, 1.8, 4.8, cStone, stone);
  }
  B(0, -15.5, 4.35, 11.0, 2.2, 0.42, cMull);
  B(-5.2, -15.2, 0.22, 0.56, 1.6, 5.13, cStone, stone);
  B(5.2, -15.2, 0.22, 0.56, 1.6, 5.13, cStone, stone);

  // 屋顶铺装、女儿墙与设备格栅井（y: 34.25..35.75）
  // 左右双翼与后连体屋面（可积雪）
  B(-21.5, 0, 34.25, 34.8, 31.6, 0.22, cRoof, 5);
  B(21.3, 0, 34.25, 35.2, 31.6, 0.22, cRoof, 5);
  B(-0.2, -4.2, 34.25, 7.8, 23.2, 0.22, cRoof, 5);

  // 屋顶周边石材女儿墙（可积雪）
  B(-21.5, 15.95, 34.25, 35.2, 0.45, 0.65, cStone, 6);
  B(21.3, 15.95, 34.25, 35.6, 0.45, 0.65, cStone, 6);
  B(0, -15.95, 34.25, 78.2, 0.45, 0.65, cStone, 6);
  for (const sx of duo) {
    B(sx * 38.95, 0, 34.25, 0.45, 31.4, 0.65, cStone, 6);
  }
  B(-0.2, 7.55, 34.25, 7.2, 0.45, 0.65, cStone, 6);

  for (const wx of [-22.5, 22.5]) {
    B(wx, -1.5, 34.47, 16.5, 11.5, 1.15, cScreen, screenWall);
    B(wx, -1.5, 34.47, 14.8, 9.8, 0.3, 0x767c82);
    lineOf(3, 10.5, dx => B(wx + dx, -1.5, 34.77, 2.2, 3.6, 0.82, 0xbec3c7, condenser));
    // 楼梯间小出屋面
    B(wx + (wx < 0 ? 11.5 : -11.5), -9.2, 34.47, 5.2, 4.4, 1.32, cStone, stone);
    B(wx + (wx < 0 ? 11.5 : -11.5), -9.2, 35.79, 5.5, 4.7, 0.16, cRoof, 5);
  }
}
function fTower(){
 // 建筑色板：青灰砖、红砖、琥珀/浅砂石饰带、棕木窗、深灰檐口与浅灰机房
 const cGrey=0x686662,cGreyHi=0x75726c,cGreyDk=0x4f4d4a
 const cRed=0xb54f38,cRedHi=0xc2523a,cRedDk=0x9f432f
 const cAmber=0xdfb982,cSand=0xe4cfa9,cCream=0xf0e4cc
 const cWood=0x5c341e,cWoodHi=0x6b3e24,cGlass=0x303c45
 const cDark=0x231a18,cEave=0x46484d,cTile=0x4e5056
 const cDeck=0x8d9094,cPlant=0xc8c5bc,cPlantTop=0xd9d6cd
 const cDial=0x2e3136,cRim=0xd8b46a
 const litSeq=[0.78,0.22,0.68,0.18,0.86,0.32,0.74]

 // 八角切角棱柱：无顶底共面穿插
 function oct(y,h,w,d,ch,col,k=fired){
  let eps=Math.min(0.008,h*0.04),t=Math.min(0.65,ch*0.5),diag=ch*1.4142
  B(0,0,y,w-2*ch,d,h,col,k)
  for(let s of duo)B(s*(w-ch)*0.5,0,y,ch,d-2*ch,h,col,k)
  for(let sx of duo)for(let sz of duo){
   let ang=Math.atan2(sx,sz)
   B(sx*(w*0.5-ch*0.5-t*0.3536),sz*(d*0.5-ch*0.5-t*0.3536),y+eps,diag,t,h-2*eps,col,k,0,ang)
  }
 }

 // 内凹棕色木窗（fulltrue 增配横棂，capCol 选配窗楣石线）
 function win(x,y,ww,wh,lit,full=true,capCol=0){
  B(x,0.04,y+0.10,ww-0.26,0.08,wh-0.20,cGlass,pane,lit)
  for(let s of duo)B(x+s*(ww*0.5-0.11),0.12,y,0.22,0.26,wh,cWood,cornice)
  B(x,0.12,y+wh-0.20,ww,0.26,0.20,cWood,cornice)
  B(x,0.10,y+0.08,0.14,0.14,wh-0.24,cWoodHi,cornice)
  if(full)B(x,0.10,y+wh*0.56,ww-0.32,0.14,0.12,cWoodHi,cornice)
  if(capCol)B(x,0.14,y+wh,ww+0.18,0.28,0.22,capCol,cornice)
 }

 // 1. 两侧翼楼（宽47 深19 原点0,0）
 cover(0,0,47.6,19.6)
 // 赭红基脚、青灰砖主体与通长腰带/檐带
 B(0,0,0,47.40,19.40,1.05,cRed,fired)
 B(0,0,1.05,47.56,19.56,0.20,cSand,cornice)
 B(0,0,1.25,47.00,19.00,11.40,cGrey,fired)
 B(0,0,1.72,47.26,19.26,0.22,cSand,cornice)
 B(0,0,4.96,47.28,19.28,0.36,cAmber,cornice)
 B(0,0,5.84,47.22,19.22,1.50,cRed,fired)
 B(0,0,7.34,47.32,19.32,0.22,cSand,cornice)
 B(0,0,11.16,47.22,19.22,1.32,cRed,fired)
 B(0,0,11.88,47.34,19.34,0.14,cRedDk,cornice)
 B(0,0,12.48,47.62,19.62,0.22,cGreyDk,cornice)
 // 深灰平檐口、檐缘灰瓦带与平屋面（无红坡屋顶）
 B(0,0,12.70,47.90,19.90,0.32,cEave,roof)
 B(0,0,13.02,47.28,19.28,0.36,cTile,pantile)
 B(0,0,13.38,45.40,17.40,0.14,cDeck,roof)
 edges(46.6,18.6,(l,i)=>B(0,-0.26,13.38,i%2?l-1.06:l,0.52,0.36,cEave,roof))

 // 四角及立面竖向青灰壁柱
 for(let sx of duo)for(let sz of duo)B(sx*23.24,sz*9.24,1.25,1.06,1.06,11.24,cGreyHi,fired)
 for(let sz of duo)for(let px of [-17.3,-11.5,-5.7,5.7,11.5,17.3]){
  B(px,sz*9.54,1.25,0.68,0.44,11.24,cGreyHi,fired)
 }
 for(let sx of duo)for(let pz of [-3.1,3.1]){
  B(sx*23.54,pz,1.25,0.44,0.68,11.24,cGreyHi,fired)
 }

 // 翼楼四面木窗、细小檐托与背立面次入口
 edges(47,19,(l,i)=>{
  if(i===0||i===2){
   let bays=[-20.2,-14.4,-8.6,8.6,14.4,20.2]
   for(let b=0;b<bays.length;b++){
    let bx=bays[b],l1=litSeq[(i*5+b*3)%7],l2=litSeq[(i*5+b*3+2)%7]
    win(bx,1.94,2.50,3.02,l1,i===0,0)
    win(bx,7.56,2.50,2.88,l2,i===0,i===0?cSand:0)
    // 檐下细小红砖檐托
    let nc=i===0?4:2,sp=i===0?1.12:2.20
    for(let m=0;m<nc;m++)B(bx+(m-(nc-1)*0.5)*sp,0.16,12.02,0.36,0.18,0.38,cRedDk,cornice)
   }
   // 背立面中央开间：一层木门、二层中窗与檐托
   if(i===2){
    B(0,0.04,1.25,3.10,0.08,3.62,cGlass,pane,0.52)
    for(let s of duo)B(s*1.58,0.12,1.25,0.28,0.28,3.72,cWood,cornice)
    B(0,0.12,4.72,3.44,0.28,0.26,cWood,cornice)
    B(0,0.10,1.25,0.18,0.16,3.48,cWoodHi,cornice)
    win(0,7.56,2.80,2.88,0.64,false,0)
    for(let m=0;m<4;m++)B((m-1.5)*2.10,0.16,12.02,0.38,0.18,0.38,cRedDk,cornice)
   }
  }else{
   let sbays=[-6.15,0,6.15]
   for(let b=0;b<3;b++){
    let bx=sbays[b]
    win(bx,1.94,2.45,3.02,litSeq[(i*4+b*2)%7],false,0)
    win(bx,7.56,2.45,2.88,litSeq[(i*4+b*2+3)%7],false,0)
    for(let m=0;m<3;m++)B(bx+(m-1)*1.45,0.16,12.02,0.36,0.18,0.38,cRedDk,cornice)
   }
  }
 })

 // 藏于檐后的东西浅灰屋顶机房（对照照片退台露顶）
 at(-13.4,-1.8,0,()=>{
  B(0,0,13.52,15.6,8.2,2.10,cPlant,stone)
  B(0,0,15.62,16.0,8.6,0.26,cPlantTop,roof)
  B(0,4.12,14.18,13.6,0.12,1.02,0x7d8084,screenWall)
  for(let rx of [-4.6,0,4.6])B(rx,4.14,13.52,0.36,0.18,2.10,cPlantTop,stone)
 })
 at(14.8,-2.2,0,()=>{
  B(0,0,13.52,9.2,7.2,1.90,cPlant,stone)
  B(0,0,15.42,9.6,7.6,0.26,cPlantTop,roof)
  B(0,3.62,14.08,7.4,0.12,0.92,0x7d8084,screenWall)
  for(let rx of [-2.4,2.4])B(rx,3.64,13.52,0.34,0.18,1.90,cPlantTop,stone)
 })
 // 屋面辅助设备箱
 for(let sx of [-2.8,5.6])B(sx,-4.6,13.52,2.6,2.2,1.15,cPlant,stone)

 // 2. 纤细八角切角塔身（中心0,10 总高45.25）
 cover(0,10,9.8,11.6)
 cover(0,17.2,12.2,4.2)
 at(0,10,0,()=>{
  // 底部朝+z石台阶（至z18.9<20）与两侧跌落红砖挡墙
  at(0,5.50,0,()=>steps(4.60,3.40,1.05,5,0xe2dbcc))
  B(0,4.70,0,4.60,1.62,1.06,0xe2dbcc,stone)
  for(let s of duo){
   B(s*3.05,6.25,0,1.50,1.95,1.02,cRed,fired)
   B(s*3.05,6.25,1.02,1.58,2.08,0.16,cSand,cornice)
   B(s*4.35,6.00,0,1.10,1.55,0.68,cRed,fired)
   B(s*4.35,6.00,0.68,1.18,1.68,0.15,cSand,cornice)
   B(s*5.40,5.75,0,1.00,1.22,0.36,cRed,fired)
   B(s*5.40,5.75,0.36,1.08,1.34,0.14,cSand,cornice)
  }

  // 一层塔基与深凹门廊（y0..7.5，宽9.2 深11.0 切角1.25）
  let w0=9.20,d0=11.00,ch0=1.25
  B(0,-0.95,0,w0-2*ch0,9.10,7.50,cGrey,fired)
  for(let s of duo){
   B(s*(w0-ch0)*0.5,0,0,ch0,d0-2*ch0,7.50,cGrey,fired)
   B(s*2.55,4.55,0,1.60,1.90,7.50,cGrey,fired)
   B(s*2.55,4.62,0,1.72,1.92,1.10,cSand,stone)
   B(s*4.64,0,0,0.22,d0-2*ch0+0.12,1.06,cRed,fired)
  }
  for(let sx of duo)for(let sz of duo){
   let ang=Math.atan2(sx,sz),t=0.62
   B(sx*(w0*0.5-ch0*0.5-t*0.3536),sz*(d0*0.5-ch0*0.5-t*0.3536),0.01,ch0*1.4142,t,7.48,cGrey,fired,0,ang)
   if(sz>0)B(sx*(w0*0.5-ch0*0.5-0.30*0.3536),sz*(d0*0.5-ch0*0.5-0.30*0.3536),0,ch0*1.4142+0.08,0.46,1.10,cSand,stone,0,ang)
  }
  // 门廊挑檐、浅色石门楣与深凹棕木双开门
  B(0,4.55,6.55,3.60,1.92,0.95,cGrey,fired)
  B(0,5.48,6.58,4.16,0.58,0.58,cSand,cornice)
  B(0,3.68,1.06,3.46,0.22,5.50,cDark,fired)
  B(0,3.82,1.06,2.80,0.12,4.70,cGlass,pane,0.88)
  for(let s of duo)B(s*1.48,3.94,1.06,0.28,0.24,5.42,cWood,cornice)
  B(0,3.94,4.48,3.20,0.24,0.24,cWood,cornice)
  B(0,3.94,5.76,3.20,0.24,0.24,cWood,cornice)
  B(0,3.93,1.06,0.18,0.18,3.46,cWoodHi,cornice)
  B(0,3.88,1.06,2.68,0.14,1.35,cWood,cornice)

  // 中上部青灰砖八角塔身（微收分）与三道琥珀色水平石带
  oct(7.42,0.66,9.64,11.44,1.34,cAmber,cornice)
  oct(7.50,6.00,9.20,11.00,1.25,cGrey,fired)
  oct(13.42,0.66,9.56,11.36,1.32,cAmber,cornice)
  oct(14.08,8.92,9.08,10.88,1.22,cGrey,fired)
  oct(22.92,0.66,9.44,11.24,1.30,cAmber,cornice)
  oct(23.58,12.42,8.96,10.76,1.18,cGrey,fired)

  // 塔身竖向青灰扶壁（分三段收分，避开背翼埋藏区）
  edges(9.20,11.00,(l,i)=>{
   if(i!==2)for(let s of duo){
    B(s*(l*0.5-1.62),0.08,1.12,0.64,0.20,6.30,cGreyHi,fired)
    B(s*(l*0.5-1.62),0.08,8.08,0.64,0.20,5.34,cGreyHi,fired)
   }
   // 二层正立面木窗
   if(i===0){
    win(0,10.22,1.76,2.86,0.72,true,0)
    B(0,0.14,10.02,2.04,0.28,0.20,cSand,cornice)
   }
  })

  // 中段：三联盲拱装饰 + 二层塔窗（四面展开）
  edges(9.08,10.88,(l,i)=>{
   for(let s of duo)B(s*(l*0.5-1.58),0.08,14.08,0.62,0.20,8.84,cGreyHi,fired)
   // 三联盲拱浮雕壁龛
   B(0,0.04,14.18,3.82,0.08,3.32,cGreyDk,fired)
   for(let rx of [-1.74,-0.58,0.58,1.74])B(rx,0.12,14.18,0.28,0.18,3.32,cGreyHi,fired)
   for(let k of [-1,0,1])B(k*1.16,0.11,17.16,0.88,0.16,0.34,cGreyHi,fired)
   B(0,0.14,17.50,4.36,0.24,0.34,cGreyHi,cornice)
   // 中层木窗
   win(0,18.48,1.62,2.92,litSeq[(i*3+1)%7],false,cSand)
   B(0,0.14,18.28,1.88,0.26,0.20,cSand,cornice)
  })

  // 上段：细长窄窗 + 红砖框黑暗三联拱窗（四面展开）
  edges(8.96,10.76,(l,i)=>{
   for(let s of duo)B(s*(l*0.5-1.55),0.08,23.58,0.60,0.20,12.42,cGreyHi,fired)
   // 琥珀石框窄窗
   B(0,0.05,25.00,0.92,0.08,2.90,cGlass,pane,litSeq[(i*2+4)%7])
   for(let s of duo)B(s*0.56,0.11,24.84,0.20,0.18,3.24,cSand,cornice)
   B(0,0.13,24.68,1.38,0.22,0.22,cAmber,cornice)
   B(0,0.13,27.98,1.38,0.22,0.24,cAmber,cornice)

   // 红砖框黑暗三联拱窗（百叶深色凹槽 + 浅砂拱顶）
   B(0,0.06,29.80,5.00,0.14,6.00,cRedHi,fired)
   B(0,0.14,30.10,4.66,0.22,0.28,cCream,cornice)
   for(let px of [-2.14,-0.71,0.71,2.14])B(px,0.13,30.38,0.34,0.18,4.46,cCream,cornice)
   for(let k of [-1,0,1]){
    let bx=k*1.425
    B(bx,0.12,30.38,1.06,0.08,4.42,cDark,screenWall)
    for(let s of duo)B(bx+s*0.37,0.15,34.34,0.32,0.14,0.50,cCream,cornice)
    B(bx,0.15,34.84,1.14,0.16,0.26,cCream,cornice)
   }
   B(0,0.11,35.10,5.00,0.16,0.70,cRedHi,fired)
  })

  // 3. 钟室（红砖白线交错 + 四面走时圆钟）
  oct(36.00,7.25,8.85,10.55,1.18,cRedHi,fired)
  for(let sy of [36.00,37.55,39.10,40.65,42.20]){
   oct(sy,0.42,9.03,10.73,1.22,cCream,cornice)
  }
  edges(9.03,10.73,(l,i)=>{
   // 台阶状浅白石圆环底框，衬托自动走时表盘
   let cy=39.55,rad=2.14
   for(let m=-2;m<=2;m++){
    let dy=m*0.76,span=2*Math.sqrt(Math.max(0.2,rad*rad-dy*dy))
    B(0,0.04,cy+dy-0.38,span,0.14,0.76,cCream,cornice)
   }
   handClock(0,0.24,cy,1.88,cDial,cRim)
  })

  // 4. 塔顶女儿墙冠部（总高45.25）
  oct(43.25,0.37,9.32,11.02,1.24,cSand,cornice)
  oct(43.62,1.30,9.10,10.80,1.20,0xe7d6b8,stone)
  B(0,0,44.92,6.50,8.20,0.10,0x666a70,roof)
  for(let sx of duo)for(let sz of duo){
   let ang=Math.atan2(sx,sz)
   B(sx*(9.10*0.5-1.20*0.5-0.44*0.3536),sz*(10.80*0.5-1.20*0.5-0.44*0.3536),44.93,1.20*1.4142,0.44,0.31,cCream,roof,0,ang)
  }
  edges(9.10,10.80,(l,i)=>{
   // 冠部顶缘可积雪压顶、檐下齿饰、浅浮雕壁板与顶部双孔
   B(0,-0.20,44.92,l-2.10,0.46,0.33,cCream,roof)
   for(let m=0;m<4;m++)B((m-1.5)*1.42,0.12,42.98,0.42,0.18,0.28,cRedDk,cornice)
   for(let k of [-1,0,1])B(k*1.65,0.06,43.82,1.25,0.10,0.62,0xd8c19d,stone)
   for(let vx of [-2.18,-1.68,1.68,2.18])B(vx,0.08,44.58,0.24,0.12,0.24,cDark,cornice)
  })
 })
}
// 未来校区未来科创中心 / 国际创新中心双塔（12层通透蓝灰玻璃幕墙、薄悬挑板、中央深缝骨架与屋面凹院机房）
function modernTower(x,z){
 at(x,z,H,()=>{
  // 地面树障覆盖（保持 w31 d36）
  cover(0,0,31,36)

  // 朝向东吴门中轴一侧：z<0 北塔局部 -x 朝主轴，z>0 南塔局部 +x 朝主轴
  const axisSide=z<0?-1:1

  // 12层标高表（每项为该层顶面/悬挑板上皮标高；首层略高，顶层为通透加高冠层）
  const floorY=[0,5.45,10.50,15.55,20.60,25.65,30.70,35.75,40.80,45.85,50.90,55.95,61.60]

  // 材质与色板（冷浅灰金属挑板 + 深灰铝框 + 层次化淡青蓝灰玻璃 + 局部砖红内壁点缀）
  const cSlab=0xd4dcd9,cSlabTop=0xe0e7e4,cSoffit=0x63717b,cFrame=0xccd4d2
  const cMullion=0x3c4a54,cCore=0x22323d,cSlotCore=0x1c2832,cSlotFrame=0x44535d
  const cGlassA=0x4d8ea6,cGlassB=0x44839b,cGlassMidA=0x3f778f,cGlassMidB=0x478199
  const cGlassCrown=0x65a3b9,cGlassPocket=0x244658,cGlassLobby=0x2b5266,cGlassDoor=0x3e748c
  const cRail=0x588ca0,cBrick=0x8e4335,cPlinth=0x56626a,cPier=0xc8d0ce
  const cRoofDeck=0x737e86,cCourtDeck=0xb7ab98,cGreen=0x648e50
  const cPenthouse=0x8e989f,cLouver=0x4b5862,cChiller=0xcbd2d4,cFan=0x44515b,cWarmLight=0xfff1cf

  // 确定性夜景亮窗分布（无随机，保证双塔一致且有自然层次）
  function litV(j,k,bias){
   return ((j*7+k*11+bias*5)%13)/15+.08
  }

  // 1. 退缩内芯体块与中央竖向深阴影缝骨架（左右双翼内芯 + 中央退凹缝脊）
  for(let s of duo)B(s*7.20,0,.24,12.20,32.60,61.26,cCore)
  B(0,0,.24,2.40,31.60,61.26,cSlotCore)
  for(let fz of duo){
   // 中央深阴影缝内的退凹玻璃与贯通竖向骨架脊柱
   B(0,fz*15.96,0,1.92,.24,61.50,0x25485c,curtain,.14)
   B(0,fz*16.32,0,.34,.56,61.56,cMullion)
   // 阴影缝左右内衬深灰铝框侧壁
   for(let s of duo)B(s*1.03,fz*16.68,0,.14,1.44,61.56,cSlotFrame)
   // 缝内逐层退缩暗灰连系横梁
   for(let m=1;m<=11;m++)B(0,fz*16.28,floorY[m]-.42,1.92,.52,.28,cSlotFrame)
  }

  // 2. 内缩台基与12道薄型浅灰水平悬挑板（左右分翼断开，保留中央深缝；带底面阴影吊板）
  for(let s of duo)B(s*7.40,0,0,12.60,34.40,.24,cPlinth,stone)
  B(0,0,0,2.20,31.60,.24,0x49545c,stone)
  for(let m=1;m<=12;m++){
   let isTop=m===12
   for(let s of duo){
    B(s*8.60,0,floorY[m]-.38,15.20,37.40,.38,isTop?cSlabTop:cSlab,isTop?roof:cornice)
    B(s*8.50,0,floorY[m]-.56,14.80,36.80,.18,cSoffit)
   }
  }

  // 3. 东西短立面（±z，主朝东吴门与西侧道路）：双翼透亮玻璃、交替折框与深灰竖挺
  for(let j=0;j<12;j++){
   let yBase=j===0?.08:floorY[j]
   let clearH=floorY[j+1]-.56-yBase
   let fh=floorY[j+1]-floorY[j]
   let isCrown=j===11,isGround=j===0
   for(let fz of duo){
    for(let s of duo){
     let gx=isGround?s*7.76:s*8.03
     let gw=isGround?13.32:13.86
     let gz=isGround?fz*16.95:fz*17.34
     let gc=isCrown?cGlassCrown:isGround?cGlassLobby:(j+s)%2?cGlassA:cGlassB
     let gv=isGround?.72:isCrown?.34:litV(j,s+2,fz+3)
     B(gx,gz,yBase,gw,.28,clearH,gc,curtain,gv)
     // 隔层在中央深缝两侧收口的浅灰竖向铝框（构成双层节奏折框）
     if(j%2===1){
      B(s*1.28,fz*17.85,floorY[j],.54,1.66,fh-.38,cFrame,cornice)
     }
    }
   }
  }
  // 2~12层东西立面与转角贯通深灰铝框竖挺（转角轻盈透亮）
  for(let fz of duo){
   for(let s of duo){
    for(let mx of [4.5,8.0,11.5])B(s*mx,fz*17.52,floorY[1],.22,.22,61.60-floorY[1],cMullion)
    B(s*14.94,fz*17.44,floorY[1],.24,.24,61.60-floorY[1],cMullion)
   }
  }

  // 4. 南北长立面（±x，2~12层）：透亮转角玻璃 + 隔层错落深凹露台、砖红内壁与浅灰框肋
  const pocketPairs=[[1,3],[0,3],[1,4],[0,2],[2,4]]
  for(let j=1;j<12;j++){
   let yBase=floorY[j],clearH=floorY[j+1]-.56-yBase,fh=floorY[j+1]-floorY[j]
   let isCrown=j===11,isPocketFloor=!isCrown&&j%2===1
   let pIdx=isPocketFloor?(j-1)/2:0
   let [pA,pB]=pocketPairs[pIdx]
   for(let s of duo){
    // 两侧透亮转角玻璃段（绕转角无实墙遮挡）
    for(let ez of duo){
     let gc=isCrown?cGlassCrown:(j+ez)%2?cGlassA:cGlassB
     B(s*14.84,ez*14.35,yBase,.28,5.62,clearH,gc,curtain,isCrown?.32:litV(j,ez+4,s+2))
    }
    if(isCrown){
     // 顶层通透加高淡青玻璃冠层与两道细框
     B(s*14.56,0,yBase,.28,22.96,clearH,cGlassCrown,curtain,.36)
     for(let ez of duo)B(s*15.52,ez*11.50,yBase,1.32,.38,fh-.38,cFrame,cornice)
    }else if(!isPocketFloor){
     // 偶数平层：连续微退蓝灰玻璃幕墙 + 两道错落竖向浅灰框肋
     B(s*14.48,0,yBase,.28,22.96,clearH,j%4===0?cGlassMidA:cGlassMidB,curtain,litV(j,3,s+4))
     let finZ=j%4===0?4.60:6.90
     for(let ez of duo)B(s*15.40,ez*finZ,yBase,1.56,.36,fh-.38,cFrame,cornice)
    }else{
     // 奇数凹台层：中段5跨玻璃，其中2跨深退形成阴影露台（带砖红内壁与玻璃栏板）
     for(let k=0;k<5;k++){
      let bz=-9.20+k*4.60
      let isP=k===pA||k===pB
      if(!isP){
       B(s*14.48,bz,yBase,.28,4.56,clearH,(j+k)%2?cGlassMidA:cGlassMidB,curtain,litV(j,k+1,s+2))
      }else{
       B(s*13.52,bz,yBase,.26,3.88,clearH,cGlassPocket,curtain,.18)
       for(let dz of duo)B(s*14.87,bz+dz*2.12,yBase,2.62,.34,fh-.38,cFrame,cornice)
       let cheekSide=(pIdx+k)%2?1:-1
       B(s*14.68,bz+cheekSide*1.91,yBase,1.96,.08,clearH,cBrick,fired)
       B(s*15.42,bz,yBase,.12,3.82,1.12,cRail,pane,.12)
      }
     }
    }
   }
  }
  // 2~12层长立面转角段深灰铝框竖挺
  for(let s of duo){
   for(let mz of [-14.30,-11.50,11.50,14.30])B(s*14.94,mz,floorY[1],.22,.22,61.60-floorY[1],cMullion)
  }

  // 5. 首层退缩柱廊与地面出入口（主入口朝向东吴门主轴，西侧设辅助入口，地面通行留空）
  const gH=floorY[1]-.56
  // 主轴侧（axisSide）：退缩大堂幕墙、高挑金属雨篷、砖红门柱与平齐花岗岩门槛
  B(axisSide*13.80,0,.08,.28,22.80,gH-.08,cGlassLobby,curtain,.84)
  for(let ez of duo)B(axisSide*14.55,ez*14.17,.08,.28,5.26,gH-.08,cGlassLobby,curtain,.66)
  for(let dz of duo)B(axisSide*14.32,dz*3.60,.16,1.15,.36,3.68,cMullion)
  B(axisSide*14.32,0,3.84,1.15,7.56,.32,cMullion)
  B(axisSide*14.08,0,.16,.22,6.84,3.68,cGlassDoor,curtain,.92)
  for(let dz of duo)B(axisSide*14.22,dz*1.20,.16,.16,.14,3.68,cPier)
  // 主入口高悬薄雨篷（标高4.16m以上，完全不阻挡行人通道）与底部筒灯
  B(axisSide*15.65,0,4.30,2.65,10.60,.26,cSlab,cornice)
  B(axisSide*15.55,0,4.16,2.40,10.20,.14,cSoffit)
  for(let dz of duo)B(axisSide*15.85,dz*2.60,4.10,.42,.42,.06,cWarmLight,bulb,.92)
  // 呼应实拍的入口侧砖红饰面厚柱与不越界门槛踏面
  B(axisSide*14.38,4.55,0,1.05,1.15,gH,cBrick,fired)
  B(axisSide*14.42,0,0,1.12,8.40,.16,0xbec3c2,stone)
  for(let pz of [-11.50,-7.60,7.60,11.50])B(axisSide*14.72,pz,0,.62,.62,gH,cPier,stone)

  // 外侧长立面首层退缩幕墙与柱廊
  B(-axisSide*14.05,0,.08,.28,22.80,gH-.08,cGlassLobby,curtain,.54)
  for(let ez of duo)B(-axisSide*14.55,ez*14.17,.08,.28,5.26,gH-.08,cGlassLobby,curtain,.48)
  for(let pz of [-11.50,-4.60,4.60,11.50])B(-axisSide*14.72,pz,0,.62,.62,gH,cPier,stone)

  // 四角与东西首层柱廊柱 + 西侧道路辅助入口（对应 future.js 西侧道路）
  for(let s of duo){
   for(let fz of duo){
    B(s*14.62,fz*17.02,0,.68,.68,gH,cPier,stone)
    for(let px of [4.50,11.50])B(s*px,fz*17.22,0,.62,.62,gH,cPier,stone)
   }
  }
  B(axisSide*8.00,-17.26,.08,4.20,.20,3.76,cGlassDoor,curtain,.82)
  B(axisSide*8.00,-17.30,3.84,4.60,.52,.32,cMullion)
  B(axisSide*8.00,-17.90,4.26,5.80,1.40,.24,cSlab,cornice)
  B(axisSide*8.00,-17.85,4.14,5.40,1.24,.12,cSoffit)

  // 6. 屋面建筑（最高65.56m<66m）：女儿墙、东中屋面小凹院与天窗、西中百叶机房与空调机组
  const rY=floorY[12]
  // 中央屋脊盖板与四周低女儿墙（可积雪）
  B(0,0,rY-.38,2.00,32.60,.38,0x6e7b84,roof)
  for(let s of duo)B(s*14.76,0,rY,.48,35.00,1.12,cSlab,roof)
  for(let fz of duo){
   for(let s of duo)B(s*8.00,fz*17.26,rY,13.04,.48,1.12,cSlab,roof)
   B(0,fz*16.10,rY,2.96,.44,1.12,0x6e7b84,roof)
  }

  // 围合屋面小凹院的抬升屋面找坡平台（凹院范围 lx -6.6..+6.6, lz +2.8..+11.6）
  B(0,-6.52,rY,29.00,18.64,.48,cRoofDeck,roof)
  B(0,13.72,rY,29.00,4.24,.48,cRoofDeck,roof)
  for(let s of duo)B(s*10.55,7.20,rY,7.90,8.80,.48,cRoofDeck,roof)

  // 屋面小凹院内部铺装、围护压顶框、两侧种植池与中央采光天窗
  B(0,7.20,rY,13.16,8.76,.12,cCourtDeck,stone)
  for(let cz of [2.94,11.46])B(0,cz,rY+.12,13.20,.28,.80,cFrame,cornice)
  for(let s of duo){
   B(s*6.46,7.20,rY+.12,.28,8.24,.80,cFrame,cornice)
   B(s*4.55,7.20,rY+.12,2.60,6.20,.34,0xc2c8c6,stone)
   B(s*4.55,7.20,rY+.46,2.16,5.76,.24,cGreen)
  }
  B(0,7.20,rY+.12,4.50,6.00,.44,cGlassA,curtain,.48)
  for(let tz of [5.20,7.20,9.20])B(0,tz,rY+.56,4.62,.20,.12,cSlab)

  // 屋面核心百叶机房（总顶高 61.60+0.48+3.12+0.36  65.56m）与侧翼楼梯间
  const dY=rY+.48
  B(0,-6.90,dY,14.00,9.40,3.12,cPenthouse,stone)
  for(let fz of duo)B(0,-6.90+fz*4.78,dY+.30,12.60,.16,2.52,cLouver,screenWall)
  for(let s of duo)B(s*7.08,-6.90,dY+.30,.16,8.00,2.52,cLouver,screenWall)
  B(0,-6.90,dY+3.12,14.90,10.30,.36,cSlabTop,roof)

  B(-axisSide*10.30,-6.90,dY,4.20,5.80,2.24,0x96a0a6,stone)
  B(-axisSide*10.30,-6.90,dY+2.24,4.60,6.20,.24,cSlab,roof)

  // 屋面空调机组、冷却塔、百叶挡板与管沟走道
  for(let s of duo){
   for(let uz of [4.40,7.20,10.00]){
    B(s*10.55,uz,dY,2.80,2.00,1.48,cChiller,condenser)
    B(s*10.55,uz,dY+1.48,2.20,1.50,.16,cFan,roof)
   }
   B(s*12.60,7.20,dY,.24,8.20,1.85,0x63717b,screenWall)
   B(s*9.60,.50,dY,.90,4.60,.45,0x8c969d,roof)
  }
  for(let uz of [-9.10,-4.70]){
   B(axisSide*10.30,uz,dY,3.40,3.20,1.72,0xc2cacd,condenser)
   B(axisSide*10.30,uz,dY+1.72,2.60,2.40,.18,cFan,roof)
  }
 })
}
// 未来校区「教学中心」：六层错层折返灰框主楼、红砖竖向插板、退台双百叶机房与阶梯错位端面
function futureTeachingHall(){
 const slabGrey=0xc8cac5,slabBright=0xd8dad5,slabMid=0xb5b8b3,plinthCol=0x9a9ea0
 const trimDark=0x32373d,soffitDark=0x262c32,railCol=0x3c434a,railTop=0x2a3036
 const glassHi=0x264c5e,glassMid=0x214454,glassLow=0x1b3644,glassDeep=0x172d38
 const brickSun=0xaa543d,brickShade=0x934632,louverDark=0x463a34,roofDeck=0x7f858a
 const stonePanel=0xd0d2cd,seamCol=0x8d9190,ventWhite=0xe5e7e2

 // 地面树障覆盖：79x33主体 + 入口前踏步平台（严守 x±39.5, z±16.5，台阶至 z18.6）
 cover(0,0,79,33)
 cover(-15.0,17.4,11.6,2.8)

 function boxX(x1,x2,z1,z2,y1,y2,col,kind=0,v=0){
  B((x1+x2)*.5,(z1+z2)*.5,y1,x2-x1,z2-z1,y2-y1,col,kind,v)
 }
 // 沿 X 向布设分段玻璃幕墙（确定性夜灯分布，无随机）
 function glassX(x1,x2,z,y1,y2,bays,col,seedOff,thick=.34){
  let bw=(x2-x1)/bays
  for(let i=0;i<bays;i++){
   let a=x1+i*bw,b=a+bw-.02
   let v=.14+((i*7+seedOff*5)%9)*.076
   boxX(a,b,z-thick*.5,z+thick*.5,y1,y2,tint(col,.96+(i%3)*.03),curtain,v)
  }
 }
 // 沿 Z 向布设端面分段玻璃幕墙
 function glassZ(x,z1,z2,y1,y2,bays,col,seedOff,thick=.34){
  let bd=(z2-z1)/bays
  for(let i=0;i<bays;i++){
   let a=z1+i*bd,b=a+bd-.02
   let v=.15+((i*5+seedOff*7)%9)*.074
   boxX(x-thick*.5,x+thick*.5,a,b,y1,y2,tint(col,.96+(i%3)*.03),curtain,v)
  }
 }
 // 沿 X 向外廊金属护栏（透空竖格栅+顶部扶手）
 function railX(x1,x2,z,y,h=1.02){
  boxX(x1,x2,z-.05,z+.05,y+.04,y+h-.08,railCol,screenWall)
  boxX(x1,x2,z-.07,z+.07,y+h-.08,y+h,railTop,cornice)
 }
 // 沿 Z 向端面露台护栏
 function railZ(x,z1,z2,y,h=1.02){
  boxX(x-.05,x+.05,z1,z2,y+.04,y+h-.08,railCol,screenWall)
  boxX(x-.07,x+.07,z1,z2,y+h-.08,y+h,railTop,cornice)
 }
 // 沿 X 向竖向深色结构肋/立挺
 function finsX(x1,x2,z,y1,y2,n,col=trimDark){
  for(let i=1;i<=n;i++){
   let x=x1+(x2-x1)*i/(n+1)
   boxX(x-.11,x+.11,z-.14,z+.14,y1,y2,col)
  }
 }

 //
 // 1. 地面台基、阴影勒脚与入口台阶平台 (y 0..0.45)
 //
 boxX(-38.6,38.6,-1.50,15.90,0,.45,plinthCol,stone)
 boxX(-36.8,36.8,-15.80,-1.52,0,.45,plinthCol,stone)
 boxX(-38.2,38.2,15.55,15.92,0,.16,trimDark)
 boxX(-36.4,36.4,-15.82,-15.48,0,.16,trimDark)
 // 主入口宽大三级石阶（z 15.90..18.60，不超 z20 且便于步行）
 boxX(-19.6,-10.4,15.90,17.00,0,.45,0xbdbbb5,stone)
 boxX(-19.8,-10.2,17.00,17.80,0,.30,0xb3b1ab,stone)
 boxX(-20.0,-10.0,17.80,18.60,0,.15,0xa8a7a1,stone)
 boxX(-20.0,-19.62,15.90,18.60,0,.48,slabMid,stone)
 boxX(-10.38,-10.0,15.90,18.60,0,.48,slabMid,stone)
 boxX(10.8,17.2,-16.42,-15.80,0,.28,0xb3b1ab,stone)

 //
 // 2. 内部深色实体核与六层主楼板（退让于所有凹口之内）
 //
 boxX(-34.2,34.2,-11.80,9.95,.45,29.60,soffitDark)
 // 五层中间主结构楼板 + 顶层主屋面板 (x -36.8..36.8, z -15.4..14.2)
 for(let [y1,y2] of [[4.85,5.45],[9.50,10.15],[14.30,14.95],[19.75,20.45],[24.50,25.15]]){
  boxX(-36.8,36.8,-15.40,14.20,y1,y2,slabMid,cornice)
 }
 boxX(-36.8,36.8,-15.40,14.20,29.05,29.75,roofDeck,roof)

 //
 // 3. 主立面 (+z，参照 234.jpg / 228.jpg 分层错位折返灰框与红砖竖板)
 //

 // --- 一层 F1 (y 0.45..4.85)：退凹落地外廊、深墨色幕墙与左偏双层挑空门厅 ---
 // 左侧外廊深墨玻璃与廊柱 (x -37.8..-18.3)
 glassX(-37.8,-18.3,13.40,.46,4.62,4,glassLow,1)
 boxX(-37.8,-18.3,13.30,14.20,4.62,4.84,trimDark)
 for(let cx of [-36.2,-30.4,-24.6,-19.6])boxX(cx-.26,cx+.26,14.65,15.18,.46,4.84,trimDark)
 // 右侧外廊深墨玻璃与廊柱 (x -11.2..37.8)
 glassX(-11.2,37.8,13.40,.46,4.62,8,glassLow,2)
 boxX(-11.2,37.8,13.30,14.20,4.62,4.84,trimDark)
 for(let i=0;i<8;i++){
  let cx=-9.2+i*6.45
  boxX(cx-.26,cx+.26,14.65,15.18,.46,4.84,trimDark)
 }
 // 主入口退凹双层门厅 (x -18.2..-11.8, y 0.45..9.48)
 boxX(-18.2,-11.8,11.35,11.60,.46,9.48,soffitDark)
 glassX(-18.0,-12.0,11.82,.46,9.48,3,glassDeep,9,.30)
 boxX(-18.0,-12.0,11.88,12.06,3.62,3.82,slabBright)
 for(let mx of [-17.85,-15.95,-14.05,-12.15])boxX(mx-.07,mx+.07,11.88,12.06,.46,3.82,slabBright)
 for(let hx of [-15.22,-14.78])boxX(hx-.03,hx+.03,12.06,12.16,1.25,2.05,0xd9cfa8)
 // 入口深色金属悬挑雨棚与底面暖光筒灯
 boxX(-18.05,-11.95,12.02,16.12,3.92,4.28,trimDark,cornice)
 boxX(-18.05,-11.95,12.02,16.16,4.28,4.36,0x5e666d,roof)
 for(let lx of [-16.3,-13.7])boxX(lx-.22,lx+.22,14.30,14.74,3.86,3.92,0xffeec4,bulb,.85)
 // 入口左侧竖向红砖端墙（贯通一二层，呼应 234.jpg 门厅左红砖）
 boxX(-18.42,-18.02,11.65,15.65,.46,4.84,brickShade,fired)
 boxX(-18.42,-18.02,11.65,15.65,4.85,5.44,trimDark)
 boxX(-18.42,-18.02,11.65,15.65,5.45,9.48,brickSun,fired)
 // 入口右侧通高浅灰折返框柱（自二层直落地面）
 boxX(-11.98,-11.18,11.65,16.08,.46,9.49,slabGrey,stone)

 // --- 二层 F2 (y 4.85..10.15)：左侧闭合灰框 + 右侧通长悬挑廊道 ---
 // 左侧二层闭合灰框 (x -38.8..-18.0)
 boxX(-38.8,-18.0,14.22,15.96,4.85,5.45,slabGrey,cornice)
 boxX(-38.6,-18.1,14.22,15.86,4.77,4.85,soffitDark)
 boxX(-38.8,-38.15,14.22,15.96,5.46,9.49,slabGrey,stone)
 boxX(-18.55,-17.95,15.66,15.96,5.46,9.49,slabGrey,stone)
 glassX(-38.10,-18.56,14.42,5.46,9.48,4,glassMid,3)
 railX(-38.12,-18.58,15.72,5.45)
 finsX(-38.10,-18.56,14.66,5.46,9.48,2)
 // 右侧二层通长悬挑带 (x -11.98..38.8)
 boxX(-11.98,38.80,14.22,16.08,4.85,5.45,slabGrey,cornice)
 boxX(-11.98,38.80,15.96,16.12,5.32,5.46,slabBright,cornice)
 boxX(-11.90,38.60,14.22,15.96,4.77,4.85,soffitDark)
 glassX(-11.15,38.15,14.42,5.46,9.48,8,glassMid,4)
 railX(-11.12,38.45,15.82,5.45)
 finsX(-11.15,38.15,14.66,5.46,9.48,5)

 // --- 三层 F3 (y 9.50..14.95)：左侧通廊 + 中右红砖凹槽 + 右侧最宽悬挑 ---
 // 左侧三层灰框带 (x -38.5..+1.5)
 boxX(-38.50,1.50,14.22,15.96,9.50,10.15,slabGrey,cornice)
 boxX(-38.30,1.40,14.22,15.86,9.42,9.50,soffitDark)
 boxX(-38.50,-37.88,14.22,15.96,10.16,14.29,slabGrey,stone)
 boxX(.78,1.48,14.22,15.96,10.16,14.29,slabGrey,stone)
 glassX(-37.85,.75,14.42,10.16,14.28,7,glassMid,5)
 railX(-37.85,.72,15.72,10.15)
 finsX(-37.85,.75,14.66,10.16,14.28,4)
 // 中右三层深退凹露台与红砖竖向侧壁 (x +1.5..+5.3)
 boxX(1.50,1.92,12.10,15.72,10.16,14.29,brickSun,fired)
 boxX(1.94,5.28,11.82,12.04,10.16,14.29,soffitDark)
 glassX(1.95,5.26,12.22,10.16,14.28,2,glassDeep,6,.30)
 boxX(1.50,5.30,12.10,15.70,9.50,10.15,slabMid,cornice)
 boxX(1.50,5.30,12.10,15.70,14.18,14.30,soffitDark)
 railX(1.98,5.24,15.52,10.15)
 boxX(5.30,6.02,12.10,16.38,10.16,14.29,slabGrey,stone)
 // 右侧三层大幅悬挑翼 (x +5.3..+39.45)
 boxX(5.30,39.45,14.22,16.38,9.50,10.15,slabGrey,cornice)
 boxX(5.30,39.48,16.26,16.42,10.00,10.16,slabBright,cornice)
 boxX(5.40,39.25,14.22,16.26,9.42,9.50,soffitDark)
 glassX(6.05,38.45,14.42,10.16,14.28,6,glassHi,7)
 railX(6.08,38.90,16.08,10.15)
 finsX(6.05,38.45,14.66,10.16,14.28,3)

 // --- 四层 F4 (y 14.30..20.45)：高挑主展层，左侧悬挑C框 + 红砖槽 + 60m通长玻璃带 ---
 // 左侧四层悬挑灰框 (x -39.3..-23.5)
 boxX(-39.30,-23.50,14.22,16.25,14.30,14.95,slabGrey,cornice)
 boxX(-39.30,-23.50,14.22,16.25,19.75,20.45,slabGrey,cornice)
 boxX(-39.10,-23.60,14.22,16.12,14.22,14.30,soffitDark)
 boxX(-39.30,-38.55,14.22,16.25,14.96,19.74,slabGrey,stone)
 boxX(-24.22,-23.52,14.22,16.25,14.96,19.74,slabGrey,stone)
 glassX(-38.52,-24.25,14.42,14.96,19.74,3,glassHi,8)
 railX(-38.50,-24.28,15.96,14.95)
 finsX(-38.52,-24.25,14.66,14.96,19.74,1)
 // 左侧四层竖向阴影槽与红砖侧壁 (x -23.5..-20.1)
 boxX(-23.50,-23.08,12.15,16.05,14.96,19.74,brickSun,fired)
 boxX(-23.06,-20.14,11.82,12.04,14.96,19.74,soffitDark)
 glassX(-23.05,-20.15,12.22,14.96,19.74,2,glassDeep,10,.30)
 boxX(-23.50,-20.10,12.15,15.65,14.30,14.95,slabMid,cornice)
 boxX(-23.50,-20.10,12.15,15.65,19.64,19.75,soffitDark)
 railX(-23.02,-20.18,15.45,14.95)
 // 右侧四层 60m 通长高挑玻璃带 (x -20.1..+38.8)
 boxX(-20.10,-19.35,12.15,16.18,14.30,20.45,slabGrey,stone)
 boxX(-19.34,38.80,14.22,16.18,14.30,14.95,slabGrey,cornice)
 boxX(-19.34,38.80,14.22,16.18,19.75,20.45,slabGrey,cornice)
 boxX(-19.34,38.84,16.06,16.22,20.30,20.46,slabBright,cornice)
 boxX(-19.25,38.65,14.22,16.06,14.22,14.30,soffitDark)
 glassX(-19.32,38.25,14.42,14.96,19.74,11,glassHi,11)
 railX(-19.30,38.45,15.90,14.95)
 finsX(-19.32,38.25,14.66,14.96,19.74,6)

 // --- 五六层 F5–F6 (y 19.75..30.06)：左翼 + 双层红砖大竖板 + 空中露台凹槽 + 右翼石材挂板与挑檐 ---
 // 填补四层凹槽上方五层露台底板 (x -23.5..-20.1)
 boxX(-23.50,-20.10,12.15,15.75,19.75,20.45,slabGrey,cornice)
 // 左翼五六层 (x -38.5..-14.2)
 boxX(-38.50,-14.20,14.22,15.80,24.50,25.15,slabGrey,cornice)
 boxX(-38.35,-14.25,14.22,15.68,24.42,24.50,soffitDark)
 boxX(-38.60,-10.20,14.22,15.96,29.05,29.62,trimDark,cornice)
 boxX(-38.80,-10.10,14.22,16.25,29.63,30.05,slabBright,roof)
 boxX(-38.50,-37.90,14.22,15.80,20.46,24.49,slabGrey,stone)
 boxX(-38.50,-37.90,14.22,15.80,25.16,29.04,slabGrey,stone)
 glassX(-37.88,-14.24,14.42,20.46,24.48,5,glassMid,12)
 railX(-37.85,-14.26,15.56,20.45)
 finsX(-37.88,-14.24,14.66,20.46,24.48,2)
 glassX(-37.88,-14.24,14.42,25.16,29.04,5,glassHi,13)
 railX(-37.85,-14.26,15.56,25.15)
 finsX(-37.88,-14.24,14.66,25.16,29.04,2)

 // 五六层标志性双层锈红砖大竖板 (x -14.2..-10.2)
 boxX(-14.20,-10.20,10.25,15.85,20.46,24.48,brickSun,fired)
 boxX(-14.22,-10.18,10.25,15.72,24.49,25.14,trimDark)
 boxX(-14.20,-10.20,10.25,15.85,25.15,29.04,brickSun,fired)

 // 五六层深退凹空中露台缺口 (x -10.2..-6.8)
 boxX(-10.20,-6.80,10.20,15.75,19.75,20.45,slabMid,cornice)
 boxX(-10.18,-6.82,10.02,10.24,20.46,24.48,soffitDark)
 glassX(-10.16,-6.84,10.44,20.46,24.48,1,glassDeep,14,.30)
 railX(-10.16,-6.84,15.55,20.45)
 boxX(-10.20,-6.80,10.20,14.65,24.50,25.15,slabMid,cornice)
 boxX(-10.18,-6.82,10.02,10.24,25.16,29.04,soffitDark)
 glassX(-10.16,-6.84,10.44,25.16,29.04,1,glassDeep,15,.30)
 railX(-10.16,-6.84,14.46,25.15)

 // 右翼五六层 (x -6.8..+39.45)
 boxX(-6.80,-5.95,10.30,16.12,20.46,29.60,slabGrey,stone)
 boxX(-5.94,39.25,14.22,16.22,24.50,25.15,slabGrey,cornice)
 boxX(-5.90,39.10,14.22,16.10,24.42,24.50,soffitDark)
 boxX(-6.90,39.25,14.22,16.24,29.05,29.62,trimDark,cornice)
 boxX(-7.00,39.50,14.22,16.48,29.63,30.06,slabBright,roof)
 // 五层右翼玻璃带 (x -5.9..+22.0)
 glassX(-5.92,22.02,14.42,20.46,24.48,5,glassMid,16)
 railX(-5.90,22.00,15.92,20.45)
 finsX(-5.92,22.02,14.66,20.46,24.48,3)
 // 五层右端浅灰石材实墙挂板（参照 228/234 形制分区；因照片铭牌为学术交流中心，此处不添加未确认文字）
 boxX(22.05,39.25,14.25,16.22,20.46,24.49,stonePanel,stone)
 for(let sx of [25.5,29.0,32.5,36.0])boxX(sx-.03,sx+.03,16.22,16.25,20.52,24.44,seamCol)
 boxX(22.10,39.20,16.22,16.25,22.44,22.50,seamCol)
 // 六层右翼通长玻璃幕墙与转角黑钢柱 (x -5.9..+38.6)
 glassX(-5.92,38.55,14.42,25.16,29.04,8,glassHi,17)
 railX(-5.90,38.85,15.92,25.15)
 finsX(-5.92,38.55,14.66,25.16,29.04,4)
 boxX(38.60,39.05,15.68,16.12,25.16,29.04,trimDark)

 //
 // 4. 东西两端面 (±x)：参照 261.jpg / 276.jpg 阶梯错位与转角幕墙
 //

 // --- 东端面 (-x，对应 261.jpg 前景右侧端面：前半段外挑、后半段内收、四层浅灰石板) ---
 // 前半段楼板挑出 (z -1.50..14.20)
 boxX(-38.80,-36.82,-1.50,14.20,4.85,5.45,slabGrey,cornice)
 boxX(-38.50,-36.82,-1.50,14.20,9.50,10.15,slabGrey,cornice)
 boxX(-39.30,-36.82,-1.50,14.20,14.30,14.95,slabGrey,cornice)
 boxX(-39.30,-36.82,-1.50,14.20,19.75,20.45,slabGrey,cornice)
 boxX(-38.50,-36.82,-1.50,14.20,24.50,25.15,slabGrey,cornice)
 boxX(-38.60,-36.82,-1.50,14.20,29.05,29.62,trimDark,cornice)
 boxX(-38.80,-36.82,-1.50,14.20,29.63,30.05,slabBright,roof)
 // 前半段转角玻璃与护栏 (x -38.10)
 glassZ(-38.10,-1.25,14.20,.46,4.84,2,glassLow,21)
 glassZ(-38.10,-1.25,14.20,5.46,9.48,2,glassMid,22)
 glassZ(-38.10,-1.25,14.20,10.16,14.28,2,glassMid,23)
 glassZ(-38.10,5.22,14.20,14.96,19.74,1,glassHi,24)
 glassZ(-38.10,-1.25,14.20,20.46,24.48,2,glassMid,25)
 glassZ(-38.10,-1.25,14.20,25.16,29.04,2,glassHi,26)
 railZ(-38.52,-1.30,14.20,5.45)
 railZ(-38.28,-1.30,14.20,10.15)
 railZ(-38.28,-1.30,14.20,20.45)
 // 东端面四层阶梯错位处浅灰实墙石板（直接呼应 261.jpg）
 boxX(-39.18,-38.02,-1.52,5.20,14.96,19.74,stonePanel,stone)
 boxX(-38.02,-36.22,-1.52,-1.12,14.96,19.74,stonePanel,stone)
 boxX(-39.21,-39.18,1.80,1.86,15.02,19.68,seamCol)
 // 阶梯错位转折面封口玻璃 (z -1.50, x -38.10..-36.20)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,31],[5.46,9.48,glassMid,32],[10.16,14.28,glassMid,33],[20.46,24.48,glassMid,34],[25.16,29.04,glassHi,35]]){
  glassX(-38.05,-36.22,-1.48,y1,y2,1,c,s,.28)
 }
 // 东端面后半段内收翼 (z -15.40..-1.52, x -37.25..-36.82)
 for(let [y1,y2] of [[4.85,5.45],[9.50,10.15],[14.30,14.95],[19.75,20.45],[24.50,25.15]]){
  boxX(-37.25,-36.82,-15.40,-1.52,y1,y2,slabGrey,cornice)
 }
 boxX(-37.30,-36.82,-15.40,-1.52,29.05,29.62,trimDark,cornice)
 boxX(-37.45,-36.82,-15.40,-1.52,29.63,30.05,slabBright,roof)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,36],[5.46,9.48,glassMid,37],[10.16,14.28,glassMid,38],[14.96,19.74,glassHi,39],[20.46,24.48,glassMid,40],[25.16,29.04,glassHi,41]]){
  glassZ(-36.20,-14.65,-1.60,y1,y2,2,c,s)
 }
 for(let ry of [5.45,10.15,14.95,20.45])boxX(-37.06,-36.96,-14.90,-1.62,ry+.05,ry+.96,railCol,screenWall)

 // --- 西端面 (+x，面向长拱廊侧，同构阶梯错位 + 五层石板转角延续 276.jpg) ---
 // 前半段楼板挑出 (z -1.50..14.20)
 boxX(36.82,38.80,-1.50,14.20,4.85,5.45,slabGrey,cornice)
 boxX(36.82,39.45,-1.50,14.20,9.50,10.15,slabGrey,cornice)
 boxX(36.82,38.80,-1.50,14.20,14.30,14.95,slabGrey,cornice)
 boxX(36.82,38.80,-1.50,14.20,19.75,20.45,slabGrey,cornice)
 boxX(36.82,39.25,-1.50,14.20,24.50,25.15,slabGrey,cornice)
 boxX(36.82,39.25,-1.50,14.20,29.05,29.62,trimDark,cornice)
 boxX(36.82,39.50,-1.50,14.20,29.63,30.06,slabBright,roof)
 // 前半段玻璃、五层转角石材板与护栏
 glassZ(38.10,-1.25,14.20,.46,4.84,2,glassLow,42)
 glassZ(38.10,-1.25,14.20,5.46,9.48,2,glassMid,43)
 glassZ(38.10,-1.25,14.20,10.16,14.28,2,glassHi,44)
 glassZ(38.10,-1.25,14.20,14.96,19.74,2,glassHi,45)
 glassZ(38.10,-1.25,4.20,20.46,24.48,1,glassMid,46)
 boxX(38.15,39.25,4.22,14.24,20.46,24.49,stonePanel,stone)
 boxX(39.25,39.28,9.20,9.26,20.52,24.44,seamCol)
 glassZ(38.10,-1.25,14.20,25.16,29.04,2,glassHi,47)
 railZ(38.52,-1.30,14.20,5.45)
 railZ(39.10,-1.30,14.20,10.15)
 railZ(38.52,-1.30,14.20,14.95)
 // 阶梯错位转折面封口玻璃 (z -1.50, x 36.20..38.10)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,48],[5.46,9.48,glassMid,49],[10.16,14.28,glassMid,50],[14.96,19.74,glassHi,51],[20.46,24.48,glassMid,52],[25.16,29.04,glassHi,53]]){
  glassX(36.22,38.05,-1.48,y1,y2,1,c,s,.28)
 }
 // 西端面后半段内收翼 (z -15.40..-1.52, x 36.82..37.25)
 for(let [y1,y2] of [[4.85,5.45],[9.50,10.15],[14.30,14.95],[19.75,20.45],[24.50,25.15]]){
  boxX(36.82,37.25,-15.40,-1.52,y1,y2,slabGrey,cornice)
 }
 boxX(36.82,37.30,-15.40,-1.52,29.05,29.62,trimDark,cornice)
 boxX(36.82,37.45,-15.40,-1.52,29.63,30.05,slabBright,roof)
 for(let [y1,y2,c,s] of [[.46,4.84,glassLow,54],[5.46,9.48,glassMid,55],[10.16,14.28,glassMid,56],[14.96,19.74,glassHi,57],[20.46,24.48,glassMid,58],[25.16,29.04,glassHi,59]]){
  glassZ(36.20,-14.65,-1.60,y1,y2,2,c,s)
 }
 for(let ry of [5.45,10.15,14.95,20.45])boxX(36.96,37.06,-14.90,-1.62,ry+.05,ry+.96,railCol,screenWall)

 //
 // 5. 背立面 (-z，参照 261.jpg 教学中心南立面：通长四层玻璃带与红砖凹槽)
 //
 // 悬挑层间灰框与顶檐 (z -16.18..-15.42)
 boxX(-37.25,37.25,-16.12,-15.42,4.85,5.45,slabGrey,cornice)
 boxX(-37.25,-16.80,-16.15,-15.42,9.50,10.15,slabGrey,cornice)
 boxX(-12.60,37.25,-16.15,-15.42,9.50,10.15,slabGrey,cornice)
 boxX(-37.25,37.25,-16.22,-15.42,14.30,14.95,slabGrey,cornice)
 boxX(-37.25,37.25,-16.18,-15.42,19.75,20.45,slabGrey,cornice)
 boxX(-37.25,-12.80,-16.15,-15.42,24.50,25.15,slabGrey,cornice)
 boxX(-5.80,37.25,-16.15,-15.42,24.50,25.15,slabGrey,cornice)
 // 背立面顶部深色挑檐与压顶（在五六层凹槽处自然断开）
 boxX(-37.30,-9.80,-16.20,-15.42,29.05,29.62,trimDark,cornice)
 boxX(-5.90,37.30,-16.20,-15.42,29.05,29.62,trimDark,cornice)
 boxX(-37.45,-9.75,-16.42,-15.42,29.63,30.05,slabBright,roof)
 boxX(-5.95,37.45,-16.42,-15.42,29.63,30.05,slabBright,roof)

 // 背立面一层退凹外廊与次入口 (y 0.46..4.84)
 glassX(-36.00,36.00,-13.85,.46,4.64,6,glassLow,61)
 for(let i=0;i<6;i++){
  let cx=-30.0+i*12.0
  boxX(cx-.26,cx+.26,-15.18,-14.68,.46,4.84,trimDark)
 }
 boxX(11.0,17.0,-16.10,-13.95,3.85,4.18,trimDark,cornice)
 boxX(11.0,17.0,-16.14,-13.95,4.18,4.26,0x5e666d,roof)
 for(let dx of [11.2,16.8])boxX(dx-.12,dx+.12,-14.12,-13.95,.46,3.85,slabBright)

 // 背立面二层玻璃带与护栏 (y 5.46..9.48)
 glassX(-36.00,36.00,-14.62,5.46,9.48,7,glassMid,62)
 railX(-36.40,36.40,-15.86,5.45)

 // 背立面三层玻璃带 + 红砖折返凹槽（参照 261.jpg 前景左下三层红砖）
 glassX(-36.00,-17.05,-14.62,10.16,14.28,3,glassMid,63)
 railX(-36.40,-17.05,-15.88,10.15)
 boxX(-17.02,-16.58,-15.85,-12.35,10.16,14.29,brickSun,fired)
 glassX(-16.55,-13.02,-12.50,10.16,14.28,1,glassDeep,64,.30)
 boxX(-13.00,-12.40,-16.12,-12.35,10.16,14.29,slabGrey,stone)
 boxX(-16.55,-13.02,-15.60,-15.50,10.20,11.12,railCol,screenWall)
 glassX(-12.35,36.00,-14.62,10.16,14.28,6,glassMid,65)
 railX(-12.35,36.40,-15.88,10.15)

 // 背立面四层通长无间断玻璃带（呼应 261.jpg 连续四层横窗）
 glassX(-36.00,36.00,-14.62,14.96,19.74,8,glassHi,66)
 railX(-36.40,36.40,-15.92,14.95)
 finsX(-36.00,36.00,-14.84,14.96,19.74,4)

 // 背立面五六层双翼与双层红砖凹槽（参照 261.jpg 上部深退凹红砖墙）
 glassX(-36.00,-12.85,-14.62,20.46,24.48,3,glassMid,67)
 glassX(-36.00,-12.85,-14.62,25.16,29.04,3,glassHi,68)
 boxX(-36.40,-12.85,-15.88,-15.78,20.50,21.42,railCol,screenWall)
 boxX(-36.40,-12.85,-15.88,-15.78,25.20,26.12,railCol,screenWall)
 // 双层红砖侧壁与露台空隙 (x -12.8..-5.8)
 boxX(-12.80,-9.80,-15.85,-11.20,20.46,24.48,brickSun,fired)
 boxX(-12.82,-9.78,-15.72,-11.20,24.49,25.14,trimDark)
 boxX(-12.80,-9.80,-15.85,-11.20,25.15,29.04,brickSun,fired)
 glassX(-9.76,-6.22,-11.55,20.46,24.48,1,glassDeep,69,.30)
 glassX(-9.76,-6.22,-11.55,25.16,29.04,1,glassDeep,70,.30)
 boxX(-9.80,-6.20,-15.40,-11.40,24.50,25.15,slabMid,cornice)
 boxX(-9.76,-6.24,-15.55,-15.45,20.50,21.42,railCol,screenWall)
 boxX(-9.76,-6.24,-15.20,-15.10,25.20,26.12,railCol,screenWall)
 boxX(-6.20,-5.45,-16.12,-11.40,20.46,29.60,slabGrey,stone)
 // 西半部五六层玻璃带 (x -5.4..+36.0)
 glassX(-5.42,36.00,-14.62,20.46,24.48,5,glassMid,71)
 glassX(-5.42,36.00,-14.62,25.16,29.04,5,glassHi,72)
 boxX(-5.40,36.40,-15.88,-15.78,20.50,21.42,railCol,screenWall)
 boxX(-5.40,36.40,-15.88,-15.78,25.20,26.12,railCol,screenWall)
 finsX(-5.42,36.00,-14.84,25.16,29.04,2)

 //
 // 6. 屋顶女儿墙、一大一小退台百叶机房 (+4.8m 至 y34.80) 与露台设备
 //
 // 主屋面四周低女儿墙压顶 (y 30.06..30.58)
 boxX(-38.60,-10.20,15.65,16.15,30.06,30.56,slabGrey,roof)
 boxX(-6.80,39.25,15.85,16.35,30.06,30.56,slabGrey,roof)
 boxX(-37.25,-9.80,-16.28,-15.78,30.06,30.56,slabGrey,roof)
 boxX(-5.90,37.25,-16.28,-15.78,30.06,30.56,slabGrey,roof)
 boxX(-38.65,-38.15,-1.50,15.65,30.06,30.56,slabGrey,roof)
 boxX(38.75,39.25,-1.50,15.85,30.06,30.56,slabGrey,roof)
 boxX(-37.30,-36.80,-15.78,-1.50,30.06,30.56,slabGrey,roof)
 boxX(36.80,37.30,-15.78,-1.50,30.06,30.56,slabGrey,roof)

 // 屋顶大块退台机房（左侧 -x，深褐透空百叶 + 右侧锈红砖体块 + 浅灰挑檐顶板，高至 34.80）
 boxX(-31.4,-4.9,-11.0,7.0,29.76,34.34,0x2a2422)
 // 三向深褐百叶围护 (screenWall)
 boxX(-32.2,-4.9,7.02,7.58,29.95,34.34,louverDark,screenWall)
 boxX(-32.2,-4.9,-11.58,-11.02,29.95,34.34,louverDark,screenWall)
 boxX(-32.2,-31.42,-11.0,7.0,29.95,34.34,louverDark,screenWall)
 for(let mx of [-31.8,-25.2,-18.6,-12.0,-5.3]){
  boxX(mx-.18,mx+.18,7.48,7.68,29.95,34.34,trimDark)
  boxX(mx-.18,mx+.18,-11.68,-11.48,29.95,34.34,trimDark)
 }
 // 大机房右侧锈红砖端块与露台门（参照 234.jpg 屋顶红砖）
 boxX(-4.88,-1.10,-11.0,7.10,29.76,34.34,brickShade,fired)
 boxX(-1.12,-.98,-2.4,2.2,30.00,33.10,glassDeep,curtain,.22)
 boxX(-4.92,-4.78,7.08,7.56,29.95,34.34,trimDark)
 // 大机房浅灰悬挑顶板与屋面（可积雪）
 boxX(-33.0,-.5,-12.25,8.25,34.35,34.80,slabBright,roof)
 boxX(-32.2,-1.2,-11.4,7.4,34.80,34.92,roofDeck,roof)

 // 屋顶小块退台机房（右侧 +x，深褐透空百叶 + 浅灰角柱与挑檐顶板，高至 34.80）
 boxX(8.1,26.9,-11.0,6.2,29.76,34.34,0x2a2422)
 boxX(7.4,27.6,6.22,6.78,29.95,34.34,louverDark,screenWall)
 boxX(7.4,27.6,-11.58,-11.02,29.95,34.34,louverDark,screenWall)
 boxX(7.4,8.08,-11.0,6.2,29.95,34.34,louverDark,screenWall)
 boxX(26.92,27.6,-11.0,6.2,29.95,34.34,louverDark,screenWall)
 // 四角浅灰立柱与中部竖挺
 for(let cx of [7.4,27.05])for(let cz of [-11.58,6.22])boxX(cx,cx+.55,cz,cz+.58,29.95,34.34,slabGrey,stone)
 for(let mx of [12.5,17.5,22.5])boxX(mx-.16,mx+.16,6.68,6.84,29.95,34.34,trimDark)
 // 小机房浅灰悬挑顶板与屋面
 boxX(6.6,28.4,-12.25,7.45,34.35,34.80,slabBright,roof)
 boxX(7.4,27.6,-11.4,6.6,34.80,34.92,roofDeck,roof)

 // 屋顶露台护栏、检修步道、低矮机电与细白风管/避雷针（呼应 234.jpg 屋顶剪影）
 railX(-32.2,-1.1,10.60,29.76,1.08)
 railX(-1.1,7.4,10.60,29.76,1.08)
 railX(7.4,28.2,10.60,29.76,1.08)
 boxX(-1.1,7.4,-8.5,10.2,29.76,29.92,0x949a9e,roof)
 for(let i=0;i<3;i++)boxX(.4+i*2.2,1.9+i*2.2,-6.8,-4.2,29.92,31.15,0xc6cac7,condenser)
 boxX(29.8,34.4,-6.5,-2.5,29.76,30.85,slabMid,cornice)
 boxX(29.7,34.5,-6.6,-2.4,30.85,30.98,roofDeck,roof)
 for(let [vx,vz,yh] of [[-35.5,13.6,31.9],[-13.5,13.4,32.1],[-6.2,13.6,32.2],[22.6,6.9,36.2],[24.4,6.9,35.9],[-4.4,-10.5,36.1]]){
  boxX(vx-.08,vx+.08,vz-.08,vz+.08,29.80,yh,ventWhite)
 }
}
// 未来校区东侧学生公寓 1~7 号楼（方格蓝绿外廊、通风格栅、暗蓝楼梯间、黑白连接体、无窗白端墙）
function lakeCourt(n){
 const id=clamp(round(n||1),1,7)
 const tall=id>3,enclosed=id===2||id===5
 const w=tall?34:39,d=tall?30:33,f=tall?7:6,wing=9
 const hw=w*.5,hd=d*.5,innerW=w-wing*2
 const F0=4.05,F=3.6,Htot=F0+(f-1)*F,parH=.9,roofY=Htot+parH
 const flY=j=>j===0?0:F0+(j-1)*F,flH=j=>j===0?F0:F

 // 各楼号适度差异：外廊玻璃色、素白墙调、屋面与连桥高度
 const cfgs=[
  [0x328a8c,0xedf0eb,0xe2e6e3,0xcfd5d6,0x234254,0x858d94,1,0], // 1号楼
  [0x2d8d86,0xf1f3ee,0xe5e9e6,0xd2d7d8,0x244456,0x899097,1,1], // 2号楼（四方合院）
  [0x3b8694,0xecf0ef,0xe0e5e6,0xcbd2d4,0x223e50,0x828b92,2,0], // 3号楼
  [0x347c8a,0xedf0ed,0xe2e6e5,0xced4d5,0x254354,0x878e95,1,0], // 4号楼
  [0x2f888e,0xf0f3ef,0xe4e8e7,0xd0d6d7,0x213f52,0x848c93,2,-1],// 5号楼（四方合院）
  [0x3c8391,0xebefee,0xdfe4e3,0xcdd3d4,0x264556,0x889096,2,0], // 6号楼
  [0x318082,0xeff2ed,0xe3e7e4,0xd1d6d5,0x234052,0x858d93,1,0]  // 7号楼
 ]
 const [colRail,colWall,colEnd,colLouver,colStair,colRoof,skyF,endDir]=cfgs[id-1]
 const colPier=tint(colWall,1.03),colSlab=tint(colWall,1.02)
 const colPlinth=0xb7bec1,colDark=0x1b232b,colWin=0x284354,colCoping=0x4f5a63
 const cloths=[0xeae7de,0xa3c2cc,0xdcc286,0xbe9486,0x678396,0xf0eee8]

 // 1. 浅灰+蓝灰天井地坪与地面树障 cover（留出入口与下穿通道）
 const paintRect=(lx,lz,rw,rd,col)=>{
  if(!pen)return
  let [tx,tz]=dot(lx,lz)
  rect(tx,tz,rw,rd,col,A)
 }
 if(enclosed){
  let innerD=d-wing*2
  paintRect(0,0,innerW+.6,innerD+.6,'#cfd6db')
  paintRect(0,0,innerW-3.2,innerD-3.2,'#8d9ea9')
  paintRect(0,0,3.2,innerD-1.2,'#dce2e6')
  paintRect(0,0,innerW-1.2,2.8,'#dce2e6')
  paintRect(0,hd-wing*.5,7.8,wing+1.8,'#d4dbe0')
  cover(0,-hd+wing*.5,w,wing)
  cover(-(hw+3.8)*.5,hd-wing*.5,hw-3.8,wing)
  cover((hw+3.8)*.5,hd-wing*.5,hw-3.8,wing)
  for(let s of duo)cover(s*(hw-wing*.5),0,wing,innerD)
  cover(0,0,innerW,innerD,0,0)
 }else{
  let innerD=d-wing,cy=wing*.5
  paintRect(0,cy,innerW+.4,innerD,'#cfd6db')
  paintRect(0,cy+.4,innerW-3.4,innerD-4.2,'#8e9faa')
  paintRect(0,cy+.2,3.6,innerD-1.0,'#dce2e6')
  paintRect(0,cy-1.2,innerW-1.2,2.6,'#dce2e6')
  cover(0,-hd+wing*.5,w,wing)
  for(let s of duo)cover(s*(hw-wing*.5),cy,wing,innerD)
  cover(0,cy,innerW,innerD,0,0)
 }

 // 2. 外廊方格立面（白细立柱 + 蓝绿玻璃栏板 + 水平通风格栅 + 内凹窗门 + 克制晾衣）
 // 局部坐标：x 沿廊长 [-len/2, len/2]，z0 为退凹实墙面，z+1.8 为外廊前沿
 function galleryFace(len,bays,seedTag,openL,openR){
  let hasOpen=openL!==undefined,step=len/bays
  // 通高白立柱（下穿门洞处一层悬空不挡路）
  for(let i=0;i<=bays;i++){
   let px=-len*.5+i*step
   let inDoor=hasOpen&&px>openL+.22&&px<openR-.22
   let py0=inDoor?F0:0
   B(px,1.00,py0,.34,1.68,roofY-py0,colPier,stone)
  }
  // 逐层楼板、内凹窗、蓝绿栏板、水平格栅
  for(let j=0;j<f;j++){
   let y=flY(j),fh=flH(j),lit=.22+((id*5+seedTag*3+j*7)%11)*.062
   if(j===0){
    if(hasOpen){
     let lw=openL+len*.5,rw=len*.5-openR
     if(lw>1.2){
      B(-len*.5+lw*.5,.08,.55,lw-.5,.24,2.65,colWin,sash,lit)
      B(-len*.5+lw*.5,1.66,F0-.88,lw-.36,.16,.64,colLouver,screenWall)
     }
     if(rw>1.2){
      B(openR+rw*.5,.08,.55,rw-.5,.24,2.65,colWin,sash,lit*.85)
      B(openR+rw*.5,1.66,F0-.88,rw-.36,.16,.64,colLouver,screenWall)
     }
     B((openL+openR)*.5,1.62,F0-.58,openR-openL,.26,.34,colPier,cornice)
    }else{
     B(0,.08,.55,len-.5,.24,2.68,colWin,sash,lit)
     B(0,1.66,F0-.90,len-.36,.16,.66,colLouver,screenWall)
    }
    B(0,.90,F0-.24,len-.06,1.72,.24,colSlab,cornice)
   }else{
    B(0,.90,y,len-.06,1.72,.22,colSlab,cornice)
    B(0,.08,y+.24,len-.46,.24,2.44,colWin,sash,lit)
    B(0,1.64,y+.22,len-.22,.10,1.08,colRail,pane,.05)
    B(0,1.66,y+fh-.82,len-.24,.15,.82,colLouver,screenWall)
   }
  }
  // 顶部外廊女儿墙与可积雪压顶
  B(0,.92,Htot,len+.06,1.80,parH,colPier,cornice)
  B(0,.92,roofY,len+.12,1.88,.14,colCoping,roof)
  // 克制晾衣色块（确定性抽选 2~3 格，藏于栏板内侧）
  for(let k=0;k<3;k++){
   let bi=(id*2+seedTag+k*2)%bays,fj=1+((id+seedTag+k*2)%(f-1))
   let bx=-len*.5+(bi+.5)*step,by=flY(fj)
   if(bays<3&&k===2)continue
   let cl=cloths[(id+seedTag+bi+fj)%cloths.length]
   B(bx+(k%2?-.35:.32),1.16,by+.98,.86,.12,.76,cl,cornice)
  }
 }

 // 3. 背面/内庭走廊立面（逐层实窗 + 水平出挑白腰线 + 竖肋，窗体不埋墙）
 function corridorFace(len,bays,seedTag,openL,openR){
  let hasOpen=openL!==undefined,step=len/bays
  for(let j=0;j<f;j++){
   let y=flY(j),fh=flH(j),lit=.18+((id*3+seedTag*5+j*4)%9)*.07
   if(j===0&&hasOpen){
    let lw=openL+len*.5,rw=len*.5-openR
    if(lw>1.2)B(-len*.5+lw*.5,.08,.75,lw-.5,.22,2.25,colWin,sash,lit)
    if(rw>1.2)B(openR+rw*.5,.08,.75,rw-.5,.22,2.25,colWin,sash,lit*.9)
   }else{
    B(0,.08,y+(j===0?.75:.82),len-.5,.22,j===0?2.25:1.82,colWin,sash,lit)
   }
   B(0,.13,y+fh-.25,len+.08,.30,.25,colSlab,cornice)
  }
  for(let i=0;i<=bays;i++){
   let px=-len*.5+i*step
   let inDoor=hasOpen&&px>openL+.22&&px<openR-.22
   let py0=inDoor?F0:0
   B(px,.16,py0,.32,.34,Htot-py0,colPier,stone)
  }
 }

 // 4. 黑白连接体（深黑内凹体 + 白色横向连桥栏板 + 顶层暗蓝玻璃连廊）
 function bwConnector(cw,cd){
  B(0,0,0,cw-.12,cd-.72,Htot-.08,colDark,wall)
  B(0,0,.45,cw-.26,cd-.48,2.9,colWin,sash,.35)
  let openTop=f-skyF
  for(let j=1;j<openTop;j++){
   B(0,0,flY(j),cw-.04,cd-.18,1.12,0xf4f6f2,cornice)
  }
  let sy=flY(openTop),sh=Htot-sy
  B(0,0,sy,cw-.06,cd-.22,sh+.35,colStair,curtain,.42)
  B(0,0,Htot+.35,cw+.04,cd-.10,.22,colCoping,roof)
 }

 // 5. 暗蓝色通高楼梯间（深蓝幕墙 + 白色侧框 + 屋面素白楼梯间帽）
 function stairTower(sw,sd,extraH=1.85){
  let th=Htot+extraH
  B(0,0,0,sw,sd,Htot+.1,0x2f3e4a,stone)
  B(0,0,.45,sw-.42,sd+.22,Htot-.35,colStair,curtain,.52)
  for(let s of duo)B(s*(sw*.5-.16),0,0,.32,sd+.28,th,colPier,stone)
  B(0,0,Htot+.1,sw+.06,sd+.26,extraH-.1,colPier,stone)
  B(0,0,th,sw+.18,sd+.36,.16,colCoping,roof)
  B(0,sd*.5+.18,Htot+.32,sw*.68,.12,.88,colLouver,screenWall)
 }

 // 6. 尽端平整无窗白墙（素白混凝土 + 顶部女儿墙与压顶）
 function blankEndWall(ew,ed){
  B(0,0,0,ew,ed,.45,colPlinth,stone)
  B(0,0,.45,ew,ed,Htot-.45,colEnd,stone)
  B(0,0,Htot,ew,ed,parH,colPier,cornice)
  B(0,0,roofY,ew+.08,ed+.08,.16,colCoping,roof)
 }

 // 7. 屋顶太阳能集热板与机电百叶围挡（各楼号按 id 差异化布置）
 function solarRow(x,z,len,ang=0){
  at(x,z,ang,()=>{
   B(0,0,Htot+.18,len,2.5,.38,0x768089,cornice)
   B(0,.22,Htot+.54,len-.18,2.1,.22,0x355c78,roof)
   B(0,-.92,Htot+.56,len-.14,.48,.48,0xe6e8e4,cornice)
  })
 }
 function mechBox(x,z,mw,md){
  B(x,z,Htot+.18,mw,md,1.35,colLouver,screenWall)
  B(x,z,Htot+1.53,mw+.18,md+.18,.14,colCoping,roof)
 }

 // 北侧 -z 后翼（宽度始终等于 w）
 at(0,-hd+wing*.5,0,()=>{
  // 左右两端 9m 无窗白端块 + 中段内庭外廊主体（无重叠）
  for(let s of duo)at(s*(hw-wing*.5),0,0,()=>blankEndWall(wing,wing))
  B(0,-.9,0,innerW,7.2,.45,colPlinth,stone)
  B(0,-.9,.45,innerW,7.2,Htot-.45,colWall,stone)
  B(0,-.9,Htot,innerW,7.0,.18,colRoof,roof)
  B(0,-4.32,Htot,innerW,.36,parH,colPier,cornice)
  B(0,-4.32,roofY,innerW,.44,.14,colCoping,roof)
  // 后翼南向（朝向内庭 +z）蓝绿方格主外廊
  let backBays=tall?4:5
  at(0,2.7,0,()=>galleryFace(innerW,backBays,1))
  // 后翼北向（-z 背面）全宽走廊窗带 + 中偏暗蓝楼梯间竖窗
  at(0,-4.5,PI,()=>{
   corridorFace(w-1.2,tall?6:7,2)
   let sx=(id%2?1:-1)*(tall?6.2:7.4)
   B(sx,.24,.45,2.4,.36,Htot+.5,colStair,curtain,.48)
   B(sx,.24,Htot+.95,2.6,.42,.22,colCoping,roof)
  })
  // U形楼在后翼中央设内庭入口雨棚与玻璃门厅
  if(!enclosed){
   let cw=id%2?6.4:7.6
   B(0,4.55,.08,cw-1.8,.22,3.15,colStair,curtain,.72)
   B(0,5.25,3.25,cw,1.7,.28,colPier,cornice)
   B(0,5.25,3.53,cw+.1,1.78,.10,colCoping,roof)
   for(let s of duo)B(s*(cw*.5-.42),5.95,0,.22,.22,3.25,colCoping,stone)
  }
 })

 if(enclosed){
  // 2/5号楼：围合四方口字天井
  // 南侧 +z 前翼（完整宽 w，一层居中 7.6m 下穿通道，右侧/左侧端头设黑白连接+暗蓝楼梯+无窗白端墙）
  at(0,hd-wing*.5,0,()=>{
   let galLen=w-wing,galCx=-endDir*wing*.5
   let openL=-3.8-galCx,openR=3.8-galCx
   let lw=openL+galLen*.5,rw=galLen*.5-openR

   // 前翼主体（一层避让 x in [-3.8, +3.8] 下穿门洞，二层以上贯通）
   at(galCx,0,0,()=>{
    if(lw>.5){
     B(-galLen*.5+lw*.5,-.9,0,lw,7.2,.45,colPlinth,stone)
     B(-galLen*.5+lw*.5,-.9,.45,lw,7.2,F0-.45,colWall,stone)
    }
    if(rw>.5){
     B(openR+rw*.5,-.9,0,rw,7.2,.45,colPlinth,stone)
     B(openR+rw*.5,-.9,.45,rw,7.2,F0-.45,colWall,stone)
    }
    B(0,-.9,F0,galLen,7.2,Htot-F0,colWall,stone)
    B(0,-.9,Htot,galLen,7.0,.18,colRoof,roof)
    B(0,-4.32,Htot,galLen,.36,parH,colPier,cornice)
    B(0,-4.32,roofY,galLen,.44,.14,colCoping,roof)
    at(0,2.7,0,()=>galleryFace(galLen,tall?6:7,3,openL,openR))
   })
   B(0,0,F0-.26,7.62,wing,.26,0x49535b,cornice)
   for(let lz of [-2.2,2.2])B(0,lz,F0-.31,1.6,.42,.06,0xfff0c8,bulb,.9)
   for(let s of duo)B(s*3.72,-.4,0,.18,5.4,3.35,colStair,curtain,.68)
   // 2号与5号入口雨棚适度差异
   if(id===2){
    B(0,5.35,F0-.28,9.2,1.9,.26,colPier,cornice)
    B(0,5.35,F0-.02,9.3,1.98,.10,colCoping,roof)
   }else{
    B(0,5.25,F0-.26,9.8,1.7,.34,colCoping,cornice)
    B(0,5.25,F0+.08,9.9,1.78,.10,colPier,roof)
    for(let s of duo)B(s*4.55,5.85,0,.34,.34,F0-.26,colPier,stone)
   }
   // 前翼北侧（内庭 -z 面）走廊窗带（避让一层下穿门洞）
   at(0,-4.5,PI,()=>corridorFace(innerW,tall?4:5,4,-3.8,3.8))

   at(endDir*(hw-wing+1.2),0,0,()=>bwConnector(2.4,wing))
   at(endDir*(hw-wing+3.7),0,0,()=>stairTower(2.6,wing-.2,1.85))
   at(endDir*(hw-2.0),0,0,()=>blankEndWall(4.0,wing))
  })

  // 东西两侧翼（连接前后翼，后端设黑白连接体，外侧面为蓝绿方格外廊）
  let connLen=2.2,sideLen=d-wing*2-connLen
  let sideCz=-hd+wing+connLen+sideLen*.5
  let connCz=-hd+wing+connLen*.5
  for(let s of duo){
   at(s*(hw-wing*.5),connCz,s*H,()=>bwConnector(connLen,wing-.4))
   at(s*(hw-wing*.5),sideCz,s*H,()=>{
    B(0,-.9,0,sideLen,7.2,.45,colPlinth,stone)
    B(0,-.9,.45,sideLen,7.2,Htot-.45,colWall,stone)
    B(0,-.9,Htot,sideLen,7.0,.18,colRoof,roof)
    B(0,-4.32,Htot,sideLen,.36,parH,colPier,cornice)
    B(0,-4.32,roofY,sideLen,.44,.14,colCoping,roof)
    at(0,2.7,0,()=>galleryFace(sideLen,tall?3:4,s>0?5:6))
    at(0,-4.5,PI,()=>corridorFace(sideLen,tall?3:4,s>0?7:8))
   })
  }
 }else{
  // 1/3/4/6/7号楼：凹字 U 形开口朝 +z
  let connLen=2.4,stairLen=3.0,barLen=d-wing-connLen-stairLen
  let connCz=-hd+wing+connLen*.5
  let stairCz=-hd+wing+connLen+stairLen*.5
  let barCz=hd-barLen*.5
  for(let s of duo){
   at(s*(hw-wing*.5),connCz,s*H,()=>bwConnector(connLen,wing-.5))
   at(s*(hw-wing*.5),stairCz,s*H,()=>stairTower(stairLen,wing-.2,1.9))
   // 侧翼主体（外侧蓝绿方格外廊 + 内庭走廊窗带）
   at(s*(hw-wing*.5),barCz,s*H,()=>{
    B(0,-.9,0,barLen,7.2,.45,colPlinth,stone)
    B(0,-.9,.45,barLen,7.2,Htot-.45,colWall,stone)
    B(0,-.9,Htot,barLen,7.0,.18,colRoof,roof)
    B(0,-4.32,Htot,barLen,.36,parH,colPier,cornice)
    B(0,-4.32,roofY,barLen,.44,.14,colCoping,roof)
    at(0,2.7,0,()=>galleryFace(barLen,tall?4:5,s>0?3:4))
    at(0,-4.5,PI,()=>corridorFace(barLen,tall?4:5,s>0?5:6))
   })
   // 侧翼 +z 尽端：外侧平整无窗白墙 + 内侧暗蓝通高楼梯窗并列
   B(s*(hw-2.7),hd+.12,0,5.40,.26,.45,colPlinth,stone)
   B(s*(hw-2.7),hd+.12,.45,5.40,.26,Htot-.45,colEnd,stone)
   B(s*(hw-2.7),hd+.12,Htot,5.42,.28,parH,colPier,cornice)
   B(s*(hw-2.7),hd+.12,roofY,5.48,.32,.14,colCoping,roof)
   B(s*(hw-7.2),hd+.10,.45,3.2,.26,Htot+.55,colStair,curtain,.5)
   B(s*(hw-7.2),hd+.10,Htot+1.0,3.44,.34,.22,colCoping,roof)
   // 侧翼端头小型入口雨棚（3/6号楼加宽挑板作细微差异）
   let sw=id===3||id===6?3.8:3.1
   B(s*(hw-7.2),hd+.78,3.25,sw,1.35,.22,colPier,cornice)
   B(s*(hw-7.2),hd+.78,3.47,sw+.08,1.42,.08,colCoping,roof)
  }
  // 3号/6号楼在北角内庭加设高层挑檐连廊过渡
  if(id===3||id===6){
   for(let s of duo)B(s*(hw-wing-1.1),-hd+wing+1.2,flY(f-1),2.2,2.4,.28,colPier,cornice)
  }
 }

 // 屋顶太阳能与设备布置（各楼号错落区分）
 let solW=tall?7.2:8.6
 solarRow(-solW*.65,-hd+3.6,solW,0)
 solarRow(solW*.65,-hd+3.6,solW,0)
 if(enclosed){
  solarRow(-endDir*4.5,hd-3.6,solW+1.2,0)
  mechBox(endDir*4.8,-hd+5.4,4.2,3.0)
  mechBox(-endDir*(hw-4.6),0,3.2,4.4)
 }else{
  let sz=id%2?3.5:6.2
  solarRow(hw-4.4,sz,tall?7.0:8.4,H)
  if(id!==4)solarRow(-(hw-4.4),sz-.8,tall?6.6:7.8,H)
  mechBox((id%2?1:-1)*(hw-4.5),-hd+4.6,3.8,3.2)
 }
}
// 未来校区二期西侧食堂（替换手绘图 westMeal 两楼+短连廊）
// 优先参照实景单体 ac6_0-8.jpg 与鸟瞰屋顶 ac6_0-5.jpg，俯瞰保留 fu_00.jpg 双楼连体格局
function futureDining(){
 // 浅银金属横纹、蓝绿幕墙玻璃与屋面配色
 const aluBright=0xdce2e6,aluMidHi=0xcfd6dc,aluMid=0xbec6cc,aluShade=0x97a1a9,aluDark=0x5e6972
 const glassTeal=0x2e6873,glassDeep=0x224f5a,glassRail=0x7aa4ae
 const canopyMetal=0x9ba7b1,canopyHi=0xb3bfc9,roofDeck=0x889198
 const paving=0xcac7bf,stairTread=0xd8d5ce,plinth=0x586067,whiteWall=0xe7e9ea
 const planterCol=0xb4bcc2,foliageA=0x5e8f4c,foliageB=0x4b7941,ventWarm=0xc6724a

 // 地面树障覆盖：西翼（含左端室外台阶）、中段连体、较深的东翼（道路与入口前坪留空）
 cover(-19.0,0,47.0,22.8)
 cover(8.5,0,8.6,17.6)
 cover(28.5,0,32.0,27.0)

 // 局部辅助：四面同步出挑的浅银金属横纹层间腰带（1背板 + N道微挑横纹肋，避免共面闪烁）
 function ribBand(x,z,y,w,d,h,ribs=3){
  B(x,z,y,w,d,h,aluShade,cornice)
  const step=h/(ribs+.35)
  for(let i=0;i<ribs;i++){
   B(x,z,y+.12+i*step,w+.26,d+.26,.16,i%2?aluMidHi:aluBright,cornice)
  }
 }
 // 局部辅助：沿 X / Z 方向的玻璃栏板与顶部细银扶手
 function glassRailX(x,z,y,len){
  B(x,z,y,len,.08,.94,glassRail,pane,.22)
  B(x,z,y+.94,len+.06,.14,.08,aluBright,cornice)
 }
 function glassRailZ(x,z,y,len){
  B(x,z,y,.08,len,.94,glassRail,pane,.22)
  B(x,z,y+.94,.14,len+.06,.08,aluBright,cornice)
 }
 // 局部辅助：露台与屋顶规整绿植花池
 function planter(x,z,y,w,d,h=.70){
  B(x,z,y,w,d,.40,planterCol,cornice)
  B(x,z,y+.40,w-.34,d-.34,h,foliageA,leaf)
  B(x+w*.14,z,y+.40+h*.62,w*.42,d*.56,h*.66,foliageB,pine)
 }

 B(-19.0,.1,0,46.6,22.4,.12,paving,stone)
 B(8.5,0,0,8.6,17.2,.12,paving,stone)
 B(28.5,0,0,31.6,26.6,.12,paving,stone)
 B(-14.0,-.9,.12,36.6,18.8,.34,plinth,stone)
 B(8.6,-.2,.12,8.8,14.4,.34,plinth,stone)
 B(27.7,-.9,.12,29.4,21.6,.34,plinth,stone)

 // 2. 一层退凹蓝绿玻璃厅、南侧主入口与底层柱廊（y0.46..4.00，上大下小深阴影基座）
 B(-14.0,-.9,.46,36.2,18.4,3.54,glassDeep,curtain,.64)
 // 西翼南侧入口门框与筒灯
 B(-17.5,8.55,3.58,9.2,.36,.40,aluDark,cornice)
 for(let s of duo)B(-17.5+s*4.55,8.55,.46,.32,.40,3.52,aluDark,cornice)
 for(let mx of [-19.8,-15.2])B(mx,8.52,.46,.16,.30,3.12,aluMid)
 for(let lx of [-19.6,-15.4])B(lx,9.45,3.76,.56,.36,.06,0xfff0cc,bulb,.86)
 // 西翼底层外廊细柱
 for(let px of [-29.5,-21.5,-13.5,-5.5,2.5])B(px,10.2,.12,.48,.48,3.72,aluDark,cornice)

 // 中段一层连廊玻璃与外柱
 B(8.6,-.2,.46,9.0,14.0,3.54,glassDeep,curtain,.58)
 for(let px of [6.5,10.8])B(px,8.35,.12,.46,.46,3.76,aluDark,cornice)

 // 东翼一层退凹玻璃厅（右半更深）
 B(27.7,-.9,.46,29.2,21.2,3.54,glassDeep,curtain,.68)
 // 东翼南侧主入口门框与筒灯
 B(27.5,9.95,3.58,9.6,.38,.40,aluDark,cornice)
 for(let s of duo)B(27.5+s*4.75,9.95,.46,.34,.42,3.52,aluDark,cornice)
 for(let mx of [25.1,29.9])B(mx,9.92,.46,.16,.30,3.12,aluMid)
 for(let lx of [25.4,29.6])B(lx,10.85,3.76,.56,.36,.06,0xfff0cc,bulb,.88)
 // 东侧辅助入口雨棚与框架
 B(42.95,1.5,3.52,1.6,5.0,.28,aluMid,cornice)
 for(let dz of [-.75,3.75])B(42.55,dz,.46,.28,.28,3.06,aluDark,cornice)
 // 东翼南、东侧底层柱廊
 for(let px of [15.0,22.5,32.5,40.5])B(px,11.2,.12,.50,.50,3.72,aluDark,cornice)
 for(let pz of [-6.5,6.5])B(43.0,pz,.12,.48,.48,3.72,aluDark,cornice)

 // 北侧背面一层厨房百叶与后勤卸货小雨棚（收在 z>-13.5 内）
 B(-24.0,-10.26,.85,9.6,.22,2.65,aluDark,screenWall)
 B(28.0,-11.66,.85,10.8,.22,2.65,aluDark,screenWall)
 B(28.0,-12.45,3.58,11.6,1.6,.26,aluMid,cornice)
 for(let px of [22.8,33.2])B(px,-13.05,.12,.30,.30,3.46,aluDark,cornice)

 // 3. 西翼二、三、四层错落退台与悬挑横纹体块（x-41.9..+4.5）
 // 二层出挑腰带、蓝绿连续窗带与前侧玻璃露台（y3.95..7.95）
 B(-14.35,0,3.82,37.2,21.5,.14,aluDark,cornice)
 ribBand(-14.35,0,3.95,37.7,22.0,1.18,3)
 B(-14.2,-.5,5.13,36.4,19.8,2.84,glassTeal,curtain,.52)
 for(let mx of [-29.5,-22.5,-15.5,-8.5,-1.5,3.6])B(mx,9.50,5.13,.22,.32,2.82,aluMid,cornice)
 B(-14.35,10.2,5.13,37.5,1.6,.08,paving,stone)
 glassRailX(-14.35,10.92,5.13,37.3)

 // 三层左中出挑露台腰带（x-30.6..-9.2）与西右微退体块（x-9.4..+4.5）
 ribBand(-19.9,-.2,7.95,21.4,21.6,1.18,3)
 ribBand(-2.45,-1.0,7.98,13.9,19.6,1.12,2)
 B(-13.9,-1.5,9.13,35.8,17.8,2.82,glassTeal,curtain,.44)
 for(let mx of [-28.5,-21.2,-13.8,-6.5,1.5])B(mx,7.50,9.13,.22,.32,2.80,aluMid,cornice)
 B(-19.9,9.0,9.13,21.2,3.1,.08,paving,stone)
 glassRailX(-19.9,10.52,9.13,21.1)
 glassRailZ(-30.52,8.95,9.13,3.1)
 glassRailZ(-9.30,8.95,9.13,3.1)
 glassRailX(-2.45,8.72,9.10,13.6)

 // 四层左端双层悬挑横纹冠部（上大下小，挑出覆盖三层露台与左端过厅）
 B(-27.9,3.8,11.80,27.4,12.4,.16,aluDark,cornice)
 ribBand(-27.95,-.35,11.95,27.9,21.1,1.16,3)
 B(-27.7,-.35,13.11,26.8,19.9,1.48,glassTeal,curtain,.36)
 ribBand(-28.1,-.2,14.59,27.4,21.4,1.08,3)
 B(-27.5,-.4,15.67,24.6,19.6,.88,glassDeep,curtain,.28)
 ribBand(-27.9,-.35,16.55,26.6,20.9,.56,2)

 // 西翼四层右侧浅银竖缝女儿墙实墙立面（洁净无字，呼应实拍高层竖纹幕板）
 B(-4.9,-1.75,11.95,18.6,18.7,5.20,aluMid,stone)
 B(-4.9,-1.75,17.15,18.76,18.86,.16,aluBright,roof)
 for(let i=0;i<8;i++)B(-13.1+i*2.32,7.66,12.0,.14,.12,5.12,aluBright,cornice)
 // 西翼北立面竖向窗挺
 for(let mx of [-28.0,-20.5,-13.0,-5.5,1.5])B(mx,-10.50,5.13,.22,.32,6.80,aluMid,cornice)

 // 4. 左端 -x 竖缝端墙、两折室外台阶、宽实墙栏板与斜挑空过厅（全收在 x>-42.5 内）
 // 左后竖缝浅银金属剪力墙核（x-42.40..-32.20, z-11.35..-2.35）
 B(-37.3,-6.85,.12,10.2,9.0,17.00,aluMid,stone)
 B(-37.3,-6.85,17.12,10.36,9.16,.18,aluBright,roof)
 for(let i=0;i<5;i++)B(-42.45,-10.5+i*1.85,.40,.10,.14,16.65,aluBright,cornice)
 for(let i=0;i<4;i++)B(-41.0+i*2.45,-11.40,.40,.14,.10,16.65,aluBright,cornice)
 B(-37.3,-11.38,2.6,1.6,.18,11.4,glassDeep,sash,.40)

 // 三层斜挑空过厅（位于四层悬挑下方，衔接上折室外楼梯与三层露台）
 B(-34.45,.6,7.95,7.9,6.0,.42,aluShade,cornice)
 B(-40.1,-2.18,7.95,3.4,.34,.42,aluShade,cornice)
 B(-34.6,-2.22,8.37,7.0,.36,3.56,glassDeep,curtain,.72)
 // 过厅前缘斜向退台支承实墙肋（像素台阶式斜挑轮廓）
 for(let i=0;i<3;i++)B(-31.55,3.1+i*.78,8.37+i*1.16,.46,1.8+i*.35,1.22,whiteWall,stone)
 glassRailX(-34.6,3.52,8.37,7.2)
 for(let lx of [-39.0,-35.2,-31.8])B(lx,3.4,11.74,.52,.36,.06,0xfff0cc,bulb,.86)

 // 第一折室外台阶（一层地面 z+11.4 -> 二层平台 z+5.0，沿 -z 上升）
 for(let i=0;i<8;i++){
  const zi=11.0-i*.80,yTop=.62+i*.50,yBot=i<2?.12:.12+(i-2)*.48
  B(-36.5,zi,yBot,3.36,.80,yTop-yBot,i%2?stairTread:paving,stone)
  B(-38.38,zi,yBot,.40,.80,yTop-yBot+1.22,aluMidHi,stone)
 }
 for(let i=0;i<4;i++){
  const zi=10.6-i*1.60,yBot=i===0?.12:.12+(i*2-1)*.48,yTop=1.12+i*1.00
  B(-34.64,zi,yBot,.36,1.60,yTop-yBot+1.16,aluMid,stone)
 }

 // 二层转折悬挑平台与宽实墙栏板（左侧突出体，浅灰/深灰竖板交替）
 B(-35.7,3.50,3.95,5.4,3.0,.42,aluShade,cornice)
 B(-40.3,5.55,3.95,3.8,3.9,.42,aluShade,cornice)
 B(-40.8,3.95,.12,.48,.48,3.83,aluDark,cornice)
 const panelCols=[aluBright,aluMid,aluShade,aluBright,aluMid]
 for(let i=0;i<5;i++)B(-41.82+i*.78,7.62,3.82,.76,.36,1.82,panelCols[i],stone)
 B(-42.22,6.47,3.82,.38,1.90,1.82,aluMidHi,stone)
 B(-42.22,4.56,3.82,.38,1.88,1.82,aluShade,stone)
 B(-40.3,7.62,5.64,4.24,.44,.12,aluBright,cornice)
 B(-42.22,5.52,5.64,.44,3.80,.12,aluBright,cornice)

 // 第二折室外台阶（二层悬挑平台 z+3.6 -> 三层斜挑空过厅 z-2.0，外侧宽实墙栏板）
 for(let i=0;i<7;i++){
  const zi=3.2-i*.80,yBot=3.95+i*.54,yTop=4.90+i*.54
  B(-40.1,zi,yBot,3.36,.80,yTop-yBot,i%2?stairTread:paving,stone)
  B(-42.0,zi,yBot,.42,.80,yTop-yBot+1.26,aluMidHi,stone)
 }
 // 上折楼梯内侧洁白折板实墙
 for(let i=0;i<3;i++)B(-38.22,2.2-i*1.85,4.15+i*1.15,.36,1.90,2.55,whiteWall,stone)

 // 5. 中段连接体（近景与两翼贯通，顶层收窄退低以在俯瞰保留双楼形式）
 ribBand(8.5,.8,3.98,8.4,16.8,1.12,2)
 B(8.5,.2,5.10,8.6,14.4,2.86,glassTeal,curtain,.56)
 glassRailX(8.5,9.12,5.10,8.2)
 ribBand(8.5,.4,7.98,8.4,15.6,1.12,2)
 B(8.5,-.2,9.10,8.6,13.6,2.84,glassTeal,curtain,.48)
 glassRailX(8.5,8.12,9.10,8.2)
 B(8.5,-.2,11.94,8.6,14.2,.46,aluShade,cornice)
 B(8.5,-.2,12.40,8.0,13.4,.14,roofDeck,roof)
 for(let s of duo)B(8.5,-.2+s*6.85,12.40,8.4,.44,.42,aluMid,roof)
 planter(8.5,4.2,12.54,5.2,2.2,.72)

 // 6. 东翼较深主体与层层外挑露台（x+12.5..+44.5, z-13.5..+13.5）
 // 二层（y3.95..7.95）
 B(28.15,-.2,3.82,31.0,24.4,.14,aluDark,cornice)
 ribBand(28.15,-.2,3.95,31.3,24.8,1.18,3)
 B(27.9,-.5,5.13,29.8,23.0,2.84,glassTeal,curtain,.54)
 glassRailX(28.15,12.12,5.13,31.1)
 glassRailZ(43.72,-.2,5.13,24.4)

 // 三层外挑（y7.95..11.95，上大下小外扩轮廓）
 ribBand(28.35,-.1,7.95,31.7,25.8,1.18,3)
 B(28.2,-.4,9.13,30.2,23.6,2.84,glassTeal,curtain,.46)
 glassRailX(28.35,12.72,9.13,31.5)
 glassRailZ(44.12,-.1,9.13,25.4)
 // 东翼南北立面竖向窗挺
 for(let mx of [15.5,20.5,25.5,30.5,35.5,40.5])B(mx,11.46,5.13,.22,.32,6.80,aluMid,cornice)
 for(let mx of [17.0,24.5,32.0,39.5])B(mx,-12.26,5.13,.22,.32,6.80,aluMid,cornice)

 // 四层内收蓝绿玻璃厅、左前双层通高露台与细白柱廊（y11.95..15.52）
 ribBand(33.8,0,11.95,20.6,26.0,1.06,3)
 ribBand(18.1,-2.6,11.98,11.0,20.4,1.02,2)
 B(28.1,-1.4,13.01,27.6,20.4,2.54,glassDeep,curtain,.50)
 glassRailX(33.8,12.92,13.01,20.4)
 glassRailZ(44.02,0,13.01,25.6)
 glassRailZ(23.58,10.25,13.01,5.3)
 glassRailX(18.1,7.52,13.00,10.9)
 // 标志性细长白柱（左前两根在双层挑空露台完全独立起柱承托大屋檐，其余自四层露台起柱）
 for(let cx of [13.2,20.8]){
  B(cx,12.35,9.13,.54,.54,6.39,aluBright,cornice)
  B(cx,12.35,9.13,.70,.70,.16,aluMid,cornice)
 }
 for(let cx of [28.4,36.0,43.5]){
  B(cx,12.55,13.01,.52,.52,2.51,aluBright,cornice)
  B(cx,12.55,13.01,.68,.68,.16,aluMid,cornice)
 }
 for(let cz of [4.5,-3.5,-12.3])B(43.5,cz,13.01,.50,.50,2.51,aluBright,cornice)
 for(let cz of [4.5,-4.0,-12.3])B(13.2,cz,13.01,.50,.50,2.51,aluBright,cornice)

 // 7. 东翼大出挑浅坡银灰金属屋檐（四面出挑<1.1，总高 17.80，屋面可积雪）
 B(28.58,.08,15.50,33.4,28.4,.18,aluShade,cornice)
 B(28.58,.08,15.68,33.95,29.05,.22,aluBright,cornice)
 B(28.58,.08,15.90,33.4,28.5,.44,canopyMetal,roof)
 B(28.4,.10,16.34,30.8,25.0,.44,canopyHi,roof)
 // 前段主坡屋面层层收脊
 B(28.4,5.5,16.78,27.6,9.8,.44,canopyMetal,roof)
 B(28.4,5.3,17.22,24.4,6.2,.42,canopyHi,roof)
 B(28.4,5.3,17.64,23.0,1.4,.16,aluBright,roof)
 // 前坡立边咬合屋面筋条（分落于一、二阶坡面，不穿插）与檐底筒灯
 for(let rx of [16.5,21.3,26.1,30.9,35.7,40.5])B(rx,13.42,16.34,.18,1.60,.08,aluBright,roof)
 for(let rx of [16.5,21.3,26.1,30.9,35.7,40.5])B(rx,11.45,16.78,.18,2.05,.08,aluBright,roof)
 for(let lx of [17.0,24.8,32.6,40.4])B(lx,13.35,15.44,.56,.36,.06,0xfff0cc,bulb,.88)

 // 8. 屋顶设备井、天窗、机房与露台绿植（呼应鸟瞰图 ac6_0-5.jpg，总高 18.78）
 // 西翼左冠平屋顶（底面坐落于 y17.11 之上，零埋压）与围合压顶
 B(-27.9,-.35,17.11,25.6,19.8,.12,roofDeck,roof)
 for(let s of duo)B(-27.9,-.35+s*10.2,17.11,26.6,.44,.22,aluBright,roof)
 for(let s of duo)B(-27.9+s*13.08,-.35,17.11,.44,20.0,.22,aluBright,roof)
 B(-29.2,-4.2,17.23,6.4,4.8,1.42,aluMid,stone)
 B(-29.2,-4.2,18.65,6.6,5.0,.13,aluBright,roof)
 B(-29.2,-1.78,17.48,4.2,.14,.92,aluDark,screenWall)
 // 西翼紧凑空调冷水机组与西右屋顶采光天窗（分别落于 y17.23 与 y17.31）
 B(-19.8,-5.4,17.23,3.6,2.6,.86,aluMidHi,cornice)
 B(-19.8,-5.4,18.09,3.7,2.7,.10,roofDeck,roof)
 B(-15.8,-5.4,17.23,2.8,2.2,.76,aluMid,screenWall)
 B(-19.2,-2.6,17.23,7.2,.80,.56,aluMid,cornice)
 B(-5.8,-2.2,17.31,9.2,2.8,.48,aluShade,cornice)
 B(-5.8,-2.2,17.79,8.6,2.2,.16,glassTeal,curtain,.32)

 // 东翼后部下沉屋顶设备井（大屋檐后方，对照 ac6_0-5.jpg 左楼屋面）
 B(28.4,-5.8,16.78,25.6,11.2,.12,roofDeck,roof)
 B(28.4,-11.75,16.78,26.8,.56,.82,aluMid,cornice)
 for(let sx of [14.7,42.1])B(sx,-5.8,16.78,.56,11.6,.82,aluMid,cornice)
 B(19.2,-6.0,16.90,4.6,3.4,.96,aluMidHi,cornice)
 B(19.2,-6.0,17.86,4.7,3.5,.10,roofDeck,roof)
 B(31.2,-7.6,16.90,5.6,3.0,.86,aluMid,screenWall)
 B(25.2,-8.6,16.90,11.4,.90,.66,aluMidHi,cornice)
 B(31.2,-3.6,16.90,4.2,2.2,.78,aluShade,cornice)
 // 两处暖橙灰屋面排风口点缀
 for(let vx of [23.6,27.2])B(vx,-5.2,16.90,1.6,1.4,.76,ventWarm,cornice)

 // 少量屋顶及三层露台绿植
 planter(-23.6,4.4,17.23,5.0,2.2,.70)
 planter(-5.4,3.6,17.31,4.6,2.0,.68)
 planter(-25.6,9.1,9.13,3.6,1.4,.64)
 planter(-13.6,9.1,9.13,3.6,1.4,.64)
 planter(36.8,-5.4,16.90,4.6,2.4,.72)
}
// 未来校区二期标准实验/教学楼单翼（参照实景竣工图：双层浅银大出挑、深蓝横窗、交通核竖向百叶与超高深蓝剪力墙）
function futureLabWing(w, d, f, mirror = false) {
 const m = mirror ? -1 : 1
 const F = 4.25, Htot = f * F, hw = w * .5, hd = d * .5

 // 材质与配色（无随机变化）
 const silverMain = 0xdce2e7, silverTop = 0xe8edf1, silverBeam = 0xd4dce2, soffitWhite = 0xeef2f5
 const shadowSlot = 0x222f3c, mullionDark = 0x273441
 const glassDeep = 0x1d415c, glassMid = 0x224864, glassLower = 0x1a384d, glassRail = 0x4c748f
 const coreWhite = 0xe5e9ec, coreCap = 0xcad2d8, louverCol = 0x35404b
 const shearFront = 0x3c5063, shearRear = 0x344658, shearCap = 0x56697b
 const colWhite = 0xf2f5f7, colBase = 0x49535d, plinthCol = 0x7b848d
 const roofDeck = 0x9aa4ac, troughScreen = 0x7c8894, troughFloor = 0x59646e, hvacMetal = 0xc1cad1

 // 关键平面分区（未镜像时 -x 为交通核端，+x 为柱下入口与超高剪力墙端）
 const coreW = clamp(w * .11, 4.5, 5.5)
 const louvW = clamp(w * .068, 2.8, 3.6)
 const xCoreEnd = -hw + coreW
 const xLouvEnd = xCoreEnd + louvW
 const xMid = (xLouvEnd + hw) * .5
 const portW = clamp(w * .26, 10.2, 13.8)
 const xPortStart = hw - portW
 const xLobby = hw - 2.6
 const zLobby = hd - 3.0

 // 右端超高双片剪力墙的进深位置（前侧留出转角窗与柱下入口）
 const wrapD = clamp(d * .46, 8.6, 12.2)
 const zSh1 = hd - wrapD
 const zSh0 = zSh1 - 1.35
 const zShSlot = zSh0 - .90
 const zSh2 = zShSlot - 1.20

 // 局部辅助：按规范边界画块并自动处理 mirror 镜像，避免负尺寸与共面穿插
 function box(x0, x1, z0, z1, y, h, c, k = 0, v = 0) {
  let cx = (x0 + x1) * .5 * m, bw = abs(x1 - x0)
  let cz = (z0 + z1) * .5, bd = abs(z1 - z0)
  B(cx, cz, y, bw, bd, h, c, k, v)
 }

 // 局部辅助：3段零重叠八角像素圆柱 + 柱础（4个方块）
 function roundCol(cx, cz, hCol) {
  box(cx - .45, cx + .45, cz - .45, cz + .45, .08, .24, colBase, stone)
  box(cx - .42, cx + .42, cz - .21, cz + .21, .32, hCol - .32, colWhite, stone)
  box(cx - .24, cx + .24, cz + .21, cz + .42, .32, hCol - .32, colWhite, stone)
  box(cx - .24, cx + .24, cz - .42, cz - .21, .32, hCol - .32, colWhite, stone)
 }

 // 地面主体树障覆盖（保持外挑柱下入口与周边道路通行）
 cover(0, 0, w, d)

 // 1. 内退暗色结构核体（为玻璃幕墙提供深色背腔，留空前右角双层挑空门廊）
 box(xLouvEnd + .05, hw - .35, -hd + .35, hd - .35, 2 * F, Htot - 2 * F - .12, 0x1c2c3a)
 box(xLouvEnd + .05, xPortStart - .15, -hd + .35, hd - .75, 0, 2 * F - .02, 0x1c2c3a)
 box(xPortStart - .15, hw - .35, -hd + .35, zSh1 - .10, 0, 2 * F - .02, 0x1c2c3a)
 box(xPortStart - .15, xLobby - .35, zSh1 - .10, zLobby - .35, 0, 2 * F - .30, 0x1c2c3a)

 // 2. 一端白色实墙有凹槽交通核（略高于主屋面，总高<f*4.25+2）
 const hCore = Htot + 1.66
 box(-hw, xCoreEnd, -hd, hd - .06, 0, hCore, coreWhite, stone)
 box(-hw - .06, xCoreEnd + .06, -hd - .06, hd + .16, hCore, .14, coreCap, roof)
 // 正面暗色凹槽背板 + 分层白色实墙挂板形成真实水平阴影凹槽
 box(-hw + .04, xCoreEnd - .04, hd - .06, hd + .02, 0, Htot + .10, 0x283440)
 for (let j = 0; j < f; j++) {
  let y0 = j * F + (j === 0 ? 0 : .08)
  let ph = F - (j === 0 ? .10 : .18)
  box(-hw, xCoreEnd, hd + .02, hd + .16, y0, ph, coreWhite, stone)
 }
 box(-hw, xCoreEnd, hd + .02, hd + .16, Htot + .08, hCore - Htot - .08, coreWhite, stone)
 // 交通核底层小门、端头山墙竖窗与背面楼梯间竖窗
 box(-hw + .85, -hw + 2.40, hd + .16, hd + .22, 0, 2.85, 0x24303b)
 box(-hw - .08, -hw, -1.65, 1.65, 2.2, Htot - 2.6, 0x2c4b62, sash, .28)
 box(-hw - .14, -hw, 1.65, 1.98, .3, Htot + .45, 0xd2d8de, cornice)
 box(-hw - .14, -hw, -1.98, -1.65, .3, Htot + .45, 0xd2d8de, cornice)
 box(-hw + coreW * .28, -hw + coreW * .72, -hd - .06, -hd, 1.2, Htot - 1.6, 0x2c4b62, curtain, .24)

 // 3. 紧邻交通核的通高竖向深色外百叶槽
 box(xCoreEnd, xLouvEnd, -hd + .12, hd - .06, 0, Htot, 0x232e38)
 box(xCoreEnd + .12, xLouvEnd - .12, hd - .06, hd + .14, .15, Htot - .30, louverCol, screenWall)
 box(xCoreEnd, xCoreEnd + .12, hd - .06, hd + .20, 0, Htot, mullionDark)
 box(xLouvEnd - .12, xLouvEnd, hd - .06, hd + .20, 0, Htot, mullionDark)
 for (let j = 1; j < f; j++) {
  box(xCoreEnd + .12, xLouvEnd - .12, hd + .14, hd + .24, j * F - .12, .14, 0x2a3541)
 }
 box(xCoreEnd + .12, xLouvEnd - .12, -hd - .10, -hd + .12, .2, Htot - .35, louverCol, screenWall)
 box(xCoreEnd, xLouvEnd, -hd - .12, hd + .20, Htot, .82, 0xd2d8de, roof)

 // 4. 另一端超高深蓝色双片剪力墙与竖向深色百叶夹缝（顶高 Htot+1.92 < f*4.25+2）
 box(hw - .34, hw + 1.02, zSh0, zSh1, 0, Htot + 1.80, shearFront, stone)
 box(hw - .38, hw + 1.06, zSh0 - .04, zSh1 + .04, Htot + 1.80, .12, shearCap, roof)
 box(hw - .34, hw + .92, zSh2, zShSlot, 0, Htot + 1.50, shearRear, stone)
 box(hw - .38, hw + .96, zSh2 - .04, zShSlot + .04, Htot + 1.50, .12, shearCap, roof)
 box(hw - .34, hw + .44, zShSlot, zSh0, 0, Htot + 1.26, 0x202a34)
 box(hw + .44, hw + .64, zShSlot, zSh0, .2, Htot + 1.02, louverCol, screenWall)
 box(hw + .92, hw + 1.04, zSh1, zSh1 + .08, 0, Htot + 1.80, 0x2a3a4a)

 // 5. 底层及二层大块玻璃、外挑柱下入口与白色圆柱
 // 正面中左段一二层大块幕墙与纤细立柱
 box(xLouvEnd, xPortStart, hd - .75, hd - .24, 0, .32, plinthCol, stone)
 box(xLouvEnd, xPortStart, hd - .72, hd - .50, .32, F - .62, glassLower, curtain, .56)
 box(xLouvEnd, xPortStart, hd - .50, hd + .14, F - .42, .12, shadowSlot)
 box(xLouvEnd, xPortStart, hd - .50, hd + .32, F - .30, .38, silverBeam, cornice)
 box(xLouvEnd, xPortStart, hd - .44, hd - .20, F + .08, F - .52, glassMid, curtain, .46)
 for (let k = 1; k <= 4; k++) {
  let px = xLouvEnd + (xPortStart - xLouvEnd) * (k / 5)
  box(px - .17, px + .17, hd - .18, hd + .08, 0, 2 * F - .44, mullionDark)
 }
 // 外挑转角双层柱下入口：石材平地坪、退凹双层大厅幕墙、平开门框与三根白色圆柱
 box(xPortStart, hw, zSh1, hd, 0, .08, 0xc7ccd0, stone)
 box(xPortStart, xLobby, zLobby - .22, zLobby, .08, 2 * F - .38, glassLower, curtain, .80)
 box(xLobby - .22, xLobby, zSh1, zLobby - .22, .08, 2 * F - .38, glassLower, curtain, .72)
 box(xPortStart, xLobby, zLobby, zLobby + .12, F - .12, .24, silverBeam)
 box(xLobby, xLobby + .12, zSh1, zLobby, F - .12, .24, silverBeam)
 // 入口大门铝框
 const doorX = (xPortStart + xLobby) * .5
 box(doorX - 2.15, doorX + 2.15, zLobby, zLobby + .14, 3.22, .22, 0xcfd6dc)
 box(doorX - 2.15, doorX - 1.97, zLobby, zLobby + .14, .08, 3.14, 0xcfd6dc)
 box(doorX + 1.97, doorX + 2.15, zLobby, zLobby + .14, .08, 3.14, 0xcfd6dc)
 // 三根外挑白色圆柱（转角主柱 + 正面柱 + 侧立面柱）
 roundCol(hw - .75, hd - .75, 2 * F - .30)
 roundCol(xPortStart + 1.15, hd - .75, 2 * F - .30)
 roundCol(hw - .75, zSh1 + 1.55, 2 * F - .30)
 // 柱下门廊白色挑板吊顶与嵌入式暖光筒灯
 box(xPortStart, hw - .22, zSh1, hd - .22, 2 * F - .30, .46, soffitWhite, cornice)
 box(hw - 2.2, hw - 1.65, hd - 2.0, hd - 1.45, 2 * F - .36, .06, 0xfff0cc, bulb, .88)
 box(xPortStart + 2.6, xPortStart + 3.15, hd - 2.0, hd - 1.45, 2 * F - .36, .06, 0xfff0cc, bulb, .86)
 box(hw - 2.2, hw - 1.65, zSh1 + 3.0, zSh1 + 3.55, 2 * F - .36, .06, 0xfff0cc, bulb, .86)
 // 剪力墙后侧底层二层围护玻璃与腰梁
 box(hw - .24, hw + .02, -hd + .24, zSh2, 0, .32, plinthCol, stone)
 box(hw - .24, hw + .02, -hd + .24, zSh2, .32, 2 * F - .76, glassLower, curtain, .36)
 box(hw - .22, hw + .52, -hd + .22, zSh2, F - .26, .34, silverBeam, cornice)

 // 6. 背面底层及二层立面（含次入口雨棚）
 const bDoorX = xMid + (hw - xMid) * .2
 box(xLouvEnd, bDoorX - 2.1, -hd - .02, -hd + .24, .2, F - .50, glassLower, curtain, .34)
 box(bDoorX + 2.1, hw - .22, -hd - .02, -hd + .24, .2, F - .50, glassLower, curtain, .42)
 box(bDoorX - 2.1, bDoorX + 2.1, -hd - .04, -hd + .24, 0, 3.30, 0x203240, curtain, .65)
 box(bDoorX - 2.8, bDoorX + 2.8, -hd - 1.15, -hd + .12, 3.30, .28, silverMain, cornice)
 box(xLouvEnd, hw + .52, -hd - .58, -hd + .22, F - .26, .34, silverBeam, cornice)
 box(xLouvEnd, hw - .22, -hd - .02, -hd + .24, F + .08, F - .52, glassMid, curtain, .38)

 // 7. 上部标准层（j2..f-1）：深蓝连续横窗 + 浅银双层大出挑线条 + 细玻璃栏板 + 下方阴影窄缝
 for (let j = 2; j < f; j++) {
  let y0 = j * F
  let vA = .16 + ((j * 3 + 1) % 5) * .14
  let vB = .14 + ((j * 4 + 2) % 5) * .13
  let vS = .18 + ((j * 2 + 3) % 5) * .12
  let vR = .14 + ((j * 3) % 5) * .12

  // 正面（+z）：下方阴影槽 + 主浅银出挑板 + 上排细玻璃栏板 + 浅银上沿细线 + 深蓝横窗
  box(xLouvEnd, hw + .48, hd - .22, hd + .54, y0 - .44, .14, shadowSlot)
  box(xLouvEnd, hw + .78, hd - .22, hd + .92, y0 - .30, .46, silverMain, cornice)
  box(xLouvEnd + .06, hw + .70, hd + .74, hd + .84, y0 + .16, .42, glassRail, pane, .06)
  box(xLouvEnd, hw + .74, hd + .68, hd + .88, y0 + .58, .11, silverTop, cornice)
  box(xLouvEnd, xMid, hd - .28, hd + .02, y0 + .16, F - .60, glassDeep, curtain, vA)
  box(xMid, hw - .02, hd - .28, hd + .02, y0 + .16, F - .60, glassMid, curtain, vB)

  // 右端剪力墙前侧转角（+hw, zSh1..hd）：与正面零重叠L形无缝衔接
  box(hw - .22, hw + .48, zSh1, hd - .22, y0 - .44, .14, shadowSlot)
  box(hw - .22, hw + .78, zSh1, hd - .22, y0 - .30, .46, silverMain, cornice)
  box(hw + .60, hw + .70, zSh1 + .06, hd + .74, y0 + .16, .42, glassRail, pane, .06)
  box(hw + .54, hw + .74, zSh1, hd + .68, y0 + .58, .11, silverTop, cornice)
  box(hw - .28, hw - .02, zSh1, hd - .28, y0 + .16, F - .60, glassDeep, curtain, vS)

  // 右端剪力墙后侧转角（+hw, -hd..zSh2）
  box(hw - .22, hw + .62, -hd + .22, zSh2, y0 - .30, .44, silverMain, cornice)
  box(hw - .24, hw + .02, -hd + .24, zSh2, y0 + .14, F - .58, glassDeep, curtain, vR)

  // 背面（-z）：连续深蓝横窗 + 浅银出挑水平线与下方阴影槽
  box(xLouvEnd, hw + .34, -hd - .40, -hd + .22, y0 - .44, .14, shadowSlot)
  box(xLouvEnd, hw + .62, -hd - .72, -hd + .22, y0 - .30, .44, silverMain, cornice)
  box(xLouvEnd, hw - .22, -hd - .02, -hd + .24, y0 + .14, F - .58, glassDeep, curtain, vR)
 }

 // 8. 屋顶双层浅银大出挑檐口（外挑<1.04m，支持冬季积雪）
 // 正面檐口
 box(xLouvEnd, hw + .58, hd - .22, hd + .66, Htot - .44, .14, shadowSlot)
 box(xLouvEnd, hw + .90, hd - .22, hd + 1.04, Htot - .30, .56, silverMain, cornice)
 box(xLouvEnd, hw + .78, hd - .22, hd + .90, Htot + .26, .56, silverTop, cornice)
 box(xLouvEnd, hw + .82, hd - .24, hd + .94, Htot + .82, .12, coreCap, roof)
 // 右端剪力墙前侧檐口
 box(hw - .22, hw + .58, zSh1, hd - .22, Htot - .44, .14, shadowSlot)
 box(hw - .22, hw + .90, zSh1, hd - .22, Htot - .30, .56, silverMain, cornice)
 box(hw - .22, hw + .78, zSh1, hd - .22, Htot + .26, .56, silverTop, cornice)
 box(hw - .24, hw + .82, zSh1, hd - .24, Htot + .82, .12, coreCap, roof)
 // 右端剪力墙后侧檐口
 box(hw - .22, hw + .74, -hd + .22, zSh2, Htot - .30, .54, silverMain, cornice)
 box(hw - .22, hw + .62, -hd + .22, zSh2, Htot + .24, .54, silverTop, cornice)
 box(hw - .24, hw + .66, -hd + .24, zSh2, Htot + .78, .12, coreCap, roof)
 // 背面檐口
 box(xLouvEnd, hw + .46, -hd - .50, -hd + .22, Htot - .44, .14, shadowSlot)
 box(xLouvEnd, hw + .74, -hd - .84, -hd + .22, Htot - .30, .54, silverMain, cornice)
 box(xLouvEnd, hw + .62, -hd - .70, -hd + .22, Htot + .24, .54, silverTop, cornice)
 box(xLouvEnd, hw + .66, -hd - .74, -hd + .24, Htot + .78, .12, coreCap, roof)

 // 9. 屋面与金属屋顶设备槽（带百叶金属围挡、空调冷机与排风管，顶高 Htot+1.52）
 box(xLouvEnd, hw - .22, -hd + .22, hd - .22, Htot + .14, .12, roofDeck, roof)
 const tx0 = xLouvEnd + (hw - xLouvEnd) * .17, tx1 = hw - (hw - xLouvEnd) * .17
 const tz0 = -d * .21, tz1 = d * .21
 box(tx0 + .28, tx1 - .28, tz0 + .28, tz1 - .28, Htot + .26, .10, troughFloor, roof)
 // 设备槽四周金属百叶围挡与浅银压顶
 box(tx0, tx1, tz1 - .28, tz1, Htot + .26, 1.12, troughScreen, screenWall)
 box(tx0, tx1, tz0, tz0 + .28, Htot + .26, 1.12, troughScreen, screenWall)
 box(tx0, tx0 + .28, tz0 + .28, tz1 - .28, Htot + .26, 1.12, troughScreen, screenWall)
 box(tx1 - .28, tx1, tz0 + .28, tz1 - .28, Htot + .26, 1.12, troughScreen, screenWall)
 box(tx0 - .04, tx1 + .04, tz1 - .32, tz1 + .04, Htot + 1.38, .14, coreCap, roof)
 box(tx0 - .04, tx1 + .04, tz0 - .04, tz0 + .32, Htot + 1.38, .14, coreCap, roof)
 box(tx0 - .04, tx0 + .32, tz0 + .32, tz1 - .32, Htot + 1.38, .14, coreCap, roof)
 box(tx1 - .32, tx1 + .04, tz0 + .32, tz1 - .32, Htot + 1.38, .14, coreCap, roof)
 // 槽内三组金属机电冷机与纵向主风管
 const tSpan = tx1 - tx0 - 1.2
 for (let i = 0; i < 3; i++) {
  let ux = tx0 + .6 + (i + .5) * (tSpan / 3)
  let uw = min(3.8, tSpan * .23)
  box(ux - uw * .5, ux + uw * .5, tz0 + .75, tz0 + d * .18, Htot + .36, .88, hvacMetal, cornice)
  box(ux - uw * .42, ux + uw * .42, tz0 + .90, tz0 + d * .16, Htot + 1.24, .08, 0x45505b)
 }
 box(tx0 + .9, tx1 - .9, tz1 - 1.55, tz1 - .70, Htot + .42, .56, 0xb2bcc4, roof)
 // 靠百叶端屋面采光维护天窗
 box(xLouvEnd + 1.1, tx0 - 1.1, -1.5, 1.5, Htot + .26, .46, 0xb8c1c8, cornice)
 box(xLouvEnd + 1.25, tx0 - 1.25, -1.3, 1.3, Htot + .72, .12, glassMid, curtain, .20)

 // 10. 上部幕墙细竖向暗框与转角立挺（近景增强韵律）
 box(hw - .02, hw + .14, hd - .02, hd + .14, 2 * F + .16, (f - 2) * F - .60, mullionDark)
 for (let k = 1; k <= 3; k++) {
  let mx = xLouvEnd + (hw - xLouvEnd) * (k / 4)
  box(mx - .09, mx + .09, hd + .02, hd + .18, 2 * F + .16, (f - 2) * F - .60, mullionDark)
 }
}
// 未来校区西北角书院组团：七层白铝板格栅与错动方窗围合建筑群
function westAcademy(){
 const wallWhite=0xf1f3f2,wallShade=0xe2e6e7,trimWhite=0xf7f8f6
 const glassGreen=0x224646,winGreen=0x294c50,glassLobby=0x1e3b42
 const aluDark=0x465459,roofDeck=0x8c9498,plinthCol=0x7c8488,paveCol=0xd4d2ca
 const H1=4.2,F=3.9,TOP=H1+F*6,PAR=29.0
 const lit=(i,j,s=0)=>((i*7+j*13+s*5)%11)/11

 // 地面主体树障覆盖，保留南北道路与入口通行
 cover(-31.6,.1,12.4,50.0)
 cover(20.0,.1,12.4,50.0)
 cover(-5.8,18.7,39.8,13.2)
 cover(-5.8,-19.0,39.8,11.8)
 cover(42.0,-7.9,32.2,12.2)
 cover(63.6,-12.8,12.0,24.2)

 // 楼翼核心体量、屋面、矮女儿墙压顶与屋顶百叶设备带
 function wingShell(cx,cz,w,d,recessSouth1F=false){
  if(recessSouth1F){
   B(cx,cz-.90,0,w-.30,d-1.95,.40,plinthCol,stone)
   B(cx,cz-.90,.40,w-.44,d-2.00,H1-.40,wallShade,stone)
   B(cx,cz,H1,w-.44,d-.64,TOP-H1,wallShade,stone)
  }else{
   B(cx,cz,0,w-.26,d-.26,.40,plinthCol,stone)
   B(cx,cz,.40,w-.48,d-.56,TOP-.40,wallShade,stone)
  }
  B(cx,cz,TOP,w-.86,d-.86,.35,roofDeck,roof)
  // 四周矮压顶与可积雪檐口，角部齐平拼接无穿插
  for(let s of duo){
   B(cx,cz+s*(d*.5-.22),TOP,w+.12,.48,PAR-TOP,trimWhite,cornice)
   B(cx+s*(w*.5-.22),cz,TOP,.48,d-.92,PAR-TOP,trimWhite,cornice)
  }
  // 屋面居中低矮百叶设备围挡
  let lw=w>d?w*.58:min(3.4,w*.34),ld=w>d?min(3.4,d*.34):d*.62
  B(cx,cz,TOP+.35,lw,ld,.53,0xc7cecf,screenWall)
  B(cx,cz,TOP+.88,lw+.22,ld+.22,.12,roofDeck,roof)
 }

 // 两翼白铝板开窄窗楼梯端墙
 function endWall(w,hasDoor){
  let sideW=(w-2.08)*.5
  B(0,-.28,.42,2.04,.24,TOP-.44,glassGreen,curtain,.46)
  for(let s of duo){
   B(s*1.04,-.12,.38,.20,.36,TOP-.36,aluDark)
   B(s*(1.04+sideW*.5),-.16,.40,sideW,.40,TOP-.40,wallWhite,stone)
  }
  for(let j=0;j<7;j++){
   B(0,.05,H1-.12+j*F,w+.22,.42,.34,trimWhite,cornice)
  }
  if(hasDoor){
   for(let s of duo)B(s*(1.04+sideW*.5),.06,.40,.20,.12,TOP-.45,trimWhite,cornice)
   B(0,-.18,.15,2.00,.24,3.55,glassLobby,curtain,.74)
   B(0,-.04,3.62,2.14,.28,.24,aluDark)
   B(0,.50,3.86,3.50,1.16,.24,trimWhite,cornice)
  }
 }

 // 退凹墨绿色幕墙楼梯连体
 function glassLink(cx,cz,w,d,hero){
  let tw=w+.24
  B(cx,cz,0,tw,d,.32,plinthCol,stone)
  B(cx,cz,.32,tw,d,TOP-.42,glassGreen,curtain,hero?.42:.34)
  B(cx,cz,TOP-.10,tw+.08,d+.16,.34,0x7d8a8e,roof)
  if(hero){
   for(let j=0;j<6;j++){
    B(cx,cz+d*.5+.04,H1-.10+j*F,w+.06,.18,.28,aluDark)
   }
   for(let s of duo)B(cx+s*w*.22,cz+d*.5+.05,.32,.14,.16,TOP-.44,aluDark)
   for(let y of [H1+F*1.9,H1+F*4.9])B(cx,cz-d*.5-.04,y,w+.06,.16,.26,aluDark)
  }else{
   for(let y of [H1+F,H1+F*3,H1+F*5])B(cx,cz,y,w+.04,d+.16,.26,aluDark)
   B(cx,cz,.32,.16,d+.16,TOP-.44,aluDark)
  }
 }

 // 错动小方窗浮凸框格正立面与底层短架空廊
 function staggerGridFacade(len,bays,hero){
  let cw=.72,inner=len-cw*2,step=inner/bays,pw=step*.50
  // 底层退凹玻璃入口、短架空廊与挑出飞檐
  B(0,-.28,0,len-.4,3.10,.18,paveCol,stone)
  for(let i=-1;i<=1;i++){
   let gw=i===0?len*.36:len*.30
   B(i*len*.33,-1.82,.18,gw,.26,3.82,glassLobby,curtain,i===0?.82:.52)
  }
  for(let s of duo)B(s*2.15,-1.68,.18,.18,.28,3.62,aluDark)
  B(0,-1.68,3.02,4.48,.28,.18,aluDark)
  let cols=hero?6:5
  for(let i=0;i<cols;i++){
   let px=(i/(cols-1)-.5)*(len-1.8)
   B(px,-.14,.18,.56,.56,3.82,wallWhite,stone)
  }
  B(0,-.74,3.84,len-.30,2.08,.18,aluDark)
  B(0,.54,4.00,len+.40,1.72,.44,trimWhite,cornice)
  B(0,.96,4.44,len+.44,.84,.08,roofDeck,roof)
  let lCount=hero?3:2
  for(let i=0;i<lCount;i++){
   B((i-(lCount-1)*.5)*(len*.30),.22,3.78,1.8,.28,.06,0xfff2cf,bulb,.88)
  }
  // 二至七层退凹玻璃底面与两端竖向框柱
  for(let r=0;r<2;r++)for(let c=0;c<2;c++){
   B((c-.5)*(inner*.5),-.26,H1+r*F*3,inner*.5-.04,.22,F*3-.04,winGreen,sash,lit(c+1,r+2,hero?1:4))
  }
  for(let s of duo)B(s*(len*.5-cw*.5),.06,H1,cw,.74,TOP-H1,trimWhite,cornice)
  B(0,.16,TOP-.14,len+.34,.84,.44,trimWhite,cornice)
  // 每层水平出挑板、窗台裙板、错动实墙块与窗侧浮凸框格
  for(let j=0;j<6;j++){
   let y0=H1+j*F,odd=j%2===1
   if(j>0)B(0,.16,y0,len+.24,.80,.44,trimWhite,cornice)
   B(0,-.08,y0+.44,inner,.44,1.04,wallShade,stone)
   for(let k=0;k<bays;k++){
    let px=-inner*.5+(k+(odd?.75:.25))*step
    B(px,-.02,y0+1.50,pw,.48,F-1.52,wallWhite,stone)
    let cx=px+(odd?-pw*.5+.16:pw*.5-.16)
    B(cx,.12,y0+1.48,.34,.56,F-1.48,trimWhite,cornice)
   }
  }
 }

 // 规则竖向格栅与连续水平挑檐侧立面
 function rhythmGridFacade(len,cols,hasBaseEave,seed){
  if(hasBaseEave){
   B(0,-.16,.36,len-.20,.24,H1-.44,glassLobby,curtain,.62)
   B(0,-.16,H1,len-.20,.24,F*3-.04,winGreen,sash,lit(1,seed,2))
   B(0,-.16,H1+F*3,len-.20,.24,F*3-.04,winGreen,sash,lit(3,seed,5))
  }else{
   B(0,-.16,.36,len-.20,.24,H1+F*3-.40,winGreen,sash,lit(2,seed,1))
   B(0,-.16,H1+F*3,len-.20,.24,F*3-.04,winGreen,sash,lit(4,seed,3))
  }
  for(let j=0;j<7;j++){
   let eave=j===0&&hasBaseEave
   B(0,eave?.20:.16,H1-.20+j*F,len+(eave?.18:.12),eave?.82:.66,.66,trimWhite,cornice)
  }
  for(let i=0;i<=cols;i++){
   let px=(i/cols-.5)*(len-.52)
   B(px,.03,.36,.46,.46,TOP-.36,wallWhite,stone)
  }
 }

 // 西侧围合组团：西长翼、中东长翼、南正立面翼、北合院翼
 wingShell(-31.6,.1,11.8,49.4,false)
 wingShell(20.0,.1,11.8,49.4,false)
 wingShell(-5.8,18.3,32.6,11.4,true)
 wingShell(-5.8,-19.0,32.6,11.2,false)

 wingShell(42.1,-7.9,26.0,11.8,true)
 wingShell(63.6,-12.8,11.4,23.6,false)

 // 六处退凹墨绿色幕墙楼梯连体
 glassLink(-23.9,18.3,3.6,9.8,true)
 glassLink(12.3,18.3,3.6,9.8,true)
 glassLink(-23.9,-19.0,3.6,9.6,false)
 glassLink(12.3,-19.0,3.6,9.6,false)
 glassLink(27.5,-7.9,3.2,10.2,false)
 glassLink(56.5,-7.9,2.8,10.2,false)

 // 三座南北翼楼的白铝板窄窗端墙
 at(-31.6,24.8,0,()=>endWall(11.8,true))
 at(-31.6,-24.6,PI,()=>endWall(11.8,false))
 at(20.0,24.8,0,()=>endWall(11.8,true))
 at(20.0,-24.6,PI,()=>endWall(11.8,false))
 at(63.6,-1.0,0,()=>endWall(11.4,true))
 at(63.6,-24.6,PI,()=>endWall(11.4,false))

 // 面向南侧道路与广场的错动方窗格子主立面
 at(-5.8,24.0,0,()=>staggerGridFacade(32.6,8,true))
 at(42.1,-2.0,0,()=>staggerGridFacade(26.0,6,false))

 // 西侧与东侧各翼外墙及内院规则格栅立面
 at(-37.5,.1,-H,()=>rhythmGridFacade(48.8,9,true,1))
 at(-25.7,-.4,H,()=>rhythmGridFacade(25.4,5,false,2))
 at(14.1,-.4,-H,()=>rhythmGridFacade(25.4,5,false,3))
 at(25.9,11.2,H,()=>rhythmGridFacade(26.0,5,true,4))
 at(25.9,-19.2,H,()=>rhythmGridFacade(10.2,2,false,5))
 at(-5.8,12.6,PI,()=>rhythmGridFacade(32.0,6,false,6))
 at(-5.8,-13.4,0,()=>rhythmGridFacade(32.0,6,true,7))
 at(-5.8,-24.6,PI,()=>rhythmGridFacade(32.0,6,false,8))
 at(42.1,-13.8,PI,()=>rhythmGridFacade(25.4,5,false,9))
 at(69.3,-12.8,H,()=>rhythmGridFacade(23.0,5,true,10))
 at(57.9,-19.1,-H,()=>rhythmGridFacade(10.2,2,false,11))
}
// 未来校区一期东侧食堂（三层深蓝黑叠片挑檐、二层外扩玻璃栏板露台、暖橘砖柱门廊与不对称屋顶机电格栅）
function eastDining(){
 const F=4.45,y1=F,y2=F*2,y3=F*3
 const eaveDeep=0x1b232c,eaveMain=0x242f3b,eaveRim=0x2f3d4b,eaveCap=0x465462,soffitCol=0x2b343e
 const coreCol=0x242d36,mullionCol=0x27313b,plinthCol=0x666c72,deckCol=0x8d9398
 const glass1F=0x46545b,glass2F=0x435968,glass3F=0x4d5b63,railGlass=0x5c7c8e
 const brickWarm=0xc2633e,brickDark=0xa44f30,benchWood=0xb87b44
 const silverUnit=0xc5cdd2,silverLouver=0xadb7be,silverCap=0xd6dde2,grilleDark=0x202a34
 const warmLight=0xffdfa0,warmAmber=0xffcf75

 // 局部辅助：在屋顶放置带顶盖的银色百叶机电箱
 function silverBox(x,z,y,w,d,h,k=condenser){
  B(x,z,y,w,d,h,k===screenWall?silverLouver:silverUnit,k)
  B(x,z,y+h,w+.12,d+.12,.12,silverCap,roof)
 }

 // 地面树障覆盖（54x21主体及微余量，不侵入南北道路与入口动线）
 cover(0,0,54.6,21.6)

 // 1. 底层石材基座与南侧主入口微挑踏坪（面向+z场地，无障碍通行）
 B(0,0,0,53.6,20.6,.16,plinthCol,stone)
 B(-3.0,10.70,0,16.0,.80,.10,0x8a8f94,stone)

 // 2. 一层收进式暖光玻璃厅、南侧内凹门厅与暖橘砖柱门廊 (y0.16..4.02)
 B(0,-.82,.16,47.4,14.76,3.86,coreCol)
 // 南侧内凹入口玻璃门厅 (x-10.45..+1.45, z6.70)
 B(-4.50,6.70,.28,11.90,.28,3.62,glass1F,curtain,.92)
 B(-4.50,6.89,2.74,11.90,.10,.14,mullionCol)
 for(let dx of [-7.50,-4.50,-1.50])B(dx,6.92,.16,.14,.14,3.86,mullionCol)
 for(let cx of [-10.65,1.65])B(cx,6.96,.16,.40,.80,3.86,brickDark,fired)
 // 南侧东西两段落地暖光玻璃与踢脚/顶框
 for(let [gx,gw,gv] of [[-17.275,12.85,.78],[12.775,21.85,.86]]){
  B(gx,6.92,.28,gw,.72,3.62,glass1F,curtain,gv)
  B(gx,6.92,.16,gw,.72,.12,eaveMain,cornice)
  B(gx,6.92,3.90,gw,.72,.12,eaveDeep)
 }
 // 东西两侧收进落地玻璃与竖挺
 for(let s of duo){
  B(s*23.84,-.46,.16,.28,15.48,3.86,glass1F,curtain,s>0?.90:.74)
  for(let mz of [-2.8,2.8])B(s*24.04,mz,.16,.12,.24,3.86,mullionCol)
 }
 // 北侧背立面（两侧餐区窗 + 中段厨房百叶与后勤门框）
 for(let sx of duo)B(sx*16.2,-8.34,.28,15.0,.28,3.58,glass1F,sash,sx>0?.54:.44)
 B(0,-8.34,.16,17.4,.28,3.86,0x343f4a,screenWall)
 B(0,-8.54,.16,3.6,.12,2.90,eaveMain,cornice)
 // 底部暖橘砖柱门廊：南侧8根、东西侧各2根 + 端角砖墙收口
 for(let px of [-23.6,-17.2,-10.8,-1.2,5.2,11.4,17.6,23.6])B(px,8.90,.16,1.05,1.20,3.86,brickWarm,fired)
 for(let s of duo){
  for(let pz of [3.2,-3.6])B(s*25.30,pz,.16,1.15,1.05,3.86,brickWarm,fired)
  B(s*23.60,7.79,.16,.90,1.02,3.86,brickDark,fired)
 }
 // 门廊休闲长凳、北侧出挑支承柱与南向吊顶暖色筒灯
 for(let bx of [-14.0,8.3])B(bx,8.40,.16,3.20,.65,.48,benchWood,cornice)
 for(let nx of [-22,-8,8,22])B(nx,-9.40,.16,.85,.85,3.86,soffitCol)
 for(let lx of [-20.5,-14.0,-7.5,-4.5,-1.5,8.3,18.0])B(lx,9.00,3.96,.56,.44,.06,warmLight,bulb,.90)

 // 3. 二层外扩平台、深蓝黑叠片挑檐边与通长玻璃栏板 (基准y14.45, 挑檐0.80<1.25)
 B(0,0,y1-.43,53.6,20.6,.22,soffitCol,wall)
 B(0,0,y1-.21,55.0,22.0,.22,eaveMain,cornice)
 B(0,0,y1+.01,55.6,22.6,.20,eaveRim,cornice)
 B(0,0,y1+.21,54.2,21.2,.08,deckCol,roof)
 // 露台四周玻璃栏板与顶部深色扶手
 for(let s of duo){
  B(0,s*10.45,4.74,53.66,.14,1.04,railGlass,pane,s>0?.18:.12)
  B(s*26.90,0,4.74,.14,20.76,1.04,railGlass,pane,s>0?.22:.16)
  B(0,s*10.45,5.78,54.02,.22,.10,eaveMain,cornice)
  B(s*26.90,0,5.78,.22,20.68,.10,eaveMain,cornice)
  for(let t of duo)B(s*26.90,t*10.45,4.74,.18,.18,1.04,mullionCol)
  B(s*26.90,0,4.74,.22,.14,1.04,mullionCol)
 }
 for(let rx of [-18,-9,0,9,18])B(rx,10.45,4.74,.14,.22,1.04,mullionCol)
 for(let rx of [-13.5,0,13.5])B(rx,-10.45,4.74,.14,.22,1.04,mullionCol)

 // 4. 二层退台暖光幕墙体块、竖向结构柱肋与挑檐筒灯 (y4.74..8.50)
 B(0,0,4.74,49.0,16.4,3.76,coreCol)
 for(let s of duo){
  B(0,s*8.36,4.74,49.64,.32,.14,eaveMain,cornice)
  B(s*24.66,0,4.74,.32,16.40,.14,eaveMain,cornice)
  B(s*24.64,0,4.88,.28,16.40,3.62,glass2F,curtain,s>0?.90:.74)
  for(let mz of [-3.0,3.0])B(s*24.84,mz,4.88,.14,.28,3.62,mullionCol)
 }
 for(let [gx,gw,vs,vn] of [[-16.445,16.11,.74,.56],[0,16.02,.88,.68],[16.445,16.11,.80,.52]]){
  B(gx,8.34,4.88,gw,.28,3.62,glass2F,curtain,vs)
  B(gx,-8.34,4.88,gw,.28,3.62,glass2F,curtain,vn)
 }
 for(let px of [-24.64,-16.4,-8.2,0,8.2,16.4,24.64])B(px,8.48,4.88,.38,.34,3.62,mullionCol)
 for(let px of [-24.64,-8.2,0,8.2,24.64])B(px,-8.48,4.88,.38,.34,3.62,mullionCol)
 for(let lx of [-18,-9,0,9,18])B(lx,9.60,8.44,.56,.44,.06,warmLight,bulb,.86)

 // 5. 二三层间深蓝黑金属叠片挑檐 (基准y28.90, 挑檐1.00<1.25)
 B(0,0,y2-.40,54.0,21.0,.20,soffitCol,wall)
 B(0,0,y2-.20,55.2,22.2,.20,eaveMain,cornice)
 B(0,0,y2,54.6,21.6,.12,eaveDeep,wall)
 B(0,0,y2+.12,56.0,23.0,.24,eaveRim,cornice)
 B(0,0,y2+.36,55.6,22.6,.08,eaveCap,roof)

 // 6. 三层水平长窗带与深色窗裙/立挺 (y9.34..12.66)
 B(0,0,9.34,50.4,17.6,.66,eaveMain,cornice)
 B(0,0,10.00,49.8,17.0,2.40,coreCol)
 B(0,0,12.40,50.4,17.6,.26,eaveDeep)
 for(let [gx,gw,vs,vn] of [[-16.70,16.40,.80,.62],[0,16.20,.92,.72],[16.70,16.40,.86,.58]]){
  B(gx,8.64,10.00,gw,.28,2.40,glass3F,curtain,vs)
  B(gx,-8.64,10.00,gw,.28,2.40,glass3F,curtain,vn)
 }
 for(let s of duo){
  B(s*25.04,0,10.00,.28,17.00,2.40,glass3F,curtain,s>0?.92:.76)
  for(let mz of [-3.2,3.2])B(s*25.24,mz,10.00,.12,.26,2.40,mullionCol)
 }
 for(let px of [-25.04,-16.7,-8.3,0,8.3,16.7,25.04])B(px,8.78,10.00,.36,.34,2.40,mullionCol)
 for(let px of [-25.04,-8.3,0,8.3,25.04])B(px,-8.78,10.00,.36,.34,2.40,mullionCol)

 // 7. 屋顶深蓝黑三叠片大帽檐与可积雪女儿墙 (基准y313.35, 挑檐1.20<1.25)
 B(0,0,y3-.69,54.4,21.4,.20,soffitCol,wall)
 B(0,0,y3-.49,55.6,22.6,.22,eaveMain,cornice)
 B(0,0,y3-.27,55.0,22.0,.12,eaveDeep,wall)
 B(0,0,y3-.15,56.4,23.4,.24,eaveRim,cornice)
 B(0,0,y3+.09,55.6,22.6,.12,eaveDeep,wall)
 B(0,0,y3+.21,56.0,23.0,.22,eaveMain,cornice)
 B(0,0,y3+.43,54.88,21.88,.08,0x8c9399,roof)
 for(let s of duo){
  B(0,s*11.22,y3+.43,56.0,.56,.20,eaveCap,roof)
  B(s*27.72,0,y3+.43,.56,21.88,.20,eaveCap,roof)
 }

 // 8. 东侧(+x)三层暖色像素室内灯带与出挑吊顶暖灯
 for(let [lx,ly,lh,zs,ls] of [
  [24.02,3.48,.24,[-5.5,0,5.2],[4.2,4.4,3.6]],
  [24.82,7.98,.24,[-5.6,0,5.6],[4.2,4.6,4.2]],
  [25.22,12.02,.22,[-5.8,0,5.8],[4.2,5.0,4.2]]
 ]){
  for(let i=0;i<3;i++)B(lx,zs[i],ly,.08,ls[i],lh,i===1?warmLight:warmAmber,bulb,.88)
 }
 for(let ez of [-5.2,0,5.2]){
  B(25.60,ez,3.96,.44,.58,.06,warmLight,bulb,.88)
  B(26.00,ez,8.44,.44,.58,.06,warmLight,bulb,.86)
 }

 // 9. 屋顶两端不对称机电区：东侧高深色金属格栅围挡 + 西侧错落银色百叶设备 (总高16.46m)
 // 东偏中主格栅围挡 (x3.0..19.0, z-5.6..4.2, 顶高16.46)
 for(let sz of [4.05,-5.45]){
  B(11.0,sz,13.86,15.34,.28,2.46,grilleDark,screenWall)
  B(11.0,sz,16.32,16.12,.40,.14,eaveRim,roof)
 }
 for(let sx of [3.15,18.85]){
  B(sx,-.70,13.86,.28,9.14,2.46,grilleDark,screenWall)
  B(sx,-.70,16.32,.40,9.10,.14,eaveRim,roof)
  for(let sz of [4.05,-5.45])B(sx,sz,13.86,.36,.36,2.46,eaveMain)
 }
 // 东侧围挡内及外侧银色百叶空调/排风设备
 silverBox(7.5,-.8,13.86,5.6,5.4,1.98,condenser)
 silverBox(14.6,-1.2,13.86,5.2,5.8,2.18,screenWall)
 B(11.0,-4.65,13.86,11.4,.90,1.15,silverCap,cornice)
 silverBox(21.8,-2.2,13.86,3.2,4.4,1.38,condenser)

 // 西侧偏北深色设备机房 (顶高16.04) 与银色百叶进风面
 B(-19.2,-2.6,13.86,6.2,5.8,2.00,0x2a3542,screenWall)
 B(-19.2,-2.6,15.86,6.6,6.2,.18,eaveCap,roof)
 B(-19.2,.38,14.30,4.2,.16,1.20,silverLouver,condenser)

 // 中西偏南银色百叶机组与L形低矮深色金属格栅挡板 (顶高15.74)
 silverBox(-11.6,2.6,13.86,3.6,3.8,1.44,condenser)
 silverBox(-7.6,2.8,13.86,3.2,3.4,1.28,condenser)
 B(-9.85,5.25,13.86,8.40,.28,1.76,grilleDark,screenWall)
 B(-9.85,5.25,15.62,8.52,.38,.12,eaveRim,roof)
 B(-5.79,2.81,13.86,.28,4.60,1.76,grilleDark,screenWall)
 B(-5.79,2.78,15.62,.38,4.56,.12,eaveRim,roof)
 B(-13.91,3.66,13.86,.28,2.90,1.76,grilleDark,screenWall)
 B(-13.91,3.63,15.62,.38,2.86,.12,eaveRim,roof)

 // 中段连接风道、西北排烟帽与西端低矮防风格栅
 silverBox(-1.35,-3.8,13.86,8.2,1.35,.96,cornice)
 for(let hx of [-11.8,-8.2])silverBox(hx,-4.2,13.86,2.2,2.2,1.12,condenser)
 B(-24.2,1.8,13.86,.28,6.40,1.32,grilleDark,screenWall)
 B(-24.2,1.8,15.18,.38,6.52,.12,eaveRim,roof)
}
// 未来校区西区图书馆：两座垂直布置的现代阅读楼翼（白石水平明框、蓝灰幕墙、悬挑阅览室、书页遮阳翼片与挑高入口）
function futureStacks(){
 const stoneW=0xeeede7,stoneHi=0xf7f6f1,stoneMid=0xdcdfdc,plinth=0xb7bcc0
 const darkFrame=0x45525d,midFrame=0x667480,alu=0xcfd5da
 const glassDeep=0x2a4a5e,glassBlue=0x395e75,glassSky=0x4b748b
 const deckRoof=0x8d969c,deckTerr=0xc2c0b7,warmLed=0xffefc8

 // 水平白石檐带与下方暗色阴影滴水线
 function slabBand(x,z,y,w,d,h=.46,cap=false){
  B(x,z,y,w,d,h,stoneHi,cornice)
  B(x,z,y-.16,w-.26,d-.26,.16,darkFrame)
  if(cap)B(x,z,y+h,w+.06,d+.06,.12,stoneHi,roof)
 }

 // 书页状竖向遮阳翼片（沿 X 排布，进深呈确定性微起伏）
 function finsX(x0,zFace,y,h,n,span,baseD,dirZ,thick=.22){
  let step=n>1?span/(n-1):0
  for(let i=0;i<n;i++){
   let fx=x0+(n>1?i*step-span*.5:0)
   let dp=baseD+.20*sin((i+.5)*1.18)
   B(fx,zFace+dirZ*dp*.5,y,thick,dp,h,i%2?stoneW:stoneHi,i%3===0?cornice:stone)
  }
 }

 // 书页状竖向遮阳翼片（沿 Z 排布）
 function finsZ(xFace,z0,y,h,n,span,baseD,dirX,thick=.22){
  let step=n>1?span/(n-1):0
  for(let i=0;i<n;i++){
   let fz=z0+(n>1?i*step-span*.5:0)
   let dp=baseD+.18*sin((i+.7)*1.24)
   B(xFace+dirX*dp*.5,fz,y,dp,thick,h,i%2?stoneW:stoneHi,i%3===0?cornice:stone)
  }
 }

 // 小尺度屋顶采光天窗
 function skylight(x,z,y,w,d,h=.84){
  B(x,z,y,w,d,.32,stoneMid,cornice)
  B(x,z,y+.32,w-.36,d-.36,h-.44,glassSky,pane,.42)
  B(x,z,y+.32,.16,d-.22,h-.40,alu)
  B(x,z,y+h-.12,w+.16,d+.16,.14,stoneHi,roof)
 }

 // 屋顶露台玻璃栏杆
 function glassRail(x,z,y,w,d,alongX=true){
  B(x,z,y,w,d,1.02,glassSky,pane,.28)
  B(x,z,y+1.02,alongX?w+.06:w+.04,alongX?d+.04:d+.06,.08,alu,cornice)
 }

 // 细长白柱与暗色柱础
 function colPair(x,z,y,h,r=.46){
  B(x,z,y,r+.14,r+.14,.32,darkFrame,stone)
  B(x,z,y+.32,r,r,h-.32,stoneHi,stone)
 }

 // 1. 主楼主体（52×28，五层，最高27.5m，门朝+z）
 at(-139,-89,0,()=>{
  // 地面排树覆盖（南向台阶止于 z+15.2，距南侧道路 z-66 留足通道）
  cover(0,0,52.4,28.4)
  cover(-2.0,14.5,21.0,1.8)

  B(0,-1.4,0,51.2,24.8,.45,plinth,stone)
  B(-19.4,12.2,0,12.4,2.4,.45,plinth,stone)
  B(17.4,12.2,0,16.4,2.4,.45,plinth,stone)
  B(-2.0,12.3,0,22.0,2.6,.45,0xd2d0c8,stone)
  B(-2.0,14.0,0,21.6,.80,.30,0xc9c7bf,stone)
  B(-2.0,14.8,0,21.2,.80,.15,0xc0beb6,stone)

  // --- 一二层无重叠内核（y0.45..9.85，西面退至 x-23.5，南向大厅退至 z+9.3） ---
  B(0.75,-1.9,0.45,48.5,22.4,9.40,stoneW,stone)
  B(17.6,10.95,0.45,14.8,3.3,9.40,stoneW,stone)
  B(-18.5,10.95,0.45,10.0,3.3,9.40,stoneW,stone)

  // 深灰竖向交通核框体（东侧、北东侧与西北内角，呼应二期石材+深灰竖框特征）
  B(25.55,-7.6,0.45,1.3,5.6,23.95,darkFrame,stone)
  B(26.25,-7.6,1.20,.24,2.8,21.8,glassDeep,curtain,.48)
  B(25.55,-7.6,24.40,1.44,5.76,.14,midFrame,roof)
  B(15.2,-13.3,0.45,4.2,1.6,23.95,darkFrame,stone)
  B(15.2,-14.15,1.20,2.1,.24,21.6,glassDeep,curtain,.42)
  B(15.2,-13.3,24.40,4.34,1.74,.14,midFrame,roof)
  B(-14.2,-12.5,0.45,2.4,2.6,23.95,darkFrame,stone)
  B(-14.2,-12.5,24.40,2.54,2.74,.14,midFrame,roof)

  // --- 南向挑高透明入口大厅（x-13.2..+9.2, z9.85, 双层通高9.4m） ---
  B(-2.0,9.56,0.45,21.6,.50,9.40,0x1f2d38)
  B(-2.0,9.90,0.55,21.4,.26,4.42,glassDeep,curtain,.82)
  B(-2.0,9.90,5.32,21.4,.26,4.35,glassBlue,curtain,.76)
  // 入口大厅内侧二层连桥明梁与暖光带
  B(-2.0,10.10,4.98,21.6,.42,.34,alu,cornice)
  B(-2.0,9.68,4.78,19.2,.18,.14,warmLed,bulb,.68)
  for(let i=0;i<=6;i++)B(-12.5+i*3.5,10.12,0.45,.18,.30,9.40,alu)
  // 底层退凹双开玻璃门框与浅雨篷
  B(-2.0,10.36,3.52,10.4,.84,.24,darkFrame,cornice)
  B(-2.0,10.22,0.45,9.6,.22,3.06,0x223b4a,curtain,.88)
  for(let mx of [-6.8,-3.6,-0.4,2.8,6.0])B(mx,10.34,0.45,.14,.24,3.06,alu)
  // 门厅外廊6根细长白柱与深阴影吊顶筒灯
  for(let i=0;i<6;i++)colPair(-12.2+i*4.08,13.25,0.45,9.20,.48)
  B(-2.0,11.75,9.56,22.4,4.1,.28,darkFrame)
  for(let i=0;i<5;i++)B(-10.0+i*4.0,12.15,9.48,.95,.42,.08,warmLed,bulb,.90)

  // --- 南向左右两翼一二层（退凹柱廊与通透幕墙） ---
  B(17.6,12.74,0.95,13.6,.24,3.85,glassDeep,curtain,.58)
  B(17.6,12.74,5.45,13.6,.24,4.10,glassBlue,curtain,.52)
  B(17.6,12.90,4.96,14.6,.52,.36,stoneHi,cornice)
  for(let cx of [12.4,18.2,24.2])colPair(cx,13.45,0.45,9.20,.44)
  B(-18.5,12.74,0.95,9.2,.24,3.85,glassDeep,curtain,.54)
  B(-18.5,12.74,5.45,9.2,.24,4.10,glassBlue,curtain,.48)
  B(-18.5,12.90,4.96,9.8,.52,.36,stoneHi,cornice)
  for(let cx of [-23.8,-16.6])colPair(cx,13.45,0.45,9.20,.44)

  // --- 西侧一二层退凹柱廊（西北鸟瞰重要立面，玻璃x-23.65，柱列x-25.35） ---
  B(-23.65,0.6,0.95,.26,22.4,3.85,glassDeep,curtain,.56)
  B(-23.65,0.6,5.45,.26,22.4,4.10,glassBlue,curtain,.48)
  B(-24.28,0.6,4.96,1.50,23.2,.36,stoneHi,cornice)
  B(-24.55,0.6,9.56,2.10,23.8,.28,darkFrame)
  for(let i=0;i<5;i++)colPair(-25.35,-9.0+i*5.0,0.45,9.20,.46)

  // --- 北侧一二层立面与北向次入口雨篷 ---
  for(let i=0;i<3;i++){
   let nx=-19.4+i*12.8,nw=i===1?11.8:8.6
   if(i===2){nx=6.2;nw=12.4}
   B(nx,-13.24,1.15,nw,.24,3.45,glassDeep,sash,.32+i*.16)
   B(nx,-13.24,5.55,nw,.24,3.80,glassBlue,curtain,.38+((i*2)%3)*.18)
  }
  B(21.4,-13.24,1.15,6.4,.24,3.45,glassDeep,sash,.44)
  B(21.4,-13.24,5.55,6.4,.24,3.80,glassBlue,curtain,.46)
  slabBand(0.75,-13.40,4.95,48.5,.86,.38)
  // 北向次入口玻璃与浅挑檐（距北路 z-114 超过 7m）
  B(-2.4,-13.38,0.45,6.2,.24,3.80,glassDeep,curtain,.68)
  B(-2.4,-14.35,4.35,7.8,2.10,.34,stoneHi,cornice)
  B(-2.4,-14.35,4.69,7.9,2.18,.10,stoneHi,roof)
  B(-2.4,-14.35,4.27,7.2,1.80,.08,darkFrame)
  for(let lx of [-4.2,-0.6])B(lx,-14.40,4.21,.72,.34,.06,warmLed,bulb,.82)

  // --- 东侧一二层立面 ---
  B(25.14,4.2,1.15,.26,15.6,3.45,glassDeep,sash,.40)
  B(25.14,4.2,5.55,.26,15.6,3.80,glassBlue,curtain,.46)
  B(25.25,4.2,4.96,.76,16.8,.38,stoneHi,cornice)

  // --- 三四层主体核与水平白石明框（y9.85..19.25） ---
  B(0,0,9.85,50.2,26.2,9.25,stoneW,stone)
  slabBand(0,0,9.85,52.0,28.0,.52)
  slabBand(0,0,14.45,52.0,28.0,.48)
  slabBand(0,0,19.05,52.2,28.2,.52,true)

  // --- 南向突出悬空三四层阅览室盒体（从主檐 z14.0 悬挑至 z+15.95，与主楼檐带零共面） ---
  B(-3.0,14.95,9.80,22.4,2.00,.62,stoneHi,cornice)
  B(-3.0,14.95,9.62,22.0,1.76,.18,darkFrame)
  B(-3.0,14.98,19.00,22.6,2.06,.60,stoneHi,cornice)
  B(-3.0,14.98,19.60,22.7,2.14,.14,stoneHi,roof)
  for(let sx of [-13.9,7.9])B(sx,14.95,10.42,.64,1.96,8.58,stoneHi,stone)
  // 悬挑阅览室通高蓝灰幕墙、明框与室内隐约暖光带
  B(-3.0,14.20,10.44,21.0,1.60,8.54,0x223340)
  B(-3.0,15.32,10.48,21.2,.28,3.90,glassBlue,curtain,.74)
  B(-3.0,15.32,14.92,21.2,.28,4.02,glassBlue,curtain,.68)
  B(-3.0,15.48,14.38,21.4,.44,.54,stoneHi,cornice)
  B(-3.0,15.46,14.26,21.0,.32,.12,darkFrame)
  for(let ly of [14.08,18.68])B(-3.0,15.05,ly,18.4,.14,.12,warmLed,bulb,.55)
  for(let i=0;i<=6;i++)B(-13.5+i*3.5,15.50,10.44,.18,.34,8.56,alu)
  // 悬挑盒顶形成五层南向观景露台护栏
  glassRail(-3.0,15.86,19.74,22.0,.14,true)
  for(let sx of [-13.9,7.9])glassRail(sx,14.95,19.74,.14,1.80,false)

  // --- 南向东西翼三四层玻璃与书页状竖向遮阳翼片 ---
  B(17.2,13.18,10.42,16.4,.28,3.92,glassBlue,curtain,.44)
  B(17.2,13.18,14.98,16.4,.28,3.96,glassBlue,curtain,.36)
  B(-20.0,13.18,10.42,10.6,.28,3.92,glassBlue,curtain,.48)
  B(-20.0,13.18,14.98,10.6,.28,3.96,glassBlue,curtain,.38)
  finsX(17.2,13.28,10.38,8.64,12,15.4,.82,1,.24)
  finsX(-20.0,13.28,10.38,8.64,8,9.8,.82,1,.24)

  // --- 西侧西北角突出悬空三四层阅览室（从 x-26.0 挑出至 x-27.55，西北鸟瞰主景） ---
  B(-26.75,-4.0,9.80,1.60,15.4,.62,stoneHi,cornice)
  B(-26.75,-4.0,9.62,1.38,15.0,.18,darkFrame)
  B(-26.78,-4.0,19.00,1.66,15.6,.60,stoneHi,cornice)
  B(-26.78,-4.0,19.60,1.74,15.7,.14,stoneHi,roof)
  for(let sz of [-11.4,3.4])B(-26.75,sz,10.42,1.56,.64,8.58,stoneHi,stone)
  B(-26.15,-4.0,10.44,1.20,14.2,8.54,0x223340)
  B(-27.08,-4.0,10.48,.28,14.4,3.90,glassBlue,curtain,.70)
  B(-27.08,-4.0,14.92,.28,14.4,4.02,glassBlue,curtain,.62)
  B(-27.24,-4.0,14.38,.44,14.6,.54,stoneHi,cornice)
  for(let i=0;i<=4;i++)B(-27.26,-11.0+i*3.5,10.44,.32,.18,8.56,alu)
  // 西侧南段三四层幕墙与书页遮阳翼片
  B(-25.18,8.6,10.42,.28,9.4,3.92,glassBlue,curtain,.42)
  B(-25.18,8.6,14.98,.28,9.4,3.96,glassBlue,curtain,.34)
  finsZ(-25.28,8.6,10.38,8.64,7,8.4,.80,-1,.24)

  // --- 北侧三四层立面（西北鸟瞰长立面：深退玻璃带 + 23片书页遮阳翼片） ---
  for(let i=0;i<3;i++){
   let nx=i===0?-20.0:i===1?-6.2:6.4,nw=i===0?9.2:11.6
   B(nx,-13.18,10.42,nw,.28,3.92,glassBlue,curtain,.30+i*.18)
   B(nx,-13.18,14.98,nw,.28,3.96,glassBlue,curtain,.24+((i+1)%3)*.18)
  }
  B(21.4,-13.18,10.42,7.2,.28,3.92,glassBlue,curtain,.36)
  B(21.4,-13.18,14.98,7.2,.28,3.96,glassBlue,curtain,.28)
  finsX(-20.0,-13.28,10.38,8.64,7,8.4,.84,-1,.24)
  finsX(-6.2,-13.28,10.38,8.64,8,10.6,.84,-1,.24)
  finsX(6.4,-13.28,10.38,8.64,8,10.6,.84,-1,.24)
  finsX(21.4,-13.28,10.38,8.64,5,6.2,.82,-1,.24)

  // --- 东侧三四层立面（衔接公共教学区，书页翼片+水平窗带） ---
  B(25.18,4.2,10.42,.28,16.8,3.92,glassBlue,curtain,.40)
  B(25.18,4.2,14.98,.28,16.8,3.96,glassBlue,curtain,.32)
  finsZ(25.28,4.2,10.38,8.64,10,15.6,.78,1,.24)

  // 中段 x:-15..+12, z:-11..+12；东段 x:+12..+24, z:-11..+3；西段 x:-24.6..-15, z:-2..+12
  B(-1.5,0.5,19.65,27.0,23.0,4.20,stoneW,stone)
  B(18.0,-4.0,19.65,12.0,14.0,4.20,stoneW,stone)
  B(-19.8,5.0,19.65,9.6,14.0,4.20,stoneW,stone)
  // 五层通透幕墙与点缀书页翼片
  B(-5.2,12.08,20.05,34.4,.28,3.45,glassBlue,curtain,.60)
  B(4.8,-11.08,20.05,36.0,.28,3.45,glassBlue,curtain,.42)
  B(-24.68,5.0,20.05,.28,12.6,3.45,glassBlue,curtain,.46)
  B(24.08,-4.0,20.05,.28,12.4,3.45,glassBlue,curtain,.38)
  B(18.0,3.08,20.05,10.8,.28,3.45,glassBlue,curtain,.52)
  B(-15.08,-6.2,20.05,.28,8.2,3.45,glassBlue,curtain,.48)
  finsX(-16.2,12.20,19.95,3.70,6,8.0,.68,1,.22)
  finsX(3.5,-11.20,19.95,3.70,8,13.4,.70,-1,.22)

  slabBand(-1.5,0.5,23.85,27.0,24.6,.48)
  slabBand(18.4,-4.0,23.85,12.8,15.6,.48)
  slabBand(-20.2,5.0,23.85,10.4,15.6,.48)
  B(-1.5,0.5,24.33,27.0,23.4,.18,deckRoof,roof)
  B(18.2,-4.0,24.33,12.4,14.4,.18,deckRoof,roof)
  B(-20.0,5.0,24.33,10.0,14.4,.18,deckRoof,roof)
  // 屋顶外围女儿墙压顶（最高 24.75m）
  B(-1.5,-11.55,24.33,27.0,.42,.42,stoneHi,roof)
  B(-1.5,12.55,24.33,27.0,.42,.42,stoneHi,roof)
  B(18.4,-11.55,24.33,12.8,.42,.42,stoneHi,roof)
  B(24.58,-4.0,24.33,.42,15.2,.42,stoneHi,roof)
  B(18.4,3.55,24.33,12.8,.42,.42,stoneHi,roof)
  B(-20.2,12.55,24.33,10.4,.42,.42,stoneHi,roof)
  B(-25.18,5.0,24.33,.42,15.2,.42,stoneHi,roof)
  B(-20.2,-2.55,24.33,10.4,.42,.42,stoneHi,roof)

  // 五层东南与西北两处观景阅读露台铺装、石凳与玻璃护栏
  B(18.8,8.5,19.62,13.2,10.0,.14,deckTerr,roof)
  B(18.5,8.2,19.76,4.2,1.1,.48,stoneMid,stone)
  glassRail(18.8,13.70,19.76,13.2,.14,true)
  glassRail(25.60,8.5,19.76,.14,10.4,false)
  B(-20.4,-8.0,19.62,10.2,10.8,.14,deckTerr,roof)
  B(-20.0,-7.8,19.76,1.1,4.0,.48,stoneMid,stone)
  glassRail(-20.4,-13.60,19.76,10.2,.14,true)
  glassRail(-27.42,-4.0,19.76,.14,15.0,false)

  // 中央中庭高窗采光阁（顶高 27.46m < 28m）与四组小尺度天窗
  B(-1.8,0.4,24.51,18.4,9.6,.48,stoneMid,cornice)
  B(-1.8,0.4,24.99,17.4,8.6,1.88,glassBlue,sash,.64)
  for(let sx of [-10.5,-3.4,3.6,10.5]){
   for(let sz of [-4.0,4.8])B(sx,sz,24.99,.42,.42,1.88,stoneHi,stone)
  }
  B(-1.8,0.4,26.87,19.6,10.8,.44,stoneHi,cornice)
  B(-1.8,0.4,27.31,19.8,11.0,.15,stoneHi,roof)
  // 东西及北侧屋面4组小尺度采光天窗
  skylight(16.2,-3.4,24.51,3.2,5.4,.88)
  skylight(20.6,-3.4,24.51,3.2,5.4,.88)
  skylight(-19.2,4.8,24.51,3.4,5.6,.88)
  skylight(-1.8,-7.4,24.51,6.4,2.8,.84)
  // 屋顶低矮百叶机电围挡
  B(8.4,-7.6,24.51,6.8,4.0,1.25,midFrame,screenWall)
  B(8.4,-7.6,25.76,7.0,4.2,.12,deckRoof,roof)
 })

 // 2. 南边翼楼（44×16，4至5层，最高23.85m，朝+z即世界东）
 at(-164,-33,H,()=>{
  // 地面排树覆盖（严守 44×16 占地，不侵占道路 z-66、x-180 与长廊）
  cover(0,-0.3,44.2,15.6)

  B(0,-0.25,0,43.8,14.8,.40,plinth,stone)
  B(1.0,7.27,0,17.6,.24,.20,0xcac8c0,stone)

  // --- 一二层无重叠内核（y0.40..9.45，所有构件 z < +7.35） ---
  // 中段退凹形成东向挑高门廊与西向遮阴柱廊，南北两翼对齐实墙
  B(-1.9,-0.40,0.40,24.2,10.4,9.05,stoneW,stone)
  B(15.8,-0.12,0.40,11.2,13.16,9.05,stoneW,stone)
  B(-17.7,-0.12,0.40,7.4,13.16,9.05,stoneW,stone)
  B(-11.0,5.63,0.40,6.0,1.66,9.05,stoneW,stone)

  // 两处深灰竖向交通核框体（北西角与南东角，强化白石+深灰材质对照）
  B(20.6,-6.2,0.40,2.6,2.6,22.05,darkFrame,stone)
  B(20.6,-6.2,22.45,2.74,2.74,.14,midFrame,roof)
  B(-20.5,5.3,0.40,2.6,3.4,18.10,darkFrame,stone)
  B(-20.5,5.3,18.50,2.74,3.54,.14,midFrame,roof)

  // --- 东向(+z，面向中庭回廊)双层挑高透明门廊（x-8..+10.2, z+5.0, 柱列z+6.95） ---
  B(1.1,4.82,0.40,17.8,.36,9.05,0x1f2d38)
  B(1.1,5.10,0.50,17.6,.24,4.16,glassDeep,curtain,.78)
  B(1.1,5.10,5.02,17.6,.24,4.22,glassBlue,curtain,.72)
  B(1.1,5.26,4.72,17.8,.34,.30,alu,cornice)
  B(1.1,4.90,4.54,15.6,.16,.12,warmLed,bulb,.66)
  for(let i=0;i<=5;i++)B(-7.4+i*3.4,5.28,0.40,.16,.28,9.05,alu)
  // 东向门厅透明平开门与浅雨篷
  B(1.1,5.38,0.40,7.2,.24,2.95,0x223b4a,curtain,.86)
  B(1.1,5.58,3.38,7.8,.66,.20,darkFrame,cornice)
  // 5根细长白柱与阴影吊顶筒灯（位于 z6.95，与长廊留足净距）
  for(let i=0;i<5;i++)colPair(-6.9+i*4.0,6.95,0.40,8.88,.44)
  B(1.1,6.12,9.24,18.2,2.45,.22,darkFrame)
  for(let i=0;i<4;i++)B(-4.9+i*4.0,6.38,9.16,.82,.36,.08,warmLed,bulb,.88)

  // 东向南北两翼一二层窗带（z+6.56，远避长廊）
  B(15.8,6.56,0.90,9.6,.24,3.60,glassDeep,sash,.46)
  B(15.8,6.56,5.20,9.6,.24,3.80,glassBlue,curtain,.44)
  B(-13.8,6.56,0.90,10.2,.24,3.60,glassDeep,sash,.42)
  B(-13.8,6.56,5.20,10.2,.24,3.80,glassBlue,curtain,.40)
  slabBand(0,-0.25,4.76,43.8,14.8,.42)
  slabBand(0,-0.25,9.45,44.0,15.0,.46)

  // --- 西向(-z，面向 x-180 道路及西北鸟瞰)退凹柱廊（x-14..+10.2, z-5.68） ---
  B(-1.9,-5.72,0.90,23.6,.26,3.65,glassDeep,curtain,.54)
  B(-1.9,-5.72,5.20,23.6,.26,3.85,glassBlue,curtain,.46)
  B(-1.9,-6.48,4.76,24.2,1.56,.36,stoneHi,cornice)
  B(-1.9,-6.58,9.24,24.6,2.08,.22,darkFrame)
  for(let i=0;i<5;i++)colPair(-12.3+i*5.2,-7.35,0.40,8.88,.44)
  // 西向南北端一二层窗带
  B(15.2,-6.82,0.90,8.4,.24,3.60,glassDeep,sash,.36)
  B(15.2,-6.82,5.20,8.4,.24,3.80,glassBlue,curtain,.42)
  B(-17.8,-6.82,0.90,6.2,.24,3.60,glassDeep,sash,.34)
  B(-17.8,-6.82,5.20,6.2,.24,3.80,glassBlue,curtain,.38)

  // --- 三四层主体与东向微出挑阅览长廊（y9.90..18.40，高于回廊屋顶9.66m，最大 z+8.06 < 8.25） ---
  B(0,-0.10,9.90,42.8,14.2,8.35,stoneW,stone)
  slabBand(0,0.08,13.95,44.0,15.8,.44)
  slabBand(0,0.08,18.25,44.2,15.9,.48,true)
  // 东向三四层通长蓝灰幕墙 + 17片书页竖向遮阳翼片（翼片外缘最大 z+8.06 < 8.25）
  B(0.6,7.14,10.02,40.4,.28,3.80,glassBlue,curtain,.48)
  B(0.6,7.14,14.44,40.4,.28,3.72,glassBlue,curtain,.42)
  finsX(-12.2,7.24,9.96,8.28,8,13.4,.62,1,.22)
  finsX(13.0,7.24,9.96,8.28,9,14.6,.62,1,.22)
  // 东向中央三四层悬挑白框观景窗（与门廊上下呼应，外缘 z+8.05 < 8.25）
  B(0.0,7.52,9.88,10.2,1.06,.42,stoneHi,cornice)
  B(0.0,7.52,18.18,10.4,1.06,.44,stoneHi,cornice)
  for(let sx of [-4.95,4.95])B(sx,7.52,10.30,.42,1.02,7.88,stoneHi,stone)
  B(0.0,7.78,10.30,9.4,.24,3.62,glassBlue,curtain,.72)
  B(0.0,7.78,14.40,9.4,.24,3.76,glassBlue,curtain,.66)
  for(let i=0;i<=3;i++)B(-4.5+i*3.0,7.92,10.30,.16,.24,7.88,alu)

  // --- 西向突出悬空三四层阅览室盒体（从主檐 z-7.82 悬挑至 z-8.88，与主檐零共面） ---
  B(-1.9,-8.33,9.42,24.4,1.10,.54,stoneHi,cornice)
  B(-1.9,-8.33,9.26,24.0,.92,.16,darkFrame)
  B(-1.9,-8.35,18.20,24.6,1.14,.56,stoneHi,cornice)
  B(-1.9,-8.35,18.76,24.7,1.22,.14,stoneHi,roof)
  for(let sx of [-13.9,10.1])B(sx,-8.33,9.96,.60,1.06,8.24,stoneHi,stone)
  B(-1.9,-7.65,9.98,23.2,.80,8.22,0x223340)
  B(-1.9,-8.36,10.02,23.4,.26,3.84,glassBlue,curtain,.68)
  B(-1.9,-8.36,14.42,23.4,.26,3.78,glassBlue,curtain,.60)
  B(-1.9,-8.50,13.94,23.6,.40,.48,stoneHi,cornice)
  for(let ly of [13.68,17.96])B(-1.9,-8.12,ly,20.0,.14,.12,warmLed,bulb,.52)
  for(let i=0;i<=6;i++)B(-13.6+i*3.9,-8.52,9.98,.16,.30,8.22,alu)
  // 西向南北两翼三四层幕墙与书页遮阳翼片
  B(15.2,-7.24,10.02,8.4,.26,3.80,glassBlue,curtain,.38)
  B(15.2,-7.24,14.44,8.4,.26,3.72,glassBlue,curtain,.32)
  B(-18.2,-7.24,10.02,6.4,.26,3.80,glassBlue,curtain,.36)
  B(-18.2,-7.24,14.44,6.4,.26,3.72,glassBlue,curtain,.30)
  finsX(15.2,-7.34,9.96,8.28,6,7.6,.74,-1,.22)
  finsX(-18.2,-7.34,9.96,8.28,5,5.8,.74,-1,.22)

  // --- 北端(+x，面向主楼与道路z-66)及南端(-x)山墙立面 ---
  B(21.48,0.6,1.10,.26,10.6,3.40,glassDeep,sash,.42)
  B(21.48,0.6,5.30,.26,10.6,3.60,glassBlue,curtain,.48)
  B(21.52,0.6,10.05,.28,11.2,3.78,glassBlue,curtain,.52)
  B(21.52,0.6,14.45,.28,11.2,3.72,glassBlue,curtain,.46)
  finsZ(21.62,0.6,9.96,8.28,6,9.8,.72,1,.22)

  B(-21.48,-1.2,1.10,.26,9.8,3.40,glassDeep,sash,.34)
  B(-21.48,-1.2,5.30,.26,9.8,3.60,glassBlue,curtain,.38)
  B(-21.52,-1.2,10.05,.28,10.4,3.78,glassBlue,curtain,.40)
  B(-21.52,-1.2,14.45,.28,10.4,3.72,glassBlue,curtain,.36)
  finsZ(-21.62,-1.2,9.96,8.28,5,8.6,.70,-1,.22)

  // --- 四层南段退台屋顶阅读露台（x-22..-3, y18.85，形成四至五层错落轮廓） ---
  B(-12.4,0.0,18.85,18.8,14.8,.16,deckTerr,roof)
  B(-12.4,-0.2,19.01,5.6,1.2,.48,stoneMid,stone)
  for(let sz of [-7.42,7.58])B(-12.4,sz,18.85,19.0,.38,.36,stoneHi,roof)
  B(-21.82,0.0,18.85,.38,15.2,.36,stoneHi,roof)
  glassRail(-12.4,-7.42,19.21,18.6,.12,true)
  glassRail(-12.4,7.58,19.21,18.6,.12,true)
  glassRail(-21.82,0.0,19.21,.12,14.8,false)

  // --- 五层北段阅读阁（x-2.9..+21.5, y18.85..22.45，屋顶及天窗最高 23.85m < 24m） ---
  B(9.3,-0.1,18.85,24.4,13.6,3.60,stoneW,stone)
  B(9.3,6.82,19.25,22.4,.26,2.95,glassBlue,curtain,.56)
  B(9.3,-7.02,19.25,22.4,.26,2.95,glassBlue,curtain,.48)
  B(-2.98,-0.1,19.25,.26,11.6,2.95,glassBlue,curtain,.62)
  B(21.58,0.5,19.25,.26,10.2,2.95,glassBlue,curtain,.44)
  // 五层东西两面点缀书页竖向翼片（东侧外缘 z+7.64 < 8.25）
  finsX(9.3,6.92,19.15,3.20,8,16.8,.52,1,.20)
  finsX(9.3,-7.12,19.15,3.20,8,16.8,.58,-1,.20)
  // 五层屋顶挑檐、可积雪屋面与女儿墙压顶（最高女儿墙 23.25m）
  slabBand(9.3,-0.05,22.45,25.4,14.8,.44)
  B(9.3,-0.05,22.89,24.4,13.8,.16,deckRoof,roof)
  for(let sz of [-7.12,7.02])B(9.3,sz,22.89,25.2,.38,.36,stoneHi,roof)
  for(let sx of [-3.15,21.75])B(sx,-0.05,22.89,.38,14.4,.36,stoneHi,roof)

  // 五层屋面三组小尺度采光天窗（顶高 23.85m < 24m）与百叶设备围挡
  skylight(1.6,-0.1,23.05,4.2,4.4,.78)
  skylight(7.6,-0.1,23.05,4.2,4.4,.78)
  skylight(13.6,-0.1,23.05,4.2,4.4,.78)
  B(18.6,1.6,23.05,3.6,5.2,.68,midFrame,screenWall)
  B(18.6,1.6,23.73,3.74,5.34,.08,deckRoof,roof)
 })
}

// West courtyard. Footprints follow the illustrated plan. The stepped white
// panels, screens and glazing draw on Phase II; unseen elevations are studies.
function courtWing(w,d,labs,side=false){
 const ivory=0xe7eaeb,rail=0xc8d1d0,blue=labs?0x354f60:0x41677a,carbon=0x344454
 const fl=side?4:5,F=4.58,t=fl*F,wd=w/2,dd=d/2
 cover(0,0,w,d)
 B(0,0,0,w-.27,d-.28,.48,0x939d9c,stone)
 B(0,-.72,.48,w-1.24,d-2.72,4.52,blue,curtain,.29)
 for(let j=1;j<fl;j++){
  const y=F*j
  B(0,0,y,w-.34,d-.41,F,carbon)
  edges(w,d,(l,i)=>{
   const n=round(l/(labs?5.8:4.09)),v=((2*j+i*4)%7)*.144
   if(labs){
    B(0,.02,y+.35,l-.27,.49,3.93,ivory,stone)
    lineOf(n,l-1.32,(x,u,b)=>{
     B(x,.27,y+.98,u-.67,.13,2.67,blue,sash,(v+b*.37)%1)
     B(x,.36,y+.86,u-.41,.36,.17,rail,6)
    })
   }else{
    B(0,.03,y+.46,l-.19,.47,3.79,blue,curtain,v)
    B(0,.37,y+.58,l+1.43,1.23,.47,rail,6)
    if(i%2===0)B(0,.42,y+2.84,l-.2,.56,.15,0xa3b4ba,6)
   }
   B(0,.14,y-.21,l+1.15,1.06,.76,ivory,6)
   if(j===1){
    if(!i)at(0,-.16,0,()=>verticalPiers(l-2.9,6,.18,t-.34,labs?.77:.58,1.44,ivory,stone))
    if(i===2&&!labs)verticalPiers(l-1,9,4.52,t-4.47,.3,1.32,ivory,stone)
    if(i%2===1&&!labs){
     for(let q of duo)B(q*(l*.5-.6),.09,.14,1.11,1.38,t-.11,ivory,stone)
     if(!side)lineOf(9,d*.67,(x)=>B(x,.68,4.55,.18,1.15,t-4.51,rail,6))
    }
   }
  })
 }
 at(0,dd-1.97,0,()=>{
  at(0,.14,0,()=>gateGlass(w*.253,3.43,.33,0x284b5a,rail,5),.41)
  B(0,1.63,3.87,15.1,4.91,.43,rail,6)
  at(0,.44,0,()=>steps(13,3.3,.43,4))
 })
 let a=labs?-1:1,x=a*(wd-5.22)
 if(!side){
  B(x,-.29,.21,7.31,d+.22,t+2.56,labs?carbon:ivory,stone)
  for(let sign of duo){
   B(x,sign*(dd+.18),.49,3.94,1.02,t+1.72,carbon,screenWall)
   B(x+sign*2.63,sign*(dd+.23),.48,1.09,1.08,t+1.87,0x284450,curtain,.11)
  }
 }
 terrace(w+1.21,d+1.18,t+.16,ivory,0x97a4a8)
 if(labs){
  B(-.01,0,t+.49,w*.7,d*.54,1.14,0x859297,screenWall)
  lineOf(side?5:6,w*.65,(x,u,j)=>{
   let z=j%2?1.16:-1.16
   B(x,z,t+1.58,u*.7,3.5,1.42,0xc9d1cd,stone)
   B(x,z,t+2.92,u*.55,2.54,.32,0x627177,screenWall)
  })
 }else{
  let len=w*.52
  for(let z of [-d*.168,d*.168]){
   B(-2.18,z,t+.56,len,d*.204,.98,rail,6)
   B(-2.18,z,t+1.53,len-.81,d*.204-.61,.17,0x5c858f,15,.52)
  }
 }
}
function riverFaculty(isSouth){
 const side=isSouth?1:-1,white=0xeae9e0,fog=0xc6cdcd,core=0x394b55
 // The main façade faces west; the high strip windows are on the river side.
 const d=isSouth?29:30,w=38,F=4.56,h=6*F
 cover(0,0,w,d)
 B(0,-1.17,.16,34,d-4.65,5,0x2e4959,curtain,.21)
 for(let s of duo){
  for(let x of [9,17])B(s*x,d*.5-1.13,0,.89,.89,5.43,white,stone)
  B(s*17,-d*.5+2,0,.87,.87,5,white,stone)
 }
 for(let k=1;k<6;k++){
  let y=k*F
  B(0,0,y,w-.89,d-.91,4.4,0x2d4e64,curtain,((k*7)%9)*.103)
  B(0,0,y-.11,w+.7,d+.7,.91,white,6)
  B(0,0,y+.72,w+.23,d+.34,.33,core)
  for(let s of duo){
   B(0,s*(d*.5-.32),y+1.44,w-.72,.62,.16,fog)
   B(s*(w*.5-.32),0,y+1.44,.57,d-.66,.16,fog)
  }
 }
 let x=12.4*side
 B(x,0,0,6.17,d+1.5,h+2.37,white,stone)
 for(let s of duo){
  B(x+1.21*side,s*(d*.5+.91),.14,1.54,.54,h+1.31,core,curtain,.29)
  B(-side*16.85,s*(d*.5+.01),.17,4.83,1.66,h+.56,core,screenWall)
  for(let t of duo)B(-side*16.85+t*2.39,s*(d*.5+.19),.17,.34,1.91,h+.74,fog,stone)
 }
 if(!isSouth)at(0,-d*.5,PI,()=>verticalPiers(19.41,11,4.69,h-4.38,.39,1.57,white,stone))
 else for(let k=1;k<3;k++){
  B(-3,-d*.5-.91,k*4.56,17,3.44,.52,white,6)
  B(-3,-d*.5-2.51,k*4.56+.53,16.91,.16,1.24,0x4a6876,curtain,.33)
 }
 at(0,d/2-3.32,0,()=>{
  gateGlass(8.5,4.07,.56,0x264352,0xbec4c8,6)
  B(0,2.76,4.17,14.69,6.65,.47,white,6)
 })
 terrace(w+.77,d+.77,h+.19,white,0x939c9f)
 B(0,0,h+.55,11.8,d*.68,1.65,0x7e878b,screenWall)
 for(let i of [-6.41,0,6.41])B(0,i,h+2.18,8.58,4.91,.38,fog,6)
}

function westOffices(w,d,f,kind){
 const south=kind==='business',admin=kind==='admin',tech=kind==='tech'
 const plate=south?0xe2e1d9:0xe8ebea,fins=admin?0xe8e8e1:0xd0d9d9
 const dark=admin?0x334a55:0x485665,gl=south?0x395769:tech?0x2d4d60:0x486576
 const F=4.32,h=F*f+.64,m=tech||south?1:-1
 cover(0,0,w,d)
 B(0,0,0,w-.8,d-.8,.58,0x8b9494,stone)
 B(0,-.39,.56,w-1.73,d-2.8,4.38,gl,curtain,.42)
 const lab=kind==='businesslab'
 const p=south?1.58:0,q=south?5.35:0
 for(let k=1;k<f;k++){
  let y=F*k+.54
  let last=k===f-1,set=last&&(south||admin)?2.41:0
  let x=last&&south?-p:0
  at(x,-set*.5,0,()=>{
   const ww=w-2*set,dd=d-set
   B(0,0,y,ww-.56,dd-.61,F,dark)
   B(0,0,y-.26,ww+.59,dd+.57,.91,plate,6)
   edges(ww,dd,(l,i)=>{
    if(lab||tech&&i!==0){
     let n=max(3,round(l/(lab?4.03:5.6)))
     B(0,-.017,y+.62,l,.51,3.54,fins,stone)
     lineOf(n,l-.68,(x,u,j)=>{
      B(x,.273,y+.99,u-.76,.24,2.64,gl,sash,(j*5+k*2)%13*.077)
      if(lab&&i%2===0)B(x-u*.355,.45,y+.98,.29,.52,2.77,plate,6)
     })
    }else{
     B(0,.02,y+.62,l-.68,.81,F-.81,gl,curtain,((k*3+i)%7)/6)
     B(0,.34,y+.71,l+.67,1.02,.37,fins,6)
     if(i===0||i===2){
      if(admin||tech)at(0,.36,0,()=>verticalPiers(l-.74,admin?16:9,y+.65,F-.92,.29,.84,fins,stone))
      if(south||!admin&&!tech)B(0,.36,y+2.72,l,.41,.18,plate)
     }
    }
    if(last&&set>0&&i!==2){
     B(0,set+.04,y+.54,l+set,.16,.94,0x527484,curtain,.62)
     B(0,set+.04,y+1.47,l+set,.28,.13,0xbec7c9,6)
    }
   })
  })
 }
 let core=m*(w*.5-3.29),H=f*F+.72
 let soffit=lab?3.86:4.19
 B(core,-.55,.19,6.74,d-.74,H+(tech?.46:2.02),plate,stone)
 for(let a of duo){
  B(core-m*1.57,a*(d*.5+.24),.53,1.83,1.31,H-.67,0x344753,screenWall)
  B(core+m*1.03,a*(d*.5+.23),.53,3.14,1.24,H-.71,plate,stone)
  B(a*(w*.5-.55),-d*.5+.33,.19,.81,.78,H-.34,dark,stone)
 }
 let st=admin||south?2.41:0
 at(south?-p:0,-st/2,0,()=>terrace(w-2*st+.7,d-st+.71,H,plate,0x94999b))
 at(0,d*.5-1.76,0,()=>{
  for(let s of duo){
   let x=s*(w*.5-1)
   if(x*m<0)B(x,1,0,.69,.66,4.85,plate,stone)
   B(s*(q||5.14),2.13,.32,.48,.48,soffit,plate,stone)
  }
  at(0,.24,0,()=>gateGlass(8,3.76,.37,0x324b56,0x778785,5),.41)
  at(0,.43,0,()=>steps(11.54,2.93,.45,4))
  B(0,1.93,soffit,12.4,4.37,.46,plate,6)
  B(0,3.64,soffit-.22,10.6,.49,.18,0x495758)
 })
 if(admin){
  B(0,d*.5+.04,4.54,13.44,.83,13.4,0x33566c,curtain,.45)
  for(let a of duo)B(a*6.75,d*.5+.25,4.52,.47,1.63,13.67,plate,stone)
  B(0,d*.5+.38,17.65,14.3,1.67,.7,plate,6)
 }
 if(lab){
  for(let k of [-8,-2,4,10]){
   B(k,1,H+.48,4.11,4.11,1.73,0x7d8486,screenWall)
   B(k,1,H+2.18,3.6,3.6,.38,0xb9bfbf,6)
  }
 }else{
  B(-m*3,-1,H+.37,w*.41,d*.48,2.47,dark,screenWall)
  B(-m*3,-1,H+2.82,w*.42,d*.48+.55,.41,plate,6)
 }
}
function makerStudios(student){
 const w=student?24.6:45.1,d=student?20.4:18.9
 const shade=0x2c4450,white=0xe1e2db,brown=student?0xb57650:0x96634a,gl=0x2d4e5d
 cover(0,0,w,d)
 B(0,0,0,w-2.48,d-2.62,5.11,gl,curtain,.75)
 for(let s of duo)for(let i of [-1,1])B(s*(w*.5-.76),i*(d*.5-.71),0,.67,.64,5.45,white,stone)
 let y=5.08
 for(let j=0;j<2;j++){
  let width=student?w-(j?4:0):w-(j?2.74:1.68),depth=d-(j&&student?3.68:0)
  let height=student&&j?5.26:8.36
  at((j===0?1:-1)*(student?.6:1.77),j&&student?-1.32:0,0,()=>{
   B(0,0,y,width-.45,depth-.45,height,gl,curtain,((j+1)%3)*.39)
   B(0,0,y-.35,width+1.02,depth+1.55,.92,white,6)
   if(!student||!j)B(0,0,y+3.84,width+.02,depth+.29,.54,shade,6)
   let s=j===0?-1:1
   B(s*(width*.5-.37),0,y+.45,.91,depth+.62,height-.36,brown,fired)
   B(s*(width*.32),depth*.5+.18,y+.5,width*.325,.62,height-1.02,brown,fired)
   let n=student?4:8
   lineOf(n,width*.29,(x,u,k)=>B(s*width*.32+x,depth*.5+.56,y+1,.32,.5,height-2.43,0x393e44,screenWall))
   let other=-s*(student?4.09:7.1)
   if(!j||!student){
    B(other,depth/2+.44,y+3.92,width*.454,1.87,.34,white,6)
    B(other,depth/2+1.24,y+4.27,width*.439,.17,1.08,0x687f80,curtain,.38)
   }
   for(let i of duo)B(i*(width*.5-.22),depth*.5-.29,y,.48,.99,height,white,stone)
   if(!j)B(0,0,y+height-.43,width+1.96,depth+1.93,.47,white,6)
   else terrace(width+1.53,depth+1.51,y+height,white,0x989fa1,1)
  })
  y+=height
 }
 at(-1,d*.5-1.22,0,()=>{
  gateGlass(student?6.9:10.8,4.19)
  B(0,1.74,4.28,student?9.5:14,4,.46,brown,6)
 })
}

function westRotunda(){
 const r=16.54,n=32,step=TAU/n,stoneGray=0xe8e6da,chrome=0xb4c2c6,dark=0x42535b
 cover(0,0,33.7,33.7)
 disc(0,0,0,17.1,.36,0xb1b7b2,stone,22)
 // A recessed glazed foyer, triangular projecting ribs, and a ring of clerestories.
 disc(0,0,.32,13.72,15.67,0x233b42,0,22)
 for(let j=0;j<n;j++){
  let a=(j+.5)*step
  at(0,0,a,()=>{
   B(0,13.93,.33,2.87,.53,4.72,0x294851,curtain,(j*7%13)/13)
   B(0,15.1,5.05,3.12,1.25,10.4,0x40687a,curtain,((j*3)%9)*.112)
   B(0,15.74,10.03,3.19,.34,.34,dark,6)
   if(j!==0&&j!==31){
    at(1.46,r-.5,.14,()=>{
     B(0,0,5.12,.32,.93,10.45,stoneGray,stone)
     B(0,.32,7.52,.28,1.27,5.51,chrome,6)
    })
   }
   if(j%2===1&&j!==31)B(-1.51,15.57,.31,.54,.72,4.65,chrome,stone)
   if(j%4===0)B(.06,r-.85,4.61,1.18,.34,.13,0xffebb9,8,.69)
   B(0,10.42,16.42,2.25,.93,1.99,0x386379,curtain,.61)
   B(-1.04,10.97,16.46,.19,.42,2,chrome,stone)
  })
 }
 for(let y of [4.94,15.64]){
  ring(0,0,y-.21,15.09,4.06,.47,dark,0,32)
  ring(0,0,y,15.06,4.31,.62,stoneGray,6,32)
 }
 disc(0,0,16.14,16.15,.24,0x879395,5,30)
 disc(0,0,18.35,11.74,.49,chrome,5,22)
 disc(0,0,18.82,10.66,.24,0x5a838e,curtain,18)
 for(let j of [-2,-1,0,1,2])B(j*3.41,0,19.08,.24,20.13-j*j*1.33,.13,chrome,6)
 at(0,13.94,0,()=>{
  at(0,.74,0,()=>gateGlass(7.94,3.85,.44,0x324d56,0xaaabad,6),.34)
  for(let s of duo)B(s*4.47,3.57,.31,.39,.53,4.29,dark,stone)
  B(0,2.51,4.39,10.04,5.53,.39,chrome,6)
  at(0,1.35,0,()=>steps(10.5,4.45,.37,4))
 })
}
