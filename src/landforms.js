// One continuous surface for the entire island. Keep the painted plan as UVs,
// then give the turf, roads and shoulders their own elevations. Hand-modelled
// banks, tree pits and stonework can reserve a rectangle in world coordinates.
function groundKeep(x,z,w,d,angle=0){
 ;(current.keptLand??=[]).push([x,z,w,d,angle])
}
function buildLandforms(){
 const oldSeed=seed,oldPart=part,first=facets.i.length
 current.startLandBox=boxes.length
 current.keptLand??=[]
 part=0
 ;[tianciLandform,dushuLandform,yangchengLandform,wujiangLandform][site]()
 seed=oldSeed
 const stats={hand:(facets.i.length-first)/3},land=gradeField(stats)
 const datum={s:land.s,ox:land.ox,oz:land.oz,N:land.N,p:land.p,h:land.h,top:new Map()}
 current.land=datum
 datum.paint=new Map()
 // 情人坡使用较早生成的高草坡面。保留坡顶曲线，排除其他建筑面。
 registerLand(site?first:0,datum,first)
 const surface=facets.i.length
 terrainSkin(land)
 const shoulder=facets.i.length
 stats.base=(shoulder-surface)/3
 formRoadEdges(land)
 dressCourtEdges(land)
 serviceCovers(land)
 stats.edges=(facets.i.length-shoulder)/3
 registerLand(shoulder,datum)
 current.gradedRoads=land.segs
 castAprons(land)
 placeRoadMarkings(land)
 delete datum.paint
 const dress=facets.i.length
 stats.paint=(dress-shoulder)/3-stats.edges
 plantMargins(land)
 stats.margin=(facets.i.length-dress)/3
 stats.handCells=datum.top.size
 if(DEBUG)current.groundStats=stats
 part=oldPart;seed=oldSeed
}
// Extra triangular surfaces here are only the low, walkable ones. Overhead
// elements, planting, large steps and bridge decks keep their own transforms.
function registerLand(first,g,handStart=0){
 const {p,i}=facets
 for(let j=first;j<i.length;j+=3){
  const hill=j<handStart
  if(hill&&facets.c[i[j]*4+3]!==93)continue
  let a=3*i[j],b=3*i[j+1],c=3*i[j+2]
  const y=p[a+1],v=p[b+1],w=p[c+1],hi=max(y,v,w)
  if(hi<.012||!hill&&hi>1.73)continue
  const x=p[a],z=p[a+2],ux=p[b]-x,uz=p[b+2]-z,vx=p[c]-x,vz=p[c+2]-z
  const area=uz*vx-ux*vz
  if(area<.00004)continue
  const tri=[x,z,y,-vz/area,vx/area,uz/area,-ux/area,v-y,w-y,hi]
  const right=floor(max(x,p[b],p[c])/12),south=floor(max(z,p[b+2],p[c+2])/12)
  for(let ix=floor(min(x,p[b],p[c])/12);ix<=right;ix++){
   for(let iz=floor(min(z,p[b+2],p[c+2])/12);iz<=south;iz++){
    const key=ix+iz*4096
    let list=g.top.get(key);if(!list)g.top.set(key,list=[])
    list.push(tri)
    if(handStart&&!hill&&hi<=.46){
     const k=facets.c[i[j]*4+3]
     if(k===20||k===111||k===114||k===112||k===119||k===120||k===124||k===125){
      let arr=g.paint.get(key)
      if(!arr)g.paint.set(key,arr=[])
      arr.push(tri)
     }
    }
   }
  }
 }
}
function landLevel(g,x,z){
 const a=(x-g.ox)/g.s,b=(z-g.oz)/g.s
 const i=floor(a),j=floor(b)
 if(i<0||j<0||i>=g.N||j>=g.N)return 0
 const off=i+j*g.p,fx=a-i,fz=b-j,h=g.h
 const nw=h[off],ne=h[off+1],sw=h[off+g.p],se=h[off+g.p+1]
 // Interpolate on the same diagonal as the visible pair of triangles.
 if((i+j)&1)return fx+fz<1?nw+(ne-nw)*fx+(sw-nw)*fz:se+(sw-se)*(1-fx)+(ne-se)*(1-fz)
 return fx<fz?nw+(se-sw)*fx+(sw-nw)*fz:nw+(ne-nw)*fx+(se-ne)*fz
}
function landHeight(x,z){
 const g=current.land
 if(!g)return 0
 let y=landLevel(g,x,z)
 const list=g.top.get(floor(x/12)+4096*floor(z/12))
 if(list)for(let t of list){
  if(y>=t[9])continue
  let u=x-t[0],v=z-t[1],a=u*t[3]+v*t[4]
  if(a<-.00005||a>1.00005)continue
  let b=u*t[5]+v*t[6]
  if(b<-.00005||a+b>1.00005)continue
  y=max(y,t[2]+a*t[7]+b*t[8])
 }
 return y
}
// World-space quads use the same winding as the main island (positive Y up).
// UVs can be given in metres, independent of the size of a concrete section.
function landQuad(a,b,c,d,n,col,kind,v=0,len=1,width=1,f=facets){
 const i=f.p.length/3,r=(col>>16)/255,g=(col>>8&255)/255,t=(col&255)/255
 f.p.push(...a,...b,...c,...d)
 for(let k=0;k<4;k++){f.c.push(r,g,t,kind);f.code.push(0,v);f.n.push(...n)}
 f.uv.push(0,0,len,0,len,width,0,width)
 f.i.push(i,i+1,i+2,i,i+2,i+3)
}
function landNoise(x,y,k=0){
 let n=Math.imul(x+2317,14716391)^Math.imul(y-1777,77928203)^Math.imul(k+367,374761393)
 n=Math.imul(n^(n>>>13),1274126177)
 return ((n^(n>>>16))>>>0)/4294967296
}

