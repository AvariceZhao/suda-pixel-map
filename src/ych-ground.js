// 阳澄湖校区的林荫道、湖畔与苗圃。坡脚略埋入所在的地面，避免共面闪烁。
// 用既有地表 UV 保留树影、季节、落叶和积雪，以网格的轮廓与法线表现地势。
function yangchengLandform(){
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
 function tuft(x,z,y,h,i){
  // 叶片从土里穿出来。冬季由已有草叶材质隐藏，土坡保留。
  B(x,z,y-.106,.248,.216,h+.084,0x719345,38,0,.283*i)
  B(x+.113*cos(i),z+.114*sin(i),y-.054,.121,.146,h*1.214+.033,0x9bb64e,38,0,-.57*i)
 }
 // 泥肩的小土块带尖尾与两道不同的侧坡，底边没入大坡。每一簇草高低、宽窄不同。
 function clod(x,z,y,w,d,h,a,c=0x8c754c,rim=0x726142){
  const p=(u,v,k=foot)=>[x+(u*cos(a)*w+v*sin(a)*d),z+(-u*sin(a)*w+v*cos(a)*d),k]
  const q=.817+.141*cos(3.9*a+.172*x),m=c?[[rim,10],[c,10],[rim,10]]:[]
  loft([[p(-.677,-.53),p(-.867,-.268),p(-.991,.236),p(-.73,.64)],
   [p(-.309,-.983),p(-.354,-.285,y+h*q),p(-.302,.254,y+h*.911),p(-.213,.952)],
   [p(.275,-.928),p(.269,-.231,y+h*.942),p(.311,.156,y+h),p(.316,.771)],
   [p(.672,-.621),p(.984,-.349),p(.86,.324),p(.728,.533)]],m)
 }
 function rush(x,z,y,h,j){
  const n=3+abs(j%3),c=[0x64823a,0x8ca442,0x789645,0xb0ba5c,0x889933]
  for(let i=0;i<n;i++){
   const a=2.368*i+j,r=i?.154+.052*sin(j*1.43+i*.732):0
   B(x+r*sin(a),z+r*cos(a),y-.2,.086+.054*(1+sin(2.2*i+j)),.107+.044*(1+cos(i-j)),
    .205+h*(i?.672+.33*sin(7.94*i+j):1.1),c[i],38,0,-a)
  }
 }
 // 西门到图书馆的林荫道。校方航拍 193、219.53 秒可见道路两侧高树和横向减速带。
 // 树池之间的土垄在行政楼支路和两个路口分别收低。
 // 取已经生成的树干，保留原有的行距随机量。根部向路缘探出时，把树池也跟着向外挑。
 const pits=[]
 for(let i=0;i<boxes.length;i+=11){
  const x=boxes[i],z=boxes[i+1]
  if(x< -269||x> -146||abs(z+6)<7.24||abs(z+6)>8.79||boxes[i+7]!==0)continue
  const w=boxes[i+3],h=boxes[i+5]
  if(w<.55||w>1.09||abs(w-boxes[i+4])>.001||h<2.8||boxes[i+2]>h*.5+.01)continue
  pits.push([x,z,z< -6?-1:1])
 }
 function plantingStrip(x0,x1,side,depth){
  const len=x1-x0,n=ceil(len/1.738),rows=[],z0=-6+side*7.391
  groundKeep((x0+x1)*.5,z0+side*.5*depth,len,depth)
  const located=pits.filter(([x,z,s])=>s===side&&x>x0-1.233&&x<x1+1.233).map(([x])=>x)
  const section=[]
  for(let j=0;j<=n;j++){
   let x=x0+len*j/n
   if(j===0||j===n||located.every(u=>abs(x-u)>1.653))section.push(x)
  }
  for(let u of located)for(let d of [-1.402,-.941,.941,1.402]){
   const x=u+d
   if(x>x0+.088&&x<x1-.088)section.push(x)
  }
  section.sort((a,b)=>a-b)
  for(let [j,x] of section.entries()){
   const t=fade(min(x-x0,x1-x),1.676)
   const cut=located.some(u=>abs(u-x)<1.09)
   const w=.646+.167*cos(.783*x+side),h=.369+.073*sin(.509*x+side)+.034*cos(.847*x)
   const at=(v,y)=>[x,z0+v*side,lerp(foot,cut&&v<1.544?foot:y,t)]
   rows.push([at(0,foot),at(.029,.106),at(.241,.155),at(.311,.106),at(.502,.138),
    at(.73+w*.516,h*.749),at(depth*.461,h),at(depth*.72,h*.687),at(depth,foot)])
   if(!cut&&j%4===1&&t>.95)tuft(x,z0+side*(.73+w*.516),h*.731,.204+.047*sin(j),j)
  }
  loft(rows,[edge,cap,edge,soil,topsoil,grass,grass,grass])
  // 石条的直缝与树间零星的小块裸土。
  for(let x=x0+2.486;x<x1-1.556;x+=2.448){
   if(located.every(u=>abs(x-u)>1.438))B(x,z0+.137*side,.098,.039,.198,.063,0x807968,6)
  }
 }
 plantingStrip(-262.774,-247.171,-1,4.918)
 plantingStrip(-236.799,-217.178,-1,4.894)
 plantingStrip(-262.774,-217.178,1,5.331)
 for(let s of duo)plantingStrip(-187.117,-145.411,s,5.864)
 for(let [j,[x,z,s]] of pits.entries()){
  // 临近灯座的两棵向内收边。行政楼路口的小树池也在铺装边界内收口。
  const edge=abs(z+6),close=s<0&&(abs(x+172.456)<.1||abs(x+147.927)<.1)
  let a=max(6.508,edge-1.096),b=max(8.493,edge+.93)
  const side=close?.861:1.086
  const front=-6+s*a,back=-6+s*b,middle=(front+back)/2
  const left=max(x-side,x< -267?-268.955:s<0&&abs(x+238.173)<.2?-238.365:-1000)
  const right=x+side,mid=(left+right)/2,span=right-left
  const h=.279+.014*sin(j*2.34),c=j%3?0xb5afa1:0xc4b9a3
  groundKeep(mid,middle,span+.043,b-a+.018)
  B(mid,middle,-.079,span+.013,b-a+.196,.17,0x716b5b,12)
  B(mid,front,.081,span,.186,h-.081,c,12)
  B(mid,back,.081,span,.186,h-.046,c,12)
  for(let q of duo)if(q>0||left<x-.422)B(mid+q*(span*.5-.095),middle,.081,.19,b-a-.185,h-.055,0xc8bdab,12)
  const rows=[]
  for(let q of [-1,0,1]){
   const v=q<0?front+s*.053:q>0?back-s*.053:z
   rows.push([[left+.148,v,.141],[mid-.151*span,v,q===0?.287:.169],[mid+.152*span,v,q===0?.295:.158],[right-.148,v,.159]])
  }
  loft(rows,[soil,topsoil,[0x725832,10]])
  let q=left>x-.841||j%2?1:-1
  tuft(mid+q*(span*.5-.354),z-s*.472,.163,.234+.061*sin(j),j)
  if(left<=x-.81)B(mid-q*(span*.5-.327),z+s*.368,.105,.239,.263,.147,0x977648,10,0,.63*j)
 }
 // 减速带两端留出排水口，断面中间隆起，两侧肩部落到路面之下。
 function hump(x,z,pitch){
  const shoulder=[[-.291,foot],[-.202,.059],[-.11,.101],[.11,.101],[.202,.059],[.291,foot]]
  const rubber=[0x383a38,6],ochre=[0xc39b51,6]
  for(let i=-12;i<=12;i++){
   const out=abs(i)===12,paint=out||i%2===0?rubber:ochre
   let u=z+i*pitch,d=pitch*.5
   const row=sign=>shoulder.map(([a,h])=>[x+a,u+sign*d,out&&sign*i>0?foot:h])
   loft([row(-1),row(1)],[rubber,paint,paint,paint,rubber])
   if(!out&&i%2!==0)B(x,u,.096,.115,.232,.014,0xf0c666,6)
  }
 }
 groundKeep(-157.3,-6,2.5,12)
 hump(-157.3,-6,.446)
 // 球场北面草甸，沿树下分出浅浅的磨损带。侧方树下缓缓收坡，避开南面的球场围网。
 {
  const x0=-265.424,x1=-219.284,rows=[]
  groundKeep((x0+x1)*.5,33.454,x1-x0,46.448)
  for(let j=0;j<=22;j++){
   const x=lerp(x0,x1,j/22),t=fade(min(x-x0,x1-x),4.5)
   const z=45.773+.087*(x+242.1)+.537*sin(x*.32),w=.738+.169*cos(x*.59)+.084*sin(2.656*j)
   const h=.539+.125*sin(x*.29)+.07*cos(x*.607)
   const p=(v,y)=>[x,v,lerp(foot,y,t)]
   rows.push([p(10.23,foot),p(13.74,.23),p(19.12+.9*sin(x*.411),h),
    p(24.881,h*.91),p(29.066,h*.41),p(33.941,h*.681),p(38.435,h*.797),
    p(z-2.202,.283+.09*cos(1.338*j)),p(z-w,.195+.076*sin(j*.772)),p(z-.415+.071*sin(j),.058),p(z+.329+.126*sin(j*2),.035),
    p(z+w,.164+.061*cos(j)),p(z+2.097,.341+.086*sin(j)),p(52.514,.406),p(55.241,.147),p(56.678,foot)])
   if(t>.98){
    const q=sin(1.836*j)>0?1:-1
    clod(x,z+q*(w+.162),.19,.918+.257*sin(j),.38+.14*cos(2*j),.073+.082*abs(sin(j)),.23*cos(j),0x838d42,0x867949)
    if(j%3!==1)rush(x-.184,z+q*w,.162,.256+.15*sin(j),j)
    if(j%2===0)rush(x+.605,z-q*(w+.936),.237,.41+.112*cos(j),j+2)
   }
  }
  loft(rows,[grass,grass,grass,grass,grass,grass,grass,grass,[0x9a955a,10],[0xb7a378,10],[0x9d9655,10]])
 }
 // 中轴线花坛。实拍俯视里折线两侧有六座椭圆地被，四角各内收成一块红砖。
 {
  groundKeep(-86.582,-6,46.792,28.546)
  const ribbon=[[-109.319,-6.841],[-105.042,1.188],[-98.367,-14.762],[-89.89,1.602],[-82.818,-14.429],[-75.507,1.816],[-68.691,-14.317],[-63.834,-5.091]]
  function clearance(x,z){
   let gap=9
   for(let j=1;j<ribbon.length;j++)gap=min(gap,distLine(x,z,...ribbon[j-1],...ribbon[j]))
   return gap
  }
  for(let [x,z,a] of [[-105.21,-11.633,-.258],[-98.246,-.874,.174],[-90.018,-10.485,-.055],[-82.654,-.476,.014],[-75.59,-10.601,-.069],[-69.68,-.921,.243]]){
   const rows=[]
   for(let i=0;i<=24;i++){
    const t=(i%24)*PI/12,u=2.21*cos(t),v=3.594*sin(t)
    const dx=u*cos(a)+v*sin(a),dz=v*cos(a)-u*sin(a)
    // 靠近浅色地被的土边按余量逐段压低。
    const room=fade(clearance(x+dx*1.111,z+dz*1.111)-.66,1.064)
    const h=(.167+.019*sin(5*t+x))*(.33+.67*room)
    const p=(r,y)=>[x+dx*r,z+dz*r,y]
    rows.push([p(.774,foot),p(.925,h),p(1.011,h*1.28),p(1.092,h*.762),p(1.112,h*.722),p(1.139+.193*room,foot)])
   }
   loft(rows,[topsoil,soil,topsoil,[0x627437,10],grass])
  }
  // 折角取两条等距线的交点，避免两条斜带叠在一起。
  const normals=[]
  for(let i=1;i<ribbon.length;i++){
   let [x,z]=ribbon[i-1],[u,v]=ribbon[i],d=hypot(u-x,v-z)
   normals.push([(v-z)/d,(x-u)/d])
  }
  const zig=[]
  for(let i=0;i<ribbon.length;i++){
   const [x,z]=ribbon[i],a=normals[max(0,i-1)],b=normals[min(normals.length-1,i)]
   const scale=1/(1+a[0]*b[0]+a[1]*b[1])
   let dx=scale*(a[0]+b[0]),dz=scale*(a[1]+b[1])
   function bed(q,r,m,w,h){
    const p=(s,y)=>[q+s*m,r+s*w,y]
    const g=h===foot?foot:.118+.024*cos(q*.613)
    const e=h===foot?0:.074*sin(q*1.623+r*1.819)
    zig.push([p(-.815+e,foot),p(-.566+e,g),p(-.319+e,h),p(.262+e,h*.916),p(.588+e,g),p(.794+e,foot)])
   }
   bed(x,z,dx,dz,i===0||i===normals.length?foot:.261+.038*sin(i))
   if(i<normals.length){
    let [u,v]=ribbon[i+1],n=floor(hypot(u-x,v-z)/2.274)
    for(let j=1;j<n;j++){
     let q=lerp(x,u,j/n),r=lerp(z,v,j/n)
     bed(q,r,b[0],b[1],.239+.058*sin(i*2+j*1.677))
    }
    const steps=round(hypot(u-x,v-z)/.94),angle=atan2(z-v,u-x)
    for(let j=1;j<steps;j++){
     const a=.718*i+j*4.331,q=lerp(x,u,j/steps),r=lerp(z,v,j/steps),side=sin(a)>0?1:-1
     const t=.256*side
     B(q+t*b[0],r+t*b[1],.065,.787+.185*sin(1.24*a),.523+.163*cos(2.753*a),
       .221+.068*sin(1.73*a),[0xbdc85d,0xb1c158,0xc4cf67,0x9caf53][(i+j)%4],pine,0,angle+.19*cos(a))
     B(q-t*b[0],r-t*b[1],.065,.713+.219*cos(a),.464+.142*sin(1.34*a),
       .239+.081*cos(a*2.121),[0x9fb951,0xc6cc70,0xb4c161][(i+j)%3],pine,0,angle+.24*sin(a))
     if(j%3===2){
      clod(q+.671*side*b[0],r+.671*side*b[1],.099,.681,.409,.107+.042*sin(a),angle,0x80893f,0x6a7735)
      rush(q+.583*side*b[0],r+.583*side*b[1],.134,.134+.059*cos(a),i+j)
     }
    }
   }
  }
  loft(zig,[[0x77853b,10],[0x99ab47,10],[0xb3c55c,10],[0x94a240,10],[0x736636,10]])
  for(let s of duo){
   // 石压边做成短段，端头在两边的绿篱开口处收住。
   for(let i=-7;i<=7;i++)B(-86.582+2.762*i,-6+s*14.112,-.012,2.734,.191,.189,i%3?0xb5a58a:0xbdad92,12)
   for(let q of duo){
    for(let i=0;i<4;i++)B(-86.582+s*23.116,-6+q*(3.064+2.534*i),-.012,.196,2.509,.184,i%2?0xb9ad9b:0xc5b599,12)
    for(let j of duo)for(let i of duo)B(-86.582+s*21.975+.573*j,-6+q*13.187+.503*i,-.013,1.123,.977,.084,(s+i*q>0?0xa87761:0xb58168),6)
   }
  }
 }
 // 斜路以东九片苗圃。垄与垄之间下沉为浅沟，树穴低于两旁的小土肩。
 // 断面与 yGroveAndBridge 的株距共用同一坐标，不挪动树木或改变随机序列。
 function beds(x,z,n,m,step,end=Infinity){
  groundKeep(x,z,step*n+.336,step*m+.636)
  for(let i=0;i<n;i++){
   const tx=x+step*(i-(n-1)*.5),rows=[]
   const phase=.31*tx+.24*z
   for(let j=0;j<=m+1;j+=.5){
    const a=z+step*clamp(j-.5-m*.5,-m*.5,m*.5)
    if(j%1!==0&&(j<1||j>m||abs(a-48.54)>26||a>end-3.4))continue
    const tz=a>end-1.27?end:a,t=j===0||j===m+1||tz===end?0:1
    const damp=.821+.159*sin(.72*j+phase)+.125*cos(1.31*j)
    const h=(.383+.061*(i%3))*damp
    const r=.051*sin(.426*tz+phase),s=.033*cos(.237*tz-phase)
    const p=(u,y)=>[tx+u*step,tz,lerp(foot,y,t)]
    // 两邻垄共用一条蜿蜒的沟底，窄的一侧留一段露土陡坎。
    const cut=q=>.039*sin(q*1.711+.295*tz)+.025*cos(q*1.953-.418*tz)
    const l=i?-.5+cut(i):-.5,d=i+1<n?.5+cut(i+1):.5
    rows.push([p(l,i?.017:foot),p(l+.105+s,h*(.816+.142*sin(j+phase))),
     p(-.211+r,h),p(-.039,h*(.517+.144*sin(j*3))),p(.177+r,h*1.083),
     p(d-.149+s,h*.682),p(d,i+1<n?.017:foot)])
    if(tz===end)break
    if(t){
     // 露土集中在槽沿与局部缺口。杂色和脚边的湿土都跟随弯曲的真实断面。
     const a=2.308*j+phase,q=tx+step*(l+.106+s)
     // 借原草面上的明暗留几颗土色像素，避免在斜面近端产生一整片横切的黄斑。
     if(sin(1.386*a)>-.3){
      for(let f=0;f<5;f++){
       const j=a+f*2.223
       rect(q-.277+.173*cos(j),tz+.544*sin(1.374*j),.245+.094*cos(j*2),.211+.098*sin(j),
        f%2?'#88904d70':'#8d9c5966',.673*sin(j))
      }
     }
     if(abs(tz-48.54)<61&&cos(a)>.411){
      clod(q,tz,h*.755,.727+.128*sin(a),.846+.131*cos(a),.089+.059*abs(sin(a)),.158*cos(a),0)
      rush(q+.158,tz,h*.753,.224+.083*cos(a),2*j+i)
     }
     if(abs(tz-48.54)<44&&sin(a)>.424)tuft(tx+step*(.173+r),tz,h,.214+.108*sin(i+j),i+j)
    }
   }
   loft(rows,[])
  }
 }
 for(let one of [
  [237.588,-18.628,5,14,6.237,11.633],[273.846,-16.971,4,13,6.253,14.173],
  [230.926,23.772,5,4,6.031],[268.039,26.813,6,4,6.278],
  [209.677,80.311,5,7,6.457],[246.124,89.829,4,10,6.461],
  [275.091,103.32,3,13,6.634],[217.744,149.671,6,8,6.534],[253.014,168.774,3,8,6.211]
 ])beds(...one)
 // 穿过林带的是土路。两道轮印略低，中脊细，两侧为草边和砂土肩。
 {
  const x0=193.934,x1=291.646,rows=[]
  groundKeep((x0+x1)*.5,48.54,x1-x0+.087,6.563)
  for(let i=0;i<=56;i++){
   const x=lerp(x0,x1,i/56),t=fade(min(x-x0,x1-x),5.762)
   const z=48.54+.119*cos(.21*x)+.12*sin(.783*i),a=.318+.11*sin(.41*x)+.091*cos(.913*x)
   const b=.327+.104*cos(.521*x)+.086*sin(.714*x)
   const left=1.799+.173*sin(i*1.017)+.118*sin(i*2.821),right=1.93+.284*sin(i*1.383)
   const p=(s,y)=>[x,z+s,lerp(foot,y,t)]
   rows.push([p(-3.071,foot),p(-left-.463,a*.786),p(-left,a+.036),
    p(-1.289+.119*cos(i),.131+.063*sin(i)),p(-.864+.052*cos(i),.036),p(-.565,.024),p(-.317+.076*sin(i),.097),
    p(.016,.149+.055*cos(i)),p(.362+.084*cos(i),.084),p(.58,.026),p(.903+.078*sin(i),.041),
    p(1.269+.201*sin(i*2.26),.122+.055*cos(i)),p(right,b),p(right+.442,b*.809),p(3.036,foot)])
   if(t<.98)continue
   for(let q of duo){
    const u=2.381*i+q*1.914,v=q<0?-left:right,h=q<0?a:b
    const w=z+v-q*.119
    rect(x,w,.988+.563*cos(u),.513+.157*sin(u),sin(u)>.213?'#9b9957':'#ae945f',.492*sin(u),.171)
    if(cos(u)>-.34){
     clod(x,w,h*.935,.704+.236*sin(1.576*u),.417+.158*cos(u),.082+.039*sin(u),.261*sin(u),0)
     if(cos(2.62*u)>-.373)rush(x+.083,w,h-.012,.263+.106*cos(u),i+q)
    }
    // 靠轮印一侧的碎土短而散，间或一两块碎石露在细土中。
    for(let j=0;j<2;j++){
     let p=u+j*2.518
     if(sin(p*2)<.12)continue
     const d=1.158+.126*sin(p),w=.17+.061*cos(p*1.796)
     B(x+.464*sin(p*1.9),z+q*d,.011,w*1.387,w,.108+.052*abs(sin(p*1.763)),
      j?0x9d8558:0x8c7452,10,0,.816*sin(p))
    }
   }
   if(sin(i*1.452)>.524){
    clod(x,z,.142,.788,.308,.044+.022*cos(i),.144*cos(i),0xaba06b,0xb6a778)
    if(i%2)tuft(x,z,.17,.126+.041*cos(i),i)
   }
  }
  loft(rows,[])
 }
 // 石板弯道沿用原步道的二次转角和分缝位置，只把各块中部抬起。
 {
  const path=[[103.012,92.249],[119.776,87.14],[131.48,75.244],[138.477,55.027],[144.834,50.284],[156.031,48.54],[186.9391304348,48.54]]
  const pts=[path[0]],lengths=[0]
  function between(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]}
  for(let i=1;i<path.length-1;i++){
   const p=path[i],a=between(p,path[i-1],.251),b=between(p,path[i+1],.251)
   for(let j=0;j<=6;j++){
    const t=j/6
    pts.push(between(between(a,p,t),between(p,b,t),t))
   }
  }
  pts.push([180.35,48.54])
  for(let j=1;j<pts.length;j++)lengths.push(lengths[j-1]+hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]))
  const total=lengths[lengths.length-1],n=round(total/1.156),d=total/n
  function atDistance(t){
   let j=1
   while(j+1<pts.length&&lengths[j]<t)j++
   return between(pts[j-1],pts[j],(t-lengths[j-1])/(lengths[j]-lengths[j-1]))
  }
  function crossSection(t){
   const [x,z]=atDistance(t),a=atDistance(t-.337),b=atDistance(t+.337)
   const angle=atan2(a[1]-b[1],b[0]-a[0])
   return (s,y)=>[x+s*sin(angle),z+s*cos(angle),y]
  }
  const inside=[],outside=[]
  for(let j=3;j<n;j++){
   const t=j*d,p=crossSection(t),[x,z]=p(0,0)
   const fadeIn=fade(min(t-3*d,(n-1)*d-t),4.182)
   // 旧有浅缝留在每块石板边缘，石板的脊线微微错开，沿中线形成小路拱。
   if(j>=4){
    const u=t-d,h=.083+.009*sin(j)
    function slab(s,high){
     const q=crossSection(s),v=high?1:.275
     return [q(-1.417,.017),q(-.954,.019),q(.042,h*v),q(.96,.019),q(1.419,.018)]
    }
    loft([slab(u+.014,false),slab(u+.153,true),slab(t-.164,true),slab(t-.014,false)],[])
   }
   for(let sign of duo){
    const edgeRows=sign<0?inside:outside
    const h=(sign<0?.391:.493)+.077*cos(.48*t+sign)+.052*sin(.776*t)
    const width=(sign<0?4.126:4.319+1.351*fade(hypot(x-139.221,z-54.048),13.141))+.259*sin(.271*t)
    const a=(s,y)=>p(sign*s,lerp(foot,y,fadeIn))
    edgeRows.push([a(1.491,foot),a(1.622,.088),a(1.709,.098),a(1.848,.131),a(2.137,.197),a(width*.645,h),a(width*.845,h*.59),a(width,foot)])
    if(j%4===1&&fadeIn>.987){
     const q=p(sign*2.122,.153)
     tuft(...q,.209+.039*sin(j),sign*j)
    }
   }
   if(j%3===0){
    const a=atDistance(t-1.594),b=atDistance(t+1.594)
    groundKeep(x,z,4.379,12.711,atan2(a[1]-b[1],b[0]-a[0]))
   }
  }
  loft(inside,[edge,cap,soil,topsoil,grass,grass,grass])
  loft(outside,[edge,cap,soil,topsoil,grass,grass,grass])
 }
 // 三孔桥东北水岸，顺两段河边和转弯圆弧收坡。台阶状浅石沿用既有模型。
 {
  const r=18.383*.5,rows=[]
  const a=atan2(71.652-62,116-99.63),b=atan2(62-46,121.4-116)
  function bank(x,z,u){
   const j=rows.length
   const h=fade(min(j,21-j),2.6)
   const p=(d,y)=>[x+sin(u)*(r+d),z+cos(u)*(r+d),lerp(foot,y,h)]
   rows.push([p(.103,foot),p(.389,.118),p(.798,.169),p(1.81,.317),
    p(3.19,.404+.116*sin(j*.556)),p(4.486,.278),p(5.614,foot)])
   if(j%3===1&&h>.72)tuft(...p(1.044,.145),.248+.133*cos(j),j)
   if(j%2===0){
    const [tx,tz]=p(2.965,0)
    groundKeep(tx,tz,5.472,5.913,u)
   }
  }
  for(let i=0;i<=7;i++)bank(105.84+(116-105.84)*i/7,62+(116-105.84)*9.652/16.37*(1-i/7),a)
  for(let i=1;i<=5;i++)bank(116,62,lerp(a,b,i/5))
  for(let i=1;i<=9;i++)bank(116+5.4*i/9,62-16*i/9,b)
  loft(rows,[[0x797164,12],[0xb1a894,12],topsoil,[0x87984e,10],grass,grass])
 }

 // 校方航拍 182 秒。从弧形图书馆向水面依次是草坡、狭窄石道和浅色石岸。
 // 原有的压顶与分段弧墙分别取弦中点，坡脚和石道也跟着折线走。
 {
  const rows=[]
  for(let i=0;i<=36;i++){
   const t=(i*.5+2)*PI/24,inside=cos(PI/48),bend=i%2?1:inside
   const m=fade(min(i,36-i),2.081)
   const p=(r,y)=>[57+r*sin(t),-6-r*cos(t),lerp(foot,y,m)]
   const h=.421+.083*sin(.561*i)+.051*cos(i*1.286)
   rows.push([p(41.765,foot),p(42.174,.182),p(42.857,h*.925),p(43.543,h),
    p(44.209,h*.613),p(44.741,.191),p(44.911,.213),
    p(45.126*inside/bend,.133),p(47.284*inside/bend,.152),p(49.389/bend,.078),p(49.476/bend,foot)])
   if(i%2===1){
    let [x,z]=p(45.919,0)
    groundKeep(x,z,7.126,8.595,-t)
   }
   if(i%3===1&&m>.99)tuft(...p(43.762,h*.817),.243+.056*sin(i),i)
  }
  loft(rows,[topsoil,grass,grass,grass,grass,cap,edge,grass,grass,edge])
  // 朝水面探出的柳枝。根部嵌在土坡内，柳条的高度留出石道净空。
  for(let [j,angle] of [.574,1.049,1.756,2.236].entries()){
   const x=57+43.598*sin(angle),z=-6-43.598*cos(angle)
   at(x,z,PI-angle,()=>{
    let h=7.967+.538*sin(j*2.127)
    const bark=0x694938,m=crownRoot(.039,2.687,3.854,.432)
    soft(.131,2.679,7.267,6.937,.047,1.189)
    B(0,0,.014,.666,.654,2.76,bark)
    B(.069,.186,2.512,.595,.631,1.076,0x76523c)
    overheadBar(.047,.154,2.983,-.193,1.522,h-.735,.399,bark)
    B(0,2.664,h-.099,4.911,3.537,1.063,0xdcf3d5,leaf,.331)
    B(.045,2.581,h+.87,3.197,2.407,.588,0xf3f4e4,leaf,.443)
    for(let i=0;i<9;i++){
     let a=TAU*i/9+.336*j,tx=2.595*sin(a),tz=2.532+2.651*cos(a)
     let top=h+.172*sin(2.22*i+j),bottom=3.461+.565*sin(2.393*i+j)
     overheadBar(-.147,1.042,h-1.796,tx,tz,top-.453,.163,0x684431)
     B(tx,tz,top-1.071,1.992,1.753,1.574,0xe2ecda,leaf,.291+.15*cos(i))
     const u=tx+.349*sin(a),v=tz+.24*cos(a)
     B(u,v,bottom+.826,1.009,.827,top-bottom-1.271,0xeaf7dc,leaf,.34+.134*cos(i))
     B(u+.14,v+.151,bottom,.447,.462,1.747,0xd7eccf,leaf,.409)
     overheadBar(tx,tz,top-.467,u+.18,v+.14,bottom,.056,0x8d6740)
    }
    crownTips(m)
   })
  }
 }

 yangchengSquare()
}

