// 天赐庄 · 林堂、精正楼与维正楼之间。航拍里的前坪宽于通道，
// 两端有横向深色嵌条，草坪四角的树留在方形石框中。
// 铺石尺寸、路面横坡与树池高度按画面比例估绘。
function tianciLandform(){
 // 情人坡本身已有完整的坡体、台阶与樱花坡面。
 groundKeep(65,-289.5,82.4,58.9)
 // 林堂北侧已有专门的弧角路沿和树下的麦冬，保留两条原有边线。
 for(let s of duo){
  for(let [a,b] of [[-27.43,-67.865],[-72.351,-97.61]])groundKeep(s*3.744,(a+b)/2,1.424,a-b)
 }
 allenApron()
 grassCourtEdges()
 moatFlagstones()
 eastLandform()
 northLandform()
 westLandform()
}

// Each stone is a truncated block. The joints fall down to a continuous
// binding course, allowing the whole assembly to follow a sloped section.
function graniteRun(x0,x1,z0,z1,y,rows,cols,shade=0xc0b9a8,seed=122){
 const up=[0,1,0],w=(x1-x0)/cols,d=(z1-z0)/rows
 ;(current.footings??=[]).push([(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0])
 const y0=(u,v)=>typeof y==='number'?y:y(u,v)
 function plane(a,b,c,d,lower=0){
  return [[a,y0(a,c)-lower,c],[a,y0(a,d)-lower,d],[b,y0(b,d)-lower,d],[b,y0(b,c)-lower,c]]
 }
 const bed=plane(x0,x1,z0,z1,.029)
 landQuad(...bed,up,0x888377,105)
 for(let j=0;j<4;j++){
  let a=bed[j],b=bed[(j+1)%4]
  const n=[[-1,0,0],[0,0,1],[1,0,0],[0,0,-1]][j]
  landQuad(b,a,[a[0],-.037,a[2]],[b[0],-.037,b[2]],n,0x797363,105)
 }
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  let x=x0+i*w,z=z0+j*d
  const f=landNoise(i,j,seed),color=shade
  const face=tint(color,.954+.069*f),lower=.003+.009*landNoise(j,i,seed+1)
  const p=plane(x+.024,x+w-.024,z+.024,z+d-.024,lower)
  let ax=(p[0][1]-p[3][1])/(w-.048),az=(p[0][1]-p[1][1])/(d-.048)
  landQuad(...p,[ax,1,az],face,107,seed+i+j*cols)
  const q=plane(x+.006,x+w-.006,z+.006,z+d-.006,.031)
  for(let k=0;k<4;k++){
   const l=(k+1)%4,n=[[-.717,.697,0],[0,.697,.717],[.717,.697,0],[0,.697,-.717]][k]
   landQuad(p[l],p[k],q[k],q[l],n,tint(face,k===1||k===2?.844:1.021),107)
  }
 }
}

function allenApron(){
 // The middle is gently cambered. The threshold at the steps and the
 // two ends which return into the paths taper back down to grade.
 groundKeep(0,20.561,83.312,9.021)
 groundKeep(0,14.654,12.064,3.834)
 const top=(x,z)=>.101+.084*max(0,1-((z-20.31)/4.673)**2)-.057*max(0,(abs(x)-36.135)/5.372)
 const l=26.307,edge=41.64
 graniteRun(-l,l,16.226,23.405,top,7,28,0xc8c1af,344)
 graniteRun(-l,l,23.405,23.712,top,1,15,0x99958c)
 graniteRun(-l,l,23.712,24.616,top,1,28,0xbbbab0)
 graniteRun(-l,l,24.616,24.978,top,1,19,0x8e908a)
 graniteRun(-6.28,6.28,13.642,16.226,(x,z)=>lerp(.052,top(x,16.226),(z-13.642)/2.584),3,7,0xbeb8aa)
 // Trees at the road ends of the wings. Leave out the stones in the
 // tree openings instead of raising the trunks to cover the paving.
 for(let s of duo){
  function pave(a,b,c,d,rows,cols,col){
   graniteRun(s>0?a:-b,s>0?b:-a,c,d,top,rows,cols,col,round(a*7+c*239))
  }
  groundKeep(s*34.108,27.903,15.061,6.916)
  pave(34.984,39.016,30.04,30.886,1,2,0xbdbdb4)
  for(let n=0;n<9;n++){
   const a=16.226+n*1.629,b=a+1.629
   for(let [l0,r0] of n<6?[[l,edge]]:[[l,34.984],[39.016,edge]]){
    let c=n===0||n===8?0xb2b3ac:0xc7c6bc
    pave(l0,r0,a,b-.172,1,max(1,round((r0-l0)/2.16)),c)
    pave(l0,r0,b-.172,b,1,max(1,round((r0-l0)/4.94)),0x686b65)
   }
  }
  // A low granite collar enclosing the actual tree root ball.
  const x=s*37,z=28
  B(x,z,-.025,4.086,4.067,.191,0x674f3a,105)
  for(let r of duo){
   for(let j=-1;j<=1;j++){
    B(x+r*1.824,z+j*1.321,.143,.393,1.3,.209,tint(0xc5c4ba,.972+.023*j),107)
    B(x+j*1.083,z+r*1.814,.143,1.069,.417,.211,tint(0xc5c4ba,1.013+.021*j),107)
   }
  }
  for(let j=0;j<49;j++){
   let a=j*2.399,r=.56+.94*sqrt((j+.26)/49)
   const u=x+sin(a)*r,v=z+cos(a)*r,m=landNoise(s,j,8)
   B(u,v,.134,.18+.228*m,.201+.187*m,.119+.172*m,tint(0x537032,.862+.384*m),104,0,a)
  }
  // Narrow return at the end of the stripes, next to the lawn.
  for(let j=0;j<3;j++){
   B(s*(27.756+j*2.832),30.898,-.01,2.816,.193,.173,0x9e998b,107)
  }
  for(let j=0;j<4;j++){
   B(s*26.253,25.694+j*1.49,-.019,.172,1.474,.218,0x999588,107)
  }
 }
 // The grass meets a narrow inset channel along the south rim.
 for(let j=0;j<30;j++){
  let x=-l+(j+.5)*l/15
  B(x,25.056,-.018,2*l/30-.019,.205,.138,tint(0x878880,.948+.084*landNoise(j,88)),107)
 }
}


function lawnSeat(x,z,a){
 at(x,z,a,()=>{
  // The feet are bolted to a paved bay. Timber slats, square head bolts
  // and a pair of dark side rails leave daylight below the seat.
  for(let s of duo){
   let u=s*1.384
   for(let v of duo){
    const b=v*.427
    B(u,b,.161,.273,.304,.102,0x555a53,6)
    B(u,b,.254,.15,.167,.646,0x454e4c,6)
   }
   B(u,0,.842,.188,1.252,.145,0x3d4947,6)
   B(u,-.58,.818,.151,.144,1.141,0x3f4843,6)
   B(u,.418,1.034,.13,.128,.31,0x475450,6)
   B(u,-.036,1.326,.178,1.087,.123,0x414b43,6)
  }
  B(0,-.412,.56,2.787,.166,.155,0x38433e,6)
  for(let j=0;j<6;j++){
   const v=-.443+j*.206
   B(0,v,.97,4.017,.182,.13,tint(0xa15f35,.966+.079*sin(j+2*x)),6)
   for(let s of duo)B(s*1.389,v,1.099,.055,.051,.012,0x946e4c,6)
  }
  for(let j=0;j<3;j++){
   const y=1.221+j*.263
   B(0,-.478,y,4.014,.115,.221,tint(0x995332,1+.061*cos(x*.66+j)),6)
   for(let s of duo)B(s*1.389,-.408,y+.076,.071,.045,.07,0x7c5c43,6)
  }
  soft(0,0,4.038,1.791,0,1.031)
 })
}

function grassCourtEdges(){
 for(let s of duo){
  // Six cross-aisles. The street edge is flush here. The first and last
  // course of each landing follow the slight rise to the trimmed lawn.
  for(let z of [48,100,136]){
   const level=(x,v)=>{
    const d=abs(x),cut=max(0,(d-39.378)/2.296)
    return .177-.113*min(1,cut)+.027*cos((v-z)*.477)
   }
   groundKeep(s*37.01,z,9.783,6.691)
   const x0=s===1?32.346:-41.674,x1=s===1?41.674:-32.346
   graniteRun(x0,x1,z-3.237,z+3.237,level,6,5,0xc8bba2,z)
   for(let r of duo)for(let j=0;j<6;j++){
    const x=s*(33.125+j*1.551)
    B(x,z+r*3.327,-.016,1.529,.183,level(x,z+r*3.215)+.058,0xaba594,107)
   }
  }
  for(let t of [34,60,90,113,143]){
   const x=s*39.287,z=t+3.85
   graniteRun(x-1.193,x+1.193,z-2.419,z+2.419,.194,4,2,0xb1ab98,t)
   for(let q of duo){
    B(s*40+q*.355,t,-.023,.126,.931,.318,0x606760,6)
    B(s*40,t+q*.399,-.023,.684,.134,.322,0x5c635e,6)
    B(s*40+q*.38,t+q*.426,.221,.087,.067,.109,0x777369,6)
   }
  }
  // Broken bands of clipped ground cover, with a darker skirt in the
  // shade. Keep the open centre and the gaps opposite the red buildings.
  for(let [a,b] of [[31.636,43.15],[52.991,95.21],[104.812,131.053],[140.942,146.164]]){
   const N=ceil((b-a)/.617)
   for(let k=0;k<N;k++){
    let t=a+(b-a)*(k+.5)/N
    for(let r of duo){
     let f=landNoise(k,a*3+s,17+r),u=landNoise(k,b*7+r,13+s)
     const h=.644+.412*f+.072*cos(.862*t),base=0x537a39
     B(33*s+(.712+.131*u)*r,t,.041,.441+.213*f,.612+.195*u,h,tint(base,.826+.363*u),64,.242,.049*sin(t))
     if(f>.26)B(33*s+r*.488,t+.149,h-.037,.672,.51,.138+.271*u,tint(0x729846,.844+.254*f),64,.25,.046)
    }
    if(k%2===0){
     const x=33*s+.329*cos(1.189*t)
     B(x,t,.816,.889,.57,.26+.292*landNoise(k,s,11),tint(0x72a14c,.948+.165*sin(k)),64,.217,.077)
    }
   }
  }
 }
}

