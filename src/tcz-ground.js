// 天赐庄 · 林堂、精正楼与维正楼之间。航拍里的前坪宽于通道，
// 两端有横向深色嵌条，草坪四角的树留在方形石框中。
// 铺石尺寸、路面横坡与树池高度按画面比例估绘。
// Evergreen litter in the teaching lane, looking west from 东教楼 at
// 02:18–02:35, and the narrow earth strip in front of the parking wall.
function oldTreeVerge(a,b,edge,side,width,turn=false){
 const L=b-a,steps=ceil(L/1.413),dx=L/steps
 const pt=(t,v,h)=>turn?[edge+v*side,h,t]:[t,h,edge+v*side]
 const flipped=(side>0)!==turn
 const [cx,,cz]=pt((a+b)/2,width*.5,0)
 groundKeep(cx,cz,turn?width:L,turn?L:width)
 function vertex(j,k){
  const t=a+dx*j
  const depth=[0,.207,.466,width*.487,width*.839,width][k]
  const roll=.032*cos(t*1.781)+.073*landNoise(j,53,side)
  const y=k===0?.115:k===1?.169:k===2?.129+roll:k===3?.166+roll:k===4?.105+roll:-.046
  const factor=clamp(min(j,steps-j)*.747,0,1)
  return pt(t,depth,y*factor-.024*(1-factor))
 }
 for(let i=0;i<steps;i++){
  for(let k=1;k<5;k++){
   let q=[vertex(i,k),vertex(i,k+1),vertex(i+1,k+1),vertex(i+1,k)]
   if(!flipped)q=[q[3],q[2],q[1],q[0]]
   const rise=(q[3][1]-q[0][1])/dx
   const hue=landNoise(i,17+k,side)
   landQuad(...q,turn?[0,.998,-rise]:[-rise,.998,0],tint(k>2?0x7d6349:0x736043,.953+.143*hue),116)
  }
  const [x,,z]=pt(a+(i+.5)*dx,.111,0),ht=(i===0||i===steps-1)?.103:.198
  B(x,z,-.079,turn?.249:dx-.011,turn?dx-.011:.249,ht+.079,i%3===1?0x8d8c6e:0x979481,6)
  for(let k=0;k<9;k++){
   if(i<1||i>=steps-1)continue
   const j=k+17*i,v=.237+landNoise(j,49,side)*(width*.771-.313)
   const [x,,z]=pt(a+(i+landNoise(j,53,side))*dx,v,0)
   const phi=j*2.408,len=.073+.066*landNoise(j,57),w=.052+landNoise(j,2)*.034
   const y=.194+.028*sin(j*.76)
   const leaf=(s,t,h)=>[x+cos(phi)*s+sin(phi)*t,y+h,z+sin(phi)*s-cos(phi)*t]
   landQuad(leaf(-len,0,-.045),leaf(.011,-w,-.003),leaf(len,0,.019),leaf(.014,w,.012),[0,.968,.234],
    [0x986133,0x825230,0xb78048,0xa97335,0x724326][j%5],6)
  }
 }
}
function studyLaneEdges(){
 oldTreeVerge(675.327,707.776,103.316,-1,4.954)
 oldTreeVerge(675.327,707.776,110.689,1,5.383)
 oldTreeVerge(61.349,99.248,756.063,1,2.904,true)
 roadStripe([[675.961,107],[696.482,107],[699.527,107]],.137,0xe6e4d8,null,false)
 // Drains lie on the carriageway side of the curb. Low chain toward the steps.
 for(let [x,s] of [[678.812,-1],[692.916,1],[705.713,-1]]){
  const z=107+s*3.342
  B(x,z,-.012,1.118,.458,.079,0x494941,6)
  for(let j=-6;j<=6;j++)B(x+j*.082,z,.066,.028,.427,.017,0x787871,6)
 }
 for(let i=0;i<=8;i++){
  const x=676.482+i*3.72,z=116.946
  B(x,z,.018,.091,.091,1.031,0x71776d)
  B(x,z,.999,.133,.133,.09,0x9c9b80,6)
  if(!i)continue
  for(let j=0;j<6;j++){
   const point=t=>[x-3.72+t*.62,z,.921-.233*sin(PI*t/6)]
   overheadBar(...point(j),...point(j+1),.033,0x9e9b82)
  }
 }
}
function tianciLandform(){
 studyLaneEdges()
 culturePaving()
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
 northCourtyardGrades()
 westLandform()
 southEastGrove()
 southArch()
 southPromenade()
 quayLanding()
 fengmenTrees()
 eastCourtyardGrades()
 westCourts()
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
 const spans=[[-644.9,-264.35],[-205.71,4.431],[14.036,67.922],[93.137,242.148]]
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
function courtyardTools(){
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
   if(k===102)g.uv.push(u,v)
   else g.uv.push((u-current.cx)/current.texSize+.5,.5-(v-current.cz)/current.texSize)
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
 const startPatch=()=>{first=g.i.length}
 return {g,earth,up,span,surface,height,tuft,collar,startPatch}
}
// Fill the narrow walk from the toe of the green mesh up to the curb.
// Leave actual voids for the soil pits. All runs use the same world UV phase.
function eastFieldPavers(){
 const xmin=511.98,xmax=590.11,lo=3.946,hi=6.827
 const pits=current.southWells||[]
 groundKeep(551.05,5.312,78.42,3.35)
 rect(551.05,5.457,78.16,3.057,'#afaba0')
 function level(x,z){
  const f=max(0,min(1,(abs(x-555)-2.023)/1.583,(x-xmin)*.637,(xmax-x)*.583))
  const paved=.192-.051*(z-lo)/(hi-lo)+.009*cos(.583*x)
  return .047+(paved-.047)*f
 }
 function run(a,b,p=lo,q=hi){
  if(b-a<.014||q-p<.013)return
  const steps=max(1,ceil((b-a)/.814))
  for(let j=0;j<steps;j++){
   const u=lerp(a,b,j/steps),v=lerp(a,b,(j+1)/steps)
   const points=[[u,p],[u,q],[v,q],[v,p]]
   const pos=points.map(([x,z])=>[x,level(x,z),z])
   let normal=V(...pos[1]).sub(V(...pos[0])).cross(V(...pos[3]).sub(V(...pos[0]))).normalize()
   const first=facets.uv.length
   landQuad(...pos,normal.toArray(),0xb6afa5,112)
   for(let n=0;n<4;n++){
    facets.uv[first+n*2]=points[n][0]-xmin
    facets.uv[first+n*2+1]=points[n][1]-lo
   }
   for(const [s,t] of [[0,1],[1,2],[2,3],[3,0]]){
    if((j>0&&s===0)||(j+1!==steps&&s===2))continue
    const A=pos[s],D=pos[t],h=hypot(A[0]-D[0],A[2]-D[2])
    landQuad(D,A,[A[0],-.043,A[2]],[D[0],-.043,D[2]],[(A[2]-D[2])/h,0,(D[0]-A[0])/h],0x8c8274,6)
   }
  }
 }
 let end=xmin
 for(const [x,z] of pits){
  const a=x-.965,b=x+.965,c=z-.681,d=z+.681
  run(end,a);run(a,b,lo,c);run(a,b,d,hi)
  for(const side of duo){
   B(x+.889*side,z,.017,.153,1.354,.165,0x918f83,stone)
   B(x,z+.607*side,.014,1.639,.139,.167,0x9b998e,stone)
  }
  B(x,z,.003,1.636,1.151,.093,0x72563e,105)
  for(let i=0;i<17;i++){
   const u=x+.671*cos(i*1.77),v=z+.468*sin(i*1.768)
   B(u,v,.088,.129+.093*sin(i),.128,.037+.062*landNoise(i,round(x)),i%3?0x8a7347:0x748338,105,.2,i*.181)
  }
  end=b
 }
 run(end,xmax)
 const count=72
 for(let i=0;i<count;i++){
  const u=lerp(xmin,xmax,i/count),v=lerp(xmin,xmax,(i+1)/count)
  const x=(u+v)*.5,h=level(x,hi)+.017
  B(x,6.922,-.091,v-u-.009,.191,h+.091,i%3?0x999587:0x928c7d,100)
  B(x,7.07,-.036,v-u-.01,.094,.072,0x726f62,103)
 }
 for(const x of [516.814,533.003,562.306,583.515]){
  // Small rectangular cast iron drains with independent ribs.
  B(x,7.195,-.022,.873,.337,.049,0x554f44,6)
  for(let k=-4;k<=4;k++)B(x+.091*k,7.195,.027,.034,.274,.023,0x827866,6)
 }
 // Cross-fall transition at the open gate. Keep the threshold low.
 const approach=[[552.781,.021,3.138],[552.781,.057,3.949],[557.218,.057,3.949],[557.218,.021,3.138]]
 landQuad(...approach,[0,1,-.045],0xb3a997,107,74)
}
function eastLandform(){
 const {g,earth,up,span,surface,height,tuft,collar,startPatch}=courtyardTools()
 function trackField(){
  startPatch()
  const X=.825,Z=125/136
  const field=(x,z)=>[555+X*x,-60.75+Z*z]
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
  // The mat behind the north goal has a yellow perimeter band, blue
  // vinyl cover and projecting handles. Leave the outer run clear.
  const cord=0xa2b6b9,alum=0xb7c0c1,navy=0x285181
  B(mx,mz,.005,5.486,2.421,.227,0x343d4b,6)
  B(mx,mz,.213,5.511,2.446,.121,navy,6)
  B(mx,mz,.327,5.549,2.455,.304,0xeab852,6)
  B(mx,mz,.628,5.549,2.479,.073,navy,6)
  for(let j=-1;j<=1;j++){
   B(mx+j*1.834,mz,.692,1.818,2.433,.086,j?0x4d79b9:0x5784c2,6)
   B(mx+j*1.834,mz,.776,1.722,2.33,.024,j?0x5685bf:0x608ac3,6)
   for(let s of duo)for(let r of duo){
    const a=mx+j*1.843+s*.422
    B(a,mz+r*1.234,.336,.101,.057,.323,0xc79842,6)
    B(a,mz+r*1.263,.397,.078,.031,.157,navy,6)
   }
  }
  for(let s of duo){
   const x=mx+2.414*s,z=mz-1.513
   B(x,z,.012,.691,.477,.083,0x4e5656,6)
   B(x,z,.091,.124,.116,.419,0x6b736c,6)
   B(x,z,.432,.074,.078,2.367,alum)
   B(x,z,2.751,.094,.086,.078,navy,6)
   B(x-s*.041,z,1.835,.174,.113,.102,0x4762a2,6)
   for(let j=0;j<9;j++)
    B(x,z-.043,1.368+j*.147,.053,.024,.029,j%2?0xe4dbba:0x934437,6)
   // The horizontal crossbar and hurdles are brought out for the meets.
   B(mx+1.162*s,z,1.936,2.335,.042,.046,0xf1de88,62,-1)
   B(mx+2.369*s,z,1.932,.199,.049,.055,0x994638,62,-1)
  }
  // A pair of blue pull-up bays between the bleacher end and the fence.
  // The chrome tubes hang between the red lugs and do not float in mid-air.
  groundKeep(516.614,-7.403,6.553,7.454)
  for(let [x,z,angle] of [[514.398,-6.378,H],[518.759,-10.123,0]]){
   at(x,z,angle,()=>{
    for(let j=-1;j<=1;j++){
     const a=j*1.871,h=j<0?2.415:2.693
     B(a,0,.005,.309,.304,.086,0x8b877d,stone)
     B(a,0,.085,.173,.173,.112,0x1a466f)
     B(a,0,.182,.127,.127,h-.173,0x2464af)
     B(a,0,h-.115,.148,.148,.134,0xcd5534,6)
     B(a,0,h+.015,.143,.143,.031,cord,6)
    }
    B(0,0,2.299,.148,.148,.125,0xc64d2c,6)
    for(let s of duo){
     const y=s<0?2.356:2.64
     B(.936*s,0,y,1.846,.044,.048,alum,6)
     for(let a of [.166,1.71])B(a*s,0,y-.006,.175,.055,.059,0xeaa44e,6)
    }
   })
  }
  for(let s of duo){
   // Hurdles parked against both ends of the central raised platform.
   for(let j=0;j<3;j++){
    const x=521.046+.248*j,z=-60.75+s*4.013
    for(let t of duo){
     const a=z+t*.574
     B(x+.283,a,.041,.619,.083,.083,0xefe9d9,62,-1)
     B(x,a,.122,.061,.071,.499,0x62437a,62,-1)
     B(x,a,.618,.049,.063,.403,0xe9e6d9,62,-1)
    }
    for(let i=-3;i<=3;i++)B(x,z+i*.183,.965,.074,.183,.123,i%2?0xece8e2:0x633e75,62,-1)
   }
  }


  // 先铺直段，再接两弯。归一化的长轴、短轴分别与八条原有跑道线相切。
  const arcs=[]
  for(let s of duo){
   arcs.push(span(38,t=>{
    const a=(2*t-1)*H
    return r=>field(r*sin(a),s*(28+r*cos(a)))
   }))
   arcs.push(span(24,t=>r=>field(s*r,(t*2-1)*28)))
  }
  groundKeep(555,-60.75,68.32,53.443)
  for(let sign of duo)for(let i=0;i<6;i++){
   const r=i*6.754
   groundKeep(555,-60.75+sign*(28+r+3.377)*Z,2*X*sqrt(40.72**2-r*r)+.57,7.04)
  }
  const atRadius=(path,r,y)=>path.map(fn=>{
   const [x,z]=fn(r)
   return [x,typeof y==='number'?y:y(x,z,r),z]
  })
  const grass=(x,z,r)=>{
   const goal=up(abs(z+60.75),24.907,31.108)
   const runoff=.142*max(0,1-(r/28.5)**2)*max(0,1-((z+60.75)/29)**2)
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
    const t=west?up(abs(z+60.75),23.616,28*Z):1
    return [lerp(u,x,t),lerp(b,h,t),z]
   })
   surface([outer,atRadius(path,32.371,.084),atRadius(path,36.18,.109),
    bevel(39.21,.127,522.652,.038),bevel(40.08,.081,522.617,.029),bevel(40.677,.014,522.58,.014)])
   if(west)continue
   // 弯道外侧的石缘在入口收平。西侧直道外留给看台和沙坑。
   const edge=(r,h)=>atRadius(path,r,(x,z)=>{
    const w=up(x,522.36,524.916)
    const gate=min(hypot(555-x,3.822-z)-3.44,hypot(539.605-x,-125.06-z)-5.02,hypot(589.858-x,-40.92-z)-5.31)
    return .014+(h-.014)*w*up(gate,.21,2.02)
   })
   const rim=edge(40.856,.077),lip=edge(41.082,.076)
   surface([edge(40.736,.011),rim],6,0xa9a698)
   surface([rim,lip],6,0xd2ccbc)
   surface([lip,edge(41.154,.008)],6,0x9c988b)
  }
  // 看台与西侧直道之间的两个落地区与原底图的浅沙色范围一致。
  for(let s of duo){
   const z=-60.75+s*18.906,x=521.822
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
  startPatch()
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
  startPatch()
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
 eastFieldPavers()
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
   if(brick){
    facets.c.push(.681,.675,.643,111);facets.code.push(0,0)
    facets.uv.push(z,.785*x)
   }else{
    facets.c.push(1,1,1,20);facets.code.push(0,site)
    facets.uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
   }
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

// 东吴桥朝南看去，左岸有四格透亮的宽窗和末端一格暗窗。
// 水箱、院内小屋、晾衣架、东10至东12及既有树木均留在原坐标。
function southEastGrove(){
 const old=seed
 const white=0xe7e5db,side=0xd4d6d0,lip=0xf0eee7,foot=0x979e99
 const steel=0x516063,rim=0x98a5a2,frame=0x36464d
 const cold=0x668693,glass=0x40555e
 // 以原有水箱为基点。屋前缩入一排立柱，第一段架空让出横穿院子的步道。
 function riversideHouse(){
  const x=199.412,z=131.473,a=-H-.056,L=25.912,q=L/2
  const front=1.081,back=-5.338,d=front-back,mid=(front+back)/2
  const wallTop=11.107,beam=5.212,deck=11.431
  const faceX=x+sin(a)*mid,faceZ=z+cos(a)*mid
  groundKeep(faceX,faceZ,L+.52,d+.24,a)
  rect(faceX,faceZ,L+.672,d+.38,'#b9b7ad',a,.176)
  at(x,z,a,()=>{
   cover(0,mid,L,d,0,.963)
   // 排窗带内的暗缝、上亮子与下扇分别建模。夜间关灯的窗保留暗玻璃。
   function bay(u,v,y,w,h,n,on,kind=0){
    at(u,v,0,()=>{
     const bar=kind===2?.062:.074,upper=kind===2?h+.2:h*.774
     B(0,.022,y,w+.176,.142,h+.156,frame)
     B(0,.102,y+.076,w-.016,.041,h-.003,on?cold:glass,on?82:0,on?-.56:0)
     for(let i=0;i<=n;i++){
      const k=i===0||i===n
      B((i/n-.5)*(w+.037),.136,y+.029,k?.104:bar,.099,h+.097,k?steel:frame)
     }
     for(let h0 of [y+.028,y+h+.124])B(0,.135,h0,w+.129,.123,.062,steel)
     if(upper<h)B(0,.156,y+upper,w,.083,.064,frame)
     B(0,.074,y-.091,w+.253,.284,.112,kind===2?side:lip,6)
     if(!kind){
      for(let i=0;i<n;i++){
       const a=(i+.5)*w/n-w*.5
       if(on&&((i+round(u+20))%5===0))
        B(a,.132,y+upper+.059,w/n-.105,.049,h-upper-.023,0x376079)
       if(i===n-2)B(a+.081,.15,y+.806,.103,.067,.339,steel)
      }
      for(let k of duo)B(k*(w*.5+.141),.028,y-.007,.084,.146,h+.208,side,12)
      // 隔着玻璃能辨认出台沿、小器具和深色边框。照片看不清文字，不补假招牌。
      if(on){
       B(0,.151,y+.166,w-.067,.076,.107,0x84a2ac)
       for(let i=0;i<5;i++){
        const r=.27+.336*abs(sin(i*2.683+u))
        const p=w*(i/5-.424+.034*sin(u))
        B(p,.148,y+.167,r,.059,.195+.147*cos(i+u),i===2?0x4d6270:0x7899a7)
        if(i%2===0)B(p+.053,.141,y+.247,.11,.056,.213+.107*sin(i*.77),0x627982)
       }
       if(u<0)B(-w*.292,.139,y+h*.79,1.304,.054,.221,0x4d96b3)
      }else{
       for(let k=0;k<7;k++)B(0,.139,y+.253+.34*k,w-.04,.055,.056,0x3e5257)
      }
     }
    })
   }
   // 低层的窄高窗在连梁上。水箱后方整条晾晒空间和小屋屋顶均在梁下。
   B(0,mid,beam-.179,L+.082,d+.146,.311,0xa9ada7,6)
   B(0,mid,beam+.069,L,d,wallTop-beam-.067,white,12)
   B(0,mid,beam+.193,L+.12,d+.116,.151,0xd5d6ce,6)
   B(0,mid,wallTop-.178,L+.311,d+.362,.256,side,6)
   B(0,mid,wallTop+.048,L+.414,d+.527,.259,lip,6)
   B(0,mid,deck-.084,L-.149,d-.173,.123,0x878d8b,roofFelt)
   for(let sign of duo){
    const v=mid+sign*(d*.5-.097)
    B(0,v,deck-.036,L,.244,.655,white,12)
    B(0,v,deck+.568,L+.073,.312,.085,0xb8b9ac,6)
    B(sign*(q-.098),mid,deck-.033,.227,d-.472,.65,side,12)
    B(sign*(q-.092),mid,deck+.57,.314,d-.501,.081,0xc0c0b6,6)
    for(let j=0;j<=15;j++)B(L*(j/15-.5),v,deck+.647,.049,.053,.462,rim)
    B(0,v,deck+1.089,L+.027,.061,.065,steel)
    B(sign*q,mid,deck+1.088,.067,d-.193,.061,steel)
    for(let j=-1;j<=1;j++)B(sign*q,mid+j*1.867,deck+.613,.057,.058,.511,rim)
   }
   for(let j=0;j<5;j++){
    const u=(j-2)*5.136
    bay(u,front,7.022,3.963,2.82,j<3?4:3,j!==4)
    // 背街面多留实墙，窗台之间挂小型空调与下水管。
    at(u,back,PI,()=>{
     bay(0,0,7.367,j===3?1.81:2.783,2.056,3,j===1,1)
     if(j%2===0){
      B(.454,.373,6.286,1.379,.617,.833,0xdedfd7,6)
      B(.454,.659,6.389,1.178,.099,.63,0x718186)
      for(let k=0;k<4;k++)B(.454,.73,6.433+k*.147,1.162,.061,.048,rim)
      for(let sign of duo)B(.454+.492*sign,.36,6.173,.076,.789,.129,steel)
     }
    })
   }
   for(let sign of duo){
    at(sign*q,mid,sign*H,()=>{
     bay(-.868,0,7.644,1.317,1.961,2,false,1)
     bay(1.037,0,7.644,1.317,1.961,2,sign<0,1)
    })
   }
   // 立柱落在水箱和晾衣架之间。在 z=125 的院门处断开，不占用原有横向通行面。
   const xs=[-10.131,-9.082,-3.973,-.323,4.17,8.55,12.541]
   for(let j=0;j<xs.length;j++)for(let f of [0,1]){
    const u=xs[j],v=f?back+.247:(j<2?.694:.038)
    B(u,v,-.011,.597,.594,.416,foot,12)
    B(u,v,.371,.425,.437,beam-.429,white,12)
    B(u,v,4.606,.69,.643,.516,side,6)
   }
   // 里侧下层墙向街面收，原有晒衣杆在其外侧。门框和檐底依次后退。
   B(4.482,-4.899,-.017,16.946,.839,5.118,side,12)
   B(4.482,-4.899,-.014,16.949,.912,.427,foot,12)
   B(-10.907,-4.902,.006,4.095,.831,5.097,white,12)
   B(4.462,-.012,3.243,16.887,.369,1.873,white,12)
   B(4.46,.108,3.147,16.904,.265,.126,side,6)
   for(let j=0;j<6;j++){
    const u=11.551-2.833*j
    bay(u,.161,3.548,1.233,.816,2,j!==1,2)
    if(j%2){
     // 一楼各小窗之间是带短风帽的圆出风口。
     const p0=u-1.295
     B(p0,.222,3.805,.586,.196,.355,frame)
     B(p0,.23,3.703,.368,.2,.556,frame)
     B(p0,.336,3.872,.439,.104,.229,0x242f34)
     B(p0,.362,3.753,.217,.066,.423,0x263239)
     for(let k=0;k<3;k++)B(p0,.415,3.849+k*.092,.356,.046,.034,0x768589)
    }
   }
   for(let u of [10.113,3.144,-2.476,-11.178]){
    at(u,back,PI,()=>{
     B(0,.037,.034,1.948,.196,3.263,steel)
     for(let s of duo){
      B(s*.459,.14,.086,.878,.083,3.131,0x748689)
      B(s*.459,.193,1.617,.707,.036,1.297,glass)
      B(s*.105,.223,1.044,.073,.151,.496,0xc1c6bf)
     }
     B(0,.249,3.331,2.133,.699,.163,0xb7bbb5,6)
     B(0,.241,.013,2.088,.686,.118,foot,12)
    })
    B(u,-4.435,.03,1.789,.169,2.876,0x63777a)
    B(u,-4.339,1.533,1.571,.099,1.173,glass)
   }
   for(let u of [-10.776,-4.519,.614,6.317,11.59]){
    B(u,-2.476,4.886,.194,5.548,.187,0xc5c8c3,6)
    B(u,-1.398,4.817,1.208,.311,.127,0xc1c9c8,6)
    B(u,-1.398,4.791,.948,.228,.057,0xf0eece,4,.476)
   }
   for(let u of [-7.813,7.748]){
    B(u,front+.159,5.15,.141,.135,5.992,0xc3c2b9,6)
    for(let y of [5.537,8.943,10.694])B(u,front+.15,y,.196,.249,.104,steel)
    B(u,.691,5.011,.148,1.117,.143,0xabaea7)
    if(u>0){
     B(u,.233,.072,.127,.146,5.043,0xa2a6a1)
     B(u,.22,-.013,.297,.271,.194,0x7f8179,12)
    }
   }
   // 立管在女儿墙下折出，管夹和弯头在立面上留下两道竖向阴影。
   B(.824,.238,4.719,16.241,.095,.113,0xa3a69e)
   for(let u of [-7.813,7.748]){
    B(u,front+.159,10.512,.232,.248,.264,0x9fa29c,6)
    B(u,front+.22,10.427,.171,.369,.112,steel)
    B(u,.196,4.355,.122,.136,.798,0x8b9897)
    B(u+.184,.211,4.325,.531,.153,.105,steel)
    B(u+.417,.186,4.219,.171,.164,.315,0x839397)
   }
   B(10.697,.131,-.011,2.655,.563,.216,foot,12)
   B(10.697,.153,.189,2.481,.244,2.971,0x405156,6)
   for(let i=0;i<3;i++){
    B(9.947+.748*i,.275,.284,.594,.057,2.69,glass)
    B(10.299+.748*i,.319,.212,.061,.124,2.899,steel)
   }
   B(10.714,.384,2.489,2.357,.088,.093,rim)
   // 低女儿墙后是一截退台，窗上可见通风机组和两层薄檐。
   B(2.259,-2.782,deck,10.39,3.74,2.469,0xd3d4cd,12)
   B(2.259,-2.775,deck+2.392,10.761,4.158,.244,0xb4b8b5,6)
   B(2.259,-2.774,deck+2.601,10.437,3.949,.137,0x6c7778,roofFelt)
   bay(.053,-.934,deck+.437,3.247,1.314,3,true,1)
   bay(3.731,-.933,deck+.518,.784,1.161,1,true,1)
   for(let u of [-1.538,.172,1.882]){
    B(u,-3.288,deck+2.735,1.609,1.489,1.393,0xaab3af,6)
    B(u,-2.537,deck+2.872,1.421,.076,1.098,0x49595e)
    for(let j=0;j<4;j++)B(u,-2.49,deck+2.951+j*.251,1.417,.069,.067,0x7e8887)
   }
   for(let u of [-10.123,-6.328,10.129]){
    B(u,-2.688,deck+.024,1.316,1.239,.44,0xb7b8ae,6)
    B(u,-2.688,deck+.426,1.463,1.37,.098,steel)
   }
  })
 }

 // 水箱不改底座和原有拼板。沿检修口两侧增加折边和浅蓝色金属搭接片。
 function waterCases(){
  for(let [x,z,n] of [[197.526,134.117,4],[197.011,139.831,3]]){
   at(x,z,-.104,()=>{
    const w=n*.961
    for(let u of [-.825,.847])B(u,0,2.119,.097,w-.12,.089,0xa1b1b4,6)
    for(let j=0;j<n;j++){
     const v=(j+.5-n*.5)*.961
     B(-.332,v,2.122,.699,.672,.032,j%2?0x9eb7c0:0x90a9b6,8)
     B(-.396,v-.326,2.142,.764,.066,.041,0xc3d4d6,8)
     B(-1.127,v,.488,.056,.051,1.366,0x77888d)
     for(let t of [.628,1.536])B(-1.155,v,t,.078,.132,.126,0x859ca1,6)
    }
    B(-1.124,0,1.997,.174,w-.091,.087,0x8e9b9d,6)
    B(-1.107,0,1.172,.144,w-.102,.072,0x889596,6)
    B(.397,w*.5-.42,2.115,.16,.146,.228,0x707d80)
    B(.396,w*.5-.42,2.336,.324,.276,.087,0x98a2a2,6)
   })
  }
 }
 // 原有步道在水箱前略变向。西侧的树带在岸墙内侧收起，中央的人行路留净宽。
 const walk=z=>z<130?193.224-.307*(z-89)/41:192.917-2.904*(z-130)/45.998
 const bank=z=>z<130?189.529-.351*(z-88.924)/41.076:189.178-3.033*(z-130)/45.993
 const edge=z=>-3.068+1.347*ease(clamp((z-137.32)/4.966,0,1))
 const grad=z=>ease(clamp(min(z-95.693,174.142-z)/3.878,0,1))
 const high=(t,z)=>.034+grad(z)*(.096-.043*abs(t-.52)*2)
 function path(){
  const zs=[96.009,98.074,100.003,103,106,109,112,115,118,120.88,123.211,125.091,127.236,130,
     132.45,134.9,137,139.08,140.77,142.655,144.618,146.75,149,151.38,153.665,156,158.37,
     160.633,163,165.43,167.833,170.177,172.219,174.041]
  const p=(t,z,off=0)=>[walk(z)+lerp(edge(z),2.764,t),high(t,z)+off,z]
  const draw=(a,b,c,d,ink,k=6)=>{
   const n=V(...d).sub(V(...a)).cross(V(...b).sub(V(...a))).normalize()
   const top=[a,b,c,d]
   face(top,[n.x,n.y,n.z],ink,k)
   // 对转弯处的石板和逐渐加宽的种植带各封边，低角度从侧面看也有厚度。
   for(let j=0;j<4;j++){
    const u=top[j],v=top[(j+1)%4],dx=v[0]-u[0],dz=v[2]-u[2],l=hypot(dx,dz)
    const y=ink===0x979384||ink===0x6d7849||ink===0x77894d?-.012:min(u[1],v[1])-.052
    face([u,v,[v[0],y,v[2]],[u[0],y,u[2]]],[dz/l,0,-dx/l],tint(ink,.75),k)
   }
  }
  for(let [lo,hi] of [[96.008,130],[130,174.044]]){
   const m=(lo+hi)/2
   groundKeep(walk(m)-.275,m,6.264,hi-lo+.133,atan2(walk(hi)-walk(lo),hi-lo))
  }
  for(let i=1;i<zs.length;i++){
   const z=zs[i-1],v=zs[i],a=z+.018,b=v-.018,n=z<141?4:3
   for(let j=0;j<n;j++){
    const l=j/n+.0035,r=(j+1)/n-.0035
    draw(p(l,a),p(r,a),p(r,b),p(l,b),[0xc6bda8,0xc8bfad,0xc2bba8,0xbfb9a7][(i*3+2*j)%4])
   }
   const L=p(0,z,-.037),R=p(1,z,-.037),S=p(1,v,-.037),T=p(0,v,-.037)
   draw(L,R,S,T,0x979384)
   for(let s of duo){
    const t=s<0?0:1
    const l=p(t,z),r=p(t,v)
    if(s===1&&((z>120&&z<127.26)||z>171.4))continue
    const cw=s<0?.138:.175,h=max(l[1],r[1])+.041
    stroke(l[0]+s*.052,z,r[0]+s*.052,v,-.012,cw,h+.012,0xada997,6)
   }
   if(z<139)continue
   // 护岸后种植带渐宽，树穴与石牙齐接。灯从树根一侧朝上打光。
   const soil=(k,z)=>[lerp(bank(z)+.467,walk(z)+edge(z)-.062,k),
     .076+grad(z)*(.057+.094*sin(k*PI)+.039*cos(.871*z)),z]
   for(let j=0;j<2;j++)draw(soil(.5*j,z),soil(.5*j+.5,z),soil(.5*j+.5,v),soil(.5*j,v),
     j===0?0x6d7849:0x77894d)
  }
  // 从河岸横穿架空层，向东接原有东12门前道路。
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){
   const x=196.606+1.663*i,z=124.35+j*1.36+(x-198)*.024
   B(x,z,-.009,1.634,1.328,.131-.044*abs(i-2.5)/2.5,(i+j)%2?0xbcb7a8:0xc3bba8,6,0,-.024)
  }
  for(let z of [105.911,117.816,134.116,155.988,170.142]){
   const x=walk(z)+2.412
   B(x,z,-.008,.441,1.112,.132,steel,6,0,z>130?-.063:-.0075)
   for(let j=-3;j<=3;j++)B(x-j*(z>130?.009:.001),z+.142*j,.119,.424,.074,.029,rim,6)
  }
 }
 function uplight(x,z,a,grade){
  at(x,z,a,()=>{
   B(0,0,-.013,.463,.339,grade+.097,0x515851,6)
   B(0,0,grade+.067,.345,.27,.118,0x353e3c)
   for(let s of duo)B(.159*s,0,grade+.136,.059,.167,.226,0x444945,6)
   B(0,0,grade+.209,.281,.248,.134,0x343e3d,6)
   B(0,.027,grade+.331,.216,.192,.037,0xffe4ae,4,.477)
   B(0,-.103,grade+.299,.328,.074,.153,0x313b38,6)
  })
 }
 // 细干分叉的沿河行道树。春梢稀，夏季围成连续树冠，冬季保留细枝。
 // 枝端稀疏时最上层小叶簇随下层收缩，避免春秋两季中间露出一截天空。
 function bankCrown(g,first,pt,thin=false){
  crownTips(g,first,pt,thin)
  if(flat||!thin)return
  const base=current.buds.get(first),cap=current.buds.get(first+11)
  if(base&&cap){
   cap.spring=min(cap.spring,base.spring)
   cap.autumn=min(cap.autumn,base.autumn)
  }
 }
 function bankTree(x,z,h,i){
  tree(x,z,h,.322+.046*(i%4),{crown:.746,evergreen:i===2||i===6,shape(g){
   const joint=[x,z,2.441+.294*cos(i*3.168)],tip=[x+.169*cos(i),z+.115*sin(2*i),h*.763]
   const ivoryBark=0xb6ae92,branch=0x857458,top=0x79694b
   const y=joint[2]
   B(x,z,.012,.368,.362,y+.013,0x867458)
   B(x,z,.124,.386,.373,1.459,ivoryBark)
   B(x,z,.052,.56,.524,.291,0x827258)
   overheadBar(...joint,...tip,.239,branch)
   for(let j=0;j<5;j++){
    const a=i*.839+j*2.398,c=cos(a),s=sin(a)
    const w=1.432+.639*sin(j*4.22+i)*.73
    const end=[x+w*c,z+w*1.012*s,h*(.619+.061*j+.033*sin(a))]
    const begin=[x+.024*j*cos(i),z+.019*j*sin(2*i),y+j*.532]
    const fork=[x+.55*w*c-.241*s,z+.55*w*s+.241*c,lerp(begin[2],end[2],.482)]
    const outer=[end[0]+.489*c,end[1]+.467*s,end[2]+.41]
    overheadBar(...begin,...fork,.16,j<2?ivoryBark:branch)
    overheadBar(...fork,...end,.106,top)
    overheadBar(...fork,...outer,.079,branch)
    if(!g.green)twigFork(...outer,a,.788,.071,j%2===0)
    const first=boxes.length,pigment=.261+.052*((i+j)%5),w0=1.801+.576*abs(sin(i*3.44+j))
    B(end[0],end[1],end[2]-.77,w0,w0*.917,1.795,0xd1d8c5,65,pigment)
    B(end[0]+.171*c,end[1]+.172*s,end[2]+.913,w0*.816,w0*.744,.702,0xe8edd8,65,pigment+.013)
    B(outer[0],outer[1],outer[2]-.422,1.246,1.318,.997,0xf1efd9,65,pigment-.087)
    bankCrown(g,first,end,j%2===0)
   }
   const f=boxes.length
   B(tip[0],tip[1],tip[2]-.831,2.551,2.816,2.814,0xd3dbca,65,.25)
   B(tip[0]+.051,tip[1]+.068,tip[2]+1.723,1.867,1.846,.939,0xe0e8cf,65,.312)
   crownTips(g,f,tip)
  }})
 }
 // 屋后透出两株较高的树冠。枝条从院内狭长空地向上伸，越过屋面后再展开。
 function tallTree(x,z,h,sign){
  tree(x,z,h,.358,{crown:.846,evergreen:sign<0,shape(g){
   const bark=0x644b32,branch=0x614832,dark=0x52412f
   const crotch=[x,z,h*.319],leader=[x+.193,z+.587*sign,h*.598],tip=[x+.36,z+3.446*sign,h*.881]
   B(x,z,-.016,.747,.756,h*.323,bark)
   B(x,z,-.014,.931,.972,.738,dark)
   overheadBar(...crotch,...leader,.593,bark)
   overheadBar(...leader,...tip,.438,branch)
   const bud=(pt,r,a,small)=>{
    const first=boxes.length,c=.188+.174*abs(cos(a*.716))
    B(pt[0],pt[1],pt[2]-.802,r,r*.976,r*.563,0xc0cbb6,65,c)
    B(pt[0]+.292*cos(a),pt[1]+.436*sin(a),pt[2]+r*.51-.758,r*.817,r*.81,r*.325,0xe0e6d4,65,c+.018)
    B(pt[0]+.847*cos(a),pt[1]+.942*sin(a),pt[2]-.458,r*.941,r*.741,r*.403,0xc5d4be,65,c-.036)
    bankCrown(g,first,pt,small)
   }
   for(let j=0;j<7;j++){
    const a=j*2.398+x,l=3.682+.871*cos(a*1.612),dx=cos(a),dz=sin(a)
    const t=.094*j
    const start=crotch.map((v,i)=>lerp(v,leader[i],t))
    const fork=[x+1.473*dx,z+1.494*dz+.24*sign,h*(.518+.024*j)]
    const slide=4.198*sign
    const end=[x+l*dx,z+l*dz+slide,h*(.722+.021*j+.023*cos(a))]
    const split=[end[0]+1.636*dx-.842*dz,end[1]+1.238*dz+.612*dx,end[2]+1.535]
    overheadBar(...start,...fork,.304,bark)
    overheadBar(...fork,...end,.202,branch)
    overheadBar(...end,...split,.15,branch)
    if(!g.green)twigFork(...split,a,1.981,.111,j%2===0)
    bud(end,4.265+.504*sin(a*2),a,false)
    bud(split,2.785+.47*cos(a),a+.291,true)
   }
   bud(tip,4.469,x,false)
  }})
 }
 // 低树后方的高乔木。树冠逐渐向河心倾斜，主枝越过原有低树才横向伸展。
 function rearTree(x,z,h,i){
  const t=h/(i===2?24:20),bark=0x66543c,dark=0x554632,tone=[.169,.214,.432][i]
  tree(x,z,h,tone,{crown:.692,evergreen:i!==2,shape(g){
   const start=[x,z,.344*h],center=[x-.341*t,z+.121*t,.641*h]
   const tip=[x-.714*t,z+.438*t,.876*h]
   B(x,z,-.018,t*.634,t*.637,h*.349,bark)
   B(x,z,-.017,t*.792,t*.793,.671,dark)
   for(let j=0;j<4;j++){
    const a=i*.781+j*1.592
    overheadBar(x,z,1.351*t,x+.646*t*cos(a),z+.698*t*sin(a),.041,.216*t,dark)
   }
   overheadBar(...start,...center,.476*t,bark)
   overheadBar(...center,...tip,.291*t,dark)
   function bud(pt,r,a,minor){
    const first=boxes.length,c=tone+.036*cos(a*2.147)
    B(pt[0],pt[1],pt[2]-.682*t,r,r*.943,r*.61,0xcbd4be,65,c)
    B(pt[0]+.279*t*cos(a),pt[1]+.372*t*sin(a),pt[2]+r*.539-.655*t,r*.748,r*.796,r*.342,0xe3eadb,65,c+.024)
    if(!minor)B(pt[0]+r*.285*cos(a),pt[1]+r*.232*sin(a),pt[2]-.515*t,r*.772,r*.808,r*.469,0xd6dfcc,65,c-.027)
    bankCrown(g,first,pt,minor)
   }
   for(let j=0;j<6;j++){
    const a=i*1.875+j*2.399,l=(3.192+.531*cos(a*1.45))*t,u=cos(a),v=sin(a)
    const begin=start.map((n,k)=>lerp(n,center[k],.125*j))
    const fork=[x+t*(.926*u-.139),z+t*(1.005*v+.123),h*((i===1?.636:.53)+.019*j)]
    const end=[x+l*u-.646*t,z+l*v+.459*t,max(i===1?13.67:13.09-.21*cos(a),h*(.665+.034*j+.031*sin(a)))]
    const split=[end[0]+t*(1.248*u-.651*v),end[1]+t*(1.318*v+.652*u),end[2]+1.133*t]
    overheadBar(...begin,...fork,.247*t,bark)
    overheadBar(...fork,...end,.176*t,dark)
    overheadBar(...end,...split,.121*t,dark)
    if(!g.green)twigFork(...split,a,1.718*t,.096*t,j%2===0)
    bud(end,t*(3.474+.412*sin(a*2.531)),a,false)
    bud(split,t*(2.472+.323*cos(a)),a+.41,true)
   }
   // 近屋一株常绿乔木由主枝中段展开，遮住屋顶与树列之间的天空。
   if(i===0){
    bud(center,4.586*t,2.716,false)
    bud(center.map((v,j)=>lerp(v,tip[j],.55)),4.424*t,.847,false)
   }
   bud(tip,3.561*t,i*1.153,false)
  }})
 }
 function riparian(){
  tallTree(204.566,113.106,23.431,1)
  tallTree(204.11,149.31,22.539,-1)
  for(let [i,z] of [147.423,151.75,155.813,159.946,164.375,168.362,172.147].entries()){
   const x=bank(z)+1.287+.092*cos(i*4.113)
   bankTree(x,z,8.626+.819*sin(1.349*i)+.441*cos(i*3.376),i)
   uplight(x-.22,z+.752,.281+.187*sin(i),.25)
   for(let j=0;j<4;j++){
    const v=z-.951-.249*j,u=x+.127*sin(j*2.772+i)
    B(u,v,.136,.244,.342,.242+.107*sin(i*4+j),j%2?0x647d36:0x526036,2,0,.38*j)
    B(u+.156,v,.199,.168,.178,.281+.126*sin(i+j),0x91a452,38,0,.712*i)
   }
  }
  // 原有支撑架保持不动，内侧灯基和矮草沿树列错开留空。
  for(let [x,z] of [[198.114,149.226],[202.886,155.744],[197.001,160.977],[201.847,166.162],[195.149,170.291]]){
   uplight(x-1.024,z-.572,1.154,.157)
   for(let j=0;j<5;j++){
    const a=x*.753+j*2.399,u=x+1.235*cos(a),v=z+1.192*sin(a)
    B(u,v,-.01,.422,.533,.435+.091*sin(a),0x587442,2,0,-a)
    B(u+.135*cos(a),v+.154*sin(a),.14,.313,.291,.428+.116*cos(a),0x779343,38,0,-a)
   }
  }
  rearTree(196.312,154.377,20.606,0)
  rearTree(194.761,165.332,18.189,1)
  rearTree(202.463,171.094,15.763,2)
 }
 riversideHouse()
 waterCases()
 path()
 riparian()
 seed=old
}

// 葑门桥，东吴桥南望。单孔钢梁外包浅拱，桥台内留出沿河步道。
// 桥位和纵坡按画面中的河宽缩绘，灯带采用可进入水面镜像的实体灯片。
function southArch(){
 const cx=152.5,cz=224,stone=0xbeb8aa,trim=0xded8c7,iron=0x465253
 const span=20.5,edge=4.46
 const arch=x=>5.824-.01135*x*x
 function deck(x){
  const d=abs(x)
  if(d<=span)return 7.032-.00227*d*d
  const run=x<0?14.5:20,t=(d-span)/run
  return lerp(deck(span),.053,ease(t))-.093*run*t*(1-t)*(1-t)
 }
 // Tapered courses share their exact station at each join.
 function course(a,b,z,w,lo,hi,lid,top,col,cap=col){
  const p=(x,y,s)=>[cx+x,y,cz+z+s*w*.5]
  const A=p(a,lo,-1),B=p(a,lo,1),C=p(b,hi,1),D=p(b,hi,-1)
  const E=p(a,lid,-1),F=p(a,lid,1),G=p(b,top,1),H=p(b,top,-1)
  const unit=(x,y)=>{let d=hypot(x,y);return [x/d,y/d,0]}
  landQuad(E,F,G,H,unit(lid-top,b-a),cap,6)
  landQuad(A,D,C,B,unit(hi-lo,a-b),col,0)
  landQuad(A,E,H,D,[0,0,-1],col,0)
  landQuad(B,C,G,F,[0,0,1],col,0)
  if(a===-35||a===-21.5||a===24.7)landQuad(A,B,F,E,[-1,0,0],col,0)
  if(b===40.5||b===21.5||b===-24.7)landQuad(D,H,G,C,[1,0,0],col,0)
 }
 function strip(a,b,z,h,q,t,v){
  const n=max(1,ceil(abs(q-h)/(t*.85))),dx=(b-a)/n
  for(let j=0;j<n;j++){
   const f=(j+.5)/n
   B(lerp(a,b,f),z,lerp(h,q,f)-t*.5,dx-.009,.079,t,0xf6e6c0,82,v)
  }
 }
 at(cx,cz,0,()=>{
  const nodes=[-35,-32.981,-30.46,-27.78,-24.7,-21.5]
  for(let j=-7;j<=7;j++)nodes.push(j*span/7)
  nodes.push(21.5,24.7,28.58,32.25,35.56,38.38,40.5)
  current.quayDecks=[{ps:nodes.map(u=>[cx+u,cz]),w:2*edge,deck:nodes.map(deck)}]
  // Steel box below the roadway. No water piers or columns in the channel.
  B(0,0,5.942,24.4,7.82,.54,0x666968)
  for(const s of duo){
   B(s*16.35,0,5.279,8.3,7.82,.775,0x646a68)
   B(s*21,0,-.23,1,8.56,5.802,0x938f83)
   B(s*23.1,0,3.537,3.2,8.56,.267,0x868479)
   for(let z of [-3.42,0,3.42])B(s*23.1,z,3.486,2.45,.132,.074,0xffedb7,82,.485)
  }
  for(let j=1;j<nodes.length;j++){
   const a=nodes[j-1],b=nodes[j],h=deck(a),q=deck(b),x=(a+b)/2,d=abs(x)
   course(a,b,0,2*edge,h-.659,q-.659,h,q,stone,0x797b7e)
   if(d>21.5){
    const low=d<24.7?3.704:-.769
    course(a,b,0,8.504,low,low,h-.639,q-.639,j%2?0xa19e93:0xaba89c)
   }
   const cross=(z,w,y,col)=>{
    const p=(u,r,side)=>[cx+u,r+y,cz+z+side*w/2],len=hypot(q-h,b-a)
    landQuad(p(a,h,-1),p(a,h,1),p(b,q,1),p(b,q,-1),[(h-q)/len,(b-a)/len,0],col,6)
   }
   cross(0,.081,.019,0xe6c785)
   for(const s of duo){
    cross(2.894*s,.091,.022,0xe1ded0)
    course(a,b,s*3.817,1.308,h-.058,q-.058,h+.147,q+.147,0x918d84,stone)
    const r=s*4.241
    overheadBar(a,r,h+1.524,b,r,q+1.524,.119,iron)
    overheadBar(a,r,h+.465,b,r,q+.465,.092,iron)
    const n=ceil((b-a)/.47)
    for(let k=1;k<n;k++)B(lerp(a,b,k/n),r,lerp(h,q,k/n)+.454,.064,.066,1.087,iron)
    if(d<22)strip(a,b,s*4.497,h-.271,q-.271,.19,.893)
    if(d>=24.7&&d<35&&min(h,q)>.396){
     const side=s*4.297
     B(x,side,-.091,.338,.212,(h+q)*.5-.513,0x908d82)
     B(x,side,.125,b-a-.064,.192,.221,0xb7b2a2)
    }
   }
  }
  for(const s of duo){
   for(const x of nodes){
    const y=deck(x),z=s*4.241
    B(x,z,y+.126,.326,.344,1.589,stone)
    B(x,z,y+1.666,.423,.411,.139,trim)
    if(abs(x)<29)B(x,z+s*.177,y+.384,.231,.057,1.252,0xf4e3c2,82,.834)
   }
   if(s<0){
    for(let i of [-6,2,6]){
     const x=i*span/7,z=s*4.24,h=deck(x),high=i===2?7.88:5.333
     B(x,z,h+1.807,.187,.183,high-1.825,0x394746)
     B(x,z,h+high-.215,.473,.447,.115,0x5e5a4c)
     B(x,z,h+high-.112,.418,.417,.428,0xfff3d0,82,i===2?.956:.74)
     B(x,z,h+high+.311,.571,.561,.129,0x3b463f)
     const bulb=[cx+x,h+high+.102,cz+z]
     if(i===2)current.archLight=bulb
     lamps.push([...bulb,i===2?13.494:8.328])
    }
   }
   // Shallow arch rings, with the short secondary arches recessed behind them.
   for(let i=-14;i<14;i++){
    const a=span*i/14,b=span*(i+1)/14,h=arch(a),q=arch(b)
    course(a,b,s*4.113,.568,h,q,h+.516,q+.516,stone,trim)
    strip(a,b,s*4.431,h+.243,q+.243,.183,.787)
   }
   for(const side of duo){
    for(let i=0;i<4;i++){
     const x=side*(10.25+span*i/7),y=deck(x)-.824,t=arch(x)+.316
     const w=2.456,bottom=max(t,y-.981)
     B(x,s*4.023,y-.148,2.901,.424,.318,0xaaa497)
     B(x,s*4.003,bottom,w,.574,y-bottom,0x756f64)
     B(x,s*4.307,bottom,w-.173,.062,(y-bottom)*.647,0xf0ce9c,82,.507)
     B(x,s*4.307,bottom+(y-bottom)*.647,w*.626,.062,(y-bottom)*.238,0xf4dfbd,82,.736)
     const u=x+side*1.449,v=arch(u)+.321
     B(u,s*4.064,v,.346,.537,deck(u)-.849-v,0xc9c2b0)
    }
    B(side*21,s*4.312,-.18,.953,.234,5.528,0xaaa596)
    B(side*21,s*4.388,1.65,1.12,.272,.379,trim)
    B(side*23.1,s*4.303,3.529,3.46,.16,.251,trim)
    B(side*23.1,s*4.394,3.583,3.18,.066,.117,0xffe4b6,82,.65)
    B(side*24.903,s*4.298,-.1,.41,.224,4.035,0xc6bfad)
    B(side<0?-35.43:42.47,s*4.252,-.085,side<0?.799:3.887,.329,.268,stone)
   }
  }
 })
}

// 南望葑门桥。东边的岸墙接东区宿舍，西边的小路在支河上跨过一段石涵。
// 两岸灯、杆座和倒影均依附岸线，不把亮色铺在河面上。
function southPromenade(){
 const saved=seed
 seed=7153309
 const W=moatWest,E=moatEast,sand=0xb3ac9d,iron=0x433f3b,gray=0x777470
 // 临水一侧只做低石墙，压顶的短缝在外立面也可见。
 function wall(line,a,b,s){
  shoreSegments(shoreLine(line,a,b),(len,i)=>{
   const n=max(1,round(len/2.64)),L=len/n
   B(len/2,s*.134,-.174,len+.06,.614,.619,0x797976,stone)
   B(len/2,-s*.149,.115,len+.075,.101,.149,0x4a4844,cornice)
   for(let j=0;j<n;j++){
    const u=L*(j+.5)
    B(u,s*.096,.422,L-.022,.547,.389,(j+i)%3?0x9a9890:0x999790,stone)
    B(u,s*.096,.808,L-.018,.703,.156,sand,cornice)
   }
  })
  const n=round((b-a)/5.889)
  for(let j=0;j<n;j++){
   const z=lerp(a,b,(j+.553)/n)
   if(s<0&&z<204)continue
   riverSconce(shoreX(line,z)-s*.277,z,s,atan2(shoreX(line,z+.25)-shoreX(line,z-.25),.5))
  }
 }
 wall(W,108.49,246.56,-1)
 wall(E,175.993,249.831,1)
 // 从南侧桥洞下穿行的步道与石护岸共用转折点。
 const eastPath=shoreLine(E,175.993,249.321,2.54)
 track(eastPath,4.12,'#867c73')
 track(eastPath,3.91,'#acaba3')
 track(eastPath,3.59,'#b4ac9c',[1.83,.106])
 for(let z of [112.162,129.5,147.1,164.821,181.672,201.79,234.76]){
  const x=shoreX(W,z),a=atan2(shoreX(W,z+.32)-shoreX(W,z-.32),.64)
  at(x-.782,z,a,()=>{
   B(0,0,.068,.413,.416,.35,iron)
   B(0,0,.419,.263,.256,.749,0x554e43)
   B(0,0,1.141,.125,.124,4.093,0x343839)
   at(0,0,0,()=>{
    B(0,0,4.653,.206,.212,.102,0x4e4a43)
    B(.482,0,4.31,1.438,.107,.119,iron)
    B(1.027,0,4.045,.071,.059,.278,iron)
    B(1.027,0,3.954,.428,.429,.123,iron)
    B(1.027,0,3.842,.617,.606,.131,0x51433a)
    B(1.027,0,3.211,.476,.476,.648,0xfff3d5,82,.942)
    B(1.027,0,3.137,.565,.56,.091,iron)
    B(1.027,0,3.071,.252,.226,.078,0x776454)
    for(const u of duo)for(const v of duo)B(1.027+u*.227,.232*v,3.183,.045,.045,.682,0x624738)
    const [lx,lz]=dot(1.027,0)
    lamps.push([lx,4.084,lz,7.82])
   },.565)
  })
  if(z>=216)continue
  for(let j=0;j<4;j++){
   const zz=z+j*.791
   B(shoreX(W,zz)-4.103,zz,.081,.263,.76,.356,0x928c7c,stone)
  }
 }
 // 台基跨过来自小河的支流，西侧留出水口。
 const run=shoreLine(W,183.87,198.17,-2.33)
 current.quayDecks.push({ps:run,w:4.586,deck:run.map(()=>.062)})
 shoreSegments(run,(len,i)=>{
  B(len*.5,0,-.24,len+.415,4.59,.302,0x686661,stone)
  B(len*.5,-2.218,.074,len+.122,.276,.37,gray,stone)
  B(len*.5,-2.218,.444,len+.131,.413,.127,sand,6)
  B(len*.5,-2.218,.578,len+.152,.052,.817,iron,52,.236)
  B(len*.5,-2.218,1.348,len+.112,.107,.096,iron)
  for(let j=0;j<3;j++)B(len*j/2,-2.216,.462,.173,.175,.978,0x514f4e)
 })
 // 近处保留一段校园内的围栏，弯道之后换成低矮的灌木。
 moatParapet(shoreLine(W,100,109.57,-4.666),2.303,true)
 for(let j=0;j<37;j++){
  const z=111.201+j*1.133,x=shoreX(W,z)-5.937-.388*cos(z)
  if(abs(z-132.26)<2.82)continue
  bush(x,z,1.904+.511*sin(1.139*z))
 }
 for(let i=0;i<31;i++){
  const z=112.864+i*2.287
  if(abs(z-132.26)<2.683)continue
  const x=shoreX(W,z)-4.947
  B(x,z,.075,.413,2.25,.237,0x8f8a78,stone)
  B(x,z,.311,.604,2.233,.599+.286*sin(1.97*z),i%3===0?0x617c3b:0x4f733f,pine)
 }
 for(const [z,h,r] of [[115.365,10.44,.671],[122.397,14.212,.912],
                              [128.712,9.489,.658],[139.621,12.764,.854],
                              [146.639,13.267,.778],[151.987,9.247,.593]]){
  const x=shoreX(W,z)-6.879
  tree(x,z,h,.367+.091*sin(z),{trunk:.642,crown:r})
 }
 // 从东吴桥上看，西岸白色山墙隐在树冠之间。
 for(let [x,z,h,t,w] of [[146.15,105.814,11.71,.34,.84],[142.71,115.94,15.58,.53,.91],
    [139.25,121.79,13.73,.56,.85],[138.51,127.47,11.07,.59,.85],
    [138.972,138.64,14.65,.448,.67],[138.948,150.883,13.23,.531,.71],
    [139.037,158.21,16.214,.545,.76],[137.72,164.84,14.8,.73,1.12],
    [136.72,170.692,18.7,.3,.95],[138.22,177.319,13.1,.661,.963],
    [136.964,184.272,16.169,.463,.959]]){
  tree(x,z,h,t,{trunk:.63,crown:w})
 }
 for(let j=0;j<35;j++){
  const z=111.415+2.173*j,x=z<125?139.861+.428*(122-z):138.829
  if(abs(z-132.26)<2.45||abs(z-119.146)<1.33)continue
  bush(x,z,1.392+.400*sin(z*.473))
 }
 // 绿化从楼后转入葑门桥桥台。水湾上方留出视线和桥洞。
 for(let [line,dir,a,b] of [[W,-1,199,211.65],[E,1,177.3,211.525],[W,-1,235.881,242.143],[E,1,235.443,240]]){
  let n=ceil((b-a)/4.15)
  for(let i=0;i<n;i++){
   let z=lerp(a,b,(i+.341)/n),x=shoreX(line,z)+dir*(6.12+.473*sin(z))
   tree(x,z,10.43+3.23*cos(i*2.29)+1.38*sin(i*.729),.52+.218*sin(.883*z),{crown:1.23,trunk:.651})
   if(i%2)tree(x+dir*4.53,z+.13,16.61+4.2*sin(z),.311,{crown:1.216,trunk:.681})
   for(let j=line===E&&a===177.3&&i===0?0:-2;j<=2;j++)bush(shoreX(line,z+j*.73)+dir*(5.385+.106*sin(j)),z+j*.73,1.453+.228*sin(j+z))
  }
 }
 // 北岸林带和弯颈灯错开，从东吴桥上能看见树根下面的一截冷色路面。
 for(const [x,z,h,k,w] of [[145.891,47.401,17.8,.541,1.026],
     [146.916,54.783,16.8,.42,.991],[140.039,36.017,19.153,.683,1.17],
     [138.179,26.513,18.176,.395,1.071],[139.023,15.882,16.813,.364,.964],
     [194.457,18.141,10.149,.638,.893],[196.297,53.311,12.33,.396,1.036]]){
  tree(x,z,h,k,{crown:w,trunk:.68,strict:true})
 }
 // 南侧临水高灯与西岸的暖色悬灯分开设置。
 current.farLights=[current.archLight]
 for(let [x,z,dir,h]of[[143.147,192.5,1,13.967],[182.08,191.343,-1,12.297],[186.677,207.181,-1,8.852]]){
  B(x,z,0,.567,.559,.732,0x6f6a5d,stone)
  B(x,z,.725,.172,.166,h-.735,iron)
  B(x+.427*dir,z,h-.161,1.017,.102,.124,iron)
  B(x+.934*dir,z,h-.278,.937,.604,.18,0x514d44)
  B(x+.937*dir,z,h-.409,.858,.549,.155,0xffeab5,82,.98)
  lamps.push([x+.934*dir,h-.311,z,12.4])
  if(current.farLights.length<2)current.farLights.push([x+.937*dir,h-.324,z])
 }
 seed=saved
}
function riverSconce(x,z,side,angle){
 at(x,z,angle,()=>{
  B(0,0,.183,.323,.537,.354,0x5f584b,stone)
  B(-side*.122,0,.432,.261,.501,.224,0xffe3a1,82,.662)
  B(-side*.113,0,.632,.334,.592,.094,0x423930)
 })
 const lx=x-side*.214*cos(angle),lz=z+side*.214*sin(angle)
 ;(current.quayLights??=[]).push([lx,.544,lz,side])
 lamps.push([lx,.544,lz,3.94])
}

// 只画临河的一进。香樟掩着矮墙，门洞、排水口和路灯在树池之间。
function fengmenTrees(){
 const saved=seed
 seed=735652
 const granite=0xb3afa2,edge=0x8b8a81,dark=0x4d5653
 function fence(x,u,z){
  let n=ceil((u-x)/3.478),d=(u-x)/n
  B((x+u)/2,z,.033,u-x,.324,.325,edge,stone)
  B((x+u)/2,z,.358,u-x,.399,.183,granite,6)
  for(let j=0;j<=n;j++){
   const c=x+j*d
   B(c,z,.378,.424,.424,1.32,0xc8c6bc,12)
   B(c,z,1.694,.532,.533,.129,0x626663,6)
   B(c,z,1.819,.45,.457,.092,0x464a48)
   if(j===n)break
   B(c+d/2,z,.54,d-.361,.063,.915,dark,52,.207)
   B(c+d/2,z,1.453,d-.386,.105,.079,dark)
   B(c+d/2,z,.558,d-.386,.115,.09,edge)
  }
 }
 fence(193.546,211.264,190.783)
 fence(217.86,240.203,190.783)
 // 老桥头的口袋绿地。树下的土面比围石低，南沿留出通行位置。
 for(let [x,z] of [[201.154,198.382],[212.436,200.518],[227.947,200.942],
                   [196.601,210.108],[208.293,210.412],[221.924,210.431],[229.329,210.414]]){
  const b=2.489
  B(x,z,.037,4.856,4.862,.192,0x726851,103)
  for(let side of duo){
   B(x+side*b,z,.041,.244,5.244,.314,granite,12)
   B(x,z+side*b,.041,4.76,.244,.314,granite,12)
   for(let j=-1;j<=1;j++){
    const r=.336+.113*sin(x+j*3.045)
    B(x+j*1.421,z+side*1.689,.19,1.61,.871,.572+r,j===0?0x527440:0x6a813b,pine)
   }
  }
  tree(x,z,10.139+2.086*sin(x*2.43),.288+.18*cos(x),{trunk:.731,crown:.973})
 }
 for(let [x,z,h]of [[122.422,232.549,12.038],[118.109,239.249,11.285],[110.984,245.188,8.765],
   [188.757,232.531,9.33],[196.217,237.968,11.533],[201.126,231.924,12.362],
   [213.124,234.513,13.427],[221.481,232.241,8.916],[230.768,232.986,11.544],
   [239.321,232.766,9.81],[255.039,230.621,12.144],[257.168,213.919,11.338],
   [259.764,206.781,16.013],[266.143,200.243,13.943],[270.642,204.542,10.27]]){
  tree(x,z,h,.434+.266*sin(x),{crown:1.05,trunk:.774})
  bush(x+.848,z-1.1,1.889);bush(x+.985,z+1.111,1.472)
 }
 for(const [x,z,a] of [[121.194,233.316,PI],[197.49,229.219,H],[208.5,218.714,-H],
    [228.827,228.964,H],[240.621,208.187,0],[253.619,209.445,PI],[106.16,247.408,-PI*.767],[70.663,260.073,H]]){
  moatRoadLamp(x,z,a)
 }
 // 路口的斜切缘石、阻车桩和上窄下宽的灯座。
 for(let [x,z] of [[239.664,216.923],[252.745,216.626],[238.526,228.871],[252.275,228.271]]){
  for(let i=-1;i<=1;i++){
   let u=x+.751*i
   B(u,z,.066,.262,.298,.333,edge,stone)
   B(u,z,.385,.19,.186,.504,0x474944)
   B(u,z,.712,.192,.193,.095,0xe4bb73)
  }
 }
 seed=saved
}


// 东岸小坪，保持旧图上的浅绿色。下浮桥的金属踏板搭在石座上，
// 背后小坪做成两面排水的缓坡。分缝、格栅和草边按步行视角估绘。
function quayLanding(){
 const saved=seed
 seed=6190371
 const gray=0xaaa799, coping=0xd0cbbc,steel=0x434e50,unit=0x848781
 const mx=201.835,mz=31.29,angle=.103,lo=-10.14,hi=9.612,edge=5.447,nx=10,nz=6
 groundKeep(mx-.25,mz,22.87,11.998,angle)
 at(mx,mz,angle,()=>{
  const grade=v=>.155-.0093*abs(v)
  function pt(x,z,y=grade(z)){
   const [p,q]=dot(x,z)
   return [p,y,q]
  }
  function panel(x,u,z,v,k){
   const a=pt(x,z),b=pt(x,v),c=pt(u,v),d=pt(u,z)
   const tilt=(a[1]-b[1])/(v-z),length=hypot(1,tilt)
   landQuad(a,b,c,d,[tilt*sin(angle)/length,1/length,tilt*cos(angle)/length],k,6)
   const base=.013
   landQuad(a,pt(x,z,base),pt(x,v,base),b,[-cos(angle),0,sin(angle)],0x637d71,0)
   landQuad(b,pt(x,v,base),pt(u,v,base),c,[sin(angle),0,cos(angle)],0x588575,0)
   landQuad(c,pt(u,v,base),pt(u,z,base),d,[cos(angle),0,-sin(angle)],0x577871,0)
   landQuad(d,pt(u,z,base),pt(x,z,base),a,[-sin(angle),0,-cos(angle)],0x62766e,0)
  }
  B((lo+hi)/2,0,.004,hi-lo+.019,edge*2+.013,.037,0x52665f)
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const x=lerp(lo,hi,i/nx),u=lerp(lo,hi,(i+1)/nx),z=lerp(-edge,edge,j/nz)
   panel(x+.011,u-.011,z+.012,z+2*edge/nz-.012,[0x749e90,0x76a494,0x76a294,0x78a195,0x74a393][(i*3+j*4+i*j)%5])
  }
  // 南北两条浅沟。每组格栅单独收边，中段和屋檐下各留检修口。
  for(let side of duo)for(let i=0;i<nx;i++){
   const u=lerp(lo,hi,(i+.5)/nx),w=(hi-lo)/nx,z=side*(edge+.142)
   B(u,z,.022,w-.013,.272,.061,steel)
   B(u,z+.202*side,.024,w-.017,.145,.094,coping)
   for(let k=-3;k<=3;k++)B(u+k*w/7,z,.081,.111,.243,.023,unit)
   if(i===4||i===8)B(u,z,.083,.223,.258,.03,gray)
  }
  B(lo-.166,0,.023,.318,edge*2+.017,.112,coping)
  B(hi+.146,0,.023,.271,edge*2+.017,.111,gray)
 })
 // 石路从远岸延伸至码头，转角处的铺石保留实际边厚。扶栏在栈桥处断开。
 const E=moatEast
 for(const [a,b,w] of [[9.939,25.514,3.193],[25.514,39.346,1.637],[39.346,61.683,1.94]]){
  const path=shoreLine(E,a,b,w/2+.269)
  shoreSegments(path,len=>{
   const n=ceil(len/1.43),step=len/n
   for(let k=0;k<n;k++){
    const t=(k+.5)*step,[x,z]=dot(t,0)
    groundKeep(x,z,step+.062,w+.046,A)
    B(t,0,.019,step-.027,w,.102,k%4===1?0xb8b5a9:0xc1bdb1,6)
    if(z<31.91||z>35.575){
     B(t,w*.5-.116,.122,step-.019,.206,.037,unit,6)
     B(t,-w*.5+.101,.121,step-.019,.18,.031,gray)
    }
   }
  })
 }
 // 一枚带四道白色束带的救生圈，放在靠岸护栏内，给跳板留足宽度。
 const x=shoreX(E,31.47)+.323
 at(x,31.47,.021,()=>{
  B(.053,0,.215,.165,.162,1.527,steel)
  B(.043,0,1.614,.176,.95,.087,steel)
  B(.043,0,1.686,.261,1.056,.091,gray)
  for(let j=0;j<16;j++){
   const a=j*TAU/16,b=a+TAU/16
   const c=j%4===0?0xf2ecce:0xc85d29
   overheadBar(.18,cos(a)*.418,1.094+sin(a)*.418,.18,cos(b)*.418,1.094+sin(b)*.418,.143,c)
  }
 })
 // 护岸上缘的地被随石路收窄，东吴桥的螺旋引桥前留出一段草地。
 for(let [x,z,h] of [[198.694,18.35,12.089],[205.437,21.131,10.397],[208.392,41.188,9.211]]){
  tree(x,z,h,.46+.108*sin(z),{trunk:.591,crown:.866,strict:true})
 }
 for(let z of [13.74,15.296,16.7,18.48,20.043,21.581,23.401,40.098,41.374,42.71,56.707,58.141,59.318]){
  const x=shoreX(E,z)+(z<25?4.762:3.101)
  bush(x,z,1.851+.315*sin(z))
 }
 seed=saved
}

