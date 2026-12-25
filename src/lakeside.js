// lakeside
function dshGym() {
  // 独墅湖校区文体中心：砖红基座、双下沉庭院前广场、跑道柱廊、三段渐变折板穿孔壳与银白枕形屋面
  const z0 = -9.5; // 银色主体中心向 -z 偏置，留出 +z 前广场与大台阶
  const py = 4.8;  // 二层架空广场标高

  // 地面排树覆盖：主基座/广场、前台阶草坪、后台阶
  cover(0, -1, 68, 94);
  cover(0, 48.8, 66, 6.4);
  cover(0, -48.3, 24, 3.0);

  // 配色表
  const brick = 0xa4442e, brickDark = 0x8a3623, brickCap = 0xb9533b;
  const pave = 0xd3d8dd, paveMid = 0xc1c7ce, paveDark = 0x8e959c;
  const grassA = 0x5c8f3f, grassB = 0x6a9d4a, trackRed = 0x7e2a25, trackEdge = 0x4b7c3e;
  const whiteTrim = 0xeef3f7, silverDrum = 0x8f9ca8, roofDark = 0x49535e;
  const glassDark = 0x29414f, glassLift = 0x3b7387, benchYel = 0xe7c429;

  // 等弧长圆角矩形轮廓采样（frac ∈ [0,1)，从 +z 中心出发按 +z -> +x -> -z -> -x 绕行）
  function rrPt(rx, rz, rc, frac) {
    const sx = rx - rc, sz = rz - rc, qa = H * rc;
    const perim = 4 * sx + 4 * sz + 4 * qa;
    let d = (((frac % 1) + 1) % 1) * perim;
    if (d < sx) return { x: d, z: z0 + rz, nx: 0, nz: 1 };
    d -= sx;
    if (d < qa) {
      const a = d / rc;
      return { x: sx + rc * sin(a), z: z0 + sz + rc * cos(a), nx: sin(a), nz: cos(a) };
    }
    d -= qa;
    if (d < 2 * sz) return { x: rx, z: z0 + sz - d, nx: 1, nz: 0 };
    d -= 2 * sz;
    if (d < qa) {
      const a = d / rc;
      return { x: sx + rc * cos(a), z: z0 - sz - rc * sin(a), nx: cos(a), nz: -sin(a) };
    }
    d -= qa;
    if (d < 2 * sx) return { x: sx - d, z: z0 - rz, nx: 0, nz: -1 };
    d -= 2 * sx;
    if (d < qa) {
      const a = d / rc;
      return { x: -sx - rc * sin(a), z: z0 - sz - rc * cos(a), nx: -sin(a), nz: -cos(a) };
    }
    d -= qa;
    if (d < 2 * sz) return { x: -rx, z: z0 - sz + d, nx: -1, nz: 0 };
    d -= 2 * sz;
    if (d < qa) {
      const a = d / rc;
      return { x: -sx - rc * cos(a), z: z0 + sz + rc * sin(a), nx: -cos(a), nz: sin(a) };
    }
    d -= qa;
    return { x: -sx + d, z: z0 + rz, nx: 0, nz: 1 };
  }

  function segBox(p0, p1, y, thick, h, col, kind = 0, v = 0, extra = 0.08, outOff = 0) {
    const mx = (p0.x + p1.x) * 0.5, mz = (p0.z + p1.z) * 0.5;
    const dx = p1.x - p0.x, dz = p1.z - p0.z;
    const len = hypot(dx, dz);
    const ang = atan2(-dz, dx);
    at(mx, mz, ang, () => B(0, outOff, y, len + extra, thick, h, col, kind, v));
  }

  // 无重叠实心圆角矩形水平层（用于枕形屋面逐层台阶与内胆）
  function rrSlab(rx, rz, rc, y, h, col, kind = 0, v = 0, slices = 4) {
    const sz = rz - rc;
    if (sz > 0.05) B(0, z0, y, rx * 2, sz * 2, h, col, kind, v);
    for (let j = 0; j < slices; j++) {
      const dz0 = (j / slices) * rc;
      const dz1 = ((j + 1) / slices) * rc;
      const sd = dz1 - dz0;
      const dzm = (dz0 + dz1) * 0.5;
      const cw = (rx - rc) + sqrt(max(0, rc * rc - dzm * dzm));
      B(0, z0 + sz + dzm, y, cw * 2, sd, h, col, kind, v);
      B(0, z0 - sz - dzm, y, cw * 2, sd, h, col, kind, v);
    }
  }

  // 紧凑可控石阶（由 zStart 标高 yTop 向 zDir 方向逐级下落至地面）
  function buildStairs(cx, zStart, zDir, w, totalD, yTop, count, col = paveMid) {
    const sd = totalD / count, sh = yTop / count;
    for (let i = 0; i < count; i++) {
      const hStep = yTop - i * sh;
      const zc = zStart + zDir * (i + 0.5) * sd;
      B(cx, zc, 0, w, sd, hStep, i % 2 ? col : tint(col, 1.04), stone);
    }
  }

  // 1. 砖红基座（场馆本体区 z-46.5..+27.2）
  // 内收首层核心体与退台阴影幕墙
  B(0, -9.65, 0, 61.6, 71.3, 4.4, 0x262d34, 0);
  for (const s of duo) {
    B(s * 31.1, -9.5, 0.2, 0.5, 69.0, 4.1, glassDark, curtain, 0.28);
  }
  B(0, -45.4, 0.2, 58.0, 0.5, 4.1, glassDark, curtain, 0.25);

  // 场馆二层大平台石材铺装
  B(0, -9.65, 4.4, 65.6, 73.7, 0.4, pave, stone);

  // 两侧及后端砖红檐口飘带与低矮女儿墙
  for (const s of duo) {
    B(s * 32.3, -9.65, 4.0, 1.1, 73.7, 0.8, brick, fired);
    B(s * 32.55, -9.65, 4.8, 0.55, 73.7, 0.65, brick, fired);
    B(s * 32.55, -9.65, 5.45, 0.65, 73.7, 0.14, brickCap, 6);
  }
  B(0, -46.25, 4.0, 64.5, 0.8, 1.45, brick, fired);
  B(0, -46.25, 5.45, 64.6, 0.9, 0.14, brickCap, 6);

  // 两侧与后立面韵律砖红竖肋柱廊
  for (const s of duo) {
    for (let i = 0; i < 20; i++) {
      const zp = -44.2 + i * 3.65;
      B(s * 32.25, zp, 0, 1.05, 0.72, 4.0, i % 2 ? brick : brickDark, fired);
    }
  }
  for (let i = 0; i < 16; i++) {
    const xp = -29.5 + i * 3.93;
    if (abs(xp) < 7.2) continue; // 留出北侧后门入口
    B(xp, -46.05, 0, 0.78, 1.1, 4.0, brick, fired);
  }

  // 两侧波浪状外挂砖红外梯与观景挑台（控制在 x ±33.6 内）
  for (const s of duo) {
    const zMid = s > 0 ? -5.0 : -11.0;
    B(s * 33.15, zMid, 2.2, 0.9, 6.2, 2.6, brick, fired);
    B(s * 33.15, zMid, 4.8, 0.9, 6.2, 0.55, brickCap, 6);
    for (let k = 0; k < 5; k++) {
      const hStep = 3.8 - k * 0.72;
      B(s * 33.15, zMid + 3.8 + k * 1.15, 0, 0.88, 1.12, hStep, brick, fired);
      B(s * 33.15, zMid - 3.8 - k * 1.15, 0, 0.88, 1.12, hStep, brickDark, fired);
    }
  }

  // 北侧后门退台入口与室外台阶（z-46.5..-49.5）
  B(0, -45.7, 0.2, 13.6, 0.5, 3.8, glassDark, curtain, 0.35);
  buildStairs(0, -46.5, -1, 13.2, 3.0, 4.4, 6, paveMid);
  for (const s of duo) {
    B(s * 7.0, -48.0, 0, 0.85, 3.0, 2.6, brick, fired);
  }

  // 2. 前广场、双砖红下沉庭院、斜坡草坪与大台阶
  B(0, 36.35, 4.4, 16.0, 18.3, 0.4, pave, stone);          // 中轴礼仪通道
  for (const s of duo) {
    B(s * 20.4, 27.85, 4.4, 24.8, 1.3, 0.4, pave, stone);  // 庭院后侧连廊
    B(s * 27.65, 33.5, 4.4, 10.3, 10.0, 0.4, pave, stone); // 庭院外侧翼台
  }
  B(-20.4, 39.35, 4.4, 24.8, 1.7, 0.4, pave, stone);       // 左庭院前缘走道
  B(20.4, 42.0, 4.4, 24.8, 7.0, 0.4, pave, stone);         // 右前广场平台

  // 前广场下部实心砖红基座与外侧柱廊
  B(0, 36.35, 0, 16.0, 18.3, 4.4, brickDark, fired);
  for (const s of duo) {
    B(s * 20.4, 27.85, 0, 24.8, 1.3, 4.4, brickDark, fired);
  }
  B(-27.0, 34.35, 0, 9.0, 11.7, 4.4, brickDark, fired);
  B(27.0, 37.0, 0, 9.0, 17.0, 4.4, brickDark, fired);
  B(15.25, 42.0, 0, 14.5, 7.0, 4.4, brickDark, fired);

  // 前广场左右外缘砖红立面竖肋与护栏
  for (const s of duo) {
    const zEnd = s > 0 ? 45.5 : 40.2;
    const len = zEnd - 27.2;
    B(s * 31.7, 27.2 + len * 0.5, 0.2, 0.45, len - 0.6, 3.8, glassDark, curtain, 0.25);
    B(s * 32.55, 27.2 + len * 0.5, 4.8, 0.55, len, 0.65, brick, fired);
    B(s * 32.55, 27.2 + len * 0.5, 5.45, 0.65, len, 0.14, brickCap, 6);
    const nPier = s > 0 ? 5 : 4;
    for (let i = 0; i < nPier; i++) {
      B(s * 32.25, 29.0 + i * 3.6, 0, 1.05, 0.72, 4.4, brick, fired);
    }
  }

  // 右前缘砖红基座柱廊立面（z45.3，对应实拍右下砖红高墙与竖向采光口）
  B(15.4, 45.0, 0.2, 13.8, 0.45, 3.8, 0x22272c, 0);
  for (let i = 0; i < 6; i++) {
    B(9.4 + i * 2.45, 45.35, 0, 0.72, 0.9, 4.4, brick, fired);
  }
  B(15.6, 45.35, 4.8, 14.4, 0.55, 0.65, brick, fired);
  B(15.6, 45.35, 5.45, 14.5, 0.65, 0.14, brickCap, 6);

  // 双砖红下沉小庭院（真实下挖至 y0.25，带高出广场的砖红女儿墙框与深阴影竖向砖肋）
  for (const s of duo) {
    const cx = s * 15.25, cz = 33.5;
    // 下沉底面石材与内侧细长绿带
    B(cx, cz, 0, 12.6, 8.2, 0.28, paveDark, stone);
    B(cx, cz + 3.4, 0.28, 12.2, 1.1, 0.35, grassA, 0);
    // 四周砖红深壁及高出广场面的围合栏板
    B(cx, 28.95, 0, 14.5, 0.9, 5.45, brick, fired);
    B(cx, 38.05, 0, 14.5, 0.9, 5.45, brick, fired);
    B(cx - 6.8, cz, 0, 0.9, 8.2, 5.45, brick, fired);
    B(cx + 6.8, cz, 0, 0.9, 8.2, 5.45, brick, fired);
    // 顶部砖红压顶盖板（可积雪）
    B(cx, 28.95, 5.45, 14.7, 1.0, 0.15, brickCap, 6);
    B(cx, 38.05, 5.45, 14.7, 1.0, 0.15, brickCap, 6);
    B(cx - 6.8, cz, 5.45, 1.0, 8.2, 0.15, brickCap, 6);
    B(cx + 6.8, cz, 5.45, 1.0, 8.2, 0.15, brickCap, 6);
    // 庭院北侧（-z）退进暗窗与标志性竖向砖红立肋
    B(cx, 29.55, 0.3, 11.8, 0.35, 3.9, glassDark, curtain, 0.45);
    for (let j = 0; j < 7; j++) {
      B(cx - 4.8 + j * 1.6, 29.9, 0.28, 0.42, 0.72, 4.1, brickDark, fired);
    }
    // 庭院靠中轴一侧退进白色门洞
    B(cx - s * 6.2, cz + 0.6, 0.28, 0.35, 2.4, 2.8, 0xd8dee4, sash, 0.35);
  }

  buildStairs(0, 45.5, 1, 16.0, 6.0, py, 8, paveMid);
  for (const s of duo) {
    B(s * 8.35, 48.5, 0, 0.7, 6.0, 2.5, paveMid, stone);
    B(s * 8.35, 46.6, 2.5, 0.7, 2.2, 2.4, pave, stone);
  }

  // 右前辅助下沉石阶（x23.2..31.4, z45.5..51.1）
  buildStairs(27.3, 45.5, 1, 8.2, 5.6, py, 8, paveMid);
  B(31.8, 48.3, 0, 0.85, 5.6, 2.4, brick, fired);

  // 左前斜坡阶梯草坪、阶梯砖红挡墙与斜向石板小径（x-32.6..-8.7, z40.2..51.4）
  const lawnSteps = 8;
  const lawnDz = 11.2 / lawnSteps;
  for (let i = 0; i < lawnSteps; i++) {
    const zc = 40.2 + (i + 0.5) * lawnDz;
    const hBase = 4.45 - i * 0.52;
    B(-20.55, zc, 0, 23.7, lawnDz, max(0.2, hBase - 0.32), brickDark, fired);
    B(-20.55, zc, max(0.2, hBase - 0.32), 23.7, lawnDz, 0.36, i % 2 ? grassA : grassB, 0);
    // 左边缘阶梯状砖红挡土墙
    B(-32.6, zc, 0, 0.72, lawnDz, hBase + 0.55, brick, fired);
    // 穿越草坪的斜向白色石材步道
    const pathX = -11.0 - i * 2.3;
    B(pathX, zc, hBase + 0.04, 2.4, lawnDz + 0.05, 0.14, pave, stone);
  }

  // 右前平台景观草坪块
  B(14.0, 41.8, 4.8, 9.6, 4.6, 0.24, grassA, 0);
  B(13.0, 42.3, 5.04, 6.2, 2.8, 0.14, grassB, 0);

  const ex = 23.2, ez = 42.6;
  B(ex, ez, 4.8, 3.6, 3.6, 4.1, glassLift, curtain, 0.65);
  B(ex, ez, 8.9, 3.9, 3.9, 0.32, 0x9aa6b2, 6);
  for (const sx of duo) {
    for (const sz of duo) {
      B(ex + sx * 1.78, ez + sz * 1.78, 4.8, 0.26, 0.26, 4.15, 0xb8c4ce, 0);
    }
  }

  // 广场亮点小品：黄色异形坐凳花池、极简路灯与草坪低矮景树
  const benches = [[-5.6, 42.6, 3.2, 1.1], [6.0, 41.2, 3.0, 1.0], [-14.2, 39.4, 3.4, 0.9]];
  for (const [bx, bz, bw, bd] of benches) {
    B(bx, bz, 4.8, bw, bd, 0.25, 0x454b52, stone);
    B(bx, bz, 5.05, bw + 0.16, bd + 0.16, 0.42, benchYel, 0);
  }
  const lamps = [[-7.2, 30.2], [7.2, 30.2], [-7.2, 38.8], [7.2, 38.8], [-7.2, 44.6], [7.2, 44.6]];
  for (const [lx, lz] of lamps) {
    B(lx, lz, 4.8, 0.18, 0.18, 3.4, 0x2c333a, 0);
    B(lx, lz, 8.2, 0.42, 0.42, 0.22, 0xf6ebd0, 0);
  }
  const shrubs = [[-16.0, 42.2, 3.9], [-24.5, 44.5, 2.9], [-18.5, 47.2, 1.8], [-27.5, 48.0, 1.4]];
  for (const [tx, tz, ty] of shrubs) {
    B(tx, tz, ty, 0.35, 0.35, 1.1, 0x5c4636, 0);
    B(tx, tz, ty + 0.9, 1.7, 1.7, 1.5, 0x457536, 0);
  }

  // 3. 二层架空跑道、白柱廊、阴影玻璃门厅与内胆
  const nRing = 32;
  for (let i = 0; i < nRing; i++) {
    const p0 = rrPt(28.5, 35.5, 12.8, i / nRing);
    const p1 = rrPt(28.5, 35.5, 12.8, (i + 1) / nRing);
    segBox(p0, p1, 4.8, 2.5, 0.16, trackRed, 0, 0, 0.18, 0);
    const g0 = rrPt(30.1, 37.1, 14.0, i / nRing);
    const g1 = rrPt(30.1, 37.1, 14.0, (i + 1) / nRing);
    segBox(g0, g1, 4.8, 0.72, 0.14, trackEdge, 0, 0, 0.16, 0);
  }

  // 托举悬挑折板壳的白色细长外圈柱廊
  const nCol = 28;
  for (let i = 0; i < nCol; i++) {
    const p = rrPt(28.6, 35.6, 12.9, i / nCol);
    B(p.x, p.z, 4.96, 0.84, 0.84, 4.35, 0xe8edf2, stone);
  }

  // 悬挑折板底部灰白吊顶封檐（避免仰视镂空）
  for (let i = 0; i < nRing; i++) {
    const p0 = rrPt(26.6, 33.6, 11.4, i / nRing);
    const p1 = rrPt(26.6, 33.6, 11.4, (i + 1) / nRing);
    segBox(p0, p1, 9.12, 3.8, 0.34, 0xb6bfc7, 0, 0, 0.25, 0);
  }

  // 深阴影下的通透首层/二层玻璃门厅（内退于白柱之后）
  for (let i = 0; i < nRing; i++) {
    const p0 = rrPt(24.8, 31.8, 10.4, i / nRing);
    const p1 = rrPt(24.8, 31.8, 10.4, (i + 1) / nRing);
    segBox(p0, p1, 4.8, 0.65, 5.2, glassDark, curtain, 0.58, 0.14, 0);
  }

  // +z 主入口中轴门厅雨棚、通透大门与醒目红底迎宾楣饰
  B(0, z0 + 32.3, 4.8, 13.8, 1.4, 4.4, glassDark, curtain, 0.72);
  for (let i = -3; i <= 3; i++) {
    B(i * 2.2, z0 + 33.05, 4.8, 0.22, 0.26, 4.4, 0xcbd3dc, 0);
  }
  B(0, z0 + 33.6, 8.7, 14.8, 2.2, 0.42, 0x9aa4ae, 6);
  B(0, z0 + 33.25, 5.0, 8.4, 0.28, 2.4, 0xb3262e, 0);

  // 穿孔折板背衬的场馆内核心筒与微亮幕墙（保证穿孔后的立体深邃感与夜景透光）
  rrSlab(24.2, 31.2, 10.0, 4.8, 17.2, 0x242d36, 0, 0, 3);
  for (let i = 0; i < nRing; i++) {
    const p0 = rrPt(26.2, 33.2, 11.2, i / nRing);
    const p1 = rrPt(26.2, 33.2, 11.2, (i + 1) / nRing);
    segBox(p0, p1, 9.5, 0.55, 12.2, 0x2c3945, curtain, 0.32, 0.16, 0);
  }

  // 4. 标志性三段渐变交错穿孔折板钢壳（44 组 V 形折板）
  const nPleat = 44; // 4 的倍数，保证四面轴对称
  const nVert = nPleat * 2;
  const pts = [];
  for (let k = 0; k < nVert; k++) {
    const isRidge = k % 2 === 1;
    // 奇数点外凸为折板脊，偶数点内凹为折板谷，形成鲜明立体凹凸秩序
    pts.push(
      isRidge
        ? rrPt(30.2, 37.2, 14.0, k / nVert)
        : rrPt(28.3, 35.3, 12.6, k / nVert)
    );
  }

  const pal0 = [0x29323b, 0x36404a, 0x444f5a, 0x55616d]; // 底层深炭灰高穿孔
  const pal1 = [0x6b7682, 0x828d98, 0x98a3ae, 0xb1bac3]; // 中层冷灰过渡
  const pal2 = [0xc9d2db, 0xdbe2e9, 0xe9eef3, 0xf3f6fa]; // 顶层珠光银白

  for (let k = 0; k < nVert; k++) {
    const p0 = pts[k];
    const p1 = pts[(k + 1) % nVert];
    // 确定性交织色序（无随机，相邻折面产生真实明暗像素交错）
    const c0 = pal0[(k * 7 + floor(k / 3) * 3) % 4];
    const c1 = pal1[(k * 5 + floor(k / 2) * 3 + 1) % 4];
    const c2 = pal2[(k * 11 + floor(k / 4) * 3 + 2) % 4];

    // 三段垂直无重叠穿孔折板（screenWall 呈现精细穿孔网板质感）
    segBox(p0, p1, 9.35, 0.34, 4.10, c0, 21, 0 + k%2, 0.10, 0);
    segBox(p0, p1, 13.68, 0.34, 4.27, c1, 21, 2 + k%2, 0.10, 0);
    segBox(p0, p1, 18.18, 0.34, 4.37, c2, 21, 4 + k%2, 0.10, 0);

    // 三道横向白色金属收边与分格横框（略微出挑防闪烁）
    segBox(p0, p1, 9.12, 0.44, 0.23, whiteTrim, 0, 0, 0.14, 0);
    segBox(p0, p1, 13.45, 0.35, 0.23, 0x9faeb5, 0, 0, 0.12, 0);
    segBox(p0, p1, 17.95, 0.35, 0.23, 0x9faeb5, 0, 0, 0.12, 0);
  }

  for (let i = 0; i < nPleat; i++) {
    const p = pts[i * 2 + 1];
    const ang = atan2(p.nx, p.nz);
    at(p.x, p.z, ang, () => {
      // 折脊阳角亮白竖框
      B(0, 0.08, 9.12, 0.28, 0.28, 13.48, whiteTrim, 0);
      // 顶部折纸挑檐盖帽（可积雪）
      B(0, -0.55, 22.55, 2.55, 1.85, 0.46, 0xedf2f6, 6);
      // 跨接折板顶与内屋面鼓墙的径向白钢格栅梁
      B(0, -2.95, 22.45, 0.38, 4.3, 0.52, 0xe4ebf1, 6);
    });
  }

  // 屋顶环形深色设备檐沟底板与环向格栅连系环
  for (let i = 0; i < nRing; i++) {
    const p0 = rrPt(26.6, 33.6, 11.4, i / nRing);
    const p1 = rrPt(26.6, 33.6, 11.4, (i + 1) / nRing);
    segBox(p0, p1, 21.75, 4.4, 0.35, roofDark, 5, 0, 0.25, 0);
    const l0 = rrPt(27.2, 34.2, 11.8, i / nRing);
    const l1 = rrPt(27.2, 34.2, 11.8, (i + 1) / nRing);
    segBox(l0, l1, 22.62, 0.38, 0.26, whiteTrim, 6, 0, 0.20, 0);
  }

  for (const s of duo) {
    for (let j = 0; j < 6; j++) {
      const zSky = z0 - 15.0 + j * 6.0;
      B(s * 26.6, zSky, 22.1, 1.5, 3.2, 0.85, 0x9aa6b2, 6);
    }
  }

  // 5. 内收灰银鼓墙与巨型银白枕形屋面（顶高约 29.9）
  // 环绕枕形屋面底部的光滑圆角鼓墙与银亮压顶环
  for (let i = 0; i < nRing; i++) {
    const p0 = rrPt(24.7, 31.7, 10.5, i / nRing);
    const p1 = rrPt(24.7, 31.7, 10.5, (i + 1) / nRing);
    segBox(p0, p1, 21.8, 0.8, 2.55, silverDrum, 0, 0, 0.22, 0);
    segBox(p0, p1, 24.35, 1.05, 0.26, 0xcfd7df, 6, 0, 0.24, 0);
  }

  // 8 层渐变圆角矩形枕形穹壳（边坡起势柔顺、顶部舒展鼓起，kind5 可积雪）
  const domeTiers = [
    { rx: 24.5, rz: 31.5, rc: 10.4, y0: 24.25, y1: 25.35, col: 0xbcc6d0 },
    { rx: 23.3, rz: 30.3, rc: 9.8,  y0: 25.35, y1: 26.35, col: 0xc5ced8 },
    { rx: 21.6, rz: 28.6, rc: 9.0,  y0: 26.35, y1: 27.25, col: 0xccd5de },
    { rx: 19.2, rz: 26.2, rc: 7.8,  y0: 27.25, y1: 28.05, col: 0xd3dbe3 },
    { rx: 16.2, rz: 23.2, rc: 6.3,  y0: 28.05, y1: 28.70, col: 0xd9e1e9 },
    { rx: 12.6, rz: 19.6, rc: 4.7,  y0: 28.70, y1: 29.20, col: 0xdfe6ee },
    { rx: 8.6,  rz: 15.6, rc: 3.0,  y0: 29.20, y1: 29.55, col: 0xe4ebf2 },
    { rx: 4.4,  rz: 11.4, rc: 1.4,  y0: 29.55, y1: 29.76, col: 0xe9eff6 }
  ];

  for (const t of domeTiers) {
    t.y0 = 24.25 + (t.y0 - 24.25) * .48;
    t.y1 = 24.25 + (t.y1 - 24.25) * .48;
    rrSlab(t.rx, t.rz, t.rc, t.y0, t.y1 - t.y0, t.col, 5, 0, 6);
  }

  // 计算任意 z 处指定穹壳层的半宽，用于严丝合缝铺设横向立边金属肋
  function tierHalfW(t, dzAbs) {
    if (dzAbs >= t.rz) return 0;
    const sz = t.rz - t.rc;
    if (dzAbs <= sz) return t.rx;
    const u = dzAbs - sz;
    return (t.rx - t.rc) + sqrt(max(0, t.rc * t.rc - u * u));
  }

  // 19 道横向立边金属屋面条带（贴合实拍横向银白金属折缝质感）
  for (let r = -9; r <= 9; r++) {
    const zr = z0 + r * 3.0;
    const dzAbs = abs(r * 3.0);
    const ribCol = r % 2 === 0 ? 0xf0f5fa : 0xc6d0da;
    // 找到覆盖当前 z 的最高屋面层并铺设顶肋
    let topIdx = -1;
    for (let k = domeTiers.length - 1; k >= 0; k--) {
      if (tierHalfW(domeTiers[k], dzAbs) > 0.8) {
        topIdx = k;
        break;
      }
    }
    if (topIdx < 0) continue;
    const hwTop = tierHalfW(domeTiers[topIdx], dzAbs);
    B(0, zr, domeTiers[topIdx].y1, max(1.0, hwTop * 2 - 0.5), 0.18, 0.06, ribCol, 5);

    // 在下方关键曲肩层外露台阶面续接左右两侧金属肋
    for (const k of [4, 2, 0]) {
      if (k >= topIdx) continue;
      const hwHere = tierHalfW(domeTiers[k], dzAbs);
      const hwAbove = tierHalfW(domeTiers[k + 1], dzAbs);
      const span = hwHere - hwAbove - 0.35;
      if (span > 0.6) {
        const cx = hwAbove + 0.15 + span * 0.5;
        for (const s of duo) {
          B(s * cx, zr, domeTiers[k].y1, span, 0.18, 0.059, ribCol, 5);
        }
      }
    }
  }
}
// 独墅湖校区 · 恩玲艺术中心（主大圆厅 + 副圆厅 + 白色斜廊）
function artHall(){
 const wShell=0xf4f2eb,wCap=0xfaf8f2,wWarm=0xe7e4da
 const rLight=0xd7dbe0,rDark=0x4b5057
 const cCore=0x40454b,cDark=0x34393f,cMid=0x525860,cCol=0x2d3238
 const cGlass=0x2c4252,cSash=0x3c5464,cSky=0x4c6f84
 const cStep=0x44494f,cStep2=0x3a3f45,cVent=0x5b6168,cDuct=0xc9cdd2

 // 确定性夜景窗格亮度（无随机）
 const detV=(i,s)=>((i*17+s*31)%19)/18
 // 正多边形分段弦长
 const chord=(r,n,pad=.05)=>2*r*Math.tan(PI/n)+pad
 // 微量奇偶错位，消除相邻分段顶底面共面闪烁
 const jit=(i,a=.018)=>(i&1)?a:0

 // 地面树影排除（出入口与广场留空保通行）
 cover(0,0,51,51,0,1.08)
 cover(0,0,51,51,PI/4,0)
 cover(24.3,11.2,8.2,8.2,0,.78)
 cover(-42,-8,29,29,0,1.02)
 cover(-42,-8,29,29,PI/4,0)
 cover(-26.9,4.9,14.5,5.2,atan2(1-8.8,-20.8-(-33)),.52)
 cover(0,-27.2,21,3.8,0,.32)

 // 一、主大圆厅（当地坐标 0,0，半径 26.8，最高 34）
 // 角度约定：t0 正南(+Z 朝文景路)，tPI/2 正东(+X)，tPI 正北(-Z 主入口)，t-PI/2 正西(-X 朝副厅)
 const nM=48
 const topBot=t=>12.7-2.15*cos(t)+.15*sin(t)-1.55*sin(2*t)+.35*cos(2*t)
 const topH=t=>3.75-.45*cos(t)-.25*sin(2*t)
 const botBot=t=>3.95-1.55*cos(t)-.55*sin(t)-1.15*sin(2*t)-.75*cos(2*t)
 const botH=t=>2.75+.35*sin(t-.5)
 const midH=t=>1.35+.35*sin(t+1.1)
 const midFrac=t=>.62-.17*sin(t-.3)-.10*cos(t)

 // 偏心高筒核心极径（圆心 0,+2.6，半径 15.6）
 const coreZ=2.6,coreR=15.6
 const coreRad=t=>{
  let s=coreZ*sin(t)
  return coreZ*cos(t)+sqrt(max(1,coreR*coreR-s*s))
 }

 // 1. 主厅三道起伏白丝带、挑檐底板、退进玻璃幕墙与环形屋面露台
 for(let i=0;i<nM;i++){
  let t=(i+.5)/nM*TAU,sn=sin(t),cs=cos(t),jj=jit(i,.02)
  let tb=topBot(t),th=topH(t),tt=tb+th
  let bb=botBot(t),bh=botH(t),bt=bb+bh
  let mh=midH(t),free=max(.8,tb-bt-mh)
  let mb=bt+free*midFrac(t)
  let isNorth=cs<-.35,isSouth=cs>.35,isWest=sn<-.4

  // 上白带（最宽近一整层，顶部带微出挑檐口压顶与深色底板）
  let rT=25.98+jit(i,.01)
  B(sn*rT,cs*rT,tb+jj,chord(rT+.75,nM,.06),1.50,th,wShell,cornice,0,t)
  B(sn*(rT+.03),cs*(rT+.03),tt-.26+jj,chord(rT+.80,nM,.06),1.54,.28,wCap,cornice,0,t)
  B(sn*24.75,cs*24.75,tb-.24+jj,chord(25.85,nM,.05),2.65,.28,cCol,stone,0,t)

  // 中白带（略内退形成层次阴影，上下间距随立面角度明显变化）
  let rMd=25.52+jit(i,.01)
  B(sn*rMd,cs*rMd,mb+jj,chord(rMd+.58,nM,.05),1.14,mh,wWarm,cornice,0,t)

  // 下白带（北面形成主入口雨篷，西面衔接斜廊，南面贴地低掠）
  let rB=26.00+jit(i,.01)
  B(sn*rB,cs*rB,bb+jj,chord(rB+.74,nM,.06),1.48,bh,wShell,cornice,0,t)
  B(sn*24.75,cs*24.75,bb-.24+jj,chord(25.85,nM,.05),2.62,.28,cCol,stone,0,t)

  // 退进黑灰玻璃幕墙（北立面整面通透大幕墙，南西侧嵌暗灰实墙与幕墙交错）
  let rG=isNorth?23.85:23.45
  let gTop=tb+.55
  let solidBay=!isNorth&&!isSouth&&(i%5===0)
  let gv=isNorth?(.38+.48*detV(i,3)):(.16+.46*detV(i,7))
  B(sn*rG,cs*rG,.2,chord(rG+.45,nM,.04),.82,gTop-.2,solidBay?cDark:cGlass,solidBay?stone:curtain,solidBay?0:gv,t)

  // 中上白带之间高窗条（铝框窗棂，突出细长暗槽内的窗格反射）
  let clH=max(.6,tb-mb-mh+.45),rCl=24.25
  B(sn*rCl,cs*rCl,mb+mh-.2,chord(rCl+.32,nM,.03),.52,clH,cSash,sash,.22+.55*detV(i,11),t)

  // 环形浅灰屋面露台（顺上白带高度起伏，内收严密接入高筒或北阶退台）
  let rIn=max(coreRad(t)-.9,cs<.08?18.8:15.2)
  let rOut=25.75,dRf=max(2.2,rOut-rIn),rMid=(rIn+rOut)*.5
  B(sn*rMid,cs*rMid,tt-.92+jj,chord(rOut,nM,.08),dRf,.44,rLight,roof,0,t)

  // 北东立面玻璃幕墙中下段细白挑片（对应实拍北面左侧错层短白带）
  if(t>2.22&&t<3.28){
   let rF=25.42
   B(sn*rF,cs*rF,9.35+jj,chord(rF+.5,nM,.05),1.05,.96,wShell,cornice,0,t)
  }
  // 主入口正北外挑雨篷唇边
  if(abs(t-PI)<.42){
   let rCp=26.82
   B(sn*rCp,cs*rCp,bb+.35+jj,chord(rCp+.6,nM,.06),1.32,1.15,wCap,cornice,0,t)
  }
  // 北西底层实心白弧墙（对应实拍北面右下弧形白墙段）
  if(t>3.62&&t<4.26){
   B(sn*25.82,cs*25.82,.1,chord(26.35,nM,.05),1.18,max(1,bb-.32),wShell,cornice,0,t)
  }
  // 南西底层深灰弧形挡墙基座（对应实拍南面左侧斜廊下方暗灰墙体）
  if(t>5.18&&t<5.98){
   B(sn*25.62,cs*25.62,0,chord(26.15,nM,.05),1.12,max(1.5,bb-.26),cCore,stone,0,t)
  }
  // 西侧底层暗墙过渡
  if(isWest&&t>4.32&&t<4.82){
   B(sn*24.12,cs*24.12,0,chord(24.35,nM,.04),.44,max(1,bb-.28),cDark,stone,0,t)
  }
 }

 // 2. 外露深灰结构柱廊与北面幕墙竖向肋柱
 for(let i=0;i<32;i++){
  let t=(i+.5)/32*TAU,sn=sin(t),cs=cos(t),rP=24.72
  let hP=topBot(t)+.15
  B(sn*rP,cs*rP,0,.78,.78,hP,cCol,stone,0,t)
 }
 // 北面主玻璃幕墙加密细竖框肋
 for(let i=0;i<16;i++){
  let t=PI-.95+i*(1.9/15),sn=sin(t),cs=cos(t),rM=24.22
  B(sn*rM,cs*rM,.2,.26,.46,topBot(t)-.1,cCol,stone,0,t)
 }
 // 底层室内外圈台基与内部封闭顶板（防止俯视缝隙透底）
 for(let i=0;i<24;i++){
  let t=(i+.5)/24*TAU
  B(sin(t)*23.1,cos(t)*23.1,0,chord(24.2,24,.06),2.3,.46,cStep2,stone,0,t)
 }
 disc(0,0,11.1,22.8,.55,rDark,roof,16)

 // 3. 主厅黑色高筒核心（舞台塔，圆心 0,+2.6，半径 16.4，高至 33.8）
 const nC=40
 for(let i=0;i<nC;i++){
  let t=(i+.5)/nC*TAU,sn=sin(t),cs=cos(t),jj=jit(i,.02)
  let rW=15.65
  // 哑光炭黑圆筒主墙
  B(sn*rW,coreZ+cs*rW,11+jj,chord(rW+.82,nC,.06),1.62,21.45,cCore,stone,0,t)
  // 竖向微凸肋柱（间隔布置，增强近景阴影与垂直体量感）
  if(i%2===0){
   let rRb=16.52
   B(sn*rRb,coreZ+cs*rRb,11.6+jj,.82,.48,20.95,cDark,stone,0,t)
  }
  // 顶部女墙压顶
  let rCp=15.72
  B(sn*rCp,coreZ+cs*rCp,32.38+jj,chord(rCp+.62,nC,.06),1.12,.48,cMid,cornice,0,t)
 }
 // 高筒顶部女墙凸块（对应实拍南面仰视高筒顶缘的节奏凸起）
 for(let i=0;i<12;i++){
  let t=(i+.5)/12*TAU
  B(sin(t)*15.85,coreZ+cos(t)*15.85,32.65,1.55,1.05,1.05,cDark,stone,0,t)
 }
 // 高筒内凹平屋面及屋顶设备群
 disc(0,coreZ,30.85,15.3,.52,rDark,roof,16)
 at(0,coreZ,0,()=>{
  // 屋顶两列机电百叶房与浅灰风管箱体
  B(-5.2,-2.2,31.35,5.8,3.6,2.15,cMid,stone)
  B(-5.2,-.36,31.65,4.8,.16,1.45,cVent,screenWall)
  B(-5.2,-2.2,33.48,6.1,3.9,.28,rLight,roof)
  B(5.1,-1.8,31.35,5.4,3.4,2.05,cMid,stone)
  B(5.1,-.06,31.65,4.4,.16,1.35,cVent,screenWall)
  B(5.1,-1.8,33.38,5.7,3.7,.28,rLight,roof)
  // 中部条形设备通道与采光排烟罩
  B(0,3.8,31.35,12.2,2.4,1.35,cDark,stone)
  B(0,3.8,32.68,11.6,2.0,.26,cDuct,roof)
  for(let s of [-4.2,0,4.2]){
   B(s,7.6,31.35,2.4,2.1,1.55,cDuct,cornice)
   B(s,7.6,32.88,2.1,1.8,.22,cMid,roof)
  }
  for(let s of duo){
   B(s*9.2,1.6,31.35,2.2,6.4,1.2,cMid,stone)
   B(s*9.2,1.6,32.52,2.0,6.0,.24,rLight,roof)
  }
  B(0,-7.4,31.35,9.6,2.6,1.65,cDark,stone)
  B(0,-7.4,32.98,9.0,2.2,.24,cDuct,roof)
 })

 // 4. 主厅北侧阶梯退台暗灰高窗鼓（衔接高筒与北白带，对应实拍北面顶部）
 const nN=18
 for(let i=0;i<nN;i++){
  let t=PI-1.32+i*(2.64/(nN-1)),sn=sin(t),cs=cos(t),jj=jit(i,.02)
  let rNd=19.65
  // 退台外墙
  B(sn*rNd,cs*rNd,12.2+jj,chord(rNd+.65,44,.08),1.35,11.2,cCore,stone,0,t)
  // 退台暗灰屋面（衔接至偏心高筒）
  let rIn=coreRad(t)-.8,dN=max(2.2,rNd-rIn),rMid=(rIn+rNd)*.5
  B(sn*rMid,cs*rMid,22.85+jj,chord(rNd,44,.09),dN,.48,rDark,roof,0,t)
  // 退台顶部压顶
  B(sn*rNd,cs*rNd,23.35+jj,chord(rNd+.5,44,.07),.85,.62,cMid,cornice,0,t)
  // 北面高窗带（露于上白带之上，呈现规则竖窗格）
  if(i>=2&&i<=15&&i!==8&&i!==9){
   let rW=20.38,wy=max(18.8,topBot(t)+topH(t)-.65),wh=max(1.8,22.85-wy)
   B(sn*rW,cs*rW,wy,chord(rW,44,.02),.34,wh,cSash,sash,.28+.48*detV(i,5),t)
   B(sn*20.56,cs*20.56,wy-.15,.28,.34,wh+.35,cDark,stone,0,t)
  }
 }
 // 北面高筒顶部中央两道浅灰竖向风道（对应实拍北立面顶部轮廓）
 for(let s of duo){
  B(s*3.4,-13.4,23.2,1.65,1.8,9.8,cDuct,cornice)
  B(s*3.4,-13.4,32.98,1.85,2,.32,cMid,roof)
 }
 // 高筒东西两侧阶梯服务翼与西北浅灰楼梯竖条
 for(let s of duo){
  B(s*15.9,coreZ+.5,12.5,3.4,10.6,14.2,cDark,stone)
  B(s*15.9,coreZ+.5,26.68,3.6,10.8,.38,rDark,roof)
  B(s*17.2,coreZ+1.2,12.5,1.8,6.6,9.4,cCore,stone)
  B(s*17.2,coreZ+1.2,21.88,2.0,6.8,.32,rDark,roof)
 }
 // 西北高筒侧缘细浅灰竖井（对应实拍西北仰视高筒左侧亮边）
 B(-14.6,-6.2,16.5,1.45,2.2,15.6,cDuct,cornice)
 B(-14.6,-6.2,32.08,1.6,2.35,.32,cMid,roof)

 // 5. 北面大弧形深石入口台阶、大门门框与北东坡道
 const nSt=14
 for(let k=0;k<4;k++){
  let rS=25.95+k*.74,hS=1.42-k*.34
  let col=k%2?cStep2:cStep
  for(let i=0;i<nSt;i++){
   let t=PI-.56+i*(1.12/(nSt-1)),sn=sin(t),cs=cos(t)
   B(sn*rS,cs*rS,0,chord(rS+.38,54,.08),.78,hS,col,stone,0,t)
  }
 }
 // 北主入口门厅框与暖光玻璃大门
 at(0,-24.2,PI,()=>{
  B(0,0,.4,8.6,.55,4.1,cGlass,curtain,.88)
  for(let x of [-4.3,-1.6,1.6,4.3])B(x,.28,.4,.42,.52,4.2,cCol,stone)
  B(0,.28,4.15,9.2,.68,.42,cCol,stone)
  for(let s of duo){
   B(s*6.8,1.9,0,1.4,3.4,1.55,cStep,stone)
   B(s*6.8,1.9,1.52,1.55,3.55,.22,wWarm,cornice)
  }
 })
 // 北东外缘低矮白色弧形坡道栏板（对应实拍北面左侧低坡道）
 for(let i=0;i<10;i++){
  let u=i/9,t=1.96+u*.58,sn=sin(t),cs=cos(t),rRp=27.45
  let hRp=.55+u*2.85
  B(sn*rRp,cs*rRp,0,chord(rRp+.3,54,.06),.68,hRp,wShell,cornice,0,t)
  B(sn*(rRp-.75),cs*(rRp-.75),0,chord(rRp-.4,54,.05),.95,max(.3,hRp-.65),cStep2,stone,0,t)
 }

 // 6. 东南侧白色小圆柱附体（对应实拍南面与俯视图主厅右侧小白圆筒）
 const ax=24.3,az=11.2
 for(let i=0;i<18;i++){
  let t=(i+.5)/18*TAU,sn=sin(t),cs=cos(t),jj=jit(i,.015)
  B(ax+sn*3.65,az+cs*3.65,.55+jj,chord(4.05,18,.04),.8,5.65,wShell,cornice,0,t)
 }
 for(let i=0;i<14;i++){
  let t=(i+.5)/14*TAU
  B(ax+sin(t)*3.7,az+cos(t)*3.7,0,chord(4.0,14,.04),.62,.6,cDark,stone,0,t)
 }
 disc(ax,az,5.72,3.55,.36,rLight,roof,10)
 B(21.4,9.8,.5,3.6,3.8,5.1,wWarm,cornice,0,-.45)
 B(21.4,9.8,5.55,3.6,3.8,.32,rLight,roof,0,-.45)

 // 二、副圆厅（当地坐标 -42,-8，半径 15，最高 16）
 const sx=-42,sz=-8,nS=36
 // 副厅下白带：南偏西贴地低掠，东偏南抬升接斜廊，北侧挑空成廊檐
 const sBot=t=>3.55-1.85*cos(t+.65)-.35*cos(2*t+.9)
 const sBotH=t=>2.45+.22*sin(t)
 // 副厅上白带：西、北、东北高扬厚重，南偏东收退露出暗灰圆鼓
 const sTopBot=t=>9.05-1.15*cos(t-.25)-.45*sin(t)
 const sTopH=t=>3.15-.38*cos(t)

 for(let i=0;i<nS;i++){
  let t=(i+.5)/nS*TAU,sn=sin(t),cs=cos(t),jj=jit(i,.018)
  let sb=sBot(t),sh=sBotH(t),st=sb+sh
  let tb=sTopBot(t),th=sTopH(t),tt=tb+th
  // 南偏东开口弧段（暗灰主体从上白带间破出，还原实拍南立面副厅特征）
  let southDrum=(t<.88||t>TAU-.42)

  // 副厅下白带与深色挑檐底板
  let rSB=14.32+jit(i,.01)
  B(sx+sn*rSB,sz+cs*rSB,sb+jj,chord(rSB+.65,nS,.05),1.28,sh,wShell,cornice,0,t)
  B(sx+sn*13.45,sz+cs*13.45,sb-.22+jj,chord(14.3,nS,.04),1.95,.24,cCol,stone,0,t)

  // 副厅上白带（西/北/东北厚实外挑，南偏东内退形成上沿女儿墙，让暗灰圆鼓前凸）
  if(!southDrum){
   let rST=14.26+jit(i,.01)
   B(sx+sn*rST,sz+cs*rST,tb+jj,chord(rST+.64,nS,.05),1.28,th,wShell,cornice,0,t)
   B(sx+sn*(rST+.03),sz+cs*(rST+.03),tt-.24+jj,chord(rST+.69,nS,.05),1.36,.26,wCap,cornice,0,t)
  }else{
   // 前凸暗灰圆鼓立面与上方退进白压边
   let rDr=13.75
   B(sx+sn*rDr,sz+cs*rDr,max(st-.2,5.6)+jj,chord(rDr+.55,nS,.05),1.15,5.65,cCore,stone,0,t)
   B(sx+sn*12.75,sz+cs*12.75,11.25+jj,chord(13.2,nS,.05),.92,1.15,wShell,cornice,0,t)
   if(i%2===0){
    B(sx+sn*14.22,sz+cs*14.22,6.4,chord(14.2,nS,-.72),.32,2.85,cSash,sash,.24+.5*detV(i,9),t)
   }
  }

  // 副厅退进蓝灰玻璃幕墙
  let rSG=12.62
  let sgH=southDrum?max(5.8,st+.2):tb+.45
  let sgV=.26+.54*detV(i,13)
  B(sx+sn*rSG,sz+cs*rSG,.18,chord(rSG+.42,nS,.04),.74,sgH-.18,cGlass,curtain,sgV,t)

  // 东北与西北半室外回廊金属细栏杆（对应实拍西北视角副厅二层护栏）
  if(t>1.45&&t<4.55){
   let rRl=14.25
   B(sx+sn*rRl,sz+cs*rRl,st+.82,chord(rRl,nS,.03),.16,.18,cMid,stone,0,t)
  }
 }

 // 副厅外露深灰结构柱列
 for(let i=0;i<18;i++){
  let t=(i+.5)/18*TAU
  B(sx+sin(t)*13.52,sz+cos(t)*13.52,0,.62,.62,sTopBot(t)+.15,cCol,stone,0,t)
 }

 // 副厅平屋面、东南设备区与中央圆形玻璃采光穹顶（最高 15.85 < 16）
 disc(sx,sz,10.95,13.85,.48,rLight,roof,16)
 at(sx,sz,0,()=>{
  // 东南侧暗灰屋面设备区与小百叶机组
  B(3.2,4.6,11.42,8.4,5.4,.35,rDark,roof,0,.35)
  for(let k of [-2.4,0,2.4]){
   B(3.2+k*.85,4.6-k*.3,11.75,1.45,1.55,.95,cDuct,cornice,0,.35)
   B(3.2+k*.85,4.6-k*.3,12.68,1.3,1.4,.18,cVent,screenWall,0,.35)
  }
  // 西北侧屋面浅灰圆弧饰缘与小型排风口
  B(-5.6,-4.2,11.42,4.4,2.8,.85,cMid,stone,0,-.5)
  B(-5.6,-4.2,12.25,4.6,3.0,.22,rLight,roof,0,-.5)
 })

 // 中央圆形采光天井鼓与阶梯玻璃穹顶
 const dx=-41.2,dz=-8.3
 for(let i=0;i<24;i++){
  let t=(i+.5)/24*TAU,sn=sin(t),cs=cos(t),jj=jit(i,.015)
  B(dx+sn*5.35,dz+cs*5.35,11.35+jj,chord(5.75,24,.04),.76,2.45,cCore,stone,0,t)
  B(dx+sn*5.52,dz+cs*5.52,13.78+jj,chord(5.95,24,.04),.92,.38,cMid,cornice,0,t)
 }
 // 四层阶梯球冠采光玻璃（含夜间微亮）与贴合穹顶的阶梯暗框骨架
 const domeDisc=(cx,cz,y,r,h,n,v)=>{
  for(let j=0;j<n;j++){
   let zz=(2*j+1)/n-1
   B(cx,cz+zz*r,y,sqrt(1-zz*zz)*r*2,2*r/n+.004,h,cSky,pane,v)
  }
 }
 domeDisc(dx,dz,13.95,5.15,.52,12,.48)
 domeDisc(dx,dz,14.47,4.25,.46,10,.54)
 domeDisc(dx,dz,14.93,3.05,.42,8,.60)
 domeDisc(dx,dz,15.35,1.72,.36,6,.66)
 for(let k=0;k<4;k++){
  let ka=k*PI/4
  B(dx,dz,14.36,9.7,.22,.22,cDark,stone,0,ka)
  B(dx,dz,14.84,7.6,.22,.20,cDark,stone,0,ka)
  B(dx,dz,15.26,5.2,.20,.18,cDark,stone,0,ka)
 }
 B(dx,dz,15.68,1.55,1.55,.18,cDark,stone)

 // 副厅东北入口弧形低台阶（对应实拍西北视角右侧入口）
 for(let k=0;k<2;k++){
  let rEs=14.65+k*.68,hEs=.78-k*.36
  for(let i=0;i<6;i++){
   let t=1.95+i*(.68/5)
   B(sx+sin(t)*rEs,sz+cos(t)*rEs,0,chord(rEs+.32,36,.06),.72,hEs,k?cStep2:cStep,stone,0,t)
  }
 }

 // 三、连接双厅的窄白色斜廊（高空连廊 + 底部通行挑空）
 const bx1=-33.0,bz1=1.0,bx2=-20.8,bz2=8.8
 const bdx=bx2-bx1,bdz=bz2-bz1,bLen=hypot(bdx,bdz),bAng=atan2(-bdz,bdx)
 const nBr=8,segL=bLen/nBr+.12
 at((bx1+bx2)*.5,(bz1+bz2)*.5,bAng,()=>{
  for(let i=0;i<nBr;i++){
   let u=(i+.5)/nBr,lx=(u-.5)*bLen
   // 由副厅端(y≈6.05)缓缓坡向主厅下白带(y≈5.1)
   let by=6.05-u*.95+jit(i,.015)
   // 深色结构底梁
   B(lx,0,by-.52,segL,3.5,.54,cCol,stone)
   // 南北双侧白色斜廊实体栏板
   B(lx,1.72,by,segL,.46,2.52,wShell,cornice)
   B(lx,-1.72,by,segL,.46,2.38,wShell,cornice)
   // 中间退进玻璃通廊窗带（略高于白栏板露顶窗缝）
   B(lx,0,by+.42,segL-.06,2.92,2.62,cGlass,curtain,.52+.3*detV(i,17))
   // 斜廊浅灰平屋面
   B(lx,0,by+2.98,segL,3.96,.36,rLight,roof)
  }
  // 靠近两端布置两道深灰支撑柱墩，中间留出通透庭院通行口
  for(let [lx,by] of [[-bLen*.32,5.8],[bLen*.22,5.3]]){
   B(lx,1.15,0,.78,.78,by-.45,cCol,stone)
   B(lx,-1.15,0,.78,.78,by-.45,cCol,stone)
   B(lx,0,0,1.25,2.95,.36,cStep2,stone)
  }
  // 主厅端廊下暗灰门廊实墙过渡（对应实拍南面斜廊下阴影体块）
  B(bLen*.18,0,0,2.8,3.2,4.85,cDark,stone)
  B(bLen*.18,1.62,.3,1.8,.22,3.6,cGlass,curtain,.45)
 })

 // 南侧双厅之间庭院低矮石材圆环景池边（仅 0.16 高，不阻挡行走）
 for(let i=0;i<14;i++){
  let t=(i+.5)/14*TAU
  B(-24.5+sin(t)*4.0,14.5+cos(t)*4.0,0,chord(4.2,14,.04),.42,.16,cStep,stone,0,t)
 }
}

