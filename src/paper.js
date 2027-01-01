// Coordinates are illustration units, with -Z pointing north. All buildings are assembled locally from solid blocks.
let X=0,Z=0,A=0,Y=0,aa=1,bb=0,drawing=null,part=0,boxes=[],facets,mat4=new T.Matrix4(),ground,pen,shadows=[],roads=[],rivers=[],blocks=[],groves=[],lamps=[],waters=[],busy=[],flags=[],dials=[],motions=[],fx=[],hot=[],treeCount=0
const wall=0,leaf=1,pine=2,pane=3,bulb=4,roof=5,cornice=6,lake=7,cream=0xffedcd,ivory=0xfff4d9,milk=0xfcfaec,sand=0xe2c392,granite=0x959899,ink=0x405363,slate=0x4b5562,red=0xc6533d,brick=0xbe644d,clay=0xd77f59,chimney=0x995244,wood=0x87482e,gold=0xffb62b,glaze=0x45657a,green=0x75a655,teal=0x147361
const dot=(x,z)=>[X+aa*x+bb*z,Z-bb*x+aa*z]
function at(x,z,a,f,y=0){
 let ox=X,oz=Z,oa=A,oy=Y,oc=aa,os=bb
 ;[X,Z]=dot(x,z);A+=a;Y+=y;aa=cos(A);bb=sin(A);f()
 X=ox;Z=oz;A=oa;Y=oy;aa=oc;bb=os
}
function B(x,z,y,w,d,h,c,k=0,v=0,a=0){
 if(min(w,d,h)<=.00001)return
 let tx=X+aa*x+bb*z,tz=Z-bb*x+aa*z
 boxes.push(tx,tz,Y+y+h/2,w,d,h,c,k,v,A+a,part)
 if(part>0&&spots[part-1]){let p=spots[part-1];p.peak=max(p.peak,Y+y+h); if(!p.boxes)p.boxes=[];p.boxes.push([tx,tz,Y+y,w*.5,d*.5,h,cos(A+a),sin(A+a)])}
}
// Steel braces use the same instance batch as the campus blocks. For these
// members the value field stores the pitch until we build their matrix.
const overheadSteel=-1,solarCollector=-2
function overheadBar(x,z,y,u,v,h,gauge,col){
 const run=hypot(u-x,v-z),rise=h-y
 B((x+u)/2,(z+v)/2,(y+h-gauge)/2,hypot(run,rise)+gauge*.5,gauge,gauge,col,overheadSteel,atan2(rise,run),atan2(z-v,u-x))
}
function blocksMesh(arr,material=mainMat){
 let count=arr.length/11;if(!count)return
 let geo=new T.BoxGeometry(),tone=new Float32Array(count*4),code=new Float32Array(count*2)
 let mesh=new T.InstancedMesh(geo,material,count)
 for(let j=0,i=0;j<count;j++,i+=11){
  let an=arr[i+9],co=cos(an),si=sin(an),w=arr[i+3],d=arr[i+4],col=arr[i+6]
  const solar=arr[i+7]===solarCollector,brace=solar||arr[i+7]===overheadSteel
  // The integer is the glyph tile. A fractional part tilts a letter with a stair fascia.
  const letter=arr[i+7]===16||arr[i+7]===17
  if(brace||letter&&arr[i+8]!==round(arr[i+8])){
   const pitch=letter?(arr[i+8]-round(arr[i+8]))*PI:arr[i+8]
   const a=cos(pitch),b=sin(pitch),h=arr[i+5]
   mat4.set(w*co*a,-h*co*b,d*si,arr[i], w*b,h*a,0,arr[i+2], -w*si*a,h*si*b,d*co,arr[i+1], 0,0,0,1)
  }else mat4.set(w*co,0,d*si,arr[i], 0,arr[i+5],0,arr[i+2], -w*si,0,d*co,arr[i+1], 0,0,0,1)
  mesh.setMatrixAt(j,mat4)
  tone[j*4]=(col>>16)/255;tone[j*4+1]=(col>>8&255)/255;tone[j*4+2]=(col&255)/255;tone[j*4+3]=solar?31:brace?cornice:arr[i+7]
  code[j*2]=arr[i+10];code[j*2+1]=brace?0:letter?round(arr[i+8]):arr[i+8]
 }
 geo.setAttribute('tone',new T.InstancedBufferAttribute(tone,4))
 geo.setAttribute('code',new T.InstancedBufferAttribute(code,2))
 mesh.frustumCulled=false
 return mesh
}
function stroke(x,z,u,v,y,w,h,c,k=0,ext=0){
 B((x+u)/2,(z+v)/2,y,hypot(u-x,v-z)+ext,w,h,c,k,0,atan2(z-v,u-x))
}
function oval(x,z,a,b,n=32,t0=0,t1=TAU){
 let p=[];for(let i=0;i<=n;i++){let t=lerp(t0,t1,i/n);p.push([x+sin(t)*a,z+cos(t)*b])}return p
}
function ring(x,z,y,r,w,h,c,k=0,n=32,a=0,b=TAU){
 for(let i=0;i<n;i++){let t=a+(b-a)*(i+.5)/n;B(x+sin(t)*r,z+cos(t)*r,y,abs(Math.tan((b-a)*.5/n))*2*(r+w*.52)+.02,w,h,c,k,0,t)}
}
function disc(x,z,y,r,h,c,k=0,n=16){
 for(let j=0;j<n;j++){
  let zz=(2*j+1)/n-1
  B(x,z+zz*r,y,sqrt(1-zz*zz)*r*2,2*r/n+.001,h,c,k)
 }
}
function face(points,n,c,k=0,out=facets,variant=k===20?site:0){
 let start=out.p.length/3,[rr,gg,b]=rgb(c)
 for(let [x,y,z] of points){out.p.push(x,y,z);out.n.push(...n);out.c.push(rr,gg,b,k);out.code.push(part,variant);out.uv.push((x-current.cx)/current.texSize+.5,.5-(z-current.cz)/current.texSize)}
 if(points.length===4&&n[1]===0){out.i.push(start,start+1,start+2,start,start+2,start+3)}
 else {let poly=points.map(([x,y,z])=>new T.Vector2(x,z));let tri=T.ShapeUtils.triangulateShape(poly,[]);for(let f of tri)out.i.push(start+f[0],start+f[2],start+f[1])}
}
function island(poly,top=0){
 current.border=poly
 // clockwise contour in map space
 if(poly.reduce((s,[x,z],i)=>{let a=poly[(i+1)%poly.length];return s+x*a[1]-z*a[0]},0)<0)poly=[...poly].reverse()
 // Keep the underside and the exposed strata. The upper surface is tessellated
 // once roads, courts, shorelines and foundations have been placed.
 current.topRing=poly
 for(let i=0;i<poly.length;i++){
  let [x,z]=poly[i],[u,v]=poly[(i+1)%poly.length],d=hypot(x-u,z-v),n=[(v-z)/d,0,(x-u)/d]
  for(let [a,b,c] of [[0,1.45,0xa6c86e],[1.45,3,0xeac391],[3,7.8,0xb87550],[7.8,10,0x895335],[10,12.6,0x734437]]){
    face([[x,top-a,z],[u,top-a,v],[u,top-b,v],[x,top-b,z]],n,c,a===0?10:0)
  }
 }
}
function finishTerrain(){
 const g=terrainBuffers(facets)
 placeMargins()
 let o=new T.Mesh(g,terrainMat)
 // The continuous ground receives the shadows of the models. Keeping it
 // out of the depth pass avoids self-shadow streaks at grazing angles.
 o.layers.set(1);world.add(o)
 let tex=new T.CanvasTexture(ground);tex.anisotropy=typeof renderer!=='undefined'&&renderer?min(16,renderer.capabilities.getMaxAnisotropy()):4
 uni.tLand.value=tex
 current.texture=tex
 roadSurfaceIndex(current.gradedRoads)
 current.gradedRoads=null
 courtIndex()
 woodlandMap()
}
function begin(ind,info){
 site=ind;seed=7892432+(site+1)*593;part=0;boxes=[]
 X=Z=A=Y=bb=0;aa=1
 current={...info,courts:[],wood:[],buds:new Map(),markings:[],noLine:[]};spots=[];by={};facets={p:[],n:[],c:[],i:[],uv:[],code:[]}
 roads=[];shadows=[];rivers=[];blocks=[];groves=[];waters=[];lamps=[];busy=[];motions=[];flags=[];dials=[];fx=[];hot=[];treeCount=0
 let N=mobile?2048:4096
 ground=canvas(N);pen=ground.getContext('2d',{alpha:false})
 let {cx,cz,texSize}=current,s=N/texSize
 pen.setTransform(s,0,0,s,N/2-cx*s,N/2-cz*s)
 rect(cx,cz,texSize,texSize,'#a9ca6d')
 for(let i=0;i<16000;i++){
  let x=cx+floor(vary(-texSize/8,texSize/8))*4,z=cz+floor(vary(-texSize/8,texSize/8))*4,w=pick([4,8,12,16,20])
  rect(x,z,w,pick([4,8,12]),pick(['#b5d469','#a6c968','#9ec16b','#b4d775','#a0c468','#a5cc70','#b1cb69','#aac766'])+'99')
 }
 for(let i=0;i<17500;i++){
  const x=cx+vary(-.5,.5)*texSize,z=cz+vary(-.5,.5)*texSize
  const w=vary(.8,3.3),d=vary(.6,1.4),col=pick(['#b6da754d','#7db4694a','#bfdd7542'])
  pen.fillStyle=col
  pen.fillRect(x-w*.483,z-d*.25,w,d*.48)
  pen.fillRect(x-w*.268,z-d*.45,w*.539,d*.216)
  pen.fillRect(x-w*.323,z+d*.23,w*.714,d*.259)
 }

}
function rect(x,z,w,d,c,a=0,r=0){
 pen.save();pen.fillStyle=c;pen.translate(x,z);pen.rotate(-a)
 if(r){pen.beginPath();pen.roundRect(-w/2,-d/2,w,d,r);pen.fill()}
 else pen.fillRect(-w/2,-d/2,w,d)
 pen.restore()
}
function track(ps,w,c,dash=null,square=false){
 pen.beginPath();pen.lineJoin='round';pen.lineCap=square?'butt':'round'
 for(let [x,z] of ps)pen.lineTo(x,z)
 if(dash)pen.setLineDash(dash)
 pen.strokeStyle=c;pen.lineWidth=w;pen.stroke()
 if(dash)pen.setLineDash([])
}
function fill(ps,c){pen.fillStyle=c;pen.beginPath();for(let [x,z] of ps)pen.lineTo(x,z);pen.closePath();pen.fill()}
function patch(x,z,w,d,c='#e4d1a6',a=0,r=0){rect(x,z,w+.85,d+.85,'#c4ad8c',a,r);rect(x,z,w,d,c,a,r)}
function yard(x,z,w,d,a=0){
 patch(x,z,w,d,'#e8d5b4',a,1.2)
 pen.save();pen.translate(x,z);pen.rotate(-a)
 for(let i=0;i<w*d/30;i++)rect(vary(1.6-w/2,w/2-1.6),vary(1-d/2,d/2-1),3.2,1.9,pick(['#b8a89436','#fff5cb6c']))
 pen.restore()
}
function cover(x,z,w,d,a=0,m=1.15){
 let [u,v]=dot(x,z)
 shadows.push([u,v,w,d,A+a,m]);blocks.push([u,v,w/2,d/2,cos(A+a),sin(A+a)])
}
function soft(x,z,w,d,a=0,m=1.15){let [u,v]=dot(x,z);shadows.push([u,v,w,d,a+A,m])}
function cast(){
 pen.save()
 for(let [x,z,w,d,a,m] of shadows){
  let r=min(w,d),s=clamp(r/5,.72,4)
  for(let i=3;i>0;i--){
   let t=s*i*.72;rect(x+t*.19,z-t*.13,w+t,d+t,'rgba(55,46,48,'+(.108*m*(1.52-i*.23))+')',a,min(r/2,t))
  }
 }
 pen.restore()
}
function river(points,w,thin=false){
 track(points,w+5.3,'#8fab6c');track(points,w+3.4,'#c1ad8c');track(points,w+1.72,'#827860')
 track(points,w,'#369da5');track(points,w-1.5,'#8ddacc');track(points,w-2.25,'#5fbec1');track(points,w-4.5,thin?'#48aeb5':'#3aa5b6')
 for(let i=1;i<points.length;i++){
  let [x,z]=points[i-1],[u,v]=points[i];rivers.push([x,z,u,v,w/2])
 }
}
function pond(x,z,w,d,r=min(w,d)/2){
 for(let [t,c] of [[5,'#8ab574'],[3,'#d6c09c'],[1.9,'#887e70'],[0,'#42969f'],[-1.5,'#97ded2'],[-2.8,'#5bbcc4'],[-6,'#42aab8']])rect(x,z,w+t,d+t,c,0,max(.5,r+t/2))
 cover(x,z,w,d,0,0)
 waters.push([x,z,w,d,r])
}
function road(ps,w=6,type=0,extra={}){
 roads.push({ps,w,type,...extra})
}
const hor=(z,x,u,w,k=0,opts)=>road([[x,z],[u,z]],w,k,opts)
const ver=(x,z,v,w,k=0,opts)=>road([[x,z],[x,v]],w,k,opts)
function paved(){
 for(let k of [-1,0,1,2]){
  let links=roads.filter(e=>e.type===k&&!e.deck)
  for(let [pad,col] of (k<=0?[[1.25,'#988a736b'],[.62,'#fff3d1'],[0,k==-1?'#e3d1af':'#e2c996']]:[[3.2,'#897d69'],[2.57,'#e9d7b3'],[.55,'#999279'],[0,k===1?'#9e978d':'#878886']])){
   for(let r of links){
    if(!r.curbOnly||pad<.6)track(r.ps,r.w+pad,col)
    else for(let j=1;j<r.ps.length;j++){
     const a=r.ps[j-1],b=r.ps[j]
     track([a,b],r.w+(r.curbOnly(...a,...b)?pad*.274:pad),col)
    }
   }
  }
 }
 if(flat)for(let r of roads){
  if(r.deck)continue
  if(r.type>=1){
   if(r.w>=9)track(r.ps,.62,r.type===2?'#f9d376':'#f4f0d5',[5.7,5],true)
   if(r.type===2){
    for(let j=1;j<r.ps.length;j++){
     let [x,z]=r.ps[j-1],[u,v]=r.ps[j],d=hypot(x-u,z-v)
     for(let s of [-1,1]){
      let a=(v-z)/d*r.w*.427*s,b=(x-u)/d*r.w*.427*s
      track([[x+a,z+b],[u+a,v+b]],.42,'#ede6d4',null,true)
     }
    }
   }
  }
 }
}
function cross(x,z,w=12,a=0,n=9){
 if(!current.aprons)current.aprons=[]
 current.aprons.push([x,z,cos(a),sin(a),w*.5])
 if(!current.markings)current.markings=[]
 current.markings.push({kind:'cross',x,z,w,a,n})
 if(flat){
  pen.save();pen.translate(x,z);pen.rotate(-a)
  for(let i=0;i<n;i++)rect(0,w*(i-(n-1)/2)/n,5.2,w*.53/n,'#fef4dc')
  pen.restore()
 }
}
function yellowGrid(x,z,w,d,a=0,clear=null){
 if(!current.markings)current.markings=[]
 if(!current.noLine)current.noLine=[]
 current.markings.push({kind:'grid',x,z,w,d,a,clear})
 current.noLine.push([x,z,cos(a),sin(a),w*.5,d*.5])
 if(flat){
  pen.save();pen.translate(x,z);pen.rotate(-a)
  pen.strokeStyle='#e5bc4f';pen.lineWidth=.22
  pen.strokeRect(-w/2,-d/2,w,d)
  pen.beginPath();pen.moveTo(-w/2,-d/2);pen.lineTo(w/2,d/2);pen.moveTo(-w/2,d/2);pen.lineTo(w/2,-d/2);pen.stroke()
  pen.restore()
 }
}
function parkingBays(x,z,count,len=5.0,dep=2.4,a=0,side=1,col=0xf2ead6){
 if(!current.markings)current.markings=[]
 current.markings.push({kind:'bays',x,z,count,len,dep,a,side,col})
}
function serviceLid(x,z,w=.91,d=w,a=0,pattern=1,col=0x5d5755){
 current.markings.push({kind:'lid',x,z,w,d,a,pattern,col})
}
function oldLine(ps,w=.126,col=0xd6ac48){
 current.markings.push({kind:'line',ps,w,col,weathered:true})
}
function roadStripe(ps,w=.22,col=0xf4eed8,dash=null,suppress=true){
 if(!current.markings)current.markings=[]
 current.markings.push({kind:'line',ps,w,col,dash,suppress})
}
// Markings are projected after the terrain is graded, in world coordinates.
function speedBump(x,z,w,a=0){
 const [u,v]=dot(x,z)
 current.markings.push({kind:'cushion',x:u,z:v,w,a:a+A})
}
function pavementLabel(x,z,width,depth,a,lines,col=0xe4b84d){
 current.markings.push({kind:'label',x,z,w:width,d:depth,a,lines,col})
 current.noLine.push([x,z,cos(a),sin(a),width*.5,depth*.5])
}
function spot(id,name,x,z,h,cat,desc,opt={}){
 let p={id,name,x,z,h,cat,desc,rank:3,elev:.54,angle:.36,size:133,short:name,zone:current.area||'',num:spots.length+1,peak:0,...opt}
 spots.push(p);by[id]=p;return p
}
function own(id,fn){let last=part;part=by[id].num;fn();part=last}
function boxHot(id,x,z,w,d,h,y=0,a=0){hot.push({id,x,z,w,d,h,y,a})}
function stamp(id,x,z,a,fn){own(id,()=>at(x,z,a,fn))}
function distLine(x,z,u,v,a,b){
 let t=clamp(((x-u)*(a-u)+(z-v)*(b-v))/((a-u)**2+(b-v)**2||1),0,1);return hypot(x-u-t*(a-u),z-v-t*(b-v))
}
function reserve(x,z,w,d,a=0){blocks.push([x,z,w*.5,d*.5,cos(a),sin(a)])}
function buildScene(index){
 if(current){
  releaseMoatView()
  current.moatBanksMap?.dispose()
  uni.moatBanksMap.value=null
  if(current.texture)current.texture.dispose()
  current.streetTexture?.dispose()
  uni.tStreets.value=null
  if(current.courtTexture)current.courtTexture.dispose()
  if(current.woodTexture)current.woodTexture.dispose()
  world.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();if(o.material&&o.material!==mainMat&&o.material!==terrainMat)o.material.dispose()})
  world.clear()
 }
 ;[tcz,dsh,ych,future][index]()
 current.roads=roads;current.spots=spots;current.by=by;current.hot=hot
 if(typeof garden==='function')garden()
 if(!flat)buildLandforms()
 cast()
 if(!flat){
  finishTerrain()
  makeWaterMaps()
  makeCreekMirror(boxes)
  if(current.moatOutline){makeMoatView(boxes);riverBeyond()}
  buildWalkWorld(boxes)
  if(typeof setupLife==='function')setupLife()
  relight()
 }
 if(DEBUG)console.log('场景',index,'地标',spots.length,'方块',boxes.length/11,'树木',treeCount)
 boxes=[];facets=null;pen=ground=null;dirty=true
}