// The walk camera can see past the edge of the illustration, especially
// through the southern span. The following low-detail reaches are scenery,
// estimated from the view down the canal. They don't add land to the plan.
function riverBeyond(){
 const start=boxes.length
 function bend(line,side){
  const bits=[0x527535,0x416631,0x688141,0x536d35]
  for(let i=1;i<line.length;i++){
   const [x,z]=line[i-1],[tx,tz]=line[i]
   const length=hypot(tx-x,tz-z),angle=atan2(z-tz,tx-x)
   at((x+tx)/2,(z+tz)/2,angle,()=>{
    B(0,1.814*side,-.61,length+.474,3.643,1.264,0x76716a,stone)
    B(0,1.799*side,.654,length+.263,3.693,.211,0xb6b3a8,6)
    const verge=i===1?6.331:17.917
    B(0,(2.333+verge*.5)*side,-.612,length+1.84,verge,1.255+i*.028,0x7d9863)
    B(0,.262*side,.847,length+.125,.103,.73,0x484c4d,52,.214)
    B(0,.284*side,1.53,length+.216,.169,.124,0x5d6163)
    const count=ceil(length/5.16)
    for(let j=0;j<count;j++){
     const d=(j+.392)*length/count-length*.5,l=j+5*i+(side>0?13:0)
     B(d,.291*side,.816,.224,.276,1.031,0x727b73)
     if(i<3||j%2===0)B(d,.024*side,.318,.519,.221,.208,0xeddbaa,82,.294+.252*cos(l))
     // Silhouettes in overlapping tiers alongside the towpath.
     const h=7.28+3.119*sin(l*1.466)+i*.684,k=side*(6.884+1.64*sin(l*1.194)),r=4.74+.909*cos(l)
     if(j%5!==1||i>1){
      B(d,k,.642,.662,.659,h*.655,0x554337)
      B(d,k,h*.515,r+1.148,r,h*.45,bits[l%4],2,0,.127*cos(l))
      B(d-.538,k+.774,h*.889,r*.721,r*.868,h*.238,bits[(l+1)%4],2,.2)
     }
     if(j%4===1){
      const outward=side*3.213
      B(d,outward,.677,.184,.178,4.7,0x514d49)
      B(d,outward,5.111,.698,.662,.845,0xffdfa5,82,.631)
      B(d,outward,5.952,1.119,.876,.194,0x4c4c4d)
     }
    }
   })
  }
 }
 // Follow the cut edge of the campus exactly. Using the same river stations
 // for the two banks and the stream avoids open seams beneath the bridge.
 const f={p:[],n:[],c:[],code:[],uv:[],i:[]}
 const height=(p,level)=>p.map(([x,z,y=level])=>[x,y,z])
 // The same turf shader runs across the join. Give the larger faces a
 // shallow ridge without moving any of the shared edges along the quay.
 function grass(ps){
  const first=f.i.length
  face(height(ps,0),[0,1,0],0xa9ca6d,20,f,-6)
  const triangles=f.i.splice(first)
  const pos=i=>new T.Vector3().fromArray(f.p,i*3)
  for(let i=0;i<triangles.length;i+=3){
   const a=triangles[i],b=triangles[i+1],c=triangles[i+2]
   const A=pos(a),B=pos(b),C=pos(c)
   const flat=Math.abs((B.x-A.x)*(C.z-A.z)-(C.x-A.x)*(B.z-A.z))
   if(flat<55){f.i.push(a,b,c);continue}
   const p=A.clone().add(B).add(C).multiplyScalar(1/3)
   const rise=flat/max(A.distanceTo(B),B.distanceTo(C),C.distanceTo(A))
   const j=f.p.length/3
   f.p.push(p.x,p.y+min(.427,rise*.029)*(.69+.293*sin(p.z*.17)),p.z)
   f.c.push(.663,.792,.427,20);f.code.push(0,-6);f.n.push(0,1,0)
   f.uv.push((p.x-current.cx)/current.texSize+.5,.5-(p.z-current.cz)/current.texSize)
   f.i.push(a,b,j,b,c,j,c,a,j)
  }
 }
 const stream=ps=>face(height(ps,-.001),[0,1,0],0x369da5,7,f,-4)
 const border=current.border
 function boundary(x1,x2){
  const a=border.findIndex(v=>v[0]===x1),b=border.findIndex(v=>v[0]===x2)
  return a<b?border.slice(a,b+1):border.slice(b,a+1).reverse()
 }
 const south=(line,x1,x2)=>{
  const [[x,z],[u,v]]=boundary(x1,x2)
  let h=z
  for(let i=0;i<5;i++)h=z+(v-z)*(shoreX(line,h)-x)/(u-x)
  return [shoreX(line,h),h]
 }
 const sw=[south(moatWest,126.274,150.512),[126.705,252.446],[120.441,268.65],[105.241,289.558],[95.806,315.785],[102.453,344.083],[128.328,371.65],[158.197,393.868]]
 const se=[south(moatEast,180.434,150.512),[168.61,252.143],[165.76,271.51],[153,302.62],[151.43,316.528],[160.324,334.441],[194.563,370.625]]
 const nw=[[shoreX(moatWest,-686),-686],[147.343,-690.843],[147.751,-718.83],[157.191,-743.26],[175.412,-772.722],[192.531,-784.86],[237.901,-817.858]]
 const ne=[[shoreX(moatEast,-686),-686],[216.374,-690.711],[216.826,-710.411],[218.381,-736.28],[219.994,-764.51],[222.914,-795.857]]
 grass([...sw,[190,425,2.441],[12.239,425,1.7],...boundary(12,126.274)])
 grass([...se,[258,358,1.35],[266.5,295,.57],...boundary(264.677,180.434)])
 stream([...sw,...se.slice().reverse(),[150.512,250.894]])
 grass([...nw,[120,-842,.47],[8,-865,.48],...boundary(-55,142)])
 grass([...ne,[245,-800],[245,-705],[226,-686]])
 stream([...nw,...ne.slice().reverse()])
 grass([...boundary(266.5,293),[400,-164,1.3],[420,-624,2.72]])
 // Finish the tops and the river-facing masonry of the four joins with a
 // gently sloping stone landing before the higher promenade starts.
 function landing([a,b],dir){
  const p=(q,d,h)=>[q[0]+dir*d,h,q[1]]
  const up=(u,v,s,col)=>{
   let ps=[p(a,u,.037),p(a,v,.037),p(b,v,s),p(b,u,s)]
   if(dir*(b[1]-a[1])>0)ps.reverse()
   face(ps,[0,1,0],col,6,f)
  }
  up(0,3.76,.867,0xb2ae9f)
  let ps=[p(a,0,-.212),p(a,0,.037),p(b,0,.867),p(b,0,-.212)]
  if(dir*(b[1]-a[1])>0)ps.reverse()
  face(ps,[-dir,0,0],0x858480,stone,f)
  for(const h of [.118,.691])overheadBar(lerp(a[0],b[0],.048)+dir*.294,lerp(a[1],b[1],.048),h+.22,b[0]+dir*.294,b[1],h+1.01,.119,0x4b5551)
  for(let j=0;j<3;j++){
   const t=(j+.112)/3
   B(lerp(a[0],b[0],t)+dir*.297,lerp(a[1],b[1],t),.041+.83*t,.149,.154,.878,0x525955)
  }
 }
 for(let [line,dir]of [[sw,-1],[se,1],[nw,-1],[ne,1]]){
  landing(line,dir)
  bend(line.slice(1),line[0][1]>0?-dir:dir)
 }

 // Hipped and stepped roof lines break up the skyline. Only a handful
 // of windows face the river at this hour, leaving the channel dark.
 function block(x,z,w,d,h,i,face=1){
  const body=[0xc6c1b2,0xbcbab6,0xd3cdbf,0xd0cbbf][i%4]
  B(x,z,-.621,w,d,h+.621,body)
  B(x,z,h,w+.76,d+.73,.606,0x545454,5)
  if(i%4===1){
   B(x+.12*w,z,h+.593,w*.435,d*.778,h*.161,0x99988d)
   B(x+.12*w,z,h*1.161,w*.497,d*.828,.763,0x64646a,5)
  }else{
   for(let j=0;j<3;j++)B(x,z,h+.572+j*.762,w*(.964-.121*j),d*(.789-j*.218),.776,0x534d4e,5)
  }
  // End bays, stairwell glass and the narrow ledges on each floor can
  // also be seen obliquely from the towpath nearer the bend.
  const floors=max(2,floor(h/3.2)),step=h/floors
  const dir=x<(z>0?145:168)?1:-1
  const edge=x+dir*w*.5
  B(edge-dir*.048,z,.135,.296,d+.683,.419,0x837f72,6)
  const count=clamp(floor(d/3.6),2,5)
  for(let r=0;r<floors;r++){
   const base=r*step
   const plate=i%3===0&&r%2===1
   B(edge+dir*.061,z,base+step-.376,plate?.784:.314,d+.464,.237,plate?0xc2bbb0:0xe8decb,6)
   for(let j=0;j<count;j++){
    const zz=z+d*((j+.5)/count-.5),stair=j===count-1&&i%4<=1
    const on=(r+1)*7+(i+1)*17+j*5
    const lit=on%29===2&&r>0
    B(edge+dir*.036,zz,base+(stair?.583:.896),.193,stair?.964:1.731,stair?1.717:1.457,
      lit?0xcdd9df:stair?0x6e817e:0x4c5f6b,lit?82:0,on%2===0?-.43:.422)
    if(r===0||stair||on%3===2)
     B(edge+dir*.117,zz,base+.746,.429,stair?1.27:2.11,.142,0xc9c6b9,6)
   }
  }
  if(z<0&&x>270){
   B(edge-.23,z,.094,.772,d+.971,.563,0x938e7f)
   B(edge-.764,z-d*.226,.644,1.622,2.623,3.25,0xb4b1a5)
   B(edge-1.582,z-d*.226,.673,.067,1.833,2.561,0x4c585e)
   B(edge-1.15,z-d*.226,3.64,2.712,3.251,.384,0x7e7c72,6)
  }

  const bays=clamp(floor(w/3.549),2,11)
  for(let r=0;r<min(5,floor(h/3.4));r++){
   const y=h-2.533-r*3.33
   for(let j=0;j<bays;j++){
    const xx=x+w*((j+.5)/bays-.5),q=i*17+j*53+r*11
    const on=q%16===1||q%23===14
    if(!on&&q%2&&r>0)continue
    B(xx,z+face*d*.5,y,w/bays*(on?.413:.626),.186,on?1.091:1.44,
      on?0xbad9e9:0x586570,on?82:0,q%3===1?-.4:.719)
   }
  }
 }
 const houses=[
   [77.4,335.67,14.762,15.389,8.891],[92.92,361.08,15.23,12.874,10.813],
   [112.41,387.4,20.13,15.7,9.785],[173.718,310.32,11.719,16.831,14.698],
   [192.218,327.29,20.884,15.167,12.567],[130.871,403.918,21.064,13.331,18.431],
   [56.091,365.192,23.482,19.845,21.678],[71.63,314.132,14.295,17.445,11.343],
   [57.043,285.63,12.245,10.397,10.429],[194.133,281.082,14.355,11.4,9.742],
   [187.217,378.84,14.113,13.842,12.621],[238.291,297.577,32.874,15.399,21.168]
 ]
 houses.forEach((h,i)=>block(...h,i,-1))
 // Behind the north-bank shops the neighbourhood recedes in two rows.
 const rows=[
   [297,-592,34,18,29],[327,-599,18,18,34],[303,-564,22,19,18],
   [302,-521,31,16,25],[329,-533,18,20,21],[309,-431,22,17,24],
   [292,-388,19,19,23],[331,-465,19,22,35],[337,-497,26,18,23],
   [295,-265,20,18,17],[296,-299,18,22,18],[301,-337,21,21,25],
   [121,-727,24,18,18],[90,-759,28,16,26],[148,-768,18,14,15],
   [154,-790,15,13,27],[110,-784,30,18,32]
 ]
 rows.forEach(([x,z,w,d,h],i)=>block(x>270?x+14:x,z,w,d,h,i))
 // Shrubs soften the grade where the paved shore becomes a planted bank.
 function copse(x,z,h,r,i){
  const tilt=.298*sin(i),dark=i%2===1?0x467047:0x53773d
  if(h>4){
   B(x,z,.0,.631,.631,h*.761,0x584537,0,0,tilt)
   B(x,z,-.036,r*.61,r*.591,.57,0x6b813e,2,.451,tilt)
   B(x,z,.532,r*.47,r*.453,.158,0x776143,0,0,tilt)
  }
  const y=h>4?h*.45:.15,depth=h-y
  B(x,z,y,r+.631,r*.889,depth*.618,dark,2,.831,tilt)
  B(x+.17*r,z-.267*r,y+depth*.214,r*.817,r*.857,depth*.596,i%2===0?0x5b833e:0x406d40,2,.391)
  B(x-.132*r,z+.133*r,y+depth*.499,r*.757,r*.802,depth*.501,0x628645,2,.605,-tilt)
 }
 for(const [x,z,s]of [[125.761,248.52,-1],[169.074,250.496,1],[147.24,-687,-1],[216.121,-687,1]]){
  const dir=z<0?-1:1
  for(let j=0;j<6;j++){
   const u=x+s*(5.3+j*.241),v=z+dir*(3.75+j*1.822)
   copse(u,v,1.448+.582*cos(j),1.993,j)
  }
  for(let j=0;j<6;j++){
   const u=x+s*(11.631+j*3.186),v=z+dir*(8.163+4.77*sin(j))
   if(!inLoop(border,u-s*4,v-dir*4)&&!inLoop(border,u+s*4,v-dir*4))copse(u,v,8.569+2.176*cos(j),5.887,j)
  }
 }
 const borderRoad=boundary(266.5,293)
 for(let j=0;j<39;j++){
  const z=-599.421+j*9.759,x=shoreX(borderRoad,z)+7.621
  copse(x,z,10.4+3.179*sin(j*2.754),6.9+1.277*cos(j),j)
  if(j%4!==1)copse(x-3.477,z+.875,2.511+.376*sin(j),3.884,j)
 }


 // Separate the view beyond the campus before building walk obstacles.
 const mesh=blocksMesh(boxes.splice(start))
 const land=terrainBuffers(f)
 land.deleteAttribute('normal');land.computeVertexNormals()
 const lowLand=new T.Mesh(land,terrainMat)
 lowLand.layers.set(1)
 mesh.add(lowLand)
 mesh.layers.set(1)
 mesh.frustumCulled=true
 mesh.computeBoundingSphere()
 mesh.visible=false
 current.quayBackdrop=mesh
 world.add(mesh)
}

