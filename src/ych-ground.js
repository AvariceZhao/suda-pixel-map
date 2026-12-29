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
   // 弧窗南段原有的绿篱石座顶高 .241，草坡从北向南收低，
   // 让花带前缘露出连续的窄石唇，不把坡土插入矮墙顶面。
   const ridge=.421+.083*sin(.561*i)+.051*cos(i*1.286)
   const h=lerp(ridge,.187+.019*sin(.76*i),fade(t-1.779,.102))
   rows.push([p(41.765,foot),p(42.174,.182),p(42.857,h*.925),p(43.543,h),
    p(44.209,h*.613),p(44.741,.191),p(44.911,.213),
    p(45.126*inside/bend,.133),p(47.284*inside/bend,.152),p(49.389/bend,.078),p(49.476/bend,foot)])
   if(i%2===1){
    let [x,z]=p(45.919,0)
    groundKeep(x,z,7.126,8.595,-t)
   }
   if(i%3===1&&m>.99&&t<1.913)tuft(...p(43.762,h*.817),.243+.056*sin(i),i)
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
     let top=h+.172*sin(2.22*i+j),bottom=3.778+.565*sin(2.393*i+j)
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
 yangchengGrounds(loft,clod)
 yangchengShore()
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

// 一教荷塘、教学楼花园、图书馆广场、行政楼支路与公寓草坪。
// 各处均按原树坐标、门槛和石阶落地。局部剖面以 [x,z,高程] 表示。
function yangchengGrounds(loft,clod){
 const foot=-.022,turf=[0xffffff,20],loam=[0x846841,10],sand=[0xa78d67,10]
 const curb=[0xa6a498,12],lip=[0xcec6b6,12],step=[0xc1b9aa,12],joint=[0x847969,12]
 const fade=(d,w)=>ease(clamp(d/w,0,1))
 // 借用全校草叶实例，在此处按手工坡面高程种植，保留季节、雨雪和移动端的简化。
 function sprout(x,z,y,h,k){
  const batches=current.tufts??=new Map(),type=(k%3?0:3)+floor(landNoise(k+floor(x),floor(z),63)*3)
  let list=batches.get(type)
  if(!list)batches.set(type,list=[])
  list.push(x,y-.074,z,clamp(h*3.82,.653,1.191),landNoise(floor(100*x),floor(100*z),133)*TAU)
 }
 const path=(x0,z0,x1,z1,w,rise=.094)=>{
  const dx=x1-x0,dz=z1-z0,len=hypot(dx,dz),n=ceil(len/1.34)
  const cs=dx/len,sn=dz/len
  const profile=(l,r,y)=>[x0+l*cs-r*sn,z0+l*sn+r*cs,y]
  const rows=[]
  for(let i=0;i<=n;i++){
   const a=i*len/n,t=fade(min(a,len-a),1.214)
   const p=(d,h)=>profile(a,d,lerp(foot,h,t))
   rows.push([p(-w-.108,foot),p(-w-.073,.082),p(-w+.073,.098),p(-w+.115,.051),
    p(-w+.23,.066),p(.066,rise+.013*cos(a)),p(w-.23,.067),p(w-.115,.051),
    p(w-.073,.098),p(w+.073,.082),p(w+.108,foot)])
  }
  loft(rows,[curb,lip,joint,step,turf,turf,step,joint,lip,curb])
  for(let i=1;i<n;i+=2){
   let a=i*len/n,t=fade(min(a,len-a),1.214)
   if(t<.94)continue
   for(let s of duo){
    const [x0,z0]=profile(a,.066,0),[x1,z1]=profile(a,s*(w-.231),0)
    overheadBar(x0,z0,rise+.013*cos(a)-.007,x1,z1,.061,.022,0xc1bcae)
    let [x,z]=profile(a,s*w,0)
    B(x,z,.073,.044,.155,.027,0xa7a196,12,0,atan2(-dz,dx))
   }
  }
 }
 // 树根的小土盘由树干向外放坡，边界藏在草叶下。
 function root(x,z,y,r,k){
  let rows=[],n=10
  for(let j=0;j<=n;j++){
   const a=j*TAU/n,b=r*(1+.128*sin(3*a+k)+.067*cos(5*a-k))
   const q=(d,h)=>[x+d*b*sin(a),z+d*b*cos(a),h]
   rows.push([q(.082,y+.161),q(.438,y+.094+.03*sin(4*a)),q(.696,y+.039),q(1,foot)])
  }
  loft(rows,[loam,loam,turf])
  for(let i=0;i<3;i++){
   const a=2.17*i+k
   sprout(x+.69*r*sin(a),z+.69*r*cos(a),y+.043,.131+.086*abs(sin(i+k)),i+k)
  }
 }
 function crown(x,z,base,w,h,k,red=false){
  const tint=red?[0x84413f,0x965047,0x813c37,0x914941]:[0x637f42,0x547638,0x63833a,0x768a49]
  const a=k*1.72
  B(x,z,base,w,.883*w,h,tint[k%4],2,0,a)
  B(x+.114*w*sin(a),z-.079*w*cos(a),base+h*.691,.756*w,.651*w,h*.561,tint[(k+2)%4],2,0,a+.39)
  B(x-.191*w*cos(a),z+.211*w*sin(a),base+h*.454,.558*w,.478*w,h*(.539+.218*sin(k*1.35)),tint[(k+1)%4],2,0,-a)
 }

 // 校方 sj2398 近景可见黑边、浅卵石和花形深色石。保留 a187.5 中分开的三片木平台。
 {
  const x=-46.323,width=2.442
  groundKeep(-46.886,-75.781,6.498,75.333)
  function carpet(z,len,index){
   const d=len-.536
   B(x,z,foot,width+.029,len,.104,0x8e8e7f,12)
   B(x,z,.079,width,d,.057,0x4e5049,12)
   for(let s of duo){
    B(x,z+s*(d*.5+.124),.078,width,.239,.061,0xbcb5a4,12)
    B(x+s*(width*.5-.07),z,.122,.137,d-.039,.026,0x3b403e,12)
   }
   const w=width-.284,D=d-.351,n=mobile?12:16,m=mobile?15:20
   const p=(i,j)=>{
    const a=landNoise(i,j,412+index),b=landNoise(j,i,759+index)
    return [x+w*((i+(i>0&&i<n?.367*(a-.5)+.102*(j%2):0))/n-.5),
     .142+.017*a+.008*cos(3.68*i+2.25*j),z+D*((j+(j>0&&j<m?.617*(b-.5):0))/m-.5)]
   }
   let prev=Array.from({length:n+1},(_,i)=>p(i,0))
   for(let j=0;j<m;j++){
    const next=Array.from({length:n+1},(_,i)=>p(i,j+1))
    for(let i=0;i<n;i++){
     const u=2*(i+.5)/n-1,v=2*(j+.5)/m-1,a=atan2(v,u)+index*.102
     const radius=hypot(u,v),bloom=.469+.263*cos((index%2?3:5)*a)
     const dark=radius>.126&&radius<bloom
     const c=(dark?[0x42433f,0x464740,0x54574c,0x5f6053]:[0xbda47a,0xbaaa8b,0xd2c39c,0xab966f])[floor(4*landNoise(i,j,index))]
     const dx=(prev[i][1]-prev[i+1][1])*n/w,dz=(prev[i][1]-next[i][1])*m/D
     const k=1/hypot(dx,1,dz)
     landQuad(prev[i],next[i],next[i+1],prev[i+1],[dx*k,k,dz*k],c,10)
    }
    prev=next
   }
  }
  for(let [a,b] of [[-100.976,-84.452],[-67.548,-51.024]]){
   const len=(b-a)*.25
   for(let j=0;j<4;j++)carpet(a+len*(j+.5),len-.023,j)
   B(-44.916,(a+b)*.5,foot,.422,b-a,.157,0x989180,stone)
   B(-44.648,(a+b)*.5,foot,.13,b-a,.101,0x67695b,stone)
  }
  for(let z of [-106.269,-76,-45.731]){
   const len=z===-76?16.762:10.432,n=round(len/1.923)
   for(let j=0;j<3;j++){
    const ht=.223-.069*j
    for(let k=0;k<n;k++){
     B(-44.826+.353*j,z+len*((k+.5)/n-.5),foot,.351,len/n-.027,ht-foot,(k+j)%3?0xc1b8a4:0xb3ad9e,12)
    }
   }
   for(let s of duo)B(-44.596,z+s*(len*.5-.063),foot,.724,.122,.268,0x999587,12)
  }
  // 树床沿座椅背面留出压顶，草叶从松土层冒出。
  for(let j of [-2,-1,1,2]){
   const x=-48.88,z=-76+Math.sign(j)*(12.77+(abs(j)-1)*8.511)
   B(x,z,.862,2.161,8.117,.062,0x6f5e40,10)
   for(let k=0;k<7;k++){
    const v=z-.003+(k-3)*1.045,k0=k+16+2*j
    const u=x+.532*sin(4*k+j)
    if(k!==3)crown(u,v,.896,.884+.133*cos(k+j),.296+.164*abs(sin(k+j)),k0)
    if(k!==3)crown(x-.685*cos(k),v+.255,.905,.66,.217+.143*sin(k),k0+4)
    sprout(x+.766*cos(3*k+j),v+.225,.925,.28+.082*cos(j*k),k0)
   }
   for(let s of duo)B(x+s*1.145,z,.778,.119,8.241,.157,0xc7bcaa,stone)
  }
 }

 // 一教两组内院。十字口留平接门，向两头的铺石和分水脊分别收低。
 for(let z of [-92.875,-59.125]){
  const center=-127.15
  groundKeep(-121.12,z,76.606,14.935)
  path(-158.325,z,-83.795,z,1.128,.127)
  for(let s of duo){
   // 南北两排教室错开一开间。沿原小路接回完整的首级踏步，掏空草坡角部。
   const a0=s<0?-129.662:-135.568,a1=s<0?-123.639:-125.871
   const n0=ceil((a1-a0)/1.211),bay=(a1-a0)/n0
   path(center,z+1.288*s,center,z+4.84*s,1.218,.103)
   for(let i=0;i<n0;i++){
    const x=a0+(i+.5)*bay
    B(x,z+5.472*s,foot,bay-.014,1.456,.092+.004*(i%2),0xd2c6b0,12)
    if(s>0&&x> -130.141)B(x,z+6.87*s,foot,bay-.014,1.406,.081,0xbcb6aa,12)
    if(abs(x-center)>1.7)B(x,z+s*4.79,foot,bay-.014,.137,.116,0xb0aa9c,12)
   }
   for(let [a,b,treeX] of [[-158.071,center-1.352,-141],[center+1.352,-84.243,-103]]){
    const rows=[],n=ceil((b-a)/1.949)
    const top=x=>.373+.081*sin(x*.389+z)+.103*sin(.243*x+s*2.721-z*.5)
    for(let i=0;i<=n;i++){
     const x=lerp(a,b,i/n),t=fade(min(x-a,b-x),1.273),h=top(x)
     const lip=fade(max(0,a0-.518-x,x-a1-.518),1.468)
     const p=(d,k)=>[x,z+s*d,lerp(foot,k,t*max(lip,fade(4.923-d,1.119)))]
     rows.push([p(1.231,foot),p(1.312,.105),p(1.479,.119),p(1.495+.156*max(0,cos(x*.794+s))**2,.106),p(2.675,h*.741),
      p(3.354,h*.984),p(4.11,h),p(4.747,h*.847),p(5.823,h*.539),p(6.676,.094),p(6.971,foot)])
    }
    loft(rows,[joint,curb,loam,turf,turf,turf,turf,turf,turf,turf])
    root(treeX,z+4.11*s,top(treeX),1.005,3+s)
    for(let i=0;i<5;i++){
     const x=lerp(a,b,.156+i*.167)
     if(abs(x-treeX)<1.87)continue
     sprout(x,z+1.825*s,.149,.147+.087*abs(cos(i+z)),i+z)
     if(i%2===0)sprout(x+.451,z+s*2.193,.155,.257,i+2)
    }
   }
  }
 }
 // 二教。从西廊到花坛的两路石边，在东口分成两条斜径。
 {
  const center=-125.558,z=60,rc=5.081
  groundKeep(-120.832,60,81.74,21.399)
  path(-160.89,z,center-rc,z,1.101,.088)
  path(center+rc,z,-110.79,z,1.102,.094)
  for(let s of duo){
   path(center,z+s*rc,center,z+s*11.282,1.546,.108)
   const left=[]
   for(let i=0;i<=18;i++){
    const x=lerp(-160.828,center-rc+.01,i/18)
    const t=fade(min(i,18-i),1.873),h=.337+.07*sin(3*i+.349*z+s)
    const q=(d,y)=>[x,z+d*s,lerp(foot,y,t)]
    left.push([q(1.204,foot),q(1.387,.112),q(1.513,.137),q(2.77,h*.842),q(4.612,h+.135),
     q(6.881,.367),q(8.651,h*.478),q(10.229,foot)])
   }
   loft(left,[joint,lip,turf,turf,turf,turf,turf])
   for(let x of [-154.1,-143.41])root(x,z+s*6.881,.359,1.291,s+6)
  }
  // 斜径按航拍原有折线放样，草坡上沿后退，绕过低矮灌木的根部。
  const fork=x=>x< -99.136?(x+111.411)*5.526/12.275:
   x< -88.031?5.526+(x+99.136)*3.431/11.105:8.957+(x+88.031)*.575/13.336
  for(let s of duo){
   const lane=[]
   for(let i=0;i<=21;i++){
    const x=lerp(-108.331,-80.029,i/21),t=fade(min(i,21-i),1.423)
    const p=(d,y)=>[x,z+(fork(x)+d)*s,lerp(foot,y,t)]
    lane.push([p(-1.23,foot),p(-1.144,.102),p(-.989,.106),p(-.888,.069),p(.03,.112),p(.89,.068),
     p(.978,.105),p(1.127,.111),p(1.207,foot)])
   }
   loft(lane,[joint,lip,curb,turf,turf,curb,lip,joint])
  }
  // Y 形分流线与建筑散水之间逐段收窄，不用水平矩形去盖斜径。
  for(let s of duo){
   const rows=[]
   for(let i=0;i<=22;i++){
    const x=lerp(-120.34,-85.353,i/22),w=max(1.273,1.201+fork(x))
    const k=fade(min(i,22-i),2.313),h=(.417+.116*cos(.572*x+s))*fade(10.341-w,3.224)
    const p=(t,y)=>[x,z+s*lerp(w,10.341,t),lerp(foot,y,k)]
    rows.push([p(0,foot),p(.062,.096),p(.348,.121+.684*h),p(.532+.135*sin(i*.794),.128+h),
     p(.869,.08+.24*h),p(1,foot)])
    if(k>.93&&i%3===1&&w<7.782){
     const [u,v,a]=p(.23,.085+.352*h)
     sprout(u,v,a,.269,i)
     sprout(u+.187,v+.298*s,a+.041,.209,i)
    }
   }
   loft(rows,[turf,turf,turf,turf,turf])
  }
  const centerBed=[]
  for(let i=0;i<=19;i++){
   const x=lerp(-105.548,-80.06,i/19),w=fork(x)-1.208,t=fade(min(i,19-i),2.252)
   const h=.298+.137*cos(.372*x)-.046*sin(x*.667)
   const p=(d,b)=>[x,z+w*d,lerp(foot,b,t)]
   centerBed.push([p(-1,foot),p(-1+(.07+.056*cos(i*1.12))/w,.108),p(-.759,h*.842),p(-.33,h),p(.175,h+.085),
    p(.662,h*.857),p(.899,.118),p(1-(.104+.051*sin(i*1.521))/w,.086),p(1,foot)])
  }
  loft(centerBed,[loam,turf,turf,turf,turf,turf,turf,loam])
  for(let [i,[x,v,h,u]] of [[-113.735,64.021,1.263,2.68],[-106.936,66.189,1.444,2.285],[-109.633,55.973,1.127,2.512],[-102.765,61.8,.878,1.738],[-93.632,58.803,1.098,2.413],[-83.228,61.812,.692,1.647]].entries()){
   for(let j=0;j<3;j++){
    const a=j*2.25+.76*i
    crown(x+u*.423*sin(a),v+u*.283*cos(a),.014,u*.414,h*(.505+.167*sin(4*a)),j+i)
   }
   crown(x+.169,v-.183,h*.73,u*.422,h*.315,i+9)
  }
  // 圆形小径从内侧坐沿向外侧排水，四个缺口接平直路面。
  const ringRows=[],bed=[]
  for(let i=0;i<=40;i++){
   const a=i*TAU/40,q=(d,y)=>[center+d*sin(a),z+d*cos(a),y]
   const t=fade(min(abs(sin(a))-.327,abs(cos(a))-.231),.175)
   ringRows.push([q(2.928,foot),q(3.032,.113),q(3.328,.118),q(4.327,.108),q(4.896,.069),
    q(5.078,.068+t*.129),q(5.176,.041+t*.124),q(5.231,foot)])
   bed.push([q(.154,.611),q(.761,.597),q(1.483,.48+.042*sin(4*a)),q(2.286,.39+.043*cos(a*7)),
    q(2.726,.343),q(2.784,.178)])
  }
  loft(ringRows,[curb,lip,step,step,joint,lip,curb])
  loft(bed,[loam,loam,loam,loam,loam])
  for(let i=0;i<16;i++){
   const a=(i+.5)*PI/8
   B(center+2.818*sin(a),z+2.818*cos(a),.333,1.136,.392,.147,i%3?0xcac0ac:0xb8b09f,stone,0,a)
   crown(center+2.009*sin(a),z+2.009*cos(a),.338,.813,.326+.102*sin(3*a),i,i%4===0)
   if(i%2===0)sprout(center+1.303*sin(a),z+1.303*cos(a),.477,.293,i)
  }
 }

 // 图书馆西广场。两组四角小拼花的铺砖对齐原俯拍网格，外圈与灰石之间有一道浅牙。
 {
  function mosaic(x,z,n){
   const span=2.164*n,side=span+.649,w=2.164,base=.056
   groundKeep(x,z,side+.184,side+.184)
   B(x,z,foot,side,side,.065,0x8c7e71,12)
   B(x,z,.034,side-.254,side-.259,.032,0xb3a292,12)
   for(let s of duo){
    B(x+s*(span*.5+.123),z,.036,.214,span+.473,.049,0xd1c5b7,12)
    B(x,z+s*(span*.5+.123),.037,span-.019,.215,.043,0xd4c6b3,12)
   }
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const u=x+(i+.5-n*.5)*w,v=z+(j+.5-n*.5)*w
    const height=.087+.019*(min(i,n-i-1)+min(j,n-j-1))+.007*cos(i*7+j*3)
    B(u,v,base,w-.053,w-.053,height-base,[0x965f50,0x986857,0x845849,0x8c584c][(3*j+i+1)%4],12)
    B(u,v+.067,height-.01,.183,1.318,.031,0x79594a,12)
    B(u+.664,v-.661,height-.009,.517,.506,.032,(i+j)%2?0x704c43:0xad725e,12)
    if(i&&j)B(u-w*.5,v-w*.5,.058,.291,.29,max(.084,height-.035),0x67574e,12)
   }
  }
  for(let x of [-44.236,-21.53]){
   mosaic(x,-6,4)
   for(let s of duo)for(let t of duo)mosaic(x+7.461*s,-6+7.474*t,2)
  }
 }
 // 行政楼南侧支路、停车坪和东侧的玻璃雨棚。
 {
  const cx=-242
  groundKeep(cx,-26.583,48.967,16.881)
  groundKeep(cx,-46.031,47.191,22.71)
  groundKeep(cx,-61.025,47.098,8.663)
  // 车位边界不升高。两列车位之间从缓拱过渡到石质侧沟，预留掉头区。
  const aprons=[]
  for(let i=0;i<=24;i++){
   const x=lerp(-265.318,-218.682,i/24)
   const taper=fade(min(i,24-i),1.281)
   const center=fade(4.276-abs(x-cx),.976)
   const p=(z,h)=>[x,z,lerp(foot,h,taper)]
   const y=.087+.028*cos(.35*x)+.046*center
   aprons.push([p(-57.31,foot),p(-54.183,lerp(foot,.111,center)),p(-51.327,lerp(foot,.132,center)),
    p(-50.397,.046+.075*center),p(-45.525,y),p(-40.239,.061+.085*center),
    p(-39.598,lerp(foot,.127,center)),p(-36.611,lerp(foot,.091,center)),p(-34.962,foot)])
  }
  loft(aprons,[])
  for(let s of duo){
   const x=cx+s*14.618,z=-33.66
   B(x,z,foot,17.623,1.263,.198,0x9b9888,12)
   for(let j=0;j<13;j++){
    const u=x+(j-6)*1.346
    B(u,z-.619,.151,1.319,.148,.071,j%3?0xc3bcad:0xbab2a0,12)
    const h=1.095+.142*sin(2.123*j+4*s)
    B(u,z-.27,h-.32,.721,.602,.481+.153*cos(2.79*j),j%3?0x637f46:0x567939,2,0,j*.14)
    B(u+.371,z-.457,h-.174,.41,.398,.44+.132*sin(1.57*j),0x6c8a51,2,0,-.43*j)
   }
   for(let j=0;j<11;j++){
    const u=cx+5.104*s,v=-33.267+1.324*j
    const a=.852+.11*cos(j*1.751+s)
    B(u-s*.353,v,a,.531,.759,.379+.163*sin(j*2.132),0x608644,2,0,s*.081*j)
   }
  }
  const road=[]
  for(let i=0;i<=12;i++){
   const t=i/12,z=lerp(-34.941,-18.763,t),r=fade(min(i,12-i),1.501)
   const h=.131+.024*sin(4*t),p=(d,y)=>[cx+d,z,lerp(foot,y,r)]
   road.push([p(-5.46,foot),p(-4.559,.204),p(-4.409,.217),p(-4.286,.161),p(-3.886,.139),p(-3.701,.084),
    p(-3.338,.064),p(-2.975,.095),p(0,h),p(2.975,.095),p(3.338,.064),p(3.701,.084),p(3.886,.139),
    p(4.286,.161),p(4.409,.217),p(4.559,.204),p(5.46,foot)])
  }
  loft(road,[loam,lip,curb,step,joint,curb,step,turf,turf,step,curb,joint,step,curb,lip,loam])
  for(let s of duo){
   const swept=[]
   for(let i=0;i<=17;i++){
    const x=lerp(5.415,24.086,i/17),r=fade(min(x-5.415,24.086-x),1.119)
    const h=.514+.153*cos(x*.436+s)+.079*sin(.779*x)
    const p=(v,y)=>[cx+x*s,v,lerp(foot,y,r)]
    swept.push([p(-33.742,foot),p(-32.632,.174),p(-31.821,.273),p(-29.284,.314),
     p(-26.352+.383*sin(x),h),p(-22.672+.467*cos(x),h*.487),p(-21.363,.036),p(-19.231,foot)])
   }
   loft(swept,[turf,turf,turf,turf,turf,turf,turf])
   for(let k=0;k<4;k++){
    const x=cx+s*(7.591+5.184*k)
    root(x,-29.284,.312,1.089,k+2)
    sprout(x+(k===3?-.854:.881)*s,-30.14,.295,.266,5+k)
   }
   for(let z of [-30.562,-23.453]){
    const x=cx+3.521*s
    B(x,z,.047,.438,1.151,.067,0x444941,6)
    for(let k=-4;k<=4;k++)B(x,z+k*.115,.103,.417,.045,.028,0x83857b,6)
    for(let k of duo)B(x+.219*k,z,.069,.043,1.136,.074,0x797d74,6)
   }
   // 南排六车位及靠楼的四车位。轮挡与两组原停放车辆错开。
   for(let [z,u,n] of [[-36.774,13.331,6],[-53.712,15.873,4]]){
    const x=cx+s*u,d=z< -45?-1:1,strip=z+2.899*d
    for(let k=0;k<n;k++){
     const a=x+(k+.5-n/2)*2.995
     if(s<0&&((n===6&&(k===1||k===5))||n===4&&k===2))continue
     B(a,strip-d*.693,.007,1.644,.305,.143,0x565956,6)
     B(a,strip-d*.693,.138,1.421,.208,.091,0x71746d,6)
     for(let t of duo)B(a+t*.439,strip-d*.69,.138,.237,.238,.101,0xdebc75,6)
    }
    for(let j=0;j<2*n;j++){
     const q=x+(j+.5-n)*1.4975
     B(q,strip+d*.21,.002,1.477,.235,.143,j%4?0xbeb5a6:0xada99e,stone)
    }
   }
  }
  // 车道北端向人行道收低，入口短排水沟下接种植带。
  const top=[]
  for(let j=0;j<10;j++){
   const z=-64.521+j*.711,f=fade(min(9-j,j),1.519)
   const q=(u,y)=>[-227.079+u,z,lerp(foot,y,f)]
   top.push([q(-3.018,foot),q(-2.848,.086),q(-2.556,.083),q(-2.442,.039),q(.16,.156),
    q(2.442,.039),q(2.556,.083),q(2.848,.086),q(3.018,foot)])
  }
  loft(top,[curb,lip,joint,turf,turf,joint,lip,curb])
  for(let s of duo){
   const x=-227.079+4.674*s,z=-62.107
   for(let k=-2;k<=2;k++)crown(x+k*.448,z,.695,.413,.235+.083*cos(k*1.414),k+3)
   for(let k=0;k<4;k++)B(-227.079+2.416*s,-64.677-k*.401,.089+k*.151,.077,.4,.086,0xe3d9bf,12)
  }
  // 下车区以西的狭长草带在墙脚留出一条低排水槽。
  const strip=[]
  for(let i=0;i<=12;i++){
   const x=lerp(-264.474,-247.894,i/12),h=.294+.142*sin(x*.674)
   const q=(z,y)=>[x,z,lerp(foot,y,fade(min(i,12-i),1.512))]
   strip.push([q(-65.362,foot),q(-65.219,.068),q(-64.914,.076),q(-63.442,h*.763),
    q(-60.135+.381*sin(i),h),q(-58.152,.147),q(-57.63,.124),q(-57.495,foot)])
  }
  loft(strip,[curb,step,turf,turf,turf,lip,curb])
 }

 // 公寓间的两块草地。西面一片留有小树苗，东面一片保留开阔草皮。
 // 纵向小路两侧的树根与绿地共用一个低矮路肩，随路口逐段收低。
 {
  const center=-38.875,a=141.377,b=179.933
  groundKeep(-38.65,160.324,95.992,38.728)
  const path=[]
  for(let i=0;i<=24;i++){
   const z=lerp(a,b,i/24),f=fade(min(z-a,b-z),1.627)
   const p=(x,h)=>[center+x,z,lerp(foot,h,f)]
   path.push([p(-2.341,foot),p(-2.144,.197),p(-1.996,.182),p(-1.889,.091),p(-1.712,.073),
    p(-1.613,.092),p(0,.136+.024*cos(.421*z)),p(1.613,.092),p(1.712,.073),p(1.889,.091),
    p(1.996,.182),p(2.144,.197),p(2.341,foot)])
  }
  const seams=[]
  for(let i=0;i<path.length;i++){
   const a=path[i],b=path[i+1]
   seams.push(a.map(([x,z,y],j)=>[x,z,j>0&&j<12?max(foot,y-.027):y]))
   if(b)for(let t of [.022,.973]){
    seams.push(a.map((p,j)=>p.map((h,k)=>lerp(h,b[j][k],t))))
   }
  }
  loft(seams,[loam,lip,curb,joint,step,turf,turf,step,joint,curb,lip,loam])
  for(let i=2;i<path.length-1;i+=2){
   const [x,z,y]=path[i][6]
   for(let s of duo)overheadBar(x,z,y-.012,x+s*1.637,z,.086,.025,0xb0a28e)
  }
  for(let s of duo){
   const rows=[],d=s<0?48.019:48.501
   function surface(x,z){
    const f=fade(min(z-a,b-z),2.113)*fade(d-x,2.679)
    const dip=min(1,abs(z-161.852-sin(.17*x)*1.941)/4.481)
    const h=.783+.27*cos(.224*x+.178*z)+.187*sin(.281*z-.17*x)+.126*sin(.46*z+.251*x)
    const rim=.119+.236*fade(x-2.199,1.535)+.073*sin(.471*z)
    return lerp(foot,lerp(rim,h*(.469+.511*dip),fade(x-4.4,6.423)),f)
   }
   for(let i=0;i<=23;i++){
    const z=lerp(a,b,i/23),f=fade(min(z-a,b-z),2.113)
    const row=[[center+s*2.136,z,foot],[center+s*2.259,z,lerp(foot,.164,f)]]
    for(let j=0;j<=21;j++){
     const x=lerp(2.591,d,j/21),v=z+(i===0||i===23||j===0||j===21?0:.329*sin(x+i))
     row.push([center+s*x,v,surface(x,v)])
    }
    rows.push(row)
   }
   loft(rows,[loam,turf])
   for(let k=0;k<7;k++){
    const z=144.27+5.832*k
    if(z>b-.9)continue
    const x=3.636*s+.295*sin(k*4)
    root(center+x,z,surface(abs(x),z)-.036,.973,k+2)
   }
   for(let k=0;k<29;k++){
    const z=143.538+1.207*k,off=2.654+.549*(1+sin(3.073*k+k*.833))
    const x=center+s*off,y=surface(off,z)
    if(k%3===2)sprout(x,z,y,.244,k+3)
    if(k%5===1)clod(x,z,y,.217,.187,.054,.873*k,0x877451)
    if(k%4===0){
     const t=39.186+5.261*sin(k*.671)
     sprout(center+t*s,z,surface(t,z)-.033,.253,k+2)
    }
   }
   // 草甸只在外围起穗，草面中央保持开阔。
   for(let k=0;k<(mobile?36:65);k++){
    const x=6.379+38.392*landNoise(k,s,721)
    const z=k%3?lerp(142.374,177.925,landNoise(k,s,14)):160.97+1.594*sin(.17*x)+1.333*landNoise(k,s,119)
    if(s<0&&x>37.814&&z>150&&z<161)continue
    const y=surface(x,z)
    sprout(center+s*x,z,y,.218+.078*landNoise(k,s,72),k)
    if(k%4===0&&!mobile)sprout(center+s*x+.19,z-.336,y,.164,k+2)
   }
   if(s<0)for(let j=0;j<3;j++)for(let k=0;k<4;k++){
    if(j===1&&k===3)continue
    const x=-82.928+2.285*j,z=152.412+2.178*k
    const y=surface(center-x,z)
    root(x,z,y-.053,.724,j*4+k)
   }
  }
 }

}