function gradeField(stats){
 const {cx,cz,texSize,topRing}=current
 // A little over one map unit per node. A thin pavement is modelled with
 // a separate cross section, so it need not be sampled by a huge grid.
 const N=site===0?1024:512,p=N+1,s=texSize/N,ox=cx-texSize*.5,oz=cz-texSize*.5
 const h=new Float32Array(p*p),inside=new Uint8Array(p*p),border=new Uint8Array(p*p)
 const lock=new Uint8Array(p*p),turf=new Uint8Array(p*p),lane=new Uint8Array(p*p)
 const dist=new Uint8Array(p*p),hard=new Uint8Array(p*p)
 const M=ground.width,scale=M/texSize
 const fall=new Float32Array(p*p),courtYard=new Uint8Array(p*p)
 const img=pen.getImageData(0,0,M,M).data
 function pixel(x,z){
  const a=floor((x-ox)*scale),b=floor((z-oz)*scale)
  return a>=0&&b>=0&&a<M&&b<M?4*(a+b*M):-4
 }
 function cell(x,z){
  const a=round((x-ox)/s),b=round((z-oz)/s)
  return a>=0&&b>=0&&a<=N&&b<=N?a+b*p:0
 }
 function occupy(x,z,w,d,angle,k,margin){
  let a=cos(angle),b=sin(angle),W=w*.5+margin,D=d*.5+margin
  let dx=(abs(a)*W+abs(b)*D)/s,dz=(abs(a)*D+abs(b)*W)/s
  const mx=(x-ox)/s,mz=(z-oz)/s
  const l=max(0,ceil(mx-dx)),r=min(N,floor(mx+dx)),n=max(0,ceil(mz-dz)),u=min(N,floor(mz+dz))
  for(let j=n;j<=u;j++)for(let i=l;i<=r;i++){
   let x=(i-mx)*s,z=(j-mz)*s
   if(abs(x*a-z*b)<=W&&abs(x*b+z*a)<=D)lock[i+p*j]|=k
  }
 }
 // Masks are derived before the cast-shadow pass. The millimetre-high
 // paint of a crossing is not mistaken for the material beneath a tree.
 const gridLoop=loop=>loop.map(([x,z])=>[(x-ox)/s,(z-oz)/s])
 // The underpass portal is a hole in the ground mesh, not another water body.
 const contours=[topRing,...(current.beds||[]),...(current.cutouts||[])].map(gridLoop)
 for(let j=0;j<=N;j++){
  const cuts=[]
  for(const poly of contours)for(let i=0;i<poly.length;i++){
   const a=poly[i],b=poly[(i+1)%poly.length]
   if((a[1]>j)!==(b[1]>j))cuts.push(a[0]+(j-a[1])*(b[0]-a[0])/(b[1]-a[1]))
  }
  cuts.sort((a,b)=>a-b)
  for(let i=0;i<cuts.length;i+=2)inside.fill(1,p*j+max(0,ceil(cuts[i])),p*j+min(p,ceil(cuts[i+1])))
 }
 for(const poly of contours)for(let j=0;j<poly.length;j++){
  const a=poly[j],b=poly[(j+1)%poly.length],n=ceil(hypot(b[0]-a[0],b[1]-a[1])*1.35)+1
  for(let i=0;i<=n;i++){
   const x=floor(lerp(a[0],b[0],i/n)),z=floor(lerp(a[1],b[1],i/n))
   for(let mz=max(0,z-1);mz<=min(N-1,z+1);mz++)for(let mx=max(0,x-1);mx<=min(N-1,x+1);mx++){
    let u=mz*p+mx;border[u]=1
    lock[u]=lock[u+1]=lock[u+p]=lock[u+p+1]=8
   }
  }
 }
 for(let [x,z,angle,w,d] of current.courts)occupy(x,z,w*2,d*2,angle,2,1.18)
 // Reserve the footprint of each low deck, including bent and pitched
 // approaches made of triangles. A centreline test misses the outside of
 // the bend and the ground can interpolate back through the painted edge.
 // Leave room underneath elevated spans for lawns and streets.
 for(const r of current.quayDecks?roads.concat(current.quayDecks):roads){
  if(!r.deck)continue
  for(let j=1;j<r.ps.length;j++){
   const a=r.deck[j-1],b=r.deck[j]
   if(min(a,b)>1.6)continue
   const [x,z]=r.ps[j-1],[u,v]=r.ps[j],len=hypot(u-x,v-z)
   if(len<.001)continue
   const end=(a>1.6||b>1.6)?(1.6-min(a,b))/abs(b-a):1
   const t=a<=b ? .5*end : 1-.5*end
   // Each corner of a terrain cell contributes to the surface. Measure
   // its reach in the segment frame, even on diagonal roads.
   const reach=s*(abs(u-x)+abs(v-z))/len
   occupy(lerp(x,u,t),lerp(z,v,t),len*end,r.w,atan2(z-v,u-x),4,reach+.09)
  }
 }
 for(let [x,z,w,d,a] of current.keptLand)occupy(x,z,w,d,a,4,.68*s)
 // Lock the grid corners under low, hand-laid triangles too. A curved
 // apron can extend beyond its rectangular reserve at a path junction.
 if(stats.hand){
  const {p:pos,i:indices}=facets
  for(let j=indices.length-3*stats.hand;j<indices.length;j+=3){
   const a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3
   const low=min(pos[a+1],pos[b+1],pos[c+1])
   if(low<.002||low>.24)continue
   const x=pos[a],z=pos[a+2],u=pos[b],v=pos[b+2],m=pos[c],n=pos[c+2]
   if((v-z)*(m-x)-(u-x)*(n-z)<.00004)continue
   const left=max(0,floor((min(x,u,m)-ox)/s)),right=min(N,ceil((max(x,u,m)-ox)/s))
   const north=max(0,floor((min(z,v,n)-oz)/s)),south=min(N,ceil((max(z,v,n)-oz)/s))
   for(let row=north;row<=south;row++)for(let col=left;col<=right;col++)lock[col+row*p]|=4
  }
 }
 for(let [x,z,w,d] of current.footings||[])occupy(x,z,w,d,0,16,.566)
 for(let j=0;j<boxes.length;j+=11){
  const w=boxes[j+3],d=boxes[j+4],ht=boxes[j+5],k=boxes[j+7],y=boxes[j+2]-ht*.5
  if(y>.22||y+ht<.013||k===1||k===2||k===7||k<0||max(w,d)<.483&&!(ht<=.65&&w*d>.1&&k!==64))continue
  // Avoid burying the plinths of buildings, existing kerbs and apron stairs.
  // A bollard or tree instead meets the earth along its original buried foot.
  if(w*d<.36&&ht>.85)continue
  if(y<-.5&&ht>4&&w*d>700)continue
  const a=boxes[j+9]
  // A low tread, sill or paving stone may be narrower than one grid cell.
  // Hold its supporting vertices at datum; keep soil around trunks.
  const pad=y+ht<=.238&&k!==64?s*(abs(cos(a))+abs(sin(a))):min(w,d)<.83?.45:.76
  occupy(boxes[j],boxes[j+1],w,d,a,1,pad)
 }
 for(let j=1;j<N;j++)for(let i=1;i<N;i++){
  let u=i+p*j
  if(!inside[u])continue
  let v=4*(floor(i*M/N)+floor(j*M/N)*M),r=img[v],g=img[v+1],b=img[v+2]
  if(g>1.065*r&&g>1.14*b&&g>88&&b<166){
   turf[u]=1
   if(!lock[u])dist[u]=254
  }else if(b>r*1.235&&b>g*.86&&g>r*1.2)lock[u]|=8
  else if(r>147&&g>120&&b<g*.91&&g<r&&r-b>27)hard[u]=1
  else if(r>64&&max(r,g,b)-min(r,g,b)<29)hard[u]=2
 }
 // Roadbed grades are computed from the original centre lines, including
 // diagonal and curved spans. No second asphalt surface covers the paint.
 const segs=[],near=new Map(),step=14
 for(let r of current.quays?roads.concat(current.quays):roads){
  if(r.deck||r.type< -1)continue
  let pos=0
  for(let i=1;i<r.ps.length;i++){
   const [x,z]=r.ps[i-1],[a,b]=r.ps[i],len=hypot(a-x,b-z)
   if(len<.03)continue
   const tx=(a-x)/len,tz=(b-z)/len,hw=.5*r.w,car=r.type>0
   const pad=car?(r.curbOnly&&r.curbOnly(x,z,a,b)?.433:1.285):.316,scope=hw+pad+2.4
   let line={x,z,a,b,len,tx,tz,hw,pad,car,r,idx:i,pos}
   segs.push(line)
   for(let iz=floor((min(z,b)-scope)/step);iz<=floor((max(z,b)+scope)/step);iz++)
    for(let ix=floor((min(x,a)-scope)/step);ix<=floor((max(x,a)+scope)/step);ix++){
     const key=ix+iz*4096
     let arr=near.get(key);if(!arr)near.set(key,arr=[])
     arr.push(line)
    }
   const left=max(0,ceil((min(x,a)-scope-ox)/s)),right=min(N,floor((max(x,a)+scope-ox)/s))
   const north=max(0,ceil((min(z,b)-scope-oz)/s)),south=min(N,floor((max(z,b)+scope-oz)/s))
   const crown=car?min(.166,.07+hw*.013):.084
   for(let j=north;j<=south;j++)for(let k=left;k<=right;k++){
    const u=k+j*p,dx=ox+k*s-x,dz=oz+j*s-z
    const across=dx*tz-dz*tx
    if(abs(across)>scope)continue
    const along=dx*tx+dz*tz,ex=max(0,-along,along-len)
    if(ex>scope)continue
    const d=sqrt(across*across+ex*ex)
    if(d>hw+pad+.56)continue
    if(d<hw+pad+.21){dist[u]=0;lane[u]=car?2:max(lane[u],1)}
    if(d<hw+pad)fall[u]=max(fall[u],1.+min(1,d/hw))
    if(d>hw+.25||lock[u]||!inside[u]||turf[u]||!hard[u]&&img[pixel(ox+k*s,oz+j*s)]<145)continue
    // Crossfall to the two gutters, with a very low longitudinal grade.
    const t=min(1,d/(hw+.25)),u0=.94+.055*sin((dx+x)*.142+(dz+z)*.139)
    let grade=crown*u0*(1-t*t)
    h[u]=max(h[u],grade)
   }
   pos+=len
  }
 }
 // An entrance apron is distinct from a marked street. Keep the outline
 // of the courtyard painted by the campus model, grade its interior away
 // from the high point and preserve facade thresholds along its perimeter.
 for(let j=1;j<N;j++)for(let i=1,u=j*p+1;i<N;i++,u++){
  if(!inside[u]||!hard[u]||lock[u]||lane[u])continue
  courtYard[u]=1+min(9,courtYard[u-1],courtYard[u-p],courtYard[u-p-1],courtYard[u-p+1])
 }
 let aprons=0
 for(let j=N-1;j>0;j--)for(let i=N-1,u=j*p+i;i>0;i--,u--){
  if(!courtYard[u])continue
  const d=min(courtYard[u],1+min(courtYard[u+1],courtYard[u+p],courtYard[u+p-1],courtYard[u+p+1]))
  courtYard[u]=d
  // The first course is flush with doors, steps and pond edges.
  fall[u]=max(fall[u],.766)
  if(d<2)continue
  const x=ox+i*s,z=oz+j*s
  h[u]=min(.163,(d-.927)*s*.045)*(.925+.065*sin(x*.238-z*.084))
  aprons++
 }
 stats.aprons=aprons
 // A two-pass chamfer transform bounds each rise by the available soil.
 // This holds the thresholds of doors, paths, courts and water at datum.
 for(let j=1;j<N;j++)for(let i=1,u=j*p+1;i<N;i++,u++){
  if(dist[u])dist[u]=min(dist[u],dist[u-1]+3,dist[u-p]+3,dist[u-p-1]+4,dist[u-p+1]+4)
 }
 let peak=0,total=0,roadCount=0
 for(let j=N-1;j>0;j--)for(let i=N-1,u=j*p+i;i>0;i--,u--){
  if(!dist[u]){if(lane[u]&&h[u]>.015)roadCount++;continue}
  dist[u]=min(dist[u],dist[u+1]+3,dist[u+p]+3,dist[u+p+1]+4,dist[u+p-1]+4)
  let x=ox+i*s,z=oz+j*s,t=dist[u]*s/3
  const swell=.353*sin(.116*x+.054*z+site)+.281*sin(.088*z-.128*x)+.176*sin(.321*x+.174*z)+.19*sin(.39*z-.09*x)
  const root=.072*cos(.62*x-.301*z)*sin(.334*x+.648*z)
  let v=(.219+swell*.122+root)*min(1,t/2.17)
  v+=ease(min(1,max(0,t-1.18)/5.84))*(.289+.268*swell)
  v+=ease(min(1,t/13.91))*(.37+.316*sin(x*.071-z*.065))
  if(!site&&abs(x)<38.05&&z>27.55&&z<152.07){
   // 林堂大草坪保持中央开阔。中间微隆，侧边缓缓落向树列。
   let side=max(0,1-(x/38.05)**2),end=max(0,1-((z-89.81)/62.18)**2)
   const strip=abs(x)-33.5
   const bank=.184*max(0,1-strip*strip/18)*(.81+.19*sin(z*.257))
   const roll=(.365+.077*sin(z*.176)+.065*cos(x*.168+z*.096))*side*end
   v=min(1,t/2.74)*(.133+.082*swell+.036*sin(x*.506)+roll)+bank*min(1,t/2.28)
  }
  h[u]=max(.001,v)
  peak=max(peak,h[u]);total++
 }
 stats.turf=total;stats.asphalt=roadCount;stats.peak=+peak.toFixed(3)
 return {N,p,s,ox,oz,h,inside,border,lock,turf,lane,dist,hard,cell,pixel,img,segs,near,step,fall,stats,contours}
}