// 天赐庄 · 环古城步道。沿原有外城河岸线放样，保留东吴廊、
// 临水亭以及引桥下的原台基。斜铺的两道边石在转弯处共用接缝。
function moatFlagstones(){
 const up=[0,1,0],left=-4.238,right=-.351
 const rows=[[left,-3.959,0xb6b3a9],[-3.959,-3.812,0x737a79],[-3.812,-.842,0x999b98],[-.842,-.698,0x757a79],[-.698,right,0xc0bcb1]]
 const spans=[[-644.9,-264.35],[-205.71,4.431],[14.036,67.922],[93.137,108.07]]
 let index=0
 for(let [from,to] of spans){
  const path=shoreLine(moatWest,from,to)
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i],len=hypot(u-x,v-z)
   const rot=atan2(z-v,u-x)
   groundKeep((x+u+left+right)*.5,(z+v)*.5,len+.04,right-left,rot)
   const n=max(1,round(len/1.376)),step=(v-z)/n
   function pt(t,b,dy=0){
    const slope=.036*max(0,1-((b+2.32)/1.946)**2)
    const h=min(1,.489+min(t-from,to-t)*.3)*(.113+slope+.012*sin(.134*t))
    return [lerp(x,u,(t-z)/(v-z))+b,h+dy,t]
   }
   for(let j=0;j<n;j++,index++){
    const t=z+step*j,e=t+step
    const ab=pt(t,left,-.031),ac=pt(e,left,-.031),bd=pt(e,right,-.031),bc=pt(t,right,-.031)
    landQuad(ab,ac,bd,bc,up,0x716f68,105)
    for(let [l,r,normal] of [[ab,ac,[-1,0,0]],[bd,bc,[1,0,0]]]){
     landQuad(r,l,[l[0],-.027,l[2]],[r[0],-.027,r[2]],normal,0x75736c,105)
    }
    const block=(a,b,col)=>{
     const color=tint(col,.935+.114*landNoise(index,round(a*13),51))
     const q=[pt(t+.014,a+.014),pt(e-.014,a+.014),pt(e-.014,b-.014),pt(t+.014,b-.014)]
     landQuad(...q,up,color,107)
     // Drop the upstream lip into the bedding. The joint is modelled,
     // so it still takes light at a grazing angle.
     landQuad(q[0],q[3],pt(t,b,-.037),pt(t,a,-.037),[0,.34,-.94],0x79776f,107)
    }
    for(let k=0;k<5;k++){
     const [a,b,color]=rows[k]
     if(k!==2)block(a,b,color)
     else{
      const joint=index%2?-2.856:-1.887
      block(a,joint,z<-417?0x909693:0xadada7)
      block(joint,b,z<-417?0x939894:0xa5a7a4)
     }
    }
   }
  }
 }
 // The trimmed planting on the car-park side follows the individual
 // stone beds and leaves both breaks in the row open.
 for(let z=-193;z<=-128;z+=3.12){
  if(abs(z+145)<4||abs(z+173)<4)continue
  for(let j=-3;j<=3;j++){
   const k=landNoise(j,round(z*7),53),v=z+.448*j
   for(let s of duo){
    const q=landNoise(round(z*93),j,s+3),x=139.698+s*(.319+.034*q)
    B(x,v,.209,.286+.114*k,.427+.123*q,.623+.391*k,tint(0x506e36,.961+.339*q),64,.273,q*.191)
    B(x-.133*s,v+.051,.636+.164*k,.434,.369,.244+.226*q,tint(0x729746,.82+.242*k),64,.224,q*.33)
   }
  }
 }
}

