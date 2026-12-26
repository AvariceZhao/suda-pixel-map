// Build a pedestrian graph from drawn roads. Points on a bridge meet only at compatible deck heights.
let nav,trip=null,startID='',endID='',choosing='start',following=false,travel=0,prevFocus=null
function network(){
 let lines=[],nodes=[]
 let node=(x,z,y)=>{
  let i=nodes.findIndex(p=>abs(x-p.x)<.7&&abs(z-p.z)<.7&&abs(y-p.y)<1.05)
  if(i>=0)return i
  nodes.push({x,z,y,adj:[]});return nodes.length-1
 }
 let on=(s,t)=>[s.x+s.dx*t,s.z+s.dz*t,lerp(s.y,s.b,t)]
 function split(seg,u){
  let t=clamp(u,0,1),i=node(...on(seg,t));seg.pts.push([t,i]);return i
 }
 // Some divided streets have a walkable route offset from the painted centre.
 const paths=roads.map(r=>r.walkPath?{...r,ps:r.walkPath}:r)
 for(let r of paths)for(let j=1;j<r.ps.length;j++){
  // Include the low stone arch at Longquan in the height profile.
  // It can be climbed directly, so it needs no separate bridge collider.
  let [x,z]=r.ps[j-1],[a,b]=r.ps[j],profile=r.deck||r.rise
  let y=profile?.[j-1]||0,k=profile?.[j]||0
  if(hypot(x-a,z-b)<.001)continue
  let seg={x,z,y,b:k,dx:a-x,dz:b-z,pts:[],kind:r.type}
  split(seg,0);split(seg,1);lines.push(seg)
 }
 for(let [i,s] of lines.entries())for(let t of lines.slice(0,i)){
  let det=s.dx*t.dz-s.dz*t.dx
  if(abs(det)<.00001)continue
  let qx=t.x-s.x,qz=t.z-s.z,l=(qx*t.dz-qz*t.dx)/det,r=(qx*s.dz-qz*s.dx)/det
  if(l<-.0003||l>1.0003||r<-.0003||r>1.0003)continue
  if(abs(lerp(s.y,s.b,l)-lerp(t.y,t.b,r))>.95)continue
  split(s,l);split(t,r)
 }
 for(let p of spots){
  let [X,Z]=p.entry||[p.x,p.z],score=Infinity,best,ratio=0
  for(let s of lines){
   let t=clamp(((X-s.x)*s.dx+(Z-s.z)*s.dz)/(s.dx*s.dx+s.dz*s.dz),0,1)
   let [x,z,h]=on(s,t),d=hypot(x-X,z-Z)+h*.01
   if(d<score){best=s;score=d;ratio=t}
  }
  p.node=split(best,ratio)
  if(DEBUG&&score>9)console.log('绘图入口',p.id,score.toFixed(1))
 }
 for(let s of lines){
  s.pts.sort((a,b)=>a[0]-b[0])
  for(let j=1;j<s.pts.length;j++){
   let ai=s.pts[j-1][1],bi=s.pts[j][1],a=nodes[ai],b=nodes[bi]
   if(ai===bi)continue
   let d=hypot(a.x-b.x,a.z-b.z,a.y-b.y)
   a.adj.push([bi,d,s.kind]);b.adj.push([ai,d,s.kind])
  }
 }
 function solve(from){
  let n=nodes.length,dist=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1)
  let q=[from];dist[from]=0
  while(q.length){
   let u=q.pop(),a=nodes[u]
   for(let [b,d,k] of a.adj){
    let nd=dist[u]+d*(k===2?1.08:1)
    if(nd+.00001<dist[b]){dist[b]=nd;prev[b]=u;q.push(b)}
   }
  }
  return prev
 }
 let all={}
 for(let p of spots)all[p.id]=solve(p.node)
 function pair(from,to){
  if(!by[from]||!by[to]||from===to)return null
  let chain=[],ptr=by[to].node,prev=all[from]
  while(ptr>=0&&chain.length<nodes.length){chain.push(nodes[ptr]);if(ptr===by[from].node)break;ptr=prev[ptr]}
  if(ptr<0)return null
  chain.reverse()
  let pts=[],length=0
  for(let i=0;i<chain.length;i++){
   let {x,z,y}=chain[i],last=pts[pts.length-1]
   if(last)length+=hypot(x-last.x,z-last.z,y-last.y)
   pts.push({x,z,y,d:length})
  }
  if(length<.001)return null
  return {pts,from,to,length,meters:round(length*current.scale/5)*5,seconds:clamp(length/22,8,54)}
 }
 nav={nodes,lines,pair}
 if(DEBUG){
  let bad=[]
  for(let i=0;i<spots.length;i++)for(let j=0;j<i;j++)if(!pair(spots[i].id,spots[j].id))bad.push([spots[i].id,spots[j].id])
  console.log('连通性',JSON.stringify([site,nodes.length,bad.length,bad.slice(0,6)]))
 }
}
function tripPoint(d){
 let {pts,length}=trip;d=clamp(d,0,length)
 let j=1;while(j<pts.length-1&&pts[j].d<d)j++
 let p=pts[j-1],q=pts[j],t=clamp((d-p.d)/(q.d-p.d||1),0,1)
 return {x:lerp(p.x,q.x,t),z:lerp(p.z,q.z,t),y:lerp(p.y,q.y,t),a:atan2(q.x-p.x,q.z-p.z)}
}
function drawRoute(g,t){
 if(!trip)return
 let pts=trip.pts.map(p=>sxy(p.x,p.z,p.y+1.21)),a=pts[0],b=pts[pts.length-1],w=clamp(3.35*D/view.span,4,8)
 let line=(c,wd,dash)=>{
  g.strokeStyle=c
  g.lineWidth=wd;g.beginPath();g.moveTo(...a)
  for(let q of pts.slice(1))g.lineTo(...q)
  g.setLineDash(dash||[]);g.stroke()
 }
 g.save()
 g.lineJoin='round';g.lineCap='round'
 line('#163f3a80',w+5);line('#fffce8',w+3);line('#08776e',w)
 g.lineDashOffset=-t*18
 line('#f9d273',w*.42,[w*.71,14.3])
 g.setLineDash([])
 function marker([x,y],n,c){
  g.beginPath();g.fillStyle=c;g.strokeStyle='#fffdea';g.lineWidth=2.6;g.arc(x,y,11.7,0,TAU);g.fill();g.stroke()
  g.fillStyle='white';g.font='bold 12px "Microsoft YaHei",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,x,y+.6)
 }
 marker(a,'起','#11665c');marker(b,'终','#cc5737')
 if(following||travel>0&&travel<1){
  let p=tripPoint(travel*trip.length),[x,y]=sxy(p.x,p.z,p.y+1.54)
  g.fillStyle='#1431394f';g.beginPath();g.ellipse(x,y,10,5,0,0,TAU);g.fill()
  let u=tiny()?2.55:3
  let person=['  oooo  ',' oyyyyoo',' ooddffd',' oddffdf','  cfff  ',' eccccc ','fceebecf','ffeybeff','  dddd  ','  d  d  ',' rr  rr ']
  let colors={o:'#954730',y:'#ffbc22',d:'#263443',f:'#ffdfab',e:'#cc6c24',b:'#fff5b8',r:'#934337',c:'#28796d'}
  person.forEach((s,j)=>{for(let k=0;k<s.length;k++){
   if(s[k]===' ')continue
   let move=j>8&&following?(k>3?1:-1)*round(sin(t*10)):0
   g.fillStyle=colors[s[k]];g.fillRect(round(x+(k-4)*u),round(y+(j-11)*u+move),ceil(u),ceil(u))
  }})
 }
 g.restore()
}
function travelFrame(dt){
 if(!following||!trip)return
 travel=clamp(travel+dt/trip.seconds,0,1)
 let p=tripPoint(travel*trip.length)
 if(!fly){
  let pos=offsetPose({...view,x:p.x,z:p.z,y:p.y+3})
  for(let k of ['x','y','z'])view[k]=lerp(view[k],pos[k],1-Math.exp(-7.4*dt))
 }
 dirty=true
 let bar=$('routeFill')
 if(bar)bar.style.width=(travel*100)+'%'
 if(travel>=1){following=false;updatePlanner();toast('到了 · '+by[trip.to].name)}
}