function westCourts(){
 const {g,earth,up,span,surface,height,collar,startPatch}=courtyardTools()
 function grass(x,z,w,t){
  const batches=current.tufts??=new Map()
  const i=floor(landNoise(round(25*x),round(31*z),9)*3)
  if(!batches.has(i))batches.set(i,[])
  batches.get(i).push(x,height(x,z)-.013,z,w,t)
 }
 function cluster(x,z,r,t,shrub=false){
  if(shrub){
   const dark=sin(t+z)>.24?0x4e6735:0x455f3b
   const h=height(x,z)
   B(x,z,h-.137,1.156*r,.959*r,.832*r+.108,dark,2,0,t)
   B(x-.044,z+.057,h+.676*r,.866*r,.878*r,.357*r,0x64823d,2,0,t+.114)
   for(let j=0;j<6;j++){
    const a=t+1.047*j,u=x+.587*r*cos(a),v=z+.539*r*sin(a)
    const q=.542+.117*cos(4.62*j+t)
    B(u,v,height(u,v)-.112,r*q,r*.58,r*(.582+.234*cos(z+j*2.21))+.157,tint(dark,1.162+.109*cos(j)),2,0,a)
   }
  }
  for(let i=0;i<(mobile?2:4);i++){
   const a=t+i*2.31,d=r*(.754+.293*sin(i*2.23+x))
   grass(x+d*cos(a),z+d*sin(a),1.372+.422*sin(z+i),a)
  }
 }
 // 石阶下的泄水坡，横向按石块长度排缝，两头退到旧路标高。
 function slabs(rows,c,pitch=1.285,a=0){
  surface(rows,102,c,(x,z)=>[.752*(x*cos(a)-z*sin(a))/pitch,.274*(z*cos(a)+x*sin(a))])
 }
 function springRocks(){
  startPatch()
  groundKeep(-62.637,-47.686,29.457,43.329)
  // 龙泉四条来路都铺过实石。保留原有踏石，地形从石块外缘开始抬高。
  const trails=roads.filter(r=>r.type===-2&&r.ps[0][0]>-73&&r.ps[0][0]<-50&&r.ps[0][1]<-21&&r.ps[0][1]>-50)
  const stream=[[-70.494,-32.033],[-68.945,-31.679],[-66.81,-32.978],[-63.832,-32.348],
   [-60.687,-33.26],[-58.432,-33.451],[-55.337,-33.467],[-54.055,-33.844],[-52.765,-35.024],[-50.338,-34.829]]
  function gap(x,z,ps){
   let d=80
   for(let j=1;j<ps.length;j++){
    const [u,v]=ps[j-1],dx=ps[j][0]-u,dz=ps[j][1]-v
    const q=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1)
    d=min(d,hypot(x-u-dx*q,z-v-dz*q))
   }
   return d
  }
  const walk=(x,z)=>min(...trails.map(r=>gap(x,z,r.ps)-r.w*.5))
  surface(span(42,t=>span(28,q=>{
   const x=lerp(-76.308,-49.017,q),z=lerp(-67.501,-27.863,t)
   const trim=min(x+76.308,-49.017-x,z+67.501,-27.863-z)
   const shore=gap(x,z,stream)
   const rock=min(hypot(x+63.326,z+42.551),hypot(x+64.522,z+39.003),hypot(x+67.25,z+40.462),
    hypot(x+67.312,z+48.31),hypot(x+73.036,z+44.871),hypot(x+67.147,z+30.077),hypot(x+51.633,z+32.091))
   const high=.643+.183*cos(.886*x+.297*z)+.139*sin(z*.627-.514*x)+.21*sin(.391*z)
   const f=up(hypot(x+62.112,z+47.223),1.887,3.318)*up(trim,0,2.581)*up(walk(x,z),1.118,3.354)*up(shore,1.819,3.052)*up(rock,1.63,3.065)
   return [x,.002+f*high,z]
  })))
  // 钟楼西路靠草地的一侧折下两段矮石沿，正对石额的小径留出平口。
  for(const [a,b] of [[-67.738,-42.537],[-39.821,-27.751]]){
   const stations=[a,a+1.673,(a+b)*.5,b-1.527,b]
   const strip=stations.map((z,j)=>{
    const f=j===0||j===4?.056:1
    return [[-49.051,.009],[-48.982,.103],[-48.624,.129],[-48.567,.181],[-48.373,.182],
     [-48.341,.052],[-48.245,.031],[-48.166,.004]].map(([x,h])=>[x,lerp(.008,h,f),z])
   })
   slabs(strip,0xbeb8ac,1.369,H)
  }
  // 溪边保留小石券与月洞门间的视线。草根沿着原来的溪床收进石缝。
  for(let i=1;i<stream.length;i++)for(const s of duo){
   const [a,b]=stream[i-1],[c,d]=stream[i]
   const x=.439*a+.561*c,z=.439*b+.561*d+1.646*s
   if(walk(x,z)<.794||abs(x+56.93)<1.493||abs(x+66.65)<1.183&&s>0)continue
   cluster(x,z,.421+.118*sin(i),x)
  }
  for(const [x,z,r] of [[-74.971,-45.877,1.321],[-70.798,-51.607,1.12],[-61.475,-55.54,1.218],
   [-69.004,-58.511,1.28],[-52.833,-31.686,.706],[-68.687,-30.018,.886]]){
   collar(x,z,r,.792)
   cluster(x+.726*r,z+.351*r,.573,x)
  }
  collar(-51.704,-62.25,1.214,.796)
  // 览秀楼前的踏石夹着小块浅石。两行不连续，交会处、拱桥和月洞的门枕都要让开。
  for(const {ps,w} of trails)for(let i=1;i<ps.length;i++){
   const [x,z]=ps[i-1],dx=ps[i][0]-x,dz=ps[i][1]-z
   const len=hypot(dx,dz),n=ceil(len/.767),a=atan2(-dz,dx)
   for(let j=0;j<n;j++)for(const s of duo){
    const t=(j+.451+.18*sin(x+j*s))/n,d=.427*w+.052*cos(j*2.41+s)
    const u=x+dx*t+s*d*dz/len,v=z+dz*t-s*d*dx/len
    if(v< -67.635||v> -27.316||u> -48.274||u< -74.344||gap(u,v,stream)<2.192)continue
    if(abs(u+56.931)<1.755&&abs(v+33.455)<3.812||walk(u,v)<-.297)continue
    const r=landNoise(i,j,round(v)*s)
    if(r<.161)continue
    B(u,v,-.019,.239+r*.339,.173+.059*cos(3.61*j+x),.046+r*.018,r>.564?0xbaa98e:0xab9b86,12,0,a+.248*cos(j))
    if(r>.638&&!mobile){
     const b=(d+.167)*s/len
     B(x+dx*t+b*dz,z+dz*t-b*dx,-.01,.162,.144,.061,0xb4a78c,12,0,a+r)
    }
   }
  }
  // 「龍泉」石额和坐凳旁有一片踩薄了的浅土，不把草面一直抬到凳脚上。
  const scatter=span(17,t=>{
   const a=TAU*t,x=-62.789,z=-46.138
   const r=1+.083*cos(7*a)+.044*sin(9*a)
   return [1,.862,.679,.389,0].map((m,j)=>{
    const u=x+2.118*r*m*cos(a),v=z+2.13*r*m*sin(a)
    return [u,height(u,v)+(j?.023+.009*cos(6*a)*m:-.036),v]
   })
  })
  surface(scatter,105,0x9e845e)
  for(let i=0;i<(mobile?10:29);i++){
   const t=i*2.399,r=1.829-.51*cos(5.73*i)
   const u=-62.789+r*cos(t),v=-46.138+r*sin(t)
   if(walk(u,v)<.143)continue
   B(u,v,height(u,v)-.032,.196+.064*cos(t),.135,.059,.5<sin(i)?0xb3a992:0x94815d,12,0,t)
  }

  for(const [x,z,r] of [[-73.098,-44.668,.975],[-72.781,-45.657,.917],[-65.937,-44.931,1.06],
   [-65.62,-43.695,.763],[-65.668,-42.715,.824],[-64.471,-44.194,.675],
   [-60.998,-55.117,1.191],[-61.814,-54.729,.967],[-62.812,-54.185,.851],
   [-54.593,-53.19,.624],[-51.091,-37.521,.687],[-51.339,-38.361,.821]]){
   if(walk(x,z)>r*1.121)cluster(x,z,r,x+.276*z,true)
  }
  // 通往桥腹的低桥堍用三行收窄的横石接上拱脚。朝南一段石径略有偏转。
  for(const s of duo){
   const edge=-33.455+s*2.247
   for(let j=0;j<3;j++){
    const d=.378+j*.084,w=1.968-.097*j,y=.146-.031*j
    const z=edge+s*(.197+j*.439+j*j*.021),x=-56.931+(s>0?.034:-.111)*j
    surface([[-.5,.008],[-.472,y-.019],[-.418,y],[.433,y-.018],[.5,.005]].map(([t,h])=>
     [-w*.5,-w*.464,w*.464,w*.5].map((u,i)=>[x+u,h*(i===0||i===3?.237:1),z+s*t*d])),6,j===1?0xbfb6a6:0xc9c2b4)
   }
  }
 }
 springRocks()

 function singleCourt(){
  startPatch()
  // 单教公寓两排楼角度略有不同。石路贴着原来的两条内侧路沿，西侧出口向车道放低。
  function axis(x){return 95.337+.18081*(x+92.212)}
  groundKeep(-92.829,95.147,39.416,18.28,-.179)
  const edge=x=>up(min(x+110.559,-74.591-x),0,4.342)
  surface(span(28,t=>span(10,v=>{
   const x=lerp(-110.559,-74.591,t),z=axis(x)+10.978*(v-.5)
   const f=sin(PI*v)*edge(x)
   return [x,.021+f*(.368+.149*cos(.628*x+.236*z)+.094*sin(z*.871-.224*x)),z]
  })))
  for(const [x,z,r] of [[-79.736,98.165,1.267],[-85.875,100.761,1.117],[-88.169,93.784,1.249],
   [-93.273,95.619,1.193],[-99.431,91.747,1.153],[-104.196,94.59,1.427]]){
   collar(x,z,r,.829)
   cluster(x+.87*r,z+.249*r,.559,x)
   cluster(x-.817*r,z-.743*r,.386,z)
  }
  for(let j=0;j<12;j++){
   const x=-106.939+j*2.637,z=95.512+(j-6)*.473+sin(j)*2.672
   if(j%3===1)cluster(x+.21,z-.697,.611,x)
   else grass(x-.798,z+.125,1.527,z)
  }
  const aprons=current.aprons??=[]
  for(let side of duo){
   const z=x=>axis(x)+side*6.912
   aprons.push([-111.846,z(-111.846),0,1,1.273])
   groundKeep(-111.736,z(-111.736),3.819,4.369,-.179)
   const xs=[-112.181,-111.447,-110.242,-108.519,-104.938,-102.531,-102.028,-99.041,-98.56,-95.741,
    -91.299,-86.823,-85.821,-85.347,-82.374,-81.89,-78.617,-77.124,-76.31]
   function row(x){
    const f=up(min(x+112.181,-76.31-x),0,1.53)
    const seat=side<0?0:up(1.974-min(abs(x+100.524),abs(x+83.858)),0,.469)
    return [[-1.011,.079],[-.873,.127],[.232,.107],[.898,.059],[.959,.018],[1.119,.023],
      [1.149,.081],[1.283,.085],[1.344,.005]].map(([d,y])=>
       [x,lerp(.009,d<.89?y:lerp(y,.107,seat),f),z(x)+side*d])
   }
   slabs(xs.map(row),side>0?0xada797:0xbcb7a8,1.316,-.179)
   // 靠墙的滴水沟。转到门前时断开，沟里短段雨箅做成与路面齐平的横格。
   if(side<0)for(const x of [-105.34,-96.836,-88.561,-80.347]){
    const v=z(x)-1.039
    B(x,v,.011,1.113,.199,.033,0x585750,6,0,-.179)
    for(let j=-4;j<=4;j++)B(x+j*.118,v+j*.021,.042,.035,.215,.014,0x90938b,6,0,-.179)
   }
  }
  // 南排门前直接把阴沟剖面退平。北排与道路之间各有一段接石。
  for(const [x,z] of [[-100.025,74.845],[-84.148,77.751]]){
   const a=.181,C=cos(a),S=sin(a)
   groundKeep(x,z-.883,4.673,4.382,-a)
   aprons.push([x+.282,z-2.31,C,-S,1.58])
   const points=[[.681,.081],[1.385,.094],[2.083,.018]]
   slabs(points.map(([d,h])=>[-1.67,-1.561,-.656,.671,1.561,1.67].map((u,j)=>
    [x+u*C+d*S,(j===0||j===5)?.014:h,z+u*S-d*C])),0xccc4b6,1.169,-a)
  }
 }
 singleCourt()

 function weigForecourt(){
  startPatch()
  // 维格堂门口的深灰水泥坡接在红门的第一级台阶上。李维格像前的低边石留有泄水口。
  groundKeep(-51.669,100,7.122,42.674)
  const aprons=current.aprons??=[]
  aprons.push([-48.076,100,0,1,1.211])
  const xs=[[-55.528,.055],[-54.371,.076],[-52.53,.148],[-50.483,.13],[-49.33,.084],[-48.287,.053],[-47.647,.012]]
  const wing=x=>2.286+.054*(x+55.528)
  slabs(xs.map(([x,h])=>{
   const w=wing(x)
   return [-w,-w+.084,-.321,0,.321,w-.084,w].map((u,i)=>[x,h*(i===0||i===6?.664:1),100+u])
  }),0xa7a395,2.418)
  for(const s of duo){
   const garden=100+11.611*s
   // 直边与石阶前的收窄处以楔形石块接合。
   for(let i=0;i<xs.length-1;i++){
    const [x,h]=xs[i],[u,v]=xs[i+1]
    if(i<1)continue
    surface([[x,h],[u,v]].map(([a,y])=>{
     const w=wing(a),outer=2.786,f=up(-47.847-a,0,1.131)
     return [[w,.654*y],[lerp(w,outer,.12),.144*f+.012],[outer,.143*f+.012]]
       .map(([d,b])=>[a,b,100+s*d])
    }),6,i%2?0xbbb4a5:0xb6afa0)
   }
   // 靠墙的修剪灌木和路边芝樱高度不同，土先在灌木下隆起，再退到靠街一排的花根下。
   surface(span(18,t=>[[-55.63,.023],[-55.228,.147],[-54.817,.163],[-53.137,.261],[-51.738,.167],
    [-51.001,.068],[-50.728,.023],[-48.456,.012]].map(([x,y])=>{
     const z=garden+17.303*(t-.5),f=up(min(t,1-t),0,.151)
     return [x,min(.279,y*(.91+.134*sin(.968*z-.681*x)))*(.317+.683*f),z]
    })))
   for(let i=0;i<4;i++){
    const z=100+s*(5.319+i*3.914),x=-52.962-.211*sin(i*1.043),r=1.71+.211*cos(i*3.018+s)
    // 校方东侧近照中的圆剪树冠。补原有正方形轮廓之间的小叶团，不把相邻四株并成一篱。
    for(let j=0;j<(mobile?6:11);j++){
     const a=j*2.399+.21*z,b=.404+.118*(j%5)
     const u=x+r*b*cos(a),v=z+r*b*sin(a),h=.532+.101*cos(6.93*j+z)
     const y=1.087+.736*(.842-b)+.493*cos(a*1.521+j)
     B(u,v,y,h,.924*h,.829*h,tint(0x577b36,.942+.13*sin(j*4.11)),2,0,a)
    }
    for(const j of duo)grass(x+.656,z+1.572*j,1.146,.617*i+j)
   }
  }
  const x=-49.801,z=104.571
  const rim=(w,d,y)=>[[x-w,y,z-d],[x-w,y,z+d],[x+w,y,z+d],[x+w,y,z-d],[x-w,y,z-d]]
  surface([rim(.811,.903,.004),rim(.759,.831,.113),rim(.507,.581,.114)],6,0xbab29e)
  B(-48.653,102.724,.047,.462,.146,.084,0x393c37,6)
  for(let j=0;j<4;j++)B(-48.853+.131*j,102.706,.091,.04,.173,.045,0xb9b6ab,6)
 }
 weigForecourt()

 function sunSidePaths(){
  startPatch()
  // 精正楼的尖拱下已经有一方拼石。北、南两条窄路贴墙，在前坪两边转进树池之间。
  for(const s of duo){
   groundKeep(-55.846,48+s*12.871,15.128,18.417)
   const end=x=>x< -55.468?7.986:x< -52.197?7.986-(x+55.468)*.5784:6.094
   // 先落里侧窄路和边沟，再沿斜边扇形收口，留出门柱和原有门枕。
   const xx=[-63.363,-63.141,-62.838,-61.641,-60.321,-59.149,-58.353]
   const zz=[4.13,4.223,5.424,6.794,7.961,10.83,13.395,15.168,16.122,17.553]
   slabs(zz.map(u=>xx.map((x,i)=>{
    const h=[.025,.04,.095,.127,.147,.104,.032][i],f=up(min(u-4,17.613-u),0,1.323)
    return [x,lerp(.018,h,f),48+s*u]
   })),0xb7ad94,1.467,H)
   // 原有前坪东缘的石板高 .129，树池外侧的草坪后退。阴沟在弯道下部最深。
   const turn=[-58.353,-57.314,-55.468,-54.561,-53.231,-52.197,-50.021,-48.733]
   slabs(turn.map(x=>{
    const v=end(x)-.109,f=up(x+58.356,0,1.322)*up(-48.72-x,0,.784)
    return [4.141,4.233,lerp(4.23,v,.616),v-.178,v].map((d,j)=>
     [x,lerp(.033,[.102,.127,.114,.068,.027][j],f),48+s*d])
   }),0xbeb4a1,1.296)
   for(let j=0;j<9;j++){
    const z=48+s*(5.811+j*1.254)
    B(-63.212,z,.009,.278,1.22,.094,0x898273,6)
    B(-63.211,z,.102,.031,1.181,.013,0x4c4b45,6)
   }
   const xs=[-58.139,-57.812,-57.226,-56.288,-55.468,-54.899,-54.314,-53.291,-52.197,-51.41,-50.349,-49.379,-48.735]
   surface(xs.map(x=>span(12,t=>{
    const l=end(x)+.128,z=lerp(l,20.807,t),u=48+z*s
    const edge=min(z-l,20.807-z,x+58.139,-48.735-x)
    const rise=(.356+.126*cos(.831*x+.738*u)+.081*sin(x*1.026-u*.136))*up(edge,0,1.952)
    return [x,.048+rise*min(1,.24+.234*abs(x+51.94)),u]
   })))
   const roots=s<0?[[-52.453,35.128,1.393],[-56.145,30.789,1.19],[-50.624,28.116,.842]]:
    [[-51.521,61.742,1.371],[-55.926,58.961,1.118],[-54.228,66.367,.876]]
   for(const [x,z,r] of roots){
    collar(x,z,r,.865)
    cluster(x+.486*r,z-.796*r*s,.614,x)
   }
   // 现有墙边灌丛后插入几团深叶。保留拱门正前方和侧向通道，树冠下仍有穿透视线。
   for(const [x,d,r] of [[-56.42,9.287,.739],[-55.872,10.241,.836],[-56.841,11.011,.709],
    [-56.173,13.154,.917],[-56.759,14.316,.79],[-56.816,15.721,.814],[-54.933,16.394,.778],
    [-50.611,14.617,.814],[-50.146,15.517,.769],[-50.712,16.173,.907]]){
    cluster(x,48+s*d,r*(s>0?.971:1.17),x+s*d,true)
   }
   for(let i=0;i<8;i++){
    const x=-50.036-.251*cos(2.771*i),z=48+s*(7.261+i*.577)
    grass(x,z,1.178+.426*sin(z*1.76),x)
   }
  }
 }
 sunSidePaths()
}