// Keep full precision for world coordinates, UVs and the phase along a long
// road. Half floats store the palette, material code and crossfall. Signed
// normals still have more precision than the differences between slopes.
function terrainBuffers(f){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(f.p,3))
 const normals=new Int16Array(f.n.length)
 for(let i=0;i<f.n.length;i++)normals[i]=round(32767*clamp(f.n[i],-1,1))
 geo.setAttribute('normal',new T.BufferAttribute(normals,3,true))
 const paint=new Uint16Array(f.c.length)
 for(let i=0;i<f.c.length;i++)paint[i]=T.DataUtils.toHalfFloat(f.c[i])
 geo.setAttribute('tone',new T.Float16BufferAttribute(paint,4))
 geo.setAttribute('code',new T.Float32BufferAttribute(f.code,2))
 geo.setAttribute('uv',new T.Float32BufferAttribute(f.uv,2))
 geo.setIndex(f.i)
 return geo
}

function placeMargins(){
 const lists=current.tufts
 if(!lists)return
 for(let [type,items] of lists){
  const f=tuftShape(type)
  const mesh=new T.InstancedMesh(terrainBuffers(f),mainMat,items.length/5)
  for(let i=0;i<items.length;i+=5){
   const size=items[i+3],c=cos(items[i+4])*size,s=sin(items[i+4])*size
   mat4.set(c,0,s,items[i], 0,size,0,items[i+1], -s,0,c,items[i+2], 0,0,0,1)
   mesh.setMatrixAt(i/5,mat4)
  }
  mesh.layers.set(1)
  mesh.name='verge'
  world.add(mesh)
 }
 current.tufts=null
}

// Binary right triangles share their split decisions at every edge midpoint.
// Long stretches of flat paving can stay extremely coarse. Curved road crowns,
// banks and the contour are refined without introducing T junctions.
function terrainSkin(g){
 const {N,p,s,ox,oz,h,inside,border,contours}=g
 const split=new Uint8Array(p*p)
 const tolerance=mobile?.054:.034
 // Any triangle touching the contour is subdivided down to a single cell.
 const edge=[]
 for(let y=0;y<N;y++)for(let x=0,i=y*p;x<N;x++,i++){
  if(!border[i])continue
  edge.push(i)
  split[i]=split[i+1]=split[i+p]=split[i+p+1]=1
 }
 function midpoint(i,d,u){
  // A lower tolerance in the roadbed preserves its small crossfall.
  if(!h[i]&&(h[i-d]||h[i+d]))return true
  return abs(h[i]-.5*(h[i-d]+h[i+d]))>(g.lane[i]?u*.63:u)
 }
 for(let side=2;side<=N;side*=2){
  const half=side/2,d=half*p,q=half>>1,t=q*p
  const eps=tolerance*(side===2?1:side===4?.795:.515)
  for(let y=0;y<=N;y+=side)for(let x=0,i=y*p;x<=N;x+=side,i+=side){
   if(x<N){
    let k=i+half
    if(midpoint(k,half,eps)||q&&(split[k-q+t]||split[k+q+t]||split[k-q-t]||split[k+q-t]))split[k]=1
   }
   if(y<N){
    let k=i+d
    if(midpoint(k,d,eps)||q&&(split[k-q+t]||split[k+q+t]||split[k-q-t]||split[k+q-t]))split[k]=1
   }
  }
  for(let y=0;y<N;y+=side)for(let x=0,i=y*p+d+half;x<N;x+=side,i+=side){
   if(split[i-d]||split[i+d]||split[i+half]||split[i-half]||
      midpoint(i,d+half,eps)||midpoint(i,d-half,eps))split[i]=1
  }
 }
 // Dropped nodes inherit the plane through the vertices that actually
 // survived simplification. The root collars and shoes share this grid.
 for(let side=N;side>=2;side>>=1){
  const half=side/2,d=half*p
  for(let y=0;y<=N;y+=side)for(let x=0,i=y*p;x<=N;x+=side,i+=side){
   if(x<N&&!split[i+half])h[i+half]=.5*(h[i]+h[i+side])
   if(y<N&&!split[i+d])h[i+d]=.5*(h[i]+h[i+2*d])
   const u=i+d+half
   if(x<N&&y<N&&!split[u])h[u]=((x+y)&side)?.5*(h[i+2*d]+h[i+side]):.5*(h[i]+h[i+2*d+side])
  }
 }
 const f=facets,begin=f.p.length/3,jump=new Uint32Array(p*p)
 const inv=1/N
 function point(i){
  if(jump[i])return jump[i]-1
  let x=i%p,z=floor(i/p),y=h[i],a=(h[i-1]-h[i+1])*.5/s,b=(h[i-p]-h[i+p])*.5/s
  if(!Number.isFinite(a+b))a=b=0
  const k=1/sqrt(1+a*a+b*b),id=f.p.length/3
  f.p.push(x*s+ox,y,z*s+oz);f.n.push(a*k,k,b*k)
  f.uv.push(x*inv,1-z*inv);f.c.push(1,1,-g.fall[i],20);f.code.push(0,site)
  jump[i]=id+1
  return id
 }
 function output(a,b,c){
  const m=(a+b)*.5
  if(Number.isInteger(m)&&split[m]&&abs(a-c)!==1&&abs(a-c)!==p){
   output(c,a,m);output(b,c,m)
   return
  }
  // In a one-cell triangle the first edge is a diagonal.
  if(abs(a-b)===p-1||abs(a-b)===p+1){
   const j=min(a,b)
   if(border[j-(abs(a-b)===p-1?1:0)])return
  }
  if(!inside[c])return
  f.i.push(point(a),point(b),point(c))
 }
 const main=f.i.length
 output(0,N*p+N,N);output(N*p+N,0,N*p)
 const faceted=f.i.length
 // Cut the outside cells against the original island's ears. These vertices
 // sit exactly at datum so that the exposed strata meet the turf without gaps.
 // The banks and the cut terrain share the same contour. Clip against
 // the island and its inner openings before emitting the edge cells.
 const loops=contours.map(path=>path.map(v=>new T.Vector2(...v)))
 const poly=contours.flat()
 const src=T.ShapeUtils.triangulateShape(loops[0],loops.slice(1))
 const rim=src.map(indices=>{
  const ps=indices.map(i=>poly[i]),xs=ps.map(v=>v[0]),ys=ps.map(v=>v[1])
  return {ps,l:min(...xs),r:max(...xs),n:min(...ys),b:max(...ys)}
 })
 function clip(ps,k,lim,sgn){
  const a=[]
  let last=ps[ps.length-1],u=(last[k]-lim)*sgn
  for(let v of ps){
   let d=(v[k]-lim)*sgn
   if((u>0&&d<0)||(u<0&&d>0)){
    let t=u/(u-d)
    a.push([lerp(last[0],v[0],t),lerp(last[1],v[1],t)])
   }
   if(d>=0)a.push(v)
   last=v;u=d
  }
  return a
 }
 for(let k of edge){
  const x=k%p,z=floor(k/p)
  for(let r of rim){
   if(x>=r.r||x+1<=r.l||z>=r.b||z+1<=r.n)continue
   let ps=clip(r.ps,0,x,1)
   if(ps.length>=3)ps=clip(ps,0,x+1,-1)
   if(ps.length>=3)ps=clip(ps,1,z,1)
   if(ps.length>=3)ps=clip(ps,1,z+1,-1)
   if(ps.length<3)continue
   let i=f.p.length/3
   for(let [u,v] of ps){
    f.p.push(u*s+ox,0,v*s+oz);f.n.push(0,1,0)
    f.c.push(1,1,1,20);f.code.push(0,site);f.uv.push(u*inv,1-v*inv)
   }
   const [a,b]=ps[0]
   for(let j=2;j<ps.length;j++){
    const [c,d]=ps[j-1],[e,t]=ps[j],w=(d-b)*(e-a)-(c-a)*(t-b)
    if(w>1e-9)f.i.push(i,i+j-1,i+j)
    else if(w< -1e-9)f.i.push(i,i+j,i+j-1)
   }
  }
 }
 g.stats.rim=(f.i.length-faceted)/3
 g.stats.vertices=f.p.length/3-begin
 if(DEBUG){
  const {i,p}=f
  let area=0,reversed=0
  for(let j=main;j<i.length;j+=3){
   const a=i[j]*3,b=i[j+1]*3,c=i[j+2]*3
   const d=(p[b+2]-p[a+2])*(p[c]-p[a])-(p[b]-p[a])*(p[c+2]-p[a+2])
   if(d<=0)reversed++
   area+=d*.5
  }
  g.stats.reverse=reversed
  const size=loop=>abs(loop.reduce((sum,[x,z],j)=>{
   const u=loop[(j+1)%loop.length]
   return sum+.5*(x*u[1]-z*u[0])
  },0))
  g.stats.areaDelta=+(area-size(current.topRing)+(current.beds||[]).reduce((s,b)=>s+size(b),0)).toFixed(6)
 }
}

