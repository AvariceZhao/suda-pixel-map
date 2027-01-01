const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { compileFunction } = require('node:vm')
const three = require('three')

// The app bundles plain scripts in one scope. Supply only the data and maths
// used by the terrain pass, with a fresh scope and vertex buffer for each test.
const source = readFileSync(require.resolve('../src/landforms.js'), 'utf8')
const load = compileFunction(`
  const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin,sqrt}=Math
  const lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t), DEBUG=false
  const duo=[-1,1], clamp=(x,lo,hi)=>min(hi,max(lo,x))
  const boxes=[], facets={p:[],i:[],uv:[],code:[],c:[],n:[]}
  const ground={width:current.texSize}, pen={getImageData:()=>({data})}
  ${source}
  return {facets, gradeField, terrainSkin, groundKeep, landLevel, registerLand, landHeight, formRoadEdges, groundInk}
`, ['T', 'site', 'mobile', 'current', 'roads', 'data'])

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `expected ${expected}, got ${actual}`)
}

test('walk heights follow both cell diagonals on a scaled grid', () => {
  const { landLevel } = load(three, 1, false, {})
  const g = {N:2, p:3, s:2, ox:-3, oz:5, h:[0,0,0, 0,1,0, 0,0,0]}
  near(landLevel(g, -2.5, 6), .25)
  near(landLevel(g, -2, 5.5), .25)
  near(landLevel(g, -.5, 6), .5)
  near(landLevel(g, .5, 6), .25)
  near(landLevel(g, -1, 7), 1)
  near(landLevel(g, -4, 7), 0)
  near(landLevel(g, -1, 10), 0)
})

test('only walkable triangles contribute, including across spatial bins', () => {
  const land = {N:2, p:3, s:5, ox:-4, oz:8, h:Array(9).fill(.1), top:new Map()}
  const { facets, registerLand, landHeight } = load(three, 1, false, {land})
  function patch(a, b, c, upsideDown=false) {
    const first = facets.p.length / 3
    facets.p.push(-3,a,10, -3,b,18, 5,c,10)
    facets.i.push(first, first+(upsideDown ? 2 : 1), first+(upsideDown ? 1 : 2))
  }
  patch(1.4, 1.4, 1.4) // building emitted before the terrain pass
  patch(.3, .7, 1.1)
  patch(.6, .6, .6)
  patch(1.5, 1.5, 1.5, true)
  patch(3, 3, 3) // overhead
  registerLand(3, land)
  near(landHeight(-2, 11), .6)
  near(landHeight(1, 12), .8)
  near(landHeight(1, 14), .9) // on the diagonal edge
  near(landHeight(2, 14), .1) // in the bounding box, outside the triangle
})

// A concave island with a diagonal coast and an integral edge exercises both
// the adaptive interior and clipped rim, including cuts through grid points.
const topRing = [[-29.25,64.375], [26.5,62.5], [26.5,96.25],
                 [15.25,96.25], [15.25,116.125], [-28,116.125], [-28,80]]
const area = topRing.reduce((sum, [x,z], i) => {
  const [a,b] = topRing[(i+1)%topRing.length]
  return sum + (x*b-z*a)/2
}, 0)

function island(site, mobile, roadWidth=8, {ramp,beds}={}) {
  const size = site === 0 ? 1024 : 512
  const current = {cx:0, cz:90, texSize:size, topRing, beds, keptLand:[],
    courts:[[-14,74,0,3,2]], footings:[[9,107,4,4]], aprons:[[0,90,1,0,roadWidth/2]]}
  const data = new Uint8ClampedArray(size*size*4)
  for (let z=60; z<=120; z++) for (let x=-32; x<=32; x++) {
    const asphalt = Math.abs(z-90)<=roadWidth/2
    const water = Math.abs(x-14)<=3 && Math.abs(z-74)<=3
    const color = asphalt ? [122,122,122] : water ? [45,143,185] : [98,152,62]
    data.set(color, 4*(x+size/2+(z-90+size/2)*size))
  }
  const roads = [{type:1, w:roadWidth, ps:[[-23,90],[23,90]]}]
  if (ramp) roads.push(ramp)
  const api = load(three, site, mobile, current, roads, data)
  api.groundKeep(-14, 106, 12, 3, Math.PI/4)
  const g = api.gradeField({})
  api.terrainSkin(g)
  g.top = new Map()
  current.land = g
  return {...api, g}
}

