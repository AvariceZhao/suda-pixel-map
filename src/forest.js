const row=(x,z,u,v,dist=12,h=12,t=-1,o={})=>{let n=max(1,floor(hypot(u-x,v-z)/dist));for(let j=0;j<=n;j++)tree(lerp(x,u,j/n)+vary(-.7,.7),lerp(z,v,j/n)+vary(-.67,.67),h*vary(.79,1.13),Array.isArray(t)?pick(t)+ran()*.03:t,o)}
function inLane(x,z,extra=0){
 for(let r of roads)if(!r.deck)for(let j=1;j<r.ps.length;j++)if(distLine(x,z,...r.ps[j-1],...r.ps[j])<r.w*.46+extra)return true
 return false
}
// Growth is anchored to the trunk, not the order in which the campus is drawn.
// Keep the road, building and garden random stream independent of the new twigs.
// Bare twigs run beyond the leaf anchors. Keep them in their own static
// winter batch, so they disappear in both the colour and shadow passes.
// The load-bearing arms of the tree still reach the centres of the tufts.
const dormantTwig=-3
function winterBar(...args){
 if(flat)return
 const i=boxes.length
 overheadBar(...args)
 if(boxes.length===i)return
 boxes[i+7]=dormantTwig
 const bounds=part?spots[part-1]?.boxes:null
 if(bounds)(current.twigHits??=[]).push(bounds[bounds.length-1])
}
function twigFork(x,z,y,angle,length,width,rich=false){
 const signal=sin(2.379*x-1.58*z+3.19*y)
 const dx=cos(angle),dz=sin(angle)
 const L=length*(.912+.182*signal),t=.204*signal
 const X=x+L*(.554*dx-t*dz),Z=z+L*(.554*dz+t*dx),Y=y+L*(.615+.127*signal)
 winterBar(x,z,y,X,Z,Y,width,0x6c4e39)
 winterBar(X,Z,Y,X+L*(.297*dx+.247*dz),Z+L*(.297*dz-.247*dx),Y+L*(.51-.11*signal),width*.618,0x785a41)
 if(rich){
  const q=angle+1.062+.26*signal
  winterBar(X,Z,Y,X+cos(q)*L*.56,Z+sin(q)*L*.56,Y+.29*L,.476*width,0x75563f)
  const x1=x+L*(dx*.177+.485*dz),z1=z+L*(dz*.177-.485*dx)
  winterBar(x,z,y,x1,z1,y+.21*L,.756*width,0x674e3c)
  winterBar(x1,z1,y+.21*L,x1+.29*dx*L,z1+.29*dz*L,y+.58*L,.467*width,0x785c41)
 }
}

function treeSeed(x,z,salt=0){
 let n=Math.imul(round(x*113),0x9e3779b1)^Math.imul(round(z*113),0x85ebca77)^Math.imul(salt,0x27d4eb2d)
 n=Math.imul(n^(n>>>16),0x7feb352d)
 n=Math.imul(n^(n>>>15),0x846ca68b)
 return (n^(n>>>16))>>>0
}
function crownRoot(x,z,r,hue,green=false){
 const [u,v]=dot(x,z),key=treeSeed(u,v,site+17),p=(key&255)/255,q=(key>>>8&255)/255
 const tree={u,v,r,hue,green,key,start:boxes.length,
  spring:green?.908+.073*p:.49+.219*p,
  autumn:green?.895+.082*q:.54+.334*q,
  winter:green?.838+.104*q:0}
 current.wood.push(tree)
 return tree
}
// A bud, a set of leaves or a whole tuft contracts towards the place where
// its twig ends. One entry also tracks the map picking and pedestrian bounds.
function crownTips(tree,start=tree.start,pivot=null,thin=false,dyed=false){
 if(flat)return
 let anchor
 if(pivot)anchor=[...dot(pivot[0],pivot[1]),Y+pivot[2]]
 const bounds=part?spots[part-1]?.boxes:null
 const n=bounds?bounds.length-(boxes.length-start)/11:0
 for(let i=start,j=n;i<boxes.length;i+=11,j++){
  const k=boxes[i+7]
  if(k!==1&&k!==56&&k!==59&&k!==65&&!(dyed&&k===64))continue
  const f=treeSeed(boxes[i],boxes[i+1],tree.key+round(boxes[i+2]*73))/4294967296
  const s=tree.spring,a=tree.autumn
  const shoot=thin&&!tree.green
  let spring=clamp(s+(f-.5)*.126,.38,1),autumn=clamp(a+(.5-f)*.159,.32,1)
  // Keep a small core on a sparse shoot: the supporting arm ends here.
  const core=i===start&&anchor
  if(shoot&&f<.39)spring=core?.31:0
  if(shoot&&f>tree.autumn-.128)autumn=core?.32:0
  const russet=tree.russet?.677+.151*(tree.key%163)/162+.086*f:0
  current.buds.set(i,{spring,autumn,winter:tree.winter,anchor,russet,hit:bounds?.[j]})
 }
}
function tree(x,z,h=12,t=-1,o={}){
 let c=t<0?ran():t,n=c<.124||o.pine,r=h*(n?.186:.316)*(o.crown??1)*vary(.86,1.10),a=tint(0x815437,vary(.74,1.04)),s=round(h*.084*4)*.25*(o.trunk??1)
 if(o.strict&&!allows(x,z,r*.56,true))return
 let [u,v]=dot(x,z);if(!part&&inLane(u,v,.41))return
 busy.push([u,v,r*.79]);treeCount++
 if(!flat&&abs(Y)<.14&&(!o.shape||n))(current.rootstock??=[]).push([u,v,s,h,a,n])
 soft(x,z,s*2,s*2,0,1.09)
 const lime=o.lime?o.lime+Y:-1
 if(n){
  B(x,z,0,s,s,h*.61,a,113,lime)
  soft(x,z,r*1.89,r*1.79,0,1.31)
  let c=pick([0x287951,0x3c8651,0x2b7860,0x4e9147,0x397d57])
  for(let i=0;i<4;i++){
   let d=r*(2.26-i*.437)
   B(x,z,h*(.22+i*.188),d,d,h*.23,tint(c,.82+i*.118),2)
  }
  B(x,z,h*.957,r*.57,r*.57,h*.097,tint(c,1.33),2)
  return
 }
 // The old stepped crown drew nine values, plus two per tall side lobe.
 for(let j=0;j<(h>11?13:9);j++)ran()
 const resume=seed,green=o.evergreen??(c<.285||c<.52&&(treeSeed(u,v,14)&7)===0)
 const g=crownRoot(x,z,r,c,green)
 if(green)soft(x,z,1.547*r,1.581*r,0,1.086)
 seed=g.key
 if(o.shape){o.shape(g,x,z);seed=resume;return}
 const turn=ran()*TAU,lean=r*vary(.049,.166),wide=vary(.897,1.064)
 const br=green?5:4+(h>11?1:0),dark=tint(a,.84),light=tint(a,1.126)
 const shape=c>=.54&&c<.775?1:c>=.775?2:0
 const bloom=!green&&c>.57&&((g.key>>>22)%4===0||o.blossom)
 const type=o.darkLeaf?65:bloom?59:65
 const pigment=o.darkLeaf?2.43:green?.16+.106*ran():bloom?min(1,(c-.217)/.57):c
 const leafLevel=vary(.953,1.012)
 const crotch=max(min(3.17,h*.457),vary(.327,.413)*h)
 const joint=[x,z,crotch],lead=[x+lean*cos(turn),z+lean*sin(turn),h*.651]
 const cap=[x+lean*1.33*cos(turn+.451),z+lean*1.33*sin(turn+.451),h*.838*leafLevel]
 const base=max(.16,s*.774)
 function limb(b,e,width,tone=a){overheadBar(...b,...e,base*width,tone)}
 function tuft(v,radius,height,q,small=false){
  let [px,pz,py]=v
  const t=boxes.length,al=radius*wide,az=radius*vary(.88,1.036),tone=pigment+vary(-.022,.022)
  const dx=cos(q)*radius,dz=sin(q)*radius
  B(px,pz,py-height*.427,al,az,height,small?0xd7dfd0:0xdce3d3,type,tone)
  if(!small){
   B(px+dx*.054,pz+dz*.06,py+height*.428,al*.724,az*.787,height*.461,0xfafbed,type,tone+.012)
   B(px+dx*.259,pz+dz*.233,py-height*.172,al*.781,az*.805,height*.552,0xeff2e6,type,tone-.013)
  }
  crownTips(g,t,v,small)
 }
 B(x,z,0,base,base,crotch+.047,a,113,lime)
 if(o.lime){
  const foot=base*1.169
  B(x,z,.008,foot,foot,h*.023,dark,113,lime)
  for(let j=0;j<4;j++){
   let t=j*H+.18,side=base*.475
   B(x+cos(t)*side,z+sin(t)*side,.028,base*.178,base*.312,h*(.027+.015*sin(turn+j*1.77)),dark,113,lime,-t)
  }
 }else B(x,z,.008,s,s,h*.068,dark,113,lime)
 limb(joint,lead,.675,dark)
 limb(lead,cap,.415)
 if(!green){
  winterBar(...cap,cap[0]+r*.104*cos(turn),cap[1]+r*.157*sin(turn),cap[2]+h*.117,base*.157,light)
  winterBar(...cap,cap[0]-.246*r*cos(turn),cap[1]-.27*r*sin(turn),cap[2]+h*.077,base*.138,a)
 }
 tuft(lead,1.47*r,.27*h,turn+.833)
 tuft(cap,(shape===1?.87:1.075)*r,.184*h,turn)
 for(let j=0;j<br;j++){
  const angle=turn+TAU*(j+vary(-.132,.132))/br
  const dx=cos(angle),dz=sin(angle),bias=(j%2?1:-1)*vary(.097,.266)
  const f=j/(br-1),len=r*vary(.669,.825)*(shape===1?.876:1)
  const low=joint[2]+f*(lead[2]-joint[2])*.69
  const from=[x+(lead[0]-x)*f*.69,z+(lead[1]-z)*f*.69,low]
  const bend=[x+len*(.578*dx-bias*dz),z+len*(.578*dz+bias*dx),max(low+h*.078,h*(.464+f*.177))]
  const endY=h*clamp(.562+f*.185+vary(-.026,.035),.55,.801)
  const end=[x+len*dx,z+len*dz,endY]
  const toe=[end[0]+r*(dx*.212+bias*dz),end[1]+r*(dz*.214-bias*dx),endY+h*vary(.065,.131)]
  const fork=[bend[0]+r*(.17*dx+.4*dz),bend[1]+r*(.17*dz-.4*dx),endY+h*vary(.048,.116)]
  limb(from,bend,vary(.323,.43),dark)
  limb(bend,end,.239)
  limb(bend,fork,.167,a)
  if(!green){
   const last=[fork[0]+r*(.24*dx-.109*dz),fork[1]+r*(.24*dz+.109*dx),fork[2]+h*.077]
   winterBar(...end,...toe,base*.132,light)
   winterBar(...fork,...last,base*.101,light)
   twigFork(...toe,angle+bias,r*.213,base*.088)
   if(j%2===0){
    twigFork(...last,angle-.841,r*.164,base*.074)
    winterBar(...end,end[0]+r*(.296*dx-.162*dz),end[1]+r*(.296*dz+.162*dx),endY+.023*h,base*.118,a)
   }
  }
  tuft(end,r*vary(.876,1.087),h*vary(.181,.249),angle)
  tuft(fork,r*vary(.675,.871),h*vary(.149,.181),angle+.7,true)
 }
 seed=resume
}