// A roadside is a profile, not another decal at height zero. Extend the
// cross sections to the angle bisectors and drop them at other streets,
// crosswalks and building aprons. All elevations are in illustration units.
function formRoadEdges(g){
 const {img,pixel,cell,lock,inside,near,step,segs}=g
 const stoneColors=[0xc4c2b4,0xc3c1b8,0xbcbab1,0xc4c4ba],bedColors=[0xd3c9b2,0xd0ccbf,0xd0cbbf,0xd1ccc2]
 let lengths=[0,0],grates=0
 function block(x,z){
  const h=cell(x,z)
  if(!inside[h]||(lock[h]&14))return true
  return false
 }
 function distance(j,x,z){
  const dx=x-j.x,dz=z-j.z,u=dx*j.tx+dz*j.tz
  let t=max(0,-u,u-j.len),c=dx*j.tz-dz*j.tx
  return sqrt(t*t+c*c)-j.hw-j.pad
 }
 function miter(seg,side,last){
  const {tx,tz,r,idx}=seg
  let value=last?r.ps[idx+1]:r.ps[idx-2]
  if(!value)return [-tz*side,tx*side]
  let a=last?value[0]-seg.a:seg.x-value[0],b=last?value[1]-seg.b:seg.z-value[1]
  let d=hypot(a,b)||1;a/=d;b/=d
  const norm=1+a*tx+b*tz
  if(norm<.634)return [-tz*side,tx*side]
  return [-(b+tz)*side/norm,(a+tx)*side/norm]
 }
 function cornerFill(j,x,z,t){
  let clearance=3.6
  for(let q of near.get(floor(x/step)+4096*floor(z/step))||[]){
   if(q===j||j.r===q.r&&abs(j.idx-q.idx)<=1)continue
   let d=distance(q,x,z)
   if(d<-.07)return 0
   clearance=min(clearance,d)
  }
  // Zebra crossings have a flush dropped kerb even without a side road.
  for(let [a,b,co,si,w] of current.aprons||[]){
   if(abs(a-x)+abs(b-z)>w+10)continue
   if(abs((x-a)*si+(z-b)*co)<w+.9)clearance=min(clearance,abs((x-a)*co-(z-b)*si)-2.56)
  }
  return clamp((clearance+.08)/1.76,0,1)
 }
 for(let j of segs){
  const {x,z,a,b,tx,tz,len,r,idx,hw,car,pad}=j
  if(len<.735||hw<.931)continue
  for(let side of duo){
   if(r.ownEdge===side)continue
   const nx=-tz*side,nz=tx*side
   const [lx,lz]=miter(j,side,false),[rx,rz]=miter(j,side,true)
   const outset=car?.546:.057
   if(len+(hw+pad)*((rx-lx)*tx+(rz-lz)*tz)<.29)continue
   const n=max(1,ceil(len/2.03)),stride=len/n
   const ramp=new Float32Array(n+1)
   function position(t,v,y){
    return [x+tx*t+lerp(lx,rx,t/len)*(hw+v),y,z+tz*t+lerp(lz,rz,t/len)*(hw+v)]
   }
   function good(t){
    const [u,_,v]=position(t,outset,0)
    if(block(u,v)||r.edgeGap&&r.edgeGap(u,v,side))return 0
    const [m,,q]=position(t,-min(1.01,hw*.432),0)
    const w=pixel(m,q)
    let R=img[w],G=img[w+1],B=img[w+2]
    if(w<0||G>R*1.067||B>R*1.16||R<92)return 0
    if(car?(R>184&&G>161):R<151)return 0
    const s=cell(u,v)
    if(lock[s]&&lock[cell(m,q)])return 0
    let f=cornerFill(j,u,v,t)
    const [ou,,ov]=position(t,pad-.054,0)
    f=min(f,cornerFill(j,ou,ov,t))
    if(lock[cell(ou,ov)]&6||lock[s]&1)return 0
    return f
   }
   for(let i=0;i<=n;i++){
    let t=i*stride,q=good(t)
    if(!i&&idx===1||i===n&&idx===r.ps.length-1)q=0
    ramp[i]=q
   }
   // Keep long straight runs as a single strip. The top UV is in world
   // metres so that the joints do not stretch or slide around a bend.
   let count=0
   for(let i=0;i<n;){
    let end=i+1
    if(ramp[i]===1&&ramp[end]===1){
     while(end<n&&ramp[end+1]===1&&end-i<6)end++
    }
    let t0=i*stride,t1=end*stride,y0=ramp[i],y1=ramp[end]
    i=end
    if(y0<.04&&y1<.04)continue
    const span=t1-t0,m=(t0+t1)*.5
    const world=j.pos+t0,coarse=car?.195:.117
    // The local ground rises slightly on a cambered side street. Take
    // the ramp toe from that surface instead of cutting a slot through it.
    function shoe(t,ramp){
     let [x,,z]=position(t,car?-.216:-.056,0)
     let level=landLevel(g,x,z)
     return max(0,level-(car?.027:.06)*ramp)+.009*(1-ramp)
    }
    const e0=shoe(t0,y0),e1=shoe(t1,y1)
    lengths[car?1:0]+=span;count++
    // The black asphalt falls to an inset runnel. The vertical kerb rises
    // beyond it, then a chamfer and the tiled pavement fall to the verge.
    function band(l,h,rise,top,c,k,phase=0,width=abs(h-l)){
     const a=position(t0,l,rise<0?rise:rise*y0+e0),b=position(t1,l,rise<0?rise:rise*y1+e1)
     const d=position(t0,h,top<0?top:top*y0+e0),e=position(t1,h,top<0?top:top*y1+e1)
     const slope=top-rise,dv=h-l,n=1/(hypot(slope,dv)||1)
     const normal=[-slope*nx*n,dv*n,-slope*nz*n]
     if(side>0)landQuad(b,a,d,e,normal,c,k,-world-span+phase,span,width)
     else landQuad(a,b,e,d,normal,c,k,world+phase,span,width)
    }
    if(car){
     band(-.288,-.233,-.026,.058,0x77746f,101)
     band(-.233,.031,.058,.053,0x827f75,103)
     band(.031,.044,-.047,.201,0x978f82,101)
     band(.044,.095,.201,.249,0xd5d1c6,100)
     band(.095,.367,.249,.249,stoneColors[site],100)
     band(.367,.406,.249,.214,0xaaa59c,101)
     if(pad<.5)band(.406,.429,.214,-.051,0x817b71,101)
     else{
      band(.406,1.184,.214,.182,bedColors[site],102)
      band(1.184,1.292,.182,.163,0xb8b2a0,100)
      band(1.292,1.309,.163,-.042,0x797265,101)
     }
    }else{
     band(-.089,-.056,-.028,coarse,0x8a8376,101)
     band(-.056,-.021,coarse,.146,0xd7d1c0,100)
     band(-.021,.263,.146,.143,r.type===-1?0xb1a38b:0xbcb5a3,100)
     band(.263,.313,.143,.095,0xa89e8c,100)
     band(.313,.327,.095,-.039,0x776f5b,101)
    }
    // Gratings are embedded between the tyre track and the kerb, at
    // staggered positions on each side. The six bars are actual ironwork.
    if(car&&y0>.995&&y1>.995&&span>5.5&&hw>2.24&&count%3===(side>0?2:1)){
     let [u,,v]=position(m,-.232,0)
     if(lock[cell(u,v)]||landLevel(g,u,v)>.085)continue
     const base=.5*(e0+e1)
     at(u,v,atan2(-tz,tx),()=>{
      B(0,0,.013,1.109,.442,.073,0x545451,6)
      B(0,0,.078,.991,.372,.02,0x373c3b)
      for(let k=-3;k<=3;k++)B(k*.14,0,.094,.062,.374,.012,0x747572)
      for(let sg of duo)B(0,.195*sg,.077,1.064,.036,.031,0x999482)
     },base)
     grates++
    }
   }
  }
 }
 g.stats.roadSides=lengths.map(round);g.stats.grates=grates
}