// The first teaching district has four different facade systems. Narrow
// stair screens and the services above the laboratories show up from the axis.
function labBar(w,d,f,type,j=0){
 const med=type==='med',pub=type==='public',lab=type==='bio',material=type==='material'
 const shell=med?0xe6e5dd:pub?0xe7e9e3:lab?0xcececa:0xd2d4d3
 const trim=0xf3f4ef,gray=pub?0x575d61:lab?0x646866:0x727779,metal=0xb3b7b7
 const win=lab?0x486068:med?0x42575f:pub?0x373f45:0x354954
 const F=material?3.56:med?4.02:3.97,h=F*f+.53
 cover(0,0,w,d)
 B(0,0,0,w+.38,d+.37,.62,gray,stone)
 B(0,0,.6,w,d,h-.47,shell,med||pub?stone:fired)
 let tend=j%2===0?1:-1
 for(let s of duo){
  at(0,s*d/2,s>0?0:PI,()=>{
   let side=w>30?6.6:4.22,u=s*tend,expanse=w-side-.94
   let bays=round(expanse/(med?5.53:pub?4.26:material?5.22:4.64))
   at(-u*side*.5,0,0,()=>{
    for(let k=0;k<f;k++){
     let y=k*F+.48
     if(pub||material){
      B(0,.067,y+.45,expanse,.22,F-.66,pub?0x66686b:0x777e7d,stone)
      B(0,.31,y+F-.24,expanse+.36,.87,.33,shell,6)
     }
     if(lab&&k>0)B(0,.14,y+.72,expanse,.25,2.67,0xc1c3c1,fired)
     if(med&&s<0&&k!==f-1)B(0,.042,y+.71,expanse,.39,2.28,0x465055,15,.08)
     lineOf(bays,expanse,(x,dx,i)=>{
      let value=((13*i+5*k+3*j)%19)/19
      let len=med?dx*(i%3===1?.86:.74):pub?dx*.67:material?dx*.88:dx*.78
      if(med&&k===0&&s===1&&i===1){
       B(x,.23,y-.24,len,.33,3.44,win,curtain,.75);return
      }
      B(x,.269,y+(pub?.78:.74),len,.228,material?2.33:pub?2.64:2.36,win,material?curtain:sash,value)
      if(med||lab&&k===0||pub){
       B(x,.392,y+.59,len+.13,.53,.159,lab?metal:trim,6)
       if(pub)B(x,.34,y+2.97,len,.283,.107,gray)
      }
      if(k===0&&i!==0&&(!med||i%2===0)){
       let px=x-dx/2
       B(px,.37,.44,lab?.42:pub?.75:.44,pub?.86:.65,h-.23,lab?metal:trim,6)
      }
     })
    }
    if(lab||material){
     B(0,.15,h-1.02,expanse+.53,.52,.86,shell)
     lineOf(bays*2,expanse,(x,dx,i)=>{if(i%2===0)B(x,.33,h-.92,.42,.28,.61,0x414c51,18)})
    }
   })
   let x=u*(w*.5-side*.5-.24)
   // Offset stair bay with a darker screen visible around the corners.
   B(x,.54,.36,side,1.53,h+.9,pub||material?gray:lab?0x858486:shell,stone)
   if(lab||pub){
    for(let k=0;k<f;k++)B(x,1.335,1.63+F*k,side*.63,.27,1.58,win,sash,(k%4)*.193)
   }else{
    B(x,1.32,1.36,side*.72,.28,h-1.51,0x365664,curtain,.27)
    for(let r of [-1,0,1])B(x+r*side*.18,1.57,1.27,.17,.39,h-1.39,metal,6)
   }
   B(x,.91,h+1.18,side+.34,1.64,.27,shell,5)
   if(s===1){
    let e=-u*side/2
    B(e,.48,.07,6.86,.56,3.45,win,curtain,.46)
    B(e,1.23,3.54,8.1,3.16,.28,pub?gray:metal,6)
    for(let r of duo)B(e+r*3.58,1.96,0,.37,.45,3.61,trim)
   }
  })
  at(s*w/2,0,s*H,()=>{
   B(0,.27,.2,d+.38,.78,h+.34,material||lab?gray:trim,stone)
   let u=med?d*.58:d*.48
   if(pub||med){
    B(0,.66,1.18,u,.28,h-1.21,med?0x3c5867:0x365466,curtain,.48)
    for(let x of [-.5,-.34,-.17,0,.17,.34,.5]) B(u*x,.84,1.01,.165,.49,h-.73,metal,6)
   }else{
    for(let k=0;k<f;k++){
     B(0,.725,1.44+k*F,u,.23,1.92,0x435663,sash,.18+(k%4)*.18)
     B(0,.74,1.31+k*F,u+.35,.44,.14,0x988f82,6)
    }
   }
  })
 }
 terrace(w+.56,d+.41,h+.19,shell,lab?0x878a8a:0x919697,tend)
 if(pub)return
 // Ventilation runs, not a row of identical rooftop sheds.
 let len=w*.62
 B(-tend*.064*w,0,h+.59,len,1.06,.65,metal,6)
 for(let i=0;i<(material?4:lab?3:2);i++){
  let x=-tend*(.37*w-i*w*.164)
  B(x,2.33,h+.49,2.19,3.19,1.38,0x868f90,18)
  B(x,2.3,h+1.87,2.28,3.28,.14,0xd2d4d2,5)
  for(let s of duo)B(x+s*.49,2.27+s*.46,h+1.98,.64,.86,.14,0x50585a,6)
  if(lab||material)for(let m of [-.5,.5]){
   B(x+m,-1.73,h+.48,.57,.58,2.05,0xb0b5b0)
   B(x+m,-1.73,h+2.54,.68,.68,.26,gray,6)
  }
 }
}
function publicCorner(){
 // Higher end block by the clock with a recessed top terrace.
 labBar(30,14,8,'public',2)
 for(let s of duo){
  B(s*9.96,.54,31.97,.84,14.45,2.76,0x707a7e)
  B(0,s*6.4,34.52,20.75,.82,.58,0xf1eee7,6)
 }
 B(0,.1,34.49,21.55,14.84,.77,0xc7c6c0,5)
 B(0,-.33,35.27,14.24,9.34,1.22,0x9e6748,18)
}
function glassAnnex(w,d,f,door){
 let h=f*3.98,c=0xe5dfcc
 cover(0,0,w,d)
 B(0,0,.18,w,d,h,0x476772,curtain,.68)
 B(0,0,0,w+.24,d+.24,.5,0x868e88,stone)
 for(let k=1;k<f;k++)B(0,0,k*3.98,w+.21,d+.25,.45,0xbac5bd,6)
 for(let s of duo){
  for(let j of duo)B(s*(w*.5-.44),j*(d*.5-.57),0,1.07,1.35,h+.59,c,stone)
  at(0,s*d/2,s>0?0:PI,()=>{
   lineOf(7,w-2,(x)=>B(x,.31,.55,.22,.73,h-.43,c,6))
  })
 }
 terrace(w,d,h+.25,0xeeeadd,0xb2b7b3)
 at(door*w/2,0,door*H,()=>{entry(7,3.83,0xefefe6,0x344857)})
}
// 独墅湖二期·金螳螂商学院（goldBiz）：砖红四层浅U字教学楼、灰瓦四坡屋顶、三层通高白框拱窗、中央拱门圆徽与顶部三菱格镂空露台
function goldBizHall(){
 const brickMain=0xa44335,brickDark=0x8d372b,brickTop=0xad4a3b
 const trimWhite=0xf1ede3,trimBright=0xf8f5ee,plinthCol=0xb8b2a7,stepCol=0xc9c3b8
 const roofTile=0x85827c,roofCap=0x97938b,roofSoffit=0x63605b,deckCol=0x92908a
 const glassWin=0x385060,glassFan=0x2a3e4d,glassDoor=0x294150
 const emblemGold=0xc9a359,emblemCore=0x8f332c,hvacBody=0xb6bec2,hvacLouver=0x5c666e

 // 地面树障覆盖与阴影（仅覆建筑实体与前入口台阶，留出中庭空间 z1..12 与外围道路）
 cover(-25.25,.7,14.0,21.0)
 cover(25.25,.7,14.0,21.0)
 cover(0,-4.4,37.2,10.8)
 cover(0,5.2,20.0,8.8)

 function litVal(seed){
  return .16+((abs(seed)*17+5)%11)*.072
 }

 function hipRoof(cx,cz,w,d,yBase,rise,steps,tileDir,ridgeLift=0){
  let dh=rise/steps
  B(cx,cz,yBase-.22,w-.26,d-.26,.24,roofSoffit,roof)
  for(let i=0;i<steps;i++){
   let t=i/steps
   let span=min(w,d)-1.3
   let inset=span*t
   let rw=w>=d?w-inset*.78:w-inset
   let rd=w>=d?d-inset:d-inset*.78
   let col=tint(roofTile,.96+t*.12+(i%2)*.018)
   B(cx,cz,yBase+i*dh,rw,rd,dh+.025,col,pantile,tileDir)
  }
  let spanTop=min(w,d)-1.3
  let topW=w>=d?max(1.2,w-spanTop*.78):1.2
  let topD=w>=d?1.2:max(1.2,d-spanTop*.78)
  B(cx,cz,yBase+rise-.04,topW+.45,topD+.45,.34+ridgeLift,roofCap,roof)
 }

 // 三层通高白框拱形长窗（本地 +z 朝外，yBase 为窗台底标高）
 // mode: 2正面英雄窗（含扇形辐射窗棂）, 1中庭窗, 0外侧翼简窗
 function tallArchWin(x,z,ang,yBase,w,hRect,mode,seed){
  at(x,z,ang,()=>{
   let r=w*.5,ySpring=yBase+hRect,v=litVal(seed)
   // 退凹深色铝框玻璃主体（sash14 自动生成细窗格与夜灯）
   B(0,.05,yBase+.12,w-.06,.10,hRect-.14,glassWin,sash,v)
   // 二、三层白色层间横梁
   B(0,.12,yBase+hRect*.34,w+.06,.14,.24,trimBright,cornice)
   B(0,.12,yBase+hRect*.67,w+.06,.14,.24,trimBright,cornice)
   // 白色窗台板、左右挑出竖向窗套与起拱横梁
   B(0,.15,yBase-.04,w+.38,.28,.18,trimWhite,cornice)
   for(let s of duo)B(s*(r+.06),.12,yBase+.10,.16,.22,hRect-.06,trimBright,stone)
   if(mode>=1)B(0,.12,ySpring-.06,w+.24,.22,.16,trimBright,cornice)

   // 半圆拱顶扇形玻璃与台阶状白石拱券
   if(mode===2){
    B(0,.05,ySpring+.08,w*.86,.10,r*.56,glassFan,pane,.32)
    B(0,.05,ySpring+r*.58,w*.56,.10,r*.34,glassFan,pane,.28)
    // 扇形窗棂（中竖棂 + 两侧台阶斜棂）
    B(0,.12,ySpring+.06,.10,.12,r*.88,trimBright,cornice)
    for(let s of duo)B(s*w*.22,.12,ySpring+.12,.10,.12,r*.62,trimBright,cornice)
   }else{
    B(0,.05,ySpring+.04,w*.76,.10,r*.76,glassFan,pane,.28)
    if(mode===1)B(0,.12,ySpring+.06,.10,.12,r*.78,trimBright,cornice)
   }

   // 台阶状白色半圆拱框（外挑形成真实阴影）
   if(mode>=1){
    for(let s of duo){
     B(s*(r+.01),.13,ySpring+.04,.22,.24,r*.48,trimBright,cornice)
     B(s*(r*.66),.14,ySpring+r*.48,.34,.25,r*.36,trimBright,cornice)
    }
    B(0,.15,ySpring+r*.80,w*.60,.26,.24,trimBright,cornice)
   }else{
    for(let s of duo)B(s*(r*.88),.13,ySpring+.04,.28,.24,r*.72,trimBright,cornice)
    B(0,.14,ySpring+r*.72,w*.74,.25,.24,trimBright,cornice)
   }
  })
 }

 // 窗间墙白色细圈点缀（实景拱窗上方白色空心圆圈）
 function whiteRing(x,z,ang,y){
  at(x,z,ang,()=>{
   B(0,.07,y,.44,.12,.44,trimBright,cornice)
   B(0,.11,y+.10,.22,.08,.22,brickMain,fired)
  })
 }

 // 顶层/肩部白色方框小窗（2盒实现立体白框+自动窗格）
 function squareWin(x,z,ang,y,w,h,seed){
  at(x,z,ang,()=>{
   B(0,.07,y-.10,w+.28,.14,h+.22,trimBright,cornice)
   B(0,.13,y,w,.10,h,glassWin,sash,litVal(seed))
  })
 }

 // 1. 建筑主体体块
 // 1.1 中央主楼体 (x-9.8..+9.8, z-9.6..+3.0, 总檐高17.6, 屋脊21.6)
 B(0,-3.3,0,20.0,13.0,.95,plinthCol,stone)
 B(0,-3.3,.95,19.6,12.6,12.25,brickMain,fired)
 B(0,-3.3,13.20,20.3,13.3,.48,trimWhite,cornice)
 B(0,-3.3,13.68,19.4,12.4,3.42,brickTop,fired)
 B(0,-3.3,17.10,20.4,13.4,.50,trimWhite,cornice)

 // 1.2 中央前突门厅 (x-5.4..+5.4, z+3.0..+5.8, 三层高13.68, 上设三菱格镂空露台)
 for(let s of duo)B(s*3.72,4.48,0,3.56,2.96,.95,plinthCol,stone)
 // 门厅实墙分块围出真实1米进深门洞 (x-1.9..+1.9, z+4.8..+5.8)
 B(0,3.90,.95,10.8,1.80,12.25,brickMain,fired)
 for(let s of duo)B(s*3.65,5.30,.95,3.50,1.00,5.50,brickMain,fired)
 B(0,5.30,6.45,10.8,1.00,6.75,brickMain,fired)
 // 门厅中段腰线与顶部露台檐口（与主楼檐口错开不重叠）
 B(0,4.55,10.55,11.3,3.10,.38,trimWhite,cornice)
 B(0,4.72,13.20,11.4,2.75,.48,trimWhite,cornice)
 B(0,4.35,13.56,10.4,2.55,.14,deckCol,roof)

 // 1.3 左右连接翼楼 (|x|9.8..18.5, z-9.6..+0.8, 檐高16.95, 脊高20.06)
 for(let s of duo){
  B(s*14.15,-4.4,0,8.3,10.8,.95,plinthCol,stone)
  B(s*14.15,-4.4,.95,8.7,10.4,11.30,brickMain,fired)
  B(s*13.975,-4.4,12.25,8.35,11.1,.57,trimWhite,cornice)
  B(s*14.15,-4.4,12.82,8.7,10.2,3.63,brickTop,fired)
  B(s*13.95,-4.4,16.45,8.3,11.2,.50,trimWhite,cornice)
 }

 // 1.4 左右前伸短翼 (|x|18.5..32.0, 下三层 z-9.6..+11.0 进深20.6, 四层退台至 z+8.4)
 for(let s of duo){
  B(s*25.25,.7,0,13.9,21.0,.95,plinthCol,stone)
  B(s*25.25,.7,.95,13.5,20.6,11.30,brickMain,fired)
  B(s*25.25,.7,12.25,14.2,21.3,.57,trimWhite,cornice)
  // 前端三层退台露台底板、砖女儿墙与白压顶 (z+8.4..+11.0, 不超z11.55)
  B(s*25.25,9.7,12.70,13.1,2.6,.16,deckCol,roof)
  B(s*25.25,10.82,12.82,13.5,.36,.74,brickDark,fired)
  B(s*25.25,10.86,13.56,13.8,.48,.20,trimWhite,cornice)
  for(let u of duo){
   let px=s*25.25+u*6.57
   B(px,9.52,12.82,.36,2.24,.74,brickDark,fired)
   B(px,9.52,13.56,.48,2.24,.20,trimWhite,cornice)
  }
  // 四层退台主体 (z-9.6..+8.4) 与挑檐
  B(s*25.25,-.6,12.82,13.3,18.0,3.63,brickTop,fired)
  B(s*25.25,-.6,16.45,14.3,19.0,.50,trimWhite,cornice)
 }
 // 实景细节：右翼前露台灰白设备箱群、左翼前露台白色栏杆
 B(23.6,9.55,12.86,4.2,1.65,1.28,hvacBody,cornice)
 B(23.6,9.55,14.14,4.3,1.72,.12,roofCap,roof)
 B(23.6,10.39,13.06,3.4,.08,.86,hvacLouver,screenWall)
 B(27.8,9.55,12.86,2.2,1.45,1.02,0x8f9aa2,cornice)
 B(27.8,9.55,13.88,2.3,1.52,.10,roofCap,roof)
 B(20.6,9.55,12.86,1.6,1.25,.88,hvacBody,cornice)
 // 左翼露台简洁白栏杆
 B(-25.25,10.86,14.24,13.4,.12,.12,trimBright,cornice)
 for(let i=-3;i<=3;i++)B(-25.25+i*2.05,10.86,13.76,.12,.12,.48,trimBright,cornice)

 // 2. 灰瓦四坡屋顶
 // 中央主屋顶（脊高 21.64）
 hipRoof(0,-3.3,20.6,13.6,17.58,3.72,6,0,.04)
 // 左右前伸短翼四坡屋顶（脊高 20.15，出挑严守 |x|<32.5, z>-10.1）
 for(let s of duo){
  hipRoof(s*25.25,-.6,14.5,19.0,16.95,2.90,5,1,0)
  // 连接翼双坡屋顶直连中央与两翼屋脊，微低0.04m嵌入消除交接面闪烁
  let lSteps=5,lDh=2.84/lSteps
  B(s*15.5,-4.4,16.68,18.4,10.85,.24,roofSoffit,roof)
  for(let i=0;i<lSteps;i++){
   let t=i/lSteps,rd=11.1-9.9*t
   B(s*15.5,-4.4,16.90+i*lDh,18.6,rd,lDh+.025,tint(roofTile,.96+t*.12+(i%2)*.018),pantile,0)
  }
  B(s*15.5,-4.4,19.70,18.6,1.55,.34,roofCap,roof)
 }

 // 3. 中央门厅立面细部
 // 3.1 竖向白边隅石与主楼外角白边
 for(let s of duo){
  B(s*5.18,5.76,.95,.46,.22,12.25,trimBright,stone)
  for(let k=0;k<7;k++)B(s*5.06,5.81,1.35+k*1.64,.72,.18,.52,trimWhite,cornice)
  B(s*9.66,2.98,.95,.34,.22,12.25,trimWhite,stone)
  B(s*9.60,2.88,13.68,.30,.20,3.42,trimWhite,stone)
  B(s*9.66,-9.58,.95,.34,.22,12.25,trimWhite,stone)
 }

 // 3.2 中央高耸白边拱门（真实退凹门廊 + 双扇玻璃门 + 扇形亮窗 + 白石拱券）
 B(0,4.86,.95,3.82,.14,5.48,0x1d2932)
 B(0,5.02,.98,3.36,.18,3.45,glassDoor,curtain,.84)
 B(0,5.12,4.42,3.72,.26,.22,trimBright,cornice)
 B(0,5.12,.95,3.76,.46,.16,stepCol,stone)
 for(let mx of [-1.62,0,1.62])B(mx,5.13,.98,.14,.20,3.44,trimBright,cornice)
 for(let s of duo)B(s*.26,5.24,1.98,.07,.14,.68,emblemGold,cornice)
 // 门洞左右竖向白石门柱与顶板
 for(let s of duo)B(s*1.90,5.56,.95,.34,.68,3.68,trimBright,stone)
 B(0,5.32,6.36,3.80,1.02,.14,trimWhite,cornice)
 // 拱门上半圆扇形窗与放射状白窗棂
 B(0,5.18,4.62,3.16,.14,1.08,glassFan,pane,.68)
 B(0,5.18,5.70,2.14,.14,.58,glassFan,pane,.56)
 B(0,5.28,4.62,.12,.14,1.62,trimBright,cornice)
 B(0,5.28,5.14,2.80,.12,.12,trimBright,cornice)
 for(let s of duo)B(s*.76,5.28,4.62,.11,.14,1.34,trimBright,cornice)
 B(0,5.30,4.62,.52,.16,.30,trimBright,cornice)
 // 台阶状白石拱券（5层外扩拱环 + 拱顶锁石）
 for(let i=0;i<5;i++){
  let t=(i+.5)/5,yA=4.62+i*.39
  let inX=1.80*sqrt(max(0,1-t*t)),outX=2.24*sqrt(max(0,1-(i/5.2)*(i/5.2)))
  let segW=max(.34,outX-inX+.06)
  for(let s of duo)B(s*(inX+segW*.5),5.76,yA,segW,.32,.41,trimBright,cornice)
 }
 B(0,5.80,6.44,1.16,.38,.44,trimBright,cornice)

 // 3.3 拱门正上方圆形徽章（多层像素圆盘）
 B(0,5.84,7.88,1.38,.12,.92,trimBright,cornice)
 B(0,5.84,7.65,.92,.12,1.38,trimBright,cornice)
 B(0,5.89,8.00,1.04,.10,.68,emblemGold,cornice)
 B(0,5.89,7.82,.68,.10,1.04,emblemGold,cornice)
 B(0,5.93,8.12,.54,.08,.44,trimBright,cornice)
 B(0,5.96,8.20,.30,.06,.28,emblemCore,cornice)

 // 3.4 门厅左右退缩肩部白框窗 (|x|5.4..9.8, z+3.0)
 for(let s of duo){
  B(s*7.60,3.08,10.55,4.45,.26,.34,trimWhite,cornice)
  for(let wx of [6.65,8.55]){
   squareWin(s*wx,3.0,0,1.75,1.06,2.15,s*11+wx*3)
   squareWin(s*wx,3.0,0,6.10,1.06,2.15,s*17+wx*5)
  }
  squareWin(s*7.60,3.0,0,11.20,1.22,1.42,s*23+7)
 }

 // 3.5 顶部露台三菱格镂空栏屏 (z+5.65, y13.68..15.72)
 B(0,5.65,13.68,10.4,.26,.16,trimBright,cornice)
 B(0,5.65,15.60,10.4,.28,.18,trimBright,cornice)
 for(let px of [-5.05,-1.68,1.68,5.05])B(px,5.65,13.68,.24,.28,2.08,trimBright,cornice)
 // 三个空心菱格（奇偶层微调厚度防止交叠闪烁）
 for(let b=-1;b<=1;b++){
  let bx=b*3.36
  B(bx,5.65,13.80,.46,.18,.18,trimBright,cornice)
  B(bx,5.65,15.44,.46,.18,.18,trimBright,cornice)
  for(let s of duo){
   B(bx+s*.48,5.65,13.96,.56,.15,.24,trimBright,cornice)
   B(bx+s*.98,5.65,14.18,.54,.18,.26,trimBright,cornice)
   B(bx+s*1.35,5.65,14.42,.28,.15,.56,trimBright,cornice)
   B(bx+s*.98,5.65,14.96,.54,.18,.26,trimBright,cornice)
   B(bx+s*.48,5.65,15.20,.56,.15,.24,trimBright,cornice)
  }
 }
 // 露台左右侧白栏杆
 for(let s of duo){
  B(s*5.12,4.35,14.70,.16,2.60,.14,trimBright,cornice)
  B(s*5.12,4.35,13.70,.18,2.60,.18,trimWhite,cornice)
 }

 // 3.6 入口前平台、五级宽大石台阶与两侧石护栏灯柱（最远 z9.6 < 12.6）
 B(0,6.75,0,10.4,1.95,.92,stepCol,stone)
 for(let i=0;i<5;i++){
  let hStep=.90*(1-i/5)
  B(0,7.88+i*.36,0,8.6+i*.22,.38,hStep,tint(stepCol,1-.03*(i%2)),stone)
 }
 for(let s of duo){
  B(s*4.95,7.35,0,.78,3.20,1.26,stepCol,stone)
  B(s*4.95,7.35,1.26,.88,3.30,.14,trimWhite,cornice)
  B(s*4.95,9.20,0,.92,.92,1.12,stepCol,stone)
  B(s*4.95,9.20,1.12,1.02,1.02,.14,trimWhite,cornice)
  B(s*4.95,9.20,1.26,.34,.34,.42,0xfff0c8,bulb,.85)
 }

 // 4. 三层通高拱窗与白色细圈
 // 4.1 两翼正面：每翼4樘英雄拱窗 + 5枚白色细圈 (z+11.0)
 for(let s of duo){
  let cx=s*25.25
  for(let i=0;i<4;i++){
   let wx=cx+(-4.65+i*3.10)
   tallArchWin(wx,11.0,0,1.02,1.96,8.76,2,i*7+s*13)
  }
  for(let rx of [-6.05,-3.10,0,3.10,6.05])whiteRing(cx+rx,11.0,0,10.55)
 }

 // 4.2 两翼面向中庭内侧：每翼3樘拱窗 + 3枚白色细圈 (|x|18.5, z+0.8..+11.0)
 for(let s of duo){
  let ang=-s*H
  for(let i=0;i<3;i++){
   let wz=3.20+i*2.90
   tallArchWin(s*18.5,wz,ang,1.02,1.84,8.76,1,i*9+s*19)
  }
  for(let rz of [4.65,7.55,10.22])whiteRing(s*18.5,rz,ang,10.55)
 }

 // 4.3 左右连接翼正面：每侧3樘拱窗 + 2枚白色细圈 (z+0.8)
 for(let s of duo){
  let cx=s*14.15
  for(let i=0;i<3;i++){
   let wx=cx+(-2.75+i*2.75)
   tallArchWin(wx,.8,0,1.02,1.76,8.76,1,i*11+s*29)
  }
  for(let rx of [-1.375,1.375])whiteRing(cx+rx,.8,0,10.55)
 }

 // 4.4 两翼外侧山墙：每侧5樘拱窗 + 4枚白色细圈 (|x|32.0)
 for(let s of duo){
  let ang=s*H
  for(let i=0;i<5;i++){
   let wz=-6.90+i*3.80
   tallArchWin(s*32.0,wz,ang,1.02,1.94,8.76,0,i*5+s*31)
  }
  for(let rz of [-5.0,-1.2,2.6,6.4])whiteRing(s*32.0,rz,ang,10.55)
 }

 // 5. 顶层满排白色小方窗
 // 5.1 两翼正面退台四层（每翼5窗, z+8.4）
 for(let s of duo){
  for(let i=0;i<5;i++)squareWin(s*25.25+(-4.80+i*2.40),8.4,0,13.82,1.18,1.52,i*13+s*3)
 }
 // 5.2 两翼内侧四层（每翼3窗, |x|18.6）
 for(let s of duo){
  for(let i=0;i<3;i++)squareWin(s*18.6,2.40+i*2.30,-s*H,13.82,1.16,1.52,i*7+s*5)
 }
 // 5.3 两翼外侧四层（每侧6窗, |x|31.9）
 for(let s of duo){
  for(let i=0;i<6;i++)squareWin(s*31.9,-7.35+i*2.70,s*H,13.82,1.18,1.52,i*9+s*7)
 }
 // 5.4 连接翼正面四层（每侧4窗, z+0.7）
 for(let s of duo){
  for(let i=0;i<4;i++)squareWin(s*14.15+(-3.15+i*2.10),.7,0,13.82,1.12,1.52,i*11+s*17)
 }
 // 5.5 中央主楼四层正面5窗与短侧返回窗（位于露台后方）
 for(let i=-2;i<=2;i++)squareWin(i*3.60,2.9,0,14.42,1.34,1.56,i*13+41)
 for(let s of duo)squareWin(s*9.7,1.85,s*H,14.42,1.12,1.56,s*37)

 // 6. 北侧背面立面 (z-9.6，所有挑出严守 z>-10.3)
 at(0,-9.6,PI,()=>{
  // 背面10列对称三层通高白框窗与四层小方窗
  const rearXs=[-28.4,-22.2,-15.8,-12.2,-6.4,6.4,12.2,15.8,22.2,28.4]
  for(let i=0;i<rearXs.length;i++){
   let rx=rearXs[i],isCenter=abs(rx)<9.5,isWing=abs(rx)>18.5
   B(rx,.06,.98,2.14,.14,9.85,trimWhite,cornice)
   B(rx,.12,1.12,1.84,.10,9.56,glassWin,sash,litVal(i*13+3))
   B(rx,.16,4.20,1.98,.12,.22,trimBright,cornice)
   B(rx,.16,7.25,1.98,.12,.22,trimBright,cornice)
   squareWin(rx,isWing?0:-.10,0,isCenter?14.42:13.82,1.22,1.52,i*17+9)
  }
  // 背面居中次入口玻璃门与短挑檐雨棚（最北边至 z-10.24 > -10.3）
  B(0,.08,.95,4.2,.18,3.6,glassDoor,curtain,.64)
  B(0,.30,4.55,5.0,.64,.26,trimWhite,cornice)
  B(0,.30,4.81,5.1,.68,.10,roofCap,roof)
  B(0,.28,0,4.6,.56,.92,stepCol,stone)
 })
}
// 独墅湖一期二三食堂：红砖高钟塔+黑色通透四面方钟、大金属格栅波纹幕墙、红砖底柱廊、藏青竖玻璃核与四层围合中庭楼群
// 外部将施加 -H 旋转（局部 +z 朝西水公园，+x 朝南钟塔侧，-x 朝北，-z 朝东）
function d23Hall(){
 // 色板：贴合实拍白灰混凝土、深灰石材核、一期暖红砖、藏青幕墙与浅银金属格栅
 const wMain=0xebeae3,wBright=0xf4f3ec,wShade=0xdcdcd6,wDark=0x444a52,wPlinth=0x353b42
 const brkMain=0xb5533c,brkDeep=0x9b4431,cageBlk=0x262c33,cageMid=0x363d45
 const glNavy=0x2a4558,glBlue=0x3d5d72,glSash=0x47677a,aluSil=0xdbe0e3,aluMid=0x8b9298
 const rDeck=0x8d949a,copCol=0xe5e6e0,dialW=0xf7f5ef,handBlk=0x1b2026

 // 地面树障覆盖：按主翼、中庭与独立钟塔分块覆盖，保留周边道路与钟塔间隙通行
 cover(-9.8,0.2,10.2,45.2)
 cover(9.8,-0.7,10.2,43.0)
 cover(0,-16.8,10.4,10.8)
 cover(0,14.2,10.4,13.8)
 cover(0,-2.0,10.4,19.2)
 cover(10.2,26.0,6.4,6.9)

 // 局部辅助：带可积雪压顶的平屋面女儿墙围框
 function flatParapet(cx,cz,w,d,y,ph,deckCol,parCol){
  B(cx,cz,y,w-0.64,d-0.64,0.18,deckCol,roof)
  for(let s of duo){
   B(cx,cz+s*(d*0.5-0.22),y,w,0.44,ph,parCol,stone)
   B(cx,cz+s*(d*0.5-0.22),y+ph,w+0.08,0.52,0.12,copCol,roof)
   B(cx+s*(w*0.5-0.22),cz,y,0.44,d-0.88,ph,parCol,stone)
   B(cx+s*(w*0.5-0.22),cz,y+ph,0.52,d-0.80,0.12,copCol,roof)
  }
 }

 // 局部辅助：确定性夜灯系数，无随机
 const lit=(i,j)=>0.18+((i*7+j*5)%11)*0.068

 // 局部辅助：四面钟塔上的白色方形钟面与像素时针（每面12盒，无共面闪烁）
 function squareClock(zFace,yMid){
  // 黑色外框与白色方形钟盘
  B(0,zFace,yMid-1.48,2.96,0.16,2.96,handBlk,cornice)
  B(0,zFace+0.11,yMid-1.30,2.60,0.10,2.60,dialW,bulb,.28)
  // 四个整点刻度（12/3/6/9）与中心轴
  B(0,zFace+0.19,yMid+0.92,0.16,0.06,0.30,handBlk)
  B(0,zFace+0.19,yMid-1.22,0.16,0.06,0.30,handBlk)
  B(-1.07,zFace+0.19,yMid-0.08,0.30,0.06,0.16,handBlk)
  B(1.07,zFace+0.19,yMid-0.08,0.30,0.06,0.16,handBlk)
  B(0,zFace+0.21,yMid-0.11,0.22,0.08,0.22,handBlk)
  const [u,v]=dot(0,zFace+.256)
  dials.push([u,v,Y+yMid,1.1,A,handBlk])
 }

 //
 // 一、主楼群四层体块与围合中庭（局部 x:-14.5..14.5, z:-22..23）
 //

 // 1. 北翼主楼（x:-14.5..-5.2, z:-22.0..11.2, 四层顶高17.8）
 B(-9.85,-5.4,0,9.3,33.2,0.55,wPlinth,stone)
 B(-9.85,-5.4,0.55,9.3,33.2,3.85,brkMain,fired)
 B(-9.85,-5.4,4.40,9.3,33.2,12.85,wMain,stone)
 flatParapet(-9.85,-5.4,9.3,33.2,17.25,0.62,rDeck,wBright)

 // 2. 南翼主楼（x:5.2..14.5, z:-22.0..20.6, 前缘退至z20.6，与钟塔留足2.25米空隙）
 B(9.85,-0.7,0,9.3,42.6,0.55,wPlinth,stone)
 B(9.85,-0.7,0.55,9.3,42.6,3.85,wShade,stone)
 B(9.85,-0.7,4.40,9.3,42.6,8.80,wMain,stone)
 // 南翼四层退台柱廊核心（正面与南侧内凹红砖外墙，呼应实拍顶层深影柱廊）
 B(9.15,-1.4,13.20,7.9,38.4,4.15,brkDeep,fired)
 // 南端最外侧深灰实体端墙体块（呼应实拍最右侧深灰墙体）
 B(13.80,0.6,0,1.40,40.0,17.95,wDark,stone)
 B(13.80,0.6,17.95,1.48,40.1,0.12,0x676e76,roof)
 // 南翼顶层外挑檐板与屋面压顶
 B(9.15,-0.7,17.35,7.9,42.6,0.34,wBright,cornice)
 flatParapet(9.15,-0.7,7.9,42.6,17.69,0.52,rDeck,wBright)

 // 3. 东侧后连接翼（x:-5.2..5.2, z:-22.0..-11.6, 四层顶高17.6）
 B(0,-16.8,0,10.4,10.4,0.55,wPlinth,stone)
 B(0,-16.8,0.55,10.4,10.4,3.85,wShade,stone)
 B(0,-16.8,4.40,10.4,10.4,12.75,wMain,stone)
 flatParapet(0,-16.8,10.4,10.4,17.15,0.56,rDeck,wBright)

 // 4. 前中段退台餐厅楼（x:-4.6..4.0, z:7.4..16.2, 四层退于红砖柱廊之后）
 B(-0.3,11.8,0,8.6,8.8,0.55,wPlinth,stone)
 B(-0.3,11.8,0.55,8.6,8.8,16.55,wMain,stone)
 flatParapet(-0.3,11.8,8.6,8.8,17.10,0.56,rDeck,wBright)

 // 5. 中央围合中庭（x:-5.2..5.2, z:-11.6..7.4）：底层餐饮采光中庭+屋面天窗+南北内走廊
 B(0,-2.1,0,10.4,19.0,0.28,0xcbc7be,stone)
 // 中庭一层通透采光大厅（x:-4.6..4.6, z:-11.2..2.4, 高4.4）
 B(0,-4.4,0.28,9.2,13.6,3.92,0xdfe0da,stone)
 B(0,2.48,0.35,8.4,0.22,3.60,glBlue,curtain,0.68)
 B(0,-4.4,4.20,9.4,14.0,0.32,wBright,cornice)
 B(0,-4.4,4.52,8.8,13.2,0.16,rDeck,roof)
 // 中庭大厅采光玻璃天窗条
 B(0,-4.4,4.68,5.6,9.2,0.58,aluMid,cornice)
 B(0,-4.4,5.26,5.0,8.6,0.18,glBlue,curtain,0.42)
 // 庭院前段露天绿化台与二至四层内廊玻璃窗带
 B(0,4.9,0.28,6.2,3.2,0.42,0xbcb7ad,stone)
 B(0,4.9,0.70,5.4,2.4,0.14,0x6d9354,cornice)
 for(let fl=0;fl<3;fl++){
  let fy=5.15+fl*4.0
  B(-5.12,-2.1,fy,0.24,17.2,2.55,glSash,sash,lit(fl,1))
  B(5.12,-2.1,fy,0.24,17.2,2.55,glSash,sash,lit(fl,3))
  B(-5.05,-2.1,fy-0.45,0.48,18.2,0.28,wBright,cornice)
  B(5.05,-2.1,fy-0.45,0.48,18.2,0.28,wBright,cornice)
  B(0,-11.52,fy,8.8,0.24,2.55,glBlue,curtain,lit(fl,5))
  B(0,7.32,fy,7.8,0.24,2.55,glBlue,curtain,lit(fl,7))
 }

 //
 // 二、北侧临水大金属格栅波纹幕墙翼（x:-14.5..-4.0, z:11.2..22.8）
 //
 // 底层退凹门厅、白柱廊与白色小雨棚（保持底层开敞感）
 B(-9.25,16.1,0,10.5,9.8,0.55,wPlinth,stone)
 B(-9.25,16.0,0.55,10.2,9.6,3.95,wShade,stone)
 B(-9.25,20.88,0.55,9.4,0.26,3.75,glNavy,curtain,0.72)
 for(let i=0;i<5;i++){
  let px=-13.85+i*2.30
  B(px,22.05,0,0.48,0.54,4.50,wBright,stone)
 }
 // 底层入口轻薄白色悬挑雨棚
 B(-9.25,22.42,3.62,10.1,1.15,0.24,wBright,cornice)
 B(-9.25,22.42,3.86,10.18,1.22,0.08,copCol,roof)

 // 二至四层出挑白色框体（z:11.2..22.55, y:4.5..18.0）
 B(-9.25,16.5,4.50,10.5,10.6,13.00,wMain,stone)
 // 左右挑出白框侧壁、底板与顶檐（围合深凹金属格栅）
 B(-14.22,22.12,4.50,0.56,1.10,13.50,wBright,stone)
 B(-4.28,22.12,4.50,0.56,1.10,13.50,wBright,stone)
 B(-9.25,22.12,4.50,10.5,1.10,0.44,wBright,cornice)
 B(-9.25,22.12,17.52,10.5,1.18,0.50,wBright,cornice)
 flatParapet(-9.25,16.85,10.5,11.3,17.50,0.58,rDeck,wBright)

 // 格栅后方三层深色藏青玻璃幕墙（y:4.95..17.45）
 for(let fl=0;fl<3;fl++){
  B(-9.25,21.86,5.15+fl*4.10,9.3,0.24,3.55,glNavy,curtain,lit(fl,2))
 }
 // 19片竖向银白金属遮阳百叶大格栅（z:22.38, y:4.94..17.50）
 for(let i=0;i<19;i++){
  let fx=-13.75+i*0.50
  B(fx,22.38,4.94,0.13,0.48,12.56,i%2?aluSil:wBright,cornice)
 }
 // 实拍标志性波浪折带：中段斜弧白色横带与顶部微弧压边（像素阶梯成型）
 for(let i=0;i<12;i++){
  let wx=-13.55+i*0.78
  let waveY=12.15-i*0.145+Math.sin(i*0.52)*0.48
  let topY=17.12-Math.sin((i+1)*0.28)*0.34
  B(wx,22.68,waveY,0.82,0.16,0.34,wBright,cornice)
  B(wx,22.66,topY,0.82,0.14,0.28,wBright,cornice)
 }
 // 格栅翼南侧紧邻的深凹藏青竖向玻璃缝（x:-4.0..-2.6, 区分格栅楼与中庭翼）
 B(-3.30,20.80,0.55,1.40,1.40,16.95,wDark,stone)
 B(-3.30,21.56,0.65,1.16,0.22,16.65,glNavy,curtain,0.52)
 for(let y of [4.6,8.7,12.8,16.9])B(-3.30,21.66,y,1.32,0.22,0.24,wBright,cornice)

 //
 // 三、中段红砖底部小柱廊与退台白灰窗带（x:-4.0..4.0, z:16.2..20.6）
 //
 // 底层柱廊内凹玻璃门面与走廊顶板
 B(0.0,17.85,0.55,8.0,0.24,3.45,glNavy,curtain,0.78)
 B(0.0,19.15,3.78,8.2,2.95,0.28,wShade,cornice)
 // 6根深灰方柱托起二层红砖挑廊（柱间通透留阴影）
 for(let i=0;i<6;i++){
  let cx=-3.60+i*1.44
  B(cx,20.32,0,0.44,0.48,3.82,wPlinth,stone)
 }
 // 二层红砖柱廊立面带（y:4.06..6.36）与白石竖肋、小方窗洞
 B(0.0,19.30,4.06,8.2,2.65,2.30,brkMain,fired)
 B(0.0,20.65,6.36,8.32,0.36,0.24,wBright,cornice)
 B(0.0,20.65,6.60,8.36,0.40,0.08,copCol,roof)
 B(0.0,20.64,3.96,8.28,0.24,0.14,wDark,cornice)
 for(let i=0;i<6;i++){
  let cx=-3.60+i*1.44
  B(cx,20.66,4.08,0.36,0.22,2.28,wBright,stone)
  if(i<5)B(cx+0.72,20.64,4.55,0.84,0.18,1.25,glNavy,sash,lit(i,4))
 }
 B(0.0,17.95,6.36,8.0,2.50,0.16,rDeck,roof)

 // 后方退台四层中段立面（z16.2, y:6.6..17.2）：白灰横向窗带与出挑走廊板
 for(let fl=0;fl<3;fl++){
  let fy=6.90+fl*3.45
  B(-0.3,16.26,fy+0.45,7.8,0.22,2.15,glSash,sash,lit(fl,6))
  B(-0.3,16.42,fy,8.4,0.52,0.30,wBright,cornice)
 }
 for(let px of [-3.6,-0.3,3.0])B(px,16.34,6.60,0.42,0.36,10.50,wBright,stone)

 //
 // 四、中右深灰竖向楼梯体块与藏青竖玻璃核（x:3.9..6.4, z:16.0..21.4）
 //
 // 左侧藏青通高竖向幕墙井（x:3.9..4.95, y:0.55..18.2）
 B(4.42,18.70,0.55,1.06,4.60,17.70,wPlinth,stone)
 B(4.42,21.05,0.65,0.96,0.22,17.45,glNavy,curtain,0.62)
 for(let fl=0;fl<5;fl++)B(4.42,21.14,4.10+fl*3.50,1.08,0.20,0.18,aluSil,cornice)
 // 右侧深灰石材高体块（x:4.95..6.45, z:16.0..21.4, 高18.8，带浅灰边框线）
 B(5.70,18.70,0,1.50,5.40,18.75,wDark,stone)
 B(5.70,18.70,18.75,1.58,5.48,0.14,0x6c737b,roof)
 B(5.70,21.44,18.30,1.52,0.18,0.45,wBright,cornice)
 B(6.40,21.44,0.60,0.18,0.18,17.75,wBright,cornice)
 for(let fl=0;fl<4;fl++)B(5.70,21.43,2.20+fl*4.10,0.72,0.14,1.95,glNavy,sash,lit(fl,9))

 //
 // 五、南临水翼立面（钟塔后方 z20.6, x:6.45..13.1）
 //
 // 底层餐厅落地窗与柱墩
 B(9.80,20.66,0.55,6.4,0.22,3.60,glBlue,curtain,0.74)
 for(let px of [7.0,9.8,12.6])B(px,20.72,0,0.46,0.44,4.40,wBright,stone)
 // 二三层白墙竖窗与两条灰金属横百叶遮阳带（呼应实拍右侧立面）
 for(let fl=0;fl<2;fl++){
  let fy=4.90+fl*4.15
  B(9.80,20.66,fy,6.3,0.22,2.75,glSash,sash,lit(fl,8))
  B(9.80,20.78,fy-0.46,6.6,0.48,0.30,wBright,cornice)
 }
 for(let px of [6.8,8.8,10.8,12.8])B(px,20.75,4.40,0.42,0.42,8.80,wBright,stone)
 // 两条竖向灰金属遮阳百叶条（每条7片横板）
 for(let lx of [7.80,11.80]){
  for(let k=0;k<7;k++)B(lx,20.88,5.00+k*1.12,1.36,0.22,0.14,aluMid,cornice)
 }
 // 四层退凹柱廊（白柱前立+深红砖内壁，形成实拍顶层节奏阴影）
 B(9.80,20.72,13.20,6.6,0.52,0.34,wBright,cornice)
 B(9.80,20.62,13.54,6.4,0.24,0.92,wShade,stone)
 for(let px of [6.8,8.3,9.8,11.3,12.8])B(px,20.52,13.20,0.40,0.46,4.15,wBright,stone)
 B(9.80,17.85,14.20,5.8,0.20,2.40,glNavy,sash,0.48)

 //
 // 六、南侧临路立面(+x)、北立面(-x)与东后立面(-z)
 //
 // 1. 南侧临路主入口立面 (+x  14.5, z:-22..20.6)
 at(14.5,0,H,()=>{
  // 居中入口门厅（位于局部x0..8对应原z-8..0，留出宽敞步行进出空间）
  B(-2.0,0.06,0.55,10.2,0.24,3.75,glBlue,curtain,0.82)
  B(-2.0,1.15,4.28,11.4,2.40,0.36,wBright,cornice)
  B(-2.0,1.15,4.64,11.5,2.48,0.10,copCol,roof)
  for(let sx of [-7.1,-2.0,3.1])B(sx,2.10,0,0.42,0.42,4.30,wBright,stone)
  for(let lx of [-4.6,0.6])B(lx,1.55,4.22,0.50,0.50,0.06,0xfff2cf,bulb,0.9)
  // 入口三级低踏步
  for(let j=0;j<3;j++)B(-2.0,0.65+j*0.52,0,10.8,0.54,0.45-j*0.14,0xd0ccc3,stone)
  // 左右侧底层红砖腰带与窗
  for(let [bx,bw] of [[-14.2,11.6],[11.6,12.6]]){
   B(bx,0.08,0.55,bw,0.24,3.85,brkMain,fired)
   B(bx,0.22,1.25,bw-1.6,0.18,2.50,glBlue,sash,0.54)
   B(bx,0.20,4.36,bw+0.4,0.36,0.24,wBright,cornice)
  }
  // 二三层连续窗带、挑檐板与金属灰百叶条
  for(let fl=0;fl<2;fl++){
   let fy=5.10+fl*4.10
   for(let i=0;i<4;i++){
    let wx=-15.0+i*10.0
    B(wx,0.10,fy,8.4,0.22,2.75,glSash,sash,lit(i,fl+2))
   }
   B(0,0.24,fy-0.52,39.6,0.48,0.28,wBright,cornice)
  }
  for(let i=0;i<=4;i++)B(-20.0+i*10.0,0.20,4.40,0.52,0.42,8.80,wBright,stone)
  // 南侧四层退台红砖柱廊（与临水翼转角连贯）
  B(0,0.22,13.20,39.2,0.52,0.32,wBright,cornice)
  for(let i=0;i<=8;i++)B(-19.2+i*4.8,0.08,13.20,0.44,0.46,4.15,wBright,stone)
  for(let lx of [-10.0,10.0]){
   for(let k=0;k<6;k++)B(lx,0.34,5.20+k*1.22,2.20,0.22,0.14,aluMid,cornice)
  }
 })

 // 2. 北侧立面 (-x  -14.5, z:-22..22.5)
 at(-14.5,0,-H,()=>{
  // 北侧底层红砖基座带与服务/就餐窗
  for(let i=0;i<4;i++){
   let wx=-14.0+i*9.8
   B(wx,0.10,1.25,7.8,0.22,2.55,i===0?0x4c545c:glSash,i===0?screenWall:sash,lit(i,1))
  }
  // 二至四层连续白灰水平挑板与铝合金窗带
  for(let fl=0;fl<3;fl++){
   let fy=5.15+fl*4.05
   for(let i=0;i<4;i++){
    let wx=-14.0+i*9.8
    B(wx,0.10,fy,8.2,0.22,2.65,glSash,sash,lit(i,fl+4))
   }
   B(-0.5,0.24,fy-0.50,41.2,0.48,0.28,wBright,cornice)
  }
  for(let i=0;i<=4;i++)B(-19.2+i*9.8,0.20,4.40,0.50,0.42,12.85,wBright,stone)
  // 格栅翼北端侧面竖百叶装饰
  for(let k=0;k<5;k++)B(17.5+k*1.02,0.24,4.90,0.20,0.42,12.55,aluSil,cornice)
 })

 // 3. 东侧背面立面 (-z  -22.0, 面对一期一食堂)
 at(0,-22.0,PI,()=>{
  // 东侧次入口雨棚与玻璃门
  B(0,0.10,0.55,7.2,0.24,3.60,glBlue,curtain,0.70)
  B(0,0.95,4.18,8.6,1.95,0.32,wBright,cornice)
  B(0,0.95,4.50,8.68,2.02,0.08,copCol,roof)
  // 中央竖向藏青幕墙楼梯间
  B(0,0.14,4.55,4.6,0.26,12.60,glNavy,curtain,0.46)
  for(let fl=0;fl<3;fl++)B(0,0.26,8.45+fl*4.05,4.9,0.26,0.24,wBright,cornice)
  // 两侧翼二至四层水平窗带与挑板
  for(let s of duo){
   B(s*9.5,0.10,1.25,7.6,0.22,2.50,s<0?0x4b535b:glSash,s<0?screenWall:sash,0.44)
   for(let fl=0;fl<3;fl++){
    let fy=5.15+fl*4.05
    B(s*9.5,0.10,fy,8.0,0.22,2.65,glSash,sash,lit(fl,s>0?3:7))
    B(s*9.5,0.24,fy-0.50,8.8,0.46,0.26,wBright,cornice)
   }
   for(let px of [5.4,9.5,13.6])B(s*px,0.18,4.40,0.46,0.38,12.80,wBright,stone)
   // 背面空调外机位
   for(let j=0;j<2;j++)B(s*11.8,0.38,1.50+j*4.1,1.25,0.56,0.84,0xf0ede2,condenser)
  }
 })

 // 屋顶设备机房与低矮百叶围挡（丰富鸟瞰屋面轮廓）
 B(-9.8,-15.5,17.43,5.2,6.4,1.95,wShade,stone)
 B(-9.8,-15.5,19.38,5.4,6.6,0.14,rDeck,roof)
 B(-9.8,-12.26,17.75,3.4,0.14,1.15,wPlinth,screenWall)
 B(9.2,-15.0,17.85,5.0,5.8,1.45,aluMid,screenWall)
 B(9.2,-15.0,19.30,5.2,6.0,0.12,rDeck,roof)

 //
 // 七、水边瘦长红砖钟塔 + 黑色通透四面方钟（中心 x10.2, z26.0, 高约30米）
 //
 at(10.2,26.0,0,()=>{
  // 1. 深灰石材底座（5.8 x 6.3, y:0..2.4）与背侧检修暗门
  B(0,0,0,5.80,6.30,2.30,wPlinth,stone)
  B(0,0,2.30,5.96,6.46,0.20,wDark,cornice)
  B(0,-3.16,0.10,1.45,0.14,2.05,0x22272d,cornice)

  // 2. 瘦长红砖塔身（y:2.5..23.6）：内芯+四面微凸砖面板+四角深灰竖槽边框
  B(0,0,2.50,5.20,5.70,21.10,brkDeep,fired)
  B(0,0,2.50,4.40,6.12,21.10,brkMain,fired)
  B(0,0,2.50,5.62,4.90,21.10,brkMain,fired)
  for(let sx of duo)for(let sz of duo){
   B(sx*2.62,sz*2.86,2.50,0.54,0.54,21.10,cageMid,stone)
  }

  // 水平深色凹缝腰线，将高塔分段
  for(let y of [6.4,10.4,14.4,18.4,22.0]){
   B(0,0,y,5.74,6.24,0.18,cageMid,cornice)
  }

  // 塔身红砖面的双列竖向暗色小透风窗洞（正/背与左右四面）
  for(let y of [4.4,8.4,12.4,16.4,20.0]){
   for(let u of [-0.65,0.65]){
    B(u,3.09,y,0.44,0.12,0.92,0x2b2422,screenWall)
    B(u,-3.09,y,0.44,0.12,0.92,0x2b2422,screenWall)
   }
   for(let v of [-0.72,0.72]){
    B(2.84,v,y,0.12,0.44,0.92,0x2b2422,screenWall)
    B(-2.84,v,y,0.12,0.44,0.92,0x2b2422,screenWall)
   }
  }

  // 实拍特色细节：塔身南侧(+x)紧贴钟阁下方的悬挑小红砖飘盒（y:21.6..23.7）
  B(3.22,0.35,21.65,0.88,2.75,2.05,brkMain,fired)
  B(3.26,0.35,23.70,0.96,2.85,0.18,cageBlk,cornice)
  B(3.67,0.35,22.15,0.08,1.95,1.05,glNavy,sash,0.45)

  // 红砖塔顶暗影收口颈部（y:23.35..23.75）
  B(0,0,23.35,5.32,5.82,0.40,cageBlk,cornice)

  // 3. 黑色通透钢架四面钟阁（y:23.75..29.90）
  // 底部黑色围梁与顶部黑色屋檐环梁
  for(let s of duo){
   B(0,s*2.82,23.75,5.84,0.62,0.58,cageBlk,cornice)
   B(s*2.62,0,23.75,0.60,5.02,0.58,cageBlk,cornice)
   B(0,s*2.82,29.10,5.96,0.68,0.68,cageBlk,cornice)
   B(s*2.64,0,29.10,0.68,5.02,0.68,cageBlk,cornice)
  }
  // 四根粗壮黑色钢架角柱（四角与钟框间留出通透采光竖缝）
  for(let sx of duo)for(let sz of duo){
   B(sx*2.58,sz*2.80,24.33,0.68,0.68,4.77,cageBlk,stone)
  }
  // 钟阁上下横向钢挺与紧凑中芯（确保塔顶通透有天光穿透）
  for(let y of [25.02,28.18]){
   for(let s of duo){
    B(0,s*2.82,y,5.16,0.22,0.20,cageMid,cornice)
    B(s*2.58,0,y,0.22,5.60,0.20,cageMid,cornice)
   }
  }
  B(0,0,24.33,2.50,2.50,4.55,0x2f353c,stone)

  // 四面白色方形钟表（钟心 y26.62，正对四向）
  for(let i=0;i<4;i++){
   let ang=i*H
   let dist=i%2===0?2.86:2.62
   at(0,0,ang,()=>squareClock(dist,26.62))
  }

  // 钟塔平顶盖板（可积雪）与中央细金属避雷针尖（顶高约32.4）
  B(0,0,29.78,6.04,6.44,0.16,0x3f464e,roof)
  B(0,0,29.94,3.40,3.60,0.34,cageMid,roof)
  B(0,0,30.28,0.36,0.36,0.42,aluMid,cornice)
  B(0,0,30.70,0.12,0.12,2.15,aluSil,cornice)
 })
}

