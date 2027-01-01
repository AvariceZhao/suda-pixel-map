// Spatial buckets for the pedestrian camera. Geometry and the walkable surface use
// the same instance transforms. In particular, a ramp and the pavement under it
// must not be collapsed into one height value.
let walkState=null,walkCam=new T.PerspectiveCamera(63,1,.095,840)
walkCam.layers.enableAll()
const walkKey=(x,z)=>floor(x/14)+floor(z/14)*4096
function buildWalkWorld(arr){
 let twigs=new Map(),canopies=new Map(),tiles=new Map(),cutouts=[],cells=new Map(),bridgePart=by.bridge?.num||-1
 function addObstacle(o){
  const {x,z,w,d,c,s}=o,sx=w*abs(c)+d*abs(s)+1,sz=w*abs(s)+d*abs(c)+1
  for(let u=floor((x-sx)/14);u<=floor((x+sx)/14);u++)for(let v=floor((z-sz)/14);v<=floor((z+sz)/14);v++){
   let idx=u+v*4096
   if(!cells.has(idx))cells.set(idx,[])
   cells.get(idx).push(o)
  }
 }
 for(let o of current.bridgeSolids||[])addObstacle(o)
 for(let door of current.diningDoors||[]){
  const panel=blocksMesh(door.panes)
  panel.position.set(door.x,0,door.z)
  panel.layers.set(1);panel.frustumCulled=true;panel.computeBoundingSphere()
  world.add(panel);door.mesh=panel;delete door.panes
 }
 for(let gate of current.wuGates||[])mountGate(gate,false)
 for(let gate of current.westGates||[])mountGate(gate,true)
 for(let gate of current.southGates||[])mountGate(gate,false)
 function mountGate(gate,opensEast){
  const {x,z,bars,len,n,side}=gate
  let leaf=blocksMesh(bars)
  leaf.position.set(x,0,z)
  leaf.rotation.y=gate.inward==null?side*H:0
  leaf.layers.set(1);leaf.frustumCulled=true;leaf.computeBoundingSphere()
  world.add(leaf)
  gate.mesh=leaf;delete gate.bars
  // Gate panels fold along the inside wall. Only the fully open position can be reached.
  if(gate.inward!=null){
   const c=cos(gate.inward),s=sin(gate.inward)
   addObstacle({x:x-s*len*.5,z:z-c*len*.5,w:.103,d:len*.5,base:.117,top:3.818,c,s,kind:0,n,deck:false})
  }else addObstacle({x:x+(opensEast?len*.5:0),z:z+(opensEast?0:len*.5),w:.083,d:len*.5,base:.065,top:opensEast?3.764:4.49,c:opensEast?0:1,s:opensEast?1:0,kind:0,n,deck:false})
 }
 current.walkCells=cells
 // Bucket only the local segments. Overpasses can share a tile with a
 // second stretch of the spiral, a towpath or the road below.
 current.deckCells=new Map()
 for(let r of current.quayDecks?roads.concat(current.quayDecks):roads)if(r.deck)for(let i=1;i<r.ps.length;i++){
  let [a,b]=r.ps[i-1],[u,v]=r.ps[i],dx=u-a,dz=v-b
  let half=r.w*.5-(r.stairs ? .56 : 1.01),inv=1/(dx*dx+dz*dz)
  let edge={a,b,dx,dz,inv,half,y:r.deck[i-1],rise:r.deck[i]-r.deck[i-1],stairs:r.stairs}
  for(let j=floor((min(a,u)-half)/14);j<=floor((max(a,u)+half)/14);j++)
   for(let k=floor((min(b,v)-half)/14);k<=floor((max(b,v)+half)/14);k++){
    let idx=j+k*4096
    if(!current.deckCells.has(idx))current.deckCells.set(idx,[])
    current.deckCells.get(idx).push(edge)
   }
 }
 current.crossings=roads.filter(r=>!r.deck)
 if(current.lakeLoops?.length){
  const xs=current.lakeLoops[0].map(p=>p[0]),zs=current.lakeLoops[0].map(p=>p[1])
  current.lakeBounds=[min(...xs),min(...zs),max(...xs),max(...zs)]
 }
 for(let i=0;i<arr.length;i+=11){
  let x=arr[i],z=arr[i+1],cy=arr[i+2],w=arr[i+3]/2,d=arr[i+4]/2,h=arr[i+5]/2
  let key=floor(x/132)+4096*floor(z/132)
  if(!tiles.has(key))tiles.set(key,[])
  // Fences and seasonal blooms use discard. Keep their boxes out of the opaque shadow pass.
  let kind=arr[i+7],n=arr[i+10]
  const seasonal=kind>=37&&kind<=39||kind===57||kind===61||kind===62||kind===67
  let batch=kind===35||kind===45||kind===52||kind===53||seasonal?cutouts:tiles.get(key)
  if(kind===dormantTwig){
   // As with overheadBar, these sloping rods have no pedestrian solids.
   // Restore their pitch-aware type before creating the instance matrices.
   const tile=floor(x/210)+4096*floor(z/210)
   if(!twigs.has(tile))twigs.set(tile,[])
   const winter=twigs.get(tile)
   for(let j=0;j<11;j++)winter.push(j===7?overheadSteel:arr[i+j])
   continue
  }
  const bud=current.buds.get(i)
  if(bud){
   const tile=floor(x/210)+4096*floor(z/210)
   if(!canopies.has(tile))canopies.set(tile,{arr:[],buds:[]})
   const crown=canopies.get(tile)
   bud.halfWidth=w;bud.halfDepth=d
   crown.buds.push(bud);batch=crown.arr
  }
  for(let j=0;j<11;j++)batch.push(arr[i+j])
  if(kind===24||kind===45||seasonal||kind===overheadSteel||kind===solarCollector||cy-h>16||w+d<.17)continue
  // Retain the soles of broad, low pavers underfoot, but skip grass tufts and grilles.
  if(cy+h<.12&&!(i>=current.startLandBox&&cy+h>.038&&cy-h<=.04&&4*w*d>=.55))continue
  let a=arr[i+9]
  const solid={x,z,w,d,base:cy-h,top:cy+h,c:cos(a),s:sin(a),kind,n,deck:n===bridgePart}
  if(bud)bud.solid=solid
  addObstacle(solid)
 }
 makeCanopies(canopies,twigs)
 if(cutouts.length){
  const wire=blocksMesh(cutouts);wire.layers.set(1);world.add(wire)
 }
 for(let values of tiles.values()){
  if(!values.length)continue
  let m=blocksMesh(values)
  m.frustumCulled=true;m.computeBoundingSphere();world.add(m)
 }
}
function onCampus(x,z){return inLoop(current.border,x,z)}
function inLoop(poly,x,z){
 let inside=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  let a=poly[i],b=poly[j]
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside
 }
 return inside
}
function inWater(x,z){
 let lake=current.lotusEdge&&x>531&&x<587&&z>74&&z<105&&inLoop(current.lotusEdge,x,z)
 // 独墅湖一期的外环为岸线，内环为可上岸的小岛。
 if(!lake&&current.moatOutline&&x>=125&&x<=237&&z<253&&z>=-693){
  const terrace=x>145.15&&x<150.07&&min(abs(z+255),abs(z+215))<=6.75
  const [px,pz]=moatPavilion()
  const perch=typeof moatShen==='function'&&abs(z-pz)<4.52&&x>=px-4.05&&x<=px+3.92
  const pier=current.moatPiers?.some(([a,mid,b,r])=>x>=a&&x<=b&&abs(z-mid)<r)
  lake=!pier&&!perch&&!terrace&&inLoop(current.moatOutline,x,z)
 }
 if(!lake&&current.beds&&x>=-108&&x<144&&z>=-184&&z<251){
  for(const bed of current.beds)if(inLoop(bed,x,z)){lake=true;break}
 }
 if(!lake&&current.lakeBounds){
  const b=current.lakeBounds
  if(x>=b[0]&&x<=b[2]&&z>=b[1]&&z<=b[3]){
   for(let ring of current.lakeLoops)if(inLoop(ring,x,z))lake=!lake
  }
 }
 for(let [a,b,u,v,r] of rivers)if(distLine(x,z,a,b,u,v)<r+.17){lake=true;break}
 if(!lake)for(let [a,b,w,d,r] of waters){
  if(hypot(max(0,abs(x-a)-w*.5+r),max(0,abs(z-b)-d*.5+r))<r+.12){lake=true;break}
 }
 if(!lake)return false
 for(let r of current.crossings){
  for(let k=1;k<r.ps.length;k++)if(distLine(x,z,...r.ps[k-1],...r.ps[k])<r.w*.5-.21)return false
 }
 return true
}
function bridgeLevel(x,z,y,normal=null){
 let nearby=current.deckCells?.get(walkKey(x,z))
 if(!nearby)return -1
 let height=-1,best=Infinity
 for(let e of nearby){
  let {a,b,dx,dz,inv,half,rise}=e
  let t=clamp(((x-a)*dx+(z-b)*dz)*inv,0,1),h=e.y+rise*t
  // Only a new map drop may choose the highest of two overlapping roads.
  if(y!=null&&abs(y-h)>.92)continue
  let d=(x-a-dx*t)**2+(z-b-dz*t)**2
  if(d>half*half)continue
  // At the zebra crossing prefer the road camber over the short flat landing.
  if(e.stairs)d+=100
  if(y==null&&abs(h-height)>.92?h<=height:d>=best)continue
  height=h;best=d
  if(normal)normal.set(-dx*rise*inv,1,-dz*rise*inv).normalize()
 }
 return height
}
function inTile(o,x,z,r){
 if(o.dormant)return false
 let u=x-o.x,v=z-o.z
 let a=abs(o.c*u-o.s*v)-o.w,b=abs(o.s*u+o.c*v)-o.d
 return a<r&&b<r&&(a<=0||b<=0||a*a+b*b<r*r)
}
function slopeOffset(o,x,z){
 return o.slope?o.slope*clamp((x-o.x)*o.c-(z-o.z)*o.s,-o.w,o.w):0
}
function stepLevel(x,z,y,r=.63){
 if(!onCampus(x,z))return null
 // Only a portal or an already submerged walker can change levels.
 // A road over the tunnel and an ordinary position keep their own grade.
 if(current.underpasses)for(const passage of current.underpasses){
  const level=passage.height(x,z,y,r)
  if(level!==undefined)return level
 }
 let deck=bridgeLevel(x,z,y)
 if(deck<0&&inWater(x,z))return null
 let list=current.walkCells.get(walkKey(x,z)),top=max(landHeight(x,z),deck)
 if(list){
  for(let o of list){
   if(o.top<=top||o.top-y>.64&&o.kind!==10||o.kind===10&&o.top-y>1.14||o.deck||o.kind===1||o.kind===2||o.kind===56||o.kind===59||o.kind===65)continue
   if(inTile(o,x,z,r))top=o.top
  }
  for(let o of list){
   let rise=slopeOffset(o,x,z)
   if(o.base+rise>top+3.11||o.top+rise<=top+.034)continue
   if(o.deck&&deck>=0&&o.top+rise<top+.8)continue
   if((o.kind===1||o.kind===56||o.kind===59||o.kind===65)&&o.base>top+2.88)continue
   if(inTile(o,x,z,r))return null
  }
 }
 if(top<y-1.23)return null
 return top
}
function cameraBlock(x,z,y,r=.24,skip=0){
 if(current.underpasses?.some(u=>u.blocks?.(x,z,y,r)))return true
 let list=current.walkCells.get(walkKey(x,z))
 if(!list)return false
 for(let o of list){
  let h=y-slopeOffset(o,x,z)
  if((!skip||o.n!==skip)&&o.base<h+r&&o.top>h-r&&inTile(o,x,z,r))return true
 }
 return false
}
const starts=[
 [0,63.65,0,.133], [0,-94,0,.21], [-86,-2.62,H,.071], [237,0,-H,.285]
]
function facePlace(p,x,z,y){
 let d=hypot(p.x-x,p.z-z)
 let yaw=atan2(p.x-x,z-p.z)
 let pitch=clamp(atan2(max(1.5,p.h*.39)-y-2.46,max(5,d)),-.16,.57)
 return {x,z,y,yaw,pitch}
}
// Arrival views in map space. Each entry is [x, z, heading, tilt, optional floor].
// Keep the side of the building and the clear space behind the walker in sync
// with the model. Other places fall back to the lane search below.
const campusArrivals={
 moat:[143.67,-144.8,1.313,-.053],
 moatLot:[123.71,-205.836,3.036,-.098],
 public301:[109.878,-57.025,-0.263,0.317],
 // 本部、东区与北区
 clock:[0.16,48.8,-0.003,0.211],
 green:[0,136,0,0.048],
 jing:[-24.37,54.984,-1.412,0.339],
 ge:[33.167,46.664,1.635,0.219],
 weig:[-41.738,106.141,-1.133,0.206],
 zishi:[19,101,1.5708,0.207],
 museum:[35.31,136,1.5708,0.227],
 law:[4,148.91,3.14159,0.259],
 lawEast:[68.734,160.142,2.871,0.298],
 arch:[0,-122.326,3.14,0.176],
 west:[-129.435,-110.269,1.591,0.053],
 south:[-17.616,200.672,0.722,0.058,0.163],
 red:[40,-101.765,0,.192],
 zun:[100.139,-24.009,0.517,0.037,0.432],
 zunBridge:[95.213,-24.853,1.524,-0.077],
 yunxiu:[-74.78,-109.483,-2.139,0.345],
 mainPost:[-97.532,-110.961,-3.11,0.098],
 westBank:[-106.965,-111.33,-2.965,0.186],
 yueyi:[-60.878,-70,0.3626,0.2803],
 xiarun:[30.93,-70.31,0.596,0.188],
 qiuyun:[57.711,-109.158,2.916,0.18],
 chunhui:[77.183,-112.016,2.942,0.168],
 mainLecture:[15.697,-150.975,1.567,0.126],
 taoran:[-34.5825,-111.4515,-0.4366,0.1269],
 res:[12,-109.612,2.738,0.167],
 rixin:[1.026,-82.173,-1.283,0.256],
 lanxiu:[-67.818,-37.625,-1.691,0.357],
 jingyun:[-63.697,-5.472,-1.665,0.135],
 singleHome:[-112.09,99.257,1.801,0.164],
 press:[111.265,100.484,-1.593,0.235],
 pureWater:[91,82.163,-0.6234,0.3402],
 optics:[95.1859,142.835,1.583,0.2228],
 fengming:[104.95,-166.267,-2.33,0.223],
 greenHouse:[70.815,-130.981,1.574,0.258],
 longquan:[-50.817,-38.833,-1.569,-0.094],
 north:[-46.28,-680.331,3.12959,0.089],
 science:[-46,-654,3.14159,0.194],
 qian5:[85.846,-593.158,-1.529,0.146],
 qian4:[66.819,-566.659,0.251,0.161],
 qian3:[105.708,-570.158,-2.2282,0.3208],
 teacher:[36.5,-524.61,1.203,0.35],
 grad0:[51.221,-505.421,1.476,0.203],
 grad1:[52.147,-486.221,1.044,0.238],
 jingwen:[56.35,-506.119,1.571,0.076],
 main7:[-54.606,-537.928,2.7688,0.2133],
 zongheng:[-39.417,-439.732,-0.052,0.246],
 fangta:[-78.51,-461.614,-1.967,.123],
 new5:[-158.37,-484.11,3.065,0.255],
 b15:[-137.784,-411.72,-0.867,0.382],
 b14:[-130.362,-391.745,-0.81,0.32],
 b13:[-129.826,-391.25,-2.602,0.226],
 kindergarten:[-101.771,-369.829,0,0.207],
 pagoda:[-46,-365.518,0,0.242],
 dining:[52.482,-449.642,1.572,0.241],
 mainBath:[55.513,-411.472,1.889,0.084],
 mainBall:[13.823,-400.787,-1.449,0.146],
 gradCourt:[33.184,-456.131,1.544,0.232],
 yiyuan:[-35.993,-322.227,-0.769,0.25],
 boyuan:[59.66,-319.912,0.666,0.272],
 laser:[-131.085,-344.092,2.036,0.318],
 sport:[-131.492,-306.678,-0.891,0.161],
 electron:[-157.85,-306.76,-1.069,0.332],
 eng:[-132.316,-283.832,-1.571,0.139],
 zhi:[-64,-268,0,0.29],
 fourthRoom:[-23,-264,-0.897,0.187],
 hongyuan:[-24.873,-215.837,-.862,.159],
 sportsOffice:[-145.687,-261.83,-2.918,0.204],
 yifu:[9.774,-182.467,-1.562,0.148],
 hill:[22.36,-283.125,1.327,0.123],
 cun:[13.65,-232,1.5708,0.201],
 lib:[16.846,-176.925,1.563,0.332],
 xyInn:[103.376,-298.782,2.067,0.153],
 chong:[-49.024,-109.834,0,0.166],
 jxHall:[-93.822,-140.71,-1.719,0.197],
 b12:[-360.842,-326.872,0.831,0.316],
 b10:[-314.312,-327.552,-0.518,0.333],
 b11:[-293.51,-358.96,2.192,0.286],
 b9:[-343.413,-308.968,-1.031,.398],
 b16:[-178,-223.087,-0.5383,0.3856],
 b17:[-213.374,-223.018,-2.286,0.143],
 changyi:[-289.647,-282.473,0.481,0.316],
 changyue:[-277.98,-244.769,0.301,0.23],
 boxue:[-183.42,-167.33,-0.68,0.312],
 bosi:[-144.32,-167.33,-0.796,0.2636],
 bojiao:[-237.832,-167.33,2.127,0.193],
 boxi:[-159.6,-128.958,-0.243,0.212],
 ling:[604.132,38,-1.5708,0.47],
 lingPlaza:[664.523,38.614,-1.581,0.144],
 lotus:[534.31,91.89,1.5708,0.049,0.283],
 field:[531.821,-45.29,-1.19,0.111],
 gym:[695.181,-42.216,0.795,0.344],
 pool:[655.889,-46.793,-0.558,0.044],
 eastlib:[666.102,36.135,0.62,0.213],
 wenhui:[639.197,26.523,-0.224,0.286],
 wensi:[621.354,105.539,3.132,0.311],
 finance:[675.374,36.985,-2.463,0.196],
 eastgate:[770.472,37.842,-1.61,0.047],
 eastStudy:[749.325,103.227,3.126,.187],
 clinic:[330.778,-130.221,2.271,0.31],
 energy:[315.425,-19.963,0.019,0.288],
 eastWorks:[325.321,8.486,-0.547,0.16],
 logistics:[224.433,56.129,0.568,0.118],
 logistics2:[309.617,44.179,-0.339,0.267],
 eastBuild:[345.857,39.344,-0.095,0.233],
 eastInfo:[381.814,10.932,-0.076,0.229],
 bank:[380.091,47.042,0.028,0.112],
 market:[423.815,24.983,-1.573,0.195],
 eastBath:[414.905,-98.897,-1.048,-.062],
 e7:[408.942,-84.968,-1.921,0.268],
 e5:[409.002,-65.791,-1.033,0.314],
 e4:[414.72,-37.154,-2.099,0.234],
 eHome3:[411.612,-135.351,-2.212,0.313],
 eDorm:[456.948,-80.483,-0.954,0.299],
 eHome2:[473.644,-66.863,-1.651,0.285],
 eHome研:[456,-88,0.817,0.249],
 eHomeov3:[455.839,-9.832,-1.263,0.218],
 eHomeov2:[479.464,-43.862,-3.13,0.249],
 eHomeov1:[440.114,34.158,-0.273,0.364],
 eHome9:[468.134,32.016,0.539,0.344],
 east21:[362.8,85.564,0.8377,0.521],
 east22:[378.602,99.726,0.235,0.066],
 eastFaculty:[482.519,109.628,-1.221,0.099],
 eDorm15:[351.647,52.316,-2.218,0.147],
 eDorm16:[335.931,98.796,-0.395,0.558],
 eDorm17:[335.862,98.442,2.393,0.459],
 eDorm18:[357.69,141.1,-0.321,0.37],
 eDorm13:[252.932,101.208,-0.984,0.233],
 eDorm12:[205.573,111.719,1.357,0.174],
 eDorm11:[250.144,157.145,-1.091,0.257],
 eDorm10:[219.877,161.817,0.366,0.099],
 eDorm5:[285.887,90.157,0.971,0.173],
 eDorm6:[294.705,95.885,-2.654,0.169],
 eDorm7:[271.63,121.702,2.132,0.524],
 eDorm8:[268.215,145.264,2.091,0.441],
 eHome19:[318.922,163.408,1.564,0.279],
 eHome20:[367.18,180.16,-1.033,0.401],
 nGym:[352.65,-920,-0.31,0.14],
 nfield:[383.411,-770.671,-0.837,-0.037],
 nWestGate:[245.791,-758.445,1.495,0.127],
 nTest:[430.321,-934.069,-1.208,0.373],
 nTrain:[510.455,-910.527,-0.269,0.239],
 nFour:[518.464,-947.127,0.022,0.012],
 nSix:[549.283,-950.332,-0.262,0.362],
 nCourse8:[455.493,-910.68,-0.812,0.228],
 nCourse7:[464.61,-911.073,-0.089,0.182],
 nCourse6:[477.607,-910.891,0.746,0.184],
 gong:[436.567,-792.992,-0.396,0.127],
 nElectrical:[617.647,-912,-1.1764,0.2154],
 nMachine:[565.618,-874,0.003,0.03],
 textile:[582.38,-832.059,-0.169,0.172],
 nFood:[522.971,-813.746,1.463,0.244],
 nMarket:[588.947,-831.427,2.32,0.161],
 nPost:[596.973,-794,0.026,0.129],
 nBath:[516.42,-773.43,1.059,0.24],
 n18:[510.96,-773.32,1.926,0.249],
 northDorm:[688,-911.97,0.425,0.15],
 nDorm1:[668.034,-877.447,0.902,0.267],
 nDorm2:[681.217,-835.93,0.693,0.381],
 nDorm3:[681.417,-831.578,2.42,0.376],
 ziqing:[687.099,-830.932,1.243,0.079],
 nUpper:[648.64,-914.04,-0.062,0.209],
 nDorm4:[647.331,-882.359,0.417,0.22],
 nWest:[650.333,-885.673,-2.579,0.176],
 nDorm5:[668.581,-833.398,-0.83,0.104],
 nDorm6:[666,-800,-0.953,0.26],
 zhix:[388.978,-715.132,0.431,0.207],
 nlib:[543.922,-721.662,0.339,0.038],
 ngate:[405.086,-660.524,0.132,0.085],
 silk:[342.227,-703.792,2.814,0.21],
 bluePark:[391,-698,1.478,0.142],
 north16:[517.236,-696.573,1.526,0.169],
 yiwen:[488.597,-696.265,1.535,0.079],
 xiasi:[545.78,-676.433,2.555,0.324],
 yiyang:[618.571,-630.448,-1.587,0.326],
 nHall:[564.881,-604.417,-0.028,0.226],
 // 独墅湖
 bing:[-1.243,-264.718,3.127,0.357],
 dGate:[0.002,-332.893,3.14159,0.081],
 dArch:[124.698,-154,1.571,0.162],
 enling:[5.497,-56.383,-3.065,0.276],
 music:[-39.381,-19.678,-3.093,0.184],
 dGreen:[-4.927,-119.038,0.224,0.272],
 med401:[118.61,-172.525,-0.625,0.365],
 med:[131.42,-245.787,-1.97,0.382],
 med403:[52.29,-246.77,1.033,0.32],
 med404:[96.32,-309.51,-2.728,0.36],
 medicine501:[51.474,-205.409,-2.6478,0.167],
 lecture502:[-19.752,-150.185,-0.393,0.224],
 public303:[87.555,-159.754,3.11,0.372],
 public:[127.882,-101.904,-1.492,0.226],
 public304:[139,-104.366,-0.681,0.608],
 dClock:[58.09,-58.674,0.348,0.678],
 water:[159.17,-107.66,2.291,0.015],
 dFood:[267.043,-143.69,0.193,0.107],
 dOne:[287.486,-142.443,0.198,0.116],
 dEast1:[372.612,-152.216,-1.088,0.064],
 dHome209:[271.2,-274.137,-1.559,0.127],
 dHome208:[255.18,-241.009,-0.384,0.312],
 dDorm:[214,-214.578,1.567,0.173],
 dHome206:[246.443,-182.118,-0.231,0.251],
 dHome204:[252.568,-131.965,-2.892,0.407],
 dHome202:[281.71,-54.24,-1.649,0.145],
 dHome201:[258.261,-12.389,-0.624,0.275],
 dHome109:[350.2,-280.03,-1.172,0.273],
 dHome108:[304.613,-237.64,0.382,0.3513],
 dHome107:[319.038,-251.467,-2.831,0.337],
 dHome106:[294.574,-174.698,0.6438,0.2748],
 dHome104:[279.444,-128.914,2.12,0.339],
 dHome103:[281.419,-94.376,1.34,0.108],
 dHome102:[282.04,-43.976,1.356,0.092],
 dHome101:[334.99,-13.881,-0.6652,0.2635],
 dNorthBall:[173.34,-253.519,0.259,0.019],
 material907:[-321,-155,-0.267,0.311],
 d911:[-293,-206.14,-1.571,0.259],
 d912:[-293,-152,0.777,0.563],
 dAnimal903:[-276.759,-244.506,0.2736,0.2753],
 dAnimal904:[-241.772,-257.496,0.2736,0.1516],
 dAnimal905:[-257.17,-307,2.497,0.3102],
 silkworm:[-216,-238,-1.66,0.193],
 d901:[-259.46,-199.127,0.453,0.194],
 bio705:[-186.545,-228.866,1.7672,0.3717],
 bio701:[-61.725,-152.397,-0.8704,0.345],
 publicAff:[-81.091,-159.623,-2.2496,0.2904],
 arts604:[-137.228,-27.58,-0.89,0.414],
 arts602:[-120.779,0.446,-0.601,0.323],
 art:[-55.358,-39.004,-1.577,0.435],
 arts601:[-114.448,0.386,3.412,0.187],
 piano:[-182.33,33.384,-0.542,0.063],
 dSouth:[-150.362,69.78,-0.36,0.053],
 experts:[-355,-10,2.269,0.213],
 dTeacher0:[-298,55,0.611,0.161],
 dTeacher1:[-245.7185,-0.4539,-1.4974,0.28],
 dTeacher2:[-260.31,-22.672,-1.403,0.221],
 dPitch:[-274.5862,-112.3544,-1.7833,0.037],
 dGate2:[-151.71,68.4,2.783,0.062],
 liberal:[-195.132,174.29,-1.711,0.205],
 media:[-218,101.092,-2.3646,0.2705],
 literature:[-196.718,162.442,0.211,0.317],
 artsClock:[-128.628,207.148,-0.648,0.238],
 yunxuan0:[-58.715,155.755,-0.384,0.321],
 yunxuan1:[-108.261,79.164,2.332,0.244],
 pharm:[-112.617,109.443,1.302,.291],
 goldBiz:[63.277,79.382,-0.247,0.199],
 goldschool:[40.71,116.046,2.2942,0.2846],
 goldOne:[37.645,203.865,0.196,0.347],
 arena:[186.7973,152.8755,-0.0556,0.2568],
 sports:[238,87.241,0.714,0.3025],
 dBall:[284.231,140.832,-1.305,0.066],
 dCanteen:[340.117,129.33,0.029,0.164],
 seven:[177.344,145.166,3.081,0.225],
 dHomeA07:[307.557,38.449,1.018,0.36],
 dHomeA06:[309.184,58.5,0.866,0.349],
 dHomeA04:[308.783,173.841,1.568,0.08],
 dHomeA03:[306.621,170.059,2.052,0.228],
 dHomeA02:[308.27,226.773,1.136,0.195],
 dHomeA01:[306.786,219.818,2.185,0.211],
 dHomeB04:[237.557,181.377,1.064,0.272],
 dHomeB03:[248.026,197.693,0.617,0.413],
 southDorm:[236.774,226.806,1.166,0.245],
 dHomeB01:[287.458,223.37,-1.744,0.268],
 dHomeB06:[197.212,223.419,-1.526,0.259],
 dHomeB05:[131.951,244.762,0.929,0.505],
 dEast:[389.347,151.814,-1.398,0.06],
 dWest:[-350.336,223.46,1.692,0.084],
 storeHall:[-236,261,-2.069,0.356],
 dBlue:[-57.58,173.26,-0.861,0.11],
 dHomeB08:[63.407,234.624,-2.947,0.36],
 dHomeB09:[20.735,194.041,2.298,0.504],
 // 阳澄湖
 yGate:[-297.679,8.657,1.997,0.186,0],
 avenue:[-86,-2.62,1.571,.071],
 ylib:[-11.14,-21.184,2.211,0.306],
 yMain:[-279.681,-84.09,1.573,0.361,0],
 metal:[151.953,-210.1,1.483,0.094],
 yOne:[-52.76,-82.144,-2.03,0.251],
 yTwo:[-189.602,61.923,1.582,0.25,0],
 traffic:[100.68,-180.631,0.006,0.244],
 machine:[141.023,-129.187,0.9758,0.2964],
 robot:[201,-193.6,1.048,0.34],
 train:[206.67,-190.468,1.588,0.277],
 yField:[-263.473,136.168,-2.893,0.114,0],
 yC1:[-164,111.51,3.141592653589793,0.201,0],
 yC2:[103.881,162.251,2.364,0.305,0],
 yLogistics:[13.079,124.568,1.888,0.071,0],
 yFaculty:[25.097,150.948,2.081,0.345,0],
 yDorm0:[-142.668,133.614,0.833,0.134],
 yDorm1:[-38.975,124.757,1.791,0.126],
 yDorm2:[-144.983,168.819,1.111,0.169],
 yDorm3:[-54.066,162.247,-0.456,0.241],
 yDorm4:[-136.071,200.615,-1.3921,0.227],
 yDorm:[-141.177,199.785,1.573,0.222,0],
 yDorm6:[4.979,200.69,-1.536,0.218,0],
 yDorm7:[-201.382,229.168,-1.555,0.255,0],
 yDorm8:[-204.071,233.408,1.169,0.284,0],
 yDorm9:[-65.184,235.29,-1.209,0.234,0],
 yDorm10:[18.646,218.692,-1.901,0.206,0],
 yCourts:[35.251,202.667,1.896,0.158,0],
 yLake:[110.524,104.106,-0.602,0.062],
 // 未来
 fGate:[277.225,0,-1.571,0.051],
 fArch:[254.884,0,-1.569,0.127],
 futureCenter:[165.593,-5.743,-0.961,0.272],
 innov:[211.387,-34.822,-2.201,0.387],
 arcade:[195.08,0,-1.5708,0.093],
 teach:[228.243,56.682,2.564,0.183],
 exchange:[211.8,-54.446,0,0.19],
 fGym:[248.074,123.612,3.127,0.119],
 fFood:[193.927,126.47,-1.009,0.187],
 fField:[247.414,209.041,0.271,0.036],
 fFlat1:[46,279,1.447,0.221],
 fdorm:[169,236,-3.055,0.257],
 fFlat3:[195.63,205.146,-1.574,0.324],
 fFlat4:[151.084,-98.63,0,0.31],
 fNewDorm:[208.244,-171.139,-0.622,0.189],
 fFlat6:[281,-137,-1.489,0.274],
 fFlat7:[272.2,-209,-2.126,0.272],
 fPower:[213.371,-108.61,-0.582,0.086],
 fTeacher:[-36.395,263,0.727,0.312],
 fClinic:[-19.646,261.885,2.846,0.219],
 fLib:[-141,-69.127,0,0.101],
 fStudy:[-62,-67.093,0,0.103],
 fLab:[-60,76.245,3.14,0.093],
 meeting:[-123.784,4.437,3.141,0.193],
 hallway:[-73.241,40.091,2.234,0.197],
 newClock:[-81.182,231.467,1.572,0.399],
 fgate:[-61.671,305.27,-0.116,0.134],
 fStudent:[-151.661,-155.49,-0.266,0.332],
 academy:[-294.293,-221.144,1.556,0.362],
 westMeal:[-184.944,-307.918,-2.161,0.298],
 electric:[-117.156,-302.307,2.17,0.203],
 fAdmin:[-150.654,75.7,2.271,0.179],
 fTechOffice:[-222.329,-113.93,0.678,0.206],
 fTechNorth:[-185.57,-156.927,2.125,0.281],
 fTechWest:[-185.291,-61.972,-2.074,0.305],
 fMaterialWest:[-189.111,66.745,-0.436,0.213],
 fMaterialOffice:[-197.552,119.586,-2.207,0.19],
 fMaterialLab:[-111.944,117.869,-2.347,0.222],
 fBusinessLab:[-95,121,2.015,0.378],
 fBusinessOffice:[-23,96,2.13,0.39],
 fDesign:[-89.543,-157.797,2.228,0.357],
 fInnovationN:[-23,-15,1.052,0.395],
 fInnovationS:[-23,17,2.246,0.389],
 wenc:[698.467,44.181,2.513,0.321],
}
function streetStart(id=''){
 let p=by[id],best=null,score=Infinity
 if(!p){
  let [x,z,yaw,pitch]=starts[site]
  return {x,z,y:stepLevel(x,z,0)??0,yaw,pitch}
 }
 if(id==='bridge'){
  // 夜间分享链接只选起点，不锁定时间或相机。竖屏收拢朝向，让远桥落在画内。
  const view=readingLink?new URLSearchParams(location.search).get('view'):''
  if(uni.night.value>.54||['north','south','rail'].includes(view)){
   const narrow=clamp((1.14-W/D)*1.46,0,1)
   const [x,z,yaw,pitch]=view==='south'?[162.146,85.135,2.944+narrow*.157,-.087]
        :view==='rail'?[165.44,80.115,3.024+narrow*.051,.005]
        :[167.008,78.895,.136-narrow*.067,-.079+narrow*.05]
   return {x,z,y:bridgeLevel(x,z,null),yaw,pitch}
  }
  let [x,z]=p.entry
  return {x,z,y:bridgeLevel(x,z,null),yaw:-1.668,pitch:-.127}
 }
 // 一号停车场的南段靠校内沿河路。晚上从柳树下往东看，转身就能看到两排车。
 if(id==='moatLot'&&uni.night.value>.54){
  return {x:136.39,z:-124.288,y:landHeight(136.39,-124.288),yaw:1.393,pitch:-.036}
 }
 const arrival=campusArrivals[id]
 if(arrival){
  const [x,z,yaw,pitch,y=0]=arrival
  // An edited shore or entrance can invalidate an older viewpoint.
  const base=max(y,landHeight(x,z)),surface=stepLevel(x,z,base)
  if(surface!=null&&abs(surface-base)<.35&&!cameraBlock(x,z,surface+2.4,.34))return {x,z,y:surface,yaw,pitch}
 }
 let from=nav.nodes[p.node],target=clamp(max(p.size*.414,p.h*1.4),27,115)
 function consider(x,z,y,extra){
  let range=hypot(x-p.x,z-p.z),cost=hypot(x-from.x,z-from.z)*.39+abs(target-range)+extra
  if(cost>score||range<6)return
  let ground=stepLevel(x,z,y,.8)
  if(ground===null||cameraBlock(x,z,ground+2.4,.66))return
  let toY=max(2,p.h*.43)
  let nearest=range,ux=(p.x-x)/range,uz=(p.z-z)/range
  for(let i=1;i<range-1;i+=1.11){
   let a=x+ux*i,b=z+uz*i
   if(cameraBlock(a,b,ground+2.46,.535)){nearest=i;break}
  }
  cost+=max(0,min(target*.51,28)-nearest)*2.61
  for(let i=1;i<=9;i++)if(cameraBlock(x-ux*i,z-uz*i,ground+3.013,.55)){cost+=min(14,(10-i)*2.4);break}
  for(let i=2;i<range-3;i+=1.1){
   let k=i/range
   if(cameraBlock(lerp(x,p.x,k),lerp(z,p.z,k),lerp(ground+2.5,toY,k),.29,p.num)){cost+=i<6?56:28;break}
  }
  if(cost>=score)return
  let look=clamp(atan2(max(1.55,p.h*.379)-ground-2.46,max(7,nearest)),-.16,.53)
  // Prefer a clear view around the subject as well as the exact centre.
  // A nearby canopy or lamp can hide the whole doorway in portrait mode.
  let slope=Math.tan(look)
  for(let t of [0,-.155,.155,-.33,.33]){
   let ax=ux-uz*t,az=uz+ux*t
   for(let u=1.24,far=min(range-.4,19);u<far;u+=1.08){
    let X=x+ax*u,Z=z+az*u,Y=ground+2.46+u*slope
    if(cameraBlock(X,Z,Y,.56)){
     if(cameraBlock(X,Z,Y,.56,p.num))cost+=(t===0?18:abs(t)<.2?9:4)*min(1.5,12/u)
     break
    }
   }
   if(cost>=score)return
  }
  if(cost<score){score=cost;best=facePlace(p,x,z,ground);best.pitch=look}
 }
 consider(from.x,from.z,from.y,0)
 for(let l of nav.lines){
  let t=clamp(((p.x-l.x)*l.dx+(p.z-l.z)*l.dz)/(l.dx*l.dx+l.dz*l.dz),0,1)
  let vx=l.x+t*l.dx,vz=l.z+t*l.dz
  if(hypot(p.x-vx,p.z-vz)>target*2.3)continue
  let d=hypot(l.dx,l.dz)
  for(let k=-6;k<=6;k++){
   let u=clamp(t+k*target/(5*d),0,1)
   consider(l.x+u*l.dx,l.z+u*l.dz,lerp(l.y,l.b,u),1)
  }
 }
 return best||streetStart()
}
function buildMiniature(){
 if(current.mini)return current.mini
 let c=canvas(1650),g=c.getContext('2d'),s=c.width/current.texSize
 g.drawImage(current.texture.image,0,0,c.width,c.height)
 g.setTransform(s,0,0,s,c.width/2-s*current.cx,c.height/2-s*current.cz)
 g.lineCap='round';g.lineJoin='round'
 for(let r of roads){
  g.beginPath();for(let [x,z] of r.ps)g.lineTo(x,z)
  g.lineWidth=r.w;g.strokeStyle=r.type===2?'#fff2c5':'#fff7df';g.stroke()
 }
 for(let p of spots)for(let [x,z,y,w,d,h,a,b] of p.boxes||[]){
  if(y>3||w*d<2||h<1.4)continue
  g.save();g.translate(x,z);g.rotate(-atan2(b,a))
  g.fillStyle=({'古建':'#aa5740','生活':'#c28950','教学':'#9d6b57','运动':'#647887','校门':'#4d6759'})[p.cat]||'#836758'
  g.fillRect(-w,-d,w*2,d*2);g.restore()
 }
 current.mini=c;return c
}
function drawWalkMap(o){
 let c=$('miniMap'),g=c.getContext('2d'),l=c.width,r=l/2
 let m=buildMiniature(),factor=m.width/current.texSize,scale=l/196
 g.fillStyle='#81b2b4';g.fillRect(0,0,l,l)
 g.save();g.translate(r,r);g.scale(scale,scale);g.translate(-o.x,-o.z)
 g.beginPath();for(let [x,z] of current.border)g.lineTo(x,z)
 g.closePath();g.clip()
 g.drawImage(m,current.cx-current.texSize/2,current.cz-current.texSize/2,current.texSize,current.texSize)
 if(o.trail){
  g.beginPath();for(let p of o.trail.pts)g.lineTo(p.x,p.z)
  g.lineWidth=5;g.strokeStyle='#fffbee';g.stroke();g.lineWidth=3;g.strokeStyle='#047568';g.stroke()
 }
 g.restore()
 g.save();g.translate(r,r);g.rotate(o.yaw)
 let cone=g.createRadialGradient(0,0,14,0,0,r)
 cone.addColorStop(0,'#0d5244ac');cone.addColorStop(1,'#0d524400');g.fillStyle=cone
 g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-H-.61,-H+.61);g.fill()
 g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#fffcf5';g.fillStyle='#0b514b'
 g.beginPath();g.moveTo(0,-23);g.lineTo(16,14);g.lineTo(0,9);g.lineTo(-16,14);g.closePath()
 g.stroke();g.fill();g.restore()
 let nearest=spots.reduce((a,p)=>hypot(o.x-p.x,o.z-p.z)<hypot(o.x-a.x,o.z-a.z)?p:a,spots[0])
 // At a selected viewpoint the nearest centre can be the building behind us.
 let atStart=by[o.id]&&o.initial&&hypot(o.x-o.initial.x,o.z-o.initial.z)<5.5
 let msg=atStart?'起点 · '+by[o.id].short:bridgeLevel(o.x,o.z,o.y)>=0?(current.quayDecks&&o.z>216?'葑门桥':current.quayDecks&&o.z>180?'外城河步道':'东吴桥'):nearest.short+'附近'
 if(o.trail)msg='前往'+by[o.trail.to].short
 if($('nearby').textContent!==msg)$('nearby').textContent=msg
 let k=round(o.yaw*4/PI)
 $('bearing').textContent=['北','东北','东','东南','南','西南','西','西北'][(k%8+8)%8]
}