// 天赐庄北区。石块、板缝、树池和坡脚沿原有门槛、道路和植株位置放样。
// 断面元素为 [x,z,高程]。保留地表坐标，让树影、季节和风雪跨越坡面。
function northCourtyardGrades(){
 const grass=[0xffffff,20],soil=[0x8c6e4d,10],edge=[0xaaa599,107],wash=[0xc2bcb0,107]
 const foot=-.021,fade=(d,w)=>ease(clamp(d/w,0,1)),rand=landNoise
 const seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n))
 const cut=(x,z,w,d)=>groundKeep(x,z,w,d)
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
 function leafClump(x,z,y,size,s){
  const lists=current.tufts??=new Map(),type=(s%4?0:3)+floor(rand(s,39,61)*3)
  if(!lists.has(type))lists.set(type,[])
  lists.get(type).push(x,y-.045,z,size,rand(s,floor(x*100),floor(z*100))*TAU)
 }
 // 根盘从低处向树干拢起。长根和短根贴地，土唇融进坡面。
 function root(x,z,y,r,k,tufts=true){
  const rows=[],n=12
  for(let i=0;i<=n;i++){
   const a=TAU*i/n,m=r*(1+.153*sin(3*a+k)+.107*cos(5*a+k))
   const p=(d,h)=>[x+d*m*cos(a),z+d*m*.841*sin(a),h]
   rows.push([p(.069,y+.146),p(.364,y+.127+.043*cos(a*3+k)),p(.704,y+.041+.031*sin(5*a)),p(1,y-.156),p(1.042,foot)])
  }
  loft(rows,[[0x775e42,10],soil,[0x9b8057,10],grass])
  for(let i=0;i<5;i++){
   const a=2.398*i+k,b=a+.11*sin(k+i),ex=sin(a)*r,ez=cos(a)*r*.829
   overheadBar(x+.13*ex,z+.13*ez,y+.161,x+.622*ex,z+.622*ez,y+.079,.059+.051*rand(i,k,15),0x745434)
   if(r>.85)overheadBar(x+.591*ex,z+.591*ez,y+.081,x+.77*ex+.087*cos(b),z+.77*ez-.071*sin(b),y+.007,.052,0x72563f)
   if(tufts)leafClump(x+.734*r*sin(b),z+.633*r*cos(b),y+.038,.46+.371*rand(i,k,7),k*7+i)
  }
 }
 // 场地横坡使用平缓的网格。上缘内收露出粗糙土岸，坡脚埋入现有石边。
 function verge(left,right,north,south,top,bevel=.21){
  const n=ceil((south-north)/.768),rows=[],w=right-left
  for(let i of [north,...seq(north+.159,south-.159,n),south]){
   const dz=min(i-north,south-i),inset=max(0,bevel-dz),a=left+inset,b=right-inset
   const elev=u=>[u,i,lerp(foot,top(u,i),fade(min(dz,u-a,b-u),.174))]
   rows.push([a,...seq(a+.159,b-.159,ceil(w/.86)),b].map(elev))
  }
  loft(rows,[])
 }
 function grate(x,z,y,length,w,n){
  B(x,z,foot,w,length,y-foot,0x51514b,6)
  for(let s of duo)B(x+w*.482*s,z,y-.011,.039,length,.033,0x998f7d,6)
  for(let i=0;i<n;i++)B(x,z+length*((i+.5)/n-.5),y-.004,w-.047,.533*length/n,.026,0x89887c,6)
 }

 // 六食堂西门。照片上门扇前与水槽下都是浅暖色小砖，槽后树根露土。
 {
  cut(528.449,-815.108,13.848,14.95)
  // 每块基砖内的细缝与全场砖缝对齐。靠水槽一排被磨得较深。
  const freq=3.143,x0=1640.5/freq,z0=-2584.154/freq,cols=12,rows=23,w=3/freq,d=2/freq
  const palette=[0xb3a38f,0xbaab98,0xb9a993,0xb7a590,0xbaac9c,0xb7aa9a]
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const u=x0+w*(i+.5),v=z0+d*(j+.5)
   if(v< -819.834&&u>528.474)continue
   const slope=fade(u-x0,11.04),drain=fade(v+814.36,1.482)
   const h=.026+.088*slope-.056*drain*slope+.007*rand(i,j,18)
   let c=palette[floor(rand(i,j,84)*6)]
   if(i===0||j===0||j===rows-1)c=0xb1a392
   if(i===cols-1&&v> -813.6)c=0x9a8b79
   B(u,v,foot,w-.009,d-.008,h-foot,c,12,-freq)
  }
  B(533.463,-816.822,foot,.181,6.113,.147,0xa89986,12)
  // 洗手池下的暗槽。排水方向朝短边，雨箅离开水龙头正下方的站位。
  for(let i=0;i<3;i++)grate(533.342,-812.328+1.684*i,.079,1.647,.259,10)
  B(533.786,-810.886,foot,.636,5.027,.065,0xa59b88,12)
  B(534.971,-810.849,foot,.591,5.739,.058,0x907857,10)
  for(let [k,x,z] of [[5,534.653,-812.516],[9,534.23,-807.821]]){
   root(x,z,.079,.529,k,false)
   for(let j=0;j<4;j++)leafClump(x+.127+.189*abs(sin(3*j)),z+.619*cos(2.9*j),.042,.619,k+j)
  }
  // 原有篱丛在老树边的土丘上。外层枝叶略低，露出门前通道。
  cut(531.766,-823.362,7.144,6.974)
  const soilTop=(x,z)=>.076+.194*fade(x-528.418,2.673)*fade(-819.924-z,1.724)*fade(-x+535.149,1.348)*fade(z+826.903,2.14)
  verge(528.419,535.17,-826.943,-819.959,soilTop,.406)
  root(531.103,-824.579,soilTop(531.103,-824.579),1.351,22)
  for(let i=0;i<12;i++){
   const a=i*TAU/12,x=531.19+2.057*cos(a),z=-821.747+1.188*sin(a)
   const y=soilTop(x,z)-.107,m=.627+.592*rand(i,71,15)
   B(x,z,y,m,m*.791,.48+.871*rand(i,11),i%2?0x546f38:0x4e7033,pine,0,.242*sin(a))
   B(x+.072*sin(a),z-.057,y+.276,m*.781,.641*m,.514+.382*rand(i,9),0x66833e,pine)
   if(x>529.379)leafClump(x+.381*cos(a),z+.264*sin(a),y+.102,.87,i)
  }
  // 北面卸货门原本隔着整片草地。接上低缓的石板坡，落在原门槛之下。
  const mid=561.2185
  cut(557.552,-828.025,14.115,5.641)
  const faceZ=-826.48,street=-830.679
  for(let i=0;i<7;i++){
   const z=lerp(street,faceZ,(i+.5)/7),e=.026+.093*fade(z-street,4.14),d=(faceZ-street)/7-.014
   for(let s of duo){
    B(mid+.793*s,z,foot,1.564,d,e-foot,0xbab4ab,12)
    B(mid+1.66*s,z,foot,.154,d,e+.053-foot,0xa9a69e,12)
   }
  }
  for(let [a,b,k] of [[550.84,559.484,11],[562.957,564.617,71]]){
   const top=(x,z)=>.035+fade(min(x-a,b-x),1.724)*fade(min(z+830.433,-825.695-z),1.648)*(.262+.086*sin(x+z))
   verge(a,b,-830.451,-825.625,top,.166)
   for(let i=0;i<(b-a)*1.57;i++){
    const x=lerp(a+.413,b-.413,rand(i,k)),z=-829.937+3.861*rand(i,k,91)
    leafClump(x,z,top(x,z)-.041,.811,k+i)
   }
  }
  // 店前白脚树的方池仍在旧铺面里，内圈露土，保留西向楼梯和瓷盆前的净空。
  for(let [x,z]of [[588.451,-829.811],[593.627,-829.822],[598.271,-829.826]])root(x,z,.164,.459,floor(x))
 }

 // 紫卿书院。植树和端午活动照片中，台阶两侧是抹角树池，北边露泥，南边露草。
 {
  cut(690.819,-833.286,10.483,23.598)
  for(let s of duo){
   const z=-833.244+s*8.474,x=s<0?690.89:690.396
   const top=(u,v)=>{
    const m=fade(min(4.664-abs(u-690.762),3.057-abs(v-z)),1.781)
    return .086+m*(.138+.042*cos(u*.79+v*.51)+.064*sin(u*.84-v*.962))
   }
   verge(686.039,695.486,z-3.155,z+3.155,top,1.296)
   root(x,z,top(x,z),s<0?1.862:1.537,s+16)
   for(let j=0;j<(s>0?25:14);j++){
    const a=TAU*rand(j,s+19),d=.536+.459*rand(j,s,65)
    const u=x+3.704*d*sin(a),v=z+2.524*d*cos(a)
    leafClump(u,v,top(u,v)-.025,.643+.412*rand(j,s,87),j+s)
   }
   for(let j=0;j<13;j++){
    const a=j*2.39+s,t=.671+.81*rand(j,s),u=x+1.479*t*sin(a),v=z+.917*t*cos(a)
    const w=.12+.17*rand(j,s,38)
    B(u,v,top(u,v)-.16,w,w*.64,.173+rand(j,s,99)*.036,j%2?0x8c7660:0x997856,105,0,a)
   }
   // 旧路牙之间的接缝。压盖在中段露头，四个斜切角沿用原边石。
   for(let side of duo)for(let i=-3;i<=3;i++){
    B(690.762+i*.983,z+side*3.15,.193,.949,.217,.036,i%2?0xadac9e:0xb3b1a4,12)
   }
  }
  // 台阶下的浅灰水泥压纹面。伸缩缝沿台阶分幅，坡顶距首级仍有一道踢面。
  const a=685.108,b=693.274,north=-837.947,south=-828.571,mid=-833.259
  const h=(x,z)=>.022+.072*fade(x-a,b-a)-.018*abs(z-mid)/4.688
  const lines=[]
  for(let x of [a-.126,...seq(a,b,10),b+.047]){
   const p=(z,y=h(x,z))=>[x,z,x<a||x>b?foot:y]
   lines.push([p(north-.133,foot),p(north),p(north+.188),p(mid-2.274),p(mid),p(mid+2.274),p(south-.188),p(south),p(south+.123,foot)])
  }
  const slab=[0xada599,107]
  loft(lines,[edge,wash,slab,slab,slab,slab,wash,edge])
  for(let i=1;i<4;i++){
   const x=lerp(a,b,i/4)
   for(let s of duo)overheadBar(x,mid,h(x,mid)-.007,x,mid+4.581*s,h(x,mid+4.581*s)-.007,.023,0x948d84)
  }
  for(let j=-1;j<=1;j++){
   const z=mid+2.223*j
   for(let i=0;i<5;i++){
    let x=lerp(a,b,i/5),u=lerp(a,b,(i+1)/5)
    overheadBar(x,z,h(x,z)-.007,u,z,h(u,z)-.007,.024,0x969589)
   }
  }
  for(let z of [-837.281,-829.038]){
   grate(692.817,z,.101,1.062,.313,9)
  }
  // 北 2 拐角的铸铁盖旁有一段草坪。留出盖板和散水。
  cut(691.23,-848.242,5.997,5.989)
  const top=(x,z)=>{
   const q=fade(hypot(x-689.637,z+846.862)-.796,1.146)
   return .039+q*fade(min(x-688.449,694.003-x,z+850.964,-845.562-z),1.606)*(.241+.071*cos(x+z))
  }
  verge(688.454,694.008,-850.966,-845.569,top,.668)
  for(let j=0;j<24;j++){
   const x=689.13+4.002*rand(j,774),z=-850.246+4.193*rand(j,203)
   if(hypot(x-689.637,z+846.862)>1.058)leafClump(x,z,top(x,z)-.024,.866,j+28)
  }
  // 北二楼角的成片野草、路牙和手井旁的泥地。草簇疏密跟着敷土形状。
  const clumps=[[691.627,-847.523,.802],[691.412,-848.423,1.154],[690.306,-849.227,.827],[692.405,-846.71,.536],[689.556,-849.451,.307]]
  for(let [j,[x,z,w]]of clumps.entries()){
   for(let i=0;i<(mobile?5:11);i++){
    const a=2.394*i,d=w*sqrt((i+.12)/11)
    const u=x+d*sin(a),v=z+.68*d*cos(a)
    leafClump(u,v,top(u,v)-.046,.843+.471*rand(i,j),i+31*j)
   }
  }
  for(let j=0;j<8;j++){
   const u=688.969+.191*sin(j*2.74),v=-848.252+.87*cos(j*2.15)
   leafClump(u,v,.091,.875,j)
  }
  // 养护照可见一只铸铁圆盖在草皮边缘。原预留的方形井口收在外圈以下。
  const cx=689.637,cz=-846.869,f=facets,n=mobile?12:16,first=f.p.length/3
  const point=(a,b,y,c)=>{
   f.p.push(cx+a*.588,y,cz+b*.588)
   f.n.push(0,1,0);f.c.push(...rgb(c),108);f.code.push(0,0);f.uv.push(a,b)
  }
  point(0,0,.112,0x686964)
  for(let i=0;i<n;i++){
   const q=i*TAU/n,u=sin(q),v=cos(q),a=first+1+4*i,b=first+1+4*((i+1)%n)
   point(u*.86,v*.86,.111,0x73726d)
   point(u*.891,v*.891,.105,0x4e5149)
   point(u*.937,v*.937,.118,0x868678)
   point(u,v,.102,0x494941)
   f.i.push(first,a,b)
   for(let j=0;j<3;j++)f.i.push(a+j,a+j+1,b+j+1,a+j,b+j+1,b+j)
  }
  const rim=[]
  for(let i=0;i<=n;i++){
   const a=TAU*i/n,p=(r,y)=>[cx+r*sin(a),cz+r*cos(a),y]
   rim.push([p(.564,.101),p(.601,.103),p(.636,.088),p(.657,foot)])
  }
  loft(rim,[[0x77776b,105],[0x897d67,105],[0x776649,105]])
  for(let j=0;j<7;j++){
   const a=2.394*j,u=689.018+.274*sin(a),v=-847.851+.356*cos(a)
   leafClump(u,v,.11,.989,j+742)
  }
  for(let j=0;j<6;j++){
   const x=689.018+(j+.5)*.731
   B(x,-845.524,.146,.707,.165,.041,j%3?0x9c9d8d:0x818675,12)
  }
 }

 // 北 5 和书院之间。养护照能辨出两侧车道、条形树带、过道两头的反光柱和土色树盘。
 {
  const left=669.415,right=678.126
  const line=z=>z< -833.259?681.209+.629*(z+833.259)/40.741:681.209+.517*(z+833.259)/34.374
  const patches=[
   [-871.429,-850.637,[[674.4,-861.793,1.511]]],[-848.421,-837.569,[[675.016,-844.439,1.462]]],
   [-828.707,-803.186,[[674.332,-822.636,1.856],[676.2,-804.237,1.091]]]
  ]
  for(let [idx,[a,b,trees]]of patches.entries()){
   cut(673.789,(a+b)*.5,8.787,b-a)
   const e=idx===2,z0=-817.28,z1=-809.081
   const top=(x,z)=>{
    const room=fade(min(x-left,right-x,z-a,b-z),2.91)
    const stop=e?fade(max(674.089-x,z0-z,z-z1),1.849):1
    const y=.282+.095*sin(.477*z-x*.647)+.069*cos(.737*x+z*.356)+.038*sin(z*1.27-x*.71)
    return stop*(.059+room*y)
   }
   verge(left+.037,right-.039,a,b,top,.48)
   for(let j=0;j<(b-a)*(mobile?2.3:3.76);j++){
    const key=100*idx+j,x=lerp(left+.61,right-.61,rand(key,87)),z=lerp(a+.446,b-.446,rand(key,752))
    if(e&&z>z0-.474&&z<z1+.474&&x>674.386)continue
    if(cos(z*.56+x)>.668||trees.some(([u,v])=>hypot(x-u,z-v)<.61))continue
    leafClump(x,z,top(x,z)-.039,.456+.591*rand(key,91),key)
   }
   for(let [x,z,r] of trees)root(x,z,top(x,z),r*.879,floor(abs(z)))
   // 土坎里密生的草与树池中间的稀疏草分开，路肩和电箱前空出硬地。
   for(let j=0;j<5;j++){
    const x=670.579+rand(idx,j,36)*2.386,z=lerp(a+1.677,b-1.654,rand(j,idx,355))
    for(let k=0;k<(mobile?4:8);k++){
     const u=x+.64*cos(k*2.37)*rand(k,j),v=z+1.042*sin(k*2.37)
     leafClump(u,v,top(u,v)-.042,.691+.273*rand(k,j,777),idx*47+j*8+k)
    }
   }
   // 旧长条边石与沥青间收窄成带侧沟的石路肩，不把通用人行道叠到树池上。
   for(let side of duo){
    const rows=[],n=ceil((b-a)/1.244)
    for(let j=0;j<=n;j++){
     const z=lerp(a,b,j/n),sill=side<0?left:right,axis=side<0?668.65:line(z)-2.382
     const t=fade(min(z-a,b-z),1.072),p=(x,h)=>[x,z,lerp(foot,h,t)]
     const k=side<0?1:-1,w=abs(sill-axis)
     rows.push([p(axis-.085*k,foot),p(axis,.054),p(axis+.103*w*k,.052),p(axis+.159*w*k,.166),
       p(axis+.358*w*k,.179),p(axis+.736*w*k,.131),p(axis+.856*w*k,foot)])
    }
    loft(rows,[edge,[0x817868,12],edge,wash,[0xb7b4a7,107],edge])
    for(let j=0;j<n;j++){
     const z=lerp(a,b,(j+.5)/n)
     B(side<0?left:right,z,.145,.192,(b-a)/n-.028,.038,j%2?0xb4b0a1:0xbdb8a8,12)
    }
   }
   for(let t of [a,b]){
    const u=left+.589,v=right-.568
    for(let i=0;i<6;i++)B(lerp(u,v,(i+.5)/6),t,foot,(v-u)/6-.015,.162,.201,0xb2a999,12)
    for(let s of duo)B(s<0?left+.294:right-.29,t+(t===a?.176:-.176),foot,.697,.163,.194,0xaba293,12,0,s*(t===a?-.551:.551))
   }
  }
  // 两段草坪之间的拉毛板，向南在树池外收头。矮柱分列两头，保留中间净宽。
  for(let [z,h]of [[-849.531,2.005],[-833.148,8.621],[-801.954,2.26]]){
   const n=6,w=9.217/n
   for(let i=0;i<n;i++)for(let s of duo){
    B(673.771+(i-2.5)*w,z+h*.25*s,foot,w-.018,h*.5-.026,.074+.041*sin((i+.5)*PI/n),i%2?0xb9b5ab:0xb6b3a6,107)
   }
  }
  for(let i=0;i<5;i++){
   const z=-804.159+i*.206
   for(let x of [left,right])B(x,z,foot,.194,.202,.192,0xada795,12)
  }
  for(let z of [-850.286,-848.789]){
   const x=670.373
   B(x,z,.063,.233,.229,.054,0x858279,12)
   B(x,z,.116,.124,.126,.693,0xb8b5a7,6)
   B(x,z,.803,.103,.114,.053,0x797a6f)
   B(x,z,.569,.131,.138,.121,0x9f3c30)
  }
  // 维护箱朝东的一面留检修铺面，门扇、红箱和南侧草坡之间留出站位。
  for(let i=0;i<8;i++){
   const z=-816.673+(i+.5)*.883
   B(677.018,z,foot,1.654,.863,.117,i%2?0xafa998:0xa7a596,12)
  }
  B(675.786,-816.488,foot,1.497,.528,.088,0xa59f93,12)
  B(675.743,-809.877,foot,1.408,.578,.087,0xaaa492,12)
  B(676.194,-816.938,foot,3.328,.459,.095,0xaba995,12)
  B(676.198,-809.461,foot,3.346,.415,.098,0xb6b0a0,12)
  for(let i=0;i<8;i++)B(675.092,-813.186+(i-3.5)*.891,foot,.216,.873,.132,0xb2afa3,12)
 }

 // 机物楼。台前的水泥分幅和磨损可见于门廊反拍。两只窨井、排水篦、圆角边石和黄护架均留在原位。
 {
  cut(565.732,-878.483,15.974,3.575)
  const a=557.439,b=573.833,t=-878.181
  const grade=(x,z)=>{
   const shoulder=fade(min(x-a,b-x),2.746)
   const outside=fade(min(-876.39-z,z+879.974),1.167)
   const cover=fade(abs(abs(x-565.618)-6.076)-.28,1.273)
   return lerp(foot,.036+.053*cover,shoulder*outside)
  }
  const xs=[a,558.102,558.978,559.319,559.936,560.213,561.417,563.377,565.692,567.873,569.424,570.613,571.183,571.609,572.106,572.881,b]
  const rows=xs.map(x=>[-879.984,-879.558,t-.555,t-.026,t+.487,-877.108,-876.29].map(z=>[x,z,grade(x,z)]))
  loft(rows,[])
  for(let i=0;i<6;i++){
   const x=lerp(560.81,570.422,(i+.5)/6)
   B(x,-877.846,foot,1.586,.607,.126+.005*sin(i),i%2?0xa59c8e:0xaba396,12)
  }
  for(let x of [561.417,563.377,567.873,569.424]){
   for(let [u,v]of [[t,-877.744],[-877.744,-877.108],[-877.108,-876.29]])
    overheadBar(x,u,grade(x,u)-.009,x,v,grade(x,v)-.009,.029,0x8b867a)
  }
  for(let x of [559.542,571.694]){
   for(let i=-2;i<=2;i++){
    B(x+.093*i,-877.881,.057,.019,.505,.012,0x8d877b,6)
    B(x,-877.881+.093*i,.058,.48,.019,.013,0x8f8a7c,6)
   }
   for(let s of duo)B(x+.38*s,-877.881,.038,.043,.71,.023,0x938b7a,6)
  }
  cut(553.053,-879.247,8.077,4.994)
  const height=(x,z)=>{
   const t=fade(min(x-548.711,557.093-x,z+881.699,-876.748-z),1.073)
   const m=fade(hypot(x-553.599,z+878.374)-.923,.789)
   return .024+t*m*(.154+.067*cos(z*1.717+x)+.067*sin(x*.574-z*.942))
  }
  verge(548.83,557.028,-881.663,-876.781,height,.448)
  for(let i=0;i<31;i++){
   const x=549.268+7.18*rand(i,84),z=-881.273+3.917*rand(i,38)
   if(hypot(x-553.599,z+878.374)<.793)continue
   leafClump(x,z,height(x,z)-.05,.542+.48*rand(i,49),i+91)
  }
  for(let [x,z]of [[549.625,-879.145],[555.171,-878.726]])root(x,z,height(x,z),.954,floor(x))
  // 窗下双球灯一直到西侧路口。草坡分段留出所有横向石径，树根方向各异。
  const xx=[544.5,550.192,556.669,560.962,570.173,576.331,582.558,588.671]
  const patches=[[540.729,552.936],[555.807,561.279],[564.113,586.575]]
  for(let [l,r] of patches){
   cut((l+r)/2,-868.361,r-l,4.164)
   const top=(x,z)=>{
    const reach=fade(min(x-l,r-x),1.706),rise=fade(min(z+870.285,-866.232-z),1.881)
    return .069+rise*reach*(.313+.066*cos(x*.71)+.067*sin(z*.839+x*.433))
   }
   verge(l,r,-870.279,-866.237,top,.254)
   for(let [j,x]of xx.entries()){
    if(x<l||x>r)continue
    const z=-868.769+.318*sin(1.86*(j+3)),size=min(.942,.834*min(x-l,r-x))
    root(x,z,top(x,z),size,24+j)
   }
   for(let j=0;j<2*(r-l);j++){
    const x=lerp(l+.315,r-.315,rand(j,35)),z=-869.944+2.783*rand(j,54)
    leafClump(x,z,top(x,z)-.061,.811,j+67)
   }
   const n=ceil((r-l)/1.188)
   for(let i=0;i<n;i++){
    const x=lerp(l,r,(i+.5)/n)
    B(x,-870.29,foot,(r-l)/n-.018,.161,.187+.017*rand(i,4),i%2?0xb1a99b:0xada698,12)
   }
  }
 }

 // 同一条宿舍路往北，晾架在树列背面，车列前留下横向空隙。
 // 苔缝砖只在晾衣杆下面续一带，两段晒场的中线与楼门对齐。
 {
  cut(686.752,-881.782,20.605,5.642)
  for(let [j,x,z,w]of [[0,682.235,-883.129,6.419],[1,691.648,-883.244,6.124]]){
   const n=mobile?15:19
   const m=mobile?4:5
   B(x,z,foot,w,1.393,.052,0x796f57,10)
   for(let i=0;i<n;i++)for(let k=0;k<m;k++){
    const u=x+w*((i+.5)/n-.5),v=z+1.382*((k+.5)/m-.5)
    const c=[0xaaa692,0xb9b39f,0x9f9a7f,0xb0ab91,0xa19e8e][floor(rand(i+21*j,k,38)*5)]
    B(u,v,.025,w/n-.022,1.382/m-.023,.028+.015*rand(i,k,56),c,12)
   }
  }
  for(let [x,z,o]of [[678.013,-881.462,0],[683.185,-881.184,1],[687.326,-881.31,2],[692.281,-881.042,3]]){
   const r=o===0?1.038:1.229
   const soilTop=(u,v)=>.018+.141*fade(1-hypot((u-x)/1.813,(v-z)/1.257),.826)
   verge(x-1.662,x+1.678,z-1.163,z+1.008,soilTop,.362)
   root(x,z,.148,r,18+o)
   for(let j=0;j<5;j++){
    const u=x+1.27*cos(o*2+j*1.87),v=z+.73*sin(j*.92)
    leafClump(u,v,soilTop(u,v)-.043,.588,j+o)
   }
  }
  // 晒场前路面略低于树根。停放车辆与铺面之间保留可步行的灰色带。
  for(let j=0;j<16;j++){
   const x=676.567+(j+.5)*1.259
   B(x,-879.62,foot,1.244,.844,.059+.014*sin(j*1.738),j%3?0xaca696:0xb3aa96,107)
  }
 }

}

