const {test} = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {compileFunction} = require('node:vm')
const T = require('three')
const src = name => readFileSync(require.resolve('../src/'+name+'.js'),'utf8')
const tcz=src('tcz'),ground=src('tcz-ground'),walk=src('walk-world'),engine=src('engine')
function part(source,name){
 const at=source.indexOf('function '+name+'(')
 assert.ok(at>=0,name)
 const end=source.indexOf('\n}',at)
 assert.ok(end>at,name)
 return source.slice(at,end+2)
}

// Run the production cross sections and shoreline lookup with just a small
// capture of the generated geometry. No GPU, DOM or headless browser needed.
const setup=compileFunction(`
 const {min,max,round,floor,sin,cos,ceil,abs,sqrt,hypot,atan2}=Math
 const lerp=(a,b,f)=>a+(b-a)*f,clamp=(v,a,b)=>min(b,max(v,a)),ease=t=>t*t*(3-2*t)
 const V=(...a)=>new T.Vector3(...a),duo=[-1,1],stone=12
 const current={moatPiers:[],crossings:[]},lamps=[],quads=[],rivers=[],waters=[]
 const uni={railLights:{value:duo.concat(duo).map(()=>V())},riverPoles:{value:[V(),V()]},rippleTile:{},moatBanksMap:{}}
 ${tcz.slice(tcz.indexOf('const moatWest='),tcz.indexOf('const moatRoad='))}
 ${part(tcz,'shoreX')}
 ${part(tcz,'moatPavilion')}
 ${part(tcz,'northPontoon')}
 ${part(ground,'southArch')}
 ${part(walk,'inLoop')}
 ${part(walk,'inWater')}
 ${part(engine,'makeMoatBanksMap')}
 let X=0,Z=0,A=0
 function dot(u,v){return [X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]}
 function at(x,z,a,fn){
   const old=[X,Z,A]
   ;[X,Z]=dot(x,z);A+=a
   fn()
   ;[X,Z,A]=old
 }
 function landQuad(...args){quads.push(args)}
 function B(x,z,y,w,d,h){
   if(!(w>0&&h>0&&d>0&&Number.isFinite(x+z+y+w+h+d)))throw Error('Invalid fixture at '+[x,z,y,w,d,h])
 }
 function overheadBar(){}
 function stroke(){}
 current.moatOutline=moatWest.concat([...moatEast].reverse())
 southArch()
 northPontoon()
 return {current,quads,lamps,inWater,moatWest,moatEast,shoreX,uni,makeMoatBanksMap}
`,['T'])

test('the deck sampler, fascia and light on the arch use the same stations',()=>{
 const {current,quads,lamps}=setup(T)
 const {ps,deck}=current.quayDecks[0]
 assert.equal(ps.length,deck.length)
 assert.ok(ps.length>12)
 for(const [i,[x,z]]of ps.entries()){
  assert.ok(i===0||x>ps[i-1][0])
  assert.ok(quads.some(q=>q[4][1]>0&&q.slice(0,4).some(p=>
    p[0]===x&&p[1]===deck[i]&&Math.abs(p[2]-z)>4)))
 }
 assert.ok(deck[0]<.15&&deck.at(-1)<.15)
 assert.ok(Math.max(...deck)>5)
 assert.ok(lamps.some(l=>l.slice(0,3).every((v,i)=>v===current.archLight[i])))
})

test('pontoon and gangway are walkable but the inlet beside them remains water',()=>{
 const {inWater,moatWest,moatEast,shoreX}=setup(T)
 assert.ok(!inWater(183.8,22.3)&&!inWater(187.6,33.74))
 assert.ok(inWater(187.6,22.3)&&inWater(181.2,33.74))
 for(let z=-681;z<250;z+=.77){
  const a=shoreX(moatWest,z),b=shoreX(moatEast,z)
  assert.ok(a+26<b&&inWater((a+b)/2,z))
  assert.ok(!inWater(a-.4,z)&&!inWater(b+.4,z))
 }
})

test('GPU bank map preserves the side, station and height of each nearby light',()=>{
 const {current,makeMoatBanksMap,uni}=setup(T)
 current.farLights=[current.archLight,[144.084,13.643,192.5]]
 current.quayLights=[[149.22,.544,164.72,-1],[189.338,.562,32.13,1]]
 makeMoatBanksMap()
 const {data,width,height}=uni.moatBanksMap.value.image
 assert.equal(height,2)
 for(const [x,y,z,s]of current.quayLights){
  const i=Math.floor((z+688)/944*width),lane=s<0?0:1
  const station=(i+.5)*944/width-688+(data[i*4+2+lane]-128)/15
  const k=(width+i)*4+lane*2
  assert.ok(Math.abs(station-z)<=1/30)
  assert.ok(Math.abs((s<0?122+data[k]/5:164+data[k]/3)-x)<.17)
  assert.ok(Math.abs(data[k+1]/139-y)<=1/278)
  assert.equal(data[i*4+3-lane],0)
 }
 assert.deepEqual(uni.riverPoles.value[0].toArray(),current.archLight)
 const tile=uni.rippleTile.value
 makeMoatBanksMap()
 assert.equal(uni.rippleTile.value,tile)
 assert.equal(tile.generateMipmaps,true)
})

