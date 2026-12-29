// 未来校区的实景草坪很平缓。地形只在树穴、路肩和坡脚收坡，保留中轴开阔的视线。
// 按世界坐标放到校园树列生成后。整片坡面沿用原来的地表材质，季节、阴影和雨雪连续。
function wujiangLandform(){
 const clamp01=x=>max(0,min(1,x))
 const smooth=x=>{x=clamp01(x);return x*x*(3-2*x)}
 const seq=(a,b,n)=>Array.from({length:n+1},(_,j)=>lerp(a,b,j/n))
 const kerb=0xb3b6ad,graniteCap=0xc1c2b8,earth=0x846746
 // 每一断面共用顶点。网格沿主坡方向排列，栽植带和护岸用同一套断面。
 // 地面最下沿保留竖直厚度，贴近地面看时也没有透明缝。
 function surface(rows,inside){
  const first=facets.i.length
  const m=rows.length,n=rows[0].length,s=facets.p.length/3,edges=[]
  const neg=(rows[0][1][0]-rows[0][0][0])*(rows[1][0][2]-rows[0][0][2])<
    (rows[0][1][2]-rows[0][0][2])*(rows[1][0][0]-rows[0][0][0])
  const active=(i,j)=>i>=0&&j>=0&&i<n-1&&j<m-1&&(!inside||inside(
   (rows[j][i][0]+rows[j+1][i+1][0])*.5,(rows[j][i][2]+rows[j+1][i+1][2])*.5))
  function side(a,b){edges.push([a,b])}
  function skirt([a,b]){
   if(neg)[a,b]=[b,a]
   const dx=b[0]-a[0],dz=b[2]-a[2],l=hypot(dx,dz)
   face([a,b,[b[0],-.012,b[2]],[a[0],-.012,a[2]]],[dz/l,0,-dx/l],0x816d4f,6)
  }
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const [x,y,z]=rows[j][i]
   const a=rows[j][max(0,i-1)],b=rows[j][min(n-1,i+1)]
   const u=rows[max(0,j-1)][i],v=rows[min(m-1,j+1)][i]
   const q=V(...v).sub(V(...u)).cross(V(...b).sub(V(...a))).normalize()
   if(q.y<0)q.negate()
   facets.p.push(x,y,z);facets.n.push(q.x,q.y,q.z)
   facets.c.push(1,1,1,20);facets.code.push(0,site)
   facets.uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
   if(!active(i-1,j-1))continue
   const t=s+j*n+i
   if(neg)facets.i.push(t-n-1,t-n,t,t-n-1,t,t-1)
   else facets.i.push(t-n-1,t,t-n,t-n-1,t-1,t)
   if(!active(i-1,j-2))side(rows[j-1][i-1],rows[j-1][i])
   if(!active(i,j-1))side(rows[j-1][i],rows[j][i])
   if(!active(i-1,j))side(rows[j][i],rows[j][i-1])
   if(!active(i-2,j-1))side(rows[j][i-1],rows[j-1][i-1])
  }
  const end=facets.i.length
  edges.forEach(skirt)
  // 树穴和草丛按已生成的三角面插值，斜坡上的高、低两侧分别着地。
  // 只检索当前这一小块草坪，不改全局地面高度或取景。
  return (x,z)=>{
   const p=facets.p,ix=facets.i
   for(let i=first;i<end;i+=3){
    const a=3*ix[i],b=3*ix[i+1],c=3*ix[i+2]
    if(x<min(p[a],p[b],p[c])||x>max(p[a],p[b],p[c])||
       z<min(p[a+2],p[b+2],p[c+2])||z>max(p[a+2],p[b+2],p[c+2]))continue
    const u=x-p[a],v=z-p[a+2],bx=p[b]-p[a],bz=p[b+2]-p[a+2],cx=p[c]-p[a],cz=p[c+2]-p[a+2]
    const d=bx*cz-bz*cx,l=(u*cz-v*cx)/d,r=(v*bx-u*bz)/d
    if(l>=-1e-6&&r>=-1e-6&&l+r<=1.000001)return p[a+1]*(1-l-r)+p[b+1]*l+p[c+1]*r
   }
   return 0
  }
 }
 function panel(xs,zs,height,inside){
  return surface(zs.map(z=>xs.map(x=>[x,height(x,z),z])),inside)
 }
 // 雨水口嵌入路肩，槽上有短格栅，和边石留出高差。
 function grate(x,z,y,a=0){
  at(x,z,a,()=>{
   B(0,0,-.003,.567,1.085,y+.012,0x90928d,6)
   B(0,0,y+.009,.453,.967,.028,0x414746,6)
   for(let i=-3;i<=3;i++)B(0,.127*i,y+.03,.463,.055,.025,0x767d78,6)
   B(0,0,y+.028,.04,.963,.031,0x6d7374,6)
  })
 }
 function rim(x,z,u,v,y=.174,w=.171,stoneC=kerb,cut=2.816,base=0){
  const l=hypot(x-u,z-v),n=max(1,round(l/cut)),a=atan2(z-v,u-x)
  stroke(x,z,u,v,base-.004,w*.835,(y-base)*.806,0x7d7b70,6)
  for(let i=0;i<n;i++){
   const f=(i+.5)/n
   B(lerp(x,u,f),lerp(z,v,f),base-.003,l/n-.023,w,y-base+.003,tint(stoneC,.958+.043*sin(i*5.72+x*.91)),6,0,a)
  }
 }
 // 泥土略低于覆土外缘。避免一排相同圆色块，浅褐内圈和土粒的尺寸由树位决定。
 function roots(x,z,grade,r,limit=9){
  const y=grade(x,z)
  soft(x,z,r*1.532,r*1.371,0,.874)
  const t=x*12.765+z*2.134,n=9,ps=[],qs=[],c=tint(earth,.969+.105*cos(t))
  for(let j=0;j<n;j++){
   const a=t+TAU*j/n,l=r*(1+.12*sin(j*15.784+t)),dx=min(limit,l*cos(a)),dz=l*.889*sin(a)
   ps.push([x+dx,grade(x+dx,z+dz)+.047+.013*cos(a*5),z+dz])
   qs.push([x+dx*.716,grade(x+dx*.716,z+dz*.716)+.071+.017*cos(a*3),z+dz*.716])
  }
  for(let j=0;j<n;j++){
   const a=(j+1)%n
   face([ps[j],ps[a],qs[a],qs[j]],[0,1,0],tint(c,.978+.083*cos(j+t)),6)
   face([qs[j],qs[a],[x,y+.045,z]],[0,1,0],tint(c,.744+.079*cos(j*7.53)),6)
   const u=ps[j],v=ps[a],dx=v[0]-u[0],dz=v[2]-u[2],l=hypot(dx,dz)
   face([u,v,[v[0],-.008,v[2]],[u[0],-.008,u[2]]],[dz/l,0,-dx/l],0x70553e,6)
  }
  for(let i=0;i<3;i++){
   const a=t+i*2.462,u=x+min(limit*.889,r*.795*cos(a)),v=z+r*.711*sin(a)
   B(u,v,grade(u,v)-.033,.184,.123,.147+.02*sin(a),i===0?0x866743:0xab895d,6,0,a*.575)
  }
 }
 // 麦冬的三个叶片从同一个土点里长出，冬天仅留下树下土圈。
 function liriope(x,z,grade,size){
  const t=x*21.975+z*12.893
  for(let j=0;j<3;j++){
   const a=t+2.094*j,u=x+size*.105*cos(a),v=z+size*.105*sin(a)
   const h=size*(.217+.162*(j===0?1:abs(sin(a*.512))))
   B(u,v,grade(u,v)-.097,size*.144,size*.191,.097+h,
     j===0?0x50773c:j===1?0x6c963c:0x91ad47,38,0,-a)
  }
 }
 // 一期中轴。校方航拍 225.35、268.49、281.16 秒可见树带、敞开的草坪和东吴门下的暗灰石板。
 // 最外一排树根在草坪内，内排树根在中轴带里，支架低端埋进栽植土。
 function forecourt(){
  groundKeep(218.57,0,73.382,105.36)
  const trunk=j=>199.417+j*5.16
  const spine=j=>198.472+4.741*j
  const middle=(x,z)=>.126+(.123+.032*sin(x*.752))*smooth((2.844-abs(z))/1.792)*smooth(min(x-196.824,228.478-x)/2.54)
  const rowHeight=panel([196.824,...seq(spine(0),spine(5),10),225.549,228.478],[-2.844,-2.141,-1.34,0,1.34,2.141,2.844],middle)
  rim(196.873,-2.809,196.873,2.809,.147,.139)
  rim(228.437,-2.809,228.437,2.809,.147,.139)
  // 门洞下每块暗灰石板都有厚度。两端顺门前铺地找平，四个柱脚的地灯继续外露。
  B(238.625,0,-.004,11.5,17.685,.054,0x6a716e,6)
  for(let i=0;i<9;i++)for(let j=-7;j<7;j++){
   const x=232.884+(i+.5)*1.276,z=1.264*(j+.5)
   const h=.055+.025*smooth(min(i,8-i,6.5-abs(j+.5))*.54)
   B(x,z,.048,1.25,1.239,h-.035,(i+2*j)%3?0x919490:0x979a96,6)
  }
  for(let s of duo){
   // 浅色台阶顺双塔一侧的镜池延伸，水边窄条石和树列一侧错开排缝。
   const xx=[185.47,185.84,187.728,189.594,189.976]
   const zz=[8.765,10.993,13.411,15.7,18.934,21.271,25.42,31.79,36.183,41.512,46.78,48.201,49.657,51.27]
   panel(xx,zz.map(z=>s*z),(x,z)=>.039+smooth(min(abs(z)-8.765,51.27-abs(z))/2.584)*(.064+.035*(1-abs(x-187.73)/2.27)))
   for(let j=0;j<23;j++)rect(187.735,(11.057+j*1.714)*s,4.275,.055,j%5===0?'#989e9d':'#b7b7b2')
   for(let x of [185.854,188.114,189.51])rect(x,30.017*s,.075,39.622,'#b5b3ac')
   rim(185.66,10.377*s,185.66,49.683*s,.146,.237)
   // 纵向深条按树列留缝，靠西近平地，门侧以浅坡收起。
   const aisle=(x,z)=>.039+.089*smooth(min(x-193.86,229.119-x)/2.561)*(.75+.25*(1-abs(abs(z)-5.105)/3.323))
   panel([193.86,195.343,196.824,201.579,206.334,211.089,215.844,220.599,226.044,227.42,229.119],
      [2.888,3.221,5.105,7.139,8.351].map(z=>s*z),aisle)
   for(let i=1;i<15;i++)rect(193.908+i*2.339,s*5.157,.074,4.041,i%3===0?'#737c7e':'#80878a')
   for(let z of [3.109,7.183])rect(211.016,z*s,34.341,.088,'#aaa99d')
   rim(196.841,s*2.846,228.48,s*2.846,.149,.14)
   for(let i=0;i<6;i++)roots(spine(i),2.141*s,rowHeight,.535)
   // 背向长拱廊看，草坪绕过说明牌和东吴门的灰石铺地。折角和门前树池不分成漂浮片。
   const xxL=[190.038,191.519,193.697,196.566,...Array.from({length:6},(_,i)=>trunk(i)),228.617,231.041,234.26,238.994,243.522,247.772,250.427]
   const zzL=[8.421,10.227,12.67,15.205,18.947,20.62,22.884,25.74,29.041,32.334,36.293,40.431,44.572,47.379,49.438].map(z=>s*z)
   function grass(x,z){
    let v=abs(z)
    let e=min(x-190.038,250.427-x,49.438-v,v-8.421,
       hypot(max(x-196.566,0),max(v-18.947,0)),hypot(max(238.994-x,0),max(v-22.884,0)),hypot(max(228.617-x,0),max(v-10.227,0)))
    const crest=(u,v0,w,d)=>smooth(1-hypot((x-u)/w,(v-v0)/d))
    const h=.293+.512*crest(208.67+s*2.466,34.284,20.328,13.157)+
            .391*crest(231.312,28.116+s*4.532,15.578,12.581)+
            .134*sin(.238*x+.137*v)*cos(.152*v-.042*x)
    return .144+smooth(e/6.768)*h
   }
   const lawnHeight=panel(xxL,zzL,grass,(x,z)=>!(x<196.566&&abs(z)<18.947||x>238.994&&abs(z)<22.884||x>228.617&&abs(z)<10.227))
   // 一条条同方向的浅草纹投在真实草坡上。边缘密、中央低，以草坡的受光为主。
   pen.save()
   pen.beginPath()
   for(let [x,z] of [[190.2,19.08],[196.681,19.08],[196.681,8.571],[228.474,8.571],
      [228.474,10.362],[238.812,10.362],[238.812,22.984],[250.316,22.984],
      [250.316,49.307],[190.2,49.307]])pen.lineTo(x,s*z)
   pen.closePath();pen.clip()
   for(let j=0;j<14;j++)rect(192.116+j*4.46,s*28.328,4.46,45.743,j%2?'#63885828':'#a1b77918')
   for(let [x,z,r] of [[198.57,37.82,2],[228.22,15.39,1.17],[242.11,45.386,1.52],[203.3,24.513,.88]]){
    for(let j=0;j<8;j++){
     const a=j*2.416+x*.122
     rect(x+1.57*r*cos(a),s*(z+r*sin(a)),2.614*r,.814*r,j%2?'#bbb86734':'#60794932',.08*sin(a))
    }
   }
   pen.restore()
   for(let i=0;i<6;i++){
    const x=trunk(i)
    roots(x,10.227*s,lawnHeight,.821)
    liriope(x-.54,11.105*s,lawnHeight,.826+.143*sin(x))
   }
   for(let j=0;j<10;j++){
    const x=192.44+j*5.864+.923*sin(j*4.794+s),z=s*(48.397+.451*sin(x))
    liriope(x,z,lawnHeight,.686+.224*sin(x*3.93))
   }
   for(let [x,z] of [[191.34,19.72],[190.53,20.15],[190.91,28.89],[190.73,31.16],[197.24,17.03],
          [239.49,23.65],[239.92,23.71],[249.8,25.02],[249.57,42.21],[249.77,43.02]]){
    liriope(x,z*s,lawnHeight,.772+.131*cos(x*z+s))
   }
   rim(190.021,s*18.951,190.021,s*49.51,.171,.139,kerb,2.764)
   rim(190.051,s*49.452,250.504,s*49.452,.158,.122,graniteCap,3.66)
   rim(250.486,s*22.879,250.486,s*49.39,.173,.167,kerb,2.518)
   rim(196.542,s*8.416,228.587,s*8.416,.163,.149,kerb,2.029)
   rim(196.52,s*8.493,196.52,s*18.949,.152,.141)
   rim(190.107,s*18.944,196.474,s*18.944,.164,.127)
   rim(228.619,s*10.177,238.98,s*10.177,.172,.167)
   rim(239.024,s*10.251,239.024,s*22.902,.172,.167)
   rim(239.139,s*22.857,250.341,s*22.857,.166,.166)
   // 时景照片里，草地边安装着红色栓体，旁边有一只贴地的圆井盖。
   if(s<0){
    let x=191.485,z=-24.017,b=lawnHeight(x,z)
    B(x,z,b-.113,.446,.437,.198,0x777f71,6)
    B(x,z,b+.068,.276,.291,.902,0xb03c29,6)
    B(x,z,b+.407,.632,.261,.256,0xb3412e,6)
    for(let k of duo)B(x+k*.324,z,b+.368,.106,.336,.338,0x852f24,6)
    B(x,z,b+.693,.46,.431,.123,0x902c26,6)
    B(x,z,b+.805,.381,.36,.153,0xc2472b,6)
    B(x,z,b+.971,.118,.137,.116,0x743422,6)
    const u=x+.086,v=z+1.766,h=lawnHeight(u,v)
    disc(u,v,h-.112,.598,.139,0x667771,6,9)
    disc(u,v,h+.025,.483,.034,0x839591,6,8)
    for(let j=-2;j<=2;j++)B(u+.14*j,v,h+.051,.052,.574-.067*abs(j),.014,0x5b6d69,6)
   }
  }
 }
 // 西直道外的步道。旗台与体育馆之间的照片可见草皮的切边、树列和浅色人行道。
 // 场门处石条收成低坡，护树带在灯座处压低，给原本的门前开口留出净宽。
 function athletics(){
  groundKeep(219.676,237,8.652,117.1)
  for(let [a,b] of [[178.59,232.464],[241.536,295.307]]){
   const zs=[a,a+.583,a+1.621,...seq(a+3.297,b-3.297,round((b-a)/3.125)),b-1.621,b-.583,b]
   const flat=z=>smooth(min(z-a,b-z)/2.603)
   const paving=(x,z)=>.044+flat(z)*(.114+.036*(x-215.79)/3.47)
   panel([215.573,216.61,218.243,219.279],zs,paving)
   for(let j=0;j<(b-a-1.625)/1.764;j++)rect(217.419,a+1.785+j*1.764,3.734,.076,'#bbbdb6')
   for(let x of [216.607,218.242])rect(x,(b+a)*.5,.071,b-a,'#c6c6bf')
   rim(215.493,a+2.606,215.493,b-2.606,.186,.234,graniteCap,1.974)
   rim(219.321,a+.469,219.321,b-.469,.214,.168,graniteCap,2.531)
   for(let z of [a+5.312,(a+b)*.5+.937,b-5.029])grate(215.913,z,.169)
   const cut=[203.086,263.153,270.914]
   const xs=[219.343,219.876,221.198,222.383,223.416,223.874]
   const bank=(x,z)=>{
    let edge=min(x-219.343,223.874-x)
    let q=.088+.11*smooth((223.874-x)/1.123)+.139*smooth(edge/1.343)*(.86+.14*cos(z*.617))
    for(let c of cut)q=lerp(q,.097,smooth((2.043-hypot(x-223.59,z-c))/1.087))
    return .048+flat(z)*(q-.048)
   }
   const zone=[...zs]
   for(let c of cut)for(let z of [c-.721,c+.721])if(z>a&&z<b)zone.push(z)
   const strip=panel(xs,zone.sort((x,y)=>x-y),bank)
   for(let [x,z] of busy)if(abs(x-221.198)<.15&&z>a+1&&z<b-1){
    roots(x,z,strip,.849)
    liriope(x+.942,z-.599,strip,.891+.148*sin(z))
    liriope(x-.966,z+.693,strip,.693+.154*sin(z*2.388))
   }
   // 跑道边的深色排水条在灯座前断开。
   for(let [f,g] of a<220?[[198.809,202.247],[203.964,231.875]]:[[241.907,262.442],[263.727,270.09],[271.714,275.628]]){
    rim(223.893,f,223.893,g,.102,.123,0x8b8c7c,2.608)
   }
   for(let z of [a+.829,b-.829]){
    B(215.484,z,.004,.227,.524,.061,0xa3a49d,6)
    B(215.484,z+(z>a+1?-1:1)*1.092,.004,.227,1.566,.129,0xadb1ab,6)
   }
  }
 }
 // 运河一侧。车道、略拱起的行道树土带、顺着河岸转弯的窄步道和临水树篱依次排开。
 // 吴江段主路异常宽，树带在几个过街口会缓慢跌落，避免把斑马线和通道截断。
 function canal(){
  const trace=[[302.039,-225],[303.373,-139],[305,0],[308.182,91],[308.875,117],[310.519,175],[313.906,294],[314.08,302]]
  function path(z){
   for(let j=1;j<trace.length;j++)if(z<=trace[j][1]){
    const [u,v]=trace[j-1],[x,y]=trace[j]
    return lerp(u,x,(z-v)/(y-v))
   }
  }
  const side=296.852
  for(let [from,to] of [[-221.632,-111.176],[-106.786,-5.533],[5.533,114.308],
      [119.654,171.966],[178.109,235.337],[239.882,298.979]]){
   const far=z=>path(z)-1.242
   const markers=seq(from,to,ceil((to-from)/4.68))
   markers.push(from+.86,from+2.162,to-2.162,to-.86)
   for(let [,z] of trace)if(z>from&&z<to)markers.push(z)
   markers.sort((a,b)=>a-b)
   const factors=[0,.083,.24,.47,.682,.866,1]
   const crest=(x,z)=>{
    const span=far(z)-side,u=(x-side)/span,t=smooth(min(z-from,to-z)/3.741)
    let crown=sin(PI*u)*(.224+.031*span+.091*cos(.183*z)+.051*sin(.47*z))
    return .041+t*(.138-.046*u+crown*(.73+.28*sin(u*5.811+z*.024)))
   }
   const strip=surface(markers.map(z=>factors.map(f=>{
    const x=lerp(side,far(z),f)
    return [x,crest(x,z),z]
   })))
   // 临水步行带西边随着栽植土收坡，东边贴绿篱。遇横向通道时石条提前退下。
   surface(markers.map(z=>[-1.223,-.911,0,.914,1.192].map(u=>{
    const t=smooth(min(z-from,to-z)/2.934)
    return [path(z)+u,.042+t*(.118-.046*abs(u)/1.23),z]
   })))
   const turn=[from+2.935,...trace.map(p=>p[1]).filter(z=>z>from+2.986&&z<to-2.986),to-2.935]
   for(let j=1;j<turn.length;j++){
    const a=turn[j-1],b=turn[j],x=path(a),u=path(b)
    rim(x-1.229,a,u-1.229,b,.164,.149,0xac9e82,3.082)
    rim(x+1.187,a,u+1.187,b,.153,.114,0xc5b799,3.637)
    const steps=round((b-a)/1.833),ang=atan2(u-x,b-a)
    for(let k=0;k<steps;k++)rect(lerp(x,u,(k+.5)/steps),lerp(a,b,(k+.5)/steps),2.343,.075,'#b2a485',ang)
   }
   // 外边界分段避让，防止另一套通用路缘在这里截断。
   const n=ceil((to-from)/24.187),step=(to-from)/n
   for(let i=0;i<n;i++){
    const a=from+i*step,b=a+step,end=path(b)+1.735
    groundKeep((end+side)*.5,(a+b)*.5,end-side-.057,step+.074)
   }
   // 内侧在土坡略高的地方露一段灰色锁边石，外侧让草土直接落向步道。
   rim(side+.078,from+3.721,side+.078,to-3.721,.204,.165,kerb,3.744)
   for(let [x,z] of busy){
    if(z<from+1.197||z>to-1.197||x<side+1.245||x>far(z)-.688)continue
    // 树基宽达一米。靠步行道的一面切直，背面向宽草坪扩开，行人一侧不伸出石条。
    const r=min(1.245,1.173+.119*sin(z*.64),min(z-from,to-z)*.901)
    roots(x,z,strip,r,far(z)-x-.147)
    // 大树根部原有一米见方的基座，侧根在埋入土圈前分成两层。
    for(let j=0;j<3;j++){
     const a=j*H+H+.211*cos(z+j*2.164),dx=cos(a),dz=sin(a)
     const m=strip(x+dx*.541,z+dz*.541)
     B(x+dx*.54,z+dz*.54,m-.076,.368,.213,.287+.044*cos(z*1.67+j),0x624832,6,0,-a)
     if(j===1){
      const u=x+dx*.781,v=z+dz*.781
      B(u,v,strip(u,v)-.068,.264,.143,.205,0x715137,6,0,.168-a)
     }
    }
    const size=.831+.225*sin(z*9.32)
    liriope(x-.765,z-.816,strip,size)
    liriope(x-1.189,z+.479,strip,size+.127)
    liriope(x+.362,z+.891,strip,size+.156)
    if(z>from+2.118&&z<to-2.118)liriope(x+.051,z-1.249,strip,.873)
   }
  }
 }
 // 原有河边矮篱只在暗绿基座上叠一层稀疏方块。给每段的迎人面和冠顶补小叶簇，
 // 跟着已生成的两种高度取点，保留缺口、原树篱的高度节奏和临河视线。
 function hedgeTips(){
  const end=boxes.length
  for(let i=0;i<end;i+=11){
   if(boxes[i+7]!==2||boxes[i+3]<9)continue
   const x=boxes[i],z=boxes[i+1],w=boxes[i+3],d=boxes[i+4],h=boxes[i+5],c=boxes[i+6],a=boxes[i+9]
   const canal=x>302&&x<318&&z>-232&&z<304&&abs(d-1.408)<.003
   const north=abs(x+48.734)<.1&&abs(z+313.017)<.1&&abs(d-.913)<.003
   if(!canal&&!north)continue
   const sign=canal?1:-1,n=ceil(w/1.146)
   at(x,z,a,()=>{
    for(let j=0;j<n;j++){
     const phase=x*3.411+j*2.37,z0=cos(phase*1.428)
     const u=w*((j+.51+.093*z0)/n-.5),v=sign*d*(.373+.049*z0)
     const y=h*(.601+.128*sin(phase*1.133))
     // 顶面错开高低，让几段压低的修剪口仍然可以看见。
     const l=.738+.179*sin(phase),height=h*(.988+.117*cos(phase*.681))-y
     B(u,v,y,l,d*.388,height,tint(c,1.059+.125*sin(phase*4.128)),2)
     if(j%3!==1){
      B(u+.088,v-sign*d*.161,h*.904,.483+.115*z0,d*.46,h*(.309+.126*sin(phase)),
        tint(c,1.136+.114*cos(phase*.83)),2)
     }
     if(j%3===1){
      B(u-.179,v+sign*d*.115,y-.075,.278,d*.177,.279+.085*z0,tint(c,1.288+.165*z0),38)
     }
    }
   })
  }
 }
 // 北侧路环内沿用原来的空草甸。没有额外的池塘，收坡在林带和道路之前结束。
 // 轻微隆起的草面之间留一条更低的弯曲浅沟，褐色裸土沿沟壁断续露出。
 function northMeadow(){
  const x0=-50.571,z0=-216.434,rx=39.328,rz=31.38
  groundKeep(x0,z0,rx*2+.319,rz*2+.497)
  const swale=x=>-219.071+6.31*sin(.076*x+.319)+.131*(x-x0)
  const dome=(x,z,u,v,w,d)=>smooth(1-hypot((x-u)/w,(z-v)/d))
  // 高差主要来自坡脊，顺地势缓落，草坪中心可见两个互相错开的低峰。
  function height(x,z){
   const dx=(x-x0)/rx,dz=(z-z0)/rz
   const toe=1-(dx**4+dz**4)**.25
   const bowl=.107+.369*smooth(toe/.334)
   const curve=smooth(1-abs(z-swale(x))/4.857)
   const high=.691*dome(x,z,-66.541,-229.337,24.85,14.708)+
       .531*dome(x,z,-36.514,-206.169,19.459,16.658)
   return .036+.763*smooth(toe/.317)*max(.058,bowl+high-.361*curve+.066*sin(x*.281+z*.072)+.043*cos(z*.531))
  }
  const rows=[]
  for(let z of seq(-.999,.999,24)){
   const half=rx*(1-z**4)**.25
   rows.push(seq(-1,1,28).map(u=>{
    const x=x0+u*half,v=z0+z*rz
    return [x,height(x,v),v]
   }))
  }
  const grade=surface(rows)
  const cuts=[[-77.86,-62.21],[-57.92,-44.713],[-33.217,-27.147]]
  for(let [a,b] of cuts){
   // 斜坡上土色深浅分别落在真实起伏的三角面上，不能用不随坡起落的平板。
   const mid=(a+b)*.5
   const top=[],bottom=[]
   for(let i=0;i<=12;i++){
    const x=lerp(a,b,i/12),q=swale(x),r=sin(PI*i/12)
    top.push([x,q+.156-r*(.868+.325*cos(x*1.829))])
    bottom.push([x,q+.199+r*(1.176+.329*sin(x*.981))])
   }
   fill([...top,...bottom.reverse()],'#ac9567')
   for(let i=0;i<21;i++){
    const x=mid+sin(i*1.709+mid)*(b-a)*.392,v=swale(x)+.66*sin(i*.371+a)
    const h=grade(x,v)
    rect(x,v,.719+.372*sin(i*.89),.254+.14*cos(i*1.868),i%3===0?'#957f5766':'#d4b77770',cos(x*.076)*.483)
    if(i%4)continue
    B(x,v,h-.198,.388,.272,.289+.037*sin(x),i%3?0x8f7650:0xb2986b,6,0,sin(x*.457))
   }
  }
  // 微小的土块和长草集中在退坡边上，不铺满全场。
  for(let j=0;j<40;j++){
   const a=j*2.39996,t=.709+.159*sin(j*9.338)
   const x=x0+t*rx*cos(a),z=z0+t*rz*sin(a),y=grade(x,z)
   if(abs(z-swale(x))<1.79)continue
   for(let i=0;i<3;i++){
    const q=a+i*2.09,l=.122+.166*abs(sin(i*1.36+j*.835))
    B(x+.214*cos(q),z+.178*sin(q),y-.145,.123,l*.653,.164+l,i%2?0x739b45:0x8ba751,38,0,q)
   }
  }
 }
 // 北桥以东。沿直河段向南展开，不越过桥栏和桥头横向入口。
 function northernBank(){
  const a=-110.451,b=5.761,slope=-7/152
  const bank=x=>-321+(x+144)*slope+9.325
  const angle=-atan2(slope,1),dx=b-a,len=hypot(dx,dx*slope)
  groundKeep((a+b)*.5,bank((a+b)*.5)+4.367,len+.108,9.118,angle)
  const c=0x969585
  // 岸墙块石往水面伸出一层湿润深脚。上沿浅色压顶被分成一段段短石。
  stroke(a,bank(a)+.085,b,bank(b)+.085,-.018,.71,.176,0x656961,6)
  stroke(a,bank(a)+.158,b,bank(b)+.158,.145,.518,.253,c,6)
  rim(a,bank(a)+.156,b,bank(b)+.156,.471,.592,0xb9b6a9,2.475,.392)
  function edge(x,d){
   const rise=smooth(min(x-a,b-x)/5.611)
   const toe=smooth((8.272-d)/4.093)
   const shoulder=d<1.844?smooth((d-.419)/1.424):1
   return .055+toe*(.353+rise*shoulder*(.103+.087*cos(x*.408)+.148*sin(x*.091)))
  }
  const xs=seq(a,b,36),ys=[.425,1.861,3.156,4.991,6.837,8.276]
  const grade=surface(xs.map(x=>ys.map(d=>[x,edge(x,d),bank(x)+d])))
  for(let [x,z] of busy){
   if(x<a+1||x>b-1)continue
   const d=z-bank(x)
   if(d<4||d>6.74)continue
   roots(x,z,grade,.649)
  }
  // 水线的小石趾从深到浅，顶部季节色跟随降雪。冬季保留石岸，隐去低草。
  for(let j=0;j<11;j++){
   const x=a+5.461+j*9.712+1.603*cos(j*2.078)
   for(let i=0;i<4;i++){
    let u=x+i*.616,z=bank(u)-.263-.119*(i%2),h=.177+.088*cos(j+2.29*i)
    B(u,z,-.014,.686,.49+.216*sin(i*2.27),h+.034,tint(0x80816c,.958+.14*sin(7.134*i+j)),6,0,.217*cos(u))
    if(i>1)continue
    for(let t=0;t<3;t++)B(u+.211*t-.215,z+.023*cos(t*2),h-.137,.101,.134,.43+.253*abs(sin(t*4.866+j)),t===1?0x749743:0x95ad57,38,0,t*.55)
   }
  }
 }
 forecourt()
 athletics()
 canal()
 northMeadow()
 northernBank()
 hedgeTips()

 wujiangSquare()
}