// 天赐庄东区。运动场的尺寸与 stadium 及 eastRaceMark 共用同一套坐标。
function eastLandform(){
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
 // 本段草坡直接给树穴、草叶和石边提供高程。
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
 function trackField(){
  first=g.i.length
  const X=.825,Z=125/136
  const field=(x,z)=>[555+X*x,-58+Z*z]
  // 南端以 75.261 秒的校方航拍为准，北端按校运会的俯拍单独布置。
  // 仅在跑道内弧与球门线之间更新原底图，使八道跑道的线和道号连续。
  const line=(p,w=.116,colour='#e1c0ac')=>track(p.map(([x,z])=>field(x,z)),w,colour)
  const endAngle=Math.acos((34.16-28)/29.236)
  for(let s of duo){
   const arc=span(78,t=>{
    const a=lerp(-endAngle,endAngle,t)
    return field(29.236*sin(a),s*(28+29.236*cos(a)))
   })
   fill(arc,s<0?'#ad4c45':'#a84c46')
  }
  for(let s of duo){
   for(let y of [35.256,37.036,38.719])
    line([[s*1.61,y],[s*26.086,y]],.113)
   line([[s*1.616,35.244],[s*1.616,56.584]])
   line([[s*3.666,36.941],[s*3.666,38.798]])
   line([[s*22.087,35.227],[s*22.087,38.74]],.162)
   line([[s*1.592,41.892],[s*1.592,42.324]],.223)
   const wing=[[3.373,41.176],[11.651,41.252],[20.174,41.726],[20.251,42.034],
    [14.322,47.303],[7.142,52.41],[6.77,52.417],[4.451,47.481],[3.373,41.176]]
   const broad=wing.map(([x,z])=>field(x*s,z))
   const [mx,mz]=field(10.832*s,44.957)
   fill(broad,'#7faf43')
   // 两块扇形草地略高于红色助跑区，沿三条折边留低矮的草皮切面。
   const rows=broad.map(([x,z],j)=>[[x,.018,z],[x,.062,z],
    [lerp(mx,x,.916),.095+.017*cos(j*PI),lerp(mz,z,.916)],
    [lerp(mx,x,.449),.152+.022*cos(j*PI),lerp(mz,z,.449)],[mx,.178,mz]])
   surface(rows.map(a=>a.slice(1)))
   for(let j=1;j<broad.length;j++){
    const [x,z]=broad[j-1],[u,v]=broad[j]
    B((x+u)/2,(z+v)/2,.015,hypot(x-u,z-v)+.009,.055,.059,0x718d3b,104,0,atan2(z-v,u-x))
   }
  }
  // 北半圆照片中为连续红色面，两道白线落在蓝垫以西，蓝垫在小球门后方。
  for(let x of [-12.517,-9.464])line([[x,-34.637],[x,-53.146]],.124)
  line([[-12.52,-52.718],[-9.464,-52.718]],.104)
  const [mx,mz]=field(.859,-38.642)
  B(mx,mz,.024,5.438,2.364,.169,0x325476,6)
  B(mx,mz,.186,5.489,2.407,.257,0x488dbd,6)
  for(let j=-1;j<=1;j++)B(mx+j*1.823,mz,.432,1.81,2.392,.084,j?0x569dc5:0x5198c1,6)
  for(let x of [-2.554,-.88,.88,2.554])B(mx+x,mz,.153,.059,2.439,.289,0x8cc4d7,6)
  // 先铺直段，再接两弯。归一化的长轴、短轴分别与八条原有跑道线相切。
  const arcs=[]
  for(let s of duo){
   arcs.push(span(38,t=>{
    const a=(2*t-1)*H
    return r=>field(r*sin(a),s*(28+r*cos(a)))
   }))
   arcs.push(span(24,t=>r=>field(s*r,(t*2-1)*28)))
  }
  groundKeep(555,-58,68.32,53.443)
  for(let sign of duo)for(let i=0;i<6;i++){
   const r=i*6.754
   groundKeep(555,-58+sign*(28+r+3.377)*Z,2*X*sqrt(40.72**2-r*r)+.57,7.04)
  }
  const atRadius=(path,r,y)=>path.map(fn=>{
   const [x,z]=fn(r)
   return [x,typeof y==='number'?y:y(x,z,r),z]
  })
  const grass=(x,z,r)=>{
   const goal=up(abs(z+58),24.907,31.108)
   const runoff=.142*max(0,1-(r/28.5)**2)*max(0,1-((z+58)/29)**2)
   return .108+runoff-.073*goal
  }
  for(let path of arcs){
   // 中央草皮向四边散水，禁区末端在门柱旁收平。
   surface([0,7.23,15.58,21.88,26.439,28.113].map(r=>atRadius(path,r,grass)).concat([
    atRadius(path,28.58,.097),atRadius(path,28.657,.064)]))
   // 春季运动会近照能看到内道边线与草皮间的一排断续排水孔。
   // 两片红色肩板之间保留低槽，短盖板间隔覆盖，能从侧面看到槽深。
   const inner=atRadius(path,28.657,.064),a=atRadius(path,28.884,.069)
   const b=atRadius(path,28.905,.023),c=atRadius(path,29.033,.023)
   const d=atRadius(path,29.055,.069),outer=atRadius(path,29.237,.057)
   surface([inner,a,b],6,0xb7594d)
   surface([b,c],6,0x613b34)
   surface([c,d,outer],6,0xb7574d)
   const mid=atRadius(path,28.967,.069)
   for(let j=1;j<mid.length;j++){
    const [x,,z]=mid[j-1],[u,,v]=mid[j],l=hypot(u-x,v-z)
    B((x+u)*.5,(z+v)*.5,.018,l*.484,.202,.053,j%3?0xb25045:0xb4574c,6,0,atan2(z-v,u-x))
   }
   // 保持 k20，线宽、道次、起跑号及雨雪响应沿用原着色器。
   const west=path===arcs[1]
   const bevel=(r,y,u,b)=>atRadius(path,r,y).map(([x,h,z])=>{
    const t=west?up(abs(z+58),23.616,28*Z):1
    return [lerp(u,x,t),lerp(b,h,t),z]
   })
   surface([outer,atRadius(path,32.371,.084),atRadius(path,36.18,.109),
    bevel(39.21,.127,522.652,.038),bevel(40.08,.081,522.617,.029),bevel(40.677,.014,522.58,.014)])
  }
  // 看台与西侧直道之间的两个落地区与原底图的浅沙色范围一致。
  for(let s of duo){
   const z=-58+s*18.906,x=521.822
   groundKeep(x,z,1.84,7.797)
   // 直段最外缘另有田径场的绿条，这里只占去看台下的窄缝。
   for(let k of duo){
    B(x+k*.714,z,.003,.079,7.365,.098,0xa14a40,6)
    B(x,z+k*3.62,.004,1.372,.069,.089,0xae5646,6)
   }
   surface(span(12,(t,j)=>[-.677,-.37,0,.37,.677].map(u=>
    [x+u,.036+.025*(1-abs(u))+.016*sin(u*13+j*2.814),z+(t-.5)*7.159])),earth,0xc5a26c)
  }
 }
 function pondPark(){
  first=g.i.length
  // 旧石台从 x531.385 起，顶高 .261。步道末端分两级上台，树池在草坡内。
  groundKeep(522.874,89.819,17.736,31.542)
  const rows=[514.315,514.871,515.118,516.844,518.617,520.353,522.122,523.819,525.628,527.232,528.878,530.068,530.814,531.357]
  for(let j=1;j<rows.length;j++){
   const x=(rows[j-1]+rows[j])*.5,L=rows[j]-rows[j-1]
   const h=j===1?.028:j<11?.083:j===11?.126:j===12?.174:.218
   for(let i=-1;i<=1;i++)B(x,90.716+i*.912,.001,L-.017,.895,h-.011*abs(i),(j+i)%4?0xd7ccb3:0xc8bca6,6)
   for(let u of duo)B(x,90.716+u*1.479,.003,L-.017,.209,h+.042,0xb1a388,6)
  }
  // 分左右两边铺草，东侧保留原有的斜穿小径。坡顶只在树下，临路两端逐渐放低。
  for(let s of duo){
   const low=s<0?74.418:92.477,high=s<0?88.932:104.178
   const zs=s<0?[low,75.156,76.271,77.486,78.572,79.315,80.118,81.312,82.456,83.783,85.29,86.789,88.123,high]:
    [low,93.267,94.42,95.65,96.821,97.813,98.669,99.73,100.976,102.125,103.203,high]
   surface(zs.map(z=>{
    const left=514.702,right=s<0?525.02+2.16*up(86.724-z,0,12.42):525.067
    return [0,.05,.114,.226,.311,.423,.521,.629,.731,.817,.91,.959,1].map(t=>{
     const x=lerp(left,right,t),d=min(x-left,right-x,z-low,high-z)
     const wear=.081*sin(.815*x+.436*z)+.077*sin(1.29*z-.15*x)+.039*sin(1.734*x)
     const crown=.296+.401*sin(PI*t)**2+.075*cos(.571*z)
     return [x,.014+up(d,0,2.458)*(crown+wear),z]
    })
   }))
   // 道路旁一线压石有开口，树下的泥土向外散开，落到草面以下。
   for(let j=0;j<7;j++){
    const length=(high-low)/7,z=low+(j+.5)*length
    if(j===1||j===5)continue
    B(514.682,z,.003,.234,length-.038,.137+.015*cos(z),0xc1b399,6)
   }
   for(let [x,z] of busy)if(x>516&&x<523.979&&z>low&&z<high){
    collar(x,z,1.335,.885)
    for(let j of [1,3,4,6])tuft(x+1.175*cos(j),z+1.232*sin(j),.515+.224*abs(cos(j+x)),j)
   }
   for(let j=0;j<7;j++)tuft(515.252+.385*sin(j*1.716),(low+.947)+(high-low-2.103)*j/6,.468+.147*sin(j+1),j)
   const near=s<0?74.79:92.688,far=s<0?88.89:100.918
   surface(span(14,t=>{
    const z=lerp(near,far,t),x=s<0?526.867+2.123*up(86.854-z,0,12.423):526.756
    return [[-1.479,.014],[-1.312,.089],[-1.172,.09],[-.995,.064],[.06,.129],[1.136,.064],[1.278,.088],[1.473,.014]].map(([v,h])=>[x+v,.014+(h-.014)*up(min(t,1-t),0,.079),z])
   }))
  }
  // 亭子东侧的三道弧阶已建好。用内缘形状围合半圆草坪，保留石阶踏面。
  groundKeep(561.642,74.167,8.179,1.571)
  const fan=span(22,t=>{
   const a=(2*t-1)*H
   return [0,.173,.486,.768,1].map(q=>{
    const x=561.642+3.984*sin(a),z=73.506+.991*q*cos(a)
    return [x,.056+(.211*q+.105*sin(q*PI))*cos(a)**2,z]
   })
  })
  surface(fan,20,0xffffff,(x,z)=>[519.581+x-561.642,81+z-73.506])
  for(let [x,z,w] of [[559.507,73.918,.338],[559.862,74.124,.276],[560.274,73.873,.223],
    [562.917,74.293,.25],[563.881,73.809,.164]])tuft(x,z,w,x*1.272)
  // 两条平缓草土坡在长凳前收低，临水一侧接到已有的石块和球形灌木。
  for(let [a,b] of [[544.888,554.679],[568.818,577.937]]){
   groundKeep((a+b)/2,74.637,b-a+.178,2.303)
   surface(span(11,t=>{
    const x=lerp(a,b,t)
    return [0,.162,.435,.756,1].map(q=>[x,.016+(.261+.071*cos(x*.873))*sin(PI*q)*up(min(t,1-t),0,.167),73.602+q*2.015])
   }),20,0xffffff,(x,z)=>[518.36+x-(a+b)*.5,79.103+z-73.602])
   for(let j=1;j<7;j++)tuft(lerp(a,b,j/7),74.637+.403*cos(j*3.07),.374+.122*sin(j),j)
  }
 }
 function avenue(){
  first=g.i.length
  // 用旧有的铺装十字缝定位凌云楼门前石板。最低一阶为 .13，平台在阶下落低。
  groundKeep(586.235,38,11.364,25.192)
  const slabX=[580.711,581.126,584.603,588.08,591.557,591.825]
  const slabZ=[25.651,27.521,31.014,34.507,38,41.493,44.986,48.479,50.349]
  function apronY(x,z){
   return .018+(.146-.067*abs(z-38)/12.349)*up(min(x-580.675,591.862-x,12.381-abs(z-38)),0,2.244)
  }
  surface(slabX.map(x=>slabZ.map(z=>[x,apronY(x,z),z])))
  // 石缝端头导向路口，贴着地面缓落，不越过楼阶和路侧树池。
  for(let x of [581.126,591.557]){
   for(let j=1;j<slabZ.length;j++){
    const z=slabZ[j],q=slabZ[j-1]
    B(x,(z+q)/2,.004,.22,z-q-.023,apronY(x,.5*(z+q))+.029,0xc2b298,6)
   }
  }
  // 广场北、南两条单车道。过水浅槽在离石缘稍远处探出，路拱在交叉口前收平。
  for(let [a,b] of [[606.722,663.742],[673.32,739.295]])for(let s of duo){
   const z=s>0?49.645:26.43,r=s>0?2.385:2.326
   const n=round((b-a)/2.24),d=(b-a)/n
   groundKeep((a+b)*.5,z,b-a+.156,2*r+1.392)
   const rows=span(n,(t,j)=>{
    const x=lerp(a,b,t),rise=up(min(x-a,b-x),0,3.737)
    const ridge=.132+.019*cos(x*.19)
    return [[-r,.014],[-r+.26,.017],[-r+.466,.043],[-1.054,.093],[0,ridge],[1.265,.089],[r-.297,.031],[r-.138,.016],[r,.023]]
     .map(([v,h])=>[x,.014+(h-.014)*rise,z+v])
   })
   surface(rows)
   for(let side of duo){
    const inside=side!==s
    for(let j=0;j<n;j++){
     const x=a+(j+.5)*d,turn=(!inside&&((s<0&&abs(x-639.33)<2.94)||(s>0&&abs(x-686)<3.16)))
     const gap=inside&&(abs(x-706)<2.943||abs(x-650.27)<4.159)
     if(turn)continue
     const lip=gap?.057:.198,step=gap?.06:.149
     B(x,z+side*(r+.179),.001,d-.027,.343,lip,j%4?0xbbb5ab:0xafa99c,6)
     B(x,z+side*(r+.459),.001,d-.014,.203,step,0xc9bdab,6)
     if(inside&&!gap&&(j===3||j===n-4||j===round(n*.5))){
      B(x,z+side*(r-.202),.011,.763,.323,.04,0x66625a,6)
      for(let k=-2;k<=2;k++)B(x+.14*k,z+side*(r-.202),.049,.057,.31,.033,0x999387,6)
     }
    }
   }
  }
  // 方亭至长池的两条步行窄带，其内沿贴住池壁，外缘止于原有的石座。
  for(let s of duo){
   const z=38+s*3.117
   groundKeep(628.867,z,24.635,1.853)
   const n=16,d=24.332/n
   for(let j=0;j<n;j++){
    const x=616.576+(j+.5)*d,h=.037+.065*up(min(j,n-1-j),0,2)
    B(x,z,.003,d-.018,1.443,h,j%4?0xded5c4:0xd4cbba,6)
    for(let q of duo)B(x,z+.795*q,.002,d-.023,.118,h+.017,0xb3a48d,6)
   }
   // 五级浅阶终点原本紧邻平坦车道。补齐平台、侧翼及低矮石挡，留出中间的落脚处。
   const end=38+s*8.773,edge=s>0?47.221:28.819
   const reach=abs(edge-end)
   for(let k=-3;k<=3;k++){
    const x=650.27+k*1.122
    B(x,end+s*reach*.249,.002,1.107,reach*.509,.263,k%3?0xcdbda7:0xd8ccb6,6)
    B(x,end+s*reach*.756,.002,1.11,reach*.519,.139,0xb1a691,6)
   }
   groundKeep(650.27,(end+edge)*.5,8.011,reach+.214)
  }
  // 东门侧的两排花坛之间留完整的南北通廊，不盖住原有花坛、挡墙和绿篱。
  groundKeep(706.278,38,66.238,15.934)
  const xs=[673.328,674.067,675.48,678.019,683.055,690.664,695.947,698.858,702.816,704.144,706.011,707.897,709.143,714.112,718.267,723.98,730.995,736.49,738.564,739.228]
  const zs=[30.151,30.624,31.986,33.674,35.893,36.753,38,39.247,40.107,42.326,44.014,45.376,45.849]
  surface(xs.map(x=>zs.map(z=>{
   const fall=up(min(x-673.328,739.228-x,z-30.151,45.849-z),0,2.823)
   const hill=.131+.072*cos((z-38)*.559)+.037*cos(.137*x)
   return [x,.013+fall*hill,z]
  })))
  for(let s of duo){
   for(let [a,b] of [[674.351,702.512],[709.496,737.843]]){
    const z=38+s*1.749,n=13,l=(b-a)/n
    for(let j=0;j<n;j++){
     const x=a+(j+.5)*l,h=height(x,z)
     B(x,z,.006,l-.017,.185,h+.048,j%2?0xb0a592:0xb8aa95,6)
    }
   }
  }
 }
 function gardenBeds(){
  // 沿东门入口两翼错开栽种。较低的一圈揉进原有绿篱，中部留出土面和树干。
  for(let s of duo)for(let [u,x] of [686.218,725.632].entries()){
   const z=38+6.133*s,mid=x+(u?-.666:.578)+s*.435
   for(let j=0;j<10;j++){
    const a=x-9.564+j*2.127,t=.841*a+1.543*j+s
    const bare=abs(cos(t*.837))>.948
    for(let k of duo){
     const dx=.866*sin(t+k*2.193),dz=k*(.721+.174*cos(t*.894+k))
     const m=bare?.563:1.04+.36*cos(t*.689+k)
     const r=.73+.266*cos(t*.413+k)
     const russet=sin(t*.764+k)>.527
     const green=russet?0x704636:j%2?0x496338:0x506834
     const top=russet?0x974f3d:j%2?0x71853e:0x647f44
     const h=(bare?.239:.413)+.164*sin(t*2.55+k)
     const cx=a+.474*dx,cz=z+dz
     B(cx,cz,.192,m*1.374,r*1.118,h+.167,green,2,0,.189*sin(t))
     B(cx+.139*cos(t),cz+.076*sin(t*1.4),.302+h*.52,m*1.143,r*.939,h*.72+.092,top,2,0,.177*cos(t))
     if(!bare&&cos(t-k)<.415){
      B(cx+.293*cos(t),cz-.188*sin(t),.334+h*.959,m*.653,r*.681,.155,russet?0xa55a46:0x769144,2,0,.31*sin(t))
     }
    }
   }
   // 石砌花坛上的细叶绿篱分段高低不同，入口收成圆墩，中间穿插翻出的新叶。
   for(let j=0;j<14;j++){
    const a=mid-8.163+j*1.257,t=.927*j+mid*.884+s*.177
    const center=38+2.97*s+.109*cos(t*3)
    const w=1.261+.239*cos(t*1.679),d=1.182+.278*sin(t*2.119)
    const h=.063+.214*(.5+.5*cos(t*1.169))+(j===0||j===13?.167:0)
    B(a,center,.843,w,d,.193+h,cos(t)>.239?0x527339:0x5d7c39,2,0,.086*sin(t))
    B(a+.114*sin(t*2.057),center+.123*cos(t),.993+h,w*.796,d*.731,.134,j%3?0x6f8c3c:0x819749,2,0,.137*cos(t*3))
    if(sin(t)>.053){
     const q=center-.577*s
     B(a-.084,q,.446,w*.827,.347,.532+h*.737,0x567133,2,0,.152*cos(t))
     B(a-.157,q+.074*s,.981+h*.573,w*.648,.392,.117,0x748d3f,2,0,.102*sin(t))
    }
    if(cos(t*2.473)>.171)B(a+.339,center+.316*s,1.038+h,.411,.411,.199,0x93ad4d,38,0,.216*sin(t*2))
   }
  }
 }
 gardenBeds()
 trackField()
 pondPark()
 avenue()
}

