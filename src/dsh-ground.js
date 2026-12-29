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
 waterParkMargins()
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

 // 小径剖面，从路心直接放坡到两侧石板，再收进壤土。拐角处按实际走向留出平口。
 function pavedWalk(path,section,color,pitch=1.431){
  const rows=path.map(([x,z,tx,tz,f=1])=>section.map(([r,h])=>[x+r*tx,lerp(.012,h,f),z+r*tz]))
  const start=g.uv.length
  surface(rows,102,color)
  let run=0,index=start
  for(let j=0;j<path.length;j++){
   if(j)run+=hypot(path[j][0]-path[j-1][0],path[j][1]-path[j-1][1])
   for(let [r] of section){
    g.uv[index++]=run*.763/pitch
    g.uv[index++]=.244+.161*(r-section[0][0])
   }
  }
 }
 // 地表已手工抬高，沿用道路两边共用的草簇形状，只替换每丛的落脚点。
 function sprig(x,z,w,t){
  const batches=current.tufts??=new Map(),i=floor(landNoise(round(41*x),round(35*z),71)*3)
  if(!batches.has(i))batches.set(i,[])
  batches.get(i).push(x,height(x,z)-.015,z,w,t)
 }
 function undergrowth(points){
  for(const [x,z,d,t] of points){
   const h=height(x,z)
   if(d>1){
    const deep=sin(t+z)>.13?0x526f35:0x435f34
    bunch(x,z,d*.742,d*.679,d*(.556+.094*cos(z)),t,deep,0x678343)
    for(let k=0;k<5;k++){
     const a=t+1.257*k,u=x+.358*d*cos(a),v=z+.369*d*sin(a)
     const m=.415+.124*cos(z+k*1.928)
     B(u,v,height(u,v)-.134,d*(.326+.064*sin(a)),d*.344,d*m+.184,tint(deep,1.126+.164*sin(4*a)),2,0,a*.3)
    }
   }
   const count=mobile?2:4
   for(let j=0;j<count;j++){
    const a=t+j*2.217,r=(.476+.233*sin(3*j+t))*d
    const u=x+r*cos(a),v=z+r*sin(a)
    if(abs(h-height(u,v))<.43)sprig(u,v,1.274+.438*cos(j+x),a)
   }
  }
 }
 function teachingGreens(){
  first=g.i.length
  // 301 南侧。院中树篱在树行后方断续起伏，东端转向玻璃梯间。正门台阶前不另设台基。
  groundKeep(114.89,-64.87,40.052,20.773)
  groundKeep(104.41,-75.081,11.84,3.845)
  lawn([103.759,-70.509],[134.711,-73.464],[134.711,-54.187],[103.759,-54.187],.886)
  lawn([95.458,-69.993],[97.914,-69.993],[97.914,-54.331],[95.458,-54.331],.319)
  // 透过树叶可见地面由阴处较深的土穴过渡到浅草，原来的四棵树各自落在坡上。
  for(const [x,z,r] of [[116.834,-66.277,1.31],[126.193,-66.277,1.18],[131,-62,1.12],[127.5,-56.5,.87]]){
   if(busy.some(([u,v])=>hypot(x-u,z-v)<.24))collar(x,z,r,.753)
  }
  undergrowth([[105.201,-66.14,.91,1.721],[105.767,-65.787,.63,.37],[106.696,-65.08,.726,1.065],[107.942,-66.392,.873,2.259],[110.27,-70.73,1.71,1.03],
   [111.73,-70.33,1.612,.316],[113.332,-69.987,1.414,-.631],[115.756,-68.22,1.339,.404],
   [116.43,-65.377,.798,.518],[120.442,-70.898,1.985,.37],[122.169,-70.721,1.823,-.24],
   [123.73,-70.525,1.58,1.267],[124.862,-69.919,1.941,1.022],[126.531,-68.29,1.516,.336],
   [130.667,-60.942,.863,.438],[124.081,-65.728,.856,2.721],[96.313,-65.551,.729,1.3]])
  // 入口步道。两条浅沟从中段往外放低，在横向小径前留出平顺的转角。
  const x=100.78
  const path=[[-70.511,.25],[-69.691,.87],[-67.37,1],[-60.461,1],[-56.151,.86],[-54.112,0]]
    .map(([z,f])=>[x,z,1,0,f])
  pavedWalk(path,[[-2.47,.07],[-2.227,.134],[0,.178],[2.227,.134],[2.47,.07]],0xc9bfa9)
  for(const s of duo){
   pavedWalk(path.map(([x,z,tx,tz,f])=>[x,z,s,0,f]),[[2.47,.07],[2.521,.039],[2.648,.038],[2.695,.218],[2.729,.242],[2.875,.24],[2.961,-.022]],0xa8a598)
  }
  surface([[-76.956,.053],[-75.919,.107],[-73.2,.093],[-71.107,.047]].map(([z,y])=>
   [99.228,100.471,104.536,108.714,109.892].map((u,i)=>[u,(i===0||i===4)?.012:y,z])))
 }
 function brickCourt(){
  first=g.i.length
  // 302 和 303 之间的砖带。实物浅石横条贯穿窄路，三道通向门廊的支路都落回原有踏步。
  const z=-126.284
  groundKeep(91.778,z,52.21,11.181)
  for(let i=0;i<20;i++){
   const x=65.623+2.494*i
   const crossway=abs(x-95.979)<3.3||abs(x-75.142)<1.45||abs(x-112.531)<1.493
   const rows=([a,b],h)=>[a,b].map(u=>[-1.743,-1.713,0,1.713,1.743].map((v,j)=>
    [u,(j===0||j===4)?.018:(j===2?h:h-.021),z+v]))
   if(crossway)surface(rows([x,x+2.494],.072),6,0xc5b8aa)
   else{
    surface(rows([x,x+.276],.099),6,0xc8bcaa)
    for(let j=0;j<4;j++)surface(rows([x+.279+j*.554,x+.808+j*.554],.092),6,[0x976e5d,0x906758,0x936856,0x956d5c][j])
   }
  }
  for(const s of duo){
   const x=s<0?85.712:104.679
   const arc=span(24,t=>[x-7.419*cos(t*PI),z+s*(1.751+(3.661-(s>0?up(.50-t,0,.27)*1.427:0))*sin(t*PI)),t])
   const row=(gap,h)=>arc.map(([u,v,t])=>[u+gap*cos(PI*t),h,v-s*gap*sin(PI*t)])
   surface([row(-.363,.011),row(-.226,.164),row(.123,.164),row(.218,.036)],6,0xbbb3a5)
   const inner=span(24,t=>[x-4.283*cos(t*PI),.076,z+s*(1.751+1.401*sin(t*PI))])
   surface([inner,row(.224,.035)])
   const tx=x+.813*s,tz=z+s*2.273
   collar(tx,tz,.612,.697)
   for(let j of [-1,1])tuft(x+3.184*j,z+s*1.863,.577,j)
   for(const [u,v] of s<0?[[104.91,-130.2],[112.21,-129.39]]:[[80.39,-121.52],[89.37,-121.61],[71.35,-123.59]]){
    if(!busy.some(([a,b])=>hypot(a-u,b-v)<.56))continue
    collar(u,v,.817,.82)
    tuft(u+.649,v+.271,.573,u)
   }
  }
 }
 teachingGreens()
 brickCourt()

 function pharmacyGarden(){
  first=g.i.length
  // 云轩楼庭院。北侧保留石刻和石后的树，南侧草坡在 E01 石板前分开。
  groundKeep(-62.15,112.7,50.749,25.866)
  groundKeep(-35.672,112.448,13.702,26.309)
  const north=112.313,south=115.685
  function grass(a,b,c,d,peak,monument=false){
   const sx=max(6,ceil((b-a)/2)),sz=7
   surface(span(sx,(p,i)=>span(sz,(q,j)=>{
    const x=lerp(a,b,p),z=lerp(c,d,q)
    const fade=up(min(x-a,b-x,z-c,d-z),0,2.87)
    const room=monument?up(hypot(x+78.812,z-108.635),1.967,4.092):1
    const wave=.74+.118*cos(.811*x-.22*z)+.119*sin(.936*z-.573*x)+.137*sin(x*.338)
    return [x,.013+wave*peak*fade*room,z]
   })))
  }
  grass(-87.326,-70.387,99.947,north,.393,true)
  grass(-67.609,-29.347,99.94,north,.603)
  grass(-87.308,-64.471,south,125.756,.486)
  grass(-61.521,-29.348,south,125.748,.558)
  // 石刻不是立在空草坪正中。树干下方露土，碎石退进树丛，正面可从小径看清。
  for(const [x,z,r] of [[-80.66,104.94,1.682],[-82.364,119.691,1.353],[-72.672,121.76,1.273],
    [-55.016,103.082,1.391],[-53.442,121.143,1.231],[-44.191,101.641,.944],[-47,120,1.11],[-38,109,1.381]]){
   collar(x,z,r,.828)
  }
  undergrowth([[-82.65,106.93,1.712,2],[-81.56,107.394,1.481,.47],[-79.155,106.631,1.437,.52],
   [-76.198,107.188,1.674,-.636],[-75.01,106.053,1.431,-.31],[-74.161,105.671,1.21,-.45],
   [-80.662,109.387,.976,.845],[-77.383,108.964,.73,-.891],[-83.761,120.093,.85,.467],
   [-81.315,120.31,.938,.89],[-71.433,122.749,.746,.161],[-52.189,120.966,.853,1.276],
   [-48.138,120.225,.736,-.27],[-55.941,102.62,.712,.426],[-37.396,110.071,.753,1.669]])
  for(const [x,z,w] of [[-79.941,109.213,.639],[-80.316,109.157,.349],[-77.671,108.473,.563],[-77.107,108.035,.343],[-76.992,108.674,.213]]){
   B(x,z,height(x,z)-.083,w,.698*w,.112+w*.497,0xb5ac99,12,0,cos(x*z))
  }
  // 窄边石在两条横向步道前退低，不能给两处台阶另加一道坎。
  const path=[-85.31,-84.35,-71.41,-70.34,-67.66,-66.731,-65.187,-64.39,-61.61,-60.614,-47,-36,-31,-29.142]
  const stakes=path.map((x,j)=>[x,114,0,1,j===0||j===path.length-1?.213:1])
  pavedWalk(stakes,[[-1.244,.061],[0,.094],[1.244,.061]],0xcfb995,1.776)
  for(const s of duo){
   const edge=stakes.map(([x,z],j)=>[x,z,0,s,j===0||j===path.length-1?.107:(s<0?abs(x+69)<1.42:abs(x+63)<1.43)?.374:1])
   pavedWalk(edge,[[1.244,.064],[1.329,.142],[1.517,.156],[1.63,.113],[1.727,.004]],0xccc2ac,.98)
  }
 }
 pharmacyGarden()

 // 道路内侧裁角的绿岛。由外围到中心逐级收进：石侧壁、压顶、土唇、草坡。
 function plantedIsland(poly,x,z,peak,trim=0xc6c6b5,project=null){
  const edge=[]
  for(let i=0;i<poly.length;i++){
   const [u,v]=poly[i],[a,b]=poly[(i+1)%poly.length]
   const n=ceil(hypot(u-a,v-b)/2.443)
   for(let j=0;j<n;j++)edge.push([lerp(u,a,j/n),lerp(v,b,j/n)])
  }
  edge.push(edge[0])
  const ring=(f,h)=>edge.map(([u,v])=>[lerp(u,x,f),h,lerp(v,z,f)])
  surface([ring(0,.003),ring(.008,.155),ring(.017,.199),ring(.061,.187)],6,trim)
  surface([ring(.061,.187),ring(.073,.127),ring(.113,.175)],105,0x866c4f)
  const hill=[.287,.559,.783,1].map(f=>edge.map(([u,v])=>{
   const a=lerp(u,x,f),b=lerp(v,z,f)
   return [a,.175+peak*sin((f-.113)*1.77)*(.89+.143*sin(.627*a+.32*b)+.079*cos(.26*a-.591*b)),b]
  }))
  surface([ring(.113,.175),...hill],20,0xffffff,project)
 }
 // 新拓的草岛落在原图的硬铺地上。借用云轩楼庭院北坡中间的一片纯草皮，保留四季和雨雪的地表着色。
 function turf(x,z){
  return (u,v)=>[-50+.65*(u-x),106+.321*(v-z)]
 }
 function arenaWest(){
  first=g.i.length
  // B12_2-3 西侧入口。白色铺石沿一整片半圆形草地绕行，中间有一组略高的灌木和景石。
  groundKeep(137.446,78.764,24.117,33.084)
  const cx=125.817,cz=78.531,rx=15.938,rz=14.85
  const arc=span(30,t=>[cos(PI*(t-.5)),sin(PI*(t-.5))])
  const row=(r,y)=>arc.map(([u,v])=>[cx+r*rx*u,y,cz+r*rz*v])
  const apron=d=>arc.map(([u,v])=>[lerp(cx+rx*u,149.337,d),.023+.112*4*d*(1-d),cz+rz*v])
  surface([row(.996,.136),row(1,.069),apron(.067),apron(.282),apron(.694),apron(1)],6,0xcccac1)
  surface([row(.976,.152),row(.979,.21),row(.993,.213),row(.996,.136)],6,0xb3b1a5)
  const lawn=arc.map(([u,v])=>span(9,t=>{
   const x=cx+t*.976*rx*u,z=cz+.976*rz*v
   const d=sin(t*PI)*u
   return [x,.152+max(0,d)*(.916+.238*cos(x*.77+z*.318)+.129*sin(.711*z)),z]
  }))
  surface(lawn,20,0xffffff,turf(133,78))
  pavedWalk([[cx,cz-rz,1,0,.08],[cx,cz-rz+1.04,1,0],[cx,cz+rz-1.04,1,0],[cx,cz+rz,1,0,.08]],
   [[-.398,-.031],[-.257,.248],[-.039,.215],[0,.152]],0xb3b5a9)
  for(let i of [4,6,9,12,15,18,21,24,26]){
   const [u,v]=arc[i]
   const x=cx+rx*u+.117,z=cz+rz*v
   overheadBar(x,z,height(x,z)-.021,149.292,z,.014,.056,0xb6b4ad)
  }
  for(const [x,z,r] of [[133.5,80.5,1.55],[138.5,62,.966]])collar(x,z,r)
  // 石群在树阴里错开，位置按校方俯拍估画。主草面保留通透的外弧。
  for(const [x,z,w,d,h,a] of [[130.11,70.813,1.913,1.261,1.017,.527],[131.36,70.595,.844,.76,.596,.773],
   [129.36,71.74,.666,.781,.396,.296],[129.84,86.571,1.649,.982,.744,-.478],[131.126,86.241,1.022,.622,.55,.227]]){
   const y=height(x,z)
   B(x,z,y-.271,w,d,h,0x9c9280,12,0,a)
   B(x-.056,z-.071,y+h-.296,.752*w,.709*d,h*.297,0xc5b79c,12,0,a+.083)
  }
  undergrowth([[129.46,72.721,2.131,.214],[130.74,73.71,2.257,-.318],[131.69,74.927,1.514,-.751],
   [129.46,77.018,1.141,.151],[132.314,79.286,1.617,1.211],[131.542,81.816,2.147,.512],
   [130.366,82.814,1.645,1.038],[129.423,83.842,2.296,.467],[128.876,85.614,1.647,1.579],
   [131.912,85.717,.853,1.415],[133.634,81.898,.918,.342],[135.514,80.754,.814,-.531]])
  // 侧门至南广场。两带草坪之间留出纵向石径，靠南端改成从树缝中穿过的斜分叉。
  groundKeep(136.771,119.701,23.347,52.156)
  for(const [l,r,x,z] of [[125.526,131.052,129,102.5],[134.716,141.217,136.5,104.5]]){
   plantedIsland([[l,96.315],[r,96.315],[r,110.516],[l,110.516]],x,z,.436,0xb3b1a6,turf(x,z))
   collar(x,z,1.079)
   for(let j of [-1,1])sprig(x+.873*j,z+.668,1.611,x)
  }
  const path=[[93.411,.15],[95.411,.8],[97.181,1],[109.371,1],[112.649,1],[114.043,.1]]
   .map(([z,f])=>[132.887,z,1,0,f])
  pavedWalk(path,[[-1.767,.071],[-1.543,.128],[.2,.174],[1.59,.126],[1.769,.043]],0xb8b8b2)
  for(const [a,b] of [[93.411,96.31],[110.517,114.039]]){
   for(const xx of [[125.441,128.77,131.12],[134.656,141.262,148.96]]){
    surface([a,(a+b)/2,b].map((z,j)=>xx.map((x,k)=>
     [x,k===1?(j===1?.118:.057):abs(x-132.88)<2?.047:.014,z])),6,0xc9c7bf)
   }
  }
  const pathSouth=[[125.462,124.733],[132.827,121.815],[140.553,116.237],[146.158,114.071]]
  const rails=pathSouth.map(([x,z],i)=>[x,z,.44,.898,i===0||i===3?.123:1])
  pavedWalk(rails,[[-1.211,.017],[-1.162,.121],[0,.163],[1.149,.11],[1.211,.017]],0xc8c6ba)
  plantedIsland([[125.723,114.185],[139.733,114.185],[132.628,120.362],[125.71,123.143]],
   130.466,117.657,.579,0xb9b3aa,turf(130,118))
  plantedIsland([[125.731,126.771],[132.441,124.321],[139.365,130.951],[147.626,140.474],
   [147.505,143.469],[128.19,143.469],[125.731,141.461]],133.67,135.57,.665,0xb1afa3,turf(134,135))
  for(const [x,z] of [[129.5,119],[140,116.5],[129,126.5],[128.5,132],[135.5,141]])collar(x,z,z===126.5?.366:.941,.893)
  undergrowth([[142.44,138.027,1.554,.648],[141.21,137.772,2.118,.183],[139.111,136.862,1.717,.517],
   [138.116,135.791,1.208,.526],[135.781,135.317,1.559,1.371],[134.917,133.735,1.817,1.184],
   [132.796,132.814,1.257,-.997],[134.182,131.993,1.43,.713],[129.42,132.45,.936,-.718]])
 }
 arenaWest()

 function diningBeds(){
  first=g.i.length
  // 七、八食堂门外。西端的两片折角绿岛在树下分开，台阶面前保留整块无障碍铺地。
  const X=178.304,Z=172.253
  function plot(poly,x,z,h){
   const x1=min(...poly.map(p=>p[0])),x2=max(...poly.map(p=>p[0]))
   const z1=min(...poly.map(p=>p[1])),z2=max(...poly.map(p=>p[1]))
   groundKeep(X+(x1+x2)/2,Z+(z1+z2)/2,x2-x1+.284,z2-z1+.284)
   plantedIsland(poly.map(([a,b])=>[a+X,b+Z]),X+x,Z+z,h,0xbab8ac)
  }
  plot([[-50.31,1.47],[-44.56,-6.535],[-31.543,-6.17],[-18.452,-8.175],[-17.721,-3.972],[-31.549,1.271]],-32.541,-2.285,.527)
  plot([[-26.39,-16.438],[-17.157,-18.066],[-14.559,-16.713],[-14.341,-9.677],[-26.375,-8.193]],-20,-12,.371)
  plot([[12.873,-17.781],[17.983,-19.146],[20.152,-17.722],[20.348,-8.355],[15.081,-8.542]],16.65,-14.5,.338)
  plot([[21.518,-11.522],[26.31,-12.91],[26.283,5.458],[21.653,5.467]],24.1,-4,.301)
  plot([[1.146,16.838],[11.847,12.995],[15.355,16.335],[11.886,21.394],[2.727,20.75]],9,17,.29)
  for(const [x,z,r] of [[-40.841,-4.466,1.034],[-21.364,-4.153,.788],[-16.042,-15.151,.917],
   [16.944,-14.291,1.237],[23.487,-11.495,.334],[23.784,-3.106,1.044],
   [23.614,3.806,.864],[8.717,17.579,.828],[3.487,18.471,.621]]){
   collar(x+X,z+Z,r,.911)
  }
  undergrowth([[-43.2,-4.14,1.713,.807],[-42.3,-5.026,1.231,.257],[-41.331,-3.62,.926,-.849],
   [-39.054,-5.184,.842,.348],[-36.514,-.246,.918,1.371],[-31.628,-4.894,1.295,.912],
   [-30.245,-4.821,1.769,.772],[-29.415,-4.396,1.061,.213],[-22.35,-4.46,.83,.624],
   [-21.137,-5.379,.847,-.931],[-18.267,-16.418,1.745,.618],[-17.483,-15.212,1.531,.731],
   [-16.294,-13.921,.762,.321],[-22.598,-9.842,.817,.953],[16.767,-12.938,.741,.518],
   [18.781,-13.987,1.425,.757],[18.531,-15.306,1.542,-.751],[18.042,-16.317,1.207,.812],
   [17.214,-16.392,1.156,-.319],[15.603,-14.569,.764,.235],[23.65,-10.666,.812,.738],
   [24.186,-4.286,.739,.732],[24.491,3.998,.929,.618],[23.648,2.504,.938,.452],
   [9.643,18.264,.821,.378],[12.829,16.621,1.265,.317],[12.938,17.712,1.457,.537],
   [12.343,18.187,1.239,-.628]].map(([x,z,d,t])=>[X+x,Z+z,d,t]))
 }
 diningBeds()

 function clockBank(){
  first=g.i.length
  // 文综楼钟塔前的柳岸。沿原圆角汀线起坡，钟塔下保留整条步行面，石压顶露出。
  groundKeep(-152.595,172.153,42.953,6.831)
  groundKeep(-173.263,175.107,3.791,3.448)
  const shore=span(36,t=>{
   const x=lerp(-173.759,-131.43,t),dx=max(0,abs(x+153.42)-12.063)
   const coast=185.822-Math.sqrt(13.238**2-dx*dx)
   const fade=up(min(t,1-t),0,.144)
   const w=fade*(2.841+1.516*up(x,-139,-136)+.435*cos(.391*x)+.263*sin(.613*x))+.026
   return [x,coast,w,fade]
  })
  function edge(r,y){
   return shore.map(([x,z,w,f])=>[x,y*f+.008,z-w+r*f])
  }
  surface([edge(-.215,0),edge(-.182,.142),edge(-.137,.175),edge(0,.174)],6,0xbab8ae)
  const grass=span(7,t=>shore.map(([x,z,w,f])=>{
   const v=z-w*(1-t),hill=.351+.126*sin(.8*x+v*.681)+.138*cos(x*.313)
   return [x,.008+f*(.174+.11*t+hill*sin(PI*t)),v]
  }))
  surface(grass,20,0xffffff,turf(-152,172))
  for(const [x,z,r] of [[-168.057,171.885,.922],[-146.778,171.527,1.096],[-136.2,171.81,.698]])collar(x,z,r,.739)
  undergrowth([[-170.344,172.62,1.226,.314],[-169.876,171.574,1.349,.275],[-167.459,171.372,.852,.618],
   [-164.821,171.216,.837,.645],[-163.957,171.739,.631,-.327],[-160.291,171.788,1.445,.865],
   [-159.229,171.526,1.271,-.94],[-152.975,171.166,.948,.915],[-147.927,171.779,.692,.713],
   [-145.732,171.314,.817,.713],[-144.897,170.951,1.482,-.594],[-143.975,171.117,1.762,.511],
   [-142.519,171.827,1.243,.691],[-137.226,171.193,.921,-.798],[-134.615,172.291,.767,.725],
   [-133.292,173.387,1.374,.318]])
  // 临水立石错开，保留树下的开敞缺口。
  for(const [x,z,w,d,h,a] of [[-166.661,171.528,1.21,.647,.538,.312],[-165.812,171.756,.731,.571,.321,-.352],
   [-158.265,171.859,1.186,.77,.688,-.541],[-157.592,172.142,.721,.442,.412,.668],
   [-141.698,171.997,1.224,.699,.577,.326],[-139.127,172.204,.764,.672,.336,-.764]]){
   B(x,z,height(x,z)-.226,w,d,h,0x9d9480,12,0,a)
  }
  // 西侧停车带与亲水台阶之间，原有的薄花池边石和低篱不动。土层从边石内侧起坡。
  for(const z of [151.269,168.431,190.397,204.17])for(const x of [-207.83,-196.741,-185.653]){
   if(x>-190&&(z===190.397||z===204.17))continue
   groundKeep(x,z,9.535,3.366)
   if(x>-190&&z===151.269){
    plantedIsland([[x-4.633,z-1.163],[x-4.372,z-1.525],[x+4.34,z-1.525],[x+4.621,z-1.168],
     [x+4.62,z+1.189],[x+4.318,z+1.538],[x-4.373,z+1.532],[x-4.628,z+1.176]],x,z,.161)
   }else{
    surface(span(10,t=>span(5,p=>{
     const u=x+9.167*(t-.5),v=z+2.884*(p-.5)
     return [u,.079+sin(PI*t)*sin(PI*p)*(.223+.098*sin(u*.686-v*.292)),v]
    })),20,0xffffff,turf(x,z))
   }
   const side=z===151.269?1:-1
   for(let j=0;j<3;j++)sprig(x+2.231+j*.613,z+side*(.341+.287*sin(z+j)),1.29+.391*sin(x+j),z+j)
   for(let j=0;j<4;j++){
    const u=x-2.911+1.169*j,v=z-.721*side
    const h=.383+.125*cos(x+j*3.56)
    bunch(u,v,1.253,.961,h,.132*cos(x+j),0x546d35,j%2?0x779044:0x829c4d)
   }
  }
  for(const [x,z] of [[-207.83,151.269],[-185.653,168.491],[-207.92,190.397],[-196.741,204.17]])collar(x,z,.882,.672)
  // 最靠水的两个草块绕开南北两道石砌花台。
  for(const z of [190.397,204.17]){
   groundKeep(-188.178,z,4.799,3.227)
   plantedIsland([[-190.311,z-1.521],[-186.761,z-1.521],[-186.761,z+1.454],[-190.311,z+1.454]],-188.619,z,.168)
   bunch(-188.178,z,.921,1.176,.414,.056,0x546e35,0x8b9c4c)
   sprig(-187.57,z+.53,1.444,z)
  }
 }
 clockBank()

 function pianoStones(){
  first=g.i.length
  // 琴房前的白石逐块出土，门槛下的一步略高。横向支路在主路石板边缘切齐。
  if(!current.pianoPavers)return
  const {tiles:stones,paths}=current.pianoPavers
  // 给每段连续石径的两侧留足一整个地形网格的插值余地，避免斜向的草坡穿过步石。
  for(const [x,z,len,a] of paths)groundKeep(x,z,len+3.68,5.05,a)
  for(const [x,z,w,d,a,c,link,pad] of stones){
   let l=-w*.5,r=w*.5
   const dx=cos(a),dz=-sin(a)
   if(link)for(const [u,v,m,n,b,,cross,door] of stones){
    if(cross||door||abs(u-x)>2||abs(v-z)>2)continue
    const s=(u-x)*dx+(v-z)*dz,t=(v-z)*dx-(u-x)*dz
    const ca=abs(cos(a-b)),sa=abs(sin(a-b))
    if(abs(t)>(d+sa*m+ca*n)/2+.03)continue
    const gap=.067+(ca*m+sa*n)/2
    if(s<0)l=max(l,s+gap)
    else r=min(r,s-gap)
   }
   if(r-l<.297)continue
   const h=pad?.184:.097+.018*cos(x*5.417+z*1.117)
   if(pad)groundKeep(x,z,4.27,4.96,a)
   const pt=(u,v,y)=>[x+dx*u-dz*v,y,z+dz*u+dx*v]
   const rim=(q,y)=>[[l+q,q-d/2],[r-q,q-d/2],[r-q,d/2-q],[l+q,d/2-q],[l+q,q-d/2]].map(([u,v])=>pt(u,v,y))
   surface([rim(0,-.008),rim(.017,h-.026),rim(.042,h)],6,tint(c,.921))
   face(rim(.042,h).slice(0,4).reverse(),[0,1,0],c,6)
  }
  current.pianoPavers=null
  // 把高处留在两道弧形石径之间。小屋门口和横向过道均落回原有高程。
  for(const [x,z,w,d,h] of [[-181.479,-12.734,8.25,19.072,.494],[-180.527,15.233,9.83,15.384,.422],
   [-181.834,41.549,12.673,6.494,.271],[-184.181,-36.966,9.951,6.38,.29]]){
   groundKeep(x,z,w+.237,d+.237)
   lawn([x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2],h)
  }
  for(const [x,z,r] of [[-181.056,-11.55,1.276],[-179.499,11.911,1.173],[-183.816,41.416,1.012],
   [-182.353,-37.705,1.041],[-195.306,7.982,.88],[-198.66,32.221,.911],[-172.833,35.891,.847],[-199.422,-28.192,.777]]){
   groundKeep(x,z,2.37*r,2.31*r)
   collar(x,z,r,.791)
   for(let i=0;i<4;i++){
    const a=x+1.993*i
    sprig(x+r*cos(a),z+.876*r*sin(a),1.24+.32*sin(a*3),a)
   }
  }
 }
 pianoStones()

 function gradeClearances(){
  // 东吴门西面的浅色石带仅高出场地 .021。保护整片拼花和门洞的原有标高。
  groundKeep(133.855,-154,25.047,20.049)
  // 水公园的登桥踏步、穿池的南段跑道及岛上的汀步均低于岸坡，压低接道的外插高程。
  groundKeep(189.065,-50.372,3.752,4.109,.307)
  groundKeep(184.615,-71.155,5.798,4.117,.452)
  groundKeep(179.075,-95.483,10.931,4.971,-1.425)
  // 药学院南侧斜边和教工公寓转角的薄铺板，旧模型的角端会被草坡插过。
  groundKeep(-63,147.85,10.927,10.877)
  groundKeep(-84.39,146.081,25.2,6.7)
  groundKeep(-270.506,-1.595,17.915,12.171,.13)
  // 803 架空层斜对着入口，末排铺板按柱廊角度收口。北侧原来少铺了约半块砖。
  groundKeep(-257.377,-2.707,15.311,9.737)
  const paving=[[-6.121,.012],[-6.085,.124],[-5.908,.133],[-5.861,.094],[-2.731,.149],
   [.271,.091],[.368,.131],[.513,.123],[.556,.013]]
  const start=g.uv.length
  surface([0,.116,.612,.903,1].map(t=>paving.map(([z,h])=>{
   const edge=-263.079+.13074*(z+2.576)
   const y=lerp(min(h,.106),h,up(t,0,.116))
   return [lerp(edge,-250.207,t),lerp(y,.012,up(t,.827,1)),z]
  })),102,0xc4bba9)
  for(let i=start;i<g.uv.length;i+=2){
   g.uv[i]=.627*g.p[3*i/2]
   g.uv[i+1]=.289*g.p[3*i/2+2]
  }
 }
 gradeClearances()

 function diningArcade(){
  first=g.i.length
  // 一、二食堂隔街相望。用原有的路缘降坡接口处理两头，保留中间贯通车道。
  const aprons=current.aprons??=[]
  aprons.push([280,-149.294,0,1,4.314])
  for(const s of duo){
   // 门外铺板接在第一级踏步下。靠近车行道时转为浅坡，排水箅子和压条收在过街面之外。
   const path=[[3.174,0],[3.827,.388],[5.087,.93],[6.667,1],[8.248,1],[11.181,.97],[14.343,.827],[15.863,0]]
     .map(([r,h])=>[280+s*r,-149.33,0,1,h])
   groundKeep(280+9.071*s,-149.124,15.201,6.397)
   pavedWalk(path,[[-1.724,.023],[-1.696,.065],[-1.587,.072],[.236,.134],[1.916,.089],[2.089,.05],[2.18,.013]],0xc7bfae,1.584)
   for(const n of [5.938,12.767]){
    const x=280+n*s
    B(x,-147.349,.036,1.351,.319,.051,0x5d5a52,6)
    for(let j=-5;j<=5;j++)B(x+.119*j,-147.363,.085,.054,.252,.017,0x958e80,6)
    for(const u of duo)B(x,-147.349+.157*u,.063,1.392,.043,.052,0xaaa697,6)
   }
   const X=280+s*11.224
   for(let j=-2;j<=2;j++)B(X+1.383*j,-151.013,.008,1.354,.116,.071,0xe3dace,6)
  }
  // 既有方形花池的边框在上层，根团和四角植物压进池心，不占停车区。
  for(const [x,z] of [[270.842,-142.783],[295.634,-137.923]]){
   groundKeep(x,z,3.811,3.863)
   surface(span(6,t=>span(6,p=>[x+(t-.5)*3.115,.553+.193*sin(PI*t)*sin(PI*p),z+(p-.5)*3.132])),105,0x7f6143)
   for(let i=0;i<12;i++){
    const a=TAU*i/12,r=1.266-.087*cos(a*4)
    const u=x+r*cos(a),v=z+r*sin(a)
    bunch(u,v,.673,.577,.236+.124*cos(i*2.32),H-a,i%2?0x526b35:0x617838,0x7e9345)
   }
  }
 }
 diningArcade()

}

