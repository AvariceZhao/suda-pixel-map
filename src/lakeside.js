// lakeside
function dshGym() {
  // 独墅湖校区文体中心：砖红基座、双下沉庭院前广场、跑道柱廊、三段渐变折板穿孔壳与银白枕形屋面
  const z0 = -9.5; // 银色主体中心向 -z 偏置，留出 +z 前广场与大台阶
  const py = 4.8;  // 二层架空广场标高

  // 地面排树覆盖：主基座/广场、前台阶草坪、后台阶
  cover(0, -1, 68, 94,0,.124);
  cover(0, 52.6, 66, 13.411,0,.028);
  cover(0, -48.3, 24, 3.0);

  // 配色表
  const brick = 0xa4442e, brickDark = 0x8a3623, brickCap = 0xb9533b;
  const pave = 0xd3d8dd, paveMid = 0xc1c7ce, paveDark = 0x8e959c;
  const grassA = 0x5c8f3f, grassB = 0x6a9d4a;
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
  // 首层球场在看台以下。东面两根红砖柱之间留一条进场通道。
  const gymDoor=14.575
  at(0,z0,0,()=>{
    function enclosure(y,h,rx,north,south,paint,k=0,entry=false){
      for(const side of duo)B(0,side*(21.8+(side>0?south:north))*.5,y,rx*2,(side>0?south:north)-21.8,h,paint,k)
      const x=(rx+15)*.5
      B(-x,0,y,rx-15,43.6,h,paint,k)
      if(entry){
        for(const [a,b] of [[-21.8,gymDoor-1.46],[gymDoor+1.46,21.8]])B(x,(a+b)/2,y,rx-15,b-a,h,paint,k)
        B(x,gymDoor,y+3.73,rx-15,2.92,h-3.73,paint,k)
      }else B(x,0,y,rx-15,43.6,h,paint,k)
    }
    enclosure(0,4.4,30.8,35.8,33.47,0x262d34,0,true)
    enclosure(4.4,.4,32.8,37,36.7,pave,125)
    B(-31.1,-.53,.2,.5,67.94,4.1,glassDark,curtain,.28)
    for(const [a,b] of [[-34.5,gymDoor-1.46],[gymDoor+1.46,33.44]])B(31.1,(a+b)/2,.2,.5,b-a,4.1,glassDark,curtain,.28)
    B(0,-35.9,.2,58,.5,4.1,glassDark,curtain,.25)
    B(31.1,gymDoor,3.73,.5,2.92,.57,glassDark,curtain,.28)
    B(23.27,gymDoor,.014,16.54,2.92,.223,0xc3c4bc,69)
    B(23.16,gymDoor,3.66,16.32,2.93,.084,0xe5e1db,69)
    for(const s of duo){
      B(23.11,gymDoor+s*1.459,.094,16.206,.096,3.615,0xddd7c8,69)
      B(23.11,gymDoor+s*1.412,.24,16.189,.07,.266,0x676a69,69)
      B(23.11,gymDoor+s*1.401,1.32,16.172,.053,.191,0x247385,69)
      for(const x of [15.09,22.41,31.35])B(x,gymDoor+s*1.357,.214,.177,.147,3.51,0x315d70)
      B(31.47,gymDoor+s*1.301,.234,.79,.089,3.417,0x53747e,curtain,.415)
      B(31.44,gymDoor+s*1.226,1.208,.078,.061,.981,0xd9dbd6,69)
    }
    for(let j=0;j<5;j++)B(16.658+j*3.123,gymDoor,3.612,1.078,.395,.062,0xfff2da,84)
  })
  // gs16_6-3 西场与 a120 东场都能看见路面伸到红色挑檐以下。
  // 两个开口夹在主馆和天井之间。未拍到的中段按开口轴线拉通，外面是人行铺石。
  const passageN=24.132,passageS=29.842,axis=(passageN+passageS)/2
  B(0,axis,4.018,65.384,passageS-passageN,.374,0xc7c2b4,6)
  for(let s of duo){
   const edge=s>0?passageS:passageN
   B(0,edge+.061*s,.009,65.451,.164,4.015,0x9e4d36,fired)
   B(0,edge-.038*s,.026,65.453,.163,.404,0x77766c,12)
   B(0,edge-.482*s,.012,65.453,.876,.131,0xb8b8af,125)
   B(0,edge-.877*s,.016,65.453,.117,.164,0x9a9c96,12)
   B(0,edge-.902*s,3.781,65.089,.167,.247,0x9b9b92,6)
   for(let j=-4;j<=4;j++){
    const u=j*7.979
    B(u,edge-.234*s,.008,.552,.457,4.052,0x854231,fired)
    B(u,edge-.244*s,.051,.586,.481,.402,0x776c64,12)
    B(u,edge-.487*s,.911,.283,.044,.181,0xe4b863,6)
    B(u,edge-.487*s,1.204,.291,.044,.178,0x443f38,6)
   }
   // 开口外沿收边与壁灯。中部一列窄条顶灯不向地面复制大面积亮斑。
   B(s*32.602,axis,3.947,.28,5.701,.419,brick,11)
   B(s*32.644,axis,4.342,.242,5.713,.274,brick,11)
   B(s*32.735,axis,4.608,.152,5.725,.182,brick,11)
  }
  for(let j=-5;j<=5;j++){
    const x=j*5.812
    B(x,axis,3.864,1.651,.392,.163,0x787c78,6)
    B(x,axis,3.831,1.453,.258,.047,0xfff4dc,84)
    const [u,v]=dot(x,axis)
    if(j%2===0)lamps.push([u,Y+3.766,v,1.86])
  }

  // 西面连续三折的红砖外梯和观景挑台，东面同样的梯段靠南一些。
  // 折板之下的红砖带从梯顶鼓出，再绕过下面的门廊回收到柱列外。
  function spectatorWing(s){
    const north=s>0?-10.416:-15.042,curve=north+6.216,end=curve+8.011
    const outer=36.637,inside=32.592
    function guard(z0,z1){
      const z=(z0+z1)/2,d=z1-z0
      B(s*32.519,z,py,.556,d,.991,brick,fired)
      B(s*32.519,z,py+.991,.603,d,.12,brickCap,6)
    }
    guard(-46.5,north)
    guard(end,27.203)
    B(s*32.333,-9.65,4.001,1.036,73.699,.796,brick,fired)
    const landing=1.458,run=.361,treads=9,rise=py/(treads*3)
    const far=north-landing*2-run*treads*3,x=s*(outer+inside)/2,w=outer-inside
    // 踏步标高由同一组上端点计算，平台与末级同高。
    let z=far
    for(let flight=0;flight<3;flight++){
     for(let j=1;j<=treads;j++){
      const y=(j+flight*treads)*rise
      const u=z+run*(j-.5)
      const base=max(.005,y-.571)
      B(x,u,base,w-.141,run+.002,y-base,j%3?0xc1bebb:0xc9c8bf,125)
      B(x,u-run*.376,y-.033,w-.137,.052,.036,0xa3a09a,6)
     }
     const y0=flight*treads*rise,y1=y0+rise*treads
     const z1=z+run*treads
     // 靠外的砖墙是顺着坡道抬高的折面，平台段另设一截水平压顶。
     const depth=1.547,middle=(z+z1)/2,pitch=atan2(y1-y0,z1-z)
     const length=hypot(z1-z,y1-y0)+.069
     B(s*outer,middle,(y0+y1)/2-.569,length,.457,depth,brick,overheadSteel,pitch,-H)
     B(s*outer,middle,(y0+y1)/2+1.025,length,.479,.103,brickCap,overheadSteel,pitch,-H)
     for(let j=0;j<treads;j++){
      const q=(j+.5)/treads,v=lerp(z,z1,q),y=lerp(y0,y1,q)
      B(s*outer,v,max(.004,y-.256),.391,run+.003,min(1.123,y+.76),brick,11)
     }
     if(flight!==2){
      B(x,z1+landing*.5,y1-.534,w-.061,landing,.534,paveMid,125)
      B(s*outer,z1+landing*.5,y1-.647,.447,landing+.027,1.673,brick,11)
      B(s*outer,z1+landing*.5,y1+.992,.486,landing+.023,.136,brickCap,6)
      B(s*(outer-.835),z1+landing*.664,.028,.592,.733,y1-.554,brickDark,11)
     }
     z=z1+landing
    }
    // 外凸的观景挑台。外侧顶板共边，挡墙走连续缓弯。
    B(x,(north+curve)*.5,4.181,w,curve-north,.619,paveMid,125)
    B(s*outer,(north+curve)*.5,4.133,.46,curve-north,1.701,brick,11)
    B(s*outer,(north+curve)*.5,5.798,.483,curve-north,.112,brickCap,6)
    const cuts=16
    const corner=i=>{
      const t=i/cuts,u=t*t*(3-2*t),z=lerp(curve,end,t)
      return {x:s*lerp(outer,32.531,u),z}
    }
    for(let i=0;i<cuts;i++){
      const a=corner(i),b=corner(i+1)
      const width=abs(a.x+b.x)*.5-32.34
      B(s*(32.34+width*.5),(a.z+b.z)*.5,4.174,width,b.z-a.z+.002,.599,paveMid,6)
      const vertex=(x,z)=>{const [u,v]=dot(x,z);return [u,Y+4.8,v]}
      const m=vertex(s*32.794,a.z),n=vertex(s*32.794,b.z)
      const j=vertex(a.x,a.z),k=vertex(b.x,b.z)
      if(width>.414)landQuad(...s>0?[n,k,j,m]:[m,j,k,n],[0,1,0],paveMid,125)
      segBox(a,b,4.167,.483,1.671,brick,11,0,.158)
      segBox(a,b,5.794,.508,.113,brickCap,6,0,.167)
    }
    // 梯下门口在实拍中退进约一根柱子，黑玻反射出外侧树篱。最南边的门洞仍直通馆内。
    const door=curve+2.379
    at(s*31.508,door,s*H,()=>{
      B(0,-.004,.159,6.981,.148,3.534,0x324443,121,.358)
      B(0,.036,3.653,7.022,.193,.333,brick,11)
      B(0,.145,3.057,6.933,.114,.107,0x6a7172,6)
      for(let j=-3;j<=3;j++)B(j*1.138,.137,.172,.096,.119,3.503,0x626967,6)
      for(let j of [-1.028,-.121,.121,1.028])B(j,.239,1.118,.071,.099,.792,0xc2beb1,6)
      for(let j=0;j<2;j++)B(0,1.287+j*1.453,.017,7.275+j*.372,2.134-j*1.299,.224-.092*j,0xc3c0b5,125)
      for(let u of [-2.499,0,2.499])B(u,1.869,4.031,.619,.241,.138,0xfff0cc,84)
    })
    for(let i=0;i<59;i++){
      const u=-44.961+i*1.167
      if(abs(u-door)<3.943||s>0&&abs(u-5.075)<1.792)continue
      B(s*32.04,u,.001,1.416,.414,4.073,i%2?brick:0x91402d,fired)
    }
  }
  for(let s of duo)spectatorWing(s)
  B(0,-46.25,4,64.5,.8,1.793,brick,fired)
  B(0,-46.25,5.793,64.6,.89,.109,brickCap,6)
  for(let i=0;i<44;i++){
    const x=-30.204+i*1.409
    if(abs(x)<7.2)continue
    B(x,-46.052,.01,.463,1.152,4.003,brick,fired)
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
    B(s * 20.4, 28.501, 4.4, 24.8, 2.602, 0.4, pave, stone);  // 庭院后侧连廊
    B(s * 27.65, 34.151, 4.4, 10.3, 8.698, 0.4, pave, stone); // 庭院外侧翼台
  }
  B(-20.4, 39.35, 4.4, 24.8, 1.7, 0.4, pave, stone);       // 左庭院前缘走道
  // 前广场下部实心砖红基座与外侧柱廊
  B(0, 37.689, 0, 16.0, 15.622, 4.4, brickDark, fired);
  for (const s of duo) {
    B(s * 20.4, 29.911, .01, 24.8, .196, 4.39, brickDark, fired);
  }
  B(-27.0, 35.021, 0, 9.0, 10.358, 4.4, brickDark, fired);
  B(27.0, 34.171, 0, 9.0, 8.658, 4.4, brickDark, fired);


  // 东面仍是一层通高肋板。西立面照片能数出上下两道窄缝，靠坡道有一处带金属檐的门。
  for(let s of duo){
    B(s*31.7,34.329,.2,.45,8.941,3.8,glassDark,curtain,.25)
    B(s*32.55,33.7,4.8,.55,13,.65,brick,11)
    B(s*32.55,33.7,5.45,.65,13,.14,brickCap,6)
    if(s>0)for(let i=0;i<9;i++)B(32.25,30.227+i*1.022,0,1.05,.377,4.4,brick,11)
  }
  B(-32.25,34.957,2.893,1.057,10.415,.442,brick,11)
  B(-32.25,34.957,4.298,1.077,10.415,.365,brick,11)
  B(-32.174,34.957,.042,.931,10.423,.299,brick,11)
  for(let i=0;i<=15;i++){
   const z=30.012+i*.609
   B(-32.264,z,3.265,1.036,.203,1.046,brick,11)
   if(i>=2&&i<=9)B(-32.251,z,.174,1.067,.233,2.848,brick,11)
  }
  for(let [v,w]of [[30.425,1.142],[36.231,1.479],[39.483,1.414]]){
    B(-32.256,v,.008,1.064,w,2.892,brick,11)
  }
  B(-32.254,30.038,2.942,1.069,.468,1.441,brick,11)
  B(-32.254,35.561,2.942,1.069,.468,1.441,brick,11)
  B(-32.254,39.712,2.942,1.069,.969,1.449,brick,11)
  at(-32.732,37.863,-H,()=>{
    B(0,.036,.166,1.932,.129,2.796,0x304643,121,.564)
    B(0,.114,.012,2.191,.73,.136,0xb4b6af,125)
    for(let s of [-1,0,1])B(s*.926,.136,.153,.067,.067,2.743,0x76817f,6)
    B(0,.144,2.525,1.899,.077,.09,0x838782,6)
    for(let s of duo)B(s*.166,.231,1.209,.036,.081,.728,0xccccbe,6)
    B(0,.741,3.354,3.023,1.519,.126,0x979b9b,6)
    for(let i=0;i<3;i++)B(0,.254+.486*i,3.464,3.111,.063,.051,0x787d7e,6)
    for(let s of duo)B(s*1.481,.751,3.346,.068,1.552,.143,0xb5b8b7,6)
  })
  // 西门外的矮设备列。门前和三脚撑外侧的白石路完整相接。
  {
    B(-35.197,31.109,.006,4.553,1.522,.178,0x90887d,12)
    for(let j=0;j<3;j++){
      const x=-36.621+j*1.445
      B(x,31.096,.186,1.274,1.138,1.448,0xb8b8af,6)
      B(x,31.655,.316,1.188,.089,1.117,0x424e4d,6)
      B(x,31.096,1.622,1.31,1.179,.073,0xcfcfc3,6)
      B(x,31.046,1.687,.741,.738,.022,0x494e4b,6)
      for(let z=-3;z<=3;z++)B(x,31.651+.059,.864+z*.152,1.162,.047,.029,0x919894,6)
      for(let z=-2;z<=2;z++)B(x,31.046+z*.136,1.708,.718,.038,.029,0x9da3a1,6)
      for(let s of duo)B(x+s*.553,31.691,.264,.089,.09,1.241,0xb7b9b8,6)
    }
  }

  // 双砖红下沉小庭院（真实下挖至 y0.25，带高出广场的砖红女儿墙框与深阴影竖向砖肋）
  for (const s of duo) {
    const cx = s * 15.25, cz = 34.151;
    // 下沉底面石材与内侧细长绿带
    B(cx, cz, 0, 12.6, 6.898, 0.28, paveDark, stone);
    B(cx, cz + 3.4, 0.28, 12.2, 1.1, 0.35, grassA, 0);
    // 四周砖红深壁及高出广场面的围合栏板
    B(cx, 30.252, 0, 14.5, 0.9, 5.45, brick, fired);
    B(cx, 38.05, 0, 14.5, 0.9, 5.45, brick, fired);
    B(cx - 6.8, cz, 0, 0.9, 6.898, 5.45, brick, fired);
    B(cx + 6.8, cz, 0, 0.9, 6.898, 5.45, brick, fired);
    // 顶部砖红压顶盖板（可积雪）
    B(cx, 30.252, 5.45, 14.7, 1.0, 0.15, brickCap, 6);
    B(cx, 38.05, 5.45, 14.7, 1.0, 0.15, brickCap, 6);
    B(cx - 6.8, cz, 5.45, 1.0, 6.898, 0.15, brickCap, 6);
    B(cx + 6.8, cz, 5.45, 1.0, 6.898, 0.15, brickCap, 6);
    // 庭院北侧（-z）退进暗窗与标志性竖向砖红立肋
    B(cx, 30.852, 0.3, 11.8, 0.35, 3.9, glassDark, curtain, 0.45);
    for (let j = 0; j < 7; j++) {
      B(cx - 4.8 + j * 1.6, 31.202, 0.28, 0.42, 0.72, 4.1, brickDark, fired);
    }
    // 庭院靠中轴一侧退进白色门洞
    B(cx - s * 6.2, cz + 0.6, 0.28, 0.35, 2.4, 2.8, 0xd8dee4, sash, 0.35);
  }

  // gs16_6-3 南广场。两片草坡围绕小剧场往南落，交叉白径跟随坡面。
  // 先把路径边界的交点插入断面，再共边分出草面和石面，走近也不会有悬空砖。
  function meadow(x0,x1,a,b,roads){
    const bands=mobile?36:52,dz=(b-a)/bands
    const edges=[[x0,0],[x1,0]]
    for(let [x,dx,w]of roads)for(let s of duo)edges.push([x+s*w,dx])
    const cuts=Array.from({length:bands+1},(_,j)=>j/bands)
    for(let [x,dx]of edges)for(let [u,du]of edges){
      if(abs(dx-du)<1e-6)continue
      const t=(u-x)/(dx-du)
      if(t>0&&t<1)cuts.push(t)
    }
    cuts.sort((x,y)=>x-y)
    const H=t=>lerp(4.801,.117,t)+.074*sin(PI*t)*cos(5.051*t)
    const y=(x,t)=>H(t)+.038*sin(t*9.11+x*.568)*sin(t*PI)
    const point=(q,t)=>{const x=q[0]+q[1]*t;return [x,y(x,t),lerp(a,b,t)]}
    for(let j=1;j<cuts.length;j++){
      const r=cuts[j-1],t=cuts[j],m=(r+t)*.5
      if(t-r<1e-6)continue
      const evalX=q=>q[0]+q[1]*m
      edges.sort((p,q)=>evalX(p)-evalX(q))
      for(let i=1;i<edges.length;i++){
        const l=edges[i-1],u=edges[i],x=(evalX(l)+evalX(u))*.5
        if(x<x0||x>x1)continue
        const path=roads.some(([d,k,w])=>abs(x-d-m*k)<w)
        const v=[point(l,r),point(l,t),point(u,t),point(u,r)]
        if(abs(v[1][0]-v[2][0])<.0001)skin([v[2],v[3],v[0],v[1]],path?0xc9c8be:0xffffff,path?125:20)
        else skin(v,path?0xc9c8be:0xffffff,path?125:20)
      }
    }
    for(let j=0;j<bands;j++){
      const z=a+(j+.5)*dz
      B((x0+x1)*.5,z,.005,x1-x0,dz+.001,max(.031,H((j+1)/bands)-.056),0x796758,6)
    }
    for(let x of [x0,x1]){
     for(let j=0;j<bands;j++){
      const p=point([x,0],j/bands),q=point([x,0],(j+1)/bands)
      const r=[x,.009,p[2]],t=[x,.009,q[2]]
      skin(x===x0?[p,r,t,q]:[q,t,r,p],0x768247,104)
     }
    }
    const south=point([x0,0],1),east=point([x1,0],1)
    skin([south,[x0,0,b],[x1,0,b],east],0x6a6947,6)
    // 草粒随坡裁切，路径两侧只在泥土的一边长草。土缝宽度按地面法向的投影折算。
    const shoots=current.tufts??=new Map()
    const sample=(x,t,size,shade=false)=>{
      if(x<x0+.176||x>x1-.176||t<.011||t>.988)return
      if(roads.some(([u,dx,w])=>abs(x-u-dx*t)<w+.167))return
      const [u,v]=dot(x,lerp(a,b,t)),k=round(43*u+61*v)
      const i=floor(2.996*landNoise(k,75))+(shade?3:0)
      if(!shoots.has(i))shoots.set(i,[])
      shoots.get(i).push(u,Y+y(x,t)-.017,v,size,landNoise(k,42)*TAU)
    }
    const n=round((x1-x0)*(b-a)*(mobile?.09:.204))
    for(let j=0;j<n;j++){
       const x=lerp(x0,x1,landNoise(j,floor(x0),12)),t=landNoise(j,floor(x0),47)
       sample(x,t,.467+.31*landNoise(j,58))
       if(j%4===1)sample(x+.254,t-.007,.649,true)
    }
    for(let [u,dx,w]of roads)for(let j=0;j<28;j++){
      const t=landNoise(j,round(dx*881),77),s=j%2===0?1:-1
      sample(u+dx*t+s*(w+.226+.12*landNoise(j,95)),t,.517+.32*landNoise(j,62),true)
    }
    for(let x of [x0+.088,x1-.088]){
       for(let j=0;j<bands;j++){
         const r=j/bands,t=(j+1)/bands
         const lip=(x,t,h)=>[x,y(x,t)+h,lerp(a,b,t)]
         skin([lip(x-.091,r,.025),lip(x-.091,t,.025),lip(x+.091,t,.025),lip(x+.091,r,.025)],0x9f9f8b,125)
       }
    }
    if(x0<0)for(let [x,z]of [[-28.564,42.311],[-18.12,43.434],[-28.868,47.611],
        [-21.418,47.641],[-27.163,50.341],[-16.718,50.365],[-10.971,52.609],[-14.965,55.546]]){
      const h=y(x,(z-a)/(b-a))
      B(x,z,h-.075,.158,.158,.213,0x64665b,6)
      B(x,z,h+.119,.196,.187,.097,0xe2e1da,6)
      B(x,z,h+.211,.166,.172,.047,0xfff8dd,84)
    }
    return (x,z)=>y(x,clamp((z-a)/(b-a),0,1))
  }
  const westGrade=meadow(-30.312,-8.166,40.21,59.036,[[-9.015,-19.387,.813],[-58.65,52.179,1.519]])
  // 高处小树集中在两排。下坡的横径和灯头周围留空。
  const keepSeed=seed
  seed=853921
  for(let [i,[x,z,h]]of [[-25.194,41.826,3.376],[-20.171,41.721,2.894],[-15.563,41.639,3.154],
    [-23.31,44.981,3.451],[-18.91,45.127,3.697],[-11.486,47.713,3.771],
    [-25.71,51.539,2.579],[-23.557,49.824,2.493],[-11.395,54.816,2.687]].entries()){
     const height=westGrade(x,z)
     at(x,z,0,()=>{
      tree(0,0,h,.287+.024*i,{trunk:.778,crown:.953})
     },height)
     const root=i=>{
       const u=.45*sin(i*TAU/9),v=.45*cos(i*TAU/9)
       return [x+u,westGrade(x+u,z+v)+.034,z+v]
     }
     for(let j=0;j<9;j++){
      const p=[x,height+.083,z]
      skin([p,root(j),root(j+1),p],0x796146,105)
     }
  }
  seed=keepSeed
  // 西面窄阶，三段之间设平台。步道顶和砖红挡墙逐段相接。
  {
    let z=40.2
    const dz=.557
    for(let flight=0;flight<3;flight++){
      for(let i=0;i<9;i++){
        const y=py*(27-i-9*flight)/27
        B(-31.312,z+.5*dz,0,1.992,dz,y,0xc8c9c1,125)
        B(-31.312,z+.5*dz+.234,y-.021,1.98,.052,.023,0xa9aaa2,6)
        B(-32.624,z+.5*dz,0,.636,dz,y+.16,brick,11)
        z+=dz
      }
      if(flight!==2){
        const y=py*(18-9*flight)/27
        B(-31.312,z+.951,0,1.992,1.902,y,0xc7c8bf,125)
        B(-32.624,z+.951,0,.636,1.902,y+.157,brick,11)
        z+=1.902
      }
    }
  }
  // 宽阶下分三组。黄花台夹在台阶和缓坡之间，靠上平台的一座是折线形平面。
  const treadD=.384,levelD=1.616
  let frontZ=45.5
  for(let flight=0;flight<3;flight++){
    for(let i=0;i<9;i++){
      const y=py*(27-i-9*flight)/27
      const u=frontZ+treadD*.5
      B(0,u,0,16.218,treadD,y,i%3===1?0xc8c7bc:0xc4c4bb,125)
      B(0,u+.156,y-.021,16.201,.044,.023,0xafafa6,6)
      frontZ+=treadD
    }
    if(flight!==2){
      B(0,frontZ+levelD*.5,0,16.218,levelD,py*(18-9*flight)/27,paveMid,125)
      frontZ+=levelD
    }
  }
  function yellowBox(x,z,h,w,a=0){
    at(x,z,a,()=>{
      B(0,0,-.027,w,1.291,.233,0x776857,12)
      B(0,0,.184,w+.08,1.398,.419,0xb66b4c,11)
      B(0,0,.587,w+.12,1.418,.094,0xecd22c,6)
      for(let s of duo)B(0,.561*s,.664,w+.063,.234,.082,0xe4ba32,6)
      B(0,0,.661,w*.706,.786,.103,0xa3ad4c,2)
      B(.117,0,.752,.209,.221,1.337,0x804d34,113)
      for(let i=0;i<3;i++)B(.021+.184*cos(i*3.42),.11*sin(i*6.251),1.759+i*.423,1.389-i*.205,1.312-i*.166,.798,0xa1b26a,65,.692)
    },h)
  }
  yellowBox(4.207,41.96,py,5.796,.418)
  yellowBox(-5.279,49.754,3.2,3.777,.004)
  yellowBox(-5.284,54.818,1.6,3.876,.005)
  function courtLight(x,z,y,side=1){
    B(x,z,y-.062,.281,.268,.232,0x5a5d57,6)
    B(x,z,y+.111,.102,.098,3.167,0x444f4c,6)
    B(x,z,y+3.222,.798,.079,.091,0x4b5453,6)
    for(let s of duo){
      B(x+.391*s,z,y+3.216,.267,.29,.21,0x3f4a47,6)
      B(x+.391*s,z,y+3.198,.211,.232,.036,0xfff1d8,84)
    }
    const [u,v]=dot(x,z)
    lamps.push([u,Y+y+3.171,v,1.43])
  }
  for(let s of duo)for(let [z,h]of [[30.1,py],[38.918,py],[49.778,3.2],[54.774,1.6]])courtLight(s*7.45,z,h,s)
  for(let x of [-29.49,-24.26])courtLight(x,39.612,py)
  for(let [x,z]of [[-24.432,53.576],[-15.22,57.356]])courtLight(x,z,westGrade(x,z))
  // 折回来的白色踏步径落在剧场背后的第二片草坡。内圈坡脚沿弧墙收口。
  const stageX=16.091,stageZ=49.372,stageR=7.467
  B(20.397,39.474,0,24.79,1.949,4.797,pave,125)
  const eastGrade=meadow(23.951,32.737,40.449,58.996,[[26.557,4.413,.817],[33.741,-8.714,.686]])
  {
    const skirt=(l,r)=>{
      const [a,b]=l,[c,d]=r
      if(abs(c[0]-d[0])<.0001)skin([d,b,a,c],0xffffff,20)
      else skin([a,c,d,b],0xffffff,20)
      const lo=max(.006,min(a[1],b[1],c[1],d[1])-.051)
      const x0=min(a[0],c[0]),x1=max(b[0],d[0])
      if(x1>x0+.002)B((x0+x1)/2,(c[2]+a[2])/2,.001,x1-x0,c[2]-a[2],lo,0x71644e,6)
    }
    function top(z){
      const h=eastGrade(23.951,z)
      return [[8.096,h,z],[23.951,h,z]]
    }
    skirt(top(40.449),top(stageZ-stageR))
    function row(t,s){
      const dz=-cos(t*H)*stageR,z=stageZ+dz,edge=stageX+s*sin(t*H)*stageR
      const y=eastGrade(23.951,z),wall=lerp(1.387,4.515,-dz/stageR)
      return s<0?[[8.096,wall,z],[edge,wall,z]]:[[edge,wall,z],[23.951,y,z]]
    }
    for(let s of duo)for(let j=0;j<24;j++)skirt(row(j/24,s),row((j+1)/24,s))
    function lower(z){
     const h=eastGrade(23.951,z)
     return [[stageX+stageR,min(h,1.384),z],[23.951,h,z]]
    }
    for(let j=0;j<21;j++){
      const z=j*(58.996-stageZ)/21+stageZ
      skirt(lower(z),lower(z+(58.996-stageZ)/21))
    }
    // 顺坡挡墙由连续斜盖与下侧砖体组成，外侧是红砖面。
    const a=40.449,b=58.996,n=12
    for(let j=0;j<n;j++){
      const z=lerp(a,b,j/n),v=lerp(a,b,(j+1)/n)
      const h=eastGrade(32.737,z)+.169,t=eastGrade(32.737,v)+.169
      const pitch=atan2(t-h,v-z)
      B(32.921,(z+v)*.5,.003,.365,v-z,t-.092,brick,11)
      B(32.921,(z+v)*.5,(t+h)*.5-.661,hypot(t-h,v-z)+.007,.388,.643,brick,overheadSteel,pitch,-H)
      B(32.921,(z+v)*.5,(t+h)*.5-.016,hypot(t-h,v-z)+.007,.407,.086,brickCap,overheadSteel,pitch,-H)
    }
    for(let [x,z]of [[24.798,46.139],[31.923,54.546]])courtLight(x,z,eastGrade(x,z))
  }
  // 东面玻璃电梯井，升降门朝西。
  const ex=28.39,ez=35.975
  B(ex,ez,4.8,3.57,3.528,4.213,glassLift,curtain,.627)
  B(ex,ez,9.014,3.867,3.796,.24,0xa0c6cb,cornice)
  for(const sx of duo)for(const sz of duo)B(ex+sx*1.781,ez+sz*1.727,4.8,.162,.168,4.318,0xc6d3d5)
  for(const y of [5.022,7.231,8.669])B(ex,ez,y,3.726,3.642,.082,0xbacbd2,cornice)

  // 白色弧墙的开口向南，底部是砖红色小舞台。
  for(let i=0;i<18;i++){
   const a=H+(i+.5)*PI/18
   const x=stageX+sin(a)*stageR,z=stageZ+cos(a)*stageR
   const h=1.443-3.349*cos(a)
   B(x,z,0,1.443,.659,h,0xd6d9d8,stone,0,a)
   B(x,z,h,1.476,.693,.172,whiteTrim,cornice,0,a)
  }
  for(const side of duo){
   B(stageX+side*7.481,52.09,0,.742,5.638,1.441,0xd6d8d8,stone)
   B(stageX+side*7.491,52.08,1.44,.763,5.71,.147,whiteTrim,cornice)
  }
  // 红色地垫包过曲面踏步前沿，观众座位在开口以南。
  {
    B(stageX,stageZ+.031,.002,14.947,11.133,.067,0xb8b9b0,125)
    const points=mobile?38:64
    function wrist(i,y){
      const a=i*TAU/points
      return [stageX+sin(a)*6.957,y,stageZ+cos(a)*6.337]
    }
    for(let i=0;i<points;i++){
      const a=wrist(i,.207),b=wrist(i+1,.207)
      skin([[stageX,.207,stageZ],a,b,[stageX,.207,stageZ]],0xae4a3d,123)
      skin([a,wrist(i,.042),wrist(i+1,.042),b],0x9a4238,6)
    }
    for(let j=-7;j<=7;j++){
      const x=j*.897,d=12.432*sqrt(1-((abs(x)+.42)/6.957)**2)
      B(stageX+x,stageZ,.067,.904,d,.107,0xa2453a,123)
    }
  }
  B(stageX,56.988,0,15.009,4.04,.088,paveMid,125)
  // 下沉剧场观众弧座、翼墙扶手与暖光脚灯。
  for(const [bz,bh] of [[56.25,.38],[57.75,.52]])for(const s of duo){
   const bx=stageX+s*3.55
   B(bx,bz,.088,4.6,.48,bh-.088,0xb8bbb9,stone)
   B(bx,bz,bh,4.72,.56,.085,0x996d46,26)
  }
  for(const side of duo){
   const rx=stageX+side*7.491
   overheadBar(rx,49.45,1.98,rx,54.85,1.98,.065,0xc7cfd1)
   for(let j=0;j<4;j++)B(rx,49.55+j*1.75,1.56,.065,.065,.42,0x8f989a,6)
  }
  for(let i=0;i<6;i++){
   const a=H+.32+i*(PI-.64)/5
   const fx=stageX+sin(a)*6.85,fz=stageZ+cos(a)*6.85
   B(fx,fz,.208,.26,.18,.12,0x373c3f,6,0,a)
   B(fx,fz,.24,.20,.10,.08,0xffdfa8,bulb,.40,a)
   const [lx,lz]=dot(fx,fz);lamps.push([lx,.34,lz,2.2])
  }
  for(const s of duo){
   B(s*8.25,59.45,.008,.36,.36,.78,0xbec1bc,stone)
   B(s*8.25,59.45,.79,.40,.40,.08,0xdfe2de,cornice)
  }
  // 双峰张拉膜的绷紧点和悬垂边。顶面、边带与底面各自共用一组曲线。
  {
    function tentY(x,z){
      const u=abs(x)/6.826,v=abs(z)/5.622
      const crest=hypot(abs(x)-2.276,z+.468)
      return 4.961+2.06*Math.exp(-.467*crest)-.961*u*u-.261*v*v-.824*u*v
    }
    const steps=mobile?24:42,ribs=mobile?14:24
    const node=(i,j)=>{
       const x=6.826*(2*i/steps-1),edge=abs(x)/6.826
       const s=j/ribs,span=5.624-.546*abs(sin(edge*2*PI))-.384*edge**4
       const z=lerp(-span+2.31*edge**3,span+1.283*edge**4,s)
       const u=x*(1-.096*(1-s)**4)
       return [stageX+u,tentY(u,z),stageZ+z]
    }
    const down=([x,y,z])=>[x,y-.102,z]
    function band(a,b){
       skin([a,down(a),down(b),b],0xe0dddd,5)
    }
    for(let i=0;i<steps;i++)for(let j=0;j<ribs;j++){
       const q=[node(i,j),node(i,j+1),node(i+1,j+1),node(i+1,j)]
       skin(q,0xf5f0ed,5)
       skin(q.map(down).reverse(),0xe2e1db,5)
       if(!i)band(q[0],q[1])
       if(i===steps-1)band(q[2],q[3])
       if(!j)band(q[3],q[0])
       if(j===ribs-1)band(q[1],q[2])
    }
    for(let s of duo)for(let j of [0,ribs/2,ribs]){
       const [x,h,z]=node(s>0?steps:0,j)
       B(x,z,.025,.153,.164,h-.039,0xc9d6db,6)
       B(x,z,.019,.281,.273,.234,0xa9b2b7,6)
       const radiusStart=(x-stageX)*.59,lift=tentY(radiusStart,(z-stageZ)*.568)-.283
       overheadBar(x,z,h-.147,stageX+radiusStart,stageZ+(z-stageZ)*.568,lift,.063,0xc4c9cc)
       overheadBar(stageX+radiusStart,stageZ+(z-stageZ)*.568,lift,stageX+s*2.276,stageZ-.468,5.728,.064,0xc4c9cc)
    }
    for(let s of duo){
       B(stageX+s*2.276,stageZ-.468,5.674,.119,.128,1.386,whiteTrim,6)
       B(stageX+s*2.276,stageZ-.468,7.027,.251,.245,.039,0xf5f1ea,6)
    }
  }
  // 3. 校方「东吴跃动」的跑道有绿边和三道红胶面。
  // 四条线和两侧绿边共用一条中心线，柱脚在外边线之外。
  const nRing=32
  const route=t=>rrPt(27.01,34.01,11.82,t)
  const railing=0xa0a9aa,plaster=0xeeeae0
  // 绿边、胶面与白线在同一标高拼成一体。圆角处不再叠放矩形，抹掉斜接的暗缝。
  const stripe=[-2.483,-1.675,-1.61,-.578,-.514,.514,.578,1.61,1.675,2.463]
  for(let i=0;i<96;i++){
    const p=route(i/96),q=route((i+1)/96)
    segBox(p,q,py,4.742,.079,0x77917c,6,0,.216)
    const point=(a,r,h=.096)=>{
      const [x,z]=dot(a.x+a.nx*r,a.z+a.nz*r)
      return [x,Y+py+h,z]
    }
    for(let j=1;j<stripe.length;j++){
      const a=stripe[j-1],b=stripe[j],ink=j%2===0
      const col=ink?0xece4d5:j===1||j===9?0x719582:0xaf644c
      // 这里的偏移是从中心线向外量的。
      landQuad(point(p,b),point(q,b),point(q,a),point(p,a),[0,1,0],col,123)
    }
    for(let s of duo){
      const r=s<0?stripe[0]:stripe[stripe.length-1]
      const a=point(p,r,0),b=point(q,r,0),c=point(q,r),d=point(p,r)
      const side=1/hypot(p.nx+q.nx,p.nz+q.nz)
      landQuad(...s<0?[b,a,d,c]:[a,b,c,d],[(p.nx+q.nx)*s*side,0,(p.nz+q.nz)*s*side],0x748879,6)
    }
  }
  for(let i=0;i<32;i++){
    const p=route((i+.5)/32)
    const x=p.x+2.46*p.nx,z=p.z+2.46*p.nz
    B(x,z,py,.721,.72,4.515,0xf6f7f3)
    B(x,z,py+.06,.782,.783,.123,0xc4c6c4)
    const u=route(i/32),v=route((i+1)/32)
    segBox(u,v,9.124,5.997,.284,0xe8e8dc,0,0,1.684,-.532)
    for(let j=-1;j<=1;j++)segBox(u,v,9.023,1.011,.106,[0xb98442,0xd1a33f,0xe8b940][j+1],69,0,.51+j*.191,j*1.211-.219)
    for(const j of [-1,0,1]){
      B(p.x+p.nx*(j*1.211-.219),p.z+p.nz*(j*1.211-.219),8.953,.21,.22,.094,0xffefd0,84)
    }
    // 跑道内侧是浅灰板墙和蓝色门框，南面在两条看台通道之间退进。
    const a=rrPt(24.8,31.8,9.61,i/32),b=rrPt(24.8,31.8,9.61,(i+1)/32)
    if(i!==0&&i!==31){
      segBox(a,b,py,.622,16.99,0xc9cbca,0,0,.281)
      segBox(a,b,py+.102,.137,.279,0xb9b8b1,0,0,.134,.34)
      for(let j=0;j<2;j++)segBox(a,b,6.209+j*1.572,.128,.057,0xa3a5a5,0,0,.159,.328)
    }
    segBox(a,b,10.31,.538,11.629,0xb3936e,69,0,.32,-.42)
    const back=rrPt(26.2,33.2,11.2,i/32),next=rrPt(26.2,33.2,11.2,(i+1)/32)
    segBox(back,next,9.5,.55,12.2,0x2c3945,curtain,.32,.16)
  }
  const opening=rrPt(24.8,31.8,9.61,1/32).x
  at(0,z0,0,()=>{
    const white=0xe8e9e6,teal=0x1b6d75,door=0x195883
    for(const side of duo){
      for(const z of [-19.4,1.594,19.49])at(side*24.972,z,side*H,()=>{
        B(0,0,py+.041,2.75,.301,3.728,door)
        B(0,.115,py+.133,2.523,.185,3.458,0x44616b,curtain,.24)
        for(const s of duo){
          B(s*.127,.241,6.032,.073,.069,1.076,white)
          B(s*1.36,.158,py+.061,.149,.154,3.592,0x4184ab)
        }
        B(0,.213,py+.174,.068,.057,3.51,door)
        B(0,.133,8.42,3.05,.495,.219,door)
      })
      const edge=opening-2.29
      B(side*(2.29+edge*.5),31.8,py,edge,.579,5.511,glassDark,curtain,.51)
      for(let i=0;i<3;i++)B(side*(2.31+i*edge*.5),31.88,py,.126,.573,4.649,0xccd4d3)
      B(side*2.215,31.237,py+.069,.12,1.719,3.682,0x3b606f,curtain,.46)
      B(side*2.086,30.692,6.033,.16,.088,.949,0xccccbf,69)
      B(side*2.166,31.814,py,.153,.834,3.732,door)
    }
    B(0,31.8,8.635,4.582,.593,1.754,glassDark,curtain,.55)
    B(0,31.8,10.31,2*opening,.61,11.67,0xa17f56,69)
    B(0,32.059,8.439,2*opening+.359,.561,.237,0xb9c8cc)
    B(0,32.398,8.113,8.352,.247,.914,0xa42632)
    lettering(0,32.559,8.57,'文体中心',5.218,.809,whiteTrim,false,true)

    const indoor=(x,z,y,w,d,h,c)=>B(x,z,y,w,d,h,c,69)
    const light=(x,z,y,w,d,h)=>B(x,z,y,w,d,h,0xfff2da,84)
    // 走道在活动看台的上方，蓝色入口墙退到座席后面。
    function gallery(len,depth,main,front=false){
      const blue=0x3158b6,green=0x10715d
      const seat=main?0xd5993e:blue
      const cut=main?9.447:10.415
      const lane=front?1.745:1.017
      const sectors=[[-len,-cut-1.422,green],[-cut+1.422,-lane,seat],[lane,cut-1.422,seat],[cut+1.422,len,green]]
      const railZ=-.153
      indoor(0,railZ,py-.102,len*2+.192,.208,.284,0xdbddd5)
      for(const y of [.571,1.143])indoor(0,railZ,py+y,len*2+.174,.076,.074,railing)
      const count=Math.ceil(len*2/1.765)
      for(let i=0;i<=count;i++){
        const u=-len+i*2*len/count
        indoor(u,railZ,py+.147,.067,.092,1.025,0x7f8c8a)
        indoor(u,railZ,py+.171,.163,.18,.072,0x6d7474)
      }
      for(let s of duo){
        // 两边通道在看台坡下，护栏随台阶上行。
        const u=s*cut
        indoor(u,5.763,8.642,2.89,7.558,.451,0xd8dbd4)
        for(let t of duo){
          indoor(u+t*1.361,5.768,py,.128,7.509,3.894,main?door:teal)
          overheadBar(u+t*1.297,1.625,5.812,u+t*1.297,8.845,10.354,.082,railing)
        }
        for(let j=0;j<3;j++)light(u,2.968+j*2.502,8.564,1.011,.291,.09)
      }
      if(front){
        indoor(0,5.691,8.702,3.481,8.483,.362,0xd3d9d7)
        for(let t of duo){
          indoor(t*1.729,5.914,py,.124,7.847,3.921,0x197587)
          indoor(t*1.668,5.966,5.13,.069,7.81,.129,0xa7cac4)
          indoor(t*1.591,5.976,6.032,.084,7.757,.069,0xb8bdb6)
          for(let i=0;i<4;i++)indoor(t*1.641,2.135+2.438*i,5.932,.159,.067,.129,railing)
        }
        for(let j=0;j<3;j++)light(0,2.743+2.833*j,8.613,1.673,.462,.097)
      }
      // 中间灰色级阶，旁边的折叠椅分块压缩。座面成排，靠背独立。
      for(let row=0;row<7;row++){
        const z=2.325+row*.872,y=py+.544*(row+1)
        for(const [a,b,col] of sectors){
          const ww=b-a,x=(a+b)*.5,n=Math.floor(ww/.759)
          indoor(x,z,py,ww,.872,y-py,0xb8bcb6)
          indoor(x,z-.098,y+.202,ww-.072,.537,.173,col)
          indoor(x,z+.143,y,ww-.184,.146,.224,0x496067)
          for(let k=0;k<n;k++)indoor(a+(k+.5)*ww/n,z+.161,y+.166,ww/n-.064,.159,.654,k%5===1?tint(col,.89):col)
        }
        if(!front)for(const step of [0,1]){
          indoor(0,z-.218+step*.436,py,2.034,.436,y-py+(step-1)*.272,0xd2d3ce)
          indoor(0,z-.392+step*.436,y+(step-1)*.272,2.018,.103,.032,0x9fa5a3)
        }
      }
      // 一层活动看台以收合状态显示。靠体育比赛出口留出完整门洞。
      for(const [a,b,col] of (main===2?[[-len,-gymDoor-1.47,green],[-gymDoor+1.47,-cut-1.422,green],...sectors.slice(1)]:sectors)){
        const w=b-a,x=(a+b)*.5
        indoor(x,-.115,.16,w,.423,4.55,0x363d41)
        indoor(x,-.346,.223,w-.057,.097,.579,0x828a86)
        for(let row=0;row<8;row++){
          indoor(x,-.319,1.011+row*.452,w-.151,.209,.159,col)
          indoor(x,-.43,1.145+row*.452,w-.151,.137,.058,0x9a9992)
        }
      }
      if(main){
        // 上层窗带和中间的棕黄色吸声板，开口对应实际看台两边。
        indoor(0,depth,12.24,len*2+.81,.245,.175,0x97764e)
        indoor(0,depth,16.083,len*2+.81,.264,.252,0x8e7048)
        for(let j=-2;j<=2;j++){
          indoor(j*7.93,depth-.025,16.79,6.9,.542,2.034,0x485a60)
          for(let i=-1;i<=1;i++)indoor(j*7.93+i*1.711,depth-.309,16.776,.092,.129,2.051,0xa4a49e)
        }
      }else{
        indoor(0,depth,10.812,15.446,.469,4.318,0x242b32)
        indoor(0,depth-.264,10.959,15.157,.095,4.037,0x283d52)
        indoor(0,depth-.333,11.084,14.958,.063,.159,0x63a7b9)
        // 端屏由墙面托架承重，两边保留深色散热边框。
        for(let s of duo){
          indoor(s*5.881,depth+.359,11.19,.239,.729,3.616,0x454b4d)
          indoor(s*7.507,depth-.326,11.302,.071,.081,3.409,0x66777d)
        }
        at(0,depth-.353,PI,()=>lettering(0,.044,13.021,'苏州大学',8.343,1.574,0xfff9d1,false,true,true))
      }
    }
    for(const s of duo){
      at(0,s*21.8,s>0?0:PI,()=>gallery(14.987,9.141,0,s>0))
      at(s*15,0,s*H,()=>gallery(21.78,8.919,s>0?2:1))
    }
    // 四个转角的绿席沿弧展开。最内一排退让给环形走道。
    for(let sx of duo)for(let sz of duo)at(sx*15,sz*21.8,atan2(sx,sz),()=>{
      for(let j=0;j<7;j++){
        const z=2.612+j*.836,span=min(z*2-.941,7.69),y=py+.544*(j+1)
        indoor(0,z,py,span,.839,y-py,0xbcbfba)
        indoor(0,z-.097,y+.191,span-.11,.541,.187,0x10715d)
        indoor(0,z+.135,y,span-.149,.175,.226,0x405857)
        const n=Math.floor(span/.804)
        for(let i=0;i<n;i++)indoor((i+.5)*span/n-span*.5,z+.155,y+.154,span/n-.062,.156,.658,0x176d57)
      }
    })
    const steel=0xd2d7d6
    for(let s of duo){
      for(let x of [-8,8])indoor(x,s*30.738,10.279,.496,.648,10.254,0xb89d7c)
      for(let z of [-20,-12,-4,4,12,20])indoor(s*23.78,z,10.279,.643,.493,9.933,0xbc9d76)
      for(let z of [-14.031,14.031]){
        // 吊箱用短梁接到相邻下弦，避免钢索穿过上弦。
        indoor(s*16.289,z,19.402,4.819,.157,.159,steel)
        for(let t of duo)indoor(s*15.56+t*.322,z,16.627,.057,.063,2.827,0x34414a)
        indoor(s*15.56,z,15.36,.913,.866,1.537,0x202931)
        indoor(s*15.56,z,14.858,.93,.88,.478,0x343e43)
        for(let j=0;j<3;j++)indoor(s*15.097,z,15.473+j*.491,.028,.863,.057,0x49525a)
      }
    }
    // 浅木色比赛区铺两侧折叠看台之间，实拍中白、蓝、红、黄线共存。
    B(0,0,.011,30,43.6,.226,0xe7c797,73)
    for(let i=-24;i<=24;i++){
      const x=i*.593
      if((i+24)%4===0)indoor(x,0,.236,.587,43.484,.004,0xe0bd8c)
      indoor(x-.297,0,.239,.019,43.503,.003,0xd6b486)
    }
    for(let s of duo){
      indoor(s*8.229,0,.243,.092,30.105,.011,white)
      indoor(0,s*15.053,.245,16.515,.088,.012,white)
      indoor(0,s*11.592,.243,11.662,.071,.01,0xcd9939)
      indoor(s*5.845,0,.245,.079,23.224,.011,0xcd9939)
    }
    ring(0,0,.247,2.044,.082,.012,white,69,28)
    for(let j=-1;j<=1;j++)at(0,j*12.45,0,()=>{
      for(let s of duo){
        indoor(0,s*4.201,.255,16.663,.076,.009,0x3a6fa6)
        indoor(s*8.348,0,.255,.079,8.453,.009,0x3a6fa6)
        indoor(s*2.361,0,.255,.067,8.436,.009,0xb74c39)
      }
      // 气排球网，细方眼和白色网带分开，底座留在边线外。
      if(j===1)return
      for(let s of duo){
        indoor(0,s*4.86,.244,.987,.671,.378,0x946768)
        indoor(0,s*4.86,.616,.346,.364,1.626,0xc5797f)
        indoor(0,s*4.86,2.234,.097,.105,1.107,0x909e9e)
        indoor(0,s*4.214,2.512,.054,.048,.809,0xc4382a)
      }
      B(0,0,1.455,.04,9.68,1.049,0x474846,35,-.824)
      indoor(0,0,2.473,.093,9.733,.106,white)
      indoor(0,0,1.428,.052,9.735,.054,white)
    })
    // 白色网架的上下弦错开半跨，斜腹杆落在相邻球节点上。
    for(let j=-5;j<=5;j++){
      const z=j*5.268,span=abs(j)===5?42.09:48.306
      indoor(0,z,22.861,span,.21,.194,steel)
      indoor(0,z,19.438,span,.196,.211,0xbac4c4)
      for(let i=-4;i<=4;i++){
        const x=i*4.654
        indoor(x,z,19.287,.412,.411,.486,0xbac5c4)
        for(let s of duo)overheadBar(x,z,19.523,x+s*2.327,z,22.931,.159,steel)
        if(j!==5&&i%2===0)overheadBar(x,z,19.515,x,z+5.268,22.918,.119,steel)
        if(abs(i)===3&&j%2===0){
          indoor(x,z,18.933,.463,1.109,.523,0x566164)
          light(x,z,18.817,.49,1.138,.148)
        }
      }
    }
    for(let i=-4;i<=4;i++)indoor(i*4.654,0,19.452,.169,52.98,.177,steel)
    for(let j=0;j<32;j++){
      const vertices=i=>rrPt(23.936,30.936,8.746,i/32)
      const a=vertices(j),b=vertices(j+1)
      segBox({...a,z:a.z-z0},{...b,z:b.z-z0},19.391,.493,.354,steel,69,0,.246)
    }
  })
  // 4. 标志性三段渐变交错穿孔折板钢壳（60 组 V 形折板）
  const nPleat = 60; // 4 的倍数，保证四面轴对称
  const nVert = nPleat * 2;
  const pts = [];
  for (let k = 0; k < nVert; k++) {
    const isRidge = k % 2 === 1;
    // 奇数点外凸为折板脊，偶数点内凹为折板谷，形成鲜明立体凹凸秩序
    pts.push(
      isRidge
        ? rrPt(29.67, 36.67, 13.67, k / nVert)
        : rrPt(28.61, 35.61, 12.98, k / nVert)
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

  // 银色折板在上沿变成三角形网格。西面嵌四组斜玻璃，东西两侧各有两对通风帽。
  // gs16_6-3、a120 拍到同一片屋面两侧，排布不同。沿用原壳的脊线，收口折向内圈。
  for(let i=0;i<nPleat;i++){
    const edge=i*2+1,p=pts[edge],angle=atan2(p.nx,p.nz)
    const edgeZ=abs(p.z-z0)
    const plant=abs(p.x)>28&&edgeZ>8.8&&edgeZ<16.44
    const glass=p.x< -28&&edgeZ<7.77
    at(p.x,p.z,angle,()=>{
      B(0,.081,9.12,.156,.242,13.48,whiteTrim,6)
      if(!glass&&!plant){
        B(0,-2.37,22.407,.124,5.103,.206,whiteTrim,6)
      }
    })
    segBox(pts[edge-1],p,22.541,.191,.108,0xe8ecef,6,0,.082)
    segBox(p,pts[(edge+1)%nVert],22.541,.191,.108,0xe8ecef,6,0,.082)
    if(plant||glass)continue
    // 一折一格。把白钢梁的内端收到穹顶檐沟，格与格之间能看见暗色檐沟底。
    const l=pts[edge-1],r=pts[(edge+1)%nVert]
    const v=rrPt(25.262,32.262,10.642,edge/nVert)
    segBox(l,v,22.492,.126,.166,whiteTrim,6,0,.111)
    segBox(v,r,22.497,.126,.161,whiteTrim,6,0,.116)
    for(let j=1;j<=4;j++){
      const t=j/5
      const a={x:lerp(l.x,v.x,t),z:lerp(l.z,v.z,t)}
      const b={x:lerp(r.x,v.x,t),z:lerp(r.z,v.z,t)}
      segBox(a,b,22.478,.139,.158,0xc0ced5,6,0,.029)
    }
  }
  for(const s of duo)for(const side of duo){
    at(s*26.934,z0+side*12.585,0,()=>{
      B(0,0,22.117,3.715,6.692,.204,0xbfcbd2,5)
      for(let j of duo){
        B(0,j*1.477,22.304,1.301,1.382,.797,0xd7e0e4,6)
        B(s*.653,j*1.477,22.438,.123,1.212,.601,0x7c8a94,screenWall)
        B(0,j*1.477,23.069,1.526,1.611,.108,0xe8eef0,6)
      }
    })
  }
  for(let j=-1.5;j<=1.5;j++)at(-26.899,z0+j*3.524,0,()=>{
    B(0,0,22.117,3.794,3.476,.451,0x495159,6)
    B(0,0,22.496,3.729,3.373,.216,0x7b92a5,6)
    for(let l=-2;l<=2;l++)B(l*.907,0,22.696,.076,3.36,.093,0x455262,6)
    for(let l=-2.5;l<3;l++)B(0,l*.657,22.697,3.709,.075,.077,0x495968,6)
  })
  for(let i=0;i<nRing;i++){
    const p=rrPt(26.6,33.6,11.4,i/nRing),q=rrPt(26.6,33.6,11.4,(i+1)/nRing)
    segBox(p,q,21.75,4.4,.35,roofDark,5,0,.25)
    const u=rrPt(24.7,31.7,10.5,i/nRing),v=rrPt(24.7,31.7,10.5,(i+1)/nRing)
    segBox(u,v,21.8,.772,2.514,silverDrum,6,0,.182)
    segBox(u,v,24.285,.856,.232,0xbfc9d0,6,0,.223)
  }
  // 连续的浅弧金属顶。纵向咬口从北边一直越过屋脊到南边，圆角处自然收短。
  // 实际几何起伏仅数厘米，内层低平台仍负责封闭与投影。
  rrSlab(24.505,31.496,10.531,23.267,1.034,0xbcc9d2,5,0,18)
  const rows=mobile?58:92,cols=mobile?10:16,W=24.766,R=10.517,Z=31.766
  function half(x){
   const r=max(0,abs(x)-(W-R))
   return Z-R+sqrt(max(0,R*R-r*r))
  }
  function seam(x,t,lift){
   const v=t*2-1,k=x/W
   return [x,24.546+1.661*(1-k*k)*(1-.965*v*v)+lift,z0+v*half(x)]
  }
  function skin(points,col,material=5){
    const [p,q,r]=points
    const a=q[0]-p[0],b=q[1]-p[1],c=q[2]-p[2],u=r[0]-p[0],v=r[1]-p[1],w=r[2]-p[2]
    const x=b*w-c*v,y=c*u-a*w,z=a*v-b*u
    const len=1/max(1e-12,hypot(x,y,z)),n=[len*x,len*y,len*z]
    const project=([x,y,z])=>{
      const [u,v]=dot(x,z)
      return [u,y+Y,v]
    }
    landQuad(...points.map(project),[aa*n[0]+bb*n[2],n[1],aa*n[2]-bb*n[0]],col,material)
    const g=facets.code
    for(let i=2;i<=8;i+=2)g[g.length-i]=part
    if(material===20){
      // 斜草面对齐树的位置，石径共边。保留母材上的季节、雨雪和细草纹理。
      const uv=facets.uv
      for(let i=0;i<4;i++){
         const [x,y,z]=points[i],[u,v]=dot(x,z)
         uv[uv.length-8+2*i]=(u-current.cx)/current.texSize+.5
         uv[uv.length-7+2*i]=.5-(v-current.cz)/current.texSize
      }
    }
  }
  for(let i=0;i<rows;i++){
    const a=lerp(-W,W,i/rows),b=lerp(-W,W,(i+1)/rows)
    const bands=mobile?[[a,b,0,0,i%3?0xbac8d1:0xb6c5ce]]:[
     [a,a+.068,0,.049,0x92a6b3],
     [a+.068,b-.056,.049,.049,i%3?0xbdcbd4:0xbbc9d3],
     [b-.056,b,.049,0,0xd0dbe2]
    ]
    for(let [x,u,h,k,col]of bands){
      for(let j=0;j<cols;j++){
        const t=j/cols,q=(j+1)/cols
        skin([seam(x,q,h),seam(u,q,k),seam(u,t,k),seam(x,t,h)],col)
      }
      for(let s of duo){
        const l=seam(x,s>0?1:0,h),r=seam(u,s>0?1:0,k)
        const m=[x,24.29,l[2]],n=[u,24.29,r[2]]
        skin(s>0?[l,m,n,r]:[r,n,m,l],0x9facb9)
      }
    }
  }
  for(const s of duo){
    const p=seam(s*W,0,0),q=seam(s*W,1,0)
    const r=[s*W,24.296,p[2]],u=[s*W,24.296,q[2]]
    skin(s>0?[q,u,r,p]:[p,r,u,q],0xadb9c2)
  }
}
// 独墅湖校区 · 恩玲艺术中心（主大圆厅 + 副圆厅 + 白色斜廊）
// 恩玲外檐在两张立面实拍里都是连续的曲线，不能把每一扇玻璃的檐口
// 错开一层。折面顶点在相邻跨之间共用，内部另有体块负责投影。
function enlingCurves(){
 const pt=(a,r,y)=>[r*sin(a),y,r*cos(a)]
 const beam=(p,q,d,c)=>overheadBar(p[0],p[2],p[1],q[0],q[2],q[1],d,c)
 const height=(spec,t)=>typeof spec==='function'?spec(t):spec
 function face4(p,q,r,s,c,k=0,v=0,w=1,h=1){
  const a=new T.Vector3(...p),b=new T.Vector3(...q),d=new T.Vector3(...s)
  const n=b.sub(a).cross(d.sub(a))
  if(n.lengthSq()<1e-12)return
  n.normalize()
  const idx=facets.p.length/3,tone=rgb(c)
  for(let [x,y,z]of[p,q,r,s]){
   const [u,t]=dot(x,z)
   facets.p.push(u,y+Y,t)
   facets.n.push(aa*n.x+bb*n.z,n.y,aa*n.z-bb*n.x)
   facets.c.push(...tone,k);facets.code.push(part,v)
  }
  facets.uv.push(0,0,w,0,w,h,0,h)
  facets.i.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
 }
 function spans(start,end,n,f){
  for(let i=0;i<n;i++){
   const a=lerp(start,end,i/n),b=lerp(start,end,(i+1)/n)
   f(a,b,(a+b)*.5,i)
  }
 }
 // 由近到远的两条边可分别给定半径和高程，兼作缓坡、弧形看台及立檐。
 function arc(start,end,n,inside,outside,low,high,c,top=c,under=c,inner=c,k=cornice){
  const point=t=>{
   const r=height(inside,t),s=height(outside,t),l=height(low,t),h=height(high,t)
   return [pt(t,r,l),pt(t,s,l),pt(t,s,h),pt(t,r,h)]
  }
  let last=point(start)
  if(end-start<TAU-.001)face4(...last,c,k)
  spans(start,end,n,(a,b)=>{
   const next=point(b)
   face4(last[1],next[1],next[2],last[2],c,k)
   face4(last[2],next[2],next[3],last[3],top,k)
   face4(last[3],next[3],next[0],last[0],inner,k)
   face4(last[0],next[0],next[1],last[1],under,k)
   last=next
  })
  if(end-start<TAU-.001)face4(last[1],last[0],last[3],last[2],c,k)
 }
 function bar(a,b,n,r,h,d,col){
  spans(a,b,n,(s,t)=>beam(pt(s,r,height(h,s)),pt(t,r,height(h,t)),d,col))
 }
 function rail(a,b,n,r,y,h,c,p=.082){
  const post=t=>B(sin(t)*r,cos(t)*r,height(y,t)-.04,p,p,h+.076,c,cornice,0,t)
  post(a)
  spans(a,b,n,(s,t)=>{
   post(t)
   for(const v of [.375,1])beam(pt(s,r,height(y,s)+v*h),pt(t,r,height(y,t)+v*h),v===1?p:p*.63,c)
  })
 }
 function body(r,lo,hi,c,n=30){
  // 贴近墙后的实体内壳，玻璃外皮和铝板不会与它共面。
  spans(0,TAU,n,(a,b,t,i)=>{
   const w=r*Math.tan((b-a)*.5)*2
   B((r-.72)*sin(t),(r-.72)*cos(t),lo,w+.021,1.44,hi-lo-(i%2)*.021,c,0,0,t)
  })
 }
 // 深色铝合金窄竖梃沿每跨的折角落下。保留真实窗墙分格与沿弧线的倒影。
 function panes(a,b,n,r,y,h,rows,c,k=60,d=.079){
  const m=0x29373d
  spans(a,b,n,(p,q,t,i)=>{
   const r1=height(r,p),r2=height(r,q)
   const l1=height(y,p),l2=height(y,q),h1=height(h,p),h2=height(h,q)
   const T1=pt(p,r1,l1),T2=pt(q,r2,l2)
   face4(T1,T2,pt(q,r2,h2),pt(p,r1,h1),c,k,.139+.753*((i*17+5)%23)/22)
   for(let s of rows){
    beam(pt(p,r1+.023,lerp(l1,h1,s)),pt(q,r2+.023,lerp(l2,h2,s)),d*.927,m)
   }
   if(d>0){
    B(sin(p)*(r1+.021),cos(p)*(r1+.021),l1,d,d*1.5,h1-l1,m,cornice,0,p)
    if(i===n-1&&b-a<TAU-.001)B(sin(q)*(r2+.021),cos(q)*(r2+.021),l2,d,d*1.5,h2-l2,m,cornice,0,q)
   }
  })
 }
 return {pt,beam,face4,spans,arc,bar,rail,body,panes}
}


// 504、505。一期大草坪南沿，北立面参照 sj1248、sj1344，东北向航拍 a105。
// 两片白色檐板在主入口上方搭接，斜廊从主厅西侧升向西南小圆的二层。
// 苏大音乐学院 119 周年音乐会的全景可见木色反声罩、左右楼座、红椅和两块侧屏。
// 这里只按画面里能辨出的分区压缩座席，入口与前厅的进深按建筑轮廓估排。
function enlingInterior({pt,spans,arc,bar,beam}){
 const level=1.658,accent=0x735139,wood=0xbe905f,panel=0xb28259,cap=0xe2bf92
 const pale=0xe4dfd3,iron=0x3a3a3c,alu=0xa9b1ad,bronze=0x726151
 const red=0x974237,wall=0x857162
 // 微弯的前厅展开在门与多功能厅后排之间。
 spans(2.548,3.743,26,(a,b,t,i)=>{
  const r=17.694,d=9.782
  B(r*sin(t),r*cos(t),.014,1.083,d,level-.014,0xcbc5ba,stone,0,t)
 })
 B(0,-13.139,.018,23.771,2.807,level-.017,0xcac4b8,stone)
 B(0,-13.758,5.968,23.262,3.323,.366,0xebebdf,cornice)
 arc(2.606,3.757,38,13.677,22.774,5.863,6.383,0xa29e95,pale,0xe7dfd0)
 for(let j=0;j<14;j++){
  const t=2.742+.069*j
  for(let r of [16.928,20.569])B(r*sin(t),r*cos(t),5.791,.379,.176,.123,0xffe7b5,bulb,.924,t)
  if(j%2===1)beam(pt(t,15.702,5.849),pt(t,21.969,5.849),.07,0xa39582)
 }
 for(let s of duo){
  B(s*7.296,-12.234,level,9.933,.418,7.279,panel,stone)
  B(s*7.289,-12.458,level,9.835,.136,.368,0x736452)
  B(s*7.311,-12.426,5.477,9.95,.288,.201,accent,cornice)
  for(let j=0;j<15;j++)B((2.782+j*.647)*s,-12.489,level+.279,.062,.106,3.535,cap)
  B(s*2.291,-12.378,level,.247,.461,4.039,accent)
  B(s*2.189,-11.378,level+.019,.18,2.126,3.475,0x633f2c,stone)
  B(s*2.096,-11.272,level+.51,.082,1.708,2.547,0x865135)
  B(s*1.978,-10.653,level+.861,.167,.098,1.139,bronze)
  for(let y of [level+.897,level+1.962])B(s*2.056,-10.663,y,.234,.103,.08,cap)
  // 两侧嵌入式展板只做分格，展讯和座位号不臆写。
  for(let i=0;i<3;i++){
   const x=s*(4.812+i*1.812)
   B(x,-12.601,2.374,1.587,.206,2.212,bronze)
   B(x,-12.719,2.455,1.446,.12,2.022,[0xa3b2b0,0xb28252,0x72565b][i])
   B(x,-12.79,2.751,.951,.046,.082,pale)
   B(x,-12.789,2.921,.65,.053,.042,pale)
   B(x,-12.788,4.083,.889,.062,.15,0xddccb0)
  }
 }
 B(0,-12.197,5.221,4.852,.519,3.758,panel,stone)
 B(0,-12.429,5.117,4.939,.434,.269,accent,cornice)
 B(0,-12.616,5.098,1.319,.225,.148,0xffd6a4,bulb,.771)
 // 前厅端部收口，侧向疏散门只表达门扇。
 for(let x of [-11.188,11.348]){
  B(x,-14.572,level-.106,.364,5.181,4.734,pale,stone)
  B(x*.981,-14.791,level,.265,2.888,3.467,iron)
  B(x*.969,-14.798,level+.292,.134,2.684,2.993,0x475f68,curtain,.376)
 }
 B(-8.961,-15.139,level-.018,1.378,3.952,1.067,wall,stone)
 B(-8.938,-15.093,level+1.033,1.562,4.089,.154,pale,cornice)
 B(-9.181,-15.659,level+1.163,.287,.779,.462,0x32343a)
 // 满铺浅木舞台，观众席的通道向前下降。左右各分出一个窄座区。
 B(0,-10.705,.021,24.907,3.098,level-.013,0x84654c,stone)
 B(0,4.001,.028,25.538,6.471,.351,0x654f40,stone)
 B(0,7.187,.041,19.385,8.727,.936,wood,stone)
 B(0,2.822,.321,19.434,.157,.507,accent)
 B(0,2.818,.782,19.476,.213,.182,cap,cornice)
 for(let i=0;i<=17;i++)B((i-8.5)*1.031,2.665,.504,.073,.146,.221,0x4a403a)
 B(0,2.517,.048,4.879,.729,.613,0x926443,stone)
 B(0,2.159,.029,5.414,.495,.459,0xb3895c,stone)
 const pitch=1.501
 for(let j=0;j<7;j++){
  const v=-8.478+j*pitch,h=level-.181*(j+1)
  B(0,v,.011,25.168,pitch+.023,h-.011,0x7f5e44,stone)
  B(0,v+.656,h-.062,25.061,.188,.065,0xbd9569)
  for(let s of duo){
   const reach=j<2?10:9
   for(let i=0;i<reach;i++){
    const u=s*(1.849+i*.956+(i>6?.824:0)),z=v+.038+.21*(i/9)**2
    at(u,z,-s*i*.017,()=>{
     B(0,.068,.017,.618,.541,.611,0x64463e)
     B(0,.068,.566,.813,.757,.161,0xb75442)
     B(0,-.277,.447,.848,.184,.724,i%3?red:0x9f4133)
     B(0,-.279,1.111,.79,.192,.094,0xb85a41)
     if(i===0||i===6||i===reach-1)B(.427*s,0,.48,.109,.857,.439,0x624337)
    },h)
   }
   B(s*11.925,v+.51,h-.033,.327,.192,.049,0xffca79,bulb,.487)
  }
 }
 B(0,11.399,.409,19.599,.569,8.512,wood,stone)
 B(0,11.064,1.481,14.633,.217,6.942,0xb98958)
 for(let j=-6;j<=6;j++)B(j*1.059,10.919,1.473,.076,.091,6.923,0xa27551)
 for(let s of duo){
  B(s*12.566,-2.819,.106,.461,18.814,8.991,wood,stone)
  B(s*12.334,-2.941,4.775,.131,18.617,.081,cap)
  B(s*10.876,8.547,.129,.395,6.86,8.872,panel,stone,0,-s*.476)
  for(let j=0;j<2;j++){
   B(s*(9.967+j*1.341),3.048,.306,1.247,.449,8.864,tint(panel,.897+.138*j),stone)
   B(s*(10.021+j*1.349),2.782,1.021,.081,.146,7.831,accent)
  }
  B(s*11.583,2.407,3.771,1.869,.101,1.339,iron)
  B(s*11.581,2.337,3.882,1.701,.067,1.11,0xffefd8,bulb,.747)
  B(s*11.638,1.103,.376,1.003,.851,.81,iron)
  B(s*11.092,-5.769,4.646,2.916,9.824,.579,0x976d4a,stone)
  B(s*9.734,-5.776,5.127,.223,9.655,.856,0xb48253)
  B(s*9.648,-5.776,5.947,.263,9.701,.142,cap,cornice)
  for(let j=0;j<7;j++)B(s*10.714,-9.337+j*1.272,5.202,1.346,.681,1.168,red)
  B(s*6.09,2.31,6.694,.986,.937,2.359,0x383437)
  for(let j=0;j<4;j++)B(s*6.09,1.816,6.929+.448*j,.796,.129,.267,0x2d2d32)
 }
 B(0,-.481,8.895,25.329,23.839,.72,panel,stone)
 for(let j=-3;j<=3;j++){
  B(0,j*3.184,8.741,24.903,.217,.213,0x9d734f)
  for(let i=-2;i<=2;i++)B(i*4.457,j*3.184,8.659,.339,.317,.117,0xffe3ad,bulb,.913)
 }
}
function artHall(){
 const curves=enlingCurves()
 const {pt,beam,face4,spans,arc,bar,rail,body,panes}=curves
 const white=0xf0efe9,edge=0xf8f8f3,soffit=0xc9cecc,pearl=0xe6e6df,iron=0x393d40
 const zinc=0xb6bcbb,graphite=0x45474a,bronze=0x333738,deep=0x242e32,slate=0x555654
 const sx=-43.65,sz=25.84
 const before=seed
 // 表格以正南为起点，顺着东、北、西回到文景路。上下檐的最高点并不重合。
 function profile(points){
  const n=points.length
  return a=>{
   const t=((a%TAU)+TAU)%TAU
   let j=0
   while(j+1<n&&points[j+1][0]<t)j++
   const [a1,b1]=points[j],[a2,b2]=j===n-1?[TAU,points[0][1]]:points[j+1]
   const [a0,b0]=j?points[j-1]:[points[n-1][0]-TAU,points[n-1][1]]
   const [a3,b3]=j+2<n?points[j+2]:j===n-1?[points[1][0]+TAU,points[1][1]]:[TAU,points[0][1]]
   const q=(t-a1)/(a2-a1)
   return lerp(b1,b2,q*q*(3-2*q))+(a2-a1)*q*(1-q)*((1-q)*(b2-b0)/(a2-a0)-q*(b3-b1)/(a3-a1))
  }
 }
 const rim=profile([[0,13.02],[.61,11.43],[1.33,13.56],[1.83,16.44],[2.417,19.37],[2.871,21.26],[3.35,20.61],[4.476,17.22],[5.701,14.48]])
 const lower=profile([[0,1.91],[.68,2.52],[1.62,4.47],[2.16,6.27],[2.832,7.592],[3.395,6.347],[4.146,5.22],[4.863,5.08],[5.66,3.17]])
 const curtainTop=t=>rim(t)-1.862
 const thickness=t=>2.938+.409*cos(t-3.43)
 const lip=t=>rim(t)-thickness(t)
 const hip=t=>lower(t)+2.534+.336*cos(t-2.913)
 cover(0,0,43.41,43.41,0,.901)
 cover(0,0,43.41,43.41,PI/4,0)
 cover(0,-24.586,27.4,5.84,0,.632)
 cover(22.941,10.334,6.729,6.729,0,.623)
 cover(sx,sz,27.671,27.671,0,.725)
 cover(sx,sz,27.671,27.671,PI/4,0)
 cover(-25.852,14.83,15.5,4.57,.5,.53)
 spans(3.74,TAU+2.807,40,(a,b,t,i)=>{
  const r=19.018
  B(r*sin(t),r*cos(t),.016,2.742,1.391,10.242,iron,wall,0,t)
 })
 arc(2.798,3.763,19,18.489,19.718,6.213,11.137,iron,pearl,soffit)
 enlingInterior(curves)
 // 北面通高玻璃向两翼内收，东边门厅上方有一道突出屋面的方形高窗。
 const glass=t=>21.889+.525*cos(t-3.126)
 spans(0,TAU,48,(a,b,t,i)=>{
  const low=lower(t),high=lip(t)
  const front=t>2.863&&t<3.735
  B(20.03*sin(t),20.03*cos(t),front?5.846:0,2.802,1.167,high-(front?6.036:.19),iron,0,0,t)
  if(i%2===0){
   const r=t>1.81&&t<3.982?22.595:22.094
   const w=t>2.337&&t<3.958?.292:.561
   if(!front)B(r*sin(t),r*cos(t),0,w,w,high+.184,bronze,cornice,0,t)
   else B(r*sin(t),r*cos(t),5.59,w,w,high-5.429,bronze,cornice,0,t)
  }
  B(sin(t)*22.5,cos(t)*22.5,low+.219+(i%2)*.027,3.05,2.058,.475,soffit,cornice,0,t)
  B(sin(t)*21.06,cos(t)*21.06,high+.191+(i%2)*.023,3.046,3.92,.632,graphite,cornice,0,t)
 })
 panes(2.395,3.977,27,glass,hip,curtainTop,[.362,.73],0x305064)
 panes(1.538,2.395,13,20.884,hip,curtainTop,[.49],0x344d5a)
 panes(3.977,4.087,3,20.854,hip,curtainTop,[.462],0x395464)
 // 西立面架空的柱廊内，通长实墙中嵌窄窗。南向舞台背墙退进一跨。
 arc(-1.644,1.565,41,19.392,20.787,t=>max(2.011,lower(t)),curtainTop,graphite,slate,bronze,graphite,stone)
 panes(4.087,5.11,13,20.934,t=>hip(t)+.029,curtainTop,[.463],0x314b56)
 for(const a of [4.149,4.423,4.631,4.933,5.11]){
  B(21.721*sin(a),21.721*cos(a),hip(a)-.07,.557,.571,curtainTop(a)-hip(a)+.188,0x888983,cornice,0,a)
 }
 panes(-.229,.948,16,21.055,t=>hip(t)-.078,curtainTop,[.623],0x263c46)
 // 露台在镜面幕墙后方收口，南边另开两道细长的通风口。
 arc(0,TAU,72,15.628,23.86,t=>lip(t)-.138,t=>rim(t)-.556,soffit,0xbbc2c2,0x777d7e,iron)
 arc(0,TAU,72,23.551,24.165,lip,rim,white,edge,soffit,0xd8d9d3)
 arc(0,TAU,72,23.441,24.189,t=>rim(t)-.115,t=>rim(t)+.026,edge)
 // 东面柱端是抬起的悬挑檐口，留出能透见天空的缺口。
 const spread=t=>1-Math.min(1,(t-1.899)/.633)
 const ease=t=>rim(t)+spread(t)*1.331
 arc(1.899,2.532,9,t=>23.845+spread(t)*1.834,t=>24.277+spread(t)*1.948,t=>ease(t)-2.953,ease,white,edge,soffit,pearl)
 for(const t of [1.925,2.107,2.311]){
  const r=23.285+spread(t)*1.847
  B(sin(t)*r,cos(t)*r,hip(t)-.281,.696,.696,ease(t)-hip(t)-2.435,iron,cornice,0,t)
  beam(pt(t,21,lip(t)-.101),pt(t,r+.487,ease(t)-3.023),.358,iron)
  beam(pt(t,21,hip(t)-.464),pt(t,r+.438,hip(t)-.464),.431,iron)
 }
 for(const [a,b,n]of [[2.793,4.972,26],[5.293,6.057,11]]){
  arc(a,b,n,23.49,24.079,t=>lip(t)-1.854,t=>lip(t)-.691,pearl,white,soffit,iron)
  arc(a,b,n,23.073,23.364,t=>lip(t)-1.175,t=>lip(t)+.093,deep)
  spans(a,b,n,(s,t,u,i)=>B(sin(u)*23.757,cos(u)*23.757,lip(u)-.791,.104,.286,.93,iron,cornice,0,u))
 }
 // 下面的铝带从东到西穿过入口。东北的玻璃比上层突出，檐边带一条短挑梁。
 arc(0,TAU,72,20.233,23.959,t=>lower(t)+.071,t=>hip(t)-.433,white,0xb5bcbf,0x969e9e,0x616865)
 arc(0,TAU,72,23.715,24.249,lower,hip,white,edge,soffit,0xd9dcdb)
 const eyebrow=t=>hip(t)+.936
 arc(2.279,3.237,14,23.74,24.196,eyebrow,t=>eyebrow(t)+.742,pearl,edge,soffit)
 spans(2.279,3.237,14,(a,b,t,i)=>{
  const r=23.816
  B(sin(t)*r,cos(t)*r,hip(t)-.121,.102,.146,1.22,slate,cornice,0,t)
 })
 // 玻璃大面反射里能看到窄竖缝和向外打开的通风扇，白檐下断续透出短窗。
 spans(2.376,3.967,27,(a,b,t,i)=>{
  const r=glass(t)+.022,y=hip(t),h=curtainTop(t)-y
  for(let j of [1,2,3]){
   const v=y+j*h/4
   beam(pt(a,r+.016,v),pt(b,r+.016,v+.069),.051,0x496169)
   if((i+2*j)%7!==1)continue
   at(r*sin(t),r*cos(t),t,()=>{
    B(0,.051,v-.767,.914,.112,.722,0x223844,curtain,.231)
    B(0,.181,v-.788,.983,.254,.087,0x637780)
    for(let s of duo)B(s*.464,.109,v-.744,.059,.174,.765,deep)
   })
  }
 })
 spans(1.974,5.025,52,(a,b,t,i)=>{
  const s=sin(t),c=cos(t)
  B(24.161*s,24.161*c,lip(t)+.081,.031,.055,thickness(t)-.175,0xd1d4d1,cornice,0,t)
  B(24.238*s,24.238*c,lower(t)+.103,.033,.054,hip(t)-lower(t)-.196,0xd6d6d1,cornice,0,t)
  if(i%2===0&&t>2.227&&t<3.679)B(22.819*s,22.819*c,lower(t)-.019,.213,.196,.134,0xffe1a8,bulb,.691,t)
 })
 // 前厅有转折，左扇玻璃向前弯，右侧入口后退，贴住弧形石阶顶。
 panes(1.784,2.965,19,24.093,1.49,t=>lower(t)+.176,[.586],0x294858)
 panes(2.965,3.638,12,22.475,5.617,t=>lower(t)+.674,[.523],0x345664)
 panes(3.638,3.986,7,22.475,1.51,t=>lower(t)+.674,[.677],0x24404a)
 at(sin(2.965)*23.313,cos(2.965)*23.313,2.965,()=>B(0,0,1.477,.127,1.813,6.17,iron,cornice))
 panes(3.986,4.947,15,20.751,.042,t=>lower(t)+.132,[.64],0x253c42)
 arc(-1.382,1.792,39,19.24,21.184,.036,t=>lower(t)+.511,graphite,slate,soffit,iron,stone)
 // 504 南缘低矮附房。正中与西面各有一段深色弧形挡墙，东南有白色圆柱间。
 for(const [a,b,h]of [[-.981,-.44,3.051],[.376,.921,2.345]]){
  arc(a,b,9,22.079,25.087,.015,h,0x5b5b58,0x838582,slate,0x555759,stone)
  for(const t of [a+.115,b-.112]){
   B(sin(t)*25.102,cos(t)*25.102,h-.763,.75,.093,.213,deep,screenWall,0,t)
  }
 }
 at(22.941,10.334,0,()=>{
  body(2.994,.063,5.857,iron,18)
  arc(0,TAU,22,.035,3.313,.043,5.704,white,0xb0b3b1,slate)
  arc(0,TAU,22,3.164,3.375,5.698,6.061,white,edge,white,pearl)
  B(-1.684,-.758,0,3.015,2.808,5.437,pearl,stone,0,-.414)
  arc(0,TAU,22,.014,2.936,5.675,5.769,iron,0x303b41,iron)
  arc(0,TAU,22,2.789,3.045,5.728,5.869,zinc,0xcbd1cd,soffit)
  for(let j=-2;j<=2;j++)B(j*.853,0,5.741,.104,2*sqrt(7.765-j*j*.728),.093,0x637174,6)
 })
 enlingStage(curves)
 enlingDoor(curves)
 own('music',()=>at(sx,sz,0,()=>enlingSmallHall(curves)))
 enlingWalkway(curves)
 seed=before
}


// 舞台上空的深色高墙靠南。北面是低平台、玻璃楼梯间和一群外露风管。
// a94、a105 正反方向可辨弧墙、平台的高差，机组背面据可见部分简排。
function enlingStage({pt,beam,spans,arc,bar,rail,body,panes}){
 const charcoal=0x53565a,iron=0x34383c,dark=0x262c30,graphite=0x535658,ash=0x8c9396
 const off=0xd9dcda,cap=0xb9c3c4,flue=0xb1bec3,gutter=0x818b8f
 body(15.195,8.967,17.035,iron,32)
 disc(0,0,9.009,14.556,7.983,iron,roof,24)
 // 低台西半有一道内收折角，北端从上到下分两级。
 arc(0,TAU,52,.012,16.563,9.697,18.717,graphite,0x9d9d99,charcoal,iron,stone)
 arc(1.407,4.476,34,14.391,19.307,13.872,19.474,charcoal,0x838788,iron)
 arc(1.869,4.652,31,15.432,17.942,17.388,21.122,graphite,0x898988,iron)
 arc(1.253,2.86,19,16.589,17.916,18.974,23.416,charcoal,0x9e9e99,iron)
 arc(1.243,2.892,19,17.62,17.96,23.413,23.84,charcoal,ash,iron)
 arc(3.561,4.428,12,16.517,17.614,19.807,21.98,graphite,ash,iron)
 arc(2.838,3.678,12,15.601,17.331,20.941,21.217,graphite,0x7b7d7d,iron)
 rail(2.829,3.644,12,17.223,21.197,1.097,0x555c60,.074)
 for(let i=0;i<5;i++){
  let t=2.887+.14*i
  B(sin(t)*17.687,cos(t)*17.687,19.345,.91,.673,.787,0x6d7373,screenWall,0,t)
 }
 at(10.845,-13.538,PI-.548,()=>{
  B(0,-.764,10.603,7.293,6.837,13.335,iron,stone)
  B(0,.004,23.923,7.481,5.437,.264,graphite,roof)
  B(0,.007,24.135,6.816,.438,.154,cap,cornice)
  for(let s of duo)B(s*3.43,.282,24.157,.502,5.139,.172,off,cornice)
  B(0,2.747,11.924,6.127,.143,11.772,0x3b5968,curtain,.423)
  for(let j=-3;j<=3;j++)B(j*1.012,2.853,11.86,.096,.122,11.856,dark,cornice)
  for(let y of [15.264,19.638,22.038])B(0,2.878,y,6.251,.113,.118,dark,cornice)
  for(let s of duo){
   B(s*3.671,.218,19.024,.117,4.201,4.649,0x344e59,curtain,.433)
   for(let z of [-1.823,-.833,.164,1.19,2.234])B(s*3.75,z,19.016,.16,.086,4.739,iron,cornice)
  }
 })
 // 南向高墙把圆弧收回东西两侧。横向设备台从背面接上深灰舞台体。
 at(0,1.862,0,()=>{
  const east=1.135,r=16.962,base=r*cos(east),w=r*sin(east)*2
  const onFace=x=>sqrt(max(.04,r*r-x*x))
  for(let i=0;i<25;i++){
   const x=w*((i+.5)/25-.5),depth=onFace(abs(x)+w/50)-base
   B(x,base+depth*.5,10.042,w/25+.012,depth+.074,16.637+(i%2)*.032,charcoal,roof)
  }
  arc(-east,east,29,15.927,r,10.183,26.878,charcoal,ash,iron,iron,6)
  arc(-east,east,29,16.629,r+.031,26.853,27.077,graphite,0x899195,iron)
  // 柱端上沿的格网和检修栏在逆光下可见，留出天空，不用整圈实心围板。
  rail(-east,east,29,16.82,26.958,.979,0x5d6264,.059)
  B(0,base-2.441,12.08,w-.136,5.508,14.689,iron,0)
  B(0,base-2.506,26.731,w-.166,5.421,.218,0x92989a,roof)
  B(0,base-5.158,21.224,w-.363,.491,5.783,charcoal,stone)
  B(0,base-4.912,26.951,w-.294,.835,.173,graphite,roof)
  for(let s of duo){
   B(s*(w/2-.079),base-2.323,12.903,.354,5.688,13.958,charcoal,stone)
   for(let y of [22.229,25.041])B(s*(w/2+.122),base-2.332,y,.101,5.151,.114,dark)
   B(s*12.658,base-5.098,18.79,3.129,1.117,7.811,graphite,stone)
   for(let y of [21.247,22.693,24.121])B(11.204*s,base-5.417,y,1.878,.125,1.222,dark,screenWall)
  }
  for(let i=-4;i<=4;i++){
   const t=i*.261
   B(sin(t)*16.591,cos(t)*16.591,26.816,.827,.697,.756,iron,cornice,0,t)
   B(sin(t)*16.592,cos(t)*16.592,27.551,.922,.761,.162,0x777c7d,cornice,0,t)
  }
  // 设备层两组并列的风管沿北立面折上屋顶。
  for(let s of duo){
   for(let j of [0,1]){
    const x=s*(3.411+1.237*j),h=27.8+.303*j
    B(x,base-5.763,20.873,1.15,1.249,h-20.87,flue,6)
    for(let k=0;k<5;k++)B(x,base-5.764,21.525+1.233*k,1.198,1.291,.072,gutter,6)
    B(x,base-1.912,h-.816,1.152,6.553,.818,flue,6)
    for(let q of [base-3.493,base-1.106])B(x,q,h-.842,1.211,.102,.895,gutter,6)
    B(x,base+1.169,26.592,1.182,1.167,h-26.58,cap,6)
   }
  }
  // 半月形设备台上三组排风口，前面为向内收的浅灰平台。
  for(const [x,z,w,d] of [[-8.414,1.369,5.111,3.117],[0,4.652,6.218,3.368],[8.414,1.369,5.111,3.117]]){
   B(x,base+z,26.21,w,d,1.239,gutter,stone)
   B(x,base+z,27.411,w+.059,d+.053,.164,cap,6)
   for(const s of duo)B(x+w*.234*s,base+z+.056,27.571,w*.418,d-.762,.119,0x62686a,screenWall)
  }
 })
 // 中央深灰平台的北缘是弧形机房。左右两道白管在转折处向西南和东南延伸。
 arc(0,TAU,36,.019,15.607,17.398,21.04,graphite,0x51595d,iron)
 arc(2.546,3.741,14,10.737,13.308,21.031,22.142,ash,off,gutter,0x939ca2)
 for(let s of duo){
  for(let j=0;j<2;j++){
   const x=s*(7.81-3.875*j),z=-1.418-j*8.589
   B(x,z,20.89,3.206,3.351,1.275,0x909799,stone)
   B(x,z-1.631,21.099,2.511,.152,.767,0x64696b,screenWall)
   B(x,z,22.146,3.281,3.469,.119,off,6)
   B(x-s*1.891,z+1.127,21.113,1.118,4.826,.914,cap,6)
   B(x+s*1.547,z,21.579,2.363,1.055,.747,off,6)
  }
  const run=[[6.478,-9.959],[10.743,-6.762],[11.334,-3.253],[13.374,-.589],[13.49,3.382]]
  for(let j=1;j<run.length;j++){
   const [x,z]=run[j-1],[u,v]=run[j],a=atan2(z-v,s*(u-x))
   B(s*(u+x)*.5,(v+z)*.5,20.958,hypot(u-x,v-z)+.286,1.549,.975+j*.033,flue,6,0,a)
   B(s*(.472*u+.528*x),.472*v+.528*z,20.967,.135,1.607,1.038+j*.033,gutter,6,0,a)
  }
  for(const q of [0,1,2]){
   const x=s*(.931+q*1.82)
   B(x,-3.656,21.018,1.437,2.192,1.884,cap,6)
   B(x,-3.656,22.899,1.393,2.101,.139,0x747e83,screenWall)
   B(x,-4.692,21.41,1.215,.217,1.265,gutter,screenWall)
  }
 }
}

// 北门，sj1248 可数出台阶的分界，a105 能看出最东侧的坡道和两面低牌墙。
function enlingDoor({pt,beam,face4,spans,arc,bar,rail}){
 const level=1.658,grit=0x555755,trim=0x686b69,dark=0x343638
 const shell=0xefeee7,cap=0xf4f3ee,warm=0xe6e6df,steel=0xa4b0b2
 const post=0x2f3b3d,gilt=0xab956d,green=0x55743d
 const top=t=>5.763+.671*cos(2.152*(t-3.816))
 const parapet=t=>top(t)+.895
 const sweep=t=>24.581+.833*cos((t-3.322)*3.26)
 arc(3.002,4.325,24,t=>sweep(t)-.369,sweep,top,parapet,shell,cap,warm,0x676c6c)
 arc(3.014,4.302,24,21.886,t=>sweep(t)-.198,t=>top(t)+.026,t=>top(t)+.302,dark,0x8a8882,0xb8b9b1)
 // 台阶西端的白弧墙低于上方雨篷，中间是通风黑缝。
 arc(3.732,4.338,12,t=>sweep(t)-.643,t=>sweep(t)-.162,.075,t=>top(t)-.506,shell,0x96999a,trim,0x5d6264)
 arc(3.759,4.362,12,22.319,22.767,.075,6.352,post,trim,dark)
 for(let i=0;i<6;i++){
  const t=3.043+i*.106
  if(i===1||i===2||i===4)continue
  at(22.57*sin(t),22.57*cos(t),t,()=>{
   B(0,.051,level,2.442,.122,3.908,0x2c4651,curtain,.347+(i%2)*.271)
   B(0,.147,4.596,2.441,.112,.105,post,cornice)
   B(0,.167,5.514,2.457,.154,.137,post,cornice)
   B(0,.158,level,2.444,.202,.123,steel,cornice)
   for(let x of [-1.165,.017,1.163])B(x,.171,level,.084,.156,3.892,post,cornice)
   for(let s of duo){
    B(.224*s,.278,2.691,.045,.064,.931,gilt,cornice)
    for(let y of [2.733,3.559])B(.224*s,.224,y,.067,.115,.057,steel,cornice)
   }
   B(0,.194,2.935,2.289,.056,.046,0x809597,6)
  })
 }
 for(const t of [2.982,3.637,3.735]){
  B(22.968*sin(t),22.968*cos(t),1.412,.449,.459,4.958,dark,cornice,0,t)
 }
 // 两组内开的入口，门楣与门扇沿楼体的切线布置。
 for(let [t,w]of [[3.202,4.782],[3.467,2.375]]){
  at(22.558*sin(t),22.558*cos(t),t,()=>{
   for(let s of duo){
    let x=s*(w*.5-.094)
    B(x,.083,level,.146,.214,3.966,post)
    B(x,-.703,level+.082,.104,1.541,3.524,0x365767,curtain,.67)
    B(x,-1.438,level+.043,.177,.119,3.658,post)
    for(let y of [.092,1.329,3.564])B(x,-.689,level+y,.146,1.582,.117,steel)
    for(let y of [1.181,2.017])B(x-s*.143,-1.16,level+y,.277,.079,.069,gilt)
    B(x-s*.249,-1.159,level+1.104,.074,.074,1.048,gilt)
   }
   B(0,.161,5.303,w+.033,.202,.328,post)
   B(0,.22,5.28,w*.496,.175,.087,0xffe5b6,bulb,.856)
   B(0,.269,level-.066,w-.124,.412,.084,0x8f9694,stone)
  })
 }
 // 原有弧形石阶表面下放入同心承托，低机位行走会随踏步和东侧缓坡上升。
 function floorArc(a,b,n,r0,r1,top){
  spans(a,b,n,(u,v,t,i)=>{
   const r=(r0+r1)*.5,w=2*r*Math.tan((v-u)*.5),y=typeof top==='function'?top(t):top
   B(r*sin(t),r*cos(t),.007,w+.038,r1-r0+.033,y-.023,grit,stone,0,t)
  })
 }
 floorArc(2.555,3.765,33,20.281,25.193,level)
 floorArc(2.217,2.601,13,21.736,28.124,level)
 floorArc(1.372,2.228,26,24.017,28.254,t=>.057+1.601*clamp((t-1.384)/.843,0,1))
 for(let i=0;i<11;i++){
  const r=25.188+.281*i
  floorArc(2.572,3.804,28,r,r+.283,level-(i+1)*.144)
 }
 // 窄梯旁的长扶手和地灯贴住踏步，保证中间门洞净宽。
 for(let t of [2.693,3.704]){
  for(let i=0;i<5;i++){
   const y=level-i*.396,r=25.075+i*.774
   B(r*sin(t),r*cos(t),y-.194,.083,.079,1.168,steel)
   if(i<4)for(let dy of [.336,.918])beam(pt(t,r,y+dy),pt(t,r+.774,y+dy-.396),.066,steel)
  }
 }
 for(let t of [2.885,3.653]){
  for(let j=0;j<6;j++){
   const y=level-(j*2+1)*.144,r=25.441+j*.562
   B(r*sin(t),r*cos(t),y-.067,.194,.093,.041,0xffd69a,bulb,.877,t)
  }
 }
 // 斜坡接东侧透明栏板平台。主次台阶间为渐收的半岛形石栏，台阶面沿圆弧放射。
 const ramp=t=>lerp(.041,level,(t-1.384)/.843)
 arc(1.384,2.227,17,24.047,28.251,.013,ramp,warm,trim,dark)
 arc(1.384,2.227,17,28.052,28.358,ramp,t=>ramp(t)+.418,shell,cap,trim)
 rail(1.384,2.227,17,28.198,t=>ramp(t)+.404,.61,steel,.077)
 rail(1.391,2.227,17,24.394,ramp,.93,steel,.073)
 arc(2.227,2.574,8,21.481,28.269,.012,level,warm,grit,grit)
 arc(2.574,3.803,32,19.681,25.216,.012,level,dark,grit,grit)
 rail(2.227,2.574,8,28.028,level,.891,steel)
 spans(2.26,2.586,5,(p,q,t)=>beam(pt(t,24.146,level+.009),pt(t,27.967,level+.009),.033,trim))
 for(let i=0;i<11;i++){
  const a=25.188+.281*i,b=a+.284
  const y=level-(i+1)*.144
  arc(2.572,3.814,29,a,b,.011,y,dark,i%2?0x454846:0x484947,grit,grit)
  arc(2.572,3.814,29,b-.036,b+.016,y-.056,y+.011,trim,0x777878,grit)
 }
 function divider(a,b,w,depth,h,c){
  const r=24.677
  const row=i=>{
   const u=i/10,t=r+u*depth
   const lo=lerp(a,b,u),hi=lo+w*Math.sqrt(1-u*u)
   const y=h-.173*u*u
   return [pt(lo,t,.017),pt(lo,t,y),pt(hi,t,y),pt(hi,t,.017)]
  }
  let l=row(0)
  for(let i=1;i<=10;i++){
   const v=row(i)
   face4(l[0],v[0],v[1],l[1],c,cornice)
   face4(l[1],v[1],v[2],l[2],0xb3b8b8,cornice)
   face4(l[2],v[2],v[3],l[3],c,cornice)
   if(i>1&&i%2===0){
    const [x,y,z]=v[1]
    B(x,z,y-.029,.064,.064,.811,steel,cornice)
   }
   if(i>1)for(let offset of [.325,.771])beam([l[1][0],l[1][1]+offset,l[1][2]],[v[1][0],v[1][1]+offset,v[1][2]],offset>.5?.071:.051,steel)
   l=v
  }
 }
 divider(2.804,2.858,.101,3.378,level+.051,warm)
 divider(2.536,2.564,.047,3.603,level+.069,warm)
 divider(3.749,3.804,.094,3.49,level+.048,0x717579)
 // 踏步两端的矮墙各有一组馆名和圆徽。英文按学校英文网的写法。
 function marker(t,r,w,s){
  at(r*sin(t),r*cos(t),t,()=>{
   B(0,-.085,.028,w,.707,.184,0x565854,stone)
   B(0,0,.191,w-.088,.548,.973,shell,cornice)
   B(0,.032,1.155,w-.038,.616,.099,warm,cornice)
   const p=s*w*.191
   lettering(p,.308,.841,'恩玲艺术中心',3.747,.497,0x303535,false,false)
   lettering(p,.308,.465,'ENLING ART CENTER',3.723,.207,0x384240)
   const cx=-s*w*.357
   // 圆标用九行细像素拼轮廓，照片里未能辨清的小字不转录。
   const rows=[.237,.427,.518,.587,.613,.587,.518,.427,.237]
   for(let j=0;j<rows.length;j++){
    B(cx,.308,.375+.068*j,rows[j],.047,.069,dark,6)
    if(j>0&&j<8)B(cx,.335,.381+.068*j,rows[j]-.111,.018,.069,0x737974,6)
   }
   B(cx,.358,.516,.229,.027,.248,0x37403b,6)
   for(let j=-1;j<=1;j++)B(cx+j*.084,.374,.588,.038,.012,.137,0xa2a6a0,6)
   B(cx,.366,.766,.171,.014,.052,0xb1b5b0,6)
   if(s===-1)for(let j=-1;j<=1;j++)B(p+j*.925,.013,1.245,.349,.264,.115,0x525758,cornice,0,j*.115)
  })
 }
 marker(3.986,28.619,7.968,-1)
 marker(2.411,28.321,7.17,1)
 for(let i=0;i<10;i++){
  const t=3.799+i*.047,r=26.852+.455*sin(i*1.741)
  bush(r*sin(t),r*cos(t),1.667+.159*(i%3),i%2?green:0x3d663e)
 }
}


// 小圆 505。a90 南面与 d74 西北面可合出下半圈的坡度，sj494 能看见
// 二层栏板上那截玻璃。白屋面只在西侧，东南设备台和蓝灰天窗分开做。
function enlingSmallHall({pt,beam,face4,spans,arc,bar,rail,body,panes}){
 const steel=0xa1a9a7,shell=0xf4f1e8,lip=0xf8f6f0,under=0xadb2b0,concrete=0x888987,side=0x616364
 const iron=0x404343,accent=0x303438,black=0x24282a,post=0x50524f,sand=0xc0b9ad,deck=0x6f706d
 const floorY=.996
 const bend=t=>3.235-2.231*cos(t+.419)-.268*cos(2*t-.11)
 const top=t=>10.039+.625*cos(t+2.495)
 const roofY=t=>12.911+.672*cos(t+2.535)
 // 音乐学院北面进小圆。sj1750 摄下内院、三角钢琴和弧梯，
 // sj1243 里可见浅木墙、三层白色线脚及环廊灯。楼梯朝向和开间据室内照片估排。
 const upper=6.246,wooden=0xc2a477,hand=0xd7a15e,chairs=0x43454c,lower=0x787370
 const stairA=3.873,stairB=5.825,inner=6.384,outer=9.725
 function band(a,b,n,r,d,lo,h,c,k=0){
  spans(a,b,n,(s,t,u,j)=>{
   const w=2*(r+d*.487)*Math.tan((t-s)*.5)
   B(r*sin(u),r*cos(u),lo,w+.018,d,h,c,k,0,u)
  })
 }
 disc(0,0,.019,12.161,floorY-.019,0xdcd3bf,stone,52)
 // 直通中庭的开口，避开两根落地立柱。顶部一直敞开到原来的采光井。
 band(3.311,TAU+2.959,46,11.798,.461,.064,10.741,iron)
 band(2.937,3.321,4,11.841,.399,5.256,5.658,iron)
 at(.993,-.502,0,()=>{
  for(let [r,y,wide] of [[4.756,10.291,.398],[5.126,10.107,.352],[5.453,9.954,.335],[5.782,9.803,.338]]){
   arc(0,TAU,48,r-wide*.5,r+wide*.5,y,10.646,0xdbd8d2,under,shell,lip)
  }
  band(0,TAU,48,4.895,.663,10.281,.406,shell,cornice)
  bar(0,TAU,48,4.609,10.416,.093,iron)
  spans(0,TAU,32,(a,b,t,i)=>{
   B(5.772*sin(t),5.772*cos(t),9.754,.148,.165,.076,0xffeaaf,bulb,.787,t)
   B(4.579*sin(t),4.579*cos(t),10.421,.123,.133,2.673,iron,cornice,0,t)
   if(i%2===0)beam(pt(t,4.507,13.044),pt(t,.483,13.721),.067,0x3c444b)
  })
  for(let [r,h] of [[4.514,13.035],[3.062,13.31],[1.425,13.538]])bar(0,TAU,32,r,h,.077,0x364048)
  disc(0,0,13.674,.501,.142,0x788087,cornice,10)
 })
 // 下层木饰面、靠窗开口和上层转角。
 spans(3.293,TAU+2.968,41,(a,b,t,i)=>{
  const g=i%9===2||i%9===3,r=11.463,w=2*r*Math.tan((b-a)*.5)
  at(r*sin(t),r*cos(t),t,()=>{
   B(0,0,floorY-.044,w+.123,.242,4.816,g?0x564e46:tint(wooden,.932+.028*(i%4)))
   B(0,-.13,floorY,w+.041,.114,.232,lower)
   if(g){
    B(0,-.126,floorY+.042,w-.105,.118,3.263,0x34515f,curtain,.34)
    B(0,-.194,floorY+1.618,w-.094,.077,.08,steel)
   }else{
    for(let j=-1;j<=1;j++)B(j*.528,-.151,floorY+.2,.046,.066,4.289,0x9e7f59)
   }
   B(0,-.081,upper,w+.088,.143,4.264,g?0x395565:0xb59b76,g?curtain:wall,.386)
   B(0,-.176,upper,w+.069,.113,.178,0x746453)
  })
 })
 // 在环廊的西段留出完整的楼梯井。三层窄白带相互错开，楼缘压暖木扶手。
 band(stairB,TAU+stairA,46,8.879,5.227,upper-.506,.506,shell,cornice)
 band(stairA,stairB,21,10.684,1.814,upper-.537,.537,shell,cornice)
 for(let [r,y,d,h,c]of [[6.422,upper-.753,.471,.323,under],[6.369,upper-.501,.497,.338,lip],[6.357,upper-.224,.383,.217,shell]]){
  arc(stairB,TAU+stairA,53,r-d*.5,r+d*.5,y,y+h,c,c,shell,shell)
 }
 function innerRails(a,b,n,r,atY){
  rail(a,b,n,r,atY,1.087,steel,.071)
  bar(a,b,n,r,typeof atY==='function'?t=>atY(t)+1.123:atY+1.123,.127,hand)
  bar(a,b,n,r,typeof atY==='function'?t=>atY(t)+.106:atY+.106,.081,iron)
 }
 innerRails(stairB,TAU+stairA,37,6.323,upper)
 beam(pt(stairA,6.313,upper+1.117),pt(stairA,9.852,upper+1.117),.125,hand)
 for(let i=0;i<=5;i++){
  const r=6.329+i*.699
  B(r*sin(stairA),r*cos(stairA),upper-.04,.097,.079,1.151,steel)
 }
 spans(0,TAU,37,(a,b,t,i)=>{
  if(t<stairA||t>stairB){
   B(7.215*sin(t),7.215*cos(t),upper-.572,.179,.168,.107,0xffe0a6,bulb,.883,t)
   B(9.749*sin(t),9.749*cos(t),upper-.584,.224,.217,.112,0xffeeaf,bulb,.789,t)
  }
  B(8.149*sin(t),8.149*cos(t),10.391,.173,.171,.124,0xffe0ac,bulb,.843,t)
 })
 const levels=23,rise=(upper-floorY)/levels
 spans(stairA,stairB,levels,(a,b,t,i)=>{
  const y=floorY+(i+1)*rise,r=(inner+outer)*.5
  // 外弧比内弧长。窄碰撞踏步配合放射形石板，转弯时台阶的高度一致。
  B(r*sin(t),r*cos(t),y-rise-.38,.774,outer-inner,rise+.361,0x806e62,stone,0,t)
  arc(a,b,1,inner-.081,outer+.093,y-.38,y,0x87705a,0xe1d7c7,0xd8d4c9,0xc5b9a9)
  beam(pt(a,inner+.008,y+.009),pt(a,outer-.011,y+.009),.034,0x645749)
  if(i<6)B(r*sin(t),r*cos(t),floorY,.832,outer-inner-.086,y-floorY-.281,0xaa8d65,stone,0,t)
 })
 for(let r of [inner-.039,outer+.008]){
  const hy=t=>floorY+.101+clamp((t-stairA)/(stairB-stairA),0,1)*(upper-floorY)
  innerRails(stairA,stairB,23,r,hy)
  spans(stairA,stairB,23,(a,b,t)=>{
   beam(pt(a,r,hy(a)-.322),pt(b,r,hy(b)-.322),.32,0xb2ada3)
  })
 }
 // 演奏区的钢琴盖沿长边掀起，键盘在弧面琴尾对侧。无音轨。
 at(-.156,.743,2.356,()=>{
  const ebony=0x25252c,key=0xf5eee1,bass=0x2e3035
  for(let [x,z] of [[-1.067,.962],[1.062,.963],[-.741,-2.135]]){
   B(x,z,.021,.279,.288,1.332,ebony)
   B(x,z,.014,.304,.306,.13,0xb5905a)
   B(x,z,1.164,.416,.419,.212,bass)
  }
  for(let n=0;n<9;n++){
   const z=.617-n*.396,edge=1.307-.056*n-.944*max(0,n-3)/5,c=(-1.286+edge)*.5,w=edge+1.286
   B(c,z,1.294,w,.43,.401,ebony)
   B(c,z,1.673,w-.132,.35,.119,0x995f36)
   B(c,z,1.786+(.484+.39*c),w*1.083,.433,.102,0x282931,overheadSteel,.387)
  }
  for(let s of duo)B(1.283*s,1.14,1.258,.119,.911,.598,ebony)
  B(0,1.195,1.281,2.533,.772,.172,ebony)
  for(let k=0;k<28;k++){
   const u=(k-13.5)*.086
   B(u,1.183,1.445,.081,.659,.063,key)
   if(![2,6].includes(k%7))B(u+.043,1.056,1.488,.056,.389,.086,0x26262b)
  }
  B(0,.84,1.497,2.416,.149,.211,ebony)
  B(.063,.647,1.687,1.289,.134,.493,ebony)
  B(.119,.746,1.755,.919,.071,.394,0xded3be)
  B(.154,.785,1.752,.027,.048,.381,bass)
  overheadBar(.914,.162,1.721,1.074,-.454,2.587,.072,0x7a5137)
  B(.026,2.491,.788,1.367,.803,.249,0x34343b)
  for(let s of duo)for(let k of duo)B(s*.558,2.487+k*.279,.011,.139,.14,.812,bass)
 },floorY)
 for(let j=0;j<12;j++){
  const t=-.452-j*.179,r=5.217
  if(j===6)continue
  at(r*sin(t),r*cos(t),t,()=>{
   B(0,0,.719,.953,.841,.177,chairs)
   B(0,.361,.825,.924,.17,.788,chairs)
   for(let s of duo)B(.347*s,.011,.003,.087,.661,.757,0x5b6369)
  },floorY)
 }
 // 底层暗灰基座、北面窄窗和悬挑白弧下露出的圆柱。
 arc(-2.417,2.932,40,11.765,12.335,.051,5.921,side,iron,iron,accent,stone)
 spans(3.435,5.361,11,(a,b,t,i)=>{
  const r=12.372,x=sin(t)*r,z=cos(t)*r
  if(i===8){
   at(x,z,t,()=>gateGlass(1.965,3.427,.142,0x294650,iron,2),.093)
  }else{
   B(x,z,.851,i%3===1?1.318:.661,.142,2.872,0x34484e,curtain,.318+i*.039,t)
   B(x,z,1.961,i%3===1?1.329:.681,.166,.093,steel,cornice,0,t)
  }
 })
 spans(.022,TAU+.022,22,(a,b,t,i)=>{
  const r=13.601
  B(sin(t)*r,cos(t)*r,.012,.456,.452,max(1.103,bend(t)+.432),post,cornice,0,t)
  B(sin(t)*r,cos(t)*r,bend(t)+.213,3.759,2.396,.311,side,0,0,t)
  if(t>2.158&&t<6.219){
   B(13.356*sin(t),13.356*cos(t),bend(t)+.561,.359,.367,top(t)-bend(t)-.132,post,cornice,0,t)
  }
 })
 arc(0,TAU,64,11.933,15.197,t=>bend(t)+.062,t=>bend(t)+2.131,shell,deck,under,side)
 arc(0,TAU,64,14.828,15.297,bend,t=>bend(t)+2.511,shell,lip,under,side)
 panes(2.127,5.736,39,12.302,t=>bend(t)+2.12,t=>top(t)+.155,[.624],0x2d424c)
 arc(2.312,4.427,22,14.938,15.039,t=>bend(t)+2.51,t=>bend(t)+3.089,0x607778,steel,under)
 rail(2.312,4.427,22,15.04,t=>bend(t)+2.483,.677,steel,.064)
 // 南偏西的高窗夹在白檐断口之间。短檐下的玻璃一直落到下带顶缘。
 panes(5.724,6.358,10,15.061,t=>bend(t)+2.133,t=>top(t)+.587,[.498],0x294653)
 arc(5.759,6.247,9,14.576,15.536,7.709,8.207,lip,shell,under)
 arc(5.587,6.391,11,11.671,15.356,9.571,10.514,shell,lip,under)
 arc(2.048,5.694,40,11.671,15.262,t=>top(t)+.057,t=>roofY(t)-.384,shell,0xc2c3be,0x9ca09f,side)
 arc(2.048,5.694,40,14.883,15.331,top,roofY,shell,lip,under,shell)
 arc(5.665,6.257,10,9.873,15.063,11.21,12.196,shell,lip,under,side)
 // 下折的东南侧独立短楼面有一列长窄窗，前面留出可见的弧形露台。
 arc(.097,2.137,24,11.671,12.892,3.661,10.057,side,0x7c7e7d,iron,side,stone)
 panes(.082,.896,12,12.969,4.731,8.569,[.604],0x2e434b)
 rail(.059,1.024,12,13.911,t=>max(4.029,bend(t)+2.13),.821,steel,.069)
 arc(.094,1.268,13,12.005,13.397,8.492,10.345,0x575c5d,side,iron)
 for(const t of [1.023,1.148,1.339,1.738,1.863]){
  B(sin(t)*12.944,cos(t)*12.944,5.917,.596,.185,3.134,0x2b3d46,curtain,.383,t)
 }
 arc(.948,2.213,15,12.07,13.727,9.396,10.462,shell,lip,under)
 ring(0,0,10.502,8.351,6.871,.551,0x757979,roof,49)
 arc(2.077,5.954,33,6.847,14.958,11.011,t=>roofY(t)-.418,0x818381,0xd3d2c8,0xc4c7c3)
 arc(2.042,5.96,33,6.86,7.073,t=>roofY(t)-.443,t=>roofY(t)-.037,iron,shell,side)
 arc(5.929,8.353,22,7.329,10.616,10.678,11.113,side,0x626665,iron)
 for(let i=0;i<8;i++){
  const t=3.253+i*.317,r=8.327+(i%3)*.614,y=roofY(t)-.481
  B(r*sin(t),r*cos(t),y,.963,.72,.453,concrete,cornice,0,t)
  B(r*sin(t),r*cos(t),y+.421,1.003,.768,.085,steel,screenWall,0,t)
 }
 for(let j=0;j<3;j++){
  const t=.193+.411*j
  at(10.633*sin(t),10.633*cos(t),t,()=>{
   for(let s of duo){
    B(s*.811,0,10.297,1.449,1.752,1.333,steel,cornice)
    B(s*.811,0,11.611,1.403,1.714,.148,side,screenWall)
   }
  })
 }
 arc(5.954,7.589,19,9.394,10.775,10.763,11.208,side,0x686e70,iron)
 rail(.027,1.024,10,11.647,10.071,1.231,0x53585a,.058)
 // 圆顶低矮，外缘为一圈米色踏道，再向外才是暗色筒壁。sj875 能数出放射状窗棂。
 at(.993,-.502,0,()=>{
  body(6.081,10.337,12.436,iron,28)
  arc(0,TAU,40,4.957,6.192,10.859,12.63,iron,sand,iron)
  arc(0,TAU,40,4.512,4.942,12.615,13.107,accent,0x577888,iron)
  spans(0,TAU,24,(a,b,t,i)=>{
   for(const [r,s,h,j]of [[4.768,3.086,13.116,13.527],[3.086,1.375,13.527,13.819],[1.375,.161,13.819,13.897]]){
    face4(pt(a,r,h),pt(b,r,h),pt(b,s,j),pt(a,s,j),i%2?0x577a8f:0x5b7f9a,pane,.413+(i%5)*.078)
    face4(pt(b,r,h-.032),pt(a,r,h-.032),pt(a,s,j-.032),pt(b,s,j-.032),i%2?0xb7d0dc:0xc5d7de,pane,.387+(i%4)*.093)
    beam(pt(a,r,h+.031),pt(a,s,j+.031),.068,iron)
    beam(pt(a,r,h+.041),pt(b,r,h+.041),.055,iron)
   }
  })
  disc(0,0,13.706,.484,.215,accent,cornice,8)
 })
 // 同一组踏步同时承托弧形平台与敞门。实拍两边的金属栏杆在平台折回。
 arc(2.424,3.728,19,10.745,15.529,.036,floorY,concrete,0x95948e,side)
 band(2.424,3.728,21,13.62,3.662,.031,floorY-.052,concrete,stone)
 for(let k=0;k<6;k++){
  const r=15.484+.297*k,y=.843-.147*k
  arc(2.776,3.437,12,r,r+.306,0,y,concrete,0xaaa8a0,side,side,stone)
  band(2.776,3.437,14,r+.144,.321,.011,y-.025,concrete,stone)
  bar(2.785,3.424,14,r+.298,y-.026,.034,0xd8d7cf)
 }
 for(const t of [2.801,2.916,3.416]){
  for(let k=0;k<5;k++){
   const r=15.017+k*.602,y=1.025-.23*k
   B(r*sin(t),r*cos(t),y-.17,.068,.073,1.151,steel,cornice)
   if(k<4)for(let h of [.931,.498])beam(pt(t,r,y+h),pt(t,r+.602,y+h-.23),.071,steel)
  }
 }
 rail(3.433,3.728,5,15.364,floorY,.938,steel,.068)
 rail(2.431,2.767,5,15.412,floorY,.938,steel,.068)
 panes(2.457,2.997,7,12.637,floorY,5.728,[.649],0x324a54)
 panes(3.284,3.58,4,12.637,floorY,5.728,[.649],0x324a54)
 panes(2.996,3.285,4,12.637,4.561,5.73,[.52],0x384e58)
 at(0,-12.553,PI,()=>{
  for(let s of duo){
   B(s*1.774,.043,floorY,.168,.228,3.639,steel)
   B(s*1.768,-.794,floorY+.043,.115,1.644,3.363,0x37505b,curtain,.582)
   B(s*1.767,-1.584,floorY+.029,.147,.11,3.464,iron)
   for(let y of [.11,1.31,3.34])B(s*1.771,-.781,floorY+y,.162,1.607,.115,steel)
   for(let y of [1.064,1.833])B(s*1.644,-1.329,floorY+y,.233,.077,.076,steel)
   B(s*1.543,-1.329,floorY+1.01,.084,.079,.932,steel)
  }
  B(0,.075,4.437,3.731,.285,.173,iron)
  B(0,.169,4.433,2.112,.171,.084,0xffe8b4,bulb,.793)
 })
 // 断檐与带状铝板上有窄拼缝。南边透过缺口能看见横向拉结。
 spans(2.051,5.694,35,(a,b,t)=>{
  const y=top(t),x=sin(t),z=cos(t)
  B(15.323*x,15.323*z,y+.041,.035,.054,roofY(t)-y-.099,0xd5d8d4,cornice,0,t)
  B(15.287*x,15.287*z,bend(t)+.087,.037,.053,2.367,0xd5d5cf,cornice,0,t)
  if(t>3.873&&t<5.683&&sin(t*51)>.3)B(14.311*x,14.311*z,y-.059,.151,.279,.166,0xffefd2,bulb,.68,t)
 })
 spans(5.732,6.297,7,(a,b)=>{
  beam(pt(a,12.391,11.068),pt(b,14.884,11.068),.08,iron)
  beam(pt(b,12.391,11.114),pt(a,14.884,11.114),.08,iron)
 })

}


// 两圆之间的斜廊和音乐学院西门。d74 与 sj871 能看到挑空部位、坡道和入口石。
function enlingWalkway({pt,beam,face4,spans,arc,bar,rail,body}){
 const warm=0xecece7,top=0xf6f6f1,iron=0x374044,dark=0x272f34,grey=0x778387,stonework=0xb5b4aa
 const sx=-43.65,sz=25.84
 function section(t,s){
  const a=.732-.432*t,z=16.673-8.528*t-.721*sin(PI*t)
  const x=-34.123+14.229*t
  const width=s*(2.273+.45*cos(TAU*t))
  return [x+width*sin(a),7.018-2.053*t,z+width*cos(a)]
 }
 const step=(p,h)=>[p[0],p[1]+h,p[2]]
 spans(0,1,13,(a,b,t,i)=>{
  const l=section(a,1),r=section(b,1),u=section(a,-1),v=section(b,-1)
  face4(l,u,v,r,iron,cornice)
  face4(step(l,.314),step(r,.314),step(v,.314),step(u,.314),grey,roof)
  for(let s of duo){
   const L=section(s>0?a:b,s),R=section(s>0?b:a,s)
   const N=section(s>0?a:b,s*.892),P=section(s>0?b:a,s*.892)
   face4(step(L,-.046),step(R,-.046),step(R,2.033),step(L,2.033),warm,cornice)
   face4(step(L,2.033),step(R,2.033),step(P,2.033),step(N,2.033),top,cornice)
   face4(step(N,2.033),step(P,2.033),step(P,.195),step(N,.195),stonework,cornice)
  }
  const [x,y,z]=section(t,0)
  B(x,z,y+.121,1.082,2.406,.087,grey,cornice,0,.732-.432*t)
 })
 // 斜廊外端的椭圆包柱底部是竖向百叶，后侧一面抹白。
 at(-30.679,14.592,.6,()=>{
  B(0,0,0,2.116,2.109,6.638,dark,6)
  arc(0,TAU,20,.031,1.698,2.89,6.687,warm,iron,iron)
  spans(0,TAU,22,(a,b,t,i)=>B(1.563*sin(t),1.563*cos(t),0,.115,.192,2.977,grey,cornice,0,t))
 })
 at(-23.912,10.325,.426,()=>{
  B(0,0,0,1.996,3.158,5.772,iron,screenWall)
  for(let i=0;i<12;i++)B(-1.032,(i-5.5)*.262,0,.172,.098,5.719,0x6b706f,cornice)
 })
 // 小圆西北角的斜坡贴着扶手返身，平台上保留步行出入口。
 own('music',()=>at(sx,sz,0,()=>{
  const rise=t=>.035+.959*(t-2.439)/.427
  arc(2.439,2.866,14,15.596,17.325,.022,rise,0xa5a39e,0xbcb7ad,iron)
  rail(2.439,2.866,14,17.228,rise,.871,grey)
  rail(2.439,2.764,12,15.724,rise,.871,grey)
  arc(2.746,2.875,6,13.899,15.604,.011,.975,stonework,0xa4a39e,grey)
 }))
 // 西门的两段玻璃雨篷和收边檐下的成排金属柱。
 for(let i=-2;i<=2;i++){
  const t=4.651+i*.117
  at(20.931*sin(t),20.931*cos(t),t,()=>{
   gateGlass(2.321,3.673,.17,0x2a4349,iron,2)
   B(0,2.072,3.641+(i%2)*.026,2.625,4.723,.145,0x789191,pane,.323)
   for(let s of duo)B(1.302*s,2.147,3.591,.107,4.961,.156,dark,cornice)
   B(0,4.449,3.563,2.881,.11,.243,dark,cornice)
   B(-1.321,3.897,.017,.235,.241,3.661,iron,cornice)
  })
 }
 // 音乐学院校友活动与来访合影中，刻字的正面偏平，石脊从左向右下落，
 // 右下方坠成一块灰褐色斜面。用少量折面拼出不规整的轮廓。
 at(-29.973,-1.913,4.283,()=>{
  const front=[[-2.792,.069,.411],[-.57,.019,.587],[2.979,.045,.337],
   [2.803,.686,.532],[2.594,1.414,.599],[2.392,1.767,.572],[2.041,2.042,.506],
   [1.381,2.103,.593],[.716,2.193,.56],[.157,2.423,.511],[-.713,2.818,.431],
   [-1.402,2.884,.536],[-2.321,2.76,.459],[-2.936,2.581,.377],[-2.994,2.136,.536],
   [-2.905,1.021,.69]]
  const ridge=front.map(([x,y,z],i)=>[x*1.025+.074,y*1.023,-.259+.081*sin(i*1.65)])
  const back=ridge.map(([x,y],i)=>[x*.912-.075,y*.906,-.578+.086*cos(i*1.6)])
  B(-.462,.001,.031,4.503,.729,1.861,0x71695b,stone)
  for(let i=0;i<front.length;i++){
   const j=(i+1)%front.length,a=front[i],b=front[j],u=ridge[i],v=ridge[j]
   const p=back[i],q=back[j]
   face4([-.434,1.359,.729],a,b,b,[0x837768,0x857965,0x8b806e,0x807668][i%4],6)
   face4(b,a,u,v,[0x8c8170,0x908575,0x7f7565][i%3],6)
   face4(v,u,p,q,[0x756958,0x877960,0x766a57][i%3],6)
   face4([-.422,1.256,-.734],q,p,p,0x7f715d,6)
  }
  lettering(-.471,.742,1.293,'音乐学院',3.243,.732,0xeabc62,false,false,true)
  for(let j=-4;j<=4;j++){
   const c=[0x789042,0x7c7541,0x638248,0x567137][(j+4)%4]
   bush(j*.693,1.117+.116*cos(j*1.531),.894+.147*cos(j*1.913),c)
  }
 })
}

// 504 西门是面向支路的开敞花岛，并无一道把两个音乐厅隔开的围墙。
// a105 的白色弧形标牌与台阶成对，a90 南面的设备庭院贴着文景路树带。
function enlingPlanting(){
 const before=seed
 const {arc,rail,spans}=enlingCurves()
 const border='#cec9c1',walk='#d2cfc5',grass='#8dab5f'
 const coords=ps=>ps.map(p=>dot(...p))
 const paint=(ps,c)=>fill(coords(ps),c)
 const path=(ps,w,c)=>track(coords(ps),w,c,null,true)
 const curve=(x,z,r,a,b,n=18)=>Array.from({length:n+1},(_,i)=>[x+r*sin(lerp(a,b,i/n)),z+r*cos(lerp(a,b,i/n))])
 const plant=(ps,color=grass)=>{
  path([...ps,ps[0]],.41,'#b5b6a1')
  paint(ps,color)
 }
 // 南面服务庭院，环形采光井外面另有两道弯曲挡板。
 paint([[-59.111,-35.499],[52.315,-35.364],[52.201,26.309],[32.137,32.669],[-15.215,40.876],[-57.187,31.194]],'#adb0a8')
 paint([[-56.364,-6.415],[-9.875,-23.041],[28.253,-21.423],[32.102,32.541],[-45.113,44.335],[-56.116,35.413]],'#c4c1b8')
 for(let i=-5;i<7;i++)path([[-22.484+i*3.512,21.83],[-21.429+i*3.512,36.36-i*.548]],.039,'#aba99e')
 at(-22.431,32.029,0,()=>{
  const r=3.457
  groundKeep(X,Z,2*r+.472,2*r+.472,A)
  arc(0,TAU,28,.006,r,.02,.143,0x666968,0x444e51,0x44484a)
  arc(0,TAU,28,r,r+.236,.017,.327,0x929694,0xadb2b1,0x676e71)
  rail(0,TAU,18,r+.107,.301,.712,0x798487,.068)
  for(let s of duo)B(s*.789,-2.945,.131,.851,.476,.552,0xd7d5d0,cornice,0,s*.262)
 })
 at(-14.213,60.132,.186,()=>{
  arc(2.754,3.42,15,22.143,22.822,.019,.914,0x515354,0x797a76,0x4e5151)
  rail(2.791,3.398,10,22.595,.887,.364,0x989996,.071)
 })
 at(-43.65,25.84,0,()=>{
  arc(-.754,-.129,13,15.858,16.287,.021,1.153,0x5d6261,0x848582,0x535856)
  arc(-1.428,-.961,10,15.872,16.259,.013,2.36,0x575b5b,0x6f7473,0x4c5252)
 })
 // 斜廊后端的非机动车、院子弧边和设备箱。廊下正中留空。
 for(let i=0;i<4;i++)parkedCycle(-31.703+1.23*i+(i?0:.31),19.027-.647*i+(i?0:.407),-.895+.148*i,[0x526870,0x386e6c,0x835340,0x5c6b75][i],i%2===1)
 for(let i=0;i<4;i++){
  const t=.44+i*.096
  B(sin(t)*25.807,cos(t)*25.807,.021,1.732,.852,1.586,0x94999a,screenWall,0,t)
  B(sin(t)*25.807,cos(t)*25.807,1.596,1.764,.883,.116,0xb2b4af,6,0,t)
 }
 // 西支路折入乐院石刻前，再拐向小圆平台。路沿止于铺地两端。
 const drive=[[-37.065,-36.72],[-36.953,-22.83],[-37.381,-10.84],[-38.842,1.715],[-43.845,5.114],[-52.14,6.822],[-59.434,7.429]]
 path(drive,6.717,'#d7d1c5')
 path(drive,5.911,'#858582')
 path([[-39.073,2.008],[-34.314,5.189],[-29.249,9.382]],4.843,walk)
 paint([[-57.96,6.556],[-39.637,2.316],[-32.376,7.894],[-32.615,15.392],[-55.167,19.836]],border)
 // 入口石旁的短灯和浅灰侧石。石背和雨篷之间有一条单独的步道。
 const bed=[[-33.761,-11.19],[-24.471,-10.918],[-24.837,-6.174],[-32.197,-7.552],[-33.792,-7.822]]
 const island=[[-33.829,-5.318],[-29.849,-5.299],[-27.077,-4.956],[-24.406,-1.465],
  [-24.721,1.931],[-26.534,6.792],[-29.969,5.312],[-32.794,3.709],[-35.407,2.227],
  [-35.783,1.833],[-35.809,1.417],[-34.498,-4.61]]
 const kerb=(ps,col)=>{
  plant(ps,col)
  for(let j=0;j<ps.length;j++){
   const a=ps[j],b=ps[(j+1)%ps.length]
   stroke(...a,...b,.018,.219,.149+.008*(j%2),0xc2c1b9,stone,.074)
  }
 }
 path([[-37.911,-6.576],[-31.424,-6.403],[-27.038,-5.619],[-24.033,-4.549]],2.169,'#cac8be')
 kerb(bed,grass)
 kerb(island,'#88a454')
 for(let [x,z]of [[-33.705,-4.468],[-34.431,-2.31],[-35.187,.714],[-33.223,2.848],[-29.194,4.945],[-31.162,-8.044]]){
  B(x,z,.006,.139,.141,.594,0x384347,cornice)
  B(x,z,.574,.146,.147,.216,0xfff5d4,bulb,.498)
  B(x,z,.776,.163,.166,.051,0x374041,6)
 }
 for(const [x,z,h,t] of [[-25.776,.899,7.184,.375],[-27.812,5.627,4.327,.737],[-31.704,2.944,4.878,.55],[-29.753,-8.324,5.351,.313]]){
  tree(x,z,h,t,{crown:.843})
 }
 for(const [x,z]of [[-25.776,.899],[-27.812,5.627],[-31.704,2.944],[-29.753,-8.324]]){
  for(let i=0;i<3;i++){
   const a=.266+i*TAU/3
   overheadBar(x+.739*sin(a),z+.742*cos(a),.08,x+.115*sin(a),z+.112*cos(a),1.759,.082,0x916f4b)
  }
  B(x,z,1.512,.427,.424,.119,0x296e63,cornice)
 }
 for(let [x,z,w] of [[-25.613,-.829,1.069],[-26.527,-1.372,1.428],[-27.733,.22,1.734],[-29.666,2.343,1.268],[-30.379,2.582,1.667]])bush(x,z,w,0x4d793c)
 for(let i=0;i<4;i++)parkedCycle(-28.188-i*1.039,7.418-.439*i,2.335-.051*i,[0xddaa34,0x497b83,0xe2ac2b,0xc3c5be][i],i===3)
 // 505 门旁齐腰的红叶绿篱、两株樱花和旁边留出的车位。
 plant([[-58.725,9.282],[-50.672,8.396],[-49.17,13.098],[-56.472,18.731],[-59.029,16.823]],'#779b57')
 for(let i=0;i<8;i++)bush(-58.46+i*1.038,10.218-i*.121,1.36,0x954733)
 tree(-51.133,10.935,5.677,.916,{crown:1.166})
 tree(-55.788,12.763,6.969,.971)
 // 主厅两侧与北门前坪的深浅铺地。
 const fore=[[-32.921,-36.254],[26.765,-36.258],[31.226,-31.829],[30.79,-15.506],[23.773,-7.749],[-19.633,-10.141],[-32.766,-21.899]]
 path([...fore,fore[0]],.637,'#a7a69e')
 paint(fore,'#d1cec5')
 for(let j=0;j<5;j++)path([[-31.739,-35.582+1.414*j],[26.593,-35.582+1.414*j]],.058,'#bdb9b0')
 for(let j=-9;j<=9;j++)path([[j*2.951,-35.933],[j*2.951,-27.721]],.059,'#b8b7af')
 path(curve(0,0,29.446,2.21,4.071),.201,'#b2aca3')
 plant([[-32.94,-21.523],[-25.62,-23.388],[-21.44,-17.271],[-25.279,-11.054],[-33.618,-11.57]])
 for(let j=0;j<2;j++)tree(-30.164+j*4.955,-17.775+j*2.061,7.266+j*.862,.431+j*.336)
 hedge(-32.531,-12.349,-31.858,-20.493,1.166,.991,0x628448)
 plant([[32.246,-31.637],[52.716,-34.521],[52.284,23.213],[40.776,27.468],[34.32,19.981],[37.11,-14.928]],'#8aaa57')
 path([[35.657,-36.665],[35.591,-25.737],[34.889,-14.466],[33.971,10.327],[34.35,23.003]],6.469,'#8d8c86')
 path([[32.105,-35.488],[32.01,-25.771],[31.36,-14.581],[30.464,10.519],[30.893,23.071]],.819,'#c7bfb3')
 for(let j=0;j<6;j++)tree(42.96-1.838*sin(j*.827),-30.699+j*8.811,8.482+(j%3)*.832,.201+j*.131)
 hedge(38.817,-27.68,38.013,19.698,1.277,1.035,0x507443)
 for(let j=0;j<3;j++)tree(28.867,-16.351+j*9.253,6.148+1.022*j,.265+.177*j,{crown:.761})
 // 草坪前缘的小弧坪在主路以北，路缘停放区在它的东侧。
 const apron=[[-11.84,-42.173],[3.753,-42.173],...curve(-4.044,-41.866,7.831,H,3*H)]
 paint(apron,'#e7e0d2')
 path(curve(-4.044,-41.866,6.484,H+.083,3*H-.083),.427,'#b2b2a7')
 for(let i=0;i<7;i++){
  rect(23.986+2.526*i,-60.296,2.409,4.355,'#b9b7ac')
  rect(23.986+2.526*i,-60.452,2.053,3.984,'#a2a69a')
  if(i===1||i===5)northParkedHatchback(19.986+2.526*i,-44.366,i===1?.044:PI-.019,i===1?0x515968:0xd4d6d4)
 }
 // 校方 2024 年航拍里的临街乔木种在排水沟内侧，弧墙与水面之间仍有一条窄路。
 const along=(x,k=0)=>39.078-.179*x+k
 path([[-58.91,along(-58.91)],[35.232,along(35.232)]],4.329,'#858f79')
 path([[-58.91,along(-58.91)],[35.232,along(35.232)]],3.743,'#75964b')
 hedge(-58.041,along(-58.041,-1.42),34.878,along(34.878,-1.42),.787,.908,0x547338)
 for(let i=0;i<15;i++){
  const x=-56.773+i*6.346,z=along(x,.174+.351*sin(i*1.835))
  tree(x,z,6.276+1.385*sin(.176+2.673*i),.229+.043*i,{crown:1.147})
 }
 // 保留道路中心和两端的交点，步行视角能看到室外石铺地与车行道的材质分界。
 rect(0,-55,110.82,5.08,'#878783')
 rect(0,-52.429,110.73,.139,'#a5a6a1')
 rect(0,-57.494,110.64,.131,'#b7b5ad')
 seed=before
}


// 501、502。从北向南俯拍的 138 秒画面能看到两段弧形附楼止于侧广场，南端向中轴收拢。
// 101.8 秒的北立面是四扇与两扇窄窗，137.66 秒朝南面能看到斜玻璃、暗色矮墙和端部门厅。
function libraryCrescent(s){
 const east=s>0,N=18,top=4.767,ivory=0xe3dece,frame=0xd5d9d4
 const warm=0x645e51,ledge=0x908c7f,granite=0x55544e,steel=0x676e6f
 const glass=0x40616b,dark=0x2c454f,cap=0xc7c4b7
 const zFront=east?37.713:37.657,zBack=east?8.304:8.526
 const lip=east?29.734:29.527,outer=east?51.707:51.226
 const jamb=13.277,r=36.649,a0=Math.asin(jamb/r),a1=Math.acos(zBack/r)
 // 侧墙用相连的四边形收口。内壁为同心弧，外层玻璃的上缘逐段内退。
 function section(t){
  const a=lerp(a0,a1,t),u=1-t
  const x=lip*u*u*u+3*t*u*(43.14*u+50.773*t)+outer*t*t*t
  const z=zFront*u*u*u+3*t*u*(32.318*u+21.445*t)+zBack*t*t*t
  const dx=sin(.292+t*1.203),dz=cos(.292+t*1.203)
  const inside=[s*r*sin(a),r*cos(a)]
  function shell(k){return [s*(x-dx*k*(.524+.476*t)),z-dz*k*(1-t*t)]}
  const upper=shell(1.729)
  return {inside,lower:shell(0),upper,shell,roofPoint:f=>inside.map((p,i)=>lerp(p,upper[i],f))}
 }
 function sheet(a,b,c,d,col,k,up=false){
  let verts=[a,b,c,d].map(([x,z,y])=>{const [u,v]=dot(x,z);return [u,Y+y,v]})
  const [p,q,h]=verts.slice(0,3).map(v=>new T.Vector3(...v))
  let n=q.sub(p).cross(h.sub(p)).normalize()
  if(up?n.y<0:n.x*s<0){verts.reverse();n.negate()}
  const start=facets.p.length/3,color=rgb(col)
  for(let [j,v] of verts.entries()){
   facets.p.push(...v);facets.n.push(n.x,n.y,n.z)
   facets.c.push(...color,k);facets.code.push(part,.427)
   facets.uv.push(j===1||j===2?1:0,j>=2?1:0)
  }
  facets.i.push(start,start+1,start+2,start,start+2,start+3)
 }
 function run(a,b,y,w,h,c,k=6){stroke(...a,...b,y,w,h,c,k,.028)}
 for(let i=0;i<N;i++){
  const a=section(i/N),b=section((i+1)/N)
  const mid=section((i+.5)/N),u=mid.inside,v=mid.lower
  const ang=atan2(v[0]-u[0],v[1]-u[1]),len=hypot(v[0]-u[0],v[1]-u[1])
  cover((u[0]+v[0])*.5,(u[1]+v[1])*.5,2.032,len,ang,.313)
  // 内、外基座直接参与步行碰撞。玻璃分格沿折面排布，不在地表上叠片。
  run(a.inside,b.inside,.017,.315,top,0x514f47,stone)
  run(a.lower,b.lower,.019,.301,1.261,warm,stone)
  run(a.lower,b.lower,1.206,.437,.151,0xa9a397)
  const ux=(a.inside[0]+b.inside[0])*.5,uz=(a.inside[1]+b.inside[1])*.5
  const da=atan2(a.inside[1]-b.inside[1],b.inside[0]-a.inside[0])
  const w=hypot(a.inside[0]-b.inside[0],a.inside[1]-b.inside[1])
  at(ux,uz,da,()=>{
   B(0,-.127*s,.694,w-.169,.149,3.32,glass,curtain,.195+.502*(i%4===0))
   B(0,-.174*s,3.323,w-.068,.166,.074,ledge,6)
   B((w*.5-.053),-.159*s,.577,.128,.367,3.566,steel,6)
  })
  const gap=1.729
  for(let j=0;j<4;j++){
   const y=1.332+j*.796,k=j*gap*.25
   const a0=a.shell(k),b0=b.shell(k),a1=a.shell(k+gap*.25),b1=b.shell(k+gap*.25)
   sheet([...a0,y],[...b0,y],[...b1,y+.796],[...a1,y+.796],i%4===1?0x8ba1a4:0x849b9f,6)
   if(j>0)run(a0,b0,y-.029,.103,.071,j===2?0xb8c4c3:0x9cacaf)
  }
  overheadBar(...a.lower,1.282,...a.upper,4.573,i%3===0?.102:.062,0xbcc8ca)
  run(a.upper,b.upper,4.491,.285,.328,cap)
  sheet([...a.inside,top],[...b.inside,top],[...b.upper,top],[...a.upper,top],i%3?0xbfbbad:0xc6c3b6,roof,true)
  run(a.inside,b.inside,4.773,.348,.323,ledge)
  run(a.upper,b.upper,4.801,.246,.181,ivory)
  if(i%3===0)run(a.inside,a.upper,4.764,.052,.062,0xa5a494)
  // 俯视可识别两段相互错开的狭长绿槽，其间留一处断口。
  if(i>0&&i<8||i>9&&i<17){
   run(a.roofPoint(.361),b.roofPoint(.361),4.797,.836,.081,0x7e8558,pine)
   for(let k of [.329,.395])run(a.roofPoint(k),b.roofPoint(k),4.778,.134,.199,ivory)
  }
 }
 // 北端灰石短墙，在贴近主馆的一侧留出有顶通廊。
 const tail=section(1),to=tail.inside[0]*s,backSpan=outer-to
 at(s*(to+outer)*.5,zBack,PI,()=>{
  B(0,0,.022,backSpan+.188,.74,5.137,granite,stone)
  B(s*2.177,.066,4.944,backSpan+4.671,.91,.358,ledge,6)
  B(s*2.194,.131,5.269,backSpan+4.796,.994,.132,frame,6)
  const edge=backSpan*.5
  B(s*(edge+4.357),-.402,0,.479,1.829,5.003,granite,stone)
  B(s*(edge+2.111),-1.295,4.157,4.797,3.007,.887,warm,stone)
  B(s*(edge+1.929),-.026,4.123,4.53,.926,.166,0x929080,6)
  for(let side of duo)B(s*(edge+2.152)+side*1.08,-.664,4.064,.487,.297,.098,0xffedca,bulb,.658)
  for(let i=0;i<(east?4:2);i++){
   const x=s*(edge-2.123-i*1.643)
   B(x,.342,.941,1.024,.167,2.826,frame,6)
   B(x,.427,1.047,.831,.085,2.615,glass,curtain,.163+.282*(i%3))
   for(let y of [1.843,2.745])B(x,.473,y,.904,.07,.078,frame,6)
   B(x,.472,.816,1.149,.236,.137,ledge,6)
  }
  B(0,.389,.017,backSpan+.238,.243,.384,warm,stone)
  B(-s*(edge-.794),-.937,4.438,.537,1.317,.326,granite,6)
  for(let i=0;i<4;i++)B(-s*(edge-.794),-.407-.329*i,4.558,.289,.241,.447,steel,6)
 })
 // 南面是灰褐色端墙。东翼为高侧窗和单门，西翼保留报告厅的双扇门。
 const width=lip-jamb,ci=section(0)
 at(s*(jamb+lip)*.5,zFront,0,()=>{
  B(0,-.361,.026,width+.171,1.166,5.226,warm,stone)
  B(0,-.273,4.984,width+.314,1.438,.265,ledge,6)
  B(0,-.319,5.254,width+.402,1.53,.117,cap,6)
  B(0,.188,.014,width+.181,.214,.308,granite,stone)
  const door=s*(east?3.225:3.046),w=east?2.441:4.128
  B(door,.282,.148,w+.401,.209,3.338,ivory,stone)
  B(door,.416,.186,w,.145,3.176,dark,curtain,.514)
  for(let k of [-.488,0,.488])B(door+w*k,.522,.19,.11,.14,3.19,frame,6)
  B(door,.541,2.873,w,.106,.088,frame,6)
  for(let sign of duo)B(door+sign*.162,.604,1.131,.059,.118,.665,0xe0ce9e,6)
  B(door,.64,.021,w+.533,.967,.159,cap,stone)
  if(!east){
   B(door,.286,3.648,5.622,.211,1.019,0x49433a,stone)
   lettering(door,.397,4.162,'学术报告厅',4.333,.661,0xf2eedd)
  }
  for(let [i,u] of (east?[-5.132,-3.04,-.875,5.832,7.048]:[-5.823,-3.462,-1.16,6.69]).entries()){
   const x=u*s,w=east&&i>=3?.981:1.611
   B(x,.263,.887,w,.182,2.332,frame,6)
   B(x,.358,.984,w-.171,.107,2.12,i%3===1?0x526966:0xbdc6b9,curtain,.284+i*.104)
   B(x,.406,2.437,w-.143,.088,.086,ivory,6)
   B(x,.297,3.417,w,.127,.838,cap,6)
   B(x,.374,3.497,w-.156,.083,.663,0x9faaa1,curtain,.532)
  }
 })
 run(ci.inside,[s*jamb,zFront],0,.362,5.028,warm,stone)
 run([s*lip,zFront],ci.upper,1.163,.238,3.48,ledge)
 sheet([...ci.inside,top],[s*jamb,zFront,top],[s*lip,zFront,top],[...ci.upper,top],0xbcb7a6,roof,true)
 for(let t of [ci,tail])overheadBar(...t.lower,1.244,...t.upper,4.682,.222,ivory)
}

function goldBizHall(){
 const brickMain=0x943e36,brickDark=0x78332d,brickTop=0x994037
 const trimWhite=0xf1ede3,trimBright=0xf8f5ee,plinthCol=0xb8b2a7,stepCol=0xc9c3b8
 const roofTile=0x928e86,roofCap=0x9e998e,roofSoffit=0x726c64,deckCol=0x92908a
 const glassWin=0x2d4048,glassFan=0x264963,glassDoor=0x294150
 const emblemGold=0xccad6c,emblemCore=0x35252d,hvacBody=0xb6bec2,hvacLouver=0x5c666e

 // 地面树障覆盖与阴影（仅覆建筑实体与前入口台阶，留出中庭空间 z1..12 与外围道路）
 cover(-25.25,3.7,14,27)
 cover(25.25,3.7,14,27)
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

 // 航拍近景显示，长窗收在水平白过梁下，拱内仍是红砖，中间有小花饰。
 function tallArchWin(x,z,ang,yBase,w,hRect,mode,key){
  at(x,z,ang,()=>{
   const r=w*.5,y=yBase+hRect
   B(0,.058,yBase+.102,w-.068,.114,hRect-.113,glassWin,sash,litVal(key))
   B(0,.144,yBase-.027,w+.386,.282,.17,trimWhite,cornice)
   B(0,.162,y-.118,w+.313,.295,.226,trimBright,cornice)
   B(0,.205,y-.154,.263,.351,.386,trimWhite,cornice)
   for(const s of duo)B(s*(r+.043),.118,yBase+.119,.161,.245,hRect-.125,trimBright,stone)
   // 正对草地的窗格最清楚，内院和侧墙用疏格。
   const cols=mode===2?6:4,rows=mode===2?15:9
   for(let k=1;k<cols;k++)B(-r+k*w/cols,.137,yBase+.109,k===cols/2?.062:.046,.053,hRect-.225,trimWhite,cornice)
   for(let k=1;k<rows;k++)B(0,.149,yBase+hRect*k/rows,w,.061,k%(rows/3)===0?.094:.047,trimWhite,cornice)
   const n=mode===2?8:6
   for(let k=0;k<n;k++){
    const a0=PI*k/n,a1=PI*(k+1)/n
    overheadBar(-(r+.03)*cos(a0),.133,y+(r+.03)*sin(a0),-(r+.03)*cos(a1),.133,y+(r+.03)*sin(a1),.164,trimWhite)
   }
   B(0,.14,y+r-.102,.264,.285,.313,trimBright,cornice)
   B(0,.103,y+r*.394-.072,.346,.136,.118,trimWhite,cornice)
   B(0,.101,y+r*.394-.172,.118,.132,.338,trimBright,cornice)
  })
 }

 // 顶层/肩部白色方框小窗（2盒实现立体白框+自动窗格）
 function squareWin(x,z,ang,y,w,h,seed){
  at(x,z,ang,()=>{
   B(0,.07,y-.10,w+.28,.14,h+.22,trimBright,cornice)
   B(0,.13,y,w,.10,h,glassWin,sash,litVal(seed))
  B(0,.19,y,.059,.049,h,trimBright,cornice)
  for(let k of [.391,.771])B(0,.196,y+h*k,w,.046,.067,trimWhite,cornice)
  })
 }

 // 1. 建筑主体体块
 // 1.1 中央主楼体 (x-9.8..+9.8, z-9.6..+3.0, 总檐高17.6, 屋脊21.6)
 B(0,-3.3,0,20.0,13.0,.95,plinthCol,stone)
 B(0,-3.3,.95,19.6,12.6,12.25,brickMain,fired)
 B(0,-3.3,13.20,20.3,13.3,.48,trimWhite,cornice)
 B(0,-3.3,13.68,19.4,12.4,3.42,brickTop,fired)
 B(0,-3.3,17.10,20.4,13.4,.50,trimWhite,cornice)

 // 1.2 中央前突门厅 (x-5.4..+5.4, z+3.0..+5.8，檐口以上为露台)
 for(let s of duo)B(s*3.72,4.48,0,3.56,2.96,.95,plinthCol,stone)
 // 门厅实墙分块围出真实1米进深门洞 (x-1.9..+1.9, z+4.8..+5.8)
 B(0,3.90,.95,10.8,1.80,12.25,brickMain,fired)
 for(let s of duo)B(s*3.65,5.30,.95,3.50,1.00,5.50,brickMain,fired)
 B(0,5.30,6.34,10.8,1.00,6.86,brickMain,fired)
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

 // 1.4 左右前伸短翼 (|x|18.5..32.0, 下三层 z-9.6..+17.0 进深26.6, 四层退台至 z+14.4)
 for(let s of duo){
  B(s*25.25,3.7,0,13.9,27.0,.95,plinthCol,stone)
  B(s*25.25,3.7,.95,13.5,26.6,11.30,brickMain,fired)
  B(s*25.25,3.7,12.25,14.2,27.3,.57,trimWhite,cornice)
  // 前端三层退台露台底板、砖女儿墙与白压顶 (z+14.4..+17.0, 不超z17.55)
  B(s*25.25,15.7,12.70,13.1,2.6,.16,deckCol,roof)
  B(s*25.25,16.82,12.82,13.5,.36,.74,brickDark,fired)
  B(s*25.25,16.86,13.56,13.8,.48,.20,trimWhite,cornice)
  for(let u of duo){
   let px=s*25.25+u*6.57
   B(px,15.52,12.82,.36,2.24,.74,brickDark,fired)
   B(px,15.52,13.56,.48,2.24,.20,trimWhite,cornice)
  }
  // 四层退台主体 (z-9.6..+14.4) 与挑檐
  B(s*25.25,2.4,12.82,13.3,24.0,3.63,brickTop,fired)
  B(s*25.25,2.4,16.45,14.3,25.0,.50,trimWhite,cornice)
 }
 // 实景细节：右翼前露台灰白设备箱群、左翼前露台白色栏杆
 B(23.6,15.55,12.86,4.2,1.65,1.28,hvacBody,cornice)
 B(23.6,15.55,14.14,4.3,1.72,.12,roofCap,roof)
 B(23.6,16.39,13.06,3.4,.08,.86,hvacLouver,screenWall)
 B(27.8,15.55,12.86,2.2,1.45,1.02,0x8f9aa2,cornice)
 B(27.8,15.55,13.88,2.3,1.52,.10,roofCap,roof)
 B(20.6,15.55,12.86,1.6,1.25,.88,hvacBody,cornice)
 // 东翼白风管向上折回红砖墙面，露台上另有深色散热器。
 for(let u of [22.816,25.197]){
  B(u,14.839,13.72,1.028,.728,2.134,hvacBody,cornice)
  B(u,14.721,15.677,1.07,.611,.516,trimWhite,cornice)
  B(u,14.561,16.073,1.04,.361,.195,trimBright,cornice)
  for(let y of [14.387,15.216])B(u,15.218,y,1.033,.078,.058,roofCap,cornice)
 }
 B(20.667,15.68,13.737,1.791,1.367,.518,0x657780,condenser)
 B(20.667,16.371,13.451,1.639,.089,.482,0x273844,screenWall)
 // 左翼露台简洁白栏杆
 B(-25.25,16.86,14.24,13.4,.12,.12,trimBright,cornice)
 for(let i=-3;i<=3;i++)B(-25.25+i*2.05,16.86,13.76,.12,.12,.48,trimBright,cornice)

 // 2. 灰瓦四坡屋顶
 // 中央主屋顶（脊高 21.64）
 hipRoof(0,-3.3,20.6,13.6,17.58,3.72,6,0,.04)
 // 左右前伸短翼四坡屋顶（脊高 20.15，出挑严守 |x|<32.5, z>-10.1）
 for(let s of duo){
  hipRoof(s*25.25,2.4,14.5,25.0,16.95,2.90,5,1,0)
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
  B(s*5.18,5.766,.95,.46,.196,12.25,0x7b655a,stone)
  for(let k=0;k<22;k++)B(s*5.177,5.813,1.01+k*.554,.551,.248,.491,trimWhite,cornice)
  B(s*9.66,2.98,.95,.34,.22,12.25,trimWhite,stone)
  B(s*9.60,2.88,13.68,.30,.20,3.42,trimWhite,stone)
  B(s*9.66,-9.58,.95,.34,.22,12.25,trimWhite,stone)
 }

 // CIID 项目实拍：双扇木门和小侧窗退到白石拱圈里面。门楣上方是半圆亮窗。
 const timber=0x5e2b22,stain=0x3d1d20,sill=0xd4d3cc,arch=0xf7f4ed,steel=0x303532
 B(0,4.908,.944,3.854,.245,5.506,0x1d2932)
 B(0,5.171,.959,3.76,.503,.112,stepCol,stone)
 B(0,5.037,3.807,3.419,.297,.474,trimWhite,cornice)
 for(let y of [3.787,4.216])B(0,5.113,y,3.547,.293,.099,trimBright,cornice)
 for(let s of duo){
  B(s*.563,5.068,1.057,1.093,.135,2.747,stain)
  for(let [y,h] of [[1.246,.383],[1.774,1.313],[3.219,.392]]){
   B(s*.566,5.149,y,.886,.085,h,timber)
   B(s*.566,5.194,y+.065,.749,.042,h-.133,0x723428)
  }
  // 细长铜拉手坐在深色背板上，下面保留锁眼。
  B(s*.111,5.213,1.823,.142,.041,.659,0x2f2121)
  for(let y of [1.941,2.394]){
   B(s*.111,5.292,y,.078,.152,.067,0x8a683e,cornice)
   B(s*.111,5.366,y-.013,.082,.069,.097,0xeaBF74,cornice)
  }
  B(s*.111,5.367,1.993,.059,.053,.442,0xc7934d,cornice)
  B(s*.111,5.249,1.858,.049,.044,.051,0xc28848,cornice)
  B(s*1.459,5.037,1.043,.689,.225,2.783,trimWhite,stone)
  B(s*1.205,5.169,1.051,.167,.125,2.806,trimBright,cornice)
  for(let y of [1.785,2.528]){
   B(s*1.463,5.167,y,.199,.074,.645,sill,cornice)
   B(s*1.463,5.202,y+.04,.143,.047,.558,glassFan,pane,.401)
  }
  B(s*1.774,5.434,1.057,.198,.992,3.552,sill,stone)
  B(s*1.867,5.82,.949,.319,.318,3.753,trimBright,cornice)
  B(s*1.867,5.849,.944,.364,.393,.661,trimWhite,stone)
  B(s*1.873,5.766,4.512,.519,.536,.175,arch,cornice)
 }
 const half=1.71,sy=4.638,segments=9
 // 拱洞内壁从门后连至立面，内窗的窗棂向两侧放射。
 B(0,5.061,4.254,3.372,.141,.391,glassFan,pane,.389)
 for(let i=0;i<segments;i++){
  const f=i/segments,g=(i+1)/segments,x=half*sqrt(1-f*f),u=half*sqrt(1-g*g),h=half/segments
  const y=sy+i*h,seat=max(.01,1.911-x)
  B(0,5.059,y,2*x,.144,h+.013,glassFan,pane,.421)
  for(let s of duo){
   B(s*(.5*(x+u)+.036),5.387,y,x-u+.152,.804,h+.017,sill,stone)
   B(s*(x+.021+seat/2),5.339,y,seat,.917,h+.013,brickMain,fired)
   B(s*(.5*(x+u)+.107),5.869,y,x-u+.223,.237,h+.025,arch,cornice)
  }
 }
 for(let i=1;i<=5;i++)overheadBar(0,5.168,4.295,1.554*cos(i*PI/6),5.168,4.295+1.554*sin(i*PI/6),.049,trimWhite)
 for(let i=0;i<10;i++)overheadBar(-1.161*cos(i*PI/10),5.18,4.291+1.161*sin(i*PI/10),-1.161*cos((i+1)*PI/10),5.18,4.291+1.161*sin((i+1)*PI/10),.093,trimBright)
 for(let i=0;i<6;i++){
  const a=i*PI/6,r=1.554
  for(let s of [0,1])overheadBar(r*cos(a+s*PI/6),5.166,4.295+r*sin(a+s*PI/6),1.418*cos(a+PI/12),5.166,4.295+1.418*sin(a+PI/12),.029,sill)
 }
 B(0,5.893,6.167,.387,.287,.528,trimBright,stone)
 B(0,5.896,6.539,.461,.305,.186,trimWhite,stone)
 // 3.3 暖金叶穗沿两边围住翻开的书，下缘是小卷轴。
 const brass=0xd3ac68,highlight=0xf0d293
 for(let s of duo){
  B(s*.174,5.898,8.053,.372,.161,.526,emblemCore,cornice)
  B(s*.182,5.991,8.123,.327,.106,.457,trimBright,cornice)
  B(s*.081,5.991,8.071,.157,.104,.068,trimWhite,cornice)
  for(let i=0;i<9;i++){
   const a=.611+i*.273,b=a+.266,x=s*.638*sin(a),y=8.178-.606*cos(a)
   overheadBar(x,5.964,y,s*.638*sin(b),5.964,8.178-.606*cos(b),.064,brass)
   const u=x+s*.086*cos(a),v=y+.086*sin(a)
   overheadBar(x,5.986,y,u+s*.086*sin(a),5.986,v-.078*cos(a),.066,highlight)
   overheadBar(x,6.008,y,u-s*.086*sin(a),6.008,v+.078*cos(a),.064,emblemGold)
  }
  overheadBar(0,5.983,7.999,s*.14,5.983,7.807,.051,brass)
  B(s*.483,5.972,7.632,.244,.166,.156,brass,cornice)
  B(s*.621,5.979,7.742,.199,.127,.124,highlight,cornice)
  B(s*.711,5.992,7.698,.087,.158,.095,brass,cornice)
 }
 lettering(0,6.073,8.354,'GM',.703,.309,0x333244)
 B(0,5.989,7.764,.291,.092,.051,brass,cornice)
 B(0,5.995,7.526,.818,.177,.177,highlight,cornice)
 B(0,6.004,7.488,.598,.139,.056,brass,cornice)
 // 3.4 门厅左右退缩肩部白框窗 (|x|5.4..9.8, z+3.0)
 for(let s of duo){
  B(s*7.60,3.08,10.55,4.45,.26,.34,trimWhite,cornice)
  for(let wx of [6.65,8.55]){
   tallArchWin(s*wx,3.0,0,1.057,1.269,3.066,1,s*11+wx*3)
   squareWin(s*wx,3.0,0,6.10,1.06,2.15,s*17+wx*5)
  }
  squareWin(s*7.60,3.0,0,11.20,1.22,1.42,s*23+7)
 }

 // 3.5 平台的细栏和三组收起篷布的白色伞架。门两侧还有深绿色小雨棚。
 const cable=0x858583
 for(const s of duo){
  B(s*7.457,3.68,13.232,4.428,1.897,.423,trimWhite,cornice)
  B(s*7.457,3.71,13.62,4.317,1.748,.087,deckCol,roof)
  for(let i=0;i<=3;i++)B(s*(5.412+i*1.386),4.476,13.659,.082,.077,1.077,cable,cornice)
  for(let h of [13.93,14.269,14.655]){
   B(s*7.512,4.469,h,4.273,.068,.059,cable,cornice)
   B(s*5.311,5.086,h,.071,1.289,.058,cable,cornice)
   B(s*9.579,3.662,h,.069,1.734,.061,cable,cornice)
  }
  B(s*7.227,2.952,13.687,1.482,.186,2.721,trimWhite,cornice)
  for(let u of duo)B(s*7.227+u*.316,3.047,13.923,.536,.093,2.219,glassWin,sash,.327)
  B(s*7.23,3.387,16.418,2.35,1.133,.243,0x194a3f,roof)
  B(s*7.23,3.877,16.313,2.413,.226,.144,0x203a34)
 }
 for(let i=-4;i<=4;i++)B(i*1.321,5.689,13.663,.084,.086,1.078,cable,cornice)
 for(let h of [13.928,14.261,14.645])B(0,5.687,h,10.618,.071,.067,cable,cornice)
 for(let i=-1;i<=1;i++){
  const x=i*3.147
  B(x,4.456,13.688,2.52,1.218,.383,0xd1d6d7,cornice)
  B(x,4.462,14.072,.087,.085,1.736,trimBright,cornice)
  for(let s of duo)for(let t of duo){
   overheadBar(x,4.462,15.786,x+s*1.461,4.462+t*.934,15.299,.073,trimBright)
   if(s===1)B(x,4.462+t*.934,15.263,2.933,.078,.074,trimWhite,cornice)
   if(t===1)B(x+s*1.461,4.462,15.265,.078,1.884,.076,trimWhite,cornice)
  }
 }

 // 3.6 前台阶和两道黑色扶手，正门两边各摆两只深色花盆。
 B(0,6.774,0,11.348,2.144,.968,stepCol,stone)
 for(let i=0;i<5;i++){
  const y=.919-i*.184
  B(0,8.026+i*.354,0,11.429,.363,y,tint(stepCol,1-.029*(i%2)),stone)
  B(0,8.211+i*.354,y-.037,11.456,.028,.041,trimWhite,cornice)
 }
 for(let s of duo){
  for(let [z,y] of [[7.371,.968],[8.685,.551],[9.511,.183]])B(s*2.092,z,y,.076,.069,1.041,steel)
  overheadBar(s*2.092,7.959,1.937,s*2.092,9.648,1.164,.084,steel)
  B(s*2.092,7.593,1.892,.083,.852,.089,steel)
  for(let j of [0,1]){
   const x=s*(2.874+j*1.154),z=6.674+j*.071,y=1.764
   B(x,z,.951,.827,.841,.844,0x25272b)
   B(x,z,1.741,.919,.921,.114,0x393833,cornice)
   B(x,z,y+.072,1.083,1.011,.463,j===1?0x8aa531:0x657f28,pine)
   B(x,z,y+.394,.826,.821,.353,s<0?0xc8c13b:0x768e32,pine)
  }
  B(s*5.135,6.439,.968,.228,.212,.642,steel)
  B(s*5.135,6.439,1.589,.316,.297,.157,0x606364,cornice)
 }

 // 4. 通高白格窗
 // 4.1 两翼正面：每翼4樘拱窗 (z+17.0)
 for(let s of duo){
  let cx=s*25.25
  for(let i=0;i<4;i++){
   let wx=cx+(-4.65+i*3.10)
   tallArchWin(wx,17.0,0,1.02,1.96,8.76,2,i*7+s*13)
  }
 }

 // 4.2 两翼面向中庭内侧：每翼5樘拱窗
 for(let s of duo){
  let ang=-s*H
  for(let i=0;i<5;i++){
   let wz=3.20+i*2.90
   tallArchWin(s*18.5,wz,ang,1.02,1.84,8.76,1,i*9+s*19)
  }
 }

 // 4.3 左右连接翼正面：每侧3樘拱窗 (z+0.8)
 for(let s of duo){
  let cx=s*14.15
  for(let i=0;i<3;i++){
   let wx=cx+(-2.75+i*2.75)
   tallArchWin(wx,.8,0,1.02,1.76,8.76,1,i*11+s*29)
  }
 }

 // 4.4 两翼外侧山墙：每侧7樘拱窗 (|x|32.0)
 for(let s of duo){
  let ang=s*H
  for(let i=0;i<7;i++){
   let wz=-7.55+i*3.67
   tallArchWin(s*32.0,wz,ang,1.02,1.94,8.76,0,i*5+s*31)
  }
 }

 // 5. 顶层满排白色小方窗
 // 5.1 两翼正面退台四层（每翼5窗, z+14.4）
 for(let s of duo){
  for(let i=0;i<5;i++)squareWin(s*25.25+(-4.80+i*2.40),14.4,0,13.82,1.18,1.52,i*13+s*3)
 }
 // 5.2 两翼内侧四层（每翼5窗, |x|18.6）
 for(let s of duo){
  for(let i=0;i<5;i++)squareWin(s*18.6,2.40+i*2.625,-s*H,13.82,1.16,1.52,i*7+s*5)
 }
 // 5.3 两翼外侧四层（每侧8窗, |x|31.9）
 for(let s of duo){
  for(let i=0;i<8;i++)squareWin(s*31.9,-7.35+i*2.864,s*H,13.82,1.18,1.52,i*9+s*7)
 }
 // 5.4 连接翼正面四层（每侧4窗, z+0.7）
 for(let s of duo){
  for(let i=0;i<4;i++)squareWin(s*14.15+(-3.15+i*2.10),.7,0,13.82,1.12,1.52,i*11+s*17)
 }
 // 5.5 中央主楼四层正面4窗与短侧返回窗（位于露台后方）
 for(let i=0;i<4;i++)squareWin((i-1.5)*2.546,2.9,0,14.224,1.339,1.879,i*13+41)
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
// 南立面的铺地和弧栏按 a126–a130。矮栏只沿草坪边缘，不拦两翼之间的弯路。
function goldBizGarden(){
 const saved=seed,stoneCol=0xd3cdbc,white=0xf1ebdf,iron=0x30352d,brickCol=0x903e31
 const arc=t=>[9.51*sin(t),8.167+9.51*cos(t)]
 const fan=oval(0,8.167,9.51,9.51,16,-.731,.731)
 const path=[[-5.63,9.39],[-6.71,12.933],...fan,[6.71,12.933],[5.633,9.39]]
 rect(...dot(0,9.867),11.719,2.341,'#dcd7cc',A,.297)
 fill(path.map(([x,z])=>dot(x,z)),'#dcd7cc')
 track(fan.map(([x,z])=>dot(x,z)),.293,'#b6a48a')
 for(let i=0;i<4;i++)rect(...dot(0,10.611+i*1.721),11.574,.061,'#bfb9af',A)
 for(let i=-2;i<=2;i++)rect(...dot(i*2.344,13.123),.053,7.291-.18*i*i,'#bcb5a5',A)
 for(let s of duo){
  const joints=[.211,.493,.731]
  for(let j=0;j<joints.length;j++){
   const t=s*joints[j]
   const [x,z]=arc(t)
   at(x,z,t,()=>{
    B(0,0,0,.647,.644,.144,stoneCol,stone)
    B(0,0,.137,.512,.501,.704,brickCol,fired)
    B(0,0,.821,.638,.621,.122,white,cornice)
    B(0,0,.941,.529,.538,.094,stoneCol,stone)
    B(0,0,1.03,.245,.248,.161,iron)
    B(0,0,1.174,.429,.408,.19,0x585340,cornice)
    B(0,0,1.367,.329,.321,.182,0x56753e,pine)
    soft(0,0,.668,.668)
   })
   if(!j)continue
   const p=arc(s*joints[j-1])
   stroke(...p,x,z,.028,.281,.138,stoneCol,stone)
   stroke(...p,x,z,.696,.271,.105,white,cornice)
   for(let k=1;k<7;k++){
    const px=lerp(x,p[0],k/7),pz=lerp(z,p[1],k/7)
    B(px,pz,.154,.121,.143,.558,white,cornice)
    B(px,pz,.273,.166,.171,.172,white,cornice)
   }
  }
  for(let k=0;k<2;k++){
   const x=s*(1.163+.546*k),z=17.984
   B(x,z,.013,.473,.476,.382,0x795342)
   B(x,z,.379,.683,.586,.251,k?0x768b36:0x536d30,pine)
   B(x,z,.613,.297,.342,.149,k?0xd67a46:0xf4e0a9,cornice)
  }
  // 低红砖边带沿着台阶两端伸入树荫。
  rect(...dot(s*9.43,6.469),7.033,5.776,'#859654',A,1.015)
  stroke(s*5.741,9.538,s*10.594,9.538,.011,.273,.472,brickCol,fired)
  stroke(s*5.741,9.538,s*10.594,9.538,.471,.357,.122,0xc78666,cornice)
  tree(s*10.616,5.919,11.141+.591*s,.276,{trunk:.71,crown:.931})
  tree(s*15.25,5.243,10.71-.901*s,.346,{trunk:.606,crown:.838})
  for(const [x,z,w] of [[6.444,8.596,1.627],[7.91,8.29,2.237],[9.682,8.382,2.638],[12.334,9.51,2.176],[14.395,10.946,1.562],[15.876,12.686,1.759],[16.919,14.475,1.734],[16.812,17.019,1.033]]){
   bush(x*s,z,w,s<0?0x5f8f3d:0x4e7d3b)
  }
  const edge=s<0?18.422:18.927
  rect(...dot(25.06*s,edge),13.44,2.303,'#739444',A,.896)
  for(let j=-3;j<=3;j++)bush(s*(25.067+j*1.856),edge+.16*sin(j),1.468+.214*cos(2*j),[0x6a9541,0x89ad44,0x537e36][(j+3)%3])
 }
 // 两翼外侧的树边有几个纤细的黑色庭灯。草坪北侧有一棵由斜杆支撑的树。
 for(let [x,z] of [[8.388,9.956],[8.832,16.227],[-16.597,23.411],[26.713,25.153]]){
  B(x,z,.008,.124,.127,3.927,iron)
  B(x,z,.002,.221,.231,.449,0x464944)
  B(x,z,3.881,.216,.247,.163,iron)
  B(x,z,4.033,.269,.28,.421,0xffecc1,bulb,.816)
  B(x,z,4.424,.378,.371,.099,iron,cornice)
  B(x,z,4.505,.177,.191,.087,iron,cornice)
  const [u,v]=dot(x,z);lamps.push([u,4.227,v])
 }
 const x=-12.054,z=24.032
 tree(x,z,10.536,.422,{trunk:.412,crown:.585})
 for(let i=0;i<3;i++){
  let t=i*TAU/3+.173,u=x+1.991*cos(t),v=z+1.991*sin(t)
  overheadBar(u,v,.053,x+.169*cos(t),z+.169*sin(t),4.421,.097,0x8c8d73)
  B(u,v,.001,.228,.247,.188,stoneCol,stone)
 }
 B(x,z,4.238,.481,.465,.25,0x3e483c,cornice)
 seed=saved
}
// 独墅湖一期食堂前的全景。宿舍这一侧的花墙靠着路角转弯，正门和中间车道都留空。
function dushuDiningSquare(){
 const prev=seed
 reserve(314.3,-137.49,52.587,10.626)
 reserve(291.2,-111.803,15.697,19.856)
 reserve(317.69,-119.916,35.738,5.11)
 reserve(271.991,-115.691,9.516,13.146)
 // 经东门进架空层，绕过一食堂的楼梯。路线贴着楼梯南边的人行带。
 road([[348,-154],[294.962,-154],[294.444,-151.17],[293.175,-149.413],[285.927,-149.402],[280,-149.819]],2.208,-1,{edgeGap:x=>x<286.77})
 road([[280,-135.089],[297,-135.089],[315,-135.089],[315,-127]],2.923,-1)


 for(const [x,u] of [[209.782,274.455],[285.452,344.607]])roadStripe([[x,-127],[u,-127]],.22,0xeeb944,[5.1,6.7],true)
 // 方形石树池，靠街的一棵在两条廊下通道的转角。
 for(let [x,z,h] of [[295.634,-137.923,10.49],[270.842,-142.783,10.26]]){
  rect(x,z,3.548,3.61,'#6b864b')
  B(x,z,.015,3.398,3.421,.318,0x65676a,stone)
  B(x,z,.323,3.483,3.5,.121,0x8f9290,cornice)
  B(x,z,.442,3.184,3.168,.129,0x668143,2)
  tree(x,z,h,.331,{crown:.737,trunk:.671,lime:1.617})
  for(let i=0;i<10;i++){
   const a=i*TAU/10
   B(x+cos(a)*1.117,z+sin(a)*1.113,.49,.582,.597,.237,.28>sin(a)?0x4a733b:0x678243,2)
  }
 }
 function cycles(x,z,angle,n){
  const colors=[0x415663,0x607d86,0x913934,0x41514f,0xa4babe,0x3a6377]
  at(x,z,angle,()=>{
   for(let j=0;j<n;j++){
    const u=(j-(n-1)*.5)*.987
    parkedCycle(u,.104*sin(3.8*j),H+.103+.17*cos(j),colors[j%colors.length],j===4)
   }
   const w=(n+.337)*.987
   for(let s of duo)B(s*w*.495,-1.289,.014,.112,.112,.753,0x78888d)
   B(0,-1.288,.711,w,.116,.116,0x99a1a2)
   cover(0,0,w,1.949,0,.267)
  })
 }
 cycles(305.687,-139.121,0,6)
 cycles(321.691,-139.073,0,5)
 cycles(267.625,-136.476,-H,5)
 // 旧全景中的黄招牌和冷柜。门中段留空，货架贴内墙。
 stamp('dOne',315,-153,0,()=>{
  // 教育超市室内地砖贴至两侧墙根，门口压一条深色门槛。
  B(.006,5.817,.006,32.959,3.912,.065,0xd0ccc2,stone)
  B(3.81,7.834,.018,4.195,.429,.068,0x8c9291,stone)
  const rail=0xb6b9b7
  // 26:29–26:32 黄白分段的门头。蓝字上方是压条，入口两侧的亮带压在银色玻璃框里。
  const whiteCase=0xe1e7df,blueInk=0x1f4f9e
  B(3.788,7.812,3.456,25.349,.536,.982,0x4e504c,6)
  B(-6.781,8.099,3.493,4.088,.083,.919,whiteCase,8)
  B(5.818,8.099,3.493,21.061,.083,.919,0xe7a83e,8)
  for(let i=1;i<13;i++)B(-4.713+i*1.619,8.146,3.493,.021,.028,.921,0xbb873c,6)
  for(let s of duo)B(-6.72+s*1.854,8.144,3.574,.022,.037,.729,0xb8bdbe,6)
  for(let j=0;j<9;j++){
    const x=-4.548+j*.332
    const a=j/9
    B(x,8.157,3.509+.806*(1-(1-a)**2)-.019,.346,.032,.087+.047*(1-a),0xc65524,6)
  }
  for(let [x,c,s]of [[-6.909,0xd68432,-1],[-6.566,0x234993,1]]){
    for(let j=0;j<3;j++){
      const u=x+s*(.166-.081*abs(j-1)),h=3.681+j*.272
      overheadBar(u-s*.157,8.191,h-.069,u+s*.157,8.191,h+.073,.103,c)
      overheadBar(u+s*.157,8.191,h+.073,u+s*.178,8.191,h+.155,.091,c)
    }
  }
  lettering(5.005,8.184,4.036,'江苏省教育超市',7.42,.754,blueInk)
  for(let j=0;j<17;j++)B(1.872+.396*j,8.169,3.588,.186+.083*sin(1.791*j),.031,.049,0x83637d,6)
  lettering(13.321,8.181,3.783,'苏大独墅湖校区店',5.501,.389,0x72362b)
  // 商店廊下的深色长方形嵌线、花岗岩坡口和门垫与远处的餐厅指引分开。
  B(3.812,8.594,.014,4.061,1.119,.078,0x585b58,6)
  for(let i=-6;i<=6;i++)B(3.812+.287*i,8.597,.089,.054,1.118,.012,0x757972,6)
  B(3.812,8.186,3.194,4.17,.437,.213,0x64504b,6)
  for(let u of [-13.633,-6.973,-.846,6.145,12.359,18.532]){
    B(u,10.175,4.368,.238,.245,.083,0xa0a89d,6)
    B(u,10.175,4.349,.194,.194,.039,0xfff2c9,84)
  }
  B(-12.696,7.66,.08,7.44,.23,4.351,0x455968,curtain,.381)
  B(-16.512,5.437,.026,.379,4.42,4.406,0x62636a,fired)
  for(let s of duo){
   B(3.81+s*7.153,7.684,.051,10.102,.181,3.511,0x465b61,curtain,.791)
   B(3.81+s*7.106,7.857,2.853,10.051,.219,.108,0xddf3e6,bulb,.87)
   for(let j=0;j<=5;j++)B(3.81+s*(2.082+j*2.015),7.833,.021,.103,.143,3.559,rail)
   B(3.81+s*2.084,7.213,1.084,.096,1.451,.891,0x737d81)
   for(let k=0;k<6;k++){
    const x=3.81+s*(3.117+1.537*k)
    B(x,7.807,.473,1.373,.117,.828,k%2?0xd5ccb2:0x94ac8b)
    B(x,7.891,.919,.763,.076,.114,k%2?0xb84c35:0xe4cd76)
   }
  }
  for(let j=0;j<6;j++){
   const x=-7.817+3.964*j
   B(x,4.482,.066,3.823,.84,2.206,0xa4987c)
   for(let k=0;k<3;k++){
    B(x,4.95,.426+.627*k,3.868,.337,.089,0xe4e0ce)
    for(let v=0;v<4;v++)B(x-1.344+.893*v,5.004,.509+.627*k,.763,.198,.467,[0x9e3c2c,0xc09e57,0x518355,0xa89788][(j+v+k)%4])
   }
   B(x,5.803,4.324,2.581,.251,.149,0xfff5de,bulb,.786)
  }
  B(14.071,8.376,.042,1.758,1.103,2.611,0xaf3b2b)
  B(14.071,8.956,.211,1.552,.113,2.008,0x364c56,curtain,.62)
  for(let j=0;j<4;j++){
   const y=.33+.441*j
   B(14.071,9.018,y,1.522,.136,.058,0xebe8de)
   for(let k=0;k<4;k++)B(13.528+k*.366,9.029,y+.052,.194,.093,.28,[0xdfdcca,0xd67047,0x91a164][(j+k)%3])
  }
  B(14.071,8.946,2.308,1.414,.134,.147,0xffedde,bulb,.854)
  for(let x of [-9.584,-10.731]){
   for(let i=0;i<3;i++){
    B(x,8.737,.022+i*.395,1.099,.834,.389,i%2?0xd27832:0xd66b29)
    B(x,9.164,.099+i*.395,.67,.047,.126,0x943719)
    B(x,8.737,.303+i*.395,1.141,.879,.074,0xf58e3b)
   }
  }
 })
 // 二三食堂架空层的易拉宝和蓝色遮阳棚不挡楼梯口。
 at(273.726,-151.915,.122,()=>{
  for(let i of duo)B(i*1.039,0,.038,.074,.182,2.117,0x687675)
  B(0,.023,.354,2.071,.122,1.711,0xe4dac5)
  for(let j=0;j<3;j++)B(0,.121,1.247+j*.229,1.536-(j%2)*.443,.083,.089,0x394e57)
  B(0,.087,.407,1.98,.103,.624,0x9f8061)
 })
 // 独104朝北的外廊前，常绿花篱沿路转角，较低的花带收边。
 function border(x,z,u,v,height,w,shade){
  const len=hypot(x-u,z-v),n=ceil(len/.552),a=atan2(z-v,u-x)
  at((x+u)*.5,(z+v)*.5,a,()=>{
   B(0,0,.013,len+.109,w+.283,.192,0x94978c,stone)
   B(0,0,.173,len,w,height*.789,shade,2)
   for(let i=0;i<n;i++){
    const t=((i+.5)/n-.5)*len,h=height*(.892+.107*cos(i*1.329))+.174
    B(t,.053,height*.473,.68,w,h-height*.447,tint(shade,.98+.134*sin(i)),2)
    if(height<.783){
     B(t,-.039,h+.016,.284,.318,.133,i%3?0xd3728a:0xec94a5,37,.334)
     continue
    }
    for(let j of [-1,0,1]){
     const p=t+.147*j,q=w*.479*j
     B(p,q,h+(j?.083-.296*abs(cos(i*.976)):.072)-.055,.194,.169,.175,j?0xeff2d9:0xf5f6e8,37,.592)
    }
   }
  })
 }
 border(286.723,-102.885,285.713,-112.247,1.711,1.332,0x456741)
 border(285.713,-112.247,288.621,-114.696,1.837,1.412,0x466441)
 border(288.621,-114.696,302.074,-117.357,1.263,1.278,0x466b38)
 border(284.673,-112.415,288.342,-115.728,.498,.574,0x6b9745)
 border(288.342,-115.728,300.977,-118.252,.443,.619,0x679244)
 border(270.891,-109.353,270.439,-117.212,1.897,1.396,0x4a6f41)
 border(269.606,-120.915,258.12,-119.718,1.625,1.171,0x476b42)
 // 两侧蓝白色窄亭和转角处的小草坪。腿脚与花池之间仍可通行。
 function blueBox(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.012,1.621,1.256,.103,0xaaaba7,stone)
   for(let i of duo)for(let j of duo)B(i*.674,j*.46,.08,.081,.085,2.57,0xc2c7ca)
   B(0,0,2.543,1.536,1.169,.107,0x366796)
   B(0,0,2.635,1.616,1.188,.116,0xc5cbcc)
   B(0,0,2.745,1.442,1.049,.119,0x447baf)
   for(let i of duo)at(0,i*.459,i<0?PI:0,()=>{
    B(0,0,.271,1.306,.066,1.981,0x639cc0,6)
    B(0,.053,.702,1.205,.044,1.412,0xe6dfcd)
    B(0,.079,2.156,1.18,.063,.089,0xcfdce2)
    B(.195,.087,.839,.512,.041,.684,0x779764)
    B(-.309,.093,.848,.377,.048,.519,0x5682a3)
    for(let j=0;j<3;j++)B(0,.116,1.699+j*.118,.79+.146*(j%2),.036,.054,j?0x394f60:0x8f5d46)
   })
   for(let s of duo)B(s*.671,0,.279,.071,.938,.413,0x5d94ba)
   soft(0,0,1.631,1.347)
  })
 }
 blueBox(285.793,-118.074,-2.291)
 blueBox(275.097,-115.942,2.147)
 for(const [x,z,h] of [[273.711,-120.452,8.625],[268.662,-121.618,7.98],[252.399,-120.649,9.372],[274.117,-109.744,7.186],[306.733,-119.419,6.713],[323.247,-122.974,6.994]]){
  tree(x,z,h,.358,{trunk:.643,crown:.746})
  B(x,z,.005,.61,.609,1.126,0xe8e3d8)
 }
 seed=prev
}

// 独墅湖一期。全景中两组圆柱都在百叶连廊南面，二食堂和一食堂隔着车道相望。
// 入口参照「东吴知味」，楼梯、楼上台面间距按可走空间估计。
function eastDiningPair(west){
 const slab=0xc4bfb8,edge=0xd8d8d0,white=0xefece3,ash=0x989994
 const dark=0x4e5054,iron=0x545a5d,steel=0xa2a5a2,alu=0xd9deda,cream=0xf2ebdd
 const brickC=0x616064,glass=0x496373,gray=0x737679,night=0x34444e,smoke=0x638196
 const floor=4.95,up=9.05,deck=12.846
 function col(x,z,y,h,r=.46,rings=false){
  const w=r*2,a=w*.418
  for(let j=0;j<2;j++){
   B(x,z,y+j*.006,w,a,h-j*.008,alu,stone,0,j*PI*.25)
   B(x,z,y+j*.005+.002,a,w,h-j*.007-.003,alu,stone,0,j*PI*.25)
  }
  if(rings)for(let off of [.09,1.473,2.938])for(let j=0;j<2;j++){
   B(x,z,y+off+j*.004,w+.035,a+.026,.043-j*.007,0x899194,wall,0,j*PI*.25)
   B(x,z,y+off+.002+j*.004,a+.026,w+.035,.042-j*.007,0x899194,wall,0,j*PI*.25)
  }
 }
 function beam(x,z,y,w,d,h,c=slab){B(x,z,y,w,d,h,c,cornice)}
 function span(x,u,z,v,y,h,c,k=stone){B((x+u)*.5,(z+v)*.5,y,u-x,v-z,h,c,k)}
 function rail(x,z,y,w,n,a=0){
  at(x,z,a,()=>{
   for(let j=0;j<3;j++)beam(0,0,y+1.053-j*.321,w,j?.062:.097,j?.054:.097,j?steel:alu)
   for(let j=0;j<=n;j++)B((j/n-.5)*w,0,y-.037,.079,.083,1.142,iron)
  })
 }
 function shaft(x,z,w,d,h){
  B(x,z,0,w,d,h,brickC,fired)
  for(let sy of [4.592,8.713,12.516])if(h>sy+.431)beam(x,z,sy,w+.10,d+.10,.133,0xd2cec6)
  B(x,z,h,w+.196,d+.204,.166,0x9da09d,roof)
 }
 function lamps(x,z,y,len,n){
  for(let i=0;i<n;i++)B(x+(i-(n-1)*.5)*len/n,z,y-.053,.345,.341,.078,0xfff0cd,bulb,.907)
 }
 // 玻璃门与深绿色腰线，开启扇折到两侧。
 function openGlass(w,h,col,thin=false){
  const a=thin?1.553:1.753
  for(let s of duo){
   const d=w*.5-a
   B(s*(a+d*.5),0,0,d,.093,h,smoke,curtain,.584)
   B(s*(a+d*.5),.072,1.613,d+.024,.062,.212,col)
   for(let u of [a,w*.5])B(s*u,-.035,0,.091,.132,h,steel)
   if(thin)continue
   at(s*a,0,-s*.128,()=>{
    B(0,.718,.055,.094,1.438,h-.162,glass,curtain,.288)
    B(0,.709,1.607,.126,1.453,.211,col)
    for(let u of [1.252,.997])B(-s*.105,1.24,u,.198,.079,.081,alu)
    B(-s*.183,1.24,.969,.068,.078,1.276,alu)
    B(0,1.408,.064,.078,.079,h-.132,alu)
   })
  }
  beam(0,.027,h-.032,w+.147,.23,.127,alu)
 }
 function stair(x,z,y,dir,w,len,delta,num,colors){
  at(x,z,dir,()=>{
   const tread=len/num,rise=delta/num
   for(let i=0;i<num;i++){
    const depth=-(i+.5)*tread,h=y+i*rise,c=colors[i%colors.length]
    B(0,depth,h-.21,w,tread+.019,rise+.21,i%2?0x626467:0x737474,stone)
    B(0,depth,h+rise-.052,w+.021,tread+.034,.056,0xccc9bd,cornice)
    B(0,-i*tread+.024,h+.034,w-.273,.036,rise-.085,c)
    if(i%3===0)B(0,-i*tread+.049,h+.109,w*.42,.033,.038,0xf5eae0)
   }
   for(let s of duo){
    const u=s*(w*.5-.038)
    for(let j of [0,1,2,3,4,5]){
     let v=(-.02-.19*j)*len
     B(u,v,y-v/len*delta-.172,.108,.112,1.557,iron)
    }
    for(let [v,size] of [[-.102,.21],[.692,.064],[1.358,.137]])overheadBar(u,0,y+v,u,-len,y+delta+v,size,v<0?dark:steel)
   }
  })
 }
 function door(x,z,name,green,sign){
  // 中部两门口的二级踏步和左右错开的梯段，后端为共同的二楼走廊。
  const tint=[0x24689e,0x9f4336,0x638c29,0xd4a638,0xc47225]
  at(x,z,0,()=>{
   B(0,-5.256,0,7.207,11.107,.342,0xb7b6ae,stone)
   B(0,.534,.008,7.193,.583,.154,0xc4bfb7,stone)
   B(0,.218,.314,7.199,.192,.039,0x6d716d)
   for(let s of duo)col(s*3.342,.079,.326,4.133,.519,true)
   at(0,-.113,0,()=>openGlass(5.78,3.253,0x388c77),.34)
   beam(0,.137,3.499,5.968,.214,.983,0xdfdfd9)
   B(0,.27,3.555,5.829,.113,.886,green,cornice)
   lettering(0,.355,3.994,name,4.357,.863,0xfff5df,false,true,true)
   if(sign<0){
    // 入口右扇上的小红灯笼。
    B(1.474,-.27,3.39,.073,.078,1.068,0xc49c47)
    B(1.474,-.27,3.118,.399,.384,.334,0xba3922)
    B(1.474,-.27,3.042,.231,.25,.443,0xe1511c)
    B(1.474,-.27,2.713,.108,.131,.354,0xcb4226)
   }
   const pos=sign*.685
   stair(pos,-1.855,.342,0,3.173,7.767,floor-.342,18,sign>0?tint.slice().reverse():tint)
   B(pos-1.763*sign,-5.479,.329,.237,8.372,4.627,0xdcd8ce,stone)
   for(let s of duo){
    B(s*2.988,-5.697,.327,.185,10.909,4.295,0xd9d7d1,stone)
    rail(s*2.745,-5.275,floor,9.151,5,H)
    beam(s*2.779,-5.209,4.431,.476,9.572,.518,edge)
   }
   rail(0,-.689,floor,5.563,4)
   B(-sign*2.065,-9.549,.329,1.651,.291,4.569,slab,stone)
   B(-sign*2.065,-8.898,4.366,.931,.342,.123,0xffe2c5,bulb,.874)
  })
 }
 // 白面餐桌、橙白椅和地砖嵌块来自二食堂现场照片。
 function dining(x,z,y,alt=0){
  at(x,z,0,()=>{
   B(0,0,.003,.781,.808,.143,0x3d3a37)
   B(0,0,.136,.227,.226,1.217,0x353739)
   B(0,0,1.332,2.663,1.289,.144,0xf5efdf,cornice)
   for(let s of duo)for(let u of duo){
    const c=s*u>0?0xc97943:0xecebe2
    for(let k of duo)B(u*.673+.264*k,s*1.052,.022,.091,.544,.772,0xba9168)
    B(u*.673,s*1.052,.726,.913,.837,.146,c)
    B(u*.673,s*1.38,.83,.941,.157,.67,c)
   }
   if(alt%3===1){
    B(.473,.094,1.474,.529,.46,.045,0xc8ae72)
    B(.468,.082,1.513,.366,.349,.178,0xf6efde)
   }
  },y)
 }
 function counter(x,z,a,n,y){
  at(x,z,a,()=>{
   const whole=n*5.926
   B(0,-1.303,0,whole,.418,3.51,0xbebbb0,stone)
   for(let i=0;i<n;i++)at((i-(n-1)*.5)*5.926,0,0,()=>{
    B(0,-.716,0,5.818,1.936,1.056,0xb7ab98,stone)
    B(0,-.536,1.039,5.898,1.734,.133,0xecebe3,cornice)
    B(0,-1.019,1.185,5.46,.258,1.196,0x647e89,curtain,.182)
    B(0,-.367,2.321,5.721,1.773,.706,0x363539)
    B(0,-.297,3.01,5.862,1.717,.529,0xdabda1,cornice)
    for(let s of duo){
     B(s*.949,.121,1.132,1.36,.451,.205,0xa6b2b6)
     B(s*.949,.127,1.325,1.171,.362,.071,s>0?0xb69856:0x8c6135)
     B(s*1.731,.253,1.094,.085,.113,1.376,alu)
     B(s*1.138,.539,2.393,2.107,.08,.533,0x1f2429)
     B(s*1.138,.587,2.549,1.6,.046,.073,0xb9c9c5,bulb,.63)
    }
    B(0,-.072,2.264,4.482,.191,.107,0xffeac5,bulb,.916)
   })
   for(let i=0;i<=n;i++)B((i-n*.5)*5.926,0,0,.236,1.267,3.503,0xbb693d)
  },y)
 }

 function machine(x,z,a,w,y){
  at(x,z,a,()=>{
   B(0,0,y-.026,w,1.787,.178,0x726e67,roof)
   const n=round(w/1.668)
   for(let i=0;i<n;i++){
    let u=w*((i+.5)/n-.5)
    B(u,0,y+.133,w/n-.139,1.312,1.149,0xa2a8a9,screenWall)
    B(u,0,y+1.231,w/n-.092,1.372,.087,edge,cornice)
    B(u,0,y+1.293,.974,.931,.094,0x535a5b,roof)
    B(u,0,y+1.317,.761,.828,.082,0x5a6060,roof,0,PI/4)
   }
  })
 }
 function ribs(x,z,a,w,n){
  at(x,z,a,()=>{
   for(let y of [floor,up]){
    B(0,0,y+.016,w,.306,y===up?3.448:3.572,glass,curtain,y===up?.371:.534)
    beam(0,.153,y+2.83,w,.161,.091,alu)
    for(let j=0;j<=n;j++)B((j/n-.5)*w,.157,y,.079,.138,y===up?3.459:3.591,alu)
   }
  })
 }
 if(west){
  cover(5.5,0,35.4,40.4)
  cover(-16.5,0,13.4,30.4)
  // 西段。水公园上空可见一条弧檐与长窗，北端略向外出挑。
  const R=29.647,half=.674,px=6.371,N=18,lo=-19.614,hi=19.459
  // 主体三层板和第三餐厅返向楼梯预留洞。
  function split(z1,z2,x1,x2,y,h,k,c,ax=-12.799,bx=22.748){
   span(ax,x1,lo,hi,y,h,c,k)
   span(x2,bx,lo,hi,y,h,c,k)
   span(x1,x2,lo,z1,y,h,c,k)
   span(x1,x2,z2,hi,y,h,c,k)
  }
  split(-18.587,-1.662,10.935,18.457,4.45,.5,stone,0xd7cfc0)
  split(-18.587,-1.662,10.935,14.748,8.55,.5,stone,0xdbd1be)
  span(-12.83,22.796,lo,hi,12.528,.319,slab,cornice)
  span(-12.829,22.835,lo,hi,12.839,.164,0x736f6b,roofFelt)
  for(let v of [lo,hi]){
   beam(4.963,v,12.832,35.861,.357,.535,edge)
   beam(4.963,v,13.312,35.94,.453,.178,white)
  }
  beam(22.759,-.078,12.802,.351,39.477,.614,slab)
  beam(22.759,-.078,13.284,.471,39.503,.194,white)
  // 用弧长等分的窗列和压顶替换原来台阶状的轮廓。
  const dz=R*sin(half)*2/62
  for(let i=0;i<62;i++){
   const z=dz*(i-30.5),u=px-sqrt(R*R-z*z),eps=(i%2)*.005
   for(let [y,h,c,k]of[[4.45,.494,0xd7cfc0,stone],[8.55,.494,0xdbd1be,stone],[12.534,.461,0x736f6b,roofFelt]]){
    span(u,-12.788,z-dz*.521,z+dz*.521,y,h-eps,c,k)
   }
  }
  for(let s of duo){
   for(let [y,h,c,k]of[[4.453,.491,slab,cornice],[8.553,.493,slab,cornice],[12.536,.459,gray,roof]])B(-14.651,18.017*s,y,3.743,3.027,h,c,k)
  }
  for(let i=0;i<N;i++){
   const a=2*half/N,t=(i-(N-1)*.5)*a,l=2*R*sin(a*.5),r=R*cos(a*.5)
   at(px-r*cos(t),-r*sin(t),-H-t,()=>{
    for(let y of [4.431,8.539,12.519]){
     beam(0,0,y,l+.081,1.159,y>11?.631:.517,slab)
     beam(0,.534,y+.049,l+.098,.196,.147,edge)
    }
    beam(0,.039,13.065,l+.092,.497,.339,edge)
    B(0,.092,13.397,l+.109,.548,.145,0xd8d3cc,roof)
    for(let y of [floor,up]){
     B(0,-.417,y-.061,l+.039,.209,y===up?3.589:3.701,smoke,curtain,.429+.171*sin(i*4.275+y))
     B(0,-.413,y+.531,l+.099,.32,.104,alu)
     B(0,-.417,y+2.748,l+.093,.356,.099,steel)
     B(-l*.5,-.411,y-.046,.158,.353,3.524,alu)
     B(0,-.411,y,.081,.337,3.468,alu)
    }
    if(i%3===1){
     col(0,-.664,.007,4.498,.427)
     B(0,.044,4.764,.227,.396,7.808,slab)
    }
    if(i%2===0)B(0,-1.989,4.41,.291,.274,.081,0xffe3b5,bulb,.71)
   })
  }
  for(let s of duo){
   B(-15.819,s*18.678,4.446,.941,1.602,8.272,brickC,fired)
   B(-14.846,s*19.37,12.836,3.787,.344,.58,edge,cornice)
   B(-14.806,s*19.387,13.342,3.814,.433,.174,white,cornice)
  }
  // 退进的灰砖后勤段，南北两侧均可转进水公园侧的柱廊。
  B(-.667,-1.118,.003,21.858,23.35,4.476,0x787678,fired)
  B(10.276,0,1.253,.179,17.773,2.33,glass,sash,.46)
  B(-.715,10.625,1.28,20.384,.167,2.31,night,sash,.493)
  B(-11.661,-.873,.991,.165,17.827,2.787,glass,curtain,.547)
  for(let j=-2;j<=2;j++)B(-11.823,-.873+j*3.601,.916,.357,.306,2.987,slab)
  B(-11.819,-.873,.777,.396,18.236,.217,edge,cornice)
  // 一期 25:13–25:22 后勤门：面对马路从东往西依次是绿字第二食堂、红字第三食堂。
  // 门外四个露天窗式机位，墙上还有水管和一根折过檐口的排风管。
  B(-.517,-16.062,0,22.167,6.844,4.45,0x747270,11)
  at(-.512,-19.484,PI,()=>{
   B(0,.047,4.458,22.194,.208,4.068,0x787877,11)
   for(let y of [4.4,8.517])B(.106,.183,y,22.256,.268,.192,0xa6a6a2,6)
   for(let x of [-7.999,-1.736,5.149,9.426]){
     B(x,.181,6.575,3.377,.163,.921,0x364748,121,.354)
     B(x,.247,6.489,3.459,.243,.102,0xb1aea7,6)
     for(let s of duo)B(x+s*.631,.281,6.583,.047,.052,.916,0x97a39f,6)
   }
   B(0,.818,3.851,15.433,1.664,.28,0xa4a49b,12,-.751)
   B(0,1.623,4.082,15.504,.17,.125,0xc1bdb2,6)
   for(let x of [-6.519,-2.428,3.725,6.487]){
    B(x,1.006,3.827,.423,.319,.052,0xe5e7d6,84)
   }
   for(let s of duo){
     const x=4.775*s,paint=s>0?0xc6414a:0x469458
     B(x,.063,.173,3.172,.217,3.558,0xc8cdca,6)
     B(x,.173,.273,3.007,.095,3.372,0x41524b,121,.321)
     B(x,.24,2.884,3.099,.127,.086,0xd2d6cd,6)
     for(let u of [-1.393,0,1.393]){
       B(x+u,.247,.229,.078,.116,2.638,0xd8dace,6)
     }
     B(x,.353,.027,3.337,.759,.187,0xadaca1,125)
     B(x,.839,.017,3.67,.601,.092,0x9c9b93,125)
     lettering(x,.285,3.302,s>0?'第三食堂':'第二食堂',2.52,.493,paint,false,true)
     lettering(x-.689,.307,1.586,'闲人免进',1.92,.403,paint,true,true)
     lettering(x+.689,.307,1.586,'厨房重地',1.92,.403,paint,true,true)
     for(let u of duo)B(x+.149*u,.344,1.306,.049,.115,.636,0xc1b6a7,6)
     if(s>0){
       B(x+.305,.298,2.879,1.03,.092,.223,0x9c3438,6)
       for(let j=-2;j<=2;j++)B(x+.307+.165*j,.357,2.927,.117,.031,.069,0x57262b,6)
     }
   }
   for(let x of [-9.484,8.732]){
    B(x,.096,1.439,2.016,.171,1.693,0x505c5f,121,.297)
    B(x,.211,1.384,2.262,.31,.111,0xaaa8a1,6)
    for(let s of [-1,0,1])B(x+s*.978,.207,1.446,.046,.076,1.695,0x9ca7a9,6)
   }
   for(let [x,y]of [[-7.773,1.205],[-7.773,2.331],[1.788,2.053],[7.168,2.076],[-4.716,4.259],[7.174,4.269]]){
    const v=y>4?.523:.298
    B(x,v,y,1.209,.497,.752,0xd5d3c6,6)
    B(x-.171,v+.271,y+.082,.621,.089,.598,0x696d6b,6)
    for(let k=-2;k<=2;k++)B(x-.164,v+.319,y+.364+.112*k,.607,.035,.043,0xa5a7a3,6)
    B(x+.383,v+.258,y+.519,.208,.033,.119,0x4e7894,6)
    for(let s of duo)B(x+s*.412,v,y-.076,.077,.578,.088,0x71776f,6)
   }
   for(let x of [-10.446,-6.768,6.641,10.934]){
    B(x,.223,.011,.121,.213,8.113,0xaaa8a1,6)
    for(let y of [.456,2.819,5.167,7.752])B(x,.249,y,.189,.218,.078,0x777772,6)
   }
   B(-.967,.487,6.097,.632,.781,.712,0x9a9c98,6)
   B(-.972,.912,6.156,.553,.139,.514,0x333535,6)
   B(-.972,.974,6.603,.706,.286,.116,0x909493,6)
  })
  // 近路面两个明显的竖直砖筒。南立面长窗外的栏杆从砖墙折回。
  shaft(20.011,15.928,5.873,7.886,14.145)
  shaft(-7.894,16.751,5.336,6.289,14.183)
  B(20.591,-11.461,4.412,3.152,2.206,9.348,brickC,fired)
  beam(20.98,-11.461,13.715,3.537,2.412,.211,gray)
  B(-7.867,19.943,5.678,1.258,.147,6.642,glass,sash,.562)
  B(22.996,15.958,5.586,.135,1.216,6.571,glass,sash,.432)
  B(-10.68,16.693,6.378,.131,1.466,5.876,0xac4332,cornice)
  at(-10.766,16.693,-H,()=>lettering(0,.032,9.323,'二三食堂',4.516,1.029,cream,true))
  for(let u of [-13.116,-2.635,3.114,8.847,14.589])col(u,18.573,0,4.482,.424)
  col(-13.26,-18.422,0,4.462,.461)
  for(let v of [-7.172,-2.594,3.671,9.364])col(21.792,v,0,4.47,.463,true)
  for(let y of [floor,up]){
   for(let [x,l] of [[6.041,22.579],[-13.386,5.772]]){
    B(x,18.042,y-.017,l,.247,y===up?3.519:3.594,glass,curtain,y===up?.511:.637)
    rail(x,19.206,y,l,round(l/1.967))
   }
   B(.091,-18.836,y,32.512,.252,y===up?3.51:3.603,glass,sash,.479)
   for(let i=-2;i<=2;i++)B(i*6.578,-19.271,y,.348,.46,3.519,edge)
   for(let v of [-16.967,6.786]){
    const width=v<0?4.998:10.64
    B(21.524,v,y-.01,.247,width,y===up?3.53:3.617,glass,curtain,.381+.16*(y===floor))
    rail(22.629,v,y,width,round(width/1.967),H)
   }
  }
  for(let u of [-2.635,3.114,8.847,14.589])B(u,19.046,floor,.301,.272,7.598,edge)
  for(let v of [-19.427,-14.31,1.917,6.786,11.966])B(22.371,v,4.928,.318,.43,7.692,edge)
  for(let i=-2;i<=2;i++)B(i*3.845+5.998,18.185,4.955,.109,.239,7.592,alu)
  dushuMealBand(22.931,7.128,H,11.621,'独墅湖二食堂欢迎您')
  dushuMealBand(18.21,-19.772,PI,9.239,'独墅湖二食堂欢迎您')
  dushuMealBand(6.194,19.717,0,22.177,'独墅湖二食堂欢迎您')
  // 3F 与二层连廊错开，柱子不能穿过一、二食堂间的行人通道。
  B(22.05,-4.364,up,1.267,12.322,3.536,night,curtain,.538)
  for(let i of [-10.203,1.413])B(21.907,i,floor,.475,.316,3.61,edge)
  for(let x of [20.84])lamps(x,-5.86,4.45,1.528,1)
  // 三食堂绿灰玻璃屏、边柱、左转楼梯和红黄拼色招牌。
  at(22.154,-16.111,H,()=>{
   B(0,-1.797,.01,7.15,4.694,.284,0xb4b3ae,stone)
   B(0,.829,.002,6.468,.626,.136,0xb4b0ab,stone)
   B(0,-.155,3.634,7.923,.524,.931,0xb58954,stone)
   B(-3.354,.13,3.654,1.189,.109,.877,0xefe9da)
   B(-3.333,.196,3.86,.43,.078,.462,0xa4584c,wall,0,.419)
   B(-.382,.144,3.648,4.948,.116,.89,0xbd2e25)
   lettering(-.376,.246,4.101,'独墅湖三食堂',4.203,.764,cream,false,true)
   B(2.961,.161,3.648,2.117,.141,.891,0xf1c82b)
   for(let [y,t]of [[4.299,'欢迎您到'],[3.909,'三楼就餐']])lettering(2.955,.262,y,t,1.816,.437,0xb02a1e)
   for(let u of [.292,3.139])col(u,-.333,.27,4.205,.391,true)
   for(let j=0;j<3;j++)B(.849+j*.889,-.438,.283,.845,.144,3.365,0xbfbea7,stone)
   for(let j=0;j<4;j++)B(.391+j*.887,-.364,.279,.055,.112,3.352,edge)
   beam(1.731,-.338,1.534,2.744,.167,.08,alu)
   beam(.279,.084,1.714,.649,.096,1.196,0x983433)
   lettering(.277,.166,2.337,'3楼',.682,.369,cream)
   B(-1.535,-3.694,.281,3.687,.132,3.487,cream)
   B(-1.605,-3.583,1.492,2.671,.144,1.362,0xe2ecee,bulb,.834)
   lettering(-1.603,-3.487,2.459,'独墅湖三食堂',2.565,.431,0xb04f72)
   for(let j=0;j<2;j++)for(let k of duo)overheadBar(-2.547+j*.308,-3.477,1.836,-2.339+j*.308,-3.478,1.836+k*.215,.079,j?0xe7bf4f:0x3e9473)
   for(let j=0;j<2;j++)B(-.915,-3.5,1.722+j*.213,1.204,.076,.069,0x727ba3)
  })
  at(23.125,-12.241,H,()=>{
   B(-.78,0,.014,.106,.103,8.102,0xcdc5b8)
   B(-.516,0,.017,.085,.106,3.501,0xc78c3c)
   B(-.255,0,3.42,.581,.123,.111,0xc78c3c)
  })

  // 楼梯自左侧返回，二楼与三楼分别落在不同的短平台，边界以栏杆收口。
  span(11.012,21.751,-18.862,-1.69,.002,.289,0xbdbab2)
  span(10.95,14.73,-18.587,-13.214,8.552,.498,0xd4cbbd)
  span(10.95,18.47,-4.644,-1.659,4.451,.499,0xd5cbbe)
  span(10.895,14.741,-18.589,-13.214,4.457,.493,0xe0dacf)
  span(10.719,11.069,-18.828,-1.689,0,8.911,0xc6bbab)
  span(14.521,14.923,-18.619,-4.692,.267,8.758,0xd0c9bd)
  span(18.296,18.662,-10.641,-1.687,.257,8.69,0xe1ddd1)
  span(10.96,18.359,-1.752,-1.442,.006,8.992,0xd9cebf)
  span(10.986,18.423,-18.797,-18.537,.212,8.828,0xd8d7ca)
  stair(16.65,-11.696,.289,PI,3.372,7.069,floor-.289,18,[0xb9a692,0x9a3a29,0xdec475])
  stair(12.852,-4.658,floor,0,3.27,8.574,up-floor,17,[0xb19f79,0x974439])
  B(10.789,-7.728,9.039,.196,4.359,3.512,0xb7b2a9,stone)
  for(let j=0;j<3;j++)B(10.677,-9.116+j*1.397,10.47,.154,1.348,1.14,[0x967550,0x6d7f6b,0x963a28][j],stone)
  for(let y of [floor,up]){
   counter(-10.346,-13.182,-H,3,y)
   counter(-.321,-12.101,0,3,y)
   for(let i=-2;i<=2;i++)for(let v of [3.666,10.084])dining(i*5.586+.076,v,y,i+3+(v>4))
   for(let i=-1;i<=1;i++)dining(-15.576,-1.762+i*5.694,y,2-i)
   for(let x of [-11.93,0.458,11.054])for(let z of [1.564,14.786]){
    if(x>8&&z<4)continue
    B(x,z,y,.472,.456,y===up?3.492:3.627,0xe4ddcf,stone)
    B(x,z,y,.514,.503,.327,0x705c4e)
   }
   // 架空层台阶出来后，深色地砖沿服务台前的通道展开。
   for(let j=-3;j<=3;j++)B(.1+2.913*j,-7.753,y-.012,.948,.955,.035,0x695c53,stone)
   for(let z of [-8.923,15.692])B(.1,z,y-.012,20.973,.179,.035,0x76695d,stone)
   for(let z of [-6.164,1.321,8.714,15.13]){
    lamps(-3.721,z,y===up?12.528:8.55,28.048,7)
    for(let k of duo)B(-3.591,z+.317*k,(y===up?12.528:8.55)-.029,28.036,.066,.041,0x68625d)
   }
  }
  for(let j=0;j<3;j++){
   B(20.019,-4.612+j*1.84,8.435,.96,.21,.13,0xffead1,bulb,.73)
   B(22.067,-16.254+j*.92,4.338,.294,.283,.152,0xfff1cc,bulb,.788)
  }
  for(let i=0;i<4;i++)parkedCycle(4.86+i*1.098,15.6,H+.048*i,i%2?0x447882:0x656163,false)
  // 航拍可见的屋面以平顶为主，设备分散在边带。
  machine(4.109,15.752,0,11.797,13.008)
  machine(18.813,-2.869,H,7.989,13.003)
  beam(-12.931,-2.494,12.984,1.149,16.932,.208,0x797673)
  beam(4.446,-3.178,12.984,18.478,.321,.135,0x959289)
  B(-2.819,3.419,12.991,4.797,3.571,.368,0x858581,screenWall)
  B(-2.819,3.419,13.351,4.894,3.625,.142,0x9f9c96,roof)
  return
 }
 // 一食堂东侧架空层，连续直通到松涛街。南面商店详见广场组。
 cover(0,0,44.4,26.4)
 cover(-36,-4,28.0,12.4,0,.55)
 rect(314.238,-153.37,51.628,7.93,'#bebbb2',0,.49)
 rect(340.6,-153.926,11.718,6.424,'#c6c0b3',0,.41)
 rect(286.159,-150.174,12.944,3.521,'#bdb8ad',0,.341)
 B(2.4,-8.18,0,38.4,8.44,4.451,0x777570,fired)
 B(2.4,3.633,.011,38.4,.674,4.478,0x727573,fired)
 for(let s of duo){
  const z=s>0?3.307:-3.917
  at(2.4,z,s>0?PI:0,()=>{
   B(0,.067,.196,37.617,.203,3.457,0x344550,curtain,.521)
   lineOf(16,37.617,(x,q)=>{
    B(x,.197,.161,.119,.186,3.558,steel)
    B(x,.167,3.712,q-.038,.273,.473,edge)
   })
   beam(0,.213,2.845,37.568,.143,.117,alu)
   beam(0,.166,3.711,12.265,.339,.374,s>0?0x73543a:gray)
  })
  for(let j=-2;j<=2;j++){
   B(j*8.162+2,z-s*.498,.008,.455,.46,4.478,0xc8c6c1,stone)
   B(j*8.162+2,z-s*1.349,4.249,.904,.329,.092,0xffefc1,bulb,.861)
  }
 }
 B(.28,-.319,4.306,43.181,7.324,.166,edge)
 // 两端的退进橱窗。
 for(let [z,d] of [[-8.187,7.626],[5.529,4.594]])at(21.631,z,H,()=>{
  B(0,.061,.202,d,.193,3.41,night,curtain,.63)
  beam(0,.194,2.819,d,.101,.093,alu)
  beam(0,.142,3.63,d,.329,.521,0x6d6e69)
  lineOf(round(d/1.34),d,u=>B(u,.143,.247,.074,.132,3.39,alu))
 })
 B(19.021,7.604,.015,5.483,.327,4.427,0x6a6965,fired)
 B(2.4,-12.46,1.25,28.6,.18,2.45,night,sash,.36)
 B(12.2,-12.50,.10,4.4,.20,3.15,0x49535b,screenWall)
 beam(12.2,-13.15,3.45,5.4,1.35,.26,slab)
 for(let x of [-20.9,-14.4,-7.8,-1.2,5.4,12,18.6,21.1])col(x,11.9,0,4.45,.412)
 for(let v of [-11.782,4.621,8.447])col(-20.94,v,0,4.45,.465)
 for(let v of [-11.8,-4,4,10.627])col(22.061,v,0,4.45,.369)
 // 主厅上层沿东西贯通，西端留出与连廊同宽的口。
 for(let [y,h,c]of[[4.45,.5,0xd9d2bf],[8.55,.5,0xd1ccc2],[12.511,.337,edge]])B(0,.012,y,44.117,26.033,h,c,stone)
 B(.593,-.541,up,41.984,23.32,3.476,ash,stone)
 ribs(.051,10.774,0,42.006,14)
 rail(.018,12.737,floor,43.221,19)
 rail(.018,12.737,up,43.221,19)
 dushuMealBand(0,13.153,0,43.637,'独墅湖一食堂欢迎您')
 dushuMealBand(-22.132,7.483,-H,10.977,'独墅湖一食堂欢迎您')
 for(let u of [-20.974,21.023])for(let v of [floor,up])B(u,12.635,v,.343,.424,3.564,edge)
 ribs(-20.331,7.081,-H,10.058,4)
 rail(-21.778,7.36,floor,10.594,5,-H)
 rail(-21.778,7.36,up,10.594,5,-H)
 B(-21.418,2.456,4.932,1.291,1.353,7.597,brickC,fired)
 B(-20.608,-11.845,4.907,1.021,2.439,7.617,brickC,fired)
 ribs(-.157,-12.531,PI,41.862,12)
 // 东立面玻璃前五条金属遮阳带。顶部有与宿舍方向平行的小女儿墙。
 at(21.437,0,H,()=>{
  for(let y of [floor,up]){
   let h=y<7?3.587:3.453
   B(0,0,y,24.591,.255,h,0x36505e,curtain,y<7?.54:.32)
   lineOf(14,24.443,u=>B(u,.164,y,.097,.129,h,0x344452))
   for(let j=0;j<5;j++)beam(0,.986,y+.195+j*.218,25.877,.147,.093,edge)
   beam(0,.995,y+1.315,25.856,.118,.123,alu)
   lineOf(11,25.809,u=>B(u,.917,y,.075,.119,1.388,iron))
  }
  for(let u of [-12.34,-4.055,4.054,12.338])B(u,.725,4.448,.337,.484,8.074,edge)
  for(let y of [4.454,8.55,12.475])beam(0,.519,y,26.206,1.157,.445,edge)
  beam(0,.617,12.876,26.401,1.526,.235,0xe8e8df)
  B(0,.695,13.111,26.559,1.658,.186,0xc7c6bf,roof)
 })
 // 展开式门厅。楼上绿底门头及两边橱窗参照校方膳食图。
 at(-19.763,-4.121,-H,()=>{
  at(0,0,0,()=>openGlass(5.442,3.247,0x408769,true),floor)
  for(let s of duo){
   B(4.591*s,0,floor,4.07,.298,3.443,smoke,curtain,.567)
   for(let n=0;n<3;n++){
    B(s*(3.479+n*1.283),.241,floor+.282,1.163,.195,1.932,n%2?0x648991:0x669773)
    B(s*(3.479+n*1.283),.373,floor+1.511,.833,.089,.115,cream)
    B(s*(3.479+n*1.283),.372,floor+.521,.483,.12,.872,n%2?0xb3854a:0xb9cbd5)
   }
  }
  B(0,.079,8.135,12.819,.596,.468,0x497f1b,cornice)
  lettering(0,.402,8.357,'独墅湖一食堂',4.792,.544,0xf1ffe9,false,true,true)
 })
 counter(2.981,-9.376,0,5,floor)
 for(let j=-2;j<=2;j++)for(let z of [1.319,6.455])dining(j*6.352+.07,z,floor,j+2)
 for(let x of [-15.712,-3.401,9.384])for(let z of [-.96,8.992])B(x,z,floor,.665,.638,3.618,0xe3dacb,stone)
 for(let z of [-6.631,-1.173,5.18]){
  lamps(1.878,z,8.55,37.629,8)
  B(1.82,z-.715,8.449,36.214,.267,.119,0x565858)
 }
 for(let x of [-18.681,-13.251,-7.655,-1.772,3.995,9.975,15.864])B(x,-5.713,4.929,1.086,.937,.044,0x8a7262,stone)
 B(0,0,deck,44.112,26.004,.178,0x878681,roofFelt)
 for(let s of duo){
  beam(0,12.824*s,deck+.085,44.081,.366,.508,edge)
  beam(21.86*s,0,deck+.089,.381,25.602,.484,edge)
 }
 machine(11.449,-7.725,0,8.169,13.025)
 machine(-8.063,-10.439,0,10.777,13.026)
 B(-5.182,-4.174,13.01,5.586,3.816,.771,gray,screenWall)
 B(-5.182,-4.174,13.752,5.989,4.166,.181,0xb1aea3,roof)
 for(let q=0;q<2;q++)beam(4.326,-4.626+q*.375,13.013,13.561,.217,.113,0x959391)
 // 有两组楼梯的连廊。楼板分别沿梯井的边缘截止，中心一跨纵向通行。
 const eastX=-25.595,westX=-46.386
 for(let u of [westX,eastX]){
  const sign=u===eastX?-1:1
  own(sign===1?'dFood':'dOne',()=>door(u,1.113,u===eastX?'独墅湖一食堂':'独墅湖二食堂',u===eastX?0x479a5c:0x2a8054,sign))
  col(u-sign*3.137,-9.779,.007,4.46,.496,true)
  span(u-2.778,u+2.778,-11.562,-8.463,4.45,.5,0xe3d9c5)
  span(u-2.778,u+2.778,.414,1.985,4.45,.5,0xe3d9c5)
 }
 for(let [x,u] of [[-50.154,westX-2.741],[westX+2.749,eastX-2.754],[eastX+2.738,-21.963]])span(x,u,-11.573,1.997,4.454,.496,0xe0d5c4)
 span(-50.358,-21.969,-11.6,2.015,8.54,.521,edge)
 span(-50.358,-21.969,-11.611,2.014,12.39,.481,slab)
 span(-50.32,-22.063,-11.211,1.738,9.048,3.37,gray)
 for(let x of [-43.436,-39.22,-35.107,-30.874,-27.111])for(let z of [-8.809,-2.465]){
  if(x< -28||z< -8)B(x,z,4.368,.463,.45,.107,0xffeecb,bulb,.879)
  B(x,z,8.464,.683,.663,.108,0xffebce,bulb,.91)
 }
 for(let s of duo){
  let z=s>0?1.741:-11.303
  for(let y of [floor,9.061]){
   const n=14
   for(let i=0;i<=n;i++)B(-50.135+i*1.999,z,y,.113,.399,3.502,steel)
   B(-36.08,z,y+.034,28.281,.227,.58,0x57696d)
   B(-36.08,z,y+2.788,28.327,.14,.541,0x476376,curtain,.456)
   if(y>7)B(-36.03,z,y+.622,28.1,.116,2.167,glass,curtain,.32)
   B(-36.024,z,y+1.191,28.363,.151,.106,alu)
   let nLouvers=y>7?8:7
   for(let j=0;j<nLouvers;j++){
    beam(-36.117,z+s*.202,y+.361+j*.318,28.383,.21,.093,0xa2a5a6)
   }
  }
  for(let y of [4.453,8.549,12.399])beam(-36.102,z+.072*s,y,28.279,.526,.494,alu)
 }
 for(let z of [-10.957,1.309])rail(-35.531,z,floor,15.577,6)
 for(let i=0;i<6;i++)B(-41.47+i*2.401,-5.927,4.931,.965,.941,.043,0x786958,stone)
 B(-36.093,-4.788,12.86,28.035,13.173,.156,0x898782,roofFelt)
 for(let j=0;j<2;j++)beam(-35.981,-11.437+13.288*j,12.849,28.104,.346,.428,0xc3c7c5)
}
// 独墅湖二期文综楼单体（1001~1004，w依次65/63/61/59m，+z南、+x东广场）
function liberalBar(n,w){
 const hw=w*.5,idx=n-1001
 // 五层标高：二层顶7.8m与东侧红砖廊桥顶高齐平，屋面19.5m
 const ys=[0,4.0,7.8,11.7,15.6,19.5],H0=19.5
 // 实拍色彩体系：灰白主体、深灰砖墙、深藏青楼梯间、浅钢栏杆、橙色平台、碳灰端塔
 const cWall=0xebece6,cWall2=0xdfe1da,cTrim=0xf5f5ef,cSlab=0xe4e5de
 const cGrey=0x8d9398,cDarkGrey=0x5d646b,cCharcoal=0x44494f,cCharDark=0x353a40
 const cNavy=0x293b4d,cGlass=0x314c5d,cCurtain=0x43677c,cSky=0x5d98aa
 const cAlu=0xcfd5d8,cRail=0xdce1e3,cDarkAlu=0x49525a
 const cRoof=0xb5b8b4,cRoofDark=0xa0a4a0,cPlinth=0x7c8084
 const cOrange=0xd96b34,cOrangeDark=0xb65225,cFinMetal=0x47505a,cFinLight=0xe9ebe6
 // 确定性窗灯分布（无随机）
 const lit=(a,b,lo=.16,hi=.84)=>lo+(((n*37+a*19+b*13+a*b*7)&255)/255)*(hi-lo)

 // 地面树障覆盖：主体及西端向南桥翼，留空东广场与楼间庭院通路
 cover(0,0,w+.8,11.4)
 if(n>1001)cover(-hw+5,8.5,10.4,6.4)

 // 1. 主建筑核心体块（西端10m实腹联络段 + 中段退凹核体，避开东端架空/端塔）
 const eastCut=n===1001?hw-1.3:n===1004?hw-5.4:hw-2.6
 const midX0=-hw+10.0,midW=eastCut-midX0,midCx=(midX0+eastCut)*.5
 const southBack=n===1001?5.05:n===1002?4.55:4.75
 const midD=5.4+southBack,midCz=(southBack-5.4)*.5

 // 西端实腹段与中段教学主核（1001无南桥，西端仅留0.8m外框，南面全段退至z=5.05防遮窗）
 if(n===1001){
  B(-hw+.40,0,0,.80,10.8,.45,cPlinth,cornice)
  B(-hw+.40,0,.45,.80,10.8,H0-.45,cWall,stone)
  const mX0=-hw+.80,mW=eastCut-mX0,mCx=(mX0+eastCut)*.5
  B(mCx,midCz,0,mW,midD,.45,cPlinth,cornice)
  B(mCx,midCz,.45,mW,midD,H0-.45,cWall,stone)
 }else{
  B(-hw+5.0,0,0,10.0,10.8,.45,cPlinth,cornice)
  B(-hw+5.0,0,.45,10.0,10.8,H0-.45,cWall,stone)
  B(midCx,midCz,0,midW,midD,.45,cPlinth,cornice)
  B(midCx,midCz,.45,midW,midD,H0-.45,cWall,stone)
 }
 // 1003/1004南侧阳台内退墙面采用深灰砖墙，凸显错层白框
 if(n>=1003){
  const rx0=midX0+.2,rx1=n===1003?eastCut:eastCut-.75
  B((rx0+rx1)*.5,southBack+.05,.45,rx1-rx0,.10,H0-.60,cDarkGrey,fired)
 }

 // 2. 灰白平屋顶、可积雪女儿墙及屋面设施
 function buildRoof(){
  const rX1=n===1004?hw-5.4:n===1001?hw-.48:hw-2.50
  const rW=rX1+hw,rCx=(rX1-hw)*.5
  B(rCx,0,H0,rW,10.7,.22,cRoof,roof)
  B(rCx,0,H0+.22,rW-1.6,8.2,.06,cRoofDark,roof)
  // 西侧女儿墙
  B(-hw+.22,0,H0,.44,10.0,.78,cWall2,cornice)
  B(-hw+.22,0,H0+.78,.50,10.1,.14,cTrim,roof)
  // 南侧女儿墙（n>1001时西端10m对接桥翼留口）
  const spX0=n>1001?-hw+9.9:-hw,spW=rX1-spX0,spCx=(spX0+rX1)*.5
  B(spCx,5.20,H0,spW,.44,.78,cWall2,cornice)
  B(spCx,5.20,H0+.78,spW+.08,.50,.14,cTrim,roof)
  // 北侧女儿墙（n<1004时西端10m对接北邻桥翼留口）
  const npX0=n<1004?-hw+9.9:-hw,npW=rX1-npX0,npCx=(npX0+rX1)*.5
  B(npCx,-5.20,H0,npW,.44,.78,cWall2,cornice)
  B(npCx,-5.20,H0+.78,npW+.08,.50,.14,cTrim,roof)
  // 屋面楼梯机房、小型空调设备、白色排风管及天窗条（呼应航拍144）
  const mx=-6.5+idx*4.6
  B(mx,-1.6,H0+.22,5.8,3.6,1.58,cWall2,stone)
  B(mx,-1.6,H0+1.80,6.1,3.9,.18,cTrim,roof)
  B(mx,.22,H0+.55,3.8,.12,.92,cCharDark,screenWall)
  for(let k=0;k<3;k++){
   const ux=-14+k*13.5+idx*1.6,uz=k%2?2.1:-2.2
   B(ux,uz,H0+.22,2.4,1.6,.78,0x6d5a52,cornice)
   B(ux,uz,H0+1.00,2.5,1.7,.12,cRoofDark,roof)
  }
  for(let k=0;k<5;k++){
   const vx=-hw+3.2+(k>2?w-14.5+(k-3)*3.6:k*2.4),vz=k%2?-2.8:2.4
   B(vx,vz,H0+.22,.46,.46,1.45+(k%3)*.32,cTrim,cornice)
  }
  if(n>=1003){
   B(4.5,-2.6,H0+.22,12.4,2.1,.46,cDarkAlu,cornice)
   B(4.5,-2.6,H0+.68,11.8,1.7,.16,cSky,curtain,.32)
  }
 }

 function buildWestAndBridge(){
  // 主体西立面：竖向浅灰遮阳片、竖窗带与层间腰线（不超-hw-0.6）
  for(let s of duo)B(-hw-.08,s*5.10,.45,.44,.60,H0-.45,cTrim,stone)
  for(let f=1;f<=4;f++)B(-hw-.14,0,ys[f]-.12,.30,10.5,.24,cSlab,cornice)
  for(let s of duo){
   B(-hw-.04,s*2.35,4.15,.16,2.8,14.8,cCurtain,curtain,lit(s>0?2:1,3,.22,.64))
   B(-hw-.04,s*2.35,.95,.16,2.8,2.45,cGlass,sash,lit(s>0?4:3,0,.24,.68))
  }
  for(let i=0;i<7;i++){
   const fz=-4.2+i*1.40
   B(-hw-.23,fz,4.05,.38,.18,15.2,i%2?cWall2:cTrim,cornice)
  }
  B(-hw-.22,0,H0-.22,.48,10.8,.34,cTrim,cornice)

  // n>1001向南建联络桥翼接下一排（配短段采光玻璃顶）
  if(n>1001){
   const bx=-hw+5.0,bz=8.5,bd=6.4
   // 底层退凹玻璃通廊与角柱
   B(bx,bz,.08,8.8,5.9,3.82,cGlass,curtain,.52)
   for(let sx of [-4.45,4.45])for(let sz of [-2.25,2.25]){
    B(bx+sx,bz+sz,0,.68,.68,4.02,cCharcoal,stone)
   }
   // 上部四层体块：西侧白灰走廊 + 东侧碳灰砌体面庭院壁（微退避开z=5.4/11.6共面）
   B(-hw+3.55,bz,4.0,7.04,bd,H0-4.0,cWall,stone)
   B(-hw+8.52,bz,4.0,2.90,bd,H0-4.0,cCharcoal,fired)

   B(-hw-.05,bz,4.15,.14,5.2,14.9,cCurtain,curtain,lit(9,2,.28,.66))
   for(let f=1;f<=4;f++)B(-hw-.14,bz,ys[f]-.12,.28,6.12,.22,cSlab,cornice)
   for(let i=0;i<4;i++){
    B(-hw-.23,bz-2.1+i*1.4,4.05,.36,.18,15.1,cWall2,cornice)
   }
   // 桥翼东面（朝楼间内院）：四层深框窗与窗台线
   for(let f=1;f<=4;f++){
    B(-hw+10.02,bz,ys[f]+.92,.14,4.5,2.18,cGlass,sash,lit(f,8,.24,.74))
    B(-hw+10.08,bz,ys[f]+.72,.26,4.8,.16,cGrey,cornice)
   }
   // 屋面西段平顶 + 东段短段采光玻璃顶（台阶坡面蓝绿天窗+铝肋）
   B(-hw+2.22,bz,H0,4.36,bd,.22,cRoof,roof)
   B(-hw+.22,bz,H0,.40,6.16,.78,cWall2,cornice)
   B(-hw+.22,bz,H0+.78,.46,6.16,.14,cTrim,roof)
   const gx=-hw+7.10
   B(gx,bz,H0,5.4,6.14,.38,cDarkAlu,cornice)
   B(gx,bz,H0+.38,5.0,5.96,.20,cSky,curtain,.42)
   B(gx,bz,H0+.58,3.6,5.96,.18,cSky,curtain,.46)
   B(gx,bz,H0+.76,2.0,5.96,.16,cSky,curtain,.50)
   for(let i=0;i<4;i++){
    B(gx,bz-2.34+i*1.56,H0+.36,5.16,.14,.56,cAlu,cornice)
   }
   B(gx,bz,H0+.92,.24,6.04,.14,cAlu,roof)
  }
 }

 // 4. 北立面(-z, z=-5.4)：规整窗带、层间线条、楼梯间与空调外机
 function buildNorth(){
  const nx0=n<1004?-hw+10.4:-hw+1.2
  const nx1=n===1004?hw-5.6:hw-3.0
  const nSpan=nx1-nx0,ncx=(nx0+nx1)*.5
  const nb=n===1004?8:6,step=nSpan/nb
  // 五道横向檐线
  for(let f=1;f<=5;f++){
   B(ncx,-5.52,ys[f]-.14,nSpan+.4,.32,.26,cSlab,cornice)
  }
  // 竖向结构柱肋
  for(let i=0;i<=nb;i++){
   B(nx0+i*step,-5.48,.45,.42,.30,H0-.50,cTrim,stone)
  }
  const stairBay=nb-2
  for(let i=0;i<nb;i++){
   const bx=nx0+(i+.5)*step
   if(i===stairBay){
    // 北侧竖向楼梯间玻璃与平台横梁
    B(bx,-5.46,.45,step*.68,.24,H0-.65,cDarkGrey,stone)
    B(bx,-5.56,1.10,step*.46,.16,17.6,cCurtain,curtain,.68)
    for(let f=1;f<=4;f++)B(bx,-5.60,ys[f]-.08,step*.52,.22,.24,cAlu,cornice)
    continue
   }
   // 1~5层开窗与窗台线、错落空调机
   for(let f=0;f<5;f++){
    const wy=f===0?1.05:ys[f]+.92,wh=f===0?2.35:2.22
    B(bx,-5.45,wy,step*.76,.18,wh,cGlass,sash,lit(i+10,f))
   }
   if(i%2===0){
    for(let f=1;f<=3;f++){
     B(bx+step*.26,-5.68,ys[f]+.52,.94,.42,.68,0xefede4,condenser)
    }
   }
  }
  // 北侧次入口门套与小雨棚
  const dex=nx0+step*1.5
  B(dex,-5.50,.06,2.8,.22,3.15,cGlass,curtain,.62)
  B(dex,-5.78,3.26,3.4,.72,.22,cTrim,cornice)
  B(dex,-5.78,3.48,3.46,.76,.08,cAlu,roof)
 }

 // 5. 南立面(+z, 主立面)：1001竖白格栅+深藏青梯间；1002开窗+浅钢栏杆+橙色平台；1003/4错层白框阳台+深窗洞空调机
 function buildSouth(){
  if(n===1001){

   const lx0=-hw+.8,lx1=hw-12.3,lSpan=lx1-lx0,lcx=(lx0+lx1)*.5
   // 底层退凹柱廊、大窗与窗台线条
   for(let k=0;k<4;k++){
    const gx=lx0+(k+.5)*(lSpan/4)
    B(gx,5.12,.55,lSpan*.23,.20,3.15,cGlass,curtain,lit(k,0,.30,.76))
    B(gx,5.20,.42,lSpan*.235,.26,.14,cSlab,cornice)
    B(gx,5.20,3.70,lSpan*.235,.26,.14,cAlu,cornice)
   }
   for(let i=0;i<=10;i++){
    B(lx0+i*(lSpan/10),5.60,0,.46,.64,4.02,cTrim,stone)
   }
   B(lcx,5.50,3.92,lSpan+.2,.96,.34,cSlab,cornice)
   // 2~5层退凹深蓝灰墙带与玻璃窗（隐现于白格栅后方）
   for(let f=1;f<=4;f++){
    for(let k=0;k<3;k++){
     const gx=lx0+(k+.5)*(lSpan/3)
     B(gx,5.12,ys[f]+.75,lSpan*.31,.20,2.50,f===4?cGlass:cCurtain,f===4?sash:curtain,lit(k+3,f))
    }
    if(f<4)B(lcx,5.20,ys[f+1]-.42,lSpan+.1,.28,.78,cNavy,stone)
   }
   // 五层顶部局部白框窗间墙与顶眉（还原航拍144顶层分段节奏）
   for(let i=0;i<=8;i++){
    B(lx0+i*(lSpan/8),5.44,15.65,.68,.54,3.55,cTrim,stone)
   }
   // 三道横向连系杆与顶檐横梁
   for(let f=2;f<=4;f++)B(lcx,5.72,ys[f]-.10,lSpan+.1,.26,.20,cSlab,cornice)
   B(lcx,5.60,19.16,lSpan+.2,.82,.42,cTrim,cornice)
   // 43片密集竖向白色格栅（每4片设1片加厚通高主肋形成韵律，z<=5.95）
   const nFins=43
   for(let i=0;i<nFins;i++){
    const fx=lx0+.32+i*((lSpan-.64)/(nFins-1))
    const heavy=i%4===0
    const finH=heavy?15.05:11.55
    B(fx,heavy?5.58:5.72,4.16,heavy?.34:.20,heavy?.70:.44,finH,heavy?cTrim:cFinLight,cornice)
   }
   // 5层顶部外侧空调外机位与细横梁
   for(let k=0;k<5;k++){
    B(lx0+3.2+k*11.2,5.32,16.15,.94,.42,.68,0xefede4,condenser)
   }

   const sx=hw-9.6
   B(sx,5.36,.20,5.0,.76,H0+.22,cNavy,stone)
   B(sx,5.36,H0+.42,5.2,.84,.18,cCharDark,roof)
   B(sx,5.70,1.25,3.2,.20,17.4,0x27495c,curtain,.76)
   for(let f=1;f<=4;f++)B(sx,5.76,ys[f]-.08,3.5,.28,.24,cDarkAlu,cornice)
   for(let u of duo)B(sx+u*.88,5.78,1.15,.14,.24,17.6,cAlu)
   B(sx,5.84,3.35,3.6,.56,.18,cDarkAlu,cornice)
   B(sx,5.66,.12,2.4,.20,3.10,0x1f3644,curtain,.72)
   // 东端南向实白转角墙（与东立面厚白框齐平于z=5.42）
   const cx=hw-4.2
   B(cx,5.20,4.18,5.8,.44,15.32,cWall,stone)
   B(cx,5.46,16.35,4.1,.18,2.15,cGlass,sash,.46)
   B(cx,5.52,16.20,4.4,.28,.16,cTrim,cornice)
   for(let u of [-2.2,0,2.2])B(cx+u,5.42,0,.44,.48,4.20,cTrim,stone)
   B(cx,5.12,.20,5.2,.20,3.65,cGlass,curtain,.64)
   return
  }

  if(n===1002){
   // 1002：南侧墙面开窗 + 浅色钢栏杆 + 中央挑出橙色平台
   const sx0=-hw+10.2,sx1=hw-2.8,sSpan=sx1-sx0,scx=(sx0+sx1)*.5
   const nb=8,step=sSpan/nb

   const ox=2.8,ow=12.0,ox0=ox-ow*.5,ox1=ox+ow*.5
   // 五道外挑外廊楼板（退凹墙面在z=4.55，外廊挑至z=5.74）
   for(let f=1;f<=5;f++){
    B(scx,5.14,ys[f]-.12,sSpan+.4,1.20,.26,cSlab,cornice)
   }
   // 9根结构细柱沿外廊外缘竖立
   for(let i=0;i<=nb;i++){
    B(sx0+i*step,5.56,0,.40,.40,H0,cTrim,stone)
   }
   // 退凹白墙开窗（8跨×5层，4层避开橙色平台背板防共面）及窗台线
   for(let f=1;f<=4;f++){
    if(f!==3)B(scx,4.66,ys[f]+.78,sSpan,.22,.14,cWall2,cornice)
   }
   for(let b=0;b<nb;b++){
    const bx=sx0+(b+.5)*step
    for(let f=0;f<5;f++){
     if(f===3&&bx>ox0-.3&&bx<ox1+.3)continue
     const wy=f===0?1.02:ys[f]+.92,wh=f===0?2.45:2.28
     B(bx,4.62,wy,step*.70,.18,wh,cGlass,sash,lit(b+2,f))
    }
    if(b===0||b===7){
     for(let f=1;f<=3;f++)B(bx+(b===0?-1.8:1.8),4.82,ys[f]+.52,.94,.42,.68,0xefede4,condenser)
    }
   }
   // 橙色平台实体（含深灰退凹背墙与落地门窗）
   B(ox,5.38,11.56,ow+.2,1.40,.32,cOrangeDark,cornice)
   B(ox,5.96,11.88,ow+.2,.24,1.12,cOrange,stone)
   for(let u of duo)B(ox+u*(ow*.5-.02),5.42,11.88,.24,1.30,1.12,cOrange,stone)
   B(ox,5.96,13.00,ow+.3,.28,.10,cRail,roof)
   for(let u of duo)B(ox+u*4.2,5.70,11.16,.24,.64,.40,cDarkAlu)
   B(ox,4.62,11.86,ow-.6,.10,3.52,cDarkGrey,stone)
   for(let u of duo)B(ox+u*2.8,4.68,12.10,3.4,.14,2.85,0x2b4555,curtain,.66)

   // 2~5层浅色钢栏杆（4层避开橙色平台分左右两段，无重叠）
   for(let f=1;f<=4;f++){
    const y=ys[f]
    const segs=f===3?[[sx0,ox0-.12],[ox1+.12,sx1]]:[[sx0,sx1]]
    for(let [a,b] of segs){
     const sw=b-a,sc=(a+b)*.5
     B(sc,5.64,y+1.10,sw,.10,.10,cRail,cornice)
     B(sc,5.64,y+.62,sw,.08,.08,cAlu,cornice)
     B(sc,5.63,y+.22,sw,.06,.34,0xc2cacd,screenWall)
    }
    // 栏杆竖向细钢立柱
    for(let b=0;b<nb;b++){
     for(let sub of [.25,.75]){
      const px=sx0+(b+sub)*step
      if(f===3&&px>ox0-.25&&px<ox1+.25)continue
      B(px,5.64,y+.14,.08,.08,1.02,cRail)
     }
    }
   }
   return
  }

  // 1003 & 1004：错层白框阳台 + 深灰砖退凹壁 + 深色窗洞与空调机
  const sx0=-hw+10.2,sx1=n===1003?hw-2.8:hw-6.15
  const sSpan=sx1-sx0,scx=(sx0+sx1)*.5,nb=7,step=sSpan/nb
  // 五道白色外挑楼板（挑至z=5.92 <= 6.2）
  for(let f=1;f<=5;f++){
   B(scx,5.34,ys[f]-.12,sSpan+.2,1.16,.28,cTrim,cornice)
  }
  // 底层深色窗洞与灰白柱廊
  for(let i=0;i<=nb;i++)B(sx0+i*step,5.62,0,.48,.56,3.92,cWall2,stone)
  for(let b=0;b<nb;b++){
   const bx=sx0+(b+.5)*step
   B(bx,4.90,.92,step*.72,.18,2.60,cGlass,sash,lit(b+5,0,.22,.74))
  }
  // 2~5层错层白框阳台节奏（1003与1004相位错开，呼应实拍132与144）
  const isBoxed=(b,f)=>((b+(f%2?1:0)+(f===3?1:0)+(n===1004?1:0))%3)!==0
  for(let f=1;f<=4;f++){
   const y=ys[f],fh=ys[f+1]-ys[f]
   for(let b=0;b<nb;b++){
    const bx=sx0+(b+.5)*step
    // 深色窗洞
    B(bx-.32,4.92,y+.56,step*.60,.18,2.76,cGlass,sash,lit(b+idx*3,f))
    if(isBoxed(b,f)){
     // 白色实体阳台栏板 + 左右白色侧壁形成立体错层白框
     B(bx,5.80,y+.18,step*.88,.24,1.16,cTrim,cornice)
     B(bx-step*.44,5.36,y+.18,.30,1.10,fh-.32,cTrim,stone)
     if(b===nb-1||!isBoxed(b+1,f)){
      B(bx+step*.44,5.36,y+.18,.30,1.10,fh-.32,cTrim,stone)
     }
    }else{
     // 敞开式浅钢栏杆与镂空护栏
     B(bx,5.78,y+1.16,step*.88,.10,.10,cRail,cornice)
     B(bx,5.76,y+.32,step*.86,.07,.76,0x5a656f,screenWall)
    }
    // 窗洞侧空调室外机（错落排布于内凹阳台角落）
    if((b+f)%2===0||!isBoxed(b,f)){
     B(bx+step*.33,5.16,y+.54,.98,.44,.70,0xefede4,condenser)
    }
   }
  }
 }

 function buildEast(){
  if(n===1001){
   // 1001东面：底层架空白柱+退凹玻璃门厅，上部明显起伏竖向金属遮阳片与双道波浪白带
   B(hw-.35,0,0,1.65,10.6,.22,cSlab,stone)
   B(hw-1.12,0,.22,.26,9.4,3.96,0x264152,curtain,.80)
   // 门厅入口铝框、横梁、双开门与筒灯吊顶
   B(hw-.96,0,3.02,.18,9.4,.16,cAlu)
   for(let i=-2;i<=2;i++)B(hw-.96,i*2.1,.22,.18,.14,3.96,cAlu)
   for(let u of duo)B(hw-.82,u*.88,.24,.10,.92,2.72,cAlu)
   B(hw-.50,0,4.18,1.38,10.4,.24,cWall2,cornice)
   for(let lz of [-2.8,0,2.8])B(hw-.46,lz,4.12,.34,.34,.06,0xfff0c8,bulb,.92)
   // 8根架空白柱
   for(let i=0;i<8;i++){
    B(hw+.12,-4.55+i*1.30,.20,.36,.34,4.06,cTrim,stone)
   }
   // 上部退凹深玻璃背板与层间影带
   B(hw-.92,0,4.45,.26,9.4,14.9,0x253e4e,curtain,.44)
   for(let f=2;f<=4;f++)B(hw-.80,0,ys[f]-.12,.28,9.4,.32,cNavy,cornice)
   // 外围白色立体画框（下底槛与南北厚侧壁，顶至19.50与女儿墙无缝衔接）
   B(hw-.40,0,4.38,1.24,10.7,.36,cTrim,cornice)
   for(let s of duo)B(hw-.42,s*5.14,4.38,1.32,.56,H0-4.38,cTrim,stone)
   // 东侧北角对接7.8m红砖廊桥收口线
   B(hw+.08,-4.95,7.58,.72,.92,.28,cDarkAlu,cornice)
   B(hw+.08,-4.95,7.86,.76,.96,.08,cAlu,roof)

   const nSlat=18
   for(let i=0;i<nSlat;i++){
    const t=i/(nSlat-1),fz=-4.40+t*8.80
    const waveOut=.16+.34*(.5+.5*sin(t*PI*1.55-.35))
    const xFront=hw+waveOut,finD=xFront-(hw-.74)
    const finTop=19.84+.28*sin((t-.5)*PI)
    B(hw-.74+finD*.5,fz,4.74,finD,.14,finTop-4.74,i%2?cFinMetal:0x5b646d,cornice)
    B(xFront+.01,fz,4.74,.07,.16,finTop-4.74,cFinLight,cornice)
   }
   // 双道白色波浪横带与起伏顶檐（9段台阶曲线，奇偶微偏防闪烁，南高北低上带/北高南低下带）
   for(let k=0;k<9;k++){
    const t=(k+.5)/9,rz=-4.44+t*8.88,eps=(k%2)*.005
    const xWave=hw+.20+.34*(.5+.5*sin(t*PI*1.55-.35))
    const yLow=9.50-1.32*sin((t-.5)*PI)
    const yHigh=14.85+.96*sin((t-.5)*PI)
    const yTop=19.84+.28*sin((t-.5)*PI)
    B(xWave-.12+eps,rz,yLow,.30,1.02,.34,cTrim,cornice)
    B(xWave-.12+eps,rz,yHigh,.30,1.02,.34,cTrim,cornice)
    B(xWave-.24+eps,rz,yTop,.56,1.02,.32,cTrim,roof)
   }
   return
  }

  if(n===1002||n===1003){
   // 1002/1003东面：上半白框大挑出、下部架空退凹门厅，7.8m处对接红砖廊桥
   const cutTop=n===1003?11.62:10.65
   // 入口两级石材踏步与地坪（不超hw+0.50）
   B(hw-.85,0,0,2.65,10.6,.18,cSlab,stone)
   B(hw-1.15,0,.18,2.05,10.2,.18,cWall2,stone)
   // 底层退凹玻璃门厅与开启门扇、吊顶筒灯
   B(hw-2.38,0,.36,.28,9.4,3.66,0x274252,curtain,.82)
   B(hw-2.22,0,2.92,.18,9.4,.14,cAlu)
   for(let i=-2;i<=2;i++)B(hw-2.22,i*2.05,.36,.18,.14,3.66,cAlu)
   for(let u of duo)B(hw-2.06,u*.86,.38,.10,.88,2.52,cAlu)
   for(let s of duo)B(hw-1.35,s*4.72,.36,2.10,.22,3.66,cCurtain,curtain,.58)
   B(hw-1.35,0,4.02,2.52,10.4,.26,cSlab,cornice)
   for(let lz of [-2.6,0,2.6])B(hw-1.25,lz,3.96,.34,.34,.06,0xfff0c8,bulb,.90)
   // 二层退凹连廊玻璃（位于红砖廊桥后方）
   B(hw-2.38,0,4.28,.28,9.4,3.26,cCurtain,curtain,.56)
   // 4根深灰砖柱立于东缘（呼应红砖廊桥底层青灰砖柱）
   for(let pz of [-4.65,-1.60,1.60,4.65]){
    B(hw-.18,pz,.18,.62,.62,7.36,cCharcoal,fired)
   }
   // 7.8m对接红砖廊桥收口梁与压顶
   B(hw-.08,0,7.52,.82,10.6,.30,cSlab,cornice)
   B(hw-.08,0,7.82,.86,10.7,.08,cAlu,roof)

   // 三层架空退凹玻璃段（1003尤为显著，呼应实拍5-front-1）
   B(hw-2.42,0,7.88,.26,9.6,cutTop-7.88,0x2a4555,curtain,.48)
   for(let mz of [-3.2,0,3.2])B(hw-2.26,mz,7.88,.18,.14,cutTop-7.88,cDarkAlu)
   for(let s of duo)B(hw-1.75,s*3.9,7.88,.44,.44,cutTop-7.88,cDarkGrey,stone)
   // 挑出白框底面吊顶与筒灯
   B(hw-1.05,0,cutTop,3.04,10.7,.32,cWall2,cornice)
   for(let lz of [-2.4,2.4])B(hw-.65,lz,cutTop-.06,.34,.34,.06,0xfff0c8,bulb,.85)

   // 上半挑出白框主体、独立平屋面与立体外框（前缘达hw+0.56 <= hw+0.6，无女儿墙重叠）
   B(hw-1.12,0,cutTop+.28,2.86,10.5,H0-cutTop-.28,cWall,stone)
   B(hw-1.18,0,H0,2.64,9.9,.22,cRoof,roof)
   B(hw-.98,0,cutTop+.10,3.02,10.8,.40,cTrim,cornice)
   B(hw+.31,0,H0,.44,10.8,.78,cTrim,cornice)
   B(hw+.31,0,H0+.78,.50,10.86,.14,cTrim,roof)
   for(let s of duo){
    B(hw-.98,s*5.12,cutTop+.12,3.02,.56,H0-cutTop-.12,cTrim,stone)
    B(hw-1.21,s*5.20,H0,2.58,.44,.78,cTrim,cornice)
    B(hw-1.21,s*5.20,H0+.78,2.56,.50,.14,cTrim,roof)
   }
   // 东端白墙标志性竖向深影缝窗与水平分缝（实拍5-front-1）
   B(hw+.32,-2.6,cutTop+1.35,.16,.34,H0-cutTop-2.3,cCharDark,curtain,.36)
   B(hw+.33,-2.6,cutTop+1.25,.18,.48,.12,cAlu,cornice)
   for(let sy of [15.6,17.6])B(hw+.32,0,sy,.06,9.5,.07,0xc6cac4)
   // 1002东端南侧增加高层退凹角窗（呼应5-left-1）
   if(n===1002){
    B(hw-1.15,5.38,15.95,2.0,.18,2.55,cGlass,sash,.52)
    B(hw-1.15,5.44,15.80,2.2,.26,.14,cTrim,cornice)
    B(hw-1.15,5.38,12.10,2.0,.18,2.55,cGlass,sash,.44)
    B(hw-1.15,5.44,11.95,2.2,.26,.14,cTrim,cornice)
   }
   return
  }

  // 1004东面：碳灰砌体端塔（略高出主屋面）+ 竖向通高玻璃梯间 + 7.8m廊桥对接与门厅
  // 底层门厅踏步、退凹玻璃大门与碳灰砖柱
  B(hw-.35,0,0,1.65,10.6,.20,cSlab,stone)
  B(hw-3.60,0,0,3.60,10.8,4.02,cCharcoal,fired)
  B(hw-1.72,0,.20,.26,8.6,3.76,0x274252,curtain,.80)
  B(hw-1.56,0,2.94,.18,8.6,.14,cAlu)
  for(let i=-2;i<=2;i++)B(hw-1.56,i*1.95,.20,.18,.14,3.76,cAlu)
  for(let u of duo)B(hw-1.42,u*.82,.22,.10,.86,2.62,cAlu)
  for(let lz of [-2.4,0,2.4])B(hw-.85,lz,3.94,.34,.34,.06,0xfff0c8,bulb,.90)
  for(let pz of [-4.72,-1.62,1.62,4.72]){
   B(hw+.06,pz,.18,.66,.66,3.88,cCharcoal,fired)
  }

  B(hw-2.55,0,4.0,5.70,10.8,16.6,cCharcoal,fired)
  B(hw-2.55,0,20.60,5.30,10.2,.18,cRoofDark,roof)
  // 塔顶浅灰边框女儿墙压顶（呼应航拍132与f1_46）
  for(let s of duo){
   B(hw-2.55,s*5.18,20.52,5.78,.44,.48,cSlab,cornice)
   B(hw-2.55,s*5.18,21.00,5.84,.50,.12,cTrim,roof)
  }
  for(let ux of [hw-5.18,hw+.08]){
   B(ux,0,20.52,.44,9.92,.48,cSlab,cornice)
   B(ux,0,21.00,.50,10.0,.12,cTrim,roof)
  }
  // 东面7.8m廊桥对接线、二层连廊窗与高层双窗（实拍5-front-1右侧）
  B(hw+.32,0,7.54,.32,10.8,.30,cSlab,cornice)
  B(hw+.32,0,7.84,.36,10.86,.08,cAlu,roof)
  B(hw+.31,0,4.35,.18,7.4,2.85,cCurtain,curtain,.50)
  for(let wz of [-1.85,1.85]){
   B(hw+.31,wz,16.35,.18,2.25,2.65,cGlass,sash,.46)
   B(hw+.36,wz,16.20,.26,2.45,.16,cGrey,cornice)
  }
  for(let s of duo)B(hw+.32,s*4.98,4.0,.20,.30,16.6,cGrey,cornice)

  const stx=hw-4.45
  B(stx,5.45,.20,2.9,.60,20.32,cCharDark,stone)
  B(stx,5.74,1.05,2.35,.20,18.7,0x315668,curtain,.76)
  for(let f=1;f<=5;f++)B(stx,5.80,ys[f]-.08,2.65,.24,.22,cAlu,cornice)
  for(let u of duo)B(stx+u*.64,5.82,.95,.14,.22,18.9,cAlu)
  B(stx,5.55,20.52,3.06,.82,.26,cSlab,roof)
  // 北侧对应竖向梯间采光窗
  B(stx,-5.48,1.15,2.2,.20,17.8,cCurtain,curtain,.54)
  for(let f=1;f<=4;f++)B(stx,-5.54,ys[f]-.08,2.4,.22,.20,cAlu,cornice)
 }

 buildRoof()
 buildWestAndBridge()
 buildNorth()
 buildSouth()
 buildEast()
}

// 钟塔临水的广场。132 秒的镜头可见灰石驳岸、宽台阶、浅色花池、垂柳和几格车位。
function humanitiesBank(){
 const x=-153.42,z=191.88,r=12.647,rx=24.71-r,rz=18.705-r
 const wall=0x8c9188,cap=0xc9c9bd,pave=0xbebcb3
 // 沿既有圆角水岸包两道石材压顶。保持原水面和岸边行走区域。
 function bank(offset,y,w,h,col){
  const ps=[]
  for(let q=0;q<4;q++){
   const dx=q===0||q===3?rx:-rx,dz=q<2?rz:-rz
   for(let i=0;i<=9;i++){
    const a=H*(q+i/9)
    ps.push([x+dx+(r+offset)*cos(a),z+dz+(r+offset)*sin(a)])
   }
  }
  for(let i=0;i<ps.length;i++)stroke(...ps[i],...ps[(i+1)%ps.length],y,w,h,col,stone,.081)
 }
 bank(.18,0,.598,.278,wall)
 bank(.19,.275,.654,.117,cap)
 // 西岸两段台阶朝水面逐级降下，平台边缘和花池相接。
 for(let c of [186.75,196.985]){
  B(-181.13,c,0,4.873,6.62,.076,pave,stone)
  for(let i=0;i<4;i++)
   B(-181.188-i*.677,c,.069,.676,6.679,.059+.108*i,i%2?0xc3c0b8:0xd5d2c4,stone)
  B(-184.711,c,0,2.332,6.718,.452,pave,stone)
  for(let s of duo){
   B(-182.149,c+s*3.469,0,3.227,.242,.58,wall,stone)
   B(-182.184,c+s*3.471,.58,3.329,.283,.115,cap,6)
  }
  for(let k of [-2.56,0,2.56]){
   B(-179.123,c+k,0,.348,.382,.508,wall,stone)
   B(-179.116,c+k,.504,.37,.381,.093,cap,6)
  }
 }
 for(let [i,c] of [181.584,191.873,202.096].entries()){
  const u=i===1?-182.293:-183.317
  B(u,c,0,6.417,2.289,.757,wall,stone)
  B(u,c,.755,6.597,2.427,.116,cap,6)
  B(u,c,.872,6.121,1.947,.091,0x68573c)
  for(let j=0;j<6;j++){
   const h=.441+.282*sin(c+j)
   B(u+j-2.5,c,.961,.984,1.777,h,j%2?0x66964a:0x749b4a,2)
   B(u+j-2.463,c,.948+h,.802,1.449,.147,0x91ae57,2)
  }
 }
 // 狭长的草池分割停车位和广场，南北向留出步行缺口。
 for(let v of [151.269,168.431,190.397,204.17])for(let u of [-207.83,-196.741,-185.653]){
  if(u>-190&&(v>188||v<152))continue
  for(let s of duo){
   B(u,v+s*1.523,0,9.274,.193,.137,cap,stone)
   B(u+s*4.657,v,0,.172,3.226,.136,cap,stone)
  }
  for(let j=0;j<3;j++){
   const side=v===151.269?-.74:.716
   B(u+j*1.715-2.492,v+side,0,1.658,.814,.464+.148*sin(u+j),j===1?0x88ab54:0x719e4b,2)
  }
 }
 rect(-199.77,183.472,23.495,5.631,'#999b94',0,.445)
 parkingBays(-199.675,180.919,8,2.849,5.107,0,1,0xeae8da)
 const colors=[0xe0ded1,0x385163,0,0,0xb4c0be,0xa14438,0,0xeeeae0]
 for(let i=0;i<colors.length;i++){
  const u=-211.071+2.849*i
  for(let s of duo)B(u+1.425+s*.581,185.54,0,.641,.166,.114,0x696964,stone)
  if(colors[i])northParkedHatchback(u+1.409,183.479,PI+.014*cos(i),colors[i])
 }
}

// 柳条拂向水面。将每组叶子挂在对应枝梢，春秋缩短，冬季显示裸枝。
function humanitiesWillow(x,z,h,phase){
 const index=current.wood.length
 tree(x,z,h,.359,{evergreen:false,crown:.787})
 const treeInfo=current.wood[index]
 if(!treeInfo)return
 for(let i=0;i<8;i++){
  const a=phase+.7854*i,r=2.694+.506*sin(phase+2.216*i)
  const x1=x+sin(a)*r*.61,z1=z+cos(a)*r*.61,y1=h*(.607+.076*sin(a*3))
  overheadBar(x,z,3.09,x1,z1,y1,.174,0x65462f)
  for(let s of duo){
   const b=a+s*.166,u=sin(b),v=cos(b),f=sin(2.473*i+phase+s)
   const p=x+u*(r+.346*s),t=z+v*(r+.346*s),top=h*(.726+.082*f)
   const foot=v<.188?4.238+.619*sin(b*3.1):1.783+1.109*cos(3.975*i+phase+2.4*s)
   const span=top-foot,shade=.362+.048*s+.047*f
   overheadBar(x1,z1,y1,p,t,top,.113,0x74573b)
   winterBar(p,t,top,p+.441*u,t+.441*v,top-span*.248,.068,0x836042)
   winterBar(p+.441*u,t+.441*v,top-span*.248,p+.582*u,t+.582*v,foot+.31,.046,0x856747)
   const first=boxes.length
   B(p,t,top-.594,1.714,1.6,1.276,0xe8efdf,65,shade)
   B(p+.246*u,t+.246*v,top-span*.514,1.082,.984,span*.548,0xe3e9d0,65,shade+.027)
   B(p+.413*u,t+.413*v,top-span*.857,.662,.654,span*.486,0xe7ebd3,65,shade)
   B(p+.451*u,t+.451*v,foot,.411,.39,span*.354,0xecefd8,65,shade+.011)
   crownTips(treeInfo,first,[p,t,top])
  }
 }
}

// 文综楼 1005 临水钟塔，四面表针与全校时钟同步。
function humanitiesTower(){
 const iron=0x353a3f,charcoal=0x252c31,warm=0xbf6144,firedDark=0xa14b35
 const cap=0xb1b5b2,creamStone=0xe0ddd1,shadow=0x362a28
 cover(0,0,7.86,8.371)
 // 临水的方塔。四边外露的深色柱脚压在灰石台座上，西南侧铺地接文综广场。
 B(0,0,0,7.92,8.382,.12,0xb7b4a8,stone)
 B(0,0,.117,6.665,7.094,.188,0x838583,stone)
 B(0,0,.303,5.49,5.98,2.453,0x4b5054,stone)
 B(0,0,2.756,5.656,6.129,.149,iron,6)
 B(0,0,2.902,5.511,5.974,20.972,firedDark,fired)
 for(let i=0;i<4;i++)at(0,0,i*H,()=>{
  const width=i%2?5.976:5.51,z=i%2?2.755:2.988,r=width*.5
  B(0,z+.028,.369,2.677,.112,2.232,i===2?charcoal:warm,i===2?screenWall:fired)
  B(0,z+.083,2.587,2.951,.191,.173,iron,6)
  for(let s of duo)B(s*1.414,z+.116,.315,.204,.211,2.323,iron,6)
  // 132 秒正面可见六组孔洞。每组两列四行，分段砖缝比黑色竖槽浅。
  B(0,z+.021,2.907,width-.889,.154,17.519,warm,fired)
  for(let k=0;k<6;k++){
   const y=2.922+k*2.884
   B(0,z+.086,y,width-.312,.113,.076,0x7a4d40,6)
   for(let m=0;m<4;m++)for(let s of duo)
    B(s*.293,z+.107,y+.658+.46*m,.261,.09,.264,shadow,6)
  }
  for(let s of duo){
   B(s*(r-.627),z+.081,.289,.213,.243,23.579,iron,6)
   B(s*(r-.461),z+.118,2.939,.085,.121,17.372,0x824231,6)
  }
  B(0,z+.088,20.251,width-.346,.171,.144,iron,6)
  B(0,z+.067,20.386,3.261,.226,3.382,0x4b3a35,stone)
  for(let j=0;j<4;j++){
   const x=(j-1.5)*.529
   B(x,z+.241,20.691,.364,.338,3.153,firedDark,fired)
   B(x,z+.417,20.749,.313,.067,.554,creamStone,stone)
  }
  for(let s of duo)B(s*1.479,z+.207,20.355,.24,.307,3.934,iron,6)
 })
 for(let x of duo)for(let z of duo){
  B(x*2.662,z*2.901,.305,.395,.401,20.099,0x874936,fired)
  B(x*2.67,z*2.911,20.354,.544,.53,9.47,iron,stone)
 }
 // 靠东的一面另有探出的小平台，位于钟盘旁。
 at(0,0,H,()=>{
  B(0,3.072,23.644,2.655,1.488,.281,charcoal,6)
  B(0,3.507,23.925,2.559,.607,1.049,warm,fired)
  for(let s of duo)B(s*1.198,3.062,23.929,.162,1.138,1.04,iron,6)
  B(0,3.548,24.973,2.711,.687,.113,iron,6)
 })
 for(let s of duo){
  B(0,s*2.788,23.884,5.958,.725,.428,charcoal,6)
  B(s*2.591,0,23.884,.768,4.849,.428,charcoal,6)
  B(0,s*2.788,29.022,5.97,.739,.809,iron,6)
  B(s*2.591,0,29.022,.772,4.843,.809,iron,6)
 }
 // 四面方表独立悬在框中。表针使用场景统一的时间，留出透空的侧缝。
 for(let i=0;i<4;i++)at(0,0,i*H,()=>{
  const z=i%2?2.594:2.824,mid=26.652,len=i%2?5.652:5.172
  for(let k of [-1,1]){
   B(0,z,mid+k*1.641-.079,len,.243,.168,iron,6)
   B(1.681*k,z+.057,24.296,.19,.363,4.727,charcoal,6)
   B(1.411*k,z+.196,24.993,.078,.093,3.307,cap,6)
   B(k*1.463,z+.105,29.114,.095,.646,.548,cap,6)
  }
  B(0,z,mid-1.513,3.056,.281,3.026,charcoal,6)
  B(0,z+.139,mid-1.359,2.719,.096,2.718,creamStone,6)
  B(0,z+.187,mid-1.265,2.53,.087,2.53,0xf6f4e9,bulb,.285)
  for(let j=0;j<12;j++){
   const t=j*PI/6,major=j%3===0,sx=Math.abs(sin(t)),sz=Math.abs(cos(t))
   const r=major?1.084:1.169,w=.061+sx*(major?.226:.074),h=.061+sz*(major?.226:.074)
   B(sin(t)*r,z+.249,mid+cos(t)*r-h*.5,w,.057,h,charcoal,6)
  }
  B(0,z+.254,mid+.691,.208,.068,.131,firedDark,6)
  B(0,z+.273,mid-.096,.181,.091,.19,charcoal,6)
  const [u,v]=dot(0,z+.337)
  dials.push([u,v,Y+mid,1.117,A,0x171b21])
 })
 // 航拍能从上方看穿钢架。十字形横梁上方是四根斜拉线和一根细避雷针。
 B(0,0,29.513,5.466,.344,.211,iron,6)
 B(0,0,29.501,.326,5.936,.236,iron,6)
 B(0,0,29.724,.754,.784,.245,iron,6)
 B(0,0,29.945,.126,.127,2.905,0x939fa6,6)
 for(let s of duo)for(let v of duo)overheadBar(s*2.613,v*2.846,29.796,0,0,30.845,.061,0x667982)
}

// 独墅湖二期五六食堂：三边橘红挑空盒体+灰平屋面、浅粉圆柱架空、玻璃圆柱楼梯间、东侧玻璃廊、中央跨桥大阶梯与灰白横条贴面
// 五六食堂。按后勤食堂风采图重建两套门厅和档口，座位数及后墙位置按楼体压缩。
// 坐标轴与地图相同，两层楼板共用下方投影，砖缝和灯光以建筑中心为原点。
function dushuSouthCanteens(){
 const S=(x,z,y,w,d,h,c)=>B(x,z,y,w,d,h,c,69)
 const L=(x,z,y,w,d,h,c=0xfff5df)=>B(x,z,y,w,d,h,c,84)
 const black=0x34373a,gray=0x777d7b,steel=0xb8bfbb,oak=0xb18b5b,latte=0xceb797
 const tile=0xd6d2c5,cream=0xeee8d9,white=0xf5f2e9,green=0x197552
 const ox=2.75
 function foliage(x,z,scale,small=false){
  const s=scale,pot=small?0xe4e4d9:0x323537
  S(x,z,0,.387*s,.368*s,.449*s,pot)
  S(x,z,.397*s,.455*s,.441*s,.118*s,pot)
  S(x,z,.493*s,.326*s,.311*s,.231*s,0x274534)
  for(let t of duo){
    B(x+t*.176*s,z,.652*s,.596*s,.286*s,.177*s,t>0?0x2f5738:0x446843,overheadSteel,t*.516)
    B(x,z+t*.176*s,.703*s,.581*s,.27*s,.183*s,t>0?0x416739:0x295237,overheadSteel,-t*.617,H)
  }
 }
 function infoDesk(){
  // 面向来人的茶水台和迎新屏。
  at(-1.327,-1.553,H,()=>{
   S(0,0,0,3.614,.192,4.168,0x917654)
   for(let i=-8;i<=8;i++)S(i*.212,.131,0,.083,.143,4.162,latte)
   S(0,.194,.826,2.536,.177,3.362,white)
   for(let j=0;j<2;j++)for(let i=-5;i<=5;i++)if((j+i)%2===0)S(i*.229,.289,3.149+j*.121,.226,.043,.116,0x6aab89)
   lettering(0,.322,3.616,'独墅湖五食堂',2.122,.342,0x373c3a)
   S(0,.313,1.853,2.421,.139,1.299,black)
   L(0,.395,1.922,2.284,.048,1.154,0x982632)
   lettering(0,.451,2.58,'欢迎新同学',1.955,.387,0xfff2da,false,true)
   L(0,.437,2.246,1.533,.025,.029,0xebcaaf)
   L(0,.432,2.064,.937,.025,.056,0xc2725b)
   // 浅木台、秤盘与茶水桶。
   S(.296,.612,.018,2.451,.784,1.047,0xe0cc9f)
   S(.302,.629,1.053,2.548,.861,.086,0xf1e3c1)
   S(.352,1.036,.261,1.317,.129,.676,0xd8c59e)
   lettering(.352,1.131,.61,'爱心茶水',1.208,.269,green)
   S(-1.262,.591,.026,1.081,.738,.673,0xd5bb8e)
   S(-1.263,.591,.688,1.119,.777,.078,cream)
   // 黑盖保温桶，绿腰封上方留出提手。八角桶身与秤台分开。
   for(const [y,r,h,c] of [[.766,.196,.051,black],[.816,.189,.494,0xa7adac],[.988,.196,.196,green],[1.298,.201,.075,black]]){
    for(let i=0;i<4;i++)B(-.979,.6,y+i*.001,r*.829,r*2,h-i*.002,c,69,0,i*PI/4)
   }
   for(const s of duo)S(-.979+s*.092,.593,1.367,.041,.048,.068,black)
   S(-.979,.593,1.429,.226,.049,.035,black)
   S(-.979,.826,.903,.062,.137,.058,0x555c5a)
   S(-.979,.877,.856,.053,.051,.083,steel)
   // 后勤照片中，出餐秤的价目屏独立在茶桶左侧。
   S(-1.522,.626,.766,.459,.528,.106,0x354058)
   S(-1.522,.518,.861,.417,.311,.052,steel)
   S(-1.592,.77,.872,.204,.12,.019,0x8fbaad)
   for(let i=0;i<3;i++)for(let j=0;j<2;j++)S(-1.437+.046*i,.736+.061*j,.871,.035,.048,.021,i===2?0xc16b59:cream)
   S(-1.51,.27,.762,.065,.063,1.464,black)
   S(-1.511,.318,1.806,1.011,.122,.637,black)
   L(-1.511,.387,1.849,.937,.029,.548,0x9abce6)
   for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)S(-1.51+i*.292,.408,1.966+j*.108,.203,.021,.024,0x5779a0)
   for(let i=0;i<2;i++){
    S(.32+i*.759,.53,1.124,.568,.093,.367,green)
    S(.32+i*.759,.584,1.179,.472,.046,.251,cream)
   }
  })
  // 卫生监督大屏朝向走道。五盆小绿植围在格栅脚下。
  at(4.587,-1.526,-H,()=>{
   for(let i=-8;i<=8;i++)S(i*.205,0,0,.102,.167,4.172,0xbd9c70)
   S(0,.038,0,3.397,.184,.118,0x8e744f)
   S(0,.119,3.139,3.415,.144,.719,oak)
   lettering(0,.231,3.531,'食安监管平台',3.081,.463,white,false,true)
   S(0,.165,1.139,3.273,.169,1.936,black)
   L(0,.258,1.211,3.13,.041,1.807,0x164452)
   for(let s of duo){
    L(s*1.14,.288,1.304,.738,.024,1.579,0x164e53)
    for(let j=0;j<4;j++){
     L(s*1.36,.305,1.4+j*.38,.115,.034,.107,0x3fc3a1)
     L(s*1.108,.305,1.412+j*.38,.252,.033,.048,0xb7ddd1)
    }
   }
   for(let i=-3;i<=3;i++)L(i*.181,.309,1.454,.095,.039,.721+.329*cos(i*1.29),0x6291c5)
   for(let j=0;j<5;j++)foliage((j-2)*.676,.459,.698,true)
  })
 }
 function weighIn(){
  // 六食堂入口的木格墙、蓝白方向小牌、绿盆栽和自选台的红色排队带。
  at(-1.356,-1.501,H,()=>{
   S(0,0,0,3.792,.277,4.222,0x57412f)
   for(let j=-9;j<=9;j++)S(j*.199,.138,.064,.123,.163,4.096,0xbd8e62)
   L(0,.201,4.021,3.791,.119,.109)
   lettering(0,.262,2.987,'苏州大学',2.455,.58,0xa52124,false,true,true)
   S(.593,.627,0,.119,.093,2.483,plateColor)
   S(.593,.626,.015,.6,.581,.126,0xe9e8db)
   for(let i=0;i<5;i++){
    const x=.578+(i%2?-.068:.075)
    S(x,.696,.691+i*.349,1.77-.084*i,.112,.312,0x2c4866)
    if(i===4)lettering(x,.778,.847+i*.349,'欢迎光临',1.168,.236,white,false,true)
    else S(x,.765,.819+i*.349,1.084-.084*i,.042,.062,0xdee0cb)
   }
   foliage(-.889,.639,1.239)
  })
  at(6.729,-1.01,-H,()=>{
    S(0,0,.068,3.36,.453,4.16,0x927953)
    for(let i=-7;i<=7;i++)S(i*.222,.241,.101,.123,.19,4.085,0xc59866)
    L(0,.324,1.395,2.125,.101,1.634,cream)
    for(let j=0;j<5;j++)S(0,.396,1.613+j*.277,1.632-j*.177,.051,.087,j===4?0xa9342e:0x718273)
    foliage(-.6,.833,1.018)
  })
  for(let j=0;j<5;j++){
   const x=-7.798+1.758*j
   S(x,-6.991,.011,.362,.361,.059,steel)
   S(x,-6.991,.068,.077,.078,1.051,0x888f8d)
   S(x,-6.991,1.076,.112,.111,.071,black)
   if(j<4)S(x+.879,-6.991,.979,1.726,.032,.097,0xba3535)
  }
 }
 const plateColor=0xd3d4cc
 function serving(x,z,a,len,title,up,accent,order){
  at(x,z,a,()=>{
   const w=len
   S(0,0,.044,w,.271,4.161,up?0xada58f:0xd7d0bc)
   S(0,.099,2.451,w,.893,1.683,up?black:0x92775b)
   S(0,.569,2.487,w-.057,.131,1.607,up?0x4c5150:0xe1d8c4)
   if(up){
    // 六食堂连续发光的菜单箱。只写照片里可辨的档口名。
    L(0,.657,3.138,w-.16,.083,.889,accent===0x28814e?0xd4eeb8:0xf4eee4)
    L(0,.668,2.57,w-.16,.097,.478,0xfbefe0)
    L(0,.698,3.074,w-.162,.087,.116,accent)
    lettering(-.093,.747,3.582,title,min(w-.59,title.length*.695),.634,accent)
    for(let j=-2;j<=2;j++){
     const u=j*w*.174
     S(u-.172,.742,2.687,.224,.05,.221,[0xb5703a,0xc49152,0x749443,0x973427,0xca9c46][(j+order+7)%5])
     for(let k=0;k<2;k++)S(u+.079,.743,2.689+.104*k,.178,.043,.045,accent)
    }
   }else{
    const letters=Array.from(title)
    letters.forEach((ch,j)=>{
     const u=(j+.5-title.length*.5)*.681
     const paint=j===2?0xbb3c2e:0x39433e
     S(u,.663,3.004,.621,.133,.689,paint)
     lettering(u,.76,3.348,ch,.542,.521,white,false,true)
    })
    for(let j=-1;j<=1;j++){
     const u=j*w*.259
     S(u,.641,2.392,w*.23,.205,.443,black)
     L(u,.749,2.425,w*.213,.077,.388,[0xe0c394,0xa0bfb8,0x93b4bc][j+1])
     S(u,.805,2.471,w*.143,.045,.064,0x517b71)
    }
   }
   // 食盘、挡水沿和刷卡机共用的出餐台。
   const front=up?0xb58c56:0x535954
   S(0,.893,0,w,1.029,.131,black)
   S(0,.881,.124,w-.036,1.063,.993,front)
   if(!up)for(let j=-2;j<=2;j++)S(j*w*.193,1.413,.182,w*.168,.073,.805,order%2?0xb49257:0x363d3d)
   S(0,.872,1.11,w,1.292,.104,up?0xd1c7af:plateColor)
   S(0,1.497,1.179,w,.085,.078,steel)
   L(0,1.423,.99,w-.141,.063,.049,0xffdc93)
   S(0,.754,1.215,w-.188,.829,.078,black)
   for(let j=-2;j<=2;j++){
    const u=j*w*.18
    S(u,.761,1.27,w*.166,.677,.096,steel)
    const kind=(j+order+5)%5
    // 柜里是深钢盘，沿口略亮。菜块大小、高度和色泽跟着窗口变化。
    const hues=[[0xac5527,0xe2944a,0x7d3923],[0x5a882e,0x9cb94a,0xdce8a6],[0xd8b765,0xf1d897,0xe39528],[0xb54321,0xd66d2a,0xe6bd69],[0xaa7329,0xd8a143,0x84a74c]][kind]
    S(u,.764,1.358,w*.136,.591,.038,hues[0])
    for(let a of duo)S(u+a*w*.073,.759,1.356,.025,.642,.057,0xe2e1d4)
    for(let m=0;m<7;m++){
     const t=(m*13+order*3+j+7)%7
     const x=u+((m%3)-1)*.149,z=.748+((m%4)-1.5)*.126
     S(x,z,1.383,.132+.012*(t%3),.128+.013*(m%3),.046+.008*t,hues[(m+j+order+14)%3])
    }
    if(j===1||j===-2){
     S(u+.071,.697,1.468,.143,.157,.032,0xb5c0bd)
     overheadBar(u+.071,.645,1.484,u+.195,.402,1.649,.041,0xdadacb)
    }

   }
   for(let s of duo)S(s*w*.479,1.127,1.181,.051,.07,.811,gray)
   S(0,1.073,1.964,w-.093,.355,.067,steel)
   L(0,1.073,1.927,w-.21,.096,.051)
   S(-w*.387,1.328,1.157,.073,.073,.585,black)
   S(-w*.387,1.354,1.647,.379,.149,.285,black)
   L(-w*.387,1.435,1.692,.293,.043,.184,0x70aaaa)
  })
 }
 function table(x,z,up,i){
  const top=up?0xd2b68b:0x936443
  B(x,z,1.068,3.112,1.431,.13,top,73)
  S(x,z,1.029,3.036,1.357,.097,0x583f30)
  for(let s of duo)for(let t of duo){
    const u=x+s*.824,v=z+t*.954
    S(x+s*1.373,z+t*.535,.013,.102,.134,1.029,black)
    S(u,v,.586,.794,.657,.127,top)
    S(u,v+t*.305,.667,.795,.126,.699,up?0xb39875:0x7e5336)
    for(let a of duo){
     S(u+a*.323,v,.012,.099,.551,.587,black)
     S(u+a*.345,v+t*.316,.617,.066,.139,.829,black)
    }
  }
  S(x,z,.802,.119,1.355,.25,black)
  if(i%2===0){
    S(x,z,1.191,.412,.259,.224,0xe1ded0)
    S(x,z,1.409,.194,.059,.113,white)
  }else{
    S(x+.624,z+.198,1.192,1.029,.69,.036,i===3?0x9e3824:cream)
    S(x+.44,z+.18,1.226,.401,.383,.174,white)
    S(x+.436,z+.183,1.395,.316,.312,.052,0xe7dac4)
    S(x+.85,z+.193,1.221,.342,.342,.116,cream)
    S(x+.85,z+.193,1.322,.254,.251,.065,0x86964d)
    for(let t of duo)S(x+.673,z-.056+t*.031,1.231,.672,.024,.022,0x5f3e29)
    // 碗口压一道浅边，菜盘里分别放红烧肉、蔬菜和配菜。
    for(let a=-1;a<=1;a++)S(x+.85+a*.053,z+.171+a*.031,1.385,.048,.16,.042,a===1?0x668940:0xb36639)
    for(let a of duo)S(x+.44+a*.103,z+.163,1.441,.083,.176,.033,0xf7ecce)
  }
 }
 function ceiling(up){
  S(ox,-9.791,4.213,24.93,12.559,.189,up?0xbab9b2:0x82817c)
  S(2.733,-1.296,4.183,9.456,4.557,.233,cream)
  for(let j=-1;j<=1;j++)L(2.526+j*2.506,-1.51,4.119,.098,3.972,.082)
  if(!up){
   for(let i=-29;i<=29;i++)S(ox+i*.422,-9.794,4.066,.099,12.343,.156,0xc8c7c3)
   for(let s of duo)S(2.75+s*6.753,-9.782,4.043,.187,12.409,.21,0xa67745)
  }else{
   for(let i=-4;i<=4;i++)S(ox+i*2.375,-9.787,4.175,.027,12.489,.047,0x8f8f89)
   for(let j=-3;j<=3;j++)S(ox,-9.628+j*1.443,4.176,24.884,.037,.049,0x868480)
   for(let x of [-4.376,5.125,9.874]){
    S(x,-8.195,4.089,1.39,1.247,.131,0xe3d9c8)
    S(x,-8.195,4.036,1.21,1.105,.076,0x747067)
    S(x,-8.195,3.998,.918,.817,.056,0xdcd0b8)
   }
   for(let j=-5;j<=5;j++){
    const x=ox+1.948*j
    S(x,-11.49,3.752,.041,.038,.462,gray)
    B(x,-11.49,3.277,.374,.118,.374,0xb42e21,overheadSteel,.785)
    S(x,-11.49,2.996,.066,.078,.253,0xd39543)
   }
   S(ox,-11.49,3.72,22.064,.037,.045,0xa94433)
  }
  for(let i=-2;i<=2;i++)for(let j=0;j<4;j++){
    const x=ox+i*4.75,z=-5.291-j*2.891
    const y=up?4.079:3.989,w=up?.958:3.936,d=up?.79:.117
    S(x,z,y+.044,w+.16,d+.149,.132,up?0xd2cfbc:0xa8a6a0)
    L(x,z,y,w,d,.063)
  }
 }
 for(let up of [false,true]){
  const y=up?5.023:.094
  const floorPaint=up?0xd3d0bc:0xe0ddd6
  B(ox,-9.789,up?4.383:0,24.876,12.478,up?.64:.094,floorPaint,91,+up)
  B(2.733,-1.35,up?4.383:0,9.418,4.4,up?.64:.094,floorPaint,91,+up)
  at(0,0,0,()=>{
    ceiling(up)
    S(ox,-15.95,0,24.891,.214,4.341,cream)
    S(-9.631,-9.771,0,.175,12.42,4.282,cream)
    S(15.086,-9.771,0,.254,12.42,4.291,cream)
    S(-5.805,-3.591,0,7.708,.212,4.297,cream)
    S(11.262,-3.59,0,7.728,.215,4.298,cream)
    for(let x of [-1.958,7.416]){
      S(x,-1.37,0,.172,4.457,4.28,cream)
      S(x,-1.367,.018,.219,4.449,.145,black)
    }
    for(let x of [-4.105,5.263]){
      S(x,-11.393,0,.604,.625,4.188,0xf1eee3)
      S(x,-11.393,.018,.664,.678,.209,black)
      S(x,-11.054,2.121,.598,.065,.69,up?0x903832:0x8aa74c)
      S(x,-11.012,2.269,.403,.028,.292,cream)
    }
    if(!up){
      infoDesk()
      // 两边的档口，中间是两排四人桌。靠窗一排黄色吊灯。
      const west=['面面俱到','香约四季','江西小炒'],east=['麻辣小火锅','手工水饺','生烫米线']
      for(let j=0;j<3;j++){
       serving(-9.429,-5.671-4.025*j,H,4.012,west[j],false,green,j)
       serving(14.765,-13.721+4.025*j,-H,4.012,east[j],false,green,3+j)
      }
      for(let i=0;i<5;i++){
       const x=-4.921+i*3.849
       S(x,-15.762,1.253,3.55,.129,2.284,0x838f91)
       L(x,-15.675,1.324,3.337,.1,2.093,0xdce8e9)
       for(let h of [1.65,2.986])S(x,-15.591,h,3.525,.158,.093,0x818886)
       S(x,-15.551,1.145,3.723,.412,.123,0xb7b09f)
       S(x,-14.926,3.502,.036,.032,.702,black)
       S(x,-14.926,3.35,.422,.401,.189,0xf7c142)
       S(x,-14.927,3.211,.712,.694,.184,0xefb224)
       L(x,-14.927,3.166,.611,.627,.087,0xffdc7d)
      }
      for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)table(2.742+4.96*i,-9.12-4.24*j,false,(i+1)*2+j)
    }else{
      weighIn()
      const names=['重庆小面','重庆酸辣粉','砂锅土豆粉','黄焖鸡','青海拉面','自选称菜']
      for(let i=0;i<6;i++)serving(-7.414+4.026*i,-15.598,0,4.008,names[i],true,[0xaf2b22,0x9e251d,0x28814e,0xa34524,0x216739,0x28814e][i],i)
      serving(-7.533,-3.842,PI,3.869,'自选称菜',true,0x28814e,1)
      serving(-3.625,-3.842,PI,3.869,'快餐',true,0xb64226,2)
      for(let i=0;i<2;i++)table(6.192+4.96*i,-6.491,true,i)
      for(let j=0;j<3;j++){
       const z=-12.082+2.385*j
       S(14.923,z,.652,.201,2.141,2.712,gray)
       L(14.794,z,.788,.137,1.939,2.482,0xc2ccca)
       S(14.714,z,1.84,.151,2.077,.099,0x576570)
      }
    }
   },y)
 }
}

function d56Hall(){
 const orangeMain=0xc86a3b,orangeLit=0xd57745,orangeDeep=0xa9562e
 const stripeDark=0x606468,stripeLight=0xd8d5ce,wallLight=0xe3dfd6,wallMid=0xb8b5ad,coreDark=0x494c51
 const colWhite=0xe1bfb2,colBase=0x867874,slabEdge=0xd6d2ca
 const glassCurtain=0x446878,glassDark=0x2c4856,glassSash=0x4b6c7c
 const mullionLight=0xd4d8da,mullionDark=0x525b61
 const roofGrey=0x9ea09c,roofDark=0x7f8386,latticeBack=0x3f2d23,latticeBar=0xb97242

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
 B(-13.75,12.6,0,8.5,5.2,10.4,wallLight,stone)
 B(-17.014,-2.75,0,1.972,25.5,10.4,wallLight,stone)
 B(-12.764,-2.75,10.194,6.528,25.5,.206,wallLight,stone)
 at(0,0,H,dushuSouthCanteens)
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
 B(-4.325,-2.75,10.194,10.35,25.5,.606,wallLight,stone)
 B(-1.35,5.988,0,4.4,8.024,10.194,wallLight,stone)
 B(-1.35,-11.471,0,4.4,8.058,10.194,wallLight,stone)
 for(const [z,w] of [[9.844,.312],[-15.344,.312]])B(-9.789,z,0,12.478,w,10.194,wallLight,stone)
 B(1.394,-11.478,0,1.212,8.045,10.813,wallLight,stone)
 B(1.391,6.022,0,1.218,8.059,10.81,wallLight,stone)
 B(1.403,-2.749,3.977,1.193,9.531,1.046,wallLight,stone)
 B(1.138,-2.739,8.576,.751,9.517,2.183,wallMid,stone)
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
 B(5.237,8.35,0,.36,12.528,10.80,coreDark,stone)
 // 内墙西段灰白斜阶横条 (呼应100.5左柱后方的斜向灰白条纹墙)
 for(let i=0;i<10;i++){
  let sy=.55+i*.96,frac=i>=6?1:0.28+(i/6)*0.72
  let bl=5.8*frac,bz=14.3-bl*.5
  B(5.452,bz,sy,.12,bl,.42,stripeLight,stone)
  B(5.426,bz,sy+.45,.10,bl,.40,stripeDark,stone)
 }
 // 3b. 七根浅粉落地圆柱 (y  0 .. 10.8, 支承巨大橘色挑梁盒子，柱间宽敞可走)
 const pillarPos=[
  [17.0,11.0], // 南侧近玻璃圆柱
  [17.0,6.7],  // 南侧中柱
  [17.0,2.4],  // 东南大转角柱 (100.5视觉焦点)
  [13.31,2.4], // 玻璃廊下中柱
  [9.72,2.4],  // 玻璃廊下近阶梯柱
  [10.6,15.0], // 球场侧外柱 (94.4右侧架空可见)
  [6.4,15.0]   // 球场侧内柱
 ]
 for(let [px,pz] of pillarPos){
  cylCol(px,pz,0,.55,.36,colBase,stone)
  cylCol(px,pz,.36,.47,10.18,colWhite,stone)
  cylCol(px,pz,10.54,.53,.26,wallLight,cornice)
 }

 // 3c. 航拍中转角的圆梯。梯级从灰色内柱一直伸至玻璃的八道横档内侧。
 const gx=14.8,gz=13.7,gr=2.28,gn=14
 cylCol(gx,gz,0,.48,10.8,wallMid,stone)
 cylCol(gx,gz,0,2.34,.14,0x8b8881,stone)
 for(let j=0;j<54;j++){
  const t=H+(j+.5)*TAU/27
  B(gx+sin(t)*1.247,gz+cos(t)*1.247,.058+j*.195,.551,1.748,.189,0xc8c5b9,stone,0,t)
 }
 const band=(gr+.068)*Math.tan(PI/gn)
 for(let i=0;i<gn;i++){
  const t=(i+.5)*TAU/gn,entry=i===3
  at(gx+sin(t)*gr,gz+cos(t)*gr,t,()=>{
   const y=entry?2.581:.129
   B(0,0,y,band*2+.018,.143,10.741-y,i%3===0?0x55717a:0x56777b,curtain,.201+i%5*.088)
   B(-band,.056,.12,.062,.139,10.608,0x4b5c5f)
   for(let j=1;j<=8;j++){
    const h=1.307*j+.011*(i%2)
    if(j===1&&entry)continue
    B(0,.079,h,band*2+.037,.106,.11,0x979e9c,cornice)
    B(0,.068,h-.067,band*2+.035,.064,.073,0x344d51)
   }
   if(entry){
    for(let s of duo)B(s*(band-.044),.101,.133,.096,.158,2.48,0xd5d9d5)
    B(0,.124,2.514,band*2+.074,.196,.131,0xc2cbc9,cornice)
   }
   // 玻璃外框内的楼板投影。暗、亮两条斜线随环绕梯段升高。
   for(let j=0;j<2;j++){
    const h=.124+(j+((i-3+gn)%gn)/gn)*5.27
    if(entry&&j===0)continue
    for(let k of [0,.111])overheadBar(-band,.083,h+k,band,.083,h+.385+k,.101,k?0x98a7a2:0x384e50)
   }
  })
 }

 // 4a. 南院后壁。2026 年校方实拍里的五食堂门在楼梯下，六食堂在左上。
 const mealGreen=0x16704b,mealPale=0xf0f3db,mealMetal=0xa4a9a4,mealSilver=0xc4cbc8
 function menu(x,z,y,w,h,n){
  B(x,z,y,.096,w,h,mealPale)
  B(x+.054,z,y+h*.836,.061,w*.962,h*.131,mealGreen)
  for(let j=0;j<n;j++)for(let k=0;k<3;k++){
   const m=(k-1)*w*.293
   B(x+.066,z+m,y+h*(.111+j*.7/n),.039,w*.241,h*.466/n,[0xc1843b,0x815133,0x738033,0xad5734][(j*3+k)%4])
  }
 }
 // 外侧保持原有幕墙和两道入口的错位，净高按步行视角略作放大。
 function doors(x,z,y,up){
  const half=1.584,loc=up?1.79:1.197,front=up?1.97:1.386
  const whole=up?5.716:3.898
  const lintel=y+3.423
  for(const [a,b] of [[-7.466,z-half],[z+half,1.986]]){
    B(loc-.221,(a+b)*.5,y,.468,b-a,whole,0x31414a)
    B(loc,(a+b)*.5,y,.269,b-a,whole,up?glassSash:glassDark,curtain,.358)
  }
  B(loc-.182,z,lintel,.509,half*2,whole-3.423,0x31414a)
  B(loc,z,lintel,.26,half*2,whole-3.423,up?glassSash:glassDark,curtain,.45)
  const n=up?15:10
  for(let i=0;i<=n;i++){
    const q=1.923-i*9.315/n,k=abs(q-z)<half?3.434:0
    B(front,q,y+k,.139,i%3===0?.096:.063,whole-k,i%3===0?wallLight:mealMetal)
  }
  for(const h of (up?[.677,1.804,2.488,3.5,4.695,5.594]:[1.097,2.33,3.517])){
   if(h>=3.423)B(front,-2.739,y+h,.136,9.419,.068,mealSilver)
   else for(const [a,b] of [[-7.455,z-half],[z+half,1.978]])B(front,(a+b)*.5,y+h,.138,b-a,.068,mealSilver)
  }
  at(x,z,H,()=>{
    B(0,.084,lintel-.044,3.338,.315,.141,mealSilver)
    B(0,-.321,y,3.124,1.289,.093,0xe4ded6,69)
    for(const s of duo){
      B(s*1.548,.047,y,.159,.226,3.479,mealSilver)
      B(s*1.413,-.718,y+.103,.102,1.398,3.272,0x395565,curtain,.528)
      for(let h of [.123,1.378,3.24])B(s*1.417,-.713,y+h,.136,1.402,.127,mealSilver)
      for(let t of [-1.405,-.077])B(s*1.412,t,y+.103,.139,.088,3.28,mealSilver)
      B(s*1.317,-1.188,y+.87,.064,.058,.846,mealPale,69)
      for(let h of [.932,1.634])B(s*1.377,-1.189,y+h,.148,.056,.063,mealSilver)
    }
  })
 }
 doors(1.562,-1.162,.011,false)
 at(1.599,-1.162,H,()=>{
  B(0,.091,3.424,3.354,.211,.582,0xf1eee3,cornice)
  lettering(0,.212,3.72,'五食堂入口',2.417,.482,mealGreen)
  B(0,.641,.006,2.699,.849,.039,0x67645a)
  for(let s of duo){
   B(s*1.905,.017,.011,.522,.262,3.971,0x7ea937)
   B(s*1.905,.147,1.34,.483,.081,.716,0xc7ce54)
  }
 })
 // 门边的小窗口、两只锥筒和菜单牌。通向门的净空留在中间。
 B(1.792,-4.988,.04,.547,2.354,.96,0xced1c8,stone)
 B(1.88,-4.959,1.016,.633,2.501,.077,mealPale,cornice)
 for(let h of [1.934,2.296])B(1.633,-4.986,h,.291,2.535,.244,h<2?0x903d34:mealPale)
 B(1.719,-6.867,.034,.478,.901,.201,0xa3aaa5)
 B(1.585,-6.867,.193,.31,.135,2.324,0x838e91)
 menu(1.772,-6.863,.22,.864,2.372,4)
 B(2.476,-3.55,.02,.48,.503,.51,0x394344,stone)
 for(let j=-1;j<=1;j++){
  B(2.493,-3.55+j*.121,.491,.212,.166,.928-abs(j)*.356,j?0x426842:0x507c43,leaf)
 }
 for(let i=0;i<2;i++){
  const x=4.25+i*.353,z=-6.177+i*.527
  B(x,z,.014,.26,.26,.078,0x483e36)
  for(let j=0;j<4;j++)B(x,z,.089+.103*j,.209-.038*j,.209-.038*j,.109,j===2?0xfdf3d7:0xe8732a)
 }
 // 东壁的玻璃转角、灰色楼梯墙和上部细长横窗。
 B(5.328,-7.692,0,6.654,.45,4.704,0x454e51,stone)
 B(5.311,-7.441,.065,6.688,.167,4.471,glassCurtain,curtain,.388)
 for(let i=0;i<8;i++)B(2.063+i*.927,-7.302,.012,.077,.139,4.64,mealSilver)
 for(let y of [.789,2.133,3.592])B(5.321,-7.298,y,6.703,.121,.074,mealSilver)
 B(4.839,-8.486,4.763,5.839,2.057,6.314,0x969da0,stone)
 B(4.829,-8.556,11.044,5.904,2.236,.673,0x9da3a2,cornice)
 for(let j=0;j<3;j++){
  const y=8.303+j*.821
  for(let k of [3.171,5.981]){
   B(k,-7.391,y,2.284,.176,.379,0x445761,pane,.217)
   for(let s of duo)B(k+s*.387,-7.296,y,.058,.074,.385,mealSilver)
   B(k,-7.326,y-.058,2.314,.193,.064,0xbac0bf,cornice)
  }
 }
 at(3.219,-7.373,0,()=>{
  B(0,.112,7.303,2.237,.167,.684,mealGreen,cornice)
  lettering(0,.214,7.63,'欢迎您',1.299,.391,mealPale)
  B(0,.116,6.573,2.217,.187,.665,0x264578,cornice)
  for(let j=0;j<5;j++)B((j-2)*.344,.221,6.641,.169,.044,.177,0xdca555)
 })
 // 六食堂。左右四列厚立柱，窗格跟横向店招一起转到转角。
 doors(2.118,-1.034,5.023,true)
 for(let s of duo)B(2.047,-1.037+s*1.921,5.003,.473,.624,3.936,wallLight,stone)
 B(2.102,-2.755,10.687,.616,9.735,1.272,0x999fa1,stone)
 B(2.154,-2.759,11.918,.614,9.798,.137,0xbbbebb,cornice)
 railLine(2.289,-7.411,2.289,1.817,11.998,.641,10,mealMetal)
 at(2.417,-1.047,H,()=>{
  B(0,0,8.455,3.274,.212,.448,0x175335,cornice)
  lettering(0,.122,8.667,'第六食堂欢迎您',2.816,.365,mealPale,false,true)
  B(0,.185,8.895,4.811,.737,1.186,0x529337,cornice)
  B(0,.551,9.525,4.786,.045,.562,0x7bb340)
  B(0,.571,9.858,4.774,.036,.218,0x9bbf47)
  B(0,.568,8.904,4.792,.051,.236,0x23904d)
  lettering(.017,.628,9.476,'独墅湖六食堂',4.28,.689,0xfffdea,false,true)
  B(4.53,-.143,7.98,4.251,.228,.777,0xeeeedd,cornice)
  B(4.53,-.024,8.111,4.163,.063,.409,0x289659)
  for(let i=0;i<4;i++)B(3.139+i*.892,.019,8.18,.768,.045,.187,mealPale)
 })
 menu(2.143,-3.593,5.234,1.19,2.348,3)
 // 4b. 二层平台。五食堂牌子挂在平台南沿，浅粉圆柱承重。
 B(5.30,-5.04,4.662,6.635,5.089,.361,slabEdge,cornice)
 B(3.55,-.268,4.674,3.133,4.65,.349,slabEdge,cornice)
 cylCol(8.102,-4.034,0,.251,4.692,0xdfa78e)
 railLine(8.462,-7.376,8.462,-2.644,5.023,.983,5,mealMetal)
 for(let h of [5.241,5.701])B(8.462,-4.999,h,.041,4.864,.043,mealMetal)
 railLine(4.969,-2.54,4.969,1.922,5.023,1.033,5,mealMetal)
 at(8.714,-5.036,H,()=>{
  B(0,0,4.161,5.065,.237,.896,mealGreen,cornice)
  B(0,.121,4.231,5.058,.044,.732,0x178545)
  B(-1.99,.154,4.356,.316,.065,.456,0xefe9da)
  B(-1.99,.157,4.412,.456,.066,.334,0xefe9da)
  B(-1.99,.197,4.427,.285,.041,.298,0x955058)
  B(-1.99,.223,4.497,.141,.038,.156,0xeadaaf)
  lettering(-1.173,.17,4.635,'苏州大学',1.073,.261,mealPale,false,true,true)
  B(-1.169,.163,4.41,.965,.034,.043,mealPale)
  lettering(.894,.174,4.611,'独墅湖五食堂',2.894,.464,0xfffcea,false,true)
 })
 // 新照片右手边的小梯在中段错开，第二段向南上露台。
 function terraceFlight(a,b,y){
  const step=(b-a)/7
  for(let i=0;i<7;i++){
   const p=a+step*(i+.5),h=y+.154*(i+1)
   B(p,-6.472,h-.352,step+.023,1.731,.352,0xd9d6cd,stone)
  }
  B(.5*(a+b),-6.475,y+.163,hypot(b-a,1.078),1.779,.242,0xd6d4ca,overheadSteel,atan2(1.078,b-a),0)
  for(let z of [-5.599,-7.346]){
   for(let j=0;j<=4;j++)B(a+j*(b-a)/4,z,y+.2695*j,.065,.073,.967,mealMetal)
   for(let h of [.279,.567,.937])overheadBar(a,z,y+h,b,z,y+h+1.078,.057,mealMetal)
   overheadBar(a,z,y-.196,b,z,y+.882,.218,slabEdge)
  }
 }
 terraceFlight(4.761,6.69,5.023)
 B(7.298,-6.468,5.706,1.264,1.883,.405,slabEdge,cornice)
 for(let z of [-5.601,-7.349])railLine(6.691,z,7.921,z,6.095,.96,2,mealMetal)
 terraceFlight(7.921,9.991,6.101)
 B(10.874,-6.69,6.729,1.838,2.011,.452,slabEdge,cornice)
 railLine(9.998,-5.729,11.724,-5.729,7.179,.969,2,mealMetal)
 railLine(11.71,-5.729,11.71,-7.671,7.179,.97,3,mealMetal)
 B(11.185,-7.16,.052,.311,.319,6.716,0xd5cec1,stone)

 // 4c. 由西边架空层上二楼，向东爬升的两段楼梯中间有平台。
 const stairMetal=0x788184
 function flight(z0,z1,y0,y1,n){
  const step=(z0-z1)/n,rise=(y1-y0)/n
  for(let i=0;i<n;i++){
   const z=z0-(i+.5)*step,top=y0+(i+1)*rise,low=max(0,top-.469)
   B(6.795,z,low,3.365,step+.018,top-low,i%2?0xc8c4bb:0xd7d2c7,stone)
   B(6.79,z+step*.461,top-.071,3.357,.038,.068,0xb3ac9e)
  }
  const zTop=y0<.1?z0-1.227:z0,base=y0+(z0-zTop)*rise/step
  B(6.797,(zTop+z1)*.5,(base+y1)*.5-.486,hypot(zTop-z1,y1-base),3.391,.263,0xccc9bf,overheadSteel,atan2(rise,step),H)
  for(let s of duo){
   const x=6.798+s*1.664
   for(let h of [.222,.531,.928])overheadBar(x,z0,y0+h,x,z1,y1+h,h>.8?.079:.05,stairMetal)
   overheadBar(x,z0,max(.121,y0-.157),x,z1,y1-.157,.212,0xd5d2c9)
   for(let i=0;i<=6;i++){
    const t=i/6
    B(x,z0-(z0-z1)*t,.005+y0+(y1-y0)*t,.07,.07,.952,stairMetal)
   }
  }
 }
 flight(10.923,5.093,0,2.391,13)
 B(6.794,4.336,1.994,3.419,1.573,.413,0xdad5cd,cornice)
 for(let s of duo){
  B(6.798+s*1.418,4.333,.003,.294,.333,2.011,wallMid,stone)
  for(let h of [.222,.531,.928])B(6.797+s*1.664,4.336,2.374+h,.067,1.586,.063,stairMetal)
 }
 flight(3.559,-2.577,2.397,5.022,15)
 B(5.218,-3.028,4.199,.33,3.033,.488,slabEdge,cornice)
 B(5.222,-4.421,.004,.351,.337,4.221,wallMid,stone)
 // 由南院下到室外小街的楼梯统一在 dushuShopLane 内生成，以便上方保留贯通地面。
 B(13.883,-9.073,.023,5.139,1.22,.291,0x898672,stone)
 B(13.879,-8.947,.276,5.046,.828,.46,0x849b43,leaf)

 // 5. 东南两层灰白横条露台翼与东南角橘色竖筒 (100.5右侧 + 14.7最右下角)
 //

 // 5a. 一层内收深灰基座 (x  +8.6..+16.8, z  -15.3..-8.4, y  0..4.68)
 B(12.70,-11.85,0,8.2,6.9,6.581,coreDark,stone)
 B(12.70,-8.35,2.762,5.8,.16,1.144,glassDark,sash,.34)
 // 东侧靠南竖向橘色转角楼体 (对应14.7最右下角的橘色竖块)
 B(15.85,-14.05,0,3.3,2.9,11.60,orangeMain,fired)
 B(15.85,-14.05,11.60,3.38,2.98,.20,orangeLit,roof)

 // 5b. 二层外挑露台白灰厚挑板与金属栏杆 (x  +6.6..+17.5, z  -15.5..-7.5, y  6.54..7.18)
 B(12.05,-11.50,6.535,10.9,8.0,.645,slabEdge,cornice)
 // 露台西沿与南沿栏杆（呼应100.5右下角前景露台）
 railLine(6.75,-7.62,9.944,-7.62,7.18,.973,3)
 railLine(11.708,-7.62,17.35,-7.62,7.18,.973,5)
 railLine(17.35,-7.62,17.35,-12.50,7.18,.974,4)

 // 5c. 二层灰白横条贴面餐厅翼 (x  +7.6..+15.6, z  -15.5..-9.8, y  7.18..11.30)
 B(11.60,-12.65,7.18,8.0,5.7,4.12,stripeDark,stone)
 B(11.60,-12.65,11.334,7.6,5.3,.22,roofGrey,roof)
 // 屋面四周女儿墙压顶
 B(11.60,-9.95,11.30,8.08,.36,.48,stripeDark,cornice)
 B(15.42,-12.65,11.30,.36,5.7,.48,stripeDark,cornice)
 B(7.78,-12.65,11.30,.36,5.7,.48,stripeDark,cornice)
 // 西面与南面标志性粗灰白横条贴面 (5道交替)
 for(let i=0;i<5;i++){
  let sy=7.226+i*.818
  // 西面 (+z  -9.8, 面对庭院与阶梯) 左侧竖带+窗间墙
  B(9.05,-9.76,sy,2.85,.14,.42,stripeLight,stone)
  B(14.95,-9.76,sy,1.25,.14,.42,stripeLight,stone)
  // 南面 (+x  +15.6) 连续横条
  B(15.65,-11.20,sy,.14,2.85,.42,stripeLight,stone)
 }
 // 二层西面大窗 (100.5最右侧明窗)
 B(12.35,-9.74,7.378,3.8,.20,3.134,glassSash,curtain,.58)
 for(let mx of [10.45,11.72,12.98,14.25])B(mx,-9.62,7.373,.097,.16,3.131,mullionLight)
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
 // 航拍花窗。深色背板前的枝条、中央花心、右下半圆与直棂。
 at(17.713,13.70,H,()=>{
  for(let y of [13.224,13.87,14.77,15.52,16.161])B(0,-.041,y,2.269,.115,.052,0x9c5736)
  for(let x of [-.967,-.547,.151,.73])B(x,-.075,13.105,.066,.115,3.318,0xb67144)
  function vine(pts,col=latticeBar){
   for(let i=1;i<pts.length;i++){
    const [x,y]=pts[i-1],[u,v]=pts[i]
    overheadBar(x,0,y,u,0,v,.084,col)
   }
  }
  vine([[-1.08,15.16],[-.83,15.014],[-.572,14.545],[-.46,14.188],[-.173,14.116],[.075,14.353],[.157,14.824],[.276,15.651],[.163,15.995],[.246,16.334]])
  vine([[-.953,16.274],[-.75,15.805],[-.613,15.128],[-.365,14.975],[-.171,14.492],[.121,14.319],[.388,14.753],[.706,14.999],[1.123,14.846]],0xd28b52)
  vine([[-.411,13.172],[-.168,13.784],[.096,14.114],[.45,14.337],[.868,14.122],[1.128,13.669]])
  vine([[.45,14.337],[.882,14.506],[1.082,14.483]],0xd69058)
  vine([[.246,16.282],[.42,15.953],[.703,15.909],[1.102,16.198]])
  vine([[.174,15.448],[.542,15.618],[.821,15.451],[1.094,15.775]])
 })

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
 B(-6.25,8.555,10.80,16.5,13.51,7.26,orangeMain,fired)
 B(-6.25,8.80,18.06,16.1,13.812,.46,roofGrey,roof)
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

// 北边的橙色高层向内退，前面留出沿松涛街的一整片低屋面。
 // 南院里可以看见横向的长洞和半层踏步，不把玻璃廊封进实墙里。
 B(-6.25,-3.542,10.80,16.5,10.688,7.26,orangeMain,fired)
 B(-6.25,-3.542,18.06,15.916,10.261,.42,roofGrey,roof)
 for(let x of [-14.3,1.8]){
  B(x,-3.532,18.054,.42,10.676,.926,orangeLit,cornice)
  B(x,-3.532,18.97,.478,10.711,.116,0xdc8856,roof)
 }
 B(-6.25,-8.71,18.054,16.5,.375,.924,orangeLit,cornice)
 B(-6.25,-8.71,18.967,16.5,.409,.106,0xdc8856,roof)
 for(let wz of [-3.4,-7.21]){
  B(2.04,wz,13.65,.18,2.25,2.45,glassSash,sash,.44)
  B(2.08,wz,13.55,.22,2.42,.14,wallLight,cornice)
  B(2.08,wz,16.10,.22,2.42,.14,wallLight,cornice)
 }
 // 东北转折的横窗在低屋顶上方露出，南端留一处开口。
 B(-9.584,-10.497,10.801,9.832,3.258,7.27,orangeMain,fired)
 B(-9.584,-10.497,18.059,9.455,2.869,.396,roofGrey,roof)
 B(-9.584,-11.969,18.042,9.865,.327,.862,orangeLit,cornice)
 for(let k of [-14.321,-4.897])B(k,-10.398,18.029,.39,3.46,.91,orangeLit,6)
 B(1.414,-10.48,10.812,1.172,3.273,7.183,orangeMain,fired)
 B(-1.405,-10.496,16.349,6.787,3.267,1.819,orangeMain,fired)
 B(-1.405,-10.513,10.791,6.772,3.254,2.114,orangeMain,fired)
 B(-1.456,-10.493,18.154,6.891,3.292,.703,orangeLit,cornice)
 B(-1.464,-10.482,18.803,6.377,2.852,.13,roofGrey,roof)
 B(-5.382,-12.17,13.866,15.42,.186,2.418,glassSash,curtain,.47)
 for(let j=-2;j<=2;j++)B(-5.388+j*3.067,-12.288,13.783,.206,.179,2.591,orangeDeep)
 B(-5.436,-12.297,13.69,15.812,.241,.224,orangeDeep,cornice)
 // 西翼屋面扁平采光带与排烟机房。
 B(-2.5,8.8,18.52,11.6,3.4,.52,wallMid,cornice)
 B(-2.5,8.8,19.04,10.8,2.7,.18,glassCurtain,curtain,.26)
 B(-8.016,-4.635,18.48,6.006,3.684,1.17,roofDark,screenWall)
 B(-8.016,-4.635,19.646,6.32,3.946,.151,roofGrey,roof)
 B(-1.613,-5.37,18.48,3.632,3.276,.878,wallMid,cornice)
 B(-1.613,-5.37,19.35,3.842,3.451,.164,roofGrey,roof)

 // 8. 北侧与东侧街墙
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
   let ux=-8.56+i*9.08
   B(ux,.12,12.80,7.2,.22,3.20,glassSash,curtain,.32+(i%2)*.18)
   B(ux,.20,12.66,7.5,.28,.16,orangeDeep,cornice)
   B(ux,.20,16.02,7.5,.28,.16,orangeDeep,cornice)
  }
 })

// 松涛街向西看。左边的红砖竖框包住玻璃，右侧白色横带连续转过北角。
 // 首层内收，灰色屋面一直连到二楼的餐厅。
 B(-.558,-13.979,10.791,34.558,3.43,.519,0x99958c,roof)
 B(8.624,-11.092,10.843,13.376,2.893,.472,0x99968e,roof)
 B(-.422,-15.441,11.227,35.291,.412,.658,stripeDark,cornice)
 B(-.422,-15.464,11.874,35.335,.43,.126,0xb1b1aa,roof)
 for(let x of [4.545,8.387]){
  B(x,-13.733,11.283,2.389,1.556,.348,0x747979,screenWall)
  for(let k of duo)B(x+k*.531,-13.733,11.63,.796,.82,.091,0x383e42)
 }
 B(-1.752,-15.755,.028,32.533,.554,4.761,0xcdc6b7,stone)
 B(-1.737,-15.845,4.757,32.572,.47,6.788,0x455058,stone)
 for(let j=0;j<7;j++){
  const y=4.838+j*.857
  B(-1.766,-16.108,y,32.681,.212,.348,0xe6e3dc,cornice)
  B(-18.117,-13.591,y,.227,5.194,.349,0xe2e0d9,cornice)
 }
 B(-1.741,-15.992,10.565,32.598,.39,1.293,0x434c53,cornice)
 B(-1.741,-15.996,11.84,32.595,.4,.139,0x9d9e98,roof)
 for(let j=-2;j<=2;j++){
  const x=-1.747+j*6.364
  B(x,-16.078,1.034,4.674,.18,2.631,j===1||j===-2?0x55616a:glassDark,j===1||j===-2?screenWall:sash,.304)
  B(x,-16.148,.878,4.948,.272,.173,wallMid,cornice)
 }
 // 竖框向南折成一面整墙。正面的题字在玻璃带下方。
 at(15.729,-15.92,PI,()=>{
  B(0,.117,.046,4.241,.482,12.507,0xab502f,fired)
  B(0,-1.272,11.654,4.217,2.989,.875,orangeMain,fired)
  for(let s of duo)B(s*1.822,.318,.045,.64,.644,12.422,0xc66842,fired)
  B(0,.407,5.282,3.059,.182,6.519,0x334d59,curtain,.381)
  for(let j=0;j<=3;j++)B(j-.5*3,.524,5.203,.085,.104,6.726,mullionDark)
  for(let j=0;j<=4;j++)B(0,.523,5.303+j*1.625,3.086,.098,.097,mullionLight)
  B(0,.441,4.191,3.147,.298,1.125,0x393d42,cornice)
  lettering(0,.628,4.731,'学生六食堂',2.893,.574,milk,false,true)
  B(0,.424,.338,2.691,.143,3.857,glassDark,sash,.384)
  B(0,-1.115,12.512,4.316,3.61,.199,orangeLit,roof)
 })
 B(17.603,-14.391,.017,.559,3.848,12.484,0xbf6039,fired)
}

// White practice rooms follow two different arcs. The narrower paths
// are individual paving slabs with grass visible between them.
// 沿水渠的独立琴房。两条石板路之间有短接路，第三条在树下绕成弧线。
function pianoGarden(){
 const lawn='#96bd64',chalk=0xf8f8f1,cladding=0xeaece5
 reserve(-187.53,4.37,42.218,87.764)
 rect(-187.53,4.329,43.231,88.375,lawn,0,9.41)
 // 下方步石与草坪交给 dushuSquare 在植树后统一建模。
 const stones=current.pianoPavers={tiles:[],paths:[]}
 let link=false
 function path(x,z,u,v){
  const dx=u-x,dz=v-z,len=hypot(dx,dz),count=max(1,round(len/1.246))
  stones.paths.push([(x+u)/2,(z+v)/2,len,atan2(-dz,dx)])
  for(let j=0;j<count;j++){
   const t=(j+.5)/count
   stones.tiles.push([x+t*dx,z+t*dz,len/count-.171,1.293,atan2(-dz,dx),j%4?0xd8d6ca:0xc8c7b9,link])
  }
 }
 function hut(x,z,turn,idx){
  at(x,z,turn,()=>{
   const slate=idx%4===1?0x626569:0x53565b
   cover(0,0,4.91,3.664)
   B(0,0,.004,4.75,3.518,.318,0x87847c,43)
   B(0,0,.303,4.82,3.572,2.77,cladding,42)
   for(let side of duo){
    for(let u of duo)B(2.354*side,1.75*u,.29,.151,.146,2.83,chalk,cornice)
    B(0,side*1.786,.292,4.817,.133,.118,chalk,cornice)
    B(0,side*1.782,3.007,5.197,.48,.157,chalk,cornice)
    for(let j=0;j<6;j++)B(side*2.641,0,3.029+j*.193,.11,3.761-j*.622,.195,cladding,42)
   }
   dushuPianoHut(idx,slate)
   // Single white door under a small cross gable. The dark double
   // casement sits behind the frame, with the light on the right jamb.
   B(1.029,1.809,.32,1.206,.171,2.616,chalk,cornice)
   B(1.034,1.919,.358,1.016,.07,2.446,0xdddcd5,cornice)
   B(1.435,1.996,1.343,.061,.092,.133,0x595452)
   B(1.03,2.015,.015,1.319,.584,.281,0xd2cfc5,stone)
   B(1.813,1.94,2.349,.092,.359,.092,0x85898c)
   B(1.813,2.064,2.371,.251,.252,.113,0x92928b,cornice)
   B(1.813,2.064,2.119,.199,.199,.253,0xcdd5d4,bulb,.38)
   B(1.813,2.064,2.005,.107,.107,.127,0x8b8c84)
   B(-.829,1.836,1.117,1.424,.19,1.674,chalk,cornice)
   B(-.829,1.946,1.211,1.276,.08,1.547,0x253340,pane,.14+(idx*7%11)*.072)
   B(-.829,2.011,1.194,.069,.08,1.608,0xd5d6ce,cornice)
   for(let j=0;j<3;j++)B(-.829,2.024,1.578+j*.391,1.282,.082,.033,0xa8a9a2,cornice)
   B(-.829,1.928,1.069,1.57,.341,.132,chalk,cornice)
   for(let j=0;j<4;j++){
    B(1.012,1.594,2.968+j*.187,1.892-j*.447,1.943,.195,chalk,42)
   }
   at(0,0,PI,()=>{
    B(-1.074,1.839,1.057,1.037,.174,1.324,0xd5d8d2)
    B(-1.074,1.944,1.118,.924,.085,1.206,0x35454d,sash,.28)
    B(1.459,2.029,2.032,.92,.463,.663,0xd1cfca,condenser)
    for(let u of duo)B(1.459+.346*u,2.01,1.962,.087,.529,.084,0x787a76)
    B(1.919,1.853,.429,.052,.059,1.777,0xa4a69e)
   })
   const [padX,padZ]=dot(1.021,2.781)
   stones.tiles.push([padX,padZ,.838,1.248,turn-H,0xd2cec0,false,true])
  })
 }

 let paths=[]
 for(let k=0;k<2;k++){
  const line=[]
  for(let i=0;i<11;i++){
   const z=-34.26+i*7.763+k*1.296,t=i/10,x=-206.479+k*11.392+5.521*sin(PI*t)
   const a=H+atan2(.2235*cos(PI*t),1)
   hut(x,z,a,k*11+i)
   line.push([x+sin(a)*3.883,z+cos(a)*3.883])
   if(i)path(...line[i-1],...line[i])
  }
  paths.push(line)
 }
 // 林下向外绕出一弧。入口朝弧内，形成窄而深的庭院。
 const arc=[]
 for(let i=0;i<8;i++){
  const t=i/7,x=-179.528+10.319*sin(PI*t),z=-26.73+t*55.711
  const a=-H+atan2(.582*cos(PI*t),1)
  hut(x,z,a,22+i)
  const p=[x+sin(a)*4.026,z+cos(a)*4.026]
  if(i)path(...arc[i-1],...p)
  arc.push(p)
 }
 link=true
 for(const j of [1,4,8]){
  const [x1,z1]=paths[0][j],[x2,z2]=paths[1][j]
  path(x1-.518,z1-3.258,x2-.513,z2-3.792)
 }
 path(...arc[0],...paths[1][1]);path(...arc[7],...paths[1][8])
 path(...arc[4],...paths[1][5])
 path(-165.497,37.357,...paths[1][9])
 row(-211.454,-40.365,-211.122,46.445,8.412,10.989,[.163,.279,.325])
 for(let i=0;i<=7;i++){
  const x=-165.963+vary(-.175,.173),z=lerp(-39.483,28.172,i/7)+vary(-.67,.67)
  tree(x,z,9.266*vary(.79,1.13),pick([.471,.213,.351])+ran()*.03)
 }
 for(const [x,z,h,t] of [[-198.66,32.221,6.3,.36],[-199.422,-28.192,6.633,.351],[-181.056,-11.55,7.826,.428],[-179.499,11.911,7.18,.294],[-194.356,7.982,5.463,.69],[-183.816,41.416,7.564,.57],[-172.833,35.891,8.966,.297],[-182.353,-37.705,8.566,.488],[-191.487,-42.146,9.007,.275]])tree(x,z,h,t)
}

// C02 北侧红砖窗带朝大草坪，背面白墙窄窗朝 C01。东端只在裙房高度向南伸出。
function architectureStudios(){
 const porcelain=0xeeeef0,frame=0xfaf9f5,steel=0x46515c,base=0x9b9c97
 const brickwork=0x99675a,glass=0x3b5e6f,shadow=0x304655
 cover(.59,0,65.8,12.06)
 cover(28.57,20.52,9.86,29.05)
 // 首层与上下两道挑廊
 B(.62,-.16,0,63.5,9.8,.32,base,stone)
 B(-.38,.3,.32,59.66,8.27,3.84,shadow,curtain,.41)
 B(-.82,-.42,4.05,60.1,10.49,7.983,brickwork,fired)
 for(let j=0;j<2;j++){
  const y=4.255+j*3.983
  B(-.27,-5.713,y,57.87,.245,3.341,glass,curtain,.38+.221*j)
  B(-.27,-5.817,y+2.667,57.89,.126,.122,steel)
  B(-.27,-5.743,y+3.241,57.98,.198,.643,steel,cornice)
  for(let x=-26.917;x<23.4;x+=4.152)B(x,-5.864,y,.161,.185,3.73,steel)
  for(let x of [-28.49,-26.19,-11.34,9.323,14.5,23.89])B(x,-5.87,y,.252,.213,3.218,steel)
 }
 B(-2.01,-5.819,4,58.94,1.4,.653,porcelain,cornice)
 B(-1.9,-5.921,4.653,59.16,1.195,.61,porcelain,cornice)
 B(-1.472,-5.96,6.283,59.26,1.059,.47,frame,cornice)
 B(-1.68,-5.982,5.263,59.67,1.07,1.02,porcelain,cornice)
 // 从草坪望过去，校名落在玻璃端头旁的白色横梁。
 at(-18.96,-6.553,PI,()=>{
  lettering(0,.036,5.466,'金螳螂建筑学院',15.13,1.377,steel,false,false,true)
  lettering(.336,.056,4.451,'GOLD MANTIS SCHOOL OF ARCHITECTURE',15,.466,steel)
 })
 for(const x of [-28.56,-22.52,-16.48,-10.44,-4.4,1.64,7.68,13.72,19.76,25.8]){
  B(x,-5.11,0,.469,.504,4.108,steel,stone)
  B(x,4.351,0,.463,.511,4.108,base,stone)
 }
 B(-20.37,-5.186,.168,11.12,2.7,.211,0xcbccca,stone)
 B(-20.37,-4.916,.376,9.772,.362,3.631,shadow,curtain,.781)
 for(let i=0;i<5;i++)B(-24.85+i*2.24,-5.158,.37,.143,.195,3.605,frame)
 B(-20.37,-5.322,3.51,11.314,3.897,.267,steel,cornice)
 B(-20.37,-6.285,3.778,11.76,2.099,.104,frame,cornice)
 // 顶两层外悬，南侧整排窄窗，被切到端部的通高大玻璃打断。
 B(.62,-.049,12.033,65.741,11.94,7.978,porcelain,stone)
 B(-1,-5.678,12.033,52.09,.825,7.987,brickwork,fired)
 B(-1,5.379,4.107,53.51,1.138,7.926,porcelain,stone)
 for(let j=0;j<2;j++){
  const y=12.833+j*3.904
  B(-1,-6.172,y,52.115,.18,2.61,glass,curtain,.511-j*.267)
  for(let i=0;i<26;i++)B(-26.412+2.032*i,-6.225,y,.125,.168,2.594,steel)
  B(-1,-6.271,y+1.769,52.013,.112,.129,steel)
 }
 for(let i=0;i<26;i++){
  const x=-30.587+i*1.959
  for(let j=0;j<2;j++){
   const y=12.851+j*3.898
   B(x,5.984,y,1.039,.187,2.284,(i%5===2)?glass:shadow,sash,.184+(i*3+j*5)%8*.072)
   B(x,6.032,y-.083,1.15,.251,.096,frame,cornice)
  }
 }
 B(-2.631,6.029,6.14,45.652,.153,4.477,shadow,curtain,.382)
 for(const x of [-25.21,-16.13,-13.086,7.192,10.225,20.182])B(x,6.122,6.11,.28,.31,4.591,porcelain)
 // 东端三条落地采光缝，白色折边包住南面的玻璃井。
 B(29.016,-.025,0,8.949,11.943,12.039,porcelain,stone)
 B(25.484,6.006,4.327,6.79,.286,14.855,glass,curtain,.522)
 for(let i=0;i<5;i++)B(22.162+1.652*i,6.162,4.3,.133,.162,14.909,steel)
 for(const y of [8.1,12.061,16])B(25.484,6.16,y,6.763,.135,.361,steel)
 for(const z of [-4.213,-.877,3.622]){
  B(33.537,z,.217,.186,.797,18.946,shadow,curtain,.312)
  for(let y=4;y<19;y+=4)B(33.612,z,y,.136,.804,.354,steel)
 }
 // 西端楼梯间及悬空的白色方套。
 B(-29.359,-.078,.151,5.73,11.954,11.885,brickwork,fired)
 B(-29.57,-6.163,.286,5.147,.244,18.913,glass,curtain,.512)
 B(-32.312,0,12.782,.176,10.257,6.694,glass,curtain,.482)
 for(const y of [4,8.078,12.146,16.115])B(-29.566,-6.295,y,5.32,.148,.287,steel)
 for(const z of [-5,-2.47,.06,2.59,5.12])B(-32.412,z,12.77,.098,.137,6.71,steel)
 B(-32.412,0,16.667,.131,10.362,.224,porcelain,cornice)
 // 东侧连接低翼，种植屋面与白色栏板仅约两层高，朝东保留深色玻璃。
 B(28.535,20.298,.161,8.973,28.637,4.061,shadow,curtain,.256)
 B(28.64,20.177,4.2,9.686,28.401,4.105,glass,curtain,.453)
 B(24.973,20.395,4.111,1.63,28.682,4.515,steel,stone)
 for(let i=0;i<8;i++)B(33.024,6.493+i*3.95,.086,.614,.39,6.884,steel)
 B(33.29,20.325,6.746,.715,28.754,2.175,frame,cornice)
 B(28.358,34.466,4.133,10.344,.72,4.789,frame,stone)
 B(28.492,20.047,8.305,9.507,28.221,.267,0x57834f,pine)
 B(28.538,6.459,4.014,9.986,1,4.419,steel)
 at(33.681,20.233,H,()=>lettering(0,0,7.828,'金螳螂建筑学院',14.5,1.367,0x616978,false,false,true))
 for(let j=0;j<3;j++)B(29.441,10.22+8.515*j,8.582,4.383,4.074,.081,0x779653,pine)
 // 小型连桥侧接深灰楼，底层廊下保持通行。
 B(22.233,24.839,4.217,3.911,4.562,3.637,shadow,curtain,.313)
 for(const y of [4.076,7.781])B(22.233,24.83,y,3.912,4.905,.355,porcelain,stone)
 // 屋面内退，矮墙包边，北侧设备间和一排折返百叶。
 B(.624,-.049,20.014,65.729,11.941,.206,0xabadad,roof)
 for(const s of duo){
  B(.62,s*5.738-.048,20.205,65.73,.449,.681,frame,stone)
  B(.62+s*32.655,-.049,20.199,.423,11.047,.683,frame,stone)
 }
 for(const x of [-21.626,6.912,21.617]){
  B(x,-2.003,20.194,5.107,4.124,1.411,0xb4b5b7,stone)
  B(x,-2.011,21.605,5.304,4.233,.185,porcelain,roof)
 }
 for(let j=0;j<5;j++){
  B(3.613+j*2.466,1.558,20.22,.315,3.383,2.36,porcelain,screenWall)
  if(j<4)B(4.837+j*2.466,1.622+1.532*(j%2?1:-1),20.221,2.241,.262,2.369,frame,screenWall)
 }
}
// 草坪上的耐候钢板连字，沿校名墙的视线展开。
function architectureSculpture(){
 const rust=0x844328,shade=0x502e24,edge=0xa06242
 const beam=(x,y,w,h,d=.45,c=rust)=>B(x,0,y,w,d,h,c,cornice)
 for(const x of [-3.142,1.962])B(x,.005,0,2.261,.659,.078,0xaca696,stone)
 for(const y of [.072,1.102,2.14])beam(-3.1,y,1.71,.148)
 beam(-3.886,1.224,.144,.949)
 beam(-2.313,.143,.168,1.024,.528,shade)
 for(const x of [-1.94,-.515]){
  beam(x,.122,.16,2.081)
  beam(x+.085,.132,.034,2.058,.461,edge)
 }
 for(const y of [.071,2.118])beam(-1.219,y,1.645,.167)
 for(const x of [-.039,1.514])beam(x,.116,.151,2.107,.508,shade)
 beam(.728,.091,1.572,.156);beam(.726,2.114,1.547,.16,.444,shade)
 for(let i=0;i<3;i++){
  const z=-.268+i*.269
  overheadBar(1.862,z,.17,2.825,z,3.55,.252,rust)
  overheadBar(3.983,z,.138,3.001,z,3.506,.253,shade)
 }
 beam(2.93,3.441,.462,.19,.791)
 beam(2.923,1.789,.859,.138,.481)
}

// 苏州大学独墅湖校区金螳螂建筑学院教学楼 C01（五层深灰砖围合天井教学楼）
function goldOneStudios(){
 const brickMain=0x5b5f64,brickDark=0x4e5257,brickMid=0x676b70
 const colDark=0x3e4248,slabPale=0xc5c9cd,trimLight=0xb3b8bd,courtWall=0x8d9298
 const woodA=0x8b542f,woodB=0x7a4827,aluDark=0x444b52,aluMid=0x6f777e
 const winSash=0x3d5867,winDeep=0x2e4959,winBright=0x4e7489,railGlass=0x6d93a8
 const roofMain=0xaeb3b8,roofGrid=0xc4c9ce,roofBay=0x9fa5ab
 const mechWall=0xd6dade,mechCap=0xe4e7ea,louverWhite=0xebeff2,louverCap=0xf4f6f8
 const paveCol=0xb8b6af,paveEdge=0x96958f

 // 地面树障覆盖：四翼投影 + 天井净空区无阴影排树
 cover(0,13.35,58.0,9.3)
 cover(0,-13.5,58.0,9.0)
 cover(-21.35,-0.15,15.3,17.7)
 cover(20.45,-0.15,17.1,17.7)
 cover(-0.9,-0.15,25.6,17.7,0,0)

 const fY=[0,4.3,8.2,12.1,16.0]
 const glow=(a,b)=>0.18+((a*7+b*13+5)%11)*0.062

 // 局部辅助：绘制一段带雪顶压帽的白色设备百叶墙
 function louverSeg(x,z,w,d,h=2.55){
  B(x,z,20.22,w,d,h,louverWhite,screenWall)
  B(x,z,20.22+h,w+0.08,d+0.08,0.12,louverCap,roof)
 }

 // 局部辅助：绘制屋面突出机电房
 function mechHouse(x,z,w,d,h,louverSide=0){
  B(x,z,20.22,w,d,h,mechWall,stone)
  B(x,z,20.22+h,w+0.28,d+0.28,0.18,mechCap,roof)
  if(louverSide===1)B(x,z+d*0.5+0.05,20.65,w*0.72,0.12,h*0.62,0x525a62,screenWall)
  else if(louverSide===-1)B(x,z-d*0.5-0.05,20.65,w*0.72,0.12,h*0.62,0x525a62,screenWall)
  else if(louverSide===2)B(x+w*0.5+0.05,z,20.65,0.12,d*0.68,h*0.62,0x525a62,screenWall)
  else if(louverSide===-2)B(x-w*0.5-0.05,z,20.65,0.12,d*0.68,h*0.62,0x525a62,screenWall)
 }

 // 1. 四翼互不重叠的核心墙体（各立面外缘与天井内缘均留出进深作真实退台与窗框）
 // 南翼核 (x-26.2..25.4, z9.3..17.3 / 底层退至 z16.0 形成深灰柱廊)
 B(-0.4,13.3,4.3,51.6,8.0,15.7,brickMain,fired)
 B(-0.4,12.65,0,51.6,6.7,4.3,brickDark,fired)
 B(2.3,16.95,4.1,46.2,1.9,0.2,colDark,cornice)
 B(-23.5,16.7,4.1,5.4,1.4,0.2,colDark,cornice)

 // 北翼核 (x-26.2..25.4, z-17.4..-9.6 / 底层退至 z-16.6)
 B(-0.4,-13.5,4.3,51.6,7.8,15.7,brickMain,fired)
 B(-0.4,-13.1,0,51.6,7.0,4.3,brickDark,fired)
 B(-0.4,-17.25,4.1,51.6,1.3,0.2,colDark,cornice)

 // 西翼核 (x-26.2..-14.3, z-9.6..9.3) 与东翼核 (x12.5..25.4, z-9.6..9.3)
 B(-20.25,-0.15,0,11.9,18.9,20.0,brickMain,fired)
 B(18.95,-0.15,0,12.9,18.9,20.0,brickMain,fired)

 // 东端外围体块 (x25.4..29.0)：东南/东北实砖转角 + 中段通栏窗背墙与底层柱廊退台
 B(27.2,16.7,0,3.6,2.6,20.0,brickDark,fired)
 B(27.2,-16.7,0,3.6,2.6,20.0,brickDark,fired)
 B(26.9,0,4.3,3.0,30.8,15.7,brickMain,fired)
 B(26.5,0,0,2.2,30.8,4.3,brickDark,fired)
 B(28.25,0,4.1,1.3,30.8,0.2,colDark,cornice)

 // 天井四角内转角实柱（闭合四翼接缝）
 for(let [cx,cz] of [[-14.0,-9.3],[-14.0,9.0],[12.2,-9.3],[12.2,9.0]]){
  B(cx,cz,0,0.6,0.6,20.0,courtWall,stone)
 }

 // 2. 西立面 (-x, 复原方案图 gs11_0 右侧：暗灰砖框、北端竖槽、左通透层板、右竖向木格栅、南偏通高玻璃条)
 at(-29.0,0,-H,()=>{
  // 局部坐标：+x向南(+z)，-x向北(-z)，+z向外(-x)，x[-18..18]，外框进深 z[-2.8..0]
  // 顶横暗灰大框 (y19.2..20.0)
  B(0,-1.4,19.2,36.0,2.8,0.8,brickDark,fired)
  // 最左侧（北端）实体暗灰砖墙与细窄竖向凹槽
  B(-16.9,-1.4,0,2.2,2.8,19.2,brickDark,fired)
  B(-15.25,-1.4,17.8,1.1,2.8,1.4,brickDark,fired)
  B(-15.25,-2.68,0,1.1,0.24,17.8,0x272b30)
  B(-12.75,-1.4,0,3.9,2.8,19.2,brickDark,fired)
  // 大凹腔右侧实砖间柱、通高蓝灰玻璃条与西南大实墙
  B(7.4,-1.4,0,2.0,2.8,19.2,brickDark,fired)
  B(14.3,-1.4,0,7.4,2.8,19.2,brickDark,fired)
  // 通高竖向玻璃条 (x8.4..10.6, y0..19.2)
  B(9.5,-0.55,0.1,2.2,0.26,19.1,winBright,curtain,0.52)
  for(let mx of [8.48,10.52])B(mx,-0.38,0.1,0.14,0.34,19.1,aluDark)
  for(let j=1;j<5;j++)B(9.5,-0.36,fY[j]-0.18,2.16,0.34,0.26,slabPale,cornice)

  // 中央大凹腔 (x-10.8..6.4, 宽17.2, 退进2.8m)
  // 凹腔退后玻璃幕墙与深色楼层阴影带
  for(let j=0;j<5;j++){
   let bh=j===0?4.05:j===4?3.25:3.5
   B(-2.2,-2.66,fY[j]+0.08,17.1,0.24,bh,winDeep,curtain,glow(j,2))
  }
  // 底部灰石台基与四道挑出浅灰水平层板 (贯通整个凹腔)
  B(-2.2,-1.4,0,17.2,2.6,0.16,paveCol,stone)
  for(let j=1;j<5;j++){
   B(-2.2,-1.4,fY[j]-0.24,17.2,2.6,0.42,slabPale,cornice)
  }
  // 左半部分通透层板区 (x-10.8..-4.6)：玻璃护栏、细扶手与退后暗灰细柱
  for(let j=1;j<5;j++){
   B(-7.7,-0.24,fY[j]+0.18,6.1,0.1,1.04,railGlass,pane,0.28)
   B(-7.7,-0.24,fY[j]+1.22,6.1,0.14,0.08,trimLight)
  }
  for(let cx of [-8.8,-5.4])B(cx,-1.8,0.16,0.42,0.42,19.04,colDark,stone)
  // 右半部分竖向木质格栅区 (x-4.6..6.4)：12片通高深木格栅退于层板端头之内，无穿插闪烁
  for(let i=0;i<12;i++){
   let wx=-4.25+i*0.935
   B(wx,-0.88,0.16,0.24,0.92,19.04,i%2?woodB:woodA,wall)
  }
 })

 // 3. 南立面 (+z, z18.0：左侧通高玻璃窗切入屋顶下大方框 + 底层门厅灰柱 + 偏右稠密5组双窄窗变化)
 // 3.1 底层深灰柱廊与 C01 南侧主门厅 (x-26.2..25.4, y0..4.3)
 for(let cx of [-25.75,-20.8,-11.82,-7.28,-3.72,-0.16,3.4,6.96,10.52,14.08,17.64,21.2,24.76]){
  B(cx,17.52,0,0.72,0.72,4.1,colDark,stone)
 }
 // 南门厅退凹入口玻璃门与银灰门框 (x-20.4..-12.4, z16.05)
 B(-16.4,16.12,0.16,7.8,0.24,3.92,winDeep,curtain,0.78)
 B(-16.4,16.32,2.82,7.9,0.22,0.16,trimLight)
 for(let i=0;i<=4;i++)B(-20.3+i*1.95,16.32,0.16,0.14,0.24,3.9,trimLight)
 // 门厅低调两级踏步与内嵌筒灯（严控 z<=17.95，不越界）
 B(-16.4,17.2,0,7.8,1.5,0.16,paveCol,stone)
 B(-16.4,16.8,0.16,7.2,0.9,0.14,0xc8c5bd,stone)
 B(-16.4,17.15,3.86,8.2,1.6,0.16,aluDark,cornice)
 for(let lx of [-18.8,-16.4,-14.0])B(lx,17.15,3.8,0.44,0.34,0.06,0xfff0c8,bulb,0.88)
 // 底层东段退凹教室窗与深灰基座 (x-11.5..25.0)
 B(6.75,16.08,0,36.5,0.32,0.68,colDark,stone)
 for(let i=0;i<5;i++){
  let gx=-7.28+i*7.12
  B(gx,16.12,0.7,5.8,0.24,2.85,winDeep,sash,glow(i,0))
 }

 // 3.2 南立面左侧大方框 + 通高玻璃窗切入屋顶下 (x-26.2..-11.48, y0..20.0)
 // 大方框左、右、下、上边框（严格对接西端与东侧主砖墩，无重叠）
 B(-25.8,17.65,4.1,0.8,0.7,15.9,brickDark,fired)
 B(-11.84,17.65,4.1,0.72,0.7,15.9,brickDark,fired)
 B(-16.65,17.65,4.15,8.9,0.7,0.58,brickDark,fired)
 B(-16.65,17.65,19.32,8.9,0.7,0.68,brickDark,fired)
 // 切入屋顶下方的通高玻璃幕墙 (x-25.25..-21.25, y0.16..19.95, 直切入顶框)
 B(-23.25,17.56,0.16,4.0,0.26,19.78,winBright,curtain,0.64)
 B(-23.25,17.78,19.82,4.14,0.44,0.18,aluDark,cornice)
 for(let mx of [-25.2,-23.9,-22.6,-21.3])B(mx,17.76,0.16,0.14,0.34,19.78,aluDark)
 for(let j=1;j<5;j++)B(-23.25,17.74,fY[j]-0.16,3.96,0.3,0.24,aluMid)
 // 大方框右侧四层退凹大窗与挑出水平层板 (x-21.1..-12.2)
 for(let j=1;j<5;j++){
  B(-16.65,17.46,fY[j]+0.52,8.7,0.24,2.86,winSash,curtain,glow(j,4))
  if(j>1)B(-16.65,17.72,fY[j]-0.14,8.8,0.56,0.32,slabPale,cornice)
 }
 for(let px of [-18.1,-15.2])B(px,17.66,4.73,0.46,0.46,14.59,brickMid,fired)

 // 3.3 南立面偏右稠密5组双窄窗变化 (x-11.48..25.40, 每组宽7.12m, 严格不重叠东南实砖角)
 // 6根外凸主砖柱墩
 for(let i=0;i<=5;i++){
  let px=-10.84+i*7.12
  B(px,17.66,4.3,1.28,0.68,15.7,brickDark,fired)
 }
 // 5道水平砖窗间墙与4道浅灰滴水窗台线
 for(let [sy,sh] of [[4.3,1.02],[7.72,1.46],[11.62,1.46],[15.52,1.46],[19.42,0.58]]){
  B(6.96,17.6,sy,36.88,0.6,sh,brickMain,fired)
 }
 for(let j=1;j<5;j++)B(6.96,17.72,fY[j]+0.92,35.6,0.48,0.14,trimLight,cornice)
 // 5组双窄窗（每组中央次砖墩 + 左右双窄窗 + 内嵌细竖棂与局部节奏变化）
 for(let i=0;i<5;i++){
  let gx=-7.28+i*7.12
  let alt=i%2===1
  // 组内中央竖向次砖墩
  B(gx,17.64,4.3,alt?0.66:0.82,0.62,15.7,brickMid,fired)
  // 每组左右各一列双窄窗，并配退凹竖向金属中挺形成高密度双窄窗棂
  for(let s of duo){
   let wx=gx+s*(alt?1.44:1.5)
   let ww=alt?2.18:2.08
   B(wx,17.62,5.32,0.12,0.24,14.1,aluDark)
   for(let j=1;j<5;j++){
    let wy=fY[j]+1.06,wh=j===4&&alt?2.48:2.34
    B(wx,17.48,wy,ww,0.24,wh,j===4&&i===2?winBright:winSash,sash,glow(i*2+(s>0?1:0),j))
   }
  }
  // 局部立面节奏变化：第2、4组增加2/4层深色横挺，第3组增加浅灰框线
  if(i===2){
   for(let j of [2,4])B(gx,17.75,fY[j]+0.86,5.76,0.34,0.18,slabPale,cornice)
  }else if(alt){
   for(let j of [1,3])B(gx,17.68,fY[j]+2.32,5.72,0.2,0.12,aluDark)
  }
 }

 // 4. 东立面 (+x, x29.0：通栏开窗、水平灰砖窗间墙、退凹竖向铝棂与底层深灰柱廊)
 at(29.0,0,H,()=>{
  // 局部坐标：+x向北(-z)，-x向南(+z)，+z向外(+x)，开窗区 x[-15.4..15.4]
  // 底层柱廊与次入口
  for(let i=0;i<7;i++)B(-14.4+i*4.8,-0.48,0,0.68,0.68,4.1,colDark,stone)
  B(0,-1.28,0,30.6,0.3,0.68,colDark,stone)
  for(let rx of [-9.6,9.6])B(rx,-1.24,0.7,9.2,0.24,2.85,winDeep,sash,glow(3,rx>0?1:2))
  // 东侧次入口玻璃门厅
  B(0,-1.24,0.16,5.4,0.24,3.88,winDeep,curtain,0.72)
  B(0,-1.04,2.8,5.5,0.2,0.14,trimLight)
  for(let mx of [-2.65,-0.9,0.9,2.65])B(mx,-1.04,0.16,0.13,0.22,3.86,trimLight)
  B(0,-0.45,0,5.6,1.1,0.16,paveCol,stone)

  // 二至五层通栏水平带形窗 + 灰砖窗间墙
  for(let [sy,sh] of [[4.3,1.02],[7.72,1.46],[11.62,1.46],[15.52,1.46],[19.42,0.58]]){
   B(0,-0.28,sy,30.8,0.56,sh,brickMain,fired)
  }
  for(let j=1;j<5;j++){
   let wy=fY[j]+1.04
   for(let k=-1;k<=1;k++){
    B(k*10.2,-0.44,wy,10.16,0.22,2.38,winSash,sash,glow(k+2,j))
   }
   B(0,-0.24,wy-0.1,30.8,0.44,0.12,trimLight,cornice)
   B(0,-0.32,wy+0.88,30.6,0.18,0.1,aluDark)
  }
  // 通栏窗内退凹细铝竖棂（退于灰砖外皮之内，不与窗间墙闪烁）
  for(let i=0;i<13;i++)B(-14.4+i*2.4,-0.34,5.32,0.12,0.24,14.1,aluDark)
 })

 // 5. 北立面 (-z, z-18.0：与主楼统一灰砖窗墙韵律，东端留净衔接连桥位置)
 at(0,-18.0,PI,()=>{
  // 局部坐标：+x向西(-x)，-x向东(+x)，+z向外(-z)，对应世界 x[-26.2..25.4] -> 局部 x[-25.4..26.2]
  for(let cx of [-24.4,-16.8,-9.2,-1.6,6.0,13.6,21.2,25.2]){
   B(cx,-0.48,0,0.7,0.7,4.1,colDark,stone)
  }
  B(0.4,-1.28,0,51.2,0.3,0.68,colDark,stone)
  for(let i=0;i<4;i++)B(-18.2+i*12.4,-1.24,0.7,9.6,0.24,2.85,winDeep,sash,glow(i,5))
  // 五组北向大开间窗墙 + 灰砖壁柱（端头柱齐平内收，不与东北/西北转角重叠）
  B(-25.1,-0.28,4.3,0.6,0.56,15.7,brickDark,fired)
  B(25.9,-0.28,4.3,0.6,0.56,15.7,brickDark,fired)
  for(let i=1;i<=4;i++)B(-25.4+i*10.32,-0.28,4.3,1.2,0.56,15.7,brickDark,fired)
  for(let [sy,sh] of [[4.3,1.02],[7.72,1.46],[11.62,1.46],[15.52,1.46],[19.42,0.58]]){
   B(0.4,-0.32,sy,51.6,0.52,sh,brickMain,fired)
  }
  for(let j=1;j<5;j++){
   B(0.4,-0.22,fY[j]+0.94,51.0,0.4,0.12,trimLight,cornice)
   for(let i=0;i<5;i++){
    let bx=-20.24+i*10.32
    B(bx,-0.46,fY[j]+1.06,9.06,0.22,2.36,winSash,sash,glow(i+3,j))
   }
  }
  for(let i=0;i<5;i++)B(-20.24+i*10.32,-0.34,5.32,0.14,0.24,14.1,aluDark)
 })

 // 6. 中心矩形采光天井 (x-13.7..11.9, z-9.0..8.7)：浅灰水平层带、连续带窗与净空庭院地坪
 // 局部辅助：绘制一面天井内立面
 function courtFace(cx,cz,ang,span,nPiers,tag){
  at(cx,cz,ang,()=>{
   // 5层浅灰水平层间带 + 顶部檐口
   for(let j=1;j<5;j++){
    B(0,-0.26,fY[j]-0.38,span,0.52,1.12,courtWall,stone)
    B(0,-0.14,fY[j]-0.4,span,0.36,0.16,slabPale,cornice)
   }
   B(0,-0.26,19.25,span,0.52,0.75,courtWall,stone)
   B(0,-0.3,0,span,0.44,0.48,colDark,stone)
   // 五层通栏采光窗
   for(let j=0;j<5;j++){
    let wy=j===0?0.48:fY[j]+0.74
    let wh=j===0?3.44:j===4?2.51:2.78
    B(0,-0.44,wy,span-0.2,0.22,wh,j===0?winDeep:winBright,curtain,glow(tag,j))
   }
   // 竖向结构柱与窗棂
   let step=span/(nPiers+1)
   for(let i=1;i<=nPiers;i++){
    let px=-span*0.5+i*step
    B(px,-0.28,0,0.42,0.46,19.95,courtWall,stone)
   }
  })
 }
 // 天井北壁(朝南+z)、南壁(朝北-z)、西壁(朝东+x)、东壁(朝西-x)
 courtFace(-0.9,-9.0,0,25.6,4,1)
 courtFace(-0.9,8.7,PI,25.6,4,2)
 courtFace(-13.7,-0.15,H,17.7,3,3)
 courtFace(11.9,-0.15,-H,17.7,3,4)

 // 天井净空地面：四周浅灰石材环廊地坪（厚0.06m不影响步行，中央留草坪采光院）
 B(-0.9,6.8,0,25.4,3.6,0.06,paveCol,stone)
 B(-0.9,-7.1,0,25.4,3.6,0.06,paveCol,stone)
 B(-11.6,-0.15,0,4.0,10.3,0.06,paveCol,stone)
 B(9.8,-0.15,0,4.0,10.3,0.06,paveCol,stone)
 for(let sz of [-5.25,4.95])B(-0.9,sz,0.06,17.4,0.24,0.12,paveEdge,stone)
 for(let sx of [-9.55,7.75])B(sx,-0.15,0.06,0.24,10.1,0.12,paveEdge,stone)

 // 7. 屋面系统 (y20.0..23.6 <= 24m)：外缘细女儿墙、浅灰格子屋面、突出机电房、曲折白百叶与空调组
 // 7.1 四翼平屋面基层 (y20.0..20.22, 可积雪, 严格嵌入内外女儿墙之间无缝无重叠)
 B(0,13.33,20.0,56.96,8.3,0.22,roofMain,roof)
 B(0,-13.48,20.0,56.96,8.0,0.22,roofMain,roof)
 B(-21.33,-0.15,20.0,14.3,18.66,0.22,roofMain,roof)
 B(20.43,-0.15,20.0,16.1,18.66,0.22,roofMain,roof)

 // 7.2 外缘细女儿墙与天井细女儿墙（顶标高精确 21.00m）
 for(let sz of [17.74,-17.74]){
  B(0,sz,20.0,58.0,0.52,0.88,brickDark,stone)
  B(0,sz,20.88,58.0,0.56,0.12,trimLight,roof)
 }
 for(let sx of [-28.74,28.74]){
  B(sx,0,20.0,0.52,34.96,0.88,brickDark,stone)
  B(sx,0,20.88,0.56,34.96,0.12,trimLight,roof)
 }
 for(let sz of [-9.24,8.94]){
  B(-0.9,sz,20.0,26.56,0.48,0.86,courtWall,stone)
  B(-0.9,sz,20.86,26.56,0.52,0.12,trimLight,roof)
 }
 for(let sx of [-13.94,12.14]){
  B(sx,-0.15,20.0,0.48,17.7,0.86,courtWall,stone)
  B(sx,-0.15,20.86,0.52,17.7,0.12,trimLight,roof)
 }

 // 7.3 屋面浅灰格子分格肋与微抬方格块（航拍清晰可见浅灰格子纹理，纵横肋微差防闪烁）
 // 南北两翼横向及纵向浅灰分格肋
 for(let sz of [11.2,15.6,-11.4,-15.6])B(0,sz,20.22,55.6,0.24,0.08,roofGrid,roof)
 for(let i=0;i<11;i++){
  let gx=-25.0+i*5.0
  B(gx,13.4,20.22,0.22,7.6,0.095,roofGrid,roof)
  B(gx,-13.5,20.22,0.22,7.4,0.095,roofGrid,roof)
 }
 // 东西两翼纵横浅灰分格肋与浅灰垫格
 for(let sx of [-25.6,-21.4,-17.2,15.6,20.4,25.2])B(sx,-0.15,20.22,0.22,17.2,0.095,roofGrid,roof)
 for(let sz of [-5.8,-1.8,2.2,6.2]){
  B(-21.35,sz,20.22,13.6,0.22,0.08,roofGrid,roof)
  B(20.45,sz,20.22,15.2,0.22,0.08,roofGrid,roof)
 }
 // 若干错色浅灰屋面方格块增强航拍格栅肌理
 for(let [bx,bz,bw,bd] of [
  [-23.5,-3.8,3.6,3.4],[-19.3,4.2,3.6,3.4],[18.0,-3.8,4.2,3.4],[22.8,4.2,4.2,3.4],
  [-12.5,13.4,4.4,3.8],[-2.5,13.4,4.4,3.8],[7.5,13.4,4.4,3.8],
  [-7.5,-13.5,4.4,3.6],[2.5,-13.5,4.4,3.6],[12.5,-13.5,4.4,3.6]
 ]){
  B(bx,bz,20.22,bw,bd,0.06,roofBay,roof)
 }

 // 南侧空调成排，北侧为楼梯间和曲折的白百叶。
 mechHouse(-20.774,-13.58,6.38,5.037,2.21,1)
 mechHouse(21.131,-13.16,5.045,4.533,2.477,1)
 mechHouse(21.54,1.186,4.979,4.94,2.929,-1)
 for(let i=0;i<7;i++){
  B(-19.94+i*2.01,13.419,20.231,1.51,3.84,1.55,0x747f87,condenser)
  B(-19.95+i*2.01,13.428,21.784,1.611,3.921,.157,0xd5dde3,roof)
  louverSeg(-8.861+i*3.112,-13.41,.461,4.898,2.516)
  if(i<6)louverSeg(-7.306+i*3.112,-13.41+(i%2?2.238:-2.238),2.722,.444,2.509)
 }
 for(const x of [-26.498,14.597,23.98])louverSeg(x,15.036,.53,2.449,1.759)
}

// 独墅湖二期公共体育馆：近似L形4层体量，西侧白框双挑廊配竖书馆名与红框深凹T形几何窗，南侧高红竖墙、白三角深槽与右下绿色雨篷
// 独墅湖南区公体楼 111。五组网柱来自场馆指南，帘边、灯具和柜机参照药学院比赛照。
function dushuPublicBadminton(){
 const S=(x,z,y,w,d,h,c)=>B(x,z,y,w,d,h,c,69)
 const L=(x,z,y,w,d,h,c=0xfff6e2)=>B(x,z,y,w,d,h,c,84)
 const cream=0xe7dfd3,biscuit=0xc9b497,upper=0xe1e4e6,shadow=0x595553,duct=0x818584
 const wall=0xbda993,plate=0xe8e4d9,black=0x31363b,gold=0xefbc47
 const base=.579
 // 绿篷下的前厅。门旁两扇灰蓝门页退向墙边，保留到网架的横向视线。
 S(15.941,10.197,.55,6.642,18.191,.029,0xd1cbbc)
 S(19.132,10.179,base,.312,18.266,4.31,cream)
 S(15.942,1.329,base,6.647,.177,4.157,cream)
 S(15.942,10.18,4.662,6.683,18.362,.214,plate)
 S(15.942,10.18,4.861,6.683,18.362,6.432,0x57656b)
 for(let [a,b] of [[1.19,14.676],[17.935,19.329]])S(12.62,(a+b)/2,base,.349,b-a,4.193,biscuit)
 S(12.62,16.306,4.013,.359,3.271,.76,biscuit)
 S(12.622,10.187,4.745,.334,18.332,6.55,upper)
 S(12.59,10.167,4.513,.416,18.325,.244,wall)
 for(let i=0;i<4;i++){
  const z=3.588+4.142*i
  L(15.868,z,4.603,1.664,.604,.072)
  S(18.938,z,1.796,.13,2.818,1.656,duct)
  S(18.852,z,1.841,.071,2.711,1.556,[0x527372,0x608c90,0x8a6966,0x5e8493][i])
  for(let j=0;j<4;j++)S(18.806,z-.348+j*.265,2.381,.038,.146,.748-j*.129,0xe4d5b0)
 }
 S(18.841,10.149,.578,.392,17.697,.234,0x88807b)
 S(12.819,7.877,.578,.198,13.204,.232,0x88807b)
 for(let s of duo){
  const z=16.305+s*1.521
  S(12.648,z,base,.443,.213,3.485,0x67676c)
  S(11.631,z,base,1.617,.13,3.394,0x7b8087)
  S(11.783,z,2.169,.56,.162,.821,0xb3d8c6)
  S(11.161,z-s*.106,1.621,.062,.079,.612,0xbec1c2)
 }
 S(12.601,16.311,3.943,.499,3.297,.149,0x646570)
 at(12.934,16.308,H,()=>{
  S(0,0,4.089,1.419,.22,.513,0x365d65)
  lettering(0,.141,4.36,'111',1.01,.378,0xfff7d8,false,true)
 })
 // 铺木地板，五片绿胶地垫留出一条整圈边道。
 B(-6.808,10.236,.548,38.596,17.994,.033,0xbc8c5d,73)
 S(-6.802,10.17,11.157,38.849,18.344,.151,0xd1d6d4)
 const padPitch=7.142,cx=-6.8,cz=10.165
 for(let s of duo){
  const z=cz+s*8.817
  S(cx,z,base,38.63,.397,4.603,biscuit)
  S(cx,z,5.163,38.63,.413,6.024,upper)
  S(cx,z-s*.267,base,38.655,.175,.18,0x966b46)
  S(cx,z-s*.199,4.593,38.666,.465,.398,0xbba389)
  S(cx,z-s*.254,5.398,38.682,.361,.407,0xced2d1)
  for(let i=-3;i<=3;i++){
    const x=cx+6.274*i
    S(x,z-s*.193,base,.66,.904,4.713,biscuit)
    S(x,z-s*.191,5.27,.627,.877,5.901,upper)
    S(x,z-s*.193,base,.71,.931,.151,0x956f49)
    S(x,cz,10.687,.371,17.354,.518,upper)
    if(i===3)continue
    const u=x+3.137
    S(u,z-s*.24,.795,4.27,.247,3.395,0x8e8677)
    S(u,z-s*.264,5.908,5.648,.291,3.367,0x777469)
    S(u,z-s*.389,4.208,4.565,.126,.116,0x826e4c)
    // 黄褐色落地帘和上层暗纱分组。两片留缝，露出一小条窗光。
    for(let t of duo){
      const q=u+t*1.045
      S(q,z-s*.384,.748,2.052,.198,3.454,0xbaa381)
      S(q,z-s*.417,5.91,2.036,.226,3.322,s<0?0x757167:0x978569)
      for(let j=-2;j<=2;j++){
        S(q+j*.409,z-s*.482,.761,.153,.089,3.413,j%2?0xcdba95:0xa28d71)
        S(q+j*.418,z-s*.499,5.955,.168,.107,3.273,j%2?0x8b836e:0x70665a)
      }
    }
    L(u,z-s*.448,.829,.038,.027,3.293,0xf6d79e)
    S(u,z-s*.431,4.726,.364,.148,.248,0xf2ead6)
    for(let t of duo)L(u+t*.096,z-s*.494,4.854,.117,.11,.085)
  }
 }
 // 端墙与高窗。圆形标记和双排铭牌保留明暗层次，细字不作推测。
 S(-25.995,cz,base,.265,17.697,4.675,biscuit)
 S(-25.973,cz,5.249,.321,17.691,5.933,upper)
 for(let j=-1;j<=1;j++)S(-25.759,cz+j*5.722,5.967,.182,5.263,3.766,0x787775)
 S(-25.805,cz,4.045,.193,17.661,.117,0xb49b7d)
 S(-25.804,cz+.466,4.308,.205,6.643,.732,0xc4af8e)
 for(let j=0;j<10;j++){
  S(-25.681,cz-1.593+j*.497,4.638,.048,.331,.211,0xa39073)
  S(-25.686,cz-1.593+j*.497,4.419,.052,.383,.094,0xe6dabe)
 }
 for(let j=0;j<12;j++){
   const a=j*TAU/12,b=(j+1)*TAU/12
   overheadBar(-25.613,cz-2.463+cos(a)*.342,4.682+sin(a)*.342,-25.613,cz-2.463+cos(b)*.342,4.682+sin(b)*.342,.066,0x4b5253)
 }
 S(-25.706,cz-2.463,4.345,.133,.672,.672,0xe1d4b8)
 S(-25.61,cz-2.463,4.576,.096,.222,.211,0x48585e)
 S(-25.79,cz+7.736,.629,.121,.127,10.547,0x7f8281)
 S(-25.744,cz+7.736,1.453,.129,.123,2.893,0x944f41)
 S(-25.529,cz+6.486,1.036,.527,1.326,1.781,0xd7d7d0)
 S(-25.219,cz+6.486,1.217,.135,1.157,1.479,0x939998)
 for(let s of duo){
  S(-25.145,cz+6.486+s*.559,1.207,.07,.085,1.456,0xb0b6b3)
  S(s<0?-6.22:9.58,cz+s*7.757,.963,2.633,.514,.139,0x825837)
  for(let t of duo)S((s<0?-6.22:9.58)+t*1.036,cz+s*7.757,base,.136,.431,.411,shadow)
 }
 // 靠门的柜机与墙边长凳。
 S(11.992,3.438,base,.83,1.523,2.718,plate)
 S(11.541,3.438,2.802,.084,1.354,.378,black)
 S(11.53,3.438,2.52,.084,.634,.076,black)
 for(let j=0;j<8;j++)S(11.544,3.438,.746+j*.124,.082,1.297,.054,0x959991)
 for(let s of duo){
  const z=cz+s*4.628
  S(cx,z,8.896,37.963,.061,.056,duct)
  S(cx,z,10.36,37.883,.175,.187,0xabb2b0)
  // 长灯轨用吊箍扣在横梁底部。
  for(let j=-3;j<=3;j++){
    S(cx+j*6.274,z,10.519,.113,.125,.212,duct)
    S(cx+j*6.274,z,10.34,.192,.224,.058,shadow)
  }
  for(let j=-2;j<=2;j++){
    const x=cx+j*padPitch
    S(x,z,7.54,1.83,.334,1.021,0xbabcb7)
    for(let t of duo){
      S(x+t*.732,z,8.55,.036,.035,1.852,duct)
      for(let r=0;r<4;r++)L(x,z+t*.176,7.597+r*.231,1.753,.108,.181,0xfffdf4)
    }
    S(x,z,7.495,1.72,.259,.075,0xd5d4c5)
  }
 }
 for(let i=-2;i<=2;i++)at(cx+i*padPitch,cz,0,()=>{
  const line=0xe1e3d1
  S(0,0,base,7.107,14.582,.032,[0x438c7e,0x469280,0x428974,0x44897b,0x479081][i+2])
  for(let s of duo){
   for(let x of [2.586,3.051])S(x*s,0,.61,.058,13.438,.012,line)
   for(let z of [1.99,5.941,6.693])S(0,s*z,.611,6.145,.056,.011,line)
   S(0,s*4.342,.61,.054,4.714,.012,line)
   // 移动底脚、黄柱、收线轮和斜撑。
   const x=s*3.296
   S(x,0,.611,.421,.656,.193,gold)
   S(x,s*.308,.664,.366,.514,.142,0xd69631)
   S(x,0,.798,.079,.094,1.812,gold)
   S(x,-.065,1.409,.178,.077,.153,0x837454)
   S(x,0,2.569,.134,.131,.085,0xf8d784)
   for(let t of duo){
    S(x+t*.136,s*.415,.61,.095,.124,.128,black)
    overheadBar(x,0,1.132,x,t*.297,.774,.044,0xf1c441)
   }
  }
  B(0,0,1.651,6.524,.036,.91,0x433a32,35,-1.42)
  S(0,0,2.548,6.573,.069,.066,0xfffae6)
  S(0,0,1.638,6.542,.046,.031,0x886642)
  if(i===0||i===2){
   // 比赛照片中，黄网架旁的白矮凳有一块红色凳面。
   const x=i===0?-3.239:3.218,z=i===0?-1.073:1.092
   for(let u of duo)for(let v of duo)overheadBar(x+u*.223,z+v*.181,.637,x+u*.164,z+v*.134,1.032,.065,plate)
   S(x,z,1.011,.492,.416,.083,plate)
   S(x,z,1.09,.381,.329,.027,0xc75c4f)
   for(let u of duo)S(x+u*.201,z,.786,.049,.35,.064,plate)
   for(let j=0;j<3;j++){
     const a=.26-j*.665
     at(x-.341+j*.142,z*.511-.064*j,a,()=>{
       S(0,0,.612,.049,.048,.043,0xf1e7d2)
       S(0,.058,.619,.077,.074,.061,0xe9e7e0)
       S(0,.104,.612,.092,.026,.077,0xfffcf4)
     })
   }
  }
 })
}

function sportsBlock(){
 const redWall=0xb84136,redDeep=0x9d352c,redDark=0x822c24
 const whiteWall=0xeae7df,whiteTrim=0xf3f0e8,whiteShade=0xd8d5cc
 const glassTeal=0x224f4d,glassDeep=0x1b3f40,glassUpper=0x2b5c5b
 const metalDark=0x3b444a,metalMid=0x525c62,aluLight=0xcfd5d3
 const roofLight=0xd1d5d3,roofCoping=0xf7f5ee,plinthCol=0x888b89
 const canopyGlass=0x28866e,canopyFrame=0x334045

 // 地面树障覆盖：按L形实际占地覆盖，保留南侧入口广场与东北空院
 cover(-13.0,0.0,35.2,40.8)
 cover(17.65,10.75,26.1,19.5)
 cover(9.7,-1.75,10.2,5.5)

 // 局部辅助：南立面白三角深槽（后退白墙 + 单侧台阶红砖斜壁，形成深阴影凹槽）
 function whiteWedge(x0,x1,y0,y1,zBack,zFront,leanRight){
  const wBay=x1-x0,cx=(x0+x1)*.5,hBay=y1-y0,stepsN=8,dh=hBay/stepsN
  B(cx,zBack+.11,y0,wBay,.22,hBay,whiteTrim,stone)
  const dCheek=zFront-(zBack+.22),zCheek=zBack+.22+dCheek*.5
  for(let i=0;i<stepsN;i++){
   const t=(i+.5)/stepsN
   // 上宽下窄倒三角槽：底部窄缝约0.40m，顶部渐宽至wBay-0.36m
   const gap=0.40+(wBay-0.76)*t
   const wRed=wBay-gap
   const rx=leanRight?(x1-wRed*.5):(x0+wRed*.5)
   B(rx,zCheek,y0+i*dh,wRed,dCheek,dh+.012,redWall,fired)
  }
 }

 // 1. 主体L形核心体块、台基与东北内角低层露台

 // 西北全深翼后退核心 (x-27.5..+4.6, z-20.4..-0.5, 高23.82)
 B(-11.45,-10.45,0,32.2,20.0,.55,plinthCol,stone)
 B(-11.45,-10.45,.55,32.1,19.9,23.05,whiteWall,stone)
 B(-11.45,-10.45,23.60,31.5,19.3,.22,roofLight,roof)

 // 中段过渡连接体 (x-26.4..+4.6, z-0.5..+1.0, 高22.34)
 B(-10.9,.25,0,31.0,1.5,22.10,redDeep,fired)
 B(-10.9,.25,22.10,31.0,1.5,.24,roofLight,roof)

 // 南主翼及东侧缩入翼核心 (x-26.4..+30.7, z+1.0..+19.3, 高22.34)
 B(2.15,10.15,0,57.2,18.4,.55,plinthCol,stone)
 B(2.15,10.15,11.29,57.1,18.3,10.81,redDeep,fired)
 B(24.981,10.15,.55,11.438,18.3,10.74,redDeep,fired)
 B(-26.244,10.15,.55,.312,18.3,10.74,redDeep,fired)
 B(-3.31,1.149,.55,45.37,.298,10.74,redDeep,fired)
 B(-18.329,19.151,.55,15.782,.298,10.74,redDeep,fired)
 dushuPublicBadminton()
 B(2.15,10.55,22.10,57.1,19.1,.24,roofLight,roof)
 // 西南红框顶部轻质浅色平屋面 (x-29.95..-26.4, z-0.5..+19.55)
 B(-28.175,9.525,21.55,3.55,20.05,.79,roofLight,roof)

 // 东北内角少量延伸露台 (x+4.6..+14.8, z-4.5..+1.0, 一层高4.68)
 B(9.7,-1.75,0,10.3,5.6,.55,plinthCol,stone)
 B(9.7,-1.75,.55,10.0,5.3,3.60,whiteWall,stone)
 B(9.7,-1.75,4.15,10.5,5.8,.40,whiteTrim,cornice)
 B(9.7,-1.75,4.55,9.8,5.1,.13,roofLight,roof)
 B(9.7,-4.42,.80,7.8,.22,2.95,glassUpper,curtain,.32)
 B(14.72,-1.75,.80,.22,3.8,2.95,glassUpper,curtain,.44)
 // 露台深灰金属护栏
 B(9.7,-4.45,4.68,10.1,.14,.92,metalMid,screenWall)
 B(14.75,-1.75,4.68,.14,5.4,.92,metalMid,screenWall)
 B(9.7,-4.45,5.60,10.2,.18,.10,metalDark,cornice)
 B(14.75,-1.75,5.60,.18,5.5,.10,metalDark,cornice)
 for(let px of [4.8,9.7,14.75])B(px,-4.45,4.68,.16,.16,1.02,metalDark)

 // 2. 南立面 (+Z)：高红竖墙、白三角深槽、通高/底层玻璃幕墙与右下绿色雨篷

 // 顶部贯通白色水平挑檐与暗影槽 (x-30.6..+30.7, 最高y22.65)
 B(.05,20.025,20.65,61.3,.95,.35,metalDark,cornice)
 B(.05,20.06,21.00,61.4,1.02,1.45,whiteTrim,cornice)
 B(.05,20.08,22.45,61.5,1.08,.20,roofCoping,roof)

 // 西南角红砖实墙柱 (x-30.6..-28.8, 接西侧红框z19.55无重叠)
 B(-29.70,20.025,0,1.80,.95,20.65,redWall,fired)

 // 4道全高明红竖墙（左半段落地 + 最东端落地，挑出至z20.50）
 for(let [x0,x1] of [[-25.8,-22.9],[-20.1,-16.9],[-14.1,-10.8],[27.1,30.7]]){
  B((x0+x1)*.5,19.90,0,x1-x0,1.20,20.65,redWall,fired)
 }
 // 5道上部明红竖墙（中右段二层以上出挑于底层大玻璃幕墙之上，y8.95..20.65）
 for(let [x0,x1] of [[-7.2,-4.0],[-1.2,2.2],[5.0,8.4],[12.0,15.2],[18.0,21.2]]){
  B((x0+x1)*.5,19.90,8.95,x1-x0,1.20,11.70,redWall,fired)
 }
 // 上部红墙出挑底面暗影梁与3根后退深灰结构柱（入口留空不挡路）
 B(8.15,19.92,8.70,37.9,1.16,.25,metalDark,cornice)
 for(let cx of [-5.6,6.7,19.6])B(cx,19.86,0,.52,.52,8.70,metalDark,stone)

 // 4道白三角深槽（与实拍南立面韵律呼应）
 whiteWedge(-28.8,-25.8,.55,20.65,19.55,20.50,true)
 whiteWedge(-10.8,-7.2,8.95,20.65,19.32,20.50,false)
 whiteWedge(8.4,12.0,8.95,20.65,19.32,20.50,true)
 whiteWedge(24.0,27.1,8.95,20.65,19.32,20.50,false)

 // 左侧2条通高墨绿深灰玻璃幕墙 (y0.55..20.65)
 const fullGlassBays=[[-22.9,-20.1,.34],[-16.9,-14.1,.58]]
 for(let [x0,x1,v0] of fullGlassBays){
  let cx=(x0+x1)*.5,bw=x1-x0
  B(cx,19.46,.55,bw,.26,20.10,glassTeal,curtain,v0)
  for(let y of [4.9,9.0,13.2,17.0])B(cx,19.64,y,bw,.18,.26,metalDark)
 }
 // 中右4条上部墨绿玻璃幕墙 (y8.95..20.65，与底层通透幕墙上下贯通)
 const upperGlassBays=[[-4.0,-1.2,.28],[2.2,5.0,.62],[15.2,18.0,.46],[21.2,24.0,.38]]
 for(let [x0,x1,v0] of upperGlassBays){
  let cx=(x0+x1)*.5,bw=x1-x0
  B(cx,19.46,8.95,bw,.26,11.70,glassUpper,curtain,v0)
  for(let y of [13.0,16.9])B(cx,19.64,y,bw,.18,.26,metalDark)
 }

 // 中右下段两层连续墨绿深灰玻璃幕墙大厅 (x-10.8..+27.1, y0.18..8.70)
 for(let i=0;i<4;i++){
  let gx=-10.8+(i+.5)*9.475
  if(i===2){
   B(gx,19.46,4.032,9.44,.26,4.668,glassTeal,curtain,.62)
   for(const [a,b]of [[gx-4.72,13.439],[16.961,gx+4.72]])B((a+b)*.5,19.46,.18,b-a,.26,3.852,glassTeal,curtain,.62)
  }else B(gx,19.46,.18,9.44,.26,8.52,glassTeal,curtain,.32+((i*3)%4)*.15)
 }
 // 底层幕墙横竖深灰铝框
 for(let y of [4.32,8.48])B(8.15,19.66,y,37.9,.20,.22,metalDark)
 for(let i=0;i<=8;i++)B(-10.8+i*4.737,19.66,.18,.18,.22,8.52,metalDark)
 // 绿色雨篷下的门框和内开的扇页，与门厅同一条中线。
 B(15.2,19.697,3.984,6.42,.268,.193,aluLight)
 for(let s of duo){
  for(let u of [1.726,3.022])B(15.2+s*u,19.711,.159,.165,.248,3.857,aluLight)
  B(15.2+s*1.608,18.623,.561,.097,1.644,3.386,glassUpper,curtain,.431)
  B(15.2+s*1.601,17.831,.561,.14,.117,3.385,aluLight)
  B(15.2+s*1.493,18.128,1.601,.079,.077,.953,aluLight)
  for(let y of [1.64,2.51])B(15.2+s*1.563,18.124,y,.214,.077,.069,metalDark)
 }
 B(16.2,20.12,0,21.8,1.60,.18,0xc9c4b8,stone)
 B(15.2,19.841,.18,6.13,1.046,.164,0xb0b8b6,stone)
 B(15.2,19.544,.344,5.94,.566,.219,0xd0d2ce,stone)
 B(15.2,19.661,.556,3.592,.089,.019,0x778484)
 // 右下角绿色玻璃雨篷 (x+5.5..+27.1, z+19.46..+20.92, y4.18..4.52)
 B(16.30,20.84,4.18,21.6,.16,.34,canopyFrame,cornice)
 B(16.30,19.54,4.18,21.6,.16,.34,canopyFrame,cornice)
 for(let sx of [5.58,27.02])B(sx,20.19,4.18,.16,1.30,.34,canopyFrame,cornice)
 for(let i=0;i<4;i++){
  let px=5.66+(i+.5)*5.32
  B(px,20.19,4.36,5.18,1.16,.12,canopyGlass,pane,.28)
 }
 for(let i=0;i<5;i++){
  let rx=5.66+i*5.32
  B(rx,20.19,4.22,.14,1.22,.22,canopyFrame)
 }
 // 雨篷上方拉杆锚件与底部暖色筒灯
 for(let tx of [7.8,13.5,19.2,24.8]){
  B(tx,20.10,4.52,.10,.96,.10,metalMid)
  B(tx,19.65,4.62,.12,.22,.85,metalMid)
  B(tx,20.22,4.17,.46,.481,.204,canopyFrame)
  B(tx,20.22,4.12,.38,.38,.06,0xfff0cc,bulb,.85)
 }

 // 3. 西立面 (-X)：at(-30.6, 0, -H) -> 左(北)白框双挑廊 + 右(南)红框深凹T形窗

 at(-30.6,0,-H,()=>{
  // --- 3A. 左侧（北）白框体块 (lx -20.4..-0.5, 宽19.9, 高24.38, 深凹3.1) ---
  // 外白框：顶梁、压顶、右侧宽竖柱（含馆名）、左侧端柱
  B(-10.45,-1.55,21.80,19.9,3.10,2.35,whiteTrim,stone)
  B(-10.45,-1.55,24.15,20.0,3.16,.23,roofCoping,roof)
  B(-2.30,-1.55,0,3.60,3.10,21.80,whiteTrim,stone)
  B(-19.60,-1.55,0,1.60,3.10,21.80,whiteTrim,stone)
  // 白柱石材分缝线与竖向书法馆名「公共体育馆」
  for(let sy of [5.4,11.2,16.5])B(-2.30,.02,sy,3.52,.04,.06,0xc0bdb4)
  lettering(-2.30,.04,15.60,'公共体育馆',7.40,1.24,0x494f55,true,false,true)

  // 三层、四层挑出白色外廊楼板与深灰穿孔护栏 (lx -18.8..-4.1)
  B(-11.45,-1.65,11.20,14.7,2.90,.62,whiteTrim,cornice)
  B(-11.45,-1.65,16.50,14.7,2.90,.62,whiteTrim,cornice)
  for(let by of [11.82,17.12]){
   B(-11.45,-.32,by,14.7,.12,1.12,metalMid,screenWall)
   B(-11.45,-.32,by+1.12,14.7,.16,.10,metalDark,cornice)
   for(let px of [-18.3,-14.9,-11.5,-8.0,-4.6])B(px,-.32,by,.12,.14,1.18,metalDark)
  }
  // 廊板下方筒灯
  for(let dx of [-15.2,-11.5,-7.8])B(dx,-1.15,11.14,.38,.38,.06,0xfff2d2,bulb,.8)

  // 三四层后退廊内右半双开间深灰框窗 (lx -11.2..-4.5, 对齐照片)
  for(let [fy,v0] of [[11.85,.42],[17.15,.26]]){
   B(-9.45,-2.98,fy,2.85,.24,3.95,glassDeep,curtain,v0)
   B(-6.10,-2.98,fy,2.85,.24,3.95,glassDeep,curtain,v0+.18)
   B(-7.78,-2.86,fy,.38,.28,4.05,whiteTrim,stone)
   B(-7.78,-2.84,fy+2.25,6.40,.16,.16,metalDark)
  }

  // 25:30–25:43 公体楼西门。左侧实砖墙有窄长的绿玻窗，玻璃门贴蓝色腰线，门口装水机。
  B(-15.05,-2.94,.55,7.50,.30,10.65,redDeep,fired)
  for(let u of [-17.86,-16.253,-14.646,-13.039]){
   B(u,-2.764,1.518,.925,.101,2.14,0x3f5a57,121,.179)
   B(u,-2.687,1.454,1.023,.264,.102,0x793f36,fired)
   for(let k of duo)B(u+k*.487,-2.678,1.519,.072,.261,2.249,0x965440,fired)
   B(u,-2.677,3.655,1.024,.277,.114,redDeep,fired)
   for(let t=-2;t<=2;t++)B(u+t*.159,-2.632,1.541,.027,.022,1.154,0x324847,6)
  }
  B(-7.70,-2.92,3.828,7.20,.28,7.372,0x476463,121,.647)
  for(let y of [3.752,6.415,8.85])B(-7.7,-2.74,y,7.2,.18,.141,metalDark)
  for(let u of [-9.5,-7.7,-5.9])B(u,-2.74,3.776,.131,.151,7.43,metalDark)
  B(-7.706,-2.72,.557,7.183,.091,3.213,0x384d50,121,.289)
  for(let x of [-11.211,-9.897,-5.418,-4.178])B(x,-2.613,.552,.096,.172,3.216,metalDark)
  for(let u of [-9.334,-8.214,-7.094,-5.974]){
   B(u,-2.584,.577,1.113,.084,3.081,0x3b5053,121,.257)
   for(let s of duo){
    B(u+s*.525,-2.542,.58,.047,.071,3.131,aluLight,6)
    B(u,-2.542,2.125+1.526*s,1.104,.075,.086,aluLight,6)
   }
   const side=u<-8.78||u>-7.42&&u<-6.56?1:-1
   B(u+side*.464,-2.413,1.415,.028,.042,.814,0xc6beb2,6)
   for(let y of [1.47,2.165])B(u+side*.464,-2.481,y,.041,.128,.033,0xbfb5a9,6)
   B(u,-2.482,2.213,1.079,.049,.196,0x177faf,6)
   B(u-.448,-2.447,2.232,.108,.023,.144,0xe3eae8,6)
   lettering(u+.054,-2.443,2.314,'苏州大学场馆管理中心',.829,.102,0xf0f6ef)
  }
  for(let [z,d,h,c] of [[-1.603,1.853,.574,0xc1b9ac],[-.478,.389,.401,0xbab4aa],[-.082,.401,.242,0xb8b4a8]]){
   B(-7.69,z,.012,7.038,d,h-.012,c,stone)
   B(-7.69,z+d*.5-.057,h-.032,7.031,.059,.037,0xa29c93,6)
  }
  for(let u of [-9.037,-6.227])B(u,-2.06,.575,1.213,.745,.024,0x854e44,6)
  // 售水机窄长的供水口、竖向付费屏和蓝色机身提示。玻璃门外留出一整块平地。
  at(-10.624,-1.972,0,()=>{
   B(0,0,.539,1.248,.993,.157,0x4c5458,6)
   B(0,0,.69,1.332,1.069,2.274,0xeeeeea,6)
   B(0,.533,.873,1.246,.035,.169,0x3494ac,6)
   B(-.173,.539,1.34,.861,.051,1.103,0x93887e,6)
   B(-.185,.589,2.461,.837,.066,.358,0x1f3746,6)
   B(.4,.565,1.678,.331,.062,1.11,0x428dbc,6)
   B(.324,.619,2.164,.17,.059,.405,0x253749,6)
   for(let i=0;i<4;i++){
    B(-.157,.609,1.341+i*.259,.876,.112,.067,0xc9c8b7,6)
    for(let j=0;j<6;j++)B(-.518+j*.143,.653,1.401+i*.259,.058,.034,.072,0x77746b,6)
   }
  })
  B(-14.955,-.964,.008,7.295,3.31,.127,0xa2957b,12)
  for(let i=0;i<5;i++)B(-12.276+.329*sin(i*2.18),-.638+.321*cos(i*2.18),.141,.387,.298,.181+i*.056,0xb5a68c,stone,0,i*.87)
  B(-13.167,-1.056,.143,.059,.061,2.083,0x746459,6)
  B(-11.833,-1.056,.143,.059,.061,2.083,0x746459,6)
  B(-12.5,-1.056,2.14,1.415,.072,.046,0x756354,6)

  // --- 3B. 右侧（南）红框深凹体块 (lx -0.5..+19.55, 宽20.05, 高22.65, 深凹4.2) ---
  // 外红砖巨框（与南立面z19.55齐平无重叠）
  B(9.525,-2.10,0,20.05,4.20,8.80,redWall,fired)
  B(9.525,-2.10,19.50,20.05,4.20,2.05,redWall,fired)
  B(9.525,-.325,21.55,20.05,.65,.90,whiteTrim,cornice)
  B(9.525,-.325,22.45,20.10,.70,.20,roofCoping,roof)
  B(.75,-2.10,8.80,2.50,4.20,10.70,redWall,fired)
  B(18.475,-2.10,8.80,2.15,4.20,10.70,redWall,fired)
  // 深凹腔内底台、白色天花及4道白色外露顶肋梁
  B(9.70,-2.10,8.76,15.40,4.10,.18,redDark,cornice)
  B(9.70,-2.10,19.32,15.40,4.10,.18,whiteShade,cornice)
  for(let rx of [4.6,7.8,11.0,14.2])B(rx,-2.10,18.90,.42,3.96,.42,whiteTrim,cornice)
  // 红墙底缘空调外机（严控在x>=-30.96内）
  for(let ax of [6.5,14.8,17.2])B(ax,.18,.45,1.25,.36,.86,0xe8e5db,condenser)

  // 深凹后墙 (lx +2.0..+17.4, y 8.94..19.32, lz -4.12)：暗绿幕墙背衬 + 左侧竖条与右侧T形几何窗
  B(9.70,-4.10,8.94,15.40,.20,10.38,glassDeep,curtain,.36)
  for(let ty of [11.6,14.3,17.0])B(9.70,-3.98,ty,15.40,.10,.14,metalDark)

  // 后墙左半：竖向白条、中段红砖横系与错落暗窗缝 (lx +2.0..+9.4)
  B(4.10,-3.84,14.45,2.00,.34,4.87,whiteTrim,stone)
  B(4.10,-3.84,13.65,2.00,.34,.80,redDeep,fired)
  B(4.10,-3.84,8.94,2.00,.34,4.71,whiteTrim,stone)
  B(7.30,-3.84,12.50,2.00,.34,6.82,whiteTrim,stone)
  B(6.90,-3.84,8.94,1.20,.34,3.56,whiteTrim,stone)

  // 后墙右半 (lx +9.5..+17.4)：鲜明T形几何深窗（上横窗 y15.5..17.5 + 中竖窗 lx12.5..14.4）
  B(13.45,-3.84,17.50,7.90,.34,1.82,whiteTrim,stone)
  B(9.78,-3.84,15.50,.56,.34,2.00,whiteTrim,stone)
  B(17.12,-3.84,15.50,.56,.34,2.00,whiteTrim,stone)
  // T形窗左下白-红-白几何墙块 (lx 9.5..12.5, y 8.94..15.50)
  B(10.22,-3.84,8.94,1.44,.34,6.56,whiteTrim,stone)
  B(11.12,-3.84,8.94,.36,.34,6.56,redDeep,fired)
  B(11.90,-3.84,8.94,1.20,.34,6.56,whiteTrim,stone)
  // T形窗右下白-红-白几何墙块 (lx 14.4..17.4, y 8.94..15.50)
  B(15.00,-3.84,8.94,1.20,.34,6.56,whiteTrim,stone)
  B(15.78,-3.84,8.94,.36,.34,6.56,redDeep,fired)
  B(16.68,-3.84,8.94,1.44,.34,6.56,whiteTrim,stone)
  // T形窗内缘深灰金属框线
  B(13.45,-3.90,17.44,6.85,.18,.14,metalDark)
  B(11.28,-3.90,15.46,2.48,.18,.14,metalDark)
  B(15.62,-3.90,15.46,2.48,.18,.14,metalDark)
  B(13.45,-3.90,8.94,.16,.18,8.52,metalDark)
 })

 // 4. 东立面 (+X)、北立面 (-Z) 及 L形内角立面

 // 东立面 (+X, x+30.7, z+1.0..+20.5)
 at(30.7,10.75,H,()=>{
  B(0,.08,21.00,19.5,.20,1.45,whiteTrim,cornice)
  B(0,.10,22.45,19.6,.24,.20,roofCoping,roof)
  for(let [bx,v0] of [[-5.4,.32],[0,.54],[5.4,.28]]){
   B(bx,.06,4.55,3.2,.16,16.10,glassUpper,curtain,v0)
  }
  for(let px of [-8.4,-2.7,2.7,8.4])B(px,.09,.55,2.2,.20,20.45,redWall,fired)
  for(let ty of [8.9,13.0,17.0])B(0,.12,ty,18.8,.16,.24,whiteTrim,cornice)
  // 东侧次入口与设备百叶
  B(-5.4,.06,.20,2.8,.18,3.45,glassDeep,curtain,.48)
  B(-5.4,.12,3.68,3.8,.22,.28,whiteTrim,cornice)
  B(5.4,.06,1.00,3.2,.18,2.60,metalMid,screenWall)
 })

 // 西北翼北立面 (-Z, z-20.4, x-30.6..+4.6，西北角保留白框完整包角)
 at(-13.0,-20.4,PI,()=>{
  B(0,.08,22.00,35.2,.18,2.15,whiteTrim,cornice)
  B(0,.10,24.15,35.3,.22,.23,roofCoping,roof)
  for(let ty of [8.80,13.20,17.60])B(0,.11,ty,35.2,.20,.26,whiteTrim,cornice)
  for(let i=0;i<4;i++){
   let rx=-8.0+i*7.1
   for(let j=0;j<3;j++){
    B(rx,.06,9.45+j*4.40,5.9,.16,3.05,glassUpper,sash,.22+((i*3+j*2)%5)*.14)
   }
  }
  // 东北端通高玻璃楼梯间
  B(-14.6,.07,8.69,3.6,.18,13.26,glassTeal,curtain,.64)
  for(let px of [-17.0,-11.6,-4.5,2.6,9.7,16.4])B(px,.09,8.80,.75,.20,13.20,whiteTrim,stone)
   // 公体楼北面 24:49–25:27。红砖柱之间是五对上下叠置的深窗。
   // 外墙东半白色门房的爬山虎沿管线攀升，在二楼窗下向西侧转折。
   const low=-8.375,span=4.571
   B(2.982,.16,.108,22.869,.237,8.686,0x864137,fired)
   for(let i=0;i<=5;i++){
    const x=low+i*span
    B(x,.507,.087,.619,1.051,8.95,0xa74a3e,fired)
    B(x,.527,.029,.667,1.111,.21,0x754039,fired)
   }
   for(let i=0;i<5;i++){
    const x=low+span*(i+.5)
    B(x,.517,.151,3.972,.519,.796,0x9d4537,fired)
    B(x,.465,.945,3.97,.554,.082,0x79483e,fired)
    B(x,.492,4.021,3.971,.936,.427,0xa55041,fired)
    B(x,.492,8.032,3.971,.923,.795,0x9d4537,fired)
    for(let y of [1.012,4.417]){
     B(x,.303,y,3.942,.097,y>4?3.643:3.02,0x385953,121,.218+i*.057)
     for(let s of duo)B(x+s*.915,.373,y,.081,.101,y>4?3.658:3.021,0x435856,6)
     B(x,.371,y+2.419,3.951,.099,.079,0x374c49,6)
     B(x,.358,y,3.958,.146,.087,0x4b5551,6)
    }
    if(i>=3)for(let j=-8;j<=8;j++)B(x+j*.211,.456,1.079,.023,.024,2.366,0x303f3c,6)
    B(x,.904,4.405,3.973,.082,.834,0x6f7978,screenWall)
    for(let j=-1;j<=1;j++)B(x+j*1.816,.93,4.376,.092,.099,.884,0x464f50,6)
    B(x,.915,5.194,3.994,.112,.094,0x45494b,6)
    if(i===3||i===4)for(let s of i===3?duo:[0]){
     const u=x+s*.782
     B(u,.712,.822,1.483,.704,.15,0x855a50,fired)
     B(u,.764,.963,1.291,.567,.975,0xe4e1d4,condenser)
     for(let t of duo)B(u+t*.486,.65,.731,.064,.682,.115,0x756b63,6)
    }
   }
   B(14.066,.307,.112,.851,.675,8.736,0x924537,fired)
   const whiteRoom=0xd5cfc4
   B(-12.962,.594,.081,9.246,1.279,8.671,whiteRoom,stone)
   B(-12.96,1.139,4.249,9.307,.255,.209,0xc8c1b4,stone)
   B(-12.945,1.038,8.558,9.815,.915,.233,0xd9d5cc,cornice)
   for(let u of [-16.188,-10.434]){
    for(let y of [1.276,5.683]){
     B(u,1.242,y,1.426,.103,2.234,0x4c655e,121,.147)
     B(u,1.309,y+1.617,1.412,.094,.073,0x5c6862,6)
     B(u,1.31,y-.075,1.548,.216,.084,0xada997,6)
    }
   }
   B(-13.416,1.268,.414,2.417,.118,3.419,0x354845,121,.176)
   for(let j=-1;j<=1;j++)B(-13.416+j*1.147,1.363,.411,.081,.103,3.448,0xa8a99c,6)
   B(-13.416,1.368,3.351,2.433,.107,.092,0xaeafa4,6)
   for(let s of duo)B(-13.416+s*.149,1.429,1.454,.059,.071,.697,0x797d76,6)
   B(-13.416,1.776,3.866,3.075,1.157,.2,0xc4bdae,cornice)
   B(-13.416,2.014,.013,3.442,1.377,.392,0xc2bcb2,stone)
   B(-13.416,2.957,.019,3.513,.543,.232,0xb7b3a9,stone)
   B(-11.618,1.289,.199,.085,.092,6.317,0x8a8578,6)
   B(-9.494,1.493,.079,.14,.127,2.522,0x726955,6)
   B(-9.494,1.436,1.672,.505,.379,.888,0xa3a194,6)
   B(-9.494,1.646,1.784,.409,.086,.711,0x807d78,6)
   // 区分附着在立柱上的主枝、窗上披垂的枝梢和檐下薄薄的一层叶片。
   function ivy(x,z,h,b,k,r){
    const n=max(2,ceil(h/1.156))
    for(let i=0;i<n;i++){
     const a=k*3.195+i*2.141
     const u=x+.142*cos(a),v=z+.034*sin(a)
     B(u,v,b+h*i/n,r*(1+.331*sin(a)),.268,h/n+.133,0x89a978,65,.169+.18*cos(a))
     if(!mobile&&i%2===1)B(u+r*.316*sin(a*2),v+.119,b+h*i/n-.166,r*.472,.206,h/n*.581,0xb1c78f,65,.166-.069*sin(a))
    }
   }
   for(let [i,u]of [-17.135,-16.856,-9.165,-8.479,-3.82,5.349].entries())ivy(u,u<-8.6?1.308:1.092,8.736+.73*sin(i),.169,i,.771)
   for(let j=0;j<15;j++){
    const h=1.224+(j<10?1.384:2.138)*(.5+.5*sin(5.215*j))
    ivy(-16.701+j*1.067,j<=7?1.376:1.058,h,4.883-h*.618,j+11,1.184)
   }
   for(let j=0;j<9;j++)ivy(-17.137+j*.976,1.349,1.834+.714*cos(j),6.885,j+53,1.232)
 })

 // 东翼北立面 (-Z, z+1.0, x+4.6..+30.7，面向东北空院与露台)
 at(17.65,1.0,PI,()=>{
  B(0,.08,21.00,26.1,.18,1.45,whiteTrim,cornice)
  B(0,.10,22.45,26.2,.22,.20,roofCoping,roof)
  for(let ty of [8.9,13.0,17.0])B(0,.10,ty,26.1,.20,.24,whiteTrim,cornice)
  for(let i=0;i<3;i++){
   let rx=-8.3+i*8.3
   for(let j=0;j<3;j++){
    B(rx,.06,9.45+j*4.05,6.3,.16,2.85,glassUpper,curtain,.24+((i*2+j*3)%5)*.13)
   }
  }
  for(let px of [-12.35,-4.15,4.15,12.35])B(px,.09,.55,1.25,.20,20.45,redWall,fired)
  // 底层窗与二层通往露台的门窗
  B(7.85,.07,4.70,5.2,.16,3.45,glassTeal,curtain,.48)
  B(-2.2,.07,1.35,6.4,.16,3.20,glassDeep,sash,.35)
  B(-8.3,.07,1.35,5.0,.16,2.80,metalMid,screenWall)
 })

 // L形内角东向立面 (+X, x+4.6, z-20.4..+1.0)
 at(4.6,-9.70,H,()=>{
  B(0,.08,22.00,21.4,.18,2.15,whiteTrim,cornice)
  B(0,.10,24.15,21.5,.22,.23,roofCoping,roof)
  for(let ty of [8.80,13.20,17.60])B(0,.10,ty,21.4,.20,.26,whiteTrim,cornice)
  for(let j=0;j<3;j++){
   B(.4,.06,9.45+j*4.40,16.6,.16,2.95,glassUpper,sash,.26+j*.18)
  }
  for(let px of [-9.4,-3.2,3.2,9.4])B(px,.09,.55,.85,.20,21.45,whiteTrim,stone)
  // 二层通往东北露台的玻璃门与北段一层窗
  B(-7.7,.07,4.70,4.2,.16,3.45,glassTeal,curtain,.52)
  B(3.2,.07,1.35,8.0,.16,3.25,glassDeep,sash,.30)
 })

 // 5. 航拍浅色平屋顶、女儿墙压顶、屋面采光/设备凹井与机电设施 (总高<=24.52)

 // 西北高翼屋面女儿墙压顶 (y23.82..24.38)
 B(-11.45,-20.12,23.82,32.1,.56,.56,roofCoping,roof)
 B(-11.45,-.78,23.82,32.1,.56,.56,roofCoping,roof)
 B(4.32,-10.45,23.82,.56,18.9,.56,roofCoping,roof)

 // 西北翼屋面深灰采光/设备凹井（与航拍ref-120/gs16_6-3顶部矩形深槽对应）
 B(-12.2,-10.45,23.80,22.0,9.0,.12,0x454d54,roof)
 B(-12.2,-14.95,23.82,22.6,.52,.66,whiteTrim,roof)
 B(-12.2,-5.95,23.82,22.6,.52,.66,whiteTrim,roof)
 B(-23.2,-10.45,23.82,.52,8.6,.66,whiteTrim,roof)
 B(-1.2,-10.45,23.82,.52,8.6,.66,whiteTrim,roof)
 // 井内南半侧3组采光天窗条 + 北半侧4组低矮机电箱（错开布置无穿插）
 for(let i=0;i<3;i++){
  B(-19.2+i*7.0,-8.55,23.92,4.8,3.6,.28,0x586d78,curtain,.22+i*.12)
 }
 for(let ux of [-20.6,-14.8,-9.0,-3.6]){
  B(ux,-12.85,23.92,2.0,2.2,.56,0xbac0c2,cornice)
 }

 // 南主翼与东翼屋面女儿墙与浅色屋面构造肋
 B(17.65,1.28,22.34,26.1,.54,.32,roofCoping,roof)
 B(30.42,10.75,22.34,.54,18.4,.32,roofCoping,roof)
 B(-29.70,-.25,22.34,1.8,.50,.32,roofCoping,roof)
 for(let rx of [-22.0,-12.0,-2.0,8.0,24.0]){
  B(rx,10.5,22.34,.55,17.8,.12,0xdfe2e0,roof)
 }

 // 东翼低矮屋面机房百叶围挡与西侧屋面冷水机组 (顶高24.22 <= 24.6)
 B(16.8,10.4,22.34,10.6,6.4,1.72,whiteWall,stone)
 B(16.8,13.66,22.58,8.8,.14,1.24,metalMid,screenWall)
 B(16.8,7.14,22.58,8.8,.14,1.24,metalMid,screenWall)
 B(16.8,10.4,24.06,11.0,6.8,.16,roofLight,roof)
 for(let i=0;i<3;i++){
  let mx=-24.0+i*4.2
  B(mx,10.2,22.34,2.8,3.6,.98,0xc3c8c9,cornice)
  B(mx,10.2,23.32,2.4,3.2,.14,metalMid,roof)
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

 // A 楼沿西侧南北布置，底部挑空柱廊，以上十五排窗
 at(-58,-26.88,-H,()=>{
  const w=67,d=23,hw=w*.5,hd=d*.5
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

  // 长边朝星湖街。连续的窄窗由退后的玻璃、横向窗裙和竖向铝板围出。
  for(let side of duo)at(0,0,side>0?0:PI,()=>{
   const alum=0xded6c6,fin=0xeee9dc,low=podH+.21,span=upH-.62
   // 北端五开间 / 主体二十五开间。窗间的凹边压暗，避免远看整面变成玻璃。
   for(let [x,len,count] of [[-32.88,8.02,5],[-16.13,34.99,25]]){
    const step=len/count,mid=side*(x+len*.5)
    for(let j=0;j<upperFloors;j++){
     let y=podH+j*flH
     B(mid,hd-.624,y+.15,len,.28,flH-.19,0x364650,wall)
     B(mid,hd-.218,y+.047,len,.317,1.365,alum,wall)
     B(mid,hd-.272,y+1.388,len,.234,.121,0xb4a897,cornice)
     B(mid,hd-.205,y-.041,len,.363,.099,silverMid,cornice)
     for(let i=j%4;i<count;i+=4){
      let u=side*(x+(i+.44)*step)
      B(u,hd-.452,y+1.513,step*.509,.126,1.559,0x3d505d,pane,nv(i+1,j,9))
     }
    }
    for(let j=0;j<=count;j++){
     let u=side*(x+j*step)
     B(u,hd-.24,low,step*.389,.501,span,fin,wall)
     B(u+side*step*.196,hd-.133,low+.047,.091,.427,span-.081,0xc5bda9,cornice)
    }
   }
   // 两道跨层通透幕墙。南段包角，北段的白色横框只出现在下方。
   for(const [x,len,n,t] of [[-20.496,8.384,8,0],[25.946,13.642,14,1]]){
    let mid=side*x
    for(let j=0;j<upperFloors;j++){
     let y=podH+flH*j
     B(mid,hd-.411,y+.083,len,.264,flH-.097,t?0x79909e:0x4c6372,curtain,nv(j,side,11+t))
     B(mid,hd-.283,y+.034,len,.231,.122,0x94a0a5,wall)
    }
    for(let j=0;j<=n;j++){
     let xx=side*(x+len*(j/n-.5))
     B(xx,hd-.15,low,.136,.284,span,t?silverBright:silverMid,wall)
    }
    if(t)for(let j of [4,8,12])B(mid,hd-.185,podH+j*flH-.132,len,.305,.231,silverMain,cornice)
   }
   for(let j of [2,3])B(side*-20.496,hd-.019,podH+j*flH-.242,8.354,.302,1.572,podiumTrim,cornice)
   B(0,hd-.097,topY-.474,w-1.04,.303,.473,silverBright,cornice)
  })

  // 南北短山墙为玻璃幕墙，三道退凹阴影线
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
 at(-56,21.283,0,()=>{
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

 // 两栋楼与圆厅之间的低连廊
 for(let [u,v,w,d] of [[-57.531,10.079,13.825,8.481],[-39.67,20.836,23.667,9.618]]){
  cover(u,v,w,d)
  B(u,v,.041,w,d,4.667,0x283945,curtain,.62)
  B(u,v,2.103,w+.086,d+.151,.232,0x899192,cornice)
  B(u,v,4.709,w+.421,d+.406,.327,0x606b74,cornice)
  B(u,v,5.036,w+.532,d+.538,.273,0xd4d6d3,roof)
 }
 for(let [u,v,w,d] of [[-29.081,20.281,1.308,10.64],[-51.469,9.584,1.504,7.079]]){
  B(u,v,.048,w,d,5.295,0x3f5056,wall)
 }

 // B 楼在圆厅东侧，长边对着南边的马路
 at(3,22,-H,()=>{
  const w=20.24,d=63.2,hw=w*.5,hd=d*.5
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
  at(0,0,H,()=>podiumColonnade(d,hw,podH,11,false,true,7))
  at(0,0,-H,()=>podiumColonnade(d,hw,podH,11,false,false,8))

  // 上部6层结构内芯
  B(0,0,podH,w-1.3,d-1.3,upH,0x303e49,wall)

  // 南北长立面，玻璃集中在靠圆厅一端
  for(let side of duo)at(0,0,side>0?H:-H,()=>{
   const zG=hw-.44,zSp=hw-.26,zF=hw-.16
   const rDir=side>0?1:-1
   const rCenter=rDir*7.1,rLen=46.96
   for(let j=0;j<upF;j++){
    let fy=podH+j*flH
    // 蓝灰水平窗带
    for(let k of duo)B(rCenter+k*(rLen*.25),zG,fy+.20,rLen*.5-.05,.24,1.98,glassDark,curtain,nv(j*2+(k>0?1:0),side,61))
    // 宽银灰铝板层间实带
    B(rCenter,zSp,fy+2.18,rLen,.34,1.32,j===upF-1?silverBright:silverMain,cornice)
   }
   B(rDir*4.13,hw+.625,podH-.272,3.44,1.93,upH+.349,0xb4bdc1,stone)
   // 两段窗带上沿是褐色的嵌板
   for(let j of [1,3])B(rCenter,zSp+.16,podH+j*flH+2.68,rLen-1.6,.08,.24,0x665c5c,wall)

   // 分隔竖向银色立柱
   B(-rDir*16.7,zF,podH+.10,.68,.42,upH-.12,silverBright,cornice)

   // 端头竖格蓝灰幕墙翼
   const vCenter=-rDir*23.55,vLen=12.98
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
    for(let s of duo)B(s*4.619,hd-.36,sy,9.12,.26,sh,glassBlue,curtain,nv(i*2+(s>0?1:0),side,71))
   }
   for(let gy of segs.slice(0,2).map(([y,h])=>y+h)){
    B(0,hd-.54,gy,w-1.8,.38,.57,0x1e2a34,wall)
    B(0,hd-.14,gy+.42,w-1.4,.28,.16,silverBright,cornice)
    B(0,hd-.14,gy,w-1.4,.28,.14,silverMid,cornice)
   }
   for(let i=0;i<5;i++){
    let mx=-8+i*4
    B(mx,hd-.18,podH+.32,.26,.34,upH-.82,i%2?podiumTrim:silverBright,wall)
   }
  })

  cornerFolds(hw,hd,podH+.04,upH+parH-.04)
  flatParapet(w,d,topY,parH)
  roofPlant(-2.8,-5.4,topY+.22,10.2,8.4,1.76)
  roofPlant(4.6,6.8,topY+.22,6.4,5.4,1.32)
 })

 // 东侧独立楼
 at(61,17.39,0,()=>{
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

// 一期修缮的四栋宿舍。楼层、屋面与相邻未改造楼一致；入口属于中间的单层门厅。
// 独 204 向食堂一侧，按旧全景保留两处竖向梯廊和成对的宽窄凸窗。
// 修缮后的灰砖、窗框和栏杆参考公寓改造图，树冠遮住的下沿由同一列推定。
function northDiningBays(w,d,h,F){
 const white=0xf1f1ed,plaster=0xdfdfdb,trim=0xd5d8d6,stoneGrey=0x77787b
 const dark=0x464e54,glass=0x435e6d,alu=0xa1afb2
 at(0,-d*.5,PI,()=>{
  B(0,.229,h-.494,w-.961,.769,.428,white,cornice)
  B(0,.218,h-.597,w-1.244,.652,.109,0xbcbfbd,cornice)
  for(let s of duo){
   const u=s*9.081
   B(u,.083,.491,1.846,.254,h-.816,dark)
   for(let side of duo){
    B(u+side*1.113,.428,.082,.548,1.029,h+.191,white,stone)
    B(u+side*1.11,.939,.13,.603,.129,h+.152,plaster,stone)
   }
   B(u,.403,h-.298,2.832,1.262,.758,white,cornice)
   B(u,.493,h+.448,2.978,1.361,.111,trim,roof)
   B(s*16.402,.194,.211,.363,.532,h+.088,plaster,stone)
   B(s*18.218,.086,.267,2.132,.263,h-.269,0xd6dad9,stone)
   B(s*17.922,.309,.218,.124,.147,h-.324,0x8c9b9f)
   for(let j=0;j<6;j++){
    const y=.44+j*F,v=.272+((31+j*11+8*s)%17)*.023
    // 梯廊向里退一段，外面三道细杆；顶层留通高空隙。
    B(u,.177,y+.216,1.608,.161,F-.431,0x466170,curtain,.245+v*.3)
    B(u,.624,y-.169,1.894,.956,.232,white,cornice)
    for(let k=0;k<4;k++)B(u,.921,y+.188+k*.326,1.838,.089,.069,alu)
    for(let k of [-1,0,1])B(u+k*.753,.907,y-.025,.069,.096,1.235,alu)
    // 东西两组凸窗，各有一宽一窄；靠山墙再补一扇后退小窗。
    for(let [x,L,R] of [[12.426,3.216,.783],[6.437,2.356,.694],[15.253,1.357,.463]]){
     const m=s*x
     B(m,R*.441,y+.598,L+.128,R+.138,2.063,j?white:trim,stone)
     B(m,R-.081,y+.701,L-.105,.311,1.843,dark)
     B(m,R+.083,y+.788,L-.267,.119,1.714,glass,sash,v)
     B(m,R+.117,y+.692,.073,.083,1.893,alu)
     B(m,R*.549,y+.514,L+.249,R+.144,.161,trim,cornice)
     B(m,R*.542,y+2.614,L+.221,R+.157,.107,white,cornice)
     if(x===12.426)for(let t of duo)B(m+t*1.629,.465,y+.838,.077,.515,1.618,glass,pane,v)
    }
    for(let x of [1.309,3.096,18.509]){
     let end=x>15
     B(s*x,end?.195:.071,y+.786,end?.897:1.059,.123,1.684,dark)
     B(s*x,end?.267:.153,y+.858,end?.718:.859,.103,1.54,glass,sash,v+.087)
     B(s*x,end?.245:.182,y+.689,end?.936:1.157,.388,.127,plaster,cornice)
    }
    B(s*4.115,.025,y-.127,7.093,.133,.086,trim,cornice)
    if(j===0||j===5)continue
    if((j+(s>0?0:1))%2)B(s*17.349,.474,y+.207,.932,.651,.602,0xf0efeb,condenser)
   }
  }
  B(0,.067,3.426,w-.416,.234,.176,white,cornice)
  B(0,.025,.032,w-.419,.203,.346,stoneGrey,fired)
 })
}
function diningShortEnd(s,d,h,F){
 const ash=0x74767a,trim=0xe9e9e6,steel=0x808b91
 B(0,-.118,.071,d+.018,.394,h+.054,ash,fired)
 for(let j=1;j<7;j++){
  const y=.341+j*F
  B(0,.117,y,d+.061,.154,.143,trim,cornice)
  if(j===6)continue
  B(s*(d*.5-.175),.097,y+.143,.251,.137,1.593,0x3a505e,pane,.238+j*.082)
 }
 B(0,-.155,h+.111,d+.034,.364,1.022,0x76787b,fired)
 B(0,-.162,h+1.11,d+.152,.429,.126,trim,roof)
 B(0,.048,.116,d-.076,.183,.359,0x555c61,fired)
 if(s>0){
  // 绿篱后方是突出山墙的薄金属雨棚；斜撑向内回到墙面。
  B(.357,.818,7.061,9.611,1.684,.093,0x7c9197,pane,.387)
  for(let q of [.017,1.679])B(.362,q,6.974,9.721,.122,.129,0x4c5b60)
  for(let j=0;j<11;j++){
   let u=-4.347+j*.949
   B(u,.856,6.891,.104,1.74,.152,steel)
   if(j%2)continue
   overheadBar(u,1.478,6.942,u,.121,6.249,.071,0x646e73)
  }
 }else{
  // 临水一侧的屋面窄架和露台，沿白色压顶退进。
  for(let t of duo){
   B(t*3.546,.121,2.799,.154,.142,15.221,0x8d9494)
   B(t*3.535,.166,.151,.286,.363,2.881,0x717a7c)
  }
  dushuClimber(-.239,.174,6.879,2.23,.882)
 }
}
function renovatedHall(w,d,f,no,courtEnd){
 const n=Number(no),east=n<200,hw=w*.5,hd=d*.5
 const white=0xf2f2eb,grey=0xd9dcd8,dark=0x5b6064,glass=0x3b5a69
 const F=3.173,h=.44+F*f
 cover(0,0,w,d)
 B(0,-.88,0,w-.285,d-1.76,3.469,dark,fired)
 B(0,-.88,3.467,w-.285,d-1.76,h-3.468,0xf1f2ed,stone)
 renovatedBalconies(w,d,n,n===204,courtEnd)
 const bw=east?3.264:3.442
 // 北区短楼的四列凸窗在食堂前的全景里可见。沿街楼则采用退后的长窗和白色方柱。
 if(n===204)northDiningBays(w,d,h,F)
 else at(0,-hd,PI,()=>{
  for(let j=0;j<f;j++){
   const y=.44+j*F
   const panels=east?[-17.282,-5.791,5.791,17.282]:[-14.76,-4.979,4.979,14.76]
   for(let x of panels){
    const v=.125+((n+round(3*abs(x))+j*7)%23)*.033
    B(x,.16,y+.691,bw,.449,1.956,j?white:grey,cornice)
    B(x,.409,y+.82,bw-.261,.132,1.701,glass,sash,v)
    if(j>0&&((round(x)+j+n)%3===0))B(x-1.49,.403,y+.265,.796,.628,.478,0xf6f6eb,condenser)
   }
   for(let x of east?[-20.226,-8.84,0,8.84,20.226]:[-17.965,-11.733,-8.074,8.074,11.733,17.965]){
    B(x,.035,y+.768,1.104,.144,1.644,glass,sash,.284+j*.084)
   }
   B(0,.052,y-.169,w-.334,.154,.175,white,6)
  }
  for(let x of east?[-11.746,11.746]:[0]){
   B(x,.049,.546,2.121,.159,h-.863,0x52646f,curtain,.586)
   for(let s of duo)B(x+s*1.128,.183,.23,.305,.478,h-.283,grey,stone)
   for(let j=1;j<=5;j++){
    B(x,.274,j*F+.235,2.306,.293,.205,white,6)
    B(x,.351,j*F+.437,1.992,.053,.978,0x717d82,25)
    B(x,.339,j*F+1.401,2.053,.101,.07,0x71777d)
   }
  }
 })
 B(0,0,h-.182,w+.518,d+.597,.399,white,cornice)
 if(east){
  const dir=galleryNorth(n)?-1:1
  at(dir*hw,0,dir*H,()=>songtaoEnd(n,d,h,F+.44,F,true))
  at(-dir*hw,0,-dir*H,()=>diningDormEnd(d,h,F+.44,F,true))
  songtaoRoof(w,d,h+.212,0x62686c)
 }else{
  for(let s of duo)at(s*hw,0,s*H,()=>{
   if(n===204)return diningShortEnd(s,d,h,F)
   B(0,-.101,.037,d+.016,.392,h+.052,0x717574,fired)
   B(s*(hd-.984),.108,.547,.874,.124,h-.899,0x445b66,curtain,.354)
   for(let j=1;j<=f;j++)B(0,.117,j*F+.255,d+.128,.173,.204,white,6)
   B(0,-.161,h+.212,d+.033,.347,.825,0x757675,fired)
   B(0,-.161,h+1.029,d+.153,.442,.152,white,roof)
  })
  B(0,0,h+.216,w-.365,d-.365,.132,0x8d9395,roof)
  lakeDormRoof(w,d,h+.222,true,white,white,0x60656b)
 }
}
// 手绘图保留靠水的三对旧楼。靠北两个院落能从航拍见到成片树冠，
// 内院的砖缝、排水条、树下小灌木按比例估排，未在巷口添加围墙。
function westDormGarden(top,gap,wall){
 const saved=seed,short=top===209
 const x0=short?-23.472:-28.743,x1=wall-.08,w=x1-x0,c=(x0+x1)/2
 const pad=(x,z,width,depth,color,r=0)=>rect(...dot(x,z),width,depth,color,A,r)
 reserve(...dot(c,0),w+1.924,gap+.104,A)
 pad(c,0,w,3.853,'#999486',.17)
 pad(c,0,w,3.547,'#cec5b1',.138)
 pad(x1-3.464,0,6.839,5.414,'#c0baad',.21)
 pad(c,-gap/2+.673,w,1.253,'#bbb9a7',.126)
 for(let j=1;j<floor(w/1.594);j++){
  const x=x0+j*1.594
  pad(x,0,.092,3.529,'#b5ad99')
 }
 for(let s of duo){
  const z=s*1.945
  pad(c-3.397,z,w-6.967,.224,'#6b7374')
  B(c-3.437,z+.172*s,.012,w-7.046,.186,.162,0xa6a59d,stone)
  for(let i=1;i*3.911<w-7.232;i++)pad(x1-6.992-i*3.911,z,.106,.217,'#b8b2a0')
 }
 // 院内朝阳的灰砖矮墙有宽窗，留出靠墙的窄道。靠西水边的大树在窗外。
 const line=short?[-20.901,-13.186,-6.755]:[-26.054,-19.448,-12.603,-5.223,2.894,8.991]
 for(let [j,x] of line.entries()){
  const z=-gap*.5+2.973+.238*sin(j*1.358)
  const h=9.847+.856*cos(j*2.433+top)
  tree(x,z,h,.353+.043*(j%3),{trunk:.539,crown:short?.763:.671})
  B(x,z,.018,.518,.506,1.176,0xe4dfcf,6)
  if(j+1<line.length){
   const end=line[j+1]-.917
   hedge(x+.963,z-.169,end,z-.167,.802,.659,[0x557f44,0x659047,0x4e7740][j%3])
  }
 }
 for(let j=0;j<(short?2:5);j++){
  const x=(short?-14.446:-24.275)+j*6.146,z=gap*.5-4.279
  if(gap>14&&j%2===0){
   tree(x,z,7.962,.417,{trunk:.541,crown:.584,lime:1.106})
  }
  // 矮窗的砖基外空出窄绿带，靠窗的一边不盖过下缘。
  const zz=gap*.5-3.052
  for(let k=0;k<3;k++)bush(x+.871+k*1.105,zz,.891+.248*abs(sin(j+k)),k===0?0x4e7f40:0x658441)
 }
 // 门厅两旁架空处可见自行车。车把朝向中路，楼柱之间保留净宽。
 const xpark=short?10.696:19.946,sp=short?-1:1
 for(let j=0;j<3;j++){
  at(xpark+j*1.043,sp*(gap*.5+3.175),H+sp*(.172-j*.219),()=>parkedCycle(0,0,0,[0x718285,0x345059,0x50869b][j],j===1),.185)
 }
 seed=saved
}

function dushuDormLane(){
 const prev=seed
 // 食堂口全景。树干下段刷白，灰石路缘到门厅铺装处收头。
 const treeLine=(x,z,h,crown,t=.337)=>{
  const before=treeCount
  tree(x,z,h,t,{trunk:.506,crown,lime:1.22})
  if(before===treeCount)return
  reserve(x,z,4.324,4.241)
 }
 const bounds=[
  [-1,-298.6,-280.4],[-1,-267.751,-251.032],[-1,-239.653,-220.162],[-1,-207.757,-188.446],
  [ 1,-298.6,-272.636],[1,-260.811,-251.032],[1,-239.653,-211.554],[1,-199.832,-188.446],
  [-1,-98.317,-81.885],[-1,-71.611,-59.028],[-1,-47.315,-27.573],
  [ 1,-111.981,-99.705],[1,-88.474,-81.937],[1,-71.611,-49.133],[1,-37.521,-29.714]
 ]
 for(let [s,z0,z1] of bounds){
  const x=280+s*4.768,d=z1-z0,m=.5*(z0+z1)
  B(x,m,.007,.318,d,.219,0x9c9b93,stone)
  B(x,m,.218,.324,d+.056,.06,0xbfbcb3,cornice)
  rect(x+s*1.292,m,2.29,d-.137,'#92ab62',0,.258)
  const n=max(1,round(d/7.344))
  for(let j=0;j<n;j++){
   const z=lerp(z0,z1,(j+.5)/n),h=8.338+.733*sin(j+z0)
   treeLine(x+s*(1.027+.162*cos(z1+j)),z,h,.701,.203+.137*(j%3))
   if(j===n-1)continue
   bush(x+s*1.133,z+2.187,1.292,0x678947)
  }
 }
 for(let [s,z] of [[-1,-252.548],[1,-230.831],[-1,-198.103],[-1,-112.911],[1,-84.528],[-1,-61.913],[1,-31.188]]){
  const x=280+s*4.976,ink=0x353f40
  B(x,z,.026,.431,.421,.499,0x4a5253,6)
  B(x,z,.367,.193,.192,5.492,ink,6)
  B(x-s*.938,z,5.556,1.878,.126,.148,ink,6)
  B(x-s*1.789,z,5.267,.082,.092,.35,ink,6)
  B(x-s*1.789,z,5.093,.342,.326,.249,0xe2e2d6,6)
  B(x-s*1.789,z,4.962,.226,.241,.149,ink,6)
 }
 // 独墅湖航拍约二十秒处，北排楼的西面是密树，向南到水公园东边也有一条树列。留出楼间的路。
 for(let [x,z] of [[213.374,-292.965],[211.567,-285.433],[212.135,-267.369],[213.038,-256.679],
  [210.96,-235.654],[211.461,-227.211],[211.818,-202.364],[211.034,-194.282],[210.954,-113.244],
  [211.857,-91.687],[210.726,-64.317],[210.363,-55.885],[213.257,-36.529],[211.457,-26.765]]){
  treeLine(x,z,11.47+1.826*cos(z*1.342),.826,.317+.147*abs(cos(z)))
 }
 // 楼南与水渠之间的绿地，近第二食堂的一列让出路口。
 for(let j=0;j<7;j++){
  const x=220.711+j*7.691
  treeLine(x,-21.199-j*1.137,9.762+1.351*cos(j),.785,.311+j*.063)
  if(j!==2&&j!==3)treeLine(x+.492,-187.783+.28*sin(j),9.337+.794*cos(1.598*j),.886,.415+.253*cos(j))
  treeLine(x-1.113,-298.497+.626*sin(j),9.21+.873*cos(j),.826,.267+.312*abs(cos(j)))
  treeLine(x+.157,-251.915+.665*cos(j),9.917+.811*sin(j),.778,.382+.136*cos(j))
  treeLine(x+.773,-237.982+.674*sin(j),8.877+.834*cos(j),.711,.315+.187*sin(j))
 }
 seed=prev
}


// 两组相向门厅。只展开共用的公共部分，向两侧宿舍的房门收在端墙里面。
function dushuDiningLobby(w,d,newHall){
 const hw=w*.5,hz=d*.5,f=newHall?.48:.332,y=newHall?4.253:3.818
 const white=0xf2f1eb,trim=0xe3e3da,concrete=0xc7c7c3,grey=0x70767b
 const frame=0x66747a,dark=0x39474f,glass=0x48606c,iron=0x8d969b
 const steel=0xc4cbcd,wood=0xab7b4c,stoneFloor=0xd2cec2
 const opening=newHall?4.542:3.719,half=opening*.5
 cover(0,0,w,d)
 if(newHall)cover(0,hz+1.15,w-.08,2.3,0,.72)
 B(0,-.047,.023,w,d-.099,f-.023,0x94999a,stone)
 B(0,-.021,f-.107,w-.042,d-.051,.119,stoneFloor,stone)
 B(0,0,y,w,d,.294,white,cornice)
 B(0,-.014,y+.276,w-.332,d-.433,.122,0x81888a,roof)
 for(let s of duo){
  B(s*(hw-.089),0,f,.178,d-.319,y-f,trim,stone)
  B(s*(hw-.224),0,f,.171,d-.516,.281,0x848d8d,stone)
  B(s*(hw-.123),-.12,y+.194,.244,d-.503,.299,white,cornice)
  B(s*(hw-.123),-.133,y+.481,.279,d-.462,.068,concrete,roof)
 }
 // 内院端门扇打开。可从一食堂侧穿到院内，再绕东边的步道回来。
 function leaves(a){
  for(let side of duo){
   const x=side*a
   B(x,-.041,f,.117,.218,y-f,frame)
   B(x,-.738,f+.063,.107,1.427,2.971,glass,curtain,newHall?.624:.312)
   B(x,-.741,f+.059,.142,1.455,.096,frame)
   B(x,-.721,f+2.989,.142,1.452,.118,frame)
   B(x,-1.398,f+.061,.146,.113,3.038,frame)
   B(x,-.734,f+1.437,.134,1.428,.128,newHall?0xa6a9a7:steel)
   for(let a of [1.111,1.753])B(x-side*.128,-1.182,f+a,.266,.081,.068,steel)
   B(x-side*.254,-1.182,f+1.043,.07,.071,.834,steel)
  }
 }
 for(let s of duo)at(0,s*(hz-.193),s>0?0:PI,()=>{
  const front=s>0,wing=hw-half
  leaves(half-.166)
  B(0,.061,f+3.188,opening+.147,.265,.161,frame)
  for(let side of duo){
   const x=side*(half+wing*.5)
   B(side*(half+.091),-.072,f,.357,.449,y-f,white,stone)
   B(x,-.093,f,wing,.23,y-f,glass,curtain,front?.636:.362)
   B(x,-.071,f,wing,.323,.438,concrete,stone)
   B(x,.109,f+.439,wing+.025,.218,.144,white,cornice)
   B(x,.051,f+2.616,wing,.116,.134,steel)
   B(x,.177,f+2.731,wing,.159,.754,0x719196,pane,.384)
   for(let j=-1;j<=1;j++)B(x+j*wing*.313,.064,f+.489,.066,.11,y-f-.511,steel)
   if(front&&newHall){
    for(let j=0;j<8;j++)B(x+(j-3.5)*wing*.107,.274,f+.526,.055,.083,.766,iron)
    B(x,.281,f+1.259,wing-.094,.119,.073,steel)
   }
  }
  for(let j=0;j<3;j++)B(0,.457+j*.519,.012,opening+1.324+j*.137,.641,f*(3-j)/3,0xc2bdb3,stone)
  if(!front){
   B(0,.112,f+3.312,opening+.117,.279,y-f-3.273,trim,stone)
   B(0,.628,y-.153,opening+.801,1.466,.194,grey,cornice)
   B(0,.664,y+.027,opening+.916,1.476,.096,0xa6b0ae,roof)
   return
  }
  if(newHall){
   // 参考修缮留影中的六格深红隔扇。未核实本门楣的字，不套用别栋题字。
   const grille=0x523335,span=opening-.11,sw=span/6,mid=f+3.505
   B(0,.048,mid-.264,span,.132,.557,0x978685)
   for(let i=-3;i<=3;i++)B(sw*i,.112,mid-.278,.047,.074,.569,grille)
   for(let k of duo)B(0,.133,mid+k*.25,span,.084,.061,grille)
   for(let j=-3;j<3;j++){
    const x=(j+.5)*sw
    for(let s of duo)for(let t of duo)overheadBar(x,.191,mid+.229*s,x+t*sw*.421,.191,mid,.052,grille)
    B(x,.182,mid-.063,.173,.074,.138,0x5d3933)
   }
   B(0,1.085,y-.047,opening+1.399,2.651,.513,white,cornice)
   B(0,1.095,y+.444,opening+1.549,2.669,.126,0xf9f8f3,roof)
   for(let j=-4;j<=4;j++)B(j*.416,.967,y-.122,.131,2.358,.079,wood)
   for(let x of [-1.505,1.505])B(x,1.628,y-.149,.163,.423,.107,0xffedb9,bulb,.913)
  }else{
   B(0,.103,f+3.311,opening+.294,.161,y-f-3.276,trim,stone)
   B(0,.714,y-.172,opening+.944,2.253,.197,grey,cornice)
   B(0,.707,y+.018,opening+1.02,2.322,.144,0x91a3a5,roof)
   B(0,1.264,y-.237,1.406,.216,.074,0xffedc6,bulb,.732)
  }
 })
 // 门厅两边包住邻栋向院内伸出的旧窗台及外机，避免它们穿到廊内。
 const liner=newHall?.937:.828
 for(let k of duo){
  const u=k*(hw-liner)
  B(k*(hw-liner*.5),-.04,f,liner,d-.732,y-f-.047,white,stone)
  B(u,-.06,f,.089,d-.957,.294,0x727978)
  B(u,-.056,y-.336,.082,d-.969,.351,trim,cornice)
  for(let j of [-1,1]){
   B(u,j*(hz-1.403),f,.177,.181,y-f,frame)
   B(u,j*(hz-1.56),f,.194,.082,y-f,steel)
  }
 }
 // 室内的木色格栅、白灯槽、临窗矮凳只用在修缮后的 203、204 共用厅。
 const n=newHall?4:6
 for(let j=0;j<n;j++){
  const v=(j+.5-n*.5)*(d-.859)/n
  B(0,v,y-.089,w-.249,.238,.119,0xf7f6f0)
  B(0,v,y-.127,w*.758,.104,.081,0xffedc4,bulb,.866)
  if(newHall)for(let k of duo)for(let i=0;i<5;i++){
   B(k*(1.361+i*.491),v+.018,y-.111,.216,(d-.838)/n-.295,.127,i%2?wood:0x9c7044)
  }
  B(0,v,f+.009,w-.359,.057,.015,0xb7b1a5)
 }
 for(let side of duo){
  at(side*(hw-liner-.046),-1.058,side>0?-H:H,()=>{
   B(0,.071,f+.017,2.604,.248,2.814,grey,stone)
   B(0,.217,f+.048,2.327,.144,2.662,glass,curtain,.326)
   for(let u of [-.989,0,.989])B(u,.272,f+.015,.078,.153,2.744,steel)
   B(0,.259,f+1.263,2.452,.211,.077,steel)
  })
 }
 if(!newHall){
  B(-1.929,7.215,f,1.427,4.614,1.191,0x717375,stone)
  B(-1.938,7.18,f+1.137,1.544,4.771,.136,0xedeae0,cornice)
  B(-1.755,6.953,f+1.261,.338,.906,.55,0x494d51)
  B(2.537,7.545,f+.86,.327,3.282,1.331,0x7995a2)
  for(let i=-1;i<=1;i++)B(2.348,7.524+i*.96,f+.984,.107,.694,.918,0xece9d8)
  for(let k of duo){
   B(2.56*k,-7.681,f+.962,.183,4.226,1.467,k<0?0x738b86:0x737b83)
   for(let j=-1;j<=1;j++)B(2.438*k,-7.668+j*1.213,f+1.112,.093,.931,1.206,0xdadccc)
   B(2.282*k,-7.59,f,.632,3.957,.514,0x8b9394,stone)
   B(2.241*k,-7.604,f+.496,.736,4.123,.148,0xaa7b4a)
  }
  return
 }
 const orange=0xda7a26,seat=0xd8d5c8
 for(let k of duo){
  B(k*3.163,3.893,f+.013,1.101,4.212,.791,seat,stone)
  B(k*3.392,4.581,f+.765,.532,2.929,.634,orange)
  B(k*2.547,6.283,f+.011,2.023,1.061,.787,seat,stone)
  B(k*2.536,6.633,f+.775,2.055,.419,.637,orange)
  B(k*1.779,3.563,f+.027,.611,.616,1.083,0x9e6c40)
  disc(k*1.778,3.57,f+1.077,.828,.103,0xf3efe8,cornice,6)
  for(let j of duo)disc(k*1.889,3.493+j*1.307,f+.021,.536,.769,j===k?orange:0xb7b8b3,cornice,6)
 }
}
function dushuOriginalLobby(w,d,num){
 const hz=d*.5,hw=w*.5,creamWhite=0xe5e3db,light=0xcbceca,grey=0x626b6f,glass=0x385567
 if(num>200){
  // B1、B3、B4 的共用入口，原立面东面是两块白墙、四排百叶和八段玻璃。
  // 顶上收成一块低横板，向院内的一面只在檐下开三组小高窗。
  const halfDoor=hw*.459,wallW=hw-halfDoor,base=.704,y=5.229,blade=0x636c70,frame=0xb9bfbe
  cover(0,0,w,d)
  B(0,-.14,.017,w,d-.259,base,0x838486,fired)
  B(0,-.436,base,w,d-.876,y-base-.171,0xc8cac6,stone)
  B(0,.015,y-.233,w+.307,d+.577,.259,creamWhite,cornice)
  B(0,.023,y+.027,w+.113,d+.342,.123,0x909694,roof)
  B(0,hz-.571,base+.012,2*halfDoor,.239,3.352,glass,curtain,.421)
  B(0,hz-.328,base+2.671,2*halfDoor+.04,.299,.122,frame,6)
  B(0,hz-.328,base+.032,2*halfDoor+.04,.297,.137,frame,6)
  for(let k of [-1,-.816,-.301,-.151,0,.151,.301,.816,1]){
   B(k*halfDoor,hz-.346,base,.083,.238,3.404,light,6)
  }
  for(let u of duo){
   const x=u*(halfDoor+wallW*.5)
   B(x,hz-.418,base,wallW,.856,y-base-.171,0xbabfbd,fired)
   B(x,hz+.055,base+.173,.545*wallW,.239,y-base-.451,creamWhite,stone)
   for(let side of duo){
    const p=x+side*wallW*.384
    B(p,hz+.067,base+.185,.229*wallW,.158,y-base-.513,0x424d52,screenWall)
    for(let k=0;k<15;k++)B(p,hz+.177,base+.218+k*.266,.226*wallW,.102,.113,blade,6)
   }
   B(u*(halfDoor+.128),.061,y+.137,.201,d-.252,.178,light,cornice)
   B(0,u*(hz-.052),y+.136,w+.134,.359,.217,light,cornice)
   // 沉下来的门扇、门框和竖拉手。
   for(let k of [.066,.237]){
    const p=u*halfDoor*k
    B(p,hz-.183,base+1.052,.053,.084,.735,0x5d696d,6)
    for(let dy of [1.087,1.696])B(p,hz-.308,base+dy,.059,.237,.071,blade,6)
   }
  }
  for(let j=-1;j<=1;j++){
   const x=j*w*.174
   B(x,-hz-.075,base+2.945,w*.155,.156,.615,glass,sash,.318)
   B(x,-hz-.124,base+2.872,w*.172,.212,.089,light,cornice)
  }
  B(0,-hz-.081,base+.039,w+.135,.215,.717,0x848786,fired)
  B(0,.985,y+.14,w*.373,1.577,.402,0x778d90,roof)
  B(0,hz-.104,4.119,halfDoor*2+.071,.523,.836,0x454f54,screenWall)
  for(let k=0;k<4;k++)B(0,hz+.217,4.162+k*.203,halfDoor*2+.063,.157,.094,blade,6)
  B(0,hz+.293,3.983,halfDoor*2+.147,1.806,.183,0x7e8889,6)
  B(0,hz+1.176,3.969,halfDoor*2+.172,.165,.246,light,6)
  for(let u of duo)B(u*halfDoor*.489,hz+.373,3.941,1.231,.126,.063,0xffedce,bulb,.617)
  for(let j=0;j<4;j++)B(0,hz-.083+j*.554,0,halfDoor*2+1.062+j*.229,1.664,base-.168*j,0xbcbdb6,stone)
  for(let u of duo){
   const px=u*(halfDoor+.426)
   B(px,hz+.652,0,.118,.113,1.534,grey,6)
   B(px,hz+2.168,0,.118,.113,1.031,grey,6)
   overheadBar(px,hz+.652,1.536,px,hz+2.168,1.035,.116,grey)
   overheadBar(px,hz+.652,1.125,px,hz+2.168,.624,.079,grey)
  }
  return

 }
 const opening=min(w*.534,4.751),bay=(w-opening)*.5
 cover(0,0,w,d)
 B(0,-.042,0,w,d-.096,.332,0xa29e94,stone)
 B(0,-.227,.317,w,d-.458,3.303,creamWhite,stone)
 B(0,0,3.579,w,d,.383,light,cornice)
 B(0,0,3.954,w-.434,d-.536,.151,0x898e94,roof)
 for(let s of duo){
  const x=s*(hw-bay*.5)
  B(s*(hw-.107),0,3.929,.214,d,.31,light,cornice)
  B(0,s*(hz-.161),3.926,w-.334,.305,.413,creamWhite,cornice)
  B(x,hz-.206,.32,bay,.511,3.188,0x838589,fired)
  B(x,hz+.049,1.041,bay-.467,.136,1.859,glass,sash,.49)
  B(x,hz+.142,.928,bay-.367,.326,.133,light,6)
  B(s*(opening*.5+.123),hz+.053,.333,.252,.537,3.493,creamWhite,stone)
  B(x,-hz-.011,1.156,bay-.245,.128,1.479,glass,sash,.314)
 }
 B(0,hz-.068,.324,opening,.198,3.114,glass,curtain,.719)
 for(let i=0;i<=4;i++)B(opening*(i/4-.5),hz+.051,.33,.072,.093,3.074,light)
 B(0,hz+.084,2.571,opening,.121,.127,light)
 for(let s of duo)B(s*.124,hz+.091,1.307,.042,.102,.593,0xdbdfe1)
 B(0,hz+.664,3.439,opening+.873,2.171,.186,grey,cornice)
 B(0,hz+.69,3.62,opening+.944,2.197,.135,num>200?0x8b999d:0xb5bbbc,roof)
 B(0,hz+.971,3.398,1.417,.194,.056,0xfde9c1,bulb,.661)
 for(let j=0;j<3;j++)B(0,hz+.397+j*.382,0,opening+.759+j*.238,.912,.331-j*.107,0xbab5aa,stone)
}

// 低处攀着灰砖，越过挑檐后附着在上层窗柱。藤茎常在，叶簇与全校爬藤同时变色、凋落。
function dushuClimber(u,z,h,w,k){
 const upper=z>.61,n=Math.ceil(h/1.394),delta=h/n
 let x=u,y=.075,d=upper?.334:z
 for(let j=0;j<n;j++){
  const p=k+j*2.318,s=j%2?1:-1
  const a=u+.116*w*sin(p),b=y+delta
  const t=(.856-.397*j/n+.112*cos(p))*w
  const q=upper&&b>11.886?z:d
  if(q!==d){
   overheadBar(x,d,y,x,d,11.879,.058,0x6f533c)
   overheadBar(x,d,11.879,a,q,11.943,.052,0x7b5642)
   overheadBar(a,q,11.943,a,q,b,.061,0x76513e)
  }else overheadBar(x,d,y,a,q,b,.062,0x644931)
  const x1=(x+a)*.5,x2=x1+s*t*.726
  const y1=(y+b)*.5
  overheadBar(x1,q,y1,x2,q+.033,y1+.368,.045,0x764d38)
  overheadBar(x2,q+.033,y1+.368,x2-s*.114,q+.043,y1+.736,.031,0x845c43)
  B(x1,q,y,t*.881,.182,delta+.151,0x467946,67,.248+.025*sin(p))
  B(x2-s*.088,q+.06,y1-.124,t*.563,.123,delta*.638,0x6a913e,67,.338+.042*cos(p))
  if(j%3!==2)B(x1-s*t*.284,q+.086,y+.171,t*.532,.142,delta*.508,0x527b39,67,.482+.035*sin(3.2*p))
  x=a;y=b;d=q
 }
}

// 独墅湖二期药学院：西侧封闭、朝东开口的五层 C 形庭院教学楼
// 校方航拍 143.60、145.46 秒。原点在西北角，南北两翼长短不同，院口向东。
// 楼层从灰砖裙墙上方起算。临路的深色挑窗在三段上分别占三、一、二层。
function pharmacyCourt(){
 const pale=0xc1c2bd,brickGrey=0xa5aaa8,ash=0x758087,slateGrey=0x525c66,deep=0x414953
 const copper=0xbd694b,rust=0x934d37,edge=0xe6e6db,trim=0xd3d7d5,paneBlue=0x395868
 const foot=0x747c7e,glassAqua=0x5a8390,blind=0xc2cbd0,deck=0x929798,steel=0x6b787d
 const walk=0xc8c6bb,shadow=0x3e4a50,duct=0xc8ceca
 const north='yunxuan1',south='yunxuan0',west='pharm'
 const clear=(i,f)=>.18+((i*5+f*7+53)%11)*.066
 // 各层相邻断面只在接缝处相接，保留庭院的整条草坪。
 for(const [id,x,z,w,d] of [[north,19.35,6.25,38.7,12.5],[south,27,48,54,16],[west,6.5,26.25,13,27.5]]){
  own(id,()=>{
   cover(x,z,w+.41,d+.41)
   B(x,z,0,w,d,.44,foot,stone)
   B(x,z,.44,w,d,3.19,brickGrey,fired)
   B(x,z,3.63,w,d,.95,copper,fired)
   B(x,z,4.58,w,d,15.42,brickGrey,fired)
   B(x,z,20,w,d,.27,deck,roof)
  })
 }
 // 深浅相间的屋面边缘和内侧收水线。只有高出的挑窗顶部再加一道压边。
 function coping(x,z,a,w){
  at(x,z,a,()=>{
   B(0,-.16,20.24,w,.32,.68,pale,fired)
   B(0,-.167,20.92,w,.393,.122,trim,roof)
   B(0,-.491,20.27,w-.74,.306,.072,steel,6)
  })
 }
 own(north,()=>{coping(19.35,0,PI,38.7);coping(38.7,6.25,H,11.86);coping(26.01,12.5,0,25.38)})
 own(south,()=>{coping(27,56,0,54);coping(54,48,H,15.36);coping(33.66,40,PI,40.04)})
 coping(0,28,-H,55.36);coping(13,26.25,H,28.14)

 // 窗下的灰蓝裙板和白铝框。使用实拍的整列竖肋分隔下层窗。
 function recessed(x,y,w,h,v,t=.15,gl=paneBlue){
  B(x,t-.093,y-.081,w+.19,.159,h+.162,trim,6)
  B(x,t,y,w,.105,h,gl,sash,v)
 }
 function tallBays(from,to,count,floors,skip=[],westSide=false){
  const w=(to-from)/count
  for(let i=0;i<count;i++){
   const x=from+(i+.5)*w
   for(let f=0;f<floors;f++){
    if(skip.includes(i)&&f<2)continue
    const y=.55+f*3.9
    B(x,.073,y,w-.13,.17,3.64,f===0?ash:glassAqua,stone)
    // 西立面下三排窗有深浅不同的小开启扇，首层局部用白百叶。
    const open=westSide&&(f*17+3*i+1)%7<2
    B(x,.161,y+.37,w-.49,.121,2.68,westSide?0x486572:paneBlue,sash,clear(i,f))
    B(x,.196,y+1.761,w-.46,.085,.077,0x879da7,6)
    if(westSide){
     const panel=(w-.49)*.5
     B(x,.19,y+.247,w-.422,.216,.111,0xa4b1b3,6)
     if(open){
      const pos=x+(f%2?-.5:.5)*panel
      B(pos,.229,y+1.87,panel-.114,.056,1.008,0x25363d,6)
      B(pos,.308,y+2.849,panel-.061,.217,.11,trim,6)
     }
     if((i+f*9)%11===0)B(x-panel*.5,.227,y+.405,panel-.112,.091,1.247,trim,screenWall)
    }
    if(f===0)B(x,.182,3.66,w-.25,.103,.691,0xa56b5b,fired)
   }
  }
  for(let i=0;i<=count;i++){
   if(skip.includes(i)&&skip.includes(i-1)){
    B(from+i*w,.237,8.35,.319,.47,floors*3.9-7.85,ash,fired)
   }else B(from+i*w,.237,.363,.319,.47,floors*3.9+.125,ash,fired)
  }
 }
 function bracket(x,w,y,depth,col){
  B(x,depth*.5,y,w,depth,20.035-y,col,fired)
  B(x,depth-.116,y-.102,w,.24,.102,deep,6)
  B(x,depth*.535,20.035,w+.015,depth*1.07,.333,pale,6)
  B(x,depth*.53,20.368,w+.075,depth*1.06,.112,trim,roof)
 }
 // 沿河西门中间两扇大门，三只暗红灯笼，二层玻璃连续到水平挑眉。
 at(0,0,-H,()=>{
  own(north,()=>{
   bracket(6.25,12.5,8.341,1.071,slateGrey)
   tallBays(1.698,11.922,4,2,[],true)
   for(let f=0;f<3;f++)for(let i=0;i<2;i++){
    const x=7.157+i*2.493
    B(x,1.109,8.451+f*3.9,2.187,.15,3.628,glassAqua,stone)
    recessed(x,9.021+f*3.9,1.664,2.404,clear(i,f),1.238)
   }
   B(.847,.041,3.704,1.486,.209,.757,0x879596,6)
   wallSign(.839,.11,3.759,'E02',1.314,.648,0x395d8e,0xf9f3e7,false)
   // 西北角的爬藤绕到楼号牌后面，露出西面砖带和一点百叶。
   dushuClimber(.173,.071,8.21,.576,6.83)
   B(1.897,.42,8.297,3.32,.988,.076,0xc6c4b9,stone)
   for(let i=0;i<5;i++){
    const p=.348+.617*i
    B(p,.463,8.273,.026,1.018,.024,0x8c9191,6)
   }
  })
  bracket(20.02,15.04,16.136,.91,pale)
  tallBays(12.966,27.094,6,4,[2,3,4],true)
  for(let [i,x] of [14.52,17.85,20.134,22.518,25.866].entries())recessed(x,17.147,1.539,2.013,clear(i,1),1.012)
  const mx=21.208
  B(mx,.178,.477,6.928,.325,7.74,paneBlue,curtain,.52)
  for(let f=0;f<4;f++)B(mx,.35,3.257+f*1.531,7.039,.174,.137,trim,6)
  for(let i of [-3.483,-1.193,1.193,3.483])B(mx+i,.405,.467,.185,.234,7.828,trim,6)
  B(mx,.747,4.316,8.456,1.49,.287,steel,stone)
  B(mx,.721,4.603,8.702,1.442,.14,trim,roof)
  for(let i of [-2.334,0,2.334]){
   B(mx+i,.391,.526,1.941,.147,2.651,0x233947,curtain,.71)
   B(mx+i,.498,.506,.117,.085,2.776,trim,6)
   for(let s of duo)B(mx+i+s*.178,.564,1.327,.078,.093,.707,0xd8c79d,6)
  }
  for(let i of [-3.46,0,3.46]){
   B(mx+i,1.176,4.108,.059,.061,.212,steel,6)
   B(mx+i,1.176,3.676,.27,.263,.462,0xe6b05e,6)
   B(mx+i,1.176,3.736,.414,.382,.354,0x90352e,6)
   B(mx+i,1.176,3.789,.527,.484,.241,0xc44738,bulb,.539)
   B(mx+i,1.176,3.514,.082,.079,.167,0xad4032,6)
  }
  steps(mx,8.17,4)
  bracket(41.77,28.46,12.221,1.071,slateGrey)
  tallBays(28.12,54.337,12,3,[],true)
  for(let f=0;f<2;f++)for(let i=0;i<10;i++){
   const x=28.859+2.514*i+(i>=5?2.046:0),y=12.403+3.9*f
   B(x,1.119,y,2.332,.181,3.588,ash,stone)
   B(x,1.226,y+.24,2.062,.156,3.15,i>6&&f?0x9fc6cc:blind,stone)
   B(x,1.341,y+.648,1.65,.108,2.284,i>6&&f?0x30758d:paneBlue,sash,clear(i,f))
   B(x,1.398,y+2.026,1.678,.088,.081,edge,6)
  }
  for(let x of [11.976,27.644,42.031,54.841]){
   const z=x<12||x>42.1?1.095:1.112
   B(x,z,11.992,.114,.143,8.622,trim,6)
   B(x,z*.5,11.918,.143,z+.135,.122,trim,6)
   B(x,.174,.469,.156,.196,11.551,trim,6)
  }
 })

 function steps(x,w,n=3){
  for(let j=0;j<n;j++){
   const l=j?.397:.749,u=j?.749+(j-.5)*.397:.375
   B(x,u,0,w+.184*j,l,.472*(1-j/n),j%2?0xb4b6af:walk,stone)
  }
 }
 function door(x,w,id=''){
  B(x,.113,.457,w,.231,3.069,0x243945,curtain,.68)
  for(let u of [-.48,-.17,.17,.48])B(x+u*w,.237,.474,.115,.112,2.986,trim,6)
  B(x,.221,2.744,w,.15,.107,trim,6)
  for(let s of duo)B(x+s*.166,.282,1.328,.064,.111,.582,0xf1e9d1,6)
  B(x,.84,3.784,w+1.431,1.697,.246,steel,stone)
  B(x,.842,4.03,w+1.55,1.717,.156,trim,6)
  for(let s of duo)B(x+s*w*.337,.977,3.704,.313,.28,.096,0xffebc5,4,.83)
  if(id)wallSign(x+w*.5+.642,.087,2.448,id,1.105,.534,0x355576,0xfbf6e7,false)
  steps(x,w+.897)
 }
 // 实拍庭院西墙为窄横窗，每层百叶位置相互错开。
 at(13,26.25,H,()=>{
  for(const [i,[x,f,w,s]] of [[-8.72,0,4.87,1],[7.49,0,5.81,-1],[-9.85,1,4.34,-1],[3.8,1,5.1,1],[-5.55,2,5.1,-1],[8.86,2,5.32,1],[-8.02,3,5.34,1],[1.341,3,5.52,-1],[9.16,3,3.81,1],[-3.88,4,5.53,-1],[7.2,4,5.04,1]].entries()){
   const y=1.345+f*3.875
   recessed(x,y,w,1.614,clear(i,f))
   B(x+s*(w*.5-.514),.231,y-.043,1.037,.149,1.69,trim,screenWall)
   if(i%4===0)B(x-s*(w*.5-.441),.22,y-.04,.913,.147,1.683,trim,screenWall)
  }
  door(-1.75,4.922)
 })
 // 院内两侧高窗的裙板和通高铝百叶。三楼沿墙出挑，阴角处有白水管。
 function gardenFace(w,n,entrance){
  const b=w/n
  B(w*.5,.22,8.079,w,.44,.166,ash,6)
  B(w*.5,.246,8.245,w,.49,.562,pale,fired)
  for(let i=0;i<n;i++){
   const x=b*(i+.5)
   if(Math.abs(x-entrance)>b*.5+2.25)recessed(x,1.114,b-1.526,2.248,clear(i,0))
   for(let f=0;f<4;f++){
    const y=f*3.828+4.674
    B(x,.087,y,b-.42,.177,3.697,0x9eb6bd,stone)
    B(x,.202,y+.843,b-.61,.201,2.684,paneBlue,sash,clear(i,f))
    B(x,.246,y+.736,b-.568,.175,.117,edge,6)
   }
   B(x-b*.5+.307,.22,4.606,.628,.44,15.397,pale,fired)
   B(x-b*.5+1.039,.304,4.693,.793,.214,15.236,trim,screenWall)
   if(i===1||i===n-2)B(x-b*.5+.367,.612,i===1?10.07:14.37,1.023,.527,.774,edge,condenser)
  }
  B(w-.353,.251,4.584,.733,.483,15.42,pale,fired)
  for(let u of [.155,w-.17]){
   B(u,.513,4.597,.134,.179,15.625,edge,6)
   B(u,.323,4.496,.148,.559,.134,edge,6)
   B(u,.121,.443,.142,.146,4.114,edge,6)
  }
  door(entrance,4.76)
 }
 own(north,()=>at(13,12.5,0,()=>gardenFace(25.7,5,19)))
 own(south,()=>at(54,40,PI,()=>gardenFace(41,8,16)))

 // 南侧从自行车棚上方看，深灰窗带上露出白色长柱和分组的大玻璃。
 function curtainRow(x,z,w,n,col,base,side=.763){
  const bw=w/n
  B(x,z,12.17,w,.22,7.987,col,stone)
  for(let i=0;i<n;i++){
   const u=x+bw*(i+.5-n*.5)
   B(u,z+.169,12.567,bw-.72,.185,7.07,paneBlue,curtain,clear(i,base))
   B(u,z+.192,15.81,bw-.665,.23,.71,base===2?ash:blind,stone)
   B(u,z+.292,16.518,bw-.618,.162,.108,edge,6)
   const frame=base===2?0x848e90:0xa7b3b6
   for(let v of duo)B(u+bw*.191*v,z+.291,12.595,.073,.107,7.09,frame,6)
   for(let v of [13.691,14.792,17.618,18.648])B(u,z+.293,v,bw-.749,.087,.087,frame,6)
   B(u-bw*.5,z+.238,12.093,side,.472,8.064,base===2?slateGrey:pale,stone)
  }
  B(x+w*.5,z+.238,12.093,side,.472,8.064,base===2?slateGrey:pale,stone)
 }
 own(south,()=>at(0,56,0,()=>{
  tallBays(.977,32.563,12,3)
  tallBays(43.429,53.111,4,3)
  B(38,.179,4.597,9.274,.369,7.656,paneBlue,curtain,.56)
  for(let u of duo)B(38+u*4.786,.311,.347,.752,.606,11.888,ash,stone)
  B(38,.396,8.217,9.39,.268,.252,trim,6)
  door(38,6.336)
  B(38,1.022,4.18,9.683,2.05,.498,deep,stone)
  B(38,1.026,4.678,9.794,2.075,.179,pale,roof)
  for(let u of duo)B(38+u*4.411,1.227,0,.347,.479,4.195,slateGrey,stone)
  B(27,.32,11.914,54,.66,.302,deep,6)
  bracket(27,54,12.163,.545,ash)
  curtainRow(13.121,.598,20.347,4,ash,0)
  curtainRow(27.519,.598,8.019,2,ash,0)
  curtainRow(44.878,.598,13.714,3,ash,0)
  for(let [x,w] of [[2.003,1.423],[32.981,1.676],[36.276,2.36],[52.458,1.372]])
   B(x,.877,12.051,w,.549,8.117,edge,stone)
  for(let i=0;i<17;i++){
   const u=1.701+i*3.154
   B(u,.612,11.224,.439,.725,.78,ash,stone)
   B(u,.739,11.278,.507,.42,.189,pale,6)
  }
  dushuClimber(44.887,.429,12.295,2.04,1.8);dushuClimber(45.937,.992,18.422,1.343,3.2)
 }))
 // E02 拐角的青灰砖上悬着楼号牌，长窗间和首层砖带上留有爬藤。
 own(north,()=>at(38.7,0,PI,()=>{
  tallBays(1.756,36.905,12,3)
  B(19.35,.321,11.897,38.7,.691,.474,deep,6)
  bracket(19.35,38.7,12.211,.602,slateGrey)
  curtainRow(19.533,.642,32.238,7,deep,2,.492)
  dushuClimber(38.314,.085,12.212,.552,1.48)
  dushuClimber(37.711,.211,12.231,1.252,3.74)
  dushuClimber(36.156,.332,12.231,2.764,2);dushuClimber(35.27,.441,12.088,2.311,3.4)
  dushuClimber(34.712,.926,19.113,1.708,4);dushuClimber(29.933,.386,9.452,2.098,6.1)
  dushuClimber(29.071,.911,14.85,1.175,1.453);dushuClimber(24.288,.397,7.691,2.433,3.343)
 }))
 for(const [id,x,z,w,n] of [[north,38.7,6.25,12.5,2],[south,54,48,16,3]])own(id,()=>at(x,z,H,()=>{
  B(0,.126,12.237,w,.268,7.893,pale,fired)
  curtainRow(.57,.203,w-5.184,n,pale,0)
  B(0,.228,11.921,w,.472,.364,slateGrey,6)
  for(let i=0;i<3;i++){
   const p=1.105+(i-1)*2.841
   B(p,.168,.488,2.051,.358,11.374,paneBlue,curtain,clear(i,4))
   for(let f=1;f<3;f++)B(p,.299,.258+3.897*f,2.231,.163,.664,ash,stone)
   B(p-1.175,.275,.273,.19,.574,11.697,trim,6)
  }
  B(-w*.5+1.08,.155,3.55,2.16,.336,1.057,copper,fired)
 }))

 // 屋顶可辨认出低矮机房、白色扁风道、深色百叶箱和多排青蓝风机。
 function cabinet(x,z,w,l,h){
  B(x,z,20.27,w,l,h,ash,stone)
  B(x,z,20.27+h,w+.274,l+.244,.137,trim,roof)
  B(x,z+l*.5+.054,20.41,w*.425,.119,h-.267,deep,screenWall)
  B(x-w*.5-.058,z,20.338,.133,l*.737,h-.161,slateGrey,screenWall)
 }
 function cooler(x,z,a,n){
  at(x,z,a,()=>{
   const w=n*1.534
   B(0,0,20.27,w+.151,1.664,.189,steel,stone)
   for(let i=0;i<n;i++){
    const u=(i-(n-1)*.5)*1.534
    B(u,0,20.459,1.391,1.356,1.124,trim,stone)
    B(u,.711,20.569,1.181,.106,.912,deep,screenWall)
    B(u,-.714,20.573,1.16,.108,.93,ash,screenWall)
    B(u,0,21.587,.869,.851,.078,shadow,6)
    B(u,0,21.671,.245,.25,.061,blind,6)
   }
  })
 }
 function fan(x,z,a,f){
  at(x,z,a,()=>{
   const green=f%3?0x468e92:0x639b95
   B(0,0,20.27,1.423,1.088,.216,steel,stone)
   B(-.206,.054,20.491,.981,.954,1.048,green,6)
   B(-.203,.563,20.723,.603,.123,.571,0x3a5557,screenWall)
   B(.471,.036,20.578,.405,.556,.548,slateGrey,6)
   B(-.247,-.764,20.586,.493,1.446,.544,duct,6)
   B(-.25,-1.298,20.27,.511,.454,.437,blind,6)
   B(-.308,.067,21.535,.55,.48,.646,green,6)
   B(-.304,.071,22.177,.621,.563,.112,0x91b8b2,6)
  })
 }
 function pipe(x,z,l,a=0){
  at(x,z,a,()=>{
   B(0,0,20.551,l,.462,.388,duct,6)
   for(let u of [-.487,0,.487])B(l*u,0,20.269,.138,.545,.666,steel,6)
  })
 }
 function vent(x,z,n,h){
  for(let i=0;i<n;i++){
   const p=x+i*.68
   B(p,z,20.27,.523,.532,h,trim,6)
   B(p,z,20.272+h,.63,.624,.093,edge,6)
   B(p,z,20.365+h,.416,.433,.045,deep,6)
  }
 }
 own(north,()=>{
  cabinet(12.829,5.94,5.849,3.845,2.337)
  cooler(23.457,5.353,0,5);cooler(4.364,2.42,0,3)
  pipe(22.3,8.72,13.124);pipe(8.328,6.854,7.767,H)
  for(let i=0;i<3;i++)fan(3.862+5.42*i,10.187,.027,i)
  vent(29.86,2.96,2,1.986);vent(9.183,3.111,1,2.114)
  B(35.54,5.124,20.27,3.254,4.531,.211,steel,6)
  for(let j=0;j<4;j++)B(35.536,3.551+1.047*j,20.481,2.897,.848,.126,blind,6)
 })
 cabinet(6.675,19.929,5.184,6.219,2.486)
 cooler(8.639,31.679,H,5);cooler(2.393,32.77,H,3)
 pipe(5.925,32.425,13.227,H)
 for(let i=0;i<3;i++)fan(1.641,14.545+i*4.213,-H,i)
 for(let i=0;i<2;i++)fan(10.866,26.823+i*10.787,H,i)
 vent(2.018,24.614,3,1.77);vent(8.116,15.353,1,2.397)
 own(south,()=>{
  pipe(9.126,46.507,11.85,H);pipe(35.29,48.967,32.313)
  pipe(35.285,43.593,30.572)
  cooler(12.838,46.874,H,5);cooler(8.411,53.48,0,4)
  cabinet(29.017,46.195,4.541,3.612,1.806)
  for(let i=0;i<7;i++){
   fan(13.524+i*6.061,54.122,0,i)
   fan(14.226+i*6.014,41.656,PI,i+2)
   if(i<6){
    const x=16.791+i*6.129
    B(x,51.782,20.27,3.077,2.37,.647,0xb5bdc1,stone)
    B(x,51.782,20.917,3.216,2.423,.137,edge,roof)
    B(x,51.794,21.053,2.547,1.831,.092,blind,6)
    B(x,50.244,20.334,.563,1.797,.452,duct,6)
   }
  }
  for(let i=1;i<4;i++)fan(2.136,38.684+i*3.857,-H,i)
  vent(4.276,52.447,2,2.287);vent(47.514,46.384,1,2.13)
  vent(51.163,53.286,2,2.313)
 })

 // 三座院门共用的石板路接原地图的东西向人行道，院门之间保留一片草地。
 soft(31.51,28,36.55,2.695,0,.27)
 B(15.135,28,0,1.277,3.02,.073,walk,stone)
 B(31.996,18.309,0,2.57,8.611,.071,walk,stone)
 B(38,33.927,0,2.716,9.125,.073,walk,stone)
 for(let i=0;i<6;i++){
  B(31.998,14.744+i*1.291,.071,2.536,.072,.017,ash,6)
  B(38,30.217+i*1.497,.073,2.692,.076,.018,ash,6)
 }
 own(north,()=>{
  // 合影右侧台阶沿墙延伸，阶边在排水管前收住。
  for(let [x,w] of [[20.862,14.848],[37.004,2.236]])for(let j=0;j<3;j++)
   B(x,12.769+j*.382,0,w,.381,.405-j*.126,j===1?0xb9baaf:0xd6cfbd,stone)
 })
 // 玻璃门外的铺砖前院和西出口黄格单独按实拍落地。

 for(let z of [15.665,28.245]){
  B(-2.139,z,0,2.063,1.05,.437,0xb3ada3,stone)
  B(-2.139,z,.433,2.136,1.145,.136,pale,6)
  for(let i=0;i<2;i++)B(-2.654+i*1.029,z,.559,.994,.984,.684+.17*sin(i*z),0x85a861,2)
 }
 // 返校留影里的太湖石轮廓与红色篆刻。保留刻痕，不推定落款。
 at(22.23,22.611,.513,()=>{
  const rock=0xb4b6a8
  for(let [x,y,w,d,h,c] of [[-.048,0,1.604,1.103,.691,rock],[0,.578,1.838,1.164,.859,0xc6c6b9],[-.053,1.392,1.587,1.091,.592,0xd0cfc0],[-.131,1.977,1.293,.857,.285,0xd2d0bd],[-.037,2.246,.834,.779,.132,0xc3c1b2]])
   B(x,0,y,w,d,h,c,stone)
  for(let i=0;i<4;i++){
   const v=[.567,.597,.603,.557][i],y=.529+i*.399
   B(.099,v,y,.121,.052,.26,0x945d51,6)
   B(.084,v+.013,y+.118,.23,.049,.077,0x985b48,6)
  }
  for(let p of [-1.325,-1.067,.875,1.081]){
   B(p,-.04,0,.478,.56,.241,0xb1b0a1,stone)
   B(p+.024,-.02,.229,.299,.397,.143,pale,stone)
  }
  soft(0,0,2.88,1.51)
 })
 // 36:03–36:27 的双翼白棚与入口细节由 dushuPharmaTerrace 统一生成。

}

// 专家楼原图中的 4 号是西面的会议餐饮楼（802），东面三翼是 3、2、1 号。
// 结合 108 秒航拍，按院子一侧为东。西立面三组成排窗，低层有窄竖窗。
function visitorsLodge(){
 const L=80.48,r=L*.5,w=12,top=12.686,grey=0x777b7c,trim=0xd5d8d5,light=0xb8bcb9
 const gl=0x334a55,dark=0x515859,base=0x686b6e
 cover(0,0,w,L);cover(8.077,2.049,4.143,6.011)
 B(0,0,0,w,L,.376,base,stone)
 B(0,0,.363,w-.185,L-.164,top-.361,grey,stone)
 B(0,0,top,w-.243,L-.468,.181,0x95948c,roof)
 for(let u of duo){
  B(u*5.841,0,top-.018,.339,L,.588,dark,stone)
  B(u*5.848,0,top+.564,.356,L,.103,light,6)
  B(0,u*(r-.15),top,w-.431,.297,.571,dark,stone)
 }
 for(let z of [-26.293,-9.752,8.152,24.845])B(.025,z,top+.176,11.202,.212,.144,0x727774,6)
 // 西墙从北至南，连续高窗之下是相互错开的玻璃屏。
 at(-w*.5,0,-H,()=>{
  B(0,.049,9.249,63.082,.208,2.397,gl,curtain,.324)
  for(let p of [-29.674,-10.437,10.904,29.673]){
   const ww=abs(p)>20?3.312:6.59
   B(p,.093,.229,ww,.308,11.437,gl,curtain,.378)
   for(let h=0;h<5;h++)B(p,.238,.829+2.183*h,ww+.023,.181,.143,0x768c92,6)
   for(let u of duo)B(p+u*(ww*.5-.119),.216,.118,.239,.326,11.631,light,6)
  }
  for(let j=-1;j<=1;j++){
   const x=j*20.911
   B(x,.059,4.807,7.246,.268,3.031,gl,curtain,.468)
   for(let k of [-1,0,1])B(x+k*1.477,.043,1.267,.684,.217,2.426,gl,sash,.273+k*.131)
  }
  for(let j=-13;j<=13;j++)B(j*2.322,.237,9.225,.133,.228,2.457,light,6)
  for(let u of duo){
   const x=u*35.216
   for(let f=0;f<3;f++)for(let k of duo)B(x+k*1.374,.048,1.562+f*3.764,1.976,.21,.711,gl,sash,.278+f*.157)
   B(x,.39,0,6.172,1.25,.128,0xafa99f,stone)
  }
 })
 at(6,0,H,()=>{
  for(let s of duo){
   const east=s<0,n=east?4:3
   for(let k=0;k<n;k++){
    const x=s*(7.066+k*6.957)
    B(x,.07,9.083,6.337,.249,2.217,gl,curtain,.242+k*.117)
    B(x,.122,east?4.678:4.783,6.339,.289,east?2.284:1.218,gl,curtain,.271)
    B(x,.134,.441,6.348,.364,3.029,gl,curtain,.471-k*.057)
    B(x,.658,3.361,6.992,1.716,.256,light,cornice)
    B(x,.456,8.74,6.432,.927,.233,light,cornice)
    B(x,.741,9.097,6.307,.142,.616,0x889698,screenWall)
    B(x-3.312,1.131,.023,.231,.213,3.358,light,6)
   }
  }
  // 中部玻璃电梯塔的细高银框，屋面有一小片红褐色板。
  at(-2.069,1.812,0,()=>{
   B(0,0,.093,5.822,3.703,14.314,0x436170,curtain,.617)
   for(let i=-2;i<=2;i++)B(i*1.421,1.925,.122,.149,.174,14.344,trim,6)
   for(let u of duo)B(u*2.891,.027,.115,.165,3.873,14.289,light,6)
   for(let f=1;f<=3;f++)B(0,1.917,f*3.513,5.763,.188,.162,light,6)
   B(0,0,14.38,6.046,3.978,.212,trim,cornice)
   B(0,0,14.585,5.677,3.561,.084,0x894e46,roof)
  })
 })
 for(let u of duo)at(0,u*r,u>0?0:PI,()=>{
  B(0,.041,.391,7.794,.181,3.128,gl,curtain,.621)
  B(0,.666,3.523,8.376,1.714,.171,trim,6)
  B(-1.538,.078,9.058,6.228,.196,2.341,gl,curtain,.317)
  B(3.78,.013,3.967,1.089,.182,7.591,gl,curtain,.41)
  for(let k of [-1,0,1])B(k*3.691,1.317,.017,.231,.239,3.511,light,stone)
 })
 // 1、2 号之间的五层连廊，西端留一条窄天井。窗框逐层对齐。
 const lx=13.714,lz=-17.421,dep=14.932
 cover(lx,lz,3.797,dep)
 B(lx,lz,0,3.718,dep,.403,base,stone)
 B(lx,lz,.384,3.618,dep,13.846,0x47636d,curtain,.311)
 for(let u of duo){
  for(let k=-8;k<=8;k++)B(lx+u*1.873,lz+k*.912,.418,.228,.132,13.816,0x91a1a4,6)
  for(let k=1;k<5;k++)B(lx+u*1.851,lz,2.974+(k-1)*2.801,.324,dep,.609,grey,stone)
 }
 B(lx+1.917,lz,.333,.376,3.715,2.498,gl,curtain,.627)
 B(lx+2.4,lz,.028,1.644,4.2,.158,0xb0afa5,stone)
 B(lx,lz,14.191,4.146,dep+.162,.438,dark,roof)
}

// 3 号（801）厚，东山墙分成前后两肩。1、2 号（804、803）薄，山墙有两间并排的阳台。
// 原立面上五层挑窗成对，上下错位，楼梯和端部的灰墙连续。空调位置只按照片估排。
function dFacultyHomes(j){
 const large=j===0,w=[57.48,57.96,47.22][j],d=[16.383,9.478,9.183][j]
 const hw=w*.5,hd=d*.5,F=2.803,y0=2.978,h=14.214,grey=0x737674,slate=0x545957
 const white=0xe1e1da,sill=0xb0b2ad,gl=0x405969,iron=0x485355,top=0x45474a,maroon=0x803e3f
 const cut=large?7.244:0,over=large?11.326:j===1?15.133:9.793
 const full=w-over
 reserve(X,Z,w+2.265,d+1.089,A)
 cover(-over*.5,-.053,full,d+.166)
 B(-over*.5,-.027,0,full,d-.151,.363,0x6a6a63,stone)
 B(-over*.5,-.027,.35,full-.156,d-.181,y0-.35,grey,stone)
 B(hw-over*.5,.018,.009,over,d-.127,.102,0xb9b4a9,stone)
 for(let u of duo){
  const start=hw-over
  for(let k=0;k<3;k++){
   const x=start+(k+.37)*(over-.06)/3
   if(large&&u<0&&x>hw-cut)continue
   B(x,u*(hd-1.233),.073,.418,.434,y0-.091,0xb7b9b1,stone)
  }
 }
 // 靠水的一侧阶梯式错出，底层在廊下，山墙外有黑色横栏。
 function endBay(x,z,b,shift){
  at(x,z,H,()=>{
   for(let f=0;f<4;f++){
    const y=y0+f*F,tip=(f-3)*shift
    B(0,tip-.947,y+.017,b-.312,.181,F-.186,gl,curtain,.221+f*.14)
    B(0,tip-.326,y-.137,b,1.592,.242,grey,cornice)
    for(let u of duo)B(u*(b*.5-.116),tip-.339,y-.074,.238,1.621,F+.088,grey,stone)
    for(let k=0;k<4;k++)B(0,tip+.338,y+.221+k*.247,b-.474,.106,.091,iron,6)
    for(let u of [-1,0,1])B(u*b*.232,tip+.289,y+.073,.076,.135,1.012,sill,6)
    if((f+j)%2===1)B(-b*.244,tip+.109,y+.906,1.217,.145,.625,f===1?0xc7a494:0xf2e3cf,6)
   }
   B(0,-.372,h-.092,b+.015,1.701,.33,grey,cornice)
  })
 }
 for(let u of duo){
  const setback=u<0?cut:0,length=w-setback,center=-setback*.5,b=large?hd:hd
  const xEnd=hw-setback,step=large?.529:.378
  const z=u*hd*.5
  for(let f=0;f<4;f++){
   const off=(3-f)*step
   B(center-.5*(off+1.021),z,y0+f*F-.041,length-off-1.021,b,F+.045,grey,stone)
  }
  endBay(xEnd,z,b,step)
  B(center,z,h-.076,length+.046,b+.019,.316,top,roof)
  B(center,u*(hd-.124),h+.228,length+.044,.26,.594,large&&u<0?maroon:slate,stone)
  B(center,u*(hd-.125),h+.81,length+.077,.282,.083,sill,6)
  B(xEnd-.118,z,h+.232,.255,b-.343,.522,slate,stone)
  for(let k=0;k<(large?12:9);k++){
   const x=center+((k+.5)/(large?12:9)-.5)*(length-3.772)
   B(x,u*hd*.247,h+.233,.954,.659,.313,0xbabdb8,6)
   if(k%3===1)B(x+.344,u*hd*.247,h+.519,.227,.409,.269,0xd2d3cc,6)
  }
 }
 B(-hw+.131,0,h+.219,.268,d-.404,.51,slate,stone)
 B(-cut*.5,0,h+.231,w-cut,.165,.129,0x939999,6)
 if(large)B(hw-cut*.5,0,h+.228,cut+.144,.241,.594,maroon,stone)
 // 南墙的白色成对凸窗，首尾单扇。中两层的横向相位和上下两层相反。
 const span=large?42.413:j===1?34.794:29.81,left=-hw+(large?5.32:j===1?9.846:2.276)
 const count=large?12:j===1?10:9,unit=span/count
 at(0,hd,0,()=>{
  for(let f=0;f<4;f++){
   const y=y0+f*F,odd=f===1||f===2
   for(let k=0;k<count;k++){
    let x=left+(k+.5)*unit
    const sign=(k+(odd?1:0))%2?-1:1
    x-=sign*unit*.149
    const bw=unit*.651
    B(x,.072,y+.024,bw,.238,F-.066,white,stone)
    B(x,.184,y+.38,bw-.193,.198,1.951,gl,sash,((f*3+k*5+j)%13)/13)
    B(x,.351,y+.012,bw+.183,.883,.154,white,cornice)
    B(x,.279,y+2.337,bw+.222,.773,.126,white,cornice)
    B(x-sign*bw*.485,.42,y+.145,.176,.759,2.198,white,stone)
    B(x,.702,y+.217,bw+.041,.141,.713,0xb5bbb9,screenWall)
    B(x,.782,y+.931,bw+.076,.122,.097,sill,6)
    if((f+k*2+j)%3!==0)B(x+sign*bw*.328,.411,y+.171,.697,.517,.582,0xf0ede5,condenser)
    if(k%2===0)B(left+(k+.976)*unit,.071,y+.227,1.081,.209,.493,iron,screenWall)
   }
   B(left+span+1.203,.043,y+.262,.718,.136,2.016,gl,sash,.232+.125*f)
  }
  const cols=large?10:j===1?8:9,wide=full-3.673
  for(let i=0;i<cols;i++){
   const x=-over*.5+((i+.5)/cols-.5)*wide
   B(x,-.031,.453,wide/cols-.386,.174,1.859,gl,sash,(i%9)/9)
   B(x,.094,.364,wide/cols-.271,.322,.153,sill,6)
  }
  if(j===2)B(-hw+8.793,.19,.217,2.195,.227,13.783,gl,curtain,.463)
 })
 at(0,-hd,PI,()=>{
  if(large){
   B(-9.58,.108,.359,6.72,.414,h-.819,0x38525e,curtain,.442)
   for(let j=-3;j<=3;j++)B(-9.58+j*1.091,.362,.243,.137,.146,h-.433,0x83969e,6)
   for(let j=0;j<=4;j++)B(-9.58,.361,y0+j*F-.124,6.673,.134,.171,0x809195,6)
   B(-9.58,.514,.264,3.038,.185,2.347,gl,curtain,.644)
   B(-9.58,.729,0,4.461,1.689,.216,0xbdbab1,stone)
   B(-9.58,.752,2.79,5.304,1.622,.245,white,cornice)
  }
  const length=large?28.516:w-19.85,mid=large?8.142:0
  for(let f=0;f<4;f++){
   const y=y0+f*F
   const n=large?8:j===1?14:10
   for(let i=0;i<n;i++){
    const x=mid+((i+.5)/n-.5)*length,bw=length/n
    if(large){
     const key=(i+(f===1||f===2?1:0))%2?1:-1
     B(x+key*.517,.114,y+.239,2.083,.276,2.006,gl,sash,((i+f*2)%8)/8)
     B(x+key*.517,.282,y+.115,2.23,.768,.181,white,cornice)
     B(x+key*.517,.262,y+2.283,2.26,.769,.129,white,cornice)
     B(x+key*.517,.577,y+.322,2.138,.157,.697,0xadb4b2,screenWall)
    }else{
     const wide=(i+f)%3!==0
     B(x,.062,y+.24,bw*(wide?.846:.421),.171,2.223,gl,sash,((i+f)%9)/9)
     B(x,.091,y+.871,bw*(wide?.911:.49),.211,.095,0xb2b6b2,6)
    }
   }
   if(!large)B(0,.105,y+.065,length+.356,.239,.149,sill,cornice)
   B(hw-2.094,.088,y+.19,.777,.178,2.098,gl,sash,.337)
  }
  B(over*.5,-.055,.263,full-3.782,.267,2.133,gl,curtain,.395)
  for(let k=1;k<11;k++)B(over*.5+(k-5.5)*(full-5.286)/10,.107,.283,.167,.216,2.335,grey,6)
 })
 // 图纸中 3 号的西北角机房高出屋面，朝东有一对浅色外机和窄门。
 if(large){
  B(-hw+3.553,-3.672,h+.231,7.02,7.167,4.111,grey,stone)
  B(-hw+3.553,-3.672,h+4.315,7.327,7.434,.188,sill,roof)
  B(-hw+3.553,-3.672,h+4.488,6.815,6.924,.071,0xa3a6a3,roof)
  B(-hw+7.136,-3.228,h+.267,.182,1.042,2.041,0x384347,stone)
  for(let u of duo)B(-hw+7.338,-4.289+u*.473,h+2.21,.681,.82,1.26,0xe1e3df,condenser)
  B(-hw+7.393,-4.29,h+2.092,.729,2.084,.149,white,cornice)
  B(-hw+3.636,-7.268,h+1.376,1.082,.201,1.132,gl,sash,.353)
 }
}

// 独墅湖一期沿仁爱路、星湖街和松涛街以水渠分界，文景路两侧也能看到
// 树影下的驳岸。只在门口接墙或栏杆。遇到地图现有道路留桥面和人行净宽。
function dushuCanals(){
 function reach(x,z,u,v,width=3.36){
  const n=ceil(hypot(u-x,v-z)),r=width*.5
  let start=null
  const draw=(p,q)=>{
   if(!p||hypot(p[0]-q[0],p[1]-q[1])<5.941)return
   const line=[p,q]
   track(line,width+1.472,'#979d7c',null,true)
   track(line,width+.768,'#b9b5a4',null,true)
   track(line,width+.279,'#526b64',null,true)
   track(line,width,'#478b89',null,true)
   track(line,width-1.104,'#63a6a1',null,true)
   rivers.push([...p,...q,r])
  }
  for(let k=0;k<=n;k++){
   const p=[lerp(x,u,k/n),lerp(z,v,k/n)]
   if(inLane(...p,r+.982)){
    draw(start,p);start=null
   }else if(!start)start=p
   if(k===n)draw(start,p)
  }
 }
 reach(-359,-317.726,-42.15,-322.324,4.084)
 // OSM 1047390030 北岸水道全程沿路外侧，绕开双坡棚北面的横路。
 reach(42.15,-322.341,128,-330.055,3.883)
 reach(128,-330.055,214,-330.055,3.883)
 reach(214,-330.055,335,-318.693,3.883)
 reach(-378.34,-297.63,-375.27,-66,4.119)
 reach(-375.27,-66,-373.04,88.34,3.863)
 reach(357.214,-289,362.272,-172.234)
 reach(362.376,-137,365.533,-40.731)
 reach(375.672,5.5,375.402,130.625)
 reach(375.344,167.395,373.546,239.579)
 const channel=(a,b,offset)=>reach(a,42-.179*a+offset,b,42-.179*b+offset,2.931)
 channel(-352,-174.251,-13.997)
 channel(-138.229,345.12,-13.997)
 channel(-319.335,-165.053,13.927)
 // 文景路边沟从北墙和人行道之间经过。后墙前的一段收窄，保持水面在墙外。
 const drain=(x,delta)=>42-.179*x+delta
 channel(-127.76,8.461,13.927)
 reach(8.461,drain(8.461,13.927),22.614,drain(22.614,11.753),1.821)
 reach(22.614,drain(22.614,11.753),93.573,drain(93.573,11.753),1.414)
 reach(93.573,drain(93.573,11.753),107.62,drain(107.62,13.927),1.824)
 channel(107.62,353.28,13.927)
}
// 入口翼墙以矮石墩收头，门外侧的金属桥栏不穿过车行道。
function dushuBridgeEnd(cx,cz,length,a,sign=1){
 at(cx,cz,a,()=>{
  const n=max(2,round(length/3.122))
  const stoneCol=0xa3a39e,metal=0x344c4a
  for(let i=0;i<=n;i++){
   const x=(i/n-.5)*length
   B(x,0,.04,.17,.191,1.302,metal,6)
   B(x,0,1.327,.223,.204,.13,0x737e7b,6)
   if(i<n){
    for(let m=1;m<=5;m++)B(x+m*length/(n*6),0,.276,.073,.094,.916,metal,6)
   }
  }
  for(let h of [.281,1.187])B(0,0,h,length,.151,.106,metal,6)
  B(0,0,.018,length,.518,.256,stoneCol,stone)
  B(sign*length*.5,0,.003,.893,.781,1.587,0x8b8c88,stone)
  B(sign*length*.5,0,1.563,1.011,.882,.169,0xc9c8be,cornice)
  B(sign*length*.5,0,.019,.979,.837,.246,0x717474,stone)
 })
}
function dushuFolding(start,end,z){
 const iron=0x333c40,grey=0x555e64,n=ceil(abs(end-start)/.537),pitch=(end-start)/n
 for(let i=0;i<=n;i++){
  const x=start+i*pitch
  B(x,z,.168,.081,.237,1.451,iron)
  B(x,z,1.61,.124,.274,.076,grey)
  if(!(i%2))B(x,z,.019,.132,.217,.177,0x29353b)
  if(i===n)break
  for(let k of duo)overheadBar(x,z+k*.072,.871+k*.515,x+pitch,z+k*.072,.871-k*.515,.058,grey)
 }
 B(end,z,.083,.37,.473,1.602,iron)
 B(end,z+.247,1.139,.229,.039,.298,0x992c26)
 B(end,z+.268,1.226,.168,.044,.048,0xf5ba67,bulb,.4)
 B(end,z,1.683,.39,.512,.065,0xbfc5c3)
}
function dushuShadeCanopy(x,z,color){
 at(x,z,0,()=>{
  for(let u of duo)for(let v of duo)B(u*1.458,v*1.227,.015,.086,.084,2.346,0xd3d6ce,6)
  for(let j=0;j<5;j++)B(0,0,2.315+j*.136,3.252-j*.594,2.825-j*.519,.161,tint(color,1+j*.038),roof)
  B(0,-.818,.044,2.063,.559,.814,0x766c5e,stone)
  B(0,-.818,.854,2.292,.681,.136,0xb1a78b,6)
 })
}
function dushuMainEntrance(){
 const pierLight=0xc8c6be,pierMid=0xbfbdb4,pierCap=0xd5d3cb,plinthDark=0x7c8085
 const boothStoneA=0x827e78,boothStoneB=0x78716b,sillCol=0xc4c6c0
 const louverTop=0xb8bcbb,louverMid=0x8a9396,fasciaDark=0x363c44,roofDeck=0x8c9298
 const glassCol=0x314553,aluCol=0xb0b3ad
 // 浅灰花岗岩端柱（分段石材水平缝与可积雪压顶）
 function stonePier(px,w,d,h){
  B(px,0,0,w+.16,d+.16,.34,plinthDark,stone)
  const tiers=5,th=(h-.52)/tiers
  for(let i=0;i<tiers;i++){
   let y=.34+i*th
   B(px,0,y,w,d,th-.04,i%2?pierMid:pierLight,stone)
   if(i<tiers-1)B(px,0,y+th-.04,w-.08,d-.08,.04,0x64686d)
  }
  B(px,0,h-.18,w+.14,d+.14,.10,pierLight,cornice)
  B(px,0,h-.08,w+.16,d+.16,.08,pierCap,roof)
 }

 // 四向非重叠水平金属百叶框（转角留缝，避免共面闪烁）
 function louverRing(cx,cz,y,rw,rd,bh,c){
  const t=.10
  for(let s of duo)B(cx,cz+s*(rd*.5-t*.5),y,rw,t,bh,c,cornice)
  for(let s of duo)B(cx+s*(rw*.5-t*.5),cz,y,t,rd-t*2-.02,bh,c,cornice)
 }

 function guardBooth(cx,bw,bd,rw,rd){
  // 台基与毛石质感灰砖裙墙（y=0..1.16）
  B(cx,0,0,bw+.28,bd+.28,.16,plinthDark,stone)
  B(cx,0,.16,bw,bd,.48,boothStoneB,fired)
  B(cx,0,.64,bw-.04,bd-.04,.04,0x555a60)
  B(cx,0,.68,bw,bd,.48,boothStoneA,fired)
  B(cx,0,1.16,bw+.16,bd+.16,.10,sillCol,cornice)

  B(cx,0,1.26,bw-.56,bd-.56,1.66,0x27313a)
  B(cx,.44,1.26,bw-.68,.44,.22,0x9b9284,cornice)
  B(cx,0,2.86,bw-1.2,bd-1.2,.06,0xffeec4,bulb,.75)

  for(let s of duo){
   B(cx,s*(bd*.5-.12),1.26,bw-.42,.14,1.66,glassCol,121,.587)
   B(cx,s*(bd*.5+.01),2.42,bw-.40,.06,.08,aluCol)
   B(cx,s*(bd*.5+.01),1.26,bw-.40,.06,.07,aluCol)
   for(let i of [-1,1]){
    B(cx+i*bw*.24,s*(bd*.5+.01),1.33,.07,.06,1.09,aluCol)
    B(cx+i*bw*.24,s*(bd*.5+.01),2.50,.07,.06,.42,aluCol)
   }
   if(s>0){
    // 正面居中值班推拉小窗框
    for(let i of duo)B(cx+i*.38,bd*.5+.02,1.33,.06,.05,1.09,aluCol)
   }
  }
  for(let s of duo){
   B(cx+s*(bw*.5-.12),0,1.26,.14,bd-.42,1.66,glassCol,121,.521)
   B(cx+s*(bw*.5+.01),0,2.42,.06,bd-.40,.08,aluCol)
   B(cx+s*(bw*.5+.01),0,1.26,.06,bd-.40,.07,aluCol)
   B(cx+s*(bw*.5+.01),0,1.33,.06,.07,1.09,aluCol)
   B(cx+s*(bw*.5+.01),0,2.50,.06,.07,.42,aluCol)
  }
  B(cx,-(bd*.5+.10),.16,1.12,.14,2.30,aluCol,cornice)
  B(cx,-(bd*.5+.17),.22,.94,.04,2.14,0x314a57,121,.556)

  // 四角结构立柱
  for(let sx of duo)for(let sz of duo){
   B(cx+sx*(bw*.5-.10),sz*(bd*.5-.10),1.26,.20,.20,1.68,0x989fa5,cornice)
  }

  B(cx,0,2.94,rw-.22,rd-.22,.12,0x525860,cornice)
  for(let sx of duo)B(cx+sx*(bw*.30),bd*.5+.22,2.90,.26,.22,.04,0xfff0c8,bulb,.85)
  B(cx,0,3.06,rw-.34,rd-.34,.68,fasciaDark)

  // 四层金属水平百叶与角部支肋
  for(let k=0;k<4;k++){
   louverRing(cx,0,3.09+k*.165,rw,rd,.075,k%2?louverMid:louverTop)
  }
  for(let sx of duo)for(let sz of duo){
   B(cx+sx*(rw*.5-.16),sz*(rd*.5-.16),3.06,.12,.12,.68,0x7d838a)
  }
  // 屋面与可积雪压顶
  B(cx,0,3.74,rw-.08,rd-.08,.10,roofDeck,roof)
  B(cx,0,3.84,rw,rd,.08,louverTop,roof)
  // 屋顶低矮空调外机
  B(cx,-.55,3.92,.86,.46,.40,0xd8d7cf,condenser)
  // 值班窗为三扇推拉窗，左右窄窗背后是折起的窗帘，底层留小窗口。
  for(let s of duo){
   B(cx+s*.741,bd*.5+.034,1.309,.074,.081,1.125,aluCol,6)
   B(cx+s*bw*.357,bd*.5-.029,1.311,bw*.087,.128,1.491,0x8a9794,6)
   B(cx+s*bw*.368,bd*.5+.042,1.319,.073,.058,1.482,0xafbab7,6)
  }
  B(cx-.147,bd*.5+.045,1.241,1.589,.294,.123,0xd8d6c9,stone)
  B(cx+bw*.327,bd*.5+.073,1.312,.376,.054,.283,0xf2eddb,6)
  for(let y of [1.405,1.485])B(cx+bw*.327,bd*.5+.106,y,.281,.028,.037,0x817964,6)
 }

 // 从仁爱路正看时炳麟馆就在碑后。三段铺地，校外灰沥青、门卫两翼浅砖、校内横向车道。
 const paving=(x,z,w,d,c,r=0)=>rect(...dot(x,z),w,d,c,A,r)
 paving(0,7.154,92.77,21.351,'#858383',.247)
 paving(0,-.138,54.568,8.517,'#878586',2.349)
 paving(0,2.315,23.865,.133,'#d6cbb5')

 for(let s of duo){
  paving(s*36.412,2.251,20.468,10.945,'#787879',1.412)
  paving(s*36.406,2.031,20.242,10.504,'#cbbba7',1.302)
  for(let k=0;k<9;k++)paving(s*36.352,-2.374+k*1.152,19.935,.072,'#b4ad9e')
  for(let k=0;k<11;k++)paving(s*(26.997+k*1.867),2.371,.066,9.604,'#b6aa99')

  for(let j=0;j<12;j++)B(s*(28.412+j*1.021),7.184,.009,1.019,.277,.195,j%2?0x383a39:0xe3b745,6)
  for(let j=0;j<5;j++){
   const a=j*.306+.14
   B(s*(27.917-1.638*sin(a)),5.56+1.638*cos(a),.008,.522,.278,.196,j%2?0xe0ae3b:0x3d3e37,6,0,-s*a)
  }
  B(s*26.299,2.851,.015,.264,5.452,.175,0xbfb5a4,stone)
  for(let x of [11.619,23.339])paving(s*x,-.834,.138,5.271,'#dec796')

  paving(s*18.077,-.284,1.662,6.718,'#f2e7cb',.822)
  paving(s*18.077,-.289,1.313,6.364,'#918c83',.603)
  for(let j=0;j<7;j++)B(s*18.077,-2.649+.792*j,.012,.944,.788,.174,j%2?0x515451:0xdbc051,6)
  for(let j of [-1.921,1.641]){
   const u=s*18.077
   B(u,j,.169,.471,.491,.104,0x393b38,6)
   for(let k=0;k<4;k++)B(u,j,.263+k*.174,.364-k*.079,.369-k*.079,.188,k===2?0xeee3cb:0xd4633a,6)
  }
 }

 // 近照可见石面只有竖缝。两头的浅石柱微微突出，中间四字高低错落，英文较小。
 cover(0,0,22.72,3.896)
 B(0,0,.012,19.817,1.07,.217,0x47484b,stone)
 B(0,0,.211,19.731,.854,3.722,0x16171b,6)
 for(let i=0;i<10;i++){
  const x=(i-4.5)*1.967
  for(let s of duo)B(x,s*.449,.209,1.954,.079,3.709,[0x25262b,0x292a30,0x27292e][i%3],6)
 }
 B(0,0,3.925,19.819,1.003,.066,0x383942,roof)
 for(let s of duo){
  const x=s*10.351
  B(x,0,0,1.073,1.537,4.122,0x848283,stone)
  for(let j=0;j<4;j++)B(x,.031,j*1.022,1.124,1.634,1.001,j%2?0xd2ccc4:0xc6c2b7,stone)
  B(x,0,4.079,1.143,1.677,.092,0xd4d0ca,roof)
 }
 B(10.411,.856,1.049,.481,.083,1.393,0x214274,6)
 for(let j=0;j<6;j++)for(let s of duo)B(10.409+s*.092,.903,1.186+j*.189,.083,.027,.126,0xc1d0d9,6)
 for(let side of [0,PI])at(0,0,side,()=>{
  for(let [i,ch] of Array.from('蘇州大學').entries()){
   const y=[2.561,2.523,2.532,2.625][i],s=[2.038,1.741,1.587,2.056][i]
   lettering((i-1.5)*4.132,.511,y,ch,s,s,0xe7c276,false,true,true)
  }
  lettering(0,.511,1.274,'SOOCHOW UNIVERSITY',10.007,.772,0xeaca89,false,true)
 })
 // 圆弧收头的花池和四盏黑色仰射灯。花层按实景散布，后侧只有绿篱。
 paving(0,.289,23.543,4.162,'#ccc6b7',2.012)
 paving(0,.301,23.049,3.737,'#716e62',1.814)
 B(0,.262,.021,21.178,3.808,.213,0xb8b3a6,stone)
 for(let s of duo){
  B(0,.27+s*1.872,.185,21.261,.197,.099,0xc7c1b5,stone)
  B(0,s*1.073,.232,21.315,.772,.269,0x556d37,pine)
  for(let k=0;k<10;k++){
   const a=(k+.5)*PI/10
   B(s*(10.478+1.194*sin(a)),.259+1.881*cos(a),.012,.518,.201,.264,0xc6beb1,stone,0,s*atan2(1.881*sin(a),1.194*cos(a)))
  }
  for(let j=0;j<5;j++)B(s*(10.322+j*.247),.24,.089,.318,3.535-.116*j*j,.236,0x586c38,pine)
 }
 for(let j=0;j<32;j++){
  const x=(j-15.5)*.644
  B(x,1.407,.229,.657,1.097,.224+.029*sin(j*1.741),j%2?0x587137:0x536a32,pine)
  B(x,-1.152,.398,.682,.644,.173+.046*cos(j*1.376),j%2?0x59783d:0x637f42,leaf)
  for(let k=0;k<3;k++){
   const u=x+.173*sin(j*1.27+k*3.28),z=.983+.347*k+.076*cos(j*2.37+k)
   if(k>0&&abs(abs(u)%4.543-2.273)<.613)continue
   B(u,z,.448,.326+.146*cos(j*1.056-k*4.33),.267,.184+.081*sin(j*1.791+k*5.143),[0xa83c59,0xd14361,0xea6286,0x8c263c][(j+k)%4],6)
  }
 }
 for(let x of [-6.814,-2.277,2.277,6.814]){
  B(x,1.864,.227,.867,.528,.197,0x24262e,6)
  for(let s of duo)B(x+s*.479,1.811,.396,.104,.411,.476,0x2f333e,6)
  B(x,1.782,.346,.953,.461,.544,0x21242b,6)
  B(x,1.529,.527,.867,.089,.347,0xffecc9,bulb,.981)
  B(x,1.719,.882,1.003,.583,.081,0x32353b,6)
  for(let s of duo)B(x+s*.367,1.995,.833,.082,.122,.114,0xbdbeb7,6)
 }
 // 左右值班亭的挑檐向外接狭柱，中间的过道留空，最外侧由两座独立石柱和矮篱收头。
 for(let s of duo){
  const cx=s*26.714
  cover(cx,0,4.956,4.104)
  guardBooth(cx,4.723,3.794,5.896,4.964)
  for(let j=0;j<4;j++){
   const x=s*(29.947+j*.668),y=3.368-.045*j
   B(x,0,y,.675,3.221,.598,fasciaDark,6)
   B(x,0,y+.577,.681,3.561,.107,roofDeck,roof)
   for(let i=0;i<3;i++)for(let h of duo)B(x,h*1.689,y+.111+i*.216,.673,.143,.081,i%2?louverMid:louverTop,6)
  }
  B(s*30.993,0,3.167,3.584,.262,.233,0x6f777c,6)
  for(let x of [32.621,36.121]){
   stonePier(s*x,1.217,2.167,x<35?3.513:3.936)
   cover(s*x,0,1.359,2.262)
  }
  B(s*34.391,-.437,.019,2.473,.941,.291,0x8e897b,stone)
  B(s*34.394,-.466,.292,2.441,.938,1.812,0x3e5f32,pine)
  for(let j=0;j<5;j++)B(s*(33.442+.463*j),-.463,2.007,.576,1.004,.196+.141*sin(j*2.137),0x49723e,pine)
  dushuBridgeEnd(s*39.461,0,5.548,0,s)
  dushuFolding(s*24.254,s*22.917,0)
  dushuFolding(s*10.972,s*12.431,0)
  // 左右主车行道内侧减速带（避开分隔岛与伸缩门轨）。
  speedBump(s*14.91,3.397,4.0,0)
  // 伸缩门机头的圆形禁行标记，留出分隔岛两侧各一条通道。
  const u=s*12.437
  B(u,.267,1.507,.073,.083,.387,0x595d61,6)
  for(let j=-4;j<=4;j++){
   const w=sqrt(1-(j/4.53)**2)
   B(u,.336,1.806+j*.069,.631*w,.067,.071,0xb4332c,6)
  }
  B(u,.379,1.789,.419,.034,.116,0xfff5dd,6)
 }

 // 进校后是长方形石铺前院，树阵彼此相对。纵向带状铺地衔接馆前方格。
 paving(0,-25.53,34.995,22.817,'#c8c5bd',.326)
 for(let j=-3;j<=3;j++)paving(j*4.851,-25.602,.162,22.373,'#aaa8a0')
 for(let j=0;j<10;j++)paving(0,-15.731-j*2.256,34.875,.111,j%3?'#b6b5ae':'#a29d95')
 for(let s of duo){
  for(let j=0;j<4;j++){
   const x=s*15.448,z=-16.532-4.755*j
   paving(x,z,2.477,2.473,'#ada9a0',.287)
   B(x,z,.018,2.284,2.228,.383,0x918b81,stone)
   B(x,z,.396,2.361,2.338,.127,0xb8b0a1,6)
   B(x,z,.512,2.044,2.026,.771,0x567139,pine)
   B(x,z,1.253,1.837,1.851,.245,0x628047,pine)
  }

 }
}
// 生活区最东两排长楼与四批公寓的坡顶。航拍里檐沟和屋脊各自贯通，
// 中间是独立的平顶联系段。南楼实拍可见整面集热板，旧宿舍没有。
// x0/x1 为两道山墙，z 为脊线，rim 在檐沟上沿。
function dushuResidenceRoof(x0,x1,z,r,rim,rise,solar=false,pocket=0){
 const {face4}=enlingCurves()
 const eave=rim-.116,high=rim+rise,cx=(x0+x1)*.5,w=x1-x0
 const wing=0xbebfba,cap=0xd7d8d1,shade=0x625f5e
 const depth=pocket?3.712:0,cross=z-r+depth,cut=rim+rise*depth/r
 B(cx+.5*pocket,z,eave-.16,w-pocket,r*2,.279,wing,cornice)
 if(pocket){
  B(x0+.5*pocket,z+.5*depth,eave-.16,pocket,r*2-depth,.279,wing,cornice)
  B(x0+.5*pocket,cross,rim-.191,pocket+.053,.125,cut-rim+.238,cap,cornice)
  const cx1=x0+pocket
  face4([cx1,rim,z-r],[cx1,rim,cross],[cx1,cut,cross],[cx1,rim+.015,z-r],wing,stone)
  face4([cx1,high,z],[cx1,cut,cross],[x0,cut,cross],[x0,high,z],0x717475,roofFelt,0,r-depth,pocket)
 }
 for(let sign of duo){
  const edge=z+sign*r,front=sign===1,shadeRoof=front?0x918e8a:0x717475
  const a=front?x0:x1,b=front?x1:x0+pocket,jump=front?0:pocket
  face4([a,high,z],[a,rim,edge],[b,rim,edge],[b,high,z],shadeRoof,roofFelt,0,r,w)
  B(cx+.5*jump,edge-sign*.014,eave-.07,w-jump,.122,.193,cap,cornice)
  B(cx+.5*jump,edge-sign*.114,eave+.116,w-jump-.219,.124,.055,shade,cornice)
  for(let i=1;i<=(front&&solar?0:11);i++){
   const k=i/12
   const dx=k>1-depth/r?jump:0
   B(cx+.5*dx,lerp(z,edge,k),high-rise*k-.014,w-.12-dx,i===10?.112:.04,i===10?.102:.036,i===10?0x414244:front?0xb0aba1:0x858789,cornice)
  }
 }
 B(cx,z,high-.072,w,.25,.111,0x898a85,cornice)
 B(cx,z,high+.025,w+.017,.125,.049,0xb4b1ac,cornice)
 for(let sign of duo){
  const x=sign===1?x1:x0
  if(sign<0&&pocket){
   face4([x,rim,cross],[x,rim,z+r],[x,high,z],[x,cut,cross],wing,stone)
   overheadBar(x,cross,cut+.049,x,z,high+.044,.142,cap)
   overheadBar(x,z+r,rim+.037,x,z,high+.044,.142,cap)
   continue
  }
  face4([x,rim,z+r*sign],[x,rim,z-r*sign],[x,high,z-sign*.02],[x,high,z+sign*.02],wing,stone)
  for(let s of duo)overheadBar(x,z+s*(r+.035),rim+.037,x,z,high+.044,.142,cap)
 }
 if(solar){
  const slope=atan2(rise,r),q=hypot(r,rise)
  const n=Math.max(3,Math.round(w/3.526)),dw=(w-.412)/n
  for(let i=0;i<n;i++){
   const x=x0+.206+(i+.5)*dw
   B(x,z+r*.477+.068,rim+rise*.523+.016,q*.893,dw-.085,.113,0x65798c,solarCollector,slope,H)
  }
  for(const t of [.042,.329,.633,.935]){
   B(cx,z+r*t+.061,high-rise*t+.082,w-.397,.135,.135,0xa7b4bf,cornice)
  }
 }
}

// 两楼共用东侧门厅，长翼在东。位置参照 2024 年学校
// 主页航拍（114、117.74 秒）和另一次从东南面拍到的山墙。
function dushuLongPair(north){
 const wall=0xf0f0e9,edge=0xe2e3dd,stoneBase=0xa5a5a1,concrete=0xb7b6b1
 const dark=0x51585d,iron=0x78807f,silver=0xbfc2bf,shade=0x363e45
 const clay=0xc46744,vent=0x757d81,glass=0x354e5a
 const hp=2.867,first=.296,last=first+5*hp,rim=last+2.433,wp=-.976,ep=.75
 const wx=-5.18,ex=-3.312,corner=27.41,wz=wp+4.972,ez=ep+4.972
 const hash=(i,j,k=0)=>((i*19+j*7+k*5+(north?8:3))%23+1)/25
 // 两排阳台标高相同。下层采光带约每十米一组，中间窄橙色的墙块
 // 左右各两扇，灰百叶向下接至腰墙底，远看有明显的错位节奏。
 function wing(x0,x1,zc,east){
  const w=x1-x0,cx=(x0+x1)/2,z=zc+4.972,rear=zc-4.972
  cover(cx,zc,w,9.944,0,.988)
  B(cx,zc,.003,w,9.944,first,stoneBase,stone)
  B(cx,zc,first,w,9.944,last-first,wall,stone)
  B(cx,zc,last,w,9.944,rim-last-.167,edge,stone)
  dushuResidenceRoof(x0,x1,zc,5.519,rim,east?2.453:2.336)
  for(let sign of duo){
   B(cx,zc+5.378*sign,rim-.312,w,.12,.115,shade,cornice)
   // 阁楼的窗不是下五排玻璃外廊的重复，檐下只有窄白色方柱。
   const n=east?15:10,step=(w-.334)/n
   for(let i=0;i<n;i++){
    const x=x0+.167+(i+.5)*step
    B(x,zc+5.005*sign,last+.338,step-.173,.086,1.504,tint(glass,.813+hash(i,2,sign+1)*.311),sash,hash(i,3,sign+1))
   }
   B(cx,zc+5.033*sign,last+1.865,w-.12,.157,.086,0x797e7e,cornice)
  }
  function ventBay(x,y,j){
   B(x,z+.048,y+.082,.733,.131,2.554,dark,cornice)
   B(x,z+.128,y+.106,.597,.073,2.488,vent,29)
   if(j===0)B(x,z+.135,y+.048,.801,.248,.109,stoneBase,cornice)
  }
  function windowPair(x,y,j,i,clr){
   const hh=1.266,u=y+1.352
   const w=(east?1.662:1.583)
   for(let s of duo){
    const px=x+s*(w*.5+.382)
    const pv=hash(i,j,s+1)
    B(px,z+.034,u,w,.114,hh,tint(glass,.772+.427*pv),sash,pv)
    // 双扇中一面较窄的竖挺和底下挑出的窗台。
    if(j<3)B(px+s*w*.243,z+.095,u,.046,.062,hh,0xb9c3c6,cornice)
   }
   B(x,z+.063,u-.016,.787,.106,hh+.019,clr,fired)
   B(x,z+.099,u-.085,w*2+.821,.176,.087,edge,cornice)
  }
  for(let j=0;j<5;j++){
   const y=first+j*hp
   B(cx,z+.044,y+2.611,w-.12,.159,.121,edge,cornice)
   B(cx,rear-.038,y+2.655,w-.249,.126,.116,edge,cornice)
   if(east){
    // B06 与共用门厅相接的第三、四开间之间是红色楼梯间，B05
    // 的采光带从中段直接延续过去。最东头下两排换成落地长窗。
    for(let i=0;i<6;i++){
     const x=-1.169+4.893*i
     if(i===3&&north){
      if(j>1){
       B(x+1.295,z+.034,y+1.352,1.467,.112,1.266,glass,sash,hash(i,j,6))
       B(x+1.315,z+.101,y+1.275,1.543,.184,.087,edge,cornice)
      }
     }else if(i===5&&j<3||north&&j<2&&i>=4){
      if(!j)continue
      const width=i===5?4.201:4.021
      B(x,z+.049,y+.242,width,.128,2.362,glass,sash,hash(i,j,2))
      for(let s of duo){
       B(x+s*1.025,z+.129,y+.234,.06,.101,2.375,silver,cornice)
       B(x+s*1.012,z+.15,y+.721,1.949,.134,.064,silver,cornice)
      }
      B(x,z+.14,y+.159,.242,.218,2.555,i===5&&north?0xb7573d:edge,cornice)
     }else windowPair(x,y,j,i,i%3===2?0xc97d58:clay)
     if(i<5&&(!north||j>=2||i<2))ventBay(x+2.447,y,j)
    }
    if(!north||j>=2)B(26.467,z+.043,y+1.352,1.484,.103,1.262,glass,sash,hash(6,j,2))
   }else{
    for(let i=0;i<4;i++)windowPair(-23.495+i*4.672,y,j,i,i===2?0xbd7656:clay)
    for(let i=0;i<5;i++)ventBay(-25.83+i*4.672,y,j)
    B(-6.134,z+.052,y+1.352,1.396,.111,1.266,glass,sash,hash(6,j,1))
    if(north)B(-27.627,z+.041,y+1.352,1.774,.098,1.266,glass,sash,hash(7,j,1))
   }
   // 从院门往内可见的背侧按同组团的白窗带和小灰格收口。
   const cut=east&&!north&&j<2
   const n=east?12:8,step=(w-.55)/n
   for(let i=0;i<n;i++){
    const x=x0+.275+(i+.5)*step
    if(cut&&x>12.111)continue
    B(x,rear-.04,y+1.164,step-.325,.114,1.454,tint(glass,.877+.294*hash(i,j)),sash,hash(i,j,2))
   }
  }
 }
 wing(-24.509,wx,wp,false)
 wing(ex,corner,ep,true)

 // 西端退台：北楼有一间橙粉色平屋面小房。南楼的暗灰山墙
 // 一直压到最西边，楼外白墙在深灰色块上层层断开。
 cover(-26.754,wp,4.494,9.922,0,.818)
 const end=north?0x7b8080:dark
 B(-26.754,wp,0,4.488,9.939,last,end,stone)
 B(-26.755,wp-.647,last-.193,4.386,7.892,1.789,north?0x89857e:dark,stone)
 B(-26.759,wp-.643,last+1.575,4.49,8.067,.125,north?0xd99286:shade,roofFelt)
 for(let s of duo)B(-26.768,wp-.654+3.994*s,last+1.634,4.475,.122,.25,north?0xe9b4a8:iron,cornice)
 B(-28.957,wp-.644,last+1.683,.12,8.042,.214,north?0xe1aca1:iron,cornice)
 for(let i=0;i<2;i++){
  B(-26.229,wp-2.428+i*2.551,last+1.685,.736,.467,.167,iron,condenser)
  B(-26.229,wp-2.428+i*2.551,last+1.836,.835,.565,.073,concrete,cornice)
 }
 B(-26.75,wp,last-.085,4.485,10.071,.134,0x8a8b89,roofFelt)
 B(-26.748,wz-.045,last-.062,4.479,.192,.31,edge,cornice)
 B(-24.716,wz-.167,.303,north?8.508:4.934,.38,last-.33,wall,stone)
 for(let j=0;j<5;j++){
  B(-29.022,wp,first+j*hp+2.497,.124,9.932,.259,edge,cornice)
  B(-29.032,wp-2.717,first+j*hp+1.063,.102,1.694,1.273,glass,sash,hash(8,j))
  B(-26.725,wp-5.002,first+j*hp+1.069,3.883,.14,1.402,glass,sash,hash(9,j))
 }
 // 中段留一道前后错开的低平台，不用横跨两座山墙的长屋顶。
 const flat=(wx+ex)*.5
 cover(flat,-.119,ex-wx,8.227,0,.805)
 B(flat,-.119,0,ex-wx,8.227,rim-.822,dark,stone)
 B(flat,-.119,rim-.868,ex-wx,8.631,.18,0x777874,roofFelt)
 B(flat,4.12,rim-1.038,ex-wx,.239,.476,edge,cornice)
 B(flat,-2.932,rim-.762,1.057,.662,.16,concrete,cornice)
 for(let s of duo){
  B(flat,4.023*s-.116,.202,.855,.098,rim-1.263,0x314451,curtain,.217)
 }
 // 东山墙阁楼留有竖向气窗，下部两条深色玻璃带配银灰边框。
 cover(28.204,.744,1.594,9.784,0,.721)
 B(28.201,.744,0,1.59,9.744,last+.905,dark,stone)
 B(28.189,.744,last+.911,1.709,9.907,.237,concrete,cornice)
 B(27.474,.741,rim+.578,.141,.711,1.179,shade,29)
 B(28.951,.741,.111,.191,.269,last+.918,wall,cornice)
 for(let j=0;j<5;j++){
  const y=first+j*hp
  B(29.012,.747,y+2.508,.116,9.761,.263,silver,cornice)
  for(let s of duo){
   const t=hash(11,j,s+1)
   B(29.044,.753+s*2.352,y+.699,.13,2.91,1.726,tint(glass,.833+.266*t),sash,t)
   B(28.145,.744+s*4.875,y+.47,1.191,.134,2.121,glass,sash,t)
   B(28.182,.742+s*4.922,y+2.574,1.524,.151,.208,edge,cornice)
  }
 }
 if(north){
  // 118 秒正面可见红色倒 U 形的外框，其中两列深窗和白边相间。
  const x=12.731
  B(x,ez+.208,.053,2.515,.474,last+1.461,0x954736,fired)
  B(x,ez+.42,1.36,1.312,.23,last-.197,shade,cornice)
  for(let s of duo)B(x+s*.963,ez+.391,.13,.678,.408,last+1.329,0xad4931,fired)
  B(x,ez+.367,last+.836,2.551,.426,.707,0x9c4430,fired)
  for(let j=0;j<5;j++){
   const y=first+.414+j*hp
   B(x,ez+.567,y,1.275,.125,2.291,tint(glass,.793+.309*hash(3,j)),sash,hash(4,j))
   B(x,ez+.62,y+2.214,1.323,.11,.582,edge,cornice)
   B(x,ez+.638,y+.008,.062,.061,2.255,silver,cornice)
  }
 }else{
  B(23.216,ez+.06,.146,4.101,.194,2.451,glass,sash,.281)
  for(let u of duo)B(23.208+u*1.967,ez+.074,.091,.163,.313,2.623,wall,cornice)
 }
 // 东边山墙底部的藤，留出中间的玻璃和门厅檐口。
 for(let i=0;i<8;i++){
  const z=-3.723+i*1.074,height=(north?7.137:5.831)+sin(1.582*i)*2.195
  if(i===4||i===5)continue
  for(let j=0;j<height;j++){
   const tone=0xb5cea6
   const q=hash(i,j,3)
   B(29.149+.093*q,z+.163*sin(i+j),.011+j*.919,.319+q*.251,1.017+.272*q,1.088,tint(tone,.777+q*.245),65,.169+q*.17)
  }
 }
}

// 两栋长楼之间仍留通透的园路。旧航拍的东山墙下能见到爬藤。
// 2026 年园区竣工照片中，南边乔木远高于院内灌木。
function dushuLongGarden(){
 const before=seed
 reserve(160.283,226.621,69.53,48.398)
 // 门厅在东侧，西端接窄园路，两侧浅色边带贴着各自的退台转折。
 rect(147.931,223.027,49.217,2.673,'#c1b8a8',0,.69)
 track([[125.633,200.483],[125.633,243.241],[154.146,243.241],[156.13,244.742],[190.417,244.742],[190.417,229.866]],2.342,'#c9c1b2')
 track([[128.835,202.955],[154.165,202.956],[156.106,204.368],[188.511,204.369]],1.752,'#b6b5a9')
 track([[128.771,216.026],[153.705,216.026],[156.226,217.813],[170.775,217.814]],1.663,'#c5bfae')
 track([[128.778,227.127],[154.244,227.127],[156.635,228.734],[171.91,228.734]],1.567,'#c9c1b4')
 track([[152.502,216.014],[152.502,227.122]],1.877,'#c6bfae')
 track([[182.222,240.421],[182.222,244.993]],2.714,'#c5bfb6')
 for(let [x,z,t,h] of [[132.11,219.034,.252,8.278],[140.36,219.218,.283,6.784],[145.827,225.473,.377,7.677],[157.231,226.716,.17,5.354],[163.469,220.281,.442,5.652],[191.985,209.13,.428,9.166],[193.318,215.09,.187,7.631],[193.762,233.711,.253,9.993],[193.457,242.676,.347,12.781],[126.328,211.539,.527,9.431],[127.626,238.26,.363,7.359]]){
  tree(x,z,h,t,{crown:.871})
 }
 for(let [x,z,u,v]of[[128.365,221.121,143.24,221.121],[133.051,224.975,144.381,224.975],[154.824,225.297,165.118,225.297],[157.828,220.875,164.381,220.875],[191.371,208.651,191.371,216.738],[191.683,231.389,191.683,239.72]]){
  hedge(x,z,u,v,.747,.643,0x59833f)
 }
 for(let i=0;i<10;i++){
  const x=128.459+6.693*i,z=248.495-.024*(x-127)+(i%3===0?1.412:.169)
  const h=8.296+((i*13+3)%9)*.539
  tree(x,z,h,.169+((i*7)%11)/20,{trunk:.769,crown:.923})
  const w=.19*Math.round(h*.336)
  B(x,z,.016,w,w,1.108,0xe1dfd4,cornice)
 }
 for(let [x,z,u,v]of[[129.279,246.069,149.53,246.065],[157.667,246.317,177.847,246.317],[184.72,246.353,192.292,246.353]]){
  hedge(x,z,u,v,.841,.71,0x568341)
 }
 for(let [x,z,h]of[[127.925,228,.657],[161.847,247.343,.714],[178.558,247.12,.981],[193.396,230.093,.699]])bush(x,z,h*1.896,0x648a41)
 seed=before
}

// 独墅湖学生宿舍（四批），2026 年秋交付。以北侧 12 层、南侧
// 6 层区分 B09、B08。7 月园区发布的南面全景
// 可见两楼的西段四组红砖窗，东段五组。9 月迎新照里北面
// 两段各三组，白色楼梯间和深灰楼梯间在内角处错开。
function dushuFourthHome(tall){
 const levels=tall?12:6,step=2.917,first=.327,top=first+step*levels
 const half=tall?38.16:36.713,outer=3.643,core=3.46
 const dim=(half*2-outer*2-core*2)/9,joint=-dim*.5
 const west=-half+outer,east=half-outer,wl=joint-core,er=joint+core
 const wall=0xedece8,edge=0xdfdfdc,silver=0xb5b7b4
 const charcoal=0x59616b,base=0x939a9d,gray=0x737e87,lin=0x9da6a9
 const sashCol=0x33495b,brick=0x934d42,screen=0x697076
 const wet=(i,j,k=0)=>((i*13+j*5+k*11+(tall?4:8))%29+1)/31
 const lower=(x,z,y,w,h,c,v)=>B(x,z+.026,y,w,.124,h,c,51,v)
 // 玻璃下边齐平，细白框留出一扇窄活窗。红砖嵌块只到窗顶，
 // 旁边的百叶向下延伸到层间缝。顶层的小窗紧靠斜屋面的檐口。
 function front(x0,x1,z,dir,n,entrance=-1){
  const width=x1-x0,d=width/n,w=(d-1.019)/2,band=.181*d
  at((x0+x1)/2,z,dir===1?0:PI,()=>{
   for(let j=0;j<levels;j++){
    const y=first+j*step,attic=j===levels-1,v=attic?1.097:1.332,h=attic?1.363:1.439
    // 最下层门罩上方的窄梁独立于其余层间缝。
    if(j>0)B(0,.048,y-.064,width-.061,.092,.053,0x958f87,cornice)
    for(let i=0;i<=n;i++){
     const u=-width*.5+d*i
     if(j===0&&i===entrance)continue
     B(u,.061,y+.156,.863,.158,attic?2.335:2.616,screen,29)
     if(i===n)break
     const x=u+.5*d,inside=w-(attic?.195:.5*band)
     if(!attic)B(x,.038,y+v-.011,band,.146,h+.024,brick,fired)
     for(let s of duo){
      if(j===0&&(s<0?i:i+1)===entrance)continue
      const px=x+s*(w-inside*.5),lit=wet(i+1,j,s+2)
      lower(px,0,y+v,inside,h,tint(sashCol,.791+.604*lit),lit)
      // 迎新近照有少量推开的窄扇与侧边浅色窗帘，转轴贴在窗梃上。
      const m=(i*19+13*j+7*s+levels+54)%23
      if(m<3){
       const xh=px+s*(inside*.5-.034)
       at(xh,.098,s*.382,()=>{
        B(-s*.235,0,y+v+.057,.473,.057,h-.361,0x273b48,pane,lit)
        B(-s*.467,.016,y+v+.017,.039,.068,h-.273,0x8f9e9f,cornice)
        B(-s*.233,.018,y+v+.031,.468,.071,.041,lin,cornice)
       })
      }else if(m===13&&j<5){
       B(px-s*(inside*.5-.166),.088,y+v+.059,.243,.018,h-.409,0xa9b4b1,cornice)
      }
     }
     if(j>0||entrance<0||i+1<entrance||i>entrance){
      B(x,.074,y+v-.073,d-.87,.107,.068,edge,cornice)
     }
    }
   }
   B(0,.007,top-.461,width+.023,.293,.107,0xa5a39b,cornice)
  })
 }
 // 西段、东段各自成脊，中心两阶平屋错开，东段南墙略往前。
 const halfZ=tall?7.022:7.138
 const westZ=-.574,eastZ=.731
 function shell(x0,x1,z,side){
  const w=x1-x0,cx=(x0+x1)*.5,frontZ=z+halfZ,rearZ=z-halfZ
  const recess=side&&!tall?5.321:0
  const solid=(a,u,wid,dep)=>{
   cover(a,u,wid,dep,0,tall?1.026:.937)
   B(a,u,.002,wid,dep,first,base,stone)
   B(a,u,first,wid,dep,top-first-.166,wall,stone)
  }
  solid(cx+.5*recess,z,w-recess,2*halfZ)
  if(recess)solid(x0+.5*recess,z+1.856,recess,2*halfZ-3.712)
  dushuResidenceRoof(x0-.042,x1+.042,z,halfZ+.508,top,tall?2.637:2.734,!tall,recess)
  front(x0+.429,x1-.429,frontZ,1,side?5:4,tall&&side?2:-1)

  // 朝北两排各有三对横窗，外侧端头北面另有一列小窗。
  const a=x0+(side?8.996:.45),b=x1-(side?.45:5.572)
  front(a,b,rearZ,-1,3)
  const sx=side?a-2.104:b+2.025
  for(let j=0;j<levels;j++){
   const y=first+step*j,v=wet(4,j)
   B(sx,rearZ-.047,y+1.287,2.285,.132,1.422,tint(sashCol,.858+.381*v),sash,v)
   B(sx,rearZ-.127,y+1.209,2.351,.142,.073,edge,cornice)
  }
 }
 shell(west,wl,westZ,false)
 shell(er,east,eastZ,true)

 // 侧墙的深灰面板被窄白腰线横断。拍到的北端另立高出檐口的白边。
 for(let s of duo){
  const z=s<0?westZ:eastZ,x=s*(half-.5*outer)
  const f=z+halfZ,r=z-halfZ
  const h=top+.921
  cover(x,z,outer,2*halfZ,0,.911)
  B(x,z,.007,outer-.01,2*halfZ,h-.053,charcoal,stone)
  B(x,r+1.699,.003,outer+.116,3.511,h+.324,wall,stone)
  B(x,z,h-.077,outer+.098,2*halfZ+.121,.167,edge,cornice)
  B(x,r+1.625,h+.304,outer+.148,3.76,.136,edge,cornice)
  B(x,r+5.32,h+.006,1.853,2.529,.398,gray,condenser)
  for(let j=0;j<levels;j++){
   const y=first+j*step,v=wet(3,j,s+1)
   lower(x,f,y+1.177,2.071,1.482,tint(sashCol,.825+.442*v),v)
   B(x,r-.097,y+1.299,2.021,.134,1.424,sashCol,sash,wet(3,j))
   B(x,r-.169,y+1.247,2.117,.107,.058,edge,cornice)
   if(j>0){
    B(x,f+.056,y-.197,outer+.052,.162,.433,wall,cornice)
    B(s*half,z+1.741,y-.197,.189,2*halfZ-3.406,.433,edge,cornice)
   }
  }
  B(x,r-.091,top+.181,1.938,.142,.751,0x3e4b54,29)
  B(x+s*1.627,z-.931,h+.015,.121,6.45,.258,silver,cornice)
  B(x,f-.102,h+.031,outer,.311,.299,edge,cornice)
 }

 // 中间的双折角和内侧楼梯。外廊的太阳能板止于这两道山墙。
 const westFront=westZ+halfZ,eastFront=eastZ+halfZ
 for(let s of duo){
  const x=joint+s*core*.5,z=s<0?westFront:eastFront+.662
  const rear=s<0?westZ-halfZ-1.392:eastZ-halfZ+(tall?.38:3.712)
  const hi=top+(s>0?1.154:.774)
  cover(x,(z+rear)*.5,core,z-rear)
  B(x,(z+rear)*.5,.003,core-.006,z-rear,hi-.014,charcoal,stone)
  B(x,(z+rear)*.5,hi-.014,core,z-rear+.124,.157,silver,cornice)
  B(x,z-.156,hi+.109,core,.198,.259,edge,cornice)
  for(let j=0;j<levels;j++){
   const y=first+j*step
   lower(x,z,y+1.179,1.798,1.41,sashCol,wet(6,j,s+2))
   if(j){
    B(x,z+.052,y-.196,core,.164,.452,wall,cornice)
    if(s>0)B(joint,(z+westFront)*.5,y-.196,.144,z-westFront,.452,wall,cornice)
   }
  }
 }
 // 灰芯接白色窗塔，低楼东段在窗塔旁向南退进。北楼窗塔矮一层多。
 const lx=joint-4.789,rx=joint+.011,rx1=er+5.321
 const back=westZ-halfZ-1.457,low=tall?top-3.771:top+.967
 const notch=tall?eastZ-halfZ-.334:eastZ-halfZ+3.712
 // 将整片连接段从北侧往回收。遮挡只到南端接缝为止。
 const depth=2.668
 B((lx+rx)/2,back+depth*.5,.006,rx-lx,depth,top+.932,charcoal,stone)
 B((lx+rx)/2,back+depth*.5,top+.921,rx-lx+.128,depth+.168,.129,edge,cornice)
 const backWall=tall?notch-1.294:notch-.126
 const span=rx1-rx
 B((rx+rx1)*.5,backWall+.547,.011,span,1.094,low,wall,stone)
 B((rx+rx1)*.5,backWall+.547,low-.011,span+.145,1.253,.182,edge,cornice)
 // 8.36 秒的大图里，白色楼梯间下半是固定玻璃，上半有四扇
 // 外开的窄窗。凹角的灰色窗墙也有几扇开着，但腰线跟楼梯间不同。
 function hinged(x,z,y,w,h,n,story){
  at(x,z,PI,()=>{
   const upper=n===4?y+.479*h:y+.056
   const high=n===4?y+h-.045:y+h*.763
   const dw=w/n,c=0xb4c0c0
   B(0,.063,y,w,.135,h,0x425868,pane,wet(story,5))
   for(let i=0;i<=n;i++)B(-w*.5+i*dw,.148,y,.058,.079,h,c,cornice)
   for(let level of [y,y+h-.04,n===4?upper:high])B(0,.141,level,w,.081,.061,c,cornice)
   if(story===levels-1||story===0)return
   for(let i=0;i<n;i++){
    if(n===4?(i+story)%2!==0:i!==0)continue
    const left=dw*i-w*.5
    B(left+dw*.5,.139,upper+.02,dw-.051,.038,high-upper-.063,0x23363d,cornice)
    at(left,.171,-.82+.069*(story%3),()=>{
     B(dw*.478,.019,upper+.02,dw-.06,.042,high-upper-.037,0x506577,pane,.153)
     for(let v of [.033,dw-.042])B(v,.033,upper,.036,.058,high-upper,c,cornice)
     for(let q of [upper,high-.046])B(dw*.5,.026,q,dw-.061,.073,.046,c,cornice)
    })
   }
  })
 }
 if(!tall){
  B(rx+1.299,backWall-.047,.021,2.598,.149,top-.173,charcoal,stone)
  B(rx+1.347,backWall-.066,top-.163,2.701,.169,1.221,charcoal,stone)
 }
 for(let j=0;j<levels;j++){
  const y=first+j*step
  if(j){
   B((lx+rx)/2,back-.062,y-.191,rx-lx,.183,.379,wall,cornice)
   B(rx+.056,(backWall+back)*.5,y-.191,.183,backWall-back+.062,.379,edge,cornice)
  }
  B(rx-1.602,back-.039,y+1.224,1.948,.149,1.476,sashCol,sash,wet(3,j))
  if(!tall){
   if(j)B(rx+1.292,backWall-.123,y-.191,2.651,.156,.379,wall,cornice)
   hinged(rx+1.162,backWall-.144,y+1.201,1.467,1.303,3,j)
   if(j){
    hinged(rx+5.033,backWall,y+.176,2.652,2.476,4,j)
    hinged(rx1-1.225,backWall,y+1.104,1.881,1.481,3,j)
   }
  }else if(j>0&&y+1.973<low){
   const cx=rx+span*.638
   B(cx,backWall-.059,y+.196,3.658,.166,2.443,sashCol,sash,wet(8,j))
   B(cx,backWall-.165,y+1.429,3.727,.089,.086,silver,cornice)
   B(rx1-.58,backWall-.064,y+1.211,.783,.172,1.423,tint(sashCol,.874+.35*wet(4,j)),sash,wet(8,j,1))
  }
  if(tall&&j&&y+1.973<low)B(rx+1.722,backWall-.049,y+1.216,1.946,.146,1.385,sashCol,sash,wet(9,j))
 }
 if(!tall){
  // 低楼两侧错开，檐下可见内角白色墙板和短窗，近地不堵住退凹。
  for(let j=1;j<levels;j++){
   B(rx1-.046,backWall-1.604,first+j*step+1.241,.123,1.616,1.316,sashCol,sash,wet(7,j))
   B(rx1-.074,backWall-1.605,first+j*step+1.145,.145,1.735,.101,edge,cornice)
  }
  B(rx+.051,(backWall+back)*.5,.026,.108,backWall-back,top+.722,charcoal,stone)
  B(rx1-.221,backWall-.041,top-.162,.52,.511,1.358,wall,cornice)
 }
 if(tall){
  // 内院东段的侧门在一对砖窗之间。正面灰核下还有白框门。
  const x=er+.429+(east-er-.858)*.4
  at(x,eastFront,0,()=>dushuFourthEntry(false,'B09'))
  at(rx+span*.468,backWall,PI,()=>dushuFourthEntry(true))
 }else{
  at(rx+span*.629,backWall,PI,()=>dushuFourthEntry(false,'B08'))
 }
}

// 两处门牌都是青蓝六角形。8.36 秒可读 B08 在南楼大门的左柱上。
// 物业消防演练照片中对面的灰框较窄，玻璃门与格栅方向相反。
function dushuFourthEntry(compact,code=''){
 const pale=0xe6e5dd,head=0x636b6e,dark=0x28363a,stoneCol=0xb3b4b0
 const chrome=0xbec1bb,under=0x3f484d,flip=code==='B08',s=flip?-1:1
 const w=compact?5.96:flip?6.039:6.818,d=compact?.81:1.14
 const l=-w/2,r=w/2
 B(0,.082,.207,w-.218,.184,2.831,under,cornice)
 B(0,d*.509,3.137,w,d+.035,.187,head,cornice)
 B(0,d*.513,3.32,w+.035,d+.076,.071,0x7b8280,cornice)
 B(l*s,d*.489,.053,.211,d+.085,3.214,head,cornice)
 B(0,d-.016,3.117,w,.154,.185,head,cornice)
 const left=-.974,split=.791
 B(left*s,.192,.316,2.987,.152,2.696,0x304450,curtain,.283)
 for(let i=-1;i<=1;i++)B((left+i*1.421)*s,.311,.317,.082,.122,2.689,dark,cornice)
 B(left*s,.321,2.504,2.993,.104,.109,head,cornice)
 for(let q of duo){
  B(left*s+q*.156,.397,1.164,.052,.098,.694,chrome,cornice)
  B(left*s+q*.694,.263,2.916,.911,.374,.035,0xffe7bb,bulb,.633)
 }
 B(split*s,d*.397,.011,1.144,d*.865,3.183,pale,stone)
 if(code){
  const x=split*s,z=d*.846,c=0x147d91
  B(x,z,1.949,.658,.086,.593,c,cornice)
  for(let i=0;i<3;i++){
   const b=.63-.181*i
   for(let a of duo)B(x,z,2.224+a*(.316+i*.041),b,.085,.047,c,cornice)
  }
  lettering(x,z+.065,2.274,code,.553,.266,0xf1f4f2,false,true)
  B(x,z+.05,2.079,.342,.024,.032,0xc2d9d9,cornice)
 }
 B((r-.149)*s,d*.377,.105,.313,d*.773,3.119,pale,stone)
 const g=r-split-1.042
 for(let i=0;i<=6;i++){
  const x=split+.677+i*g/6
  B(x*s,.294,.358,.094,.221,2.723,0x495153,cornice)
 }
 const deck=compact?1.041:1.447
 B(0,deck*.5,.002,w-.026,deck,.321,stoneCol,stone)
 for(let i=0;i<3;i++){
  B(-.848*s,deck+.094+i*.272,.003,w-1.948,.301,.31-i*.101,i%2?0xc7c8c1:0xbdbdb9,stone)
 }
 B((r-.741)*s,deck+.421,.001,1.341,.867,.149,0xb6b7b3,stone)
 for(let q of duo){
  const x=(r-.741)*s+q*.592
  B(x,.846,.23,.052,.052,.894,chrome,cornice)
  B(x,deck+.798,.048,.062,.062,.785,chrome,cornice)
  overheadBar(x,.823,1.109,x,deck+.823,.812,.069,chrome)
 }
}

// 两舍间的铺地以 2026 年 9 月迎新和 11 月物业活动期间的照片为准。
// 竣工照只露出车棚与石栏一段，西北侧的位置、进深和节数是估计值。
// 两端仍敞开，黄路缘在厅前让出一整段平地。
function dushuFourthYard(){
 const before=seed
 reserve(58.662,234.066,109.781,57.706,.056)
 const paving='#b7b4ad',kerb=0xe1a320,steel=0x494f52
 const path=(ps,w,c,dashed=null,butt=false)=>track(ps.map(p=>dot(...p)),w,c,dashed,butt)
 const patch=(x,z,w,d,c,r=0,a=0)=>rect(...dot(x,z),w,d,c,A+a,r)
 const line=(x,z,u,v,w,c)=>path([[x,z],[u,v]],w,c,null,true)
 // 南北门外的窄带随外墙进退，南侧人行道与校区已有的斜路平行。
 path([[-41.233,-25.569],[-8.017,-25.569],[-7.931,-26.681],[-2.711,-26.681],[-2.613,-25.781],[38.844,-25.781]],1.663,paving)
 path([[-42.022,25.335],[-3.328,25.335],[-2.441,26.755],[40.315,26.755]],1.761,paving)
 path([[-39.959,30.509],[-15.028,27.829],[-5.161,26.766]],2.185,'#b3b2a5')
 path([[-40.613,-27.099],[-40.613,25.304]],3.368,paving)
 path([[40.438,-25.297],[40.438,26.623]],3.438,paving)
 patch(-.096,-.079,83.728,22.357,paving,.638)
 patch(2.096,11.729,9.244,5.732,paving,.496)
 // 顶棚旁的车道和弯回院内的沥青路。
 const drive=[[-44.573,-26.416],[-44.573,-6.926],[-44.398,-3.707],[-43.542,-1.492],[-41.305,-.554],[-38.288,-.022],[-24.506,-.022],[-10.76,.722],[1.022,.721],[11.478,-.39],[24.237,-.39],[33.182,.61],[49.036,.611]]
 path(drive,5.757,'#ddd7c6',null,true)
 path(drive,5.196,'#5e6060',null,true)
 path([[-60.916,-.166],[-43.861,-.166],[-38.224,-.022]],4.866,'#6e706e',null,true)
 path([[47.185,.603],[54.951,.605]],4.847,'#6e706e',null,true)
 path([[44.055,-28.862],[44.055,-2.882],[43.942,2.566],[44.137,28.181]],4.18,'#797b76',null,true)
 // 绿化岛的纵向黄边和端部短圆弧。
 function bed(x0,x1,z,r,marked,view){
  const w=x1-x0,u=(x0+x1)/2,t=marked?kerb:0xb2b0a4
  patch(u,z,w,r*2,marked?'#e8ae2b':'#b4b1a5',r)
  patch(u,z,w-.224,r*2-.238,'#94ae67',r-.114)
  const a=x0+r,b=x1-r
  for(let s of duo){
   B(u,z+s*(r-.049),.009,w-2*r+.019,.152,.161,t,cornice)
   const q=s===1?b:a
   for(let j=-3;j<3;j++){
    const point=k=>[q+s*(r-.052)*cos(k*PI/6),z+(r-.052)*sin(k*PI/6)]
    const [x,y]=point(j),[nx,ny]=point(j+1)
    stroke(x,y,nx,ny,.008,.157,.162,t,cornice,.054)
   }
  }
  const za=z+view*(r-.574)
  hedge(a-.098,za,b+.096,za,.734,.537,0x687b38)
  if(w>10)hedge(a+.517,za-view*.426,b-.94,za-view*.426,.509,.443,0x748a3f)
 }
 bed(-36.682,-13.989,-4.873,1.761,true,1)
 bed(-10.615,7.716,-4.741,1.61,true,1)
 bed(18.888,35.281,-4.983,1.66,true,1)
 bed(-35.278,-17.183,4.794,1.498,true,-1)
 bed(-15.751,-4.489,5.219,1.569,false,-1)
 bed(7.647,27.688,4.738,1.712,true,-1)
 bed(30.097,37.699,5.287,1.638,false,-1)
 // 立木有三面支撑、树池旁低矮的银色灯或红色水栓。
 for(let [i,x,z]of [[1,-32.168,-5.226],[2,-23.734,-5.368],[3,-16.687,-5.311],[4,-6.461,-5.226],[5,3.119,-5.269],[6,21.673,-5.49],[7,31.386,-5.248],[8,-29.469,5.288],[9,-19.892,5.042],[10,-9.768,5.547],[11,11.263,5.124],[12,19.016,5.191],[13,24.497,5.329],[14,34.027,5.552]]){
  const h=5.111+((i*7)%5)*.59
  tree(x,z,h,.296+(i%7)*.061,{trunk:.48,crown:.746})
  for(let k=0;k<3;k++){
   const dx=sin(2.094*k+.141),dz=cos(2.094*k+.141)
   overheadBar(x+dx*.758,z+dz*.756,.045,x+dx*.136,z+dz*.136,1.974,.081,0x97704a)
  }
  B(x,z,1.923,.398,.403,.122,0x6c5842,cornice)
 }
 for(let [x,z]of [[-28.71,-4.682],[-11.813,5.398],[6.043,-4.623],[23.104,5.246],[27.597,-4.81]]){
  B(x,z,.029,.143,.143,.737,0xc9ceca,cornice)
  B(x,z,.654,.197,.201,.136,0xd3e1da,bulb,.561)
  B(x,z,.78,.222,.218,.052,0x8e978f,cornice)
 }
 for(let [x,z]of [[-14.753,5.672],[19.83,-4.297]]){
  B(x,z,.013,.262,.251,.712,0xb23524,cornice)
  B(x,z,.587,.461,.194,.163,0xd24129,cornice)
  B(x,z,.723,.299,.31,.116,0xcf3322,cornice)
  B(x,z,.837,.201,.204,.067,0x9b3529,cornice)
 }
 for(let [x,z,s] of [[-35.143,-6.452,1],[-12.372,6.55,-1],[8.208,-6.249,1],[28.769,6.557,-1],[33.752,-6.312,1]]){
  B(x,z,.008,.163,.165,3.467,steel,cornice)
  B(x,z+s*.431,3.401,.181,.963,.145,steel,cornice)
  B(x,z+s*.587,3.367,.152,.683,.057,0xffe2ae,bulb,.809)
 }
 // 出入口地面可见浅色铺装和黄色泊位线。未能辨清的地面小字略去。
 for(let [x,z]of [[-22.194,-.027],[23.194,-.304]]){
  const w=6.486
  for(let s of duo){
   line(x-w*.5,z+s*1.661,x+w*.5,z+s*1.661,.097,'#ddbd69')
   line(x+s*w*.5,z-1.701,x+s*w*.5,z+1.701,.096,'#ddbd69')
  }
  path([[x-1.713,z],[x+1.717,z]],.364,'#b79e57',[.356,.296],true)
 }
 for(let x of [-2.481,13.871]){
  const z=x<0?.717:-.367
  for(let j=0;j<6;j++)patch(x,z-2.007+j*.805,2.388,.396,'#efeadf')
 }
 // 南侧老路的树带、矮栏和路口分段。不开横穿行人的连续围墙。
 for(let i=0;i<6;i++){
  const x=-33.871+i*4.114,z=28.166-(x+33.871)*.069
  bush(x+.217,z-.668,1.081,0x65914a)
 }
 for(let [x,h]of [[-37.352,7.451],[-13.779,4.828],[-9.316,8.673]]){
  const z=29.483-.066*(x+37.352)
  tree(x,z,h,.33+sin(x)*.11,{trunk:.729,crown:.896})
 }
 for(let [i,x]of [-5.651,.884,6.223,11.964,16.576,21.037,25.877,31.529,36.287].entries()){
  const z=30.193-.046*(x+5.651)
  const h=12.214-.472*sin(.889*i)+.853*(i%3)
  tree(x,z,h,.158+(i%5)*.067,{trunk:.593,crown:.843})
 }
 for(let [x,z]of [[-42.915,20.74],[48.128,23.69],[48.012,12.768],[48.042,-14.166]]){
  bush(x,z,1.643,0x709045)
 }
 at(-27.421,30.811,.106,()=>{
  for(let i=-11;i<=11;i++)B(i*.605,0,.027,.056,.056,.773,0xb8bfc0,cornice)
  for(let h of [.179,.643])B(0,0,h,13.418,.068,.062,0xd4d5cf,cornice)
 })
 // 老公寓西侧巷口的树带止于路缘，中间留出入院的缺口。
 for(let [i,z]of [-21.936,-15.011,-7.526,7.013,13.821,20.636].entries()){
  const x=50.106+.613*sin(1.712*i)
  tree(x,z,7.354+(i*11%5)*.742,.187+(i%5)*.081,{trunk:.764,crown:.874})
 }
 for(let s of duo)hedge(49.117,s*4.529,49.028,s*22.215,.811,.839,0x5b8139)
 // 迎新视频 10.88 秒。B08 楼西段靠窗停着自行车，树池外有长椅。
 for(let i=0;i<8;i++){
  const x=-26.481+1.391*i
  const palette=[0x3b474c,0x92aeb1,0x5d6e65,0xe0aa29,0xb6b5b3,0x446478]
  parkedCycle(x,8.118+.099*sin(1.127*i),1.377+.311*sin(.74*i),palette[i%6],i===2||i===7)
 }
 at(-12.37,7.547,.029,()=>{
  const iron=0x576061,oak=0xbc8b56
  for(let s of duo){
   B(s*.937,0,.011,.113,.477,.434,iron,cornice)
   B(s*.937,.238,.021,.091,.077,1.061,iron,cornice)
  }
  for(let i=0;i<3;i++)B(0,.17-.178*i,.433,2.593,.139,.071,oak,cornice)
  for(let h of [.718,.911])B(0,.209,h,2.532,.087,.154,oak,cornice)
 })
 dushuFourthCorner()
 seed=before
}

// 竣工报道西北角：带圆孔的浅石栏、玻璃顶、黑黄短桩和入口小灯。
function dushuFourthCorner(){
 const chalk=0xbdbab1,shade=0x9c9b93,cap=0xd1cfc1,steel=0x485156,post=0xdee1d6
 const paneBlue=0x9bc2bd,paint=0xe3a62f
 const patch=(x,z,w,d,c,r=0,a=0)=>rect(...dot(x,z),w,d,c,A+a,r)
 patch(-50.714,-14.913,5.538,19.759,'#c2bdae',.418)
 patch(-54.375,-11.263,4.532,13.261,'#8eaa69',1.119)
 patch(-57.882,-13.343,4.335,20.381,'#b9b4a8',1.011)
 patch(-55.882,-11.664,.973,12.553,'#bdbdb3',.28)
 patch(-57.826,-12.954,4.023,12.041,'#aaad9f',.216)
 // 短栏沿路边，方柱分段，正中是圆穿孔。保留通往院内的缺口。
 at(-55.831,-11.625,H,()=>{
  const d=2.886
  B(0,0,.008,d*4+.518,.521,.191,shade,stone)
  for(let i=-2;i<=2;i++){
   const x=i*d
   B(x,0,.163,.334,.357,.953,chalk,stone)
   B(x,0,1.073,.418,.419,.117,cap,cornice)
   B(x,0,1.181,.289,.29,.109,chalk,cornice)
   B(x,0,1.279,.178,.181,.057,cap,cornice)
   if(i===2)continue
   const c=x+d*.5
   B(c,0,.177,d-.316,.249,.163,chalk,stone)
   B(c,0,.803,d-.316,.254,.181,chalk,stone)
   B(c,0,.939,d-.239,.303,.101,cap,cornice)
   B(c,0,.177,d-.388,.38,.068,shade,cornice)
   for(let s of duo){
    B(c+s*.752,0,.331,1.044,.208,.48,chalk,stone)
    for(let j=0;j<2;j++)B(c+s*(.193-j*.034),0,.331+j*.384,.119,.226,.102,chalk,cornice)
   }
  }
 })
 // 浅绿玻璃顶和细银色框，朝车道一端留空。
 at(-50.714,-14.011,H,()=>{
  const n=8,step=2.142,w=step*n
  B(0,0,.03,w,3.685,.179,0x929a95,stone)
  B(0,0,.192,w-.153,3.288,.087,0x686f6e,cornice)
  for(let s of duo){
   B(0,s*1.684,.037,w+.034,.258,.246,0x9b9d98,stone)
   B(0,s*1.686,2.634,w+.142,.097,.135,post,cornice)
   B(0,s*1.686,.989,w+.078,.103,.06,0xbdd1cf,cornice)
   B(0,s*1.686,2.357,w+.078,.11,.088,0xc9dbd6,cornice)
  }
  for(let i=0;i<=n;i++){
   const x=-w*.5+i*step
   for(let s of duo)B(x,s*1.687,.171,.093,.106,2.551,post,cornice)
   B(x,0,2.647,.088,3.492,.091,post,cornice)
   if(i===n)continue
   B(x+step*.5,0,2.631,step-.074,3.289,.076,tint(paneBlue,.984+(i%4)*.066),pane,.117)
   for(let s of duo){
    if(s>0&&(i===0||i===n-1))continue
    const wet=(i%3)*.084
    B(x+step*.5,s*1.687,.267,step-.086,.046,.721,tint(paneBlue,.785+wet),pane,.115)
    B(x+step*.5,s*1.687,.987,step-.086,.042,1.679,tint(paneBlue,1.013+wet),pane,.298)
    B(x+step*.5,s*1.721,2.437,step-.099,.043,.201,0xaad2c8,pane,.314)
    B(x+.342,s*1.724,1.046,.081,.048,1.282,0xcfded7,cornice)
   }
  }
  for(let s of duo)B(s*w*.5,0,2.612,.104,3.527,.122,post,cornice)
 })
 for(let [x,z]of [[-54.454,-14.711],[-54.428,-10.297],[-54.566,-6.768],[-53.873,-17.093]]){
  bush(x,z,1.173,0x648143)
 }
 for(let [x,z]of [[-49.864,-5.365],[-48.239,-5.402],[-51.682,-5.387]]){
  B(x,z,.004,.161,.162,.901,0x272b30,cornice)
  for(let y of [.289,.671])B(x,z,y,.169,.174,.193,paint,cornice)
 }
 for(let [x,z]of [[-47.938,-5.389],[-41.753,-11.629]]){
  B(x,z,.007,.347,.448,1.008,steel,cornice)
  B(x,z,.991,.296,.368,.316,0x3b4449,cornice)
  B(x,z+.196,1.087,.16,.025,.152,0x85b7b1,bulb,.458)
 }
 for(let [x,z]of [[-47.726,-6.041],[-48.158,-19.397]]){
  B(x,z,.014,.129,.129,3.768,steel,cornice)
  B(x+.456,z,3.665,.993,.143,.129,steel,cornice)
  B(x+.623,z,3.61,.58,.103,.068,0xffe9be,bulb,.618)
 }
 patch(-44.544,-17.17,3.944,5.122,'#c29831')
 patch(-44.544,-17.17,3.718,4.873,'#5e6060')
 for(let i=0;i<3;i++)patch(-45.791+i*1.262,-17.156,.117,5.032,'#deb650',0,-.493)
}

function dushuhuSouthHome(no,w,outerDoor){
 const key=no,eastGroup=no.charAt(0)==='A'
 const cfgMap={
  B01:{dw:45,split:.59,south:'L',redW:'',redB:-1,oL:0,oR:2,idx:2},
  B02:{dw:45,split:.59,south:'L',redW:'L',redB:2,oL:2,oR:2,idx:3},
  B03:{dw:45,split:.60,south:'L',redW:'',redB:-1,oL:0,oR:1,idx:4},
  B04:{dw:45,split:.60,south:'L',redW:'L',redB:2,oL:2,oR:2,idx:5},
  A01:{dw:36,split:.57,south:'L',redW:'',redB:-1,oL:0,oR:2,idx:6},
  A02:{dw:36,split:.57,south:'L',redW:'L',redB:2,oL:2,oR:2,idx:7},
  A03:{dw:36,split:.58,south:'L',redW:'',redB:-1,oL:0,oR:1,idx:8},
  A04:{dw:36,split:.58,south:'L',redW:'L',redB:2,oL:2,oR:2,idx:9},
  A06:{dw:37,split:.58,south:'L',redW:'',redB:-1,oL:1,oR:1,idx:10},
  A07:{dw:37,split:.58,south:'L',redW:'',redB:-1,oL:1,oR:1,idx:11}
 }
 const cfg=cfgMap[key]||cfgMap.B02
 const W=w||cfg.dw,hw=W*.5
 const idx=cfg.idx

 const wallMain=0xebe9e1,wallBase=0xc8c7bf,plinthC=0x9a9da0,trimW=0xf2f0e8
 const railCol=0xd6dad8,railTop=0xe3e6e4,acLouver=0x9ba2a6,eaveDark=0x52565a
 const roofRidge=0x9f9a98
 const redWall=0xb14832,redDark=0x943b28,darkTrim=0x5b6066
 const glassS=0x334c58,glassN=0x3b5563,glassDoor=0x263b46

 const baseH=.36,f1H=3.00,flH=2.88,yTop=baseH+f1H+flH*4+2.07,eaveH=.34,yRoof=yTop+eaveH
 const flY=[baseH,baseH+f1H,baseH+f1H+flH,baseH+f1H+flH*2,baseH+f1H+flH*3,baseH+f1H+flH*4]

 const D=10.0,hD=D*.5
 const xSplit=-hw+W*cfg.split
 const xL0=-hw+.12,xR1=hw-.12
 const wL=xSplit-xL0,wR=xR1-xSplit
 const cxL=(xL0+xSplit)*.5,cxR=(xSplit+xR1)*.5
 const zcL=cfg.south==='L'?.75:-.75
 const zcR=cfg.south==='R'?.75:-.75

 // 确定性亮窗参数（绝不随机）
 function litV(a,b,c){return (((idx*19+a*11+b*7+c*5)%17)+1)/18}

 cover(cxL,zcL,wL+.4,D+.6,0,.95)
 cover(cxR,zcR,wR+.4,D+.6,0,.95)

 function buildWing(side,x0,x1,zc,isLong,orangeMode,hasRed,redBay,hasEntry){
  const ww=x1-x0,cx=(x0+x1)*.5,zf=zc+hD,zb=zc-hD
  const nb=W>=54?(isLong?7:5):W>=42?(isLong?6:4):(isLong?5:3)
  const bayW=ww/nb,sideCode=side==='L'?1:2

  // 1. 建筑主体、基座与檐口（6盒）
  // A06 西端一层是窗前的带顶停车位，靠砖柱放置四箱回收设备。
  const recess=no==='A06'&&side==='L'?2.121:0
  B(cx+recess*.5,zc,0,ww-recess,D,baseH,plinthC,stone)
  B(cx+recess*.5,zc,baseH,ww-recess,D,f1H,wallBase,stone)
  if(recess)for(let s of duo)B(x0+recess*.5,zc+s*(hD-.114),.015,recess,.228,baseH+f1H,wallBase,stone)
  B(cx,zc,baseH+f1H,ww,D,flH*4+2.07,wallMain,stone)
  B(cx,zc,yTop,ww,D+1.46,eaveH,trimW,cornice)
  B(cx,zf+.56,yTop-.10,ww,.24,.12,eaveDark)
  B(cx,zb-.56,yTop-.10,ww,.24,.12,eaveDark)

  // 2024 年航拍 114 秒和 117.74 秒。A 组有两道错开的坡屋顶，
  // 西端山墙后退，东端是平的检修台，南坡上半段一整排集热器。
  if(eastGroup){
   const dir=side==='L'?-1:1,dx=side==='L'?1.517:2.057
   const a=x0+(side==='L'?dx:.13),b=x1-(side==='R'?dx:.19)
   const r=5.64,rise=isLong?2.47:2.36,rim=yRoof+.013,high=rim+rise,escaped=dir<0?a:b
   dushuResidenceRoof(a,b,zc,r,rim,rise)
   // 山尖小暗窗、边上的短灰百叶与平台边沟。
   at(escaped,zc,dir*H,()=>{
    B(0,.014,rim+.184,1.65,.101,1.452,0x293e49,curtain,.313)
    B(0,.082,rim+.149,.072,.081,1.441,0xc9cec9)
    B(0,.055,rim+.146,1.795,.156,.094,0xced0c8,cornice)
    B(1.584,.051,rim+.369,.707,.094,.498,0x676967,screenWall)
    B(0,dx*.489,rim-.114,10.891,dx,.133,0x8b8a85,roof)
    B(0,dx-.134,rim-.028,10.784,.219,.208,0xb0b1a9,cornice)
    for(let u of duo)B(u*5.229,dx*.502,rim-.037,.221,dx,.234,0xc7c6bc,cornice)
    if(dir>0){
     B(.967,dx*.443,rim-.003,1.477,.773,.225,0x747878,screenWall)
     B(.967,dx*.44,rim+.196,1.528,.842,.068,0xb9bab0,cornice)
    }
   })
   // 倾角沿用瓦面。集热器从屋脊下方留出一条窄边，只占南坡靠上约四成。
   const n=isLong?27:18,spread=(b-a)*(isLong?.893:.831),cx=.5*(a+b)+dir*.122
   const first=.364,last=2.681,q=hypot(r,rise)*(last-first)/r
   const dz=.5*(first+last),slope=atan2(rise,r),dw=spread/n
   for(let j=0;j<n;j++){
    const x=cx+(j+.5-n*.5)*dw
    B(x,zc+dz,high-rise*dz/r+.026,q,dw-.063,.107,j%3?0x647079:0x505c66,solarCollector,slope,H)
    if(j%2===0)overheadBar(x-dw*.391,zc+first,high-rise*first/r+.137,x-dw*.391,zc+last,high-rise*last/r+.137,.096,0xd2d6d0)
   }
   for(let t of [first,last])B(cx,zc+t,high-rise*t/r+.074,spread+.128,.122,.126,0xc7c8be,cornice)
  }else{
   // 球场南面的 B01 至 B04 没有 A 组屋脊下的集热器。
   // 长翼向南错出，两段坡顶之间是黑灰色平沟。东端检修台较深。
   const north=no==='B02'||no==='B04'
   const stepIn=isLong?(north?.934:1.214):.261
   const start=x0+(isLong?.717:.179),end=x1-(isLong?stepIn:north?2.199:1.835)
   const span=5.639,rise=isLong?2.542:2.438,rim=yRoof+.014
   dushuResidenceRoof(start,end,zc,span,rim,rise)
   const dir=isLong?-1:1,cap=isLong?start:end,ext=isLong?start-x0:x1-end
   at(cap,zc,dir*H,()=>{
    B(0,.061,rim+.141,1.637,.133,1.445,0x34444e,screenWall)
    B(0,.125,rim+.124,1.832,.129,.094,0xe0ded2,cornice)
    B(0,.139,rim+.129,.099,.092,1.406,0x939993)
    B(0,ext*.5,rim-.053,11.137,ext,.082,0x82817d,roof)
    B(0,ext-.105,rim+.019,11.151,.252,.22,0xbcbdb6,cornice)
    for(let k of duo)B(k*5.469,ext*.5,rim+.022,.157,ext,.197,0xb4b6b0,cornice)
    if(!isLong){
     // 南边两幢的东头平顶抬高，背面爬藤越过挑檐。北边两幢只露低平台。
     const raised=no==='B02'?1.748:no==='B01'?1.461:0
     if(raised){
      B(.881,ext*.5,rim+.023,7.579,ext,raised,0x545e5e,fired)
      B(.883,ext*.5,rim+raised,7.712,ext+.166,.112,0x969c96,roof)
      for(let s of duo)B(.883+3.791*s,ext*.5,rim+raised+.094,.127,ext+.128,.208,0xb5b7b0,cornice)
      B(.841,ext-.027,rim+raised+.112,7.482,.149,.174,0xb7b8ad,cornice)
     }
     const base=rim+(raised?raised+.111:0)
     B(2.053,.737,base+.021,1.167,.88,.295,0x555959,screenWall)
     B(2.046,.743,base+.305,1.27,.991,.082,0xbfc0b7,roof)
     for(let x of [-.461,-1.853,-3.876]){
      const y=x<-3?rim:base
      B(x,.677,y+.019,.38,.374,.227,0x777773,stone)
      B(x,.676,y+.194,.447,.435,.096,0xd7d4c7,cornice)
     }
    }
   })
   if(isLong){
    B(x1-stepIn*.5,zc-.036,rim-.062,stepIn+.082,10.959,.117,no==='B03'?0x30363f:0x6b6a63,roof)
    for(let s of duo)B(x1-stepIn*.497,zc+s*5.413,rim+.046,stepIn+.107,.226,.235,0xc4c5bb,cornice)
    B(x1-.221,zc,rim+.043,.088,10.618,.128,0xa7a6a2)
   }
  }

  if(eastGroup){
   // 每层两段退凹玻璃窗带（6*2=12盒）
   const segW=ww*.485
   for(let j=0;j<6;j++){
    let wy=flY[j]+(j===0?.74:.38),wh=j===0?1.86:j===5?1.397:2.24
    for(let s of duo){
     if(no==='A04'&&isLong&&s>0&&j===0)continue
     let sx=cx+s*(ww*.25)
     B(sx,zf+.06,wy,segW,.12,wh,tint(glassS,.94+.10*((j+s+idx)%3)),sash,litV(sideCode,j,s>0?2:1))
    }
   }
   for(let j=1;j<6;j++){
    let y=flY[j]
    B(cx,zf+.34,y,ww,.68,.24,trimW,cornice)
    if(j<5)B(cx,zf+.507,y+.223,ww-.164,.118,.395,trimW,stone)
    if(j<5)B(cx,zf+.559,y+.59,ww-.24,.07,.41,railCol,25)
    if(j<5)B(cx,zf+.55,y+1.00,ww-.16,.08,.09,railTop,cornice)
   }
   for(let i=0;i<=nb;i++){
    const px=x0+i*bayW+(i===0?.16:i===nb?-.16:0)
    B(px,zf+.35,flY[1],.30,.70,flH*4+2.07,wallMain,stone)
   }

   for(let i=0;i<nb;i++){
    if(hasRed&&i===redBay)continue
    let bx=x0+(i+.5)*bayW
    let alt=(i+sideCode)%2===0
    // 橙格置于每格偏侧，留出半格通透护栏与玻璃
    let ox=bx+(side==='L'?.21:-.21)*bayW
    let ow=orangeMode===1?(alt?bayW*.26:bayW*.23):bayW*.248
    let col=alt?0xb6543a:0xc86949
    let mat=fired
    for(let j=1;j<5;j++){
     B(ox,zf+.584,flY[j]+.736,ow*.909,.158,1.864,col,mat)
    }
   }

   // A 组临南的宽白色栏板在灰瓦檐下连续展开。每开间有竖砖板，
   // 靠近阳台深处的晾晒杆和折叠衣物只在少数格子里可见。
   {
    for(let j=1;j<=5;j++){
     const y=flY[j]
     B(cx,zf+.593,y-.085,ww-.133,.228,j===5?.327:.862,trimW,cornice)
     B(cx,zf+.696,y+(j===5?.222:.735),ww-.197,.082,.063,0xc3c7c6)
    }
    for(let j=0;j<nb;j++){
     if(hasRed&&j===redBay)continue
     const bx=x0+(j+.5)*bayW
     for(let t=1;t<5;t++){
      const y=flY[t],num=(j*19+t*7+idx*11+sideCode*9)%37
      B(bx,zf+.412,y+2.368,bayW-.371,.058,.056,0xa3a6a0)
      if(num<17){
       const x=bx+(side==='L'?-.19:.19)*bayW+(num%4)*.058
       B(x,zf+.403,y+2.213,.053,.067,.185,railCol)
       const hue=[0x96bbcc,0xc4ae98,0x788790,0xc88d87,0x537294,0xd9d3c7,0x97a59e,0xd2c6ad][num%8]
       B(x,zf+.403,y+1.386,.586,.086,.834,hue)
       B(x,zf+.399,y+1.871,.832,.108,.284,hue)
      }
     }
    }
   }
   // 2F-5F 阳台内嵌空调百叶罩（空调罩，错列排布）
   const acCols=W>=42?(isLong?[0,2,4]:[1,3]):(isLong?[0,3]:[0,2])
   for(let ci of acCols){
    let cIdx=min(nb-1,ci)
    if(hasRed&&cIdx===redBay)cIdx=max(0,cIdx-1)
    let ax=x0+(cIdx+.5)*bayW+(side==='L'?-.27:.27)*bayW
    for(let j=1;j<5;j++){
     B(ax,zf+.30,flY[j]+.28,.82,.32,1.12,acLouver,screenWall)
    }
   }

   // 首层南立面腰线与基座柱墩（4盒）
   B(cx,zf+.14,baseH+f1H-.16,ww,.28,.16,trimW,cornice)
   for(let k=0;k<3;k++){
    if(no==='A04'&&isLong&&k===2)continue
    let bx=x0+ww*(k+1)/4
    B(bx,zf+.12,baseH,.42,.24,f1H-.16,wallBase,stone)
   }

   let redX=cx
   if(hasRed){
    redX=x0+(redBay+.5)*bayW
    const rw=min(2.56,bayW*.59)
    for(let s of duo)B(redX+s*(rw*.5-.26),zf+.65,baseH,.52,.40,yTop-baseH,redWall,fired)
    // 顶部与底部砖红横框 + 檐口小红女儿墙
    B(redX,zf+.65,yTop-.52,rw,.40,.52,redWall,fired)
    B(redX,zf+.65,baseH,rw,.40,.56,redDark,fired)
    B(redX,zf+.72,yRoof,rw+.08,.26,.36,redWall,fired)
    // 退凹深色玻璃腔体（立于阳台护栏外侧，无穿插）
    B(redX,zf+.74,baseH+f1H+.21,rw-1.02,.08,yTop-baseH-f1H-.734,glassDoor,curtain,.68)
    // 五层楼梯平台红白横档
    for(let j=1;j<6;j++){
     B(redX,zf+.78,flY[j]+.08,rw-.98,.10,.32,j%2?trimW:redWall,cornice)
    }
   }

   if(hasEntry){
    const ex=hasRed?redX:x0+(floor(nb*.5)+.5)*bayW
    // 两级浅石踏步
    B(ex,zf+.98,0,4.5,.56,.16,0xcbc8bf,stone)
    B(ex,zf+.48,0,4.5,.56,.34,0xd6d3cb,stone)
    // 玻璃门与银灰门框
    B(ex,zf+.578,baseH,2.32,.24,2.82,glassDoor,curtain,.76)
    B(ex,zf+.7,baseH+2.18,3.2,.10,.12,railTop)
    B(ex,zf+.7,baseH,.10,.10,2.82,railTop)
    B(ex,zf+.67,baseH+2.84,4.5,1.32,.26,trimW,cornice)
    B(ex,zf+.67,baseH+3.10,4.56,1.34,.08,roofRidge,roof)
    for(let s of duo)B(ex+s*2.02,zf+1.08,baseH,.22,.22,2.84,darkTrim,stone)
    B(ex,zf+.88,baseH+2.78,.56,.32,.06,0xfff2cc,bulb,.85)
   }
  }else{
   // 航拍 114、117.74 秒。西翼横窗有六块橙色墙板，东翼四块。
   // B02、B04 西翼第三块是通高的砖框。最西两层花窗有一根窄红柱。
   const bays=isLong?6:4,step=isLong?ww/7:ww/4.64
   const tintGlass=0x344856,gloss=0xa3acae,pale=0xebece8,base=0xc6c7c0
   const stairX=x0+step*2.823
   for(let j=0;j<6;j++){
    const y=flY[j],top=(j===5?yTop:flY[j+1])
    const sill=j===0?.592:j===5?.335:1.044,head=j===5?.194:.431
    B(cx,zf+.102,y,ww-.022,.319,sill,pale,stone)
    B(cx,zf+.093,y+sill,ww-.26,.272,top-y-sill-head,tint(glassS,1.022+.046*(j%3)),sash,litV(1,j,sideCode))
    B(cx,zf+.196,top-head,ww-.194,.469,head,wallMain,stone)
    B(cx,zf+.287,y+sill-.056,ww-.096,.229,.089,j===5?0xb0b5b7:0xd2d5d3,cornice)
    if(j<5)B(cx,zf+.231,top-head-.307,ww-.213,.12,.053,gloss)
    // 阁楼下方是连续高窗，侧边有小片白色通风扇。
    if(j===5)for(let m=1;m<(isLong?13:8);m++){
     const x=x0+ww*m/(isLong?13:8)
     B(x,zf+.278,y+sill,.124,.176,1.523,0xd7dbda)
     if(m%3===1)B(x-.367,zf+.238,y+sill+.314,.562,.14,.678,0x898f92,screenWall)
     if((m+idx)%3===1){
      B(x+.413,zf+.246,y+sill+.239,.663,.084,1.047,0x27363d,6)
      B(x+.463,zf+.351,y+sill+.246,.577,.085,1.087,0x496371,curtain,.319,.338)
      B(x+.672,zf+.327,y+sill+.318,.111,.287,.065,gloss)
     }
    }
    if(j>0&&j<5){
     for(let k=0;k<bays;k++){
      const x=x0+(k+1)*step
      if(hasRed&&k===2)continue
      if(isLong&&k===0&&j<4)continue
      B(x,zf+.288,y+sill-.02,step*.197,.169,top-y-sill-head+.026,k%2===0?0xbe6743:0xb4583a,fired)
     }
     // 空调罩落到白色窗间墙中。窄格间距跟开间一致，和橙色墙芯错半格。
     const count=bays+(isLong?1:0)
     for(let k=0;k<count;k++){
      const x=x0+step*(k+.5)
      if(isLong&&k===0&&j<4)continue
      if(hasRed&&k===3)continue
      B(x,zf+.298,y+.133,step*.144,.233,1.926,0x545e64)
      B(x,zf+.418,y+.205,step*.127,.143,1.787,0x7e888c,screenWall)
      B(x,zf+.399,y+.127,step*.163,.207,.101,0xc4c7c4,cornice)
      for(let t=0;t<4;t++)B(x,zf+.493,y+.387+t*.437,step*.115,.044,.062,t%2?0x929899:0x878f92)
      if((k*17+j*13+idx)%7===3){
       B(x+.773,zf+.34,y+1.097,.677,.217,1.31,0x374e5b,curtain,.384,.111)
       B(x+.853,zf+.476,y+1.217,.049,.066,.52,0xb6bab7)
      }
     }
    }
   }
   for(let x of [x0+.237,x1-.216])B(x,zf+.247,baseH,.436,.481,yTop-baseH,wallMain,stone)
   for(let i=0;i<=bays;i++){
    const x=x0+step*(i+.452)
    B(x,zf+.288,baseH+.411,.104,.193,2.166,base)
   }
   if(isLong){
    const cx=x0+.553*step
    B(cx,zf+.491,baseH,.962*step,.18,flY[4]-baseH,0x39434e)
    for(let j=0;j<4;j++){
     const h=flY[j+1]-flY[j]
     for(let s of duo){
      const x=cx+s*step*.217
      B(x,zf+.583,flY[j]+.153,step*.385,.139,h-.283,tintGlass,curtain,.226+j*.101)
      B(x,zf+.688,flY[j]+.186,.051,.096,h-.345,gloss)
      B(x,zf+.661,flY[j]+1.749,step*.401,.083,.084,gloss)
     }
     B(cx,zf+.647,flY[j+1]-.178,step*.988,.228,.201,pale,cornice)
    }
    for(let k of [-1,0,1])B(cx+k*step*.459,zf+.679,baseH,.151,.227,flY[4]-baseH,pale,stone)
    if(hasRed){
     for(let k of duo)B(cx+k*.197,zf+.704,flY[1]+.123,.172,.13,flY[4]-flY[1]-.274,0xa6442e,fired)
    }
   }
   if(hasRed){
    const w=2.152,y0=baseH+.062
    B(stairX,zf+.472,y0,w,.32,flY[5]-y0,0x272e3a)
    for(let s of duo)B(stairX+s*(w-.449)*.5,zf+.698,y0,.47,.573,flY[5]-y0,0xa3402e,fired)
    B(stairX,zf+.696,flY[5]-.252,w,.592,.46,0xb24c34,fired)
    for(let j=0;j<5;j++){
     const y=flY[j]+.146
     B(stairX,zf+.677,y,w-.934,.121,2.296,0x2f4556,curtain,.266+.138*(j%3))
     B(stairX,zf+.747,y+.923,w-.914,.104,.071,gloss)
     B(stairX,zf+.763,y,.084,.094,2.268,gloss)
     B(stairX,zf+.746,y-.039,w-.896,.224,.356,j%2?0xeee8d6:0xbbbfb9,cornice)
    }
   }
   if(hasEntry){
    // 朝南的小门仍沿用原楼位。只保留两级踏步，不把共用大门移到长边。
    const x=x0+step*3.501
    B(x,zf+.786,0,3.839,.714,.174,0xb6afa5,stone)
    B(x,zf+.343,.019,3.587,.682,.352,0xd2cbbf,stone)
    B(x,zf+.512,baseH,2.716,.211,2.567,0x334a56,curtain,.584)
    for(let k=-1;k<=1;k++)B(x+k*1.306,zf+.671,baseH,.082,.126,2.59,gloss)
    B(x,zf+.676,2.538,2.673,.202,.083,gloss)
    B(x,zf+.789,2.94,3.827,1.584,.215,pale,cornice)
    B(x,zf+.792,3.149,3.902,1.651,.079,0x9e9b92,roof)
    B(x,zf+1.078,2.873,.727,.214,.079,0xffedc1,bulb,.62)
   }
  }

  const nStrips=isLong?2:1
  for(let j=0;j<6;j++){
   if(no==='A04'&&!isLong&&j===0)continue
   let wy=flY[j]+(j===0?.86:.88),wh=j===0?1.68:j===5?.934:1.58
   for(let s=0;s<nStrips;s++){
    let sw=isLong?ww*.46:ww*.88
    let sx=isLong?cx+(s===0?-.24:.24)*ww:cx
    B(sx,zb-.06,wy,sw,.12,wh,tint(glassN,.94+.08*((j+s+idx)%3)),sash,litV(sideCode+3,j,s))
   }
  }
  // 北侧 2F-6F 连续水平窗台压线（5盒）
  for(let j=1;j<6;j++){
   B(cx,zb-.14,flY[j]+.72,ww-.08,.26,.18,trimW,cornice)
  }
  // 北侧竖向壁柱（长翼4盒、短翼3盒）
  const np=isLong?4:3
  for(let k=0;k<np;k++){
   let px=x0+ww*(k+.5)/np
   const foot=no==='A04'&&!isLong&&k>0?4.185:baseH
   B(px,zb-.11,foot,.42,.22,yTop-foot,wallMain,stone)
  }
  if(isLong){
   const sx=cx+(side==='L'?.08:-.08)*ww
   const stCol=!cfg.redW?redWall:darkTrim
   const stMat=!cfg.redW?fired:stone
   B(sx,zb-.27,baseH,3.1,.54,yTop-baseH+.22,stCol,stMat)
   B(sx,zb-.56,baseH+.80,1.45,.08,yTop-baseH-1.50,glassDoor,curtain,.62)
   for(let j=1;j<5;j++)B(sx,zb-.58,flY[j]+.12,1.62,.10,.26,trimW,cornice)
   B(sx,zb-.28,yTop+.22,3.24,.60,.16,roofRidge,roof)
  }else{
   const bx=cx+(side==='L'?-.16:.16)*ww
   B(bx,zb-.12,baseH+f1H,1.6,.24,flH*4+2.07,darkTrim,stone)
   B(bx,zb-.25,baseH+f1H+.4,1.0,.08,flH*4.361,glassDoor,curtain,.52)
   if(no==='A04')dushuBankCourt(bx,zb)
   else{
    B(bx,zb-.12,baseH,2.1,.24,2.65,glassDoor,curtain,.64)
    B(bx,zb-.40,baseH+2.68,2.9,.76,.22,trimW,cornice)
    B(bx,zb-.40,baseH+2.90,2.96,.78,.06,roofRidge,roof)
    B(bx,zb-.36,0,2.7,.68,.20,0xcbc8bf,stone)
   }
  }
  if(no==='A04'&&isLong)dushuA04Parcels(x1,zf)
  const acNx=cx+(isLong?(side==='L'?-.36:.36):(side==='L'?.30:-.30))*ww
  for(let j=1;j<5;j++){
   B(acNx,zb-.28,flY[j]+.95,1.18,.52,.82,0xedeae0,condenser)
  }
 }

 // 贴着公共门厅的长翼不再开朝南的独立门。
 const isLLong=cfg.split>=.5
 buildWing('L',xL0,xSplit,zcL,isLLong,cfg.oL,cfg.redW==='L',cfg.redB,outerDoor&&cfg.south==='L')
 buildWing('R',xSplit,xR1,zcR,!isLLong,cfg.oR,cfg.redW==='R',cfg.redB,outerDoor&&cfg.south==='R')

 for(let side of ['L','R']){
  const isW=side==='L',zc=isW?zcL:zcR
  // 从球场和食堂看西山墙，深色灰砖间有细白横带、短窗和一条常青藤。
  if(eastGroup){
   const sign=isW?-1:1
   at(sign*hw,zc,sign*H,()=>{
    if(isW){
     diningDormEnd(D,yTop,baseH+f1H,flH,false,idx===10?3.118:idx===11?3.99:0)
     if(no==='A07')dushuClinicFace()
     if(no==='A06')dushuSortSite()
     if(idx<10){
      const c0=(idx===9?2.815:idx===8?-1.749:-2.573),k=idx%3
      for(let j=0;j<13;j++){
       const w=1.47+((19*j+idx)%7)*.207
       const x=c0+sin(j*1.28+k)*.328
       const h=.794+j*1.17
       B(x,.317,h,w,.191,1.299,j%3?0x335e3b:0x42733d,leaf)
       if(j%3!==1)B(x+cos(j*1.716)*w*.4,.395,h+.312,.865,.171,.931,0x518348,leaf)
      }
     }
    }else songtaoEnd('A04',D,yTop,baseH+f1H,flH)
   })
   continue
  }
  // 朝林荫道的西端有一列玻璃横窗，东头的藤蔓一直爬到检修台。
  at(isW?-hw:hw,zc,isW?-H:H,()=>{
   const cap=0xe2e1d8,side=0x626666,trim=0xa8b2af
   const sign=isW?1:-1
   B(0,-.142,.081,D+.041,.332,yTop-.067,side,fired)
   for(let j=0;j<6;j++){
    const y=flY[j],top=j===5?yTop:flY[j+1]
    B(0,.027,top-.232,D+.11,.287,.218,cap,cornice)
    B(sign*3.778,.114,y+.129,1.449,.194,top-y-.423,0x374f5d,curtain,.327+.1*(j%4))
    B(sign*3.876,.225,y+.117,.067,.068,top-y-.331,trim)
    B(sign*3.778,.215,top-.746,1.563,.115,.072,trim)
    if(j===0||j>3)continue
    B(-sign*.566,.093,y+.381,4.683,.182,1.92,0x465660,sash,.277+.13*j)
    for(let k=-2;k<=2;k++)B(-sign*.566+k*.831,.187,y+.362,.059,.125,1.978,trim)
    B(-sign*.566,.163,y+.271,4.947,.302,.128,cap,cornice)
   }
   B(sign*2.761,.072,.209,.213,.222,yTop-.176,0xd2d6d1)
   if(!isW){
    const track=idx===2||idx===5?-1:1
    dushuClimber(track*2.251,.273,no==='B01'||no==='B02'?18.21:15.746,2.51,idx*2.12)
    dushuClimber(track*3.041,.309,13.27,1.851,idx*4.735)
    if(no==='B01'||no==='B03')dushuClimber(-track*3.141,.261,11.305,1.139,idx*.854)
   }
  })
 }

 B(xSplit,max(zcL,zcR)+hD-.62,baseH,.24,1.32,yTop-baseH,darkTrim,stone)
 B(xSplit,min(zcL,zcR)-hD+.62,baseH,.24,1.32,yTop-baseH,darkTrim,stone)
 B(xSplit,(zcL+zcR)*.5,yRoof,.09,D-2.4,eastGroup?1.85:.191,eaveDark,stone)
}

// North wing of the second-phase humanities precinct. Both departments
// are in 1005. The road passes under the raised west end of the long bar.
function humanitiesComplex(){
 const lead=0x484f56,wall=0xe0e0da,alum=0xe8e7dd,rail=0xb4bcbb,steel=0x797f82,brick=0xbe674b
 const blue=0x2e454f,grey=0x82878b,slab=0x99958e,shades=0xbfc2bb
 // 文综楼1005的临水南面和面向广场的西面都有四列百叶，顶层是一整排内退的红砖外廊。
 function pondFace(west=false){
  const left=-164.77,w=west?20.84:23.542,screen=west?1.924:2.164,step=(w-4*screen)/14
  const y1=4.968,y2=16.144
  at(...(west?[-175.621,146.788,-H]:[left,154.777,0]),()=>{
   if(west)B(w*.5,-.438,0,w,.898,20.64,lead,fired)
   B(w*.5,.214,y1,w,.466,y2-y1,0xedeae0,stone)
   B(w*.5,.44,4.443,w+.099,1.178,.568,0xbcbdba,6)
   let u=0
   for(let [i,count] of [2,3,4,3,2].entries()){
    const mid=u+step*count*.5
    // 底层红砖柱托住浅灰托板，相邻小窗有深浅两种窗扇。
    for(let k=0;k<count;k++){
     const v=u+step*.5
     B(v,.088,.608,step-.173,.221,3.859,blue,15,(i+k*.31)%1)
     B(u,.247,.39,.321,.615,4.108,brick,fired)
     B(u,.249,.017,.356,.673,.732,rail,stone)
     B(u,.238,2.297,.333,.671,.124,lead,6)
     for(let f=0;f<3;f++){
      const y=y1+f*3.657+.539
      const glass=(i*3+k+f*2)%5===1?0xa2b1b5:0x3c515c
      B(v,.501,y,step-.27,.224,1.976,glass,30,((f+2*k+i*3)%11)/11)
      B(v,.608,y-.094,step-.144,.207,.105,rail,6)
     }
     B(u,.659,y1,.196,.467,y2-y1,alum,stone)
     u+=step
    }
    B(u,.65,y1,.193,.449,y2-y1,alum,stone)
    if(i%2===1){
     B(mid,1.075,0,count*step-.159,.832,.339,slab,stone)
     B(mid,1.075,.337,count*step-.236,.76,.367,0x668949,2)
    }
    if(i===4)break
    const v=u+screen*.5
    B(v,.402,.456,screen,.612,y2-.478,lead,stone)
    for(let f=0;f<4;f++){
     let y=f===0?.531:y1+(f-1)*3.687
     B(v,.732,y,screen-.125,.17,3.54,0x39444b,stone)
     for(let j=0;j<7;j++)B(v,.895,y+.161+j*.497,screen-.103,.472,.092,0xa3a9a7,6)
     B(v,.924,y+3.546,screen-.066,.497,.138,rail,6)
    }
    u+=screen
   }
   // 深色落地窗置于栏杆之后，侧墙红砖在走近时可见。
   B(w*.5,.482,y2-.084,w+.172,1.127,.446,alum,6)
   B(w*.5,.492,19.797,w+.154,1.134,1.086,alum,stone)
   for(let j=0;j<8;j++){
    const b=w/8,x=(j+.5)*b
    B(x,.164,16.458,b-.149,.366,3.352,0x8c4d41,fired)
    B(x-.396,.377,16.516,b-.991,.133,3.166,0x233641,15,j*.117)
    B(x+.782,.638,16.496,.166,.591,3.309,0x965247,fired)
    if(west&&(j===2||j===5||j===6))B(x+.174,.659,16.594,.943,.52,.81,shades,condenser)
    B(x-.402,.49,16.538,.087,.143,3.172,lead,6)
    B(x,.592,19.701,b-.183,.953,.108,0x979b99,6)
    B(x-.5*b,.553,16.413,.241,1.015,3.441,alum,stone)
    B(x,.967,16.513,b-.261,.126,.662,0x465057,screenWall)
    B(x,1.01,17.378,b-.163,.129,.103,lead,6)
    for(let k of [-1,0,1])B(x+k*.728,1.001,16.509,.066,.073,.879,lead,6)
   }
   B(w,.558,16.464,.244,1.022,3.449,alum,stone)
   if(west){
    B(w-.071,1.009,1.731,.151,.189,19.277,shades,6)
    B(w-.077,.791,.269,.166,.189,1.558,shades,6)
    B(w-.088,.967,1.712,.158,.418,.216,rail,6)
    return
   }
   // 两侧转接位置用窄带窗，东端是灰砖实墙和一列深色竖窗。
   for(let side of duo){
    const x=side<0?-1.047:w+1.117
    for(let f=0;f<5;f++){
     const y=f===0?.611:y1+(f-1)*3.68
     B(x,.191,y,2.072,.421,3.779,0xbec5c1,stone)
     B(x,.479,y+.422,2.034,.211,2.486,blue,15,.344+f*.143)
     for(let k of duo)B(x+k*.341,.574,y+.409,.063,.074,2.499,rail,6)
     B(x,.528,y+.967,2.08,.175,.113,rail,6)
    }
   }
   const end=27.483,blade=w+2.174
   B((end+blade)*.5,.246,.025,end-blade,.522,20.937,0x808389,fired)
   B(blade+.81,.521,.365,1.623,.171,20.547,0x4e555d,fired)
   for(let f=0;f<5;f++){
    const y=f===0?.77:y1+.439+(f-1)*3.713
    B(blade+.82,.667,y,1.146,.212,2.504,0x273a46,15,.168+.114*f)
    B(blade+.82,.731,y-.148,1.315,.24,.137,0x898c90,6)
    B(blade+.82,.718,y,.087,.18,2.512,steel,6)
   }
  })
 }
 // 广场北面的长楼，白墙窄窗接到深灰色的玻璃门厅，再由成组横向遮阳板一直延伸到内院。
 function humanitiesPlaza(){
  const x=-193.855,z=134.6385
  at(-205.396,z,0,()=>{
   B(0,.143,.023,10.605,.3,20.791,alum,stone)
   for(let j=0;j<2;j++){
    const p=(j-.5)*5.067
    for(let f=0;f<5;f++){
     const y=.983+f*3.943
     B(p,.321,y,4.769,.228,2.385,0x3e606f,sash,.231+.137*f+.091*j)
     B(p,.411,y-.158,4.899,.482,.156,shades,6)
     if(j===1&&(f===2||f===3))B(p+1.716,.873,y+.306,.937,.856,.766,rail,condenser)
    }
   }
   B(0,.582,.483,1.942,.617,18.991,steel,screenWall)
   for(let i=0;i<4;i++)B(0,.888,3.744+i*3.92,1.761,.139,.306,lead,6)
  })
  at(x,z,0,()=>{
   B(.017,.297,4.937,12.473,.661,15.987,0x5b656b,stone)
   for(let [y,h] of [[5.417,4.212],[10.551,8.726]]){
    B(0,.652,y,8.146,.241,h,0x245264,curtain,.683)
    B(0,.784,y+h*.393,8.123,.172,h*.324,0x32768a,curtain,.261)
    for(let j=0;j<=7;j++)B((j-3.5)*1.174,.942,y-.088,.114,.356,h+.169,0x39484c,6)
    for(let j=1;j<h/2;j++)B(0,.918,y+j*h/Math.ceil(h*.5),8.114,.223,.106,0x32464c,6)
    B(0,.824,y-.175,8.421,.671,.177,lead,6)
   }
   for(let s of duo)B(s*5.794,.674,4.953,.145,.282,15.865,steel,6)
  })
  // 东半段两层红砖基座，朝内院竖窄窗和灰砖柱交替排列。
  const left=-187.587,width=41.306,b=width/4
  at(left,z,0,()=>{
   B(width*.5,.209,.057,width,.468,10.445,0xa7513c,fired)
   B(width*.5,.248,10.502,width,.531,10.361,0x596167,stone)
   B(width*.5,.396,.018,width,.289,2.796,lead,fired)
   for(let j=0;j<4;j++){
    const u=(j+.5)*b
    B(u,.571,7.718,b-.336,.484,2.865,blue,curtain,.53+j*.097)
    for(let k=-2;k<=2;k++){
     const p=u+k*1.848
     B(p,.533,.47,1.208,.243,2.628,0x233844,sash,.341+.082*k)
     B(p,.491,4.055,.572,.183,1.554,0x392f2e,curtain,.146)
     B(p,.854,7.673,.341,.417,3.042,alum,stone)
    }
    const side=j===0?1.933:2.357
    B(u,.586,10.938,b-.281,.282,8.35,0x333e43,curtain,.321)
    B(u,.883,10.855,side,.441,8.491,0x778489,screenWall)
    for(let s of duo){
     const span=(b-side)*.5-.226
     const p=u+s*(side+span)*.5
     for(let f=0;f<10;f++)B(p,.982,11.081+.799*f,span,.666,.267,0xd9deda,6)
     B(p,1.041,11.013,.119,.707,8.098,steel,6)
    }
    B(j*b,.749,10.863,.18,.479,8.689,steel,6)
    if(j===0||j===2)B(u,1.007,13.926,side-.22,.286,.309,lead,6)
   }
   B(width*.5,.755,10.546,width,1.105,.309,lead,6)
  })
  // 航拍可见北翼屋面两座素色出屋面楼梯间及浅色风道。
  for(let [u,v,w,d] of [[-150.454,126.044,4.604,4.837],[-183.916,127.368,8.361,5.159]]){
   B(u,v,20.893,w,d,3.287,alum,stone)
   B(u,v,24.179,w+.197,d+.229,.175,steel,roof)
   B(u,v+d*.5,21.282,1.755,.21,1.988,lead,screenWall)
   B(u-w*.5-.106,v,20.972,.313,.913,2.537,rail,6)
  }
 }
 // 钟塔背后深灰色山墙向外折转，竖向浅色窗翅越过塔身仍可看到。
 function towerReturn(){
  at(-166.81,161.19,H,()=>{
   B(0,.109,4.969,12.997,.219,15.861,lead,fired)
   for(let f=0;f<5;f++){
    const y=f===0?.57:5.48+(f-1)*3.729
    B(0,.257,y,12.87,.212,f?2.392:3.721,blue,15,.194+.122*f)
    for(let j=0;j<=17;j++)B((j-8.5)*.746,.391,y-.053,.122,.491,f?2.501:3.83,f===2?steel:alum,6)
   }
  })
 }
 function face(width,bays,mode,seed,stilt=false){
  lineOf(bays,width,(x,b,i)=>{
   if(!stilt){
    B(x,.056,.44,b-.36,.237,3.822,blue,15,(i%3)*.44)
    B(x,.075,4.368,b+.01,.28,.73,brick,fired)
    B(x-b/2+.214,.24,.21,.534,.787,4.91,brick,fired)
    B(x-b/2+.214,.308,.014,.61,.963,1.26,lead,fired)
   }
   for(let j=0;j<3;j++){
    let y=j*4.001+5.092
    B(x,.087,y+.005,b-.213,.254,3.953,mode==='grid'?0x858a8b:grey,fired)
    B(x,.205,y+1.11,b-.756,.164,1.934,0x3a5160,j===0?14:30,((i*5+seed+j*4)%17)/17)
    if(mode==='grid'){
     for(let k=0;k<5;k++)B(x,.537,y+2.638+k*.178,b-.47,.78,.091,shades,6)
    }else if((i+j+seed)%3===0)B(x+.839,.582,y+.372,.934,.652,.62,0xd5d6d1,condenser)
   }
   B(x,.091,17.291,b-.18,.283,3.448,blue,15,((i*3+seed)%10)*.103)
   B(x-b*.5+.166,.44,17.001,.436,.949,3.91,alum,stone)
   B(x,.32,16.985,b+.006,.729,.369,alum,6)
   B(x,.47,20.297,b+.001,1.155,.49,alum,6)
  })
 }
 function piers(x,z,w,d){
  for(let a of duo)for(let b of duo){
   B(x+a*w*.44,z+b*d*.414,0,.785,.899,5.03,lead,fired)
   B(x+a*w*.44,z+b*d*.414,4.29,1.128,1.19,.749,slab,6)
  }
 }
 // Each bar has two independent long elevations and explicit end walls.
 function bar(x,z,angle,w,d,n,main,seed,stilt=false,level=0){
  at(x,z,angle,()=>{
   if(!stilt)cover(0,0,w,d)
   let top=20.818+level
   if(!stilt){
    B(0,0,.063,w,d,5.011,brick,fired)
    B(0,0,0,w+.092,d+.113,.48,lead,stone)
   }
   B(0,0,stilt?4.543:5.118,w,d,top-(stilt?4.543:5.118),wall,stone)
   B(0,0,4.673,w+.07,d+.718,.524,0x91938d,6)
   if(main!=='pond'&&main!=='return'&&main!=='plaza')at(0,d*.5,0,()=>face(w-.6,n,main,seed,stilt))
   if(main!=='return'&&main!=='pond')at(0,-d*.5,PI,()=>face(w-.63,n,'plain',seed+2,stilt))
   terrace(w,d,top,wall,0x898886)
  })
 }
 own('media',()=>at(0,-3.212,0,()=>{
  bar(-242.22,127.82,0,37.56,13.663,6,'plain',6)
  bar(-217.066,127.82,0,12.75,13.624,2,'grid',5,true,-.034)
  piers(-217.066,127.82,12.75,13.6)
  B(-250.2,121.68,.011,16.7,10.351,23.62,grey,fired)
  B(-250.2,116.5,2.173,14.811,.283,18.16,blue,15,.645)
  B(-250.2,121.58,23.598,17.19,10.78,.291,alum,6)
  at(-240,134.68,0,()=>{
   gateGlass(6.74,3.384,.926,0x2f4854,0xb1b6b3)
   B(0,1.293,3.38,9.04,3.019,.437,lead,6)
   B(0,1.232,3.8,9.153,3.335,.138,shades,6)
   B(0,1.132,0,9.091,2.684,.254,slab,stone)
   B(0,2.651,0,9.128,.633,.132,slab,stone)
  })
 }))
 own('literature',()=>{
  bar(-178.41,123.433,0,64.662,11.368,11,'plaza',4,false,.034)
  at(0,-5.5215,0,humanitiesPlaza)
  dushuArtsPassage()
  bar(-160.65,148.248,0,28.98,13.025,5,'pond',2,false,.057)
  pondFace()
  pondFace(true)
  // The return holding the tower steps south beyond the academic bar.
  bar(-170.876,161.19,-H,13.017,8.132,2,'return',5,false,.025)
  towerReturn()
  B(-170.861,167.704,4.99,8.12,.118,15.779,0xe8e6df,stone)
  B(-174.8,150.136,0,1.64,13.296,20.42,0xd8dbd5,stone)
  B(-174.933,149.151,20.397,1.852,13.57,.383,alum,6)
  at(-170.876,167.708,0,()=>{
   B(0,.147,0,8.036,.309,4.994,lead,fired)
   B(0,.308,2.568,8.04,.093,1.186,0xa45138,fired)
   for(let u of [-2.827,-1.564]){
    B(u,.341,.431,.849,.142,1.729,0x263c46,curtain,.39)
    B(u,.356,2.189,.982,.196,.117,steel,6)
   }
   B(0,.189,4.762,8.074,.411,.208,steel,6)
  })
  // 143 秒航拍中，深灰色楼梯间贴着西廊，窗缝上方有三片斜百叶。
  B(-175.332,144.584,.016,2.748,4.358,20.941,lead,fired)
  B(-175.279,144.612,20.919,2.94,4.581,.27,steel,roof)
  at(-176.716,144.587,-H,()=>{
   for(let i of [-1,0,1]){
    const v=i*.766
    B(v,.091,17.18,.397,.237,2.369,0x203443,curtain,.492)
    B(v,.242,17.279,.429,.219,.506,alum,6)
    overheadBar(v,.125,19.431,v,.432,18.201,.227,steel)
   }
   for(let x of duo)B(x*1.957,.093,.402,.192,.233,20.644,0x3a484e,stone)
   B(-1.896,.294,0,.14,.163,20.907,steel,6)
   B(0,.092,.043,4.317,.286,1.427,0xa65744,fired)
  })
  at(-193.855,129.097,0,()=>{
   B(0,.42,.21,10.292,.71,4.236,0x26414e,15,.472)
   for(let k=-3;k<=3;k++){
    B(k*1.327,.819,.274,.099,.097,3.881,steel,6)
    if(k===-2||k===0||k===2)for(let s of duo){
     const u=k*1.327+s*.178
     B(u,.906,1.171,.06,.095,.682,alum,6)
     for(let h of [1.193,1.775])B(u,.823,h,.054,.198,.057,shades,6)
    }
   }
   B(0,.857,3.159,10.272,.123,.132,rail,6)
   B(0,1.496,4.187,11.7,3.956,.462,brick,fired)
   B(0,1.492,4.644,11.966,4.047,.186,rail,6)
   for(let a of duo)B(a*5.14,2.958,0,.611,.663,4.244,0x4d5357,fired)
   B(0,1.648,0,11.53,3.83,.27,0xbdb7ae,stone)
   B(0,3.822,0,11.88,.632,.134,0xd0ccbb,stone)
   wallSign(0,3.566,3.864,'文综楼 1005',4.621,.721,0xa55d43,0xf4ebdd,false)
  })
 })
 stamp('artsClock',-162.903,162.464,0,humanitiesTower)
 // A single raised, two-storey corridor follows the east faces of 1001–1004.
 own('liberal',()=>{
  let start=158.812,end=205.301,w=4.62,d=end-start
  at(-227.4,(start+end)*.5,H,()=>{
   B(0,0,3.863,d,w,.362,lead,6)
   B(0,0,4.222,d-.08,w-.32,3.276,0x34434a,15,.49)
   B(0,0,7.476,d+.156,w+.143,.467,0xe0e0da,6)
   for(let i=0;i<=10;i++){
    let x=(i/10-.5)*d
    B(x,0,.083,.789,w-.622,4.335,0x55555a,fired)
    B(x,0,0,.949,w-.467,.241,0xb2a99a,stone)
    for(let a of duo){
     B(x,a*(w*.5-.053),4.114,.791,.535,3.839,brick,fired)
     B(x,a*(w*.5+.155),4.107,.824,.207,.248,alum,6)
     B(x,a*(w*.5+.166),5.77,.831,.215,.118,alum,6)
    }
    if(i<10)for(let a of duo){
     B(x+d/20,a*(w*.5-.078),4.188,d/10-.75,.234,1.346,brick,fired)
     B(x+d/20,a*(w*.5-.034),5.48,d/10-.77,.267,.156,steel,6)
     B(x+d/20,a*(w*.5-.056),7.059,d/10-.731,.298,.61,0xc7c9c7,6)
    }
   }
  })
 })
}

// 独墅湖一期旧立面宿舍：区分东排100系列(46x13大坡顶+端头挑空)与西排200系列(56/39.5x11.2退台天台+小坡顶+北侧凸窗)
// 104 北面。食堂前全景里，白色框架下方架空停放单车，西端有两跨加深的挑空。
// 从食堂望过去是右端山墙。门洞、衣物、车位与内院开间依照片中的比例估排。
function northDiningGallery(w,d){
 const hw=w*.5,hd=d*.5,base=3.591,F=2.84,eave=base+F*6
 const chalk=0xeaece8,white=0xf3f1eb,ash=0xcacbc7,shadow=0xb5b9b8,brick=0x727377
 const rail=0x6e7b82,steel=0x949d9e,glass=0x395263,stairs=0x50646e
 const colors=[0xbfa89a,0xd1cfbc,0x557696,0x795964,0xe1e2df,0x898691,0x5e6a71,0x7188a6]
 const start=-22.641,stop=13.301,bay=(stop-start)/12,center=(start+stop)*.5
 B(0,0,.008,w+.214,d+.179,.117,0xbabab3,stone)
 B(0,-2.236,.117,w-.261,d-4.442,base-.117,0x9f9f9b,stone)
 B(-4.762,-1.027,base,35.967,d-2.024,eave-base,chalk,stone)
 B(17.989,-2.277,base,9.56,d-4.533,eave-base,0xd6d8d2,stone)
 B(0,.013,eave-.095,w+.279,d+.472,.361,white,cornice)
 B(0,hd-.124,eave-.24,w+.923,.914,.181,ash,cornice)
 B(0,hd+.319,eave-.173,w+.942,.174,.316,white,cornice)
 B(0,hd+.164,eave+.117,w+1.264,.782,.107,0x989e9b,roof)
 // 单车留在柱后，消防通道沿横梁下方向西侧挑空段延伸。
 B(center,4.224,base-.222,stop-start,4.519,.227,shadow,cornice)
 B(center,2.113,.877,stop-start-.224,.172,1.897,0x506472,sash,.317)
 B(center,2.182,2.581,stop-start-.133,.162,.123,rail)
 for(let i=0;i<=6;i++){
  const x=start+i*bay*2
  B(x,hd-.24,.122,.465,.51,base-.125,0xd7d9d5,stone)
  B(x,2.17,.117,.406,.589,base-.118,0x7e807f,fired)
  if(i===6)break
  B(x+bay,4.859,base-.293,2.537,.212,.087,0xffecbb,bulb,.83)
 }
 for(let j=0;j<5;j++)at([-19.11,-13.433,-9.884,-2.273,3.65][j],3.219,0,()=>{
  parkedCycle(0,0,.036*sin(j*2.37),[0x57636c,0x2c7186,0x894335,0x416653,0x343943][j],j%3===0)
 },.119)
 B(17.451,2.125,.159,6.773,.211,2.765,0x3a4d57,screenWall)
 // 白色横栏中间的深灰隔片与悬挂晾衣杆。
 for(let j=0;j<6;j++){
  const y=base+j*F
  B(center,5.458,y-.213,stop-start+.123,2.187,.258,white,cornice)
  B(center,6.427,y-.223,stop-start+.198,.24,.98,0xe6e8e6,stone)
  B(center,6.452,y+.734,stop-start+.192,.27,.083,white)
  B(center,6.428,y+.857,stop-start+.088,.072,.068,rail)
  for(let k=0;k<12;k++){
   const x=start+(k+.5)*bay,deep=6.219
   B(x,4.526,y+.071,bay-.271,.111,2.297,glass,sash,.218+((j*17+k*13)%16)*.036)
   if(j===5&&k%2)continue
   const shade=tint(0x9a9d9d,1+((k*13+j*17)%11)*.009)
   B(x-bay*.5,5.507,y,.293,1.937,F-.173,shade,fired)
   B(x-bay*.5,deep+.166,y+.089,.292,.121,F-.251,shade,stone)
   B(x,5.852,y+2.294,bay+.018,.066,.064,steel)
   if(j===5)B(x,5.903,y+2.291,.069,.196,.517,rail)
   const m=(k*13+j*23)%17
   if(m%3===0)continue
   const h=.652+(m%5)*.091,u=x+.29*sin(m*2.334)
   B(u,5.853,y+2.312-h,.666,.083,h,colors[(m+j)%8],cornice)
   if(m%2)B(u+.588,5.853,y+1.593,.369,.09,.75,colors[(m+k+3)%8],cornice)
   B(u,5.857,y+2.272,.711,.117,.072,0xadb2b1)
  }
 }
 // 门厅一侧的转角不用玻璃封到地面。中间留成开敞的双层挑空，露出退后的短廊。
 for(let x of [stop,16.718,20.158]){
  B(x,5.257,.121,.451,2.601,eave-.197,chalk,stone)
  B(x,6.485,.172,.492,.211,eave-.319,white,stone)
 }
 for(let j=0;j<6;j++){
  const y=base+j*F
  B(17.88,2.601,y-.087,9.226,1.327,.214,ash,cornice)
  B(17.804,2.113,y+.407,8.709,.181,1.95,stairs,curtain,.368+.059*j)
  if(j>=2){
   B(16.752,4.857,y-.148,6.796,3.194,.209,white,cornice)
   B(16.715,6.387,y-.139,7.051,.37,.23,chalk,cornice)
   const u=j===5?16.668:15.035,L=j===5?6.764:3.218
   if(j>=4)B(u,6.423,y-.164,L+.225,.251,.887,chalk,stone)
   for(let k of (j>=4?[3]:[0,1,2,3]))B(u,6.135,y+.291+k*.249,L,.082,.064,steel)
   for(let s of duo)B(u+s*L*.384,6.132,y,.072,.074,1.044,steel)
  }
  if(j<2){
   for(let i=0;i<4;i++)B(17.809,3.171,y+.266+.247*i,8.693,.071,.069,steel)
   for(let x of [14.789,17.934,20.867])B(x,3.146,y,.068,.097,1.037,steel)
  }
 }
 B(20.996,4.111,.122,1.373,4.827,eave-.164,chalk,stone)
 B(21.671,4.656,base+4*F-.28,2.142,3.309,2*F+.263,0xd2d5d3,stone)
 // 西山墙端部留一段短玻璃转角，两扇横向宽窗开在白腰线之间。
 at(hw,0,H,()=>{
  B(1.221,-.135,.069,10.487,.338,eave+.846,brick,fired)
  B(-5.997,-.061,.061,1.051,.368,eave-.097,chalk,stone)
  B(-4.75,-.512,.092,1.667,.294,eave-.127,0x62767a,curtain,.338)
  for(let j=0;j<6;j++){
   const y=base+j*F
   if(j<=4)B(1.234,.078,y-.14,10.58,.207,.199,white,cornice)
   B(-4.759,-.323,y-.082,1.787,.831,.178,ash,cornice)
   B(-4.779,-.329,y+.413,.068,.081,2.353,rail)
   if(j===0||j>3)continue
   B(-4.759,-.233,y+.547,1.416,.097,.081,steel)
  }
  B(-4.774,-.288,base+F*4-.101,1.806,.587,2*F+.283,0xced2d0,stone)
  for(let j of [2,3]){
   const y=base+j*F+.178,u=1.629
   B(u,.108,y,4.344,.172,2.418,0x424950)
   B(u,.199,y+.145,4.044,.099,2.178,0x667880,pane,.457+.061*j)
   for(let k=-2;k<=2;k++)B(u+k*.688,.261,y+.091,.063,.069,2.283,steel)
   B(u,.222,y-.012,4.419,.291,.117,white,cornice)
   B(u,.316,y+.771,4.321,.116,.072,rail)
  }
  for(let j=0;j<14;j++)B(-2.67+j*.604,.046,eave-.178,.248,.057,.298,0x474e51)
  B(1.273,.022,eave+.847,10.789,.383,.293,chalk,cornice)
  B(1.263,.022,eave+1.111,10.919,.466,.142,0x818785,roof)
 })
 at(-hw,0,-H,()=>songtaoEnd(104,d,eave,base,F))
 // 内院重复的窗列沿用同组楼的两处梯间，门厅占据的低层区域不叠窗。
 at(0,-hd,PI,()=>{
  for(let s of duo){
   const u=11.4*s,lo=s<0?4.09:.141
   B(u,.131,lo,3.218,.337,eave-lo,white,stone)
   B(u,.31,lo+.366,1.926,.135,eave-lo-.605,stairs,curtain,.397+.075*s)
   for(let j=1;j<6;j++)B(u,.38,base+j*F-.087,2.479,.162,.204,chalk,cornice)
   acUnits(s*14.422,.299,base+1.005,3,F*2)
  }
  for(let j=0;j<6;j++){
   let y=base+j*F
   B(0,.049,y-.132,w-.311,.163,.17,chalk,cornice)
   for(let x of [-17.459,-5.763,0,5.763,17.459]){
    let span=abs(x)>2&&abs(x)<9?6.221:3.477
    B(x,.139,y+.531,span,.417,1.922,white,cornice)
    B(x,.348,y+.652,span-.156,.126,1.668,glass,sash,.287+.138*sin(x+j*1.34))
   }
  }
  for(let u of [5.829,17.649])B(u,.107,1.021,5.517,.272,1.836,glass,sash,.357)
 })
 songtaoRoof(w,d,eave+.272,0x5d6167)
}
function firstDorm(no,w,d,lobbyWest=null){
 const num=+no||206
 const isEast=num<200
 const isShort=!isEast&&(num===208||num===209||(w>0&&w<45))
 w=w||(isEast?46:isShort?39.5:56)
 d=d||(isEast?13:11.2)
 const hw=w*.5,hd=d*.5
 const seedN=(num*37+13)%89
 const vLit=(i,j)=>.16+((seedN+i*19+j*11)%17)/21

 // 共用材质色板（贴近航拍与全景实拍的灰砖、浅灰白墙与深灰坡顶）
 const wallCol=isEast?0xe4e5e0:0xdcdfdb
 const wallShade=isEast?0xd7d9d4:0xcfd3d0
 const trimCol=0xeeede7
 const railCol=0x555d65
 const brickCol=isEast?0x74787d:0x767a80
 const roofCol=isEast?0x5c5e63:0x585b61
 const glassWin=0x3f5b6b
 const glassStair=0x385568
 const clothCols=[0xdcb056,0x9dbbc2,0xc59a8a,0x5a7f8c,0xe5e4db,0x6e7b98]

 // 地面主体树障覆盖（保护周边道路与入口通道）
 cover(0,.2,w+.4,d+.8)
 if(num===104)return northDiningGallery(w,d)

 // 局部辅助：入口门套与克制雨棚（严格保证外探不超过 d/2 + 1.4）
 function southPortal(ex,recessZ,doorH){
  const canOut=1.25
  const canD=canOut+.36
  const canZ=hd+canOut-canD*.5
  B(ex,recessZ+.26,.28,3.96,.42,doorH+.24,0x6a7178,stone)
  B(ex,recessZ+.44,.32,3.18,.24,doorH-.08,glassStair,curtain,.78)
  for(let u of duo)B(ex+u*.76,recessZ+.58,.32,.11,.14,doorH-.08,trimCol)
  B(ex,hd+.57,0,4.2,.82,.24,0xc9c5bc,stone)
  B(ex,canZ,doorH+.16,4.56,canD,.20,0x666d74,cornice)
  B(ex,canZ,doorH+.36,4.28,canD-.22,.08,0x49687a,roof)
  for(let u of duo)B(ex+u*1.82,hd+.42,doorH-.22,.10,1.08,.10,0x585f66)
 }

 // 局部辅助：北立面凸窗（外框出挑约0.46m，窗扇微凸免穿插）
 function bayWin(bx,by,bw,bh,v){
  B(bx,.23,by,bw,.46,bh,trimCol,cornice)
  B(bx,.48,by+.18,bw-.36,.10,bh-.36,glassWin,sash,v)
 }

 if(isEast){

  const f1=3.30,F=3.12,f6=3.22
  const y5=f1+F*4,yEave=y5+f6 // 15.78, 19.00
  const yRoof=yEave+.32 // 19.32
  const balD=1.45

  // 1. 底层地台、退凹核心体块与屋檐板
  B(0,0,0,w+.32,d+.32,.28,0xc8c4bb,stone)
  B(0,-.92,.28,w-.76,d-1.85,f1-.28,wallShade,stone)
  B(0,-balD*.5,f1,w-.72,d-balD,y5-f1,wallCol,stone)
  B(0,-1.00,y5,w-.72,d-2.00,f6,0xdfe0db,stone)
  B(0,0,yEave,w+.62,d+.84,.32,trimCol,cornice)

  // 2. 南立面（+z）：底层挑空柱廊、2-5层实心阳台格、6层退进檐廊、东端高大挑空构架与两端角部楼梯间
  const xBalL=-hw+3.4,xBalR=hw-9.6 // 主阳台区宽 33.0 (10跨)
  const balW=xBalR-xBalL,balC=(xBalL+xBalR)*.5
  const nBal=10,bayStep=balW/nBal

  // 底层挑空柱廊与南主入口（避开主体重叠，雨棚前缘 z = d/2 + 1.25）
  B(balC,hd-.18,f1-.34,balW+.2,.36,.34,trimCol,cornice)
  for(let i=0;i<=5;i++)B(xBalL+i*bayStep*2,hd-.22,.28,.44,.48,f1-.62,trimCol,stone)
  B(balC,hd-1.81,.351,3.245,.163,2.516,glassStair,sash,.496)
  B(xBalL+bayStep*2.2,hd-1.81,.98,bayStep*3.8,.16,1.88,glassWin,sash,vLit(1,0))
  B(xBalL+bayStep*7.8,hd-1.81,.98,bayStep*3.8,.16,1.88,glassWin,sash,vLit(6,0))
  B(hw-6.3,hd-1.36,.98,4.6,.16,1.92,glassWin,sash,vLit(9,0))

  // 2-5层实心阳台格（整段楼板、实心白栏板、顶扶手与退凹双段窗）
  for(let j=0;j<4;j++){
   const y=f1+j*F
   B(balC,hd-balD*.5,y,balW+.08,balD+.04,.24,trimCol,cornice)
   B(balC,hd-.10,y+.24,balW,.20,1.00,wallCol,stone)
   B(balC,hd-.10,y+1.24,balW,.14,.09,railCol)
   B(balC-balW*.25,hd-balD+.07,y+.36,balW*.47,.16,2.38,glassWin,sash,vLit(2,j+1))
   B(balC+balW*.25,hd-balD+.07,y+.36,balW*.47,.16,2.38,glassWin,sash,vLit(7,j+1))
  }
  // 实心阳台竖向隔板（前缘微出挑形成整齐格子阴影）
  for(let i=0;i<=nBal;i++){
   B(xBalL+i*bayStep,hd-balD*.5,f1,.28,balD+.12,y5-f1,trimCol,stone)
  }
  // 少量确定性阳台晾晒点缀
  for(let k=0;k<6;k++){
   const bi=(k*3+seedN)%nBal,fj=k%4
   const cx=xBalL+(bi+.5)*bayStep,cy=f1+fj*F+1.46
   B(cx,hd-.26,cy,1.18,.12,.92,clothCols[(k+num)%6],cornice)
  }

  // 6层退进檐廊（大坡顶出檐阴影下开敞金属栏杆）
  const g6W=w-6.6,g6C=0
  B(g6C,hd-.98,y5,g6W,2.04,.26,trimCol,cornice)
  B(g6C,hd-.18,y5+.26,g6W-.2,.20,.34,wallCol,stone)
  B(g6C,hd-.18,y5+.60,g6W-.2,.12,.76,railCol,screenWall)
  B(g6C-g6W*.25,hd-1.94,y5+.34,g6W*.46,.16,2.42,glassWin,sash,vLit(3,5))
  B(g6C+g6W*.25,hd-1.94,y5+.34,g6W*.46,.16,2.42,glassWin,sash,vLit(8,5))
  for(let i=0;i<5;i++)B(g6C-g6W*.46+i*g6W*.23,hd-.18,y5+.26,.24,.24,f6-.26,trimCol)

  // 东端标志性多层白色挑空构架
  const logL=xBalR,logR=hw-3.0,logC=(logL+logR)*.5,logW=logR-logL
  B(logL+.36,hd-.68,.28,.82,1.64,y5-.28,trimCol,stone)
  B(logR-.36,hd-.68,.28,.82,1.64,y5-.28,trimCol,stone)
  B(logC,hd-.28,.28,.44,.56,y5-.28,trimCol,stone)
  B(logC,hd-.68,y5-.42,logW+.16,1.68,.54,trimCol,cornice)
  for(let j=1;j<4;j++){
   const y=f1+j*F
   B(logC,hd-.72,y,logW-.6,1.44,.26,trimCol,cornice)
   B(logL+logW*.27,hd-.16,y+.26,logW*.42,.12,1.02,railCol,screenWall)
  }
  B(logC,hd-1.52,.28,logW-.4,.22,f1+F-.28,0x4c535a)
  B(logL+logW*.27,hd-1.40,f1+F+.38,logW*.42,.16,F*3-.58,glassWin,sash,vLit(10,2))
  B(logR-logW*.27,hd-1.40,f1+F+.38,logW*.42,.16,F*3-.58,glassStair,curtain,vLit(11,3))

  // 东西两端转角竖向玻璃楼梯间
  for(let s of duo){
   const sx=s>0?hw-1.85:-hw+1.85
   B(sx,hd-.52,.42,2.10,.26,yEave-.62,glassStair,curtain,.52+(s>0?.14:0))
   B(sx-s*1.06,hd-.42,.28,.26,.54,yEave-.28,trimCol,stone)
   for(let j=0;j<5;j++)B(sx,hd-.36,f1+j*F,2.24,.34,.26,trimCol,cornice)
  }

  // 偶数、奇数栋的外廊向外。已将朝北的楼转过半圈。
  const east=galleryNorth(num)?-1:1
  at(east*hw,0,east*H,()=>songtaoEnd(num,d,yEave,f1,F))
  at(-east*hw,0,-east*H,()=>diningDormEnd(d,yEave,f1,F))

  // 4. 北立面（-z）：浅灰白墙、横向白线、双楼梯间、三列凸窗与走廊窗、空调外机
  at(0,-hd,PI,()=>{
   for(let j=0;j<5;j++)B(0,.06,f1+j*F-.08,w-.5,.16,.20,trimCol,cornice)
   // 两座北侧楼梯间外框与竖向幕墙
   for(let u of duo){
    const sx=u*11.4
    B(sx,.16,.28,3.1,.34,yEave-.28,trimCol,stone)
    B(sx,.34,1.10,1.76,.14,yEave-1.50,glassStair,curtain,.58+u*.08)
    for(let j=0;j<5;j++)B(sx,.38,f1+j*F-.06,2.40,.18,.24,trimCol,cornice)
   }
   // 2-6层三列凸窗 + 两列内侧长窗带
   for(let j=0;j<5;j++){
    const wy=f1+j*F+.68
    for(let bx of [-17.4,0,17.4])bayWin(bx,wy,3.25,1.86,vLit(round(bx+20),j+1))
    for(let u of duo)B(u*5.8,.08,wy+.10,6.4,.16,1.64,glassWin,sash,vLit(u>0?8:2,j+1))
   }
   // 一层北窗与后勤门雨棚
   for(let gx of [-17.4,0,17.4])B(gx,.08,1.02,4.8,.16,1.82,glassWin,sash,vLit(round(gx+20),0))
   B(5.8,.10,.28,2.1,.20,2.56,0x4d5862,curtain,.45)
   B(5.8,.48,2.88,2.8,.84,.18,trimCol,cornice)
   // 空调外机（两竖列，避开窗与楼梯间）
   for(let u of duo)acUnits(u*14.35,.32,f1+1.1,3,F*2)
  })

  songtaoRoof(w,d,yRoof,roofCol)
 }else{

  // 水边的 B1、B3 与 B4 按校方原立面图，车库之上仍有六层。
  const z0=2.272,F=2.891,yEave=z0+F*6,yDeck=yEave+.347,balD=1.428
  const n=isShort?12:18,bays=n-3,dx=(w-.464)/n,left=-hw+.232,right=left+dx*bays
  const span=dx*bays,mid=left+span/2,split=isShort?5:9
  const terraceY=z0+5*F
  B(0,0,0,w+.216,d+.286,.166,0xbfbfba,stone)
  B(mid,-.944,.157,span,d-1.888,z0-.143,0x999e9e,stone)
  B(mid,-balD*.5,z0,span+.082,d-balD,yEave-z0,wallCol,stone)
  // 东端三跨在两层架空廊上方。细柱伸到端墙下，里面仍可从地面穿过。
  const eastX=right+1.5*dx,eastY=z0+2*F
  B(eastX,-.224,eastY,3*dx-.035,d-.448,yEave-eastY,wallShade,stone)
  B(eastX,-.021,eastY-.192,3*dx+.11,d-.033,.249,trimCol,cornice)
  for(let u of duo)for(let x of [right+dx*1.866,hw-.257]){
   B(x,u*(hd-.481),.131,.39,.528,eastY-.182,0x898f91,stone)
   B(x,u*(hd-.481),.161,.532,.683,.403,0x76797c,stone)
  }
  B(0,0,yEave,w+.288,d+.295,.347,trimCol,cornice)
  B(0,0,yDeck,w-.488,d-.373,.13,0x8c9094,roof)
  // 青砖端墙，白色分层线。靠中路的一边有钢梁玻璃雨篷。
  for(let s of duo)at(s*hw,0,s*H,()=>{
   const base=s>0?eastY:.152
   B(0,-.126,base,d+.079,.386,yEave-base+.019,brickCol,fired)
   for(let f=s>0?2:0;f<6;f++)
    B(0,.111,z0+f*F-.086,d+.113,.151,.13,trimCol,cornice)
   B(0,-.113,yDeck,d+.066,.339,.812,brickCol,fired)
   B(0,-.124,yDeck+.803,d+.142,.417,.132,trimCol,roof)
   B(s*(hd-.541),.065,base+.157,.713,.194,yEave-base-.348,glassStair,curtain,.368)
   if(s>0){
    B(.131,.724,eastY-.432,d-.794,1.538,.176,0x526064,6)
    B(.131,.841,eastY-.264,d-.821,1.538,.089,0x96acad,roof)
    for(let i=-3;i<=3;i++)B(.131+i*1.55,.853,eastY-.291,.105,1.693,.192,trimCol,6)
   }
  })
  lakeDormRoof(w,d,yDeck,isShort,wallCol,trimCol,roofCol,isShort?1.226:2.276)
  at(0,-hd,PI,()=>{
   // 玻璃框梯间把北墙分成三个或四个部分。凸窗和小窗在每段内成对出现。
   const dt=isShort?2.963:dx
   for(let stair of isShort?[-3*dt,3*dt]:[-6*dt,0,6*dt]){
    B(stair,.043,z0+.076,2.097,.172,6*F-.339,glassStair,curtain,.457)
    for(let u of duo)B(stair+u*1.107,.253,z0,.351,.687,6*F+.106,trimCol,stone)
    for(let j=0;j<6;j++){
     const y=z0+j*F
     B(stair,.392,y,2.023,.442,.208,trimCol,cornice)
     B(stair,.49,y+.226,1.931,.192,.692,railCol,screenWall)
    }
   }
   for(let j=0;j<6;j++){
    const wy=z0+j*F+.584
    for(let cell of isShort?[0]:[-3,3])for(let v of duo){
     bayWin(dt*(cell+v*1.835),wy,dt*1.41,1.842,vLit(cell+v+10,j))
     B(dt*(cell+v*.787),.106,wy+.134,.948,.258,1.387,glassWin,sash,vLit(cell+9,j+1))
    }
    for(let u of duo){
     B(u*(hw-5.724),.077,wy+.114,2.498,.155,1.498,glassWin,sash,vLit(u+9,j))
     if(u<0&&j<2)continue
     bayWin(u*(hw-3.899),wy,2.797,1.841,vLit(u+6,j))
     B(u*(hw-1.456),.089,wy+.036,1.129,.192,1.464,glassWin,sash,vLit(u+7,j))
    }
   }
   B(0,.196,yEave-.182,w-.183,.548,.254,trimCol,6)
   // 北墙脚的低玻璃翼，和院落东侧门厅相接。
   // 北立面的局部横轴向西。南栋玻璃翼在共用门厅西墙收头，
   // 尤其是独208和209东西相错，不能把玻璃房延伸进门厅。
   const freeW=w*(isShort?.605:.707),top=5.24
   const end=lobbyWest==null?freeW*.5-1.012:lobbyWest-.031
   const start=lobbyWest==null?-freeW*.5-1.012:max(-hw+1.162,end-freeW*.838)
   const glassW=end-start,c=-(start+end)*.5
   B(c,1.169,.071,glassW,2.471,1.178,brickCol,fired)
   B(c,1.169,1.237,glassW,2.348,top-1.563,0x47616a,curtain,.315)
   B(c,1.151,top-.342,glassW+.431,2.711,.303,trimCol,cornice)
   B(c,1.156,top-.036,glassW+.317,2.578,.125,0x8b9493,roof)
   B(c,2.378,2.666,glassW,.173,.126,0x94a2a4,6)
   const cols=max(2,round(glassW/4.851))
   for(let k=0;k<=cols;k++)B(c+(k/cols-.5)*(glassW-.208),2.385,.012,.208,.392,top,trimCol,stone)
  })
  // 车库上五层分户阳台，最上层退后通连，错开的一格在二、五层砌白色矮墙。
  // 横向金属栏片逐开间收边，露出后面的推拉窗。原图的细密横条略作合并。
  const rim=0x738083,bar=0x869296,lip=0xc9cfce,bal=hd-.056
  for(let j=0;j<6;j++){
   const y=z0+j*F
   B(mid,hd-balD*.46,y-.053,span+.311,balD+.291,.199,trimCol,cornice)
   B(mid,hd+.105,y-.075,span+.304,.116,.102,0xb6bdbc,6)
   if(j===5){
    B(mid,hd-.029,y+.128,span+.109,.197,.497,wallShade,stone)
    B(mid,hd+.013,y+.975,span+.182,.168,.101,railCol,6)
   }
   for(let k=0;k<bays;k++){
    const x=left+(k+.5)*dx,m=dx-.233
    B(x,hd-balD+.047,y+.462,dx*.482,.158,1.851,glassWin,sash,vLit(k,j))
    B(x,hd-balD+.163,y+.377,dx*.539,.211,.117,lip,6)
    if(j===5)continue
    if(k===split&&(j===1||j===4)){
     B(x,bal,y+.162,m+.054,.216,.982,wallCol,stone)
     B(x,bal+.052,y+1.128,m+.062,.264,.098,lip,6)
     continue
    }
    B(x,bal,y+.159,m,.102,.286,rim,6)
    for(let i=0;i<3;i++)B(x,bal+.061,y+.535+i*.242,m,.099,.087,bar,6)
    B(x,bal+.062,y+1.169,m+.059,.153,.113,railCol,6)
    for(let s of duo)B(x+s*(m*.5-.034),bal+.031,y+.144,.087,.113,1.073,railCol,6)
   }
   if(j>=2){
    // 东悬廊是两格连窗加一格独窗，宽白壁从栏墙升到檐口。
    B(eastX,hd-.139,y+.011,3*dx-.068,.651,F-.027,wallCol,stone)
    for(let k=-1;k<=1;k++){
     const x=eastX+dx*k
     B(x,hd+.193,y+1.014,dx*.597,.148,1.286,glassStair,sash,vLit(9+k,j))
    }
    B(eastX-.481*dx,hd+.272,y+.926,1.852*dx,.284,.146,trimCol,6)
    B(eastX+dx,hd+.272,y+.926,dx*.769,.284,.146,trimCol,6)
   }
  }
  for(let i=0;i<=bays;i++){
   const x=left+i*dx
   B(x,hd-balD*.5,z0,.237,balD+.236,5*F+.086,trimCol,stone)
   B(x,hd-.031,terraceY,.094,.136,.992,railCol,6)
   if(i>0&&i<bays){
    B(x,hd-.46,.143,.321,.45,z0-.171,trimCol,stone)
    B(x,hd-.752,z0-.315,.387,1.235,.255,trimCol,6)
    if(i>=2)overheadBar(x+.094,hd-.463,1.656,x+.739,hd-.463,z0-.183,.142,lip)
   }
  }
  B(right+2*dx,hd+.198,eastY,.398,.26,yEave-eastY,wallCol,stone)
  B(right,hd+.113,eastY,.287,.384,yEave-eastY,wallCol,stone)
  B(mid,hd-.47,.119,span+.268,1.131,.093,0xb6b8b2,stone)
  for(let k=0;k<bays;k++){
   const x=left+(k+.5)*dx
   B(x,hd-1.811,.546,dx*.639,.178,1.164,glassWin,sash,vLit(k,1))
   if((k+num)%3===1||k===split)continue
   const f=(k*3+num)%5,y=z0+f*F,z=hd-.524
   B(x,z,y+2.087,dx-.166,.079,.078,railCol,6)
   const p=x+((num+k)%2?-.427:.396),c=clothCols[(k+num)%6]
   B(p,z,y+1.273,.831,.139,.862,c,6)
   B(p,z+.041,y+1.429,.796,.116,.105,tint(c,1.17),6)
  }

 }
}

// 独墅湖一期医学楼 401-404 单体模型（+x东 +z南，局部原点为主长条中心）
function dushuMedical(no){
 no=+no||401
 const wallLt=0xd7d9d4,wallMid=0xc5c9c4,trimLt=0xe7e9e4
 const darkStone=0x51565c,darkStone2=0x454a50,brickFrm=0x5d6268,brickDeep=0x4c5157
 const terraBase=0xc87c5f,glassWin=0x526a72,glassShaft=0x526368,aluCol=0xcbd0d4
 const roofDeck=0x8a9095,louverCol=0x505860
 const F=4.15,H4=F*4,parH=.76

 // 确定性夜景亮窗系数（无随机）
 function lit(a,b){
  return ((no*7+a*13+b*19)%11)/11*.68+.16
 }

 // 水平双白细线（标于深色石材立面每层楼板位）
 function whitePairs(cx,zSurf,w,floors=4){
  for(let j=1;j<=floors;j++){
   let y=j*F
   B(cx,zSurf+.02,y-.15,w,.07,.08,trimLt,cornice)
   B(cx,zSurf+.02,y+.07,w,.07,.08,trimLt,cornice)
  }
 }

 // 暗灰色砖格构挑框（含深挑立柱、层间横梁、退凹浅墙、窗带与淡橙红底层）
 function brickGrid(x0,x1,y0,floors,cols,proj=.62,hasTerra=true,seed=0){
  let w=x1-x0,cx=(x0+x1)*.5,h=floors*F
  B(cx,.06,y0+(y0<.1?.42:.04),w-.32,.10,h-(y0<.1?.46:.08),wallMid,stone)
  if(hasTerra&&y0<.1)B(cx,.12,.42,w-.44,.08,F-.56,terraBase,stone)
  // 退在深砖格框里的浅墙与小窗。窗洞逐跨分开，留出层间浅色墙裙。
  for(let j=0;j<floors;j++){
   const step=(w-.5)/cols,wy=y0+j*F+(j===0&&y0<.1?.982:1.036)
   const slim=step<3.88
   for(let k=0;k<cols;k++){
    const px=x0+.25+(k+.5)*step,sw=step*(slim?.586:.548)
    B(px,.178,wy-.111,sw+.211,.164,2.331,0x90989a,6)
    B(px,.248,wy,sw,.133,2.111,glassWin,sash,lit(seed+j*3,k+1))
    B(px,.339,wy-.13,sw+.314,.366,.143,trimLt,cornice)
    if(!slim)B(px,.344,wy+1.127,.073,.089,.974,aluCol,6)
   }
  }
  for(let i=0;i<=cols;i++){
   let pw=(i===0||i===cols)?.50:.38
   let px=x0+pw*.5+(w-pw)*i/cols
   B(px,proj*.5+.01,y0,pw,proj,h+.04,brickFrm,fired)
  }
  for(let j=0;j<=floors;j++){
   let by=j===0?y0:j===floors?y0+h-.48:y0+j*F-.24
   let bh=j===0?.44:j===floors?.50:.46
   B(cx,(proj-.04)*.5+.01,by,w-.06,proj-.04,bh,brickDeep,fired)
  }
  if(y0+h>=H4-.2)B(cx,proj*.5+.02,y0+h+.04,w+.08,proj+.06,.14,trimLt,roof)
 }

 // 浅灰色长墙与高层连续窗带（可选下两层叠加暗灰砖格构挑框）
 function ribbonBay(x0,x1,lowerDark=false,seed=0){
  let w=x1-x0,cx=(x0+x1)*.5
  let startF=lowerDark?2:0
  let segs=w>22?3:w>11?2:1,sw=(w-.40)/segs-.08
  if(lowerDark){
   brickGrid(x0,x1,0,2,max(3,round(w/4.3)),.54,true,seed+40)
  }else{
   B(cx,.09,.42,w-.24,.08,.52,terraBase,stone)
  }
  for(let j=startF;j<4;j++){
   let wy=j*F+.94,wh=2.36
   for(let k=0;k<segs;k++){
    let sx=x0+.20+(k+.5)*(w-.40)/segs
    B(sx,.12,wy,sw,.18,wh,glassWin,sash,lit(seed+j*5,k+2))
   }
   B(cx,.20,j*F+.72,w-.06,.36,.22,trimLt,cornice)
   B(cx,.17,j*F+3.32,w-.06,.30,.18,wallLt,cornice)
  }
  let piers=max(2,round(w/5.4)),py0=lowerDark?2*F:.42
  for(let i=0;i<=piers;i++){
   let px=x0+.20+(w-.40)*i/piers
   B(px,.17,py0,.34,.30,H4-py0,wallLt,stone)
  }
  B(cx,.24,H4-.10,w+.06,.46,.26,trimLt,cornice)
 }

 // 端面梯间是夹在薄墙间的方形玻璃箱。玻璃转到两侧，水平分格与层间白线错开。
 function stairTower(cx,w,proj,hL,hR,glassH,seed=0){
  const glassW=w*.677,front=proj+1.029,back=3.184
  const cxG=cx+(hL<hR?-.117:.117)
  for(let s of duo){
   const width=(w-glassW)*.5-(cxG-cx)*s,h=s<0?hL:hR
   const x=cxG+s*(glassW+width)*.5
   const thick=.32,blade=cxG+s*(glassW+thick)*.5
   B(x,.244,0,width,.535,H4,darkStone,stone)
   B(blade,(front-back-.239)*.5,0,thick,front+back-.239,h,brickDeep,fired)
   B(blade,(front-back-.239)*.5,h,.383,front+back-.176,.097,0x969c9b,6)
   B(x,-1.558,H4,width,3.972,min(h-.98,glassH)-H4,darkStone,stone)
   B(x,-1.559,min(h-.98,glassH),width+.017,4.072,.111,roofDeck,roof)
   for(let j=1;j<5;j++){
    B(blade,.493,F*j-.07,thick+.038,(front-.7)*1.371,.113,wallMid,6)
    B(x,.503,F*j-.068,width-.021,.096,.117,wallMid,6)
   }
  }
  const y=glassH-.248
  B(cxG,-1.152,H4,glassW,3.884,y-H4,brickFrm,stone)
  B(cxG,.463,.047,glassW-.066,.956,H4-.047,0x596161,stone)
  B(cxG,(front+.791)*.5,.091,glassW-.074,front-.734,y-.091,glassShaft,curtain,lit(seed,1))
  for(let s of duo)B(cxG+s*(glassW*.5-.097),front-.109,3.229,.127,.352,y-3.229,0x9caaaa,6)
  for(let s of duo)B(cxG+s*(glassW*.5-.047),front-.247,.105,.095,.491,y-.091,0x8a999a,6)
  for(let k of [-1,1])B(cxG+k*glassW/6,front+.051,3.428,.073,.109,y-3.428,0x92a1a2,6)
  for(let j=1;j<=17;j++){
   const by=F*j*.25-.024
   if(by>y-.121||by<3.589)continue
   B(cxG,front-.247,by,glassW+.045,.789,j%4===0?.173:.062,j%4===0?0xb2b6b1:0x7e898a,6)
  }
  B(cxG,(front-back)*.5,y,glassW+.279,front+back+.25,.394,0xabb0af,6)
  B(cxG,(front-back)*.5,y+.382,glassW+.307,front+back+.284,.105,0x878684,roof)
  // 门框和门前石阶
  const wD=glassW*.769
  B(cxG,front+.104,.197,wD+.239,.256,3.161,aluCol,6)
  B(cxG,front+.215,.223,wD,.128,2.987,0x324c59,curtain,.461)
  B(cxG,front+.322,.233,.08,.119,2.986,aluCol,6)
  for(let s of duo)B(cxG+s*.132,front+.389,1.145,.046,.13,.574,0xe0d3b1,6)
  B(cxG,front+.329,2.772,wD,.102,.082,aluCol,6)
  B(cxG,front+.319,.013,wD+.781,.973,.219,0xb8b7aa,stone)
  B(cxG,front+.409,3.39,wD+.47,.812,.133,0xcac9be,cornice)
 }
 // 朝向草坡的几段端墙，长窗只在最上一层连续，下面有窄缝和深角柱。
 function campusEnd(x0,x1,flip,seed){
  const w=x1-x0,x=(x0+x1)*.5
  B(x,.148,.383,w-.039,.342,3*F-.36,darkStone,stone)
  whitePairs(x,.328,w-.072,3)
  B(x+flip*w*.322,.352,.644,.765,.132,3*F-.835,glassShaft,curtain,lit(seed,4))
  for(let j=1;j<3;j++){
   B(x+flip*w*.322,.431,j*F,.911,.171,.153,aluCol,6)
   B(x-flip*w*.112,.372,j*F+1.138,w*.337,.149,2.082,glassWin,sash,lit(seed,j))
   B(x-flip*w*.112,.462,j*F+1.036,w*.383,.404,.143,wallMid,cornice)
  }
  ribbonTop(x0,x1,seed+2)
 }
 function ribbonTop(x0,x1,seed){
  const w=x1-x0,x=(x0+x1)*.5,n=max(1,round(w/4.249))
  B(x,.223,F*3+.361,w-.186,.239,3.051,0x65818a,sash,lit(seed,3))
  B(x,.329,F*3+.182,w,.678,.246,trimLt,cornice)
  B(x,.364,F*3+3.337,w+.073,.824,.801,wallMid,stone)
  for(let j=0;j<=n;j++)B(x0+.131+j*(w-.262)/n,.392,F*3+.338,.276,.378,3.092,wallLt,stone)
 }
 // 中段浅灰出挑竖核（呼应 401 南立面中右浅灰突出体与侧竖窗带）
 function lightCore(cx,w,proj=.76,topH=19.5,glassLeft=true,seed=0){
  let wG=w*.38,wS=w-wG
  let xG=glassLeft?cx-w*.5+wG*.5:cx+w*.5-wG*.5
  let xS=glassLeft?cx+w*.5-wS*.5:cx-w*.5+wS*.5
  // 浅灰实墙体与屋顶退进背箱
  B(xS,proj*.5+.01,0,wS,proj,topH,wallLt,stone)
  B(xS,-1.35,H4+.02,wS-.04,2.72,topH-H4-.20,wallMid,stone)
  B(xS,proj*.5+.02,topH,wS+.08,proj+.08,.12,trimLt,roof)
  B(xS,-1.35,topH-.18,wS+.02,2.76,.12,trimLt,roof)
  for(let j=1;j<=4;j++)B(xS,proj+.02,j*F-.05,wS-.06,.06,.09,wallMid)
  // 侧伴通高竖窗带与底层淡橙红入口
  let gBackFront=proj-.46
  B(xG,(gBackFront-2.50)*.5,H4+.02,wG+.02,2.50+gBackFront,topH-H4-.55,wallMid,stone)
  B(xG,proj-.44,.42,wG+.02,.12,3.46,terraBase,stone)
  B(xG,proj-.34,.42,wG*.62,.14,3.34,glassShaft,curtain,lit(seed+1,3))
  B(xG,proj-.38,3.88,wG+.04,.16,topH-4.60,glassShaft,curtain,lit(seed+2,4))
  for(let j=2;j<=4;j++)B(xG,proj-.28,j*F-.10,wG+.08,.22,.22,trimLt,cornice)
  B(xG,proj*.5+.01,topH-.72,wG+.08,proj+.04,.46,wallLt,cornice)
  B(xG,proj*.5+.02,topH-.26,wG+.10,proj+.08,.12,trimLt,roof)
  B(cx,proj+.34,3.88,w+.24,.78,.24,trimLt,cornice)
 }

 // 深石材山墙立面（水平双白细线 + 退凹窗/阳台 + 淡橙红底）
 function endDarkFacade(w,hasLoggia=false,hasDoor=false,seed=0){
  B(0,.07,.42,w-.08,.12,H4-.42,darkStone,stone)
  whitePairs(0,.14,w-.16,4)
  B(0,.16,H4-.12,w+.08,.32,.24,trimLt,cornice)
  B(0,.15,.42,w-.86,.08,3.46,terraBase,stone)
  if(hasLoggia){
   // 呼应 401 东端上部退凹窗与挑栏
   for(let j=1;j<4;j++){
    B(-w*.14,.18,j*F+.92,w*.44,.14,2.42,glassWin,sash,lit(seed+j,3))
    B(w*.26,.18,j*F+.92,w*.20,.14,2.42,glassShaft,curtain,lit(seed+j,5))
   }
   B(-w*.14,.32,2*F+.70,w*.48,.34,.22,trimLt,cornice)
   B(-w*.14,.778,2*F+.852,w*.478,.994,.161,wallMid,cornice)
   B(-w*.14,1.246,2*F+1.987,w*.484,.101,.106,0x676760,6)
   for(let i=0;i<=10;i++)B(-w*.14+w*.468*(i/10-.5),1.245,2*F+1.002,.069,.072,1.011,0x6a6b62,6)
   for(let s of duo)B(-w*.14+w*.233*s,.736,2*F+1.978,.079,1.095,.104,0x676760,6)
  }else{
   for(let j=1;j<4;j++){
    B(0,.18,j*F+.92,w*.56,.14,2.38,glassWin,sash,lit(seed+j,6))
   }
  }
  if(hasDoor){
   B(0,.22,.42,3.4,.14,3.25,glassShaft,curtain,lit(seed,7))
   B(0,.56,3.72,4.6,1.10,.24,trimLt,cornice)
   B(0,.56,3.96,4.66,1.16,.08,roofDeck,roof)
  }
 }

 // 深石材转角包边段（带双白细线与竖窗）
 function darkCornerWrap(x0,x1,seed=0){
  let w=x1-x0,cx=(x0+x1)*.5
  B(cx,.08,.42,w-.04,.14,H4-.42,darkStone,stone)
  whitePairs(cx,.16,w-.12,4)
  B(cx,.16,.42,w*.68,.10,3.45,terraBase,stone)
  for(let j=1;j<4;j++){
   B(cx,.18,j*F+.95,w*.56,.14,2.38,glassWin,sash,lit(seed+j,2))
  }
  B(cx,.18,H4-.10,w+.06,.34,.24,trimLt,cornice)
 }

 // 平屋面、女儿墙压顶与简洁屋顶机电设备
 function flatRoof(cx,cz,w,d,gapEdge,gap0,gap1,isMain=true){
  B(cx,cz,H4,w-.56,d-.56,.22,roofDeck,roof)
  // 东/西女儿墙
  for(let s of duo){
   B(cx+s*(w*.5-.22),cz,H4,.44,d-.88,parH,wallLt,cornice)
   B(cx+s*(w*.5-.22),cz,H4+parH,.50,d-.84,.12,trimLt,roof)
  }
  // 南/北女儿墙（在翼楼衔接处留空防重叠）
  for(let [edge,sz] of [['S',1],['N',-1]]){
   let pz=cz+sz*(d*.5-.22)
   if(gapEdge===edge){
    if(gap0>cx-w*.5+.2){
     let lw=gap0-(cx-w*.5),lx=cx-w*.5+lw*.5
     B(lx,pz,H4,lw,.44,parH,wallLt,cornice)
     B(lx,pz,H4+parH,lw+.04,.50,.12,trimLt,roof)
    }
    if(gap1<cx+w*.5-.2){
     let rw=(cx+w*.5)-gap1,rx=gap1+rw*.5
     B(rx,pz,H4,rw,.44,parH,wallLt,cornice)
     B(rx,pz,H4+parH,rw+.04,.50,.12,trimLt,roof)
    }
   }else if(gapEdge!==edge+'ALL'){
    B(cx,pz,H4,w,.44,parH,wallLt,cornice)
    B(cx,pz,H4+parH,w+.06,.50,.12,trimLt,roof)
   }
  }
  if(!isMain){
   B(cx,cz,H4+.22,w-1.536,d-2.109,no===401?.338:2.248,0x777570,stone)
   const top=H4+(no===401?.558:2.468)
   B(cx,cz,top,w-1.327,d-1.885,.149,0xb9b8b3,cornice)
   B(cx,cz,top+.145,w-1.826,d-2.457,.073,0x908e89,roof)
   if(no===401)for(let j=1;j<4;j++)B(cx,cz+d*(j-2)*.229,top+.204,w-1.923,.082,.071,trimLt,6)
   return
  }
  const y=H4+.216
  const config={
   401:[[-17.193,1.093,5],[-7.614,-2.184,3],[.658,.675,2],[16.462,-1.621,4]],
   402:[[-19.54,-1.716,4],[-11.242,.887,3],[-.613,-.813,6],[19.684,.162,2]],
   403:[[-22.623,-1.437,4],[-12.764,1.354,6],[.411,-.614,4],[14.437,1.543,3],[20.816,-2.616,2]],
   404:[[-24.218,.068,4],[-13.473,-2.514,3],[-4.122,-.715,2],[12.312,-1.894,5],[20.551,2.644,4]]
  }
  for(let [i,[x,z,n]] of config[no].entries()){
   const valley=i%2?1:-1,sz=.917+(i%3)*.097,dx=1.324
   const width=dx*n-.167,front=z+valley*1.087
   B(x,z,y,width+.174,1.667,.199,0x747973,stone)
   B(x,front,y+.18,width+.33,.363,.349,0xc4c4b9,6)
   B(x+width*.5,front-valley*1.539,y+.177,.348,3.368,.354,0xa6aaa6,6)
   B(x+width*.5,front-valley*2.921,y,.879,.803,.929,0xbdbeb6,6)
   for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*dx
    B(u,z,y+.174,1.038,1.202,sz,0xb4b5af,6)
    B(u,z,y+.167+sz,1.073,1.242,.131,0xd6d4c8,6)
    B(u,z,y+.292+sz,.684,.722,.062,0x596363,screenWall)
   }
  }
 }

 // 端翼主体与三面立面通用构建
 function buildWing(cx,cz,w,d,side,gridFace,seed){
  // 基座与主体（衔接边严格齐平不穿插）
  let ez=side==='S'?.05:-.05
  B(cx,cz+ez*.5,0,w+.10,d+.05,.42,darkStone2,stone)
  B(cx,cz,.42,w,d,H4-.42,wallLt,stone)
  flatRoof(cx,cz,w,d,side==='S'?'NALL':'SALL',0,0,false)
  // 西面 (-x)
  at(cx-w*.5,cz,-H,()=>{
   if(gridFace==='W')brickGrid(-d*.5+.25,d*.5-.25,0,4,4,.58,true,seed)
   else ribbonBay(-d*.5+.25,d*.5-.25,false,seed)
  })
  // 东面 (+x)
  at(cx+w*.5,cz,H,()=>{
   if(gridFace==='E')brickGrid(-d*.5+.25,d*.5-.25,0,4,4,.56,true,seed+10)
   else ribbonBay(-d*.5+.25,d*.5-.25,false,seed+10)
  })
 }

 // 401：主楼 53x12 + 东端宽10.6端翼北伸13.8

 if(no===401){
  let W=53,D=12
  cover(0,0,W+.4,D+.4)
  cover(21.2,-12.9,11.0,14.0)
  B(0,0,0,W+.10,D+.10,.42,darkStone2,stone)
  B(0,0,.42,W,D,H4-.42,wallLt,stone)
  flatRoof(0,0,W,D,'N',15.9,26.5,true)

  // 南立面（重点：东南角阶梯深石材塔 + 暗灰砖格构 + 浅灰中核 + 西段高层窗带配下二层暗灰格构）
  at(0,D*.5,0,()=>{
   brickGrid(-26.5,1.5,0,3,7,.718,false,1)
   ribbonTop(-26.5,1.5,2)
   lightCore(4.25,5.5,1.425,20.1,true,2)
   for(let j=0;j<8;j++)B(2.546,1.156,5.302+1.823*j,2.146,.168,.079,0x8a9a99,6)
   B(2.549,1.181,18.032,2.087,.183,1.263,0x505b5f,screenWall)
   brickGrid(7.0,17.5,0,4,3,.844,false,3)
   stairTower(21.62,8.24,.997,22.086,21.7,20.549,4)
   B(26.117,.241,0,.777,.534,H4,brickDeep,fired)
   whitePairs(26.117,.522,.731,4)
  })
  // 北立面（避开东翼 x=15.9..26.5，局部坐标 x=-26.5..-15.9）
  at(0,-D*.5,PI,()=>{
   brickGrid(-15.9,-4.5,0,4,3,.56,true,6)
   ribbonBay(-4.5,26.5,false,7)
   // 从上方可以看清庭院内错开的两片白色雨篷。
   for(let x of [2.19,15.997]){
    B(x,.318,.196,3.782,.343,3.202,glassShaft,curtain,.318)
    B(x,.548,.211,.085,.141,3.174,aluCol,6)
    B(x,1.986,3.671,6.284,4.061,.198,trimLt,cornice)
    for(let k of duo){
     B(x+2.883*k,3.68,0,.167,.166,3.675,0x696b65,6)
     B(x+2.876*k,1.97,3.509,.143,3.849,.171,0x888b86,6)
    }
   }
  })
  // 西立面（道路左侧 401 西端：北半深石材竖塔 + 南半双白细线）
  at(-W*.5,0,-H,()=>{
   stairTower(-3.1,5.8,.38,21.6,20.5,20.2,8)
   campusEnd(-.2,6.0,-1,9)
  })
  // 东立面（深石材双白细线与退凹阳台）
  at(W*.5,0,H,()=>endDarkFacade(D,true,true,10))
  // 东端北伸端翼（x: 15.9..26.5, z: -19.8..-6.0）
  buildWing(21.2,-12.9,10.6,13.8,'N','E',11)
  return
 }

 // 402：主楼 56x12 + 西端宽7.4端翼南挑13.8

 if(no===402){
  let W=56,D=12
  cover(0,0,W+.4,D+.4)
  cover(-24.3,12.9,7.8,14.0)
  B(0,0,0,W+.10,D+.10,.42,darkStone2,stone)
  B(0,0,.42,W,D,H4-.42,wallLt,stone)
  flatRoof(0,0,W,D,'S',-28.0,-20.6,true)

  // 北立面（图2右侧全景：长浅灰高层窗带 + 西段暗灰砖格构 + 东北次竖塔）
  at(0,-D*.5,PI,()=>{
   stairTower(-25.1,5.8,.66,21.7,20.6,20.3,12)
   ribbonBay(-22.2,-13.61,false,13)
   ribbonTop(-13.61,-7.72,23)
   brickGrid(-7.72,12.6,0,3,5,.718,false,13)
   ribbonTop(-7.72,12.6,24)
   brickGrid(12.6,22.4,0,4,3,.60,true,14)
   darkCornerWrap(22.4,28.0,15)
  })
  // 南立面（避开西翼 x=-28..-20.6）
  at(0,D*.5,0,()=>{
   ribbonBay(-20.6,-4.6,true,16)
   lightCore(-1.9,5.4,.76,19.5,false,17)
   brickGrid(.8,14.0,0,4,4,.62,true,18)
   ribbonBay(14.0,28.0,false,19)
  })
  // 西立面（西北角高耸深石材玻璃竖塔 + 南半深石材接端翼）
  at(-W*.5,0,-H,()=>{
   stairTower(-2.9,6.2,.42,22.8,21.3,21.0,20)
   campusEnd(.2,6.0,-1,21)
  })
  // 东立面
  at(W*.5,0,H,()=>endDarkFacade(D,false,true,22))
  // 西端南挑端翼（x: -28.0..-20.6, z: +6.0..+19.8）
  buildWing(-24.3,12.9,7.4,13.8,'S','W',23)
  return
 }

 // 403：主楼 62x12 + x=7.9 处 4.2 宽小廊北伸 12.5（廊下通行）

 if(no===403){
  let W=62,D=12
  cover(0,0,W+.4,D+.4)
  cover(7.9,-12.25,4.4,12.6,0,.45)
  B(0,0,0,W+.10,D+.10,.42,darkStone2,stone)
  B(0,0,.42,W,D,H4-.42,wallLt,stone)
  flatRoof(0,0,W,D,'',0,0,true)

  // 西立面（图2中景：高耸不对等双墙竖塔 + 暗石材双白细线入口）
  at(-W*.5,0,-H,()=>{
   stairTower(-3.1,5.8,.42,21.3,22.8,21.0,24)
   campusEnd(-.2,6.0,1,25)
   B(2.431,.434,.168,3.66,.323,3.321,glassShaft,curtain,.422)
   B(2.402,.614,.179,.106,.141,3.304,aluCol,6)
   B(2.457,.958,3.641,4.342,1.956,.214,trimLt,cornice)
   B(2.451,.855,.013,4.148,1.67,.153,wallMid,stone)
  })
  // 北立面（x=5.8..10.0 为连廊衔接位，局部坐标 x=-10.0..-5.8）
  at(0,-D*.5,PI,()=>{
   brickGrid(-31.0,-21.0,0,4,3,.58,true,26)
   ribbonBay(-21.0,-10.2,false,27)
   // 连廊底层通行门头与四层顶窗
   B(-7.9,.10,.42,4.2,.10,3.60,terraBase,stone)
   B(-7.9,.12,3*F+.94,3.6,.18,2.36,glassWin,sash,lit(28,3))
   ribbonBay(-5.6,12.4,false,29)
   brickGrid(12.4,24.4,0,4,4,.60,true,30)
   darkCornerWrap(24.4,31.0,31)
  })
  // 南立面
  at(0,D*.5,0,()=>{
   brickGrid(-31.0,-7.0,0,3,6,.722,false,32)
   ribbonTop(-31.0,-7.0,32)
   lightCore(-4.3,5.4,.76,19.5,true,33)
   brickGrid(-1.6,4.806,0,4,2,.644,false,34)
   ribbonTop(4.806,10.848,38)
   B(11.217,.24,0,.756,.487,H4,brickFrm,fired)
   ribbonBay(11.6,23.2,false,35)
   stairTower(26.0,5.6,.74,22.0,20.9,20.5,36)
   darkCornerWrap(28.8,31.0,37)
  })
  // 东立面
  at(W*.5,0,H,()=>endDarkFacade(D,true,false,38))

  // 北伸架空小廊（x=7.9, 宽4.2, z=-18.5..-6.0, 底层 y=0..4.15 敞开通行）
  at(7.9,-12.25,0,()=>{
   // 仅北端两侧细柱落脚，中间11米全净空通行
   for(let s of duo)B(s*1.76,-5.75,0,.44,.44,F,darkStone2,stone)
   // 玻璃短廊与两边主楼屋面接平，底层不加横梁挡路。
   B(0,0,F,4.167,12.504,.444,brickDeep,cornice)
   B(0,0,F+.439,3.566,12.491,F*3-.391,wallMid,stone)
   for(let s of duo){
    at(s*1.79,0,s*H,()=>{
     for(let i=0;i<3;i++){
      B(0,.142,(i+1)*F+.606,12.382,.194,3.112,glassShaft,curtain,lit(40+i,s+2))
      B(0,.228,(i+1)*F+.074,12.411,.369,.522,brickFrm,fired)
      B(0,.237,(i+1)*F+2.653,12.36,.098,.092,aluCol,6)
     }
     for(let i=0;i<=6;i++)B(-6.061+i*2.022,.287,F,.194,.294,F*3-.037,0x8b918b,6)
    })
   }
   B(0,0,H4+.029,4.187,12.489,.201,roofDeck,roof)
   for(let s of duo){
    B(s*1.939,0,H4,.314,12.488,.764,wallLt,cornice)
    B(s*1.939,0,H4+.757,.421,12.49,.121,trimLt,roof)
   }
  })
  for(let s of duo)B(7.9+s*1.923,.047,H4+.211,.184,11.443,.554,0xafafa8,6)
  return
 }

 // 404：主楼 67x13.7 + 西端宽7端翼南伸12.6

 let W=67,D=13.7
 cover(0,0,W+.4,D+.4)
 cover(-30.0,13.15,7.4,12.8)
 B(0,0,0,W+.10,D+.10,.42,darkStone2,stone)
 B(0,0,.42,W,D,H4-.42,wallLt,stone)
 flatRoof(0,0,W,D,'S',-33.5,-26.5,true)

 // 北院的短廊过屋面后，到北墙处收在浅灰竖框里，框下留出北入口。
 at(0,-D*.5,PI,()=>{
  campusEnd(-33.5,-30.312,1,41)
  // 一期 20:47–20:51。靠东两樘灰卷帘，外凸的是中间的白框玻璃厅。
  // 继续往西才是灰门与空调机。玻璃厅前的几级台阶中央压了一条短斜板。
  brickGrid(-30.312,-16.15,0,4,4,.72,false,42)
  brickGrid(-16.15,-7.736,F,3,2,.718,false,46)
  brickGrid(-3.064,1.227,F,3,1,.731,false,49)
  brickGrid(1.227,27.8,0,4,7,.726,false,47)
  const shaft=-5.4,front=1.889
  B(shaft,.793,.164,4.672,1.648,18.672,0x9e9e96,6)
  B(shaft,-.447,H4+.009,4.661,2.301,2.234,0xb2b5ae,6)
  B(shaft,.204,18.784,4.858,3.601,.153,0xc2c5bc,5)
  B(shaft,1.727,.643,4.411,.246,17.817,0x6b8186,121,.537)
  for(let s of duo){
    B(shaft+2.221*s,.944,.051,.272,1.977,18.776,wallLt,12,-1)
    B(shaft+s*1.01,front,.692,.071,.091,17.911,0xbfc6c5,6)
  }
  B(shaft,front,.692,.064,.091,17.91,0xc3c9c7,6)
  for(let k=0;k<16;k++){
    const y=.678+k*1.181
    B(shaft,front,y,4.248,.083,.087,0xcad0cf,6)
    if(k%4===0||k===15)B(shaft,front+.008,y-.164,4.271,.142,.196,0xb8bcb5,6)
  }
  B(shaft,front+.042,5.075,4.359,.231,.416,0xb5b8ae,12,-1)
  // 外侧连续的白色矩形门套，中缝上升到墙裙。
  const shutterStart=-16.164,shutterEnd=-7.736
  const gateX=(shutterStart+shutterEnd)*.5,gateW=shutterEnd-shutterStart
  B(gateX,.212,.092,gateW,.392,5.319,0x585854,6)
  B(gateX,.819,4.337,gateW,1.718,1.386,0xcbcbc3,6)
  B(gateX,1.672,5.149,gateW-.116,.022,.036,0xb9bcb3,6)
  B(gateX,.799,5.728,gateW+.076,1.759,.085,0xbfc1ba,6)
  for(let j=-1;j<=1;j++){
    const x=gateX+j*(gateW*.5-.193)
    B(x,.804,.018,.389,1.747,4.334,0xc8c9c1,6)
    B(x,1.675,.028,.352,.031,.149,0xa9aaa4,6)
  }
  for(let s of duo){
    const x=gateX+s*2.013
    B(x,1.172,.119,3.641,.117,4.242,0xb2b2a7,6)
    for(let j of duo)B(x+1.774*j,1.207,.077,.067,.211,4.251,0x777a77,6)
    const ribs=mobile?18:31
    for(let j=0;j<ribs;j++){
      const y=.164+4.168*j/ribs
      B(x,1.248,y,3.542,.069,.034,j<4?0x9a9d99:0xa2a39c,6)
    }
    B(x,1.265,.096,3.567,.139,.096,0x666c6a,6)
    B(x,1.842,.006,3.589,1.241,.111,0xa5a9a1,124)
  }
  // 西侧入口格栅及室外机。装卸坡板与水泥踏面顶齐平。
  B(-.899,.199,.185,4.296,.282,4.294,0x6f6d66,6)
  B(-.935,.928,.721,3.977,.329,3.786,0x414b4c,121,.256)
  B(-.919,1.812,4.383,4.295,3.729,.368,0x9b9d97,124)
  for(let i=0;i<5;i++){
    const x=-2.873+i*.971
    B(x,1.12,.731,.067,.111,3.663,0x8d9797,6)
  }
  for(let y of [.756,1.297,3.431])B(-.944,1.121,y,3.976,.11,.079,0x959b98,6)
  for(let s of duo)B(-1.464+s*.107,1.232,1.612,.063,.073,.769,0xbcc5bf,6)
  B(1.124,1.724,.023,.263,3.521,4.373,0xa6a69f,6)
  for(let j=0;j<2;j++){
   const y=.713+1.108*j
   B(.184,1.598,y,1.137,.696,1.063,0xb2b4aa,6)
   B(.064,1.941,y+.135,.807,.061,.788,0x414647,6)
   for(let k=-2;k<=2;k++)B(.064,1.979,y+.526+k*.147,.746,.035,.043,0x888d87,6)
   B(.586,1.949,y+.668,.128,.051,.116,0x7b99a2,6)
  }
  B(-3.149,2.183,.017,8.977,2.179,.701,0xb8b7ad,125)
  for(let i=0;i<4;i++){
    const u=3.432+.372*i,h=.704-.168*i
    for(let [l,r]of [[-7.641,-2.262],[-1.13,1.334]]){
      B((l+r)/2,u,.007,r-l,.376,h,0xbdb9ae,125)
      B((l+r)/2,u+.172,h-.049,r-l,.071,.056,0x959588,6)
    }
  }
  for(let j of duo)B(-3.149+4.427*j,4.046,.403,1.873,.217,.187,0xd2cec0,overheadSteel,-.374,-H)
  const angle=atan2(-.636,1.697)
  B(-1.694,4.079,.387,1.826,1.129,.033,0x8f5853,overheadSteel,angle,-H)
  for(let i=0;i<8;i++){
    const r=(i+.5)/8
    B(-1.694,3.246+r*1.692,.728-r*.633,1.111,.051,.029,0xb16f64,6)
    B(-1.694,3.246+r*1.692,.006,1.117,.219,.628-r*.63,0x834d4c,6)
  }
  darkCornerWrap(27.8,33.5,48)
  // 爬藤绕开窗洞，沿砖柱、窗楣攀上屋檐。38 号材质随四季变化。
  const greens=[0x375c2b,0x446e32,0x587a39,0x36532d]
  for(let j=0;j<6;j++){
   const x=8.593+3.797*j,peak=[11.81,15.57,16.68,13.41,16.38,15.68][j]
   for(let k=0;k<13;k++){
    let q=.5+.49*cos(2.04*k+1.413*j),h=peak/13
    B(x+.29*sin(k*1.477+j),.763+k*.001,.132+h*k,1.124+q*1.238,.429+q*.115,h+.263,greens[(k+j)%4],38,2+q*.591)
    if((k+j)%2===1)B(x+sin(k*2.611)*1.114,.886,k*h+.382,.543+q*.491,.397,h*.871,greens[(2*k+j)%4],38,2+q)
   }
  }
  for(let j=0;j<5;j++)for(let k=1;k<=4;k++){
   const x=10.481+3.797*j,y=F*k
   if((j===0&&k===4)||(j===2&&k===1))continue
   B(x,.646,y-.417,3.164,.457,.829,greens[(j+k)%4],38,2+.131*j+.024*k)
   for(let u of duo)B(x+u*1.032,.837,y-.569,.888,.414,.844+.348*cos(k+j*u),greens[(j+k+1)%4],38,2+.11*k)
  }
 })
 for(let s of duo)B(5.4+s*1.924,0,H4+.221,.213,13.298,.747,0x92918b,6)
 B(5.4,0,H4+.206,3.592,13.399,.143,0x7f7d77,roof)
 // 西立面（图2左侧：西北角高耸双墙竖塔 + 暗石材双白细线接四跨端翼）
 at(-W*.5,0,-H,()=>{
  stairTower(-3.75,6.2,.42,22.8,21.3,21.0,49)
  campusEnd(-.65,6.85,1,50)
 })
 // 南立面（朝向404-403庭院，避开西翼 x=-33.5..-26.5）
 at(0,D*.5,0,()=>{
  ribbonBay(-26.5,-4.5,false,51)
  lightCore(-1.8,5.4,.74,19.4,true,52)
  B(5.396,.123,.264,3.968,.221,3.429,glassShaft,curtain,.315)
  brickGrid(.9,3.132,0,4,1,.627,false,53)
  brickGrid(7.653,14.5,0,4,2,.623,false,53)
  ribbonBay(14.5,33.5,true,54)
 })
 // 东立面
 at(W*.5,0,H,()=>endDarkFacade(D,true,true,55))
 // 西端南伸端翼（图2左中清晰四跨暗灰砖格构挑框，x: -33.5..-26.5, z: +6.85..+19.45）
 buildWing(-30.0,13.15,7.0,12.6,'S','W',56)
}

// 医学楼 402 至 403。独墅湖航拍第 7、9 秒可见圆厅上部的深橙砖和方形端楼。
// 苏大时景《医学楼》能数清朝球场的两层弧窗和门框。东西向车道在连廊下穿过。
function medCourtLink(){
 const x=105.562,z=-241.235,concrete=0xbcbdb5,glass=0x506d76,brick=0xb66b46
 const sill=0x949893,steel=0x4a5252,cap=0xd5d5c8,len=28.316
 B(x,z,4.381,5.629,len,.368,0x777977,6)
 B(x,z,4.739,4.691,len,11.617,0x5a5f5e,6)
 for(let s of duo){
  at(x+s*2.326,z,s*H,()=>{
   for(let j=0;j<3;j++){
    const y=4.715+j*3.942
    B(0,.134,y,len,.236,3.552,glass,curtain,.189+((j*3+s+6)%5)*.122)
    B(0,.228,y+2.346,len,.119,.129,0xa1adae,6)
    B(0,.211,y+3.419,len,.584,.561,concrete,stone)
   }
   for(let j=0;j<=12;j++){
    const dx=(j-6)*2.317
    B(dx,.302,4.684,j%3===0?.219:.092,.234,11.732,sill,6)
   }
  })
  for(let dz of [-11.496,-8.236,1.254,7.681,12.362]){
   B(x+2.362*s,z+dz,.027,.453,.487,4.415,0x8c8f89,stone)
   B(x+2.362*s,z+dz,.015,.559,.579,.472,0x71756d,stone)
  }
 }
 B(x,z,16.443,5.618,len,.219,0x929087,roof)
 for(let s of duo){
  B(x+2.619*s,z,16.652,.338,len,.531,0x858681,6)
  B(x+2.619*s,z,17.162,.43,len,.118,cap,6)
 }
 for(let [dz,depth,h] of [[-10.445,5.815,3.91],[10.454,5.656,4.073]]){
  B(x,z+dz,16.605,5.949,depth,h,brick,fired)
  B(x,z+dz,16.612+h,6.114,depth+.233,.249,cap,cornice)
  B(x,z+dz,16.848+h,5.687,depth-.17,.114,0x757776,roof)
  for(let s of duo)for(let j of [-1,0,1]){
   B(x+s*2.993,z+dz+.988*j,17.528,.136,.793,.682,0xd1c4ad,6)
   B(x+s*3.057,z+dz+.988*j,17.605,.077,.657,.526,0x404c52,curtain,.23)
  }
 }
 // 圆厅偏在连廊的东侧，北边的弧面贴近路缘。
 at(112.57,-235.45,H,()=>{
  const r=5.83,n=26,a=TAU/n,w=2*r*Math.tan(a/2)
  cover(0,0,10.296,10.252)
  cover(0,0,10.329,10.285,.78,.5)
  disc(0,0,.007,5.507,8.428,0x5a615f,stone,24)
  // 下面两层通高玻璃，门前有两根砖柱。屋顶是有暗色压边的平顶。
  for(let i=-11;i<=11;i++){
   const angle=i*a
   at(r*sin(angle),r*cos(angle),angle,()=>{
    B(0,-.114,.023,w+.018,.572,.148,sill,stone)
    for(let j=0;j<2;j++){
     const y=.153+j*4.218
     B(0,-.212,y,w+.063,.591,3.915,0x364f58,121,.366+.051*((i+12+j*5)%7))
     B(0,-.074,y+3.902,w+.067,.532,.361,concrete,stone)
     for(let k=1;k<=3;k++)if(i!==0||j!==0||k===3)B(0,.127,y+k*.972,w+.035,.089,.083,steel,6)
    }
    B(w*.497,.116,.144,.079,.143,8.168,steel,6)
    if(abs(i)===4||abs(i)===7)B(0,.352,.017,.547,.572,8.463,0xa96548,fired)
   })
  }
  dushuMedRound(r)
  disc(0,0,8.431,5.687,7.153,brick,fired,26)
  ring(0,0,8.366,5.934,.879,.422,0x904c37,fired,n)
  ring(0,0,8.776,5.913,.691,6.646,brick,fired,n)
  ring(0,0,15.41,5.899,.796,.378,0x745245,6,n)
  disc(0,0,15.572,5.881,.134,0x656662,roof,n)
  ring(0,0,15.772,6.101,.461,.554,0x584e49,6,n)
  ring(0,0,16.307,6.092,.508,.122,0xa09785,6,n)
 })
}

// 独墅湖一期东侧公教楼群（302/303/304），+x东 +z南
// 独墅湖东吴门。西望日落可见中文题额，西侧的全景则是英文匾和竖联。
// 这处门没有与柱相接的院墙，也没有本部旧门的铸铁门扇。
function lakeSoochowArch(){
 const plaster=0xf5f3ee,cap=0xece8de,shade=0xd7d2c6,base=0xd8d5cc,text=0x343137
 // sj640 和 sj1343 分别给出两面的券石分缝。中洞收于拱顶的一块楔石，
 // 边洞的券顶只比横檐低半米，券底自身有厚度。
 const main=3.198,outer=7.058,side=5.206
 const {face4,spans}=enlingCurves()
 const seam=0xc3c0b8
 function aperture(cx,r,y,top,d,h,n){
  const p=(t,z)=>[cx-r*cos(t),y+h*sin(t),z],end=(v,z)=>[v[0],top,z]
  spans(0,PI,n,(a,b)=>{
   const u=p(a,d),v=p(b,d),w=p(b,-d),l=p(a,-d)
   face4(u,v,end(v,d),end(u,d),plaster,34)
   face4(w,l,end(l,-d),end(w,-d),plaster,34)
   face4(l,w,v,u,0xe2dfd8,34)
  })
  for(let a of duo){
   const u=cx+a*(r-.006)
   for(let j=0;j<8;j++)B(u,0,.881+(y-.94)*j/8,.022,d*1.947,.021,shade,6)
  }
 }
 function key(cx,y,w,rise,edge){
  for(let s of duo){
   const a=edge*s,b=(edge+.057)*s
   const crown=(z,m)=>[[cx-.407*w,y,z],[cx+.407*w,y,z],[cx+.5*w,y+rise,z],[cx-.5*w,y+rise,z]][m]
   const front=[0,1,2,3].map(i=>crown(b,i))
   face4(...s===1?front:front.reverse(),0xf6f4ef,34)
   for(let j=0;j<4;j++){
    const k=(j+1)%4,set=[crown(b,j),crown(a,j),crown(a,k),crown(b,k)]
    face4(...s===1?set:set.reverse(),shade,6)
   }
  }
 }
 for(let s of duo){
  const x=s*main,u=s*outer
  B(x,0,.024,1.438,1.612,9.478,plaster,34)
  B(x,0,.013,1.547,1.715,.782,base,34)
  B(x,0,.791,1.558,1.742,.086,cap,6)
  // 柱头正面伸出两道灰线。中段内退，顶面再分四阶挑出。
  B(x,0,6.996,1.542,1.711,.085,shade,6)
  B(x,0,7.069,1.639,1.766,.113,cap,34)
  B(x,0,7.166,1.531,1.704,.242,plaster,34)
  B(x,0,7.395,1.641,1.792,.096,shade,34)
  B(x,0,7.482,1.841,1.882,.191,plaster,34)
  for(let i=0;i<4;i++)B(x,0,9.029+i*.116,1.546+i*.116,1.716+i*.142,.129,i%2?cap:0xdcdad3,34)
  B(x,0,9.462,2.034,2.184,.347,plaster,34)
  B(u,0,.025,1.178,1.159,6.409,plaster,34)
  B(u,0,.015,1.302,1.296,.771,base,34)
  B(u,0,.777,1.323,1.329,.093,cap,6)
  B(u,0,6.184,1.244,1.281,.211,cap,34)
  aperture(s*side,1.299,4.504,6.429,.562,1.333,18)
  for(let k of duo)B(s*side,k*.579,6.124,2.598,.039,.066,shade,6)
  key(s*side,5.801,.343,.459,.552)
  B(s*5.724,0,6.217,4.114,1.275,.093,shade,34)
  B(s*5.724,0,6.302,4.209,1.359,.102,cap,34)
  B(s*5.721,0,6.393,4.317,1.434,.225,plaster,34)
  const shoulder=(t,z)=>[s*(3.833+t*1.551),6.563+.587*(1-t)**1.833,z]
  spans(0,1,10,(a,b)=>{
   for(let m of duo){
    const v=shoulder(a,m*.567),w=shoulder(b,m*.567)
    const slab=[[v[0],6.521,v[2]],[w[0],6.521,w[2]],w,v]
    face4(...m===s?slab:slab.reverse(),plaster,34)
    const p=shoulder(a,m*.651),q=shoulder(b,m*.651)
    overheadBar(p[0],p[2],p[1],q[0],q[2],q[1],.117,cap)
    overheadBar(p[0],p[2],p[1]-.122,q[0],q[2],q[1]-.122,.047,shade)
   }
   const top=[shoulder(a,-.681),shoulder(a,.681),shoulder(b,.681),shoulder(b,-.681)]
   face4(...s>0?top:top.reverse(),plaster,34)
  })
 }
 aperture(0,2.484,4.459,7.848,.693,2.453,36)
 key(0,6.873,.594,.985,.677)
 for(let s of duo)for(let a of duo){
  const z=s*.699
  for(let [t,x,y] of [[.34,2.539,5.509],[.542,2.246,6.092],[.831,1.88,6.679],[1.063,1.542,7.254],[1.284,.973,7.823]]){
   const u=2.484*cos(t),v=4.459+2.453*sin(t)
   overheadBar(a*u,z,v+.012,a*x,z,y,.017,seam)
   if(x<2.45)B(a*(x+2.503)/2,z,y-.008,2.516-x,.019,.019,seam,6)
  }
  B(1.374*a,z,7.806,2.198,.021,.023,seam,6)
 }
 B(0,0,7.828,5.009,1.366,1.973,plaster,34)
 B(0,0,9.722,8.122,1.913,.112,shade,6)
 B(0,0,9.809,8.392,2.257,.239,plaster,34)
 B(0,.728,7.992,3.984,.116,.947,shade,34)
 B(0,.784,8.039,3.867,.093,.859,cap,34)
 raisedLine(0,.872,8.475,'學大吳東',3.247,.683,text,0,.062)
 at(0,0,PI,()=>{
  B(0,.708,7.946,4.171,.149,1.059,shade,34)
  B(0,.773,7.989,4.097,.124,.974,cap,34)
  const phrase='UNTO A FULL GROWN MAN'
  // 狭长的拉丁字母单独按竖向笔画排版，列之间留一道细缝。
  const bitmap={U:[17,17,17,17,17,17,14],N:[17,25,25,21,19,19,17],T:[31,4,4,4,4,4,4],
   O:[14,17,17,17,17,17,14],A:[14,17,17,31,17,17,17],F:[31,16,16,30,16,16,16],
   L:[16,16,16,16,16,16,31],G:[14,17,16,23,17,17,14],R:[30,17,17,30,20,18,17],
   W:[17,17,17,21,21,21,10],M:[17,27,21,21,17,17,17]}
  for(let i=0;i<phrase.length;i++){
   let rows=bitmap[phrase[i]]
   if(!rows)continue
   for(let k=0;k<5;k++){
    for(let r=0;r<7;){
     const a=r
     while(r<7&&(rows[r]&(16>>k)))r++
     if(r>a)B((i-10)*.177+(k-2)*.029,.859,8.617-r*.041,.031,.036,(r-a)*.041+.002,text,6)
     r++
    }
   }
  }
  for(let s of duo){
   lettering(s*main,.867,4.625,s>0?'養天地正氣':'法古今完人',4.528,.727,text,true,false,true)
   for(let j=0;j<(s>0?2:1);j++)for(let k=0;k<5;k++){
    B(s*outer+(j-.5)*.156,.592,2.596+k*.115,.089,.043,.067,0x837d74,6)
    B(s*outer+(j-.5)*.156,.592,2.626+k*.115,.04,.045,.063,0x807971,6)
   }
  }
 })
 soft(0,0,15.86,1.994)
}

function lakeArchCourt(){
 const prev=seed
 // P3 三拱门铺装，灰色人字形砖中每隔几米有一道浅石横带。
 reserve(137.32,-154,11.597,28.737)
 rect(136.554,-154,13.013,17.626,'#a7a39a',0,.249)
 rect(136.554,-154,12.952,17.135,'#888886',0,.128)
 rect(127.415,-154,7.776,13.953,'#8c8983',0,.654)
 if(flat)for(let x of [122.767,125.9,129.033,132.166,135.299,138.432,141.565,144.698])rect(x,-154,.227,x<130?13.43:16.998,'#d0cbc1')
 dushuGateForecourt()
 rect(148.674,-154,4.597,16.953,'#b2ac9d',0,.169)
 for(let s of duo){
  const border=-154+s*8.947
  B(137.722,border,.01,10.141,.171,.138,0xcbc4b7,stone)
  for(let i=0;i<3;i++){
   const x=133.743+i*3.812,z=border+s*.365
   B(x,z,.008,.152,.141,.533,0x3b4442,6)
   B(x,z,.504,.252,.238,.258,0xffe9bd,bulb,.699)
   B(x,z,.746,.323,.318,.092,0x3d4647,6)
  }
  for(let [x,off,h] of [[133.41,12.166,7.366],[137.822,10.455,7.836],[141.111,12.772,8.193]]){
   if(s>0&&x<135)continue
   const z=-154+s*off
   archBlossom(x,z,h,s*.571+x*.416)
   for(let q of duo)overheadBar(x+q*.631,z+.478,.122,x,z,1.994,.075,0x806649)
   overheadBar(x,z-.768,.032,x,z,1.996,.076,0x786044)
   B(x,z,1.944,.461,.467,.148,0x6b5c41,6)
  }
  hedge(136.009,border+s*.727,138.615,border+s*.734,.726,.504,0x497338)
 }
 // 《独墅湖校区的东吴大学旧址》可见路两旁的浅色塑像、方座和矮庭院灯。
 // 只画能看见的肩部轮廓，斑驳树影遮住的面部和铭牌不题名。
 for(let s of duo){
  const x=131.757,z=-154+s*8.035
  track([[x,-154+s*6.685],[x,z]],1.419,'#a5a498')
  soft(x,z,1.552,1.571)
  at(x,z,s>0?PI+.284:-.284,()=>{
   B(0,0,.008,1.343,1.376,.127,0xb0a594,stone)
   B(0,0,.125,1.092,1.066,.808,0xab9e88,stone)
   B(0,0,.913,1.291,1.283,1.104,0xc1b5a2,stone)
   B(0,0,2.002,1.319,1.299,.089,0xddd4c4,6)
   B(0,.645,1.159,.564,.049,.603,0x483c30,6)
   B(0,.673,1.195,.522,.026,.529,0x554943,6)
   for(let j=0;j<4;j++)B(0,.694,1.356+j*.076,j===3?.146:.338,.014,.023,0x938573,6)
   B(0,.004,2.073,.629,.59,.117,0xd7d4ca,34)
   for(let j=0;j<4;j++){
    const w=.497+j*.169
    B(0,.032,2.179+j*.084,w,.536,.098,0xe3e2d7,34)
   }
   B(0,.01,2.491,.914,.493,.146,0xf3f0e8,34)
   B(0,.009,2.623,.668,.432,.127,0xe3dfd4,34)
   B(0,-.022,2.711,.293,.302,.193,0xdbd9ce,34)
   B(0,.018,2.813,.387,.399,.306,0xf2f0e7,34)
   B(0,-.024,3.089,.412,.438,.161,0xe5e1d9,34)
   B(0,-.062,3.229,.325,.327,.066,0xebe8da,34)
   for(let i of duo)overheadBar(i*.221,.223,2.697,i*.022,.307,2.394,.075,0xd9d6c9)
  })
  const u=-154+s*7.722
  for(let q of s>0?[127.412,130.711]:[127.412,132.718]){
   B(q,u,.011,.177,.174,.643,0x363737,6)
   B(q,u,.607,.223,.216,.364,0xffdd99,bulb,.532)
   for(let k=0;k<4;k++)B(q,u,.61+k*.102,.268,.266,.043,0x293638,6)
   B(q,u,.958,.274,.283,.089,0x293432,6)
  }
 }
 // 旗台正对三拱门中洞，南北两侧都可绕行。方石边沿不延伸到环湖跑道。
 rect(149.236,-154,3.191,4.762,'#d1c8b9',0,.117)
 B(149.219,-154,.012,2.117,4.342,.236,0xb6ad9e,stone)
 B(149.221,-154,.248,2.166,4.384,.114,0xdad5c9,stone)
 B(149.218,-154,.352,.398,.403,.389,0xbfc3bd,6)
 B(149.218,-154,.722,.215,.216,6.379,0xd3d4c9,6)
 pole(149.218,-154,.355,21.62,.318,.127)
 // “北陆缘”在门西南的树丛下。石背细刻难以辨读，仅做浅色粗石面。
 at(134.894,-142.659,-1.921,()=>{
  rect(...dot(0,0),3.375,2.394,'#786953',A,.269)
  for(let s of duo){
   B(0,s*1.079,.014,3.307,.131,.173,0xa8a191,stone)
   B(s*1.609,0,.017,.141,2.078,.176,0xa8a191,stone)
  }
  B(0,-.046,.139,2.433,1.366,.627,0x766559,stone)
  B(-.062,.011,.684,2.314,1.261,1.325,0x776b62,stone)
  B(-.136,.052,1.966,1.919,1.18,.323,0x80736a,stone)
  B(-.095,.036,2.273,1.523,.995,.205,0x897a70,stone)
  B(.013,.016,2.449,1.034,.812,.117,0x978779,stone)
  B(-.12,.665,.273,1.195,.117,1.95,0x70635a,stone)
  B(.868,.05,.188,.677,1.113,1.336,0x75665d,stone)
  B(-1.123,.174,.122,.248,.861,1.464,0x7e7263,stone)
  B(.12,-.636,.316,1.627,.139,1.762,0x988d83,stone)
  lettering(-.046,.776,1.273,'北陆缘',1.968,.734,0xf6c45c,true,false,true)
  for(let i=0;i<7;i++){
   const x=.82*sin(i*1.751),z=.716*cos(i*1.75)
   B(x,z,.014,.537,.363,.243,0x5f7338,pine)
  }
  soft(0,0,3.467,2.373)
 })
 for(let k=0;k<=5;k++){
  let x=135.251+.383*k,z=-140.436+.487*k
  rect(x,z,1.816,.437,'#b2ab9b',.561-.106*k)
 }
 seed=prev
}


// 校方相册《寒冷的星期四》。深浅拼砖路两旁，弧形种植池、石凳和灯柱对向错开。
// 西侧梯间的玻璃角和四个小方孔与航拍 104 秒相互核对，路径尺寸按楼间距压缩。
function publicCourtGarden(){
 const saved=seed,z=-126.284
 reserve(92,z,50.368,14.97)
 rect(92,z,50.152,14.354,'#968862',0,.34)
 for(let s of duo){
  rect(92,z+5.713*s,49.696,2.801,'#837e50',0,.357)
  rect(92,z+4.705*s,49.643,.237,'#afa089',0,.107)
 }
 track([[65.481,z],[117.17,z]],3.868,'#b2a28f',null,true)
 track([[65.481,z],[117.17,z]],3.514,'#876457',null,true)
 for(let j=0;j<20;j++){
  let x=65.623+j*2.494
  rect(x,z,.336,3.491,'#d6ccbc')
  for(let k=0;k<3;k++)rect(x+.629+k*.581,z,.077,3.479,'#775b50')
 }
 // 一边是白色石阶，另一边是玻璃小门，从夹院两头进来中路贯通。
 for(let [x,dx] of [[75.142,2.342],[95.979,5.728],[112.531,2.766]]){
  rect(x,z,dx+.417,13.824,'#a79884',0,.113)
  rect(x,z,dx,13.688,'#c9b8a5',0,.094)
  for(let j=-3;j<=3;j++)rect(x,z+j*1.661,dx,.121,'#ac9e90')
 }
 for(let s of duo){
  const x=s<0?85.712:104.679
  const arc=(i,rx,rz,off=1.521)=>{
   const t=i*PI/24
   return [x-rx*cos(t),z+s*(off+rz*sin(t))]
  }
  const edge=[],inside=[]
  for(let j=0;j<=24;j++){
   edge.push(arc(j,7.419,3.891))
   inside.push(arc(j,4.181,1.551,1.456))
  }
  fill(edge,s<0?'#c4ab92':'#af8d7c')
  for(let j=1;j<edge.length;j++){
   const a=edge[j-1],b=edge[j],ia=inside[j-1],ib=inside[j]
   track([a,ia],.098,'#907761')
   track([a,b],.611,j%2?'#d1c9b9':'#beb7a4')
   track([a,arc(j-1,6.854,3.55)],.159,'#766854')
   stroke(...ia,...ib,.005,.173,.174,0xd3c9b9,stone,.045)
  }
  fill(inside,s<0?'#718248':'#554439')
  stroke(...inside[0],...inside[24],.007,.194,.177,0xc1b7a5,stone,.025)
  for(let j=-3;j<=3;j++){
   const h=1.117-.414*abs(j/3)
   B(x+j*.896,z+s*(1.682+.316*h),.055,.953,h*.813,.527*h,s<0?0x678541:0x684139,pine)
   B(x+j*.911,z+s*(1.683+.294*h),.321*h,.811,h*.717,.411*h,s<0?0x819944:0x784642,pine)
  }
  const tc=x+.813*s,tz=z+s*2.273
  tree(tc,tz,10.657,.582+.182*s,{trunk:.49,crown:.682})
  // 两条浅石凳沿弧线朝向中路，灯柱靠植被一侧。
  at(x-.352*s,z+s*4.813,-.059*s,()=>{
   for(let k of duo)B(k*1.127,0,.005,.343,.473,.427,0x82817e,stone)
   B(0,0,.399,3.273,.599,.182,0xccc0ae,stone)
   soft(0,0,3.34,.689)
  })
  for(let j of [3,14,21]){
   const [u,v]=arc(j,7.797,4.198)
   B(u,v,.019,.169,.186,.434,0x373e3e,6)
   B(u,v,.428,.171,.176,.265,0xffe8b5,bulb,.752)
   B(u,v,.683,.214,.218,.082,0x343c39,6)
  }
 }
 for(let [x,u] of [[71.332,80.019],[83.999,90.278],[100.261,111.788]]){
  hedge(x,-131.753,u,-131.753,.868,.745,0x416638)
 }
 for(let [x,p] of [[71.347,-123.591],[80.394,-121.519],[89.369,-121.611],[104.91,-130.202],[112.213,-129.391]]){
  tree(x,p,8.315+1.367*sin(p),.538+.23*cos(x),{trunk:.534,crown:.618})
  soft(x,p,2.628,2.012)
 }
 // 北侧大门前的浅石阶和树带，靠转角的自行车与石质路缘之间留出通道。
 reserve(100,-148.03,61.122,6.14)
 rect(88.001,-148.393,12.716,5.307,'#b9b3a7',0,.226)
 for(let x of [73.675,79.391,96.32,103.114,110.513,117.377,123.201,129.465]){
  const h=7.799+.901*cos(x)
  if(x>121){
   archBlossom(x,-146.705,h*.942,x*.398)
   continue
  }
  tree(x,-148.332,h,.386+.126*sin(x),{trunk:.527,crown:.756})
  const w=round(h*.084*4)*.25*.527+.057
  B(x,-148.332,.019,w,w,1.163,0xf1e7d5,6)
 }
 for(let [x,u] of [[71.689,80.218],[97.557,108.717],[114.82,126.875]]){
  hedge(x,-146.789,u,-146.789,.941,.783,0x56783a)
 }
 rect(131.318,-140.742,3.511,11.131,'#ada795',0,.245)
 for(let j=0;j<6;j++){
  parkedCycle(131.287,-144.563+1.192*j,-.208+.14*cos(j),[0x30383a,0x667782,0x495d61,0x447e85,0xa75a4a,0x51595a][j],j===4)
 }
 seed=saved
}


function eastPublicPair(no){
 const id=+no
 const wallWarm=0xdcd7cd,wallLight=0xe5e0d6,wallShade=0xcbc6bc
 const plinthCol=0x8b8983,slabCol=0xd4cfc5
 const brickGrey=0x5b5f63,brickDark=0x4a4e53,brickLine=0xcfd2ce
 const terraBase=0xab6244,orangeTop=0xc9623b,orangeTrim=0xb55331
 const roofSlab=0x464a50,roofTop=0x545960,deckGrey=0x7f8387
 const glassWin=0x374f5c,glassCurt=0x4c6878,glassStair=0x607884
 const darkCore=0x2c363e,mullDark=0x474d54,mullAlu=0x9ea6ac
 const lit=n=>((n*37+13)%19)/19*.72+.14

 // 302、303 轴线相同，灰砖挑框的最上层分四窗，下面是两扇宽窗。
 function deepEntry(x,z,h){
  for(let u of duo)B(x+u*3.591,z-1.49,h,.176,2.773,.117,0xbeb8ab,6)
  for(let j=-2;j<=2;j++)B(x+1.211*j,z-1.733,h,.078,3.017,.118,0xbab4a7,6)
 }

 // 暖灰白墙面成对窄竖窗（含窗台与顶眉）
 function twinWins(cx,zWall,dir,y0,fCount,F,sep,seed){
  for(let j=0;j<fCount;j++){
   let wy=y0+j*F+.85
   for(let s of duo){
    B(cx+s*sep,zWall+dir*.04,wy,.76,.12,2.24,glassWin,sash,lit(seed+j*11+(s>0?3:0)))
   }
   B(cx,zWall+dir*.12,wy-.16,sep*2+1.04,.24,.16,slabCol,cornice)
   B(cx,zWall+dir*.10,wy+2.24,sep*2+.96,.20,.12,wallShade,cornice)
  }
 }

 // 5层内退长排顶窗（带竖挺、亮窗横档与窗台）
 function topRibbon(x0,x1,zRec,dir,y0,y1,n,seed){
  const span=x1-x0,step=span/n,h=y1-y0
  B((x0+x1)*.5,zRec+dir*.16,y0,span+.16,.34,.20,mullDark,cornice)
  B((x0+x1)*.5,zRec+dir*.13,y0+h*.68,span+.08,.22,.12,mullDark)
  for(let i=0;i<n;i++){
   let wx=x0+(i+.5)*step
   B(wx,zRec+dir*.04,y0+.20,step-.22,.14,h-.24,glassCurt,curtain,lit(seed+i*5))
  }
  for(let i=0;i<=n;i++){
   B(x0+i*step,zRec+dir*.11,y0+.16,.18,.24,h-.16,mullDark)
  }
 }

 // 行人级实退凹玻璃门厅（嵌于退凹一层基座，无实墙遮挡）
 function portal(cx,zWall,dir,w,h,depth,nDoor,seed){
  const zIn=zWall-dir*depth
  B(cx,zWall-dir*(depth*.5),0,w+.6,depth+.3,.18,0xc5c0b6,stone)
  B(cx,zIn-dir*.04,.18,w+.08,.18,h-.18,darkCore)
  B(cx,zIn+dir*.10,.22,w-.20,.14,h-.30,glassCurt,curtain,.78+((seed%3)*.04))
  B(cx,zIn+dir*.18,2.68,w-.14,.16,.14,mullAlu)
  for(let i=0;i<=nDoor;i++)B(cx-w*.5+.10+i*(w-.20)/nDoor,zIn+dir*.18,.18,.12,.16,h-.22,mullAlu)
  // 居中双开玻璃门把手
  for(let s of duo)B(cx+s*.22,zIn+dir*.226,1.18,.07,.209,.56,0xdad4c6)
  for(let s of duo)B(cx+s*(w*.5+.28),zWall-dir*(depth*.40),0,.54,depth+.30,h,brickGrey,fired)
  B(cx,zWall+dir*.26,h-.20,w+1.4,depth+1.05,.28,roofSlab,cornice)
  B(cx,zWall+dir*.26,h+.08,w+1.48,depth+1.13,.10,roofTop,roof)
  for(let i=-1;i<=1;i++)B(cx+i*(w*.28),zWall-dir*(depth*.22),h-.25,.34,.34,.06,0xfff2cc,bulb,.90)
 }

 // 山墙竖向玻璃楼梯槽（含楼层板与立挺）
 function sideStairSlot(xFace,dir,zCen,slotD,y0,floors,F,seed){
  const totalH=floors*F
  B(xFace-dir*.08,zCen,y0,.20,slotD+.18,totalH,darkCore)
  for(let j=0;j<floors;j++){
   let y=y0+j*F
   B(xFace+dir*.05,zCen,y+.18,.14,slotD-.24,F-.36,glassStair,curtain,.42+((seed+j*3)%5)*.09)
   if(j>0)B(xFace+dir*.10,zCen,y-.16,.24,slotD+.08,.32,mullAlu,cornice)
  }
  for(let s of duo)B(xFace+dir*.10,zCen+s*(slotD*.5-.08),y0,.24,.18,totalH,mullAlu)
 }

 // 屋顶空调外机排组
 function roofAC(cx,cz,y,cols,rows){
  for(let i=0;i<cols;i++){
   for(let k=0;k<rows;k++){
    B(cx+(i-(cols-1)*.5)*1.65,cz+(k-(rows-1)*.5)*1.15,y,1.26,.68,.92,0xeeeadf,condenser)
   }
  }
 }

 // 三零三临枫香路，三零二朝向夹院。航拍 102–104 秒能分辨两面北墙，
 // 同样的橘红首层、方孔和白色深门廊，在两楼的排列和开口高度却不同。
 function northCourtFace(short){
  const levels=short?4:5,F=4,h=F*levels,start=short?-29.5:-23,end=short?19.5:23
  const middle=(start+end)*.5,span=end-start
  const px=short?-11.915:6.213,pw=short?7.97:7.948
  const xa=px-pw/2,xb=px+pw/2,head=3*F
  // 高门廊的尽端是玻璃门，门上有两道窄连桥。
  B(middle,1.68,0,span,6.54,.46,plinthCol,6)
  B(middle,1.68,.46,span,6.54,3.54,wallShade,stone)
  B(middle,2.23,F,span,7.64,12,wallWarm,stone)
  if(!short)B(middle,1.855,16,span-.15,6.89,4,wallWarm,stone)
  for(let [a,b] of [[start,xa],[xb,end]]){
   let x=(a+b)/2,w=b-a
   B(x,-3.82,0,w,4.46,.42,plinthCol,stone)
   B(x,-3.82,.42,w,4.46,3.58,terraBase,fired)
   B(x,-3.82,4,w,4.46,8,wallWarm,stone)
  }
  B(middle,-3.82,head,span,4.46,h-head,wallWarm,stone)
  B(middle,-6.132,h-.239,span+.038,.267,.371,slabCol,6)
  B(px,-3.887,.017,pw+.042,4.631,.432,0xaaa397,stone)
  for(let i=-3;i<=3;i++)B(px+i*.994,-4.019,.44,.039,3.899,.021,0x8c8981,6)
  deepEntry(px,-2.431,11.916)
  B(px,-1.623,.409,pw,.278,11.621,0x303b41,6)
  B(px,-1.786,.436,pw-.811,.171,3.241,glassCurt,curtain,.69)
  for(let k=-3;k<=3;k++)B(px+k*(pw-.864)/6,-1.892,.441,.102,.121,3.337,mullAlu,6)
  for(let u of duo)B(px+u*.256,-1.939,1.402,.066,.198,.744,0xcfcfc6,6)
  B(px,-1.931,2.846,pw-.711,.12,.127,mullAlu,6)
  B(px,-1.922,.439,pw-.846,.145,.182,0x778084,6)
  for(let k of duo)B(px+k*1.18,-1.926,.47,.123,.184,2.454,0xc5c2b7,6)
  for(let j=1;j<3;j++){
   B(px,-1.779,F*j+.175,pw-.511,.183,3.431,glassStair,curtain,lit(731+j))
   B(px,-2.624,F*j-.224,pw+.08,2.362,.306,slabCol,6)
   B(px,-3.644,F*j+.051,pw+.045,.113,.812,0x606c70,curtain,.23)
   for(let k of [-1,1])B(px+k*pw*.266,-3.757,F*j+.382,pw*.412,.085,.068,0xa5aea9,6)
   B(px,-3.662,F*j-.171,pw+.081,.257,.171,0xa19582,6)
   B(px,-3.693,F*j+.857,pw+.029,.243,.095,mullAlu,6)
   B(px,-2.923,F*j-.298,1.893,.494,.089,0xfff0cd,bulb,.826)
   for(let i=1;i<4;i++)B(px+(i-2)*pw*.228,-3.759,F*j,.069,.079,.869,mullAlu,6)
  }
  for(let s of duo){
   B(px+s*(pw*.5-.069),-3.814,.166,.151,4.482,11.834,wallLight,stone)
   B(px+s*(pw*.5+.118),-6.107,.337,.231,.197,11.693,wallShade,6)
   B(px+s*(pw*.5+.174),-6.113,11.923,.293,.18,.452,wallShade,6)
   B(px+s*(pw*.5-.596),-4.483,11.871,.253,.696,.119,0xeae4bd,bulb,.736)
  }
  for(let j=0;j<3;j++){
   const y=.441-j*.147
   B(px,-6.728-j*.543,.005,pw+1.144+j*.367,1.219,y,0xbeb9ad,stone)
   B(px,-7.325-j*.543,y-.097,pw+1.152+j*.367,.105,.094,0xdedbd2,6)
  }
  // 白墙上小小的四孔和狭窗带，最上面的窗和四框砖窗分别细排。
  const holes=(x,start,stop)=>{
   for(let j=start;j<stop;j++)for(let i of duo)for(let k of duo){
    B(x+i*.276,-6.103,j*F+1.771+k*.409,.322,.132,.421,0x435157,curtain,.104)
    if(k<0)B(x+i*.276,-6.231,j*F+1.763,.343,.376,.072,0x8f9491,6)
   }
  }
  const slim=(x,j,w=.615)=>{
   B(x,-6.097,j*F+.699,w,.147,2.312,glassWin,sash,lit(15+j+floor(x)))
   B(x,-6.149,j*F+2.539,w+.059,.133,.162,wallLight,6)
   B(x,-6.143,j*F+3.043,w+.059,.223,.172,slabCol,6)
   B(x,-6.129,j*F+.562,w+.166,.309,.169,slabCol,6)
  }
  const pairs=(x,start,stop,gap=.419)=>{
   for(let j=start;j<stop;j++)for(let s of duo)slim(x+s*gap,j)
  }
  for(let x of short?[-16.821,-7.057,18.739]:[-18.615,-8.439,1.255,11.311,21.019])holes(x,0,levels)
  for(let x of short?[-25.043,.944,9.072,17.077]:[-16.872,-.383])pairs(x,0,levels)
  for(let k=-1;k<=1;k++)pairs(px+k*2.574,3,levels,.483)
  const frames=short?[-20.81,-3.101,5.01,13.064]:[-12.836,-4.472,16.203]
  for(let [i,x] of frames.entries()){
   const width=short?6.129:6.352
   const dx=(width-.761)/4
   at(x,-6.05,PI,()=>teachingGrid(0,0,width,F,4,31+i*17,0x55595a,.21))
   for(let s of duo){
    B(x+s*width*.463,-6.128,.163,.491,.406,3.917,brickGrey,fired)
    B(x+s*dx,-6.111,.514,dx*2-.127,.162,3.203,glassCurt,curtain,lit(127+i))
   }
   if(!short)for(let k=-1.5;k<=1.5;k++)slim(x+dx*k,4,.759)
  }
  // 西端玻璃梯间，两块高出屋面的灰砖片墙错开，北面有成双的白色腰线。
  let sx=start+1.516
  B(sx,-6.144,.073,3.063,.554,h+.577,brickGrey,fired)
  B(start+.303,-6.395,.272,.853,.602,h+.468,glassStair,curtain,.382)
  for(let j=1;j<=levels;j++)for(let offset of [-.165,.163]){
   B(sx,-6.443,F*j+offset,3.169,.069,.089,brickLine,6)
   B(start+.368,-6.742,F*j+offset,.917,.087,.111,mullAlu,6)
  }
  for(let [i,z] of [-6.199,-2.483].entries()){
   B(sx,z,h+.247,3.823,.334,2.826+i*.518,brickGrey,fired)
   B(sx,z,h+3.051+i*.518,3.872,.397,.169,brickLine,roof)
   for(let y of [h+1.777,h+2.036])B(sx,z-.169,y,3.854,.079,.087,brickLine,6)
  }
  B(sx,-4.291,h+.492,3.277,3.49,1.722,glassStair,curtain,.281)
  B(sx,-4.298,h+2.209,3.422,3.621,.139,brickDark,roof)
  // 从枫香路向东回看，西端的玻璃井明显突出。北侧砖片较矮，另一片墙高出窗顶。
  const top=h+2.673
  B(start-.531,-4.781,.316,1.251,3.112,top-.471,0x71868b,curtain,.375)
  B(start-.503,-6.43,.32,1.368,.641,top-.521,0x71868a,curtain,.473)
  B(start-.499,-4.873,top-.212,1.515,4.019,.276,slabCol,6)
  B(start-.467,-2.613,.127,1.457,.407,top+.489,brickGrey,fired)
  B(start-.466,-2.612,top+.605,1.532,.462,.095,slabCol,6)
  for(let i=-1;i<2;i++)B(start-1.159,-4.869+1.567*i,.341,.142,.109,top-.363,mullDark,6)
  for(let j=1;j<=levels*4+2;j++){
   B(start-.519,-4.986,j-.117,1.461,3.612,j%4?.076:.14,j%4?mullDark:mullAlu,6)
  }
  if(short){
   // 303 的爬藤攀上西角的竖墙，再从屋檐向东铺开。冬季随季节褪去。
   for(let i=0;i<4;i++)teachingClimber(sx-1.077+i*.772,-6.54,.126,13.914+1.705*sin(i*1.922),1.033,5+i)
   for(let i=0;i<7;i++)B(sx+1.467+i*.468,-6.261,14.918+.297*cos(i*1.616),.646,.437,.382+1.628*(1-i/7),0x4e7438,38,2+.113*i)
  }else{
   // 302 向西的玻璃槽高一层，南端有一片不被窗带打断的暖白实墙。
   for(let j=0;j<5;j++){
    B(start-.162,.968,j*F+.627,.358,3.251,2.864,glassWin,sash,lit(723+j))
    B(start-.321,.944,j*F+.482,.484,3.494,.191,wallShade,6)
   }
   B(start-.204,4.198,.41,.398,3.88,19.61,wallLight,stone)
  }
 }

 function build303(){
  const F=4,h4=16,h5=16
  cover(0,0,59.2,13.2)
  northCourtFace(true)
  // 南面朝向 302 北面的院子。
  for(let [sx,sw] of [[-18.85,21.3],[8.85,21.3]]){
   B(sx,5.50,.46,sw,1.10,F-.46,wallWarm,stone)
   B(sx,5.50,0,sw,1.22,.46,plinthCol,cornice)
  }
  // 东塔南侧暖灰白过渡体（x: +19.52..+29.50，z: -0.60..+6.05，无共面重叠）
  B(24.51,2.725,0,9.98,6.75,.46,plinthCol,cornice)
  B(24.51,2.725,.46,9.98,6.65,h4-.46,wallWarm,stone)
  // 薄深灰板屋面（主楼+东侧南段干净分界，顶面可积雪）
  B(-5.15,0,h5,49.30,13.4,.36,roofSlab,cornice)
  B(-5.15,0,h5+.36,49.36,13.5,.14,roofTop,roof)
  B(-5.15,0,h5+.44,48.0,12.1,.14,deckGrey,roof)
  B(24.64,2.92,h5,10.24,7.2,.36,roofSlab,cornice)
  B(24.64,2.92,h5+.36,10.30,7.3,.14,roofTop,roof)

  // 2. +x端东北角灰砖与竖向玻璃砖楼梯间塔楼（x: +19.52..+29.50, z: -6.50..-0.62）
  // 灰砖实心体（x: +19.52..+25.40, 高20.8）
  B(22.46,-3.56,0,5.88,5.94,.46,brickDark,cornice)
  B(22.46,-3.56,.46,5.88,5.88,20.34,brickGrey,fired)
  B(22.46,-3.56,20.8,6.04,6.04,.28,brickDark,roof)
  // 灰砖水平细白灰腰线（朝北与朝西）
  for(let y of [3.84,4.16,7.84,8.16,11.84,12.16,15.84,16.16,19.74,20.08]){
   B(22.46,-6.54,y,5.96,.10,.15,brickLine,cornice)
   B(19.48,-3.56,y,.10,5.96,.15,brickLine,cornice)
  }
  // 东北角竖向玻璃砖/幕墙楼梯间（x: +25.42..+29.50, z: -6.50..-0.62, 高19.6）
  B(27.36,-3.46,.46,3.48,5.08,19.14,darkCore)
  B(27.46,-3.56,0,4.08,5.88,.46,brickDark,cornice)
  for(let j=0;j<5;j++){
   let y=.62+j*3.84
   B(27.36,-6.26,y,3.55,.16,3.42,glassStair,curtain,.46+(j%3)*.12)
   B(29.26,-3.56,y,.16,5.32,3.42,glassStair,curtain,.42+((j+1)%3)*.12)
   // 玻璃砖水平细横框
   B(27.36,-6.33,y+1.70,3.62,.10,.10,mullAlu)
   B(29.33,-3.56,y+1.70,.10,5.40,.10,mullAlu)
   if(j>0){
    B(27.46,-6.36,y-.22,3.88,.26,.34,mullAlu,cornice)
    B(29.36,-3.56,y-.22,.26,5.66,.34,mullAlu,cornice)
   }
  }
  for(let mx of [25.60,27.46,29.36])B(mx,-6.36,.46,.22,.26,19.2,mullAlu)
  for(let mz of [-6.36,-4.46,-2.56,-.76])B(29.36,mz,.46,.26,.22,19.2,mullAlu)
  // 楼梯间顶灰砖框帽与高出平屋顶的张开片墙+横梁
  B(27.46,-3.56,19.60,4.16,5.96,.56,brickGrey,cornice)
  B(27.46,-3.56,20.16,4.22,6.02,.14,roofTop,roof)
  B(29.22,-3.56,20.16,.52,5.88,1.72,brickGrey,fired)
  B(29.22,-3.56,21.88,.58,5.94,.16,brickLine,roof)
  B(27.36,-6.28,20.16,3.88,.44,1.20,brickGrey,fired)
  for(let bz of [-5.2,-3.5,-1.8])B(27.36,bz,20.65,3.70,.28,.34,brickLine,cornice)

  // 4. 303南立面（+z，zWall=+6.05，面朝302内院）
  for(let y of [4.0,8.0,12.0,16.0])B(0,6.28,y-.16,59.1,.56,.28,slabCol,cornice)
  // 朝向 302 的一面，窗外挑出细石台。入口两侧的短墙在首层落成橘红砖柱。
  for(let [i,x] of [-24.881,-15.613,5.894,15.031,24.399].entries()){
   teachingGrid(x,6.05,7.324,F,4,219+i*11,0x767474)
  }
  for(let x of [-20.215,-10.436,-.391,10.427,19.786])twinWins(x,6.05,1,4,3,F,.413,271)
  for(let j=1;j<4;j++){
   B(-5.309,6.109,j*F+.467,6.152,.184,3.12,glassWin,sash,.483)
   B(-5.32,6.209,j*F+.367,6.234,.467,.123,slabCol,6)
   for(let k of [-1,0,1])B(-5.296+1.531*k,6.248,j*F+.471,.099,.106,3.186,mullAlu,6)
  }
  // 南侧一层入口门厅与教室窗
  portal(-5.0,6.05,1,6.4,3.75,1.08,4,304)
  for(let [i,gx] of [-25.5,-19.2,-12.5,2.5,9.5,16.5,24.2].entries()){
   B(gx,6.08,.85,4.8,.14,2.65,glassWin,sash,lit(310+i*9))
   B(gx,6.16,.72,5.0,.22,.14,slabCol,cornice)
  }
  for(let x of [-26.534,-25.074,-15.66,-9.643,4.941,6.381,12.417]){
   B(x,6.905,.138,1.008,.191,.741,0x858b87,screenWall)
   B(x,6.658,.075,1.207,.549,.977,0xc7cacc,condenser)
   B(x,6.553,.015,1.309,.744,.109,0xabaea8,stone)
  }
  for(let x of [-15.4,-9.623,-.858,6.001,12.925,20.218]){
   B(x,6.132,.481,.659,.512,3.542,terraBase,fired)
  }
  // 5. 西端山墙（-x，x=-29.5）与东端南半墙（+x，x=+29.5）
  sideStairSlot(-29.5,-1,-1.057,2.433,.5,4,F,390)
  B(-29.636,3.131,.237,.249,5.599,15.722,wallLight,stone)
  B(-29.55,-5.3,.46,.34,1.65,15.54,brickGrey,fired)
  for(let y of [4.0,8.0,12.0,16.0])B(-29.62,-5.3,y,.42,1.72,.14,brickLine,cornice)
  for(let j=1;j<4;j++)B(-29.56,3.0,j*F+.85,.12,2.2,2.30,glassWin,sash,lit(410+j*7))
  B(-29.60,3.0,.16,.18,2.2,3.15,glassCurt,curtain,.68)
  B(-29.92,3.0,3.35,.88,3.2,.24,roofSlab,cornice)
  B(-29.92,3.0,3.59,.92,3.26,.08,roofTop,roof)
  // 东端南半暖灰白墙窗
  for(let j=0;j<4;j++)B(29.55,2.8,j*F+.92,.14,3.6,2.35,glassWin,sash,lit(430+j*7))
  for(let y of [4.0,8.0,12.0,16.0])B(29.62,2.8,y-.14,.28,6.6,.22,slabCol,cornice)

  // 6. 屋顶女儿墙片墙、西侧楼梯间出屋面与设备
  for(let sz of [-6.02,6.02])B(-5.2,sz,h5+.50,48.4,.32,.46,roofSlab,cornice)
  roofAC(-8.771,-1.095,h5+.58,4,2)
  // 西端小组设备在门廊与楼梯之间。屋面中部两条深浅不一的收边。
  for(let z of [2.115,2.828])B(-4.768,z,h5+.552,23.04,.082,.095,0x6f736d,6)
  B(-22.034,-.089,h5+.568,.224,5.084,.187,0xc1beb2,6)
  roofAC(-23.5,1.8,h5+.58,3,2)
  for(let x of [-26.035,-22.132,-18.229,-14.326,-10.423,-6.52,-2.617,1.286,5.189,9.092,12.995,16.898]){
   B(x,.001,h5+.568,.057,11.735,.047,0x737472,6)
  }
  B(-13.662,-1.219,h5+.561,4.181,.283,.164,0xbfc0ba,6)
  B(-12.986,.417,h5+.557,.271,3.336,.172,0xbabdb6,6)
 }

 function build302(){
  const F=4.0,h4=16.0,h5=20.0
  cover(0,0,46.2,13.2)

  northCourtFace(false)
  // 南侧一层实墙（避开x=-0.5主入口与x=+18.2东次入口）
  for(let [sx,sw] of [[-13.35,19.3],[9.55,13.7],[21.50,3.0]]){
   B(sx,5.50,.46,sw,1.10,F-.46,wallWarm,stone)
   B(sx,5.50,0,sw,1.22,.46,plinthCol,cornice)
  }
  // 薄深灰板屋面大挑檐（压在五层内退长排顶窗上）
  B(0,0,h5,46.6,13.5,.36,roofSlab,cornice)
  B(0,0,h5+.36,46.7,13.6,.14,roofTop,roof)
  B(0,0,h5+.44,45.2,12.2,.14,deckGrey,roof)

  // 2. 302南立面（+z，zWall=+6.05，参照图2/图3长屋檐窗带）
  B(0,6.22,3.88,46.2,.44,.24,slabCol,cornice)
  B(0,6.24,15.88,46.2,.48,.24,slabCol,cornice)
  // 面向 301 的一面，窄白墙与大框交替。檐下通长窗的下方有成对的深色气孔。
  for(let [j,u] of [-16.022,-7.612,1.154,9.962,18.435].entries()){
   teachingGrid(u,6.05,6.773,F,4,516+j,0x686a6c)
  }
  for(let [i,x] of [-21.816,-11.788,-3.25,5.517,14.207].entries())twinWins(x,6.05,1,4,3,F,.407,555+i*3)
  for(let x of [-21.727,-11.843,5.49,14.167])for(let u of duo)B(x+u*.329,6.097,14.496,.428,.138,.414,0x4e595a,curtain,.121)
  // 一层主入口门厅（居中略偏西）与东次入口
  portal(-.5,6.05,1,6.4,3.75,1.08,4,302)
  portal(18.2,6.05,1,3.6,3.55,1.04,2,322)
  // 一层其余教室窗与暖白柱
  for(let [i,gx] of [-19.2,-13.6,-7.8,6.6,12.2].entries()){
   B(gx,6.08,.85,4.6,.14,2.68,glassWin,sash,lit(610+i*7))
   B(gx,6.16,.72,4.8,.24,.14,slabCol,cornice)
  }
  for(let px of [-22.4,-16.4,-10.7,-4.9,3.6,9.4,15.2,22.4])B(px,6.14,.46,.52,.26,3.44,wallLight,stone)
  // 5层标志性长屋檐内退窗带（深退1.3米于屋檐下）
  topRibbon(-22.2,22.2,5.32,1,16.02,19.96,14,650)

  // 4. 西山墙（-x，朝草坪，含竖向玻璃槽与北角灰砖片墙）与东山墙（+x）
  sideStairSlot(-23.0,-1,-1.557,1.826,.5,5,F,810)
  B(-23.05,-5.3,.46,.38,1.65,22.4,brickGrey,fired)
  B(-23.05,-5.3,22.86,.44,1.72,.16,brickLine,roof)
  for(let y of [4.0,8.0,12.0,16.0,20.0])B(-23.12,-5.3,y,.46,1.72,.14,brickLine,cornice)
  B(-23.426,1.139,.166,.172,2.18,3.111,glassCurt,curtain,.63)
  B(-23.555,1.152,3.31,.744,2.884,.237,roofSlab,6)
  B(-23.141,2.151,19.972,.725,8.206,.226,slabCol,6)
  // 东山墙（为连廊留出平整立面）
  sideStairSlot(23.0,1,.4,2.6,.5,5,F,850)
  for(let j=1;j<4;j++)B(23.06,-3.4,j*F+.85,.12,2.1,2.25,glassWin,sash,lit(870+j*5))
  for(let y of [4.0,8.0,12.0,16.0])B(23.10,0,y-.14,.26,12.2,.20,slabCol,cornice)

  // 北侧梯间已经从屋面伸出，保留两列室外机和低矮的女儿墙。
  for(let sz of [-6.04,6.04])B(0,sz,h5+.50,45.6,.32,.46,slabCol,cornice)
  for(let i=-4;i<=4;i++){
   B(i*4.557,.024,h5+.571,.068,11.412,.052,0x666966,6)
  }
  roofAC(-12.31,-2.037,h5+.58,5,2)
  roofAC(12.2,1.8,h5+.58,4,2)
 }

 function build304(){
  const F1=4.2,F=3.85,y7=F1+5*F,y8=y7+3.80,yRoof=y8+3.75
  cover(0,0,15.2,21.2)

  // 304 西南角留出穿过白柱下方的入口。西侧跨向 302 的短廊不落到地面。
  B(0,-7.519,.008,14.987,5.923,.417,plinthCol,stone)
  B(0,2.938,.009,15.128,15.786,.202,0xc6c4b8,stone)
  for(let x of [-5.453,-3.666,-1.826,0,1.826,3.666,5.453])B(x,8.611,.195,.039,4.437,.027,0x9e9a92,6)
  for(let z of [7.077,9.189])B(0,z,.197,14.915,.047,.026,0x9e9b91,6)
  for(let s of duo){
   for(let j=0;j<5;j++)B(s*5.862,-3.672+j*2.198,.196,3.189,.047,.026,0xa5a194,6)
   B(s*5.783,.717,.197,.047,11.172,.028,0x9e988f,6)
   B(s*5.46,2.815,F1-.318,3.382,.226,.228,0xa59f97,6)
  }
  for(let x of [-4.635,4.635])B(x,8.601,F1-.326,.183,4.219,.233,0xa7a59b,6)
  B(0,10.955,.013,14.822,.592,.099,0xb7b6ab,stone)
  B(0,.649,.183,8.15,11.213,F1-.171,darkCore)
  B(0,2.584,F1-.217,14.962,15.714,.275,0xb9b5aa,6)
  for(let u of [-5.49,0,5.49]){
   B(u,8.227,F1-.282,1.703,.227,.106,0xffedbf,bulb,.805)
   if(u!==0)for(let j=0;j<3;j++)B(u,-2.711+3.111*j,F1-.289,.245,.922,.108,0xffecbe,bulb,.685)
  }
  function lobby(w,n){
   B(0,.061,.316,w,.166,3.538,glassCurt,curtain,.621)
   for(let j=0;j<=n;j++)B(w*(j/n-.5),.14,.251,.084,.127,3.712,mullAlu,6)
   B(0,.185,2.881,w,.095,.089,mullAlu,6)
   B(0,.139,.397,w,.133,.176,0x67767a,6)
   B(0,.176,3.711,w,.213,.184,0x727e7e,6)
   for(let s of duo)B(s*w/n,.203,.317,.128,.134,2.513,0xb9bcb4,6)
   for(let s of duo)B(s*.144,.213,1.166,.066,.178,.684,0xe1d5b9,6)
   B(0,.218,.224,2.994,.765,.082,wallShade,stone)
  }
  at(0,6.243,0,()=>lobby(8.141,6))
  for(let s of duo)at(4.064*s,.677,s*H,()=>lobby(11.152,8))
  for(let x of [-6.908,-2.341,2.341,6.908])B(x,10.08,.211,.412,.443,F1-.326,wallLight,stone)
  for(let s of duo)for(let z of [-4.367,.476,5.161]){
   B(s*6.912,z,.209,.483,.472,F1-.347,wallLight,stone)
   B(s*6.912,z,.206,.539,.539,.263,slabCol,6)
  }
  B(-9.377,6.532,4.017,4.633,5.219,.347,slabCol,6)
  B(-9.333,6.532,4.356,4.735,4.997,11.46,wallLight,stone)
  for(let s of duo)for(let j=0;j<3;j++){
   const y=4.878+3.827*j
   B(-9.437,6.532+2.478*s,y,4.362,.143,2.727,glassWin,sash,.356+j*.064)
   B(-9.403,6.532+2.531*s,y-.182,4.544,.306,.221,slabCol,cornice)
  }
  B(-9.392,6.529,15.795,4.691,5.384,.358,0x878b88,roof)
  // 95.2 与 98.4 秒的转角是连续浅玻璃。竖梃和横向外挑的金属细条遮在窗外，
  // 灰蓝玻璃间散有几扇深窗和一小段亮蓝反光，西面另留一条白墙。
  B(0,2.508,F1,13.823,14.996,y7-F1,0x899594,6)
  function curtainSide(w,n,face){
   const step=w/n
   for(let j=0;j<5;j++){
    const y=F1+j*F
    B(0,.079,y,w,.219,.688,0x9aa9a9,6)
    for(let k=0;k<n;k++){
     const x=(k-(n-1)/2)*step,k0=(j*13+k*5+face)%17
     const c=face===1&&j===3&&(k===2||k===3)?0x729ea8:k0<3?0x536a71:k0<8?0x83999f:0x9aadb0
     B(x,.119,y+.681,step-.016,.223,F-.712,c,curtain,.136+.548*k0/17)
    }
    B(0,.169,y+F-.675,w,.184,.093,0x9aa6a4,6)
    B(0,.286,y+F-.242,w+.085,.523,.105,0xbbbeb5,6)
    B(0,.214,y+.76,w,.167,.082,0xaeb7b2,6)
   }
   for(let j=0;j<=n;j++){
    const x=(j-n/2)*step
    B(x,.281,F1-.073,j%2?.076:.109,j%2?.139:.378,y7-F1+.153,j%2?0x89989a:0x9da59e,6)
   }
  }
  // 西南角白墙有两列窄窗，从二层挑起；外楼梯间藏在北侧片墙间。
  at(1.435,9.989,0,()=>curtainSide(11.701,10,0))
  at(6.923,2.534,H,()=>curtainSide(14.932,12,1))
  at(-6.919,1.276,-H,()=>curtainSide(12.494,10,2))
  B(-5.745,8.894,F1,2.989,2.886,y7-F1,wallLight,stone)
  for(let j=0;j<5;j++)for(let u of duo){
   const y=F1+j*F+.593
   B(-5.691+u*.606,10.38,y,.827,.176,2.572,glassWin,sash,.205+j*.108)
   B(-7.252,8.874+u*.65,y,.116,.798,2.572,glassWin,sash,.191+j*.102)
  }
  // 七层白色窗墙。西面是成列的窄窗，朝南的一排小方窗下方带灰色窗裙。
  B(0,2.65,y7,14.433,14.972,y8-y7,wallLight,stone)
  B(0,2.652,y7-.106,14.932,15.449,.208,slabCol,6)
  for(let j=0;j<10;j++){
   const x=-6.328+j*1.404
   B(x,10.154,y7+.701,.897,.124,1.845,glassWin,sash,.271+.063*j)
   B(x,10.181,y7+2.698,.896,.124,.386,glassWin,curtain,.374)
   B(x,10.172,y7+.598,1.063,.277,.131,wallShade,6)
   B(7.231,2.519+x,y7+.981,.148,.994,1.165,glassWin,sash,.315+.052*j)
   B(7.26,2.519+x,y7+2.731,.121,.967,.368,glassWin,curtain,.342)
   B(-7.232,2.519+x,y7+.643,.161,.958,2.357,glassWin,sash,.239+.046*j)
  }
  // 8层外挑露台底板与护栏（不超15x21轮廓）
  B(0,2.68,y8-.32,15.0,15.4,.38,wallLight,cornice)
  B(0,10.22,y8+.06,14.8,.22,1.02,wallLight,cornice)
  B(7.32,2.68,y8+.06,.22,15.0,1.02,wallLight,cornice)
  B(-7.32,2.68,y8+.06,.22,15.0,1.02,wallLight,cornice)

  B(0,1.942,y8+.05,8.876,8.872,yRoof-y8-.024,0xae5c3f,fired)
  for(let j=0;j<3;j++)B(-2.829+j*2.874,6.424,y8+.114,2.566,.102,2.392,glassWin,curtain,.374+.139*j)
  for(let s of duo){
   B(s*4.484,2.21,y8+.114,.117,4.116,2.392,glassWin,curtain,.56)
   for(let z of [-3.878,-.286,3.357,6.871,10.036])B(7.032*s,z,y8+.05,.288,.306,yRoof-y8,wallLight,stone)
   B(s*2.342,10.068,y8+.05,.327,.327,yRoof-y8,wallLight,stone)
   for(let k=0;k<4;k++)B(s*(.508+k*1.841),10.301,y8+1.032,.098,.136,.423,0x878f8a,6)
  }
  B(0,10.301,y8+1.443,14.566,.124,.073,0x8e938e,6)
  B(0,2.762,yRoof-.096,15.352,15.54,.145,0x9f9889,6)
  B(0,2.781,yRoof,15.892,15.925,.289,0xe6e0d0,cornice)
  B(0,2.786,yRoof+.286,15.902,15.965,.136,0xbcbab2,roof)
  const yTop=yRoof+.411
  B(-.216,2.057,yTop,7.084,7.38,1.877,orangeTop,fired)
  B(-.214,2.058,yTop+1.871,7.164,7.474,.096,0xad6247,6)
  B(-.216,2.051,yTop+1.964,6.741,7.022,.084,0x676a68,roof)
  roofAC(-.337,2.156,yTop+2.036,3,2)
  // 6. 北端/东北角高耸灰色竖翼、玻璃楼梯间与顶层张开框架（z: -10.5..-5.0，参照图1）
  // 西北暖灰白服务体（x: -7.2..+1.8, z: -10.1..-5.02）
  B(-2.7,-7.56,.42,9.0,5.08,yRoof-.58,wallWarm,stone)
  B(-2.7,-7.56,yRoof-.16,9.2,5.16,.44,wallLight,cornice)
  B(-2.7,-7.56,yRoof+.28,9.3,5.22,.12,roofTop,roof)
  // 西北侧灰砖竖边翼（略高出屋面，带水平细线）
  B(-7.05,-7.6,.42,.60,5.4,32.5,brickGrey,fired)
  B(-7.05,-7.6,32.92,.66,5.48,.16,brickLine,roof)
  for(let j=1;j<=7;j++)B(-7.38,-7.6,F1+(j-1)*F,.10,5.46,.14,brickLine,cornice)
  // 北立面暖灰白体成对窄窗与一层北辅助门
  twinWins(-4.3,-10.12,-1,4.2,6,F,.68,1160)
  twinWins(-.8,-10.12,-1,4.2,6,F,.68,1200)
  B(-2.7,-10.12,.42,3.4,.18,3.25,glassCurt,curtain,.64)
  B(-2.7,-10.42,3.70,4.2,.88,.26,roofSlab,cornice)
  B(-2.7,-10.42,3.96,4.26,.94,.08,roofTop,roof)

  // 东北角竖向玻璃幕墙楼梯间（x: +2.0..+7.2, z: -10.3..-5.02, 高33.6）
  B(4.6,-7.56,.42,4.4,4.5,33.18,darkCore)
  // 灰砖夹框竖墩（西侧x=+2.0与南侧z=-5.18）
  B(2.0,-7.66,.42,.70,5.28,33.6,brickGrey,fired)
  B(4.60,-5.18,.42,4.9,.56,33.6,brickGrey,fired)
  for(let j=0;j<8;j++){
   let y=.62+j*F+(j>0?.35:0)
   let gh=j===0?3.45:3.42
   B(4.60,-10.16,y,4.35,.16,gh,glassStair,curtain,.48+(j%3)*.11)
   B(7.06,-7.62,y,.16,4.48,gh,glassStair,curtain,.44+((j+1)%3)*.11)
   if(j>0){
    B(4.60,-10.26,y-.22,4.66,.26,.32,mullAlu,cornice)
    B(7.16,-7.62,y-.22,.26,4.78,.32,mullAlu,cornice)
   }
  }
  for(let mx of [2.42,4.60,7.14])B(mx,-10.26,.42,.22,.26,33.2,mullAlu)
  for(let mz of [-10.26,-8.50,-6.75,-5.30])B(7.14,mz,.42,.26,.22,33.2,mullAlu)
  // 东北角标志性高耸灰砖竖翼片墙（台阶状挑高至36.4，带水平细线）
  B(6.92,-7.66,33.60,.56,5.32,1.35,brickGrey,fired)
  B(6.92,-8.82,34.95,.56,2.98,1.45,brickGrey,fired)
  B(6.92,-8.82,36.40,.62,3.06,.16,brickLine,roof)
  B(4.60,-10.18,33.60,5.08,.48,1.15,brickGrey,fired)
  B(4.60,-10.18,34.75,5.16,.54,.14,brickLine,roof)
  for(let j=1;j<=8;j++){
   let y=F1+(j-1)*F
   B(2.0,-10.34,y,.76,.10,.14,brickLine,cornice)
   B(7.24,-5.18,y,.10,.62,.14,brickLine,cornice)
  }
  B(7.191,-8.75,.388,.459,2.868,33.236,brickGrey,fired)
  for(let j=1;j<8;j++)for(let k of [-.119,.138])B(7.428,-8.766,4.18+(j-1)*F+k,.105,2.897,.096,brickLine,6)
  // 顶层张开式混凝土框架横梁（连通灰砖竖翼与西北体，参照图1透空顶框）
  for(let cx of [-6.8,-2.6])B(cx,-9.65,yRoof+.40,.42,.42,2.20,0x6d7278,stone)
  B(-2.2,-9.65,yRoof+2.35,9.5,.46,.42,0x6d7278,cornice)
  for(let bx of [-6.3,-3.8,-1.3,1.3])B(bx,-7.38,yRoof+2.38,.32,4.7,.34,0x787d83,cornice)
 }

 if(id===303)build303()
 else if(id===304)build304()
 else build302()
}

// 公教楼深色框架。顶部四扇独立的窄窗，下面两层是成对横窗，窗台伸出砖面。
// 301 南墙与 303 朝内院的一侧在这个细节上相近。局部坐标 +z 向外。
function teachingGrid(x,z,w,F,y,salt,wall=0x67686a,lit=.25){
 const edge=.368,inner=w-edge*2
 const sill=0xded8cb
 B(x,z+.056,y,w,.181,3*F-.028,wall,fired)
 for(let s of duo)B(x+s*(w-edge)/2,z+.324,y,edge,.699,3*F-.004,wall,fired)
 for(let j=0;j<3;j++){
  const count=j===2?4:2,unit=inner/count,win=unit-.266,wy=y+j*F
  B(x,z+.241,wy,w-.427,.441,.536,wall,fired)
  B(x,z+.267,wy+F-.578,w-.463,.478,.574,wall,fired)
  for(let k=1;k<count;k++)B(x-inner/2+k*unit,z+.294,wy+.525,.311,.557,F-1.083,wall,fired)
  for(let k=0;k<count;k++){
   const u=x-inner/2+(k+.5)*unit
   B(u,z+.178,wy+.59,win,.186,F-1.108,0xadb0ac,6)
   B(u,z+.267,wy+.791,win-.125,.123,F-1.465,(salt+k+2*j)%5===1?0x59717a:0x405560,sash,lit+.471*((k+3*j+salt)%7)/7)
   B(u,z+.482,wy+.634,win+.029,.604,.193,sill,6)
   if(j===2)B(u,z+.343,wy+F-1.39,win-.096,.087,.071,0xa8b2b4,6)
  }
 }
}

// 分层爬藤沿着实体窗柱生长，冬天的叶片随校园植物一起退去。
function teachingClimber(x,z,y,h,w,salt){
 const n=ceil(h/.898)
 for(let j=0;j<n;j++){
  const k=sin(j*3.132+salt*.711),t=j/n,q=.5+.438*cos(j*.832+salt),u=x+sin(1.662*j+salt)*.138
  B(u,z+.026*q,y+j*h/n,w*(.937-.308*t)+.144*q,.399+.076*k,h/n+.182,j%3===0?0x436b36:0x4e7d3e,38,2+q)
  if((j+salt)%3!==0)B(u+cos(j*.982+salt)*.657*w,z+.034,y+(j+.31)*h/n,w*.632,.311,h/n*.931,j%2?0x6a893f:0x5c8034,38,2+.437*q)
 }
}

function teachingSouth(){
 const wall=0xe1ded3,gray=0x656467,rim=0xd2cec3,dark=0x42464a,steel=0x828b89
 const glass=0x455a60,terra=0xa65839,deck=0x938d83,shade=0xcabfa9
 const F=4,step=6.155,west=-32.8,end=20.653,door=4.139
 function base(x,z,w,d,h){
  B(x,z,0,w,d,.409,gray,stone)
  B(x,z,.405,w,d,h-.405,wall,stone)
 }
 function lid(x,z,w,d,y){
  B(x,z,y,w+.634,d+.677,.275,rim,cornice)
  B(x,z,y+.268,w+.431,d+.527,.154,deck,roof)
  for(let s of duo){
   B(x+s*(w*.5+.041),z,y+.394,.181,d+.247,.232,dark,6)
   B(x,z+s*(d*.5+.039),y+.389,w-.064,.18,.235,dark,6)
  }
  for(let j=1;j<w/4.67;j++)B(x-w*.5+4.67*j,z,y+.404,.068,d-.17,.046,0x776f65,6)
 }
 function high(x0,x1,z,y,n,h=3.825){
  const step=(x1-x0)/n
  for(let i=0;i<n;i++){
   const x=x0+step*(i+.5)
   B(x,z+.116,y+.369,step-.129,.253,h-.797,i%3?glass:0x516669,sash,.287+.132*(i%4))
   B(x,z+.253,y+h-.979,step-.177,.114,.078,steel,6)
   B(x,z+.237,y+.392,.071,.081,h-.848,steel,6)
   B(x-step/2,z+.283,y,.207,.582,h,wall,stone)
  }
  B(x1,z+.282,y,.217,.587,h,wall,stone)
  B((x0+x1)*.5,z+.247,y+.064,x1-x0+.21,.516,.282,rim,cornice)
 }
 function pair(x,z,j,n=2){
  for(let i=0;i<n;i++){
   const u=x+(i-(n-1)*.5)*.902,y=j*F
   B(u,z+.063,y+.735,.613,.162,2.363,0x40535d,curtain,.248+((i+j)%4)*.142)
   B(u,z+.126,y+2.494,.696,.158,.101,rim,6)
   B(u,z+.149,y+.611,.706,.334,.128,rim,6)
  }
 }
 function ac(x,z,y,n){
  B(x,z,y,n*1.043+.231,1.727,.188,0x585856,6)
  for(let j=0;j<n;j++){
   const px=x+(j-(n-1)*.5)*1.043
   B(px,z,y+.186,.978,1.399,1.097,0xede6d8,6)
   B(px,z+.713,y+.296,.821,.086,.871,0x707374,screenWall)
   B(px,z,y+1.279,.738,.866,.059,0x9c9d97,6)
  }
 }
 // 南北长翼。三层高的门廊从南面踏步退到楼内，门后不模拟室内。
 cover(-2.758,0,60.173,12.376)
 cover(29.221,-1.795,7.928,8.742)
 base((west+end)*.5,-2.435,end-west,7.44,20)
 for(let [left,right] of [[west,.958],[7.32,end]])base((left+right)/2,3.712,right-left,4.886,20)
 B(door,3.715,12,6.379,4.901,8,wall,stone)
 lid((west+end)*.5,0,end-west,12.31,20)
 ac(-15.917,-2.465,20.414,6)
 ac(-15.926,-.434,20.416,6)
 for(let j of [-1,1])B(-15.913,2.296+j*.434,20.409,.494,4.369,.19,0x545353,6)
 B(-26.214,-3.041,20.416,11.212,5.605,.177,0x424344,roof)
 at(door,step,0,()=>{
  B(0,-2.446,.012,6.402,4.962,.319,0xbab5a9,stone)
  for(let k=0;k<2;k++)B(0,.397+.644*k,.012,7.773+.444*k,.949,.284-.139*k,rim,stone)
  for(let j=0;j<3;j++){
   const y=4*j+.331
   B(0,-4.804,y,6.337,.267,3.848,glass,curtain,.376+j*.166)
   for(let k=-2;k<=2;k++)B(1.046*k,-4.62,y,.087,.166,3.712,steel,6)
   B(0,-4.569,y+2.605,6.317,.122,.091,rim,6)
   if(j>0){
    B(0,-3.976,4*j-.164,6.477,1.878,.294,shade,6)
    for(let k=0;k<3;k++)B(0,-3.107,4*j+.334+k*.363,6.381,.071,.075,steel,6)
    for(let k=-2;k<=2;k++)B(k*1.48,-3.119,4*j+.077,.067,.078,1.039,steel,6)
   }
  }
  for(let s of duo)B(s*.159,-4.489,1.463,.062,.362,.715,0xded5b2,6)
  pair(0,0,3,6)
 })
 // 面向小院的五组灰砖凸框，顶层为连续窗带，东边最后一跨有爬藤。
 high(west+.119,end-.108,step,16,16)
 for(let [i,x] of [-14.621,-8.738,-2.819,10.985,17.006].entries()){
  teachingGrid(x,step,5.274,4,4,13+i,gray)
  B(x,step+.128,.424,5.227,.286,3.582,terra,fired)
  B(x,step+.265,.891,4.432,.173,2.446,glass,sash,.493)
  B(x,step+.354,.713,4.696,.484,.203,rim,6)
 }
 for(let j=0;j<4;j++)pair(-18.783,step,j)
 for(let [x,h] of [[14.304,9.673],[19.321,12.163]])teachingClimber(x,step+.675,.172,h,.819,2)
 for(let z of [4.112,8.163]){
  B(17.118,step+.579,z-.352,4.561,.385,.674,0x507436,38,2.671)
 }
 // 北面三组加三组灰框，在两端露天廊后面各退一段短窗墙。
 at(0,-step,PI,()=>{
  for(let [i,x] of [-16.21,-9.602,-2.995,7.417,14.171,20.927].entries()){
   teachingGrid(x,0,5.411,F,4,21+i,0x585b5c)
   B(x,.074,.387,5.434,.184,3.612,terra,fired)
   B(x,.177,.745,4.477,.143,2.815,glass,sash,.296+i*.066)
   pair(x,0,4,4)
  }
  for(let j=0;j<5;j++){
   for(let x of [1.225,4.176,25.011])pair(x,0,j)
   for(let x of [-12.91,-6.352,10.817,17.57])pair(x,0,j,1)
   for(let s of duo)for(let u of duo)B(2.765+s*.251,.051,j*4+2.141+u*.337,.284,.128,.346,0x374951,sash,.319)
  }
  for(let j=0;j<5;j++)high(26.517,32.703,0,4*j,2)
  B(2.735,.271,.239,5.423,.409,3.381,glass,curtain,.553)
  for(let k=-2;k<=2;k++)B(2.735+k*1.19,.494,.245,.087,.155,3.449,rim,6)
  B(2.734,.578,.015,5.975,1.244,.257,shade,stone)
 })
 // 玻璃梯间突出南端。它的东边还有一小段楼体，每层是向东转角的小露台。
 base(23.828,-.198,6.371,11.876,19.903)
 base(30.072,-1.873,6.148,8.554,19.82)
 lid(23.827,-.201,6.348,11.824,19.905)
 lid(30.062,-1.873,6.105,8.521,19.816)
 for(let [i,z] of [6.041,2.266].entries()){
  const h=21.884+i*1.107
  B(22.514,z,0,3.872,.458,h,0x4f5155,fired)
  B(22.498,z,h,4.062,.547,.13,rim,6)
  for(let j=1;j<=5;j++)for(let u of [-.132,.14])B(22.516,z+.226,4*j+u,3.867,.124,.085,0xd3d0c7,6)
 }
 B(25.794,4.752,.153,3.066,3.382,21.174,0x677d84,curtain,.41)
 for(let j=0;j<19;j++)B(25.794,4.755,.506+1.129*j,3.212,3.477,j%3===0?.154:.081,0x98a099,6)
 for(let i=0;i<3;i++)B(24.383+1.445*i,6.443,.15,.096,.144,21.211,0x677272,6)
 B(25.796,4.753,21.313,3.421,3.551,.203,wall,roof)
 for(let j=0;j<5;j++){
  const y=F*j
  B(30.232,2.472,y+.398,5.923,.198,3.108,glass,sash,.342+.112*j)
  B(30.213,2.719,y+2.723,5.934,.296,.093,steel,6)
  B(30.813,3.208,y+.07,7.072,1.962,.236,wall,6)
  B(33.67,-.836,y+.079,1.305,6.645,.218,wall,6)
  if(j>0){
   for(let q of [.604,1.291]){
    B(30.793,4.061,y+q,6.941,.072,.079,steel,6)
    B(34.168,.046,y+q,.088,8.102,.084,steel,6)
   }
   for(let k=0;k<=5;k++)B(27.374+k*1.354,4.06,y+.274,.068,.076,1.046,steel,6)
   for(let k=0;k<=4;k++)B(34.146,-3.932+k*1.968,y+.276,.072,.073,1.036,steel,6)
  }
  B(33.223,-2.737,y+.661,.168,1.66,2.717,glass,curtain,.181+.133*j)
  at(0,0,PI,()=>high(-32.995,-27.246,6.142,4*j,2))
 }
 ac(30.094,-2.3,20.211,4)
 // 西端框窗转向小院，楼下是退入两翼之间的门廊。西墙朝向草坪与钟塔。
 cover(-26.534,11.627,12.589,10.948)
 base(-26.53,11.626,12.537,10.947,15.571)
 lid(-26.526,11.622,12.534,10.937,15.568)
 at(-32.81,4.997,-H,()=>{
  B(.13,.112,.276,22.511,.235,15.264,gray,fired)
  for(let j=0;j<4;j++)high(-10.85,11.984,.244,j*3.882,6,3.844)
  high(-10.994,1.068,0,16,4)
 })
 at(-20.262,11.621,H,()=>{
  for(let i=0;i<4;i++)high(-5.452,5.431,0,3.855*i,4,3.81)
  teachingGrid(0,.592,6.118,3.857,3.879,38,gray)
  teachingClimber(-2.847,1.298,.148,11.526,1.426,3)
 })
 ac(-25.815,8.721,15.984,4)
 // 阶梯教室南墙是两片折面，红砖上嵌细长的窗缝，顶层单独开一排浅色窄窗。
 cover(-15.891,20.291,19.622,7.375)
 base(-15.894,20.219,19.61,7.36,14.877)
 lid(-15.901,20.226,19.619,7.355,14.866)
 for(let [x,a] of [[-20.817,-.318],[-10.999,.318]]){
  at(x,23.992,a,()=>{
   cover(0,0,10.372,3.316)
   B(0,0,.003,10.368,3.592,12.099,terra,fired)
   B(0,.006,12.095,10.387,3.612,2.927,wall,stone)
   high(-5.118,5.118,1.808,12.233,5,2.719)
   B(0,0,15.017,10.687,3.955,.281,rim,6)
   B(0,0,15.289,10.622,3.891,.127,deck,roof)
   for(let i=-2;i<=2;i++){
    const u=1.839*i
    B(u,1.832,1.033,.419,.17,10.507,0x503f36,6)
    B(u,1.899,1.182,.316,.088,10.183,glass,curtain,.241+.05*i)
    for(let j=1;j<=3;j++)B(u,1.989,2.491*j+1.142,.419,.12,.161,0x9b593d,fired)
   }
  })
 }
 for(let s of duo)at(-15.918+s*9.821,20.231,s*H,()=>{
  B(0,.212,.151,7.352,.483,14.639,gray,fired)
  for(let j=0;j<4;j++)high(-3.581,3.569,.396,3.699*j,2,3.675)
 })
 at(-15.939,16.531,PI,()=>{
  for(let j=1;j<4;j++)high(-9.776,4.74,0,j*3.724,4,3.651)
  B(0,.094,.267,8.732,.199,3.424,glass,curtain,.582)
  for(let i=-3;i<=3;i++)B(i*1.413,.222,.264,.083,.119,3.42,steel,6)
  B(0,.224,2.862,8.777,.14,.088,rim,6)
  B(0,1.406,3.669,9.511,3.386,.277,0x686763,6)
  for(let s of duo)B(s*4.165,2.735,.183,.281,.294,3.498,gray,6)
  B(0,1.615,.006,9.958,3.354,.267,0xbab6a8,stone)
  B(0,3.558,.009,10.451,.872,.141,rim,stone)
  for(let x of [-8.36,-6.664,-5.028])teachingClimber(x,.66,.193,8.547+1.498*cos(x),1.752,4)
 })
 ac(-15.647,18.949,15.276,4)
}

// 独墅湖一期材料大楼 910..907 四条东西向长翼（由北向南宽 38/46/55.6/60，深 13.5，六层高约 22m）
function materialWing(no,w){
 const idx=no===910?0:no===909?1:no===908?2:3
 const W=w||[38,46,55.6,60][idx],hw=W*.5,d=13.5,hz=d*.5
 const towerDark=0x545b60,towerEdge=0x444b50,gableGray=0x7c8388
 const wallMid=0x8d9498,wallSoft=0xa3aaae,wallLight=0xd9deda
 const whiteBand=0xedf0eb,copingWhite=0xf4f6f1,roofDeck=0xc1c6c4,plinthDark=0x5d6469
 const winDark=0x23333e,winLab=0x354f5f,winRibbon=0x2d4758,aluFrame=0xbac1c5
 const acWhite=0xeaece7,equipLight=0xdce0de,equipMid=0xaab2b6,equipDark=0x586168
 const vineCols=[0x2c562c,0x3a6c34,0x4a7d3d]
 const coreColor=[wallMid,wallSoft,wallMid,wallLight][idx]
 const fy=f=>f===0?.55:4.25+(f-1)*3.5
 const fh=f=>f===0?3.7:3.5
 const lit=(a,b,c)=>((a*13+b*7+c*5+idx*11)%19)/19

 if(no===907){
  // 南面入口退到两层高的架空廊里。二层顶以上才是通长的白窗墙。
  cover(0,-1.11,W,d-2.22)
  B(0,-1.147,0,W+.05,d-2.294,.55,plinthDark,stone)
  B(0,1.612,.55,W,5.584,3.82,0x576063,stone)
  B(0,2.785,4.37,W,7.93,17.38,coreColor,stone)
 }else{
  cover(0,0,W,d)
  B(0,0,0,W+.28,d+.28,.55,plinthDark,stone)
  B(0,2.785,.55,W,7.93,21.20,coreColor,stone)
 }
 B(-hw+2.80,-4.05,0,6.46,5.90,.55,towerEdge,stone)
 B(2.975,-3.965,.55,W-5.95,5.57,21.20,coreColor,stone)
 B(0,2.785,21.75,W-.56,7.37,.17,roofDeck,roof)
 B(3.05,-3.86,21.75,W-6.30,5.40,.17,roofDeck,roof)
 B(0,hz-.18,21.75,W+.16,.36,.73,whiteBand,cornice)
 B(2.975,-hz+.18,21.75,W-5.87,.36,.73,whiteBand,cornice)
 B(hw-.18,0,21.75,.36,d-.72,.73,whiteBand,cornice)
 B(-hw+.18,2.605,21.75,.36,7.57,.73,whiteBand,cornice)
 B(0,hz-.18,22.48,W+.36,.56,.16,copingWhite,roof)
 B(2.975,-hz+.18,22.48,W-5.77,.56,.16,copingWhite,roof)
 B(hw-.18,0,22.48,.56,d-.92,.16,copingWhite,roof)
 B(-hw+.18,2.555,22.48,.56,7.47,.16,copingWhite,roof)

 B(-hw+2.80,-4.05,.55,6.30,5.74,24.10,towerDark,stone)
 B(-hw+2.80,-4.05,24.65,5.70,5.14,.13,0x9ca2a5,roof)
 B(-hw+2.80,-4.05,24.32,6.42,5.86,.26,towerEdge,cornice)
 B(-hw+2.80,-6.72,24.60,6.54,.44,.32,copingWhite,roof)
 B(-hw+2.80,-1.38,24.60,6.54,.44,.32,copingWhite,roof)
 B(-hw-.23,-4.05,24.60,.44,4.90,.32,copingWhite,roof)
 B(-hw+5.83,-4.05,24.60,.44,4.90,.32,copingWhite,roof)
 at(-hw+5.95,-4.05,H,()=>{
  B(-.45,.08,21.95,1.45,.16,2.15,towerEdge,cornice)
  B(1.15,.08,22.55,1.25,.16,1.10,equipDark,screenWall)
 })

 // 3. 西面山墙（-x，含楼梯塔一线黑玻璃窗、南半山墙窗与 910/907 爬墙藤）
 at(-hw,0,-H,()=>{
  B(-4.18,.39,1.05,1.62,.14,22.85,towerEdge,cornice)
  for(let f=0;f<7;f++){
   let wy=f<6?fy(f)+.55:21.75
   let wh=f<6?2.62:1.95
   B(-4.18,.43,wy,1.18,.12,wh,winDark,curtain,lit(f,1,3))
   if(f<6)B(-4.18,.46,wy+wh+.04,1.18,.14,.30,aluFrame,cornice)
  }
  for(let s of duo)B(-4.18+s*.66,.46,1.05,.12,.14,22.85,aluFrame)
  B(-4.18,.42,.55,1.90,.20,.48,plinthDark,stone)
  B(-4.18,.46,3.88,2.15,.26,.22,towerEdge,cornice)

  B(2.785,.08,.55,7.93,.18,21.20,gableGray,stone)
  B(6.48,.22,.55,.68,.26,21.20,idx===3?gableGray:wallSoft,stone)
  B(-1.02,.20,.55,.38,.24,21.20,towerDark,stone)
  // 各号西山墙窗幅略有区分：908 一宽一窄，909 双宽窗，910/907 对称双窗
  const wCols=idx===2?[[1.05,2.75],[4.60,1.55]]:idx===1?[[.95,2.60],[4.40,2.55]]:[[.95,2.35],[4.35,2.35]]
  for(let f=0;f<6;f++){
   let y0=fy(f)
   B(2.785,.22,y0+fh(f)-.22,7.80,.28,.26,f===5||idx===3?whiteBand:wallLight,cornice)
   for(let c=0;c<2;c++){
    let [cx,cw]=wCols[c]
    B(cx,.21,y0+.85,cw,.14,f===0?2.10:1.92,idx===3?winRibbon:winLab,sash,lit(f,c,7))
   }
   if(f>=1&&f<=4)B(2.68,.36,y0+.48,.96,.44,.68,acWhite,condenser)
  }

  if(no===910){
   const wVines=[
    [-6.15,.55,1.55,5.4,0],[-5.95,5.7,1.45,5.1,1],[-6.25,10.5,1.30,4.8,2],
    [-6.05,15.0,1.15,3.8,0],[-6.40,18.4,.85,2.9,1],[-5.55,1.8,.85,7.2,2]
   ]
   for(let i=0;i<wVines.length;i++){
    let [vx,vy,vw,vh,vc]=wVines[i]
    B(vx,.45+(i%3)*.04,vy,vw,.22,vh,vineCols[vc],leaf)
   }
  }else if(no===907){
   const wVines=[
    [-6.25,.55,1.35,4.2,0],[-5.55,1.1,1.05,3.8,1],[-6.35,4.5,1.25,4.1,2],
    [-5.60,4.8,.95,3.6,0],[-6.20,8.3,1.35,4.0,1],[-5.50,8.5,.88,3.2,2],
    [-6.30,12.0,1.20,3.8,0],[-5.65,12.2,.82,2.9,1],[-6.25,15.5,1.15,3.4,2],
    [-5.75,15.9,.72,2.4,0],[-6.35,18.7,.95,2.7,1],[-6.15,21.0,.68,1.5,2]
   ]
   for(let i=0;i<wVines.length;i++){
    let [vx,vy,vw,vh,vc]=wVines[i]
    B(vx,.45+(i%3)*.04,vy,vw,.22,vh,vineCols[vc],leaf)
   }
  }else{
   // 909/908 灰色楼梯塔水平石材分缝（退于黑窗套之后）与底层百叶细节（8盒）
   for(let f=1;f<=5;f++)B(-4.05,.37,fy(f)-.12,5.60,.08,.14,towerEdge,cornice)
   B(-2.10,.42,1.15,1.25,.16,1.80,equipDark,screenWall)
   B(-5.85,.42,1.15,1.15,.16,1.80,equipDark,screenWall)
   B(-4.05,.38,21.55,5.66,.10,.20,wallLight,cornice)
  }
 })

 if(no===910){
  const nVines=[
   [-hw+.75,.55,2.10,6.2,0],[-hw+2.65,.55,2.05,5.8,1],[-hw+4.55,.55,1.85,5.2,2],
   [-hw+.85,6.4,2.05,5.4,1],[-hw+2.75,6.1,1.95,5.1,0],[-hw+4.65,5.5,1.65,4.6,1],
   [-hw+.70,11.5,1.95,4.9,2],[-hw+2.55,10.9,1.85,4.8,1],[-hw+4.35,9.8,1.55,4.2,0],
   [-hw+.65,16.1,1.80,4.1,0],[-hw+2.35,15.4,1.65,3.8,2],[-hw+4.10,13.7,1.40,3.6,1],
   [-hw+.55,19.8,1.55,2.8,1],[-hw+2.10,18.9,1.35,2.4,0],[-hw+3.65,17.0,1.20,2.5,2],
   [-hw+5.30,1.6,1.05,7.6,0]
  ]
  for(let i=0;i<nVines.length;i++){
   let [vx,vy,vw,vh,vc]=nVines[i]
   B(vx,-7.02-(i%3)*.04,vy,vw,.24,vh,vineCols[vc],leaf)
  }
 }else if(no===907){
  const nVines=[
   [-hw+.55,.55,1.65,5.5,0],[-hw+1.85,.9,1.25,4.4,1],[-hw+.60,5.8,1.55,5.2,2],
   [-hw+1.70,5.2,1.10,4.2,0],[-hw+.50,10.8,1.40,5.0,1],[-hw+.45,15.6,1.15,4.4,2]
  ]
  for(let i=0;i<nVines.length;i++){
   let [vx,vy,vw,vh,vc]=nVines[i]
   B(vx,-7.02-(i%3)*.04,vy,vw,.24,vh,vineCols[vc],leaf)
  }
 }

 at(hw,0,H,()=>{
  for(let s of duo)B(s*(hz-.38),.14,.55,.76,.28,21.20,idx===3?whiteBand:wallLight,stone)
  for(let f=0;f<6;f++){
   let y0=fy(f)
   B(0,.18,y0+fh(f)-.20,d-.18,.26,.24,idx===3?whiteBand:wallLight,cornice)
   B(-1.75,.11,y0+.75,2.55,.14,f===0?2.20:1.95,winDark,curtain,lit(f,2,5))
   B(2.65,.11,y0+.85,2.85,.14,f===0?2.05:1.85,winLab,sash,lit(f,4,9))
  }
  B(.55,.12,.55,1.95,.16,2.95,winDark,curtain,.45)
  B(.55,.30,3.58,2.95,.56,.22,whiteBand,cornice)
  B(.55,.22,0,2.70,.48,.52,plinthDark,stone)
 })

 at(0,-hz,PI,()=>{
  const xMin=-hw+6.10,xMax=hw-.65,Ln=xMax-xMin
  const nBays=idx<2?7:8,bw=Ln/nBays
  for(let f=0;f<6;f++){
   B(-(xMin+xMax)*.5,.14,fy(f)+fh(f)-.22,Ln+.35,.30,.26,idx===0?whiteBand:wallLight,cornice)
  }
  // 竖向结构柱/分格肋（nBays+1 盒）
  for(let b=0;b<=nBays;b++){
   let wx=xMin+b*bw
   let thick=idx===2&&b%2===0?.52:.34
   let col=idx===0?(b%2===0?whiteBand:wallSoft):idx===2&&b%2===0?gableGray:wallLight
   B(-wx,.12,.55,thick,.24,21.05,col,stone)
  }

  if(no===910){
   for(let f=1;f<6;f++){
    let y0=fy(f)
    for(let b=0;b<nBays;b++){
     let wx=xMin+(b+.5)*bw
     let isW=(b+f)%2===0
     B(-wx,isW?.11:.05,y0+.04,bw-.24,isW?.22:.12,1.10,isW?whiteBand:wallMid,stone)
     B(-wx,.06,y0+1.14,bw-.46,.14,2.04,winLab,sash,lit(f,b,2))
    }
   }
   for(let b=0;b<nBays;b++){
    if(b===4||b===5)continue
    let wx=xMin+(b+.5)*bw
    B(-wx,.06,1.25,bw-.52,.14,2.25,winLab,sash,lit(0,b,6))
   }
   let ex=xMin+5.0*bw
   B(-ex,.05,.55,bw*1.82,.16,3.30,winDark,curtain,.68)
   B(-ex,.31,3.88,bw*1.92,.62,.24,whiteBand,cornice)
   B(-ex,.16,.55,bw*1.94,.24,.36,plinthDark,stone)
   let acCnt=0
   for(let f=1;f<6;f++){
    for(let b=0;b<nBays;b++){
     if((b+f)%2===1&&acCnt<18){
      let wx=xMin+(b+.22)*bw
      B(-wx,.28,fy(f)+.32,.98,.48,.70,acWhite,condenser)
      acCnt++
     }
    }
   }
  }else if(no===909){
   for(let f=0;f<6;f++){
    let y0=fy(f)
    for(let b=0;b<nBays;b++){
     let wx=xMin+(b+.5)*bw
     B(-wx,.06,y0+(f===0?1.15:1.05),bw-.48,.14,f===0?2.30:2.12,winLab,sash,lit(f,b,4))
     if(f>=1&&b!==(f%nBays)&&b!==((f+3)%nBays)){
      let isW=(b+f)%2===0
      B(-wx,isW?.11:.06,y0+.06,bw-.32,isW?.20:.12,.94,isW?whiteBand:gableGray,stone)
     }
    }
   }
   let acCnt=0
   for(let f=1;f<=4;f++){
    for(let b=0;b<nBays;b++){
     if((b+f)%2===0&&acCnt<14){
      B(-(xMin+(b+.75)*bw),.28,fy(f)+.34,.96,.48,.68,acWhite,condenser)
      acCnt++
     }
    }
   }
   let ex=xMin+4.5*bw
   B(-ex,.30,3.85,5.8,.58,.24,whiteBand,cornice)
   B(-ex,.12,.55,5.4,.18,.38,plinthDark,stone)
   B(-ex,.10,3.45,5.4,.22,.32,towerEdge,cornice)
  }else{
   for(let f=0;f<6;f++){
    let y0=fy(f)
    for(let b=0;b<nBays;b++){
     let wx=xMin+(b+.5)*bw
     B(-wx,.06,y0+(f===0?1.15:1.02),bw-.52,.14,f===0?2.30:2.15,winLab,sash,lit(f,b,no===908?5:8))
     if(f>=1&&f<=4&&(b+f)%2===0){
      B(-wx,.10,y0+.06,bw-.38,.18,.92,no===908&&b%4===0?whiteBand:gableGray,stone)
     }
    }
   }
   for(let f=1;f<=4;f++){
    for(let k=0;k<3;k++){
     let b=(k*3+f)%nBays
     B(-(xMin+(b+.24)*bw),.28,fy(f)+.34,.96,.48,.68,acWhite,condenser)
    }
   }
   let ex=xMin+4.5*bw
   B(-ex,.30,3.86,6.2,.58,.24,whiteBand,cornice)
   B(-ex,.12,.55,5.8,.18,.38,plinthDark,stone)
   B(-ex,.10,3.46,5.8,.22,.32,towerEdge,cornice)
  }
 })

 at(0,hz,0,()=>{
  const xMin=-hw+.95,xMax=hw-.65,Ls=xMax-xMin
  if(no===907){
   // 水边早期正面和校方西南航拍均能看到五排窗带。白色插片按层换位。
   const groups=10,step=Ls/groups
   for(let j=0;j<5;j++){
    const y=fy(j+1)
    B(.15,.067,y+.621,Ls,.165,2.53,winRibbon,curtain,lit(j,0,11))
    B(.15,.174,y+.045,Ls+.774,.374,.533,whiteBand,cornice)
    B(.15,.275,y+.581,Ls+.856,.184,.092,towerEdge,cornice)
    for(let b=0;b<groups;b++){
     const x=xMin+(b+.5)*step,pale=(b+j)%2===1
     B(x,.178,y+3.135,step-.026,.347,.372,pale?whiteBand:wallMid,stone)
     for(let k=-2;k<=2;k++)B(x+k*step*.2,.178,y+.647,pale?.62:.196,pale?.362:.19,2.477,pale?whiteBand:aluFrame,stone)
    }
   }
   for(let b=0;b<=groups;b++)B(xMin+b*step,.229,4.464,.246,.35,17.218,whiteBand,stone)
   for(let u of duo)B(u*(hw-.313),.174,4.341,.672,.352,17.414,wallLight,stone)
   B(.15,-.824,4.27,Ls+.618,2.874,.348,whiteBand,cornice)
   B(.15,-2.318,.067,Ls,.162,3.844,winDark,curtain,.274)
  }else if(no===910){
   const nBays=5,bw=Ls/nBays
   for(let f=0;f<6;f++)B((xMin+xMax)*.5,.15,fy(f)+fh(f)-.24,Ls+.40,.30,.32,whiteBand,cornice)
   for(let b=0;b<=nBays;b++)B(xMin+b*bw,.12,.55,.38,.26,21.05,wallLight,stone)
   for(let f=0;f<6;f++){
    let y0=fy(f)
    for(let b=0;b<nBays;b++){
     let wx=xMin+(b+.5)*bw
     B(wx,.06,y0+(f===0?1.10:1.02),bw-.50,.14,f===0?2.30:2.14,winLab,sash,lit(f,b,1))
    }
    if(f>=1){
     for(let k of [1,3]){
      B(xMin+(k+.5)*bw,.10,y0+.06,bw-.42,.18,.90,f%2===0?whiteBand:wallSoft,stone)
     }
     for(let k of [0,4])B(xMin+(k+.25)*bw,.28,y0+.32,.96,.48,.68,acWhite,condenser)
    }
   }
   B(xMin+2.5*bw,.30,3.86,5.6,.58,.24,whiteBand,cornice)
   B(xMin+2.5*bw,.12,.55,5.2,.20,.36,plinthDark,stone)
   B(xMin+2.5*bw,.09,3.44,5.2,.20,.32,towerEdge,cornice)
  }else if(no===909){
   const nBays=7,bw=Ls/nBays
   for(let f=0;f<6;f++)B((xMin+xMax)*.5,.17,fy(f)+fh(f)-.26,Ls+.45,.34,.36,whiteBand,cornice)
   for(let b=0;b<=nBays;b++)B(xMin+b*bw,.13,.55,.36,.26,21.05,whiteBand,stone)
   for(let b=0;b<6;b++)B(xMin+(b+.5)*bw,.09,4.25,.16,.18,17.25,gableGray)
   for(let f=0;f<6;f++){
    let y0=fy(f)
    for(let b=0;b<nBays;b++){
     B(xMin+(b+.5)*bw,.05,y0+(f===0?1.10:.95),bw-.48,.14,f===0?2.35:2.22,winLab,sash,lit(f,b,3))
    }
   }
   for(let f=1;f<=4;f++){
    for(let k of [1,3,5])B(xMin+(k+.75)*bw,.28,fy(f)+.34,.96,.48,.68,acWhite,condenser)
   }
   B(xMin+3.5*bw,.30,3.86,5.8,.58,.24,whiteBand,cornice)
   B(xMin+3.5*bw,.12,.55,5.4,.20,.36,plinthDark,stone)
   B(xMin+3.5*bw,.09,3.44,5.4,.20,.32,towerEdge,cornice)
  }else{
   const nBays=8,bw=Ls/nBays
   for(let f=0;f<6;f++)B((xMin+xMax)*.5,.17,fy(f)+fh(f)-.28,Ls+.50,.34,.40,whiteBand,cornice)
   for(let b=0;b<=nBays;b++)B(xMin+b*bw,.12,.55,.34,.24,21.05,wallLight,stone)
   for(let k of [2,6])B(xMin+k*bw,.16,.55,.84,.30,21.15,gableGray,stone)
   for(let f=0;f<6;f++){
    let y0=fy(f)
    for(let b=0;b<nBays;b++){
     let useC=f>=1&&(b<2||b>5)
     B(xMin+(b+.5)*bw,.05,y0+(f===0?1.08:.86),bw-.48,.14,f===0?2.36:2.32,useC?winRibbon:winLab,useC?curtain:sash,lit(f,b,6))
    }
   }
   for(let f=1;f<=4;f++){
    for(let k of [1,4,7])B(xMin+(k+.26)*bw,.28,fy(f)+.34,.96,.48,.68,acWhite,condenser)
   }
   B(xMin+4.5*bw,.30,3.86,6.2,.58,.24,whiteBand,cornice)
   B(xMin+4.5*bw,.12,.55,5.8,.20,.36,plinthDark,stone)
   B(xMin+4.5*bw,.09,3.44,5.8,.20,.32,towerEdge,cornice)
  }
 })

 const ry=21.92
 const phX=hw-5.0
 B(phX,-1.65,ry,4.40,2.70,1.95,wallLight,stone)
 B(phX,-1.65,ry+1.95,4.64,2.94,.18,copingWhite,roof)
 B(phX,-.28,ry+.40,2.80,.14,1.15,equipDark,screenWall)
 B(phX-2.25,-1.65,ry+.35,.14,1.35,1.25,equipDark,screenWall)

 const ax0=-hw+7.0,ax1=hw-2.6,aLen=ax1-ax0,aMid=(ax0+ax1)*.5
 const bx0=-hw+7.0,bx1=hw-7.8,bLen=bx1-bx0,bMid=(bx0+bx1)*.5
 const cx0=-hw+2.2,cx1=hw-2.6,cLen=cx1-cx0,cMid=(cx0+cx1)*.5
 B(aMid,-3.35,ry+.22,aLen,.64,.52,equipLight,cornice)
 B(bMid,-.15,ry+.18,bLen,.32,.34,whiteBand,cornice)
 B(cMid,3.10,ry+.22,cLen,.58,.48,equipMid,cornice)
 for(let i=0;i<4;i++){
  let t=(i+.5)/4
  B(ax0+t*aLen,-3.35,ry,.32,.76,.22,equipDark)
  B(cx0+t*cLen,3.10,ry,.32,.70,.22,equipDark)
  if(i<3)B(bx0+((i+.5)/3)*bLen,-.15,ry,.26,.46,.18,equipDark)
 }

 // 7c. 四排成片屋顶实验室排风/空调设备小盒 + 缝隙南北向灰白支管
 function placeEquipRow(x0,x1,z0,n,seed){
  let step=(x1-x0)/n
  for(let k=0;k<n;k++){
   let seq=k*3.441+seed*7.197
   let ex=x0+(k+.5)*step+.348*cos(seq),z=z0+.217*sin(seq*1.63)
   if(idx===2&&abs(ex-2.21)<6.33&&abs(z)<2.5)continue
   let kind=(k+seed+floor(abs(sin(seq))*2.34))%4
   let bw=min(kind===1?2.35:kind===3?2.45:1.68,step*.68)
   if(k%4===1){
    // 双风机冷水机组/空气处理机（3盒）
    let bh=1.08+((k+seed)%3)*.18
    B(ex,z,ry,bw,1.52,bh,equipMid,screenWall)
    B(ex,z,ry+bh,bw+.12,1.62,.14,equipLight,roof)
    B(ex,z,ry+bh+.14,bw*.54,.84,.26,equipDark,screenWall)
   }else if(kind===0){
    let bh=.86+((k*3+seed)%3)*.16
    B(ex,z,ry,bw,1.32,bh,k%2===0?whiteBand:equipLight,cornice)
    B(ex+bw*.18,z,ry+bh,.48,.48,.74+((k+seed)%2)*.30,k%3===0?equipDark:equipMid,cornice)
   }else if(kind===2){
    // 白色/浅灰小型冷凝器/过滤箱（2盒）
    let bh=.72+((k+seed)%3)*.16
    B(ex,z,ry,bw*.88,1.18,bh,k%2===0?acWhite:equipLight,k%2===0?condenser:cornice)
    B(ex,z,ry+bh,bw*.94,1.24,.10,copingWhite,roof)
   }else{
    let bh=.76+((k+seed)%2)*.22
    B(ex,z,ry,bw,1.22,bh,equipLight,cornice)
    B(ex,z+.63,ry+.14,bw*.76,.10,bh*.68,equipDark,screenWall)
   }
  }
  return step
 }

 const rowCfg=[
  [11,9,13,13,3,3],   // 910: 413盒
  [13,11,15,14,3,4],  // 909: 417盒
  [14,12,15,14,4,4],  // 908: 422盒
  [13,11,14,13,4,4]   // 907: 431盒
 ][idx]
 const r1x0=-hw+7.4,r1x1=hw-2.6
 const r2x0=-hw+7.4,r2x1=hw-8.2
 const r3x0=-hw+1.8,r3x1=hw-2.6
 const r4x0=-hw+1.8,r4x1=hw-2.6
 placeEquipRow(r1x0,r1x1,-4.95,rowCfg[0],1+idx)
 const s2=placeEquipRow(r2x0,r2x1,-1.65,rowCfg[1],3+idx)
 const s3=placeEquipRow(r3x0,r3x1,1.45,rowCfg[2],2+idx)
 placeEquipRow(r4x0,r4x1,4.80,rowCfg[3],4+idx)

 for(let i=0;i<rowCfg[4];i++){
  let m=1+floor((i+1)*(rowCfg[1]-1)/(rowCfg[4]+1))
  let gx=r2x0+m*s2
  B(gx,-1.66,ry+.24,.38,2.68,.32,i%2===0?equipLight:whiteBand,cornice)
 }
 for(let i=0;i<rowCfg[5];i++){
  let m=2+floor((i+1)*(rowCfg[2]-3)/(rowCfg[5]+1))
  let gx=r3x0+m*s3
  B(gx,1.40,ry+.24,.38,2.76,.32,i%2===0?whiteBand:equipMid,cornice)
 }
}

// 科教区西北转角。西侧连续的窄窗连接四条长度各异的实验楼。
// 临仁爱路的 910 六层，南边三座在主楼下多一层深色基座。
function materialPodium(no,w){
 const h=3.382,d=12.53,gray=0x4b5053,ledge=0xd6d9d6,gl=0x294050
 if(no===910){materialWing(no,w);return}
 if(no===907){
  const strand=w-1.6,step=strand/10
  B(0,-.954,0,w-.27,d-1.824,h,gray,stone)
  at(0,-6.265,PI,()=>{
   lineOf(11,w-1.431,(x,q,j)=>{
    if(j===4){
     B(x,.095,.092,q-.481,.224,3.102,gl,curtain,.61)
     B(x,.626,3.042,q+.652,1.609,.227,ledge,cornice)
    }else B(x,.057,.86,q-.97,.169,1.953,gl,sash,(j*2%9)/11)
    B(x-q*.497,.126,.046,.32,.271,h-.031,0x717678,stone)
   })
  })
  B(0,4.472,.092,w-.393,.139,3.323,gl,curtain,.68)
  B(0,4.605,3.289,w-.287,.427,.357,ledge,cornice)
  B(0,5.635,.012,w-.1,3.666,.121,0xb4af9f,stone)
  for(let s of duo){
   B(s*(w*.5-.52),5.482,.049,1.025,2.578,7.835,0x838e93,stone)
   B(s*(w*.5-.065),0,.911,.261,7.912,1.973,gl,sash,.332)
  }
  for(let j=0;j<=10;j++){
   const x=.15+(j-5)*step
   B(x,6.098,.12,.532,.761,h+4.109,0x949e9e,stone)
   B(x,6.098,.131,.692,.889,.517,0x646c70,stone)
   if(j===4||j===5)continue
   B(x-.055,4.62,.147,.421,.212,h+3.729,0x8c9699,stone)
  }
  B(-2.714,4.798,.132,9.945,.302,3.518,0x1e404c,curtain,.47)
  B(-2.716,4.978,3.416,9.996,.533,.28,0xbcc3c3,cornice)
  for(let j=-2;j<=2;j++)B(-2.711+j*2.331,4.986,.193,.151,.183,3.207,0xc5cccb,6)
  // 东侧另有一块伸出南墙的白色低翼，黑边平顶与长楼交接。
  cover(18.483,8.117,10.319,6.926)
  B(18.483,8.117,.012,10.319,6.926,6.584,0xe4e3d9,stone)
  B(18.483,8.136,6.582,10.383,6.984,.299,0x4d575d,roof)
  B(18.483,8.136,6.876,9.864,6.318,.126,0x63696b,roof)
  B(18.483,11.636,1.028,8.404,.185,4.61,0x614a40,stone)
  for(let j=-2;j<=2;j++)B(18.483+j*1.652,11.747,1.176,1.241,.116,4.011,0x344854,curtain,(j+3)/8)
  at(0,0,0,()=>materialWing(no,w),h)
  return
 }
 const x=no===909?-1:1
 B(0,0,0,w-.39,d,h,gray,stone)
 for(let s of duo)at(0,s*d/2,s>0?0:PI,()=>{
  let bays=no===909?9:11
  lineOf(bays,w-1.79,(cx,f,i)=>{
   if(i===floor(bays/2)+x*s){
    B(cx,.083,.103,f*.87,.222,h-.39,gl,curtain,.72)
    B(cx,.481,h-.34,f+.323,1.264,.218,ledge,cornice)
    B(cx,.577,0,f+.451,1.671,.169,0xb3b3ae,stone)
   }else{
    B(cx,.061,.85,f*.737,.143,1.93,gl,sash,((i+no)*7%13)/13)
   }
   B(cx-f*.49,.135,.048,.27,.36,h-.05,0x717678,stone)
  })
 })
 for(let s of duo)at(s*(w/2-.192),0,s*H,()=>{
  B(-2.14,.034,.671,5.699,.147,2.211,0x334f56,curtain,.38)
  B(2.34,.11,.143,2.893,.26,2.795,0x3e5559,curtain,.84)
  B(2.34,.502,3.01,4.165,1.553,.257,ledge,6)
  B(2.34,.852,0,4.165,1.958,.152,0xb2aba6,stone)
 })
 at(0,0,0,()=>materialWing(no,w),h)
}
function materialSpine(i,d){
 const wd=i===2?6.714:9.628,b=wd*.5,h=i===0?21.746:25.127,partway=i===1,base=partway?3.864:.073
 const dark=0x4c565e,stoneGray=0x86939d,chamfer=0xe5e5df,smoke=0x31404b,frame=0x61696d
 cover(0,0,wd,d-.152)
 B(0,0,base,wd,d-.49,h-base,i===2?smoke:stoneGray,stone)
 B(0,0,h,wd+.11,d-.48,.315,i===2?dark:0xbcbeba,roof)
 for(let s of duo)at(s*b,0,s*H,()=>{
  let light=s<0&&i!==2,n=i===0?6:7,w=d-.46
  if(light){
   let l=9,D=(w-.77)/l
   B(0,.069,base+.06,w-.33,.159,h-base-.465,0xf0f0eb,stone)
   for(let j=0;j<l;j++){
    let u=(j+.5-l*.5)*D
    B(u,.253,base+.201,D-.218,.65,h-base-.58,j%3===1?stoneGray:chamfer,stone)
    for(let f=partway?1:0;f<n;f++){
     let y=f*(h/n)
     B(u,.586,y+.781,D*(j%3===1?.624:.415),.141,1.96,smoke,sash,((f*13+j*7)%17)/17)
     if(f===n-1)B(u,.623,y+.153,D-.297,.159,.43,0x707b83,cornice)
     if(j%3===1&&f>0&&f<n-1)B(u,.726,y+.145,.978,.375,.602,0xdadbd4,condenser)
    }
   }
   if(i===0)for(let j=0;j<8;j++){
    let h=15.119+4.718*cos(j*.786),u=-w*.411+j*1.16
    for(let k=0;k<5;k++)if((k+j*2)%9!==3)B(u,.875+.046*(k%3),h*k*.2,1.04+.286*cos(j+k),.29,h*.234,[0x456732,0x345637,0x557438][(k+j)%3],leaf,.165)
   }
  }else{
   B(0,.058,base+.08,w-.041,.156,h-base-.361,smoke,curtain,.44)
   lineOf(i===2?12:8,w-.13,(x,g,j)=>{
    B(x-g*.43,.215,base+.087,g*(j%2?.461:.377),.334,h-base-.348,i===2?(j%3===0?0xb1bbbd:0x72888f):chamfer,stone)
    if(i===2)for(let u=1;u<n;u+=2)B(x+.171,.228,h/n*u-.741,g*.538,.137,1.287,0x648493,curtain,(u+j)%7/7)
   })
   for(let u=1;u<n;u++)B(0,.182,h/n*u-.196,w,.182,.293,frame,6)
  }
  B(0,.361,h-.317,w+.148,1.156,.604,dark,stone)
  B(0,.132,h+.287,w+.133,.432,.412,chamfer,6)
  B(0,.291,base-.042,w+.183,.899,.381,frame,6)
 })
 if(i===1){
  for(let a of duo)for(let s of duo)B(a*(b-1),s*(d*.5-2.92),.043,.801,.848,base,stoneGray,stone)
  B(0,0,0,wd+2.633,d-.436,.079,0xbcb6aa,stone)
 }
 for(let j=0;j<4;j++){
  B(0,(j-1.5)*3.749,h+.314,2.13,1.8,.825,0xcfd3cf,condenser)
  B(0,(j-1.5)*3.749,h+1.138,1.873,1.396,.081,0x677076,screenWall)
 }
}
// 911 的 401、505 室可从学部和教师主页核对。取五层作保守估计，
// 院中两处采光架横跨 907 与 908 之间的窄缝，不是五块并排的天窗。
function academicianLab(){
 const w=31.157,d=8.964,h=18.483,step=3.634,sl=0x49545a,frame=0x89999f,frost=0xd0d7d4,gl=0x304959
 cover(0,0,w,d)
 B(0,0,0,w,d,.391,0x767f81,stone)
 B(0,0,.391,w-.08,d-.142,h-.391,sl,stone)
 for(let s of duo){
  for(let j=0;j<5;j++){
   const y=.335+j*step
   B(0,s*d/2,y+.585,w-.744,.175,2.451,gl,curtain,(j*3+5+s)%11/11)
   B(0,s*(d/2+.077),y+3.027,w+.068,.298,.222,frame,cornice)
  }
  for(let j=-5;j<=5;j++)B(j*2.915,s*(d/2+.174),.463,.264,.376,h-.582,0x748288,stone)
  at(s*w*.5,0,H*s,()=>{
   B(0,.014,.385,7.997,.195,h-.81,gl,curtain,.413)
   for(let j=1;j<5;j++)B(0,.123,j*step-.088,7.987,.246,.75,sl,stone)
   for(let j=-2;j<=2;j++)B(j*1.898,.194,.352,.214,.379,h-.368,frame,6)
   for(let j of duo)B(j*4.154,.076,.013,.673,.582,h+.608,frost,stone)
   B(0,.885,3.543,7.984,2.135,.394,frame,cornice)
   B(0,1.029,0,7.749,2.385,.154,0xb2bab9,stone)
  })
 }
 terrace(w,d,h,0x8c999e,0x535e62)
 B(-1.364,1.176,h+.34,23.488,2.134,.417,0x869798,roof)
 B(-7.488,-1.589,h+.377,5.747,3.358,1.419,0x607175,stone)
 B(-7.488,-1.589,h+1.773,5.894,3.523,.162,0x9ba5a5,roof)
 for(let j=0;j<6;j++)B(-1.229+j*2.246,-1.775,h+.327,1.868,1.687,.978,0xb1babe,condenser)
 for(let x of [-10.562,10.562]){
  // 两组梁跨到隔壁楼上，两翼天井留空。
  const y=h+3.275
  for(let u of duo){
   for(let p of duo)B(x+u*3.435,.16+p*3.676,h+.244,.365,.392,y-h-.315,0x66757b,stone)
   B(x+u*3.456,.16,y-.09,.481,24.876,.442,frame,6)
   B(x,.161+u*12.183,y-.055,7.279,.418,.437,frost,6)
  }
  for(let k=-2;k<=2;k++)B(x,.161+k*4.086,y-.012,6.864,.334,.323,0xabb7b9,6)
 }
}
// 912。连续玻璃窗前成组重复的白色隔片与两面端墙的偏轴梯间。
function chemistryTower(){
 const w=37,d=22.709,r=w*.5,l=d*.5,top=43.295,plinth=4.223,h=(top-plinth)/11
 const off=0xeff1ec,grey=0x898e98,g=0x384b58,lead=0x525c65,deep=0x273a49
 cover(0,0,w,d)
 B(0,0,0,w-2.568,d-2.118,plinth,lead,stone)
 B(0,0,plinth,w-.798,d-.469,top-plinth,grey,stone)
 // xcb 的南面航拍和 157.2 秒北面航拍里都能数到四组错排的白色竖片。
 // 南面檐线较亮。底层两排深柱缩进明亮的白色外框。
 for(let side of duo)at(0,side*l,side>0?0:PI,()=>{
  const south=side>0
  B(0,-.976,.091,w-3,.193,3.967,deep,curtain,.725)
  lineOf(9,w-1.02,(x,f,j)=>{
   B(x,-.678,0,.647,1.167,4.325,lead,stone)
   B(x,-.092,.047,.683,.221,.472,0x6e7270,stone)
   if(j>0&&j<8){
    B(x-f*.5,-.787,.182,.074,.096,3.636,0x979e9c,6)
    B(x-f*.5,-.792,2.883,f-.528,.134,.109,0x888e91,6)
   }
  })
  B(0,-.024,3.923,w-.22,2.376,.564,off,cornice)
  const ex=3.995*side
  B(ex,-.18,3.514,9.715,3.039,.297,0xb0babb,cornice)
  B(ex,.2,0,9.739,3.421,.107,0xc7c8bf,stone)
  // 通高门廊内部分扇依据柱距推算。
  for(let s of duo){
   at(ex+s*1.932,-.406,0,()=>gateGlass(3.042,3.245,.33,0x3e535d,0xb8b8b5,2),.107)
   B(ex+2.368*s,.084,3.412,1.317,.326,.114,0xffefce,bulb,.71)
  }
  if(south){
   B(ex,1.368,3.346,11.484,3.74,.31,0x778a93,6)
   for(let u of duo)B(ex+u*5.409,2.791,.043,.321,.352,3.351,0xa4afb2,stone)
  }
  for(let j=0;j<11;j++){
   const y=plinth+j*h
   B(0,-.102,y+.026,w-.739,.366,.813,south?0xb4b5af:0x73797b,stone)
   B(0,.088,y-.041,w-.622,1.098,.164,south?off:0xc4c8c5,cornice)
   B(0,.201,y+.767,w-.77,.613,.132,south?off:0xb0b3ae,6)
   lineOf(4,w-1.032,(x,q,i)=>{
    const s=(south?j:j+1)%2===0?1:-1,lit=((i*13+j*7)%23)/23
    const slot=x+s*q*.245,well=x-s*q*.247
    B(x,-.105,y+.848,q-.015,.336,h-.896,0x4b6066,curtain,lit)
    B(well,-.011,y+.913,q*.463,.328,h-1.003,0x38484a,curtain,.078+lit*.37)
    for(let k=0;k<4;k++){
     B(slot+(k-1.5)*q*.131,.29,y+.861,.448,.758,h-.905,off,6)
    }
    for(let k of duo){
     B(well+k*q*.118,.173,y+.878,.138,.259,h-.949,0x89918e,6)
     B(slot+k*q*.061,.146,y+.901,.091,.247,h-.966,0x687277,6)
    }
    B(well,.184,y+.856,q*.461,.81,.151,0xa4a8a3,stone)
    if(!south&&(j===0||j===1&&i%2===1||j===4&&i===0)){
     B(well+q*.044,.433,y+1.061,1.222,.611,.824,0xd4d6ca,condenser)
     if(j===0)B(well-q*.116,.421,y+1.061,1.197,.634,.764,0xc8ccc4,condenser)
    }
   })
  }
 })

 for(let s of duo)at(s*r,0,H*s,()=>{
  // 两个端墙的长窗都偏南，沿东西两面的局部横坐标应当相反。
  const slit=s>0?-3.136:2.056
  B(0,-1.219,.176,d-2.57,.268,plinth-.17,deep,curtain,.375)
  for(let q of duo)B(q*(l-.493),-.274,0,.768,.672,top+.518,off,stone)
  B(0,-.287,plinth-.198,d-.757,.191,top-plinth+.49,s>0?0x7e8288:grey,stone)
  B(s*5.729,.028,plinth,.229,.166,top-plinth,0xc5cace,6)
  B(slit,-.071,plinth,7.355,.325,top-plinth,0x235260,curtain,.498)
  for(let q=-1;q<=1;q++)B(slit+q*1.886,.111,plinth-.032,.37,.526,top-plinth+.143,0x9daab2,6)
  for(let j=0;j<11;j++){
   let y=plinth+j*h
   B(slit,.068,y-.293,7.374,.197,.633,lead,stone)
   for(let q=0;q<4;q++)B(slit+(q-1.5)*1.89,.126,y+.937,1.331,.114,1.695,0x356779,curtain,((q*7+j*9)%19)/19)
  }
  B(0,.11,plinth-.42,d+.031,.434,.647,off,cornice)
  B(0,.095,top-.566,d+.016,.426,1.115,off,cornice)
 })
 terrace(w,d,top+.208,off,0x7e878a)
 B(-4.32,-1.91,top+.447,6.78,5.995,1.714,0xa0a8a3,stone)
 B(-4.32,-1.91,top+2.16,7.121,6.346,.282,off,roof)
 for(let j=0;j<2;j++)for(let k=0;k<8;k++){
  let x=j?13.657:-14.662,z=(k-3.5)*2.211
  B(x,z,top+.429,2.487,2.021,.977,0xc7cccb,condenser)
  B(x,z,top+1.392,1.966,1.512,.113,0x758288,screenWall)
 }
 for(let i=0;i<4;i++){
  B(4.726+i*.612,0,top+.647,.196,18.473,.234,0x9ea5a4,6)
  B(1.36,-8+i*.628,top+.645,20.753,.179,.214,0xa9b2b2,6)
 }
}

// 独墅湖一期动物实验楼 903/904/905/906
function darkAnimal(no){
 const id=+no
 const wallDk=0x373b41,wallMd=0x41464d,wallCh=0x2e3238,plinth=0x262a2f
 const bandCol=0x525861,pilCol=0x2c3036,frameCol=0x1e2227,aluCol=0xa5aeb5
 const glassSlit=0x314e60,glassBlue=0x3d6882,deckCol=0x4c535b,ductCol=0xb8bfc5

 function win(x,y,w,h,v,kind=sash,col=glassSlit){
  B(x,.03,y-.09,w+.24,.12,h+.18,frameCol,stone)
  B(x,.07,y,w,.10,h,col,kind,v)
  B(x,.11,y+h+.09,w+.34,.24,.14,0x4c525a,cornice)
  B(x,.11,y-.23,w+.34,.24,.14,0x575e66,cornice)
 }
 function vent(x,y,w,h){
  B(x,.03,y-.06,w+.18,.12,h+.12,frameCol,stone)
  B(x,.08,y,w,.10,h,0x49515a,screenWall)
 }
 function doorBay(x,y0,w,h,canopyD,canCol,capCol){
  B(x,.03,y0,w+.36,.12,h+.16,frameCol,stone)
  B(x,.07,y0+.04,w,.10,h-.04,0x32546a,curtain,.84)
  B(x,.11,y0+.04,.10,.08,h-.04,aluCol)
  B(x,.11,y0+h*.72,w,.08,.11,aluCol)
  B(x,canopyD*.5,y0+h+.16,w+.80,canopyD,.18,canCol,cornice)
  B(x,canopyD*.5,y0+h+.34,w+.86,canopyD+.04,.08,capCol,roof)
  B(x,canopyD*.52,y0+h+.11,.42,.22,.05,0xfff0cc,bulb,.86)
  let sd=min(canopyD,.70)
  B(x,sd*.5,0,w+.52,sd,y0,0x858b92,stone)
 }
 function rectRoof(w,d,yTop,pH,pT,ov,wCol,capCol,fasH=0,fasCol=0){
  B(0,0,yTop,w-pT*2,d-pT*2,.18,deckCol,roof)
  for(let s of duo){
   B(0,s*(d*.5-pT*.5),yTop,w,pT,pH,wCol,fired)
   B(s*(w*.5-pT*.5),0,yTop,pT,d-pT*2,pH,wCol,fired)
   if(fasH>0){
    let fo=ov*.82
    B(0,s*(d*.5+fo*.5),yTop+pH-fasH,w+fo*2,fo,fasH,fasCol,cornice)
    B(s*(w*.5+fo*.5),0,yTop+pH-fasH,fo,d,fasH,fasCol,cornice)
   }
   B(0,s*(d*.5+(ov-pT)*.5),yTop+pH,w+ov*2,pT+ov,.14,capCol,roof)
   B(s*(w*.5+(ov-pT)*.5),0,yTop+pH,pT+ov,d-pT*2,.14,capCol,roof)
  }
 }
 function ahu(x,z,y,w,d,h,col=0xa6aeb4){
  B(x,z,y,w-.18,d-.18,.20,0x3a4048,stone)
  B(x,z,y+.20,w,d,h-.30,col,cornice)
  B(x,z,y+h-.10,w+.12,d+.12,.10,0x818a92,roof)
  B(x,z+d*.5+.04,y+.32,w*.66,.08,h-.54,0x454e56,screenWall)
 }
 function stack(x,z,y,s,h){
  B(x,z,y,s+.24,s+.24,.22,0x484f57,stone)
  B(x,z,y+.22,s,s,h-.34,ductCol,cornice)
  B(x,z,y+h-.12,s+.34,s+.34,.12,0x737d85,roof)
 }

 // 903：w17.6 d14.6，3层深灰小窗，红铜/蓝灰顶小挑沿，所有外凸<=0.4m
 if(id===903){
  const w=17.6,d=14.6,yTop=10.55,pH=.65
  cover(0,0,w,d)
  B(0,0,0,w+.16,d+.16,.46,plinth,stone)
  B(0,0,.46,w,d,yTop-.46,wallDk,fired)
  rectRoof(w,d,yTop,pH,.38,.36,wallDk,0x914f3d,.22,0x4c5c69)
  // 层间腰线与四角/立面壁柱（壁柱略深于腰线避免共面）
  for(let ly of [3.86,7.16]){
   for(let s of duo){
    B(0,s*(d*.5+.05),ly,w+.10,.10,.16,bandCol,cornice)
    B(s*(w*.5+.05),0,ly,.10,d-.02,.16,bandCol,cornice)
   }
  }
  for(let sx of duo)for(let sz of duo)B(sx*(w*.5-.06),sz*(d*.5-.06),.46,.36,.36,yTop-.46,pilCol,stone)
  for(let px of [-3.0,3.0])for(let sz of duo)B(px,sz*(d*.5+.08),.46,.34,.18,yTop-.46,pilCol,stone)
  for(let sz of [-2.4,2.4])for(let sx of duo)B(sx*(w*.5+.08),sz,.46,.18,.34,yTop-.46,pilCol,stone)
  at(0,d*.5,0,()=>{
   doorBay(-5.4,.20,2.30,2.90,.34,0x4c5c69,0x914f3d)
   win(-5.4,4.95,1.80,1.15,.58)
   win(-5.4,8.25,1.80,1.05,.32)
   for(let [i,wx] of [[-1.0,1.95],[1.3,1.60],[5.6,1.95]].entries()){
    win(wx[0],1.55,wx[1],1.20,.25+i*.22)
    win(wx[0],4.95,wx[1],1.15,.62-i*.18)
    win(wx[0],8.25,wx[1],1.05,.18+i*.24)
   }
  })
  at(0,-d*.5,PI,()=>{
   vent(-5.6,1.65,2.10,1.25)
   for(let [i,wx] of [-5.6,0,5.6].entries()){
    if(i>0)win(wx,1.60,1.85,1.15,.22+i*.20)
    win(wx,4.95,1.90,1.10,.48-i*.12)
    win(wx,8.25,1.85,1.00,.30+i*.15)
   }
  })
  at(-w*.5,0,-H,()=>{
   vent(4.4,1.65,1.80,1.20)
   for(let [i,wx] of [-4.4,0,4.4].entries()){
    if(i<2)win(wx,1.60,1.70,1.15,.36+i*.18)
    win(wx,4.95,1.75,1.10,.24+i*.22)
    win(wx,8.25,1.70,1.00,.52-i*.14)
   }
  })
  at(w*.5,0,H,()=>{
   for(let [i,wx] of [-4.4,0,4.4].entries()){
    win(wx,1.60,1.70,1.15,.18+i*.25)
    win(wx,4.95,1.75,1.10,.44+i*.14)
    win(wx,8.25,1.70,1.00,.28+i*.18)
   }
  })
  let ry=yTop+.18
  B(-4.2,-2.8,ry,4.4,3.4,1.95,wallMd,stone)
  B(-4.2,-2.8,ry+1.95,4.76,3.76,.14,0x8c4d3c,roof)
  B(-4.2,-1.06,ry+.45,2.4,.10,1.05,0x49515a,screenWall)
  ahu(3.2,-2.6,ry,3.4,2.2,1.35)
  B(.2,-2.6,ry+.35,3.2,.72,.64,ductCol,cornice)
  B(3.2,1.6,ry+.35,.72,4.4,.62,ductCol,cornice)
  stack(3.2,3.4,ry,.86,1.65)
  stack(-1.0,2.8,ry,.76,1.45)
  for(let k=0;k<3;k++)B(-5.2+k*1.75,3.6,ry,1.15,.68,.84,0xe8e5db,condenser)
  return
 }

 if(id===904){
  const mw=22.4,md=6.12,mz=-1.24,yTop=7.30,pH=.64,pT=.36
  const ew=7.0,ed=2.5,ex=7.68,ez=3.06,eyTop=7.78,epH=.62
  cover(0,mz,mw,md)
  cover(ex,ez,ew,ed)
  B(0,mz,0,mw+.16,md+.16,.42,plinth,stone)
  B(0,mz,.42,mw,md,yTop-.42,wallMd,fired)
  B(0,mz,yTop,mw-pT*2,md-pT*2,.18,deckCol,roof)
  B(0,mz-md*.5+pT*.5,yTop,mw,pT,pH,wallMd,fired)
  B(0,mz+md*.5-pT*.5,yTop,mw,pT,pH,wallMd,fired)
  for(let s of duo)B(s*(mw*.5-pT*.5),mz,yTop,pT,md-pT*2,pH,wallMd,fired)
  B(0,mz-md*.5-.08,yTop+pH,mw+.40,.52,.14,0x5a6570,roof)
  B(-3.61,mz+md*.5+.08,yTop+pH,15.58,.52,.14,0x5a6570,roof)
  B(-mw*.5-.08,mz,yTop+pH,.52,md-pT*2,.14,0x5a6570,roof)
  B(mw*.5+.08,mz,yTop+pH,.52,md-pT*2,.14,0x5a6570,roof)
  // 东侧外凸2层入口/楼梯段（略高0.46m，与主体无共面屋顶或东墙）
  B(ex,ez,0,ew+.08,ed+.08,.46,0x23272c,stone)
  B(ex,ez,.46,ew,ed,eyTop-.46,wallDk,fired)
  B(ex,ez,eyTop,ew-pT*2,ed-pT*2,.18,0x454d56,roof)
  B(ex,ez+ed*.5-pT*.5,eyTop,ew,pT,epH,wallDk,fired)
  B(ex,ez-ed*.5+pT*.5,eyTop,ew,pT,epH,wallDk,fired)
  for(let s of duo)B(ex+s*(ew*.5-pT*.5),ez,eyTop,pT,ed-pT*2,epH,wallDk,fired)
  B(ex,ez+ed*.5+.08,eyTop+epH,ew+.36,.52,.14,0x66727d,roof)
  B(ex,ez-ed*.5-.08,eyTop+epH,ew+.36,.52,.14,0x66727d,roof)
  for(let s of duo)B(ex+s*(ew*.5+.08),ez,eyTop+epH,.52,ed-pT*2,.14,0x66727d,roof)
  B(-3.51,mz+md*.5+.05,3.82,15.38,.10,.16,bandCol,cornice)
  B(0,mz-md*.5-.05,3.82,mw+.10,.10,.16,bandCol,cornice)
  for(let s of duo)B(s*(mw*.5+.05),mz,3.82,.10,md-.02,.16,bandCol,cornice)
  B(ex,ez+ed*.5+.05,4.08,ew+.10,.10,.16,0x5d646d,cornice)
  for(let px of [-11.12,-5.8,-0.6,4.10])B(px,mz+md*.5+.07,.42,.34,.18,yTop-.42,pilCol,stone)
  for(let px of [-11.12,-4.0,3.2,11.12])B(px,mz-md*.5-.07,.42,.34,.18,yTop-.42,pilCol,stone)
  for(let sx of duo)B(ex+sx*(ew*.5-.08),ez+ed*.5+.07,.46,.32,.18,eyTop-.46,pilCol,stone)
  at(0,mz+md*.5,0,()=>{
   for(let [i,wx] of [-8.45,-3.20,1.75].entries()){
    win(wx,1.58,3.20,1.12,.30+i*.22)
    win(wx,4.82,3.20,1.02,.58-i*.15)
   }
  })
  at(ex,ez+ed*.5,0,()=>{
   doorBay(-1.15,.20,2.50,2.95,1.05,0x4d5762,0x76818b)
   win(-1.15,5.08,2.60,1.10,.64)
   win(2.05,1.65,1.10,4.55,.46,curtain,glassBlue)
  })
  // 东凸翼西/东侧面百叶与小窗
  at(ex-ew*.5,ez,-H,()=>{
   win(0,5.05,1.15,.95,.35)
   vent(0,1.70,1.10,1.10)
  })
  at(ex+ew*.5,ez,H,()=>{
   win(0,5.05,1.15,.95,.42)
  })
  at(0,mz-md*.5,PI,()=>{
   vent(-8.2,1.65,2.40,1.20)
   for(let [i,wx] of [-8.2,-3.0,2.2,7.6].entries()){
    if(i>0)win(wx,1.62,3.10,1.05,.24+i*.18)
    win(wx,4.84,3.10,.96,.46-i*.08)
   }
  })
  at(-mw*.5,mz,-H,()=>{
   win(0,1.62,2.40,1.05,.32)
   win(0,4.84,2.40,.96,.54)
  })
  at(mw*.5,mz,H,()=>{
   vent(0,1.65,2.10,1.15)
   win(0,4.84,2.30,.96,.28)
  })
  let ry=yTop+.18
  ahu(-6.4,mz,ry,3.8,2.4,1.42)
  ahu(1.2,mz-.4,ry,3.2,2.0,1.28,0x9aa3aa)
  B(-2.6,mz-.2,ry+.36,4.2,.68,.58,ductCol,cornice)
  B(4.6,mz-.4,ry+.36,3.8,.62,.54,ductCol,cornice)
  stack(6.6,mz+.4,ry,.82,1.60)
  stack(-9.2,mz+.5,ry,.72,1.40)
  for(let k=0;k<3;k++)B(-1.8+k*1.7,mz+1.6,ry,1.12,.64,.82,0xe9e6dc,condenser)
  B(ex,ez,eyTop+.18,2.2,1.1,.72,0x8e969e,cornice)
  return
 }

 if(id===905){
  const w=21.6,d=13.4,yTop=14.40,pH=.60
  cover(0,0,w,d)
  cover(5.4,7.3,3.8,1.2)
  B(0,0,0,w+.18,d+.18,.52,plinth,stone)
  B(0,0,.52,w,d,yTop-.52,wallCh,fired)
  rectRoof(w,d,yTop,pH,.40,.26,wallCh,0x555e67,.18,0x454d55)
  for(let sx of duo)for(let sz of duo)B(sx*(w*.5-.06),sz*(d*.5-.06),.52,.42,.42,yTop-.52,0x25292e,stone)
  for(let px of [-4.4,1.2])B(px,d*.5+.09,.52,.36,.20,yTop-.52,0x272b30,stone)
  for(let px of [-1.2,4.8])B(px,-d*.5-.09,.52,.36,.20,yTop-.52,0x272b30,stone)
  for(let sx of duo)B(sx*(w*.5+.09),0,.52,.20,.36,yTop-.52,0x272b30,stone)
  for(let ly of [4.16,7.76,11.24]){
   B(-3.7,d*.5+.05,ly,14.2,.10,.16,bandCol,cornice)
   B(9.1,d*.5+.05,ly,3.4,.10,.16,bandCol,cornice)
   B(-9.5,-d*.5-.05,ly,2.6,.10,.16,bandCol,cornice)
   B(2.6,-d*.5-.05,ly,16.4,.10,.16,bandCol,cornice)
   for(let sx of duo)B(sx*(w*.5+.05),0,ly,.10,d-.04,.16,bandCol,cornice)
  }
  const fy=[1.52,5.32,9.02,12.56],fh=[1.22,.96,.68,.46]
  at(0,d*.5,0,()=>{
   const ex=5.4
   B(ex,.04,.20,3.72,.12,14.20,frameCol,stone)
   for(let s of duo)B(ex+s*1.88,.24,.20,.34,.50,14.36,0x49525b,stone)
   B(ex,.26,14.38,4.12,.54,.24,0x58626c,roof)
   B(ex,.09,.24,3.34,.12,3.46,glassBlue,curtain,.86)
   B(ex,.14,.24,.10,.08,3.46,aluCol)
   B(ex,.09,4.28,3.34,.12,3.38,glassBlue,curtain,.54)
   B(ex,.09,7.96,3.34,.12,3.18,glassBlue,curtain,.36)
   B(ex,.09,11.44,3.34,.12,2.78,glassBlue,curtain,.22)
   for(let ty of [3.70,7.66,11.14])B(ex,.14,ty,3.44,.16,.28,0x6e7882,cornice)
   B(ex,.78,3.82,4.24,1.56,.22,0x4d5660,cornice)
   B(ex,.78,4.04,4.30,1.62,.08,0x7c8690,roof)
   B(ex,.82,3.77,.48,.24,.05,0xfff0cc,bulb,.88)
   B(ex,.55,0,3.84,1.10,.20,0x858b92,stone)
   B(ex,1.25,0,4.00,.36,.10,0x959ba2,stone)
   win(-7.4,fy[0],2.7,fh[0],.42)
   win(-1.8,fy[0],3.1,fh[0],.68)
   vent(9.1,1.60,1.8,1.24)
   win(-7.2,fy[1],3.4,fh[1],.28)
   win(-1.6,fy[1],2.6,fh[1],.54)
   win(9.1,fy[1],1.7,fh[1],.35)
   win(-6.8,fy[2],4.2,fh[2],.48)
   win(-1.2,fy[2],3.2,fh[2],.20)
   win(-6.6,fy[3],4.6,fh[3],.32)
   win(-1.0,fy[3],3.5,fh[3],.16)
   win(9.1,fy[3],1.8,fh[3],.26)
  })
  at(0,-d*.5,PI,()=>{
   const sx=6.9 // 局部+x对应全局-x（偏西）
   B(sx,.04,1.00,2.50,.12,13.15,frameCol,stone)
   for(let u of duo)B(sx+u*1.26,.16,1.00,.26,.34,13.26,0x49525b,stone)
   B(sx,.09,1.15,2.14,.10,6.20,glassBlue,curtain,.44)
   B(sx,.09,7.80,2.14,.10,6.15,glassBlue,curtain,.28)
   B(sx,.13,7.38,2.24,.14,.38,0x6a747e,cornice)
   B(sx,.18,14.12,2.78,.38,.18,0x5a646e,roof)
   win(2.0,fy[0],2.9,fh[0],.34)
   win(-4.8,fy[0],3.2,fh[0],.52)
   vent(-8.8,1.60,1.8,1.22)
   win(1.6,fy[1],3.6,fh[1],.24)
   win(-5.0,fy[1],3.8,fh[1],.46)
   win(1.2,fy[2],4.2,fh[2],.38)
   win(-5.2,fy[2],4.0,fh[2],.22)
   win(1.0,fy[3],4.6,fh[3],.26)
   win(-5.0,fy[3],4.4,fh[3],.18)
  })
  at(-w*.5,0,-H,()=>{
   vent(-3.6,1.62,2.2,1.24)
   win(2.2,fy[0],2.8,fh[0],.40)
   win(-2.6,fy[1],3.2,fh[1],.58)
   win(3.0,fy[1],2.4,fh[1],.26)
   win(-2.0,fy[2],4.0,fh[2],.32)
   win(3.2,fy[2],2.2,fh[2],.44)
   win(-1.6,fy[3],4.6,fh[3],.20)
   win(3.0,fy[3],2.6,fh[3],.14)
  })
  at(w*.5,0,H,()=>{
   vent(-3.2,1.62,2.4,1.24)
   win(2.4,fy[0],2.6,fh[0],.36)
   win(-2.6,fy[1],3.0,fh[1],.48)
   win(2.8,fy[1],2.4,fh[1],.24)
   win(-2.0,fy[2],3.8,fh[2],.28)
   win(-1.6,fy[3],4.4,fh[3],.18)
   win(3.0,fy[3],2.4,fh[3],.30)
  })
  let ry=yTop+.18
  B(4.6,-2.1,ry,5.4,4.4,2.30,wallMd,stone)
  B(4.6,-2.1,ry+2.30,5.84,4.84,.16,0x646e78,roof)
  B(4.6,.14,ry+.42,3.4,.12,1.35,0x49525b,screenWall)
  B(1.86,-2.1,ry+.42,.12,2.4,1.35,0x49525b,screenWall)
  ahu(-4.8,-2.4,ry,5.2,2.8,1.72)
  ahu(-4.6,2.5,ry,4.6,2.4,1.52,0x98a1a8)
  B(.2,-2.2,ry+.45,5.0,.96,.82,ductCol,cornice)
  B(-1.2,.4,ry+.45,.86,4.8,.74,ductCol,cornice)
  B(2.4,2.5,ry+.45,6.8,.78,.68,ductCol,cornice)
  B(-8.2,0,ry+.45,.74,5.4,.66,ductCol,cornice)
  B(5.2,2.5,ry+.20,1.2,.9,.95,0x8c959d,cornice)
  stack(6.6,2.6,ry,.96,2.05)
  stack(-8.2,3.2,ry,.86,1.85)
  stack(-8.2,-3.0,ry,.86,1.85)
  for(let k=0;k<4;k++)B(-.2+k*1.65,4.8,ry,1.18,.68,.88,0xe8e5db,condenser)
  return
 }

 // 906：w20 d11.8，5层，西南角减w5.53 d6.0做L形，北/西墙绿藤包裹+密封狭长窗，内院低突起
 const yTop=17.784,pH=.64,pT=.38
 cover(0,-3.00,20.0,5.80)
 cover(2.765,2.90,14.47,6.00)
 cover(-6.335,1.30,3.73,2.80)
 B(0,-3.00,0,20.16,5.88,.45,plinth,stone)
 B(2.765,2.94,0,14.63,6.00,.45,plinth,stone)
 B(0,-3.00,.45,20.0,5.80,yTop-.45,wallDk,fired)
 B(2.765,2.90,.45,14.47,6.00,yTop-.45,wallDk,fired)
 B(0,-3.00,yTop,19.24,5.04,.18,deckCol,roof)
 B(2.765,2.52,yTop,13.71,6.00,.18,deckCol,roof)
 B(0,-5.71,yTop,20.0,pT,pH,wallDk,fired)
 B(2.765,5.71,yTop,14.47,pT,pH,wallDk,fired)
 B(9.81,0,yTop,pT,11.04,pH,wallDk,fired)
 B(-9.81,-2.81,yTop,pT,5.42,pH,wallDk,fired)
 B(-6.855,-.29,yTop,5.53,pT,pH,wallDk,fired)
 B(-4.28,2.71,yTop,pT,5.62,pH,wallDk,fired)
 B(0,-5.80,yTop+pH,20.36,.56,.14,0x58626b,roof)
 B(2.765,5.80,yTop+pH,14.83,.56,.14,0x58626b,roof)
 B(9.90,0,yTop+pH,.56,11.04,.14,0x58626b,roof)
 B(-9.90,-2.72,yTop+pH,.56,5.60,.14,0x58626b,roof)
 B(-6.855,-.20,yTop+pH,5.53,.56,.14,0x58626b,roof)
 B(-4.37,2.80,yTop+pH,.56,5.44,.14,0x58626b,roof)
 for(let ly of [4.02,7.48,10.95,14.394]){
  B(2.765,5.95,ly,14.47,.10,.15,bandCol,cornice)
  B(10.05,0,ly,.10,11.80,.15,bandCol,cornice)
  B(-4.52,2.90,ly,.10,5.90,.15,bandCol,cornice)
  B(-7.235,-.05,ly,5.48,.10,.15,bandCol,cornice)
 }
 for(let [px,pz] of [[-9.94,-5.84],[9.94,-5.84],[9.94,5.84],[-4.41,5.84],[9.98,-.10],[-9.94,-.16]]){
  B(px,pz,.45,.36,.36,yTop-.45,pilCol,stone)
 }
 const lx=-6.335,lz=1.30,lw=3.73,ld=2.80
 B(lx,lz,0,lw+.12,ld+.12,.38,0x23272c,stone)
 B(lx,lz,.38,lw,ld,3.18,wallMd,fired)
 B(lx,lz,3.56,lw+.28,ld+.24,.16,0x5b656e,roof)
 B(lx,lz,3.72,1.5,1.1,.52,0x8f979e,cornice)
 at(lx,lz+ld*.5,0,()=>{
  doorBay(-.30,.18,1.50,2.45,.58,0x4c5660,0x78828c)
 })
 at(lx-lw*.5,lz,-H,()=>vent(0,1.45,1.35,1.10))
 // 北立面（-z）：密封感强灰墙 + 少量狭长条缝窗/散窗 + 攀附绿藤
 at(0,-5.90,PI,()=>{
  win(-5.6,8.48,3.60,.62,.24)
  win(3.2,8.48,3.40,.58,.38)
  win(-1.2,5.08,2.80,.66,.30)
  win(6.4,5.10,1.25,.85,.44)
  win(-6.8,1.72,1.30,.95,.22)
  vent(1.8,1.70,2.20,1.15)
  const ivies=[
   [-8.6,0.45,2.4,9.8,.12,0x264b2a],[-6.0,0.45,2.8,7.4,.12,0x2e5831],
   [-3.4,0.45,2.6,10.2,.12,0x254829],[-0.6,0.45,3.2,4.1,.12,0x315c33],
   [-0.8,6.20,2.8,4.4,.12,0x2b522e],[2.6,0.45,3.4,7.6,.12,0x29502c],
   [5.8,0.45,2.8,4.2,.12,0x336035],[8.3,0.45,2.9,10.0,.12,0x264b2a],
   [5.2,6.40,2.6,4.1,.12,0x2f5a32],
   [-8.9,2.2,1.6,7.4,.19,0x386939],[-6.3,1.8,1.9,5.2,.19,0x3f713d],
   [-3.2,3.4,1.8,6.8,.19,0x366537],[-0.4,7.1,1.9,3.2,.19,0x41743e],
   [2.8,2.1,2.2,5.4,.19,0x3b6c3b],[8.5,1.9,1.8,7.8,.19,0x356436],
   [5.6,7.2,1.6,2.9,.19,0x437640],[-4.8,9.4,2.8,1.3,.19,0x376638],
   [-8.5,5.8,1.1,3.1,.25,0x4b7e43],[-3.1,6.4,1.2,2.8,.25,0x497b42],
   [3.0,4.5,1.3,2.5,.25,0x4d8044],[8.2,5.4,1.2,3.4,.25,0x477940]
  ]
  for(let [ix,iy,iw,ih,dep,col] of ivies)B(ix,dep*.5,iy,iw,dep,ih*1.343,col,leaf,.203)
 })
 at(-10.0,-3.00,-H,()=>{
  win(.8,8.35,1.50,.80,.34)
  win(-.9,5.00,1.40,.90,.46)
  win(.8,1.75,1.35,.95,.26)
  const wIvies=[
   [-1.8,.45,2.0,9.9,.12,0x274c2b],[.6,.45,2.2,4.2,.12,0x305a32],
   [1.6,5.8,1.6,4.5,.12,0x2a512d],[-1.9,2.4,1.3,6.8,.19,0x3a6b3a],
   [.9,2.0,1.2,2.6,.19,0x42753f],[-1.6,6.2,.9,2.5,.25,0x4b7e43]
  ]
  for(let [ix,iy,iw,ih,dep,col] of wIvies)B(ix,dep*.5,iy,iw,dep,ih*1.343,col,leaf,.203)
 })
 at(2.765,5.90,0,()=>{
  doorBay(-3.6,.20,2.50,3.00,1.05,0x4b5560,0x77828c)
  win(-3.6,5.08,2.60,1.05,.52)
  win(-3.6,8.46,2.60,.96,.30)
  for(let [i,wx] of [[.8,2.90],[4.8,2.70]].entries()){
   win(wx[0],1.62,wx[1],1.15,.38+i*.22)
   win(wx[0],5.08,wx[1],1.05,.62-i*.18)
   win(wx[0],8.46,wx[1],.96,.24+i*.20)
  }
 })
 at(10.0,0,H,()=>{
  for(let [i,wx] of [-2.4,2.8].entries()){
   win(wx,1.65,2.50,1.12,.30+i*.24)
   win(wx,5.08,2.50,1.02,.50-i*.14)
   win(wx,8.46,2.50,.94,.22+i*.18)
  }
  B(4.6,.06,.45,2.1,0.12,9.2,0x294f2c,stone)
  B(4.8,.095,3.2,1.3,0.19,5.4,0x3b6c3b,stone)
 })
 at(-4.47,2.90,-H,()=>{
  win(1.2,1.65,1.80,1.05,.36)
  win(.4,5.08,2.80,1.02,.48)
  win(.4,8.46,2.80,.92,.28)
 })
 at(-7.235,-.10,0,()=>{
  win(.2,5.08,2.40,.98,.42)
  win(.2,8.46,2.40,.90,.26)
 })
 for(let f of [0,1]){
  const y=11.846+3.418*f
  at(0,-5.9,PI,()=>{
   win(4.77,y,7.726,.577,.384);win(-4.603,y,4.728,.466,.284)
  })
  at(2.765,5.9,0,()=>{
   win(-3.6,y,2.54,1.387,.421)
   for(let x of [.79,4.56])win(x,y,2.643,1.027,.329)
  })
  at(-10,-3,-H,()=>win(.56,y,1.458,1.142,.534))
  at(10,0,H,()=>{for(let z of [-2.4,2.8])win(z,y,2.454,.903,.154)})
 }
 let ry=yTop+.18
 B(5.6,-2.6,ry,3.8,3.0,1.85,wallMd,stone)
 B(5.6,-2.6,ry+1.85,4.16,3.36,.14,0x636d76,roof)
 B(5.6,-1.06,ry+.40,2.2,.10,1.00,0x49515a,screenWall)
 ahu(-2.8,-3.0,ry,3.6,2.2,1.34,0xc2c8cc)
 ahu(2.4,2.4,ry,3.2,2.0,1.24,0xb8bfc4)
 B(1.2,-2.8,ry+.34,4.8,.64,.56,ductCol,cornice)
 B(2.4,-.2,ry+.34,.62,3.4,.54,ductCol,cornice)
 stack(-7.2,-3.0,ry,.76,1.50)
 stack(6.6,2.6,ry,.76,1.50)
 for(let k=0;k<3;k++)B(-1.8+k*1.6,3.8,ry,1.12,.64,.82,0xe8e5db,condenser)
}

// 独墅湖生化楼群单条楼：703/702/701主楼、700（701南翼宽白带）与706/705/704短附楼（局部+x为东，+z为南）
function lifeScienceBar(no,w,d){
 const defs={
  703:{w:90,d:16,F:3.70,baseH:.58,cant:4.0,isShort:false,seed:3},
  702:{w:81,d:15,F:3.65,baseH:.56,cant:3.6,isShort:false,seed:2},
  701:{w:104,d:14,F:3.60,baseH:.54,cant:3.8,isShort:false,seed:1},
  700:{w:100,d:18.6,F:3.76,baseH:.60,cant:4.0,isShort:false,seed:0},
  706:{w:47,d:18,F:3.62,baseH:.56,cant:4.2,isShort:true,stepCant:0,bays:6,seed:6},
  705:{w:41,d:18,F:3.65,baseH:.58,cant:4.0,isShort:true,stepCant:.75,bays:5,seed:5},
  704:{w:36,d:18,F:3.56,baseH:.54,cant:3.8,isShort:true,stepCant:0,bays:4,seed:4}
 }
 const cfg=defs[no]||defs[703]
 const W=w||cfg.w,D=d||cfg.d,hw=W*.5,hd=D*.5
 const F=cfg.F,baseH=cfg.baseH,cant=min(cfg.cant,W*.22)
 const roofY=baseH+6*F,parH=.44,copH=.12

 // 色板：实景冷白铝板、深灰砖/黑石基座、蓝青幕墙与白色屋面通风设备
 const colAlu=0xeff3f4,colAluSoft=0xe3e8ea,colCoping=0xf4f7f8,colSoffit=0x3f474f
 const colShadow=0x343c44,colDeck=0x959ca2,colEndStone=0xd7dce0,colFrameMid=0xc3cacf
 const colBrickDark=0x495058,colBrickMid=0x586069,colPlinth=0x353b42
 const colBlackStone=0x2d333a,colCharcoal=0x3b424a,colCoreDark=0x313b44
 const colCurtain=0x34525f,colCurtainHi=0x3d5f6e,colSashDark=0x2c4553,colMullion=0xb8c1c7
 const colEquip=0xf1f4f6,colEquipCap=0xe5eaed,colVentDark=0x3b434b

 cover(0,0,W,D)

 function glow(a,b,c=0){
  const n=abs((cfg.seed*37+a*17+b*29+c*13)%19)
  return n<4?.08:n<9?.26+n*.03:.50+(n-9)*.038
 }

 function ribbonBand(cx,bw,bd,y0,bh,col=colAlu,withDrip=true){
  B(cx,0,y0,bw,bd,bh,col,cornice)
  if(withDrip)B(cx,0,y0-.08,bw-.14,bd-.14,.08,colShadow,0)
 }

 function parapetRing(pw,pd,y0){
  B(0,0,y0-.16,pw-.96,pd-.96,.16,colDeck,roof)
  for(let s of duo){
   B(0,s*(pd*.5-.24),y0,pw,.48,parH,colAluSoft,cornice)
   B(s*(pw*.5-.24),0,y0,.48,pd-.96,parH,colAluSoft,cornice)
   B(0,s*(pd*.5-.24),y0+parH,pw,.50,copH,colCoping,roof)
   B(s*(pw*.5-.24),0,y0+parH,.50,pd-1.00,copH,colCoping,roof)
  }
 }

 function cantileverSoffit(xLeft,len,bd,yTop,nLights=2){
  if(len<.4)return
  const cx=xLeft+len*.5
  B(cx+.08,0,yTop-.20,len-.16,bd-.24,.12,colSoffit,0)
  B(xLeft+.34,0,yTop-.46,.32,bd-.44,.26,colCharcoal,0)
  for(let zf of [-.34,0,.34])B(cx+.12,zf*bd,yTop-.48,len-.24,.30,.28,colCharcoal,0)
  for(let i=0;i<nLights;i++){
   const lz=nLights===1?0:((i+.5)/nLights-.5)*(bd*.56)
   B(xLeft+len*.48,lz,yTop-.26,.54,.54,.06,0xfff1cc,bulb,.85)
  }
 }

 // 703/702 立面“跳动的窗”：外挑白铝窗套与内退窗棂（局部+z朝外，外缘不越hd）
 function jumpingWindow(x,y0,ww,wh,vGlow){
  B(x,.21,y0+wh,ww+.32,.38,.15,colAlu,cornice)
  B(x,.21,y0-.15,ww+.32,.38,.15,colAlu,cornice)
  for(let u of duo)B(x+u*(ww*.5+.08),.20,y0,.16,.36,wh,colAlu,cornice)
  B(x,.17,y0,ww,.10,wh,colSashDark,sash,vGlow)
 }

 function curtainStrip(cx,span,zFace,y0,gh,segs,sideSign,flr,colG=colCurtain){
  const step=span/segs
  for(let i=0;i<segs;i++){
   const x=cx-span*.5+(i+.5)*step
   B(x,zFace,y0,step-.14,.14,gh,i%2?colG:tint(colG,1.06),curtain,glow(i,flr,sideSign>0?1:2))
  }
  for(let i=1;i<segs;i++){
   const mx=cx-span*.5+i*step
   B(mx,zFace+.04,y0,.14,.18,gh,colMullion,0)
  }
 }

 function endGlassBand(xOuter,dir,bd,y0,gh,flr,colG=colCurtainHi){
  at(xOuter-dir*.27,0,dir*H,()=>{
   const gw=bd-1.16
   B(0,.08,y0,gw,.12,gh,colG,curtain,glow(flr,dir>0?7:3,5))
   for(let u of duo)B(u*(bd*.5-.30),.14,y0,.56,.24,gh,colAluSoft,cornice)
   for(let m of [-.26,.26])B(m*gw,.11,y0,.14,.16,gh,colMullion,0)
  })
 }

 function roofEquipment(rw,rd,deckY){
  const ux=rw-2.6,uz=rd-2.6,uHz=uz*.5
  const used=[]
  function blocked(ex,ez,ew,ed,pad=.55){
   for(let [qx,qz,qw,qd] of used){
    if(abs(ex-qx)<(ew+qw)*.5+pad&&abs(ez-qz)<(ed+qd)*.5+pad)return true
   }
   return false
  }
  function reserveRoof(ex,ez,ew,ed){used.push([ex,ez,ew,ed])}

  // 低矮楼梯/电梯机房（顶高严格控制在25m以内）
  const phH=no===700?1.10:1.38
  const phW=min(7.2,ux*.18),phD=min(4.6,uz*.34)
  const phX=(cfg.seed%2?1:-1)*ux*.20,phZ=-uHz*.34
  B(phX,phZ,deckY,phW,phD,phH,colEndStone,stone)
  B(phX,phZ+phD*.5+.02,deckY+.24,phW*.66,.08,phH*.56,colVentDark,screenWall)
  B(phX,phZ,deckY+phH,phW+.22,phD+.22,.12,colCoping,roof)
  reserveRoof(phX,phZ,phW+.4,phD+.4)

  const scrX=-phX,scrZ=uHz*.30
  const scrW=min(5.2,ux*.16),scrD=min(3.0,uz*.26)
  if(!blocked(scrX,scrZ,scrW,scrD,.8)){
   B(scrX,scrZ,deckY,scrW,scrD,1.15,colAluSoft,screenWall)
   B(scrX,scrZ,deckY+1.15,scrW+.14,scrD+.14,.10,colCoping,roof)
   reserveRoof(scrX,scrZ,scrW+.3,scrD+.3)
  }

  const ductLen=ux*.82
  const ductZs=rd>=17.5?[-1.35,1.35]:[0]
  for(let dz of ductZs){
   B(0,dz,deckY+.34,ductLen,.72,.68,colEquip,cornice)
   B(0,dz,deckY+1.02,ductLen,.76,.08,colEquipCap,roof)
   const nPed=max(3,min(6,floor(ductLen/15)))
   for(let i=0;i<nPed;i++){
    const px=(i/(nPed-1)-.5)*(ductLen-2)
    B(px,dz,deckY,.42,.62,.34,colCharcoal,0)
   }
  }
  const nBr=max(2,min(4,floor(ux/22)))
  const brLen=rd>=17.5?2.68:uz*.36
  for(let i=0;i<nBr;i++){
   const bx=((i+.5)/nBr-.5)*(ductLen*.84)
   if(!blocked(bx,0,.9,brLen,.4))B(bx,0,deckY+.38,.54,brLen,.46,colEquip,cornice)
  }

  const nAhu=clamp(floor(ux/14),3,6)
  for(let i=0;i<nAhu;i++){
   const ax=((i+.5)/nAhu-.5)*(ux-4.5)
   const side=(i+cfg.seed)%2?1:-1
   const az=side*(uHz*.58)
   const aw=2.9+(i%2)*.7,ad=1.65,ah=1.02+(i%3)*.12
   if(abs(az)+ad*.5>uHz-.2||blocked(ax,az,aw,ad,.6))continue
   B(ax,az,deckY,aw,ad,ah,colEquip,cornice)
   B(ax,az,deckY+ah,aw+.14,ad+.14,.10,colEquipCap,roof)
   B(ax,az+side*(ad*.5+.02),deckY+.20,aw*.62,.06,ah*.56,colVentDark,screenWall)
   reserveRoof(ax,az,aw,ad)
  }

  // 白色实验室排风机/通风机群（双排交错布置）
  const nCol=clamp(floor(ux/7.2),4,11)
  for(let i=0;i<nCol;i++){
   const fx=((i+.5)/nCol-.5)*(ux-3.6)
   for(let s of duo){
    if((i*3+(s>0?1:0)+cfg.seed)%4===0)continue
    const fz=s*(uHz*.64-((i%2)*.82))
    if(abs(fz)>uHz-.85||abs(fz)<(rd>=17.5?2.45:1.15)||blocked(fx,fz,1.35,1.35,.45))continue
    const fh=.78+((i+cfg.seed)%3)*.12
    B(fx,fz,deckY,1.26,1.26,fh,colEquip,cornice)
    B(fx,fz,deckY+fh,.96,.96,.30,colEquipCap,roof)
    B(fx,fz,deckY+fh+.30,.72,.72,.08,colVentDark,screenWall)
    reserveRoof(fx,fz,1.3,1.3)
   }
  }

  const nSt=clamp(floor(ux/12),4,8)
  for(let i=0;i<nSt;i++){
   const sx=((i+.5)/nSt-.5)*(ux-5.5)
   const sz=((i+cfg.seed)%2?1:-1)*(rd>=17.5?2.55:1.85)
   if(abs(sz)>uHz-.6||blocked(sx,sz,.65,.65,.35))continue
   const sh=1.22+(i%2)*.24
   B(sx,sz,deckY,.42,.42,sh,colEquip,cornice)
   B(sx,sz,deckY+sh,.50,.50,.08,colVentDark,roof)
   reserveRoof(sx,sz,.55,.55)
  }
 }

 // 分支一：短附楼（706 / 705 / 704）— 西头两条巨型白色大悬挑 + 黑石挑空竖柱 + 竖向分格节奏

 if(cfg.isShort){
  const stepCant=min(cfg.stepCant||0,cant*.35)
  const yPiloti=baseH+3*F
  const lowW=W-cant-.20,lowX=cant*.5-.10,lowD=D-.96
  const yBand1=yPiloti,hBand1=1.82
  const yBand2=yPiloti+5.12,hBand2=1.88
  const hCrown=1.12,yCrown=roofY-hCrown

  B(lowX,0,0,lowW+.16,lowD+.22,baseH,colBlackStone,stone)
  B(lowX,0,baseH,lowW,lowD,2*F,colBlackStone,stone)
  B(lowX,0,baseH+2*F,lowW-.06,lowD-.06,F,colCharcoal,stone)

  const pilX=-hw+stepCant+.92
  for(let zf of [-.42,-.14,.14,.42]){
   const pz=zf*D
   B(pilX,pz,0,.90,.96,.44,colPlinth,stone)
   B(pilX,pz,.44,.72,.80,yPiloti-.76,colBlackStone,stone)
   B(pilX,pz,yPiloti-.32,.86,.92,.32,colCharcoal,cornice)
   const beamLen=max(.4,(-hw+cant)-pilX)
   B(pilX+beamLen*.5,pz,yPiloti-.56,beamLen,.46,.42,colCharcoal,0)
  }
  cantileverSoffit(-hw+stepCant,cant-stepCant,D,yPiloti,3)
  if(stepCant>.2)cantileverSoffit(-hw,stepCant,D,yBand2,2)

  at(-hw+cant,0,-H,()=>{
   B(0,.08,baseH,D-2.2,.12,2*F-.35,colSashDark,curtain,.48)
   B(0,.10,baseH+F-.15,D-1.6,.18,.34,colCharcoal,cornice)
   B(0,.08,baseH+2*F+.35,D-2.0,.12,F-.75,colCurtain,curtain,.36)
   for(let zf of [-.34,0,.34])B(zf*(D-2.2),.12,baseH,.22,.20,3*F-.30,colCharcoal,0)
  })

  const nBays=cfg.bays||5,baySpan=lowW-1.6,bayW=baySpan/nBays
  for(let s of duo){
   at(lowX,s*(lowD*.5),s>0?0:PI,()=>{
    for(let i=0;i<=nBays;i++){
     const px=-baySpan*.5+i*bayW
     B(px,.20,0,.64,.42,yPiloti,i===0||i===nBays?colCharcoal:colBlackStone,stone)
    }
    for(let i=0;i<nBays;i++){
     const bx=-baySpan*.5+(i+.5)*bayW
     const isStair=(s>0&&i===nBays-1)||(s<0&&i===0)
     if(isStair){
      B(bx,.08,baseH+.20,bayW-.86,.14,3*F-.45,colCurtain,curtain,.62)
      for(let f=1;f<3;f++)B(bx,.16,baseH+f*F-.14,bayW-.78,.18,.26,colFrameMid,cornice)
     }else{
      for(let f=0;f<3;f++){
       const fy=baseH+f*F
       B(bx,.07,fy+.72,bayW-.92,.12,F-1.18,f===2?colCurtain:colSashDark,f===2?curtain:sash,glow(i,f,s>0?3:4))
       B(bx,.15,fy+.48,bayW-.78,.26,.22,colCharcoal,cornice)
       if(f===1&&(i+cfg.seed)%2===0)B(bx+bayW*.24,.15,fy+.76,1.12,.20,1.08,colVentDark,screenWall)
      }
     }
    }
    B(-s*bayW*.5,.22,baseH+3.15,bayW-.68,.44,.22,colFrameMid,cornice)
   })
  }

  const t1W=W-stepCant,t1X=stepCant*.5
  B(t1X,0,yBand1,t1W-.54,D-.96,yBand2-yBand1,colCoreDark,0)
  B(0,0,yBand2,W-.54,D-.96,roofY-yBand2,colCoreDark,0)

  ribbonBand(t1X,t1W,D,yBand1,hBand1,colAlu,true)
  const g1Y=yBand1+hBand1,g1H=yBand2-.08-g1Y
  ribbonBand(0,W,D,yBand2,hBand2,colAlu,true)
  const g2Y=yBand2+hBand2,g2H=yCrown-.08-g2Y
  ribbonBand(0,W,D,yCrown,hCrown,colAluSoft,true)

  const uSegs=max(4,nBays)
  for(let s of duo){
   at(0,s*(hd-.36),s>0?0:PI,()=>{
    curtainStrip(s*t1X,t1W-1.2,0,g1Y,g1H,uSegs,s,4,colCurtain)
    B(s*t1X,.05,g1Y+g1H*.50,t1W-1.1,.16,.24,colCharcoal,0)
    curtainStrip(0,W-1.2,0,g2Y,g2H,uSegs,s,5,colCurtainHi)
   })
  }

  endGlassBand(-hw+stepCant,-1,D,g1Y,g1H,4,colCurtainHi)
  endGlassBand(-hw,-1,D,g2Y,g2H,5,colCurtainHi)
  endGlassBand(hw,1,D,g1Y,g1H,4,colCurtain)
  endGlassBand(hw,1,D,g2Y,g2H,5,colCurtainHi)
  at(hw-.20,0,H,()=>{
   for(let u of duo)B(u*(hd-.92),.10,baseH,1.76,.18,yPiloti-baseH,colEndStone,stone)
   for(let f=0;f<3;f++){
    const fy=baseH+f*F
    B(0,.06,fy+.75,D-4.2,.10,F-1.25,f===0?colSashDark:colCurtain,f===0?sash:curtain,glow(f,8,2))
    B(0,.10,fy+.45,D-3.6,.18,.26,colCharcoal,cornice)
   }
  })

  parapetRing(W,D,roofY)
  roofEquipment(W,D,roofY)
  return
 }

 // 分支二：东西向主楼（703 / 702 / 701 / 700）— 6层，西头5-6层白色铝板横带悬挑4米

 const midY=baseH+4*F
 const lowW=W-cant-.20,lowX=cant*.5-.10,lowD=D-.96

 B(0,0,midY,W-.54,D-.96,roofY-midY,colCoreDark,0)
 cantileverSoffit(-hw,cant,D,midY,D>=17?3:2)

 // 2. 高层5-6层白色铝板反复横带（700南翼白条最宽，701北翼最纤细，703/702厚重分明）
 const b5=no===700?1.46:no===703?1.18:no===702?1.08:.86
 const b6=no===700?1.52:no===703?1.32:no===702?1.22:.96
 const bTop=no===700?1.22:no===703?1.10:no===702?1.02:.88
 ribbonBand(0,W,D,midY,b5,colAlu,true)
 ribbonBand(0,W,D,midY+F,b6,colAlu,true)
 ribbonBand(0,W,D,roofY-bTop,bTop,colAluSoft,true)

 const g5Y=midY+b5,g5H=midY+F-.08-g5Y
 const g6Y=midY+F+b6,g6H=roofY-bTop-.08-g6Y
 const topSegs=clamp(round(W/15),5,7)
 for(let s of duo){
  at(0,s*(hd-.36),s>0?0:PI,()=>{
   curtainStrip(0,W-1.2,0,g5Y,g5H,topSegs,s,4,colCurtain)
   curtainStrip(0,W-1.2,0,g6Y,g6H,topSegs,s,5,colCurtainHi)
  })
 }
 endGlassBand(-hw,-1,D,g5Y,g5H,4,colCurtainHi)
 endGlassBand(-hw,-1,D,g6Y,g6H,5,colCurtainHi)
 endGlassBand(hw,1,D,g5Y,g5H,4,colCurtain)
 endGlassBand(hw,1,D,g6Y,g6H,5,colCurtainHi)

 // 3. 底层1-4层主体（按700 / 701 / 702 / 703真实立面体量差异分别构造，原点对齐lowX）
 if(no===700){
  const g1Top=baseH+F
  B(lowX,0,0,lowW-.40,D-1.10,baseH,colPlinth,stone)
  B(lowX,0,baseH,lowW-1.40,D-3.40,F,colCoreDark,0)
  B(lowX,0,g1Top,lowW,lowD,3*F,colCoreDark,0)

  const nCols=max(8,round(lowW/8.8))
  for(let s of duo){
   at(lowX,s*(hd-.58),s>0?0:PI,()=>{
    for(let i=0;i<=nCols;i++){
     const px=-(lowW-1.4)*.5+i*((lowW-1.4)/nCols)
     B(px,0,baseH,.76,.82,F,colEndStone,stone)
    }
    curtainStrip(0,lowW-3.0,-1.03,baseH+.12,F-.32,6,s,0,colSashDark)
   })
  }
  const lowBandH=1.44
  for(let f=1;f<4;f++){
   const fy=baseH+f*F
   ribbonBand(lowX+.08,lowW+.16,D,fy,lowBandH,colAlu,true)
   const gy=fy+lowBandH,gh=F-.08-lowBandH
   for(let s of duo){
    at(lowX,s*(hd-.36),s>0?0:PI,()=>{
     curtainStrip(0,lowW-1.2,0,gy,gh,6,s,f,colCurtain)
    })
   }
  }
 }else if(no===701){
  B(lowX,0,0,lowW+.16,lowD+.22,baseH,colPlinth,stone)
  B(lowX,0,baseH,lowW,lowD,4*F,colBrickDark,stone)
  const slimB=.82
  for(let f=1;f<4;f++){
   const fy=baseH+f*F
   ribbonBand(lowX+.08,lowW+.16,D-.12,fy,slimB,colAluSoft,true)
  }
  const nSegs=6
  for(let s of duo){
   at(lowX,s*(lowD*.5),s>0?0:PI,()=>{
    curtainStrip(0,lowW-2.4,.08,baseH+.68,F-1.08,nSegs,s,0,colSashDark)
    for(let f=1;f<4;f++){
     const fy=baseH+f*F
     curtainStrip(0,lowW-1.6,.12,fy+slimB,F-.08-slimB,nSegs,s,f,colCurtain)
    }
    const nPiers=8
    for(let i=0;i<=nPiers;i++){
     const px=-(lowW-1.6)*.5+i*((lowW-1.6)/nPiers)
     B(px,.20,baseH,.34,.32,4*F,colCharcoal,0)
    }
    for(let i=0;i<5;i++){
     const ax=-(lowW*.38)+i*(lowW*.19)
     B(ax,.24,baseH+.08,1.10,.40,.54,colEquip,condenser)
    }
   })
  }
 }else if(no===702){
  B(lowX,0,0,lowW+.16,lowD+.22,baseH,colPlinth,stone)
  B(lowX,0,baseH,lowW,lowD,2*F,colBrickDark,fired)
  B(lowX,0,baseH+2*F,lowW,lowD,2*F,colBrickMid,stone)

  for(let f=1;f<4;f++){
   B(lowX+.08,0,baseH+f*F-.06,lowW+.16,D-.34,f>=2?.40:.28,f>=2?colAluSoft:colFrameMid,cornice)
  }
  const nSegs=5
  for(let s of duo){
   at(lowX,s*(lowD*.5),s>0?0:PI,()=>{
    const span=lowW-2.2,step=span/nSegs
    for(let f=0;f<4;f++){
     const fy=baseH+f*F,wh=f===0?1.65:1.58,wy=fy+(f===0?.92:1.05)
     for(let i=0;i<nSegs;i++){
      const wx=-span*.5+(i+.5)*step
      B(wx,.06,wy,step-.34,.10,wh,f>=2?colCurtain:colSashDark,sash,glow(i,f,s>0?5:6))
     }
    }
    for(let i=0;i<=nSegs;i++){
     const px=-span*.5+i*step
     B(px,.13,baseH,.38,.22,4*F,colCharcoal,0)
    }
    const acc=s<0?[[-.34,2,3.4],[-.08,3,3.8],[.20,2,3.6],[.38,3,3.2]]:[[-.26,3,3.4],[.06,2,3.8],[.32,3,3.2]]
    for(let [xf,fl,ww] of acc){
     const wy=baseH+fl*F+.88+(fl%2?.12:-.08)
     jumpingWindow(xf*(lowW-6),wy,ww,1.72,glow(fl,round(xf*10),s>0?1:2))
    }
    for(let i=0;i<5;i++){
     const ax=-(lowW*.36)+i*(lowW*.18)
     B(ax,.24,baseH+F+.24,1.12,.40,.68,colEquip,condenser)
     if(i%2===0)B(ax,.24,baseH+2*F+.36,1.12,.40,.64,colEquip,condenser)
    }
   })
  }
 }else{
  B(lowX,0,0,lowW+.16,lowD+.22,baseH,colPlinth,stone)
  B(lowX,0,baseH,lowW,lowD,2*F,colBrickDark,fired)
  B(lowX,0,baseH+2*F,lowW,lowD,2*F,colBrickMid,fired)

  for(let f=1;f<4;f++){
   B(lowX+.06,0,baseH+f*F-.08,lowW+.12,D-.52,.26,f===2?colAluSoft:colFrameMid,cornice)
  }

  const nSegs=6
  for(let s of duo){
   at(lowX,s*(lowD*.5),s>0?0:PI,()=>{
    const span=lowW-2.2,step=span/nSegs
    const enIdx=s>0?4:1
    for(let f=0;f<4;f++){
     const fy=baseH+f*F,wy=fy+(f===0?.96:1.12),wh=f===0?1.52:1.34
     for(let i=0;i<nSegs;i++){
      if(f===0&&i===enIdx)continue
      const wx=-span*.5+(i+.5)*step
      B(wx,.06,wy,step-.42,.10,wh,colSashDark,sash,glow(i,f,s>0?2:1))
     }
    }
    for(let i=0;i<=nSegs;i++){
     const px=-span*.5+i*step
     B(px,.10,baseH,.34,.18,4*F,colCharcoal,0)
    }
    const enX=-span*.5+(enIdx+.5)*step
    B(enX,.07,baseH,4.4,.12,3.15,colCurtain,curtain,.72)
    B(enX,.23,baseH+3.18,5.4,.42,.20,colAluSoft,cornice)
    B(enX,.23,0,5.2,.42,baseH,colEndStone,stone)

    const jumps=s<0
     ?[[-.41,2,3.4,0],[-.30,3,4.2,.14],[-.16,1,3.2,-.08],[-.04,2,4.4,.12],[.10,3,3.6,-.10],[.21,1,3.8,.08],[.31,2,4.0,-.06],[.42,3,3.2,.10]]
     :[[-.38,2,3.6,.08],[-.20,3,4.0,-.08],[-.05,1,3.4,.10],[.12,2,4.2,-.06],[.26,3,3.6,.12],[.40,2,3.2,-.08]]
    for(let [xf,fl,ww,dy] of jumps){
     const wy=baseH+fl*F+.94+dy
     jumpingWindow(xf*(lowW-7),wy,ww,1.62,glow(fl,round(xf*20),s>0?9:3))
    }

    const acCols=s<0?[-.43,-.34,-.23,-.11,.02,.15,.27,.37]:[-.36,-.22,-.07,.08,.22,.35]
    for(let idx=0;idx<acCols.length;idx++){
     const ax=acCols[idx]*(lowW-6)
     for(let fl of (idx%2===0?[1,2,3]:[1,2])){
      let clash=false
      for(let [xf,jf,ww] of jumps){
       if(jf===fl&&abs(ax-xf*(lowW-7))<ww*.5+1.1){clash=true;break}
      }
      if(!clash)B(ax,.24,baseH+fl*F+.20,1.12,.40,.66,colEquip,condenser)
     }
    }
   })
  }
 }

 at(-hw+cant,0,-H,()=>{
  const ew=lowD-1.6
  if(no===700){
   for(let zf of [-.34,0,.34])B(zf*(D-2.2),-.24,baseH,.76,.80,F,colEndStone,stone)
   B(0,-.62,baseH+.12,D-4.2,.12,F-.32,colSashDark,curtain,glow(0,3,7))
   for(let f=1;f<4;f++)B(0,.07,baseH+f*F+1.44,ew,.12,F-1.52,colCurtain,curtain,glow(f,3,7))
  }else if(no===701){
   B(0,.07,baseH+.68,ew,.12,F-1.08,colSashDark,curtain,glow(0,3,7))
   for(let f=1;f<4;f++)B(0,.07,baseH+f*F+.82,ew,.12,F-.90,colCurtain,curtain,glow(f,3,7))
  }else{
   for(let f=0;f<4;f++){
    const fy=baseH+f*F
    B(0,.07,fy+(f===0?.96:1.08),ew,.12,f===0?1.72:1.42,f===0?colCurtain:colSashDark,f===0?curtain:sash,glow(f,3,7))
   }
  }
 })

 at(hw-.20,0,H,()=>{
  const cheekW=no===700?2.2:1.85
  const midSpan=D-cheekW*2-.40
  if(no===700){
   for(let u of duo)B(u*(hd-cheekW*.5-.06),.10,baseH,cheekW,.18,F,colEndStone,stone)
   B(0,.06,baseH+.12,midSpan,.10,F-.32,colSashDark,curtain,glow(0,9,1))
   for(let f=1;f<4;f++){
    const fy=baseH+f*F
    B(0,.06,fy+1.44,D-1.2,.10,F-1.52,colCurtain,curtain,glow(f,9,1))
   }
  }else{
   for(let u of duo)B(u*(hd-cheekW*.5-.06),.10,baseH,cheekW,.18,midY-baseH,colEndStone,stone)
   for(let f=0;f<4;f++){
    const fy=baseH+f*F
    B(0,.06,fy+.82,midSpan,.10,f===0?2.55:1.78,f===0?colCurtain:colSashDark,f===0?curtain:sash,glow(f,9,2))
    if(f>0)B(0,.10,fy+.38,midSpan+.32,.18,.30,colFrameMid,cornice)
   }
  }
  B(0,.10,0,midSpan*.62,.18,baseH,colEndStone,stone)
 })

 parapetRing(W,D,roofY)
 roofEquipment(W,D,roofY)
}

// 701—703 的折返短边、门厅与外露的楼梯间。
function scienceReturn(no,w,d){
 const h=no===703?22.773:no===702?22.434:22.097,hw=w*.5,hd=d*.5
 const light=0xe1e5e3,deep=0x454f55,alu=0xbacad1
 cover(0,0,w,d)
 B(0,0,.053,w-.188,d-.147,h-.052,deep,stone)
 for(let s of duo)at(s*hw,0,s*H,()=>{
  B(0,.023,.59,d-.431,.197,h-.77,0x2f5362,curtain,.628)
  for(let i=0;i<6;i++){
   const y=i*h/6
   B(0,.171,y,d-.124,.235,i>=4?.89:.443,i>=4?light:0x687780,6)
  }
  for(let i of [-1,1])B(i*(hd-1.372),.263,0,.646,.693,h+1.032,light,stone)
  B(0,.185,3.517,7.764,.92,.323,alu,6)
 })
 if(no!==701){
  B(0,hd,.311,w-.381,.272,h+.841,0x5f7077,stone)
  B(.12,hd+.264,.439,w-3.346,.48,h+.137,0x284e5e,curtain,.565)
  for(let i=0;i<6;i++)B(0,hd+.546,i*3.718,w-1.479,.236,.372,0x546170,6)
  for(let i of duo)B(i*(hw-1.537),hd+.298,.026,1.397,1.16,h+1.456,i<0?light:alu,stone)
 }
 terrace(w-.146,d-.154,h,alu,0x7d878c)
 B(-.43,.24,h+.244,w*.833,d*.412,1.73,light,stone)
 B(-.43,.24,h+1.963,w*.844,d*.422,.158,alu,roof)
}
// 901 周边按 157.2 秒航拍和 2019 年校方反向航拍校准。灰楼以西的
// 蓝屋面隔着一块浅灰色硬地，北边另有一条窄蓝顶，不把三片并成一栋。
function silkYard(){
 const saved=seed
 // 北排靠近蚕学楼。把蓝屋面作为无编号的小附房，层数和门窗仅作示意。
 const annex=(x,z,a,w,d,h,c,side)=>{
  at(x,z,a,()=>{
   cover(0,0,w+.26,d+.26)
   B(0,0,.012,w,d,h,0x525c61,stone)
   B(0,0,.083,w+.157,d+.169,.423,0x797e79,stone)
   B(0,0,h-.12,w+.489,d+.474,.216,0x394549,6)
   B(0,0,h+.096,w+.381,d+.39,.151,c,roof)
   const len=side===0?w:d
   for(let s of duo){
    B(s*(w/2+.069),0,h+.237,.134,d+.42,.097,0x98b8bf,6)
    B(0,s*(d/2+.111),h+.18,w+.348,.153,.151,0x8dafb9,6)
   }
   lineOf(9,w-.107,(u,p,i)=>B(u,0,h+.244,.063,d+.185,.058,i%3?0x6c9eb2:0x8cbac3,6))
   at(0,0,side,()=>{
    const edge=(side===0?d:w)*.5
    lineOf(side===0?3:4,len-.186,(u,p,i)=>{
     B(u-p*.5,edge+.037,.372,.156,.163,h-.409,0x697275,stone)
     if(i===1){
      B(u,edge+.038,.092,p-.396,.174,2.775,0x3b4950,screenWall)
      B(u,edge+.129,.098,.095,.043,2.772,0x7e898b,6)
      B(u,edge+.257,2.952,p-.125,.837,.135,0x9eafb0,cornice)
     }else B(u,edge+.046,1.874,p-.786,.151,.864,0x344854,sash,.31+i*.117)
    })
    B(0,edge+.362,.022,len-.218,.957,.117,0xb3b9b4,stone)
   })
  })
 }
 annex(-266.274,-209.481,.241,9.381,12.452,4.472,0x5794ad,H)
 annex(-260.866,-222.778,.234,11.473,3.531,3.293,0x6896a4,0)
 // 912 的北面有一段车道和一行长树冠，夹在灰楼南山墙与高楼底层之间。
 for(const [x,z,h,t]of [[-277.857,-203.811,9.71,.27],[-272.234,-201.72,10.28,.36],[-245.019,-202.174,10.46,.71],[-240.582,-209.151,11.63,.31],[-241.839,-216.019,10.983,.55],[-244.196,-222.786,9.023,.42],[-249.174,-222.418,8.425,.62],[-273.684,-218.389,10.607,.29]]){
  tree(x,z,h,t)
 }
 at(-239.583,-214.84,.218,()=>{
  B(0,0,.023,1.321,17.163,.177,0x999e91,stone)
  hedge(-.01,-8.239,-.01,8.212,.918,1.125,0x577a3a)
 })
 // 生化楼西面的树行与道路平行，白边垂直折入车位。靠楼几条入口留空。
 for(let [x,z,count]of [[-224.133,-227.438,4],[-224.317,-194.146,5],[-205.264,-243.167,3],[-202.897,-213.731,4],[-198.926,-182.758,3],[-193.177,-213.87,3]]){
  for(let k=0;k<count;k++){
   tree(x+.662*cos(k*1.733),z+k*6.235,9.331+1.241*sin((z+k)*1.879),.297+k*.088)
  }
 }
 seed=saved
}

// 西侧小楼。902 的斜切山墙以逐层错位的砌块表示。
function silkResearch(no){
 const base=0x41494f,clad=0x555b5e,rail=0xd1cec6,win=0x2c4653,equipment=0xe1e5df
 if(no===901){
  // 主屋面按 4K 航拍的深色长方形和浅檐，开间、门扇和雨篷按院坪方向估排。
  const w=8.287,d=16.63,l=d*.5,r=w*.5,eave=7.428
  const top=0x656861,frame=0x858d8c,ink=0x3d464a,cap=0xc6cac5
  cover(0,0,w,d)
  B(0,0,.011,w,d,eave,0x4e5554,stone)
  B(0,0,.046,w+.179,d+.171,.455,0x737977,stone)
  B(0,0,eave-.027,w+.055,d+.066,.195,top,roof)
  for(let s of duo){
   B(0,s*(l-.118),eave+.163,w+.062,.269,.318,s>0?cap:0x8d9390,stone)
   B(s*(r-.103),0,eave+.153,.246,d-.439,.292,s<0?cap:0x888f8b,6)
   B(s*(r-.053),0,eave+.422,.281,d-.448,.076,0xb3bab6,cornice)
   B(0,s*l,eave+.441,w+.175,.363,.079,0xc2c5c0,cornice)
  }
  for(let k=-2;k<=2;k++)B(0,k*3.151,eave+.177,w-.529,.071,.033,0x747775,6)
  // 从 912 回望，山墙中间是整片灰色，浅色檐线和层线止于转角。
  for(let s of duo)at(s*r,0,s*H,()=>{
   const front=s<0
   B(0,.089,.075,d-.064,.193,.394,0x787d78,stone)
   for(let j=0;j<2;j++){
    const y=j*3.574
    B(0,.046,y+1.166,d-.157,.126,1.715,ink,stone)
    B(0,.131,y+3.168,d+.036,.32,.257,front?cap:frame,cornice)
    B(0,.114,y+3.419,d+.015,.269,.103,0x9ea29f,6)
    lineOf(4,d-.107,(x,q,i)=>{
     B(x-q*.491,.097,y+.47,.173,.232,2.687,0x646d69,6)
     if(front&&j===0&&i===2){
      B(x,.094,.099,3.127,.252,2.825,0x76807f,screenWall)
      B(x,.244,.103,.084,.106,2.831,0x353f40,6)
      for(let v of duo){
       B(x+v*1.562,.126,.071,.153,.402,2.969,0x8b908b,stone)
       B(x+v*.156,.331,.914,.063,.11,.607,0xced4c9,6)
      }
      B(x,.58,2.996,3.652,1.461,.153,0x8a938e,6)
      B(x,.728,.022,3.724,1.612,.143,0xb4b8b2,stone)
      B(x,1.592,.012,3.829,.363,.081,0xa4a7a2,stone)
     }else{
      const u=front?2.789:2.243
      B(x,.118,y+1.633,u+.224,.18,1.067,frame,6)
      B(x,.179,y+1.715,u,.103,.899,win,sash,.257+((i*3+j)%5)*.104)
      B(x,.173,y+1.572,u+.313,.292,.079,0x969e99,stone)
     }
    })
   }
   for(let k of duo){
    const x=k*(l-.226)
    B(x,.197,.226,.129,.148,7.266,0x858c8b,6)
    for(let y of [.935,3.464,6.618])B(x,.203,y,.187,.196,.102,ink,6)
   }
  })
  return
 }

 const d=8.79
 cover(.782,0,36.013,d)
 B(.791,0,0,36.033,d,11.16,base,stone)
 for(let i=-3;i<=3;i++){
  let w=2.108-.522*abs(i)
  B(-17.217-w*.5,i*d/7,.157,w,d/7+.011,11.11+i*.012,clad,stone)
  B(-17.232-w*.5,i*d/7,11.227+i*.012,w+.199,d/7+.069,.411,0x899394,6)
 }
 for(let s of duo)at(0,s*d/2,s>0?0:PI,()=>{
  for(let j=0;j<3;j++)for(let k=0;k<6;k++){
   let x=.8*s+(k-2.5)*5.844
   if(j===0&&k===3){
    B(x,.098,.071,3.533,.237,2.972,win,curtain,.48)
    B(x,.482,3.138,4.662,1.237,.234,rail,cornice)
   }else B(x,.065,j*3.67+1.602,k%3===1?3.716:2.738,.153,k%3===1?1.284:1.043,win,sash,(k+j)%6/6)
  }
  for(let x of [-12.76,-.48,10.15])B(s*x,.18,.054,.207,.254,11.13,0x7f888b,6)
 })
 // 东面一端在树后露出一道白色长屋面，与相邻两座设备密集的屋顶区分开。
 B(.716,0,11.142,36.015,d+.042,.231,0xcbcbc5,roof)
 for(let u of duo){
  B(.766,u*(d*.5-.132),11.364,36.187,.328,.478,0x727872,stone)
  B(.758,u*(d*.5-.129),11.831,36.266,.394,.118,0x9ea4a2,6)
  B(.753,u*3.327,11.367,35.351,.614,.066,0x8d8d89,roof)
 }
 B(18.686,0,11.365,.347,d-.51,.584,0x7b8280,stone)
 for(let j=0;j<8;j++)B(-15.715+j*4.51,0,11.363,.102,6.075,.042,0xabadab,6)
 B(-15.079,.057,11.363,4.661,5.419,.797,0x727a7e,stone)
 B(-15.063,.061,12.151,4.782,5.593,.227,0xd7d9d4,roof)
 at(18.794,0,H,()=>{
  B(.98,.085,.03,3.112,.217,3.287,0x3a4e56,curtain,.417)
  B(.974,.781,3.311,4.371,1.971,.224,rail,cornice)
  B(.982,.919,0,4.413,2.025,.195,0xb5b4aa,stone)
  for(let p of duo)B(.971+p*1.815,.145,.116,.239,.469,3.221,0x8e999c,6)
  for(let j=1;j<=2;j++)B(.929,.064,j*3.603+1.601,4.583,.173,1.082,win,sash,.434+j*.062)
 })
}

// 独墅湖一期文科艺术楼北面一组（606、605、607）体量与立面
function northLiberal(no){
 const id=+no
 const brickDark=0x4b5057,brickMid=0x565c64,brickDeep=0x3a3f46,plinthCol=0x3f444a
 const whiteWall=0xedeae1,whiteTrim=0xf4f1e8,whiteHi=0xfaf8f2,slabCol=0x8c9197
 const frameDark=0x363c43,roofDeck=0x898e93,copingCol=0xc8cbc7
 const redBrick=0x823f34,redEave=0x76322d,redShadow=0x5e2724,redCap=0x8d4841
 const winDark=0x324756,winBlue=0x3d596b,aluCol=0xd0d4d2,louverCol=0x4a535b
 const mechWall=0x6b7178,mechBase=0x4c5258,mechCap=0xb8bdc0,mechUnit=0xd6d9d6

 const lit=(i,j,s=0)=>((i*11+j*17+s*7+5)%19)/19

 function roofRoom(x,z,y,w,d,h,louverSide=1){
  B(x,z,y,w,d,.34,mechBase,stone)
  B(x,z,y+.34,w-.08,d-.08,h-.48,mechWall,stone)
  B(x,z,y+h-.14,w+.24,d+.24,.14,mechCap,roof)
  B(x,z+louverSide*(d*.5-.01),y+.62,w*.56,.14,h*.48,louverCol,screenWall)
  B(x+w*.5-.01,z,y+.22,.14,min(1.6,d*.34),min(2.0,h-.45),frameDark,stone)
 }

 function roofUnit(x,z,y,w=1.55,d=1.25,h=1.02){
  B(x,z,y,w,d,h,mechUnit,condenser)
  B(x,z,y+h,w*.76,d*.76,.08,louverCol,roof)
 }

 if(id===606){
  const W=83,D=16,hx=W*.5,hz=D*.5
  const ys=[.55,4.45,8.15,11.85,15.55],fh=[3.90,3.70,3.70,3.70,3.70]
  cover(0,0,W,D)

  B(0,0,0,W+.24,D+.24,.55,plinthCol,stone)
  B(0,0,.55,W-.60,D-.60,18.75,brickDeep,fired)
  B(0,0,19.30,W-.80,D-.80,.16,roofDeck,roof)
  for(let s of duo){
   B(0,s*(hz-.18),19.25,W+.16,.44,.77,brickDark,fired)
   B(0,s*(hz-.16),20.02,W+.44,.60,.13,copingCol,roof)
   B(0,s*(hz+.06),19.04,W+.36,.32,.21,slabCol,cornice)
   B(s*(hx-.18),0,19.25,.44,D-.88,.77,brickDark,fired)
   B(s*(hx-.16),0,20.02,.60,D-.76,.13,copingCol,roof)
   B(s*(hx+.06),0,19.04,.32,D+.20,.21,slabCol,cornice)
  }

  for(let s of duo)B(s*(hx-1.0),hz-.14,.55,2.0,.28,18.70,brickDark,fired)
  for(let j=0;j<5;j++){
   let sy=ys[j]+fh[j]-.88
   B(0,hz-.15,sy,W-.40,.26,.88,brickMid,fired)
   B(0,hz+.04,sy-.08,W-.10,.14,.11,slabCol,cornice)
  }

  const sWestBays=[-35.4,-27.2,-19.0,-10.8,-2.6]
  for(let px of [-31.3,-23.1,-14.9,-6.7,1.5])B(px,hz-.14,.55,1.80,.30,18.70,brickDark,fired)
  for(let bi=0;bi<sWestBays.length;bi++){
   let bx=sWestBays[bi]
   for(let j=0;j<5;j++){
    let winH=fh[j]-1.02
    B(bx,hz-.21,ys[j]+.12,6.32,.14,winH,j===0?winDark:winBlue,j===0?curtain:sash,lit(bi,j,1))
    if(j>0)B(bx,hz+.02,ys[j]+.04,6.42,.24,.12,whiteTrim,cornice)
   }
   for(let m=0;m<7;m++){
    let mx=bx-3.06+m*1.02
    B(mx,hz+.02,4.45,.13,.26,14.62,whiteTrim)
   }
   for(let s of duo)B(bx+s*3.08,hz+.02,.55,.15,.24,3.02,whiteTrim)
  }
  B(-19.0,hz+.26,3.44,4.80,.56,.22,slabCol,cornice)
  B(-19.0,hz+.26,3.66,4.88,.58,.08,copingCol,roof)
  for(let s of duo)B(-19.0+s*1.55,hz+.04,.55,.16,.24,2.89,aluCol)
  B(-19.0,hz+.24,0,4.20,.54,.36,0xc5c1b7,stone)

  const frameXs=[3.0,6.9,10.8,14.7,18.6]
  for(let fx of frameXs){
   B(fx,hz+.13,.55,.42,.86,18.88,whiteTrim,cornice)
   B(fx,hz+.54,.55,.46,.08,18.92,whiteHi)
  }
  B(10.8,hz+.15,19.06,16.06,.78,.36,whiteTrim,cornice)
  B(10.8,hz+.15,4.20,16.06,.78,.30,whiteTrim,cornice)
  for(let j=2;j<5;j++)B(10.8,hz+.22,ys[j]-.14,15.60,.52,.20,whiteTrim,cornice)
  for(let k=0;k<4;k++){
   let cx=4.95+k*3.90
   for(let j=0;j<5;j++){
    B(cx,hz-.21,ys[j]+.12,3.42,.14,fh[j]-1.02,winBlue,curtain,lit(k+5,j,2))
   }
   for(let s of duo)B(cx+s*.88,hz+.04,4.50,.12,.26,14.54,whiteTrim)
  }
  B(10.8,hz+.27,3.88,7.40,.58,.24,whiteTrim,cornice)
  B(10.8,hz+.27,4.12,7.48,.60,.08,copingCol,roof)
  for(let s of duo)B(10.8+s*2.15,hz+.04,.55,.16,.26,3.33,aluCol)
  B(10.8,hz+.26,0,7.20,.56,.34,0xc8c4ba,stone)
  B(10.8,hz+.42,0,7.40,.24,.18,0xbcb8ae,stone)

  for(let px of [20.4,29.5,38.6])B(px,hz-.14,.55,1.80,.30,18.70,brickDark,fired)
  for(let bi=0;bi<2;bi++){
   let bx=bi===0?24.95:34.05
   for(let j=0;j<5;j++){
    B(bx,hz-.21,ys[j]+.12,7.22,.14,fh[j]-1.02,j===0?winDark:winBlue,sash,lit(bi+10,j,3))
    if(j>0)B(bx,hz+.02,ys[j]+.04,7.32,.24,.12,whiteTrim,cornice)
   }
   for(let m=0;m<6;m++){
    let mx=bx-3.25+m*1.30
    B(mx,hz+.02,4.45,.13,.26,14.62,whiteTrim)
   }
   for(let s of duo)B(bx+s*3.45,hz+.02,.55,.15,.24,3.02,whiteTrim)
  }

  for(let s of duo)B(s*(hx-1.0),-hz+.14,.55,2.0,.28,18.70,brickDark,fired)
  for(let j=0;j<5;j++){
   let sy=ys[j]+fh[j]-.88
   B(0,-hz+.15,sy,W-.40,.26,.88,brickMid,fired)
   B(0,-hz-.04,sy-.08,W-.10,.14,.11,slabCol,cornice)
  }
  for(let i=0;i<8;i++)B(-30.45+i*8.70,-hz+.14,.55,1.86,.30,18.70,brickDark,fired)
  for(let i=0;i<9;i++){
   let bx=-34.80+i*8.70
   for(let j=0;j<5;j++){
    B(bx,-hz+.21,ys[j]+.12,6.76,.14,fh[j]-1.02,winBlue,sash,lit(i,j,4))
    if(j>0)B(bx,-hz-.02,ys[j]+.04,6.84,.22,.12,whiteTrim,cornice)
   }
   for(let m=0;m<4;m++){
    if((i===2||i===6)&&(m===1||m===2))continue
    let mx=bx-2.70+m*1.80
    B(mx,-hz-.02,4.45,.13,.24,14.62,whiteTrim)
   }
  }
  for(let sx of [-17.4,17.4]){
   B(sx,-hz-.04,.55,2.04,.10,18.60,brickDeep,fired)
   for(let s of duo)B(sx+s*1.22,-hz-.18,.55,.46,.42,18.70,brickDark,fired)
   B(sx,-hz-.18,19.12,2.96,.48,.22,copingCol,cornice)
   for(let j=0;j<5;j++){
    B(sx,-hz-.16,ys[j]+.18,1.94,.14,fh[j]-.72,winDark,curtain,lit(sx>0?7:2,j,5))
    if(j>0)B(sx,-hz-.26,ys[j]-.14,2.04,.24,.24,whiteTrim,cornice)
   }
  }
  B(0,-hz-.26,3.55,5.60,.56,.22,slabCol,cornice)
  B(0,-hz-.26,3.77,5.68,.58,.08,copingCol,roof)
  for(let s of duo)B(s*1.85,-hz-.04,.55,.16,.24,3.00,aluCol)
  B(0,-hz-.24,0,5.20,.54,.34,0xc5c1b7,stone)

  for(let s of duo){
   B(s*(hx-.14),-s*5.80,.55,.28,4.40,18.70,brickDark,fired)
   B(s*(hx-.14),s*4.31,.55,.28,1.42,18.70,brickDark,fired)
   B(s*(hx-.14),s*7.29,.55,.28,1.42,18.70,brickDark,fired)
   for(let j=0;j<5;j++){
    let sy=ys[j]+fh[j]-.88
    B(s*(hx-.15),0,sy,.26,7.40,.88,brickMid,fired)
    B(s*(hx-.15),s*5.80,sy,.26,1.60,.88,brickMid,fired)
    B(s*(hx+.04),0,sy-.08,.14,D-.20,.11,slabCol,cornice)
    B(s*(hx-.21),0,ys[j]+.12,.14,6.80,fh[j]-1.02,winBlue,curtain,lit(j,s>0?1:0,6))
    B(s*(hx-.21),s*5.80,ys[j]+.24,.14,1.52,fh[j]-1.14,winDark,sash,lit(j,s>0?3:4,6))
    B(s*(hx+.02),s*5.80,ys[j]+.14,.22,1.72,.12,whiteTrim,cornice)
   }
   for(let m=0;m<5;m++)B(s*(hx+.02),-2.72+m*1.36,4.45,.24,.13,14.62,whiteTrim)
   for(let v of duo)B(s*(hx+.18),v*3.54,.55,.46,.26,18.70,whiteTrim,cornice)
  }

  roofRoom(-27.5,-1.6,19.46,7.4,5.4,2.45,1)
  for(let i=0;i<3;i++)roofUnit(-27.5+(i-1)*2.1,2.6,19.46,1.45,1.15,.92)
  roofRoom(-6.5,-1.2,19.46,9.6,6.4,2.85,1)
  for(let i=0;i<4;i++)roofUnit(-10.1+i*2.4,3.4,19.46,1.65,1.25,1.05)
  roofRoom(14.8,-1.4,19.46,8.4,5.8,2.55,-1)
  for(let i=0;i<3;i++)roofUnit(12.2+i*2.6,2.8,19.46,1.65,1.25,1.02)
  B(14.8,3.8,19.46,8.2,.18,1.35,louverCol,screenWall)
  roofRoom(33.2,-1.5,19.46,6.2,4.8,2.25,1)
  for(let i=0;i<2;i++)roofUnit(31.8+i*2.6,2.5,19.46,1.50,1.15,.92)
  for(let i=0;i<3;i++)roofUnit(-19.2+i*2.2,-2.2,19.46,1.40,1.10,.88)
  for(let i=0;i<3;i++)roofUnit(2.4+i*2.2,-2.4,19.46,1.45,1.10,.92)
  for(let vx of [-36.2,-15.5,6.8,25.5])B(vx,3.8,19.46,2.2,1.6,.56,mechWall,cornice)
  return
 }

 if(id===605){
  const W=55,D=13.6,hx=W*.5,hz=D*.5
  const ys=[.50,4.40,8.10,11.80,15.50],fh=[3.90,3.70,3.70,3.70,3.70]
  cover(0,0,W,D)

  B(-1.85,0,0,51.5,D+.22,.50,plinthCol,stone)
  B(25.65,0,0,3.90,D+.22,.50,0x553028,stone)
  B(-7.10,0,.50,40.20,D-.60,18.75,brickDeep,fired)
  B(18.40,-1.05,.50,10.80,10.90,18.75,brickDeep,stone)
  B(25.50,-3.65,.50,3.40,5.70,18.75,brickDark,fired)
  B(25.50,2.84,.50,3.40,7.28,20.62,redBrick,fired)
  B(25.65,3.00,21.12,3.96,7.86,.16,redCap,roof)

  B(-1.70,0,19.25,50.80,D-.80,.16,roofDeck,roof)
  B(25.50,-3.65,19.25,3.30,5.50,.16,roofDeck,roof)
  B(-7.25,hz-.18,19.20,40.50,.44,.76,brickDark,fired)
  B(-7.25,hz-.16,19.96,40.76,.60,.14,copingCol,roof)
  B(0,-hz+.18,19.20,W+.16,.44,.76,brickDark,fired)
  B(0,-hz+.16,19.96,W+.42,.60,.14,copingCol,roof)
  B(-hx+.18,0,19.20,.44,D-.88,.76,brickDark,fired)
  B(-hx+.16,0,19.96,.60,D-.74,.14,copingCol,roof)
  B(hx-.18,-3.65,19.20,.44,5.60,.76,brickDark,fired)
  B(hx-.16,-3.65,19.96,.60,5.76,.14,copingCol,roof)

  B(-26.60,hz-.14,.50,1.80,.28,18.70,brickDark,fired)
  for(let px of [-16.80,-6.80,3.20,12.35])B(px,hz-.14,.50,1.66,.30,18.70,brickDark,fired)
  for(let j=0;j<5;j++){
   let sy=ys[j]+fh[j]-.90
   B(-7.25,hz-.15,sy,40.50,.26,.90,brickMid,fired)
   B(-7.25,hz+.03,sy-.08,40.60,.14,.11,slabCol,cornice)
  }
  const bays605=[[-21.70,8.10,5],[-11.80,8.30,5],[-1.80,8.30,5],[7.80,7.50,4]]
  for(let bi=0;bi<bays605.length;bi++){
   let [bx,bw,panes]=bays605[bi]
   for(let j=0;j<5;j++){
    let wy=ys[j]+.16,wh=fh[j]-1.12
    B(bx,hz-.21,wy,bw-.12,.14,wh,j===0?winDark:winBlue,j===0?curtain:sash,lit(bi,j,2))
    B(bx,hz+.06,wy+wh-.02,bw+.18,.58,.18,frameDark,cornice)
    B(bx,hz+.06,wy-.16,bw+.18,.58,.18,frameDark,cornice)
    for(let s of duo)B(bx+s*(bw*.5+.02),hz+.04,wy,.18,.54,wh,frameDark)
    for(let p=1;p<panes;p++){
     let mx=bx-bw*.5+bw*p/panes
     B(mx,hz-.04,wy+.02,.12,.30,wh-.04,frameDark)
    }
   }
  }
  B(-1.80,hz+.27,3.52,5.60,.58,.24,frameDark,cornice)
  B(-1.80,hz+.27,3.76,5.68,.60,.08,copingCol,roof)
  for(let s of duo)B(-1.80+s*1.90,hz+.04,.50,.18,.26,3.02,aluCol)
  B(-1.80,hz+.26,0,5.20,.56,.32,0xc5c1b7,stone)
  B(-1.80,hz+.44,0,5.40,.22,.16,0xbab6ac,stone)

  B(15.60,5.77,8.10,5.20,2.74,11.86,whiteWall,stone)
  B(15.60,5.79,19.96,5.30,2.78,.14,whiteHi,roof)
  for(let fy of [11.75,15.45,19.15])B(15.60,hz+.36,fy,5.08,.04,.07,0xb8b6ae)
  for(let j=2;j<5;j++){
   B(14.05,hz+.39,ys[j]+.38,1.12,.08,2.28,winDark,sash,lit(j,8,3))
   B(14.05,hz+.42,ys[j]+.28,1.26,.16,.10,frameDark,cornice)
  }
  B(15.60,5.44,.50,5.20,2.08,7.60,brickDeep,fired)
  B(15.60,hz-.25,4.68,3.60,.12,2.45,winBlue,sash,lit(1,6,3))
  B(15.60,hz-.18,4.54,3.80,.28,.14,frameDark,cornice)
  B(15.60,hz-.18,7.13,3.80,.28,.14,frameDark,cornice)
  B(15.60,hz-.25,.58,3.80,.12,3.15,winDark,curtain,.68)
  for(let s of duo)B(15.60+s*1.20,hz-.18,.58,.14,.18,3.15,aluCol)
  B(15.60,hz-.10,0,4.20,.56,.26,0xc4c0b6,stone)
  B(16.95,hz+.41,8.45,1.05,.12,10.70,louverCol,screenWall)

  B(18.45,hz+.22,4.24,.50,.72,15.72,whiteTrim,cornice)
  B(23.55,hz+.22,4.24,.50,.72,15.72,whiteTrim,cornice)
  B(21.00,hz+.20,19.34,4.60,.68,.62,whiteTrim,cornice)
  B(21.00,hz+.22,19.96,5.68,.76,.14,whiteHi,roof)
  for(let j=1;j<5;j++){
   let ly=ys[j]-.16
   B(21.00,5.83,ly,4.60,2.86,.26,whiteWall,cornice)
   B(21.00,hz+.38,ly+.26,4.60,.14,.26,whiteTrim)
   B(21.00,hz+.38,ly+.52,4.56,.10,.64,louverCol,screenWall)
   B(21.00,hz+.38,ly+1.16,4.62,.18,.10,whiteTrim,cornice)
   B(21.00,4.49,ys[j]+.12,4.48,.14,fh[j]-.84,winBlue,curtain,lit(j,11,5))
  }
  B(18.36,5.55,4.50,.26,2.30,14.84,brickDeep,stone)
  B(23.64,5.55,4.50,.26,2.30,14.84,redBrick,fired)
  B(21.00,4.55,.50,5.20,.16,3.74,winDark,curtain,.74)
  for(let s of duo)B(21.00+s*2.42,hz+.20,.50,.42,.46,3.74,whiteTrim,stone)
  for(let m=-1;m<=1;m++)B(21.00+m*1.45,4.66,.50,.14,.20,3.74,aluCol)
  B(21.00,5.90,0,5.40,2.80,.28,0xcbc7bd,stone)
  B(21.00,5.85,4.16,1.20,.40,.08,0xfff1cc,bulb,.85)

  for(let vx of [17.42,17.80,18.14])B(vx,hz+.45,.50,.15,.26,19.44,whiteTrim,cornice)
  for(let vx of [19.02,19.42])B(vx,hz+.36,4.50,.14,.32,14.84,whiteTrim,cornice)
  for(let g=0;g<6;g++)B(21.96+g*.24,hz+.26,4.50,.08,.26,14.84,whiteTrim)
  for(let j=1;j<5;j++)B(22.56,hz+.24,ys[j]+1.65,1.34,.18,.08,aluCol)

  B(24.28,hz-.16,.50,.96,.32,20.62,redBrick,fired)
  B(26.92,hz-.16,.50,1.16,.32,20.62,redBrick,fired)
  for(let j=0;j<5;j++){
   B(25.55,hz-.21,ys[j]+.20,1.56,.14,fh[j]-.80,winDark,curtain,lit(j,14,6))
   B(25.55,hz-.04,ys[j]+fh[j]-.58,1.62,.36,.24,whiteTrim,cornice)
  }
  B(25.55,hz-.04,ys[0]-.04,1.62,.36,.24,whiteTrim,cornice)
  B(25.55,hz+.24,3.38,2.20,.54,.20,redShadow,cornice)
  B(25.55,hz+.24,3.58,2.26,.56,.08,redCap,roof)
  B(25.55,hz+.20,0,2.10,.48,.24,0xc2beb4,stone)
  B(25.65,hz+.06,20.88,3.92,.28,.22,redShadow,cornice)

  for(let s of duo)B(s*(hx-.95),-hz+.14,.50,1.90,.28,18.70,brickDark,fired)
  for(let i=0;i<5;i++)B(-16.96+i*8.48,-hz+.14,.50,1.68,.30,18.70,brickDark,fired)
  for(let j=0;j<5;j++){
   let sy=ys[j]+fh[j]-.90
   B(0,-hz+.15,sy,W-.40,.26,.90,brickMid,fired)
   B(0,-hz-.03,sy-.08,W-.10,.14,.11,slabCol,cornice)
  }
  for(let i=0;i<6;i++){
   let bx=-21.20+i*8.48
   for(let j=0;j<5;j++){
    let wy=ys[j]+.16,wh=fh[j]-1.12
    B(bx,-hz+.21,wy,6.68,.14,wh,winBlue,sash,lit(i,j,7))
    B(bx,-hz-.06,wy+wh-.02,6.84,.54,.18,frameDark,cornice)
    B(bx,-hz-.06,wy-.16,6.84,.54,.18,frameDark,cornice)
   }
   for(let m=-1;m<=1;m++)B(bx+m*2.22,-hz-.14,.55,.14,.22,18.55,frameDark)
  }
  B(-4.20,-hz-.27,3.50,4.80,.58,.22,frameDark,cornice)
  B(-4.20,-hz-.27,3.72,4.88,.60,.08,copingCol,roof)
  for(let s of duo)B(-4.20+s*1.55,-hz-.04,.50,.16,.24,3.00,aluCol)
  B(-4.20,-hz-.24,0,4.40,.54,.30,0xc5c1b7,stone)

  B(hx-.16,5.30,.50,.32,3.00,20.62,redBrick,fired)
  B(hx-.16,.40,.50,.32,2.40,20.62,redBrick,fired)
  for(let j=0;j<5;j++){
   B(hx-.21,2.70,ys[j]+.24,.14,2.16,fh[j]-.84,winDark,curtain,lit(j,9,8))
   B(hx-.02,2.70,ys[j]+fh[j]-.58,.36,2.24,.24,whiteTrim,cornice)
  }
  B(hx-.02,2.70,ys[0]-.04,.36,2.24,.24,whiteTrim,cornice)
  B(hx+.06,-.80,.50,.28,.22,19.46,whiteTrim,cornice)
  B(hx-.14,-6.10,.50,.28,1.40,18.70,brickDark,fired)
  B(hx-.14,-1.40,.50,.28,1.20,18.70,brickDark,fired)
  for(let j=0;j<5;j++){
   let wy=ys[j]+.16,wh=fh[j]-1.12
   B(hx-.15,-3.75,ys[j]+fh[j]-.90,.26,5.80,.90,brickMid,fired)
   B(hx-.21,-3.75,wy,.14,3.30,wh,winBlue,sash,lit(j,12,8))
   B(hx+.06,-3.75,wy+wh-.02,.52,3.46,.18,frameDark,cornice)
   B(hx+.06,-3.75,wy-.16,.52,3.46,.18,frameDark,cornice)
  }
  for(let s of duo)B(hx+.04,-3.75+s*.82,.55,.24,.13,18.55,frameDark)
  B(hx+.06,3.00,20.88,.28,7.80,.22,redShadow,cornice)

  for(let v of duo)B(-hx+.14,v*4.90,.50,.28,3.80,18.70,brickDark,fired)
  for(let j=0;j<5;j++){
   let wy=ys[j]+.16,wh=fh[j]-1.12
   B(-hx+.15,0,ys[j]+fh[j]-.90,.26,6.10,.90,brickMid,fired)
   B(-hx-.03,0,ys[j]+fh[j]-.98,.14,D-.20,.11,slabCol,cornice)
   B(-hx+.21,0,wy,.14,5.80,wh,winBlue,sash,lit(j,3,9))
   B(-hx-.06,0,wy+wh-.02,.54,5.96,.18,frameDark,cornice)
   B(-hx-.06,0,wy-.16,.54,5.96,.18,frameDark,cornice)
  }
  for(let m=-1;m<=1;m++)B(-hx-.12,m*1.85,.55,.24,.13,18.55,frameDark)

  roofRoom(-16.5,-1.2,19.41,7.2,5.0,2.25,1)
  for(let i=0;i<3;i++)roofUnit(-18.6+i*2.1,2.6,19.41,1.45,1.15,.92)
  B(1.5,1.4,19.41,8.8,.18,1.35,louverCol,screenWall)
  for(let s of duo)B(1.5+s*4.4,-.6,19.41,.18,4.0,1.35,louverCol,screenWall)
  for(let i=0;i<4;i++)roofUnit(-1.8+i*2.2,-.6,19.41,1.55,1.20,.98)
  for(let i=0;i<2;i++)roofUnit(15.2+i*2.6,-2.2,19.41,1.55,1.20,.95)
  for(let vx of [-5.2,9.8])B(vx,2.8,19.41,2.2,1.6,.54,mechWall,cornice)
  return
 }

 if(id===607){
  const W=13.9,D=22.0,hx=W*.5,hz=D*.5 // hx=6.95, hz=11.0
  const nx=-hx+4.4,nz=-hz+3.7          // 西北缺口内角 (-2.55, -7.30)
  const ys=[.55,4.35,7.75,11.15,14.55,17.95,21.35],fh=[3.80,3.40,3.40,3.40,3.40,3.40,3.40]

  cover(0,1.85,13.9,18.3)
  cover(2.20,-9.15,9.5,3.7)

  B(0,1.85,0,14.10,18.46,.55,plinthCol,stone)
  B(2.20,-9.15,0,9.66,3.86,.55,plinthCol,stone)
  B(0,1.85,.55,13.30,17.70,10.60,brickDeep,fired)
  B(0,1.325,11.15,13.30,16.65,13.75,brickDeep,fired)
  B(2.20,-8.85,.55,8.90,3.70,24.35,brickDeep,fired)
  B(0,1.85,24.90,13.40,17.80,.16,roofDeck,roof)
  B(2.20,-9.15,24.90,9.00,3.50,.16,roofDeck,roof)

  const eaveSegs=[
   [hx-.20,0,.44,22.00,      hx+.05,0,.82,22.92],      // 东边
   [0,hz-.20,13.06,.44,      0,hz+.05,13.18,.82],      // 南边
   [-hx+.20,1.85,.44,18.30,  -hx-.05,1.85,.82,19.22],  // 西外边
   [2.00,-hz+.20,9.06,.44,   1.79,-hz-.05,9.60,.82],   // 北外边
   [nx+.20,-8.94,.44,3.28,   nx-.05,-9.20,.82,2.88],   // 西北缺口内西边
   [-4.55,nz+.20,3.96,.44,   -4.39,nz-.05,4.40,.82]    // 西北缺口内北边
  ]
  for(let [px,pz,pw,pd,ex,ez,ew,ed] of eaveSegs){
   B(px,pz,24.75,pw,pd,.80,redEave,fired)
   B(ex,ez,25.43,ew-.10,ed-.10,.12,redShadow,cornice)
   B(ex,ez,25.55,ew,ed,.33,redEave,cornice)
   B(ex,ez,25.88,ew+.04,ed+.04,.12,redCap,roof)
  }

  for(let v of duo)B(hx-.14,v*10.18,.55,.28,1.64,24.20,brickDark,fired)
  for(let j=0;j<7;j++)B(hx-.15,0,ys[j]+fh[j]-.72,.26,D-.30,.72,brickMid,fired)
  for(let k=0;k<6;k++)B(hx-.14,-7.00+k*2.80,.55,.28,.85,24.20,brickDark,fired)
  for(let k=0;k<7;k++){
   let bz=-8.40+k*2.80
   for(let j=0;j<7;j++){
    let wy=ys[j]+.18,wh=fh[j]-1.02
    B(hx-.21,bz,wy,.14,1.88,wh,j===0?winDark:winBlue,j===0?curtain:sash,lit(k,j,3))
    B(hx+.01,bz,wy+wh,.46,2.04,.14,whiteTrim,cornice)
    B(hx+.01,bz,wy-.14,.46,2.06,.14,whiteTrim,cornice)
    for(let v of duo)B(hx,bz+v*.96,wy,.42,.13,wh,whiteTrim)
   }
  }

  for(let s of duo)B(s*(hx-.70),hz-.14,.55,1.40,.28,10.60,brickDark,fired)
  for(let s of duo)B(s*2.88,hz-.14,.55,.54,.28,3.15,brickDark,fired)
  for(let j=0;j<3;j++){
   let sy=ys[j]+fh[j]-.76
   B(0,hz-.15,sy,W-.30,.26,.76,brickMid,fired)
   B(0,hz+.03,sy-.08,W-.10,.14,.10,slabCol,cornice)
  }
  B(0,hz-.21,.55,5.20,.14,3.10,winDark,curtain,.76)
  for(let m=-1.5;m<=1.5;m+=1)B(m*1.65,hz-.04,.55,.14,.24,3.10,aluCol)
  B(0,hz+.26,3.55,5.80,.56,.22,whiteTrim,cornice)
  B(0,hz+.26,3.77,5.88,.58,.08,copingCol,roof)
  B(0,hz+.25,0,5.60,.52,.30,0xc5c1b7,stone)
  for(let s of duo){
   B(s*4.25,hz-.21,.95,2.20,.14,2.45,winBlue,sash,lit(s>0?2:1,0,4))
   B(s*4.25,hz+.02,3.40,2.38,.36,.14,whiteTrim,cornice)
   B(s*4.25,hz+.02,.81,2.38,.36,.14,whiteTrim,cornice)
  }
  for(let j=1;j<3;j++){
   let wy=ys[j]+.18,wh=fh[j]-1.02
   B(0,hz+.04,wy+wh,11.60,.36,.14,whiteTrim,cornice)
   B(0,hz+.04,wy-.14,11.60,.36,.14,whiteTrim,cornice)
   for(let k=0;k<4;k++){
    let bx=-4.20+k*2.80
    B(bx,hz-.21,wy,2.20,.14,wh,winBlue,sash,lit(k,j,5))
   }
  }
  for(let k=0;k<5;k++)B(-5.60+k*2.80,hz+.02,4.35,.22,.34,6.76,whiteTrim)

  for(let j=3;j<7;j++){
   let ly=ys[j]-.14
   B(0,10.60,ly,W+.08,1.90,.24,whiteTrim,cornice)
   B(0,hz+.44,ly+.24,W-.10,.14,.28,whiteTrim)
   B(0,hz+.44,ly+.52,W-.16,.10,.64,louverCol,screenWall)
   B(0,hz+.44,ly+1.16,W-.04,.18,.10,whiteTrim,cornice)
   for(let k=0;k<3;k++){
    let bx=-4.05+k*4.05
    B(bx,9.73,ys[j]+.10,3.60,.14,fh[j]-.68,winBlue,curtain,lit(k,j,6))
   }
  }
  B(0,10.55,24.53,W-.08,1.80,.22,whiteWall,cornice)
  for(let sx of [-4.20,-1.40,1.40,4.20])B(sx,hz+.42,11.15,.16,.20,13.40,whiteTrim)
  for(let sx of [-2.05,2.05])B(sx,9.86,11.15,.28,.34,13.40,brickDark,fired)
  for(let s of duo)B(s*5.90,10.30,11.25,.88,.54,.78,mechUnit,condenser)

  B(-hx+.14,-6.65,.55,.28,1.30,24.20,brickDark,fired)
  B(-hx+.14,10.30,.55,.28,1.40,24.20,brickDark,fired)
  for(let j=0;j<7;j++)B(-hx+.15,1.85,ys[j]+fh[j]-.72,.26,18.00,.72,brickMid,fired)
  for(let k=0;k<4;k++)B(-hx+.14,-2.60+k*3.00,.55,.28,.90,24.20,brickDark,fired)
  for(let j=0;j<7;j++){
   let wy=ys[j]+.18,wh=fh[j]-1.02
   B(-hx-.02,1.85,wy+wh,.38,15.30,.14,whiteTrim,cornice)
   B(-hx-.02,1.85,wy-.14,.38,15.30,.14,whiteTrim,cornice)
   for(let k=0;k<5;k++){
    let bz=-4.10+k*3.00
    B(-hx+.21,bz,wy,.14,2.04,wh,winBlue,sash,lit(k,j,7))
   }
  }
  for(let k=0;k<5;k++)for(let v of duo)B(-hx-.01,-4.10+k*3.00+v*1.04,.55,.32,.12,24.10,whiteTrim)

  B(nx+.60,-hz+.14,.55,1.20,.28,24.20,brickDark,fired)
  B(hx-.60,-hz+.14,.55,1.20,.28,24.20,brickDark,fired)
  B(2.20,-hz+.14,.55,1.20,.28,24.20,brickDark,fired)
  for(let j=0;j<7;j++){
   let wy=ys[j]+.18,wh=fh[j]-1.02
   B(2.20,-hz+.15,ys[j]+fh[j]-.72,9.20,.26,.72,brickMid,fired)
   B(2.20,-hz-.02,wy+wh,7.20,.38,.14,whiteTrim,cornice)
   B(2.20,-hz-.02,wy-.14,7.20,.38,.14,whiteTrim,cornice)
   for(let k=0;k<2;k++)B(.25+k*3.90,-hz+.21,wy,2.64,.14,wh,winBlue,sash,lit(k,j,8))
  }
  for(let bx of [-1.10,1.60,2.80,5.50])B(bx,-hz-.01,.55,.12,.32,24.10,whiteTrim)

  B(-6.30,nz+.16,.55,1.30,.28,24.20,brickDark,fired)
  B(-3.20,nz+.16,.55,1.30,.28,24.20,brickDark,fired)
  for(let j=0;j<7;j++){
   let wy=ys[j]+.18,wh=fh[j]-1.02
   B(-4.75,nz+.17,ys[j]+fh[j]-.72,1.90,.24,.72,brickMid,fired)
   B(-4.75,nz+.21,wy,1.76,.14,wh,winDark,sash,lit(j,2,9))
   B(-4.75,nz+.02,wy-.14,1.94,.32,.13,whiteTrim,cornice)
  }
  for(let s of duo)B(-4.75+s*.92,nz+.03,.55,.12,.28,24.10,whiteTrim)
  B(nx+.16,-10.40,.55,.28,1.20,24.20,brickDark,fired)
  B(nx+.16,-7.90,.55,.28,1.20,24.20,brickDark,fired)
  for(let j=0;j<7;j++){
   let wy=ys[j]+.18,wh=fh[j]-1.02
   B(nx+.17,-9.15,ys[j]+fh[j]-.72,.24,1.40,.72,brickMid,fired)
   B(nx+.21,-9.15,wy,.14,1.26,wh,winDark,sash,lit(j,5,9))
   B(nx+.02,-9.15,wy-.14,.32,1.42,.13,whiteTrim,cornice)
  }

  roofRoom(.80,-1.80,25.06,6.2,6.8,3.10,1)
  B(.80,-5.18,25.60,3.8,.14,1.45,louverCol,screenWall)
  B(0,8.10,25.06,9.4,.18,1.65,louverCol,screenWall)
  B(0,8.10,26.71,9.5,.24,.10,mechCap,roof)
  for(let s of duo){
   B(s*4.70,6.00,25.06,.18,4.2,1.65,louverCol,screenWall)
   B(s*4.70,6.00,26.71,.24,4.3,.10,mechCap,roof)
  }
  for(let i=0;i<4;i++)roofUnit(-3.15+i*2.10,6.20,25.06,1.50,1.35,1.25)
  for(let i=0;i<2;i++)B(-1.80+i*3.60,4.10,25.06,2.4,1.1,.95,mechWall,cornice)
  for(let s of duo)B(s*3.40,1.60,25.06,.92,.92,1.55,mechCap,cornice)
  for(let i=0;i<3;i++)roofUnit(.40+i*1.80,-9.05,25.06,1.25,1.10,.92)
  B(4.60,-8.90,25.06,1.4,1.3,.62,mechWall,cornice)
 }
}

// 文科艺术楼 601—604 的入口与长墙各异。以下只共用玻璃、窄窗和沿折线
// 搭板的画法。轮廓按校图与 OSM 压至道路之间，内院仍向西侧林道敞开。
function studioFacade(){
 const silver=0xb1bab8,iron=0x50595c,cill=0x9ca09e,shadow=0x393e40
 const pale=0xd4d4cc,glass=0x41616c,smoke=0x2e4650
 function edge(p,q,draw){
  const [x,z]=p,[u,v]=q,len=hypot(u-x,v-z)
  at((x+u)*.5,(z+v)*.5,atan2(z-v,u-x),()=>draw(len))
 }
 function deck(ps,y,c,k=roof){
  face(ps.map(([x,z])=>{
   const [u,v]=dot(x,z)
   return [u,y+Y,v]
  }),[0,1,0],c,k)
 }
 function slab(ps,y,h,c,rim=c){
  deck(ps,y+h,c)
  ps.forEach(([x,z],i)=>{
   const [u,v]=ps[(i+1)%ps.length],[a,b]=dot(x,z),[m,n]=dot(u,v)
   const w=hypot(m-a,n-b),k=y+Y
   face([[a,k,b],[m,k,n],[m,k+h,n],[a,k+h,b]],[(b-n)/w,0,(m-a)/w],rim,6)
  })
 }
 function span(x,w,n,fn){
  const dx=w/n
  for(let j=0;j<n;j++)fn(x+(j+.5-n*.5)*dx,j,dx)
 }
 function glassWall(x,z,y,w,h,n,m,c=glass,v=.411,trim=iron){
  B(x,z,y,w,.139,h,c,curtain,v)
  for(let j=1;j<n;j++)B(x+w*(j/n-.5),z+.086,y,.056,.086,h,trim,6)
  for(let j=1;j<m;j++)B(x,z+.09,y+h*j/m-.04,w,.089,.072,trim,6)
 }
 // sj1613 的高窗有浅色上亮、活动下扇，临栏杆的小窗只在局部开启。
 function thin(x,z,y,w,h,v,open=false,wall=glass){
  B(x,z,y,w,.146,h,wall,curtain,v)
  B(x,z+.077,y+h*.718,w,.076,h*.274,0x93a4a3,curtain,.293)
  B(x,z+.072,y-.038,w+.078,.164,.078,cill,6)
  if(open){
   B(x,z+.084,y+.034,w-.061,.073,h*.432,smoke,curtain,v*.833)
   B(x,z+.179,y+h*.364,w+.057,.359,.09,iron,6)
   for(let s of duo)B(x+s*(w*.5-.029),z+.223,y+h*.295,.043,.271,h*.094,iron,6)
  }else B(x,z+.097,y+h*.394,w,.076,.074,iron,6)
 }
 function fan(x,z,y,w=1.044){
  B(x,z,y,w,.52,.667,0xc7cbc7,condenser)
  B(x,z,y-.079,w+.037,.543,.088,0x727a7d,cornice)
 }
 function machine(x,z,y,s=1){
  B(x,z,y,1.132*s,1.017*s,1.18*s,silver,cornice)
  B(x,z+.516*s,y+.076*s,1.058*s,.115*s,.798*s,0x596061,screenWall)
  B(x,z,y+1.174*s,1.177*s,1.073*s,.109*s,0xe3e4de,cornice)
  B(x,z,y+1.282*s,.735*s,.753*s,.073*s,shadow,screenWall)
 }
 function portal(x,z,y,w,n=3,h=3.166){
  at(x,z,0,()=>{
   gateGlass(w,h,.168,smoke,iron,n)
   for(let s of duo)B((w*.5+.105)*s,0,-.045,.222,.419,h+.13,pale,stone)
   B(0,.021,h-.067,w+.518,.466,.222,pale,cornice)
  },y)
 }
 return {edge,deck,slab,span,glassWall,thin,fan,machine,portal}
}

// 604 北侧屋顶向同一方向伸出一排天窗。十个白色斜面在 a92 的远景中
// 能分成四组。檐口和采光缝分别收边，保留阳光下的亮面与暗面。
function studioLantern(x,z,y,w,d,h,turn=0){
 const {face4,beam}=enlingCurves()
 at(x,z,turn,()=>{
  const p=w*.5,r=d*.5
  const a=[-p,0,r],b=[p,0,r],m=[p,h,-r*.352],n=[-p,h,-r*.352]
  const backL=[-p,h,-r],backR=[p,h,-r],footL=[-p,0,-r],footR=[p,0,-r]
  face4(a,b,m,n,0xf1f0e7,6)
  face4(n,m,backR,backL,0xecece3,6)
  face4(footR,footL,backL,backR,0x47636c,curtain,.671)
  face4(footL,a,n,backL,0xd7d7cf,6)
  face4(b,footR,backR,m,0xdedfd6,6)
  for(let s of duo){
   beam([p*s,0,r],[p*s,h,-r*.352],.079,0xf2f0e8)
   B(p*s,-r,0,.087,.108,h,0xe0e1dc,cornice)
  }
  B(0,-r,h-.08,w+.076,.181,.122,0xd8dedc,6)
  B(.008,-r-.055,.035,.074,.098,h-.077,0x576568,6)
  B(0,-r*.616,-.03,w*.973,r*.597,h-.029,0xabb0ae,6)
 },y)
}


function artTopLight(){
 const {span,glassWall,fan,portal,thin}=studioFacade()
 const w=42.486,d=11.74,pitch=3.873,ridge=15.966
 const pale=0xdbddd5,frame=0xe9e9e1,stonework=0x8d9393,wall=0x727c81,trim=0x984e3a
 const sill=0x586064,low=0xb3bcba,g=0x375661
 cover(0,0,w,d)
 B(0,0,.013,w+.129,d+.135,.365,sill,stone)
 B(0,0,.332,w,d,ridge-.481,wall,stone)
 // 南面两处成组竖格落在窗洞外，西端跨过院子的上层走廊从这里伸出去。
 at(0,d*.5,0,()=>{
  B(0,.042,.309,w-.041,.113,3.994,stonework,stone)
  glassWall(.632,.117,.736,21.564,3.096,17,1,0x486269,.489)
  portal(-15.606,.163,.232,2.637,2)
  B(-15.575,.844,.016,3.683,1.88,.23,low,stone)
  for(let f=1;f<4;f++){
   const y=f*pitch+.391
   B(0,.099,y-.11,w-.039,.223,.185,0x828886,6)
   span(-.464,21.233,10,(x,j,dx)=>{
    const large=j===1||j===6
    const v=.218+.089*((f*5+3*j)%8)
    thin(x,.053,y+.168,large?1.642:1.012,3.13,v,(j+f*3)%7===2,g)
    if((j+3*f)%8===7)fan(x+.56,.329,y+.139,.956)
   })
   if(f<=2)portal(-16.496,.106,y-.038,1.756,2,3.113)
   else glassWall(-16.776,.018,y+.056,4.133,3.445,3,2,g,.577)
   glassWall(16.548,.025,y+.044,4.779,3.374,4,2,g,.388)
   if(f===1)fan(18.438,.443,y+.149)
  }
  for(let s of duo){
   const x=12.053*s
   B(x,.149,.262,2.943,.309,15.335,0x47545b,curtain,.411)
   for(let j=-2;j<=2;j++)B(x+j*.654,.526,.177,.224,.937,15.883,frame,cornice)
   B(s*18.709,.028,.313,4.998,.126,3.846,stonework,stone)
   if(s===1)span(18.446,4.382,3,(u,j)=>thin(u,.119,.585,.835,3.211,.219+j*.241))
  }
 })
 // 北侧从 a101.186 俯看是白墙。最上层通长的玻璃带在靠西的竖窗处折断，
 // 下两层改为分开的深窗洞。底层被林带挡住，入口位置按原有道路保留。
 at(0,-d*.5,PI,()=>{
  B(0,.078,.288,w+.017,.186,15.692,pale,stone)
  for(let f=0;f<3;f++){
   const y=f*pitch+.451
   span(-4.369,32.424,13,(x,j)=>{
    if(f===0&&(j===7||j===8))return
    thin(x,.183,y+.271,1.121,2.798,.237+((j*3+f*7)%9)*.071,(j+2*f)%5===1)
    if(f===1&&(j===3||j===11))fan(x+.387,.443,y+.104)
   })
   span(17.744,6.301,3,(x,j)=>thin(x,.193,y+.317,1.063,2.713,.217+.179*j,j===f))
   B(0,.163,y+3.413,w-.108,.189,.178,0xbebeb6,cornice)
  }
  for(const [x,l,n] of [[-4.213,33.654,28],[17.788,6.624,6]]){
   glassWall(x,.232,12.097,l,3.167,n,2,0x355c61,.355,0x485858)
   span(x,l,n,(q,i,dx)=>{
    if(i%3===0||i%5===1)B(q,.274,12.16,dx-.133,.138,1.368,i%2?0x789497:0x486c6f,curtain,.411)
    if(i%4===1)B(q,.279,13.796,dx-.123,.129,1.392,0x607f82,curtain,.387)
   })
   B(x,.296,15.233,l+.069,.243,.394,0xbec4c0,6)
   B(x,.214,11.891,l+.048,.26,.206,0x999d9b,cornice)
  }
  glassWall(13.545,.208,.487,1.821,14.993,2,8,0x2d4760,.573)
  for(let s of duo)B(13.545+s*.936,.173,.284,.177,.325,15.483,frame,6)
  B(0,.161,15.552,w+.129,.294,.662,frame,cornice)
  portal(0,.199,.315,3.219)
  B(0,.837,3.631,4.537,1.768,.169,low,6)
  B(0,.975,.014,4.197,2.113,.304,0xc2c0b6,stone)
  B(0,2.119,.017,4.607,.439,.158,low,stone)
 })
 // 东头白墙上部有一排短窗，西面为较暗的砖墙。
 for(let s of duo)at(w*.5*s,0,s*H,()=>{
  B(0,.051,.19,d-.011,.189,15.686,s>0?pale:wall,stone)
  if(s===1)B(.023,.118,15.721,d+.097,.21,.376,pale,6)
  if(s===1){
   glassWall(4.872,.234,12.081,1.839,3.221,2,2,0x405e64,.388)
   for(let j=-1;j<=1;j++){
    const x=.201+1.113*j
    glassWall(x,.212,.444,.647,13.362,1,7,0x384858,.427)
    B(x-.519,.266,.089,.393,.277,13.984,frame,6)
   }
  }else{
   for(let f=0;f<4;f++){
    glassWall(1.175,.179,f*pitch+.596,3.261,3.11,2,2,g,.111+.205*f)
    B(-1.836,.126,.401+pitch*f,1.113,.163,2.943,g,sash,.331)
   }
  }
 })
 B(0,0,15.774,w+.278,d+.19,.21,trim,cornice)
 B(0,0,15.926,w-.237,d-.176,.083,0xd4d5cd,roof)
 edges(w,d,(l,i)=>B(0,-.139,15.962,l-.08,.231,.311,pale,cornice))
 for(const [i,q]of [.116,.217,.282,.383,.453,.551,.651,.718,.817,.919].entries()){
  studioLantern(w*(q-.5),-1.283,15.984,i===1||i===4?2.042:2.168,4.2,1.838)
 }
 for(let j=0;j<4;j++)B(w*(j*.157-.259),3.758,16.003,.382,.564,.417,0xbdbfbd,6)
}


// 602 的临院面按 a92 从西往东分为窄窗、两层高的方形挑窗、灰白实墙。
// 北面参考 sj1613。图中画面只拍到连廊另一头的两扇墙，抽取蓝、青、紫
// 色块重绘，没有在墙上拼写照片里看不完整的字。
function studioPaintedDoor(){
 const {face4}=enlingCurves()
 const m=0x283134
 const wall=(s,y,w,h,c,z)=>B(s*(.769+w*.5),z,y,w,.042,h,c,cornice)
 for(let s of duo){
  const bg=s>0?0x244956:0x336778
  wall(s,0,1.173,3.634,bg,.238)
  function mark(ps,c,z){
   const q=ps.map(([x,y])=>[s*(x+.768),y,z])
   const [a,b,m,n]=q
   for(const [p,r,t] of [[a,b,m],[m,n,a]]){
    const forward=(r[0]-p[0])*(t[1]-p[1])>(r[1]-p[1])*(t[0]-p[0])
    face4(p,forward?r:t,forward?t:r,forward?t:r,c,6)
   }
  }
  const blue=0x47bad0,aqua=0x207f94,pink=0xc64495,indigo=0x494c9b,green=0x85bb49
  if(s===1){
   mark([[0,2.952],[.435,3.57],[.951,3.058],[.478,2.332]],blue,.271)
   mark([[.259,2.958],[.491,3.297],[.624,3.039],[.432,2.764]],m,.283)
   mark([[.014,2.066],[.688,2.577],[1.145,3.382],[1.075,2.293]],aqua,.287)
   mark([[.013,1.796],[.532,2.261],[1.16,1.848],[.482,1.849]],pink,.291)
   mark([[.014,.388],[.422,1.683],[1.049,1.858],[.343,.566]],indigo,.283)
   mark([[.353,.048],[.947,.566],[1.166,1.434],[.862,1.306]],green,.304)
   mark([[.716,.067],[.956,.448],[1.156,.868],[1.155,.266]],aqua,.321)
  }else{
   mark([[0,2.715],[.176,3.536],[.452,2.851],[.179,1.743]],pink,.276)
   mark([[.243,1.995],[.814,2.377],[1.146,2.763],[.903,1.765]],blue,.278)
   mark([[.047,.813],[.674,1.899],[1.154,1.532],[.646,.616]],indigo,.291)
   mark([[.131,.336],[.236,1.143],[.869,.672],[.921,.434]],blue,.307)
   mark([[.012,.031],[.129,.685],[.827,.518],[1.152,.03]],green,.311)
   mark([[.686,.832],[1.025,1.307],[1.164,1.318],[1.018,.716]],0x833673,.304)
  }
  wall(s,0,1.168,.127,0xb07d3b,.337)
  B(s*.773,.236,.005,.143,.213,3.597,m,cornice)
 }
 B(0,.176,.028,1.442,.191,3.548,0x263135,curtain,.471)
 for(let y of [.105,2.424,3.495])B(0,.277,y,1.503,.166,.095,m,cornice)
 B(-.069,.307,.113,.054,.06,2.359,m,6)
 B(.564,.322,1.028,.047,.077,.384,0xbdb5a5,6)
}
function artWindowBox(){
 const {span,glassWall,thin,fan,machine,portal}=studioFacade()
 const w=24.126,d=12.234,p=3.873
 const wall=0x787e7f,limestone=0xdad9d2,frame=0xd7d9d2,grit=0x5e6265,shadow=0x42494d
 const steel=0x454c51,sill=0xa9b1b0,red=0x904b3d,g=0x3e5a65,arch=0x32434a
 cover(0,0,w,d)
 B(0,0,.018,w+.132,d+.086,.429,grit,stone)
 B(0,-1.213,.322,w,d-2.37,15.652,wall,stone)
 // 上层方窗下面有一个凹口，临院的底层与二层都向后退。
 B(-5.177,4.497,.331,13.787,3.236,15.659,wall,stone)
 B(9.413,4.518,.32,5.299,3.183,15.648,limestone,stone)
 B(4.218,4.885,8.043,5.138,2.44,7.921,0xa5aaa8,stone)
 at(0,d*.5,0,()=>{
  B(-5.191,.006,.327,13.777,.093,3.851,grit,stone)
  span(-5.197,13.673,8,(x,i,step)=>{
   for(let f of [2,3]){
    const y=p*f+.521
    thin(x,.039,y,.864,3.034,.157+((i*3+f)%7)*.103,i%3===f-2,g)
    if(i===2&&f===3||i===7&&f===2)fan(x+.357,.329,y+.172,.879)
   }
   if(i<2||i>3)B(x,.063,.675,1.031,.133,2.878,g,curtain,.297+i*.039)
  })
  B(-5.194,.107,12.011,13.668,.156,.129,0x939897,6)
  B(-5.182,.033,4.236,13.714,.319,3.516,0x476673,curtain,.451)
  for(let j=0;j<=13;j++)B(-11.914+1.034*j,.186,4.068,.082,.163,3.816,0x677475,cornice)
  for(const y of [4.097,5.347,7.75])B(-5.208,.184,y,13.629,.174,.147,sill,6)
  portal(-6.968,.183,.236,2.201,2)
  B(-6.953,.863,3.416,3.476,1.681,.162,sill,cornice)
  B(-6.976,1.02,.015,2.827,2.116,.23,0xb4b0a8,stone)
  // 两层挑窗不由一块实墙托住。中间阶下可见暗玻璃和钢柱。
  B(4.197,-.083,7.779,5.347,2.793,.364,grit,stone)
  B(4.206,-2.259,.573,5.077,.138,7.209,arch,curtain,.381)
  for(let x of [1.846,6.579]){
   B(x,.573,.155,.356,.381,7.831,shadow,6)
   B(x,.598,8.017,.349,1.526,7.924,frame,stone)
   B(x,.549,3.978,.426,.496,.291,steel,6)
  }
  B(4.136,-1.632,4.023,5.044,2.278,.21,grit,cornice)
  B(4.142,.038,4.087,4.85,.213,.283,grit,cornice)
  for(let j=0;j<6;j++)B(1.957+.874*j,.052,4.265,.082,.082,.837,0x404849,6)
  B(4.117,.036,5.057,4.459,.118,.081,steel,6)
  glassWall(4.191,1.229,8.308,4.417,7.14,5,5,0x64808b,.413,0x404c50)
  for(const y of [8.048,15.427])B(4.166,.627,y,5.212,1.609,.344,frame,stone)
  for(let j=0;j<4;j++)B(2.23+j*1.289,1.355,8.34,.099,.148,7.116,shadow,6)
  B(4.188,1.347,11.98,4.423,.154,.128,frame,6)
  for(let f=0;f<4;f++)span(9.497,5.183,3,(x,i)=>{
   thin(x,.039,p*f+.517,.859,3.072,.261+((i+f*3)%5)*.111,i===1&&f%2===1)
  })
  B(9.409,.097,7.835,5.361,.191,.18,frame,cornice)
 })
 // 从 604 沿露天连廊望去的浅灰北墙，顶两层密窄窗间夹着一扇深色门。
 at(0,-d*.5,PI,()=>{
  B(0,.044,.279,w-.218,.171,15.623,limestone,stone)
  glassWall(-.161,.162,4.075,23.26,3.773,17,1,0x69858a,.382)
  B(-.066,.163,7.768,23.671,.204,.31,frame,stone)
  for(let f of [0,2,3]){
   span(0,w-.272,13,(x,i,q)=>{
    if(f===2&&(i===8||i===9)||f===3&&i===9)return
    if(f===0&&i===8)return
    const yf=f*p+.362
    thin(x,.173,yf+.074,.903,3.161,.151+((i*3+f*7)%7)*.088,(i*3+f)%5===0,0x728281)
    if((i+f)%4===1){
     B(x,.257,yf+1.146,.871,.106,1.641,0x939999,curtain,.289)
     B(x,.292,yf+2.241,.911,.107,.063,steel,6)
    }
    if(f===3&&(i%4===1||i%4===3)){
     B(x,.268,yf+.902,.901,.085,.07,steel,6)
     for(let k=-2;k<=2;k++)B(x+k*.165,.26,yf+.097,.027,.049,.876,0x73807e,6)
    }
   })
  }
  B(0,.133,11.767,w-.252,.128,.126,0xa7aaa6,6)
  at(4.409,0,0,studioPaintedDoor,8.131)
  portal(4.316,.168,4.259,1.654,2)
  portal(3.971,.177,.241,1.724,2)
 })
 // 临车棚的短墙和靠 603 的桥口角度不同，东边桥上有可见的窗间墙。
 for(let s of duo)at(w*.5*s,0,s*H,()=>{
  B(0,.046,.282,d-.044,.138,15.713,s>0?limestone:grit,stone)
  if(s>0){
   // a91 的白色东墙大部分留白，靠北一丛窄缝贯穿上部两层。
   B(1.586,.135,8.004,1.745,.124,7.691,0x55666b,curtain,.37)
   for(let i=0;i<4;i++)B(.747+i*.561,.189,7.913,.291,.266,7.883,0xe1e0d8,6)
   for(let y of [8.057,11.903])B(1.58,.181,y,1.753,.149,.146,frame,6)
   for(let f=0;f<4;f++)thin(4.872,.134,p*f+.635,.854,2.785,.199+f*.134,f===2)
   for(let x of [-4.796,-2.575])thin(x,.159,12.192,1.008,2.927,.294)
   glassWall(-3.609,.147,.713,3.72,2.828,3,1,g,.46)
   portal(-3.524,.161,8.109,1.751,2)
   portal(-3.518,.158,4.278,1.778,2)
   // a92 中白色短墙外能看见折梯的内外两列细扶手，靠近跨院的桥。
   at(-.737,2.738,PI,artWingStair)
  }else{
   B(-1.717,.139,.583,3.61,.171,14.938,g,curtain,.321)
   for(let f=0;f<4;f++){
    B(-1.717,.214,3.769+f*p,3.841,.219,.149,sill,6)
    thin(2.286,.116,.632+f*p,1.185,2.668,.371+.181*f,f===1)
   }
  }
 })
 B(0,0,15.959,w+.268,d+.238,.231,red,cornice)
 B(0,0,16.124,w-.149,d-.137,.116,0x898c8b,roof)
 edges(w,d,(l,i)=>B(0,-.135,16.207,l-.094,.288,.332,0x797f7e,6))
 // 玻璃天窗偏西。东端一排压缩机靠北墙短边。
 at(-2.119,.034,0,()=>{
  B(0,0,16.216,12.342,3.227,.322,steel,stone)
  B(0,0,16.507,11.963,3.083,.161,0x60838a,curtain,.309)
  for(let j=-4;j<=4;j++)B(1.49*j,0,16.619,.103,3.241,.131,steel,6)
  for(let j of [-1,0,1])B(0,j*1.525,16.657,12.178,.103,.076,sill,6)
 })
 for(let j=0;j<4;j++)machine(5.918+j*1.394,-3.844,16.217,.947)
 B(7.748,-2.324,16.207,6.514,.44,.302,sill,6)
 for(let k=0;k<2;k++)B(-9.266+k*1.413,2.018,16.216,1.109,.891,.483,steel,screenWall)
}


// 604 与 602 之间不是封闭玻璃桥。sj1613 可见架在栏杆内侧的黑柱、横梁、
// 米白板底和中间灯槽。靠 603 的一跨在 a92 能看到上下两道不同颜色的桥板。
function artOpenPassage(x,z,u,v,w,painted=false){
 const len=hypot(u-x,v-z),angle=atan2(z-v,u-x)
 const frame=painted?0x3e494f:0x515b5e,rail=painted?0x41494d:0x687373
 const lip=0x888d8c,underside=0xc3c4bc,cream=0xece0c6
 at((x+u)*.5,(z+v)*.5,angle,()=>{
  cover(0,0,len,w,0,.619)
  const nr=painted?5:3
  const roofY=12.039
  for(const [y,h] of [[4.029,.283],[7.825,.29]]){
   B(0,0,y,len,w,h,lip,cornice)
   B(0,0,y+h-.062,len-.131,w-.087,.096,painted?0xa39982:0x87847b,stone)
   if(painted){
    for(let j=1;j<20;j++)B(len*(j/20-.5),0,y+h+.024,.017,w-.148,.019,0x8b8375,6)
    for(let j=-3;j<=2;j++)B(0,w*(j+.5)/6.5,y+h+.025,len-.219,.018,.019,0x8b8375,6)
   }
   for(const s of duo){
    const rz=s*(w/2-.101),topz=rz-.078*s
    B(0,rz,y-.117,len,.196,.267,frame,6)
    for(let j=0;j<=nr*3;j++){
     const q=(j/(nr*3)-.5)*(len-.368)
     B(q,rz,y+h-.024,.067,.073,.866,rail,cornice)
     overheadBar(q,rz,y+h+.807,q,topz,y+h+1.017,.064,rail)
    }
    for(let j=0;j<5;j++)B(0,rz,y+h+.119+.166*j,len-.236,.032,.028,rail,cornice)
    B(0,topz,y+h+.974,len-.186,.092,.081,frame,cornice)
   }
  }
  B(0,0,roofY-.144,len,w-.472,.218,cream,6)
  B(0,0,roofY+.067,len,w-.341,.185,0x7c817c,roof)
  for(let s of duo){
   B(0,s*(w*.5-.25),roofY-.295,len,.288,.435,frame,cornice)
   for(let j=0;j<=(painted?nr-1:nr);j++){
    const q=(j/nr-.5)*(len-1.281),r=s*(w*.5-.297)
    B(q,r,0,.317,.317,roofY-.06,frame,cornice)
    B(q,r,.014,.313,.313,roofY-.106,frame,cornice,0,PI/4)
    for(let h of [.018,4.29,8.084,11.542])B(q,r,h,.377,.373,.121,frame,6)
   }
  }
  for(let k=0;k<=nr*3;k++){
   B((k/(nr*3)-.5)*(len-.391),0,roofY-.301,.157,w-.494,.241,frame,cornice)
  }
  B(0,0,roofY-.356,len-.281,.123,.186,frame,6)
  for(let j=0;j<nr;j++)B(((j+.5)/nr-.5)*len,0,roofY-.431,len/nr*.836,.087,.081,underside,bulb,.533)
 })
}
function artParkingCanopy(){
 const saved=seed
 // 路西一列树的东边，窄棚贴着院边，不延伸到南边广场的入口中。
 const cx=-153.566,cz=-18.086,L=24.869
 rect(cx+.646,cz,4.791,L+.473,'#8f9587',0,.436)
 at(cx,cz,-H,()=>{
  cover(0,0,L,3.116,0,.939)
  const steel=0x4c5759
  for(let j=0;j<=6;j++){
   const x=(j/6-.5)*(L-.916)
   B(x,-1.181,.004,.118,.14,2.503,steel,cornice)
   B(x,-1.181,.017,.334,.329,.219,0x838680,stone)
   B(x,.026,2.359,.116,3.052,.122,steel,cornice)
   overheadBar(x,-1.199,1.535,x,.177,2.393,.108,steel)
  }
  for(let j=-3;j<=3;j++)B(0,j*.494,2.621-.025*j*j,L,.511,.125,j%2?0xd1cbc0:0xc4c3bb,6)
  for(let s of duo){
   B(0,1.746*s,2.353,L+.022,.096,.098,0xc1bbb2,6)
   B(0,1.767*s,2.451,L+.121,.138,.077,0xa45c53,6)
   for(let j=-5;j<=5;j++)overheadBar(j*2.412,0,2.746,j*2.412,1.776*s,2.531,.049,0x986457)
  }
  for(let j=-2;j<=2;j++)B(j*4.346,-.22,2.327,1.615,.162,.061,0xfffed8,bulb,.152)
  B(0,-1.112,.49,L-.361,.096,.091,steel,cornice)
  for(let j=0;j<11;j++){
   const s=(j-5)*2.065+(j%3)*.191
   parkedCycle(s,.212,H+.104*sin(j*3.434),[0x387678,0x45454a,0x89939a,0x843c34,0x46647b][j%5],j%3!==1)
  }
 })
 seed=saved
}


// 开放式两层连廊。坐标用地图原点，门洞在步行时保留通行高度。
function studioPassage(x,z,u,v,wide=3.82,enclosed=false){
 let len=hypot(u-x,v-z),a=atan2(z-v,u-x)
 at((x+u)*.5,(z+v)*.5,a,()=>{
  cover(0,0,len,wide,0,.57)
  B(0,0,0,len,wide,.058,0xb9aba0,stone)
  for(let i=1;i<3;i++){
   let y=4.015*i
   B(0,0,y,len,wide,.33,0x9a9b95,6)
   for(let s of duo){
    B(0,s*(wide*.5-.097),y+.319,len,.243,.927,0x8c9092,stone)
    B(0,s*(wide*.5-.096),y+1.239,len,.163,.108,0xcac8bc)
    if(enclosed)B(0,s*(wide*.5-.221),y+1.229,len,.14,2.846,0x3a5059,curtain,.281+.118*i)
   }
  }
  let n=ceil(len/6.7)
  for(let i=0;i<=n;i++)for(let s of duo)B((i/n-.5)*(len-.569),s*(wide*.5-.091),0,.411,.416,12.058,0x626868,stone)
  B(0,0,12.021,len,wide+.33,.396,0xb1b2ac,roof)
  B(0,0,12.391,len,wide+.117,.132,0x777375,roof)
 })
}
// 603 不是两条等宽直翼。北墙沿长院向东折，南面向西逐跨加深，
// 连着 601 的端部退下一层。坐标以校图 603 标注点为局部原点。
function artBentStudio(){
 const {edge,slab,span,glassWall,thin,fan,portal}=studioFacade()
 const dark=0x636a6c,mid=0x777d7c,concrete=0xbbbdb8,pale=0xd8dad3,hand=0xb6bcbc
 const warm=0x8d4439,brick=0x9a5343,iron=0x404c4e,deep=0x344248,smoke=0x3e535b
 const p=3.873
 const A=[-18.66,15.021],B0=[-10.609,14.931],C=[-10.215,9.021],D=[22.483,-4.527]
 const E=[14.973,-29.811],F=[5.919,-27.291],G=[11.414,-8.573],J=[-23.018,.795]
 const K=[-13.114,2.813],L=[-21.386,5.163]
 // 西端低连廊和上面探出的短白屋面各自收边。
 const floorplate=[C,D,E,F,G,J,A,B0]
 const lower=[A,B0,C,K,L]
 const hinge=[20.477,-11.267]
 const high=[C,D,hinge,G,J,L,K]
 cover(3.68,-1.377,35.673,9.091,.327)
 cover(13.969,-17.649,9.236,24.673,.291)
 cover(-16.074,7.435,9.005,13.356,.248)
 slab(floorplate,.014,.352,0x62686a,0x505557)
 slab(high,.356,15.424,0x929493,dark)
 slab(lower,.357,11.751,0xd5d4cd,mid)
 slab(lower,12.086,.176,0xe2ded4,0xb8b9b4)
 // 体块退在外皮后，前后两道斜墙的窗脚仍落在同一标高。
 edge(C,D,len=>{
  const depth=x=>9.611-3.346*x
  span(0,len-.68,6,(x,j,q)=>{
   const h=depth((j+.5)/6)
   B(x,-h*.5-.129,.194,q+.018,h,15.509-.032*(j%2),dark,stone)
  })
 })
 edge(D,E,len=>at(-len*.5,0,0,artStudioTower))
 edge(J,A,len=>{
  B(0,-3.58,.064,len-1.31,6.764,11.654,mid,stone)
 })
 B(-16.884,1.397,8.216,7.316,3.862,7.393,dark,stone,0,.268)
 // 面朝文景路的一排工作室。顶层有通长的外挑画廊，细白支柱与砖红横檐相接。
 edge(C,D,w=>{
  const front=w*.736,start=-w*.5,cx=start+front*.5
  B(0,.087,15.747,w+.196,.417,.341,warm,cornice)
  for(let f=0;f<3;f++){
   span(0,w-.511,12,(x,j,q)=>{
    const y=p*f+.553
    if(f===0&&(j===9||j===10))return
    const wide=j>8
    B(x,.054,y+.173,wide?2.006:1.792,.168,2.611,0x405862,sash,.173+((j*5+f*3)%8)*.086)
    B(x,.117,y+.079,wide?2.104:1.889,.277,.107,hand,6)
    if(f===2||f===1&&j%2){
     const c=[0x8d9694,0x6f7f82,0x9ba19c,0x798585][j%4]
     B(x,.134,y+1.975,wide?1.925:1.712,.114,.682,c,curtain,.158)
     B(x,.177,y+1.936,wide?2.081:1.872,.148,.089,iron,6)
    }
    if(f!==0&&(j+f+1)%3===1)fan(x-1.01,.359,y+.124)
    if((j===0||j===8||j===11)&&f===2)B(x,.152,y+2.316,1.988,.226,.132,iron,6)
   })
  }
  for(let i=0;i<=9;i++){
   const x=start+i*front/9
   B(x,.571,12.045,.153,.161,3.716,pale,cornice)
   B(x,.916,12.023,.135,.16,.965,hand,6)
  }
  span(cx,front,9,(x,j,q)=>{
   B(x,.041,12.268,q-.175,.143,3.164,smoke,curtain,.171+((j*5)%9)*.079)
   B(x-.26,.13,12.213,.094,.127,3.205,concrete,6)
   if(j%3!==1)B(x+.461,.159,12.336,.741,.186,2.328,j%2?0x7f8984:0x9eaaa5,curtain,.318)
   B(x-.012,.109,14.565,q-.218,.166,.093,hand,6)
   if(j%3===0)B(x+.599,.313,12.144,.723,.429,.634,concrete,condenser)
  })
  B(cx,.416,11.798,front+.116,1.132,.257,concrete,6)
  B(cx,.961,11.734,front+.167,.286,.342,warm,6)
  B(cx,.419,15.537,front+.129,1.094,.232,concrete,6)
  B(cx,.929,15.729,front+.195,.231,.391,warm,6)
  for(let y of [12.433,12.893])B(cx,.941,y,front-.022,.066,.063,iron,cornice)
  const side=w-front
  B(front*.5,.013,11.937,side,.12,3.785,concrete,stone)
  span(front*.5,side-.247,3,(x,i,q)=>B(x,.097,12.662,1.989,.128,2.439,smoke,sash,.273+i*.225))
  for(let x of [front-w*.5+.164,w*.5-3.449]){
   B(x,.232,.321,.412,.583,15.663,pale,stone)
   B(x,.165,15.911,.548,.737,.21,concrete,cornice)
  }
  const door=w*.323
  portal(door,.142,.304,3.873,4)
  B(door,1.046,3.471,5.244,2.171,.143,iron,6)
  B(door,1.081,3.633,5.319,2.071,.109,0x809496,pane,.168)
  for(let i=-2;i<=2;i++)B(door+i*1.217,1.207,3.394,.082,2.134,.114,iron,cornice)
  B(door,1.093,.013,5.384,2.294,.291,0xb7b4ab,stone)
  B(door,2.381,.018,5.862,.426,.147,concrete,stone)
 })
 // 东端在三层平台前折向北侧，属于北塔的楼梯落在平台上。
 edge(D,hinge,w=>{
  B(.009,.048,.257,w-.013,.164,15.434,0x777b7c,stone)
  B(.03,.186,15.716,w+.137,.36,.349,brick,cornice)
  glassWall(.005,.134,12.608,w-.836,2.512,8,2,0x7f9090,.462)
  for(let j of [-1,1])B(j*(w*.5-.469),.178,12.484,.461,.284,2.916,pale,stone)
  for(let j of [-1,0,1])B(j*1.954,.243,12.597,.147,.211,2.695,iron,6)
  for(let f=0;f<3;f++)span(.314,w-1.177,3,(x,i)=>{
   B(x,.126,.921+f*p,1.359,.197,2.741,smoke,sash,.274+((f*3+i)%5)*.107)
   B(x,.211,.798+f*p,1.495,.272,.138,hand,6)
   if(f===2&&i===2)fan(x-.47,.421,.832+p*f,.867)
  })
  B(-2.601,.179,.149,.127,.246,12.389,hand,6)
 })
 // a157 从图书馆西侧回看，窄高窗嵌在上部浅墙里，西端深红短墙没有跟着开窗。
 edge(G,J,w=>{
  const strip=w-8.971,cx=-4.446
  B(cx,.044,8.007,strip,.133,7.796,0xcbccc6,stone)
  B(0,.067,15.746,w+.128,.379,.332,brick,cornice)
  span(cx,strip-.73,16,(x,j)=>{
   for(let f=2;f<4;f++){
    B(x,.11,f*p+.403,.897,.147,3.275,0x374953,curtain,.217+((j+f*3)%8)*.099)
    B(x,.19,f*p+2.074,.924,.064,.081,hand,6)
   }
   if(j%4===3)B(x,.182,11.409,.873,.193,.182,concrete,6)
  })
  B(cx,.149,11.826,strip,.123,.108,0x999f9a,6)
  span(cx,strip-.613,10,(x,j)=>{
   if(j===3)portal(x,.129,.185,2.019,2)
   else B(x,.086,.836,1.483,.148,2.734,smoke,sash,.35+j*.041)
   B(x,.109,4.409,2.354,.185,3.135,smoke,curtain,.248+j*.051)
  })
  // 下两层的暗窗藏在浅色玻璃檐内，方柱与楼上窄高窗的竖向分格并不相同。
  span(cx,strip-.613,10,(x,j,q)=>{
   B(x,.181,4.254,.059,.124,3.394,0x526a6e,6)
   B(x,.193,6.537,2.362,.164,.077,0x5f797b,6)
   B(x+q*.46,.19,.238,.16,.418,7.496,0x6b7e7d,6)
  })
  // 101 秒北立面近景可辨下两层浅檐与玻璃、砖红外廊井和右侧竖框。
  B(w*.5-4.462,.052,7.889,8.819,.143,7.912,brick,fired)
  B(w*.5-4.452,.126,11.652,8.839,.193,.284,0x8a8d85,cornice)
  B(w*.5-.689,.166,.073,.785,.37,15.682,warm,fired)
  B(w*.5-.342,.607,.076,.201,.238,15.392,iron,cornice)
  B(w*.5-.941,.521,7.456,.427,.587,8.163,0x854137,fired)
  for(let j=0;j<5;j++){
   B(w*.5-6.204,.179,8.652+1.218*j,5.266,.252,.237,0x703730,6)
   B(w*.5-2.393,.162,8.661+1.241*j,.208,.13,.413,0x61322e,6)
  }
  glassWall(w*.5-4.421,.103,.412,6.44,6.941,5,3,0x3b525b,.41)
  for(let y of [3.907,7.747]){
   B(cx,.389,y,strip-.523,.867,.155,concrete,6)
   B(cx,.841,y-.102,strip-.561,.214,.241,0x75888a,6)
   B(cx,.675,y+.129,strip-.601,.943,.104,0x8cacac,pane,.313)
   for(let j=0;j<=12;j++)B(cx+strip*.937*(j/12-.5),.366,y-.341,.127,.671,.294,hand,6)
  }
 })
 // 西南角蓝灰色矮楼与两条桥搭接。楼上白顶和红墙的高低差在 a92 可见。
 edge(A,B0,w=>{
  // 601 来的桥只接南面左半；向东折去的一半仍可见蓝檐下的玻璃。
  B(-1.498,.051,.227,4.966,.139,11.557,0x707576,stone)
  B(.91,.119,.246,.418,.336,11.727,0x535d61,cornice)
  for(let f=0;f<3;f++){
   const y=p*f+.903
   glassWall(2.443,.094,y,2.536,2.687,3,2,0x476774,.338+f*.144)
   if(f===2)B(2.428,.211,y+1.491,2.595,.178,.997,0x9eaaa4,curtain,.372)
  }
  for(let y of [4.226,8.053])portal(-.956,.147,y,1.813,2)
  B(2.428,.197,11.236,3.184,.473,.791,0x2c6782,6)
  for(let s of duo)B((w*.5-.153)*s,.119,.174,.268,.341,11.183,concrete,stone)
 })
 edge(B0,C,w=>{
  B(0,.048,.122,w,.103,11.745,mid,stone)
  for(let f=0;f<3;f++)glassWall(.117,.173,p*f+.66,w-1.257,2.885,3,2,0x475961,.263+f*.174)
  B(0,.127,11.156,w,.21,.873,0x305a6b,6)
 })
 edge(J,A,w=>{
  B(.012,.051,.297,w-.019,.162,11.712,mid,stone)
  for(let y of [4.228,8.053])portal(-4.137,.112,y,1.874,2)
  for(let f of [0,1,2])span(2.63,w-5.621,4,(x,j)=>{
   thin(x,.136,f*p+.613,1.084,2.867,.198+((j+f*4)%6)*.119,j===2)
  })
  B(0,.063,11.831,w+.113,.294,.227,warm,6)
 })
 edge(L,K,w=>{
  B(0,.086,12.113,w,.104,3.537,0xa7aca9,stone)
  glassWall(0,.14,12.229,w-.469,3.106,6,2,0x688087,.386)
  B(0,.172,15.634,w+.165,.282,.385,warm,6)
 })
 // a91 从南边只能认出四只。a101.8 从北边能分辨前后相错的两排，共九只。
 // 靠院的一排略偏西，另外四只偏东，斜面朝南，双扇玻璃朝北。
 slab(high,15.781,.125,0x92918a,0x747675)
 edge(C,D,w=>{
  for(const x of [-6.416,-1.188,4.613,10.592])studioLantern(x,-2.443,15.868,1.934,2.971,1.768)
  for(let j=0;j<7;j++)B(-16.194+j*4.662,-3.137,15.889,.118,5.382,.154,0x777873,6)
  for(let j=0;j<2;j++)B(-2.417,-1.187-2.617*j,15.886,29.221,.104,.143,0x82857e,6)
 })
 edge(G,J,w=>{
  for(const x of [-13.764,-7.124,-1.861,4.837,8.418])studioLantern(x,-1.963,15.873,1.919,2.933,1.722,PI)
  for(let j=0;j<2;j++){
   const x=w*.5-1.874-j*4.085
   B(x,-2.208,15.837,1.316,2.759,1.517,warm,fired)
   B(x,-2.081,17.313,1.453,2.851,.129,0xc2b9ad,cornice)
   B(x,-.832,16.38,1.126,.115,.667,iron,screenWall)
  }
 })
 edge(D,hinge,w=>{
  B(0,-.141,15.856,w+.014,.301,.313,0x8e5340,cornice)
  for(let j=0;j<3;j++)B(-.168+j*.847,-1.112,15.881,.761,.561,.947,pale,condenser)
 })
 for(let [a,b] of [[A,B0],[B0,C],[L,A]])edge(a,b,w=>{
  B(0,-.137,12.203,w+.066,.284,.226,0xc7c5b9,6)
 })
}

// 东北端从院内看是整面深玻璃，从共青广场西侧看则是白边窗和向内收的斜角。
// a100.66 可数出东墙上方三排挑窗，a101.186 的北侧玻璃可辨六道层间线。
function artStudioTower(){
 const {face4,beam}=enlingCurves()
 const {glassWall,thin,portal}=studioFacade()
 const ash=0x747576,dark=0x4e5255,slate=0x626568,blue=0x384e58,pearl=0xe7e7dc
 const frame=0xdee1db,concrete=0xb0b0a8,stonework=0x939695,smoke=0x3c474b,red=0x904c41
 const iron=0x393f42,metal=0x727a7c,white=0xd6dcda
 const d=9.412,width=d-.138,rise=3.873,top=23.571
 const slope=y=>26.371-.16672*y
 // 北面逐层收进的玻璃外廊。灰楼板挑过墨色竖挺，边墙和端部玻璃同坡。
 B(17.539,-d*.5,.327,9.635,d,top-.461,dark,stone)
 for(let f=0;f<6;f++){
  const y=.364+f*rise,t=y+rise,a=slope(y),b=slope(t),r=b-22.023
  B(22.071+r*.5,-d*.5,y-.055,r-.306,d-.284,rise+.086,smoke,stone)
  B(a-.119,-d*.5,y-.247,.693,d+.291,.417,0x43494b,cornice)
  B(a+.224,-d*.5,y+.079,.123,d+.377,.133,slate,6)
  for(let s of [0,-d]){
   const A=[22.132,y-.097,s],Q=[a,y-.097,s],R=[b,t-.097,s],S=[22.132,t-.097,s]
   if(s===0)face4(A,Q,R,S,dark,6)
   else face4(Q,A,S,R,dark,6)
  }
  const panel=(l,h,z1,z2,c,k,v)=>{
   const P=(q,z)=>[slope(y+q)-.057,y+q,z]
   face4(P(l,z1),P(l,z2),P(h,z2),P(h,z1),c,k,v)
  }
  panel(.074,rise-.102,-.074,-d+.074,0x29444e,curtain,.143+.09*((f*7)%5))
  for(let k=0;k<=10;k++){
   const z=-.067-k*width/10
   beam([a+.018,y+.019,z],[b+.033,t-.081,z],k%5?.069:.159,iron)
   if(k===10)continue
   if((f+2*k)%7===0)panel(1.473,3.221,z-.084,z-width/10+.093,0x688185,curtain,.487)
  }
  B(slope(y+2.716),-d*.5,y+2.694,.153,width,.103,iron,6)
  // 空调机挂在窗外，不另加一层走道。挑板按可见位置交错布置。
  for(const k of [[1,5,8],[1,6,8],[2,8],[1,3,8],[4],[2,3]][f]){
   const z=-(k+.481)*width/10-.046,x=a-.049
   B(x+.157,z,y+.224,.657,.823,.819,f%2?concrete:white,condenser,0,H)
   B(x+.199,z,y+.174,.562,.936,.089,metal,6)
  }
 }
 // 斜墙的两端是通高深色收框。最东边的折面下半另留一扇窄窗。
 for(const z of [-.016,-d+.011]){
  const n=z<-.1?-1:1
  beam([slope(.299),.316,z],[slope(top),top,z],.193,0x464a4b)
  for(let f=0;f<6;f++){
   const y=.327+f*rise
   B(slope(y)-.039,z+n*.045,y-.219,.536,.183,.324,metal,6)
  }
 }
 // 东面方窗交错着倒 L 形白框，边缘的几扇只在照片的下半露出。
 function square(x,y,k,f,n=1){
  const w=1.488*n,h=2.185
  const v=.151+((f*4+k*3)%11)*.066
  B(x,.053,y,w+.104,.18,h+.137,0x465358,stone)
  B(x,.165,y+.139,w-.066,.146,h-.157,[blue,0x607076,0x53717b,0x415860][(k+f)%4],curtain,v)
  B(x,.239,y+h-.644,w-.049,.081,.081,iron,6)
  B(x-.091,.242,y+.121,.074,.059,h-.134,iron,6)
  if((k+f)%3===1){
   B(x+w*.219,.217,y+.169,w*.441,.083,1.367,0x93a29f,curtain,.428)
   B(x+w*.219,.239,y+1.572,w*.479,.072,.08,iron,6)
  }
  const broad=(k+2*f)%4!==1||f===5
  B(x,.31,y-.032,w+.144,.482,.138,broad?frame:stonework,6)
  if(broad){
   B(x+w*.5+.043,.283,y-.026,.145,.416,h+.382,frame,6)
   B(x+.016,.287,y+h+.202,w+.168,.414,.157,pearl,6)
  }else B(x,.126,y+h+.201,w+.11,.13,.096,concrete,6)
 }
 for(let f=0;f<6;f++){
  const y=.991+rise*f
  for(let i=0;i<3;i++)square(16.607+i*2.34,y,i,f)
  if(f<3)square(23.544,y,3,f,.881)
 }
 B(23.168,.051,12.657,.95,.18,2.236,0x304851,sash,.351)
 B(23.113,.143,12.512,1.126,.282,.131,white,6)
 B(23.04,.156,15.069,1.301,.179,.524,0xcbc5b9,stone)
 B(22.688,.118,14.438,.417,.186,.701,0xc5c1b8,stone)
 // 西侧朝着 604。通长阴影里只能看清分层，背面小窗按东侧开间收窄。
 for(let f=0;f<6;f++){
  const y=f*rise+.994
  for(let i=0;i<4;i++){
   const x=13.871+i*2.248
   B(x,-d-.078,y,1.454,.188,2.395,blue,sash,.213+.103*((f+3*i)%5),PI)
   B(x,-d-.113,y-.084,1.616,.279,.111,stonework,6)
  }
  B(17.527,-d-.114,y+2.722,9.548,.227,.139,slate,cornice)
 }
 // 南面退下去三层，蓝绿玻璃角窗朝向平台。台阶上有折返外梯和紧挨的三只小外机。
 B(11.182,-4.613,.307,8.469,9.281,11.723,ash,stone)
 B(8.316,-4.659,.261,2.681,9.517,11.688,concrete,stone)
 B(11.184,-4.686,11.987,8.464,9.433,.17,0x676963,roof)
 B(12.494,.03,11.821,5.902,.314,.338,red,6)
 for(let i=0;i<3;i++)for(let f=0;f<3;f++)square(10.538+i*2.173,.971+rise*f,i+5,f)
 for(let f=0;f<3;f++){
  if(f)thin(8.347,.112,.924+f*rise,1.166,2.497,.519-.088*f,f===1)
  else portal(8.141,.108,.214,1.912,2,3.19)
  B(11.324,-9.314,.806+f*rise,6.863,.167,2.652,blue,curtain,.258+.103*f,PI)
  for(let j=0;j<5;j++)B(8.698+j*1.325,-9.425,.747+f*rise,.118,.179,2.764,stonework,6)
 }
 B(8.063,1.014,3.519,3.747,2.12,.131,metal,cornice)
 B(8.049,1.062,.036,3.334,2.218,.185,concrete,stone)
 for(let j=0;j<3;j++){
  B(10.499+j*.903,-.631,12.131,.819,.553,.852,white,condenser)
  B(10.499+j*.903,-.616,12.95,.829,.597,.065,frame,6)
 }
 for(let f=3;f<6;f++){
  const y=.445+rise*f
  glassWall(14.036,.136,y+.246,2.536,3.353,3,2,0x547984,.291+f*.061)
  B(14.036,.23,y+.131,2.707,.292,.191,frame,cornice)
  at(12.691,-4.701,-H,()=>{
   glassWall(3.026,.149,y+.264,3.349,3.321,4,2,0x537580,.281+f*.066)
   B(3.072,.211,y+.129,3.554,.311,.193,frame,cornice)
   B(.961,.151,y-.024,.715,.343,3.832,dark,stone)
   if(f>3)portal(-.671,.163,y-.052,1.282,2,2.729)
  })
 }
 B(12.611,.059,12.09,.246,.404,11.396,metal,cornice)
 B(15.387,.158,12.108,.153,.459,11.422,stonework,cornice)
 at(12.664,-6.038,-H,artWingStair,11.717)
 // 北边斜墙下的石台被树荫遮住一头。横铺的三道窄石条于转角前收住。
 B(26.706,-4.268,.022,1.402,5.663,.399,0x797e7c,stone)
 for(let i=0;i<3;i++)B(27.557+.329*i,-4.23,.011,.342,5.974+.289*i,.319-.099*i,i%2?0xb3b7b1:0xa6aca7,stone)
 for(let s of duo)B(26.843,-4.235+2.845*s,.018,1.737,.234,.565,0x686f6c,stone)
 // 低矮红色女儿墙在北侧斜檐上收口，检修口靠西，顶部仍然平坦。
 B(17.521,-d*.5,23.377,10.049,d+.254,.263,red,cornice)
 B(17.517,-d*.5,23.608,9.644,d-.264,.137,0x827e78,roof)
 for(let z of [-.188,-d+.182])B(17.545,z,23.686,9.876,.212,.219,dark,6)
 for(let i=0;i<4;i++)B(13.761+2.238*i,-d*.5,23.704,.089,d-.531,.113,stonework,6)
 B(19.453,-7.622,23.706,3.909,1.781,.241,0x393d40,screenWall)
 B(15.492,-5.641,23.731,1.873,1.072,.277,0x74797b,roof)
}


// 601 东翼的钢梯。a104.83 从钟塔上方能看见一整段返折梯，
// 接入三层桥的东侧。树冠遮住的下段沿同一柱跨延续。
function artWingStair(){
 const rail=0xafb5b3,riser=0x878984,iron=0x424b4e
 for(let x of [-3.144,.191])for(let z of [.477,2.277]){
  B(x,z,.043,.142,.157,x<0?6.334:8.108,iron,cornice)
  B(x,z,.036,.347,.321,.217,0x9b9d98,stone)
 }
 for(let i=0;i<4;i++){
  const s=i%2===0?-1:1
  const y=.437+i*1.927,z=s<0?1.946:.846
  const x0=s>0?-2.292:.151,x1=s>0?.151:-2.292
  for(let k=0;k<11;k++){
   const u=(k+.5)/11,x=lerp(x0,x1,u),h=y+1.927*(k+1)/11
   B(x,z,h-.171,.239,1.077,.181,riser,stone)
  }
  for(let j of duo){
   const f=z+j*.477
   overheadBar(x0,f,y-.036,x1,f,y+1.897,.104,iron)
   for(let off of [.556,.964])overheadBar(x0,f,y+off,x1,f,y+1.927+off,.063,rail)
   for(let k=0;k<4;k++){
    B(lerp(x0,x1,k/3),f,y+1.927*k/3-.039,.063,.069,1.009,rail,cornice)
   }
  }
  if(i%2===0){
   B(-2.767,1.402,y+1.751,1.113,2.206,.197,riser,stone)
   for(let u of [.441,.911])B(-3.214,1.424,y+1.927+u,.067,2.151,.062,rail,cornice)
   for(let q of [.432,1.48,2.354])B(-3.215,q,y+1.902,.062,.067,.975,rail,cornice)
  }else{
   B(.628,1.41,y+1.741,1.281,2.213,.187,riser,stone)
   for(let x of [.037,.962])B(x,2.459,y+1.897,.065,.067,.993,rail,cornice)
   for(let h of [.533,.915])B(.513,2.459,y+1.931+h,.998,.058,.063,rail,cornice)
  }
 }
 B(.608,1.4,.059,1.308,2.224,.406,0xb5b5ad,stone)
}


// 音乐广场一侧的入口。2011、2012、2017 年展览和采风活动照片中
// 都能认出白柱之间的玻璃雨篷和弧形台阶，活动横幅不常设。
function artExhibitionEntry(w){
 const {span,glassWall}=studioFacade(),{arc}=enlingCurves()
 const pale=0xd9dad1,stonework=0xbdbeb6,steel=0x48545a,metal=0x778380,strip=0x9ca4a1
 const shoulder=0x868e8d,paneCol=0x657981,transom=0xadb6b4
 const step=.896,sky=4.664
 // 主门两侧和楼上工作室的高窗，上亮为浅色玻璃，暗色活扇靠一边。
 span(0,w,9,(x,j,q)=>{
  for(let f=0;f<3;f++){
   if(f===0&&j>=3&&j<=5)continue
   const y=[.615,4.629,8.592][f],h=f?3.557:3.651
   const flip=(j+f)%2===0?1:-1
   const curtainTone=[0x86908b,0x5e7076,0x768586,0x778992,0x657981,paneCol][(j*7+f*5)%6]
   B(x,.038,y,q-.101,.177,h,curtainTone,curtain,.227+((j*3+f*5)%11)*.063)
   B(x,.098,y-.114,q-.107,.203,.179,0xa7aaa3,6)
   if(f&&j%3===f){
    B(x+q*.21*flip,.139,y+.031,q*.379,.054,h-.742,0x979996,curtain,.414)
    for(let i=-1;i<=1;i++)B(x+q*.21*flip+.149*i,.167,y+.024,.059,.053,h-.73,0xa2a59f,6)
   }
   B(x,.148,y+h-.591,q-.113,.104,.573,transom,curtain,.209)
   B(x,.158,y+h-.647,q-.104,.147,.107,steel,6)
   B(x+.008,.172,y,.064,.147,h,steel,6)
   B(x+q*.21*flip,.152,y+.853,q*.346,.188,.087,strip,6)
   if(f===1||f===2&&j%2===1){
    B(x-q*.22*flip,.167,y+1.102,q*.386,.148,1.185,0x283b42,curtain,.342)
    B(x-q*.22*flip,.243,y+1.029,q*.392,.271,.082,steel,6)
    B(x-q*.22*flip,.204,y+2.256,q*.392,.184,.076,strip,6)
    B(x-q*.22*flip,.217,y+.147,q*.409,.088,.051,steel,6)
    for(let k=-1;k<=1;k++)B(x-q*.22*flip+k*.131,.202,y+.178,.031,.051,.816,strip,6)
   }
   if(f===1&&(j<2||j>6)){
    B(x,.423,y-.089,q-.237,.629,.696,0x737e80,screenWall)
    for(let s of duo)B(x+s*(q*.26),.349,y-.343,.081,.487,.338,steel,6)
    for(let k=0;k<4;k++)B(x,.752,y-.033+.145*k,q-.251,.087,.056,strip,6)
   }
  }
  B(x-q*.5,.197,.116,.247,.426,12.127,pale,stone)
 })
 B(w*.5,.197,.116,.247,.426,12.127,pale,stone)
 B(0,.186,.035,4.739,.468,sky-.126,shoulder,stone)
 glassWall(0,.475,step,4.042,3.403,4,2,0x344c54,.517,steel)
 for(let s of duo){
  B(s*2.074,.482,step,.212,.337,3.563,pale,stone)
  B(s*.076,.663,step+.21,.063,.076,2.175,metal,6)
  B(s*2.082,.688,2.266,.347,.049,.463,0xe4e5df,6)
 }
 B(0,.567,3.519,4.213,.221,.173,steel,6)
 B(0,.548,4.249,4.222,.268,.223,0x797d79,stone)
 // 六根深色钢挑梁托着五格玻璃，玻璃边缘有可见的方形驳接件。
 for(let j=0;j<6;j++){
  const x=(j-2.5)*1.206
  B(x,1.594,sky-.164,.123,3.296,.177,steel,cornice)
  B(x,.226,sky-.384,.182,.456,.548,metal,6)
  for(let z of [1.259,2.924]){
   B(x,z,sky+.016,.101,.137,.31,strip,6)
   B(x,z,sky+.293,.32,.082,.064,metal,6,0,.561)
   B(x,z,sky+.32,.311,.092,.057,metal,6,0,-.561)
  }
 }
 for(let j=-2;j<=2;j++){
  const x=j*1.206
  B(x,1.946,sky+.092,1.204,3.117,.083,0x9cbbaf,6,.251+j*.039)
  B(x,3.521,sky+.115,1.209,.074,.117,0xa2bfb7,6)
 }
 for(let z of [.849,1.822,2.814])B(0,z,sky-.097,6.113,.117,.118,steel,6)
 for(let j=-2;j<=2;j++)B(j*1.206,3.483,sky+.151,1.172,.111,.058,0xc3d9ca,6)
 // 数级浅色石阶横向微弯，两端接矮花台。台阶宽度相邻只差一块石材。
 at(0,-17.973,0,()=>{
  arc(-.247,.247,15,17.307,20.299,.018,step,stonework,0xb4b3aa,stonework)
  for(let j=0;j<6;j++){
   const r=20.242+.298*j,y=.772-.132*j
   arc(-.247,.247,15,r,r+.302,.014,y,0x9b9f9d,j%2?0xc3c1b6:0xbfbdb1,stonework)
   arc(-.247,.247,15,r+.261,r+.334,y-.073,y+.012,0xa0a49f,0xd0d1c7,stonework)
  }
 })
 B(0,.642,.041,9.522,1.382,.796,stonework,stone)
 for(let s of duo){
  at(5.226*s,1.273,.245*s,()=>{
   const before=seed
   if(s>0)tree(.785,1.762,4.218,.319,{crown:.743,trunk:.618})
   else tree(-.921,1.742,3.918,.634,{crown:.789,trunk:.631})
   seed=before
   B(s*.076,-.258,.018,.277,3.318,.926,0xb6b8ad,stone)
   B(s*.084,-.248,.913,.334,3.351,.093,0xd4d3c9,6)
   B(s*.721,-.36,.039,1.391,2.911,.311,stonework,stone)
   for(let j=-1;j<=1;j++){
    B(s*.769,j*.938-.242,.313,1.093,.979,.617,0x6e473a,64,.176+j*.023)
    B(s*.719,j*.944-.267,.793,1.008,.897,.295,0x89503f,64,.294+j*.043)
   }
  })
 }
}
function artPentagon(){
 const {edge,slab,span,glassWall,thin,fan,machine,portal}=studioFacade()
 const {face4,beam}=enlingCurves()
 const ash=0x858d8b,white=0xe3e4df,pearl=0xd7d8d1,slate=0x555d5e
 const brick=0xb85d43,lintel=0xa05643,g=0x47606c,metal=0x657271
 // 原点落在五边形厅里。东翼比西翼短，两个入口角向北张开。
 const P=[[16.486,-19.763],[8.835,-20.398],[7.089,-10.069],[-7.095,-10.668],
          [-12.661,-25.087],[-19.244,-22.514],[-11.89,3.406],[-.598,12.402],[12.494,4.924]]
 const court=[P[2],P[3],P[6],P[7],P[8]]
 const inside=court.map(([x,z])=>[x*.819-.037,z*.819-.018])
 const crest=12.44,h1=16.006
 cover(0,-.052,19.427,17.342)
 cover(-12.038,-11.477,6.846,25.231,.317)
 cover(10.673,-7.709,7.323,24.144,-.157)
 slab(P,.021,.403,0x636966,slate)
 slab(P,.419,crest-.421,0xc9c8bd,ash)
 B(-.01,-1.385,.042,16.142,15.281,12.261,slate,stone)
 B(-11.915,-11.497,.034,6.768,25.216,12.301,ash,stone,0,.317)
 B(10.658,-7.699,.018,7.277,24.212,12.293,ash,stone,0,-.157)
 B(-.757,6.01,.022,7.849,5.918,12.302,ash,stone)
 for(let i=0;i<P.length;i++)edge(P[i],P[(i+1)%P.length],w=>{
  B(0,-.149,12.28,w+.112,.424,.341+.009*(i%3),white,cornice)
  B(0,-.17,12.581,w+.136,.38,.093+.008*(i%3),0xc2c6bf,6)
  if(i===2){artExhibitionEntry(w);return}
  // 连桥尽头为两翼窄面，朝向音乐广场的是另一排细柱与玻璃。
  if(i===0){
   B(0,.047,.323,w-.036,.126,11.999,slate,stone)
   for(const y of [.412,4.292,8.104])portal(2.174,.176,y,1.983,2,3.201)
   at(-.266,0,0,artWingStair)
   return
  }
  if(i===4){
   B(0,.047,.323,w-.036,.126,11.999,pearl,stone)
   for(let f=0;f<3;f++){
    const y=[.412,4.292,8.104][f]
    if(f===0)portal(.449,.176,y,1.983,2,3.201)
    else glassWall(.427,.164,y+.318,2.027,2.821,2,2,g,.237+f*.196)
    thin(-1.974,.164,y+.424,1.526,2.688,.193+f*.212,f===1)
   }
   return
  }
  if(i===1||i===3){
   const n=i===1?6:8
   // 西翼靠外的一截有独立的小玻璃棚，未见跨到 602 的西桥。
   span(0,w,n,(x,j,q)=>{
    for(let f=0;f<3;f++){
     if(i===3&&f===0&&j===6)portal(x,.151,.122,q-.33,2,3.337)
     else thin(x,.041,.561+f*3.986,q-.241,3.578,.149+((f*3+j)%7)*.117,(j+f)%3===1,g)
     B(x,.116,3.398+f*3.986,q-.24,.181,.072,metal,6)
    }
    B(x-q*.5,.209,.173,.258,.565,12.133,white,stone)
    if(j%4===1&&!(i===3&&j===5))fan(x,.353,4.328)
   })
   if(i===3){
    const x=w*.311
    B(x,1.045,.014,3.641,2.194,.116,0xb9beb7,stone)
    B(x,1.076,3.781,4.028,2.149,.107,0x92aaac,pane,.367)
    for(let j=0;j<4;j++){
     const a=x+(j-1.5)*1.218
     B(a,1,3.658,.114,1.991,.134,0x576467,cornice)
     B(a,1.886,3.753,.157,.148,.229,0xb0bcb6,6)
    }
    B(x,1.274,3.678,3.784,.113,.115,metal,6)
   }
   return
  }
  if(i===5||i===8){
   const long=i===5
   const n=long?12:11
   const atFin=long?-w*.219:w*.184
   for(let f=0;f<3;f++){
    const y=.493+f*4.016
    span(0,w-.34,n,(x,j,q)=>{
     if(f===0&&j===(long?3:8))portal(x,.129,.226,1.823,2,3.257)
     else B(x,.022,y+.207,q*.776,.169,3.121,g,sash,.219+((f*7+j)%13)*.043)
     B(x,.13,y+.058,q*.818,.242,.13,0xadb5b3,6)
     if(f>0&&j%5===2)fan(x+.427,.356,y+.207)
    })
   }
   B(0,.119,11.816,w+.071,.241,.294,lintel,6)
   for(let j=0;j<5;j++)B(atFin+(j-2)*.839,.35,.106,.31,.767,12.47,white,cornice)
   // 西南角长藤沿着少数窗列攀上屋顶，留出树荫之外的浅色墙柱。
   for(let k=0;k<(long?5:2);k++)ivy((long?1:-1)*(w*.5-.821-k*1.361),.275,k,long?11.941:6.018)
   return
  }
  // 南端两幅玻璃墙由白色细柱贯穿三层，侧翼的明窗与它并不等宽。
  glassWall(0,.089,.512,w-.085,11.665,12,3,0x39505a,.351)
  for(let j=0;j<7;j++)B((j/6-.5)*w,.332,.132,.295,.541,12.386,white,stone)
  for(let y of [4.322,8.339])B(0,.222,y,w,.238,.167,white,6)
  const west=i===6
  for(let j=0;j<9;j++){
   const x=(j-4)*w*.106
   if(west||j===1||j>6)ivy(x,.547,j+14*i,west?12.279:7.214)
  }
 })
 function ivy(x,z,k,h){
  const t=h*(.876+.111*sin(k*4.134))
  for(let j=0;j<6;j++){
   const q=k*3.815+j*2.17
   const b=x+.146*sin(q),a=z+.097*cos(.945*q)
   B(b,a,.113+t*j/6,1.391+.291*sin(q+.473),.429+.071*cos(q),t*.181,0xa9c5a1,65,.207+.101*cos(q))
   if(j%2===0)B(b+.627*cos(q),a+.108,t*(j+.43)/6,.634,.405,t*.132,0xcfd3bb,65,.293+.142*sin(q))
  }
 }
 // 中间红砖鼓座只占屋面的一部分；浅蓝灰的五坡金属顶收在同一个顶点。
 // 阶面做成五个独立的缓坡，对准红砖墙角，在院内也能看出金属包边。
 slab(inside,crest-.024,h1-crest,0x898986,brick)
 const outer=inside.map(([x,z])=>[x*1.018,z*1.018])
 slab(outer,h1-.031,.188,pearl,white)
 const apex=[-.184,17.977,-.644]
 for(let i=0;i<5;i++){
  const a=outer[i],b=outer[(i+1)%5]
  const u=[a[0],16.145,a[1]],v=[b[0],16.145,b[1]]
  const c=[0x97acb6,0x90a6b4,0x91a8b7,0xa9bbbf,0x95adb9][i]
  face4(u,v,apex,apex,c,roof)
  beam(u,apex,.149,0xd7ded9)
  beam(u,v,.138,0xc8d5d5)
  edge(a,b,w=>{
   B(0,-.607,12.416,w*.929,1.057,3.465+.009*(i%3),brick,fired)
   B(0,.048,15.697,w+.023,.157,.117,0xa35a41,cornice)
  })
 }
 B(-.184,-.644,17.853,.454,.476,.231,0xcbd4d3,cornice)
 // 东侧红砖鼓座和白翼之间是一道抬高的带窗机房。浅灰屋面能看出并排的短跨。
 edge(P[8],P[2],w=>{
  B(.642,-.242,12.398,w-2.254,2.926,1.693,pearl,stone)
  B(.647,-.255,14.058,w-2.093,3.083,.148,0xb0b2ac,roof)
  for(let j=-4;j<=4;j++)B(.643+j*1.591,-.251,14.168,.077,3.07,.095,0xcccfc8,6)
  for(let x of [-4.982,-2.881,-1.543,1.024,2.611,5.301])glassWall(x,1.217,12.649,1.044,1.166,2,1,slate,.235)
 })
 for(let [x,z]of [[-15.602,-17.118],[-14.444,-17.401],[10.673,-11.105],[11.887,-10.913],[12.058,-16.544]])machine(x,z,12.412,.887)
 for(let j=0;j<3;j++)B(-10.643+j*.789,3.049+j*.613,12.404,.771,1.077,.773,slate,screenWall,0,-.681)
 B(-.211,-9.366,12.419,6.211,.491,.358,0xb9c1bc,cornice,0,-.042)
}


// 601 北门朝向音乐广场。卫星图上能看出同心铺地和两翼内侧的短铺道，
// 弧心与分缝按门前弧阶估排。林荫道和广场之间不加封闭门墙。
function artSquare(){
 const saved=seed
 const slab='#c4c0b6',path='#b0b0a8',light='#ded6c7',dark='#89877f',grass='#95af6b'
 rect(-130.574,-39.704,44.552,19.637,'#c3c2b6',0,.672)
 rect(-128.755,-26.817,41.498,15.676,grass,0,1.536)
 rect(-129.589,-47.561,4.679,7.14,'#b7b4ab',0,.271)
 rect(-129.68,-46.804,6.053,3.104,slab)
 rect(-98.446,-34.613,28.541,21.716,grass,0,2.447)
 track([[-150.622,-35.355],[-127.668,-35.355],[-109.043,-35.366]],3.862,slab,null,true)
 track([[-107.023,-51.332],[-108.165,-41.618],[-106.119,-26.571],[-103.424,-16.11]],2.723,path,null,true)
 track([[-150.417,-33.395],[-151.284,-23.376],[-151.103,-10.153],[-151.129,4.461]],2.446,path,null,true)
 fill([[-150.683,-21.074],[-122.368,-22.698],[-112.253,-15.456],[-102.881,-5.213],[-97.974,26.673],[-106.625,34.986],[-120.14,38.212],[-134.014,30.875],[-140.272,15.513],[-148.511,9.051]],slab)
 track([[-141.852,-25.078],[-116.443,-27.88]],2.139,slab,null,true)
 track([[-119.226,-26.714],[-114.831,-12.872]],1.993,slab,null,true)
 track([[-146.224,-34.373],[-140.045,-20.428]],3.944,'#a9a79b',null,true)
 track([[-122.431,-14.496],[-111.318,-12.167]],3.74,'#ada69b',null,true)
 track([[-155.912,-1.578],[-130.269,-1.718],[-116.547,-1.351]],6.284,slab,null,true)
 track([[-107.801,-14.51],[-71.667,-27.014],[-79.728,-48.416]],9.822,'#b7b6ac')
 // 603 折角外侧绕出一块长树池，路口在人行入口处分开。
 fill([[-97.789,-6.023],[-76.183,-14.912],[-75.315,-10.533],[-89.887,-4.21],[-91.131,14.932],[-91.723,27.01],[-98.298,29.426]],grass)
 track([[-104.496,-1.46],[-107.348,4.011]],4.065,'#a4a396',null,true)
 track([[-95.847,-5.716],[-68.788,-17.14]],4.648,'#c4c0b7',null,true)
 track([[-71.614,-18.778],[-69.057,-14.121],[-64.499,-13.777]],3.923,'#c6c2b9')
 track([[-69.281,-28.511],[-65.443,-29.323]],3.499,slab)
 artStreetParking()
 // 浅色扇弧从展厅弧阶向院中展开，深缝仅占一小段铺石宽度。
 const cx=-118.276,cz=13.974
 for(let i=0;i<9;i++){
  const r=4.38+i*1.813,a=Math.asin(min(.942,(7.658+i*.087)/r))
  for(let [n,c,w] of [[-.145,dark,.082],[0,light,.212],[.166,'#a1988a',.059]]){
   track(oval(cx,cz,r+n,r+n,38,PI-a,PI+a),w,c,null,true)
  }
  for(let j=-4;j<=4;j++){
   const q=j*.11
   if(i===8||abs(q)>a*.891)continue
   track([[cx+sin(q)*(r+.251),cz-cos(q)*(r+.251)],[cx+sin(q)*(r+1.572),cz-cos(q)*(r+1.572)]],.043,'#a6a195')
  }
 }
 for(const [x,z,h,t]of [[-132.825,-29.143,7.039,.731],[-123.256,-29.222,8.813,.347],[-113.491,-31.031,6.419,.194],[-134.719,-3.986,6.912,.459]]){
  rect(x,z,2.651,2.651,'#8e9b79',0,.188)
  tree(x,z,h,t)
 }
 for(const [x,z]of [[-149.468,-26.239],[-149.801,-19.356],[-149.512,-12.737],[-148.551,-5.827]]){
  rect(x,z,2.617,2.617,'#818f6d',0,.12)
  tree(x,z,8.156+.594*sin(z),.312+.163*cos(z))
 }
 // 西翼正北没有另一条桥，浅坪沿林荫道向南延伸到一列短车位。
 rect(-99.37,11.258,3.739,12.451,'#91a866',.238,.778)
 rect(-144.266,11.016,11.864,23.693,'#b5b1a8',.042,.921)
 rect(-140.146,18.423,2.875,10.577,'#829d61',-.292,.771)
 rect(-144.906,10.561,5.683,14.194,'#959790',.044,.177)
 parkingBays(-144.904+2.61*cos(.044),10.526-2.61*sin(.044),5,2.758,5.219,.044+H,-1,0xe9e5d5)
 for(let i=0;i<5;i++){
  const x=-145.201+i*.119,z=3.638+i*2.755
  for(let s of duo){
   B(x-2.086,z+1.492+s*.655,.013,.206,.628,.116,0x6b6e69,stone,0,.044)
   B(x-2.086,z+1.492+s*.655,.119,.199,.213,.028,0xf1bc52,6,0,.044)
  }
  if(i===0||i===1||i===3)dushuParked(x,.049+z+1.32,.044,i===1?0xad3547:i===3?0x4a555f:0x30343c,i===1)
 }
 for(let [x,z,h,t]of [[-131.447,33.645,8.784,.495],[-125.15,35.691,7.736,.297],[-111.493,35.181,7.595,.713],[-104.593,31.444,8.374,.439]]){
  tree(x,z,h,t,{crown:.822})
 }
 seed=saved
 tree(-96.22,-38.254,8.521,.273)
 tree(-103.214,-32.115,8.091,.652)
 row(-94.83,1.25,-88.76,29.64,6.07,12,[.159,.17,.241,.702])
 row(-148.45,12.918,-149.829,28.6,4.917,10,[.243,.12,.659])
 for(let j=0;j<6;j++)tree(-93+j*5.382+(j===4?.931:0),-4.116-1.834*j,8.23+2.155*sin(j),.188+.073*j,{crown:j===3||j===4?.863:1})
 artParkingCanopy()
 artInnerGarden()
}


// a91 的 603 东侧露出一小排浅色车顶。卫星图中隔路北侧另有五个车位。
// 行车道保持在正中，端头不铺过路口。车辆颜色、停靠方向是示意。
function artStreetParking(){
 function bay(x,z,n,angle,colors){
  const c=cos(angle),s=sin(angle),step=2.663
  rect(x,z,n*step+.678,5.451,'#9b9b92',angle,.611)
  parkingBays(x+2.597*s,z+2.597*c,n,step,5.194,angle,-1,0xe9e8dd)
  for(let j=0;j<n;j++){
   const u=(j-n*.5)*step
   const a=x+(u+step*.5)*c,b=z-(u+step*.5)*s
   for(let dir of duo){
    const m=a-2.048*s+.596*dir*c,p=b-2.048*c-.596*dir*s
    B(m,p,.018,.684,.172,.107,0x666b67,stone,0,angle)
    B(m,p,.119,.222,.168,.039,0xd8b760,6,0,angle)
   }
   if(colors[j])northParkedHatchback(a+.103*s,b+.103*c,angle+(j%2?.007:-.015),colors[j])
  }
 }
 bay(-68.956,-42.346,3,H,[0xe4e4de,0x5c5550,0xc6cacb])
 bay(-45.759,-47.392,5,0,[0xe4e1db,0x3b4148,0xc6caca,0x878d8b,0xdfdfde])
}


// 603 和 604 之间的绿地。a101 有一条浅色小径对着北廊，旁边有整齐的绿篱。
// 树间看不清的支路只接现有铺地，未据此增加院门或封闭围墙。
function artInnerGarden(){
 const s0=seed
 seed=104603
 const grey='#bebeb4',asphalt='#909992',kerb=0xb5b6aa,green='#8eae64'
 function strip(ps,width,c=grey){
  track(ps,width+.478,asphalt)
  track(ps,width,c)
 }
 function edge(a,b,w=.183){
  stroke(...a,...b,.016,w,.115,kerb,stone,.053)
 }
 function low(a,b,w,h,c=0x567c43){
  const x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5
  hedge(...a,...b,w,h,c)
  soft(x,z,hypot(b[0]-a[0],b[1]-a[1]),w,atan2(a[1]-b[1],b[0]-a[0]),.819)
 }
 fill([[-107.453,-47.332],[-87.816,-47.364],[-82.612,-27.019],[-104.103,-20.975]],green)
 strip([[-107.748,-17.195],[-103.514,-18.964],[-87.318,-23.395],[-80.206,-25.496]],2.262)
 strip([[-87.638,-22.871],[-89.346,-29.427],[-92.381,-40.503],[-93.036,-51.336]],2.171)
 strip([[-106.935,-41.913],[-93.366,-41.916],[-84.763,-43.807],[-79.128,-46.121],[-75.343,-50.931]],1.947)
 strip([[-83.797,-44.258],[-81.241,-34.492],[-78.87,-26.37]],1.718)
 low([-103.338,-20.723],[-90.031,-24.327],.771,.837)
 low([-86.184,-25.447],[-81.413,-26.759],.744,.886)
 low([-93.249,-37.937],[-90.259,-26.911],.721,.843,0x64853b)
 low([-106.926,-40.126],[-94.763,-40.11],.866,.921,0x688a42)
 edge([-103.653,-20.391],[-90.181,-23.927])
 edge([-85.951,-25.031],[-81.373,-26.343])
 for(let [x,z,h,c] of [[-100.517,-44.999,7.792,.471],[-103.477,-24.544,6.881,.739],
  [-86.509,-32.379,9.165,.223],[-87.547,-37.554,8.264,.657],[-84.502,-29.138,7.927,.415],
  [-97.569,-29.657,6.853,.373],[-98.161,-33.127,4.098,.134],[-101.537,-28.195,4.213,.671]]){
  tree(x,z,h,c,{crown:.915})
 }
 for(let i=0;i<7;i++){
  const t=i*2.487
  bush(-95.466+1.731*cos(t),-35.621+1.566*sin(t),1.201+.323*sin(i),[0x789646,0x678737,0x537d41][i%3])
 }
 // 沿路树列在三处让出门洞和车位，靠北的一小片台阶在斜墙背后。
 for(const [x,z,h,t,w] of [[-65.956,-17.882,6.677,.461,.898],[-66.439,-24.916,6.398,.329,.782],
  [-67.421,-33.833,8.144,.596,.946],[-67.641,-48.376,8.531,.399,.951],[-72.417,-49.159,6.729,.327,.895]]){
  rect(x,z,1.824,2.148,'#8ca070',.04,.236)
  tree(x,z,h,t,{crown:w})
 }
 low([-67.34,-31.377],[-67.714,-37.24],.827,.643)
 low([-66.396,-47.29],[-71.539,-48.815],.912,.835,0x658842)
 edge([-66.477,-30.886],[-66.645,-37.663])
 edge([-66.49,-47.991],[-71.35,-49.516])
 seed=s0
}


// 局部 +z 指向校外。松涛街两门朝东，星湖街朝西，文景路的两门隔街相望。
// 参照 2019—2022 年沿街全景，伸缩门只拉开一段，留出贯通的步行带。
function dushuSideGate(place){
 const white=0xeeede5,cap=0xf6f5ef,slateGrey=0x555e64,light=0xbfc5c3
 const base=0x777e80,iron=0x333c40,glass=0x365565,black=0x29353b
 const saved=seed
 function tile(x,z,w,d,c,r=.18){rect(...dot(x,z),w,d,c,A,r)}
 function grill(x,z,len){
  B(x,z,.02,len,.42,.331,base,stone)
  for(let y of [.47,1.57])B(x,z,y,len,.084,.08,iron)
  lineOf(ceil(len/.51),len,u=>B(x+u,z,.28,.075,.087,1.497,iron))
  for(let s of duo)B(x+s*(len*.5-.135),z,.23,.197,.184,1.66,slateGrey)
  hedge(x-len*.46,z-.55,x+len*.46,z-.55,1.03,1.13,0x457639)
 }
 // 铰叉两边错开深度。末端带轮箱，旁边留行人净宽。
 const folding=dushuFolding
 function barrier(x,z){
  B(x,z,.021,.402,.368,1.113,slateGrey)
  B(x,z,1.124,.438,.411,.226,light)
  for(let j=0;j<8;j++)B(x,z+.158,1.348+j*.346,.098,.081,.347,j%2?0xe9ece8:0xcd5540)
  B(x,z+.219,.84,.251,.069,.122,0x69cd85,bulb,.69)
 }
 function blockSign(x,z,w,h,logo=false){
  cover(x,z,w,.882)
  B(x,z,.027,w+.114,.879,.213,0x696769,stone)
  B(x,z,.237,w,.717,h-.273,0x978e7b)
  for(let i=0;i<3;i++)lineOf(ceil(w/1.23),w,(u,q)=>{
   B(x+u,z,.236+i*(h-.257)/3,q-.025,.787,(h-.257)/3-.024,
    tint(logo?0xcab89b:0xd6c7af,1+((i*7+round(u*3))%3)*.018),stone)
  })
  B(x,z,h-.045,w+.049,.823,.079,0xe6d6ba,cornice)
  if(logo){
   lettering(x+.084,z+.432,h*.545,'苏州大学',w*.831,.994,0xe6a737,false,true,true)
   B(x-w*.5+.379,z+.418,h-.274,.584,.062,.24,0x288884)
   B(x-w*.5+.381,z+.456,h-.183,.427,.034,.052,0xd4dfcb)
  }
 }
 function windows(x,z,w,y,h,bays){
  B(x,z+.046,y,w,.147,h,glass,curtain,.53)
  B(x,z+.154,y-.098,w+.143,.319,.117,light,cornice)
  for(let j=0;j<=bays;j++)B(x+w*(j/bays-.5),z+.13,y,.071,.109,h,0x829190)
  B(x,z+.147,y+h*.679,w,.117,.086,0x809090)
  B(x,z+.176,y+h,w,.159,.077,slateGrey)
 }
 function door(x,z){
  B(x,z+.077,.104,1.01,.19,2.53,iron)
  B(x,z+.193,.487,.876,.09,1.997,glass,sash,.54)
  B(x+.33,z+.251,1.005,.046,.098,.401,light)
  B(x,z+.261,.022,1.186,.74,.118,base,stone)
 }
 function cabin(w,d,h,colour){
  cover(0,0,w,d)
  B(0,0,.018,w+.138,d+.138,.182,base,stone)
  B(0,0,.184,w,d,.776,colour===white?0x636c70:iron,stone)
  B(0,0,.954,w,d,h-.954,colour,stone)
  for(let s of duo)at(s*w*.5,0,s*H,()=>windows(0,0,d-.718,1.021,1.568,3))
  at(0,-d*.5,PI,()=>{
   windows(-.661,0,w-1.895,1.079,1.492,max(2,round(w/1.51)))
   door(w*.5-.761,0)
  })
  B(w*.5+.196,-d*.342,.291,.41,.946,.597,0xe2e0da,condenser)
 }
 // 星湖街和二期松涛街的岗亭都有挑向车道的厚白框，层高和开间不同。
 function boxedBooth(x,z,west){
  const w=west?4.611:5.52,d=west?4.326:4.594,k=w*.5,f=d*.5
  at(x,z,0,()=>{
   cabin(w,d,3.111,white)
   windows(west?-.57:-.668,f,w-(west?1.843:2.11),1.042,1.624,west?3:4)
   if(west)door(k-.742,f)
   else windows(k-.744,f,.739,1.024,1.994,1)
   for(let s of duo)B(s*(k-.178),f+.066,.161,.355,.392,3.139,cap,stone)
   B(0,-.137,3.013,w+.134,d+.014,1.184,white,stone)
   B(0,-.137,4.186,w+.196,d+.062,.109,cap,cornice)
   B(0,-.137,4.284,w-.521,d-.633,.092,0x818786,roof)
   const reach=west?2.733:1.92
   B(-reach*.5,.226,2.89,w+.456+reach,d+.51,.136,0x626869)
   B(-reach*.5,.203,3.019,w+.531+reach,d+.644,west?.403:.281,cap,cornice)
   B(-k-reach*.628,f-.034,2.882,.985,.161,.062,0xffedb8,bulb,.812)
   if(west)for(let s of duo){
    const u=s*(k-.348)
    B(u,f-.131,4.237,.069,.083,.259,black)
    B(u,f+.033,4.453,.297,.361,.189,iron)
    B(u,f+.227,4.484,.231,.051,.097,0xffe9b5,bulb,.94)
   }
   else for(let s of duo)B(-k-reach+.098,s*(f-.132),.018,.268,.268,2.925,white,stone)
  })
 }
 function songtao(){
  // 松涛街老全景中的内折檐，外缘只比中央高一小截。门房在通道北侧。
  const silver=0xc4cacc,foot=0x484f55
  at(5.114,-.516,0,()=>{
   const w=7.064,d=4.586
   cabin(w,d,3.447,0x656b6f)
   windows(-.664,2.293,5.423,1.025,1.977,6)
   door(2.74,2.293)
   B(-.631,2.514,.872,5.685,.424,.115,silver,cornice)
   B(-.631,2.563,2.978,5.675,.489,.173,black)
   B(-.673,2.495,1.757,5.444,.117,.128,0x95a8ab)
   B(-.337,2.513,1.116,1.632,.19,.91,0x607d86,curtain,.43)
   B(-.332,2.565,1.112,1.682,.218,.077,silver)
   for(let x of [-1.16,.492])B(x,2.602,.959,.056,.069,1.084,silver)
   B(2.734,2.718,.025,1.696,.843,.111,0xb3b6b3,stone)
   for(let j=0;j<2;j++){
    B(2.742,2.614,1.36+j*.677,.967,.095,.059,0xa5b2b6)
    B(2.718,2.561,2.729+j*.139,1.009,.082,.097,light)
   }
   for(let s of duo){
    // 两边向上挑的灰色屋面，中缝沿岗亭进深通到后面的落水管。
    let pitch=s*.1419
    B(s*2.157,.032,3.737,4.443,5.946,.262,0x2e3b40,overheadSteel,pitch)
    B(s*2.17,.018,3.989,4.47,5.986,.082,0xaab5b6,overheadSteel,pitch)
    B(s*2.169,.023,4.057,4.413,5.773,.051,0x5c696d,overheadSteel,pitch)
    B(s*.199,2.609,.067,.121,.161,3.526,0xdadfda)
    B(s*.199,2.609,.046,.224,.237,.243,slateGrey)
    B(s*3.418,2.317,.163,.213,.283,3.664,slateGrey)
    for(let j=0;j<7;j++){
     let x=(j+.5)*.51
     B(s*x,.003,3.37,.515,4.732,.118+x*.142,slateGrey)
     B(s*x,.024,3.766+x*.142,.051,5.799,.097,0x747e83)
    }
    for(let f of duo){
     B(s*2.165,f*2.926,3.852,4.414,.146,.129,0x8e9a9e,overheadSteel,pitch)
     B(s*1.806,f*2.646,3.597,1.296,.237,.145,0x40494e,overheadSteel,pitch)
     B(s*1.812,f*2.653,3.58,1.18,.172,.08,0xffdeb2,bulb,.83)
     B(s*3.431,f*2.267,.148,.18,.223,3.645,foot)
     B(s*2.319,f*2.399,3.068,.141,.159,.753,foot)
    }
    at(s*w*.5,0,s*H,()=>{
     B(0,.22,1.08,d-.776,.052,.076,silver)
     B(0,.233,1.701,d-.768,.073,.082,light)
     B(0,.116,2.623,d-.363,.218,.172,foot)
     for(let j=0;j<5;j++)B(0,.079,2.826+j*.172,d-.641,.173,.069,0x788187)
     B(0,.214,.867,d-.425,.387,.119,silver,cornice)
     B(0,.134,.393,d-.439,.151,.292,foot,fired)
     for(let x of [-1.292,1.292])B(x,.143,.113,.057,.113,.747,0x616970)
    })
    B(s*4.268,.037,3.916,.198,6.031,.434,0x48545a)
    B(s*4.273,.041,4.317,.216,6.076,.11,0xb6bfc1,cornice)
   }
   B(0,.025,3.688,.22,5.986,.103,0x4b575a,roof)
   B(0,-2.605,.113,.122,.125,3.67,0x8a9595)
   B(0,-2.498,.054,.306,.342,.137,base,stone)
   B(-.632,-2.376,1.664,5.21,.287,.128,0x6f7d80)
   B(.633,-2.448,2.964,5.713,.293,.083,light,cornice)
   B(0,-.077,.012,w+.629,d+.509,.094,0xb9b7ae,stone)
  })
  blockSign(-8.226,.43,2.429,2.042)
  blockSign(11.356,.43,1.215,2.067)
  folding(-7.044,-2.68,.42)
  folding(10.743,9.387,.412)
  barrier(-2.813,-1.48)
  grill(-12.144,.412,5.37)
  // 伸缩门在两侧的短轨上，坡道中间留空。
  for(let [x,w] of [[-4.949,4.773],[10.044,1.789]]){
   B(x,.417,.018,w,.297,.051,0x656a67)
   for(let s of duo)B(x,.417+s*.123,.062,w,.06,.038,0x969d9b)
  }
  tile(0,7.443,7.134,7.221,'#b1aba1',.38)
  for(let j=-2;j<=2;j++)tile(j*1.249,6.176,.581,4.522,'#f4ecd7',0)
  for(let s of duo){
   hedge(s*4.727,4.512,s*4.727,8.478,1.014,.78,0x578446)
   B(s*4.744,6.51,.017,1.251,4.688,.144,0x888987,stone)
   for(let j=0;j<4;j++)B(s*4.148,4.823+j*1.166,.073,.181,1.132,.197,0xbab9b1,stone)
   B(s*4.744,4.164,.017,1.342,.153,.234,0xbab9b1,stone)
   B(s*4.744,8.857,.017,1.342,.153,.234,0xbab9b1,stone)
   tile(s*3.5,5.87,.132,5.693,'#ebe5d5',.022)
  }
 }
 function songtaoShade(x,z){
  dushuShadeCanopy(x,z,0x476d87)
  at(x,z,0,()=>{
   for(let s of duo){
    B(0,s*1.331,2.154,3.221,.121,.199,0x365973)
    B(s*1.543,0,2.158,.108,2.662,.186,0x365973)
    B(0,s*1.353,2.129,3.166,.115,.064,0xd0dbd7)
    for(let t of duo){
     B(s*1.458,t*1.227,.024,.227,.224,.109,0x868d8c,stone)
     overheadBar(s*1.449,t*1.229,1.754,s*.974,t*1.225,2.316,.06,light)
     overheadBar(s*1.41,t*1.21,2.445,s*.15,t*.116,3.029,.055,0x758ea2)
    }
   }
  })
 }
 function wenjing(north){
  // 西面是白墙灰瓦的门卫室，石墙和斑马线在东面。
  const s=north?1:-1,x=s*(north?6.42:5.936),d=north?4.366:5.579,w=north?3.805:3.423
  at(x,north?.551:-.749,0,()=>{
   cover(0,0,w,d)
   B(0,0,.024,w+.107,d+.108,.211,base,stone)
   B(0,0,.218,w,d,2.824,white,stone)
   for(let k of duo){
    at(k*w*.5,0,k*H,()=>windows(0,0,d-1.336,1.042,1.364,3))
    at(0,k*d*.5,k<0?PI:0,()=>{
     if(k<0)door(0,0)
     else windows(0,0,w-1.553,1.093,1.278,2)
     for(let i=0;i<6;i++)B(0,0,3.035+i*.157,w*(1-i/6),.178,.162,white,stone)
    })
   }
   B(0,0,3.012,w+.545,d+.635,.141,0x788080,cornice)
   for(let i=0;i<7;i++)B(0,0,3.145+i*.15,(w+.747)*(1-i/7),d+.693,.166,tint(0x586268,1+i*.031),pantile,1)
   B(0,0,4.19,.348,d+.827,.122,0x7d8280)
   B(0,d*.5+.195,2.679,.784,.191,.093,0xffedce,bulb,.667)
   // 临时值班棚与门房分开。
   at(0,d*.5+(north?1.195:1.443),0,()=>{
    for(let j=0;j<4;j++)B(0,0,2.478+j*.142,3.222-j*.721,2.55-j*.603,.156,j?0xa7483a:0x813932,roof)
    for(let k of duo)for(let t of duo)B(k*1.46,t*1.097,.033,.069,.073,2.474,light)
    B(0,.746,.053,2.191,.74,.914,0x934435)
    B(0,.746,.936,2.317,.849,.091,0xc79578)
   })
   for(let k of duo){
    B(s*(w*.5+.677),k*.37+.92,.056,.534,.635,.851,k<0?0x35597b:0x397367)
    B(s*(w*.5+.677),k*.37+.92,.876,.628,.686,.105,slateGrey)
   }
  })
  tile(8.243*s,2.923,8.157,4.583,'#c6a79a',.323)
  tile(-6.341*s,2.19,6.912,4.67,'#ceb3a3',.261)
  tile(-3.072*s,3.472,2.733,5.797,'#d5c0b1',.177)
  blockSign(-s*8.39,.284,5.881,1.732)
  blockSign(-s*5.615,.284,.531,2.034)
  if(north)grill(-14.016,.324,5.414)
  else at(11.317,.377,atan2(.179,1)-.364,()=>grill(2.707,0,5.414))
  grill(s*12.615,.263,7.813)
  folding(s*(north?4.332:4.006),s*2.472,.047)
  folding(-s*5.271,-s*3.982,.047)
  dushuFirstGate(north)
  barrier(s*2.246,-1.332)
  for(let k of duo)for(let i=0;i<2;i++){
   const u=k*(3.712+1.534*i),z=4.886+.102*u
   B(u,z,.017,.356,.356,.153,0xa3998d,stone)
   for(let j=0;j<5;j++){
    const l=[.285,.503,.555,.486,.289][j]
    B(u,z,.158+j*.104,l,l,.11,0xcac6bf,stone)
   }
  }
  for(let k of duo){
   const xx=k*(k===s?2.078:4.49)
   tile(xx,2.364,.152,4.172,'#e9e3d7',0)
  }
  // 校内侧车行道减速带与消防禁停黄格（避开文景路斑马线与道闸基座）。
  speedBump(-1.206*s,-2.2,4.6,0)
  yellowGrid(...dot(-1.206*s,-6.2),5.4,4.2,A)
  // 行人信号灯靠外侧，不占用过街口。
  const xt=-s*5.947,zt=4.416
  B(xt,zt,.033,.231,.235,4.389,light)
  B(xt,zt,4.401,.256,.258,.141,white)
  B(xt,zt+.087,2.743,.413,.294,.956,black)
  for(let k of duo)B(xt,zt+.243,3.078+k*.201,.264,.108,.255,k>0?0x612e31:0x5be68c,bulb,k>0?.016:.892)
  if(north){
   for(let j=0;j<2;j++){
    const u=9.874+j*2.762
    for(let k of duo)B(u+k*.823,3.281,.014,.319,.573,.449,base,stone)
    B(u,3.281,.456,2.431,.713,.139,0xc7b5a4,stone)
   }
  }
 }
 if(place==='north'||place==='south'){
  wenjing(place==='north')
  // 文景路过街口两侧的短驳岸。伸缩门与下一段石栏之间留出人行道。
  for(let u of duo)dushuBridgeEnd(u*12.063,3.627,5.427,H,u<0?1:-1)
 }
 else{
  const east1=place==='east1',west=place==='west'
  tile(0,0,east1?22.976:26.291,9.773,'#c4bdb1',.819)
  tile(0,2.01,west?7.957:7.616,14.191,'#a4a19b',.442)
  if(east1){
   songtao()
   songtaoShade(9.113,-4.736)
   speedBump(0,1.55,5.6,0)
   yellowGrid(...dot(0,6.2),6.0,5.0,A)
   dushuBridgeEnd(-18.209,.423,6.789,0,-1)
   dushuBridgeEnd(16.522,.427,8.974,0,1)
  }
  else{
   boxedBooth(west?6.327:7.442,-.782,west)
   blockSign(west?-6.951:-7.943,.339,west?5.164:6.687,west?2.167:1.913,west)
   folding(west?-4.38:-4.608,-2.228,.302)
   barrier(west?3.171:2.356,-1.378)
   grill(west?-12.453:-13.215,.323,west?5.86:3.89)
   grill(west?11.892:12.479,.323,west?6.593:4.537)
   for(let s of duo){
    hedge(s*5.958,3.094,s*5.958,7.378,1.173,.698,0x517c39)
    tile(s*3.274,4.21,.149,5.299,'#ede6cf',0)
   }
   for(let u of duo)dushuBridgeEnd(u*(west?19.391:18.841),.312,west?8.033:7.667,0,u)
   if(place==='east2'){
    tile(0,11.309,7.652,6.782,'#a5a19b',.367)
    tile(0,14.869,10.651,2.247,'#a9a59e',.442)
    // 二期东门实拍（p2_18m00s / p2_18m20s）通道口横铺黄黑相间减速带，门外设消防通道黄格。
    for(let j=0;j<12;j++)B(-2.75+j*.5,1.55,.006,.48,.34,.08,j%2?0x2d3033:0xe6bc49,6)
    yellowGrid(...dot(0,6.2),6.0,5.4,A)
    for(let s of duo){
     tile(s*4.828,10.812,1.676,6.094,'#cac2b4',.195)
     tile(s*3.267,9.607,.136,5.552,'#ede7d5',0)
     B(s*4.074,10.783,.015,.26,6.009,.097,0xbdbcb4,stone)
     for(let j=0;j<3;j++)B(s*4.074,8.759+j*2.03,.109,.273,1.998,.043,0xd0cbc0,cornice)
     B(s*5.867,7.773,.022,1.054,.495,.231,0xb3aa98,stone)
    }
    // 二期松涛街门。南墙不加题字。浅色压顶分块，墙脚朝树带收窄。
    for(let i=0;i<6;i++)B(-10.729+i*1.113,.339,1.933,1.092,.861,.063,0xddd3b9,cornice)
    B(-7.944,.831,.016,6.956,.337,.147,0xbdb9a9,stone)
    B(-7.951,-.105,.027,6.946,.274,.162,0xb8b5a8,stone)
    for(let s of duo){
     const x=-7.943+s*3.287
     B(x,.337,.225,.179,.804,1.617,0xb5a68f,stone)
     B(x,.34,1.848,.211,.824,.074,0xc3b197,cornice)
    }
    // 两端水道在门前收头。短条石把桥栏接回路边，铺面只在亭子和矮墙下加宽。
    for(let s of duo){
     B(s*18.283,.148,.011,.64,3.717,.218,0xaaaba5,stone)
     B(s*18.343,.182,.217,.437,3.574,.104,0xd5d2c5,cornice)
     for(let k of duo)B(s*20.515,k*1.887+.086,.013,4.981,.333,.117,0x9d9c94,stone)
     B(s*15.073,.325,.024,.471,.547,1.78,0x888e89,stone)
     B(s*15.064,.324,1.772,.588,.621,.162,0xbfc1ba,cornice)
     for(let j=0;j<3;j++){
      const x=s*(3.418+j*.557)
      B(x,-3.579,.017,.132,.137,.769,0x636c71)
      B(x,-3.579,.697,.148,.156,.11,0xcbc6b3,cornice)
     }
     hedge(s*11.971,1.28,s*14.609,1.28,.854,.695,0x567b3b)
    }
    // 白色岗亭的深檐、细框和落水管。留出檐下从南往北的通道。
    at(7.442,-.782,0,()=>{
     for(let s of duo){
      B(s*2.531,-2.311,.108,.15,.111,3.899,0xb4b9b8)
      B(s*2.417,-2.305,3.936,.329,.11,.154,0xc8cdcc)
      B(s*2.159,.087,4.32,.136,3.608,.109,0x99a4a6)
      B(.006,s*1.535,4.318,4.269,.119,.111,0x99a4a6)
      B(-3.567,s*2.195,2.788,2.373,.121,.145,0xa1a8aa,cornice)
     }
     B(.002,-.113,4.333,1.722,1.059,.174,0x8b9291,screenWall)
     B(0,-.112,4.501,1.769,1.107,.054,0xb1b8b5,cornice)
     B(-.034,2.484,.812,5.229,.143,.137,light,cornice)
     B(-.034,2.481,.244,5.148,.146,.082,0x929898,cornice)
     for(let j=0;j<4;j++){
      const x=-2.06+j*.898
      B(x,2.471,2.394,.718,.047,.028,0x96aaa9)
      B(x,2.446,2.119,.044,.066,.483,0xb3c2bc)
     }
     B(-3.779,-.627,2.861,.739,.202,.063,0xffedbf,bulb,.782)
     B(-3.183,-.215,.021,.687,2.944,.101,0xb9b9ae,stone)
    })
    // 入口南侧的一小截折叠门收在墙端，车道留空。
    B(-2.118,.327,.213,.185,.461,1.433,iron)
    B(-2.134,.586,1.313,.185,.071,.187,0xefa54a,bulb,.47)
    B(-2.123,.59,.693,.126,.052,.478,0x868f91,screenWall)
    for(let i=0;i<3;i++){
     B(-4.349+i*.8,.338,.033,.168,.382,.132,0x1c232e)
     B(-4.339+i*.8,.539,.065,.114,.062,.093,0x8c9292)
    }
   }
   if(west){
    speedBump(0,1.55,5.6,0)
    yellowGrid(...dot(0,6.8),6.4,5.2,A)
    for(let j=-3;j<=3;j++)tile(j*1.159,6.693,.538,3.586,'#f4eeda',0)
   }
  }
 }
 seed=saved
}

// 立柱之间的网门向场内折回。用真实空隙，不在门洞正中绘制隐形碰撞面。
function dushuNetDoor(x,z,a,gap,h,bar=true){
 at(x,z,a,()=>{
  const iron=0x22564e,wd=gap*.409
  for(let u of duo){
   const x=u*gap*.5
   B(x,0,.018,.197,.191,h,iron,6)
   B(x,0,h-.07,.258,.251,.131,0x45786c,6)
   B(x,0,.027,.297,.314,.244,0x818a88,stone)
   // 门片贴着内侧，给运动员和第一人称相机让路。
   at(x-u*.112,-wd*.5-.088,H+u*.09,()=>{
    B(0,0,.151,wd-.04,.073,min(h-.237,2.591),0x35665b,35)
    for(let k of duo)B(k*(wd/2-.031),0,.096,.087,.135,min(h-.12,2.723),iron)
    for(let y of [.178,min(h-.127,2.749)])B(0,0,y,wd,.112,.092,iron)
    B(wd*.362,-u*.099,.841,.159,.175,.333,0x9ba49e,6)
   })
  }
  if(bar&&h>3.49)B(0,0,h-.171,gap+.07,.166,.164,iron,6)
 })
}
function dushuGreenSeat(x,z,a,covered=false){
 at(x,z,a,()=>{
  const green=0x236259
  for(let k of duo){
   B(k*1.192,0,.027,.178,.838,.563,green,6)
   B(k*1.2,0,.531,.185,.883,.38,green,6)
   B(k*1.2,0,.897,.202,1.01,.077,0x3f7969,6)
  }
  for(let i=-1;i<=1;i++)B(0,i*.237,.531,2.387,.209,.113,0x408576,6)
  for(let j=0;j<3;j++)B(0,-.344,.679+j*.168,2.383,.096,.139,0x38786e,6)
  if(covered){
   for(let u of duo)B(u*1.306,-.36,.024,.123,.132,2.406,0xabc8c6,6)
   for(let j=-1;j<=1;j++)B(0,j*.449,2.355-.096*abs(j),3.104,.477,.154,0xc9d8d4,6)
  }
 })
}
// 足球场东南边有两间小屋。校方航拍 108.31 秒可见白檐、灰墙和有格栅的屋顶。
function pitchHuts(){
 // 东侧训练基地两间灰砖房，南间保留细长白格窗和白色挑檐。
 // 南侧一间顶面有成排百叶。两间之间让出内凹的入口。
 const trim=0xe9e7dd,dark=0x40464a,wall=0x757474
 at(45.82,12.455,H,()=>{
  const paneled=(x,w,d,h,stoneCol)=>{
   cover(x,0,w,d)
   B(x,0,.007,w,d,.317,0x565859,stone)
   B(x,0,.319,w,d,h-.319,stoneCol,stone)
   B(x,0,h,w+.236,d+.262,.289,trim,6)
   B(x,0,h+.28,w-.128,d-.087,.102,0x777978,roof)
   for(let k of duo){
    B(x,k*(d*.5-.029),h+.36,w+.041,.131,.234,dark,6)
    B(x+k*(w*.5-.039),0,h+.358,.127,d-.123,.227,dark,6)
   }
  }
  paneled(-3.766,5.927,4.586,3.681,wall)
  dushuPitchLobby()
  B(.245,-1.953,.017,2.221,.196,3.563,0x777878,stone)
  B(.205,-1.811,.164,1.711,.167,3.176,0x334954,curtain,.328)
  B(.159,0,.008,2.271,4.638,.151,0xb4afa3,stone)
  B(.164,.029,3.527,2.126,4.147,.264,trim,6)
  for(let x of [-.708,1.176])B(x,2.203,.079,.279,.341,3.706,0xb4b5b0,stone)
  B(.161,2.201,3.583,2.181,.762,.234,0xe9e7df,6)
  B(.14,.778,3.438,.896,.196,.115,0xffe5bf,bulb,.786)
  // 阴影里的窄侧窗。
  B(-3.989,2.323,.526,4.892,.163,2.779,0x384a56,curtain,.241)
  for(let j=0;j<9;j++)B(-6.421+.616*j,2.464,.451,.114,.213,3.226,0xdbdbd4,6)
  for(let y of [.47,1.298,3.284])B(-3.974,2.439,y,5.021,.209,.111,0xbebfb9,6)
  for(let i=-5;i<=5;i++)B(-3.766+i*.527,0,4.068,.155,4.623,.173,0x37444a,6)
  B(-3.766,.313,4.222,5.609,.127,.072,0xb1b3b0,6)

 })
}
// 一期琴房以西的双球场，白色长棚沿两块草坪之间延伸。
function dushuFirstPitch(){
 playArea(-308.168,-103.866,.149,86.9,71.72,()=>{
  rect(0,0,88.4,72.3,'#b9b9a5',0,.566)
  rect(0,0,86.1,70.3,'#507c4b')
  for(let s of duo){
   let z=17.788*s
   for(let j=-8;j<=8;j++)rect(j*4.795,z,4.847,32.651,j%2?'#527644':'#769344')
   const chalk='#f6f7de'
   track([[-39.11,z-14.81],[39.11,z-14.81],[39.11,z+14.81],[-39.11,z+14.81],[-39.11,z-14.81]],.312,chalk)
   // 航拍中绿墙前的南场有中圈和禁区线，北场中间没有同样显眼的白线。
   if(s>0){
    track([[0,z-14.81],[0,z+14.81]],.177,chalk)
    track(Array.from({length:41},(_,j)=>[4.264*cos(TAU*j/40),z+4.264*sin(TAU*j/40)]),.237,chalk)
    rect(0,z,.517,.517,chalk)
    for(let k of duo)track([[k*39.11,z-10.355],[k*29.435,z-10.355],[k*29.435,z+10.355],[k*39.11,z+10.355]],.244,chalk)
   }
   // 北区足球场的圆形灯架。主场两端各一只固定球门，移动小球门靠外侧网栏。
   function goal(x,v,a,w,h,small=false){
    at(x,v,a,()=>{
     const steel=0xedece3,r=small?.863:1.318
     for(let m of duo){
      B(m*w/2,0,.019,.102,.117,h,steel,6)
      B(m*w/2,-r*.5,.018,.104,r+.083,.092,steel,6)
      B(m*w/2,-r,.106,.069,.067,h-.162,0x989e9c,6)
      B(m*w/2,-r*.5,h-.06,.094,r+.084,.084,steel,6)
      B(m*w/2,-r*.5,.112,.043,r-.106,h-.179,0xc0cabb,35,-.68)
      overheadBar(m*w/2,-r,.12,m*w/2,-.431,h-.035,.047,0xc2c7be)
      if(small)B(m*w*.451,-r,.035,.178,.143,.161,0x3e4a47,6)
     }
     B(0,0,h-.032,w+.141,.124,.121,0xf8f6ee,6)
     for(let y of [.026,h-.078])B(0,-r,y,w+.131,.114,.108,0xe7e9e4,6)
     B(0,-r,.064,w-.036,.034,h-.112,0xb4c2b5,35,-.741)
    })
   }
   for(let k of duo){
    goal(k*39.034,z,-k*H,5.647,2.473)
    goal(k*(s>0?21.641:18.318),s*32.613,s>0?PI:0,3.982,1.879,true)
   }
   for(let j of [-35.091,s>0?4.508:0,35.091])at(j,s*34.155,0,()=>{
    const pole=0xe4e5e3,edge=0x818b8a
    B(0,0,.012,.828,.856,.402,0xa29e91,stone)
    B(0,0,.407,.689,.674,.192,0xc3c3bc,6)
    for(let i=0;i<4;i++)B(0,0,.578+i*4.399,.398-i*.052,.396-i*.052,4.413,pole,6)
    B(0,0,1.426,.388,.42,.616,0xcacec9,6)
    B(0,0,18.116,.634,.627,.339,edge,6)
    disc(0,0,18.381,1.034,.153,pole,6,8)
    for(let i=0;i<8;i++){
     const a=i*PI*.25
     at(0,0,a,()=>{
      B(0,1.018,18.429,.136,1.096,.139,0x888e8b,6)
      B(0,1.446,18.293,.589,.516,.341,0x6c7474,6)
      B(0,1.588,18.221,.531,.356,.178,0xfff9e8,bulb,.831)
      overheadBar(0,.149,17.966,0,1.337,18.399,.069,0x9c9b94)
     })
    }
    B(0,0,18.485,.188,.188,.553,pole,6)
   })
  }
  // 2026 年运动会能看清两面开敞的白棚、柱间横梁和凳脚，不设整排靠背。
  rect(0,0,81.946,3.916,'#c7c6b8')
  for(let j=-10;j<=10;j++){
   const x=j*3.866
   B(x,0,.008,.322,.319,.184,0xbdbcb4,stone)
   B(x,0,.182,.231,.244,3.336,0xe5e6df,6)
   B(x,0,3.259,.294,4.269,.188,0xd7d8ce,6)
   for(let s of duo)overheadBar(x,s*.106,3.187,x,s*.593,3.494,.108,0xd8dacf)
  }
  dushuPitchSurface()
  for(let i=-10;i<10;i++){
   const x=(i+.5)*3.866
   if(i%4===0)continue
   for(let s of duo){
    const z=s*.622
    rect(x,s*1.648,2.991,.673,i%2?'#416c41':'#628444')
    for(let k of duo){
     overheadBar(x+k*1.057,z-.261,.036,x+k*1.067,z+.223,.419,.085,0x343a3b)
     overheadBar(x+k*1.057,z+.261,.036,x+k*1.067,z-.223,.419,.085,0x343a3b)
    }
    B(x,z,.357,2.618,.289,.107,0x38434a,6)
    for(let k=-1;k<2;k++)B(x,z+k*.176,.436,2.992,.164,.089,i%3?0x425165:0x455968,6)
    if((i+s*3)%7===0){
     B(x-.261,z,.512,.723,.482,.381,0x3b4449,6)
     B(x-.264,z,.881,.423,.317,.077,0x566576,6)
     for(let u of duo)B(x-.256+u*.176,z,.856,.051,.493,.068,0x94999b,6)
    }
   }
  }
  pitchBorder(85.972,70.03,4.354,5.62)
  // 西侧练习墙的白色靶框，墙顶一截拦网仍能看见天空。
  sideNet(-41.344,16.283,25,H,4.71)
  B(-41.012,17.208,.044,.317,26.413,3.263,0x37a488,6)
  B(-41.011,17.208,3.285,.392,26.533,.143,0x399c80,6)
  for(let j=0;j<4;j++){
   const z=7.641+j*6.388
   B(-40.821,z,2.092,.112,5.318,.119,0xf1f0e8,6)
   for(let k of duo)B(-40.818,z+k*2.61,.041,.11,.106,2.087,0xeaece5,6)
  }
  dushuNetDoor(42.987,0,H,5.598,4.345)
  B(42.988,0,3.189,.128,5.641,.134,0x2d5148,6)
  B(42.99,0,3.314,.043,5.52,.881,0x274646,35)
  dushuNetDoor(0,35.014,0,5.602,4.345)
  // 南门顺着树丛边沿折到步道，避免用灯杆堵住门洞。
  track([[-7.547,44.938],[-7.334,37.375],[-6.351,36.373],[-.742,36.551],[0,35.753],[0,34.029]],1.961,'#c8c2b0')
  rect(46.712,12.515,6.145,16.654,'#c2beb4',0,.418)
  pitchHuts()
  // 球场南端记分牌、双侧替补席雨棚和步道暖光矮柱灯。
  at(-31.0,33.5,PI,()=>{
   B(0,0,.01,4.4,.52,.14,0x8f8e86,stone)
   for(let s of duo)B(s*1.55,0,.15,.14,.14,2.85,0x3b444a,6)
   B(0,0,1.45,4.1,.26,1.65,0x273036,6)
   B(0,.14,1.60,3.82,.04,1.35,0x192329,6)
   for(let s of duo)B(s*.95,.165,2.02,.88,.03,.66,s<0?0xd8603a:0x4bb39a,bulb,.38)
   B(0,.165,2.28,.16,.03,.12,0xf6e6b8,bulb,.42)
   B(0,.165,2.02,.16,.03,.12,0xf6e6b8,bulb,.42)
   B(0,0,3.10,4.28,.34,.12,0x3d4952,6)
  })
  // 南场边线主客队带棚替补席（避开中门与小球门）。
  for(const dx of [-10.5,10.5])at(dx,33.6,PI,()=>{
   B(0,0,.01,5.2,1.48,.08,0xb8b8ad,stone)
   for(const sx of [-2.45,0,2.45]){
    B(sx,-.62,.09,.09,.09,1.92,0x3c474f,6)
    overheadBar(sx,-.62,1.96,sx,.62,2.14,.08,0x49565f)
   }
   B(0,-.62,.20,4.96,.08,1.58,0x5f7b87,curtain,.32)
   B(0,0,2.04,1.68,5.38,.10,0xdbe2e5,overheadSteel,-atan2(.18,1.24),H)
   B(0,.80,2.10,5.38,.09,.09,0x2e5b6e,6)
   for(const sx of [-1.8,0,1.8])B(sx,.02,.09,.12,.42,.36,0x3b444a,6)
   B(0,.02,.44,4.55,.46,.08,0x2d6d82,6)
   B(0,-.18,.52,4.55,.07,.32,0x347c94,6)
  })
  for(const [bx,bz] of [[43.55,-18],[43.55,19.853],[-4.5,36.2],[4.5,36.2]]){
   B(bx,bz,.008,.16,.16,.54,0x343d40,6)
   B(bx,bz,.548,.20,.20,.16,0xffdfa6,bulb,.40)
   B(bx,bz,.708,.25,.25,.05,0x2f373a,6)
   const [lx,lz]=dot(bx,bz);lamps.push([lx,.64,lz,2.0])
  }
  dushuPitchEntrance()
  rect(40.61,0,4.161,2.85,'#dfd3b9')
 })
 dushuPitchLane()
 rect(-332.83,-60.926,4.411,10.485,'#cecdbf')
 for(let z of [-134,-119,-99,-83,-75])tree(-356.26,z,9.528,.228)
 reserve(-260.668,-98.217,8.951,18.536,.149)
 for(let z of [-137,-127,-122,-84,-76,-67])tree(z< -100?-258.462:-258.574,z,8.778,.379)
}
// 一期水公园。跑道、双岛、两段木桥取自校区公开轮廓，东西间距按手绘图收窄。
// 岸线沿两岸路网定位，岛和步桥与步行碰撞共用同一套坐标。
function dushuWaterPark(){
 const saved=seed
 const shore=[
  [167.5,-188.9],[163.4,-185.9],[160.4,-179.7],[160.1,-172.3],[161.9,-165.4],[164.1,-161.5],
  [164.3,-153.6],[162.1,-145.8],[159.2,-139.7],[158.8,-135.4],[159.4,-123.5],[160.3,-112.2],
  [161.3,-109.9],[163.5,-108.4],[165.9,-102.3],[166.4,-94.8],[168.5,-90.4],[169.2,-81.9],
  [171.4,-75.3],[174.9,-68.5],[177.4,-65.1],[181.3,-59.7],[182.8,-51.4],[184.2,-45.8],
  [189.6,-47.9],[187.2,-59.4],[186.9,-64.1],[187.7,-67.1],[189.1,-72.5],[190.1,-80.1],
  [189.8,-87.9],[188.4,-94.6],[186.8,-100.2],[184.3,-106.6],[183.8,-115.1],[184.9,-122.2],
  [184.1,-132.4],[181.3,-142.2],[177.7,-150.7],[177.5,-159.8],[178.4,-169.1],[177.6,-178.1],
  [175.8,-185.1],[172.6,-188.4]
 ]
 const small=[[178.6,-117.7],[177.4,-115.6],[177.6,-107.2],[177.4,-101.6],[178.4,-98.4],
  [181.6,-97.8],[184.4,-96.2],[186.4,-96.6],[186.3,-99.4],[183.5,-105.5],[182.2,-113.3],[180.7,-117.1]]
 const south=[[186.7,-84.3],[187.7,-81.1],[187.3,-75.4],[184.6,-71.3],[180.7,-70.3],
  [177.9,-72.5],[175.1,-78.4],[175.2,-84.9],[176.3,-90.5],[178.1,-92.7],[180.5,-89.8],[181.6,-86.8],[184.8,-84.9]]
 current.lakeLoops=[shore,small,south]
 reserve(172.4,-121.6,53.7,172.3)
 function outline(poly,w,col){track([...poly,poly[0]],w,col)}
 outline(shore,4.18,'#8fb668')
 outline(shore,2.15,'#ccb992')
 fill(shore,'#379da8')
 outline(shore,1.13,'#7bc8b8')
 for(const land of [small,south]){
  outline(land,1.893,'#75c6b5')
  fill(land,'#90af5b')
  outline(land,.973,'#b4a687')
 }
 // 两段步桥间穿过小岛。临水石板路从东吴门向南接上木桥。
 const running=[
  [193.7,-108.6],[193.9,-127],[193.6,-147.7],[192,-167.4],[188.6,-181.4],[183.8,-191.3],
  [177.6,-197.9],[171.6,-200.8],[165.8,-200.6],[160.71,-197.76],[157.314,-196.74],[153.68,-196.74],[153.68,-181.4],
  [153.047,-154],[152.7,-131.2],[153.8,-111.7],[155.3,-97.8],[157.7,-88],[162,-76.3],
  [166.7,-65.8],[170.514,-55.87],[171.948,-53.117],[173.496,-51.984],[175.547,-51.9],[188.8,-56.1],[193,-59.3],
  [195.2,-64.3],[195.5,-73.8],[194.4,-94.7],[193.7,-108.6]
 ]
 const board=[[159.4,-154],[159.1,-148.7],[157.319,-140.4],[157.142,-135.1],[157.752,-122.9],[158.432,-111.4],[159.1,-107.4],[162.2,-105.6],[164.1,-101.8],[164.6,-94.1]]
 const long=[[164.6,-94.1],[169.5,-99.1],[176.1,-102.3],[179.6,-103.9]]
 const short=[[182.1,-105.2],[186.9,-107.1]]
 const stones=[[179.6,-99.4],[178.5,-91.9]]
 const path=(ps,w,c)=>{
  road(ps,w,-1)
  track(ps,w+.46,'#ac9d83')
  track(ps,w,c)
 }
 path([[139,-76.4],[157.7,-88],[164.6,-94.1]],2.77,'#d6c4a5')
 path([[145.635,-154],[147.634,-150.918],[150.561,-150.918],[153.047,-154],[159.4,-154]],2.965,'#dbcfb5')
 path([[186.9,-107.1],[193.7,-108.6],[204,-111.4]],2.77,'#d6c4a5')
 path([[204,-127],[193.9,-127]],2.675,'#c3beab')
 path([[193,-59.3],[204,-63.7]],2.41,'#d4c1a1')
 path([[179.6,-103.9],[182.1,-105.2]],2.847,'#d4c7a8')
 path([[179.6,-103.9],[179.6,-99.4]],2.135,'#dac5a1')
 path([[178.5,-91.9],[178.8,-86.4],[178.6,-83.3]],2.137,'#dac5a1')
 // 原跑道到北口的草地还有十余米。穿过石球后直行贯通西岸，左侧弯道回东岸。
 const entry=[[153.68,-211.358],[153.68,-196.74]]
 road(running,4.116,-1);road(entry,4.116,-1)
 ;(current.aprons??=[]).push([153.68,-211.358,0,1,3.416])
 // 南端过水段独立记录标高，地形的湖面裁剪不能阻止沿跑道过桥。
 road([[178.02,-52.68],[191.43,-56.943]],5.779,-1,{deck:[.114,.114]})
 current.lakeRun=[entry[0],...running.slice(11),...running.slice(1,11),[155.592,-196.74]]
 const shift=(points,i,r)=>{
  const [x,z]=points[i],[x0,z0]=points[max(0,i-1)],[x1,z1]=points[min(i+1,points.length-1)]
  const length=hypot(x1-x0,z1-z0)||1
  return [x+r*(z0-z1)/length,z+r*(x1-x0)/length]
 }
 if(flat)for(const ps of [running,entry]){
  track(ps,4.253,'#beb7a8')
  track(ps,3.825,'#993f59')
  for(const r of [-1.78,-.596,.596,1.78])track(ps.map((_,i)=>shift(ps,i,r)),.102,'#f6dfd7')
 }
 // 南面穿水的窄驳岸，路面齐平。
 // 过水处补一块桥板，压在两侧栏杆下方，不能从路肩和底座间看见水缝。
 B(185.271,-54.984,-.213,10.712,5.265,.306,0xa0998a,12,0,.307)
 for(let u of duo)at(185.36,-54.93,.307,()=>{
  B(0,u*2.594,.002,8.22,.294,.196,0x8b8578,stone)
  for(let k=-2;k<=2;k++){
   B(k*1.927,u*2.584,.114,.177,.186,1.035,0x625749)
   B(k*1.927,u*2.584,1.105,.242,.247,.134,0x8c8374)
  }
  for(let y of [.496,.954])B(0,u*2.584,y,7.73,.093,.093,0x756553)
 })
 // 木桥是低平的横铺木板，方柱上三道横档。西岸石路的短桩和下垂铁链另作。
 function plankWay(ps,width){
  const y=.631
  road(ps,width,-1,{rise:ps.map(()=>y)})
  track(ps,width+.17,'#686257')
  const timber=0x655e51,bar=0x877f70
  for(let i=1;i<ps.length;i++){
   const [x,z]=ps[i-1],[u0,v0]=ps[i]
   const u=u0,v=v0,len=hypot(u-x,v-z),count=ceil(len/.453)
   const a=atan2(z-v,u-x),n=round(len/1.772)
   at((x+u)/2,(z+v)/2,a,()=>{
    // 交角两侧用相邻厚板覆盖，避免在水上留缝。
    B(0,0,y-.172,len+.442,width,.138,0x473d35)
    for(let m=0;m<count;m++){
     const edge=m===0||m===count-1,dir=m===0?-1:1
     B(((m+.5)/count-.5)*len+(edge?dir*.139:0),0,y-.072,len/count-.022+(edge?.281:0),width+.045,.072+i*.0015,
      [0x8a8174,0x938675,0x907f68,0x857b6e][(m+i)%4],26)
    }
    // 桥头落在实心桥台上，两级矮木踏步与土路相接。
    for(let dir of duo)if(dir<0?i===1:i===ps.length-1){
     const foot=dir*len*.5
     B(foot-dir*.079,0,.008,.687,width-.085,y-.142,0x5d5042,stone)
     B(foot+dir*.419,0,.008,.453,width-.094,.376,0x655445)
     B(foot+dir*.453,0,.378,.478,width-.074,.066,0x91806d,26)
     B(foot+dir*.846,0,.007,.508,width-.113,.236,0x95856e,stone)
    }
    // 木桥底部的双桩和挑梁从水面起立，避免把桥底填成一道墙。
    for(let j of duo)B(0,j*(width*.5-.182),.354,len+.144,.196,.136,0x584936)
    for(let j=0;j<n;j+=2){
     const px=(j/n-.5)*len
     B(px,0,.292,.239,width-.17,.134,0x665d50)
     for(let s of duo){
      B(px,s*.811,.008,.267,.267,.345,timber)
      overheadBar(px,s*.802,.123,px,s*1.195,.365,.079,timber)
     }
    }
   })
   for(const sign of duo){
    const start=shift(ps,i-1,sign*(width*.5-.044)),end=shift(ps,i,sign*(width*.5-.044))
    // 两处木桥有转弯平台，最靠近桥头的一跨要给行人留出转身空间。
    const cutA=i===1?(ps===long?3.133:.527):0,cutB=i===ps.length-1?(ps===long?1.987:.35):0
    const p=start.map((v,j)=>lerp(v,end[j],cutA/len)),q=end.map((v,j)=>lerp(v,start[j],cutB/len))
    // 按让出转弯平台后的净长度分跨，短栏与中间段的柱距保持一致。
    const n=max(1,round(hypot(q[0]-p[0],q[1]-p[1])/1.772))
    const post=(j,h)=>[lerp(p[0],q[0],j/n),lerp(p[1],q[1],j/n),h]
    for(const dh of [.277,.604,.922])stroke(...p,...q,y+dh,.113,.099,bar)
    for(let j=0;j<=n;j++){
     const [x0,z0]=post(j,0),h=y+1.041
     if(j<n||i===ps.length-1){
      B(x0,z0,y-.088,.184,.189,h-y+.106,timber,0,0,a)
      B(x0,z0,h+.016,.152,.154,.081,0x564638,0,0,a)
      B(x0,z0,h+.087,.236,.237,.184,0x827466,0,0,a)
      B(x0,z0,h+.267,.179,.183,.042,0x958878,6,0,a)
     }
    }
   }
  }
 }
 own('water',()=>{
  dushuChainShore(board)
  plankWay(long,2.911)
  plankWay(short,2.643)
  // 小岛南端的一排浅灰色汀步伸向水杉林，行走高度同石面。
  road(stones,2.226,-1,{rise:[.433,.433]})
  for(let j=0;j<=9;j++){
   const x=179.6-j*1.1/9,z=-99.4+j*7.5/9
   for(let s of duo)B(x+s*.563,z+s*.083,.007,.371,.497,.293,0xa69980,stone,0,-.146)
   B(x,z,.286,2.114,.748,.118,j%2?0xc0b8aa:0xafa79f,stone,0,-.146)
   B(x,z,.402,2.068,.704,.031,j%2?0xaaa49a:0x9a948e,6,0,-.146)
  }
  // 两座木亭斜排在南岛。sj1652 的台基一直到浅水里，sj3222 还能看到临水木条凳。
  at(181.37,-82.46,-.218,()=>{
   const {face4}=enlingCurves()
   const rail=0x62533f,beam=0x54483a
   B(0,0,.018,.736,4.784,.198,0x605a4c,stone)
   for(let k=-4;k<=4;k++)B(0,k*.48,.215,.68,.467,.137,0x8a7561,26)
   for(const s of duo)at(s*2.884,s*.197,0,()=>{
    B(0,0,.015,5.224,5.158,.192,0x716751,stone)
    B(0,0,.192,5.383,5.304,.123,0x605542,6)
    for(let j=-6;j<=6;j++)B(.018,j*.404,.306,5.367,.387,.085,j%3?0x99846d:0x897766,26)
    for(let u of duo)for(let v of duo){
     const x=u*2.195,z=v*2.19
     B(x,z,.369,.451,.452,.269,0x877e74,stone)
     B(x,z,.628,.366,.364,.119,0x5c5041,6)
     B(x,z,.724,.278,.28,3.112,0x634f3c,26)
     B(x,z,3.355,.368,.36,.171,rail,6)
     B(x,z,3.514,.436,.44,.138,beam,6)
     overheadBar(x,z,3.091,x-.617*u,z,3.667,.118,0x594738)
     overheadBar(x,z,3.071,x,z-.638*v,3.604,.126,0x695a4b)
    }
    // 柱间面向荷塘的长凳。内侧不设栏板，两座亭子之间可以横穿。
    const seat=()=>{
     for(let v of [-1.495,0,1.495]){
      B(v,.04,.372,.187,.581,.487,beam,6)
      B(v,.062,.734,.226,.691,.136,rail,6)
     }
     for(let j=-1;j<=1;j++)B(0,.071+j*.232,.857,3.573,.205,.107,0x8d7155,26)
     for(let j=0;j<3;j++)B(0,.368,.428+j*.143,3.608,.066,.091,0x6a5a46,26)
    }
    at(s*2.116,0,s*H,seat)
    at(0,s>0?-2.119:2.118,s>0?PI:0,seat)
    for(let k of duo){
     B(k*2.192,0,3.576,.244,5.476,.204,0x554635,26)
     B(0,k*2.189,3.749,5.467,.248,.176,0x634f40,26)
    }
    // 杉木椽从檐口通向脊顶，仰看时能看见四个开敞的屋面。
    for(let k=0;k<4;k++)at(0,0,k*H,()=>{
     const ring=(r,y)=>[[-r,y,r],[r,y,r]]
     for(let j=0;j<10;j++){
      const u=j/10,v=(j+1)/10
      const r=2.864-u*2.782,q=2.864-v*2.782
      const y=3.956+u*1.746,h=3.956+v*1.746
      const [a,b]=ring(r,y),[c,d]=ring(q,h)
      face4(a,b,d,c,[0x70777a,0x6f777c,0x747c7f][(j+k)%3],roof)
      const [e,f]=ring(r,y-.04)
      face4(e,f,b,a,0x4a5051,6)
     }
     const [a,b]=ring(2.864,3.839),[c,d]=ring(.082,5.581)
     face4(b,a,c,d,0x796656,26)
     B(0,2.823,3.803,5.716,.117,.149,0x473e36,6)
     for(let i=-2;i<=2;i++)overheadBar(i*1.063,2.734,3.809,i*.04,.118,5.503,.092,beam)
     overheadBar(2.765,2.765,3.81,.044,.044,5.503,.167,0x534538)
     overheadBar(2.833,2.833,3.956,.077,.077,5.705,.086,0x8d9491)
    })
    B(0,0,5.481,.258,.258,.238,0x5b6063,roof)
    B(0,0,5.709,.224,.223,.074,0x7d8583,roof)
   })
  })
  for(const [x,z] of [[176.361,-87.377],[179.964,-89.675],[184.3,-98.4],[178.2,-106.4],[182.247,-109.68],[186.873,-78.726],[179.7,-71.9],[190.4,-146.5],[190.2,-121.0]]){
   B(x,z,.014,.165,.159,.62,0x3c4241)
   B(x,z,.623,.238,.241,.198,0xf4dfb7,bulb,.77)
   B(x,z,.819,.289,.278,.121,0x454847,6)
   for(let k=0;k<3;k++)B(x,z,.626+k*.076,.259,.264,.034,0x343337,6)
   lamps.push([x,.72,z,2.6])
  }
 })
 // 石板旁的浅滩和芦苇见 sj3221、sj3222。块石沿岸线放，栈道和桥头留净空。
 const prior=seed
 own('water',()=>{
  for(let loop of [shore,small,south]){
   for(let i=0;i<loop.length;i++){
    const [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length]
    const n=ceil(hypot(u-x,v-z)/(loop===shore?1.857:1.036))
    for(let j=0;j<n;j++){
     const t=(j+.385)/n,k=i*5.133+j*2.316+x
     const a=lerp(x,u,t)+.159*sin(k),b=lerp(z,v,t)+.267*cos(k)
     if(inLane(a,b,.671)||a>175.148&&a<187.684&&b>-86.184&&b<-78.483)continue
     const w=.647+.189*sin(k*3.16),d=.579+.142*cos(k*2.731),h=.146+.084*sin(k*.872)
     const col=[0xae9d85,0x9e8b77,0xb7ab96,0x8c806d][(i+j)%4]
     B(a,b,.002,w,d,h,col,stone,0,k)
     B(a+.037,b-.054,h-.016,.764*w,.736*d,.637*h,tint(col,1.078),6,0,k+.126)
     if((i+j)%3===1){
      const m=a+.426*sin(k+.39),l=b+.268*cos(k+.39)
      B(m,l,.003,w*.521,d*.543,h*.849,tint(col,.903),stone,0,k-.465)
     }
    }
   }
  }
  // 秋季露出褐色残梗，冬天阔叶隐去。成簇的芦苇和浮叶分开，不盖住开阔水面。
  const margin=[[164.697,-185.911,168.735,-187.935,7],[176.641,-178.554,176.994,-168.332,11],
   [163.619,-144.679,160.307,-136.94,9],[160.772,-133.125,160.828,-118.641,14],
   [182.131,-131.932,183.178,-118.033,11],[176.74,-115.217,176.327,-108.213,8],
   [167.453,-94.743,170.388,-86.958,8],[177.459,-97.748,176.285,-92.772,9],
   [181.542,-96.232,182.338,-91.071,9],[175.333,-88.629,174.042,-80.136,11],
   [177.46,-70.934,181.024,-69.266,6],[187.617,-83.77,188.582,-76.639,8]]
  for(let [x,z,u,v,n] of margin)for(let j=0;j<n;j++){
   const k=x*.193+j*1.955,t=(j+.412)/n
   const a=lerp(x,u,t)+.541*sin(k*1.15),b=lerp(z,v,t)+.404*cos(k*2.9)
   if(inLane(a,b,.876)||!inLoop(shore,a,b)||inLoop(small,a,b)||inLoop(south,a,b))continue
   const h=.606+.25*sin(k*1.373)
   B(a,b,.011,.038,.039,h*.655,0x94764c,6)
   overheadBar(a,b,.048,a+.233*cos(k),b+.257*sin(k),h*.397,.037,0xb39762)
   B(a,b,.027,.124,.156,h*.921,j%2?0x8ca25b:0x748c40,38,0,k)
   B(a+.132*cos(k),b+.142*sin(k),.032,.147,.098,h*.672,0x879944,38,0,k+.942)
   if(j%3===2){
    B(a,b,h*.835,.071,.087,.224,0xa18946,38)
    B(a,b,.024,.374,.318,.104,0x839848,38,0,k+.833)
   }
  }
  // sj640 里树篱后有一只橙色救生圈。
  at(162.424,-159.814,-H,()=>{
   B(0,0,.003,.327,.412,.213,0xa6977c,stone)
   B(0,0,.201,.113,.121,1.728,0x4e5753,6)
   B(0,.096,1.769,.415,.321,.076,0x50564f,6)
   for(let j=0;j<16;j++){
    const a=j*TAU/16,b=(j+1)*TAU/16
    overheadBar(.363*cos(a),.222,1.371+.363*sin(a),.363*cos(b),.222,1.371+.363*sin(b),.13,j%4===0?0xffefcc:0xf38e21)
   }
  })
 })
 // 西岸跑道的第二排树沿弯道生长，岛上两边是细干高冠的水杉。
 for(let [x,z,h,p] of [
  [156.319,-173.491,10.476,.281],[156.432,-164.689,12.577,.41],
  [156.748,-114.793,11.441,.274],[157.541,-104.712,10.699,.512],[159.129,-96.364,11.323,.396],
  [189.955,-127.277,10.776,.274],[190.087,-118.672,11.783,.451],[191.258,-104.354,10.715,.518],
  [190.976,-94.173,11.627,.337],[191.742,-80.527,9.882,.423],
  [176.341,-88.953,11.688,.72],[180.655,-88.151,11.462,.742],[181.597,-101.008,12.317,.736]
 ]){
  const cypress=p>.69
  if(!inLane(x,z,.764)&&busy.every(([u,v])=>hypot(u-x,v-z)>2.77)){
   tree(x,z,h,p,{trunk:cypress?.486:.542,crown:cypress?.489:.816,evergreen:false})
  }
 }
 seed=prior
 // 矮地灯靠近水边，两盏圆灯装在同一根黑色灯柱上。
 function globes(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.008,.234,.199,.354,0x39463f)
   B(0,0,.361,.122,.122,3.913,0x39443f)
   B(0,0,4.121,1.332,.093,.119,0x37403f)
   for(let u of duo){
    B(u*.589,0,4.19,.239,.228,.132,0x46463c)
    B(u*.589,0,4.311,.377,.366,.308,0xede4cd,bulb,.77)
    B(u*.589,0,4.621,.266,.251,.091,0xf3f0d7,bulb,.82)
   }
  })
  lamps.push([x,4.583,z])
 }
 for(let [x,z,a] of [[198.6,-90,H],[197.8,-116,H],[197.5,-142,H],[196.4,-163,H],[189.1,-188,.882],
  [167.2,-204.7,0],[156.773,-185.26,H],[156.329,-169.05,H],[156.13,-149.6,H],[154.996,-131.5,H],[156.212,-112.889,H],[152.2,-92,H],[160.9,-68,1.237]])globes(x,z,a)
 dushuTrackLife(globes)
 // 东吴门旁的林荫步道和水杉。亭前及桥上保留朝南的观察面。
 function avenue(x,z,a,b,n){
  for(let j=0;j<n;j++){
   const u=lerp(x,a,j/(n-1)),v=lerp(z,b,j/(n-1))
   if(inLane(u,v,.727))continue
   tree(u,v,10.328+1.378*cos(j*.73+x),[.288,.337,.496,.653,.83][j%5],{trunk:.564})
  }
 }
 avenue(149.561,-200.736,149.643,-104.4,13)
 avenue(148.7,-99.8,164.784,-54,7)
 avenue(159.132,-205.582,185.346,-201.753,5)
 avenue(192.8,-190.6,198.6,-154.6,6)
 avenue(198.683,-149.673,199.44,-67.6,13)
 avenue(188.745,-177.62,189.547,-133.88,7)
 avenue(158.692,-187.43,158.116,-163.213,4)
 for(const [x,z,h] of [[181.3,-114,11.62],[181.51,-110.234,8.991],[185.723,-77.7,9.64],[176.8,-77.182,12.33],
  [180.18,-74.863,11.3],[183.8,-73.67,8.738],[186.9,-77.246,9.84],[172.94,-65.4,8.94]]){
  tree(x,z,h,.717,{crown:.633,trunk:.53})
 }
 for(let [x,z,h] of [[160,-159.7,9.416],[181.6,-165.4,9.147],[187.6,-120,8.44],[166.4,-84.71,8.961],[184.4,-101.4,7.65]]){
  // 岸边五株柳树的长枝在树冠边缘分叉，枝条和细叶共用季节状态。
  const start=current.wood.length
  tree(x,z,h,.352,{trunk:.76,evergreen:false})
  const growth=current.wood[start]
  if(!growth)continue
  for(let j=0;j<9;j++){
   const a=j*TAU/9+.317*x
   const r=h*(.219+.028*sin(j*1.152+x)),mx=x+sin(a)*r,mz=z+cos(a)*r
   const y=h*(.598+.068*sin(j*1.629-z))
   overheadBar(x,z,h*.344,mx,mz,y,.126,0x6a533e)
   for(let s of duo){
    const p=a+.14*s,u=sin(p),v=cos(p),t=sin(j*2.629+s*.66+x)
    const x1=mx+u*(.471+.136*t),z1=mz+v*(.471+.137*t),y1=y+.149*s
    const low=inLane(x1,z1,1.74)?3.697+.264*t:1.851+.561*t
    const span=max(.531,y1-low)
    overheadBar(mx,mz,y,x1,z1,y1,.076,0x7d6345)
    winterBar(x1,z1,y1,x1+.121*u,z1+.128*v,y1-.64*span,.041,0x987352)
    const first=boxes.length
    B(x1,z1,y1-.714,.417,.481,.981,0xdfe5ba,65,.377+.042*t,p)
    B(x1+.074*u,z1+.074*v,y1-.65*span,.217,.271,.626*span,0xe3edbf,65,.396+.037*t,p)
    B(x1+.149*u,z1+.149*v,y1-span,.143,.144,.396*span,0xe6efb9,65,.398+.037*t,p)
    crownTips(growth,first,[x1,z1,y1],true)
   }
  }
 }
 dushuLotusBeds(shore,small,south)
 seed=saved
}

// 水公园往北。球场、宿舍间的取件点按迎新指南的位置摆放，树下具体尺寸估计。
function dushuCourtsLane(){
 const prev=seed
 const foot=[[183.367,-318.25],[183.367,-291],[182.437,-264.758],[181.705,-245],[181.705,-213.858]]
 const links=[foot,[[178.427,-264.758],[204,-264.758]],[[199.454,-264.758],[199.454,-245]]]
 reserve(171.037,-307.828,23.879,9.239)
 reserve(173.961,-260.084,51.941,87.239)
 for(let [i,path] of links.entries()){
  let w=i===0?2.642:2.253
  road(path,w,-1)
  // 将地砖截止于网门及各车道边缘，不让铺装侵入球场。
  const paths=i===0?[[[183.367,-311.994],...path.slice(1,3),[181.799,-249.736]],[[181.705,-240.218],[181.705,-217.467]]]:
   i===1?[[[179.362,-264.758],[199.991,-264.758]]]:[[path[0],[199.454,-249.296]]]
  for(let p of paths){
   track(p,w+.503,'#a99b84')
   track(p,w,'#d4c8b5')
  }
 }
 // 篮架后方有一道树冠，仁爱路北岸的树行依水渠随路折转。
 for(let [x,z,u,v,n] of [[45.3,-318.918,128,-326.371,12],[132.446,-326.371,213.149,-326.371,12],[218.332,-325.936,326.908,-315.597,16]]){
  for(let j=0;j<n;j++){
   const t=j/(n-1)
   tree(lerp(x,u,t),lerp(z,v,t)+.183*sin(j*2),9.618+1.936*cos(j*2),[.382,.117,.294,.657,.137,.254][j%6])
  }
 }
 // 北侧的银白双坡棚。檐下立柱错开中间的篮架，留出南北通道。
 rect(170.959,-307.539,20.786,8.314,'#b8b6ac',0,.361)
 at(170.962,-307.612,0,()=>{
  const grey=0x697477
  for(let u of duo){
   for(let j=0;j<6;j++){
    B(0,u*(.334+.635*j),4.342-j*.173,19.931,.697,.229,u>0?0xd0d6d9:0xe2e7e8,roof)
   }
   B(0,u*3.824,3.349,20.011,.166,.257,0x9aa8ab,6)
   B(0,u*3.426,3.254,19.612,.225,.236,grey,6)
   for(let dx of [-9.46,-4.818,4.818,9.46]){
    B(dx,u*3.38,.017,.335,.351,.273,0xa8aca7,stone)
    B(dx,u*3.38,.288,.16,.163,3.097,grey,6)
    overheadBar(dx,u*3.598,3.398,dx,0,4.307,.144,grey)
    overheadBar(dx,u*3.381,2.638,dx,u*2.568,3.468,.114,grey)
   }
  }
  B(0,0,4.506,20.013,.491,.209,0xe7eaeb,roof)
  for(let x of [-9.459,-4.818,4.818,9.459]){
   B(x,0,3.303,.171,6.969,.166,grey,6)
   B(x,0,3.434,.083,.109,.826,grey,6)
   for(let s of duo)overheadBar(x,0,3.521,x,s*1.688,3.852,.088,grey)
  }
  // 近景可看到檐下的横向檩条，纵向留出穿棚通道。
  for(let s of duo)for(let k=0;k<3;k++){
   const z=s*(k*.959+.73)
   B(0,z,4.174-abs(z)*.262,19.082,.096,.116,0xa2aaac,6)
  }
  for(let x of [-6.894,-2.298,2.298,6.894]){
   B(x,-1.474,3.794,1.633,.171,.193,0x606a6e,6)
   B(x,-1.482,3.722,1.438,.136,.089,0xffefd4,bulb,.803)
  }
 })
 // MPA 球场近照，两侧树下有蓝紫色的健身立柱。靠网留出门口，不占用步道。
 for(let u of [1])for(let [j,z] of [-297.23,-283.072,-272.104,-257.638,-235.862,-220.913].entries()){
  const x=(z<-280?170.885:z<-245?170.048:169.32)+(u>0?15.926:-13.626)
  rect(x,z,2.289,3.114,'#bdb2a0',0,.372)
  at(x,z,H*u,()=>{
   const violet=0x544983,steel=0x939b9c
   for(let side of duo){
    B(side*.777,0,.067,.142,.162,1.829,violet,6)
    B(side*.777,0,.024,.243,.251,.125,steel,6)
    B(side*.777,0,1.842,.175,.185,.095,0xb6b6bd,6)
   }
   B(0,0,1.213,1.631,.096,.108,violet,6)
   if(j%2){
    for(let s of duo){
     B(s*.585,.225,.379,.081,1.071,.094,steel,6)
     B(s*.585,.023,.427,.161,.914,.098,0x4f435f,6)
     overheadBar(.616*s,.101,.34,.72*s,0,1.408,.078,violet)
    }
   }else{
    B(0,0,1.725,1.594,.142,.101,steel,6)
    for(let s of duo)B(s*.374,.164,.23,.106,.091,1.462,violet,6)
    B(0,.164,.276,.893,.465,.132,0x8689a4,6)
   }
  })
 }
 reserve(151.759,-261.118,19.416,96.922)
 for(let [x,z] of [[193.68,-298.89],[189.871,-294.422],[193.352,-283.229],[190.749,-275.358],[194.011,-269.556],[190.427,-249.491],[190.699,-238.987],[193.271,-231.038],[190.582,-224.293],[195.158,-220.412]]){
  tree(x,z,11.138+1.961*sin(z),.429)
  bush(x,z,2.037,0x668c41)
 }
 // 迎新指南只说明取件点在篮球场东侧。木箱、滑窗和内侧货架按门厅净空估排。
 rect(194.82,-257.201,10.891,11.539,'#bcb6a6',0,.379)
 at(193.587,-257.257,H,()=>{
  const edge=0x64717a,light=0xd5d9d6,bed=0x908f84,alum=0xb5c1c3
  B(0,-.317,.012,9.876,5.529,.184,bed,stone)
  B(0,-.369,.192,9.539,5.463,.068,0xc6c2b4,6)
  B(0,-2.978,.244,9.576,.185,3.958,light,6)
  B(0,2.722,.012,3.408,1.113,.128,0xb4a998,stone)
  B(0,2.412,4.056,9.788,.773,.151,edge,6)
  const box=(x,z,y,w,d,h,c)=>{
   B(x,z,y,w,d,h,c)
   B(x,z,y+h-.012,.101,d+.016,.029,0xe1c598,6)
   B(x+w*.208,z+d*.5,y+h*.256,w*.296,.034,h*.501,0xf1e9d9,6)
  }
  for(let s of duo){
   B(s*4.741,-.311,.162,.194,5.393,4.033,light,6)
   B(s*4.883,-.222,1.273,.108,2.532,1.151,0x4a6b78,sash,.419)
   B(s*4.739,2.323,.194,.215,.248,4.007,edge,6)
   B(s*2.977,2.304,.243,3.438,.167,.743,light,6)
   B(s*2.943,2.294,2.563,3.431,.184,.953,0x466475,curtain,.588)
   B(s*2.913,2.387,2.496,3.472,.136,.126,alum,6)
   B(s*2.863,2.512,.916,3.653,.851,.151,0xdddcd5,6)
   B(s*1.237,2.383,.163,.118,.232,3.314,edge,6)
   B(s*1.818,2.376,1.058,1.091,.114,1.461,0x54717d,sash,.611)
   B(s*2.394,2.397,1.043,.099,.116,1.451,alum,6)
   B(s*4.349,2.356,1.031,.667,.117,1.479,0x425a68,curtain,.508)
   B(s*4.034,2.377,1.056,.086,.133,1.463,alum,6)
   B(s*1.779,2.457,.203,1.054,.107,3.295,0x617989,curtain,.299)
   for(let v of [-1,1])B(s*1.785+v*.541,2.484,.191,.081,.147,3.279,alum,6)
   B(s*1.371,2.583,1.171,.069,.097,.63,0xe4e7df,6)
   B(s*2.189,-2.147,.24,4.062,.969,.191,0x515964,6)
   for(let j of [-1,1])B(s*2.189+j*1.97,-2.131,.188,.074,1.053,2.857,0x6f797e,6)
   for(let j=0;j<4;j++){
    const y=.412+j*.803
    B(s*2.189,-2.147,y,4.052,.991,.096,0x81909b,6)
    for(let m=0;m<4;m++){
     const u=m*3.61+j+s,k=sin(u),w=.713+.109*k
     box(s*2.189+(m-1.5)*.902,-2.106,y+.088,w,.609+.178*k,.443+.132*cos(u),[0xbe915d,0xd6bc8e,0xd4ae7b,0xb99162][(j+m)%4])
    }
   }
   B(s*2.449,-.037,4.055,.238,3.611,.137,0xffefd1,bulb,.65)
  }
  for(let [x,w,h] of [[-3.711,.662,.441],[-3.081,.521,.281],[2.744,.528,.285],[3.416,.737,.476]])box(x,2.719,1.063,w,.451,h,0xb68a5d)
  B(0,.166,4.156,10.114,6.974,.182,0xe3e3da,roof)
  for(let i=-4;i<=4;i++)B(1.054*i,.165,4.323,.089,6.894,.084,0xabb3af,roof)
  B(0,2.535,3.463,9.656,.742,.716,0x2c83a1,6)
  wallSign(0,2.769,3.466,'菜鸟驿站',4.239,.698,0x237da1,0xf4f3ec)
  B(0,3.585,4.136,10.117,.193,.197,edge,6)
 })
 seed=prev
}

function dushuNorthHoops(){
 // 一期球架的白框内可以望见后排树冠。钢臂向篮板上缘分叉，篮网下半段为红色。
 function northHoop(){
  const green=0x478e86,dark=0x28645f,paint=0xf0f0e9
  cover(0,-.14,.776,1.089,0,.34)
  B(0,-.167,.019,.741,1.068,.142,0xb2b8b0,stone)
  B(0,-.122,.148,.393,.656,.273,dark,6)
  B(0,-.114,.407,.181,.226,2.731,green,6)
  B(0,.478,3.086,.243,1.526,.169,green,6)
  overheadBar(0,-.156,2.278,0,1.109,3.144,.089,dark)
  for(let s of duo){
   overheadBar(0,.085,3.178,s*.911,1.213,4.184,.067,green)
   overheadBar(0,.103,3.158,s*.851,1.219,3.118,.057,green)
   B(s*.941,1.237,3.044,.048,.054,1.177,paint,6)
   B(s*.945,1.238,3.031,.064,.071,.461,dark,6)
   B(s*.321,1.242,3.147,.039,.053,.478,paint,6)
  }
  for(let y of [3.059,4.178])B(0,1.239,y,1.913,.065,.051,paint,6)
  for(let y of [3.142,3.606])B(0,1.244,y,.664,.048,.039,paint,6)
  B(0,1.242,3.029,.309,.144,.269,dark,6)
  B(0,1.399,3.127,.161,.236,.076,0xa73d2e,6)
  ring(0,1.759,3.154,.273,.047,.049,0xd45036,6,10)
  for(let i=0;i<10;i++){
   const a=i*TAU/10,k=i%2?-1:1
   const p=(r,u,y)=>[sin(u)*r,1.759+cos(u)*r,y]
   const mid=p(.209,a+.277*k,2.902)
   overheadBar(...p(.267,a,3.165),...mid,.024,0xf3ecdf)
   overheadBar(...mid,...p(.153,a,2.714),.024,0xcc503d)
  }
  ring(0,1.759,2.909,.208,.021,.019,0xe8e1ce,6,8)
 }
 // 栏杆的横档留在斜网外侧，靠东的窄门向场内折回。
 function panel(x,z,a,w){
  at(x,z,a,()=>{
   const n=max(1,round(w/3.189))
   B(0,0,.103,w,.047,1.287,0x253f3c,35)
   for(let y of [.165,.697,1.161,1.381])B(0,.012,y,w,.087,y>1.36?.084:.056,0x254745,6)
   for(let j=0;j<=n;j++){
    const dx=(j/n-.5)*w
    B(dx,0,.021,.107,.123,1.479,0x23403d,6)
    B(dx,0,.015,.181,.173,.197,0x8d8f84,stone)
    for(let y of [.512,1.188])B(dx,.056,y,.172,.067,.081,0x324d48,6)
   }
  })
 }
 const colors=['#b57172','#66a791','#69a28d'],line='#eee9df'
 for(let [x,z,d] of [[171,-290.814,23.74],[170.086,-264.758,24.769],[169.287,-228.199,22.88]]){
  playArea(x,z,0,18.434,d,()=>{
   const w=16.148,b=w*.424,e=d*.411
   current.courts.push([x,z,0,w/2,d/2,1,colors])
   rect(0,0,16.792,d+.422,colors[0])
   rect(0,0,2*b+.23,2*e+.23,line)
   rect(0,0,b*2,e*2,colors[1])
   rect(0,0,2*b,.136,line)
   fill(oval(0,0,e*.149,e*.149),colors[2])
   track(oval(0,0,e*.15,e*.15),.133,line)
   for(let s of duo){
    rect(0,s*e*.79,b*.69,e*.417,colors[2])
    track([[-b*.346,e*s],[-b*.346,e*s*.578],[b*.346,e*s*.578],[b*.346,e*s]],.14,line)
    track(oval(0,e*s*.578,e*.133,e*.131,18,s<0?H:-H,s<0?3*H:H),.132,line)
    track(oval(0,e*s*.98,b*.831,e*.567,22,s<0?-H:H,s<0?H:3*H),.133,line)
    at(0,s*(e+.414),s===1?PI:0,northHoop)
    const hz=d*.5+.239,gap=3.734
    for(let k of duo){
     const w1=8.34-gap/2,w2=hz-gap/2
     panel(k*(gap+w1)*.5,hz*s,0,w1-.061)
     panel(s*8.342,k*(gap+w2)*.5,H,w2-.101)
    }
    const u=s*8.817,v=s*6.747
    B(u,v,.026,.441,.45,.211,0x9d9c92,stone)
    B(u,v,.216,.148,.153,7.811,0xe7e7e0,6)
    overheadBar(u,v,7.562,u-s*.417,v,7.986,.101,0xc4cbcc)
    B(u-s*.231,v,7.956,.593,.102,.138,0x879094,6)
    B(u-s*.558,v,7.987,.501,.732,.148,0x8d939a,6)
    B(u-s*.563,v,7.91,.454,.674,.098,0xfff5dd,bulb,.891)
    // 球场外的窄凳和蓝紫色健身设施分开摆设。
    const a=5.649*s
    B(s*7.639,a,.012,.46,.962,.351,0xaba99a,stone)
    B(s*7.639,a,.351,.557,1.143,.129,0xdddacd,6)
   }
   dushuNetDoor(8.341,0,H,3.728,1.46,false)
  })
 }
}
function dushuSouthGames(){
 // 东吴跃动的近照中，球架上方是两根折线拉杆，篮板白框内能看见身后的围网。
 const steel=0x367d72,dark=0x285351,alum=0xe0e4da,paint=0x539486
 function stand(){
  cover(0,-.23,1.26,1.44,0,.42)
  B(0,-.079,.006,.526,.574,.112,0xbdb8a8,stone)
  B(0,-.079,.116,.269,.283,.17,dark,6)
  B(0,-.079,.279,.198,.203,3.816,steel,6)
  B(0,-.074,4.031,.27,.411,.117,paint,6)
  B(0,.665,3.092,.189,1.593,.134,steel,6)
  B(0,.021,3.041,.239,.306,.242,dark,6)
  // 斜拉杆汇在悬臂的耳板上。白框内留空，透出背后的围网。
  B(0,.59,3.168,.328,.23,.139,paint,6)
  B(0,.59,3.215,.369,.092,.067,alum,6)
  for(let s of duo){
   overheadBar(s*.109,-.094,4.063,s*.135,.598,3.22,.057,dark)
   overheadBar(s*.135,.598,3.22,s*.586,1.161,4.011,.063,paint)
   overheadBar(s*.586,1.161,4.011,s*.842,1.411,4.155,.057,steel)
   B(s*.899,1.439,3.031,.064,.071,1.149,alum,6)
   B(s*.895,1.406,3.04,.086,.096,.297,dark,6)
   B(s*.312,1.459,3.154,.046,.047,.478,dark,6)
   for(let t of duo)B(s*.184,-.079+t*.201,.116,.059,.064,.047,0x636d67,6)
  }
  for(let y of [3.017,4.153])B(0,1.432,y,1.868,.075,.062,steel,6)
  for(let y of [3.151,3.617])B(0,1.457,y,.659,.059,.047,dark,6)
  B(0,1.448,3.042,.249,.162,.171,dark,6)
  B(0,1.569,3.091,.194,.21,.084,0x9e4124,6)
  ring(0,1.923,3.12,.271,.039,.043,0xb94a2d,6,10)
  // 上下两排的结错开半格，下口收窄。
  for(let i=0;i<10;i++){
   const a=TAU*i/10
   const p=(t,r,y)=>[sin(t)*r,1.923+cos(t)*r,y]
   for(let s of duo){
    const middle=p(a+s*PI/10,.181,2.885)
    overheadBar(...p(a,.257,3.132),...middle,.018,0xe2ddd2)
    overheadBar(...middle,...p(a,.139,2.651),.017,0xf5f0de)
   }
  }
  ring(0,1.923,2.64,.142,.023,.025,0xe6e0d7,6,8)
 }
 function paintField(x,z,w,d,volley){
   const a=volley?H:0
   const tones=volley?['#89a381','#8da477','#92ac7c']:['#3a6592','#669667','#345f8d']
   const b=w*(volley?.313:.424),e=d*.411
   current.courts.push([...dot(x,z),A+a,w*.5,d*.5,volley?3:1,tones])
   // 俯视底图和三维共用围网内的场线位置。手绘图压缩了南北距离。
   pen.save();pen.translate(x,z);pen.rotate(-a)
   const stripe='#f4f4da',line=q=>track(q,.107,stripe,null,true)
   rect(0,0,w+.049,d+.034,tones[0])
   rect(0,0,b*2+.229,e*2+.217,stripe)
   rect(0,0,b*2,e*2,tones[1])
   if(!volley){
    const mid=oval(0,0,b*.241,e*.132)
    fill(mid,tones[2]);line(mid)
   }
   line([[-b,0],[b,0]])
   for(let s of duo){
    if(volley)line([[-b,e*s*.312],[b,e*s*.312]])
    else{
     rect(0,e*s*.793,b*.653,e*.412,tones[2])
     line([[-b*.326,e*s],[-b*.326,e*s*.586],[b*.326,e*s*.586],[b*.326,e*s]])
     line(oval(0,e*s*.586,b*.226,e*.127,18,s<0?H:-H,s<0?3*H:H))
     line(oval(0,e*s*.91,b*.841,e*.499,22,s<0?-H:H,s<0?H:3*H))
    }
   }
   pen.restore()
   at(x,z,a,()=>{
    if(!volley){
     for(let s of duo)at(0,s*(d/2-.841),s>0?PI:0,stand)
     return
    }
    const reach=b+.211
    for(let s of duo){
     B(s*reach,0,.012,.246,.227,.151,0x898e88,stone)
     B(s*reach,0,.127,.127,.146,2.476,steel,6)
     B(s*reach,0,2.546,.172,.171,.11,dark,6)
     B(s*reach,.098,1.204,.168,.127,.272,0x455751,6)
     B(s*reach,.195,1.201,.044,.066,.191,0xced5c5)
     for(let y of [1.511,2.371])B(s*reach,0,y,.162,.199,.103,alum,6)
     // 卷网器、网绳和立在边线的红白标志杆。
     B(s*b,.044,1.539,.052,.055,1.169,alum)
     B(s*b,.046,2.656,.056,.059,.201,0xb44236)
    }
    B(0,0,1.511,reach*2,.047,.877,0x324c45,35,-.878)
    B(0,0,2.371,reach*2,.068,.089,alum)
    B(0,0,1.493,reach*2,.063,.058,alum)
   })
 }
 // 五六食堂对面是银灰围网，墙角有拉杆，靠两条路各有入口。白色罩棚按建成后航拍布置。
 function gamesNet(x,z,w,a=0){
  at(x,z,a,()=>{
   const h=3.896,n=max(1,round(w/4.642)),post=0xb4b7b2
   B(0,0,.094,w,.045,h-.16,0x747c78,35)
   for(let i=0;i<=n;i++){
    const u=(i/n-.5)*w
    B(u,0,.006,.089,.096,h,post,6)
    B(u,0,.003,.151,.162,.191,0x9a9b99,12)
    B(u,0,h-.018,.109,.117,.073,post,6)
   }
   for(let y of [.131,h-.118])B(0,0,y,w,.084,.077,post,6)
  })
 }
 function dushuPinkBench(x,z,count,side,canopy=false){
  const a=side<0?H:-H,c=0xe3a7b0
  dushuShellSeats(x,z,a,count,c)
  if(!canopy)return
  at(x,z,a,()=>{
   const w=count*.728+.327
   for(let s of duo){
    B(s*(w*.5-.203),-.362,.008,.085,.087,2.348,0x989999,6)
    overheadBar(s*(w*.5-.203),-.36,1.939,s*(w*.5-.203),.426,2.267,.061,0x898e89)
    B(s*(w*.5-.202),.224,2.251,.081,1.334,.081,0x959a98)
   }
   B(0,.226,2.333,w,1.364,.097,0xedece8,6)
   B(0,.903,2.286,w,.061,.119,0xc7cacd,6)
  })
 }
 reserve(273.89,78.831,62.15,13.827)
 playArea(273.89,115.294,0,62.153,59.838,()=>{
  rect(0,-6.615,62.327,73.177,'#bab7a8',0,.341)
  for(let [z,d] of [[-30.536,24.145],[8.984,13.45],[22.792,13.45]]){
   for(let j=-1.5;j<=1.5;j++)paintField(j*15.124,z,15.137,d,false)
  }
  rect(0,-8.198,60.528,20.478,'#87a483')
  for(let j=-1.5;j<=1.5;j++)for(let k of duo)paintField(j*14.902,-8.198+k*5.133,10.229,14.902,true)
  for(let z of [-42.853,-18.361,-8.198,2.081,29.761])for(let s of duo){
   const end=z===29.761?30.658:z===-42.853?30.64:s<0&&z===-8.198?27.432:29.818
   const start=z===29.761?2.178:1.903
   gamesNet(s*(end+start)*.5,z,end-start)
  }
  for(let [x,spans] of [
   [-30.682,[[-42.821,-32.593],[-28.427,-10.581],[-5.816,12.238],[16.894,29.694]]],
   [30.682,[[-42.821,-2.193],[2.193,13.634],[18.027,29.697]]],
   [0,[[4.046,13.611],[18.035,25.492]]]
  ])for(let [lo,hi] of spans)gamesNet(x,(lo+hi)*.5,hi-lo,H)
  for(let [x,z,a,w] of [[30.682,0,H,4.364],[30.682,15.832,H,4.364],[0,29.761,0,4.364],[-30.682,14.57,-H,4.614]]){
   dushuNetDoor(x,z,a,w,3.896)
  }
  for(const [z,n] of [[-14.563,7],[-5.267,6],[10.117,4],[21.166,7]])dushuPinkBench(30.079,z,n,1)
  for(const [z,n,roof] of [[-21.953,6,1],[-13.541,6,0],[-2.515,7,1],[6.92,5,0],[22.118,6,0]])dushuPinkBench(-30.068,z,n,-1,roof)
  at(32.044,25.812,H,()=>{
   for(let u of duo)for(let k of duo){
    B(u*1.852,k*1.012,.011,.089,.093,2.446,0xd0dad6,6)
    overheadBar(u*1.835,k*1.012,1.879,u*1.281,k*1.012,2.442,.061,0xd5cfbd)
    overheadBar(u*1.842,k*1.012,2.445,0,0,3.163,.083,0x8e413a)
   }
   for(let u of duo)B(0,u*1.015,2.346,3.778,.078,.098,0xaf5147)
   for(let i=0;i<5;i++)B(0,0,2.431+i*.137,4.217-i*.786,2.482-i*.437,.151,i?0xb1494b:0x92383e,roof)
   B(0,-.731,.018,2.803,.503,.79,0x99524b,stone)
   B(0,-.702,.771,2.886,.597,.116,0xd8c8af)
  })
  for(let j=0;j<5;j++){
   const z=4.406+j*1.74
   B(31.906,z,.009,2.097,.105,.016,0xfff6d8,6)
   if(j<4)parkedCycle(31.92,z+.772,[.044,-.08,.115,.052][j],[0x46909b,0x535d61,0x476379,0xaca399][j],j===1)
  }
  const saved=seed
  for(let j=0;j<7;j++){
   const z=-17.124-j*1.533
   B(31.914,z,.009,2.107,.093,.016,0xfff6d8,6)
   if(j<6&&j!==2)parkedCycle(31.874,z-.713,.121*sin(j*1.83),[0x5b7478,0x666b71,0x9ca7ad,0xa14439,0x468083,0x918467][j],j===4)
  }
  seed=saved
 })
}
function dushuBlueCourts(){
 playArea(-58.57,182.257,.0136,92.035,41.516,()=>{
  rect(0,0,92.384,41.75,'#b0b2ab',0,.519)
  const step=10.623
  for(let r of duo){
   for(let j=0;j<6;j++)outdoorCourt(-40.022+j*step,r*10.439,step,19.829,'tennis')
   for(let j=0;j<2;j++)outdoorCourt(26.693+j*12.397,r*10.448,12.397,19.845,'blue')
   // 网球区与篮球区之间留门洞，围网下部挂挡风布。
   for(let x of [-13.52,20.349]){
    sideNet(x,r*11.347,18.213,H,3.611)
    B(x,r*11.347,.055,.163,18.112,1.526,0x397872)
   }
   for(let x of [-44.579,-13.518,20.382,44.756])at(x,r*18.227,r>0?PI:0,()=>{
    B(0,0,0,.226,.244,8.239,0x337563)
    B(0,0,7.937,1.963,.244,.398,0x32735d)
    for(let s of duo)B(s*.562,.144,7.673,.796,.234,.637,0xf4f2e6,bulb,.63)
   })
  }
  pitchBorder(91.652,41.11,3.687,4.52)
  // 两列网球场之间是一段一段的绿布和网片，开口对着各组的侧门。
  for(let x of [-30.984,2.807]){
   sideNet(x,0,27.757,0,3.682)
   B(x,0,.075,27.637,.117,1.574,0x327169)
   dushuGreenSeat(x,-.934,PI,true)
   dushuGreenSeat(x+4.429,.912,0)
  }
  for(let k of duo){
   dushuNetDoor(k*45.826,0,k*H,4.508,3.684)
   dushuNetDoor(0,k*20.555,k<0?PI:0,4.51,3.683)
   B(-45.692,k*11.369,.078,.177,18.127,2.816,0x295a56)
   dushuGreenSeat(21.253,k*11.146,H)
   for(let x of [-31.308,2.296])B(x,k*20.549,.085,27.441,.137,1.496,0x366e67)
   for(let u of duo){
    const x=u<0?-24.087:7.781
    B(x,k*19.743,.061,.19,.173,7.884,0x365f53,6)
    B(x,k*19.743,7.905,1.76,.287,.226,0x345f54,6)
    for(let side of duo)B(x+side*.432,k*19.743,7.781,.678,.442,.296,0xe7eae3,bulb,.674)
   }
  }
 })
}

// 独墅湖二期宿舍间一层公共门厅（正面朝+z，左右x=±w/2封口接宿舍，总高≤5.34，前突≤2.94）
function dushuPairHall(w,d,festive,westDorm=false){
 w=w||15.6;d=d||11.2
 const hw=w*.5,hz=d*.5
 const wallCol=0xe8eae6,wallShade=0xd5d9d6,whiteCol=0xf3f4f0,capCol=0xdce0de
 const roofCol=0x8d9194,plinthCol=0xa8aba8,cheekCol=0xc5beb1
 const stepA=0xdad4c4,stepB=0xd1cab9,stepNose=0xc1b9a7
 const steelCol=0xd1d7dc,mullionCol=0x464f56,glassWin=0x3a5765,glassDoor=0x334e5b
 const fretBg=0x42484e,fretBar=0x646b72,signFrame=0x2e343a,signWhite=0xf4f3ee
 const handleCol=0xcbc3ae,greenBar=0x27884a
 const festRed=0xd82722,festDark=0xae1b18,festGold=0xe8b538

 // 仅覆盖主体范围以排除树木，不覆盖前阶与道路
 cover(0,0,w,d,0,.14)

 const recess=.56,coreD=d-recess,coreZ=-recess*.5
 const pierIn=2.18,pierOut=2.96,pierCx=2.57,pierW=.78
 const canHalf=3.48,canW=6.96,endW=.42
 const stairHalf=3.60,stairW=7.20,platH=1.08,platD=.96

 // 1. 主体核心体块、屋面与女儿墙（左右端严格止于±w/2，与宿舍无缝封口）
 B(0,coreZ,0,w,coreD,.46,plinthCol,stone)
 B(0,coreZ,.46,w,coreD,4.20,wallCol,stone)
 B(0,hz-recess*.5,0,pierOut*2,recess,platH,plinthCol,stone)
 B(0,-recess*.5+.193,4.66,w-.76,d-recess-.39,.078,roofCol,roof)

 // 左右端头封边墙柱与前檐翼段
 for(let s of duo){
  let ex=s*(hw-endW*.5)
  B(ex,hz-recess*.5,0,endW,recess,.46,plinthCol,stone)
  B(ex,hz-recess*.5,.46,endW,recess,4.20,wallCol,stone)
  let lintelW=hw-endW-canHalf,lintelX=s*(canHalf+lintelW*.5)
  B(lintelX,hz-recess*.5,4.02,lintelW,recess,.64,wallCol,stone)
  // 前女儿墙左右翼（避开门罩，避免共面）与通长滴水线
  let paraW=hw-.38-canHalf,paraX=s*(canHalf+paraW*.5)
  let dripW=hw-canHalf,dripX=s*(canHalf+dripW*.5)
  B(paraX,hz-.19,4.66,paraW,.38,.26,wallCol,cornice)
  B(paraX,hz-.19,4.92,paraW,.42,.08,capCol,roof)
  B(dripX,hz+.03,4.58,dripW,.06,.08,capCol,cornice)
  // 左右端女儿墙与压顶（与前后压顶齐平封口）
  B(s*(hw-.19),.19,4.66,.38,d-.38,.26,wallCol,cornice)
  B(s*(hw-.19),.21,4.92,.38,d-.38,.08,capCol,roof)
 }
 // 背面女儿墙、压顶与滴水线
 B(0,-hz+.19,4.66,w,.38,.26,wallCol,cornice)
 B(0,-hz+.19,4.92,w,.42,.08,capCol,roof)
 B(0,-hz-.03,4.58,w,.06,.08,capCol,cornice)
 // 屋面低矮检修口与排气帽（保持单层平顶轮廓）
 B(-w*.24,-d*.14,4.735,1.55,1.25,.38,wallShade,cornice)
 B(-w*.24,-d*.14,5.06,1.67,1.37,.08,capCol,roof)
 B(w*.26,-d*.18,4.735,.76,.76,.34,0x9fa5aa,cornice)

 // 2. 矮白顶方块门罩（悬挑出正面墙1.88，顶高5.34）
 B(0,hz-recess*.5,4.02,canW,recess,.36,wallCol,stone)
 B(0,hz+.86,4.30,canW-.32,1.72,.08,wallShade,cornice)
 B(0,hz+1.80,4.30,canW,.16,.08,whiteCol,cornice)
 for(let s of duo)B(s*(canHalf-.08),hz+.86,4.30,.16,1.72,.08,whiteCol,cornice)
 B(0,hz+.66,4.38,canW,2.44,.88,whiteCol,cornice)
 B(0,hz+.66,5.26,canW+.08,2.52,.08,capCol,roof)
 for(let s of duo)B(s*1.45,hz+.94,4.26,.28,.28,.04,0xfff1cf,bulb,.75)

 // 3. 入口双白柱、四扇白门（上半蓝灰玻璃、拉手、小绿条）与深灰回纹门头
 for(let s of duo){
  B(s*pierCx,hz-.24,platH,pierW,.64,.12,plinthCol,cornice)
  B(s*pierCx,hz-.25,platH+.12,pierW,.62,2.82,whiteCol,stone)
 }
 B(0,hz-.24,platH,pierIn*2,.20,.04,mullionCol,cornice)
 B(0,hz-.49,platH+.04,pierIn*2,.10,2.04,0x1f2d35)
 B(0,hz-.23,3.16,pierIn*2,.14,.08,whiteCol,cornice)
 for(let i=0;i<4;i++){
  let dx=(-1.5+i)*1.08
  B(dx,hz-.24,platH+.04,1.04,.10,.92,whiteCol,cornice)
  B(dx,hz-.24,3.04,1.04,.10,.12,whiteCol,cornice)
  for(let s of duo)B(dx+s*.45,hz-.24,2.04,.14,.10,1.00,whiteCol,cornice)
  B(dx,hz-.25,2.04,.76,.04,1.00,glassDoor,pane,.52)
 }
 // 中央双门金属拉手、门禁盒与左右外门小绿条
 for(let s of duo)B(s*.11,hz-.15,1.72,.055,.08,.34,handleCol,cornice)
 B(-.14,hz-.17,2.08,.09,.04,.14,0x252a30)
 for(let s of duo)B(s*1.62,hz-.178,1.89,.86,.024,.09,greenBar)

 // 门头深灰回纹横额（常驻结构，层次错开防共面）
 B(0,hz-.24,3.24,pierIn*2,.12,.78,fretBg,screenWall)
 B(0,hz-.16,3.96,pierIn*2,.04,.06,fretBar,cornice)
 B(0,hz-.16,3.24,pierIn*2,.04,.06,fretBar,cornice)
 for(let s of duo)B(s*(pierIn-.03),hz-.16,3.30,.06,.04,.66,fretBar,cornice)
 for(let fy of [3.44,3.80])B(0,hz-.162,fy,pierIn*2-.12,.035,.04,fretBar,cornice)
 for(let fx of [-1.76,-1.24,0,1.24,1.76])B(fx,hz-.157,3.30,.04,.045,.66,fretBar,cornice)

 // 4. 宽阔浅米色花岗石8级台阶、平台、侧挡墙、低矮白墙与不锈钢扶手（最前至hz+2.94）
 B(0,hz+platD*.5,0,stairW,platD,platH-.025,stepA,stone)
 B(0,hz+platD*.5+.01,platH-.025,stairW,platD+.02,.025,stepNose,cornice)
 const stepRise=platH/8,tread=.28
 for(let j=0;j<7;j++){
  let yTop=platH-(j+1)*stepRise,zc=hz+platD+(j+.5)*tread
  B(0,zc,0,stairW,tread,yTop-.025,j%2?stepA:stepB,stone)
  B(0,zc+.009,yTop-.025,stairW,tread+.018,.025,j%2?stepNose:0xb9b1a0,cornice)
 }
 for(let s of duo){
  // 台阶两侧三段式石材挡墙与顶缘低矮白墙
  B(s*(stairHalf+.12),hz+1.29,0,.24,.66,.94,cheekCol,stone)
  B(s*(stairHalf+.12),hz+1.95,0,.24,.66,.60,cheekCol,stone)
  B(s*(stairHalf+.12),hz+2.60,0,.24,.64,.28,cheekCol,stone)
  B(s*(stairHalf+.17),hz+platD*.5,0,.34,platD,2.18,whiteCol,stone)
  B(s*(stairHalf+.17),hz+platD*.5+.015,2.18,.40,platD+.03,.06,capCol,cornice)
  // 不锈钢立柱与斜向多杆扶手（overheadBar）
  let rx=s*(stairHalf+.12)
  B(rx,hz+.98,.94,.055,.055,1.08,steelCol,cornice)
  B(rx,hz+1.94,.60,.055,.055,.95,steelCol,cornice)
  B(rx,hz+2.90,.28,.055,.055,.80,steelCol,cornice)
  overheadBar(rx,hz+.98,2.02,rx,hz+2.90,1.08,.058,steelCol)
  overheadBar(rx,hz+.74,2.02,rx,hz+.98,2.02,.054,steelCol)
  for(let dy of [.22,.44,.66])overheadBar(rx,hz+.98,2.02-dy,rx,hz+2.90,1.08-dy,.030,steelCol)
 }

 // 5. 左右大面积落地窗与浅色窗台基座
 const winIn=pierOut,winOut=hw-endW,winW=winOut-winIn,winCx=(winIn+winOut)*.5
 for(let s of duo){
  let cx=s*winCx
  B(cx,hz-.31,0,winW,.50,.46,wallCol,stone)
  B(cx,hz-.25,.46,winW,.46,.06,capCol,cornice)
  B(cx,hz-.36,.52,winW,.12,3.50,glassWin,curtain,.44)
  B(cx,hz-.25,.52,winW,.10,.06,mullionCol,cornice)
  B(cx,hz-.25,3.96,winW,.10,.06,mullionCol,cornice)
  B(cx,hz-.25,3.24,winW,.08,.07,mullionCol,cornice)
  B(cx,hz-.25,1.18,winW,.07,.06,0xd6dbd9,cornice)
  for(let t of [1/3,2/3])B(s*(winIn+winW*t),hz-.245,.58,.08,.11,3.38,mullionCol,cornice)
 }

 // 共用门厅，白色门扇和不锈钢栏杆参照独A门厅；独B门楣留白。
 if(westDorm){
  B(0,hz+1.884,4.352,canW-.209,.048,.085,0xa2aaad,cornice)
  for(let sign of duo){
   const x=sign*winCx
   B(x,hz-.139,.437,winW+.1,.316,.089,stepB,stone)
   B(x,hz-.21,3.781,winW-.149,.219,.219,0xb3aaa0,screenWall)
   for(let k of [1/3,2/3])B(sign*(winIn+winW*k),hz-.174,1.284,.041,.054,1.812,steelCol,6)
   B(sign*.103,hz-.087,1.736,.056,.097,.386,0xb6a069,6)
   for(let y of [1.757,2.047])B(sign*.104,hz-.131,y,.061,.183,.069,whiteCol,6)
   B(sign*(stairHalf+.118),hz+2.874,.232,.161,.156,.097,0x8f908b,6)
  }
 }
 // 6. 背面管理用房白墙窗户、后门小雨棚与两台空调外机
 at(0,-hz,PI,()=>{
  const winXs=[-w*.36,-w*.11,w*.36],doorX=w*.12
  for(let i=0;i<winXs.length;i++){
   let wx=winXs[i]
   B(wx,.06,1.24,1.96,.12,1.88,glassWin,sash,.32+i*.18)
   B(wx,.12,1.14,2.14,.24,.10,capCol,cornice)
   B(wx,.11,3.12,2.12,.22,.10,wallShade,cornice)
  }
  // 背面管理房后门与小雨棚
  B(doorX,.42,0,1.96,.84,.18,stepA,stone)
  B(doorX,.06,.18,1.44,.12,2.44,mullionCol,cornice)
  B(doorX,.13,.22,1.24,.06,2.32,whiteCol,cornice)
  B(doorX,.16,1.56,.68,.04,.80,glassDoor,pane,.40)
  B(doorX+.46,.19,1.12,.05,.06,.26,handleCol,cornice)
  B(doorX,.47,2.74,2.16,.94,.16,wallShade,cornice)
  B(doorX,.49,2.90,2.20,.98,.06,capCol,roof)
  B(doorX,.08,2.58,.22,.14,.12,0xfff0c8,bulb,.70)
  // 仅配两台壁挂空调外机
  for(let ax of [-w*.235,w*.245]){
   B(ax,.26,1.32,.92,.44,.68,0xefece2,condenser)
   for(let s of duo)B(ax+s*.34,.22,1.24,.06,.40,.08,0x7a8187)
  }
 })

 // 独 A03–04 的匾额、挑檐与剪纸窗花，参照 2022 年的宿管记录。
 if(festive){

  // 门廊下的一串小旗呈弧形下垂，略遮住横匾下沿。两侧是卷起的浅色竹帘。
  for(let j=0;j<13;j++){
   const t=(j+.5)/13,x=(t-.5)*4.233,y=3.949-.327*sin(PI*t)
   B(x,hz+.014,y-.194,.162,.046,.201,0xc0382f)
   B(x-.038,hz+.041,y-.053,.047,.027,.04,festGold)
   if(j===12)continue
   const u=t+1/13
   overheadBar(x,hz+.013,y,x+4.233/13,hz+.013,3.949-.327*sin(PI*u),.024,0xdcc08c)
  }
  for(let s of duo){
   B(s*2.083,hz-.031,3.853,.037,.101,.148,0xb6a994)
   const width=winW*.731,x=s*(winIn+.5*width)
   B(x,hz-.184,3.81,width,.163,.19,0xbfac84,screenWall)
   B(x,hz-.142,3.946,width+.021,.156,.058,0x866c50)
   B(s*1.64,hz-.156,1.912,.75,.039,.018,0xb2c5aa)
   for(let j=0;j<5;j++){
    B(s*(1.331+.144*j),hz-.153,1.881,.084,.042,.026,0xeae7d2)
   }
   // 斜向扶手底部的踏步压条和门旁玻璃上的剪纸。
   const px=s*(winIn+winW/6),lx=s*2.72,lz=hz+1.56
   for(let j=0;j<6;j++){
    const t=TAU*j/6
    B(px+.212*cos(t),hz-.239,2.657+.207*sin(t),.096,.042,.099,0xd54935)
   }
   for(let j=-1;j<=1;j++){
    B(lx+j*.182,lz+.308,3.618,.025,.029,.187,0xf06a36,bulb,.35)
    B(lx+j*.079,lz,3.213-abs(j)*.031,.023,.03,.246,0xe23f28)
   }
   B(lx,lz+.316,3.651,.11,.027,.115,festGold,bulb,.21)
  }
  for(let j=0;j<7;j++)B(0,hz+platD+(j+1)*tread,platH-(j+1)*stepRise-.035,stairW,.028,.038,0x8d867b)
  B(0,hz-.107,3.35,2.58,.045,.56,signFrame,cornice)
  B(0,hz-.072,3.41,2.44,.024,.44,signWhite,cornice)
  lettering(0,hz-.04,3.63,'一代俊杰',1.87,.425,0x382b33,false,false,true)
  for(let s of duo){
   lettering(s*pierCx,hz+.151,2.625,s<0?'厚德载物':'自强不息',1.592,.349,0x733741,true,false,true)
   B(s*pierCx,hz+.085,1.62,.56,.05,2.02,signFrame,cornice)
   B(s*pierCx,hz+.122,1.68,.44,.024,1.90,signWhite,cornice)
   // 门罩前角两盏红灯笼（吊杆、金托、分级圆灯体、红穗）
   let lx=s*2.72,lz=hz+1.56
   B(lx,lz,3.98,.032,.032,.32,0x5a5e63)
   B(lx,lz,3.92,.24,.24,.06,festGold,cornice)
   B(lx,lz,3.82,.48,.48,.10,festRed,bulb,.62)
   B(lx,lz,3.60,.62,.62,.22,festRed,bulb,.78)
   B(lx,lz,3.50,.48,.48,.10,festDark,bulb,.58)
   B(lx,lz,3.44,.24,.24,.06,festGold,cornice)
   B(lx,lz,3.16,.08,.08,.28,festRed)
   // 左右落地窗内侧格传统剪纸纹挂饰
   let px=s*(winIn+winW/6)
   B(px,hz-.287,2.48,.22,.018,.48,festRed)
   B(px,hz-.281,2.61,.48,.022,.22,festRed)
   B(px,hz-.267,2.54,.34,.018,.34,festDark)
   B(px,hz-.251,2.65,.14,.014,.14,festGold)
   B(px,hz-.285,2.24,.06,.018,.24,festRed)
  }
 }
}

// 松涛街一侧的山墙是成对反向的。这里 local +x 始终指向北。
// 2021 年街景能看清 106 至 109，104 与 A04 的端头也能从两扇东门旁辨认。
function galleryNorth(n){
 return n>105?n%2===1:n%2===0
}
function songtaoEnd(n,d,h,f1,F,renewed=false){
 const w=d*.62,dir=n==='A04'||galleryNorth(n)?1:-1,half=d*.5
 const field=dir*(d-w)*.5,flank=-dir*w*.5
 const stoneGrey=renewed?0x636462:n==='A04'?0x535657:0x696869
 const white=renewed?0xf3f2ee:0xe9eae7,dark=0x394146,alum=0xc8ccca
 // 靠外廊的是大幅青色玻璃，内侧楼梯窄窗，另一侧整片白墙直落到地面。
 B(0,-.141,.076,d+.029,.318,h-.069,white,stone)
 B(field,-.013,.163,w,.283,h-.047,stoneGrey,fired)
 B(flank,.141,.169,d-w,.381,h-F-.139,white,stone)
 B(flank,.04,h-F,d-w,.235,F,0xdfe3e1,stone)
 B(flank,.194,h-F-.223,d-w+.085,.411,.221,0xf2f2ec,cornice)
 B(dir*(half-w+.108),.166,.241,.214,.258,h-.167,white,stone)
 const large=dir*(half-.31*w),stair=dir*(half-.783*w),bar=dir*(half-.556*w)
 B(bar,.159,.273,.19,.248,h-.279,0xd9dddc,stone)
 const count=n===104?7:6
 for(let j=0;j<count;j++){
  const a=j===0?.27:f1+(j-1)*F,b=j===count-1?h:f1+j*F
  const top=b-.211,ww=w*.361,rw=w*.208
  B(large,.138,a+.106,ww+.223,.12,top-a-.173,dark)
  B(large,.197,a+.148,ww,.096,top-a-.228,j%3===2?0x367480:0x416e77,pane,.2+.115*j)
  B(large,.254,b-.706,ww,.081,.068,alum)
  B(large+.106*dir,.246,a+.16,.069,.079,b-a-.462,0xa4b1b1)
  B(large,.329,a+.153,ww+.093,.079,.892,0x9ca7aa,25)
  B(large,.331,a+1.036,ww+.137,.101,.078,alum,6)
  B(stair,.142,a+.264,rw+.212,.14,top-a-.361,dark)
  B(stair,.203,a+.316,rw,.084,top-a-.483,0x4c5c62,sash,.31+j*.078)
  B(stair,.255,a+.925,rw+.062,.127,.089,white,6)
  B(field,.166,b-.203,w+.078,.376,.221,white,cornice)
 }
 B(field,.029,h-.024,w+.264,.476,.33,0xf1f1ed,cornice)
 B(field,.056,h+.288,w+.308,.493,.104,0x888d8b,roof)
}
// 另一端面向两组宿舍之间的生活区。两扇宽窗和楼梯拐角能在食堂前的全景里辨认。
function diningDormEnd(d,h,f1,F,renewed=false,openBase=0){
 const trim=0xf1f0ed,grey=renewed?0x777979:0x707579
 B(0,-.136,.179+openBase,d+.033,.378,h-.111-openBase,grey,fired)
 for(let j=0;j<6;j++){
  const y=j===5?h:f1+j*F
  if(!openBase||j>0)B(0,.037,y-.128,d+.113,.185,.198,trim,cornice)
 }
 B(-d*.424,.057,.306+openBase,d*.113,.129,h-.418-openBase,0x435561,curtain,.418)
 for(let s of duo)B(-d*.424+s*d*.061,.125,.257+openBase,.127,.158,h-.316-openBase,0xafb3b4,stone)
 for(let j of [2,3]){
  const y=f1+j*F+.375
  B(.343,.101,y,d*.449,.191,2.304,0x485057)
  B(.343,.187,y+.088,d*.417,.132,2.097,0x526570,sash,.28+j*.153)
  for(let k=-2;k<=2;k++)B(.343+k*d*.069,.263,y+.076,.068,.079,2.123,0xc9d2d5)
  B(.343,.126,y-.116,d*.465,.394,.132,trim,cornice)
 }
 // 退后半跨的短灰瓦山尖。
 B(0,.017,h-.059,d+.031,.291,.52,grey,fired)
 B(0,.018,h+.447,d+.122,.366,.111,trim,cornice)
}
function songtaoRoof(w,d,y,grey){
 const rise=2.599,N=7,dy=rise/N
 for(let i=0;i<N;i++){
  let wd=(d+.731)*(1-i/7.374)
  B(0,0,y+i*dy,w-1.157,wd,dy+.006,tint(grey,.945+i*.027),pantile)
  for(let s of duo){
   B(s*(w*.5-.553),0,y+i*dy,.283,wd-.286,dy+.007,0xc4c6c2,stone)
   for(let j of duo)B(s*(w*.5-.502),j*(wd*.5-.352),y+i*dy,.392,1.339,dy+.158,0xecece9,cornice)
  }
 }
 B(0,0,y+rise,w-.639,.977,.247,0x727980,roof)
 for(let vx of [-.332,-.157,.155,.331])B(w*vx,0,y+rise-.17,1.072,.934,.53,0xcacdc8,roof)
 for(let s of duo){
  B(s*(w*.5-.476),0,y+.559,.461,3.063,.614,0x585e61,screenWall)
  B(s*(w*.5-.444),0,y+1.16,.496,3.261,.131,0xe8e8e5,cornice)
  B(0,s*(d*.5+.252),y-.139,w-.557,.311,.241,0xd7dad9,cornice)
 }
}

// 一期靠水一侧的坡顶比临街侧窄，山墙两头各露出一段屋面。
function lakeDormRoof(w,d,yDeck,isShort,wallCol,trimCol,roofCol,shift=0){
  const hd=d*.5
  // 航拍从西北向东回望临水一列。两侧露台之间是一条窄坡顶，
  // 檐下透空，白色三角架能透过近端再看见后面一榀，远窄于宿舍的山墙。
  const rw=w-(isShort?7.8:9.34),rd=d*.491,g=rd*.5,trim=0xe7e6de
  const plate=yDeck+.157,knee=yDeck+1.372,rise=1.513,top=knee+rise
  const covering=0x87827c
  for(let s of duo){
   B(0,s*(hd-.14),yDeck,w-.36,.28,.66,wallCol,stone)
   B(0,s*(hd-.14),yDeck+.66,w-.24,.36,.12,trimCol,roof)
   B(shift+s*(rw*.5+1.323),0,yDeck+.12,.26,d-1.4,.28,trimCol,cornice)
   B(shift,s*(g-.24),plate,rw,.211,.194,trimCol,6)
   B(shift,s*g,knee-.148,rw+.321,.181,.205,0x746f69,6)
  }
  B(shift,0,yDeck+.092,rw-3.2,rd-.574,.228,0x999a96,roof)
  B(shift,0,plate+.159,rw-6.91,rd-1.094,1.062,0x454f54,screenWall)
  for(let i=0;i<7;i++){
   const py=knee+i*rise/7
   B(shift,0,py,rw+.216,(rd+.255)*(1-i/7.51),rise/7+.008,tint(covering,.943+i*.022),roof)
  }
  B(shift,0,top,rw+.358,.551,.127,0x989288,roof)
  const n=isShort?6:8
  for(let j=0;j<=n;j++){
   const x=shift+rw*(j/n-.5)
   for(let s of duo)B(x,s*(g-.228),plate,.169,.194,knee-plate+.06,trim,6)
   if(!j||j===n){
    B(x,0,plate,.248,.19,top-plate-.024,trim,6)
    B(x,0,plate,.234,rd-.116,.183,trimCol,6)
    for(let s of duo){
     B(x,s*(g-.252),plate,.254,.201,knee-plate+.148,trim,6)
     overheadBar(x,0,top+.033,x,s*(g+.148),knee-.024,.207,trim)
    }
   }else if(j%2===1){
    B(x,-g*.418,top-.557,.358,.379,.413,0x656563,6)
    B(x,-g*.418,top-.15,.446,.447,.071,0xb0aaa0,6)
   }
  }
}

// 2026独墅湖一期修缮宿舍南面阳台长墙（仅南向阳台体系，不含主墙、端墙与屋顶）
function renovatedBalconies(w,d,num,inner,courtEnd){
 const idNum=parseInt(num,10)||203
 const floors=6,stepY=3.173,y0=.44,yTop=19.296,slabH=.22
 const halfW=w*.5,zWall=d*.5-1.76,zFront=d*.5+.16
 const zPierFront=d*.5+.08,zPierBack=d*.5-.28,zRail=d*.5+.01
 const hasInner=!!inner&&typeof courtEnd==='number'&&courtEnd<halfW-.15
 const cutX=hasInner?clamp(courtEnd,-halfW,halfW):halfW

 // 确定性哈希，用于全楼细节与夜灯分布，避免绝对重复与随机闪烁
 const hash=(i,j,k=0)=>((Math.imul(idNum*73+i*313+j*977+k*541+17,0x9e3779b1)>>>0)%1000)/1000
 const cSlab=0xf3f2ec,cDrip=0xc8cac6,cPlinth=0x7c8083
 const cBrick=0xbabcb6,cInner=0xebeae3,cLintel=0xd5d6cf
 const cRailPanel=0x8c939a,cHandrail=0xa6acb2,cBotRail=0x858c93,cPost=0x9299a0
 const cDoor=0x304451,cWin=0x3a5261,cAc=0xe7e5dc
 const clothCols=[0xe3e1d6,0x8aa4b2,0xd4bc97,0x6e8496,0xc79586,0x95a898]

 // 规律开间划分（39.5m 取 10 间，46m 取 12 间），端柱略内收避免与端墙共面
 const n=min(12,max(6,round(w/3.85)))
 const endPW=.42,midPW=.54
 const xFirst=-halfW+.03+endPW*.5,xLast=halfW-.03-endPW*.5
 const stepX=(xLast-xFirst)/n
 const piers=[]
 for(let i=0;i<=n;i++){
  const px=xFirst+i*stepX
  const pw=i===0||i===n?endPW:midPW
  const cutLow=hasInner&&px+pw*.5>cutX+.01
  piers.push({x:px,w:pw,cutLow})
 }

 // 若南侧连单层公用门厅（高4.5），判定底层阳台右端收口柱
 let needClose=false,closeTop=y0+2*stepY-slabH,lastFullX=-halfW+.1
 for(let i=0;i<=n;i++)if(!piers[i].cutLow)lastFullX=piers[i].x
 if(hasInner&&cutX>-halfW+.8){
  const nearFull=piers.some(p=>!p.cutLow&&cutX-(p.x+p.w*.5)<=.38)
  if(!nearFull){
   needClose=true
   const hitUpper=piers.some(p=>p.cutLow&&abs(p.x-(cutX-.2))<(p.w+.36)*.5+.02)
   if(hitUpper)closeTop=4.5
  }
 }

 // 一层退凹基座，使首层薄白阳台板呈现清晰出挑阴影
 const lowW=cutX+halfW,lowCx=(-halfW+cutX)*.5
 if(lowW>.5){
  const zPlinthC=(zWall-.02+d*.5-.14)*.5,dPlinth=(d*.5-.14)-(zWall-.02)
  B(lowCx,zPlinthC,0,lowW,dPlinth,y0-slabH,cPlinth,stone)
 }

 // 1. 灰白色瘦长贴砖柱与后侧白色内隔墙（贯通至顶盖下缘19.296）
 const zPierC=(zPierBack+zPierFront)*.5,dPier=zPierFront-zPierBack
 const zPartBack=zWall-.02,zPartC=(zPartBack+zPierBack)*.5,dPart=zPierBack-zPartBack
 for(let i=0;i<=n;i++){
  const p=piers[i],ys=p.cutLow?4.5:y0,ph=yTop-ys
  const bCol=tint(cBrick,.97+hash(i,0,7)*.06)
  B(p.x,zPierC,ys,p.w,dPier,ph,bCol,fired)
  B(p.x,zPartC,ys,i===0||i===n?.16:.22,dPart,ph,cInner,wall)
 }
 if(needClose&&closeTop>y0+.2){
  B(cutX-.2,zPierC,y0,.36,dPier,closeTop-y0,cBrick,fired)
  B(cutX-.11,zPartC,y0,.18,dPart,closeTop-y0,cInner,wall)
 }

 // 2. 各层薄白楼板、底缘阴影滴水线、金属栏杆（材质25）与深嵌门窗上楣
 const zSlabBack=zWall-.02,zSlabC=(zSlabBack+zFront)*.5,dSlab=zFront-zSlabBack
 for(let j=0;j<floors;j++){
  const yf=y0+j*stepY,clipLow=hasInner&&yf<4.5
  const sx1=-halfW,sx2=clipLow?cutX:halfW,sw=sx2-sx1
  if(sw>.5){
   const scx=(sx1+sx2)*.5
   B(scx,zSlabC,yf-slabH,sw,dSlab,slabH,cSlab,cornice)
   B(scx,d*.5+.115,yf-slabH-.03,sw-.02,.05,.03,cDrip,cornice)
   // 连续栏杆隐入灰砖柱内：材质25细竖杆片 + 上扶手 + 下横杆
   const rx1=sx1+.1,rx2=clipLow?(needClose?cutX-.14:lastFullX):sx2-.1,rw=rx2-rx1
   if(rw>.4){
    const rcx=(rx1+rx2)*.5
    B(rcx,zRail,yf+.08,rw,.036,1.01,cRailPanel,25)
    B(rcx,zRail,yf+1.075,rw,.07,.056,cHandrail,cornice)
    B(rcx,zRail,yf+.05,rw,.054,.044,cBotRail,cornice)
   }
  }
  // 深嵌后墙过梁线条（j=1时过梁高于4.5，贯通全宽收束高窗）
  const lx1=-halfW+.02,lx2=(hasInner&&j===0?cutX:halfW)-.02,lw=lx2-lx1
  if(lw>.5)B((lx1+lx2)*.5,zWall+.09,yf+2.48,lw,.2,.09,cLintel,cornice)
 }

 // 3. 逐层逐间：少量可见金属细竖杆 + 深嵌阳台门与卧室窗（含门厅上方高窗）
 const bayStop=cutX-(needClose?.38:.03)
 for(let j=0;j<floors;j++){
  const yf=y0+j*stepY,clipLow=hasInner&&yf<4.5
  for(let i=0;i<n;i++){
   const pL=piers[i],pR=piers[i+1]
   const bayL=pL.x+pL.w*.5,bayR=pR.x-pR.w*.5
   const clearW=bayR-bayL
   // 门厅接缝区（x>=courtEnd, y<4.5）：不设外挑阳台，二层门厅顶上方仅留高窗
   if(clipLow&&bayL>=bayStop-.55){
    if(j===1){
     const vHi=.16+hash(i,j,3)*.74
     B((bayL+bayR)*.5,zWall+.07,4.86,min(2.1,clearW*.68),.16,1.22,tint(cWin,.92+hash(i,j,4)*.16),sash,vHi)
    }
    continue
   }
   const effR=clipLow?min(bayR,bayStop):bayR
   const effW=effR-bayL
   if(effW<.5)continue
   const effC=(bayL+effR)*.5

   // 少量实体金属细竖杆（每标准间2根分三段，短切间1根）
   if(effW>=2.1){
    for(let s of duo)B(effC+s*effW*.18,zRail,yf,.052,.068,1.11,cPost,cornice)
   }else if(effW>=1.0){
    B(effC,zRail,yf,.052,.068,1.11,cPost,cornice)
   }

   // 同间门窗夜灯关联，冷暖微差
   const vBase=hash(i,j,1),vRoom=vBase<.38?.08+vBase*.32:.52+(vBase-.38)*.72
   const shade=.91+hash(i,j,2)*.18
   if(effW>=2.2){
    const doorW=min(1.04,effW*.32),winW=min(1.62,effW*.49)
    const doorX=bayL+.16+doorW*.5,winX=effR-.16-winW*.5
    B(doorX,zWall+.07,yf+.02,doorW,.16,2.46,tint(cDoor,shade),curtain,clamp(vRoom+.05,0,1))
    B(winX,zWall+.07,yf+.9,winW,.16,1.58,tint(cWin,shade),sash,vRoom)
   }else{
    B(effC,zWall+.07,yf+.02,effW-.22,.16,2.46,tint(cDoor,shade),curtain,vRoom)
   }
  }
 }

 // 4. 非重复生活化细部：空调外机、零星晾晒与微开阳台门（受预算封顶）
 let acCnt=0,clothCnt=0,accentCnt=0
 for(let j=0;j<floors;j++){
  const yf=y0+j*stepY,clipLow=hasInner&&yf<4.5
  for(let i=0;i<n;i++){
   const bayL=piers[i].x+piers[i].w*.5,bayR=piers[i+1].x-piers[i+1].w*.5
   const effR=clipLow?min(bayR,bayStop):bayR
   const effW=effR-bayL
   if(effW<2.2)continue
   const h1=hash(i,j,5),h2=hash(i,j,6)

   // 空调外机：紧贴白内隔墙挂于砖柱后侧、栏杆上方（端间一二层固定保留，呼应实拍）
   const cornerAc=i===0&&j<2
   if((cornerAc||(h1<.42&&acCnt<28))){
    const rightSide=!cornerAc&&h2>.82&&effR===bayR
    const wallL=piers[i].x+(i===0?.08:.11),wallR=piers[i+1].x-(i+1===n?.08:.11)
    const acX=rightSide?wallR-.39:wallL+.39
    const acY=yf+1.17+(h2>.5?.06:0)
    B(acX,d*.5-.48,acY,.76,.32,.56,cAc,condenser)
    acCnt++
   }
   // 高层零星晾衣，置于阳台内部偏上位置
   if(j>=1&&h2>.74&&h1>.35&&clothCnt<15){
    const cw=.54+hash(i,j,8)*.42,ch=.62+hash(i,j,9)*.34
    const cx=bayL+effW*(.52+(hash(i,j,10)-.5)*.28)
    const col=clothCols[floor(hash(i,j,11)*clothCols.length)]
    if(idNum===204)B(cx,d*.5-.388,yf+2.424,.094,.949,.083,cHandrail)
    if(idNum===204)B(cx,d*.5-.8,yf+2.428,cw+.196,.092,.082,cHandrail)
    if(idNum===204)B(cx,d*.5-.788,yf+2.445,.083,.093,.716,cHandrail)
    B(cx,d*.5-.8,yf+2.48-ch,cw,.08,ch,col,cornice)
    clothCnt++
   }
   // 极少数微开阳台门扇或阳台盆栽，破除立面呆板感
   if(accentCnt<10){
    if(j>0&&h1>.84&&h2<.45){
     const doorW=min(1.04,effW*.32)
     B(bayL+.16+doorW*.78,zWall+.44,yf+.06,.06,.66,2.08,0x3c505e,pane,.38,.34)
     accentCnt++
    }else if(h1>.62&&h1<.71&&h2<.28){
     B(effR-.52,d*.5-.34,yf,.36,.34,.42,0x5a7a4d,cornice)
     accentCnt++
    }
   }
  }
 }
}

// 独墅湖一期两楼间的门厅。对照竣工照片中的木格栅、白檐与上悬窗。
function dushuRenovatedLobby(w, d, plaque) {
 const hw = w * 0.5, hz = d * 0.5
 // 灰白色主调、深灰玻璃、红黑隔扇、木色格栅与橙色坐凳色板
 const cWhite = 0xf2f1eb, cFascia = 0xf5f4ee, cCap = 0xf9f8f3, cSoffit = 0xe5e4dd
 const cPlinth = 0xc5c2ba, cStep = 0xd2cfc7, cRoof = 0x7f858b
 const cAlu = 0xd8dcdc, cAluMid = 0x747c80, cAluDark = 0x565d62
 const cGlass = 0x314048, cAwning = 0x78909c, cSash = 0xe5e8e9
 const cLattice = 0x452829, cMedallion = 0x3a2022, cLatBg = 0x827d7a, cText = 0xebe5da
 const cWood = 0xab7b4c, cBench = 0xd6d4cd, cOrange = 0xe07a28, cSteel = 0xc6ccd0, cRailPost = 0x9ca4aa

 // 水平布局划分：左右绝不超出 ±w/2
 const pierW = clamp(w * 0.044, 0.36, 0.54)
 const midW = clamp(w * 0.44, 3.60, 5.40)
 const sideW = (w - midW - pierW * 2) * 0.5
 const jambW = 0.22
 const winW = sideW - jambW
 const canopyW = min(w - 0.08, midW + pierW * 2 + 0.44)
 const canopyCapW = min(w, canopyW + 0.08)

 // 地面遮罩排树，门前限制在 z <= d/2 + 2.34 内，保留外部道路通行
 cover(0, 0, w, d)
 cover(0, hz + 1.15, w - 0.08, 2.30, 0, 0.72)

 // 1. 一层主体实体与不可穿透平屋顶（檐口上限 <= 4.82）
 const coreD = d - 0.44
 B(0, -0.22, 0, w, coreD, 0.48, cPlinth, stone)
 B(0, -0.22, 0.48, w, coreD, 3.54, cWhite, stone)
 B(0, 0, 4.02, w, d, 0.24, cRoof, roof)
 // 左右贴邻宿舍的屋面收边女儿墙（严控在 ±w/2 内，与前后檐口错开防重叠）
 for (const s of duo) {
  B(s * (hw - 0.13), -0.06, 4.26, 0.26, d - 0.76, 0.18, 0xeae8e0, cornice)
  B(s * (hw - 0.13), -0.06, 4.44, 0.26, d - 0.76, 0.06, cCap, roof)
 }
 // 后侧屋面女儿墙与压顶
 B(0, -hz + 0.16, 3.74, w, 0.32, 0.70, cWhite, cornice)
 B(0, -hz + 0.16, 4.44, w, 0.34, 0.06, cCap, roof)
 // 前侧门斗上方衔接屋面的白墙背梁
 B(0, hz - 0.24, 4.24, midW + pierW * 2, 0.40, 0.44, cWhite, cornice)

 // 2. 中央门斗双侧白柱、薄挑檐与檐底木色格栅点缀（顶高 4.80，前缘 z = d/2 + 2.28）
 for (const s of duo) {
  const px = s * (midW * 0.5 + pierW * 0.5)
  B(px, hz + 0.03, 0.48, pierW, 0.94, 3.54, cWhite, stone)
  // 门洞内侧木色竖向装饰条（位于门框前方，呼应室内木饰面）
  B(s * (midW * 0.5 - 0.03), hz + 0.08, 0.48, 0.06, 0.36, 2.26, cWood)
 }
 // 挑檐底板、乳白色薄挑檐立板与顶部细挑边（可积雪）
 B(0, hz - 0.24, 3.72, midW, 0.40, 0.24, cAluDark)
 B(0, hz + 0.96, 3.96, canopyW - 0.16, 2.40, 0.08, cSoffit)
 B(0, hz + 0.99, 4.04, canopyW, 2.46, 0.64, cFascia, cornice)
 B(0, hz + 1.02, 4.68, canopyCapW, 2.52, 0.12, cCap, roof)
 // 挑檐底部木色格栅条、嵌入式细灯带与角部探头/筒灯点缀
 lineOf(5, midW - 0.52, u => {
  B(u, hz + 1.00, 3.905, 0.075, 1.96, 0.055, cWood)
 })
 for (const s of duo) {
  B(s * (midW * 0.22), hz + 1.00, 3.925, 0.09, 1.84, 0.035, 0xfff3d4, bulb, 0.65)
  B(s * (canopyW * 0.42), hz + 1.94, 3.87, 0.11, 0.16, 0.09, cAluDark)
 }

 // 3. 中央四扇玻璃平开门（带踢脚板、中横挺、竖框与把手）
 B(0, hz - 0.36, 0.48, midW, 0.16, 2.26, cGlass, curtain, 0.68)
 B(0, hz - 0.25, 0.52, midW, 0.06, 0.52, 0x7c8486)
 B(0, hz - 0.22, 1.04, midW, 0.06, 0.08, cAluDark)
 B(0, hz - 0.18, 2.74, midW, 0.12, 0.12, cAluDark)
 B(0, hz - 0.19, 0.48, midW, 0.14, 0.04, 0x676b6e)
 B(0, hz - 0.30, 2.64, midW - 0.24, 0.06, 0.07, 0xf7e7c6, bulb, 0.52)
 for (let i = 0; i <= 4; i++) {
  const dx = (i / 4 - 0.5) * midW
  B(dx, hz - 0.18, 0.52, i === 0 || i === 4 ? 0.09 : 0.075, 0.12, 2.22, cAluMid)
 }
 // 四扇门竖向拉手（成对靠近中缝）
 const leafW = midW * 0.25
 for (const hx of [-leafW - 0.14, -leafW + 0.14, leafW - 0.14, leafW + 0.14]) {
  B(hx, hz - 0.09, 1.32, 0.045, 0.05, 0.42, cSteel)
 }

 // 4. 正门上方深红黑色花纹隔扇（6格划分；plaque为true时居中标“远高存志”）
 const scrW = midW - 0.14, scrH = 0.86, yScr = 2.86, bayW = scrW / 6
 B(0, hz - 0.25, yScr, scrW, 0.10, scrH, cLatBg)
 // 隔扇深红黑外框与五道竖隔条（上下框与竖条严密衔接不共面）
 B(0, hz - 0.176, yScr, scrW + 0.06, 0.064, 0.055, cLattice)
 B(0, hz - 0.176, yScr + scrH - 0.055, scrW + 0.06, 0.064, 0.055, cLattice)
 for (const s of duo) B(s * (scrW * 0.5), hz - 0.176, yScr + 0.055, 0.055, 0.064, scrH - 0.11, cLattice)
 for (let i = 1; i < 6; i++) {
  B((i - 3) * bayW, hz - 0.176, yScr + 0.055, 0.048, 0.064, scrH - 0.11, cLattice)
 }
 // 贯通中横花格条（在几何格前显露，在文字菱牌后收隐）
 B(0, hz - 0.178, yScr + scrH * 0.5 - 0.02, scrW, 0.036, 0.04, cLattice)

 function drawLatticeBay(cx, isMedallion) {
  if (isMedallion) {
   // 阶梯状八角/菱形深红黑字牌底托（两层错位防闪烁）
   B(cx, hz - 0.172, yScr + scrH * 0.22, bayW * 0.84, 0.036, scrH * 0.56, cMedallion)
   B(cx, hz - 0.169, yScr + scrH * 0.08, bayW * 0.54, 0.036, scrH * 0.84, cMedallion)
  } else {
   // 几何回纹/方格花窗立体层次
   B(cx, hz - 0.186, yScr + scrH * 0.15, bayW * 0.72, 0.036, scrH * 0.70, cLattice)
   B(cx, hz - 0.182, yScr + scrH * 0.27, bayW * 0.44, 0.036, scrH * 0.46, cLatBg)
   B(cx, hz - 0.174, yScr + scrH * 0.05, 0.042, 0.036, scrH * 0.90, cLattice)
  }
 }
 for (let i = 0; i < 6; i++) {
  const bx = (i - 2.5) * bayW
  drawLatticeBay(bx, Boolean(plaque) && i >= 1 && i <= 4)
 }
 if (plaque) {
  const textSpan = bayW * 4
  const charSize = min(scrH * 0.64, bayW * 0.72)
  lettering(0, hz - 0.128, yScr + scrH * 0.5, '远高存志', textSpan, charSize, cText, false, false, true)
 }

 // 5. 左右两翼大扇浅色推窗、深灰玻璃白框、下方短竖栏与窗边橙色坐凳（室外可见）
 const nSide = sideW >= 2.55 ? 3 : 2
 const nBal = nSide === 3 ? 6 : 4
 for (const s of duo) {
  const sideCx = s * (midW * 0.5 + pierW + sideW * 0.5)
  const winCx = s * (midW * 0.5 + pierW + winW * 0.5)

  // 翼段上方乳白平顶檐口与压顶（略低于中央挑檐，向内无缝接主体）
  B(sideCx, hz - 0.20, 3.74, sideW, 0.48, 0.64, cWhite, cornice)
  B(sideCx, hz - 0.19, 4.38, sideW, 0.50, 0.08, cCap, roof)
  // 外端紧贴宿舍的白墙边柱与下方窗台挑出基座
  B(s * (hw - jambW * 0.5), hz - 0.20, 0.48, jambW, 0.48, 3.26, cWhite, stone)
  B(sideCx, hz + 0.13, 0, sideW, 1.14, 0.48, cPlinth, stone)

  // 下层退凹深灰玻璃、横向白银腰梁、顶框与室内木色侧边条
  B(winCx, hz - 0.39, 0.48, winW, 0.10, 2.18, cGlass, curtain, s > 0 ? 0.44 : 0.38)
  B(winCx, hz - 0.01, 2.64, winW, 0.14, 0.12, cAlu)
  B(winCx, hz - 0.02, 3.68, winW, 0.14, 0.07, cAlu)
  B(winCx - s * (winW * 0.5 - 0.04), hz - 0.24, 0.48, 0.07, 0.20, 2.16, cWood)

  // 竖向浅色窗框分格
  for (let i = 1; i < nSide; i++) {
   const mx = winCx + (i / nSide - 0.5) * winW
   B(mx, hz - 0.03, 0.48, 0.09, 0.12, 3.24, cAlu)
  }

  // 上排大扇浅色外推窗（阶梯退台表现上悬外开倾角）
  B(winCx, hz - 0.36, 2.76, winW, 0.16, 0.92, 0x252d33)
  lineOf(nSide, winW, (u, step) => {
   const pw = step - 0.10
   B(winCx + u, hz - 0.07, 3.22, pw, 0.05, 0.46, cAwning, pane)
   B(winCx + u, hz + 0.02, 2.83, pw, 0.05, 0.41, 0x859ba7, pane)
   B(winCx + u, hz + 0.08, 2.76, pw + 0.04, 0.08, 0.08, cSash)
  })

  // 窗边橙色坐凳、灰白底座与橙色小圆/方凳（位于退凹窗龛内、短竖栏后方，室外可见）
  const benchW = winW * 0.56
  const stoolW = clamp(winW * 0.20, 0.28, 0.44)
  const benchX = winCx + s * (winW * 0.14)
  const stoolX = winCx - s * (winW * 0.30)
  B(benchX, hz - 0.20, 0.48, benchW, 0.24, 0.38, cBench)
  B(benchX, hz - 0.27, 0.86, benchW * 0.92, 0.10, 0.34, cOrange)
  B(stoolX, hz - 0.16, 0.48, stoolW, 0.22, 0.34, 0xe58530)

  // 窗前下方短竖栏（不锈钢扶手、底杆与竖向栏杆）
  B(winCx, hz + 0.08, 1.40, winW, 0.06, 0.06, cSteel)
  B(winCx, hz + 0.08, 0.54, winW, 0.045, 0.05, cRailPost)
  lineOf(nBal, winW - 0.12, u => {
   B(winCx + u, hz + 0.08, 0.48, 0.036, 0.04, 0.94, cRailPost)
  })
 }

 // 6. 门前平台、三级石阶与台阶两侧护栏（最远边缘 z = d/2 + 2.32 <= d/2 + 2.34）
 const stepW = min(w - 0.24, midW + 0.36)
 B(0, hz + 0.52, 0, midW + pierW * 2, 1.92, 0.48, cStep, stone)
 B(0, hz + 1.62, 0, stepW, 0.29, 0.36, 0xcac7bf, stone)
 B(0, hz + 1.90, 0, stepW, 0.29, 0.24, cStep, stone)
 B(0, hz + 2.18, 0, stepW, 0.28, 0.12, 0xc6c3bb, stone)
 for (const s of duo) {
  const rx = s * (stepW * 0.5 + 0.07)
  B(rx, hz + 1.88, 0, 0.14, 0.80, 0.38, cPlinth, stone)
  B(rx, hz + 1.46, 0.48, 0.05, 0.05, 0.66, cRailPost)
  B(rx, hz + 2.22, 0.38, 0.05, 0.05, 0.76, cRailPost)
  B(rx, hz + 1.84, 1.12, 0.06, 0.84, 0.055, cSteel)
 }

 // 7. 后侧简单窗带（紧贴 -d/2，控制体积简洁）
 const rearWinW = w - 0.96
 const nRear = w >= 10.5 ? 5 : 4
 B(0, -hz - 0.02, 1.42, rearWinW, 0.10, 1.66, 0x3a4d57, sash, 0.34)
 B(0, -hz - 0.05, 1.32, rearWinW + 0.20, 0.16, 0.10, 0xdad8d0, cornice)
 B(0, -hz - 0.04, 3.08, rearWinW + 0.20, 0.14, 0.08, cAlu)
 for (let i = 0; i <= nRear; i++) {
  const rx = (i / nRear - 0.5) * rearWinW
  B(rx, -hz - 0.05, 1.42, 0.09, 0.12, 1.66, cAlu)
 }
}

// 独墅湖东吴门两侧的花树，门前低、两侧高。枝桠落在门洞外，石头旁留出小径。
function archBlossom(x,z,h,turn){
 const scaled=h/7.87,tone=0x5e453b
 treeCount++;busy.push([x,z,1.794*scaled])
 const growth=crownRoot(x,z,2.953*scaled,.659)
 soft(x,z,.982,.983,0,.83)
 const twig=(a,b,w,col=tone)=>overheadBar(a[0],a[1],a[2],b[0],b[1],b[2],w,col)
 at(x,z,turn,()=>{
  B(0,0,0,.285,.286,1.967,tone)
  B(.023,.018,.021,.337,.312,.214,0x755540)
  const origin=[0,0,1.892],fork=[-.258,.151,h*.476]
  twig(origin,fork,.224)
  function bunch(point,r,dir,c){
   const first=boxes.length
   const [u,v,y]=point,L=cos(dir)*r,R=sin(dir)*r
   B(u,v,y-r*.352,1.452*r,1.268*r,.751*r,0xddd7d5,59,c)
   B(u+.226*L,v+.236*R,y+.092*r,1.14*r,1.23*r,.619*r,0xf9f7f2,59,c*.841)
   B(u+.189*R,v-.287*L,y+.468*r,.896*r,.747*r,.441*r,0xfffbfa,59,.702*c)
   for(let i=0;i<5;i++){
    let a=dir+i*1.257,j=u+.683*r*sin(a),k=v+.713*r*cos(a)
    let f=sin(i*1.087+c*5.34),q=r*(.697+.163*f)
    B(j,k,y+r*(.113*f-.212),q,q*.894,r*(.533+.096*f),i%2?0xfff6f4:0xe4dfdb,59,.93*c,a)
    B(j+.172*L,k+.233*R,y-.421*r+.151*f,.36*r,.366*r,.337*r,0xf4edee,59,c*.593)
   }
   crownTips(growth,first,point,r<.665)
  }
  for(let i=0;i<6;i++){
   let dir=.853+i*1.046,co=cos(dir),si=sin(dir),sign=i%2?1:-1
   const P=(dist,y,j=0)=>[scaled*(dist*co-j*si),scaled*(dist*si+j*co),h*y]
   let bend=P(1.282,.412+.027*cos(i)),tip=P(1.857+.236*sign,.568+.072*sin(1.378*i),.282*sign)
   twig([-.037,.023,1.921+i*.151],bend,.137,0x614938)
   twig(bend,tip,.105)
   bunch(tip,scaled*(.999+.103*sin(i*3.7)),dir,.511+.213*cos(i))
   let top=P(1.354,.775+.038*sin(i*5.86),-.501*sign)
   twig(fork,top,.103)
   bunch(top,scaled*1.112,dir+.571,.591+.156*sin(i*.765))
   let bud=P(2.626,.579+.056*sin(i*3.64),.367*sign)
   twig(tip,bud,.061)
   bunch(bud,.501*scaled,dir-.418,.451)
  }
  const apex=[-.21,.156,h*.843]
  twig(fork,apex,.103)
  bunch(apex,1.306*scaled,.114,.583)
 })
}

// 独墅湖二波精细化补充：标线（停车位、黄格、减速带、停止线）、近邻宝快递柜、
// 校园导览图、石球路障、指示牌、公告栏、消防栓、垃圾桶、水公园与河岸护栏坐凳。
// 所有位置均依据一期/二期步行实拍视频帧与校方资料核验，避开树干、灯柱与车行道。
function dushuWave2Polish(){
 const saved=seed
 const main=x=>42-.179*x
 const south=x=>261-(x-119)/27
 const midSouth=x=>220+(x+117)*(209-220)/(-5+117)
 const wAng=atan2(.179,1)
 const wTx=cos(wAng),wTz=-sin(wAng),wNx=sin(wAng),wNz=cos(wAng)

 // 1. 高清 3D 路面标线：停车位（均核对路段净宽与路口退距）
 // 一期北环路 hor(-307, w=10.7, 路缘 -312.35..-301.65)
 parkingBays(-255,-301.75,10,5.2,2.3,0,-1) // 一期足球场外 p1_09m00s
 parkingBays(-110,-301.75,10,5.2,2.3,0,-1) // 生化楼703北侧 p1_16m30s
 // 一期东纵路 ver(60, w=9.0, 路缘 55.5..64.5) 医学楼/中心草坪侧 p1_15m45s
 parkingBays(55.6,-220,6,5.0,2.2,H,1)
 parkingBays(64.4,-77.5,5,5.0,2.2,H,-1)
 // 一期西纵路 ver(-60, w=9.0, 路缘 -64.5..-55.5) 生化楼东侧
 parkingBays(-55.6,-229.5,5,5.0,2.2,H,-1)
 parkingBays(-55.6,-179.5,5,5.0,2.2,H,-1)
 // 一期枫香路东段 hor(-154, w=8.39, 北路缘 -158.195) 公教楼303对面（避开 101 入口）
 parkingBays(81,-158.1,4,5.0,2.2,0,1)
 parkingBays(108.813,-158.1,3,6.127,2.29,0,1)
 // 二期中路 hor(149, w=6.0, 路缘 146..152) 七八食堂对面 p2_28m30s、篮球场北侧 p2_23m15s
 parkingBays(147,151.85,6,5.0,2.2,0,-1)
 parkingBays(270,146.15,8,5.0,2.2,0,1)
 // 二期中南路（网球场南侧 -117..-5，避开路口）p2_03m00s
 {
  const mx=-61,mz=midSouth(mx),ma=atan2(11,112)
  parkingBays(mx+3.02*sin(ma),mz-3.02*cos(ma),8,5.2,2.2,ma,1)
 }
 // 二期南环路东段（独B01/独A01南侧 119..362）
 {
  const sx=274,sz=south(sx),sa=atan2(9,243)
  parkingBays(sx-3.85*sin(sa),sz+3.85*cos(sa),7,5.2,2.2,sa,-1)
 }

 // 2. 高清 3D 黄色禁停网格（五六食堂与 A04 之间 p2_20m15s）
 yellowGrid(345.292,148.928,6.631,4.827,0)

 // 3. 高清 3D 减速带（二期南环路弯道前 p2_03m00s）
 speedBump(162,south(162),7.2,atan2(9,243)+H)
 speedBump(218,south(218),7.2,atan2(9,243)+H)

 // 4. 停止线与实黄中线（避开自动虚线，suppress=false 紧贴斑马线外缘约 0.85m）
 {
  const cx=-149.072,cz=main(cx)
  roadStripe([[cx+3.25*wTx-8.1*wNx,cz+3.25*wTz-8.1*wNz],[cx+3.25*wTx-1.1*wNx,cz+3.25*wTz-1.1*wNz]],.28,0xf6eedb,null,false)
  roadStripe([[cx-3.25*wTx+1.1*wNx,cz-3.25*wTz+1.1*wNz],[cx-3.25*wTx+8.1*wNx,cz-3.25*wTz+8.1*wNz]],.28,0xf6eedb,null,false)
 }

 // 实黄中线（仅用于 w<7.2 未自动画虚线的支路：ver(-247) p1_03m45s、hor(149) 东段）
 roadStripe([[-247,-48],[-247,6]],.18,0xeeb944,null,true)
 roadStripe([[-247,18],[-247,54]],.18,0xeeb944,null,true)
 roadStripe([[195,149],[232,149]],.18,0xeeb944,null,true)
 roadStripe([[246,149],[302,149]],.18,0xeeb944,null,true)

 // 5. 近邻宝快递柜（白底橙条模块化智能柜，对照 p2_16m45s_a04_locker.jpg 与校方资料）
 function parcelLocker(x,z,a,bays=6,label='近邻宝',accent=0xee7f22,header=0xe6842b,body=0xf1efe8){
  const w=bays*.86+.92,d=.64,h=2.12
  at(x,z,a,()=>{
   B(0,0,.008,w+.32,d+.48,.12,0xa6a39a,stone)
   B(0,0,.12,w,d,h,body,6)
   B(0,.02,h+.12,w+.22,d+.44,.09,header,6)
   B(0,.14,h+.21,w+.26,d+.68,.06,0x555c63,roof)
   for(let s of duo)B(s*(w*.5+.02),.16,.12,.06,.06,h+.10,0x495157,6)
   for(let i=0;i<bays;i++){
    const bx=(i-(bays-1)*.5)*.86
    const consoleBay=i===floor(bays*.5)
    B(bx,d*.5+.02,.18,.80,.04,h-.16,consoleBay?0x3a434a:0xe9e6de,6)
    B(bx,d*.5+.035,h-.16,.78,.04,.16,accent,6)
    if(consoleBay){
     B(bx,d*.5+.05,1.08,.48,.03,.66,0x66a3c7,pane,.55)
     B(bx,d*.5+.05,.72,.44,.03,.12,0xcbd2d6,6)
    }else{
     for(let r=0;r<4;r++)B(bx,d*.5+.042,.26+r*.42,.74,.02,.03,0xb4b1a8,6)
    }
   }
   wallSign(0,d*.5+.12,h+.12,label,min(w*.58,2.6),.34,accent,0xfffbf0)
  })
 }
 // 一期 106 号楼西侧门厅外平整地面（朝向宿舍主路 x=280）
 parcelLocker(290.8,-200.0,.226-H,6)
 // 5c. 蓝色非机动车 P 停车牌（对照 p1_26m15s_canteen1_locker.jpg）
 function bikePSign(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.01,.24,.24,.08,0x8f8e86,stone)
   B(0,0,.09,.07,.07,1.45,0xcad0d2,6)
   B(0,0,1.22,.56,.06,.56,0x1f6bb8,6)
   B(0,.04,1.22,.46,.02,.46,0x2578cb,6)
   lettering(0,.06,1.23,'P',.28,.34,0xf8fafc,false,true)
  })
 }
 bikePSign(309.781,-137.8,0)
 bikePSign(334.0,-138.2,0)
 bikePSign(88.5,-56.5,PI)

 // 6. 校园导览图玻璃灯箱（对照 p2_17m40s_campus_map.jpg）
 function mapKiosk(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.01,2.05,.52,.14,0x8e8d86,stone)
   for(let s of duo)B(s*.88,0,.14,.11,.13,2.02,0x3a4249,6)
   B(0,0,2.14,2.08,.24,.10,0x333b41,6)
   B(0,0,.64,1.72,.14,1.46,0x49535c,6)
   for(let s of duo){
    B(0,s*.08,.70,1.56,.03,1.28,0xd7e8db,pane,.32)
    B(-.22,s*.096,1.18,.62,.02,.48,0x85b47c,6)
    B(.34,s*.096,1.38,.36,.02,.32,0xc8c3b8,6)
    B(0,s*.096,1.88,1.28,.02,.14,0x275d6d,6)
   }
  })
 }
 at(0,0,0,()=>mapKiosk(-17.461,-295.653,H),.065)   // 一期北门内广场西缘

 // 7. 广场花岗岩球墩。带铁笼的一组在 dushuPianoLane，沿路横排。
 function stoneBall(x,z){
  B(x,z,.008,.56,.56,.10,0x99958c,stone)
  B(x,z,.108,.44,.44,.12,0xc7c3ba,stone)
  B(x,z,.228,.54,.54,.36,0xcbc8be,stone)
  B(x,z,.588,.40,.40,.10,0xd6d3c9,stone)
 }
 // 炳麟图书馆北/南广场外缘防车石球
 for(let x of [-19.368,-13.5,13.5,19.368])stoneBall(x,-254.2,false)
 for(let s of duo)stoneBall(s*9.5,-159.4,false)
 // 恩玲艺术中心北门外广场两侧石球（避开台阶与入场路径）
 for(let x of [-14.0,-10.5,14.5,18.0])stoneBall(x,-51.2,false)
 // 公教楼 302/303 广场边低矮条石坐墩（p1_39m45s）
 for(let x of [73.096,96.411,112.5,118.5]){
  B(x,-63.2,.01,1.65,.48,.42,0xbcb8ad,stone)
  B(x,-63.2,.43,1.72,.52,.07,0xd5d2c7,cornice)
 }

 // 8. 一期的短 U 栏保留。二期 18:27 与 20:01 的双排栏在 dushuShopLane。
 function uBollard(x,z,a){
  at(x,z,a,()=>{
   for(let s of duo){
    B(s*.44,0,.01,.10,.10,.76,0xe6bc49,6)
    B(s*.44,0,.32,.11,.11,.18,0x2c2f33,6)
   }
   B(0,0,.74,.96,.09,.09,0xe6bc49,6)
   B(0,0,.74,.28,.10,.10,0x2c2f33,6)
  })
 }
 uBollard(352.6,-151.6,0);uBollard(354.2,-151.6,0)

 // 9. 校园指示牌（蓝底白字箭头牌 p1_03m45s、p1_19m30s、p2_17m20s）
 function dirSign(x,z,a,col=0x1e5c8c){
  at(x,z,a,()=>{
   B(0,0,.01,.26,.26,.12,0x908f87,stone)
   B(0,0,.13,.09,.09,2.65,0xcbd0d2,6)
   B(.36,0,2.24,.94,.06,.28,col,6)
   B(-.28,0,1.88,.76,.06,.26,col,6)
   B(.40,0,2.34,.58,.075,.07,0xf0f4f5,6)
   B(-.32,0,1.98,.46,.075,.07,0xf0f4f5,6)
  })
 }
 dirSign(366.8,153.8,H,0x1e7d82)     // 二期东门 / A04 转角 p2_17m20s（退让 ver362 路缘）
 // 北门东侧的三块竖红牌见 dushuNorthPromenade。
 dirSign(-150.368,42.214,.364,0x1e5c8c)  // 一期南门内路口
 dirSign(-141.6,91.8,.364,0x1e5c8c)  // 二期北门内路口

 // 10. 红色校园宣传栏（p1_16m30s、p1_25m30s_106_parcel.jpg）
 function noticeBoard(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.01,1.34,.36,.12,0x9a978e,stone)
   for(let s of duo)B(s*.56,0,.13,.08,.08,1.95,0x6e7377,6)
   B(0,0,.58,1.22,.10,1.44,0xb43232,6)
   for(let s of duo){
    B(0,s*.06,.66,1.06,.02,1.26,0xf4efe3,6)
    B(0,s*.065,1.64,1.04,.025,.24,0xc23535,6)
    B(0,s*.065,1.22,.82,.02,.28,0xe6d4b3,6)
   }
  })
 }
 noticeBoard(286.6,-195.8,H)         // 一期 106/107 宿舍主路旁 p1_25m30s
 noticeBoard(-122.0,-299.6,0)        // 一期生化楼703北侧 p1_16m30s
 noticeBoard(-144.8,108.6,0)         // 二期文综楼北侧

 // 11. 红色消防栓（p1_09m00s、p1_dorms_dense 24:30）
 function hydrant(x,z){
  at(x,z,0,()=>{
   B(0,0,.01,.28,.28,.08,0x85847e,stone)
   B(0,0,.09,.18,.18,.68,0xae2e2e,6)
   B(0,0,.54,.30,.12,.14,0xae2e2e,6)
   B(0,0,.77,.24,.24,.09,0x9a2424,6)
   B(0,0,.86,.10,.10,.10,0xd5d4ce,6)
  })
 }
 hydrant(-262.0,-299.4)              // 一期足球场北侧砖道 p1_09m00s
 hydrant(285.4,-243.8)               // 一期宿舍主路转角 p1_dorms_dense 24:30
 hydrant(151.2,153.4)                // 二期七八食堂对面

 // 12. 双色分类垃圾桶（灰黑金属箱 p1_19m30s、p2_20m15s）
 function trashBin(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.01,.88,.44,.06,0x7d7f81,stone)
   B(-.21,0,.07,.40,.38,.86,0x344650,6)
   B(.21,0,.07,.40,.38,.86,0x585d60,6)
   B(0,0,.93,.88,.42,.08,0xcbd0d2,6)
  })
 }
 for(const [x,z,a] of [
  [40.087,-314.002,0],[-40.087,-314.002,0],[366.0,145.6,0],
  [149.375,-145.92,H],[14.0,-52.0,0],[-14.0,-52.0,0],[305.5,-150.2,0]
 ])trashBin(x,z,a)
 at(0,0,0,()=>trashBin(329.5,154.109,0),.13)

 // 13. 电动自行车充电棚（p1_sheet1 row2 col3，核对无树/无路重叠空地）
 function chargingShed(x,z,len,a){
  at(x,z,a,()=>{
   B(0,0,.01,len+.6,3.2,.10,0xbcb8ad,stone)
   const n=max(2,round(len/3.2))
   for(let i=0;i<=n;i++){
    const u=(i/n-.5)*len
    for(let s of duo)B(u,s*1.22,.11,.11,.11,2.28,0x49535c,6)
   }
   B(0,0,2.38,len+.5,3.4,.12,0x3f6e78,roof)
   B(0,-.15,2.50,len+.4,2.0,.08,0x528b96,roof)
   B(0,-1.18,1.12,len-.4,.12,.16,0x2e8554,6)
   const cnt=floor(len/1.35)
   for(let i=0;i<cnt;i++){
     const u=(i-(cnt-1)*.5)*1.287
     at(u,.124,H+(i%2?.111:-.083),()=>parkedCycle(0,0,0,[0x305568,0x3c7d61,0xa44d3c,0x5c6670][i%4],i%3===1),.127)
     B(u,-1.102,.934,.279,.117,.239,0xc6d5d4,6)
     B(u,-1.039,.983,.111,.051,.096,0x375052,6)
     if(i%3===1){
      overheadBar(u,-1.017,1.019,u+.318,-.863,.715,.047,0x3a4545)
      overheadBar(u+.318,-.863,.715,u+.147,-.439,.907,.043,0x3a4545)
     }
   }
  })
 }
 chargingShed(306.0,-188.0,9.0,.226) // 一期 106 南侧空带（避开 hor(-182) 路面与南墙）
 chargingShed(352.4,173.8,9.0,H)     // 二期 A04/A03 东侧空坪

 // 14. 文景路「苏大独墅湖校区西」公交候车亭（核对 OSM 截图，紧邻一期南门/二期北门西侧）
 function busShelter(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.01,5.2,1.3,.12,0xb8b5aa,stone)
   for(let u of [-2.2,2.2])B(u,-.44,.13,.11,.11,2.38,0x3c474f,6)
   B(0,-.48,.38,4.2,.08,1.82,0x4a6977,curtain,.48)
   B(0,.02,2.50,5.4,1.5,.14,0x34434c,roof)
   B(0,-.18,.48,2.2,.32,.12,0xa77d50,6)
   B(2.95,-.15,0,.10,.10,2.68,0x3c474f,6)
   B(2.95,-.15,2.08,.68,.08,.92,0x246a9c,6)
   B(2.95,-.09,2.46,.54,.03,.22,0xf4f6f7,6)
  })
 }
 // 置于文景路西侧路缘带（南侧东移至 x=-175.0 避开路灯杆，北侧保留 -181.5）
 busShelter(-181.5,main(-181.5)-9.3,wAng)
 busShelter(-175.0,main(-175.0)+9.3,wAng+PI)

 // 15. 水公园东岸及独201-204河岸木坐凳与低木护栏（对照 p1_sheet1 row2 col4 / p1_sheet3 row2 col3）
 function parkBench(x,z,a){
  at(x,z,a,()=>{
   for(let s of duo)B(s*.72,0,.01,.14,.42,.40,0x5a5248,6)
   B(0,0,.40,1.76,.46,.08,0x996d46,26)
   B(0,-.19,.48,1.76,.07,.38,0x8c623d,26)
  })
 }
 for(const [x,z,a] of [
  [188.6,-136.0,H],[188.8,-112.0,H],[189.627,-96.87,H],[192.0,-76.0,H]
 ])parkBench(x,z,a)
 // 独201-204 西侧临水公园低木护栏段（距 ver204 路缘 >1.2m，避开跑道与横向路口）
 for(const [z0,z1] of [[-144,-130],[-123,-114],[-103,-67]]){
  const n=max(2,round((z1-z0)/2.6))
  for(let i=0;i<=n;i++){
   const z=lerp(z0,z1,i/n)
   B(198.464,z,.01,.14,.14,.74,0x5f503f,26)
   B(198.464,z,.75,.18,.18,.06,0x826d56,6)
   if(i<n)B(198.464,(z+lerp(z0,z1,(i+1)/n))*.5,.56,.09,(z1-z0)/n,.09,0x7c654d,26)
  }
 }

 // 16. 广场微细节：花池、坐凳与分类桶（炳麟广场、公教楼301南、文体中心下沉剧场/七八食堂前）
 function stonePlanter(x,z,w=2.0,d=1.1){
  at(x,z,0,()=>{
   B(0,0,.01,w,d,.46,0xbcb8ad,stone)
   B(0,0,.47,w+.08,d+.08,.08,0xd5d2c7,cornice)
   B(0,0,.46,w-.26,d-.26,.22,0x527a39,pine)
   B(0,0,.64,w-.48,d-.48,.16,0x6d964a,pine)
  })
 }
 // 炳麟图书馆北广场台阶两侧花池与坐凳
 for(const s of duo){
  stonePlanter(s*14.8,-244.5,2.2,1.1)
  stonePlanter(s*21.5,-244.5,2.2,1.1)
  parkBench(s*18.1,-244.5,PI)
 }
 // 公教楼 301 南广场花池与分类桶
 stonePlanter(78.51,-57.998,2.0,1.0)
 stonePlanter(108.5,-56.5,2.0,1.0)
 trashBin(111.5,-56.5,0)
 // 文体中心下沉剧场 / 七八食堂前广场花池、坐凳与分类桶
 stonePlanter(164.628,144.816,1.86,.84)
 stonePlanter(193.456,144.723,1.86,.84)
 parkBench(172.0,144.82,0)
 parkBench(193.401,141.051,-H)
 trashBin(169.2,144.6,0)
 trashBin(175.085,144.755,0)

 // ===== Cycle 1 精细化补充（全量 80min 一期/二期步行视频逐帧核验） =====
 // 17. 七食堂南侧「民族食堂」门面、台阶、花池、暖光矮柱灯与自行车架（官方 suda.edu.cn，贴合 facade.js:903 i=10 既有门洞）
 at(169.65,190.72,0,()=>{
  const jade=0x1b6b52,goldTrim=0xd9b15c,cream=0xf2ead6
  // 门楣招牌（坐落于既有 3.216..3.369m 白色雨篷正上方，微突出避开共面闪烁）
  B(0,.46,3.38,8.5,.38,.78,jade,6)
  B(0,.50,3.32,8.64,.44,.07,goldTrim,6)
  B(0,.50,4.16,8.64,.44,.08,goldTrim,6)
  lettering(0,.68,3.77,'民族食堂',4.4,.54,0xfff3cf,false,true)
  // 门框两侧墨绿金边立柱
  for(const s of duo){
   B(s*1.48,1.42,.28,.22,.22,3.10,jade,6)
   B(s*1.48,1.42,.28,.26,.26,.16,goldTrim,6)
   B(s*1.48,1.42,3.22,.26,.26,.16,goldTrim,6)
  }
  // 逐级踏步（顺接既有 .306m 平台，止于 z=194.15m，避开 hor(198) 路缘 194.9m）
  B(0,2.22,.008,6.2,.92,.20,0xbcb8ad,stone)
  B(0,2.85,.008,6.4,.62,.10,0xcbc7bc,stone)
  B(0,2.22,.208,6.22,.94,.02,cream,cornice)
  // 入口两侧石砌花池与暖光矮柱灯
  for(const s of duo){
   stonePlanter(s*3.55,1.88,1.65,.92)
   B(s*2.45,2.78,.008,.18,.18,.58,0x374042,6)
   B(s*2.45,2.78,.588,.22,.22,.16,0xffdfa8,bulb,.44)
   B(s*2.45,2.78,.748,.27,.27,.06,0x333b3e,6)
   const [lx,lz]=dot(s*2.45,2.78);lamps.push([lx,.67,lz,2.2])
  }
  // 东侧紧凑钢制自行车架
  at(5.75,1.88,0,()=>{
   const s0=seed
   bikeRack(0,0,3.2)
   seed=s0
  })
 })

 // 18. 高清 3D 黄色禁停网格与减速带（p1_12:48 材化912前 / p1_34:48 公教301南 / p2_01:15 文综 / p2_31:11 商学院 / p1_24:00 宿舍道）
 yellowGrid(-257.0,-162.5,6.8,4.6,0)
 yellowGrid(99.5,-51.0,6.8,4.4,0)
 yellowGrid(119.0,64.0,6.6,4.8,0)
 yellowGrid(-218.0,178.0,6.2,5.6,0)
 speedBump(204.0,-255.0,6.0,0)

 // 19. 暖光矮柱灯（收窄光晕半径与柔和暖色，避免石阶过曝；炳麟广场、中心草坪、恩玲、音乐505、商学院、文综、东吴门）
 function bollardLantern(x,z,r=2.1){
  B(x,z,.008,.17,.17,.56,0x343d40,6)
  B(x,z,.568,.21,.21,.17,0xffdfa6,bulb,.40)
  B(x,z,.738,.26,.26,.06,0x2f373a,6)
  lamps.push([x,.66,z,r])
 }
 // 炳麟图书馆北/南广场（浅石台阶前用更柔和的 1.85m 光晕）
 for(const s of duo)for(const x of [11.5,24.5])bollardLantern(s*x,-245.5,1.85)
 for(const s of duo)for(const x of [12.8,22.5])bollardLantern(s*x,-159.4,1.85)
 // 中心草坪横穿步道两侧与旗台石阶两翼（柔和 1.85m 光晕）
 for(const x of [-24.0,-14.0,14.0,24.0])for(const z of [-114.8,-109.2])bollardLantern(x,z,1.85)
 for(const s of duo)bollardLantern(s*4.9,-138.2,1.85)
 // 恩玲艺术中心北门弧缘与音乐学院 505 前坪（p1_39:15）
 for(const x of [-16.2,-8.2,8.2,16.2])bollardLantern(x,-51.6)
 for(const [x,z] of [[-50.823,2.379],[-53.651,7.946],[-33.31,-6.382]])bollardLantern(x,z)
 // 金螳螂商学院北草坪红砖立面沿线（p2_32:26）
 for(const [x,z] of [[44.2,71.2],[52.5,69.8],[67.5,68.2],[75.2,70.2]])bollardLantern(x,z)
 // 文综楼广场沿线（p2_38:15）与东吴门人字砖广场（p1_33:52）
 for(const [x,z] of [[-223.8,149.0],[-223.8,169.0],[-223.8,189.0],[-223.8,207.0]])bollardLantern(x,z)
 for(const s of duo)for(const x of [128.5,148.213])bollardLantern(x,-154.0+s*(x<130?7.347:9.391))

 // 20. 校园石材导览碑 / 商学院红砖校名景墙 / 音乐学院红色导视牌（p1_38:30 / p2_30:52 / p1_39:45）
 // 金螳螂商学院北草坪弧形红砖景墙
 at(60.0,74.5,.166,()=>{
  B(0,0,.01,5.6,.68,.24,0xbcb8ad,stone)
  B(0,0,.25,5.2,.44,1.38,0x8d3d2f,fired)
  B(0,0,1.63,5.42,.56,.13,0xdad4c6,cornice)
  for(const s of duo)B(s*2.65,0,.25,.42,.58,1.42,0xcfc9bc,stone)
  B(0,.24,.68,3.6,.04,.58,0xf6f1e4,6)
  lettering(0,.28,.97,'金螳螂商学院',3.2,.36,0x8d3d2f,false,true)
 })
 // 恩玲艺术中心北侧草坪白石横碑（p1_38:30）
 at(-23.0,-49.5,0,()=>{
  B(0,0,.01,3.5,.58,.18,0x9fa099,stone)
  B(0,0,.19,3.2,.38,1.08,0xeae8e0,stone)
  B(0,0,1.27,3.34,.46,.08,0xf4f2ea,cornice)
  lettering(0,.22,.78,'恩玲艺术中心',2.55,.34,0x343a3d,false,false)
 })
 // 音乐学院西侧红色竖向校园导视牌（p1_39:45）
 at(-52.5,-46.5,H,()=>{
  B(0,0,.01,.78,.36,.16,0x8d8d86,stone)
  B(0,0,.17,.58,.14,2.35,0x9c2c2c,6)
  B(0,.08,1.55,.46,.04,.52,0xf6efe2,6)
  B(0,.08,.95,.42,.04,.08,0xf0e4cd,6)
  B(0,.08,.76,.36,.04,.08,0xf0e4cd,6)
 })

 // 21. 绿色智能四分类垃圾回收站（p2_23:30 宿舍与食堂周边）
 function recycleStation(x,z,a){
  at(x,z,a,()=>{
   B(0,0,.01,2.65,.88,.10,0xa9a69d,stone)
   for(const s of duo)B(s*1.24,0,.11,.08,.08,1.88,0x454e52,6)
   B(0,0,1.98,2.82,1.12,.11,0x3b484e,roof)
   const cols=[0x2c6eb5,0x398c53,0xc93b32,0x5a6268]
   for(let i=0;i<4;i++){
    const bx=(i-1.5)*.60
    B(bx,0,.11,.54,.58,1.32,0x95c767,6)
    B(bx,.30,.64,.44,.04,.46,cols[i],6)
    B(bx,.30,1.18,.44,.04,.16,0xf4f8ee,6)
    B(bx,.30,.28,.38,.03,.24,0x273539,6)
   }
  })
 }
 for(const [x,z,a] of [
  [314.8,138.0,H],[314.283,163.61,-H],[233.5,218.0,-H],
  [274.2,-238.0,H],[286.2,-210.0,-H],[214.0,154.0,0],[108.0,206.0,H]
 ])recycleStation(x,z,a)

 // 22. 新增电动自行车充电棚（p2_01:00 文综 / p2_36:07 药学院弧翼白棚 / 宿舍组团空带）
 // 云轩楼双翼棚与车辆统一放在 E01 门西侧，避免另铺一座短檐。
 chargingShed(-224.0,154.0,7.0,H)
 at(0,0,0,()=>chargingShed(265.886,-227.339,7.919,0),.17)
 chargingShed(232.0,230.0,8.0,H)
 chargingShed(105.0,214.0,8.0,H)
 chargingShed(352.4,223.0,9.0,H)
 chargingShed(340.426,-278.806,8.0,H)

 // 23. 新增红色消防栓、公告栏、蓝底 P 牌与庭院木坐凳（p1_12:11 / p2_07:45 / p2_12:15 / p2_21:00 / p2_28:41 / p2_35:46）
 hydrant(-290.0,-172.0)
 hydrant(-110.8,125.0)
 hydrant(-327.0,232.0)
 hydrant(233.5,182.0)
 noticeBoard(315.897,131.136,-H)
 noticeBoard(36.0,127.8,0)
 noticeBoard(48.0,76.0,0)
 bikePSign(173.5,153.2,0)
 bikePSign(305.57,118.996,-H)
 bikePSign(-48.5,-44.5,0)
 for(const [x,z,a] of [
  [34.5,-142.5,PI],[34.5,-63.0,0],[-20.0,-109.2,0],[20.0,-109.2,0],
  [189.8,-148.5,H],[190.0,-123.5,H]
 ])parkBench(x,z,a)
 // 中心草坪旗台基座两侧花池与东吴门广场两侧花池
 for(const s of duo){
  stonePlanter(s*6.2,-142.0,2.0,1.0)
  stonePlanter(s>0?125.309:126.781,-154.0+s*(s>0?6.928:9.1),2.0,1.0)
 }

 // 24. Cycle 2 东吴门牌楼（「法古今完人」西面）柔和地埋洗墙灯、坐凳与花池 + 医学部501/学术报告厅502前坪花池坐凳
 for(const z of [-154-7.058,-154-3.198,-154+3.198,-154+7.058]){
  B(137.65,z,.062,.28,.22,.08,0x3b4042,6)
  B(137.65,z,.14,.20,.16,.06,0xffe4ad,bulb,.42)
  lamps.push([137.65,.32,z,2.1])
 }
 parkBench(134.84,-154-7.997,0)
 parkBench(134.84,-154+7.997,PI)
 for(const s of duo)stonePlanter(142.2,-154+s*8.059,1.9,1.05)
 for(const s of duo){
  parkBench(s*49.8,-197.5,-s*H)
  stonePlanter(s*49.8,-195.2,1.8,.95)
  stonePlanter(s*49.8,-199.8,1.8,.95)
  bollardLantern(s*47.6,-194.2,1.9)
 }
 seed=saved
}

function dushuTricycle(covered){
  const blue=0x356790,dark=0x32343a
  for(let [x,v] of [[1.131,0],[-.679,-.65],[-.679,.65]]){
   B(x,v,.014,.681,.159,.38,dark,6)
   B(x,v,.118,.418,.164,.531,dark,6)
   B(x,v,.138,.358,.171,.351,0xabaeac,6)
  }
  B(-.466,0,.416,2.337,1.268,.188,blue,6)
  B(-.617,0,.584,2.025,1.237,.158,0x667884,6)
  for(let s of duo){
   B(-.625,s*.649,.59,2.032,.085,.466,blue,6)
   for(let i=0;i<2;i++)B(-.653,s*.693,.742+i*.183,1.966,.053,.057,0x7396b0,6)
   B(.577,s*.501,.597,.122,.087,1.406,blue,6)
   B(1.276,s*.446,.664,.091,.078,1.341,blue,6)
  }
  B(-1.574,0,.621,.139,1.243,.403,blue,6)
  B(.536,0,.697,.194,.914,.697,dark,6)
  B(1.221,0,.552,.297,.935,.59,blue,6)
  B(1.285,0,1.133,.1,.878,.772,0x385b70,121,.38)
  B(1.378,0,.931,.079,.797,.117,0xebe3ca,6)
  B(.842,0,1.878,1.219,1.238,.151,blue,6)
  if(covered){
   for(let s of duo){
    B(-.594,.536*s,1.036,1.952,.097,1.183,0x595652,6)
    B(-.606,.466*s,2.156,2.033,.329,.224,0x66605b,6)
   }
   B(-.596,0,2.274,2.087,.765,.134,0x686761,6)
   B(.344,0,1.116,.093,1.064,1.056,0x4d4945,6)
   B(-1.575,0,2.052,.126,1.014,.164,0x484743,6)
  }
}

// 独墅湖校内的蓝白单臂灯、短消火栓、警示锥和横截水篦。
function dushuRoadside(x,z,a=0,h=7.75){
 at(x,z,a,()=>{
  const pole=0xe7e8e4
  B(0,0,-.047,.53,.52,.12,0x9b9996,stone)
  B(0,0,.07,.245,.245,h-.33,pole,6)
  B(0,0,.073,.284,.284,1.41,0x3a547e,6)
  B(0,.072,h-.27,.234,.35,.23,pole,6)
  B(0,.794,h-.178,.218,1.285,.183,pole,6)
  B(0,1.53,h-.332,.426,.864,.193,0xd5dcdf,6)
  B(0,1.544,h-.371,.359,.751,.054,0xfff6d5,bulb,.143)
  const [u,v]=dot(0,1.544)
  lamps.push([u,h-.35+Y,v])
 })
}
function dushuHydrant(x,z,a=0){
 at(x,z,a,()=>{
  B(0,0,-.075,.591,.46,.145,0xa9a298,stone)
  B(0,0,.067,.246,.243,.98,0xae292c,6)
  B(0,0,.087,.335,.338,.082,0x742e2a,6)
  B(0,0,.548,.533,.214,.211,0xc33939,6)
  B(0,.163,.561,.214,.125,.189,0x8d3033,6)
  for(let s of duo)B(s*.272,0,.529,.066,.247,.244,0x923136,6)
  B(0,0,.932,.314,.317,.092,0xd23a35,6)
  B(0,0,1.034,.212,.209,.072,0xc53c38,6)
  B(0,0,1.101,.091,.096,.063,0x9d9993,6)
 })
}
function dushuCone(x,z,y=.047,a=0){
 B(x,z,y,.576,.568,.096,0x383037,6,0,a)
 for(let i=0;i<6;i++){
  const w=.381-i*.052
  B(x,z,y+.093+i*.152,w,w,.154,i===1||i===4?0xffe8b5:0xc33430,6,0,a)
 }
}
function dushuGrate(x,z,y,w,a=0){
 at(x,z,a,()=>{
  B(0,0,y-.083,w,.353,.089,0x414549,6)
  for(let s of duo)B(0,s*.156,y+.004,w,.052,.018,0x858585,6)
  const n=round(w/(mobile?.213:.154))
  for(let i=0;i<n;i++)B(((i+.5)/n-.5)*w,0,y+.004,.064,.266,.016,0x7a7c78,6)
 })
}


// 错缝砖面的 UV 取米制图内尺寸，薄砖层压进下方的实体垫层内。
// 用于人行道、台阶面前的收口以及深灰清水砖墙的外露面。
function dushuBond(x,z,y,w,d,c,vertical=false,scale=1,slope=0){
 const idx=facets.p.length/3
 const vertex=(u,v)=>{
  const [a,b]=dot(u,vertical?z:v)
  return [a,Y+(vertical?v:y+slope*(v-z)),b]
 }
 const x0=x-w/2,x1=x+w/2,t=vertical?y:z
 const t0=t-d/2,t1=t+d/2
 const pts=[[x0,t0],[x1,t0],[x1,t1],[x0,t1]]
 const tone=rgb(c),unit=1/hypot(1,slope)
 for(const [u,v] of pts){
  facets.p.push(...vertex(u,v))
  facets.n.push(...(vertical?[sin(A),0,cos(A)]:[-sin(A)*slope*unit,unit,-cos(A)*slope*unit]))
  facets.uv.push((u-x0)/scale,(v-t0)/(scale*unit))
  facets.c.push(...tone,111)
  facets.code.push(part,0)
 }
 if(vertical)facets.i.push(idx,idx+1,idx+2,idx,idx+2,idx+3)
 else facets.i.push(idx,idx+2,idx+1,idx,idx+3,idx+2)
}
function dushuShellSeats(x,z,a,n=4,c=0xebbac9){
 // 塑料排椅的弧背、翻边和两端的镀锌管脚。面向本地 +z。
 at(x,z,a,()=>{
  const w=.728*n,frame=0x69696b
  for(let s of duo){
   const u=s*(w*.5-.411)
   B(u,0,.049,.168,.697,.084,frame,6)
   B(u,0,.128,.114,.129,.411,frame,6)
   B(u,0,.478,.107,.614,.09,0x919099,6)
   for(let t of duo)B(u,t*.31,.011,.172,.114,.062,0x383745,6)
  }
  B(0,0,.44,w-.316,.114,.108,frame,6)
  for(let i=0;i<n;i++){
   const u=(i-(n-1)*.5)*.728
   B(u,0,.535,.675,.587,.094,c,6)
   B(u,.269,.496,.627,.113,.073,tint(c,.91),6)
   B(u,-.25,.617,.664,.094,.311,c,6)
   B(u,-.29,.865,.593,.105,.199,c,6)
   B(u,-.308,1.061,.484,.101,.064,c,6)
  }
  soft(0,0,w,.651,0,.821)
 },.018)
}
function dushuVending(x,z,a){
 at(x,z,a,()=>{
  const blue=0x2b83ab
  B(0,0,.063,1.753,1.122,.16,0x3b4348,6)
  B(0,0,.219,1.798,1.138,2.55,0xeff0ec,6)
  B(-.233,.589,1.269,1.133,.09,1.247,0x344657,6)
  B(.593,.587,1.111,.354,.109,1.363,blue,6)
  B(.603,.655,1.802,.218,.053,.371,0x334758,6)
  B(.603,.674,1.463,.192,.048,.226,0xd1e1e1,6)
  B(-.233,.59,.465,1.124,.09,.309,0x39444e,6)
  B(-.233,.653,.754,1.196,.109,.092,0xb1cbd5,6)
  B(-.233,.581,2.558,1.197,.11,.086,0xe1f8fc,bulb,.136)
  if(!mobile)for(let i=0;i<3;i++){
   const y=1.322+i*.391
   B(-.226,.661,y,1.054,.061,.051,0x87a4b5,6)
   for(let j=0;j<6;j++){
    const u=-.657+.168*j
    B(u,.655,y+.062,.101,.059,.241,[0xa9b1ba,0x9d6e55,0x70aec2,0xc3b944,0x7f8e5c][(i*2+j)%5],6)
    B(u,.655,y+.298,.061,.059,.056,0xdce8d9,6)
   }
  }
  soft(0,0,1.71,1.229)
 })
}
function dushuBins(x,z,a,c=[0x3979b0,0x3b76b3,0x70ac46,0x79b441,0x75a940]){
 at(x,z,a,()=>{
  for(let i=0;i<c.length;i++){
   const u=(i-(c.length-1)*.5)*.926,color=c[i]
   for(let s of duo)B(u+s*.326,-.236,.044,.142,.188,.22,0x363638,6)
   B(u,0,.176,.748,.713,1.137,color,6)
   B(u,0,1.285,.858,.796,.164,tint(color,.84),6)
   B(u,.419,1.29,.328,.095,.074,tint(color,.641),6)
   B(u,.362,.809,.37,.039,.23,0xe1e4d9,6)
   B(u,.387,.929,.228,.028,.047,color,6)
   B(u,.374,.641,.289,.047,.052,0xdcded1,6)
  }
  soft(0,0,c.length*.926,.844)
 })
}


// 停放车辆沿本地 +x，尺寸按现有停车格和校内道路净宽压缩。
// 黑色横档向下越过车身，实心轮胎嵌在前后两个轮罩里。
function dushuParked(x,z,a,c,suv=false,van=false){
 at(x,z,a,()=>{
  const glass=0x384754,tire=0x303135,base=tint(c,.764),silver=0xb6b9b6
  const rear=suv?-.277:-.092,extra=suv?.242:0
  B(0,0,.222,4.391,1.873,.329,tire,6)
  B(0,0,.349,4.979,1.904,.424,c,6)
  B(0,0,.723,4.871,1.929,.358,c,6)
  B(1.793,0,1.064,1.082,1.879,.111,tint(c,1.04),6)
  B(-1.889,0,1.058,.982,1.837,.181,c,6)
  B(suv?-.398:-.296,0,1.034,suv?3.733:3.108,1.872,.43,glass,6)
  B(rear-.076,0,1.434,suv?3.515:2.617,1.827,.331+extra,glass,6)
  if(van){
   // 后厢覆盖两侧和背面，不在封板内再塞一辆车的完整车壳。
   B(-.358,0,1.961,3.631,1.853,.253,c,6)
   B(-.389,0,2.203,3.494,1.767,.087,tint(c,1.039),6)
   B(-2.19,0,1.129,.153,1.846,1.044,c,6)
   for(let s of duo){
    B(-1.246,s*.948,1.114,1.977,.066,1.091,c,6)
    B(-1.222,s*.983,1.368,1.594,.069,.659,0xc9cdcb,6)
    B(-1.218,s*1.008,1.413,1.452,.053,.551,0xe2e1d9,6)
    B(-1.177,s*.974,.926,2.011,.049,.046,0x6885a3,6)
   }
  }else{
   B(rear-.097,0,1.739+extra,suv?3.474:2.535,1.844,.123,c,6)
   B(rear-.097,0,1.851+extra,suv?3.016:2.267,1.523,.056,tint(c,1.054),6)
  }
  // 与引擎盖及车顶相接的斜风挡。立柱、雨刷和亮饰分离，避免近看成一方黑块。
  const nose=suv?1.889:1.846,head=suv?1.351:1.066,run=nose-head,rise=.613+extra
  const dx=(head+nose)*.5,dy=1.133+rise*.5,length=hypot(run,rise),slope=-atan2(rise,run)
  B(dx,0,dy-.043,length,1.813,.086,0x526574,overheadSteel,slope)
  B(dx-run*.351+.041,0,dy+rise*.351,.131,1.742,.045,0x63717c,overheadSteel,slope)
  for(let s of duo){
   B(dx,s*.89,dy-.039,length+.047,.087,.139,tint(c,.849),overheadSteel,slope)
   B(nose-.042,s*.417,1.241,.061,.659,.054,tire,6,0,.072)
  }
  for(let s of duo){
   for(let j of duo){
    const u=1.621*j,v=.962*s
    B(u,v,.018,.467,.183,.798,tire,6)
    B(u,v,.188,.813,.187,.484,tire,6)
    B(u,v,.104,.654,.191,.639,tire,6)
    B(u,s*1.042,.237,.487,.091,.374,silver,6)
    B(u,s*1.043,.179,.314,.096,.487,0xcaccc7,6)
    B(u,s*1.071,.347,.156,.067,.158,0x747780,6)
    B(j*2.417,s*.699,.829,.157,.459,.222,j>0?0xf7f1d5:0xb63f39,6)
    B(j*2.428,s*.796,.87,.164,.156,.088,0xe3ad5c,6)
    B(j*.749,s*.964,.891,.246,.046,.055,tint(c,.722),6)
    if(!mobile)B(j*.118,s*.965,.42,.023,.027,.619,base,6)
   }
   B(0,s*.942,1.049,3.529,.073,.061,silver,6)
   B(-.147,s*.915,1.073,.127,.095,.69+extra,0x293542,6)
   B(1.302,s*.954,1.114,.185,.139,.199,0x242b33,6)
   B(1.336,s*.984,1.194,.259,.152,.152,c,6)
   B(0,s*.943,.329,2.259,.104,.088,base,6)
   if(suv&&!van)B(-.289,s*.714,2.021,2.817,.066,.164,silver,6)
   B(s*2.459,0,.388,.195,1.759,.237,base,6)
   B(s*2.506,0,.486,.136,.548,.19,0x26557d,6)
   if(!mobile)for(let i=0;i<6;i++)B(s*2.576,(i-2.5)*.076,.543,.019,.042,.074,0xd2d4ca,6)
  }
  B(2.447,0,.721,.087,.923,.245,tire,6)
  for(let i=0;i<2;i++)B(2.503,0,.772+i*.14,.051,.893,.046,silver,6)
  B(-2.447,0,.954,.119,1.204,.068,silver,6)
  soft(0,0,4.921,2.039,0,.721)
 })
}

// 绿篱外侧的小型绿化岛。中心缓抬，不把行人抬离相邻人行道或顶穿道路。
function dushuBerm(x,z,w,d,h,c,cx=.16){
 const n=mobile?14:22,strips=mobile?3:5
 const step=TAU/n
 function point(i,j){
  const phi=i*step,rho=j/strips
  const q=.937+.028*sin(phi*3+.411)+.022*cos(phi*5)
  const u=rho*cos(phi),v=rho*sin(phi)
  return [x+u*w*.5*q+cx*(1-rho),.009+h*(1-rho*rho)*(1+.079*v-.134*u)-.027*rho,z+d*v*.5*q]
 }
 for(let i=0;i<n;i++)for(let j=0;j<strips;j++){
  const a=point(i,j),b=point(i+1,j),last=point(i,j+1),e=point(i+1,j+1)
  const phi=(i+.5)*step,g=4*h*(j+.5)/strips
  const u=g*cos(phi)/w,v=g*sin(phi)/d,s=1/hypot(1,hypot(u,v))
  const col=tint(c,1-.032*(j%2)+.034*sin(i*2.927))
  if(j)landQuad(a,b,e,last,[u*s,s,v*s],col,104)
  else face([a,e,last],[u*s,s,v*s],col,104)
 }
}


function dushuCagedStone(x,z,stoneTop=0xc5c1b4){
 // 18:59 有一圈带竖杆的金属框，底部石墩露出，上方能够看穿。
 B(x,z,.094,.711,.712,.261,0xa1a094,stone)
 B(x,z,.351,.832,.833,.216,0xb6b1a6,stone)
 B(x,z,.554,.788,.791,.145,stoneTop,stone)
 for(let y of [.324,.616,.942])ring(x,z,y,.494,.044,.043,0x8d897e,6,14)
 const n=mobile?9:13
 for(let j=0;j<n;j++){
  const a=TAU*j/n
  B(x+.491*cos(a),z+.491*sin(a),.239,.035,.04,.707,0x948c81,6)
 }
}

// 文景路下穿。路径取自 OSM 1047390039，按图内音乐学院、文景路和二期路口压缩。
// 一期视频 00:29–02:11、39:53，二期 35:44。北侧中庭露天，两次分流，南侧在玻璃棚下。
// 两处洞口的坡道与台阶共用下面的剖面。地下走廊不替换它上面的道路或河岸。
function dushuPassage(){
 const x0=-48.49,z0=-37.27,x1=-11.63,z1=79.64
 const r=4.53,lip=r+.279,north=27.41,south=24.04,zA=z0+north,xB=x1-south
 const floorY=-7.2,mid=-3.6,top=-1.72,steel=0xbabebf
 const nUpper=-.635,nLower=-.62,sDivider=.675
 // 本地 +z 沿下坡。数组的最后一项为到该站位的踏步数，0 表示平段或整块斜坡。
 const hiSteps=[[0,0],[1.048,0],[5.458,-1.8,9],[6.947,-1.8],[11.357,mid,9],[11.95,mid]]
 const hiRamp=[[0,0],[.315,0],[11.357,mid],[11.95,mid]]
 const loSteps=[[15.624,mid],[16.258,mid],[20.539,-5.4,9],[21.514,-5.4],[25.795,floorY,9],[north,floorY]]
 const loRamp=[[15.624,mid],[16.014,mid],[25.992,floorY],[north,floorY]]
 const sSteps=[[0,0],[.524,.193,1],[1.048,.386,1],[2.881,.386],[8.811,-2.142,12],
  [9.913,-2.142],[15.843,-4.67,12],[16.945,-4.67],[22.875,floorY,12],[south,floorY]]
 const sRamp=[[0,0],[2.171,0],[22.875,floorY],[south,floorY]]
 function grade(profile,t){
  for(let i=1;i<profile.length;i++){
   const [z,h]=profile[i], [a,b]=profile[i-1]
   if(t<=z)return lerp(b,h,clamp((t-a)/(z-a),0,1))
  }
  return profile[profile.length-1][1]
 }
 // 斜板转轴在横断面上，趾端留在相邻的混凝土里。台阶沿两边可以推车。
 function incline(x,w,a,b,c,d,col,th=.124){
  const pitch=atan2(d-b,c-a)
  B(x,(a+c)*.5,(b+d-th-th/cos(pitch))*.5,hypot(c-a,d-b)+.019,w,th,col,overheadSteel,pitch,-H)
 }
 function slab(x,w,profile,tracks=0){
  for(let i=1;i<profile.length;i++){
   const [z,h,n]=profile[i], [a,b]=profile[i-1]
   if(!n){
    if(h!==b)incline(x,w,a,b,z,h,0x99999a,.248)
    else B(x,(z+a)*.5,h-.246,w,z-a,.246,0xc4c1bb,stone)
   }else{
    const tread=(z-a)/n,rise=(h-b)/n
    for(let j=0;j<n;j++){
     const zz=a+tread*j,y=b+(h>b?j+1:j+.5)*rise
     B(x,zz+tread*.5,y-.49,w-tracks*2,tread,.49,0xcac7bf,stone)
     const edge=h>b?zz+.031:zz+tread-.031
     B(x,edge,y-.074,w-tracks*2+.012,.08,.078,0x8b8884,6)
    }
   }
   if(tracks&&n)for(let s of duo)incline(x+s*(w-tracks)*.5,tracks+.012,a,b+.024,z,h+.024,0x62595a,.36)
  }
 }
 function handrail(x,profile,h=1.372,depth=.095){
  const bar=mobile?[.666,1]:[.343,.682,1]
  for(let i=1;i<profile.length;i++){
   const [z,y]=profile[i], [a,b]=profile[i-1],posts=ceil((z-a)/2.42)
   for(let j=i===1?0:1;j<=posts;j++){
    const t=j/posts
    B(x,lerp(a,z,t),lerp(b,y,t)-.128,depth,depth,h+.15,steel,6)
   }
   for(let f of bar)overheadBar(x,a,b+h*f,x,z,y+h*f,f===1?depth*1.22:depth*.55,steel)
  }
 }
 function warning(x,z,rise=0){
  at(x,z,PI,()=>{
   B(0,0,-.09-rise,.102,.116,4.016+rise,0x646773,6)
   // 正面为两竖列，右侧先读。
   for(let i=0;i<2;i++){
    const y=1.227+1.556*i
    B(0,.062,y-.775,.866,.122,1.573,0xe9edec,6)
    B(0,.14,y-.737,.799,.079,1.49,i?0x144795:0xba293e,6)
    for(let s of duo)lettering(s*.178,.191,y-(i?.179:0),
     i?(s<0?'隧道区域':'减速慢行'):(s<0?'下车推行':'前方陡坡'),i?1.085:1.331,i?.265:.29,milk,true)
   }
   for(let i=0;i<5;i++)B(0,.202,3.155+.063*i,.519-i*.098,.063,.064,0xf0a119,6)
   B(0,.246,3.205,.032,.032,.123,0x412d30,6)
   B(0,.246,3.169,.035,.032,.025,0x412d30,6)
  },rise)
 }
 function shaft(isN){
  const len=isN?north:south
  ;(current.cutouts??=[]).push([[-lip,0],[lip,0],[lip,len],[-lip,len]].map(p=>dot(...p)))
  const [cx,cz]=dot(0,len*.5)
  groundKeep(cx,cz,lip*2+2,len+3,A)
  reserve(cx,cz,lip*2+2,len+3,A)
  // 镶边包住切口，挡墙内表面与地下通道齐平。
  B(0,.029,-.487,2*r,.076,.49,0x979796,stone)
  B(0,len+.159,top,2*lip,.32,-top+.176,0xcdcdca,stone)
  B(0,len-.029,top-.216,2*r,.196,.908,0xe4e4df,6)
  for(let s of duo){
   const cap=isN?.649:1.435
   B(s*(r+.269),len*.5,floorY-.26,.544,len,cap-floorY+.26,isN?0x868688:0xbabbbb,stone)
   B(s*(r+.269),len*.5,cap-.045,.586,len,.12,isN?0x9d9b98:0xe1e2e0,6)
   B(s*(r-.017),len*.5,floorY,.044,len,.194,0x727375,6)
   if(isN)handrail(s*(r+.27),[[.18,cap],[len-.04,cap]],1.046,.081)
   for(let i=1;i<floor(len/2.7);i++){
    const zz=i*len/floor(len/2.7)
    B(s*(r-.004),zz,floorY,.024,.029,cap-floorY-.096,0x77777a,6)
   }
  }
 }
 function railsAtEnd(len){
  at(0,len+.171,H,()=>handrail(0,[[-r-.27,.171],[r+.27,.171]],1.44,.09))
 }
 // 北口，第一段有轮槽和暗色推车坡，第二段的楼梯换到东边。
 at(x0,z0,0,()=>{
  shaft(true)
  railsAtEnd(north)
  const w=nUpper+r-.16,ax=-r+w*.5
  slab(ax,w,hiSteps,.554)
  slab((nUpper+.16+r)*.5,r-nUpper-.16,hiRamp)
  handrail(nUpper,hiSteps.slice(1),1.396)
  incline(nUpper,.321,.052,.166,11.943,mid+.174,0x969598,.64)
  // 中庭平台必须横向贯通，允许行人与推车在换边处交错。
  B(0,13.787,mid-.317,2*r,3.674,.317,0xb9b7b2,stone)
  dushuGrate(0,12.03,mid+.003,2*r-.105)
  dushuGrate(0,15.206,mid+.003,2*r-.105)
  const stairW=r-nLower-.212
  slab(r-stairW*.5,stairW,loSteps)
  slab((-r+nLower-.212)*.5,r+nLower-.212,loRamp)
  B(nLower,21.621,floorY-.246,.424,11.094,-floorY+.797,0xb3b5b6,stone)
  B(nLower,21.621,.55,.476,11.094,.13,0xd5d4ce,6)
  handrail(nLower+.38,loSteps,1.351)
  handrail(r-.186,loSteps,1.351)
  handrail(r-stairW*.5,loSteps,1.407)
  handrail(nLower,[[16.063,.68],[north-.25,.68]],1.04,.077)
  at(0,26.212,PI,()=>{
   B(-r+.039,0,floorY+1.666,.052,.891,1.297,0xe6e6e5,6)
   B(-r+.077,0,floorY+2.672,.046,.882,.293,0x2672ba,6)
   for(let i=0;i<4;i++){
    B(-r+.087,0,floorY+2.549-.131*i,.017,.734,.032,0x6b7c8c,6)
    B(-r+.087,-.228+i*.161,floorY+1.804,.017,.12,.19,0x83acca,6)
   }
  })
  // 北口外是沥青缓冲区，树篱隔开相邻车道。
  B(-r-.99,13.57,-.073,1.27,34.01,.239,0xd4d3cc,stone)
  B(-r-.99,13.57,.158,1.137,33.838,.081,0x806b4b,6)
  for(let i=0;i<25;i++){
   const h=.761+.024*cos(3.842*i)
   const pole=i===4||i===20
   for(let s of pole?duo:[0]){
    const z=-2.682+i*1.354+s*.443
    B(-r-.99,z,.22,1.133,pole?.45:1.35,h,i%2?0x436431:0x527232,6)
    B(-r-.994,z,h+.212,1.031,pole?.46:1.41,.078,i%2?0x5d7a36:0x63813b,6)
   }
  }
  warning(-r-.98,-1.126,.949)
  for(let i of [4,20])at(-r-.968,-2.682+i*1.354,-H,()=>dushuRoadside(0,0),.225)
  // 集水立管在中庭内角，脚下有集水井。
  for(let s of duo){
   B(s*(r-.155),14.704,mid,.285,.277,.693-mid,0x696c70,6)
   for(let i=0;i<3;i++)B(s*(r-.155),14.704,mid+.442+i*1.803,.32,.329,.105,0x515254,6)
  }
 })

 // 二期一端向西下坡，台阶旁的斜道直接和路面接平。
 at(x1,z1,-H,()=>{
  shaft(false)
  const w=r+sDivider-.274
  slab(-r+w*.5,w,sSteps)
  slab((r+sDivider+.274)*.5,r-sDivider-.274,sRamp)
  B(sDivider,11.89,floorY-.198,.548,23.44,1.553-floorY,0xc2c3c4,stone)
  B(sDivider,11.89,1.35,.604,23.44,.142,0xe6e6e1,6)
  // 入口踏步与斜道前的压纹混凝土起坡带。
  B(0,-1.61,-.049,r*2+.03,3.221,.096,0xb5b0ad,6)
  for(let i=0;i<12;i++)B(0,-.146-i*.256,.04,r*2-.058,.035,.019,0x9a928c,6)
  dushuGrate(-r+w*.5,2.506,.389,w-.074)
  dushuGrate((r+sDivider+.274)*.5,1.839,.003,r-sDivider-.324)
  for(let x of [-r+.194,sDivider-.443])handrail(x,sSteps.slice(2),1.354)
  warning(sDivider,-.118)
  const blue=0x2860a4,metal=0x656e71
  at(sDivider-.297,-.682,PI,()=>{
   B(0,0,.067,1.04,.143,1.25,blue,6)
   B(0,.076,1.205,.993,.036,.083,0xe6a392,6)
   for(let i=0;i<3;i++)lettering(0,.091,.939-i*.29,['地面湿滑','减速慢行','小心摔跤'][i],.948,.215,ivory)
   for(let s of duo)B(.442*s,-.036,.016,.091,.635,.081,metal,6)
  })
  // 钢架和透光顶分开。45 号材质在棚下只显示压条，天空透过格栅。
  const glass=0x9fbbbc
  B(0,12.002,5.222,10.18,24.724,.083,glass,45)
  for(let i=0;i<=8;i++){
   const t=.021+2.976*i
   for(let x of [-r-.294,sDivider,r+.294]){
    const base=x===sDivider?1.462:1.484
    B(x,t,base,.177,.166,5.119-base,metal,6)
   }
   B(0,t,5.024,9.82,.161,.202,metal,6)
   if(i===8)continue
   // 分格玻璃围护，上口的收边横梁与屋面分离。
   for(let s of duo)B(s*(r+.303),t+1.488,1.509,.071,2.839,3.51,glass,45)
  }
  for(let x of [-r-.316,-2.14,sDivider,2.805,r+.316])B(x,11.908,5.048,.163,23.972,.156,metal,6)
  B(0,south-.165,1.563,9.435,.083,3.451,glass,45)
  B(0,south-.124,.18,9.46,.17,1.38,0xcecece,stone)
  B(0,south-.124,1.473,9.72,.221,.144,metal,6)
  B(0,south-.162,3.202,9.49,.157,.093,metal,6)
  // 靠北的接口有砖台阶、小截水槽、低矮的金属挡杆。
  B(-r-.439,-1.209,-.068,.495,2.359,.183,0xc3c1bf,stone)
  for(let i=0;i<=8;i++)B(r+.415,-1.987+i*1.726,-.071,.214,1.694,.205,0xd1d1cf,stone)
  dushuRoadside(r+.951,-1.378,H,7.633)
  dushuCone(r+.677,-2.064,.073,.081)
  dushuHydrant(r+3.914,4.257,.5)
 })
 function tunnelPanel(x,z,len,a){
  at(x,z,a,()=>{
   const w=len*.5
   B(0,-.155,floorY-.27,len,.312,top+.447-floorY,0xd6d5ce,8,.107)
   B(0,.013,floorY+.212,len,.031,.951,0xbdbab5,8,.107)
   B(0,.026,floorY,len,.08,.214,0x747272,6)
   B(0,.02,floorY+2.206,len,.042,.81,0xe6e6df,8,.104)
   for(let i=0;i<floor(len/10.7);i++){
    const x=(i+.42)*10.7-w
    B(x,.053,floorY+.522,.662,.064,.704,0x606365,6)
    for(let j=0;j<5;j++)B(x,.092,floorY+.577+j*.13,.59,.031,.073,0x41444a,6)
   }
  })
 }
 function corridor(x,z,len,a){
  at(x,z,a,()=>{
   B(0,len*.5,floorY-.24,2*r,len,.24,0xb7b5af,8,.117)
   B(0,len*.5,top+.121,2*r,len,.42,0x252732,6)
   // 分缝、踢脚线、格栅吊顶、居中的连续条灯和暖色筒灯。
   for(let i=0;i<=10;i++)B(((i+.5)/11-.5)*r*2,len*.5,top+.038,.093,len,.107,0x363645,6)
   for(let i=0;i<floor(len/.495);i++)B(0,(i+.5)*.495,top,2*r,.062,.076,0x373743,6)
   for(let i=-2;i<=2;i++)B(i*1.46,len*.5,floorY-.013,.019,len,.017,0x8e8c88,8,.098)
   const n=round(len/5.308)
   for(let i=0;i<n;i++){
    const t=(i+.5)*len/n
    B(0,t,top-.152,.511,2.046,.191,0x68696d,6)
    B(0,t,top-.189,.413,1.966,.068,0xf7ffff,bulb,.142)
    for(let s of duo){
     B(3.346*s,t,top-.097,.375,.366,.137,0x4b4a50,6)
     B(3.346*s,t,top-.119,.289,.283,.052,0xfff6cf,bulb,.096)
    }
    for(let j of [-1,1])B(0,t+j*len/n*.25,floorY-.014,2*r,.018,.02,0x8a8c8b,8,.13)
   }
  })
 }
 const east=z1-r-zA,west=z1+r-zA,short=xB-x0-r
 corridor(x0,zA,west,0)
 corridor(x0+r,z1,short,H)
 tunnelPanel(x0-r,zA+west*.5,west,H)
 tunnelPanel(x0+r,zA+east*.5,east,-H)
 tunnelPanel(x0+r+short*.5,z1-r,short,0)
 tunnelPanel(x0-r+(short+2*r)*.5,z1+r,short+2*r,PI)
 // 北段东侧的彩绘，用几组分色像素重画果实、花叶和喷绘字块。
 at(x0+r,zA,-H,()=>{
  function pixel(x,y,c,w=.225,h=.225,depth=.047){B(x,depth,floorY+y,w,.054,h,c,8,.1)}
  function sprite(x,y,palette,grid){
   for(let i=0;i<grid.length;i++)for(let j=0;j<grid[i].length;j++){
    const col=palette[grid[i][j]]
    if(col)pixel(x+j*.205,y-i*.205,col,.208,.208)
   }
  }
  const colors={g:0x5d9258,d:0x266257,o:0xf2ae33,y:0xf8cc62,w:0xf5e9d9,b:0x69588c,r:0xd35366}
  sprite(5.068,3.853,colors,['ggg..dg..','ggggdgg..','..gd.g...','..oro....','.ryyyo...','.oooyyr..','..ooor...','...oo....'])
  sprite(8.756,3.537,colors,['..g.d....','..dgg.g..','..ggdgg..','..dod....','.oyooyg..','gyooyygo.','.yyooyy..','..oooo...'])
  sprite(12.682,3.743,colors,['..rr.....','.rrr..b..','brrr.bb..','bbooyyr..','.bwyrrr..','..yorr...','..r.b....','.....g...'])
  for(let j=0;j<6;j++){
   const x=18.465+j*1.372,c=j===5?colors.o:colors.r,y=2.793+.214*cos(2*j)
   pixel(x,y-.114,0x533942,1.395,1.206,.085)
   pixel(x-.067,y,0x533942,1.33,1.231,.139)
   pixel(x-.05,y-.022,c,1.176,1.083,.193)
   pixel(x-.325,y+.385,colors.w,.374,.092,.247)
   pixel(x+.055,y,0x75354a,.33,.297,.248)
  }
 })
 at(x0-r,zA+3.334,H,()=>{
  for(let j=0;j<2;j++){
   B(0,.046,floorY+1.547+j*.816,j?.823:1.081,.091,.852,0xf2efec,8,.091)
   for(let s of duo){
    B(s*(j?.355:.531),.116,floorY+1.366+j*1.507,.353,.091,.345,0x363441,6)
    if(j)B(s*.178,.119,floorY+2.74,.194,.084,.223,0x252332,6)
   }
  }
 })

 // 以上剖面用于脚下高度和镜头遮挡。地面人物只能从开口进来，
 // 文景路正上方、上跨的道路和绿地依然交给普通地形碰撞。
 function portal(isN,u,t,pad){
  if(abs(u)>r-.162-pad)return null
  if(!isN){
   if(t<23.77+pad&&abs(u-sDivider)<.452+pad)return null
   return grade(u>sDivider?sRamp:sSteps,t)
  }
  if(t<11.95+pad){
   if(abs(u-nUpper)<pad+.197)return null
   return grade(u>nUpper?hiRamp:hiSteps,t)
  }
  if(t<15.624-pad)return mid
  if(abs(u-nLower)<pad+.407)return null
  if(u<nLower)return grade(loRamp,t)
  if(abs(u-(r+nLower+.212)*.5)<pad+.083)return null
  return grade(loSteps,t)
 }
 function route(x,z,pad){
  if(z>=zA&&z<=z1+r-pad&&abs(x-x0)<=r-pad)return true
  return x>=x0&&x<=xB&&abs(z-z1)<=r-pad
 }
 function sample(x,z,y,pad,isEye){
  const onLand=y>=-.109
  if(x<x0-lip-2||x>x1+2||z<z0-2||z>z1+lip+2)return
  // 上阶前先踩平缓冲区，避免半径提前吸附到第二级踏步。
  if(!isEye&&x>x1&&x<x1+pad+.046&&abs(z-z1)<r-pad-.16&&z-z1<sDivider-pad-.547&&onLand)return 0
  const n=abs(x-x0)<=lip&&z>=z0&&z<zA
  const s=abs(z-z1)<=lip&&x<=x1&&x>xB
  if(n||s){
   const t=n?z-z0:x1-x
   if(isEye&&((n?north:south)-t<.118+pad)&&y>top-.216-pad&&y<.181+pad)return null
   const h=portal(n,n?x-x0:z-z1,t,pad)
   if(h===null)return null
   if(isEye)return y<h+pad?null:h
   return abs(y-h)>.68?null:h
  }
  if(isEye){
   if(y>pad)return
   if(y>top-.184-pad||y<floorY+pad||!route(x,z,pad))return null
   return floorY
  }
  if(onLand)return
  return route(x,z,pad+.115)&&abs(y-floorY)<.64?floorY:null
 }
 ;(current.underpasses??=[]).push({
  height:(x,z,y,r)=>sample(x,z,y,r,false),
  blocks:(x,z,y,r)=>sample(x,z,y,r,true)===null
 })
}

// 一期 07:27–08:08。东门南侧的灰砖训练基地，北间是有顶的开口和布告窗。
function dushuPitchLobby(){
 const tile=0x69686b,white=0xf1ede5,rail=0x595c5e
 cover(3.684,.32,4.825,4.713)
 B(3.716,.297,.094,4.755,4.673,.276,0xcac6be,stone)
 B(3.701,-1.897,.366,4.759,.291,3.173,0xa09b97,6)
 B(3.604,-1.721,.705,3.33,.169,2.087,0x4f656d,curtain,.197)
 B(1.438,.034,.332,.309,3.773,3.237,white,6)
 for(let x of [1.512,3.729,5.924])B(x,.106,3.611,.179,4.839,.202,white,6)
 B(3.727,2.35,3.545,4.671,.266,.236,white,6)
 B(3.722,.105,3.794,4.819,4.938,.085,0xb6c6cb,45)
 // 正面留两级浅台阶。东南角是深灰砖柱与瓷白校队铭牌。
 for(let i=0;i<2;i++)B(4.491,2.665+i*.329,.076,3.131,.335,.201-.094*i,0xc2bcb5,6)
 B(2.183,2.199,.088,1.655,.668,3.643,tile,6)
 dushuBond(2.183,2.541,1.897,1.662,3.65,0x747273,true,.821)
 B(2.178,2.593,2.184,1.298,.122,.879,0xcfc9bf,stone)
 lettering(2.178,2.671,2.738,'苏州市青少年校园足球',1.203,.117,0x5a5551)
 lettering(2.178,2.671,2.423,'训练基地',.966,.189,0x494442)
 B(5.627,2.25,.072,.888,.66,3.628,tile,6)
 dushuBond(5.627,2.588,1.892,.894,3.62,tile,true,.82)
 B(5.837,.078,.058,.475,4.289,3.609,tile,6)
 // 布告板在北面，俯视可以看到透明挑檐上的压条。
 at(6.089,-.063,H,()=>{
  dushuBond(0,.004,1.932,4.534,3.517,tile,true,.82)
  B(0,.034,1.29,3.327,.137,1.726,0x555e65,6)
  for(let i of duo){
   const x=i*.793
   B(x,.106,1.373,1.522,.088,1.575,i>0?0xcfcfba:0xcfcec7,6)
   B(x,.158,2.789,1.291,.031,.096,0xacbeab,6)
   for(let j=0;j<5;j++)B(x-.057,.164,2.534-.169*j,1.145-.112*(j%3),.026,.039,0x7b8080,6)
   B(x+.248,.164,1.534,.597,.034,.221,0x99a697,6)
  }
  B(0,.182,1.339,.075,.105,1.665,0xc0bbb7,6)
  B(0,.271,1.154,3.621,.638,.149,0xf3ede4,6)
  B(0,.693,3.689,4.591,1.81,.164,white,6)
  for(let i=-3;i<=3;i++)B(i*.718,.659,3.594,.139,1.854,.132,0x858785,6)
  B(0,1.543,3.549,4.744,.176,.196,white,6)
  dushuShellSeats(.036,.446,0,4)
 })
 // 停在牌匾下的浅蓝罩布电动车，前轮沿着墙面。
 at(1.93,3.222,-.129,()=>{
  parkedCycle(0,0,0,0x8fadc1,true)
  B(.443,0,.858,.412,.967,.232,0x9dbaca,6)
  for(let s of duo){
   B(.222,s*.339,.323,.526,.079,.614,0x91abbe,6)
   B(.422,s*.398,1.149,.084,.093,.157,0x3d3e42,6)
   B(.394,s*.445,1.299,.166,.134,.083,0xb5baba,6)
  }
  B(-.697,0,.749,.372,.412,.363,0x99303d,6)
 },.128)
}
function dushuPitchEntrance(){
 const [x,z]=dot(47.75,3.079)
 groundKeep(x,z,12.473,35.971,A)
 reserve(x,z,12.473,35.971,A)
 // 靠公路的边界按车道曲线收口，铺装不能探入球场或压住路边线。
 const edge=zz=>(51.641-.1485*zz+clamp((zz-1.245)/10.56,0,1)*1.17)/.98892
 const bounds=[[42.932,-9.579],[edge(-9.579),-9.579],[edge(1.245),1.245],
  [edge(11.805),11.805],[edge(20.015),20.015],[42.932,20.015]]
 fill(bounds,'#bcb6ae')
 const begin=facets.uv.length,pts=bounds.map(([a,b])=>{const [u,v]=dot(a,b);return [u,.085,v]})
 face(pts,[0,1,0],0xbab4ac,111)
 for(let i=0;i<bounds.length;i++){
  const [u,v]=bounds[i],[p,q]=bounds[(i+1)%bounds.length]
  facets.uv[begin+2*i]=u
  facets.uv[begin+2*i+1]=v
  stroke(u,v,p,q,-.073,.083,.169,0xaca59b,6,.026)
 }
 // 东门前的现浇补丁把透水砖打断，落地处接上中央看台雨棚。
 B(47.119,-5.849,.064,7.727,5.968,.047,0xaaa49e,6)
 for(let i=0;i<3;i++)B(44.511+i*2.492,-5.849,.106,.029,5.938,.013,0x8c8983,6)
 // 桌椅按现场四把一组，门北还有一排面朝南，保留中门完整通行宽度。
 for(let z of [-4.406,-7.475])dushuShellSeats(43.726,z,H,4)
 for(let x of [46.146,49.237])dushuShellSeats(x,-8.674,0,4)
 dushuVending(43.744,4.598,H)
 dushuShellSeats(44.904,4.038,H,4)
 at(43.112,-3.895,H,()=>{
  B(0,0,1.818,1.717,.094,1.381,0x646860,6)
  B(0,.063,1.873,1.615,.054,1.259,0xe2e0d0,6)
  for(let i=0;i<5;i++)B(-.046,.104,2.872-i*.171,1.215-i*.047,.02,.052,0x7e7a70,6)
 })
 at(43.128,3.63,H,()=>{
  B(0,0,2.644,1.058,.069,.65,0xecddd0,6)
  B(0,.057,2.798,.628,.051,.309,0xab4940,6)
  B(0,.091,2.876,.445,.031,.161,0xe4dbcf,6)
 })
 // 原本东门外的自行车棚挡住球员入口。南侧白灯还在出口旁。
 stroke(42.841,-9.72,49.81,-9.72,.026,.244,.226,0xa6a398,stone)
}

function dushuPitchLane(){
 const keep=seed
 // 一期 06:27–07:27。北段临球门有低水面、直驳岸和覆篱，入口前换成芦苇。
 const x=-262.034,z=-132.629,r=2.929,l=11.191
 const bank=[]
 for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  if(a*b===1)bank.push([x+a*r,z+b*(l-1.242)],[x+a*(r-.777),z+b*l])
  else bank.push([x+a*(r-.777),z+b*l],[x+a*r,z+b*(l-1.242)])
 }
 ;(current.cutouts??=[]).push(bank)
 rivers.push([x,z-l+1.794,x,z+l-1.794,r+.104])
 groundKeep(x,z,2*r+.681,2*l+.329)
 reserve(x,z,2*r+2,2*l+.747)
 fill(bank,'#5e9286')
 // 石帮、湿痕与沿水侧的土坎采用几段不同高度。水位低于两岸约一米。
 face(bank.map(([u,v])=>[u,-.971,v]),[0,1,0],0x4e7870,lake,facets,-2.6)
 for(let j=0;j<bank.length;j++){
  const [u,v]=bank[j],[a,b]=bank[(j+1)%bank.length]
  stroke(u,v,a,b,-1.192,.251,1.257,0x817b64,stone,.13)
  stroke(u,v,a,b,-1.012,.28,.286,0x4e5e47,6,.155)
  stroke(u,v,a,b,-.105,.316,.161,0x787a4a,6,.136)
 }
 hedge(x-r-.937,z-l+.185,x-r-.719,z+l+.898,1.615,1.739,0x486e3b)
 // 睡莲叶片、水边一簇芦荻和紫色零星花穗。入冬花、叶随季节隐藏。
 for(let j=0;j<(mobile?22:42);j++){
  const px=x+1.052*sin(j*1.755)-.38,pz=z-7.144+2.772*cos(j*1.29)
  B(px,pz,-.965,.331+.15*sin(j),.457+.082*cos(j*2),.045,j%2?0x6a984c:0x78974a,38,0,j*.69)
 }
 for(let j=0;j<(mobile?44:82);j++){
  const px=x+1.696*sin(j*1.637)+.29,pz=z+l-1.741+1.667*cos(j*1.323)
  const h=2.096+.54*cos(4.181*j)
  overheadBar(px,pz,-1.026,px+.327*cos(j),pz+.228*sin(2.55*j),h,.041,j%3?0x89884a:0x8e7854)
  B(px,pz,.172,.079,.102,h-.193,j%2?0x73914a:0x5d814f,38,0,.132*j)
  if(j%2===0)overheadBar(px,pz,.257,px+.658*sin(4.21*j),pz+.561*cos(3.16*j),h*.812,.068,0x78934a)
  if(!(j%3))B(px+.327*cos(j),pz+.228*sin(2.55*j),h-.097,.079,.105,.398,j%4?0xa48259:0x96689a,38)
 }
 for(let z of [-144.106]){
  hedge(-264.727,z,-259.046,z,1.552,1.49,0x4a713a)
 }
 // 道路两侧各有一列乔木。深灰窄砖人行道和树池之间是石条立缘。
 for(let [u,a,b] of [[-257.186,-148.578,-121.004],[-256.252,-90.192,-58.552]]){
  groundKeep(u,(a+b)*.5,1.362,b-a)
  B(u,(a+b)*.5,-.051,1.374,b-a,.186,0xaca8a1,stone)
  dushuBond(u,(a+b)*.5,.143,1.368,b-a,0xb5aca5,false,.827)
  const n=round((b-a)/1.674)
  for(let i=0;i<n;i++)B(u+.636,a+(i+.5)*(b-a)/n,.052,.182,(b-a)/n-.027,.117,0xbebcb8,6)
 }
 dushuHydrant(-258.182,-133.329,.161)
 // 纵列车位的门前间隔加长，对面对着黄网格的支路通向分类桶。
 parkingBays(-256.332,-130.542,5,6.433,2.432,H)
 parkingBays(-255.14,-72.906,4,6.354,2.365,H)
 roadStripe([[-251.385,-146.919],[-251.385,-112.421],[-250.228,-100.295],[-250.228,-60.321]],.145,0xd1a854,[5.12,5.63])
 yellowGrid(-249.334,-104.412,4.293,7.643)
 dushuBins(-234.107,-104.372,-H,[0x3277a7,0x3076bb,0x478ed2,0x73b547,0x79ab3f,0x75a645,0x76b647])
 B(-234.117,-104.336,-.054,1.812,7.257,.117,0xaaa397,stone)
 for(let i=0;i<3;i++)parkedCycle(-236.432-i*.992,-107.015,H+.145*i,i?0x53636e:0x9fa5a8,true)
 at(-246.44,-108.884,-H,()=>{
  B(0,0,.063,1.441,.622,1.207,0xcfcfc6,6)
  for(let i of duo){
   B(i*.337,.311,.819,.423,.067,.235,0x343838,6)
   B(i*.337,.319,.473,.228,.054,.156,i<0?0x4381b4:0x729d51,6)
  }
  B(0,0,1.236,1.572,.696,.164,0xdad9ce,6)
 })
 seed=keep
}


// 双场不是把分界线烤进低分辨率的地面底图。球网内的草带有横向排水坡，
// 每道边线、中场线和禁区线与草带共顶点。顶棚出挑，沿中央柱列向两边起坡。
function dushuPitchSurface(){
 const white=0xf3f2d8,edge=0x567943,half=42.983
 groundKeep(X,Z,86.421,70.157,A)
 const ground=(x,z,y)=>{const [u,v]=dot(x,z);return [u,y,v]}
 function plane(a,b,c,d,h,k,y=0){
  const m=(h-k)/(d-c),norm=1/sqrt(1+m*m)
  return [[ground(a,c,h+y),ground(b,c,h+y),ground(b,d,k+y),ground(a,d,k+y)],[sin(A)*m*norm,norm,cos(A)*m*norm]]
 }
 function strip(a,b,c,d,h,k,col){
  const [p,n]=plane(a,b,c,d,h,k)
  face(p,n,col,105)
 }
 function field(s){
  const off=17.788*s
  const rise=v=>.047+.057*(1-abs(v)/15.751)
  const xStops=[-half,-40.757,-39.193,-39.026,-29.521,-29.343,-.081,.081,29.343,29.521,39.026,39.193,40.757,half]
  for(let j=-7.5;j<=7.5;j++)xStops.push(j*4.795)
  xStops.sort((a,b)=>a-b)
  const zStops=[-15.751,-14.897,-14.722,-10.438,-10.264,0,10.264,10.438,14.722,14.897,15.751]
  for(let l=1;l<zStops.length;l++){
   const c=zStops[l-1],d=zStops[l],z=abs((c+d)*.5)
   for(let j=1;j<xStops.length;j++){
    const a=xStops[j-1],b=xStops[j],x=abs((a+b)*.5)
    const outline=(x>39.026||z>14.722)&&x<39.193&&z<14.897
    const goal=s>0&&x>29.343&&x<39.026&&z<10.438&&(z>10.264||x<29.521)
    const line=outline||goal||s>0&&x<.081&&z<14.722
    const turf=x>40.757?edge:round(x/4.795)%2?0x53813e:0x77a04c
    strip(a,b,c+off,d+off,rise(c),rise(d),line?white:turf)
   }
  }
  // 南场中圈。与上层草线错开，直线尽头落在禁区边框上。
  if(s>0){
   const ringPoint=(t,r)=>{
    const z=r*sin(t)
    return ground(r*cos(t),off+z,rise(z)+.018)
   }
   for(let i=0;i<56;i++){
    const a=i*TAU/56,b=(i+1)*TAU/56
    face([ringPoint(a,4.179),ringPoint(a,4.35),ringPoint(b,4.35),ringPoint(b,4.179)],[0,1,0],white,105)
   }
   face(Array.from({length:14},(_,i)=>ringPoint(i*TAU/14,.268)),[0,1,0],white,105)
  }
  // 网底和中央分道，入口前后都连续铺开。
  strip(-half,half,off+15.751*s,off+17.181*s,.047,.036,edge)
  strip(-half,half,s*1.91,s*2.037,.066,.047,edge)
 }
 for(let s of duo)field(s)
 // 每块预制板独立收边，不侵入两侧草带。
 const n=38,w=79.07/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*w
  B(x,0,-.019,w-.017,3.899,.09,i%3?0xcecbc0:0xc7c1b6,110)
  B(x+.5*w,0,-.013,.019,3.899,.078,0x989890,6)
 }
 for(let s of duo){
  B(s*41.244,0,-.024,3.438,3.567,.094,0xd1cfc7,110)
  B(0,s*1.964,-.033,2*half,.145,.131,0xaea89f,6)
  const angle=atan2(.468,2.219)
  B(0,s*1.095,3.735,hypot(2.22,.468),79.074,.147,0xf3f1eb,overheadSteel,angle,-s*H)
  B(0,s*2.211,4.146,79.106,.091,.186,0xf4f1ea,6)
  for(let i=-10;i<=10;i++)overheadBar(i*3.866,0,3.681,i*3.866,s*2.22,4.13,.124,0xbebcb6)
 }
 B(0,0,3.481,78.886,.279,.23,0xc4c2bc,6)
}

// 二期 16:45–17:05。A04 寄存柜在朝院子的一面，立面左边是七列白柜，右边是门。
// 门内的货架不属于室外场景，门口只留回凹的玻璃和侧面提示牌。
function dushuA04Parcels(x,z){
 at(x-4.426,z,0,()=>{
  const chalk=0xe7e3d9,frame=0x95928d
  B(0,.401,3.064,8.658,.741,.168,0xcfcfc8,6)
  B(0,.984,3.216,8.66,.542,.155,0xcfcfc8,6)
  B(0,1.226,3.357,8.698,.091,.136,0xf1efe9,6)
  B(-.084,.428,.011,8.253,.852,.178,0xaaa698,stone)
  B(.107,.226,.184,8.416,.414,2.989,0xdedbd0,6)
  const width=5.011
  B(-1.54,.611,.175,width,.659,2.667,frame,6)
  for(let i=0;i<7;i++){
   const u=-1.54+(i-3)*width/7
   B(u,.876,2.489,.697,.187,.387,0xeeeae2,6)
   B(u,.968,2.572,.277,.053,.246,0xd89553,6)
   for(let j=0;j<9;j++){
    const v=.191+j*.255
    B(u,.963,v,.685,.137,.245,j%3?0xe6e7e2:0xeeece6,6)
    if(!mobile)B(u+.248,1.034,v+.076,.064,.031,.053,0xb4b2ac,6)
   }
  }
  // 灯箱、玻璃窄框、红色门贴。院内原摆件和通往共用门厅的横路不动。
  B(2.679,.452,.17,2.189,.129,2.716,0x303b40,6)
  B(2.679,.549,.242,1.984,.13,2.429,0x42535a,curtain,.431)
  for(let s of duo){
   B(2.679+s*1.042,.566,.179,.091,.128,2.606,0x686669,6)
   B(2.679+s*1.163,.553,.374,.133,.112,2.133,0xaa3431,6)
   B(2.679+s*.137,.657,1.084,.046,.124,.644,0xe2dfc8,6)
  }
  B(2.679,.61,2.776,2.183,.116,.191,0x9c392c,6)
  B(1.224,.447,1.578,.578,.067,.38,0xece6d7,6)
  lettering(1.224,.492,1.766,'A04',.526,.168,0x525456)
  B(1.136,.89,.07,.371,.371,.498,0x72a54b,6)
  B(1.136,.89,.534,.416,.416,.064,0x8cba58,6)
  B(1.996,.978,3.171,1.424,.281,.111,0xffefcb,bulb,.136)
  // 内院压纹砖、井圈和门口的双向箭头。
  const [u,v]=dot(2.682,3.573)
  groundKeep(u,v,3.441,7.91,A)
  B(2.683,3.673,-.05,3.165,7.118,.135,0xb9b7ae,stone)
  B(-1.722,1.793,-.04,5.513,1.728,.124,0xbcbab2,stone)
  for(let i=0;i<6;i++)B(2.688,1.346+i*1.062,.063,3.17,.027,.029,0x868787,6)
  B(2.743,2.371,.076,.123,1.466,.033,0xbb3d4c,6)
  for(let s of duo)for(let q of duo)
   stroke(2.743,2.37+q*.736,2.743+s*.286,2.37+q*.415,.08,.109,.03,0xb23c4c,6)
  disc(1.786,4.357,.084,.489,.036,0x787671,6,10)
  disc(1.786,4.357,.112,.423,.017,0x908e85,6,10)
  ring(1.786,4.357,.123,.326,.029,.012,0x686965,6,13)
 })
}
// 二期 17:19–17:24。蓝底双语门楣紧贴 A04 北墙，不能被原楼挑檐切断。
function dushuBankCourt(x,z){
 at(x,z,PI,()=>{
  const trim=0xe3e3da,metal=0xa0a4a4
  const blue=0x216fa5,grey=0x3a505e
  B(0,.346,.086,8.849,.496,3.266,trim,6)
  B(0,.611,.191,2.663,.146,2.644,0x34444e,6)
  B(0,.704,.217,2.495,.086,2.474,grey,curtain,.166)
  B(0,.706,.027,2.85,1.106,.087,0xaaa795,stone)
  B(0,.939,.101,2.754,.679,.119,0xbdb6ac,stone)
  B(0,1.215,.197,2.759,.113,.039,0x434343,6)
  for(let s of duo){
   B(s*1.263,.774,.207,.073,.091,2.511,metal,6)
   B(s*1.383,.635,.174,.155,.421,2.633,trim,6)
   B(s*.123,.799,1.135,.046,.157,.746,0xced1ca,6)
   B(s*.615,.778,1.214,1.142,.057,.093,0x1c6590,6)
   B(s*.615,.779,1.331,1.142,.058,.036,0x81b860,6)
   for(let y of [1.068,1.855])B(s*.123,.818,y,.066,.103,.074,0x6d7073,6)
  }
  B(0,.759,.215,.057,.076,2.513,metal,6)
  B(0,.796,2.693,2.58,.156,.096,metal,6)
  B(0,.646,2.763,2.771,.307,.458,0xbebdb8,6)
  B(0,.709,2.834,2.482,.229,.327,0x667478,curtain,.1)
  B(0,.579,3.267,8.961,.596,.821,blue,6)
  B(0,.587,3.204,9.018,.604,.063,0x246185,6)
  B(0,.59,4.089,9.032,.609,.089,0x2b6183,6)
  B(0,.815,3.172,1.363,.171,.063,0xfff6e2,bulb,.142)
  lettering(-1.85,.899,3.752,'交通银行',3.283,.443,0xf4f6f2,false,true,true)
  lettering(-1.85,.897,3.418,'BANK OF COMMUNICATIONS',3.227,.146,0xe7f2eb,false,true)
  lettering(2.099,.899,3.757,'24小时自助银行',3.876,.383,0xf2f3ee,false,true)
  lettering(2.099,.897,3.413,'SELF SERVICE BANKING',3.438,.166,0xe1ecf1,false,true)
  for(let i=0;i<12;i++){
   const a=TAU*i/12
   B(-3.936+.259*sin(a),.906,3.642+.259*cos(a),.127,.049,.119,0xdde6ed,6)
  }
  B(-4.166,.906,3.678,.115,.049,.422,0xdde6ed,6)
  B(-3.872,.906,3.653,.187,.049,.111,0xdde6ed,6)
 })
}
function dushuA04Map(x,z,a){
 // 17:37、17:57，砖路边红顶灰边灯箱。图案按二期两侧楼群与文景路的轮廓缩略。
 at(x,z,a,()=>{
  B(0,0,-.079,3.836,.58,.224,0x918f87,stone)
  B(0,0,.141,3.627,.382,2.91,0x53585b,6)
  B(0,.186,.145,3.401,.093,.479,0x878a8c,6)
  B(0,.214,.622,3.227,.093,1.933,0xd9e4d4,8,.105)
  B(0,.213,2.596,3.443,.113,.419,0x863c49,6)
  lettering(0,.29,2.794,'苏州大学独墅湖校区',2.878,.222,0xf7eede)
  for(let s of duo)B(s*1.671,.18,.546,.065,.172,2.073,0xb6b7ac,6)
  for(let j=0;j<2;j++)for(let i=0;i<7;i++){
   const x=-1.389+.466*i
   B(x,.27,1.14+j*.944,.319,.037,.309,0xa4c09b,6)
   for(let t=0;t<2;t++){
    if((i+j+t)%6===0)continue
    B(x-.039,.291,1.18+j*.947+t*.138,.239,.031,.057,t?0xb9807c:0xc38e84,6)
   }
  }
  B(.271,.285,.737,.113,.041,1.692,0x84bccc,6)
  B(-.589,.289,1.774,.522,.032,.328,0x93bc7c,6)
  for(let i=-8;i<=8;i++)B(i*.179,.316,1.564+i*.024,.191,.041,.058,0xe9ece1,6)
  B(1.27,.359,1.383,.082,.042,.099,0xca4964,6)
 })
}

function dushuA04Street(){
 const keep=seed
 // 东门朝南一排树下的人行砖带。路边自行车和踏板车在同一侧朝向砖带，
 // 黄格口、银行门口和人行净宽都留出，靠树的一边另有零星的自行车。
 groundKeep(336.127,153.507,44.601,3.262)
 reserve(335.914,153.615,44.559,3.718)
 B(336.129,153.218,-.085,43.662,2.427,.211,0xa9a596,stone)
 dushuBond(336.129,153.218,.139,43.662,2.427,0xa5a384,false,.876)
 for(let i=0;i<28;i++){
  const x=315.052+1.559*i
  if(x<344||x>347.59)B(x,154.424,.01,1.525,.128,.157,0x9c988b,6)
  B(x,152.039,-.037,1.526,.145,.191,0xb3ada5,6)
 }
 // 24 小时自助银行门前两丛灌木，门槛和砖道有一道过渡。
 for(let [x,u,z] of [[316.27,318.58,155.592],[322.86,326.16,155.31],[329.29,330.48,155.595],[332.632,335.117,155.288],[337.81,342.697,154.848],[348.831,350.107,154.867]]){
  hedge(x,z,u,z,.926,1.374,0x4c713b)
 }
 for(let s of duo){
  const x=345.78+s*2.068
  B(x,154.667,.036,1.141,.478,.679,0x3f632c,pine)
  B(x,154.638,.684,.917,.56,.741,s>0?0x66853c:0x59773a,pine)
  B(x,154.612,1.4,.736,.446,.243,0x6a8543,pine)
 }
 for(let [x,z]of [[321.253,155.055],[331.524,155.121],[352.092,155.413]]){
  B(x,z,.01,1.376,1.036,.054,0x746347,6)
  for(let s of duo){
   B(x+s*.722,z,-.025,.091,1.267,.166,0xc1bdb3,6)
   B(x,z+s*.577,-.013,1.441,.103,.16,0xd5cab9,6)
  }
  tree(x,z,7.134,.26,{crown:.531,trunk:.619,lime:1.217})
 }
 for(let [a,b,n]of [[335.849,340.755,5],[349.747,356.328,5]]){
  for(let i=0;i<n;i++){
   if(mobile&&i%3===1)continue
   const x=lerp(a,b,i/(n-1))+.124*cos(i*3.87),z=150.956+.064*sin(i*4.59)-(i%4===1?.066:0)
   const col=[0x558596,0x44494f,0xdedbd0,0xa56b67,0x486b80,0x666972][(i+floor(a))%6]
   at(x,z,-H+.382+.109*cos(x*.663),()=>{
    parkedCycle(0,0,0,col,i%4!==1)
    if(i%3===0){
     B(.369,0,1.032,.457,.762,.133,tint(col,1.072),6)
     for(let s of duo)B(.306,s*.316,.53,.369,.083,.536,col,6)
    }
   },.021)
  }
  roadStripe([[a-.573,150.032],[b+.551,150.032]],.083,0xe7dfb4,null,false)
 }
 parkedCycle(353.472,157.497,.079,0x995756)
 parkedCycle(352.397,158.659,.789,0x3b5567)
 dushuA04Map(354.537,155.103,PI+.276)
 dushuCone(356.862,154.835,.064,-.023)
 dushuCone(357.559,155.074,.037,.23)
 dushuRoadside(325.357,155.078,PI)
 // 楼下接信道和前场砖路分属两种铺装。
 rect(336.128,153.231,43.413,2.47,'#a2a289')
 rect(334.142,170.345,3.43,7.126,'#bfb8af',0,.27)
 seed=keep
}

// 独墅湖二期 18:23–20:19。五六食堂南缘，从东门一侧下坡，
// 北侧为营业厅、水果店和回到南院的侧梯。超市前有一段顶上行人的连桥。
// 非现场测绘，街长、坡度和各店开间按压缩后的五六食堂占地调整。
function dushuShopLane(){
 const prev=seed
 const x0=357.671,z0=134.821,L=41.561,floorY=-4.376,r=4.161,edge=4.425
 const deckA=23.984,deckB=30.638,bridgeTop=.134,ceiling=-.489
 const sideU=12.791,sideA=20.057,sideB=23.332
 const sideX=x0-(sideA+sideB)/2,sideW=sideB-sideA
 const a=2.867,b=14.329,c=30.887
 const points=[[0,0],[a,0],[b,floorY],[c,floorY],[L,0]]
 function grade(t){
  if(t<=a)return 0
  if(t<=b)return floorY*((t-a)/(b-a))
  if(t<=c)return floorY
  return floorY*(1-clamp((t-c)/(L-c),0,1))
 }
 const west=x0-L,x1=x0-deckA,x2=x0-deckB
 const pale=0xe2e1dc,rose=0xa8716b,dark=0x535459,slate=0x69686a,gray=0xb9b6ad
 const foil=0xd3d4cf,polished=0xb6b6b5
 // 一个连续 L 形缺口，两个坡道、跨桥和侧梯的高度都从下面同一组站点生成。
 ;(current.cutouts??=[]).push([[x0,z0+edge],[west,z0+edge],[west,z0-edge],
  [x0-sideB,z0-edge],[x0-sideB,z0-sideU],[x0-sideA,z0-sideU],[x0-sideA,z0-edge],[x0,z0-edge]])
 groundKeep(x0-L*.5,z0,L+.227,2*edge+3.28)
 groundKeep(sideX,z0-(edge+sideU)*.5,sideW+.048,sideU-edge+.08)
 reserve(x0-L*.5,z0,L+.223,2*edge+4.29)
 reserve(sideX,z0-(edge+sideU)*.5,sideW+.083,sideU-edge+.094)
 rect(x0-L*.5,z0,L,edge*2,'#beb8ac')
 rect(sideX,z0-(edge+sideU)*.5,sideW,sideU-edge+.38,'#b4b1a8')
 rect((x1+x2)/2,z0,deckB-deckA,2*edge,'#d4cdbd')
 const rails=[[.477,-1.573,1.57],[2.591,-4.089,-1.819],[2.591,1.819,4.089]]
 function bollards(t,x0,x1){
  // 入口两道错开的黄黑栏杆让出折线通道。
  const n=ceil((x1-x0)/1.56)
  for(let j=0;j<=n;j++){
   const u=lerp(x0,x1,j/n)
   B(u,t,-.051,.217,.219,.127,dark,6)
   for(let i=0;i<5;i++)B(u,t,.074+i*.253,.121,.125,.255,i%2?0xf1be35:0x302f34,6)
  }
  for(let y of [.659,1.31]){
   const m=round((x1-x0)/.315),w=(x1-x0)/m
   for(let i=0;i<m;i++)B(x0+(i+.5)*w,t,y-.053,w+.002,.116,.113,i%2?0x24252b:0xe9bc34,6)
  }
 }
 function slope(x,w,t0,t1,y0,y1,col,h){
  const pitch=atan2(y1-y0,t1-t0)
  B(x,(t0+t1)*.5,(y0+y1-h-h/cos(pitch))*.5,hypot(t1-t0,y1-y0)+.009,w,h,col,overheadSteel,pitch,-H)
 }
 function ramp(t0,y0,t1,y1){
  const len=t1-t0,t=(t0+t1)*.5,y=(y0+y1)*.5
  slope(0,2*r+.095,t0,t1,y0,y1,0x999791,.253)
  // 灰色长条花岗石错缝，沿坡面使用实际斜长，坡脚熔接到平地排水道。
  dushuBond(0,t,y+.014,2*r+.006,len,0xbdb8ab,false,3.03,(y1-y0)/len)
  for(let s of duo){
   const south=s>0
   B(s*(r+.17),t,floorY-.178,.341,len,.334-floorY,t0<c&&!south?rose:pale,6)
   B(s*(r+.144),t,.139,.376,len,.107,0xd4cfc6,6)
   slope(s*(r-.035),.096,t0,t1,y0+.19,y1+.19,0x555254,.238)
   // 上口灌丛越过矮墙，内壁有几束垂枝。
   hedge(s*(r+1.107),t0+.42,s*(r+1.107),t1-.418,1.919,1.247,south?0x63893f:0x678a36)
   for(let j=0;j<len*1.1;j++){
    const v=t0+.192+.74*j
    if(v>t1-.166)break
    const drop=.214+.379*(1+cos(3.377*j+2*s))
    B(s*(r+.154),v,.212,.784,.809,.523,0x75903d,pine)
    if(v>a+2&&v<L-2)B(s*(r-.096),v,.274-drop,.213,.284+.07*(j%4),drop+.14,0x5e8035,pine)
   }
  }
 }
 function slab(){
  // 中央排水篦槽和每隔几米的集水坑，坡脚的横沟连到两面的雨水管。
  B(0,(b+c)*.5,floorY-.266,2*r+.246,c-b,.266,0xbab5ab,stone)
  for(let i=0;i<13;i++){
   const t=b+(i+.5)*(c-b)/13
   B(0,t,floorY+.006,2*r,.023,.013,0x8e8e87,6)
   for(let s of duo)for(let j=0;j<2;j++)B(s*(.821+j*1.894+(i%2)*.754),t,floorY+.005,.023,(c-b)/13,.011,0x9a9992,6)
  }
  for(let s of duo)B(s*.444,(b+c)*.5,floorY,.028,c-b,.023,slate,6)
  for(let i=0;i<5;i++){
   const t=b+.448+i*3.624
   if(!i)B(0,t,floorY,2*r,.033,.029,slate,6)
   for(let x of i?[0]:[-3.497,0,3.497]){
    B(x,t,floorY,.831,.644,.034,0x403f3d,6)
    B(x,t,floorY+.029,.046,.651,.026,0x89867d,6)
    for(let j=-3;j<=3;j++)B(x,t+j*.083,floorY+.031,.833,.038,.034,0x736b66,6)
   }
  }
 }
 function shopStairs(){
  // 实拍 18:53 右侧，坡底上北侧的楼梯，出口落在悬挑柱与露台之间。
  const n=22,st=(sideU-r)/n,rise=-floorY/n
  at(-(r+sideU)*.5,(sideA+sideB)*.5,PI,()=>{
   for(let i=0;i<n;i++){
    const u=(i+.5-n*.5)*st,y=floorY+i*rise
    B(u,0,y-.16,st+.006,sideW,.16+rise,i%2?0x9c9790:0xa19c96,stone)
    B(u-st*.5+.026,0,y+rise-.041,.058,sideW-.082,.049,0x555455,6)
   }
   for(let s of duo){
    const v=s*(sideW*.5-.047)
    B(0,v,floorY-.098,sideU-r,.201,.424-floorY,0xe6e3df,6)
    B(0,v,.292,sideU-r+.04,.26,.113,0xc0bdb7,6)
    for(let h of [.834,1.343])B(0,v,h,sideU-r,.069,.069,polished,6)
    for(let i=0;i<8;i++)B((i/7-.5)*(sideU-r-.073),v,.328,.073,.081,1.096,polished,6)
    const w=v-s*.19
    overheadBar(-(sideU-r)*.5,w,floorY+1.368,(sideU-r)*.5,w,1.359,.078,polished)
    for(let i=0;i<8;i++)B((i/7-.5)*(sideU-r-.073),w,floorY*(1-i/7),.091,.087,1.379,polished,6)
   }
  })
 }
 function overpass(){
  const mid=(deckA+deckB)*.5,len=deckB-deckA
  B(0,mid,ceiling,2*edge+.097,len,bridgeTop-ceiling,0xb8b6b1,stone,-.621)
  B(0,mid,ceiling-.058,2*r-.086,len-.077,.059,0xe7e1d5,8,.218)
  for(let s of duo){
   const t=mid+s*(len*.5-.068)
   B(0,t,bridgeTop-.045,2*edge+.205,.158,.174,0xd1cdc6,6)
   for(let j=0;j<8;j++)B((j/7-.5)*(edge*2-.2),t,bridgeTop+.045,.081,.071,1.389,polished,6)
   for(let y of [.614,1.016,1.463])B(0,t,bridgeTop+y,2*edge+.197,.073,.074,foil,6)
  }
  for(let j=0;j<3;j++){
   const t=mid+(j-1)*2.543
   B(0,t,ceiling-.092,.626,.414,.083,dark,6)
   B(0,t,ceiling-.129,.589,.377,.084,0xfff4d6,bulb,.178)
   if(j)B(0,t+.76,ceiling-.064,2*r-.33,.03,.041,0x858383,6)
  }
  // 面向东门的暗红横楣，条形板拼接处有窄缝。
  at(0,deckA,PI,()=>{
   B(0,.076,-.78,2*r,.22,.912,0x643744,6)
   for(let i=0;i<6;i++)B(0,.184,-.784+i*.155,2*r,.126,.14,0x923d53,6)
   lettering(.018,.268,-.299,'墅湖校园超市',3.718,.548,0xffdc79,false,true)
   B(2.413,.281,-.666,.31,.106,.709,0x418867,6)
   B(2.401,.279,-.037,.387,.121,.094,0xc1cd98,6)
   B(3.275,.283,-.448,1.003,.121,.162,0xe3bc51,6)
  })
 }

 function fans(){
  // 坡道两侧原有的墙绘，砖灰凹框、白字、扇骨以及窗外消火器箱。
  at(r,b-.638,-H,()=>{
   B(0,.038,floorY+.03,3.261,.106,2.956,0x9c9997,6)
   B(0,.087,floorY+2.943,3.392,.183,.141,0x716b6b,6)
   lettering(0,.101,floorY+2.331,'不忘初心 牢记使命',3.061,.349,0xba3d4a,false,false,true)
  })
  at(-r,b-1.315,H,()=>{
   const red=0xb62d41
   B(2.789,.052,-1.535,5.311,.117,.677,red,6)
   B(3.841,.059,-1.602,3.123,.067,.102,0xebc883,6)
   lettering(2.821,.137,-1.204,'让青春在党和人民最需要的地方绽放绚丽之光',5.113,.254,0xf4e2dd)
   for(let j=0;j<9;j++){
    const x=(j-4)*.146
    B(x,.134,-1.832+.059*abs(j-4),.169,.083,.907-.059*(j-4)**2,red,6)
    B(x*.641,.177,-1.961+.144*abs(j-4),.133,.083,.192,0xffdb8a,6)
   }
   if(!mobile)for(let j=0;j<7;j++){
    const x=(j-3)*.058
    B(x,.243,-1.774+.068*abs(j-3),.062,.047,.163,0xc89c64,6)
   }
   B(.047,.08,floorY+.127,.829,.191,1.608,0x553e40,6)
   for(let s of duo){
    B(.047+s*.158,.179,floorY+.228,.255,.144,.813,0xbc3228,6)
    B(.047+s*.158,.179,floorY+1.006,.087,.102,.186,0x474243,6)
   }
  })
  at(r,(b+deckA)*.5,-H,()=>{
   B(0,0,floorY-.019,deckA-b,.384,.32-floorY,pale,6)
   B(0,.216,floorY,deckA-b,.096,.191,dark,6)
   B(0,.212,-.628,deckA-b,.154,.163,0x9e9b9b,6)
   B(-3.716,.354,floorY,.764,.596,.414-floorY,0xdcdcd9,6)
   for(let j=0;j<5;j++){
    const x=-2.647+1.29*j
    const sc=[0xae5156,0x464c56,0x4f7280,0x936151,0x55757b][j]
    for(let i=0;i<7;i++){
     const y=floorY+2.11-.043*(i-3)**2
     B(x+.168*(i-3),.218,y,.173,.053,.244,sc,6)
     B(x+.112*(i-3),.217,floorY+1.084+.057*(i-3)**2,.131,.064,.138,sc,6)
     if(i>=1&&i<6)B(x+.141*(i-3),.24,floorY+1.691,.087,.046,.098+.093*cos(i*3+j),sc,6)
    }
   }
   B(3.54,.248,floorY+.076,1.716,.114,2.996,0xe1dedb,6)
   B(3.56,.364,floorY+1.211,1.339,.127,1.668,0x9c9fa1,6)
   B(4.38,.351,floorY+1.919,.657,.146,.562,0x8c3f4c,6)
   for(let s of duo)B(3.441+s*.234,.37,floorY+.085,.381,.096,.602,0x9a9b99,6)
   // 斜靠墙面的双梯和横档
   if(!mobile)for(let j=0;j<7;j++){
    B(2.825,.961-.087*j,floorY+.291+j*.301,.526,.05,.049,0x847660,6)
    for(let s of duo)B(2.825+.251*s,.961-.087*j,floorY+.053+j*.312,.056,.102,.371,0x796e5c,6)
   }
  })
 }
 function windows(x0,x1,c0,c1,text,c2,kind=0){
  // 临街面做玻璃、扶手和橱窗框，不延伸到店铺内部。
  const width=x1-x0,cx=(x0+x1)*.5,top=kind<2?.138:ceiling
  at(cx,0,0,()=>{
   B(0,0,floorY-.018,width,.391,top-floorY+.04,c0,6)
   B(0,.222,floorY,width,.122,.116,slate,6)
   const w=width-.41,rows=max(2,round(w/1.163))
   B(0,.233,floorY+.136,w,.131,2.743,0x3b4851,curtain,.19)
   for(let j=0;j<=rows;j++)B(w*(j/rows-.5),.298,floorY+.128,.098,.106,2.833,polished,6)
   for(let h of [.226,2.819])B(0,.342,floorY+h,w,.099,.098,polished,6)
   for(let s of duo){
    B(s*.132,.417,floorY+1.078,.055,.104,.867,0xe0e0d8,6)
    for(let v of [1.134,1.856])B(s*.132,.437,floorY+v,.061,.128,.059,dark,6)
   }
   B(0,.366,floorY+3.038,width,.459,.725,c1,6)
   B(0,.336,floorY+3.762,width,.406,.068,tint(c1,.68),6)
   for(let s of duo)B(s*width*.263,.425,floorY+3.002,width*.319,.149,.059,0xfff9dc,bulb,.104)
   if(text){
    const size=min(.488,(width-.363)/text.length*.968)
    lettering(kind===0?.164:0,.621,floorY+(kind===0?3.531:3.435),text,size*text.length,size,c2,false,true)
   }
   if(kind===0){
    lettering(.166,.621,floorY+3.198,'China Mobile',1.941,.163,0xe3eef7,false,true)
    B(0,.373,floorY+1.257,w,.069,.174,0x3575bc,6)
    B(0,.389,floorY+1.133,w,.051,.076,0x92b947,6)
    for(let s of duo){
     B(s*w*.309,.401,floorY+1.255,.669,.064,.12,0x91af4e,6)
     B(s*w*.351,.393,floorY+.274,.619,.047,.879,0xe1dedc,6)
     B(s*w*.351,.433,floorY+.994,.597,.037,.086,0x36a1b1,6)
     for(let j=0;j<3;j++)B(s*w*.351+(j-1)*.197,.458,floorY+.913,.188,.016,.074,[0xba6269,0xdac05c,0x6b97bb][j],6)
     B(s*w*.318,.411,floorY+1.911,.318,.039,.231,0xd7e0df,6)
     B(s*w*.203,.416,floorY+1.59,.194,.039,.405,0xe6dfcf,6)
     B(s*w*.203,.441,floorY+1.864,.165,.03,.081,0x4693ab,6)
     B(s*w*.31,.443,floorY+1.988,.233,.027,.037,0x6d809c,6)
     for(let j=0;j<5;j++)B(s*w*.351,.421,floorY+.328+j*.106,j%2?.271:.474,.039,.063,j<2?0x6aa5c4:0x2d5066,6)
    }
    for(let s of duo)for(let i=0;i<5;i++){
     const u=-width*.365+.059*(i-2)-s*.047
     B(u,.633,floorY+3.334+s*(.086+.026*i)-.047*(i-2),.111,.05,.096,0xebf0ea,6)
    }
   }
   if(kind===1)B(0,.353,floorY+1.052,w,.094,.094,0xc1cec7,6)
  })
 }
 function compressor(x,t,wall,y=0){
  at(x,t,wall,()=>{
   B(0,.413,y,1.031,.541,.874,0xd6cec3,6)
   B(-.107,.69,y+.124,.634,.064,.621,slate,condenser)
   for(let s of duo){
    B(s*.314,.41,y-.096,.091,.558,.097,0x454547,6)
    B(s*.314,.179,y-.287,.081,.125,.25,0x484747,6)
   }
  },floorY)
 }
 function fronts(){
  const divider=17.447
  at(-r,0,H,()=>{
   windows(-divider,-b,0x555556,0x277fc0,'中国移动',0xf3f2e7)
   windows(-sideA,-divider,0xe9e5df,0x6eafaa,'四季水果超市',0xf4f4e8,1)
   B(-(sideB+deckA)*.5,.02,floorY-.017,deckA-sideB,.333,-floorY+.259,pale,6)
   windows(-deckB,-deckA,0xb0a69f,0x353c4d,'',pale,2)
  })
  at(r,0,-H,()=>{
   windows(deckA,deckB,0x5c5854,0x8b313c,'',pale,2)
   // 可收放的短篷和波形垂边。
   B(deckA+1.256,.921,floorY+2.843,2.505,1.477,.103,0xae756a,6)
   for(let i=0;i<11;i++)B(deckA+.119+i*.226,1.632,floorY+2.642+(i%2)*.056,.217,.083,.243,0xba8174,6)
  })
  for(let s of duo){
   B(s*r,(c+deckB)*.5,floorY,.322,c-deckB,.224-floorY,pale,6)
   // 压顶石和金属栏杆分段止于连桥与台阶口。
   for(let [i,j] of s>0?[[b,deckA-.092]]:[[b,sideA-.074],[sideB+.083,deckA-.062]]){
    B(s*r,(i+j)*.5,.111,.556,j-i,.179,pale,6)
    const n=ceil((j-i)/1.85)
    for(let k=0;k<=n;k++)B(s*r,lerp(i,j,k/n),.279,.073,.084,1.082,polished,6)
    for(let h of [.818,1.317])B(s*r,(i+j)*.5,h,.084,j-i,.079,polished,6)
   }
  }
  for(let i=0;i<11;i++){
   const t=b+.249+.477*i
   B(-r-.156,t,.199,.822,.484,.481+.141*cos(i*6.5),0x6f933b,pine)
   if(i%3!==2)B(-r+.306,t,-.59+.174*sin(i*3.8),.174,.174+.076*(i%2),.937,0x678539,pine)
  }
  compressor(-r,sideB+.327,H,2.256)
  compressor(r,deckA+.616,-H,.244)
  compressor(-r,deckB-.654,H,1.608)
  // 18:43 东侧营业厅墙面的蓝色 5G 牌及金属竖铭牌。
  at(-r,b-.409,H,()=>{
   B(0,0,floorY+.027,.846,.39,.073-floorY,0x54565b,6)
   B(-.132,.221,-2.226,.501,.087,.543,0x3482ab,6)
   lettering(-.136,.278,-1.931,'5G',.431,.214,0xe2f3ec)
   B(-.131,.27,-2.135,.316,.037,.044,0xe4e4de,6)
   B(.299,.228,-2.881,.291,.092,1.182,0x9c9892,6)
   B(.299,.276,-1.756,.297,.044,.099,0x2868a6,6)
   for(let i=0;i<6;i++)B(.298,.291,-1.861-.158*i,.221,.036,i%3?.026:.063,0x58575b,6)
  })
  // 货箱、搬运车、临时折叠桌及门边小桶。
  at(r-1.005,deckB-.556,0,()=>{
   B(0,0,.187,.969,.848,.108,0x4b677d,6)
   for(let s of duo)for(let q of duo)B(s*.354,q*.304,0,.123,.163,.203,dark,6)
   for(let i=0;i<4;i++){
    const x=.081*(i%2)
    B(x,0,.302+.424*i,.722,.781,.409,[0x9b584b,0xb7a890,0xb4809d,0x98754f][i],6)
    B(x-.348,.083,.364+.424*i,.064,.331,.241,0xccc7b7,6)
   }
  },floorY)
  at(-r+.981,deckA+1.371,0,()=>{
   B(0,0,.859,.644,.651,.081,0x8d6e52,6)
   for(let s of duo)
    overheadBar(-.26,s*.26,.021,.26,s*.26,.85,.044,slate)
   for(let s of duo){
    overheadBar(.26,s*.26,.021,-.26,s*.26,.85,.044,slate)
    const u=.704,v=.157+s*.328
    B(u,v,.551,.446,.437,.068,0xae8561,6)
    for(let i of duo){
     B(u+i*.16,v,.016,.061,.365,.531,0x865840,6)
     B(u,v+i*.149,.196,.347,.063,.084,0x865840,6)
    }
   }
   B(.076,.744,.017,.412,.349,.433,0xdbbf47,6)
   B(.074,.742,.434,.365,.308,.053,0x777568,6)
  },floorY)
  // 19:25 画面右侧的窄柜、立管、小桌和洗手盆。
  at(-r+.923,deckB-1.995,0,()=>{
   B(0,0,.056,.731,.833,1.816,0xd6d2c9,6)
   B(.037,0,1.863,.743,.899,.102,0xb6b6b0,6)
   B(.376,0,1.285,.059,.67,.337,0x58585b,6)
   for(let v of [-.333,.331])B(.379,v,.157,.069,.065,.937,0xaba9a0,6)
   B(.381,0,.403,.063,.519,.553,0xafb3ae,6)
   B(.421,.115,1.38,.049,.131,.14,0x508e7d,6)
   for(let s of duo)B(.191,.638+s*.106,.041,.099,.099,1.269,slate,6)
   B(.191,.638,1.244,.119,.326,.114,slate,6)
   B(.241,-.788,.013,.482,.462,.362,0xd5a6a4,6)
   B(.244,-.788,.366,.423,.397,.029,0x5a6163,6)
   for(let i of duo)for(let j of duo)B(.012+i*.278,1.218+j*.219,.039,.055,.046,.903,polished,6)
   B(.012,1.218,.909,.678,.546,.071,0x85604d,6)
  },floorY)
 }

 at(x0,z0,-H,()=>{
  for(let i=1;i<points.length;i++){
   const [t0,y0]=points[i-1],[t1,y1]=points[i]
   if(y1===floorY&&y0===floorY)slab()
   else ramp(t0,y0,t1,y1)
  }
  for(let q of rails)bollards(...q)
  shopStairs()
  overpass()
  fans()
  fronts()
 })
 // 南缘砖道、绿篱和取道 A04 街口的两面蓝白标牌。保持跨桥与两头均有通道。
 const deckX=(x1+x2)*.5
 for(let [x,z,w,d] of [[337.846,144.164,40.018,1.721],[356.928,140.723,1.854,5.147],[deckX,141.273,5.83,4.042]]){
  groundKeep(x,z,w+.069,d+.076)
  B(x,z,-.08,w,d,.153,gray,stone)
  dushuBond(x,z,.092,w,d,0x9c9a87,false,.757)
 }
 seed=prev
 // 连桥与两坡共用一个剖面。同一 x,z 在上面走横桥，在下面穿过外廊。
 function sample(x,z,y,pad,eye){
  if(x<west-1||x>x0+1||z<z0-sideU-1||z>z0+edge+1)return
  const t=x0-x,u=z-z0,near=abs(u)<=edge,below=y<-.118
  const inSide=t>=sideA&&t<=sideB&&u<0&&u>=-sideU
  const gap=t>sideA+.363+pad&&t<sideB-.366-pad
  const lower=t>=0&&t<=L
  if(!lower||!near&&!inSide){
   if(eye)return y<-.058+pad?null:undefined
   return below&&abs(y)>.68?null:undefined
  }
  if(t>deckA-pad&&t<deckB+pad){
   if(eye&&y>ceiling-.192-pad&&y<bridgeTop+pad)return null
   if(!below&&t>deckA&&t<deckB)return
  }
  if(inSide&&u< -r+pad+.457){
   if(!gap)return null
   const h=floorY*(1-clamp((-u-r)/(sideU-r),0,1))
   return eye?y<h+pad?null:h:abs(h-y)>.691?null:h
  }
  const h=grade(t)
  if(eye&&y<h+pad||!eye&&abs(y-h)>.646)return null
  if(!eye||y<1.53+pad){
   let side=.118
   if(t>b-pad&&t<c+pad)side=u>0?.654:.384
   if(u>0&&t>deckA-pad-.461&&t<deckA+pad+2.562&&(!eye||y>floorY+2.613-pad))side=1.698
   if(u>0&&t>deckB-pad-1.128||u<0&&t>deckA-pad+.833&&t<deckA+pad+2.286)side=1.566
   if(u<0&&t>deckA-pad+.639&&t<deckA+pad+2.216)side=2.026
   if(u<0&&t>deckB-pad-3.115)side=1.379
   if(t>c+pad)side=.117
   if(abs(u)>r-pad-side)return null
   for(let [v,lo,hi]of rails)if(abs(t-v)<.089+pad&&u>lo-pad-.071&&u<hi+pad+.071)return null
  }
  return h
 }
 ;(current.underpasses??=[]).push({
  height:(x,z,y,r)=>sample(x,z,y,r,false),
  blocks:(x,z,y,r)=>sample(x,z,y,r,true)===null
 })
}

// 五六食堂南侧。20:17–20:45 从砖路边依次看见两件标识、低篱、红叶球、镂空圆牌。
function dushuSquarePlant(){
 const keep=seed
 const bronze=0xa53247,scarlet=0x9e273e,ivory=0xf2ddc1
 const cream=0xe7e2d9,steel=0x777878,nut=0x715844
 function fillet(u,y,r,w,d,c,ar=16){
  // 竖向镂空圆框，不拿不透明圆牌遮住后面的灌木。
  const l=r*Math.tan(PI/ar)*2+w*.24
  for(let i=0;i<ar;i++){
   const a=(i+.5)*TAU/ar
   B(u+sin(a)*r,0,y+cos(a)*r-w*.5,l,d,w,c,overheadSteel,-a)
  }
 }
 // 两根小柱支承的蓝白标志。各自角度偏向东门，不能把正面转向食堂。
 at(352.362,141.077,1.327,()=>{
  for(let s of duo){
   const white=s<0,u=s*.998,q=white?1.686:1.845
   for(let t of duo)B(u+t*.535,0,.04,.078,.093,3.448,steel,6)
   B(u,0,1.887,q,.133,2.068,cream,6)
   B(u,.073,1.942,q-.059,.067,1.953,white?0x454759:0x295c93,6)
   if(white){
    B(u,.102,1.973,q-.122,.073,1.887,0xdedfdc,6)
    for(let i=0;i<3;i++){
     const lines=['非机动车靠右行驶','禁止使用远光灯','行 人 优 先']
     lettering(u,.164,2.069+.181*i,lines[i],1.37,.171,0x393a47)
    }
    B(u,.157,2.564,q-.124,.046,.029,steel,6)
    for(let i=0;i<4;i++){
     const x=u+(i%2-.5)*.729,y=2.925+floor(i/2)*.589
     at(x,.166,0,()=>{
      fillet(0,y,.276,.047,.054,scarlet,12)
      if(i===3)lettering(0,.037,y,'20',.369,.214,0x343545)
      else{
       B(0,0,y-.085,.243,.05,.166,i===1?0x316399:0x444451,6)
       B(0,.043,y-.027,.52,.054,.053,bronze,overheadSteel,.843)
       if(i===1)B(0,.048,y-.027,.483,.056,.053,bronze,overheadSteel,-.843)
      }
     })
    }
   }else{
    lettering(u,.141,3.516,'您已进入静区',1.561,.243,cream)
    lettering(u,.136,3.159,'Zone of Quietness',1.549,.091,cream)
    lettering(u,.136,2.691,'禁止使用各种音响装置',1.597,.161,cream)
    lettering(u,.138,2.322,'No Horn',.863,.127,cream)
    B(u,.128,2.941,1.52,.036,.028,0x7092b7,6)
   }
  }
 })
 at(342.357,142.187,.134,()=>{
  B(0,0,-.061,7.619,.436,.216,0x82746b,6)
  B(0,0,.137,7.857,.627,.149,scarlet,6)
  B(-3.239,-.031,.265,1.194,.184,2.976,bronze,6)
  B(-3.41,-.092,1.044,1.315,.192,1.966,scarlet,6)
  B(-3.092,0,3.113,.832,.174,.222,bronze,6)
  B(-3.046,-.012,3.268,.523,.171,.115,bronze,6)
  B(-2.663,.071,.305,.09,.103,2.846,ivory,6)
  for(let i=0;i<12;i++)B(-2.677,.129,.393+i*.219,.101,.051,.092,scarlet,6)
  lettering(-2.995,.103,1.837,'社会主义核心价值观',2.46,.279,ivory,true)
  const star=['00100','01110','11111','01110','01010']
  for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(star[j][i]==='1')B(-3.439+i*.064,.117,3.134-j*.061,.062,.053,.064,ivory,6)
  for(let i=0;i<4;i++)B(-3.12+.053*cos(i),.113,3.191-.052*i,.046,.052,.043,ivory,6)
  const words=['富强','民主','文明','和谐','自由','平等','公正','法治','爱国','敬业','诚信','友善']
  for(let j=0;j<6;j++){
   const u=-2.048+j*1.034,y=.926+(j%2)*.889
   fillet(u,y,.634,.083,.129,bronze,18)
   if(!mobile)fillet(u,y,.514,.033,.124,scarlet,14)
   for(let i=0;i<2;i++){
    const h=y+.167-i*.327
    B(u,0,h-.139,1.157,.126,.276,bronze,6)
    lettering(u,.083,h,words[j*2+i],.721,.295,ivory)
   }
   for(let s of duo)B(u+s*.116,0,y+.279,.049,.087,.329,bronze,6)
  }
  fillet(-2.163,2.087,.421,.064,.108,scarlet)
  fillet(1.062,.685,.387,.052,.099,scarlet)
  fillet(3.024,.718,.423,.059,.113,scarlet)
 })
 // 球形落叶灌木和紫叶色带按南面的视线摆放。维护人行道净宽，断开通往南院的边沟。
 function shrub(x,z,r,h,c){
  const d=141.294<z?.063:0
  B(x,z,.046,.245,.245,h*.53,nut,6)
  for(let i=0;i<5;i++){
   const t=i*.2,w=1.776*r*sqrt(1-(2*t-.81)**2)
   const y=h*(.173+.149*i)
   B(x,z,y+d,w,w*.744,h*.209,tint(c,.838+t*.27),pine)
   B(x-.087,z+.04,y+.028+d,w*.789,w*.903,h*.151,tint(c,.799+t*.264),pine)
  }
 }
 dushuBerm(342.136,141.036,15.774,4.224,.19,0x8fb354)
 dushuBerm(321.837,141.31,8.078,4.398,.17,0x8aa64a)
 for(let [x,xs,z,w,h,color] of [
  [318.498,326.136,142.304,1.721,1.312,0x687a35],
  [318.726,325.427,140.517,1.862,1.13,0x66843a],
  [334.682,336.277,141.524,2.701,1.228,0x899843],
  [348.145,355.361,142.399,1.401,1.193,0x6c803a],
  [351.066,355.202,140.189,1.703,.952,0x7a9143],
  [336.668,349.438,140.064,1.451,1.482,0x6f4254],
  [337.158,341.572,140.919,1.228,1.118,0x754357]
 ])hedge(x,z,xs,z,w,h,color)
 for(let [x,z,r,h,c] of [
  [336.938,140.277,1.542,3.989,0x426133],[338.824,140.23,1.339,3.077,0x547533],
  [341.925,140.337,1.483,3.427,0x587735],[343.882,140.585,1.234,2.344,0x668342],
  [345.591,140.42,1.313,2.675,0x638341],[347.042,140.353,1.612,3.912,0x536c35],
  [350.461,140.75,1.207,2.317,0x638147],[354.916,140.601,1.142,2.299,0x668c47]
 ])shrub(x,z,r,h,c)
 for(let [x,xs] of [[318.436,326.156],[334.55,337.719],[347.416,355.693]]){
  const length=xs-x,n=ceil(length/1.244)
  for(let i=0;i<n;i++)B(x+(i+.5)*length/n,143.281,.009,length/n-.042,.093,.146,0xbeb8a6,6)
 }
 dushuRoadside(348.511,143.016,.03)
 for(let x of [319.113,343.096,354.051])dushuGrate(x,145.631,.092,1.192)
 // 20:57 从南院向对面看到的深灰车和白车，车头朝东门。保留路口与银行前的黄格。
 for(let [x,z,c,suv] of [[318.022,150.883,0xe3e2dc,false],[324.153,150.883,0xe6e4e2,false],[332.008,150.883,0x414451,true]])dushuParked(x,z,-.006,c,suv)
 seed=keep
}


// 南院 20:53–21:25。灰色整板间隔较深的伸缩带，伸缩带从路边连续走到主楼柱廊。
// 连桥面和楼下院坪都留出开口，不交叉倒灌地下通道。
function dushu56Front(){
 const gray=0xbdb9ae,trim=0x979692,rail=0xb6b3aa
 const x0=357.671,z0=134.821,edge=4.425
 const north=z0-edge,south=z0+edge
 function pave(a,b,u,v,color=gray){
  const x=(a+u)/2,z=(b+v)/2,w=u-a,d=v-b
  groundKeep(x,z,w+.024,d+.025)
  B(x,z,-.068,w,d,.181,color,stone,-.872)
  rect(x,z,w,d,'#c5bfb3')
 }
 pave(318.11,119.089,342.352,122.03)
 pave(318.11,122.03,334.339,north)
 pave(337.614,122.03,342.352,north)
 pave(314.149,118.796,318.11,124.691,0xbcb7ae)
 pave(328.131,118.442,334.376,119.089,0xb7b5ac)
 for(let z of [121.006,125.581,130.15]){
  for(let [a,b] of z<122?[[318.118,342.344]]:[[318.118,334.339],[337.612,342.344]])B((a+b)/2,z,.093,b-a,.18,.038,trim,6)
 }
 for(let x of [319.218,323.785,328.385,332.974,341.803]){
  B(x,(north+119.123)/2,.09,.168,north-119.123,.039,trim,6)
  if(x>327&&x<334){
   B(x,z0,.112,.168,edge*2,.038,trim,6)
   B(x,(south+143.299)/2,.069,.169,143.299-south,.034,trim,6)
  }
 }
 for(let z of [134.723,139.157])B(330.362,z,.115,6.512,.163,.034,trim,6)
 for(let z of [120.941,122.437,123.933,125.429]){
  at(341.928,z,-H,()=>{
   B(0,0,.134,1.422,.254,1.366,0x6a6e62,6)
   B(0,.127,.273,1.348,.121,1.147,0xe0e3cd,6)
   B(0,.173,1.251,1.337,.074,.17,0x44976d,6)
   B(0,.178,.272,1.337,.086,.122,0x379264,6)
   for(let j=0;j<3;j++)B(.211,.184,.916+j*.099,.686,.081,.054,0x568775,6)
   B(-.378,.182,.546,.368,.084,.468,0x89b27b,6)
   B(.264,.192,.568,.547,.077,.182,0xd0ad6c,6)
  })
 }
 for(let [x,z] of [[333.6,123.31],[333.6,119.72]]){
  B(x,z+.505,1.183,.748,.063,1.224,0x3d94b0,6)
  for(let j=0;j<4;j++)B(x,z+.539,2.203-j*.147,.531-(j%2)*.098,.028,.059,0xc7e1dd,6)
  B(x-.164,z+.546,1.273,.123,.043,.166,0xe4e9e7,6)
 }
 // 玻璃楼梯间旁的几辆自行车与电动车。
 for(let i=0;i<3;i++)at(324.861+i*1.271,120.493,H-.116*i,()=>{
  parkedCycle(0,0,0,[0x6c98a6,0x193e52,0xbb5244][i],i!==1)
 },.142)
 // 实拍阶角的黄绿防滑提示条，在第一跑的若干个竖面上，远景不渲染小字。
 at(336,110,-H,()=>{
  const step=(10.923-5.093)/13
  for(let i=0;i<13;i+=3){
   const z=10.923-i*step,h=(i+1)*2.391/13
   B(6.162,z+.023,h-.14,1.828,.03,.106,0xdbb737,6)
   B(7.343,z+.023,h-.139,.553,.031,.109,0x628348,6)
   if(!mobile)for(let k=0;k<6;k++)B(5.531+k*.185,z+.043,h-.114,.106,.024,.042,0x8d6343,6)
  }
 })
}

// 一期 04:39–05:53。小白琴房，竖双开格窗、六块门板、侧灯、短红门牌，
// 两向斜屋脊和底下透气白木斜格随每一座房子朝向，不贴全景照片。
function dushuPianoHut(idx,slate){
 const chalk=0xf2f0e8,dark=0x716c63,ivory=0xe2e1d9
 function skirt(x,z,a,w,count){
  at(x,z,a,()=>{
   const h=.255,dx=w/count
   B(0,0,.013,w,.078,.293,dark,6)
   for(let i=0;i<count;i++){
    const u=(i-count*.5)*dx
    overheadBar(u,.042,.03,u+dx,.042,.03+h,.043,chalk)
    overheadBar(u,.046,.03+h,u+dx,.046,.03,.044,chalk)
   }
   B(0,.052,.277,w,.058,.061,chalk,6)
  })
 }
 skirt(-1.027,1.773,0,2.731,9)
 skirt(2.05,1.773,0,.676,2)
 if(!mobile)for(let s of duo)skirt(s*2.393,0,s*H,3.506,11)
 // 两坡均为有厚度的木基层，屋面按层叠瓦的宽带缓升。白色封檐沿屋角包边。
 function gable(x,z,a,w,d,b,y,n,bar){
  at(x,z,a,()=>{
   const run=d*.5,pitch=atan2(y-b,run),len=hypot(run,y-b),th=.117
   for(let s of duo){
    const dz=s*run/n
    for(let j=0;j<n;j++){
     const h=lerp(y,b,(j+.5)/n)
     B(0,(j+.5)*dz,h-th*.5*(1+1/cos(pitch)),len/n+.016,w,th,tint(slate,1+.021*((idx+3*j)%4)),overheadSteel,pitch,H*s)
    }
    for(let k of bar?duo:[1])overheadBar(k*w*.5,s*run,b-.049,k*w*.5,0,y-.029,.127,chalk)
    B(0,s*(run-.031),b-.163,w+.053,.089,.126,chalk,6)
   }
   B(0,0,y-.038,w+.109,.17,.078,tint(slate,1.087),roof)
  })
 }
 gable(0,0,0,5.437,4.263,3.187,4.374,5,true)
 gable(1.012,1.847,-H,1.572,2.252,3.209,3.931,3,false)
 // 屋脊下的三角山墙贴住斜檐底边，避免原台阶式木墙透出天空。
 function pediment(x,z,a,w,b,h){
  at(x,z,a,()=>{
   const start=facets.p.length/3
   for(let [u,y] of [[-w/2,b],[w/2,b],[0,h]]){
    const [px,pz]=dot(u,0)
    facets.p.push(px,y+Y,pz)
    facets.n.push(sin(A),0,cos(A))
    facets.uv.push(u,y)
    facets.c.push(...rgb(0xeaece5),42)
    facets.code.push(part,0)
   }
   facets.i.push(start,start+1,start+2)
  })
 }
 for(let s of duo)pediment(s*2.706,0,s*H,4.227,3.081,4.329)
 pediment(1.012,2.602,0,2.249,3.094,3.899)
 // 窗格之间细框压住四层横档。白门六块浅浮雕板在中央偏左，右边留出把手。
 for(let s of duo){
  B(-.829+s*.311,2.021,1.221,.028,.056,1.513,0xc0c3be,6)
  for(let [y,h] of [[.531,.494],[1.158,.837],[2.124,.517]]){
   const x=1.034+s*.219
   B(x,1.959,y,.334,.032,h,0xc7c8bf,6)
   B(x+.019,1.979,y+.03,.307,.032,h-.035,0xe9e7e2,6)
  }
 }
 B(1.429,2.039,1.368,.146,.064,.052,0x8a8b85,6)
 B(.224,1.82,1.891,.354,.086,.094,0x8c3435,6)
 if(!mobile)B(.227,1.868,1.922,.241,.028,.016,0xddc6aa,6)
 if(idx===17||idx===22){
  // 05:13 与 05:49 可见墙根蓝桶。
  B(2.844,-.219,.073,.672,.609,.975,0x3676ae,6)
  B(2.839,-.237,1.032,.724,.738,.108,0x2a405b,6)
  B(2.632,-.244,1.121,.213,.492,.127,0x303b48,6)
  for(let t of duo)B(2.686,-.207+t*.267,.016,.16,.081,.178,0x2f3b49,6)
 }
}


function dushuMusicElbow(){
 const phi=atan2(.179,1),r=13.816,x=-60-r,z=32.74+r*(.179-hypot(1,.179)),pts=[]
 for(let i=0;i<=11;i++){
  const t=(H-phi)*i/11
  pts.push([x+r*cos(t),z+r*sin(t)])
 }
 return {x,z,r,pts,phi}
}
function dushuPianoLane(){
 const keep=seed
 const {x,z,r,phi,pts}=dushuMusicElbow(),[ex,ez]=pts[pts.length-1]
 const stX=-154.642,stZ=22-.179*stX,L=hypot(ex-stX,ez-stZ)
 const curb=0xb3b0a4,pavers=0xafa99a
 // 音乐学院一侧的铺砖道，在临文景路的弯道前从黄绿植被边绕过。
 // 调整弧形人行面间的接缝，砖缝按平面弧长延续，过渡带只留窄的缘石。
 const w=2.356,low=r-5.656,high=low+w,mid=low+w*.5
 for(let i=0;i<22;i++){
  const u0=(H-phi)*i/22,u1=(H-phi)*(i+1)/22
  const point=(t,R,h)=>[x+R*cos(t),h,z+R*sin(t)]
  const n=(u0+u1)*.5
  landQuad(point(u0,low,.137),point(u1,low,.137),point(u1,high,.137),point(u0,high,.137),[0,1,0],pavers,111,0,mid*(u1-u0)/.794,w/.794)
  const j=facets.uv.length-8
  for(let k=0;k<4;k++)facets.uv[j+2*k]+=mid*u0/.794
  for(let q of [low,high]){
   const d=q===low?-.043:.043
   B(x+(q+d)*cos(n),z+(q+d)*sin(n),-.041,2*q*Math.tan((u1-u0)/2)-.009,.115,.212,curb,6,0,H-n)
  }
  groundKeep(x+mid*cos(n),z+mid*sin(n),1.28,w+.44,H-n)
 }
 function walkway(x,z,len,a,w,col){
  groundKeep(x,z,len+.11,w+.397,a)
  reserve(x,z,len+.16,w+.192,a)
  at(x,z,a,()=>{
   B(0,0,-.059,len,w,.183,curb,stone)
   dushuBond(0,0,.138,len,w,col,false,.794)
   const n=round(len/1.475)
   for(let j=0;j<n;j++){
    const u=(j+.5)*len/n-len*.5
    B(u,w*.5-.011,-.042,len/n-.025,.134,.219,curb,6)
    if(!(j%2))B(u+.075,-w*.5,-.031,len/n+.089,.077,.175,0xb1ae9d,6)
   }
  })
 }
 walkway(x+mid,(z-36.671)*.5,z+36.671,H,w,0xb0aa9e)
 const mx=stX+cos(phi)*L*.5-(r-mid)*sin(phi),mz=stZ-sin(phi)*L*.5-(r-mid)*cos(phi)
 walkway(mx,mz,L,phi,w,pavers)
 // 地面是沥青接混凝土。现场四个花岗岩防车墩，其中两只加竖向铁笼。
 function block(u,cage){
  const gray=0xb2b0aa,bar=0x6a6b65
  B(0,u,.046,.608,.603,.104,gray,stone)
  B(0,u,.14,.724,.719,.281,gray,stone)
  B(0,u,.409,.634,.632,.109,0xc3c0b5,stone)
  if(cage){
   for(let h of [.169,.595,.844])ring(0,u,h,.424,.043,.049,bar,6,14)
   for(let i=0;i<12;i++){
    const a=TAU*i/12
    B(.408*cos(a),u+.408*sin(a),.084,.038,.041,.789,bar,6)
   }
  }
 }
 const lineX=-102.185,lineZ=22-.179*lineX
 at(lineX,lineZ,phi,()=>{
  block(-2.529,true);block(-1.466,false);block(1.496,true);block(2.554,false)
 })
 // 斜路的中心道线很短，连续的人行道在北侧，南侧是细窄的树篱与护岸水沟。
 roadStripe([[-151.092,22+.179*151.092],[-105.183,22+.179*105.183]],.111,0xc19c53,[3.684,5.71])
 at(stX,stZ,phi,()=>{
  for(let u of [9.628,30.641,53.984,77.356])dushuRoadside(u,-3.536,.023)
  for(let u of [10.207,34.209,57.436,73.656])dushuGrate(u,-2.701,.109,1.104)
  for(let [a,b]of [[13.628,30.623],[31.226,59.881],[60.409,L-1.182]])hedge(a,3.91,b,3.91,.973,.821,0x55732e)
  for(let j=0;j<8;j++){
   const u=14.79+j*9.17
   tree(u,3.881,7.617+1.39*sin(j*2.77),.185+j*.041,{trunk:.742,crown:.723})
  }
  for(let j=0;j<9;j++){
   const u=1.014+j*9.767
   if(u>27&&u<57)continue
   tree(u,-7.042,9.593+.837*sin(j*3.294),.45,{crown:.89,trunk:.832})
  }
  for(let i=0;i<3;i++){
   const u=L-3.674-8.571*i
   hedge(u,-6.716,u-6.282,-6.716,1.866,.757,0x6f9b44)
   bush(u-4.512,-7.639,1.672,0x5c7f3a)
  }
 })
 // 02:55、03:25 路北有蓝白灯，弯道两边是树荫与一层矮篱。
 for(let u of [-32.093,-13.454,6.732,18.052])dushuRoadside(-63.806,u,H)
 for(let [a,b] of [[-33.795,-19.971],[-17.336,-5.113],[.517,17.488]]){
  hedge(-66.916,a,-66.916,b,1.447,.862,0x64933e)
 }
 hedge(-55.715,-8.339,-55.715,16.824,1.062,.992,0x647d39)
 for(let i=0;i<5;i++){
  const t=.029+(H-phi)*(.234*i)
  const u=x+(r+4.441)*cos(t),v=z+(r+4.441)*sin(t)
  bush(u,v,1.058+.357*sin(4*i),0x799845)
  if(i===1||i===3)tree(u,v,8.613+.665*i,.211,{trunk:.79,crown:.662})
 }
 // 04:35–05:53 琴房林缘的步道在树干东侧。白色石板路终止于铺砖道内边。
 walkway(-163.863,-2.559,89.379,H,2.414,0x9ea198)
 for(let z of [40.469,19.516,-2.509,-24.666,-46.303])at(-162.986,z,H,()=>dushuRoadside(0,0),.134)
 for(let z of [31.827,12.232,-9.187,-31.64])dushuGrate(-161.923,z,.109,.997,H)
 for(let z of [-41.713,-34.515,-15.939,7.109,22.245]){
  const x=-166.671
  B(x,z,.476,.672,2.628,.154,0x9c9c99,stone)
  for(let s of duo)B(x,z+s*1.103,-.047,.491,.339,.539,0x838784,stone)
 }
 roadStripe([[-158.973,42.704],[-158.973,-49.883]],.104,0xd0ab5a,[2.391,8.524])
 seed=keep
}

// 04:11–04:28 文景路过街。南门和北门面向相反，车行道在中心以西，
// 靠东留出校内外两段人行通道，按道闸升起、伸缩门收起的日常开放状态表示。
function dushuFirstGate(north){
 const s=north?1:-1,steel=0x464c51,pale=0xdcdfdd
 // 两侧浅砖沿斜交路缘收口，避免在拦车石下面露出细碎的草条。
 const depth=north?6.247:6.443
 for(let sign of duo){
  const left=sign<0?-11.5:3.17,right=sign<0?-3.17:11.5
  const edge=u=>depth+.189*u
  const pt=(u,v,h=.079)=>{const [x,z]=dot(u,v);return [x,h,z]}
  const a=pt(left,.434),b=pt(left,edge(left)),c=pt(right,edge(right)),d=pt(right,.434)
  landQuad(a,b,c,d,[0,1,0],0xc6b6a1,111,0,edge(left),right-left)
  for(let [e,f,n] of [[b,c,[sin(A-.187),0,cos(A-.187)]],[d,c,[cos(A),0,-sin(A)]],[b,a,[-cos(A),0,sin(A)]]])
   landQuad(e,f,[f[0],-.041,f[2]],[e[0],-.041,e[2]],n,0xa29a90,6)
 }
 // 门机带轮、读卡屏和对向绿灯保留红白反光贴。收起时轮子的间距较密。
 for(let [from,to] of [[s*(north?4.332:4.006),s*2.472],[-s*5.271,-s*3.982]]){
  const n=ceil(abs(to-from)/.537)
  for(let i=0;i<=n;i++){
   const u=lerp(from,to,i/n)
   B(u,.043,1.661,.096,.293,.042,pale,6)
   if(i===n)continue
   for(let v of duo){
    B(u,.042+.131*v,.112,.061,.125,.161,0x6c726e,6)
    B(u,.042+.159*v,.02,.154,.09,.128,0x24333c,6)
   }
  }
  B(to,-.226,.081,.352,.071,1.566,0x314449,6)
  B(to,-.287,1.356,.289,.072,.246,0x33766e,6)
  B(to,-.335,1.492,.202,.034,.049,0x80fbde,bulb,.116)
 }
 const bx=-s*3.337
 B(bx,-1.409,.022,.427,.389,1.209,steel,6)
 B(bx,-1.412,1.229,.461,.425,.296,pale,6)
 for(let j=0;j<8;j++)B(bx,-1.309,1.501+j*.393,.125,.093,.395,j%2?0xf2f1d5:0xc14a38,6)
 B(bx+.063,-1.314,1.533,.031,.114,3.091,0x76eeb3,bulb,.143)
 B(bx,-1.644,1.151,.618,.131,.402,0x274049,6)
 for(let j=0;j<2;j++)B(bx,-1.728,1.214+j*.164,.385-j*.111,.05,.069,0x82ded8,bulb,.143)
 // 白底蓝反光栏与黑橡胶落脚。避开斑马线延伸方向，也不跨越伸缩门。
 const xx=-s*4.793
 for(let j=0;j<=3;j++){
  const v=.671+j*.871
  B(xx,v,.018,.451,.313,.092,0x3b4143,6)
  B(xx,v,.106,.093,.12,1.087,pale,6)
  B(xx,v,1.189,.163,.168,.065,0xecefe9,6)
  B(xx,v-.066,.858,.069,.032,.159,0xd2753b,6)
 }
 for(let y of [.318,1.062])B(xx,1.977,y,.081,2.608,.089,pale,6)
 for(let j=0;j<12;j++){
  const v=.738+.219*j
  B(xx,v,.398,.062,.061,.678,pale,6)
  B(xx,v,.373,.075,.074,.228,0x4e7591,6)
 }
 // 红白过闸机边缘，额外的立式车牌识别机在机动车一侧。
 const pos=s*3.06
 B(pos,-1.285,.024,.508,.474,.191,0x93918b,stone)
 B(pos,-1.282,.202,.166,.222,1.992,0x40494e,6)
 B(pos,-1.328,2.173,.369,.462,.246,0x303842,6)
 B(pos,-1.341,2.391,.407,.537,.039,pale,6)
 B(pos,-1.586,2.209,.266,.081,.136,0x22303a,6)
 B(pos,-1.615,2.232,.132,.046,.11,0x538ca2,6)
 if(!north){
  // 车行道两侧在 04:22 能看到立杆、短挑臂与黑色信号灯头。
  for(let q of duo){
   const x=q>0?-137.412:-166.074,z=42-.179*x+9.543*q
   // 本函数在南门坐标系中调用，先把文景路两端的世界坐标变回门内坐标。
   const u=(x-X)*cos(A)-(z-Z)*sin(A),v=(x-X)*sin(A)+(z-Z)*cos(A)
   at(u,v,(q<0?PI:0)+.177-A,()=>{
    B(0,0,.009,.475,.501,.277,0x817f7d,stone)
    B(0,0,.213,.222,.221,6.883,0xb5bfbe,6)
    B(0,-3.336,6.918,.174,6.973,.176,0xb7c5c3,6)
    overheadBar(0,0,5.077,0,-2.633,6.993,.143,0xb4bcb9)
    B(0,-6.512,6.522,.184,.214,.456,steel,6)
    B(0,-6.512,6.083,.343,1.523,.538,0x242c2d,6)
    for(let j=0;j<3;j++){
     const v=-6.512+(j-1)*.462
     B(-.229,v,6.522,.357,.427,.058,0x293535,6)
     B(-.192,v,6.181,.093,.309,.311,[0x683b3b,0x7a6036,0x51d598][j],bulb,j===2?.177:.024)
     B(-.211,v,6.222,.094,.342,.226,[0x693d3a,0x7b6039,0x59df9b][j],bulb,j===2?.182:.023)
    }
   })
  }
 }
}

// 05:53–06:01。车棚南端与音乐广场之间是错缝小砖广口，
// 两车背朝琴房，右侧有蓝 P 牌。进院石墩在车位内侧，切勿横跨学校道路。
function dushuArtApron(){
 const keep=seed
 const stoneD=0x9a998f,pebble=0xb3aea5
 function patch(x,z,w,d,top,c,k){
  groundKeep(x,z,w+.16,d+.19)
  reserve(x,z,w+.08,d+.11)
  B(x,z,-.038,w,d,top+.027,c,6)
  if(!k)dushuBond(x,z,top,w,d,c,false,.793)
  else B(x,z,top-.038,w,d,.038,c,12,k)
 }
 // 西面车道接校内道路，过了挡车石再换成方大砖，两边嵌入灰色分格窄带。
 patch(-151.845,.447,7.958,10.645,.087,stoneD)
 patch(-143.089,-.692,9.554,7.327,.083,0xb8b4a7,-.867)
 patch(-132.532,-2.186,11.56,3.429,.094,0xd4cfc2,-.892)
 for(let s of duo)B(-143.089,-.692+3.541*s,.056,9.556,.172,.041,0x7a7874,6)
 for(let i=0;i<3;i++){
  const x=-155.538+i*1.953
  B(x,-4.947,.016,1.92,.171,.154,pebble,stone)
 }
 for(let z of [-3.745,-2.412,.574,1.916]){
  B(-143.77,z,.075,.507,.567,.126,stoneD,stone)
  B(-143.77,z,.184,.634,.65,.337,0xc8c6bd,stone)
  B(-143.77,z,.519,.546,.584,.128,0xd1cfc6,stone)
 }
 for(let z of [-1.867,3.727]){
  B(-152.729,z,.063,.986,.998,.037,0xbbbaad,6)
  B(-152.729,z,.095,.896,.897,.019,0xc9c5b9,stone)
 }
 const blue=0x275c99
 at(-149.219,9.226,-H,()=>{
  B(0,0,.013,.558,.578,.096,stoneD,stone)
  B(0,0,.091,.123,.136,3.47,0xb0bdc4,6)
  B(0,.124,2.298,.993,.134,1.317,0xeeeae3,6)
  B(0,.188,2.346,.912,.071,1.215,blue,6)
  const ink=0xe7edeb
  B(-.187,.236,2.581,.104,.036,.797,ink,6)
  for(let y of [2.904,3.295])B(.017,.234,y,.327,.034,.091,ink,6)
  B(.174,.233,2.963,.098,.036,.349,ink,6)
  B(-.007,.231,2.47,.593,.031,.052,0xc5ddde,6)
 })
 dushuHydrant(-155.477,-6.272,-H)
 // 车棚前的一小段绿地，树干在棚檐以内的后侧，避免穿透雨篷。
 for(let [x,z]of [[-149.468,-26.239],[-149.801,-19.356],[-149.512,-12.737],[-148.551,-5.827]]){
  const c=0x9f9a90
  B(x,z,.001,2.546,2.456,.092,0x756858,6)
  for(let s of duo){
   B(x+1.283*s,z,.011,.114,2.563,.163,c,stone)
   B(x,z+1.246*s,.008,2.448,.138,.159,c,stone)
  }
  for(let j=0;j<4;j++)bush(x+(j%2?-.731:.743),z+(j>1?-.734:.639),.763+.084*cos(x+j),0x607d3b)
 }
 hedge(-140.618,4.26,-140.618,14.436,.988,.696,0x556d37)
 for(let i=0;i<7;i++)bush(-140.637+.112*sin(i),5.467+i*1.31,1.174+.298*sin(i),i<3?0x815047:0x51713b)
 // 粉红色展讯条幅挂在广场尽头，未辨清的文字仅表示色块。
 at(-113.647,-3.272,-H-.263,()=>{
  const ink=0xf5d9d7
  for(let u of duo){
   B(u*2.669,0,.073,.378,.861,.162,stoneD,stone)
   B(u*2.669,0,.157,.097,.132,2.366,0x787978,6)
  }
  B(0,.086,.241,5.448,.092,2.293,0xad2463,6)
  B(0,.146,2.443,5.463,.051,.064,0xda577e,6)
  B(0,.151,.274,5.429,.051,.111,0x90264b,6)
  for(let i=0;i<10;i++)B(-1.782+.404*i,.149,1.817+i*.012,.288,.063,.229,ink,6)
  for(let i=0;i<5;i++)B(-1.082+.524*i,.151,.965,.392,.061,.121,0xe19c91,6)
 })
 seed=keep
}

// 二期 35:57–36:27 和 37:15–37:27。药学院两扇门之间只补楼外的细节。
// 一整列白色双弧雨篷沿南翼排开。曲线从中柱上抬，到两翼边缘收平，
// 沿用原图入口和南侧的大树位置。电动车的车头朝里，行人走棚外砖道。
function dushuPharmaTerrace(){
 const keep=seed,sky=0x768782,grey=0xa6a59f,pale=0xe7e7db,steel=0x929b9d
 const colors=[0x35556e,0x6f3335,0x222e3a,0x519194,0x5e777b,0xb44b42,0x485c73,0x72aba6,0x353536]
 function hard(x,z,w,d,h,c,step=.847){
  groundKeep(x,z,w+.213,d+.316)
  reserve(x,z,w+.176,d+.154)
  B(x,z,-.057,w,d,h+.046,c,6)
  dushuBond(x,z,h,w,d,c,false,step)
 }
 // 36:17 蝶形钢梁上下边不平行，翼梢有银色收边和一道卷口。
 function canopy(x,z,len){
  const n=mobile?5:9,half=2.452,spans=6
  const height=t=>3.319+.301*sin(t*H)+.094*t
  at(x,z,0,()=>{
   cover(0,0,len,4.936,0,.318)
   B(0,0,3.035,len,.371,.266,pale,6)
   B(0,0,3.239,len,.213,.106,steel,6)
   for(let s of duo){
    for(let j=0;j<n;j++){
     const t0=j/n,t1=(j+1)/n,y0=height(t0),y1=height(t1)
     const h=(y0+y1)*.5,dz=half/n,pitch=atan2(y1-y0,dz),dm=.088+half*(t1+t0)*.5
     const r=hypot(y1-y0,dz)
     // 双面厚度与曲线斜率匹配，中脊不穿过挑梁。
     B(0,s*dm,h-.094*(1+1/cos(pitch))*.5,r+.011,len,.094,0xece8d9,overheadSteel,-s*pitch,H)
     for(let u of duo)B(u*(len*.5+.041),s*dm,h-.149,r+.021,.132,.165,0xc2c9c8,overheadSteel,-s*pitch,H)
    }
    B(0,s*(half+.069),height(1)-.189,len+.152,.107,.176,steel,6)
    B(0,s*(half+.11),height(1)-.021,len+.172,.079,.061,0xdde0de,6)
   }
   for(let i=0;i<=spans;i++){
    const u=(i/spans-.5)*(len-.631)
    B(u,0,.071,.433,.598,.234,grey,stone)
    B(u,0,.284,.258,.339,2.804,pale,6)
    B(u,0,2.703,.321,.374,.388,0xdaddd8,6)
    for(let s of duo){
     B(u,s*.207,.759,.174,.096,.579,0xcbd0cf,6)
     B(u,s*.274,1.074,.117,.065,.126,0x496b70,6)
     overheadBar(u,s*.088,2.416,u,s*.734,3.247,.168,pale)
     for(let j=0;j<4;j++){
      const a=j/4,b=(j+1)/4
      overheadBar(u,(.081+a*half)*s,height(a)-.176,u,(.081+b*half)*s,height(b)-.176,.152,0xd9ddda)
     }
    }
    if(i===spans){
     B(u+.151,0,.618,.069,.144,.163,0x5c6270,6)
     for(let j=0;j<2;j++)B(u+.149,-.136+j*.272,2.758,.046,.047,.058,0x6b747a,6)
    }
   }
   for(let i=0;i<3;i++){
    const u=(i-1)*(len/3)
    B(u,-.275,3.071,2.097,.147,.086,0xfff9d8,bulb,.186)
    const [x1,z1]=dot(u,-.275)
    lamps.push([x1,3.126,z1,2.311])
   }
   for(let s of duo){
    for(let j=0;j<=27;j++){
     const u=(j-13.5)*(len-.608)/27
     B(u,s*1.442,.102,.048,2.316,.017,0xeee8d9,6)
    }
    B(0,s*2.584,.098,len-.574,.069,.025,0xe8e5db,6)
   }
   for(let i=0;i<27;i++)for(let s of duo){
    if((s>0?[1,8,11,14,21,25]:[0,3,9,15,16,20,24]).includes(i)||mobile&&i%3===1)continue
    const u=(i-13)*(len-.608)/27,v=s*(1.412+.052*sin(i*3.468+s))
    const a=s*H+.096*sin(i*3.593+s*2),color=colors[(i*5+3*s+27)%9]
    const moto=(i+(s+1))%4!==2
    at(u,v,a,()=>{
     parkedCycle(0,0,0,color,moto)
     if(i%5===3&&moto){
      // 前框和一片挡风被，只有少数车有。
      B(.702,0,.893,.363,.536,.216,0x364044,6)
      B(.649,0,1.071,.376,.569,.052,0x75817e,6)
      B(.289,0,.781,.132,.618,.334,color,6)
     }
    },.123)
   }
  })
 }
 function cycle(x,z,a,i,hood=false){
  at(x,z,a,()=>{
   const c=colors[i%colors.length],coat=i%2?0xc28c9c:0x68b1cd
   parkedCycle(0,0,0,c,i%6!==0)
   if(hood){
    B(.263,0,.691,.207,.693,.465,coat,6)
    B(.181,0,.509,.145,.627,.282,tint(coat,.94),6)
    B(.287,0,1.138,.398,.724,.072,tint(coat,1.089),6)
    for(let s of duo){
     B(.081,.249*s,.836,.514,.212,.268,tint(coat,.91),6)
     B(.113,.251*s,1.077,.418,.204,.042,tint(coat,1.18),6)
    }
    if(!mobile)for(let j=0;j<3;j++)B(.385,.162*(j-1),.826+.146*(j%2),.028,.092,.085,tint(coat,1.148),6)
   }else if(i%3===0){
    B(.748,0,.751,.297,.427,.183,sky,6)
    B(.742,0,.923,.332,.439,.049,0x405254,6)
   }
  },.115)
 }
 own('yunxuan0',()=>{
  hard(-84.391,146.095,29.151,6.681,.098,grey,.867)
  canopy(-84.391,145.628,27.513)
  // 36:25 门前三级石阶，浅灰铝框和不锈钢拉手围着蓝腰线。
  hard(-63,147.821,10.418,8.737,.096,0x989a8e,.773)
  hard(-69.012,146.452,1.596,6.305,.103,0xaeaa9d)
  hard(-56.013,146.452,3.555,6.305,.103,0xaeaa9d)
  at(-63,142,0,()=>{
   for(let i=0;i<3;i++){
    const h=.472*(1-i/3),w=7.224+.184*i
    B(0,.716+.397*i,h-.065,w,.077,.08,0xd0cdc1,6)
    B(0,.609+.397*i,h-.017,w-.069,.067,.026,0x868881,6)
   }
   B(0,.208,.457,6.432,.119,.063,0x798488,6)
   B(0,.371,3.384,6.457,.109,.129,0xa0adad,6)
   for(let s of duo){
    for(let u of [1.053,2.071,3.045]){
     B(s*u,.328,.526,.053,.056,2.835,0xb0c1c1,6)
     if(u>1.2)B(s*(u-.501),.286,1.16,.99,.054,.054,0x849895,6)
    }
    B(s*2.033,.293,1.54,1.913,.056,.25,0x23549e,6)
    lettering(s*2.033,.341,1.669,'苏州大学药学院',1.247,.173,0xf5f6ed)
    B(s*.58,.271,1.53,.872,.066,.239,0x285ba5,6)
    B(s*.213,.373,1.103,.074,.09,1.592,0xd5d9d6,6)
    for(let y of [1.151,2.603])B(s*.213,.313,y,.071,.111,.074,0xb2c0c1,6)
   }
   // 两侧停放点留出门中线和行人的直行宽度。
   for(let z of [2.252,3.316,4.443,5.51]){
    const j=round(z)
    cycle(-4.864,z,-.052*j,j,j===3||j===4)
    if(j!==4)cycle(4.835,z+.074,PI+.072,j+3)
   }
  })
  for(let x of [-98.425,-70.382])B(x,149.431,.029,1.086,.117,.139,0xbdb7a7,6)
  // 车棚靠路一边保留原来的树。深色树盘在路缘前停住，旁边有露天车位。
  for(let x of [-99.159,-90.82,-82.61,-74.238,-52.121]){
   const z=150.135
   B(x,z,-.021,2.342,1.386,.097,0x75634d,6)
   for(let s of duo)B(x+s*1.164,z,.011,.087,1.507,.136,0xada795,stone)
   for(let i=0;i<3;i++)bush(x+(i-1)*.751,z+.318,.502+.083*i,0x6b8040)
  }
  for(let [x,w] of [[-95,5.816],[-86.635,5.654],[-78.514,5.59],[-71.457,3.268]]){
   B(x,150.852,.041,w,.187,.148,grey,stone)
  }
  hard(-102.319,146.555,6.658,6.427,.097,0xa8a596)
  for(let i=0;i<5;i++)cycle(-104.427+i*1.073,145.583,H+.111*sin(i),i+4,i===2)
  dushuRoadside(-70.344,150.367,0)
 })
 own('pharm',()=>{
  // 37:15 实拍西门出来两边有白色停车框，中间留黄格。
  const box=[[-110.029,103.538],[-103.493,103.538],[-103.493,110.86],[-110.029,110.86]]
  for(const q of [[...box,box[0]],[box[0],box[2]],[box[1],box[3]]])roadStripe(q,.144,0xddb861,null,false)
  dushuCone(-110.144,103.341,.114)
  dushuCone(-110.149,111.054,.112)
  const curb=0xbebbae
  for(let s of duo)B(-106.972,107.208+s*4.612,-.029,7.697,.163,.215,curb,stone)
  hard(-104.514,95.746,4.796,10.222,.103,0x9a9a92)
  for(let i=0;i<8;i++){
   const z=91.841+i*1.242
   B(-104.793,z,.099,3.633,.093,.019,ivory,6)
   if(i!==2&&i!==6&&i!==7)cycle(-104.625,z+.577,.137*sin(i),i+1,i===4)
  }
  dushuBins(-102.639,98.606,-H,[0x25639b,0x3a6299])
  hard(-104.519,128.163,4.943,25.079,.108,0x999995)
  for(let i=0;i<=8;i++){
   const z=115.889+3.042*i
   B(-104.538,z,.103,4.939,.081,.027,0xe2e2d5,6)
   if(i<8){
    for(let s of duo)B(-102.324,z+1.507+.681*s,.112,.186,.634,.106,s>0?0xc4994a:0x4c4c48,6)
    if([1,2,4,7].includes(i))at(-104.691,z+1.484,0,()=>dushuParked(0,0,PI+.021,[0,0xf1f1ed,0xd7dad5,0,0x405067,0,0,0x664844][i],i===1),.113)
   }
  }
  // 黄格外侧是窄树岛，护角石不能压住机动车出入口和墙边消火栓。
  const x=-111.593
  for(let [z,d] of [[96.822,10.04],[118.997,9.069],[133.049,13.469]]){
   B(x,z,-.033,1.96,d,.147,0x77854f,6)
   for(let s of duo){
    B(x+s*.953,z,-.041,.173,d,.221,curb,stone)
    B(x,z+s*d*.5,.073,1.883,.124,.123,curb,stone)
   }
   hedge(x,z-d*.5+.279,x,z+d*.5-.281,1.641,.77,0x64823c)
  }
  groundKeep(x,119.372,2.23,51.497)
 })
 seed=keep
}

// 文综楼 1005 东院。二期 37:37–38:37 的正面、仰拍、柱列下穿与回望。
// 1047390048 的平面交点在东立面从北向南的 0.484 处，以下保留原钟塔坐标。
function dushuArtsPassage(){
 const pale=0xe4e2d5,trim=0xd7d9d3,shadow=0x39454d,wall=0x747778,iron=0x494e51
 const orange=0xb4624b,glass=0x415e70,alum=0xa0a6a3,red=0xac543e
 const south=154.672,north=117.749,w=south-north,m=(south+north)*.5
 const east=-137.287,d=8.926,top=20.892
 const low=-10.612,high=11.583,axis=(low+high)*.5,opening=high-low
 const base=12.401
 at(east,m,H,()=>{
  // 临街深灰砖皮包住上两层，内侧是三组百叶机位。下方有两层楼高的架空连廊。
  cover(0,-d/2,w,d)
  B(0,-d/2,base,w,d,top-base,wall,fired)
  B(0,-d/2,base-.124,w-.169,d-.13,.242,pale,stone)
  at(0,-d/2,0,()=>terrace(w,d,top,0x969a99,0x969895))
  for(let side of duo){
   const minU=side<0?-w/2:high,maxU=side<0?low:w/2,span=maxU-minU,x=(minU+maxU)*.5
   B(x,-d/2,.014,span,d,base-.013,wall,fired)
   B(x,-d/2,.016,span+.018,d+.053,.481,iron,stone)
   // 两端朝东、朝内院的空调井略深，细窗只留窄缝。
   for(let k=0;k<4;k++){
    const u=lerp(minU+.998,maxU-.996,k/3)
    B(u,.027,14.514,.589,.079,5.391,shadow,6)
    B(u,.069,14.641,.434,.081,5.128,glass,curtain,.253+.16*k)
    for(let j=0;j<3;j++)B(u,.126,15.689+j*1.509,.493,.075,.049,iron,6)
   }
   for(let i=0;i<4;i++){
    const u=lerp(minU+.679,maxU-.676,i/3)
    for(let k=0;k<3;k++){
     const y=.756+3.879*k
     B(u,.076,y,.981,.162,3.267,0x3b4b51,6)
     B(u,.154,y+.056,.772,.103,3.153,glass,sash,.271+.155*k)
     B(u-.617,.164,y-.516,.381,.333,3.94,wall,fired)
     if(k===0)B(u-.617,.178,3.062,.384,.366,1.217,red,fired)
    }
   }
   for(let u of [minU+.294,maxU-.291])B(u,.141,.062,.308,.332,12.24,wall,fired)
   B(side<0?low+.022:high-.022,.122,base-.026,.147,.199,8.609,trim,6)
   // 立面尽端回折到侧墙，三只外机朝向柱廊里侧。
   at(side<0?low:high,-.081,-side*H,()=>{
    for(let j=0;j<3;j++)for(let k=0;k<3;k++){
     const u=-(1.133+2.704*j)*side,y=1.67+3.717*k
     B(u,.079,y,1.471,.189,2.626,0x57636a,6)
     B(u,.134,y+.097,1.187,.173,2.419,glass,curtain,.228+.146*k)
     if(j===1&&side<0)B(u+.05,.459,y+.276,.842,.674,.788,0xbdc0bc,condenser)
     B(u,.24,y-.151,1.551,.307,.147,alum,6)
    }
   })
  }
  // 红竖板按 2、3、3、2 分组。每组之间是一片向外斜伸的深灰百叶。
  const field=opening-.924,tw=(field-3*1.479-14*.413)/10
  let edge=axis-field/2
  for(let j=0;j<=13;j++){
   B(edge+.206,.056,14.087,.423,.155,5.593,shadow,6)
   B(edge+.206,.139,14.146,.364,.068,5.473,0x405c6e,curtain,.183+(j%4)*.169)
   for(let k=0;k<3;k++)B(edge+.206,.182,15.207+k*1.726,.403,.056,.057,0x394146,6)
   edge+=.413
   if(j===13)break
   if([2,6,10].includes(j)){
    const u=edge+.7395
    B(u,.067,14.065,1.459,.186,5.615,iron,6)
    for(let f=0;f<2;f++)B(u,.234,14.693+f*2.704,1.068,.298,.803,0xadaeaa,condenser)
    for(let k=0;k<15;k++)B(u,.396,14.119+k*.385,1.427,.347,.085,0x959d9b,6)
    for(let s of duo)B(u+s*.714,.414,14.1,.046,.305,5.641,alum,6)
    edge+=1.479
   }else{
    B(edge+tw*.5,.104,14.061,tw-.015,.261,5.648,tint(orange,.95+.033*(j%3)),stone)
    B(edge+.022,.202,14.083,.049,.092,5.62,0x93513c,6)
    edge+=tw
   }
  }
  B(axis,.144,14.012,field+.229,.346,.102,0x7f7e7e,6)
  B(axis,.153,19.687,field+.251,.367,.096,0x979590,6)
  // 高白梁从东檐一直跨到内墙。两端石脚、柱灯、顶板与二层连桥分别有净空。
  const us=[low+.402,axis-3.582,axis+3.582,high-.401]
  for(let u of us){
   B(u,-d*.5,base-.623,.583,d-.092,.595,pale,6)
   for(let v of [-1.318,-7.163]){
    B(u,v,.038,.793,.826,.317,0xa5a39c,stone)
    B(u,v,.318,.617,.644,base-.763,pale,stone)
    B(u+.017,v,11.49,.717,.744,.301,trim,6)
    if(v>-3){
     B(u,v+.353,3.449,.248,.181,.891,0xac9e7f,6)
     B(u,v+.452,3.538,.171,.082,.689,0xffecb9,bulb,.221)
    }
   }
  }
  for(let v of [-1.327,-7.176])B(axis,v,base-.541,opening,.624,.46,pale,6)
  for(let j=0;j<3;j++)B(axis+7.113*(j-1),-4.407,base-.354,1.488,.276,.133,0xffedc6,bulb,.265)
  // 38:05 的薄钢桥在挑空后半段，穿过柱列之间，不能封成一堵玻璃墙。
  const y=5.501,mid=-7.124
  B(axis,mid,y,opening,2.673,.314,0xaead9e,stone)
  for(let s of duo){
   const z=mid+s*1.291
   B(axis,z,y-.133,opening,.199,.308,0x545f64,6)
   B(axis,z,y+1.361,opening,.091,.087,iron,6)
   B(axis,z,y+.784,opening,.067,.063,0x819091,6)
   for(let j=0;j<42;j++)B(low+.265+j*(opening-.53)/41,z,y+.281,.041,.05,1.142,0x878d8c,6)
  }
  for(let j=0;j<12;j++)B(low+.717+j*(opening-1.434)/11,mid,y-.161,.139,2.541,.247,iron,6)
  for(let j=0;j<7;j++){
   const u=axis+(j-3)*2.89
   B(u,-d-.048,13.532,1.883,.148,6.529,glass,curtain,.227+.161*(j%4))
   B(u,-d-.141,16.641,1.925,.228,.241,alum,6)
  }
 })
  // 门洞后面的南侧楼墙沿通廊交替排白柱与贯通的灰色竖百叶。
 at(-160.65,141.7355,PI,()=>{
  B(0,.148,.103,28.923,.176,20.743,0xb1b3af,stone)
  for(let j=0;j<13;j++){
   const u=(j-6)*2.151
   if([1,5,10].includes(j)){
    B(u,.217,.637,1.986,.294,19.588,shadow,6)
    const n=mobile?26:47
    for(let k=0;k<n;k++)B(u,.397,.841+k*19.136/n,1.971,.299,mobile?.203:.104,0x898f8e,6)
   }else for(let k=0;k<5;k++){
    const y=.887+3.934*k
    B(u,.167,y,1.65,.228,2.489,k===0?0x32414b:glass,k===0?6:sash,.161+(j%4)*.139)
    if(k===0){
     B(u,.354,y+.113,1.549,.195,1.923,0x546878,curtain,.39)
     B(u,.431,y+.045,1.623,.336,.106,alum,6)
    }
   }
   B(u-1.051,.416,.068,.325,.733,20.706,0xe8e5d7,stone)
   B(u-1.053,.769,10.423,.265,.079,.131,0x819091,6)
  }
  B(13.975,.416,.029,.362,.742,20.796,pale,stone)
 })
}


// 37:37 地面转入灰色细砖。树岛靠路中分开，橙锥、球顶庭院灯和三道
// 金属套筒防车石在入口外侧。树的明暗、花叶和枝条仍由四季系统处理。
function dushuArtsCourt(){
 const old=seed,slab=0xbab9b4,coal=0x44474b
 function plaza(x,z,w,d,c,h=.129,a=0){
  groundKeep(x,z,w+.121,d+.105,a)
  reserve(x,z,w+.012,d+.013,a)
  at(x,z,a,()=>{
   B(0,0,-.035,w,d,h+.026,c,6)
   dushuBond(0,0,h,w,d,c,false,.747)
   for(let s of duo)B(0,s*(d*.5-.076),h-.078,w,.162,.106,slab,6)
  })
 }
 function bollard(x,z,b,metal=true){
  const r=.302
  B(x,z,b,.568,.548,.153,0x9c9990,stone)
  B(x,z,b+.14,.591,.592,.287,0xada89c,stone)
  B(x,z,b+.41,.537,.539,.157,0xc4c0b4,stone)
  B(x,z,b+.567,.414,.415,.069,0xc3c3b7,stone)
  if(metal){
   for(let y of [.145,.509,.801])ring(x,z,b+y,.42,.047,.049,coal,6,14)
   for(let j=0;j<12;j++){
    const a=j*TAU/12
    B(x+.427*cos(a),z+.427*sin(a),b+.071,.041,.043,.778,coal,6)
   }
  }
 }
 function bollardLight(x,z){
  const grey=0x535558
  B(x,z,.008,.423,.424,.219,0x938d81,stone)
  B(x,z,.219,.228,.23,3.894,coal,6)
  for(let i=0;i<5;i++)B(x,z,.376+i*.652,.246,.249,.061,0x72757a,6)
  B(x,z,4.061,.313,.316,.28,grey,6)
  for(let j=0;j<5;j++){
   const d=[.343,.489,.615,.558,.356][j]
   B(x,z,4.27+j*.109,d,d,.115,j<3?0xe6ecd8:0x536070,j<3?bulb:6,j<3?.22:0)
  }
  B(x,z,4.805,.211,.215,.083,grey,6)
  lamps.push([x,4.467,z,2.296])
 }
 function island(x,z,w,d,t,red=false){
  // 长方形矮花坛留出一块质地较粗的黄土，外围是低花岗岩边。
  const tan=0x877059
  groundKeep(x,z,w+.339,d+.362)
  B(x,z,-.051,w,d,.231,tan,6)
  for(let s of duo){
   B(x+s*(w*.5-.046),z,.035,.114,d,.213,slab,stone)
   B(x,z+s*(d*.5-.04),.026,w-.125,.115,.221,slab,stone)
  }
  const n=ceil(w/1.057)
  for(let j=0;j<n;j++)for(let s of duo){
   const u=x-w*.5+(j+.5)*w/n,v=z+s*(d*.5-.559)
   bush(u,v,1.109+.158*sin(2.76*j+s),red?0x773f43:j%2?0x638535:0x5a7a35)
  }
  if(d>2.35)for(let s of duo)bush(x+s*(w*.5-.573),z,1.158,red?0x763e46:0x598137)
  if(t)tree(x,z,t,red?.734:.344,{crown:x<-150?.598:.859,trunk:.823})
 }
 // 北翼和南翼之间。横向花岗石缝穿过院路，纵向带绕开墙边柱脚和井盖。
 plaza(-166.523,135.315,40.684,11.168,0x9e9382)
 plaza(-194.404,136.034,15.058,5.287,0xb3aea4)
 plaza(-134.148,135.358,24.066,14.779,0x9e9585)
 plaza(-132.428,124.918,9.449,6.097,0x928e86)
 plaza(-132.436,145.682,9.446,5.847,0x9c9587)
 for(let [x,w]of [[-166.523,40.685],[-134.144,24.061]]){
  B(x,134.301,.098,w,.831,.052,0xc5c4bb,stone)
  B(x,134.784,.088,w,.091,.057,0x8b8a84,6)
 }
 for(let j=0;j<9;j++){
  const x=-182.691+j*6.105
  B(x,135.317,.111,.642,11.451,.047,slab,stone)
  if(j%3===1){
   B(x+1.446,136.682,.101,.882,.861,.049,0x837b6d,6)
   B(x+1.446,136.682,.144,.759,.76,.028,0xb0ae9c,stone)
  }
 }
 for(let z of [132.027,139.411])for(let j=0;j<4;j++){
  const w=mobile?2.581:3.573
  dushuGrate(-161.683+j*6.448,z,.134,w)
 }
 // 三道金属石墩，正中错开以保留行人连续通道。
 for(let z of [132.773,136.798,139.689])bollard(-135.904,z,.138)
 for(let [x,z] of [[-132.94,139.529],[-129.55,139.787],[-126.263,139.822]])dushuCone(x,z,.138)
 for(let [x,z,w,d,t,red]of [
   [-123.758,123.027,2.137,5.107,5.603],
   [-132.074,129.826,5.817,3.497,6.654,true],
   [-127.699,142.479,7.094,4.189,7.416,true],
   [-123.87,132.097,3.478,2.301,0],
   [-131.735,151.141,6.313,3.116,7.594,true],
   [-132.817,116.859,4.938,3.111,7.976],
   [-166.625,131.62,7.633,2.014,5.542],
   [-154.621,131.421,7.094,1.742,5.278,true]
  ])island(x,z,w,d,t,red)
 for(let [x,z] of [[-125.207,128.521],[-133.087,141.764],[-162.428,133.092],[-177.254,132.578]])bollardLight(x,z)
 // 37:45–38:23。黑色越野车停在门廊一侧，小车与骑行车留在柱列之外。
 function car(x,z,a,c,suv,grille=false){
  at(x,z,a,()=>{
   dushuParked(0,0,0,c,suv)
   if(grille){
    B(2.552,0,.712,.104,1.203,.41,0x24282b,6)
    for(let i=-3;i<=3;i++){
     B(2.617,i*.15,.737,.061,.12,.311,0xd3d4d4,6)
     B(2.641,i*.15,.759,.052,.078,.266,0x222830,6)
    }
   }
  },.142)
 }
 car(-141.494,137.592,-.036,0x303234,true,true)
 car(-141.527,128.688,.089,0x59676e,false)
 car(-173.881,132.278,.018,0xe7e9ea,true)
 for(let [x,z,a]of [[-139.979,141.329,H],[-145.916,132.109,-.126],[-151.592,139.859,H],[-176.614,137.764,.071]]){
  for(let i of duo)at(x,z,a,()=>{
   parkedCycle(0,i*.496,.133*i,i>0?0x465057:0x72383a,i>0)
  },.151)
 }
 // 人行砖带的一边是成簇的暗红叶，直段不摆路中央标志。
 for(let i=0;i<4;i++){
  const x=-130.583,z=112.569+i*2.718
  bush(x,z,1.552+.21*cos(x*z),i%2?0x664a42:0x605032)
 }
 seed=old
}

// 一期 18:07–19:09 从校内西侧看北门。校名朝内外都有，黄网格则对应两条车道，
// 都在校内横路上。保留测温棚、白色分隔栏及杆机，改用日常开放的通行状态。
function dushuNorthGate(){
 const cream=0xe9e8db,iron=0x3c424b,alum=0xb4b7b3,red=0xa33836
 const z0=-316
 for(let s of duo){
  const x=15.681*s,z=-306.738
  yellowGrid(x,z,8.874,7.964,0,[4.659,2.941])
  pavementLabel(x,z,4.659,2.941,PI,['消防车道','禁止占用'],0xe5b752)
  // 实拍沿外侧停非机动车。通道口压低路沿，雨水留在两边。
  for(let u of [24.25,28.46,32.663,36.706])current.aprons.push([s*u,-312.384,1,0,1.726])
  for(let u of [12.154,18.748,22.932]){
   roadStripe([[s*u,-318.298],[s*u,-311.716]],.127,0xece8dd,null,false)
  }
  const inner=17.364,outer=18.797
  roadStripe([[s*inner,-317.633],[s*inner,-311.431],[s*outer,-311.431],[s*outer,-317.633]],.122,0xf0eee5,null,false)
  for(let i=0;i<2;i++)roadStripe([[s*(inner+.061),-312.341-.651*i],[s*(outer-.061),-311.862-.651*i]],.129,0xe9e7dc,null,false)
 }
 // 校内一侧看得到四盏朝标牌仰照的投光灯和夹座。
 for(let x of [-7.937,-3.087,2.893,7.705]){
  B(x,-314.638,.253,.857,.462,.319,iron,6)
  B(x,-314.626,.539,.826,.296,.218,0x2c3036,6)
  B(x,-314.786,.614,.723,.05,.137,0xffe5ae,bulb,.43)
  for(let s of duo)B(x+s*.403,-314.625,.462,.066,.323,.328,0x565963,6)
 }
 function rail(x,z,d,h=.968){
  const n=ceil(d/2.133),step=d/n,m=mobile?6:9
  for(let j=0;j<=n;j++){
   const a=z+j*step
   B(x,a,.009,.361,.263,.195,0x364f73,6)
   B(x,a,.154,.102,.104,h,cream,6)
   B(x,a,h+.144,.144,.153,.074,0xf7f5ed,6)
   if(j===n)break
   for(let y of [.328,h+.088])B(x,a+step/2,y,.093,step,.078,cream,6)
   for(let k=1;k<m;k++)B(x,a+k*step/m,.373,.047,.052,h-.231,0xdedfd9,6)
  }
 }
 function pole(x,z,a=0){
  at(x,z,a,()=>{
   B(0,0,-.012,.386,.371,.298,iron,6)
   B(0,0,.21,.131,.131,5.06,0x52565c,6)
   B(0,0,5.253,.171,.173,.321,alum,6)
   B(0,0,5.56,.057,.066,.424,iron,6)
   B(0,.41,4.132,.136,.984,.126,iron,6)
   for(let s of duo){
    at(.316*s,.812,s*.551,()=>{
     B(0,0,4.074,.176,.159,.249,alum,6)
     B(0,.021,4.289,.277,.633,.249,0x64696d,6)
     B(0,.049,4.493,.328,.691,.067,0x858887,6)
     B(0,.33,4.315,.236,.073,.192,0x2e3842,6)
     B(0,.369,4.346,.112,.037,.11,0x53616b,6)
    })
   }
   B(0,.815,4.103,.712,.114,.099,iron,6)
   B(0,.064,2.547,.416,.266,.612,0x999e9c,6)
   B(0,.203,2.622,.336,.035,.438,0xc4c6c1,6)
  })
 }
 function boom(x,z,side){
  // 抬杆保留可见红白条。灯柱和读卡器在分隔岛上，不侵入通行位置。
  B(x,z,.146,.664,.762,.183,iron,6)
  B(x,z,.317,.554,.578,1.321,alum,6)
  B(x,z,1.594,.592,.611,.138,0xd7d7d3,6)
  B(x,z+.294,.911,.416,.076,.517,0x33404c,6)
  B(x,z+.332,1.263,.321,.061,.099,0x87d58a,8,.78)
  B(x,z+.339,1.032,.23,.058,.153,0x172231,6)
  B(x,z+.352,1.521,.312,.187,.335,iron,6)
  for(let i=0;i<8;i++){
   const x0=x-side*(.11+.136*i),x1=x-side*(.246+.136*i),y=1.612+i*.423
   overheadBar(x0,z+.393,y,x1,z+.393,y+.423,.118,i%2?cream:red)
  }
  for(let s of duo)for(let k=0;k<3;k++)B(x+s*.296,z,.353+k*.237,.056,.592,.113,k%2?0xe8b747:0x44454a,6)
 }
 function canopy(x,z,w,d){
  at(x,z,0,()=>{
   const wine=0x913854,pale=0xe8ddcf
   for(let u of duo)for(let v of duo){
    const X=u*(w*.5-.128),Z=v*(d*.5-.128)
    B(X,Z,.013,.257,.271,.226,0xa4a29e,stone)
    B(X,Z,.177,.067,.071,3.404,pale,6)
    overheadBar(X,Z,3.558,0,0,4.411,.062,cream)
   }
   for(let y of [3.459,3.64])for(let s of duo)B(0,s*(d*.5-.119),y,w-.249,.071,.068,cream,6)
   B(0,0,3.423,w,d,.309,wine,6)
   const n=mobile?6:10
   for(let i=0;i<n;i++){
    const scale=(n-i)/n
    B(0,0,3.719+i*.923/n,w*scale,d*scale,.923/n+.023,tint(wine,.989+.069*i/n),roof)
   }
   B(0,0,4.64,.119,.117,.149,cream,6)
   for(let a of [0,PI])at(0,0,a,()=>lettering(0,d*.5+.02,3.577,'苏州大学保卫处',w*.548,.192,0xf2debd))
  })
 }
 function reader(x,z){
  B(x,z,.037,.434,.507,.194,0x465469,6)
  B(x,z,.17,.359,.366,1.144,0xc8cac7,6)
  B(x,z+.167,.298,.31,.056,.964,0x555d64,6)
  B(x,z,.891,.397,.435,.561,0x797f82,6)
  B(x,z+.217,1.047,.297,.052,.254,0x1c2933,6)
  B(x,z+.254,1.251,.259,.047,.052,0x83e291,bulb,.31)
  B(x,z,1.419,.429,.468,.066,0xb2babb,6)
 }
 function board(x,z,w,h){
  at(x,z,0,()=>{
   B(0,0,.013,w+.176,.379,.163,iron,6)
   for(let s of duo)B(s*(w*.5-.038),0,.144,.067,.071,h+.43,alum,6)
   B(0,0,.531,w,.085,h,0xc4c8c6,6)
   B(0,.055,.596,w-.119,.059,h-.126,0x255084,6)
   for(let k=0;k<5;k++){
    const line=w*(k===4?.723:k%2?.67:.847)
    B(0,.092,.756+k*(h-.466)*.19,line,.022,.039,0xc2c8c7,6)
   }
   B(0,.091,h+.327,w*.612,.028,.076,cream,6)
   B(0,-.051,.611,w-.176,.051,h-.178,0x3e5968,6)
   for(let i of duo)B(i*w*.297,-.078,.567,.082,.09,h-.086,0xacafae,6)
  })
 }
 function booth(s){
  const x=s*26.714,z=-314.021
  // 门内的玻璃拉门、窗侧公告、压在石台上的外机和门边清洁工具。
  for(let u of duo)B(x+u*.362,z+.248,1.094,.04,.106,.419,alum,6)
  B(x+s*1.445,z+.027,1.313,1.216,.122,1.288,0xcfd0cc,6)
  B(x+s*1.445,z+.101,1.365,1.154,.053,1.181,0x224873,6)
  B(x+s*1.445,z+.143,2.361,.731,.031,.066,cream,6)
  for(let i=-3;i<=3;i++)B(x+s*1.445+.143*i,z+.138,1.456,.047,.03,.782-.082*abs(i),i===-3||i===2?0xc8ba8f:0x9aacbd,6)
  const u=x+s*1.664
  B(u,z+.479,.026,1.021,.718,.202,0x939190,stone)
  B(u,z+.421,.201,.888,.579,.699,0xc9c7bf,condenser)
  B(u,z+.418,.883,.964,.637,.061,0xdedcd1,6)
  B(x+s*.864,z+.391,.045,.384,.168,.126,0x55919d,6)
  overheadBar(x+s*.821,z+.373,.14,x+s*1.111,z+.193,1.564,.049,alum)
 }
 for(let s of duo){
  booth(s)
  pole(24.169*s,-313.549,.405*s)
  boom(18.077*s,-316.189,s)
  rail(12.282*s,-315.144,3.308)
  rail(18.873*s,-315.212,3.038)
  rail(22.917*s,-315.483,3.521)
  rail(18.814*s,-321.073,3.952)
  reader(22.572*s,-315.369)
  for(let x of [12.672,17.517,22.514])dushuCone(s*x,x===17.517?-312.184:-312.137,.147)
  canopy(s*20.881,-319.775,3.463,3.076)
  canopy(s*11.438,-321.628,3.047,2.926)
  board(27.526*s,-320.729,1.323,1.768)
  // 已收的阳伞靠在横杆外侧，保留黑色铸铁底盘。
  const x=s*19.321,z=-316.798
  B(x,z,.069,.478,.498,.167,iron,6)
  B(x,z,.149,.071,.075,2.814,0x9d7657,6)
  for(let i=0;i<7;i++)B(x,z,1.271+i*.23,.749-.088*i,.708-.082*i,.251,tint(0xb68081,1+.017*i),6)
  B(x,z,1.996,.535,.513,.083,0x956565,6)
 }
 board(-30.276,-313.919,1.735,1.219)
 board(24.387,-319.971,1.344,1.595)
 canopy(31.126,-313.074,2.372,2.047)
 // 19:09 围墙贴着高篱，门卫后侧有成排电动车和几辆自行车。
 for(let s of duo){
  for(let i=0;i<8;i++){
   const x=s*(31.774+i*1.104)
   if(i>0||s<0)at(x,-313.616+.051*cos(i),-H+s*(.227+.032*sin(i)),()=>{
    parkedCycle(0,0,0,[0x55636f,0x9b636b,0x384a50,0xb7bdbe][i%4],i!==2&&i!==6)
   },.085)
  }
  for(let i=0;i<10;i++){
   const x=s*(32.126+.978*i)
   B(x,-315.188,.093,1.026,.527,.987,0x3a5f36,pine)
   B(x,-315.21,1.041,1.014,.492,.656+.199*cos(i*.884),i%2?0x50723a:0x445f35,pine)
  }
 }
}


// 18:54–19:47 由机动车道向南看。广场的深色横条石由 dushuLandform 接续，
// 保留两侧树阵，中间只有四个矮石墩。入口树池的木撑、绳柱都是独立几何。
function dushuNorthPromenade(){
 const old=seed,stoneTop=0xc5c1b4,post=0x4b5055,rope=0xefe5cb
 function planter(x,z,t){
  const w=6.907,d=8.136
  groundKeep(x,z,w+.294,d+.327)
  B(x,z,-.023,w,d,.364,0x715642,6)
  for(let s of duo){
   B(x+w*.488*s,z,.063,.18,d,.33,0x8b8980,stone)
   B(x+w*.488*s,z,.377,.234,d+.064,.134,stoneTop,6)
   B(x,z+d*.488*s,.055,w-.274,.181,.343,0x8f8d83,stone)
   B(x,z+d*.488*s,.377,w-.169,.243,.139,stoneTop,6)
  }
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){
   const u=x-2.653+1.051*i,v=z-3.247+j*1.076
   B(u,v,.331,1.084,1.124,.516+.11*sin(v+u*.579),0x653c3e,pine)
   B(u,v,.783+.082*sin(v+u*.579),1.031,1.076,.241+.058*cos(v-u),i%2?0x753840:0x6e3e43,pine)
  }
  for(let i=0;i<5;i++)for(let j=0;j<2;j++){
   const u=x-2.318+1.157*i,v=z+2.011+j*1.145
   bush(u,v,1.571+.201*sin(1.157*i-x),0x5c7239)
  }
  const u=x+(x>0?-1.717:1.763),v=z+.243
  tree(u,v,t,.156,{trunk:.719,crown:.587})
  for(let a of [0,TAU/3,TAU*2/3]){
   overheadBar(u+1.443*cos(a),v+1.443*sin(a),.354,u+.224*cos(a),v+.224*sin(a),2.827,.111,0x876647)
   overheadBar(u+1.119*cos(a),v+1.119*sin(a),1.023,u+1.119*cos(a+TAU/3),v+1.119*sin(a+TAU/3),1.023,.072,0x907053)
  }
  B(u,v,2.632,.499,.501,.307,0x797568,6)
  tree(x+(x>0?1.174:-1.246),z+1.042,t+2.664,.309,{crown:.757,trunk:.851})
 }
 for(let s of duo){
  planter(s*9.81,-291.791,s>0?8.557:6.926)
  for(let x of [1.574,4.616])dushuCagedStone(x*s,-296.375)
  for(let x of [20.771,27.467,34.248,41.023,46.681]){
   const z=-295.489+.349*sin(x)
   if(!busy.some(([u,v])=>hypot(u-s*x,v-z)<3.458))tree(s*x,z,9.774+1.089*cos(x),.297,{crown:.774,trunk:.926,lime:1.137})
  }
  for(let x of [32.863,44.897,50.432]){
   const z=-296.889
   if(!busy.some(([u,v])=>hypot(u-s*x,v-z)<1.168))bush(x*s,z,1.464,.5<sin(s*x)?0x527442:0x63883f)
  }
  // 肩侧草砖的色差和孔内植被交给地面材质，嵌缝石与消火栓保留体积。
  for(let i=0;i<14;i++){
   if(s<0&&i>=12)continue
   const x=s*(19.329+i*2.448)
   B(x,-297.262,-.021,2.43,.11,.185,i%2?0x9b9c8b:0x87857d,stone)
  }
  at(s===1?41.536:-43.879,-300.937,.093*s,()=>dushuHydrant(0,0),.121)
  for(let i=0;i<3;i++){
   const x=s*(21.743+10.277*i)
   B(x,-300.742,.044,.926,.333,.123,0x575959,6)
   dushuGrate(x,-300.741,.164,.921)
  }
 }
 // 绳子沿着广场东侧，穿过三块有白字与圆章的红牌。镜头扫动时小字不可辨。
 const dark=0xa62946
 for(let k=0;k<3;k++){
  const x=18.769,z=-295.611+1.334*k
  B(x,z,-.039,.227,1.16,2.566,dark,6)
  B(x,z,2.496,.205,.983,.117,0xb42d4c,6)
  for(let s of duo){
   B(x+s*.115,z,.532,.034,.946,.09,0x832234,6)
   B(x+s*.122,z,.832,.036,.471,.297,0xeee1d0,6)
   B(x+s*.127,z,.901,.04,.36,.171,dark,6)
   for(let j=0;j<4;j++){
    B(x+s*.118,z,1.389+j*.229,.039,j%2?.741:.638,.101,0xe9dbcb,6)
    B(x+s*.137,z+.094,1.382+j*.229,.029,.051,.13,dark,6)
   }
  }
 }
 for(let k=0;k<5;k++){
  const z=-297.209+k*2.858
  B(17.787,z,.029,.087,.092,1.017,post,6)
  B(17.787,z,1.027,.131,.142,.081,rope,6)
  if(k===4)break
  overheadBar(17.787,z,.901,17.787,z+1.429,.771,.041,rope)
  overheadBar(17.787,z+1.429,.771,17.787,z+2.858,.901,.041,rope)
 }
 // 路牌旁的白色弱电箱、格栅、门锁，和装在异形横臂上的摄像机。
 B(18.971,-297.672,.02,.724,.879,1.282,0x9b9f9d,6)
 B(18.967,-297.671,1.277,.811,.938,.083,0xcccbc2,6)
 B(18.591,-297.672,.179,.053,.779,1.027,0xc2c6c6,6)
 for(let i=0;i<6;i++)B(18.538,-297.666,.331+i*.068,.069,.491,.032,0x666d70,6)
 B(18.523,-297.96,.769,.081,.047,.135,post,6)
 const x=19.877,z=-296.778
 B(x,z,.06,.176,.179,4.349,post,6)
 B(x,z,3.477,.439,.293,.608,0xb5b9b4,6)
 for(let s of duo){
  B(x+s*.344,z,4.078,.599,.102,.099,post,6)
  B(x+s*.547,z,4.166,.229,.473,.218,0xd0ceca,6,0,s*.661)
  B(x+s*.724,z+.149,4.203,.124,.112,.129,0x2b3338,6)
 }
 at(21.209,-296.981,-H,()=>{
  for(let s of duo)B(.461*s,0,.051,.083,.081,3.219,0x9e9e96,6)
  B(0,0,1.479,1.613,.085,2.187,0x6d726f,6)
  B(0,.052,1.526,1.538,.05,2.081,0xe7e2d7,6)
  for(let j=0;j<2;j++)for(let s of duo){
   const u=s*.371,y=2.788-j*.675
   for(let k=-4;k<=4;k++){
    const w=sqrt(1-(k/4.508)**2)
    B(u,.087,y+k*.063,w*.563,.038,.064,0xb53836,6)
    if(abs(k)<4)B(u,.107,y+k*.063,w*.423,.039,.064,j===1&&s>0?0x314e7b:0xe8e3da,6)
   }
   if(j===1)overheadBar(u-.169,.133,y-.131,u+.172,.133,y+.192,.057,0xb53836)
  }
  for(let k=0;k<3;k++)B(0,.088,1.628+k*.083,1.282,.035,.028,0x555c5c,6)
 })
 for(let x of [-48.444,32.775])at(x,-296.951,PI,()=>dushuRoadside(0,0,0,8.775),.096)
 dushuRoadside(17.387,-286.329,-H,7.074)
 seed=old
}


// 仁爱路在一期外。按 18:40–18:46 门外横向车流和 OSM 794235948 的两车道，
// 只建底图所含的校门口一小段。地表参与起伏与排水，校外不生成额外游览路线。
function dushuRenaiRoad(){
 const old=seed,z=-328.291
 const ps=[[-47.178,z],[47.296,z]]
 track(ps,7.767,'#a6a497',null,true)
 track(ps,6.711,'#828383',null,true)
 if(!current.quays)current.quays=[]
 current.quays.push({ps,w:6.711,type:1,noCenter:true,surface:'asphalt',flatStart:true,flatEnd:true})
 for(let s of duo){
  roadStripe([[s*5.26,z],[s*46.417,z]],.125,0xe2bc65,[3.267,4.841],false)
  cross(s*42.133,z,6.512,0,8)
  for(let x of [10.443,15.332,19.884,24.239]){
   current.aprons.push([s*x,z+3.461,1,0,1.156])
  }
  for(let i=0;i<3;i++)current.aprons.push([s*(1.646+i*3.621),z+3.444,1,0,1.145])
  // 树冠在校门后方相接，底部留出断续绿篱。不要把牌子从校外看过来挡住。
  for(let i=0;i<6;i++){
   const x=s*(4.756+i*6.812),u=-332.794+.169*cos(x*.661)
   tree(x,u,10.734+2.622*cos(x*.721),i%3?.367:.23,{crown:1.111,trunk:.827,lime:1.09})
  }
  for(let i=0;i<18;i++){
   const x=s*(1.533+i*2.316)
   bush(x,-332.676,1.986+.168*cos(x),i%2?0x466636:0x637644)
  }
 }
 // 一辆白色厢式车和一辆蓝色货运三轮留在校外车道。
 at(24.597,z-1.217,PI,()=>{
  dushuParked(0,0,0,0xe9e7df,true,true)
 },.131)
 at(-25.333,z+1.393,0,()=>dushuTricycle(false),.117)
 seed=old
}

// 一期 23:03–23:27。医学部圆厅，实拍中通高玻璃之前是银灰方门套和一整条牌匾。
// 圆弧和上方砖筒仍沿用校方俯瞰的位置。文字按录像可辨认的牌子，保留摄制时旧院名。
function dushuMedRound(r){
 const alum=0xb8b9b6,glass=0x38515b,grey=0x5c6563
 const panels=[
  ['放射医学'],
  ['苏州大学','放射医学及交叉学科研究院'],
  ['苏州大学','医学部放射医学与防护学院'],
  ['放射医学与辐射防护','国家重点实验室'],
  ['苏州大学','医学部公共卫生学院'],
  ['苏州大学','基础医学与生物科学学院'],
  [],[]
 ]
 // 底板随立面分片，六块暖铜牌接两块较窄的灰牌。
 const da=.18
 for(let i=-5;i<5;i++){
  const a=(i+.5)*da,R=r+.273,w=(R+.15)*2*Math.tan(da*.5)
  at(sin(a)*R,cos(a)*R,a,()=>{
   B(0,0,3.968,w+.005,.219,.963,0xc2bdb4,6)
   for(let y of [3.941,4.906])B(0,.038,y,w+.018,.268,.068,0x858988,6)
   const lines=panels[i+4]
   if(!lines)return
   const gold=lines.length>0,tone=i===0?0xe4cfa2:0xdabb85
   B(0,.126,gold?4.037:4.196,w-.031,.062,gold?.838:.518,gold?0x9b8557:0x656666,6)
   B(0,.165,gold?4.071:4.229,w-.082,.042,gold?.761:.453,gold?tone:0xa19b92,6)
   if(lines.length===2){
    const school=lines[0]==='苏州大学'
    lettering(0,.197,4.583,lines[0],school?.684:w-.182,school?.186:.137,0x7e432b,false,false,school)
    lettering(0,.201,4.322,lines[1],w-.16,.14,0x543728)
   }else if(gold){
    lettering(0,.203,4.416,lines[0],w-.215,.19,0x9e392f)
    for(let k=-2;k<=2;k++)B(.153*k,.195,4.638,.122,.019,.034,0x8e6d49,6)
   }else for(let k=-2;k<=2;k++)B(.141*k,.199,4.419,.095,.026,.098,0x843d37,6)
  })
 }
 // 门厅抬上四阶，玻璃门下和门楣上面都留一道小亮缝。
 B(0,6.086,.721,4.064,.167,3.123,alum,6)
 B(0,6.201,.741,3.496,.121,2.821,glass,121,.648)
 for(let s of duo){
  B(s*1.943,6.094,.709,.229,.533,3.194,0xc4c5c1,6)
  B(s*.963,6.294,.763,.067,.083,2.833,grey,6)
  B(s*.159,6.389,1.625,.066,.079,.761,0xbfc0b9,6)
  for(let j of duo)B(s*.159,6.339,1.999+j*.282,.053,.156,.064,0xe6e4db,6)
  for(let y of [.785,3.507])B(s*.867,6.277,y,1.747,.105,.081,0x899290,6)
 }
 B(0,6.267,3.603,4.124,.283,.301,0xc6c6c3,6)
 B(0,6.317,.766,.039,.049,2.749,0xa1acaf,6)
 B(1.402,6.296,2.174,.464,.039,.251,0xe5e1d5,6)
 for(let j=0;j<2;j++)B(1.399,6.317,2.221+j*.078,.298,.023,.027,0x9c9d94,6)
 // 外侧深百叶在竖窗后，全高柱贴着侧墙交界。
 for(let i of [-3,3])at(5.88*sin(i*.242),5.88*cos(i*.242),i*.242,()=>{
  B(0,.143,.419,.953,.159,3.48,0x323939,6)
  for(let j=0;j<16;j++)B(0,.218,.518+j*.211,.929,.097,.061,0x555854,6)
 })
 // 四条踏步沿扇形张开，层与层之间让出深灰缝。顶面由同角度的四边形拼接，
 // 下方窄的承托块向行走系统提供阶高，避免水平面相互争抢。
 const span=.705,n=10
 const pt=(r,a,y)=>{const [x,z]=dot(r*sin(a),r*cos(a));return [x,y,z]}
 for(let k=0;k<5;k++){
  const y=.744-.154*k,ri=k?6.905+.381*(k-1):5.374,ro=6.905+.381*k
  for(let j=0;j<n;j++){
   const a=-span+2*span*j/n,b=a+2*span/n,m=(a+b)/2
   const p=pt(ri,a,y),q=pt(ri,b,y),u=pt(ro,b,y),v=pt(ro,a,y)
   const c=k===0?0xbbbab2:k%2?0xc9c5bc:0xc3bdb2
   landQuad(p,v,u,q,[0,1,0],c,6)
   const h=k===4?.248:.154
   landQuad(v,pt(ro,a,y-h),pt(ro,b,y-h),u,[cos(m),0,-sin(m)],0x9e988f,6)
   const r=(ri+ro)*.5
   at(sin(m)*r,cos(m)*r,m,()=>{
    B(0,0,.004,ri*2*Math.tan(span/n),ro-ri,.705-.154*k,c,stone)
    B(0,(ro-ri)*.5-.068,y-.024,ro*2*Math.tan(span/n)-.018,.069,.036,0xb0a99e,6)
   })
  }
 }
}


// 22:57–23:36 东门前的灰黄棋盘格、树池、石墩和靠路停靠的电瓶车。
// 侧石上的红色题字过小，不根据模糊画面猜姓名。
function dushuMedSteps(){
 const saved=seed,trim=0xb8b7ab
 const x0=115.481,z0=-241.419,w=2.306,d=2.418
 groundKeep(125.646,-235.358,20.535,12.451)
 B(x0+4.5*w,z0+2.5*d,-.039,9*w,5*d,.132,0x837869,6)
 for(let j=0;j<9;j++)for(let k=0;k<5;k++){
  const x=x0+(j+.5)*w,z=z0+(k+.5)*d,c=(j+k)%2?0xbba88d:0x88776f
  at(x,z,(j+k)%2?0:H,()=>{
   const [a,b]=(j+k)%2?[w,d]:[d,w]
   dushuBond(0,0,.096,a-.012,b-.008,c,false,.777)
  })
 }
 for(let i of [3,6])B(x0+i*w,z0+2.5*d,.063,.141,5*d,.047,0x756f6d,6)
 // 22:59 的两侧都有高草和绿篱，树池让出通往弧形台阶的一整列黄格。
 for(let side of duo){
  const x=126.563,z=side>0?-231.219:-239.639,w=4.423,d=2.115
  B(x,z,.086,w,d,.399,0x605d56,stone)
  B(x,z,.474,w+.088,d+.131,.103,0xc3bbad,6)
  B(x,z,.561,w-.229,d-.248,.135,0x695444,6)
  tree(x,z,side>0?7.239:6.381,.299,{crown:.689,trunk:.751})
  for(let j=0;j<7;j++){
   const u=x-1.783+j*.594
   for(let s of duo){
    const v=z+s*.638
    B(u,v,.663,.633,.557,.387+.048*sin(j),j%2?0x637633:0x506e34,pine)
    if(mobile)continue
    for(let n=0;n<3;n++){
     const dx=.059*sin(j+n*4.942),h=.996+.202*cos(n+j*2.696)
     overheadBar(u-.185*(n-1)+dx,v,.782,u-.129*(n-1)-dx,v+.286*s,h,.081,n?0x637335:0x788349)
    }
   }
  }
 }
 const hues=[0x5a6f74,0x292d31,0x894b4f,0xcac6c4,0x596c81,0xd8a6b7,0x303539]
 for(let s of duo){
  for(let j=0;j<6;j++){
   const x=j<2?122.22+j*1.159:129.347+(j-2)*1.194,z=-235.409+s*(4.622+.114*cos(j*3.391))
   at(x,z,s*H+.129*sin(j),()=>parkedCycle(0,0,0,hues[(j+3+s)%hues.length],j!==4),.105)
  }
 }
 // 入口两边各一只石墩铁笼，中央留空。紧邻石材的是一字排水槽。
 for(let s of duo)dushuCagedStone(134.716,-235.489+s*2.263)
 for(let s of duo)dushuGrate(135.704,-235.498+3.054*s,.092,4.741,H)
 // 面向圆厅时左侧是带绛红刻字的竖石，后面为非机动车停放处。
 const x=129.517,z=-226.691
 const mound=0x7f9153
 groundKeep(x,z,6.168,4.557)
 dushuBerm(x,z,6.084,4.351,.42,mound)
 const tones=[0x91836e,0xa2937f,0xb1a68a,0xaea286]
 at(x,z,H-.08,()=>{
  for(let j=0;j<9;j++){
   const wide=[.866,.942,1.048,1.093,1.057,.976,.86,.627,.328][j]
   B(.022*sin(j*.85),.022*cos(j*.783),.271+j*.291,wide,.588-.043*max(0,j-5),.31,tones[round(j*.375)],stone)
  }
  for(let k=0;k<5;k++){
   const y=.953+k*.302
   B(0,.306,y,.067,.038,.176,0x9a4742,6)
   B(-.007,.313,y+.044+.061*sin(k*2.071),.172,.023,.053,0x963c3b,6)
  }
 })
 for(let j=0;j<3;j++)B(x+.53-.81*j,z+1.089-.212*j,.172,.587,.413,.377-.043*j*j,tones[j],stone,0,j*.421)
 for(let j=0;j<4;j++)parkedCycle(124.349+j*1.031,-226.681+.271*sin(j*2.13),.871+.168*cos(j),hues[j],false)
 // 23:38 北望，路西有一串深色车，对面有一台枣红轿车。退开主路不挤压双向车道。
 for(let [x,z,l,side] of [[134.545,-223.332,17.396,-1],[134.53,-265.742,23.556,-1],[143.566,-235.273,10.894,1]]){
  const w=2.943
  reserve(x,z,w+.127,l+.27)
  groundKeep(x,z,w+.435,l+.427)
  B(x,z,-.072,w,l,.187,0x9c9184,6)
  dushuBond(x,z,.126,w,l,0xaaa18d,false,.862)
  for(let s of duo)B(x,z+s*(l*.5-.079),.102,w,.123,.068,trim,6)
  const n=round(l/5.86)
  for(let i=1;i<n;i++)B(x,z-l*.5+i*l/n,.103,w,.091,.053,0xdcd6c6,6)
  B(x+side*(w*.5-.061),z,.041,.139,l,.177,0xaaa597,stone)
 }
 for(let [x,z,a,c,t]of [
    [134.593,-228.882,-H+.032,0x292c2f,true],[134.562,-223.263,-H-.029,0x465263,false],
    [134.614,-217.362,-H-.028,0xebe9e2,false],[134.618,-257.161,H+.032,0x7c8589,false],
    [134.543,-262.761,H-.016,0x3c4142,true],[134.573,-274.15,-H+.046,0xdce1df,true],
    [134.519,-268.462,-H-.042,0x303639,false],[143.535,-236.972,H-.033,0x90353c,false]
   ])at(x,z,a,()=>dushuParked(0,0,0,c,t),.123)
 seed=saved
}



// 22:16、22:31、23:47–24:13 从一期球场看林下健身区。沿路可看到紫色圆柱、
// 靛青色云梯、绿色的波形攀架、绳网桥、踏桩和两排有转轴的踏板。
function dushuFitnessLane(){
 const grey=0x80807a,violet=0x534486,deep=0x443975,teal=0x188780,grip=0x3f5259
 const rope=0xd1b792,brass=0xbcad88,old=seed
 function post(x,z,h,c=violet){
  B(x,z,.014,.273,.277,.163,grey,6)
  B(x,z,.151,.157,.163,h-.151,c,6)
  B(x,z,h-.082,.201,.195,.147,deep,6)
  B(x,z,h+.047,.166,.169,.079,brass,6)
  if(!mobile){
   B(x,z,.17,.189,.191,.074,deep,6)
   B(x+.042,z+.077,min(1.35,h-.247),.068,.034,.179,brass,6)
  }
 }
 function treeWell(x,z,h,lime=false){
  // 树穴口在地面上方，不每棵补一座花坛。浅褐泥面接住树根。
  B(x,z,.007,1.621,1.723,.151,0x816347,6)
  for(let s of duo){
   B(x+s*.816,z,.019,.074,1.783,.164,0x8b8773,stone)
   B(x,z+s*.865,.023,1.674,.071,.158,0x858370,stone)
  }
  tree(x,z,h,.283+sin(x+z)*.13,{crown:.932,trunk:.597,lime:lime?1.183:0})
 }
 function globe(x,z){
  const iron=0x384449
  B(x,z,-.018,.461,.463,.276,grey,stone)
  B(x,z,.223,.231,.236,4.749,iron,6)
  B(x,z,.262,.317,.315,.56,iron,6)
  for(let s of duo){
   const u=x+.618*s
   overheadBar(x,z,4.292,u,z,4.929,.094,iron)
   B(u,z,4.812,.202,.202,.312,iron,6)
   B(u,z,5.076,.346,.342,.402,0xfff4da,bulb,.43)
   B(u,z,5.146,.481,.476,.229,0xfff7df,bulb,.37)
  }
  B(x,z,4.959,.255,.25,.33,iron,6)
  lamps.push([x,5.212,z,2.468])
 }
 function ladder(x,z,a,w=3.816,d=1.578){
  at(x,z,a,()=>{
   const y=3.584
   for(let s of duo){
    for(let t of duo)post(w*.5*s,d*.5*t,y+.13)
    B(0,s*d*.5,y,w,.111,.125,violet,6)
    B(w*.5*s,0,y,.119,d,.119,violet,6)
   }
   const n=ceil(w/.419)
   for(let j=1;j<n;j++)B(w*(j/n-.5),0,y+.017,.078,d,.086,deep,6)
   for(let s of duo)for(let k=0;k<3;k++)B(s*w*.5,0,.586+.389*k,.089,d,.083,violet,6)
  })
 }
 function pendulum(x,z,a,n=4){
  // 分别悬挂的紫色踏桩有独立绳索和钢制上下扣。
  at(x,z,a,()=>{
   const pitch=1.052,h=3.524,w=pitch*(n+1)
   for(let s of duo){
    post(s*w/2,0,h+.168)
    B(s*w/2,0,h,.264,.279,.163,violet,6)
    overheadBar(s*(w/2-.647),0,h,s*w/2,0,h-.715,.077,violet)
   }
   B(0,0,h,w,.13,.121,teal,6)
   for(let k=0;k<n;k++){
    const u=(k-(n-1)*.5)*pitch,v=.085*sin(k*3.6)
    const y=.538+.041*sin(k*2.71)
    B(u,v,y-.32,.411,.402,.331,violet,6)
    B(u,v,y-.081,.452,.449,.107,0x7b6998,6)
    B(u,v,y+.018,.416,.412,.058,0x948f88,6)
    for(let s of duo){
     const a=u+.159*s,b=a+.171*s
     overheadBar(a,v,y+.068,b,0,h-.121,.046,rope)
     B(b,0,h-.127,.086,.122,.214,brass,6)
    }
   }
  })
 }
 function netBridge(x,z,a){
  // 两端用直梯上桥，米色绳网底部下垂，中间有两根绿扶手。
  at(x,z,a,()=>{
   const half=3.145,r=.862
   for(let s of duo){
    const u=half*s
    for(let t of duo)post(u,t*r,3.357)
    for(let i=0;i<5;i++)B(u,0,.502+i*.393,.081,1.714,.077,deep,6)
    B(u,0,2.082,.112,1.824,.137,teal,6)
    for(let t of duo)overheadBar(u,0,3.723,u,t*r,3.312,.103,teal)
   }
   const n=mobile?7:10
   const point=(j,t,k=0)=>{
    const q=j*2/n-1
    return [q*half,t*(r-.052),1.027+.906*q*q+k]
   }
   for(let j=0;j<n;j++){
    const p=point(j,-1),q=point(j,1)
    if(j)overheadBar(...p,...q,.058,rope)
    for(let s of duo){
     for(let lift of [0,.727,1.354])overheadBar(...point(j,s,lift),...point(j+1,s,lift),lift>1?.089:.051,lift>1?teal:rope)
     if(j)overheadBar(...point(j,s),...point(j,s,1.354),.041,rope)
     if(!mobile)overheadBar(...point(j,s,j%2?.701:0),...point(j+1,s,j%2?0:.701),.041,rope)
    }
    overheadBar(...point(j,0),...point(j+1,0),.052,rope)
   }
  })
 }
 function ripple(x,z,a,n=6,scale=1.366){
  // 起伏的青绿色扶手和两种高度的紫色立柱。
  at(x,z,a,()=>{
   function h(j){return j%2?2.201:1.73}
   for(let j=0;j<=n;j++){
    const u=scale*(j-n*.5),y=h(j)
    post(u,0,y-.043)
    if(j===n)continue
    const t=h(j+1)
    const co=.28*scale
    overheadBar(u,0,y,u+co,0,y+.015,.102,teal)
    overheadBar(u+co,0,y+.015,u+scale-co,0,t+.015,.102,teal)
    overheadBar(u+scale-co,0,t+.015,u+scale,0,t,.102,teal)
    B(u+scale*.5,0,.944,scale,.074,.081,teal,6)
   }
  })
 }
 function walker(x,z,a,n=3){
  at(x,z,a,()=>{
   const gap=1.528,h=1.621
   for(let j=0;j<=n;j++){
    const u=gap*(j-n/2)
    post(u,0,h)
    B(u,0,1.134,.254,.274,.241,teal,6)
    B(u,0,1.175,.301,.168,.154,0xa7a18e,6)
    if(!j)continue
    B(u-gap/2,.237,1.509,gap,.091,.089,teal,6)
    for(let s of duo){
     const a=u-gap/2+s*.254,b=u-gap/2+s*.651
     B(b,0,.358,.093,.115,.827,teal,6)
     B((a+b)*.5,0,.313,abs(a-b)+.123,.209,.102,teal,6)
     B(a,.01,.325,.311,.844,.108,teal,6)
     B(a,.023,.402,.267,.684,.051,grip,6)
     B(b,.154,1.496,.128,.33,.107,teal,6)
    }
   }
  })
 }
 function parallel(x,z,a,d=1.226,h=1.438){
  at(x,z,a,()=>{
   for(let s of duo){
    for(let k of duo)post(k*1.369,s*.5*d,h)
    B(0,s*d*.5,h-.052,2.879,.107,.106,violet,6)
   }
  })
 }
 function steps(x,z,a){
  at(x,z,a,()=>{
   for(let j=0;j<5;j++)for(let k=0;k<2;k++){
    const u=(j-2)*1.047+.362*k,v=(k-.5)*.794,y=.412+.069*cos(j*1.813+k)
    B(u,v,.024,.311,.316,y,violet,6)
    B(u,v,y,.426,.428,.049,deep,6)
    B(u,v,y+.041,.466,.469,.054,brass,6)
   }
  })
 }
 for(let [x,z,h]of [
  [146.863,-240.287,13.15],[146.106,-233.589,12.69],[145.581,-224.731,12.964],[145.774,-218.927,13.476],
  [153.023,-232.913,13.271],[152.931,-224.344,13.889],[158.691,-239.311,14.117],[158.722,-226.402,13.568],[159.023,-218.951,13.351]
 ])treeWell(x,z,h)
 for(let j=0;j<7;j++){
  const z=-301.174+8.217*j
  treeWell(147.483,z,11.877+.874*cos(j),j<2)
  if(j!==3)treeWell(158.334,z+(j===1?-.451:.534),11.844+1.324*sin(j))
 }
 for(let [x,z] of [[144.349,-220.653],[145.829,-267.861],[145.762,-292.696],[151.621,-255.416]])globe(x,z)
 // 球场西侧的两段器械在纵向砖道侧边，给横向网门留出通道。
 ladder(151.665,-238.337,0,4.037,1.805)
 pendulum(147.784,-235.561,H,4)
 netBridge(155.226,-236.315,H)
 walker(148.233,-230.106,H,3)
 ripple(155.723,-226.685,H,4,1.338)
 ladder(154.825,-220.672,0,4.031,1.517)
 parallel(147.497,-222.559,H)
 parallel(151.084,-222.494,H,.928,1.045)
 steps(155.897,-268.466,H)
 walker(152.226,-261.163,H,3)
 parallel(155.761,-256.757,H)
 ripple(155.826,-274.997,0,4,1.061)
 ripple(152.377,-285.32,H,6,1.409)
 walker(155.868,-294.489,H,2)
 ladder(153.912,-298.237,H,3.649,1.708)
 // 长凳的浅色板与后排树隔开，金属杆离开网片，视线可以穿过。
 for(let [x,z] of [[160.57,-285.476],[159.594,-260.192],[159.355,-234.627]]){
  B(x,z,.534,.668,2.717,.129,0xd8d6cb,6)
  B(x,z,.617,.609,2.603,.068,0xe2e0d7,6)
  for(let s of duo)B(x,z+s*.914,.025,.498,.235,.526,0x90908b,stone)
 }
 seed=old
}

function dushuChainShore(pts){
 // 32:44–33:05 岸侧是青灰石面，池侧的方柱之间悬着两道下垂链。
 const n=pts.length-1
 const dir=pts.slice(1).map(([u,v],i)=>{
  const [x,z]=pts[i],len=hypot(u-x,v-z)
  return [(u-x)/len,(v-z)/len]
 })
 const axes=pts.map((_,j)=>{
  const [a,b]=dir[max(0,j-1)],[u,v]=dir[min(n-1,j)]
  const d=1+a*u+b*v
  return [-(b+v)/d,(a+u)/d]
 })
 current.lakeShelf={pts,axes,half:[1.24,1.236,1.118,1.059,1.186,1.239,1.185,1.16,1.132,1.093]}
 road(pts,2.429,-1,{rise:pts.map(()=>.275)})
 track(pts,2.38,'#a6a49c')
 const pole=(x,z,a)=>{
  B(x,z,.254,.178,.173,.127,0x857d72,12,0,a)
  B(x,z,.352,.105,.105,.691,0x707469,6,0,a)
  B(x,z,1.027,.146,.141,.098,0x8d8b78,6,0,a)
  B(x,z,1.112,.125,.119,.036,0xaaa994,6,0,a)
 }
 const posts=pts.map(([x,z],i)=>[x-1.081*axes[i][0],z-1.081*axes[i][1]])
 for(let j=0;j<n;j++){
  const [x,z]=posts[j],[u,v]=posts[j+1],l=hypot(u-x,v-z)
  const start=j===0?.97/l:0,end=j===n-1?1-3.921/l:1
  const span=max(1,round(l*(end-start)/1.821))
  const pos=(p,h)=>{
   const t=lerp(start,end,p/span)
   return [lerp(x,u,t),lerp(z,v,t),h]
  }
  for(let k=0;k<span;k++){
   const a=atan2(z-v,u-x)
   pole(...pos(k,a))
   if(j===n-1&&k===span-1)pole(...pos(k+1,a))
   for(const h of [.718,1.063]){
    for(let r=0;r<4;r++){
     const sag=d=>h-.204*d*(4-d)*.25
     overheadBar(...pos(k+r*.25,sag(r)),...pos(k+(r+1)*.25,sag(r+1)),.029,0x514f49)
    }
   }
  }
 }
 // 近桥一侧有面向荷塘的长条木坐板和石墩。连续石板与跑道相连。
 at(160.964,-106.467,1.04,()=>{
  for(const s of duo)B(s*1.072,0,.009,.233,.549,.502,0x8f8578,stone)
  for(let j=-2;j<=2;j++)B(0,j*.127,.511,2.973,.116,.092,j%2?0x80654c:0x896e56,26)
 })
}
function dushuStoneSphere(x,z,y,c=0xcec5b6){
 // 短八棱底托和四层切面。可见柱身按自身轮廓落地。
 const num=mobile?8:12,seg=[[.184,.101],[.264,.179],[.35,.312],[.36,.47],[.313,.619],[.199,.711],[.067,.753]]
 const p=(j,i)=>{
  const a=TAU*j/num,[r,h]=seg[i]
  return [x+r*cos(a),y+h,z+r*sin(a)]
 }
 B(x,z,y-.024,.482,.484,.111,0xa9a092,12)
 B(x,z,y+.079,.356,.357,.064,0xbcb2a1,12)
 // 内芯交给步行碰撞，外缘用切面避免方墩冒充圆石。
 B(x,z,y+.195,.385,.385,.42,c,12)
 for(let i=1;i<seg.length;i++)for(let j=0;j<num;j++){
  const dx=seg[i][0]-seg[i-1][0],dy=seg[i][1]-seg[i-1][1],t=TAU*(j+.5)/num,d=hypot(dx,dy)
  landQuad(p(j,i-1),p(j,i),p(j+1,i),p(j+1,i-1),[cos(t)*dy/d,-dx/d,sin(t)*dy/d],c,6)
 }
 face(Array.from({length:num},(_,j)=>p(num-j,seg.length-1)),[0,1,0],c,6)
}
function dushuTrackLife(globes){
 for(let j=-1;j<=1;j++)dushuStoneSphere(153.68+j*2.312,-210.463,j?.114:.127)
 globes(156.434,-207.116,H)
 globes(158.402,-194.135,H)
 B(150.729,-205.467,.024,.368,.372,.212,0x998e79,12)
 B(150.729,-205.467,.22,.18,.184,2.167,0x637274,6)
 B(150.729,-205.467,.834,.353,.342,1.579,0x307ca3,6)
 B(150.729,-205.467,2.404,.383,.369,.086,0x759796,6)
 for(let k=0;k<4;k++)B(150.729,-205.645,1.281+.227*k,.162,.016,.031,0xecf3d9,6)
 // 矮柱灯的白色灯罩在黑色灯帽和格栅下。沿靠道路一侧列植，留出横穿入口和树干。
 function bollard(x,z){
  B(x,z,.012,.296,.288,.121,0x848072,12)
  B(x,z,.126,.213,.211,.064,0x252f30,6)
  B(x,z,.178,.145,.139,.604,0x273434,6)
  B(x,z,.779,.199,.2,.286,0xf3eedc,bulb,.49)
  for(let j=0;j<4;j++)B(x,z,.774+.075*j,.23,.231,.021,0x3b4442,6)
  B(x,z,1.052,.232,.235,.062,0x2b3837,6)
  lamps.push([x,.947,z,1.965])
 }
 for(const [x,z] of [
  [149.73,-208.71],[149.92,-203.48],[149.874,-198.24],[149.897,-194.612],[149.788,-189.39],
  [149.663,-183.134],[149.724,-178.21],[149.666,-171.536],[149.819,-166.012],[149.382,-158.58],
  [149.587,-149.29],[149.854,-142.099],[149.905,-135.016],[150.026,-126.5],
  [150.491,-118.167],[151.033,-110.314],[151.897,-102.303],[153.027,-94.891],
  [158.867,-74.97],[162.849,-66.135],[166.437,-58.633],
  [198.286,-78.478],[197.979,-86.933],[197.087,-94.736],[196.769,-101.121],[196.632,-106.77],
  [196.933,-113.915],[196.882,-121.994],[196.967,-131.39],[196.837,-138.312],[196.742,-144.245],
  [196.471,-151.552],[195.839,-159.723],[195.071,-167.454],[193.93,-174.289],[192.335,-180.23],
  [189.83,-186.485],[185.942,-194.161],[180.206,-200.591],[165.735,-203.686]
 ])bollard(x,z)
 // 林下长凳和修剪过的矮篱。东吴门前不挡旗台，留缝通向岸边石路。
 for(let [x,z,a] of [[149.41,-147.628,H],[156.628,-118.877,-1.492],[158.476,-107.972,-1.22]]){
  at(x,z,a,()=>{
   for(let v of duo){
    B(v*.711,0,.012,.138,.49,.095,0x766c58,6)
    B(v*.711,0,.104,.104,.139,.424,0x3c413e,6)
    B(v*.711,0,.502,.108,.537,.061,0x394443,6)
   }
   for(let i=-1;i<=1;i++)B(0,i*.195,.555,2.036,.178,.078,0x8b694a,26)
  })
 }
 const hedgeRuns=[
  [157.017,-190.162,156.95,-186.643],[157.227,-184.142,157.071,-175.235],
  [156.776,-171.51,156.671,-165.932],[156.347,-162.737,156.265,-158.255],
  [156.668,-147.261,156.31,-143.494],[156.175,-142.957,155.832,-138.699],
  [155.617,-137.889,155.438,-132.555],[155.693,-130.307,155.829,-126.245],
  [155.981,-125.929,156.264,-121.241],[157.969,-105.663,159.103,-100.978],
  [159.386,-100.285,160.205,-94.222]
 ]
 const keep=seed
 for(let [x,z,u,v] of hedgeRuns)hedge(x,z,u,v,.602,.586,0x668339)
 seed=keep
}

// 31:07、32:05 是水面铺开的浮叶；木桥和双亭之间（32:13–32:38）立叶与花梗高到桥栏下沿。
// 冬季通过已有的季节材质隐去，保留少量浅滩残梗。北池为游水留出一整条开口。
function dushuLotusBeds(shore,small,south){
 const prev=seed
 seed=913453
 const colors=[0x739549,0x6c913f,0x76a248,0x739643,0x628c47,0x689449,0x789c4c]
 const beds=[
  // 栽植中心，半长轴，半短轴，间距和出水高度
  [169.9,-181.816,7.492,5.442,1.016,.138],[173.83,-166.807,4.333,8.882,.917,.201],
  [164.005,-139.863,5.137,13.824,.901,.171],[165.923,-120.168,5.422,11.306,.783,.302],
  [179.478,-133.376,4.474,13.644,.927,.154],[177.996,-122.866,5.406,8.383,.918,.201],
  [169.56,-110.62,9.179,7.441,.744,.766],[172.89,-97.281,6.151,9.57,.662,.934],
  [172.706,-84.21,3.016,10.111,.729,.853],[184.601,-91.658,5.913,7.258,.733,.721],
  [177.429,-74.645,4.946,9.335,.867,.396],[186.776,-73.399,2.571,6.129,.883,.163]
 ]
 const accepted=new Map(),cell=(x,z)=>floor(x*1.31)+4096*floor(z*1.31)
 function leaf(x,z,r,y,h,k,c){
  const g=facets,m=mobile?7:9,rot=ran()*TAU,tilt=.09+h*.271
  let start=g.p.length/3
  function point(x,y,z,a,p,t){
   g.p.push(x,y,z)
   g.n.push(a,sqrt(1-a*a-p*p),p)
   g.c.push(...rgb(t),k)
   g.code.push(0,0);g.uv.push(0,0)
  }
  point(x,y,z,0,0,tint(c,1.164))
  for(let j=0;j<m;j++){
   const a=rot-TAU*j/m,dx=cos(a),dz=sin(a)
   const u=r*(j===0?.683:.935+.072*cos(a*3.02)),t=tilt*(.566+.816*cos(a-rot))
   point(x+u*dx,y+t*u+.016*sin(j*.937),z+u*dz,-t*dx,-t*dz,
    tint(c,.957+(j%3)*.082+.047*sin(a)))
   g.i.push(start,start+j+1,start+(j+1)%m+1)
  }
 }
 function flower(x,z,y,h){
  const petal=pick([0xec91ba,0xec94ac,0xf7c1ca,0xf2a4ba]),a=ran()*TAU
  B(x,z,.005,.038,.036,y-.002,0x64943e,39)
  if(h>.52){
   for(let j=0;j<5;j++){
    const ang=a+j*TAU/5
    B(x+.104*cos(ang),z+.104*sin(ang),y-.074,.153,.105,j%2?.136:.166,j%2?petal:tint(petal,1.115),39,0,-ang)
   }
   B(x,z,y+.019,.152,.146,.1,0xffcf73,39,0,a)
  }else{
   B(x,z,y-.103,.149,.147,.182,petal,39,0,a)
   B(x,z,y+.074,.092,.082,.079,tint(petal,1.091),39,0,a)
  }
 }
 for(const [x,z,w,d,s,h] of beds)for(let a=-w;a<w;a+=s)for(let b=-d;b<d;b+=s){
  const u=x+a+vary(-.36,.36)*s,v=z+b+vary(-.36,.36)*s
  if((a/w)**2+(b/d)**2>vary(.855,1.119)||!inLoop(shore,u,v)||inLoop(small,u,v)||inLoop(south,u,v))continue
  const r=vary(.351,.657)*s
  if(distLine(u,v,166,-172,173,-118)<2.296+r||inLane(u,v,r+.342))continue
  const slot=cell(u,v)
  if(accepted.has(slot))continue
  if([1,-1,4096,-4096].some(k=>{
   const a=accepted.get(slot+k)
   return a&&hypot(a[0]-u,a[1]-v)<.631*(a[2]+r)
  }))continue
  accepted.set(slot,[u,v,r])
  const y=.091+h*(.034+.857*ran()**2),k=ran()>.43?38:39
  const col=pick(colors)
  leaf(u,v,r,y,h,k,col)
  if(y>.214)B(u,v,.012,.029,.031,y-.014,tint(col,.913),k)
  if(y>.148&&ran()<.129)flower(u+.113,v+.102,y+vary(.221,.486),ran())
 }
 seed=prev
}

// 东吴门西侧，34:00 从后面看得见灰支撑和配重，34:08–34:19 从正面能看清白底、红色立体字和三道折箭头。
function dushuGateForecourt(){
 ;(current.aprons??=[]).push([142.861,-154,1,0,7.429],[148.192,-154,1,0,7.465])
 // 地面渐变到旗台的小广场，把主路中线停在灰色横带之前。
 ;(current.noLine??=[]).push([135.89,-154,1,0,14.951,8.21])
 for(let z of [-155.298,-154,-152.702])dushuStoneSphere(147.704,z,.101)
 at(125.241,-159.314,-.069,()=>dushuParked(0,0,0,0x303439,false),.048)
 at(128.979,-155.384,-H,()=>{
  const back=0xebecef,red=0xbf1845
  // 泡沫板立脚和金属斜拉，角钢没有跨出白色底板。
  for(let u of [-1.72,-.603,.607,1.884]){
   B(u,-.36,.008,.431,.672,.093,0x4d5c54,6)
   B(u,-.121,.096,.065,.102,.831,0x7f8890,6)
   overheadBar(u,-.663,.104,u,-.134,.856,.054,0x7c858d)
  }
  const n=18
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   const x=-2.237+.94*max(0,t-.464)+max(0,.25-t)*.394
   const u=1.923+.567*(1-abs(t*2-1))
   B((u+x)*.5,0,.044+i*.064,u-x,.127,.064,back,6)
   for(let j=0;j<3;j++){
    const q=.937+j*.491+.348*(1-abs(t*2-1))
    B(q,.085,.044+i*.064,.29,.068,.064,j===1?0x217fae:0xea9230,6)
   }
  }
  // 可见的红色立体字由贯通厚度的长方体构成，背面带白底。
  const forms=[
   ['11','11','11','11','11','11','11'],
   ['0110110','1111111','1111111','1111111','0111110','0011100','0001000'],
   ['01111','11000','11000','01110','00011','00011','11110'],
   ['11011','11011','11011','11011','11011','11011','01110'],
   ['11110','11011','11011','11011','11011','11011','11110'],
   ['00100','01110','11011','11011','11111','11011','11011']
  ]
  let x=-1.764
  const pitch=.088
  for(let glyph of forms){
   for(let i=0;i<glyph.length;i++)for(let j=0;j<glyph[i].length;){
    if(glyph[i][j]==='0'){j++;continue}
    let k=j+1
    while(glyph[i][k]==='1')k++
    B(x+(j+k)*pitch*.5,.162,1.094-(i+1)*.1,(k-j)*pitch,.132,.1,red,6)
    j=k
   }
   x+=(glyph[0].length+1.21)*pitch
  }
  B(1.474,.169,.445,.213,.069,.318,0xf3efec,6)
  for(let i=0;i<3;i++)B(1.474,.205,.478+i*.091,.172,.017,.038,0x738597,6)
  for(let i=0;i<15;i++)B(-1.914+i*.157,.085,.182,.113,.052,i%3?.127:.115,0xbc3857,6)
 },.083)
 // 34:04 塑像后面的小径，裸露的棕色树下土与浅色步石。校友名字在运动中看不清。
 const prior=seed
 for(let i=0;i<11;i++){
  const t=i/10,x=129.981-1.338*t-.444*sin(PI*t),z=-161.983-6.682*t
  const yaw=-.445-.306*cos(t*PI)
  const y=i<3?.024:.093
  B(x,z,.002,1.062,.432,y+.061,i%3?0x878581:0x99978d,12,0,yaw)
 }
 at(130.912,-164.246,-.139,()=>{
  B(0,0,.008,.78,.253,.126,0x8f8277,12)
  B(0,0,.128,.694,.153,1.687,0x8d3448,6)
  B(.077,.093,.128,.609,.094,1.476,0xaead9f,6)
  B(.077,.157,1.371,.354,.018,.073,0x70484a,6)
  for(let j=0;j<7;j++)B(.068,.146,.691+.076*j,j%3?.407:.355,.017,.018,0x747574,6)
 })
 // 过门时两侧树间能看见细杆支撑、红色树牌和栽植坑。
 for(let [x,z,h,k] of [[123.784,-162.942,7.15,.31],[123.753,-166.119,8.454,.38],[131.384,-166.825,7.542,.51],[130.637,-170.493,7.277,.354],[133.585,-170.23,8.154,.32]]){
  tree(x,z,h,k,{trunk:.471,crown:.689,evergreen:false})
  dushuBerm(x,z,2.368,2.037,.103,0x8a6847)
  if(k<.36)for(let s of duo)overheadBar(x+.711*s,z+.453,.061,x,z,2.138,.064,0x968360)
 }
 seed=prior
}

// 公体楼和新馆之间的南北步道。比赛侧的浅黄绿矮篱中留三处门口。
// 西侧为红叶石楠、白色单臂灯和树池，新馆东门的广场可直接通出。
function dushuCourtsWalk(){
 const saved=seed
 seed=731893
 // 端头留白和银色弧臂参照 25:49、27:24。灯头向步道内伸，靠边的灯座在绿篱之间断开。
 function lamp(x,z){
  const steel=0xdedfdc
  B(x,z,.001,.369,.38,.201,0x949590,12)
  B(x,z,.172,.158,.155,6.036,steel,6)
  B(x,z,.187,.207,.211,1.312,0xd5d8d5,6)
  let u=x,y=6.185
  for(let i=1;i<=5;i++){
   const t=H*i/5,v=x+.649*(1-cos(t)),h=6.185+.649*sin(t)
   overheadBar(u,z,y,v,z,h,.118,steel)
   u=v;y=h
  }
  B(u+.309,z,y-.052,.64,.117,.115,steel,6)
  B(u+.882,z,y-.163,.792,.316,.186,0xd3d6d3,6)
  B(u+.898,z,y-.191,.629,.274,.067,0xfff4d9,bulb,.214)
  lamps.push([u+.898,y-.206,z])
 }
 for(let z of [42.947,64.567,85.322,117.428,134.109])lamp(235.369,z)
 for(let [a,b]of [[32.432,67.624],[73.235,88.165],[92.617,109.833],[115.035,128.071],[132.448,143.731]]){
  const n=max(1,round((b-a)/13)),dz=(b-a)/n
  for(let j=0;j<n;j++){
   const start=a+j*dz,len=dz-.039
   B(235.608,start+len*.5,.006,.153,len,.207,0x84827a,12)
   B(232.859,start+len*.5,.006,.116,len,.186,0xb6b4a7,12)
   B(234.122,start+len*.5,.013,2.382,len,.112,0x66543e,104)
  }
  hedge(233.868,a+.482,233.868,b-.492,1.738,.795,0x455c27)
  for(let z=a+.477;z<b-.44;z+=.943){
   const h=.701+.057*sin(z*1.03),w=.272+.123*cos(1.6*z)
   const x=234.082+.354*sin(z*9.44)
   B(x,z,h,w+.158,.397,.223,cos(z)>.069?0x943e2e:0x813529,2)
   B(x+.221,z-.223,h-.016,.221,.17,.174,0xad5e36,2)
  }
 }
 for(let [a,b]of [[72.597,82.717],[86.845,104.771],[109.392,127.613],[132.052,143.976]]){
  B(240.392,(a+b)*.5,.008,.157,b-a,.184,0x89847b,12)
  B(241.475,(a+b)*.5,.016,1.943,b-a,.102,0x6a634b,104)
  hedge(241.47,a+.518,241.47,b-.517,1.688,.592,0x86953c)
  for(let z=a+.421;z<b-.386;z+=.764){
   const u=241.213+.304*cos(6.38*z),h=.486+.058*sin(z*1.685)
   B(u,z,h,.388,.491,.156,cos(z*2)>.081?0xa8b942:0xb9c15c,2)
  }
 }
 for(let z of [57.384,78.946,90.267,101.612,117.236,132.914,142.911])dushuGrate(240.061,z,.107,.711,H)
 // 实拍井盖偏在门洞右边，井盖边缘有窄一圈银色。
 for(let z of [69.076,118.237,136.36]){
  B(236.608,z,.078,.823,.831,.048,0x6d6d66,6)
  B(236.608,z,.114,.722,.727,.019,0x918f84,6)
  for(let s of duo)B(236.608+s*.294,z,.124,.037,.112,.013,0x434548,6)
 }
 // 新馆白色方砖广场。黑色排水盖和水沟沿广场外缘排列，林带中间留出树池。
 for(let z of [44.576,52.93,61.898,70.657,79.341,87.127,95.754,104.074,109.241,120.737,125.115]){
  B(225.941,z,.031,.597,.589,.087,0x4a4d4e,6)
  B(225.941,z,.116,.543,.531,.014,0x414648,6)
  for(let i=-3;i<=3;i++)B(225.94+i*.072,z,.122,.029,.432,.012,0x6f7371,6)
 }
 for(let z of [51.352,62.835,75.216,87.469,93.636,102.299,115.118,119.062]){
  B(223.823,z,.042,5.811,.082,.101,0xa6a69f,6)
 }
 for(let [x,z]of [[228.43,30.17],[229.215,65.997],[228.548,76.415],[228.788,85.857],[229.629,96.529],[228.529,106.908],[229.364,116.908],[228.772,126.734],[228.644,137.19]]){
  const u=clamp(x,228.092,229.184)
  B(u,z,-.007,1.999,1.967,.103,0x6f5741,104)
  for(let s of duo){
   B(u+s*.994,z,.043,.099,2.07,.092,0xadae9e,6)
   B(u,z+s*.986,.043,1.892,.097,.092,0xa0a296,6)
  }
 }
 for(let [a,b] of [[38.211,63.496],[78.489,83.451],[119.204,124.312]]){
  dushuBerm(228.608,(a+b)*.5,3.144,b-a,.246,0x637746)
 }
 for(let [a,b,x,w] of [[51.921,59.137,218.679,3.789],[94.366,101.947,218.732,3.574],[103.329,109.37,218.168,1.96],[115.539,118.78,218.168,1.96]]){
  dushuBerm(x,(a+b)*.5,w,b-a,.329,0x51652f)
  hedge(x,a+.334,x,b-.333,w*.656,.841,0x4a632d)
 }
 for(let z of [49.897,65.827,95.671,118.408]){
  B(221.368,z,.111,.342,.318,1.097,0xd4d7cf,6)
  B(221.368,z,1.204,.35,.326,.12,0xaaa99f,6)
  B(221.368,z,1.154,.356,.331,.056,0x737568,6)
 }
 seed=saved
}
// 公体楼北侧透水草砖、白门廊和蓝色可回收物桶。门房东北角仅保留常设的铺地和草坪。
function dushuSouthGymLife(){
 const saved=seed
 seed=418032
 reserve(270.625,22.938,21.772,10.074)
 reserve(285.652,31.027,18.292,20.626)
 reserve(298.125,27.919,9.332,25.168)
 paveCourt(269.616,18.632,280.183,26.402,0xbabbb1,125)
 paveCourt(276.665,26.402,284.438,43.268,0xc1c1b6,125)
 paveCourt(291.591,32.757,306.741,35.738,0xadaea5,124)
 // 东北角灰白砖的缓折线从门前绕过爬藤的转角，落在草坪下角。
 paveCourt(284.438,32.757,291.591,35.738,0xadaea5,124)
 for(let [x,z,a]of [[275.142,24.864,PI+.114]]){
  at(x,z,a,()=>{
   for(let side of duo)for(let pos of duo){
    B(side*.643,pos*.382,.081,.129,.222,.205,0x3e4445,6)
    B(side*.632,pos*.375,.243,.163,.064,.106,0x827f73,6)
   }
   B(0,0,.321,1.483,.914,.896,0x2368a2,6)
   B(0,0,.974,1.617,.94,.313,0x2667ab,6)
   B(0,0,1.253,1.693,.988,.108,0x184d8b,6)
   for(let side of duo){
    B(side*.417,.025,1.332,.789,.893,.086,0x1869ae,6)
    B(side*.384,.477,1.276,.283,.089,.101,0x164e85,6)
    B(side*.852,-.297,1.046,.117,.134,.221,0xd0cdbd,6)
   }
   B(0,.474,.739,.397,.044,.34,0xd9e5dc,6)
   B(0,.518,.814,.179,.049,.138,0x2974ad,6,0,.618)
   lettering(0,.484,.629,'可回收物',.653,.131,0xe4ede7)
  })
 }
 // 门房前一列树种在路边窄草带中。
 for(let [x,z,h]of [[264.228,19.951,9.62],[268.011,19.383,8.254],[282.163,18.02,10.13],[287.528,23.729,9.03],[296.931,18.315,10.881],[301.895,22.743,8.317]]){
  tree(x,z,h,.251+.138*sin(z*29))
 }
 for(let [x,z,w,d,h]of [[287.911,24.23,5.415,16.732,.297],[295.612,23.996,9.336,13.047,.282],[298.021,40,9.975,6.226,.241]]){
  dushuBerm(x,z,w,d,h,0x778345)
 }
 for(let [a,b,x]of [[34.441,38.646,284.476],[26.963,31.561,284.476],[15.928,32.48,305.693]]){
  B(x,(a+b)*.5,.013,.12,b-a,.104,0x9b9a90,12)
 }
 // 道路和波浪形绿篱之间的消火栓。院墙一侧按 24:17–24:28 的高低落差收边。
 hedge(305.091,17.649,305.091,31.767,1.214,1.047,0x386228)
 hedge(305.091,37.749,305.091,45.914,1.267,1.272,0x427031)
 for(let z of [18.139,37.947,45.056]){
  B(305.928,z,.073,.521,.251,.114,0x716f67,6)
 }
 dushuHydrant(304.897,36.677,H)
 for(let x of [242.993,250.218,257.403,264.477]){
  B(x,24.956,.043,6.955,.233,.118,0xa09a8d,12)
  B(x,25.649,-.005,6.981,1.107,.076,0x839151,104)
 }
 // 西门门前向南通往篮球场，窄水沟留在砖墙下。
 for(let z of [35.957,44.932,56.768,64.027])dushuGrate(240.597,z,.093,.929,H)
 for(let [a,b] of [[28.169,36.633],[47.626,68.475]]){
  B(240.424,(a+b)*.5,.003,.173,b-a,.159,0x949084,12)
 }
 for(let x of [254.416,268.348,282.974,295.874]){
  dushuGrate(x,69.179,.101,.738)
 }
 seed=saved
}

// 独 A07 西端的校医院门诊部。24:00–24:04 玻璃门腰线为深蓝，右侧带扶手的坡道通向门厅前。
// 玻璃雨棚由五道银灰钢梁托起，字立在雨棚外口。未辨清的小字公告仅保留色带。
function dushuClinicFace(){
 const white=0xeae7df,dark=0x596460,alloy=0xbebfb8,bronze=0x674d57
 B(0,.009,.018,10.012,.314,3.774,white,stone)
 B(0,.189,3.791,10.119,.594,.382,0xe5e1d8,cornice)
 B(-.2,.202,3.476,7.737,.109,.413,white,stone)
 B(-.2,.166,.064,7.746,.189,3.423,0xc2c1b7,stone)
 B(-.2,.24,.589,7.508,.134,2.922,0x3b494b,121,.194)
 for(let u of [-3.964,-2.744,-1.464,-.209,1.066,2.346,3.586])B(u,.315,.599,.071,.093,2.912,alloy,6)
 B(-.2,.32,2.96,7.598,.116,.088,0xc2c2bb,6)
 for(let [i,u] of [-2.104,-.839,.428,1.704].entries()){
  B(u,.342,.613,1.231,.086,2.319,0x52605e,121,.218+i*.121)
  for(let s of duo){
   B(u+s*.588,.398,.608,.065,.069,2.34,alloy,6)
   B(u,.398,1.727+s*1.081,1.225,.072,.081,alloy,6)
  }
  const d=(i%2?-1:1)*.516
  B(u+d,.506,1.436,.041,.044,.782,dark,6)
  for(let y of [1.48,2.119])B(u+d,.453,y,.051,.141,.047,dark,6)
 }
 B(-.2,.436,1.992,7.507,.034,.091,0x25539c,6)
 B(-2.192,.449,2.081,.329,.035,.413,white,6)
 for(let i=0;i<3;i++)B(-2.191,.471,2.382-i*.071,.234,.018,.016,0x6d7371,6)
 // 雨棚、成对钢托与略带暖灰的透明板。
 B(-.2,1.623,4.141,9.998,2.947,.118,0x9eb4b4,45,.348)
 for(let i=0;i<5;i++){
  const x=-4.902+2.349*i
  B(x,1.717,3.964,.114,2.912,.18,0x777c7b,6)
  B(x,.428,3.837,.138,.573,.156,0x74746e,6)
  B(x,3.163,3.961,.147,.067,.211,i===1?0x855438:0x575b59,6)
 }
 for(let z of [1.085,2.31,3.042])B(-.2,z,4.046,9.961,.128,.123,alloy,6)
 for(let [i,g]of ['校','医','院'].entries()){
  const u=(i-1)*2.04-.262
  for(let s of duo)B(u+.238*s,2.926,4.221,.057,.083,.498,bronze,6)
  B(u,2.93,4.474,1.092,.074,.046,bronze,6)
  lettering(u,2.997,4.945,g,1.139,1.081,0x996974,false,false,true)
 }
 const top=.617
 B(-.244,.302,.037,8.782,.231,.573,0xc4bcaa,stone)
 B(-.244,1.309,.033,8.818,1.782,.584,0xc5bcac,stone)
 // 第一级标高贴合路侧的浅色硬地。台阶侧留一段平地与缓坡相接。
 for(let i=0;i<3;i++){
  const h=top-.126*(i+1),v=2.379+.358*i
  B(-.244,v,.024,8.84,.355,h-.024,0xc8bfae,stone)
  B(-.244,v+.127,h-.03,8.82,.055,.038,0xb9afa0,6)
 }
 const u0=4.158,u1=8.409,h1=.135,v0=1.303
 const y=u=>top+(h1-top)*(u-u0)/(u1-u0),w=1.727
 const pitch=atan2(h1-top,u1-u0)
 B((u0+u1)*.5,v0,(top+h1-.137-.137/cos(pitch))*.5,hypot(u1-u0,h1-top),w,.137,0xb9b6a9,overheadSteel,pitch)
 // 斜板内的混凝土基层同时垫起逐段的踩踏面，低端接平地。
 for(let j=0;j<16;j++){
  const u=lerp(u0,u1,(j+.5)/16)
  B(u,v0,.018,(u1-u0)/16+.001,w-.036,y(u)-.039,0xafa99a,12)
 }
 // 扶手下加立柱，靠台阶的一侧不留悬挑断口。
 for(let s of duo){
  const v=v0+s*.811
  for(let i=0;i<4;i++){
   const u=u0+(u1-u0)*i/3
   B(u,v,y(u)-.031,.054,.053,1.023,alloy,6)
  }
  for(let h of [.592,.984])overheadBar(u0-.049,v,top+h,u1+.021,v,h1+h,.052,0xa3a7a2)
  for(let i=0;i<12;i++){
   const u=lerp(u0,u1,(i+.5)/12)
   B(u,v,.042,.363,.08,y(u)-.01,0x9a978c,6)
  }
 }
 for(let u of [-3.716,-3.297]){
  B(u,.713,.612,.33,.299,.421,0x8f5641,6)
  for(let s of duo)B(u+s*.119,.728,1,.237,.227,.277+s*.086,0x49673a,2)
 }
 // 北门角的小牌和雨水管。
 B(-4.572,.724,.115,.09,.089,1.425,0x77716b,6)
 B(-4.556,.732,1.204,1.106,.091,.675,white,6)
 B(-4.864,.784,1.444,.269,.024,.223,0x963539,6)
 B(-4.333,.784,1.607,.597,.024,.061,0x963539,6)
 B(-4.333,.784,1.422,.517,.024,.041,0xba5348,6)
 B(4.478,.207,.424,.087,.093,4.161,0xc5c6b9,6)
}
// 独 A06 的灰砖过道向一层退进一个车身。23:44 可辨四门分别回收塑料、纸张、金属、玻璃。
function dushuSortSite(){
 B(0,-1.103,3.191,9.536,2.251,.172,0xc8c7bc,12)
 B(-2.705,-2.181,1.141,3.379,.123,1.792,0x647276,121,.275)
 for(let x of [-4.341,-3.408,-1.991,-1.031])B(x,-2.081,1.157,.047,.068,1.763,0xd8d8ce,6)
 B(-2.676,-2.094,2.652,3.352,.099,.048,0xcac7b8,6)
 B(-2.676,-2.054,1.081,3.428,.316,.116,0xc1bdb0,6)
 B(-3.134,-2.065,2.084,.305,.084,.414,0x716452,6)
 B(.131,-1.038,.024,2.067,2.369,3.247,0x8d8679,fired)
 B(-.714,.162,1.861,.271,.067,.858,0xd3d4ca,6)
 B(4.466,-.092,.021,.569,.61,3.331,0x837970,fired)
 B(4.459,.184,.216,.612,.388,.415,0x888275,stone)
 B(-4.479,-.071,.029,.601,.453,3.263,0x837a6c,fired)
 // 设备伸出一小段雨檐，下面附开口、指示灯和触屏。
 at(1.087,.686,0,()=>{
  const frame=0x484e51,green=0xa3cd64
  B(0,0,.059,3.872,1.026,.118,0x8a8c83,stone)
  B(0,0,.168,3.702,.992,2.332,frame,6)
  B(0,.142,2.477,3.809,1.387,.098,0x343b3d,6)
  B(0,.72,2.438,3.509,.157,.075,0xf8f0d8,8)
  B(.894,.512,2.031,1.379,.086,.189,0x393f40,6)
  for(let i=0;i<3;i++){
   B(-1.522+.469*i,.5,2.067,.171,.048,.163,[0x3d7d8f,0x8d9182,0x6ab046][i],6)
   B(-1.519+.469*i,.516,1.988,.313,.043,.037,0xd6d1be,6)
  }
  for(let [i,kind] of ['塑料','纸张','金属','玻璃'].entries()){
   const x=(i-1.5)*.896,u=[-1.491,-.381,.308,1.387][i],clr=[0x789231,0xd6984c,0x726291,0x498da4][i]
   B(x,.509,.265,.843,.055,1.151,green,6)
   B(x,.558,.752,.474,.036,.173,clr,6)
   B(x+.327,.548,.971,.043,.039,.15,0x393e40,6)
   B(x,.548,1.434,.063,.062,.048,0x9f3429,6)
   lettering(x,.551,.991,kind,.338,.151,0xe0f4cf)
   for(let j=-1;j<=1;j++)for(let l of duo)B(x+j*.158,.553,.567+l*.071,.079,.033,.059,clr,6)
   B(u,.531,1.548,.591,.067,.349,green,6)
   B(u,.586,1.519,.589,.108,.051,0xdba841,6)
   B(u,.579,1.637,.447,.021,.133,clr,6)
   lettering(u,.601,1.709,kind+'投口',.384,.085,0xfffbee)
  }
  B(.829,.543,1.48,.441,.114,.437,0xada492,6)
  B(.861,.608,1.518,.308,.059,.344,0x497289,8)
  B(-.951,.514,1.654,.189,.069,.183,0xd2d1c6,6)
  for(let j=0;j<3;j++)B(-1.014+.059*j,.553,1.699+.042*(j%2),.044,.047,.068,0x474b4a,6)
 })
 // 窗前电动车大致靠墙，靠外一排方向略有交错。车把不能插进支撑柱。
 for(let [i,u]of [-3.831,-2.856,-1.821,3.688].entries()){
  at(u,-.678+(i%2)*.291,-H+.105*sin(i*4.976),()=>{
   parkedCycle(0,0,0,[0x8e6056,0x496477,0x777c74,0x423d49][i],i!==2)
  },.108)
 }
}
function dushuBlueRecycle(x,z){
 // 23:32，食堂北侧是蓝色三箱组合，独立在树下。面朝着红棚和场地东门。
 at(x,z,-H,()=>{
  const metal=0x444b50
  B(0,0,.018,3.429,1.331,.161,0x8a8882,stone)
  B(0,0,.154,3.224,1.124,2.368,metal,6)
  B(0,.011,2.507,3.416,1.446,.102,0x3e4448,6)
  B(-1.269,.618,.279,.557,.121,1.898,0xaaa99e,6)
  B(-1.284,.695,1.251,.419,.064,.583,0x414b50,6)
  B(-1.279,.744,1.319,.304,.05,.423,0x557888,8)
  B(-.551,.598,2.219,1.836,.108,.221,0x295384,6)
  for(let j=0;j<3;j++){
   const u=-.542+j*.847
   B(u,.583,.279,.744,.075,1.239,0x369fc9,6)
   B(u,.603,1.659,.679,.083,.398,0x358fbc,6)
   B(u,.664,1.834,.417,.048,.091,0xcee5e9,6)
   B(u,.661,1.639,.542,.049,.071,0x125679,6)
   B(u,.643,.888,.248,.051,.209,0xaccad1,6)
   B(u,.656,.721,.343,.057,.049,0xf0f4ea,6)
  }
 })
}
// 22:47–24:22 东边车道。贴东墙停车、自行车棚口、护球网外的窄草槽和路口小黄框。
function dushuDormEast(){
 const saved=seed
 seed=815249
 const steel=0xdce1e0
 // 校医院路口的黄线是单框。球墩和消火栓的里侧仍保留人行间隙。
 roadStripe([[307.257,13.877],[312.743,13.877],[312.743,17.316],[307.257,17.316],[307.257,13.877]],.114,0xe1bb62)
 pavementLabel(310,15.595,4.47,2.586,PI,['消防车道','禁止占用'],0xe8bf5e)
 for(let x of [308.063,311.874]){
  B(x,25.717,.035,.634,.644,.103,0x999586,12)
  for(let [j,k]of [.492,.586,.627,.609,.528,.386,.233].entries())B(x,25.717,.112+j*.079,k,k,.081,0xb3afa4,12)
 }
 for(let [x,z]of [[305.732,14.937],[305.88,15.713],[305.779,46.483],[305.901,76.428]])dushuCone(x,z,.078)
 reserve(315.738,31.244,7.411,40.338)
 reserve(316.215,103.821,5.681,31.522)
 // 公体楼东山墙保留垂挂藤条，避开南端靠入口的一排玻璃。
 at(302.889,54.041,H,()=>{
  for(let [i,u]of [-4.381,-2.963,-1.612,-.476,.826,2.128,3.538,4.578].entries()){
   dushuClimber(u,.104,9.661+4.782*cos(4.337*i),1.916+.339*cos(i),2.2*i)
  }
 })
 // 两侧的固定照明。白色灯杆顶部弯向道路，独立的平圆灯罩留向下的开口。
 function sweep(x,z){
  B(x,z,.051,.368,.359,.229,0x9f998d,12)
  B(x,z,.222,.156,.155,5.787,steel,6)
  B(x,z,.206,.196,.199,1.32,0xc7c9c3,6)
  const h=6.016
  let u=x,v=h
  for(let i=1;i<=7;i++){
   const a=PI*i/7,p=x+.574*(cos(a)-1),q=h+.563*sin(a)
   overheadBar(u,z,v,p,z,q,.097,steel)
   u=p;v=q
  }
  B(u,z,v-.287,.091,.112,.294,steel,6)
  for(let j=0;j<3;j++)B(u,z,v-.552+j*.103,.721-.189*j,.655-.152*j,.122,j===2?0x828b8b:0x9babb1,6)
  B(u,z,v-.608,.583,.537,.083,0xffefcc,bulb,.184)
  lamps.push([u,v-.614,z])
 }
 for(let z of [36.934,68.251,99.186,131.022])sweep(314.19,z)
 for(let [x,z,h,t] of [[315.171,13.744,10.718,.2],[315.271,51.711,12.032,.354],[315.862,64.079,9.76,.277],[315.211,75.036,11.561,.179],[315.637,86.117,12.419,.255],[315.583,96.742,11.865,.261],[315.682,105.586,12.783,.276],[315.823,116.027,12.897,.292]]){
  B(x,z,.022,1.634,1.686,.073,0x695541,104)
  tree(x,z,h,t,{crown:.949})
  for(let s of duo){
   B(x+s*.846,z,.027,.113,1.853,.162,0xbab7a8,12)
   B(x,z+.863*s,.027,1.594,.112,.162,0xa8a596,12)
  }
 }
 // 路口北侧树下的低篱和沥青硬地。明沟盖板顺着人行面铺。
 hedge(314.807,55.389,314.807,62.423,1.629,.916,0x4a7236)
 hedge(314.802,69.873,314.802,73.186,1.645,.916,0x4a7136)
 hedge(316.771,58.014,316.771,67.982,1.431,.986,0x538032)
 hedge(314.929,11.071,317.443,11.071,1.094,.844,0x345f2e)
 dushuBins(314.512,15.622,-H,[0x90999d,0x69737a])
 for(let z of [26.042,37.969,54.087,93.612,106.99])dushuGrate(313.908,z,.116,.838,H)
 for(let z of [105.041,121.462,126.771])dushuGrate(306.396,z,.099,.798,H)
 for(let z of [76.899,81.017,85.377,102.061,105.488,108.821,135.917]){
  B(305.039,z,.014,.473,2.716,.138,0x668141,104)
  for(let i=0;i<5;i++)B(305.038+.094*sin(z*i),z-.984+.479*i,.136,.197,.289,.217+.131*cos(z*.91+i*2.61),0x639647,2)
 }
 // 停靠的白车、蓝色三箱回收设备和食堂门前成排的电动车。
 dushuParked(307.748,107.244,-H-.021,0xe2e0d9)
 dushuParked(307.795,101.913,-H+.008,0xc5d6d9,true,true)
 dushuBlueRecycle(316.665,89.484)
 const paint=[0x39506c,0x386653,0x75a9b5,0x4d4856,0xb5a198,0xbb6355,0x4f6479,0x685452,0x5c5853,0x93bf4b]
 function rack(x,z,n,q,dir,a){
  for(let j=0;j<n;j++){
   const u=x+.184*sin(a+j*1.382),v=z+j*q
   at(u,v,dir+.113*cos(a+j*5.131),()=>parkedCycle(0,0,0,paint[(a+j*3)%paint.length],(j+a)%3!==1),.092)
  }
 }
 rack(315.428,39.184,5,1.102,.264,3)
 rack(315.61,47.567,2,1.204,-.248,7)
 rack(315.329,92.142,4,1.087,-.306,5)
 rack(315.965,98.525,6,1.063,.196,8)
 rack(315.762,117.584,2,1.059,-.064,6)
 // 西侧红棚北的停车格。保留进入球场的门，网边草槽不抬高路缘。
 for(let z of [75.223,78.294,81.365,84.436]){
  B(305.856,z,.015,1.972,.047,.071,0xece4d1,6)
 }
 seed=saved
}

// 二期北界。OSM 976926484 在 976926483 的院内横道收头。
// 24:15、24:55 车道外先是窄草带和整排树干，隔栏才到文景路。
function dushuSportsBoundary(){
 const old=seed
 seed=140831
 const a=atan2(.179,1),dz=x=>42-.179*x
 const first=132.693,last=355.484,n=64,step=(last-first)/n
 at(first,dz(first)+11.627,a,()=>{
  const ds=step/cos(a),span=ds*n
  B(span*.5,0,.016,span,.334,.296,0x928f83,12)
  B(span*.5,0,.309,span,.146,.086,0x494d4d,6)
  B(span*.5,0,2.233,span,.089,.118,0x3b4443,6)
  for(let i=0;i<n;i++){
   B((i+.5)*ds,0,.391,ds-.059,.051,1.936,0x37413f,25)
   B(i*ds,0,.142,.127,.128,2.331,0x404640,6)
   B(i*ds,0,2.418,.156,.166,.106,0x434d48,6)
  }
  B(span,0,.162,.129,.129,2.327,0x424a42,6)
  B(span,0,2.429,.157,.162,.103,0x38433c,6)
 })
 const c=mobile?25:35
 for(let i=0;i<c;i++){
  const x=first+2.517+(i+.13*cos(i*2.34))*(last-first-5.722)/(c-1)
  const z=dz(x)+13.63+.371*sin(i*2.663)
  tree(x,z,11.693+1.913*sin(i*.872),.221+.111*((3*i+1)%5),{crown:1.023})
 }
 for(let i=0;i<17;i++){
  const x=first+i*(last-first)/17
  hedge(x+.438,dz(x+.438)+14.423,x+12.584,dz(x+12.584)+14.423,1.26,.734+.101*sin(i*9.67),0x466734)
 }
 seed=old
}

// 文体中心西面。北端平铺石越过树带，西入口留出稀疏的半圆草地。
// 草地以南是两段绿色停车带。靠场馆的石径和车道穿过红砖挑廊分开。
function dushuArenaApron(){
 const save=seed
 seed=842203
 const stone=0xc7c7be,joint=0xa9ab9f
 function square(x,z,r){
  return [x-r,z-r,x+r,z+r]
 }
 const holes=[[125.521,42.413,130.726,59.16],square(138.5,62,1.038),[148.473,41.113,151.234,54.56]]
 let v=41.211
 for(let t of [46.087,51.036,56.053,61.061,63.681]){
   paveCourt(125.817,v,151.194,t-(t<63.68?.081:0),stone,125,holes,1)
   if(t<63.68)paveCourt(125.817,t-.081,151.194,t,joint,124,holes)
   v=t
 }
 for(let [l,r,a,b] of [[149.337,151.173,63.681,85.037],[148.96,149.337,93.381,96.31],[141.217,149.337,96.31,110.51],[149.337,151.201,106.087,110.514]]){
   paveCourt(l,a,r,b,stone,125)
 }
 // 垂直于主路的石缝按当地步行尺度划分，靠山墙保留一列灌木和小乔木。
 const plants=[[128.46,47.018,5.308],[128.876,51.931,5.77],
   [128.819,98.31,4.804],[129.317,107.625,5.696],
   [137.622,98.62,5.293],[137.349,108.426,4.741],[149.931,46.23,4.311],[149.603,51.613,3.907]]
 for(let [i,[x,z,h]] of plants.entries()){
    tree(x,z,h,.318+.107*(i%3),{trunk:1.132,crown:.782})
 }
 // 侧墙边的灌木低于第一层窗台。横向的树冠从树篱背后挑出。
 for(let j=0;j<14;j++){
    const x=150.058+.257*cos(j),z=85.942+1.447*j
    const h=.624+.284*cos(7*j)
    B(x,z,.049,1.068,1.574,h+.186,0x456b3b,2,0,.064*sin(j*2))
    B(x+.041,z+.045,h+.136,.951,1.331,.156,0x5e7942,2)
    if(j%4===3)tree(x,z,3.402,.569,{trunk:1.131,crown:.702})
 }
 function lamp(x,z){
   B(x,z,.023,.263,.271,.32,0x535754,6)
   B(x,z,.28,.092,.088,3.561,0x505955,6)
   B(x,z,3.773,.781,.078,.099,0x46534c,6)
   for(let s of [-1,1]){
    B(x+.367*s,z,3.744,.244,.277,.241,0x444d47,6)
    B(x+.367*s,z,3.721,.226,.258,.041,0xfff4dc,84)
   }
   lamps.push([x,3.687,z,1.477])
 }
 for(let p of [[131.496,51.731],[130.179,64.842],[137.629,72.617],[137.71,84.281],[131.454,92.004],[141.149,98.186],[141.163,107.13]])lamp(...p)
 // 南侧人行口临车道排一列短桩，第二排靠草坪。离开车道后才设横向排水槽。
 for(let j=0;j<4;j++){
   const x=135.317+j*1.767
   B(x,109.972,.048,.127,.144,.665,0x494f4d,6)
   B(x,109.972,.665,.146,.159,.051,0x939994,6)
 }
 for(let z of [49.465,57.88,96.852,108.141])dushuGrate(144.662,z,.073,.632)
 paveCourt(145.215,115.038,151.25,124.413,0xc2c4bb,125)
 paveCourt(146.466,114.155,151.25,115.038,0xb8b9af,125)
 paveCourt(149.576,124.413,151.07,144.362,0xb3b5af,125)
 for(let [i,[x,z]]of [[134.329,116.923],[142.558,119.215],
   [138.716,126.052],[144.378,126.448],[147.44,131.235],[147.245,136.164],[146.654,140.057]].entries()){
   tree(x,z,5.442+.717*cos(i*2.867),.324+i*.078,{trunk:1.094,crown:.809})
 }
 seed=save
}

function dushu404Edge(x){
 return -301.65-clamp((x-83.644)/46,0,1)*11.25
}
// 一期 20:05–21:13。树下是黑方草坪灯，消防栓在铺砖一侧，靠墙一列矮篱。
// 北门的车走道上看不到楼名，保留灰墙和门旁的一列室外机。
function dushuMedNorth(){
 const prior=seed
 seed=944012
 const edge=dushu404Edge
 groundKeep(74.39,-297.25,18.71,9.12)
 for(let [a,b]of [[83.64,91.38],[91.38,98.26],[98.26,105.35],[105.35,112.14],[112.14,119.38],[119.38,123.88],[123.88,130.04]]){
   groundKeep((a+b)/2,(edge(a)-293.674)/2,b-a,-293.674-edge(a))
 }
 groundKeep(107.223,-302.717,47.93,4.077,.23986)
 groundKeep(133.283,-303.28,7.177,19.073)
 for(let [j,x] of [69.414,75.842,82.151,88.295,94.773,120.715,127.412,133.734].entries()){
    const z=edge(x)+5.386
    tree(x,z,8.741+1.343*sin(1.686*j),.574+j*.047,{trunk:1.074,crown:.915})
    for(let u of [-1.973,2.184])if(j%2||u>0){
      const px=x+u,v=edge(px)+6.544
      B(px,v,.018,.142,.147,1.059,0x41453f,6)
      B(px,v,1.073,.186,.188,.092,0x2e3330,6)
      B(px,v,.762,.153,.158,.298,0xf3f1de,84)
      for(let s of duo)B(px+s*.041,v-.074,.75,.022,.033,.328,0x4b514e,6)
    }
 }
 function trim(x,z,len,w,h){
   const n=ceil(len/.954)
   for(let j=0;j<n;j++){
     const a=x+(j+.5)*len/n
     const v=z+cos(j*1.613)*.036
     B(a,v,.106,.123,.108,.626,0x534931,6)
     B(a,v,.451,len/n+.058,w,h-.417+.048*cos(j*2.71),0x4b6632,2,0,.056*sin(j*.722))
     B(a,v+.061,h-.018+.058*cos(1.877*j),len/n*.973,w*.923,.152,0x6e903f,2)
   }
 }
 trim(68.722,-295.337,24.517,.84,.934)
 trim(119.094,-296.185,1.795,.829,1.083)
 trim(123.568,-299.984,10.837,.906,.992)
 for(let [x,z]of [[72.826,-296.161],[89.244,-296.74],[93.515,-296.966],[130.519,-297.683]]){
    tree(x,z,3.791,.495,{trunk:.729,crown:.922})
 }
 for(let x of [68.406,129.427]){
   at(x,edge(x)+.725,0,()=>dushuHydrant(0,0),.207)
 }
 // 20:39–20:46 五只正对巷道的蓝桶，后排两只转向，西侧灰色投放箱旁是带子锁扣。
 function bin(x,z,a){
   at(x,z,a,()=>{
     for(let s of duo){
       B(s*.283,-.266,.014,.127,.193,.211,0x36383a,6)
       B(s*.273,.235,.022,.099,.155,.116,0x454951,6)
     }
     B(0,0,.086,.649,.703,.363,0x1c5d9c,6)
     B(0,.018,.406,.714,.757,.625,0x1c6ca9,6)
     B(0,.038,.993,.779,.814,.092,0x2172b5,6)
     B(0,.038,1.067,.755,.795,.081,0x307fb3,6)
     B(0,-.393,1.019,.618,.124,.092,0x2a5979,6)
     B(0,.451,.905,.192,.129,.173,0x272e35,6)
     for(let i=0;i<10;i++){
       const t=i*TAU/10
       B(.112*sin(t),.4,.582+.115*cos(t),.053,.014,.047,0x8dcec9,6)
     }
   },.058)
 }
 for(let k of [0,1,2,4,5])bin(98.237+.035*sin(k),-301.613+.861*k,-H+.047*sin(k*4))
 for(let k=0;k<2;k++)bin(96.518+k*.841,-297.242,.091*k)
 at(98.215,-299.031,-H,()=>{
   B(0,0,.054,.736,.715,.981,0x666d6d,6)
   B(0,0,1.028,.762,.74,.065,0x929490,6)
   B(0,.36,.469,.68,.035,.408,0xb9bcb7,6)
   B(0,.363,.902,.523,.044,.09,0x31383d,6)
 })
 // 白色 SUV 朝向东侧卷门，后挡边立两只黑白锥桶。保留常设设施，省去临时废料和围挡。
 at(113.248,-302.802,-1.972,()=>dushuParked(0,0,0,0xe2e5e3,true),.049)
 for(let [x,z]of [[116.104,-305.385],[117.063,-303.461]]){
  B(x,z,.058,.45,.44,.098,0x303335,6)
  for(let j=0;j<5;j++){
   const w=.324-.049*j
   B(x,z,.128+j*.167,w,w,.172,j%2?0xe1e0d9:0x343637,6)
  }
 }
 for(let [x,z]of [[97.643,-301.653],[97.64,-299.573]]){
   B(x,z,.063,.298,.311,.081,0x6e6c61,6)
   B(x,z,.108,.052,.049,.76,0x939489,6)
 }
 for(let j=0;j<6;j++){
    const x=97.64,z=-301.653+j*2.08/6,v=z+2.08/6
    const y=.848-.25*sin(PI*j/6),Y=.848-.25*sin(PI*(j+1)/6)
    overheadBar(x,z,y,x,v,Y,.044,j%2?0xb14d49:0xe1d6cd)
 }
 // 短灰砖围墙从库房东侧折入，浅色后勤门只露半边。
 B(119.667,-296.583,-.022,4.514,.31,3.243,0x828079,11)
 B(117.537,-295.512,.001,.267,2.195,3.243,0x7f817d,11)
 B(119.667,-296.583,3.183,4.578,.432,.162,0x9f9f95,6)
 B(117.537,-295.512,3.189,.387,2.215,.162,0x9c9d92,6)
 B(118.768,-296.746,.071,1.517,.189,2.676,0xb1af9f,6)
 B(118.769,-296.846,.147,1.362,.041,2.533,0x98988f,6)
 B(118.305,-296.883,1.036,.265,.068,.046,0x74746a,6)
 for(let x of [119.913,120.068,120.223,120.378,120.533,120.688])B(x,-296.752,2.044,.046,.053,.467,0x555855,6)
 seed=prior
}

// 一期食堂。照片里的两组生鲜柜夹在楼梯间，柜门朝中间的灰砖通道。
function dushuCanteenMarket(){
 const save=seed
 seed=743479
 function fresh(x,z,a,n){
   at(x,z,a,()=>{
    const cells=n*.548,w=cells+.104
    B(0,0,.395,w+.074,.664,.187,0x444e4a,6)
    B(0,0,.564,w,.649,2.256,0x387044,6)
    B(0,.074,2.789,w+.104,.916,.061,0xb6c3a9,6)
    B(0,-.121,2.852,w*.29,.473,.309,0xa9a99e,6)
    for(let j=-3;j<=3;j++)B(j*.157,.126,2.924,.069,.045,.139,0x757d71,6)
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*.548
      if(i===floor(n*.5)){
        B(u,.342,.618,.518,.107,2.122,0x76ac42,6)
        B(u,.417,1.563,.401,.092,.538,0x3e5144,6)
        B(u,.467,1.694,.351,.055,.324,0x67aebe,8)
        B(u,.413,1.272,.311,.106,.241,0xd9dba9,6)
        for(let j=-1;j<=1;j++)B(u+j*.093,.454,.722,.049,.048,.275,0x56833d,6)
        continue
      }
      for(let j=0;j<4;j++){
        const y=.597+j*.539
        B(u,.351,y,.539,.094,.531,[0x7fb43b,0x74ac32,0x81b93d,0x77b449][(i+3*j)%4],6)
        B(u+(i%2?1:-1)*.193,.401,y+.159,.049,.058,.187,0x314d2b,6)
        if((i+j)%3===1){
         const col=[0xf0b147,0xd35b46,0xd8688f,0x86c1c6][(i+j*3)%4]
         B(u,.412,y+.226,.187,.021,.113,col,6)
         B(u+.017,.417,y+.19,.117,.022,.191,col,6)
         B(u-.046,.416,y+.353,.084,.027,.061,0x3d7938,6)
        }
      }
    }
    for(let j of [-1,0,1]){
      const u=j*w*.328
      B(u,.427,2.352,1.522,.045,.342,0xdce2c9,6)
      lettering(u,.465,2.525,'食行生鲜',1.229,.259,0x478143)
    }
   })
 }
 fresh(272.837,-157.734,H,12)
 fresh(285.143,-158.038,-H,13)
 // 压在净空以外的两只不锈钢立式公告架，背面能见到横撑。
 at(284.026,-157.761,-H,()=>{
  for(let j of [-1,1]){
    const u=j*1.362
    B(u,0,.903,2.583,.074,1.386,0x829093,6)
    for(let s of duo){
      B(u+s*1.25,0,.411,.062,.068,1.948,0xa5adaa,6)
      B(u+s*1.25,0,.416,.097,.661,.084,0x909593,6)
    }
    for(let i=0;i<4;i++){
      B(u+(i-1.5)*.593,.051,1.047,.524,.049,1.124,0xf0efe1,6)
      for(let k=0;k<3;k++)B(u+(i-1.5)*.593,.083,1.48+.253*k,.374,.026,.029,k===2?0x9b5648:0x89968b,6)
    }
  }
 })
 // 门口的两排白柱、居中的小块深色拼砖与薄板天花。通道从两排柜子之间穿过。
 for(let x of [274.142,283.296])for(let z of [-162.654,-153.491]){
   for(let j=0;j<4;j++){
     B(x,z,.409,.734,.296,4.052,0xc9cec8,12,-.864,j*PI*.25)
     B(x,z,.421,.792,.334,.229,0x767b74,6,0,j*PI*.25)
   }
   if(z< -160){
     B(x,z-.388,.596,.763,.051,1.31,0x277b48,6)
     at(x,z,PI,()=>lettering(0,.437,1.268,'入口',.939,.39,0xe4f7d5,true))
   }
 }
 for(let i=-2;i<=2;i++){
   const x=279.012+i*2.63
   if(i!==0)B(x,-157.602,4.408,.041,13.464,.051,0x989992,6)
   for(let j=0;j<5;j++)B(x,-163.708+j*2.881,4.408,2.639,.041,.049,0x9da19d,6)
 }
 // 入口两边窄栏只沿侧墙设置，左侧靠架空层出口折回。
 for(let x of [272.621,285.449])for(let [l,r]of [[-165.381,-161.662],[-154.131,-151.087]]){
   const n=ceil((r-l)/.937)
   for(let j=0;j<=n;j++){
      const z=lerp(l,r,j/n)
      const y=z< -164.5?.157:z> -151.35?.231:.398
      B(x,z,y,.074,.083,1.622-y,0x939d9b,6)
   }
   for(let y of [.778,1.103,1.556])B(x,(l+r)*.5,y,.069,r-l,.065,0xb3b7b5,6)
 }
 // 西南面窗后的深蓝色 5G 营业点，卷帘旁有两台叠放的空调。下层临街展示不延入室内。
 at(262.426,-145.966,H,()=>{
   B(0,-.183,.011,10.072,.429,4.414,0xd6d6ce,6)
   B(-2.269,.101,.026,5.034,.264,3.472,0x435c64,121,.467)
   for(let i=-2;i<=2;i++)B(-2.269+i*1.182,.254,.069,.066,.091,3.357,0x687679,6)
   B(-2.269,.274,1.433,4.991,.058,.134,0x718e96,6)
   B(-2.269,.276,3.054,5.011,.062,.081,0xb1babd,6)
   B(-2.269,.253,3.52,5.094,.268,.887,0x244e83,6)
   B(-.674,.389,3.534,1.919,.047,.854,0xcfc8bd,6)
   lettering(-3.123,.416,3.974,'中国电信',2.973,.487,0xeff5ff,false,true)
   lettering(-.697,.431,3.982,'5G',.95,.451,0x694d7d)
   B(2.121,.087,.234,3.142,.193,3.356,0xd8dcd7,6)
   for(let y of [1.346,2.598])B(2.121,.207,y,3.121,.042,.112,0x5393aa,6)
   for(let i=0;i<4;i++)B(.614+i*1.011,.184,.214,.043,.044,3.358,0xa6aaa7,6)
   for(let j=0;j<2;j++){
     const y=.021+1.162*j
     B(4.374,.31,y,1.004,.611,1.147,0xa5a8a1,6)
     B(4.238,.647,y+.214,.649,.081,.753,0x43494a,6)
     for(let k=-2;k<=2;k++)B(4.234,.702,y+.536+.134*k,.676,.027,.026,0x7a8b87,6)
   }
 })
 seed=save
}

function dushuMealBand(x,z,a,w,caption){
 at(x,z,a,()=>{
   const green=0x248351,paper=0xe4f0df
   B(0,0,3.795,w,.331,1.123,0x51565b,6)
   B(0,.182,3.87,w-.061,.114,.995,green,6)
   for(let y of [3.864,4.84])B(0,.258,y,w-.034,.052,.031,0xd0d7c4,6)
   kitchenCrest(.672-w*.5,.302,4.348,.774)
   const short=w<15
   if(!short){
      lettering(2.885-w*.5,.32,4.386,'苏州大学',3.47,.543,paper,false,true,true)
      B(2.88-w*.5,.288,3.995,3.371,.043,.036,0xb2cfba,6)
   }
   const across=short?w-2.096:w*.586
   lettering(short?.493:-.527,.323,4.342,caption,across,short?.647:.802,paper,false,true)
   if(!short){
      for(let j=0;j<15;j++){
        const px=w*.32+j*.424
        B(px,.317,4.117,.216,.046,.213+.118*cos(j*.93),0xabceac,6)
      }
   }
 })
}
// 26:01–26:14 红色跑马屏装在树带里，下面是两扇带蓝边的验收公示灯箱。
// 屏幕文字和照片看不清的部分留作段落，不配新的活动标题或电话号码。
function dushuMealApproach(){
 const before=seed
 seed=893121
 groundKeep(276.245,-159.857,15.448,15.639)
 groundKeep(281.56,-148.982,14.716,9.153)
 groundKeep(317.521,-141.057,42.392,6.332)
 for(let [x,z,h]of [[269.095,-176.49,8.267],[273.092,-176.594,7.926],[265.839,-175.941,7.916],[273.239,-172.482,8.853],[272.523,-167.799,7.683],[272.012,-138.418,9.101],[291.159,-140.531,8.951]]){
   tree(x,z,h,.511,{crown:.911,trunk:.935})
 }
 for(let i of [-1,1]){
   at(274.595,-173.984+i*2.081,1.463,()=>{
     for(let s of duo)B(s*1.803,0,.078,.202,.29,3.728,0x4b403b,6)
     B(0,0,.978,3.977,.192,2.836,0x4a3633,6)
     B(0,.037,3.704,4.074,.523,.205,0x5d4940,6)
     B(0,.14,2.923,3.865,.117,.618,0x592229,6)
     for(let r=0;r<2;r++)for(let j=-9;j<=9;j++){
       if((j+3*r+i)%8===1)continue
       const u=j*.187-.017
       B(u,.208,3.031+r*.272,.153,.017,.088+.056*cos(j*i*5.713),0xfa8158,8)
       if(abs(j)%4!==1)B(u+.031,.214,3.143+r*.272,.051,.016,.083,0xffbe8d,8)
     }
     B(0,.127,1.139,3.766,.067,1.602,0xb9e4e9,8)
     B(0,.17,1.161,3.743,.037,.118,0x317ca0,8)
     for(let j=-3;j<=3;j++){
       const x=j*.506
       B(x,.186,2.428,.349,.027,.106,0x5599bd,6)
       for(let k=0;k<3;k++)B(x,.18,1.712+k*.184,.334+.089*sin(j+k),.022,.044,0x668797,6)
       B(x,.183,1.377,.348,.024,.181,j%2?0x539299:0x7b9863,6)
     }
   })
 }
 // 树下的车架与蓝桶都退在灰砖外沿，在操场一侧留出整道车口。
 for(let [x,z,n]of [[288.679,-167.283,7],[270.106,-166.834,5],[266.824,-143.944,4],[299.573,-139.134,3]]){
   for(let j=0;j<n;j++){
    const u=(j-(n-1)*.5)*1.018
    parkedCycle(x+u,z+.254*sin(j*.913),-H+.187*cos(j*1.493),[0x643638,0x566375,0x363e43,0xb4ac95][j%4],j%3===1)
   }
 }
 for(let j=0;j<2;j++){
   const x=274.889-j*.782
   B(x,-168.694,.069,.714,.734,1.014,0x2067a3,6)
   B(x,-168.694,1.034,.748,.765,.125,0x266fb1,6)
   B(x,-168.356,.73,.168,.096,.219,0x374552,6)
   for(let s of duo)B(x+s*.251,-168.806,.016,.113,.18,.147,0x343535,6)
 }
 dushuCone(275.456,-170.072,.069)
 seed=before
}

// 24:47–25:23 北侧宿舍南墙是连续的浅色车棚，中间一条笔直的混凝土窄路。
// 货车停在食堂墙边，照相时已靠实，轮胎和黑色卷起的布篷都画在后车架上。
function dushuSupplyStreet(){
 const old=seed
 seed=418566
 groundKeep(242.42,-190.676,57.63,9.938)
 reserve(242.118,-190.765,57.554,9.223)
 groundKeep(245.823,-174.995,29.202,5.389)
 const colors=[0x424850,0x87494a,0x4d7180,0x7d6a5c,0x576567,0xdee4de,0x375564]
 function rack(x,r,z){
   const center=(x+r)*.5,w=r-x,L=1.914
   const pane=6
   function h(f){return 2.732+.658*(1-f*f)}
   // 共轴的拱面由连续截面构成，灰边沿两侧扣到白框。
   for(let j=0;j<pane;j++){
     const f=2*j/pane-1,g=f+2/pane,y=h(f),v=h(g)
     const q=(f,a)=>[a,h(f),z+L*f]
     const p=[q(f,x),q(g,x),q(g,r),q(f,r)]
     const dy=(y-v)/(L*(g-f)),inv=1/hypot(1,dy)
     landQuad(...p,[0,inv,dy*inv],j%2?0xc3bdad:0xc3c1b3,6)
     landQuad(...p.map(([x,y,z])=>[x,y-.106,z]).reverse(),[0,-inv,-dy*inv],0xb3ae9e,6)
   }
   for(let s of duo){
    B(center,z+s*L,2.518,w+.13,.136,.257,0x9f9c92,6)
    B(center,z+s*L,2.731,w+.219,.186,.113,0xdddcd4,6)
   }
   const groups=round(w/4.86)
   for(let i=0;i<=groups;i++){
    const a=lerp(x,r,i/groups)
    for(let s of duo){
      B(a,z+s*(L-.348),.015,.147,.146,2.891,0xd2d6d3,6)
      B(a,z+s*(L-.348),.028,.274,.283,.32,0x959990,6)
      overheadBar(a,z+s*(L-.348),2.103,a,z+s*.794,3.057,.092,0xb6b6af)
    }
    for(let j=0;j<pane;j++){
      const f=2*j/pane-1,g=f+2/pane
      overheadBar(a,z+L*f,h(f)-.029,a,z+L*g,h(g)-.029,.153,0xe2e2d9)
    }
   }
   const n=floor((w-.856)/1.147)
   for(let j=0;j<n;j++){
     const u=lerp(x+.536,r-.523,(j+.5)/n)
     if(j%8===5||mobile&&j%6===1)continue
     at(u,z+.495*sin(j*4.855),H+.154*sin(j*1.788),()=>{
       parkedCycle(0,0,0,colors[(j+round(x))%colors.length],j%4!==2)
     },.038)
   }
 }
 rack(215.962,232.317,-191.203)
 rack(239.742,253.014,-191.203)
 rack(255.63,266.173,-191.214)
 for(let [x,z,n,a]of [[233.644,-191.168,4,0],[238.359,-191.163,4,PI],[263.684,-187.921,4,-H],[224.532,-187.686,4,H]]){
   for(let j=0;j<n;j++){
     let u=(j-(n-1)*.5)*1.137
     at(x+u*sin(a),z+u*cos(a),a+.084*cos(j*3.15),()=>{
       parkedCycle(0,0,0,colors[(j+2)%colors.length],j%3!==0)
     },.041)
   }
 }
 // 回收点旁是一个竖向的红白公益灯箱，背面为两根黑钢肋。
 at(257.921,-187.961,-1.364,()=>{
   for(let s of duo)B(.748*s,0,.013,.081,.127,3.482,0x48463f,6)
   B(0,0,.417,1.517,.216,3.016,0x433831,6)
   B(0,.132,.537,1.392,.086,2.796,0xe6deca,6)
   B(0,.185,1.826,1.394,.069,1.518,0xae3932,6)
   for(let j=-1;j<=1;j++){
     B(0,.221,2.614+j*.178,j===0?1.145:.71,.027,.099,0xe6d68c,6)
     B(0,.187,1.146+j*.311,j===0?.79:1.171,.03,.074,0x8b7976,6)
   }
 })
 at(241.368,-175.707,0,()=>dushuTricycle(true),.053)
 for(let [x,z]of [[239.04,-174.032],[240.231,-174.03],[248.674,-174.414]]){
   at(x,z,H+.113,()=>parkedCycle(0,0,0,0x537b83),.067)
 }
 for(let x of [221.378,227.355,232.547,251.26,257.047,262.352]){
   tree(x,-176.311+.363*cos(x),9.024+.917*sin(x*3.417),.648,{trunk:.766,crown:.914})
 }
 for(let x of [213.882,216.285,218.768]){
   B(x,-187.727,.164,1.864,1.779,.964,0x4e7535,2)
   B(x,-187.727,.579,1.571,1.551,.941,0x5c823d,2)
   B(x-.148,-187.722,1.371,1.226,1.226,.338,0x819740,2)
 }
 seed=old
}