// Canopies are a separate, spatially culled batch. Keep the original summer
// transforms for reversibility. Compact the live instances instead of hiding
// the winter crown in the fragment shader (which would still cast a shadow).
function makeCanopies(tiles,twigs){
 current.twigMeshes=[]
 for(const arr of twigs.values()){
  const mesh=blocksMesh(arr)
  mesh.frustumCulled=true
  mesh.computeBoundingSphere()
  current.twigMeshes.push(mesh)
  world.add(mesh)
 }
 current.crowns=[]
 for(const {arr,buds} of tiles.values()){
  const mesh=blocksMesh(arr)
  mesh.frustumCulled=true
  mesh.computeBoundingSphere()
  // A detached leaf edge can move inwards by part of a bough's length.
  mesh.boundingSphere.radius+=6
  const t=mesh.geometry.attributes
  const data={mesh,buds,matrix:mesh.instanceMatrix.array.slice(),tone:t.tone.array.slice(),code:t.code.array.slice()}
  current.crowns.push(data);world.add(mesh)
 }
 current.buds=null
}
function refreshCanopies(){
 if(!current?.crowns||current.grown===season)return false
 for(const mesh of current.twigMeshes)mesh.visible=season===3
 for(const hit of current.twigHits||[])hit[8]=season!==3
 const changed=new Set()
 for(let {mesh,buds,matrix,tone,code} of current.crowns){
  const target=mesh.instanceMatrix.array,attrs=mesh.geometry.attributes
  const colors=attrs.tone.array,ids=attrs.code.array
  let dest=0
  for(let i=0;i<buds.length;i++){
   const b=buds[i],a=i*16
   let f=season===1?1:season===0?b.spring:season===2?b.autumn:b.winter
   const x=matrix[a+12],y=matrix[a+13],z=matrix[a+14],p=b.anchor
   const u=p?lerp(p[0],x,f):x,v=p?lerp(p[1],z,f):z,h=p?lerp(p[2],y,f):y
   const o=b.solid,hit=b.hit
   if(o||hit){
    const base=h-matrix[a+5]*.5*f
    if(o){
     o.x=u;o.z=v;o.base=base;o.top=h*2-base;o.dormant=!f
     o.w=b.halfWidth*f;o.d=b.halfDepth*f
    }
    if(hit){
     hit[0]=u;hit[1]=v;hit[2]=base;hit[8]=!f
     hit[3]=b.halfWidth*f;hit[4]=b.halfDepth*f;hit[5]=matrix[a+5]*f
     changed.add(code[i*2])
    }
   }
   if(!f)continue
   const d=dest*16
   for(let j=0;j<12;j++)target[d+j]=matrix[a+j]*f
   target[d+12]=u;target[d+13]=h;target[d+14]=v;target[d+15]=1
   for(let j=0;j<4;j++)colors[dest*4+j]=tone[i*4+j]
   ids[dest*2]=code[i*2];ids[dest*2+1]=season===2&&b.russet?b.russet:code[i*2+1]
   dest++
  }
  mesh.count=dest;mesh.visible=dest!==0
  mesh.instanceMatrix.needsUpdate=attrs.tone.needsUpdate=attrs.code.needsUpdate=true
 }
 for(let id of changed)if(id>0)spots[id-1].lims=null
 current.grown=season
 return true
}

