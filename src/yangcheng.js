// yangcheng
function yLibrary() {
  // 材质与建筑配色（贴合阳澄湖校区图书馆纯白主体与灰蓝玻璃）
  const wallW = 0xf2efe8, wallS = 0xe4e0d6, stoneBase = 0xd3cdc0;
  const trimG = 0xb4bcc2, accentG = 0x9aa2a8;
  const roofD = 0x3b4046, roofArc = 0x464b51, copingD = 0x45505c;
  const glassSide = 0x344d5e, glassArc = 0x3d5968, glassDark = 0x26343e;
  const gold = 0xb38434, hedge = 0x446832;

  // 占地边界参数：主楼 x±39, z[-6,+40]，台阶最远 z+50.946，弧楼圆心(0,-8) R42/26
  const H_MAIN = 32.6, H_ARC = 25.0;
  const CX = 0, CZ = -8;

  cover(0, 17, 79.6, 47.6);
  cover(0, 45.11, 36.5, 11.804);
  cover(0, -12, 82, 8);
  cover(0, -21, 76, 10);
  cover(0, -31, 60, 10);
  cover(0, -40, 40, 8);
  cover(0, -46.5, 18, 5);

  // 内部辅助：沿 -z 半圆弧（角度 H..3*H）生成分段弧带，奇偶微偏避免穿插闪烁
  const arcRing = (r, thick, y, h, col, kind = 0, n = 24, v = 0, a0 = H, a1 = 3 * H) => {
    // 南面六分之一弧段单独做低门廊和后退的灰瓦檐。
    if(a0===H&&a1===3*H){
      n=round(n*5/6)
      a0=H+PI/6
    }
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
  // 南端玻璃门前只留两级浅踏步，原本通长的石台基止在白柱脚。
  B(-.965, 16.5, 0, 75.67, 45.2, .85, stoneBase, stone)
  B(37.718, 22.734, 0, 2.154, 32.631, .855, stoneBase, stone)

  // 西正面朝局部 +z，右侧是南。航拍 171 秒可辨南翼小门、平台下两种不同的开口。
  B(-28.8,36.8,.8,19.6,5.8,23.8,wallW)
  B(-28.8,37,0,19.6,5.6,.85,stoneBase,stone)
  const sideDoor=29.247
  B(28.8,36.8,4.633,19.6,5.8,19.967,wallW)
  for(let [a,b] of [[19,sideDoor-2.217],[sideDoor+2.217,38.6]]){
    B((a+b)/2,36.8,.797,b-a,5.8,3.857,wallW)
    B((a+b)/2,37.041,0,b-a,5.53,.85,stoneBase,stone)
  }
  for(let s of duo){
    for(let y of [8.821,14.128,19.441])B(s*28.83,39.713,y,19.48,.042,.066,wallS)
  }
  // 勒脚只贴墙走，在凹门处收口。跨过洞口会使高速上阶时先碰到一米高的棱。
  for(let [a,b] of [[-38.5665,-19.0815],[19.0815,sideDoor-2.217],[sideDoor+2.217,38.5665]])
    B((a+b)*.5,39.762,.862,b-a,.136,.139,wallS)
  // 南端小门向墙里退进。门前几级浅阶接到广场南边的石铺地。
  at(sideDoor,0,0,()=>{
    for(let j=0;j<3;j++)B(0,40.184-.437*j,.005,4.531,.455,(j+1)*.282,stoneBase,stone,-.718)
    B(0,39.624,4.319,4.874,.473,.352,0xc3c0b7,stone)
    B(0,36.623,4.491,4.432,5.212,.159,0xbcb4a3,6)
    B(0,34.676,.855,4.482,.289,3.792,0x323637)
    for(let s of duo){
      B(s*.992,34.857,.879,1.824,.179,3.134,0x3f4b48,curtain,.305)
      B(s*2.114,37.185,1.034,.111,4.326,.114,0x827c73)
      B(s*2.188,39.641,.845,.172,.24,3.601,0xbab4ac)
    }
    B(0,37.571,4.385,1.36,.55,.096,0xfcebd6,bulb,.702)
    B(-2.116,37.769,2.055,.087,1.594,.87,0xaaa69c)
  })

  // 二层平台。左侧台基下是窄长暗窗，右侧小门上面有两扇横窗。
  B(0,36.8,0,27.6,4.8,6.175,stoneBase,stone)
  B(0,36.9,6.003,27.8,4.9,.347,0xd7d0c6,stone,-.869)
  B(0,39.147,4.617,27.635,.349,1.352,wallS,stone)
  B(-11.951,39.241,2.289,3.546,.25,1.881,0x283435,curtain,.297)
  B(-11.951,39.451,4.108,3.623,.649,.166,stoneBase,6)
  B(11.917,39.302,0,3.66,.303,4.598,wallW)
  B(11.856,39.564,.168,1.646,.207,2.802,0xa7a49e)
  B(11.411,39.691,1.439,.107,.111,.389,0x534d47)
  B(12.082,39.697,2.384,.576,.062,.289,0xe6e2d6)
  for(let s of duo){
    B(11.913+s*.864,39.521,3.139,1.396,.149,1.109,0x716a5e,pane,.236)
    B(s*11.756,39.808,.023,3.611,1.196,.156,stoneBase,stone)
    B(s*13.711,37.014,6.216,.798,5.195,18.473,wallS)
    for(let i=0;i<3;i++)B(s*13.262,37.046,8.552+5.317*i,.135,5.086,.069,0xc7c4bc)
  }
  B(0,37,24.315,27.461,5,.41,wallS)

  // 三联深色玻璃幕墙上的浅色窗间板和细压条。双柱落在门斗外沿。
  const metal=0x323535,pale=0xabb4a8,bronze=0x352d2c
  B(0,34.801,6.22,26.788,.605,18.192,0x455656,pane,.693)
  for(let j=0;j<3;j++){
    const y=10.743+5.807*j
    B(0,35.147,y,26.556,.113,1.239,pale)
    B(0,35.214,y-.126,26.586,.145,.162,metal)
    B(0,35.212,y+1.214,26.601,.154,.148,metal)
    B(0,35.201,y-2.493,26.582,.135,.115,metal)
  }
  for(let j=-6;j<=6;j++)B(j*2.21,35.252,6.335,.138,.188,18.062,metal)
  B(0,35.999,11.081,8.543,1.888,.496,bronze)
  B(0,36.957,11.185,8.621,.119,.144,0x655448,6)
  B(0,35.471,6.333,7.889,.37,4.808,0x17272c)
  for(let s of duo){
    B(s*4.043,36.031,6.336,.427,1.856,4.791,bronze)
    B(s*7.041,35.357,7.972,12.535,.065,.114,0xe6d5a5,6)
    B(s*4.611,38.703,6.288,1.056,1.086,18.329,wallW)
    B(s*4.611,38.703,6.242,1.162,1.159,.36,wallS,stone)
    B(s*4.611,38.703,23.949,1.24,1.265,.508,wallW)
    B(s*3.261,36.021,10.964,.568,.383,.116,0xfceabc,bulb,.744)
    for(let j=0;j<2;j++){
      let x=s*(.959+j*1.903)
      B(x,35.708,6.363,1.812,.158,3.547,j?0x35484b:0x29383f,pane,.399+j*.18)
      B(x,35.727,10.071,1.815,.164,.903,0x3d4949,pane,.384)
      B(x,35.957,7.968,1.813,.074,.116,0xcabb8d,6)
      B(x,35.856,6.366,1.819,.151,.115,0x777a75,6)
      B(x,35.841,9.937,1.852,.095,.12,metal)
      const u=x-s*.765
      if(!j){
        B(u,36.049,7.368,.077,.095,1.406,0xb4aca0,6)
        for(let y of [7.414,8.661])B(u,35.903,y,.086,.301,.088,0x998b72)
      }
    }
    B(s*1.91,35.819,6.34,.125,.228,4.74,bronze)
  }
  B(0,35.827,6.331,.1,.14,4.779,metal)

  // 左右各三道竖向玻璃窄窗，白色窗间墙从石脚延伸至牌匾。
  for(let s of duo){
    B(s*16.514,38.587,1.389,5.09,.622,23.207,glassSide,curtain,.52)
    B(s*16.494,39.2,0,5.085,1.4,1.509,wallW)
    for(let k=0;k<4;k++)B(s*(14.147+k*1.542),39.366,1.394,.807,1.041,23.221,wallW)
    for(let j=1;j<8;j++)B(s*16.466,39.004,1.399+j*2.932,4.87,.138,.13,metal)
  }
  yLibraryWestSteps()

  // 正面顶部挑出白冠带与三联白匾「圖 書 館」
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
  // 168 秒近景的原匾是繁体「圖書館」。窄石缝留在字的两侧。
  for(let [x,ch] of [[-9.5,'圖'],[0,'書'],[9.5,'館']]){
    for(let s of duo)B(x+s*2.411,40.914,24.762,.048,.036,7.754,0xdad6ce)
    lettering(x,41.043,28.122,ch,4.488,4.256,gold,false,true,true)
  }

  // 校方航拍 168、171 秒，匾上能看到倾斜的石色肋和背后的三列露天框架。
  // 保留格间向下看的深度，后方九块低矮的方形天窗另起一组。
  const span=29.026,backZ=26.742,frontZ=37.817
  for(let j=0;j<4;j++){
    const x=(j-1.5)*span/3
    B(x,32.281,32.614,.414,11.419,3.847,wallS)
    B(x,32.266,36.428,.463,11.457,.126,copingD,6)
    if(j===1||j===2)B(x,32.244,32.628,.96,11.462,.391,trimG,6)
  }
  for(let i=0;i<4;i++){
    const z=lerp(backZ,frontZ,i/3)
    B(0,z,35.431,span+.442,.473,1.039,wallW)
    B(0,z,36.449,span+.511,.481,.116,copingD,6)
  }
  B(0,frontZ,32.605,span,.544,2.941,glassDark,curtain,.341)
  B(0,38.193,32.652,span,.429,1.338,trimG)
  for(let i=0;i<20;i++){
    const x=span*(i/19-.5)
    overheadBar(x,40.797,33.058,x,38.214,35.797,.487,0xd3d2c9)
    B(x,40.701,32.958,.54,.691,.317,0xbec3c2,6)
    B(x,38.219,35.479,.55,.721,.714,wallS,6)
  }
  for(let s of duo)for(let x of [4.622,14.387]){
    B(x*s,40.941,31.292,.864,.725,1.746,0xd3d1c9,stone)
    B(x*s,40.966,32.991,.948,.776,.163,0xc6c6bc,6)
  }

  for (const s of duo) {
    if(s>0){
      // a204 中南排长窗在门廊西侧收头。一组两窄窗夹一面宽墙，宽面顶端嵌菱形石饰。
      const z0=6.497,z1=34.762,dz=(z1-z0)/8,cz=(z0+z1)*.5
      B(37.043,cz,.854,.771,z1-z0,23.749,glassDark,curtain,.682)
      for(let i=0;i<=8;i++){
        const z=z0+i*dz
        B(38.031,z,.831,1.606,1.071,23.827,wallW,stone)
        if(i<8){
          B(38.012,z+dz*.5,i?.848:12.384,1.443,.391,i?23.796:12.26,wallW,stone)
          for(let y of i?[5.957,11.927,17.816]:[17.816])B(37.537,z+dz*.5,y,.282,dz-.868,.282,copingD)
        }
        if(i>0&&i<8)for(let j=-2;j<=2;j++){
          B(38.879,z,22.643+.232*j,.122,.933-.273*abs(j),.239,0xbdb6a7,stone)
        }
      }
      B(38.077,cz,24.594,2.519,30.369,1.171,wallW,6)
      B(37.736,cz,25.741,.613,29.013,5.547,glassSide,curtain,.745)
      B(38.906,cz,26.912,.174,29.199,.191,copingD)
      for(let k=-7;k<=7;k++)B(38.781,cz+k*1.869,25.82,.078,.088,1.212,copingD)
      for(let z of [5.803,35.699])B(38.159,z,25.694,2.264,1.423,5.623,wallW)
      B(38.058,cz,31.216,2.563,30.494,1.421,wallW,6)
      B(38.08,cz,32.598,2.644,30.675,.597,copingD,6)
      B(37.268,.603,12.301,1.763,10.895,20.357,wallW,stone)
      B(37.32,.627,24.732,1.984,10.871,.781,trimG,cornice)
      B(37.441,.713,31.534,1.893,11.017,.891,trimG,cornice)
      B(37.357,5.91,.114,2.441,.807,24.591,wallS,stone)
      continue
    }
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
  // 校方俯拍中可数出三行三列采光口，外围是沿检修道走的低矮管线。
  for(let u of duo){
    B(u*13.562,11.391,32.696,.241,30.402,.26,accentG,6)
    B(u*26.358,8.118,32.684,24.794,.236,.272,accentG,6)
    for(let i=0;i<3;i++)B(u*(30.695+i*2.165),-2.542,32.711,1.812,2.015,.982,trimG,condenser)
    B(u*13.549,24.316,32.682,1.316,3.381,2.321,wallS,6)
  }
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){
    const x=i*6.535,z=13.347+j*5.779
    B(x,z,32.659,4.596,3.449,.233,copingD,stone)
    B(x,z,32.89,4.187,3.189,.216,trimG,6)
    B(x,z,33.105,3.567,2.749,.121,0x96b3bd,roof)
    B(x,z,33.221,.138,2.867,.091,wallW,6)
  }
  B(-33.169,1.724,32.624,7.888,4.651,2.51,wallS,6)
  B(-33.19,1.72,35.12,8.213,4.969,.282,copingD,5)
  for(let z of [-3.51,26.21])B(0,z,32.661,27.396,.261,.318,accentG,6)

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
  for (let i = 13; i < pierN; i++) {
    const a = H + i * (PI / (pierN - 1));
    at(CX + sin(a) * 41.0, CZ + cos(a) * 41.0, a, () => {
      B(0, 0, 0.85, 0.88, 1.38, H_ARC - 0.85, wallW);
    });
  }

  // 弧形副楼的屋面比西侧主楼浅得多。南端靠门廊的一段是深灰低檐。
  arcRing(33.4, 13.6, 23.2, 0.95, 0x9b9690, 5, 24);


  // 内院凹弧立面（围合内院，带水平白腰线、窗带与细白竖柱）
  arcRing(26.4, 1.3, 0, 1.0, stoneBase, stone, 20);
  arcRing(26.8, 0.75, 1.0, 22.6, glassArc, sash, 20, 0.60);
  for (const fy of [6.0, 11.8, 17.6]) {
    arcRing(26.35, 0.65, fy, 1.45, wallW, 0, 20);
  }
  arcRing(26.5, 1.3, 23.6, 1.6, wallW, 6, 20);
  const inPierN = 21;
  for (let i = 4; i < inPierN; i++) {
    const a = H + i * (PI / (inPierN - 1));
    at(CX + sin(a) * 25.95, CZ + cos(a) * 25.95, a, () => {
      B(0, 0, 0.9, 0.62, 0.82, H_ARC - 0.9, wallW);
    });
  }

  for (const s of duo) {
    if(s>0)continue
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

  // 南侧白门廊、低矮弧翼和后退一层的玻璃间接在同一条弧上。
  at(0,CZ,H,yLibrarySouthWing)
  // 北侧玻璃电梯塔的平顶小雨棚。
  B(-42.013,-2.051,4.907,4.366,9.406,.973,wallW,6)
  B(-43.723,1.833,0,.81,.95,4.96,wallW,stone)

  // 12. 内院铺装与绿化点缀（围合于主楼背墙与弧楼内弧之间）
  B(0, -19.0, 0, 44.0, 22.0, 0.18, stoneBase, stone);
  B(0, -29.0, 0, 28.0, 9.0, 0.18, stoneBase, stone);
  B(0, -18.5, 0.18, 22.0, 11.0, 0.24, hedge);
  B(0, -18.5, 0.16, 23.2, 12.2, 0.22, wallS, stone);
}
// 西广场大台阶分两跑。把顶面接到二层平台高度，两道石栏在中间休息平台处折平。
function yLibraryWestSteps(){
 const foot=50.946,top=39.218,landing=1.338,n=14,rise=6.35/(2*n)
 const run=(foot-top-landing)/(2*n),mid=foot-run*n,cap=0xddd6cb,edge=0xc8c0b3
 function flight(z0,i0){
  for(let i=0;i<n;i++){
   const h=rise*(i+i0+1),z=z0-(i+.5)*run,col=[0xbeb6ad,0xcac2b7,0xc1baaf,0xcac1b2][(i+i0)%4]
   B(0,z,0,18.074,run+.006,h,col,stone,-.82)
   B(0,z+run*.501,h-.058,18.026,.038,.049,0xdbd3c6,6)
   for(let s of duo){
    B(s*9.342,z,0,.655,run+.007,h+.776,edge,stone)
    if((i+3*i0+(s>0?2:5))%7===0)B(s*5.611,z,h-.011,1.211,.286,.021,0x7a6b59,6)
   }
  }
  for(let s of duo)overheadBar(s*9.343,z0,1.071+rise*i0,s*9.343,z0-n*run,1.071+rise*(i0+n),.757,cap)
 }
 flight(foot,0)
 flight(mid-landing,n)
 B(0,mid-landing*.5,0,18.074,landing+.006,rise*n,0xbeb4a8,stone,-.883)
 for(let s of duo){
  B(s*9.342,mid-landing*.5,0,.655,landing+.009,rise*n+.773,edge,stone)
  B(s*9.342,mid-landing*.5,rise*n+.696,.756,landing+.113,.756,cap,6)
  B(s*9.345,39.421,.016,.656,1.182,7.195,edge,stone)
  B(s*9.345,39.268,7.029,.751,.983,.747,cap,6)
  B(s*9.344,foot-.037,.01,.772,.351,1.465,cap,stone)
  B(s*9.687,42.614,1.334,.105,1.539,.626,0x3e4140)
  for(let k=0;k<3;k++)B(s*9.738,42.632,1.451+.179*k,.089,1.495,.034,0x706b62)
  // 石阶旁同宽的石砌花池，修剪成亮绿外圈和一层低矮的内圈。
  const x=s*14.051,z=46.204
  B(x,z,.014,8.442,9.488,.411,0xaeaa9e,stone)
  B(x,z,.39,8.475,9.511,.17,0xcfc8bc,stone)
  B(x,z,.537,8.038,9.097,.117,0x4e482c)
  B(x,z,.622,5.741,6.247,.397,0x4b572d,pine)
  for(let k of duo){
   B(x+k*3.275,z,.596,1.555,9.139,.916,0x617c32,pine)
   B(x,z+k*3.819,.594,5.171,1.524,.86,0x6c863a,pine)
   B(x+1.797*k,z,.991,.847,5.456,.212,0x526624,pine)
   B(x,z+2.211*k,.997,2.922,.971,.221,0x4e612b,pine)
   for(let i=-3;i<=3;i++){
    B(x+k*3.264,z+i*1.276,1.46,1.433,1.253,.113+.108*cos(2*i+k),i%2?0x748d3f:0x819d4b,pine)
    if(abs(i)<2)B(x+i*1.514,z+k*3.785,1.377,1.471,1.413,.163+.058*sin(i+k),0x78953e,pine)
   }
  }
 }
 // 平台下小门旁两只废纸箱，浅色投口朝向走道。
 for(let j=0;j<2;j++){
  B(10.544,40.41+j*.672,.169,.712,.632,1.009,j?0x695d45:0x87877d)
  B(10.544,40.41+j*.672,1.151,.737,.649,.156,j?0x9e8e74:0xa7aaa3,6)
  B(10.907,40.41+j*.672,.931,.04,.448,.176,0x33332e)
 }
}

// 图书馆南门。这里把原点移到弧翼圆心，正 z 轴朝石桥方向。
// a201 正面能辨门廊立柱和四窄两宽窗，a184.7 及 a204.1 可以分清两层退台。
function yLibrarySouthWing(){
 const white=0xf3f2eb,shade=0xe3e1d9,sill=0xc1beb1,metal=0x677178
 const beam=0xb8b6a7,frame=0x34434c,glass=0x324b54,tile=0x3c4346
 const band=PI/6,limit=42.548
 const polar=(t,r)=>[r*sin(t),r*cos(t)]
 function strip(r,d,y,h,c,m,n=6,t0=0,t1=band){
  const delta=(t1-t0)/n
  for(let i=0;i<n;i++){
   const a=t0+(i+.5)*delta
   B(...polar(a,r),y+.006*(i%2),2*(r+d/2)*sin(delta/2)/cos(delta/2)+.049,d,h,c,m,0,a)
  }
 }

 // a184.7 可数出南端通高弧墙上的三组四联窄窗，再往北才是长排外挑白柱。
 const edge=13*PI/36
 strip(41.017,1.393,.067,24.996,white,stone,12,band,edge)
 strip(41.112,1.514,24.848,.347,white,6,12,band,edge)
 for(let j=0;j<3;j++)for(let k=0;k<4;k++){
  const t=band+(j+.5)*(edge-band)/3+(k-1.5)*.046
  at(...polar(t,41.766),t,()=>{
   B(0,.054,1.308,.896,.213,15.654,glass,curtain,.599)
   B(0,.057,18.109,.907,.21,5.064,glass,curtain,.438)
   for(let y of [5.348,9.237,12.989,16.572,20.757])B(0,.179,y,.921,.104,.091,frame)
   B(0,.138,18.022,.962,.203,.124,sill,stone)
  })
 }
 // 两个弧面在转角接合处有一道浅灰色压边。
 for(let j=0;j<12;j++){
  const t=band+(j+.5)*(PI-band)/12
  B(...polar(t,33.267),24.156,.071,12.954,.039,0x8b8780,cornice,0,t)
 }
 // 西侧的白长墙在檐下退入灰玻璃，内院侧只有上两排成对的窄窗。
 B(-2.096,17.697,17.371,1.283,39.188,15.228,white,stone)
 for(let h of [24.751,31.544])B(-1.533,17.623,h,.553,39.299,.747,0x9fabb0,cornice)
 for(let j=0;j<4;j++){
  const z=7.176+j*5.786
  for(let s of duo)for(let y of [20.199,25.497]){
   B(-1.387,z+s*.922,y,.213,1.462,y>24?5.983:4.502,glass,sash,.376)
   B(-1.32,z+s*.922,y,.242,1.483,.76,metal,screenWall)
  }
 }
 B(-2.145,34.65,32.529,1.967,3.868,2.052,shade,stone)
 B(-2.144,34.636,34.593,2.093,4.193,.237,metal,roof)
 B(-2.718,34.662,32.631,1.203,3.056,1.781,sill,condenser)
 // 与高翼相接的白墙沿半径收口。白墙后才是通高的弧形阅览室。
 at(...polar(band,33.713),band,()=>{
  B(0,0,.072,.723,16.511,24.813,white,stone)
  B(0,.086,24.729,.832,16.758,.417,white,6)
  B(-.483,2.694,12.473,.283,11.119,.209,metal,cornice)
 })
 // 内退的一层灰瓦顶玻璃室，面向石桥的是五格低横窗。
 const gi=-.047,go=band
 strip(26.315,1.286,.006,16.268,shade,stone,6,gi,go)
 strip(30.03,6.843,11.45,1.144,shade,stone,6,gi,go)
 strip(28.951,5.747,16.279,.253,white,cornice,6,gi,go)
 for(let j=0;j<5;j++){
  const a=gi+(j+.5)*(go-gi)/5
  at(...polar(a,31.151),a,()=>{
   B(0,0,12.403,3.637,.421,3.871,glass,curtain,.497)
   for(let k=-1;k<=1;k++)B(k*.864,.231,12.635,.062,.106,3.511,frame)
   for(let y of [13.26,15.298])B(0,.234,y,3.475,.129,.122,frame)
   B(0,.042,12.311,3.719,.735,.514,white,stone)
   B(0,.029,15.973,3.694,.696,.391,white,6)
  })
 }
 for(let j=0;j<=5;j++){
  const a=gi+j*(go-gi)/5
  B(...polar(a,31.303),12.439,.477,.763,3.689,white,stone,0,a)
 }
 strip(31.233,1.801,16.283,.258,0x293237,cornice,7,gi,go)
 for(let j=0;j<5;j++)strip(31.558-j*1.131,1.173,16.461+j*.329,.386,j%2?0x373d40:tile,pantile,7,gi,go)

 // 门廊向院内退，分格玻璃前有一对细柱。外缘只用一根粗方柱托住白横梁。
 B(-8.974,37.246,.002,18.841,1.637,.211,sill,stone)
 B(-8.255,36.993,.203,16.818,1.156,.199,0xd1cabb,stone)
 B(-8.243,36.087,.403,16.661,1.356,.163,shade,stone)
 B(-8.621,36.952,.559,17.486,.383,9.558,0x243942,curtain,.412)
 B(-7.29,37.326,4.407,14.629,.437,.751,beam,stone)
 for(let i=0;i<9;i++){
  const x=-14.464+i*1.803
  B(x,37.182,.499,.084,.139,9.595,frame,cornice)
  if(i<8)B(x+.901,37.147,2.204,1.742,.094,.088,0x818b8c,cornice)
 }
 for(let y of [3.668,6.823,9.142])B(-7.295,37.204,y,14.368,.162,.114,frame,cornice)
 for(let x of [-14.311,-7.059]){
  B(x,37.884,.182,.508,.442,10.247,shade,stone)
  B(x,37.886,.199,.618,.556,.421,beam,stone)
 }
 for(let x of [-16.318,-7.945,-6.178,-2.732]){
  for(let s of duo)B(x+s*.109,37.283,1.204,.044,.066,1.044,0x9b9587,cornice)
 }
 B(-17.94,41.687,.014,1.893,2.241,10.859,white,stone)
 B(-17.953,41.676,.028,1.952,2.367,.291,sill,stone)
 B(-17.926,39.306,10.224,1.902,6.959,2.067,white,stone)
 B(-9.299,41.963,10.073,19.213,1.658,2.464,white,6)
 B(-9.266,36.814,10.298,18.881,9.911,.481,shade,stone)
 B(-9.387,36.92,10.794,18.902,10.167,.326,0xb2b4ae,roof)
 B(-9.266,41.969,12.193,19.149,1.693,.394,shade,6)
 B(-17.923,38.729,11.761,1.947,7.838,.813,shade,6)
 B(-9.379,39.913,10.058,16.421,.176,.183,0xc7c7c0,cornice)
 for(let x of [-13.748,-8.764,-3.449]){
  B(x,39.742,10.066,.734,.566,.163,0xfef1c7,bulb,.726)
 }
 // 西壁深色小门和门楣，车道与台阶之间留出一条窄道。
 B(-16.181,37.489,.384,2.751,.187,9.974,white,stone)
 B(-16.072,37.614,.407,1.684,.119,3.422,0x263138,curtain,.137)
 B(-16.062,37.693,3.804,1.828,.244,.161,sill,cornice)
 B(-16.072,37.728,.428,.081,.067,3.323,frame)
 for(let x of [-13.047,-8.32,-3.441]){
  B(x,41.018,10.049,.507,.239,.112,metal,cornice)
 }
 // 门廊上面是浅灰平屋面及几道窄管，右半段覆深灰色金属板。
 B(-9.431,36.986,11.131,18.662,10.171,1.073,0xcecec9,roof)
 B(-9.467,31.392,11.956,18.769,1.998,.286,0xc7ccca,roof)
 B(-1.011,31.014,11.929,2.148,11.279,.368,0xb4bbb9,roof)
 B(-1.487,28.42,13.24,.42,6.219,3.287,shade,stone)
 B(-17.79,33.743,12.297,.357,5.874,.583,metal,cornice)
 for(let i=0;i<4;i++){
  const x=-4.019-i*1.674
  B(x,35.612,12.202,.111,10.462,.172,metal,cornice)
  for(let z of [32.874,36.215,39.514])B(x,z,12.263,.224,.214,.208,0x788487,cornice)
 }
 B(-7.026,39.673,12.237,2.311,1.292,.502,metal,condenser)
 B(-.063,36.949,12.182,.358,10.604,.689,white,cornice)
 strip(36.933,10.932,11.014,1.087,0x53636b,roof,9)
 for(let j=1;j<27;j++){
  let a=band*j/27
  B(...polar(a,36.907),12.106,.059,10.557,.081,0x718388,cornice,0,a)
 }

 // 石桥方向的低弧墙。四扇细窗向东过渡成两扇较宽的长窗。
 strip(42.023,.951,.008,12.436,white,stone,8)
 strip(42.068,1.094,12.323,.281,shade,6,8)
 strip(42.074,1.037,0,.36,sill,stone,8)
 for(let [t,w] of [[.035,.909],[.089,.897],[.142,.905],[.197,.912],[.288,1.788],[.399,1.772],[.469,.896]]){
  at(...polar(t,42.529),t,()=>{
   B(0,.062,2.286,w,.236,7.878,glass,curtain,.482)
   for(let y of [3.701,5.211,6.723,8.232])B(0,.204,y,w+.033,.074,.125,frame)
   B(0,.196,2.179,w+.067,.116,.137,sill,stone)
   for(let s of duo)B(s*w*.5,.189,2.194,.073,.127,7.961,frame,cornice)
  })
 }
 B(.263,39.422,.014,.729,6.122,10.679,shade,stone)
 B(.229,36.344,.019,1.164,1.393,10.593,frame)
 // 南侧坡道下缘是绿篱。栏杆只到坡顶，不穿过院前通道。
 const run=.397,r=43.293
 for(let j=0;j<12;j++){
  const a=.044+j*run/12,t=.044+(j+1)*run/12,y=.027+j*.115
  const p=polar(a,r),q=polar(t,r)
  stroke(...p,...q,.012,1.177,y+.109,sill,stone,.067)
  stroke(...p,...q,y+.104,1.182,.092,0xd7d3c8,stone,.051)
  const f=polar(a,r+.556),g=polar(t,r+.556)
  B(...f,y+.114,.073,.079,1.077,metal)
  for(let h of [.588,1.154])overheadBar(...f,y+h,...g,y+h+.115,.066,metal)
  if(j>=2){
   const u=polar(a,r+1.108),v=polar(t,r+1.108)
   stroke(...u,...v,.036,.761,.71+j*.039,0x4f7035,pine,.096)
  }
 }
 B(...polar(.044+run,r+.556),1.499,.077,.074,1.071,metal)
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
 // 西面按 217.2 秒校方航拍。两座白山墙朝外，楼梯在两道墙之间的窄缝里。
 function rearStair(idx){
  const sign=idx===0?1:-1
  at(left-4.175,-.46,-H,()=>{
   cover(0,0,18.73,8.35)
   B(0,0,.029,18.532,8.247,.386,base,stone)
   B(0,-1.949,.414,18.52,4.459,14.294,white,63,-13.883)
   B(sign*1.288,.337,.394,3.807,.301,14.122,glass,curtain,.246)
   for(let t of duo){
    const wide=t<0,span=wide?8.86:6.218,h=wide?14.882:16.342
    const x=sign*(wide?-4.837:6.178)
    B(x,.511,.402,span,7.749,h-.403,snow,63,-13.869)
    B(x,4.365,.388,span+.011,.16,.237,grey,stone)
    B(x,.44,h-.203,span+.202,8.047,.307,trim,cornice)
    B(x,.48,h+.104,span-.17,7.775,.153,0xb7b3a7,roofFelt)
    for(let q of duo)B(x+q*(span*.5-.075),.453,h+.218,.266,7.982,.361,trim,cornice)
    B(x,4.316,h+.213,span-.289,.236,.293,trim,cornice)
    for(let j=1;j<4;j++)B(x,4.392,j*3.919,span-.144,.047,.076,0xd8d6ce)
    B(x+sign*t*2.144,4.448,2.383,.759,.059,.295,0x4d6f7d)
    if(!wide)B(sign*4.572,4.409,14.497,1.188,.158,1.156,glass,sash,.588)
    for(let j=0;j<3;j++)for(let c of duo){
     const xedge=sign*t*9.271
     B(xedge,c*1.777,1.207+j*4.291,.155,1.253,2.041,glass,sash,.43+j*.129)
    }
   }
   for(let j=0;j<4;j++){
    const h=.187+j*3.991
    B(sign*1.287,2.169,h,3.439,3.769,.257,grey,cornice)
    at(sign*1.287,4.066,0,()=>rails(3.342,h+.249))
    if(j<3)for(let k=0;k<8;k++){
     B(sign*.539,3.47-k*.365,h+.297+.241*k,1.174,.376,.239,0x9c9b90,stone)
     B(sign*2.005,.891+k*.365,h+2.19+.247*k,1.174,.376,.247,0x999b93,stone)
    }
   }
   B(sign*1.296,2.232,14.712,3.639,4.184,.335,grey,cornice)
   B(sign*1.299,4.248,.026,3.417,.792,.253,0xc9c4b7,stone)
   B(sign*1.274,4.864,.012,3.409,.451,.102,0xbcb9aa,stone)
   for(let j=0;j<2;j++)B(sign*1.282,4.442,8.453+j*4.163,3.548,.273,.223,trim,cornice)
  })
 }
 // 二教西廊开口偏向南翼。主墙可辨四格窗、贯通楼洞、再两格窗。
 function rearCourt(){
  const len=opening+.204,top=13.211
  const gap=1.779,cut=4.891,leftEnd=gap-cut*.5,rightEnd=gap+cut*.5
  const width=9.307,r=width*.5
  cover(0,0,width,len,0,.573)
  B(0,0,top-.817,width,len,.859,snow,63,-13.869)
  coping(width+.416,len+.212,top)
  // 廊顶被两道横向小墙分成三格，间距顺着西立面的穿堂错开。
  for(let z of [leftEnd+.25,rightEnd-.19]){
   B(0,z,top+.382,width-.092,.321,.41,0x787a7a,cornice)
   B(0,z,top+.746,width-.051,.384,.141,snow,cornice)
  }
  for(let j=1;j<3;j++){
   B(0,gap,j*4.124-.311,width,cut+.231,.414,snow,cornice)
   at(-r,gap,-H,()=>rails(cut-.412,j*4.124+.103))
   at(r,gap,H,()=>rails(cut-.412,j*4.124+.103))
   B(0,gap,j*4.124-.421,1.424,.317,.114,0xffebc4,bulb,.753)
  }
  for(let [a,b,n]of [[-len/2,leftEnd,4],[rightEnd,len/2,2]]){
   const span=b-a,mid=(a+b)*.5,pitch=span/n
   B(0,mid,.02,width-.767,span,top-.529,0x808888,stone)
   for(let face of duo)at(face*r,mid,face*H,()=>{
    B(0,-.122,.091,span,.362,.28,0x848981,stone)
    for(let j=0;j<3;j++){
     const y=.371+j*4.086
     B(0,-.363,y,span-.259,.29,3.878,0x374c54,curtain,.392+j*.069)
     B(0,-.104,y+1.827,span-.152,.203,.108,0x9b9f9b,6)
     B(0,-.146,y+2.837,span-.162,.401,1.214,0x99a09e,63)
     for(let i=0;i<n;i++){
      const x=pitch*(i+.5-n/2)
      B(x,-.224,y,pitch-.613,.379,.201,0xbec1b9,6)
      B(x,-.194,y+.15,.109,.269,2.738,0x6c787b,6)
     }
    }
    for(let i=0;i<=n;i++){
     const x=(i/n-.5)*(span-.624)
     B(x,.041,.025,.811,.751,top-.412,snow,63,-13.869)
     B(x,.066,.038,.774,.812,.431,base,stone)
    }
   })
   for(let s of duo)B(0,mid+s*(span*.5-.171),.121,width,.348,top-.704,snow,63,-13.869)
  }
  B(-.036,gap,.021,width+.344,cut,.079,0xcfcfc5,stone)
  for(let side of duo){
   let z=gap+side*(cut*.5-.069)
   B(0,z,.109,width,.163,.316,0x7f827e,stone)
   B(0,z,3.453,width,.228,.408,white,63,-3.63)
   for(let u of [-1,0,1]){
    B(u*3.087,z-side*.063,1.343,2.191,.18,1.849,0x364952,sash,.528)
    B(u*3.087,z-side*.128,1.219,2.363,.226,.136,grey,cornice)
   }
   B(side*4.651,gap,3.661,.391,cut+.761,.361,snow,63)
   B(side*4.432,gap+1.727,2.142,.199,.508,.872,0x3d5965,6)
   B(side*4.679,gap+1.827,2.257,.174,.611,.634,0x76868c,6)
  }
  for(let x of [-2.911,2.911])B(x,gap,3.595,.426,1.294,.169,0xfff1cd,bulb,.46)
 }
 // 从食堂看，南面三层方格在靠东的一道蓝绿色玻璃竖窗前断开。
 function southBays(){
  const count=14,p=w/count
  for(let j=0;j<3;j++){
   const y=.462+j*floorH
   for(let k=0;k<count;k++){
    const x=p*(k+.5-count/2)
    if(k===9){
     if(!j){
      at(x,-.437,0,()=>gateGlass(p-.427,3.671,.613,0x28505b,0x748689,4),.182)
      B(x,-.154,.037,p+.546,2.975,.143,0xd1cdc2,stone)
      B(x,.196,3.767,p+.489,1.811,.223,0x526669,6)
      B(x,.206,3.99,p+.521,1.847,.126,0x9ca9a6,cornice)
     }else{
      B(x,-.291,y-.374,p+.058,.276,floorH,0x236568,curtain,.527)
      B(x,-.088,y-.282,p+.076,.253,.386,trim,cornice)
      for(let m of [-1,0,1])B(x+m*p*.24,-.091,y+.011,.118,.178,3.823,0x637f84,6)
      B(x,-.099,y+2.893,p+.013,.146,.139,0x90a9a8,6)
      B(x,-.099,y+1.296,p+.051,.163,.139,0x729493,6)
     }
     continue
    }
    B(x,-1.354,y+.074,p-.274,.628,floorH-.277,0x37535d,curtain,.155+((k+j*3)%7)*.068)
    for(let i of [-1,0,1])B(x+i*p*.207,-.934,y+.297,.109,.233,3.431,0x6e8083,6)
    B(x,-.95,y+2.937,p-.677,.214,.128,0x7c8989,6)
    B(x,-.611,y-.013,p,.994,.508,shade,stone)
    B(x,-.264,y+.994,p-.652,.107,.134,0x646d6e,6)
    B(x,-.606,y+3.487,p,.985,.224,0x687779,6)
    B(x,-.423,y+3.711,p,1.145,.539,snow,63,-13.869)
    if((k+j)%3!==1){
     B(x+.752,-.582,y+.131,1.255,.689,.918,0xb9bfb5,condenser)
    }
   }
  }
  for(let i=0;i<=count;i++){
   const u=i===0?.488-w*.5:i===count?w*.5-.488:(i/count-.5)*w
   B(u,-.644,.417,.974,1.764,12.878,snow,63,-13.869)
   B(u,-.594,.032,1.029,1.866,.468,0x9a9d97,stone)
  }
  const y=.47+3*floorH
  B(0,-.341,y-.032,w+.092,1.057,.417,white,cornice)
  lineOf(count,w-.313,(x,q,k)=>{
   B(x,-1.492,y+.02,q-.084,.262,3.978,0x294953,curtain,.34+((k*7)%11)*.031)
   for(let u of [-1,0,1])B(x+u*q*.283,-1.314,y+.103,.127,.23,3.866,trim,6)
   B(x,-1.318,y+2.842,q-.046,.225,.144,0x72817f,6)
   if(k!==9&&k!==5&&k!==11)B(x-.506,-.661,y+.404,1.218,.71,.987,0xd0d1c9,condenser)
   if(k%3===1)B(x+.967,-.714,y+.402,1.214,.658,.855,0xb5beba,condenser)
  })
  B(0,-.574,eave-.379,w+1.131,2.41,.378,black,cornice)
 }
 // 东南航拍里，南楼面对庭院的一整面是三排方窗。露台上方的深檐被三片纤薄白板挑开，中间没有起独立的小坡顶。
 function teachingSide(idx,inner,shift){
  const n=idx?11:13,p=w/n,ledge=.47+3*floorH
  // 竖墙与楼板形成深窗洞，按照片保留里面的冷色暗玻璃。
  for(let j=0;j<3;j++){
   const y=.47+j*floorH
   for(let k=0;k<n;k++){
    const x=(k+.5-n*.5)*p,entry=!j&&k===(n-1)*.5
    if(entry){
     B(x,-.42,.008,p+.1,1.841,.451,0xbdb6a6,stone)
     for(let i=0;i<3;i++)B(x,1.483-.413*i,0,p+.087,.427,.148*(i+1),i%2?0xa9a89f:0xc7c2b4,stone)
     at(x,-1.012,0,()=>gateGlass(p-1.257,3.553,.36,0x334653,0x8b9391,6),.475)
     B(x,-.891,3.751,p-1.13,.28,.368,0x2d4249,screenWall)
     B(x,.189,3.992,p+.282,2.892,.205,0xc5c6bd,cornice)
     B(x,.284,4.163,p+.367,2.811,.15,0x4c5960,cornice)
     for(let u of duo)B(x+u*p*.37,.684,3.908,.69,.411,.109,0xffedd3,bulb,.5)
    }else{
     const tint0=.123+((j*3+k*6+idx*7+2)%11)*.034
     B(x,-1.493,y+.099,p-.638,.346,3.692,0x2e434b,curtain,tint0)
     for(let u of [-1,0,1])B(x+u*p*.201,-1.236,y+.103,.115,.208,3.569,0x687375,6)
     B(x,-1.241,y+2.891,p-.722,.211,.117,0x69797b,6)
     B(x,-.536,y+.162,p-.766,.086,.124,0x566368)
     if(j){
      B(x,-.51,y+.997,p-.793,.097,.089,0x6f7574,6)
      for(let u of duo)B(x+u*p*.197,-.51,y+.247,.061,.079,.755,0x747f7b)
     }
     if((j+3*k+(inner?0:1))%5===1)B(x+.63,-.822,y+.166,1.151,.657,.929,0xc1c5bb,condenser)
    }
   }
   B(0,-.713,y+3.819,w,1.883,.419,snow,63,-12.15)
  }
  for(let k=0;k<=n;k++){
   const x=!k?.511-w*.5:k===n?w*.5-.511:k*p-w*.5
   B(x,-.641,.452,1.017,1.741,12.726,snow,63,-12.579)
   B(x,-.629,.021,1.034,1.828,.485,base,stone)
  }
  // 灰色收边的浅褐色退台横贯整翼，低机组沿退台后沿排开。
  B(0,-shift*.5-.548,ledge-.072,w+.073,shift+1.472,.235,0xb5ad9f,roofFelt)
  B(0,.159,ledge-.191,w+.332,.364,.384,white,63)
  B(0,.179,ledge+.188,w+.395,.361,.114,trim,cornice)
  B(0,-shift-1.341,ledge+.113,w,.337,3.903,0x34454b,curtain,.273)
  for(let k=0;k<n;k++){
   const x=(k+.5-n*.5)*p
   for(let j of duo)B(x+j*p*.175,-shift-1.143,ledge+.195,.133,.232,3.664,0x637372,6)
   if(!k||k%2===0){
    if(idx&&x>=-6&&x<17)continue
    B(x+.182,-shift-.643,ledge+.166,1.321,.822,1.07,0xe4e0d6,condenser)
   }
  }
  for(let i=0;i<=n;i++){
   const x=i*p-w*.5
   B(x,-shift-1.009,ledge+.127,.268,.644,3.849,0x4d5454,6)
  }
  for(let j=0;j<2;j++)B(0,-shift-1.104,ledge+.727+2.281*j,w-.068,.171,.116,0x647276,6)
  B(0,-shift-.334,eave-.313,w+1.108,2.694,.334,black)
  if(!idx)return
  at(-4.731,-5.227,0,()=>{
   // 航拍可见灰瓦被切掉的矩形缺口、细横梁和三对竖向挑片。
   B(0,-.109,eave+.019,19.936,2.293,1.893,0x262d37,screenWall)
   B(0,1.362,eave-.128,19.496,1.039,.431,0x737982,cornice)
   B(0,-.251,eave-.167,19.789,3.314,.177,0x686b69,roofFelt)
   for(let x of [-5.418,0,5.418]){
    B(x,1.846,ledge+.137,.341,.411,4.891,0xb9b9b0,6)
    B(x,1.832,ledge+.147,.733,.732,.272,0x7b7771,stone)
    B(x,1.112,eave-.101,.393,5.079,.539,snow,cornice)
    for(let j=0;j<5;j++)B(x,.447-j*.382,eave+.416+j*.351,.418,3.861-.654*j,.364,snow,63,-1.512)
   }
  })
 }
 function stair(west,idx){
  if(first)return firstLanding(west,idx)
  if(west)return rearStair(idx)
  // 从东望，靠院的一道白墙较高。北翼的窄缝封窗，南翼则是开放的灰楼梯。
  at(right+3.976,-.46,H,()=>{
   const side=idx?1:-1
   cover(0,0,18.73,7.96)
   B(0,0,0,18.523,7.952,.462,base,stone)
   B(0,-1.829,.462,18.511,4.242,14.1,white,63,-14.351)
   for(let raised of [0,1]){
    const s=raised?side:-side,w=raised?6.303:8.653,x=s*(9.257-w*.5),h=raised?16.044:14.148
    B(x,.265,.459,w,7.47,h-.459,snow,63,-14.897)
    B(x,.291,h-.132,w+.141,7.625,.326,trim,cornice)
    B(x,.259,h+.188,w-.415,6.938,.065,0xb6b1a8,roofFelt)
    for(let k of duo)B(x+k*(w*.5-.128),.252,h-.285,.256,7.471,.637,trim,cornice)
    if(raised)B(side*4.584,4.013,13.922,1.097,.154,1.089,glass,sash,.52)
    for(let j=0;j<3;j++)for(let c of duo){
     const y=.93+j*floorH,z=c*1.789
     B(s*9.294,z,y,.173,2.686,2.989,glass,curtain,.322+.089*j)
     B(s*9.386,z,y,.128,.229,3.001,white,63)
     B(s*9.388,z,y+2.247,.124,2.829,.118,0x818d8d,6)
     B(s*9.352,z,y-.152,.265,2.939,.186,grey,cornice)
    }
   }
   const mid=side*1.172
   B(mid,.403,.457,3.653,.31,13.918,0x354a51,curtain,.352)
   if(!idx)B(mid,3.538,4.238,3.634,.351,9.571,0x364954,curtain,.318)
   for(let j=0;j<4;j++){
    const y=.373+j*4.149
    B(mid,2.381,y-.161,3.535,3.961,.266,white,cornice)
    if(idx&&j)at(mid,4.217,0,()=>rails(3.461,y+.105))
    if(!idx&&j){
     B(mid,3.842,y+.116,3.666,.187,.247,0x7f8681,6)
     B(mid,3.765,y+.124,.119,.127,j===3?.689:3.964,0x718081,6)
    }
    if(idx&&j<3)for(let i=0;i<8;i++){
     B(mid-.872,3.64-i*.378,y+.106+i*.259,1.49,.397,.27,0x9c9f95,stone)
     B(mid+.876,.991+i*.378,y+2.178+i*.259,1.49,.393,.27,0x95958b,stone)
    }
   }
   B(mid,2.31,13.936,3.409,3.663,.342,grey,cornice)
   B(mid,4.154,14.24,3.525,.216,.267,trim,cornice)
   B(mid,4.309,.016,3.332,.671,.234,0xbcb8ac,stone)
  })
 }
 function wing(idx){
  cover(0,0,w,d)
  B(0,0,0,w,d-.066,.47,base,stone)
  const inward=idx===0?1:-1,setback=first?0:idx?5.118:1.647,outer=first||idx?0:2.807
  const retreat=setback+outer,roofZ=-inward*(setback-outer)*.5,ledge=.47+3*floorH
  if(first)B(0,0,.47,w,d-3.26,eave-.47,white,stone)
  else{
   B(0,0,.47,w,d-3.26,ledge-.47,white,63,-12.771)
   B(0,roofZ,ledge,w,d-3.26-retreat,eave-ledge,white,63,-4.138)
  }
  const n=12,bay=w/n
  for(let s of duo)at(0,s*d/2,s>0?0:PI,()=>{
   if(!first){
    if(idx===1&&s>0)return southBays()
    return teachingSide(idx,s===inward,s===inward?setback:outer)
   }
   const shift=0,glazed=false
   for(let i=0;i<=n;i++){
    let x=i===0?.31-w/2:i===n?w/2-.31:i*bay-w/2
    B(x,-.827,.472,.62,1.66,12.514,snow,stone)
    B(x,-.956-shift,13.346,.339,.488,3.896,trim)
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
     B(x,-1.531-(j===3?shift:0),y+(entry?0:a),bay-.702,.224,entry?3.85:3.76-a,entry?glass:glazed?sky:0x304753,entry?curtain:sash,v)
     if(entry){
      for(let r=0;r<3;r++)B(x,.763-r*.302,.153*r,bay-.136,1.969-.617*r,.153,0xaca59c,stone)
      B(x,.447,y+3.621,bay+.59,1.34,.237,trim,cornice)
     }else if(j<3){
      if(glazed)B(x,-.437,y+a,.24,1.934,3.75-a,snow,stone)
      if(!glazed)B(x,-.218,y+.918,bay-.59,.084,.085,grey)
     }else if((k+idx)%2===1){
      B(x+1.203,-.786-shift,y+.118,1.328,.697,.97,0xb8babe,condenser)
     }
    }
   }
   B(0,-.336-shift,eave-.316,w,2.99,.29,black)
  })
  for(let i=0;i<8;i++){
   let y=eave+i*.46,depth=(d+2.07-retreat)*(1-i/8)
   const color=tint(black,1.035+.013*i),z=roofZ
   if(!first&&idx===1&&i<4){
    // 补足缺口两边的瓦檐。中央的三道悬片与露台上方的暗槽相交。
    const left=-5.176,right=14.718
    const a=-.5*(w+1.24),b=-a,cut=3.659-i*.827
    B((left+a)*.5,z,y,left-a,depth,.46,color,pantile)
    B((right+b)*.5,z,y,b-right,depth,.46,color,pantile)
    B((left+right)*.5,z+cut*.5,y,right-left,depth-cut,.46,color,pantile)
   }else B(0,z,y,w+1.24,depth,.46,color,pantile)
   for(let s of duo)B(s*(w/2+.73),z,y,.332,depth-1.074,.463,snow,first?stone:63)
  }
  B(0,roofZ,eave+3.68,w+1.295,.71,.219,trim,roof)
  for(let s of duo){
   if(first)B(s*(w/2+.924),roofZ,eave+.474,.137,4.067,1.41,shade,screenWall)
   else{
    // 山墙中央大窗上端略呈拱形，两侧的百叶更细，窗下有一道压边。
    const u=s*(w*.5+.947)
    B(u,roofZ,eave+.113,.151,1.189,2.124,shade,screenWall)
    B(u,roofZ,eave+2.227,.156,.891,.218,shade,screenWall)
    B(u,roofZ,eave+2.438,.155,.44,.131,shade,screenWall)
    for(let t of duo)B(u,roofZ+t*1.182,eave+.115,.153,.498,2.427,shade,screenWall)
    B(u+s*.097,roofZ,eave+.91,.132,1.293,.141,white,63)
    B(u,roofZ,eave+.038,.286,3.274,.147,grey,cornice)
   }
  }
 }
 function westHall(){
  if(!first)return rearCourt()
  // 西面连楼在二层以上。中间两层是深灰窗间墙，两头各留一段露天栏杆。
  const len=opening+.214,w=8.418
  cover(0,0,w,len,0,.49)
  for(let j=1;j<=3;j++){
   const y=j*floorH+.147
   B(0,0,y,w,len,.408,snow,6)
   if(j<3)for(let s of duo)for(let t of duo)at(s*4.024,t*6.067,H,()=>rails(3.224,y+.411))
  }
  B(0,0,4.71,8.251,8.917,8.456,shade)
  for(let s of duo)at(s*4.11,0,s*H,()=>{
   for(let k=-1;k<=1;k++)for(let j=0;j<2;j++){
    B(k*2.709,.051,5.469+j*floorH,2.294,.238,2.87,glass,sash,.515-.054*k+.15*j)
    B(k*2.711,.22,5.273+j*floorH,2.347,.184,.15,0x797875,6)
   }
   for(let v of duo)B(4.261*v,.03,0,.435,.476,13.401,0x494948,stone)
   B(0,.133,12.989,8.956,.346,.423,0x534e4d,6)
  })
  coping(8.91,9.134,13.408)
 }

 // 校方 162.12、194.5 秒，西侧楼梯间有一条窄窗和菱形石饰。露台后面可见山墙的竖百叶。
 // 从水边反看，北、中两座楼梯间上面开敞，南端一座是玻璃窗。两边不能镜像复制。
 function firstLanding(west,idx){
  const glaze=0x445c60,brown=0x484a4a,h=16.99
  at(west?left-3.98:right+3.98,-.281,west?-H:H,()=>{
   const low=west?13.363:h
   cover(0,0,18.736,8.246)
   B(0,0,0,18.507,7.892,.379,base,stone)
   B(-3.447,-1.79,.379,11.536,4.42,h-.379,white)
   B(5.791,-1.786,.379,6.921,4.431,low-.379,white)
   B(-8.655,2.15,.361,1.136,3.276,h-.364,grey)
   B(-8.595,3.817,.549,.896,.184,h-.927,glaze,curtain,.344)
   B(-9.149,3.937,.36,.188,.215,h-.294,white)
   for(let n=1;n<4;n++)B(-8.599,3.948,.375+n*floorH,.998,.121,.264,trim)
   if(west){
    B(-6.529,2.13,.381,3.203,3.737,h-.379,snow)
    B(5.674,2.175,.381,7.125,3.608,low-.379,white)
    for(let i=-3;i<=3;i++)B(-6.458,4.034,15.082+i*.21,.242+.438*(3-abs(i)),.111,.214,0x545654)
    for(let i=0;i<2;i++)B(-6.432,4.046,3.688+.709*i,.673,.117,.237,0x626361)
    // 凹廊内的底层玻璃门向里退了一级，窄侧墙收在白柱之后。
    B(-1.462,1.614,.353,6.976,2.61,3.471,0x25363b)
    for(let s of duo){
     B(-1.458+s*2.472,3.024,.387,1.943,.174,3.618,glaze,pane,.273)
     B(-1.458+s*.722,3.072,.41,1.314,.178,2.878,0x293d3e,pane,.433)
     B(-1.458+s*.148,3.198,1.317,.063,.088,1.066,0xaea891)
    }
    B(-1.458,3.092,3.292,2.894,.148,.662,glaze,pane,.365)
    B(-1.447,3.202,1.762,6.745,.058,.112,0xcdc29a,6)
    B(-1.441,3.453,3.917,7.286,1.527,.292,brown,6)
    for(let j=0;j<2;j++)B(-1.454,4.786-j*.529,.007,7.478-j*.051,.55,.185*(j+1),0xc4bbaa,stone,-.787)
    B(-1.431,3.739,4.142,7.081,.189,12.848,glaze,pane,.442+.062*idx)
    for(let j=0;j<=6;j++)B(-4.895+1.16*j,3.911,4.119,.096,.194,12.821,0x575c5b)
    for(let j=1;j<=3;j++){
     const y=.421+j*floorH
     B(-1.418,3.88,y-.402,6.983,.323,.327,brown)
     B(-1.423,3.912,y+2.624,6.977,.173,.082,0x73756f)
     if(j!==3&&idx<2){
      B(5.521,4.026,y+1.208,4.281,.175,.966,0x344650,sash,.36+.094*j)
      B(5.531,4.091,y+1.113,4.456,.205,.107,grey,6)
     }
    }
    // 低三层的屋面只在外沿装短栏，四层玻璃角窗一直转到露台里面。
    B(2.298,1.972,13.393,.192,4.093,3.434,glaze,curtain,.501)
    for(let i=0;i<4;i++)B(2.401,.307+i*1.133,13.391,.175,.1,3.419,trim)
    at(-3.42,0,0,()=>coping(11.998,8.125,h))
    at(5.827,.004,0,()=>coping(7.097,8.09,low,grey))
    at(5.941,3.764,0,()=>rails(6.238,low+.465))
    at(8.946,-.035,H,()=>rails(7.355,low+.465))
   }else{
    B(-5.78,2.155,.369,4.613,3.628,h-.359,snow)
    B(5.035,2.139,.379,8.436,3.654,h-.372,snow)
    B(-1.334,.423,.439,4.331,.192,h-.562,0x2f3d42,curtain,.347)
    for(let j=1;j<4;j++){
     const y=.472+j*floorH
     B(-1.321,2.156,y-.351,4.424,3.631,.354,0x85847c,6)
     B(-1.322,3.962,y-.406,4.457,.162,.378,0x516163)
     if(idx===2){
      B(-1.304,3.837,y,4.241,.142,3.828,glaze,sash,.591)
     }else{
      at(-3.309,2.295,-H,()=>rails(2.974,y))
      if(j===3)at(-1.293,3.858,0,()=>rails(4.027,y))
     }
    }
    B(-1.331,2.136,h-.42,4.473,3.714,.432,snow)
    at(0,0,0,()=>coping(18.858,8.192,h))
   }
   for(let s of duo){
    const tall=s<0?h:low
    for(let j=0;j<(tall===h?4:3);j++)for(let i=0;i<(west?4:2);i++){
     const z=west?-2.785+i*1.847:-1.831+i*3.402
     B(s*9.276,z,1.068+j*floorH,.137,west?1.104:1.267,2.626,glass,sash,.189+.086*((i+j+idx)%7))
     B(s*9.321,z,.961+j*floorH,.2,west?1.265:1.424,.113,grey,6)
    }
   }
  })
 }

 // 一教的三幢两层端楼。深砖墙、三格凹窗和向水敞开的白色外框。
 function annex(idx){
  const dark=0x454349,bay=4.344,edge=0x272f31,metal=0x747a77
  cover(-1.818,0,13.79,12.104)
  B(-1.818,0,0,13.506,11.613,.397,base,stone)
  B(-1.818,0,.397,13.506,10.477,9.16,dark,fired)
  for(let s of duo)at(-1.816,s*5.887,s>0?0:PI,()=>{
   for(let k=-1;k<=1;k++){
    let x=k*bay
    for(let j=0;j<2;j++){
     let y=.424+j*4.449
     B(x,-.539,y,3.522,.277,3.847,0x294958,curtain,.36+((k+idx+j+3)%4)*.12)
     for(let r of duo)B(x+r*.573,-.36,y,.075,.118,3.835,edge)
     B(x,-.364,y+2.591,3.507,.141,.112,edge)
     if(j){
      B(x,-.302,4.108,3.519,.516,1.191,white,stone)
      B(x,-.221,5.291,3.526,.647,.112,grey,cornice)
      if((k+idx*2+(s>0?1:0))%4!==3){
       B(x+.971,.035,5.404,1.097,.692,.929,0xd6d1c7,condenser)
       B(x+1.682,.052,4.117,.074,.078,2.102,metal)
      }
     }
    }
   }
   for(let k of [-1.5,-.5,.5,1.5])B(k*bay,-.22,.05,1.02,1.047,8.67,dark,fired)
   B(0,-.192,8.717,14.052,1.148,1.028,dark,fired)
   B(0,.341,9.505,14.126,.189,.195,edge,6)
  })
  at(-1.818,0,0,()=>coping(14.115,12.685,9.739,0x383b40))
  // 临池一侧的主墙向内退。上层栏杆绕到侧面，朝南的一侧有三道通高竖缝。
  at(4.972,0,H,()=>{
   B(0,1.968,.006,12.146,4.226,.283,0xbcb5a9,stone)
   B(0,4.398,.01,9.341,.677,.147,grey,stone)
   B(0,4.076,.204,9.21,.227,.101,0xe9e1ce,stone)
   for(let j=0;j<2;j++){
    let y=j?4.447:.298
    B(0,.042,y,10.583,.188,3.712,0x283639)
    for(let i=-2;i<=2;i++){
     let x=i*2.051
     B(x,.163,y,1.942,.144,3.533,j?0x385058:0x24393c,pane,.201+.084*((5+i+j+idx)%7))
     B(x,.296,y+2.755,2.05,.111,.095,metal)
     if(i||j)B(x,.26,y,.067,.13,3.572,edge)
     B(x,.292,y+1.071,2.023,.104,.153,j?edge:0xcdbf92,6)
    }
    for(let s of duo){
     B(s*5.94,1.732,y,.346,.421,3.831,snow,stone)
     B(s*5.923,1.773,j?8.004:3.73,.352,3.378,.27,grey,stone)
     if(j)at(s*5.933,1.657,H,()=>rails(2.588,4.445))
    }
    for(let x of [-2.547,2.547]){
     B(x,2.031,j?8.269:3.823,.176,3.836,.189,white)
     B(x,2.032,j?8.169:3.723,.271,1.336,.12,0xfff0d7,bulb,.365)
    }
   }
   for(let s of duo){
    B(s*.924,.289,.283,.089,.153,2.812,metal)
    B(s*.067,.285,.28,.092,.142,2.811,metal)
    B(s*.238,.396,1.078,.074,.089,1.061,0xcfc8b4)
    B(s*5.107,3.407,.289,2.021,1.273,8.872,snow,stone)
    B(s*5.117,3.421,.297,2.033,1.284,.248,grey,stone)
    B(s*5.722,.221,.304,.787,.528,8.921,dark,fired)
    B(s*4.027,2.093,3.648,.208,4.011,.342,white)
    B(s*4.031,2.071,8.14,.217,3.894,.327,white)
   }
   // 前额梁下还有一层浅色格栅，侧翼三道竖缝收在檐板内。
   for(let i=0;i<3;i++)B(-3.633+i*.832,3.794,4.421,.442,.452,4.067,snow,stone)
   B(0,1.992,3.989,12.358,4.212,.456,snow,cornice)
   B(0,2.025,8.458,12.382,4.213,.628,snow,cornice)
   B(0,2.003,9.086,12.649,4.5,.236,trim,roof)
   B(0,4.103,8.928,12.406,.185,.177,trim,6)
   B(0,2.328,9.329,12.213,3.634,.065,0x747573,roofFelt)
   at(.081,3.846,0,()=>rails(8.735,4.446))
   wallSign(5.238,4.059,3.475,'第一教学楼',1.559,.512,0x255783,snow,false)
  })
 }

 // 二教北翼东端，57.8、66.1 和 173.1 秒可见深色平顶附楼。白色低厅接到楼梯间，厅下留南北向的人行通道。
 function eastAnnex(){
  const x=-61.523,z=39.821,w=17.316,d=18.825,h=7.184
  soft(x,z,w,d,0,.836)
  at(x,z,0,()=>{
   B(0,0,0,w,d,.392,0x898987,stone)
   B(0,0,.392,w-.953,d-.657,h-.392,white,63,-6.904)
   B(0,0,h-.336,w+.172,d+.332,.378,snow,cornice)
   // 棋盘状深灰平屋面收在白边之内；短边各留一道下水槽。
   B(0,0,h+.031,w-.254,d-.246,.146,0x3f424b,roofFelt)
   for(let s of duo){
    B(s*(w*.5-.171),0,h+.047,.311,d,.596,snow,63)
    B(s*(w*.5-.166),0,h+.626,.384,d+.147,.136,trim,cornice)
    B(0,s*(d*.5-.194),h+.082,w-.638,.405,.435,grey,63)
    B(0,s*(d*.5-.157),h+.506,w-.603,.463,.124,trim,cornice)
    B(0,s*(d*.5-.689),h+.154,w-.736,.184,.082,0x222632)
   }
   for(let j=-2;j<=2;j++)B(3.143*j,0,h+.159,.058,d-1.583,.066,0x555963)
   // 东立面是通长深玻璃，外面是一排高白片，不照搬教学楼的层高与方格窗。
   at(w*.5,0,H,()=>{
    B(0,-.364,.524,d-1.343,.371,5.594,0x35505c,curtain,.514)
    B(0,-.19,.384,d-.474,.558,.418,grey,cornice)
    for(let i=-7;i<=7;i++){
     const x=i*1.121
     B(x,.087,.772,.316,.753,5.377,snow,63,-5.369)
     B(x-.089,.484,.778,.124,.115,5.281,0xdad9d2)
    }
    for(let i=1;i<3;i++)B(0,-.049,.675+1.826*i,d-2.973,.214,.12,0x59656a,6)
    B(0,.086,6.106,d+.132,.84,.78,snow,63,-6.966)
    B(0,.4,6.057,d+.139,.244,.157,grey,cornice)
   })
   for(let s of duo)at(0,s*d*.5,s>0?0:PI,()=>{
    B(0,-.141,.344,w-.944,.449,.351,grey,cornice)
    B(0,-.186,.661,w-1.324,.239,5.619,0x4c676c,curtain,.415)
    for(let k=-2;k<=2;k++){
     const p=k*(w-1.609)*.245
     B(p,-.068,.635,.329,.447,5.612,snow,63,-6.441)
     if(k<2)B(p+1.925,-.03,1.222,.12,.216,4.719,0x687579,6)
    }
    for(let j=0;j<2;j++)B(0,-.032,.784+j*2.758,w-1.557,.225,.188,0x79878b,6)
    B(0,-.097,6.134,w-.242,.483,.773,snow,63,-6.47)
   })
   B(-w*.5+.356,0,.354,.513,d-.393,6.56,snow,63,-6.877)
  })
  const cx=-74.467,cz=39.917
  soft(cx,cz,8.956,11.593,0,.531)
  at(cx,cz,0,()=>{
   B(0,0,0,9.273,11.758,.147,0xb9b3a4,stone)
   B(0,0,4.182,9.322,11.712,.404,white,cornice)
   B(0,0,4.556,9.151,11.461,.134,0xb4b4ad,roofFelt)
   for(let s of duo){
    const z=s*5.696
    B(0,z,4.387,9.434,.458,.561,snow,63)
    B(0,z,4.92,9.517,.501,.119,trim,cornice)
    for(let k of duo){
     const x=k*3.281
     B(x,z*.955,.143,.55,.555,4.062,snow,63,-3.917)
     B(x,z*.955,.148,.642,.636,.482,base,stone)
     B(x,z*.928,3.912,.721,.866,.361,grey,cornice)
     B(x-.556*k,z*.947,.145,.292,.361,4.092,white,63,-3.951)
    }
    B(0,z*.673,4.038,.484,1.451,.156,0xffefd6,bulb,.394)
    for(let k=0;k<2;k++)B(0,z+s*(k*.435+.344),.008,7.471,.463,.126-k*.067,k?0xc8bead:0xc2b7a7,stone)
   }
   at(4.368,0,-H,()=>{
    gateGlass(5.915,3.678,.311,0x344e5c,0x808a87,6)
    for(let v of duo)B(v*3.759,.057,.074,.962,.276,3.923,white,63)
    B(0,.224,3.66,8.211,.784,.324,white,cornice)
   },.161)
  })
 }
 if(!first)eastAnnex()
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
   // 两院间的二层廊架，下方为露天穿行道。横梁逐跨落到柱头。
   for(let x of duo)B(x*2.597,0,3.794,.663,74.102,.387,white,stone)
   for(let i=-6;i<=6;i++){
    let z=i*D/6
    if(abs(i)!==3){
     B(0,z,3.889,5.31,.489,.292,white)
     B(0,z,8.244,5.308,.493,.291,white)
    }
    if(!(i%2)){
     B(0,z,3.753,1.814,.566,.143,trim)
     B(0,z,3.691,1.705,.437,.084,0xfff4d5,bulb,.38)
    }
    if(i%6&&abs(i)!==3)for(let s of duo)B(s*2.613,z,.023,.656,.553,.554,base,stone)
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
  rect(-127.15,z,2.521,14.926,walk)
  rect(-130.719,z+6.183,9.711,2.684,tile)
  rect(-126.651,z-6.183,6.002,2.684,tile)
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
 // 航拍 37.45、188.5 秒里，条石从三段木色台面伸到池岸，树池嵌在台面之间。
 for(let z of [-106.269,-76,-45.731]){
  const depth=z===-76?16.762:10.432
  B(-47.205,z,.008,4.703,depth,.104,0x847a6c,stone)
  B(-45.167,z,.105,.573,depth,.087,0xd3c9b4,stone)
  for(let i=0;i<10;i++){
   const x=-45.666-i*.399
   B(x,z,.106,.389,depth-.117,.095,[0xa57453,0x9b6d50,0xab7853,0xb68460][(i*7)%4])
  }
  for(let t of duo){
   B(-47.184,z+t*(depth*.5-.126),.111,4.727,.262,.102,0xb9b2a2,stone)
   B(-47.109,z+t*(depth*.272),.199,4.052,.093,.032,0x79634e)
  }
 }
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
 track([[-182.79,60],[-111.411,60]],2.288,walk)
 // 217.2 秒可见西廊外的树列和两排单车。留出偏南的通道，不挡中轴线。
 reserve(-174.616,60.971,15.237,10.546)
 rect(-175.222,61.348,15.892,7.127,'#c9c3b3',0,.487)
 for(let i=0;i<6;i++)rect(-180.546+i*2.24,61.593,.124,5.63,'#b0aca0')
 rect(-111.623,93.568,6.813,7.766,'#c3bfae',0,.346)
 rect(-111.641,97.624,3.864,7.361,'#cfccb9')
 const yardSeed=seed
 for(let s of duo){
  for(let k=0;k<4;k++)parkedCycle(-172.957-k*1.137,61.559+s*4.769,s>0?PI-.409:-.303,[0x324d54,0x564740,0x6b8181,0x8e6442][k],k%3===1)
  for(let i=0;i<2;i++){
   const z=61.548+s*(8.719+i*7.732)
   hedge(-179.314,z-2.833,-179.314,z+2.833,1.163,.911,0x557439)
   tree(-179.298,z,8.713+i*.912,.344+i*.112)
  }
 }
 for(let k=0;k<8;k++){
  const x=-163.514+k*9.271
  if(abs(x+111.623)>6.62)tree(x,97.256+k%2*.383,8.375+1.206*cos(k*1.31),.226+k*.058)
 }
 seed=yardSeed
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
 // 北楼附楼下的铺地从沿路树池接到单层连厅。庭院东口保留两条分叉小路，其间有几丛矮灌木。
 rect(-63.218,39.776,23.29,20.737,'#c8c1af',0,.476)
 rect(-74.457,52.123,7.621,16.077,'#c9c2ae',0,.392)
 rect(-125.558,25.046,5.421,8.654,'#cec7b8',0,.272)
 for(let j=0;j<4;j++)rect(-125.554,21.459+j*2.039,5.201,.121,'#b9b5a5')
 rect(-75.027,59.896,4.818,6.336,'#c8bfa8',0,.226)
 for(let s of duo){
  rect(-76.589,60+s*3.132,4.766,.189,'#e0d1b9')
  rect(-78.88,60+s*1.632,.198,3.118,'#e0d1b9')
 }
 for(let [x,z,h,w] of [[-113.735,64.021,1.263,2.68],[-106.936,66.189,1.444,2.285],[-109.633,55.973,1.127,2.512],[-102.765,61.8,.878,1.738],[-93.632,58.803,1.098,2.413],[-83.228,61.812,.692,1.647]]){
  fill(oval(x,z,w*.638,w*.512),'#789545')
  B(x,z,.034,w,w*.674,h*.697,0x4d753e,pine)
  B(x+.098,z-.137,h*.698,w*.723,w*.545,h*.293,0x668739,pine)
 }
 for(let z of [28.923,93.251])for(let x of [-158,-146,-136.883,-118,-99.51,-87])tree(x,z,6.11,.31)
}

// 阳澄湖校区行政楼：双长坡屋脊白色四层院落楼，前端双深青玻璃竖井与内凹门厅退台
function yAdmin(){
 // 手绘图的两翼平行向东，局部坐标以西端竖窗为前立面。
 // 为容纳两侧道路和南面的停车区，统一缩放墙、体块与遮阴范围。
 const across=.784,along=.641,up=.907
 const block=(x,z,y,w,d,h,...args)=>B(x*across,z*along,y*up,w*across,d*along,h*up,...args)
 const footprint=(x,z,w,d,...args)=>cover(x*across,z*along,w*across,d*along,...args)
 const cWall=0xf2f3ef,cWallBright=0xf7f8f4,cWallShade=0xe4e6e1
 const cPlinth=0x8d9298,cBeam=0xe2dfd5,cStepA=0xd4d2ca,cStepB=0xc8c6be
 const cRoof=0x3d454e,cRoofTop=0x4a535d,cDeck=0x687078,cCoping=0x4f5760
 const cShaft=0x1c4b52,cGlass=0x274f59,cLobbyGlass=0x1e454e
 const cSpandrel=0x2e4c53,cAlu=0x87999e,cSeam=0xc8cdc9,cLouver=0x363f47

 // 地面树障与阴影覆盖：两翼、前门厅与台阶、后连廊，以及无阴影中庭防生树
 footprint(-15.5,0,12.2,76.2)
 footprint(15.5,0,12.2,76.2)
 footprint(0,31.6,19.0,13.6,0,.92)
 footprint(0,39.8,15.6,3.4,0,.35)
 footprint(0,-26.75,19.0,7.6,0,.85)
 footprint(0,1.0,19.0,48.2,0,0)
 footprint(0,-34.25,19.0,7.6,0,0)

 const floorH=4.0,baseY=.65,eaveY=baseY+floorH*4 // 16.65
 const corniceTop=eaveY+.45 // 17.10

 // 南侧外墙的二、三楼是分开的方窗，底层横窗更宽，第四层退到灰瓦檐下。
 // 依校方航拍 162 秒和招生指南旧照处理内外两排开间，南端留出楼梯玻璃缝。
 const plaster=63
 function drawWingSide(cx,s,z0,z1,outer){
  const south=outer&&s===1,end=south?-25.613:z0,n=outer?12:9
  const step=(z1-end)/n,x=cx+s*5.642
  const room=(z,y,w,h,d,col,k,v=0,t=.11)=>block(x+s*t,z,y,d,w,h,col,k,v)
  room((z0+z1)/2,baseY,z1-z0,12.014,.23,cWallBright,plaster,-11.477,.011)
  for(let j=0;j<n;j++){
   const z=end+(j+.5)*step
   for(let f=0;f<4;f++){
    const lit=.146+.089*((11*j+f*5+(s<0?2:1))%8)
    const y=baseY+4*f,w=step*(f===3?.929:f===0?.845:.687),h=f===3?2.674:f===0?2.509:2.389
    if(!f&&south&&j===0)continue
    room(z,y+.677,w,h,.217,f===0?0x344b54:0x3f525b,sash,lit,.182)
    room(z,y+.54,w+.282,.144,.391,0xc8c9c3,cornice,0,.261)
    if(f===1||f===2){
     room(z,y+3.018,w+.128,.108,.259,cWallBright,cornice,0,.229)
     room(z,y+1.479,w,.082,.107,0x758286,6,0,.314)
    }
   }
   room(z-step*.482,12.659,.293,3.789,.318,cWallBright,plaster,-15.067,.177)
  }
  room((z0+z1)/2,12.476,z1-z0,.296,.61,cWallBright,cornice,0,.11)
  room((z0+z1)/2,12.763,z1-z0,.093,.674,0x9ba19c,cornice,0,.13)
  room((z0+z1)/2,16.249,z1-z0,.393,.34,cRoofTop,cornice,0,.113)
  if(south){
   const stair=-28.341
   room(stair,.639,5.044,15.873,.251,0x2f505a,curtain,.324,.213)
   for(let u of [-1.612,-.18,1.317])room(stair+u,.701,.117,15.591,.159,0x667477,cornice,0,.389)
   for(let j=0;j<4;j++){
    room(stair,1.222+3.989*j,5.158,.221,.217,cAlu,cornice,0,.391)
    room(stair,3.684+3.989*j,5.136,.115,.139,cSpandrel,cornice,0,.391)
   }
   for(let u of duo)room(stair+u*2.622,.625,.323,15.804,.475,cWallBright,plaster,-15.262,.324)
  }
  for(let z of [end+step*3,end+step*(n-3)]){
   room(z,.427,.161,16.285,.199,0xaeb3af,6,0,.383)
   for(let y of [1.436,5.592,9.632,13.772])room(z,y,.331,.116,.247,0x7a8583,6,0,.384)
   room(z,.223,.327,.291,.396,0x7b8680,6,0,.447)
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
    block(cx,zc,yi,innerHalf*2,len,stepH,cWall,plaster,-15.5)
   }
   let slopeW=hw0-innerHalf
   for(let s of duo){
    // 深灰瓦坡向前后山墙各出挑0.48米形成真实山墙阴影
    block(cx+s*(innerHalf+slopeW*.5),zc,yi,slopeW,len+.96,stepH,roofShades[i],pantile,1)
   }
  }
  // 屋脊压顶（可积雪）与两侧深灰天沟檐口
  block(cx,zc,corniceTop+rise,.96,len+1.16,.38,cRoofTop,roof)
  for(let s of duo)block(cx+s*6.28,zc,corniceTop-.14,.26,len+.24,.16,cRoof,cornice)
  // 西山墙整面白墙，窄压顶延伸到挑檐之下。
  for(let k of duo)block(cx,(k>0?z1:z0)+k*.078,corniceTop+.047,11.249,.161,.171,cWallBright,cornice)
 }

 // 217.2 和 220 秒的西面。两座楼梯间比外侧白墙高，玻璃井内侧各有
 // 一道竖条窗。南塔顶为深色格网，北塔顶为浅色平面。
 function westTower(s){
  const mid=15.504*s,panel=s*13.911
  block(mid,34.223,.02,12.109,7.461,.617,cPlinth,stone)
  block(mid,32.665,.637,12.115,4.351,13.481,cWall,plaster,-15.5)
  block(s*18.83,35.417,.583,5.463,4.949,13.723,cWallBright,plaster,-15.5)
  block(s*18.828,34.004,14.29,5.711,7.416,.246,cBeam,cornice)
  block(s*18.824,34.044,14.532,5.278,7.177,.112,0xb8b4a9,roof)
  for(let u of duo){
   block(s*18.834,34.027+u*3.618,14.558,5.56,.216,.297,cWallBright,plaster,-15.5)
   block(s*18.834+u*2.649,34.01,14.553,.211,7.269,.308,cWallBright,plaster,-15.5)
  }
  // 两条楼梯井的玻璃前有细密的横梃，内侧的窄窗显著更细。
  block(s*12.831,32.88,.613,6.786,4.722,16.892,cWall,plaster,-15.5)
  block(s*10.172,36.084,.607,1.461,4.127,16.985,cWallBright,plaster,-15.5)
  block(s*11.76,36.206,.631,.488,4.386,16.994,cWallBright,plaster,-15.5)
  block(s*15.79,36.083,.612,.741,4.371,17.068,cWallBright,plaster,-15.5)
  block(s*11.199,37.628,.686,.674,.193,16.368,0x34545c,curtain,.388)
  block(panel,37.043,.673,3.275,.241,16.474,0x3c5356,curtain,.475)
  for(let j=0;j<4;j++){
   const y=.67+j*4.058
   block(panel,37.246,y,3.31,.275,.344,cSpandrel,cornice)
   block(s*11.202,37.714,y,.677,.118,.224,cBeam,cornice)
   for(let t=1;t<=3;t++){
    block(panel,37.259,y+1.042*t,3.314,.143,.078,0x778284,6)
    block(s*11.201,37.739,y+1.04*t,.677,.083,.081,cAlu,6)
   }
  }
  for(let j=-2;j<=2;j++)block(panel+j*.801,37.328,.648,.101,.102,16.569,0x616e72,6)
  block(s*12.877,37.413,17.091,6.971,2.492,.578,cWallBright,plaster,-15.5)
  block(s*12.823,34.454,17.573,7.093,8.438,.303,cCoping,cornice)
  block(s*12.827,34.481,17.878,6.82,8.265,.174,s>0?0x484f57:0xbcb9b0,roof)
  if(s>0){
   for(let i=-2;i<=2;i++)block(s*12.827+i*1.217,34.49,18.043,.113,7.607,.101,0x687077,6)
   for(let i=-3;i<=3;i++)block(s*12.827,34.493+i*1.017,18.117,6.385,.086,.076,0x868885,6)
  }
  // 透过西侧楼梯塔的深玻璃能辨出三道半层平台，薄钢框压在玻璃前面。
  for(let j=0;j<3;j++){
   const y=1.057+j*5.239
   block(panel,37.237,y+2.63,3.297,.136,.179,0x303c42,cornice)
   overheadBar((panel-1.62*s)*across,37.213*along,y*up,(panel+.983*s)*across,37.213*along,(y+2.566)*up,.108,0x34454a)
  }
  for(let j=0;j<3;j++)block(panel,38.502+j*.431,0,4.016,.438,.64-j*.21,j%2?cStepA:cStepB,stone)
  for(let j=0;j<3;j++)block(s*18.834,37.919,baseY+4.146*j,5.39,.133,.133,cSeam,6)
  for(let z of [-11.212,9.683]){
   block(mid+s*1.628,z,20.107,.314,.356,1.523,0xaab0af,6)
   block(mid+s*1.628,z,21.613,.441,.422,.131,cRoofTop,6)
  }
 }


 // 东廊南北不对称。67.4、69.8 秒可见北塔上四列机组，南面是短坡顶外伸的小楼。
 function drawEastTower(s){
  if(s<0){
   block(-15.496,-34.726,0,12.079,6.452,baseY,cPlinth,stone)
   block(-15.496,-33.842,baseY,12.079,4.836,16.019,cWall,plaster,-15.172)
   for(let [x,w] of [[-20.94,1.208],[-19.012,.703],[-12.011,5.143]]){
    block(x,-36.873,.637,w,2.327,16.549,cWallBright,plaster,-15.404)
   }
   block(-16.477,-36.783,16.266,5.135,2.654,.971,cWallBright,plaster,-15.56)
   block(-19.853,-36.844,16.342,1.217,2.468,.931,cWallBright,plaster,-15.502)
   block(-19.871,-37.785,.741,.979,.166,15.662,0x28424e,curtain,.295)
   block(-16.551,-36.699,.718,4.366,.248,15.622,cShaft,curtain,.492)
   for(let j=1;j<4;j++){
    const y=.629+j*3.865
    block(-16.554,-36.872,y,4.418,.22,.312,cSpandrel,cornice)
    block(-19.865,-37.946,y,1.006,.189,.227,cBeam,cornice)
   }
   for(let u of [-1.293,.053,1.433])block(-16.577+u,-36.934,.804,.122,.148,15.47,cAlu)
   for(let j=0;j<3;j++)block(-9.398,-33.991,1.455+j*4.351,.193,2.612,2.47,cGlass,sash,.216+j*.194)
   block(-15.497,-34.764,16.674,12.079,6.579,.198,cDeck,roof)
   for(let u of duo){
    block(-15.497+u*5.901,-34.774,16.829,.299,6.612,.524,cWallBright,plaster)
    block(-15.497+u*5.901,-34.774,17.339,.421,6.739,.119,cCoping,cornice)
    block(-15.497,-34.771+u*3.148,17.215,11.818,.397,.223,cCoping,cornice)
   }
   for(let j=0;j<4;j++){
    const x=-19.813+1.915*j
    block(x,-34.685,16.848,1.677,3.038,.178,cBeam,cornice)
    block(x,-34.708,17.007,1.356,2.553,1.042,0xe0dfd9,condenser)
    for(let u of duo)block(x,-34.709+u*.593,18.021,.963,1.017,.116,0x616c6d,screenWall)
   }
   // 北端门洞较窄，浅蓝围边雨棚覆盖台阶上方。
   for(let j=0;j<4;j++)block(-16.514,-38.064-j*.504,0,4.466,.522,.641-.159*j,j%2?cStepA:cStepB,stone)
   block(-16.514,-37.232,0,4.416,1.326,.642,cStepA,stone)
   block(-16.51,-37.211,.651,4.291,.179,3.266,0x354859,curtain,.465)
   for(let j=-2;j<=2;j++)block(-16.51+j*1.02,-37.358,.647,.119,.185,3.36,cAlu)
   for(let u of duo)block(-16.528+u*.267,-37.516,1.693,.094,.198,1.173,cAlu)
   block(-16.516,-38.26,4.184,4.599,3.296,.262,0x538aa4,pane,.325)
   block(-16.516,-39.88,4.1,4.695,.163,.295,0x77a4b2,cornice)
   return
  }
  block(15.479,-34.856,0,12.181,6.716,baseY,cPlinth,stone)
  block(15.475,-34.838,baseY,12.12,6.709,10.415,cWall,plaster,-10.026)
  block(19.436,-34.947,11.039,4.323,6.869,.223,cBeam,cornice)
  for(let u of duo){
   block(19.414+u*2.074,-34.922,11.214,.219,6.865,.569,cWallShade,plaster)
   block(19.457,-34.924+u*3.313,11.212,4.172,.261,.576,cWallBright,plaster)
  }
  block(17.704,-38.258,.626,1.838,.237,10.443,0x385461,curtain,.398)
  for(let j=0;j<3;j++){
   block(17.715,-38.421,.64+3.485*j,1.882,.164,.292,cSpandrel,cornice)
   block(9.346,-35.092,1.366+3.248*j,.19,2.316,1.978,cGlass,sash,.251+.117*j)
  }
  // 小坡顶与主屋脊同向，向连廊一侧出挑。
  const x=13.206
  for(let j=0;j<7;j++){
   const y=11.014+j*.408,w=4.269-.537*j
   block(x,-34.902,y,2*w-.967,6.791,.418,cWall,plaster,-12.544)
   for(let side of duo)block(x+side*(w-.264),-34.928,y,.653,7.61,.429,0x3f4551,pantile,1)
  }
  block(x,-34.925,13.869,1.411,7.769,.213,cRoofTop,roof)
  block(13.084,-38.213,baseY,4.791,.194,3.268,0x345363,curtain,.636)
  for(let k=-2;k<=2;k++)block(13.084+k*1.197,-38.338,baseY,.139,.167,3.367,cAlu)
  block(13.079,-38.845,4.124,5.578,1.516,.216,cBeam,cornice)
  for(let j=0;j<3;j++)block(13.084,-38.543-j*.573,0,5.281,.582,.641-.207*j,j%2?cStepA:cStepB,stone)
 }

 // 1. 东西两翼主体（四层长体块、坡屋顶白山墙、前后玻璃竖井塔楼）
 for(let s of duo){
  let cx=s*15.5
  // 主体基座、内退白墙体芯与挑出白檐口（z-31.5..+30.5）
  block(cx,-.5,0,12.12,62.0,baseY,cPlinth,stone)
  block(cx,-.5,baseY,11.12,62.0,eaveY-baseY,cWall,plaster,-15.5)
  block(cx,-.5,eaveY,12.52,62.0,.45,cWallBright,cornice)

  drawWingSide(cx,s,-31.5,30.5,true)
  drawWingSide(cx,-s,-23.0,25.0,false)

  // 前后连廊与主翼交界处的内侧齐平实墙收口与四层高窗（消除缝隙）
  for(let [jz0,jz1] of [[25.0,30.5],[-31.5,-23.0]]){
   let jlen=jz1-jz0,jzc=(jz0+jz1)*.5
   block(s*9.69,jzc,baseY,.50,jlen,eaveY-baseY,cWall,plaster,-15.5)
   block(s*9.37,jzc,baseY+floorH*3+.58,.14,jlen-.9,2.74,cGlass,sash,.28)
   block(s*9.36,jzc,baseY+floorH*3+.46,.16,jlen-.6,.12,cWallBright,cornice)
  }

  // 深灰长坡屋顶与前后白色山墙
  drawPitchedRoof(cx,-31.5,30.5)
  // 西侧玻璃井高出两端的白墙，东端南北不对称。
  westTower(s)
  drawEastTower(s)
 }

 // 2. 朝+z中央内凹三层连接门厅、一层浅色石梁门廊与灰顶小退台
 // 2.1 一层门厅平台与前侧四级宽台阶（最大延伸至 z41.4 < 42）
 block(0,36.7,0,18.88,4.6,baseY,cStepA,stone)
 for(let i=0;i<4;i++){
  let sh=baseY*(1-(i+1)/5),sz=39.0+(i+.5)*.60
  block(0,sz,0,14.6,.60,sh,i%2?cStepB:cStepA,stone)
 }
 for(let s of duo){
  block(s*7.55,40.2,0,.50,2.40,.74,cBeam,cornice)
  block(s*8.62,39.5,0,1.64,1.0,.18,cStepB,stone)
 }

 // 中间门厅顶上是一整片浅色退台。前廊对着西边草坪，穿过后能到中庭，两侧门扇内收。
 block(0,36.657,4.268,18.826,4.893,.339,0xc4c2b9,cornice)
 block(0,36.148,4.559,18.801,5.794,.311,0xaca9a2,roofFelt)
 for(let j=-4;j<=4;j++)block(j*2.131,36.473,4.863,.069,4.697,.054,0x888780,6)
 block(0,39.012,4.241,18.912,.37,.602,cBeam,cornice)
 block(0,39.084,4.809,18.988,.264,.149,cCoping,cornice)
 for(let x of [-8.92,-5.932,5.932,8.92]){
  block(x,38.62,baseY,.729,.824,.397,cPlinth,stone)
  block(x,38.62,1.041,.567,.654,3.244,cWallBright,plaster,-3.858)
 }
 block(0,29.601,4.374,18.898,8.453,7.892,cWall,plaster,-11.087)
 block(0,29.901,0,18.859,9.262,baseY,0xbab7ac,stone)
 block(0,29.908,.607,5.643,9.303,.048,0xcec3ae,stone)
 block(0,29.847,4.259,5.789,9.344,.126,0xcecbc3,cornice)
 for(let s of duo){
  block(s*6.148,29.938,baseY,6.616,9.112,3.735,cWallBright,plaster,-3.955)
  block(s*2.85,29.99,.675,.303,9.115,.659,cPlinth,stone)
  for(let j=0;j<2;j++){
   block(s*2.796,27.781+j*4.379,1.659,.234,3.153,1.951,cLobbyGlass,sash,.484)
   block(s*2.645,27.781+j*4.379,1.543,.378,3.42,.141,cBeam,cornice)
  }
  for(let dz of [-1,1]){
   const z=29.965+dz*4.663
   block(s*6.053,z,baseY,6.104,.21,3.582,cLobbyGlass,curtain,.461)
   for(let n=-2;n<=2;n++)block(s*6.015+n*1.474,z+dz*.163,baseY,.134,.129,3.598,cAlu)
   block(s*6.076,z+dz*.191,3.448,6.112,.148,.141,cAlu)
   block(s*2.414,z,baseY,1.214,.221,3.58,0x45636b,curtain,.495)
   block(s*1.77,z+dz*.056,.659,.141,.247,3.599,cAlu)
   block(s*1.775,z-dz*.829,.699,.167,1.676,3.348,0x406673,curtain,.45)
   block(s*1.756,z-dz*1.603,.663,.191,.155,3.495,cAlu)
   block(s*1.579,z-dz*1.324,1.633,.106,.092,1.29,0xb9af9b,6)
  }
 }
 for(let z of [26.421,29.817,33.165,36.99])block(0,z,4.176,1.475,.442,.098,0xfbecd1,bulb,.787)
 for(let z of [26.671,33.226])block(0,z,.646,3.018,2.116,.048,0x95624b)
 // 西面北半是大格窗，南半六道窄窗分成两组三扇，正中间的白墙较宽。
 block(0,33.834,4.896,18.776,.268,7.365,0x3f5b60,curtain,.397)
 for(let i=0;i<=6;i++)block(-6.122+i*1.079,34.022,4.909,.111,.163,7.236,0x455051,6)
 for(let k=0;k<8;k++)block(-2.834,34.04,5.167+k*.936,6.688,.138,.101,0x6a7575,6)
 for(let z of [-7.783,8.016])for(let j=0;j<7;j++)block(z,34.058,5.498+j*.979,2.71,.155,.125,cAlu,6)
 block(.797,34.114,12.044,14.996,.619,.739,cWallBright,plaster,-11.615)
 block(-6.324,34.116,4.832,.501,.701,7.568,cWallBright,plaster,-11.602)
 block(4.11,34.085,4.87,7.418,.683,7.315,cWallBright,plaster,-11.621)
 for(let q of [1.009,2.081,3.158,4.917,5.977,7.062]){
  block(q,34.495,4.913,.36,.173,6.735,0x223b43,curtain,.282)
  block(q,34.557,8.289,.361,.123,.115,0x73817f)
 }
 // 朝院内的两排明窗和露台。
 block(0,24.60,4.35,18.88,1.20,.24,cBeam,cornice)
 block(0,24.40,0,12.0,1.20,.44,cStepA,stone)
 block(0,23.50,0,12.0,.70,.22,cStepB,stone)
 block(0,25.26,5.02,18.4,.24,3.34,cGlass,curtain,.40)
 block(0,25.26,8.96,18.4,.24,3.12,cGlass,curtain,.28)
 block(0,25.12,8.36,18.88,.54,.60,cWallShade,stone)
 block(0,25.10,12.08,18.88,.60,.68,cWallBright,plaster,-15.5)
 for(let i=-3;i<=3;i++)block(i*2.55,25.04,4.59,.30,.56,8.17,cWallBright,plaster,-15.5)

 // 三层中央连厅灰平屋面、女儿墙压顶与低矮采光天窗
 block(0,29.50,12.25,18.88,8.20,.18,cDeck,roof)
 block(0,34.08,12.76,18.88,.86,.16,cCoping,roof)
 block(0,25.08,12.76,18.88,.68,.16,cCoping,roof)
 block(0,29.50,12.43,6.4,2.8,.48,cWallShade,cornice)
 block(0,29.50,12.91,5.8,2.2,.14,cGlass,curtain,.18)

 // 2024 年校方航拍可见院内的树梢，用户视频里也能看到地面的叶影。主路和两端台阶保持贯通。
 block(0,1.0,0,18.88,48.0,.102,0xc2b8a8,stone)
 for(let s of duo){
  block(s*6.141,1.0,.1,1.878,46.4,.033,0xb7aea0,stone)
  block(s*2.171,1.0,.099,.137,45.614,.034,0x9f9588)
 }
 for(let j=-3;j<=3;j++)block(0,1.3+j*6.078,.113,17.219,.143,.034,0xa9a192)
 const plantedSeed=seed
 for(let [x,z,h,v] of [[-4.913,8.682,9.423,.634],[4.949,3.622,8.427,.413],[-4.919,-9.377,7.728,.234]]){
  block(x,z,.114,3.841,5.117,.272,0x989385,stone)
  block(x,z,.367,3.973,5.245,.117,0xc4bfb4,cornice)
  block(x,z,.473,3.366,4.592,.083,0x856542)
  tree(x*across,z*along,h,v,{trunk:.61,crown:.804})
 }
 seed=plantedSeed
 // 东连廊靠内的窄窗有深色立框，廊下留照明和防撞柱脚。
 for(let x of [-7.4,-2.5,2.5,7.4])for(let z of [-23.6,-29.9]){
  block(x,z,.105,.877,.861,.499,cPlinth,stone)
  block(x,z,3.766,.866,.964,.467,cBeam,cornice)
 }
 for(let x of [-4.918,0,4.918])block(x,-26.735,4.115,.396,1.252,.148,0xffebce,bulb,.741)
 for(let level of [4.615,8.363])for(let q=-2;q<=2;q++)block(q*1.211,-27.657,level,.177,.364,3.367,cAlu)

 // 4. 后部退凹三层连接廊桥（一层开敞柱廊可通达中庭，二三层白色竖片玻璃连廊）
 block(0,-26.75,0,18.88,7.6,.12,0xd4d3cb,stone)
 for(let px of [-7.4,-2.5,2.5,7.4]){
  for(let pz of [-23.6,-29.9]){
   block(px,pz,.12,.64,.64,4.12,cWallBright,plaster,-15.5)
  }
 }
 block(0,-26.75,4.24,18.88,7.5,.34,cWallShade,cornice)
 // 东廊的护墙和楼板间可以望见后一排树，中央是一道较窄的竖向格窗。
 block(0,-26.797,4.57,5.852,1.31,7.444,cGlass,curtain,.413)
 for(let f of [0,1]){
  const y=4.58+f*3.74
  if(f)block(0,-26.739,y-.348,18.88,7.493,.348,cWallShade,cornice)
  for(let face of duo){
   const z=-26.76+face*3.492
   block(0,z,y,18.884,.397,.788,cWall,plaster,-15.5)
   block(0,z,y+.792,18.874,.434,.123,cBeam,6)
   block(0,z,y+.984,18.872,.152,.138,cAlu,6)
   for(let i of [-8.932,-3.312,3.312,8.932])block(i,z,y+.111,.521,.561,3.491,cWallBright,plaster,-15.5)
  }
 }
 block(0,-26.746,11.494,18.879,7.72,.622,cWallBright,cornice)
 // 后连廊平灰屋顶与压顶
 block(0,-26.75,12.119,18.88,6.6,.18,cDeck,roof)
 for(let faceSign of duo)block(0,-26.75+faceSign*3.62,12.06,18.88,.64,.16,cCoping,roof)
}
// 阳澄湖校区第一食堂：双不对称银灰/深灰坡顶、白色竖窗长墙、深灰竖向塔体、大台阶与空中连接廊
function yParkingStrip(x,z,n,axis=0){
 const w=2.995*n
 reserve(x,z,w+.733,6.669,axis)
 pen.save();pen.translate(x,z);pen.rotate(-axis)
 rect(0,0,w+.43,5.921,'#a6a49e',0,.236)
 for(let j=0;j<=n;j++)rect(j*2.995-w/2,0,.145,5.831,'#ebe9dc')
 for(let u of duo)rect(0,u*2.899,w+.15,.177,'#f2efe3')
 pen.restore()
}
function yAdminCourt(){
 const saved=seed
 // 航拍可见南北两片浅色车位，北排绕过楼角沿树阵折向一教。
 reserve(-242,-45.391,49.435,31.845)
 reserve(-242,-118.752,49.435,32.377)
 rect(-242,-45.791,46.801,23.295,'#a7a49c',0,.536)
 rect(-242,-115.955,46.801,25.748,'#a3a19a',0,.536)
 rect(-219.619,-132.128,14.362,32.048,'#a3a49f',0,.535)
 for(let k of duo){
  yParkingStrip(-242+k*13.331,-36.774,6)
  yParkingStrip(-242+k*15.873,-53.712,4)
  yParkingStrip(-242+k*13.412,-108.434,6)
  yParkingStrip(-242+k*12.634,-125.467,5)
 }
 yParkingStrip(-215.973,-137.504,7,H)
 rect(-242,-27.232,13.874,16.794,'#c6bca7',0,.691)
 for(let k of duo){
  hedge(-242+k*5.11,-34.107,-242+k*5.11,-19.322,1.329,1.135,0x58703a)
  hedge(-242+k*6.118,-33.586,-242+k*23.513,-33.586,1.501,1.254,0x587938)
  flowers(-242+k*16.467,-20.49,9.735,1.749,13)
  for(let j=0;j<4;j++)tree(-242+k*(7.591+j*5.184),-29.284,6.541+.419*sin(j),.338)
 }
 // 侧门并不在南立面中央。靠近东端玻璃楼梯间，浅蓝雨棚下是窄阶，南边留出下车位置。
 rect(-227.167,-62.753,13.038,8.91,'#c9bdac',0,.41)
 rect(-238.554,-59.885,19.812,3.895,'#c5baa6',0,.561)
 rect(-242,-57.671,5.403,5.678,'#c5baa6',0,.473)
 for(let j=0;j<8;j++)rect(-245.461+j*1.886,-59.907,.145,3.705,'#a69e91')
 rect(-225.653,-61.39,17.391,4.176,'#c4bba8',0,.25)
 rect(-218.718,-84.011,9.054,34.097,'#c3b8a7',0,.515)
 for(let u of [-2,-1,0,1,2])rect(-218.718,-84.011+u*5.761,8.933,.172,'#e0d8c8')
 stamp('yMain',-227.079,-66.843,0,()=>{
  for(let k=0;k<4;k++)B(0,2.147-k*.401,0,4.992,.417,(k+1)*.151,k%2?0xbebdb2:0xcac2b1,stone)
  B(0,.212,.025,5.018,.769,.593,0xc4bbad,stone)
  B(0,-.209,.596,3.062,.232,2.859,0x2b5263,curtain,.519)
  for(let u of [-2,-1,0,1,2])B(u*.753,-.058,.606,.091,.125,2.912,0x9ba9aa,6)
  B(0,-.073,2.945,3.101,.148,.141,0x9ba9aa,6)
  for(let u of duo)B(.207*u,.084,1.593,.063,.154,1.047,0xb6bcb6,6)
  for(let j=0;j<5;j++)B(0,.357+j*.861,4.019,6.581,.855,.146,0x97babc,pane,.318)
  for(let j=-3;j<=3;j++)B(j*1.076,1.969,3.904,.125,4.971,.184,0xbcc3be,6)
  B(0,4.234,4.001,6.682,.219,.215,0xb1bfc3,cornice)
  for(let u of duo){
   B(u*3.127,3.891,.015,.176,.207,4.025,0x969c9a,6)
   B(u*3.127,3.898,.007,.447,.452,.514,0x7f8382,stone)
   B(u*4.674,4.715,.018,2.569,.912,.364,0x9c998a,stone)
   B(u*4.674,4.716,.373,2.623,.928,.117,0xd1c8b8,cornice)
   B(u*4.674,4.736,.459,2.348,.699,.405,0x568042,pine)
  }
 })
 // 车数按两片场地缩减，空出中线与西北角的转弯区。
 for(let [x,z,a,c] of [[-247.843,-36.804,.027,0xdaddda],[-260.073,-36.76,PI,0x8a4b53],[-256.431,-53.713,0,0x314c69],[-260.037,-108.414,PI,0xe4e2da],[-253.917,-108.422,0,0x3e4448],[-224.998,-125.426,.021,0x405b6e]]){
  northParkedHatchback(x,z,a,c)
 }
 seed=saved
}
// 2023 学院照片与 2026 轨道交通学院照片都拍到了这块人字砖地。
// 旧照中活动展板挡住了底座，用较新的照片补回细钢柱、两块分开的浅弧棚。
function yDiningSquare(){
 const teal=0x355453,cream=0xe9dfbe,slate=0x8b9492
 const left=-190.161,right=-146.799,north=166.933,south=181.326
 reserve(-168.392,173.97,44.378,15.574)
 rect((left+right)*.5,(north+south)*.5,right-left+.622,south-north+.559,'#c6c3b9',0,.35)
 const dx=(right-left)/8,dz=(south-north)/3
 for(let i=0;i<8;i++)for(let j=0;j<3;j++){
  const x=left+(i+.5)*dx,z=north+(j+.5)*dz
  rect(x,z,dx-.132,dz-.129,'#767871')
  rect(x,z,dx-.303,dz-.314,'#958971')
  // 以成对的垂直和水平砖块划分颗粒，分隔带保留为暖白整条。
  for(let k=0;k<7;k++)for(let m=0;m<6;m++){
   const a=x+(k-3)*.698,b=z+(m-2.5)*.715
   const flip=(k+m)%2
   for(let s of duo){
    const hue=['#827868','#827669','#797364','#948873'][(i+j+k*3+m+(s+1))%4]
    rect(a+(flip?.167:0)*s,b+(flip?0:.17)*s,flip?.278:.642,flip?.649:.287,hue)
   }
  }
 }
 for(let i=0;i<=8;i++)rect(left+dx*i,(north+south)*.5,.356,south-north+.071,'#e2dfd3')
 for(let i=0;i<=3;i++)rect((left+right)*.5,north+dz*i,right-left+.056,.343,'#e2dfd3')
 function display(cx,cz,w,n){
  at(cx,cz,PI,()=>{
   const span=w/n
   B(0,0,.011,w+.711,1.194,.233,0x949488,stone)
   hedge(.33-w/2,-.264,w/2-.33,-.264,.894,.682,0x56753a)
   for(let k=0;k<=n;k++){
    const u=(k-n*.5)*span
    B(u,0,.091,.141,.149,2.766,teal,6)
    B(u,0,.076,.241,.273,.388,slate,stone)
    B(u,.028,2.493,.097,1.456,.083,teal,6)
    for(let r=-2;r<=2;r++)B(u,.047+r*.308,2.717-r*r*.057,.074,.343,.104,teal,6)
    if(k<n){
     const x=u+span*.5
     B(x,0,.871,span-.11,.148,1.398,0xbcbfb8,6)
     B(x,.079,.946,span-.274,.071,1.232,k%2?0x9c4037:0x566a69,6)
     for(let i=-1;i<=1;i++){
      const px=x+i*span*.282
      B(px,.123,1.031,span*.258,.035,1.06,0xf1ecdc,6)
      B(px,.147,1.968,span*.198,.019,.064,i===0?0x893c35:0x487074,6)
      B(px,.147,1.524,span*.189,.026,.29,[0x63787f,0x8c9c8a,0xb8765c][(k+i+1)%3],6)
      for(let h of [1.214,1.323])B(px,.151,h,span*.198,.017,.036,0x9a9487,6)
     }
    }
   }
   for(let r=-2;r<=2;r++){
    B(0,.047+r*.358,2.834-r*r*.072,w+.502,.378,.144,cream,roof)
    if(abs(r)===2)B(0,.047+r*.423,2.536,w+.543,.098,.096,teal,6)
   }
   for(let u of duo){
    B(u*(w/2+.119),.012,2.718,.081,.732,.117,teal,6)
    bush(u*(w/2+.995),-.09,1.512,0x61833c)
   }
  })
 }
 display(-171.182,180.582,8.76,3)
 display(-159.958,180.593,8.917,3)
 // 树坑在方格交点，树下是摆放单车的短排。留出从南侧宿舍过来的路口。
 for(let [x,z]of [[-179.332,176.514],[-163.062,176.53],[-152.199,176.565]]){
  rect(x,z,1.694,1.641,'#927f63')
  for(let s of duo){
   B(x+.831*s,z,.015,.114,1.766,.16,0xbab5a7,stone)
   B(x,z+.823*s,.017,1.567,.115,.159,0xbab5a7,stone)
  }
  tree(x,z,6.845,.317,{trunk:.65,crown:.802})
 }
 for(let k=0;k<4;k++)parkedCycle(-160.789+k*1.093,176.57,.111+.085*sin(k),[0x366b80,0x273c4a,0xb57355,0x678679][k],k%2===0)
 for(let k=0;k<3;k++)parkedCycle(-151.462,169.121+k*1.126,H-.123+.062*k,[0x407383,0x345064,0x835558][k],k===1)
 for(let k=0;k<3;k++)bush(-148.138-k*1.777,180.275,1.732+k*.188,k===1?0x4d7233:0x6d8738)
}


function yDiningForecourt(){
 const saved=seed
 // 以二教和田径场定向。通往入口的大台阶在北面，收货区沿后墙布置。
 reserve(-170,114.332,42.363,15.51)
 reserve(-170,166.769,45.512,18.372)
 rect(-170,114.818,41.317,14.237,'#c0b6a7',0,.685)
 rect(-169.359,165.243,41.531,16.049,'#b2ada3',0,.487)
 // 航拍 171.36 秒，东侧有深色方砖嵌条，格纹绕角延续到南收货口前。
 reserve(-148.013,139.744,5.981,52.669)
 rect(-148.442,139.551,4.524,49.754,'#c6bfb4')
 rect(-157.335,161.203,17.894,9.474,'#c6bfb4')
 for(let x of [-146.423,-146.866,-149.798])rect(x,139.683,.172,46.52,'#898780')
 for(let k=0;k<11;k++)rect(-148.422,117.548+4.524*k,4.018,.172,'#898780')
 for(let x of [-154.006,-158.529,-163.053])rect(x,161.143,.176,8.623,'#898780')
 for(let z of [161.139,165.411,165.845])rect(-156.381,z,19.779,.176,'#898780')
 for(let [a,b] of [[120.942,123.517],[129.546,141.987],[148.131,159.703]]){
  hedge(-146.251,a,-146.251,b,.585,.769,0x496638)
 }
 for(let [a,b] of [[-163.357,-158.686],[-152.106,-147.833]])hedge(a,166.254,b,166.254,.738,.764,0x546b3c)
 for(let k=0;k<6;k++)rect(-186.854+k*6.52,114.462,.144,13.516,'#e2dcd1')
 for(let z of [109.37,115.18,120.669])rect(-170,z,40.515,.144,'#e9e1d3')
 yDiningSquare()
 for(let x of [-184.671,-180.278,-176.26]){
  tree(x,111.941,7.329,.364)
  bush(x,111.941,2.749)
 }
 for(let u of duo)for(let j=0;j<3;j++){
  const x=-164.387+u*(10.244+j*1.42)
  parkedCycle(x,116.019,H+.09*cos(j),[0x33839c,0x3e5764,0x7d775a][j],j===2)
 }
 // 航拍中靠近球场的一段白色双排遮棚。
 at(-183.747,167.103,0,()=>{
  for(let k of duo){
   B(0,k*1.661,2.861,11.845,3.191,.165,0xe0e1dc,roof)
   B(0,k*1.134,3.021,11.845,1.885,.134,0xe9e9e2,roof)
   for(let j of [-1,0,1])B(j*5.496,k*1.764,.012,.133,.137,2.861,0x677375,6)
  }
  for(let j=-3;j<=3;j++)parkedCycle(j*1.417,-1.556,H+.134*sin(j),j%2?0x374b51:0x7d4641,j===3)
 })
 seed=saved
}
function yRestaurant(){
 const wallWhite=0xf2f1eb,wallShade=0xe4e3dc,trimWhite=0xfaf9f3
 const plinthCol=0xb6b3ac,stepA=0xd7d3ca,stepB=0xcac6bd,cheekCol=0xbfbbb2
 const towerDark=0x454b52,towerDeep=0x363c43,towerCap=0xdcdcd6
 const roofSilver=0xbec6ce,roofSilverAlt=0xb1bac3
 const roofSlate=0x76808a,roofSlateAlt=0x6b757f,roofDeck=0x868d94
 const glassDark=0x2c4452,glassCurtain=0x3c5f70,glassTeal=0x346572
 const aluLight=0xcfd5da,portalRed=0x9e3430,canopyBlue=0x7fa4ba,shadowVoid=0x232b32,plaster=63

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
   if(coreW>.2)B((xl1+xr1)*.5,czCore,y,coreW,dCore,dh+.02,wallWhite,plaster,-12.35)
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

 // 北部餐厅占用挑高大台阶后的空间，东面一层的商铺退到白柱以内。
 const floorY=2.868,soffit=7.928,shop=-16.174
 const lid=0x3c4e62,steel=0x384450
 B(-9.439,.499,0,13.475,24.202,.453,plinthCol,stone)
 B(-9.439,.499,.446,13.475,24.202,floorY-.464,wallShade,stone)
 B(-8.246,-14.301,0,11.09,5.401,floorY+.003,wallShade,stone)
 B(-1.434,8.391,0,29.533,11.218,floorY-.053,plinthCol,stone)
 B(-5.737,9.384,floorY-.058,17.634,9.48,.058,0xeadbc5,stone)
 B(-17.982,-1.51,4.062,3.635,30.97,8.291,wallWhite,plaster,-12.35)
 B(-10.6,-6.197,3.726,11.188,21.609,8.625,wallWhite,plaster,-12.35)
 B(-10.6,-3.492,floorY,11.188,16.222,.911,wallWhite,stone)
 B(-9.385,-14.296,floorY,8.811,5.423,.914,wallWhite,stone)
 B(-15.152,9.184,floorY,2.099,9.638,9.484,wallWhite,plaster,-12.35)
 B(-8.012,9.276,soffit,12.53,9.55,12.35-soffit,wallWhite,plaster,-12.35)
 B(-17.01,15.293,0,5.624,2.593,.465,plinthCol,stone)
 B(-17.01,15.293,.459,5.624,2.593,8.903,wallWhite,plaster,-12.35)
 // 白色门框在台阶上方连续挑出，内侧玻璃退进两米多。
 B(-10.81,15.287,soffit,18.11,2.581,1.462,wallWhite,stone)
 B(-11.205,14.823,11.947,17.539,2.611,.402,wallWhite,cornice)
 B(-18.911,15.518,9.383,1.48,1.473,1.132,0xeff1eb,condenser)
 B(-17.215,15.487,9.383,1.386,1.412,1.069,0xe3e5df,condenser)
 B(-19.751,15.361,9.371,.174,2.559,.194,towerCap,roof)
 // 中厅与灰塔之间开一扇面向用餐区的展示窗。
 B(4.804,-2.195,0,13.211,29.61,floorY-.046,wallWhite,stone)
 B(3.192,-6.224,floorY-.054,16.41,21.65,9.431,wallWhite,plaster,-12.35)
 B(7.069,8.61,floorY-.051,8.692,8.04,9.432,wallWhite,plaster,-12.35)
 B(.774,9.229,floorY-.053,4.982,9.557,.053,0xeadbc5,stone)
 B(.462,8.619,soffit,5.209,8.04,12.25-soffit,wallWhite,stone)
 B(2.949,13.291,floorY-.051,.545,1.627,5.4,wallWhite,stone)
 B(.7,13.267,soffit,5.066,1.613,1.441,wallShade,stone)
 B(-5.638,9.213,soffit-.223,17.237,9.329,.253,lid)
 // 膳食科餐厅照片可见蓝色吊顶、木格栅、条灯和悬挂花架。进深、桌数按模型空间估计。
 at(-5.753,4.636,0,()=>{
  B(0,0,0,16.808,.359,4.808,0x9b714c,stone)
  B(0,.288,1.333,16.51,.45,2.023,0x374353,curtain,.398)
  B(0,.648,1.139,16.573,.714,.219,0xded6c5,stone)
  for(let k=-2;k<=2;k++){
   let x=3.238*k
   B(x,.472,3.396,3.052,.279,.741,0x274754,cornice)
   for(let s=-1;s<=1;s++)B(x+s*.704,.643,3.618,.533,.111,.341,0xf0e1b5,bulb,.772)
   B(x,.656,3.28,3.098,.543,.085,0xb78e59)
   B(x,.812,3.266,2.779,.127,.086,0xffedc0,bulb,.86)
   B(x-1.584,.548,1.368,.087,.112,1.896,steel)
   for(let k of duo){
    B(x+.51*k,.755,1.365,.713,.391,.073,0xdae6df)
    B(x+.51*k,.764,1.429,.544,.296,.089,k>0?0xce9755:0x7d9e59)
   }
  }
 },floorY)
 for(let s of duo)at(-5.773+s*8.354,9.428,-s*H,()=>{
  B(0,0,0,8.958,.175,4.819,0xe7d2af,stone)
  B(0,.173,1.257,6.442,.239,2.677,0x49656e,sash,.548)
  B(0,.275,1.11,6.532,.443,.154,wallWhite,stone)
  for(let i of [-2.146,0,2.146])B(i,.324,1.247,.132,.164,2.711,0xd2c7b0)
 },floorY)
 for(let i=0;i<35;i++)B(-13.87+i*.483,9.279,soffit-.403,.138,8.791,.192,0x825330)
 for(let i=0;i<8;i++){
  for(let z of [7.102,11.333])B(-13.185+2.098*i,z,soffit-.467,.121,2.909,.073,0xfff2db,bulb,.96)
 }
 B(-5.684,13.437,soffit-.487,16.658,.507,.429,0xe2cdab,stone)
 for(let col of [-10.563,-1.361])at(col,9.864,0,()=>{
  B(0,0,0,2.732,6.173,.029,0xd1c2af,stone)
  for(let row of [-1.734,1.734])at(0,row,0,()=>{
   for(let x of [-.67,.67]){
    B(x,0,.013,.13,.522,1.064,0x4f4740)
    B(x,0,.047,.416,.631,.101,steel)
   }
   B(0,0,1.081,2.59,1.198,.171,0xddb378)
   for(let s of duo)for(let x of [-.637,.637]){
    for(let u of duo)B(x+u*.383,s*.926,.021,.074,.557,.646,0x5c4836)
    B(x,s*.921,.633,.889,.717,.121,0x9eb842)
    B(x,s*1.272,.611,.883,.098,.884,0xbf8b4e)
    B(x,s*1.279,1.473,.96,.141,.112,0xdaad73)
   }
  })
  B(0,0,3.188,.799,6.191,.127,0xb67b42)
  for(let i of [-2.93,-.17,2.93])for(let s of duo)B(.373*s,i,3.193,.061,.059,1.665,steel)
  for(let i=-3;i<=3;i++)at(0,i*.81,0,()=>{
   B(0,0,3.304,.343,.326,.326,0xa7452e)
   B(0,0,3.58,.443,.401,.188,0x446c2b,pine)
   for(let s of duo)B(.22*s,.071*s,3.536,.204,.277,.291+(i%2)*.071,0x639347,pine)
  })
 },floorY)
 B(-5.716,9.258,floorY-.024,16.793,9.574,.035,0xe7d9bf,stone)

 // 1C 右侧三层平顶翼楼 (x:+11.4..+19.8, z:-16.6..+13.8) 与衔接暗柱廊 (x:+7.6..+11.4, z:+12.6..+13.8)
 B(15.60,-1.40,0,8.40,30.40,.46,plinthCol,stone)
 B(15.60,-1.40,.46,8.40,30.40,11.89,wallWhite,plaster,-12.35)
 B(9.50,13.20,0,3.80,1.20,.46,plinthCol,stone)
 B(9.50,13.20,.46,3.80,1.20,11.89,wallWhite,plaster,-12.35)
 // 右侧前角微挑白体块 (x:+16.6..+19.9, z:+13.8..+14.6)
 B(18.25,14.20,0,3.30,.80,.46,plinthCol,stone)
 B(18.25,14.20,.46,3.30,.80,12.24,wallWhite,plaster,-12.35)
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
 // 灰塔迎面为实墙，窄窗夹在西侧，沿楼层各有一个浅色方盒。
 B(5.385,17.391,.133,4.418,.196,13.773,0x373b42,stone)
 B(5.389,17.418,13.774,4.571,.254,.194,0x232a33,cornice)
 B(7.295,17.518,.543,.306,.079,12.695,0x243440,curtain,.396)
 B(7.655,15.737,.562,.161,1.093,12.61,0x283a42,curtain,.314)
 for(let j=0;j<4;j++){
  let y=2.201+3.074*j
  B(7.307,17.635,y,.617,.227,.418,0xe2e0d8,cornice)
  B(7.699,15.706,y,.267,1.182,.427,0xe2e0d8,cornice)
  B(7.325,17.782,y+.118,.415,.063,.211,0xf8ddaa,bulb,.77)
 }
 B(5.29,17.331,.063,4.866,.636,.374,0x615f60,stone)

 B(-18.40,-14.90,0,3.20,5.00,.46,towerDeep,stone)
 B(-18.40,-14.90,.46,3.20,5.00,12.09,towerDark,stone)
 B(-18.40,-14.90,12.55,3.30,5.10,.30,towerCap,cornice)
 B(-18.40,-14.90,12.85,3.34,5.14,.10,0xe6e6df,roof)
 // 从东面看，灰塔的实墙在中间，玻璃条贴南端。
 B(-20.042,-16.755,.35,.173,.794,11.829,glassCurtain,curtain,.36)
 for(let y of [2.919,5.956,9.021])B(-20.114,-16.755,y,.188,.856,.567,towerCap,cornice)
 // 东南角塔朝南窄窗与屋面外机
 B(-18.11,-17.45,.18,1.34,.16,11.89,0x253e4a,curtain,.26)
 for(let y of [2.9,5.96,9.02])B(-18.11,-17.55,y,1.39,.178,.61,0x9aabb0,6)
 for(let u of duo)B(-18.401+u*.711,-14.87,12.969,1.306,1.329,.944,0xe7e6de,condenser)

 // 3C 后右深灰角塔（呼应 f2_59.5 远端右侧暗灰转角，x:+16.4..+20.0, z:-17.0..-12.2）
 B(18.20,-14.60,0,3.60,4.80,.46,towerDeep,stone)
 B(18.20,-14.60,.46,3.60,4.80,12.14,towerDark,stone)
 B(18.20,-14.60,12.60,3.70,4.90,.32,towerCap,cornice)
 B(18.20,-14.60,12.92,3.74,4.94,.10,0xe6e6df,roof)
 B(19.98,-14.60,4.20,.14,1.95,7.90,glassCurtain,sash,.34)
 for(let ry of [7.75,11.15])B(20.02,-14.60,ry,.16,2.15,.34,towerCap,cornice)
 B(18.20,-16.98,4.20,1.60,.16,7.60,0x3c434a,screenWall)

 // 北阶分上下两跑，中间有平台，南侧外铺上方到这里的地坪相差一层。
 B(-5.532,15.214,0,17.479,2.704,floorY-.145,plinthCol,stone)
 B(-5.532,15.305,floorY-.153,17.592,2.841,.155,stepA,stone)
 B(-5.532,16.662,floorY-.196,17.623,.188,.196,trimWhite,cornice)
 for(let j=0;j<2;j++){
  let z=16.582+j*2.506
  for(let k=0;k<6;k++){
   let u=z+k*.349+.174,y=floorY*(1-(k+j*6)/12)
   B(-6.015,u,0,14.023,.376,y,k%2===0?stepA:stepB,stone)
   B(-6.015,u+.138,y-.037,13.989,.063,.044,0xa29884)
   for(let x of [-13.259,1.229]){
    B(x,u,.002,.465,.372,y+.704,0xbcb8af,stone)
    B(x,u,y+.698,.517,.378,.094,0xe4dfd7,cornice)
   }
  }
  for(let x of [-13.257,1.232]){
   let h=floorY*(1-.5*j)+1.183
   for(let k of [0,2,4,5])B(x,z+.174+.349*k,h-.473-floorY*k/12,.077,.081,.51,aluLight)
   overheadBar(x,z+.033,h+.143,x,z+2.092,h-1.258,.078,aluLight)
  }
  if(!j){
   B(-6.015,z+2.342,0,14.019,.556,floorY*.5,stepA,stone)
   for(let x of [-13.259,1.229]){
    B(x,z+2.341,.002,.466,.547,floorY*.5+.789,wallShade,stone)
    B(x,z+2.306,floorY*.5+1.337,.077,.541,.078,aluLight)
   }
  }
 }
 // 高台上可近看折扇、黄腰线和长拉手。中间门扇向外打开，留出直通餐桌的走道。
 const gateTop=floorY+3.522,panel=0x243846,brass=0xd3a963
 for(let s of duo){
  const x=-6+s*6.072
  B(x,14.092,floorY,4.642,.285,4.894,glassDark,curtain,.384+s*.14)
  for(let k of [-1.843,-.101,1.738])B(x+k,14.111,floorY,.138,.423,4.947,steel)
  B(x,14.175,gateTop,4.662,.345,.162,steel)
  B(x,14.268,floorY+1.407,4.464,.074,.096,0xe8c171)
  B(-6+s*3.695,14.231,floorY,.485,.579,5.061,wallWhite,stone)
  B(-6+s*3.174,14.207,floorY,.836,.245,3.421,0x46636a,curtain,.681)
  B(-6+s*3.186,14.368,floorY+.907,.818,.094,.181,0xd18f20,cornice)
  B(-6+s*2.779,14.203,floorY,.102,.381,3.494,steel)
  B(-6+s*2.214,14.175,floorY+.044,1.123,.141,3.405,0x3c5359,curtain,.46)
  B(-6+s*1.674,14.211,floorY,.117,.257,3.53,steel)
  at(-6+s*1.688,14.181,s*.315,()=>{
   B(0,.683,floorY+.04,.123,1.334,3.337,0x5c7677,curtain,.367)
   B(0,1.314,floorY,.116,.097,3.464,steel)
   for(let y of [.12,3.353])B(0,.716,floorY+y,.137,1.29,.116,steel)
   for(let a of duo){
    B(.166*a,1.124,floorY+.893,.058,.085,1.313,aluLight)
    for(let y of [1.036,2.064])B(.11*a,1.12,floorY+y,.185,.082,.062,aluLight)
   }
  })
 }
 B(-6,14.236,gateTop,7.117,.447,.164,panel)
 B(-6,14.213,gateTop+.097,7.164,.342,.356,0x3e5059,curtain,.319)
 B(-6,14.747,floorY+.009,4.583,1.617,.032,0x8f3634)
 // 迎新图标的是楼，红底牌按膳食科北门照片保留餐厅编号。
 B(-6,14.391,6.658,7.033,.219,1.07,0xac3635,6)
 B(-8.861,14.478,6.667,1.372,.139,1.048,0xf1ebdf,6)
 for(let j=0;j<12;j++){
  let a=TAU*j/12
  B(-8.879+.336*cos(a),14.57,7.235+.302*sin(a),.112,.043,.126,0x3e6656,6)
 }
 B(-8.891,14.574,7.137,.308,.042,.21,0x9ba599,6)
 lettering(-5.381,14.547,7.269,'阳澄湖四食堂',5.084,.757,0xfff7e3,false,true,true)
 B(-3.523,14.543,6.701,1.94,.068,.156,0xe4decb,cornice)
 B(-1.174,14.361,4.731,1.933,.16,1.697,0x327ba7,6)
 for(let j=0;j<4;j++)B(-1.174,14.481,5.064+.286*j,1.439-(j%2)*.349,.083,.071,0xb7dcec,6)
 for(let x of [-1.96,-1.267,.021])B(x,14.308,6.188,.591,.367,.576,0xe8e2d6,condenser)
 for(let x of [-11.39,-.73]){
  B(x,14.677,floorY,.471,.629,.949,0x286788)
  B(x,14.677,floorY+.933,.563,.666,.14,0x35515a)
 }
 // 上部凹窗只有两大格，压在连续横梁之后，靠东的一段露台露出短机器平台。
 B(-8.343,16.554,7.903,22.803,.313,1.439,wallWhite,plaster,-12.35)
 B(-8.349,16.696,7.838,22.904,.203,.169,trimWhite,cornice)
 B(-8.343,16.715,9.339,22.986,.299,.126,towerDark,roof)
 B(-8.004,15.203,7.782,12.371,2.587,.154,0x484a4e,cornice)
 B(.623,15.121,7.747,5.108,2.693,.174,0x45484e,cornice)
 for(let k=0;k<7;k++)B(-12.877+2.312*k,15.421,7.713,.357,.331,.091,0xffe4ac,bulb,.871)
 B(-17.599,16.624,2.517,1.479,.19,4.772,glassDark,sash,.399)
 B(-17.599,16.738,5.142,1.502,.108,.124,towerDark,cornice)
 B(-17.599,16.655,.158,1.519,.201,2.493,0x43535a,curtain,.533)
 for(let k of [-1,1]){
  B(-8.152+2.961*k,14.223,9.33,5.508,.532,2.823,0x294855,curtain,.474+.114*k)
  B(-8.152+2.961*k,14.574,10.605,5.617,.183,.093,0x2a3e45)
  for(let u of [-1,0,1])B(-8.153+2.961*k+u*1.32,14.538,9.349,.076,.213,2.716,steel)
 }
 B(-8.156,14.437,9.33,.411,.814,2.734,wallWhite,stone)
 B(-8.151,15.239,11.858,12.498,2.673,.218,wallShade,cornice)
 B(-8.151,15.23,9.288,12.24,2.618,.126,0x646870,roof)
 B(.641,13.258,9.345,4.786,1.425,1.56,glassTeal,curtain,.577)
 for(let k=-2;k<=2;k++)B(.64+k*.924,14.019,9.326,.142,.284,1.605,0x274653)
 B(.641,13.381,10.871,4.866,1.786,.195,0x343b40,roof)
 B(.619,13.403,11.051,4.918,1.928,.099,towerCap,roof)
 for(let x of [-19.539,-14.311])B(x,15.434,9.441,.104,.113,1.125,steel)
 B(-16.978,15.44,10.465,5.247,.119,.108,steel)

 // 西侧窄长成排的深竖窗。端头的方气孔按航拍分成三组双排。
 B(7.908,13.815,.373,.544,.171,11.097,glassDark,curtain,.412)
 for(let i=0;i<10;i++){
  let x=8.578+i*.837
  B(x,13.841,.817,.478,.155,7.002,0x223943,curtain,.389+i%4*.09)
  B(x,13.949,4.615,.474,.083,.149,0x32434e)
  B(x,13.975,.704,.573,.377,.129,0xc7c6bf,cornice)
 }
 for(let i=0;i<5;i++){
  let x=8.98+i*1.674
  B(x,13.836,9.224,1.241,.178,1.773,0x374e58,sash,.38+i*.09)
  B(x,14.028,9.14,1.43,.513,.121,0xd2d1c9,cornice)
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let n of [0,1]){
  B(17.13+1.086*i,14.637,1.374+3.708*j+1.176*n,.447,.134,.51,0x253742,curtain,.208)
 }
 B(18.237,14.183,12.701,3.366,.872,.169,0xe6e3da,roof)
 // 东侧长窗在上排有十六扇，北端到角墩为止。底层店面退到白柱后，顶上有外机托架。
 for(let i=0;i<16;i++){
  let z=-11.845+i*1.659,v=.346+.088*(i%5)
  B(-19.839,z,8.97,.168,.782,2.297,0x2b454e,curtain,v)
  B(-19.953,z,10.55,.067,.768,.122,steel)
  B(-19.841,z,4.233,.177,.777,3.75,0x2d4d59,curtain,v+.061)
  B(-19.957,z,6.719,.093,.789,.123,steel)
  B(-19.945,z,4.181,.318,.867,.104,0xb4b6b3,cornice)
  if([1,2,5,6,10,12,14].includes(i)){
   B(-20.242,z,4.09,1.034,1.218,.143,0x646b72,cornice)
   B(-20.266,z,4.213,.652,1.071,.761,0xe0e1dc,condenser,0,-H)
   B(-19.96,z+.562,4.221,.209,.073,.99,0xc8c7bf)
  }
 }
 B(-19.839,.916,12.192,.237,26.838,.137,0xe6e8e5,cornice)
 B(-18.186,.743,3.817,3.714,26.977,.284,0xe3e4db,stone)
 B(-19.816,.812,3.816,.303,26.612,.326,0xd7dad9,cornice)
 B(-18.15,.738,0,4.113,26.763,.143,0xc9c5bb,stone)
 for(let i=0;i<3;i++)at(shop-.066,-7.696+i*8.575,-H,()=>{
  const strip=i===0?0x359265:i===1?0x848775:0x467ea3
  B(0,0,.152,8.284,.187,3.391,0x2e4a56,curtain,.357+.179*i)
  for(let k=-3;k<=3;k++)B(k*1.176,.119,.144,.077,.093,3.41,steel)
  B(0,.161,2.871,8.278,.103,.103,aluLight)
  B(0,.158,1.236,8.238,.098,.121,strip,cornice)
  for(let s of duo)B(s*.102,.266,1.081,.081,.121,.944,0xc7c4b1)
  B(0,1.663,3.709,2.046,.144,.117,0xfff2cd,bulb,.929)
  for(let j of [-1,1])B(j*3.197,.187,1.681,1.058,.069,.792,0xe1ddcb,cornice)
  for(let j of [-1,1])B(j*3.197,.228,2.119,1.049,.059,.362,strip,cornice)
 })
 for(let i=0;i<=6;i++){
  const z=-11.941+i*4.306
  B(-19.424,z,.121,.441,.441,3.757,wallWhite,stone)
  B(-19.423,z,.122,.482,.504,.424,0xa8aba3,stone)
  B(-19.436,z,3.537,.572,.548,.291,wallShade,cornice)
 }
 // 航拍绿白檐带与北端两段浅蓝色檐下没有辨清门店名称。
 B(-19.946,-4.777,3.429,.384,6.342,.711,0xf0f1e2,6)
 B(-20.165,-4.777,3.949,.093,6.358,.204,0x278e63,6)
 B(-20.166,-4.777,3.48,.093,6.353,.089,0x4d9fa6,6)
 for(let j=0;j<4;j++)B(-20.166,-6.164+.627*j,3.664,.091,.387,.107,0x5c9178,6)
 B(-20.148,9.48,3.451,1.376,8.937,.654,0x3689b6,cornice)
 B(-20.861,9.48,3.546,.104,8.947,.513,0x9bc5d8,cornice)
 B(-20.15,9.48,4.066,1.558,8.998,.077,0xe3ebed,roof)
 for(let z of [6.772,10.996]){
  B(-20.923,z,3.638,.051,1.524,.213,0xd6e5e8,cornice)
  B(-20.971,z+.905,3.629,.051,.18,.219,0x678495,cornice)
 }
 at(-20.748,-14.34,-H,()=>{
  B(0,.092,2.153,2.559,1.57,.137,0x706e68,roof)
  for(let x of [-1,1])B(x,.133,0,.683,1.099,2.187,0xdeddd9,condenser)
  for(let u of duo)B(u*.705,-.101,2.18,.109,1.703,.16,0x767b7c)
 })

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

 // 南面。一层蓝招牌的小门藏在东南角灰色楼梯塔旁。航拍 171.36 秒。
 at(0,-17,PI,()=>{
  // 老照片中的平顶翼楼突出在山墙前方。深色细窗上方留出浅灰屋面。
  B(7.898,.75,0,11.847,1.587,.32,plinthCol,stone)
  B(7.898,.75,.32,11.847,1.587,7.854,wallWhite,plaster,-12.35)
  B(7.898,.75,8.174,11.937,1.624,.109,0xc8c7c0,roof)
  B(7.898,1.539,8.28,11.945,.169,.279,trimWhite,cornice)
  for(let x of [2.01,13.794])B(x,.789,8.28,.182,1.637,.298,trimWhite,cornice)
  for(let j=0;j<7;j++){
   const x=3.036+j*1.593
   B(x,1.567,3.658,.685,.162,3.714,glassDark,curtain,.24+(j%3)*.087)
   B(x,1.664,5.826,.694,.057,.077,aluLight)
  }
  for(let j=0;j<4;j++){
   let x=3.123+j*3.143
   B(x,.03,9.226,1.496,.145,1.348,glassDark,sash,.235+j*.07)
   B(x,.11,10.301,1.496,.059,.072,aluLight)
  }
  B(6.735,1.588,.126,8.391,.298,2.672,glassDark,curtain,.731)
  for(let x of [2.579,4.297,5.588,7.934,9.255,10.893])B(x,1.793,.092,.081,.115,2.582,aluLight)
  B(6.719,1.747,2.226,8.364,.237,.1,aluLight)
  B(6.727,1.824,2.756,8.839,.541,.741,0x242831,6)
  B(6.727,2.179,2.738,8.863,1.046,.091,0x474f54,6)
  // 隔壁黑底门楣的文字在原片里不可辨，保留发光边和下方的门框。
  B(6.727,2.13,2.837,8.743,.077,.076,0xe1d1a9,bulb,.62)
  for(let x of [4.151,6.712,9.317])B(x,2.379,2.648,.252,.255,.092,0xfff5d8,bulb,.82)
  for(let u of duo){
   B(6.719+u*1.097,1.891,.138,.093,.104,2.461,0x48616b,6)
   B(6.719+u*1.951,1.889,1.105,.529,.079,.122,0xce8a62,6)
   B(6.719+u*.256,1.928,.916,.073,.092,.683,0xc6c7b9,6)
  }
  for(let x of [11.844,13.097])B(x,1.576,.81,.601,.143,.714,0x74848b,screenWall)
  // 东南角取件口的蓝牌横跨墙与灰塔之间，预留到柜台的净空。
  B(15.326,-2.763,.01,2.999,8.875,.147,0xc2c2b9,stone)
  B(15.352,-2.333,3.664,2.969,7.952,.338,towerDeep,stone)
  B(15.359,.79,3.958,3.461,1.806,.137,towerCap,roof)
  B(15.347,.06,3.933,2.369,.156,7.653,0x2a4b57,curtain,.446)
  for(let y of [5.826,8.927])B(15.34,.156,y,2.365,.235,.266,0xc3c5c2,cornice)
  wallSign(15.299,1.609,3.362,'菜鸟驿站',3.559,.711,0x147aaa,0xe9f5ff)
  B(16.956,.751,3.369,.216,1.722,.706,0xd8e4e5,6)
  B(17.081,.691,3.486,.067,.742,.378,0x267e9f,6)
  B(15.359,-.474,3.585,1.086,.16,.104,0xffefc9,bulb,.933)
  for(let s of duo){
   B(15.313+s*1.444,.343,.036,.188,.587,3.673,0xe1e1db,6)
   B(15.313+s*1.454,-2.593,.121,.148,5.624,3.677,0xe2e2d5,stone)
   B(15.313+s*1.293,-2.601,.287,.269,4.928,2.992,0x518199,stone)
   for(let k=0;k<4;k++)for(let n=0;n<3;n++){
    let x=15.313+s*1.072,z=-.769-k*1.119,y=.497+.809*n
    B(x,z,y,.453,.886,.544,k%2===1?0xbba079:0xac7843)
    B(x-s*.241,z+.101,y+.214,.063,.356,.172,0xe9e0c6)
   }
  }
  B(15.307,-4.678,.147,2.372,.602,1.204,0x3380aa,stone)
  B(15.307,-4.678,1.339,2.447,.81,.149,0xe1d6c1,cornice)
  B(15.307,-5.361,.138,2.728,.28,3.467,0x32505b,curtain,.373)
 })
 // 由两扇上层带窗向西面的后勤门过渡。
 for(let y of [4.55,8.45]){
  B(4.80,-17.02,y,10.60,.18,2.65,glassCurtain,curtain,.32)
  B(13.90,-16.62,y,3.40,.18,2.60,glassCurtain,sash,.30)
 }
 for(let x of [.8,4.8,8.8])B(x,-17.08,4.45,.20,.20,6.75,aluLight)
 B(4.80,-17.06,7.80,11.80,.24,.28,trimWhite,cornice)
 B(4.8,-17.02,.85,4.20,.18,2.75,0x49525b,screenWall)
 B(13.8,-16.62,.85,3.60,.18,2.75,0x49525b,screenWall)
 B(.018,-17.044,.103,3.157,.211,3.265,0x404c51,screenWall)
 B(.018,-17.42,3.406,3.708,1.007,.238,0x727c82,cornice)
 B(.018,-17.42,3.644,3.735,1.056,.097,towerCap,roof)
 at(9.774,-17.26,PI,()=>acUnits(0,0,1.111,1))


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
 // 西端平顶有两段深色设备间，南端的几组外机高低错开。
 B(15.382,8.502,12.512,5.713,8.121,1.376,0x77797a,screenWall)
 B(15.382,8.502,13.877,5.976,8.296,.142,0x4e5559,roof)
 B(15.372,-9.76,12.521,5.84,5.768,2.047,0x44494d,screenWall)
 B(15.372,-9.761,14.546,6.087,5.922,.179,0x505254,roof)
 B(15.39,-1.649,12.536,6.117,8.829,.267,0xb9bdbe,stone)
 for(let i=0;i<4;i++)for(let j of duo){
  B(15.406+1.251*j,-4.847+2.073*i,12.784,1.534,1.407,.933,0xccccbf,condenser)
  B(15.406+1.251*j,-4.847+2.073*i,13.699,.997,.976,.072,0x505556,screenWall)
 }
 for(let s of duo)B(15.432+s*.148,-2.527,13.085,.113,9.764,.148,0xb0b2b2)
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
// 济学路西门前的双桥。水面紧贴地图基准面，石栏与拱腹随桥面一起抬升。
function yBridgeHeight(x){
 const t=min(1,abs(x+314.5)/13)
 return .032+1.765*(1-t*t*t*t)
}
function yEntryLantern(x,z){
 const dark=0x3e4648
 B(x,z,.015,.621,.641,.466,0x87877c,stone)
 B(x,z,.455,.268,.284,8.847,dark,6)
 B(x,z,9.172,.397,.379,.422,dark,6)
 for(let u of duo){
  overheadBar(x,z,8.662,x,z+u*.91,9.233,.141,dark)
  B(x,z+u*1.156,9.143,.157,.758,.152,dark)
  B(x,z+u*1.236,8.911,.116,.124,.253,dark)
  B(x,z+u*1.236,8.772,.812,.812,.184,dark,6)
  B(x,z+u*1.236,7.811,.606,.611,.964,0xe6e5cb,bulb,.834)
  for(let a of duo)for(let k of duo)B(x+a*.315,z+u*1.236+k*.315,7.753,.066,.074,1.068,dark)
  B(x,z+u*1.236,7.663,.762,.764,.135,dark,6)
 }
}
function yBridgeStone(z){
 const stoneEdge=0xb6b1a9,top=0xd8d3c7
 const x0=-327.5,n=52,w=26/n
 rect(-314.5,z,27,14,'#54817b')
 // 车道随导航折线平滑上拱。两道拱券保留半米石块，桥面沿每段坡度铺满。
 for(let i=0;i<n/2;i++){
  const x=x0+i,h0=yBridgeHeight(x),h1=yBridgeHeight(x+1),ang=atan2(h1-h0,1),thick=.174
  const base=(h0+h1)*.5+.033-thick*(1+cos(ang))*.5
  B(x+.5+sin(ang)*thick*.5,z,base,hypot(1,h1-h0)+.004,13.939,thick,i%4===0?0xd4cfc5:0xd8d3c8,overheadSteel,ang)
 }
 for(let i=0;i<n;i++){
  const x=x0+(i+.5)*w,h=yBridgeHeight(x),t=abs(abs(x+314.5)-6.5)/5.35
  const bottom=t<1?min(h-.307,1.318*sqrt(1-t*t)):0
  const shoulder=min(yBridgeHeight(x-.25),yBridgeHeight(x+.25))
  B(x,z,max(0,bottom),w+.005,13.996,shoulder-max(0,bottom),0xb7b3ab,stone)
  for(let k of duo){
   if(bottom>.037)B(x,z+k*7.015,bottom,w+.003,.157,.167,0x8b887e,stone)
   B(x,z+k*6.978,h,w+.002,.514,.185,stoneEdge,stone)
   if(i%2===0)B(x,z+k*6.819,h+.025,.147,.091,.241,0x918d86,6)
  }
 }
 for(let k of duo){
  const edge=z+k*6.886
  // 石柱球头略鼓，栏心在扶手下留一线透空。环形浅雕缩成一排相连的细圈。
  for(let j=0;j<=12;j++){
   const x=x0+j*26/12,h=yBridgeHeight(x)
   B(x,edge,h-.047,.364,.406,1.172,top,stone)
   B(x,edge,h+1.103,.415,.443,.092,0xc4bfb4,stone)
   B(x,edge,h+1.182,.289,.321,.075,0xd5cfc4,stone)
   B(x,edge,h+1.253,.391,.413,.197,0xe1d9c9,6)
   B(x,edge,h+1.426,.284,.316,.092,0xdcd8cb,6)
   if(!j)continue
   const u=x-26/12,g=yBridgeHeight(u),a=atan2(h-g,x-u)
   overheadBar(u,edge,g+1.063,x,edge,h+1.063,.183,top)
   overheadBar(u,edge,g+.782,x,edge,h+.782,.13,0xc2bbb1)
   overheadBar(u,edge,g+.542,x,edge,h+.542,.478,0xcfc9bf)
   overheadBar(u,edge,g+.309,x,edge,h+.309,.112,0xaea99f)
   if((z+6)*k>0)continue
   for(let j=-1;j<=1;j++){
    const t=.5+j*.184
    B(u+(x-u)*t,edge+k*.251,g+(h-g)*t+.404,.292,.046,.278,0xb7afa1,overheadSteel,a)
    B(u+(x-u)*t,edge+k*.278,g+(h-g)*t+.445,.205,.041,.193,top,overheadSteel,a)
   }
  }
 }
}
function yApproach(){
 const saved=seed
 for(let k of duo){
  const z=-6+k*13
  yBridgeStone(z)
  // 北桥外侧是停放非机动车的一条窄带。南桥锥桶朝向相反。
  for(let j=0;j<11;j++){
   const x=-325.941+j*2.857,z0=z+k*(k<0?3.682:4.535),h=x<-301.5?yBridgeHeight(x)+.032:.008
   B(x,z0,h,.374,.39,.074,0x414441,6)
   for(let m=0;m<4;m++)B(x,z0,h+.074+m*.154,.269-m*.051,.266-m*.051,.157,m===2?0xf0ede1:0xb95f36,6)
  }
  yEntryLantern(-300.083,-6+k*20.457)
  for(let j=0;j<4;j++){
   const x=-300.943+j*2.649
   B(x,-6+k*22.387,.017,.464,.461,1.272,0xbbb9ac,stone)
   B(x,-6+k*22.387,1.246,.54,.546,.184,0xe0dacc,stone)
   if(j<3)B(x+1.329,-6+k*22.387,.455,2.511,.252,.559,0xc6c2b7,stone)
  }
 }
 for(let j=0;j<7;j++){
  const x=-319.86+j*1.286
  at(x,-24.285,.027+.031*j,()=>parkedCycle(0,0,1.402,[0x455764,0x546367,0x37716f,0x343e40][j%4],j!==2),yBridgeHeight(x)+.056)
 }
 // 两桥之间有一截短石栏，栏内侧另放了钢制折叠路障。
 for(let j=-2;j<=2;j++){
  B(-301.73,-6+j*2.917,.008,.532,.476,1.346,0xd2cfc3,stone)
  B(-301.73,-6+j*2.917,1.322,.564,.535,.123,0xeee9dc,stone)
 }
 B(-301.73,-6,.488,.314,11.802,.689,0xb5b2a6,stone)
 for(let j=0;j<4;j++){
  const z=-8.349+j*1.168
  for(let u of duo)overheadBar(-299.182,z,.721+.564*u,-299.182,z+1.168,.721-.564*u,.083,0x886c43)
 }
 for(let y of [.133,1.294])B(-299.182,-6,y,.106,4.852,.094,0xd99b35,6)
 for(let z of [-8.352,-3.672])B(-299.182,z,.017,.129,.13,1.364,0x85572e,6)
 // 北侧停放区和黄色临时小棚。车位压缩为三格。
 const x=-295.781
 for(let j=0;j<4;j++)rect(x+j*2.321,-24.851,.145,5.253,'#e8e9dc')
 rect(-292.289,-27.455,7.132,.154,'#e8e9dc')
 at(-298.081,-24.794,0,()=>{
  for(let a of duo)for(let k of duo)B(a*1.471,k*1.01,.031,.106,.104,2.512,0x746754,6)
  B(0,-.992,.036,2.934,.116,2.498,0xe8ae42)
  B(-1.45,0,.036,.101,2.046,2.492,0xf4b847)
  B(0,0,2.478,3.207,2.227,.204,0xeeb846,roof)
  B(0,0,2.679,3.111,1.328,.212,0xffcb65,roof)
 })
 // 石岸平接门房外花坛，双灯旁留出过桥的通路。
 for(let k of duo){
  const z=-6+k*25.627
  at(-293.67,z,k<0?0:PI,()=>eastBankWillow())
  reserve(-293.67,z,8.652,8.443)
  for(let j=0;j<7;j++){
   const u=z+k*(5.579+j*2.132)
   B(-295.862,u,.013,.576,2.139,.356,0xa5a193,stone)
  }
 }
 for(let j=-4;j<=4;j++)rect(-290.64,-6+j*1.338,1.212,.849,'#e4e3d9')
 // 2022 年招生办航拍里，两桥入口各一道黄黑减速带。校外车道压缩了宽度，只画窄幅地标。
 for(let s of duo){
  const z=-6+s*13
  for(let j=-7;j<=7;j++)rect(-327.998,z+j*.769,.463,.782,j%2?'#4e5048':'#e2b74d')
  rect(-328.468,z,.166,12.41,'#f1eadb')
  rect(-330.354,z+s*8.494,5.917,.165,'#e5e1d3')
  for(let j=-3;j<=3;j++)rect(-330.614+j*.828,z+s*10.388,.446,2.428,'#e9e5d9')
  // 过门后分出两侧人行带。车道的箭头在后排屋架下转向。
  rect(-282.101,-6+s*12.112,18.953,4.296,'#beb8ab',0,.183)
  track([[-273.174,-6+s*12.114],[-272.138,-6+s*5.264]],3.221,'#c8beb0')
  rect(-276.95,-6+s*4.517,4.051,.301,'#eee9dc')
  const px=-276.452+s*2.211,pz=-6+s*4.517
  fill([[px+s*.751,pz],[px-s*.854,pz+.73],[px-s*.854,pz-.726]],'#efeade')
 }
 // 路边桥头另有一段石栏，栏后是低矮的长花池，遮住路面与河道的接缝。
 B(-325.551,-6,.002,3.966,11.974,.257,0x948d82,stone)
 B(-325.552,-6,.25,3.996,12.113,.102,0xb7afa4,cornice)
 B(-325.632,-6,.347,3.297,11.859,.21,0x685344,pine)
 for(let j=-2;j<=2;j++){
  B(-327.348,-6+j*2.913,.014,.359,.397,1.262,0xcfc6b8,stone)
  B(-327.348,-6+j*2.913,1.263,.332,.329,.263,0xe2d6bf,6)
  B(-325.528,-6+j*2.279,.491,2.842,2.268,.139+.044*cos(j),j%2?0x565f39:0x62673a,pine)
 }
 B(-327.337,-6,.248,.334,11.714,.613,0xb7afa1,stone)
 B(-327.335,-6,1.071,.288,11.786,.161,0xd1c8ba,cornice)
 // 两桥之间的花坛靠水，低于栏杆，留出视线。画面只清楚到绿篱的色块和边缘。
 B(-302.747,-6,-.068,1.497,11.166,.287,0x8f9086,stone)
 B(-302.749,-6,.201,1.56,11.218,.156,0xc6bca8,cornice)
 B(-302.751,-6,.339,1.416,11.091,.502,0x5f683d,pine)
 for(let j=-5;j<=5;j++){
  B(-302.795,-6+j*.981,.784,1.295,.949,.202+.049*cos(j*1.752),[0x87523c,0x627343,0x746437][(j+6)%3],pine)
 }
 // 校方航拍里靠北角停了一列白车，南侧题名石前停着几辆电动车。留出通往校门的斜穿线。
 northParkedHatchback(-294.62,-25.004,.033,0xe5e6e2)
 northParkedHatchback(-289.987,-24.924,-.049,0xcbd3ce)
 for(let j=0;j<2;j++)parkedCycle(-287.192,16.178+j*1.187,.364+j*.11,j?0x364549:0x99614f,true)
 for(let s of duo){
  const z=-6+s*6.591
  for(let x of [-289.692,-291.021,-292.348])rect(x,z,.821,1.268,'#e7e2d2')
 }
 seed=saved
}
function yArch(){
 // 从校内看见前后两道白墙上的小方窗，墙间和伸出的钢屋架都能透光。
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

 // 招办正面照里，车道左右各有一条能看见树的边门。白墙在门上方跨过，两端逐层降下。
 const plaster=63
 for(let s of duo){
  const cx=9.323*s
  B(cx,-.578,0,1.91,4.981,.58,plinthCol,stone)
  B(cx,-.578,.573,1.773,4.784,6.951,wallMain,plaster,-7.533)
  B(cx,-.578,7.139,1.864,4.891,.239,wallTop,cornice)
  B(s*8.414,-.539,4.079,.117,.329,.544,frameDark)
  B(s*8.362,-.539,4.163,.092,.237,.345,0xffedc3,bulb,.75)
  B(s*10.931,-.603,5.247,1.814,4.712,2.248,wallMain,plaster,-7.444)
 }
 for(let k of duo){
  const z=k>0?1.516:-2.686
  B(0,z,7.345,23.6,.594,9.527,wallMain,plaster,-16.879)
  B(0,z,16.864,23.931,.802,.285,trimDark,cornice)
  B(0,z+k*.385,16.811,23.888,.145,.157,steelDark,cornice)
  for(let s of duo){
   const x=s*10.412
   B(x,z+k*.318,14.624,1.684,.164,1.687,0xb5b3af,stone)
   B(x,z+k*.403,14.724,1.493,.102,1.487,0x394d57,curtain,.293)
   for(let j=0;j<4;j++){
    B(x+(j-1.5)*.49,z+k*.473,14.689,.059,.075,1.533,0xb5b7b3,6)
    B(x,z+k*.475,14.706+j*.49,1.533,.069,.068,0xb7bab7,6)
   }
  }
 }
 for(let s of duo){
  B(s*10.111,-.514,7.336,3.312,4.767,.351,soffitCol,cornice)
  B(s*11.544,-.571,7.657,.491,4.159,9.211,wallMain,plaster,-16.873)
  B(s*11.659,-.575,16.864,.782,3.728,.288,trimDark,cornice)
 }
 B(0,-.58,7.358,16.799,3.934,.366,0x62686a,cornice)
 // 正立面的二级白墙和最外侧矮墙共用较薄的深色压顶。
 function flatTop(x,z,w,d,h){
  B(x,z,h-.138,w,d,.174,roofMid,roof)
  for(let s of duo){
   B(x,z+s*(d/2-.091),h,w,.188,.318,wallMain,plaster)
   B(x+s*(w/2-.092),z,h,.189,d-.34,.322,wallShade,plaster)
   B(x,z+s*(d/2-.093),h+.307,w+.132,.341,.216,trimDark,cornice)
   B(x+s*(w/2-.09),z,h+.311,.317,d-.42,.211,trimDark,cornice)
  }
 }
 for(let s of duo){
  B(s*16.291,-.715,.014,4.593,4.294,.641,plinthCol,stone)
  B(s*16.291,-.72,.648,4.51,4.113,4.668,wallMain,plaster,-5.31)
  B(s*15.167,-.715,5.297,6.797,4.117,6.271,wallMain,plaster,-11.594)
  flatTop(s*15.168,-.72,6.831,4.154,11.546)
  B(s*21.614,-.845,0,6.17,3.559,.625,plinthCol,stone)
  B(s*21.61,-.827,.618,6.141,3.431,6.422,wallMain,plaster,-7.046)
  flatTop(s*21.611,-.823,6.157,3.482,7.025)
  B(s*21.049,-2.578,2.249,2.233,.143,1.628,glassBlue,sash,.305)
  B(s*21.049,-2.658,2.116,2.44,.314,.145,wallTop,cornice)
  B(s*16.001,-2.851,1.648,2.548,.182,2.29,glassBlue,sash,.426)
  B(s*16.001,-2.912,1.525,2.735,.249,.136,wallTop,cornice)
  // 值班窗朝边门。窗前地坪接过外面两座桥，过门后顺路回到中轴。
  B(s*14.002,-.606,1.207,.188,2.451,2.239,glassGuard,sash,.538)
  B(s*13.875,-.606,1.087,.462,2.761,.137,0xb7b8ac,cornice)
  B(s*14.828,1.417,1.197,1.304,.161,2.241,glassGuard,sash,.481)
  B(s*14.79,1.54,1.079,1.478,.353,.131,0xb7b8ac,cornice)
  B(s*12.157,-.698,5.061,4.015,4.186,.26,frameDark,cornice)
  B(s*12.157,-.67,4.951,.414,.988,.136,0xffeab2,bulb,.835)
  B(s*12.123,-.579,.01,4.823,17.142,.082,0xbeb8aa,stone)
  for(let j of [-3,-1,1,3])B(s*12.106,-.598+j*2.058,.093,3.987,.074,.025,0x968f83)
  for(let z of [-6.373,-3.527]){
   B(s*14.602,z,0,1.31,1.208,.472,plinthCol,stone)
   B(s*14.602,z,.451,1.043,1.037,3.166,wallTop,plaster,-3.594)
   B(s*14.602,z,3.601,.553,.548,3.834,steelDark)
  }
  B(s*14.604,-4.206,5.232,.381,5.082,.355,steelDark)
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

 // 北边红伞偏到岗亭外侧，航拍的收拢栅门和两座小黑箱不占人行洞。
 at(-16.816,5.229,0,()=>{
  B(0,0,.022,.114,.113,3.346,0x73746e,6)
  B(0,0,.009,.643,.602,.161,0x827969,stone)
  for(let j=0;j<4;j++){
   const v=3.162-j*.697,h=2.576+j*.207
   B(0,0,h,v,v*.746,.218,0xb6414a,roof)
   B(0,0,h+.003,v*.734,v,.217,j%2?0xb43d53:0xc14e5f,roof)
  }
  B(0,0,3.368,.144,.149,.158,0x7e474a,6)
 })
 // 题名石在进校右手，顶上是一条深灰压顶。首尾两字较大，州、大略向内收。
 at(21.464,2.378,0,()=>{
  B(0,0,.006,10.91,1.522,.495,0x5a6365,stone)
  B(0,0,.473,10.708,1.349,3.502,0x788181,plaster,4.143)
  B(0,0,3.942,10.824,1.411,.207,0x494e50,stone)
  B(0,.012,4.127,10.973,1.588,.226,0x51595c,cornice)
  B(0,0,.483,10.77,1.393,.133,0x626461,cornice)
  for(let j=-2;j<3;j++)B(j*2.113,.682,.695,2.082,.07,3.221,j%2?0x6e7778:0x727e7e,plaster,3.913)
  for(let [ch,x,h,w] of [['苏',-2.881,2.666,1.964],['州',-.899,2.549,1.453],['大',.839,2.544,1.417],['学',2.823,2.651,2.026]]){
   lettering(x+.062,.761,h-.054,ch,w,w,0x4a3d28,false,false,true)
   lettering(x,.81,h,ch,w,w,0xefd885,false,false,true)
  }
  // 下沿窄行金属字在照片里分辨不清，按明暗留短刻线。
  for(let j=0;j<20;j++){
   const x=-3.748+j*.382+(j>8?.19:0)
   B(x,.755,1.289,.145+.049*(j%3),.064,.105+.017*(j%3),0xada38b,6)
  }
 })
 for(let s of duo){
  const x=s*21.382
  B(x,4.12,.011,10.896,1.577,.307,0xaaa188,stone)
  B(x,4.142,.308,10.712,1.429,.559,0x415f39,pine)
  for(let j=-3;j<=3;j++)B(x+j*1.529,4.156,.828,1.526,1.464,.183+.074*(1+cos(j*4.27)),0x60833e,pine)
  B(s*2.994,7.921,.019,.591,1.232,1.414,0x3e4546,6)
  B(s*2.994,7.931,1.377,.598,1.26,.151,0xe4b15c,6)
  B(s*2.994,7.914,1.48,.211,.173,3.621,0xecf1e9,6)
  for(let j=0;j<3;j++)B(s*2.994,7.93,1.826+j*1.11,.214,.183,.391,0xaa3d32,6)
  B(s*8.125,7.993,.075,1.185,1.24,1.814,0x292f32,6)
  B(s*8.125,8.014,1.818,1.283,1.326,.189,0x373d40,cornice)
  B(s*8.123,8.677,.28,.768,.09,.922,0x43494b,screenWall)
  B(s*9.354,8.441,.923,1.041,.103,2.297,0x3998a8,6)
  B(s*9.354,8.523,2.697,1.05,.08,.372,0x65bdcd,6)
  for(let j=0;j<4;j++)B(s*9.352,8.56,1.414+j*.252,.711,.061,.071,0xb7d7c7)
 }
 // 入口中央车道旁的限速标记，按招办旧照取位。
 at(7.04,7.581,0,()=>{
  B(0,0,.085,.111,.189,3.811,0x656764)
  for(let j=-2;j<3;j++){
   const n=1.157-.106*j*j
   B(0,0,3.381+.223*j,n,.169,.244,0xb4403c,6)
   B(0,.11,3.422+.176*j,n*.791,.124,.197,0xf5f4ed,6)
  }
  lettering(0,.203,3.511,'20',.493,.511,0x3d3d3d)
 })
 // 靠南的收拢伸缩门。
 for(let i=0;i<=8;i++){
  const x=4.36+i*.507
  B(x,8.256,.113,.076,.256,1.239,0xc0c6c2,6)
  B(x,8.256,.013,.173,.313,.178,0x3c4040,6)
  if(i<8)for(let k of duo)overheadBar(x,8.27,.73+k*.534,x+.507,8.27,.73-k*.534,.066,0x929d9f)
 }
 B(6.386,8.272,1.293,4.172,.249,.091,0xc9cbc7,6)
 // 三角屋架有深色前后梁，中央从顶点落下短撑。亮色透光带之间留出缝隙。
 const ridge=14.929,edge=7.42,run=18.071,slope=(ridge-edge)/run
 for(let k of duo){
  const a=k>0?7.748:-7.537,b=k>0?3.512:-3.853,back=k>0?1.816:-2.962
  for(let z of [a,b]){
   B(0,z,8.493,19.072,.487,.781,steelDark,cornice)
   B(0,z+k*.216,8.551,18.817,.119,.596,steelMain,cornice)
   B(0,z,11.718,8.651,.371,.411,steelMain,cornice)
   B(0,z,12.067,.454,.446,2.838,steelDark)
   for(let s of duo){
    overheadBar(0,z,ridge,s*run,z,edge,.45,steelDark)
    overheadBar(0,z+k*.189,ridge+.076,s*run,z+k*.189,edge+.076,.229,steelLight)
    B(s*4.239,z,8.832,.388,.409,4.327,steelDark)
    B(s*9.307,z,7.377,.394,.423,3.726,steelDark)
    B(s*14.595,z,7.267,.317,.382,1.556,steelDark)
    B(s*11.959,z,7.116,5.282,.486,.502,steelMain,cornice)
    B(s*11.954,z,5.741,5.269,.465,.596,steelMain,cornice)
    if(k<0){
     B(s*9.306,z,.019,.889,.836,3.623,wallShade,stone)
     B(s*9.31,z,3.619,.465,.494,3.936,steelDark)
    }
   }
  }
  const dist=abs(a-back)
  for(let s of duo)for(let j=0;j<8;j++){
   const r=.127+j*2.497,x=s*r,h=ridge-r*slope
   B(x,(a+back)*.5,h-.113,.194,dist+.23,.251,steelLight,6)
   if(j>=7)continue
   // 白色背板只铺到第二根横梁，透空部分可仰看中庭天井。
   const pitch=-s*atan2(ridge-edge,run),dx=x+s*1.243
   B(dx,(b+back)*.5,h-1.234*slope-.116,2.633,abs(b-back)+.222,.109,0xc4d1d0,overheadSteel,pitch)
   if(j%3!==1)B(dx,(a+b)*.5,h-1.234*slope-.106,2.567,abs(a-b)-.325,.107,0xc7d7d9,overheadSteel,pitch)
  }
  for(let s of duo){
   B(s*9.315,(a+back)*.5,8.613,.427,dist+.379,.485,steelDark,6)
   B(s*4.271,(a+back)*.5,8.313,.399,dist+.417,.361,steelDark,6)
   B(s*4.272,a,7.509,.338,.379,1.052,steelDark)
   B(s*4.274,a,7.342,.435,.443,.179,frameDark,6)
   B(s*4.236,a,7.189,.366,.365,.166,0xf2f1e9,bulb,.53)
  }
  B(0,a,7.894,.097,.103,.677,steelMain)
  B(0,a,7.736,.266,.251,.284,0xffebbc,bulb,.752)
 }
}
// 机器人中心与工程训练中心各有高低两翼。楼号按手绘图分区，长轴与前后关系依航拍。
function yLowWorkshop(isNorth){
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

  // 内院装卸面：低窗之间保留较宽的门。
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
   if(isEast)B(px,-10.10,.74,.52,.36,8.74,fasciaWhite,stone)
  }
  // 朝内院一侧保留连续高窗。
  for(let s of isEast?duo:[1]){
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
  if(isEast){
   for(let i=0;i<4;i++){
    const x=-16.8+i*11.2
    B(x,-9.98,1.85,8.20,.20,2.30,i?winBlue:0x4b5662,i?sash:screenWall,.22+(i%3)*.22)
    B(x,-10.10,1.68,8.50,.30,.18,fasciaWhite,cornice)
   }
   B(11.2,-9.96,.08,2.40,.22,2.95,0x47525d,screenWall)
   B(11.2,-10.62,3.12,3.40,1.32,.22,steelDark,roof)
  }else{
   // 南面白厂房临街有十二组窄窗。中段一整块深灰窗间板，沿墙面内退半层。
   const pitch=3.435
   B(0,-10.056,.609,45.96,.174,9.945,0xe9e4db,stone)
   for(let i=0;i<12;i++){
    const x=(i-5.5)*pitch
    B(x,-10.193,.682,1.758,.179,8.546,0x34363a)
    B(x,-10.294,4.152,1.562,.1,1.664,0x4b4846,6)
    for(let j=0;j<2;j++){
     const y=.931+j*4.916
     B(x,-10.302,y,1.551,.113,3.194,0x35454a,pane,.161+((i+j)%4)*.147)
     B(x,-10.384,y,.096,.094,3.261,0x21292f)
     for(let t of [.724,2.312])B(x,-10.379,y+t,1.592,.096,.078,0x6e7170,6)
    }
    for(let s of duo)B(x+s*.857,-10.401,.716,.188,.605,8.821,0xeeeae0)
    B(x,-10.404,.612,2.044,.515,.232,0x9c9f9a,stone)
    B(x,-10.408,9.195,1.843,.399,.179,0xcdcbc6,6)
   }
   for(let x of [-21.289,-10.278,10.278,21.289]){
    B(x,-10.297,.361,.168,.201,9.847,0xadada3)
    for(let y of [.731,4.58,8.64])B(x,-10.328,y,.237,.252,.103,gutterCol,6)
   }
   B(0,-10.232,9.56,46.404,.578,.624,fasciaWhite,cornice)
   B(0,-10.401,10.234,46.453,.416,.252,gutterCol,6)
  }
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

  // 两翼屋脊均有细长的亮色采光带。北侧是一段蓝色，南侧从中间断开。
  for(let j=0;j<12;j++){
   const x=(j-5.5)*3.654
   for(let u of duo)for(let p=0;p<5;p++){
    const y=roofBase+(p+1)*dy+.016
    B(x,u*(9.848-1.446*p),y,.347,1.525,.162,0xadbcc4,roof)
   }
  }
  for(let u of isEast?[1]:duo){
   const x=isEast?4.106:u*10.194,w=isEast?15.812:17.815
   B(x,0,13.465,w+.178,2.166,.192,0xb5bec0,roof)
   B(x,0,13.643,w,1.876,.183,isEast?0x309ec4:0xb8a69a,roof)
   for(let j=0;j<6;j++)B(x+(j/5-.5)*w,0,13.815,.105,1.893,.081,0xe0dfd7,6)
  }
 }
 if(isNorth)at(255,-216.553,-H,()=>drawHall(1))
 else at(224,-162,H,()=>drawHall(0))
}
function yLabWing(south){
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
   if(s>0)continue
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
   // 西北中庭转角深灰仪器/电梯塔（对齐柱网 -13.2，外凸至 +9.85，总高22.75m）
   B(-13.2,7.15,0,4.40,5.40,22.40,charcoal,stone)
   B(-13.2,7.15,22.40,4.78,5.78,.35,slateMid,roof)
   B(-13.2,9.90,1.20,1.85,.18,19.80,blueGlass,curtain,.68)
   B(-15.44,7.15,18.20,.18,2.20,3.40,blueGlass,curtain,.52)
   for(let j=1;j<=4;j++)B(-13.2,9.96,baseY+j*F-.15,2.50,.22,.28,wallPure,cornice)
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
  // 机电学院西望照与校方 179.5 秒。北翼棕色窄塔两侧为蓝色窗带，外端各留一列窄阳台。
  // 南翼梯间更宽，玻璃窗偏灰，尽头是退到转角后的白墙。
  const tower=isEast?.718:-2.676,tw=isEast?3.984:2.731,tone=isEast?0x9e8072:0x8a7569
  const cap=isEast?21.275:19.511,alum=0xc4c4b9,dark=0x424244
  B(tower,9.578,.116,tw,1.643,cap-.112,tone,stone)
  B(tower,5.112,eaveY-.14,tw+.007,8.787,cap-eaveY+.154,tone,stone)
  B(tower,5.512,cap-.039,tw+.214,9.921,.211,0xb4aba1,roof)
  B(tower,10.379,0,tw+.031,.183,.492,0x65615f,stone)
  if(!isEast)for(let j=1;j<4;j++){
   let y=baseY+F*j+1.21
   B(tower,10.441,y,1.861,.11,.639,0x34464d,sash,.17+.109*j)
   B(tower,10.498,y-.11,2.032,.203,.132,0x87776c,6)
  }
  for(let k of duo){
   const edge=tower+k*(tw*.5-.016),n=isEast?5:6-(k<0?1:0),unit=(18.857-k*edge)/n
   let mid=edge+k*unit*n*.5
   B(mid,9.259,.526,unit*n,.587,F*3+.457,wallPure,stone)
   B(mid,9.254,baseY+F*3-.169,unit*n,.622,.287,wallPure,6)
   B(mid,9.222,eaveY-.183,unit*n+.118,.905,.291,wallPure,6)
   for(let j=0;j<n;j++){
    const x=edge+k*(j+.5)*unit,outer=j===n-1
    const balcony=(!isEast&&j===n-2)||(isEast&&j===0&&k===-1)
    const endGlass=outer&&(isEast?k===-1:k===1)
    // 窗间白肋前伸；在首层与山墙间留出短门廊和双开门。
    let px=x+k*(unit*.5-.102)
    B(px,9.557,.481,.276,.724,3*F+.378,wallPure)
    for(let l=0;l<3;l++){
     let y=baseY+l*F
     const value=.162+((l*5+j*2+3+(isEast?2:0))%7)*.103
     if((balcony||endGlass)&&l===0){
      B(x,9.652,.143,unit-.379,.227,3.923,0x253943,pane,.493)
      for(let u of duo){
       B(x+u*.094,9.789,.179,.083,.136,2.907,alum)
       B(x+u*.237,9.876,.968,.047,.112,.896,0xdbc297)
      }
      B(x,9.816,2.998,unit-.364,.138,.125,alum)
      B(x,10.137,3.363,unit-.057,1.125,.206,0x737c7d,6)
      B(x,10.121,3.262,1.107,.38,.126,0xf9f0d1,bulb,.412)
      B(x,9.958,.012,unit-.118,.949,.141,0xb0aa9e,stone)
      B(x,10.69,.008,unit-.128,.601,.071,0xc4bcac,stone)
      continue
     }
     if(balcony){
      B(x,9.596,y,unit-.242,.153,F-.317,0x283b42,sash,value)
      B(x,9.985,y-.204,unit-.148,.969,.207,wallPure,6)
      for(let s of duo){
       B(x+s*(unit*.5-.197),9.989,y,.081,.919,1.098,0x77736e,screenWall)
       B(x+s*(unit*.5-.207),10.439,y,.12,.113,1.207,0x474445)
      }
      for(let h of [.186,.561,.923,1.114])B(x,10.472,y+h,unit-.312,.093,.092,0x565556,6)
      B(x-.614*k,9.933,y+.091,.848,.456,.689,0xc4bcb0,condenser)
     }else{
      const wy=y+(endGlass?.216:l?.685:.842),ww=unit-(endGlass?.385:.631)
      B(x,9.597,wy,ww,.172,l||endGlass?2.706:2.451,endGlass?0x3b525e:0x374c57,sash,value)
      B(x,9.701,wy-.112,ww+.164,.329,.148,0xd4d2c8,6)
      B(x,9.728,wy+.896,ww,.113,.068,0x697172)
      if(!endGlass&&l&&j%3===1){
       B(x+k*.656,9.783,wy+.039,.772,.356,.604,0xe7dfd0,condenser)
      }
     }
    }
    const capY=baseY+F*3
    if((outer&&!endGlass)||(isEast&&j===n-2&&k<0)){
     B(x,9.273,capY,unit-.017,.668,F-.08,wallPure)
     if(!isEast)B(x,9.637,capY+1.157,.876,.118,.907,0x486473,sash,.387)
    }else{
     let tick=isEast?0x43515a:0x416e89
     B(x,9.116,capY+.223,unit,.169,F-.606,isEast?0x5b6869:0x296890,pane,.209+.091*((j+3)%5))
     for(let c of [-.5,0,.5])B(x+c*(unit-.077),9.262,capY+.175,.088,.147,F-.419,tick)
     for(let c of [.892,2.839])B(x,9.259,capY+c,unit-.052,.14,.088,tick)
     B(x,9.489,capY+.071,unit,.935,.469,wallPure,6)
     B(x,9.594,capY+.578,unit-.012,.487,.102,0x817e76)
     B(px,9.539,capY+.114,.224,.772,F-.148,wallPure)
    }
   }
  }

 }
 if(south)at(255,-162.478,-H,()=>drawWing(1))
 else at(224,-217,-H,()=>drawWing(0))
}
function yRobotCourts(){
 yLabWing(false)
 yLowWorkshop(true)
 yRailCorner()
}
function yTrainingHalls(){
 yLabWing(true)
 yLowWorkshop(false)
 // 44 秒的西面航拍里，中间一跨能透过钢梁看到地面。门前挑出两排细柱。
 at(222.293,-191.206,0,()=>{
  const m=0x606b6e,plain=0xb0b6b4
  cover(0,0,23.863,12.298,0,.34)
  // 北面高楼与南厂房之间的长棚。外排没有玻璃墙，桁架下可以一直看到内街。
  for(let i=-2;i<=2;i++){
   const x=i*5.868
   for(let k of duo){
    B(x,k*4.693,.039,.411,.441,12.277,plain,stone)
    B(x,k*4.693,.004,.741,.747,.846,0x9c968b,stone)
    B(x,k*4.693,.763,.837,.835,.121,0x827f77,6)
    B(x,k*4.693,11.858,.761,.761,.837,m,6)
    overheadBar(x,k*4.626,9.812,x,k*2.354,12.221,.174,plain)
    if(i<2)overheadBar(x,k*4.693,10.487,x+1.714,k*4.69,12.181,.128,m)
    if(i>-2)overheadBar(x,k*4.628,10.486,x-1.672,k*4.63,12.184,.128,m)
   }
   B(x,0,12.218,.472,12.527,.413,m,6)
   B(x,0,11.829,.24,12.447,.396,plain,6)
   for(let z of [-2.302,2.302]){
    B(x,z,11.706,.332,1.93,.174,m,6)
    B(x,z,11.608,.254,1.725,.119,0xffecc3,bulb,.512)
   }
   if(i<2)for(let s of duo){
    const z=s*3.838
    B(x+2.926,z,12.372,5.452,3.457,.087,0x879da4,pane,.115)
    B(x+2.91,z,12.476,.14,3.427,.152,plain,6)
    B(x+2.915,s*1.687,12.352,5.432,.646,.193,m)
   }
  }
  for(let j=-2;j<=2;j++)B(0,j*2.823,12.536,23.997,.336,.281,m,6)
  for(let j=-1;j<=1;j++){
   const u=j*5.79
   for(let k of duo){
    const z=k*5.041
    B(u+2.886,z,.09,5.449,.125,.381,0x8a8275,stone)
    B(u+2.886,z,7.718,5.467,.148,2.961,0x456069,curtain,.204)
    B(u+2.886,z,4.193,5.442,.143,3.512,0x506771,pane,.333)
    B(u+2.886,z,.396,5.444,.177,3.854,0x33454c,pane,.28)
    for(let n=-2;n<=2;n++)B(u+2.883+n*1.011,k*5.168,.305,.116,.197,10.391,plain,6)
    for(let h of [1.28,4.178,7.652,10.606])B(u+2.882,k*5.189,h,5.694,.257,.16,m,6)
    for(let y of [3.897,10.719])B(u+2.882,z,y,5.71,.843,.203,plain,6)
    // 连廊下也是窄格，低护板和压条绕到内侧。轴线上仍保留通道。
    for(let n=-2;n<=2;n++)B(u+2.883+n*1.011,k*4.892,.347,.089,.18,10.361,plain,6)
    for(let y of [.544,1.336,3.145,5.217,7.693,9.685])B(u+2.89,k*4.909,y,5.381,.194,.114,m,6)
    B(u+2.898,k*4.773,.107,5.34,.387,.376,0xa3a099,stone)
   }
  }
  for(let h of [4.563,8.376,10.988])B(3.078,-5.137,h,17.851,.319,.313,m,6)
 })
}
// 北面水渠前的白色两层小楼和窄棚，位置按航拍压缩。
// 棚内机车据苏大时景 2016、2018 年两张近照，保留当时的绿车与白栅栏。
function yRailCorner(){
 const saved=seed
 reserve(255.62,-261.69,11.74,28.738)
 reserve(229.164,-260.71,31.447,15.982)
 rect(255.62,-261.69,10.547,27.418,'#afa596',0,.37)
 rect(228.372,-259.942,30.12,15.219,'#a8a49a',0,.418)
 rect(250.937,-253.84,2.566,19.744,'#cbbfa6')
 rect(229.452,-251.963,27.478,7.631,'#bcb8ae')
 at(229.342,-261.734,0,()=>{
  cover(0,0,24.756,9.116)
  B(0,0,0,24.693,9.055,6.662,0xe8ebe3,stone)
  B(0,0,0,24.887,9.226,.46,0x827c70,stone)
  for(let j=-3;j<=3;j++)for(let k=0;k<2;k++){
   const x=j*3.196
   if(!j&&!k){
    B(x,4.571,.07,2.257,.214,2.787,0x34414a,curtain,.455)
    B(x,5.279,2.894,3.643,1.899,.154,0x9ba7a9,6)
   }else B(x,4.542,.944+k*3.228,1.754,.139,1.879,0x354754,sash,.328)
  }
  for(let k=0;k<6;k++)B(0,0,6.614+k*.33,25.318-k*.144,9.836-k*1.621,.335,0x43494e,pantile)
  B(0,0,8.537,25.46,.618,.147,0x515860,roof)
 })
 at(255.62,-261.69,0,yEngineShed)
 // 旧航拍中紧邻北边小楼的一段蓝色轻棚。
 at(206.84,-261.228,0,()=>{
  cover(0,0,15.841,5.289)
  for(let k of duo)for(let j=-2;j<=2;j++)B(3.823*j,2.279*k,0,.159,.161,2.793,0x737e7e)
  B(0,0,2.779,15.824,5.327,.279,0x58869d,roof)
  for(let j=-6;j<=6;j++)B(j*1.289,0,3.027,.114,5.311,.067,0x8aaab2,6)
 })
 seed=saved
}
function yEngineShed(){
 const post=0x555f60,paint=0x235544,deep=0x1f4439,line=0xd6e5d7
 const buffer=0x646456,win=0x29404a
 cover(0,0,8.144,25.541)
 // 折脊钢棚、透空拉杆和两排槽钢立柱。
 for(let u of duo){
  for(let j=0;j<5;j++){
   const z=(j-2)*6.162
   B(u*3.809,z,.018,.197,.213,6.744,post,6)
   B(u*3.809,z,.003,.391,.383,.272,0x8e8c7f,stone)
   overheadBar(0,z,7.364,u*3.915,z,6.672,.245,post)
  }
  B(u*3.847,0,6.633,.231,25.318,.225,post)
  for(let j=0;j<6;j++)B(u*(.374+j*.661),0,7.338-.121*j,.684,25.502,.139,j===5?0x889192:0xe1e2d8,roof)
  for(let k of duo)overheadBar(u*3.78,6.157,3.396-k*3.17,u*3.78,12.297,3.396+k*3.17,.065,0x707779)
 }
 // 露在白色竖栏后面的枕木、轮架和铁轨。
 for(let j=-11;j<=11;j++)B(0,1.087*j,.03,2.621,.247,.129,0x736558,stone)
 for(let u of duo){
  B(u*.803,0,.167,.145,24.226,.137,buffer,6)
  for(let k of duo){
   B(u*1.095,k*6.692,.614,.437,4.606,.693,0x5b605a,stone)
   for(let i=-1;i<=1;i++){
    const z=k*6.692+i*1.584
    B(u*.927,z,.303,.357,.849,.835,0x393d36)
    B(u*1.328,z,.603,.157,.476,.362,0x6e716e)
   }
  }
  for(let j=-2;j<=2;j++)B(u*1.283,j*1.392,.494,.323,1.179,.798,0x80837a,6)
 }
 B(0,0,1.237,3.228,20.341,.434,0x69716d,stone)
 B(0,0,1.664,3.347,19.915,2.999,paint)
 B(0,0,4.654,3.303,19.754,.281,0xd5d5c3,6)
 B(0,0,4.925,2.949,19.342,.228,0xaaaa9f,roof)
 B(0,0,5.149,2.337,18.938,.172,0x8f9389,roof)
 for(let u of duo){
  B(u*1.678,0,3.617,.056,19.854,.169,line,6)
  B(u*1.678,0,1.823,.051,19.841,.128,line,6)
  for(let j=-4;j<=4;j++){
   const z=j*1.876
   B(u*1.698,z,3.981,.092,1.218,.554,abs(j)<2?deep:win,abs(j)<2?screenWall:sash,.173)
   if(abs(j)<4)B(u*1.684,z,2.337,.058,1.119,.816,deep,screenWall)
  }
  for(let k of duo){
   B(u*1.683,k*8.729,3.988,.079,1.027,.629,win,sash,.234)
   for(let r of duo)B(u*1.778,k*(8.166+r*.482),1.614,.053,.058,1.841,0xb0b1a6,6)
  }
 }
 for(let end of duo)at(0,end*9.906,end===1?0:PI,()=>{
  B(0,0,1.227,3.194,.653,3.214,paint)
  B(0,.293,1.743,2.871,.144,.288,line,6)
  B(0,.262,1.089,2.972,.331,.628,0x8b8a7c,stone)
  B(0,.334,.594,2.741,.282,.535,0x9a3e32,6)
  B(0,.655,.976,.553,.726,.482,0x41423c)
  B(0,.441,1.699,1.177,.079,.275,0xa64237,6)
  lettering(0,.493,1.844,'0038',.919,.207,0xf7eee1)
  B(0,.193,4.619,2.929,.355,.302,0xd6d7c8,6)
  B(0,.411,4.833,.607,.446,.429,buffer,6)
  B(0,.641,4.876,.418,.086,.285,0xe9ddae,bulb,.148)
  for(let u of duo){
   B(u*.724,.359,3.961,1.253,.085,.652,win,sash,.113)
   B(u*1.097,.473,2.701,.545,.281,.323,buffer,6)
   for(let k of duo)B(u*1.089+k*.126,.623,2.786,.156,.049,.155,0xe8ddb6,bulb,.266)
   overheadBar(0,.462,3.024,u*1.473,.462,3.695,.153,line)
   B(u*1.489,.383,1.023,.167,.245,.364,0x9a3e32,6)
  }
  B(0,.498,3.109,.099,.107,.369,line,6)
  for(let j=0;j<10;j++){
   const a=j*TAU/10,b=(j+1)*TAU/10
   overheadBar(.254*cos(a),.49,3.41+.245*sin(a),.254*cos(b),.49,3.41+.245*sin(b),.078,line)
  }
 })
 // 竖栏留出面向小路的侧门。
 function pickets(x,z,angle,length){
  at(x,z,angle,()=>{
   const n=round(length/.351)
   for(let i=0;i<=n;i++)B((i/n-.5)*length,0,0,.126,.121,i%6?1.144:1.238,0xeeeadd,6)
   for(let y of [.342,.903])B(0,0,y,length,.105,.101,0xe1dfd2,6)
  })
 }
 for(let k of duo)pickets(0,k*11.524,0,6.509)
 pickets(3.244,0,H,22.971)
 pickets(-3.244,-3.146,H,16.731)
 pickets(-3.244,9.548,H,3.875)
}
function yIndustrialYard(){
 const saved=seed
 reserve(239,-189.087,64.781,15.664)
 reserve(239,-216.208,17.421,41.287)
 reserve(239,-163.372,17.959,44.738)
 rect(239,-190.416,64.831,14.241,'#b6aea1',0,.379)
 rect(239.433,-190.629,13.635,93.596,'#acaaa4',0,.54)
 for(let j=0;j<4;j++)rect(208.487+j*.882,-191.164,.188,11.378,'#e2ded5')
 for(let j=0;j<4;j++){
  const x=208.639,z=-178.11+j*9.447
  tree(x,z,6.571+.427*j,.414)
 }
 for(let z of [-232.319,-222.618,-209.71])tree(208.198,z,6.149,.362)
 seed=saved
}
// 公寓按校方航拍和住宿费公示核为中区四组、南区七组。迎新图中区第二排的另一块地在实景里是草坪。
// 按球场一侧所见的黑绿色围网和石基。两片门扇贴着内侧，中央开口保留原路宽。
// 阳澄湖田径场。航拍 30.1 秒可见两块浅沙坑和偏向东半场的训练球门，北弯两片深黄土与南侧不同。
function yangchengTrack(){
 const w=42.251,d=99.67
 playArea(-245.583,159,0,w+3.4,d+3.5,()=>{
  // 全部标线画到地表纹理，步行时不叠放会闪烁的薄面。
  pen.save()
  pen.scale(38.465/80,d/136)
  function edge(r,c,thin=0){
   pen.beginPath();pen.roundRect(-r,-28-r,r*2,56+r*2,r)
   if(!thin){pen.fillStyle=c;pen.fill()}
   else{pen.strokeStyle=c;pen.lineWidth=thin;pen.stroke()}
  }
  rect(0,0,80.634,135.977,'#a4977e',0,.812)
  edge(40.62,'#a88f79')
  edge(39.697,'#ad473c')
  for(let i=0;i<8;i++)edge(39.268-i*1.07,i%2?'#aa41372b':'#802f2c27',1.057)
  // 照片里的分道线褪成偏暖的灰白，直道两侧留出一条深色的压边。
  for(let i=0;i<=8;i++)edge(39.353-i*1.07,i<8?'#e2b9a1':'#e1af92',i<8?.268:.382)
  edge(30.535,'#9f3d33')
  for(let k of duo){
   for(let j of duo){
    rect(k*39.849,j*14.588,.477,27.884,'#853d30')
    for(let i=0;i<5;i++)rect(k*39.825,j*(2.981+5.411*i),.405,.541,'#c88874')
   }
   for(let j=0;j<7;j++){
    const v=-26.3+j*8.719
    rect(k*35.64,v,7.75,.139,'#a6493c4f')
    rect(k*39.901,v+.43,.397,.481,'#763c36')
   }
   const sand=[[k*3.917,-51.624],[k*4.659,-52.02],[k*26.774,-37.344],[k*26.116,-36.611],[k*6.377,-36.408],[k*4.121,-37.304]]
   fill(sand,k>0?'#d7a343':'#bc904f')
   track([sand[1],sand[2],sand[3],sand[4]],.312,k>0?'#deaf61':'#c79c5a')
   for(let j=0;j<29;j++){
    const u=.083+.84*((13*j+8)%29)/29,v=.05+((11*j+2)%29)/29
    rect(k*(5.421+18.331*u),-37.6-12.213*(1-u)*v,.92,.75,j%2?'#542f2215':'#f5dc9b38')
   }
   const x=k*18.766
   rect(x,39.634,8.975,6.134,'#8b4e3b')
   rect(x,39.597,8.289,5.472,'#d4b58c')
   rect(x,36.649,8.232,.421,'#e6c9a6')
   rect(x,42.521,8.412,.376,'#d9a879')
   for(let j=0;j<13;j++)rect(x-3.67+(j*11%13)*.57,37.641+(j*7%13)*.337,1.151,.632,j%2?'#98685339':'#f2dfbf73')
   for(let i=0;i<2;i++){
    rect(k*(11.724+i*1.069),39.267,.426,2.046,'#d9b399')
    rect(k*(11.663+i*1.076),39.737,.374,.731,'#7e493a')
   }
  }
  // 平时照片中人工草呈深灰绿，球门前和东西边线内侧露出较暗橡胶颗粒。采用局部确定性纹理，不改场外树林的顺序。
  rect(0,0,60.728,69.61,'#344537',0,1.338)
  let state=223811
  const noise=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
  for(let i=-14;i<=14;i++)for(let j=-16;j<=16;j++){
   const x=2.064*i+.24*noise(),z=2.09*j+.25*noise()
   const a=cos(x*.199+z*.229)+cos(x*.327-z*.416)+.613*sin(z*.751)+noise()*.596
   const worn=abs(x)>21||abs(z)>29&&abs(x)<8
   rect(x,z,2.176,2.214,worn?'#181c2657':a>.684?'#63764138':'#101a252e')
   rect(x-.735+noise(),z-.554+noise(),.86+noise(),.76+noise(),a<.361?'#2622293c':'#7175482b')
  }
  // 老化的白线仅余断续轮廓，保留右侧边线、底线和两处小禁区。运动会的临时粉笔图案不画进常态场地。
  for(let s of duo){
   track([[s*28.577,-33.619],[s*28.577,33.619]],.358,'#c8c4aa9e',[8.5,.741,4.178,.463,6.414,1.424])
   track([[-28.631,s*33.642],[28.631,s*33.642]],.243,'#c8c4aa92',[5.372,.666,2.711,1.437])
   track([[-9.929,s*33.418],[-9.929,s*28.379],[9.929,s*28.379],[9.929,s*33.418]],.243,'#bebba174',[3.343,1.048])
   for(let j=0;j<5;j++)rect(s*28.613,-28.412+j*14.259,.683,.311,'#d6c9adac')
  }
  pen.restore()
  // 北、南两端各一副大门，两列可移动的小球门没有对称摆在边线上。
  function goal(x,z,a,width,h){
   matchGoal(x,z,a,width,h)
   at(x,z,a,()=>{
    for(let s of duo)B(s*width*.5,-.194,h-.163,.102,.551,.149,0xe6dfca)
    B(0,-.366,h-.201,width+.042,.069,.091,0xd5d1c0)
    for(let j=0;j<3;j++)B(0,-.556-j*.22,h*(.761-.237*j),width,.061,.044,0xbfc7b5)
   })
  }
  for(let s of duo){
   goal(0,s*d*.253,s>0?PI:0,5.38,2.31)
   goal(w*.297,d*.131*s,-H,3.96,1.847)
   goal(-w*.154,d*.137*s,H,3.96,1.847)
  }
  // 实景是深绿色直栏，中间横向拉结，浅色水泥脚。每段对齐现有网门和地基。
  function rails(x,z,a,len,repeat){
   at(x,z,a,()=>{
    const edge=len*.5
    for(let j=0;j<=repeat;j++){
     const u=len*(j/repeat-.5)
     B(u,0,.285,.161,.17,3.381,0x23534b,6)
     B(u,0,3.62,.182,.187,.112,0x3c6c60,6)
    }
    for(let y of [.501,1.872,3.283,3.569])B(0,0,y,len,.136,.099,0x2a5a50,6)
    for(let k=0;k<repeat;k++)for(let j=1;j<11;j++){
     const u=-edge+len*(k+j/11)/repeat
     B(u,0,.425,.076,.074,3.188,0x2d6156,6)
    }
    B(0,.014,.244,len-.148,.358,.184,0xaaa99f,stone)
    B(0,.015,.416,len-.163,.383,.068,0xc0bfb2,cornice)
   })
  }
  for(let s of duo)for(let j of duo){
   rails(j>0?11.159:-11.916,s*50.054,0,j>0?17.462:18.829,4)
   rails(s>0?19.881:-21.328,j*26.221,H,47.157,10)
  }
  // 西侧靠河有一处低矮木质平台，直道外是白杆双头灯。靠门两端不放灯座。
  for(let s of duo){
   for(let t of [-25.747,23.821]){
    const x=s>0?19.362:-20.778
    B(x,t,.027,.417,.551,.491,0xa6a59d,stone)
    B(x,t,.326,.164,.166,7.376,0xd1d2cc,6)
    B(x,t,7.456,.207,.264,.221,0x777e79,6)
    overheadBar(x,t,7.592,x-s*.436,t,7.943,.142,0xb8bab8)
    for(let q of duo){
     B(x-s*.481,t+q*.285,7.791,.702,.536,.329,0x5f6867,6)
     B(x-s*.493,t+q*.285,7.738,.621,.457,.093,0xd8e2ca,bulb,.639)
    }
   }
  }
  at(-20.329,6.786,H,()=>{
   B(0,0,.042,6.318,1.546,.202,0x735043)
   for(let i=-3;i<=3;i++)B(0,.215*i,.226,6.292,.205,.124,i%2?0x9a6047:0x86503d)
   for(let s of duo){
    B(s*2.894,-.679,.328,.128,.141,.913,0xabafa8,6)
    B(s*2.891,-.682,1.235,.174,.183,.154,0xded9cc,6)
   }
   for(let j=0;j<3;j++)B(0,-.653,.391+.215*j,6.147,.125,.18,0x7b4939)
  })
  rect(21.193,0,2.359,101.926,'#bcb099',0,.347)
  for(let i=-9;i<=9;i++)rect(21.048,5.291*i,2.093,.103,'#988f7a')
  for(let s of duo)for(let u of duo){
   tree(s*(w*.5+.986),u*(d*.33),8.623,.269)
   hedge(s*(w*.5-.79)-(s>0?1.447:0),u*(d*.479),s*(w*.5-9.485)-(s>0?1.447:0),u*(d*.478),1.164,1.401)
  }
 })
}
function ySportsGates(){
 function gate(x,z,a,opening){
  at(x,z,a,()=>{
   const w=(opening-1.162)*.488
   for(let k of duo){
    const u=k*opening*.5
    B(u,0,.012,.305,.308,3.197,0x32554c,6)
    B(u,0,.014,.481,.459,.354,0x888f85,stone)
    B(u,0,3.166,.365,.357,.101,0x5b736b,6)
    // 田径场的两扇门贴着围栏打开，门框不伸进直道；两处篮球场门仍朝门内开。
    const folded=x<-224
    at(folded?u+k*w*.458:u-k*.172,folded?-.437:-w*.49,folded?PI+k*.306:H+k*.089,()=>{
     B(0,0,.222,w,.069,2.389,0x335548,35)
     for(let y of [.189,1.184,2.598])B(0,0,y,w,.095,.089,0x2c534c,6)
     for(let p of duo)B(p*w*.5,0,.169,.088,.128,2.501,0x285749,6)
     B(w*.443,-k*.063,.965,.141,.181,.402,0x7e8f8d,6)
    })
   }
  })
 }
 gate(-245.583,108.954,PI,4.67)
 gate(-245.583,209.046,0,4.67)
 gate(-225.702,159,H,4.67)
 gate(-193.581,151.419,H,4.81)
 gate(-242.273,99.672,0,5.37)
 for(let k of duo){
  for(let j of duo){
   B(-245.583+(j>0?11.159:-11.916),159+k*50.054,.011,j>0?17.462:18.829,.456,.344,0x93877a,stone)
   B(-245.583+(k>0?19.881:-21.328),159+j*26.221,.014,.469,47.157,.341,0x95887b,stone)
  }
 }
}
// 南区球场的合影里，护栏前有一小排停车位，中间空出一条通往宿舍的路。
function yDormForecourt(){
 const saved=seed
 rect(-2.659,200,28.411,22.482,'#c5c1b2',0,.69)
 rect(-3.158,200,32.075,3.3,'#decfb1',0,.41)
 for(let k of duo){
  const z=200+k*7.377
  yParkingStrip(-7.537,z,3,H)
  hedge(-11.314,z-4.268,-11.314,z+4.268,1.391,1.268,0x507543)
  for(let j=0;j<2;j++){
   const color=k<0?(j?0xf0efeb:0x999e9a):(j?0x3e4649:0x323943)
   at(-7.534,z+k*(j?2.995:0),j?H:-H,()=>{
    // 东吴物业 2026 年合影右边，白色高尾车停在两台深色小车中间。
    const tall=k<0&&j===1,lid=tall?1.757:1.538,body=tall?3.173:2.613
    B(0,0,.319,1.957,4.569,.627,color,6)
    B(0,0,.272,1.895,4.414,.124,0x323b40,6)
    B(0,-.361,.938,1.779,body,lid-.919,0x344958,6)
    B(0,-.423,lid-.013,1.719,body-.402,.163,color,6)
    B(0,-.306,lid-.137,1.772,body-.242,.134,0x415668,6)
    B(0,1.336,.929,1.72,1.269,.107,color,6)
    B(0,-1.974,.913,1.819,.612,tall?.221:.119,color,6)
    B(0,2.291,.521,1.05,.076,.313,0x333b40,6)
    for(let u of duo){
     B(u*.901,-.25,.891,.094,.132,lid-.817,color,6)
     B(u*.902,-.301,.889,.101,body+.163,.099,0x27333a,6)
     B(u*.756,2.316,.693,.359,.104,.194,0xf1ecdb,6)
     B(u*.741,-2.32,.642,.416,.103,.221,0x994338,6)
     B(u*1.035,.765,.99,.293,.191,.166,color,6)
     for(let v of duo){
      const wheel=v*1.464
      B(u*.923,wheel,.091,.239,.677,.444,0x303534,6)
      B(u*.917,wheel,.036,.237,.473,.583,0x303534,6)
      B(u*1.048,wheel,.178,.061,.323,.284,0x919998,6)
      B(u*.869,-.391+v*(body-.241)*.5,.917,.145,.136,lid-.827,color,6)
      B(u*.983,v*.578-.399,.761,.061,.233,.071,0x8c9699,6)
     }
     B(0,u*2.359,.434,.582,.081,.187,0x364f6f,6)
    }
    B(0,-2.291,.892,1.377,.089,.067,0x9da1a0,6)
   })
  }
 }
 seed=saved
}
// 照片中的院界有浅色柱和深色墙板。压缩长度，车道和水岸都不拦截。
function yPanelWall(x,z,u,v,tone){
 const len=hypot(x-u,z-v),n=round(len/5.684),pitch=len/n
 reserve((x+u)*.5,(z+v)*.5,len+1.391,1.239,atan2(z-v,u-x))
 at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
  for(let j=0;j<=n;j++){
   const q=(j-n/2)*pitch
   B(q,0,.013,.447,.551,2.342,0xd4d1c8,stone)
   B(q,0,2.326,.571,.642,.157,0x83827c,cornice)
   if(j===n)break
   B(q+pitch*.5,0,.023,pitch-.347,.439,.356,0x8a8a80,stone)
   B(q+pitch*.5,0,.367,pitch-.397,.253,1.753,tone,stone)
   B(q+pitch*.5,0,2.113,pitch-.327,.416,.173,0xcfc8bb,cornice)
  }
 })
}
// 2024 年校方航拍 207.58 秒和旧照中，灰场分两长列，每列有两对背靠背的篮架。
// 实景的长边顺着宿舍。手绘地图里东西向空地较宽，沿现有四条校路把两列转向排布。
function ySouthBasketball(){
 const ink='#dedccf',ground='#aba99e',trim=0xadad9f
 // 近照里的薄荷绿单杆篮架，背框用 V 形双斜撑，透空的篮板保留边线和白色靶框。
 function hoop(){
  const mint=0x63b693,pale=0x8ac2a6,dark=0x43846f
  const arm=1.384,rim=3.104
  soft(0,.463,.528,1.289,0,.51)
  B(0,0,.01,.355,.372,.108,0x789784,stone)
  B(0,0,.096,.23,.243,3.774,mint,6)
  // 从篮板正下方穿行也留出镜头净空。
  at(0,0,0,()=>{
   B(0,.013,3.631,.243,.363,.132,dark,6)
   B(0,.317,3.614,.172,.796,.093,mint,6)
   B(0,arm*.499,rim-.081,.154,arm+.075,.142,mint,6)
   overheadBar(0,.119,3.631,0,1.088,rim+.046,.108,mint)
   for(let t of duo){
    overheadBar(t*.093,.043,3.677,t*.896,arm-.058,4.169,.062,mint)
    overheadBar(t*.093,.051,3.356,t*.485,arm-.036,rim-.004,.066,dark)
    B(t*.914,arm,2.986,.067,.081,1.277,pale,6)
    B(t*.35,arm+.068,3.087,.056,.047,.498,0xe2e3d3,6)
   }
   for(let y of [2.994,4.184])B(0,arm,y,1.895,.093,.078,mint,6)
   for(let y of [3.076,3.545])B(0,arm+.068,y,.761,.056,.054,0xe2e3d3,6)
   B(0,arm+.117,rim-.04,.245,.164,.117,0x803b26,6)
   for(let j=0;j<8;j++){
    const a=j*PI*.25
    B(.262*sin(a),arm+.395+.262*cos(a),rim,.234,.056,.058,0xc4502e,6,0,a)
   }
  },.216)
 }
 const w=16.922,h=22.216,segment=22.438
 const b=w*.424,e=h*.411
 rect(0,0,70.061,43.853,ground,0,.441)
 // 所有场线由同一张地面纹理和球场着色器绘制，避免贴两层水泥面产生深度冲突。
 for(let k=-1;k<=1;k++)for(let t of duo){
  const x=k*segment,z=t*9.339
  const field=(k===-1&&t===1)?'#b0ada3':k===1&&t<0?'#a6a59a':'#aca99e'
  current.courts.push([...dot(x,z),A+H,w*.5,h*.5,4,[field,field,'#a6a498']])
  pen.save();pen.translate(x,z);pen.rotate(-H)
  rect(0,0,2*b+.247,2*e+.247,ink)
  rect(0,0,b*2,e*2,field)
  rect(0,0,2*b,.135,ink)
  track(oval(0,0,e*.149,e*.147),.147,ink)
  for(let s of duo){
   rect(0,e*s*.791,b*.692,e*.424,'#aaa898')
   track([[-b*.346,e*s],[-b*.346,e*s*.578],[b*.346,e*s*.578],[b*.346,e*s]],.153,ink,null,true)
   track(oval(0,e*s*.578,e*.133,e*.131,18,s<0?H:-H,s<0?3*H:H),.132,ink,null,true)
   track(oval(0,e*s*.98,b*.832,e*.567,22,s<0?-H:H,s<0?H:3*H),.124,ink,null,true)
   at(x+s*(e+1.151),z,-s*H,hoop)
  }
  pen.restore()
 }
 // 中沟沿长边贯穿六片球场。旧照里的预制盖板每节有一组平行窄缝。
 rect(0,0,68.56,.802,'#797a69')
 B(0,0,-.08,68.556,.716,.111,0x787b70)
 for(let j=-14;j<=14;j++){
  const p=j*2.354
  B(p,0,.029,2.303,.706,.022,j%4?trim:0x9c9d92)
  for(let n=-3;n<=3;n++)B(p+n*.322,0,.05,.068,.494,.017,0x565b56)
 }
 for(let k of duo)for(let s of duo){
  const x=k*segment*.5
  rect(x,s*9.456,.143,17.051,'#959486')
 }
 // 场边石凳是小块拼色墙石加浅色压顶，间隔通往树下；中间的缺口对着人行道。
 function bench(i,s){
  const x=i*4.544,z=s*19.625
  const shades=[0x91928a,0x978e7d,0xbba999,0xc1b8a3,0x9a715f,0xbeb9a9,0xaba899]
  B(x,z,.015,2.654,.584,.477,0x87847c,stone)
  B(x,z,.47,2.792,.725,.118,0xd6d1c3,cornice)
  for(let r=0;r<2;r++)for(let p=0;p<5;p++){
   const piece=p*7+i*3+r*5+s+83,u=x+(p-2)*.509+(r?.074:-.069)
   B(u,z-s*.291,.071+r*.178,.485,.083,.165,shades[(piece+p*3)%7])
  }
 }
 for(let i=-7;i<=7;i++)for(let s of duo){
  if(i===0||i===-5&&s>0)continue
  bench(i,s)
 }
 // 灯头两侧分叉，按宿舍楼边的近照估排。灯杆离开篮下和横向过道。
 for(let s of duo)for(let u of duo){
  const x=u*18.22,z=s*21.061
  B(x,z,.016,.359,.372,.683,0x3d4a49,6)
  B(x,z,.654,.141,.143,4.081,0x455150,6)
  B(x,z,4.698,.251,.24,.291,0x4e5754,6)
  for(let v of duo){
   overheadBar(x,z,4.878,x+v*.933,z,5.108,.098,0xadb4af)
   B(x+v*.524,z,4.93,.645,.289,.076,0xffe3a2,bulb,.588)
   B(x+v*.527,z,5.004,.726,.334,.068,0xbfbfb6,6)
  }
 }
}

// 球场边，短绿篱与两排山墙平行，东边留出口。老照片里能分辨出一排单独修剪的圆灌木。
function yCourtPlanting(north){
 const saved=seed
 if(north)for(let z of [193.28,206.72]){
  hedge(-17.949,z-3.018,-17.949,z+3.018,1.317,.993,0x53714a)
  for(let k of duo){
   const v=z+k*1.877
   B(-17.977,v,.846,1.144,1.211,.477,0x5e7947,2)
  }
 }
 else for(let z of [222.761,236.055]){
  const dz=z>229?2.58:2.834
  hedge(.639,z-dz,.639,z+dz,1.247,1.096,0x4f6d43)
  for(let v of [-1,0,1]){
   const w=z+v*1.892
   B(1.302,w,.018,1.431,1.439,.879,0x426237,2)
   B(1.339,w,.289,1.512,1.573,.747,0x517447,2)
   B(1.323,w,.93,.923,.966,.331,0x64884d,2)
  }
  tree(-1.934,z+.731,7.018,z>229?.335:.724,{crown:.817})
 }
 seed=saved
}

function ySouthGrounds(){
 const saved=seed
 // 双开口小白房在篮球场小路的尽头。近门处是薄檐，红褐色屋顶上横过几道银灰压条。
 // 东侧的蓝桶与侧墙靠齐。两个门洞都能从北侧平走进出。
 reserve(82.373,252.315,15.419,9.337)
 rect(82.373,249.244,13.248,12.873,'#b4ac97',0,.437)
 rect(82.373,247.109,10.384,3.823,'#b6b3a5',0,.183)
 at(82.373,252.322,PI,()=>{
  const wall=0xe7e5de,trim=0xd6d3c7,sill=0x888781,bar=0x41454a
  cover(0,0,11.24,6.468)
  B(0,-2.91,.033,11.088,.561,4.479,0xbdc0b8,stone)
  B(0,-2.577,.214,10.647,.174,3.854,0x49514f,stone)
  B(0,.054,.011,10.991,6.492,.168,0x97958a,stone)
  for(let u of [-1,0,1]){
   const x=u*5.262
   B(x,.016,.146,.594,6.417,4.301,wall)
   B(x,-.117,.153,.741,6.468,.292,0x868580,stone)
   B(x,3.208,.146,.636,.307,.422,0x88877f,stone)
   B(x,3.259,.548,.565,.219,3.511,wall)
  }
  for(let k of duo){
   const x=k*2.631
   B(x,3.173,.034,4.569,.727,.102,0xa8a695,stone)
   B(x,3.42,.021,4.526,.539,.063,0xbeb8a8,stone)
   B(x,2.986,3.916,4.726,.617,.148,bar)
   for(let t of duo){
    B(x+t*2.278,2.983,.153,.114,.158,3.822,bar)
    const u=x+t*1.017
    B(u,-2.442,.251,1.898,.168,3.429,0x313a3b,6)
    for(let j=0;j<4;j++)B(u,-2.316,1.146+j*.695,1.882,.141,.055,0x454946,6)
   }
   B(x,-.023,4.146,1.477,.267,.104,0xf5e6b5,bulb,.363)
   B(k*5.432,3.27,.118,.134,.122,4.198,0x858b8a,6)
  }
  B(0,3.117,4.039,11.152,.657,.459,wall)
  B(0,0,4.226,11.526,6.853,.289,trim,cornice)
  for(let j=0;j<7;j++){
   const z=(j-3)*.965,h=4.503+(6-j)*.062
   B(0,z,4.51,11.191,.982,h-4.389,0x755952,roof)
   for(let u of [-2,-1,0,1,2])B(u*2.22,z,h+.117,.103,.994,.073,0xaea89d,6)
  }
  // 东侧蓝色桶按远景估作三只，留出北门踏步。
  for(let j=0;j<3;j++){
   const x=-5.953,z=2.871-j*.798
   B(x,z,.116,.563,.651,.903,j?0x345682:0x33547a,6)
   B(x,z,.982,.637,.741,.128,0x5077a1,6)
   B(x-.258,z,.588,.102,.337,.186,0x9badae,6)
   for(let t of duo)B(x+.17,z+t*.237,.018,.182,.124,.182,0x343a3c)
  }
 })
 yPanelWall(-70.486,257.231,8.749,255.291,0xa58271)
 yPanelWall(19.642,255.496,72.427,254.425,0xa26958)
 // 旧照中的双杆和三层环形维护平台。只处理球场内能望见的外形。
 const grey=0x65655e
 at(39.486,251.633,0,()=>{
  B(0,0,.032,.442,.436,21.928,grey,6)
  B(0,0,21.927,.129,.132,3.12,grey,6)
  B(-2.269,0,.01,.349,.358,17.166,0xbbbcb3,6)
  B(-2.269,0,14.417,.822,.826,2.369,0xa9aba4,6)
  // 《苏大时景》中主杆的三道围栏呈环形，旁边是较低、没有环台的细杆。
  for(let y of [16.921,18.999,21.268]){
   const tone=0x555854
   for(let k=0;k<4;k++)B(0,0,y+k*.006,.782,1.792,.099,grey,6,0,k*PI/4)
   for(let j=0;j<8;j++){
    const a=j*PI*.25,b=a+PI*.25
    const x=.885*cos(a),z=.885*sin(a),u=.885*cos(b),v=.885*sin(b)
    B(x,z,y+.046,.074,.074,.886,tone,6)
    for(let h of [.449,.881])overheadBar(x,z,y+h,u,v,y+h,.057,tone)
    if(j%2===0)overheadBar(x,z,y+.026,x*.203,z*.203,y-.371,.086,tone)
   }
  }
  for(let t of duo){
   B(t*.171,-.339,1.223,.066,.072,15.781,0x4f5555,6)
   B(-2.266+t*.359,.089,14.485,.22,.261,2.114,0xb1b1a5,6)
   B(-2.254+t*.493,.079,14.574,.086,.312,1.951,0x93958b,6)
  }
  for(let k=0;k<33;k++)B(0,-.341,1.311+k*.477,.395,.083,.074,0x4e524d,6)
 })
 for(let j=0;j<13;j++){
  let x=22.342+j*4.163
  if(j%5===1)tree(x,252.694,5.989,.22)
  bush(x,250.775,1.447+(j%5)*.314)
 }
 for(let j=0;j<6;j++)bush(90.166,248.321+j*1.61,2.186)

 seed=saved
}
// 阳澄湖中区。173 秒从南面看成三组加一组，北排中间一组的楼梯间在西端。
// 每组的南楼有一小段向院子折进来的屋顶，北楼的屋脊则一直通到端头平台。
function yCentralResidence(i){
 const side=i===3?1:-1,half=19.92,front=3.667,sep=9.68
 const plinth=.508,floorH=2.928,cap=plinth+floorH*4,eave=cap+1.788
 const lime=0xf6f5ee,trim=0xe6e6df,steel=0x333b42,graphite=0x41454b
 const glass=0x334b59,slab=0x9a9d96
 // q 指向有门厅的一端。中间一组与对面的东组镜像，南北檐朝向不变。
 function block(q,z,y,w,d,h,c,k=0,v=0){B(side*q,z,y,w,d,h,c,k,v)}
 function wing(south){
  const recess=front-1.268
  const bays=south?7:6,pitch=4.936,start=-17.315,end=start+bays*pitch
  const key=i*53+(south?31:7)
  const glow=(r,f)=>.134+.721*((17*r+7*f+key)%29)/29
  cover(0,0,2*half+.268,2*front+.22)
  if(south){
   const shift=.901,edge=-2.085
   block(-shift,0,.029,2*(half-shift)+.084,2*front+.118,plinth-.022,0x868c89,stone)
   block(half-shift,(front+edge)*.5,.029,2*shift+.052,front-edge+.106,plinth-.023,0x858c88,stone)
   block(-shift,(recess-front)*.5,plinth,2*(half-shift),front+recess,cap-plinth,lime)
   block(half-shift,(recess+edge)*.5,plinth,2*shift,recess-edge,cap-plinth,lime)
  }else{
   block(0,0,.029,2*half+.091,2*front+.115,plinth-.024,0x868c89,stone)
   block(0,(recess-front)*.5,plinth,2*half,front+recess,cap-plinth,lime)
  }
  block(-.901,0,cap,2*half-1.802,2*front,eave-cap,lime)
  // 正面四层凹阳台。前排七对，后排六对，靠门厅一端多一列实墙和短窗。
  block((start+end)*.5,recess+.037,plinth,end-start,.127,cap-plinth,0x697373)
  for(let f=0;f<4;f++){
   let y=plinth+floorH*f
   block(1.167,front-.572,y,2*half-2.254,1.442,.199,lime,cornice)
   block(1.167,front+.013,y+.172,2*half-2.792,.085,.721,steel,25)
   for(let v of [.304,.632,.891])block(1.167,front+.035,y+v,2*half-2.791,.091,.058,steel,6)
   for(let r=0;r<bays;r++){
    const q=start+(r+.5)*pitch
    for(let s of duo){
     const m=q+s*1.218,lit=glow(r*2+s+9,f)
     block(m,recess+.147,y+.244,1.754,.154,2.292,glass,28,lit)
     block(m+.134*s,recess+.256,y+.254,.075,.098,2.266,steel,6)
      // 南面的实拍里，晾衣杆离栏杆还有一小段，衣物长短和疏密都不同。
      // 西南楼左起第二对阳台和东北楼中段有颜色很亮的蓝布。
      const blue=south&&f===3&&((i===2&&r===5&&s>0)||(i===1&&r===3&&s<0))
      const load=(r*19+f*5+s*3+key)%7
      if(blue||load<2||south&&load===2){
       const c=blue?0x459ec4:[0xe5ded0,0xa6b9ce,0x718c8a,0xaaa9b2,0x536d88,0xb99c89,0xd0bc9c][(r+3*f+s+key)%7]
       const u=m+s*.179,t=y+2.286,drop=blue?1.152:.612+.161*((f+key+r)%3)
       block(m,front-.565,t,1.823,.059,.064,0x858d8e,cornice)
       block(u,front-.574,t-drop,blue?.816:.439,.086,drop,c)
       if(blue)block(u,front-.573,t-drop+.093,.809,.112,.053,0x91c1cf,cornice)
       else if(load===1)block(u,front-.576,t-.216,.689,.095,.156,tint(c,1.024))
       if((f+r+i)%2)block(m-s*.434,front-.568,t-.548,.324,.091,.555,0xdedbd1)
      }
    }
    block(q,front-.479,y+.167,.947,.913,2.788,0xb5b9b6,stone)
    for(let j of [0,1]){
     block(q,front-.004,y+.443+1.16*j,.932,.391,.706,0xe0e1dc,condenser)
     block(q,front-.161,y+.277+1.16*j,1.023,.754,.166,trim,cornice)
    }
   }
   for(let k=0;k<(south?1:3);k++){
    let q=end+(k+.5)*(half-end)/ (south?1:3)
    if(!south&&k===0){
     block(q,front-.601,y,2.552,1.376,floorH,lime)
     block(q,front+.109,y+1.025,1.704,.151,1.029,glass,curtain,glow(11,f))
    }else block(q,recess+.083,y+.296,1.621,.211,2.191,glass,curtain,glow(k+15,f))
   }
  }
  for(let j=0;j<=bays;j++)block(start+j*pitch,front-.526,plinth-.04,.407,1.551,cap-plinth+.287,lime)
  for(let r=0;r<bays;r++){
   const q=start+(r+.5)*pitch
   block(q+.488,front-.059,plinth,.065,.076,cap-plinth,0xb5c0ba,cornice)
   if(!south)continue
   for(let f=0;f<4;f++){
    const y=plinth+f*floorH
    block(q-.351,front+.203,y+.382,.073,.065,.208,0x888e8b,cornice)
    block(q+.487,front-.01,y+2.651,.133,.132,.082,0x9caaa2,cornice)
   }
  }
  if(!south)for(let j of [1,2])block(end+(half-end)*j/3,front-.584,plinth,.335,1.397,cap-plinth+.417,lime)
  for(let q of [half-.197,-half+.187])block(q,front-.546,plinth,.407,1.488,cap-plinth+.211,lime)
  block(1.178,front-.512,cap-.07,2*half-2.161,1.45,.873,lime)
  // 两层空调架上方的小方口和檐下生活层。白檐在黑色楼梯窗前收住。
  block(.512,front+.021,cap+.779,34.771,.245,.901,0x2d3f49)
  for(let j=0;j<7;j++){
   const q=start+(j+.5)*pitch
   for(let s of duo)block(q+s*1.179,front+.132,cap+.848,1.947,.102,.68,glass,curtain,glow(j+6,1))
   block(q,front+.153,cap+.885,.883,.195,.635,0xd0d4cc,condenser)
   block(q,front+.234,cap+.233,.726,.077,.42,0x374344,screenWall)
  }
  block(.264,front+.207,eave-.126,34.995,.648,.149,0x818e94,cornice)
  // 航拍中檐下的横窗被白色的雨管隔开，深色梯窗处能看见搭接的水泥压条。
  for(let j of [2,5]){
   const q=start+j*pitch
   block(q,front+.243,.093,.14,.159,eave-.134,0xd4d5c9,cornice)
   block(q,front+.218,.081,.251,.254,.364,0xa5a8a0,stone)
   for(let f=0;f<4;f++)block(q,front+.234,plinth+.571+floorH*f,.203,.177,.072,0x949c96,cornice)
  }
  // 209 秒近景中东北两座屋顶的瓦片颜色较暖，檐边有小簇绿意和浅色补瓦。
  if(i===1){
   for(let r of (south?[2,7,15,18,26]:[1,4,9,19,24,28])){
    const p=-18.83+r*1.187,q=r%4
    const z=-(front+.281)*(1-(q+.5)/8)
    block(p,z,eave+.193*q+.202,.24+.204*(r%3),.398,.036,r%2?0x755e55:0x8b8479,roofFelt)
    if(r%3!==1||r===19)continue
    block(p-.142,z-.036,eave+.193*q+.21,.413,.326,.129,0x4b623a,pine)
    block(p+.083,z+.042,eave+.193*q+.238,.285,.306,.192,0x5b753e,pine)
   }
  }
  // 远离门厅的一端有一道连续深色梯窗，同一面山墙上只有窄列小窗与底部门斗。
  const darkEnd=-half+1.313
  block(darkEnd,front-.645,plinth,2.202,1.316,eave-plinth,graphite)
  block(darkEnd,front+.064,plinth+.028,1.716,.139,eave-plinth-.034,0x24353e,curtain,.202)
  for(let f=0;f<4;f++){
   let y=plinth+floorH*f
   block(darkEnd,front+.135,y+.537,1.793,.107,1.015,graphite)
   for(let j of [-1,0,1])block(darkEnd+j*.528,front+.161,y+1.865,.43,.129,.458,0x718691,curtain,glow(j+9,f))
  }
  block(-half+.158,front-.596,cap,.321,1.405,eave-cap,lime)
  block(-half+2.403,front+.118,plinth,.285,.307,eave-plinth,lime)
  yCourtNorth(south,glow)
  yCourtEnd(south,glow)
  yCourtRidge(south)
 }
 function yCourtNorth(south,glow){
  const rear=-front,lo=-16.22,hi=12.73,step=(hi-lo)/12
  const core=south?13.42:hi
  // 208 秒东北视角能数出十二格近乎落地的北窗。每一格下半段是深色护栏。
  block(-half+1.27,rear-.046,plinth,2.496,.225,eave-plinth,graphite)
  block(-half+2.985,rear-.038,plinth,.977,.217,cap-plinth,trim)
  for(let f=0;f<4;f++){
   const y=plinth+f*floorH
   block(-half+3.091,rear-.147,y+.493,1.094,.157,1.59,glass,28,glow(15,f))
   for(let k=0;k<12;k++){
    const q=lo+(k+.5)*step
    block(q,rear-.086,y+.247,step-.436,.212,2.326,((k+f*5+i)%4)?0x253844:0x5b7078,curtain,glow(k+2,f))
    block(q-.071,rear-.205,y+.257,.077,.085,2.316,steel,6)
    if((f*5+2*k+i)%3)block(q-.598,rear-.224,y+.948,.084,.08,1.243,0x24333a,6)
    block(q,rear-.201,y+2.164,step-.402,.105,.088,0x56656c,6)
    block(q,rear-.236,y+.237,step-.386,.11,.695,0x2d3539,25)
    block(q,rear-.285,y+.905,step-.344,.09,.074,steel,6)
    block(q,rear-.269,y+.616,step-.401,.071,.06,steel,6)
    if(((k+3*f)*5+i+(south?1:0))%13<4){
     const offset=(k%2?.631:-.666)
     block(q+offset,rear-.247,y+.958,.434,.084,1.192,0x718a8f,6)
     block(q+offset+.111,rear-.285,y+.961,.062,.054,1.185,0x85999b,6)
    }
   }
   block((lo+hi)*.5,rear-.11,y+2.548,hi-lo+.312,.267,.377,lime)
  }
  for(let k=0;k<=12;k++)block(lo+k*step,rear-.127,plinth,.337,.323,cap-plinth,lime)
  for(let k of [3,9]){
   let q=lo+k*step
   block(q,rear-.172,plinth,.397,.284,cap-plinth,lime)
   block(q,rear-.336,.286,.137,.146,eave-.24,0xd3d5cc,6)
  }
  block((lo+hi)*.5,rear-.069,cap-.028,hi-lo+.338,.224,.846,lime)
  block(-2.042,rear-.019,cap+.785,31.456,.216,.89,0x1f2b30)
  for(let k=0;k<13;k++){
   const q=lo+(k-.49)*step
   block(q,rear-.157,cap+.837,step-.164,.146,.715,k%3?0x253841:0x1b2b31,curtain,glow(k+4,4))
   block(q-.239,rear-.236,cap+.916,.096,.105,.556,steel,6)
   block(q+.299,rear-.223,cap+.907,.725,.058,.541,k%2?0x36444b:0x47606e,curtain,.221)
  }
  block(-half+1.183,rear-.207,cap-.746,.754,.117,.762,0x25353f,screenWall)
  block(-1.116,rear-.16,eave-.09,34.427,.258,.121,0x6f7b80,cornice)
  if(!south){
   // 五道狭长通气缝靠门厅这一侧，最外一格窗上方是可出入的窄平台。
   block(15.416,rear-.085,.079,4.897,.25,cap-.119,lime)
   for(let j=-2;j<=2;j++)block(15.294+j*.67,rear-.214,cap-2.771,.274,.131,2.266,0x33414a,curtain,.222)
   for(let f=0;f<4;f++)block(18.714,rear-.099,plinth+f*floorH+.692,1.426,.21,1.632,glass,28,glow(8,f))
   block(18.135,rear-.067,.177,.111,.227,cap-.195,0xd2d1c8)
   // 阴面铝窗下有几处深浅交错的水痕。沿端墙分开留，避免整面刻出等距条纹。
   const damp=[.764,.202,.426,.587][i]
   for(let j=0;j<(i===2?3:6);j++){
    const dx=18.181+.187*j+.24*sin(i*j+2.152),h=.124+.365*abs(cos(2.913*j+damp))
    const h0=(j+i)%3===0?cap+.035:plinth+floorH*(3-j%3)+.721
    block(dx,rear-.118,h0-h,.066+.087*abs(cos(i+j)),.081,h,j%2?0xcdcec4:0xd6d6cd,cornice)
   }
   if(i===3||i===0){
    block(18.881,rear-.154,cap-.309,.981,.093,.145,0xb2b6ae,cornice)
    block(19.557,rear-.119,cap-.501,.231,.067,.428,0xc2c4be,cornice)
    block(18.573,rear-.145,cap-.546,.216,.108,.233,0xd1d1c7,cornice)
   }
  }else{
   // 南楼向院内凸出的深灰砖端部及窄梯窗。
   // 南翼朝院子一侧的梯窗内退一开间。转角短墙上另有窄窗，
   // 灰砖立面在转角处停住，楼上露台不会横跨这条竖窗。
   const end=half-1.802,edge=-2.085
   block((core+end)*.5,rear-.868,.038,end-core,1.844,cap-.037,lime)
   block(15.76,rear-.812,cap,4.509,1.782,eave-cap,lime)
   block(15.812,rear-1.824,.078,4.244,.26,eave-.068,0x45474b)
   block(17.986,rear-1.815,.043,.143,.237,eave-.048,0xc6c7c0)
   block(13.367,rear-.805,.145,.297,1.899,cap+.048,lime)
   block(19.088,edge+.013,.321,.812,.164,cap-.415,0x34414d,curtain,.157)
   for(let k=1;k<4;k++)block(19.089,edge-.086,plinth+k*floorH-.074,.921,.138,.512,trim,cornice)
   for(let j of [1.084,3.412,5.774,7.959,10.032,12.463]){
    block(18.189,rear-1.311,j,.162,.172,.085,0x697276,cornice)
   }
   block(18.164,rear-1.306,.084,.097,.125,eave-.093,0x707779,cornice)
   block(18.236,rear-1.301,.089,.221,.258,.309,0x888c85,stone)
  }
 }
 function yCourtEnd(south,glow){
  // 东组后勤楼旁两堵山墙的门都靠北，门洞在同一列小窗下。
  at(-side*half,0,-side*H,()=>{
   const u=side*-2.407
   for(let n=0;n<3;n++){
    const sill=plinth+(n+1)*floorH+.799
    B(u,.068,sill,1.126,.172,1.437,0x293b47,curtain,glow(8,n))
    B(u,.184,sill+1.014,1.138,.095,.096,steel,6)
    B(u+.141,.172,sill+.025,.087,.088,.993,0x253138,6)
   }
   B(u,.077,cap+.462,1.078,.171,.897,0x233b48,curtain,.164)
   B(side*2.802,.079,2.038,.694,.152,.299,0x596265,screenWall)
   B(u,.081,.085,1.177,.186,2.343,steel,6)
   B(u,.199,.187,1.003,.088,1.961,0x354c55,curtain,.136)
   B(u-.358,.276,.85,.064,.085,.674,0xbbbdad,6)
   B(u,.518,2.433,1.9,1.142,.192,0xb7bab8,cornice)
   B(u,.542,2.616,1.945,1.193,.11,0x414a50,roof)
   for(let k=0;k<2;k++)B(u,.199+.276*k,.005,1.766,.561,.224-k*.101,0xaaa89e,stone)
   // 小门雨篷的黑色檐边和墙根矮台，北门旁一小片百叶。
   B(u,.487,2.702,2.047,1.277,.062,0x62666a,cornice)
   for(let j of duo){
    B(u+j*.939,.515,2.733,.074,1.263,.098,0x505352,cornice)
    B(u+j*.591,.218,.063,.075,.129,2.282,0x777d7b,cornice)
   }
   B(u,.256,1.633,1.137,.09,.062,0x536162,cornice)
   B(u,.288,2.154,.904,.122,.079,0x75807d,cornice)
   for(let j=0;j<3;j++)B(side*2.803,.172,2.069+j*.092,.682,.071,.037,0x939d99,cornice)
   // 近东北角的房山下可见深浅不均的刷白墙脚。
   B(0,.083,.042,2*front-.156,.097,.378,0xa8aeac,stone)
   if(i===1)for(let j=0;j<9;j++){
    const dx=side*(3.46-j*.526)
    B(dx,.067,.402,.336+.202*cos(j*j),.146,.146+.097*sin(4*j),j%2?0xc6c9bd:0xd1d3c7,cornice)
   }
   for(let m of [-.602,-.241,.506])B(m,.072,eave+.474,.219,.151,.225,0x303c44,6)
  })
  // 入口这面的小露台在第五层。南楼是通高梯间，北楼的窄窗落在相反的角上。
  at(side*half,0,side*H,()=>{
   const rim=south?2.876:front,shift=south?-.791*side:0
   // 208 秒从东北看得到黑栏探出端墙，从草坪回望可见窄横窗和深色竖缝。
   const balcony=-side*2.338,vent=side*(south?1.284:2.668)
   B(balcony,.072,.201,1.917,.162,cap-.282,0xe4e5e1)
   for(let f=0;f<4;f++){
    const y=plinth+f*floorH
    B(balcony,.149,y+.118,1.679,.146,2.177,graphite)
    B(balcony,.221,y+.186,1.465,.124,1.991,0x2b414d,curtain,glow(f+9,2))
    B(balcony-.166*side,.286,y+.137,.071,.08,2.14,steel,6)
    const high=f===3,v=y+(high?1.328:1.178)
    if(high&&!south){
     // 从一食堂和图书馆两侧都能见到菱形镂格，四根斜条连成菱形。
     B(vent,.057,v,.829,.126,.814,0x253744,curtain,.16)
     for(let k of duo){
      B(vent+k*.395,.161,v,.055,.082,.832,trim,cornice)
      B(vent,.158,v+.384+.383*k,.832,.082,.061,trim,cornice)
      for(let j of duo)overheadBar(vent+.377*k,.189,v+.408,vent,.189,v+.41+.364*j,.066,0x939fa0)
     }
    }else{
     const wide=high?.646:1.157,h=high?.667:.332
     B(vent,.052,v,wide,.109,h,0x32434b,28,glow(f+5,1))
     B(vent,.108,v-.046,wide+.088,.171,.056,0x979f9e,cornice)
     B(vent-.22,.113,v,.031,.064,h,0x202e34,cornice)
    }
    if(f>0){
     B(balcony,.391,y-.067,1.956,.804,.174,trim,cornice)
     for(let j=0;j<4;j++){
      let y0=y+.214+.212*j
      B(balcony,.776,y0,1.896,.072,.061,0x30363b,6)
      for(let k of duo)B(balcony+k*.908,.428,y0,.075,.714,.071,steel,6)
     }
     for(let k of duo)B(balcony+k*.907,.774,y,.085,.083,.907,steel,6)
    }
   }
   B(vent+side*.518,.047,1.963,.561,.134,.222,0x696d69,screenWall)
   if(south){
    const core=3.595*side,behind=-1.802
    B(core,behind+.042,.424,1.192,.147,eave-.732,0x293942,curtain,.197)
    B(core,behind+.126,cap+.096,1.215,.084,.089,0x596166,cornice)
    for(let k=1;k<4;k++){
     const rise=plinth+k*floorH
     B(core,behind+.169,rise-.482,1.193,.113,1.513,0x44464b,heritageBrick)
     B(core,behind+.185,rise+1.021,1.231,.139,.087,0x4d575d,cornice)
     B(core,behind+.173,rise+1.086,.072,.107,1.322,steel,cornice)
    }
    B(core+.742*side,behind+.118,.049,.147,.163,eave-.057,trim,cornice)
    B(core,behind+.212,.033,1.396,.211,2.286,0x394345,cornice)
    B(core,behind+.334,.126,1.199,.079,1.99,0x24373e,curtain,.123)
    B(core,behind+.38,.184,.078,.095,1.924,0x485453,cornice)
    B(core,behind+.511,2.321,1.948,1.174,.188,trim,cornice)
    B(core,behind+.524,2.508,1.986,1.213,.067,0x4f5e64,roofFelt)
    B(core,behind+.433,1.086,1.239,.085,.104,0xa34838,cornice)
    for(let k of duo)B(core+k*.116,behind+.488,.823,.058,.086,.252,0xb4ae95,cornice)
   }
   const postZ=-1.802
   B(shift,-.857,cap-.099,2*rim+.146,2.015,.152,trim,cornice)
   B(shift,-.83,cap+.056,2*rim-.178,1.663,.107,slab,roof)
   for(let k=0;k<=4;k++)B(shift+rim*.483*(k-2),-.076,cap+.102,.067,.056,.542,steel,6)
   for(let k of duo)B(shift+k*rim*.968,-.908,cap+.551,.059,1.737,.069,steel,6)
   B(shift,-.073,cap+.567,1.957*rim,.073,.081,steel,6)
   if(south){
    B(.204*side,postZ+.048,cap+.108,.846,.102,1.528,0x9fadb4,cornice)
    B(.515*side,postZ+.135,cap+.763,.095,.078,.081,0x6a7278,cornice)
    B(1.386*side,postZ+.059,cap+.228,.486,.137,1.403,0x263640,curtain,.126)
   }else{
    B(2.769*side,postZ+.055,cap+.134,.669,.129,1.479,0x2a3941,curtain,.133)
    B(2.472*side,postZ+.133,cap+.153,.048,.069,1.406,0x777f79,cornice)
   }
   for(let m of [-.584,-.234,.521])B((south?.898:0)*side+m,postZ+.065,eave+.551,.221,.133,.249,0x293338)
  })
 }
 function yCourtRidge(south){
  // 天沟收在端部小平台内。南栋的短屋脊从北墙上方另挑出一段。
  const even=18.118
  function run(a,b,ext,top,tone){
   const z0=-ext*.5,r=(front+.281)+ext*.5,w=b-a
   const n=8,h=top/n,q=(a+b)*.5
   for(let i=0;i<n;i++){
    let y=eave+h*i,cut=r*(n-i)/n
    block(q,z0,y,w-.341,2*cut-r*2/n+.029,h+.011,lime)
    for(let k of duo)block(q,z0+k*(cut-r*.5/n),y-.021,w,r/n+.047,h+.043,tint(tone,.897+.019*i),pantile)
   }
   block(q,z0,eave+top-.023,w+.061,.266,.138,0x50545b,roof)
   for(let k of duo)block(q,z0+k*r,eave-.084,w+.054,.126,.163,0x7e8489,cornice)
  }
  const tone=[0x434448,0x574948,0x48494b,0x41454a][i]
  run(-half-.218,south?13.621:even+.196,0,1.556,tone)
  if(south)run(13.572,even+.202,1.782,1.769,tint(tone,.944))
  for(let [j,q] of (south?[-16.72,-5.362,6.174]:[-16.665,-2.997,9.441]).entries()){
   const z=j===1?-1.571:-1.966
   block(q,z,eave+.617,.584,.503,.639,0x616669,stone)
   block(q,z,eave+1.242,.734,.692,.148,0x8b8983,cornice)
  }
 }
 for(let s of duo)at(0,s*sep,0,()=>wing(s>0))
 // 门厅在靠院门的四分之一处转入南楼。楼外能看到整段灰石踏步和二楼格窗。
 const halfCourt=sep-front,porch=half-4.753
 at(side*porch,0,side*H,()=>{
  const landing=.737,head=4.202,sill=4.862,high=7.583
  const rim=0x252f36
  const open=-side
  cover(0,-1.979,2*halfCourt,4.236,0,.71)
  // 物业门前照片里能看见四扇白门、两边深色的落地窗和平台前的整段灰阶。
  // 航拍只拍到连廊和院子的相接处，厅内净宽与内侧台阶按步行比例估算。
  const halfHall=1.872,lintel=4.078
  const back=-5.301,first=.118,end=-5.858
  B(0,(end+first)*.5,.018,8.816,first-end,landing-.018,0xa4a49d,stone)
  B(0,-2.589,lintel,8.847,5.551,head-lintel+.028,lime)
  // 将通高墙分成两翼，外平台、穿堂和院内落地的一段均有实际高度。
  for(let k of duo){
   const u=k*(4.415+halfHall)*.5
   B(u,(back+first)*.5,.035,4.415-halfHall,first-back,lintel-.025,lime)
   B(k*1.86,-2.601,landing,.111,5.272,.214,0x9f9c90,stone)
   B(k*1.835,-2.596,landing+.227,.098,5.261,.062,0x7c7468,cornice)
   B(k*1.824,-2.596,lintel-.227,.145,5.303,.233,0xd0cfc8,cornice)
   // 同校区走廊照片里的浅色地砖和砖红色边线。
   B(k*1.395,-2.604,landing-.009,.126,5.662,.033,0xb09281,stone)
   B(k*1.267,-2.604,landing-.007,.061,5.642,.034,0xcab4a1,cornice)
   // 走廊内窗按两翼的黑框分格，窗下留石台。
   const v=k===open?-3.016:-2.198,w=k===open?2.881:2.514
   B(k*1.862,v,landing+.888,.124,w,1.732,0x36494f,curtain,.171+.043*i)
   for(let j of [-1.5,-.5,.5,1.5])B(k*1.768,v+w*j*.321,landing+.848,.085,.075,1.829,steel,cornice)
   B(k*1.752,v,landing+2.247,.084,w+.073,.067,steel,cornice)
   B(k*1.731,v,landing+.777,.284,w+.127,.111,0xc0bcae,stone)
   // 院内的矮窗收在偏北的半边，另一端连入南翼转角。
   if(k===-open)for(let j of [0,1]){
    const x=k*(2.515+j*1.249)
    B(x,back-.049,1.508,1.144,.179,1.824,0x364954,curtain,.416-j*.146)
    B(x+.11,back-.149,1.509,.056,.092,1.826,rim,cornice)
    B(x,back-.164,2.761,1.171,.093,.083,rim,cornice)
    B(x,back-.124,1.399,1.229,.336,.127,0x989888,stone)
   }
  }
  for(let j=0;j<7;j++)B(0,-.429-j*.758,landing+.002,2.457,.72,.019,j%3===0?0xd2cdc0:0xd7d3c9,stone)
  B(0,-2.605,landing+.02,.023,5.293,.008,0xadaa9e,cornice)
  for(let j of [0,1]){
   const v=-1.197-j*2.633
   B(0,v,lintel-.091,1.246,.35,.101,0xbfc1ba,cornice)
   B(0,v,lintel-.117,1.116,.226,.047,0xffefcc,bulb,.693)
  }
  // 院侧门洞。墙边的束管拐入高处，台阶靠南楼的白墙收口。
  for(let k of duo){
   B(k*1.749,back-.059,landing,.221,.243,lintel-landing,trim)
   B(k*1.639,back-.131,landing,.115,.152,lintel-landing,0x526169,cornice)
   B(k*1.676,back-.413,landing+.088,.091,.652,2.989,0x4a5559,cornice)
   B(k*1.619,back-.426,landing+.268,.065,.514,2.578,0x304550,curtain,.241)
   B(k*1.571,back-.596,landing+.997,.069,.065,.401,0xbebcaa,cornice)
  }
  B(0,back-.401,lintel-.054,3.947,1.032,.197,0xb5b3a9,cornice)
  B(0,back-.422,lintel+.147,4.012,1.115,.105,0x585e5c,roofFelt)
  B(0,back-.634,landing+.003,3.148,.086,.029,0xd5d1c5,stone)
  const gutter=-4.317*open
  B(gutter,back-.128,.042,.143,.147,3.998,0x9ea59e,cornice)
  for(let j of [.928,3.817])B(gutter,back-.12,j,.218,.205,.119,0x707975,cornice)
  B(gutter,back-.228,.047,.251,.357,.138,0x777a74,stone)
  const upper=-5.293*open
  overheadBar(gutter,back-.127,4.002,upper,back-.127,4.546,.138,0x969d98)
  B(upper,back-.117,4.531,.143,.147,3.194,0x9ea59e,cornice)
  B(upper,back-.118,6.797,.207,.209,.111,0x707975,cornice)
  const stepsOut=(u,v,w,d,h,n)=>{
   at(0,v,u>0?0:PI,()=>{
    const t=d/n
    for(let j=0;j<n;j++){
     const rise=h*(1-j/n)
     B(0,(j+.5)*t,.003,w,t+.016,rise-.003,j%2?0xb9b9b1:0xc3c3bb,stone)
     B(0,(j+.931)*t,rise-.054,w+.017,.088,.056,0xcfcdc2,cornice)
    }
   })
  }
  stepsOut(-1,end+.013,3.584,2.137,landing,6)
  B(0,-2.748,head-.083,2*halfCourt+.215,5.126,high-head+.069,lime)
  B(0,-2.738,high-.021,2*halfCourt+.195,5.125,.137,0x6c6963,roof)
  for(let k of duo)B(0,-2.745+2.566*k,high,2*halfCourt+.291,.187,.282,trim,cornice)
  for(let k of duo)B(halfCourt*k,-2.742,high,.181,5.432,.256,trim,cornice)
  // 209 秒从东面看到连廊背后有一段折进去的低顶，转角朝院里，顶上有空调和雨水管。
  const deep=-5.34,wingBack=-9.104
  const machine=high+.141,service=open*3.992
  B(service,-7.137,.018,4.215,3.994,high-.018,lime)
  B(service,-7.268,high-.046,4.178,3.854,.164,0x656464,roof)
  B(open*1.198,-2.589,high+.094,7.369,4.654,.053,i===1?0x8b7161:0x6a6863,roof)
  B(service,wingBack,machine-.068,4.451,.177,.282,trim,cornice)
  for(let u of [1.886,5.987])B(open*u,-7.152,machine-.076,.136,3.974,.316,trim,cornice)
  for(let j of [0,1]){
   const x=open*(1.559+j*2.15),z=-2.212-j*1.713
   B(x,z,machine,.815,.438,.646,0xe2e2d7,condenser,0,PI)
   B(x,z,machine-.046,.938,.586,.171,slab,stone)
  }
  // 白墙低处的竖窗和门后侧的一排铝合金窗。背阴段的窗格按同楼参照。
  B(open*1.843,-7.358,2.611,.178,1.168,1.452,0x273e4a,curtain,.251)
  B(open*1.815,-7.332,4.812,.178,1.449,1.969,0x2a3b45,curtain,.148)
  B(open*1.73,-7.331,4.818,.081,.096,1.981,0x485458,6)
  B(open*4.637,wingBack-.027,1.623,.686,.158,1.956,0x30424b,curtain,.162)
  B(open*4.633,wingBack-.147,2.265,.737,.122,.097,steel,6)
  B(open*5.085,wingBack-.089,.034,.123,.129,high+.061,0xa1aaa4,6)
  B(open*5.087,wingBack-.172,.06,.343,.242,.148,0x7d827b,stone)
  for(let k=0;k<4;k++){
   const x=open*(.749-k*1.635),c=k===2?0x546166:0x374956
   B(x,deep,4.786,1.515,.19,1.995,c,curtain,.216+.127*k)
   B(x,deep-.153,4.754,.092,.083,2.077,steel,6)
   B(x,deep-.137,6.164,1.546,.086,.092,rim,6)

  }
  // 二层向前挑出白色方框。暗窗里有深浅竖褶帘，窗的下半段有黑横栏。
  const bay=1.399
  B(0,.553,head-.081,9.828,1.665,high-head+.072,lime)
  B(0,.637,high-.039,9.851,1.583,.15,0x767772,roof)
  B(0,bay,high-.072,9.928,.19,.251,trim,cornice)
  for(let k of duo)B(k*4.846,.543,high,.169,1.759,.226,trim,cornice)
  // 西北组和北排中楼的长窗不占满方框，南头还单独开一扇横窗。
  // 另外两组的短窗位置依同区照片反推。宽窗下沿为一整排深色横栏。
  const endSign=(i===1||i===2)?-open:open
  const mid=-.714*endSign,width=7.577,cell=width/8
  B(mid,bay,sill-.062,width+.092,.119,2.273,rim,cornice)
  for(let j=0;j<8;j++){
   const x=mid+(j-3.5)*cell,pleat=(4*j+i*5)%7
   const curtainTone=[0x233640,0x3c505c,0x4e626f,0x445d66][(2*j+i+floor(j*.41))%4]
   B(x,bay+.093,sill,cell-.09,.063,2.081,curtainTone,curtain,.132+.058*((j*7+i)%9))
   if(pleat>1)for(let k=0;k<(pleat>4?2:3);k++){
    const dx=(pleat%2?-.269:.269)+(pleat%2?1:-1)*k*.261
    B(x+dx,bay+.133,sill+.016,.251,.055,2.027,k===1?0x849298:0xb9bfbd,cornice)
    B(x+dx+.076,bay+.163,sill+.014,.051,.066,2.03,k===1?0x71838b:0x929fa4,cornice)
   }
   if(j<7)B(x+.5*cell,bay+.17,sill-.046,.092,.119,2.217,rim,cornice)
  }
  for(let k of [-.5,0,.5])B(mid+width*k,bay+.251,sill-.018,.094,.096,1.01,rim,cornice)
  B(mid,bay+.232,sill+.898,width+.121,.124,.101,0x19282e,cornice)
  for(let n=0;n<4;n++)B(mid,bay+.268,sill+.052+n*.219,width+.133,.08,n===3?.088:.059,rim,cornice)
  const small=3.982*endSign
  B(small,bay+.035,sill+1.195,1.104,.122,.849,rim,cornice)
  B(small,bay+.108,sill+1.26,.977,.082,.702,0x30464f,curtain,.213)
  B(small+.152*endSign,bay+.166,sill+1.211,.074,.087,.822,steel,cornice)
  B(small,bay+.064,sill+1.149,1.156,.268,.077,0xc3c1b5,cornice)
  // 楼牌保留照片里的暗色底板。楼号看不清，不擅填数字。
  B(small,bay+.039,sill-.304,.617,.092,.322,0x666f74,cornice)
  for(let k=0;k<4;k++)B(small+(k-1.5)*.116,bay+.096,sill-.16,.061,.049,.074,0xafbdbc,cornice)
  // 二楼退进的小窗和栏杆在挑窗两边的侧廊。
  for(let k of duo){
   const x=k*5.456
   B(x,-.155,4.669,1.014,.166,2.223,0x344550,curtain,.267)
   B(x,-.052,4.678,.079,.081,2.192,0x1f292e,6)
   B(x,-.069,5.566,1.012,.097,.121,0x202b31,6)
   B(x,-.047,4.674,1.089,.095,.763,0x263436,25)
   for(let n=0;n<3;n++)B(x,.016,4.796+n*.322,1.058,.089,.064,rim,6)
  }
  // 把中间的两扇白门向外折开，门框与门扇分开。玻璃落地窗留在两端。
  B(0,.719,lintel-.019,8.748,1.394,.136,0xe2e0d6,cornice)
  B(0,.153,lintel-.129,6.795,.284,.134,0x353d41,cornice)
  for(let k of duo){
   const u=k*2.761
   B(u,.117,landing,1.154,.235,lintel-landing-.097,0x24363e,curtain,.233+.041*i)
   B(u,.251,landing+.067,.065,.082,3.138,0x131f25,cornice)
   B(u,.265,landing+2.518,1.174,.095,.094,0x1a272c,cornice)
   B(u,.271,landing+.668,1.152,.071,.076,0x152024,cornice)
   B(u+k*.262,.27,landing+.786,.429,.059,1.578,0x41545b,curtain,.362)
   B(k*2.207,.233,landing,.107,.177,lintel-landing-.122,0xd9d9d4,cornice)
   B(k*1.878,.235,landing+.012,.668,.176,lintel-landing-.153,0xe9e7de,cornice)
   B(k*1.886,.344,landing+1.233,.425,.067,1.363,0x344952,curtain,.196)
   B(k*1.891,.395,landing+1.192,.459,.067,.065,0x868d8d,cornice)
   B(k*1.696,.411,landing+.851,.064,.104,.318,0xab9f88,cornice)
   // 左右两扇角度稍有不同，向外侧斜靠，给轴线留出净宽。
   const angle=H+.142+(k===open?.101:.018)*(i%3)
   at(k*1.563,.341,k*angle,()=>{
    const x=-k*.672
    B(x,0,landing+.038,1.339,.139,lintel-landing-.236,0xeeeae4,cornice)
    B(x,-.088,landing+.216,1.201,.071,.661,0xdbdbd6,cornice)
    B(x,0,landing+1.223,.921,.159,1.365,0x34474e,curtain,.173)
    for(let s of duo){
     B(x,s*.113,landing+1.188,.987,.071,.071,0xadb2ac,cornice)
     B(x-k*.474,s*.124,landing+.796,.085,.099,.529,0x978d7b,cornice)
     B(x-k*.383,s*.173,landing+1.134,.217,.088,.076,0xc8c6b6,cornice)
    }
   })
   B(k*1.532,.26,landing,.131,.222,lintel-landing-.125,0xbfc2bb,cornice)
   for(let v of [.496,2.557])B(k*1.561,.441,landing+v,.104,.113,.244,0x676f72,cornice)
  }
  B(0,.108,landing+.001,2.91,.241,.034,0xabaea6,stone)
  if(i===0||i===3){
   for(let k of duo){
    if(i===3&&k===-1)continue
    const u=k*2.737
    B(u,.376,landing+1.041,.673,.071,.933,0xe7e1d6,cornice)
    B(u,.425,landing+1.793,.649,.069,.125,k>0?0x376586:0xab4339,cornice)
    for(let j=0;j<4;j++)B(u,.424,landing+1.183+j*.149,.491-j*.028,.058,.048,0x798785,cornice)
   }
  }
  for(let k of duo){
   B(k*3.363,.112,landing-.09,.233,.333,head-landing+.09,lime)
   B(k*3.694,.173,2.556,.231,.094,.39,0x496368,6)
   B(k*3.693,.224,2.612,.156,.056,.046,0xe4deb7,6)
  }
  // 楼梯两侧方池内是修剪成球形的常绿树，门厅灯装在挑檐下。
  B(0,.859,0,8.661,1.585,landing,0xb8b6ad,stone)
  stepsOut(1,1.645,6.026,2.319,landing,7)
  for(let k of duo){
   let x=k*3.694
   B(x,2.538,.013,1.381,2.121,1.064,0x4e4945,heritageBrick)
   B(x,2.533,1.054,1.458,2.147,.109,0x68645f,cornice)
   for(let r=1;r<6;r++)B(x,3.593,.169*r,1.377,.06,.031,0x726964,6)
   B(x,2.614,1.13,1.284,1.523,.087,0x58493b)
   B(x,2.635,1.196,.253,.264,.588,0x584a3d)
   const shade=[0x415e40,0x3e6041,0x465f39,0x3d5743][i]
   B(x,2.637,1.273,1.295,1.268,1.22,tint(shade,.813),pine)
   B(x,2.654,1.519,1.709,1.117,.925,tint(shade,.941),pine)
   B(x,2.666,1.552,1.084,1.582,.878,shade,pine)
   B(x,2.679,2.101,1.362,1.346,.465,tint(shade,1.066),pine)
   B(x,2.694,2.536,.982,.921,.251,tint(shade,1.185),pine)
   B(k*2.627,.846,head-.219,.419,.318,.093,0xffefce,bulb,.574)
  }
  // 两侧为独立的小门和带矮墙的下沉门洞，照片里看不到斜坡尽头。
  B(open*5.216,-.306,.005,1.705,1.489,head-.009,lime)
  B(open*5.384,.491,.108,1.076,.137,2.122,0x2c3c42,curtain,.235)
  B(open*5.389,.771,2.268,1.233,.852,.159,trim,cornice)
  B(open*5.231,.656,1.266,.064,.133,.432,0xd0ccd1,6)
  B(-open*5.202,-.339,.018,1.723,.924,head-.019,lime)
  B(-open*5.135,.149,.042,1.481,.155,1.305,0x25323a,screenWall)
  B(-open*5.134,.181,1.594,1.452,.17,1.867,0x3b4c56,curtain,.214)
  for(let k=-3;k<=3;k++)B(-open*5.134+k*.181,.304,1.583,.053,.114,1.915,0x263339,6)
  B(-open*5.131,.278,1.381,1.616,.259,.175,slab,cornice)
  for(let k=0;k<5;k++){
   const y=1.029-k*.17
   B(-open*4.628,1.04+k*.714,.01,.377,.783,y,0xadaba1,stone)
   B(-open*4.635,1.045+k*.714,y,.411,.789,.084,0xe1e1d8,cornice)
  }
  B(-open*5.367,2.041,.006,1.031,3.679,.031,0x5a605f,6)
  B(-open*5.862,2.338,.016,.089,3.926,.875,steel,25)
  B(-open*5.862,2.338,.851,.119,3.987,.101,0x596568,6)
  for(let n=0;n<3;n++)B(-open*5.858,.453+n*1.931,.018,.103,.121,.867,steel,6)
  for(let k of duo)B(k*4.039,.37,1.058,.171,.204,3.283,trim)
 })
}

// 林荫道南侧看不到横穿草坪的校道。南楼之间的草地按片分色，竖向树列沿小巷收边。
function yCentralGrounds(homes){
 const before=seed
 reserve(-64.163,145,151.54,72.928)
 function mat(x,z,w,d){
  rect(x,z,w+.352,d+.288,'#d4d4c9',0,.126)
  rect(x,z,w,d,'#928f83',0,.067)
  const nx=floor(w/1.223),nz=floor(d/.414)
  for(let r=0;r<nz;r++)for(let k=0;k<nx;k++){
   const u=x+(k+.5-nx*.5)*w/nx,v=z+(r+.5-nz*.5)*d/nz
   rect(u,v,w/nx-.089,d/nz-.073,['#c7c2b8','#bdbaae','#bcb5a7','#c5bfb1'][(k*27+r*41+x*x|0)&3])
  }
 }
 function clump(x,z,h,t,crown=.81){
  if(inLane(x,z,.41))return
  tree(x,z,h,t,{trunk:h<5?.761:.796,crown})
  if(h>6){
   const edge=round(h*.084*4)*.199+.036
   B(x,z,.042,edge,edge,1.103,0xd7dace,6)
  }
 }
 for(let i=0;i<4;i++){
  const [x,z]=homes[i],s=i===3?1:-1
  // 夹院有高树。连廊背后的小路一直到另一端，边上的窄道通往两扇独立的小门。
  rect(x,z,40.753,10.821,'#bbbdac',0,.467)
  rect(x,z,40.66,3.079,'#d4cfc1',0,.231)
  for(let k of duo)rect(x-s*3.4,z+k*4.891,30.172,1.56,'#d9d5c8',0,.327)
  // 两翼平行夹着院路，树下的绿地给中间和两侧都留通道。缘石、铺缝按图估排。
  const u=x-s*5.281,w=30.639
  rect(u,z,w,2.451,'#c5c0b4',0,.259)
  for(let j=0;j<17;j++)rect(u+(j-8)*w/17,z,.09,2.349,'#a4a09989')
  for(let k of duo){
   rect(u,z+k*1.203,w,.138,'#978f83')
   rect(u,z+k*1.317,w,.087,'#d8d2c6')
   rect(u,z+k*5.403,w,.167,'#777c766b')
  }
  for(let j=0;j<3;j++){
   let u=x+s*(j*8.023-12.312),v=z+(j===1?-1:1)*2.831
   rect(u,v,6.749,3.608,'#8caa60',0,.889)
   clump(u,v,9.791+1.329*cos(i*7+j*2),[.177,.27,.413,.54][(j+i)%4],1.098)
   bush(u+(j===2?1.061:1.939)*s,v,1.658,0x658b4e)
   const edge=z+(v-z)*1.026
   // 前两道短边在树池两端收窄，内侧留出连续的行人净宽。
   const width=j===2?4.686:6.321
   rect(u,edge,width,2.803,'#8da958',0,.083)
   rect(u,edge,width-.282,2.404,'#749a52',0,.203)
   for(let k of duo){
    B(u,edge+k*1.464,.009,width+.134,.139,.103,0xbab9aa,stone)
    B(u+k*width*.5,edge,.011,.139,2.878,.099,0xbcbbae,stone)
   }
   for(let r=0;r<7;r++){
    const dx=(r+1)*.732-2.958,dz=1.033*sin(r*2.24+7*i+j)
    rect(u+dx*.718,edge+dz,.259+.213*(r%3),.367,r%2?'#acb959':'#668243')
   }
  }
  for(let k of duo){
   const a=x-s*20.634,b=z+k*9.681
   rect(a,b-2.497,2.193,2.589,'#d8d4c5',0,.164)
   rect(a,b+.882,1.943,3.814,'#699752',0,.197)
   hedge(a,b-.753,a,b+2.291,.853,.738,0x427343)
  }
  // 门厅两侧树池让开石阶，门外方砖铺至车道边。
  const edge=i<2?i===0?-139.837:-36.863:i===2?-139.837:-40.907
  const reach=x+s*15.449
  mat((edge+reach)*.5,z,abs(reach-edge),11.781)
  for(let k of duo){
   const m=x+s*21.134,v=z+k*9.789
   rect(m,v,1.914,6.86,'#a4b36a',0,.175)
   hedge(m,v-2.736,m,v+2.809,.81,.728,0x426e41)
   bush(m+s*.271,v+.533*k,1.846,k>0?0x739849:0x577e43)
  }
 }
 // 航拍中这两块草坪颜色不同。偏西的一块有一小片新栽树苗，和树丛相间。
 for(let [x,w,c,p] of [[-64.812,44.372,'#a3ae68','#c5ba6c22'],[-11.424,42.166,'#91b350','#adb86828']]){
  rect(x,160.282,w,38.778,c,0,1.114)
  for(let i=0;i<7;i++)rect(x,145.147+i*4.973,w-.345,2.552+i%2*.556,p)
  for(let k of [0,1])rect(x,149.867+k*17.971,w-.13,.276,'#657c4620')
  for(let k of [0,1,2,3,4])rect(x,142.853+8.084*k,w-.173,1.718,'#73723716')
  const front=x<-50?-66.051:-11.762
  hedge(front-19.158,140.222,front+19.133,140.222,.894,.887,0x446d39)
 }
 for(let j=0;j<3;j++)for(let k=0;k<4;k++){
  if(j===1&&k===3)continue
  const x=-82.928+2.285*j,z=152.412+2.178*k
  rect(x,z,1.657,1.716,'#8a9b55',0,.55)
  clump(x,z,3.335+.481*cos(k+j*3),.309+.091*cos(j),.865)
 }
 for(let j of duo)clump(-80.185+1.647*j,172.533,4.498,.289)
 // 深色树丛分散在两处草坪拐角，边缘可见略矮的树冠。
 for(let [x,z,r]of [[-33.107,147.337,2.765],[-33.922,150.282,2.434],[-31.941,149.083,2.562],[-84.642,174.135,2.452],[-83.367,172.984,2.139]]){
  const saved=seed
  tree(x,z,3.462+.514*r,.416,{darkLeaf:true,evergreen:false,crown:.986,trunk:.797})
  seed=saved
 }
 // 两条草坪之间的小路。航拍里两侧有两排浓密树冠，偏南一端有深色树丛。
 for(let s of duo){
  rect(-38.875+s*3.155,162.164,2.258,38.114,'#78934d')
  for(let k=0;k<7;k++){
   const x=-38.875+3.636*s+.295*sin(k*4),z=144.27+5.832*k
   clump(x,z,9.732+1.391*cos(k*1.763+s),[.241,.338,.503,.411,.281,.263,.348][k],1.11)
  }
 }
  // 南墙西段有一株明显高于两侧树冠的落叶乔木。
 for(let [x,z,v]of [[-84.143,142.465,.32],[-81.337,143.389,.286],[-77.548,142.288,.389],[-50.812,143.265,.338],[-29.213,144.811,.227],[-30.429,151.011,.81],[-93.144,175.612,.759],[-92.885,153.916,.448],[-93.1,157.407,.262]])clump(x,z,x===-77.548?10.987:6.428+1.557*cos(z),x===-77.548?.673:v)
 // 主街的树列和南侧边路的路树。干线上留出穿过树荫的步行口。
 for(let [left,right,n] of [[-133.137,-94.616,8],[-85.563,-45.681,8],[-32.321,8.233,8]]){
  for(let j=0;j<n;j++){
   let x=left+(right-left)*j/(n-1),z=110.047+(x+137)*.005
   clump(x,z,9.67+1.289*sin(.338*x),[.267,.283,.456,.279,.325,.512,.244,.274][j],.973)
   clump(x-.225,180.392,9.114+1.437*sin(.62*x),[.164,.265,.433,.221,.478,.424,.722,.527][j],.961)
  }
 }
 for(let x of [-137.481,-87.101,-42.585,-35.342,10.583]){
  for(let k of [114.239,118.547,134.559,139.835]){
   const h=x===-87.101?6.131:x===-137.481?9.081:8.423
   if((x===10.583||x===-87.101)&&(k===114.239||k===134.559))continue
   if(x===-42.585&&k===134.559)continue
   clump(x,k,h+sin(x+k)*.787,.359+sin(x)*.147,x===-137.481?.952:.81)
  }
 }
 for(let x of [-119.731,-110.857,-104.073,-93.033,-86.343,-81.567,-74.914,-69.285,-64.16,-59.479,-44.068,-36.175,-30.14,-23.874,-16.658,-9.256,6.66]){
  clump(x,97.341+.63*sin(.239*x),8.913+1.28*cos(.524*x),.332+.19*sin(x),1.084)
 }
 for(let x of [-137.954,-130.314,-123.488,-116.644,-109.546,-102.976,-96.712]){
  for(let k of duo){
   const z=145+3.752*k
   clump(x,z,8.893+sin(x*k)*.991,.371+.16*sin(x),.912)
  }
 }
 for(let [x,z] of [[-91.969,123.056],[-92.001,128.82],[-92.118,136.837],[-91.847,139.736],[-87.131,151.387],[-87.137,174.889]])clump(x,z,7.042,.237,.712)
 for(let [x,z]of [[-87.286,117.238],[-87.366,124.352],[-87.371,128.626],[-87.204,136.983],[-87.213,141.731],[-87.256,164.117],[-87.762,168.122]]){
  clump(x,z,8.127+1.503*sin(z),.392+.115*cos(x*z),.837)
 }
 for(let z of [150.264,154.959,172.365,177.327])clump(-137.681,z,8.471+.975*sin(z),.364,.967)
 yMiddleStreet()
 seed=before
}
// 从食堂往宿舍走，转弯处能看到红顶双联宣传牌。南一段有靠树摆放的单车。
function yMiddleStreet(){
 const dark=0x384c4c,edge=0x838a83
 at(-139.192,114.079,-H,()=>{
  for(let m of [-1,0,1]){
   const x=2.468*m
   B(x,0,.016,.128,.132,2.953,dark,6)
   B(x,0,.004,.266,.28,.334,edge,stone)
  }
  for(let k of duo){
   const u=k*1.233
   B(u,0,.927,2.402,.181,1.481,dark,6)
   B(u,.078,.996,2.192,.119,1.277,k>0?0x295351:0xbad5d0,6)
   B(u,.151,2.092,1.981,.052,.108,k>0?0x94b8a1:0x87404b,6)
   for(let j=0;j<4;j++)B(u+.335,.152,1.271+.172*j,1.119-.076*j,.069,.054,k>0?0x8faaa3:0x45605b,6)
   B(u-.675,.153,1.233,.572,.072,.641,k>0?0x6a9985:0x987453,6)
   B(u,.024,2.384,2.427,.227,.497,0xa12c30,6)
   for(let j=-4;j<=4;j++)B(u+.224*j,.149,2.561,.132,.044,.114,0xd16857,6)
  }
  B(0,.017,2.875,5.295,.569,.144,0x354a48,cornice)
 })
 for(let [x,z,a,c,e] of [[-139.826,113.328,-1.31,0x378475,true],[-139.917,115.729,-1.29,0x2f3938,false],[-139.024,155.394,-.527,0x6a8984,false],[-138.889,156.482,-.268,0x425966,false],[-138.836,157.612,-.161,0x475263,true],[-138.404,170.676,.077,0x836b5f,false]])parkedCycle(x,z,a,c,e)
 // 志愿活动照片里校道旁的矮苏铁、白树干和花池缘石。
 for(let [x,z]of [[-137.033,131.684],[-42.887,134.469]])at(x,z,.37*sin(x),()=>{
  B(0,0,.078,.433,.401,1.024,0x664937)
  B(0,0,.302,.462,.454,.256,0x6a5439)
  B(0,0,.872,.549,.534,.212,0x654d38)
  for(let k=0;k<12;k++)at(0,0,k*TAU/12+.18,()=>{
   const c=[0x375738,0x496b3e,0x486038,0x304e35][k%4],y=1.202+.169*(k%3)
   overheadBar(.049,0,1.021,.574,0,y,.113,c)
   overheadBar(.488,0,y-.043,1.135,0,y-.109,.151,c)
   overheadBar(1.097,0,y-.084,1.435,0,y-.433,.115,c)
   for(let s of duo)B(.83,s*.106,y-.158,.412,.12,.094,c,2)
  })
 })
 for(let [x,z,w,h] of [[-137.082,136.734,4.653,10.721],[-137.851,174.661,3.618,6.347]]){
  rect(x,z,w,h,'#947f5f',0,.497)
  for(let k of duo){
   B(x+k*w*.5,z,.018,.19,h,.181,0xcac5b8,stone)
   B(x,z+k*h*.5,.024,w,.199,.174,0xc5c5b9,stone)
  }
 }
 // 红褐矮篱在食堂东沿，北面和南面都留出门前空地。
 for(let [x,z,l]of [[-146.625,135.43,7.84],[-146.747,152.56,8.102]]){
  B(x,z,.009,.906,l+.28,.352,0x9b9689,stone)
  B(x,z,.252,.811,l,.579,0x643a3b,2)
  for(let q=-2;q<=2;q++)B(x,z+1.412*q,.767,.722,1.588,.208+.025*q,0x8c4a3f,2)
 }
 // 2021 年两楼门前广场。分类桶的数量和公告牌的摆法仅取照片中的一小段。
 at(-42.552,131.469,H,()=>{
  for(let k=0;k<5;k++){
   const x=(k-2)*.713,c=[0x356349,0x36624d,0x2e5978,0x345886,0x2f608d][k]
   B(x,0,.117,.629,.639,.854,c,6)
   B(x,.023,.946,.657,.696,.133,0x283737,6)
   B(x,.025,1.057,.477,.564,.067,0x494f50,6)
   B(x,.335,.516,.171,.046,.199,0xc7d3cc,6)
   B(x,.034,.006,.476,.545,.191,0x303935,6)
  }
  B(-2.06,.003,.075,.079,.072,1.368,edge,6)
  B(-2.06,0,.026,.555,.383,.123,dark,6)
  B(-2.06,.044,1.226,.878,.091,1.192,0xdaddd5,6)
  for(let [j,y]of [1.525,1.833,2.164].entries())B(-2.06,.099,y,.711,.047,.117,[0x5f8b48,0x608f9e,0xba6750][j],6)
 })
 for(let [x,z] of [[-138.661,119.536],[-138.715,149.577],[-87.574,147.412],[-42.897,136.591],[-35.858,168.839],[10.351,162.121],[-35.502,118.557]]){
  at(x,z,0,()=>{
   B(0,0,0,.312,.331,.435,0x4f5352,6)
   B(0,0,.163,.116,.116,4.669,0x495758,6)
   B(0,0,4.681,.512,.523,.086,0x424c4b,cornice)
   B(0,0,4.733,.396,.405,.458,0xffefc9,bulb,.792)
   B(0,0,5.146,.592,.582,.124,dark,cornice)
   lamps.push([x,4.931,z])
  })
 }
 // 黑黄减速带沿着校方影片中的两条树荫路，浅石边与路面同层。
 for(let [x,z,n] of [[-142.968,111.828,9],[-38.872,142.665,5]]){
  for(let i=0;i<n;i++)rect(x+(i-(n-1)*.5)*.522,z,.524,.32,i%2?'#d3ac60':'#494f4e')
 }
 for(let k of duo)rect(-38.875+2.027*k,126,.171,12.676,'#d6d3c8')
}


// 南区中间的院坪在两栋宿舍之间。看向南方时，脚下两侧的端楼有五道竖缝，
// 再往前一排却是深灰的墙角。q 的正向指向门厅，南北向一律按原图。
function ySouthResidence(i){
 const courtEnd=i===6||i===10
 const westCourt=i===4||i===5,trackEnd=i===7,side=i===5||i===8||i===10?-1:1
 const half=trackEnd?23.07:24.107,sep=trackEnd?6.519:6.78,depth=7.29,front=depth*.5
 const foot=.451,F=3.016,cap=foot+4*F,eave=cap+1.91,top=eave+1.637
 const white=0xf5f5ed,pale=0xe5e5de,slate=0x646568,bar=0x37383b
 const main=courtEnd?(i===6?0x42474b:0x45464c):trackEnd?0x55545b:i===8?0x504e50:0x57575b,plinth=0x8d918e,g=0x35484f
 function box(x,z,y,w,d,h,c,k=0,v=0){B(x*side,z,y,w,d,h,c,k,v)}
 function level(r,f,j){return .128+((r*13+f*3+i*7+j*5+23)%29)*.022}
 // 阳光一面有双格阳台，向外一层的栏杆之内夹着上下两台外机。
 function galleries(s){
  const lower=s>0,recess=front-1.308,span=2*half
  const n=lower?7:6,start=-half+2.612,end=half-(lower?2.629:7.377),w=end-start,dx=w/n
  const center=(start+end)*.5,edge=half-2.407
  cover(0,0,span+.31,depth+.228)
  box(0,0,.028,span+.069,depth+.061,foot-.024,plinth,stone)
  box(0,(recess-front)*.5,foot,span,recess+front,cap-foot,white)
  box(-1.231,0,cap,span-2.462,depth,eave-cap,white)
  box(center,recess+.057,foot,w,.126,cap-foot,0x566264)
  for(let f=0;f<4;f++){
   let y=foot+f*F
   box(center,front-.637,y,w+.041,1.417,.244,white,6)
   box(center,front-.081,y+.253,w+.029,.104,.794,bar,25)
   for(let h of [.465,.778,1.04])box(center,front-.065,y+h,w,.139,.07,bar)
   for(let j=0;j<n;j++){
    let x=start+(j+.5)*dx
    for(let t of duo){
     const u=x+t*dx*.247
     box(u,recess+.195,y+.271,dx*.347,.183,F-.527,g,sash,level(j*2+t,f,s))
     // 小件与同组窗格分开取色，保留全图的随机序列。
     if((j*3+t*7+i+f*5+s)%9===1){
      box(u,front-.578,y+2.42,1.741,.079,.083,pale)
      box(u-.258,front-.572,y+1.556,.779,.087,.867,[0x78909d,0xc6b083,0xc7c0b6][(j+f+i)%3])
     }
    }
    box(x,front-.653,y+.219,.941,1.218,F-.224,pale)
    for(let k=0;k<2;k++)box(x,front-.116,y+.418+k*1.29,.827,.371,.794,0xd2d2c7,condenser)
    box(x,front-.168,y+1.452,.953,.49,.115,white,6)
   }
  }
  for(let j=0;j<=n;j++)box(start+j*dx,front-.596,foot,.477,1.576,cap-foot+.53,white)
  box(center,front-.143,cap,w+.503,.731,.679,white)
  for(let j=0;j<n;j++){
   let x=start+(j+.5)*dx
   box(x,front+.245,cap+.148,.723,.115,.358,0x5d6768,screenWall)
   for(let t of duo)box(x+t*dx*.246,front+.019,cap+.757,dx*.366,.154,.993,g,sash,level(j,1,s))
   box(x,front+.171,cap+.801,.812,.302,.732,pale,condenser)
  }
  // 远端的楼梯窗在阳台之外。上层小气孔在白山墙上，门和平台留在坡檐下。
  const endX=-half+1.344
  box(endX,front-.624,foot,2.594,1.389,eave-foot,main,stone)
  box(endX,front+.086,foot+.24,1.958,.147,eave-foot-.273,0x374345,curtain,.243)
  for(let f=0;f<4;f++){
   box(endX,front+.171,foot+F*f+1.313,2.114,.14,.263,slate,6)
   box(endX,front+.182,foot+F*f+1.624,1.961,.136,.854,0x617789,sash,.338)
  }
  box(-half+.233,front-.582,foot,.417,1.661,eave-foot,white)
  box((end+half)*.5,front-.624,foot,half-end,1.281,cap-foot,white)
  if(!lower){
   for(let f=0;f<4;f++){
    box(half-4.872,front+.035,foot+f*F+.592,1.891,.16,1.731,g,sash,level(f,3,s))
    box(half-4.872,front+.093,foot+f*F+.489,2.051,.242,.116,pale,6)
   }
  }
  if(lower){
   box(edge+.977,front+.057,foot,1.492,.125,cap-foot-.367,main)
   for(let f=0;f<4;f++)box(edge+.977,front+.149,foot+F*f+.723,1.157,.109,1.682,g,sash,level(f,1,s))
  }
 }

 // 北排西楼与中楼面对场地的两端有一列短窗和五道竖缝。后排中间两楼的
 // 深色端墙在相邻的一侧，留在两栋间的白色花墙后面。
 function windows(s){
  let close=s===1,n=close?11:12,lead=close?6.134:6.983
  let start=-half+2.382,end=half-lead,w=end-start,dx=w/n,frontSteps=trackEnd&&!close
  const z=-front
  for(let f=0;f<4;f++){
   let y=foot+f*F
   box((end+start)*.5,z-.238,y-.082,w+.211,.537,.392,white,6)
   for(let j=0;j<n;j++){
    const u=start+(j+.5)*dx
    if(frontSteps&&!f&&j===n-1)continue
    box(u,z-.07,y+.338,dx-.314,.173,F-.53,0x35434a,sash,level(j,f,s))
    box(u,z-.348,y+.405,dx-.276,.077,.757,0x38393d,25)
    if(courtEnd){
     const raised=j===n-1&&f===3
     box(u-.087,z-.194,y+.387,.081,.115,2.247,bar,6)
     box(u,z-.218,y+2.234,dx-.411,.113,.087,bar,6)
     if((j*17+f*3+i*5+s)%7<2){
      const p=j%2?-.192:.192
      box(u+p*dx,z-.174,y+1.088,dx*.283,.074,1.106,raised?0x90887a:0x697680,6)
      box(u+p*dx-.127,z-.211,y+1.073,.089,.063,1.121,0x7f898d)
     }
    }
   }
   const margin=frontSteps&&!f?dx:0
   for(let u of [.717,1.087])box((end+start-margin)*.5,z-.419,y+u,w-margin,.102,.062,bar,6)
  }
  for(let j=0;j<=n;j++)box(start+j*dx,z-.287,.442,.407,.691,cap-foot+.573,white)
  box(-1.191,z-.13,cap-.136,2*half-2.383,.703,.52,white,6)
  box(-1.216,z-.217,cap+.495,2*half-3.102,.211,1.223,g,curtain,.26)
  for(let j=0;j<14;j++){
   const x=(j-6.5)*(2*half-3.354)/14-1.212
   box(x,z-.39,cap+.354,.146,.238,1.489,0xa6aaa5)
  }
  // 从 30 秒跑道北侧斜看，第一对落地窗内有扇窄门，低台阶与东西连廊分开。
  if(frontSteps){
   const x=end-dx*.5,door=x+.391
   box(x,z-.191,.526,dx-.307,.213,2.821,0x3a4647,pane,.314)
   box(x,z-.337,2.754,dx-.259,.164,.097,pale,6)
   box(door,z-.346,.754,1.273,.139,2.017,0x485656,pane,.346)
   box(door+.352,z-.447,1.456,.098,.089,.519,pale)
   for(let k of duo){
    box(door+k*.633,z-.408,.799,.093,.118,2.038,pale)
    box(door+k*.949,z-1.408,.036,.187,1.844,.859,0xa8aba5,stone)
    box(door+k*.948,z-1.408,.889,.222,1.874,.131,white,6)
   }
   box(door,z-.609,.019,1.793,.608,.757,0xbbbbb4,stone)
   for(let j=0;j<5;j++){
    const step=.663-j*.128
    box(door,z-1.049-j*.29,.018,1.758,.314,step,0xa4a5a1,stone)
    box(door,z-1.176-j*.29,.009+step,1.748,.079,.036,pale,6)
   }
  }
  // 近操场一侧的窄白框包在灰墙外。灰墙上方有方形凸出的通风口。
  box(-half+1.107,z-.247,.289,2.186,.533,eave-.288,main,stone)
  box(-half+2.079,z-.431,.461,.23,.496,cap-.394,white)
  box(-half+1.196,z-.569,trackEnd?.85:cap-1.943,.936,.132,.919,bar,screenWall)
  if(i===8&&!close)box(-half+1.194,z-.64,cap-1.941,.867,.344,.862,0x98968c,condenser)
  if(i===9&&!close){
   box(-half+1.179,z-.661,cap-1.921,.812,.167,.733,0x414549,screenWall)
   box(-half+.878,z-.236,cap-.965,.127,.614,1.077,slate)
  }
  if(trackEnd&&!close){
   box(-half+1.164,z-.668,.854,.896,.293,.93,0xf6f3ea,condenser)
   box(-half+1.19,z-.731,.774,1.113,.419,.115,pale,6)
  }
  box(-half+1.201,z-.641,trackEnd?.788:cap-2.075,1.046,.39,.13,plinth)
  box(-half+.187,z-.499,.455,.242,.391,eave-.431,white)
  for(let t of [-1,1]){
   const px=t>0?half-2.369:-half+2.126
   box(px,z-.551,.138,.103,.112,cap-.029,0xbcbdb5)
   for(let y of [.513,6.247,11.904])box(px,z-.575,y,.189,.143,.084,0x777b77)
  }
  if(close){
   // 南翼在院内折回来，另接一块横坡。楼梯间上窄下宽。
   const x=half-4.499,p=i===9?.952:1.318
   box(x,z-p*.5,.319,3.68,p+.081,eave-.219,main,stone)
   box(x-1.778,z-p*.524,.421,.165,p+.182,eave-.424,white)
   box(x+1.761,z-p*.54,.398,.178,p+.121,eave-.385,white)
   box(half-1.294,z-.187,.419,2.673,.504,cap-.419,white)
   box(half-1.201,z-.49,.638,1.147,.116,cap-.901,0x37434a,curtain,.39)
   for(let j=1;j<=3;j++)box(half-1.169,z-.573,j*F+.256,1.421,.223,.249,slate,6)
  }else{
   // 五个气孔向同院另一幢的气孔相对，檐口下方有一小块平顶。
   box(half-3.496,z-.212,.331,6.984,.504,cap-.329,white)
   for(let j=0;j<5;j++)box(half-5.844+j*.648,z-.531,cap-2.739,.243,.161,2.406,main,screenWall)
   for(let j=0;j<4;j++){
    let y=foot+F*j+.779
    box(half-1.521,z-.512,y,1.735,.157,1.991,g,sash,level(j,1,1))
    box(half-1.523,z-.563,y-.129,1.916,.313,.136,pale,6)
   }
   const count=courtEnd?0:trackEnd?2:3
   for(let j=0;j<count;j++)box(half-4.566,z-.539,foot+j*F+1.223,1.419,.168,.56,g,sash,.246)
  }
  // 迎面两座端楼的窗数和山墙不同。背面的铝合金门洞嵌在最外一格窗里。
  if(!courtEnd){
  box(-half+1.289,z-.631,.124,1.337,.19,2.297,0x404448,pane,.383)
  box(-half+1.272,z-.887,2.396,1.952,.859,.194,plinth,6)
  box(-half+1.265,z-.853,.023,1.69,.721,.112,pale,stone)
  }
 }

 function endWalls(s){
  const lower=s>0
  // 30 秒从跑道向东看，西山墙大部空白，一列窗贴着转角。东端公寓的窗列相反。
  box(-half-.032,0,.203,.155,depth+.053,eave-.216,white)
  const z0=-front+1.221
  for(let j=0;j<4;j++){
   const h=foot+j*F
   box(-half-.171,z0,h+.825,.17,1.388,1.459,g,sash,level(4,j,s))
   box(-half-.221,z0,h+.716,.272,1.466,.118,pale,6)
  }
  if(!lower&&(westCourt||trackEnd)){
   box(-half-.181,-1.967,.193,.271,1.915,2.63,pale)
   box(-half-.365,-1.984,.212,.176,1.271,2.313,0x424749,screenWall)
   box(-half-.571,-1.978,2.538,1.028,2.024,.174,white,6)
   box(-half-.644,-1.98,.018,1.268,1.864,.167,plinth,stone)
   box(-half-.472,-2.491,.819,.132,.081,.681,pale)
   for(let j of duo)box(-half-.431,-1.976+j*.681,.124,.236,.167,2.413,0xd2d1cb)
   if(trackEnd){
    box(-half-.497,-1.986,2.197,.097,1.285,.097,pale)
    box(-half-.537,-1.194,.211,.094,.271,1.793,0x666864,6)
   }
  }
  if((i===8&&lower)||(i===9&&!lower)){
   box(-half-.237,front-1.254,.217,.36,2.446,eave-.227,main,stone)
   // 面向白花墙的两组后翼各有一列窄格，转角窄窗距北面白框略有偏移。
   for(let j=0;j<4;j++){
    const y=foot+j*F+.471
    box(-half-.414,front-1.212,y,.136,.794,1.521,0x39444a,sash,.205+.093*j)
    box(-half-.429,front-1.238,y-.122,.208,.968,.177,pale,6)
   }
  }
  // 白墙下面的短门和屋脊下的小孔分别向两头开。楼梯侧面按俯拍的窗列排。
  for(let q of [-half-.142,half-2.187])for(let k=-1;k<=1;k++){
   box(q,k*.484,eave+.231,.178,.253,.311,bar)
  }
  box(half+.077,.014,.366,.177,depth+.072,cap-.366,white)
  box(half-2.148,.154,cap+.238,.712,1.387,1.369,pale)
  box(half-1.751,.179,cap+.272,.136,1.033,1.341,0x898e8b,6)
  box(half-1.735,.589,cap+.947,.084,.091,.099,bar)
  if(lower){
   // 南翼的正面是通高窄梯窗。深色的背角留了一列向路面挑出的铁栏杆。
   let slot=westCourt?-1.921:i===8?-1.681:-2.076
   box(half+.172,slot,.481,.126,1.374,cap-.513,0x343d42,curtain,.414)
   box(half+.219,slot-.767,.413,.177,.178,cap-.407,pale)
   for(let j=1;j<4;j++){
    let y=foot+j*F
    box(half+.235,slot,y-.112,.182,1.476,.303,white)
    box(half+.212,1.926,y+.894,.191,1.136,j===3?.734:.37,g,sash,.295)
   }
   box(half+.237,2.861,.384,.204,.171,cap-.386,slate,6)
   box(half+.204,1.428,.275,.22,.471,.328,0x6c7577,screenWall)
   box(half+.104,-3.098,.152,.241,1.274,2.454,0x384448,pane,.344)
   box(half+.286,-2.583,.959,.091,.089,.551,0xc4c2b2)
   box(half+.408,-3.092,.014,.905,1.324,.156,0xaba9a1,stone)
   if(trackEnd||i===9)for(let j=1;j<4;j++){
    box(half+.253,slot,foot+j*F+1.874,.106,1.416,.073,plinth)
    box(half+.233,slot+.202,foot+j*F+.152,.101,.063,F-.27,slate)
   }
   box(half+.552,-3.087,2.589,1.174,1.832,.21,slate,6)
   if(i===5||i===7||i===8)box(half+.264,slot+.816,.447,.238,.269,cap-.443,main,stone)
  }else{
   // 入院一角每层都露出一小段铁栏。顶层不是同样的黑栏，只有矮墙与细扶手。
   let inner=1.987
   box(half+.212,inner,.478,.15,2.179,cap-.521,0x3d4146,stone)
   for(let j=0;j<4;j++){
    let y=foot+F*j
    box(half+.328,inner,y+.219,.184,1.871,2.305,g,sash,level(2,j,s))
    box(half+.206,-1.891,y+1.381,.224,1.253,j===3?.884:.413,g,sash,.261)
    if(!j)continue
    box(half+.646,inner,y-.16,1.046,2.418,.181,white,6)
    for(let k of duo)box(half+1.104,inner+k*1.105,y,.102,.086,1.136,bar)
    for(let t of [.249,.509,.832,1.058]){
     box(half+1.112,inner,y+t,.093,2.324,.078,bar,6)
     for(let k of duo)box(half+.697,inner+k*1.107,y+t,.858,.081,.079,bar,6)
    }
   }
   if(i===4||i===9)box(half+.236,-.771,.322,.205,.159,cap-.296,0xc2c2b5,6)
  }
 }

 function ridge(s){
  // 上层靠近院口处是露台，白色压边绕着平台收口。
  const lower=s>0,x0=-half,x1=half-2.46,span=x1-x0,cx=(x0+x1)*.5
  box(half-1.079,0,cap-.107,2.754,7.814,.253,white,6)
  box(half-1.134,0,cap+.147,2.393,7.535,.093,0xbeb6a8,roof)
  for(let k of duo){
   let z=3.656*k
   box(half-1.093,z,cap+.252,2.643,.23,.36,pale,6)
   box(half-.994,z,cap+.579,2.477,.143,.084,bar,6)
   box(half+.133,z,cap+.414,.081,.098,.608,bar)
   box(half-.987,z,cap+.414,.086,.091,.606,bar)
   box(half-.989,z,cap+.964,2.516,.125,.098,bar)
  }
  box(half+.167,0,cap+.212,.183,7.497,.224,white,6)
  for(let k=-2;k<=2;k++)box(half+.147,k*1.225,cap+.419,.081,.074,.594,bar)
  for(let h of [.668,.961])box(half+.123,0,cap+h,.089,7.387,.087,bar)
  const rise=1.637,layer=rise/7,run=4.263
  for(let t of duo)box(cx,t*4.092,eave-.249,span+.739,.328,.255,0x54545a,6)
  for(let n=0;n<7;n++){
   const hw=run*(1-n/7),y=eave+layer*n
   box(cx,0,y,span,hw*2-.512,layer+.016,white)
   for(let t of duo)box(cx,t*(hw-run/14),y-.018,span+.689,run/7+.12,layer+.041,tint(0x3a3b45,1+.019*n),pantile)
  }
  box(cx,0,top,span+.758,.446,.16,slate,roof)
  // 南翼折回院子的一截短坡。向街的一面还可看到三至五个小风帽。
  if(lower){
   let x=half-4.51
   for(let n=0;n<5;n++){
    const w=(1-n/5)*4.573
    box(x,-3.074,eave-.085+n*.239,w,4.207,.257,tint(0x3b3c43,1+.012*n),pantile,1)
   }
   box(x,-3.161,eave+1.081,.381,4.157,.168,slate,roof)
  }
  const vents=courtEnd?(i===6?[-15.203,-4.538,6.316,15.115]:[-17.106,-6.463,5.007,14.494]):trackEnd?[-17.341,-7.328,2.216,11.601]:i===4?[-16.142,-6.195,6.298,13.718]:i===5?[-13.886,-4.078,9.055]:i===8?[-17.153,-5.432,9.121]:[-14.471,-.336,13.376]
  for(let u of vents){
   const z=s<0?-1.343:-.892
   box(u,z,top-.443,.552,.626,.698,0x8b8880,stone)
   box(u,z,top+.241,.779,.806,.107,0x5d6163,roof)
  }
 }

 // 一对面向同一院坪的白框，走到台阶两侧能看见矮门。把两扇内门向两边收，
 // 在中轴上保留宽度超过三格的通行口，桥下可从另一个院口走出。
 function arcade(){
  const gap=2*sep-depth,wide=gap+1.251,c=half-(westCourt?3.943:trackEnd?3.679:i===8?3.857:4.268)
  const floorY=westCourt?.552:trackEnd?.336:.441,beam=floorY+(trackEnd?3.807:3.683)
  at(c*side,0,H*side,()=>{
   cover(0,0,wide,4.426,0,.31)
   B(0,0,.006,gap+.166,3.454,floorY-.003,0xa39f95,stone)
   const n=westCourt?4:3,h=floorY/n
   for(let dir of duo)for(let t=1;t<n;t++){
    let z=dir*(1.676+(n-t-.5)*.413)
    B(0,z,.006,gap-.641,.428,t*h,0xb6b0a6,stone)
    B(0,z+dir*.136,t*h-.024,gap-.689,.114,.045,pale,6)
   }
   // 淡灰过梁伸到窄门外。两扇白门留了深色小窗和对开拉手。
   for(let u of duo){
    let x=u*(gap*.5-.574)
    B(x,-.114,floorY,1.263,3.174,beam-floorY+.006,white)
    B(x,1.523,floorY+.016,1.228,.136,3.108,0x2c383c,pane,.322)
    B(x-u*.22,1.654,floorY+.054,.859,.155,2.428,pale,6)
    B(x-u*.212,1.754,floorY+1.067,.463,.084,1.054,0x36474c,pane,.588)
    B(x-u*.481,1.831,floorY+.796,.068,.089,.451,0x736959)
    B(x+.471*u,1.615,floorY,.121,.229,2.873,bar)
    B(x-u*.62,1.542,floorY-.014,.106,.26,2.916,plinth)
    B(x,-1.786,floorY+.149,1.109,.213,2.732,0x41505a,sash,.265)
    B(x,-1.864,3.112,1.146,.368,.186,plinth,6)
    B(u*(gap*.5-.161),.026,.018,.569,4.271,beam+.082,white,stone)
    B(u*(gap*.5-.183),2.087,.074,.583,.379,.464,plinth,stone)
    // 小树池退到通道外。乡土树冠为体素估绘，不在窄路上再加碰撞柱。
    if(westCourt){
     const pot=u*(gap*.5-.51)
     B(pot,2.679,.022,.866,1.372,.576,0x737374,stone)
     B(pot,2.669,.591,.772,1.28,.127,0x554934)
     B(pot,2.774,.677,.942,.927,.693,0x3e5b33,2)
     B(pot,2.761,.929,1.135,1.164,.469,0x4b703b,2)
     B(pot,2.76,1.34,.757,.799,.247,0x608244,2)
    }
   }
   B(0,1.45,beam-.344,gap,.817,.353,white,6)
   B(0,1.328,beam-.405,gap,.213,.106,0x434a49,6)
   B(0,1.37,beam-.397,1.326,.26,.101,0xffefd6,bulb,.421)
   B(0,0,beam,wide,4.715,.36,white,6)
   B(0,-.549,beam+.358,wide-.074,3.017,2.901,pale,stone)
   B(0,1.473,beam+.292,wide,1.915,3.035,white)
   const winW=gap-(trackEnd?.742:i===8?1.411:1.021),T=beam+.894,front=2.453
   for(let k of [-1,1]){
    let z=k<0?-2.103:front
    B(0,z,T,winW,.162,2.226,0x2a373f,pane,k<0?.177:.379)
    const divisions=i===7?4:i===9?5:6
    for(let j=0;j<=divisions;j++)B((j/divisions-.5)*winW,z+k*.117,T,.084,.102,2.294,bar)
    for(let h of [.201,.419,.647,.862,1.779])B(0,z+k*.146,T+h,winW,.079,.067,bar)
    for(let t=-2;t<=2;t++)if(trackEnd||((t+i+3)%3===1)){
     B(t*winW/5,z+k*.091,T+.721,winW*.112,.035,1.433,0xd2cfc1)
     B(t*winW/5-.109,z+k*.116,T+.739,.067,.035,1.368,0xbab4ae)
    }
   }
   // 南排转角的低廊从两个方向都能看到。按侧面影子控制窗框的退进量。
   if(!westCourt){
    const line=i===9?2.768:2.704,lip=trackEnd?.247:.184
    B(0,line,T-.173,wide-.351,.439,lip,pale,6)
    B(0,line,T+2.122,wide-.371,.438,lip,white,6)
    const piers=trackEnd?[-1,1]:i===8?[-1,0,1]:[-1,-.32,1]
    for(let u of piers)B(u*(winW+.127)*.5,line,T-.075,.197,.358,2.267,u===0?slate:white)
    for(let t of duo){
     B(t*(gap*.5-.333),2.376,.46,.246,.281,beam-.482,pale,stone)
     B(t*(gap*.5-.329),2.369,.019,.387,.433,.471,plinth,stone)
    }
   }
   B(0,0,beam+3.317,wide+.287,5.141,.304,white,6)
   B(0,0,beam+3.629,wide-.117,4.832,.138,0xaca796,roofFelt)
   for(let t of duo){
    B(0,t*2.447,beam+3.626,wide+.057,.221,.251,pale,6)
    B(t*(wide/2-.141),.032,beam+3.636,.284,4.814,.272,white,6)
   }
  })
 }

 // 球场西面两组楼的入口朝向相反。2024 年航拍 207.58、209.49 秒，
 // 北排东楼的两座露台夹着底层门厅，南排东楼靠球场的两头都只有一列窗。
 function courtEnds(s){
  const south=s>0,near=i===6,edge=half+.214
  const setback=half-2.461
  // 远离门厅一侧。白墙包过深灰色楼角，在檐下露出一横排大小不一的气口。
  box(-half-.044,0,.097,.147,depth+.103,eave-.081,white)
  const q=-half-.129
  for(let k=0;k<5;k++){
   const y=(k===4?cap+.453:foot+F*k+.712),h=k===4?1.057:1.663
   const z=-front+(south?1.363:1.217)
   box(q,z,y,.196,1.248,h,0x2a3841,curtain,level(4,k,s))
   box(q-.106,z,y-.106,.273,1.334,.133,pale,6)
   box(q-.094,z+.129,y+.034,.101,.091,h-.043,bar,6)
   box(q-.095,z,y+h*.735,.099,1.253,.097,bar,6)
  }
  const vents=near?[.621,-.29,-.669]:[.534,.13,-.761]
  for(let v of vents)box(-half-.039,v,eave+.336,.141,.242,.277,bar)
  // 从北侧望去，有一截深色山墙从两扇窄窗边折回长墙。南排面向篮球场的一端
  // 只有深色小百叶，没有向球场外挑的门斗。
  const turn=south?.367:.216
  box(-half-.054,-front-turn*.5,.21,.196,turn+.12,eave-.283,main,stone)
  box(-half+.314,-front-.502,.241,.103,.148,eave-.28,0xaeaca3,6)
  box(q-.075,front-1.039,2.264,.105,.688,.317,0x666c68,screenWall)
  if(!near){
   box(-half+1.258,-front-.679,cap-1.941,.891,.171,.83,0x353b40,screenWall)
   for(let n=0;n<3;n++)box(-half+1.256,-front-.773,cap-1.782+n*.195,.713,.074,.058,slate)
  }
  // 露台退后两格，矮檐下面是出屋面的门。北排南翼的楼梯间在白色端墙的北边。
  const center=south?-.644:0,depth0=depth+(south?1.287:0)
  box(half-.192,center,foot-.077,.62,depth0,cap-foot+.133,white)
  box(setback+.084,center,cap+.17,.292,depth0,eave-cap-.15,white)
  box(setback+.185,center+.708,cap+.184,.182,.801,1.554,0x7d8a8e,6)
  box(setback+.289,center+.989,cap+.929,.064,.062,.163,0xada38c)
  box(setback+.13,center-.303,cap+.195,.246,.534,1.531,0x263943,curtain,.192)
  for(let t of (south?[.528,-.349,-.729]:[.337,-.086]))box(setback+.033,t,eave+.406,.133,.232,.241,bar)
  const vent=-2.586
  for(let k=0;k<4;k++){
   const y=foot+F*k+(k===3?.759:1.254)
   if(k===3){
    // 四楼方窗中是斜放的菱形格栅，其余三层均为窄长条。
    box(edge-.048,vent,y,.211,.973,.963,0x303a40,curtain,.114)
    box(edge+.047,vent,y+.117,.086,.824,.743,0x667280)
    for(let u of duo)for(let v of duo){
     const x=side*(edge+.099)
     overheadBar(x,vent+u*.402,y+.454,x,vent,y+.454+v*.398,.065,bar)
    }
   }else{
    box(edge-.074,vent,y,.212,1.26,.351,0x2c393e,screenWall)
    box(edge+.079,vent,y-.049,.253,1.317,.074,pale,6)
   }
  }
  // 照片中的蓝底短牌和烟灰色通风格。宿舍号辨识不足，仅画明暗分隔。
  box(edge+.034,vent+.041,2.275,.118,.982,.291,0x424e61,6)
  for(let j=0;j<4;j++)box(edge+.106,vent+.292-j*.176,2.35,.051,.085,.127,0xc0c7bf)
  box(edge+.062,vent+1.439,2.118,.122,.414,.217,slate,screenWall)
  if(south){
   box(half-.441,-front-.584,foot-.085,1.201,1.592,cap-foot+.084,white)
   box(half-.452,-front-.712,cap-.083,1.681,1.571,.278,white,cornice)
   const z=-front-.78
   box(half+.104,z,foot-.19,.216,.931,cap-foot+.105,0x2d373c,curtain,.296)
   box(half+.157,z-.525,foot-.12,.291,.151,cap-foot+.077,white)
   box(edge+.031,z+.74,.361,.127,.132,cap-.622,0xb6b6ae)
   for(let j=0;j<4;j++){
    const y=foot+j*F
    box(edge-.036,z,y+.619,.199,.932,1.388,main,stone)
    box(edge+.017,z,y+1.987,.108,.924,.083,0x343b3e,6)
    box(edge+.018,z+.102,y+2.051,.09,.071,.962,bar,6)
    box(edge+.077,z+.741,y+.486,.177,.183,.073,slate)
   }
   box(half+.114,-front-.937,2.53,.633,1.251,.173,pale,cornice)
   box(half+.047,-front-.657,.296,.278,1.051,2.123,0x34454b,pane,.178)
   box(half+.308,-front-.677,.064,.822,1.321,.251,plinth,stone)
   box(half+.728,-front-.679,.021,.391,1.346,.117,0xa09f96,stone)
  }
  // 东吴物业近照能数出三层小阳台。侧面栏杆沿院内折回，玻璃旁边留深灰贴砖。
  const z=2.401
  box(edge-.078,z,.322,.127,2.347,cap-.438,main,heritageBrick)
  box(edge-.171,front-.097,.31,.27,.214,cap-.35,white)
  for(let n=0;n<4;n++){
   const y=foot+n*F
   box(edge+.007,z+.581,y+.235,.137,.821,2.265,0x30444e,curtain,level(1,n,s))
   box(edge+.048,z+.631,y+.267,.089,.066,2.219,bar,6)
   if(!n)continue
   box(edge+.407,z,y-.125,.997,2.478,.194,pale,cornice)
   for(let k=0;k<4;k++){
    const h=y+.221+k*.236
    box(edge+.833,z,h,.086,2.297,k===3?.087:.062,0x30343a,6)
    for(let v of duo)box(edge+.496,z+v*1.12,h,.721,.085,.071,bar,6)
   }
   for(let v of duo)box(edge+.834,z+v*1.12,y+.058,.09,.092,.932,bar,6)
  }
  box(edge+.122,.915,.239,.141,.138,cap-.257,0xb8bcb2,6)
 }
 // 北排东楼门厅参照东吴物业 2019、2026 年的球场合影。穿堂尺度按地图收窄，
 // 两边的固定门扇留白色门框，中间设可贯穿的门洞。西向的南楼门厅按航拍屋面位置估排。
 function courtLobby(){
  const east=i===6,gap=2*sep-depth,wide=gap+1.079
  const cx=east?15.823:16.028,rise=east?.771:.608,n=east?5:4
  const beam=rise+3.874,top=beam+3.373
  at(cx*side,0,H*side,()=>{
   cover(0,0,gap,5.079,0,.641)
   // 前后均设浅踏步。下部在梯面处收口，门下没有横跨通道的碰撞盒。
   const end=2.203,h=rise/n
   B(0,0,.008,gap+.111,2*end,rise-.008,0xa6a69e,stone)
   for(let v of duo){
    for(let k=1;k<n;k++){
     const z=v*(end+(n-.5-k)*.385)
     B(0,z,.006,4.142,.399,k*h-.006,0xb9b9af,stone)
     B(0,z+v*.166,k*h-.027,4.176,.086,.027,0xd1cfc6,6)
    }
    B(0,v*1.825,rise-.012,2.067,.477,.036,0x7f7567)
    for(let k of duo){
     const x=k*2.224
     if(v>0)B(x,0,rise,1.877,3.596,beam-rise,white)
     B(x,v*1.856,rise+.019,1.876,.173,2.997,0x2d3a3f,curtain,.321)
     for(let u of [-.691,.111,.789])B(x+u,v*1.973,rise,.058,.068,3.038,bar)
     for(let y of [.731,2.449])B(x,v*1.972,rise+y,1.943,.094,.078,bar,6)
     B(k*1.347,v*1.889,rise,.164,.342,beam-rise,0xcccac2,6)
     B(k*1.236,v*1.733,rise+.052,.092,.769,2.794,0xddded8,6)
     B(k*1.197,v*1.701,rise+1.338,.073,.49,1.168,0x33454c,curtain,.245)
     B(k*1.15,v*1.441,rise+.728,.062,.072,.382,0x807b66,6)
     // 靠玻璃的两扇白门在外侧，内扇沿门洞打开。
     B(k*1.657,v*2.061,rise+.058,.532,.137,2.824,pale,6)
     B(k*1.653,v*2.164,rise+1.21,.352,.084,1.154,0x344851,curtain,.231)
     B(k*1.482,v*2.231,rise+.769,.057,.103,.352,0x837359,6)
     B(k*2.914,v*1.891,rise+.057,.307,.477,beam-rise-.048,pale)
    }
    B(0,1.72*v,beam-.385,2.592,.347,.52,white)
    B(0,1.72*v,beam-.432,2.56,.393,.095,bar,6)
    B(0,.944*v,beam-.146,1.046,.241,.079,0xffebbd,bulb,.684)
   }
   for(let u of duo){
    const x=u*1.239
    B(x,.033,rise+.407,.168,2.459,1.774,0x34454d,curtain,.528)
    for(let j of [-1,0,1])B(x-u*.09,j*.697,rise+.417,.087,.063,1.789,0x737a72,6)
    B(x,.041,rise+.33,.32,2.479,.094,plinth,stone)
    // 南楼梯间沿低廊折回，花池只放在对面的白墙旁。
    if(u<0)continue
    B(u*2.552,2.936,.013,.823,1.574,rise+.226,0x555458,heritageBrick)
    B(u*2.584,2.942,rise+.209,.921,1.622,.115,slate)
    B(u*2.58,2.889,rise+.312,.838,1.47,.119,0x574d3f)
    B(u*2.594,2.916,rise+.401,.221,.285,.425,0x69513a)
    B(u*2.597,2.924,rise+.587,1.275,1.251,.843,0x385335,2)
    B(u*2.61,2.937,rise+.867,1.064,1.069,.867,0x496442,2)
    B(u*2.628,2.947,rise+1.566,.629,.663,.288,0x5b7444,2)
   }
   B(0,.068,beam-.078,wide,5.041,.213,0xe1e1d7,6)
   B(0,.076,beam,.01+wide,4.931,top-beam,white)
   B(0,.077,top-.061,wide+.046,4.957,.181,0xaba295,roofFelt)
   for(let v of duo){
    B(0,v*2.426+.058,top+.053,wide+.009,.2,.244,pale,6)
    B(v*(wide*.5-.113),.051,top+.066,.232,4.857,.267,pale,6)
   }
   // 正面玻璃分隔五块，以双扇为主，白窗帘收到竖框边。北侧小窗低半格。
   const panel=east?5.445:5.733,offset=east?.44:-.118
   const z=2.939,T=beam+.703
   B(offset,z-.606,beam-.129,panel,1.236,top-beam+.139,white)
   B(offset,z-.597,top+.027,panel+.034,1.387,.203,pale,6)
   B(offset,z-.611,top+.222,panel+.086,1.407,.093,plinth,6)
   B(offset,z+.059,T-.061,panel-.781,.125,2.141,0x293437,6)
   const count=east?5:6,span=panel-1.057,step=span/count
   for(let j=0;j<count;j++){
    const x=offset+step*(j-(count-1)*.5)+.097
    B(x,z+.152,T,step-.093,.111,1.951,j===count-1||j===0&& !east?0x35444a:0x556167,curtain,.163+.061*j)
    B(x-.049,z+.208,T,.067,.093,1.971,bar)
    if(j<count-1)for(let t of duo)B(x+t*.23*step,z+.246,T+.866,step*.281,.061,1.008,(j%2?0xb1bdb9:0xa8b0ab),6)
    if(j)B(x-.497*step,z+.233,T-.017,.074,.109,2.029,bar,6)
   }
   for(let k=0;k<4;k++)B(offset+.05,z+.271,T+.111+k*.236,span+.172,.067,k===3?.095:.055,0x252e30)
   B(offset-panel*.413,z+.073,T+1.283,.414,.173,.564,0x40525c,pane,.14)
   if(east){
    B(-2.831,2.631,T-.163,1.014,.224,1.924,0x293b42,curtain,.276)
    for(let j of [-1,1])B(-2.878+j*.361,2.759,T-.156,.071,.063,1.935,bar)
    for(let j=0;j<3;j++)B(-2.867,2.748,T-.069+.287*j,1.021,.093,.071,bar)
   }
   B(0,-2.468,T-.171,5.846,.247,2.078,0x43555a,curtain,.313)
   for(let k=-3;k<=3;k++)B(k*.879,-2.581,T-.161,.078,.096,2.071,bar)
   B(0,-2.596,T+.495,5.872,.097,.097,bar,6)
  })
 }
 for(let s of duo)at(0,s*sep,0,()=>{
  galleries(s)
  windows(s)
  if(courtEnd)courtEnds(s)
  else endWalls(s)
  ridge(s)
 })
 if(courtEnd)courtLobby()
 else arcade()
}

// 西北两楼在分类桶两侧共用铺装院坪。保留东西两条穿堂与既有树位，
// 向南的小路从老树东边绕过，通到航拍里两扇菱形花窗前的横路。
function ySouthCourtDetails(){
 const pale=0xe9e4d6,stoneGrey=0x8f9189,metal=0x494e4f
 function edge(x,z,w,d,c=stoneGrey){
  B(x,z,.016,w,d,.195,c,stone)
 }
 function hedgeLine(x,z,w,d,shade=0x4e7437){
  const count=max(2,round(max(w,d)/1.284)),long=w>=d
  edge(x,z,w+.154,d+.132)
  for(let k=0;k<count;k++){
   let a=(k+.5)/count-.5
   B(x+(long?w*a:0),z+(long?0:d*a),.197,long?w/count+.013:w,long?d:d/count+.021,.621+.137*(k%3),shade,2)
  }
 }
 function lights(x,z){
  B(x,z,.015,.432,.432,.331,metal)
  B(x,z,.266,.128,.128,3.988,0x6b6e68,6)
  B(x,z,4.179,.409,.403,.116,metal,6)
  B(x,z,4.274,.474,.455,.373,0xffedbb,bulb,.587)
  B(x,z,4.644,.359,.364,.119,0xffe5b1,bulb,.593)
 }
 function bins(x,z,n){
  for(let j=0;j<n;j++){
   let u=x+(j-(n-1)/2)*.617
   B(u,z,.055,.523,.563,.937,j%5?0x326198:0x376d5f,6)
   B(u,z-.027,.983,.554,.648,.077,j%5?0x233d64:0x2e544c,6)
   B(u,z-.32,.427,.164,.088,.218,0xe0e4cb)
   B(u,z+.127,.012,.511,.394,.208,0x3c3d40)
  }
 }
 rect(-138.116,199.984,13.148,8.957,'#c7beab',0,.346)
 rect(-136.081,199.79,2.602,25.574,'#afa99f')
 for(let u of duo){
  rect(-136.081+u*1.315,199.79,.159,25.615,'#dfd5c1')
  for(let k of [-1,0,1])rect(-138.181,200+u*(2.433+k*1.376),12.61,.089,'#aaa595')
 }
 rect(-138.126,200,13.138,2.982,'#d1cbbd')
 for(let x of [-142.652,-135.185]){
  for(let t of duo){
   const cx=x+(x<-140?.322:1.417)
   rect(cx,200+t*7.992,2.871,6.208,'#7e9a58',0,.62)
   hedgeLine(cx,200+t*5.189,2.622,.652,t===1?0x476834:0x537036)
   hedgeLine(cx+(x<-140?1.012:-1.047),200+t*7.517,.663,3.994)
  }
 }
 bins(-140.381,203.909,5);bins(-133.408,203.899,3)
 lights(-139.553,204.187)
 lights(-134.433,192.08)
 // 两头都是短排停放，不把整片院坪塞满。
 for(let k=0;k<3;k++){
  parkedCycle(-141.124+k*.991,192.231,H-.134+.079*k,[0x33727c,0x707473,0xbca774][k],k===1)
  parkedCycle(-133.612,208.197+k*.892,.113+.099*k,[0x566776,0xc8b38c,0x32464c][k],k!==1)
 }
 // 路的另一端是白墙黑瓦的矮花窗。空心菱形由两层套边构成。
 at(-136.193,217.963,PI,()=>{
  B(0,0,.029,6.029,.418,.419,stoneGrey,stone)
  B(0,0,1.977,6.136,.423,.211,pale,6)
  for(let i=-1;i<=1;i++){
   let x=2.766*i
   B(x,0,.366,.368,.44,1.693,pale)
   B(x,0,2.165,.532,.593,.151,metal,6)
   B(x,0,2.314,.386,.443,.099,0x51534e,roof)
  }
  for(let s of duo){
   const x=1.389*s
   for(let k=0;k<4;k++){
    let a=k*H,b=a+H
    overheadBar(x+cos(a)*1.115,0,1.189+sin(a)*.849,x+cos(b)*1.115,0,1.189+sin(b)*.849,.488,pale)
    overheadBar(x+cos(a)*.887,.122,1.189+sin(a)*.649,x+cos(b)*.887,.122,1.189+sin(b)*.649,.106,metal)
   }
   B(x,0,.568,.078,.086,1.204,metal)
   B(x,0,1.189,1.688,.087,.076,metal)
   B(x,.038,1.039,.315,.139,.312,metal)
   B(x,0,2.152,2.476,.573,.151,metal,6)
  }
 })
 for(let k of duo)hedgeLine(-136.193+k*4.264,217.91,2.19,.846)
 // 球场近端白墙和围网之间留出窄径，南排西楼的矮挡墙在山墙外向南折回。
 rect(-195.477,201.719,3.371,19.592,'#c2beaf')
 rect(-195.431,200.05,8.907,3.078,'#d2cabc')
 for(let t of duo){
  hedgeLine(-193.352,t<0?194.458:206.832,1.095,t<0?4.232:5.444,0x477039)
  for(let j=-1;j<=1;j++)B(-193.377,(t<0?194.494:206.826)+j*1.468,.727,1.2,1.399,.514+.121*(j+1),0x608143,2)
  const a=t<0?194.504:206.133,span=t<0?5.452:6.771
  fence(-198.694,a,span,H)
 }
 // 田径场东南的浅石基在转角处接到原有的排球场围网。东西、南北两向都留一处开口。
 function fence(x,z,w,a){
  at(x,z,a,()=>{
   B(0,0,.011,w,.236,.269,stoneGrey,stone)
   B(0,0,.279,w,.127,1.989,0x3e6356,35)
   const n=Math.ceil(w/4.14)
   for(let i=0;i<=n;i++)B(w*(i/n-.5),.014,.171,.171,.188,2.241,0x39534d,6)
   B(0,0,2.257,w+.084,.163,.117,0x395249,6)
  })
 }
 fence(-204.118,209.519,10.844,0)
 fence(-219.302,209.532,9.811,0)
 for(let q of [-153.646,-172.956])hedgeLine(q,188.884,16.149,.713)
 rect(-261.141,223.009,3.666,9.108,'#9d9d93')
 rect(-260.538,222.988,1.974,8.785,'#7e8587')
 for(let t of duo){
  for(let k=0;k<6;k++){
   const h=.274+.137*k
   B(-260.836+t*1.091,219.137+k*1.264,.013,.236,1.293,h,0x9da099,stone)
   B(-260.836+t*1.091,219.141+k*1.263,h,.281,1.286,.091,pale,6)
  }
  B(-260.836+t*1.078,226.611,.024,.263,.946,1.083,0x949792,stone)
 }
 for(let u of [-250.118,-229.925])hedgeLine(u,240.089,14.799,.634)
 // 西端灰色矮墙内有一条窄坡，小格栅只在缓坡末端。另一侧的石板路不加横栏。
 for(let k=0;k<8;k++){
  const z=219.352+k*.882
  B(-260.851,z,.016,1.977,.867,.046+k*.061,k%2?0x828480:0x929491,stone)
  B(-260.845,z+.391,.063+k*.061,1.877,.083,.036,0x616961)
 }
 for(let t of duo){
  overheadBar(-260.837+t*1.121,219.075,.851,-260.837+t*1.121,226.463,1.681,.097,0x6d716e)
  for(let n=0;n<4;n++)B(-260.837+t*1.121,219.101+2.422*n,.278+n*.268,.091,.107,.639,0x686d6b)
 }
 // 南排两侧通向低连廊。中间窄路与正门的草坪错开，避免封住横穿走道。
 for(let [x,z,t] of [[-212.946,229.42,1],[-190.107,229.42,-1],[-75.893,229.42,1]]){
  rect(x+t*3.589,z,9.17,7.016,'#c6beac',0,.711)
  for(let v of duo){
   let u=x+t*1.688
   hedgeLine(u,z+v*6.76,1.168,4.525,v<0?0x577849:0x57733c)
   if(v===-1)lights(x+t*3.328,z+v*4.096)
  }
 }
 for(let k of duo){
  const x=k<0?-140.33:-126.167
  hedgeLine(x,221.322,1.234,3.377,k<0?0x688340:0x587545)
  hedgeLine(x,235.712,1.214,3.549,k<0?0x625f36:0x627e3e)
 }
 for(let k=0;k<3;k++){
  parkedCycle(-194.445+k*.827,234.521,H+.147*k,[0x37939a,0x47636d,0xb17355][k],k===1)
  parkedCycle(-208.612+k*1.143,234.041,H+.068*k,[0x637b86,0xaf7546,0x3b6174][k],!k)
  parkedCycle(-72.644+k*1.035,225.187,-H+.119*k,[0x326054,0x45646f,0x896557][k],k===2)
 }
}



// 阳澄湖校区交通大楼单体（替代 whiteWing(95,-214,72,21)，局部原点居中，+z 为南向主立面）
// 交通大楼两处南门之间是树带和细杆路灯。学院照片中主门砖坪一直铺到车道边。
function yTrafficFront(){
 reserve(96,-195,72.46,17.62)
 rect(95,-200.967,72.311,5.813,'#c8af9b',0,.336)
 for(let x of [80.118,121.431]){
  const w=x<100?41.374:20.331
  rect(x,-193.847,w,8.544,'#92ae59',0,.331)
  rect(x,-189.442,w,.272,'#b8af9a')
 }
 for(let [x,w] of [[105.837,10.028],[122.867,3.336]]){
  rect(x,-194.946,w+.552,12.034,'#c6bcaa')
  rect(x,-194.954,w,12.043,'#bd907b')
  for(let k=-3;k<=3;k++)rect(x,-194.762+k*1.632,w,.097,'#ad8574')
 }
 rect(105.558,-202.413,8.637,2.685,'#ac8777')
 for(let x of [63,68,73,79,86,91,96,116,125.967,129.643]){
  fill(oval(x,-197.22,.911,.923),'#807051')
  tree(x,-197.22,6.781+.819*cos(x),.422,{crown:.949})
 }
 hedge(70.2,-196.781,86.2,-196.781,1.039,.754)
 // 东侧树带在小门前断开，两段绿篱共保留七簇。
 hedge(112.691,-196.781,117.934,-196.781,1.039,.754)
 hedge(125.193,-196.781,131.054,-196.781,1.039,.754)
 for(let x of [82.889,111.782]){
  const z=-190.021
  B(x,z,.01,.366,.369,.543,0x565b56,stone)
  B(x,z,.494,.131,.136,5.683,0x3d4345)
  B(x,z+.327,6.091,.154,.829,.154,0x464c4b)
  B(x,z+.986,6.103,.401,.799,.162,0x585e5b,6)
  B(x,z+.962,6.036,.326,.713,.072,0xffe6b8,bulb,.695)
 }
}

function railCenter(){
 const wallWhite=0xe9eae3,wallShade=0xd8dbd4,plinthGrey=0x888d90,baseDark=0x666d70
 const towerGrey=0x5c6662,towerCap=0x747e7a,cornerDark=0x52585e,pierGrey=0x80878d
 const roofTile=0x464c55,roofRidge=0x656c76,eaveWhite=0xe3e5df
 const glassDark=0x2d4858,glassTop=0x3a5a6f,glassLobby=0x23454f,glassLouver=0x6c7465
 const canopyDark=0x485259,aluCol=0xb8c0c4,acCol=0xf0eee6,goldSign=0xf2db9d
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
 lettering(4.8,9.726,13.294,'交通大楼',6.186,1.318,goldSign,true,true,true)

 // 交通学院照片 yq06_3-10 中楼名柱右侧共六跨，门厅占两跨，右侧依次是窄门、凹槽和两跨办公室。
 // 按北面六跨对齐结构。二、三层向前伸出包边，四层露台在白色檐口后。
 const bay=23.2/6,edge=i=>6.6+i*bay,mid=i=>edge(i+.5),lobby=edge(1)
 const aperture=(i,j,z,y,d,h,c)=>B(edge((i+j)/2),z,y,(j-i)*bay,d,h,c,stone)
 aperture(0,2,-.565,0,16.47,8.4,0x374749)
 aperture(0,2,0,8.4,17.6,4.2,wallWhite)
 aperture(2,6,-.4,0,16.8,4.25,baseDark)
 aperture(2,3,0,4.25,17.6,8.35,wallWhite)
 aperture(3,4,-.55,4.25,16.5,8.35,wallShade)
 aperture(4,6,0,4.25,17.6,8.35,wallWhite)
 aperture(0,6,-.2,12.6,15.6,4.05,wallShade)
 B(18.2,8.219,12.6,23.2,1.298,.144,eaveWhite,cornice)
 B(18.2,8.746,13.487,23.2,.084,.091,railCol)
 for(let i=0;i<=6;i++)B(edge(i),8.749,12.73,.072,.078,.818,railCol)
 for(let y of [4.25,8.3,12.38])B(mid(3),8.252,y,bay,1.105,.224,wallWhite,cornice)
 B(edge(4)-.165,8.251,4.473,.33,1.102,7.909,wallWhite)
 B(edge(4),8.219,0,bay*4+.107,.448,.357,plinthGrey,cornice)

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

 // 入口中间有一根深色实柱，两组玻璃门都有浅绿色防撞条。门框退在雨棚下。
 const frame=0x323f3d,post=0x58605a,greenGlass=0x345a52,canopy=0x488065
 B(lobby,7.763,.318,bay*2-.046,.253,4.151,0x213335)
 B(lobby,8.092,.333,.974,.914,3.846,post,stone)
 B(lobby,8.088,.324,1.008,.96,.207,0x4b514e,stone)
 for(let s of duo){
  const x=lobby+s*2.057
  B(lobby+s*3.724,8.278,.328,.292,1.298,8.001,wallWhite,stone)
  B(x,7.935,3.205,2.971,.141,.839,0x385954,pane,.38)
  for(let i of duo){
   const u=x+i*.727
   B(u,7.941,.356,1.361,.181,2.793,0x2b4950,pane,.467+.146*s)
   B(u,8.053,.375,1.359,.074,.142,aluCol,6)
   B(u,8.051,1.543,1.372,.051,.107,0xa1c798,6)
   const grip=x+i*.129
   B(grip,8.217,1.109,.055,.071,.944,aluCol)
   for(let y of [1.162,1.986])B(grip,8.114,y,.06,.221,.064,aluCol)
   B(x+1.498*i,8.055,.346,.104,.187,3.757,frame)
  }
  B(x,8.054,.333,.092,.129,3.778,frame)
  B(x,8.114,3.112,3.016,.141,.103,frame)
 }
 // 二层玻璃色偏绿，横档与竖向压条缩在深色雨棚后面。
 B(lobby,7.787,4.194,bay*2-.381,.229,4.135,greenGlass,pane,.58)
 for(let j=-4;j<=4;j++)B(lobby+j*.879,7.964,4.362,.068,.134,3.854,0x4b635b)
 for(let y of [5.153,6.254,7.372])B(lobby,7.955,y,7.223,.134,.069,0x455f54)
 B(lobby,8.241,8.282,7.408,1.216,.144,wallShade,cornice)
 // 雨棚正面是细暗框，下沿透出绿色，各格之间留出窄缝。
 for(let j=-4;j<=4;j++){
  const x=lobby+j*.942
  B(x,9.271,4.086,.101,2.796,.186,frame)
  if(j<4)B(x+.471,9.312,4.182,.847,2.676,.091,j%2?0x527e6c:canopy,6)
 }
 for(let z of [8.072,9.156,10.314,10.661])B(lobby,z,4.067,7.639,.105,.179,frame)
 B(lobby,10.665,4.212,7.721,.099,.101,0x6a8572,6)
 for(let s of duo){
  B(lobby+s*3.706,10.371,.343,.151,.167,3.752,frame)
  B(lobby+s*3.704,10.373,.249,.246,.257,.381,0x626865,stone)
  B(lobby+s*1.931,9.156,3.996,.877,.207,.081,0xffedc5,bulb,.799)
 }
 // 石平台只比红砖坪高两级，东侧一直伸到门厅旁的窄门。
 const stoneEnd=14.847
 B((6.641+stoneEnd)/2,9.214,0,stoneEnd-6.641,2.791,.346,stepCol,stone,-.837)
 B(10.718,10.903,.002,8.512,.614,.174,0xb6afa1,stone,-.831)
 B(10.704,11.217,.129,8.491,.047,.038,0xd4cabb,6)
 B(10.738,10.628,.288,8.191,.042,.039,0xd8d3c8,6)
 B(10.709,12.064,.005,8.501,1.689,.042,plazaCol,stone,-.859)
 // 南面第一道窄门靠近雨棚，另一道双开门在东端玻璃楼梯间以西。
 B(edge(2)+.649,8.078,.071,1.026,.183,2.978,0x1c302e)
 B(edge(2)+.661,8.222,.134,.887,.151,2.824,0x213537,pane,.144)
 B(edge(2)+.931,8.345,1.273,.061,.065,.502,aluCol)
 B(mid(2)+.491,8.056,1.135,2.158,.211,2.358,glassDark,sash,.421)
 B(mid(2),8.164,3.191,bay-.466,.212,.683,0x354a44,curtain,.52)
 B(mid(3),8.079,.572,bay-.492,.22,3.022,0x495458)
 B(mid(3),8.204,1.326,2.718,.141,2.249,glassDark,sash,.28)
 B(mid(4),8.083,1.116,3.067,.207,2.365,glassDark,sash,.448)
 B(mid(5),8.093,.357,2.567,.213,3.176,frame)
 for(let i of duo){
  B(mid(5)+i*.605,8.239,.443,1.091,.106,2.766,0x344a50,pane,.376)
  B(mid(5)+i*.137,8.353,1.326,.056,.124,.662,aluCol)
 }
 B(mid(5),8.658,.02,2.886,1.056,.339,stepCol,stone)
 for(let i=2;i<=6;i++)B(edge(i),8.394,.329,.376,.705,3.938,wallShade,stone)
 // 右翼每跨一对窄窗，第三、四跨顶层是两组偏橄榄色的深格窗。
 for(let i=0;i<6;i++){
  const cx=mid(i)
  for(let floor of [2,3]){
   if(floor===2&&i<2)continue
   const y=floor===2?4.85:8.95
   if(i===3){
    B(cx-.917,7.819,y,1.097,.251,2.736,glassDark,sash,.374)
    B(cx-.939,8.189,y+.725,1.182,.797,.138,wallWhite,cornice)
    continue
   }
   B(cx,8.959,y-.526,bay,.401,.241,wallWhite,cornice)
   B(cx,9.004,y-.11,bay-.291,.289,.143,eaveWhite,cornice)
   for(let k of duo)B(cx+k*.763,8.853,y,1.246,.21,2.674,glassDark,sash,winV(2*i+k+19,floor))
   if(floor===3&&i!==2)ac(cx+.811,9.126,y)
  }
  B(edge(i),8.964,i<2?8.413:4.252,.467,.356,i<2?4.181:8.339,wallWhite,stone)
  B(edge(i),8.126,12.748,.416,.486,3.901,pierGrey,stone)
  B(cx,9.003,12.239,bay,.431,.382,wallWhite,cornice)
  if(i===2||i===3){
   B(cx,7.692,13.037,3.298,.239,3.131,glassLouver,screenWall)
   for(let y of [13.747,14.512,15.275])B(cx,7.866,y,3.34,.119,.114,0x444b3d)
  }else{
   B(cx,7.687,13.047,3.339,.231,3.139,glassTop,curtain,winV(i+18,4))
   ac(cx+.856,8.445,12.746)
  }
 }
 B(edge(6)-.203,8.974,4.254,.414,.341,8.346,wallWhite,stone)
 B(edge(6)-.202,8.129,12.735,.413,.484,3.919,pierGrey,stone)
 // 白箱在深灰色山墙前，朝南面是窄暗窗，检修门在侧面。
 B(31.614,10.071,0,1.894,1.467,2.173,wallWhite,stone)
 B(31.614,10.07,2.157,2.062,1.641,.239,plinthGrey,roof)
 B(31.616,10.832,1.178,1.314,.106,.598,0x394341)
 B(30.645,10.103,.113,.095,.893,1.882,0x7a807a)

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

// 校图中的短水道在后勤楼前经过校道。两侧是棕红人行道、白石栏板和垂柳。
// 旧航拍和校方影像可见栏板的成对镂空，桥下与树荫中的末段按校图估绘。
function yServiceBridge(){
 const saved=seed,roadAngle=-atan2(7,109),cx=32.581,cz=105+(cx-7)*7/109
 reserve(cx,101.217,27.042,33.14)
 reserve(46.626,93.271,22.531,17.456)
 reserve(43.749,115.577,17.221,8.436)
 at(cx,cz,roadAngle,()=>{
  for(let i of duo)rect(...dot(1.493,i*4.698),31.271,1.713,'#aa765c',A,.272)
  const o=0xf1efe4,grey=0xc9c8bd,shadow=0x999a96
  rect(cx,cz,16.854,10.771,'#a18e7b',A,.738)
  rect(cx,cz,17.012,7.122,'#888685',A)
  rect(cx,cz,17.018,.162,'#eee7d5',A)
  rect(...dot(1.261,0),.117,7.113,'#5f6061',A)
  rect(...dot(1.395,0),.076,7.113,'#a09c92',A)
  for(let s of duo){
   const z=s*5.093,p=s*4.247
   B(0,p,0,15.888,1.634,.148,0xa47363,stone)
   B(0,s*3.514,0,15.924,.171,.161,0xb9b1a4,cornice)
   for(let j=-7;j<=7;j++)B(j*1.084,p,.141,.031,1.406,.014,0x976450)
   for(let j of duo){
    B(j*7.861,z,.063,.589,.417,.961,grey,stone)
    B(j*7.859,z,1.022,.645,.476,.129,o,cornice)
    B(j*8.444,p,.013,1.035,1.551,.064,0xb88470,stone)
   }
   B(0,z,0,15.724,.295,.341,shadow,stone)
   B(0,z,.332,15.676,.309,.162,grey,cornice)
   for(let j=0;j<=8;j++){
    const x=(j-4)*1.889
    B(x,z,.457,.21,.282,.785,o,stone)
    B(x,z,1.216,.251,.302,.097,grey,cornice)
    B(x,z,1.313,.146,.186,.114,o,cornice)
    if(j===8)continue
    const u=x+.9445
    B(u,z,.451,1.724,.171,.164,grey,stone)
    B(u,z,.617,.342,.166,.294,o,stone)
    for(let k of duo){
     B(u+k*.779,z,.616,.191,.183,.267,o,stone)
     B(u+k*.346,z,.611,.329,.17,.125,grey,stone)
     B(u+k*.59,z,.787,.322,.194,.106,o,stone)
    }
    B(u,z,.879,1.727,.183,.151,o,stone)
    B(u,z,1.029,1.717,.212,.079,grey,cornice)
    B(u,z,1.121,1.754,.165,.058,0xe4e2d8,cornice)
   }
  }
 })
 // 西侧端头保留路灯和通往后勤楼的视线，东角树冠垂到水边。
 for(let [x,z,a] of [[46.432,115.674,-.213],[39.711,118.393,-.447],[43.605,98.063,.429],[20.712,114.343,-1.833]])at(x,z,a,eastBankWillow)
 for(let [x,z,h] of [[51.519,115.906,11.117],[54.891,115.973,11.761],[58.866,121.168,9.643],[49.174,97.035,10.716],[22.138,99.096,11.215]]){
  tree(x,z,h,.38,{trunk:.519,crown:.931})
  B(x,z,0,.478,.48,1.171,0xe2dcc9,stone)
 }
 lamp(24.672,113.215)
 hedge(24.356,117.819,28.91,117.819,.856,1.067,0x45633f)
 hedge(34.197,118.642,41.823,118.721,.902,1.047,0x466139)
 hedge(43.667,118.931,48.946,118.982,1.129,.969,0x547241)
 for(let x of [26.297,27.617,34.823,42.132,43.474])bush(x,118.177,1.512,0x648646)
 seed=saved
}


// 西侧人行道穿门洞进院，第二条小路从低翼南边接入，右转到宿舍廊下。
function yServiceCourt(){
 const saved=seed
 reserve(40.578,146.321,47.97,38.11)
 reserve(49.407,131.169,39.695,21.299)
 reserve(29.632,122.731,28.393,13.653)
 fill([[15.914,125.456],[42.82,125.456],[57.887,144.216],[29.161,170.57],[17.119,152.491],[17.895,143.236],[21.991,142.181],[21.991,130.593],[15.914,130.593]],'#c8bca7')
 rect(17.818,127.728,5.963,6.451,'#c9bfae',0,.365)
 rect(26.437,129.901,17.264,2.121,'#ad9985')
 rect(18.664,147.727,6.623,13.074,'#adac9c',0,.669)
 for(let j=0;j<4;j++)rect(18.497,141.825+j*2.955,5.667,.106,'#e2ddd0')
 for(let z of [141.236,151.389])rect(18.74,z,6.665,.138,'#d6d3c0')
 fill([[20.246,132.961],[22.321,132.961],[22.321,148.997],[18.166,148.997],[18.166,139.237],[20.246,139.237]],'#b4ac9b')
 northParkedHatchback(18.633,146.221,-H-.039,0xeeeae2)
 rect(18.479,146.277,5.423,2.922,'#bbb6a7')
 for(let j=0;j<4;j++){
  let x=31.929+3.198*j
  rect(x,141.453,.107,20.126,'#b3a590')
 }
 for(let z of [136.664,141.755,146.846])rect(38.427,z,16.111,.119,'#ae9f8d')
 track([[32.268,130.127],[32.268,142.889],[34.946,149.429],[45.047,150.284]],2.39,'#d8c8b0')
 track([[21.696,153.471],[29.916,154.413],[34.946,149.429]],2.226,'#ddd0b5')
 at(50.571,157.212,.746,()=>{
  rect(...dot(-3.017,-7.774),28.861,4.283,'#d6cab8',A,.106)
  for(let j=-2;j<=4;j++)rect(...dot(-5.828+j*3.694,-7.724),.085,4.31,'#b0a496',A)
  rect(...dot(-.033,7.705),51.61,4.364,'#c9c5b5',A,.529)
  rect(...dot(-.033,8.101),51.434,.163,'#b3ad9d',A)
  for(let x of [-10.286,7.971])rect(...dot(x,10.826),3.123,7.639,'#c7bdac',A,.143)
  for(let [u,v] of [[-24.812,-12.712],[-8.442,4.299],[10.142,21.74]]){
   hedge(u,8.78,v,8.78,.952,.821,0x6a8744)
  }
 })
 // 旧航拍可辨院内两处低花坛和西边小路的树冠，步道层次与株距按比例简化。
 function bed(x,z,w,d,a,tall=false){
  at(x,z,a,()=>{
   B(0,0,0,w,d,.304,0xa6a08f,stone)
   B(0,0,.297,w+.105,d+.09,.113,0xc8c3b6,cornice)
   B(0,0,.399,w-.413,d-.386,.053,0x866d4c)
   if(tall)tree(0,0,8.319,.426,{trunk:.53,crown:.658})
   else{
    B(0,0,.439,w-.49,d-.448,.693,0x59733f,pine)
    B(.131,0,1.123,w-.861,d-.544,.325,0x789046,pine)
   }
  })
 }
 bed(22.061,157.136,3.379,2.447,-.911,true)
 bed(26.847,160.677,6.798,1.771,.747)
 bed(33.404,153.779,5.711,1.776,.747)
 bed(43.887,144.217,3.991,1.717,.747)
 for(let [x,z,h,t] of [[25.621,164.77,7.963,.483],[37.687,178.128,8.421,.152],[62.829,160.385,9.496,.374],[75.383,146.623,8.415,.271],[69.597,130.136,11.194,.33],[60.347,116.327,10.681,.226]]){
  tree(x,z,h,t,{trunk:.488,crown:.784,strict:true})
 }
 seed=saved
}


// 后勤楼北面沿水道，东段斜接教工宿舍，西侧低翼朝宿舍折回。坐标以两楼共用院子为准。
function yServiceHouse(){
 const wall=0xf1f1e9,edge=0xedede8,cap=0x66696d,base=0x999a96,glass=0x283b45,ash=0x5d696d
 const x0=20.54,z0=120.691,x1=42.59,z1=131.527,x2=48.098
 const parapet=11.51,plaster=63
 const segment=(x,z,u,v,tone=wall,h=parapet)=>{
  stroke(x,z,u,v,h,.226,.712,tone,stone,.067)
  stroke(x,z,u,v,h+.712,.271,.092,cap,cornice,.085)
 }
 function face(x,z,a,w,h=.729){
  at(x,z,a,()=>{
   B(0,0,parapet-.489,w,.224,.43,cap,cornice)
   B(0,0,parapet-.607,w,.241,.12,ash,cornice)
   B(0,0,parapet+.024,w,.246,h,cap,cornice)
  })
 }
 // 三层通高的窄窗以四根为一组。窗间有灰色雨落管，小横档留在暗色槽内。
 function slit(x,z,w=.71){
  B(x,z-.065,.544,w,.144,9.343,glass,curtain,.218+.121*cos(x*1.4))
  for(let y of [3.49,7.193,9.58])B(x,z-.153,y,w+.021,.078,.081,ash)
  B(x,z-.116,.48,w+.095,.212,.103,base,cornice)
 }
 function pipe(x,z,h){
  B(x,z,.318,.076,.084,h-.318,0x757d7d)
  for(let y=1.12;y<h;y+=3.573)B(x,z-.01,y,.177,.126,.088,cap)
  B(x,z-.084,.144,.13,.216,.186,0x5f6b6c)
 }
 const wing=(x,z,X1,Z1,y,h,c,k)=>B((x+X1)*.5,(z+Z1)*.5,y,X1-x,Z1-z,h,c,k,k===plaster?-parapet:0)
 cover((x0+x1)*.5,(z0+z1)*.5,x1-x0,z1-z0)
 // 西端门洞下，北侧楼梯登上内平台，南侧留一条不经台阶的通路。
 wing(x0,z0,x1,126.035,0,.45,base,stone)
 wing(x0,z0,x1,126.035,.45,4.507,wall,plaster)
 wing(36.397,126.029,x1,z1,0,.415,base,stone)
 wing(36.397,126.029,x1,z1,.415,4.542,wall,plaster)
 wing(x0,z0,x1,z1,4.957,6.276,wall,plaster)
 wing(x0,z0,x1,z1,11.233,.279,0xc8bfad,roof)
 wing(x0,126.035,36.397,z1,4.866,.102,0xd6d6c9,cornice)
 wing(x0,131.041,30.083,z1,0,4.933,wall,plaster)
 wing(34.692,131.041,36.397,z1,0,4.933,wall,plaster)
 for(let x of [22.318,23.991,26.803,28.467,34.289,36.005,38.792,40.464,43.215,44.904])slit(x,z0)
 pipe(25.374,z0-.133,12.337)
 pipe(41.84,z0-.131,12.34)
 // 西墙门洞北边是两个小气窗，靠脚下有两只竖向外机，台阶边留一小段绿篱。
 for(let [z,h,w] of [[121.632,3.02,.782],[123.496,3.324,.757]]){
  B(x0-.066,z,h,.163,w,.527,glass,screenWall)
  B(x0-.117,z,h-.093,.273,w+.153,.104,edge,cornice)
 }
 B(19.922,122.493,.015,1.122,2.959,.205,0x99968b,stone)
 for(let z of [121.844,123.116]){
  for(let s of duo)B(19.965,z+s*.381,.226,.682,.132,.153,ash)
  B(19.933,z,.321,.727,1.101,1.387,0xdadad3,condenser,0,-H)
  B(19.935,z,1.698,.791,1.114,.117,edge,cornice)
  B(20.306,z+.59,.41,.182,.093,1.216,ash)
  B(20.267,z+.559,1.53,.625,.226,.134,0xe2ded4)
 }
 B(19.147,125.081,0,2.467,1.589,.297,base,stone)
 B(19.141,125.073,.289,2.564,1.681,.118,edge,cornice)
 B(19.146,125.075,.398,2.189,1.436,.863,0x4c693c,pine)
 B(19.042,125.06,1.233,1.909,1.237,.261,0x668148,pine)
 // 转角内侧：横向排窗留出门洞两端的墙垛。平顶屋檐下是校园小路可直通的通道。
 for(let x of [39.716,41.233]){
  B(x,z1+.056,1.191,1.087,.138,2.201,glass,sash,.515)
  B(x,z1+.131,1.098,1.28,.263,.105,edge,cornice)
 }
 for(let x of [22.282,25.093,28.036,31.627,34.456,37.957,40.667]){
  for(let j=0;j<2;j++){
   if(j===0&&x<30.018)continue
   const y=5.429+j*2.966
   B(x,z1+.061,y,1.741,.143,1.87,glass,sash,.264+.112*((j*13+(x|0))%4))
   B(x,z1+.169,y-.095,1.923,.348,.128,edge,cornice)
   if(x>30&&x<36)B(x,z1+.139,y+1.32,1.737,.111,.083,ash)
  }
 }
 for(let x of [30.922,33.828]){
  B(x,z1+.092,4.796,.253,.339,.319,edge,cornice)
  B(x,z1+.228,4.834,.173,.119,.209,0xffecba,bulb,.526)
 }
 for(let x of [36.194,41.989]){
  B(x,z1+.131,.222,.114,.147,11.612,0xaca89a)
  for(let y of [1.209,4.655,7.957,10.461])B(x,z1+.143,y,.206,.208,.097,base)
  B(x,z1+.194,.121,.155,.302,.203,cap)
 }
 B(32.339,z1+.082,4.683,4.968,.49,.279,edge,cornice)
 B(32.339,z1+.261,4.928,5.039,.234,.101,cap,cornice)
 for(let x of [29.987,34.798]){
  B(x,z1+.078,0,.328,.466,.568,base,stone)
  B(x,z1+.033,.558,.285,.398,4.149,edge,stone)
 }
 // 楼梯下的玻璃门对着院子。北侧蓝灰楼梯间原先穿进走廊的体块改为有窄窗的门套。
 for(let x of [28.283,34.901]){
  B(x,126.087,1.569,1.914,.153,1.782,glass,sash,.375)
  B(x,126.189,1.468,2.051,.317,.123,edge,cornice)
 }
 B(31.537,126.272,.013,3.846,.573,4.847,0x476672,plaster,-4.861)
 at(31.536,126.649,0,()=>gateGlass(2.617,3.361,.179,glass,0xb9bcb9,4),.151)
 B(31.539,126.744,3.491,2.791,.381,.161,edge,cornice)
 B(31.548,126.839,.017,3.213,.754,.151,base,stone)
 for(let x of [22.507,26.723,31.507,35.172]){
  B(x,129.363,4.727,1.27,.325,.114,0xb9bcb0,cornice)
  B(x,129.363,4.677,1.079,.236,.072,0xffebba,bulb,.79)
 }
 B(x0-.101,125.197,.283,.137,.109,11.841,0xaaa9a2)
 for(let y of [1.821,5.914,9.373])B(x0-.125,125.197,y,.18,.221,.107,0x616764)
 // 西门洞宽度按墙上两道气孔与台阶对位，一级级收进檐下。台阶南边的平道接三角院。
 B(20.534,128.777,4.723,.335,5.607,.224,edge,cornice)
 B(20.417,128.778,4.928,.125,5.646,.086,base,cornice)
 B(25.929,129.895,.011,11.359,2.085,.057,0xa59782,stone)
 for(let j=0;j<9;j++){
  const x=20.148+j*.411,y=(j+1)*.152
  B(x,127.508,0,.414,2.743,y,j%2?0xd2bea8:0xcbb49c,stone)
  B(x-.149,127.504,y-.021,.11,2.747,.043,0xe5d7c4)
  if(j%2===0){
   B(x,128.834,y,.078,.092,1.107,0x5b5d58)
   B(x,126.18,y+.867,.09,.314,.106,0x787773)
   B(x,126.287,y+.877,.083,.086,.21,0x767572)
  }
 }
 B(24.923,127.511,0,2.59,2.757,1.368,0xd5c2ac,stone)
 B(24.902,127.507,1.353,2.587,2.727,.048,0xd4bfa5,stone)
 B(26.41,127.534,.037,.692,2.791,4.809,wall,plaster,-4.856)
 B(26.203,127.539,1.268,1.014,2.876,.192,base,stone)
 at(25.953,127.533,-H,()=>gateGlass(2.561,3.142,.194,glass,0xb7b6b0,4),1.409)
 B(25.735,127.538,4.543,.908,2.792,.157,edge,cornice)
 for(let z of [126.28,128.831]){
  overheadBar(19.948,z,1.17,23.596,z,2.518,.093,0x4a534d)
  B(24.815,z,2.467,2.524,.104,.094,ash,cornice)
  if(z>127){
   overheadBar(19.995,z,.663,23.647,z,2.009,.059,0x667367)
   B(24.843,z,1.958,2.454,.071,.076,ash)
   for(let x of [23.848,24.718,25.687])B(x,z,1.376,.083,.102,1.12,ash)
  }
 }
 for(let x of [21.38,26.749,29.679,35.231])B(x,130.992,.148,.638,.191,4.663,0xe5e1d6,stone)
 B(25.052,130.982,.067,9.935,.174,.303,base,stone)
 at(36.279,128.44,-H,()=>gateGlass(3.013,3.303,.238,glass,0xb7b8b1))
 // 面水的蓝灰塔用白色侧墙包边，东半边开一条贯穿三层的深窗槽。
 const tower=31.537,tintBlue=0x3f626e
 cover(tower,123.098,3.929,7.186)
 B(tower,123.448,0,3.846,5.217,13.673,wall,plaster)
 B(tower,120.157,.01,3.832,1.513,13.676,0xecece5,stone)
 B(tower,125.951,11.478,3.832,1.46,2.211,wall,plaster)
 B(tower,123.11,13.673,3.764,7.104,.079,0x46464b,roof)
 B(30.76,119.245,.009,2.361,.488,13.673,tintBlue,plaster,-13.68)
 B(33.115,119.244,.009,.672,.486,13.673,tintBlue,plaster,-13.68)
 B(32.354,119.229,12.401,.876,.515,1.28,tintBlue,plaster,-13.68)
 B(32.348,119.237,.009,.878,.498,.645,tintBlue,plaster,-13.68)
 B(32.355,119.347,.643,.914,.179,11.779,0x243944,curtain,.216)
 for(let [y,h]of [[1.273,.799],[5.207,.71],[7.704,.578],[9.327,.724]]){
  B(32.35,119.213,y,.875,.329,h,edge,stone)
  B(32.35,119.178,y+h,.905,.386,.081,base,cornice)
 }
 for(let y of [3.516,6.449,11.56])B(32.353,119.229,y,.867,.109,.113,ash)
 for(let s of duo){
  segment(tower+s*1.829,119.117,tower+s*1.829,126.67,0x56727b,13.742)
  segment(tower-1.923,s>0?126.581:119.126,tower+1.923,s>0?126.581:119.126,0x56727b,13.743)
  B(tower+s*1.913,123.251,11.745,.123,6.823,1.987,wall,plaster)
  B(tower+s*1.926,122.965,13.902,.137,7.313,.512,edge,stone)
  B(tower+s*1.936,119.638,.442,.123,.675,13.732,tintBlue,plaster,-13.68)
 }
 B(tower,119.216,13.645,3.813,.59,.189,0x4c575c,roof)
 B(tower,118.995,13.796,3.893,.151,.279,0x354f5d,cornice)
 B(tower,118.984,13.592,3.891,.173,.122,0x759197,cornice)
 // 楼梯筒两侧的白墙下只有窄窗，西边雨水管在女儿墙下收弯。
 for(let x of [22.315,23.99,26.808,28.471,34.284,36.012,38.792,40.461,43.217,44.904]){
  B(x,z0-.124,9.69,.713,.145,.145,0x6e7778)
  for(let y of [2.887,6.442])B(x,z0-.15,y,.72,.101,.097,0x263c44)
 }
 B(25.379,120.535,11.719,.172,.182,.517,cap,cornice)
 overheadBar(25.373,120.511,10.404,25.373,120.213,10.733,.099,0x92958b)
 B(25.375,120.207,10.667,.245,.219,.334,cap,cornice)
 // 平屋面压顶、外机和两道细管。
 face(25.081,z0,0,9.082)
 face(40.778,z0,0,14.646)
 segment(x0,z0,x0,z1)
 segment(x0,z1,x1,z1)
 // 北面露台靠西墙一台白色小机组，细管线在矮阁旁折回。
 B(21.177,125.863,11.511,.787,1.046,.768,0xe6e4dd,condenser,0,H)
 B(21.325,125.89,12.26,.541,.938,.081,0x575856,screenWall)
 B(27.231,130.225,11.495,4.961,2.045,.614,0xc4c2b5,stone)
 B(27.226,130.157,12.093,5.136,2.179,.139,0x514f4e,roof)
 for(let [x,a] of [[26.234,26.887],[28.011,28.755]]){
  stroke(x,124.033,a,129.818,11.877,.114,.149,0x584c45)
  for(let z of [124.183,126.441,128.755])B(x+(a-x)*(z-124.033)/5.785,z,11.516,.193,.186,.398,cap)
 }
 stroke(26.234,124.033,28.042,124.061,11.882,.135,.144,0x615651)
 // 先收齐折角，再沿与教工宿舍垂直的方向做东翼。转角处只留一层连续屋面。
 const turnX=50.966,turnZ=123.793
 const n=27,step=(z1-z0)/n
 for(let i=0;i<n;i++){
  const z=z0+(i+.5)*step
  const right=z<turnZ?x2+(z-z0)*.925:turnX-(z-turnZ)*1.083
  B((right+x1)/2,z,0,right-x1,step,11.512,wall,plaster,-parapet)
  B((right+x1)/2,z,11.512,right-x1,step,.041,0xc8bfad,roof)
 }
 B((x1+x2)*.5,z0+.145,.023,x2-x1+.017,.294,11.215,wall,plaster,-parapet)
 stroke(x2,z0,turnX,turnZ,0,.397,11.418,wall,plaster,.154)
 segment(x2,z0,turnX,turnZ)
 at(50.571,157.212,.746,()=>{
  const lo=-24.274,hi=-5.624
  cover(17.271,(lo+hi)*.5,11.4,hi-lo)
  wing(11.571,lo,22.971,hi,0,.449,base,stone)
  wing(11.571,lo,22.971,hi,.449,10.793,wall,plaster)
  wing(11.571,lo,22.971,hi,11.242,.27,0xc8bfad,roof)
  for(let s of duo){
   const x=17.271+s*5.7
   segment(x,lo,x,hi-.057)
   B(x,(lo+hi)*.5,10.891,.202,hi-lo,.224,cap,cornice)
   for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const z=-22.399+i*3.579
    if(s<0&&!j&&i===3)continue
    B(x+s*.077,z,1.143+j*3.526,.167,2.013,1.926,glass,sash,.235+.088*((i*2+j*3)%6))
    B(x+s*.121,z,1.034+j*3.526,.245,2.203,.109,edge,cornice)
   }
  }
  at(11.489,-11.662,-H,()=>gateGlass(2.312,3.038,.194,glass,0xaeb1ad))
  B(10.882,-11.662,3.198,1.635,3.356,.246,edge,cornice)
  B(10.918,-11.662,.016,1.472,3.292,.166,base,stone)
  segment(11.612,hi-.401,22.885,hi-.401)
  B(20.042,-5.568,.421,5.842,.134,11.007,wall,plaster,-parapet)
  // 沿东翼折回来的排管从北面屋脊上方接入，两支短管朝着院子。
  B(17.377,-13.776,11.826,.134,10.708,.173,0x50463f)
  for(let z of [-19.028,-13.348,-8.594])B(17.359,z,11.525,.211,.247,.432,cap)
  for(let [x,z] of [[14.228,-13.568],[16.091,-8.439]]){
   B((x+17.379)*.5,z,11.833,17.379-x,.154,.148,0x584c44)
   B(x,z,11.526,.205,.182,.444,cap)
  }
  stroke(17.379,-19.092,14.521,-24.175,11.829,.151,.166,0x4c4641)
  // 靠宿舍墙根有一排外露横架。宽度、间距按两段航拍估算。
  for(let i=0;i<6;i++){
   const z=-6.56-i*.657
   B(20.709,z,11.526,3.151,.229,.071,0x988c76)
   for(let x of [19.33,22.072])B(x,z,11.57,.174,.211,.181,base)
   B(20.715,z,11.716,3.214,.154,.106,0xc0b5a0,cornice)
  }
  for(let z of [-20.609,-17.037,-6.359]){
   B(11.432,z,.294,.136,.131,11.294,0xa9a99d)
   for(let y of [1.18,4.946,8.398])B(11.395,z,y,.212,.228,.089,cap)
   B(11.39,z,.15,.28,.211,.188,ash,cornice)
  }
  B(11.369,-11.674,3.454,.183,3.713,.149,cap,cornice)
 })
 // 西侧低翼的深色露台、连续四扇西窗和底层挑檐面向学生公寓。
 const wx=22.695,ex=30.083,wz=131.552,ez=149.067,mid=(wz+ez)/2
 cover((wx+ex)*.5,mid,ex-wx,ez-wz)
 wing(wx+.581,wz,ex,ez,0,.396,base,stone)
 wing(wx+.581,wz,ex,ez,.396,3.718,wall,plaster)
 wing(wx,wz,ex,ez,4.114,3.769,wall,plaster)
 wing(wx-.429,wz,ex+.018,ez,3.842,.373,edge,cornice)
 wing(wx-.47,wz,wx-.394,ez,4.037,.145,cap,cornice)
 wing(wx,wz,ex,ez,7.883,.139,0x515051,roof)
 for(let x of [wx,ex]){
  segment(x,wz,x,ez,wall,8.021)
  for(let i=0;i<4;i++){
   const z=134.063+i*4.161,s=x===wx?-1:1
   B(x+s*.084,z,5.079,.177,2.055,1.707,glass,sash,.208+.126*i)
   B(x+s*.138,z,4.963,.3,2.218,.117,edge,cornice)
   if(i===1&&s<0)at(x+.5,z,-H,()=>gateGlass(2.832,3.064,.195,glass,0xb2b4b3))
   else B(x+s*.082+(s<0?.577:0),z,.932,.186,2.762,2.199,glass,sash,.321+.083*i)
  }
 }
 segment(wx,ez,ex,ez,wall,8.021)
 for(let u of [24.105,28.282])for(let j=0;j<2;j++)B(u,ez+.083,1.076+j*3.915,1.977,.171,1.825,glass,sash,.31+j*.17)
}


// 林荫大道。航拍 52.9 秒垂直俯视，西端景石在绿篱的南半边，后面三列方树池。
// 到图书馆前，路线沿花坛南、北两侧分流。花坛内的浅色折线低于紫红色椭圆。
function yParterre(){
 reserve(-102,-6,87,39)
 const dark='#8f8880',grout='#a29787',grass='#87ad4d'
 rect(-100.673,-4.421,74.607,52.817,'#d2c8b8')
 // 北缘是成排大树，南边地砖更宽，两侧都留出连续的步行道。
 for(let i=0;i<6;i++)for(let s of duo)rect(-124.221+i*10.923+s*.511,-4.452,.179,52.391,grout)
 for(let z of [-21.48,20.739])for(let s of duo)rect(-96.911,z+.508*s,66.838,.167,dark)
 rect(-132.474,-6,10.594,27.833,'#625f39',0,.275)
 rect(-132.474,-6,10.317,27.598,'#788e3d')
 B(-132.474,-6,0,10.558,27.799,.214,0xb8ab91,stone)
 B(-132.474,-6,.191,10.29,27.561,.568,0x795632,pine)
 for(let s of duo){
  B(-132.474+s*4.503,-6,.218,1.339,27.546,.75,0x8c9d3a,pine)
  B(-132.474,-6+s*13.086,.218,7.765,1.356,.748,0x93a444,pine)
  for(let i=-4;i<=4;i++){
   const z=-6+2.985*i
   B(-132.462+4.52*s,z,.921,1.223,2.905,.095+.057*cos(i*2+s),i%2?0xa2b540:0x96ad3a,pine)
   B(-132.479+2.208*s,z,.689,2.833,2.355,.137+.065*sin(i*3+s),i%2?0x70402e:0x7e4834,pine)
  }
 }
 // 从西门方向看，景石顶边略往右落，迎面是深浅不一的竖向石纹。
 at(-131.651,-1.385,-H,()=>{
  B(0,0,.718,8.513,3.418,.365,0x5b7034,pine)
  const tops=[3.319,3.738,3.859,4.041,4.01,3.881,3.962,3.975,3.916,3.824,3.799,3.608,3.115]
  for(let i=0;i<tops.length;i++){
   const x=(i-6)*.574,z=1.283-.018*x*x+.116*sin(2*i),top=tops[i]
   const shade=[0x754b36,0x926247,0x89583e,0x86563c,0x794a36,0x895e48][i%6]
   B(x,0,.919,.578,2*z,top-.932,shade)
   B(x,-.098,top-.043,.577,1.868*z-.301,.156,0x9f765b)
   B(x-.023,z-.079,1.092,.571,.347,1.072+.281*cos(i*3),i%2?0x774c38:0x80543e)
   B(x+.099,z+.103,1.378+.321*cos(i),.157+.073*sin(i),.027,1.548-.258*sin(i*2),i%3?0x916248:0x664437)
   if(i%3===1)B(x-.191,z+.047,top-1.269,.128,.094,1.227,0xa67b57)
   if(i===1||i===2||i===11){
    B(x-.111,z+.129,1.281,.364,.194,i===1?1.089:.628,0xb3825f)
    B(x-.073,z+.194,1.344,.212,.082,i===1?.77:.462,0xd0ab7c)
   }
   if(i%2)overheadBar(x-.05,z+.066,top-.173,x-.218,z+.123,top-1.412,.081,0x7e5239)
  }
  for(let s of duo)B(0,1.514*s,1.022,7.641,.427,.416,0x79913c,pine)
 })
 const cols=[-124.155,-118.324,-112.493],rows=[-15.184,-8.232,-1.28,5.672]
 for(let z of rows)for(let s of duo)rect(-118.394,z+s*.544,17.436,.152,grout)
 for(let x of cols){
  for(let s of duo)rect(x+s*.561,-5.117,.151,28.497,grout)
  for(let j=0;j<rows.length;j++){
   const z=rows[j]
   if(j&&x>cols[0])rect(x-2.912,z-3.476,2.322,2.347,'#807774')
   B(x,z,.021,2.556,2.525,.291,0xbcb3a1,stone)
   B(x,z,.303,2.598,2.607,.108,0xe4d8c8,stone)
   B(x,z,.393,2.139,2.131,.061,j?0x676035:0x767366)
   if(j)tree(x,z,7.883+.866*cos(x+2*j),.356+.064*j)
   else for(let i=-3;i<=3;i++)B(x+.296*i,z,.445,.121,2.102,.043,0x9a988c)
  }
 }
 for(let j=0;j<11;j++){
  const x=-124.223+5.457*j
  B(x,-21.488,.021,2.546,2.482,.203,0xb6ad97,stone)
  B(x,-21.488,.217,2.158,2.115,.109,0x69733b,pine)
  tree(x,-21.488,9.529+.963*sin(j),j%3?.384:.245)
 }
 // 西端 9 株与北排 11 株沿用原有的 20 株树的随机序列，其余补植局部取样。
 const resume=seed
 for(let j=0;j<12;j++){
  const x=-124.221+j*4.999,z=20.739
  B(x,z,.002,2.228,2.214,.284,0xc3baab,stone)
  B(x,z,.281,1.922,1.868,.042,0x676142)
  tree(x,z,5.22+.734*cos(j*2.3),.49,{trunk:.681,crown:.856})
 }
 rect(-86.582,-6,46.765,28.479,'#827f61')
 rect(-86.582,-6,46.302,28.076,grass)
 for(let s of duo){
  const z=-6+s*13.164
  for(let v of duo)rect(-86.582+v*21.973,z,2.513,2.209,'#a07863')
  for(let j=0;j<(s<0?7:8);j++){
   const x=-86.519+(j-(s<0?3:3.5))*5.418
   fill(oval(x,z,.623,.66),'#65702f')
   tree(x,z,4.508+.462*sin(j*2+s),.438,{crown:.654,trunk:.471,evergreen:false})
  }
 }
 seed=resume
 // 南北两列小树旁是一圈矮绿篱，转角缩进去，给步道和地灯留出位置。
 for(let s of duo){
  for(let i=0;i<15;i++){
   const x=-105.718+i*2.736
   B(x,-6+s*13.656,0,2.761,.685,.494+.06*cos(i*3+s),i%2?0x6d903a:0x71953d,pine)
  }
  for(let i=-3;i<=3;i++)if(i!==0){
   const z=-6+3.468*i
   B(-86.579+22.674*s,z,.018,.606,3.479,.552-.072*cos(i),0x73943c,pine)
  }
  B(-109.926,-6+s*9.861,.013,.322,.383,.659,0x414341)
  B(-110.082,-6+s*9.861,.213,.052,.239,.385,0xffecb5,bulb,.446)
 }
 const ribbon=[[-109.319,-6.841],[-105.042,1.188],[-98.367,-14.762],[-89.89,1.602],[-82.818,-14.429],[-75.507,1.816],[-68.691,-14.317],[-63.834,-5.091]]
 // 折线是贴地的浅色地被。保持草坪中段和默认步行落点 (-86,-6) 连通。
 track(ribbon,1.618,'#829636')
 for(let j=1;j<ribbon.length;j++){
  const [x,z]=ribbon[j-1],[u,v]=ribbon[j]
  const n=round(hypot(u-x,v-z)/1.318)
  for(let i=0;i<n;i++){
   const a=i/n,b=(i+1)/n
   stroke(lerp(x,u,a),lerp(z,v,a),lerp(x,u,b),lerp(z,v,b),.008,1.24,.081+.019*cos(2*i+j),[0xb6bf71,0xc9cb87,0x9faf5b,0xbbb963][(i+j)%4],pine,.107)
  }
 }
 for(let [x,z,a] of [[-105.21,-11.633,-.258],[-98.246,-.874,.174],[-90.018,-10.485,-.055],[-82.654,-.476,.014],[-75.59,-10.601,-.069],[-69.68,-.921,.243]]){
  soft(x,z,4.44,7.288,a,.79)
  at(x,z,a,()=>{
   for(let j=-4;j<=4;j++){
    const w=sqrt(1-j*j/20.251)*4.318
    B(0,j*.789,.034,w,.796,.644-.012*j*j,0x743142,pine)
    for(let s of duo)B(s*.247*w,j*.789,.589-.012*j*j,.461*w,.746,.195+.075*cos(j*2+s+x),[0x914354,0x82384b,0x793545,0x87485a][(j+5+s)%4],pine)
   }
  })
 }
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

 // 西望图里两座楼的山墙不同。北院南楼将露台下的窗向内退，南院把成列的小阳台夹在灰白墙之间。
 function westFace(x,z,width,no){
  const left=-width/2,slot=-1.314,front=2.332,edge=0x45474a
  const tower=no===2,onlyTop=no===4,wall=0xebe9e2
  at(x,z,-H,()=>{
   B(0,1.09,0,width+.16,2.474,.192,0x968f87,stone)
   B(left+1.434,1.062,.188,2.901,2.379,h4-.187,colTrim,stone)
   B(left+1.743,2.251,.196,2.173,.603,h4-.085,tower?0x6e6663:0x978579,stone)
   B(left+.412,2.332,.334,.81,.196,h4-.65,0x40505a,curtain,.41)
   B(left+.88,2.509,.202,.107,.179,h4-.26,colTrim)
   B(left+.078,2.418,.183,.126,.218,h4-.194,colTrim)
   for(let j=1;j<4;j++)B(left+.422,2.46,j*F-.17,.738,.121,.492,colShade)
   B(2.398,.589,.189,width/2+.468,1.542,h4-.187,colWall)
   B(2.399,1.349,.191,width/2+.484,.153,.434,colPlinth,stone)
   B(-.189,.988,.204,.204,1.188,h4-.297,colTrim)
   B(0,.78,h4-.153,width+.104,1.612,.258,colTrim,6)
   B(left+1.43,2.009,h4-.12,3.047,1.22,.269,colTrim,6)
   // 门向内退到底，侧边空出一小段栏杆。门斗和把手的尺寸按相邻开间估绘。
   B(slot,.095,.206,1.891,.218,3.271,0x2b3b40,pane,.411)
   for(let t of duo){
    B(slot+t*.905,.254,.206,.12,.174,3.263,colShade)
    B(slot+t*.117,.269,.776,.05,.092,.855,0xd1c7b5)
   }
   B(slot,.243,2.681,1.82,.147,.085,edge)
   B(slot,2.519,.017,2.663,.526,.095,0xbcb9af,stone)
   for(let j=1;j<4;j++){
    let y=j*F
    B(slot,.124,y,1.878,.264,3.28,colWin,sash,litV(no,2,j))
    B(slot,1.073,y-.246,2.392,2.11,.263,colTrim,6)
    B(slot,1.182,y+.008,2.187,1.739,.074,0xbfb6a8,stone)
    for(let t of duo){
     B(slot+t*1.031,1.936,y+.038,.077,.091,1.132,edge)
     B(slot+t*1.028,1.402,y+1.096,.08,1.182,.084,edge)
    }
    for(let n=-3;n<=3;n++)B(slot+n*.258,1.953,y+.07,.046,.054,1.011,0x5a5d5a)
    for(let yy of [.243,1.069])B(slot,1.966,y+yy,2.147,.098,.08,edge)
    if((onlyTop&&j===3)||tower){
     B(2.864,1.425,y+1.613,1.235,.208,1.483,colWin,sash,litV(no,1,j))
     B(2.864,1.531,y+1.502,1.389,.384,.114,colShade,6)
    }
   }
   B(1.714,1.426,h4+.099,width*.648,.18,.274,wall,6)
   if(!tower){
    for(let i=-1;i<=1;i++){
     let h=i?1.074:1.66
     B(i*.802,.413,h4+.451,.707,.144,h,0x585857,screenWall)
     B(i*.803,.462,h4+.35,.781,.207,.118,colShade)
    }
   }else{
    B(-.743,.29,h4+.217,3.548,.157,.577,colShade)
   }
  })
 }
 // 两侧向南北开窗。底下三层是一圈厚白肋，顶层玻璃在黑檐下收进去。
 function longFace(x0,x1,z,dir,stairs,no){
  let span=x1-x0,n=round(span/(south?3.794:3.956)),unit=(span-.42)/n
  let cx=(x0+x1)*.5
  for(let j=0;j<3;j++){
   let y=F*j
   B(cx,z+dir*.209,y+(j?-.102:.501),span+.11,.462,j?.94:.469,colWall,stone)
   B(cx,z+dir*.047,y+3.239,span-.12,.137,.556,0xe8e9e2)
  }
  B(cx,z+dir*.062,h3+.022,span+.082,.514,.45,colTrim,6)
  B(cx,z-dir*.211,h4-.163,span+.414,1.273,.234,0x424347)
  for(let i=0;i<=n;i++){
   let x=x0+.21+i*unit
   B(x,z+dir*.125,.51,.509,.763,h3-.521,colTrim,stone)
   B(x,z+dir*.046,h3+.445,.134,.382,F-.544,colStairDark)
   if(i===n)break
   let a=x+.5*unit
   if(stairs.some(st=>st.dir===dir&&abs(a-st.x)<1.61))continue
   for(let j=0;j<3;j++){
    let y=F*j+(j?.862:.966),v=litV(no+dir,i,j)
    B(a,z+dir*.039,y,unit-.345,.156,2.383,0x233940,sash,v)
    B(a,z+dir*.174,y+.833,unit-.427,.148,.081,0x43484b)
    if(((i+no+dir)%4===1)&&j){
     B(a+.944,z+dir*.323,y+.065,.853,.42,.679,0xd3d2ca,condenser)
     B(a+.942,z+dir*.402,y-.047,1.033,.575,.126,colShade,6)
    }
   }
   B(a,z-dir*.281,h3+.385,unit-.053,.187,F-.519,colTopGlass,curtain,litV(no+3,i,4))
  }
 }


 function drawWing(cfg){
  const {x0,x1,zC,dW,courtDir,roofs,stairs,balcEnd,midPlat,seed}=cfg
  const w=x1-x0,xMid=(x0+x1)*.5
  // 1. 地面主体树障覆盖（仅覆盖楼翼占地，留空庭院）
  cover(xMid,zC,w+.4,dW+.4)

  const inset=2.336,main=w-inset,cx=xMid+inset*.5
  B(cx,zC,0,main+.159,dW+.21,.531,colPlinth,stone)
  B(cx,zC,.531,main,dW,h3-.531,colWall)
  B(cx,zC,h3-.16,main+.414,dW+.86,.34,colTrim,cornice)
  B(cx,zC,h3+.18,main,dW-.68,F-.36,colShade,stone)
  B(cx,zC,h4-.18,main+.746,dW+.826,.36,colTrim,cornice)
  for(let s of duo)longFace(x0+inset,x1,zC+s*dW*.5,s,stairs,seed)
  westFace(x0+inset,zC,dW,seed)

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
  drawGableEnd(x1,zC,dW,1,balcEnd[1],seed+2)

  // 6. 屋顶组合（人字坡屋顶 + 缺口露台 + 半缺口露台）
  for(let r of roofs){
   if(r.t==='gable')drawGableSeg(r.a===x0?x0+2.061:r.a,r.b,zC,dW,h4+.18,3.076,r.ovL,r.ovR,false,r.capE)
   else if(r.t==='half')drawHalfNotchSeg(r.a,r.b,zC,dW,h4+.18,3.076,courtDir)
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
  for(let z of colZs){
   B(xC,z,h1-.377,wB,.491,.292,colTrim,6)
   for(let s of duo)B(xC+s*(wB*.38),z,0,.496,.498,.573,colPlinth,stone)
  }
  for(let s of duo)B(xC+s*(wB*.38),0,h1-.292,.453,len,.199,colTrim,6)
  // 二三层结构楼板、屋面板与可积雪屋面
  B(xC,0,h2-.12,wB+.18,len,.28,colTrim,cornice)
  B(xC,0,h3-.16,wB+.28,len,.32,colTrim,cornice)
  B(xC,0,h3+.16,wB-.40,len-.20,.14,colDeck,roof)
  // 二三层内退通长玻璃窗带与外圈白柱/女儿墙
  for(let s of duo){
   const xf=xC+s*(wB*.5)
   // 南面院子西廊是两道敞口的白框，贯通的栏板遮到腰部。北院窄廊仍有两条深窗。
   if(south){
    for(let y of [h1,h2]){
     B(xf-s*.332,0,y+1.119,.082,len-.224,.081,colStairDark)
     for(let i=-5;i<=5;i++)B(xf-s*.324,i*1.934,y+.77,.077,.075,.361,colStair)
     B(xf-s*.11,0,y+F-.386,.319,len,.271,colTrim,6)
    }
   }else{
    B(xf-s*.613,0,h1+.96,.139,len-.36,F-1.10,colBridge,curtain,litV(5,1,2))
    B(xf-s*.613,0,h2+.96,.139,len-.36,F-1.10,colBridge,curtain,litV(5,2,3))
    for(let t of [h1,h2])B(xf-s*.288,0,t+.957,.717,len-.258,.113,colShade)
   }
   // 2-3层水平栏板
   B(xf-s*.06,0,h1+.26,.22,len-.10,.76,colTrim,cornice)
   B(xf-s*.06,0,h2+.16,.22,len-.10,.82,colTrim,cornice)
   // 屋顶女儿墙与压顶
   B(xf-s*.08,0,h3+.16,.28,len,.68,colTrim,cornice)
   B(xf-s*.08,0,h3+.84,.32,len,.10,colTrim,roof)
   // 竖向白色连廊框架柱
   const nCol=south?6:4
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

  // 从天井下看，浅色梁围住玻璃开口。侧墙在门洞内继续转折。
  for(let s of duo){
   B(xC,s*portalH,h1-.349,wC,.584,.366,colShade)
   B(xC,s*portalH,.419,3.667,.209,2.86,colBridge,sash,litV(8,s+4,1))
   B(xC,s*(portalH-.102),2.978,3.928,.349,.239,colShade,6)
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
    {t:'gable',a:-20.1,b:3.67,ovL:.45,ovR:0,capW:true,capE:false},
    {t:'half',a:3.67,b:16.271},
    {t:'flat',a:16.271,b:17.1,hatch:false,endW:false,endE:true}
   ]
  })
  drawWing({
   x0:-17.1,x1:20.1,zC:zS,dW,courtDir:-1,seed:4,
   balcEnd:[-1,1],
   midPlat:[-1.2,5.4],
   stairs:[{x:-6.4,dir:-1},{x:2.4,dir:1}],
   roofs:[
    {t:'gable',a:-17.1,b:-4.3,ovL:.45,ovR:0,capW:true,capE:false},
    {t:'half',a:-4.3,b:13.2},
    {t:'gable',a:13.2,b:20.1,ovL:0,ovR:.45,capW:false,capE:true}
   ]
  })
  drawWestBridge(-12.6,4.6,courtHalf)
  drawEastCorridor(12.2,8.6,courtHalf,4.6)
 }
}

// 教工宿舍面向三角院。西端阳台、四对起居窗与东端半层错开的梯窗按北立面排布。
function yEmployeeRooms(){
 const wall=0xf3f1e9,pale=0xf9f8f1,base=0xa9a89f,edge=0xc5c5bb,rail=0x555d60
 const tile=0x383a46,glass=0x384d54,shadow=0x2d424d,alum=0xb2b5ae
 const level=.42,F=3.024,eave=level+F*6,lower=eave-1.514
 const plaster=63,paired=55,sliding=51
 cover(-4.2,0,42.6,11.2)
 cover(21.3,.038,8.4,11.108)
 function pane(x,z,y,w,h,v,c=glass){
  const s=z<0?-1:1
  B(x,z+s*.061,y,w,.146,h,c,sash,v)
  B(x,z+s*.125,y-.092,w+.189,.247,.098,edge,cornice)
 }
 function portal(x,z,a,w){
  at(x,z,a,()=>{
   steps(w+.88,1.092,level,3,0xc6c0b3)
   at(0,.098,0,()=>gateGlass(w,3.077,.206,shadow,alum,4),level)
   for(let s of duo)B(s*(w/2+.084),.13,level,.18,.312,3.151,edge,stone)
   B(0,.531,3.584,w+.616,1.135,.134,pale,cornice)
   B(0,1.093,3.716,w+.632,.098,.072,rail)
   B(0,.715,3.566,.621,.266,.052,0xfae7be,bulb,.684)
  })
 }
 // 东侧后勤楼和西侧两层短廊之间，北墙底层有一组门窗。门退至墙后，前方留浅平台。
 B(-4.2,0,0,42.612,11.228,level,base,stone)
 B(-.937,0,3.744,36.074,11.2,eave-3.744,wall,plaster,-eave)
 B(-.937,1.534,level,36.074,8.132,3.324,wall,plaster,-3.712)
 for(let [u,v] of [[-18.974,-1.129],[2.831,17.1]])B((u+v)/2,-4.051,level,v-u,3.098,3.324,wall,plaster,-3.712)
 B(-22.237,.734,level,6.526,9.732,eave-level,wall,plaster,-eave)
 // 六层西端都有凹口，横向连窗退在白色栏板后面。窗扇按航拍的明暗差错开。
 for(let x of [-24.795,-19.679])B(x,-4.866,level,1.41,1.468,eave-level,wall,plaster,-eave)
 for(let j=0;j<6;j++){
  const y=level+j*F
  B(-22.237,-4.884,y,3.71,1.536,.18,edge,cornice)
  B(-22.237,-4.224,y+.18,3.53,.193,2.414,shadow,sliding,.238+.103*(j%4))
  for(let s of duo)B(-22.237+s*1.726,-4.672,y+.148,.149,1.044,2.559,alum,cornice)
  B(-22.237,-4.687,y+2.579,3.776,1.269,.111,0xc0bfb7,cornice)
  if(j){
   B(-22.237,-5.502,y+.179,3.74,.222,.803,0xe9e7e0,plaster,-y-.985)
   B(-22.237,-5.53,y+.968,3.78,.247,.092,edge,cornice)
   B(-22.237,-5.542,y+1.042,3.722,.108,.272,rail,25)
   B(-22.237,-5.537,y+1.309,3.803,.145,.087,rail,cornice)
   if(j===2||j===4)B(-22.801,-5.081,y+.19,.927,.351,.697,0xe3e1da,condenser,0,PI)
  }
 }
 const windows=[[-17.154,.977],[-13.806,1.716],[-11.026,1.672],[-7.118,1.687],[-4.317,1.674],[-.392,1.646],[2.384,1.726],[6.321,1.691],[9.117,1.692],[13.137,1.711]]
 for(let j=0;j<6;j++){
  const y=level+j*F
  for(let i=0;i<windows.length;i++){
   const [x,w]=windows[i]
   if(!j&&(i===4||i===5||i===6)||j<3&&i<3||j<4&&i===9)continue
   const v=.121+.0906*((i*11+j*5)%9)
   B(x,-5.648,y+.886,w,.147,1.504,i===0?shadow:v>.42?0x566064:0x3e5055,i?paired:sash,v)
   B(x,-5.691,y+.777,w+.213,.349,.113,edge,cornice)
   if(j===5)B(x,-5.702,y+2.393,w+.169,.25,.077,0xe0e0d7,cornice)
  }
 }
 // 两组窄竖管从檐槽落到矮屋顶，另两组接到院内的地面。
 for(let [x,start] of [[-18.542,.213],[-9.139,7.971],[4.39,.216],[16.637,11.988]]){
  B(x,-5.659,start,.134,.167,eave-start-.2,0xc9c7bd)
  B(x-.062,-5.741,start,.062,.089,eave-start-.168,0xa6a49c)
  for(let y=1.088;y<eave;y+=3.024)if(y>start)B(x,-5.739,y,.214,.178,.086,0x868780)
  B(x,-5.833,eave-.515,.219,.346,.295,edge,cornice)
  B(x,-5.791,start-.076,.202,.311,.246,base,cornice)
 }
 at(.852,-5.601,PI,()=>{
  steps(3.781,1.376,level,3,0xcbc6b7)
  B(0,-1.501,level-.007,3.96,3.066,.029,0xc5b9a8,stone)
  B(0,-2.185,.441,2.938,1.075,.036,0x7b6753)
  B(0,-1.567,3.718,3.981,3.123,.056,0xccc8ba,cornice)
  at(0,-2.911,0,()=>gateGlass(3.489,3.079,.196,shadow,0x939a98,4),level)
  for(let s of duo){
   B(s*1.863,-1.435,level,.209,2.857,.295,base,stone)
   B(s*1.912,-1.101,1.735,.148,1.414,1.216,0x53696b,curtain,.268)
   B(s*1.947,.124,.012,.296,.459,3.708,pale,plaster,-3.707)
   B(s*1.947,.116,.002,.412,.501,.553,base,stone)
   B(s*1.962,.364,2.447,.134,.123,.732,rail)
   B(s*1.962,.418,2.55,.085,.061,.514,0xffedcf,bulb,.721)
  }
  B(0,.519,3.661,4.256,1.478,.158,pale,cornice)
  B(0,1.192,3.812,4.308,.151,.087,rail,cornice)
  for(let z of [.432,-1.637])B(0,z,3.592,.736,.189,.091,0xffe3ac,bulb,.78)
 })
 B(-4.142,-5.679,.972,1.793,.196,.777,shadow,sash,.265)
 B(-4.142,-5.671,2.094,1.665,.191,.598,0x8c8980,screenWall)
 // 向东的楼梯落低半层，东山墙一条窄高玻璃缝，另侧是每层一个窄窗。
 B(21.3,.038,0,8.4,11.113,level,base,stone)
 B(21.3,.038,level,8.4,11.073,lower-level,pale,plaster,-lower)
 for(let j=0;j<5;j++){
  for(let [x,t] of [[18.945,2.764],[23.717,1.957]]){
   if(j<3&&x<21)continue
   pane(x,-5.497,level+F*j+t,1.065,x<21?1.121:.865,.233+.087*j,shadow)
  }
  B(25.565,4.693,level+j*F+.778,.144,.891,1.439,shadow,sash,.157+.111*(j%4))
  B(25.602,4.693,level+j*F+.665,.212,1.072,.118,edge,cornice)
 }
 // 东端檐口低半层。窄窗横槛对着半层平台，旁边整列蓝玻璃留浅色侧框。
 B(25.598,-2.437,.451,.166,1.249,lower-.798,0x253d48,curtain,.224)
 for(let j=0;j<5;j++){
  const h=level+j*F
  B(25.671,-2.436,h+2.835,.129,1.268,.293,0x63696c,cornice)
  B(25.696,-2.446,h+1.714,.082,1.238,.089,0x445861)
 }
 for(let s of duo)B(25.638,-2.437+s*.649,.445,.3,.136,lower-.645,0x535e63)
 B(25.696,-2.436,.441,.128,.085,lower-.921,0x475357)
 B(25.732,-5.044,.339,.155,.174,lower-.445,edge)
 for(let y of [1.239,5.551,10.693,14.474])B(25.731,-5.053,y,.236,.241,.086,rail)
 B(25.665,-5.052,lower-.43,.323,.251,.198,base,cornice)
 B(24.227,-5.619,11.56,2.785,.154,.116,0xa86256,cornice)
 B(22.933,-5.618,11.298,.161,.165,.357,0x9e6056,cornice)
 // 西侧短廊屋面有单台外机，底层的架空开口衔接三角院斜道，檐下柱子退进铺地边。
 cover(-13.416,-7.678,9.123,4.118)
 B(-13.416,-7.687,3.852,9.123,4.174,3.549,wall,plaster,-7.399)
 B(-13.416,-7.687,3.799,9.254,4.239,.159,edge,cornice)
 B(-13.416,-7.687,7.401,9.129,4.183,.112,0x484547,roofFelt)
 B(-13.416,-7.688,0,9.23,4.254,.077,0xb6ac97,stone)
 B(-13.416,-9.768,3.69,9.281,.29,.238,pale,cornice)
 B(-13.416,-9.842,3.915,9.343,.242,.082,rail,cornice)
 for(let s of duo){
  const px=-13.416+s*4.353
  B(px,-9.5,.066,.421,.539,3.761,pale,plaster,-3.783)
  B(px,-9.5,.029,.534,.676,.597,base,stone)
  B(px,-9.439,3.541,.694,.771,.227,edge,cornice)
  B(px,-7.684,7.51,.183,4.183,.501,pale,plaster)
  B(px,-7.684,7.991,.229,4.207,.077,rail,cornice)
  B(-13.416,-7.684+s*2.005,7.513,9.076,.181,.473,pale,plaster)
  B(-13.416,-7.684+s*2.005,7.987,9.173,.206,.068,rail,cornice)
  B(-13.416+s*2.148,-9.833,4.492,2.78,.151,1.685,glass,sliding,.302+s*.128)
  B(-13.416+s*2.148,-9.891,4.382,2.992,.306,.119,edge,cornice)
  B(-13.416+s*2.84,-5.669,1.186,1.757,.156,1.913,shadow,paired,.349)
  B(-13.416+s*2.84,-5.759,1.073,1.935,.318,.115,edge,cornice)
  B(-13.416+s*2.474,-8.415,3.674,.876,.374,.153,0xffebcd,bulb,.646)
 }
 for(let x of [-16.59,-15.945])B(x,-6.318,7.51,.136,.883,.122,base)
 B(-16.285,-6.294,7.619,.947,.623,.727,0xe8e8df,condenser,0,PI)
 B(-16.939,-5.994,7.639,.425,.109,.157,base)
 B(-8.805,-9.538,.185,.114,.13,7.744,base)
 B(-8.802,-9.677,.097,.157,.292,.192,rail)
 portal(-13.416,-5.774,PI,3.086)
 // 背面受林荫遮挡，沿用成组阳台和两处单元门。两侧竖墙连接楼板和栏板。
 for(let row=0;row<2;row++){
  const n=row?2:7,span=row?8.4:42.6,left=row?17.1:-25.5,bay=span/n,h=row?lower:eave
  for(let i=row?1:0;i<=n;i++)B(left+i*bay,5.98,level,.212,.824,h-level-.226,wall,stone)
  for(let j=0;j<(row?5:6);j++){
   const y=level+j*F
   if(!row&&j<2){
    for(let [start,count] of [[0,2],[3,2],[6,1]])B(left+(start+count*.5)*bay,6.026,y,count*bay,.895,.19,edge,cornice)
   }else B(left+span*.5,6.026,y,span+.159,.895,.19,edge,cornice)
   for(let i=0;i<n;i++){
    const x=left+bay*(i+.5)
    if(!row&&!j&&(i===2||i===5)){portal(x,5.6,0,2.736);continue}
    pane(x,row?5.565:5.6,y+.369,bay*.713,2.18,.224+.077*((i*5+j*7)%8))
    if(j){
     B(x,6.326,y+.19,bay-.135,.18,.693,pale,stone)
     B(x,6.33,y+.883,bay-.176,.107,.234,rail,screenWall)
     B(x,6.334,y+1.117,bay-.144,.18,.075,rail,cornice)
    }
   }
  }
 }
 // 两坡分段出檐，内填山墙。东头只留一个风帽，主坡五个，两两靠拢。
 function roofPart(cx,w,h,n,vents){
  const rise=.273*n
  B(cx,.124,h-.238,w+.259,11.918,.251,pale,cornice)
  for(let j=0;j<n;j++){
   const d=6.027-j*.61,y=h+j*.273
   if(j===n-1)B(cx,.11,y,w+.414,1.287,.296,tile,pantile)
   else{
    B(cx,0,y,w,2*d-1.364,.273,pale,stone)
    for(let s of duo)B(cx,s*(d-.303)+.11,y,w+.414,.794,.296,tint(tile,.968+j*.014),pantile)
   }
  }
  B(cx,.11,h+rise,w+.478,1.176,.213,0x51535c,roof)
  B(cx,-5.94,h-.091,w+.423,.218,.191,rail,cornice)
  B(cx,-5.821,h-.233,w+.485,.361,.17,0xb2aea3,cornice)
  for(let x of vents){
   B(x,-1.862,h+1.407,.553,.604,.992,0xe5e2d9,stone)
   B(x,-1.862,h+2.382,.607,.637,.131,0x545661,screenWall)
   B(x,-1.862,h+2.514,.781,.747,.107,0xe8e3d8,roof)
  }
 }
 roofPart(-4.2,42.6,eave,10,[-13.816,-4.246,.041,9.284,13.455])
 roofPart(21.3,8.4,lower,10,[22.941])
}


function yMessGrounds(){
 reserve(126.866,195.469,57.231,55.625)
 reserve(121.92,171.569,37.22,19.779)
 reserve(151.613,181.043,18.342,20.674)
 fill([[98.223,178.927],[123.563,158.876],[158.818,193.142],[160.174,198.166],[145.997,216.653],[112.254,215.756],[99.741,212.075]],'#c1bba9')
 rect(108.887,213.214,14.414,6.869,'#d2c9b9',0,.911)
 at(125.145,191.329,.713,()=>{
  rect(...dot(4.339,-22.712),24.894,6.482,'#c8bfab',A,.432)
  rect(...dot(18.721,29.253),4.628,2.334,'#cfc8b7',A,.443)
  rect(...dot(24.319,3.179),9.724,9.229,'#d4cabc',A,.666)
 })
 // 卫星图上白色支路在东面折成十字，西侧树带隔开食堂和南区水泥球场。
 const saved=seed
 rect(99.141,195.613,3.935,31.743,'#8f9e62',0,.667)
 rect(99.883,192.373,3.869,23.42,'#758948',0,.604)
 track([[101.97,178.763],[101.952,205.731],[102.618,212.984],[124.612,214.037]],1.809,'#cbc1ae')
 track([[153.237,165.711],[155.728,168.846]],2.166,'#d1cbbe')
 track([[153.229,165.715],[150.693,162.956]],2.211,'#d5ccbc')
 track([[148.488,178.677],[157.224,190.082],[161.628,196.417],[156.727,204.224],[147.186,213.203]],2.881,'#b9b39e')
 track([[116.719,212.29],[117.717,218.674]],3.899,'#c1b6a4')
 rect(115.385,217.016,9.772,.312,'#b2a993')
 for(let s of [-1,0,1])rect(115.365+s*3.173,214.406,.139,8.517,'#a49788')
 for(let k=0;k<5;k++){
  const x=103.277+k*2.299,z=176.801-k*1.977
  rect(x,z,2.111,.186,'#e3dbc9',.713)
 }
 for(let [x,z,u,v] of [[99.372,182.161,99.446,187.542],[99.449,194.761,99.451,202.286],[99.46,205.305,99.577,207.745],[149.085,183.004,155.824,191.127],[154.714,208.163,159.209,203.896],[136.431,215.411,141.855,215.118],[119.924,160.911,124.236,158.371]]){
  hedge(x,z,u,v,1.116,.783,0x58733b)
 }
 for(let [x,z,h,t] of [
  [98.866,179.891,9.827,.42],[99.028,188.374,9.939,.278],[98.911,193.963,8.643,.382],[98.868,203.147,10.406,.339],
  [98.815,212.191,10.141,.391],[99.701,223.413,11.61,.157],[107.38,224.381,9.122,.269],[115.812,225.315,8.779,.488],
  [127.977,221.769,8.296,.459],[137.184,221.562,8.767,.223],[159.965,214.077,10.255,.366],[164.554,208.426,10.117,.287],
  [164.566,201.741,9.819,.197],[165.489,181.473,10.226,.369],[157.929,176.527,10.86,.138],[151.411,172.283,9.783,.341],
  [141.544,160.21,9.911,.292],[134.495,158.352,10.997,.249],[122.52,157.561,9.975,.277],[108.815,152.243,9.537,.486],
  [100.031,156.981,9.623,.279],[107.537,143.944,8.251,.152],[128.363,140.725,8.687,.372],[140.431,138.318,8.219,.212]
 ]){
  tree(x,z,h,t,{trunk:.478,crown:.865})
  if(t<.339)bush(x+.951,z-.525,2.083,0x628344)
 }
 at(169.762,220.804,-.278,eastBankWillow)
 for(let [x,z] of [[98.783,172.683],[101.225,215.441],[156.885,210.829],[157.07,168.324],[126.116,152.897]])lamp(x,z)
 seed=saved


}

// 第二食堂有两个相交的坡顶。西厅朝向球场，东厅顺着教工宿舍的斜路转向，北面退一层。
function ySecondMess(){
 const wall=0xf4f2e9,stoneBase=0xb4b0a6,trim=0xfbfaf0,edge=0xcccac4,ash=0x7b7779
 const frame=0xbcbeb9,glass=0x354952,dark=0x293c48,tile=0x343843,cap=0x585963
 const a=.713,ha=15.168,hw=15.006,deck=10.022,plaster=63
 function block(x,z,u,v,h,c=wall,base=.57){
  const w=u-x,d=v-z
  cover((x+u)*.5,(z+v)*.5,w,d)
  B((x+u)*.5,(z+v)*.5,0,w,d,base,stoneBase,stone)
  B((x+u)*.5,(z+v)*.5,base,w,d,h-base,c,c===wall?plaster:stone,-h)
 }
 function lip(x,z,u,v,h=deck){
  stroke(x,z,u,v,h,.223,.677,trim,stone,.057)
  stroke(x,z,u,v,h+.677,.237,.077,cap,cornice,.089)
 }
 function glazing(x,z,y,w,h,v=.36,type=sash){
  B(x,z+.063,y,w,.16,h,glass,type,v)
  B(x,z+.116,y-.128,w+.202,.274,.131,edge,cornice)
 }
 function highWindow(x,w,tintV){
  B(x,.063,1.052,w,.134,8.128,dark,curtain,tintV)
  B(x,.112,4.694,w+.047,.137,.253,0x616668,cornice)
  B(x,.132,.932,w+.156,.264,.121,stoneBase,cornice)
  for(let z of duo)B(x+z*(w*.5+.062),.09,.892,.136,.278,8.446,trim,stone)
 }
 function porch(width,depth,north=false,open=false){
  const top=.744,h=4.571,d=depth,w=width
  B(0,d*.5,0,w-.378,d,top,0xd4cec1,stone)
  B(0,d-.07,top-.207,w-.275,.162,.222,0x9c988f,stone)
  at(0,d,0,()=>steps(w-.251,1.611,top,4,0xccc5b7))
  for(let x of [-.425,-.25,.25,.425]){
   B(x*w,d-.411,top,.53,.523,.374,0x6d6c6a,stone)
   B(x*w,d-.411,top+.373,.406,.41,h-top-.469,trim,stone)
  }
  B(0,d*.5,h-.19,w+.7,d+.119,.214,0x686b6a,cornice)
  B(0,d*.5,h,w+.832,d+.178,.403,trim,cornice)
  B(0,d*.5,h+.385,w+.874,d+.218,.139,0xb8b7ab,roof)
  for(let s of duo){
   B(s*w*.273,d*.48,h-.241,.678,.273,.063,0xfff3d4,bulb,.788)
   if(!open)for(let j=0;j<5;j++){
    const z=d+.161+j*.35,y=top-j*.161
    B(s*(w*.5-.293),z,y,.062,.075,.894,0x626863)
    B(s*(w*.5-.293),z,y+.864,.093,.382,.073,0x535457)
   }
  }
  if(open)return
  const doorW=w*.708
  at(0,.121,0,()=>gateGlass(doorW,3.481,.257,dark,frame,8),top)
  for(let i=-1;i<=1;i+=2)B(i*doorW*.301,.274,1.507,.067,.151,1.23,0xc3aea0,6)
  if(!north){
   for(let s of duo)B(s*(w*.5-.051),.651,top,.218,1.349,3.722,edge,stone)
  }
 }
 // 正交西厅的坡面与斜向东厅在屋脊旁相交。两道屋脊的高度错开，避免瓦片共面。
 function pitch(cx,cz,w,d,h,rise,stepsN,cutWest=false){
  const dz=(d*.5-.486)/stepsN,dy=rise/stepsN
  for(let j=0;j<stepsN;j++){
   const z=d*.5-j*dz,level=h+j*dy
   B(cx,cz,level,w-.572,2*z-.842,dy,wall,plaster,-deck)
   for(let s of duo){
    const over=cutWest?.595:.388
    B(cx,s*(z-dz*.45)+cz,level,w+over,dz+.188,dy+.016,tint(tile,1+j*.008),pantile)
   }
  }
  B(cx,cz,h+rise,w+.654,1.364,.214,0x4a4d54,roof)
  B(cx,cz,h+rise+.204,w+.729,.443,.149,cap,cornice)
 }
 // 向西错开的窄高窗和楼梯间。女儿墙在西南转角收进深灰侧墙。
 block(-19.675,-1.53,10.846,19.835,hw)
 block(-22.563,-1.559,-19.681,19.688,deck-.038)
 B(-21.118,9.073,deck-.042,2.912,21.268,.147,0x706961,roof)
 lip(-22.541,-1.467,-22.541,19.681,deck+.083)
 lip(-22.541,19.681,-19.628,19.681,deck+.083)
 at(-22.562,0,-H,()=>{
  for(let j=0;j<8;j++)highWindow(2.157+j*2.277,1.038,.23+.076*(j%5))
 })
 at(-19.675,0,-H,()=>{
  for(let j=0;j<2;j++)glazing(6.841+j*6.552,0,11.301,3.052,2.413,.233+j*.167)
 })
 // 西北侧的高白楼梯间有两个高度，檐口上只露一条深色压顶线。
 block(-20.945,-6.377,-15.793,-1.39,18.947)
 block(-22.382,-4.792,-20.92,-.475,15.854,0xe7e5dc,.545)
 for(let [x,z,w,d,h] of [[-18.368,-3.881,5.184,5.073,18.947],[-21.666,-2.629,1.506,4.374,15.854]]){
  B(x,z,h,w,d,.155,0x706c68,roof)
  for(let s of duo){
   B(x,z+s*(d/2-.076),h+.131,w,.159,.362,edge,cornice)
   B(x+s*(w/2-.078),z,h+.131,.16,d,.379,trim,cornice)
  }
 }
 for(let j=0;j<4;j++){
  const y=1.156+j*4.427
  B(-17.954,-6.454,y,1.306,.162,2.691,dark,curtain,.187+j*.119)
  B(-17.954,-6.531,y+1.369,1.289,.116,.123,0x334953)
  B(-17.954,-6.497,y-.112,1.522,.391,.115,0xd2ceca,cornice)
  B(-21.026,-5.582,y+.154,.164,.781,2.441,dark,curtain,.242+j*.127)
  B(-21.063,-5.582,y+.117,.247,.917,.131,edge,cornice)
  for(let s of duo)B(-17.954+s*.732,-6.473,y-.065,.139,.262,2.893,trim,stone)
  if(j<3){
   B(-22.478,-3.323,y+.642,.172,.771,.811,dark,screenWall,.248)
   B(-22.503,-3.323,y+.573,.273,.943,.091,edge,cornice)
  }
 }
 B(-20.747,-6.492,.531,.137,.182,18.294,0xb8b4ac)
 B(-20.739,-6.447,18.727,.693,.204,.227,0xaba9a1,cornice)
 B(-22.495,-.956,.467,.162,.167,15.498,0xb9b4a9)
 B(-18.335,-6.487,18.793,5.313,.309,.198,0xd6d0c8,cornice)
 B(-19.764,1.481,13.875,.187,1.574,2.198,dark,sash,.314)
 B(-22.659,1.417,11.648,.107,.577,.738,dark,sash,.221)
 B(-21.143,1.377,10.128,2.898,2.528,3.317,wall,plaster,-deck)
 B(-21.163,1.417,13.406,2.979,2.677,.169,ash,cornice)
 // 南侧可见深灰竖墙。树后的门窗分格和低廊长度按西立面的开间补足。
 block(-22.774,19.457,-16.862,21.231,14.219,0x62656a,.558)
 B(-19.818,20.315,14.218,6.147,2.181,.187,0x464944,roof)
 for(let j=0;j<3;j++){
  B(-20.192,21.277,1.225+j*4.466,2.661,.166,2.318,dark,screenWall,.226)
  B(-22.865,20.315,1.318+j*4.321,.184,.862,2.601,glass,sash,.181)
 }
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){
  if(!j&&i===1)continue
  glazing(-14.437+4.527*i,19.834,1.136+j*4.775,3.386,2.933,.168+.11*((i+j*2)%6),sash)
 }
 at(-9.938,19.85,0,()=>porch(5.371,1.629,true))
 for(let x of [-16.329,-11.912,-7.38,-2.789,1.716,6.117])B(x,19.981,.553,.227,.385,13.781,trim,stone)
 B(-4.379,19.929,14.731,30.697,.237,.29,trim,cornice)
 at(-4.413,9.135,0,()=>pitch(0,0,31.229,21.307,hw,3.124,13,true))
 // 东厅从西厅折向东北，两道山墙交错。白色大露台上有一排屋顶字牌。
 at(0,0,a,()=>{
  block(-5.538,-7.066,13.919,25.371,ha,wall,.588)
  at(4.191,9.135,H,()=>pitch(0,0,32.87,20.254,ha,3.365,14))
  B(4.181,-7.09,14.891,19.532,.272,.263,edge,cornice)
  B(4.188,25.408,14.899,19.519,.24,.251,edge,cornice)
  // 主厅北面两扇横窗向下对着前廊。最西一扇顺楼梯间方向折过去。
  cover(4.938,-13.293,21.196,12.458)
  B(4.938,-13.293,0,21.196,12.458,.586,stoneBase,stone)
  B(4.938,-10.554,.586,21.196,6.98,3.859,wall,plaster,-deck)
  B(4.938,-13.293,4.442,21.196,12.458,deck-4.442,wall,plaster,-deck)
  B(4.938,-13.295,deck,21.291,12.497,.103,0x65615b,roof)
  lip(-5.651,-19.523,15.531,-19.523,deck+.103)
  lip(15.532,-19.522,15.532,-7.182,deck+.103)
  lip(15.533,-7.185,14.105,-7.185,deck+.103)
  at(3.886,-19.522,PI,()=>{
   // 照片只拍到上层，檐下按窗间距内收。进深保留一段能上台阶走入的门厅。
   for(let [x,w] of [[-8.32,6.66],[7.268,4.556]]){
    B(x,-2.752,.585,w,5.504,3.862,wall,plaster,-deck)
    B(x,.046,4.196,w,.204,.274,trim,cornice)
   }
   for(let x of [-5.432,4.281]){
    B(x,.032,5.366,6.795,.104,3.382,dark,curtain,.249)
    for(let s of duo){
     glazing(x+s*1.715,.067,5.382,3.315,3.256,.353+s*.079,sash)
     B(x+s*3.434,.15,5.241,.159,.423,3.582,trim,stone)
    }
    B(x,.185,5.362,.144,.193,3.352,0x797974)
    B(x,.253,7.992,6.747,.098,.122,0x444e51)
    B(x,.162,8.631,7.042,.353,.174,0xe3e1da,cornice)
   }
   for(let x of [-7.511,7.081]){
    glazing(x,.01,1.148,3.054,2.665,.273)
    B(x,.198,3.207,3.107,.127,.119,0x445258)
   }
   for(let x of [-5.169,5.169])B(x,.037,.565,.319,.597,3.857,edge,stone)
   B(0,-2.661,.568,10.019,5.554,.176,0xc7c3b8,stone)
   B(0,-2.654,4.322,9.985,5.558,.137,0xb5aea0,cornice)
   B(0,-3.898,.749,5.06,1.866,.038,0x994339)
   B(0,-5.364,.732,9.981,.199,3.641,0xa59f97,stone)
   at(0,-5.162,0,()=>gateGlass(7.884,3.433,.225,dark,frame,8),.744)
   B(0,-4.994,2.177,7.817,.114,.114,0xc3a073)
   for(let s of duo){
    B(s*3.568,-.062,.746,2.768,.194,3.485,0x485e65,curtain,.36)
    B(s*3.568,.074,2.158,2.776,.131,.102,0xd0aa62)
    for(let t of [2.132,3.643,4.854])B(s*t,.076,.737,.127,.202,3.561,frame)
    B(s*2.089,-.91,.788,.163,1.812,3.427,0x42575e,curtain,.31)
    B(s*2.086,-1.758,.759,.195,.118,3.483,frame)
    for(let h of [.754,4.097])B(s*2.083,-.914,h,.172,1.804,.143,frame)
    B(s*1.954,-1.641,1.805,.119,.092,1.019,0xb6b9b5,6)
    for(let x of [1.422,3.86])B(x*s,-2.434,4.238,1.07,.321,.103,0xfff5d6,bulb,.829)
    B(s*4.914,-2.662,.759,.183,5.367,.567,stoneBase,stone)
    B(s*4.938,-3.296,1.732,.211,2.491,1.487,0x35505d,curtain,.244)
   }
   B(0,.075,4.169,9.946,.247,.224,frame,cornice)
   porch(10.284,2.672,true,true)
   for(let s of duo){
    B(s*4.372,1.083,4.305,.347,2.575,.176,edge,cornice)
    for(let k of [2.13,2.68,3.26,4.156])B(s*4.856,k,.729-(k-2.447)*.355,.077,.099,1.056,ash)
    overheadBar(s*4.856,2.067,1.904,s*4.856,4.297,1.123,.082,cap)
   }
  })
  for(let i=0;i<3;i++){
   const x=11.441-4.205*i
   B(x,-7.144,11.129,3.314,.193,2.254,dark,sash,.261+.078*i)
   B(x,-7.249,10.994,3.539,.277,.137,edge,cornice)
   B(x,-7.275,12.794,3.313,.08,.077,frame)
  }
  at(-2.735,-8.789,-.459,()=>{
   B(0,.529,10.104,7.716,1.186,4.179,0xeeeae2,stone)
   B(0,.438,14.251,7.865,1.425,.268,edge,cornice)
   B(0,.337,14.517,7.991,1.473,.122,cap,cornice)
   for(let s of duo)B(s*1.829,-.157,11.228,3.113,.204,2.387,dark,sash,.252+s*.087)
  })
  // 校方航拍 201.46 秒可分辨出前排五块白底字牌，后排才是风机。分辨率不够辨字，保留远看的深浅轮廓。
  const flecks=[
   [11,9,14,18,8],[14,6,10,10,8],[2,6,14,14,9],[6,12,10,6,4],[6,10,10,14,8]
  ]
  for(let i=0;i<5;i++){
   const x=8.041-i*2.69
   at(x,-15.798,PI,()=>{
    B(0,-.381,10.121,1.497,1.072,.102,0x6c6257,cornice)
    for(let s of duo){
     B(s*.543,.016,10.182,.082,.083,1.329,0x5b514c)
     overheadBar(s*.54,-.841,10.226,s*.54,.022,11.468,.069,0x635f5a)
    }
    B(0,.022,10.269,1.52,.168,1.43,0x8b7873,6)
    B(0,.114,10.331,1.397,.083,1.314,0xfff6eb,6)
    for(let row=0;row<5;row++)for(let n=0;n<5;n++)if(flecks[i][row]&(16>>n)){
     B((n-2)*.209,.178,11.343-row*.208,.214,.047,.216,(i+row+n)%3?0xa2675c:0x913e37,6)
    }
   })
  }
  B(2.667,-15.046,10.244,12.035,.102,.127,0x85776a,cornice)
  for(let x of [.151,8.927]){
   B(x,-8.456,10.109,1.037,1.093,1.924,trim,stone)
   B(x,-9.029,10.267,.886,.126,1.561,0x384244,screenWall)
   B(x,-8.464,12.003,1.11,1.152,.114,edge,cornice)
  }
  B(10.392,-8.573,10.12,1.102,1.062,1.883,edge,condenser)
  // 向东突出的是整条灰色采光翼，北端是盲墙，天窗内退到屋顶边缘之后。
  block(13.85,-1.259,20.96,25.203,13.849,0x827c79)
  B(17.404,11.968,13.848,7.11,26.493,.124,0x777474,roof)
  for(let s of duo)lip(13.895,11.971+s*13.207,20.986,11.971+s*13.207,13.955)
  lip(20.933,-1.22,20.933,25.2,13.956)
  for(let j=0;j<4;j++){
   const z=1.871+j*6.573
   B(17.551,z,13.974,3.175,4.816,.493,edge,cornice)
   B(17.553,z,14.443,2.742,4.392,.152,0x72868c,curtain,.344)
   for(let i=-1;i<=1;i++)B(17.534,z+i*1.114,14.572,2.781,.091,.094,frame,cornice)
  }
  at(20.957,0,H,()=>{
   for(let j=0;j<3;j++)for(let i=0;i<6;i++){
    if(!j&&i<2)continue
    glazing(-1.189-i*4.389,0,1.11+j*4.467,2.931,2.673,.176+.12*((i+j*2)%5),j?sash:screenWall)
   }
   at(-3.082,.082,0,()=>porch(6.631,2.212,true))
  })
  at(15.541,-13.393,H,()=>{
   for(let x of [-4.154,-2.121,-.104,1.908,3.935])highWindow(x,.862,.332)
  })
  // 东南尽端保留一段向南伸出的踏步，实景看不清的门扇和扶手沿用邻厅做法。
  for(let i=0;i<3;i++){
   for(let j=0;j<4;j++){
    if(!i&&j<3)continue
    glazing(-3.274+4.943*j,25.379,1.184+i*4.911,3.506,2.844,.154+.121*((i+j*3)%6))
   }
   glazing(17.384,25.197,1.341+i*4.413,4.69,2.683,.29,screenWall)
  }
  at(2.001,25.418,0,()=>porch(11.407,3.365))
  for(let x of [-5.326,9.788,13.359])B(x,25.516,.457,.366,.276,13.846,trim,stone)
  B(2.02,31.234,0,10.941,2.187,.077,0xbeb8ad,stone)
 })
 // 露台边缘斜折，顺白色楼梯塔的侧面收尾。上方山墙与露台内侧之间是带窄窗的矮檐。
 block(-15.865,-10.359,-12.691,-1.344,deck-.131,wall,.542)
 B(-14.273,-5.843,deck-.136,3.211,9.031,.221,0x615d57,roof)
 at(-16.571,-8.685,-1.367,()=>{
  B(0,-.588,0,4.953,1.189,.593,stoneBase,stone)
  B(0,-.584,.582,4.953,1.167,9.427,wall,plaster,-deck)
  B(0,-.532,9.973,4.991,1.301,.112,0x756b65,roof)
  for(let j=0;j<2;j++){
   const h=1.225+j*4.229
   glazing(0,.014,h,3.621,2.887,.244)
   B(0,.176,h+2.292,3.677,.097,.088,0x535552)
   B(.109,.181,h,.115,.089,2.937,0x586464)
   B(0,.074,h+2.877,3.845,.303,.115,edge,cornice)
  }
  lip(-2.536,.017,2.471,.017,10.068)
 })
 B(-13.051,-2.779,10.028,5.568,2.891,4.383,wall,plaster,-deck)
 B(-13.051,-2.831,14.379,5.811,3.094,.238,edge,cornice)
 B(-13.044,-2.89,14.601,5.853,3.111,.111,cap,cornice)
 for(let x of [-14.393,-12.233]){
  B(x,-4.278,11.032,1.175,.182,2.462,dark,sash,.264)
  B(x,-4.37,10.953,1.357,.269,.132,edge,cornice)
 }
 B(-15.275,-4.384,10.164,.117,.167,4.267,0x8b8982)
}

// 图书馆环湖小径。所有栈桥都登记为真实路段，水面只在桥面宽度内允许行走。
function yLibraryPromenade(){
 const bank=[]
 const section=(ps,w,type,walkWidth)=>bank.push({ps,w,type,walkWidth})
 const arc=Array.from({length:25},(_,i)=>[57+47.331*sin(i*PI/24),-6-47.331*cos(i*PI/24)])
 section([[5.906,-44],[7.085,-49.91],[15.951,-52.34],...arc,[32,39]],4.16,'stone',5.382)
 section([[-40,-44],[5.906,-44]],3.097,'timber')
 for(let x of [-40,-24,-8])section([[x,-28],[x,-44]],3.097,'timber')
 section([[5.906,-44],[5.906,-34],[-40,-34]],4.263,'stone')
 section([[-54,-34],[-40,-34]],4.991,'stone')
 // 一教的荷花池边。石柱之间串联的铁链与沿岸的低灯在校景近照中都能看清。
 section([[-46.213,-34],[-46.213,-99.16],[-46.213,-117]],2.737,'pebble')
 return bank
}

// 图书馆西广场。两组四角带小方块的拼花铺到草坪边，南侧方池与四只圆盆交错。
// 石线、拼花都画进地面底图，俯视和贴地步行时只有一层铺地。
function yLibraryWestSquare(){
 const grout='#8e8781',border=0xc7c0b4
 rect(-24.814,-1.106,77.265,66.118,'#d5cbc0')
 rect(-20.962,35.249,58.494,11.125,'#d5cbc0')
 for(let s of duo){
  for(let i=0;i<7;i++)rect(-61.271+11.353*i+s*.501,-1.823,.195,64.711,grout)
  for(let i=-2;i<3;i++)rect(-26.672,-6+i*11.362+s*.509,73.307,.193,grout)
  rect(-24.326,32.961+3.889*s,52.528,.172,grout)
  rect(-24.326,32.957+6.813*s,52.591,.178,grout)
 }
 function mosaic(x,z,n){
  const step=2.164,span=step*n
  rect(x,z,span+.661,span+.687,'#a29588')
  rect(x,z,span+.298,span+.309,'#ded4ca')
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const u=x+(i+.5-n*.5)*step,v=z+(j+.5-n*.5)*step
   rect(u,v,2.051,2.038,['#8b5046','#825044','#714742','#81493c'][(j*3+i+1)%4])
   rect(u,v+.063,.253,1.369,'#705350')
   rect(u+.649,v-.651,.586,.578,(i+j)%2?'#704e42':'#9c6150')
   if(i&&j)rect(u-step*.5,v-step*.5,.373,.398,'#604e4b')
  }
 }
 for(let x of [-44.236,-21.53]){
  mosaic(x,-6,4)
  for(let u of duo)for(let v of duo)mosaic(x+7.461*u,-6+7.474*v,2)
 }
 // 成组的小圆花盆和方石花坛。有些花盆里只种地被，树的位置留出步道。
 for(let i=0;i<7;i++)for(let j=0;j<2;j++){
  const x=-46.651+i*7.351+(i===6?.312:0),z=28.969+j*7.844
  if((i+j)%2){
   rect(x,z,5.311,5.396,'#948d84')
   for(let s of duo)for(let t of duo){
    const u=x+s*1.806,v=z+t*1.831
    // 俯拍 sj1362。每组四个圆盆，两株小树在对角上，盆缘下退一圈凹线。
    const az=i*1.723+s+t*.608,treeIn=s===t,red=(i+t)%3===0
    const n=mobile?8:12
    ring(u,v,.009,.882,.136,.487,border,stone,n)
    ring(u,v,.484,.908,.176,.115,0xd7cfc2,stone,n)
    B(u,v,.034,1.492,.61,.503,0x7e664d,10)
    B(u,v,.035,.613,1.484,.506,0x816548,10)
    B(u,v,.041,1.109,1.115,.496,0x826543,10)
    if(treeIn)at(0,0,0,()=>tree(u,v,5.55+.695*cos(2*i+t),.489,{trunk:.477,crown:.621,evergreen:false}),.481)
    for(let k=0;k<5;k++){
     let a=az+k*TAU/5,d=treeIn?.498:.388
     let x=u+d*sin(a),z=v+d*cos(a),w=treeIn?.398:.506,h=.143+.053*cos(4*a)+(!treeIn?.107:0)
     B(x,z,.508,w,.85*w,h,red?0x854742:k%2?0x778c47:0x627943,pine,0,a)
     B(x+.046,z-.03,.471+h,.243,.26,.104+.053*sin(a),red?0xab454e:0x839847,pine,0,a+.21)
     if(k%2===0)B(x,z,.556+h,.146,.134,.088,red?0xf8b384:0xfee8a7,37,.57,a)
    }
    if(!treeIn)B(u,v,.483,.498,.462,.459,red?0x974842:0x65803b,pine,0,az)
   }
  }else{
   // 方池采用四边压顶，里面露一线种植土；中间是略高的方形花心。
   B(x,z,.004,5.309,5.353,.293,border,stone)
   B(x,z,.283,4.861,4.868,.094,0x715b41,10)
   for(let side of duo){
    B(x,z+side*2.531,.284,5.387,.336,.119,0xddd4c5,stone)
    B(x+side*2.53,z,.284,.325,4.724,.119,0xd8d0bd,stone)
   }
   for(let k=0;k<16;k++){
    const a=floor(k/4)*H,dx=-1.953+.978*(k%4),u=x+dx*cos(a)+1.96*sin(a),v=z-dx*sin(a)+1.96*cos(a)
    const h=.226+.093*sin(k*2.73+x)
    B(u,v,.344,1.021,.823,h,0x627e3a,pine,0,a)
    B(u+.063,v+.075,.309+h,.743,.589,.148+.063*cos(k+x),k%2?0x709433:0x809e48,pine,0,a+.157*sin(k))
    if(!mobile&&k%3!==1)B(u-.223,v-.151,.284+h,.267,.274,.242+.073*cos(k),0x78a14d,38,.77,a+.54)
   }
   for(let k=-1;k<=1;k++)for(let l=-1;l<=1;l++){
    const h=.397+.189*cos(k*1.622)*cos(l*1.68)
    B(x+.992*k,z+.99*l,.329,1.022,.995,h,0x708b41,pine)
    B(x+.971*k,z+.989*l,.316+h,.734,.745,.146,(k+l)%2?0x8d9b41:0x718431,pine,0,.116*(k+l))
    if(k*l===0)for(let j of duo){
     const a=x+.94*k+j*.189,b=z+.95*l+j*.086
     B(a,b,.417+h,.103,.113,.187,0x6f863a,38,.68,j*.314)
     B(a,b,.558+h,.216,.181,.107,j<0?0xf4bd74:0xef9576,37,.68,j*.314)
    }
   }
  }
 }
 // 正门北侧是小绿岛，南端的小门旁有一排靠花池停放的车。
 for(let s of duo){
  const z=s>0?29.861:-27.689,x=6.923
  B(x,z,.011,4.027,8.133,.362,border,stone)
  B(x,z,.36,3.72,7.846,.638,0x506934,pine)
  for(let j=-1;j<=1;j++){
   const v=z+j*2.501,h=1.697+(s>0?.793:.266)*cos(2*j+.112)
   B(x-.523,v,.821,2.553,2.42,h,0x36572b,pine)
   B(x-.532,v,h+.802,2.079,2.101,h*.522,0x40632e,pine)
   B(x-.536,v,1.521*h+.803,1.517,1.605,h*.307,0x49743a,pine)
   if(s>0||!j)tree(x+.356,v,6.113+1.848*cos(j*2),.198,{crown:.726})
  }
 }
 for(let i=0;i<6;i++)parkedCycle(3.572+.207*sin(i),26.953+i*1.228,PI-.221+.203*cos(i*2),[0x70372d,0x323f46,0x585453,0x45575f,0xa37a49,0x533e3b][i],i===1||i===4)
 parkedCycle(-3.256,9.893,.29,0x323e48,true)
}


function yWaterside(bank){
 const saved=seed,stoneCol=0xb9aea1
 reserve(-18.766,-.781,63.6,72)
 rect(-18.406,-2.198,61.08,64.194,'#d4cac0',0,.471)
 // 弧形翼楼立在岸上。沿柱脚留花带，正门北侧和南门接石板平台。
 const rim=bank[0].ps.slice(3,-1)
 fill([[57,-6],...rim],'#bbae98')
 fill([[56,-4],[57,-53.331],[15.951,-52.34],[7.085,-49.91],[5.906,-44],[4.358,-24],[14,-6]],'#c4b7a5')
 fill([[57,-6],[57,41.331],[32,39],[6,31.206],[6,-16]],'#c3b4a1')
 track(rim.slice(2,-3).map(([x,z])=>[57+(x-57)*.915,-6+(z+6)*.915]),2.847,'#809349')
 rect(29.19,35.774,52.01,8.378,'#c1b3a1',0,1.39)
 for(let x of [18.153,30.517,42.881])rect(x,-48.19,.229,4.423,'#988d7c')
 for(let x of [14.51,24.682,34.854])rect(x,35.913,.201,7.113,'#9b8e7e')
 yLibraryWestSquare()
 for(let {ps,w,type} of bank){
  if(type==='timber'){
   const [[x,z],[u,v]]=ps
   const horizontal=x!==u
   const starts=horizontal?x:-35.817,ends=horizontal?u:v
   const len=abs(ends-starts),n=round(len/1.059)
   track(ps,w+.476,'#68483b',null,true)
   track(ps,w,'#8d4f3a',null,true)
   for(let i=0;i<n;i++){
    const c=lerp(starts,ends,(i+.5)/n)
    B(horizontal?c:x,horizontal?z:c,.014,horizontal?len/n-.047:w,horizontal?w:len/n-.047,horizontal?.166:.124,[0x9d4a3f,0x9e5344,0x964836][i%3],6)
   }
   if(horizontal){
    for(let s of duo){
     B((x+u)/2,z+s*1.617,.02,len,.196,.284,0x6b372e,6)
     for(let k=0;k<=12;k++)B(x+k*len/12,z+s*1.603,.012,.263,.272,.383,0x6d392f,6)
    }
   }
   continue
  }
  const pebble=type==='pebble'
  track(ps,w+.636,'#918375')
  track(ps,w+.188,pebble?'#666460':'#c3b4a0')
  track(ps,w-.315,pebble?'#ad9a7e':'#dfcdb6',[2.91,.261])
  if(pebble){
   for(let i=0;i<=15;i++){
    const x=-44.869,z=-38.213-4.416*i
    B(x,z,.019,.512,.51,1.073,0x807b6e,stone)
    B(x,z,1.086,.558,.563,.164,stoneCol,stone)
    if(i>0){
     // 岸柱之间的铁链有连续下垂的弧线。扣件嵌在石柱凹槽里。
     const h=t=>.897-1.496*t*(1-t)
     for(let j=0;j<6;j++)overheadBar(x,z+j*.736,h(j/6),x,z+(j+1)*.736,h((j+1)/6),.053,0x434745)
    }
    B(x,z,1.049,.543,.54,.05,0x494d48,6)
    B(x,z,1.239,.438,.437,.055,0xc7bfae,stone)
    B(x,z,.841,.13,.576,.127,0x3e4442)
    if(i%4===2){
     B(x-.161,z+.859,0,.191,.196,3.733,0x39434b,6)
     B(x-.161,z+.859,3.73,.184,.194,.982,0xffeac6,bulb,.721)
     B(x-.161,z+.859,4.715,.208,.212,.087,0x28303a,6)
    }
   }
  }
 }
 // 水面上方一圈低石压顶，不做高墙。白色门廊外的人行道可直接通往二教。
 for(let i=0;i<20;i++){
  let a=(i+.5)*PI/24
  B(57+49.412*sin(a),-6-49.412*cos(a),.031,6.535,.356,.328,stoneCol,stone,0,-a)
 }
 B(35.1,-54.535,.04,43.687,.433,.341,stoneCol,stone,0,.0226)
 seed=saved
}

function yLibrarySouthPaving(){
 const saved=seed
 // 门前石铺地按横竖深色分格。靠楼的窄花坛和绿篱到左门柱前收住。
 reserve(34.161,41.236,53.863,19.041)
 fill([[8.313,32.306],[43.154,31.64],[56.611,30.934],[56.663,36.974],[61.921,37.831],[67.077,41.152],[59.973,50.183],[54.352,49.288],[29.344,49.339],[8.152,44.314]],'#d5c9b4')
 for(let j=0;j<=7;j++){
  const x=10.632+j*6.562
  const z1=j<3?45.141+j*1.438:49.089
  rect(x,(z1+32.736)*.5,.151,z1-32.736,'#a59883')
 }
 for(let z of [35.849,40.784,44.238]){
  rect(32.831,z,49.038,.151,'#9e8e7b')
  rect(32.804,z+.191,48.835,.067,'#dcd3c4')
 }
 for(let j=0;j<3;j++){
  const x=14.816+j*8.013,z=33.793
  B(x,z,.019,7.638,1.929,.323,0xbdb4a3,stone)
  B(x,z,.329,7.236,1.603,.209,0x6e774e)
  B(x,z,.497,7.08,1.564,.584,0x455d33,pine)
  for(let k=-1;k<=1;k++){
   const q=x+2.417*k
   B(q,z,1.024,1.504,1.314,.609,0x4d7232,pine)
   B(q,z,1.564,1.171,1.075,.299,0x64843f,pine)
  }
 }
 // 车只停在画面里能分清的两排。靠东的门廊下依次是一辆白车、两辆深车和一辆蓝车。
 function parked(x,z,a,c,suv=false){
  const side=suv?1.161:1.093,cap=suv?2.111:1.915
  const dark=0x23343c
  at(x,z,a,()=>{
   soft(0,0,2.582,4.549,0,1.177)
   B(0,.071,.218,1.784,4.218,.317,0x2e302f)
   B(0,0,.455,2*side,4.511,.579,c)
   B(0,.097,.994,side*1.962,3.728,.186,c)
   B(0,suv?-.351:-.157,1.122,side*1.863,suv?3.499:2.736,cap-1.279,dark,curtain,.16)
   B(0,suv?-.411:-.202,cap-.158,side*1.842,suv?3.353:2.478,.161,c,6)
   B(0,suv?-2.179:-1.539,1.107,side*1.96,.207,.194,c)
   B(0,-2.289,.799,.624,.054,.194,0x335a83)
   B(0,-2.273,.964,.91,.081,.041,0x9eabae,6)
   B(0,-2.279,.873,.721,.052,.161,0x39434d)
   B(0,suv?-2.103:-1.546,cap-.221,.767,.115,.071,0x963331)
   B(0,2.29,.848,.922,.072,.163,0x303537)
   for(let s of duo){
    B(s*side*.812,suv?-2.052:-1.493,1.154,.119,.116,cap-1.249,c)
    B(s*side*.864,suv?1.285:1.177,1.166,.1,.153,cap-1.277,c)
    B(s*side*.858,2.284,.832,.18,.08,.167,0xb3b0a1)
    B(s*side*.817,-2.289,.791,.153,.056,.071,0xe4b586,cornice)
   }
   B(0,-2.262,.443,1.998,.102,.138,dark)
   B(0,2.272,.516,1.253,.076,.147,0x273235)
   B(0,2.316,.581,.552,.053,.142,0x2b618d)
   for(let s of duo){
    B(s*side*.927,.008,1.173,.102,.121,cap-1.311,c)
    B(s*side,1.12,1.168,.286,.216,.163,c,6)
    B(s*side*.659,-2.248,.784,.459,.146,.229,0xba3927)
    B(s*side*.659,2.247,.835,.518,.159,.183,0xefeccd)
    for(let k of duo){
     B(s*(side-.123),k*1.458,.043,.371,.797,.721,0x252d32)
     B(s*(side+.065),k*1.456,.167,.057,.536,.464,0x868986,6)
    }
   }
  })
 }
 for(let j=0;j<=4;j++){
  rect(42.263+j*3.145,34.854,.092,5.182,'#928975')
  rect(28.265+j*3.147,46.069,.146,5.362,'#f3ecdc')
 }
 for(let s of duo)rect(34.552,46.069+s*2.686,12.751,.143,'#f3ecdc')
 for(let [x,z,a,c,k] of [
  [41.292,34.538,.007,0x7b2f38,0],[43.829,34.817,3.164,0xeeeade,1],[46.982,34.837,3.103,0x243039,0],
  [50.106,34.922,.013,0x232629,1],[53.257,34.774,3.126,0x325b85,0],
  [32.892,46.164,.011,0xc5c8c9,0],[36.107,46.14,.026,0x943832,0]
 ])parked(x,z,a,c,k)
 for(let x of [47.252,51.881]){
  B(x,37.562,.017,1.378,.491,.077,0x656355,stone)
  for(let i=-3;i<=3;i++)B(x+i*.169,37.563,.093,.069,.432,.041,0x363833,cornice)
 }
 // 弧窗下的花带在坡道顶端接上绿篱；路对面靠河侧是小片树荫。
 for(let j=0;j<15;j++){
  const t=.543+j*.046
  at(57+43.447*sin(t),-6+43.447*cos(t),t,()=>{
   B(0,0,.017,2.093,1.907,.224,0xaea58e,stone)
   B(0,0,.236,2.069,1.711,.657,0x526b38,pine)
   B(0,.058,.841,1.747,1.365,.429+.19*sin(j),j%3?0x60833d:0x6d9149,pine)
  })
 }
 for(let [x,z,h] of [[46.894,50.933,9.242],[28.447,52.269,10.724],[88.732,41.417,11.688],[93.913,38.28,10.366],[85.234,45.149,8.442]]){
  tree(x,z,h,.326,{trunk:.684,crown:.933})
  bush(x+1.377,z-.517,1.992,0x537639)
 }
 seed=saved
}

// 阳澄湖图书馆南侧的小桥。航拍 a184 可见中间一大孔、两侧小孔，
// 沿用各片荷塘原有的中心、叶片落点和随机序列。叶片春夏生长、秋季泛黄，
// 夏天露出花茎与花瓣，入冬水面留空。桥西的密生区按 183 秒航拍补绘。
function yLotusPatches(x,z,w,d,n,near=false){
 function pad(u,v,r,a,c,flower,detail){
  at(u,v,a,()=>{
   const lift=.038+.075*abs(sin(1.234*u+4.653*v))
   B(0,0,lift,r*.959,r*.721,.079,c,38)
   if(detail)B(r*.032,0,lift+.016,r*.619,r*.959,.084,tint(c,1.087),38)
   if(!flower)return
   const h=.227+.206*abs(sin(u*.931+v)),s=.82+.188*cos(v*3.286)
   B(0,0,.057,.067,.067,h,0x678a42,39)
   for(let k of duo){
    B(k*.127*s,0,h,.198*s,.227*s,.166,flower,39)
    B(0,k*.134*s,h+.042,.204*s,.178*s,.151,tint(flower,1.099),39)
   }
   B(0,0,h+.126,.139*s,.123*s,.097,0xffcc69,39)
  })
 }
 for(let i=0;i<n;i++){
  const a=ran()*TAU,r=sqrt(ran())*.94,u=x+w*.48*r*cos(a),v=z+d*.48*r*sin(a),b=vary(.72,1.74)
  const c=pick([0x528845,0x6ea046,0x8db057]),f=ran()<.3?pick([0xffbec4,0xf691af,0xf8e1d9]):0
  pad(u,v,b,a,c,f,near||i%3===0)
 }
 if(!near)return
 for(let [cx,cz,w,d,count] of [[61.9,75.471,6.471,5.267,47],[65.081,81.487,6.346,3.183,23],[71.528,71.791,4.31,2.681,15]]){
  for(let i=0;i<count;i++){
   const t=(i+.556)/count,a=i*2.39996+cz,r=sqrt(t)
   const u=cx+w*r*cos(a),v=cz+d*r*sin(a),size=1.317+.293*cos(i*7.915)
   pad(u,v,size,a,[0x638b43,0x4e873f,0x85a952,0x749642][i%4],i%17===4?0xe5a8b2:0,true)
  }
 }
}

// 东南的弯道接向成片苗圃，桥北有石铺地、树池和临水的垂柳。
function ySouthPaths(){
 const start=[81.138,60.575],end=[103.012,92.249],n=36
 const ps=[],deck=[]
 for(let i=0;i<=n;i++){
  let t=i/n
  ps.push([lerp(start[0],end[0],t),lerp(start[1],end[1],t)])
  deck.push(.024+2.282*pow(4*t*(1-t),1.248))
 }
 road([[57,41.331],[72.726,51.336],start],5.712,0)
 road(ps,6.125,0,{deck})
 road([end,[116,112]],5.712,0)
 // 沿林边的步道保留弧形转弯。东西两处开口为步行简化。
 const grove=[[186.9391304348,48.54],[221,48.54],[259.174,48.54],[298.479351852,48.54]]
 const bend=[end,[119.776,87.14],[131.48,75.244],[138.477,55.027],[144.834,50.284],[156.031,48.54],grove[0]]
 road(bend,3.245,-1)
 road(grove,3.114,-1)
 return {start,end,ps,deck,bend,grove}
}
function yLibraryBridge(path){
 let {start:[x,z],end:[u,v],ps,deck}=path
 const n=ps.length-1,w=6.135,L=hypot(u-x,v-z),step=L/n
 const line=0x898780,deckCol=0xb4b0a3
 reserve((x+u)/2,(z+v)/2,L+4.5,w+3,atan2(z-v,u-x))
 at((x+u)/2,(z+v)/2,atan2(z-v,u-x),()=>{
  // 桥面与自动漫游采用同一条竖曲线。桥拱实心部分止于铺面之下。
  for(let i=0;i<n;i++){
   const q=(i+.5)*step-L/2,h0=deck[i],h1=deck[i+1],h=(h0+h1)*.5
   const a=atan2(h1-h0,step),run=hypot(step,h1-h0)
   const slab=(y,dz,b,thick,c)=>B(q+sin(a)*thick*.5,dz,h+y-thick*(1+cos(a))*.5,run+.006,b,thick,c,overheadSteel,a)
   // 坡顶铺石横向分块，路面和栏板两道浅槽均随同一条纵断面起伏。
   slab(.008,0,w,.258,[0xb1ada2,deckCol,0xb5b1a4,0xb3afa4][i%4])
   for(let s of duo){
    const rail=s*(w/2-.061)
    slab(.027,s*2.484,.081,.063,0x8a887f)
    slab(.022,s*2.626,.192,.072,0xbfb9a9)
    slab(.215,rail,.316,.458,0x777774)
    slab(.857,rail,.245,.726,0x9a998f)
    slab(.552,rail,.281,.231,0xafab9f)
    slab(.771,rail,.299,.061,0x777872)
    slab(.859,rail,.321,.081,0xb4b0a3)
    slab(.963,rail,.342,.108,0xc4bfae)
   }
   for(let k=0;k<3;k++){
    const t=q+step*(k-1)/3,top=h+(h1-h0)*(k-1)/3-.203
    const central=abs(t)<6.081,r=central?t/6.081:(abs(t)-10.821)/3.871
    const height=central?1.573:1.001
    const low=abs(r)<1?min(top-.256,height*sqrt(1-r*r)):0
    if(top<.03)continue
    B(t,0,max(0,low),step/3+.009,w+.02,top-max(0,low),0x777571,stone)
    if(low>.001)for(let s of duo){
     const m=abs(t)<.283
     B(t,s*(w/2+.039),low,step/3+.01,m?.202:.145,m?.288:.214,m?0xc5c0af:(i*3+k)%3?0xa29e93:0xb4b0a4,stone)
    }
   }
  }
  // 航拍中白石柱头比矮栏略高，栏板沿坡面连续。
  for(let j=0;j<=12;j++)for(let s of duo){
   let t=deck[j*3],p=j*3*step-L*.5,dz=s*(w/2-.061)
   B(p,dz,max(.012,t-.175),.314,.39,1.451,0xa9a79d,stone)
   B(p,dz,max(.011,t-.016),.417,.467,.266,0x8c8a83,stone)
   B(p,dz,t+.263,.366,.452,.072,0xb4b1a2,stone)
   B(p,dz,t+.998,.348,.416,.088,0x84827b,stone)
   B(p,dz,t+1.084,.393,.476,.112,0xbcb9ad,stone)
   B(p,dz,t+1.193,.344,.422,.142,0xb1ada1,stone)
   B(p,dz,t+1.332,.258,.327,.086,0xd0cbb9,stone)
  }
 })
}
function yStreamRim(x,z,a,l,w){
 // 北水道上的两段短桥与路面齐平。栏板长度按两岸间距截取。
 at(x,z,a,()=>{
  for(let s of duo){
   let dz=s*w*.5
   B(0,dz,.014,l,.342,.291,0xa8a79d,stone)
   B(0,dz,.812,l,.27,.149,0xd2cec1,stone)
   const n=ceil(l/2.854)
   for(let i=0;i<=n;i++){
    const p=l*(i/n-.5)
    B(p,dz,.023,.219,.278,1.039,0xaaa99c,stone)
    B(p,dz,1.059,.257,.338,.102,0xc3bfb4,stone)
    if(i<n)B(p+l/(n*2),dz,.273,l/n,.174,.57,0xbdbbad,stone)
   }
  }
 })
}

// 183 秒能辨出铺着横向矩形石块的弯路，旁边是圆冠苗木。
// 只给原有折线转角倒圆。相邻铺缝都跟着切线走，车道两头不重复铺石。
function yBentWalk(path){
 const p=path.bend,pts=[p[0]]
 function point(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]}
 for(let j=1;j<p.length-1;j++){
  const a=point(p[j],p[j-1],.251),b=point(p[j],p[j+1],.251)
  for(let k=0;k<=6;k++){
   const t=k/6
   pts.push(point(point(a,p[j],t),point(p[j],b,t),t))
  }
 }
 pts.push([180.35,48.54])
 track(pts,3.561,'#9d997e')
 track(pts,3.217,'#77776a')
 track(pts,2.934,'#bab4a3')
 track(pts,1.843,'#d3cdba')
 const lengths=[0]
 for(let i=1;i<pts.length;i++)lengths.push(lengths[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))
 const length=lengths[lengths.length-1]
 function near(t){
  let j=1
  while(j+1<pts.length&&lengths[j]<t)j++
  return point(pts[j-1],pts[j],(t-lengths[j-1])/(lengths[j]-lengths[j-1]))
 }
 const n=round(length/1.156),spacing=length/n
 // 每块石板在道路两侧分别收边，接缝和压边均与弯道的切线对正。
 function course(t){
  const [x,z]=near(t),a=near(t-.337),b=near(t+.337),r=atan2(a[1]-b[1],b[0]-a[0])
  return (s)=>[x+sin(r)*s,z+cos(r)*s]
 }
 let prev=course(2*spacing)
 for(let i=3;i<n;i++){
  const end=course(i*spacing)
  stroke(...end(-1.453),...end(1.453),.001,.061,.029,i%4===1?0x918d81:0x898779,cornice)
  for(let k of duo){
   const r=.959*k,v=1.462*k
   stroke(...prev(r),...end(r),.002,.069,.021,0x8b8b7d,cornice)
   stroke(...prev(v),...end(v),.001,.112,.057,0xa09e8d,stone,.017)
  }
  prev=end
 }
 // 穿过车道后，是林地里两块苗床之间的浅土路。
 const across=[[193.448,48.54],[292.483,48.54]]
 track(across,3.977,'#92a65f',null,true)
 track(across,3.149,'#b6ac74',null,true)
 track(across,2.742,'#ccb589',null,true)
 for(let k of duo){
  track(across.map(([x,z])=>[x,z+k*.681]),.486,'#d6c699',null,true)
  for(let n=0;n<62;n++){
   const x=194.114+n*1.574,z=48.54+k*(1.439+.237*sin(33.12*n+k))
   rect(x,z,.577+.354*cos(n*2.643),.247,n%2?'#aaad65':'#af975d')
  }
 }
}

function yBridgeGardens(){
 // 航拍里桥东的树冠低而密，靠水的一列紧跟小路转弯，外侧的苗圃留行距。
 // 这些低矮的圆冠灌木与前后高大的垂柳分开画，保留从弯道望桥的空隙。
 function roundTop(x,z,r,h,key){
  const color=[0x496b3c,0x5a7539,0x577833,0x486737,0x637f36,0x50753f][key%6]
  const foot=h*.257
  soft(x,z,r*1.692,r*1.621,0,1.117)
  rect(x,z,r*1.331,r*1.224,'#89784d',.071*key,.882)
  B(x,z,.023,.207,.215,h*.513,0x67553d)
  const yaw=key<2?0:.179*(key%5)-.334
  at(x,z,yaw,()=>{
   B(0,0,foot,1.22*r,1.145*r,.558*h,tint(color,.728),pine)
   B(0,0,h*.356,r*1.745,r*.918,h*.412,tint(color,.894),pine)
   B(0,0,h*.409,r*.918,r*1.705,h*.353,color,pine)
   B(.016,0,h*.514,r*1.316,r*1.347,h*.321,tint(color,1.042),pine)
   B(.023,-.048,h*.749,r*1.099,r*1.104,h*.164,tint(color,1.12),pine)
   B(-.043,.059,h*.882,r*.744,r*.751,h*.117,tint(color,1.208),pine)
  })
 }
 const bank=[[112.631,84.563],[117.237,83.478],[119.603,82.267],[121.632,80.446],[124.036,77.925],[126.525,75.641],[128.097,72.905],[130.743,68.329],[131.972,64.87],[133.188,60.637],[134.516,56.578]]
 for(let [j,[x,z]] of bank.entries()){
  if(inLane(x,z,1.14))continue
  roundTop(x,z,1.382+.275*cos(3.417*j),2.392+.393*sin(2.132*j),j)
 }
 // 桥南侧四行错落苗木。与主路交接的尽端留出视线，空两格供行人穿过。
 for(let row=0;row<4;row++){
  for(let j=0;j<6;j++){
   const x=112.57+j*4.137+row*.773,z=93.318+row*3.838-j*1.479
   if(inLane(x,z,2.037)||j===3&&row===1||j===1&&row===2||x>134.5)continue
   const i=row*7+j
   rect(x,z,3.866,3.823,j%2?'#8d9258':'#92945e',.334,.946)
   roundTop(x,z,1.541+.214*sin(i*3.612),3.057+.391*cos(i*2.942),i)
  }
 }
 // 西岸浅塘旁的矮篱，沿水线一小段一小段接起来。岸石收在桥台外。
 const clipped=[[51.603,72.534],[53.476,69.879],[56.776,67.575],[61.135,66.275],[65.41,66.232],[70.928,66.202],[74.054,66.443]]
 for(let j=1;j<clipped.length;j++){
  let a=clipped[j-1],b=clipped[j]
  stroke(...a,...b,.004,.487,.28,0xbab29e,stone,.049)
  stroke(...a,...b,.261,.726,.466,j%2?0x58733c:0x496c3c,pine,.233)
  stroke(...a,...b,.675,.611,.233,j%3?0x63873c:0x729144,pine,.137)
 }
 for(let [j,[x,z]] of [[69.47,91.546],[72.137,93.673],[74.627,94.885],[81.316,94.121],[84.429,92.33],[87.456,90.991],[93.221,62.031],[96.326,60.552],[99.166,58.898],[102.087,57.133],[116.649,74.902],[121.556,71.786],[125.116,68.691],[127.931,64.327]].entries()){
  roundTop(x,z,1.082+.18*cos(j*2.441),1.617+.539*cos(j*1.784),j)
 }
 // 桥头的垂柳参照苏大航拍，树干和冬季的枝梢复用地图的四季模型。
 at(105.131,55.876,-.813,eastBankWillow)
 at(112.928,76.449,1.891,eastBankWillow)
}

function yGroveAndBridge(path){
 const saved=seed
 yLibraryBridge(path)
 yStreamRim(31.897,-115.182,-.02127,27.837,7.061)
 // 北段折弯经过水道。两边分开画，避免横栏落到行车路线上。
 for(let s of duo){
  const a=[20.656+s*2.245,-223.394+s*2.963],b=[32+s*1.142,-232+s*3.849],c=[50.621+s*.193,-232.984+s*3.852]
  for(let [p,q] of [[a,b],[b,c]]){
   stroke(...p,...q,.037,.352,.671,0xa7a79a,stone)
   stroke(...p,...q,.705,.417,.117,0xd1d1c8,stone)
  }
 }
 // 桥北铺地角上的方形树池。白色砖线指向图书馆的南门。
 reserve(71.257,49.394,28.445,20.774,-.69)
 rect(71.262,49.271,26.341,15.749,'#b7b3a8',-.563,.637)
 at(71.262,49.271,-.563,()=>{
  rect(...dot(0,0),24.917,4.996,'#cfc9b9',A)
  for(let j=-3;j<=3;j++)rect(...dot(j*4.08,0),.148,15.715,'#a19a8e',A)
  for(let s of duo)rect(...dot(0,s*3.608),26.223,.168,'#a89e91',A)
  // 进门方向左排和右排错一段，两条路汇合的转角不放树池。
  for(const [q,z,kind] of [[-10.211,5.869,1],[-6.114,5.837,0],[-2.051,5.733,1],[2.042,5.866,0],[6.116,6.801,1],[-2.037,-5.167,0],[2.031,-5.184,1],[6.092,-5.288,0],[10.163,-5.287,1]]){
   B(q,z,.011,2.518,2.515,.324,0x847f75,stone)
   B(q,z,.326,2.655,2.648,.161,0xdbd4c6,stone)
   B(q,z,.483,2.202,2.204,.058,0x756746,stone)
   if(kind)tree(q,z,6.653+.726*cos(q),.386,{trunk:.54,crown:.638})
   else{
    B(q,z,.527,2.082,2.067,.581,0x4d6433,pine)
    B(q,z,1.068,1.848,1.869,.311,0x6e873f,pine)
   }
  }
 })
 // 河水向西收成荷塘，另一边是林下小路。只在岸边用间断的短石条。
 for(let ps of [[[51.33,77.528],[51.714,83.984],[41.119,86.813],[33.018,92.055],[27.733,99.731]],[[39.604,98.668],[44.481,94.215],[56.446,91.517],[65.119,89.886],[68.887,89.8],[70.283,91.193],[72.851,93.521],[75.323,94.098],[78.185,94.134],[80.674,93.78],[84.639,91.784]],[[88.916,90.547],[94.732,86.938]],[[107.891,78.334],[119.967,70.855],[126.154,63.742],[130.726,49.112]]]){
  for(let j=1;j<ps.length;j++)stroke(...ps[j-1],...ps[j],0,.512,.293,0xb8b29f,stone,.121)
 }
 for(let [x,z] of [[76.174,63.483],[109.943,85.303],[60.371,92.287],[130.573,63.624]]){
  reserve(x,z,9.182,8.915)
  at(x,z,0,eastBankWillow)
 }
 yBentWalk(path)
 yBridgeGardens()
 // 手绘图斜路东侧为成行的树苗。航拍与卫星影像均能分辨长条形苗床，
 // 沟边保留高乔木，林下留步行间隙，株距和行数按画面比例压缩。
 function nursery(x,z,n,m,step,size){
  const w=step*n,d=step*m
  reserve(x,z,w+2.774,d+2.312)
  rect(x,z,w+1.753,d+1.931,'#8daa55',0,.79)
  for(let i=0;i<n;i++){
   const tx=x+step*(i-(n-1)/2)
   // 苗床间的窄沟与土带沿行向留白。朝小路的一排，树脚露出环状的种植土。
   rect(tx,z,step*.742,d-.87,i%2?'#91a654':'#809d4e',0,.493)
   rect(tx-step*.471,z,.437,d-.678,'#879950')
   rect(tx-step*.409,z,.229,d-.804,'#a6b265')
   for(let j=0;j<m;j++){
    const tz=z+step*(j-(m-1)/2),h=size+.321*((i+j)%3)
    const s=.924+.195*sin(tx+tz)
    rect(tx,tz,2.645*s,2.33*s,'#908b55',0,.977)
    rect(tx,tz,1.73*s,1.619*s,'#8f7655',.48*i,.648)
    tree(tx,tz,h,.22+.074*((2*i+3*j)%5),{trunk:.62,crown:1.035})
    if(abs(tz-48.54)>35.3)continue
    for(let k of duo){
     const a=tx*.446+tz*.717+k*2.422,r=1.01*s,h1=.22+.086*cos(tz*i+k)
     const u=tx+r*sin(a),v=tz-r*cos(a)
     B(u,v,.015,.317,.278,h1,0x67823f,38,0,a)
     B(u+.059,v-.06,h1*.578,.116,.11,h1,0x83a149,38,0,a)
    }
   }
  }
 }
 nursery(237.588,-18.628,5,14,6.237,5.362)
 nursery(273.846,-16.971,4,13,6.253,4.693)
 nursery(230.926,23.772,5,4,6.031,4.988)
 nursery(268.039,26.813,6,4,6.278,5.219)
 nursery(209.677,80.311,5,7,6.457,6.033)
 nursery(246.124,89.829,4,10,6.461,4.981)
 nursery(275.091,103.32,3,13,6.634,5.774)
 nursery(217.744,149.671,6,8,6.534,5.182)
 nursery(253.014,168.774,3,8,6.211,5.374)
 seed=saved
}