// 阳澄湖冶金楼树院、工程训练中心钢棚门前和外街。
function yangchengSquare(){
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
 const slab=[0xc1b7a2,12],border=[0xb1aa99,12],dark=[0x746e63,12]
 // 小灌木与绿篱各有自己的一层低叶和一层不规则的新梢，避免庭院里的绿带过于平直。
 function tips(x,z,y,a,w,h,key,red=false){
  const m=sin(2.371*key),b=cos(3.842*key)
  const color=red?[0x7c4341,0x8f4c47,0x853739,0x935453]:[0x6e873b,0x748541,0x60843e,0x638234]
  at(x,z,a,()=>{
   B(0,0,y,w,w*.739,h,color[key%4],pine,0,b*.159)
   B(.059*m,.034*b,y+h*.744,w*.831,w*.603,h*.432,tint(color[(key+2)%4],1.058),pine,0,-.153*m)
   B(-.197*w,.157*w,y+h*.91,w*.39,w*.33,h*(.438+.104*b),tint(color[key%4],1.177),pine,0,.304*b)
   if(m>-.416)B(-.088*w,.368*w,y+h*.417,.486*w,.202*w,h*.465,color[(key+1)%4],pine,0,.269*b)
  })
 }
 // 冶金楼两翼之间。横向中路在两处交汇口收低，雨水流向树床前的短沟。
 {
  const x0=167.2,z0=-210.57,center=[],cross=10.241
  groundKeep(167.093,z0,49.807,14.541)
  groundKeep(166.512,z0,51.446,3.489)
  const stations=[141.165,142.748,144.617,147.228,149.941,152.436,154.605]
  for(let s of duo){
   const x=x0+s*cross
   for(let d of [-1.472,-1.247,0,1.247,1.472])stations.push(x+d)
  }
  for(let j=0;j<=9;j++)stations.push(159.115+1.789*j)
  stations.push(179.387,181.224,184.289,186.84,189.972,191.916)
  stations.sort((a,b)=>a-b)
  for(let x of stations){
   const t=fade(min(x-141.165,191.916-x),1.53)
   const curb=fade(abs(abs(x-x0)-cross)-1.241,.235)
   const h=.098+.019*cos(x*1.149)
   const p=(u,y)=>[x,z0+u,lerp(foot,y,t)]
   center.push([p(-1.76,foot),p(-1.695,.064+.038*curb),p(-1.514,.066+.034*curb),p(-1.403,.044),p(-1.196,.063),
    p(-.126,h),p(.914,.078),p(1.407,.044),p(1.533,.066+.036*curb),p(1.703,.069+.035*curb),p(1.764,foot)])
  }
  loft(center,[grit,cap,grit,border,grass,grass,grass,grit,cap,grit])
  for(let s of duo){
   for(let n of duo){
    const x=x0+s*cross,out=[]
    for(let j=0;j<=7;j++){
     const z=z0+n*(1.735+.777*j),t=fade(7-j,1.284)
     const p=(u,h)=>[x+u,z,lerp(foot,h,t)]
     out.push([p(-1.349,foot),p(-1.308,.11),p(-1.122,.119),p(-1.042,.063),
      p(.048,.085+.019*cos(j)),p(1.049,.047),p(1.126,.119),p(1.289,.111),p(1.351,foot)])
    }
    loft(out,[edge,cap,grit,grass,grass,grit,cap,edge])
    grate(x+.683*s,z0+n*2.064,.087,.573,.212)
   }
  }
  // 两翼入口一南一北错开，短铺面在玻璃门前横向起拱。板边的缝靠近草坡时落低。
  for(let s of duo){
   const x=s<0?172.6:161.4
   for(let j=0;j<4;j++){
    const u=1.765+j*1.181,rows=[]
    for(let [a,h] of [[.007,.068],[.103,.127],[1.088,.118],[1.174,.064]]){
     const p=(q,y)=>[x+q,z0+s*(u+a),y]
     rows.push([p(-1.36,foot),p(-1.252,h*.813),p(-.89,h),p(.061,h+.021),p(1.125,h*.941),p(1.361,foot)])
    }
    const block=j%2?slab:limestone
    loft(rows,[grit,block,block,block,grit])
   }
   grate(x+.726,z0+s*6.157,.121,.874,.187)
   B(x,z0+s*6.539,foot,2.468,.172,.159,0xa39883,12)
   rect(x,z0+s*4.136,2.588,4.895,'#a8a08f',0,.076)
   // 旧梯间的玻璃比实墙表皮内缩了 .04。只把外门、窗框和亮子补到墙面，门内不变。
   at(x,z0+s*6.49,s<0?0:PI,()=>{
    const frame=0x536164
    B(0,.018,.104,2.291,.094,3.097,frame,6)
    B(0,.074,.172,2.15,.052,2.936,0x2d4452,15,.68)
    for(let y of [.206,2.513,3.09])B(0,.116,y,2.187,.069,.077,0xb1b5ad,6)
    for(let q of duo){
     for(let v of [.03,1.043])B(q*v,.106,.179,.063,.074,2.347,frame,6)
     B(q*.119,.172,1.017,.042,.04,.582,0xd0cec2,6)
     for(let y of [1.003,1.563])B(q*.119,.136,y,.044,.117,.041,0xa4a79e,6)
    }
   })
  }
  // 两棵原有树的位置决定草坡的高点，根脚种植土比两边压顶低，不遮住树池底座。
  function verge(a,b,s,h,seed){
   const rows=[],n=max(6,ceil((b-a)/.691))
   const tx=x0+s*3.87
   for(let j=0;j<=n;j++){
    const x=lerp(a,b,j/n),t=fade(min(j,n-j),1.973)
    const bend=1-fade(min(x-a,b-x),.798),key=j+seed
    const q=.186+.071*sin(.542*x+seed)+.048*cos(1.215*x)
    const inset=.094*cos(x*1.51)+.038*sin(2.72*x)
    const pit=fade(3.311-abs(x-tx),1.31)
    const p=(u,y)=>[x,z0+s*u,lerp(foot,y,t)]
    rows.push([p(1.746+.293*bend,foot),p(1.858+.272*bend,.11),p(2.113+.176*bend+inset,.185+.041*sin(x*1.476)),
     p(2.604+.135*cos(x),.198+.186*q),p(3.202,q+.187-.163*pit),
     p(4.112+.274*sin(x*1.516),q+.279+.043*cos(x*.513)-pit*.17),
     p(5.311,q*.737+.169-.137*pit),p(6.189,.116+q*.469),p(h-.287,.125),p(h,foot)])
    if(j&&j+1<n&&t>.81){
     if(cos(x*1.69)>-.163)sedge(x,z0+s*2.413,.183,.19+.082*cos(key),key)
     if(abs(tx-x)>3.246&&sin(.76*x)>.137&&min(abs(x-149.9),abs(x-153.3))>.76){
      tips(x,z0+s*5.844,.171,.274*cos(key),.638+.167*sin(key),.433+.133*cos(x),key)
     }
     if(j%3!==1)rect(x,z0+s*(2.036+inset),.447,.26,'#92865375',.474*cos(x))
    }
   }
   loft(rows,[grit,grass,grass,grass,grass,grass,grass,grass,grit])
  }
  verge(158.323,171.214,-1,7.082,2)
  verge(173.994,176.046,-1,6.959,6)
  verge(158.323,160.062,1,6.978,4)
  verge(162.784,176.046,1,7.041,1)
  for(let s of duo){
   const x=x0+s*3.87,z=z0+s*4.339
   const base=[]
   for(let j=0;j<=12;j++){
    const dx=(j-6)*.477,t=fade(min(j,12-j),1.618)
    const p=(v,h)=>[x+dx,z+v,lerp(foot,h,t)]
    const mound=.352+.079*(1-fade(abs(dx),1.947))+.048*sin(j*1.941)
    base.push([p(-1.061,.164),p(-.807,mound*.865),p(-.094,mound),p(.528,mound*.939),p(1.096,.189)])
    if(j>1&&j<11&&abs(dx)>.404){
     if(j%2===1)sedge(x+dx,z-.474,.33,.264+.081*cos(j),j)
     sedge(x+dx+.23,z+.325,.342,.228+.077*sin(j),j+1)
    }
   }
   loft(base,[soil,topsoil,soil,topsoil])
   for(let q of duo){
    const u=z+q*1.252
    // 树篱下露出的浅色板换成微暗压边，端头以土脚、短叶和灰色包角收口。
    B(x,u,.264,5.746,.616,.182,0x978f7a,12)
    for(let a of duo){
     B(x+a*2.814,u,.036,.204,.635,.422,0x8b846d,12)
     tips(x+a*2.643,u,.375,.176*cos(x),.629,.366+.051*sin(u),a+3)
     sedge(x+a*2.974,u+.052*q,.254,.314+.073*sin(u),a+2)
    }
    for(let j=0;j<12;j++){
     const dx=(j-5.5)*.442
     tips(x+dx,u+.108*q,.682+.059*sin(j),.293*cos(j),.512+.063*sin(j),.248+.072*cos(j*.83),j+1)
     if(j%4===1)B(x+dx,u,.37,.024,.584,.074,0x8b8574,12)
    }
   }
   // 动线两侧的狭长草地在连廊下接回柱脚石座。
   verge(142.802,155.527,s,7.014,4)
   for(let u of [149.9,153.3])for(let v of [3.6,6.55]){
    const z=z0+s*v
    B(u,z,foot,.972,.957,.356,0x98978f,12)
    B(u,z,.323,.857,.85,.156,0xbebbb2,12)
    B(u,z,.463,.67,.679,.113,0xd6d3c8,12)
   }
  }
 }
 // 工程训练中心钢棚。用户航拍 43.6 秒能看清门前横带、通透钢架和后面的十字形内街。
 {
  const z0=-191.206
  groundKeep(220.493,z0,27.928,11.416)
  // 厂房入口分四条浅色嵌带和五个柱跨。中部凸起，边槽低于内沿与柱下的混凝土基座。
  const stations=[[206.645,foot],[207.039,.041],[207.991,.086]]
  const seam=[0xb3a88e,12]
  for(let j=0;j<4;j++){
   const x=208.487+.882*j
   stations.push([x-.152,.101],[x-.089,.117],[x+.093,.119],[x+.151,.103])
  }
  for(let j=1;j<=8;j++){
   const x=210.557+2.934*j
   stations.push([x-.146,.147],[x-.023,.114],[x+.024,.114],[x+.153,.148])
  }
  stations.push([234.431,.103],[234.809,foot])
  for(let i=1;i<stations.length;i++){
   const [l,h]=stations[i-1],[r,k]=stations[i],rows=[]
   const band=l<211.3&&abs(r-l-.182)<.02,cut=l>211.3&&r-l<.067
   const stone=band?cap:cut?seam:grass
   for(let [x,v] of [[l,h],[r,k]]){
    const t=fade(min(x-206.645,234.809-x),1.47)
    const q=fade(x-210.421,4.738)*fade(234.809-x,1.378)
    const p=(a,y)=>[x,z0+a,lerp(foot,y,t)]
    rows.push([p(-5.554,foot),p(-5.273,.117),p(-4.652,.161+.141*q),p(-4.338,.145+.121*q),
     p(-4.211,.211+.098*q),p(-3.967,.211+.097*q),p(-3.828,.071),p(-3.609,.037),
     p(-3.317,.068),p(-2.94,.086),p(-.012,v),p(2.94,.086),p(3.317,.068),p(3.609,.037),
     p(3.828,.071),p(3.967,.211+.097*q),p(4.211,.211+.098*q),p(4.338,.145+.121*q),
     p(4.652,.161+.141*q),p(5.273,.117),p(5.554,foot)])
   }
   loft(rows,[grit,dark,grit,border,cap,edge,dark,border,slab,stone,stone,slab,border,dark,edge,cap,border,grit,dark,grit])
  }
  for(let s of duo){
   for(let j=0;j<5;j++){
    const x=210.557+j*5.868,z=z0+s*4.693
    B(x,z,foot,1.083,1.021,.313,0x7b7c77,12)
    B(x,z,.292,1.066,1.037,.129,0xb7b5ac,12)
    B(x,z,.417,.922,.911,.072,0x7d827f,6)
    for(let q of duo)for(let w of duo)B(x+.404*q,z+.39*w,.484,.088,.103,.067,0x5f6462,6)
    if(j>0){
     grate(x-2.911,z0+s*3.584,.067,1.227,.35)
     for(let q of duo)B(x-2.932+q*1.32,z0+s*4.077,.171,.037,.254,.143,0x857f73,12)
    }
   }
   for(let x of [207.496,212.15])grate(x,z0+s*3.611,.055,.796,.254)
   // 钢柱脚的短排水弯管接到卵石凹槽，左右均不伸进内街。
   for(let x of [216.425,228.161]){
    B(x-.467,z0+s*4.843,.438,.147,.132,2.78,0x818786,6)
    B(x-.306,z0+s*4.843,3.149,.415,.132,.143,0x747a7a,6)
    B(x-.499,z0+s*4.852,.377,.243,.25,.161,0x656b6b,6)
    for(let i=0;i<2;i++)B(x-.463,z0+s*4.83,1.124+i*1.283,.19,.164,.063,0xb6b7b0,6)
   }
   for(let i=0;i<46;i++){
    const x=211.114+.487*i
    if(abs(cos((x-210.557)*PI/5.868))>.949)continue
    const z=z0+s*(4.524+.156*cos(2.373*i))
    B(x,z,.104,.289+.092*cos(2.417*i),.26+.073*sin(i*3.451),.189+.054*cos(3.613*i),i%2?0x85817a:0x736c62,12,0,4.421*i)
   }
  }
 }
 // 官网西立面实拍中的深红球灌、窗下绿篱、外机和沿街树池。
 {
  groundKeep(210.573,-162.517,6.541,42.892)
  const edgeRows=[],beds=[],walk=[]
  const roots=[-178.11,-168.663,-159.216,-149.769]
  rect(211.092,-183.784,3.565,2.764,'#beb7aa',0,.153)
  rect(213.169,-183.472,1.433,2.239,'#ada692',0,.113)
  rect(211.122,-141.853,2.944,1.421,'#bbb5a9',0,.129)
  // 低层厂房的白窗柱最西到 x=213.296。植物和空调基座均压在窗台以下或让开柱脚。
  for(let j=0;j<=58;j++){
   const z=-183.871+j*.727,t=fade(min(j,58-j),2.87)
   const grove=min(...roots.map(u=>abs(u-z))),f=fade(grove-1.189,.851)
   const h=.319+.092*sin(.846*z)+.04*cos(1.273*z)
   const p=(x,y)=>[x,z,lerp(foot,y,t)]
   edgeRows.push([p(207.458,foot),p(207.569,.089+.077*f),p(207.733,.095+.078*f),
    p(208.101,.194+f*(h-.174)),p(208.68,.312+f*(h-.206)),p(209.341+.065*cos(.972*z),.181+f*(h-.122)),
    p(209.512,.137+.053*f),p(209.722,.124+.048*f),p(209.814,foot)])
   const rise=.218+.037*sin(1.21*z)+.036*cos(1.967*z)
   beds.push([p(212.483,foot),p(212.573,.166),p(212.733,.171),p(212.814,.129),
    p(213.316,rise+.05),p(213.538,rise),p(213.869,.083),p(213.941,foot)])
   walk.push([p(209.804,foot),p(209.892,.083),p(210.097,.097),p(210.174,.067),p(210.977,.118+.009*cos(z*.47)),
    p(212.031,.074),p(212.15,.041),p(212.364,.045),p(212.498,foot)])
   if(t>.9&&f>.46){
    if(j%2!==0)sedge(208.177,z,h,.238+.114*cos(1.739*j),j)
    if(sin(j*.83)>.176){
     rect(209.319,z,.238,.773,'#8e80496e',.284*sin(j))
     const w=.743+.166*sin(j*2.22)
     tips(208.833+.119*sin(j),z,h-.086,.287*sin(j),w,.414+.109*cos(2.43*j),j)
    }
   }
   if(j>=11&&t>.77){
    // 绿篱顶低于黑窗。转角处的一小组叶团略高。
    tips(213.083+.061*sin(1.214*j),z,.142,.182*cos(j),.795+.045*sin(j*2.27),.478+.086*cos(1.93*j),j,j%6===1)
    if(j%4===1)sedge(212.836,z,.164,.146+.064*cos(j*.814),j)
   }
  }
  rect(208.63,-162.728,1.987,41.267,'#87a04f',0,.604)
  loft(edgeRows,[edge,cap,grass,grass,grass,grass,cap,grit])
  loft(beds,[grit,cap,edge,topsoil,soil,topsoil,grit])
  loft(walk,[grit,edge,grit,grass,grass,border,dark,grit])
  for(let [i,z] of roots.entries()){
   const x=208.639
   rect(x,z,1.43,1.748,'#807048',.13*i,.479)
   for(let k=0;k<8;k++){
    const a=i*1.247+k*2.4,r=.669+.131*sin(1.73*k)
    const dx=r*cos(a),dz=r*sin(a)
    if(k%3!==2)overheadBar(x+dx*.233,z+dz*.235,.348,x+dx,z+dz,.213,.082+.036*sin(a),0x624833)
    if(k%2===1)sedge(x+dx,z+dz,.264,.218+.096*cos(k+i),i+k)
   }
  }
  for(let j=0;j<4;j++){
   const z=-181.349+1.528*j
   const x=212.876+.104*cos(j*1.961),h=1+.139*sin(2.691*j)
   B(x,z,.104,.937,1.057,h*.684,0x4e632a,pine)
   B(x,z,.401,1.16,1.341,h*.533,j%2?0x7a3940:0x794739,pine)
   B(x+.027,z,.564,1.023,1.001,h*.641,j%2?0x8f4744:0x945648,pine)
   B(x+.012,z,.796,.638,.788,h*.543,0xa44e45,pine)
   for(let q of duo){
    tips(x-.475,z+q*.286,.491,.338*sin(j+q),.517,.379+.111*cos(j+q),j+q+1,true)
    tips(x-.187,z+q*.406,.801,.219*cos(j+q),.421,.291+.084*sin(j-q),j+q+1,true)
   }
  }
  // 厂房窗台下的两只并排外机，落在一块石台上，底脚与墙面之间才是管路。
  B(213.329,-183.344,foot,.977,2.047,.29,0xa39c8d,12)
  for(let t of duo){
   const z=-183.339+t*.465
   for(let v of duo)B(213.412,z+.278*v,.238,.772,.137,.133,0x737573,6)
   B(213.369,z,.346,.759,.868,.682,0xd5d0bd,12)
   B(212.975,z,.443,.071,.626,.507,0x606567)
   for(let j=0;j<6;j++)B(212.922,z,.472+.083*j,.062,.633,.025,0xb3b1ab,6)
  }
  for(let z of [-177.806,-165.216,-154.737,-145.985])grate(212.22,z,.057,.973,.217,H)
  for(let i=0;i<15;i++)B(212.654,-182.617+2.733*i,.098,.171,.031,.078,0x8c816f,12)
 }
}