// 天赐庄北区。沿用原有道路中线和树位，地面高程按老全景的相对关系估绘。
function northLandform(){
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
 function roots(x,z,grade,r,limit=9,south=9){
  const y=grade(x,z)
  soft(x,z,r*1.532,r*1.371,0,.874)
  const t=x*12.765+z*2.134,n=9,ps=[],qs=[],c=tint(earth,.969+.105*cos(t))
  for(let j=0;j<n;j++){
   const a=t+TAU*j/n,l=r*(1+.12*sin(j*15.784+t)),dx=min(limit,l*cos(a)),dz=min(south,l*.889*sin(a))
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
   const a=t+i*2.462,u=x+min(limit*.889,r*.795*cos(a)),v=z+min(south*.843,r*.711*sin(a))
   B(u,v,grade(u,v)-.033,.184,.123,.147+.02*sin(a),i===0?0x866743:0xab895d,6,0,a*.575)
  }
 }
 // 麦冬、莎草顺坡分蘖。叶鞘低，短长叶各自向外伸，冬季收去。
 function liriope(x,z,grade,size){
  const p=x*3.463+z*1.919,h=grade(x,z),r=.063*size
  for(let j=0;j<4;j++){
   const a=p+j*2.39996,dx=cos(a),dz=sin(a),q=.62+.38*sin(p+j*1.66)
   const top=size*(.082+.188*q),v=j&1?0x628340:0x51753a
   B(x+r*dx,z+r*dz,h-.152,.13*size,.119*size,.152+top,v,38,0,-a)
   B(x+2.307*r*dx,z+2.307*r*dz,h+top*.7,.125*size,.083*size,top*.647,j===0?0x9baf58:0x7f9f49,38,0,-a)
  }
 }
 // 工科楼矮篱与铜像方篱保留原来的深色基体，外围是修剪后高低错开的枝叶。
 function hedgeTrim(x,z,w,d,h,a,key){
  const c=[0x58783b,0x6c8b41,0x5e8938,0x7a9842,0x68863c]
  const count=ceil(w/(d>.8?.481:.382)),l=w/count
  at(x,z,a,()=>{
   for(let j=0;j<count;j++){
    const u=(j+.5)*l-w*.5,t=j*2.335+key*1.994
    for(let s of duo){
     const v=s*d*(.223+.064*cos(t*1.816+s)),p=.108+.093*sin(t*.711+s)
     B(u,v,h-.182,l*(.998+.144*cos(t+s)),d*(.515+.11*sin(t+s)),.223+p,c[(j+key+s+5)%5],2)
     const y=h*(.259+.13*sin(t*2.413+s)),top=h*(.996+.109*sin(t*.94+s))
     B(u+.036*sin(t),s*d*.493,y,l*(.927+.146*cos(t+s)),d*.168,top-y,c[(j+key+8)%5],2)
    }
    B(u+.025,d*.144*sin(t),h-.06,l*.753,d*.497,.263+.085*sin(t),tint(0x8ca94e,.893+.135*cos(t*1.731)),2)
    if((j+key)%3===1){
     B(u-.011,d*.47,h-.129,l*.546,d*.237,.211+.116*sin(t*1.32),0x8aaa48,38)
    }
   }
   for(let s of duo)B(s*(w*.5-.045),0,h*.148,.139,d*.88,h*.806,0x567039,2)
  })
 }
 function hedgeDetails(){
  for(let j=0;j<4;j++)hedgeTrim(490.22+j*6.03,-775.362,5.813,1.106,.677,0,j)
  at(469.038,-741.615,-1.981,()=>{
   for(let s of duo){
    hedgeTrim(0,s*1.924,4.369,.525,.571,0,3+s)
    hedgeTrim(s*1.924,0,3.425,.534,.569,H,1+s)
   }
  })
 }
 // 水泥路两端接到老路口，两侧比中心低。黄线沿排水沟内侧走，井盖和接缝各有下沉的槽。
 function engineering(){
  groundKeep(477.676,-780.076,72.738,31.728)
  groundKeep(438.113,-785.846,6.471,21.685)
  groundKeep(418.411,-781.498,32.982,29.418)
  const z0=-772.327,a=441.359,b=514.023
  const xs=[a,a+.844,a+2.174,...seq(a+3.519,b-3.519,18),b-2.174,b-.844,b]
  const zs=[-2.292,-2.089,-1.906,-1.604,-.729,0,.729,1.604,1.906,2.089,2.292]
  const lane=panel(xs,zs.map(v=>v+z0),(x,z)=>{
   const t=smooth(min(x-a,b-x)/3.519)
   const d=abs(z-z0)
   return .028+t*(.029+.064*(1-(d/2.287)**2)-.024*smooth((d-1.952)/.218))
  })
  rect((a+b)*.5,z0,b-a,4.506,'#b3aba4')
  // 沿路的水泥板磨损不一，保留车行面中央的细接缝。
  for(let j=0;j<20;j++){
   const q=(b-a)/20,x=a+q*(j+.5)
   for(let s of duo){
    rect(x,z0+1.074*s,q-.082,2.038,j%3===0?'#807c7939':s===1?'#c6c2b83f':'#a6a39c3d')
    if(j<19)rect(x+q*.5,z0+1.052*s,.066,2.116,'#665f56')
   }
  }
  rect((a+b)*.5,z0,b-a,.081,'#70685c')
  for(let s of duo){
   rect((a+b)*.5,z0+2.184*s,b-a,.196,'#8b8270')
   const center=z0+2.286*s
   rim(a+2.961,center,b-2.976,center,.218,.18,0xa9a59a,1.553)
   for(let x of [a+1.081,b-1.081]){
    B(x,center,-.009,.971,.164,.106,0xaca89a,6)
    B(x+(x<a+2?1:-1)*1.028,center,-.011,1.038,.17,.172,0xaca99a,6)
   }
  }
  for(let v of [-1.991,-1.713,1.938]){
   for(let j=0;j<16;j++){
    const w=(b-a-7.191)/16,x=a+3.592+w*(j+.5),z=z0+v,h=lane(x,z)
    B(x,z,h-.037,w-.075,.124,.049,tint(0xc4a056,.982+.057*sin(j*7.321+v)),6)
   }
  }
  for(let x of [453.256,474.627,497.714]){
   const z=z0+1.612
   grate(x,z,.093,H)
   for(let j=-1;j<=1;j++)rect(x+.429*j,z-.471,.237,.086,'#7164529c',.76*j)
  }
  // 草坪东、西两块绕开门岗、电动车棚和毛石，门厅中线保留原宽。
  const fx=[434.959,435.428,436.627,438.027,439.196,440.466,440.994]
  const fz=[-794.441,-793.231,-791.915,-787.818,-783.297,-780.357,-778.058,-776.361,-775.461]
  panel(fx,fz,(x,z)=>.032+smooth(min(z+794.441,-775.461-z)/3.086)*(.086+.033*(1-abs(x-438)/3.072)))
  for(let j=0;j<10;j++)rect(438,-793.978+j*1.984,5.926,.077,'#998f7d')
  for(let x of [436.619,439.283])rect(x,-785.172,.074,17.994,'#a99c88')
  rim(434.884,-794.512,434.884,-776.903,.191,.164,0xb7b3a8,1.956)
  rim(441.076,-794.527,441.076,-781.338,.196,.163,0xb7b3a8,1.956)
  const hill=(x,z,u,v,w,d)=>smooth(1-hypot((x-u)/w,(z-v)/d))
  const westXs=[402.114,403.496,406.539,410.956,414.087,417,418,420.727,423.743,427.1,430.381,432.781,434.812]
  const westZs=[-796.064,-795,-794.787,-793.411,-790.823,-787.356,-783.312,-779.916,-776.849,-775,-772.19,-769.287,-767.194]
  const west=panel(westXs,westZs,(x,z)=>{
   const e=min(x-402.114,434.812-x,z+796.064,-767.194-z)
   const h=.167+.487*hill(x,z,413.497,-783.142,12.321,11.143)+.322*hill(x,z,428.127,-777.529,9.548,12.157)
   const stone=smooth((hypot(x-430.39,z+794.67)-1.96)/1.94)
   return .041+stone*(.056+smooth(e/4.746)*(h+.061*cos(.379*x-.516*z)))
  })
  const eastXs=[441.174,442.741,444.917,447.821,449.441,451.384,455.23,460.83,466.972,472.713,478.197,482.965,487.29,491.484,495.35,497.72,500.717,505.27,508.326,511.5,512.637,513.938]
  const eastZs=[-795.918,-794.634,-793.759,-791.421,-788.519,-785.238,-784,-782.102,-780.299,-779.682,-778.269,-776.146,-775.617,-774.719]
  const east=panel(eastXs,eastZs,(x,z)=>{
   const e=min(x-441.174,513.938-x,z+795.918,-774.719-z,hypot(max(0,x-447.821),max(0,-780.299-z)))
   const f=smooth(e/4.529)
   const h=.194+.464*hill(x,z,460.953,-784.951,15.76,9.462)+.369*hill(x,z,490.18,-788.117,18.713,9.615)
   const edge=smooth((z+777.162)/1.927)
   return .061+.085*edge+f*(h+.062*sin(x*.352+z*.516))+.081*hill(x,z,497.72,-779.682,2.679,2.286)
  },(x,z)=>!(x<447.821&&(z> -780.299||z< -794.634)))
  rim(447.859,-774.835,487.175,-774.835,.197,.244,0xb1a794,1.722)
  rim(441.193,-780.283,447.742,-780.283,.157,.178,kerb,1.982)
  rim(447.712,-780.277,447.712,-774.779,.18,.172,kerb,1.809)
  for(let [x,z,r] of [[418,-775,1.27],[497.72,-779.682,1.194],[451.384,-793.759,1.158],[417,-795,.897],[511.5,-784,1.084]]){
   const grade=x<438?west:east
   roots(x,z,grade,r)
   for(let j=0;j<4;j++){
    const a=j*H+.029*cos(x+j),u=x+cos(a)*r*.842,v=z+sin(a)*r*.842
    B(u,v,grade(u,v)-.117,r*.284,r*.108,.283-.046*sin(a),0x6d5135,6,0,-a)
   }
   if(x===418||x===497.72){
    const w=x===418?.985:.795
    B(x,z,.448,w,w,1.167,0xe1ddc8,6)
   }
  }
  // 旧全景能看到草皮贴路一侧露出零星泥土。磨损分布落在坡面，砂砾实际嵌入泥土。
  for(let [x,z,s] of [[449.173,-776.258,1],[454.317,-775.869,1.637],[462.593,-775.756,.91],
       [476.342,-775.617,1.281],[496.14,-778.732,1.3],[509.127,-791.842,1.03],[432.771,-778.553,1.079]]){
   const grade=x<438?west:east
   for(let j=0;j<22;j++){
    const a=j*2.39996,r=sqrt((j+.5)/22)
    const u=x+s*1.163*cos(a)*r,v=z+.395*s*r*sin(a)
    rect(u,v,(.567+.284*cos(a*7))*s,.279+.145*cos(x+j),j%3?'#a16d499b':'#b3986aab',a*.237)
    if(j%5===0)B(u,v,grade(u,v)-.043,.176,.156,.102+.027*cos(a),0x957149,6,0,a)
    if(j===7||j===17)liriope(u,v,grade,.56)
   }
  }
  // 路另一侧是郑辟疆像北面的窄种植带。五株棕榈和旧双球灯均在原位置。
  const palms=[[463.46,-767.651],[474.61,-767.294],[486.92,-767.651],[497.36,-767.294],[506.32,-767.651]]
  const lower=panel([441.667,443.316,446.631,451.167,456.891,461.632,463.46,466.718,470.637,474.61,479.482,483.138,486.92,491.713,494.823,497.36,502.135,506.32,509.851,513.723],
    [-769.986,-769.588,-768.925,-767.651,-767.294,-766.471,-765.208,-764.457],
    (x,z)=>{
     const e=min(x-441.667,513.723-x,z+769.986,-764.457-z)
     const h=smooth(e/1.919)*(.259+.112*cos(.292*x+.085*z)+.043*sin(x*.257-z*.468))
     return .073+.084*smooth((-766.562-z)/2.813)+h*smooth((x-452.372)/12.654)
    })
  for(let [x,z] of palms){
   roots(x,z,lower,.835)
   for(let j=0;j<5;j++){
    const a=j*2.39996+x,u=x+1.019*cos(a),v=z+.856*sin(a)
    liriope(u,v,lower,.621+.214*sin(a*.682))
   }
  }
 }
 // 知行楼北。球场出口、北门、两座车棚、靠墙停车位均保留空隙。
 function artLane(){
  const z1=-753.614,z2=-751.041
  for(let [a,b] of [[301.678,321.473],[324.267,362.383],[375.392,386.314],[405.067,407.989],[421.341,433.612]]){
   const trees=busy.filter(([x,z])=>x>a&&x<b&&z>z1&&z<z2)
   const xs=[a,...seq(a+.541,b-.541,ceil((b-a)/2.276)),...trees.map(t=>t[0]),b].sort((x,y)=>x-y)
   groundKeep((a+b)/2,(z1+z2)/2,b-a+.193,z2-z1+.172)
   // 几处裸土沿老树群断续露出，保留空隙中草皮的色调。
   rect((a+b)*.5,(z1+z2)*.5,b-a,z2-z1,'#889f58')
   const grade=panel(xs,[z1,-753.116,-752.606,-752.148,-751.528,z2],(x,z)=>{
    const edge=smooth(min(x-a,b-x,z-z1,z2-z)/.929)
    return .143+edge*(.139+.064*cos(x*.693+z*.594)+.031*sin(.516*x+z*1.869))
   })
   for(let z of [z1,z2])rim(a,z,b,z,.186,.147,0xaea899,1.637)
   for(let x of [a,b])rim(x,z1,x,z2,.184,.152,0xb6b1a6,1.432)
   for(let [x,z] of trees){
    const r=.757+.092*sin(x*.469)
    rect(x,z,r*2.314,1.139,'#8c724f93',0,.457)
    roots(x,z,grade,r,9,z2-z-.092)
    const k=sin(x*1.071)
    for(let j=0;j<3;j++){
     const u=x+(.599+.303*cos(x*j+1))*cos(x+j*2.198),v=z+.321*sin(x+j*2.124)
     liriope(u,v,grade,.713+.126*k)
    }
    // 植株近路一侧的土脊和裸根，沿北面的石边收住。
    for(let s of duo){
     const u=x+s*.364,v=z-.183*s
     B(u,v,grade(u,v)-.076,.459,.177,.24,0x70533b,6,0,.496)
    }
   }
   for(let j=0;j<floor((b-a)/3.217);j++){
    const x=a+1.248+3.17*j,z=-753.091+.18*sin(x*.947)
    liriope(x,z,grade,.679+.193*cos(.566*x))
    rect(x,z,.76,.314,'#61774171',.215*sin(x))
   }
  }
 }
 // 从溢文桥往北。西侧保留郑辟疆像及周围绿篱，东侧是灌丛和向水面低垂的柳树。
 function quay(){
  const bend=z=>max(0,z+725)*9/44
  function shoulder(side,z0,z1,outer,n){
   const zs=[z0,z0+.646,...seq(z0+1.922,z1-1.922,n),z1-.646,z1]
   if(z0< -725&&z1> -725)zs.push(-725)
   if(side<0)zs.push(-743.265,-742.613,-741.662,-740.731,-740.231)
   zs.sort((a,b)=>a-b)
   const x0=481+8.178*side
   const edge=z=>x0+bend(z)
   const px=(t,z)=>lerp(edge(z),outer+(side<0?.091+.128*cos(z*.933)+.095*sin(z*1.418):0),t)
   const ys=[0,.081,.216,.409,.592,.781,.925,1]
   const bank=surface(zs.map(z=>ys.map(t=>{
    const x=px(t,z),w=abs(x-edge(z))
    const lip=.269*smooth((1.331-w)/1.177)
    let h=.168+lip+.46*smooth(min(w,abs(x-outer))/2.438)*(.745+.284*cos(x*.421+z*.539))
    if(side<0)h*=1-.911*smooth((4.431-hypot(x-469.038,z+741.615))/2.914)
    const y=.016+smooth(min(z-z0,z1-z)/1.867)*smooth(abs(x-px(1,z))/1.123)*h
    return [x,y,z]
   })))
   const mid=(z0+z1)*.5
   groundKeep((edge(mid)+outer)*.5,mid,abs(edge(mid)-outer)+1.461,z1-z0+.128)
   // 石后是宽窄不一的苔面。沿岸不设整齐的植株队列，留几段空石面可见。
   const marks=seq(z0,z1,ceil((z1-z0)/.581))
   const border=marks.map(z=>[edge(z)-side*.184,z])
   for(let j of [1,0]){
    const line=marks.map(z=>[edge(z)+side*((j?.997:.491)+.186*cos(z*1.911+side)+.215*cos(z*.711+j)),z])
    fill([...border,...line.reverse()],j?'#829d50':'#698948')
   }
   const clumps=side<0?[[-749.164,.94],[-745.089,.536],[-738.297,.651],[-731.647,1.413],[-724.831,.617]]:
      z0< -720?[[-749.035,1.527],[-741.412,1.273],[-736.608,.892],[-730.417,.511],[-725.652,.989]]:
                [[-709.722,.893],[-707.178,.461],[-703.094,1.157]]
   for(let [v,r] of clumps){
    const n=round(4+r*4)
    for(let j=0;j<n;j++){
     const t=v*7.719+j*2.39996,z=v+r*sin(t)*sqrt((j+.4)/n),s=.67+.251*cos(t*.736)
     const d=.921+.443*cos(t)*r+.376*sin(v)
     const x=edge(z)+side*max(.364,d)
     if(j===0)soft(x,z,.777,.96*r,0,.521)
     liriope(x,z,bank,s*(.92+.44*r))
    }
   }
   if(side===1&&z0< -720){
    for(let [x,z] of [[499,-744.5],[494.5,-737],[497,-726],[492,-727.5]])roots(x,z,bank,1.048)
   }else if(side===1){
    roots(495.802,-710.239,bank,1.176)
   }else{
    for(let [x,z] of [[469.958,-747.374],[469.446,-736.104]])roots(x,z,bank,.94)
    // 铭牌前一小段铺地下降到基座以下，河面一侧留给旧矮篱。
    rect(466.229,-741.763,1.336,1.961,'#bfb29c',0,.294)
    for(let j=0;j<3;j++)for(let k=0;k<3;k++){
     B(465.687+.541*j,-742.328+.613*k,-.011,.519,.586,.071+.016*j,j===1?0xbab7a9:0xbebdb0,6)
    }
    for(let [u,v] of [[466.653,-743.137],[466.792,-743.394],[466.523,-744.316],
                      [466.547,-740.232],[466.718,-740.055],[466.331,-739.671],[467.038,-735.788]]){
     liriope(u,v,bank,.589+.137*cos(u*4))
    }
   }
   const cuts=z0< -725&&z1> -725?[z0,-725,z1]:[z0,z1]
   for(let j=1;j<cuts.length;j++){
    const a=cuts[j-1],b=cuts[j]
    const x=edge(a)-side*.087,u=edge(b)-side*.087
    stroke(x,a,u,b,-.016,.525,.209,0x686755,6)
    stroke(x,a,u,b,.181,.418,.246,0x94856e,6)
    rim(x,a,u,b,.486,.507,0xaca48d,1.686,.41)
    // 砌石间是深色常绿藤和零星亮叶，最低处止于水面。
    const gaps=side<0?[[-750.297,.764],[-747.311,1.39],[-740.562,1.591],[-734.886,.926],[-730.176,.799],[-723.772,1.14]]:
      z0< -720?[[-749.237,.783],[-745.112,1.422],[-738.916,1.724],[-732.541,.97],[-727.492,1.44],[-723.719,.886]]:
                [[-710.339,1.063],[-705.721,1.378],[-700.957,.617]]
    for(let [mid,r] of gaps){
     if(mid<a||mid>b)continue
     const n=ceil(r/.217)
     for(let k=-n;k<=n;k++){
      const z=mid+r*k/n,t=3.174*mid+k*2.247,d=.517+.372*(1-k*k/(n*n))
      const x=edge(z),w=.288+.079*cos(t),h=.164+.187*sin(t*.853)
      B(x-side*.135,z,.367,.58,w,.087+.273*d+.096*sin(t*.65),tint(0x608643,.892+.203*sin(t)),2)
      B(x-side*.337,z,.147+.053*cos(t),.246,.238,.433+.078*cos(t*.845),tint(0x466b32,.97+.23*sin(t)),2)
      B(x-side*.446,z-.014,.199+.164*sin(t*.833),.153,.167,.319+.124*sin(t),0x698d39,38)
      B(x-side*.197,z+.064,.421,.31,.154,.256+h*.434,0x7c9d42,38)
     }
    }
   }
  }
  shoulder(-1,-751.53,-721.948,465.987,12)
  shoulder(1,-751.483,-721.948,501.631,12)
  shoulder(1,-712.017,-699.867,499.913,6)
 }
 engineering()
 artLane()
 quay()
 hedgeDetails()
}