// Split road paint at the same cell boundaries and diagonals as the ground.
// A raised rectangle can disappear halfway across a cambered road. The cut
// pieces share their world positions and carry continuous UVs for stencils.
// Flatwork beside a road can have a different finish and expansion joints.
// Break it at each cutout before clipping to the terrain so the sides of a
// drainage well or a planting pit remain open. Units are global metres.
function paveCourt(x0,z0,x1,z1,col,finish=124,holes=[],direction=0){
 const a=min(x0,x1),b=max(x0,x1),c=min(z0,z1),d=max(z0,z1)
 const spans=[a,b]
 for(let [x,z,u,v] of holes){
  if(z>=d||v<=c)continue
  if(x>a&&x<b)spans.push(x)
  if(u>a&&u<b)spans.push(u)
 }
 spans.sort((a,b)=>a-b)
 function slab(x,z,u,v){
  if(u-x<.009||v-z<.009)return
  let w=u-x,h=v-z,X=(u+x)*.5,Z=(v+z)*.5
  const list=current.pavingRects||(current.pavingRects=[])
  list.push([X,Z,w,h,col,finish,direction])
  if(flat)rect(X,Z,w,h,'#'+col.toString(16).padStart(6,'0'))
 }
 for(let i=1;i<spans.length;i++){
  let x=spans[i-1],u=spans[i],prev=c
  const occupied=holes.filter(([l,z,r,v])=>l<u&&r>x&&v>c&&z<d).sort((a,b)=>a[1]-b[1])
  for(let [,z,,v] of occupied){
   slab(x,prev,u,min(z,d))
   prev=max(prev,v)
  }
  slab(x,prev,u,d)
 }
}
function castAprons(land){
 if(!current.pavingRects)return
 // Exactly the same triangles as the soil and raised paving below.
 // Re-register before painting the regulatory stripes and characters.
 const s=facets.i.length
 for(let [x,z,w,d,col,kind,rotate] of current.pavingRects){
  groundInk(land,x,z,w,0,0,d,col,.0165,kind,rotate)
 }
 registerLand(s,current.land,s)
}
function groundInk(g,x,z,ux,uz,vx,vz,color,lift,kind=110,glyph=0){
 const {s,ox,oz,N}=g,halfX=(abs(ux)+abs(vx))*.5,halfZ=(abs(uz)+abs(vz))*.5
 if(!g.inside[g.cell(x,z)])return
 const x0=max(0,floor((x-halfX-ox)/s)),x1=min(N-1,floor((x+halfX-ox)/s))
 const z0=max(0,floor((z-halfZ-oz)/s)),z1=min(N-1,floor((z+halfZ-oz)/s))
 const px=x-(ux+vx)*.5,pz=z-(uz+vz)*.5
 const quad=[[px,pz,0,0],[px+ux,pz+uz,1,0],[px+ux+vx,pz+uz+vz,1,1],[px+vx,pz+vz,0,1]]
 const r=(color>>16)/255,green=(color>>8&255)/255,b=(color&255)/255,f=facets
 function cut(poly,ax,az,dist){
  if(poly.length<3)return []
  const dest=[]
  let a=poly.at(-1),u=a[0]*ax+a[1]*az-dist
  for(let b of poly){
   const v=b[0]*ax+b[1]*az-dist
   if(u*v<0){
    const k=u/(u-v)
    dest.push([lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k),lerp(a[3],b[3],k)])
   }
   if(v>=0)dest.push(b)
   a=b;u=v
  }
  return dest
 }
 function emit(poly,surface){
  if(poly.length<3)return
  const a=poly[0],start=f.p.length/3,last=f.i.length
  for(let j=2;j<poly.length;j++){
   const u=poly[j-1],v=poly[j]
   const area=(u[1]-a[1])*(v[0]-a[0])-(u[0]-a[0])*(v[1]-a[1])
   if(abs(area)<.0000007)continue
   if(area<0)f.i.push(start,start+j,start+j-1)
   else f.i.push(start,start+j-1,start+j)
  }
  if(f.i.length===last)return
  for(const [a,c,u,v] of poly){
   f.p.push(a,(surface?surface[0]*a+surface[1]*c+surface[2]:landLevel(g,a,c))+lift,c)
   f.n.push(0,1,0);f.c.push(r,green,b,kind);f.code.push(0,glyph)
   if(kind===119)f.uv.push(a,c)
   else f.uv.push(u,v)
  }
 }
 // Custom crowns, aprons and pedestrian ramps can sit above the regular
 // height field. Partition only the affected fragments along their exact
 // triangle edges, keeping the upper envelope of the two surfaces. Merging
 // by vertex height alone would bridge a step and bend the painted lines.
 const tops=current.land.paint,seen=new Set()
 if(tops?.size){
  for(let j=floor((z-halfZ)/12);j<=floor((z+halfZ)/12);j++){
   for(let i=floor((x-halfX)/12);i<=floor((x+halfX)/12);i++){
    const list=tops.get(i+j*4096)
    if(!list)continue
    for(const t of list){
     const dx=x-t[0],dz=z-t[1]
     const near=(a,b,offset=0)=>dx*a+dz*b+offset+halfX*abs(a)+halfZ*abs(b)>=0
     if(near(t[3],t[4])&&near(t[5],t[6])&&near(-t[3]-t[5],-t[4]-t[6],1))seen.add(t)
    }
   }
  }
 }
 const raised=[]
 for(const t of seen){
  const [u,v,h,ax,az,bx,bz,ha,hb]=t,pa=ax*u+az*v,pb=bx*u+bz*v
  const plane=[ax*ha+bx*hb,az*ha+bz*hb,h-pa*ha-pb*hb]
  raised.push({plane,edges:[[ax,az,pa],[bx,bz,pb],[-ax-bx,-az-bz,-1-pa-pb]]})
 }
 function print(poly,i,j,plus){
  if(poly.length<3)return
  if(!raised.length){emit(poly);return}
  const ii=i+j*g.p,nw=g.h[ii],se=g.h[ii+g.p+1],ne=g.h[ii+1],sw=g.h[ii+g.p]
  const a=(plus!==!!((i+j)&1)?ne-nw:se-sw)/s,b=(plus?se-ne:sw-nw)/s
  const [x0,z0]=poly[0],base=[a,b,landLevel(g,x0,z0)-x0*a-z0*b]
  let parts=[[poly,base]]
  for(const {edges,plane} of raised){
   const next=[]
   for(const [vertices,lower] of parts){
    const above=[plane[0]-lower[0],plane[1]-lower[1],lower[2]-plane[2]+.00001]
    if(vertices.every(([u,v])=>above[0]*u+above[1]*v<=above[2])){
     next.push([vertices,lower]);continue
    }
    let inside=vertices
    const outside=[]
    for(const [dx,dz,d] of [...edges,above]){
     const keep=cut(inside,dx,dz,d)
     if(keep.length<3){inside=[];break}
     const rest=cut(inside,-dx,-dz,-d)
     if(rest.length>2)outside.push([rest,lower])
     inside=keep
    }
    if(inside.length<3)next.push([vertices,lower])
    else next.push(...outside,[inside,plane])
   }
   parts=next
  }
  for(const [vertices,surface] of parts)emit(vertices,surface)
 }
 for(let j=z0;j<=z1;j++){
  const q=oz+j*s
  const row=cut(cut(quad,0,1,q),0,-1,-q-s)
  if(row.length<3)continue
  for(let i=x0;i<=x1;i++){
   const p=ox+i*s,col=cut(cut(row,1,0,p),-1,0,-p-s)
   if(col.length<3)continue
   const diag=(i+j)&1?1:-1,d=p+diag*q+(diag>0?s:0)
   print(cut(col,1,diag,d),i,j,true)
   print(cut(col,-1,-diag,-d),i,j,false)
  }
 }
}