// 图书馆、三孔石桥与荷塘。只给原水线之外的土和岸石做断面。
// 距离零是原来的水陆交线。沿岸前进时，横断面正向始终朝陆地。
function yangchengShore(){
 const bed=[0x655f4d,105],wall=[0x857b68,101],lip=[0xaaa391,101],cap=[0xc4baaa,100]
 const turf=[0xffffff,20],earth=[0x897146,105]
 const foot=-.043,fade=(x,d)=>ease(clamp(x/d,0,1))
 // 一组相邻断面合成的表面。压边和湿石保留各自的法线和沿岸铺缝。
 function skin(rows,mats){
  let run=0
  for(let i=1;i<rows.length;i++){
   const p=rows[i-1],q=rows[i]
   const len=hypot(q[0][0]-p[0][0],q[0][2]-p[0][2])
   for(let j=0;j<mats.length;j++){
    const [c,k]=mats[j],a=p[j],b=q[j],e=q[j+1],d=p[j+1]
    const rx=e[0]-a[0],ry=e[1]-a[1],rz=e[2]-a[2],dx=d[0]-b[0],dy=d[1]-b[1],dz=d[2]-b[2]
    const x=ry*dz-rz*dy,y=rz*dx-rx*dz,z=rx*dy-ry*dx,s=1/hypot(x,y,z)
    landQuad(a,b,e,d,[x*s,y*s,z*s],c,k,k===20?site:run,len,hypot(d[0]-a[0],d[2]-a[2]))
    if(k===20){
     let u=facets.uv.length-8
     for(const v of [a,b,e,d]){
      const t=v.grass||v
      facets.uv[u++]=(t[0]-current.cx)/current.texSize+.5
      facets.uv[u++]=.5-(t[2]-current.cz)/current.texSize
     }
    }
   }
   run+=len
  }
 }
 function line(points,end,n){
  const p=points[points.length-1]
  for(let i=1;i<=n;i++)points.push(p.map((a,j)=>lerp(a,end[j],i/n)))
 }
 function stem(p,h,i){
  const lists=current.tufts??=new Map(),type=(i%3)+3
  let items=lists.get(type)
  if(!items)lists.set(type,items=[])
  items.push(p[0],p[1]-.021,p[2],h,landNoise(i,43)*TAU)
 }
 // 低潮线上出露的旧岸石。下脚插在土里，斜面向水收窄，长边随岸线转向。
 function rock(p,j,nx,nz,m=1){
  const w=(.263+.246*landNoise(j,18))*m,d=(.149+.123*landNoise(j,91))*m
  const high=p[1]+(.084+.162*landNoise(j,22))*m
  const edge=high-.044-.067*landNoise(j,73)
  const q=(s,t,h)=>[p[0]-w*nz*s+d*nx*t,h,p[2]+w*nx*s+d*nz*t]
  const col=[0x847c68,0x928671,0x948978,0x7e7964][j%4]
  skin([
   [q(-.95,-.77,foot),q(-1.104,-.32,foot),q(-.947,.373,foot),q(-.797,.63,foot)],
   [q(-.59,-.982,foot),q(-.682,-.411,edge),q(-.536,.392,high-.028),q(-.486,.844,foot)],
   [q(.423,-.937,foot),q(.371,-.591,high-.047),q(.607,.289,high),q(.61,.837,foot)],
   [q(.862,-.73,foot),q(.941,-.421,foot),q(1,.383,foot),q(.842,.669,foot)]
  ],[[tint(col,.831),105],[col,105],[tint(col,.911),105]])
 }
 // 南桥两侧是低石驳岸。远离桥台时石料逐渐没入草丛，转为顺水的泥坡。
 function shore(ps,mode){
  const rows=[],end=ps.length-1
  for(let i=0;i<=end;i++){
   const [x,z,dx,dz]=ps[i],j=i+mode*101
   const m=fade(min(i,end-i),mode===1?1.74:2.803)
   const near=mode===1?1:mode===2?fade(i-end+7,5):0
   const w=mode===1?3.217+1.291*fade(min(i,end-i),9):mode===2?2.798:5.918+.625*cos(.553*i)
   const h=(mode===0?.721:mode===1?.539:.294)+.091*sin(j*.681)+.067*cos(j*.276)
   const d=near>.32?.548+.062*cos(j*1.163):max(.465,.74+.178*sin(j*.836)+.189*cos(j*2.714)+.154*sin(j*.357))
   const t=.038+.142*near+.018*sin(.829*j)
   const v=.157+.24*near+.021*sin(1.632*j)
   const a=(s,y)=>[x+dx*s,lerp(foot,y,m),z+dz*s]
   const g=.166+.078*sin(j*.86)+.021*cos(j*2.13)
   const l=w*(.639+.038*sin(i*1.483))
   const row=[a(.018,foot),a(.061,t),a(.092+.175*(1-near),v-.051),a(.151+.185*(1-near),v),
    a(d,v+.017),a(d+.25,v-(near>.785?.094:.018)),a(d+.51,.213+g*.356+.056*near),
    a(l,h),a(w*(.852+.022*sin(1.018*j)),h*(.494+.089*cos(j*1.622))),a(w,foot)]
   // 岸基有单独的泥脚与石面。草向土里收，采用贴岸草地本身的色纹和树影。
   const front=mode===2&&i<=23
   if(front)for(let k=3;k<=8;k++)row[k][1]=min(row[k][1],.204+.019*cos(j))
   for(let k=5;k<=8;k++){
    const b=row[k],d=hypot(b[0]-x,b[2]-z)
    const q=mode===2?1.96:1.954+.27*sin(j*.443)
    if(d<w)b.grass=a(q+d*(w-q)/w,0)
   }
   rows.push(row)
   if(i%2===0){
    const p=a(w*.466,0)
    groundKeep(p[0],p[2],4.132,w*1.032,atan2(dx,dz))
   }
   if(m<.83)continue
   // 湿地草簇以原有季节实例绘制。长段间留出露石、树干和缓坡。
   const key=landNoise(j,6,57)
   if(front){
    if(key>.57)stem(row[3],.657+.36*key,j)
   }else if(key>.368){
    const at=(k,t)=>row[k].map((v,a)=>lerp(v,row[k+1][a],t))
    const p=at(5,.274+.694*landNoise(j,85))
    stem(p,.664+.736*key+.088*near,j)
    if(!mobile&&key>.687)stem(at(6,.108+.238*landNoise(j,11)),.744+.597*sin(j*2.117)**2,j+19)
    if(landNoise(j,86)>.554)stem(at(6,.47+.502*landNoise(j,3)),.697+.467*key,j+31)
   }
   if(near<.265&&key>.622){
    rock(a(.327+key*.12,v),j,dx,dz)
    if(!mobile&&key>.856)rock(a(d*.907,v+.014).map((c,k)=>c+(k===0?dz:k===2?-dx:0)*.347),j+5,dx,dz,.689)
   }
  }
  skin(rows,mode===1?[bed,wall,lip,cap,lip,earth,turf,turf,turf]:
   [bed,wall,bed,earth,earth,turf,turf,turf,turf])
 }
 // 图书馆东面。沿旧池岸的东北、东南两个 47 半径圆角，接上北水道和石桥弯道。
 {
  const east=[[65.9455,-95.786,1,0]]
  line(east,[65.9455,-84.5,1,-.699],8)
  line(east,[98.178,-72.625,.386,-.924],22)
  for(let i=1;i<=3;i++){
   const u=lerp(.353,.697,i/3)
   east.push([95+9.1915*sin(u),-64-9.1915*cos(u),sin(u),-cos(u)])
  }
  line(east,[108.715,-64.5,.365,-1],7)
  line(east,[116.5,-64.5,0,-1],5)
  function curve(z,t){east.push([116.5+47*cos(t),z+47*sin(t),cos(t),sin(t)])}
  for(let i=1;i<=47;i++)curve(-17.5,(i/47-1)*H)
  line(east,[163.5,-10.5,1,0],5)
  for(let i=1;i<=37;i++)curve(-10.5,i*1.145816/37)
  line(east,[130.089,48.961,.949,.32],12)
  // 旧底图树下有几块砂地，一层半透明苔草在干侧抑制硬色块。
  track(east.map(([x,z,a,b])=>[x+3.252*a,z+3.252*b]),2.84,'#658b463f')
  shore(east,0)
 }
 // 图书馆东南岸原来是三角草坪。三个转弯用相交的两条岸线求交，不把桥孔填住。
 {
  const wedge=[[89.404,67.067,-.57,-.822]]
  line(wedge,[94.934,63.75,-.51,-.86],5)
  line(wedge,[108.385,55.82,-.83,-.676],12)
  line(wedge,[112.704,43.022,-.945,-.337],11)
  line(wedge,[114.97,36.5,-1.406,1],6)
  line(wedge,[101.5,36.5,0,1],11)
  for(let i=1;i<=14;i++){
   const u=.353*i/14
   wedge.push([101.5-47*sin(u),-10.5+47*cos(u),-sin(u),cos(u)])
  }
  shore(wedge,1)
 }
 // 西侧荷塘的灌木矮墙后退了一步，沿旧弧线把水到墙脚这段裸地做成土驳岸。
 {
  const pondEdge=[]
  for(let i=0;i<=12;i++){
   const a=1.464*(1-i/12)
   pondEdge.push([61.795-9.828*sin(a),77.4335-9.828*cos(a),-sin(a),-cos(a)])
  }
  line(pondEdge,[77.049,67.6055,0,-1],13)
  // 接到桥西的楔形地片。坡背跟桥身平行，密植处只在原绿篱前露出矮石。
  for(let i=1;i<=7;i++){
   const a=.791*i/7,m=fade(7-i,6)
   pondEdge.push([77.049+9.828*sin(a),77.4335-9.828*cos(a),-.57*(1-m),-.82-.18*m])
  }
  shore(pondEdge,2)
 }
 // 三孔桥南端两段柳树脚，保留现有浅色短石条和林下弯道的高差。
 for(const [p,q,n] of [
  [[112.091,74.977,.509,.861],[100.031,82.118,.565,.825],12],
  [[94.503,85.447,.565,.825],[86.822,89.753,.482,.876],8]
 ]){
  const rows=[]
  for(let i=0;i<=n;i++){
   let [x,z,dx,dz]=p.map((v,j)=>lerp(v,q[j],i/n))
   const u=fade(min(i,n-i),2.346),a=(d,y)=>[x+dx*d,lerp(foot,y,u),z+dz*d]
   const h=.466+.098*cos(.869*i)
   rows.push([a(.029,foot),a(.091,.124),a(.119,.302),a(.196,.347),a(.571,.362),
    a(.679,.196),a(1.724,h*.526),a(3.261,h),a(4.197,.267),a(5.033,foot)])
   if(i%2===1){
    groundKeep(x+dx*2.43,z+dz*2.43,3.071,5.142,atan2(dx,dz))
    if(u>.9)stem(rows[i][7],1+.32*sin(i),i)
   }
  }
  skin(rows,[bed,wall,lip,cap,lip,earth,turf,turf,turf])
 }
 // 图书馆北门到东南端的低矮石边。既有压顶离地有一道细亮缝，
 // 沿实际压顶的各段弦求向外偏距，下面收窄一级，留出横向砌缝与湿石脚。
 {
  const lineTop=[[3.204,-45.738,.981,.195]]
  line(lineTop,[4.128,-50.489,.981,.195],3)
  const a0=.197,a1=1.303
  for(let j=1;j<=4;j++){
   const a=lerp(a0,a1,j/4)
   lineTop.push([7.085-3.008*cos(a),-49.91-3.008*sin(a),cos(a),sin(a)])
  }
  line(lineTop,[15.519,-55.351,.15,.992],5)
  line(lineTop,[56.928,-56.366,.023,1],15)
  const rows=[]
  for(let i=0;i<lineTop.length;i++){
   const [x,z,dx,dz]=lineTop[i],f=fade(i,2.3),w=.771+.515*fade(i-9,3.44)
   const p=(s,h)=>[x+s*dx,lerp(foot,h,f),z+s*dz]
   rows.push([p(.025,foot),p(.067,.11),p(.106,.184),p(.158,.205),
    p(w-.097,.249),p(w,.229),p(w+.106,.08),p(w+.209,foot)])
  }
  const arc=[]
  for(let i=0;i<=20;i++){
   const a=i*PI/24,dx=sin(a),dz=-cos(a)
   const f=fade(20-i,1.314)
   const o=(d,y)=>[57+d*dx/cos(PI/48),lerp(foot,y,f),-6+d*dz/cos(PI/48)]
   arc.push([o(50.208,foot),o(50.151,.103),o(50.12,.186),o(50.064,.212),
    o(49.664,.235),o(49.573,.198),o(49.344,.082),o(49.191,foot)])
  }
  // 北门直线压顶和第一块弧石相差半块，收在横向的转角大料上。
  rows[rows.length-1]=arc[0]
  B(56.947,-55.271,foot,.543,.981,.456,0xb2ab9d,stone,0,-.033)
  skin(rows.reverse(),[bed,wall,lip,cap,lip,wall,bed])
  skin(arc.reverse(),[bed,wall,lip,cap,lip,wall,bed])
 }
}