// Each coloured court has a few numbers, never a second floor mesh. The coarse
// spatial index limits fragment work to the courts under the current pixel.
// Use the court index for lane paint. The grass stays on the original ground.
function runningTrack(x,z,w,d,{a=0,radius=39.473,pitch=1.254,lanes=6,base='#305d88',ink='#e5eff1',marks=false,runOut=[0,0]}={}){
 current.courts.push([...dot(x,z),A+a,w*.5,d*.5,6,[base,ink],[radius,pitch,lanes,marks?1:0],runOut])
}
// Use a compact index of the actual centre lines, separate from the map
// painting. Each pixel recovers its distance along/across the nearest street.
// This keeps an oblique brick course straight even on a 2048px mobile map.
function roadSurfaceIndex(segs){
 const n=384,px=n/current.texSize,k=1/px
 const rows=ceil((segs.length+1)/n)
 const data=new Float32Array(4*n*(n+2*rows)),scores=new Float32Array(4*n*n)
 scores.fill(-1e3)
 // Shared square butt joints between collinear pours. A dead end
 // stays rounded. A kerbed forecourt may request a straight end too.
 const trim=new Uint8Array(segs.length),joints=new Map()
 function link(i,x,z,side,tx,tz,hw,flat){
  const key=round(x*100)+','+round(z*100)
  const point={i,side,tx,tz,hw,flat}
  if(flat)trim[i]|=side
  let slot=joints.get(key)
  if(!slot)joints.set(key,slot=[])
  for(let u of slot){
   if(abs(u.hw-hw)>.075||tx*u.tx+tz*u.tz>-.99992)continue
   if(flat!==false)trim[i]|=side
   if(u.flat!==false)trim[u.i]|=u.side
  }
  slot.push(point)
 }
 for(let i=0;i<segs.length;i++){
  const {r,x,z,a,b,tx,tz,hw}=segs[i]
  const [u,v]=r.ps[r.ps.length-1]
  link(i,x,z,8,tx,tz,hw,r.ps[0][0]===x&&r.ps[0][1]===z?r.flatStart:null)
  link(i,a,b,16,-tx,-tz,hw,u===a&&v===b?r.flatEnd:null)
 }
 let id=0
 for(const {x,z,a,b,tx,tz,hw,len,pos,r,car} of segs){
  id++
  const type=r.surface==='concrete'?3:r.surface==='asphalt'?2:r.surface==='pavers'?1:r.surface==='brick'?4:car?2:1
  data.set([x,z,tx,tz],(n*n+id)*4)
  data.set([len,hw,pos,type+trim[id-1]],(n*(n+rows)+id)*4)
  const hx=hw+.76*k,ox=current.cx-current.texSize*.5,oz=current.cz-current.texSize*.5
  const i0=max(0,floor((min(x,a)-hx-ox)*px)),i1=min(n-1,floor((max(x,a)+hx-ox)*px))
  const j0=max(0,floor((min(z,b)-hx-oz)*px)),j1=min(n-1,floor((max(z,b)+hx-oz)*px))
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const dx=ox+(i+.5)*k-x,dz=oz+(j+.5)*k-z
   const run=dx*tx+dz*tz,dist=hypot(dx*tz-dz*tx,max(0,-run,run-len))
   if(dist>hx)continue
   // Cover the complete footprint. At a dense junction keep the long
   // through street ahead of a footway that terminates on its shoulder.
   const score=hw-dist+(car?.42:0),u=(j*n+i)*4
   for(let m=u;m<u+4;m++)if(scores[m]<score){
    for(let h=u+3;h>m;h--){data[h]=data[h-1];scores[h]=scores[h-1]}
    data[m]=id;scores[m]=score;break
   }
  }
 }
 const table=new T.DataTexture(data,n,n+rows*2,T.RGBAFormat,T.FloatType)
 table.minFilter=table.magFilter=T.NearestFilter;table.needsUpdate=true
 uni.tStreets.value=current.streetTexture=table
 if(!uni.tAggregate.value){
  // Deterministic aggregate, mortar and binder. Pre-filter in actual texels
  // so the grain shrinks in perspective without crawling when turning.
  const m=512,arr=new Uint8Array(m*m*4)
  for(let j=0,u=0;j<m;j++)for(let i=0;i<m;i++,u+=4){
   const grit=landNoise(i,j,37),v=landNoise(i,j,68),chip=landNoise(i>>1,j>>1,43)
   const tone=grit<.085?-.39:grit>.909?.39:(v-.5)*.546
   arr[u]=clamp(128+tone*206+(chip-.5)*47,0,255)
   arr[u+1]=128+128*(chip-.5)+74*(landNoise(i>>2,j>>2,83)-.5)+46*(v-.5)
   arr[u+2]=128+139*(landNoise(i>>3,j>>3,72)-.5)+93*(landNoise(i>>4,j>>4,86)-.5)
   arr[u+3]=255
  }
  // Clumps of leaves, kept in a world-space tile and sampled in the
  // direction of the sun. Wrap each stroke at the edge before filtering.
  for(let j=3;j<arr.length;j+=4)arr[j]=0
  for(let i=0;i<173;i++){
   const x=landNoise(i,122)*m,y=landNoise(i,71)*m,a=landNoise(i,87)*TAU
   for(let j=0;j<13;j++){
    const t=a+j*.397,r=j===0?0:5+19*landNoise(i,j)
    const u=round(x+cos(t)*r),v=round(y+sin(t)*r)
    const l=4+7*landNoise(i,j+15),h=3+4*landNoise(i,j+34),k=sin(t*.96),b=cos(t*.96)
    const dark=169+floor(87*landNoise(i,j+58))
    for(let dx=-11;dx<=11;dx++)for(let dz=-11;dz<=11;dz++){
     const p=(dx*b+dz*k)/l,q=(dz*b-dx*k)/h
     if(p*p+q*q+.164*abs(p*q)>1)continue
     const o=4*(((v+dz)&511)*m+((u+dx)&511))+3
     arr[o]=max(arr[o],dark)
    }
   }
  }
  const grit=new T.DataTexture(arr,m,m,T.RGBAFormat)
  grit.wrapS=grit.wrapT=T.RepeatWrapping
  grit.magFilter=T.LinearFilter;grit.minFilter=T.LinearMipmapLinearFilter
  grit.anisotropy=min(8,renderer.capabilities.getMaxAnisotropy())
  grit.generateMipmaps=true;grit.needsUpdate=true;uni.tAggregate.value=grit
 }
}
function courtIndex(){
 const n=256, px=n/current.texSize, data=new Float32Array(4*n*(n+5))
 let count=0
 for(let [x,z,a,w,d,type,colors,track,runOut] of current.courts){
  const id=++count,c=cos(a),s=sin(a)
  if(id>=n)break
  data.set([x,z,c,s],4*(n*n+id))
  data.set([w,d,type,0],4*((n+1)*n+id))
  for(let k=0;k<(type===6?2:3);k++)data.set([...rgb(parseInt(colors[k].slice(1),16)),type===6?runOut[k]:1],4*((n+2+k)*n+id))
  if(type===6)data.set(track,4*((n+4)*n+id))
  const hx=(abs(c)*w+abs(s)*d+.08)*px,hz=(abs(s)*w+abs(c)*d+.08)*px
  const cx=(x-current.cx)*px+n/2,cz=(current.cz-z)*px+n/2
  for(let j=max(0,floor(cz-hz));j<=min(n-1,floor(cz+hz));j++){
   for(let i=max(0,floor(cx-hx));i<=min(n-1,floor(cx+hx));i++){
    let slot=4*(j*n+i)
    // At a seam between four courts, the one painted last has priority.
    data[slot+3]=data[slot+2];data[slot+2]=data[slot+1];data[slot+1]=data[slot];data[slot]=id
   }
  }
 }
 const lookup=new T.DataTexture(data,n,n+5,T.RGBAFormat,T.FloatType)
 lookup.minFilter=lookup.magFilter=T.NearestFilter
 lookup.needsUpdate=true
 uni.tCourt.value=current.courtTexture=lookup
}