// 水公园双亭与汀步。校方照片中的水杉岛很低，近水是薄石、沙土和埋入坡脚的块石。
function waterParkMargins(){
 const [,north,south]=current.lakeLoops
 const g=facets,first=g.i.length,start=g.n.length
 groundKeep(180.028,-111.43,4.067,10.366)
 groundKeep(180.128,-102.48,7.286,8.159)
 groundKeep(184.54,-99.3,2.659,5.22)
 groundKeep(178.5,-88.25,4.212,6.18)
 groundKeep(181.22,-79.15,11.229,9.743)
 groundKeep(181.69,-73.32,5.475,4.518)
 // 同一材质共享顶点。石缝和树下露出暖色表土，不沿岸线整齐刷成一条直边。
 function vertex(point,dirt){
  const slot=dirt?6:5
  if(point[slot]===undefined){
   const [x,y,z,edge,trail]=point
   const color=edge<.208?0x806951:trail<1.1?0xafa087:0x9b815d
   point[slot]=g.p.length/3
   g.p.push(x,y,z);g.n.push(0,0,0)
   g.c.push(...rgb(dirt?color:0xffffff),dirt?105:20);g.code.push(0,dirt?0:site)
   g.uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
  }
  return point[slot]
 }
 const ramp=(v,a,b)=>clamp((v-a)/(b-a),0,1)
 // 只在两座岛的原轮廓内起坡。两个轮廓都可以沿 z 横切成单区间，折点保留在格网中。
 function knoll(loop){
  const top=loop===north
  const trees=(current.rootstock||[]).filter(([x,z])=>inLoop(loop,x,z))
  const cuts=loop.map(p=>p[1]).sort((a,b)=>a-b)
  const edges=loop.map(([x,z],j)=>[x,z,...loop[(j+1)%loop.length]])
  const rows=[cuts[0]]
  for(let i=1;i<cuts.length;i++){
   const a=cuts[i-1],b=cuts[i],n=ceil((b-a)/.573)
   for(let j=1;j<=n;j++)rows.push(lerp(a,b,j/n))
  }
  let prev
  for(let z of rows){
   const xs=[]
   for(let [x,u,y,v] of edges)if(z>=min(u,v)&&z<=max(u,v))xs.push(lerp(x,y,(z-u)/(v-u)))
   const lo=min(...xs),hi=max(...xs),n=ceil((hi-lo)/.618)
   const row=[]
   for(let i=0;i<=n;i++){
    const x=n?lerp(lo,hi,i/n):lo
    let edge=1.75
    for(let e of edges)edge=min(edge,distLine(x,z,...e))
    const trail=top?distLine(x,z,179.6,-103.9,179.6,-99.4):distLine(x,z,178.5,-91.9,178.8,-86.4)
    const wood=top?distLine(x,z,176.1,-102.3,186.9,-107.1):distLine(x,z,178.596,-83.28,184.144,-81.64)
    const grass=ramp(trail,1.239,1.743)*ramp(wood,top?1.47:2.68,top?2.39:3.62)
    const roots=trees.some(([a,b])=>(x-a)**2+(z-b)**2<.411)
    const h=.072+(roots?.074:0)+grass*(.194+.067*sin(1.522*x+.833*z)+.085*cos(1.297*z-.343*x))
    const y=.001+ramp(edge,0,.39)*.034+ramp(edge,.29,1.5)*(h-.034)
    row.push([x,y,z,edge,trail])
   }
   if(prev){
    // 两行宽度不同时按相对进度衔接三角面，尖角不产生折回和退化面。
    const m=prev.length-1
    let a=0,b=0
    while(a<m||b<n){
     const p=prev[a],q=row[b]
     const r=b===n||a<m&&(a+1)*n<(b+1)*m?prev[++a]:row[++b]
     const u=q[0]-p[0],v=q[1]-p[1],w=q[2]-p[2],X=r[0]-p[0],Y=r[1]-p[1],Z=r[2]-p[2]
     const nx=v*Z-w*Y,ny=w*X-u*Z,nz=u*Y-v*X,l=hypot(nx,ny,nz)
     if(abs(ny)<.000001)continue
     const edge=(p[3]+q[3]+r[3])/3,walk=(p[4]+q[4]+r[4])/3
     const x=(p[0]+q[0]+r[0])/3,vz=(p[2]+q[2]+r[2])/3
     const soil=trees.some(([u,v])=>(x-u)**2+(vz-v)**2<.375)
     const dirt=soil||edge<.431+.071*sin(vz*4.71)||walk<1.05&&(top?vz>-102.91:vz<-85.61)
     for(let point of [p,q,r]){
      const index=vertex(point,dirt),off=index*3
      g.i.push(index)
      g.n[off]+=nx/l;g.n[off+1]+=ny/l;g.n[off+2]+=nz/l
     }
    }
   }
   prev=row
  }
 }
 knoll(north)
 knoll(south)
 for(let i=start;i<g.n.length;i+=3){
  const l=hypot(g.n[i],g.n[i+1],g.n[i+2])
  g.n[i]/=l;g.n[i+1]/=l;g.n[i+2]/=l
 }
 // 根际、石缝的几小簇莎草直接采样新坡面，不在水中或步道上另植。
 const batches=current.tufts??=new Map()
 for(let [x,z,w] of [
  [178.054,-113.883,1.06],[178.24,-113.536,.623],[181.378,-113.41,.868],
  [178.252,-109.719,.755],[177.943,-109.384,1.117],[178.297,-109.033,.724],
  [181.858,-108.958,.908],[182.25,-108.464,.671],[182.763,-107.548,.993],
  [178.018,-101.498,.826],[178.224,-101.049,.709],[181.439,-100.311,.95],
  [181.19,-100.576,.646],[182.201,-98.505,.764],[182.491,-98.412,1.132],
  [183.794,-101.372,.715],[185.456,-97.611,.91],[185.68,-97.981,.678],
  [176.876,-90.297,.853],[177.066,-90.016,.671],[176.778,-88.585,.954],
  [176.644,-88.043,.647],[176.79,-87.539,.741],[180.122,-88.392,.717],
  [180.436,-87.578,.828],[180.724,-87.229,1.057],[180.581,-86.763,.652],
  [181.568,-86.196,.782],[176.75,-76.596,.727],[177.407,-76.889,.935],
  [180.655,-74.321,.698],[181.657,-71.752,.847],[184.6,-73.967,.97]
 ]){
  const kind=floor(landNoise(round(x*39),round(z*32))*3)
  for(let t=first;t<g.i.length;t+=3){
   const a=g.i[t]*3,b=g.i[t+1]*3,c=g.i[t+2]*3,p=g.p
   if(z<p[a+2]||z>p[b+2])continue
   const u=p[b]-p[a],v=p[b+2]-p[a+2],m=p[c]-p[a],n=p[c+2]-p[a+2]
   const X=x-p[a],Z=z-p[a+2],s=u*n-v*m,i=(X*n-Z*m)/s,j=(Z*u-X*v)/s
   if(i<0||j<0||i+j>1)continue
   const h=p[a+1]+i*(p[b+1]-p[a+1])+j*(p[c+1]-p[a+1])
   if(!batches.has(kind))batches.set(kind,[])
   batches.get(kind).push(x,h-.038,z,w,sin(13*x+z)*PI)
   break
  }
 }
 // 石板用八角薄面，四边下收嵌入土里。沿原汀步 .433 和木亭 .391 的顶面分级，中央保留足宽净面。
 function slab(x,z,w,d,a,y,c,end){
  const s=sin(a),t=cos(a)
  const v=[[-.5,-.293],[-.416,-.5],[.332,-.5],[.5,-.346],[.5,.291],[.389,.5],[-.371,.5],[-.5,.224]]
  // 转角踏石的前后边共用相邻两阶的斜率，内弯侧收窄，外弯侧张开。
  const ring=v.map(([u,b])=>end==null?[x+w*t*u+d*s*b,y,z-w*s*u+d*t*b]:
   [x+w*u,y,z+d*b-w*u*lerp(a,end,b+.5)])
  face(ring,[0,1,0],c,12)
  for(let j=0;j<8;j++){
   const p=ring[j],q=ring[(j+1)%8],dx=q[0]-p[0],dz=q[2]-p[2],l=hypot(dx,dz)
   landQuad(p,q,[q[0],.001,q[2]],[p[0],.001,p[2]],[dz/l,0,-dx/l],tint(c,.861),12)
  }
 }
 for(let stone of [
  [179.671,-100.062,2.071,.555,-.146,.309,0xb0a499],
  [179.656,-100.67,1.934,.528,-.079,.192,0xb6ad9e],
  // 最后三阶逐渐转向木桥边梁，踏面上端平行于桥板。
  [179.6,-101.157,1.731,.386,.124,.146,0xaa9f92,-.079],
  [179.6,-101.588,1.813,.424,.279,.297,0xbbae99,.124],
  [179.6,-102.043,1.831,.440,.457,.451,0xac9f8b,.279],
  [178.315,-91.241,1.568,.53,-.146,.306,0xb3a799],
  [178.487,-90.623,1.836,.554,-.075,.191,0xb9af9f],
  [178.642,-90.016,1.777,.47,.031,.112,0xaa9f90],
  [178.593,-89.391,1.714,.473,-.067,.103,0xb5a88e],
  [178.215,-88.785,.858,.478,-.047,.117,0xb09f8a],
  [179.084,-88.731,.794,.389,.068,.101,0xa49783],
  [178.705,-88.142,1.817,.469,-.029,.104,0xafa69a],
  [178.692,-87.541,1.859,.483,-.092,.124,0xb5a691],
  [178.781,-86.898,2.117,.543,-.203,.169,0xae9f89],
  [178.903,-86.268,2.264,.585,-.218,.289,0xa99a86]
 ])slab(...stone)
}
