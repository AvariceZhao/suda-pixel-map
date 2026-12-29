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