// A small repeating texture for the individual leaves. The large-scale
// distribution, windward piles and colour are different around every trunk.
function leafPrint(){
 if(uni.tLitter.value)return
 const saved=seed
 seed=610773
 const N=1024,page=canvas(N),ctx=page.getContext('2d')
 const shapes=[
  ['...###...','..#####..','.#######.','#########','###.#####','.#.###.#.','...###...','....#....','....#....'],
  ['....#....','....#....','.#.###.#.','.#######.','#########','.#######.','..#####..','..#.#.#..','....#....','....#....'],
  ['...#...','..###..','..####.','.#####.','.######','#######','.#####.','.#####.','..###..','...#...','...#...'],
  ['..####..','.######.','########','###..###','#######.','.######.','..####..','...##...','...#....','...#....']
 ]
 const colors=[0xe9a520,0xe69817,0xffc63b,0xfab329,0xffd85a,0xf78c22,0xdc6425,0xb84c21,0xc57d2e,0xf0c256,0xd6481e]
 const leaves=[]
 for(let i=0;i<268;i++){
  const cx=ran()*N,cz=ran()*N
  const count=i%11===0?7:i%4===0?4:1
  for(let j=0;j<count;j++){
   const x=(cx+(j?vary(-44,44):0)+N)%N,y=(cz+(j?vary(-33,33):0)+N)%N
   leaves.push([x,y,vary(1.28,2.931),ran()*TAU,pick(shapes),pick(colors)])
  }
 }
 for(let [x,y,k,a,shape,col] of leaves){
  for(let dx of x<26?[0,N]:x>N-26?[0,-N]:[0])for(let dy of y<26?[0,N]:y>N-26?[0,-N]:[0]){
   ctx.save();ctx.translate(x+dx,y+dy);ctx.rotate(a);ctx.scale(k,k)
   ctx.translate(-shape[0].length/2,-shape.length/2)
   const m=shape[0].length>>1
   for(let j=0;j<shape.length;j++){
    const line=shape[j],b=line.indexOf('#'),e=line.lastIndexOf('#')
    ctx.fillStyle='rgba(70,36,12,.37)';ctx.fillRect(b+.36,j+.65,e-b+1,1.11)
    for(let i=b;i<=e;i++){
     if(line[i]!=='#')continue
     const tone=i===m&&j>2?.702:i<m?1.074:.936
     ctx.fillStyle=hx(tint(col,tone))
     ctx.fillRect(i,j,1.23,1.21)
    }
   }
   ctx.restore()
  }
 }
 seed=saved
 const tex=new T.CanvasTexture(page)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.anisotropy=4;tex.premultiplyAlpha=true
 uni.tLitter.value=tex
}
function woodlandMap(){
 leafPrint()
 uni.groveUV.value.set(current.cx,current.cz,1/current.texSize)
 const n=1024,scale=n/current.texSize,buf=new Uint8Array(n*n*4)
 // R: dispersed litter, G: local red-leaf proportion, B/A: deciduous/evergreen cover.
 // Write in terrain UV order. Geometry beyond the island is clipped by the land.
 function brush(x,z,r,level,red,shade){
  const u=(x-current.cx)*scale+n*.5-.5,v=(current.cz-z)*scale+n*.5-.5
  const d=r*scale,inv=1/(d*d)
  for(let j=max(0,ceil(v-d));j<=min(n-1,v+d);j++){
   const dz=(j-v)**2
   for(let i=max(0,ceil(u-d));i<=min(n-1,u+d);i++){
    let f=1-((i-u)**2+dz)*inv
    if(f<=0)continue
    const b=(i+j*n)*4,w=f*f
    if(level){
     const a=level*w
     buf[b]=min(255,buf[b]+a)
     buf[b+1]=min(255,buf[b+1]+a*red)
    }
    if(shade>0)buf[b+2]=min(255,buf[b+2]+w*shade)
    else if(shade<0)buf[b+3]=min(255,buf[b+3]-w*shade)
   }
  }
 }
 const saved=seed
 for(let {u,v,r,hue,key,green} of current.wood){
  seed=key
  const red=clamp((hue-.57)*2.7,.05,1),l=max(2.15,r)
  brush(u,v,r*1.87,0,0,green?-178:196)
  if(green)continue
  brush(u+.64*l,v-.28*l,l*2.42,145,red,0)
  // Occasional drifts reach out over the closest pavement.
  for(let i=0;i<6;i++){
   const q=ran()*TAU,rad=l*vary(.54,1.53)
   brush(u+cos(q)*rad+l*.289,v+sin(q)*rad-.12*l,l*vary(.48,1.31),vary(107,239),red,0)
  }
 }
 seed=saved
 const tex=new T.DataTexture(buf,n,n)
 tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
 tex.needsUpdate=true
 current.woodTexture=uni.tWood.value=tex
}
// Keep the planting line and its sequence of random samples. Subdivide
// the exposed faces into smaller clipped shoots using a local variation.
function hedge(x,z,u,v,w=2,h=1.75,c=0x6a9e46){
 const length=hypot(u-x,v-z),angle=atan2(z-v,u-x)
 const tx=cos(angle),tz=-sin(angle),seed=treeSeed(...dot(x,z),92)
 stroke(x,z,u,v,-.023,w*.77,h*.785,tint(c,.768),2,.11)
 const n=ceil(length/2.76)
 for(let j=0;j<=n;j++){
  let t=n?j/n:0,q=vary(.45,.83),color=tint(c,vary(.91,1.14))
  B(lerp(x,u,t),lerp(z,v,t),h*.421,w*.771,w*.747,h*q,color,2,0,angle)
 }
 const count=max(1,ceil(length/clamp(w*.496,.57,1.16))),step=length/count
 for(let j=0;j<count;j++){
  const t=(j+.5)/count,a=lerp(x,u,t),b=lerp(z,v,t)
  const key=landNoise(seed,j,3),turn=angle+.143*(key-.5)
  const top=h*(.933+.107*cos(t*7.73)+.14*key)
  B(a,b,h*.543,step*1.074+.054,w*(.689+.126*key),max(.058,top-.532*h),tint(c,.898+.226*key),2,0,turn)
  for(let s of duo){
   const f=landNoise(seed,j,6+s),off=(.327+.048*f)*w*s
   const m=(f-.5)*step*.41,q=landNoise(seed,j,9+s)
   B(a+tx*m-tz*off,b+tz*m+tx*off,.044*h,.826*step+.149,w*(.261+.142*q),h*(.629+.428*f),tint(c,.73+.298*q),2,0,turn)
   if(q>.357&&!mobile)B(a+tx*m-tz*off,b+tz*m+tx*off,h*(.507+.391*f),.376*step+.042,.183*w,.268*h,tint(c,.972+.166*f),2,0,turn)
  }
 }
}
function bush(x,z,w=3.2,c=0x77aa42){
 const seed=treeSeed(...dot(x,z),31)
 // The shaded skirt meets the soil. Shorter tufts break the horizontal
 // silhouette without expanding the plant into a neighbouring footway.
 B(x-.081*w,z,-.008,.715*w,.709*w,.488*w,tint(c,.719),2)
 B(x-.037*w,z,.279*w,.648*w,.594*w,.361*w,tint(c,.868),2)
 B(x-.067*w,z,.542*w,.403*w,.382*w,.231*w,tint(c,1.038),2)
 const count=mobile||w<1.85?7:10
 for(let j=0;j<count;j++){
  let a=TAU*(j+.39*landNoise(seed,j))/count,k=landNoise(seed,j,3),l=landNoise(seed,j,8)
  const b=x+w*(-.066+cos(a)*(.324+.055*l)),p=z+w*sin(a)*(.315+.072*k)
  const h=w*(.372+.241*k)
  B(b,p,.011*w,w*(.24+.136*l),w*(.24+.093*k),h,tint(c,.753+.277*l),2,0,.242*(k-.5))
  if(j%2===0||w>2.3&&!mobile){
   B(lerp(b,x,.414),lerp(p,z,.361),h*.681,.286*w,.251*w,w*(.298+.052*l),tint(c,.971+.221*k),2,0,.226*(l-.5))
  }
 }
 soft(x,z,w,w)
}
function flowers(x,z,w,d,count=20){
 rect(x,z,w,d,'#6e9d47',0,.7)
 for(let j=0;j<count;j++){
  // 沿用原种植点和四次随机抽样，枝叶分叉只取地表噪声。
  const u=x+vary(-.48,.48)*w,v=z+vary(-.48,.48)*d,h=vary(.67,1.36)
  const c=pick([0xff8543,0xff6682,0xfff4d1,0xffd82d])
  const a=TAU*landNoise(round(37*u),round(51*v),j+183),size=.90+.18*sin(a*3)
  const level=.306+.243*h,core=c===0xffd82d?0xda802e:0xefb249
  B(u,v,-.018,.416*size,.402*size,level+.018,tint(0x60813c,.94+.13*sin(a)),2,0,a)
  // 叶尖高低不齐，外瓣搭在叶丛上。花瓣与蕊同用落花材质，入冬只保留低矮叶丛。
  for(let i=0;i<4;i++){
   const theta=a+i*H,dx=cos(theta)*size,dz=sin(theta)*size
   const leaf=level-.071+.051*cos(1.78*a+i*4)
   B(u+.219*dx,v+.211*dz,.069,.343*size,.248*size,leaf-.069,tint(0x779a47,.966+.156*sin(i+v)),2,0,-theta)
   B(u+.104*dx,v+.102*dz,level-.021,.146*size,.123*size,.104+.018*cos(theta),tint(c,.965+.08*cos(i+a)),38,0,-theta)
  }
  B(u,v,level+.012,.106*size,.109*size,.094,core,38,0,-a)
  const x1=u+.223*size*cos(a),z1=v+.221*size*sin(a)
  const low=level-.082+.051*cos(1.78*a)
  B(x1,z1,low,.132,.141,.083,c,38,0,-a)
  if(sin(a)>-.25){
   B(x1+.078,z1-.061,low-.002,.119,.117,.072,tint(c,1.058),38)
   B(x1+.038,z1-.019,low+.061,.076,.082,.044,core,38)
  }
 }
 reserve(x,z,w,d)
}
function forest(x,z,u,v,n,h1=7,h2=16,t=-1){
 groves.push([x,z,u,v,n,h1,h2,t])
}
function allows(x,z,r,strict=false){
 for(let [u,v,w,d,c,s] of blocks)if(abs((x-u)*c-(z-v)*s)<w+r+.5&&abs((z-v)*c+(x-u)*s)<d+r+.5)return false
 for(let [u,v,R] of busy)if(abs(x-u)<R+r&&hypot(x-u,z-v)<(R+r)*(strict?.826:.98))return false
 for(let [u,v,s,t,b] of rivers)if(distLine(x,z,u,v,s,t)<r*.5+b)return false
 for(let o of roads)for(let j=1;j<o.ps.length;j++){
  // A walker on a high stair meets the crown, not just the trunk. Keep
  // new trees far enough from a rising flight for their summer branches.
  const reach=o.deck&&max(o.deck[j-1],o.deck[j])>1.58?1.68:.67
  if(distLine(x,z,...o.ps[j-1],...o.ps[j])<r*reach+o.w*.5+.94)return false
 }
 return true
}
function garden(){
 let save=part,previous=seed;part=0
 for(let [x,z,u,v,n,h1,h2,t] of groves){
  // A change in one building must not move the trees on every other campus road.
  seed=(Math.imul(x*11+z,837187)^Math.imul(u*19+v,268337)^site)>>>0
  let i=0
  for(let j=0;j<n*5&&i<n;j++){
   let a=round(vary(x,u)*2)/2,b=round(vary(z,v)*2)/2,h=vary(h1,h2),shrub=ran()<.206
   if(!allows(a,b,shrub?1.73:h*.247))continue
   if(shrub){bush(a,b,vary(2.2,5),pick([0x769d3c,0x609744,0x96b440]));busy.push([a,b,2])}
   else tree(a,b,h,Array.isArray(t)?pick(t)+ran()*.034:t)
   i++
  }
 }
 part=save;seed=previous
}
function lotus(x,z,w,d,n=32){
 for(let i=0;i<n;i++){
  let a=ran()*TAU,r=sqrt(ran())*.94,u=x+w*.48*r*cos(a),v=z+d*.48*r*sin(a),b=vary(.72,1.74)
  B(u,v,.08,b,b,.11,pick([0x528b46,0x76a64c,0x95b858]),2)
  if(ran()<.3)B(u,v,.17,.72,.72,.57,pick([0xffc9ca,0xff94af,0xffeada]),6)
 }
}
function lampRow(x,z,u,v,d=32){
 let n=max(1,floor(hypot(u-x,v-z)/d))
 for(let i=0;i<=n;i++)lamp(lerp(x,u,i/n),lerp(z,v,i/n))
}