test('bridge views start on the requested side, preserving daylight entry and manual changes',()=>{
 const start=compileFunction(`
  const by={bridge:{entry:[164,82.09]}},uni={night:{value:night}},location={search}
  const clamp=(v,a,b)=>Math.min(Math.max(a,v),b)
  function bridgeLevel(x,z,y){return x===undefined||z===undefined||y!==null?-1:9.7}
  ${part(walk,'streetStart')}
  return streetStart('bridge')
 `,['search','night','W','D','readingLink','URLSearchParams'])
 const place=(view,night=1,w=1440,h=900,shared=true)=>start('?view='+view,night,w,h,shared,URLSearchParams)
 for(const view of ['north','south','rail']){
  const a=place(view),b=place(view,1,396,838)
  assert.equal(a.y,9.7)
  assert.equal(a.x,b.x)
  assert.equal(a.z,b.z)
  assert.ok(view==='north'?Math.cos(a.yaw)>.96:Math.cos(a.yaw)<-.96)
  assert.ok(view==='north'?a.z<79:view==='south'?a.z>84:a.z>79&&a.z<82)
 }
 assert.deepEqual(place('invalid'),place('north'))
 assert.deepEqual(place('south',1,1440,900,false),place('north'))
 assert.ok(place('',0).yaw<0)
})

test('the view beyond the two crossings leaves walkable land and the map untouched',()=>{
 const paper=src('paper')
 const outline=JSON.parse(tcz.match(/\bisland\((\[\[.*?\]\])\)/)[1])
 const run=compileFunction(`
  const {min,max,round,floor,ceil,sin,cos,hypot,atan2}=Math
  const clamp=(v,a,b)=>min(b,max(v,a))
  const stone=12,site=0,current={border:outline,cx:0,cz:0,texSize:2050},world=new T.Scene()
  const rgb=c=>[(c>>16)/255,(c>>8&255)/255,(c&255)/255],lerp=(a,b,t)=>a+(b-a)*t
  const mainMat=new T.MeshBasicMaterial(),terrainMat=mainMat
  ${tcz.slice(tcz.indexOf('const moatWest='),tcz.indexOf('const moatRoad='))}
  ${part(tcz,'shoreX')}
  ${part(paper,'face')}
  ${part(src('landforms'),'terrainBuffers')}
  ${paper.slice(paper.indexOf('let X=0'),paper.indexOf('function stroke('))}
  ${part(ground,'riverBeyond')}
  ${part(walk,'inLoop')}
  B(0,0,0,1,1,1,0)
  const before=boxes.slice()
  riverBeyond()
  return {world,mesh:current.quayBackdrop,boxes,before,inLoop}
 `,['T','outline'])
 const {world,mesh,boxes,before,inLoop}=run(T,outline)
 assert.deepEqual(boxes,before)
 assert.ok(mesh.isInstancedMesh&&!mesh.visible&&mesh.parent===world)
 assert.ok(mesh.count>0&&mesh.count<4000)
 const mat=new T.Matrix4()
 const conflicts=[]
 for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,mat)
  assert.ok(mat.elements.every(Number.isFinite)&&mat.determinant()>0)
  for(const a of [-.5,0,.5])for(const b of [-.5,0,.5]){
   const {x,z}=new T.Vector3(a,0,b).applyMatrix4(mat)
   if(inLoop(outline,x,z))conflicts.push([i,x,z])
  }
 }
 assert.equal(conflicts.length,0,JSON.stringify(conflicts.slice(0,3)))
 const stream=mesh.children[0].geometry,idx=stream.index
 const {position:p,tone,normal}=stream.attributes
 const banks=new Map()
 for(let i=0;i<idx.count;i+=3){
  const [a,b,c]=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(p,idx.getX(i+j)))
  const cross=new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a))
  const n=new T.Vector3().fromBufferAttribute(normal,idx.getX(i))
  assert.ok(cross.dot(n)>0,'inverted or empty face '+i/3)
 }
 for(let i=0;i<p.count;i++){
  if(tone.getW(i)!==7)continue
  const k=p.getZ(i)>0?'south':'north'
  const bounds=banks.get(k)||new T.Box3()
  bounds.expandByPoint(new T.Vector3().fromBufferAttribute(p,i))
  banks.set(k,bounds)
 }
 const south=banks.get('south'),north=banks.get('north')
 assert.ok(south.min.z<247&&south.max.z>310&&south.min.x<129&&south.max.x>169)
 assert.ok(north.min.z< -741&&north.max.z===-686&&north.min.x<148&&north.max.x>216)
 stream.dispose()
 mesh.geometry.dispose()
 mesh.material.dispose()
 mesh.dispose()
})
