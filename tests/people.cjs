const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { compileFunction } = require('node:vm')
const T = require('three')
const source = readFileSync(require.resolve('../src/life.js'), 'utf8')

// Use the same flat block format and instance matrices as the renderer.
// A non-empty prefix tests that joints belong to one pedestrian only.
const make = compileFunction(`
 const {sin,cos,max,sqrt}=Math,duo=[-1,1],ivory=0xfff4d9,mat4=new T.Matrix4()
 let boxes=Array(22).fill(0),skyType=0
 const pick=a=>a[variant%a.length],tint=c=>c
 function B(x,z,y,w,d,h,c){boxes.push(x,z,y+h/2,w,d,h,c,0,0,0,0)}
 ${source}
 actors.length=variant
 const rig=passenger(),matrices=[]
 moving={setMatrixAt(i,m){matrices[i]=m.clone()}}
 dynamicBoxes=boxes
 const actorModel={rig,speed:1,offset:0,length:200}
 return {rig,pose(t,weather=0,yaw=0){
  skyType=weather
  walkPassenger(actorModel,t,0,0,0,cos(yaw),sin(yaw))
  if(matrices[0]||matrices[1])throw Error('wrote outside actor')
  return rig.joints.map(({part,side,start,end})=>{
   const bounds=new T.Box3()
   for(let i=start;i<end;i+=11){
    const cube=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5))
    bounds.union(cube.applyMatrix4(matrices[i/11]))
   }
   return {part,side,box:bounds}
  })
 }}
`, ['T','variant'])

test('the bridge handrail reaches the torso and two students fit each half of the span', () => {
  for(let i=0;i<21;i++){
    const {pose}=make(T,i)
    const body=new T.Box3()
    for(const group of pose(0))if(group.part!=='umbrella')body.union(group.box)
    const ratio=1.726/body.max.y
    assert.ok(ratio>.65&&ratio<.73)
    assert.ok(body.max.x-body.min.x<.94)
  }
})

test('the pole retracts with the canopy in dry weather and after rain', () => {
  const {pose}=make(T,5)
  for(const weather of [0,1,2,0,2,3,4]){
    const groups=pose(.24,weather)
    const umbrella=groups.find(p=>p.part==='umbrella').box
    assert.ok(weather===2 ? umbrella.max.y>2.78 : umbrella.max.y<0)
    const person=new T.Box3()
    for(const p of groups)if(p.part!=='umbrella')person.union(p.box)
    assert.ok(person.max.y<2.65)
  }
})

test('feet alternate support without sliding below the pavement', () => {
  const {pose}=make(T,2)
  for(const yaw of [0,Math.PI*.5,2.77]){
    const lifted=new Set()
    for(let j=0;j<60;j++){
      const feet=pose(j/25,0,yaw).filter(g=>g.part==='shoe')
      assert.equal(feet.length,2)
      assert.ok(Math.abs(Math.min(...feet.map(f=>f.box.min.y)))<1e-6)
      for(const f of feet)if(f.box.min.y>.08)lifted.add(f.side)
    }
    assert.equal(lifted.size,2)
  }
})

// Exercise the same body dimensions, path endpoints and swimming motion as
// the app. The exaggerated negative level also catches implicit y=0 resets.
const flock = compileFunction(`
  const {sin,cos,atan2,hypot,PI}=Math,TAU=PI*2,duo=[-1,1],boxes=[]
  const lerp=(a,b,t)=>a+(b-a)*t
  function B(x,z,y,w,d,h){boxes.push(x,z,y,w,d,h,0,0,0,0,0)}
  ${source}
  addDucks()
  return {boxes,actors,at:(o,t)=>swim(o,o.segments[0],t)}
`, ['site', 'creekLine'])

test('ducks sit in the water, with smaller young and no jumps at the ends', () => {
  for (let site=0;site<4;site++) {
    const {actors,boxes,at}=flock(site,-2.71)
    assert.equal(actors.length,4)
    const period=Math.PI*actors[0].length/actors[0].speed
    for (const bird of actors) {
      let lo=Infinity, hi=-Infinity, top=-Infinity, keel=Infinity
      for (let i=bird.st;i<bird.end;i+=11) {
        lo=Math.min(lo,boxes[i+1]-boxes[i+4]/2)
        hi=Math.max(hi,boxes[i+1]+boxes[i+4]/2)
        keel=Math.min(keel,boxes[i+2])
        top=Math.max(top,boxes[i+2]+boxes[i+5])
      }
      assert.ok(keel<0 && top>.3 && top<.55)
      assert.ok(bird.bird<2 ? hi-lo>.86 && hi-lo<1 : hi-lo>.62 && hi-lo<.76)
      const [x,z,,angle]=at(bird,0), [u,v,,a]=at(bird,period)
      assert.ok(Math.hypot(x-u,z-v,Math.sin(a-angle))<1e-7)
    }
    for (let k=0;k<=360;k++) {
      const t=period*k/360
      const points=actors.map(b=>at(b,t))
      points.forEach(([x,z,h,a],j)=>{
        assert.ok(Math.abs(h-(site ? 0 : -2.71))<.012)
        const [u,v]=at(actors[j],t+.001)
        assert.ok((u-x)*Math.sin(a)+(v-z)*Math.cos(a)>0, 'beak must face the direction of travel')
        for (const [px,pz] of points.slice(j+1)) assert.ok(Math.hypot(px-x,pz-z)>.87)
      })
    }
  }
})
