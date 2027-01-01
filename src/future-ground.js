// 未来校区的实景草坪很平缓。地形只在树穴、路肩和坡脚收坡，保留中轴开阔的视线。
// 按世界坐标放到校园树列生成后。整片坡面沿用原来的地表材质，季节、阴影和雨雪连续。
function wujiangLandform(){
 // 各段按河心线法向保留水面，原来的块石驳岸和桥脚仍可伸入水里。
 for(let [x,z,u,v,r] of rivers){
  const a=atan2(z-v,u-x)
  groundKeep((x+u)/2,(z+v)/2,hypot(u-x,v-z)+min(6.417,r*1.212),r*2+.835,a)
 }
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
 // 双塔和拱廊之间是连贯的浅灰石场。水边、车行带、树池坡脚分别控制断面；
 // 板下的细砂浆层与每块石板共用角点，石缝处不会露出原始底图。
 function courtStone(xs,zs,level,shade){
  const dx=xs.length,dz=zs.length,step=zs[1]>zs[0]?1:-1
  panel(xs,zs,(x,z)=>level(x,z)-.012)
  function point(x,z){return [x,level(x,z),z]}
  for(let i=0;i<dx-1;i++)for(let j=0;j<dz-1;j++){
   const a=xs[i]+.009,b=xs[i+1]-.009
   const p=min(zs[j],zs[j+1])+.009,q=max(zs[j],zs[j+1])-.009
   const u=point(a,p),v=point(a,q),w=point(b,q),t=point(b,p)
   const n=V(...v).sub(V(...u)).cross(V(...t).sub(V(...u))).normalize()
   landQuad(u,v,w,t,[n.x,n.y,n.z],shade(i,j,landNoise(31*i+7,j+27,step)),6)
  }
 }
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
   // 时景中长条水面与石板人行道齐平。靠水侧暗灰窄边每隔数跨伸入一道横带。
   const xx=[185.628,186.07,187.372,188.661,189.92]
   const zz=seq(8.856,52.42,34).map(z=>s*z)
   const wash=(x,z)=>.149+.019*smooth(min(abs(z)-8.857,52.42-abs(z))/2.584)*(1-abs(x-187.73)/2.27)
   courtStone(xx,zz,wash,(i,j,t)=>i===0||j%11===1?0x777c7c:t>.58?0xbabbb6:t>.165?0xbfc0bb:0xc7c7c2)
   rim(189.969,8.889*s,189.969,52.422*s,.165,.095,0x808986,1.713)
   // 近照里草地一侧的方形井盖收在板缝内，表面只有两道窄提手。
   for(let a of [17,45]){
    const z=a*s,x=188.048,y=wash(x,z)
    B(x,z,y-.056,.999,1.073,.069,0x656761,6)
    B(x,z,y+.012,.925,.997,.015,0xb8b9b3,6)
    for(let t of duo)B(x+t*.319,z,y+.027,.044,.184,.013,0x7c837f,6)
   }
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
   // 校方《校园风光》中迎东门修剪的「未来」。字随草坡起伏，笔画比长草低约 3 厘米。
   // 坐标从东向西读，南坪为「未」、北坪为「来」。色调留在草地材质内，随季节一起变化。
   const strokes=[
    [-9,s>0?-7.28:-9.18,9,s>0?-7.28:-9.18,2.69],
    [-12.9,s>0?-.75:.38,12.9,s>0?-.75:.38,2.84],
    [0,-13.96,0,14.5,3.38],
    [-.45,s>0?-.49:.65,-12.48,10.69,3.15],
    [.45,s>0?-.49:.65,12.48,10.69,3.15],
    ...(s<0?[[-8.04,-6.66,-5.24,-3.04,2.83],[8.04,-6.66,5.24,-3.04,2.83]]:[])
   ].map(([u,v,p,q,w])=>{
    const dx=q-v,dz=u-p,l=hypot(dx,dz)
    return {x:216.85+(v+q)*.5,z:29.768*s-(u+p)*.5,l,w,c:dx/l,t:dz/l}
   })
   function clipped(x,z){
    if(x<201||x>233||abs(z)<14||abs(z)>46)return 0
    let cut=0
    for(let q of strokes){
     const u=x-q.x,v=z-q.z
     const margin=min(q.l*.5-abs(u*q.c+v*q.t),q.w*.5-abs(u*q.t-v*q.c))
     cut=max(cut,smooth((margin+.417)/.928))
    }
    return cut
   }
   // 只在字形的外接矩形内加密，池边、树根和转角的断面位置不动。
   function sub(spaces,start,end){
    return spaces.flatMap((v,i)=>{
     if(!i||v<start||spaces[i-1]>end)return [v]
     const a=spaces[i-1],n=ceil((v-a)/(mobile?1.784:1.165))
     return seq(a,v,n).slice(1)
    })
   }
   function grass(x,z){
    let v=abs(z)
    let e=min(x-190.038,250.427-x,49.438-v,v-8.421,
       hypot(max(x-196.566,0),max(v-18.947,0)),hypot(max(238.994-x,0),max(v-22.884,0)),hypot(max(228.617-x,0),max(v-10.227,0)))
    const crest=(u,v0,w,d)=>smooth(1-hypot((x-u)/w,(v-v0)/d))
    const h=.293+.512*crest(208.67+s*2.466,34.284,20.328,13.157)+
            .391*crest(231.312,28.116+s*4.532,15.578,12.581)+
            .134*sin(.238*x+.137*v)*cos(.152*v-.042*x)
    return .144+smooth(e/6.768)*(h-.043*clipped(x,z))
   }
   const lawnHeight=panel(sub(xxL,201,232),sub(zzL.map(z=>s*z),14,45).map(z=>s*z),grass,(x,z)=>!(x<196.566&&abs(z)<18.947||x>238.994&&abs(z)<22.884||x>228.617&&abs(z)<10.227))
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
   // 全字一次填色，交笔处不重复叠色。
   pen.beginPath()
   for(let q of strokes){
    pen.save();pen.translate(q.x,q.z);pen.rotate(atan2(q.t,q.c))
    pen.rect(-q.l*.5,-q.w*.5,q.l,q.w)
    pen.restore()
   }
   pen.fillStyle='#becb79ce';pen.fill()
   for(let q of strokes){
    const a=atan2(-q.t,q.c)
    for(let k of [-1,0,1]){
     const u=q.w*k*.295
     rect(q.x-u*q.t,q.z+u*q.c,q.l-.087,.269*q.w,k===0?'#a5945c19':'#e0dd9925',a)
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
  groundKeep(213.602,237,4.711,117.1)
  for(let [a,b] of [[178.59,232.464],[241.536,295.307]]){
   const zs=[a,a+.583,a+1.621,...seq(a+3.297,b-3.297,round((b-a)/3.125)),b-1.621,b-.583,b]
   const flat=z=>smooth(min(z-a,b-z)/2.603)
   rim(211.365,a+.469,211.365,b-.469,.214,.133,graniteCap,2.531)
   for(let z of [a+5.312,(a+b)*.5+.937,b-5.029])grate(210.587,z,.024)
   const cut=[203.086,263.153,270.914]
   const xs=[211.303,211.836,213.158,214.343,215.376,215.834]
   const bank=(x,z)=>{
    let edge=min(x-211.303,215.834-x)
    let q=.088+.11*smooth((215.834-x)/1.123)+.139*smooth(edge/1.343)*(.86+.14*cos(z*.617))
    for(let c of cut)q=lerp(q,.097,smooth((2.043-hypot(x-215.550,z-c))/1.087))
    return .048+flat(z)*(q-.048)
   }
   const zone=[...zs]
   for(let c of cut)for(let z of [c-.721,c+.721])if(z>a&&z<b)zone.push(z)
   const strip=panel(xs,zone.sort((x,y)=>x-y),bank)
   for(let [x,z] of busy)if(abs(x-213.158)<.15&&z>a+1&&z<b-1){
    roots(x,z,strip,.849)
    liriope(x+.942,z-.599,strip,.891+.148*sin(z))
    liriope(x-.966,z+.693,strip,.693+.154*sin(z*2.388))
   }
   // 跑道边的深色排水条在灯座前断开。
   for(let [f,g] of a<220?[[198.809,202.247],[203.964,231.875]]:[[241.907,262.442],[263.727,270.09],[271.714,275.628]]){
    rim(215.853,f,215.853,g,.102,.123,0x8b8c7c,2.608)
   }
  }
 }
 // 运河一侧。车道、略拱起的行道树土带、顺着河岸转弯的窄步道和临水树篱依次排开。
 // 吴江段主路异常宽，树带在几个过街口会缓慢跌落，避免把斑马线和通道截断。
 function canal(){
  // 让四条行车线从同一断面起拱。隔离带、横断道和交叉口不再各自压平一小段路面。
  // 中央稍高，两侧到排水口逐渐降低。公共车和轿车的四个轮胎落在缓坡的同一段上。
  const mid=290.754,lo=-361.783,hi=363.387
  groundKeep(mid,(lo+hi)/2,15.364,hi-lo+.229)
  const shoulder=[-8.193,-7.608,-6.894,-5.522,-4.138,-2.336,-.712,0,
                   .712,2.336,4.138,5.522,6.894,7.608,8.193]
  const fall=[.011,.029,.047,.065,.080,.091,.099,.101,.099,.091,.08,.065,.047,.029,.011]
  surface(seq(lo,hi,134).map(z=>shoulder.map((u,i)=>{
   const slope=.912+.052*cos(.069*z)+.024*sin(.214*z)
   const y=fall[i]*slope*(1-.713*(1-smooth(min(z-lo,hi-z)/6.734)))
   return [mid+u,y,z]
  })))
  const trace=wuPromenade
  function path(z){
   for(let j=1;j<trace.length;j++)if(z<=trace[j][1]){
    const [u,v]=trace[j-1],[x,y]=trace[j]
    return lerp(u,x,(z-v)/(y-v))
   }
  }
  const side=299.543
  for(let [from,to] of [[-292.528,-228.129],[-221.632,-111.176],[-106.786,-5.533],[5.533,114.308],
      [119.654,171.966],[178.109,235.337],[239.882,298.979],[305.161,335.821],[352.444,365.143]]){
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
   // 北端种植带逐渐收窄，涂草面时扣开逐段转折的人行道和路肩。
   pen.save();pen.beginPath();pen.moveTo(side,from);pen.lineTo(side,to)
   for(let i=markers.length-1;i>=0;i--)pen.lineTo(far(markers[i]),markers[i])
   pen.closePath();pen.fillStyle='#92b355';pen.fill();pen.restore()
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
    if(z<from+1.197||z>to-1.197||x<side+.254||x>far(z)-.445)continue
    if(x<side+1.245||x>far(z)-.688){
     const a=min(x-side-.024,far(z)-x-.019,.844)
     if(a<.287)continue
     roots(x,z,strip,a*.901,a*.92)
     // 让根盘与矮草都停在土带里。避让树干东侧的窄道。
     for(let s of duo){
      const v=z+.958*s,u=x-.143
      B(x+.057*s,z+.396*s,strip(x,z+.396*s)-.089,.255,.338,.221,0x6a5039,6)
      if(u>side+.322&&u<far(v)-.332)liriope(u,v,strip,.539+.064*s)
     }
     continue
    }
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
   const canal=x>302&&x<321&&z>-294&&z<365.451&&(abs(d-1.408)<.003||abs(d-.811)<.003)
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
 // 南侧校内路与桥下辅路之间的高低绿篱。中间是窄花带，转角处与道路错开。
 function southVerge(){
  const a=atan2(9,164.754),center=x=>302+(290.754-x)*9/164.754
  const first=174.93,last=277.21,xs=seq(first,last,37)
  const side=[6.379,6.727,7.259,7.741,8.689,9.344,9.938,10.684,11.748,13.128,14.416,15.236]
  groundKeep(226.07,center(226.07)+10.736,103.914,9.48,a)
  const bed=surface(side.map(d=>xs.map(x=>{
   const cut=smooth(min(x-first,last-x)*.42)*smooth(min(d-6.379,15.236-d)*.42)
   const y=.041+.247*cut*(1+.253*cos(x*.248+d*.793))+.177*smooth((d-10.253)*.614)*cut
   return [x,y,center(x)+d]
  })))
  for(let [x,z] of busy)if(x>first+1.432&&x<last-1.476&&z>center(x)+7.617&&z<center(x)+13.971){
   roots(x,z,bed,.692)
   liriope(x+.746,z-.354,bed,.869)
  }
  // 向路面的一排较黄，向外的一排稍暗。按几处树干断开，不做成挡墙。
  for(let [q,d] of [7.824,9.596].entries()){
   const n=77,w=(last-first-3.853)/n
   for(let i=0;i<n;i++){
    const x=first+1.942+(i+.5)*w,z=center(x)+d+.107*cos(x*.257)
    if(busy.some(([u,v])=>abs(u-x)<.985&&abs(v-z)<1.071)||x>209.459&&x<212.968)continue
    const y=bed(x,z),h=(q?.719:.637)+.069*cos(x*.497)
    B(x,z,y-.153,w+.034,q?1.026:.892,h+.093,tint(q?0x476536:0x8ca445,.903+.117*cos(x*13.28)),2,0,a)
    const l=1+((i*17)%5===2?1:0)
    for(let j=0;j<l;j++)B(x+.274*cos(i*3.69+j),z+.168*sin(i*1.486+j),y+h-.128,.793-.229*j,.617,.158,
       tint(q?0x5a7b3b:0x9eb84c,.937+.11*cos(i*.751+j)),2,0,a)
   }
  }
  for(let i=0;i<=17;i++){
   const x=202.614+i*.509,z=center(x)+12.471+.327*sin(i*.343)
   if(busy.some(([u,v])=>hypot(x-u,z-v)<.841))continue
   const y=bed(x,z),h=.287+.097*sin(i*.447)
   B(x,z,y-.124,.614,.876,h+.087,0x557240,2,0,a)
   B(x,z,y+h-.078,.553,.713,.166,i%3?0x9d396e:0xc85c89,38,0,a)
  }
  // 校内侧为单臂直角灯，靠大桥的灯为浅色短双臂。
  const white=0xe2e6e2
  function lamp(x,z,h,right,y){
   B(x,z,y-.068,.377,.384,.221,0x9aa4a1,6)
   B(x,z,y+.122,.217,.224,.424,0xc4cfce,6)
   B(x,z,y+.476,.097,.103,h-.464,white,6)
   B(x,z,y+h-.019,.137,.137,.096,0x9aabae,6)
   for(let e of right?duo:[-1]){
    const u=x+(right?e*.798:0),v=z+(right?0:-1.304)
    overheadBar(x,z,y+h-.048,u,v,y+h+.294,.076,white)
    if(right)overheadBar(x,z,y+h-.641,u-e*.104,v,y+h+.242,.055,white)
    else overheadBar(x,z,y+h-.356,x,z-.738,y+h+.137,.057,white)
    B(u,v,y+h+.223,right?.459:.228,right?.233:.525,.104,0xc6d1d0,6)
    B(u,v,y+h+.187,right?.404:.197,right?.183:.481,.058,0xffefc7,bulb,.633)
   }
  }
  for(let x of [189.577,204.431,221.527,238.212,254.941,271.739]){
   const z=center(x)+6.884
   if(busy.every(([u,v])=>hypot(x-u,z-v)>1.137))lamp(x,z,6.873,false,bed(x,z))
  }
  for(let i=0;i<11;i++){
   let x=49.461+22.114*i,z=328.799
   for(let j=0;j<6&&busy.some(([u,v])=>hypot(x-u,z-v)<1.721);j++)x+=.817
   if(busy.some(([u,v])=>hypot(x-u,z-v)<1.283))continue
   groundKeep(x,z,2.834,1.349)
   lamp(x,z,6.632,true,0)
  }
 }
 // 两侧红砖大拱脚之间的通道。走板顶、侧面和铺石共享轮廓，来往行人踩在同一层上。
 function arcadeFloor(){
  const x0=172.9825,x1=182.8075,length=56.6*13.5/11+.316
  const y=.143,gray=0xc1bfb7
  for(let s of duo){
   const a=s>0?2.412:-length,b=s>0?length:-2.412
   groundKeep((x0+x1)/2,(a+b)/2,x1-x0,b-a)
   landQuad([x0,y,a],[x0,y,b],[x1,y,b],[x1,y,a],[0,1,0],gray,124)
   for(let e of duo){
    const x=e>0?x1:x0,z=e>0?b:a
    let west=[[x,y,a],[x,y,b],[x,-.009,b],[x,-.009,a]]
    let short=[[x0,-.009,z],[x1,-.009,z],[x1,y,z],[x0,y,z]]
    if(e<0){west.reverse();short.reverse()}
    landQuad(...west,[e,0,0],0xa0a098,6)
    landQuad(...short,[0,0,e],0xa3a59d,6)
   }
  }
 }
 arcadeFloor()
 athletics()
 southVerge()
 canal()
 northMeadow()
 northernBank()
 // 一期食堂旁的内河弯。南北段砌石贴岸，弯道里侧较低，有少量草和湿润土层。
 // 动物采用的北河与外侧运河都不在此范围内。
 function diningCreek(){
  wuRiversideRuns((pt,len,group,j)=>{
   const bend=(group===1&&j>1)||(group===2&&j<12)
   const east=group===0||group===1
   const [x,z]=pt(0,9.85),[u,v]=pt(1,9.85),a=atan2(z-v,u-x)
   const coord=(t,d,h)=>{
    const [x,z]=pt(t,d)
    return [x,h,z]
   }
   // 薄灰大板续接浅色路沿，临水宽石压顶只略高一阶。石梁承接护栏立柱。
   function run(d,e,y,h,c,k=0){
    const n=max(1,round(len/(k?1.635:1.918))),gap=.014/len
    const p=(t,r)=>coord(t,r,lerp(y,h,(r-d)/(e-d)))
    const palette=k?[0xbcbdb4,0xc6c6bc,0xc0c2b7,0xbec0b6]:[0xcac5b6,0xc3c2b7,0xc9c7bd,0xc3beb0]
    mortar(p(0,d),p(1,d),p(1,e),p(0,e),c)
    for(let i=0;i<n;i++){
     const w=i/n+gap,f=(i+1)/n-gap
     quadTop(p(w,d),p(f,d),p(f,e),p(w,e),palette[(i*3+j+k)%4],-.022)
    }
   }
   run(9.285,10.087,.212,.228,0x6e746f,1)
   const w=east&&!bend?10.994:11.703
   run(10.091,w,.156,.112,0x837f78)
   const [mx,mz]=pt(.5,10.21)
   groundKeep(mx,mz,len+.024,east&&!bend?1.485:2.557,a)
   const n=max(1,round(len/2.093))
   for(let i=0;i<n;i++){
    const c=(i+.5)/n
    B(...pt(c,9.318),-.057,len/n-.014,.262,.193,i%2?0x626b62:0x666e69,6,0,a)
    B(...pt(c,9.419),.129,len/n-.02,.362,.047,0x768077,6,0,a)
   }
   if(!bend)return
   // 车道对面是未被铺砌的内弯。转折处分段取截面，不在水道中间铺草。
   const depth=group===1&&j<4?1.196:2.257
   const ts=seq(0,1,max(3,ceil(len/1.312)))
   const ds=[0,.174,.414,.651,.862,1]
   const grid=ts.map(t=>ds.map(d=>{
    const [xx,zz]=pt(t,-9.453-depth*d)
    return [xx,.044+.184*(1-d)+d*(1-d)*(.358+.313*sin(.891*xx+.539*zz)),zz]
   }))
   const [g,b]=pt(.5,-9.617-depth*.5)
   const [o,z0]=pt(0,-9.348),[q,z1]=pt(1,-9.348)
   groundKeep(g,b,hypot(o-q,z0-z1)+.016,depth+.214,a)
   fill([pt(0,-9.414),pt(1,-9.414),pt(1,-9.49-depth),pt(0,-9.49-depth)],'#7c994b')
   const grade=surface(grid)
   stroke(o,z0,q,z1,-.02,.312,.221,0x5b665b,6,.024)
   rim(o,z0,q,z1,.243,.428,0x869082,1.372,.168)
   // 少量水生草丛和深色湿岸脚分散处理。水道中部不放模型。
   const k=j+group*17
   if(k%3!==2){
    const t=.228+.514*landNoise(k,4,139)
    const [x,z]=pt(t,-9.711)
    liriope(x,z,grade,.638)
    for(let m=0;m<5;m++){
     const f=t+(m-2)*.254/len
     const d=-9.083+.256*landNoise(k,m,157)
     const [u,v]=pt(f,d)
     const size=.614+.716*landNoise(k,m,32)
     B(u,v,-.057,size*.341,.313,.123,m%2?0x686955:0x70694f,6,0,a)
     if(m===4||m===0)continue
     for(let l=0;l<3;l++){
      const h=size*(.224+.246*landNoise(k+l,m,72))
      B(...pt(f+.061*(l-1)/len,d+.044*l),.022,.067,.058,h,l===0?0x788342:l===1?0x8f9745:0x9fa359,38,0,a)
     }
    }
   }
  })
 }
 diningCreek()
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
  // 入口前场的中轴西端收作硬地。实拍的浅水从草岛东面开始，拱门下连成一线。
  const gray=(i,j,p)=>p>.92?0x8c9290:p>.67?0xa9adac:p>.28?0xb8bbb6:0xc4c6bf
  courtStone(seq(132.228,142.594,9),seq(-2.628,2.628,7),(x,z)=>.067+.064*smooth((x-132.228)/3.065),gray)
  courtStone(seq(157.378,160.652,3),seq(-2.628,2.628,7),()=>.143,gray)
  courtStone(seq(194.115,196.777,3),seq(-2.855,2.855,8),()=>.136,gray)
  // 靠水两头可见暗色卵石缝与金属压边，石子不从水面上突出来。
  aggregate(160.793,-2.581,160.793,2.581,.281,.084,0x525556)
  aggregate(193.966,-2.581,193.966,2.581,.286,.084,0x525556)
  const field=panel(seq(142.817,157.159,13),seq(-2.524,2.524,8),(x,z)=>{
   const k=sin(PI*(x-142.817)/14.342)
   return .183+.165*k*cos(z*.619)+.027*sin(x*1.261)
  })
  for(let s of duo){
   rim(142.738,s*2.545,157.238,s*2.545,.246,.168,0xafb2ae,1.604)
   rim(149.988+s*7.305,-2.603,149.988+s*7.305,2.603,.246,.168,0xa4a9a7,1.308)
   for(let i=0;i<3;i++)orchard(144.89+5.072*i,1.776*s,field,.474,3)
   // 大车可通行的硬地在两端收缓坡，中央保留浅拱。石道明暗块与横带同向。
   const contour=(x,z)=>{
    const c=min(173.046-x,x-132.228),t=smooth((x-132.228)/2.921)
    return .068+.079*t+.037*smooth(c/2.96)*max(0,1-((abs(z)-5.114)/2.073)**2)
   }
   courtStone(seq(132.228,172.973,32),[2.642,3.289,4.222,5.114,6.099,6.722,7.199].map(v=>s*v),contour,
      (i,j,t)=>j===0||i%15===9?0x81898a:t>.693?0x989e9f:0x909699)
   courtStone(seq(182.866,193.863,9),[2.586,3.328,4.281,5.155,6.191,7.191,8.846].map(v=>s*v),
      (x,z)=>.14-.076*smooth((x-191.246)/2.65)*smooth((abs(z)-2.729)/3.851),
      (i,j,t)=>j===0||i===3&&j>3?0x868b8c:t>.617?0xacb1b0:0xb4b6b1)
   // 局部地面能见纤细黄线。跟着石道的坡面放样，过门口即断。
   const cross=(x,z,u,v,w)=>{
    const len=hypot(u-x,v-z),n=ceil(len/.446),nx=(z-v)*w/(2*len),nz=(u-x)*w/(2*len)
    const point=(t,k)=>{
     const a=lerp(x,u,t)+nx*k,b=lerp(z,v,t)+nz*k
     return [a,contour(a,b)+.018,b]
    }
    for(let j=0;j<n;j++){
     const a=j/n,b=(j+1)/n
     landQuad(point(a,-1),point(a,1),point(b,1),point(b,-1),[0,1,0],0xd7bd69,6)
    }
   }
   if(s<0){
    for(let x of [147.364,155.924])cross(x,-7.173,x,-3.031,.091)
    cross(147.364,-6.667,155.924,-3.469,.07)
    cross(147.364,-3.469,155.924,-6.667,.07)
    for(let v of [-6.681,-3.449])cross(147.364,v,155.924,v,.069)
   }
   const apronY=(x,z)=>{
    const q=smooth((abs(z)-7.19)/3.846),d=min(x-132.217,172.876-x)
    return .112+.046*smooth(d/2.498)+.045*q-.026*q*smooth((5.096-abs(x-cx))/1.78)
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
     light(159.447,-11.589,bed,.056)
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

 // 四号楼南立面：白墙与六开间阳台之间的玻璃连桥下才是大门前场。
 // 原有穿堂保留为一条更窄的侧路。两条路在架空层内会合，树下连续放坡。
 function fourthLawn(){
  const door=160.271
  groundKeep(151,-117.371,44.456,4.07)
  ;(current.aprons??=[]).push([door,-113.646,1,0,.882],[151,-113.646,1,0,.882])
  function walk(x,d,n){
   const center=(u,z)=>.061+.106*smooth((z+120.172)/3.412)+.024*cos((u-x)*.624)
   flags(x-d,-120.164,x+d,-114.371,n,6,center,paleStone)
   const crossGrade=(u,z)=>lerp(center(u,-114.371),.051+.061*smooth((abs(u-x)-.892)/1.474),(z+114.371)/1.426)
   flags(x-d,-114.371,x+d,-112.946,n+1,2,crossGrade,slateStone)
   for(let s of duo)rim(x+s*(d+.068),-118.452,x+s*(d+.068),-114.349,.209,.133,0xa9ada6,1.094)
  }
  walk(door,2.411,4)
  walk(151,1.237,2)
  // 门槛外为暗灰石排，接连桥下面的小平台。入口左右两根白柱不压在通道中。
  flags(157.86,-121.544,162.682,-120.164,5,2,(x,z)=>lerp(.116,.061+.024*cos((x-door)*.624),(z+121.544)/1.38),slateStone)
  drain(door,-121.75,2.404,.105)
  function verge(x,u,trees,intervals){
   const n=x+(u-x)*.408
   rect((x+u)/2,-116.355,u-x,4.001,'#92b961')
   const grade=panel(seq(x,u,max(8,ceil((u-x)/.992))),[-118.344,-118.161,-117.75,-117.294,-116.476,-115.57,-114.791,-114.354],(p,v)=>{
    const q=(v+118.344)/3.99,l=smooth(min(p-x,u-p)/1.341)
    const k=.184+.073*sin((p-n)*.729+x)-.056*cos(p*1.43)
    return .106+.079*q+.024*sin(q*PI)+l*k*(sin(q*PI)**2)
   })
   rim(x,-118.411,u,-118.411,.154,.149,0xb5b9b6,1.795)
   rim(x,-114.403,u,-114.403,.21,.119,0x777e78,1.738)
   for(let [a,b] of trees)orchard(a,b,grade,.593,3)
   for(let [a,b] of intervals){
    for(let j=0,p=a;p<b;j++,p+=.568+.166*sin(1.527*j)){
     const v=-117.134+.132*sin(2.434*j)
     lowCover(p,v,grade(p,v),j+round(a),.724+.149*cos(1.741*j))
    }
   }
   for(let j=0;j<(u-x)/3.1;j++){
    const a=x+.796+3.046*j,v=-115.653+.421*sin(j*1.919)
    if(a<u-.48&&trees.every(([t])=>abs(a-t)>1.084))liriope(a,v,grade,.681)
   }
   return grade
  }
  verge(129.834,149.631,[[133.043,-116.502],[141.512,-115.825]],[[130.572,135.215],[145.462,149.17]])
  const grade=verge(152.369,157.728,[[153.877,-116.502]],[[152.905,157.412]])
  verge(162.814,172.194,[[166.292,-115.825]],[[163.258,169.724]])
  // 细白灯柱位于连桥入口的西侧，草坡上只露出螺栓座。
  const px=156.291,pz=-115.718,py=grade(px,pz)
  B(px,pz,py-.151,.433,.427,.228,0x97948c,6)
  B(px,pz,py+.063,.218,.214,.411,0xadb4b4,6)
  B(px,pz,py+.449,.113,.118,3.891,0xdee0db,6)
  B(px+.27,pz,py+4.257,.658,.166,.132,0xd4d6d5,6)
  B(px+.541,pz,py+4.236,.413,.207,.144,0xc7d0cf,6)
  B(px+.547,pz,py+4.177,.321,.156,.073,0xfff4d5,4,.78)
 }
 fourthLawn()

 // 新公寓内院没有成排的装饰灯。灰色排水带沿两列架空柱进入庭院，
 // 浅色大板在转角相接；每条边有窄条石和横向窨井口，中央留整板。
 function dormCross(cx,cz,r,n){
  const d=n===4?2.182:2.157,L=n===4?12.064:10.776
  const pale=[0xc7cac6,0xc4c7c1,0xc2c5bf,0xcccec9,0xc7cbc5,0xc5c9c4]
  function row(x,z,u,v,w,h,colors=pale){
   const dx=(u-x)/w,dz=(v-z)/h
   B((x+u)/2,(z+v)/2,-.006,u-x,v-z,.096,0x969d97,6)
   for(let j=0;j<w;j++)for(let k=0;k<h;k++){
    const a=x+j*dx+.009,b=z+k*dz+.009,e=a+dx-.018,g=b+dz-.018
    const i=floor(landNoise(round(x*19)+j,round(z*17)+k,71)*colors.length)
    const t=.096+.006*landNoise(j,k,8)
    landQuad([a,t,b],[a,t,g],[e,t,g],[e,t,b],[0,1,0],colors[i],6)
   }
  }
  row(cx-d,cz-d,cx+d,cz+d,4,4)
  for(let s of duo){
   const end=s>0&&n===4?r-.024:r-.117
   const [a,b]=s<0?[-end,-d]:[d,end]
   row(cx-d,cz+a,cx+d,cz+b,4,round(end-d))
   row(cx+a,cz-d,cx+b,cz+d,round(end-d),4)
   for(let t of duo){
    const v=(L+2.718)*.5,p=d+.157,e=L-2.718
    B(cx+t*p,cz+s*v,.002,.278,e,.089,0x747d7b,6)
    B(cx+s*v,cz+t*p,.002,e,.278,.089,0x747d7b,6)
    // 砌石沟在树池前折回，过廊处切成两侧短段。
    for(let j of duo){
     B(cx+t*p+j*.094,cz+s*v,.091,.072,e,.019,0xb7b9b4,6)
     B(cx+s*v,cz+t*p+j*.094,.091,e,.072,.019,0xb7b9b4,6)
    }
    drain(cx+t*p,cz+s*(L-1.425),1.032,.106,H)
   }
  }
  if(n===4){
   // 桥下门厅与十字路之间，石板转弯接阶，不压到两边架空柱基。
   row(cx+d,cz+10.481,cx+6.615,cz+11.881,4,2,slateStone)
   row(cx+6.615,cz+10.481,cx+11.855,cz+13.811,5,3,slateStone)
  }
 }
 dormCross(151,-140,19.86,4)
 dormCross(204,-199,17.88,5)


 // 一期食堂东侧。北面保留入口弧形步道，南面按实拍划出卸货口与两条白棚。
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
       ]
  outline[0]=between(outline[0],outline[1],.655)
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
  // 原先通向小亭的粉色弧线，只保留食堂北侧的步行入口。
  for(let j=0;j<3;j++){
   const a=outline[j],b=outline[j+1]
   const n=max(2,round(hypot(b[2]-a[2],b[3]-a[3])/1.712))
   ribbons(a,b,n,pathY,sand,j)
   rim(a[2],a[3],b[2],b[3],.186,.131,0xa99e8c,1.822)
  }
  const spur=[196.994,116.079,200.775,116.079]
  ribbons(outline[3],spur,1,pathY,sand,3)
  const spokeY=(x,z)=>.031+.12*smooth((208.348-x)/4.447)
  ribbons([200.794,114.183,200.794,116.079],[208.41,115.283,208.41,118.263],5,spokeY,sand,7)
  rim(201.147,114.223,207.738,115.117,.186,.131,0xa99e8c,1.676)
  rim(201.147,116.201,207.738,118.196,.182,.131,0xaaac97,1.567)
  const outer=[[190.101,109.271],[190.101,112.472],[190.374,113.969],[191.365,115.443],
       [190.951,116.079]]
  for(let j=0;j<outer.length-1;j++){
   const [x,z]=outer[j],[u,v]=outer[j+1]
   ribbons([inner,z,x,z],[inner,v,u,v],max(1,round((v-z)/1.54)),roseY,rose,3*j)
   rim(x,z,u,v,.211,.139,0xb5a295,1.219)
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
  const inside=outline.slice(0,4).map(q=>q.slice(0,2)).concat([spur.slice(0,2)])
  mound([[188.624,106.638],[189.722,108.347],...outer],inside,
    [[192.293,109.731],[194.234,115.429]],.395)
  for(let j=1;j<inside.length-1;j++){
   const [x,z]=inside[j], [u,v]=inside[j+1]
   rim(x,z,u,v,.211,.126,0xb3a797,1.618)
  }
  // 航拍上食堂与馆西车道间是丁字形黑色短路，两个白棚分别朝向装卸坪。
  // 主入口的粉砖留到石墙端，界线两端均做无门槛连接。
  const apronX=198.923,start=120.149,stop=131.238
  const tray=(x,z)=>.136-.045*smooth((x-188.136)/10.693)+.012*cos((z-125.693)*.422)
  groundKeep(202.663,126.961,12.086,21.323)
  groundKeep(218.222,127.449,5.766,10.865)
  rect(193.361,125.69,11.082,11.164,'#b8b7af')
  flags(inner,start,apronX,stop,6,6,tray,[0xbebeb5,0xb9bcb7,0xb4b9b5,0xbec1bd,0xbabcb9],.5,.017)
  flags(inner,116.094,190.951,start,2,3,tray,rose,.5)
  for(let [u,v] of [[120.382,121.794],[124.396,126.207],[128.805,131.012]])
   drain(188.152,(u+v)*.5,v-u,tray(188.152,(u+v)*.5)+.025,H)
  pavedStrip(190.951,116.944,apronX,start,.143,0xc6c6c0)
  pavedStrip(inner,stop,196.551,134.315,.138,0xc7c7bf)
  flags(inner,134.315,196.551,138.834,5,3,(x,z)=>.044+.095*smooth((138.834-z)/2.188),sand,.47)
  rim(196.533,131.382,196.533,137.997,.181,.132,graniteCap,1.396)
  // 北侧引入原有小径。水沟和路沿到路口为止，不在开口处横穿一道坎。
  flags(196.994,116.106,apronX,116.934,1,1,()=>.153,sand)
  flags(190.951,116.106,196.994,116.934,4,1,()=>.149,sand)
  const mouth=[[apronX,2.511],[202.711,2.511],[205.96,2.511],
       [206.818,2.634],[207.483,2.914],[208.012,3.431],[208.444,4.183],[208.633,5.054]]
  const z=128.263,lo=mouth.map(([x,w])=>[x,z-w]),hi=mouth.map(([x,w])=>[x,z+w])
  fill(lo.concat([...hi].reverse()),'#7d7f82')
  const rows=mouth.map(([x,w])=>[-1,-.661,-.358,0,.358,.661,1].map(q=>{
   const h=lerp(.025,.091,smooth((208.633-x)/3.082))
   return [x,h-.016*q*q,z+w*q]
  }))
  surface(rows)
  for(let s of duo){
   const shoulder=s>0?hi:lo
   for(let i=1;i<shoulder.length;i++){
    const [x,v]=shoulder[i-1],[u,w]=shoulder[i]
    rim(x,v,u,w,.173,.175,0xbabcb5,1.518)
    rim(x,v+s*.127,u,w+s*.127,.147,.096,0x808680,2.03)
   }
  }
  drain(198.615,128.166,3.718,.114,H)
  const bed=(x,u,a,b,p,q,t)=>{
   const g=panel(seq(x,u,8),seq(a,b,5),(x0,z0)=>{
    const lift=smooth(min(x0-x,u-x0,z0-a,b-z0)/1.366)
    return .037+lift*(.109+t*smooth(1-hypot((x0-p)/(u-x),(z0-q)/(b-a))))
   })
   for(let [tx,tz] of p<201?[[198.214,135.578],[204.728,136.069]]:[[204.315,121.19]]){
    orchard(tx,tz,g,.578,4)
    for(let j=0;j<5;j++)liriope(tx+.944*cos(j*2.401),tz+1.073*sin(j*2.401),g,.425+.135*cos(j*5.11))
   }
  }
  bed(199.054,207.56,118.659,125.206,204.315,121.19,.211)
  bed(196.651,207.619,131.397,138.354,198.214,135.578,.249)
  // 航拍中馆西草带里有四个贴路泊位，入口边缘随街面收低。
  const ax=215.546,bx=220.856,az=122.311,bz=132.526
  rect((ax+bx)*.5,(az+bz)*.5,bx-ax,bz-az,'#86898d')
  panel([ax,215.918,216.415,217.978,219.334,bx],seq(az,bz,8),(x,z)=>.024+.068*smooth((x-ax)/.742))
  rim(bx,az,bx,bz,.207,.146,graniteCap,1.294)
  for(let q of [az,bz])rim(216.208,q,bx,q,.187,.122,0xb1b6b2,1.517)
  drain(220.641,127.303,1.122,.109,H)
 }
 diningCourt()

 // 体育馆东梯外一条纵向草带和四株蓝绑带树。右手门前留石坡口，
 // 深边跟着路口下收；梯脚正前保持整块铺地，台基不被抬高的地形吞掉。
 function gymPorch(){
  const stone=(i,j,q)=>q<.218?0xb5b5b3:q<.742?0xc2c1ba:0xbdbdb7
  const xs=[273.317,274.104,275.317,276.487,277.654,278.864,279.427,279.825]
  const height=(x,z)=>.142+.014*smooth((156.811-z)/7.591)-.027*smooth((x-278.448)/1.377)
  courtStone(xs,seq(133.176,158.932,21),height,(i,j,q)=>i===6||j%10===0?0x7a7e7e:stone(i,j,q))
  for(let [p,q,trees] of [[128.282,138.038,[134.469]],[141.355,160.776,[142.726,150.176,158.711]]]){
   const top=(x,z)=>{
    const d=smooth(min(z-p,q-z)/1.601),t=(x-279.948)/1.303
    return .138+.066*smooth(t)+.092*d*sin(PI*t)+.033*sin(z*.907)*d
   }
   groundKeep(280.602,(q+p)/2,1.32,q-p)
   rect(280.588,(q+p)/2,1.343,q-p,'#86a751')
   const grade=panel([279.948,280.169,280.639,281.013,281.251],seq(p,q,ceil((q-p)/.802)),top)
   rim(279.877,p,279.877,q,.185,.126,0xa0a49c,1.345)
   rim(281.292,p,281.292,q,.214,.081,0x888f90,1.315)
   for(let v of [p,q])rim(279.842,v,281.32,v,.181,.104,0x999e9d,.782)
   const start=p<135?p-.272:p-.052,stop=q<145?q+.057:q+.188
   const kerb=(x,z)=>lerp(.18,.076,smooth((x-281.332)/1.041))-.023*(1-smooth(min(z-start,stop-z)/.877))
   courtStone([281.332,281.996,282.373],seq(start,stop,ceil((q-p)/1.414)),kerb,stone)
   for(let v of trees){
    orchard(280.643,v,grade,.425,3)
    for(let s of duo)for(let t of duo){
     const x=280.643+s*.515,z=v+t*.458
     B(x,z,grade(x,z)-.069,.136,.137,.16,0x7e8886,6)
    }
   }
   for(let j=0,z=p+.549;z<q-.456;z+=1.817,j++){
    if(trees.some(v=>abs(z-v)<.76)||abs(z-137.344)<.887||abs(z-131.846)<.76)continue
    liriope(280.645+.266*sin(3.91*j),z,grade,.615)
   }
  }
  // 两个转角在门前排水沟外侧收边，不横挡楼梯。
  courtStone(seq(279.825,282.373,3),seq(138.103,141.293,4),
    (x,z)=>lerp(height(279.825,z),.043,smooth((x-279.825)/2.548)),stone)
  drain(279.408,139.699,1.622,.132,H)
  for(let t of [132.46,159.962]){
   const a=t<149?127.383:158.932,b=t<149?133.176:161.487
   courtStone(seq(273.318,279.779,6),seq(a,b,t<149?5:2),height,
     (i,j,q)=>i===5?0x999c97:stone(i,j,q))
  }
  // 通往草坪的浅石路及石凳前带。主穿堂与外梯的上口保持原标高。
  for(let [x,u] of [[222.712,243.688],[252.111,273.318]]){
   const beam=(x,z)=>.067+.068*smooth((z-126.937)/6.239)
   courtStone(seq(x,u,16),seq(126.937,133.176,6),beam,(i,j,q)=>j===0||j===4?0x9a9e9a:stone(i,j,q))
   rim(x,126.875,u,126.875,.124,.139,0xa6a9a6,1.292)
  }
 }
 gymPorch()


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
  const grade=(x,z)=>.016+.096*max(0,1-((x-cx)/2.91)**2)*smooth((48.331-abs(z))/2.789)
  rect(cx,0,5.782,97.451,'#7f8184')
  rect(250.998,0,1.386,99.021,'#c6c8c4')
  rect(258.121,0,1.284,96.779,'#888b8d')
  for(let s of duo){
   rect(257.846,9.732*s,2.014,5.263,'#888b8d')
   for(let j=0;j<8;j++)B(cx,(3.552+5.696*j)*s,.096,.182,2.147,.029,0xefc561,6)
   B(cx-2.611,s*27.943,.017,.106,35.727,.026,0xe9e8df,6)
   B(cx+2.611,s*29.815,.017,.106,31.585,.026,0xe9e8df,6)
  }
  panel([251.697,252.807,cx,256.369,257.479],[-48.331,-47.185,-45.613,-21,0,21,45.613,47.185,48.331],grade)
  // 横路实拍中车行方向以短黄虚线分开，东吴门正前方是直行带支箭头。
  // 标记沿同一网格的线性断面铺设，靠近路缘时也不会浮在坡上。
  function arrow(x,z,sign,fork){
   const at=(u,v)=>{
    const p=x+u*sign,q=z-v*sign,o=abs(p-cx)
    const height=i=>grade(cx+i,0)
    const y=o<=1.781?lerp(height(0),height(1.781),o/1.781):lerp(height(1.781),height(2.891),(o-1.781)/1.11)
    return [p,y+.012,q]
   }
   const strip=(a,b,c,d)=>{
    const p=[a,b,c,d].map(q=>at(...q))
    if((p[1][0]-p[0][0])*(p[2][2]-p[0][2])>(p[1][2]-p[0][2])*(p[2][0]-p[0][0]))p.reverse()
    landQuad(...p,[0,1,0],0xf2f2ea,110,0,1,1)
   }
   strip([-.117,-1.54],[.117,-1.54],[.117,.566],[-.117,.566])
   strip([-.414,.418],[.414,.418],[.054,1.496],[-.054,1.496])
   if(fork){
    strip([-.097,-.518],[-.546,-.056],[-.546,.283],[-.097,-.182])
    strip([-.39,-.141],[-.398,.386],[-.973,.379],[-.96,.326])
   }
  }
  arrow(cx-1.376,-2.834,-1,true)
  arrow(cx+1.375,-2.834,1,false)
  arrow(cx-1.376,38.134,-1,false)
  arrow(cx+1.375,38.134,1,false)
  for(let s of duo){
   const xs=[250.581,251.673]
   const edge=(u,v)=>.041+.108*smooth(min(abs(v)-8.791,50.827-abs(v))/2.517)
   flags(xs[0],min(s*8.791,s*50.827),xs[1],max(s*8.791,s*50.827),1,23,edge,slateStone)
   const east=(u,v)=>.044+.121*smooth(min(abs(v)-12.458,48.307-abs(v))/2.145)
   flags(257.508,min(s*12.458,s*48.307),258.742,max(s*12.458,s*48.307),1,21,east,paleStone)
   for(let z of [17.835,39.795])drain(257.082,s*z,1.341,grade(257.082,z)+.006,H)
  }
 }
 innerGateRoad()
 // 从校方田径场南端照片看，东直道正中是朝路边放开的浅色集散面。
 // 立柱、树和斜撑均留在两翼草带里，入口不被座椅和棚架截断。
 // 东侧的第二道树带隔开校内环路与 524 国道。短杆在树列空档里，支臂向校内伸出。
 function trackEast(){
  groundKeep(271.655,237.117,2.37,116.405)
  rect(271.624,235.323,2.273,20.238,'#d2d3ce',0,.118)
  const grade=(x,z)=>.041+.117*smooth((x-270.483)/1.213)*smooth(min(z-225.326,245.213-z)/1.283)
  flags(270.528,225.335,272.741,245.211,2,12,grade,paleStone,.5)
  for(let [a,b] of [[179.661,225.316],[245.237,294.568]]){
   const side=(x,z)=>{
    const e=smooth(min(z-a,b-z)/1.692)*smooth((x-270.525)/.673)
    const keep=min(hypot(x-271.339,z-220.198),hypot(x-271.662,abs(z-237)-33.914))
    return .018+e*smooth((keep-.536)/.765)*(.112+.068*max(0,1-((x-271.742)/1.112)**2))
   }
   const trees=(a<220?[183.941,190.76,197.101,216.558,223.649]:[246.748,252.153,259.214,265.446,285.318])
   const rows=seq(a,b,ceil((b-a)/2.127)).concat(trees).sort((a,b)=>a-b)
   const g=panel([270.522,270.748,271.147,271.641,272.097,272.736],rows,side)
   for(let z of trees){
    const x=271.806
    orchard(x,z,g,.439,3)
    liriope(x-.26,z+.715,g,.527)
   }
  }
  for(let v of [225.557,244.953])drain(272.031,v,1.117,grade(272.031,v))
  const left=280.153,right=281.177,mid=(left+right)*.5
  const first=179.381,last=295.544
  groundKeep(mid,(first+last)/2,right-left,last-first)
  rect(mid,(first+last)/2,right-left,last-first,'#81a655')
  rect(mid,235.593,right-left,5.167,'#d8d6cf')
  const rows=seq(first,last,67).concat([232.809,235.593,238.376]).sort((a,b)=>a-b)
  const h=(x,z)=>.043+smooth(min(z-first,last-z)/2.176)*smooth((abs(z-235.593)-2.568)/1.237)*(.147+.069*max(0,1-((x-mid)*1.936)**2))
  const bank=panel([left,280.366,mid,280.943,right],rows,h)
  for(let [x,z] of busy)if(abs(x-mid)<.207&&z>first&&z<last){
   orchard(x,z,bank,.344,3)
  }
  for(let j=1;j<rows.length-1;j++){
   const z=rows[j]
   if(abs(z-235.593)<4.172||abs(z-186.791)<.681||abs(z-210.184)<.681||abs(z-228.422)<.681||
     abs(z-255.381)<.681||abs(z-277.148)<.681)continue
   if(busy.some(([x,p])=>abs(x-mid)<.195&&abs(z-p)<.682))continue
   const y=bank(mid,z)
   B(mid,z,y-.088,.665,1.436,.443+.117*cos(j*.553),j%2?0x517339:0x638244,2)
   B(mid-.054,z+.117,y+.264+.117*cos(j*.553),.411,.747,.172,0x658b48,2)
  }
 }
 trackEast()
 // 压砖用于快递场边带、连廊和雨棚外的步道。
 function pavedStrip(x,z,u,v,y,col){
  B((x+u)*.5,(z+v)*.5,-.017,u-x,v-z,y+.01,tint(col,.758),6)
  landQuad([x,y,z],[x,y,v],[u,y,v],[u,y,z],[0,1,0],col,111,0,v-z,u-x)
 }
 function parcelForecourt(){
  pavedStrip(132.005,249.032,141.521,257.466,.097,0x72927b)
  // 深色方孔的草格和停机垫有独立高差，按块错行。
  const step=mobile?.493:.247
  for(let i=0;i<8.281/step;i++)for(let j=0;j<19;j++){
   const x=132.163+(j+.5*(i%2))*.486,z=249.212+i*step
   if(abs(x-136.815)<2.511&&abs(z-253.214)<2.398)continue
   const c=tint(0x406543,.881+.166*landNoise(i,j,42)),dx=.116,dz=.058
   landQuad([x-dx,.106,z-dz],[x-dx,.106,z+dz],[x+dx,.106,z+dz],[x+dx,.106,z-dz],[0,1,0],c,6)
  }
  // 路缘在手推车出入口处降到普通路面，平台中部保留连续步行宽度。
  const y=(x,z)=>.035+.089*smooth((x-129.851)/1.749)
  flags(129.836,248.388,131.947,264.708,2,13,y,paleStone)
  flags(132.005,257.486,141.521,264.726,6,6,()=>.122,paleStone,.5)
  for(let [a,b] of [[248.415,257.577],[260.252,264.723]])rim(129.912,a,129.912,b,.169,.167,0xabb2b1,1.214)
  rim(132.061,249.025,141.532,249.025,.172,.155)
  rim(141.549,249.035,141.549,264.746,.182,.166)
  drain(131.833,258.887,2.217,.124,H)
  flags(157.292,-202.376,170.758,-197.472,7,4,()=>.122,slateStone)
  flags(157.292,-194.249,170.758,-189.662,8,4,()=>.122,paleStone,.5)
  pavedStrip(151.132,-197.464,176.873,-194.266,.118,0xb58e77)
  for(let [x,u] of [[149.762,151.128],[176.882,178.093]]){
   const ramp=(x,z)=>.03+.088*clamp01(min(x-149.762,178.093-x)/1.219)
   flags(x,-197.464,u,-194.266,1,3,ramp,paleStone)
  }
  for(let [x,u] of [[151.124,157.261],[170.782,176.837]]){
   for(let v of [-197.467,-194.268])rim(x,v,u,v,.168,.138,0xc2bfb3,1.048)
  }
  for(let v of [-202.365,-189.658])rim(157.3,v,170.744,v,.177,.173,kerb,1.26)
  for(let a of [157.276,170.785]){
   rim(a,-202.272,a,-197.44,.17,.154)
   rim(a,-194.23,a,-189.652,.17,.154)
   drain(a+.563*(a>161?-1:1),-197.765,.769,.117)
  }
 }
 parcelForecourt()
 // 设计院的实景照片中，两座楼前均为浅灰石带，树池的短边对着落地窗。
 // 不套普通车道路肩。门口缓坡和铺板归入同一套可步行地面，收边线只在门洞外转折。
 function wingFloor(s){
  const door=211.8,end=s>0?62.372:64.077
  const xL=185.514,xR=250.334,yL=49.513,yR=s>0?63.495:63.023
  const arch=4.453,left=door-arch,right=door+arch
  groundKeep(218.487,s*57.71,66.142,14.73)
  const reach=(x,z)=>smooth(min(x-xL,xR-x)/2.497)
  const grade=(x,z)=>{
   const v=abs(z),t=clamp01((v-yL)/(yR-yL))
   return .043+reach(x,z)*(.078+.021*t+.025*sin(PI*t))
  }
  const threshold=(x,z)=>{
   const t=clamp01((abs(z)-yL)/(end-yL))
   return grade(x,z)+smooth((t-.612)/.388)*(s<0?.063:-.062)
  }
  const slab=(a,b,c,d,n,m,h,color)=>flags(a,min(c*s,d*s),b,max(c*s,d*s),n,m,h,color)
  // 树池左右各一条返到楼前的深灰细石带。按同一张地面切板，
  // 直接保留不同颜色的板缝，避免在坡上盖一张悬空的描边。
  for(let [a,b] of [[xL,left],[right,xR]]){
   const cuts=[a,b]
   for(let x of wuWingPits(s))for(let d of duo){
    const u=x+3.627*d
    if(u-.193>a&&u+.193<b)cuts.push(u-.193,u+.193)
   }
   cuts.sort((x,z)=>x-z)
   for(let k=0;k<cuts.length-1;k++){
    const u=cuts[k],v=cuts[k+1],w=v-u,edge=w>.38&&w<.391
    const col=edge?[0x848888,0x818480,0x868884]:paleStone
    const n=ceil(w/2.342),t=yR-(s>0?.532:.731)
    slab(u,v,yL,t,n,7,grade,col)
    slab(u,v,t,t+.311,n,1,grade,[0x898d8a,0x848883])
    slab(u,v,t+.311,yR,n,1,grade,paleStone)
   }
  }
  slab(left,right,49.513,end,6,8,threshold,paleStone)
  for(let x of [left+.13,right-.13]){
   for(let j=0;j<7;j++){
    const a=lerp(49.681,end,j/7),b=lerp(49.681,end,(j+1)/7)
    const point=(t,z)=>[t,threshold(t,s*z)+.016,s*z]
    quadTop(point(x-.081,a+.016),point(x-.081,b-.016),point(x+.081,b-.016),point(x+.081,a+.016),0x98a29f,.043)
   }
  }
  for(let q of [-1,1]){
   const x=door+q*3.614
   drain(x,s*(end-.424),1.252,threshold(x,s*(end-.424))+.007)
  }
 }
 for(let s of duo)wingFloor(s)
 // 254.76 秒航拍能看到教学中心背后的支撑树列、教学南门方形铺地
 // 和转到东端的小路。北楼背面按首层平面保留较窄的一列。
 function wingBack(s){
  const south=s>0,door=211.8,half=south?6.445:5.276,l=door-half,h=door+half
  const start=south?97.413:97.485,apron=south?108.812:102.462
  const edge=south?112.491:104.273,row=south?99.873:98.923
  const slate=[0x777b79,0x81817b,0x7f8281]
  const grade=(x,z)=>{
   const t=clamp01((abs(z)-start)/(edge-start))
   return .153+.023*sin(t*PI)-.017*t+.032*smooth(1-t*4)*(south?1:0)
  }
  function tile(a,b,c,d,n,m,scheme=paleStone){
   flags(a,min(s*c,s*d),b,max(s*c,s*d),n,m,grade,scheme)
  }
  function lawn(a,b,c,d){
   const v=(c+d)/2,k=d-c
   const cropped=south&&a<190
   const cut=v=>cropped?max(a,189.929+(v-102.944)*1.435):a
   const shape=(x,z)=>{
    const t=smooth(min(x-cut(abs(z)),b-x,abs(z)-c,d-abs(z))/.897)
    return .141+t*(.089+.071*sin(1.243*x+.79*z)+.061*cos(z*1.713))
   }
   rect((a+b)/2,v*s,b-a+.109,k+.093,'#91ae60')
   const rows=seq(c,d,max(4,ceil(k/.821)))
   const n=ceil((b-a)/1.461)
   surface(rows.map(z=>seq(cut(z),b,n).map(x=>[x,shape(x,s*z),s*z])))
   for(let z of [c,d])rim(cut(z),z*s,b,z*s,.202,.133,graniteCap,1.592)
   rim(b,s*c,b,s*d,.201,.132,graniteCap,1.848)
   if(!cropped)rim(a,s*c,a,s*d,.201,.132,graniteCap,1.848)
   for(let [x,z] of stems){
    if(x<=cut(z*s)||x>=b||z*s<=c||z*s>=d)continue
    orchard(x,z,shape,.464,2)
   }
  }
  const stems=[]
  wuWingBackSpots(s,(x,z)=>stems.push([x,z]))
  groundKeep(226.628,s*(start+edge)/2,83.921,edge-start+.077)
  const offset=.368
  tile(l,l+offset,start,apron,1,5,slate)
  tile(h-offset,h,start,apron,1,5,slate)
  tile(l+offset,h-offset,start,start+offset,6,1,slate)
  tile(l+offset,h-offset,start+offset,apron-offset,7,south?7:4)
  tile(l+offset,h-offset,apron-offset,apron,6,1,slate)
  for(let d of duo)drain(door+half*.773*d,s*(start+.873),1.168,grade(door,s*(start+.873))+.006)
  // 西端贴近食堂的弯路。铺板在交界处退进，给原花带和入口留出缺口。
  const west=south?186.761:183.147
  if(south){
   // 后门一级踏步只覆盖入口宽度。两侧窄板一直铺到深色勒脚。
   tile(west,door-3.203,96.803,start,12,1)
   tile(door+3.203,259.614,96.803,start,24,1)
   tile(257.209,259.614,82.531,96.803,1,7)
   tile(258.617,259.614,66.441,82.531,1,8)
  }
  tile(west,l,start,row,11,1)
  tile(h,259.614,start,row,21,1)
  lawn(west+.079,l-.079,row+.077,apron-.091)
  lawn(h+.079,268.367,row+.077,apron-.091)
  const x=south?201.124:west
  if(south){
   // 弯路旁几块石板的裁角扣进既有花径，不横盖步道边沿。
   const corner=v=>v<109.37?189.649+9.168*(v-102.944)/6.426:198.817+1.958*(v-109.37)/4.813
   for(let [from,to,end] of [[apron,109.37,199.673],[109.37,110.625,199.673],[110.625,edge,x]]){
    const a=from+.009,b=to-.009
    const point=(x,v)=>[x,grade(x,v),v]
    quadTop(point(corner(a)+.106,a),point(corner(b)+.106,b),point(end-.009,b),point(end-.009,a),0xbdbeb4,-.012)
   }
   tile(199.673,l,apron,110.625,3,1)
   tile(l,268.461,apron,110.625,32,1)
   tile(x,268.461,110.625,edge,34,1)
  }else{
   tile(x,268.461,apron,edge,43,1)
  }
  // 两端幕墙前在转角留窄步道，树下不再一整片砂色。
  groundKeep(263.96,s*83.182,9.688,33.538)
  tile(259.614,261.277,66.441,row,1,17)
  tile(268.461,269.284,66.441,edge,1,23)
  tile(261.277,268.461,66.441,69.112,4,2)
  if(south){
   lawn(261.357,268.374,69.197,87.326)
   tile(261.277,268.461,87.42,90.358,4,2)
   lawn(261.357,268.374,90.454,row-.06)
  }else lawn(261.357,268.374,69.197,row-.06)

 }
 for(let s of duo)wingBack(s)
 // 两座中心楼的楼头在总平面里比东吴门草坪更靠东。用弧形石牙收掉错位；
 // 边线、双侧坡脚和路基按同一组法向偏移，避免地被与铺装各走一条线。
 function easternTurn(s){
  const path=wuEasternBend(),n=path.length
  const norm=(j)=>{
   const [x,z]=path[j],[u,v]=path[j+1]
   return atan2(u-x,v-z)
  }
  const section=path.map(([x,z],i)=>{
   const a=i>0?norm(i-1):0,b=i+1<n?norm(i):0,m=(a+b)/2
   const dx=cos(m)/cos((a-b)/2),dz=-sin(m)/cos((a-b)/2)
   const fade=min(1,i*.636,(n-1-i)*.773)
   return (p,lift=0)=>[x+p*dx,.019+fade*(.009+.072*max(0,1-abs(p)/3.019))+lift,s*(z+dz*p)]
  })
  groundKeep(264.485,s*55.943,27.176,16.662)
  surface(section.map(p=>[-3.019,-2.813,0,2.813,3.019].map(x=>p(x))))
  function patch(a,b,c,d,col){
   if((b[2]-a[2])*(c[0]-a[0])<(b[0]-a[0])*(c[2]-a[2]))[b,d]=[d,b]
   landQuad(a,b,c,d,[0,1,0],col,110)
  }
  for(let j=0;j<n-1;j++){
   const a=section[j],b=section[j+1]
   for(let t of duo){
    const inFront=t>0&&j<4,besideBuilding=t<0&&j>=4
    if(!inFront&&!besideBuilding)continue
    const u=a(t*3.057),v=b(t*3.057)
    rim(u[0],u[2],v[0],v[2],.178,.152,0xb8bcb9,1.423)
    const cut=p=>[p[0],.154,p[2]]
    quadTop(cut(a(t*3.132)),cut(b(t*3.132)),cut(b(t*4.193)),cut(a(t*4.193)),paleStone[j%5],-.008)
    patch(a(t*2.692,.014),a(t*2.793,.014),b(t*2.793,.014),b(t*2.692,.014),0xe4e8e3)
   }
   if(j===1||j===5)patch(a(-.086,.013),a(.086,.013),b(.086,.013),b(-.086,.013),0xeac766)
  }
 }
 for(let s of duo)easternTurn(s)
 // 站前道路按横断面连续起拱。各分段白线和网格复用相同坡高，细缝按石缝转折。
 function frontageGround(){
  const ink=0xe8e8df,yellow=0xe2b33d
  groundKeep(280.749,0,8.524,32.779)
  for(let s of duo){
   groundKeep(279.692,56.091*s,10.007,7.216)
   const west=s<0?270.119:272.738
   const bay=(v)=>s>0?276.163:276.163-3.264*min(1,max(0,min(v-22.25,49.946-v)/6.482))
   const breaks=[15.401,16.293,17.59,18.833,20.405,22.25,25.478,28.732,31.931,34.95,38.614,41.699,43.464,46.715,49.946,51.323,52.454,53.717]
   groundKeep(277.135,s*34.559,14.512,38.037)
   const fade=v=>smooth(min(v-15.401,53.717-v)/3.432)
   const camber=(x,v)=>.019+fade(v)*(.011+.079*max(0,1-abs(x-279.343)/3.097))
   surface(breaks.map(v=>[bay(v),276.351,279.343,282.476].map(x=>[x,camber(x,v),s*v])))
   // 用短石接成斜收的港湾。接缝下另有砂浆层，站台两端向横路收成低坡。
   const walk=v=>.043+.168*fade(v)
   for(let j=1;j<breaks.length;j++){
    const a=breaks[j-1],b=breaks[j],n=ceil((b-a)/1.597)
    const lhs=v=>lerp(bay(a),bay(b),(v-a)/(b-a))
    const floor=(t,v,g=0)=>[lerp(west,lhs(v)-.147,t),lerp(walk(a),walk(b),(v-a)/(b-a))+g,s*v]
    const border=(t,v)=>[lhs(v)-.147+.146*t,lerp(walk(a),walk(b),(v-a)/(b-a))+.012,s*v]
    for(let k=0;k<n;k++){
     const x=lerp(a,b,k/n),u=lerp(a,b,(k+1)/n)
     mortar(floor(0,x),floor(0,u),floor(1,u),floor(1,x),0x8f8d84)
     for(let i=0;i<2;i++){
      const t=i*.5+.001,l=i*.5+.499
      quadTop(floor(t,x+.013),floor(t,u-.013),floor(l,u-.013),floor(l,x+.013),paleStone[(i+j+k)%5],-.006)
     }
     quadTop(border(0,x+.008),border(0,u-.008),border(1,u-.008),border(1,x+.008),0xbfc5bf,-.014)
    }
   }
   // 辅道标线随变坡断面逐段对齐。分隔树带靠主路的一道白线让出岔口。
   function line(x,z,u,v,w,col=ink,base=.014){
    const dx=u-x,dz=v-z,l=hypot(dx,dz),nx=-dz*w*.5/l,nz=dx*w*.5/l
    const knots=[0,1]
    if(abs(dz)>.001)for(let y of breaks){
     const t=(y-z)/dz
     if(t>.001&&t<.999)knots.push(t)
    }
    const vert=(t,i)=>{
     const X=x+t*dx+i*nx,Z=z+t*dz+i*nz
     return [X,camber(X,Z)+base,s*Z]
    }
    knots.sort((a,b)=>a-b)
    for(let j=1;j<knots.length;j++){
     const a=knots[j-1],b=knots[j]
     landQuad(vert(a,-s),vert(a,s),vert(b,s),vert(b,-s),[0,1,0],col,110,0,w,(b-a)*l)
    }
   }
   for(let j=0;j<6;j++)line(279.343,18.66+j*5.799,279.343,21.721+j*5.799,.142)
   line(282.224,16.841,282.224,52.279,.145)
   roadStripe([[283.796,17.283*s],[283.796,51.568*s]],.111,ink,null,false)
   if(s<0){
    line(276.357,17.046,276.357,22.241,.127)
    line(276.357,28.776,276.357,43.499,.339)
    line(276.357,49.862,276.357,52.274,.127)
    for(let t of [22.757,44.201])for(let j=0;j<4;j++){
     const a=t+j*1.421
     line(276.374,a,276.374,a+.819,.352)
    }
    // 通车照片可见靠站后侧小型黄网格。车站文字无法从原片可靠辨清，仅标通用“公交”。
    for(let z of [36.839,42.411])line(273.239,z,276.017,z,.112,yellow)
    for(let x of [273.239,276.017])line(x,36.893,x,42.357,.112,yellow)
    line(273.3,36.912,275.965,42.351,.088,yellow,.017)
    line(275.965,36.912,273.3,42.351,.088,yellow,.019)
    function glyph(z,segments){
     for(let [x,v,u,t] of segments)line(274.635-x,z-v,274.635-u,z-t,.144,ink,.018)
    }
    glyph(34.302,[[-.282,.889,-.895,.172],[.266,.878,.866,.178],[-.057,.437,-.667,-.673],[-.673,-.673,.639,-.559],[.221,-.049,.785,-.87]])
    glyph(31.738,[[.096,.912,-.058,.667],[-.877,.497,.865,.497],[-.267,.343,-.801,-.049],[.288,.327,.799,-.023],[.455,.018,.111,-.439],[.111,-.439,-.836,-.898],[-.406,.009,-.153,-.416],[-.153,-.416,.819,-.895]])
    for(let z of [27.25,41.76])grate(bay(z)+.418,-z,.033)
   }else{
    line(276.369,17.02,276.369,52.139,.133)
    for(let z of [20.38,41.43])grate(276.782,z,.045)
   }
   // 分隔带为有厚度的草岛，不盖到干道边线。四棵行道树的支撑脚扎在同一块岛上。
   const deck=v=>.141+.071*fade(v)
   const shoulder=v=>.312+.231*smooth(min(v-16.521,52.21-v)/1.23)
   const vs=[16.521,16.835,17.592,18.37,19.87,24.431,29.789,34.126,39.708,44.043,49.627,50.465,51.468,51.962,52.21]
   const edge=(v,t)=>283.024+t*shoulder(v)
   pen.save();pen.beginPath();pen.moveTo(edge(vs[0],-1),s*vs[0])
   for(let v of vs)pen.lineTo(edge(v,-1),s*v)
   for(let i=vs.length-1;i>=0;i--)pen.lineTo(edge(vs[i],1),s*vs[i])
   pen.closePath();pen.fillStyle='#91b254';pen.fill();pen.restore()
   surface(vs.map(v=>[-1,-.69,0,.69,1].map(t=>[edge(v,t),deck(v)+.117*(1-t*t),s*v])))
   for(let t of duo){
    for(let j=1;j<vs.length;j++){
     const a=vs[j-1],b=vs[j]
     rim(edge(a,t),s*a,edge(b,t),s*b,.221,.157,kerb,1.735)
    }
    const v=t>0?52.21:16.521
    rim(edge(v,-1),s*v,edge(v,1),s*v,.222,.151)
   }
   for(let j=0;j<4;j++){
    const z=s*(19.87+j*9.919),x=283.024-.029*cos(j*1.411)
    for(let k of duo)for(let t of duo)overheadBar(x+.438*k,z+.613*t,.221,x+.126*k,z+.142*t,1.945,.071,0x706b51)
    B(x,z,1.837,.451,.439,.172,0x335c47,6)
   }
   // 站后矮墙压顶沿坡收齐，不挡开口处两条横向便道。
   if(s<0){
    B(west+.019,-35.596,.104,.222,31.083,.705,0xe6e6e0,stone)
    B(west+.032,-35.596,.805,.262,31.195,.096,0xc1c7c1,6)
    for(let j=-2;j<=2;j++)B(west+.155,-35.596+5.245*j,.211,.024,.038,.588,0xb9bcb6)
   }
   // 车位后部划出路缘，车位本体与西侧路肩齐平，避开主路纵向行车线。
   const z=s<0?-82.366:85.364,n=s<0?5:6,run=2.5*n+1.202
   groundKeep(281.192,z,4.411,run*2+1.031)
   rim(279.627,z-run,279.627,z+run,.172,.171)
  }
 }
 frontageGround()
 // 图书馆北墙至过街连廊。绿地横向缓坡，坐凳和车架位于现有步道的退让带。
 function libraryGarden(){
  const a=-157.646,b=-126.922,z0=-111.824,z1=-103.213,edge=-109.115
  groundKeep((a+b)*.5,(z0+z1)*.5,b-a+.283,z1-z0+.219)
  rect((a+b)*.5,(z0+edge)*.5,b-a,edge-z0,'#c6c4b8')
  // 过街廊下净高不变，边线与北侧原人行道相接。
  flags(a,z0,b,z0+.59,19,1,(x,z)=>.038+.103*(z-z0)/.59,slateStone)
  pavedStrip(a,z0+.59,b,edge,.142,0xc3c1b8)
  rim(a,edge,b,edge,.203,.159,graniteCap,1.496)
  for(let x of [-151.136,-137.91,-131.519])drain(x,z0+.89,.961,.147)
  const g=(x,z)=>{
   const f=smooth(min(x-a,b-x)/1.842)*smooth(min(z-edge,z1-z)/1.718)
   const mound=(q,w,d)=>.251*smooth(1-hypot((x-q)/w,(z+106.627)/d))
   return .031+f*(.265+mound(-149.737,6.223,2.774)+mound(-135.177,5.331,2.679)+.049*cos(x*1.701+z*.7))
  }
  const grade=panel(seq(a,b,24),[edge+.039,-108.529,-107.953,-107.265,-106.555,-105.856,-104.734,-103.979,z1],g)
  for(let i=0;i<21;i++){
   const x=a+(i+.812)*1.401,z=-108.463+.218*cos(x*3.541)
   if(x> -132.6&&x< -129.49)continue
   liriope(x,z,grade,.501+.222*abs(sin(x*3.915)))
  }
  aggregate(a,z1-.213,b,z1-.213,.347,.059,0x89877c)
 }
 libraryGarden()
 // 书院临西路的退让地。从柏油边到架空廊依次为黄色交叉线、灰色路沿、树带、通廊。
 function academyGreen(){
  const z0=-241.243,z1=-202.352,curb=-269.793,inner=-264.761
  const x=z=>-277.89+(z+263.7)*.033154
  groundKeep(-269.25,-221.798,16.589,40.986)
  const width=[0,.08,.417,.869,1]
  surface(seq(z0,z1,13).map(z=>width.map(p=>[lerp(x(z),curb,p),.039+.036*smooth(p/.17),z])))
  const paint=(a,b,c,d)=>stroke(a,b,c,d,.068,.105,.023,0xd2a64f,6)
  const n=z0+.196,s=z1-.196,u=curb-.231
  paint(x(n)+.442,n,u,n)
  paint(x(s)+.442,s,u,s)
  paint(u,n,u,s)
  paint(x(n)+.442,n,x(s)+.442,s)
  paint(x(n)+.442,n,u,s)
  paint(u,n,x(s)+.442,s)
  for(let z of [z0,z1]){
   rim(x(z)+.284,z,curb+.071,z,.173,.112,0xb3b7b1,1.486)
  }
  for(let z of [-239.06,-218.831,-204.581])drain(curb-.471,z,1.097,.081,H)
  const paths=[[-232.374,1.746],[-221.8,3.321],[-211.076,1.742]]
  const soil=[-225.637,-230.173,-234.709,-239.245,-217.963,-213.427,-208.891,-204.355]
  // 西院树位与两条通道错开。横道穿过树列时侧石沉到地面。
  let prev=z0
  for(let [mid,w] of paths.concat([[z1,0]])){
   const edge=mid-w*.5
   const zp=prev
   const marks=soil.filter(z=>z>zp&&z<edge)
   const rows=seq(zp+.052,edge-.05,max(3,ceil((edge-zp)/1.487)))
   const grid=rows.concat(marks.filter(z=>rows.every(v=>abs(z-v)>.364))).sort((a,b)=>a-b)
   const grade=panel([curb+.041,-269.113,-268.417,-267.223,-266.595,-265.488,inner-.031],grid,(u,z)=>{
    const fade=smooth(min(z-zp,edge-z)/1.202)*smooth(min(u-curb,inner-u)/1.149)
    return .056+fade*(.162+.078*cos(z*.727)*cos(u*1.631)+.087*smooth((u-curb)/3.416))
   })
   fill([[curb,zp],[inner,zp],[inner,edge],[curb,edge]],'#8b9152')
   rim(curb,zp,curb,edge,.207,.149,graniteCap,1.744)
   rim(inner,zp,inner,edge,.189,.13,0xa2aba7,1.689)
   for(let z of marks){
    orchard(-266.595,z,grade,.612,4)
    liriope(-267.782,z+.141,grade,.583)
    liriope(-265.571,z-.373,grade,.486)
   }
   if(w>0){
    flags(curb-.005,edge,inner,mid+w*.5,4,w>3?3:2,(x,z)=>.096+.057*smooth((x-curb)/1.091),paleStone,.5)
    for(let t of duo)rim(curb+.098,mid+t*w*.5,inner-.089,mid+t*w*.5,.188,.112,0xc0c3b7,1.239)
   }
   prev=mid+w*.5
  }
  // 架空层净宽保留。最外一列雨水箅子和花岗岩分缝都避开原柱脚。
  groundKeep(-257.104,-221.8,14.923,31.23)
  flags(inner+.061,-241.955,-262.636,-201.691,2,27,()=>.152,paleStone,.5)
  for(let z of [-238.977,-225.433,-216.517,-204.638])drain(-264.227,z,1.318,.164,H)
  flags(-262.626,-237.191,-250.241,-206.411,7,17,()=>.139,slateStone,.5,.026)
  for(let x of [-261.308,-251.119])for(let [z,v] of [[-237.103,-223.576],[-220.075,-206.439]])rim(x,z,x,v,.161,.114,0x717e7d,2.306)
  for(let q of [-223.671,-219.921])rim(-262.417,q,-250.267,q,.159,.113,0x717e7d,2.491)
  // 连续围挡外是一条窄的杂草带和低矮的田块，照片的土埂走向与外墙正交。
  function edge(z){return -287.961+.032773*max(0,z+263.634)}
  groundKeep(-297.368,-242.96,24.364,118.843)
  const bottom=-301.783,end=-187.92
  let q=surface(seq(bottom,end,66).map(z=>[0,.113,.43,.773,1].map(t=>{
   const x=edge(z)-.134-3.176*t
   return [x,.068+.177*t+.233*sin(t*PI)*(.712+.29*sin(z)),z]
  })))
  for(let i=0;i<62;i++){
   const z=bottom+1.741*(i+.739),x=edge(z)-.776-.78*sin(i*4.32)**2
   if(i%3)liriope(x,z,q,.953+.334*cos(i*2.045))
   if(i%3!==1)B(x,z,q(x,z)-.074,.671+.331*abs(sin(i)),.742,.419+.36*sin(i*2.45)**2,i%2?0x50753d:0x6f9146,38)
  }
  for(let [i,[a,b]] of [[bottom,-271.11],[-270.141,-215.817],[-214.939,end]].entries()){
   const row=(u,z)=>lerp(edge(z)-3.461,-309.176,u)
   fill([[row(0,a),a],[row(1,a),a],[row(1,b),b],[row(0,b),b]],['#778c39','#628236','#7c9c3e'][i])
   const rows=seq(a,b,ceil((b-a)/2.441))
   rows.splice(1,0,a+.453);rows.splice(rows.length-1,0,b-.45)
   surface(rows.map(z=>seq(0,1,20).map((t,k)=>{
    const f=smooth(min(z-a,b-z)/.517)*smooth(min(t,1-t)*16)
    return [row(t,z),.061+f*(.163+.062*(k%2)+.052*cos(z*.861)*sin(t*8.757)),z]
   })))
   if(i<2){
    const z=b+.406
    B((row(0,z)-309.176)*.5,z,-.013,row(0,z)+309.176,.711,.206,0x938567,6)
   }
  }
 }
 academyGreen()
 // 二期竣工照里，围墙外低矮的绿色田块被横向窄埂切分。种植行顺着地界缓慢起伏。
 function wuOuterSoil(){
  const step=2.319
  function fields(left,right,parts,sway=.466){
   for(let [j,[a,b]] of parts.entries()){
    const shade=['#6e8c38','#65813b','#839947','#688140','#79943d'][j%5]
    const west=z=>left+sway*cos(z*.0257)
    const east=z=>right+.477*sway*cos(z*.028)
    const n=ceil((right-left)/step),m=ceil((b-a)/3.093)
    const rows=seq(a,b,m);rows.splice(1,0,a+.361);rows.splice(rows.length-1,0,b-.418)
    const cols=seq(0,1,n)
    const fold=(k,t,z)=>{
     const ramp=smooth(min(b-z,z-a)/.577)*smooth(min(t,1.-t)*n)
     return .047+ramp*(.108+.031*(j%3)+.082*(k%2)+.038*sin(z*.568+3*t))
    }
    groundKeep((left+right)/2,(a+b)/2,right-left+2*sway+.415,b-a+.211)
    fill([...rows.map(z=>[west(z),z]),...rows.slice().reverse().map(z=>[east(z),z])],shade)
    surface(rows.map(z=>cols.map((u,k)=>[lerp(west(z),east(z),u),fold(k,u,z),z])))
    const y=b+.448
    if(j<parts.length-1){
     fill([[west(b),b],[east(b),b],[east(y+.74),y+.74],[west(y+.74),y+.74]],'#8f8359')
     stroke(west(y),y,east(y),y,-.006,.743,.187,0x928156,6)
     stroke(west(y),y+.116,east(y),y+.116,.172,.489,.073,0x939351,2)
     for(let k=0;k<n-1;k+=2){
      const x=lerp(west(y),east(y),(k+.238)/n)
      B(x,y-.206,.158,.846,.223,.118,0x7c8f43,2)
     }
    }
   }
  }
  fields(-337.661,-312.586,[[-299.468,-271.11],[-270.141,-215.817],[-214.939,-188.391]])
  fields(-333.536,-302.669,[[-149.673,-114.582],[-113.534,-74.547],[-73.411,-34.418],[-33.379,8.764],[9.743,49.151],[50.213,86.049]],.869)
  fields(-319.664,-301.478,[[88.84,115.844],[116.836,141.667]],.744)
  for(let [x,z,u,v,d] of [[-311.047,-300.186,-311.047,-187.973,2.736],
      [-300.459,-150.449,-299.265,143.753,2.089],[-333.112,-155.437,-294.543,-158.136,2.53]]){
   const len=hypot(u-x,v-z),a=atan2(z-v,u-x)
   groundKeep((x+u)*.5,(z+v)*.5,len+.16,d+.393,a)
   track([[x,z],[u,v]],d,'#978967')
   // 路脊和两侧压低的泥辙分别入面，不用笔刷线作为田埂。
   const uv=(t,q,h)=>[lerp(x,u,t)+sin(a)*q*d,h,lerp(z,v,t)+cos(a)*q*d]
   surface(seq(0,1,ceil(len/4.391)).map(t=>[-.503,-.414,-.288,-.151,.01,.188,.291,.424,.503]
     .map((q,i)=>uv(t,q,.039+(.862+.123*cos(t*len))*
       [.022,.112,.056,.121,.174,.114,.053,.107,.018][i]))))
  }
  // 沿宿舍北侧河弯的绿岸，横向步道有独立的薄石沿；北边留出掩映的林地。
  function apron(x,z,u,v,w,d,y,phase){
   const ramp=panel(seq(x,u,ceil((u-x)/3.313)),seq(z,v,ceil((v-z)/2.465)),(a,b)=>{
    const h=smooth(min(a-x,u-a,b-z,v-b)/2.79)
    return .026+h*(.176+y*(.528+.272*cos(a*.197+phase)+.197*sin(b*.74)))
   })
   groundKeep((x+u)/2,(z+v)/2,u-x+.127,v-z+.095)
   for(let [px,pz] of busy){
    if(px<x+1.08||px>u-1.08||pz<z+1.13||pz>v-1.13)continue
    roots(px,pz,ramp,.947)
    if(px>x+1.62)liriope(px-1.124,pz-.663,ramp,.774+.119*sin(pz))
   }
   for(let j=0;j<floor(w);j++){
    const q=landNoise(j,phase,455),a=lerp(x+1.516,u-1.418,q),b=lerp(z+1.023,v-1.03,landNoise(j,phase,116))
    liriope(a,b,ramp,d+.154*sin(j*1.418))
   }
  }
  apron(150.342,-236.582,214.923,-228.613,6,.643,.427,.116)
  apron(223.073,-250.657,262.491,-228.784,13,.817,.575,2.413)
  apron(263.619,-294.061,277.581,-231.131,17,.747,.377,1.215)
  // 跨过河流后是硬地小院和零散的有顶库房，地坪与建筑底座分开。
  // 北岸白楼和旧房之间的小院。由实际照片能看到向西和向南的灰色硬地。
  paveCourt(159.948,-313.825,164.46,-302.91,0xb4b4a9,124)
  paveCourt(146.248,-339.775,161.476,-335.388,0xbaafa3,124)
  paveCourt(161.548,-369.831,206.868,-314.104,0xc0beb8,124)
  paveCourt(158.421,-302.863,197.669,-278.672,0xb9b6aa,124)
 }
 wuOuterSoil()
 // 西侧食堂北面。竣工照的两道浅色硬地之间断续种植，通道正对玻璃门与外梯。
 function diningNorth(){
  const a=-265.944,b=-194.709
  const center=x=>-303.751+(x+211)*.0196,road=x=>-309+(x+175.54)*.03291
  const left=x=>road(x)+3.693,right=x=>center(x)-1.348,inside=x=>center(x)+1.443
  groundKeep((a+b)*.5,-303.511,b-a+.587,9.433)
  const runs=[
   [a,-253.652,[-260.81,-255.019]],[-253.652,-247.818],
   [-247.818,-216.276,[-245.621,-240.481,-234.747,-228.893,-223.664,-219.619]],
   [-216.276,-209.582],[-209.582,-203.883,[-207.471]],
   [-203.883,-197.179],[-197.179,b,[]]
  ]
  function strip(u,v,from,to,cols,height,palette){
   const n=max(1,round((v-u)/1.937))
   for(let i=0;i<n;i++)for(let j=0;j<cols;j++){
    const pt=(m,t)=>{
     const x=lerp(u,v,m/n)
     const z=lerp(from(x),to(x),t/cols)
     return [x,height(x,z,t/cols),z]
    }
    mortar(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),0x858989)
    quadTop(pt(i+.005,j+.01),pt(i+.995,j+.01),pt(i+.995,j+.99),pt(i+.005,j+.99),
      palette[(i+j*3)%palette.length],-.01)
   }
  }
  for(let [u,v,trees] of runs){
   const rush=trees?.length===0
   const y=(x,z,p)=>.053+.079*smooth(p/.779)
   strip(u,v,left,right,1,y,slateStone)
   const step=u===-203.883?-300.221:-299.319
   strip(u,v,inside,()=>step,2,()=>.136,paleStone)
   if(!trees){
    strip(u,v,right,inside,2,(x,z,p)=>.133+.009*sin(p*PI),paleStone)
    if(step===-300.221){
     flags(u,step,-202.592,-299.318,1,1,()=>.132,paleStone)
     flags(-198.291,step,v,-299.318,1,1,()=>.132,paleStone)
    }
    const x=(u+v)*.5
    drain(x,right(x)+.201,2.291,.154)
    drain(x,step-.377,1.899,.149)
    rim(u,left(u),v,left(v),.081,.157,0xb2b7af,1.192)
    continue
   }
   const row=seq(u,v,ceil((v-u)/1.535))
   for(let x of trees)if(row.every(t=>abs(x-t)>.227))row.push(x)
   row.sort((a,b)=>a-b)
   const rows=[-.983,-.695,-.342,0,.337,.746,.991].map(t=>row.map(x=>{
    const z=lerp(right(x),inside(x),(t+1)*.5),scale=smooth(min(x-u,v-x)/1.363)
    return [x,.083+scale*(1-t*t)*(.125+.026*sin(x*2.19)),z]
   }))
   fill([[u,right(u)],[v,right(v)],[v,inside(v)],[u,inside(u)]],rush?'#7b9b58':'#949351')
   const grade=surface(rows)
   rim(u,left(u),v,left(v),.157,.144,0xbfc3bb,1.444)
   for(let fn of [right,inside])rim(u,fn(u),v,fn(v),.172,.118,0xb8bcb2,1.552)
   for(let x of [u,v])rim(x,right(x)+.049,x,inside(x)-.043,.169,.121,0xb6b9af,1.372)
   for(let x of trees){
    const z=center(x)
    orchard(x,z,grade,.575,4)
    for(let i of duo)liriope(x+.812*i,z+.48*i,grade,.489)
   }
   // 沿树池的短格栅井，两头都留折边。
   const x=u+.728
   drain(x,(left(x)+right(x))*.5,.918,.124)
  }
  // 通道下面使用原有两级台阶，不额外抬高建筑底座。
  for(let x of [-250.732,-212.929])for(let s of duo){
   const z=-299.397
   B(x+s*2.318,z,.121,.627,.112,.031,0xa4aaa5,6)
   B(x+s*2.633,z,.132,.042,.121,.042,0x747b78,6)
  }
 }
 diningNorth()
 function academySeats(){
  const pads=[[-239.746,-227.084,-234.192,-223.996],[-225.611,-219.624,-221.969,-216.426],
     [-216.887,-219.624,-213.643,-216.598]]
  for(let [x,z,u,v] of pads){
   groundKeep((x+u)*.5,(z+v)*.5,u-x+.274,v-z+.451)
   flags(x,z,u,v,ceil((u-x)/1.416),2,()=>.146,slateStone,.5)
   const side=z< -220?z:v
   rim(x,side,u,side,.182,.111,0xabaea4,1.397)
  }
 }
 academySeats()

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
  // 廊前缓坡给路旁坐凳、灯座和立牌留出宽 1.7 的平整带。
  const margin=min(abs(z)-across,abs(x-axis)-axialW)
  h+=smooth((clear-.292)/3.366)*crown*smooth((margin-1.777)/2.273)
  if(abs(z)<across+.001)h=.046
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
  // 东西主径横缝与会议中心喇叭口、侧路、主回廊转角一一对位。
  // 左右压低，交叉口抬至同一坡顶，板缝下做连续垫层。
  const w0=west+.041,w1=east-.043
  const joints=[w0,-128.781,-119.452,-106.075,-96.757,-80.006,-76.216,w1]
  for(let t=1;t<joints.length;t++){
   const a=joints[t-1],b=joints[t],n=round((b-a)/1.829)
   for(let m=0;m<6;m++){
    const z0=[-3.599,-3.174,-1.593,0,1.593,3.174,3.599]
    const v=z0[m]+.014,l=z0[m+1]-.014
    const trim=m===0||m===5,offset=(!trim&&(m===2||m===4))?.5:0
    for(let j=offset?-1:0;j<n;j++){
     const x=lerp(a,b,clamp01((j+offset)/n))+.015,u=lerp(a,b,clamp01((j+1+offset)/n))-.015
     const pt=(x,z)=>{
      const hi=.113+.038*(1-(z/3.602)**2)+.009*smooth(1-abs(x-axis)/6.165)
      return [x,lerp(.063,hi,smooth(min(x-w0,w1-x)/1.588)),z]
     }
     const c=trim?0xb5b7ae:[0xd2cfc5,0xd9d5c8,0xd8d0c2,0xd1cdbf][(j+4+3*m+7*t)%4]
     slab([pt(x,v),pt(u,v),pt(u,l),pt(x,l)],c)
    }
   }
   if(t+1<joints.length)for(let s of duo){
    B(b,s*3.377,.036,.069,.37,.087,0x777c75,6)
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
