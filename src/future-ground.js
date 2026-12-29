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
  wujiangCreek()
 }
 forecourt()
 athletics()
 canal()
 northMeadow()
 northernBank()
 hedgeTips()

 wujiangSquare()
 // 入口广场按实景照片的分带铺石。基层保持连续，每块板四角分别取坡高；
 // 雨篷、台阶和门槛已有单独实体，只铺到门外低一级的交接线。
 const paleStone=[0xc9c9be,0xc5c6bd,0xc9c7bd,0xcccac1,0xbebfb9]
 const slateStone=[0xa4aaa9,0xadb3b1,0xb0b4b3,0xbabeb9,0xaaafad,0xa1a7a6]
 const rockFlake=[0x7b7b72,0x8c8c7e,0x98978b,0xb0afa3,0xaba89b,0x706e67]
 // 板下留薄砂浆层，坡高随板走，走过板缝时脚下不会落回原来的平面。
 function mortar(a,b,c,d,col){
  const n=V(...b).sub(V(...a)).cross(V(...d).sub(V(...a))).normalize()
  if(n.y<0){[b,d]=[d,b];n.negate()}
  const lower=p=>[p[0],p[1]-.018,p[2]]
  landQuad(lower(a),lower(b),lower(c),lower(d),[n.x,n.y,n.z],col,6)
 }
 function quadTop(a,b,c,d,col,depth=.05){
  const n=V(...b).sub(V(...a)).cross(V(...d).sub(V(...a))).normalize()
  if(n.y<0){[b,d]=[d,b];n.negate()}
  landQuad(a,b,c,d,[n.x,n.y,n.z],col,6)
  function side(u,v){
   const dx=v[0]-u[0],dz=v[2]-u[2],l=hypot(dx,dz)
   const foot=p=>[p[0],depth<0?depth:p[1]-depth,p[2]]
   landQuad(u,foot(u),foot(v),v,[-dz/l,0,dx/l],tint(col,.717),6)
  }
  side(a,b);side(b,c);side(c,d);side(d,a)
 }
 // 每列的板缝在转角、变坡点和不同材质的交接处对齐。
 function flags(x0,z0,x1,z1,n,m,high,colors,stagger=0,gap=.021){
  const w=(x1-x0)/n,d=(z1-z0)/m,k=round(19*x0+47*z0)
  const get=(x,z)=>[x,high(x,z),z]
  for(let j=0;j<m;j++){
   const skew=j%2?stagger:0,z=z0+j*d+gap/2,v=z0+(j+1)*d-gap/2
   for(let i=skew?-1:0;i<n;i++){
    const x=max(x0,x0+(i+skew)*w)+gap/2,u=min(x1,x0+(i+1+skew)*w)-gap/2
    const col=colors[floor(landNoise(k+i,j,41)*colors.length)]
    mortar(get(x-gap/2,z-gap/2),get(x-gap/2,v+gap/2),get(u+gap/2,v+gap/2),get(u+gap/2,z-gap/2),tint(col,.779))
    quadTop(get(x,z),get(x,v),get(u,v),get(u,z),col,-.012)
   }
  }
 }
 // 树池石缝和碎石沟在花岗岩边带外，碎石只露出高低不一的顶面。
 function aggregate(x,z,u,v,w,h,stone=0x696d65){
  const len=hypot(u-x,v-z),angle=atan2(z-v,u-x),n=ceil(len/.293)
  at((x+u)*.5,(z+v)*.5,angle,()=>{
   B(0,0,-.008,len,w,h+.008,stone,6)
   for(let j=0;j<n;j++){
    const q=j+floor(x*65+z*31),a=landNoise(q,5),b=landNoise(q,23),p=landNoise(q,31)
    const r=.128+.124*a
    B((j+.5)*len/n-len*.5,w*.464*(b-.5),h-.047,r,.117+.217*w*b,.067+.051*p,rockFlake[abs(q)%6],6,0,.76*sin(j))
   }
  })
 }
 function drain(x,z,width,y,angle=0){
  at(x,z,angle,()=>{
   const n=max(4,round(width/.122)),d=(width-.116)/n
   B(0,0,-.008,width,.375,y+.015,0x737b79,6)
   B(0,0,y+.005,width-.073,.273,.016,0x394244,6)
   for(let j=0;j<n;j++)B((j+.5-n*.5)*d,0,y+.016,d*.468,.279,.023,0x828b8b,6)
   B(0,0,y+.022,width-.065,.037,.019,0x6c7776,6)
  })
 }
 function orchard(x,z,grade,r=.513,count=4){
  roots(x,z,grade,r)
  for(let k=0;k<count;k++){
   const a=x*1.761+z*.139+k*2.399,dx=.87*r*cos(a),dz=.912*r*sin(a)
   liriope(x+dx,z+dz,grade,.628+.31*abs(cos(k+x)))
  }
 }

 // 灌木削成错落的矮冠，土面不拉成整齐的绿墙。细梢冬季退去，常绿底枝仍可见。
 function lowCover(x,z,y,i,scale=1){
  const col=i%5===1?0x718747:i%3===1?0x85984e:0x5a793e
  const t=.934+.368*landNoise(i,67),w=scale*t
  B(x,z,y-.149,.813*w,.62*scale,.319*w+.153,tint(col,.818),2,0,.38*sin(i))
  for(let j=0;j<3;j++){
   const a=1.875*i+2.182*j,u=x+cos(a)*w*.225,v=z+sin(a)*scale*.182
   B(u,v,y+.131*w,.478*w,.417*w,(.186+.137*abs(sin(i+j*2.341)))*w,tint(col,.958+.083*j),2,0,-a)
   if((i+j)%3===0)B(u,v,y+.247*w,.233*w,.241*w,(.163+.107*abs(cos(i+j)))*w,
      i%4===1?0xa3aa5f:0x93b354,38,0,a)
  }
 }

 // 二期钟楼。西立面照片中，浅灰石板从踏步一直铺到两翼，前方收成窄步道；
 // 草坪和铺板之间有凹进去的碎石沟，沿外角折两次，东侧让开两条红砖廊。
 function clockApron(){
  const z=231.471,west=-64.462,turn=-67.538
  groundKeep(-61.663,z,10.867,39.954)
  rect(-67.997,z,2.386,5.362,'#d9cbbd')
  const y=(x,v)=>.038+.073*smooth((x-turn)/4.411)+.026*smooth((10.61-abs(v-z))/5)
  const yStep=(x,v)=>y(x,v)-.043*smooth((x+61.172)/1.092)
  // 最低一级台阶仍然完整外露；主入口始终与靠西的车行路齐平接入。
  flags(turn,z-2.075,west,z+2.075,3,4,y,paleStone)
  flags(west,z-5.423,-60.09,z+5.423,4,10,yStep,paleStone)
  for(let s of duo){
   const z0=z+s*5.423,z1=z+s*10.614
   const f=(x,d)=>y(x,d)-.058*smooth((x+60.011)/1.177)
   flags(west,min(z0,z1),-56.86,max(z0,z1),7,5,f,paleStone)
   flags(-60.09,min(z0,z)-.001+(s>0?3.864:0),-58.781,max(z0,z)+.001-(s<0?3.864:0),1,2,()=>.071,paleStone)
   // 挡墙两边既有横向石路，抬高的侧向甬道在红廊处逐步放低。
   flags(-56.86,min(z0,z1),-53.493,max(z0,z1),3,4,
       (x,v)=>.053+.035*smooth((abs(v-z)-5.423)/5.19)*smooth((x+56.86)/1.579),paleStone)
   flags(-56.86,min(z1,z+s*15.514),-53.493,max(z1,z+s*15.514),3,4,
      (x,v)=>.04+.048*smooth((15.51-abs(v-z))/2.395),paleStone)
   const gravel=0x656867
   aggregate(turn+.256,z+s*2.255,west-.35,z+s*2.255,.346,.062,gravel)
   aggregate(west-.178,z+s*2.087,west-.178,z1+s*.356,.35,.078,gravel)
   aggregate(west,z1+s*.179,-56.862,z1+s*.179,.352,.078,gravel)
   // 枝下土丘沿临路边界收成细长三角，石条端头向内弯回，不盖住廊门。
   const closest=west-.345
   const road=t=>-66.812+.135*s*t
   const shoulder=t=>min(closest-.542,road(t))
   const left=t=>t<10.97?shoulder(t):road(t)
   for(let a of [2.428,10.974]){
    const near=a<5,end=near?10.974:20.49
    const rows=seq(a,end,near?5:11).map(t=>{
     const zz=z+s*t,x0=left(t),x1=near?closest:-56.866
     return seq(0,1,near?3:10).map(q=>{
      const u=lerp(x0,x1,q),k=smooth(min(t-a,end-t)/1.691)
      const bank=.028+(near?.048:.092)*smooth(q*3.64)+k*sin(q*PI)*(near?.047*min(1.32,x1-x0):.25+.08*sin(t*1.338+s))
      return [u,bank,zz]
     })
    })
    // 恢复旧底图中误入树下的前场粉色，斜边跟随道路，不盖掉路面。
    const outline=rows.map(r=>[r[0][0],r[0][2]]).concat(rows.slice().reverse().map(r=>[r.at(-1)[0],r.at(-1)[2]]))
    fill(outline,'#92b45e')
    const grade=surface(rows)
    if(near)continue
    for(let [u,v] of [[-62.425,231.462+s*13.23],[-59.317,231.469+s*18.695]]){
     orchard(u,v,grade,.562,3)
    }
    if(s>0)orchard(-61.516,249.41,grade,.505,3)
   }
   for(let p of [2.968,8.944])B(-64.531,z+s*p,.057,.157,.119,.049,0x555952,6)
  }
 }
 clockApron()

 // 一期双塔。科创中心的实拍可见靠窗的草带比广场高一级，灯具朝楼名倾斜，
 // 小树两侧有深灰细石收口，地面是不同明度的长条石板。门扇下方原有门槛不改。
 function towerPlinths(){
  const cx=151.644
  groundKeep(152.494,0,40.853,29.132)
  function light(x,z,grade,a){
   const y=grade(x,z)
   at(x,z,a,()=>{
    B(0,0,y-.135,.449,.327,.192,0x636861,6)
    for(let j of duo)B(j*.158,0,y+.032,.056,.181,.233,0x4d5557,6)
    overheadBar(-.129,-.127,y+.24,-.129,.109,y+.412,.084,0x535b5c)
    B(0,0,y+.17,.36,.242,.166,0x434c4d,6)
    B(0,-.116,y+.269,.276,.06,.094,0xffeca9,4,.48)
   })
  }
  function coverPlate(x,z,y){
   B(x,z,y-.059,1.121,.841,.084,0x788484,6)
   B(x,z,y+.024,1.042,.758,.009,0xa5a9a2,6)
   for(let i of duo)B(x+.405*i,z,y+.031,.05,.119,.012,0x606767,6)
  }
  const field=panel(seq(142.817,157.159,13),seq(-2.524,2.524,8),(x,z)=>{
   const k=sin(PI*(x-142.817)/14.342)
   return .183+.165*k*cos(z*.619)+.027*sin(x*1.261)
  })
  for(let s of duo){
   rim(142.738,s*2.545,157.238,s*2.545,.246,.168,0xafb2ae,1.604)
   rim(149.988+s*7.305,-2.603,149.988+s*7.305,2.603,.246,.168,0xa4a9a7,1.308)
   for(let i=0;i<3;i++)orchard(144.89+5.072*i,1.776*s,field,.474,3)
   // 车行带微起拱，两边压低，门口有敞开的缓坡。两端仅和原道路交接。
   const contour=(x,z)=>.034+.111*smooth(min(172.843-x,x-132.228)/2.93)*max(0,1-((abs(z)-5.114)/2.073)**2)
   panel(seq(132.228,172.843,12),[3.048,3.928,5.114,6.336,7.199].map(v=>s*v),contour)
   const apronY=(x,z)=>{
    const q=smooth((abs(z)-7.19)/3.846),d=min(x-132.217,172.876-x)
    return .076+.066*smooth(d/2.498)+.06*q-.043*smooth((5.096-abs(x-cx))/1.78)
   }
   const bay=(u,v)=>flags(u,min(s*7.201,s*10.812),v,max(s*7.201,s*10.812),6,5,apronY,slateStone,.5,.018)
   bay(132.264,147.412);bay(155.876,172.777)
   flags(147.412,min(s*7.201,s*12.756),155.876,max(s*7.201,s*12.756),5,5,apronY,paleStone)
   for(let dir of duo){
    const u=cx+dir*12.767,x0=u-8.238,x1=u+8.238
    const z0=s*10.966,z1=s*13.996
    const bed=panel(seq(x0,x1,16),seq(z0,z1,6),(x,z)=>{
     const k=sin(PI*(abs(z)-10.966)/3.03)*smooth(min(x-x0,x1-x)/1.38)
     return .224+(.123+.056*sin(x*.946))*k
    })
    rim(x0,10.916*s,x1,10.916*s,.288,.19,0xafb4ad,1.569)
    for(let k of [x0,x1])rim(k,z0,k,z1,.288,.135,0xacb3b1,1.498)
    rim(x0,z1,x1,z1,.232,.097,0x969d96,1.918)
    for(let i=-1;i<=1;i++){
     if(s<0&&dir>0&&i===-1)continue
     const xx=u+5.124*i
     orchard(xx,s*12.263,bed,.435,3)
     // 树支架在地面由四个护脚收束。
     for(let a of duo)for(let b of duo){
      const x=xx+.687*a,z=s*12.263+.562*b
      B(x,z,bed(x,z)-.063,.146,.15,.158,0x575343,6,0,.075*(a+b))
     }
    }
    const xx=cx+dir*4.232
    rim(xx,7.302*s,xx,10.775*s,.194,.113,0x7f8989,1.737)
    drain(xx+.972*dir,7.682*s,1.439,apronY(xx+dir,7.682*s))
    coverPlate(u-4.34*dir,8.981*s,apronY(u-4.34*dir,8.981*s))
    if(dir>0&&s<0){
     light(156.777,-11.714,bed,-.236)
     light(162.203,-11.614,bed,.345)
     B(159.134,-13.895,.108,6.341,.742,.235,0x57664b,6)
    }
   }
  }
 }
 towerPlinths()

 // 三号公寓雨篷前。旧红色两块在同一平面，延伸到球场旁的通道中央。
 // 保留底板和位置，立柱脚之间改成降坡的烧结砖路，两侧树下的草坡留出横向口。
 function thirdPorch(){
  const z=199.273,brick=[0xab5948,0xb4624e,0xa95d50,0xa05748,0xb96d58,0xae5e4d]
  const h=(x,v)=>.095+.064*smooth((187.981-x)/7.161)+.019*(1-min(1,abs(v-z)/1.62))
  groundKeep(184.487,205.447,10.044,40.707)
  flags(179.53,z-1.608,187.988,z+1.608,11,8,h,brick,.5,.015)
  for(let s of duo){
   const v=z+1.666*s
   for(let j=0;j<9;j++){
    const x=179.524+(j+.5)*.941
    B(x,v,-.007,.926,.103,h(x,v)+.025,0xd6d4c5,6)
   }
   B(187.673,v,-.006,3.504,.189,.059,0x92877b,6)
   const p=z+1.793*s
   B(183.937,p,.018,.407,.32,.18,0x737f81,6)
   B(183.937,p,.196,.32,.249,.121,0xc1c7c2,6)
  }
  drain(180.039,z,2.858,h(180.039,z),H)
  // 贯通门洞的主路和雨篷正下方的红砖路互相独立。
  const under=(x,v)=>.061+.078*(1-clamp01(abs(v-205)/2.429))+.012*sin(x*.883)
  flags(179.096,202.608,180.421,207.392,1,4,(x,v)=>lerp(.041,under(180.421,v),(x-179.096)/1.325),paleStone)
  flags(180.421,202.608,185.921,207.392,4,4,under,paleStone)
  const outerX=189.425,innerX=185.921
  for(let [a,b] of [[185.521,197.533],[201.016,225.745]]){
   const ramp=(x,v)=>.054+.047*smooth(min(v-a,b-v)/1.287)+.026*max(0,1-abs(x-187.39)/1.617)
   flags(innerX,a,outerX,b,2,round((b-a)/1.712),ramp,paleStone)
   rim(outerX-.147,a,outerX-.147,b,.142,.146,0x889191,1.784)
  }
  flags(188.003,197.533,outerX,201.016,1,3,()=>.091,paleStone)
  flags(181.784,201.04,185.91,202.6,3,2,()=>.104,paleStone)
  for(let [a,b,zz] of [[185.54,197.433,[188.136,194.135]],[207.556,225.689,[210.138,216.387,222.692]]]){
   const ground=panel(seq(181.69,185.827,6),seq(a,b,zz.length*5),(x,v)=>{
    const t=(x-181.69)/4.137,e=smooth(min(v-a,b-v)/1.259)
    return .136+e*(.294+.094*sin(v*1.09))*sin(PI*t)*(.784+.265*t)
   })
   for(let end of [a,b])rim(181.804,end,185.938,end,.228,.151,0xadb2ab,1.371)
   rim(185.853,a,185.853,b,.234,.142,0xb4b6ac,1.552)
   for(let v=a+.66,j=0;v<b-.551;v+=1.29,j++){
    const x=182.628+.152*sin(v)
    lowCover(x,v,ground(x,v),j,.817)
   }
   for(let v of zz)orchard(183.568,v,ground,.684,4)
   for(let j=0;j+1<zz.length;j++){
    const v=(zz[j]+zz[j+1])/2
    for(let k=0;k<5;k++){
     const x=182.701+.212*k,t=v+.315*sin(k+v)
     liriope(x,t,ground,.742+.187*sin(1.898*k))
    }
    drain(186.237,v,1.082,.139,H)
   }
  }
 }
 thirdPorch()

 // 四号公寓南侧。按竖排楼号和首层白柱的位置保留低矮开敞的草坪。
 // 路边留出一整条坡脚，架空穿堂前的缓坡与两侧石牙在转角处交接。
 function fourthLawn(){
  groundKeep(151,-117.371,44.456,4.07)
  ;(current.aprons??=[]).push([151,-113.646,1,0,.882])
  const center=(x,z)=>.052+.118*smooth((z+120.172)/3.412)+.024*cos((x-151)*.623)
  flags(148.586,-120.164,153.414,-114.371,4,5,center,paleStone)
  const crossGrade=(x,z)=>{
   const t=(z+114.371)/1.426
   return lerp(center(x,-114.371),.051+.061*smooth((abs(x-151)-.892)/1.474),t)
  }
  flags(148.586,-114.371,153.414,-112.946,6,2,crossGrade,slateStone)
  for(let s of duo){
   const x=s<0?129.834:153.547,u=s<0?148.453:172.194,n=x+(u-x)*.408
   rect((x+u)/2,-116.355,u-x,4.001,'#92b961')
   const grade=panel(seq(x,u,19),[-118.344,-118.161,-117.75,-117.294,-116.476,-115.57,-114.791,-114.354],(p,v)=>{
    const q=(v+118.344)/3.99,l=smooth(min(p-x,u-p)/1.341)
    const k=.277+.089*sin((p-n)*.729+s)-.057*cos(p*1.43)
    return .106+.079*q+.024*sin(q*PI)+l*k*(sin(q*PI)**2)
   })
   rim(x,-118.411,u,-118.411,.154,.149,0xb5b9b6,1.795)
   rim(151+s*2.483,-118.452,151+s*2.483,-114.349,.211,.137,0x9ca39f,1.099)
   // 临街坡脚沿深灰的细边带接回通用人行道，入口前断开。
   rim(x,-114.403,u,-114.403,.21,.119,0x777e78,1.738)
   for(let [a,b] of (s<0?[[133.043,-116.502],[143.483,-115.825]]:[[158.227,-116.502],[165.292,-115.825]])){
    orchard(a,b,grade,.681,4)
   }
   for(let [a,b] of (s<0?[[130.651,134.404],[141.635,147.632]]:[[155.642,162.363],[165.183,170.813]])){
    for(let j=0,p=a;p<b;j++,p+=.645+.17*sin(1.527*j)){
     const v=-117.134+.132*sin(2.434*j)
     lowCover(p,v,grade(p,v),j+round(a),.765+.144*cos(1.741*j))
    }
   }
   for(let j=0;j<5;j++){
    const a=x+1.631+3.686*j,v=-115.653+.421*sin(j*1.919)
    if(min(abs(a-133),abs(a-143.45),abs(a-158.23),abs(a-165.29))>1.063)liriope(a,v,grade,.827)
   }
   if(s>0)continue
   // 白色短悬臂灯位于草地靠穿堂的一角，草坡上只露出螺栓座。
   const px=147.104,pz=-115.614,py=grade(px,pz)
   B(px,pz,py-.151,.433,.427,.228,0x97948c,6)
   B(px,pz,py+.063,.218,.214,.411,0xadb4b4,6)
   B(px,pz,py+.449,.113,.118,3.891,0xdee0db,6)
   B(px+.27,pz,py+4.257,.658,.166,.132,0xd4d6d5,6)
   B(px+.541,pz,py+4.236,.413,.207,.144,0xc7d0cf,6)
   B(px+.547,pz,py+4.177,.321,.156,.073,0xfff4d5,4,.78)
  }
 }
 fourthLawn()

 // 一期食堂东侧。粉色广场绕着门廊和两株树转向小方亭。
 // 取原中心线的左右偏移交点作为坡面断面，斜交口不再靠几块矩形互相压住。
 function diningCourt(){
  groundKeep(190.971,119.94,17.443,38.892)
  fill([[193.1,123.3],[195.8,123.85],[195.8,127.2],[193.24,126.63]],'#92b856')
  const rose=[0xc99586,0xd3a899,0xd4a996,0xc99b8a,0xcf9c8c,0xd2a599]
  const sand=[0xcab9a3,0xd0c0a8,0xd9c7b2,0xcdbaa4]
  const roseY=(x,z)=>.121+.021*cos(.429*z)+.034*sin(.519*(x-182))
  const inner=187.838
  flags(185.867,109.271,inner,110.928,1,1,roseY,rose)
  flags(186.601,110.928,inner,121.343,1,6,roseY,rose)
  flags(182.25,121.343,inner,134.951,4,8,roseY,rose)
  flags(180.23,134.951,inner,138.816,5,3,roseY,rose)
  // 面向广场的两根红砖柱落在原灰色平台。细腰线转角齐接门前低一级石排水带。
  for(let z of [111.838,120.654]){
   B(185.309,z,.128,.856,.894,.119,0x85827c,6)
   B(185.309,z,.242,.781,.836,.075,0x9c9890,6)
  }
  for(let z of [113.489,118.862])drain(186.853,z,1.961,roseY(186.853,z)+.009,H)
  function between(a,b,s){return a.map((v,i)=>lerp(v,b[i],s))}
  const outline=[[178.505,101.987,179.619,99.087],[188.179,105.706,189.649,102.944],
      [196.285,111.388,198.817,109.37],[197.479,114.323,200.775,114.183],
      [196.25,118.273,199.014,119.845],[191.113,123.987,193.817,125.625],
      [188.572,130.814,191.858,130.888],[192.165,141.99,195.121,141.04]]
  outline[0]=between(outline[0],outline[1],.655)
  outline[7]=between(outline[6],outline[7],.74)
  const pathY=(x,z)=>.022+.129*smooth((z-101.229)/3.756)*smooth((139.274-z)/3.71)
  function ribbons(a,b,t,h,palette,key){
   const row=(v,q)=>{
    const [x,z,u,r]=between(a,b,v),k=lerp(x,u,q),p=lerp(z,r,q)
    return [k,h(k,p)+.029*(1-abs(q*2-1)),p]
   }
   for(let i=0;i<t;i++)for(let j=0;j<2;j++){
    const l=(i+.008)/t,r=(i+.992)/t,p=j*.5+.004,q=j*.5+.496
    mortar(row(i/t,j*.5),row((i+1)/t,j*.5),row((i+1)/t,(j+1)*.5),row(i/t,(j+1)*.5),tint(palette[0],.743))
    quadTop(row(l,p),row(r,p),row(r,q),row(l,q),palette[(i+3*j+key)%palette.length],-.008)
   }
  }
  for(let j=0;j<7;j++){
   const a=outline[j],b=outline[j+1]
   const n=max(2,round(hypot(b[2]-a[2],b[3]-a[3])/1.712))
   ribbons(a,b,n,pathY,sand,j)
   // 给东侧支路和南侧亭前支路留口，路沿截到坡脚。
   if(j===3||j===5)continue
   const u=j===6?between(a,b,.691):b
   rim(a[2],a[3],u[2],u[3],.186,.131,0xa99e8c,1.822)
  }
  // 体育馆方向横路的来坡在大弯第三段相接，斜交起点随外侧切线走，末端退到路肩。
  const spokeY=(x,z)=>.021+.13*smooth((208.267-x)/4.726)
  const [ax,az]=between(outline[3],outline[4],.084).slice(2)
  const [bx,bz]=between(outline[3],outline[4],.556).slice(2)
  ribbons([ax,az,bx,bz],[208.341,115.582,208.056,118.215],5,spokeY,sand,8)
  rim(200.775,114.183,ax,az,.186,.131,0xa99e8c,.686)
  rim(bx,bz,199.014,119.845,.186,.131,0xa99e8c,1.311)
  const outer=[[190.101,109.271],[190.101,112.472],[190.374,113.969],[191.365,115.443],
      [191.786,117.12],[191.786,121.343],[191.613,122.53],[191.113,123.987],
      [188.572,130.814],[outline[7][0],outline[7][1]]]
  for(let j=0;j<outer.length-1;j++){
   const [x,z]=outer[j],[u,v]=outer[j+1]
   ribbons([inner,z,x,z],[inner,v,u,v],max(1,round((v-z)/1.54)),roseY,rose,3*j)
   if(j<7)rim(x,z,u,v,.211,.139,0xb5a295,1.219)
  }
  // 槽口在入口两侧，中间不设横坎。花岗岩分界线随小广场铺板向外折。
  drain(183.422,121.692,1.879,roseY(183.422,121.692)+.019)
  drain(187.51,132.494,1.972,roseY(187.51,132.494)+.018,H)
  // 树下的小岛不是平面贴色。外侧边线收窄，两端与路牙同高。
  function atZ(edge,z){
   for(let i=1;i<edge.length;i++)if(z<=edge[i][1]+.0001){
    const [x,a]=edge[i-1],[u,b]=edge[i]
    return lerp(x,u,(z-a)/(b-a))
   }
   return edge[edge.length-1][0]
  }
  function mound(near,far,trees,peak){
   const start=near[0][1],stop=near.at(-1)[1]
   const samples=[...new Set(near.concat(far).map(q=>q[1]).filter(z=>z>=start&&z<=stop))].sort((a,b)=>a-b)
   const rows=samples.map(z=>{
    const x=atZ(near,z)+.059,u=atZ(far,z)-.059
    return seq(0,1,6).map(p=>{
     const v=lerp(x,u,p),t=smooth(min(z-start,stop-z)/2.127)
     const h=.158+sin(p*PI)*t*(peak+.08*sin(z*.814)+.053*sin(v*1.385))
     return [v,h,z]
    })
   })
   fill(rows.map(row=>[row[0][0],row[0][2]]).concat(rows.slice().reverse().map(row=>[row.at(-1)[0],row.at(-1)[2]])),'#92b856')
   const g=surface(rows)
   for(let [x,z] of trees)orchard(x,z,g,.69,5)
   for(let z=start+.986,i=0;z<stop-.728;z+=.691,i++){
    const x=atZ(near,z)+.45+.134*sin(i*2.159)
    if(atZ(far,z)-x>.532&&trees.every(([a,b])=>hypot(a-x,b-z)>1.238)){
     if(i%5<2)lowCover(x,z,g(x,z),i,.761)
     else liriope(x,z,g,.91+.19*cos(i))
    }
   }
  }
  const inside=outline.map(q=>q.slice(0,2))
  mound([[188.624,106.638],[189.722,108.347],...outer.slice(0,7),[191.46,123.16]],inside,
    [[192.293,109.731],[194.234,115.429]],.526)
  for(let j=1;j<=4;j++){
   const [x,z]=inside[j],[u,v]=inside[j+1]
   rim(x,z,u,v,.211,.126,0xb3a797,1.618)
  }
  // 通往小方亭的支路先向东南展开，再折入原台基；两侧树池的缺口对准支路。
  ribbons([193.091,126.58,192.481,128.658],[195.797,127.181,195.607,129.317],2,pathY,sand,3)
  ribbons([195.797,127.181,195.607,129.317],[198.163,127.181,198.163,129.317],2,pathY,sand,4)
  const toe=[[192.161,130.042],[191.858,130.888],[192.439,132.704],[193.858,137.125]]
  const far=[[197.121,130.042],[198.154,131.458],[198.107,134.313],[195.118,137.125]]
  mound(toe,far,[[194.918,132.388]],.438)
  for(let j=1;j<far.length;j++)rim(...far[j-1],...far[j],.186,.149,0xb5a597,1.527)
  rim(192.481,128.72,195.601,129.38,.205,.14,0xc3b9a9,1.593)
  rim(195.601,129.38,198.157,129.38,.205,.14,0xc3b9a9,1.279)
 }
 diningCourt()

 // 东门校名石。按原来围石的 36 个接缝，从同一中心放出各圈地形，
 // 前坡仅微抬，石后有一段较厚的植土。两个投光灯四周压低，留出灯面。
 function gateIsland(){
  const cx=264.45,cz=0
  const sp=x=>Math.sign(x)*abs(x)**.817
  function curve(q,i){
   const a=i*TAU/36,x=6.876*q*sp(cos(a)),z=5.678*q*sp(sin(a))-.218
   const shade=.112+.058*cos(.63*z-.51)+.037*cos(.98*x)
   const inset=smooth(hypot(abs(x)-3.75,z-2.28)/.946)
   const y=.221+(1-q*q)*shade*(.11+.89*inset)
   return [cx+z,y,cz-x]
  }
  groundKeep(cx,cz,11.86,13.738)
  const ring=[.244,.453,.591,.711,.779,.881,.983].map(r=>Array.from({length:36},(_,i)=>curve(r,i)))
  fill(ring.at(-1).map(p=>[p[0],p[2]]),'#87a758')
  for(let j=0;j<36;j++){
   const k=(j+1)%36
   for(let i=0;i<ring.length;i++){
    const a=ring[i][j],b=ring[i][k],c=i?ring[i-1][k]:curve(0,0)
    const n=V(...b).sub(V(...a)).cross(V(...c).sub(V(...a))).normalize()
    if(n.y<0)n.negate()
    face(i?[a,b,c,ring[i-1][j]]:[a,b,c],[n.x,n.y,n.z],0xffffff,20)
   }
   const a=ring.at(-1)[j],b=ring.at(-1)[k],dx=b[0]-a[0],dz=b[2]-a[2],l=hypot(dx,dz)
   face([a,b,[b[0],-.009,b[2]],[a[0],-.009,a[2]]],[dz/l,0,-dx/l],0x816c53,6)
  }
  // 门前英文名称压得很低，花枝只在小灌木外沿。两侧保留一暗一亮的圆冠。
  at(cx,cz,H,()=>{
   for(let j=-12;j<=12;j++){
    const x=.414*j,z=1.89-.0178*x*x+.079*cos(j*1.206)
    if(abs(abs(x)-3.75)<.339)continue
    const h=.218+.114*cos(j*2.399)+.097*sin(j*5.614)
    const w=.571+.161*sin(j*2.46)
    B(x,z,.211,w,.588,.238+h,0x516735,2,0,.279*sin(j))
    for(let k of duo){
     const a=x+k*.144,v=z+.049+.076*k
     B(a,v,.336+h,.364,.326,.192+.073*cos(j+k),k>0?0x788844:0x687d37,2,0,.497*j)
     if(abs(j+k)%3===1)B(a+.036*k,v+.068,.485+h,.153,.149,.103,0xc9748d,38,0,.238*k)
    }
   }
   for(let s of duo){
    const x=s<0?-4.573:4.678,z=1.26,r=s<0?.969:.889
    for(let i=0;i<15;i++){
     const a=i*2.399,t=i/15,u=x+r*cos(a)*(1-.48*t),v=z+r*sin(a)*(.65-.305*t)
     const c=s<0?0x554837:0xaeb660
     B(u,v,.384+.738*t,.49*r,.492*r,.52-.168*t,tint(c,.86+.294*t+.095*cos(a)),2,0,-a)
     if(i%2)B(u+.116*cos(a),v+.083*sin(a),.749+.602*t,.274,.233,.217,tint(c,1.138),2,0,a)
    }
    for(let j=0;j<8;j++){
     const u=s*(2.297+j*.401),v=-2.679+.139*j,w=.6+.141*sin(j*2.22)
     B(u,v,.335,w,.541,.827+.198*cos(j*2.396),0x4f6836,2,0,.219*sin(j))
    }
   }
   // 校方东门近照可见一根白底双牌立杆，面向校园的一侧没有足够的文字资料。
   const x=5.735,z=2.288
   B(x,z,.205,.337,.317,.248,0x979d9a,6)
   B(x,z,.427,.129,.133,3.763,0xbabfc1,6)
   for(let h of [2.864,3.872]){
    for(let j=-4;j<=4;j++){
     const a=abs(j)/4
     const d=h>3?.989*min(1,1.414-.918*a):.946*sqrt(1-.808*a*a)
     B(x,z-.113,h-.052+j*.104,d,.083,.107,0xb8c3c9,6)
     B(x,z-.159,h-.049+j*.104,d*.943,.023,.103,0x74838b,6)
    }
    for(let side of duo){
     B(x,z-.061,h+.171*side,.738,.046,.043,0x8c9494,6)
     B(x,z,h+.171*side,.169,.166,.076,0xa8adac,6)
    }
   }
  })
 }
 gateIsland()

 // 石阶外角和架空层的低边条比大网格窄，在交界处按实际轮廓留出收坡余量。
 function porchEdges(){
  for(let s of duo){
   const u=-88.96+14.81*s*sin(.134),v=231.179+14.81*s*cos(.134)
   groundKeep(u,v,11.097,2.652,.134)
   // 南门西侧拱廊的第一排薄踏步下有一条浅过渡石，沿草地边缘斜收。
   at(u,v,.134,()=>{
    for(let j=-3;j<=3;j++){
     const h=.041+.014*cos(j*.84)
     B(j*1.438,s*.763,-.016,1.418,1.315,h+.016,0xc6bda7,6)
    }
   })
   groundKeep(-139,97+s*13.554,12.291,2.987)
  }
  groundKeep(250,-184.886,6.435,8.358)
  groundKeep(-3.021,232,30.562,25.035)
 }
 porchEdges()

 // 岗亭与东吴门之间的短街。下穿中轴的灰色路面在两端平收。
 // 西侧步道止于原来的一排草坪收边石，门前的两条人行通道各留一个开口。
 function innerGateRoad(){
  const cx=254.588
  groundKeep(cx,0,8.238,106.903)
  const grade=(x,z)=>.016+.096*max(0,1-((x-cx)/2.91)**2)*smooth((53.827-abs(z))/2.854)
  rect(cx,0,5.782,113.167,'#888b8d')
  rect(250.998,0,1.386,99.021,'#c6c8c4')
  rect(258.121,0,1.284,106.716,'#888b8d')
  for(let s of duo){
   rect(257.846,9.732*s,2.014,5.263,'#888b8d')
   for(let j=0;j<=7;j++)B(cx,(4.643+6.3*j)*s,.096,.222,2.371,.029,0xe9e8df,6)
   B(cx-2.611,s*29.417,.017,.086,40.735,.026,0xdadbd1,6)
   B(cx+2.611,s*31.438,.017,.086,36.692,.026,0xdadbd1,6)
  }
  panel([251.697,252.807,cx,256.369,257.479],[-53.827,-52.866,-50.928,-21,0,21,50.928,52.866,53.827],grade)
  for(let s of duo){
   const xs=[250.581,251.673]
   const edge=(u,v)=>.041+.108*smooth(min(abs(v)-8.791,50.827-abs(v))/2.517)
   flags(xs[0],min(s*8.791,s*50.827),xs[1],max(s*8.791,s*50.827),1,23,edge,slateStone)
   const east=(u,v)=>.044+.121*smooth(min(abs(v)-12.458,52.865-abs(v))/2.145)
   flags(257.508,min(s*12.458,s*52.865),258.742,max(s*12.458,s*52.865),1,23,east,paleStone)
   for(let z of [17.835,39.795])drain(257.082,s*z,1.341,grade(257.082,z)+.006,H)
  }
 }
 innerGateRoad()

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