function eastCourtyardGrades(){
 // 局部路面横坡。每道铺装在变坡处各自压低，门槛和轮胎不随装饰板升高。
 const clip=t=>min(1,max(0,t))
 const ease=t=>{t=clip(t);return t*t*(3-2*t)}
 const span=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n))
 const warm=0xc7c2b5,ash=0xb2b4af,sand=0xd1c9b9
 // 断面自西向东、逐行向南。路面保留原有铺地与阴影，植土与季节着色使用同一套世界坐标。
 function grade(rows,brick=false){
  const n=rows[0].length,m=rows.length,k=facets.p.length/3,walls=[]
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const [x,h,z]=rows[j][i],a=rows[j][max(0,i-1)],b=rows[j][min(n-1,i+1)]
   const c=rows[max(j-1,0)][i],d=rows[min(j+1,m-1)][i]
   const r=V(...d).sub(V(...c)).cross(V(...b).sub(V(...a))).normalize()
   facets.p.push(x,h,z);facets.n.push(r.x,r.y,r.z)
   if(brick){
    facets.c.push(.681,.675,.643,111);facets.code.push(0,0)
    facets.uv.push(z,.785*x)
   }else{
    facets.c.push(1,1,1,20);facets.code.push(0,site)
    facets.uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)
   }
   const p=k+i+j*n
   if(i&&j)facets.i.push(p-n-1,p,p-n,p-n-1,p-1,p)
   function side(u,v){walls.push([u,v])}
   if(!j&&i)side(a,rows[j][i])
   if(j===m-1&&i)side(rows[j][i],a)
   if(!i&&j)side(rows[j][i],c)
   if(i===n-1&&j)side(c,rows[j][i])
  }
  // 侧面会新加顶点，等全部坡面共享完顶点再封边。
  for(let [u,v] of walls){
    const x=v[0]-u[0],z=v[2]-u[2],l=hypot(x,z)
    face([u,v,[v[0],-.016,v[2]],[u[0],-.016,u[2]]],[z/l,0,-x/l],0x807566,6)
  }
 }
 function slope(xs,zs,height){
  grade(zs.map(z=>xs.map(x=>[x,height(x,z),z])))
 }
 function border(x,z,u,v,y,w,col,cut=1.23){
  const l=hypot(x-u,z-v),a=atan2(z-v,u-x),n=max(1,round(l/cut))
  stroke(x,z,u,v,-.014,w*.815,y*.859,0x787974,6)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   B(lerp(x,u,t),lerp(z,v,t),-.01,l/n-.014,w,y+.01,tint(col,.973+.043*cos(i*2.17+x)),6,0,a)
  }
 }
 function vent(x,z,y,a=0,len=1.285){
  at(x,z,a,()=>{
   B(0,0,-.008,len,.373,y+.016,0x798381,6)
   B(0,0,y+.005,len-.087,.28,.021,0x354344,6)
   const n=max(6,round((len-.086)/.118)),w=(len-.086)/n
   for(let i=0;i<n;i++)B(w*(i+.5-n*.5),0,y+.025,w*.396,.287,.02,0x909896,6)
   B(0,0,y+.026,len-.108,.047,.021,0x75817e,6)
  })
 }
 // 外圈按真实石沿下口收薄。沿道路一边降低，树干附近的坡脊和低地错开。
 function lawn(x,z,w,d,y,h,rad=0,limit=null){
  const r=min(rad,w*.347,d*.347),u=w/2,v=d/2
  const left=x-u,right=x+u,north=z-v,south=z+v
  const zs=span(north+r,south-r,max(3,ceil((d-r*2)/.882)))
  if(r){zs.unshift(north,north+.134*r,north+.5*r);zs.push(south-.5*r,south-.134*r,south)}
  const n=max(6,ceil(w/.867))
  const rows=zs.map(t=>{
   const a=max(0,abs(t-z)-v+r),f=r-sqrt(max(0,r*r-a*a))
   return span(left+f,right-f,n).map(p=>{
    const s=ease(min(p-left-f,right-f-p)/min(u*.819,2.429))*ease(min(t-north,south-t)/min(v*.92,2.77))
    const ridge=.713+.217*sin(.779*p+.487*t)+.13*cos(1.371*t-.29*p)
    return [p,y+s*h*ridge*(limit?limit(p,t):1),t]
   })
  })
  grade(rows)
  return (a,b)=>{
   let j=1
   while(j<rows.length-1&&b>zs[j])j++
   const v=clip((b-zs[j-1])/(zs[j]-zs[j-1]))
   const t=rows[j-1],q=rows[j],l=lerp(t[0][0],q[0][0],v),r=lerp(t[n][0],q[n][0],v)
   const s=clip((a-l)/(r-l))*n,i=min(n-1,floor(s)),p=s-i
   return p<v?(1-v)*t[i][1]+p*q[i+1][1]+(v-p)*q[i][1]:(1-p)*t[i][1]+(p-v)*t[i+1][1]+v*q[i+1][1]
  }
 }
 function grass(x,z,g,k,w=.732){
  const a=k*2.399+x+z
  for(let j=0;j<3;j++){
   const b=a+j*2.094,u=x+w*.157*cos(b),v=z+w*.157*sin(b)
   B(u,v,g(u,v)-.094,.135*w,w*.231,.097+w*(.207+.136*cos(b+k)**2),
    [0x4d743f,0x6a9042,0x88ab57][j],38,0,-b)
  }
 }
 function mulch(x,z,g,r){
  const a=x*2.61+z*3.721,y=g(x,z)
  const pt=(j,f=1)=>{
   const t=a+j*TAU/9,l=r*f*(1+.119*cos(j*2.53)),u=x+cos(t)*l,v=z+sin(t)*l*.886
   return [u,g(u,v)+(f<1?.067:.037),v]
  }
  for(let i=0;i<9;i++){
   const u=pt(i),v=pt((i+1)%9),p=pt(i,.71),q=pt((i+1)%9,.71)
   face([u,v,q,p],[0,1,0],tint(0x806240,.967+.127*cos(a+i*2.47)),6)
   face([p,q,[x,y+.057,z]],[0,1,0],i%2?0x6d5135:0x695034,6)
   const xx=v[0]-u[0],zz=v[2]-u[2],l=hypot(xx,zz)
   face([u,v,[v[0],-.009,v[2]],[u[0],-.009,u[2]]],[zz/l,0,-xx/l],0x6b583e,6)
   if(i%3===0)grass(u[0],u[2],g,i,.583)
  }
 }

 // 四食堂的深色转角窗、木凳、小灯柱和双棕榈之间是很开敞的灰色铺地。
 // 同一长院往北经五、七食堂，浅沟在台阶前改成暗沟。只抬升至原首级的一半。
 function diningYard(){
  const doors=[[-85.858,-78.568,404.14],[-73.895,-66.605,403.39],[-31.545,-24.255,403.89]]
  groundKeep(407.828,-73.44,9.043,43.794)
  groundKeep(407.734,-28.579,9.062,26.017)
  // 民族食堂的门线向内退了约六格。单独铺一块较深的斜坪，收口不留草条。
  rect(400.483,-34.837,6.816,6.609,'#c6c2b8')
  graniteRun(397.392,403.89,-37.895,-31.551,(x,z)=>.035+.017*clip((x-397.392)/6.498),4,4,ash,302)
  const strip=(x,z,d)=>.056+.062*clip((x-d)/3.035)+.009*sin(z*.73)
  function rail(x,z,u){
   B(x,(z+u)/2,.002,.218,u-z,.102,0x717573,6)
   for(let s of duo)B(x+s*.122,(z+u)/2,.004,.056,u-z,.12,0xb8b9b2,6)
  }
  for(let [i,[z,v,x]] of doors.entries()){
   const t=(z+v)*.5,y=(p,b)=>strip(p,b,x)
   const u=i===2?407.263:406.189
   graniteRun(x,u,z,v,y,5,2,i===2?0xccc9bf:0xbabbb6,i+732)
   graniteRun(u,409.414,z,v,(p,b)=>strip(u,b,x)+.033*clip((p-u)/(409.414-u)),4,2,warm,i+745)
   // 黑灰石带嵌在台阶前，靠墙的排水口分列于两边，留出正中。
   for(let s of duo){
    const side=t+3.111*s
    B(x+.478,side,.014,.889,.183,.057,0x828581,6)
    vent(x+.712,side-.188*s,y(x+.712,side)-.023,H,.793)
   }
  }
  for(let [a,b,left] of [[-95.113,-85.858,404.14],[-78.568,-73.895,404.139],[-66.605,-51.921,403.39],
     [-41.238,-31.545,403.89],[-24.255,-15.53,403.89]]){
   const u=a< -50?406.189:407.263,k=round((b-a)/2.136)
   const y=(x,z)=>.052+.069*clip((x-left)/(u-left))*ease(min(z+95.113,-15.522-z)/1.993)
   graniteRun(left,u,a,b,y,max(2,k),2,0xb9b9b1,round(3*a))
   graniteRun(u,409.414,a,b,(x,z)=>y(u,z)+.032*clip((x-u)/(409.414-u)),max(2,k),2,0xc4c4bc,round(7*a))
  }
  // 地面色带通过原通道延伸至多处树池的内侧。两排棕榈旁停放的车仍落在原坪面。
  for(let [z,v] of [[-95.113,-51.921],[-41.238,-15.53]]){
   const inner=409.679
   const end=412.071,ts=span(z,v,ceil((v-z)/2.237))
   grade(ts.map(b=>[inner,411.81,end].map(x=>[x,.064+.057*clip((end-x)/2.392)*ease(min(b-z,v-b)/1.973),b])),true)
   border(412.018,z,412.018,v,.108,.193,0x999992,.92)
   const k=z< -50?5:3
   for(let n=0;n<k;n++){
    const t=lerp(z,v,n/k),w=lerp(z,v,(n+1)/k),mid=t+.633
    rail(409.554,t,w)
    vent(409.554,mid,.092,H,.981)
   }
  }
  for(let [i,z] of [-53.739,-60.023,-66.012,-73.851,-78.549,-86.667,-94.211].entries()){
   const x=410.846+.147*cos(4.718*i)
   // 旧石框与篦板保持原位。井口露出一圈沉土，控制在框内。
   B(x,z,.048,1.408,1.569,.049,0x726452,6)
   mulch(x,z,()=>.084,.528)
   for(let s of duo)B(x+s*.681,z,.109,.054,1.369,.023,0x858581,6)
  }
  for(let [x,z] of [[404.922,-14.172],[404.461,-8.437]]){
   const low=()=>.094
   B(x,z,.042,1.54,1.825,.057,0x685942,6)
   mulch(x,z,low,.577)
   for(let j=0;j<5;j++)grass(x+.57*cos(j*1.261),z+.708*sin(j*1.26),low,j+2,.688)
  }
  // 入口两侧的旧门柱不移动，木脚低端埋在浅色压条内。
  for(let v of [-18.649,-21.869]){
   graniteRun(402.936,403.89,v-1.545,v+1.545,.063,3,1,ash,326)
   for(let s of duo)B(404.107,v+s*.934,.039,.727,.236,.071,0x787a72,6)
  }
 }
 diningYard()

 // 东十九与东二十。半圆连厅面向院内，原两条长草带一北一南错开。
 // 两端留出门前的平台和向东衔接的路口，中间一段向两侧浅沟找坡。
 function graduateYard(){
  groundKeep(349.433,162.497,24.526,11.969)
  const center=162.433,xs=[340.204,342.197,345.612,351.997,354.277,357.462,361.805]
  const length=(x,z)=>.032+.093*ease(min(x-340.204,361.805-x)/3.862)+.033*(1-clip(abs(z-center)/2.054))
  for(let j=1;j<xs.length;j++){
   const x=xs[j-1],u=xs[j],n=max(2,round((u-x)/1.364))
   for(let s of duo){
    const t=center+s*2.053
    graniteRun(x,u,min(center,t),max(center,t),length,2,n,j===1||j===6?sand:warm,541+j*s)
   }
  }
  for(let [a,b] of [[340.204,343.492],[354.285,357.464]]){
   graniteRun(a,b,156.715,160.379,(x,z)=>.061+.065*(z-156.715)/3.664,3,round((b-a)/1.304),ash,178)
  }
  for(let [a,b] of [[340.204,342.057],[353.883,357.464]]){
   graniteRun(a,b,164.489,168.379,(x,z)=>.117-.059*(z-164.489)/3.89,3,3,ash,149)
  }
  for(let [x,z,w,d] of [[348.898,158.902,10.372,2.934],[347.966,166.319,11.405,2.871]]){
   const y=z<center?.438:.527,l=x-w/2,r=x+w/2,a=z-d/2,v=z+d/2
   const g=lawn(x,z,w,d,.132,y,.311)
   for(let k of duo){
    const b=z+k*(d/2+.061),u=x+k*(w/2+.067)
    border(l+.254,b,r-.254,b,.179,.168,0xb9bab2,1.362)
    border(u,a+.239,u,v-.239,.18,.168,0xc5c1b5)
    for(let s of duo)border(u,z+s*(d/2-.237),x+k*(w/2-.251),z+s*(d/2+.061),.178,.169,0xbab7ac)
   }
   // 近连楼这一侧是旧树，北侧原有的两丛矮篱分别保留梢头。
   if(z>center)mulch(345.293,166.372,g,.667)
   else for(let [px,pz] of [[346.18,158.512],[349.692,158.886]])mulch(px,pz,g,.536)
   const sign=z>center?-1:1
   for(let j=0;j<11;j++){
    const a=l+.627+(w-1.254)*j/10,b=z+sign*(.834+.188*sin(2.17*j))
    if(j%4!==2)grass(a,b,g,j+round(z),.892+.218*cos(1.63*j))
    if(j%4===0)grass(a+.186,b-.345*sign,g,j,.626)
   }
   for(let px of [l+.57,r-.57])vent(px,z+sign*(d/2+.641),length(px,z+sign*(d/2+.641))-.024,0,1.082)
  }
  rect(339.543,162.411,1.322,4.197,'#ada99f')
  // 旧门槛高 .155，台下为深灰色的入户排水篦。两侧保留浅砖色散水。
  for(let s of duo){
   const z=center+s*1.247
   vent(340.794,z,length(340.794,z)-.018,H,1.103)
  }
  graniteRun(357.464,361.794,160.23,160.379,.069,1,3,0x9fa29f,218)
 }
 graduateYard()

 // 东二十一、二十二。交付航拍可见深色院路中嵌有圆角浅边的草坪。
 // 主楼下的四块草坪与南院小草坪分开，后者东端收在连廊西墙之前。
 function solarYard(){
  const rimColor=0xd1d4cd
  function island(x,z,w,d,h,id){
   const u=w*.5,v=d*.5,r=min(.738,u*.36),b=.139
   // 旧白色平面伸到实体路缘外，缩图时会糊出亮环。将石沿下方恢复为道路底色。
   rect(x,z,w+.996,d+1.007,'#626971',0,r+.478)
   rect(x,z,w,d,id%2?'#88ac63':'#91b46a',0,r)
   const g=lawn(x,z,w,d,.164,h,r)
   const corner=(x,z,i)=>{
    const a=H*i
    // 圆角三块楔石的两边分别沿草坪和道路行进，弯角不露黑缝。
    const pt=(t,w,y)=>[x+(r+w)*cos(t),y,z+(r+w)*sin(t)]
    for(let j=0;j<3;j++){
     const t=a+j*PI/6,p=t+PI/6,mid=(t+p)*.5
     const A=pt(t,-.006,.212),B=pt(t,.284,.212),C=pt(p,.284,.212),D=pt(p,-.006,.212)
     const col=j===1?0xc6cac3:rimColor
     face([A,D,C,B],[0,1,0],col,6)
     face([B,C,pt(p,.284,-.014),pt(t,.284,-.014)],[cos(mid),0,sin(mid)],col,6)
     face([D,A,pt(t,-.006,-.014),pt(p,-.006,-.014)],[-cos(mid),0,-sin(mid)],0x999d94,6)
    }
   }
   for(let s of duo){
    border(x-u+r,z+(v+b)*s,x+u-r,z+(v+b)*s,.212,.29,rimColor,1.183)
    border(x+(u+b)*s,z-v+r,x+(u+b)*s,z+v-r,.212,.291,rimColor,1.277)
    for(let j of duo)corner(x+j*(u-r),z+s*(v-r),s>0?(j>0?0:1):(j<0?2:3))
   }
   // 树干位于二十一号西侧第二块草坪的边缘，给余下的三处留开阔草面。
   if(id===1)mulch(395,72.5,g,.46)
   if(id===4||id===5){
    mulch(x,z,g,.787)
    // 旧灌木在冠心，短枝沿四周伸出。小块叶稍承担季相变化。
    for(let j=0;j<11;j++){
     const a=2.399*j+id,t=j/11,dx=.983-.618*t
     const p=x+dx*cos(a),v=z+.886*dx*sin(a),y=g(p,v),h=.872+.311*t+.053*cos(a*3)
     B(p,v,y-.116,.674-.196*t,.621-.084*t,max(.219,h-y+.116),j%2?0x578142:0x4e743c,2,0,a)
     B(p+.034,v+.104,h-.076,.371,.331,.219+.142*cos(a)**2,j%2?0x719c41:0x84a64d,38,0,a+.218)
    }
   }
   const sign=id%2?1:-1
   for(let j=0;j<4;j++){
    const p=x+sign*(u-.653-.224*j),q=z-v+.585+.331*j+.277*sin(id*1.72+j)
    if(id!==1||p<394.393)grass(p,q,g,id*7+j,.721+.108*cos(1.735*j))
   }
   if(id===6)return
   // 窄薄的检查井盖与排水口落在深色道路上，院内保持足够通行净宽。
   const q=z+v+.769
   if(id%2===0)vent(x-.476,q,.096,0,.937)
  }
  groundKeep(396.477,73.394,36.485,7.721)
  groundKeep(391.674,99.187,25.784,10.847)
  // 端头在柱廊前退到原标高，避免把车道横向切断。
  for(let [a,b,x,z,h,d] of [[378.334,414.637,396.541,73.438,3.722,.062],[378.881,404.464,391.824,99.266,5.349,.067]]){
   const zs=[z-h,z-h+.685,z-h+1.224,z,z+h-1.224,z+h-.685,z+h]
   slope([a,a+.802,x,b-.73,b],zs,(u,v)=>.024+d*ease(min(u-a,b-u)/.689)*ease((h-abs(v-z))/.884))
  }
  // 伸出的半格靠近穿堂的树池。第二与第三块之间保留从门廊到院路的缺口。
  island(382.416,73.292,6.714,4.072,.347,0)
  island(391.751,73.292,7.676,4.072,.296,1)
  island(400.467,73.292,6.204,4.072,.335,2)
  island(409.064,73.292,6.714,4.072,.262,3)
  island(383.95,99.24,8.59,6.329,.449,4)
  island(394.65,99.24,8.59,6.329,.393,5)
  rect(402.519,99.24,4.041,7.183,'#626971')
  island(402.541,99.24,3.182,6.329,.24,6)
  // 西侧通风井与东侧连廊旁各设收水口，连廊过道不设突起。
  for(let x of [381.761,402.43])vent(x,104.076,.056,0,1.017)
 }
 solarYard()

 // 敬文图书馆。浅石台阶的中轴与旧白檐的轴线各自对齐，保留东侧三列单车的轮胎接地。
 function libraryCourt(){
  groundKeep(706.771,17.454,61.152,12.806)
  groundKeep(697.789,10.626,15.802,3.417)
  const x0=689.746,x1=698.087,x2=703.876,x3=705.917
  const drive=(x,z)=>.061+.057*clip((23.79-z)/12.641)+.011*cos((x-700.977)*.683)
  // 白檐前的两根小柱在板上，前排板将低一级踏步留在外面。
  graniteRun(x0,x1,9.008,14.161,(x,z)=>.058+.066*(z-9.008)/5.153,3,5,0xc9c8bd,191)
  graniteRun(x0,x1,14.161,23.794,drive,6,5,warm,232)
  graniteRun(x1,x2,14.161,15.849,drive,2,5,0xb3b5af,244)
  graniteRun(x1,x2,15.849,23.794,drive,5,4,0xd6cfc1,258)
  graniteRun(x2,x3,9.271,23.794,drive,8,2,0xb5b5b0,272)
  for(let x of [699.041,702.913]){
   vent(x,14.685,drive(x,14.685),0,.969)
  }
  // 由楼梯下口伸出的两条窄边带跟随石板向街道放坡。
  for(let x of [698.15,703.814]){
   for(let j=0;j<8;j++){
    const z=15.897+(j+.5)*.985
    B(x,z,.033,.114,.967,drive(x,z)-.022,0x83867e,6)
   }
  }
  graniteRun(x3,723.917,20.367,23.794,(x,z)=>.042+.042*(z-20.367)/3.427,2,11,0xbcbab1,147)
  for(let x of [707.852,714.339,720.804]){
   for(let s of duo){
    border(x+s*1.338,12.334,x+s*1.338,20.024,.039,.091,0xe5e4dc,1.938)
   }
   vent(x,20.11,.035,0,1.293)
  }
  // 原图中的白干树、灯杆和路角绿色废物箱；灯杆和围石处都压回旧标高。
  for(let [x,z,w,d,lamp,trees] of [
    [684.014,17.608,11.28,11.963,681.213,[[679.795,14.863],[684.052,15.371],[688.383,18.907]]],
    [730.549,17.554,13.081,11.964,732.715,[[726.319,14.917],[731.721,17.529],[735.334,14.657]]]]){
   const limit=(p,q)=>.17+.83*ease(hypot(p-lamp,q-21.543)/1.934)
   const g=lawn(x,z,w-.092,d-.093,.111,.463,0,limit)
   for(let [a,b] of trees){
    mulch(a,b,g,.672)
    for(let j=0;j<4;j++){
     const t=j*1.362+a,u=a+.974*cos(t),v=b+.956*sin(t)
     if(abs(u-x)<w/2-.333)grass(u,v,g,j,.641)
    }
   }
   const pad=g(lamp,21.543)
   B(lamp,21.543,.021,.637,.639,pad+.032,0xa1a195,6)
   B(lamp,21.543,pad+.051,.291,.286,.166,0x494c4a,6)
   for(let i=0;i<6;i++){
    const p=x+(w-1.862)*(i/5-.5)
    const q=z+d*.5-.617-.086*cos(i*x)
    if(i===3||x>700&&i===0)continue
    grass(p,q,g,i,.716+.146*cos(i))
    grass(p+.235,q-.232,g,i+3,.621)
   }
  }
  at(679.129,22.671,.114,()=>{
   B(0,0,.019,.908,.817,.228,0xacaca4,6)
   for(let s of duo){
    B(.253*s,-.126,.219,.117,.231,.229,0x394342,6)
    B(.253*s,.195,.211,.082,.081,.203,0x3c5d47,6)
   }
   B(0,0,.358,.605,.562,.775,0x338153,6)
   B(0,0,1.123,.683,.636,.071,0x236040,6)
   B(0,-.05,1.191,.657,.546,.16,0x439652,6)
   B(0,.235,1.169,.463,.12,.114,0x1d4031,6)
   B(0,.291,.861,.327,.036,.176,0xc9dcc3,6)
  })
 }
 libraryCourt()
}