// 东吴桥东侧尽头垂柳：棕色分叉主干与多层次垂落柳帘，西偏北满，底清高>=3.97m
function eastBankWillow(){
 const willowStart=boxes.length
 const barkDark=0x4e3727,barkMid=0x5b412e,barkLight=0x6a4d37
 // 树叶以近似白色调控明暗，t 严格限定在 0.22..0.54（绝不超过0.55）
 const cSun=0xfffded,cBright=0xf4f9e6,cMid=0xe2eee0,cSoft=0xe0e7d4,cShade=0xd3dfd0,cDeep=0xc5d2c2

 // 三段渐收垂柳簇：上肩蓬松、中帘细垂、下梢纤细参差（上大下窄，避免共面）
 function tress(x,z,topY,botY,w,d,c1,c2,t1,t2,inX=0,inZ=0){
  const span=topY-botY,h1=span*.36,h2=span*.42,h3=span*.34
  B(x,z,topY-h1,w,d,h1,c1,1,t1)
  B(x+inX*.55,z+inZ*.55,botY+h3*.72,w*.64,d*.64,h2,c2,1,(t1+t2)*.5)
  B(x+inX,z+inZ,botY,w*.38,d*.38,h3,c2,1,t2)
 }

 // 内层阴影二段垂帘：位于外帘后侧，增强疏密遮挡与树冠深度
 function veil(x,z,topY,botY,w,d,col,t){
  const span=topY-botY,h1=span*.54,h2=span*.56
  B(x,z,topY-h1,w,d,h1,col,1,t)
  B(x,z,botY,w*.58,d*.58,h2,col,1,t+.03)
 }

 // 1. 棕色分叉主干（地面宽度0.82，唯一从y=0起步的结构，微向西北倾托起主冠）
 B(0,0,0,.82,.82,1.38,barkDark)
 B(-.08,-.10,1.34,.76,.76,1.28,barkMid)
 B(-.18,-.22,2.58,.70,.70,1.18,barkDark)
 B(-.28,-.34,3.72,.64,.64,.98,barkMid)
 B(-.36,-.44,4.66,.54,.54,.74,barkDark)

 // 2. 一级与二级分叉枝干（起点y>=4.52，确保斜杆最低角稳高于3.97m）
 const limbs=[
  // 一级主枝（7根）
  [-.32,-.38,4.55,-3.55,-.15,7.75,.38,barkMid],
  [-.36,-.44,4.65,-3.45,-3.35,8.25,.40,barkDark],
  [-.32,-.48,4.72,-.75,-4.35,8.40,.38,barkMid],
  [-.26,-.42,4.68,2.20,-3.10,8.15,.35,barkDark],
  [-.22,-.32,4.58,2.30,.80,7.60,.33,barkMid],
  [-.28,-.30,4.52,-1.20,1.80,7.50,.31,barkDark],
  [-.36,-.44,5.18,-.95,-1.75,10.65,.33,barkMid],
  // 二级外展拱枝（18根，向西与向北延伸更充分，东/南严格留足边界余量）
  [-3.45,-.15,7.65,-5.85,1.25,8.95,.21,barkLight],
  [-3.45,-.15,7.65,-6.15,-1.05,9.35,.22,barkMid],
  [-2.35,-.25,6.60,-4.40,.55,10.35,.21,barkLight],
  [-3.35,-3.25,8.15,-5.75,-4.10,9.60,.21,barkMid],
  [-3.35,-3.25,8.15,-4.25,-5.85,9.75,.20,barkLight],
  [-2.25,-2.20,6.95,-3.20,-3.60,11.15,.22,barkMid],
  [-.75,-4.25,8.30,-2.15,-6.65,9.50,.20,barkDark],
  [-.75,-4.25,8.30,.70,-6.70,9.40,.20,barkMid],
  [-.55,-2.75,7.00,-.45,-4.85,11.20,.21,barkLight],
  [2.10,-3.00,8.05,3.75,-4.70,9.35,.19,barkMid],
  [2.10,-3.00,8.05,4.10,-1.65,9.20,.19,barkLight],
  [1.20,-2.05,6.90,2.05,-3.05,10.95,.20,barkMid],
  [2.20,.75,7.50,4.10,.60,8.85,.18,barkDark],
  [2.20,.75,7.50,2.75,2.55,8.65,.18,barkMid],
  [-1.15,1.75,7.40,.35,2.80,8.70,.18,barkMid],
  [-1.15,1.75,7.40,-3.45,2.55,8.65,.18,barkLight],
  [-.85,-1.55,9.65,-2.35,-1.45,11.75,.17,barkLight],
  [-.85,-1.55,9.65,.85,-2.15,11.55,.17,barkMid]
 ]
 // Small leaf clusters cap the high forks, even when the curtains shrink.
 for(const [x,z,y,u,v,h,g,c] of limbs){
  overheadBar(x,z,y,u,v,h,g,c)
  if(g<.3)B(u,v,h-.386,.96,.88,.816,cMid,leaf,.36)
 }

 // 3. 树冠内芯暗绿团块（留出下部枝干空隙，赋予内部体量遮挡）
 const core=[
  [-.90,-1.70,8.40,2.60,2.60,2.40,cDeep,.24],
  [-2.80,-1.10,8.10,2.30,2.20,2.30,cDeep,.26],
  [-2.40,-3.20,8.30,2.40,2.30,2.40,cDeep,.25],
  [-.40,-3.90,8.30,2.50,2.30,2.30,cDeep,.24],
  [1.60,-2.70,8.10,2.30,2.20,2.30,cDeep,.23],
  [1.70,-.20,7.90,2.10,2.00,2.20,cDeep,.22],
  [-.80,.90,7.80,2.20,1.90,2.20,cDeep,.25],
  [-3.20,.70,7.90,2.00,1.90,2.10,cShade,.29],
  [-4.40,-2.10,8.20,2.10,2.20,2.20,cShade,.31],
  [-2.30,-5.20,8.40,2.20,2.00,2.10,cShade,.28],
  [.40,-5.30,8.30,2.10,2.00,2.10,cShade,.26],
  [2.80,-1.40,8.00,1.90,2.00,2.10,cDeep,.23],
  [1.10,1.40,7.70,1.90,1.70,2.00,cShade,.27],
  [-.90,-1.80,10.40,2.50,2.50,1.50,cShade,.30]
 ]
 for(const [x,z,y,w,d,h,c,t] of core)B(x,z,y,w,d,h,c,1,t)

 // 4. 上部多瓣圆拱树冠与向阳嫩绿顶簇（台阶状起伏至13.60m，无平顶盒感）
 const crown=[
  // 上肩外廓层
  [-4.80,-.40,9.70,2.10,2.10,1.70,cBright,.44],
  [-4.30,-2.80,9.90,2.20,2.20,1.80,cBright,.43],
  [-2.60,-4.90,10.00,2.30,2.10,1.80,cMid,.38],
  [-.30,-5.60,9.90,2.30,2.10,1.70,cMid,.36],
  [1.90,-4.40,9.80,2.10,2.00,1.70,cSoft,.34],
  [3.30,-2.20,9.60,2.00,2.10,1.60,cShade,.30],
  [3.40,.20,9.40,1.90,2.00,1.60,cShade,.29],
  [1.90,1.80,9.40,2.00,1.80,1.60,cSoft,.33],
  [-.50,2.00,9.50,2.10,1.80,1.70,cMid,.37],
  [-2.90,1.60,9.60,2.10,1.80,1.70,cBright,.42],
  [-5.50,-1.80,9.30,1.80,1.90,1.60,cSun,.49],
  [-4.80,1.20,9.20,1.80,1.70,1.50,cSun,.48],
  [-1.40,-6.50,9.40,1.90,1.70,1.50,cMid,.39],
  [1.10,-6.20,9.30,1.80,1.70,1.50,cSoft,.35],
  // 高拱多瓣冠层
  [-2.80,-1.00,10.90,2.10,2.10,1.60,cBright,.46],
  [-2.50,-3.10,11.10,2.20,2.10,1.60,cBright,.44],
  [-.40,-3.70,11.10,2.20,2.10,1.60,cMid,.41],
  [1.50,-2.50,10.90,2.00,2.00,1.60,cSoft,.37],
  [1.40,-.40,10.70,1.90,1.90,1.50,cMid,.35],
  [-.90,.30,10.80,2.00,1.80,1.60,cBright,.43],
  [-3.90,-1.60,10.70,1.70,1.80,1.40,cSun,.50],
  [-1.70,-4.80,10.80,1.80,1.70,1.40,cBright,.43],
  [.70,-4.60,10.70,1.70,1.70,1.40,cMid,.38],
  [2.50,-1.30,10.50,1.60,1.70,1.30,cSoft,.34],
  [-2.40,.80,10.60,1.70,1.60,1.40,cSun,.47],
  [.40,1.00,10.40,1.60,1.50,1.30,cMid,.38],
  // 树顶收尖簇（最高点 y=13.60）
  [-1.10,-1.90,11.80,2.30,2.20,1.15,cBright,.47],
  [-2.30,-1.50,12.10,1.50,1.50,1.05,cSun,.51],
  [-.70,-3.00,12.10,1.60,1.50,1.05,cBright,.46],
  [.60,-1.80,11.90,1.50,1.50,1.00,cMid,.41],
  [-1.30,-2.00,12.60,1.45,1.40,.72,cSun,.52],
  [-1.10,-1.80,13.05,.95,.92,.55,cSun,.53]
 ]
 for(const [x,z,y,w,d,h,c,t] of crown)B(x,z,y,w,d,h,c,1,t)

 // 5. 外圈成簇垂落柳条（24簇x3段=72块，高低交错参差垂落，西向延展、北向丰满、东<=5.17、南<=3.73）
 const outer=[
  [-6.60,-.75,9.75,4.18,1.22,1.16,cBright,cSun,.46,.53,.30,.05],
  [-6.25,.65,9.45,4.72,1.15,1.08,cBright,cSun,.47,.54,.28,-.08],
  [-5.35,1.85,9.35,4.05,1.16,1.06,cBright,cSun,.45,.52,.25,-.14],
  [-4.05,2.75,9.25,4.95,1.10,1.02,cMid,cBright,.42,.49,.18,-.20],
  [-2.40,3.22,9.30,4.25,1.12,1.00,cMid,cBright,.40,.48,.12,-.22],
  [-.65,3.25,9.45,5.15,1.14,.96,cMid,cSoft,.38,.45,.04,-.24],
  [1.10,3.18,9.20,4.35,1.10,.96,cSoft,cMid,.34,.41,-.06,-.22],
  [2.75,2.82,9.05,5.45,1.08,.96,cShade,cSoft,.30,.37,-.16,-.20],
  [4.05,1.80,9.00,4.48,1.04,1.02,cShade,cSoft,.28,.35,-.24,-.12],
  [4.64,.35,9.25,5.25,1.06,1.10,cShade,cMid,.26,.34,-.26,-.02],
  [4.60,-1.25,9.40,4.15,1.08,1.12,cShade,cMid,.27,.35,-.26,.08],
  [4.28,-2.90,9.55,5.10,1.10,1.12,cShade,cSoft,.28,.36,-.24,.16],
  [3.65,-4.45,9.65,4.30,1.14,1.12,cSoft,cMid,.30,.38,-.20,.22],
  [2.55,-5.85,9.75,5.05,1.18,1.14,cSoft,cMid,.32,.40,-.14,.26],
  [1.15,-6.95,9.85,4.12,1.22,1.16,cMid,cBright,.34,.42,-.06,.28],
  [-.45,-7.28,9.95,4.78,1.26,1.18,cMid,cBright,.36,.44,.02,.30],
  [-2.05,-7.12,9.90,4.04,1.24,1.16,cMid,cBright,.38,.46,.10,.30],
  [-3.60,-6.40,9.80,4.92,1.20,1.16,cBright,cSun,.40,.48,.18,.26],
  [-4.90,-5.25,9.85,4.20,1.20,1.16,cBright,cSun,.42,.50,.24,.22],
  [-5.95,-3.85,9.80,5.08,1.18,1.14,cBright,cSun,.44,.52,.28,.16],
  [-6.52,-2.35,9.70,4.08,1.22,1.16,cBright,cSun,.46,.53,.30,.10],
  // 西侧与北侧高垂二层披肩帘，强化层次感
  [-5.45,-.10,10.65,5.65,1.06,1.02,cSun,cSun,.48,.54,.20,.02],
  [-1.20,-6.05,10.75,5.55,1.12,1.06,cBright,cBright,.41,.48,.06,.20],
  [-4.25,-4.35,10.70,5.40,1.10,1.04,cBright,cSun,.45,.51,.16,.16]
 ]
 for(const p of outer)tress(...p)

 // 6. 内退阴影垂帘（12x2=24块）与外缘细长垂丝（10块），营造前后透空与柔细柳丝
 const inner=[
  [-4.95,-1.55,9.10,4.95,.92,.88,cShade,.32],
  [-4.45,.85,8.95,5.30,.88,.84,cShade,.33],
  [-3.20,2.05,8.85,5.15,.86,.82,cDeep,.29],
  [-1.10,2.25,8.90,5.65,.88,.82,cDeep,.27],
  [1.35,2.10,8.75,5.40,.86,.80,cDeep,.25],
  [3.15,.95,8.80,5.10,.86,.86,cDeep,.24],
  [3.45,-.85,8.95,4.85,.88,.88,cDeep,.24],
  [2.85,-3.10,9.15,5.20,.90,.88,cDeep,.25],
  [1.35,-5.05,9.30,4.75,.94,.90,cShade,.28],
  [-.75,-5.65,9.40,4.65,.96,.92,cShade,.30],
  [-2.85,-5.15,9.35,4.85,.94,.90,cShade,.31],
  [-4.45,-3.55,9.25,5.05,.92,.90,cShade,.32]
 ]
 for(const p of inner)veil(...p)

 const tips=[
  [-6.15,-1.55,4.42,.32,.32,4.35,cSun,.52],
  [-5.65,-.05,4.06,.30,.30,4.75,cSun,.53],
  [-5.45,1.25,4.55,.32,.30,4.30,cBright,.50],
  [-4.45,2.25,4.30,.30,.30,4.50,cBright,.48],
  [-3.15,2.95,4.62,.30,.28,4.20,cMid,.44],
  [-1.50,-6.95,4.38,.34,.32,4.65,cBright,.45],
  [.35,-6.85,4.52,.34,.32,4.55,cMid,.41],
  [-2.90,-6.45,4.26,.32,.32,4.70,cBright,.47],
  [-5.15,-4.45,4.48,.32,.32,4.55,cSun,.51],
  [4.35,-.45,4.68,.32,.32,4.25,cSoft,.33]
 ]
 for(const [x,z,y,w,d,h,c,t] of tips)B(x,z,y,w,d,h,c,1,t)
 // The long whips of the willow still hang from the old forks after the leaves fall.
 const willow=crownRoot(-.87,-1.4,5.61,.57)
 willow.start=willowStart
 willow.autumn=.803;willow.spring=.713
 for(const [x,z,hi,lo] of outer){
  let fork=limbs[0],best=Infinity
  for(let b of limbs){
   const d=(x-b[3])**2+(z-b[4])**2+(hi-b[5])**2
   if(d<best){best=d;fork=b}
  }
  const mx=x+.115*cos(z),mz=z+.163*sin(x),m=lerp(hi,lo,.597)
  winterBar(fork[3],fork[4],fork[5],x,z,hi,.085,0x68533c)
  winterBar(x,z,hi,mx,mz,m,.076,0x80623c)
  winterBar(mx,mz,m,x+.171,z-.131,lo,.051,0x86683d)
 }
 crownTips(willow)
}