test('kerbs meet the grade at both ends of a zebra crossing', () => {
  const {g, facets, formRoadEdges, registerLand, landHeight} = island(1, false, 4)
  const first = facets.i.length
  formRoadEdges(g)
  registerLand(first, g)
  for (const z of [90-2.2, 90+2.2]) {
    assert.ok(landHeight(-10,z) > .12 && landHeight(10,z) > .12, 'raised kerbs')
    assert.ok(landHeight(0,z) < .04, 'flush crossing')
  }
})

const campuses = ['tcz','dsh','ych','wl']
for (const [site, campus] of campuses.entries()) for (const mobile of [false, true]) {
  test(`${campus} — preserve grade, locked heights and clipped mesh (${mobile ? 'mobile' : 'desktop'})`, () => {
    const {g, facets, landLevel} = island(site, mobile)
    const at = (x,z) => landLevel(g,x,z)
    // Court, foundation, water and a rotated hand-modelled reserve.
    for (const [x,z] of [[-14,74],[9,107],[14,74],[-11,103]]) {
      assert.ok(g.lock[g.cell(x,z)], `missing height lock at ${x},${z}`)
      near(at(x,z), 0)
    }
    near(at(21,105), 0) // outside the concave shore
    assert.ok(at(-11,109) > 0, 'grass outside the rotated reserve should rise')
    assert.ok(at(0,74) > .1, 'the lawn should have relief')
    assert.ok(at(0,90) > Math.max(at(0,87), at(0,93)) + .02, 'road should drain to both sides')
    g.lock.forEach((locked, i) => { if (locked) near(g.h[i],0) })

    const {p,i,n} = facets
    assert.ok(g.stats.rim > 0 && g.stats.rim*3 < i.length)
    assert.equal(n.length, p.length)
    assert.ok(n.some((v,k) => k%3 !== 1 && Math.abs(v) > .01), 'slope normals should tilt')
    for (let k=0; k<n.length; k+=3) {
      assert.ok(n[k+1] > 0)
      near(Math.hypot(n[k], n[k+1], n[k+2]), 1)
    }
    let projected = 0
    const edges = new Map()
    for (let k=0; k<i.length; k+=3) {
      const a=3*i[k], b=3*i[k+1], c=3*i[k+2]
      const twice = (p[b+2]-p[a+2])*(p[c]-p[a]) - (p[b]-p[a])*(p[c+2]-p[a+2])
      assert.ok(twice > 0, `degenerate or reversed face ${k/3}`)
      projected += twice/2
      const centroid = axis => (p[a+axis]+p[b+axis]+p[c+axis])/3
      near(at(centroid(0),centroid(2)), centroid(1))
      // Every edge away from the flat, clipped shoreline is shared by two
      // faces. A T-junction can preserve total area while opening a crack.
      for (const [u,v] of [[a,b],[b,c],[c,a]]) {
        if (!p[u+1] && !p[v+1]) continue
        const key = Math.min(u,v)*p.length + Math.max(u,v)
        edges.set(key, (edges.get(key)||0)+1)
      }
    }
    for (const count of edges.values()) assert.equal(count, 2, 'unpaired interior edge')
    near(projected, area)
  })
}

