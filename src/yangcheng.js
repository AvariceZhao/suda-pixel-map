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
    for(let j=0;j<4;j++){
      const z=40.602-.43*j,y=.2115*(j+1)
      B(0,z,.005,4.531,.432,y,stoneBase,stone,-.718)
      B(0,z+.196,y-.052,4.529,.063,.058,0xa0988e)
    }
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

  const metal=0x323535
  yLibraryGlass()

  // 左右各三道竖向玻璃窄窗，白色窗间墙从石脚延伸至牌匾。
  for(let s of duo){
    B(s*16.514,38.587,1.389,5.09,.622,23.207,0x26323b)
    for(let j=0;j<4;j++)yReadingBay(s*16.514,38.941,1.389+j*5.815,5.042,5.781,3,j+2+(s>0?8:0),3)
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
      B(37.043,cz,.854,.771,z1-z0,23.749,glassDark)
      at(37.45,cz,H,()=>{
       for(let j=0;j<4;j++)yReadingBay(0,0,.863+j*5.937,z1-z0-.16,5.899,16,40+j*31)
      })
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
      at(37.941,cz,H,()=>yReadingBay(0,0,25.743,29.013,5.547,18,174,1))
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
    B(s*37.1,15,.85,.6,40.4,23.75,glassDark)
    at(s*37.439,15,s*H,()=>{
      for(let j=0;j<4;j++)yReadingBay(0,0,.889+j*5.912,40.332,5.918,28,205+j*31)
    })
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
    at(s*37.831,15,s*H,()=>yReadingBay(0,0,25.746,40.61,5.47,24,371,1))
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
  B(0,-4.65,.85,51,.6,23.75,glassDark)
  at(0,-4.966,PI,()=>{
    for(let j=0;j<4;j++)yReadingBay(0,0,.889+j*5.912,50.943,5.918,28,808+j*31)
  })
  for (const fy of [6.2, 12.2, 18.2]) B(0, -5.0, fy, 50.6, 0.35, 0.5, trimG);
  const backN = 15;
  for (let i = 0; i < backN; i++) {
    const bx = -24.5 + i * (49.0 / (backN - 1));
    const bw = (i % 3 === 0) ? 1.4 : 0.72;
    B(bx, -5.4, 0.85, bw, 1.2, 23.75, wallW);
  }
  // 背面顶层全景深色悬挑长廊（高出弧楼屋面，俯瞰内院与湖面）
  B(0, -5.3, 24.6, 77.6, 2.0, 1.15, wallW);
  at(0,-5.086,PI,()=>yReadingBay(0,0,25.746,74.017,5.466,44,358,1))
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
  // 外圈四层窗，玻璃在白柱内侧。
  arcRing(39.4,.85,.9,22.8,glassDark,0,24)
  yLibraryArc(false)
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
  arcRing(26.8,.75,1,22.6,glassDark,0,20)
  yLibraryArc(true)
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
    at(s*41.128,-7.6,s*H,()=>{
      for(let j=0;j<10;j++)yReadingBay(0,0,1.204+j*2.795,2.869,2.796,2,349+j,3)
    })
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
   B(0,.054,1.308,.896,.213,15.654,glass,121,.294+.142*landNoise(j,k))
   B(0,.057,18.109,.907,.21,5.064,glass,121,.334+.146*landNoise(k,j))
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
   B(0,0,12.403,3.637,.421,3.871,glass,121,.297+.144*landNoise(871,j))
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
  B(-8.621,36.902,.559,17.486,.316,9.558,0x22363a)
  yReadingBay(-7.242,37.088,.568,14.627,3.851,8,1149)
  yReadingBay(-7.242,37.088,5.079,14.627,5.143,8,1151,1)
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
   B(0,.062,2.286,w,.236,7.878,glass,121,.301+.139*landNoise(141,floor(t*300)))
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
    // 05:21–05:27 厅门由八块深色门玻璃及上方亮窗组成；门中为红色校名与英文。
    // 仅制作外立面。三组楼梯间按各自窗格调节明暗，单片玻璃不跨三层。
    B(-1.462,1.595,.354,6.979,2.497,3.5,0x25363b)
    for(let j=0;j<8;j++){
     const u=-1.456+(j-3.5)*.862
     const center=abs(j-3.5)<2
     B(u,3.051,.39,.852,.079,2.857,glaze,121,center?.421:.303)
     B(u,3.073,3.248,.863,.081,.621,glaze,121,.442)
     B(u,3.117,1.763,.861,.054,.172,0x96263b,6)
     B(u,3.118,1.688,.861,.051,.075,0x302d2b,6)
     if(center){
      const p=u+(j%2?-.305:.305)
      for(let h of [1.124,2.029])B(p,3.203,h,.043,.159,.052,0x786653,6)
      B(p,3.284,1.118,.058,.06,.95,0xb6b1a3,6)
     }
     if(j%2===1){
      lettering(u-.798,3.16,1.851,'苏州大学',.665,.154,0xfff5e1,false,false,true)
      lettering(u-.027,3.16,1.85,'阳澄湖校区',.661,.136,0xfff1d9)
      lettering(u-.432,3.16,1.729,'SOOCHOW UNIVERSITY',1.574,.083,0xece5dc)
     }
    }
    for(let j=-4;j<=4;j++)B(-1.456+j*.862,3.149,.384,.061,.097,3.530,brown,6)
    for(let h of [.399,3.151,3.84])B(-1.456,3.137,h,6.956,.105,.099,brown,6)
    B(-1.441,3.453,3.917,7.286,1.527,.292,brown,6)
    for(let j=0;j<2;j++)B(-1.454,4.786-j*.529,.007,7.478-j*.051,.55,.185*(j+1),0xc4bbaa,stone,-.787)
    for(let j=0;j<3;j++){
     const y=4.174+j*4.248
     for(let i=-3;i<3;i++){
      const t=landNoise(floor((i+3)*.5),41+j*13,idx+21)
      const x=-1.418+(i+.5)*1.16
      const v=t>.343?.438+.154*t:.282
      B(x,3.774,y,1.163,.107,4.228,glaze,121,v)
      B(x,3.847,y+.082,1.058,.063,.59,0x54646c,121,v-.146)
      if(t>.781)B(x,3.861,y+3.072,.716,.057,.061,0xa3afb1,121,.67)
     }
    }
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
   B(5.083,4.101,4.046,1.827,.052,.589,0x295882,6)
   lettering(5.083,4.147,4.34,'第一教学楼'+'CBA'[idx],1.671,.251,0xf4f2e8)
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
   B(0,0,4.182,9.322,11.712,.404,white,cornice)
   B(0,0,4.556,9.151,11.461,.134,0xb4b4ad,roofFelt)
   yTwoPortico()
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
     B(s*2.318,z,.039,.124,.525,3.841,0x524f50,fired)
    }
    for(let z of [-36.721,36.721])B(s*2.612,z,0,.62,.62,8.536,snow,stone)
    for(let z of [-D/2,D/2]){
     for(let j=0;j<=14;j++){
      B(s*2.601,z+(j-7)*1.946,4.581,.083,.081,1.117,0x4d5053,6)
     }
     for(let y of [4.762,5.042,5.348,5.624])B(s*2.611,z,y,.079,D-6.307,y>5.5?.098:.051,trim,6)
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
    if(i%6&&abs(i)!==3)for(let s of duo)B(s*2.613,z,.023,.656,.553,.554,0x545253,fired)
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
   for(let x of [-75.29,-65.5])hedge(x-1.92,z+s*9.638,x+1.92,z+s*9.638,1.041,2.334,0x52723c)
  }
  rect(-133.374,z,106.252,2.34,walk)
  for(let s of duo)rect(-68.711,z+s*7.463,19.144,3.123,'#b3aea4')
  rect(-77.357,z,2.083,16.62,'#b3aea4')
  rect(-127.15,z,2.521,14.926,walk)
  rect(-130.719,z+6.183,9.711,2.684,tile)
  rect(-126.651,z-6.183,6.002,2.684,tile)
 }
 for(let z of [-109.75,-76,-42.25]){
  rect(-67.451,z,21,7.58,walk)
  rect(-82.364,z,9.82,5.8,walk)
  for(let s of duo){
   hedge(-76.465,z+s*6.924,-63.872,z+s*6.924,1.211,1.442)
   if(s<0)tree(-62.344,z+s*7.064,7.527,.467,{crown:.488,trunk:.577})
   else hedge(-64.487,z+s*7.631,-61.755,z+s*7.631,1.021,1.194)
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
  B(-46.364,z,.008,2.847,depth,.104,0x847a6c,stone)
  B(-45.167,z,.105,.573,depth,.087,0xd3c9b4,stone)
  for(let i=0;i<6;i++){
   const x=-45.647-i*.354
   B(x,z,.106,.343,depth-.117,.095,[0xa57453,0x9b6d50,0xab7853,0xb68460][(i*7)%4])
  }
  for(let t of duo){
   B(-46.364,z+t*(depth*.5-.126),.111,2.872,.262,.102,0xb9b2a2,stone)
   B(-46.512,z+t*(depth*.272),.199,2.058,.093,.032,0x79634e)
  }
 }
 for(let j of [-2,-1,1,2]){
  const z=-76+Math.sign(j)*(12.77+(abs(j)-1)*8.511)
  yPondSquare(-49.161,z,abs(j)===2?11.586:9.334)
 }
 for(let z of [-115.67,-35.712])tree(-48.476,z,10.49,.326)
 own('yOne',yFirstGarden)
 // 二教在东端开口。草坪的 Y 形步道向两个门厅分流，中心是圆花坛。
 rect(-120.447,60,81.54,21.625,'#8aad50',0,2.04)
 track([[-182.79,60],[-111.411,60]],2.288,walk)
 // 217.2 秒可见西廊外的树列和两排单车。留出偏南的通道，不挡中轴线。
 reserve(-174.616,60.971,15.237,10.546)
 rect(-175.222,61.348,15.892,7.127,'#c9c3b3',0,.487)
 for(let i=0;i<6;i++)rect(-180.546+i*2.24,61.593,.124,5.63,'#b0aca0')
 rect(-111.623,93.568,6.813,7.766,'#c3bfae',0,.346)
 rect(-111.641,95.119,3.864,3.673,'#cfccb9')
 const yardSeed=seed
 for(let s of duo){
  for(let k=0;k<4;k++)parkedCycle(-172.957-k*1.137,61.559+s*4.769,s>0?PI-.409:-.303,[0x324d54,0x564740,0x6b8181,0x8e6442][k],k%3===1)
  for(let i=0;i<2;i++){
   const z=61.548+s*(8.719+i*7.732)
   hedge(-179.314,z-2.833,-179.314,z+2.833,1.163,.911,0x557439)
   tree(-179.298,z,8.713+i*.912,.344+i*.112)
  }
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
 rect(-76.017,60,7.142,67.75,tile,0,.62)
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
 for(let [x,z,h,w] of [[-113.735,64.021,1.263,2.68],[-106.936,66.189,1.444,2.285],[-109.633,55.973,1.127,2.512],[-102.765,61.33,.878,1.738],[-93.632,58.803,1.098,2.413],[-83.228,61.812,.692,1.647]]){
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
 const w=2.995*n,co=cos(axis),si=sin(axis),dep=5.798,hd=dep*.5,hw=w*.5
 reserve(x,z,w+.733,6.669,axis)
 groundKeep(x,z,w+.56,6.346,axis)
 pen.save();pen.translate(x,z);pen.rotate(-axis)
 rect(0,0,w+.971,6.422,'#a6a49e',0,.867)
 pen.restore()
 const ex=x-si*hd,ez=z-co*hd
 parkingBays(ex,ez,n,2.995,dep,axis,1,0xf2efe3)
 roadStripe([[ex-co*(hw+.07),ez+si*(hw+.07)],[ex+co*(hw+.07),ez-si*(hw+.07)]],.14,0xf2efe3,null,false)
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
  yParkingStrip(-242+k*13.331,-38.196,6)
  yParkingStrip(-242+k*15.873,-53.712,4)
  yParkingStrip(-242+k*13.412,-108.434,6)
  yParkingStrip(-242+k*12.634,-125.467,5)
 }
 yParkingStrip(-219.781,-137.504,7,H)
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
 for(let u of [-2,-1,0,1,2]){
  const z=-84.011+u*5.761
  roadStripe([[-223.184,z],[-214.252,z]],.15,0xede6d6,null,false)
 }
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
 for(let [x,z,a,c] of [[-247.843,-38.255,.027,0xdaddda],[-260.073,-38.187,PI,0x8a4b53],[-256.431,-53.713,0,0x314c69],[-260.037,-108.414,PI,0xe4e2da],[-253.917,-108.422,0,0x3e4448],[-224.998,-125.426,.021,0x405b6e]]){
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
    if(u*cx>0&&cx> -169)bush(u*(w/2+.721),-.411,1.321,0x617639)
   }
  })
 }
 display(-177.762,175.993,5.091,3)
 display(-165.879,176.017,8.994,3)
 // 22:13 店门前停了两辆电动车，树池退到东侧。南端是草地，西侧有另一组单向棚。
 for(let [x,z]of [[-159.817,169.929],[-153.926,169.947]]){
  rect(x,z,1.656,1.631,'#867451')
  B(x,z,.117,2.023,2.023,.387,0xa7a295,stone)
  B(x,z,.471,1.746,1.737,.072,0x7e664b,stone)
  for(let s of duo){
   B(x+.923*s,z,.477,.268,2.116,.119,0xc7c3b7,stone)
   B(x,z+.923*s,.477,1.593,.269,.119,0xc7c3b7,stone)
  }
  tree(x,z,6.845,.317,{trunk:.65,crown:.802,lime:1.493})
 }
 at(0,0,0,()=>{
  for(let k=0;k<2;k++)parkedCycle(-158.049+k*1.093,169.957,-H+.111+.085*sin(k),[0x366b80,0x273c4a][k],k===0)
 for(let k=0;k<3;k++)parkedCycle(-151.462,167.532+k*1.064,.017+.133*k,[0x407383,0x345064,0x835558][k],k===1)
 },.123)
 yDiningLawn()
}