// 独墅湖一期一食堂：与二三食堂同组的3层局部4层白灰餐厅楼，宽47深28高17米，突出多层外廊连廊与南侧外楼梯（最远z18）
// 坐标独立，正面 +z 朝南面对主路与南片宿舍
function d1Hall(){
 const wMain=0xebeae3,wBright=0xf4f3ec,wShade=0xddddd7,wDark=0x444a52,wPlinth=0x353b42
 const brkMain=0xb5533c,brkDeep=0x9c4632,glNavy=0x2c475a,glBlue=0x3f6075,glSash=0x48687b
 const aluSil=0xd8dde0,aluMid=0x8d949b,rDeck=0x8d949a,copCol=0xe5e6e0

 // 地面树障覆盖：主楼47x28、南侧入口门廊与外楼梯（z<18）、北侧次入口
 cover(0,0,47.6,28.6)
 cover(0,16.0,16.0,4.2)
 cover(13.0,16.0,10.2,4.0)
 cover(-13.2,15.8,8.6,3.6)
 cover(0,-14.7,11.4,1.8)

 // 局部辅助：确定性夜灯值
 const lit=(i,j)=>0.18+((i*5+j*7)%11)*0.068

 // 局部辅助：带可积雪压顶的平屋面女儿墙
 function flatParapet(cx,cz,w,d,y,ph,deckCol,parCol){
  B(cx,cz,y,w-0.64,d-0.64,0.18,deckCol,roof)
  for(let s of duo){
   B(cx,cz+s*(d*0.5-0.22),y,w,0.44,ph,parCol,stone)
   B(cx,cz+s*(d*0.5-0.22),y+ph,w+0.08,0.52,0.12,copCol,roof)
   B(cx+s*(w*0.5-0.22),cz,y,0.44,d-0.88,ph,parCol,stone)
   B(cx+s*(w*0.5-0.22),cz,y+ph,0.52,d-0.80,0.12,copCol,roof)
  }
 }

 //
 // 一、主楼三层基体 + 东西深灰端核 + 局部四层退台（宽47深28，总高17米）
 //
 // 1. 地面基座与一层内退主体（南侧退至 z11.4 以留出2.6米深阴凉柱廊）
 B(0,0,0,47.0,28.0,0.58,0xcac6be,stone)
 B(0,-1.3,0.58,38.8,25.4,4.32,wShade,stone)
 // 二三层白灰主体核心（南侧退至 z12.0，北侧退至 z-12.8，形成南北双面外廊连廊）
 B(0,-0.4,4.90,38.8,24.8,8.45,wMain,stone)
 flatParapet(0,-0.4,38.8,24.8,13.35,0.68,rDeck,wBright)

 // 2. 东西两端深灰石材楼梯端核（|x|:19.4..23.5, 呼应二三食堂深灰竖向体块）
 for(let s of duo){
  // 后段竖向深灰主核（z:-14.0..-3.6, 高16.4）
  B(s*21.45,-8.8,0.58,4.10,10.4,15.65,wDark,stone)
  B(s*21.45,-8.8,16.23,4.18,10.48,0.14,0x6a7179,roof)
  B(s*21.45,-3.56,15.80,4.10,0.16,0.43,wBright,cornice)
  // 前段三层白灰转角连廊体块（z:-3.6..14.0, 高14.0）
  B(s*21.45,5.2,0.58,4.10,17.6,4.32,brkMain,fired)
  B(s*21.45,5.2,4.90,4.10,17.6,8.45,wMain,stone)
  flatParapet(s*21.45,5.2,4.10,17.6,13.35,0.68,rDeck,wBright)
 }

 // 3. 局部四层退台餐饮楼（x:-18.8..10.6, z:-12.4..6.0, 顶高17.0米）
 B(-4.1,-3.2,13.35,29.4,18.4,3.10,wMain,stone)
 flatParapet(-4.1,-3.2,29.4,18.4,16.45,0.50,rDeck,wBright)
 // 四层南侧宽阔悬挑檐口与连续高窗带
 B(-4.1,6.38,16.25,29.8,1.15,0.34,wBright,cornice)
 B(-4.1,6.38,16.59,29.88,1.22,0.10,copCol,roof)
 for(let i=0;i<5;i++){
  let wx=-15.5+i*5.7
  B(wx,6.06,13.85,4.8,0.22,2.15,glBlue,curtain,lit(i,3))
  B(wx-2.85,6.12,13.35,0.42,0.36,2.92,wBright,stone)
 }
 B(10.2,6.12,13.35,0.42,0.36,2.92,wBright,stone)

 // 三层屋顶采光天窗与东南侧低矮设备围挡（严控在17米以内）
 B(-4.1,-3.2,16.58,14.0,4.2,0.38,aluMid,cornice)
 B(-4.1,-3.2,16.96,13.2,3.4,0.12,glBlue,curtain,0.36)
 B(15.2,-6.5,13.53,6.8,7.4,1.65,aluMid,screenWall)
 B(15.2,-6.5,15.18,7.0,7.6,0.12,rDeck,roof)

 //
 // 二、南侧主立面加强连廊系统（+z, 一层红砖柱廊 + 二三层外廊 + 四层屋顶连廊）
 //
 // 1. 一层深阴凉柱廊（z:11.4..14.0, y:0.58..4.90）与连续红砖挑檐带
 B(0,12.70,4.68,39.2,2.75,0.28,wShade,cornice)
 for(let i=0;i<6;i++){
  let gx=-16.0+i*6.4
  B(gx,11.46,0.65,5.6,0.22,3.85,glBlue,curtain,lit(i,1))
 }
 // 11根底层柱廊方柱
 for(let i=0;i<=10;i++){
  let px=-19.0+i*3.80
  B(px,13.68,0.58,0.46,0.50,3.42,wPlinth,stone)
 }
 // 一层顶部连续红砖腰带（y:3.90..5.28, 呼应二三食堂红砖柱廊）+ 白色竖肋
 B(0,13.52,3.90,39.2,1.15,1.38,brkMain,fired)
 B(0,14.12,3.84,39.4,0.26,0.14,wDark,cornice)
 for(let i=0;i<=10;i++){
  let px=-19.0+i*3.80
  B(px,14.14,3.92,0.38,0.20,1.36,wBright,stone)
 }

 // 2. 二、三层通长出挑外廊连廊（z:12.0..14.2, 强水平阴影与柱列节奏）
 for(let fl=0;fl<2;fl++){
  let yBase=5.08+fl*4.18
  // 出挑白色连廊楼板与顶檐
  B(0,13.15,yBase,47.2,2.35,0.34,wBright,cornice)
  // 连廊实体白灰矮墙护栏 + 深灰金属扶手
  B(-13.8,14.06,yBase+0.34,11.6,0.24,0.92,wBright,stone)
  B(13.8,14.06,yBase+0.34,11.6,0.24,0.92,wBright,stone)
  B(-13.8,14.08,yBase+1.26,11.7,0.28,0.10,wDark,cornice)
  B(13.8,14.08,yBase+1.26,11.7,0.28,0.10,wDark,cornice)
  // 中段门廊上方护栏（三层通长，二层留出宽阔楼梯/门厅上人口）
  if(fl===1){
   B(0,14.06,yBase+0.34,16.0,0.24,0.92,wBright,stone)
   B(0,14.08,yBase+1.26,16.1,0.28,0.10,wDark,cornice)
  }else{
   B(-4.8,14.06,yBase+0.34,6.4,0.24,0.92,wBright,stone)
   B(4.8,14.06,yBase+0.34,6.4,0.24,0.92,wBright,stone)
  }
  // 深凹连廊后的通透落地餐窗
  for(let i=0;i<6;i++){
   let wx=-16.0+i*6.4
   B(wx,12.06,yBase+0.45,5.7,0.22,3.15,fl===0?glBlue:glSash,fl===0?curtain:sash,lit(i,fl+4))
  }
 }
 // 三层连廊挑檐顶板（可积雪）
 B(0,13.20,13.35,47.4,2.45,0.36,wBright,cornice)
 B(0,13.20,13.71,47.48,2.52,0.10,copCol,roof)
 // 11根贯穿二三层的纤细白色外廊结构立柱与挑梁
 for(let i=0;i<=10;i++){
  let px=-19.0+i*3.80
  B(px,13.86,5.28,0.40,0.44,8.07,wBright,stone)
  B(px,13.00,9.02,0.32,1.95,0.30,wShade,cornice)
  B(px,13.00,13.12,0.32,1.95,0.30,wShade,cornice)
 }

 // 3. 四层退台前侧屋顶架空连廊花架（x:-18.8..19.2, z:6.2..11.2, y:13.35..16.5）
 // 将西侧四层楼与东侧三层屋顶露台串联为统一廊道
 for(let i=0;i<=7;i++){
  let px=-18.4+i*5.32
  B(px,10.65,13.45,0.40,0.42,3.00,wBright,stone)
  B(px,8.35,16.24,0.30,4.85,0.26,wBright,cornice)
 }
 B(0.2,10.65,16.25,38.4,0.52,0.36,wBright,cornice)
 B(0.2,10.65,16.61,38.5,0.58,0.10,copCol,roof)
 // 东侧三层屋顶退台护栏（x:10.8..19.2, z:11.6）
 B(15.0,11.60,13.52,8.4,0.22,0.95,wBright,stone)
 B(15.0,11.60,14.47,8.5,0.26,0.09,wDark,cornice)

 //
 // 三、南侧主入口门廊连廊与室外上二层宽楼梯（最远 z18.0）
 //
 // 1. 居中前挑二层入口连廊门厅（x:-7.6..7.6, z:14.0..16.6）
 B(0,15.30,5.08,15.4,2.65,0.40,wBright,cornice)
 B(0,15.30,5.48,15.0,2.30,0.14,rDeck,roof)
 // 门厅顶面透空玻璃/白栏护栏
 B(0,16.46,5.48,15.2,0.20,0.92,wBright,stone)
 B(0,16.46,6.40,15.3,0.26,0.10,wDark,cornice)
 for(let s of duo){
  B(s*7.50,15.30,5.48,0.20,2.40,0.92,wBright,stone)
  B(s*7.15,16.28,0.58,0.48,0.48,4.50,wBright,stone)
  B(s*3.40,16.28,0.58,0.44,0.44,4.50,wBright,stone)
  B(s*3.60,15.45,5.02,0.52,0.52,0.06,0xfff2cf,bulb,0.92)
 }
 B(0,15.10,0,15.4,2.20,0.58,0xd6d2c9,stone)
 for(let j=0;j<4;j++){
  B(0,16.38+j*0.44,0,15.4+j*0.24,0.46,0.48-j*0.11,j%2?0xcbc7be:0xd4d0c7,stone)
 }

 // 2. 东南侧直跑室外大楼梯（x:8.0..17.8, z:14.1..17.92，由地面直通二层外廊）
 // 楼梯起点低平台（x:16.4..17.8, y:0..0.58）
 B(17.10,16.00,0,1.50,3.60,0.58,0xd2cec5,stone)
 // 12级阶梯像素楼梯体与两侧扶手护板（从 x16.35 升至 x8.55, y0.58..5.08）
 for(let i=0;i<12;i++){
  let sx=16.10-i*0.64
  let sh=0.88+i*0.375
  B(sx,16.00,0,0.66,3.15,sh,i%2?0xd0ccc3:0xdad6ce,stone)
  // 外侧实体白栏板随阶梯攀升（最远 z17.78 < 18）
  B(sx,17.64,sh-0.18,0.68,0.22,1.02,wBright,stone)
  B(sx,17.64,sh+0.84,0.70,0.26,0.10,wDark,cornice)
 }
 // 二层楼梯顶部转角休息平台（无缝接二层连廊，x:7.6..8.9, z:14.1..17.75）
 B(8.25,15.92,4.76,1.45,3.55,0.42,wBright,cornice)
 B(8.25,17.64,5.18,1.50,0.22,0.96,wBright,stone)
 B(8.25,17.64,6.14,1.52,0.26,0.10,wDark,cornice)
 B(8.25,17.25,0,0.44,0.44,4.78,wPlinth,stone)
 B(12.20,17.25,0,0.44,0.44,2.80,wPlinth,stone)

 // 3. 西南侧宽阶梯露台与小挑廊（x:-17.4..-9.0, z:14.0..17.4，平衡入口立面）
 B(-13.2,15.10,0,8.4,2.20,0.58,0xd4d0c7,stone)
 for(let j=0;j<3;j++)B(-13.2,16.38+j*0.42,0,8.4,0.44,0.44-j*0.13,0xcac6be,stone)
 B(-13.2,15.20,4.85,8.6,2.20,0.32,wBright,cornice)
 B(-13.2,15.20,5.17,8.68,2.28,0.08,copCol,roof)
 for(let sx of [-17.1,-13.2,-9.3])B(sx,16.05,0.58,0.38,0.38,4.28,wBright,stone)

 //
 // 四、东西山墙（±x  ±23.5）与北立面后连廊（-z  -14.0）
 //
 // 1. 东西两侧对称端立面（深灰楼梯核+藏青竖玻璃+前段转角外廊）
 for(let s of duo){
  at(s*23.5,0,s*H,()=>{
   // 后段深灰楼梯核上的通高藏青竖玻璃窗井（位于局部 xs*8.8）
   let coreX=s*8.8
   B(coreX,0.08,1.20,3.20,0.22,14.60,glNavy,curtain,0.52)
   for(let fl=0;fl<4;fl++)B(coreX,0.18,4.80+fl*3.65,3.40,0.20,0.22,aluSil,cornice)
   // 前段转角红砖基座与二三层连廊窗带（位于局部 x-s*5.2）
   let wingX=-s*5.2
   B(wingX,0.10,1.25,13.6,0.22,2.70,glBlue,sash,0.48)
   B(wingX,0.18,4.90,17.8,0.42,0.32,wBright,cornice)
   for(let fl=0;fl<2;fl++){
    let fy=5.70+fl*4.18
    B(wingX,0.10,fy,14.2,0.22,2.85,glSash,sash,lit(fl,s>0?2:6))
    B(wingX,0.22,fy-0.55,17.8,0.46,0.28,wBright,cornice)
   }
   for(let k=-2;k<=2;k++)B(wingX+k*3.6,0.20,4.90,0.44,0.40,8.45,wBright,stone)
   // 东侧面向东门增加一个小雨棚次入口
   if(s>0){
    B(wingX,0.85,4.25,5.2,1.65,0.28,wBright,cornice)
    B(wingX,0.85,4.53,5.28,1.72,0.08,copCol,roof)
   }
  })
 }

 // 2. 北侧立面（-z  -14.0, 面对北片学生宿舍：北侧次入口+连续二三层外廊）
 at(0,-14.0,PI,()=>{
  // 北侧底层红砖腰带、厨房百叶与居中北门入口
  B(0,0.08,3.95,38.8,0.26,1.15,brkMain,fired)
  B(0,0.10,0.58,8.4,0.24,3.45,glBlue,curtain,0.74)
  B(0,0.92,4.15,9.6,1.90,0.32,wBright,cornice)
  B(0,0.92,4.47,9.68,1.98,0.08,copCol,roof)
  for(let j=0;j<2;j++)B(0,0.65+j*0.48,0,9.4,0.50,0.42-j*0.16,0xd0ccc3,stone)
  for(let s of duo){
   B(s*12.0,0.10,1.25,11.6,0.22,2.45,0x4c545c,screenWall)
   for(let j=0;j<2;j++)B(s*16.8,0.36,1.50+j*4.2,1.25,0.56,0.84,0xf0ede2,condenser)
  }
  // 北侧二三层连续外挑白灰连廊与窗带
  for(let fl=0;fl<2;fl++){
   let yBase=5.08+fl*4.18
   B(0,0.68,yBase,39.2,1.45,0.32,wBright,cornice)
   B(0,1.24,yBase+0.32,38.8,0.22,0.88,wBright,stone)
   B(0,1.25,yBase+1.20,38.9,0.26,0.09,wDark,cornice)
   for(let i=0;i<5;i++){
    let wx=-14.4+i*7.2
    B(wx,0.10,yBase+0.48,6.2,0.22,3.00,glSash,sash,lit(i,fl+7))
   }
  }
  for(let i=0;i<=6;i++)B(-18.6+i*6.2,1.12,5.20,0.40,0.42,8.15,wBright,stone)
  // 四层退台背面高窗带（z-12.4 对应此处 y:13.8..16.0, 退后1.6米）
  for(let i=0;i<4;i++){
   let wx=-6.5+i*6.4
   B(wx,-1.52,13.95,5.2,0.22,2.05,glSash,sash,lit(i,9))
  }
 })
}
// 独墅湖二期五六食堂：三边橘红挑空盒体+灰平屋面、白圆落地柱架空、玻璃圆柱楼梯间、东侧玻璃廊、中央跨桥大阶梯与灰白横条贴面
function d56Hall(){
 const orangeMain=0xc86a3b,orangeLit=0xd57745,orangeDeep=0xa9562e
 const stripeDark=0x606468,stripeLight=0xd8d5ce,wallLight=0xe3dfd6,wallMid=0xb8b5ad,coreDark=0x494c51
 const colWhite=0xdfd9d0,colBase=0x585c61,slabEdge=0xd6d2ca
 const glassCurtain=0x446878,glassDark=0x2c4856,glassSash=0x4b6c7c
 const mullionLight=0xd4d8da,mullionDark=0x525b61
 const roofGrey=0x9ea09c,roofDark=0x7f8386,fasciaMaroon=0x6d2b31,latticeBack=0x3f2d23,latticeBar=0xb97242

 // 1. 地面树障覆盖（主楼体、架空柱廊、东南露台翼与球场侧入口踏步；留空周边道路）
 cover(-1.5,0.4,33.2,31.2)
 cover(14.5,8.8,7.4,15.2)
 cover(11.6,-11.4,12.8,8.4)
 cover(0.8,17.2,9.8,3.4)

 // 局部辅助：4盒实体八棱圆柱（微偏y避免顶底共面闪烁）
 function cylCol(cx,cz,y,r,h,c,k=stone){
  const e=2*r*0.4142,d=2*r
  for(let i=0;i<4;i++){
   let eps=i*0.003
   B(cx,cz,y+eps,e,d,h-eps*2,c,k,0,i*PI/4)
  }
 }

 // 局部辅助：垂直金属栏杆（水平扶手+立杆）
 function railLine(x1,z1,x2,z2,y,h=1.02,posts=5,c=mullionDark){
  const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz),ang=Math.atan2(-dz,dx)
  const mx=(x1+x2)*.5,mz=(z1+z2)*.5
  B(mx,mz,y+h-.07,len,.08,.07,c,cornice,0,ang)
  B(mx,mz,y+h*.48,len,.05,.05,c,0,0,ang)
  for(let i=0;i<=posts;i++){
   let t=i/posts
   B(x1+dx*t,z1+dz*t,y,.06,.06,h-.05,c)
  }
 }

 //
 // 2. 一二层建筑主体核心与西北/北东翼 (y  0 .. 10.8)
 //

 // 2a. 西北两层低体块 (x  -18..-9.5, z  -15.5..+15.2, 向北出挑3.5m超出三层橘色体块)
 B(-13.75,-0.15,0,8.5,30.7,.55,wallMid,cornice)
 B(-13.75,-0.15,.55,8.5,30.7,9.85,wallLight,stone)
 // 西北出挑段屋面 (x  -18..-14.5, y  10.4..11.05)
 B(-16.25,-0.15,10.40,3.5,30.7,.22,roofGrey,roof)
 B(-17.78,-0.15,10.62,.44,30.7,.42,wallLight,cornice)
 B(-16.25,14.98,10.62,3.5,.44,.42,wallLight,cornice)
 B(-16.25,-15.28,10.62,3.5,.44,.42,wallLight,cornice)

 // 西北翼正面 (+z  15.2, 对应94.4左侧两层白灰建筑与退凹窗洞)
 B(-13.75,15.26,4.55,8.54,.24,.68,wallMid,cornice)
 B(-13.75,15.24,10.18,8.54,.20,.44,wallMid,cornice)
 // 一层深灰退凹底商/窗带与左下横条饰面
 B(-13.75,15.22,.55,8.46,.16,3.98,coreDark,stone)
 for(let i=0;i<3;i++){
  let wx=-16.4+i*2.65
  B(wx,15.28,1.15,1.85,.18,2.65,glassDark,sash,.28+i*.14)
  B(wx,15.26,6.05,2.05,.20,2.85,glassSash,sash,.36+((i*2)%3)*.16)
  B(wx,15.32,5.92,2.20,.26,.14,wallMid,cornice)
 }
 // 左侧底部三道灰白斜收短横条（呼应94.4最左角）
 for(let i=0;i<4;i++){
  B(-16.95+i*.32,15.33,.75+i*.82,2.1-i*.35,.10,.34,stripeLight,stone)
 }

 // 2b. 球场正面灰白横条斜阶特征墙体 (x  -9.5..-3.6, z  +10.0..+15.7, y  0..10.8)
 // 对应94.4中左最醒目的灰白横条+深灰斜角退让墙面
 B(-6.55,12.85,0,5.9,5.7,10.80,coreDark,stone)
 for(let i=0;i<11;i++){
  let sy=.45+i*.94
  // 顶部4条满宽，下方7条向右逐步斜收露出深灰底墙（形成94.4中的斜边横条构图）
  let frac=i>=7?1:0.34+(i/7)*0.66
  let bw=5.82*frac,bx=-9.46+bw*.5
  B(bx,15.75,sy,bw,.18,.44,stripeLight,stone)
  B(bx,15.73,sy+.46,bw,.14,.44,stripeDark,stone)
 }
 // 特征墙右侧深影竖缝收口（94.4中横条墙与右侧餐厅玻璃幕墙间的暗槽）
 B(-3.45,14.95,0,.38,1.50,10.80,0x33373c,stone)

 // 2c. 中央两层主楼芯体 (x  -9.5..+2.0, z  -15.5..+10.0 与球场侧退凹厅 x  -3.3..+5.2, z  +2.0..+14.7)
 B(-3.75,-2.75,0,11.5,25.5,10.80,wallLight,stone)
 // 球场侧退凹餐厅两层体块 (一层设可走前入口，二层为明窗立面)
 B(0.95,8.35,4.90,8.5,12.7,5.90,wallLight,stone)
 // 一层左右实体翼墙，中间 x  -1.6..+3.6 退凹至 z  12.6 形成球场侧敞开门厅
 B(-2.45,8.35,0,1.7,12.7,4.90,wallMid,stone)
 B(4.35,8.35,0,1.7,12.7,4.90,coreDark,stone)
 B(0.95,7.30,0,5.2,10.6,4.90,coreDark,stone)
 // 球场侧一层入口玻璃门面与雨篷檐口
 B(0.95,12.72,.72,4.9,.22,3.85,glassDark,curtain,.74)
 for(let mx of [-1.45,0.15,1.75,3.35])B(mx,12.86,.72,.12,.16,3.85,mullionLight)
 B(0.95,12.86,3.55,4.96,.18,.14,mullionLight)
 B(0.95,14.35,4.62,6.2,3.4,.28,wallMid,cornice)
 B(0.95,14.25,4.55,1.8,.42,.07,0xfff1cc,bulb,.85)
 // 球场侧二层连续白框窗带 (x  -3.0..+4.8, z  14.7)
 B(0.90,14.76,5.85,7.5,.22,3.55,glassSash,curtain,.52)
 for(let i=0;i<=4;i++)B(-2.85+i*1.875,14.88,5.75,.16,.24,3.75,mullionLight)
 B(0.90,14.86,5.68,7.9,.30,.24,wallLight,cornice)
 B(0.90,14.86,9.50,7.9,.30,.26,wallLight,cornice)

 // 球场侧入口宽踏步 (最前延至 z  18.6 < 19, 可走)
 B(0.95,14.50,0,7.2,3.4,.72,0xcac6be,stone)
 for(let j=0;j<4;j++){
  let tz=16.45+j*.56,th=.72*(1-(j+1)*.20)
  B(0.95,tz,0,7.2+j*.35,.58,th,j%2?0xc4c0b8:0xcfcac2,stone)
 }

 //
 // 3. 西南大悬挑架空区：深灰芯墙、七根白圆落地柱与玻璃圆柱楼梯间
 //

 // 3a. 架空区北侧内退深灰影墙 + 100.5左侧可见的灰白斜阶横条贴面 (x  +2.0, z  +2.2..+14.5)
 B(2.05,8.35,0,.36,12.2,10.80,coreDark,stone)
 // 内墙西段灰白斜阶横条 (呼应100.5左柱后方的斜向灰白条纹墙)
 for(let i=0;i<10;i++){
  let sy=.55+i*.96,frac=i>=6?1:0.28+(i/6)*0.72
  let bl=5.8*frac,bz=14.3-bl*.5
  B(2.28,bz,sy,.12,bl,.42,stripeLight,stone)
  B(2.26,bz,sy+.45,.10,bl,.40,stripeDark,stone)
 }
 // 架空内转角低台阶与坡道边缘（贴近核心墙，不挡架空通行）
 B(3.60,6.20,0,2.8,4.6,.36,0xc8c4bc,stone)
 B(3.60,8.90,0,2.8,.85,.18,0xc0bcb4,stone)

 // 3b. 七根白色落地圆柱 (y  0 .. 10.8, 支承巨大橘色挑梁盒子，柱间宽敞可走)
 const pillarPos=[
  [17.0,11.0], // 南侧近玻璃圆柱
  [17.0,6.7],  // 南侧中柱
  [17.0,2.4],  // 东南大转角柱 (100.5视觉焦点)
  [12.0,2.4],  // 玻璃廊下中柱
  [7.2,2.4],   // 玻璃廊下近阶梯柱
  [10.6,15.0], // 球场侧外柱 (94.4右侧架空可见)
  [6.4,15.0]   // 球场侧内柱
 ]
 for(let [px,pz] of pillarPos){
  cylCol(px,pz,0,.55,.36,colBase,stone)
  cylCol(px,pz,.36,.47,10.18,colWhite,stone)
  cylCol(px,pz,10.54,.53,.26,wallLight,cornice)
 }

 // 3c. 左侧玻璃圆柱楼梯间 (西南角 x  +14.8, z  +13.7, 半径2.32, y  0..10.8)
 const gx=14.8,gz=13.7,gr=2.28,gn=10
 // 中心支撑柱与内部螺旋阶梯平台（透玻璃可见层次）
 cylCol(gx,gz,0,.48,10.80,wallMid,stone)
 for(let k=0;k<10;k++){
  let ang=k*.72,sy=.65+k*.98
  let sx=gx+sin(ang)*1.28,sz=gz+cos(ang)*1.28
  B(sx,sz,sy,1.25,.82,.20,0xc6c3bc,stone,0,ang)
 }
 // 10段圆柱玻璃幕墙（底部南西侧留出入门洞）
 for(let i=0;i<gn;i++){
  let t=(i+.5)*TAU/gn,segW=2*gr*Math.tan(PI/gn)+.03
  let eps=(i%2)*.004
  let sx=gx+sin(t)*gr,sz=gz+cos(t)*gr
  let isDoor=(i===2)
  if(isDoor){
   // 玻璃圆柱底层入口门框与上方玻璃
   B(sx,sz,2.55+eps,segW,.16,8.20-eps*2,glassCurtain,curtain,.48,t)
   B(sx,sz,2.46,segW+.06,.24,.14,mullionLight,0,0,t)
  }else{
   B(sx,sz,.16+eps,segW,.16,10.58-eps*2,glassCurtain,curtain,.32+((i*3)%5)*.09,t)
  }
  // 竖向银色铝框立挺
  let tm=i*TAU/gn
  B(gx+sin(tm)*(gr+.05),gz+cos(tm)*(gr+.05),.12,.11,.18,10.64,mullionLight,0,0,tm)
 }
 // 4道横向圆环铝框带 + 底层压边圈（100.5中玻璃圆柱的清晰水平环箍）
 for(let ry of [2.65,5.25,7.85,10.52]){
  for(let i=0;i<gn;i++){
   let t=(i+.5)*TAU/gn,segW=2*(gr+.07)*Math.tan(PI/gn)+.03,eps=(i%2)*.004
   B(gx+sin(t)*(gr+.06),gz+cos(t)*(gr+.06),ry+eps,segW,.18,.18-eps,mullionLight,cornice,0,t)
  }
 }
 // 底部微凸环基
 cylCol(gx,gz,0,2.34,.14,0x8c9094,stone)

 //
 // 4. 中央挑空大阶梯入二层、二层露台与五六食堂入口立面 (100.5中右部)
 //

 // 4a. 南向庭院后壁：一层第五食堂入口 + 二层第六食堂入口与白框横窗带 (x  +2.0, z  -7.5..+2.0)
 // 一层深凹入口墙面 (x  +1.0, z  -7.5..+2.0, y  0..4.9, 留出1.0m门廊纵深可走)
 B(1.05,-2.75,0,.30,9.5,4.90,0x2a3036)
 B(1.22,-2.75,.06,.24,8.6,4.02,glassDark,curtain,.78)
 for(let i=0;i<=4;i++)B(1.36,-7.05+i*2.15,.06,.14,.14,4.02,mullionLight)
 B(1.36,-2.75,2.75,.14,8.6,.12,mullionLight)
 // 一层门头暗红横板 (对应100.5第五食堂门牌色块，不刻字)
 B(2.12,-3.40,4.05,.24,7.6,.82,fasciaMaroon,cornice)

 // 二层第六食堂入口与连续高窗带 (x  +2.0, z  -7.5..+2.0, y  5.0..12.1)
 B(1.55,-2.75,5.00,.30,9.5,3.45,0x2c333a)
 B(1.74,-2.75,5.05,.24,8.8,2.80,glassDark,curtain,.82)
 for(let i=0;i<=5;i++)B(1.88,-7.15+i*1.76,5.05,.13,.14,2.80,mullionLight)
 // 二层门头暗红招牌横带 (对应100.5第六食堂横条，不刻字)
 B(2.14,-2.75,7.72,.26,9.2,.76,fasciaMaroon,cornice)
 // 二层上部明亮白框横窗带 (y  8.50..10.65)
 B(1.92,-2.75,8.52,.28,9.4,2.10,glassSash,curtain,.66)
 for(let i=0;i<=6;i++)B(2.10,-7.45+i*1.56,8.50,.14,.14,2.14,mullionLight)
 B(2.10,-2.75,9.56,.14,9.4,.12,mullionLight)
 // 窗带上方灰色混凝土压檐带 (y  10.65..12.05, 衔接后退的三层橘色墙体)
 B(2.05,-2.75,10.65,.62,9.8,1.40,wallMid,stone)
 B(2.22,-2.75,11.96,.38,9.9,.18,0x9fa3a6,cornice)

 // 4b. 二层室外入口平台与挑板 (y  4.68..5.00, 下方架空通向五食堂)
 B(5.30,-5.10,4.68,6.6,5.0,.34,slabEdge,cornice)
 B(3.55,-0.30,4.68,3.1,4.6,.34,slabEdge,cornice)
 // 平台下两根浅灰方柱（位于边缘不挡五食堂主通道）
 B(8.15,-7.20,0,.44,.44,4.68,colWhite,stone)
 B(8.15,-2.90,0,.44,.44,4.68,colWhite,stone)
 // 二层平台前沿栏杆
 railLine(8.48,-7.45,8.48,-2.75,5.02,1.02,4)
 railLine(5.00,-2.70,5.00,1.90,5.02,1.02,4)

 // 4c. 中央大阶梯入二层 (从架空区 z  +4.4 爬升至二层露台 z  -2.8, x  +5.1..+8.5)
 // 下段6级落地踏步，上段6级凌空跨桥踏步（桥下留空可步入五食堂）
 const stCount=12,stZ0=4.4,stZ1=-2.8,stDz=(stZ0-stZ1)/stCount,stDh=5.0/stCount
 for(let i=0;i<stCount;i++){
  let tz=stZ0-(i+.5)*stDz,topY=(i+1)*stDh
  let col=i%2?0xc8c4bc:0xd5d1c8
  if(i<5){
   B(6.80,tz,0,3.4,stDz+.04,topY,col,stone)
  }else{
   let slabH=.56
   B(6.80,tz,topY-slabH,3.4,stDz+.06,slabH,col,stone)
  }
 }
 // 大阶梯两侧阶梯状白色侧梁与栏杆立柱
 for(let s of duo){
  let rx=6.80+s*1.74
  for(let i=0;i<6;i++){
   let bz=stZ0-(i*2+1)*stDz,by=i*2*stDh
   B(rx,bz,max(0,by-.18),.14,stDz*2+.08,.48,slabEdge,cornice)
   B(rx,bz,by+.30,.07,.07,1.02,mullionDark)
  }
  // 阶梯顶部扶手分段斜升
  for(let i=0;i<6;i++){
   let bz=stZ0-(i*2+1)*stDz,by=(i*2+1)*stDh+.95
   B(rx,bz,by,.08,stDz*2+.06,.07,mullionDark)
  }
 }
 // 跨桥阶梯中段双柱支承
 for(let s of duo)B(6.80+s*1.52,-1.65,0,.32,.32,3.75,colWhite,stone)

 //
 // 5. 东南两层灰白横条露台翼与东南角橘色竖筒 (100.5右侧 + 14.7最右下角)
 //

 // 5a. 一层内收深灰基座 (x  +8.6..+16.8, z  -15.3..-8.4, y  0..4.68)
 B(12.70,-11.85,0,8.2,6.9,4.68,coreDark,stone)
 B(12.70,-8.35,1.85,5.8,.16,1.35,glassDark,sash,.34)
 // 东侧靠南竖向橘色转角楼体 (对应14.7最右下角的橘色竖块)
 B(15.85,-14.05,0,3.3,2.9,11.60,orangeMain,fired)
 B(15.85,-14.05,11.60,3.38,2.98,.20,orangeLit,roof)
 B(17.54,-14.05,2.20,.14,1.15,7.40,glassDark,curtain,.40)

 // 5b. 二层外挑露台白灰厚挑板与金属栏杆 (x  +6.6..+17.5, z  -15.5..-7.5, y  4.68..5.42)
 B(12.05,-11.50,4.68,10.9,8.0,.74,slabEdge,cornice)
 // 露台西沿与南沿栏杆（呼应100.5右下角前景露台）
 railLine(6.75,-7.62,17.35,-7.62,5.42,1.02,8)
 railLine(17.35,-7.62,17.35,-12.50,5.42,1.02,4)

 // 5c. 二层灰白横条贴面餐厅翼 (x  +7.6..+15.6, z  -15.5..-9.8, y  5.42..11.30)
 B(11.60,-12.65,5.42,8.0,5.7,5.88,stripeDark,stone)
 B(11.60,-12.65,11.30,7.6,5.3,.22,roofGrey,roof)
 // 屋面四周女儿墙压顶
 B(11.60,-9.95,11.30,8.08,.36,.48,stripeDark,cornice)
 B(15.42,-12.65,11.30,.36,5.7,.48,stripeDark,cornice)
 B(7.78,-12.65,11.30,.36,5.7,.48,stripeDark,cornice)
 // 西面与南面标志性粗灰白横条贴面 (6道交替)
 for(let i=0;i<6;i++){
  let sy=5.55+i*.94
  // 西面 (+z  -9.8, 面对庭院与阶梯) 左侧竖带+窗间墙
  B(9.05,-9.76,sy,2.85,.14,.42,stripeLight,stone)
  B(14.95,-9.76,sy,1.25,.14,.42,stripeLight,stone)
  // 南面 (+x  +15.6) 连续横条
  B(15.65,-11.20,sy,.14,2.85,.42,stripeLight,stone)
 }
 // 二层西面大窗 (100.5最右侧明窗)
 B(12.35,-9.74,6.25,3.8,.20,3.85,glassSash,curtain,.58)
 for(let mx of [10.45,11.72,12.98,14.25])B(mx,-9.62,6.25,.14,.16,3.85,mullionLight)
 B(12.35,-9.62,8.85,3.86,.16,.14,mullionLight)

 //
 // 6. 三层标志性橘色大悬挑盒体与三边围合门形上层 (y  10.8..19.1)
 //

 // 6a. 西南大悬挑橘色大梁盒子 (x  +2.0..+18.0, z  +1.8..+16.2, y  10.8..18.6)
 // 底板与架空吊顶 (带嵌入式暖光筒灯)
 B(10.00,9.00,10.80,16.0,14.4,.58,orangeDeep,cornice)
 B(10.00,9.00,10.76,14.8,13.2,.08,0x6e6a66)
 for(let lx of [6.5,13.5])for(let lz of [5.8,11.8])B(lx,lz,10.71,.52,.52,.05,0xfff2cf,bulb,.85)

 // 悬挑盒子内芯楼板与背腔（保证玻璃廊透视纵深，绝不空洞）
 B(9.20,9.20,11.38,14.2,12.2,6.68,0x353e46)
 // 屋面灰平顶与橘色四周女儿墙压顶 (总高 19.05m)
 B(10.00,9.00,18.06,15.6,14.0,.46,roofGrey,roof)
 B(10.00,16.02,18.46,16.06,.42,.58,orangeLit,cornice)
 B(10.00,1.98,18.46,16.06,.42,.58,orangeLit,cornice)
 B(17.82,9.00,18.46,.42,14.4,.58,orangeLit,cornice)
 B(10.00,16.02,19.04,16.12,.48,.10,0xdc8856,roof)
 B(17.82,9.00,19.04,.48,14.46,.10,0xdc8856,roof)

 // 南向实墙 (+x  17.4..18.0, 对应100.5左侧巨大的实面橘色盒子 + 左上镂空花格方窗)
 // 洞口位置：z  +12.5..+14.9, y  13.0..16.5
 B(17.70,15.55,11.38,.62,1.30,7.08,orangeMain,fired) // 左角竖墙
 B(17.70,7.15,11.38,.62,10.70,7.08,orangeMain,fired) // 右侧大片实墙
 B(17.70,13.70,16.50,.62,2.40,1.96,orangeMain,fired) // 洞口上过梁
 B(17.70,13.70,11.38,.62,2.40,1.62,orangeMain,fired) // 洞口下窗台墙
 // 南墙装饰横缝线脚（增强大块面砖石尺度感）
 for(let ly of [13.2,15.8])B(18.02,7.15,ly,.04,10.6,.07,orangeDeep)
 // 方形镂空花格窗框与退凹镂空装饰格 (z  +12.5..+14.9, y  13.0..16.5)
 B(17.42,13.70,13.00,.24,2.40,3.50,latticeBack)
 B(17.78,13.70,13.00,.24,2.46,.14,orangeDeep,cornice)
 B(17.78,13.70,16.38,.24,2.46,.14,orangeDeep,cornice)
 B(17.78,14.88,13.00,.24,.14,3.50,orangeDeep,cornice)
 B(17.78,12.52,13.00,.24,.14,3.50,orangeDeep,cornice)
 // 窗格内中式几何镂空条纹（纵横+错步花格）
 for(let gz2 of [13.05,13.70,14.35])B(17.64,gz2,13.14,.14,.10,3.24,latticeBar)
 for(let gy of [13.75,14.55,15.40])B(17.64,13.70,gy,.14,2.24,.10,latticeBar)
 for(let k=0;k<4;k++)B(17.68,12.88+k*.54,13.55+k*.68,.12,.42,.42,orangeLit)

 // 东向玻璃廊立面 (z  +1.8, x  +2.0..+18.0, 对应100.5橘色盒子右侧通透玻璃幕墙)
 // 橘色上下挑框与左右收口墙垛
 B(10.00,1.98,17.92,16.0,.46,.62,orangeMain,cornice)
 B(10.00,1.98,11.36,16.0,.46,.52,orangeMain,cornice)
 B(17.70,1.98,11.88,.62,.46,6.04,orangeMain,fired)
 B(2.35,1.98,11.88,.70,.46,6.04,orangeMain,fired)
 // 退凹玻璃幕墙 (z  +2.15, 分上下两段并配9根竖向亮铝立挺)
 B(10.02,2.16,11.88,14.6,.24,2.92,glassCurtain,curtain,.58)
 B(10.02,2.16,14.96,14.6,.24,2.94,glassCurtain,curtain,.42)
 B(10.02,2.02,14.78,14.7,.28,.18,mullionDark,cornice)
 for(let i=0;i<=8;i++){
  let mx=2.72+i*1.825
  B(mx,2.00,11.88,.14,.32,6.04,mullionLight)
 }
 // 玻璃廊底部细微开启扇暗示（呼应100.5下排微倾外开窗）
 for(let ox of [4.55,10.02,13.68])B(ox,1.88,12.55,.95,.18,.68,0x6a8a98,pane,.4)

 // 6b. 球场正面长条橘色门形框 (x  -14.5..+18.0, z  +16.2, y  10.8..18.6, 对应94.4上部橘色长框)
 // 北段体块 (x  -14.5..+2.0, z  +1.8..+16.2, y  10.8..18.5)
 B(-6.25,8.80,10.80,16.5,14.0,7.26,orangeMain,fired)
 B(-6.25,8.80,18.06,16.1,13.6,.46,roofGrey,roof)
 B(-6.25,16.02,18.46,16.5,.42,.58,orangeLit,cornice)
 B(-6.25,16.02,19.04,16.5,.48,.10,0xdc8856,roof)
 B(-14.30,8.80,18.46,.42,14.6,.58,orangeLit,cornice)
 B(-14.30,8.80,19.04,.48,14.6,.10,0xdc8856,roof)

 // 西向正面 (+z  16.2) 贯通门形长窗框：右侧大实墙 (x  +11.2..+18.0) + 左侧实墙 (x  -14.5..-11.6) + 上下大梁 + 退凹长窗
 B(14.60,15.96,10.80,6.8,.52,7.68,orangeMain,fired)
 B(-13.05,15.96,10.80,2.9,.52,7.68,orangeMain,fired)
 B(-0.20,15.96,16.55,22.8,.52,1.92,orangeMain,cornice)
 B(-0.20,15.96,10.80,22.8,.52,1.42,orangeMain,cornice)
 // 长条退凹水平带形窗 (x  -11.6..+11.2, y  12.22..16.55, 退凹至 z  15.65)
 B(-0.20,15.65,12.22,22.8,.28,4.32,glassCurtain,curtain,.48)
 for(let i=0;i<=8;i++){
  let mx=-11.55+i*2.84
  B(mx,15.80,12.22,i%4===0?.34:.14,.32,4.32,i%4===0?orangeDeep:mullionLight)
 }
 B(-0.20,15.80,14.35,22.8,.22,.14,mullionLight)

 // 6c. 北东侧三层橘色围合翼 + 东侧短回折翼 (完成14.7俯视的橘色三边门形围合+灰屋面)
 // 北东翼主体 (x  -14.5..+2.0, z  -15.5..+1.8, y  10.8..18.4)
 B(-6.25,-6.85,10.80,16.5,17.3,7.26,orangeMain,fired)
 B(-6.25,-6.85,18.06,15.9,16.7,.42,roofGrey,roof)
 // 北东翼四周橘色女儿墙压顶
 B(-14.30,-6.85,18.42,.42,17.3,.56,orangeLit,cornice)
 B(-6.25,-15.30,18.42,16.5,.42,.56,orangeLit,cornice)
 B(1.80,-6.85,18.42,.42,17.3,.56,orangeLit,cornice)
 B(-14.30,-6.85,18.98,.48,17.3,.10,0xdc8856,roof)
 B(-6.25,-15.30,18.98,16.5,.48,.10,0xdc8856,roof)
 B(1.80,-6.85,18.98,.48,17.3,.10,0xdc8856,roof)

 // 面对南向庭院的三层橘色墙面上的两扇白色框方窗 (100.5右上背景清晰可见)
 for(let wz of [-3.4,-8.6]){
  B(2.04,wz,13.65,.18,2.25,2.45,glassSash,sash,.44)
  B(2.08,wz,13.55,.22,2.42,.14,wallLight,cornice)
  B(2.08,wz,16.10,.22,2.42,.14,wallLight,cornice)
 }

 // 东侧短回折橘色翼 (x  +2.0..+7.6, z  -15.5..-10.6, y  10.8..17.6, 与东南低翼阶梯衔接)
 B(4.80,-13.05,10.80,5.6,4.9,6.40,orangeMain,fired)
 B(4.80,-13.05,17.20,5.1,4.4,.34,roofGrey,roof)
 B(7.42,-13.05,17.50,.36,4.9,.46,orangeLit,cornice)
 B(4.80,-15.32,17.50,5.6,.36,.46,orangeLit,cornice)
 B(4.80,-10.78,17.50,5.6,.36,.46,orangeLit,cornice)
 B(4.80,-10.56,12.60,3.2,.20,2.80,glassSash,sash,.36)

 //
 //
 // 西翼屋面扁平采光带与低矮机电盒
 B(-2.5,8.8,18.52,11.6,3.4,.52,wallMid,cornice)
 B(-2.5,8.8,19.04,10.8,2.7,.18,glassCurtain,curtain,.26)
 // 北东翼屋面排烟百叶机房 (总高 20.0m)
 B(-7.6,-7.2,18.48,7.2,5.6,1.36,roofDark,screenWall)
 B(-7.6,-7.2,19.84,7.5,5.9,.18,roofGrey,roof)
 B(-1.6,-9.8,18.48,3.6,3.2,.88,wallMid,cornice)
 B(-1.6,-9.8,19.36,3.8,3.4,.14,roofGrey,roof)

 //
 // 8. 北侧 (-x) 与东侧 (-z) 立面完整细部 (360度环视完整)
 //

 // 8a. 北立面 (x  -18.0 一二层, x  -14.5 三层橘色退台)
 at(-18.0,-0.15,-H,()=>{
  // 水平腰线
  B(0,.14,4.55,30.7,.24,.44,wallMid,cornice)
  B(0,.14,9.95,30.7,.22,.38,wallMid,cornice)
  // 二层4段节奏窗带 + 一层厨房百叶与采光窗
  for(let i=0;i<4;i++){
   let ux=-10.2+i*6.8
   B(ux,.12,6.05,5.2,.20,2.75,glassSash,sash,.28+((i*2)%3)*.18)
   B(ux,.18,5.92,5.4,.26,.14,wallMid,cornice)
   if(i<3)B(ux,.12,1.45,4.8,.20,2.40,i===0?0x4c565e:glassDark,i===0?screenWall:sash,.34)
  }
  // 北东侧后勤小门与小雨篷
  B(10.8,.12,.10,2.8,.22,3.15,0x49535c,screenWall)
  B(10.8,.75,3.30,3.8,1.45,.26,wallMid,cornice)
  B(10.8,.75,3.56,3.88,1.52,.08,roofGrey,roof)
  // 外机排列
  for(let j=0;j<2;j++)B(-13.2,.32,1.6+j*3.6,1.25,.56,.84,0xede9de,condenser)
 })
 // 北立面三层退台橘色墙连续窗带 (x  -14.5)
 at(-14.5,0.2,-H,()=>{
  for(let i=0;i<3;i++){
   let ux=-9.6+i*9.6
   B(ux,.12,12.80,7.2,.22,3.20,glassSash,curtain,.32+(i%2)*.18)
   B(ux,.20,12.66,7.5,.28,.16,orangeDeep,cornice)
   B(ux,.20,16.02,7.5,.28,.16,orangeDeep,cornice)
  }
 })

 // 8b. 东立面 (z  -15.5, 面向东侧校园道路)
 at(0,-15.5,PI,()=>{
  // 一二层水平腰线 (覆盖 x  -18..+7.6，与东南露台翼自然衔接)
  B(5.2,.14,4.55,25.6,.24,.44,wallMid,cornice)
  B(5.2,.14,10.20,25.6,.22,.36,wallMid,cornice)
  // 一层后勤百叶与二层窗带
  for(let i=0;i<4;i++){
   let ux=-4.5+i*6.4
   B(ux,.12,6.05,4.9,.20,2.80,glassSash,sash,.26+(i%3)*.16)
   B(ux,.12,1.45,4.6,.20,2.45,i%2?0x4d5760:glassDark,i%2?screenWall:sash,.30)
  }
  // 东南翼东立面灰白横条呼应 (x  +7.6..+14.2 -> 在PI旋转后对应 ux  -14.2..-7.6)
  for(let i=0;i<6;i++){
   B(-10.9,.14,5.55+i*.94,6.4,.14,.42,stripeLight,stone)
  }
  // 三层东向橘色长窗带 (对应 x  -14.5..+7.5 -> ux  -7.5..+14.5)
  for(let i=0;i<3;i++){
   let ux=-3.2+i*6.8
   B(ux,.12,12.80,5.2,.22,3.10,glassSash,curtain,.30+((i+1)%3)*.15)
   B(ux,.20,12.66,5.5,.28,.16,orangeDeep,cornice)
  }
  // 东立面后勤外机
  for(let j=0;j<2;j++)B(14.8,.32,1.5+j*3.6,1.25,.56,.84,0xede9de,condenser)
 })
}