// 王健法学院弧廊庭院百年老香樟单株：短粗白涂根基、起伏暗褐主干、三根不规则粗枝与侧枝、宽平伞盖分层叶冠
function lawCamphor(height,variant){
 const th=height||12
 const m=((variant|0)%3+3)%3
 const spread=Math.min(1,.88+Math.max(0,th-10.2)*.032)
 const forkY=3.64+Math.max(0,th-10.2)*.08
 const baseY=3.68+Math.max(0,th-10.2)*.10
 const spanY=Math.max(4.5,th-baseY)
 const yAt=ny=>baseY+ny*spanY

 // 三种不雷同的老香樟姿态：0 广展斜干、1 双叉平伞、2 虬枝错落
 const presets=[
  {
   whiteH:1.24,
   white:[
    [0,0,0,1.02,.98,.34,0xded9cc,.14],
    [.04,.02,.30,.92,.90,.74,0xede9de,-.08],
    [.08,.05,1.00,.86,.84,.26,0xe5e0d4,.09]
   ],
   trunk:[
    [.12,.08,.83,.81,-.12,0x584435],
    [.18,.13,.78,.76,.10,0x4f3d2f],
    [.23,.17,.74,.73,-.07,0x5c4737],
    [.22,.16,.82,.80,.16,0x4c3a2d]
   ],
   // 三根不规则粗枝：每枝分两段折伸，形成拱展与外探
   limbs:[
    [.34,.24,.04,1.95,1.15,.18,3.75,1.95,.34,.42,.30,0x544133,0x4c3a2d],
    [.10,.24,.10,-1.35,1.45,.24,-2.85,2.55,.42,.40,.28,0x4f3d30,0x47362a],
    [.18,.04,.16,-.35,-1.55,.28,-.85,-3.15,.48,.38,.27,0x574334,0x4b392c]
   ],
   // 八根侧枝从主枝拐点与中段斜伸，支撑外缘与深处冠层
   twigs:[
    [1.95,1.15,.18,3.25,-.55,.36,.22,0x4a382b],
    [1.95,1.15,.18,1.55,3.05,.38,.21,0x4e3c2e],
    [2.75,1.50,.25,2.05,1.25,.62,.19,0x463529],
    [-1.35,1.45,.24,-3.20,.25,.38,.22,0x4b392c],
    [-1.35,1.45,.24,-.75,.95,.66,.19,0x453428],
    [-.35,-1.55,.28,1.65,-2.65,.44,.21,0x4d3b2d],
    [-.35,-1.55,.28,-2.55,-2.05,.46,.20,0x49382b],
    [-.58,-2.28,.37,.15,-.85,.70,.18,0x453428]
   ],
   // 叶块 [x,z,ny,w,d,nh,col,k,v,a]：中心下方留空露枝，外阔平顶分层
   canopy:[
    [3.65,1.90,.01,2.55,2.25,.16,0xb2c8ac,1,.31,.22],
    [1.55,3.25,.04,2.40,2.10,.16,0xb9ceb2,1,.36,-.18],
    [-2.90,2.55,.03,2.45,2.15,.17,0x457038,2,0,.28],
    [-3.30,.20,.08,2.30,2.15,.16,0xb5cab0,1,.33,-.24],
    [3.25,-.75,.06,2.35,2.05,.17,0xbccfb5,1,.40,.16],
    [-.85,-3.20,.11,2.50,2.10,.16,0xb4c8ae,1,.29,-.14],
    [3.85,.55,.18,2.40,2.30,.19,0xc7d8be,1,.35,-.12],
    [2.95,2.85,.19,2.50,2.25,.20,0xd0e0c7,1,.42,.32],
    [.15,3.65,.22,2.65,2.20,.19,0xc3d5ba,1,.38,.08],
    [-2.10,3.20,.24,2.45,2.15,.18,0xcedec6,1,.44,-.26],
    [-3.75,1.45,.23,2.35,2.25,.20,0xc1d4b9,1,.31,.19],
    [-3.60,-1.25,.26,2.45,2.20,.19,0x4f7d3d,2,0,-.22],
    [-2.35,-2.95,.29,2.40,2.15,.19,0xcadac1,1,.46,.25],
    [.75,-3.50,.27,2.60,2.25,.20,0xc4d6bc,1,.34,-.15],
    [2.60,-2.45,.25,2.45,2.15,.19,0xd2e1c8,1,.48,.29],
    [1.85,.70,.28,2.20,2.05,.18,0x4a773a,2,0,-.30],
    [-1.55,.65,.31,2.15,1.95,.19,0xbfd1b6,1,.32,.21],
    [3.15,1.30,.41,2.55,2.35,.21,0xd8e5cd,1,.41,.14],
    [1.55,2.65,.44,2.60,2.25,.22,0xd3e2c9,1,.37,-.21],
    [-1.25,2.55,.46,2.55,2.20,.21,0xdbe7d0,1,.45,.17],
    [-2.95,.85,.45,2.50,2.30,.22,0xd0dfc6,1,.35,-.16],
    [-2.45,-1.65,.48,2.55,2.25,.21,0xd6e4cb,1,.43,.24],
    [.25,-2.75,.50,2.75,2.30,.22,0xdbe8d1,1,.39,-.11],
    [2.55,-1.25,.47,2.55,2.25,.21,0xcfdfc5,1,.33,.20],
    [.80,.65,.53,2.85,2.60,.22,0xd9e6ce,1,.44,-.09],
    [-1.10,-.55,.56,2.65,2.45,.21,0x5d8942,2,0,.27],
    [1.85,1.45,.61,2.45,2.20,.19,0xe1ebd5,1,.49,-.23],
    [-1.55,1.25,.68,2.55,2.25,.18,0xe0ead4,1,.40,.15],
    [1.50,-1.15,.70,2.50,2.20,.18,0xe4eed7,1,.47,-.18],
    [-.85,-1.45,.72,2.45,2.15,.17,0xdce7d1,1,.36,.21],
    [.55,1.05,.75,2.70,2.35,.17,0xe6f0d9,1,.45,-.12],
    [-.65,.20,.81,2.60,2.30,.15,0xe8f1db,1,.42,.18],
    [.45,-.15,.86,2.35,2.10,.14,0xebf3df,1,.48,-.10]
   ]
  },
  {
   whiteH:1.34,
   white:[
    [0,0,0,1.04,1.00,.36,0xe2ddd0,-.20],
    [-.04,.02,.32,.94,.91,.78,0xf0ece1,.11],
    [-.08,.03,1.06,.88,.85,.30,0xe6e1d5,-.09]
   ],
   trunk:[
    [-.13,.01,.84,.82,.14,0x554233],
    [-.11,-.04,.79,.77,-.10,0x4e3c2e],
    [-.04,-.07,.75,.74,.08,0x5b4636],
    [.02,-.06,.83,.81,-.15,0x4a392c]
   ],
   limbs:[
    [.14,-.12,.03,1.85,-.85,.19,3.65,-1.55,.35,.43,.30,0x534032,0x4b392c],
    [-.10,0,.09,-1.80,.65,.21,-3.55,1.30,.39,.41,.29,0x4e3c2f,0x463529],
    [.04,.06,.15,.65,1.65,.26,1.25,3.10,.45,.39,.27,0x584435,0x4c3a2d]
   ],
   twigs:[
    [1.85,-.85,.19,3.20,1.05,.36,.22,0x4b392c],
    [1.85,-.85,.19,.85,-2.95,.41,.21,0x4e3c2e],
    [2.65,-1.15,.26,1.75,-.55,.65,.19,0x463529],
    [-1.80,.65,.21,-2.25,-1.95,.40,.22,0x4a382b],
    [-1.80,.65,.21,-1.55,2.75,.38,.20,0x4d3b2d],
    [-2.55,.92,.29,-1.45,.35,.67,.19,0x453428],
    [.65,1.65,.26,2.35,2.55,.43,.20,0x4c3a2d],
    [.92,2.32,.35,-.15,-.65,.68,.18,0x453428]
   ],
   canopy:[
    [3.60,-1.50,.02,2.50,2.20,.16,0xb4c9ae,1,.35,-.19],
    [-3.55,1.35,.01,2.45,2.20,.17,0xb1c7ab,1,.39,.23],
    [3.15,1.15,.05,2.35,2.10,.16,0x467139,2,0,.15],
    [-1.60,2.95,.07,2.40,2.10,.16,0xbacfb3,1,.44,-.22],
    [1.25,3.20,.10,2.45,2.15,.16,0xb7ccb1,1,.38,.12],
    [.85,-3.10,.09,2.40,2.10,.17,0xb5cab0,1,.33,-.16],
    [-2.35,-2.15,.12,2.35,2.10,.16,0xbdcfb6,1,.47,.27],
    [3.80,-.15,.19,2.45,2.30,.19,0xc9dac0,1,.41,.14],
    [2.65,-2.65,.21,2.45,2.20,.19,0xd1e0c7,1,.49,-.24],
    [-.65,-3.55,.24,2.60,2.20,.19,0xc5d6bc,1,.36,.10],
    [-3.15,-1.55,.23,2.45,2.20,.20,0xcedec5,1,.45,-.18],
    [-3.85,.15,.22,2.35,2.25,.20,0xc3d5ba,1,.34,.21],
    [-2.85,2.45,.25,2.45,2.20,.19,0x517f3e,2,0,-.26],
    [-.25,3.55,.26,2.55,2.25,.19,0xcbdcc2,1,.43,.16],
    [2.50,2.55,.24,2.45,2.20,.19,0xd3e2c9,1,.52,-.21],
    [1.65,-.65,.30,2.15,1.95,.18,0x487439,2,0,.29],
    [-1.55,.45,.32,2.10,1.95,.18,0xc1d3b8,1,.37,-.15],
    [3.15,-1.05,.40,2.55,2.35,.21,0xd8e5cd,1,.46,-.12],
    [2.40,1.45,.43,2.50,2.25,.21,0xd4e2ca,1,.42,.20],
    [.55,2.85,.45,2.60,2.25,.20,0xdbe7d0,1,.50,-.17],
    [-1.95,2.25,.47,2.55,2.20,.21,0xd1e0c7,1,.39,.23],
    [-3.15,.55,.44,2.50,2.30,.21,0xd7e4cc,1,.48,-.14],
    [-2.25,-1.75,.48,2.55,2.20,.21,0x5e8a43,2,0,.19],
    [.35,-2.85,.49,2.65,2.25,.21,0xd5e3cb,1,.40,-.11],
    [1.95,-1.95,.51,2.45,2.20,.20,0xdde8d2,1,.53,.25],
    [-.85,.35,.55,2.75,2.55,.21,0xdbe7d0,1,.44,-.10],
    [1.35,-.25,.57,2.70,2.45,.20,0xdfe9d3,1,.51,.16],
    [-2.05,.95,.65,2.45,2.20,.18,0xe1ebd5,1,.43,-.20],
    [2.15,-.75,.67,2.50,2.20,.18,0xe5eed8,1,.54,.14],
    [-1.25,-1.25,.70,2.50,2.20,.17,0x638e45,2,0,-.22],
    [.85,1.45,.72,2.60,2.30,.17,0xe2ecd6,1,.47,.12],
    [1.55,-.35,.78,2.55,2.25,.16,0xe7f0da,1,.55,-.15],
    [-1.25,.45,.80,2.55,2.30,.15,0xe5eed8,1,.45,.18],
    [.95,-.25,.83,2.35,2.10,.14,0xeaf2de,1,.52,-.09],
    [-.55,.15,.87,2.45,2.15,.13,0xecf4e0,1,.49,.11]
   ]
  },
  {
   whiteH:1.14,
   white:[
    [0,0,0,1.00,.98,.32,0xdbd6c9,.26],
    [-.03,-.04,.28,.91,.89,.66,0xeae6db,-.14],
    [-.07,-.08,.90,.85,.83,.26,0xe2ddd1,.12]
   ],
   trunk:[
    [-.13,-.11,.82,.80,-.15,0x574334],
    [-.21,-.10,.77,.75,.11,0x4d3c2e],
    [-.25,-.04,.73,.72,-.09,0x5a4636],
    [-.20,.02,.81,.79,.18,0x4b392c]
   ],
   limbs:[
    [-.30,.12,.02,-1.75,1.35,.16,-3.45,2.25,.31,.43,.30,0x523f31,0x49382b],
    [-.08,-.06,.08,1.55,-.95,.23,3.40,-1.85,.42,.41,.28,0x564334,0x4c3a2d],
    [-.28,-.08,.16,-1.45,-1.45,.30,-2.55,-2.85,.51,.39,.27,0x4e3c2f,0x463529]
   ],
   twigs:[
    [-1.75,1.35,.16,.45,2.95,.34,.22,0x4a382b],
    [-1.75,1.35,.16,-3.35,-.35,.37,.21,0x4e3c2e],
    [-2.50,1.75,.23,-1.40,1.15,.59,.19,0x453428],
    [1.55,-.95,.23,3.25,.85,.40,.22,0x4d3b2d],
    [1.55,-.95,.23,.85,-3.05,.46,.21,0x49382b],
    [2.40,-1.35,.32,1.35,-.45,.68,.19,0x463529],
    [-1.45,-1.45,.30,-.65,-.85,.71,.19,0x453428],
    [-1.95,-2.10,.40,-3.05,-1.55,.55,.18,0x4a382b]
   ],
   canopy:[
    [-3.45,2.25,.00,2.50,2.20,.16,0xb0c6aa,1,.30,.20],
    [.55,3.15,.03,2.45,2.15,.16,0xb7ccb1,1,.34,-.16],
    [-3.50,-.35,.06,2.35,2.15,.17,0x436e36,2,0,-.23],
    [3.35,.95,.08,2.40,2.15,.16,0xb9ceb2,1,.41,.17],
    [3.40,-1.90,.11,2.45,2.15,.17,0xb5cab0,1,.36,-.20],
    [.90,-3.20,.14,2.45,2.15,.16,0xbccfb5,1,.45,.13],
    [-2.55,3.10,.17,2.45,2.20,.19,0xc5d6bc,1,.33,-.18],
    [-3.75,1.05,.19,2.40,2.25,.19,0xcedec5,1,.38,.22],
    [-1.15,3.55,.21,2.55,2.20,.19,0xc2d4b9,1,.29,.10],
    [2.20,2.45,.23,2.45,2.15,.19,0xcbdcc2,1,.43,-.25],
    [3.70,-.55,.25,2.40,2.25,.20,0xd1e0c7,1,.47,.15],
    [2.35,-2.95,.28,2.50,2.20,.19,0x4e7c3c,2,0,-.19],
    [-.95,-3.55,.30,2.55,2.25,.20,0xc7d8be,1,.35,.14],
    [-2.85,-2.75,.31,2.45,2.20,.19,0xcfdfc5,1,.42,-.22],
    [-3.45,-1.55,.29,2.40,2.20,.20,0xc3d5ba,1,.31,.24],
    [-1.55,1.25,.28,2.20,2.00,.18,0x477438,2,0,-.28],
    [1.45,-.80,.33,2.15,2.00,.19,0xc0d2b7,1,.37,.19],
    [-2.85,1.55,.39,2.55,2.30,.21,0xd5e3cb,1,.39,-.15],
    [-.65,2.55,.42,2.60,2.25,.21,0xd9e6ce,1,.46,.18],
    [2.45,1.25,.45,2.55,2.25,.21,0xd2e1c8,1,.40,-.21],
    [2.95,-1.35,.47,2.55,2.30,.21,0xdce8d1,1,.50,.13],
    [.65,-2.65,.50,2.65,2.30,.22,0xd6e4cb,1,.44,-.14],
    [-2.15,-2.25,.52,2.60,2.25,.22,0xdbe7d0,1,.48,.21],
    [-2.75,-.45,.49,2.50,2.25,.21,0xd0dfc6,1,.36,-.17],
    [.85,.35,.55,2.75,2.50,.22,0xdbe7d0,1,.45,.12],
    [-1.15,-.65,.58,2.70,2.50,.21,0x5f8b43,2,0,-.24],
    [-1.75,1.05,.63,2.50,2.25,.19,0xe0ead4,1,.42,.16],
    [1.85,-.95,.68,2.55,2.25,.19,0xe4eed7,1,.53,-.18],
    [-1.45,-1.45,.71,2.55,2.25,.18,0xe1ebd5,1,.47,.20],
    [.45,1.15,.74,2.55,2.25,.17,0xe5eed8,1,.49,-.13],
    [-.65,-.45,.79,2.70,2.40,.17,0xe7f0da,1,.51,.15],
    [.55,-.55,.85,2.45,2.20,.15,0xebf3df,1,.56,-.11]
   ]
  }
 ]

 const cfg=presets[m]

 // 1. 根部短粗白涂层（普通材质 k=0，底部半径 ≤ 0.79）
 for(let i=0;i<cfg.white.length;i++){
  const [x,z,y,w,d,h,col,a]=cfg.white[i]
  B(x,z,y,w,d,h,col,0,0,a)
 }

 // 2. 起伏暗褐主干（四段微错位叠升至分叉节，k=0）
 const trunkBot=cfg.whiteH-.02,trunkTop=forkY+.30
 const segH=(trunkTop-trunkBot)/cfg.trunk.length
 for(let i=0;i<cfg.trunk.length;i++){
  const [x,z,w,d,a,col]=cfg.trunk[i]
  B(x,z,trunkBot+i*segH-.02,w,d,segH+.05,col,0,0,a)
 }

 // 3. 三根不规则粗枝（两段折伸，树荫净高 > 3.38）
 for(let i=0;i<cfg.limbs.length;i++){
  const [sx,sz,sy,mx,mz,mny,ex,ez,eny,g1,g2,c1,c2]=cfg.limbs[i]
  const my=yAt(mny),ey=yAt(eny)
  overheadBar(sx,sz,forkY+sy,mx*spread,mz*spread,my,g1,c1)
  overheadBar(mx*spread,mz*spread,my,ex*spread,ez*spread,ey,g2,c2)
 }

 // 4. 小侧枝斜伸入冠，冠底深处枝条隐现
 for(let i=0;i<cfg.twigs.length;i++){
  const [sx,sz,sny,ex,ez,eny,g,col]=cfg.twigs[i]
  overheadBar(sx*spread,sz*spread,yAt(sny),ex*spread,ez*spread,yAt(eny),g,col)
 }

 // 5. 宽平伞盖分层叶簇。老香樟冬天也保留绿叶。
 for(let i=0;i<cfg.canopy.length;i++){
  const [x,z,ny,w,d,nh,col,k,v,a]=cfg.canopy[i]
  B(x*spread,z*spread,yAt(ny),w*spread,d*spread,nh*spanY,k===1?tint(0x59843e,.828+.367*ny):col,pine,v,a)
 }
}