// 未来校区北河。北桥东边的步道在林带尽头收住，斜岸再延伸到东侧空草地。
// 水线来自 future() 的直线河段，朝陆地一侧的 d 为正，沿用原水面 y=0。
function wujiangCreek(){
 const angle=atan2(7,152),slope=-7/152,r=9.3/cos(angle)
 const mid=x=>-321+(x+144)*slope,bank=(x,side=-1)=>mid(x)+r*side
 const ramp=t=>ease(clamp(t,0,1)),a=-110.374,b=-10.513
 const rand=(i,j)=>landNoise(i,j,391)
 const wide=x=>ramp((x+60.689)/10.716)
 const depth=x=>4.817+wide(x)*4.121
 const toe=x=>.292+.086*(1-ramp((x+109.977)/4.492))-.094*ramp((x+67.364)/10.91)
 const cap=x=>ramp(min(x-a,b-x)/3.529)
 function reserveStrip(x,u,s,e){
  const p=(x+u)*.5
  groundKeep(p,bank(p)-(s+e)*.5,(u-x)/cos(angle),(e-s)*cos(angle),angle)
 }
 // 水下仅锁住与坡脚相邻的网格顶点，不改变水宽和鸭群的游动线。
 reserveStrip(a,b,-.651,3.713)
 reserveStrip(a,-62.785,3.461,4.916)
 reserveStrip(-58.729,-11.592,3.493,7.573)
 // 靠水先露出一小段湿土，再沿舒缓的坡背接到原有步道。步道终点外坡背变宽。
 const n=ceil((b-a)/1.365),xs=Array.from({length:n+1},(_,i)=>lerp(a,b,i/n))
 const rows=xs.map(x=>{
  const w=wide(x),q=cap(x),h=toe(x),u=depth(x)
  const height=.345+.217*sin(x*.284)+.127*cos(x*.562)+.058*sin(x*1.317)+.302*w
  const top=h+.148+height
  const v=.063*sin(x*1.28)+.029*cos(x*3.79)
  const profile=[
   [.381,h-.029],[.673+.043*cos(x),h+.016+v*.454],
   [1.121+v,h+.105+height*.18],[1.653+.24*w+v,h+.165+height*.65],
   [2.416+.87*w+v,top],[3.218+1.611*w,top*.782],
   [3.984+2.138*w,top*.384],[4.429+3.144*w,top*.181],[u,.077-.051*w]]
  return profile.map(([d,y])=>[x,.023+(y-.023)*q,bank(x)-d])
 })
 // 在原有棕色岸线的陆地一面画草与湿土，始终给水面留出完整的着色范围。
 const band=(f,t,c)=>{
  const path=(k)=>rows.map(row=>[row[k][0],row[k][2]])
  fill(path(f).concat(path(t).reverse()),c)
 }
 band(0,1,'#9b8e66')
 band(1,2,'#83994f')
 band(2,3,'#8fac5d')
 band(3,6,'#9cbd6a')
 // 步道南侧窄石沿随原步道的微小偏角铺设，左右接头压低到路面。
 const path=x=>-338.492-2.56*(x+118)/54.83
 const x0=-110.179,x1=-63.184,stoneN=22
 stroke(x0,path(x0)+2.018,x1,path(x1)+2.018,-.016,.269,.085,0x79786a,6)
 for(let k=0;k<stoneN;k++){
  const p=lerp(x0,x1,(k+.5)/stoneN),h=k===0||k===stoneN-1?.091:.143
  B(p,path(p)+2.018,-.012,(x1-x0)/stoneN-.014,.321,h+.012,tint(0xc2bbab,.944+.081*rand(k,5)),6,0,atan2(2.56,54.83))
 }
 for(let [u,d,len] of [[-99.66,3.874,2.5],[-89.273,3.821,1.677],[-76.41,4.171,3.72],
          [-72.189,3.788,1.215],[-65.741,3.972,2.49],[-56.194,1.781,3.14],[-37.979,1.395,2.157]]){
  const q=bank(u)-d
  rect(u,q,len,.571,'#9f89514f',angle-.083,.285)
  rect(u-.329,q+.022,len*.56,.212,'#937f4e66',angle-.083,.095)
 }
 const p0=facets.p.length/3,count=rows[0].length
 for(let i=0;i<=n;i++)for(let j=0;j<count;j++){
  const row=rows[i],[x,y,z]=row[j]
  const dx=V(...rows[min(n,i+1)][j]).sub(V(...rows[max(0,i-1)][j]))
  const dz=V(...row[min(count-1,j+1)]).sub(V(...row[max(0,j-1)]))
  const normal=dx.cross(dz).normalize()
  facets.p.push(x,y,z);facets.n.push(normal.x,normal.y,normal.z)
  facets.c.push(1,1,1,20);facets.code.push(0,site)
  facets.uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
  const c=p0+i*count+j
  if(i&&j)facets.i.push(c-count-1,c-1,c,c-count-1,c,c-count)
 }
 function side(p,t){
  const dx=t[0]-p[0],dz=t[2]-p[2],len=hypot(dx,dz)
  face([p,t,[t[0],-.015,t[2]],[p[0],-.015,p[2]]],[dz/len,0,-dx/len],0x756444,6)
 }
 for(let i=1;i<=n;i++){
  side(rows[i][0],rows[i-1][0]);side(rows[i-1][count-1],rows[i][count-1])
 }
 for(let j=1;j<count;j++){
  side(rows[0][j-1],rows[0][j]);side(rows[n][j],rows[n][j-1])
 }
 // 草根和灌木的底部对齐坡面三角形。按 x 找到相邻两排，沿实际三角形对角线插值。
 function height(x,d){
  const q=clamp((x-a)/(b-a)*n,0,n),i=min(floor(q),n-1),f=q-i
  const l=rows[i],r=rows[i+1],z=bank(x)-d
  let j=1
  while(j<count-1&&lerp(l[j][2],r[j][2],f)>z)j++
  const A=l[j-1],B=r[j-1],C=r[j],D=l[j]
  const diag=lerp(A[2],C[2],f)
  const k=z>diag?(z-diag)/(B[2]-C[2]):(diag-z)/(A[2]-D[2])
  return lerp(A[1],C[1],f)+k*(z>diag?B[1]-C[1]:D[1]-A[1])
 }
 // 三道石。深色水脚进到水面下，石身留水平缝，压顶向河里挑出半掌。
 // 越过步道末端，石身逐渐变短，石缝里多些土和毛石。
 function revet(x,u){
  const span=u-x,c=(x+u)*.5,y=toe(c),f=cap(c),rough=wide(c)
  const top=max(.102,y*(.756+.244*f))
  const atD=(u,d)=>bank(u)-d
  stroke(x,atD(x,.184),u,atD(u,.184),-.076,.463,top*.49+.076,0x4b574e,6)
  stroke(x,atD(x,.217),u,atD(u,.217),top*.44,.362,top*.496,0x686b5d,6)
  const count=round(span/(1.345-.478*rough))
  for(let j=0;j<count;j++){
   const p=lerp(x,u,(j+.5)/count),d=.173-.024*rough*sin(2*j+x)
   const shade=rand(j,round(7*x))
   const len=span/count/cos(angle)-.024
   B(p,atD(p,d),top*.477,len,.359+.061*shade,top*.354,tint(0x89877a,.869+.227*shade),6,0,angle)
   if(shade>.723)B(p-.174*len,atD(p,-.045),-.024,len*.39,.076,top*.721,0x616350,6,0,angle)
  }
  const n=max(2,round(span/(1.991-.863*rough)))
  for(let j=0;j<n;j++){
   const p=lerp(x,u,(j+.5)/n),k=rand(j,round(13*x)),len=span/n/cos(angle)-.026
   const rim=top+.061+.029*rough*k
   B(p,atD(p,.223),top*.817,len,.557+.039*k,rim-top*.817,
     tint(rough>.46?0x9e9b87:0xb7b4a4,.92+.084*k),6,0,angle)
  }
 }
 for(let [x,u] of [[a,-107.56],[-107.56,-100.217],[-100.217,-91.529],[-91.529,-86.527],
   [-86.527,-76.367],[-76.367,-67.752],[-67.752,-63.271],[-63.271,-59.139],[-59.139,-51.557],
   [-51.557,-44.738],[-44.738,-37.272],[-37.272,-28.725],[-28.725,-20.842],[-20.842,-14.806],[-14.806,b]])revet(x,u)
 // 北岸近桥头的翼墙在栏杆之前转回坡内，给桥头横向步道留出口。
 for(let j=0;j<3;j++){
  const d=.928+j*.852,y=.443-j*.068
  B(a+.115,bank(a)-d,-.018,.433,.858,y-.083,0x737566,6)
  B(a+.115,bank(a)-d,y-.108,.538,.837,.108,0xbdbba9,6)
 }
 // 北岸低灌木的形状跟着坡脊走，不形成连续遮挡。远看仍能分出草地、小径和原树列。
 function group(x,d,n,w,k){
  for(let j=0;j<n;j++){
   const v=j/(n-1),u=x+w*(v-.5),s=d+.183*sin(j*3.816+k)+.268*cos(v*5.81)
   const y=height(u,s),z=bank(u)-s,peak=.286+.157*rand(k,j)+.342*sin(PI*v)
   const r=.648+.237*rand(j,k),a=angle+.241*cos(j+4.53*k)
   B(u,z,y-.149,r*1.175,r*.88,peak*.72+.139,tint(0x486538,.921+.114*rand(k+19,j)),2,0,a)
   for(let h=0;h<7;h++){
    const t=h*2.398+2.153*j,R=h===0?.081:r*(.284+.297*rand(h,k+j))
    const v=u+R*cos(t),l=s+R*sin(t),g=height(v,l)
    const top=y+peak*(.794+.419*rand(k+j,h))*max(.4,1-R*.646)
    const w=.219+.204*rand(h+81,j+k),size=max(.159,top-g)
    const col=tint(h%2===0?0x588339:0x72a149,.912+.146*cos(h+v))
    B(v,bank(v)-l,g-.097,w,w*.869,size+.096,col,h%2===0?2:38,0,t*.216)
    if(h%2===0)B(v+.053,bank(v)-l+.039,g+size-.062,w*.735,w*.666,.123+.055*cos(t),tint(col,1.157),38,0,t*.234)
   }
  }
 }
 group(-104.816,2.627,5,3.382,5)
 group(-92.383,2.947,4,2.144,7)
 group(-67.115,2.681,5,3.165,11)
 group(-54.734,3.118,3,1.268,20)
 group(-36.448,4.19,6,3.181,15)
 group(-23.126,4.691,4,2.172,25)
 // 坡脚的细草在季节转换时一起退去。几处浅沟留出整块空草皮。
 function sedge(x,z,y,scale,k,nearWater){
  // 暗色叶鞘在根部交叠，细叶逐渐收尖并向外倾斜。用沿竖直平面的两面叶避免把叶子误判成脚下地形。
  const n=nearWater?5:4
  for(let j=0;j<n;j++){
   const a=k*1.85+j*2.399,dx=cos(a),dz=sin(a),s=scale
   const h=s*(.51+.449*rand(k,j))*(j===0?1.084:1)
   const u=x+s*.059*dx,v=z+s*.059*dz
   const w=(.081+.055*rand(j+17,k))*min(1.038,s+.257)
   const bend=s*(j===0?.137:.211+.269*rand(k,j+67))
   const col=[0x47682e,0x62863c,0x688937,0x7a9944,0x9eb74f][(j+k)%5]
   const p=(d,h)=>[u+d*dx,h,v+d*dz]
   const points=[p(-w*.79,y-.109),p(w*.41,y-.109),p(bend+w*.14,y+h),p(bend-w*.12,y+h)]
   face(points,[-dz,0,dx],col,38)
   face(points.reverse(),[dz,0,-dx],col,38)
   if(j===0||j===2)B(u+dx*w*.45,v+dz*w*.45,y-.093,w*1.04,w*.81,.097+h*.446,tint(col,.911),38,0,-a)
  }
  if(nearWater&&k%4===0){
   B(x,z,y-.099,.044,.047,.101+scale*1.049,0x99a055,38)
   B(x,z,y+scale*1.023,.097,.094,scale*.192,0x845736,38)
  }
 }
 for(let j=0;j<44;j++){
  const u=a+2.165+j*2.192
  if(j%7<2||j%11===7)continue
  const s=.99+.762*rand(j,0),n=rand(j,9)>.6?3:2
  for(let i=0;i<n;i++){
   const x=u+i*.295,d=s+.243*sin(i*2.34+j)
   sedge(x,bank(x)-d,height(x,d),.231+.341*rand(j,i+71),i+j,false)
  }
 }
 for(let [q,d,w] of [[-107.865,3.776,1.122],[-99.467,3.843,2.374],[-88.981,3.727,1.561],[-77.156,3.904,3.759],
     [-72.553,3.691,.972],[-65.772,3.791,2.491],[-54.126,2.168,2.412],[-34.81,2.064,2.513]]){
  for(let j=0;j<5;j++){
   const x=q+w*(rand(j,round(q))-.5),v=d+.317*sin(j*2.58+q)
   sedge(x,bank(x)-v,height(x,v),.274+.276*rand(j,round(x)),j+23,false)
  }
 }
 // 石隙中的水草贴着水脚长，沙洲最远不超过岸外 1.34 格。
 // 小石的底面一直沉到水位以下，干湿石色分开。南岸原来的压顶和树篱全部保留。
 function cobble(x,z,w,d,a,y,k){
  const col=tint(0x8c8874,.843+.247*rand(k,3))
  const dx=cos(a),dz=sin(a)
  const corners=[[-.52,-.204],[-.226,-.492],[.464,-.342],[.505,.187],[.169,.493],[-.362,.39]]
  const top=corners.map(([p,v],i)=>{
   const q=.833+.216*rand(k,i)
   return [x+q*(p*w*dx+v*d*dz),y*(1+p*.103+v*.118),z+q*(v*d*dx-p*w*dz)]
  })
  face(top,[0,1,0],col,6)
  for(let i=0;i<6;i++){
   const u=top[i],v=top[(i+1)%6],x=v[0]-u[0],z=v[2]-u[2],l=hypot(x,z)
   face([u,v,[v[0],-.078,v[2]],[u[0],-.078,u[2]]],[z/l,0,-x/l],tint(col,.861+.098*rand(k,i+6)),6)
  }
 }
 function wash(x,side,w,n,peak,k){
  const reach=side>0?.316:.132
  const unit=w/n
  for(let j=0;j<n;j++){
   const u=x+(j+.5)*unit-w*.5+unit*.146*cos(k+j*2.169)
   const m=.513+.477*sin(PI*(j+.5)/n)
   const p=.093+rand(k,j+23)*.217*m
   const d=reach+.118+.276*rand(j,k)*m
   const z=bank(u,side)-side*d
   const l=unit*(.88+.317*rand(k,j)),depth=.387+.361*m*rand(k,j+39)
   const a=angle+.312*cos(j*1.89+k)
   B(u,z,-.104,l*.892,depth*.898,.105+p*.364,0x536158,6,0,a+.051)
   cobble(u,z,l*1.029,depth*1.133,a,p,k*13+j)
   if(j%2===0)B(u+l*.188,z-side*depth*.433,-.057,.468*l,depth*.517,.061+p*.511,0x647264,6,0,a+.696)
   if(rand(j,k+1)>.69&&j!==1)continue
   const scale=peak*m*(.67+.428*rand(k,j+55))
   sedge(u-.063,z+side*.089,p*.928,scale,k+j,true)
  }
 }
 for(let [k,[x,w,n,h]] of [
  [-106.14,3.761,7,.867],[-101.264,1.827,3,.467],[-96.873,2.457,5,.821],
  [-89.356,3.989,7,1.073],[-86.611,1.152,2,.42],[-78.817,2.734,5,.762],
  [-74.551,1.168,2,.489],[-71.278,3.145,6,1.084],[-63.053,1.966,4,.568],
  [-56.139,3.273,6,.895],[-51.986,2.434,4,.721],[-48.592,1.976,4,.528],
  [-43.167,4.187,7,.948],[-37.633,1.513,3,.631],[-31.428,2.913,5,.859],
  [-23.954,3.241,6,.891],[-16.631,2.619,4,.603]
 ].entries())wash(x,-1,w,n,h,k+129)
 for(let [k,[x,w,n,h]] of [
  [-103.361,3.553,6,.668],[-96.967,1.615,3,.481],[-92.724,2.754,5,.831],
  [-85.094,1.884,3,.499],[-81.875,2.346,4,.704],[-73.62,3.165,6,.818],
  [-69.755,1.44,3,.448],[-64.077,3.327,6,.719],[-60.311,1.213,2,.342],
  [-51.017,2.491,4,.704],[-42.87,2.926,5,.782],[-35.288,1.572,3,.448],
  [-29.331,3.295,6,.835],[-22.325,1.944,3,.574],[-14.514,2.968,5,.739],
  [-9.322,1.836,3,.437],[1.281,2.515,4,.679]
 ].entries())wash(x,1,w,n,h,k+203)
 // 航拍里桥对岸的树带过了变电站仍沿河延伸。沿用原有行道树的季节与倒影，
 // 让出北岸步道的尽端，也不把树脚种到水面上。树形消耗的随机数留在这一区域。
 const keepSeed=seed
 seed=320917
 for(let [x,d,h,t] of [[-50.762,13.259,11.619,.387],[-43.387,13.778,10.832,.21],
     [-35.664,12.353,12.813,.364],[-26.975,13.734,11.037,.713],[-18.717,11.372,9.951,.448]]){
  tree(x,bank(x)-d,h,t,{crown:1.083,trunk:.826})
 }
 seed=keepSeed
}