// White practice rooms follow two different arcs. The narrower paths
// are individual paving slabs with grass visible between them.
function pianoGarden(){
 reserve(-185,18.44,35,52)
 rect(-185,20.7,39.7,52.8,'#96be68',0,11.9)
 function dogleg(x,z,a,id){
  at(x,z,a,()=>{
   cover(0,0,6.61,5.98)
   B(0,0,0,6.39,5.64,.48,0x7c7d73,18)
   B(0,0,.46,6.55,5.71,3.84,0xf5f5ee,stone)
   for(let s of duo){
    for(let j=0;j<5;j++) B(s*3.26,0,4.29+j*.391,.23,5.68-j*1.12,.414,0xf9f8ed)
    B(3.19*s,2.93,.44,.19,.19,3.91,0xfffefa)
    B(3.34*s,1.13,1.68,.19,1.5,1.96,0x263647,sash,(id*.196)%.99)
   }
   B(-1.55,2.92,.39,1.38,.21,2.91,0xe5e4da,12)
   B(-1.55,3.04,1.54,.88,.061,1.26,0x395059,14,.42)
   B(-1.12,3.098,1.41,.129,.114,.147,0x736450)
   B(1.34,2.92,1.35,2.05,.18,1.92,0x303f47,14,id*.31)
   B(1.34,2.99,1.14,2.27,.31,.24,0xffffff,6)
   hip(7.28,6.58,4.37,1.82,id%3?0x515660:0x636569,.02,6)
   B(0,0,6.31,7.12,.69,.31,0x666875,5)
   for(let j=0;j<2;j++)B(-1.55,3.19+j*.49,0,2.12,.53,.33-j*.14,0xc6c3b5,stone)
  })
 }
 for(let k=0;k<2;k++){
  let x=-195+k*15
  for(let i=0;i<6;i++){
   let t=i/5
   dogleg(x+sin(t*PI)*6,-.51+i*8.46,H-.4*cos(t*PI),i+k*6)
  }
  for(let i=0;i<33;i++){
   let t=i/32
   rect(x+5.17+sin(PI*t)*6,-3.42+47*t,1.42,1.16,'#dde0cf',.375*cos(PI*t),.09)
  }
 }
}
function architectureStudios(){
 const basalt=0x71777d,ledge=0xdbdede,gl=0x344e60,wood=0xb76f41
 // Two masonry perimeters enclose the much thinner circulation decks.
 function studio(w,d,porch,reverse=false){
  cover(0,0,w,d)
  const c=reverse?0xa8aca8:basalt,h=20.76
  B(0,-1.48,0,w,d-3,h,c,fired)
  B(0,0,.02,w+.26,d+.23,.51,0x999b94,stone)
  for(let u of duo){
   B(u*(w*.5-3.49),d*.5-1.61,0,7.06,3.41,h,c,fired)
   B(u*(w*.5-3.91),d*.5+.132,1.01,u>0?1.24:.58,.154,h-2.14,gl,curtain,.94)
   at(w*u*.5,-1.32,u*H,()=>{
    for(let k=0;k<5;k++){
     if(reverse)B(0,.14,1.15+k*4.01,d-4,.23,2.52,gl,15,.49)
     else lineOf(6,d-4,(x,dx,i)=>B(x,.11,1.27+k*4.01,dx*.69,.23,2.39,gl,14,.29+i*.136))
    }
   })
  }
  for(let k=0;k<5;k++){
   B(0,d*.5-3.02,.52+k*4,w-13.65,.31,3.78,gl,curtain,.29+(k%3)*.19)
   B(0,d*.5-1.51,k*4+.31,w-13.77,3.32,.32,ledge,6)
   B(0,-d*.5,1.35+k*4,w-3.12,.31,2.46,gl,sash,k*.158)
   B(0,-d*.5-.11,.97+k*4,w-2.4,.36,.29,0xb8bcb7,6)
   if(k>0)B(0,d*.5-.41,k*4+.63,w-14,.17,.77,0x5a6f76,15,.038)
  }
  if(porch)lineOf(11,(w-14)*.77,(x,dx,i)=>{
   B(x+(w-14)*.108,d*.5-.67,.62,.32,1.28,19.49,i%3===2?0x9a5b33:wood,6)
   B(x+(w-14)*.108+.16,d*.5-.47,.62,.11,.41,19.49,0xdf9e68,6)
  })
  B(0,d*.5-1.53,19.95,w,3.59,.84,c,fired)
  terrace(w,d,h,c,0xa1a4a2,1)
 }
 // Open to the west. The north-west corner stays low to keep the lawn clear.
 at(22,1,-H,()=>studio(45,17,true))
 at(-10,20,PI,()=>studio(45,13,false,true))
 at(2,-6,PI,()=>{
  cover(0,0,37.7,12.34)
  B(-3.68,0,.13,29.19,10,8.88,gl,curtain,.27)
  B(0,0,8.99,37,12.18,8.11,0xcdccc3,stone)
  for(let s of duo){
   at(0,6.08*s,s>0?0:PI,()=>{
    for(let k=0;k<2;k++)lineOf(13,34.31,(x,d,i)=>B(x,.064,9.87+k*3.79,1.23,.27,2.43,gl,sash,i*.152))
    for(let i of [-15.3,-10.3,10.3,15.3])B(i,-.68,0,.66,.69,9.24,0xf1e8d9,stone)
   })
  }
  terrace(37.29,12.16,17.16,0xcccac0,0x898f92)
 })
}
function sportsBlock(){
 const redwall=0xa6503b,white=0xf2eee2,glass=0x344957
 cover(0,0,48,41)
 B(0,-1.2,0,48,38.6,17.08,redwall,fired)
 B(0,1,0,48.72,39.64,.98,0xb5b0a5,stone)
 for(let s of duo){
  at(23.99*s,-.5,s*H,()=>{
   lineOf(10,37,(x,dx,i)=>{
    B(x,.32,1.34,2.09,.73,14.83,glass,curtain,.35+i*.082)
    B(x-1.54,.56,.13,.67,1.61,16.51,redwall,fired)
    B(x,.54,5.01,dx,.87,.28,white,6)
   })
  })
 }
 B(0,-20.58,1.36,45,.31,3.27,glass,curtain,.33)
 lineOf(15,45,(x,dx,i)=>B(x,-20.55,6.14,dx*.66,.44,9.4,glass,15,.34+i*.059))
 B(-6.52,18.28,1,32.4,.38,15,glass,curtain,.52)
 for(let k of [8.03,12.07,16.08]){
  B(-6.81,19.07,k,34.1,4.11,.56,white,6)
  if(k<15)B(-6.81,20.59,k+.56,33.3,.19,.98,0x435766,15,.24)
 }
 for(let x of [-23,10.47]){
  B(x,19.33,0,2.94,4.52,17.19,white,12)
 }
 B(-9,18.97,0,12.39,.72,6.04,glass,15,.78)
 B(-9,20.35,5.18,14.81,3.91,.57,0x9babae,6)
 at(-9,19.25,0,()=>steps(14.1,4.62,1.07,6))
 lettering(10.52,21.63,10.64,'公共体育馆',9.88,1.52,0x766757,true,false,true)
 B(17.54,18.35,.96,11.51,.54,15.4,0x81402e,fired)
 for(let i=0;i<4;i++){
  let y=(i%2)*2.36+5
  B(14.52+i*2.12,19.27,y,.95,2.32,11.42-y+5.09,i===2?0xc9c1ae:white,6)
 }
 B(17.86,19.11,.13,12.22,3.51,6.2,redwall,fired)
 B(23.58,18.92,0,1.69,4.32,16.88,redwall,fired)
 B(17.92,18.71,15.98,12.12,4.54,1.12,redwall,fired)
 terrace(48.48,41.7,17.11,white,0x9c9a95)
 for(let s of duo){
  lineOf(6,33,(x,dx)=>B(x,15.72*s,17.47,4.38,4.81,1.18,0x676d75,18))
  B(0,s*6.43,17.42,39.41,3.34,.59,0x7091a0,15,.32)
 }
}
// 独墅湖二期唐仲英医学研究院。保留手绘图的三个楼体和圆形报告厅。
function southBlock(){
 // 蓝灰幕墙、暖白基座/窗框与浅银金属折面配色
 const podiumStone=0xebe6db,podiumTrim=0xf4f0e6,podiumPlinth=0xc7c4bc,soffitCol=0x7c848c
 const silverBright=0xe5e9ed,silverMain=0xd2d8de,silverMid=0xb8c1ca,silverDark=0x8d98a4
 const saucerTop=0xdce2e7,saucerCap=0xeaeef2,roofDeck=0x8a9299
 const glassBlue=0x4b6476,glassMid=0x3a5263,glassDark=0x283946,glassSilver=0x637d8e
 const trimDark=0x34424d,warmLight=0xfff2cf

 // 确定性夜窗亮灯参数 (0.15..0.85)，杜绝随机波动
 const nv=(a,b,s=0)=>.15+(abs(a*7+b*13+s*5)%13)*.058

 // 局部辅助：闭合多边形环形（奇偶 y 微偏防共面闪烁）
 function cylRing(rIn,rOut,y,h,c,k=0,n=20,vFn=null){
  const rMid=(rIn+rOut)*.5,thick=rOut-rIn
  const segW=2*rOut*Math.tan(PI/n)+.028
  for(let i=0;i<n;i++){
   let t=TAU*(i+.5)/n,eps=(i%2)*.004
   let v=vFn?vFn(i):0
   B(sin(t)*rMid,cos(t)*rMid,y+eps,segW,thick,h-eps*2,c,k,v,t)
  }
 }

 // 局部辅助：四角银色折面收边（两级退台金属折边，微偏防共面闪烁）
 function cornerFolds(hw,hd,y0,h){
  for(let sx of duo)for(let sz of duo){
   B(sx*(hw-.28),sz*(hd-.14),y0,.62,.32,h,silverBright,cornice)
   B(sx*(hw-.14),sz*(hd-.40),y0+.01,.30,.64,h-.02,silverMain,cornice)
  }
 }

 // 局部辅助：屋面百叶机电间（含可积雪压顶）
 function roofPlant(x,z,y,w,d,h){
  B(x,z,y,w,d,h,silverMid,stone)
  for(let s of duo)B(x,z+s*(d*.5+.04),y+.24,w*.78,.12,h-.48,0x49535c,screenWall)
  B(x,z,y+h,w+.24,d+.24,.16,silverBright,roof)
 }

 // 局部辅助：双层挑空暖白柱廊基座立面（以当前局部 +z 为外立面）
 function podiumColonnade(span,distZ,podH,bays,withCorners,isPortal,seed){
  const pierW=1.08,pierD=1.32,pierH=podH-1.83
  const step=(span-pierW)/bays
  for(let i=withCorners?0:1;i<=(withCorners?bays:bays-1);i++){
   let px=-span*.5+pierW*.5+i*step
   B(px,distZ-pierD*.5,.45,pierW,pierD,pierH,podiumStone,stone)
  }
  // 柱廊顶棚阴影板与退凹双层蓝灰幕墙（侧向缩短避开转角重叠）
  B(0,distZ-.78,podH-1.56,withCorners?span-1.2:span-3.0,1.32,.17,soffitCol,cornice)
  const gN=bays>=7?5:3,gSpan=span-2.8,gW=gSpan/gN
  for(let i=0;i<gN;i++){
   let gx=-gSpan*.5+(i+.5)*gW
   B(gx,distZ-1.46,.45,gW-.08,.24,pierH,glassDark,curtain,nv(i,seed,3))
  }
  // 夹层水平铝横梁（突出双层挑空尺度）
  B(0,distZ-1.32,.45+pierH*.54,gSpan,.16,.24,silverMain,wall)
  if(isPortal){
   // 中央退凹入口玻璃门框与吊顶筒灯（不超出底座范围）
   const ew=min(9.6,step*1.65)
   B(0,distZ-1.26,3.55,ew+.4,.28,.24,podiumTrim,cornice)
   for(let s of duo)B(s*ew*.48,distZ-1.26,.45,.24,.28,3.10,podiumTrim,wall)
   B(0,distZ-1.28,.45,ew-.32,.20,3.08,0x22333f,curtain,.76)
   const lN=bays>=7?5:3
   for(let i=0;i<lN;i++){
    let lx=(i-(lN-1)*.5)*step
    B(lx,distZ-.76,podH-1.62,.42,.42,.06,warmLight,bulb,.9)
   }
  }
 }

 // 局部辅助：屋面平顶与四周可积雪女儿墙压顶
 function flatParapet(w,d,topY,parH){
  B(0,0,topY,w-.64,d-.64,.24,roofDeck,roof)
  for(let s of duo){
   B(0,s*(d*.5-.26),topY,w,.52,parH,silverMain,cornice)
   B(0,s*(d*.5-.26),topY+parH,w+.12,.58,.14,silverBright,roof)
   B(s*(w*.5-.26),0,topY,.52,d-1.04,parH,silverMain,cornice)
   B(s*(w*.5-.26),0,topY+parH,.58,d-1.04,.14,silverBright,roof)
  }
 }

 // 1. 中段13层银色幕墙主楼 (8, 5) w58 d23 高<49m
 at(8,5,.06,()=>{
  const w=58,d=23,hw=w*.5,hd=d*.5
  const podH=8.85,flH=3.26,upperFloors=15,topY=podH+flH*upperFloors
  const upH=topY-podH,parH=1.08,spanY=(upH-.94)/4

  cover(0,0,w,d)
  // 底座与挑空门廊核心
  B(0,0,0,w+.16,d+.16,.45,podiumPlinth,stone)
  B(0,0,.45,w-3.1,d-3.1,podH-1.80,0x2d3a45,stone)
  // 挑空门廊上部暖白转换大梁与檐口
  B(0,0,podH-1.38,w,d,1.38,podiumStone,stone)
  B(0,0,podH-.22,w+.24,d+.24,.24,podiumTrim,cornice)
  // 四面双层挑空柱廊
  at(0,0,0,()=>podiumColonnade(w,hd,podH,9,true,true,1))
  at(0,0,PI,()=>podiumColonnade(w,hd,podH,9,true,true,2))
  at(0,0,H,()=>podiumColonnade(d,hw,podH,3,false,false,3))
  at(0,0,-H,()=>podiumColonnade(d,hw,podH,3,false,false,4))

  // 上部15层实心结构内芯（避免幕墙缝隙透光）
  B(0,0,podH,w-1.4,d-1.4,upH,0x313e49,wall)

  // 南北主长立面（参照 f1_119.4：西侧深窗带+暖白嵌带、中段高密银色竖肋、东侧大面银蓝幕墙）
  for(let side of duo)at(0,0,side>0?0:PI,()=>{
   const zGlass=hd-.48,zSpan=hd-.34,zFin=hd-.18
   // 顶部与底部浅银水平框线（止于四角折面内侧，避免转角共面）
   B(0,hd-.16,topY-.58,w-1.24,.34,.58,silverBright,cornice)
   B(0,hd-.18,podH+.02,w-1.24,.38,.36,silverBright,cornice)

   // A段（西端）：蓝灰窗格 + 下段两层暖白横框亮点（南北两面保持东西方位一致）
   const aX=side*-24.6,aW=6.8
   for(let t=0;t<4;t++){
    let ty=podH+.42+t*spanY,th=spanY-.19
    B(aX,zGlass,ty,aW,.24,th,glassMid,curtain,nv(t,side,11))
   }
   for(let j of [1,4,7,9])B(aX,zSpan,podH+j*flH-.12,aW,.28,.32,silverMain,cornice)
   // 西段低区暖白两层突出横框（呼应航拍左下亮白条带）
   B(aX,zFin+.02,podH+flH*1.05,aW,.34,.36,podiumTrim,cornice)
   B(aX,zFin+.02,podH+flH*2.85,aW,.34,.36,podiumTrim,cornice)
   B(aX,zSpan+.06,podH+flH*1.41,aW-.2,.26,flH*1.44,podiumTrim,sash,nv(2,side,17))
   // A/B 分隔浅银竖框柱
   B(side*-20.84,zFin,podH+.38,.68,.44,upH-.96,silverBright,cornice)

   // B段（中段主体，宽36m）：高密度银/暖白竖肋 + 水平层间银带 + 蓝灰幕墙
   const bLeft=-20.4,bSpan=36.0,bMid=side*-2.4
   for(let t=0;t<4;t++){
    let ty=podH+.42+t*spanY,th=spanY-.19
    for(let k=0;k<3;k++){
     let bx=side*(bLeft+(k+.5)*(bSpan/3))
     B(bx,zGlass,ty,bSpan/3-.06,.24,th,glassBlue,curtain,nv(k+t*3,side,23))
    }
   }
   // 15层水平银灰层间窗槛带
   for(let j=0;j<upperFloors;j++){
    B(bMid,zSpan,podH+.44+j*flH,bSpan,.28,.40,j%3===0?silverMain:silverMid,cornice)
   }
   // 23道高密浅银/暖白通高竖向遮阳肋（塑造航拍中细密金属竖纹与近景阴影）
   const finN=23
   for(let i=0;i<finN;i++){
    let fx=side*(bLeft+.45+i*((bSpan-.90)/(finN-1)))
    B(fx,zFin,podH+.38,.26,.44,upH-.96,i%2?silverBright:podiumTrim,wall)
   }
   // B/C 分隔银色竖框柱
   B(side*16.00,zFin,podH+.38,.68,.44,upH-.96,silverBright,cornice)

   // C段（东端，宽11.6m）：通透银蓝反光幕墙翼
   const cX=side*22.3,cW=11.6
   for(let t=0;t<4;t++){
    let ty=podH+.42+t*spanY,th=spanY-.19
    B(cX,zGlass+.12,ty,cW,.24,th,glassSilver,curtain,nv(t,side,31))
   }
   for(let t=1;t<4;t++)B(cX,zSpan+.10,podH+.24+t*spanY,cW,.28,.34,silverBright,cornice)
   for(let k=0;k<4;k++){
    let mx=side*(17.4+k*3.26)
    B(mx,zFin+.02,podH+.38,.20,.36,upH-.96,silverBright,wall)
   }
  })

  // 东西短山墙立面：四分段深色玻璃幕墙带 + 三道退凹阴影银线（f1_119.4 核心特征）
  for(let side of duo)at(0,0,side>0?H:-H,()=>{
   const segs=[0,1,2,3].map(t=>[podH+.27+t*spanY,spanY-.78])
   // 4段深灰蓝幕墙体块（收于四角银色折面内侧）
   for(let i=0;i<4;i++){
    let [sy,sh]=segs[i]
    for(let s of duo)B(s*5.35,hw-.34,sy,10.60,.28,sh,glassDark,curtain,nv(i*2+(s>0?1:0),side,41))
    // 段内细微水平暗条增强层次
    B(0,hw-.19,sy+sh*.50,d-1.6,.16,.18,trimDark,wall)
   }
   // 三道深凹横缝 + 细锐银色金属挑边（把侧面清晰切为四段）
   for(let gy of segs.slice(0,3).map(([y,h])=>y+h)){
    B(0,hw-.56,gy,d-1.6,.40,.78,0x1c2730,wall)
    B(0,hw-.14,gy+.62,d-1.5,.28,.16,silverMid,cornice)
    B(0,hw-.14,gy,d-1.5,.28,.14,silverDark,cornice)
   }
   // 侧面三根通高深银竖挺
   for(let mx of [-6.4,0,6.4])B(mx,hw-.17,podH+.30,.22,.28,upH-.86,silverDark,wall)
   // 顶部银白压冠
   B(0,hw-.16,topY-.54,d-1.5,.34,.54,silverBright,cornice)
  })

  // 四角银色折面与屋顶结构
  cornerFolds(hw,hd,podH+.05,upH+parH-.05)
  flatParapet(w,d,topY,parH)
  roofPlant(-14.5,-1.2,topY+.22,12.4,8.6,2.24)
  roofPlant(15.2,-1.0,topY+.22,11.0,8.2,2.14)
  B(0,2.2,topY+.22,14.6,3.4,.52,silverMid,cornice)
  B(0,2.2,topY+.74,13.6,2.6,.14,glassSilver,curtain,.32)
 })

 // 银色圆顶的报告厅，通高一层
 at(-36,9,0,()=>{
  cover(0,0,21.6,21.6)
  // 1. 深灰圆台基座 (y 0..0.45, R 9.85)
  cylRing(8.75,9.85,0,.45,podiumPlinth,stone,20)
  // 2. 一层深灰水平玻璃圆筒 (y 0.45..3.65, R 9.42)
  cylRing(7.80,8.96,.45,3.20,0x202c36,wall,12)
  cylRing(9.05,9.42,.45,3.20,glassDark,curtain,20,i=>nv(i,1,51))
  cylRing(9.43,9.54,2.52,.14,silverDark,wall,20)
  // 8根细竖向深色结构挺
  for(let i=0;i<8;i++){
   let a=TAU*i/8
   B(sin(a)*9.50,cos(a)*9.50,.45,.20,.16,3.20,trimDark,wall,0,a)
  }
  // 南偏东圆厅主入口门框（收在挑檐内侧，保持飞碟纯粹轮廓）
  at(0,0,.35,()=>{
   B(0,9.56,3.12,4.4,.44,.22,silverMain,cornice)
   for(let s of duo)B(s*2.05,9.54,.45,.22,.40,2.67,silverMain,wall)
   B(0,9.44,.45,3.88,.24,2.67,0x223645,curtain,.82)
  })

  // 3. 中层挑出银色飞碟腰环 + 檐下暖光筒灯 (y 3.65..4.60, 最大外径 R 10.75)
  cylRing(8.00,10.45,3.65,.30,silverDark,cornice,20)
  cylRing(9.05,10.75,3.95,.65,silverBright,cornice,20)
  for(let i=0;i<8;i++){
   let a=TAU*(i+.5)/8
   B(sin(a)*9.82,cos(a)*9.82,3.59,.44,.44,.06,warmLight,bulb,.92,a)
  }

  // 4. 二层退凹深灰水平玻璃环带 (y 4.60..6.14, R 9.56，形成鲜明飞碟阴影腰槽)
  cylRing(8.10,9.16,4.60,1.54,0x1e2a33,wall,12)
  cylRing(9.22,9.56,4.60,1.54,glassDark,curtain,20,i=>nv(i,2,57))

  // 5. 上层光滑浅银色飞碟穹顶屋盖 (y 6.14..8.12，六级缓弧同心环 + 中心盖)
  cylRing(8.10,10.68,6.14,.24,silverMid,cornice,20)
  cylRing(9.00,10.82,6.38,.34,silverBright,cornice,20)
  cylRing(7.80,10.22,6.72,.34,saucerTop,roof,20)
  cylRing(6.40,9.05,7.06,.30,silverBright,roof,20)
  cylRing(4.40,7.35,7.36,.28,saucerCap,roof,16)
  cylRing(2.10,5.20,7.64,.26,0xedf0f3,roof,12)
  disc(0,0,7.90,2.78,.22,0xf3f6f8,roof,8)
 })

 // 西侧楼体，底部两层与上部六层
 at(-63,-1,.04,()=>{
  const w=29,d=37,hw=w*.5,hd=d*.5
  const podH=7.85,flH=3.50,upF=6,topY=podH+flH*upF
  const upH=topY-podH,parH=.98,spanY=(upH-.44)/3

  cover(0,0,w,d)
  B(0,0,0,w+.16,d+.16,.45,podiumPlinth,stone)
  B(0,0,.45,w-3.0,d-3.0,podH-1.78,0x2c3944,stone)
  B(0,0,podH-1.36,w,d,1.36,podiumStone,stone)
  B(0,0,podH-.20,w+.22,d+.22,.22,podiumTrim,cornice)

  // 四面双层挑空柱廊（南面与东面面向圆厅设主入口）
  at(0,0,0,()=>podiumColonnade(w,hd,podH,5,true,true,5))
  at(0,0,PI,()=>podiumColonnade(w,hd,podH,5,true,false,6))
  at(0,0,H,()=>podiumColonnade(d,hw,podH,6,false,true,7))
  at(0,0,-H,()=>podiumColonnade(d,hw,podH,6,false,false,8))

  // 上部6层结构内芯
  B(0,0,podH,w-1.3,d-1.3,upH,0x303e49,wall)

  // 东西长立面（参照 f1_119.4 右侧附楼：宽银灰水平实带交替深蓝灰长窗 + 端头竖格幕墙）
  for(let side of duo)at(0,0,side>0?H:-H,()=>{
   const zG=hw-.44,zSp=hw-.26,zF=hw-.16
   const rDir=side>0?-1:1
   const rCenter=rDir*6.0,rLen=23.2
   for(let j=0;j<upF;j++){
    let fy=podH+j*flH
    // 蓝灰水平窗带
    for(let k of duo)B(rCenter+k*(rLen*.25),zG,fy+.20,rLen*.5-.05,.24,1.98,glassDark,curtain,nv(j*2+(k>0?1:0),side,61))
    // 宽银灰铝板层间实带
    B(rCenter,zSp,fy+2.18,rLen,.34,1.32,j===upF-1?silverBright:silverMain,cornice)
   }
   // 中部两道细暗色嵌槽（复刻航拍附楼条带细节）
   for(let j of [1,3])B(rCenter,zSp+.16,podH+j*flH+2.68,rLen-1.6,.08,.24,0x665c5c,wall)

   // 分隔竖向银色立柱
   B(-rDir*6.05,zF,podH+.10,.68,.42,upH-.12,silverBright,cornice)

   // 端头竖格蓝灰幕墙翼（占 11.0m）
   const vCenter=-rDir*12.1,vLen=11.0
   for(let t=0;t<3;t++){
    let ty=podH+.22+t*spanY
    B(vCenter,zG+.10,ty,vLen,.24,spanY-.22,glassBlue,curtain,nv(t,side,67))
   }
   for(let t=1;t<3;t++)B(vCenter,zSp+.06,podH+.12+t*spanY,vLen,.28,.28,podiumTrim,cornice)
   for(let i=0;i<5;i++){
    let vx=vCenter-vLen*.5+.55+i*((vLen-1.1)/4)
    B(vx,zF,podH+.12,.22,.38,upH-.20,i%2?podiumTrim:silverBright,wall)
   }
  })

  // 南北短立面（与双层基座形成四分段深色玻璃节奏 + 暖白/银竖框）
  for(let side of duo)at(0,0,side>0?0:PI,()=>{
   const segs=[0,1,2].map(t=>[podH+.2+t*spanY,spanY-.57])
   B(0,hd-.16,topY-.48,w-1.24,.34,.48,silverBright,cornice)
   B(0,hd-.18,podH+.02,w-1.24,.36,.28,silverBright,cornice)
   for(let i=0;i<3;i++){
    let [sy,sh]=segs[i]
    for(let s of duo)B(s*6.45,hd-.36,sy,12.80,.26,sh,glassBlue,curtain,nv(i*2+(s>0?1:0),side,71))
   }
   for(let gy of segs.slice(0,2).map(([y,h])=>y+h)){
    B(0,hd-.54,gy,w-1.8,.38,.57,0x1e2a34,wall)
    B(0,hd-.14,gy+.42,w-1.4,.28,.16,silverBright,cornice)
    B(0,hd-.14,gy,w-1.4,.28,.14,silverMid,cornice)
   }
   for(let i=0;i<5;i++){
    let mx=-11.2+i*5.6
    B(mx,hd-.18,podH+.32,.26,.34,upH-.82,i%2?podiumTrim:silverBright,wall)
   }
  })

  cornerFolds(hw,hd,podH+.04,upH+parH-.04)
  flatParapet(w,d,topY,parH)
  roofPlant(-2.8,-5.4,topY+.22,10.2,8.4,1.76)
  roofPlant(4.6,6.8,topY+.22,6.4,5.4,1.32)
 })

 // 4. 东端8层玻璃附楼 (68, -2) w28 d34
 at(68,-2,0,()=>{
  const w=28,d=34,hw=w*.5,hd=d*.5
  const podH=8.05,flH=3.50,upF=6,topY=podH+flH*upF // 29.05m
  const upH=topY-podH,parH=1.02 // 压顶 30.21m，机电间顶 31.95m

  cover(0,0,w,d)
  B(0,0,0,w+.16,d+.16,.45,podiumPlinth,stone)
  B(0,0,.45,w-3.0,d-3.0,podH-1.78,0x2c3944,stone)
  B(0,0,podH-1.36,w,d,1.36,podiumStone,stone)
  B(0,0,podH-.20,w+.22,d+.22,.22,podiumTrim,cornice)

  // 四面双层挑空柱廊（南面与西面面向主楼设主入口）
  at(0,0,0,()=>podiumColonnade(w,hd,podH,5,true,true,9))
  at(0,0,PI,()=>podiumColonnade(w,hd,podH,5,true,false,10))
  at(0,0,-H,()=>podiumColonnade(d,hw,podH,5,false,true,11))
  at(0,0,H,()=>podiumColonnade(d,hw,podH,5,false,false,12))

  // 上部6层实心内芯
  B(0,0,podH,w-1.3,d-1.3,upH,0x303e49,wall)

  // 东西长立面（北段6层银灰水平条带 + 南段临街通高银框竖格玻璃幕墙）
  for(let side of duo)at(0,0,side>0?H:-H,()=>{
   const zG=hw-.44,zSp=hw-.26,zF=hw-.16
   const rDir=side>0?1:-1
   const rCenter=rDir*5.4,rLen=21.2
   for(let j=0;j<upF;j++){
    let fy=podH+j*flH
    for(let k of duo)B(rCenter+k*(rLen*.25),zG,fy+.20,rLen*.5-.05,.24,1.98,glassDark,curtain,nv(j*2+(k>0?1:0),side,81))
    B(rCenter,zSp,fy+2.18,rLen,.34,1.32,j===upF-1?silverBright:silverMain,cornice)
   }
   for(let j of [1,4])B(rCenter,zSp+.16,podH+j*flH+2.68,rLen-1.6,.08,.24,0x645b5c,wall)

   B(-rDir*5.65,zF,podH+.10,.68,.42,upH-.12,silverBright,cornice)

   const vCenter=-rDir*11.1,vLen=9.8
   for(let t=0;t<3;t++){
    let ty=podH+.22+t*6.88
    B(vCenter,zG+.10,ty,vLen,.24,6.64,glassSilver,curtain,nv(t,side,87))
   }
   for(let t=1;t<3;t++)B(vCenter,zSp+.06,podH+.12+t*6.88,vLen,.28,.28,podiumTrim,cornice)
   for(let i=0;i<5;i++){
    let vx=vCenter-vLen*.5+.50+i*((vLen-1.0)/4)
    B(vx,zF,podH+.12,.22,.38,upH-.20,i%2?podiumTrim:silverBright,wall)
   }
  })

  // 南北短立面（四段式深色幕墙韵律 + 浅银折面框 + 暖白竖挺）
  for(let side of duo)at(0,0,side>0?0:PI,()=>{
   const segs=[[8.25,6.48],[15.32,6.48],[22.39,6.16]]
   B(0,hd-.16,topY-.48,w-1.24,.34,.48,silverBright,cornice)
   B(0,hd-.18,podH+.02,w-1.24,.36,.28,silverBright,cornice)
   for(let i=0;i<3;i++){
    let [sy,sh]=segs[i]
    for(let s of duo)B(s*6.20,hd-.36,sy,12.30,.26,sh,glassMid,curtain,nv(i*2+(s>0?1:0),side,91))
   }
   for(let gy of [14.73,21.80]){
    B(0,hd-.54,gy,w-1.8,.38,.59,0x1c2731,wall)
    B(0,hd-.14,gy+.44,w-1.4,.28,.16,silverBright,cornice)
    B(0,hd-.14,gy,w-1.4,.28,.14,silverMid,cornice)
   }
   for(let i=0;i<5;i++){
    let mx=-10.8+i*5.4
    B(mx,hd-.18,podH+.32,.26,.34,upH-.82,i%2?podiumTrim:silverBright,wall)
   }
  })

  cornerFolds(hw,hd,podH+.04,upH+parH-.04)
  flatParapet(w,d,topY,parH)
  roofPlant(2.4,-4.8,topY+.22,9.8,8.0,1.88)
  B(-3.4,5.2,topY+.22,8.4,3.2,.48,silverMid,cornice)
  B(-3.4,5.2,topY+.70,7.6,2.4,.14,glassSilver,curtain,.36)
 })
}