test('sloped, curved approaches reserve the entire deck even on a diagonal', () => {
  const path = [[-12,82],[-6,75],[2,72],[9,78]]
  const deck = [2.93,.47,.18,.14]
  for (const mobile of [false,true]) for (const reverse of [false,true]) {
    const order = a => reverse ? [...a].reverse() : a
    const ramp = {ps:order(path), w:4.6, deck:order(deck)}
    const {g,landLevel} = island(0, mobile, 8, {ramp})
    for (let j=1; j<path.length; j++) {
      const [x,z]=path[j-1], [u,v]=path[j], len=Math.hypot(u-x,v-z)
      for (let n=0; n<=32; n++) {
        const t=n/32, level=(1-t)*deck[j-1]+t*deck[j]
        for (const side of [-2.28,-1.16,0,1.16,2.28]) {
          const height=landLevel(g, x+(u-x)*t+side*(v-z)/len, z+(v-z)*t-side*(u-x)/len)
          assert.ok(height < level, 'a painted edge of the ramp is buried')
          if (level<=1.5) near(height,0)
        }
      }
    }
    // A bridge high above the ground must not flatten the meadow beneath it.
    const raised = island(0, mobile, 8, {ramp:{...ramp,deck:[7,7,7,7]}})
    assert.ok(raised.landLevel(raised.g,0,74)>.1)
  }
})

test('the terrain ends at each inner bank without a lid over the water', () => {
  const beds = [
    [[1.77,68.7],[6,69.1],[7,81],[4,81.3]],
    [[-11,99],[-10,103],[-6,102],[-6,98]]
  ]
  const size = poly => Math.abs(poly.reduce((sum,[x,z],i) => {
    const [u,v] = poly[(i+1)%poly.length]
    return sum+(x*v-u*z)/2
  },0))
  for (const mobile of [false,true]) {
    const {facets:{p,i}}=island(0,mobile,8,{beds})
    let projected=0
    for (let j=0;j<i.length;j+=3) {
      const a=3*i[j],b=3*i[j+1],c=3*i[j+2]
      const twice=(p[b+2]-p[a+2])*(p[c]-p[a])-(p[b]-p[a])*(p[c+2]-p[a+2])
      assert.ok(twice>0, 'reversed or degenerate face beside water')
      projected+=twice/2
      const x=(p[a]+p[b]+p[c])/3,z=(p[a+2]+p[b+2]+p[c+2])/3
      for (const bed of beds) {
        const sides = bed.map(([u,v],k) => {
          const [m,n]=bed[(k+1)%bed.length]
          return Math.sign((m-u)*(z-v)-(n-v)*(x-u))
        })
        assert.ok(sides.some(a=>a<0)&&sides.some(a=>a>0), 'terrain covers the channel')
      }
    }
    near(projected, area-size(beds[0])-size(beds[1]))
  }
})

// A road stencil crosses grid diagonals, then runs up onto a raised apron.
// Checking the triangle interiors catches a floating seam even when its
// outer vertices happen to be at the correct height.
test('road paint follows the crown and the exact edge of a raised court', () => {
  const land = {
    N: 3, p: 4, s: 1, ox: 0, oz: 0, inside: [true], cell: () => 0,
    h: [0, .08, 0, 0, 0, .1, .04, 0, 0, .02, .1, 0, .06, .08, 0, 0],
    top: new Map(), paint: new Map()
  }
  const { facets: f, registerLand, groundInk, landLevel } = load(three, 0, false, {land})
  f.p.push(1.45, .23, .16, 1.45, .23, 2.84, 2.9, .23, .16, 2.9, .23, 2.84)
  for(let j=0;j<4;j++)f.c.push(.5,.5,.5,124)
  f.i.push(0,0,0, 0,1,2, 1,3,2)
  registerLand(3, land, 3)
  const first = f.i.length
  groundInk(land, 1.5, 1.5, 2.2, .62, -.31, 1.1, 0xf3df87, .023)
  let area=0
  for(let i=first;i<f.i.length;i+=3){
    const [a,b,c]=f.i.slice(i,i+3).map(n=>n*3)
    const x=(f.p[a]+f.p[b]+f.p[c])/3, z=(f.p[a+2]+f.p[b+2]+f.p[c+2])/3
    const y=(f.p[a+1]+f.p[b+1]+f.p[c+1])/3
    near(y, .023+(x>1.45 ? .23 : landLevel(land,x,z)))
    const winding=(f.p[b+2]-f.p[a+2])*(f.p[c]-f.p[a])-(f.p[b]-f.p[a])*(f.p[c+2]-f.p[a+2])
    assert.ok(winding>0)
    area+=winding*.5
  }
  near(area, 2.2*1.1+.31*.62)
})