// Local rubber modules have a broad crown, sloping flanks and steel fixings.
// Their bottoms follow the road, including across a junction or a ramp.
function raisedCushion(g,m){
 const {x,z,w,a}=m,co=cos(a),si=sin(a),n=max(4,round(w/.508)),stride=w/n
 function point(dx,dz,dy){
  const u=x+dx*co+dz*si,v=z-dx*si+dz*co
  return [u,landLevel(g,u,v)+dy,v]
 }
 for(let j=0;j<n;j++){
  const dx=(j+.5-n*.5)*stride,l=dx-stride*.486,h=dx+stride*.486,col=j%2?0x25292c:0xe1ab32
  const profile=[[-.285,.003],[-.18,.076],[-.098,.097],[.098,.097],[.18,.076],[.285,.003]]
  for(let t=1;t<profile.length;t++){
   const [v,y]=profile[t-1],[u,h2]=profile[t]
   const d=hypot(u-v,h2-y),slope=(y-h2)/d
   landQuad(point(l,v,y),point(l,u,h2),point(h,u,h2),point(h,v,y),[si*slope,(u-v)/d,co*slope],col,6)
  }
  for(let sign of duo){
   const [u,b,v]=point(dx,.143*sign,.08)
   B(u,v,b,.063,.049,.012,j%2?0x929293:0x655132,6,0,a)
  }
 }
}
// Crisp 3D road markings (zebra stripes, yellow hatched no-parking grids,
// dashed/solid centerlines, white edge lines, parking bays) conforming to the
// exact crowned road surface and cleanly suppressed at intersections/crossings.
function placeRoadMarkings(g){
 if(!current.markings)return
 const {inside,cell,near,step}=g
 let worn=0
 function paintRibbon(x0,z0,x1,z1,width,col,lift=.016){
  const dx=x1-x0,dz=z1-z0,len=hypot(dx,dz)
  if(len<.012)return
  groundInk(g,(x0+x1)*.5,(z0+z1)*.5,dx,dz,dz*width/len,-dx*width/len,col,lift,110,worn)
 }
 // A solid centre stripe takes precedence over automatic dashes. Explicit
 // lines can span several adjoining road objects. Ignore parallel through
 // segments here but leave the strips clear of the actual side streets.
 const authored=[]
 for(const m of current.markings)if(m.kind==='line'&&m.suppress){
  for(let i=1;i<m.ps.length;i++){
   const [x,z]=m.ps[i-1],[u,v]=m.ps[i],d=hypot(u-x,v-z)
   if(d>.02)authored.push({x,z,tx:(u-x)/d,tz:(v-z)/d,len:d})
  }
 }
 function nearStripe(px,pz,tx,tz){
  for(const a of authored){
   if(abs(tx*a.tx+tz*a.tz)<.928)continue
   const dx=px-a.x,dz=pz-a.z,t=dx*a.tx+dz*a.tz
   if(t>=-.39&&t<=a.len+.39&&abs(dx*a.tz-dz*a.tx)<.64)return true
  }
  return false
 }
 function isSuppressed(px,pz,tx,tz,segRoad){
  for(const [cx,cz,co,si,hw] of current.aprons||[]){
   const u=px-cx,v=pz-cz
   if(abs(u*co-v*si)<=3.6&&abs(u*si+v*co)<=hw+.9)return true
  }
  for(const [gx,gz,co,si,hw,hd] of current.noLine||[]){
   const u=px-gx,v=pz-gz
   if(abs(u*co-v*si)<=hw+.9&&abs(u*si+v*co)<=hd+.9)return true
  }
  if(segRoad&&nearStripe(px,pz,tx,tz))return true
  {
   for(const q of near.get(floor(px/step)+4096*floor(pz/step))||[]){
    if(!q.car||q.r===segRoad||abs(q.tx*tx+q.tz*tz)>.945)continue
    const dx=px-q.x,dz=pz-q.z,al=dx*q.tx+dz*q.tz
    const t=max(0,-al,al-q.len),ac=dx*q.tz-dz*q.tx
    if(hypot(t,ac)<=q.hw+.91)return true
   }
  }
  return false
 }
 function drawDashedPath(ps,w,col,dashLen,gapLen,lift,owner,suppress){
  let dist=0
  for(let j=1;j<ps.length;j++){
   const [x0,z0]=ps[j-1],[x1,z1]=ps[j],len=hypot(x1-x0,z1-z0)
   if(len<.05)continue
   const tx=(x1-x0)/len,tz=(z1-z0)/len
   function mark(t0,t1){
    if(t1-t0>.045)paintRibbon(x0+tx*t0,z0+tz*t0,x0+tx*t1,z0+tz*t1,w,col,lift)
   }
   function ink(a,b){
    if(!suppress){mark(a,b);return}
    const clear=t=>!isSuppressed(x0+tx*t,z0+tz*t,tx,tz,owner)
    let lo=a,good=clear(a),prev=a
    const count=max(1,ceil((b-a)/.512))
    for(let i=1;i<=count;i++){
     const t=lerp(a,b,i/count),show=clear(t)
     if(show!==good){
      let left=prev,right=t
      for(let k=0;k<5;k++){
       const m=(left+right)/2
       if(clear(m)===good)left=m
       else right=m
      }
      if(good)mark(lo,left)
      lo=right;good=show
     }
     prev=t
    }
    if(good)mark(lo,b)
   }
   if(!dashLen)ink(0,len)
   else{
    const period=dashLen+gapLen
    for(let k=floor(dist/period);k*period<dist+len;k++){
     const a=k*period-dist,start=max(0,a),end=min(len,a+dashLen)
     if(end>start+.055)ink(start,end)
    }
   }
   dist+=len
  }
 }
 // 1. Automatic arterial edge lines & centerlines (suppressed at crossings/junctions)
 for(const r of current.quays?roads.concat(current.quays):roads){
  if(r.deck||r.type<1)continue
  if(!r.noCenter&&(r.type===2||r.w>=7.2)){
   const col=r.type===2?0xf2c657:0xf2ebd7
   drawDashedPath(r.ps,r.type===2?.25:.21,col,r.type===2?4.6:3.8,r.type===2?4.2:4.1,.021,r,true)
  }
  if(r.type===2){
   for(const side of duo){
    const off=r.w*.432*side
    for(let j=1;j<r.ps.length;j++){
     const [x0,z0]=r.ps[j-1],[x1,z1]=r.ps[j],len=hypot(x1-x0,z1-z0)
     if(len<.05)continue
     const nx=(z1-z0)/len*off,nz=(x0-x1)/len*off
     drawDashedPath([[x0+nx,z0+nz],[x1+nx,z1+nz]],.20,0xf0ead9,0,0,.019,r,true)
    }
   }
  }
 }
 // 2. Authored crisp markings (crosswalks, yellow grids, explicit stripes, parking bays)
 for(const m of current.markings){
  worn=m.weathered?1:0
  if(m.kind==='lid'){
   const {x,z,w,d,a,pattern,col}=m,tx=cos(a),tz=-sin(a)
   groundInk(g,x,z,w*tx,w*tz,-d*tz,d*tx,col,.027,127,pattern)
  }else if(m.kind==='cushion'){
   raisedCushion(g,m)
  }else if(m.kind==='label'){
   const {x,z,a,w,d,lines,col}=m,tx=cos(a),tz=-sin(a)
   const axis=(u,v)=>[x+tx*u-tz*v,z+tz*u+tx*v]
   for(const sign of duo){
    paintRibbon(...axis(-w*.5,d*.5*sign),...axis(w*.5,d*.5*sign),.114,col,.019)
    paintRibbon(...axis(w*.5*sign,-d*.5),...axis(w*.5*sign,d*.5),.114,col,.019)
   }
   for(let row=0;row<lines.length;row++){
    const chars=[...lines[row]],stride=w*.89/chars.length,h=d*.793/lines.length
    for(const [j,ch] of chars.entries()){
     if(ch===' ')continue
     const n=letterSlot(ch),[u,v]=axis((j+.5-chars.length*.5)*stride,(row+.5-lines.length*.5)*h)
     if(n>=0)groundInk(g,u,v,tx*stride,tz*stride,tz*h,-tx*h,col,.019,16,n)
    }
   }
  }else if(m.kind==='cross'){
   const co=cos(m.a),si=sin(m.a),sw=m.w*.52/m.n
   for(let i=0;i<m.n;i++){
    const off=m.w*(i-(m.n-1)/2)/m.n
    const cx=m.x+si*off,cz=m.z+co*off
    paintRibbon(cx-co*2.5,cz+si*2.5,cx+co*2.5,cz-si*2.5,sw,0xf6eedb,.024,1.25)
   }
  }else if(m.kind==='grid'){
   const co=cos(m.a),si=sin(m.a),hx=m.w*.5,hz=m.d*.5
   const toW=(u,v)=>[m.x+co*u+si*v,m.z-si*u+co*v]
   const corners=[[-hx,-hz],[hx,-hz],[hx,hz],[-hx,hz]]
   for(let i=0;i<4;i++){
    const [u0,v0]=corners[i],[u1,v1]=corners[(i+1)%4]
    paintRibbon(...toW(u0,v0),...toW(u1,v1),.22,0xebb946,.023,1.5)
   }
   const ix=max(.1,hx-.11),iz=max(.1,hz-.11),sp=m.clear?2.41:1.55
   for(const sgn of duo){
    const lo=-ix-iz,hi=ix+iz
    for(let c=ceil(lo/sp)*sp;c<=hi;c+=sp){
     const u0=max(-ix,c-iz),u1=min(ix,c+iz)
     const line=(a,b)=>{
      if(b-a>.117)paintRibbon(...toW(a,sgn*(c-a)),...toW(b,sgn*(c-b)),m.clear?.174:.15,0xebb946,.022)
     }
     if(!m.clear){line(u0,u1);continue}
     const [w,h]=m.clear
     const l=max(u0,-w*.5,c-h*.5),r=min(u1,w*.5,c+h*.5)
     if(l<r){line(u0,l);line(r,u1)}
     else line(u0,u1)
    }
   }
  }else if(m.kind==='line'){
   const dash=m.dash?m.dash[0]:0,gap=m.dash?m.dash[1]:0
   drawDashedPath(m.ps,m.w,m.col,dash,gap,.023,null,!!m.suppress)
  }else if(m.kind==='bays'){
   const co=cos(m.a),si=sin(m.a),total=m.count*m.len,h=total*.5
   const toW=(u,v)=>[m.x+co*u+si*v,m.z-si*u+co*v]
   const s=m.side>=0?1:-1
   paintRibbon(...toW(-h,s*m.dep),...toW(h,s*m.dep),.14,m.col,.020,2.5)
   for(let i=0;i<=m.count;i++){
    const u=-h+i*m.len
    paintRibbon(...toW(u,0),...toW(u,s*m.dep),.14,m.col,.020,1.5)
   }
  }
 }
}

