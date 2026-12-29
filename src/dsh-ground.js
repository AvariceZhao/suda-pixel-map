// 独墅湖手工地表。保留广场原有拼花和分道线，让它们沿真实变坡后的三角面铺开。
function dushuLandform(){
 const g=facets,soil=0x886544,sill=0xc5bca9,earth=105
 const up=(x,a,b)=>clamp((x-a)/(b-a),0,1)
 const span=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j/n,j))
 // 有坡的面共享顶点。仅在不同材质交界和路缘锐边断开法线。
 let first=g.i.length
 function surface(rows,k=20,c=0xffffff,project=null){
  const start=g.p.length/3,n=rows[0].length,col=rgb(c)
  function tri(a,b,d){
   const p=g.p,i=3*a,j=3*b,l=3*d
   const X=p[j]-p[i],Y=p[j+1]-p[i+1],Z=p[j+2]-p[i+2]
   const x=p[l]-p[i],y=p[l+1]-p[i+1],z=p[l+2]-p[i+2]
   const det=Z*x-X*z
   if(abs(det)<1e-7)return
   const nx=(Y*z-Z*y)/det,nz=(X*y-Y*x)/det
   for(let q of [i,j,l]){g.n[q]+=nx;g.n[q+1]++;g.n[q+2]+=nz}
   if(det>0)g.i.push(a,b,d)
   else g.i.push(a,d,b)
  }
  for(let row of rows)for(let [x,y,z] of row){
   g.p.push(x,y,z);g.n.push(0,0,0)
   g.c.push(...col,k);g.code.push(0,k===20?site:0)
   const [u,v]=project?project(x,z):[x,z]
   g.uv.push((u-current.cx)/current.texSize+.5,.5-(v-current.cz)/current.texSize)
  }
  for(let j=1;j<rows.length;j++)for(let i=1;i<n;i++){
   let d=start+j*n+i,a=d-n-1
   if((i+j)%2){tri(a,a+1,d);tri(a,d,d-1)}
   else{tri(a,a+1,d-1);tri(d-1,a+1,d)}
  }
  for(let i=3*start;i<g.n.length;i+=3){
   let h=hypot(g.n[i],g.n[i+1],g.n[i+2])
   if(h===0)g.n[i+1]=1
   else{g.n[i]/=h;g.n[i+1]/=h;g.n[i+2]/=h}
  }
 }
 // 放小块石、草丛和树穴时直接读本段已建表面的高度，避开与地形脱节的底托。
 function height(x,z){
  const p=g.p,I=g.i
  let h=0
  for(let l=first;l<I.length;l+=3){
   const a=I[l]*3,b=I[l+1]*3,c=I[l+2]*3
   if(x<min(p[a],p[b],p[c])||x>max(p[a],p[b],p[c]))continue
   const u=p[b]-p[a],v=p[b+2]-p[a+2],m=p[c]-p[a],n=p[c+2]-p[a+2]
   const s=x-p[a],t=z-p[a+2],r=u*n-v*m
   const f=(s*n-t*m)/r,q=(t*u-s*v)/r
   if(f>=-.0001&&q>=-.0001&&f+q<=1.0001)h=max(h,p[a+1]+f*(p[b+1]-p[a+1])+q*(p[c+1]-p[a+1]))
  }
  return h
 }
 function tuft(x,z,w,t){
  const h=height(x,z)
  for(let j=0;j<3;j++){
   const u=x+.39*w*cos(t+j*2.02),v=z+.39*w*sin(t+j*2.02)
   B(u,v,max(.003,h-.163),w*(.28+.079*j),w*.227,.154+w*(.347+.13*cos(4*t+j)),[0x749434,0x87a248,0x658143][j],38,0,t+j)
  }
 }
 // 树下露土沿树干收高，外圈不规则，树根压在坡上。给雨水留弧形浅槽。
 function root(x,z,r,t){
  const h=height(x,z)
  let edge=span(10,(p,j)=>{
   const a=p*TAU+t,m=r*(.93+.18*cos(j*PI)+.074*cos(3*a))
   const u=x+m*cos(a),v=z+.787*m*sin(a)
   return [u,height(u,v)+.023,v]
  })
  const inside=edge.map(([u,y,v],j)=>[lerp(x,u,.59),lerp(h,y,.59)+.078+.019*sin(t+j*PI),lerp(z,v,.59)])
  const stem=edge.map(([u,y,v])=>[lerp(x,u,.093),h+.123,lerp(z,v,.093)])
  surface([edge,inside,stem],earth,soil)
  surface([edge,edge.map(([u,y,v])=>[lerp(x,u,1.13),.003,lerp(z,v,1.13)])],earth,0x796044)
  for(let i=1;i<10;i+=3){
   const [u,y,v]=inside[i]
   overheadBar(x,z,h+.16,u,v,y+.016,.094,0x725039)
  }
 }
 // 岸边树和行道树的根颈比草面略高，土色在坡脚自然收进草层。
 function collar(x,z,r,deep=1){
  const t=x*.663+z*.517,h=height(x,z)
  const ring=span(8,(p,j)=>{
   const a=p*TAU+t,m=r*(1.006+.148*cos(j*PI)+.073*cos(3*a))
   const u=x+m*cos(a),v=z+deep*m*sin(a),b=height(u,v)
   const U=lerp(x,u,.756),V=lerp(z,v,.756),y=height(U,V)
   return [[u,max(-.024,b-.073),v],[U,y+.079+.04*cos(5*a),V],[x,h+.176,z]]
  })
  surface(ring,earth,sin(t)>.33?0x856340:0x78563b)
  for(let i of [1,5]){
   const [u,y,v]=ring[i][1]
   overheadBar(x,z,h+.208,u,v,y+.019,.124,0x68462f)
  }
 }
 function sedge(x,z,w,t){
  // 岸滩莎草错开生长，分为浅色叶尖和深色叶鞘，底端沿坡面埋深。
  for(let j=0;j<5;j++){
   const a=t+j*2.397,u=x+.367*w*cos(a),v=z+.397*w*sin(a)
   const h=height(u,v),l=w*(.209+.468*(.5+.5*cos(j+3*t)))
   B(u,v,h-.125,w*(j%2?.163:.259),w*.169,.122+l,[0x698348,0x9aa853,0x587641,0x93a248,0x617e35][j],j%2?104:38,0,a)
   if(j===1||j===4)B(u,v,h+l-.056,w*.147,w*.127,w*.182,0xafb959,j===1?106:38,0,a)
  }
 }
 // 按相邻两段道路的夹角对接横断面，弯道没有重叠端帽。
 function profile(line,levels,loop=false,k=20,c=0xffffff){
  const n=line.length-1
  const norm=([x,z],[u,v])=>{const h=hypot(x-u,z-v);return [(z-v)/h,(u-x)/h]}
  const rows=line.map(([x,z],j)=>{
   const a=norm(line[j?j-1:loop?n-1:0],line[j||loop?j:1])
   const b=norm(line[j===n&&!loop?n-1:j],line[j<n?j+1:loop?1:n])
   const div=max(.786,1+a[0]*b[0]+a[1]*b[1])
   return levels.map(([r,y])=>[x+(a[0]+b[0])*r/div,!loop&&(j===0||j===n)?.011:y,z+(a[1]+b[1])*r/div])
  })
  surface(rows,k,c)
 }
 // 用控点列限定土坡两端。中心草坪的修剪色带延续到地形边界。
 function field(xs,ts,bounds,grade,k=20,c=0xffffff,project=null){
  surface(xs.map(x=>{
   const [a,b]=bounds(x)
   return ts.map(t=>{
    const z=lerp(a,b,t),d=min(z-a,b-z,x-xs[0],xs[xs.length-1]-x)
    return [x,d<.001?.014:grade(x,z,d,t),z]
   })
  }),k,c,project)
 }
 function squareGreen(){
  first=g.i.length
  groundKeep(0,-103.64,81.92,88.893)
  const xs=[1.27,2.57,3.31,3.938,4.474,4.66,5.593,6.778,7.97,10.648,14.568,18.127,21.572,22.74,27.695,31.946,34.69,36.28,37.473]
  const spanX=[...xs.map(x=>-x).reverse(),0,...xs]
  for(const south of [false,true]){
   const edges=x=>{
    const av=abs(x),circle=max(1.694,sqrt(max(0,17.821-x*x)))
    if(!south)return [-136.484,-112-circle]
    const fan=-57.866-sqrt(max(0,63.75-(x+.044)**2))
    return [-112+circle,min(x>22?-62.834:-59.31,min(-67.564+up(av,5.488,8.097)*8.254,fan))]
   }
   field(spanX,[0,.034,.096,.205,.362,.547,.75,.893,.966,1],edges,(x,z,d,t)=>{
    // 缓排水拱面、两侧树行下较高的肩部，旗台、圆心拼花和弧形铺地四周落平。
    const ridge=(.325+.087*cos(z*.447))*up(abs(x),27.6,34.5)
    const h=.166+.158*sin(PI*t)+.065*sin(.249*x+.094*z)+.065*sin(.363*z+.07*x)+ridge
    return .026+up(d,0,2.233)*h
   })
  }
  for(let side of duo){
   // 旗座两翼在垂直转角处分网，细长三角面不会斜穿台基。
   const apron=xs.slice(4)
   field(side>0?apron:apron.map(x=>-x).reverse(),[0,.184,.484,.793,1],x=>[-142.182,-136.484],
    (x,z,d)=>.016+up(d,0,2.066)*(.246+.094*sin(.218*x+side)+.131*up(abs(x),28,35)))
   // 铺石止于草坪外缘，沿树行断开并接上两端的小路。
   for(let i=0;i<3;i++){
    let x=side*(37.998+1.337*i)
    B(x,-112,.005,1.322,2.723,.052,0xddd6c4,stone)
    for(let u of duo)B(x,-112+u*1.437,.006,1.322,.142,.06,0xbab298,stone)
   }
   // 草坪下的浅土坡和路边排水浅槽均在树行以内，现有木凳不抬高。
   for(let [a,b] of [[-141.887,-114.64],[-109.462,-59.479]]){
    let count=round((b-a)/2.477)
    const rows=span(count,(t,j)=>{
     const z=lerp(a,b,t),p=.17+.11*sin(z*.723+side)+.096*cos(z*1.569)
     return [[37.476,.014],[37.836,.123],[38.592,.237+p*.328],[39.255,.173+p*.324],[39.88,.088],[40.384,.016]].map(([x,y])=>[side*x,j&&j<count?y:.014,z])
    })
    // 延续中心草地原有草纹和季节色。东南角避开底图停车位。
    surface(rows,20,0xffffff,(x,z)=>[x,x>0&&z>-65?-65+(z+65)*.19:z])
    for(let j=0;j<count;j++){
     const z=lerp(a,b,(j+.5)/count)
     if(abs(abs(z)-124.126)<2.83||abs(abs(z)-99.22)<2.833||abs(abs(z)-75.14)<2.88)continue
     B(40.561*side,z,.004,.313,(b-a)/count-.026,.128,j%3?0xbdb59c:0xb3ac96,stone)
    }
   }
   for(let z of [-133.7,-128.58,-118.9,-102.1,-94.67,-86.64,-78.45,-69.6])
    tuft(37.672*side,z+.72*side,.538+.11*cos(z),z)
  }
  // 小路用实铺的边石扼住两侧土坡，原有拼花和圆心仍然可见。
  for(let s of duo){
   for(let j=0;j<17;j++){
    const x=s*(5.197+j*1.946)
    B(x,-112,.003,1.924,2.731,.074+.006*sin(j*.7),j%4?0xe3decf:0xded7c7,stone)
    for(let u of duo){
     B(x,-112+u*1.459,.002,1.924,.177,.119,j%5?0xbab197:0xb4ac98,stone)
     if(j===1||j===4||j===12||j===15)
      tuft(x+s*.347,-112+u*1.868,.477+.123*sin(x+u),x)
    }
   }
  }
  for(const [x,z,r] of busy){
   if(abs(x)<38.19||abs(x)>39.838||z<=-141.9||z>=-60.937)continue
   collar(x,z,min(1.129,1.053+.094*sin(z)),1.163)
  }
  // 旗杆四周有整齐的横向石阶。低于底层旗座，外侧做短收分。
  for(let j=0;j<6;j++)
   B(0,-142.203+j*1.014,.004,8.802,.991,.059+.008*j,j%2?0xd2c9b5:0xe2dacc,stone)
  for(let s of duo)for(let j=0;j<10;j++){
   const x=s*(6.232+j*3.346)
   B(x,-143.594,.003,3.328,2.206,.059,j%3?0xc9bea9:0xc4b9a3,stone)
   for(let u of duo)B(x,-143.593+u*1.214,.004,3.331,.206,.082,0xb1a48c,stone)
  }
 }
 // 略向外撇的石砌树池。四个斜切角让出通行面，内侧能看到压顶、土面和浅沟的落差。
 function edgedBed(x,z,w,d,a,rise,slant=0,colour=0x859849){
  const b=w*.5,l=d*.5
  function ringAt(gap,h){
   const u=b-gap,v=l-gap,r=min(.473,v*.384)
   const points=[[-u+r,-v],[u-r,-v],[u,-v+r],[u,v-r],[u-r,v],[-u+r,v],[-u,v-r],[-u,-v+r],[-u+r,-v]]
   return points.map(([p,q])=>{
    q+=slant*p
    return [x+p*cos(a)+q*sin(a),h,z-p*sin(a)+q*cos(a)]
   })
  }
  const rim=min(.267,l*.173)
  surface([ringAt(.005,-.021),ringAt(.018,rise-.063)],6,0x918776)
  surface([ringAt(.018,rise-.063),ringAt(.053,rise),ringAt(rim,rise),ringAt(rim+.024,rise-.117)],6,sill)
  const pad=ringAt(rim+.024,rise-.117)
  const high=ringAt(rim+.178,rise-.044)
  const heart=high.map(([u,h,v])=>[lerp(x,u,.38),rise+.017,lerp(z,v,.38)])
  surface([pad,high,heart],colour===soil?earth:10,colour)
  face(heart.slice(0,-1),[0,1,0],colour,colour===soil?earth:10)
 }
 function courtGate(){
  first=g.i.length
  groundKeep(0,-279.053,29.55,45.804)
  // 7 至 9 秒的北门航拍里，广场端部是两翼外张的花坛，植被隔着几排石板向南接上图书馆。
  for(let s of duo){
   groundKeep(27.51*s,-263.55,24.928,13.867)
   groundKeep(26.086*s,-284.68,22.593,5.93)
   edgedBed(25.699*s,-284.252,20.578,4.476,0,.34,0,soil)
   edgedBed(20.891*s,-263.595,10.271,8.966,0,.416,-s*.157,soil)
   edgedBed(31.585*s,-262.791,9.333,7.524,0,.388,-s*.142,0x718441)
   for(let j=-3;j<=3;j++){
    const x=20.882+1.244*j
    for(let k=0;k<3;k++){
     const z=-264.746-.157*(x-20.882)+(k-1)*1.711
     B(x*s,z,.314,1.258,1.764,.554+.032*sin(x*k+s),k===1?0x734339:0x783c38,2,0,.157*s)
     B(x*s,z,.831,1.182,1.694,.133+.06*cos(j*1.42-k),k===1?0x9e5844:0x804040,2,0,.157*s)
    }
    const u=31.542+j*1.027
    B(u*s,-264.162-.142*(u-31.585),.316,1.037,2.459,.567+.047*sin(j),j%2?0x688237:0x728d3b,2,0,.142*s)
   }
   // 原有树阵脚下留深色凹缝，内圈压在人行铺地上。
   for(let j=0;j<4;j++){
    const x=s*15.448,z=-299.468+j*4.755
    for(let sg of duo){
     B(x+sg*1.253,z,.003,.119,2.637,.081,0x837867,stone)
     B(x,z+sg*1.256,.003,2.388,.134,.091,0x958e7d,stone)
    }
   }
  }
  // 入门石铺向左右散水，抵达两端时自然放低，中心继续保留原图的接缝。
  const zed=[-301.64,-300.697,-298.031,-295.664,-292.048,-288.432,-284.816,-281.197,-278.64,-276.744,-271.328,-265.912,-260.496,-257.61,-256.439]
  surface(zed.map((z,j)=>[-14.246,-13.959,-11.941,-7.783,-3.544,0,3.544,7.783,11.941,13.959,14.246].map(x=>{
   let h=.026+(.151-.095*abs(x)/14.246)*up(min(z-zed[0],zed[zed.length-1]-z,14.246-abs(x)),0,1.75)
   return [x,j&&j<zed.length-1?h:.014,z]
  })))
  for(let s of duo){
   for(let j=0;j<14;j++){
    let z=-299.957+j*3.105
    B(s*14.037,z,.004,.288,3.083,.074,j%3?0xb5b1a9:0xb1a699,stone)
   }
   // 从校门到花池之间有两带密树，树下原为统一的前场铺装。
   for(let north of [true,false]){
    const x0=north?18.04:16.311,x1=47.968,z0=north?-300.737:-281.518,z1=north?-287.051:-269.825
    groundKeep(s*(x0+x1)/2,(z0+z1)/2,x1-x0+.197,z1-z0+.211)
    // 北门原图此处全是石板，植草部分沿用本校中心草坪的草色与纹理尺度。
    field(span(8,t=>lerp(s>0?x0:-x1,s>0?x1:-x0,t)),[0,.079,.341,.679,.936,1],x=>[z0,z1-.069*(abs(x)-x0)],
     (x,z,d)=>.051+up(d,0,2.484)*(.411+.116*cos(x*.625+z*.24)+.13*sin(z*.856)),20,0xffffff,(x,z)=>[x-31*s,z-z0-(north?104:90)])
    // 朝向广场的短石条顺花池折线收边，树下能见到少量裸土。
    const l=z1-z0,n=5
    for(let j=0;j<n;j++)B(s*x0,z0+(j+.5)*l/n,.005,.197,l/n-.032,.154,j%2?0xbab199:0xc0b59c,stone)
    for(let j=0;j<11;j++){
     const dl=(x1-x0)/11,u=(j+.5)*dl
     B(s*(x0+u),z1-.069*u,.002,dl-.012,.198,.152,j%2?0xbab199:0xc0b59c,stone,0,.069*s)
     if(j===1||j===4||j===8)tuft(s*(x0+u),z1-.069*u-.692,.692+.138*sin(u),u)
    }
    for(let [x,z] of busy)if(x*s>=x0+1.1&&x*s<x1-.92&&z>z0+.9&&z<z1-.069*(x*s-x0)-.866){
     collar(x,z,1.12,.933)
     tuft(x-.867,z+.69,.711,x)
    }
   }
  }
 }
 function medicalCourt(){
  first=g.i.length
  // 两院的树池有长有短。按既有影像、树干和铺装边界逐池定位。
  for(const [x,z,w,d] of [[86.553,-274.646,12.32,5.88],[116.184,-272.624,12.32,5.88],
      [80.566,-207.659,4.366,3.121],[101.916,-208.773,4.366,3.121],[125.497,-237.177,3.012,3.274]]){
   groundKeep(x,z,w+.769,d+.769)
   edgedBed(x,z,w,d,0,w>5?.278:.221,0,soil)
   if(w>5){
    // 草团从褐色土床生出。根旁留一圈裸土，压顶的短接缝与院落方向对齐。
    for(let s of duo)for(let j=-2;j<=2;j++){
     const u=x+s*(3.312+.97*j)
     for(let k of duo)tuft(u,z+k*(1.293+.307*sin(x+j*s)),.751+.144*cos(j*5),u+k)
     B(u,z+.211*cos(j*6.542),.177,1.053,1.625,.367+.096*sin(j+x),j%2?0x627f36:0x708a3e,2,0,.121*s)
    }
   }else for(let j=0;j<4;j++)tuft(x+.837*sin(.785+H*j),z+.849*cos(.785+H*j),.413,x+j)
  }
  edgedBed(90.716,-212.672,10.494,2.306,0,.213,0,0x789040)
  groundKeep(90.716,-212.672,10.91,2.764)
  for(let j=-4;j<=4;j++)B(90.716+j*1.016,-212.681,.136,1.035,1.394,.517+.081*sin(j*1.455),j%3?0x618745:0x739645,2)
  for(let [x,z,l] of [[105.663,-273.635,11.829],[90.746,-207.003,8.791]]){
   groundKeep(x,z,4.218,l)
   for(let j=-2;j<=2;j++){
    for(let i=0;i<5;i++)B(x+j*.823,z+l*(i-2)/5,.002,.816,l/5-.023,.057+.013*(2-abs(j)),i%3?0xd0c9b9:0xc8bfae,stone)
   }
  }
 }
 function traceKeep(ps,w){
  for(let j=1;j<ps.length;j++){
   let [x,z]=ps[j-1],[u,v]=ps[j]
   groundKeep((x+u)*.5,(z+v)*.5,hypot(u-x,v-z)+2.461,w,atan2(z-v,u-x))
  }
 }
 function shallowBanks(){
  first=g.i.length
  const shore=current.lakeLoops[0]
  const run=roads.find(q=>q.type===-1&&q.w===4.281)?.ps
  if(run){
   traceKeep(run,5.91)
   profile(run,[[-2.08,.036],[-1.936,.052],[-.761,.079],[.642,.081],[1.91,.049],[2.08,.033]],true)
  }
  // 西岸木栈道、南端窄堤和跨水桥头保持原有高程。
  // 控点取自现有岸线，向陆侧收成三层：潮湿土脚、枯草带、靠跑道的高草岸。
  function bank(points){
   const cut=[]
   for(let i=1;i<points.length;i++){
    const [a,u,v]=points[i-1],[b,m,n]=points[i]
    const [ax,az]=shore[a],[bx,bz]=shore[b],l=ceil(max(hypot(bx-ax,bz-az),hypot(u-m,v-n))/3.519)
    for(let j=i===1?0:1;j<=l;j++){
     const x=lerp(ax,bx,j/l),z=lerp(az,bz,j/l),X=lerp(u,m,j/l),Z=lerp(v,n,j/l)
     const d=hypot(X-x,Z-z),soilEdge=min(.295,(1.443+.263*sin(.713*z+.423*x))/d)
     const shoulder=(.573+.196*sin(.578*x+.17*z)+.145*cos(.856*z))*min(1,.725+.051*d)
     const cap=i===1&&j===0||i===points.length-1&&j===l
     const row=[[0,.016],[soilEdge*.549,.09+.034*cos(z*.9)],[soilEdge,.213+.059*cos(z*.931)],
      [soilEdge+.281*(1-soilEdge),shoulder*.823],[soilEdge+.561*(1-soilEdge),shoulder],
      [.884,.234],[1,.015]].map(([r,h])=>[lerp(x,X,r),cap?.015:max(.014,h*min(1,.241*d)),lerp(z,Z,r)])
     cut.push(row)
    }
   }
   surface(cut.map(q=>q.slice(0,2)),earth,0x886a4c)
   surface(cut.map(q=>q.slice(1,3)),earth,0xae925e)
   // 贴合原图浅滩和草皮的分界，坡肩至跑道之间不再出现材质接缝。
   surface(cut.map(q=>q.slice(2)))
   for(let i=1;i<cut.length-1;i++){
    const pt=cut[i][2],s=sin(pt[0]+pt[2])
    if(i%3===1||s<-.543)sedge(pt[0],pt[2],.922+s*.257,pt[0]*.427)
    else if(i%4)tuft(pt[0],pt[2],.614+s*.21,pt[0]*.427)
    if(s>.216){
     const [u,,v]=cut[i][3]
     tuft(u,v,.779+.171*s,v)
    }
    if(i%3)continue
    const [x,h,z]=cut[i][1]
    B(x,z,.002,.74+.147*s,.585,.194+.041*s,0x8f846d,stone,0,z)
    B(x+.03,z-.012,.162+.041*s,.583,.482,.127,0xada080,6,0,z+.14)
   }
  }
  groundKeep(172.472,-173.51,35.513,25.969)
  groundKeep(169.879,-191.743,25.467,11.829)
  groundKeep(184.163,-137.504,13.921,48.297)
  groundKeep(189.081,-83.795,6.624,40.012)
  groundKeep(171.409,-74.007,11.919,34.419,.38)
  bank([[5,156.867,-161.493],[4,156.899,-165.4],[3,156.979,-172.3],[2,157.201,-179.7],
   [1,159.293,-188.654],[0,166.148,-197.12],[43,174.631,-195.381],[42,181.343,-189.241],
   [41,185.385,-178.1],[40,188.148,-169.1],[39,188.932,-159.8],[38,190.027,-150.7],
   [37,190.185,-142.2],[36,190.431,-132.4],[35,190.447,-122.2],[34,190.231,-113.711]])
  bank([[32,190.816,-101.9],[31,191.238,-94.6],[30,191.588,-87.9],[29,191.944,-80.1],
   [28,192.155,-72.5],[27,192.01,-67.1],[26,191.678,-65.128]])
  bank([[16,162.213,-87.23],[17,163.895,-81.9],[18,166.515,-75.3],[19,169.168,-68.5],
   [20,170.584,-65.1],[21,175.346,-58.717]])
 }
 function shoreTrees(){
  for(const [x,z,r] of busy){
   if(x<155.894||x>191.991||z<=-193.131||z>=-66.739)continue
   if(x<185.91&&x>163.29&&z>-143&&!(abs(x-166.4)<.014&&z<-84))continue
   const h=height(x,z)
   if(h<.013)continue
   const radius=x>188.572?1.065:1.222
   collar(x,z,radius,1.242)
   tuft(x+(x>181?-.947:.955),z+.391,.783+.173*cos(z),z)
   if(cos(z)>.174)tuft(x+(x>181?-.662:.618),z-.745,.624,x)
  }
 }
 function goldMeadow(){
  first=g.i.length
  // 商学院白栏杆下的小半圆仍留在原来的平台上，两侧路拱分别落到这一标高。
  const fore=roads.find(q=>q.w===3.69&&q.ps[1]?.[0]===14.781)?.ps
  if(fore)for(const path of [[[10,87.795],...fore.slice(1,7)],[...fore.slice(10,15),[108.467,67.642]]]){
   traceKeep(path,5.45)
   profile(path,[[-1.98,.062],[-1.69,.079],[0,.129],[1.69,.079],[1.98,.062]])
   for(let s of duo){
    profile(path,[[1.98*s,.062],[2.017*s,.118],[2.156*s,.129]],false,6,0xded2bf)
    profile(path,[[2.156*s,.129],[2.205*s,.153],[2.408*s,.153],[2.462*s,.014]],false,6,0xad775d)
   }
  }
  groundKeep(59.88,98.457,92.721,44.954)
  groundKeep(64.351,77.281,40.465,11.328)
  groundKeep(94.183,77.093,22.22,9.768)
  // 沿小路内弯、拱门前的半圆平台和南侧耐候钢雕塑逐段收坡。
  const section=[[14.4,90.24],[16.73,89.626],[20,87.794],[24,85.894],[27.81,84.116],[31.2,83.48],
   [35,82.92],[38.236,82.596],[40.611,82.29],[43.657,81.564],[45.8,80.35],[48,76.544,114.38],
   [50,74.18,114.38],[54,73.16,114.38],[56.986,73.954],[59.8,74.16],[63.88,73.606],[67.5,72.21],
   [72.45,72.812],[75.4,75.085],[78.889,76.47],[82.376,75.967],[85,75.43],[91.34,74.775],
   [97,74.132],[101.45,73.494],[103.445,73.172],[105,73.031]]
  const edge=new Map(section.map(([x,n,s])=>[x,[n,s??(x>=38&&x<48?119.056:120.628)]]))
  field([...edge.keys()],[0,.032,.081,.173,.272,.424,.537,.628,.734,.826,.92,.963,1],x=>edge.get(x),
   (x,z,d,t)=>{
    const wave=.129*sin(x*.243+z*.114)+.074*sin(z*.403-x*.119)
    const ridge=.167*sin(PI*t)**2+.094*cos(x*.294-z*.161)
    return .021+up(d,0,3.3)*(.319+wave+ridge)
   })
  for(let [x,z,r] of [[35.091,87.142,1.67],[42.1,99.326,1.82],[27.831,113.012,2.21],[61.433,104.616,1.55],
     [68.567,89.142,1.68],[84.927,83.779,1.64],[89.824,101.118,2.15],[74.658,117.236,1.53],
     [29.488,107.312,1.64],[17.461,116.71,1.47],[17.584,92.941,1.72]]){
   root(x,z,r,.411*x)
   tuft(x+.79*r,z+.47*r,.476,x)
  }
 }
 goldMeadow()
 shallowBanks()
 shoreTrees()
 courtGate()
 medicalCourt()
 squareGreen()

 dushuSquare()
}