// 独墅湖一期四座修缮过的学生宿舍。底层青砖、乳白横梁、开敞栏杆。
function renovatedHall(w,d,f,no){
 const beam=0xf4f3ee,grey=0xbebdb7,dark=0x565c60,glass=0x395061,metal=0xa5adb1
 const F=3.55,h=.44+F*f,front=d*.5-1.76
 const count=10,span=w-.56,m=Number(no)
 cover(0,0,w,d)
 B(0,-.81,0,w,d-1.92,3.89,dark,fired)
 B(0,-.81,3.87,w,d-1.92,h-3.87,0xe3e5e1,stone)
 for(let j=0;j<f;j++){
  const y=.42+j*F
  B(0,d*.5-.95,y-.18,w+.22,2.38,.45,beam,6)
  lineOf(count,span,(x,dx,i)=>{
   const tint=((j*5+i+m)%15)/15
   if(!j&&i===4||!j&&i===5)return
   B(x-.67,front+.073,y+.22,1.24,.22,2.63,glass,sash,tint)
   B(x+.69,front+.092,y+1.07,1.05,.21,1.54,0x4c6471,sash,tint)
   if(j){
    B(x,d*.5-.15,y+.29,dx-.39,.085,1.09,metal,25)
    B(x,d*.5-.15,y+1.38,dx-.28,.093,.092,0x838e93,6)
    if((j+i)%6===0)B(x+1.36,d*.5-.69,y+2.42,1.12,.81,.71,0xd6d7d2,condenser)
   }
  })
  B(0,-d*.5+.052,y+.96,w-2,.28,1.87,glass,sash,.12+j/9)
  lineOf(count,w-1,(x,dx,i)=>{
   B(x,-d*.5-.14,y+.12,1.88,.23,3.31,j?grey:dark,j?stone:fired)
   if(i%2===0)B(x,-d*.5-.31,y+.49,1.34,.72,.86,0xdddcd3,condenser)
  })
  B(0,-d*.5-.1,y-.12,w+.17,.42,.22,beam,6)
 }
 for(let i=0;i<=count;i++){
  const x=(i/count-.5)*span
  if(i!==5)B(x,d*.5-.95,.27,.54,1.94,3.55,dark,fired)
  B(x,d*.5-.92,3.89,.51,1.89,h-3.88,0xc2c2bd,stone)
 }
 for(let s of duo)at(s*w*.5,0,s*H,()=>{
  B(0,.01,.23,d-.32,.18,h-.29,0x676868,fired)
  B(-d*.21,.127,1.27,1.19,.15,h-2.37,glass,curtain,.44)
  for(let k=1;k<f;k++)B(0,.11,k*F+.39,d+.12,.38,.28,beam,6)
  wallSign(d*.13,.28,h*.647,'独'+no,4.42,1.74,0x364e5a,milk,false)
 })
 B(0,d/2-.78,.26,8.28,.46,3.49,0x36505c,curtain,.81)
 B(0,d/2-.47,.23,3.43,.25,2.82,0x536b79,sash,.32)
 B(0,d/2+.65,3.45,8.57,3.31,.31,beam,6)
 B(0,d/2+1.83,3.29,7.62,.15,.128,0xffe1b2,4,.63)
 at(0,d/2-.15,0,()=>steps(8.39,2.18,.42,3,0xc0b9af))
 B(0,0,h-.2,w+.57,d+.62,.51,beam,6)
 at(0,0,H,()=>gable(d+.24,w,h+.29,2.26,0xe0dfd8,0x5e6469,0x8a9394,6))
}
// 独墅湖二期药学院：西侧封闭、朝东开口的五层 C 形庭院教学楼
function pharmacyCourt(){
 const brickGrey=0xb4bbc0,brickLight=0xc2c8cd,brickDeep=0x969ea5
 const bandOrange=0xc26c48,bandDark=0xa65839,plinthCol=0x7c848a
 const frameCol=0xe1e5e6,louverCol=0xd6dbd9,spandrelCol=0x9cb3bb
 const glassWin=0x4b6878,glassDeep=0x2c4756,pipeWhite=0xeff2f0
 const roofDeck=0x8d949a,parapetCap=0xcfd5d9,pathCol=0xcaccc6

 // 地面覆盖以排除随机树林，院内大片草坪留空供后续绿化
 cover(-8.5,-17,57.4,12.4)
 cover(0,17,74.4,12.4)
 cover(-31,0,12.4,22.4)
 cover(0,24.0,13.6,2.4)
 cover(0,9.8,9.6,2.6)
 cover(-24.2,0,2.2,6.4)
 cover(-6,-10.2,6.4,2.2)
 cover(14.5,-7.8,9.0,1.2)
 cover(24.5,7.8,11.0,1.2)
 cover(-15.5,7.6,7.6,1.2)
 soft(2.0,0,50.0,2.8,0,.22)
 soft(0,4.8,3.4,7.4,0,.22)
 soft(-6,-5.4,2.8,8.6,0,.22)

 // 局部辅助：阶梯式女儿墙与可积雪压顶（8 段首尾齐平无重叠）
 function parapetRing(y,h,t,c,k){
  let h2=t*.5
  B(-37+h2,0,y,t,46,h,c,k)
  B(-8.5+h2,-23+h2,y,57-t,t,h,c,k)
  B(20-h2,-17+h2,y,t,12-t,h,c,k)
  B(-2.5-h2,-11-h2,y,45-t,t,h,c,k)
  B(-25-h2,0,y,t,22+t*2,h,c,k)
  B(6-h2,11+h2,y,62-t,t,h,c,k)
  B(37-h2,17-h2,y,t,12-t,h,c,k)
  B(h2,23-h2,y,74-t,t,h,c,k)
 }

 // 局部辅助：横向阅览窗（灰白窗框 + 浅铝窗棂 + 单/双侧百叶）
 function hReadWin(u,y,w,h,leftL,rightL,v){
  let lw=leftL?.95:0,rw=rightL?.95:0
  let gw=w-lw-rw,gx=u+(lw-rw)*.5
  B(u,.06,y-.10,w+.24,.14,h+.20,frameCol,cornice)
  B(gx,.13,y,gw,.12,h,glassWin,sash,v)
  if(leftL)B(u-w*.5+lw*.5,.14,y,lw,.14,h,louverCol,screenWall)
  if(rightL)B(u+w*.5-rw*.5,.14,y,rw,.14,h,louverCol,screenWall)
 }

 // 局部辅助：窄细白色落水管（在一楼橘红砖带上方石线脚处向外折弯）
 function downspout(x,z,jx,jz){
  B(x,z,4.94,.15,.15,15.78,pipeWhite,cornice)
  B(x+jx*.5,z+jz*.5,4.86,abs(jx)+.16,abs(jz)+.16,.14,pipeWhite,cornice)
  B(x+jx,z+jz,.45,.15,.15,4.44,pipeWhite,cornice)
 }

 // 1. 三翼主体结构（北翼长57、南翼长74、西翼连接，翼宽12，互不重叠）
 const wings=[[-8.5,-17,57,12,57.44,12.44],[0,17,74,12,74.44,12.44],[-31,0,12,22,12.44,21.56]]
 for(let [cx,cz,w,d,bw,bd] of wings){
  B(cx,cz,0,w,d,.45,plinthCol,stone)
  B(cx,cz,.45,w,d,3.15,brickGrey,fired)
  // 一楼顶部橘红色水平贴砖带与底缘滴水阴影、顶缘浅石压条
  B(cx,cz,3.50,bw,bd,.10,bandDark,cornice)
  B(cx,cz,3.60,bw,bd,1.15,bandOrange,fired)
  B(cx,cz,4.75,bw,bd,.11,frameCol,cornice)
  // 二至五层浅青灰砖主体与屋面板
  B(cx,cz,4.86,w,d,15.89,brickGrey,fired)
  B(cx,cz,20.75,w-.4,d-.4,.25,roofDeck,roof)
  // 顶层檐口出挑线脚（与下层砖带同宽，三翼交接零重叠）
  B(cx,cz,20.68,bw,bd,.36,brickLight,cornice)
 }

 // 2. 规整阶梯压边女儿墙与屋面少数设备（总高控制在 21~23）
 parapetRing(21.04,.68,.48,brickGrey,fired)
 parapetRing(21.72,.20,.60,parapetCap,roof)
 // 入口上方与翼端规整阶梯抬高女儿墙（坐落于 y21.92 压顶之上，无穿插）
 B(0,22.70,21.92,18.0,.50,.38,brickLight,fired)
 B(0,22.70,22.30,18.2,.60,.16,parapetCap,roof)
 B(0,22.70,22.46,10.2,.50,.28,brickLight,fired)
 B(0,22.70,22.74,10.4,.60,.14,parapetCap,roof)
 for(let [ex,ez] of [[19.70,-17],[36.70,17]]){
  B(ex,ez,21.92,.50,8.4,.38,brickLight,fired)
  B(ex,ez,22.30,.60,8.6,.16,parapetCap,roof)
 }
 for(let sz of [-14.5,14.5]){
  B(-36.70,sz,21.92,.50,9.6,.38,brickLight,fired)
  B(-36.70,sz,22.30,.60,9.8,.16,parapetCap,roof)
 }
 // 屋顶两座低矮楼梯间出屋面与少数百叶设备罩
 for(let [px,pz,pw,pd,ph] of [[-30.5,-17,7.2,5.4,1.72],[18.5,16.6,7.2,5.2,1.68]]){
  B(px,pz,21.00,pw,pd,ph,brickLight,stone)
  B(px,pz,21.00+ph,pw+.4,pd+.4,.18,parapetCap,roof)
  B(px,pz+pd*.5+.04,21.35,pw*.62,.12,ph*.58,ink,screenWall)
 }
 for(let [hx,hz,hw,hd] of [[2.5,-17,6.2,4.2],[-16.5,17,6.6,4.2]]){
  B(hx,hz,21.00,hw,hd,1.15,brickDeep,screenWall)
  B(hx,hz,22.15,hw+.2,hd+.2,.14,parapetCap,roof)
 }
 B(-31,2.5,21.00,3.2,3.6,.95,brickLight,cornice)
 B(11.5,-17,21.00,3.4,2.8,.88,brickLight,cornice)

 // 3. 内院西翼立面（x-25 朝东：大面积浅青灰砖面 + 错落横向阅览窗与百叶）
 at(-25,0,H,()=>{
  // 一层院门两侧横窗
  hReadWin(6.4,1.10,4.2,2.05,false,true,.48)
  hReadWin(-6.4,1.10,4.2,2.05,true,false,.35)
  // 二至五层错落横向阅览窗（复现内院实拍左墙开窗韵律）
  hReadWin(5.4,5.48,4.6,1.52,true,false,.62)
  hReadWin(-5.8,5.48,4.4,1.52,false,true,.28)
  hReadWin(1.6,9.55,5.6,1.52,true,true,.74)
  hReadWin(-6.9,9.55,3.8,1.52,false,true,.42)
  hReadWin(6.3,13.55,4.8,1.52,false,true,.55)
  hReadWin(-2.1,13.55,5.2,1.52,true,true,.31)
  hReadWin(3.5,17.55,5.0,1.52,true,false,.68)
  hReadWin(-5.5,17.55,4.8,1.52,true,true,.24)
 })

 // 4. 内院北翼立面（z-11 朝南，长45：高连排分格窗、竖向白百叶与三层出挑砖带）
 at(-2.5,-11,0,()=>{
  // 三层底部出挑浅青灰砖挑檐与底面阴影，四五层浅线脚
  B(.21,.21,8.38,45.42,.42,.60,brickLight,fired)
  B(.21,.19,8.30,45.38,.38,.08,brickDeep,cornice)
  B(0,.10,12.50,44.8,.20,.26,brickLight,cornice)
  B(0,.10,16.50,44.8,.20,.26,brickLight,cornice)
  // 一层窗带（留出 x-6 即 u-3.5 的院内次入口）
  for(let [ux,uw,lv] of [[-17.2,6.2,-1],[-10.6,5.4,1],[4.8,8.6,-1],[15.2,8.4,1]]){
   B(ux,.07,1.05,uw,.14,2.25,glassWin,sash,.32+abs(ux)*.02)
   B(ux+lv*(uw*.5+.42),.10,1.05,.82,.18,2.25,louverCol,screenWall)
  }
  // 二至五层连排分格高窗 + 底部淡蓝灰裙板 + 灰白横框（拼缝隐藏在砖垛后）
  const ys=[4.88,9.02,12.82,16.82],hs=[3.38,3.38,3.55,3.55]
  for(let f=0;f<4;f++){
   for(let s=0;s<3;s++){
    B(-14.6+s*14.6,.06,ys[f],14.6,.12,hs[f],glassWin,sash,.18+((f*5+s*7)%9)*.08)
   }
   B(0,.08,ys[f],43.8,.14,.86,spandrelCol,cornice)
   B(0,.10,ys[f]+.86,44.0,.16,.12,frameCol,cornice)
  }
  // 竖向浅青灰砖垛与紧邻的通高竖向白色百叶
  for(let px of [-21.9,-14.6,-7.3,0,7.3,14.6,21.9]){
   B(px,.12,4.86,1.12,.24,15.82,brickGrey,fired)
   if(px<20)B(px+.95,.10,4.86,.78,.18,15.82,louverCol,screenWall)
  }
  B(-14.6,.36,10.2,1.15,.48,.78,0xeeece2,condenser)
  B(7.3,.36,14.2,1.15,.48,.78,0xeeece2,condenser)
 })

 // 5. 内院南翼立面（z+11 朝北，长62：高连排分格窗、竖向白百叶与三层出挑砖带）
 at(6,11,PI,()=>{
  B(-.21,.21,8.38,62.42,.42,.60,brickLight,fired)
  B(-.21,.19,8.30,62.38,.38,.08,brickDeep,cornice)
  B(0,.10,12.50,61.8,.20,.26,brickLight,cornice)
  B(0,.10,16.50,61.8,.20,.26,brickLight,cornice)
  // 一层窗带（留出 world x0 即 u+6 的内院主入口）
  for(let [ux,uw,lv] of [[25.4,6.4,-1],[16.4,7.2,1],[-3.8,7.4,-1],[-14.2,8.4,1],[-24.8,7.6,-1]]){
   B(ux,.07,1.05,uw,.14,2.25,glassWin,sash,.26+abs(ux)*.015)
   B(ux+lv*(uw*.5+.42),.10,1.05,.82,.18,2.25,louverCol,screenWall)
  }
  const ys=[4.88,9.02,12.82,16.82],hs=[3.38,3.38,3.55,3.55]
  for(let f=0;f<4;f++){
   for(let s=0;s<4;s++){
    B(-22.5+s*15.0,.06,ys[f],15.0,.12,hs[f],glassWin,sash,.16+((f*7+s*5+2)%9)*.08)
   }
   B(0,.08,ys[f],60.0,.14,.86,spandrelCol,cornice)
   B(0,.10,ys[f]+.86,60.2,.16,.12,frameCol,cornice)
  }
  for(let px of [-30.0,-22.5,-15.0,-7.5,0,7.5,15.0,22.5,30.0]){
   B(px,.12,4.86,1.12,.24,15.82,brickGrey,fired)
   if(px<29)B(px+.95,.10,4.86,.78,.18,15.82,louverCol,screenWall)
  }
  B(-15.0,.36,10.2,1.15,.48,.78,0xeeece2,condenser)
  B(22.5,.36,14.2,1.15,.48,.78,0xeeece2,condenser)
 })

 // 内院阴角与檐下窄细白色落水管（紧贴内角砖缝，避开三层挑檐）
 downspout(-24.88,-10.42,.24,0)
 downspout(-24.88,10.42,.24,0)
 downspout(19.35,-10.88,0,.24)
 downspout(36.35,10.88,0,-.24)

 // 6. 南侧主外立面（z+23 朝南，长74：居中主入口大厅幕墙 + 两侧连排分格窗）
 at(0,23,0,()=>{
  B(.21,.21,8.38,74.42,.42,.60,brickLight,fired)
  B(.21,.19,8.30,74.38,.38,.08,brickDeep,cornice)
  B(0,.10,12.50,73.6,.20,.26,brickLight,cornice)
  B(0,.10,16.50,73.6,.20,.26,brickLight,cornice)
  // 居中二至五层竖向通高入口玻璃幕墙与石材框柱
  B(0,.07,4.90,14.2,.14,3.42,glassDeep,curtain,.72)
  B(0,.07,9.02,14.2,.14,11.55,glassWin,curtain,.54)
  for(let s of duo)B(s*7.45,.16,4.86,1.10,.32,15.82,brickLight,stone)
  for(let s of duo)B(s*2.40,.14,4.90,.20,.20,15.65,frameCol,cornice)
  // 左右两段连排分格窗与通高百叶、砖垛（玻璃拼缝隐藏在砖垛后）
  const ys=[4.88,9.02,12.82,16.82],hs=[3.38,3.38,3.55,3.55]
  for(let f=0;f<4;f++){
   for(let s of duo){
    B(s*14.9,.06,ys[f],13.8,.12,hs[f],glassWin,sash,.20+((f*5+s+6)%7)*.09)
    B(s*28.7,.06,ys[f],13.8,.12,hs[f],glassWin,sash,.24+((f*3+s+4)%7)*.09)
   }
   B(0,.11,ys[f]+.86,71.2,.16,.12,frameCol,cornice)
  }
  // 二三层左右段浅蓝灰裙板
  for(let s of duo){
   B(s*21.8,.08,4.88,27.6,.14,.86,spandrelCol,cornice)
   B(s*21.8,.08,9.02,27.6,.14,.86,spandrelCol,cornice)
   for(let px of [14.9,21.8,28.7,35.6]){
    B(s*px,.12,4.86,1.12,.24,15.82,brickGrey,fired)
    B(s*(px-.94),.10,4.86,.76,.18,15.82,louverCol,screenWall)
   }
   // 一层入口两侧窗带与百叶
   for(let [ux,uw] of [[15.2,9.2],[28.2,10.0]]){
    B(s*ux,.07,1.05,uw,.14,2.25,glassWin,sash,.34+(ux>20?.16:0))
    B(s*(ux+uw*.5+.42),.10,1.05,.82,.18,2.25,louverCol,screenWall)
   }
  }
 })

 // 7. 北侧沿文景路外立面（z-23 朝北，长57）
 at(-8.5,-23,PI,()=>{
  B(-.21,.21,8.38,57.42,.42,.60,brickLight,fired)
  B(-.21,.19,8.30,57.38,.38,.08,brickDeep,cornice)
  B(0,.10,12.50,56.6,.20,.26,brickLight,cornice)
  B(0,.10,16.50,56.6,.20,.26,brickLight,cornice)
  for(let i=0;i<4;i++){
   let ux=-20.4+i*13.6
   B(ux,.07,1.05,10.2,.14,2.25,glassWin,sash,.25+(i%3)*.18)
   if(i<3)B(ux+5.55,.10,1.05,.82,.18,2.25,louverCol,screenWall)
  }
  const ys=[4.88,9.02,12.82,16.82],hs=[3.38,3.38,3.55,3.55]
  for(let f=0;f<4;f++){
   for(let s=0;s<3;s++){
    B(-18.4+s*18.4,.06,ys[f],18.4,.12,hs[f],glassWin,sash,.18+((f*4+s*6)%8)*.08)
   }
   B(0,.10,ys[f]+.86,55.2,.16,.12,frameCol,cornice)
  }
  for(let px of [-27.6,-18.4,-9.2,0,9.2,18.4,27.6]){
   B(px,.12,4.86,1.12,.24,15.82,brickGrey,fired)
   if(px<26)B(px+.95,.10,4.86,.78,.18,15.82,louverCol,screenWall)
  }
 })

 // 8. 西侧外立面（x-37 朝西，长46：居中竖向楼梯间幕墙 + 两侧错落横向阅览窗）
 at(-37,0,-H,()=>{
  B(0,.07,4.90,5.2,.14,15.65,glassWin,curtain,.48)
  for(let s of duo)B(s*2.95,.14,4.86,.72,.28,15.82,brickLight,stone)
  for(let sy of [8.70,12.65,16.65])B(0,.14,sy,5.4,.22,.24,frameCol,cornice)
  // 一层与二至五层错落横窗
  hReadWin(-13.5,1.15,6.2,2.05,true,false,.38)
  hReadWin(13.5,1.15,6.2,2.05,false,true,.44)
  hReadWin(-14.2,5.55,6.6,1.58,false,true,.52)
  hReadWin(12.2,5.55,6.4,1.58,true,false,.32)
  hReadWin(-11.4,9.60,6.4,1.58,true,false,.64)
  hReadWin(14.8,13.60,6.6,1.58,false,true,.29)
  hReadWin(-14.6,13.60,6.2,1.58,false,true,.58)
  hReadWin(12.0,17.60,6.8,1.58,true,false,.46)
 })

 // 9. 东侧两个翼端山墙（北翼 x+20、南翼 x+37，面向东侧大片绿地）
 for(let [ex,ez] of [[20,-17],[37,17]]){
  at(ex,ez,H,()=>{
   B(0,.21,8.38,12.0,.42,.60,brickLight,fired)
   for(let s of duo)B(s*4.95,.12,4.86,1.35,.24,15.82,brickGrey,fired)
   for(let s of duo)B(s*3.55,.10,4.86,.82,.18,15.82,louverCol,screenWall)
   B(0,.07,1.05,6.2,.14,2.25,glassWin,sash,.36)
   for(let [f,y] of [4.95,9.08,12.88,16.88].entries()){
    B(0,.07,y,6.0,.14,3.15,glassWin,sash,.22+((f*5+(ex>25?2:0))%7)*.09)
   }
  })
 }

 // 10. 南侧主入口门厅与室外台阶（x0, z23..24.8，外伸1.8m不超2m，不遮挡通行）
 at(0,23,0,()=>{
  B(0,.03,.45,10.6,.08,3.05,0x20313c)
  B(0,.10,.45,10.2,.14,3.02,glassDeep,curtain,.86)
  B(0,.18,2.62,10.4,.14,.14,frameCol,cornice)
  for(let mx of [-5.0,-1.7,1.7,5.0])B(mx,.18,.45,.14,.16,3.02,frameCol,cornice)
  // 出挑门厅雨棚、侧柱与底部嵌入式筒灯
  B(0,.82,3.96,12.6,1.66,.52,brickLight,cornice)
  B(0,.84,3.88,12.2,1.56,.08,brickDeep,cornice)
  for(let lx of [-3.2,3.2])B(lx,.95,3.82,.42,.42,.06,0xfff2cf,bulb,.92)
  for(let s of duo)B(s*5.75,.78,.45,.90,1.54,4.02,brickLight,stone)
  // 三级宽阔台阶（z 伸出 1.8m，两侧矮挡墙在边缘不挡入口）
  B(0,.45,0,11.2,.90,.45,pathCol,stone)
  B(0,1.125,0,11.4,.45,.30,0xc2c4be,stone)
  B(0,1.575,0,11.6,.45,.15,pathCol,stone)
  for(let s of duo)B(s*6.05,.82,0,.44,1.64,.62,brickDeep,stone)
 })

 // 11. 院内南翼主门与近树台阶（x0, z+11 朝北开口入庭院）
 at(0,11,PI,()=>{
  B(0,.09,.45,6.8,.16,3.02,glassDeep,curtain,.80)
  B(0,.18,2.58,7.0,.14,.12,frameCol,cornice)
  for(let s of duo)B(s*1.6,.18,.45,.13,.16,3.02,frameCol,cornice)
  B(0,.78,3.78,8.2,1.56,.40,brickLight,cornice)
  B(0,.88,3.72,.44,.44,.06,0xfff2cf,bulb,.88)
  B(0,.375,0,7.2,.75,.45,pathCol,stone)
  B(0,.935,0,7.4,.37,.30,0xc2c4be,stone)
  B(0,1.31,0,7.6,.38,.15,pathCol,stone)
  B(0,2.05,0,4.6,1.10,.07,pathCol,stone)
 })

 // 12. 院内西翼与北翼次入口近树台阶（简洁轻巧、连通石路）
 at(-25,0,H,()=>{
  B(0,.08,.45,3.8,.16,2.95,glassDeep,curtain,.72)
  B(0,.65,3.76,4.8,1.30,.36,brickLight,cornice)
  B(0,.375,0,4.4,.75,.45,pathCol,stone)
  B(0,1.05,0,4.6,.60,.22,0xc2c4be,stone)
 })
 at(-6,-11,0,()=>{
  B(0,.08,.45,4.2,.16,2.95,glassDeep,curtain,.72)
  B(0,.65,3.76,5.2,1.30,.36,brickLight,cornice)
  B(0,.375,0,4.8,.75,.45,pathCol,stone)
  B(0,1.05,0,5.0,.60,.22,0xc2c4be,stone)
 })

 // 13. 庭院石板路与简洁矮墙（留出大片草坪，不放置大块设施）
 B(2.15,0,0,51.6,2.40,.07,pathCol,stone)
 B(0,4.80,0,3.10,7.20,.07,pathCol,stone)
 B(-6,-5.425,0,2.50,8.45,.07,pathCol,stone)
 B(29.75,0,0,3.60,3.20,.07,pathCol,stone)
 for(let [wx,wz,ww] of [[14.5,-7.8,8.4],[24.5,7.8,10.4],[-15.5,7.6,7.0]]){
  B(wx,wz,0,ww,.52,.68,bandDark,fired)
  B(wx,wz,.68,ww+.16,.64,.12,parapetCap,cornice)
 }
}
// 独墅湖一期西南角专家楼（802）：西侧南北向4层主楼连起三座朝东伸出的4层翼楼，呈E形
function visitorsLodge(){
 const wallDark=0x5b6064,wallGrey=0x6b7074,wallMid=0x7c8185
 const stoneLt=0xe4e4dd,stoneTrim=0xcbcdc7,roofDark=0x45494e
 const coping=0x909599,redTrim=0x7f312f,glassWin=0x3b5463
 const glassCurt=0x4a697b,alu=0xd6dad8,railDark=0x454c53,shadowBg=0x2e353b
 const F=3.45,baseY=.55,spTop=baseY+4*F+.2,wingTop=baseY+4*F-.2
 const glow=(a,b)=>((a*7+b*5+3)%11)/11

 // 地面树障覆盖：西主楼、西入口门廊、东三翼与东侧玻璃楼梯塔，留空院落与西侧道路
 cover(0,0,12.8,60.8)
 cover(-8.6,0,5.6,10.6)
 cover(7.4,13.4,3.4,5.2)
 for(let wz of [-22,0,22])cover(16.6,wz,22.8,11.4)

 // 局部辅助：绘制一段平屋顶女儿墙与压顶（可积雪）
 function parapetBox(x,z,y,w,d,h,capCol){
  B(x,z,y,w,d,h,wallGrey,stone)
  B(x,z,y+h,w+.06,d+.06,.14,capCol,roof)
 }

 // 1. 西侧南北向主楼（宽12 x 深60，中心0,0，4层平屋顶）
 B(0,0,0,12.24,60.24,baseY,wallDark,stone)
 B(0,0,baseY,12,60,spTop-baseY,wallGrey,stone)
 B(0,0,spTop,11.12,59.12,.16,roofDark,roof)
 for(let s of duo){
  parapetBox(s*5.78,0,spTop,.44,60,.82,coping)
  parapetBox(0,s*29.78,spTop,11.12,.44,.82,coping)
 }
 // 主楼屋面通气帽
 for(let vz of [-14,-4,5,15])B(-.8,vz,spTop+.16,1.2,1.4,.52,stoneTrim,cornice)

 // 2. 西侧主入口门廊与中央竖向大厅幕墙（朝-x，最远伸出至x-11.32）
 for(let i=0;i<2;i++)B(-10.62-i*.44,0,0,.44,7.6,.36-i*.18,i%2?0xb8bbb6:0xc4c6c0,stone)
 B(-8.20,0,0,4.40,8.8,.54,0xcacbc5,stone)
 for(let s of duo)B(-10.84,s*4.02,0,.96,.36,.68,wallDark,stone)
 // 退凹门厅玻璃与铝框
 B(-6.05,0,baseY,.12,7.4,3.35,shadowBg,wall)
 B(-6.14,0,baseY+.04,.16,7.0,3.22,glassCurt,curtain,.78)
 B(-6.22,0,baseY+2.76,.14,7.1,.14,alu,wall)
 for(let i=-2;i<=2;i++)B(-6.22,i*1.75,baseY+.04,.14,.14,3.22,alu,wall)
 // 挑出水平入口雨篷、立柱与筒灯
 B(-8.4,0,3.82,4.8,9.4,.14,0x494f55,wall)
 B(-8.4,0,3.96,4.88,9.48,.48,stoneLt,cornice)
 B(-8.4,0,4.44,4.94,9.54,.12,coping,roof)
 for(let s of duo){
  B(-9.2,s*2.4,3.76,.46,.46,.06,0xfff0cc,bulb,.9)
  B(-10.05,s*3.9,.54,.36,.36,3.28,stoneTrim,stone)
 }
 // 入口上方2-4层通高玻璃厅与竖框
 for(let s of duo)B(-6.18,s*3.68,baseY,.44,.52,spTop-baseY,wallDark,stone)
 B(-6.10,0,4.58,.18,6.7,spTop-4.68,glassCurt,curtain,.52)
 for(let y of [7.36,10.81,14.18])B(-6.22,0,y,.22,6.84,.24,alu,cornice)
 for(let s of duo)B(-6.22,s*1.12,4.58,.14,.16,spTop-4.68,alu,wall)

 // 3. 西主楼南北两翼西立面（-x，灰石壁柱、横向腰线、方窗与空调外机）
 for(let s of duo){
  let cz=s*17.5
  for(let f=0;f<4;f++)B(-6.14,cz,baseY+f*F+3.30,.30,23.2,.20,stoneTrim,cornice)
  for(let i=0;i<=5;i++)B(-6.14,s*(6.1+i*4.56),baseY,.30,.34,spTop-baseY,wallMid,stone)
  for(let i=0;i<5;i++){
   let wz=s*(8.38+i*4.56)
   for(let f=0;f<4;f++){
    let wy=baseY+f*F+.92
    B(-6.08,wz,wy,.18,2.64,1.92,glassWin,sash,glow(i+s*3,f))
    B(-6.16,wz,wy-.12,.34,2.92,.14,stoneTrim,cornice)
   }
   if(i===1||i===3){
    for(let f of [1,2])B(-6.34,wz+s*1.58,baseY+f*F+.95,.54,1.12,.76,0xeceae2,condenser)
   }
  }
 }

 // 4. 西主楼南北端山墙（z±30）
 for(let s of duo){
  let ez=s*30
  for(let u of duo)B(u*5.42,ez+s*.12,baseY,.84,.28,spTop-baseY,wallDark,stone)
  for(let y of [7.36,14.20])B(0,ez+s*.12,y,11.6,.26,.20,stoneTrim,cornice)
  for(let f=0;f<4;f++){
   let wy=baseY+f*F+.96
   B(0,ez+s*.08,wy,2.7,.18,1.88,glassWin,sash,glow(f+2,s+4))
   B(0,ez+s*.15,wy-.12,3.0,.30,.14,stoneTrim,cornice)
  }
 }

 // 5. 西主楼东侧庭院连廊与玻璃电梯/楼梯塔（参考108航拍）
 // 北院连廊（z-17..-5）
 for(let f=0;f<4;f++){
  let y=baseY+f*F
  B(6.46,-11,y+3.28,.92,11.6,.22,stoneTrim,cornice)
  B(6.08,-11,y+.84,.16,10.4,2.08,glassWin,sash,glow(f,9))
  if(f>0)B(6.82,-11,y+.22,.10,11.2,.88,railDark,screenWall)
 }
 for(let cz of [-15.5,-12.5,-9.5,-6.5])B(6.74,cz,baseY,.32,.32,spTop-baseY-.12,wallMid,stone)

 // 南院偏北连廊（z5..11.2）
 for(let f=0;f<4;f++){
  let y=baseY+f*F
  B(6.46,8.1,y+3.28,.92,5.8,.22,stoneTrim,cornice)
  B(6.08,8.1,y+.84,.16,5.0,2.08,glassWin,sash,glow(f+3,7))
  if(f>0)B(6.82,8.1,y+.22,.10,5.5,.88,railDark,screenWall)
 }
 for(let cz of [6.4,9.8])B(6.74,cz,baseY,.32,.32,spTop-baseY-.12,wallMid,stone)

 // 南院东侧通高玻璃楼梯/电梯塔（z13.4，紧邻南翼转角）
 B(7.45,13.4,0,3.0,4.6,baseY,wallDark,stone)
 B(6.42,13.4,baseY,.76,3.8,15.55,shadowBg,wall)
 B(8.78,13.4,baseY+.08,.20,4.1,15.42,glassCurt,curtain,.64)
 for(let s of duo){
  B(7.45,13.4+s*2.08,baseY+.08,2.6,.18,15.42,glassCurt,curtain,.56)
  B(8.84,13.4+s*2.12,baseY,.26,.26,15.62,alu,wall)
  B(6.14,13.4+s*2.12,baseY,.24,.24,15.62,alu,wall)
 }
 for(let f=1;f<=4;f++){
  let ty=baseY+f*F-.12
  B(8.86,13.4,ty,.16,4.34,.20,alu,cornice)
  for(let s of duo)B(7.48,13.4+s*2.14,ty,2.82,.16,.20,alu,cornice)
 }
 B(7.50,13.4,16.16,3.24,4.72,.26,stoneTrim,cornice)
 B(7.50,13.4,16.42,3.16,4.64,.12,coping,roof)

 // 6. 屋面电梯塔与楼梯间机房（南侧主电梯塔呼应108最左翼上方灰石塔体）
 B(1.5,22,spTop+.1,5.6,6.2,3.25,wallMid,stone)
 B(4.32,22,spTop+1.1,.14,3.4,1.35,railDark,screenWall)
 B(1.5,25.12,spTop+1.1,3.2,.14,1.35,railDark,screenWall)
 B(1.5,22,spTop+3.35,6.1,6.7,.26,stoneTrim,cornice)
 B(1.5,22,spTop+3.61,5.9,6.5,.14,coping,roof)

 B(.5,-22,spTop+.1,4.6,5.0,2.55,wallMid,stone)
 B(2.82,-22,spTop+.95,.14,2.8,1.1,railDark,screenWall)
 B(.5,-22,spTop+2.65,5.0,5.4,.24,stoneTrim,cornice)
 B(.5,-22,spTop+2.89,4.8,5.2,.12,coping,roof)

 // 7. 东侧三座平行条楼（中心x16, z-22/0/+22，长22 x 深10，间距一致）
 const wings=[-22,0,22]
 for(let k=0;k<3;k++){
  let wz=wings[k],isSouth=k===2,edgeCap=isSouth?redTrim:coping

  // 条楼主体（底部错高与西楼无缝衔接无穿插闪烁）
  B(16.6,wz,0,21.16,10.2,.52,wallDark,stone)
  B(16,wz,.52,22,10,wingTop-.52,wallGrey,stone)
  B(16.5,wz,wingTop,20.5,9.12,.14,roofDark,roof)
  // 屋顶三面女儿墙：最南（照片最左）条楼加小段深红色檐边点缀
  parapetBox(16.5,wz+4.78,wingTop,20.92,.44,.78,edgeCap)
  parapetBox(16.5,wz-4.78,wingTop,20.92,.44,.78,edgeCap)
  parapetBox(26.78,wz,wingTop,.44,9.12,.78,edgeCap)
  for(let vx of [9.6,14.2,18.8,23.4])B(vx,wz,wingTop+.14,1.0,1.2,.46,stoneTrim,cornice)

  // 朝南（+z）浅石阳台立面：5开间出挑楼板、竖向隔墙、暗色护栏与退凹窗
  for(let f=0;f<4;f++){
   let y=.52+f*F
   B(16.6,wz+5.44,y,20.2,.88,.24,stoneLt,cornice)
   B(16.6,wz+5.03,y+.24,19.7,.06,2.55,shadowBg,wall)
   if(f>0){
    B(16.6,wz+5.78,y+.24,19.9,.14,.24,stoneLt,cornice)
    B(16.6,wz+5.79,y+.48,19.8,.10,.70,railDark,screenWall)
    B(16.6,wz+5.79,y+1.18,19.9,.14,.08,railDark,wall)
   }else{
    B(16.6,wz+5.78,y+.24,19.9,.14,.32,stoneTrim,cornice)
   }
  }
  B(16.6,wz+5.44,wingTop-.04,20.2,.90,.26,stoneLt,cornice)
  for(let i=0;i<=5;i++)B(6.6+i*4,wz+5.46,.52,.34,.92,wingTop-.30,stoneLt,stone)
  for(let i=0;i<5;i++){
   let bx=8.6+i*4
   for(let f=0;f<4;f++){
    B(bx,wz+5.08,.76+f*F,2.76,.12,2.24,glassWin,sash,glow(i+k*2,f+1))
   }
   if(i===1||i===3){
    for(let f of [1,2,3])B(bx+1.45,wz+5.34,.82+f*F,.56,.54,.72,0xf0eee6,condenser)
   }
  }

  // 朝东（+x）短边端头：参考111近景双跨退凹深灰阳台框架与护栏
  B(27.34,wz,0,.72,9.2,.52,wallDark,stone)
  for(let dz of [-4.56,0,4.56])B(27.32,wz+dz,.52,.68,dz===0?.70:.88,wingTop-.38,wallGrey,stone)
  B(27.32,wz,wingTop,.68,10,.78,wallGrey,stone)
  B(27.32,wz,wingTop+.78,.74,10.06,.14,edgeCap,roof)
  for(let f=0;f<4;f++){
   let y=.52+f*F
   B(27.28,wz,y,.60,8.4,.24,wallMid,cornice)
   B(27.54,wz,y+.24,.10,8.2,.84,railDark,screenWall)
   B(27.54,wz,y+1.08,.14,8.2,.08,railDark,wall)
   for(let s of duo)B(27.07,wz+s*2.24,y+.24,.16,3.16,2.32,glassWin,sash,glow(k+3,f+s*2+4))
  }

  // 朝北（-z）背面：深灰石实墙、方窗、浅石窗台与空调外机
  for(let f=0;f<4;f++)B(16.5,wz-5.10,.52+f*F+3.32,20.8,.22,.16,wallMid,cornice)
  for(let i=0;i<5;i++){
   let bx=8.6+i*4
   for(let f=0;f<4;f++){
    let wy=.52+f*F+.94
    B(bx,wz-5.07,wy,1.76,.16,1.76,glassWin,sash,glow(i*2+k,f+5))
    B(bx,wz-5.12,wy-.12,2.04,.26,.14,stoneTrim,cornice)
   }
   if(i===0||i===2||i===4){
    for(let f of [1,2,3])B(bx+1.34,wz-5.26,.52+f*F+.96,1.08,.48,.74,0xeeece4,condenser)
   }
  }
 }
}