// Trailing Virginia creeper, in local facade coordinates. Each clump ends at
// a different height, with a few woody stems kept for the bare winter wall.
function trailingIvy(w,y,salt,fall){
 let n=ceil(w/.434),dx=w/n
 for(let i=0;i<n;i++){
  let x=(i+.5)*dx-w*.5+tangent(i)*.069,q=(i*7+salt*5)%13/13
  let h=y+.181*cos(.86*i+salt),z=.074+.051*q
  B(x,z,h-.096,.713+q*.365,.546,.444,0x406929,38,2+q)
  B(x,z+.171,h+.14,.55+q*.122,.281,.252,0x688433,38,2+q)
  if((i+salt)%5===2)continue
  let length=.106+q*q*fall,m=ceil(length/.271)
  if(length>.55)overheadBar(x,.078,h,x+.223*tangent(i),.111,h-length*.876,.037,0x6c492d)
  for(let j=0;j<m;j++){
   let v=(j+.461)/m
   B(x+.14*tangent(j+i+4),z+.146+.056*sin(j*2.4),h-.166-v*length,.166+.348*(1-v),.301-v*.104,.351,tint(0x537635,.916+.178*cos(i*2-j)),38,2+(q+.458*v)%1)
  }
 }
 function tangent(t){return sin(t*2.416+salt)}
}