// Small student with an ochre campus rucksack. Limb transforms pivot at the
// shoulders and hips, so feet and hands remain attached throughout each stride.
function makeWalker(){
 if(current.student)return current.student
 const model=new T.Group(),coat=0x1c8377,trim=0x125c5b,pants=0x2c4856,hair=0x432e2b,skin=0xf7b384,sole=0x6b4837
 const pose=(x,y,z,parts)=>{
  let cube=[]
  for(let [u,v,b,w,h,d,col,kind=0] of parts)cube.push(u,b,v,w,d,h,col,kind,.62,0,0)
  let mesh=blocksMesh(cube)
  mesh.position.set(x,y,z);mesh.layers.set(1);model.add(mesh)
  return mesh
 }
 let torso=pose(0,0,0,[
  [0,1.52,0,1.01,1.02,.68,coat],[0,1.09,0,1.03,.19,.73,trim],[0,1.9,0,1.1,.25,.76,0x3ea391],
  [0,1.83,-.358,.3,.51,.07,ivory],[0,1.88,-.4,.11,.29,.052,0xffb735],[0,2.01,0,.51,.34,.46,skin],
  [0,1.9,.41,1.02,.29,.34,trim],[0,1.87,.49,.74,.32,.31,coat],
  [0,1.46,.531,.96,.92,.47,0xae5c22],[0,1.51,.58,.89,.89,.48,0xf0a333],
  [0,1.65,.83,.95,.31,.11,0xffc558],[0,1.57,.888,.19,.21,.075,0xaa4e26],[0,1.34,.813,.67,.22,.12,0xc8711e],
  [0,1.37,.863,.61,.2,.094,0xf7a935],[0,1.76,.9,.28,.088,.045,0xffffd7],
  [0,1.99,.528,.4,.11,.12,0x94502b]
 ])
 for(let s of duo)pose(0,0,0,[
   [s*.392,1.68,-.368,.125,.65,.091,0x884525],[s*.392,1.92,.02,.127,.2,.835,0xa24c23],
   [s*.494,1.18,.526,.15,.36,.3,0xcd721f],[s*.5,1.43,.54,.149,.22,.22,s>0?0x72bbc4:0xffcb57]
 ])
 let head=pose(0,2.1,0,[
  [0,.389,-.03,1.02,.8,.89,skin],[0,.717,0,1.16,.45,1.02,hair],
  [0,.886,.02,1.032,.247,.916,0x4c342e],[0,.992,.13,.72,.113,.48,hair],
  [0,.45,.325,1.132,.637,.43,hair],[0,.186,.39,.91,.247,.24,hair],
  [-.27,.515,-.503,.43,.245,.117,hair],[.288,.587,-.509,.51,.205,.127,hair],
  [-.083,.538,-.51,.2,.39,.12,hair],[.154,.78,.514,.543,.113,.058,0x65483a],
  [.152,.98,.274,.178,.231,.23,hair],[.284,1.093,.22,.21,.099,.12,hair],
  [-.138,.25,-.497,.112,.176,.057,0x222731],[.285,.25,-.497,.112,.176,.057,0x222731]
 ])
 let legs=[],arms=[]
 for(let s of duo){
  legs.push(pose(s*.247,1.13,0,[
   [0,-.484,0,.441,.933,.535,pants],[0,-.874,.012,.455,.135,.543,0x567079],
   [0,-.972,-.066,.47,.184,.681,0xf7efce],[0,-1.077,-.08,.484,.102,.705,sole],
   [0,-.957,.23,.474,.111,.122,0xec833e]
  ]))
  arms.push(pose(s*.641,1.928,0,[
   [0,-.315,0,.317,.753,.477,coat],[0,-.628,0,.33,.155,.49,trim],[0,-.79,-.03,.289,.28,.36,skin],
   [0,-.404,0,.322,.075,.482,0xf4e5b9]
  ]))
 }
 const shadow=new T.Mesh(new T.CircleGeometry(.93,14),new T.MeshBasicMaterial({transparent:true,opacity:.34,color:0x27271a,depthWrite:false}))
 shadow.rotation.x=-H;shadow.layers.set(1)
 // 保留背包和发梢的轮廓，缩窄肩宽，脚底仍是旋转中心。
 model.scale.set(.605,.804,.654)
 shadow.scale.setScalar(.654)
 world.add(model,shadow)
 current.student={model,torso,head,legs,arms,shadow,normal:V(0,1,0),flat:V(0,0,1)}
 return current.student
}
function animateStudent(o){
 let {model,head,arms,legs,shadow,normal,flat}=current.student
 model.visible=shadow.visible=o.third&&o.boom>2.08
 if(!model.visible)return
 let stride=sin(o.beat)*o.power,bob=abs(sin(o.beat))*o.power
 // Keep shoes on the grade, independently of camera smoothing.
 normal.set(0,1,0)
 let onDeck=bridgeLevel(o.x,o.z,o.y,normal)>=0
 if(!onDeck){
  const {x,z}=o,dx=landHeight(x-.48,z)-landHeight(x+.48,z),dz=landHeight(x,z-.48)-landHeight(x,z+.48)
  if(dx*dx+dz*dz<.247)normal.set(dx,.96,dz).normalize()
 }
 model.position.set(o.x,(onDeck?o.y:o.alt)+.072*bob,o.z)
 shadow.quaternion.setFromUnitVectors(flat,normal)
 model.rotation.y=-o.facing
 head.rotation.x=clamp(o.pitch*.63,-.24,.27)
 head.rotation.y=clamp(o.facing-o.yaw,-.47,.47)
 shadow.position.set(o.x,o.y+.048,o.z)
 for(let j=0;j<2;j++){
  legs[j].rotation.x=(j?1:-1)*stride*.515
  arms[j].rotation.x=(j?-1:1)*stride*.468+.065
 }
}
// Urban light reflected by the air on the late-night waterfront. Gradually
// return to the campus sky when walking inland, before dusk and in fog.
function waterfrontDusk(){
 const m=skyData,o=walkState
 if(site!==0||!o||!m||m.night<=0)return 0
 const banks=fade(o.x,88,144)*(1-fade(o.x,218,284))*fade(o.z,-565,-241)*(1-fade(o.z,243,320))
 const late=m.hr<12?1-fade(m.hr,4,6):fade(m.hr,19.25,22.211)
 return m.night*banks*(.286+.714*late)*(skyType===4?.46:1)
}
function walkSky(g,t){
 let o=walkState,m=skyData,F=D/(2*Math.tan(walkCam.fov*PI/360))
 let tilt=o.camTilt||0,horizon=D/2+F*Math.tan(tilt),b=max(2,round(D/252))
 let topCol=m.c[0],baseCol=m.c[1],mist=blendColor(baseCol,m.c[2],.43)
 const city=waterfrontDusk()
 topCol=blendColor(topCol,0x111119,city)
 baseCol=blendColor(baseCol,0x2a282a,city)
 mist=blendColor(mist,0x453e3e,city)
 let grad=g.createLinearGradient(0,horizon-D*1.06,0,horizon+D*.28)
 grad.addColorStop(0,hx(topCol));grad.addColorStop(.46,hx(topCol));grad.addColorStop(.72,hx(baseCol))
 grad.addColorStop(.801,hx(mist));grad.addColorStop(1,hx(blendColor(baseCol,0x498887,.69)))
 g.fillStyle=grad;g.fillRect(0,0,W,D)
 const projected=(a,alt)=>{
   let delta=a-o.yaw,u=cos(delta),y=Math.tan(alt),f=u*cos(tilt)+y*sin(tilt)
   return f<.04?[-5000,-5000]:[round(W*.5+F*sin(delta)/f),round(D*.5-F*(y*cos(tilt)-u*sin(tilt))/f)]
 }
 // The light dome follows the distant streets in world space.
 if(city>.01){
  for(const [x,z,width,k] of [[153,344,.667,.394],[194,-716,.617,.243]]){
   const [cx,cy]=projected(atan2(x-o.x,o.z-z),.029)
   if(cx< -W||cx>2*W)continue
   const r=F*width,grad=g.createRadialGradient(cx,cy,0,cx,cy,r)
   grad.addColorStop(0,cssAlpha(z>0?0xffdcba:0xbfc9d6,k*city))
   grad.addColorStop(.427,cssAlpha(z>0?0xf8dccc:0xb3b9c1,k*.38*city))
   grad.addColorStop(1,cssAlpha(0xeeb995,0))
   g.fillStyle=grad;g.fillRect(cx-r,cy-r,r*2,r*2)
  }
 }
 let saved=seed;seed=8291
 if(m.night>.2)for(let i=0;i<520;i++){
  let [x,y]=projected(ran()*TAU,.072+ran()*1.453)
  g.fillStyle=cssAlpha(0xfffbcb,(.49+.36*sin(i+t))*m.night*(1-m.cloudy)*(1-.95*city));g.fillRect(x,y,b,b)
 }
 if(m.cloudy<.75){
  let a=atan2(m.v.x,-m.v.z),e=Math.asin(clamp(m.v.y,-1,1))
  if(m.night>.5){a+=PI;e=-e}
  let [x,y]=projected(a,e),R=12*b
  if(x>=-R*4&&x<=W+R*4&&y<horizon){
   let grad=g.createRadialGradient(x,y,b,x,y,R*4)
   grad.addColorStop(0,cssAlpha(0xffffdb,.72*(1-m.cloudy)));grad.addColorStop(1,cssAlpha(0xffcb83,0))
   g.fillStyle=grad;g.fillRect(x-4*R,y-4*R,8*R,8*R)
   g.fillStyle=cssAlpha(0xfff3c1,.91)
   for(let j=-9;j<=9;j++){let k=round(sqrt(85-j*j));g.fillRect(x-k*b,y+j*b,2*k*b,b)}
  }
 }
 for(let i=0;i<32;i++){
  let [x,y]=projected((i*.193+ran()*.136+t*.00187)%TAU,.09+ran()*.76)
  let r=(1+round(ran()*2))*b
  if(x<-r*50||x>W+r*50)continue
  g.fillStyle=cssAlpha(m.cloud,(m.night>.6?.15:.68)*(.75+.14*sin(i))*(1-.86*city))
  for(let [u,v,w,h] of [[-16,0,37,2],[-10,-3,23,3],[-5,-6,13,3],[-2,-7,8,1],[13,-2,4,2],[-19,1,3,1]])g.fillRect(x+u*r,y+v*r,w*r,h*r)
 }
 seed=saved
 // A low pixel skyline beyond the illustrative edge of the island.
 if(horizon>0&&horizon<D*1.36)for(let j=0;j<2;j++){
  let bw=b*6,jump=floor(o.yaw*F/bw),f=o.yaw*F-jump*bw
  for(let i=-1;i<W/bw+2;i++){
   let k=i+jump,h=b*round((j?6:10)+sin(k*.6)*3+sin(k*13.2+j)*3),x=i*bw-round(f)
   h*=1-.818*city
   g.fillStyle=cssAlpha(blendColor(j?0x4e8180:0x87adb5,j?0x292732:0x655851,city),(j?.45:.34)*(1-m.cloudy*.64))
   g.fillRect(x,horizon-h,bw,h+10*b)
  }
 }
}