// 独墅湖一期西南角教工宿舍（801/803/804）：三栋4层平屋顶灰石宿舍，短边朝东入口，错层天台与阳台各异
function dFacultyHomes(j){
 j=j||0
 const wallDark=0x5b6166,wallGrey=0x6f7478,wallMid=0x82878b
 const stoneLt=0xe5e5de,stoneTrim=0xcdcfca,roofDeck=0x90969b
 const roofEdge=0xd1d5d6,coping=0xdee2e2,glassWin=0x3d5666
 const glassCurt=0x4b6a7c,alu=0xd8dcda,railDark=0x464d54,shadowBg=0x2f363c
 const F=3.45,baseY=.55,top4=baseY+4*F,top3=baseY+3*F
 const glow=(a,b)=>((a*7+b*5+j*3+2)%11)/11

 // 地面树障覆盖：29x11主体 + 朝东入口雨篷与踏步（最远x<18.45，留空东侧道路）
 cover(0,0,29.6,12.2)
 cover(16.4,0,4.1,6.4)

 // 局部辅助：浅灰色水平简洁屋顶女儿墙与压顶
 function edgeWall(x,z,y,w,d,h){
  B(x,z,y,w,d,h,roofEdge,cornice)
  B(x,z,y+h,w+.06,d+.06,.12,coping,roof)
 }

 // 1. 基底与三栋差异化体块（j0全4层带西露台棚架；j1西侧错层天台；j2东侧错层天台）
 B(0,0,0,29.24,11.24,baseY,wallDark,stone)
 if(j===0){
  B(0,0,baseY,29,11,top4-baseY,wallGrey,stone)
  B(0,0,top4,28.12,10.12,.14,roofDeck,roof)
  for(let s of duo){
   edgeWall(0,s*5.28,top4,29.16,.44,.70)
   edgeWall(s*14.28,0,top4,.44,10.12,.70)
  }
  // 西端天台轻质浅灰遮阳架
  for(let s of duo)B(-9.2,s*3.4,top4+.14,7.6,.24,1.35,roofEdge,cornice)
  for(let px of [-12.6,-9.2,-5.8])B(px,0,top4+1.38,.28,7.2,.20,coping,roof)
 }else if(j===1){
  // 东中4层主体(x-4.4..14.5) + 西端3层退台天台(x-14.5..-4.4)，与阳台开间网格对齐
  B(5.05,0,baseY,18.9,11,top4-baseY,wallGrey,stone)
  B(-9.45,0,baseY,10.1,11,top3-baseY,wallGrey,stone)
  B(5.05,0,top4,18.02,10.12,.14,roofDeck,roof)
  B(-9.55,0,top3,9.5,10.12,.14,0x9fa5aa,roof)
  for(let s of duo){
   edgeWall(5.05,s*5.28,top4,19.06,.44,.70)
   edgeWall(-9.55,s*5.28,top3,9.9,.44,.48)
   B(-9.55,s*5.28,top3+.60,9.7,.12,.52,railDark,screenWall)
  }
  edgeWall(14.28,0,top4,.44,10.12,.70)
  edgeWall(-4.18,0,top4,.44,10.12,.70)
  edgeWall(-14.28,0,top3,.44,10.12,.48)
  B(-14.28,0,top3+.60,.12,9.8,.52,railDark,screenWall)
  // 错层4层西向天台出入口门与小挑檐
  B(-4.48,0,top3+.16,.16,2.6,2.45,glassWin,sash,.55)
  B(-4.78,0,top3+2.68,.78,3.2,.18,roofEdge,cornice)
 }else{
  // 西中4层主体(x-14.5..4.4) + 东端3层错层天台(x4.4..14.5)，与阳台开间网格对齐
  B(-5.05,0,baseY,18.9,11,top4-baseY,wallGrey,stone)
  B(9.45,0,baseY,10.1,11,top3-baseY,wallGrey,stone)
  B(-5.05,0,top4,18.02,10.12,.14,roofDeck,roof)
  B(9.55,0,top3,9.5,10.12,.14,0x9fa5aa,roof)
  for(let s of duo){
   edgeWall(-5.05,s*5.28,top4,19.06,.44,.70)
   edgeWall(9.55,s*5.28,top3,9.9,.44,.48)
   B(9.55,s*5.28,top3+.60,9.7,.12,.52,railDark,screenWall)
  }
  edgeWall(-14.28,0,top4,.44,10.12,.70)
  edgeWall(4.18,0,top4,.44,10.12,.70)
  edgeWall(14.28,0,top3,.44,10.12,.48)
  B(14.28,0,top3+.60,.12,9.8,.52,railDark,screenWall)
  // 错层4层东向天台出入口门与小挑檐
  B(4.48,0,top3+.16,.16,2.6,2.45,glassWin,sash,.62)
  B(4.78,0,top3+2.68,.78,3.2,.18,roofEdge,cornice)
 }

 // 屋面楼梯间机房（总高约16.1）与两处通气帽
 let shX=j===0?8.2:j===1?4.6:-4.6
 B(shX,-1.4,top4+.14,4.2,4.4,1.42,wallMid,stone)
 B(shX,.82,top4+.42,2.4,.12,.86,railDark,screenWall)
 B(shX,-1.4,top4+1.56,4.6,4.8,.20,roofEdge,cornice)
 B(shX,-1.4,top4+1.76,4.46,4.66,.12,coping,roof)
 let vents=j===0?[1.8,-3.8]:j===1?[-.8,10.4]:[-10.4,.8]
 for(let vx of vents)B(vx,-1.2,top4+.14,1.0,1.2,.44,stoneTrim,cornice)

 // 2. 朝南（+z）浅石阳台立面（6开间，按j区分连廊/盒框/深挑檐变化）
 const step=4.4
 const flCount=i=>(j===1&&i<2)||(j===2&&i>=4)?3:4
 for(let f=0;f<4;f++){
  let y=baseY+f*F
  let sx=j===1&&f===3?4.9:j===2&&f===3?-4.9:0
  let sw=j===1&&f===3?18.6:j===2&&f===3?18.6:28.4
  let dep=j===2&&f>0?.92:.82
  B(sx,5.5+dep*.5,y,sw,dep,.22,stoneLt,cornice)
  B(sx,5.53,y+.22,sw-.4,.06,2.52,shadowBg,wall)
  if(f>0){
   B(sx,5.5+dep-.12,y+.22,sw-.2,.14,.22,stoneLt,cornice)
   B(sx,5.5+dep-.10,y+.44,sw-.3,.10,.70,railDark,screenWall)
   B(sx,5.5+dep-.10,y+1.14,sw-.2,.14,.08,railDark,wall)
  }
 }
 // 顶层浅灰挑檐、错层3F阳台封顶挑檐与j1中段加厚框景阳台
 let eaveX=j===1?4.9:j===2?-4.9:0,eaveW=j===0?28.6:18.8
 B(eaveX,5.94,top4-.06,eaveW,.92,.24,roofEdge,cornice)
 if(j===1){
  B(-9.4,5.91,top3-.06,9.8,.84,.22,roofEdge,cornice)
  for(let s of duo)B(s*4.4,6.04,baseY,.38,1.10,top4-baseY+.12,stoneLt,stone)
  B(0,6.04,top4-.08,9.2,1.12,.28,stoneLt,cornice)
 }else if(j===2){
  B(9.4,5.96,top3-.06,9.8,.94,.22,roofEdge,cornice)
 }
 // 竖向浅石隔板、推拉门窗与外机
 for(let i=0;i<=6;i++){
  if(j===1&&(i===2||i===4))continue
  let fx=-13.2+i*step
  let finH=((j===1&&i<2)||(j===2&&i>4)?top3:top4)-baseY+.10
  B(fx,5.94,baseY,.32,.88,finH,stoneLt,stone)
 }
 for(let i=0;i<6;i++){
  let bx=-11.0+i*step,nf=flCount(i)
  for(let f=0;f<nf;f++){
   B(bx,5.58,baseY+f*F+.22,3.0,.14,2.24,glassWin,sash,glow(i,f))
  }
  if(i===1||i===4){
   for(let f=1;f<nf;f++)B(bx+1.64,5.84,baseY+f*F+.28,.54,.52,.72,0xf0eee6,condenser)
  }
 }

 // 3. 朝北（-z）背面：灰石实墙、水平腰线、方窗、浅石窗台与空调外机
 for(let f=0;f<3;f++)B(0,-5.60,baseY+f*F+3.32,28.8,.22,.16,wallMid,cornice)
 for(let i=0;i<6;i++){
  let bx=-11.0+i*step,nf=flCount(i)
  for(let f=0;f<nf;f++){
   let wy=baseY+f*F+.94
   B(bx,-5.57,wy,1.82,.16,1.76,glassWin,sash,glow(i+4,f+2))
   B(bx,-5.62,wy-.12,2.10,.26,.14,stoneTrim,cornice)
  }
  if(i===0||i===2||i===5){
   for(let f=1;f<nf;f++)B(bx+1.42,-5.76,baseY+f*F+.96,1.06,.48,.74,0xeeece4,condenser)
  }
 }

 // 4. 朝西（-x）短边端头：双跨退凹深灰阳台框架（呼应111实景）
 let wFloors=j===1?3:4,wTop=baseY+wFloors*F
 for(let dz of [-5.06,0,5.06])B(-14.80,dz,baseY,.64,dz===0?.68:.88,wTop-baseY,wallGrey,stone)
 for(let f=0;f<wFloors;f++){
  let y=baseY+f*F
  B(-14.76,0,y,.56,9.4,.22,wallMid,cornice)
  B(-15.02,0,y+.22,.10,9.2,.82,railDark,screenWall)
  for(let s of duo)B(-14.57,s*2.48,y+.22,.16,3.4,2.28,glassWin,sash,glow(f+1,s+5))
 }

 // 5. 朝东（+x）短边主入口与玻璃楼梯间（面向东侧道路，突出≤3.94米）
 let eFloors=j===2?3:4,eTop=baseY+eFloors*F,canopyL=j===1?3.1:j===0?3.0:2.8
 B(14.5+canopyL*.5,0,0,canopyL,6.2,.54,0xcacbc5,stone)
 for(let i=0;i<2;i++)B(14.5+canopyL+.21+i*.42,0,0,.42,4.6,.36-i*.18,i%2?0xb8bbb6:0xc4c6c0,stone)
 // 入口玻璃门与铝框
 B(14.55,0,baseY,.12,4.2,3.26,shadowBg,wall)
 B(14.63,0,baseY+.04,.16,3.8,3.14,glassCurt,curtain,.78)
 B(14.70,0,baseY+2.68,.12,3.9,.14,alu,wall)
 for(let dz of [-1.9,0,1.9])B(14.70,dz,baseY+.04,.12,.14,3.14,alu,wall)
 // 东入口挑出雨篷与结构框柱
 B(14.5+canopyL*.5,0,3.80,canopyL,5.8,.14,0x494f55,wall)
 B(14.5+canopyL*.5,0,3.94,canopyL+.08,5.88,.44,roofEdge,cornice)
 B(14.5+canopyL*.5,0,4.38,canopyL+.14,5.94,.12,coping,roof)
 B(14.5+canopyL*.62,0,3.74,.44,.44,.06,0xfff0cc,bulb,.9)
 for(let s of duo){
  let colW=j===1?.52:.32,colH=j===1?3.84:3.26,colZ=j===1?2.78:2.56
  B(14.5+canopyL-.30,s*colZ,.54,colW,.34,colH,stoneLt,stone)
 }
 // 入口上方竖向玻璃楼梯间与两侧副窗
 for(let s of duo)B(14.64,s*2.18,baseY,.36,.42,eTop-baseY,wallDark,stone)
 B(14.59,0,4.50,.16,3.88,eTop-4.58,glassCurt,curtain,.50)
 for(let f=2;f<=eFloors;f++)B(14.69,0,baseY+f*F-.12,.18,4.0,.20,alu,cornice)
 for(let f=0;f<eFloors;f++){
  let wy=baseY+f*F+.94
  for(let s of duo){
   B(14.57,s*3.92,wy,.16,1.56,1.76,glassWin,sash,glow(f+j,s+2))
   B(14.62,s*3.92,wy-.12,.26,1.84,.14,stoneTrim,cornice)
  }
 }
 // j2东南转角轻挑板呼应错层露台
 if(j===2){
  for(let f of [1,2])B(14.66,4.2,baseY+f*F,.48,2.8,.20,stoneLt,cornice)
 }
}