function yDiningForecourt(){
 const saved=seed
 // 北面靠二教、南面靠广场，两面都有台阶。东侧有一条装卸通道。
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
  if(a<123)hedge(-146.251,a,-146.251,b,.585,.769,0x496638)
 }
 for(let [a,b] of [[-162.784,-158.686],[-152.106,-149.898]])hedge(a,166.254,b,166.254,.738,.764,0x546b3c)
 for(let k=0;k<6;k++)rect(-186.854+k*6.52,114.462,.144,13.516,'#e2dcd1')
 for(let z of [109.37,115.18,120.669])rect(-170,z,40.515,.144,'#e9e1d3')
 yDiningSquare()
 yDiningPlantings()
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

 // 29:39 北阶通向挂牌的正门。
 B(-5.532,15.214,0,17.479,2.704,floorY-.145,plinthCol,stone)
 B(-5.532,15.305,floorY-.153,17.592,2.841,.155,stepA,stone)
 B(-5.532,16.662,floorY-.196,17.623,.188,.196,trimWhite,cornice)
 yDiningStair(-6.015,16.682,14.023,floorY,.135)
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
 // 航拍 171.60 秒，东南塔北角只有一台小外机和独立防雨架，贴塔落地。
 at(-20.416,-13.381,-H,()=>{
  B(0,.019,.122,1.293,.761,.173,0xbdb7ac,stone)
  B(0,.047,.285,1.159,.686,.968,0xdeddd9,condenser)
  B(0,.008,1.371,1.419,.922,.086,0x706e68,roof)
  for(let u of duo)B(u*.637,-.013,.175,.063,.694,.073,0x767b7c)
  for(let u of duo)B(u*.622,-.318,.192,.079,.095,1.187,0x767b7c)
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
 at(0,-17,PI,()=>{
  // 20:51、21:31、22:18 与航拍 171.36 秒用东南角的灰塔和两台外机对齐。
  // 朝南望向广场时，右侧取件口和一层商铺都保留，西侧是带坡檐的独立服务口。
  const gate=-3.109,ash=0x4e585b,glass=0x283d43
  // 南楼门厅退在二层宽阶之后。正面的门楣采用实拍旧名，北阶为校方较新的编号牌。
  B(gate,.651,.004,9.246,1.409,floorY-.006,0xb5b0a8,stone)
  B(gate,1.278,floorY-.072,9.279,.176,.081,0xd1cdc4,stone)
  yDiningStair(gate,1.344,8.825,floorY,.131)
  B(gate,.151,floorY,7.433,.225,6.569,glass,curtain,.371)
  for(let j=-3;j<=3;j++){
   const x=gate+j*1.035
   B(x,.302,floorY,.067,.162,3.063,ash,6)
   if(j!==3){
    B(x+.518,.337,floorY+.774,.963,.058,.314,0x84413c,6)
    B(x+.518,.345,floorY+1.062,.96,.062,.056,0xdfad69,6)
    B(x+.518,.326,floorY+2.672,.986,.063,.048,0x7b9893,6)
   }
  }
  for(let s of duo){
   B(gate+s*.182,.376,floorY+.711,.083,.082,1.13,0xbabbb5,6)
   B(gate+s*3.544,.371,floorY,.245,.236,3.112,ash,6)
   B(gate+s*3.244,.559,5.363,.35,.341,.437,0x9c3936,6)
   B(gate+s*3.244,.565,5.32,.104,.069,.067,0xe1ab5d,6)
  }
  for(let y of [5.462,5.943,7.598,8.333,9.508])B(gate,.317,y,7.329,.163,.106,0x343937,6)
  for(let j=-2;j<=2;j++){
   B(gate+j*1.47,.313,8.43,.069,.124,1.09,0x686f6c,6)
   B(gate+j*1.47,.342,8.539,1.239,.071,.726,0x738a86,curtain,.299)
  }
  B(gate,.439,5.959,7.232,.398,1.647,0x893037,6)
  B(gate,.641,6.038,7.039,.041,1.47,0xa33c40,6)
  for(let y of [6.057,7.425])B(gate,.682,y,6.781,.044,.064,0xd4a363,6)
  lettering(gate,.713,6.768,'军歌餐厅',4.364,.836,0xffde96,false,true,true)
  B(gate,.634,5.874,7.373,.756,.089,0x5a514e,cornice)
  B(gate,.377,9.62,7.463,.821,.773,wallWhite,plaster,-12.35)
  for(let s of duo){
   const x=gate+s*3.994
   B(x,.644,.023,.679,1.34,10.352,wallWhite,plaster,-12.35)
   B(x,1.363,floorY+.14,.173,.113,.271,0x625d56,6)
   B(x,1.429,floorY+.19,.152,.062,.171,0xffecc4,bulb,.5)
  }
  B(gate,.729,10.356,9.685,1.312,.125,towerCap,cornice)
  B(gate,.752,10.461,9.713,1.363,.108,towerDark,roof)
  // 西面七条细窗和最靠近入口的一道通高窗，挑出门厅的平顶楼侧面另有一列小排气孔。
  B(-12.026,.596,.021,9.064,1.984,12.28,wallWhite,plaster,-12.35)
  B(-12.059,1.543,12.223,9.093,.277,.178,0xeeeae5,cornice)
  B(-12.065,1.538,12.366,9.181,.328,.118,0x52565a,roof)
  for(let j=0;j<7;j++){
   const x=-15.987+j*1.231,h=j===6?10.618:7.548
   B(x,1.597,1.497,.52,.125,h,0x2d404b,curtain,.27+j*.032)
   B(x-.205,1.692,1.506,.048,.079,h-.053,0x687078,6)
   for(let y of [3.345,5.492,7.611])B(x,1.679,y,.486,.061,.339,0x3b4043,6)
  }
  for(let j=0;j<4;j++){
   const x=-15.711+j*1.871
   B(x,1.608,9.836,1.349,.124,1.628,0x45525b,sash,.303+j*.045)
   B(x,1.684,9.835,.063,.075,1.633,0x343941,6)
   B(x,1.68,9.725,1.417,.126,.107,0xc5c4be,stone)
  }
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const x=-19.337+j*.921,y=7.189+i*1.153
   B(x,.134,y,.417,.115,.363,0x3a464a,screenWall)
   B(x,.202,y+.32,.464,.119,.087,0x969798,6)
  }
  B(-17.988,.032,.035,3.475,.193,12.411,wallWhite,plaster,-12.35)
  // 一层西门有矮平房、半圆形小雨篷、墙上外机和钢托架；原片蓝牌字样看不清。
  B(-15.392,2.317,.006,8.651,1.896,5.522,0xe3e1da,plaster,-12.35)
  B(-15.315,2.249,5.493,8.916,2.296,.155,0x56565b,roof)
  // 西南侧矮屋的残漆和三组空托架。高处留下围线，块面与板缝分开。
  B(-17.339,3.307,3.093,.873,.107,1.836,0x3e4042,6)
  B(-17.343,3.369,4.882,.996,.091,.067,0xa69e8b,6)
  for(let j=0;j<41;j++){
   const a=landNoise(58,j),x=-19.337+7.744*a
   const h=.104+.276*landNoise(1,j+4),y=3.476+.901*landNoise(12,j)-.094*cos(2.941*j)
   if(abs(x+17.339)<.738)continue
   B(x,3.27+j*.00049,y,.261+.472*landNoise(7,j),.024,h,j%2?0xc7c5bb:0xceccc1,6)
   if(j%4===0)B(x+.154,3.279+j*.00049,y-.246,.089,.018,.367,0xccc8ba,6)
  }
  B(-15.178,3.351,4.497,7.712,.052,.036,0x8c8981,6)
  for(let x of [-15.878,-14.213,-12.331]){
   B(x,3.363,4.403,.536,.094,.053,0x787a7f,6)
   B(x,3.363,4.122,.048,.084,.572,0x7f8587,6)
   overheadBar(x,3.387,4.404,x+.253,3.388,4.011,.047,0x787a7f)
  }
  B(-12.896,3.325,.056,2.968,.246,2.307,0x233536,curtain,.268)
  for(let x of [-14.319,-12.912,-11.451])B(x,3.473,.07,.106,.115,2.292,aluLight,6)
  B(-12.909,3.554,2.346,3.439,.462,.736,0x223a68,6)
  for(let i=0;i<8;i++)B(-14.098+.345*i,3.797,2.619,.165,.045,.13,i<4?0xa9bbcb:0x7794aa,6)
  for(let j=0;j<3;j++){
   B(-15.361,3.608+.214*j,2.016-.062*j*j,1.484,.241,.116,0x548e7b,roof)
   B(-15.361,3.54+.207*j,.29,.793,.119,1.413,0xbcbbb4,6)
  }
  for(let x of [-16.789,-15.997])B(x,3.537,1.913,.641,.512,.492,0xd7d7d0,condenser)
  for(let i of duo)B(-18.421+i*.468,3.355,.03,.873,.125,2.591,0x8d8d85,screenWall)
  B(-8.641,1.846,3.639,.876,.517,1.562,0xdbd9d2,condenser)
  B(-8.639,1.847,3.535,1.036,.653,.129,0x717b80,6)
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
 // 北侧停放区和黄色临时小棚。车位压缩为三格，标线升级为高清3D。
 parkingBays(-292.2995,-22.225,3,2.321,5.253,0,-1,0xeee9dc)
 roadStripe([[-295.85,-22.225],[-288.74,-22.225]],.14,0xeee9dc,null,false)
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
 for(let j=-4;j<=4;j++)roadStripe([[-291.246,-6+j*1.338],[-290.034,-6+j*1.338]],.80,0xeee8d8,null,false)
 // 2022 年招生办航拍里，两桥入口各一道黄黑减速带（已由 ych.js 实景3D speedBump 绘制，此处仅保留高清3D停止线与人行斑马线）。
 for(let s of duo){
  const z=-6+s*13
  roadStripe([[-328.468,z-6.205],[-328.468,z+6.205]],.18,0xf4eedc,null,false)
  roadStripe([[-332.472,z+s*8.494],[-327.396,z+s*8.494]],.17,0xf0eadb,null,false)
  for(let j=-3;j<=3;j++)roadStripe([[-329.654+j*.826,z+s*10.388-1.21],[-329.654+j*.826,z+s*10.388+1.21]],.44,0xf4eedc,null,false)
  // 过门后分出两侧人行带。车道的箭头在后排屋架下转向。
  rect(-282.101,-6+s*12.112,18.953,4.296,'#beb8ab',0,.183)
  track([[-273.174,-6+s*12.114],[-272.138,-6+s*5.264]],3.221,'#c8beb0')
  roadStripe([[-278.975,-6+s*4.517],[-274.925,-6+s*4.517]],.26,0xf3ecdc,null,false)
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
  for(let x of [-289.692,-291.021,-292.348])roadStripe([[x,z-.63],[x,z+.63]],.80,0xf2ecdc,null,false)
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
  yStudyTree(x,z,8.585+.427*j,.414)
 }
 for(let z of [-232.319,-222.618,-209.71])yStudyTree(208.198,z,9.477+.76*cos(z),.362)
 seed=saved
}
// 公寓按校方航拍和住宿费公示核为中区四组、南区七组。迎新图中区第二排的另一块地在实景里是草坪。
// 按球场一侧所见的黑绿色围网和石基。两片门扇贴着内侧，中央开口保留原路宽。
// 阳澄湖田径场。航拍 30.1 秒可见两块浅沙坑和偏向东半场的训练球门，北弯两片深黄土与南侧不同。
function yangchengTrack(){
 const w=42.251,d=89.45
 playArea(-245.583,164.241,0,w+3.4,d+3.5,()=>{
  runningTrack(0,0,38.465,d,{radius:39.353,pitch:1.07,lanes:8,base:'#a24342',ink:'#d8b2a5'})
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
  edge(39.697,'#a24342')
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
  // 东面与排球场相接，林荫步道直达塑胶跑道。围栏只在宿舍绿地向东转角。
  // 西侧靠河有一处低矮木质平台，直道外是白杆双头灯。靠门两端不放灯座。
  {
   const s=-1
   for(let t of [-25.747,23.821]){
    const x=-20.778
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
  for(let u of duo){
   tree(-21.901,u*d*.33,8.623,.269)
   tree(20.752,u<0?-42.346:22.948,8.623,.269,{trunk:.833,crown:.784})
   for(let i of duo)hedge(i*(w*.5-.79)-(i>0?1.447:0),u*d*.479,i*(w*.5-9.485)-(i>0?1.447:0),u*d*.478,1.164,1.401)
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
    // 球场东侧门和树道北门向场内开，跑道两端的门扇贴栏放。
    const folded=x<-224
    at(folded?u+k*w*.458:u-k*.172,folded?-.437:-w*.49,folded?PI+k*.306:H+k*.089,()=>{
     for(let j=1;j<8;j++)B(w*(j/8-.5),0,.216,.038,.057,2.386,0x2d5247,6)
     for(let y of [.189,1.184,2.391,2.598])B(0,0,y,w,.095,.089,0x2c534c,6)
     for(let p of duo)B(p*w*.5,0,.169,.088,.128,2.501,0x285749,6)
     B(w*.443,-k*.063,.965,.141,.181,.402,0x7e8f8d,6)
    })
   }
  })
 }
 gate(-245.583,92.974,PI,4.67)
 gate(-245.583,119.434,PI,4.67)
 gate(-245.583,209.046,0,4.67)
 gate(-201.567,177.327,H,4.49)
 gate(-222.414,109.99,PI,4.312)
}
// 南区球场的合影里，护栏前有一小排停车位，中间空出一条通往宿舍的路。
function yDormForecourt(){
 const saved=seed
 rect(-5.881,200.075,22.312,20.852,'#b9b39e',0,.183)
 rect(-3.158,200,32.075,3.3,'#decfb1',0,.41)
 for(let k of duo){
  const z=k<0?194.258:206.343
  if(k<0)groundKeep(-7.186,188.811,9.215,3.477)
  yParkingStrip(-7.186,z,3,H)
  hedge(-11.314,z-3.921,-11.314,z+3.478,1.324,1.173,0x507543)
  for(let j=0;j<2;j++){
   const color=k<0?(j?0xf0efeb:0x999e9a):(j?0x3e4649:0x323943)
   at(-7.186,z+k*(j?2.995:0),j?H:-H,()=>{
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
// 小龙同学 19:33–20:15、2024 年校方航拍 207.58 秒和视频 00:59.68。
// 六片混凝土篮球场纵向分两列，背对背的两组矮柱沿中央盖板分开，长边顺着宿舍。
function yBasketGrid(){
 const w=10.788,h=15.384,gutter=1.158,dx=(w+gutter)*.5,edge=w+gutter*.5,tip=h*1.5
 const level=(x,z)=>.087+.083*(1-abs(abs(x)-dx)/(w*.5))*clamp((tip-abs(z))*.433,0,1)
 return {w,h,gutter,dx,edge,tip,level}
}
function ySouthBasketball(){
 const {w,h,gutter,dx,edge,tip,level}=yBasketGrid()
 const ink='#dedccf',ground='#a5a197',b=.424*w,e=.411*h
 // 近照里的薄荷绿单杆篮架，背框用 V 形双斜撑，透空的篮板保留边线和白色靶框。
 function hoop(){
  const mint=0x63b693,pale=0x8ac2a6,dark=0x43846f
  const arm=1.384,rim=3.047
  soft(0,.463,.528,1.289,0,.51)
  B(0,0,-.063,.355,.372,.167,0x779882,stone)
   for(let s of duo)for(let j of duo)B(s*.133,j*.142,.099,.039,.039,.032,0x585b51,6)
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
  },.163)
 }
rect(0,0,2*edge,2*tip,ground,0,.121)
 // 远景预绘和脚下的实体坡面共用局部轴向，球线上的油漆损耗由水泥场材质给出。
 for(let k=-1;k<=1;k++)for(let t of duo){
  const x=t*dx,z=k*h
  const field=(k===-1&&t===1)?'#ada89d':k===1&&t<0?'#a6a397':'#a9a69b'
  current.courts.push([...dot(x,z),A,w*.5,h*.5,4,[field,field,'#a6a398']])
  pen.save();pen.translate(x,z)
  rect(0,0,2*b+.165,2*e+.165,ink)
  rect(0,0,b*2,e*2,field)
  rect(0,0,2*b,.114,ink)
  track(oval(0,0,b*.24,e*.128),.127,ink)
  for(let s of duo){
   rect(0,e*s*.791,b*.654,e*.414,'#aaa898')
   track([[-b*.327,e*s],[-b*.327,e*s*.586],[b*.327,e*s*.586],[b*.327,e*s]],.136,ink,null,true)
   track(oval(0,e*s*.586,b*.24,e*.128,18,s<0?H:-H,s<0?3*H:H),.127,ink,null,true)
   track(oval(0,e*s*.887,b*.881,e*.475,22,s<0?-H:H,s<0?H:3*H),.111,ink,null,true)
   const v=z+s*(e+1.063)
   at(x,v,s<0?0:PI,hoop,level(x,v))
  }
  pen.restore()
 }
 // 19:45–19:59。场边是短缝水泥沟盖，两列场地之间是长满杂草的透水砖。
 rect(0,0,gutter,2*tip,'#858275')
 function drain(x,z,a,length){
  at(x,z,a,()=>{
   B(0,0,-.107,length,.448,.139,0x716f64,stone)
   const n=ceil(length/1.453),step=length/n
   for(let i=0;i<n;i++){
    const u=step*(i+.5-n*.5)
    B(u,0,.024,step-.012,.435,.057,i%4?0xafa99d:0xb8b2a8,stone)
    for(let j=-2;j<=2;j++)B(u+j*step*.197,0,.077,.031,.282,.013,0x59554b,6)
   }
  })
 }
 for(let s of duo){
  drain(s*(edge+.222),0,H,tip*2)
  drain(0,s*(tip+.222),0,2*edge+.887)
 }
 // 石凳正反面是不同深浅的碎拼，压顶稍宽，横过上下两排长短不等的贴面石。
 function bench(x,z,a,i){
  const tints=[0x818485,0x8f8175,0xbfa99d,0xb6b2a5,0x835747,0xbdb8ab,0x989182,0x575a56,0xada8a3]
  at(x,z,a,()=>{
   B(0,0,-.028,2.164,.476,.551,0x716e66,stone)
   B(0,0,.508,2.284,.564,.069,0xcac4b6,cornice)
   for(let row=0;row<2;row++){
    const cuts=row?[0,.15,.341,.585,.743,.843,1]:[0,.223,.478,.589,.794,1]
    for(let k=1;k<cuts.length;k++){
     const x=(cuts[k]+cuts[k-1]-1)*1.082,y=.094+row*.209
     const c=abs(7*i+k*(i%2?7:5)+row*14)
     for(let s of duo)B(x,s*.237,y,(cuts[k]-cuts[k-1])*2.164-.011,.029,.199,tints[(c+3*s+3)%9],6)
    }
    for(let s of duo)B(s*1.081,0,.094+row*.209,.021,.476,.199,tints[(abs(i)+5*row+2*s+2)%9],6)
   }
  })
 }
 for(let s of duo){
  for(let i=0;i<3;i++)bench(s*[2.597,5.69,9.937][i],-tip-.739,0,i+3*s)
  for(let i=-5;i<=5;i++){
   if(!i)continue
   bench(s*(edge+.748),4.036*i,H,i+6*s)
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
  tree(x,z,h,t,{trunk:h<5?.761:.796,crown,lime:h>6?1.284:0})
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
    B(u,edge+k*1.464,.009,width+.134,.139,.164,0xbab9aa,stone)
    B(u+k*width*.5,edge,.011,.139,2.878,.158,0xbcbbae,stone)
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
 for(let [x,w,c,p] of [[-64.812,44.372,'#95aa5b','#cdbe8215'],[-11.424,42.166,'#8faf58','#b3bf881b']]){
  rect(x,160.282,w,38.778,c,0,1.114)
  yFaintGrassRows(x,w,p)
  const front=x<-50?-66.051:-11.762
  hedge(front-19.158,140.222,front+19.133,140.222,.894,.887,0x446d39)
 }
 for(let j=0;j<3;j++)for(let k=0;k<4;k++){
  if(j===1&&k===3)continue
  const [x,z]=ySaplingPlace(j,k)
  rect(x,z,1.657,1.716,'#8a9b55',0,.55)
  clump(x,z,3.335+.481*cos(k+j*3),.309+.091*cos(j),.865)
 }
 for(let j of duo)clump(-80.185+1.647*j,172.533,4.498,.289)
 yDormBoulevard()
 // 深色树丛分散在两处草坪拐角，边缘可见略矮的树冠。
 for(let [x,z,r]of [[-33.107,147.337,2.765],[-33.922,150.282,2.434],[-31.941,149.083,2.562],[-84.642,174.135,2.452],[-83.367,172.984,2.139]]){
  const saved=seed
  tree(x,z,3.462+.514*r,.416,{darkLeaf:true,evergreen:false,crown:.986,trunk:.797})
  seed=saved
 }
 // 两条草坪之间的小路。航拍里两侧有两排浓密树冠，偏南一端有深色树丛。
 for(let s of duo){
  rect(-38.875+s*3.155,160.918,2.258,36.733,'#758849')
  for(let k=0;k<7;k++){
   const x=-38.875+3.636*s+.295*sin(k*4),z=144.27+5.832*k
   clump(x,z,9.732+1.391*cos(k*1.763+s),[.241,.338,.503,.411,.281,.263,.348][k],1.11)
  }
 }
  // 南墙西段有一株明显高于两侧树冠的落叶乔木。
 for(let [x,z,v]of [[-84.143,142.465,.32],[-81.337,143.389,.286],[-77.548,142.288,.389],[-50.812,143.265,.338],[-29.213,144.811,.227],[-30.429,151.011,.81],[-93.144,175.612,.759],[-92.885,153.916,.448],[-93.1,157.407,.262]])clump(x,z,x===-77.548?10.987:x===-92.885?7.634:6.428+1.557*cos(z),x===-77.548?.673:v)
 // 主街的树列和南侧边路的路树。干线上留出穿过树荫的步行口。
 for(let [left,right,n] of yDormTreeRows()){
  for(let j=0;j<n;j++){
   let x=left+(right-left)*j/(n-1),z=110.047+(x+137)*.005
   if(x> -57.885)clump(x,z,9.67+1.289*sin(.338*x),[.267,.283,.456,.279,.325,.512,.244,.274][j],.973)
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
 for(let x of [-44.068,-36.175,-30.14,-23.874,-16.658,-9.256,6.66]){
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
 at(-139.192,115.692,-H,()=>{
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
 for(let [x,z]of [[-137.033,131.684],[-42.887,134.469],[-86.046,111.343],[-98.651,111.366]])at(x,z,.37*sin(x),()=>{
  const span=z<113?.676:1
  B(0,0,.078,.433,.401,1.024,0x664937)
  B(0,0,.302,.462,.454,.256,0x6a5439)
  B(0,0,.872,.549,.534,.212,0x654d38)
  for(let k=0;k<12;k++)at(0,0,k*TAU/12+.18,()=>{
   const c=[0x375738,0x496b3e,0x486038,0x304e35][k%4],y=1.202+.169*(k%3)
   overheadBar(.049,0,1.021,.574*span,0,y,.113,c)
   overheadBar(.488*span,0,y-.043,1.135*span,0,y-.109,.151,c)
   overheadBar(1.097*span,0,y-.084,1.435*span,0,y-.433,.115,c)
   for(let s of duo)B(.83*span,s*.106,y-.158,.412*span,.12,.094,c,2)
  })
 })
 for(let [x,z,w,h] of [[-137.082,136.734,4.653,10.721]]){
  rect(x,z,w,h,'#947f5f',0,.497)
  for(let k of duo){
   B(x+k*w*.5,z,.018,.19,h,.181,0xcac5b8,stone)
   B(x,z+k*h*.5,.024,w,.199,.174,0xc5c5b9,stone)
  }
 }
 // 红褐矮篱在食堂东沿，北面和南面都留出门前空地。
 for(let [x,z,l]of [[-146.625,135.43,7.84],[-146.516,152.56,8.102]]){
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
 if(flat)for(let [x,z,n] of [[-142.968,111.828,9],[-38.872,142.665,5]]){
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
 fence(-198.694,186.66,10.217,H)
 fence(-220.05,209.532,11.307,0)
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
  fill(oval(x,-192.647,.911,.923),'#807051')
  yStudyTree(x,-192.647,9.676+.819*cos(x),.422)
 }
 // 两处门口的侧向通道留空。把灌木收回窗下，沿路的双头灯另按树穴间距设置。
 hedge(70.2,-202.264,86.2,-202.264,.886,.661)
 hedge(112.691,-202.283,117.934,-202.283,.881,.673)
 hedge(125.193,-202.236,131.054,-202.236,.877,.677)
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

// 16:55–17:11。后勤楼前的白石桥没有红砖肩带，石栏内侧即沥青和消防黄格。
// 两个水口的落差在压缩后的场地里很小，桥缘厚度和接缝按路面横坡重排。
function yServiceBridge(){
 const saved=seed,roadAngle=-atan2(7,109),cx=32.581,cz=105+(cx-7)*7/109
 reserve(cx,101.217,27.042,33.14)
 reserve(46.626,93.271,22.531,17.456)
 reserve(43.749,115.577,17.221,8.436)
 const pearl=0xd5d2c2,pale=0xdedccf,rail=0xbcbcae,foot=0x83837a
 function carving(x,z,y,r,h,s){
  // 低浮雕连环。两面的绕序相反，叠环错开一点深度。
  const arc=(t,v)=>[X+aa*(x+cos(t)*r*v)+bb*z,y+sin(t)*h*v,Z-bb*(x+cos(t)*r*v)+aa*z]
  for(let j=0;j<12;j++){
   const a=j*PI/6*s,b=(j+1)*PI/6*s,c=sin(a)<0?0xe8e5d4:0x9c9a90
   landQuad(arc(a,1),arc(b,1),arc(b,.834),arc(a,.834),[s*bb,0,s*aa],c,6)
  }
 }
 at(cx,cz,roadAngle,()=>{
  rect(cx,cz,16.853,9.072,'#97928a',A,.233)
  rect(cx,cz,16.821,8.685,'#949294',A)
  for(let s of duo)groundKeep(...dot(0,s*4.517),18.411,.711,A)
  for(let s of duo){
   const z=s*4.517,step=1.867
   B(0,z,-.074,17.462,.558,.183,foot,stone)
   for(let j=-5;j<=5;j++){
    const p=j*1.583
    B(p,z,.107,1.579,.579,.139,[0xb6b5a9,rail,0xaaa99f][(j+5)%3],stone)
    B(p,z-s*.303,.019,1.58,.071,.089,0x6c6b66,6)
    if(abs(j)<3){
     B(p,z+s*.188,-.073,1.582,.338,.161,0x666966,stone)
     B(p-.491,z+s*.36,-.026,.136,.027,.102,0x57645a)
    }
   }
   for(let i=-4;i<=4;i++){
    const x=i*step,u=x+step*.5
    B(x,z,.246,.247,.286,.992,pearl,stone)
    B(x,z,.247,.276,.301,.142,rail,stone)
    B(x,z,1.211,.294,.315,.131,pale,6)
    B(x,z,1.341,.267,.281,.062,rail,6)
    for(let j=-2;j<=2;j++)disc(x,z,1.401+(j+2)*.069,.178*sqrt(1-j*j*.162),.069,pale,6,4)
    if(i===4)continue
    B(u,z,.243,.2,.184,.173,0x9c9d8f,stone)
    B(u,z,.402,1.632,.167,.572,0xcccbbd,stone)
    B(u,z,.959,.218,.163,.186,rail,stone)
    B(u,z,1.111,1.648,.203,.158,pearl,stone)
    B(u,z,1.265,1.643,.218,.049,pale,6)
    for(let k of duo){
     for(let h of [.426,.936])B(u,z+k*.087,h,1.598,.037,.041,pearl,6)
     for(let x1 of duo)B(u+x1*.778,z+k*.087,.453,.036,.041,.49,pearl,6)
     for(let j=-3;j<=3;j++)carving(u+j*.157,z+k*(.096+(j&1)*.007),.688,.142,.162,k)
    }
   }
   // 端头卷草纹石鼓的侧轮廓由高到低，前后两侧各有两圈刻纹。
   for(let t of duo){
    const u=t*step*4
    for(let [i,h] of [.964,.949,.919,.86,.757,.623,.527,.481,.451,.418,.341,.241].entries()){
     B(u+t*(.159+.08*i),z,.246+(i>9?(i-9)*.047:0),.081,.185,h,pale,6)
    }
    for(let k of duo){
     carving(u+t*.392,z+k*.103,.906,.19,.19,k)
     carving(u+t*.392,z+k*.104,.906,.111,.111,k)
     carving(u+t*.84,z+k*.103,.511,.157,.173,k)
     carving(u+t*.84,z+k*.104,.511,.086,.094,k)
     carving(u+t*.424,z+k*.104,.459,.063,.063,k)
    }
   }
  }
 })
 yChannelWalk()
 yChannelMouth(29.461,99.321,1.548)
 at(0,0,0,()=>yParkLight(45.441,100.237,H+roadAngle,1),.131)
 // 西侧端头保留路灯和通往后勤楼的视线，东角树冠垂到水边。
 for(let [x,z,a] of [[46.432,115.674,-.213],[39.711,118.393,-.447],[41.346,98.702,.429],[20.712,114.343,-1.833]])at(x,z,a,eastBankWillow)
 for(let [x,z,h] of [[51.519,115.906,11.117],[54.891,115.973,11.761],[58.866,121.168,9.643],[49.174,97.035,10.716],[22.138,99.096,11.215]]){
  tree(x,z,h,.38,{trunk:.519,crown:.931,lime:1.171})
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
 groundKeep(18.742,146.58,7.641,12.37)
 rect(18.741,146.58,7.267,11.871,'#adac9c',0,.892)
 parkingBays(15.69,146.259,3,2.955,5.787,H,1,0xeee8d8)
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
// 航拍 00:50.8 能同时看到主路转角、景石、三列树池和六丛红叶。
// 三列树池在石头与花带之间。石头前是南北向的校道，东面不再延长一段车道。
function yAxisPlan(){
 return {
  plaza:[-174.707,-162.245,-149.345],rows:[-15.184,-8.232,-1.28,5.672],
  west:[-188.536,-174.707,-162.245,-149.345],
  north:[-138.861,-131.681,-124.501,-117.321,-110.141,-102.961,-95.781,-88.601,-81.421,-74.241,-67.061],
  south:[-138.861,-129.888,-120.915,-111.942,-102.969,-93.996,-85.023,-67.077],
  ribbon:[[-144.612,-6.841],[-137.538,1.188],[-125.731,-14.762],[-110.426,1.602],[-98.619,-14.429],[-85.938,1.816],[-74.787,-14.317],[-63.834,-5.091]],
  flowers:[[-137.538,-11.633,-.258],[-125.731,-.874,.174],[-110.426,-10.485,-.055],[-98.619,-.476,.014],[-85.938,-10.601,-.069],[-74.787,-.921,.243]],
  left:-145.19,right:-63.199
 }
}
function yGateTrees(){
 const {west}=yAxisPlan()
 for(let sign of duo){
  const z=-6+8*sign
  // 西口一排高树留出转弯半径。东段移到步行广场外缘，对齐两边的方池。
  row(-257,z,-218.443,z,5.45,13,[.18,.33,.51,.63,.78])
  own('avenue',()=>{
   for(let x of west){
    const u=x+vary(-.15,.15),v=(sign<0?-21.488:20.739)+vary(-.16,.16)
    const h=13*vary(.79,1.13),t=pick([.2,.37,.68,.83])+ran()*.03
    yStudyTree(u,v,h,t)
   }
  })
 }
}
function yAxisBed(x,z,wide,leaf=true){
 const side=wide?3.734:3.106,base=side-.172
 B(x,z,.029,base,base,.605,0x68635e,stone)
 B(x,z,.605,side-.104,side-.104,.095,0x555551,stone)
 B(x,z,.676,side-.396,side-.396,.086,0x6c5e50,pine)
 for(let s of duo){
  B(x+s*(side-.28)*.5,z,.701,.28,side-.55,.113,0xb3b1a9,stone)
  B(x,z+s*(side-.28)*.5,.701,side,.28,.113,0xc2bfb5,stone)
  if(leaf)for(let i of [-1,0,1]){
   const dx=s*.916,dz=i*.788
   const color=i===0?0x677c37:i===s?0x768a45:0x5f753a
   B(x+dx,z+dz,.754,.761,.763,.359+.11*sin(x+4*i+s),color,pine,0,.12*cos(x))
   if(i)B(x+s*.366,z+dz*.962,.74,.493,.686,.291+.074*cos(x+i*s),color,pine)
  }
 }
}
function yParterre(){
 const {plaza,rows,west,north,south,left,right,ribbon,flowers}=yAxisPlan()
 const cx=(left+right)*.5,w=right-left
 reserve(-133.864,-2.627,146.24,59.589)
 rect(-134.672,-1.399,143.421,57.632,'#bdb8ad')
 rect(cx,-6,w+.285,28.479,'#827f61')
 rect(cx,-6,w,28.076,'#87ad4d')
 // 26:29 路口一侧的景石，外圈是修剪齐平的金叶矮篱，内圈是深棕色地被。
 rect(-189.69,-6,19.072,27.866,'#82933f')
 B(-189.69,-6,.017,19.044,27.821,.436,0xababa5,stone)
 B(-189.69,-6,.424,18.604,27.508,.56,0x755539,pine)
 for(let s of duo){
  for(let j=-6;j<=6;j++){
   const z=-6+2.112*j
   B(-189.682+8.160*s,z,.428,2.265,2.125,.692+.052*cos(j*1.15+s),j%2?0x9bad43:0x94a441,pine)
   B(-189.676+3.542*s,z,.727,7.052,2.123,.293+.043*cos(j*3+s),j%2?0x6f5937:0x795635,pine)
  }
  for(let j=-3;j<=3;j++)B(-189.691+j*2.011,-6+s*12.958,.449,2.026,1.568,.701+.034*sin(j),j%2?0xaab43f:0x9ba638,pine)
 }
 at(-189.228,-1.385,-H,()=>{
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
 for(let x of plaza)for(let j=0;j<rows.length;j++){
  const z=rows[j]
  if(j){
   yAxisBed(x,z,false,false)
   tree(x,z,8.976+.823*cos(x+2*j),.356+.064*j)
  }else{
   B(x,z,.113,2.534,2.537,.147,0xb3b0a5,stone)
   B(x,z,.245,2.161,2.159,.041,0x52565a)
   for(let i=-4;i<=4;i++)B(x+.243*i,z,.283,.081,2.133,.032,0x8d918b)
  }
 }
 for(let [j,x] of north.entries()){
  yAxisBed(x,-21.488,false,false)
  tree(x,-21.488,10.332+1.072*sin(x),j%3?.384:.245)
 }
 const resume=seed
 for(let x of west)for(let z of [-21.488,20.739])yAxisBed(x,z,z>0,z>0)
 for(let [j,x] of south.entries()){
  yAxisBed(x,20.739,true,true)
  yStudyTree(x,20.739,9.264+.782*cos(j),.432+.185*sin(j))
 }
 // 花带一侧的白干小树与步道外侧的方池错开，不种在通行线上。
 for(let s of duo){
  const z=-6+s*13.164
  for(let j=0;j<(s<0?7:8);j++){
   const x=cx+(j-(s<0?3:3.5))*9.251
   fill(oval(x,z,.757,.751),'#65702f')
   const h=6.458+.693*sin(j*2+s)
   tree(x,z,h,.438,{crown:.743,trunk:.681,evergreen:false,lime:1.536})

  }
 }
 seed=resume
 for(let s of duo){
  for(let i=-14;i<=14;i++){
   const x=cx+i*2.638
   B(x,-6+s*13.656,.061,2.662,.693,.697+.052*cos(i*3+s),i%2?0x73913e:0x76973a,pine)
   if(i%3===0)B(x,-6+s*13.719,.674,2.386,.595,.108+.033*cos(x),0x849d48,pine)
  }
  for(let i=-3;i<=3;i++)if(i!==0){
   const z=-6+3.468*i
   B(cx+s*(w*.5-.41),z,.024,.739,3.493,.711-.058*cos(i),0x729440,pine)
  }
  yWalkLight(left-.285,-6+s*11.094,.181)
 }
 track(ribbon,1.618,'#91a046')
 for(let [x,z,a] of flowers){
  soft(x,z,7.934,7.288,a,.79)
  at(x,z,a,()=>{
   for(let j=-4;j<=4;j++){
    const width=sqrt(1-j*j/20.251)*7.771
    B(0,j*.789,.034,width,.796,.644-.012*j*j,0x743142,pine)
    for(let s of duo)B(s*.247*width,j*.789,.589-.012*j*j,.461*width,.746,.195+.075*cos(j*2+s+x),[0x914354,0x82384b,0x793545,0x87485a][(j+5+s)%4],pine)
   }
  })
 }
 yAxisApproach()
}
// 25:45 过街提示，26:29 双柱交通牌。只保留能识别的标题、限速与行人优先字样。
function yGateRegulation(x,z,a,triangle=false){
 at(x,z,a,()=>{
  const dark=0x292829,red=0xae2835,back=0xe4e2d9,alloy=0x969a9a
  if(triangle){
   B(0,0,.044,.253,.264,.247,0x8a8680,stone)
   B(0,0,.218,.102,.108,3.491,alloy,6)
   for(let i=0;i<13;i++){
    const w=(13-i)*.109
    B(0,.077,2.803+.095*i,w,.077,.097,dark,6)
    if(i>0&&i<11)B(0,.133,2.803+.095*i,w-.291,.049,.096,0xeab83a,6)
   }
   for(let dx of [-.422,-.227,-.032,.163,.358])B(dx,.167,2.967,.082,.024,.055,dark)
   B(0,.176,3.397,.101,.046,.095,dark)
   B(-.024,.175,3.213,.101,.048,.179,dark)
   for(let s of duo){
    overheadBar(-.014,.174,3.329,.148*s,.174,3.224,.051,dark)
    overheadBar(-.019,.175,3.246,.144*s,.175,3.073,.062,dark)
   }
   return
  }
  for(let s of duo){
   B(s*.595,0,1.432,.152,.162,2.895,alloy,6)
   B(0,-.061,3.273+s*.734,1.827,.116,.076,alloy,6)
  }
  B(0,.101,1.532,2.158,.107,3.581,back,6)
  B(0,.172,1.578,2.074,.041,3.484,dark,6)
  B(0,.198,1.618,2.008,.031,3.402,back,6)
  lettering(0,.238,4.759,'校园道路',1.673,.316,dark)
  B(0,.24,1.744,1.831,.044,.913,dark,6)
  B(0,.266,1.78,1.756,.027,.827,back,6)
  lettering(0,.303,2.194,'行人优先',1.611,.337,dark)
  for(let s of duo)B(0,.307,2.185+s*.303,1.353,.029,.021,dark,6)
  for(let s of duo)for(let q of duo){
   const x=.491*s,y=3.597+.474*q
   for(let i=-6;i<=6;i++){
    const w=.067*round(sqrt(42.25-i*i))
    B(x,.243,y+.067*i-.032,2*w,.069,.068,red,6)
    if(abs(i)<6)B(x,.291,y+.067*i-.032,2*w-.143,.037,.068,s>0&&q<0?0x2b497e:back,6)
   }
   if(s>0&&q>0){lettering(x,.342,y,'20',.546,.307,dark);continue}
   if(s<0&&q>0){
    B(x-.125,.327,y-.043,.17,.029,.094,dark)
    for(let i=0;i<=3;i++)B(x-.035+.047*i,.327,y-.056-.023*i,.05,.03,.112+i*.045,dark)
    for(let j of [-1,0,1])B(x+.214,.327,y+.095*j,.094,.033,.042,dark)
   }
   if(s<0&&q<0)for(let b of duo){
    const t=x+b*.098
    B(t,.326,y-.104,.047,.038,.223,dark)
    overheadBar(t,.331,y+.129,t-.092*b,.33,y+.029,.044,dark)
    B(t-.079*b,.332,y+.024,.035,.049,.093,dark)
   }
   if(s>0&&q<0)overheadBar(x-.297,.345,y-.291,x+.297,.345,y+.291,.072,red)
   overheadBar(x-.297,.359,y+.291,x+.297,.359,y-.291,.072,red)
  }
 },triangle?0:.218)
}
function yAxisHandrail(x0,x1,z,y0,y1){
 const n=ceil((x1-x0)/1.743)
 for(let j=0;j<=n;j++){
  const x=lerp(x0,x1,j/n),y=lerp(y0,y1,j/n)
  B(x,z,y-.026,.173,.181,.117,0x7a7875,6)
  B(x,z,y+.068,.077,.084,1.131,0xa5a5a2,6)
 }
 for(let y of [.333,.646,.914,1.213])overheadBar(x0-.138,z,y+y0,x1+.138,z,y+y1,y>1?.113:.057,0xb4b3ad)
}
function yAxisApproach(){
 const resume=seed
 // 两级石阶前是交通牌，旁边还有一条扶手斜道。中部的短栏两侧都能走。
 yGateRegulation(-200.161,22.831,-H)
 yGateRegulation(-205.842,24.337,PI,true)
 B(-196.41,22.676,.042,11.038,2.783,.646,0x716e6a,stone)
 B(-196.41,22.676,.656,11.22,2.947,.119,0xcac6ba,stone)
 for(let j=-4;j<=4;j++){
  const u=-196.41+j*1.147
  B(u,22.675,.772,1.312,2.326,.763+.052*sin(j),j%2?0x698139:0x60763b,pine)
  B(u,22.684,1.431,1.223,2.224,.195+.072*cos(j*2),j%2?0x819644:0x819c3d,pine)
 }
 B(-192.692,13.661,.335,3.279,.59,.18,0xaaa9a4,stone)
 yAxisHandrail(-194.048,-191.27,13.661,.514,.514)
 for(let z of [24.459,27.382])yAxisHandrail(-201.639,-188.292,z,.082,.339)
 for(let [x,z] of [[-204.891,-16.624],[-204.927,-.761],[-204.891,5.167],[-204.835,21.473],[-204.888,30.224]]){
  yStudyTree(x,z,10.562+.872*cos(z),.473)
  for(let s of duo){
   B(x+s*1.002,z,.117,.158,2.112,.118,0xbab6a8,stone)
   B(x,z+s*.975,.12,1.898,.161,.107,0xc4bcad,stone)
  }
  B(x,z,.069,1.909,1.869,.088,0x81705a,stone)
 }
 // 金属盖板和地上的窄缝。
 for(let [x,z,h] of [[-196.264,16.956,.339],[-184.032,13.278,.278]]){
  B(x,z,h-.092,2.308,1.744,.104,0x665f58,6)
  B(x,z,h+.01,2.117,1.563,.025,0x8f8a7c,6)
  for(let i=-5;i<=5;i++)B(x+.177*i,z,h+.033,.064,1.398,.012,0x80786c,6)
  B(x,z,h+.039,2.074,.079,.011,0x5b5852,6)
 }
 // 晚景 sj1945 可见门内的主灯与内侧双头矮灯。
 for(let s of duo){
  for(let x of (s<0?[-259.171,-233.824]:[-255.643,-229.521]))yTwinLamp(x,-6+6.452*s,0,.045)
 }
 seed=resume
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
  at(xC+wC*.5,0,H,()=>yLabPorch(south))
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
   // 冶金楼东面 11:51 可见两层露天廊道和栏杆，院内侧为玻璃围护。
   if(!south&&xs>0)continue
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
  if(j>1){
   B(25.565,4.693,level+j*F+.778,.144,.891,1.439,shadow,sash,.157+.111*(j%4))
   B(25.602,4.693,level+j*F+.665,.212,1.072,.118,edge,cornice)
  }
 }
// 16:49–16:53。东面山墙的通风百叶、蓝底楼牌和上白下青的短方牌。
 at(25.503,0,H,()=>{
  for(let v of [1.692,2.723,3.874,5.683,6.463])for(let x of [-3.548,-.081]){
   B(x,.007,v,3.401,.031,.018,0xbebeb8)
  }
  for(let [x,y] of [[-4.484,3.452],[-4.484,6.452]]){
   B(x,.053,y,1.054,.113,1.196,0x28323a)
   for(let j=0;j<15;j++)B(x,.118,y+.064+j*.076,1.012,.061,.037,0x979a94,6)
   for(let s of duo)B(x+s*.534,.127,y-.034,.067,.066,1.257,0xe2e0da,6)
  }
  B(-4.632,.061,2.969,1.207,.096,.421,0x315889,6)
  lettering(-4.632,.128,3.175,'单身教工宿舍',1.147,.203,0xf1f2eb)
  B(-.948,.049,3.974,.883,.138,.747,0xcecfcb,6)
  B(-.948,.128,3.974,.885,.048,.196,0x356989,6)
  lettering(-.948,.141,4.431,'单身公寓',.789,.214,0x484f55)
 })

 {
  const saved=seed
  for(let i=0;i<9;i++)bush(26.899+.162*cos(i),-4.347+i*1.101,1.496+.42*cos(i*1.902),i%2?0x568443:0x68853d)
  hedge(29.449,-5.111,29.229,4.453,1.014,.894,0x587541)
  tree(31.124,-3.521,11.59,.338,{trunk:.58,crown:.983})
  at(32.256,6.097,.527,eastBankWillow)
  seed=saved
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
 for(let [x,z,u,v] of [[98.676,182.161,98.514,185.493],[99.449,194.761,99.451,202.286],[99.46,205.305,99.577,207.745],[149.085,183.004,155.824,191.127],[154.714,208.163,159.209,203.896],[136.431,215.411,141.855,215.118],[119.924,160.911,124.236,158.371]]){
  hedge(x,z,u,v,1.116,.783,0x58733b)
 }
 for(let [x,z,h,t] of [
  [98.866,179.891,9.827,.42],[99.028,189.901,9.939,.278],[98.911,193.963,8.643,.382],[98.868,203.147,10.406,.339],
  [98.815,212.191,10.141,.391],[99.701,223.413,11.61,.157],[107.38,224.381,9.122,.269],[115.812,225.315,8.779,.488],
  [127.977,221.769,8.296,.459],[137.184,221.562,8.767,.223],[159.965,214.077,10.255,.366],[164.554,208.426,10.117,.287],
  [164.566,201.741,9.819,.197],[165.489,181.473,10.226,.369],[157.929,176.527,10.86,.138],[151.411,172.283,9.783,.341],
  [141.544,160.21,9.911,.292],[134.495,158.352,10.997,.249],[122.52,157.561,9.975,.277],[108.815,152.243,9.537,.486],
  [100.031,156.981,9.623,.279],[107.537,143.944,8.251,.152],[128.363,140.725,8.687,.372],[140.431,138.318,8.219,.212]
 ]){
  tree(x,z,h,t,{trunk:.478,crown:.865,lime:1.283})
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
// 17:21–17:31 第二食堂西北面。两列通窗在墙内，雨棚外挑，首层门上方是分开的玻璃压条。
 function messFront(){
  const dark=0x363b42,edge=0x5d6060,metal=0x565952
  function glassDoor(x,z,y,w,h){
   h+=.338
   B(x,z+.068,y,w,.163,h,0x25313b,121,.247)
   for(let j of [-1,0,1])B(x+j*w*.492,z+.165,y-.022,.052,.06,h+.079,dark,6)
   for(let k of [0,.914,h])B(x,z+.178,y+k,w,.061,.068,edge,6)
   for(let k of duo)B(x+k*.127,z+.214,y+.95,.033,.076,.429,metal,6)
  }
  function bank(x,y,w,v){
   B(x,.036,y-.049,w+.138,.121,2.451,0x2a333d,6)
   const pitch=w/7
   for(let k=0;k<7;k++){
    const u=x+(k-3)*pitch,shade=v+.154*sin(k*1.647+x)
    B(u,.091,y,pitch-.027,.096,2.306,0x444f57,121,shade)
    B(u,.138,y+.056,pitch-.045,.035,.433,0x67737b,121,.161)
   }
   for(let j=-3;j<=4;j++){
    const full=j===-3||j===4||j%2
    B(x+(j-.5)*pitch,.145,y+(full?-.029:.456),.058,.082,full?2.385:1.593,dark,6)
   }
   for(let k of [0,.488,2.052,2.318])B(x,.155,y+k,w+.041,.08,.049,dark,6)
   B(x,.074,y-.111,w+.196,.226,.088,0xcac9c5,6)
  }
  for(let y of [3.979,7.169]){
   bank(-5.817,y+.098,7.448,y<7?.311:.24)
   bank(4.061,y+.098,7.417,y<7?.377:.218)
  }
  B(8.688,.069,5.739,1.154,.125,.644,0x3c6194,6)
  lettering(8.688,.156,6.044,'第二食堂',1.102,.264,0xf4f2e9)
  glassDoor(4.757,.022,.151,1.665,2.255)
  B(5.966,.091,1.602,.427,.113,.314,0xbbb5a3,6)
  for(let j=0;j<2;j++)B(5.981,.149,1.727-j*.076,.324,.023,.021,metal)
  // 两只叠放的双风扇空调架和立管，旁边留出首层门的净空。
  for(let j of [0,1]){
   const y=.172+1.318*j
   B(8.214,.378,y,.956,.612,1.227,0xd9d7cc,6)
   for(let t of [0,1])B(8.224,.643,y+.065+t*.553,.748,.116,.567,0xcacabe,condenser)
   for(let k=0;k<8;k++)B(7.733,.432,y+.087+k*.138,.016,.314,.06,0x676762)
   B(8.205,.357,y-.065,1.11,.828,.098,0x6f716e,6)
  }
  B(8.852,.177,.074,.108,.133,3.728,0x8b877f,6)
  B(8.852,.255,.219,.195,.558,.119,0x77746f,6)
  B(6.979,.077,.136,.104,.147,3.647,0xc6c0b7)
  // 左侧黑色屏和两块铭牌。原片拍不到内容，不在屏幕上添加广告字样。
  B(-2.205,.118,1.437,3.918,.21,2.062,0x2d2a2e,6)
  B(-2.208,.213,1.519,3.765,.061,1.913,0x231e26,6)
  B(-5.221,.061,1.475,1.868,.105,1.021,0x99958b,6)
  B(-5.17,.048,2.496,1.148,.107,.629,0xb59d78,6)
  for(let k of [-1,0,1])B(-5.182,.103,2.676+k*.083,.693,.016,.028,0x7d715a,6)
  B(-10.725,.072,.202,1.088,.11,1.28,0x304248,screenWall)
  for(let v of [.159,1.412])B(4.614,v,3.736,9.532,.103,.102,metal,6)
  for(let k=0;k<10;k++){
   const x=.121+k*.929
   B(x,.882,3.854,.907,1.627,.044,0xaeb3aa,121,.122)
   B(x-.45,.832,3.799,.074,1.728,.106,metal,6)
   B(x-.449,.134,3.653,.144,.264,.223,0x74756e,6)
   overheadBar(x-.45,.226,3.666,x-.45,.678,3.811,.054,edge)
  }
  B(4.556,1.694,3.828,9.808,.061,.091,0x848780,6)
  // 走廊过楼梯间窗下，入口在桥板下。栏杆、踏步、花池的朝向跟随食堂前墙。
  const ex=13.24,count=20,step=.263,top=3.976,lo=.144,dz=.557,drop=(top-lo)/count
  const black=0x474542,cream=0xd9d7cd
  B(11.33,-.496,top-.332,4.189,4.628,.331,0xcccac1,stone)
  B(12.647,-3.351,top-.317,2.331,2.454,.314,0xc3c0b7,stone)
  B(11.299,1.793,top-.391,4.115,.167,.39,0xbab7ac,stone)
  B(12.94,1.45,.123,.467,.589,3.533,cream,63,-3.72)
  B(13.124,-.491,.108,.365,.522,3.571,trim,63,-3.73)
  B(10.407,-.908,.114,1.901,1.97,3.57,0xeeeae0,63,-3.72)
  glassDoor(10.427,.09,.146,1.419,2.292)
  B(11.643,.102,1.668,.416,.107,.227,0xa5a197)
  // 雨棚末端的木格方箱，保留去两扇门及楼梯的空位。
  B(8.328,1.661,.13,1.24,1.174,.925,0x564637)
  for(let j=-3;j<=3;j++)for(let s of duo){
   B(8.328+j*.17,1.661+s*.593,.139,.136,.134,.991,j%2?0x846e50:0x786042,6)
   B(8.328+s*.623,1.661+j*.168,.142,.097,.146,.987,j%2?0x7d674b:0x71573b,6)
  }
  const bars=(u,v,x,z)=>{
   const n=ceil(hypot(u-x,v-z)/1.32)
   for(let j=0;j<=n;j++)B(lerp(u,x,j/n),lerp(v,z,j/n),top-.023,.057,.061,1.063,black,6)
   for(let j of [.218,.423,.623,.808,1.026])stroke(u,v,x,z,top+j,j>1?.091:.032,j>1?.072:.036,black,6,.014)
  }
  bars(9.343,1.766,ex,1.766)
  bars(9.341,1.729,9.341,.129)
  bars(11.506,-.088,11.506,-4.434)
  bars(9.446,-.096,11.504,-.096)
  bars(13.36,-.607,13.36,-2.163)
  bars(13.36,-2.163,13.759,-2.163)
  bars(13.759,-2.163,13.759,-2.606)
  for(let j=count-1;j>=0;j--){
   const u=ex+(j+.5)*step,y=top-(j+1)*drop
   B(u,dz,.046,step+.002,2.211,y-.046,0xc6c2b6,stone)
   B(u+.134,dz,y-.054,.044,2.153,.054,0x8e8b86,6)
   for(let s of duo){
    const v=dz+s*1.163
    B(u,v,.047,step+.005,.157,y+.14,0xcac9c2,stone)
    if(j%3===0||j===count-1)B(u,v,y+.149,.066,.072,.99,black,6)
   }
  }
  for(let s of duo)for(let h of [.328,.521,.719,.925,1.111]){
   const v=dz+s*1.163
   overheadBar(ex,v,top+h-.044,ex+step*count,v,lo+h-.044,h>1?.087:.033,black)
  }
  B(ex+1.998,dz+1.242,.227,3.041,.1,.863,0x353c3f,screenWall)
  for(let k=0;k<6;k++)B(ex+1.998,dz+1.302,.303+k*.127,2.931,.044,.032,0x686963,6)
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
  if(j===1){
   B(-17.954,-6.454,3.976,1.469,.162,4.064,dark,121,.233)
   B(-17.954,-6.58,3.977,.112,.089,2.238,frame)
   B(-17.954,-6.582,6.217,1.492,.086,.077,frame)
   B(-17.954,-6.583,4.911,.666,.088,.166,frame)
  }else B(-17.954,-6.454,y,1.306,.162,2.691,dark,121,.187+j*.119)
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
  B(4.938,-13.293,.586,21.196,12.458,3.859,wall,plaster,-deck)
  B(4.938,-13.293,4.442,21.196,12.458,deck-4.442,wall,plaster,-deck)
  B(4.938,-13.295,deck,21.291,12.497,.103,0x65615b,roof)
  lip(-5.651,-19.523,15.531,-19.523,deck+.103)
  lip(15.532,-19.522,15.532,-7.182,deck+.103)
  lip(15.533,-7.185,14.105,-7.185,deck+.103)
  at(3.886,-19.522,PI,()=>{
   messFront()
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
  // 航拍可见五座支架。17:20.8–17:21.3 能辨出后面三个字，前两字按校区名推断。
  for(let i=0;i<5;i++){
   const x=8.041-i*2.69
   at(x,-15.798,PI,()=>{
    B(0,-.381,10.121,1.497,1.072,.102,0x6c6257,cornice)
    for(let s of duo){
     B(s*.543,.016,10.182,.064,.065,2.484,0x6c6b60)
     B(0,.045,11.937+s*.811,1.729,.07,.039,0x847876)
     overheadBar(s*.54,-.841,10.226,s*.54,.022,12.014,.069,0x635f5a)
    }
    for(let j=-3;j<=3;j++)B(0,.059,11.922+j*.213,1.399,.048,.016,0x9e9288,6)
    lettering(0,.115,11.941,'阳澄湖餐厅'[i],1.558,1.686,0x90392f,false,false,true)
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
   if(!j)continue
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
// 底图供小地图与远景过渡，西广场的分格与地形由 yLibraryCourt 负责。
function yLibraryWestSquare(){
 const grout='#8e8781',border=0x635e57
 ySquareAccents()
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
    ring(u,v,.011,.882,.136,.487,border,stone,n)
    ring(u,v,.484,.908,.176,.115,0xbab7ad,stone,n)
    B(u,v,.034,1.492,.61,.503,0x7e664d,10)
    B(u,v,.035,.613,1.484,.506,0x816548,10)
    B(u,v,.041,1.109,1.115,.496,0x826543,10)
    if(treeIn)at(0,0,0,()=>tree(u,v,5.55+.695*cos(2*i+t),.489,{trunk:.477,crown:.621,evergreen:false,lime:1.339}),.481)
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
   // 01:06、27:51 修剪齐平的方篱，中心后退为暗绿色灌木。
   const rim=0xb4b1a9
   B(x,z,.037,5.308,5.345,.314,0x666461,stone)
   B(x,z,.342,4.943,4.904,.095,0x635244,10)
   for(let s of duo){
    B(x,z+s*2.446,.333,5.43,.521,.137,rim,stone,-.711)
    B(x+s*2.443,z,.335,.521,4.399,.134,rim,stone,-.713)
    B(x+.263*s,z,.424,3.659,4.199,.559,0x48622f,pine)
    for(let j=-2;j<=2;j++){
     const u=j*.823,h=.599+.029*sin(x+u+.931*s)
     B(x+u,z+1.764*s,.431,.841,.784,h,j%2?0x647e36:0x617d39,pine)
     B(x+u,z+1.762*s,.429+h,.824,.77,.059+.019*cos(j*x),0x718d44,pine)
     if(abs(j)<2){
      B(x+1.754*s,z+u,.438,.753,.824,h,0x5c7934,pine)
      B(x+1.739*s,z+u,.427+h,.763,.833,.053+.023*sin(x+u),0x678439,pine)
     }
    }
   }
   for(let i=0;i<4;i++){
    const dx=sin(i*H),dz=cos(i*H)
    B(x+.765*dx,z+.765*dz,.867,1.37,1.36,.185+.079*cos(x+i),0x587738,pine)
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
   if(!flat){
    if(horizontal)rect(-19.152,-44,45.906,4.426,'#57b7bd',0,.104)
    else rect(x,-39.488,4.509,6.291,'#57b7bd',0,.131)
   }
   track(ps,w+.118,'#704738',null,true)
   track(ps,w,'#89483e',null,true)
   if(horizontal)yLibraryJetty()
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
 yWestCorner()
 // 水面上方一圈低石压顶，不做高墙。白色门廊外的人行道可直接通往二教。
 for(let i=0;i<20;i++){
  let a=(i+.5)*PI/24
  B(57+49.412*sin(a),-6-49.412*cos(a),.031,6.535,.356,.328,stoneCol,stone,0,-a)
 }
 B(35.1,-55.231,.03,43.833,.434,.316,stoneCol,stone,0,.0245)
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
  B(x,z+.526,.044,7.638,3.059,.341,0xaaa8a1,stone)
  B(x,z+.527,.374,7.236,2.703,.209,0x6e774e)
  B(x,z+.84,.519,7.12,2.177,.627,0x455d33,pine)
  if(j!==0){
   const u=j===1?x-1.647:x+1.253
   tree(u,z+1.336,j===1?8.342:9.734,.353,{crown:.633,trunk:.719,evergreen:true})
  }
  for(let k=-1;k<=1;k++){
   const q=x+2.417*k
   B(q,z,1.024,1.504,1.314,.609,0x4d7232,pine)
   B(q,z,1.564,1.171,1.075,.299,0x64843f,pine)
  }
 }
 // 车只停在画面里能分清的两排。靠东的门廊下依次是一辆白车、两辆深车和一辆蓝车。
 for(let j=0;j<=4;j++){
  rect(43.293+j*3.195,37.664,.097,5.884,'#928979')
  rect(28.285+j*3.233,46.069,.104,6.317,'#f3ecdc')
 }
 for(let s of duo)rect(34.749,46.069+s*3.155,13.039,.111,'#ebe4da')
 for(let [x,z,a,c,k] of [
  [41.615,35.878,.023,0x7c3036,0],[44.791,37.571,3.164,0xeeeade,1],
  [47.942,37.606,3.103,0x243039,0],[51.096,37.539,.013,0x262833,1],[54.288,37.728,3.126,0x325b85,0],
  [33.123,46.093,.011,0xc5c8c9,0],[36.329,46.109,.026,0x943832,0]
 ])yLibraryCar(x,z,a,c,k)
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

// 其余两处小塘保留原有的疏密和随机序列。近桥的浮叶分两瓣折起，
// 盛夏粉白花朵从叶间伸出。图书馆北面的长塘另按栈道轮廓布置。
function yLotusPatches(x,z,w,d,n,near=false){
 function pad(u,v,r,a,c,flower,detail){
  const y=.043+.054*abs(sin(1.234*u+4.653*v))
  yLotusLeaf(u,v,r*.511,a,y,.042*cos(u+v),detail?.091:0,c,detail?-1:-2)
  if(flower)yLotusFlower(u,v,.314+.206*abs(sin(u*.931+v)),a,flower)
 }
 for(let i=0;i<n;i++){
  const a=ran()*TAU,r=sqrt(ran())*.94,u=x+w*.48*r*cos(a),v=z+d*.48*r*sin(a),b=vary(.72,1.74)
  const c=pick([0x528845,0x6ea046,0x8db057]),f=ran()<.3?pick([0xffbec4,0xf691af,0xf8e1d9]):0
  if(n!==344)pad(u,v,b,a,c,f,near||i%3===0)
 }
 if(n===344)yLibraryLotus()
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

// 校园街具。实拍能确认的形式按镜头绘制，分布与数量按现有场地估排。
function yWave2Furniture(){
 const saved=seed
 // 1. 花岗岩挡车石球（frame_340s / frame_700s / frame_1170s / frame_1750s）
 function yBollard(x,z,r=.29){
  B(x,z,.008,r*2.12,r*2.12,.09,0x7d796f,stone)
  B(x,z,.095,r*1.82,r*1.82,.09,0xa29d93,stone)
  B(x,z,.17,r*1.52,r*1.52,r*1.38,0xbcb8ae,stone)
  B(x,z,.17+r*.24,r*1.92,r*1.32,r*.92,0xc5c1b7,stone)
  B(x,z,.17+r*.24,r*1.32,r*1.92,r*.92,0xc1bdb3,stone)
  B(x,z,.17+r*1.08,r*1.26,r*1.26,r*.38,0xd0cbc0,stone)
 }
 // 2. 校园警务亭 + 黄黑可移动铁马护栏（frame_1750s 第一食堂/宿舍路口）
 // 28:58–29:09，值班亭在两栋中区公寓之间，蓝色腰牌、暗色转角、浅坡小屋顶。
 function yGuardBooth(x,z,a=0){
  const strut=0x354049,dark=0x2b3038,blue=0x29558b
  at(x,z,a,()=>{
   B(0,0,-.145,2.156,2.108,.258,0x8a8580,stone)
   B(0,0,.094,1.951,1.916,.097,0xb3b2aa,stone)
   B(0,0,.173,1.782,1.757,2.573,dark,6)
   for(let i=0;i<4;i++)at(0,0,i*H,()=>{
    B(0,.894,.181,1.701,.077,.928,0x41484c,6)
    B(0,.943,.206,1.627,.035,.749,0x454f55,6)
    B(0,.896,1.079,1.714,.097,1.186,0x283d49,curtain,.36)
    B(0,.969,1.068,1.696,.166,.087,0x393e44,6)
    B(0,.961,2.162,1.719,.105,.097,0x32373d,6)
    for(let s of duo){
     B(s*.896,.877,.149,.166,.156,2.596,strut,6)
     B(s*.291,.963,1.116,.053,.055,1.083,0x43474a,6)
    }
    B(0,.917,2.212,1.676,.092,.407,blue,6)
    for(let k=-2;k<=2;k++){
     B(k*.249,.969,2.319,.153,.036,.197,0xa3c2dc,6)
     B(k*.249,.991,2.361,.112,.032,.041,blue,6)
    }
    B(0,.934,2.603,1.913,.143,.112,0x242934,6)
   })
   B(0,0,2.681,2.214,2.133,.137,dark,cornice)
   for(let j=0;j<4;j++)B(0,0,2.794+j*.075,2.046,2.186-j*.502,.079,j%2?0x41474c:0x4c5154,roof)
   B(0,0,3.074,2.129,.293,.081,0x60616a,roof)
   B(.822,.973,2.674,.316,.365,.094,0xced0cb,cornice)
   B(.811,1.102,2.593,.178,.137,.133,0x27323a,6)
   B(.804,1.186,2.626,.076,.041,.079,0x506b7a,6)
  },.124)
 }
 function yAFrameBarrier(x,z,w=2.6,a=0){
  at(x,z,a,()=>{
   const yellow=0xd9a638,black=0x2d3033
   for(let s of duo){
    const u=s*(w*.5-.08)
    B(u,0,.017,.167,.674,.107,black,6)
    overheadBar(u,-.311,.064,u,0,1.157,.076,yellow)
    overheadBar(u,.311,.064,u,0,1.157,.076,yellow)
    B(u,0,1.091,.161,.141,.167,yellow,6)
   }
   const size=(w-.233)/3
   for(let j=0;j<3;j++){
    const p=(j-1)*size
    for(let s of duo){
     const x=p+s*size*.48
     overheadBar(x,.013,.137,(p+x)*.5,.013,.641,.074,black)
     overheadBar((p+x)*.5,.013,.641,p,.013,1.169,.074,yellow)
    }
   }
   for(let j=-3;j<=3;j++)for(let y of [.094,1.124]){
    B(j*w/7,0,y,w/7+.008,.104,.094,j%2?yellow:black,6)
   }
   B(.131,-.084,.478,.545,.046,.414,0x265281,6)
   for(let j=0;j<3;j++)B(.133,-.113,.572+j*.091,.437,.021,.031,0xbecbcd,6)
  },.07)
 }

 // 29:09 三面独立红牌。每牌四行双字，白色圆章下是透空交叉纹。
 function yDormTriplet(x,z,a){
  at(x,z,a,()=>{
   const red=0xa42c42,cream=0xeee6d4
   const rows=['富强民主文明和谐','自由平等公正法治','爱国敬业诚信友善']
   for(let i=0;i<3;i++){
    const u=(i-1)*1.192
    B(u,0,.002,.749,.359,.177,0x919183,stone)
    for(let s of duo){
     B(u+s*.377,0,.06,.069,.107,1.203,red,6)
     overheadBar(u+s*.348,0,.242,u-s*.329,0,.907,.059,red)
     overheadBar(u+s*.354,0,.297,u+s*.024,0,.641,.061,red)
     overheadBar(u+s*.35,0,.946,u+s*.022,0,.608,.061,red)
     B(u+s*.239,.067,.825,.141,.063,.119,red,6)
     B(u+s*.251,.065,.362,.128,.066,.115,red,6)
    }
    for(let y of [.158,.998,1.135])B(u,0,y,.758,.127,.067,red,6)
    B(u,0,1.166,.811,.137,1.354,0xbe324f,6)
    B(u,0,2.492,.716,.154,.082,red,6)
    B(u,.079,1.303,.387,.043,.227,cream,6)
    B(u,.081,1.226,.248,.051,.368,cream,6)
    B(u,.109,1.313,.198,.032,.195,0xd1c3ac,6)
    for(let j=0;j<4;j++)lettering(u,.09,2.326-.18*j,rows[i].slice(j*2,j*2+2),.345,.161,cream)
   }
  },.153)
 }
 // 3. 三联红色校园竖向宣传牌（frame_1750s）
 function yRedNoticeTriplet(x,z,a=0){
  at(x,z,a,()=>{
   for(let i=-1;i<=1;i++){
    const u=i*.92
    B(u,0,.01,.66,.34,.10,0x5a5d5e,stone)
    B(u,0,.11,.60,.11,1.92,0xb33238,6)
    B(u,0,2.02,.64,.14,.09,0x8e2429,cornice)
    B(u,.064,1.62,.44,.03,.24,0xf5ebd8,6)
    for(let k=0;k<4;k++)B(u,.066,.46+k*.26,.40,.028,.075,0xf2e4d0,6)
   }
  })
 }
 // 4. 有顶玻璃校园宣传栏（frame_1760s）
 function yCampusShowcase(x,z,w=7.2,a=0){
  at(x,z,a,()=>{
   const n=max(2,round(w/2.25)),span=w/n
   for(let i=0;i<=n;i++){
    const u=(i-n*.5)*span
    B(u,0,.01,.26,.28,.16,0x7e8382,stone)
    B(u,0,.16,.12,.14,2.46,0x3c454a,6)
   }
   B(0,0,2.56,w+.56,1.16,.12,0xdcd9ce,roof)
   B(0,0,2.68,w+.42,.74,.08,0x495358,cornice)
   for(let i=0;i<n;i++){
    const u=(i+.5-n*.5)*span
    B(u,0,.74,span-.16,.15,1.42,0x434d52,6)
    B(u,.08,.82,span-.30,.05,1.24,i%2?0x9e3f3a:0x3f6568,6)
    for(let s of duo){
     B(u+s*span*.22,.11,.94,span*.36,.03,1.02,0xf2ece0,6)
     B(u+s*span*.22,.128,1.76,span*.28,.02,.10,i%2?0x963932:0x3b686b,6)
     B(u+s*span*.22,.128,1.26,span*.28,.02,.28,[0x6e858c,0x94a37b,0xc27a5f][(i+(s>0?1:0))%3],6)
    }
   }
  })
 }
 // 08:59、10:51、12:51 学院立牌。中文直排，较小的英文沿侧边顺时针旋转。
 function yVerticalSignpost(x,z,a,type){
  const [title,english,band,ink]=[
   ['轨道交通学院','SCHOOL OF RAIL TRANSPORTATION',0x8cbb54,0x35343e],
   ['苏州大学机器人与微系统研究中心','ROBOTICS AND MICROSYSTEMS CENTER, SOOCHOW UNIVERSITY',0xd0b995,0x712e49],
   ['苏州大学机电工程学院','SCHOOL OF MECHANICAL AND ELECTRICAL ENGINEERING',0x244771,0x1e3656]
  ][type]
  const air=type===2?-1:1,border=type===1?1:-1,high=type===1?4.52:4.17
  at(x,z,a,()=>{
   B(0,0,.013,.899,.31,.312,0x4c555e,6)
   B(0,-.025,.325,.932,.233,high-.352,0x52616c,6)
   B(0,.102,.454,1.057,.094,high-.437,0xf1f0ee,6)
   B(.481*border,.15,type===0?.663:.466,.097,.034,high-(type===0?.668:.473),band,6)
   if(type===0)B(-.483,.169,high-.973,.096,.026,.957,0xcbd357,6)
   const top=high-.637,base=.673,span=top-base
   const tx=type===0?.174:.151*air,ex=type===0?-.215:-.237*air
   lettering(tx,.164,(top+base)/2,title,span,min(span/title.length*1.094,.406),ink,true)
   // 每个字符沿基线分配独立字宽，避免竖排副标挤在一起。
   const advance=ch=>ch===' '?.45:'IJL.,'.includes(ch)?.407:'MW'.includes(ch)?.887:.66
   const unit=span/[...english].reduce((s,ch)=>s+advance(ch),0)
   let cursor=top
   for(let ch of english){
    const length=unit*advance(ch)
    if(ch!==' '){
     const n=letterSlot(ch),size=min(unit*1.045,.166)
     if(n>=0)B(ex,.162,cursor-length*.5-size*.5,size,.036,size,0x565657,16,n-.499)
    }
    cursor-=length
   }
   // 像素化的小圆徽保留两枚不同深浅的环。
   for(let [u,color] of [[tx,type===0?0xb0ab99:type===1?0x5689ab:0x294461],[ex,type===0?0xa6bf5b:0xb1a493]]){
    for(let j=-3;j<=3;j++){
     const w=.042*[7,7,5,3][abs(j)]
     B(u,.158,high-.334+.042*j,w,.032,.042,color,6)
     if(abs(j)<3)B(u,.174,high-.331+.042*j,w-.087,.019,.036,0xedeae1,6)
    }
    B(u,.187,high-.373,.081,.019,.104,color,6)
   }
  })
 }
 function yFireHydrant(x,z){
  B(x,z,.01,.44,.44,.08,0x7f827c,stone)
  B(x,z,.09,.24,.24,.56,0xb8302c,6)
  B(x,z,.40,.42,.16,.14,0xa52925,6)
  B(x,z,.40,.16,.40,.14,0xd2c8ba,6)
  B(x,z,.64,.28,.28,.09,0x992522,6)
  B(x,z,.73,.14,.14,.09,0xd4cbc0,6)
 }
 // 7. 有顶非机动车/电动车棚（frame_335s / frame_1300s / frame_1315s）
 function yBikeShed(x,z,len=8.6,a=0){
  at(x,z,a,()=>{
   const n=max(2,round(len/3.8)),sp=len/n
   for(let i=0;i<=n;i++){
    const u=(i-n*.5)*sp
    for(let s of duo){
     B(u,s*1.28,.01,.26,.26,.16,0x7f8380,stone)
     B(u,s*1.28,.16,.11,.11,2.38,0x495459,6)
    }
    B(u,0,2.52,.11,3.12,.12,0x495459,6)
   }
   B(0,0,2.62,len+.52,3.44,.14,0xdcd9d0,roof)
   B(0,0,2.75,len+.44,1.92,.14,0xe8e6de,roof)
   const bikes=max(3,floor(len/1.45))
   for(let i=0;i<bikes;i++){
    const u=(i-(bikes-1)*.5)*1.28
    parkedCycle(u,-.32,H+.08*sin(i),[0x346a7d,0x2f3b40,0x8c5646,0x557568,0x475a6e][i%5],i%2===0)
   }
  })
 }
 // 8. 智能快递柜 / 丰巢柜（sheet_2 00:22:00 / 第一食堂 alias 菜鸟驿站 快递）
 function yParcelLocker(x,z,w=3.4,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,w+.24,.88,.10,0x767c80,stone)
   B(0,0,.11,w,.68,1.94,0x2d5885,6)
   B(0,0,2.04,w+.32,.96,.12,0x244669,cornice)
   B(0,.355,1.08,.48,.04,.64,0x7fc4e8,bulb,.55)
   const cols=max(4,round(w/.54))
   for(let i=0;i<cols;i++){
    const u=(i+.5-cols*.5)*(w-.16)/cols
    if(abs(u)<.32)continue
    for(let r=0;r<4;r++)B(u,.35,.26+r*.42,.42,.03,.34,r%2?0xe6eaed:0xcbd4dc,6)
   }
  })
 }
 // 9. 红褐八角花盆（frame_1725s / frame_1770s）
 function yPlanterPot(x,z){
  B(x,z,.01,1.06,1.06,.12,0x754032,stone)
  B(x,z,.13,1.22,1.22,.56,0x8d4a3a,stone)
  B(x,z,.13,1.38,.78,.56,0x844435,stone)
  B(x,z,.13,.78,1.38,.56,0x844435,stone)
  B(x,z,.68,1.32,1.32,.11,0xa15a47,cornice)
  B(x,z,.75,.98,.98,.46,0x496d35,pine)
  B(x,z,1.12,.76,.76,.28,0x648a40,pine)
 }

 // 09:01 蓝色双斜杠禁停牌，下挂“全路段”。用阶梯形收边，背面为金属原色。
 function yRoadSign(x,z,kind='limit',a=0){
  at(x,z,a,()=>{
   const stop=kind==='nopark',red=stop?0xb7273a:0xc63837,center=stop?3.653:3.147
   B(0,0,.012,.302,.312,.229,0x8a877a,stone)
   B(0,0,.218,.084,.091,center+.088,0x919ba1,6)
   const disk=(r,t,front,col,n=7)=>{
    const step=r/(n+.5)
    for(let j=-n;j<=n;j++){
     const w=step*round(sqrt(r*r-j*j*step*step)/step)
     B(0,t,center+(j-.5)*step,2*w,front,step,col,6)
    }
   }
   disk(.511,.058,.063,0x6f7a83)
   disk(.494,.093,.038,red)
   disk(.405,.118,.026,stop?0x354d95:0xf4f2e6)
   for(let j of duo)B(0,-.016,center+j*.214,.668,.043,.069,0x858d90,6)
   if(!stop)lettering(0,.149,center,'20',.529,.422,0x2b3032)
   else {
    for(let k of duo)overheadBar(-.286,.147,center+.286*k,.286,.147,center-.286*k,.074,red)
    B(0,.067,2.549,1.037,.079,.564,0xecebe6,6)
    B(0,.113,2.577,.976,.021,.502,0x272d38,6)
    B(0,.127,2.603,.928,.02,.45,0xf4f3ee,6)
    lettering(0,.154,2.831,'全路段',.889,.308,0x292f35)
   }
  })
 }
 function yLitterBin(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,1.06,.48,.07,0x646866,stone)
   for(let s of duo){
    B(s*.26,0,.08,.44,.40,.78,s<0?0x3a6a4c:0x5b646a,6)
    B(s*.26,0,.86,.48,.44,.12,0x2e3738,6)
    B(s*.26,.21,.62,.28,.03,.16,0xdde3da,6)
   }
  })
 }
 // 13. 滨水石木长椅 & 矮柱草坪灯（图书馆弧形亲水步道与湖畔石拱桥头）
 function yPromenadeBench(x,z,a=0,base=0){
  at(x,z,a,()=>{
   for(let s of duo)B(s*.76,0,.004,.18,.44,.405+base,0x8d897f,stone)
   B(0,0,.40+base,1.92,.48,.09,0x9b6b43,6)
   B(0,-.20,.49+base,1.92,.08,.36,0x8c5e3a,6)
  })
 }
 function yPromenadeLantern(x,z,r=2.4){
  B(x,z,.01,.32,.32,.10,0x6c6e69,stone)
  B(x,z,.11,.18,.18,.68,0x3a4244,6)
  B(x,z,.79,.19,.19,.24,0xffebc2,bulb,.72)
  B(x,z,1.03,.28,.28,.09,0x2c3336,cornice)
  lamps.push([x,Y+.92,z,r])
 }

 // ---- 分区挂接（own 保持点击高亮与图层归属准确）----
 own('yGate',()=>{
  for(let z of [-14.4,2.4])yBollard(-276.4,z)
  at(0,0,0,()=>{
   for(let z of [-16.6,4.6])yBollard(-276.4,z)
   for(let z of [-19.2,7.2])yPlanterPot(-276.4,z)
  },.083)
 })
 own('avenue',()=>{
  at(0,0,0,()=>yCampusShowcase(-169.0,-27.344,6.8,0),.136)
  yLitterBin(-237.393,-13.552,0)
  at(0,0,0,()=>yLitterBin(-177.683,6.744,PI),.218)
  yFireHydrant(-231.0,-13.6)
  at(0,0,0,()=>yFireHydrant(-159.407,-21.263),.179)
 })
 own('ylib',()=>{
  for(let a of [.42,.90,1.38,1.88,2.38]){
   at(0,0,0,()=>yPromenadeBench(57+45.35*sin(a),-6-45.35*cos(a),PI-a),.125)
  }
  for(let a of [.22,.66,1.14,1.62,2.12,2.60]){
   at(0,0,0,()=>yPromenadeLantern(57+49.02*sin(a),-6-49.02*cos(a)),a>.4&&a<2.4?.074:0)
  }
 })
 own('yLake',()=>{
  yPromenadeBench(107.928,88.131,.296,.161)
  yPromenadeBench(134.8,52.2,-2.0)
  at(0,0,0,()=>yPromenadeLantern(110.279,92.46),.147)
  yPromenadeLantern(136.4,50.8)
 })
 own('traffic',()=>{
  at(0,0,0,()=>yVerticalSignpost(99.962,-191.038,.451,0),.126)
  at(0,0,0,()=>yRoadSign(94.02,-189.979,'nopark',.18),.142)
 })
 own('robot',()=>{
  at(0,0,0,()=>yVerticalSignpost(208.116,-213.16,-1.221,1),.159)
  at(0,0,0,()=>yFireHydrant(206.7,-227.5),.157)
 })
 own('train',()=>{
  for(let z of [-207.8,-205.2,-202.6,-200.0,-197.4])yStoneBall(206.665,z,z< -198?.159:.068)

  at(0,0,0,()=>yFireHydrant(206.7,-173.4),.116)
 })
 own('yC1',()=>{
  ySouthInformationBox(-181.846,175.997)
 })
 own('yDorm0',()=>{
  yGuardBooth(-92.996,110.842,2.861)
  yAFrameBarrier(-89.953,109.657,1.828,0)
  yStoneBall(-91.777,109.302,.053)
  yStoneBall(-86.858,109.419,.051)
  yDormTriplet(-96.854,111.577,PI-.161)
  at(0,0,0,()=>yPlanterPot(-94.973,109.841),.105)
 })
 own('yDorm3',()=>{
  at(0,0,0,()=>yFireHydrant(-75.022,109.377),.151)
  B(-73.871,109.322,.137,1.322,.758,1.018,0xbfc4c1,6)
  B(-73.871,109.322,1.154,1.386,.829,.104,0xa3abae,6)
  B(-73.871,108.921,.234,.039,.077,.809,0x8b9698,6)
  B(-73.674,108.909,.605,.122,.038,.169,0x505658,6)
  B(-73.484,108.918,.875,.183,.044,.162,0xaf9152,6)
 })
 own('yTwo',()=>{
  for(let x of [-139.106,-131.26,-123.728,-116.891])at(0,0,0,()=>yCampusShowcase(x,94.995,x> -117?5.685:6.49,0), .137)
 })
 own('yC2',()=>{
  yBikeShed(107.976,214.976,6.82,0)
  yParcelLocker(123.0,212.4,3.2,0)
  yRedNoticeTriplet(149.197,180.682,H+.713)
  yFireHydrant(147.781,167.232)
 })


 // 跑道南侧的自行车棚、围挡与盆栽。
 function yBluePSign(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,.28,.28,.12,0x7e827d,stone)
   B(0,0,.12,.08,.08,2.42,0x686d6e,6)
   B(0,.045,2.24,.64,.07,.64,0x2b5f9e,6)
   lettering(0,.095,2.56,'P',.42,.42,0xf6f3ea)
  })
 }
 function yRedwoodPlanter(x,z){
  B(x,z,.01,1.18,1.18,.78,0x733b39,6)
  for(let s of duo){
   B(x,z+s*.56,.68,1.28,.11,.14,0x854643,cornice)
   B(x+s*.56,z,.68,.11,1.08,.14,0x854643,cornice)
  }
  B(x,z,.76,.98,.98,.38,0x4d7037,pine)
  B(x+.08,z-.06,1.08,.68,.64,.26,0x688c41,pine)
 }
// 23:59–24:35。白围栏、车棚和灰桶在食堂西巷东侧。花箱隔开步行与行车，保留中间两处自行车缝。
 function yNarrowBikeShed(x,z){
  at(x,z,-H,()=>{
   for(let u of [-4.158,-2.075,.006,2.089,4.172]){
    B(u,-1.083,.007,.246,.238,.221,0x969287,stone)
    B(u,-1.083,.158,.079,.079,2.463,0x625a50,6)
    B(u,.056,2.444,.074,2.503,.099,0x81766a,6)
    if(abs(u)>4)B(u,1.111,.053,.069,.069,2.48,0x74685f,6)
    overheadBar(u,-1.083,1.706,u,.029,2.454,.076,0x6c6256)
   }
   for(let j=0;j<4;j++)B(0,-.953+.627*j,2.523-j*.023,8.467,.646,.091,j%2?0xd6d2c4:0xc9c6be,roof)
   for(let s of duo)B(0,s*1.207,2.374,8.557,.076,.176,0x71675a,6)
   for(let i=0;i<7;i++){
    parkedCycle(-3.543+i*1.162,.038*sin(i*2.51),H+.12*cos(i),[0x273641,0x672d3b,0x3a454e,0xb5b6aa,0x382f38,0x874957,0x63646b][i],i!==3)
   }
  },.062)
 }
 function yFencedUtilityAndBins(x,z){
  const ivory=0xdbdfdf
  at(x,z,-H,()=>{
   B(0,0,-.064,3.47,2.189,.184,0xa5a195,stone)
   B(0,-.014,.098,2.637,1.424,2.097,0x6f7472,6)
   B(0,-.011,2.149,2.778,1.574,.124,0x828887,roof)
   B(1.168,-.821,.176,.054,.068,3.371,0x8d4135,6)
   for(let s of duo){
    for(let j=0;j<18;j++){
     B(-1.63+j*.192,s*1.015,.128,.064,.068,1.667,ivory,6)
     B(-1.63+j*.192,s*1.015,1.773,.042,.046,.065,0xe1e5e4,6)
    }
    for(let y of [.275,1.381]){
     B(0,s*1.015,y,3.349,.079,.052,ivory,6)
     B(s*1.653,0,y,.094,2.033,.073,ivory,6)
    }
    for(let j=0;j<9;j++)B(s*1.651,-.83+.207*j,.129,.07,.071,1.689,ivory,6)
    for(let j=0;j<8;j++)B(s*.726,.724,.921+j*.102,.69,.06,.045,0x404646,6)
   }
  },.063)
  // 墙脚在车棚北侧，垃圾桶沿西面布置，不挡食堂设备口。
  B(-191.872,127.239,.006,3.169,.365,1.224,0x887d6d,stone)
  B(-191.878,127.227,1.171,3.271,.432,.097,0xada392,stone)
  for(let i=0;i<4;i++){
   at(-193.561+(i<2?.127:0),126.007+i*.809,-H+.039*cos(i),()=>{
    B(0,0,.138,.638,.656,.891,0x414647,6)
    B(0,-.029,1.012,.731,.754,.134,0x2c3133,6)
    B(0,-.389,.982,.711,.112,.069,0x343738,6)
    for(let s of duo)B(s*.244,-.143,.041,.14,.257,.269,0x23272a,6)
    B(0,.348,.729,.317,.024,.041,0x62645e,6)
   })
  }
 }
 function yWalkPlanter(x,z,i){
  at(x,z,0,()=>{
   B(0,0,.018,.748,.733,.573,0x70423b,6)
   B(0,0,.561,.68,.662,.069,0x40362b,6)
   for(let j=0;j<4;j++)at(0,0,j*H,()=>{
    const p=j%2?.365:.358
    for(let k=-3;k<=3;k++)B(k*.103,p,.061,.091,.051,.511,(k+i)%2?0x855348:0x7d4e41,6)
    for(let y of [.077,.462,.609])B(0,p,y,j%2?.813:.828,.074,.057,0x623a32,6)
   })
   for(let k of [-1,0,1]){
    const t=k*.151,u=.161*cos(.777+i*3.708+k*4.23),h=.942+(i+k+1)%3*.116
    overheadBar(0,0,.558,t,u,h,.044,0x79543b)
    B(t,u,h-.124,.367,.313,.306,k<0?0x61773a:0x7a893e,2)
    B(t*.71,u-.077,h+.099,.293,.33,.252,0x8e9948,2)
   }
  })
 }
 own('yField',()=>{
  yNarrowBikeShed(-191.885,132.411)
  yFencedUtilityAndBins(-191.802,138.821)
  for(let i=0;i<3;i++)yWalkPlanter(-197.249+i*2.776,165.818,i)
  yFireHydrant(-249.6,211.0)
  yBluePSign(-240.0,210.8,0)
  at(0,0,0,()=>yLitterBin(-199.207,174.294,H),.151)
 })
 own('yOne',()=>{
  yCornerBin(-59.02,-63.789,H)
  yCornerBin(-59.02,-97.391,H)
  at(0,0,0,()=>yFireHydrant(-58.875,-101.659),.109)
 })
 own('yTwo',()=>{
  at(0,0,0,()=>yLitterBin(-111.591,95.114,0),.147)
  at(0,0,0,()=>yFireHydrant(-108.431,98.487),.159)
  at(0,0,0,()=>yBluePSign(-179.597,55.352,-H),.241)
 })
 own('yMain',()=>{
  yPlanterPot(-222.418,-60.873)
  yPlanterPot(-231.687,-60.873)
  yPromenadeBench(-244.5,-60.2,0)
  yLitterBin(-235.5,-60.2,0)
  yFireHydrant(-248.037,-59.819)
  yBluePSign(-219.324,-35.154,PI)
 })
 own('ylib',()=>{

  at(0,0,0,()=>yFireHydrant(56.5,36.2),.119)
 })

 // 学院门口、校园路口和球场边。
 function yUniMonolith(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,.92,.44,.18,0x6d706c,stone)
   B(0,0,.19,.76,.22,2.24,0x5d666c,6)
   B(0,0,2.43,.78,.24,.50,0x9c2c32,6)
   B(0,0,2.93,.82,.26,.08,0x7d2328,cornice)
   for(let s of duo){
    B(0,s*.128,2.62,.54,.025,.12,0xf2eadc,6)
    for(let k=0;k<5;k++)B(-.06,s*.118,1.98-k*.24,.44,.022,.06,0xdcd9cf,6)
    B(0,s*.118,.58,.30,.025,.30,0xd8d5cc,6)
   }
  })
 }
 function yRedWhiteGuardrail(x,z,len=4.2,a=0){
  at(x,z,a,()=>{
   const n=max(2,round(len/2.1)),sp=len/n
   for(let i=0;i<=n;i++){
    const u=(i-n*.5)*sp
    B(u,0,.01,.16,.16,.06,0x45494b,6)
    B(u,0,.07,.08,.08,.76,0xefece4,6)
    B(u,0,.46,.086,.086,.10,0xc43532,6)
   }
   const segs=max(4,round(len/.52)),sw=len/segs
   for(let i=0;i<segs;i++){
    const u=(i+.5-segs*.5)*sw
    B(u,0,.81,sw,.09,.09,i%2?0xc43532:0xefece4,6)
   }
  })
 }
 function yCourtsideBench(x,z,a=0){
  at(x,z,a,()=>{
   for(let s of duo){
    B(s*.88,0,-.032,.09,.44,.44,0x2f3437,6)
   }
   B(0,0,.20,1.76,.08,.05,0x2f3437,6)
   for(let r=-1;r<=1;r++){
    B(0,r*.145,.41,2.14,.12,.065,r===0?0x6b4b36:0x5e412e,6)
   }
  })
 }
 function yDormTrashStation(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,2.56,.78,.08,0x8c8f88,stone)
   const cols=[0x2f6848,0x2f5e94,0x5a6063,0xb53c34]
   for(let i=0;i<4;i++){
    const u=(i-1.5)*.60
    B(u,0,.09,.50,.50,.84,cols[i],6)
    B(u,0,.93,.54,.54,.10,0x2a2f32,6)
    B(u,.26,.58,.30,.025,.18,0xeae8df,6)
   }
  })
 }
 function yLabBikeRow(x,z,count=4,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,count*1.12,.44,.05,0x585f62,6)
   for(let i=0;i<count;i++){
    const u=(i-(count-1)*.5)*1.08
    parkedCycle(u,.16,H+.05*sin(i),[0x346a7d,0x2f3b40,0x8c5646,0x557568][i%4],i%2===0)
   }
  })
 }

 own('yGate',()=>{
  yPromenadeLantern(-297.0,-10.2)
  yPromenadeLantern(-297.0,-1.8)
 })
 own('avenue',()=>{
  yRedWhiteGuardrail(-222.0,-12.269,4.4,0)
  yRedWhiteGuardrail(-222,.6,4.4,0)
  yPromenadeBench(-98.573,20.311,PI,.176)
  yPromenadeBench(-116.523,20.313,PI,.176)
 })
 own('yLake',()=>{
  at(0,0,0,()=>yPromenadeLantern(128.2,60.4),.275)
  at(0,0,0,()=>yPromenadeLantern(132.4,54.4),.242)
 })
 own('traffic',()=>{
  yPromenadeBench(90.245,-199.671,0,.107)
  at(0,0,0,()=>yLitterBin(99.198,-199.597,0),.116)
 })
 own('metal',()=>{
  yUniMonolith(169.8,-189.4,0)
  yLitterBin(165.0,-189.5,0)
  yFireHydrant(174.6,-189.3)
 })
 own('machine',()=>{
  at(0,0,0,()=>yVerticalSignpost(195.02,-145.221,.778,2),.129)
  yLitterBin(151.0,-148.2,-H)
  yLabBikeRow(151.4,-161.2,4,H)
 })
 own('robot',()=>{
  at(0,0,0,()=>yLitterBin(206.8,-216.476,-H),.146)
 })
 own('train',()=>{
  at(0,0,0,()=>yLitterBin(206.8,-164.0,-H),.116)
 })
 own('yField',()=>{
  for(let z of [150.311,154.443,159.014,163.423,168.044,172.478])yCourtsideBench(-202.241,z,H)
  for(let j of [1,3,5,7,8,9,10,11])at(0,0,0,()=>yCourtsideBench(-219.926,112.864+(j+.5)*4.579,H),.063)
  for(let j of [8,10])at(0,0,0,()=>yCourtsideBench(-224.782,112.737+(j+.5)*4.579,-H),.087)
 })
 own('yDorm1',()=>{
  yDormTrashStation(10.2,130.8,H)
  yPromenadeBench(10.2,121.5,-H,.136)
 })
 own('yDorm',()=>{
  yDormTrashStation(-81.671,194.75,H)
  yPromenadeBench(-81.666,203.633,H,.136)
 })

 // 夜间补光与宿舍设施。
 function yMonumentUplight(x,z){
  B(x,z,.01,.28,.28,.10,0x454a4d,stone)
  B(x,z,.11,.10,.10,.76,0x2e3336,6)
  B(x-.04,z,.84,.24,.26,.12,0x262b2d,6)
  B(x-.06,z,.94,.18,.20,.05,0xffe5ae,bulb,.62)
  lamps.push([x-.55,2.4,z,2.2])
 }
 function yEntryUplight(x,z){
  B(x,z,.01,.28,.28,.09,0x5f6360,stone)
  B(x,z,.10,.15,.15,.52,0x343a3c,6)
  B(x,z,.62,.17,.17,.16,0xffe8b8,bulb,.60)
  B(x,z,.78,.24,.24,.07,0x2a2f31,cornice)
  lamps.push([x,1.35,z,2.2])
 }
 function yTripleBin(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,2.08,.64,.06,0x757874,stone)
   const cols=[0x3b3d3a,0x4a423b,0x363b38]
   for(let i=-1;i<=1;i++){
    const u=i*.66
    B(u,0,.07,.56,.50,.82,cols[i+1],6)
    B(u,0,.89,.60,.54,.12,0x252829,6)
    B(u,.26,.62,.34,.025,.16,0xdad7cc,6)
   }
  })
 }
 function yCompactBikeRack(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,.01,3.20,.38,.05,0x596063,6)
   for(let i=0;i<3;i++){
    const u=(i-1)*1.04
    for(let s of duo)B(u+s*.24,0,.06,.05,.05,.52,0x8f9698,6)
    B(u,0,.56,.52,.05,.05,0x8f9698,6)
    parkedCycle(u,.16,H+.06*sin(i),[0x346a7d,0x7d4c42,0x47685c][i],i===1)
   }
  })
 }
 function yDormNotice(x,z,a=0){
  at(x,z,a,()=>{
   for(let s of duo){
    B(s*1.12,0,.01,.24,.26,.14,0x787c7a,stone)
    B(s*1.12,0,.15,.11,.13,2.02,0x394348,6)
   }
   B(0,0,2.14,2.68,.78,.11,0xdcd8cd,roof)
   B(0,0,2.24,2.54,.44,.07,0x495358,cornice)
   B(0,0,.82,2.12,.14,1.16,0x414b50,6)
   B(0,.075,.88,1.98,.04,1.02,0x3b6366,6)
   for(let s of duo){
    B(s*.48,.102,.96,.82,.03,.84,0xf3ede1,6)
    B(s*.48,.118,1.62,.62,.02,.09,s<0?0x9e3834:0x3b6366,6)
   }
  })
 }
 function yDryingRack(x,z,a=0){
  at(x,z,a,()=>{
   for(let s of duo){
    B(s*1.36,0,.01,.24,.56,.10,0x828684,stone)
    B(s*1.36,0,.11,.08,.08,1.68,0xbec4c6,6)
    B(s*1.36,0,1.74,.08,.56,.06,0xbec4c6,6)
   }
   for(let r of duo)B(0,r*.24,1.76,2.80,.05,.05,0xd2d7d9,6)
   B(-.55,.24,1.16,.58,.08,.62,0x9eb8c8,6)
   B(.38,-.24,1.22,.52,.08,.56,0xe8d9c5,6)
  })
 }

 own('yGate',()=>{
  yMonumentUplight(-284.28,12.60)
  yMonumentUplight(-284.28,15.46)
  yMonumentUplight(-284.28,18.32)
 })
 own('yMain',()=>{
  yEntryUplight(-230.85,-63.05)
  yEntryUplight(-223.30,-63.05)
 })
 own('yField',()=>{
  yTripleBin(-268.011,161.005,-H)
 })
 own('yDorm0',()=>{
  at(0,0,0,()=>yCompactBikeRack(-118.363,121.859,0),.074)
  at(0,0,0,()=>yDormNotice(-104.932,121.008,0),.084)
  at(0,0,0,()=>yPromenadeLantern(-139.0,121.0),.068)
 })
 own('yDorm2',()=>{
  at(0,0,0,()=>yFireHydrant(-130.939,179.343),.119)
  at(0,0,0,()=>yCompactBikeRack(-119.824,159.761,0),.073)
  at(0,0,0,()=>yPromenadeBench(-104.399,159.921,0),.081)
  at(0,0,0,()=>yPromenadeLantern(-139.2,159.0),.069)
 })
 own('yDorm3',()=>{
  at(0,0,0,()=>yDormNotice(-60.51,121.306,0),.081)
  at(0,0,0,()=>yPromenadeBench(-70.356,121.027,0),.08)
  at(0,0,0,()=>yPromenadeLantern(-42.0,120.5),.084)
 })
 own('yDorm4',()=>{
  yCompactBikeRack(-199.892,194.56,H)
  yPromenadeBench(-199.676,204.394,H)
  yPromenadeLantern(-199.729,191.614)
 })
 own('yDorm6',()=>{
  yDormNotice(-17.841,192.897,H)
  yCompactBikeRack(-17.503,206.667,H)
  yPromenadeLantern(-14.2,196.2)
  yPromenadeLantern(-14.2,203.8)
 })
 own('yFaculty',()=>{
  yPromenadeBench(36.2,146.4,.746)
  yDryingRack(39.8,138.8,.746)
  yPlanterPot(46.2,147.2)
  yPlanterPot(39.2,153.6)
 })

 // 寝室两侧没有足够停单车的进深，车架改靠短边院口与出入口布置。
 function yCafeParasolSet(x,z,a=0,col=0xc45e47){
  at(x,z,a,()=>{
   B(0,0,.01,.44,.44,.08,0x4a4f52,stone)
   B(0,0,.09,.07,.07,2.38,0x343a3d,6)
   B(0,0,.72,.98,.98,.06,0x8f623d,6)
   B(0,0,2.36,2.14,2.14,.11,0xf2ead6,roof)
   B(0,0,2.46,1.36,1.36,.10,col,roof)
   B(0,0,2.55,.26,.26,.08,0x343a3d,6)
   for(let s of duo){
    B(s*.76,0,.40,.34,1.06,.06,0x9b6b43,6)
    for(let q of duo)B(s*.76,q*.40,.01,.28,.07,.39,0x343a3d,6)
   }
  })
 }

 own('yDorm7',()=>{
  yCompactBikeRack(-204.114,221.76,0)
  yPromenadeBench(-208.62,223.804,0)
  yPromenadeLantern(-207.266,221.846,2.2)
 })
 own('yDorm8',()=>{
  yCompactBikeRack(-201.493,233.355,PI)
  yPromenadeBench(-194.251,237.428,-H)
  yPromenadeLantern(-191.5,220.2,2.2)
 })
 own('yDorm9',()=>{
  yCompactBikeRack(-71.982,234.3,PI)
  yPromenadeBench(-70.655,220.815,0,.207)
  yPromenadeLantern(-74.5,220.2,2.2)
 })
 own('yDorm10',()=>{
  yCompactBikeRack(-57.452,234.618,PI)
  yPromenadeBench(-57.586,223.505,0,.395)
  yPromenadeLantern(-3.2,220.5,2.2)
 })
 own('yC2',()=>{
  // 沿用原来的两组遮阳座，放在北露台的空位上。避开字牌背架、空调和女儿墙。
  at(125.145,191.329,.713,()=>{
   yCafeParasolSet(10.673,-12.451,.174,0xc45e47)
   yCafeParasolSet(13.446,-13.792,.133,0x4c7364)
  },10.115)
 })
 seed=saved
}

// 11:51 冶金楼、12:51 机电楼的东门。两侧门扇面向砖坪，中央保持原有可穿越的净宽。
function yLabPorch(south){
 const stoneTrim=0xe6e5da,dark=0x323a40,rail=0x51565b,tile=0x858680
 const depth=south?11.7:7.1,clear=south?4.6:3.5,mid=(depth+clear)*.5,d=depth-clear
 for(let side of duo){
  const l=side*mid
  B(l,.179,.283,d-.056,.125,3.283,0x4e656a,pane,side===1?.232:.374)
  const n=south?6:3,dx=(d-.106)/n
  for(let j=0;j<=n;j++)B(l+(j-n*.5)*dx,.253,.333,.061,.081,3.258,dark,6)
  for(let j of [.335,2.912,3.512])B(l,.263,j,d-.086,.095,.071,dark,6)
  const h=l+dx*(south?0:.5)
  for(let q of duo){
   B(h+.123*q,.354,1.246,.052,.068,.553,0xbdb9aa,6)
   for(let y of [1.27,1.734])B(h+.121*q,.317,y,.044,.084,.042,dark,6)
  }
  const p=side*(clear-.379)
  B(p,.244,.055,.587,.663,11.424,stoneTrim,stone)
  B(p,.245,.028,.717,.792,.512,0xcccbc4,stone)
  // 三层的窄立柱、楼面横梁、格栅屋面。牌匾借门洞的白梁固定。
  if(!south){
   B(side*3.526,.413,7.466,.607,.627,4.143,0xf1eee4,stone)
   B(side*(depth-.294),.184,.038,.628,.419,11.604,stoneTrim,stone)
  }
  for(let n=0;n<3;n++){
   const len=d+.48,head=.709+.343*n
   B(side*(mid-.177),head,.024,len,.347,.415-.101*n,n===1?0xaaa9a5:0xc4c2ba,stone)
   B(side*(mid-.177),head+.159,.439-.101*n,len,.053,.023,0xe1ded6,6)
  }
 }
 for(let y of [3.62,7.412,11.233]){
  B(0,.187,y,2*depth,.394,.412,stoneTrim,stone)
  B(0,.398,y,2*depth,.038,.07,0xbfbdb6,6)
 }
 if(!south){
  for(let y of [3.986,7.82]){
   for(let n=-5;n<=5;n++){
    B(n*1.292,.102,y,.063,.062,1.185,dark,6)
    if(n!==5)B(n*1.292+.646,.091,y+.11,.032,.054,.776,dark,6)
   }
   for(let h of [.179,.483,.779,1.105])B(0,.113,y+h,13.358,.062,h>1?.085:.042,rail,6)
  }
  // 金字分隔，左侧玻璃入口前柱有底部枣红色的学院竖牌。
  B(0,.317,7.024,7.263,.354,.894,0xe6e3d6,stone)
  lettering(0,.508,7.536,'冶金楼',6.422,.821,0xb68b47,false,false,true)
  B(-3.121,.601,.978,.623,.074,3.197,0xf2efea,6)
  B(-3.121,.643,.96,.623,.059,.179,0x962442,6)
  lettering(-3.121,.651,2.547,'苏州大学沙钢钢铁学院',2.744,.295,0x2a3551,true)
  B(-4.971,.472,.446,1.92,.423,.038,0x9b2d2a,6)
  for(let i=0;i<5;i++)B((i-2)*1.47,.666,11.341,.146,1.82,.218,stoneTrim,6)
  B(0,1.494,11.317,7.521,.175,.244,stoneTrim,cornice)
 }else{
  for(let n=-2;n<=2;n++)B(n*1.814,.139,3.081,.066,.263,.534,dark,6)
  for(let side of duo)B(side*2.983,.401,3.528,.336,.264,.119,0xf4e4b6,bulb,.286)
 }
}
// 08:59、11:51 双灯杆。窄底座、分节明杆和两盏方灯的托架共用一处光源。
function yTwinLamp(x,z,a=0,y=.116){
 at(x,z,a,()=>{
  const black=0x34383f,cap=0x474b4b
  B(0,0,-.104,.418,.386,.209,0x8c8c85,stone)
  B(0,0,.097,.316,.328,.166,black,6)
  B(0,0,.252,.224,.228,1.45,black,6)
  B(0,0,1.696,.306,.296,.081,cap,6)
  B(0,0,1.768,.237,.227,.087,black,6)
  B(0,0,1.844,.131,.128,5.063,black,6)
  B(0,0,6.717,2.041,.124,.134,black,6)
  B(0,0,6.882,.184,.174,.245,black,6)
  for(let s of duo){
   B(.976*s,0,6.271,.083,.089,.459,black,6)
   B(.976*s,0,6.212,.421,.419,.093,cap,6)
   B(.976*s,0,6.089,.615,.572,.136,black,6)
   B(.976*s,0,5.428,.476,.448,.674,0xe8dcaf,bulb,.418)
   B(.976*s,0,5.315,.554,.509,.121,black,6)
   B(.976*s,0,5.234,.219,.213,.086,cap,6)
   B(.976*s,0,5.744,.506,.468,.046,black,6)
   for(let p of duo)for(let q of duo)B(.976*s+.232*p,.217*q,5.399,.046,.051,.697,black,6)
  }
  lamps.push([X,Y+5.82,Z,4.38])
 },y)
}
function yStoneBall(x,z,y=.128){
 at(x,z,0,()=>{
  disc(0,0,-.091,.335,.168,0xa6a49e,stone,6)
  disc(0,0,.071,.293,.105,0x928f86,stone,6)
  for(let j=0;j<7;j++){
   const w=[.352,.556,.661,.699,.657,.545,.346][j]
   disc(0,0,.149+j*.092,w*.5,.092,0xcac8bf,stone,5)
  }
 },y)
}
function yLabCycleGroup(x,z,n,a=0,y=.117){
 at(x,z,a,()=>{
  const paint=[0x393b40,0x884b48,0xc7bda6,0x628b97,0x4a5158,0xe6e4de,0x3f6c93]
  for(let i=0;i<n;i++){
   const p=(i-(n-1)*.5)*1.087
   parkedCycle(p,.097*cos(i*7.89),H+.118*sin(i+z),paint[(i+round(abs(z)))%7],i%4!==1)
  }
 },y)
}
function yStudyTree(x,z,h,t,lime=1.634){
 tree(x,z,h,t,{crown:min(.812,9.14/h),trunk:.835,lime})
}

// 09:01–13:11。车道两侧的树穴与砖地共用放样，过门前的平台时中断树列。
function yNorthWalks(){
 return [
  [194.343,197.961,-235.47,-216.924,195.695,[-231.648,-222.561]],
  [194.343,197.961,-204.216,-190.935,195.695,[-199.356]],
  [194.343,197.961,-181.41,-157.63,195.695,[-178.115,-168.887,-161.082]],
  [194.343,197.961,-144.57,-122.446,195.695,[-138.633,-129.452]],
  [206.039,209.532,-235.47,-220.938,208.198,[-232.319,-222.618]],
  [206.039,209.532,-217.262,-197.419,208.198,[-209.71]]
 ]
}
function yNorthStreet(){
 const saved=seed
 // 两列行道树之间保留下课步行带；楼口多一道石材嵌边。
 for(let [x0,x1,z0,z1,cx,pits] of yNorthWalks()){
  const x=(x0+x1)*.5,z=(z0+z1)*.5
  reserve(x,z,x1-x0,z1-z0)
  rect(x,z,x1-x0,z1-z0,'#aa7968')
  if(cx>202)continue
  for(let v of pits){
   rect(cx,v,2,2,'#877758')
   yStudyTree(cx,v,9.687+1.04*sin(v),.338+.165*cos(v))
  }
 }
 own('traffic',()=>{
  for(let x of [70.774,82.289,98.749,111.782,120.416])yTwinLamp(x,x<74?-189.612:-189.811,0,.137)
  // 门侧四只锈红色路桩，下层窗前的浅灰色通风口与外墙齐平。
  for(let i=0;i<4;i++){
   const x=112.82+1.157*i
   B(x,-199.185,.034,.172,.174,.942,0x905636,6)
   B(x,-199.185,.966,.224,.219,.098,0x784930,6)
   B(x,-199.185,.742,.174,.182,.106,0xb98961,6)
  }
  for(let x of [94.734,98.224]){
   B(x,-202.398,.017,2.663,.923,1.603,0xd3cfc2,stone)
   B(x,-202.398,1.609,2.746,1.001,.151,0xbab7ac,stone)
   B(x,-201.921,.693,2.231,.052,.641,0x5b5c58,screenWall)
  }
  at(93.606,-200.528,.31,()=>parkedCycle(0,0,0,0x415665),.084)
  at(77.185,-200.615,.229,()=>parkedCycle(0,0,0,0x684545,true),.084)
 })
 own('metal',()=>{
  reserve(192.497,-210.57,10.996,13.27)
  rect(192.5,-210.57,10.876,12.739,'#aca496')
  for(let z of [-214.744,-212.624,-208.552,-206.407])yStoneBall(197.201,z)
  yLabCycleGroup(189.901,-213.854,3,H)
  for(let sign of duo){
   const z=-210.57+sign*6.946
   hedge(193.273,z,196.973,z,.882,.714,sign<0?0x65373a:0x486332)
  }
 })
 own('machine',()=>{
  reserve(193.915,-151.1,8.232,13.273)
  rect(193.97,-151.1,8.05,13.143,'#b2a997')
  yLabCycleGroup(192.687,-154.605,4,H)
  yLabCycleGroup(192.611,-147.522,4,-H)
  yLabCycleGroup(195.657,-156.112,2,H)
  for(let z of [-154.871,-149.213,-146.663])yStoneBall(197.202,z)
  hedge(192.105,-144.214,194.066,-144.214,.91,.687,0x5b703c)
 })
 own('robot',()=>{
  // 北侧台阶和停车坪中间是贯通的人行道。树下余地不铺满，碎石里露出一圈树根。
  rect(209.955,-219.1,7.176,3.682,'#bdb6a7')
  for(let z of [-226.683,-214.217,-201.242])yTwinLamp(206.648,z,H)
 })
 own('train',()=>{
  for(let z of [-185.816,-162.717,-145.011,-128.307])yTwinLamp(206.669,z,H,z< -143?.067:.119)
  // 工程训练中心西侧靠板窗的白墙，暗红色字纵排在外机上方。
  at(213.794,-184.053,-H,()=>{
   lettering(0,.017,6.194,'工程训练中心',5.636,.705,0x792f36,true)
  })
 })
 for(let z of [-227.028,-215.941,-194.546,-174.571,-154.027,-141.919])yTwinLamp(197.392,z,H)
 seed=saved
}

// 一教东岸 01:57–03:21。方树池沿水面断续排列，树池之间可以从步道走到卵石拼花边。
function yPondSquare(x,z,h,conifer=false){
 if(conifer)yPondPine(x,z,h)
 else yStudyTree(x,z,h,.361,2.029)
 const edge=0x565660
 B(x,z,.01,3.024,3.014,.476,0x44444c,stone)
 B(x,z,.473,3.186,3.179,.144,0xc4c1b7,stone)
 B(x,z,.604,2.628,2.618,.068,0x68583c,stone)
 for(let s of duo){
  for(let n=-5;n<=5;n++){
   const c=n%3?edge:0x606061
   B(x+1.511*s,z+n*.272,.054,.044,.258,.418,c,6)
   B(x+n*.272,z+s*1.506,.054,.259,.043,.418,c,6)
  }
  B(x+s*1.441,z,.606,.31,3.164,.039,0xd0cdc1,6)
  B(x,z+s*1.439,.609,2.569,.304,.036,0xcdcabf,6)
 }
 // 成簇的麦冬叶、嵌在叶丛里的小照灯。
 for(let j=0;j<13;j++){
  const a=j*TAU/13,x0=x+.851*sin(a),z0=z+.851*cos(a),ht=.236+.104*sin(2.666*j+.17*z)
  B(x0,z0,.654,.576,.478,ht,j%2?0x707b3c:0x657d38,2,0,a)
  for(let m of [-1,0,1]){
   const d=a+m*.586
   overheadBar(x0,z0,.689,x0+.353*sin(d),z0+.353*cos(d),.773+.991*ht,.094,m?0x758744:0x8c974d)
  }
 }
 B(x-.851,z+.872,.74,.378,.373,.261,0x53574e,6)
 B(x-.851,z+.872,.994,.325,.332,.056,0xa2a199,6)
 B(x-.851,z+.872,1.044,.247,.226,.026,0xf1e0af,bulb,.296)
}
function yWalkLight(x,z,y=.13){
 B(x,z,y-.099,.246,.231,.258,0x474a4c,6)
 B(x,z,y+.123,.183,.164,.518,0x2e3336,6)
 B(x,z,y+.626,.19,.181,.377,0xe2dfcc,bulb,.402)
 B(x,z,y+.784,.204,.194,.042,0x444746,6)
 B(x,z,y+1.001,.238,.212,.069,0x363a3f,6)
 lamps.push([x,y+.798,z,2.25])
}
function yOpenCourt(){
 const saved=seed
 for(let [idx,z] of [-59.125,-92.875].entries()){
  // 03:43–04:05 回廊沿两侧浅草地转折，细乔木根部有三角斜撑。
  for(let s of duo){
   yWalkLight(-78.921,z+s*2.336)
   yWalkLight(-62.132,z+s*4.548)
   const x=s<0?-72.833:-63.59,t=z+s*3.817
   yStudyTree(x,t,6.516+.396*s,.655)
   for(let i=0;i<3;i++){
    const a=TAU*i/3+idx*.614
    overheadBar(x+.213*sin(a),t+.213*cos(a),1.966,x+.989*sin(a),t+.989*cos(a),.192,.089,0x877557)
    B(x+.951*sin(a),t+.951*cos(a),.092,.161,.174,.343,0x6d6250,6,0,a)
   }
   B(x,t,1.813,.398,.402,.164,0x645943,6)
   const beside=z+7.065*s
   tree(-79.097,beside,7.137,idx===0&&s<0?.793:.282,{crown:.511,trunk:.574})
   for(let n=0;n<4;n++){
    const tx=-79.201+.108*n,tz=beside+.353*sin(n+.23)
    B(tx,tz,.114,.876,.922,.652,n%2?0x456335:0x647c3c,2,0,.23*n)
    B(tx+.124,tz,.742,.725,.619,.216+.124*cos(n),n%2?0x678143:0x537435,2,0,.42*n)
   }
  }
  // 原有廊柱保留外侧白砖，朝向柱廊的内壁为深灰砖。
  for(let s of duo){
   for(let t of duo){
    const x=-82.341+2.603*s,k=z+2.828*t
    B(x,k,.013,.568,.518,8.578,0xf6f2e7,stone)
    B(x-.276*s,k,.016,.113,.536,4.048,0x4a494c,fired)
    B(x,k-.255*t,.018,.576,.082,4.013,0x555458,fired)
    const mid=z+t*6.967
    B(x,mid,.02,.643,7.735,.391,0x565359,fired)
    B(x,mid,.389,.691,7.734,.079,0x8c7370,6)
    hedge(x+.944*s,k+1.007*t,x+.944*s,k+4.388*t,1.092,1.002,0x608233)
   }
  }
 }
 // 池口三道横杆和防滑边，在直达水边的石阶处留通口。
 for(let [za,zb] of [[-46.183,-40.881],[-112.11,-108.157]]){
  for(let i=0;i<=4;i++){
   const z=lerp(za,zb,i/4)
   B(-45.195,z,.131,.108,.102,1.342,0x9d9e99,6)
   B(-45.195,z,.139,.194,.178,.135,0x757875,6)
   if(i!==4)for(let t of [.484,.787,1.095,1.434])B(-45.195,z+(zb-za)/8,t,.076,(zb-za)/4,.067,t>1.3?0xd4d3c6:0xb0b5af,6)
  }
 }
 seed=saved
}

// 一教西北出入口 05:29–05:39。两面停车、背靠背的充电横杆，中间一列钢柱托浅色双挑蓬。
function yCycleShelter(x,z,a=0){
 at(x,z,a,()=>{
  const steel=0x8c8982,cream=0xe1dac8,silver=0xb7b4aa
  const post=[-5.961,0,5.961]
  for(let u of post){
   B(u,0,.018,.661,.721,.198,0xb2aca1,stone)
   B(u,0,.198,.167,.224,3.226,steel,6)
   B(u,0,.238,.248,.331,.182,0x60615d,6)
   B(u,0,1.456,.216,.348,.671,0x9e9d95,6)
   for(let s of duo){
    overheadBar(u,.036*s,2.536,u,.842*s,3.416,.119,steel)
    overheadBar(u,.639*s,3.271,u,2.553*s,3.891,.129,steel)
    B(u,s*.195,1.004,.189,.172,.496,0x9e2623,6)
    B(u,s*.195,1.481,.076,.124,.122,0x494950,6)
    B(u,s*.273,1.163,.147,.027,.124,0xe8d6a8,6)
   }
  }
  for(let s of duo){
   const points=[[0,3.313],[.733,3.484],[1.749,3.805],[3.073,4.031]]
   for(let j=0;j+1<points.length;j++){
    const [p,y0]=points[j],[q,y1]=points[j+1],slope=(y1-y0)/(q-p),d=s*slope
    const v=(u,t,h)=>{const [a,b]=dot(u,s*t);return [a,Y+h,b]}
    for(let level of [0,-.069]){
     const n=level?-1:1,m=n/hypot(1,d)
     const corners=[v(-6.164,p,y0+level),v(-6.164,q,y1+level),v(6.164,q,y1+level),v(6.164,p,y0+level)]
     if(n!==s)corners.reverse()
     landQuad(...corners,[-bb*d*m,m,-aa*d*m],cream,6)
    }
    for(let u of [-6.146,-2.994,0,2.994,6.146])overheadBar(u,s*p,y0-.036,u,s*q,y1-.036,.108,steel)
   }
   B(0,s*3.083,3.899,12.512,.144,.154,steel,6)
   B(0,s*.137,.523,11.932,.072,.064,silver,6)
   B(0,s*.153,1.192,11.932,.079,.152,0xd8d6ce,6)
   B(0,s*.151,2.278,11.932,.048,.048,silver,6)
   for(let j=-5;j<=5;j++){
    if(!j)continue
    const u=1.071*j
    B(u,s*.22,1.198,.239,.093,.176,0xa75239,6)
    for(let v of duo)B(u+v*.046,s*.275,1.267,.032,.025,.055,0x403d3c,6)
    if((s>0&&j===2)||(s<0&&j===-5)||j===-2)continue
    parkedCycle(u,1.438*s+.113*cos(j*3+s),H*s+.083*sin(6.81*j+s),[0x793638,0x52595d,0x80a9a4,0x373e40,0xe3dbc8][abs(j*3+s)%5],(j+2*s)%3!==0)
   }
  }
  B(0,0,3.209,12.391,.122,.116,steel,6)
  soft(0,0,11.829,4.83,0,.64)
 },.113)
}
function yCornerBin(x,z,a){
 at(x,z,a,()=>{
  for(let s of duo){
   const t=s*.317
   B(t,0,.047,.612,.559,1.196,0xc8cbc5,6)
   B(t,0,1.231,.603,.557,.072,0x848987,6)
   B(t,.288,.891,.465,.048,.244,0x464949,6)
   B(t,.301,1.161,.505,.129,.048,0x919594,6)
   B(t,.292,.453,.194,.043,.19,s<0?0x487b60:0x535c63,6)
   B(t,.293,.358,.327,.037,.054,s<0?0x487b60:0x535c63,6)
  }
  B(0,0,.018,1.302,.646,.112,0x535955,stone)
 },.093)
}
function yNorthPortal(){
 const saved=seed
 reserve(-191.612,-107.512,29.352,15.112)
 rect(-191.655,-106.619,29.423,15.469,'#a59e91')
 yCycleShelter(-185.308,-102.978)
 for(let z of [-112.442,-111.649,-106.494,-103.808,-101.114])yStoneBall(-205.846,z,.094)
 yCornerBin(-205.184,-114.474,H)
 for(let x of [-184.577,-190.862])tree(x,-117.119,8.735,.291)
 hedge(-183.53,-114.961,-190.783,-114.961,1.093,.786,0x435a37)
 hedge(-178.678,-114.989,-181.342,-114.989,1.112,.754,0x4e6c42)
 seed=saved
}

// 05:53–08:49。浅路缘石、条砖、树穴和路灯的横向先后关系随道路转向。
function yWestWalks(){
 const space=(a,b,n)=>Array.from({length:n},(_,j)=>lerp(a,b,j/(n-1)))
 return [
  [-206.483,-202.916,-183.981,-115.756,-204.973,space(-181.128,-118.02,8),false],
  [-206.483,-202.916,-98.095,-29.14,-204.973,space(-95.219,-31.662,8),false],
  [-195.047,-191.509,-202.812,-60.017,-192.823,space(-199.24,-63.935,14),true,true],
  [-184.493,-180.918,-189.643,-60.017,-183.142,space(-185.916,-64.722,13),false,true]
 ]
}
function yWestStreetTrees(){
 // 维持原树阵随机参数的取样顺序。原来正长在车辆出口中央的一棵退至北侧绿化带。
 const [a,b]=yWestWalks(),leaves=[.1,.34,.68,.73,.82]
 for(let j=0;j<=30;j++){
  const x=-201+vary(-.7,.7),z=lerp(-183,96,j/30)+vary(-.67,.67),h=13*vary(.79,1.13),t=pick(leaves)+ran()*.03
  if(j<=7)yStudyTree(a[4],a[5][j],h,t<.124?.228:t)
  else if(j===8)yStudyTree(-198.489,-116.785,h,.322)
  else if(j<=16)yStudyTree(b[4],b[5][j-9],h,t<.124?.228:t)
  else if(j===17)tree(-204.935,-24.647,h,t)
  else if(j>22)tree(x,z,h,t)
 }
}
function yBrickAvenue(){
 const saved=seed
 for(let [u,v,a,b,treeAxis,marks,right,turned]of yWestWalks()){
  const x=turned?(a+b)/2:(u+v)/2,z=turned?(u+v)/2:(a+b)/2
  const w=turned?b-a:v-u,d=turned?v-u:b-a
  reserve(x,z,w+(turned?0:1.568),d)
  rect(x,z,w,d,'#ad806b')
  if(turned){
   for(let [j,px] of marks.entries())yStudyTree(px,treeAxis,9.56+.817*cos(3.27*j+treeAxis),.355+.216*sin(1.13*j+treeAxis))
  }
  for(let [j,t]of marks.entries()){
   if(j%2||j===marks.length-1)continue
   const s=(t+marks[j+1])*.5,o=right?v-.486:u+.486
   // 两处较大的树冠把灯位挤向下一个树穴，错开枝梢。
   const offset=turned?0:a< -110?[.358,0,.817,.088][j/2]:[0,8.316,-.754,0][j/2]
   const x=turned?s:o,z=turned?o:s+offset
   yTwinLamp(x,z,turned?0:H,.151)
  }
 }
 seed=saved
}

// 27:47–28:07 二教北门前临时折叠棚，四顶布篷连成一排。
// 由顶针、斜面和四边的剪叉杆拼接。先定四条腿的高度，布面和下沿同时给步行镜头留净空。
function yBluePavilion(x,z,h,covered=false){
 const blue=covered?0x223e78:0x345799,silver=0xd7d7d0,extra=covered?0:.184
 const r=1.974
 at(x,z,0,()=>{
  for(let a of [0,H,PI,-H])at(0,0,a,()=>{
   const rise=[0,.227,.579,.882,1],ys=[4.338,3.941,3.706,3.575,3.542]
   for(let j=1;j<rise.length;j++){
    const u=r*rise[j-1],v=r*rise[j],lo=ys[j],hi=ys[j-1]
    const side=(x,z,y)=>{const [a,b]=dot(x,z);return [a,Y+y,b]}
    const q=(hi-lo)/(v-u),m=1/hypot(q,1)
    for(let k of duo){
     const level=k<0?-.045:0
     const corners=[side(-u,u,hi+level),side(-v,v,lo+level),side(v,v,lo+level),side(u,u,hi+level)]
     if(k<0)corners.reverse()
     const c=k<0?0x243d74:j===3?blue:j===4?0x315396:0x4469a8
     landQuad(...corners,[k*bb*q*m,k*m,k*aa*q*m],c,6)
    }
   }
   B(0,r-.036,3.257,2*r-.024,.07,.293,blue,6)
   B(0,r-.039,3.237,2*r-.017,.08,.043,0x2c467b,6)
   for(let j=0;j<3;j++){
    const pitch=(2*r-.188)/3,u=-r+.094+j*pitch
    for(let s of duo)overheadBar(u,r-.154+.032*s,3.204-.172*s,u+pitch,r-.154+.032*s,3.204+.172*s,.046,silver)
    B(u+pitch*.5,r-.154,3.171,.085,.106,.085,0x8d9095,6)
   }
   const p=r-.092
   B(-p,p,-.031-extra,.22,.205,.061,0xb3b5b8,6)
   B(-p,p,.025-extra,.064,.062,1.29+extra,0xcdd0d2,6)
   B(-p,p,1.303,.067,.081,2.189,silver,6)
   for(let y of [1.289,3.018])B(-p,p,y,.121,.114,.088,0x253f62,6)
   overheadBar(-p,p,3.412,-.051,.051,3.617,.047,silver)
   if(covered){
    B(0,p-.137,.071,3.487,.067,3.243,0x17315b,6)
    for(let k=-3;k<=3;k++){
     const x=k*.475
     B(x,p-.063,.073,.449,.093,3.22,k%2?0x1d3870:0x243f79,6)
     B(x+.142,p-.031,.081,.081,.072,3.017,k%2?0x2a457d:0x1f3363,6)
    }
   }
  })
  B(0,0,3.475,.091,.091,.892,blue,6)
 },h+extra)
}
function yTwoEast(){
 const resume=seed
 rect(-74.492,26.271,10.418,15.496,'#bdb8ae')
 reserve(-74.49,25.389,9.64,17.824)
 for(let i=0;i<4;i++){
  const z=18.017+3.984*i
  yBluePavilion(-74.197,z,z<24?.174:.104)
 }
 yBluePavilion(-66.467,26.784,.102,true)
 // 东北翼转角的勒脚伸到门廊坡道，不在小楼梯的背后悬空。
 B(-82.141,44.645,.017,6.409,7.581,.59,0x585b61,stone)
 B(-82.143,44.645,.567,6.415,7.61,.049,0x8c8c8c,stone)
 B(-78.846,48.121,.237,.121,.118,14.881,0xccccc5,6)
 B(-78.826,48.164,.148,.173,.23,.167,0xa6a699,6)
 for(let h of [.66,4.147,7.614,11.05,14.67])B(-78.943,48.121,h,.358,.167,.061,0x989991,6)
 for(let s of duo){
  const x=s<0?-81.543:-67.584
  for(let i=-3;i<=3;i++){
   const u=x+i*.527
   B(u,31.728,.069,.667,1.301,.781+.056*cos(i),i%2?0x516533:0x536c3b,pine)
   B(u-.041,31.688,.794,.532,1.107,.195+.083*sin(i*4),i%2?0x647b40:0x587339,pine)
  }
 }
 // 28:21–28:37 后门砖坪尽头有一道灰色格栅排水口，旁边是两类短灯和白色分类桶。
 for(let s of duo){
  yWalkLight(-82.123,60+s*10.849,.084)
  yWalkLight(-83.359,60+s*6.695,.293)
  const x=-83.027,z=60+5.504*s
  B(x,z,.054,.241,.276,1.671,0x817661,6)
  B(x,z,1.711,.281,.286,.093,0xb4b0a3,6)
  B(x+.128,z,1.281,.037,.219,.17,0x608989,6)
  B(x+.133,z,1.589,.041,.194,.118,0x454b46,6)
 }
 yCornerBin(-81.215,53.244,H)
 // 实拍中园路左沿的投影为略圆的修剪球，乔木集中在环廊靠建筑的一侧。
 for(let [j,[x,z,r,h]] of [
  [-85.477,53.442,1.21,1.63],[-87.347,65.848,1.36,1.709],[-91.996,55.658,1.24,1.597],
  [-97.683,59.753,1.102,1.188],[-101.228,51.468,1.248,1.273],[-99.437,68.668,1.099,1.415],
  [-91.737,63.243,1.254,1.441],[-82.917,60.172,1.323,1.371],[-114.833,53.819,1.181,1.423],
  [-119.339,66.743,1.343,1.467],[-136.165,52.133,1.239,1.479],[-138.687,67.327,1.326,1.507]
 ].entries()){
  B(x,z,.034,.278,.303,.647,0x614632,6)
  for(let i=0;i<4;i++){
   const rad=r*[.728,.914,.822,.565][i]
   const col=[0x385830,0x46632d,0x577839,0x648344][i]
   B(x,z,.396+h*.217*i,rad*1.89,rad*1.427,h*.266,col,pine,0,.472*j)
   B(x+.03*cos(j),z-.023*sin(j),.42+h*.217*i,rad*1.757,rad*1.444,h*.267,col,pine,0,.472*j+1.419)
  }
 }
 seed=resume
}
function yTwoPortico(){
 const ivory=0xe8e5dc,brick=0x53545c,timber=0x785f4f,pipe=0x644130
 const y=.586
 B(0,0,.077,8.238,11.711,.497,0xc5bfb3,stone)
 B(0,0,.553,8.236,11.713,.033,0xd5d2c5,6)
 for(let i=-3;i<=3;i++)B(i*1.028,0,.586,.014,11.695,.006,0xb1aca5,stone)
 for(let i=-5;i<=5;i++)B(0,i*1.054,.586,8.22,.014,.005,0xbcb7ad,stone)
 for(let s of duo){
  const z=s*5.696
  B(0,z,4.387,9.434,.458,.335,ivory,63)
  B(0,z,4.696,9.47,.496,.145,0xccc9bf,cornice)
  for(let i=-4;i<=4;i++)B(i*1.024,z,4.789,.047,.071,1.011,0x494f51,6)
  for(let h of [5.091,5.419,5.748])B(0,z,h,9.375,.058,.062,0x5b6262,6)
  for(let x of [-2.781,.361]){
   B(x,z*.963,.548,.503,.508,3.736,ivory,63,-3.571)
   B(x,z*.963,.571,.558,.554,.164,timber,stone)
   B(x,z*.942,3.973,.577,.651,.21,ivory,cornice)
  }
  B(0,z*.65,4.029,.368,.423,.166,0xfff1dd,bulb,.334)
  for(let i=0;i<3;i++){
   const h=.573-i*.159
   B(.376,z+s*(.365+i*.406),.008,7.418,.412,h-.008,i%2?0xb1ada5:0xc3beb4,stone)
   B(.376,z+s*(.527+i*.406),h-.043,7.463,.116,.057,0xd2ccc1,stone)
  }
  // 靠西的斜道与级顶齐平，外侧是深砖勒脚。
  for(let i=0;i<12;i++){
   const x=-3.81,u=z+s*(.307+.221*i),h=.559-.0363*i
   B(x,u,.014,.951,.225,h,0xb9b4ab,stone)
  }
  B(4.019,z*.95,.586,.437,.39,3.595,brick,stone)
  B(3.706,z*.948,.598,.092,.126,3.561,ivory,6)
  for(let h of [.87,2.341,3.74])B(3.703,z*.948,h,.132,.177,.044,0xa09d95,6)
  // 大门左右的外露管线和横梁下吊带。
  B(.011,s*3.773,3.906,7.966,.081,.095,pipe,6)
  B(-.584,s*3.773,3.977,.043,.08,.241,pipe,6)
  B(3.541,s*3.669,3.929,.44,.199,.096,pipe,6)
 }
 B(-1.237,0,3.925,.064,10.818,.058,0x77685a,6)
 B(3.998,0,y,.408,10.775,3.691,ivory,63)
 B(3.774,0,.57,.119,10.728,.148,timber,stone)
 at(-3.991,-.135,H,()=>{
  gateGlass(3.618,3.289,.288,0x243439,0x465056,4)
  for(let s of duo){
   B(s*3.534,.004,-.011,3.391,.208,3.619,ivory,63)
   B(s*3.534,.097,-.022,3.552,.115,.137,timber,stone)
  }
  B(0,.129,3.281,4.147,.442,.284,ivory,cornice)
  B(2.456,.17,1.13,.697,.048,.961,0x176742,6)
  lettering(2.456,.218,1.627,'入口',.753,.251,0xedf0e3,true)
 },y)
 for(let z of [-3.223,3.484])at(3.697,z,-H,()=>{
  B(0,0,0,2.38,.189,3.367,0x632b32,stone)
  for(let s of duo){
   B(s*.563,.1,0,1.093,.086,2.744,0x89383e,6)
   B(s*.314,.143,1.049,.307,.057,1.249,0x522832,6)
   B(s*.314,.161,1.094,.23,.043,1.159,0x28282b,curtain,.054)
  }
  for(let i=0;i<3;i++)B(0,.103,2.809+.178*i,2.217,.072,.157,0x743037,6)
  B(.142,.162,.814,.109,.066,.243,0xa6a394,6)
  B(.052,.221,.972,.275,.076,.034,0xc1bcab,6)
 },y)
 // 28:13 倚墙的活动展架。保留红色琴身和音符的几何剪影，细小字不仿写。
 at(3.527,-1.234,-H-.091,()=>{
  for(let s of duo){
   B(.464*s,0,0,.048,.281,.055,0x5b5959,6)
   B(.464*s,0,.03,.037,.044,1.632,0x878789,6)
  }
  B(0,.018,.168,1.012,.06,1.541,0xc6c8ca,6)
  B(0,.052,.202,.951,.031,1.473,0xeff1e9,6)
  B(-.159,.085,.661,.351,.041,.315,0xca686c,6)
  B(.04,.086,.675,.206,.037,.219,0xc16c68,6)
  B(-.069,.118,.741,.127,.031,.131,0x895357,6)
  B(.213,.109,.773,.334,.043,.069,0x8d5b55,6)
  for(let i=0;i<3;i++){
   const x=(i-1)*.198,y=1.091+.131*cos(i)
   B(x,.084,y,.114,.038,.101,0x527e82,6)
   B(x+.036,.084,y,.034,.043,.213,0x497575,6)
  }
 },y)
}

// 29:39–29:47 实拍北阶为两跑石阶，实心石材侧墙在休息平台处收平；南面也有第二道宽阶。
// 两侧每级保留实际碰撞高度，压顶和内外两面按各跑连续坡度封口。
function yDiningStair(x,start,width,level,foot){
 const pitch=.352,landing=.836,reach=pitch*8,rise=(level-foot)/16
 function cheek(u,z,d,high,low,w,base,cap,c){
  const m=(high-low)/d,r=1/hypot(m,1)
  const pt=(s,j,k)=>{
   const [a,b]=dot(u+s*w*.5,z+j*d)
   return [a,Y+(j?low:high)+k,b]
  }
  function facet(a,b,c0,d,n){
   const first=facets.code.length
   landQuad(a,b,c0,d,[aa*n[0]+bb*n[2],n[1],aa*n[2]-bb*n[0]],c,6)
   for(let q=first;q<first+8;q+=2)facets.code[q]=part
  }
  facet(pt(-1,0,cap),pt(-1,1,cap),pt(1,1,cap),pt(1,0,cap),[0,r,m*r])
  facet(pt(1,0,base),pt(1,0,cap),pt(1,1,cap),pt(1,1,base),[1,0,0])
  facet(pt(-1,0,base),pt(-1,1,base),pt(-1,1,cap),pt(-1,0,cap),[-1,0,0])
  if(cap)facet(pt(-1,1,base),pt(1,1,base),pt(1,1,cap),pt(-1,1,cap),[0,0,1])
  if(z===start)facet(pt(-1,0,base),pt(-1,0,cap),pt(1,0,cap),pt(1,0,base),[0,0,-1])
 }
 for(let run=0;run<2;run++){
  const z=start+run*(reach+landing),top=level-8*run*rise,bottom=top-rise*8
  for(let i=0;i<8;i++){
   const v=z+(i+.5)*pitch,h=top-i*rise
   B(x,v,.012,width,pitch+.016,h-.012,i%2?0xa49f99:0xaaa7a2,stone)
   B(x,v+.016,h-.031,width+.012,pitch+.004,.034,i%3?0xc4bfb9:0xcbc7c0,stone)
   B(x,v+.168,h-.063,width,.068,.054,0xdad6cf,stone)
   for(let j=-3;j<=3;j++){
    const u=x+(j+.22*(i%2))*width*.13
    B(u,v+.185,h-rise+.006,.019,.019,rise-.052,0x726e6a,6)
   }
   for(let s of duo)B(x+s*(width*.5+.194),v,.012,.405,pitch+.014,h+.652,0xb1ada5,stone)
  }
  if(!run)B(x,z+reach+landing*.5,.011,width,landing+.018,bottom-.009,0xbab6b1,stone)
  for(let s of duo){
   const u=x+s*(width*.5+.194)
   function seal(a,d,h,b){
    cheek(u,a,d,h,b,.413,-.324,0,0xbab6b0)
    cheek(u,a,d,h,b,.472,0,.085,0xe0ded7)
   }
   seal(z,reach,top+.871,bottom+.871)
   if(!run){
    B(u,z+reach+landing*.5,.011,.405,landing+.014,bottom+.643,0xb1ada5,stone)
    seal(z+reach,landing,bottom+.871,bottom+.871)
   }
  }
 }
}
function yDiningPlantings(){
 // 29:31 门口左侧是矮篱和球柏，后方两株雪松的侧枝分层下垂。
 function cedar(x,z,h,r){
  reserve(x,z,r*1.56,r*1.56)
  B(x,z,.021,.457,.412,h*.883,0x574634,113)
  for(let k=0;k<6;k++){
   const y=h*(.237+k*.133),l=r*(1-.149*k)
   B(x,z,y-.284,l*.544,.472*l,h*.134,0x274c3d,2)
   for(let j=0;j<6;j++){
    const a=j*PI/3+k*.449,u=x+l*cos(a),v=z+l*sin(a),dy=h*(.038+.018*cos(j*2+k))
    overheadBar(x,z,y+.18,lerp(x,u,.824),lerp(z,v,.824),y-dy+.063,.088,0x4e4634)
    const col=[0x315a47,0x345241,0x345646,0x3a6254][(k+j+1)%4]
    B(lerp(x,u,.54),lerp(z,v,.54),y-dy*.661,l*.837,l*.473,.35+h*.046,col,2,0,-a)
    B(lerp(x,u,.919),lerp(z,v,.919),y-dy-.139,l*.467,l*.381,.293+h*.034,k>3?0x44755d:0x376352,2,0,-a)
   }
  }
  B(x,z,h*.882,.397,.425,h*.144,0x3d6e52,2)
  soft(x,z,r*1.97,r*1.81,0,.86)
 }
 function border(x,z,w,d,corner){
  rect(x,z,w,d,'#747e43')
  B(x,z,.001,w,d,.22,0x8b775a,stone)
  for(let s of duo){
   B(x,z+s*d*.5,.012,w+.245,.176,.336,0xa9a594,stone)
   B(x+s*w*.5,z,.011,.177,d,.342,0xb6b09d,stone)
  }
  const edge=z+(d*.5-.309)*corner
  hedge(x-w*.5+.329,edge,x+w*.5-.329,edge,.734,.799,0x4d6436)
 }
 border(-181.111,115.81,11.579,9.979,-1)
 cedar(-184.654,117.112,10.629,3.281)
 cedar(-180.634,115.739,12.871,3.511)
 tree(-177.594,115.088,8.751,.233,{crown:.878,evergreen:true})
 for(let j=0;j<5;j++)bush(-185.863+2.339*j,112.48+.426*sin(j),2.135+.349*cos(j),j===4?0x59733b:0x365537)
 hedge(-175.747,111.481,-175.747,120.552,.728,.914,0x526637)
 border(-179.578,161.698,3.025,5.578,1)
 bush(-179.482,162.786,2.334,0x3f5b35)
 bush(-180.239,161.628,1.446,0x59683e)
 tree(-179.017,160.334,5.866,.245,{crown:.631,trunk:.824})
 // 电动车随北阶向西排，中央留出上下通道。
 at(0,0,0,()=>{
  const colors=[0x587184,0x912737,0xd3ccbe,0x3d4247,0x4b6177,0x854d40,0x273642,0xccd6d3]
  for(let i=0;i<8;i++)parkedCycle(-166.834-i*1.053,115.812+.269*sin(i*1.843),H+.137*cos(i*5.212),colors[i],i!==3&&i!==4)
  parkedCycle(-175.498,166.062,-.474,0x34393b,true)
  parkedCycle(-176.987,165.934,.271,0x587072,true)
  parkedCycle(-182.693,161.578,H-.283,0x443c47,true)
 },.114)
 yCycleShelter(-183.809,167.633)
 // 低花箱带有木板竖缝，四角包边；与方形树池区分开。
 for(let [x,z] of [[-172.112,109.694],[-155.761,109.769]]){
  B(x,z,.115,1.172,1.143,.727,0x563d35,stone)
  B(x,z,.807,1.315,1.292,.091,0x624036,6)
  B(x,z,.894,1.099,1.077,.043,0x41332b,6)
  for(let s of duo)for(let j=-3;j<=3;j++){
   const col=j%2?0x825648:0x774d3e
   B(x+j*.166,z+s*.575,.204,.139,.071,.589,col,6)
   B(x+s*.59,z+j*.166,.216,.077,.145,.577,col,6)
  }
  for(let j=0;j<3;j++){
   const w=[1.033,1.235,.874][j]
   B(x,z,.902+j*.269,w,w,.325,0x4e662e,2)
   B(x+.043,z,.991+j*.269,w*.922,w*.95,.275,0x637a38,2,0,.579)
  }
 }
}

// 28:53–29:31。道路连续白线与三角减速带旁的人行道，路树和树池必须使用同一组控制点。
function ySouthWalks(){
 return [
  [95.359,99.482,-181.616,-58.416,98.162,[-178.362,-171.473,-158.761,-152.772,-145.858,-139.566,-132.566,-125.846,-118.534,-114.83,-106.434,-100.276,-93.507,-86.626,-80.798,-69.521,-62.424],true,true],
  [108.518,112.247,-139.793,-99.447,109.844,[-137.186,-131.14,-125.368,-118.132,-114.452,-107.424,-102.158],false,true],
  [108.518,112.247,-85.917,-57.885,109.844,[-83.412,-77.641,-71.863,-65.927,-60.514],false,true]
 ]
}
function yHousingStreet(){
 const saved=seed
 for(let [z0,z1,a,b,c,ps] of ySouthWalks()){
  reserve((a+b)/2,(z0+z1)/2,b-a+.819,z1-z0+.812)
  rect((a+b)/2,(z0+z1)/2,b-a,z1-z0,'#a07566')
  for(let x of ps){
   const h=11.866+1.183*cos(1.681*x),t=.334+.153*sin(.734*x)
   tree(x,c,h,t,{trunk:.755,crown:x< -107&&x> -127?.711:.773,lime:1.336,evergreen:x%4< -1.717})
  }
 }
 // 28:45–28:55 人行交会口是三个分别可移动的方木桶。灌木一边修剪、一边自然垂落。
 for(let [x,w] of [[-78.601,1.452],[-75.018,1.317],[-71.465,1.399]]){
  const z=93.641
  B(x,z,.128,w,w,.651,0x754534,stone)
  for(let s of duo){
   B(x,z+s*w*.496,.698,w+.168,.158,.124,0x68382c,6)
   B(x+s*w*.496,z,.698,.157,w-.151,.124,0x68382c,6)
   for(let i=-3;i<=3;i++){
    const t=i*w/7,col=(i+2)%2?0x784737:0x865446
    B(x+t,z+s*w*.501,.184,w/7-.03,.044,.453,col,6)
    B(x+s*w*.501,z+t,.183,.046,w/7-.026,.454,col,6)
   }
  }
  B(x,z,.74,w-.159,w-.168,.067,0x5e4635,6)
  B(x,z,.769,.207,.18,.721,0x685140,6)
  B(x,z,1.037,w*.604,w*.817,.634,0x577036,2)
  for(let j=0;j<8;j++){
   const a=j*PI*.25,r=.453+.088*sin(x+j*4.317)
   B(x+r*cos(a),z+r*sin(a),.861+.214*sin(j*1.841),.534,.521,.586,j%2?0x698c3d:0x749043,2,0,a)
  }
  B(x+.014,z,1.437,w*.644,w*.658,.393,0x84a04a,2,0,.347)
 }
 // 地灯、低篱与竹丛分列小路两旁。
 for(let s of duo){
  const x=s>0?-67.986:-80.512
  hedge(x,s<0?90.439:75.838,x,94.154,1.347,1.084,0x5b7636)
  for(let j=0;j<3;j++){
   const z=s<0?90.893+j*1.303:84.159+j*2.808
   B(x,z,.092,1.17,1.169,.678,0x4a6836,2)
   if(s<0)continue
   for(let i=0;i<5;i++){
    const u=x+.493+.575*cos(2.369*i+j),v=z+.444*sin(4.561*i+j),h=4.754+1.164*sin(i*3.41+j)
    B(u,v,.071,.071,.069,h,0x7f8e51,6)
    for(let k=0;k<3;k++){
     const az=i*1.634+k*.727
     B(u+.342*cos(az),v+.342*sin(az),h-.172-k*.456,.987,.315,.511,k===1?0x425940:0x577942,2,0,-az)
    }
   }
  }
 }
 yWalkLight(-79.075,90.941)
 // 29:09–29:31，条幅分别系在两侧树列的黑色灯柱旁。
 for(let [x,z] of [[-167.609,98.844],[-136.363,98.834],[-122.442,98.884],[-110.834,98.844],[-75.018,98.843],
   [-134.227,109.037],[-122.438,109.037],[-111.081,109.037],[-74.766,109.037]])yTwinLamp(x,z,H,.155)
 ySafetyBanner(-116.638,98.86,11.19,0,'严禁私占消防设施，确保疏散通道畅通')
 ySafetyBanner(-116.761,109.039,10.943,PI,'严禁私占消防设施，确保疏散通道畅通')
 // 银灰轿车面向东、停在减速带之后。横向留出中线和排水口，号牌只留蓝底。
 if(typeof roadSedan==='function')at(-107.732,106.954,H-.009,()=>roadSedan(0x657180),.038)
 else northParkedHatchback(-107.732,106.954,H,0x657180)
 // 路井盖和路牙雨水口，靠近车头是有长缝的箅子。
 for(let [x,z] of [[-105.222,110.392],[-81.65,96.741],[-99.341,97.714],[-129.535,111.039]]){
  B(x,z,.142,.897,.704,.027,0x655e50,6)
  B(x,z,.155,.825,.618,.022,0x85816c,6)
  for(let j=-2;j<=2;j++)B(x+j*.146,z,.167,.054,.453,.017,0x908b74,6)
  for(let s of duo)B(x+s*.315,z,.176,.056,.123,.008,0x5b594a,6)
 }
 for(let x of [-94.889,-105.851,-130.939]){
  B(x,108.241,.017,.924,.416,.036,0x4d4b47,6)
  for(let j=-3;j<=3;j++)B(x+j*.121,108.241,.049,.054,.413,.023,0x999185,6)
 }
 // 两株窄冠的红叶小乔木和绿篱后方的常绿树，树冠低过公寓的二层窗口。
 for(let [x,z,h] of [[-98.348,111.95,3.927],[-94.128,111.884,3.894]]){
  B(x,z,.069,.127,.118,h*.729,0x63503b,113)
  for(let j=0;j<6;j++){
   let a=j*2.437,r=1.1-j*.133,y=h*(.764+j*.064)
   let u=x+r*cos(a),v=z+r*sin(a)*.574
   overheadBar(x,z,y-.794,u,v,y,.073,0x634d40)
   B(u,v,y-.219,1.514-j*.089,.88,.436,[0x8f4546,0x974849,0x8d414a,0xa2524e][j%4],2,0,-a)
   B(u-.139,v,y+.107,1.133,.742,.326,0xb25f5d,2,0,-a)
  }
 }
 for(let x of [-135.096,-129.309,-124.865,-120.688,-117.447,-112.011,-108.343,-103.517]){
  B(x,112.229,.061,1.442,.258,1.056+.176*sin(x),0x3f6241,2)
 }
 seed=saved
}

// 28:33 东南阶旁有一顶围合的布篷。绿地与人字砖交界有一排黑色矮灯。
function yTwoSouthYard(){
 const saved=seed
 yBluePavilion(-68.442,67.787,.143,true)
 // 白墙收在深灰砌块勒脚上，门厅的三层短栏与踏步保持原位。
 for(let [x,z,len] of [[-77.849,85.471,8.709],[-78.974,74.434,6.338]]){
  B(x-.262,z,.012,.678,len,.573,0x5a5e68,stone)
  B(x-.233,z,.564,.692,len+.016,.084,0x7a7982,stone)
  for(let j=0;j<3;j++){
   B(x+.084,z,.221+.131*j,.032,len,.017,0x777980,6)
   for(let u=.38;u<len-.181;u+=.662)
    B(x+.082,z-len*.5+u+.317*(j%2),.237+.131*j,.034,.022,.109,0x787981,6)
  }
 }
 B(-82.091,89.797,.013,8.637,.144,.552,0x5b5d62,stone)
 B(-77.761,89.508,.165,.126,.118,13.73,0xe5e4dc,6)
 for(let h of [.82,4.412,8.496,12.631])B(-77.802,89.508,h,.243,.149,.059,0xa4a39a,6)
 // 检修井盖带双圈金属口和两侧撬槽。
 for(let [x,z,r] of [[-76.663,71.684,.51],[-75.978,83.295,.456],[-77.059,87.894,.438]]){
  disc(x,z,.137,r,.052,0x777570,stone,8)
  disc(x,z,.176,r-.052,.023,0xaaaba8,stone,8)
  disc(x,z,.193,r*.652,.017,0x989998,stone,8)
  for(let u of duo)B(x+u*r*.683,z,.196,.052,.125,.015,0x5e5d58,6)
  for(let j=-1;j<=1;j++)B(x+j*.113,z,.209,.051,.311,.009,0xb3b1aa,6)
 }
 reserve(-66.982,82.409,6.183,23.457)
 for(let [x,z,h,t] of [[-65.21,74.347,11.557,.426],[-66.023,79.852,10.652,.223],[-64.836,86.136,11.267,.387],[-64.193,91.17,9.192,.256]]){
  tree(x,z,h,t,{trunk:.843,crown:1.042,evergreen:true})
  bush(x+.419,z-.962,2.141,0x3e613b)
 }
 hedge(-65.307,73.921,-65.236,91.697,1.156,.834,0x517137)
 for(let [x,z] of [[-69.438,74.021],[-69.461,80.471],[-69.412,86.372]]){
  yWalkLight(x-.411,z,.034)
  const a=z+1.981
  for(let j=0;j<3;j++)B(x,a,.159+j*.249,1.193-.272*abs(j-1),1.341-.278*abs(j-1),.401,[0x395b2f,0x527238,0x5d783d][j],2,0,.323*j)
 }
 for(let j=0;j<4;j++)B(-80.228+.088*j,90.351+j*1.037,.768,1.248,1.326,.416,0x68844b,2,0,.517)
 seed=saved
}

// 小龙同学 22:23–24:51 与航拍 00:30、00:54。田径场、两组球场共用一圈栏杆。
// 更换地图比例时优先保持食堂西出口、门卫木屋和树道的视线贯通。
function yCampusGames(){
 playArea(-242.143,39.213,0,46.978,35.549,()=>{
  rect(0,0,46.713,36.391,'#97b461')
  for(let i=-2;i<=2;i++)tree(i*9.251,-10.733,10.425,.215+i*.023)
  for(let s of duo)hedge(5.718*s,14.929,21.253*s,14.929,1.854,1.314)
 })
 const saved=seed
 playArea(-245.583,106.204,0,40.782,26.412,()=>{
  rect(0,0,42.452,26.412,'#bc554f')
  for(let i=-1.5;i<=1.5;i++)outdoorCourt(i*10.041,0,10.015,23.777,'red')
 })
 playArea(-210.366,142.191,0,17.616,64.446,()=>{
  rect(0,0,17.616,64.446,'#bb6869')
  for(let k of duo){
   for(let j=0;j<2;j++)outdoorCourt(k*4.34,-22.953+j*18.229,8.598,18.113,'red')
   for(let j=0;j<2;j++)volley(k*4.34,11.288+j*13.886)
  }
 })
 // 排球场有粉红色缓冲带、褪色绿胶和独立细方网。中线不与栏杆连在一起。
 function volley(x,z){
  const colors=['#ae646c','#748e7c','#9e5057',0x354842],b=2.703,e=5.696
  current.courts.push([...dot(x,z),A,4.317,6.926,3,colors])
  rect(x,z,8.681,13.879,colors[0])
  rect(x,z,2*b,2*e,colors[1])
  for(let s of duo){
   rect(x+s*b,z,.108,2*e+.066,'#e7e7db')
   for(let t of [1,.312])rect(x,z+e*t*s,2*b,.113,'#e7e7db')
  }
  rect(x,z,2*b,.115,'#e7e7db')
  at(x,z,0,()=>{
   for(let s of duo){
    const u=3.277*s
    B(u,0,-.022,.166,.173,.116,0x3b4f4d,6)
    B(u,0,.083,.109,.115,2.491,0x324d47,6)
    for(let h of [1.497,2.245])B(u,0,h,.141,.144,.086,0x788180,6)
    B(u,0,2.545,.121,.125,.072,0x737c7a,6)
   }
   B(0,0,1.419,6.369,.061,.908,0x3a4949,35,-1)
   B(0,0,2.289,6.445,.071,.092,0xe4e4d8,6)
   B(0,0,1.408,6.455,.06,.041,0x404646,6)
  })
 }
 // 23:07 由场内沿东侧直道看南端，围栏靠宿舍与常绿灌木。排球网和跑道之间没有围网。
 function fence(x,z,u,v){
  const len=hypot(u-x,v-z),n=max(1,round(len/3.74)),steel=0x294d41
  at((x+u)*.5,(z+v)*.5,-atan2(v-z,u-x),()=>{
   B(0,0,-.076,len,.304,.368,0x958f81,stone)
   B(0,0,.278,len,.324,.078,0xb0a899,cornice)
   for(let i=0;i<=n;i++){
    const p=len*(i/n-.5)
    B(p,0,.297,.125,.135,3.008,0x264d42,6)
    B(p,0,3.262,.149,.151,.096,0x365a4f,6)
    if(!i)continue
    const count=max(5,round(len/n/.236))
    for(let j=1;j<count;j++)B(p-len*j/n/count,0,.357,.051,.063,2.841,steel,6)
   }
   for(let y of [.409,1.613,2.844,3.104])B(0,0,y,len,.114,.073,steel,6)
  })
 }
 for(let z of [92.974,119.434,209.046]){
  fence(-266.911,z,-247.918,z)
  fence(-243.248,z,-225.702,z)
 }
 fence(-266.911,92.974,-266.911,209.046)
 fence(-225.702,92.974,-225.702,119.434)
 fence(-225.702,181.542,-225.702,209.046)
 fence(-225.702,109.99,-224.57,109.99)
 fence(-220.258,109.99,-201.567,109.99)
 fence(-201.567,109.99,-201.567,175.082)
 fence(-201.567,179.572,-201.567,180.031)
 fence(-225.702,181.542,-202.782,181.542)
 // 两条浅色步道分开做土芯树穴，排球场边一排矮凳并不和树干重叠。
 reserve(-222.481,145.692,7.431,71.97)
 reserve(-211.233,178.016,20.014,7.418)
 rect(-222.696,145.748,7.193,71.589,'#8d9584')
 rect(-210.354,177.875,17.668,7.013,'#a6aa99')
 function treeBox(x,z,i){
  const h=8.533+.871*cos(i*1.731)
  B(x,z,-.024,1.311,1.309,.178,0x625344,6)
  for(let s of duo){
   B(x+s*.707,z,-.037,.132,1.546,.352,0x998f7f,stone)
   B(x,z+s*.707,-.031,1.294,.132,.345,0x9e9484,stone)
  }
  tree(x,z,h,.271+.08*sin(i*3.21),{trunk:.734,crown:.694})
 }
 for(let j=0;j<14;j++){
  const z=112.864+j*4.579
  treeBox(-219.985,z,j)
  if(j>2&&j<13)tree(-224.831,z-.127,8.943+.716*cos(1.514*j),.291+.07*sin(j*4.49),{trunk:.833,crown:.795})
 }
 for(let j=0;j<4;j++)treeBox(-216.912+j*3.961,175.691,j+25)
 // 灯杆与树干错开，三联灯罩在树冠之上，保留排球缓冲带。
 for(let [x,z] of [[-218.762,119.694],[-219.405,133.766],[-219.154,141.873],[-219.405,156.636],[-219.405,175.682]])yTripodLamp(x,z,H)
 for(let z of [120.488,131.481,141.982,157.71,174.494])yTripodLamp(-201.155,z,-H)
 // 一侧灰色水泥沟盖板沿树穴铺设，窄缝在排球场正面右角折回。
 function drain(x,z,a,n){
  at(x,z,a,()=>{
   const length=n*.536
   B(0,0,-.071,length,.169,.118,0x7e716c,stone)
   for(let j=0;j<n;j++)B((j-(n-1)*.5)*.536,0,.04,.131,.051,.018,0x3c3b37,6)
  })
 }
 drain(-218.991,160.273,H,52)
 drain(-210.396,174.263,0,32)
 // 南侧栏杆旁只留一辆斜停的踏板车，避开门扇。
 parkedCycle(-203.073,180.676,-H+.315,0x423438,true)
 parkedCycle(-224.674,135.297,H-.166,0x45454a,true)
 yFieldStreet()
 yFieldGroves()
 seed=saved
}
function yTripodLamp(x,z,a){
 at(x,z,a,()=>{
  B(0,0,-.115,.344,.331,.42,0xb3aea6,stone)
  B(0,0,.252,.137,.138,9.992,0xe1e1da,6)
  B(0,0,10.122,1.891,.137,.138,0xe6e8e1,6)
  for(let k of [-1,0,1]){
   const u=k*.692
   B(u,0,10.236,.089,.126,.28,0xd6d4c8,6)
   B(u,.09,10.353,.559,.346,.485,0x4c5556,6)
   B(u,.264,10.392,.474,.073,.395,0xc7ccbc,bulb,.651)
   B(u,.095,10.799,.618,.549,.058,0x69777a,6)
  }
 })
}

function yFieldStreet(){
 const sage=0x5d723c,trunk=0x594838
 reserve(-199.818,143.563,4.047,69.341)
 reserve(-191.551,148.317,3.876,66.59)
 // 沿运动场的草坡上只有白灰路灯和稀疏绿篱。树冠盖过道路的一半，保留长直的视线。
 for(let i=0;i<12;i++){
  const z=112.311+i*5.344
  tree(-199.841,z,9.914+.869*sin(i*3.119),.261+.079*sin(i*3.987),{crown:.72,trunk:.748})
 }
 for(let z of [110.996,141.673,162.944]){
  at(-198.973,z,0,()=>{
   B(0,0,-.214,.327,.353,.437,0x8e8c82,stone)
   B(0,0,.113,.172,.175,1.482,0x263837,6)
   B(0,0,1.554,.126,.131,3.66,0xe4e2d7,6)
   for(let s of duo){
    overheadBar(0,0,4.842,s*.463,0,5.222,.079,0xd1d2cb)
    B(s*.551,0,5.19,.483,.217,.107,0xdedfd5,6)
    B(s*.577,0,5.147,.357,.18,.053,0xffedbf,bulb,.57)
   }
  })
 }
 for(let j=0;j<4;j++){
  const x=-199.88+j%2*.19,z=153.649+j*1.207
  B(x,z,.178,1.371,1.345,.714,j===3?0x725944:sage,2)
  B(x+.066,z,.806,1.244,.965,.327,j%2?sage:0x6c5c32,2)
 }
 // 灌木的淡粉和白花分簇，留出车棚、窗和设备口。
 for(let j=0;j<8;j++){
  const x=-191.674+.235*sin(j*3.4),z=142.985+j*2.603
  if(j%2===0)tree(x+.218,z,7.115+.527*cos(j*1.616),.284,{crown:.778,trunk:.706})
  for(let i=0;i<4;i++){
   const X=x+.552*cos(i*2.123),Z=z+.648*sin(i*2.123),h=1.59+.531*cos(i*1.911+j*4.668)
   overheadBar(x,z,.091,X,Z,h,.092,trunk)
   B(X,Z,h-.61,.963,1.155,.856,j%2?0x577143:0x47643c,2)
   B(X+.038,Z,h+.068,.831,.847,.491,j%2?0x6b834a:0x657542,2)
   if(i%2===1){
    for(let k=0;k<3;k++){
     const a=2.28*k+j,c=k===1?0xc8909a:0xe2d9c6
     B(X-.398,Z+.302*cos(a),h+.137+.216*sin(a),.144,.134,.154,c,2)
    }
   }
  }
 }
 if(typeof roadSedan==='function')at(-191.875,122.401,PI-.029,()=>roadSedan(0x943b44),.091)
 // 25:01 主路口的三丛铁树，弯曲棕榈干旁卧着石块。
 for(let i=0;i<3;i++){
  const x=-191.327+i*1.468,z=i===0?111.584:111.116,h=1.521-i*.142
  const u=x+(i-1)*.338,v=z+.151
  overheadBar(x,z,.117,u,v,h,.286,trunk)
  for(let k=0;k<6;k++)B(lerp(x,u,k*.16),lerp(z,v,k*.16),h*k*.158+.225,.316,.311,.139,0x654432,6,0,k*.622)
  for(let j=0;j<11;j++){
   const a=j*TAU/11+i*.536,r=1.452-i*.079+.16*sin(1.743*j)
   const c=cos(a),s=sin(a),rise=.442+.129*sin(j*1.467)
   function p(t,side=0){
    return [u+r*t*c-s*side,v+r*t*s+c*side,h+rise*sin(PI*t)-.261*t*t]
   }
   for(let k=0;k<5;k++){
    const t=k*.2
    overheadBar(...p(t),...p(t+.2),k<3?.119:.091,j%2?0x2e5131:0x3c5831)
    if(k>0)for(let side of duo){
     const [a,b,y]=p(t+.16,side*(.161-.064*t))
     overheadBar(...p(t),a,b,y-.074,k===4?.067:.091,(j+k)%3?0x355334:0x486a34)
    }
   }
  }
 }
 for(let [x,z,h] of [[-189.331,113.984,1.127],[-191.124,116.427,.942],[-188.653,117.182,.68],[-192.555,156.662,.659]]){
  B(x,z,.075,h*1.345,h*1.271,h*.767,sage,2)
  B(x-.116,z,h*.645,h*1.011,h*.985,h*.498,0x738245,2)
 }
 // 西门后有一间低屋顶的木屋。门朝混凝土便道，山花下面为一段单独的廊和活动告示牌。
 const dark=0x402327,claret=0x623639,board=0x75423e,top=0x4b4143
 reserve(-202.753,184.877,9.191,7.041)
 rect(-202.07,184.3,6.357,5.776,'#b0aa94')
 B(-202.489,184.347,-.143,5.601,4.822,.438,0x8a7b71,stone)
 B(-202.489,184.347,.249,5.306,4.629,2.803,claret,6)
 for(let k=0;k<16;k++){
  B(-202.514,182.007,.279+k*.166,5.285,.071,.134,k%2?board:0x713e3c,6)
  B(-199.806,184.33,.281+k*.166,.074,4.559,.136,k%2?0x693a36:0x643735,6)
 }
 function windowPair(x,z,a,door=false){
  at(x,z,a,()=>{
   const h=door?.221:1.045
   B(0,0,h,1.374,.115,2.563-h,dark,6)
   B(0,.057,1.138,1.196,.096,1.32,0x4b5553,115)
   B(0,.111,1.17,.052,.057,1.272,dark,6)
   B(0,.067,h-.07,1.463,.219,.092,dark,6)
   if(door){
    B(.468,.084,.965,.072,.153,.223,0xa99783,6)
    B(0,.087,.361,1.132,.068,.479,claret,6)
   }
  })
 }
 windowPair(-203.348,181.935,PI)
 windowPair(-200.907,181.936,PI,true)
 windowPair(-199.733,185.659,H)
 windowPair(-199.734,183.455,H)
 B(-202.507,184.331,2.968,5.995,5.006,.189,top,roof)
 for(let j=0;j<8;j++)B(-202.512,184.362,3.138+j*.084,5.914,4.992-j*.609,.088,j%2?0x4d3c39:top,roof)
 B(-202.497,184.355,3.775,5.993,.349,.139,0x625451,roof)
 B(-200.537,181.157,-.04,3.344,1.811,.293,0x9d8b78,stone)
 B(-200.526,181.141,.241,3.342,1.827,.099,0x77453d,6)
 for(let s of duo){
  const u=-200.527+s*1.448
  B(u,180.421,.304,.145,.155,2.516,claret,6)
  for(let y of [.392,1.122])B(u,181.212,y,.094,1.553,.089,claret,6)
  for(let j=1;j<7;j++)B(u,180.487+j*.212,.361,.065,.07,.726,dark,6)
  overheadBar(u+s*.335,180.237,2.799,-200.527,180.237,3.451,.171,board)
 }
 B(-200.522,181.341,2.707,3.467,2.306,.107,claret,6)
 for(let k=0;k<7;k++)B(-200.512,181.309,2.787+k*.092,3.672-.469*k,2.346,.109,k%2?top:0x4b4042,roof)
 // 铁架提示牌和朝向两个方向的监控机。
 at(-200.191,179.349,-H+.169,()=>{
  for(let s of duo){
   B(s*.44,0,-.024,.05,.051,1.56,0x6e6f6c,6)
   overheadBar(s*.444,0,1.437,s*.444,-.486,.086,.059,0x666b65)
  }
  B(0,0,.258,.973,.097,1.25,0xdfded7,6)
  for(let y of [.392,1.222])B(0,-.062,y,.928,.044,.056,0xb3b4ad,6)
  for(let i=0;i<4;i++)B(0,.057,1.265-i*.194,.74-i*.061,.024,.062,i?0x979797:0xa14c53,6)
 })
 B(-198.689,180.344,-.081,.151,.16,3.965,0x747e7c,6)
 B(-198.732,180.315,3.586,1.247,.152,.103,0x849090,6)
 for(let k of duo){
  at(-198.731+.515*k,180.339,k*H,()=>{
   B(0,0,3.624,.204,.347,.231,0xe3e3db,6)
   B(0,.194,3.671,.111,.081,.123,0x343b39,6)
   B(0,.024,3.814,.237,.457,.058,0xbfc8c5,6)
  })
 }
}


function yFieldGroves(){
 // 00:30 和 23:15。宿舍与跑道间为带一圈低篱的树阵，北边杂植紫叶灌木。
 reserve(-214.07,193.343,20.035,22.116)
 hedge(-224.648,183.809,-206.246,183.809,.961,.992,0x385b32)
 hedge(-224.611,184.196,-224.611,201.806,.936,.966,0x41643b)
 hedge(-205.172,187.164,-205.166,201.755,.891,.815,0x4c713a)
 for(let i=0;i<4;i++){
  for(let j=0;j<3;j++){
   const x=-222.072+i*4.898+.166*sin(j),z=188.589+5.112*j+.364*cos(i)
   tree(x,z,8.178+.793*cos(i*4.81+j*1.356),.272+.123*sin(i+2.3*j),{trunk:.838,crown:1.104})
  }
 }
 for(let j=0;j<8;j++){
  const x=-222.467+2.104*j,z=185.233+.348*cos(j*4.131)
  B(x,z,.278,.247,.215,1.862,0x604639,113,-1)
  for(let k=0;k<3;k++){
   const a=k*TAU/3+j*.661
   B(x+.577*cos(a),z+.559*sin(a),1.062+.871*k,1.937+.242*sin(a),1.671,1.421,[0x59343e,0x673f47,0x6d3940][k],2)
  }
 }
 // 航拍 00:58 北排篮球场外有一片开放草地。树林在靠河一侧，中间留出淡褐色苗圃。
 reserve(-243.035,64.643,51.241,45.723)
 for(let i=0;i<4;i++){
  const z=38.666+i*6.771
  for(let j=0;j<(i>2?4:7);j++){
   const x=-263.095+j*6.624+.731*cos(i*3.212+j)
   tree(x,z+.368*sin(j),8.747+.984*sin(i*5.011+j),.197+.071*cos(j*1.311-i),{trunk:.879})
  }
 }
 for(let j=0;j<8;j++){
  const x=-265.522+5.769*landNoise(j,125,47),z=64.663+2.937*j
  tree(x,z,6.496+2.052*landNoise(j,118,44),.413+.143*landNoise(j,214,147),{crown:.833})
 }
}

// 教学工厂往南到苗圃。直道、弯中的树池、排水口和红砖分带用同一条道路放样。
function yEastRoad(){
 const ps=[[202,-117]],p=[204.513,-13.13],q=[205,7],v=[196.874,25.69]
 for(let i=0;i<=10;i++){
  const t=i/10,k=1-t
  ps.push([0,1].map(a=>k*k*p[a]+2*k*t*q[a]+t*t*v[a]))
 }
 ps.push([165,99])
 const stations=[0],normal=[]
 for(let i=1;i<ps.length;i++){
  const dx=ps[i][0]-ps[i-1][0],dz=ps[i][1]-ps[i-1][1],L=hypot(dx,dz)
  stations.push(stations[i-1]+L)
  normal.push([dz/L,-dx/L])
 }
 const offsets=ps.map((p,i)=>{
  const a=normal[max(0,i-1)],b=normal[min(i,normal.length-1)],c=1/(1+a[0]*b[0]+a[1]*b[1])
  return [(a[0]+b[0])*c,(a[1]+b[1])*c]
 })
 function point(u,r=0){
  let j=1
  while(j<stations.length-1&&u>stations[j])j++
  const i=j-1,t=(u-stations[i])/(stations[j]-stations[i])
  return [lerp(ps[i][0]+r*offsets[i][0],ps[j][0]+r*offsets[j][0],t),
   lerp(ps[i][1]+r*offsets[i][1],ps[j][1]+r*offsets[j][1],t)]
 }
 function pose(u,r=0){
  const [x,z]=point(u,r),[p,q]=point(u+.014,r),[w,t]=point(u-.014,r)
  return [x,z,atan2(p-w,q-t)]
 }
 function spans(a,b,step){
  const xs=[a]
  for(let u of stations)if(u>a&&u<b)xs.push(u)
  xs.push(b)
  const list=[a]
  for(let i=1;i<xs.length;i++){
   const lo=xs[i-1],hi=xs[i],n=ceil((hi-lo)/step)
   for(let j=1;j<=n;j++)list.push(lerp(lo,hi,j/n))
  }
  return list
 }
 // 左侧白门柱前的整段水泥地没有树池。东排树在土路口断开，西排树在荷塘边的石道断开。
 const gaps=side=>side>0?[[59.41,70.91],[165.014,177.828]]:[[72.537,82.619],[165.022,177.037]]
 const marks=side=>Array.from({length:31},(_,j)=>10.75+6.467*j+(side===1?.52:0)).filter(u=>gaps(side).every(([a,b])=>u<a-1.04||u>b+1.04))
 return {ps,point,pose,spans,gaps,marks}
}
function yEastStreet(){
 const saved=seed,{point,pose,marks}=yEastRoad()
 for(let s of duo)for(let u=11;u<=212;u+=10.1){
  const [x,z,a]=pose(u,s*6.712)
  reserve(x,z,4.736,12.311,a)
 }
 // 13:09 出厂房后两侧停车位终止。13:57 内侧是粉白色钢板，外侧是蓝色波纹板。
 // 施工板和工棚按视频所拍阶段表示，不推断围挡背后后续建成的项目。
 function screens(side,start,end,white){
  const n=ceil((end-start)/2.667)
  for(let j=0;j<n;j++){
   const a=lerp(start,end,j/n),b=lerp(start,end,(j+1)/n)
   const [x,z]=point(a,8.318*side),[u,v]=point(b,8.318*side)
   const l=hypot(u-x,v-z),q=atan2(z-v,u-x),h=2.551+.035*cos(j*.427),colour=white?
    [0xacc5d7,0x78a6c5,0xcdcfcc,0xbec8c8,0x8caec1,0xb7bfc1][(j+2)%6]:
    [0x3f8ab4,0x438cba,0x367bb0,0x3377ae,0x367eb5][(j*2+1)%5]
   at((x+u)*.5,(z+v)*.5,q,()=>{
    B(0,0,-.118,l+.022,.127,h+.118,colour,6)
    B(0,0,h-.058,l+.057,.166,.076,white?0x66635d:0x476789,6)
    for(let k of [-1,1]){
     B(0,k*.082,.083,l,.044,.119,white?0x717675:0x49728e,6)
     B(-l*.494,k*.071,-.039,.085,.087,h+.14,white?0x73554c:0x416c85,6)
    }
    if(white){
     for(let k=0;k<4;k++)B(-l*.41+k*l*.268,.079,.196,.032,.027,2.211,0xa4b5b9,6)
     if(j%2===0)for(let k=0;k<3;k++)B(.494*sin(j+k),.076,.509+.567*k,.576+.082*k,.013,.313,0xacc2c9,6)
    }else{
     for(let k=0;k<9;k++)B(-l*.442+k*l*.111,0,.088,.056,.174,h-.166,0x407cac,6)
    }
   })
  }
 }
 reserve(196.123,-65.447,8.764,99.112,-.026)
 reserve(210.852,-65.345,8.993,101.422,-.027)
 screens(-1,8.808,57.871,true)
 screens(-1,57.871,72.537,false)
 screens(-1,82.619,110.143,false)
 screens(1,7.985,59.504,false)
 screens(1,77.937,116.718,false)
 // 14:31 东面的苗圃入口有两根五段式白柱，水泥路上盖有深色钢板，旁边留置一只横卧的旧罐。
 for(let u of [59.864,70.376]){
  at(...pose(u,8.791),()=>{
   B(0,0,-.034,.866,.867,2.96,0x9e9d96,stone)
   for(let j=0;j<5;j++)B(0,0,.055+j*.594,.893,.891,.569,j<2?0xbdbbb2:0xd0d0ca,stone)
  })
 }
 at(...pose(75.683,11.917),()=>{
  B(.18,.49,-.056,3.894,4.775,2.843,0x7996a0,6)
  B(.181,.504,2.697,4.059,5.004,.136,0x456979,roof)
  for(let k=0;k<5;k++)B(.186,.496,2.834+k*.107,3.958-k*.773,4.952,.116,0x627988,roof)
  for(let j=0;j<7;j++)B(-1.822,-.362,1.21+j*.144,.153,1.148,.084,0xccccbe,6)
  for(let k of duo)B(-1.83,-.362+k*.56,1.118,.149,.071,1.129,0xa6a79f,6)
  for(let k of duo)B(-1.761,.418+k*2.326,.092,.126,.123,2.624,0x5d625d,6)
 })
 at(...pose(72.173,8.966),()=>{
  const colors=[0x866044,0x9e7555,0xb18d70,0x937159]
  for(let j=0;j<10;j++){
   const a=j*TAU/10
   B(.661*cos(a),0,.728+.661*sin(a),.424,1.793,.117,colors[(j+1)%4],overheadSteel,a+H)
  }
  for(let s of duo){
   B(0,s*.856,.204,1.028,.179,1.154,0xa57b5c,6)
   B(.016,s*.947,.492,.592,.087,.617,0x34271e,6)
   B(.016,s*.993,.574,.438,.026,.467,0x1c2020,6)
  }
 })
 // 14:43 两层临建的层间是贯通的铁廊，旧门框后能看到机房外箱和半高围挡。
 at(...pose(77.574,-13.347),()=>{
  reserve(X,Z,8.775,28.152,A)
  const paint=0xf2f1ec,red=0x7b4c3e
  B(-.631,0,.014,5.934,23.922,5.661,0xdee0dd,stone)
  B(-.176,0,5.596,7.196,24.239,.199,0x467798,roof)
  B(2.967,0,2.803,1.469,24.157,.137,0x704741,6)
  for(let j=-4;j<=4;j++){
   B(2.336,2.641*j,.055,.091,.086,5.59,0xb6b1a8,6)
   for(let k=0;k<2;k++){
    const h=k*2.906
    B(2.375,2.64*j-.657,h+.05,.136,.995,2.271,0x487da0,6)
    B(2.461,2.64*j-.282,h+.956,.065,.079,.153,0xcacbc4,6)
    B(2.384,2.64*j+.594,h+1.096,.146,1.192,1.097,j%3?0x6d7375:0x89847b,6)
    for(let v of [.001,1.143])B(2.48,2.64*j+.023+v,h+1.093,.061,.055,1.161,paint,6)
   }
  }
  for(let j=-8;j<=8;j++)B(3.654,j*1.471,.091,.067,.074,3.836,red,6)
  for(let h of [3.106,3.362,3.603,3.858])B(3.65,0,h,.081,23.551,.049,red,6)
  B(3.82,-6.744,.114,.823,2.139,2.441,0xa1a4a5,6)
  B(3.819,-6.737,2.496,.986,2.232,.101,paint,roof)
 })
 at(...pose(77.596,-8.527),()=>{
  for(let s of duo){
   B(0,2.58*s,.015,.162,5.135,2.491,0x6497b9,6)
   B(.111,5.03*s,.064,.069,.203,2.639,0x74483f,6)
   for(let k=-2;k<=2;k++)B(.082,s*2.573+k*.923,.023,.06,.042,2.408,0x456f8d,6)
  }
  B(.052,0,2.511,.303,10.434,.158,0x764a41,6)
 })
 for(let s of duo){
  const trees=marks(s)
  for(let [j,u] of trees.entries()){
   const [x,z,a]=pose(u,s*5.617)
   tree(x,z,9.342+.975*sin(1.563*j+.318*s),.319+.174*cos(3.637*j),{crown:.739,trunk:.767,lime:j%4===1?1.078:0})
   if(!(j%3)&&j+1<trees.length&&trees[j+1]-u<7.1){
    const atMark=(u+trees[j+1])*.5
    if(!(s<0&&abs(atMark-77.329)<5.69)){
     // 靠近特别宽的树冠时把灯移到最近的空隙，避免灯罩埋进树里。
     const tight=s<0&&atMark>100&&atMark<109
     const margin=tight?5.392:s>0&&atMark<16?4.636:5.041
     const d=tight?-.79:s>0&&atMark>190?.208:0
     yParkLight(...pose(atMark+d,s*margin),s)
    }
   }
  }
  if(s<0)yParkLight(...pose(77.329,-5.596),-1,true)
  // 南段行道树后是双道低篱，转入苗圃前留出土路口。
  if(s>0)for(let [a,b] of [[120.294,160.339],[178.311,204.178]]){
   for(let j=0;j<2;j++)for(let u=a;u<b;u+=5.11){
    const k=9.214+1.21*j
    hedge(...point(u,k),...point(min(b,u+5.119),k),.862,.686+.127*j,j?0x436638:0x61863f)
   }
  }
 }
 seed=saved
}
function yParkLight(x,z,a,s,mark=false){
 const lamp=0x34393b
 at(x,z,a,()=>{
  B(0,0,-.053,.211,.219,1.412,lamp,6)
  B(0,0,1.251,.147,.155,6.237,lamp,6)
  B(0,0,1.282,.238,.237,.128,0x605d57,6)
  B(0,0,1.375,.217,.214,.112,0x756b57,6)
  B(-s*.684,0,7.16,1.721,.096,.104,lamp,6)
  B(-s*1.683,0,7.092,.791,.238,.126,0x4b5150,6)
  B(-s*1.712,0,7.074,.706,.21,.043,0xe1e1d2,bulb,.516)
  if(mark)at(0,0,PI,()=>lettering(0,.119,.893,'8044',.541,.107,0xf5f5ec,true,false,true))
 })
}

// 17:09 垂柳后能辨出朱红平桥、外框及交叉撑。桥宽与进深由水道和可见栏格估算。
function yChannelWalk(){
 const a=-.887,x=40.651,z=91.57,w=3.109
 reserve(x,z,14.114,w+2.011,a)
 at(x,z,a,()=>{
  const ps=[dot(-5.563,0),dot(-4.311,0),dot(4.311,0),dot(5.563,0)]
  const deck=[.081,.378,.378,.081]
  road(ps,w+.532,-1,{deck})
  rect(x,z,10.984,w,'#a77960',a,.128)
  B(0,0,.096,8.625,w,.218,0x70645c,stone)
  for(let j=0;j<38;j++){
   const u=(j-18.5)*8.622/38
   B(u,0,.313,.217,w,.065,[0xab7154,0xb8795a,0x95664e,0x966651,0xa67259][(j*3)%5],6)
  }
  for(let s of duo){
   const p=s*w*.5
   B(s*4.146,0,-.041,.328,w+.143,.329,0x87837b,stone)
   B(0,p,.212,8.637,.171,.243,0x89453b,6)
   B(0,p,1.392,8.759,.148,.121,0xb34836,6)
   B(0,p,.596,8.743,.087,.076,0x9b3c32,6)
   for(let i=-2;i<=2;i++){
    const x=i*2.136
    B(x,p,.345,.166,.156,1.179,0x913a2e,6)
    B(x,p,1.513,.206,.193,.114,0xbc513c,6)
    if(i<2)for(let h of duo)overheadBar(x+.084,p+h*.035,h>0?.667:1.351,x+2.052,p+h*.035,h<0?.667:1.351,.079,0xb04e3b)
   }
  }
  for(let s of duo){
   const q=atan2(-s*.297,1.252)
   B(s*4.937+sin(q)*.121,0,.2295-.121*(1+cos(q)),1.29,w,.242,0xaca799,overheadSteel,q)
  }
 })
}
function yChannelMouth(x,z,a){
 // 排水管在桥北对岸的水线上方。孔口内缩，在水面的浅角度仍显出圆环。
 at(x,z,a,()=>{
  for(let j=-5;j<=5;j++){
   const r=.329,t=j/5.5,h=.614/11,dx=r*sqrt(1-t*t)
   B(0,.132,.302+j*h,dx*2,1.546,h+.003,0x777c78,6)
   if(abs(j)<5)B(0,.911,.307+j*h,1.786*dx,.018,h+.001,0x202524)
  }
  for(let j=-3;j<=3;j++){
   const a=sin(j*9.506)
   B(j*.827,-.531,-.061,.908+.084*a,.838,.578+.198*cos(j*2.151),0x94846b,stone,.082,.08*a)
   if(j!==0)B(j*.842,-.419,.392,.936,.713,.173+.1*cos(j),0x90816b,stone,0,-.064*a)
  }
 })
 // 两侧覆盖到石缝的常绿地被，间杂高的细枝、枯穗与岸边露出的覆土。
 for(let [u,v,a,n] of [[28.37,100.119,.124,9],[35.351,100.588,.634,5],[31.818,116.7,-.329,6],[47.631,113.338,2.828,6]]){
  for(let j=0;j<n;j++){
   const t=.904*j,h=.784+.414*cos(t*1.729),x=u+sin(a)*t,z=v-cos(a)*t
   if(u<29&&abs(z-99.3)<.682)continue
   const near=u>35&&u<36
   bush(x,z,(.832+h)*(near?.624:1.051),j%3?0x659241:0x486533)
   for(let k of duo)B(x+.542*k,z+.353,0,.109,.163,h*.521,0x88704b,38,.4,j)
  }
 }
 for(let [x,z,h] of [[25.143,94.105,11.8],[33.307,88.315,10.948],[48.669,95.692,9.226]])tree(x,z,h,.491,{trunk:.563,crown:1.061})
 for(let [x,z,h] of [[39.604,100.213,.274],[41.649,100.61,.216]]){
  B(x,z,.038,1.853,1.113,h-.034,0x7c7469,stone)
  B(x,z,h,1.651,.996,.103,0x807e76,6)
  for(let j of [-1,0,1]){
   const u=x+j*.524
   B(u,z,h+.1,.511,.932,.031,0x9b9890,stone)
   for(let s of duo)B(u,z+.262*s,h+.126,.119,.037,.013,0x575954,6)
  }
 }
 for(let j=0;j<7;j++){
  const x=36.052+.217*sin(j*2.9)
  B(x,97.134+j*.589,.009,.43+.163*cos(j),.746,.3+.129*sin(j*2.02),j%2?0xa59480:0x8b7968,stone,0,sin(j)*.321)
 }
}

// 图书馆的玻璃按实际立柱、楼层和横梃分格。窗内浅帘、暗槛与顶灯的投影
// 随同一排开间变化，玻璃只接收这一格的亮度和树影，不通片点亮。
function yReadingBay(x,z,y,w,h,n,key,kind=0){
 const color=[0x294043,0x2c444e,0x364648,0x25363c][kind]
 const frame=kind===2?0x454748:0x354042,band=kind===2?.494:kind===1?.713:.776
 const pitch=w/n,low=y+.043,lit=kind===2?.069:.119
 for(let i=0;i<n;i++){
  const u=x+(i-(n-1)*.5)*pitch
  const k=floor(i/(n>9?3:2))+key,p=landNoise(k,227,key),open=p>.317
  const t=open?(kind===2?.494:.468)+lit*landNoise(k,817,key):kind===2?.332:.257
  B(u,z,low,pitch+.004,.099,h-.042,color,121,t+.039*landNoise(i,607,key))
  if(kind===2&&p>.441){
   const fall=.119+.236*landNoise(i,891,key)
   B(u,z+.054,low+h*(1-fall),pitch-.054,.036,h*fall-.075,0x69716c,121,t-.038)
  }
  if(kind!==3){
   const sill=h*(kind===2?.123:kind===1?.241:.182)
   B(u,z+.053,low+.065,pitch-.021,.034,sill,open?0x435256:0x364547,121,t-.126)
   if(kind!==2&&open&&landNoise(i,683,key)>.317){
    const y0=low+h*band+.138
    B(u,z+.071,y0,pitch*.64,.025,.071,0x86999a,121,.649+.033*landNoise(i,227,key))
   }
  }
  if(i>0)B(u-.5*pitch,z+.074,y,.063,.108,h,frame,6)
 }
 B(x,z+.038,y,w+.031,.186,.088,frame,6)
 B(x,z+.084,y+h*band,w+.014,.084,.071,frame,6)
 B(x,z+.058,y+h-.089,w+.027,.128,.086,frame,6)
 for(let s of duo)B(x+s*(w*.5-.014),z+.047,y,.088,.147,h,frame,6)
}

// 00:37–00:49 西面门厅。中间四扇玻璃门的深色门套与两侧幕墙拉开距离。
// 银灰长拉手旁可见校名、校区名和英文细条。金色防撞条只在左右固定扇上。
function yLibraryGlass(){
 const frame=0x303638,bronze=0x302728
 B(0,34.768,6.32,26.657,.439,18.082,0x202b31)
 for(let j=0;j<3;j++){
  const lo=6.351+j*5.805,hi=10.772+j*5.805
  for(let i=-1;i<=1;i++){
   if(j||i)yReadingBay(i*8.841,35.097,lo,8.724,hi-lo,4,100+j*7+i,2)
  }
  B(0,35.135,hi,26.478,.287,1.193,0xb0b3a5)
  B(0,35.257,hi-.083,26.576,.161,.176,frame,6)
  B(0,35.216,hi+1.179,26.547,.195,.157,frame,6)
  for(let s of duo){
   B(s*4.419,35.21,lo,.327,.369,hi-lo+1.438,0xc0bfb5)
   B(s*11.058,35.193,hi,.088,.214,1.279,0x555957,6)
  }
  if(j===2)B(0,35.166,hi+1.312,26.497,.264,.818,0x565c58,6)
 }
 B(0,35.801,11.005,8.549,1.596,.431,bronze,6)
 B(0,36.587,11.119,8.616,.129,.118,0x76655b,6)
 B(0,35.366,6.331,8.051,.356,4.761,0x1c262a)
 for(let s of duo){
  B(s*4.043,35.699,6.322,.424,1.29,4.887,bronze,6)
  B(s*8.799,35.359,7.918,8.541,.074,.109,0xc4ac81,6)
  B(s*4.611,38.891,6.288,1.056,1.086,18.329,0xf2efe8)
  B(s*4.611,38.891,6.242,1.162,1.159,.36,0xe4e0d6,stone)
  B(s*4.611,38.891,23.949,1.24,1.265,.508,0xf2efe8)
  B(s*3.38,36.197,10.961,.461,.258,.073,0xe8dfc5,bulb,.324)
  B(s*1.923,35.776,6.342,.087,.151,4.678,frame,6)
  B(s*1.936,35.885,10.807,.406,.171,.143,0x222728,6)
  B(s*1.971,35.989,10.845,.068,.051,.039,0x9a7361,6)
  for(let j=0;j<2;j++){
   const u=s*(.96+1.915*j),open=s<0&&j===0
   B(u,35.671,9.756,1.881,.099,1.294,0x283638,121,.344)
   B(u,35.766,9.714,1.913,.147,.089,frame,6)
   B(u,35.764,6.352,1.899,.257,.052,0x787575,6)
   const angle=open?.594:0
   // 中间一扇向外推开，铰边留在原门框。门后仅做反光底板。
   if(open){
    B(u,35.552,6.382,1.849,.085,3.35,0x1c292c,121,.346)
    B(u,35.611,6.392,1.782,.053,.263,0x3c4344,6)
   }
   at(open?u+.943*(cos(angle)-1):u,open?35.826+.943*sin(angle):35.826,-angle,()=>{
    B(0,0,6.394,1.86,.072,3.343,j?0x384747:0x314046,121,.443+.043*j+.014*s)
    for(let k of duo)B(k*.925,.001,6.385,.027,.088,3.349,0x354045,6)
    B(0,.038,7.709,1.859,.053,.214,0x97263d,6)
    B(0,.044,7.596,1.859,.047,.113,0x252526,6)
    lettering(-.461,.076,7.814,'苏州大学',.719,.182,0xf3eadc,false,false,true)
    lettering(.421,.076,7.814,'阳澄湖校区',.742,.148,0xf7eadc)
    lettering(0,.076,7.652,'SOOCHOW UNIVERSITY',1.674,.096,0xebe3dc)
    const p=-s*.782
    B(p,.172,7.059,.054,.068,1.844,0xb4b4aa,6)
    B(p,.022,7.085,.052,.052,1.751,0x756b60)
    for(let y of [7.242,8.715])B(p,.126,y,.072,.181,.066,0x827461,6)
    if(j){
     B(.163*s,.075,8.103,.451,.037,.759,0x877857)
     for(let t of [8.231,8.348,8.595])B(.165*s,.102,t,.33,.024,.024,0xc3b99f)
    }
   })
  }
 }
 B(.007,35.677,9.777,.089,.141,1.262,frame,6)
}

// 临荷塘的弧形阅览室。外面靠转角的一段是白墙包着窄窗，通透的四层窗列
// 从白墙尽头才开始。内圈的窗面朝里，弦长和格数随内径减小。
function yLibraryArc(inner){
 const radius=inner?26.378:39.872
 const from=inner?PI/6:13*PI/36,count=inner?17:23
 const da=(PI-from)/count
 const w=2*radius*Math.tan(da*.5)
 for(let i=0;i<count;i++){
  const a=H+from+(i+.5)*da
  at(sin(a)*radius,-8+cos(a)*radius,a+(inner?PI:0),()=>{
   for(let j=0;j<4;j++){
    const lo=j?7.424+(j-1)*5.8:.943,hi=6.056+j*5.8
    const key=411+j*85+floor(i*.414)+(inner?270:0)
    yReadingBay(0,.049,lo,w-.022,hi-lo,2,key,inner?0:1)
   }
  })
 }
}

// 01:01.1 广场往西，在长花带前有一个低矮的白色合影牌，右端三道彩箭头。
// 矮牌朝图书馆，取景只有背面时不显示倒字。底下的小字不够清楚。
function yLawnLetters(){
 const red=0x9f2342,white=0xeeeadf
 at(-62.864,-6,H,()=>{
  B(-.072,.001,.044,3.151,.314,.164,0xbbb9b2)
  B(-.411,.009,.195,2.442,.175,.561,white,6)
  B(-.209,.013,.729,2.012,.172,.099,white,6)
  for(let i=0;i<5;i++)B(-1.792+.134*i,.013,.168,.137,.181,.162+i*.122,white)
  B(-.75,.116,.242,1.856,.027,.038,0x7b6175,6)
  for(let j=0;j<4;j++){
   const x=.829+j*.217,col=[0xc27465,0x254880,0xafaeba,0xd48353][j]
   for(let i=0;i<13;i++){
    const u=abs(i-6)
    B(x+.034*(6-u),.022,.103+i*.057,.219,.181,.058,col,6)
   }
  }
  const pitch=.052
  for(let j=0;j<8;j++){
   const width=[1,3,5,7,9,9,9,7][j]
   for(let i=-(width-1)/2;i<width/2;i++){
    if(j===7&&!i)continue
    B(-.828+pitch*i,.122,.329+j*pitch,pitch+.0006,.073,pitch+.0007,red,6)
   }
  }
  B(-1.254,.113,.347,.096,.082,.416,red,6)
  lettering(.112,.146,.554,'SUDA',1.381,.461,red)
 })
}

// 00:50、27:46–27:56 白刷树干的方池在蓝棚前，方篱和四个圆池交替；
// 由台阶下行时四角看得到黑框矮灯。树池靠砖面比内侧多露一圈深色石材。
function ySquareAccents(){
 const saved=seed
 for(let x of [-62.129,-56.687]){
  const z=20.749
  yAxisBed(x,z,true,true)
  tree(x,z,7.536+(x+61)*.171,.442,{trunk:.556,crown:.812,lime:1.594})
 }
 yLawnLetters()
 for(let j=0;j<4;j++)yWalkLight(-48.924+14.702*j+(j===3?.312:0),26.771,.563)
 // 校景夜图 Y96sj1386 可见一教前两处草坪灯和草坪转角的两盏低灯。
 for(let z of [-18.454,6.543])yWalkLight(-62.911,z,.054)
 for(let x of [-70.739,-77.334,-84.397,-91.871]){
  yWalkLight(x,-21.487,.137)
  yWalkLight(x,8.516,.173)
 }
 seed=saved
}

// 片中一教东边七月的荷塘几乎连成绿毯。贴水的早叶、举水叶和盛夏
// 新叶错开出叶期。枯茎与莲蓬独立，冬季枝干残存而叶与花消退。
function yLotusLeaf(x,z,r,a,y,slant,fold,col,batch){
 const ca=cos(a),sa=sin(a),w=r*.92
 const point=(u,v)=>[x+u*sa+v*ca,y+slant*u+fold*abs(v),z+u*ca-v*sa]
 const n=t=>{
  const q=1/sqrt(1+slant*slant+t*t)
  return [(-slant*sa-t*ca)*q,q,(-slant*ca+t*sa)*q]
 }
 if(fold){
  const f=facets.uv,j=f.length
  const l=point(-r,0),h=point(r,0)
  landQuad(point(-r,-w),point(r,-w),h,l,n(-fold),col,38,batch,1,.5)
  landQuad(l,h,point(r,w),point(-r,w),n(fold),col,38,batch)
  f[j+9]=f[j+11]=.5
 }else landQuad(point(-r,-w),point(r,-w),point(r,w),point(-r,w),n(0),col,38,batch)
}

function yLotusFlower(x,z,y,a,col){
 at(x,z,a,()=>{
  const w=.861+.201*cos(z*3.286)
  B(0,0,0,.037,.037,y+.04,0x658341,39)
  B(0,0,y,.159*w,.161*w,.137,tint(col,.854),39)
  for(let k of duo){
   B(k*.119*w,0,y+.045,.093*w,.151*w,.106,col,39)
   B(0,k*.119*w,y+.053,.144*w,.091*w,.114,col,39)
   for(let m of duo)B(m*.077*w,k*.077*w,y+.119,.082*w,.123*w,.096+.037*cos(1.6*x+k*m),tint(col,1.073),39,0,k*m*.749)
  }
  B(0,0,y+.136,.086*w,.089*w,.039,0xffcf74,39)
 })
}

function yLibraryLotus(){
 const shades=[0x426e3c,0x608a45,0x52853d,0x729d47,0x95ad59,0x4f803b,0x679e4f,0x49743e,0x799c4a]
 const colors=[0xf6d3ca,0xf3afbd,0xeca4ad,0xf3ccca,0xffe6df]
 // 在错列水网中用不规则簇团留出水隙。南侧木栈道内的三小格单独布置，
 // 让台基、石压顶与新叶之间留出水线，北边沿水道收成斜角。
 const step=mobile?1.103:.959
 for(let i=0;i*step<107.603;i++){
  for(let j=0;j*step<70.207;j++){
   const hash=k=>landNoise(i,j,708+k)
   const x=-43.721+step*(i+.74*(hash(0)-.5)+.414*(j%2))
   const z=-107.633+step*(j+.737*(hash(1)-.5))
   if(x< -43.586||x>61.157||z< -107.637||z> -37.616)continue
   if(hypot(max(0,abs(x-10.63)-49.198),max(0,abs(z+72.704)-30.022))>4.753)continue
   const pocket=z> -41.331&&x<2.759&&x> -37.367&&abs(x+24)>2.573&&abs(x+8)>2.573
   if(!pocket){
    if(z> -46.691||x>2.11&&z> -55.931+max(0,13.301-x)*.342)continue
    if(x>15.77&&z> -56.921||x>41.2+(z+108)*1.061)continue
   }
   const band=.48*sin(.259*x+.103*z)+.31*cos(.376*z-.156*x)+.21*cos(.646*z-.389*x)
   if(hash(2)<.044-.098*band+max(0,(x-42)*.007)+(pocket?.087:0))continue
   const v=hash(3)+band*.071,batch=v<.233?-1:v<.647?-2:-3
   const radius=min(.921,step*(.529+.321*hash(4)+.043*band))
   const near=pocket||x< -36.39||z> -63.952||z< -101
   const a=hash(5)*TAU
   const y=batch===-1?.049+.057*hash(6):.213+.58*hash(6)+.099*band
   const col=shades[floor(hash(7)*shades.length)]
   const tilt=(hash(8)-.5)*min(y*1.611,.703)
   const fold=near&&hash(9)>.251?.075+.206*hash(10):0
   yLotusLeaf(x,z,radius,a,y,tilt,fold,col,batch)
   if(batch!==-1){
    const dry=batch===-2&&hash(11)<.173
    if(dry){
     overheadBar(x+.213*cos(a),z+.216*sin(a),-.042,x,z,y-.018,.027,0x76633c)
     if(hash(12)<.374)B(x,z,y-.09,.117,.099,.058,0x6a562e,0,0,a)
    }else B(x,z,-.033,.024,.024,y+.022,0x586e39,batch===-3?39:38,1.75)
   }
   if(hash(13)<(pocket?.036:.067))yLotusFlower(x+.221*cos(a),z-.221*sin(a),max(.736,y+.192)+.262*hash(14),a,colors[floor(hash(15)*colors.length)])
  }
 }
}

// 实拍 01:35–01:41，广场北缘黑色池壁，三条窄木道从石条间穿进去。
// 横木护边在每个岔口断开，行人能从任一条窄道踏上横道。
function yLibraryJetty(){
 const west=-41.551,east=3.933,north=-45.553,south=-42.447
 const mid=(p,q)=>(p+q)/2
 const pier=[-40,-24,-8]
 const boards=[0x884136,0x8b463a,0x813e34,0x874337,0x924a3e,0x85433b,0x8e4337]
 const wood=0x502f28,pile=0x3e2724
 function plank(x,z,angle,len,w){
  at(x,z,angle,()=>{
   const n=round(len/.318),step=len/n
   B(0,0,.007,len,w,.089,0x4d2f26,6)
   for(let i=0;i<n;i++){
    const u=(i+.5-n*.5)*step
    B(u,0,.086,step-.014,w,.117,boards[floor(landNoise(i,45,84)*boards.length)],6)
    if(i%3===0&&!mobile)for(let s of duo)
     B(u,.373*w*s,.201,.042,.043,.012,0x625353,6)
   }
  })
 }
 function rail(x,z,a,len){
  at(x,z,a,()=>{
   const m=round(len/1.602),h=len/m
   B(0,0,.571,len+.132,.175,.102,wood,6)
   for(let i=0;i<=m;i++){
    const w=(i-m*.5)*h
    B(w,0,.182,.121,.134,.393,pile,6)
    B(w,0,.526,.133,.149,.061,0x321f1b,6)
    if(!mobile)B(w,0,.672,.045,.044,.014,0x87725d,6)
   }
  })
 }
 function coping(x,z,a,len){
  at(x,z,a,()=>{
   B(0,0,-.021,len,.418,.492,0x414049,stone,-.691)
   const n=ceil(len/1.52),m=len/n
   for(let j=0;j<n;j++)B((j+.5-n*.5)*m,0,.47,m-.013,.512,.124,0xadaea6,stone,-.718)
   B(0,0,.419,len,.438,.059,0x282730,6)
  })
 }
 plank(mid(west,east),-44,0,east-west,south-north)
 rail(mid(west+.106,east-.167),north+.099,0,east-west-.273)
 rail(west+.106,mid(north+.252,south),H,south-north-.252)
 for(let [i,x] of pier.entries()){
  plank(x,mid(south,-36.124),H,-36.124-south,3.102)
  const hi=(pier[i+1]??5.484)-1.551
  rail(mid(x+1.48,hi-.137),south-.113,0,hi-x-1.617)
  for(let s of duo)rail(x+s*1.457,mid(south+.032,-36.248),H,-36.28-south)
  const lo=x+1.622
  coping(mid(lo,hi),-36.306,0,hi-lo)
  coping(lo+.257,-37.285,H,1.437)
  coping(hi-.265,-37.285,H,1.437)
 }
 coping(-42.968,-36.306,0,2.698)
 coping(-41.88,-37.285,H,1.437)
}

function yLibraryWarning(){
 // 蓝色水深提示、三角图样和夹柱背板。下方小图签在原片中已看不清。
 at(-43.561,-31.746,.032,()=>{
  const metal=0xb1b4ac
  B(0,-.053,.127,.087,.083,2.964,0x717a75,6)
  B(.029,-.021,.127,.039,.046,2.878,metal,6)
  for(let y of [2.309,2.893])B(0,-.089,y,.39,.059,.087,0x838a89,6)
  B(0,0,2.021,1.415,.066,1.134,0xb3c1bc,6)
  B(0,.043,2.058,1.352,.027,1.064,0x196597,6)
  for(let i=0;i<12;i++){
   const w=.472-.037*i
   B(-.343,.067,2.535+.033*i,w,.021,.033,0x1f2528,6)
   if(i<9)B(-.343,.083,2.587+.033*i,w-.115,.017,.033,0xf3c447,6)
  }
  B(-.343,.091,2.695,.046,.023,.106,0x2c3030)
  B(-.343,.091,2.627,.047,.024,.042,0x2c3030)
  B(-.343,.054,2.317,.392,.025,.124,0xe1e0cb)
  lettering(.249,.083,2.774,'水深危险',.734,.152,0xe3f5f3)
  lettering(.249,.083,2.438,'请勿靠近',.734,.152,0xe3f5f3)
 })
}

function yWestCorner(){
 const saved=seed
 // 石铺路口两侧的花池。临水一边是黑色条石，面对一教白框的另一边是矮篱。
 const n0=-49.438,n1=-42.646,cx=(n0+n1)/2
 B(cx,-31.629,.026,n1-n0,1.404,.283,0x43444a,stone,-.696)
 B(cx,-31.635,.299,n1-n0+.109,1.49,.116,0xbdbcb1,stone,-.764)
 B(cx,-31.634,.398,n1-n0-.383,1.011,.073,0x665137,10)
 for(let j=0;j<12;j++){
  const x=n0+.536+j*.52
  B(x,-31.55+.05*sin(j),.46,.566,.887+.055*cos(j*2),.52+.081*sin(j),j%3===1?0x586833:0x4f642c,pine,0,.076*cos(j))
  at(x,-31.488,.26*sin(j),()=>bush(0,0,.671,j%3?0x668237:0x7f8a4b),.586)
  if(j>7)continue
  const h=1.184+1.004*abs(sin(j*.471))
  const a=.185*cos(2.11*j),v=-31.733+.046*sin(7*j)
  B(x,v,.645,.747,.687,h,0x2d5228,pine,0,a)
  for(let k=0;k<=2;k++)at(x+.074*cos(j+k),v+.052*sin(3*j+k),k+a,()=>{
   bush(0,0,.981+.314*sin(3.746*j+k),[0x3f6332,0x416a2b,0x5a7b37][k])
  },.75+(h+.417)*k/3)
 }
 yLibraryWarning()
 const x0=-78.381,x1=-60.23,z0=-35.966,z1=-31.132
 rect((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,'#8e9653')
 for(let [x,z,h,g] of [[-74.96,-33.46,7.779,.344],[-66.744,-33.551,9.419,.429],[-62.361,-34.016,4.628,.47]]){
  yStudyTree(x,z,h,g,h>6?1.657:1.138)
  B(x,z,.093,.796,.788,.177,0x674929,10)
 }
 yTwinLamp(-61.851,-32.298,-.653,.217)
 for(let [x,z] of [[-69.74,-31.588],[-77.499,-31.641]])yWalkLight(x,z,.164)
 for(let i=0;i<24;i++){
  const u=lerp(x0+.421,x1-.42,i/23)
  if(abs(u+69.74)<.512||abs(u+77.499)<.601)continue
  B(u,-31.658+.048*sin(3.15*i),.138,.824,.897,.82,0x485628,pine,0,.051*sin(i*7.113))
  B(u,-31.658,.942,.767,.846,.124+.073*sin(i*2),i%3?0x52662c:0x5d763d,pine,0,.049*i)
  for(let t of duo)B(u+.189*t,-31.221+.044*sin(i),.355,.339,.189,.489+.121*sin(i*t),t>0?0x4f5c2e:0x485b2b,pine,0,.096*t)
 }
 for(let i=0;i<5;i++){
  B(-60.692,-32.46-i*.772,.128,.818,.878,.818,0x465e2a,pine)
  B(-60.692,-32.46-i*.772,.932,.792,.809,.132+.056*sin(i),0x576c37,pine)
 }
 seed=saved
}

// 02:13 蓝色的“第一教学楼A”，03:23 可见同一面的另一块蓝牌。
// 黑色庭院灯是两盏方笼、四道中横格，檐口和灯座的尺度小于车行道灯。
function yStudyLantern(x,z,a=0){
 at(x,z,a,()=>{
  const iron=0x282930,dark=0x33333d
  B(0,0,.038,.376,.371,.283,iron,6)
  B(0,0,.322,.229,.221,1.122,dark,6)
  B(0,0,1.424,.257,.25,.076,iron,6)
  B(0,0,1.491,.131,.132,3.668,iron,6)
  B(0,0,4.905,1.426,.093,.112,iron,6)
  for(let s of duo){
   at(s*.668,0,0,()=>{
    B(0,0,4.689,.077,.08,.251,iron,6)
    B(0,0,4.386,.643,.612,.083,iron,6)
    for(let i=0;i<4;i++){
     const w=.609-.118*i
     B(0,0,4.459+i*.066,w,w*.951,.068,i?dark:iron,6)
    }
    B(0,0,3.816,.485,.463,.58,0xf2e8c7,bulb,.376)
    B(0,0,3.734,.587,.555,.094,iron,6)
    B(0,0,3.721,.376,.351,.019,0xafa88f,6)
    for(let p of duo){
     for(let q of duo)B(.24*p,.226*q,3.803,.044,.043,.587,iron,6)
     for(let j=0;j<4;j++){
      const t=3.938+.101*j
      B(0,.235*p,t,.518,.037,.024,dark,6)
      if(!mobile)B(.245*p,0,t,.04,.472,.025,dark,6)
     }
    }
   })
  }
  lamps.push([X,Y+4.031,Z,3.421])
 })
}

function yAnnexShrubs(z,s,idx){
 // 窗前麦冬、窄叶、珠状灌木和小乔木叠起来。钢栏留在廊柱内侧。
 const z0=z+s*4.302,x=-59.393
 B(x,z0,.041,1.409,5.433,.157,0x795f40,10)
 B(x+.681,z0,.064,.087,5.477,.168,0x8b8879,stone)
 for(let flip of duo)B(x,z0+2.705*flip,.079,1.371,.095,.143,0x827d72,stone)
 for(let i=0;i<9;i++){
  const u=x-.296+.28*sin((i+1)*z),v=z0+(i-4)*.584
  at(u,v,i,()=>bush(0,0,1.036+.144*sin(i+idx),i%2?0x566e34:0x657d3c),.171)
  if(i%3===1){
   const top=2.341+.277*sin(i*z+idx)
   for(let j of duo){
    const d=.258*j
    overheadBar(u,v,.297,u+d,v+.193*j,top-.019,.081,0x67472d)
    at(u+d,v+.193*j,j,()=>bush(0,0,1.231+.124*cos(i*j),j>0?0x436b35:0x467134),top-.39)
   }
   at(u+.138,v+.086,0,()=>bush(0,0,1.066,0x527f3e),top+.013)
  }
 }
 for(let j=0;j<2;j++){
  const v=z+s*(7.071+j*.617)
  const u=x-.155-(j>1?.271:0)
  at(u,v,j*.134,()=>bush(0,0,.915,j%2?0x617642:0x718241),.069)
 }
 for(let j=-2;j<=2;j++){
  B(-63.353,z0-.943*s+j*.531,.28,.06,.067,1.123,0x868781,6)
 }
 for(let y of [.701,1.397])B(-63.353,z0-.943*s,y,.061,2.155,.059,0xb1b2a8,6)
 yStudyLantern(-58.374,z+s*6.733,.436*s)
 // 02:29 和 03:19 两处镂花窨井盖，侧路口另有细沟篦。
 const gx=-57.169,gz=z+s*6.511
 B(gx,gz,.101,1.042,1.031,.057,0x766550,6)
 B(gx,gz,.154,.98,.964,.024,0x9b886b,6)
 B(gx,gz,.176,.776,.783,.014,0x867356,6)
 for(let j=-2;j<=2;j++)for(let p of duo)B(gx+j*.131,gz+p*.214,.184,.038,.186,.016,0xa88b67,6)
 B(gx,gz,.186,.311,.164,.024,0x698683,6)
 for(let t of duo)B(gx+t*.106,gz,.203,.051,.104,.017,0xb3bda0)
}

function yFirstGarden(){
 const saved=seed
 for(let [idx,z] of [-109.75,-76,-42.25].entries()){
  for(let s of duo)yAnnexShrubs(z,s,idx)
 }
 // 最南端种树的方池、正对两座门廊的树和北头的落针乔木。直路不铺树池。
 for(let z of [-38.341,-46.723,-71.716,-79.732,-104.386,-110.002])yPondSquare(z> -40?-49.257:-49.595,z,z> -92?8.827:10.829,z< -92)
 for(let x of [-42.163,-37.315])yPondSquare(x,-111.178,11.191,true)
 // 02:30 的蓝色水边提示牌位于两排树之间，背后是垂枝，朝向一教。
 at(-47.913,-76.462,-H,()=>{
  B(0,0,.158,.069,.069,2.604,0x788380,6)
  B(0,.024,1.959,1.276,.073,.922,0x789695,6)
  B(0,.066,1.991,1.211,.032,.863,0x207790,6)
  lettering(0,.102,2.542,'水深危险',1.047,.188,0xe6edda)
  lettering(0,.102,2.232,'请勿靠近',1.047,.188,0xe6edda)
 })
 seed=saved
}

function yPondPine(x,z,h){
 // 03:21–03:26 北端松树的主干比香樟高，枝托一层一层向外伸。
 tree(x,z,h,.155,{trunk:.511,crown:.711,evergreen:true,shape:g=>{
  const bark=0x6b4c36
  B(x,z,.452,.404,.398,h*.56,bark,113,-1)
  B(x,z,h*.56,.285,.289,h*.311,0x73533b,113,-1)
  for(let j=0;j<10;j++){
   const a=2.398*j+x,b=(.387+j*.049)*h,r=h*(.228-j*.0116)
   const u=x+r*sin(a),v=z+r*cos(a)
   overheadBar(x,z,b,u,v,b+.537,.146-.006*j,bark)
   const p=boxes.length
   for(let t of [-1,0,1]){
    const q=a+t*.428,d=r*(t?.691:.874)
    B(x+d*sin(q),z+d*cos(q),b+.338,r*.797,r*.817,.943+.216*cos(q),t===0?0x396035:0x466834,2,0,q)
    B(x+d*sin(q),z+d*cos(q),b+1.137,r*.611,r*.659,.563+.11*sin(q),0x51723a,2,0,q)
   }
   crownTips(g,p,[u,v,b+.54])
  }
  B(x,z,h*.821,1.814,1.756,h*.129,0x4a6c36,2)
  B(x,z,h*.929,1.141,1.072,h*.094,0x58733b,2)
 }})
}

// 19:31 贴树的黑色方灯杆，白色反光带位于中段。灯顶的小斜板朝车道伸出。
function yHalfLamp(x,z,a){
 at(x,z,a,()=>{
  const dark=0x28282d
  B(0,0,-.068,.296,.309,.236,0x63645f,stone)
  B(0,0,.154,.222,.214,.08,0x393c40,6)
  B(0,0,.226,.141,.143,3.428,dark,6)
  B(0,0,.963,.147,.149,1.723,0xd9d7c9,6)
  for(let t of duo){
   B(.104*t,0,2.823,.049,.178,.585,dark,6)
   B(0,.092*t,2.842,.157,.052,.332,dark,6)
   B(.095*t,0,3.662,.052,.17,.183,0x36383a,6)
   B(.073*t,.207,3.821,.043,.387,.057,dark,6)
  }
  B(0,.054,3.73,.23,.229,.113,dark,6)
  for(let i=0;i<5;i++){
   B(0,.187+.114*i,3.865+.03*i,.418,.137,.057,0x40474c,6)
   B(0,.189+.114*i,3.891+.03*i,.362,.119,.046,0x354358,6)
   B(0,.183+.114*i,3.846+.03*i,.286,.118,.036,0xeae2bf,bulb,.461)
  }
  lamps.push([X+.419*sin(A),Y+3.797,Z+.419*cos(A),3.106])
 })
}
function yCourtBall(x,z,r,c,i){
 // 西侧球篱下部收脚，上部略压平。枝端透出零星红褐色。
 const t=.036+.213*r
 B(x,z,-.03,.114,.119,t+.161,0x5d3f29,6)
 for(let j=0;j<4;j++){
  const w=[1.473,1.783,1.486,.988][j]*r
  const col=tint(c,.774+.064*j)
  for(let a of [0,.729])B(x,z,t+j*.314*r,w,w*.892,r*.344,col,2,0,a+i*.269)
 }
 if(!mobile)for(let j=0;j<18;j++){
  const a=j*2.372+i*.752,q=.176+.483*(j%5)*.5
  const p=r*(.587+.257*cos((q-.552)*2.923))
  B(x+p*cos(a),z+p*sin(a),t+r*q,.321*r,.347*r,r*.25,tint(j%8===7?0x7c5b35:c,.806+.274*abs(sin(i-a))),2,0,a)
 }
}
function yCourtsRoadTrees(){
 // 19:17–19:31。成排行道树在草坪侧，通往白房子的岔路没有贯穿的树列。
 const pair=[.176,.294,.61]
 for(let x of [18.147,26.05,50.271,56.942,68.771,80.669]){
  tree(x+vary(-.7,.7),179.904+vary(-.67,.67),9.714*vary(.79,1.13),pick(pair)+ran()*.03,{lime:1.279,crown:.829,trunk:.731})
 }
 for(let i=0;i<=6;i++){
  const x=lerp(22,83,i/6)+(i===1?-3.584:0)
  tree(x+vary(-.7,.7),238.58+vary(-.67,.67),9.4*vary(.79,1.13),pick([.121,.323,.278])+ran()*.03,{trunk:.792,crown:.744})
 }
}
function ySouthBasketballEdge(){
 const saved=seed
 // 19:33 入口四枚挡车球分两组，居中保留通行宽度。靠球场的两盏路灯退到石凳后方。
 for(let x of [58.128,70.233])yHalfLamp(x,180.788,0)
 for(let x of [40.782,60.728])yHalfLamp(x,189.171,PI)
 for(let dz of [-2.61,-1.846,1.853,3.296])yStoneBall(65.173,185+dz,.056)
 for(let [a,b] of [[190.018,212.198],[217.625,236.668]]){
  hedge(22.347,a,22.347,b,2.039,1.982,0x475b31)
  hedge(21.155,a+.229,21.155,b-.081,1.429,1.253,0x5e7837)
 }
 for(let i=-5;i<=5;i++){
  if(!i)continue
  const z=213.613+i*4.036
  yCourtBall(24.759+.101*cos(i),z,.985+.094*sin(i*2.133),i===3||i===-5?0x6f693a:0x617330,i)
  if(i%2===0)yStudyTree(19.133,z+.847,7.326+.715*sin(i*2.138),.235+.068*sin(i),1.108)
 }
 yCourtBall(24.811,189.757,.991,0x695b32,7)
 yCourtBall(24.994,234.907,.946,0x667338,9)
 // 长条草坪散栽的灌木和高树没有伸进篮球场。通往白房的路远处看上去较窄。
 yStudyTree(57.264,201.018,8.112,.308,0)
 yStudyTree(71.145,215.184,9.336,.476,0)
 yStudyTree(62.81,222.366,6.524,.49,0)
 yStudyTree(66.596,220.628,7.431,.361,0)
 yStudyTree(86.255,190.215,9.053,.49,1.07)
 for(let [x,z,h,c] of [[76.819,190.658,4.517,.313],[72.667,193.011,2.913,.248],[69.41,207.921,3.247,.24],[61.582,226.048,3.438,.281],[60.706,224.038,3.917,.24],[67.075,228.633,3.52,.282],[71.694,201.221,2.705,.498]]){
  tree(x,z,h,c,{trunk:.706,crown:1.189})
  bush(x-.289,z+.249,h*.337,0x506832)
  bush(x+.313,z-.134,h*.319,0x617e39)
 }
 for(let i=0;i<12;i++){
  const x=87.039+.362*sin(i*2.118),z=193.328+3.688*i
  yCourtBall(x,z,.754+.213*sin(i),i%3?0x704236:0x5d5f35,i)
  if(i%3===1)yStudyTree(x+1.082,z-1.28,8.521+1.287*sin(i),.224+.072*sin(1.639*i),1.37)
 }
 // 裂痕贴合水泥便道的路拱。窄细分叉错开贯通板缝，避免一串黑色长方形。
 for(let [x,z,s] of [[82.715,188.81,.724],[80.575,193.084,-.437],[81.817,197.12,.394],[81.164,220.441,-.744]]){
  const p=[[0,0],[-.199,.516],[-.163,1.025],[-.517,1.46],[-.669,2.21],[-.995,2.476],[-.784,2.746],[-.918,3.05],[-1.092,3.671]]
  const stroke=(q,w)=>roadStripe(q.map(([u,v])=>[x+u*s,z+v]),w,0x70695e,null,false)
  stroke(p,.021)
  stroke([[p[5][0],2.476],[-1.112,2.319],[-1.277,2.211],[-1.663,1.777]],.016)
  stroke([p[2],[.084,1.163],[.248,1.407],[.483,1.501]],.015)
 }
 seed=saved
}

// 20:15–20:31。南区公寓东口的两根空心格构柱、方格铁丝网和伸到车道上方的路灯。
function yDormGardenGate(){
 const saved=seed,z0=190.891
 function truss(x,t){
  at(x,z0,0,()=>{
   const lime=0x999b69,rust=0x774938,bar=0x838a5d
   for(let s of duo)for(let u of duo){
    const x=.229*s,z=.229*u
    B(x,z,.026,.058,.058,2.391,lime,6)
    B(x,z,.064,.103,.103,.111,0x696856,6)
    B(x,z,2.204,.064,.064,.284,u===t?rust:bar,6)
   }
   for(let j=0;j<5;j++){
    const y=.142+.567*j
    for(let s of duo){
     B(0,.229*s,y,.523,.066,.048,j===4?rust:bar,6)
     B(.229*s,0,y,.059,.519,.051,j===4?rust:lime,6)
     if(j===4)continue
     for(let k of duo){
      overheadBar(.217*k,.217*s,y+.041,-.217*k,.217*s,y+.588,.037,j===3&&s===1?0x9c6446:lime)
      overheadBar(.228*s,.218*k,y+.041,.228*s,-.218*k,y+.588,.039,bar)
     }
    }
    B(-t*.229,-.212,y+.017,.071,.119,.091,j%2?0x98674a:0x825b4b,6)
   }
  })
 }
 function wire(x,z,u,v,h=2.37){
  const L=hypot(x-u,z-v),n=ceil(L/2.671),w=L/n
  at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>{
   const green=0x396647
   B(0,0,.042,L,.115,.079,green,6)
   B(0,0,h-.104,L,.085,.064,green,6)
   B(0,0,1.131,L,.063,.042,green,6)
   for(let i=0;i<=n;i++){
    const x=(i-n*.5)*w
    B(x,0,-.028,.082,.082,h,green,6)
    B(x,0,h-.112,.099,.096,.073,0x567451,6)
    if(i<n)B(x+w*.5,0,.112,w-.036,.043,h-.215,0x325740,35,-.85)
   }
  })
 }
 for(let s of duo)truss(14+s*2.897,s)
 wire(17.165,z0,21.997,z0)
 wire(21.997,z0,21.997,211.502)
 wire(10.817,z0,6.441,z0)
 wire(6.441,z0,4.698,189.313)
 wire(4.698,189.313,-17.113,189.313,2.263)
 wire(21.997,217.878,21.997,235.934)
 // 白色短管靠着路沿停放，格构门柱之间保持敞开。顶部有一圈旧漆和暗色端口。
 for(let x of [16.06,19.518]){
  B(x,188.041,.011,.078,1.083,.064,0xd6d2c4,6)
  B(x,188.041,.051,.072,.076,.536,0xe6e3d7,6)
 }
 B(17.786,188.047,.546,3.827,.116,.116,0xe5e2d8,6)
 for(let s of duo){
  const x=17.786+s*1.916
  B(x,188.047,.537,.027,.132,.138,0xd1d3c8,6)
  B(x+s*.014,188.047,.557,.012,.091,.092,0x4a4943,6)
 }
 // 黑色长臂挑杆，带两个短朝向的探头。矮杆位于门柱后的树丛旁。
 at(22.318,188.969,0,()=>{
  B(0,0,-.042,.317,.304,.303,0x4b4d4e,6)
  B(0,0,.222,.161,.169,5.285,0x414447,6)
  B(0,-2.019,5.263,.09,4.18,.095,0x373f43,6)
  overheadBar(0,-.044,4.663,0,-1.248,5.301,.076,0x494e50)
  B(0,-4.061,5.329,.083,.094,.248,0x303638,6)
  for(let q of duo){
   B(.194*q,-4.053,5.495,.422,.144,.151,0xd8d6ca,6)
   B(.399*q,-4.053,5.519,.033,.11,.109,0x343e43,6)
  }
 })
 at(10.098,194.682,0,()=>{
  B(0,0,.016,.104,.119,2.918,0x343c43,6)
  B(.351,0,2.831,.826,.11,.057,0x343e46,6)
  B(.715,0,2.867,.176,.314,.124,0xcdd0cb,6)
  B(.718,-.152,2.888,.134,.067,.099,0x3c4846,6)
 })
 yHalfLamp(10.24,189.123,PI)
 yHalfLamp(-13.173,188.932,PI)
 yHalfLamp(-44.138,188.59,PI)
 // 白房西面的绿网被小乔木和冬青半遮住。镜头内约能辨出两层修剪过的树篱。
 for(let [x,u,z,w,h] of [[-66.451,-45.312,188.714,.694,1.347],[-42.991,-20.88,188.714,.681,1.335],
  [-18.886,-16.391,188.806,.812,1.189],[-12.328,-1.443,188.852,.83,1.304],[-.611,7.221,190.326,1.583,1.477]]){
  hedge(x,z,u,z,w,h,0x526330)
 }
 hedge(17.614,190.495,21.174,190.493,1.406,1.982,0x536036)
 hedge(6.411,192.058,6.411,197.064,1.848,1.045,0x4d6538)
 hedge(7.945,202.341,7.945,209.84,1.824,1.323,0x507431)
 for(let [x,z,r] of [[19.972,189.635,.863],[18.093,189.744,.728],[8.092,190.449,.927],[6.468,188.919,.721],[3.717,188.987,.837],
   [8.485,197.146,.756],[9.63,202.871,.81],[9.419,205.332,.696]])yCourtBall(x,z,r,0x657336,round(z))
 for(let [x,z,h] of [[7.237,193.486,5.84],[8.773,195.042,5.447],[1.359,190.381,5.617],[-2.37,190.561,6.165],[2.643,208.37,8.963]]){
  yStudyTree(x,z,h,.302,0)
  bush(x+.087,z+.481,1.293,0x496a39)
 }
 seed=saved
}

function ySafetyBanner(x,z,w,a,word){
 at(x,z,a,()=>{
  const p=w/word.length
  for(let i=0;i<word.length;i++){
   const u=p*(i+.5-word.length*.5),y=2.017-.122*(1-(2*u/w)**2)
   B(u,0,y-.525,p+.001,.051,1.059,0xb12844,6)
   B(u,0,y-.485,p+.004,.062,.036,0xca5163,6)
   B(u,0,y+.451,p+.004,.062,.043,0xd54a60,6)
   lettering(u,.051,y,word[i],p*.858,min(.526,p*.86),0xf4e8d7)
  }
  for(let sign of duo){
   const u=sign*(w*.5+.033)
   B(u,0,1.436,.036,.075,1.115,0xaf916d,6)
   for(let h of [1.563,2.413])B(u+sign*.149,0,h,.312,.038,.041,0xf6d2a3,6)
  }
 })
}

// 22:07–22:14。蓝色箱体有窄斜顶和朝车棚的两块浅色纸面，近景中看不清原字。
function ySouthInformationBox(x,z){
 at(x,z,-H,()=>{
  const blue=0x20569a,paper=0xbcc8d4
  B(0,0,.029,1.199,1.188,.181,0x625f58,stone)
  B(0,0,.191,1.124,1.068,1.887,blue,6)
  for(let j=0;j<4;j++){
   B(0,0,2.063+.046*j,1.239-.301*j,1.167,.058,j===0?0x1d4775:0x205697,6)
  }
  for(let s of duo){
   const h=s<0?.661:1.564
   B(0,.532,h-.421,.886,.029,.832,paper,6)
   B(0,.547,h+.253,.643,.012,.052,0x6886a0,6)
   for(let k=0;k<6;k++)B(-.027,.55,h+.17-.093*k,.694+.069*cos(k),.016,.017,0x9aacc1,6)
  }
 },.138)
}
function ySago(x,z,h,r,i){
 const u=x+.189*cos(i),v=z+.166*sin(i)
 B(x,z,-.064,.37,.38,.312,0x574736,6)
 overheadBar(x,z,.167,u,v,h,.302,0x453220)
 for(let j=0;j<8;j++){
  const f=.082+.114*j,w=.332+.054*cos(3.814*j)+.047*j/8
  B(lerp(x,u,f),lerp(z,v,f),h*f,w,w,h*.109,0x664735,6,0,j*.522)
 }
 for(let j=0;j<14;j++){
  const a=j*TAU/14+i*.719,l=r*(j%2?.736:.904)+.144*sin(i+j*4.715)
  const c=cos(a),s=sin(a),rise=(j%2?.689:.491)+.127*sin(1.223*j)
  const tone=[0x395731,0x344f2e,0x385436,0x486633][(j+i)%4]
  function p(t,side=0){
   return [u+l*t*c-s*side,v+l*t*s+c*side,h+rise*sin(PI*t*.817)-.313*t*t+(j%2?.092:.034)]
  }
  const n=mobile?3:4
  for(let k=0;k<n;k++){
   const t=k/n
   overheadBar(...p(t),...p(t+1/n),k<2?.113:.089,tone)
   if(k>0)for(let side of duo){
    const [a,b,y]=p(t+.217,side*(.168-.069*t))
    overheadBar(...p(t),a,b,y-.066,k===3?.081:.105,(j+k)%2?tone:0x3f6139)
   }
  }
 }
 soft(x,z,r*1.736,r*1.737,0,1.14)
}
// 广场最西边是单面充电棚，米色弧面向车尾展开，和北面双挑棚之间有一道缝。
function ySouthCanopy(x,z,L,n){
 at(x,z,H,()=>{
  const ivory=0xd7cfbb,steel=0xada898,post=0xc6bfae
  for(let s of duo){
   const u=s*(L*.5-.194)
   B(u,0,-.046,.441,.421,.178,0xaaa495,stone)
   B(u,0,.116,.117,.138,3.307,post,6)
   for(let [v,p,h,r] of [[0,.211,2.641,3.177],[.211,.637,3.177,3.394],[.637,1.447,3.394,3.514],[1.447,2.868,3.514,3.661]]){
    overheadBar(u,v,h,u,p,r,.099,steel)
   }
   B(u,.127,1.079,.217,.096,.604,0x977265,6)
  }
  for(let [v,p,h,r] of [[-.241,0,3.172,3.41],[0,.517,3.41,3.466],[.517,1.731,3.466,3.606],[1.731,2.973,3.606,3.712]]){
   const pt=(u,t,k)=>{const [x,z]=dot(u,t);return [x,Y+k,z]}
   const pitch=(r-h)/(p-v),a=1/hypot(1,pitch)
   for(let t of [0,-.057]){
    const path=[pt(-L*.5,v,h+t),pt(-L*.5,p,r+t),pt(L*.5,p,r+t),pt(L*.5,v,h+t)]
    const q=t?-a:a
    if(t)path.reverse()
    landQuad(...path,[-bb*pitch*q,q,-aa*pitch*q],ivory,6)
   }
  }
  B(0,2.97,3.627,L+.073,.138,.122,steel,6)
  if(L<4){
   B(0,0,1.073,L-.31,.114,.106,0xa9a394,6)
   B(0,0,.565,L-.31,.069,.082,0xbcb49f,6)
  }
  for(let i=0;i<n;i++){
   const u=L>4?(i?2.188:-2.083):(i+.5-n*.5)*(L-.457)/n
   B(u,.087,1.067,.172,.129,.157,0x806657,6)
   B(u,.157,1.095,.117,.022,.074,0xcfccc8,6)
   parkedCycle(u,1.271+.041*sin(i*2.71),H+.073*cos(i*3.423),[0x454446,0x78383f,0x626e84,0x747675,0xd9d7c9][i%5],true)
  }
  soft(0,1.517,L,2.789,0,.875)
 },.069)
}
// 20:47–21:58。食堂南面留有整片草地，短篱隔开两段灰色板墙，石块压在铁树根旁。
function yDiningLawn(){
 const saved=seed
 rect(-164.665,178.486,36.005,6.454,'#91b252',0,.194)
 for(let j=0;j<48;j++){
  const x=-181.774+landNoise(j,33)*33.692,z=175.817+landNoise(j,71)*5.042
  rect(x,z,1.07+.784*sin(j*.928),.44+.236*cos(j*1.309),j%3?'#8aa64a6a':'#92ad5183',sin(j),.214)
 }
 // 21:25 人行视高仍能看见后面的箭头状山墙。压缩场地时两段公告牌不遮住餐厅阶梯。
 for(let [a,b] of [[-181.782,-175.544],[-171.062,-158.939],[-156.692,-150.186]]){
  hedge(a,176.914,b,176.914,1.137,.739,0x65713d)
  for(let x of [a+.662,b-.445])yCourtBall(x,177.062,.779,0x5d6931,round(-x))
 }
 for(let x of [-181.262,-178.426,-156.98,-154.213]){
  const z=x<-170?178.693:177.113
  yCourtBall(x,z,.691,0x5d6c35,round(-x))
 }
 for(let [x,z,h,c] of [[-177.049,180.424,8.431,.401],[-170.555,180.448,9.147,.38],[-165.312,180.371,9.416,.264],[-159.847,180.334,8.376,.428],[-154.362,180.484,8.712,.366]]){
  tree(x,z,h,c,{trunk:.689,crown:.794})
 }
 ySafetyBanner(-165.194,180.82,10.581,0,'宿舍内严禁私拉乱接电线、严禁使用明火')
 for(let [x,z,h,r,i] of [[-150.561,180.019,1.214,1.433,0],[-148.279,179.681,1.289,1.361,3],[-148.213,177.868,1.176,1.371,1],[-147.913,175.698,1.159,1.328,2]]){
  ySago(x,z,h,r,i)
 }
 // 北段的小门边沿有一只低柜；蓝色宣传箱在板墙另一头。
 at(-180.989,176.002,-H,()=>{
  B(0,0,.105,.873,.527,.932,0xccccc6,6)
  B(0,0,1.031,.846,.457,.973,0x515f62,121,.24)
  B(0,0,1.978,.957,.537,.064,0x4c5757,6)
  for(let u of duo)B(u*.421,0,.044,.065,.514,1.998,0x556162,6)
  B(0,.256,1.263,.562,.018,.532,0xcbc7af,6)
 })
 ySouthCanopy(-191.721,173.647,5.412,2)
 ySouthCanopy(-191.721,180.475,2.503,2)
 seed=saved
}

// 《小龙同学》18:23–19:27，双草坪。学校 03:27 的逆光航拍能辨出宽浅条和一片树苗。
// 让草带的交界随地势散开，保持两块地的长势差异。
function yFaintGrassRows(x,w,p){
 for(let i=0;i<7;i++){
  const z=145.16+4.958*i
  const edges=[[],[]]
  for(let j=0;j<=24;j++){
   const d=(j/24-.5)*(w-.471)
   const y=z+.459*sin(.312*d+5.979*i)+.331*landNoise(i,j,730)
   const r=1.094+.681*landNoise(j,i,87)
   edges[0].push([x+d,y-r])
   edges[1].push([x+d,y+r])
  }
  fill([...edges[0],...edges[1].reverse()],p)
 }
 for(let j=0;j<86;j++){
  const u=x+(w-4.872)*(landNoise(j,59)-.5),v=143.181+34.134*landNoise(34,j)
  const l=2.311+2.051*landNoise(j,36),r=.363+.446*landNoise(-j,704)
  fill([[u-l/2,v-r],[u+l*.249,v-1.19*r],[u+l*.5,v+.255],[u+l*.13,v+r],[u-l*.365,v+r]],j%3?'#6e703511':'#aaa05816')
 }
}
function ySaplingPlace(j,k){
 return [-82.928+2.285*j+.289*sin(4*j+k*13.941),152.412+2.178*k+.148*sin(j*1.776-k*.746)]
}
function yDormTreeRows(){
 return [[-133.137,-94.616,8],[-85.563,-45.681,8],[-32.321,8.233,8]]
}
function yDormBoulevard(){
 const saved=seed
 // 两段转角的沥青对准弧形侧石，原直路自带的黄色人行道不延伸到弧线外。
 for(let [x,z,r,s]of [[-137.044,178.929,2.807,-1],[-148.747,179.382,2.287,1]]){
  const corner=[[x+s*(r+.415),z-.357],[x+s*r,z-.357]]
  for(let j=0;j<=12;j++)corner.push([x+s*r*cos(PI*j/24),z+r*sin(PI*j/24)])
  fill([...corner,[x,182.197],[x+s*(r+.415),182.197]],'#9c978e')
 }
 own('yDorm1',()=>{
  // 18:31 黑灰双投口。双桶有一层银色折边，靠树荫而非伸入车道。
  at(4.813,181.069,0,()=>{
   B(0,0,.027,1.457,.619,.17,0x817d72,stone)
   B(0,0,.164,1.329,.537,1.142,0x4a5159,6)
   B(0,0,1.299,1.373,.614,.04,0x575d5f,6)
   for(let s of duo){
    B(s*.346,.261,.206,.635,.052,.884,0xd9d7c9,6)
    B(s*.338,.297,1.02,.54,.035,.199,0x303234,6)
    B(s*.339,.315,1.219,.576,.041,.019,0xcccabe,6)
    B(s*.336,.297,.685,.207,.026,.177,s<0?0x425660:0x617362,6)
    B(s*.338,.296,.62,.278,.027,.03,0x8d8980,6)
    B(s*.666,0,.16,.035,.583,1.153,0xabb2b3,6)
   }
  })
  yHalfLamp(8.991,180.953,0)
  yHalfLamp(-16.959,181.012,0)
  yHalfLamp(-36.327,180.784,0)
  // 靠路四棵一行，中一行偏窄。球篱下地面有裸土。
  for(let j=0;j<3;j++)for(let k=0;k<4;k++){
   if(j===1&&k===3)continue
   const x=-32.648+k*2.568+.276*sin(2*j-k),z=175.827-2.481*j+.223*cos(k*7.772+j)
   const c=[0x66783c,0x606d39,0x687b35,0x5b6e34][(j*3+k)%4]
   rect(x,z,2.186,2.062,'#8b76449d',.164*sin(j*5+k),.86)
   at(x,z,0,()=>yCourtBall(0,0,.852+.109*cos(3.671*j+1.85*k),c,3*j+k),.163)
  }
  // 实景草坪背墙两端各有成团的低紫色树冠，公寓入口之前留出空地。
  for(let [x,z,r] of [[4.105,143.493,4.182],[6.423,144.977,4.711],[5.411,147.056,4.227],[8.481,146.41,4.619]]){
   tree(x,z,r,.417,{darkLeaf:true,evergreen:false,crown:1.152,trunk:.727})
  }
 })
 own('yDorm3',()=>{
  yHalfLamp(-59.852,180.878,0)
  for(let [x,z,h] of [[-43.755,175.383,.78],[-46.392,175.221,.739],[-48.964,175.637,.861],[-44.912,173.186,.776],[-47.841,173.008,.842]]){
   rect(x,z,2.318,2.307,'#93754190',.128*sin(x),1.043)
   at(x,z,0,()=>yCourtBall(0,0,h,0x64783b,floor(abs(x*3))),.166)
  }
  yDormCover(-44.174,180.321,.224)
  yDormCover(-46.864,180.125,.207)
  yDormCover(-62.728,178.373,.147)
 })
 own('yDorm2',()=>{
  // 20:31–20:43。靠山墙的深叶树下是一小块地被，阀门埋在路肩边缘。
  yHalfLamp(-99.552,181.033,0)
  // 20:46 近侧两株苏铁和一对叠石，枝叶下保留坡土。
  ySago(-138.037,179.814,1.328,1.247,3)
  ySago(-138.721,177.832,1.176,1.012,4)
  yDormCover(-136.656,180.652,.173)
  yDormCover(-129.117,180.636,.184)
  yDormCover(-119.862,180.233,.208)
  for(let [x,z,h] of [[-124.336,179.022,5.283],[-126.565,179.044,4.876]]){
   tree(x,z,h,.414,{darkLeaf:true,evergreen:false,crown:.976,trunk:.838})
  }
  for(let i=0;i<19;i++){
   const u=-123.679+(i%7)*1.19+.219*sin(i*7.851)
   const z=178.675+floor(i/7)*.637+.149*cos(i*2.43)
   B(u,z,.138,1.483,.849,.367+.126*cos(i),i%3?0x446639:0x536d35,2,0,.131*sin(i))
   if(i%3===1)B(u-.257,z+.284,.351,.861,.526,.26,0x557738,2,0,.431)
  }
  for(let [x,z,r] of [[-114.586,178.858,1.118],[-112.418,178.579,1.272],[-135.375,179.136,.847],[-104.109,179.117,1.231],[-106.4,179.07,.947]]){
   at(x,z,0,()=>yCourtBall(0,0,r,0x476536,13+floor(x)),.146)
  }
 })
 seed=saved
}
function yDormCover(x,z,h){
 B(x,z,.006,1.148,.919,h,0xa49e8e,stone)
 B(x,z,h-.004,1.049,.824,.038,0x514d44,6)
 for(let s of duo){
  B(x+.253*s,z,h+.026,.484,.787,.027,0x817a69,6)
  for(let j=0;j<4;j++)B(x+.263*s,z-.267+j*.185,h+.051,.356,.032,.012,0x6c675d,6)
 }
}