// 天赐庄本部北段。方塔食堂、文星阁与北门广场的室外高差。
function westLandform(){
 const grass=[0xffffff,20],topsoil=[0x887044,10],soil=[0x7c643f,10],edge=[0xabaa98,12],cap=[0xcac3ae,12]
 const fade=(t,w)=>ease(clamp(t/w,0,1))
 const foot=-.022
 // 输入每条横断面上的 [x,z,高程]。同一断面带相邻两段共用顶点，坡折两侧分别求法线。
 function loft(rows,materials){
  if(rows.length<2)return
  const f=facets
  for(let j=0;j+1<rows[0].length;j++){
   let [c,k]=materials[j]||grass
   let head=f.p.length/3,col=rgb(c)
   for(let i=0;i<rows.length;i++){
    const a=rows[i][j],b=rows[i][j+1]
    const dx=b[0]-a[0],dz=b[1]-a[1],dy=b[2]-a[2]
    for(let t of [j,j+1]){
     const p=rows[i][t],prev=rows[max(0,i-1)][t],next=rows[min(rows.length-1,i+1)][t]
     const rx=next[0]-prev[0],rz=next[1]-prev[1],ry=next[2]-prev[2]
     let u=ry*dz-rz*dy,v=rz*dx-rx*dz,w=rx*dy-ry*dx
     let m=(v<0?-1:1)/max(.000001,hypot(u,v,w))
     f.p.push(p[0],p[2],p[1])
     f.n.push(u*m,v*m,w*m)
     f.c.push(...col,k)
     f.code.push(part,k===20?site:0)
     f.uv.push((p[0]-current.cx)/current.texSize+.5,.5-(p[1]-current.cz)/current.texSize)
    }
    if(i){
     let z=head+2*(i-1),r=rows[i-1][j]
     if((a[1]-r[1])*dx>(a[0]-r[0])*dz)f.i.push(z,z+2,z+1,z+1,z+2,z+3)
     else f.i.push(z,z+1,z+2,z+1,z+3,z+2)
    }
   }
  }
 }
 const grit=[0x968971,12],limestone=[0xbfb6a4,12]
 // 入土草簇和错落的小叶尖。土坎在冬天仍可见。
 function sedge(x,z,y,h,k){
  for(let j=0;j<4;j++){
   const a=2.572*j+1.714*k,r=j?.171+.036*sin(k+j):0
   B(x+r*sin(a),z+r*cos(a),y-.229,.13+.057*sin(a),.135+.055*cos(a),
    .215+h*(j?.762+.202*sin(3.841*j+k):1.073),[0x729241,0x8ca546,0x618646,0x839251][j],38,0,a)
  }
 }
 // 剪篱保留原轮廓。梢头零星长出一小片新叶，侧边则是错开的深色短枝。
 function fringe(x,z,a,len,width,h,flower=false){
  const lower=flower?[0x586d2e,0x79963b,0x536d34]:[0x527338,0x698239,0x577933,0x69823d]
  const high=flower?[0xd84c40,0xe8674b,0xec8660,0xba3634]:[0x709448,0x81a04a,0x8da851,0x5f8839]
  const n=ceil(len/(flower?.358:.494))
  at(x,z,a,()=>{
   for(let i=0;i<n;i++){
    const t=len*((i+.5)/n-.5),m=i*2.737+z*.473+x*.537
    const q=sin(m)>0?1:-1,u=(.211+.153*sin(m*1.41))*width
    const r=.113+.05*cos(3.146*m)
    B(q*u,t,h-r,flower?.478:.576,.495+.091*sin(m*1.32),r+(.161+.092*cos(m*1.319))*(flower?.646:1),high[(3*i+1)%4],pine,0,.167*cos(m))
    if(cos(m)>.01){
     B(-q*u,t+.098,h-.088,.373,.396,.188+.074*sin(m),high[(i+2)%4],pine,0,.192*sin(m))
    }
    for(let s of duo){
     const v=sin(m*2.378+s),rise=h*(flower?.336:.256)+.08*(1+v)
     B(s*width*.473,t,rise,.278+.078*cos(m+s),.429+.177*sin(3.777*m+s),
      h*(flower?.469:.533)+.072*v,lower[(i+s+2)%lower.length],pine,0,.127*sin(m))
     if(s===q||v>.51){
      const al=h*(flower?.629:.673)+.021*v
      B(s*width*.474,t+.059,al,.267+.091*v,.442+.113*v,h*.346+.081*cos(m*1.523+s),
       high[(i+s+3)%4],pine,0,-.162*cos(m))
     }
    }
    if(flower){
     const j=i%3
     B(-q*u*.857,t+.115,h-.11,.252+.064*sin(m),.296+.11*cos(m),.221+.078*cos(m),[0xb53332,0xe05241,0xcc3431][j],6,0,-.286*cos(m))
     if(j!==1)B(q*u,t+.072,h+.018,.162,.171,.112+.069*cos(m),j?0xffb575:0xff8464,6,0,.183*m)
    }
   }
  })
 }
 // 青石排水盖板嵌进路口边带，格栅逐格分缝。
 function grate(x,z,y,w,d,a=0){
  at(x,z,a,()=>{
   B(0,0,foot,w+.107,d+.115,y+.022,0x969281,12)
   B(0,0,y-.005,w,d,.017,0x41443f)
   let n=max(3,round(w/.127))
   for(let i=0;i<n;i++)B(w*((i+.5)/n-.5),0,y+.009,.046,d,.019,0x77796b,6)
   for(let s of duo)B(0,s*(d*.5-.019),y+.006,w+.018,.05,.028,0x878b7f,6)
  })
 }
 // 方塔东门。饮食中心实拍里三步石阶两旁是出入口、略高于人行面的台地和树荫下的花床。
 {
  groundKeep(-82.72,-461.633,2.731,31.315)
  function entry(z,w,base){
   const slabs=round(w/1.161),pitch=w/slabs
   for(let i=0;i<slabs;i++){
    const a=z-w*.5+i*pitch
    const q=.069+.006*cos(i+z)
    const p=(d,t)=>[[base-.032,a+d,.024],[base+.117,a+d,t*.047],[-81.917,a+d,t*q],[-81.674,a+d,t*.036],[-81.524,a+d,foot]]
    loft([p(.005,.58),p(.109,1),p(pitch-.125,1),p(pitch-.005,.62)],
     [grit,i===1?limestone:edge,limestone,grit])
   }
   grate(-81.865,z+w*.5-.524,.082,.783,.274,H)
  }
  entry(-460.171,4.164,-82.418)
  entry(-469.198,4.118,-82.366)
  // 台地沿树列收窄，斜向落地的小开口保留洗手池旁的自行车。
  for(let [a,b,h0] of [[-477.19,-471.259,.142],[-467.117,-462.256,.132],[-458.061,-446.101,.167]]){
   const n=ceil((b-a)/.893),rows=[]
   for(let j=0;j<=n;j++){
    const z=lerp(a,b,j/n)
    const t=fade(min(z-a,b-z),1.088)*(1-.95*fade(1.106-abs(z+455.239),.706))
    const p=(x,h)=>[x,z,lerp(foot,h,t)]
    rows.push([p(-82.453,foot),p(-82.306,h0*.793),p(-81.892,h0*.695),
     p(-81.821,h0),p(-81.609,h0),p(-81.544,foot)])
   }
   loft(rows,[soil,topsoil,grit,limestone,edge])
  }
  const bed=[]
  for(let i=0;i<=19;i++){
   const z=-456.938+i*.567,t=fade(min(i,19-i),1.82),h=.243+.052*sin(3.18*z)
   const p=(x,y)=>[x,z,lerp(foot,y,t)]
   bed.push([p(-83.027,.018),p(-82.852,.187),p(-82.579,h),p(-82.276,.172),p(-81.86,.081)])
   if(i>0&&i<18){
    sedge(-82.586+.092*cos(i),z,h,.176+.062*cos(i*.54),i)
    B(-82.658,z,.114,.535,.567,.204+.068*sin(2.217*i),[0x5e7834,0x628139,0x567641][i%3],pine,0,.141*sin(i))
   }
  }
  loft(bed,[soil,[0x738142,10],[0x6d8242,10],topsoil])
  // 北侧树足保留原有小环石。南侧树贴着路口，外圈留在铺装里。
  {
   const x=-83.621,z=-475.899
   const rows=[]
   groundKeep(x,z,3.26,2.36)
   for(let j=0;j<=16;j++){
    const a=j*TAU/16,s=sin(a),c=cos(a)
    const p=(r,h)=>[x+1.238*r*s,z+r*c,h]
    rows.push([p(.523,.031),p(.733,.152+.027*sin(3*a)),p(.939,.123),p(.97,.171),p(1.055,.172),p(1.103,foot)])
    if(j%4===2)sedge(...p(.856,.13),.23,j)
   }
   loft(rows,[soil,topsoil,edge,cap,edge])
  }
  // 南门外原图只有两块平涂绿地。树下地面起伏，临车道的两小段由分块石条压边。
  groundKeep(-103.589,-442.194,40.702,5.654)
  for(let s of duo){
   let x0=-103+s*3.346,len=s>0?14.269:16.843,rows=[]
   const n=ceil(len/.938)
   for(let i=0;i<=n;i++){
    let d=len*i/n,x=x0+s*d,t=fade(min(d,len-d),.977),w=fade(d,3.83)
    const h=.413+.084*sin(1.328*d)+.133*cos(.716*d+s)
    const p=(z,y)=>[x,z,lerp(foot,y,t)]
    const m=1-fade(d-4.929,1.619)
    rows.push([p(lerp(-442.397,-444.797,w),foot),p(lerp(-442.163,-443.858,w),h*.633),
     p(lerp(-441.547,-442.353,w),h),p(-441.156,h*.748),p(-440.132,.161+.053*cos(.863*x)),
     p(-439.769,.093),p(-439.696,.105+.099*m),p(-439.522,.12+.097*m),p(-439.405,foot)])
    if(i>0&&i<n){
     if(i%3!==0)sedge(x,-440.312,.167,.198+.068*sin(i),i*s)
     if(d>1&&d<5.876){
      B(x,-440.899,.195,.916,.935,.275+.164*sin(2.714*i+s),0x65853d,pine,0,.143*sin(i))
      B(x-.213*s,-440.623,.348,.468,.516,.169+.112*cos(i),0x729148,pine,0,-.14)
     }
    }
   }
   loft(rows,[grass,grass,grass,grass,topsoil,grit,cap,edge])
   for(let j=0;j<4;j++)B(x0+s*(1.219+j*1.144),-439.615,.115,.032,.181,.108,0x827869,12)
  }
  // 南阶接到院外横路，边缘随排水沟降低，最外侧两块带有窨孔。
  const rows=[]
  for(let i=0;i<=12;i++){
   const x=-106.293+i*.549,t=fade(min(i,12-i),1.77)
   const p=(z,y)=>[x,z,lerp(foot,y,t)]
   rows.push([p(-441.769,.023),p(-441.501,.071),p(-440.981,.086),p(-440.094,.067),p(-439.613,.031),p(-439.389,foot)])
  }
  loft(rows,[grit,limestone,limestone,limestone,edge])
  for(let q of duo)grate(-103+q*2.691,-440.955,.081,.85,.277)
 }
 // 文星阁南门和桂香殿前院。校方正面照能看见短青石路、两只门枕和两边的低草坡。
 {
  const x0=-46
  groundKeep(x0,-380.433,34.669,4.593)
  groundKeep(x0,-386.127,34.415,6.703)
  for(let s of duo){
   const rows=[]
   for(let i=0;i<=18;i++){
    const u=1.756+.832*i,x=x0+s*u,t=fade(min(i,18-i),1.677)
    const carve=s<0?fade(abs(u-4.818)-1.173,1.523):1
    const h=(.327+.085*sin(.879*u+1.284*s)+.039*cos(2.387*u))*(.137+.863*carve)
    const p=(z,y)=>[x,z,lerp(foot,y,t)]
    rows.push([p(-381.897,foot),p(-381.521,.124),p(-380.712,h*.873),
     p(-379.893,h),p(-379.018,h*.663),p(-378.623,.093),p(-378.566,.127),
     p(-378.335,.129),p(-378.233,foot)])
    if(t>.91&&i%3===1&&carve>.8)sedge(x,-380.819,h*.814,.235+.076*cos(i),i)
   }
   rect(x0+s*9.147,-380.077,14.737,3.206,'#86aa4f',0,.614)
   loft(rows,[soil,grass,grass,grass,grass,grit,limestone,edge])
   // 从街上看门枕，方石脚与短靠背错开一小截。
   for(let [z,w,d,h,y,c] of [[-381.537,.518,.874,.135,foot,0x877e72],[-381.573,.437,.751,.23,.102,0xbdb6a6],
    [-381.683,.448,.556,.085,.313,0xe1d7c4],[-381.793,.368,.331,.153,.379,0xc9c0af],[-381.856,.341,.24,.094,.507,0xd7cebe]])
    B(x0+s*1.704,z,y,w,d,h,c,12)
   for(let j=0;j<6;j++){
    B(x0+s*(3.411+2.231*j),-378.445,.081,.024,.204,.056,0x746c61,12)
   }
  }
  // 入口长板顺着门槛做平缓的两级高差，后面接上殿前的铺面。
  const path=[]
  for(let i=0;i<=8;i++){
   const x=x0+(i-4)*.451,t=fade(min(i,8-i),1.03)
   const p=(z,y)=>[x,z,lerp(foot,y,t)]
   path.push([p(-382.607,.033),p(-381.822,.152),p(-380.876,.127),
    p(-379.037,.075),p(-378.628,.064),p(-378.221,foot)])
  }
  loft(path,[grit,limestone,limestone,limestone,grit])
  B(x0,-382.243,-.02,2.601,.716,.249,0xa09886,12)
  B(x0,-382.012,.159,2.588,.278,.079,0xd6cebb,12)
  for(let i=0;i<3;i++)B(x0,-381.065+i*1.124,.032,2.694,.024,.104-.033*i,0x777160,12)
  // 前院是连续的浅石台，墙脚两侧低，中央略带路拱。殿前现有台阶完整保留。
  const yard=[]
  for(let i=0;i<=24;i++){
   const x=x0+1.411*(i-12),t=fade(min(i,24-i),1.11)
   const h=.082+.013*cos(x*.947)+.009*sin(x*.524)
   const p=(z,y)=>[x,z,lerp(foot,y,t)]
   yard.push([p(-389.331,foot),p(-387.656,.036),p(-386.446,h),p(-385.818,h*.907),
    p(-383.848,.052),p(-383.452,.027),p(-383.276,.079),p(-383.024,.083),p(-382.838,foot)])
  }
  loft(yard,[grass,grass,grass,grass,grass,grit,edge,grit])
  for(let s of duo){
   for(let i=0;i<3;i++)grate(x0+s*(3.909+i*4.692),-383.52,.049,1.071,.242)
  }
 }
 // 阁后的树床靠着院墙向下收坡，基础周围留出到两侧石阶的走道。
 for(let s of duo){
  const rows=[]
  fringe(-46+s*12.309,-415.879,0,13.926,1.66,1.313)
  fringe(-46+s*5.453,-423.124,H,6.618,1.446,1.513)
  fringe(-46+s*8.762,-378.866,H,5.246,1.553,1.03)
  groundKeep(-46+s*13.891,-415.856,6.65,23.21)
  for(let i=0;i<=19;i++){
   const z=-427.327+1.197*i,t=fade(min(i,19-i),2.342)
   const h=.429+.092*sin(.948*i+s)+.136*cos(.622*i)
   const p=(u,y)=>[-46+s*u,z,lerp(foot,y,t)]
   rows.push([p(10.733,foot),p(10.914,.087),p(11.102,.117),p(11.245,.109),p(11.811,.276),
    p(12.893+.186*sin(i),h),p(14.18,h*.844),p(15.668,h*.481),p(17.104,foot)])
   if(i>1&&i<18&&i%4!==2)sedge(-46+s*11.606,z,.209,.236+.168*cos(i*.774),s*i)
  }
  rect(-46+s*14.035,-415.99,5.733,22.05,'#81a14a',0,1.28)
  loft(rows,[edge,cap,grit,soil,grass,grass,grass,grass])
  // 树篱根脚贴一圈短叶，散水石的转角用分缝收住。
  for(let j=0;j<26;j++){
   const z=-423.619+j*.587,u=11.432+.064*cos(j*1.98+s)
   const h=.51+.194*sin(2.094*j+s*2.34)
   if(h>.345)B(-46+s*u,z,.125,.396,.537,h,(j%2?0x486628:0x607934),pine,0,.054*j)
   if(j%4===2)B(-46+s*11.011,z,.058,.191,.03,.063,0x857867,12)
  }
  const back=[]
  groundKeep(-46+s*5.996,-424.327,9.335,6.029)
  for(let i=0;i<=11;i++){
   const x=-46+s*(1.46+.824*i),t=fade(min(i,11-i),1.744),h=.311+.071*sin(1.52*i+s)
   const p=(z,y)=>[x,z,lerp(foot,y,t)]
   back.push([p(-427.212,foot),p(-426.18,.197),p(-424.04,h),p(-422.506,h*.637),p(-421.907,.118),p(-421.738,foot)])
  }
  rect(-46+s*5.933,-424.479,8.652,5.306,'#83a050',0,.746)
  loft(back,[soil,grass,grass,grass,edge])
 }
 // 文星阁东墙外七棵樟树。树脚相连成缓坡，低处嵌入短短的排水口。
 {
  const trees=[-423.112,-418.474,-413.329,-406.529,-400.792,-395.137,-389.854]
  const rows=[]
  groundKeep(-26.564,-405.1,2.661,43.393)
  for(let i=0;i<=58;i++){
   const z=-426.712+i*.741,t=fade(min(i,58-i),2.321)
   const d=min(...trees.map(f=>abs(z-f)))
   const h=.183+.051*sin(1.476*z)+.149*(1-fade(d,2.014))
   const p=(x,y)=>[x,z,lerp(foot,y,t)]
   rows.push([p(-27.757,foot),p(-27.631,.089),p(-27.369,h*.822),p(-26.649+.117*sin(i),h),p(-26.057,h*.638),
    p(-25.627,.122),p(-25.591,.169),p(-25.369,.17),p(-25.302,foot)])
   if(t>.943&&d>1.169&&i%3!==1)sedge(-26.097,z,h*.661,.18+.093*cos(.38*i),i)
  }
  loft(rows,[grit,soil,grass,grass,topsoil,grit,cap,edge])
  for(let [i,z] of trees.entries()){
   const x=-26.614+.222*cos(i*2.74)
   rect(x,z,1.432,1.669,'#816744',.23*sin(i),.555)
   for(let q of duo){
    rect(x+.165*q,z+.585*q,.817,.791,'#887750ab',.719*sin(i),.25)
    if(q>0||i%2)sedge(x+.476*q,z+.486*q,.235,.229+.044*cos(i*q),i*q)
   }
  }
  for(let i=0;i<21;i++)B(-25.481,-424.951+i*1.943,.092,.228,.034,.085,i%3?0x817758:0x8e836e,12)
  for(let z of [-415.817,-403.455,-392.401])grate(-25.838,z,.14,.783,.338,H)
 }
 // 北门内的礼仪轴。校方 24 秒航拍中，纪念构筑物前是四处方框，两列长池向门房延伸。
 {
  const center=-46
  groundKeep(center,-640.693,12.422,26.771)
  // 长池沿内侧向步道伸出两次，台边高于铺地，泥土沉进石框。
  for(let s of duo){
   const x=center+s*4.31
   for(let i=0;i<2;i++){
    const z=-648.32+i*10.5,rows=[]
    for(let j=0;j<=16;j++){
     const u=8.813*(j/16-.5),t=fade(min(j,16-j),1.797)
     const d=fade(2.319-abs(u),.512)
     const p=(v,y)=>{
      const clear=fade(-.79*(z+u+624)-abs(x+s*v-center)-3.362,.547)
      return [x+s*v,z+u,lerp(foot,y,t*clear)]
     }
     rows.push([p(-1.201-.419*d,foot),p(-1.135-.419*d,.228),p(-.875-.419*d,.253),p(-.805-.419*d,.167),
      p(.012,.237+.069*cos(u*1.853)),p(.779,.151),p(.846,.235),p(1.119,.24),p(1.201,foot)])
    }
    loft(rows,[edge,cap,grit,topsoil,soil,grit,cap,edge])
    fringe(x,z,0,7.287,1.302,.725,true)
    for(let q of duo){
     const low=i===1&&q>0
     B(x,z+q*4.294,foot,2.169,.273,low?.086:.258,0xbdb7a6,12)
     B(x,z+q*4.023,foot,1.592,.374,low?.076:.193,0x806744,10)
     if(!low)B(x,z+q*3.889,.092,1.273,.414,.354,0x577235,pine)
    }
    for(let j=0;j<7;j++){
     const q=j-3
     sedge(x-s*(abs(q)<2?.898:.571),z+q*1.101,.192,.217+.103*cos(q+s),j)
    }
   }
   // 画面里鼎座两边各有两个方框。此处同时是斜向汇车段，保留石边和深色中心，收成齐地花纹。
   for(let [i,z] of [-632.351,-629.105].entries()){
    const x=center+s*4.546,rows=[]
    for(let [u,v] of [[-1.231,foot],[-1.153,.049],[-.969,.061],[-.924,.028],[.924,.03],[1.012,.061],[1.159,.049],[1.231,foot]]){
     const p=(r,y)=>[x+r,z+u,y]
     rows.push([p(-1.417,foot),p(-1.341,v),p(-1.182,v),p(-1.074,min(v,.026)),p(.023,v*.741),p(1.074,min(v,.026)),p(1.182,v),p(1.341,v),p(1.417,foot)])
    }
    loft(rows,[edge,cap,edge,grit,grit,edge,cap,edge])
    for(let j of duo)B(x,z+j*1.076,foot,2.381,.15,.088,0xd3c9b8,12)
   }
  }
  // 中间石板脊线轻轻抬起，横缝做成两片相接的倒角。
  for(let i=0;i<13;i++){
   const z=-654.012+1.54*i,rows=[]
   for(let [u,h] of [[0,.032],[.093,.082],[1.447,.079],[1.54,.032]]){
    const p=(x,y)=>[center+x,z+u,y]
    rows.push([p(-2.682,foot),p(-2.392,.029),p(-.124,h),p(2.397,.029),p(2.674,foot)])
   }
   loft(rows,[edge,grass,grass,edge])
  }
  for(let z of [-654.16,-633.868])for(let q of duo)grate(center+q*1.528,z,.04,1.293,.326)
 }
 // 北门两侧原有红叶曲篱。两端和角部都收坡，树下高、临甬道低，向华丰楼一角退让。
 for(let s of duo){
  const mid=-46+s*26.181,cz=-640.333,rows=[]
  groundKeep(mid,cz,16.077,24.796)
  for(let i=0;i<=26;i++){
   const u=12.124*(i/13-1),z=cz+u,t=fade(min(i,26-i),1.645)
   const a=1.03*(1-fade(12.076-abs(u),1.831))
   const w=s>0?1.139*(1-fade(z+648.072,2.144)):0
   const h=.422+.077*cos(.823*u+s)+.085*sin(.71*u)
   const p=(r,y)=>[mid+s*r,z,lerp(foot,y,t)]
   rows.push([p(-7.953+a,foot),p(-7.834+a,.127),p(-7.579+a,.144),p(-7.474+a,.082),
    p(-6.898+a,.192),p(-5.639,h*.724),p(-3.822+.243*cos(.572*u),h),p(-1.365,h*.779),
    p(.63,h*.813),p(2.825,h*.676),p(4.401,.265+.072*sin(.718*u+s)),
    p(5.411,.219),p(7.326-a*.71-w,.083),p(7.424-a*.71-w,.139),p(7.667-a*.71-w,.144),p(7.842-a*.71-w,foot)])
   if(i%4===2&&i<24)sedge(mid-s*(6.628-a),z,.177,.189+.09*sin(i),s*i)
  }
  loft(rows,[edge,cap,grit,grass,grass,grass,grass,grass,grass,grass,grass,grass,grit,cap,edge])
  for(let i=1;i<26;i++){
   const z=cz+12.124*(i/13-1),u=7.101-.101*cos(i*.63)
   if(i%4===2||i%5===0){
    B(mid-s*u,z,.075,.424,.693,.167+.053*cos(i),i%2?0x708a3e:0x789447,pine,0,.092*cos(1.64*i))
    sedge(mid-s*(u-.123),z+.303,.173,.188+.059*sin(i*.681),i)
   }
   rect(mid-s*u,z,.312+.127*sin(i),.85+.372*cos(i),'#9086578a',.142*sin(i))
  }
  // 紧贴曲篱脚边的土肩。按原有 26 节弧度放样。
  const arc=[]
  for(let i=0;i<=25;i++){
   const a=i*.216,r=6.482-i*.163,x=mid+s*r*cos(a),z=cz+sin(a)*r*1.328
   const t=fade(min(i,25-i),1.643)
   const p=(u,y)=>[mid+s*cos(a)*(r+u),cz+sin(a)*(r+u)*1.328,lerp(foot,y,t)]
   const h=.441+.056*sin(a*2.316+s)
   arc.push([p(-1.318,foot),p(-.944,h*.79),p(.041,h+.038),p(.928,h),p(1.388,foot)])
   for(let q of duo){
    const m=1.741*i+s+q*1.168,v=q*(.683+.065*sin(m))
    const u=x+s*cos(a)*v,d=z+sin(a)*v*1.293
    B(u,d,.239,.513+.133*cos(m),.719+.225*sin(m),.582+.161*sin(1.792*m),i%2?0x712e42:0x813646,pine,0,-a*s)
    if(cos(m)<.375){
     B(u,d,.716,.417+.193*cos(m),.626+.152*sin(1.394*m),.357+.126*cos(m*1.836),[0x973a4f,0x9e4458,0x8c3449][i%3],pine,0,-a*s)
    }
    if(i%3===1)B(u,d,.911,.348,.391,.236+.087*cos(i*m),i%2?0x9e4951:0x863946,pine,0,-a*s)
   }
   if(i%3!==2){
    B(x-.104*s,z+.147,.836,1.339,.938,.178+.072*sin(i*2.367+s),
      i%2?0x8d3647:0x903645,pine,0,-a*s)
    B(x+.256*s,z-.191,.918,.622,.672,.129+.085*cos(i*.76),0x97394e,pine,0,-a*s)
   }
  }
  loft(arc,[[0x77903d,10],soil,topsoil,[0x789042,10]])
  // 航拍里曲篱内侧有一丛浅绿的球形修剪灌木，外侧是更低的叶丛。
  const x=mid-s*.474,z=cz+.475
  for(let [j,r] of [2.881,2.613,2.167,1.526,.908].entries()){
   B(x+.062*cos(j),z-.049*sin(j),.086+.282*j,r,r*.944,.346,[0x47652d,0x5c802d,0x6f8f33,0x7f9e42,0x8ba043][j],pine)
  }
  for(let i=-4;i<=4;i++){
   const z=cz+i*2.316
   B(mid-s*7.688,z,.056,.235,.023,.095,0x7d786c,12)
  }
 }
 // 校方航拍中，主花坛以外还有一列方树穴。远离华丰楼的西侧保留长条红叶篱。
 {
  const previous=seed
  seed=383686
  for(let s of duo){
   const x=-46+s*(s>0?36.919:38.41),d=s>0?6.034:7.683
   const z=s>0?-637.524:-640.803,len=s>0?17.786:22.844
   groundKeep(x,z,d+.283,len+.193)
   rect(x,z,d,len,'#c7bcaa',0,.73)
   const bank=[]
   for(let j=0;j<=18;j++){
    const t=fade(min(j,18-j),1.6)
    const p=(u,h)=>[x+u*d,z+len*(j/18-.5),lerp(foot,h,t)]
    bank.push([p(-.5,foot),p(-.483,.128),p(-.45,.136),p(-.423,.081),
     p(-.202,.104),p(.108,.134),p(.429,.083),p(.456,.128),p(.489,.129),p(.5,foot)])
   }
   loft(bank,[edge,cap,grit,grass,grass,grass,grit,cap,edge])
   for(let i=-1;i<=1;i++){
    const tz=z+i*len*.307
    B(x,tz,.063,2.531,2.531,.121,0x665439,10)
    // 树池中央留一小块深色根盘。斜伸的细根沿盆面回落，四角是疏密不一的短叶。
    for(let q=0;q<8;q++){
     const a=q*2.399+i*2.821+s,r=.859+.113*sin(1.376*a)
     const u=r*sin(a),v=r*cos(a)
     if(q%3!==0)overheadBar(x+.102*u,tz+.101*v,.327,x+.868*u,tz+.875*v,.223,.084+.023*cos(a),0x654132)
     if(q%3!==1)sedge(x+u,tz+v,.228,.272+.112*cos(a*2.43),q+s)
     if(cos(a)>.063)B(x+u,tz+v,.18,.217,.302,.131+.033*sin(2*a),q%2?0x739549:0x657a35,pine,0,a)
    }
    for(let q of duo){
     B(x+q*1.305,tz,.042,.237,2.836,.19,0xa09786,12)
     B(x,tz+q*1.298,.042,2.379,.251,.193,0xbeb6a4,12)
    }
    const rows=[]
    for(let k=0;k<=8;k++){
     const p=(v,h)=>[x+(k-4)*.297,tz+v,.153+h*(1-.048*(k-4)*(k-4))]
     rows.push([p(-1.183,.027),p(-.862,.074),p(-.243,.161),p(.374,.124),p(.95,.083),p(1.177,.027)])
    }
    loft(rows,[soil,topsoil,soil,topsoil,soil])
    for(let q of duo)sedge(x+.569*q,tz+.547,.213,.247+.041*sin(i*3.423+q),q+i)
    tree(x,tz,7.819+.542*sin(i*1.719+s),.319+.041*i,{crown:.797,trunk:.681})
    for(let q of duo){
     const length=d*.5-1.681
     B(x+q*(1.431+length*.5),tz-.083,.036,length,.037,.084,0x857b6d,12)
    }
   }
  }
  seed=previous
  const outer=[]
  groundKeep(-94.649,-640.268,12.201,23.341)
  rect(-94.646,-640.264,11.724,22.554,'#96b851',0,.811)
  for(let i=0;i<=21;i++){
   const z=-651.758+i*1.094,t=fade(min(i,21-i),1.744)
   const u=-94.907+.924*sin(.227*(z+644.611)),h=.341+.123*sin(.614*z)
   const p=(x,y)=>[x,z,lerp(foot,y,t)]
   outer.push([p(-100.629,foot),p(-100.511,.132),p(-100.337,.147),p(-100.215,.125),
    p(-98.616,h*.671),p(u-1.866,h),p(u-.822,h*.884),p(u+.633,h*.916),
    p(u+1.771,h*.689),p(-89.097,.173),p(-88.838,.089),p(-88.763,.124),p(-88.673,foot)])
   if(i>0&&i<21){
    for(let s of duo){
     B(u+s*1.366,z+.222,.419,.482,.563,.401+.238*sin(i*1.528+s),i%2?0x8a3143:0x973f51,pine,0,-.186*cos(i))
     if(i%2===1)B(u+s*.964,z+.393,.799,.683,.626,.254+.114*cos(1.641*i+s),i%3?0x973d4d:0x7c3440,pine,0,.214*sin(i))
     const x=u+s*(.704+.129*cos(.411*i))
     const y=.819+.069*sin(1.246*i+s)
     B(x,z,.074,1.69,1.187,y,[0x7c3440,0x873742,0x833441][i%3],pine,0,.151*cos(.284*i))
     B(x+.074,z-.09,y-.011,1.479,.926,.146+.055*cos(i),0x933c4e,pine,0,.133*cos(.284*i))
    }
    if(i%4===1)sedge(u-2.04,z,h*.796,.301+.045*cos(i),i)
   }
  }
  loft(outer,[edge,cap,grit,grass,grass,topsoil,soil,topsoil,grass,grass,cap,edge])
 }
}