// 未来校区二期环廊内院。原平面、楼体、圆厅柱脚和树位均沿用。
function wujiangSquare(){
 const clamp01=x=>max(0,min(1,x))
 const smooth=x=>{x=clamp01(x);return x*x*(3-2*x)}
 const seq=(a,b,n)=>Array.from({length:n+1},(_,j)=>lerp(a,b,j/n))
 const kerb=0xb5b6a8,graniteCap=0xc2c2b9,earth=0x846746
 // 每一断面共用顶点。网格沿主坡方向排列，栽植带和护岸用同一套断面。
 // 地面最下沿保留竖直厚度，贴近地面看时也没有透明缝。
 function surface(rows,inside){
  const first=facets.i.length
  const m=rows.length,n=rows[0].length,s=facets.p.length/3,edges=[]
  const neg=(rows[0][1][0]-rows[0][0][0])*(rows[1][0][2]-rows[0][0][2])<
    (rows[0][1][2]-rows[0][0][2])*(rows[1][0][0]-rows[0][0][0])
  const active=(i,j)=>i>=0&&j>=0&&i<n-1&&j<m-1&&(!inside||inside(
   (rows[j][i][0]+rows[j+1][i+1][0])*.5,(rows[j][i][2]+rows[j+1][i+1][2])*.5))
  function side(a,b){edges.push([a,b])}
  function skirt([a,b]){
   if(neg)[a,b]=[b,a]
   const dx=b[0]-a[0],dz=b[2]-a[2],l=hypot(dx,dz)
   face([a,b,[b[0],-.012,b[2]],[a[0],-.012,a[2]]],[dz/l,0,-dx/l],0x816d4f,6)
  }
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const [x,y,z]=rows[j][i]
   const a=rows[j][max(0,i-1)],b=rows[j][min(n-1,i+1)]
   const u=rows[max(0,j-1)][i],v=rows[min(m-1,j+1)][i]
   const q=V(...v).sub(V(...u)).cross(V(...b).sub(V(...a))).normalize()
   if(q.y<0)q.negate()
   facets.p.push(x,y,z);facets.n.push(q.x,q.y,q.z)
   facets.c.push(1,1,1,20);facets.code.push(0,site)
   facets.uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
   if(!active(i-1,j-1))continue
   const t=s+j*n+i
   if(neg)facets.i.push(t-n-1,t-n,t,t-n-1,t,t-1)
   else facets.i.push(t-n-1,t,t-n,t-n-1,t-1,t)
   if(!active(i-1,j-2))side(rows[j-1][i-1],rows[j-1][i])
   if(!active(i,j-1))side(rows[j-1][i],rows[j][i])
   if(!active(i-1,j))side(rows[j][i],rows[j][i-1])
   if(!active(i-2,j-1))side(rows[j][i-1],rows[j-1][i-1])
  }
  const end=facets.i.length
  edges.forEach(skirt)
  // 树穴和草丛按已生成的三角面插值，斜坡上的高、低两侧分别着地。
  // 只检索当前这一小块草坪，不改全局地面高度或取景。
  return (x,z)=>{
   const p=facets.p,ix=facets.i
   for(let i=first;i<end;i+=3){
    const a=3*ix[i],b=3*ix[i+1],c=3*ix[i+2]
    if(x<min(p[a],p[b],p[c])||x>max(p[a],p[b],p[c])||
       z<min(p[a+2],p[b+2],p[c+2])||z>max(p[a+2],p[b+2],p[c+2]))continue
    const u=x-p[a],v=z-p[a+2],bx=p[b]-p[a],bz=p[b+2]-p[a+2],cx=p[c]-p[a],cz=p[c+2]-p[a+2]
    const d=bx*cz-bz*cx,l=(u*cz-v*cx)/d,r=(v*bx-u*bz)/d
    if(l>=-1e-6&&r>=-1e-6&&l+r<=1.000001)return p[a+1]*(1-l-r)+p[b+1]*l+p[c+1]*r
   }
   return 0
  }
 }
 function panel(xs,zs,height,inside){
  return surface(zs.map(z=>xs.map(x=>[x,height(x,z),z])),inside)
 }
 function rim(x,z,u,v,y=.174,w=.171,stoneC=kerb,cut=2.816,base=0){
  const l=hypot(x-u,z-v),n=max(1,round(l/cut)),a=atan2(z-v,u-x)
  stroke(x,z,u,v,base-.004,w*.835,(y-base)*.806,0x7d7b70,6)
  for(let i=0;i<n;i++){
   const f=(i+.5)/n
   B(lerp(x,u,f),lerp(z,v,f),base-.003,l/n-.023,w,y-base+.003,tint(stoneC,.958+.043*sin(i*5.72+x*.91)),6,0,a)
  }
 }
 // 泥土略低于覆土外缘。避免一排相同圆色块，浅褐内圈和土粒的尺寸由树位决定。
 function roots(x,z,grade,r,limit=9){
  const y=grade(x,z)
  soft(x,z,r*1.532,r*1.371,0,.874)
  const t=x*12.765+z*2.134,n=9,ps=[],qs=[],c=tint(earth,.969+.105*cos(t))
  for(let j=0;j<n;j++){
   const a=t+TAU*j/n,l=r*(1+.12*sin(j*15.784+t)),dx=min(limit,l*cos(a)),dz=l*.889*sin(a)
   ps.push([x+dx,grade(x+dx,z+dz)+.047+.013*cos(a*5),z+dz])
   qs.push([x+dx*.716,grade(x+dx*.716,z+dz*.716)+.071+.017*cos(a*3),z+dz*.716])
  }
  for(let j=0;j<n;j++){
   const a=(j+1)%n
   face([ps[j],ps[a],qs[a],qs[j]],[0,1,0],tint(c,.978+.083*cos(j+t)),6)
   face([qs[j],qs[a],[x,y+.045,z]],[0,1,0],tint(c,.744+.079*cos(j*7.53)),6)
   const u=ps[j],v=ps[a],dx=v[0]-u[0],dz=v[2]-u[2],l=hypot(dx,dz)
   face([u,v,[v[0],-.008,v[2]],[u[0],-.008,u[2]]],[dz/l,0,-dx/l],0x70553e,6)
  }
  for(let i=0;i<3;i++){
   const a=t+i*2.462,u=x+min(limit*.889,r*.795*cos(a)),v=z+r*.711*sin(a)
   B(u,v,grade(u,v)-.033,.184,.123,.147+.02*sin(a),i===0?0x866743:0xab895d,6,0,a*.575)
  }
 }
 // 麦冬的三个叶片从同一个土点里长出，冬天仅留下树下土圈。
 function liriope(x,z,grade,size){
  const t=x*21.975+z*12.893
  for(let j=0;j<3;j++){
   const a=t+2.094*j,u=x+size*.105*cos(a),v=z+size*.105*sin(a)
   const h=size*(.217+.162*(j===0?1:abs(sin(a*.512))))
   B(u,v,grade(u,v)-.097,size*.144,size*.191,.097+h,
     j===0?0x50773c:j===1?0x6c963c:0x91ad47,38,0,-a)
  }
 }
 const west=-143.465,east=-60.535,north=-46.221,south=48.221
 const axis=-101.416,side=-78.111,branch=-127.692,rotunda=-123.784
 const axialW=4.659,across=3.727,sideW=1.895,branchW=1.088
 const curve=[[-96.961,32.764],[-90.299,32.764],[-84,30.22],[-80.618,27.844],[-78.11,21.634]]
 const diagonal=[[-142.5,-23.18],[-127.692,-24.19],[-79.55,-28.338],[-61.17,-28.338]]
 const beds=[[-118.181,-20.639,13.78,3.468],[-87.518,22.788,12.844,3.465]]
 // 将原有绿地和铺装缝合成一个表面。门前石阶、花坛和井盖处压低坡脊。
 function distanceTo(x,z,path){
  let d=1e6
  for(let i=1;i<path.length;i++){
   const [a,b]=path[i-1],[u,v]=path[i],dx=u-a,dz=v-b
   const f=clamp01(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz))
   d=min(d,hypot(x-a-f*dx,z-b-f*dz))
  }
  return d
 }
 function halfDoor(z){
  return 4.332+3.149*clamp01((z-10.884)/2.387)
 }
 function field(x,z){
  const r=hypot(x-rotunda,z-36.74)
  const dCardinal=min(abs(x-axis)-axialW,abs(x-side)-sideW,abs(z)-across)
  const diagonalGap=z< -14?distanceTo(x,z,diagonal)-1.113:12
  const arcGap=z>15&&x>-103?distanceTo(x,z,curve)-1.098:12
  const spur=hypot(x-branch,z-max(-42.851,min(1,z)))-branchW
  const entry=max(abs(x-rotunda)-halfDoor(z),-z,z-22.46)
  const clear=min(x-west,east-x,z-north,south-z,dCardinal,diagonalGap,arcGap,spur,entry,r-17.661)
  const basin=(u,v,w,d)=>smooth(1-hypot((x-u)/w,(z-v)/d))
  let crown=.241+.491*basin(-136.32,-36.484,10.538,10.619)+.372*basin(-115.754,-12.048,9.574,10.603)
      +.447*basin(-67.659,-36.432,8.427,11.375)+.379*basin(-84.776,-12.782,12.316,15.112)
      +.316*basin(-135.791,12.431,11.463,9.884)+.266*basin(-111.722,14.479,8.316,10.012)
      +.474*basin(-67.111,26.883,9.748,15.498)+.322*basin(-89.719,39.697,7.281,10.596)
      +.07*sin(.323*x+.159*z)*cos(z*.487)
  for(let [a,b,w,d] of beds){
   const step=max(abs(x-a)-w*.5,abs(z-b)-d*.5)
   crown*=.127+.873*smooth((step-.12)/1.964)
  }
  // 铺装轻微向两侧退坡。圆厅既有外石圈与首级踏步不能被坡面盖住。
  let h=.071+.057*smooth(-dCardinal/3.678)+.047*smooth(-min(arcGap,diagonalGap,spur)/1.051)
  if(entry<.567)h=min(h,.048+.05*smooth((entry+.117)/.683))
  h+=smooth((clear-.292)/3.366)*crown
  h=lerp(.024,h,smooth((r-16.424)/1.512))
  const rim=min(x-west,east-x,z-north,south-z)
  return lerp(.043,h,smooth(rim/1.512))
 }
 // 用原台阶和园路边线作分割点，减少交叉口的尖角。
 function knots(a,b,points,span=2.25){
  const out=[a,...points,b].sort((x,y)=>x-y)
  for(let x of seq(a,b,ceil((b-a)/span))){
   if(!out.some(v=>abs(v-x)<.599))out.push(x)
  }
  return out.sort((x,y)=>x-y)
 }
 groundKeep(-102,1,83.447,94.964)
 const xs=knots(west,east,[-142.163,-138.112,-135,-132.504,-131.265,
  -128.781,-127.692,-126.605,-123.784,-119.452,-116.303,-106.868,
  axis-axialW,axis,axis+axialW,-95.964,-92,-90.299,-84,-80.618,
  side-sideW,side,side+sideW,-69,-68.13,-66,-65,-61.835])
 const zs=knots(north,south,[-44.906,-42.851,-41.46,-40,-39,-36.428,-33.68,-33,
  -29.45,-28.338,-27.225,-26.032,-24.19,-23.18,-22.378,-20.639,-18.906,
  -15.757,-across,0,across,10.884,12.61,13.337,15.141,16.071,20.963,21.634,
  22.788,24.521,27.844,30.22,32.764,35.796,37,39.35,46.898])
 // 原有的草坪窄条越过东西向石路，复原交叉口和斜向步道的净面。
 rect(-87.791,0,13.147,7.441,"#dfd5c5")
 track(diagonal,2.225,"#dfd9ca")
 const grade=panel(xs,zs,field,(x,z)=>hypot(x-rotunda,z-36.74)>14.079)
 // 十字步道口将路缘折低，柱廊出口、圆厅、树下支路相接处留空。
 function border(h,at,lo,hi,open,w=.154,t=.155){
  const put=(a,b,y)=>{
   if(b-a<.12)return
   if(h)rim(a,at,b,at,y,w,graniteCap,1.743)
   else rim(at,a,at,b,y,w,graniteCap,1.743)
  }
  let start=lo
  for(let [end,next] of [...open,[hi,hi]]){
   const run=end-start,r=min(.518,run*.236)
   if(run>.248){
    put(start,start+r,t*.75)
    put(start+r+.022,end-r-.022,t)
    put(end-r,end,t*.75)
   }
   start=next
  }
 }
 function edging(){
  const A=axis-axialW,B=axis+axialW,C=side-sideW,D=side+sideW
  for(let s of duo){
   const p=s<0?branch:rotunda,q=s<0?branchW:4.332
   border(true,s*across,west,east,[[p-q,p+q],[A,B],[C,D]],.181,.181)
   const r=s<0?-26.052:-26.857
   const openings=[[r-1.165,r+1.165],[-across,across]]
   if(s>0)openings.push([31.614,33.914])
   border(false,axis+s*axialW,north,south,openings,.201,.192)
   const both=[[-29.447,-27.187],[-across,across]]
   if(s<0)both.push([22.912,29.042])
   border(false,side+s*sideW,north,south,both,.155,.148)
   border(false,branch+s*branchW,-42.75,-across,[[-25.359,-23.024]],.133,.149)
  }
  border(true,north,west,east,[[A,B],[C,D]],.173,.181)
  border(true,south,west,east,[[rotunda-13.442,rotunda+13.442],[A,B],[C,D]],.173,.181)
  border(false,west,north,south,[[-24.25,-21.974],[-across,across]],.175,.187)
  border(false,east,north,south,[[-29.444,-27.225],[-across,across]],.175,.187)
  // 斜向步道分四截，与纵向路相交的地方止于路口。
  const slant=x=>x<branch?-24.19-.068208*(x-branch):-24.19-.08616*(x-branch)
  for(let [lo,hi] of [[west+.081,branch-branchW-.064],[branch+branchW+.064,A-.075],[B+.072,C-.072],[D+.087,east-.08]]){
   for(let s of duo){
    const z=x=>(x>D?-28.338:slant(x))+s*1.124
    rim(lo,z(lo),hi,z(hi),.139,.136,kerb,1.412)
   }
  }
  for(let s of duo){
   const p=s>0?[[-96.718,33.886],[-90.094,33.886],[-83.512,31.24],[-79.933,28.854]]:
      [[-96.718,31.673],[-90.523,31.673],[-84.552,29.269],[-81.523,27.096],[-80.051,23.521]]
   for(let i=1;i<p.length;i++)rim(...p[i-1],...p[i],.137,.133,kerb,1.376)
  }
 }
 // 室外明沟上的短排箅。底座埋入铺面，留两侧浅灰石唇。
 function channel(x,z,w,y,angle=0){
  at(x,z,angle,()=>{
   B(0,0,-.012,w,.297,y+.014,0x6d7775,6)
   B(0,0,y,w-.094,.216,.013,0x373f40,6)
   const n=round(w/.168)
   for(let j=0;j<n;j++)B((j+.5)*w/n-w*.5,0,y+.009,.069,.224,.026,0x979e9c,6)
   for(let s of duo)B(0,s*.127,y-.013,w,.045,.05,0xa0a6a1,6)
  })
 }
 // 依地形采样铺板四角，缓坡上用同一个分割线，灰缝里能看到石材侧面。
 function slab(ps,c){
  for(const [a,b,d] of [[ps[0],ps[1],ps[2]],[ps[0],ps[2],ps[3]]]){
   const n=V(...d).sub(V(...a)).cross(V(...b).sub(V(...a))).normalize()
   face([a,b,d],[n.x,n.y,n.z],c,6)
  }
  for(let j=0;j<4;j++){
   const a=ps[j],b=ps[(j+1)%4],dx=b[0]-a[0],dz=b[2]-a[2],l=hypot(dx,dz)
   face([a,b,[b[0],-.012,b[2]],[a[0],-.012,a[2]]],[dz/l,0,-dx/l],tint(c,.818),6)
  }
 }
 function forecourt(){
  const x=rotunda,lip=16.07
  // 从十字步道向北口石阶展开，压低横向汇水线，保留首级踏步。
  fill([[x-4.345,10.758],[x-7.473,13.177],[x-7.473,16.121],[x+7.473,16.121],
        [x+7.473,13.177],[x+4.345,10.758]],'#c9c3b5')
  // 斜边的两排石板跟随收边石切成梯形，中心缝与踏步轴线对正。
  for(let i=0;i<10;i++){
   const step=i<6?1.18:i<8?1.26:1
   const z0=(i<6?3.784+i*step:i<8?10.864+(i-6)*step:13.384+i-8)+.016,z1=z0+step-.032
   const r=3.707+3.096*clamp01((z0-10.864)/2.52),t=3.707+3.096*clamp01((z1-10.864)/2.52)
   const n=i>7?8:i===7?7:i===6?6:5
   for(let j=0;j<n;j++){
    const a=2*j/n-1,b=2*(j+1)/n-1
    const h=.079+.031*cos(PI*.25*(a+b))+.005*cos((j*17+i)*4.13)-(i>7?.012:0)
    const c=[0xcac7bd,0xd2cfc6,0xd4d1c7,0xcbc9bf,0xd0cdc2][(j*3+i*7)%5]
    if(i===6||i===7)slab([[x+a*r+.014,h,z0],[x+b*r-.014,h,z0],
     [x+b*t-.014,h,z1],[x+a*t+.014,h,z1]],c)
    else B(x+(a+b)*r*.5,(z0+z1)*.5,-.007,2*r/n-.028,z1-z0,h+.007,c,6)
   }
  }
  for(let s of duo){
   const u=x+s*4.331
   rim(u,across+.132,u,10.811,.179,.187,graniteCap,1.468)
   rim(u,10.849,x+s*7.43,13.184,.202,.222,graniteCap,1.322)
   rim(x+s*7.467,13.258,x+s*7.467,20.627,.194,.217,graniteCap,1.439)
   // 两侧浅色带、深色嵌条及阶后侧石均随喇叭口转向。
   rim(x+s*3.986,3.812,x+s*3.986,10.877,.103,.468,0xbab7ac,1.163)
   rim(x+s*3.751,3.831,x+s*3.751,10.787,.111,.074,0x817e77,3.438)
   rim(x+s*3.982,10.864,x+s*7.077,13.384,.126,.482,0xbdbcb1,1.397)
   rim(x+s*7.083,13.453,x+s*7.083,20.761,.11,.482,0xb7b6ad,1.167)
   channel(x+s*4.134,15.719,2.095,.081)
   B(x+s*6.014,15.734,-.011,1.574,.638,.097,0xc7c2b7,6)
   for(let j=0;j<4;j++)B(x+s*6.172,16.26+j*1.206,-.014,1.439,1.184,.115,
      j%2?0xc4c5be:0xc6c3b8,6)
   const begin=.449,stop=2.219,n=19
   for(let j=0;j<n;j++){
    const a=begin+(j+.5)*(stop-begin)/n
    const r=17.208
    // 低一层的扇形踏面跟着圆厅走，避开既有整圈外石和东侧中轴。
    const len=2*r*sin((stop-begin)/(2*n))-.026
    B(x+s*r*sin(a),36.74-r*cos(a),-.011,len,.553,.118,j%3?0xb9b9b1:0xc2c0b8,6,0,-s*a)
    const v=17.552
    B(x+s*v*sin(a),36.74-v*cos(a),-.006,len+.035,.137,.173,0x999d91,6,0,-s*a)
   }
  }
  for(let j=-2;j<=2;j++)B(x+1.167*j,15.74,-.011,1.144,.666,.089,0xc3c2b7,6)
  B(x,lip-.054,-.009,5.793,.072,.087,0x8e908b,6)
 }
 function gardenCorners(){
  for(let [x,z,w,d] of beds){
   // 原有花丛脚下的深色种植土。外圈条石和草皮之间留出窄面。
   rect(x,z,w,d,'#725c42',0,.295)
   B(x,z,-.01,w-.129,d-.125,.218,0x785b3c,6)
   for(let s of duo){
    rim(x-w*.5,z+s*d*.5,x+w*.5,z+s*d*.5,.302,.166,0xa7a99c,1.544)
    rim(x+s*w*.5,z-d*.5+.075,x+s*w*.5,z+d*.5-.075,.303,.172,0xb0b0a4,1.269)
    // 叶丛从池内朝石沿伸展，留出不等间距的土面和碎石。
    for(let j=0;j<15;j++){
     const a=j*2.793+x*.441+s,u=x+w*((j+.547+.133*sin(a))/15-.5)
     const v=z+s*(d*.5-.449-.099*cos(a*1.188)),size=.89+.18*cos(a*5.97)
     const h=.169+.046*sin(u+v)+.02*cos(a*1.761)
     B(u,v,.185,.383*size,.288*size,h,0x547939,2,0,-a)
     for(let j=0;j<3;j++){
      const t=a+2.087*j,dx=.175*size*cos(t),dz=.129*size*sin(t)
      const c=j===0?0x80a34e:j===1?0x72954a:0x98ab53
      B(u+dx,v+dz,.186,.263*size,.146*size,h*(1.016+.379*sin(t*1.91)),c,j===1?2:38,0,-t)
     }
     if(sin(a)>.075)B(u+.143,v-s*.281,.195,.17,.103,.04+.015*cos(a),0x8e7047,6,0,a)
    }
   }
   soft(x,z,w,d,0,.651)
  }
  for(let [x,z] of busy){
   if(x<west||x>east||z<north||z>south)continue
   const r=.87+.112*cos(z*.943)
   roots(x,z,grade,r)
   for(let j=0;j<5;j++){
    const a=j*2.398+z*.489,u=x+(r+.229)*cos(a),v=z+(r+.223)*sin(a)
    liriope(u,v,grade,.561+.243*abs(sin(u+v)))
   }
  }
  for(let s of duo)for(let z of [-36.428,-15.757,13.337,35.796]){
   if(z>30&&s<0)continue
   const x=axis+s*5.452,h=grade(x,z)
   B(x,z,h-.167,.682,.636,.207,0xa19e93,6)
   B(x,z,h+.027,.541,.539,.049,0x68716c,6)
   for(let k of duo)liriope(x+s*.483,z+.397*k,grade,.553)
   for(let j=0;j<4;j++){
    const u=x+s*(.437+.487*abs(sin(j+z))),v=z+1.413*cos(j*2.413+x)
    rect(u,v,.443,.279,'#7681486d',.47*sin(u))
    liriope(u,v,grade,.493+.221*abs(sin(v)))
   }
   B(x,z,.746,.455,.448,.091,0x303f43,6)
   B(x,z,1.073,.413,.407,.067,0x38484c,6)
   B(x,z,1.129,.354,.358,.021,0x5e6a68,6)
  }
 }
 function avenue(){
  // 中轴石板外侧压一圈浅灰边带，沟槽与草坪路牙之间错缝。侧向入口留净宽。
  for(let s of duo){
   const x=axis+s*(axialW-.46)
   const openings=s>0?[[north,-28.199],[-25.579,-3.847],[3.851,31.527],[34.023,south]]:
     [[north,-27.271],[-24.721,-3.843],[3.842,south]]
   for(let [a,b] of openings){
    rim(x,a,x,b,.117,.632,0xb8b6aa,1.689)
    rim(x+s*.349,a,x+s*.349,b,.105,.088,0x666b65,3.317)
    rim(x-s*.365,a,x-s*.365,b,.118,.073,0xe6dfce,2.181)
   }
   for(let z of [-39.432,-10.841,10.839,40.626]){
    channel(x,z,1.206,.112,H)
    soft(x,z,.541,1.33,0,.513)
   }
  }
  // 中轴石板向两边落水，交叉口前降到主路标高。两侧支路保留通行面。
  for(const [a,b] of [[north+.052,-3.803],[3.803,south-.052]]){
   const n=round((b-a)/1.876),step=(b-a)/n
   rect(axis,(a+b)*.5,7.62,b-a,'#b7b0a5')
   for(let j=0;j<n;j++){
    // 两端和斜路口的接缝顺应底坡折点，避免底面在石板中间穿出。
    const line=i=>i===1&&a<0?-44.906:i===n-1&&a>0?46.898:
          i===10&&a<0?-27.225:a+i*step
    const z=line(j)+.019,v=line(j+1)-.019
    const breaks=j%2?[-3.778,-2.765,-.917,.917,2.765,3.778]:[-3.778,-1.866,0,1.866,3.778]
    const tile=(x,z)=>[x,grade(x,z)+.022+.012*(1-abs(x-axis)/3.778),z]
    for(let i=1;i<breaks.length;i++){
     const x=axis+breaks[i-1]+.019,u=axis+breaks[i]-.019
     const c=[0xd8d2c3,0xd9d2c5,0xd6d0c1,0xdbd5c7,0xd9d4c8][(i*7+j*11)%5]
     slab([tile(x,z),tile(u,z),tile(u,v),tile(x,v)],c)
    }
   }
  }
  for(let z of [-3.758,3.758])rect(axis,z,7.712,.134,'#b4aea3')
  for(let x of [axis-5.146,axis+5.146])rect(x,0,.183,7.262,'#aba187a1')
 }
 // 对称的两条柱廊下横向铺板，浅色主缝折向门厅，过车横街留原高程与净宽。
 function thresholds(){
  for(let s of duo){
   const cx=s<0?-141:-62,edge=s<0?-73.77:-73.593
   const y0=-70.636,w=s<0?12.078:13.314
   groundKeep(cx,(y0+edge)/2,w+5.317,y0-edge+.008)
   const cz=(y0+edge)*.5
   panel([cx-w*.5,cx-w*.374,cx,cx+w*.374,cx+w*.5],seq(edge,y0,4),
    (x,z)=>.022+.046*smooth((y0-z)/(y0-edge))*(1-.556*abs(x-cx)/w))
   for(let j=0;j<3;j++){
    const q=(y0-edge)/3,n=s<0?7:8
    for(let k=0;k<n;k++){
     const d=(k+.5)*w/n-w*.5
     B(cx+d,edge+(j+.5)*q,-.014,w/n-.027,q-.025,.094-.013*j,
        (j*3+k)%4===0?0xc8c5bd:0xd5d1c6,6)
    }
   }
   for(let k of duo){
    const u=cx+k*(w*.5+.073)
    rim(u,edge,u,y0,.153,.159,0xa5aaa6,1.462)
    rim(u+k*2.268,edge,u+k*2.268,y0,.171,.164,0xb3b6af,1.479)
    for(let v of [edge+.091,y0-.082])rim(u+k*.081,v,u+k*2.187,v,.177,.157,0xb6b7ad,1.326)
    rect(u+k*1.14,cz,2.155,y0-edge-.122,'#748943')
    B(u+k*1.14,cz,-.01,2.119,y0-edge-.183,.156,0x78613f,6)
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
     const v=edge+.53+i*(y0-edge-1.072)/3,dx=u+k*(.442+j*.687)
     B(dx,v,.129,.644,.596,.226+.104*sin(2.46*i+dx),tint(0x628144,.94+.159*cos(v*dx)),2)
     if(i!==j)B(dx+.137,v+.094,.216,.274,.355,.236+.082*sin(i*7.342+dx),0x889e49,38)
    }
    channel(cx+k*(w*.5-1.651),y0-.346,2.581,.072)
   }
   const x=s<0?-141.122:-62.878
   const r=5.81,z0=-61.251,z1=-46.264
   groundKeep(x,(z0+z1)*.5,2*r+.189,z1-z0+.083)
   panel([x-r,x-2.951,x,x+2.951,x+r],seq(z0,z1,9),
       (u,v)=>.034+.087*smooth(min(v-z0,z1-v)/2.919)*(.972-.236*abs(u-x)/r))
   // 柱列之间是一排略有横坡的条板，柱础处石沿加厚，门前两端降到相邻地坪。
   const rise=(u,v)=>.062+smooth(min(v-z0,z1-v)/2.744)*(.119-.039*abs(u-x)/r)
   for(let j=0;j<15;j++){
    const t=(z1-z0)/15,z=z0+(j+.5)*t
    const c=[0xc5c5bd,0xc7c7be,0xbfc0b6,0xc7c9c2,0xc3c5be]
    for(let k=0;k<4;k++){
     const u=x+(k-1.5)*1.154,y=rise(u,z)
     B(u,z,-.008,1.123,t-.031,y+.008,c[(j*3+k*2)%5],6)
    }
    for(let q of duo){
     const u=x+q*3.737
     B(u,z,-.007,2.266,t-.042,rise(u,z)+.007,j%3===0?0xb3b8b5:0xb9bdb7,6)
     const v=x+q*5.396
     B(v,z,-.009,.728,t-.038,rise(v,z)+.009,j%3===0?0xc4c6bb:0xc9c8bd,6)
    }
   }
   for(let q of duo)for(let k of duo){
    const main=k>0?q===s:q===-s
    const u=x+q*3.009,v=k>0?-50.14:-59.86
    const dz=main?(k>0?.308:.527):0,dx=main?(k>0?.073*k*-s:.487*q):0
    const w=main?(k>0?1.983:2.22):1.326,d=main?(k>0?2.335:2.607):1.49
    const xx=u+dx,zz=v+dz
    B(xx,zz,-.009,w,d,.217,0x818885,6)
    B(xx,zz,.201,w-.134,d-.135,.076,0xb8bcb5,6)
    B(xx,zz,.269,w-.237,d-.263,.076,0x6f7777,6)
    B(u,v,.423,.866,.992,.091,0x39444a,6)
    soft(xx,zz,w+.23,d+.261,0,1.033)
   }
   for(let k of duo){
    for(let j=0;j<15;j++){
     const t=(z1-z0)/15,z=z0+(j+.5)*t
     const u=x+k*2.449,v=x+k*4.941
     B(u,z,-.009,.207,t-.024,rise(u,z)+.031,0x798381,6)
     B(v,z,-.009,.139,t-.025,rise(v,z)+.021,0x868f8b,6)
    }
    channel(x+k*1.147,z1-.529,1.883,.075)
   }
  }
 }
 edging()
 avenue()
 forecourt()
 gardenCorners()
 thresholds()
}