// Courtyard paving often has no road centre line. Find the long straight
// returns where paving meets planted soil and build the exposed edging on
// those boundaries. Curved ornamental beds retain their authored profiles.
function dressCourtEdges(g){
 const {inside,turf,hard,lock,lane,p,s,N,ox,oz,img,pixel}=g
 let total=0,strips=0
 const trim=[0xb8b4a6,0xb7b4aa,0xbab8af,0xbfbeb3][site]
 for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const tx=-dz,tz=dx,out=dx+p*dz,along=tx+p*tz
  const free=k=>inside[k]&&!lock[k]&&!lane[k]
  const seam=k=>hard[k]&&free(k)&&turf[k+out]&&free(k+out)&&!turf[k-out]
  for(let j=1;j<N;j++)for(let i=1,k=j*p+1;i<N;i++,k++){
   if(!seam(k)||seam(k-along))continue
   const x=ox+i*s,z=oz+j*s
   let n=1
   while(seam(k+n*along))n++
   if(n<3)continue
   // Refine the edge against the original plan. A short, irregular patch
   // of colour over a step is not a new planting strip.
   let sum=0,lo=1,hi=0
   for(let u=0;u<n;u++){
    let a=0,b=1
    for(let l=0;l<4;l++){
     let v=(a+b)*.5
     let e=pixel(x+s*(tx*u+dx*v),z+s*(tz*u+dz*v))
     if(img[e+1]>img[e]*1.065&&img[e+1]>img[e+2]*1.14)b=v
     else a=v
    }
    const v=(a+b)*.5
    sum+=v;lo=min(lo,v);hi=max(hi,v)
   }
   if((hi-lo)*s>.71)continue
   const offset=sum*s/n
   const len=(n-.286)*s,parts=ceil(len/4.67)
   total+=len;strips++
   function end(t){
    const u=x+dx*offset+tx*(t-.357*s),v=z+dz*offset+tz*(t-.357*s)
    const h=clamp(landLevel(g,u,v)+.118,.129,.229)
    const pt=(x,y)=>[u+dx*x,y,v+dz*x]
    return [pt(-.137,-.042),pt(-.118,h-.029),pt(-.085,h),pt(.127,h-.011),pt(.165,-.033)]
   }
   let q=end(0)
   const colors=[0x888477,0xd0cdc1,trim,0x817d6b]
   const normals=[[-dx,.102,-dz],[-dx*.71,.71,-dz*.71],[dx*.051,.998,dz*.051],[dx,.153,dz]]
   for(let j=0;j<parts;j++){
    const u=end(len*(j+1)/parts)
    for(let b=0;b<4;b++)landQuad(q[b],u[b],u[b+1],q[b+1],normals[b],colors[b],b===0||b===3?101:100,j*len/parts,len/parts)
    if(!j)landQuad(q[0],q[1],q[3],q[4],[-tx,0,-tz],0x9e9a8e,101)
    if(j+1===parts)landQuad(u[4],u[3],u[1],u[0],[tx,0,tz],0x9e9a8e,101)
    q=u
   }
  }
 }
 g.stats.edging=round(total)
 g.stats.runs=strips
}

// Cast-iron service covers are individual low solids. Each ring follows
// the street's crown. Leave lane paint, crossings and reserved sites clear.
function serviceCovers(g){
 const {cell,pixel,inside,lock,lane,img}=g
 let count=0
 function disk(x,z,r,turn){
  const f=facets,n=mobile?12:16,start=f.p.length/3
  function point(a,b,y,color,nx,ny,nz){
   const u=x+a*r,v=z+b*r
   f.p.push(u,landLevel(g,u,v)+y,v)
   f.n.push(nx,ny,nz)
   f.c.push((color>>16)/255,(color>>8&255)/255,(color&255)/255,108)
   f.code.push(0,0)
   f.uv.push(a*cos(turn)-b*sin(turn),a*sin(turn)+b*cos(turn))
  }
  point(0,0,.038,0x555754,0,1,0)
  for(let j=0;j<n;j++){
   const a=j*TAU/n,u=sin(a),v=cos(a)
   const i=start+1+4*j,k=start+1+4*((j+1)%n)
   point(u*.823,v*.823,.034,0x515450,0,1,0)
   point(u*.893,v*.893,.043,0x373b39,-.163*u,.981,-.163*v)
   point(u*.95,v*.95,.044,0x848781,0,1,0)
   point(u,v,-.016,0x616362,.647*u,.769,.647*v)
   f.i.push(start,i,k)
   for(let b=0;b<3;b++)f.i.push(i+b,i+b+1,k+b+1,i+b,k+b+1,k+b)
  }
  count++
 }
 const spots=[]
 if(site===0){
  for(let [x,z,r] of [[409.331,-104.524,.389],[411.839,-112.521,.32],[39.068,-637.814,.439],[39.184,-639.224,.428]]){
   disk(x,z,r,.215);spots.push([x,z])
  }
 }
 for(let line of g.segs){
  if(!line.car||line.hw<2.41||line.len<26)continue
  const {x,z,tx,tz,hw,len}=line
  const key=treeSeed(x,z,82)
  let t=11.927+landNoise(key,4)*31.771
  for(let j=0;t<len-7.788;j++,t+=56.775+landNoise(key,j,5)*32.311){
   const side=(landNoise(key,j,26)>.5?1:-1)*(hw-1.268-.25*landNoise(key,j,7))
   const u=x+tx*t+tz*side,v=z+tz*t-tx*side
   const r=.592+.099*landNoise(key,j,63)
   let free=true
   for(let k=-1;k<8;k++){
    const a=k*TAU/8,d=k<0?0:r*1.103
    const px=u+sin(a)*d,pz=v+cos(a)*d,m=cell(px,pz),q=pixel(px,pz)
    if(!inside[m]||lock[m]||lane[m]!==2||q<0||img[q]>173||img[q]<97||abs(img[q+1]-img[q])>22||
       abs(img[q]-img[q+2])>29){free=false;break}
   }
   if(!free||spots.some(([a,b])=>(a-u)**2+(b-v)**2<22*22))continue
   spots.push([u,v]);disk(u,v,r,atan2(tz,tx)+landNoise(key,j))
  }
 }
 g.stats.covers=count
}