// 独墅湖一期西侧庭院、音乐广场和 502 外场。独立于楼体、道路和室内。
function dushuSquare(){
 const g=facets,earth=105
 const up=(x,a,b)=>clamp((x-a)/(b-a),0,1)
 const span=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j/n,j))
 // 有坡的面共享顶点。仅在不同材质交界和路缘锐边断开法线。
 let first=g.i.length
 function surface(rows,k=20,c=0xffffff,project=null){
  const start=g.p.length/3,n=rows[0].length,col=rgb(c)
  function tri(a,b,d){
   const p=g.p,i=3*a,j=3*b,l=3*d
   const X=p[j]-p[i],Y=p[j+1]-p[i+1],Z=p[j+2]-p[i+2]
   const x=p[l]-p[i],y=p[l+1]-p[i+1],z=p[l+2]-p[i+2]
   const det=Z*x-X*z
   if(abs(det)<1e-7)return
   const nx=(Y*z-Z*y)/det,nz=(X*y-Y*x)/det
   for(let q of [i,j,l]){g.n[q]+=nx;g.n[q+1]++;g.n[q+2]+=nz}
   if(det>0)g.i.push(a,b,d)
   else g.i.push(a,d,b)
  }
  for(let row of rows)for(let [x,y,z] of row){
   g.p.push(x,y,z);g.n.push(0,0,0)
   g.c.push(...col,k);g.code.push(0,k===20?site:0)
   const [u,v]=project?project(x,z):[x,z]
   g.uv.push((u-current.cx)/current.texSize+.5,.5-(v-current.cz)/current.texSize)
  }
  for(let j=1;j<rows.length;j++)for(let i=1;i<n;i++){
   let d=start+j*n+i,a=d-n-1
   if((i+j)%2){tri(a,a+1,d);tri(a,d,d-1)}
   else{tri(a,a+1,d-1);tri(d-1,a+1,d)}
  }
  for(let i=3*start;i<g.n.length;i+=3){
   let h=hypot(g.n[i],g.n[i+1],g.n[i+2])
   if(h===0)g.n[i+1]=1
   else{g.n[i]/=h;g.n[i+1]/=h;g.n[i+2]/=h}
  }
 }
 // 放小块石、草丛和树穴时直接读本段已建表面的高度，避开与地形脱节的底托。
 function height(x,z){
  const p=g.p,I=g.i
  let h=0
  for(let l=first;l<I.length;l+=3){
   const a=I[l]*3,b=I[l+1]*3,c=I[l+2]*3
   if(x<min(p[a],p[b],p[c])||x>max(p[a],p[b],p[c]))continue
   const u=p[b]-p[a],v=p[b+2]-p[a+2],m=p[c]-p[a],n=p[c+2]-p[a+2]
   const s=x-p[a],t=z-p[a+2],r=u*n-v*m
   const f=(s*n-t*m)/r,q=(t*u-s*v)/r
   if(f>=-.0001&&q>=-.0001&&f+q<=1.0001)h=max(h,p[a+1]+f*(p[b+1]-p[a+1])+q*(p[c+1]-p[a+1]))
  }
  return h
 }
 function tuft(x,z,w,t){
  const h=height(x,z)
  for(let j=0;j<3;j++){
   const u=x+.39*w*cos(t+j*2.02),v=z+.39*w*sin(t+j*2.02)
   B(u,v,max(.003,h-.163),w*(.28+.079*j),w*.227,.154+w*(.347+.13*cos(4*t+j)),[0x749434,0x87a248,0x658143][j],38,0,t+j)
  }
 }
 // 行道树和院中树的根颈比草面略高，土色在坡脚自然收进草层。
 function collar(x,z,r,deep=1){
  const t=x*.663+z*.517,h=height(x,z)
  const ring=span(8,(p,j)=>{
   const a=p*TAU+t,m=r*(1.006+.148*cos(j*PI)+.073*cos(3*a))
   const u=x+m*cos(a),v=z+deep*m*sin(a),b=height(u,v)
   const U=lerp(x,u,.756),V=lerp(z,v,.756),y=height(U,V)
   return [[u,max(-.024,b-.073),v],[U,y+.079+.04*cos(5*a),V],[x,h+.176,z]]
  })
  surface(ring,earth,sin(t)>.33?0x856340:0x78563b)
  for(let i of [1,5]){
   const [u,y,v]=ring[i][1]
   overheadBar(x,z,h+.208,u,v,y+.019,.124,0x68462f)
  }
 }
 function line(a,b,y,d,h,c,k=6){
  const [x,z]=a,[u,v]=b
  B((x+u)/2,(z+v)/2,y,hypot(u-x,v-z)-.009,d,h,c,k,0,atan2(z-v,u-x))
 }
 // 窄石压顶、微斜的石壁和退进的土面。裁掉四角，让出人行道边缘。
 function bed(x,z,w,d,h,a=0,c=0x775942){
  const R=(b,y)=>{
   const u=w/2-b,v=d/2-b,t=min(u*.28,v*.26,.245)
   return [[-u+t,-v],[u-t,-v],[u,-v+t],[u,v-t],[u-t,v],[-u+t,v],[-u,v-t],[-u,-v+t],[-u+t,-v]]
    .map(([p,q])=>[x+p*cos(a)+q*sin(a),y,z+q*cos(a)-p*sin(a)])
  }
  const lip=min(.183,.12*min(w,d))
  surface([R(.002,.002),R(.018,h-.036)],6,0x9b9385)
  surface([R(.018,h-.036),R(.044,h),R(lip,h),R(lip+.024,h-.064)],6,0xcdc6b9)
  surface([R(lip+.024,h-.064),R(lip+.086,h-.011),R(min(w,d)*.336,h+.061)],earth,c)
  face(R(min(w,d)*.336,h+.061).slice(0,-1),[0,1,0],c,earth)
 }
 function bunch(x,z,w,d,h,a,tone,light){
  const y=height(x,z)
  B(x,z,max(.005,y-.174),w,d,h*.692+.159,tone,2,0,a)
  B(x+.053*cos(z),z+.026*sin(x),y+h*.556,w*.944,d*.816,h*.313+.021,light,2,0,a+.068)
  B(x-.114*cos(x),z+.067*cos(z),y+h*.748,w*.661,d*.628,h*.314,light,2,0,a-.099)
 }
 function crescent(){
  first=g.i.length
  // 138 秒俯拍中，草地紧贴弧墙的外侧，深色一带沿玻璃下弦转弯。
  // 求原 502 三次贝塞尔曲线的切向和外法向，把弧形石路接到侧广场。
  function curve(t,r){
   const u=1-t
   const x=29.527*u**3+3*t*u*(43.14*u+50.773*t)+51.226*t**3
   const z=37.657*u**3+3*t*u*(32.318*u+21.445*t)+8.526*t**3
   const dx=13.613*u*u+15.266*t*u+.453*t*t,dz=5.339*u*u+21.746*t*u+12.919*t*t
   const d=hypot(dx,dz)
   return [-x-r*dz/d,z-200+r*dx/d]
  }
  function stoneStrip(t,r,h){
   const [x,z]=curve(t,r)
   return [x,h,z]
  }
  const walk=span(26,(t,i)=>{
   const q=lerp(.036,.979,t),cap=min(1,t*10,(1-t)*10)
   return [[.289,.014],[.429,.077],[.587,.059],[1.142,.126],[1.787,.084],[1.921,.131],[2.067,.131],[2.088,.014]]
    .map(([r,h])=>stoneStrip(q,r,lerp(.014,h,cap)))
  })
  surface(walk.map(q=>q.slice(0,3)),6,0xaca397)
  surface(walk.map(q=>q.slice(2,5)),6,0xd0c8b7)
  surface(walk.map(q=>q.slice(4)),6,0xb6aa97)
  for(let j=1;j<26;j++){
   const t=lerp(.036,.979,j/26),a=curve(t,.577),b=curve(t,1.794)
   line(a,b,.053,.062,.072,0xc3b8a7)
  }
  groundKeep(-41.571,-165.792,21.29,10.879)
  groundKeep(-47.864,-174.213,9.038,7.806)
  groundKeep(-50.324,-179.603,4.582,5.459)
  groundKeep(-51.431,-185.897,4.153,10.241)
  groundKeep(-30.189,-161.933,1.686,2.171)
  // 三角草坪的直边顺着南面树带和西街。用中央草坪实有草色替换该处底图的砂色。
  const edge=span(17,t=>curve(lerp(.113,.716,t),2.178))
  edge.push([-51.697,-179.077],[-51.697,-173.351],[-51.697,-165.803],[-51.613,-163.129],
    [-50.594,-162.318],[-46.911,-162.318],[-41.113,-162.318],[-36.057,-162.343],edge[0])
  const mx=-47.424,mz=-165.714
  const rows=edge.map(([u,v],j)=>[[1,.018],[.984,.151],[.944,.151],[.924,.101],[.792,.237],
   [.599,.373+.053*sin(u+v)],[.317,.512+.056*cos(u*1.146-v*.413)],[0,.594]]
    .map(([r,h])=>[lerp(mx,u,r),h,lerp(mz,v,r)]))
  surface(rows.map(a=>a.slice(0,4)),6,0xd3c4a4)
  surface(rows.map(a=>a.slice(3)),20,0xffffff,(x,z)=>[x+44,z+84])
  for(let j=0;j<14;j++){
   const a=lerp(.159,.607,j/13),[x,z]=curve(a,3.158+.207*cos(j*.626))
   const [u,v]=curve(a+.002,3.22)
   bunch(x,z,1.491+.236*sin(j+1),1.057+.164*cos(j),.459+.09*cos(j*.717),atan2(z-v,u-x),
    j%3?0x653844:0x593843,j%2?0x854751:0x78464c)
   if(j%3!==1)tuft(x-.579,z+.411,.381+.114*sin(j),j)
  }
  // 俯拍可辨认出草坪尖角旁的一团圆形深色灌木。
  for(let k=0;k<6;k++){
   const a=TAU*k/6
   bunch(-49.028+.986*cos(a),-164.673+.796*sin(a),1.268,1.181,.67+.092*cos(a*3),-a,0x603842,0x844956)
  }
  bunch(-49.028,-164.673,1.614,1.464,.846,.327,0x713946,0x914757)
  // 入口原有浅台阶旁保持敞开。树池之间的空隙给自行车和行人使用。
  for(let x of [-50.18,-39.04,-29.847,-21.764,-16.76,-11.19]){
   const w=x===-21.764||x===-16.76?1.409:2.149
   groundKeep(x,-160.24,w+.427,2.559)
   bed(x,-160.24,w,2.176,.21)
   for(let a of duo)tuft(x+.312*a,-160.24+.579*a,.353,x)
  }
  groundKeep(-24.496,-159.848,4.031,3.16)
  for(let j=0;j<4;j++){
   const x=-25.941+.971*j
   for(let q=0;q<3;q++)B(x,-160.768+q*.928,.004,.956,.916,.121-.037*q,j%2?0xd2ccbd:0xd9d0c1,6)
  }
  // 车道中央两条低篱原来直接生在沥青上。石缘以短斜角收头。
  for(let x of [-29,-11]){
   groundKeep(x,-154,14.18,2.248)
   bed(x,-154,13.889,1.753,.172,0,0x796442)
   // 原有绿篱的端头只有半块枝叶。把下部的枝丛、土脚和过渡小叶都压到池内。
   for(let side of duo){
    const u=x+side*6.074
    B(u,-154,.059,1.136,1.112,.583,0x456935,2)
    B(u+.249*side,-154-.183*side,.121,.576,.662,.286,0x54773e,2,0,.121)
    tuft(u+.394*side,-154+.508*side,.321,u)
   }
   for(let j=-5;j<6;j++){
    let u=x+j*1.136
    const h=.207+.163*cos(u*1.802)
    B(u,-154+.094*sin(u),.623,1.03,.947,.357+h,j%3?0x537b41:0x5f8446,2,0,.093*cos(u))
    if(j%3!==0)B(u+.086,-154.274,.877+h,.721,.344,.176,0x87a656,38,0,.136)
   }
  }
 }
 // 绿地四角分别落在连廊、树篱和小径的实际转角处。地势向树丛偏移，外沿落至路面。
 function lawn(a,b,c,d,peak){
  const ts=[0,.056,.139,.243,.338,.464,.602,.727,.836,.934,1]
  surface(ts.map(u=>ts.map(t=>{
   const x=lerp(lerp(a[0],b[0],t),lerp(d[0],c[0],t),u)
   const z=lerp(lerp(a[1],b[1],t),lerp(d[1],c[1],t),u)
   const hill=.637+.223*sin(PI*t)*sin(PI*u)+.157*cos(x*.689+z*.266)+.122*sin(z*.916-.178*x)
   return [x,.016+peak*hill*up(min(t,1-t,u,1-u),0,.258),z]
  })))
 }
 function studioStreet(){
  first=g.i.length
  // 603 东侧三辆车之间的白线、挡车器不动。浅坡越过原人行道，车位前面始终开放。
  groundKeep(-66.064,-42.342,3.324,8.781)
  const lo=-46.417,hi=-38.28
  surface(span(9,t=>[[-66.181,.017],[-65.977,.053],[-65.131,.093],[-64.885,.072],[-64.503,.017]]
   .map(([x,h])=>[x,lerp(.017,h,up(min(t,1-t),0,.163)),lerp(lo,hi,t)])),6,0xbab8af)
  for(let j=1;j<9;j++){
   const z=lerp(lo,hi,j/9)
   B(-65.32,z,.002,1.313,.058,.092,0x9f9c93,6)
  }
  for(let n=0;n<3;n++){
   const z=lo+(hi-lo)*(n+.5)/3
   B(-71.729,z,.005,.279,(hi-lo)/3-.029,.143,0xaaa8a0,6)
   for(let u of duo)B(-64.636,z+.515*u,.034,.194,.971,.089,0xc2c0b5,6)
  }
  // 两端的原有行道树、低篱和停车区围合成一对斜角树池。
  for(let [x,z,w,d,a] of [[-69.937,-48.588,7.672,1.814,-.288],[-67.557,-34.244,6.702,1.726,H-.043]]){
   groundKeep(x,z,w+.447,d+.492,a)
   bed(x,z,w,d,.239,a)
   for(let s of duo){
    const m=s*(w*.5-.817),u=x+m*cos(a),v=z-m*sin(a)
    B(u,v,.102,1.104,d*.596,.437,0x466233,2,0,a)
    tuft(u+.385*sin(a),v+.385*cos(a),.388,u)
   }
   for(let k=-3;k<4;k++){
    const t=k*w/8,r=.531*cos(k*2.448+x)
    const u=x+t*cos(a)+r*sin(a),v=z-t*sin(a)+r*cos(a)
    bunch(u,v,.863+.151*cos(k),.618,.397+.104*sin(z+k),a+.211*cos(k),k%3?0x557338:0x6c8245,k%2?0x83a645:0x759348)
    if(k%3)tuft(u+.208*cos(k),v+.181*sin(k),.436,t)
   }
  }
  // 街道转角是独立小树穴，入口前的石板只到原有踏步外沿。
  for(let [x,z] of [[-65.956,-17.882],[-66.439,-24.916]]){
   groundKeep(x,z,2.34,2.883,.041)
   bed(x,z,1.981,2.446,.194,.041)
   for(let q of duo)tuft(x+.514*q,z+.62,.474,x+q)
  }
  groundKeep(-65.924,-28.911,2.042,3.72)
  for(let j=0;j<4;j++)for(let q=0;q<3;q++){
   const x=-66.49+.616*q,z=-30.356+.852*j
   B(x,z,.005,.591,.828,.144-.04*q,j%3?0xd6cec0:0xcfc6b9,6)
  }
  // 南侧的树列原来只有底色。树下略鼓，沿院墙的小路在两端留出转弯空间。
  groundKeep(-82.242,-6.476,29.384,5.181,.331)
  lawn([-95.441,-4.196],[-69.739,-12.967],[-69.068,-8.836],[-94.157,.049],.395)
  for(let [x,z] of [[-93,-4.116],[-87.618,-5.95],[-82.236,-7.784],[-76.854,-9.618],[-70.541,-11.452]]){
   collar(x,z,.948,.956)
   tuft(x+.369,z+.795,.538,x)
  }
 }
 function artGarden(){
  first=g.i.length
  // 603 和 604 之间的院子，按已有小径、短篱及雨中连廊的方位错开铺坡。
  groundKeep(-98.341,-30.616,17.347,19.275,.079)
  groundKeep(-85.879,-34.236,9.999,17.823,.262)
  groundKeep(-126.333,-29.807,33.466,7.083,.005)
  groundKeep(-130.889,-25.668,21.319,6.517,.109)
  groundKeep(-100.729,-40.129,14.161,1.414)
  groundKeep(-91.768,-32.422,12.828,1.395,-1.306)
  lawn([-106.356,-39.576],[-94.213,-39.568],[-90.716,-24.758],[-103.712,-21.238],.741)
  lawn([-90.543,-40.944],[-84.593,-42.898],[-80.758,-27.41],[-86.871,-25.727],.548)
  lawn([-142.573,-33.126],[-111.049,-33.125],[-110.084,-30.117],[-139.986,-26.826],.318)
  lawn([-139.46,-23.849],[-121.273,-25.85],[-120.859,-24.719],[-138.961,-22.113],.129)
  for(let [x,z,r] of [[-96.22,-38.254,1.197],[-103.214,-32.115,1.297],[-103.477,-24.544,.967],
    [-86.509,-32.379,1.067],[-87.547,-37.554,1.117],[-84.502,-29.138,1.058],
    [-97.569,-29.657,1.056],[-98.161,-33.127,.726],[-101.537,-28.195,.875],
    [-132.825,-29.143,1.207],[-123.256,-29.222,.764],[-113.491,-31.031,1.148]]){
   collar(x,z,r,.887)
   for(let j of [0,2,4]){
    const a=x*.198+j
    tuft(x+.842*r*cos(a),z+.868*r*sin(a),.385+.129*cos(z+j),a)
   }
  }
  // 院内两道长篱用石砌种植带承托，两端补低枝，错开顶面。
  for(let [a,b] of [[[-106.926,-40.126],[-94.763,-40.11]],[[-93.249,-37.937],[-90.259,-26.911]]]){
   const l=hypot(a[0]-b[0],a[1]-b[1]),n=round(l/1.449)
   const t=atan2(a[1]-b[1],b[0]-a[0])
   bed((a[0]+b[0])*.5,(a[1]+b[1])*.5,l+1.124,1.018,.163,t)
   for(let j=0;j<=n;j++){
    const x=lerp(a[0],b[0],j/n),z=lerp(a[1],b[1],j/n)
    B(x,z,.031,.783,.741,.618,0x526f39,2,0,t)
    B(x,z,.597,.865,.686,.323+.124*sin(x+z),j%3?0x719143:0x648638,2,0,t+.082*sin(j))
    if(j%2||!j)tuft(x-.347*sin(t),z-.347*cos(t),.318,j+x)
   }
  }
  // 604 南面的直路把两块草坪隔开，沿原底图微斜，铺石落到 602、604 连廊下。
  const a=[-139.739,-25.312],b=[-120.391,-27.444]
  const angle=atan2(a[1]-b[1],b[0]-a[0]),d=hypot(a[0]-b[0],a[1]-b[1])
  function path(t,r){return [lerp(a[0],b[0],t)+r*sin(angle),lerp(a[1],b[1],t)+r*cos(angle)]}
  for(let j=0;j<14;j++){
   const t=(j+.5)/14,h=min(1,.296+min(j,13-j)*.617)
   for(let i of [-1,0,1]){
    const [x,z]=path(t,i*.662)
    B(x,z,.005,d/14-.024,.646,h*(.091-.021*abs(i)),(j+i)%4?0xc4c0b3:0xbeb9ad,6,0,angle)
   }
   for(let s of duo){
    const [x,z]=path(t,s*1.102)
    B(x,z,.003,d/14-.019,.209,h*(j%4?.18:.161),j%3?0xb4ada0:0xb9b4a9,6,0,angle)
    if(j%5!==3){
     const [u,v]=path(t,1.269*s)
     B(u,v,.009,d/14-.011,.157,.075,0x867255,earth,0,angle)
    }
    if(sin(j*4.183+s)>.21){
     const [u,v]=path(t+.009*cos(j),s*(1.481+.094*cos(j)))
     tuft(u,v,.361+.123*sin(j*1.784),j+s)
    }
   }
  }
 }
 function musicSquare(){
  first=g.i.length
  // 601 入口台阶外侧九圈石带按既有平面拼花同心展开。接到广场时退平。
  const cx=-118.276,cz=13.974
  groundKeep(cx,2.995,17.449,18.173)
  function row(r,bias){
   const a=Math.asin(min(.842,(7.426+(r-4.38)*.046)/r))
   return span(22,t=>{
    const b=(2*t-1)*a,x=cx+r*sin(b),z=cz-r*cos(b)
    const gate=up(min(t,1-t),0,.118)
    const rise=.105+.071*sin((r-4.1)*.20)+.023*cos(x*.716)
    return [x,.021+(rise+bias)*gate*up(min(r-3.86,19.436-r),0,1.794),z]
   })
  }
  let prev=row(3.86,0)
  for(let j=0;j<9;j++){
   const r=4.38+j*1.813,a=row(r-.226,0),b=row(r-.123,.049),c=row(r+.122,.049),d=row(r+.187,0)
   surface([prev,a])
   surface([a,b,c,d],6,j%3?0xc5b7a3:0xd0c3ac)
   prev=d
  }
  surface([prev,row(19.436,0)])
  // 602 退廊下浅色平台。两根原有钢柱之间到广场逐阶降低，柱基不动。
  const pt=(x,z)=>[-134.62+x*cos(.203)+z*sin(.203),-15.43-x*sin(.203)+z*cos(.203)]
  const transform=(x,h,z)=>{let [a,b]=pt(x,z);return [a,h,b]}
  groundKeep(...pt(4.2,8.317),4.509,4.524,.203)
  const slab=[[6.211,.386],[7.508,.386],[7.572,.266],[8.033,.266],[8.098,.139],[8.56,.139],[8.623,.061],[10.441,.014]]
  surface(slab.map(([z,y])=>[2.16,2.223,3.369,4.247,5.147,6.228,6.286].map(x=>transform(x,y,z))),6,0xc0b7a6)
  for(let [x,z,w] of [[-134.719,-3.986,3.021],[-148.551,-5.827,2.367],[-149.512,-12.737,2.172]]){
   groundKeep(x,z,w+.57,w+.48)
   const r=x>-140?.203:.012
   bed(x,z,w,w-.174,.244,r)
   for(let j=0;j<5;j++)tuft(x+.342*w*cos(j*TAU/5),z+.298*w*sin(j*TAU/5),.492+.14*sin(j+x),x+j)
  }
 }
 crescent()
 studioStreet()
 artGarden()
 musicSquare()
}