// Fine forms sit on the simplified mesh, never on a second coplanar quad.
// Soil is a low irregular fan that actually runs into the surrounding turf.
// Its top ring follows the local grade. The foot of each root tapers into it.
function groundCollar(g,x,z,r,wood,seed,pine=false){
 const y=landLevel(g,x,z),rise=min(.237,.092+.085*r)
 const {p,c,code,uv,n,i}=facets,start=p.length/3
 const count=mobile?6:8
 const turn=TAU*landNoise(seed,43),wx=.85+landNoise(seed,6)*.28
 const depth=landNoise(seed,29)*.16
 function point(a,b,h,nx,ny,nz,shade){
  p.push(a,h,b);uv.push(0,0);n.push(nx,ny,nz)
  c.push(.52*shade,.389*shade,.258*shade,105);code.push(0,0)
 }
 point(x,z,y+rise,0,1,0,.654)
 for(let j=0;j<count;j++){
  let a=turn+(j+landNoise(j,seed,83)*.319)*TAU/count
  const dx=sin(a),dz=cos(a),d=(.844+.322*landNoise(j,seed,32))*r
  let u=dx*d*wx,v=dz*d/wx
  const j0=start+1+j*2,j1=start+1+(j+1)%count*2
  const local=landLevel(g,x+u,z+v),mid=clamp(local-y,-.17,.18)
  let tone=.977-depth+.184*landNoise(j,seed,12)
  point(x+.793*u,z+.793*v,y+max(.048,.092*r)+mid*.759,dx*.12,.984,dz*.12,tone)
  point(x+u,z+v,local-.088,dx*.449,.848,dz*.449,1.062*tone)
  i.push(start,j0,j1,j0,j0+1,j1+1,j0,j1+1,j1)
 }
 if(r<.68)return
 // Two or three asymmetric buttresses. The buried ends make the trunk
 // read as attached even where the ground drops away sharply.
 const amount=mobile?1:pine||r<1.08?2:3
 for(let k=0;k<amount;k++){
  let a=turn+k*TAU/amount+.32*landNoise(k,seed,61)
  const dx=sin(a),dz=cos(a),d=r*(.904+landNoise(k,seed,19)*.264)
  const tip=landLevel(g,x+dx*d,z+dz*d)-.068
  const w=r*.124,side=tint(wood,.819),ridge=tint(wood,.929)
  const peak=y+rise+r*(.162+.095*landNoise(k,seed,106))
  const spot=(t,h,b)=>[x+dx*t+dz*b,h,z+dz*t-dx*b]
  const l=spot(.14*r,peak,-w),u=spot(d,tip,-w*.34)
  const q=spot(.14*r,peak,w),v=spot(d,tip,w*.34)
  const a0=spot(.14*r,y-.062,-w*1.471),b0=spot(d,tip-.11,-w*.739)
  const a1=spot(.14*r,y-.062,w*1.471),b1=spot(d,tip-.11,w*.739)
  landQuad(l,u,v,q,[dx*.409,.913,dz*.409],ridge,105)
  landQuad(a0,b0,u,l,[-dz*.921,.38,dx*.921],side,105)
  landQuad(q,v,b1,a1,[dz*.921,.38,-dx*.921],side,105)
 }
}

// Tufts occur in small groups, following kerbs and the bases of trunks.
// Each blade has a different axis, height and tip, rooted below the ground.
function marginTuft(g,x,z,r,key,nearTrunk=false){
 const batches=current.tufts??=new Map(),type=(nearTrunk?3:0)+floor(landNoise(key,44)*3)
 let list=batches.get(type)
 if(!list)batches.set(type,list=[])
 list.push(x,landLevel(g,x,z),z,r,landNoise(key,9)*TAU)
}
// Six reusable clumps replace thousands of copies of the same attributes.
function tuftShape(type){
 const key=49863+type*765,nearTrunk=type>=3,r=1,x=0,z=0
 const mesh={p:[],uv:[],c:[],code:[],n:[],i:[]}
 let a=landNoise(key,9)*TAU,base=nearTrunk?0x638036:landNoise(key,14)<.35?0x859e48:0x749640
 let count=mobile?3:4+(type%2)
 for(let j=0;j<count;j++){
  a+=2.46
  const dx=cos(a),dz=sin(a),f=landNoise(j,key,74)
  const d=(j===0?.018:.066+.121*f)*r,w=(.064+.052*landNoise(j,key,62))*r
  const u=x+dx*d,v=z+dz*d,y=0
  const h=(.135+.179*landNoise(j,key,18)+(nearTrunk?.052:0))*r
  const lean=h*(.246+.63*f),c=tint(base,.91+.272*landNoise(j,key,20))
  let point=(t,q,b)=>[u+dx*t+dz*b,y+q,v+dz*t-dx*b]
  const l=point(-.048,-.135,-w),e=point(-.048,-.135,w)
  const ll=point(lean,h,-w*.737),ee=point(lean,h,w*.737)
  const tip=point(lean+.05,h,0),foot=point(w*.69,-.14,0)
  landQuad(l,ll,ee,e,[-.739*dx,.626,-.739*dz],c,104,0,1,1,mesh)
  landQuad(foot,tip,ll,l,[dx*.502-dz*.847,.18,dz*.502+dx*.847],tint(c,.815),104,0,1,1,mesh)
  landQuad(e,ee,tip,foot,[dx*.502+dz*.847,.18,dz*.502-dx*.847],tint(c,.94),104,0,1,1,mesh)
 }
 return mesh
}

function plantMargins(g){
 const {lock,inside,cell,turf,lane,dist,pixel,img}=g
 const clusters=new Uint8Array(g.h.length)
 const lawn=(x,z)=>!site&&abs(x)<32.3&&z>25.8&&z<151.63
 let collars=0,tufts=0,clods=0
 function grass(x,z){
  const k=cell(x,z)
  if(!inside[k]||!turf[k]||lane[k]||lock[k]&30)return false
  if(current.pavingRects)for(let [u,v,w,d] of current.pavingRects){
   if(abs(x-u)<w*.5+.188&&abs(z-v)<d*.5+.188)return false
  }
  let v=pixel(x,z)
  return v>=0&&img[v+1]>img[v]*1.079&&img[v+1]>img[v+2]*1.14
 }
 function tuft(x,z,r,key,dark){
  const k=cell(x,z)
  if(!grass(x,z)||lawn(x,z)||clusters[k]||lock[k]&1)return
  clusters[k]=1
  marginTuft(g,x,z,r,key,dark)
  tufts++
 }
 for(let [x,z,w,h,col,pine] of current.rootstock||[]){
  const k=cell(x,z),seed=treeSeed(x,z,23)
  if(!grass(x,z)||clusters[k]===2||w<.38||lawn(x,z))continue
  let r=clamp(w*1.104+.324+landNoise(seed,9)*.379,.712,2.19)
  for(let j=0;j<8;j++){
   const a=j*TAU/8,dx=sin(a),dz=cos(a)
   for(let b of [.6,1]){
    let d=b*r
    if(!grass(x+dx*d,z+dz*d)){r=min(r,d*.8);break}
   }
  }
  if(r<max(.526,w*.948))continue
  clusters[k]=2
  groundCollar(g,x,z,r,col,seed,pine)
  collars++
  const m=mobile?1:2+floor(2*landNoise(seed,15))
  for(let j=0;j<m;j++){
   let a=landNoise(seed,j,39)*TAU,d=r*(1.02+.87*landNoise(seed,j,17))
   tuft(x+sin(a)*d,z+cos(a)*d,.731+.616*landNoise(seed,j,81),seed+j,true)
  }
 }
 // Grass ends in an irregular lip beside the paving. Use the distance
 // transform to leave formal lawns, sports pitches and paths unobstructed.
 const stride=mobile?6:4
 for(let j=1;j<g.N-stride;j+=stride)for(let a=1;a<g.N-stride;a+=stride){
  let i=a+floor(stride*landNoise(a,j)),b=j+floor(stride*landNoise(a,j,1))
  const k=i+b*g.p
  if(!dist[k]||dist[k]>10||landNoise(a,j,97)>.41)continue
  let x=g.ox+g.s*i,z=g.oz+g.s*b
  const key=a+j*4096
  let size=.546+.576*landNoise(a,j,48)
  tuft(x,z,size,key,false)
  if(!mobile&&landNoise(a,j,44)<.59)tuft(x+landNoise(a,j,38)*2.35-1.173,z+g.s*.754,size*.788,key+1,false)
  if(size<1.031||lawn(x,z)||!grass(x,z))continue
  for(let t=0;t<3;t++){
   let u=x+.754*landNoise(t,key,47),v=z-.832*landNoise(t,key,37)
   if(!grass(u,v))continue
   const h=landLevel(g,u,v),w=.099+landNoise(t,key,28)*.184
   B(u,v,h-.058,w,.712*w,.056+w*.32,t%2?0x967153:0xaf9271,105,0,landNoise(t,key)*TAU)
   clods++
  }
 }
 current.rootstock=null
 Object.assign(g.stats,{collars,tufts,clods})
}
