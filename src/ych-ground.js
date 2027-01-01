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
     if(k===111)f.uv.push(p[0]*.94,p[1]*.94)
     else f.uv.push((p[0]-current.cx)/current.texSize+.5,.5-(p[1]-current.cz)/current.texSize)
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
  if(x< -269||x> -216||abs(z+6)<7.24||abs(z+6)>8.79||(boxes[i+7]!==0&&boxes[i+7]!==113))continue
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
 for(let [j,[x,z,s]] of pits.entries()){
  // 临近灯座的两棵向内收边。行政楼路口的小树池也在铺装边界内收口。
  const edge=abs(z+6)
  let a=max(6.508,edge-1.096),b=max(8.493,edge+.93)
  const side=1.086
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
 groundKeep(-222.13,-6,2.5,12)
 hump(-222.13,-6,.446)
 current.noLine.push([-222.13,-6,1,0,.612,5.843])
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
  const {left,right,ribbon,flowers}=yAxisPlan(),cx=(left+right)*.5,w=right-left
  groundKeep(cx,-6,w+.193,28.546)
  function clearance(x,z){
   let gap=9
   for(let j=1;j<ribbon.length;j++)gap=min(gap,distLine(x,z,...ribbon[j-1],...ribbon[j]))
   return gap
  }
  for(let [x,z,a] of flowers){
   const rows=[]
   for(let i=0;i<=24;i++){
    const t=(i%24)*PI/12,u=3.978*cos(t),v=3.594*sin(t)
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
   for(let i=-13;i<=13;i++)B(cx+2.829*i,-6+s*14.112,-.012,2.804,.191,.219,i%3?0xb5a58a:0xbdad92,12)
   for(let q of duo){
    for(let i=0;i<4;i++)B(cx+s*(w*.5-.082),-6+q*(3.064+2.534*i),-.012,.196,2.509,.184,i%2?0xb9ad9b:0xc5b599,12)
    for(let j of duo)for(let i of duo)B(cx+s*(w*.5-1.183)+.573*j,-6+q*13.187+.503*i,-.013,1.123,.977,.084,(s+i*q>0?0xa87761:0xb58168),6)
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
 own('yCourts',()=>yBasketLand(loft,clod,tuft))
 own('yDorm6',()=>yDormGateSoil(loft,clod,tuft))
 yStudySurface()
 yTeachingSurface(loft)
 yOneShelterPavement()
 yAxisPaving()
 yTwoBrickLane()
 own('yC1',yDiningPaving)
 own('yC1',()=>yLawnGrade(loft,clod,tuft))
 own('yField',ySportsPaving)
 yEastSidewalk()
 own('yLogistics',yServiceShoulder)
 own('yC2',yMessPaving)
 own('yDorm0',yHousingTurn)
 yResidenceCourts(loft,clod,tuft)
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
     if(k===111)f.uv.push(p[1],p[0])
     else f.uv.push((p[0]-current.cx)/current.texSize+.5,.5-(p[1]-current.cz)/current.texSize)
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
   const stone=band?cap:cut?seam:[0x9c978e,111]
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
  // 实景影片 12:20 (frame_740s.jpg)：钢棚入口砖坪上的高清3D黄色网格消防禁停区，随实测砖坪剖面微抬 .024 防掩埋/闪烁。
  {
   const stationV=x=>{
    if(x<=stations[0][0])return stations[0][1]
    for(let i=1;i<stations.length;i++){
     if(x<=stations[i][0]){
      const u=(x-stations[i-1][0])/(stations[i][0]-stations[i-1][0])
      return lerp(stations[i-1][1],stations[i][1],u)
     }
    }
    return foot
   }
   const apronY=(x,dz)=>{
    const t=fade(min(x-206.645,234.809-x),1.47)
    const prof=[[-3.317,.068],[-2.94,.086],[-.012,stationV(x)],[2.94,.086],[3.317,.068]]
    let h=.086
    for(let i=1;i<prof.length;i++){
     if(dz<=prof[i][0]){
      const u=(dz-prof[i-1][0])/(prof[i][0]-prof[i-1][0])
      h=lerp(prof[i-1][1],prof[i][1],clamp(u,0,1))
      break
     }
    }
    return lerp(foot,h,t)
   }
   const paint=(x0,dz0,x1,dz1,w=.19)=>{
    const len=hypot(x1-x0,dz1-dz0),n=max(2,ceil(len/1.1))
    const nx=-(dz1-dz0)/len*w*.5,nz=(x1-x0)/len*w*.5,rows=[]
    for(let i=0;i<=n;i++){
     const u=i/n,x=lerp(x0,x1,u),dz=lerp(dz0,dz1,u)
     const yA=apronY(x-nx,dz-nz)+.024,yB=apronY(x+nx,dz+nz)+.024
     rows.push([[x-nx,z0+dz-nz,yA],[x+nx,z0+dz+nz,yB]])
    }
    loft(rows,[[0xebb946,6]])
   }
   const gx0=208.15,gx1=214.55,gz0=-2.85,gz1=2.85
   paint(gx0,gz0,gx1,gz0,.21);paint(gx1,gz0,gx1,gz1,.21)
   paint(gx1,gz1,gx0,gz1,.21);paint(gx0,gz1,gx0,gz0,.21)
   paint(gx0,gz0,gx1,gz1,.16);paint(gx0,gz1,gx1,gz0,.16)
   paint((gx0+gx1)*.5,gz0,(gx0+gx1)*.5,gz1,.15)
   paint(gx0,0,gx1,0,.15)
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
  loft(walk,[grit,edge,grit,[0xad7869,111],[0xad7869,111],border,dark,grit])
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
   const x=213.045+.053*cos(j*1.961),h=1+.139*sin(2.691*j)
   B(x,z,.104,.937,1.057,h*.684,0x4e632a,pine)
   B(x,z,.401,1.053,1.341,h*.533,j%2?0x7a3940:0x794739,pine)
   B(x+.027,z,.564,1.023,1.001,h*.641,j%2?0x8f4744:0x945648,pine)
   B(x+.012,z,.796,.638,.788,h*.543,0xa44e45,pine)
   for(let q of duo){
    tips(x-.221,z+q*.286,.491,.338*sin(j+q),.517,.379+.111*cos(j+q),j+q+1,true)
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

// 24:11、25:01 球场东栏外有一条斜落到水泥路缘的草肩。木屋和门边收进地面。
 {
  const x0=-201.477,x1=-198.224
  function green(x,z){
   const p=clamp((x-x0)/(x1-x0),0,1),t=fade(min(z-109.634,174.506-z),1.863)
   return lerp(foot,.121+.135*sin(p*PI)+.032*cos(z*.58)+.017*sin(3.32*z),t)
  }
  const rows=[]
  for(let i=0;i<=58;i++){
   const z=lerp(109.634,174.506,i/58)
   const row=[[x0-.056,z,foot]]
   for(let j=0;j<=5;j++){
    const x=lerp(x0,x1,j/5)
    row.push([x,z,green(x,z)])
   }
   row.push([x1+.099,z,foot]);rows.push(row)
  }
  loft(rows,[loam,turf,turf,turf,turf,turf,loam])
  for(let i=0;i<12;i++){
   const x=-199.841,z=112.311+5.344*i
   root(x,z,green(x,z)-.048,.978,i+10)
  }
  for(let j=0;j<82;j++){
   const x=-201.074+2.432*landNoise(j,14,228),z=110.715+.739*j
   if(j%2||!mobile)sprout(x,z,green(x,z)-.019,.127+.115*landNoise(j,5,114),j)
   if(j%5===0)clod(x,z,green(x,z)-.042,.269,.199,.084,.837*j)
  }
  // 转角带小半径弧形的浅灰缘石、减浅的草坡和铁树下几块切面不同的石头。
  const slope=[],cx=-191.346,cz=110.883,r=2.067
  for(let i=0;i<=8;i++){
   const z=lerp(108.816,118.677,i/8),left=z>cz?cx-r:cx-Math.sqrt(max(0,r*r-(z-cz)**2))
   const row=[[left,z,foot],[left+.124,z,.155]]
   for(let k=0;k<=6;k++){
    const x=lerp(left+.257,-187.46,k/6)
    const grade=.196+.035*sin(x*3.27+z*.418)+.042*cos(z*2.446)
    row.push([x,z,lerp(.105,grade,fade(min(z-108.816,118.677-z),1.93))])
   }
   row.push([-187.442,z,foot]);slope.push(row)
  }
  loft(slope,[curb,loam,turf,turf,turf,turf,turf,turf,loam])
  const bend=[]
  for(let i=0;i<=10;i++){
   const a=H*i/10,c=cos(a),s=sin(a)
   const p=(d,h)=>[cx-d*c,cz-d*s,h]
   bend.push([p(r-.259,foot),p(r-.04,.196),p(r+.157,.209),p(r+.182,.043),p(r+.383,.019),p(r+.492,foot)])
  }
  loft(bend,[turf,lip,curb,[0xb59a68,12],joint])
  for(let j=0;j<5;j++)B(-193.461,111.647+j*1.546,-.052,.179,1.538,.239,0xb9b5aa,stone)
  B(-189.381,108.721,-.073,3.917,.169,.268,0xada89b,stone)
  for(let j=0;j<5;j++)clod(-191.31+.751*j,111.42+.448*sin(j),.217,.612,.429,.391+.191*sin(j),.355*j,0x9d9383,0x71675b)
  for(let j=0;j<17;j++)sprout(-192.776+4.516*landNoise(j,22,161),112.362+.357*j,.136,.139+.046*(j%3),j)
  B(-192.038,117.942,.075,.882,.746,.121,0xa49f94,stone)
  B(-192.038,117.942,.181,.662,.551,.047,0x827a6d,6)
  B(-192.038,117.942,.224,.565,.438,.022,0x989385,stone)
  // 校方航拍及 23:15 可见田径场直道外的紫叶和黄杨球，地势比跑道略高。
  const planted=[]
  for(let i=0;i<=16;i++){
   const z=lerp(182.237,208.834,i/16),row=[]
   for(let j=0;j<=13;j++){
    const x=lerp(-225.565,-204.534,j/13)
    const t=fade(min(z-182.237,208.834-z,x+225.565,-204.534-x),2.593)
    row.push([x,z,lerp(foot,.294+.139*sin(x*.402-z*.328)+.168*cos(.313*x+.685*z),t)])
   }
   planted.push(row)
  }
  loft(planted,[])
  for(let j=0;j<46;j++){
   const x=-224.731+18.746*landNoise(j,49,891),z=184.093+22.681*landNoise(j,2,117)
   sprout(x,z,.303,.197,j)
  }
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
  // 石沿内的草从较低的覆土上长出，中央留给涂白树干。
  for(let j of [-2,-1,1,2]){
   const x=-49.161,z=-76+Math.sign(j)*(12.77+(abs(j)-1)*8.511)
   for(let k=0;k<24;k++){
    const a=k*2.422,r=.773+.46*landNoise(j,k,71)
    sprout(x+r*cos(a),z+r*sin(a),.746,.243+.128*sin(k*2.65),k+11)
   }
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
    const x=lerp(-108.331,-79.609,i/21),t=fade(i,1.423)
    const p=(d,y)=>[x,z+(fork(x)+d)*s,lerp(foot,y,t)]
    lane.push([p(-1.23,foot),p(-1.144,.102),p(-.989,.106),p(-.888,.069),p(.03,.112),p(.89,.068),
     p(.978,.105),p(1.127,.111),p(1.207,foot)])
   }
   // 28:23 灰色条石收边，黄褐色小砖铺底，中间一条不规则浅色踏石。
   const bed=[0xb09c82,111]
   loft(lane,[joint,lip,curb,bed,bed,curb,lip,joint])
   for(let i=0;i<31;i++){
    const x=-107.236+.848*i,z0=z+s*fork(x),a=-s*atan2(fork(x+.338)-fork(x-.338),.676)
    B(x,z0+.087*sin(1.274*i),.057,.719+.095*cos(i),.678+.184*cos(2.123*i),.075,i%3?0xc9bfad:0xc1b7a6,stone,0,a+.165*cos(i*4))
    if(i%3===2)B(x+.2,z0+.507*s,.066,.277,.237,.043,0xd0c6b8,stone,0,a-.139)
   }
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
  for(let [i,[x,v,h,u]] of [[-113.735,64.021,1.263,2.68],[-106.936,66.189,1.444,2.285],[-109.633,55.973,1.127,2.512],[-102.765,61.33,.878,1.738],[-93.632,58.803,1.098,2.413],[-83.228,61.812,.692,1.647]].entries()){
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

 own('ylib',yLibraryCourt)
 own('ylib',yLibraryLot)
 own('ylib',()=>yLibraryPoolEdge(loft))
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
   const center=fade(3.788-abs(x-cx),.976)
   const p=(z,h)=>[x,z,lerp(foot,h,taper)]
   const y=.087+.028*cos(.35*x)+.046*center
   aprons.push([p(-57.31,foot),p(-54.183,lerp(foot,.111,center)),p(-50.644,lerp(foot,.132,center)),
    p(-50.157,.046+.075*center),p(-45.525,y),p(-41.946,.061+.085*center),
    p(-41.404,lerp(foot,.127,center)),p(-36.611,lerp(foot,.091,center)),p(-34.962,foot)])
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
   for(let [z,u,n] of [[-38.196,13.331,6],[-53.712,15.873,4]]){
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

 own('yDorm2',()=>yDormVerge(loft,clod,sprout,root))
 // 公寓间的两块草地。西面一片留有小树苗，东面一片保留开阔草皮。
 // 纵向小路两侧的树根与绿地共用一个低矮路肩，随路口逐段收低。
 {
  const center=-38.875,a=141.377,b=181.908
  groundKeep(-38.65,160.324,95.992,38.728)
  const path=[]
  for(let i=0;i<=24;i++){
   const z=lerp(a,b,i/24),f=fade(min(z-a,b-z),1.627)
   const p=(x,h)=>[center+x,z,lerp(foot,h,f)]
   path.push([p(-2.341,foot),p(-2.144,.197),p(-1.996,.182),p(-1.889,.091),p(-1.712,.073),
    p(-1.613,.092),p(0,.136+.024*cos(.421*z)),p(1.613,.092),p(1.712,.073),p(1.889,.091),
    p(1.996,.182),p(2.144,.197),p(2.341,foot)])
  }
   // 19:11 过树荫的小道是错缝灰砖，取消混凝土板分缝和重复画上的横线。
   const brick=[0x968f84,111]
   loft(path,[loam,lip,curb,joint,step,brick,brick,step,joint,curb,lip,loam])
  for(let s of duo){
   const rows=[],d=s<0?48.019:48.501
   function surface(x,z){
    const f=fade(min(z-a,b-z),4.887)*fade(d-x,4.762)
    const dip=min(1,abs(z-161.852-sin(.17*x)*1.941)/4.481)
    const h=.277+.097*cos(.224*x+.178*z)+.069*sin(.281*z-.17*x)+.048*sin(.46*z+.251*x)
    const rim=.113+.114*fade(x-2.199,2.456)+.043*sin(.471*z)
    return lerp(foot,lerp(rim,h*(.469+.511*dip),fade(x-4.4,6.423)),f)
   }
   for(let i=0;i<=23;i++){
    const z=lerp(a,179.933,i/23),f=fade(min(z-a,b-z),3.291)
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
    if(z>b-2.02)continue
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
    const [x,z]=ySaplingPlace(j,k)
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
  B(56.947,-55.488,foot,.543,.742,.456,0xb2ab9d,stone,0,-.033)
  skin(rows.reverse(),[bed,wall,lip,cap,lip,wall,bed])
  skin(arc.reverse(),[bed,wall,lip,cap,lip,wall,bed])
 }
}

// 室外铺装在真实高程上传递局部砖缝坐标，不复用整张底图的像素。
function yPavePanel(x0,x1,z0,z1,rise,color,k=111,turn=false,scale=1,variant=0){
 if(x1-x0<.0002||z1-z0<.0002)return
 const point=(x,z)=>[x,typeof rise==='function'?rise(x,z):rise,z]
 const a=point(x0,z0),b=point(x0,z1),c=point(x1,z1),d=point(x1,z0)
 const u=(a[1]+b[1]-c[1]-d[1])/(2*(x1-x0)),v=(a[1]+d[1]-b[1]-c[1])/(2*(z1-z0)),r=1/hypot(u,v,1)
 const f=facets,head=f.uv.length
 landQuad(a,b,c,d,[u*r,r,v*r],color,k,variant)
 let j=head
 for(let p of [a,b,c,d]){
  f.uv[j++]=p[turn?2:0]*scale
  f.uv[j++]=p[turn?0:2]*scale
 }
 for(let q=head;q<head+8;q+=2)f.code[q]=part
}
function yStudySurface(){
 const paving=yPavePanel,stone=0xb7b0a2,earth=0x847051,rose=0xac7767,dust=0x9e988d
 const blunt=(t,a,b)=>clamp(min(t-a,b-t),0,1)
 // 临街的横剖面。矮缘石、压顶与人行面之间只留一道嵌边。
 function kerb(x,z,end,height,turn=false,side=1){
  const h=u=>typeof height==='function'?height(u):height
  const a=turn?z:x,b=turn?x:z
  const section=(u,v,start,finish,col,k)=>{
   const q=b+side*u,p=b+side*v
   const f=(x,z)=>{
    const d=((turn?x:z)-q)/(p-q)
    const y=h(turn?z:x)
    return lerp(start<0?start:start*y,finish<0?finish:finish*y,d)
   }
   const lo=min(q,p),hi=max(q,p)
   if(turn)paving(lo,hi,a,end,f,col,k,true)
   else paving(a,end,lo,hi,f,col,k)
  }
  section(0,.037,-.034,.933,0x87837a,101)
  section(.037,.071,.933,1.125,0xb9b3a9,100)
  section(.071,.271,1.125,1.125,0xc7c1b3,100)
  section(.271,.295,1.125,.96,0x9e998f,100)
 }
 function treeBed(x,z,r,base){
  // 四段细花岗岩，中间夯土低于人行面。
  const w=r-.097
  for(let s of duo){
   paving(x-r,x+r,z+s*r-(s>0?.097:0),z+s*r+(s<0?.097:0),base+.021,stone,100)
   const xx=x+s*(r-.049)
   paving(xx-.049,xx+.049,z-w,z+w,base+.021,stone,100,true)
   {
    const v=z+s*(w-.031)
    paving(x-w,x+w,v-.031,v+.031,(xx,zz)=>base+.021-.096*clamp((w-abs(zz-z))/.062,0,1),0x898075,105)
    const u=x+s*(w-.031)
    paving(u-.031,u+.031,z-w,z+w,(xx,zz)=>base+.021-.096*clamp((w-abs(xx-x))/.062,0,1),0x877e77,105)
   }
  }
  paving(x-w+.062,x+w-.062,z-w+.062,z+w-.062,base-.076,earth,105)
  for(let n=0;n<5;n++){
   const a=x*2.84+n*2.4,r0=.422+.179*sin(z*2.33+n*3.374),dx=r0*cos(a),dz=r0*sin(a)
   overheadBar(x+.362*dx,z+.362*dz,base+.041,x+dx,z+dz,base-.068,.082+.013*cos(a*2),0x74543e)
  }
 }
 // 交通大楼。临门一排石块，主楼和窄门之间有一幅连续的砖步道。
 own('traffic',()=>{
  groundKeep(95.34,-196.135,72.841,14.655)
  const spans=[[59.521,100.806],[110.861,121.184],[124.563,131.178]]
  for(let [a,b] of spans){
   const curb=u=>.048+.129*blunt(u,a,b)
   const cuts=[a,a+1.046,b-1.046,b]
   for(let i=0;i<3;i++)kerb(cuts[i],-188.982,cuts[i+1],curb,false,-1)
   paving(a,b,-189.436,-189.277,.116,0x756d5e,105)
   // 覆土与木本根区相交，树干从树皮色底盘穿出。
   for(let i=1;i<cuts.length;i++){
    const h=(x,z)=>.079+blunt(x,a,b)*(.081+.015*sin(2.134*x)+.009*sin(.93*z))
    paving(cuts[i-1],cuts[i],-194.672,-189.436,h,0xa1956f,105)
   }
   for(let x of [63,68,73,79,86,91,96,116,125.967,129.643]){
    if(x<=a||x>=b)continue
    for(let s of duo){
     B(x+s*.428,-192.647,.124,.646,.931,.074,0x816843,12,0,.135*s)
     B(x,-192.647+s*.51,.142,.673,.523,.049,0x7b6041,12,0,-.21*s)
    }
   }
  }
  for(let [left,right] of [[100.806,110.861],[121.184,124.563]]){
   paving(left,right,-194.672,-188.946,(x,z)=>.058+.074*clamp((-z-188.94)/.864,0,1),rose)
   for(let x of [left+.067,right-.067])paving(x-.063,x+.063,-194.672,-188.946,(x,z)=>.067+.081*clamp((-z-188.94)/.864,0,1),stone,100,true)
  }
  paving(59.521,131.178,-194.823,-194.672,.161,stone,100)
  paving(59.521,131.178,-198.637,-194.823,(x,z)=>.134-.009*(z+194.82),0xae7567,111,true)
  paving(59.521,131.178,-198.793,-198.637,.168,0xb2a496,100)
  paving(59.521,131.178,-201.046,-198.793,(x,z)=>.156+.042*(z+198.793),0xad776a,111,true)
 })
 for(let [x0,x1,z0,z1,cx,ps,west=x1<202,turn=false] of [...yNorthWalks(),...yWestWalks(),...ySouthWalks()]){
  const mid=(x0+x1)*.5,at=(z0+z1)*.5
  if(turn)groundKeep(at,mid,z1-z0+.127,x1-x0+.39)
  else groundKeep(mid,at,x1-x0+.39,z1-z0+.127)
  const strip=(l,r,a,b,rise,c,k)=>turn?
   paving(a,b,l,r,(x,z)=>rise(z,x),c,k,false):paving(l,r,a,b,rise,c,k,true)
  const bx=west?x1:x0,dir=west?-1:1
  const ht=z=>.068+.093*blunt(z,z0,z1)
  const zcuts=[z0,z0+.986,...ps.flatMap(z=>[z-.943,z+.943]),z1-.986,z1].sort((a,b)=>a-b)
  for(let j=1;j<zcuts.length;j++){
   const a=zcuts[j-1],b=zcuts[j],zm=(a+b)*.5
   if(turn)kerb(a,bx,b,ht,false,dir)
   else kerb(bx,a,b,ht,true,dir)
   const center=ps.find(z=>abs(zm-z)<.9429)
   const lo=west?x0+.092:x0+.295,hi=west?x1-.295:x1-.092
   for(let [l,r]of(center?[[lo,cx-.943],[cx+.943,hi]]:[[lo,hi]])){
    strip(l,r,a,b,(x,z)=>ht(z),west?rose:0xa77261,111)
   }
   strip(west?x0:x1-.092,west?x0+.092:x1,a,b,(x,z)=>ht(z)+.009,stone,100)
  }
  for(let z of ps)treeBed(turn?z:cx,turn?cx:z,.943,.161)
 }
 for(let machine of [false,true]){
  const zc=machine?-151.1:-210.57,deep=machine?6.53:6.354,x0=machine?189.963:187.241
  const left=zc-deep,right=zc+deep
  const h=(x,z)=>.039+.096*clamp((197.961-x)/1.292,0,1)
  groundKeep((x0+197.961)/2,zc,197.961-x0+.417,deep*2+.384)
  for(let [l,r] of [[x0,196.669],[196.669,197.961]])paving(l,r,left,right,h,dust,111,false,1.072)
  if(!machine){
   // 11:51 冶金楼的禁停线画在小方砖上。大叉纵横中段错开，中央是一组四角小格。
   const paint=(x,z,u,v,w=.129)=>{
    const l=hypot(u-x,v-z),dx=(v-z)*w/(2*l),dz=(x-u)*w/(2*l)
    const cut=(a,b)=>[a,h(a,b)+.017,b]
    const n=ceil(l/.581)
    for(let j=1;j<=n;j++){
     const p=lerp(x,u,(j-1)/n),q=lerp(z,v,(j-1)/n),r=lerp(x,u,j/n),s=lerp(z,v,j/n)
     landQuad(cut(p-dx,q-dz),cut(r-dx,s-dz),cut(r+dx,s+dz),cut(p+dx,q+dz),[0,1,0],0xe7bf5c,110)
    }
   }
   const l=189.516,r=196.516,s=zc-5.248,t=zc+5.248,m=(l+r)*.5
   paint(l,s,r,s);paint(r,s,r,t);paint(r,t,l,t);paint(l,t,l,s)
   paint(l,s,r,t);paint(l,t,r,s)
   for(let side of duo){
    const q=zc+side*1.684
    paint(m-1.123,q,m+1.123,q,.101)
    paint(m+side*1.123,zc-1.684,m+side*1.123,zc+1.684,.101)
   }
   const x=194.141,z=zc+2.692
   B(x,z,.114,.719,1.124,.055,0x7b796e,stone)
   B(x,z,.166,.654,1.056,.022,0x9f998b,stone)
   for(let s of duo)B(x,z+s*.413,.188,.142,.041,.021,0x625c54,6)
  }
 }
 // 工程训练中心与机器人中心间的侧门，以及树穴背后靠墙的窄砖道。
 paving(206.039,209.532,-220.938,-217.262,(x,z)=>.038+.072*clamp((x-206.039)/1.269,0,1),0xaca497)
 groundKeep(211.069,-216.481,3.584,39.429)
 for(let [a,b] of [[-235.47,-220.938],[-220.938,-217.262],[-217.262,-197.419]]){
  paving(209.532,209.732,a,b,.152,stone,100,true)
  paving(209.732,212.723,a,b,.14,a===-220.938?0xaba294:0xb27a67,111,true)
  paving(212.723,212.856,a,b,.143,stone,100,true)
 }
 for(let [a,b] of [[-183.676,-141.872],[-140.738,-122.598]]){
  groundKeep(206.825,(a+b)*.5,1.635,b-a)
  const y=z=>.084+.033*blunt(z,a,b)
  for(let [l,r] of [[a,a+1],[a+1,b-1],[b-1,b]]){
   kerb(206.087,l,r,y,true,1)
   paving(206.382,207.452,l,r,(x,z)=>y(z),0xb19c88,111,true)
  }
 }
}

// 01:41–04:09。一教东侧水边是连续灰石步道，窄深色石带垂直于主路，门廊内转为方砖拼花。
function yTeachingSurface(loft){
 const tile=yPavePanel,walk=0xb9b7ae,slate=0x727371,lip=0xc8c6bf
 const cuts=[-113.711,-112.334,-105.027,-98.364,-91.582,-84.839,-78.173,-71.392,-64.778,-58.021,-51.282,-44.637,-37.853,-34.126,-32.012]
 const top=(x,z)=>.056+.064*clamp(min(z+113.711,-32.012-z)/1.31,0,1)+.026*clamp(1-abs(x+54.857)/4.606,0,1)
 groundKeep(-54.816,-72.84,10.629,82.622)
 for(let j=1;j<cuts.length;j++){
  const a=cuts[j-1],b=cuts[j],lo=a+(j>1?.196:0)
  for(let [l,r] of [[-59.517,-54.857],[-54.857,-49.545]]){
   tile(l,r,lo,b,top,walk,111,false,.448)
   if(j>1)tile(l,r,a,lo,top,slate,100)
  }
  tile(-59.762,-59.517,a,b,top,0x87837a,100,true)
  tile(-59.97,-59.762,a,b,(x,z)=>lerp(.022,top(x,z),(x+59.97)/.208),0xada99d,100,true)
 }
 for(let [a,b] of [[-101.048,-84.384],[-67.619,-50.961]]){
  tile(-49.545,-47.533,a,b,.119,0xaaa49b,111,true,.546)
 }
 for(let z of [-110.214,-75.714,-42.664]){
  const x=-47.267
  B(x,z,.181,.693,.677,.039,0x4f5450,6)
  B(x,z,.211,.612,.604,.026,0xa38a42,6)
  for(let i of [-1,0,1])B(x+.173*i,z,.237,.069,.519,.015,0xc7ae6e,6)
 }
 // 连廊下方一列浅色石板和棕色腰线，在两处十字口与庭院内的菱形拼花相接。
 groundKeep(-82.341,-76,6.784,74.578)
 const tc=-82.341
 for(let i=-6;i<=6;i++){
  const m=-76+i*5.625
  for(let s of duo)tile(tc+s*2.496-.127,tc+s*2.496+.127,m-2.811,m+2.814,.12,0x675a58,100,true)
  tile(tc-2.369,tc+2.369,m-2.811,m-.198,.103,0xc6c0b6,111,false,.442)
  tile(tc-2.369,tc+2.369,m-.198,m+.198,.103,0x8c726a,111,false,.537)
  tile(tc-2.369,tc+2.369,m+.198,m+2.814,.103,0xc6c0b6,111,false,.442)
 }
 for(let z of [-92.875,-59.125]){
  yAnnexLawn(loft,z)
  // 斜拼灰石收口。菱形地砖用实际切角，低于相邻柱脚的压顶。
  const dark=0x888682
  groundKeep(-86.583,z,3.553,4.936)
  const unit=1.134
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const x=-88.366+(j+.5)*unit,v=z+(i-1.5)*unit
   tile(x-.567,x+.567,v-.567,v+.567,.116,dark,105)
   landQuad([x-.556,.126,v],[x,.126,v+.556],[x+.556,.126,v],[x,.126,v-.556],[0,1,0],(j+i)%2?0xc3beb1:0xd7d0bf,105)
  }
 }
}

function yOneShelterPavement(){
 const tile=yPavePanel
 groundKeep(-191.622,-106.57,30.41,15.757)
 const across=[-206.444,-205.423,-201.642,-200.967,-195.486,-194.812,-188.424,-187.757,-181.476,-180.814,-176.908]
 const h=(x,z)=>.034+.076*clamp((x+206.444)/1.021,0,1)
 for(let j=1;j<across.length;j++){
  const x0=across[j-1],x1=across[j]
  if(j>1&&j%2===1)tile(x0,x1,-114.32,-98.927,h,0xc7c3b8,102,true)
  else tile(x0,x1,-114.32,-98.927,h,0x9c9383,111,true)
  for(let z of [-114.375,-98.878])tile(x0,x1,z-.082,z+.082,(x,z)=>h(x,z)+.037,0xbcb6a8,100)
 }
 // 地面的黄框文字磨损严重，保留禁停的语义。
 const x0=-205.121,x1=-202.293,z0=-111.776,z1=-106.967,paint=0xd1b05e
 for(let x of [x0,x1])tile(x-.074,x+.074,z0,z1,.123,paint,110,true)
 for(let z of [z0,z1])tile(x0-.073,x1+.073,z-.067,z+.067,.123,paint,110)
 for(let [j,ch] of [...'禁止停车'].entries()){
  const n=letterSlot(ch),x=(x0+x1)/2,v=(z0+z1)/2+(j-1.5)*.816,r=.396
  if(n>=0)landQuad([x-r,.127,v-r],[x-r,.127,v+r],[x+r,.127,v+r],[x+r,.127,v-r],[0,1,0],paint,16,n)
 }
 // 框外两只方盖板，以及北侧砖道上的深色窄排水格栅。
 for(let [x,z] of [[-201.29,-111.216],[-189.194,-108.774]]){
  B(x,z,.091,1.349,.974,.049,0x837d70,6)
  B(x,z,.121,1.219,.846,.041,0xada699,stone)
  for(let t of duo)B(x+.438*t,z,.156,.168,.046,.019,0x766e63,6)
 }
 for(let x of [-204.174,-197.158,-183.388]){
  B(x,-114.004,.082,.881,.316,.058,0x3f413e,6)
  for(let j=-4;j<=4;j++)B(x+j*.094,-114.004,.128,.042,.271,.029,0x7e807b,6)
 }
}

// 26:45 的两道台阶、暗灰石线，往图书馆走到 27:29 仍是同一种浅石板。
// 按轴线分块放样，中间给草坪和三列树池留位置，侧边收坡到两栋教学楼原门槛。
function yAxisPaving(){
 const {plaza,rows,west,north,south,left,right}=yAxisPlan(),stone=0xaaa8a4,dark=0x77736d
 const x0=-206.474,lip=-201.166,top=-200.601,x1=-63.098
 const low=-29.813,hi=27.608
 groundKeep((x0+x1)*.5,(low+hi)*.5,x1-x0+.154,hi-low+.133)
 const base=x=>{
  if(x<lip)return .056+.027*clamp((x-x0)/3.818,0,1)
  if(x<top)return .211
  if(x<=-191.147)return .339
  if(x<=-172.372)return lerp(.339,.173,(x+191.147)/18.775)
  return .173-.133*clamp((x+69.224)/6.126,0,1)
 }
 const ramp=(x,z)=>x<=-188.292?.083+.229*clamp((x+201.639)/13.347,0,1):
  lerp(.312,full(x,z),clamp((x+188.292)/8.128,0,1))
 const full=(x,z)=>lerp(.043,base(x),clamp(min(z-low,hi-z)/3.8,0,1))
 const cuts=[x0,-202.733,lip,top,-199.897,-199.191,-191.147,-188.292,-180.164,...plaza,left,...south,right,x1]
 const xs=[...new Set([...cuts,...[...plaza,...south].flatMap(x=>[x-1.079,x-.911,x+.912,x+1.083])])].sort((a,b)=>a-b)
 const zs=[low,-26.013,-24.108,-20.238,-19.993,-19.869,-18.378,-17.964,...rows.flatMap(z=>[z-.827,z-.648,z+.644,z+.814]),7.896,8.238,9.311,19.702,21.161,23.808,24.224,hi]
 const band=(x,o)=>abs(x-o)>.881&&abs(x-o)<1.097
 for(let i=1;i<xs.length;i++){
  const u=xs[i-1],v=xs[i],x=(u+v)*.5
  const visible=x>top&&[...plaza,...south].some(t=>band(x,t))
  for(let j=1;j<zs.length;j++){
   const a=zs[j-1],b=zs[j],z=(a+b)*.5
   if(x>left&&x<right&&z>-19.994&&z<7.896)continue
   if(x>-199.192&&x<-180.164&&z>-19.869&&z<7.895)continue
   const joint=x>top&&(
    x<-199.897||visible||z>-20.238&&z<-19.993||z>7.896&&z<8.238||
    x>-180.164&&x<left&&rows.some(t=>abs(t-z)>.61&&abs(t-z)<.84))
   const sidewalk=x<-202.732&&abs(z+6)>14.4
   const incline=z>24.221&&x< -180.164
   const h=(px,pz)=>{
    if(incline)return ramp(px,pz)
    if(x<lip)return base(min(px,lip-.001))
    if(x<top)return .211
    return full(px,pz)
   }
   yPavePanel(u,v,a,b,h,joint?dark:sidewalk?0xb48474:stone,111,true,joint?.694:sidewalk?1:.421)
  }
 }
 for(let [x,y,h] of [[lip,.039,.172],[top,.151,.188]]){
  for(let [z0,z1,n] of [[-29.813,-19.876,10],[7.891,21.23,12],[-19.876,7.891,25]]){
   const d=(z1-z0)/n
   for(let j=0;j<n;j++){
    const z=z0+(j+.5)*d
    B(x,z,y,.072,d-.012,h-.003,j%3?0x9a958c:0xa19f97,100)
    B(x-.013,z,y+h-.017,.112,d-.009,.024,0xc8c5bc,stone)
   }
  }
 }
 // 浅色导边镶入坡道，外侧石块露出斜面厚度。
 for(let z of [24.204,27.621]){
  const a=-201.639,b=-188.292,n=17
  for(let j=0;j<n;j++){
   const x=lerp(a,b,(j+.5)/n)
   B(x,z,.014,(b-a)/n-.008,.125,ramp(x,z)+.037,0xb1aba0,stone)
  }
 }
}

function yTwoBrickLane(){
 const stone=yPavePanel,dark=0x88867e
 groundKeep(-74.487,32.247,8.159,9.72)
 stone(-78.439,-70.354,27.608,32.929,(x,z)=>.043+.067*clamp((z-27.608)/5.321,0,1),0xa5a39d,111,false,.46)
 for(let x of [-76.447,-71.947]){
  for(let [a,b,h,k] of [[16.316,23.808,.173,.173],[23.808,27.608,.173,.043],[27.608,32.929,.043,.11]])
   stone(x-.071,x+.071,a,b,(x,z)=>lerp(h,k,(z-a)/(b-a))+.013,0x706d65,100,true)
 }
 // 28:21 赭色小砖地中嵌青灰分格带。每一道收口都跟随两边的高差。
 const xs=[-83.994,-82.675,-79.675,-79.187,-74.881,-74.273,-70.558,-69.433]
 const zs=[47.093,49.046,49.404,52.142,56.277,59.606,60.171,63.822,67.647,70.89,71.309,77.863,80.371,80.907,84.78,89.28,89.77,93.594,95.359]
 groundKeep(-76.27,71.093,14.514,48.62)
 groundKeep(-68.351,67.857,4.688,4.694)
 stone(-70.558,-66.187,65.585,70.097,.143,0xab9d89,114)
 stone(-70.558,-66.187,70.097,70.358,.143,0x848380,111,false,.627)
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
  const a=xs[i-1],b=xs[i],c=zs[j-1],d=zs[j]
  if(b< -79.675)continue
  if(a< -79.675&&c<70.89&&d>49.046)continue
  if(a>=-70.558&&d>56.278)continue
  const border=i===3||(i===5&&c<70.89)||j===2||j===6||j===10||j===13||j===16
  const grade=(x,z)=>{
   const edge=clamp(min(x+82.675,-69.433-x,95.359-z)*.927,0,1)
   return .061+.089*edge+.034*clamp(1-abs(x+74.193)/3.821,0,1)
  }
  stone(a,b,c,d,grade,border?dark:0xad9c86,border?111:114,j%3!==1,border?.63:.824)
 }
 for(let z of [49.768,70.245]){
  B(-78.811,z,.128,.618,.791,.041,0x535654,6)
  for(let i=-2;i<=2;i++)B(-78.811+i*.115,z,.154,.054,.782,.039,0x969289,6)
  for(let s of duo)B(-78.811,z+s*.358,.154,.691,.062,.043,0xb4b4ae,6)
 }
}

// 22:15、22:18 广场是细密的人字铺小砖，浅色大石带沿纵横两个方向交叉。
// 三块地面共用角点高程。分隔带本身也是一条面，不叠加在砖地上。
function yDiningPaving(){
 const left=-190.161,right=-146.799,top=166.933,end=181.326,dx=(right-left)/8,dz=(end-top)/3
 const grid=(v,n,d)=>Array.from({length:n},(_,i)=>v+d*i)
 function bands(lo,hi,centers,width){
  let a=[lo,hi]
  for(let x of centers)for(let s of duo){
   const t=x+s*width*.5
   if(t>lo&&t<hi)a.push(t)
  }
  a.sort((p,q)=>p-q)
  return a.slice(1).map((b,i)=>[a[i],b,centers.some(c=>abs(c-(a[i]+b)*.5)<width*.5)])
 }
 function square(x0,x1,z0,z1,X,Z,w,k,col,accent){
  const xx=bands(x0,x1,X,w),zz=bands(z0,z1,Z,w)
  const grade=(x,z)=>.135-.071*clamp((z-176.719)/4.936,0,1)-.041*clamp((-186.341-x)/4.197,0,1)
  for(let [a,b,xBand] of xx)for(let [c,d,zBand] of zz){
   const band=xBand||zBand
   yPavePanel(a,b,c,d,grade,band?accent:col,band?111:k,xBand&&!zBand,band?.474:.927)
  }
 }
 const khaki=0xa5947c,ivory=0xceccc4
 groundKeep(-168.456,169.46,44.183,25.162)
 const cut=-182.783,lip=174.896
 square(left-.261,right+.261,top-.261,lip,grid(left,9,dx),grid(top,3,dz),.522,114,khaki,ivory)
 square(left-.261,cut,lip,end+.261,grid(left,3,dx),grid(top,4,dz),.433,111,0xaa9f8a,0xc5bfaf)
 yPavePanel(cut,right+.261,lip,lip+.223,.134,0xb2aaa0,100)
 square(left-.261,-166.324,157.177,top-.261,grid(left,5,dx),grid(top-2*dz,2,dz),.522,114,khaki,ivory)
 square(-166.324,-146.538,157.177,top-.261,[-163.053,-158.529,-154.006,-149.798,-146.866],[161.139,165.411,165.845],.192,111,0xb7b0a4,0x736e67)
 groundKeep(-148.379,139.449,4.742,50.646)
 square(-150.796,-146.538,120.778,157.177,[-149.798,-146.866],grid(122.072,8,4.524),.192,111,0xb7b0a4,0x736e67)
 // 北阶和黄格之间不设分车路缘，降坡直到车行道边缘。东侧留出自行车通道。
 groundKeep(-168.424,114.767,44.139,12.891)
 const us=[-190.422,-187.449,-175.334,-172.186,-157.486,-150.796,-149.798,-146.538]
 const vs=[108.482,108.72,109.375,110.802,117.438,120.778]
 for(let i=1;i<us.length;i++)for(let j=1;j<vs.length;j++){
  const a=us[i-1],b=us[i],c=vs[j-1],d=vs[j]
  const grade=(x,z)=>{
   const t=clamp(min(x+172.16,-157.464-x)*.56,0,1)
   const h=.135-.061*clamp((-187.449-x)/2.973,0,1)
   return h-(h-(.025+.111*(1-t)))*clamp((110.802-z)/2.32,0,1)
  }
  if(i===1)continue
  yPavePanel(a,b,c,d,grade,j===1?0xbfbab1:i===7?0xada497:0xab9d8a,j===1?100:111,false,1.249)
 }
 for(let x of [-172.871,-156.755]){
  B(x,111.523,.104,.887,.597,.054,0x565654,6)
  for(let j=-3;j<=3;j++)B(x+.116*j,111.523,.143,.044,.561,.028,0x9c9589,6)
  for(let s of duo)B(x,111.523+s*.284,.143,.868,.063,.037,0xa9a295,6)
 }
}

// 29:09 路口红砖呈细长的弧形楔面，沿路的直线砖道收到路牙边。三块红牌立在内侧土坡。
function yHousingTurn(){
 groundKeep(-126.641,94.908,32.815,1.297)
 yPavePanel(-143.346,-110.154,94.44,95.359,(x,z)=>.146+(z-94.44)*.02,0x938c7c,111)
 groundKeep(-96.208,110.473,6.753,4.005)
 const profile=[[-99.447,112.247,.068],[-98.547,111.645,.096],[-96.22,110.62,.107],[-94.774,109.83,.086],[-93.322,108.985,.06]]
 function strip(p,q,c,k){
  const [a,b]=p,[d,e]=q
  const u=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],v=[b[0]-a[0],b[1]-a[1],b[2]-a[2]]
  let n=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]],m=1/hypot(...n)
  let f=facets,first=f.uv.length
  landQuad(a,b,e,d,n.map(v=>v*m),c,k)
  let i=first
  for(let v of [a,b,e,d]){
   f.code[i]=part
   if(k===20){
    f.uv[i++]=(v[0]-current.cx)/current.texSize+.5
    f.uv[i++]=.5-(v[2]-current.cz)/current.texSize
   }else{f.uv[i++]=v[0];f.uv[i++]=v[2]}
  }
 }
 const row=([x,z,h])=>[[x,-.023,108.518],[x,h,108.594],[x,h+.008,108.813],[x,h,z-.092],[x,h+.009,z],[x,.141,z+.371],[x,.242,max(111.386,z+.442)],[x,-.018,112.903]]
 const mats=[[0x8f877e,101],[0xb9b0a8,100],[0xa77261,111],[0xb7b0a2,100],[0x879553,20],[0xffffff,20],[0xffffff,20]]
 for(let i=1;i<profile.length;i++){
  const p=row(profile[i-1]),q=row(profile[i])
  for(let j=0;j<mats.length;j++)strip([p[j],p[j+1]],[q[j],q[j+1]],...mats[j])
 }
}

// 运动场没有抬高一整张地板。内圈塑胶跑道由当前地表着色，步道实际标高从栏杆坡向跑道和排球场。
function ySportsPaving(){
 const tile=yPavePanel,concrete=0xb7b2aa,grass=0x899485
 groundKeep(-222.791,145.716,8.636,72.939)
 groundKeep(-210.746,177.895,20.668,7.886)
 groundKeep(-195.739,178.044,12.919,5.186)
 groundKeep(-193.722,110.912,5.641,5.571)
 groundKeep(-191.891,130.184,4.028,25.271)
 groundKeep(-191.745,174.193,4.06,16.431)
 const green=(a,b,c,d,rise,planted=0)=>tile(a,b,c,d,rise,grass,119,false,1,planted)
 // 实景 23:07 西半边有长出砖孔的草，树下与球场外则露土。路肩避免高过塑胶跑道。
 for(let j=0;j<3;j++){
  const z=[109.99,119.453,147.018,181.551]
  const c=z[j],d=z[j+1],lo=j? -226.311:-225.704
  for(let i=0;i<5;i++){
   const edge=t=>lerp(lo,-224.111,t/5)
   green(edge(i),edge(i+1),c,d,x=>lerp(.018,.094,(x-lo)/(-224.111-lo)),j?(4-i)*.211:0)
  }
  green(-224.111,-220.911,c,d,(x,z)=>.094)
  green(-220.911,-219.156,c,d,(x,z)=>.021+.041595*(-219.156-x))
 }
 green(-219.156,-201.566,174.413,175.861,(x,z)=>.021+.055*(z-174.413))
 green(-219.156,-201.566,175.861,181.537,(x,z)=>.105-.017*max(0,3-abs(x+201.566)))
 tile(-201.566,-198.091,175.344,179.532,(x,z)=>.056-.009*(x+201.566),concrete,100)
 tile(-198.091,-197.746,175.344,179.532,(x,z)=>.026-.037*(x+198.091),0x9c988d,100)
 for(let s of duo)B(-199.855,177.438+s*2.047,-.112,3.459,.174,.314,0xaaa69c,stone)
 for(let x of [-200.561,-198.186])B(x,177.439,.047,.023,3.93,.013,0x7d786e,6)
 // 西边草带的浅色路缘、北段垃圾桶旁带缺口的混凝土和食堂南坪的收边。
 for(let i=0;i<38;i++){
  const z=109.984+i*1.686
  B(-198.178,z,-.096,.191,1.679,.26,0xa9a498,stone)
  B(-198.172,z,.144,.204,1.669,.062,0xbcb8ae,cornice)
 }
 for(let [a,b] of [[118.677,141.388],[164.353,181.585]]){
  const n=ceil((b-a)/2.58)
  for(let j=0;j<n;j++){
   const c=lerp(a,b,j/n),d=lerp(a,b,(j+1)/n)
   tile(-193.544,-190.422,c,d,(x,z)=>.048+.014*(x+193.544),j===1?0xb2afa8:concrete,100)
   B(-191.993,d-.009,.067,3.081,.011,.017,0x88837a,6)
  }
  tile(-193.695,-193.544,a,b,.045,0x9c9990,100)
 }
 B(-193.434,123.414,.001,.554,.938,.083,0x504e4b,6)
 for(let i=-4;i<=4;i++)B(-193.432,123.417+i*.099,.081,.518,.052,.025,0x777971,6)
 B(-199.236,174.222,-.091,1.006,1.463,.236,0xada595,stone)
}

// 13:29–16:31。车行道的浅缘石、树池、错缝红砖与苗圃侧的土肩各有横断面。
// 测距沿曲线累加，过弯不重启砖纹。分段位置同时用于树干和收水口。
function yEastSidewalk(){
 const {point,pose,spans,gaps,marks}=yEastRoad()
 const paving=0xad7860,granite=0xc1bcb4,sidewall=0x9c968f
 function panel(s,a,b,t0,t1,h0,h1,k,color){
  const edge=(u,r,h)=>{
   const [x,z]=point(u,s*r)
   return [x,h,z]
  }
  let P=[edge(a,t0,h0),edge(b,t0,h0),edge(b,t1,h1),edge(a,t1,h1)]
  if(s<0)P=[P[1],P[0],P[3],P[2]]
  const [x,y,z]=P[0],u=P[1][0]-x,v=P[1][2]-z,h=P[3][1]-y
  const nx=-v*h,ny=v*(P[3][0]-x)-u*(P[3][2]-z),nz=u*h,m=1/max(.000001,hypot(nx,ny,nz))
  const f=facets,j=f.uv.length
  landQuad(...P,[nx*m,ny*m,nz*m],color,k)
  if(k===111){
   const uv=(lo,hi,t0,t1)=>[lo,t0,hi,t0,hi,t1,lo,t1]
   const q=s>0?uv(a,b,t0,t1):uv(b,a,t0,t1)
   for(let i=0;i<8;i++)f.uv[j+i]=q[i]*1.784
  }
 }
 for(let s of duo){
  const row=marks(s),cuts=gaps(s)
  const points=spans(6.118,210.856,2.319)
  for(let u of row)for(let t of [-.871,-.738,.738,.871])points.push(u+t)
  for(let [p,q] of cuts)for(let t of [p-.95,p,q,q+.95])points.push(t)
  points.sort((a,b)=>a-b)
  for(let j=1;j<points.length;j++){
   const a=points[j-1],b=points[j]
   if(b-a<.0005)continue
   const u=(a+b)/2,t=row.find(t=>abs(t-u)<.871)
   const gap=cuts.find(([c,d])=>u>c&&u<d)
   const fallback=cuts.find(([c,d])=>u>c-.95&&u<d+.95)
   const [x,z,angle]=pose(u,s*6.381)
   groundKeep(x,z,4.622,b-a+.476,angle)
   if(gap&&u>160)continue
   const h=gap?.04:fallback?.078:.146
   const top=gap?.056:fallback?.107:.186
   const span=(x0,x1,y0,y1,k,c)=>panel(s,a,b,x0,x1,y0,y1,k,c)
   span(4.378,4.512,-.043,top-.052,100,sidewall)
   span(4.512,4.575,top-.052,top,100,granite)
   span(4.575,4.772,top,top,100,granite)
   span(4.772,4.826,top,h,100,sidewall)
   if(t!=null){
    const bar=abs(t-u)>.738
    span(4.826,4.893,h,h,111,paving)
    span(4.893,4.958,h,.21,100,sidewall)
    span(4.958,5.042,.21,.21,100,granite)
    span(5.042,5.072,.21,bar?.21:.103,100,sidewall)
    span(5.072,6.215,bar?.21:.103,bar?.21:.103,bar?100:116,bar?granite:0x826d56)
    span(6.215,6.244,bar?.21:.103,.21,100,sidewall)
    span(6.244,6.371,.21,.21,100,granite)
    span(6.371,6.422,.21,h,100,sidewall)
    span(6.422,8.241,h,h-.017,111,paving)
   }else span(4.826,8.241,h,h-.017,gap?100:111,gap?0xaeaba3:paving)
   span(8.241,8.364,h-.017,h-.012,100,0x8f877d)
   span(8.364,8.456,h-.012,-.036,100,0x948774)
   if(s<0&&u>=113.96&&u<163.717){
    span(8.425,8.674,-.03,.139,116,0x918272)
    span(8.674,11.707,.139,.291,116,0x8b7963)
    span(11.707,14.897,.291,.218,116,0x907c66)
    span(14.897,16.128,.218,-.06,116,0x9d8967)
   }
  }
  for(let [i,u] of row.entries()){
   if(i%3===1){
    at(...pose(u+.836,s*4.184),()=>{
     B(0,0,-.026,.391,.812,.062,0x464845,6)
     for(let j=-4;j<=4;j++)B(0,.082*j,.032,.383,.041,.024,0x747778,6)
     for(let t of duo)B(.173*t,0,.032,.044,.813,.029,0x686b6a,6)
    })
   }
   if(s<0&&u>=117&&u<159){
    const [x,z]=point(u,-11.683)
    B(x,z,.15,.124,.124,.972,0x695040,113,-1)
    for(let t of duo)B(x+.314*t,z,.692+.147*t,.964,.912,.756,t>0?0x5b713b:0x6e7b41,2)
   }
  }
 }
 // 东侧白柱之间的临时钢板。缝隙朝向和水泥便道一致。
 at(...pose(65.041,12.217),()=>{
  B(0,0,-.01,7.982,9.394,.068,0xa4a098,stone)
  for(let i=-1;i<=1;i++)B(-.315,1.947*i,.041,5.675,1.912,.064,i?0x71584c:0x796554,6)
 })
}

// 桥东北角，方形检查井所在的石渣土肩与红砖人行道在桥前收口。
function yServiceShoulder(){
 const a=-atan2(7,109)
 at(32.581,105+25.581*7/109,a,()=>{
  function panel(x0,x1,z0,z1,y0,y1,color,k=111,scale=1.68){
   const head=facets.uv.length,q=(x,z,y)=>{const [u,v]=dot(x,z);return [u,y,v]}
   const h=(y0-y1)/(z1-z0),m=1/hypot(h,1)
   landQuad(q(x0,z0,y0),q(x0,z1,y1),q(x1,z1,y1),q(x1,z0,y0),[bb*h*m,m,aa*h*m],color,k,0,(x1-x0)*scale,(z1-z0)*scale)
   if(k===111){
    let j=head
    for(let [x,z] of [[x0,z0],[x0,z1],[x1,z1],[x1,z0]]){
     facets.uv[j++]=x*scale;facets.uv[j++]=z*scale
    }
   }
  }
  for(let [x0,x1] of [[-15.44,-8.723],[8.723,18.719]]){
   const u=(x0+x1)*.5,w=x1-x0
   groundKeep(...dot(u,-5.679),w+.249,2.716,A)
   panel(x0,x1,-6.645,-4.739,.131,.136,0xaa755e)
   panel(x0,x1,-6.739,-6.644,.151,.141,0xafaaa0,100)
   panel(x0,x1,-4.739,-4.541,.161,.174,0xb7b3a8,100)
   B(u,-5.587,.006,w,2.134,.113,0x998979,stone)
   B(u,-4.629,.013,w,.169,.147,0x958f84,6)
   B(u,-6.682,.006,w,.114,.131,0x8e877c,6)
  }
  panel(4.178,12.721,-9.687,-6.728,.041,.148,0x856e58,116,.49)
  panel(4.178,8.721,-6.728,-4.8,.148,.108,0x826954,116,.51)
  panel(12.721,14.492,-9.687,-6.728,.018,.142,0x846c57,116,.52)
 })
}

// 二食堂西北的灰色方石分成两个标高，截水缝靠墙，路口有两道矮踏步。
function yMessPaving(){
 const saved=seed
 at(125.145,191.329,.713,()=>at(3.886,-19.522,PI,()=>{
  const tile=(x0,x1,z0,z1,y,color)=>{
   const w=x1-x0,u=(x0+x1)*.5,v=(z0+z1)*.5
   groundKeep(...dot(u,v),w+.041,z1-z0+.072,A)
   const n=ceil((z1-z0)/.77),dz=(z1-z0)/n
   B(u,v,-.053,w,z1-z0,y+.036,0x898478,stone)
   for(let j=0;j<n;j++){
    const z=z0+dz*j,h=y+.001*sin(j*2.15)
    const p=(x,z1)=>{const [a,b]=dot(x,z1);return [a,h,b]}
    const f=facets,head=f.uv.length
    landQuad(p(x0,z),p(x0,z+dz-.008),p(x1,z+dz-.008),p(x1,z),[0,1,0],tint(color,.968+.032*cos(j*1.46)),100)
    let l=head
    for(let [t,v] of [[x0,0],[x0,dz],[x1,dz],[x1,0]]){
     f.uv[l++]=t*1.271;f.uv[l++]=v
    }
   }
  }
  tile(-11.714,-.228,.034,4.298,.381,0xb5aea5)
  tile(-.226,9.439,.034,4.298,.132,0xa9a298)
  tile(9.441,13.073,-.062,4.298,.131,0xa8a39b)
  tile(13.075,18.827,1.892,3.758,.127,0xbab3a7)
  tile(13.15,18.912,-1.044,1.89,.108,0xaba398)
  tile(18.929,19.897,-1.077,1.893,.086,0xa69e90)
  tile(-11.724,10.013,4.302,6.866,.381,0xb7b2a8)
  tile(-2.294,2.298,6.87,7.373,.235,0xb0aba3)
  tile(-2.294,2.298,7.381,7.777,.116,0xada795)
  // 外缘压槽与落到门前的下行一步。平台尽头靠窗有一条短沟。
  for(let z of [6.797,7.315])for(let k of [0,-.064])B(0,z+k,z>7?.234:.38,4.511,.019,.009,0x77736f)
  B(3.474,4.063,.126,6.988,.479,.132,0xb3aca0,stone)
  B(3.476,3.876,.25,6.959,.024,.012,0x7c7369)
  B(-.077,2.019,.126,.311,3.967,.124,0xb2aa9e,stone)
  B(3.539,.271,.123,6.537,.137,.023,0x62615b)
  for(let j=0;j<34;j++)B(.339+j*.189,.271,.142,.044,.124,.011,0x999689,6)
  for(let [lo,hi] of [[-11.06,-3.156],[3.153,9.678]]){
   const center=(lo+hi)/2
   B(center,5.771,.372,hi-lo,1.736,.125,0x988c7a,stone)
   B(center,5.772,.487,hi-lo-.193,1.544,.059,0x776141,6)
   at(0,0,0,()=>hedge(lo+.398,5.733,hi-.398,5.733,1.229,.755,0x486938),.541)
  }
  for(let [x,z,h] of [[-9.518,5.637,9.363],[8.632,5.611,10.588]]){
   at(0,0,0,()=>tree(x,z,h,.454,{trunk:.556,crown:.998}),.463)
  }
 }))
 seed=saved
}

// 图书馆西广场。两边地坪向双嵌条略降，中线向截水槽收坡。
// 01:04 可见赭石组块的浅色网格、井盖与排水齿；27:52 南沿靠花坛为深灰线。
function yLibraryCourt(){
 const x0=-63.098,x1=9.644,z0=-31.448,z1=25.324
 const col=0xbab4ac,dark=0x726e69,band=.084
 const stripe=(p,t)=>[p-t,p+t].flatMap(q=>[q-band,q+band])
 const gx=[-60.512,-55.621,-32.883,-10.175,-4.671,5.671]
 const gz=[-28.744,-17.373,-6,5.373,16.727,24.481]
 const mx=[-44.236,-21.53]
 const interior=(x,z)=>x>-55.27&&x< -10.52&&abs(z+6)<10.968
 function grade(x,z){
  const u=clamp(min((x-x0)/4.3,(x1-x)/3.174,(z-z0)/3.033,(40.432-z)/3.228),0,1)
  const v=max(0,1-abs(z+6)/23)
  const fall=clamp((abs(x+32.883)-8.712)/18.308,0,1)
  return .041+u*(.051+.033*v-.016*fall)
 }
 function tileBlock(a,b,c,d,extraX=[],extraZ=[]){
  groundKeep((a+b)*.5,(c+d)*.5,b-a+.018,d-c+.017)
  const cuts=(points,arr,lo,hi)=>[lo,...[...new Set([...arr,...points.flatMap(x=>stripe(x,.477))])]
   .filter(v=>v>lo&&v<hi).sort((a,b)=>a-b),hi]
  const xs=cuts(gx,extraX,a,b),zs=cuts(gz,extraZ,c,d)
  const inlay=(p,arr)=>arr.some(q=>abs(abs(p-q)-.477)<band)
  for(let i=1;i<xs.length;i++){
   const l=xs[i-1],r=xs[i],x=(l+r)/2
   for(let j=1;j<zs.length;j++){
    const top=zs[j-1],bottom=zs[j],z=(top+bottom)/2
    const along=inlay(x,gx),across=inlay(z,gz)
    const primary=abs(z+6)<1.022,center=abs(x+32.883)<1.022
    const line=along||across
    const clay=primary&&across||center&&along
    const color=line?(clay?0x938677:interior(x,z)?0x898073:dark):col
    yPavePanel(l,r,top,bottom,grade,color,line?100:120,along)
   }
  }
 }
 tileBlock(x0,x1,z0,z1,[-58.798,-44.236,-24.171,-7.548,6.47],[-28.415,-6,17,22.401])
 tileBlock(-51.998,8.181,z1,40.432,[-44.236,-24.171,-7.548,6.47],[28.963,32.871,36.821])
 // 独立的横竖嵌条，不以贴图代替有厚度的石条。分行铺砌四乘四石材。
 function rim(a,b,c,d,low,high,col){
  const corners=[[a,c],[a,d],[b,d],[b,c]]
  for(let i=0;i<4;i++){
   const [x,z]=corners[i],[u,v]=corners[(i+1)%4]
   const n=[-Math.sign(v-z),0,Math.sign(u-x)]
   landQuad([x,low(x,z),z],[u,low(u,v),v],[u,high(u,v),v],[x,high(x,z),z],n,col,100,0,hypot(u-x,v-z))
  }
 }
 function inset(x,z,n){
  const pitch=n===4?2.434:2.281,size=n===4?2.144:1.979
  const side=pitch*n,edge=side*.5,scale=1.479*4/size
  const h=(p,q)=>grade(p,q)+.041
  yPavePanel(x-edge,x+edge,z-edge,z+edge,h,0xc2bbb1,120)
  rim(x-edge,x+edge,z-edge,z+edge,(a,b)=>grade(a,b)-.02,h,0x8c7f70)
  const colors=[0x845348,0x814c43,0x8b584f,0x80544c,0x935e52]
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const u=x+(i+.5-n*.5)*pitch,v=z+(j+.5-n*.5)*pitch
   const a=u-size*.5,b=u+size*.5
   const tone=(i*3+j*7+3)%5
   const lift=.025+.004*cos(i+3.15*j+z)
   const face=(p,q)=>h(p,q)+lift
   for(let l=0;l<4;l++){
    const c=v+size*(l*.25-.5),d=c+.25*size
    const shade=tint(colors[tone],.939+.063*sin(2.501*l-i+3*j))
    yPavePanel(a,b,c,d-.012,face,shade,100,false,scale,-a*scale)
   }
   rim(a,b,v-size*.5,v+size*.5-.012,h,face,0x71574c)
   if(i&&j)B(u-.5*pitch,v-.5*pitch,h(u,v)-.027,.29,.282,.059,(i+j)%3===0?0x675d52:0xd5cbc0,stone)
  }
 }
 for(let x of mx){
  inset(x,-6,4)
  for(let i of duo)for(let j of duo)inset(x+i*7.643,-6+j*7.62,2)
 }
 // 方格下沿一块蓝灰小盖板，短沟垂直相交，旁边两只铁圈圆盖。
 const x=-15.378,z=-6
 for(let side of duo){
  const p=z+side*3.573,y=grade(x,p)
  B(x,p,y-.031,2.132,.281,.058,0x787368,6)
  for(let i=-6;i<=6;i++)B(x+i*.161,p,y+.023,.113,.244,.026,0xb1a99c,6)
  const a=-9.117,b=z+side*8.889,h=grade(a,b)
  ring(a,b,h-.033,.302,.115,.061,0x605b56,6,12)
  for(let j=-3;j<=3;j++){
   const len=[.44,.42,.339,.184][abs(j)]
   B(a+j*.063,b,h-.002,.063,len,.039,side>0?0xb5afa5:0xc3ac5f,6)
  }
  B(a-.08,b+.088,h+.031,.039,.051,.012,0x4f4d48)
 }
 B(-14.875,z,.089,.289,7.02,.054,0x776a5a,6)
 for(let i=-23;i<=23;i++)B(-14.875,z+i*.149,.135,.265,.099,.023,0xb2a897,6)
 const a=-15.662,b=-8.815,y=grade(a,b)
 B(a,b,y-.031,.883,.723,.064,0x595f60,6)
 B(a,b,y+.026,.804,.635,.022,0x718694,6)
 for(let side of duo)B(a+side*.289,b,y+.042,.036,.201,.016,0x354349)
 // 南端的暗色石带在方花池与圆池之间，亮色压边与西侧树池呼应。
 for(let z of [25.836,32.863,39.788]){
  for(let j=0;j<7;j++){
   const x=-48.1+j*7.951
   const h=(x,z)=>grade(x,z)+.021
   yPavePanel(x-3.971,x+3.971,z-.088,z+.088,h,0x726f6a,100)
  }
 }
}

// 南门车位前水落到两处雨篦，压顶处石板抬起。车轮在各自的停放平面上。
// 对照航拍 a201、a204，第一辆红车退在左柱后，玻璃门与白车之间留窄通道。
function yLibraryLotGrade(x,z){
 const t=clamp((x-8.181)/8.78,0,1)
 if(z<=39.961)return .059+.063*t
 if(z<=41.386)return .059+.063*t-.048*(z-39.961)/1.425
 if(z<=42.836)return .011+.063*t+.047*(z-41.386)/1.45
 return .058+.063*t
}
function yLibraryCar(x,z,a,c,tall){
 const h=yLibraryLotGrade(x,z)
 soft(x,z,2.788,tall?6.121:5.873,a,1.177)
 at(x,z,a,()=>roadSedan(c,!!tall),h-.017)
}
function yLibraryLot(){
 const lane=(x,z)=>yLibraryLotGrade(x,z)
 const dark=0x69635d,cream=0xbcb2a1
 const xs=[8.181,10.556,10.708,15.724,17.118,17.27,23.68,23.832,26.941,
  30.242,30.394,36.804,36.956,43.366,43.518,49.928,50.08,56.49,56.642,56.837]
 const zs=[32.126,35.771,35.923,39.961,40.707,40.861,41.254,41.387,41.521,42.836,
  44.162,44.314,44.44,46.642,48.813,49.415]
 groundKeep(32.509,38.277,48.665,12.345)
 groundKeep(41.874,46.942,29.951,4.973)
 for(let j=1;j<xs.length;j++)for(let i=1;i<zs.length;i++){
  let a=xs[j-1],b=xs[j],c=zs[i-1],d=zs[i]
  if(b<=15.725&&d>44.441||b<=26.942&&d>46.643)continue
  const rain=(c>41.2&&d<41.6)
  const strip=b-a<.18||d-c<.166
  const color=rain?0x897f72:strip?dark:cream
  yPavePanel(a,b,c,d,lane,color,strip?100:120,b-a<.18)
 }
 for(let x of [47.217,51.635]){
  const z=41.387,h=lane(x,z)
  B(x,z,h-.041,1.285,.52,.083,0x6b655d,6)
  B(x,z,h+.031,1.137,.468,.019,0x373a39,6)
  for(let i=-3;i<=3;i++)B(x+i*.144,z,h+.042,.061,.473,.02,0x7a756e,6)
  for(let s of duo)B(x,z+s*.21,h+.049,1.144,.045,.019,0x79766c,6)
 }
 // 南侧并列的地面车位。白色界线压在铺装上，北侧门廊下没有此线。
 for(let j=0;j<=4;j++){
  const x=28.285+j*3.233
  B(x,46.068,.112,.101,6.289,.028,0xe9e5d7)
  for(let s of duo)B(x+.173*(j===4?-1:1),46.068+s*3.159,.113,.345,.094,.034,0xe9e5d7)
 }
 for(let s of duo)B(34.749,46.068+s*3.154,.114,13.039,.092,.021,0xe9e5d7)
}

function yLibraryPoolEdge(loft){
 const xs=[-59.517,-55.773,-55.495,-49.545,-44.806,-44.638,-43.849,-43.681,-41.527,-38.473,-33.444,-33.276,-32.49,-32.322,-25.527,-22.473,-10.736,-10.568,-9.782,-9.614,-9.527,-6.473,-5.232,-5.064,-4.278,-4.11,3.83,5.11,8.172]
 const top=(x,z)=>.041+.085*clamp((-31.448-z)/3.144,0,1)
 groundKeep(-26.434,-33.666,59.95,4.778)
 for(let i=1;i<xs.length;i++){
  const a=xs[i-1],b=xs[i]
  const rim=a< -49.545?-32.012:-36.123
  const stripe=b-a<.307
  for(let [z0,z1] of [[rim,-35.18],[-35.18,-34.988],[-34.988,-31.448]]){
   if(z1<=rim)continue
   const accent=stripe||z1===-34.988
   yPavePanel(a,b,max(rim,z0),z1,top,accent?0x77726d:0xbab4ac,accent?100:120,stripe)
  }
 }
 // 一教南角小片种植土形成内高外低的坡，向路边压低至花篱的根部。
 groundKeep(-69.304,-33.519,18.463,4.997)
 const rows=[]
 for(let i=0;i<=16;i++){
  const x=lerp(-78.31,-60.09,i/16),lip=.176*clamp(min(i,16-i),0,1)
  const h=lip+.071*sin(i*.61)+.071
  rows.push([[x,-35.969,.017],[x,-35.82,.046],[x,-35.47,.076+lip],[x,-33.67,.104+h],[x,-31.97,.105+lip],[x,-31.161,.067],[x,-31.091,.024]])
 }
 loft(rows,[[0x877a62,12],[0x92866d,10],null,null,[0x887554,10],[0xb4ac99,12]])
}

// 02:39、03:21–03:59。两座小院的中央都是完整草坪。
// 两条灰砖路贴外侧走，接连廊前折回。草地比石路略高，转角做圆肩。
function yAnnexLawn(loft,z){
 const turf=[0xffffff,20],topsoil=[0x846843,10],curb=[0xa2a199,12],grout=[0x736e65,12]
 const tile=yPavePanel,wall=0xb2aa9a
 const x0=-76.312,x1=-60.216,xw=-78.379,east=-59.517,d=5.923
 const cut=[0,.05,.17,.345,.589,.937,1.46,2.584,3.443,4.553,5.916,6.914,7.838]
 const xs=[...cut.map(q=>x0+q),...cut.slice().reverse().map(q=>x1-q)]
 const profile=x=>{
  const r=1.264
  const gap=max(0,r-min(x-x0,x1-x))
  return d-r+sqrt(max(0,r*r-gap*gap))
 }
 const crown=(x,k)=>{
  const q=clamp(k/6.01,0,1),v=clamp(min(x-x0,x1-x)*.47,0,1)
  return .131+(.075+.044*cos(x*.697+z)+.041*sin(x*1.558+z))*(1-q*q)*v
 }
 groundKeep(-69.657,z,20.389,18.185)
 for(let s of duo){
  const rows=[]
  for(let x of xs){
   const t=profile(x),p=(k,y)=>[x,z+s*k,y]
   rows.push([p(0,crown(x,0)),p(t*.31,crown(x,t*.31)),p(t*.691,crown(x,t*.691)),
    p(t-.203,.147),p(t-.112,.153),p(t-.059,.192),p(t+.096,.19),p(t+.118,.123),p(8.801,.116)])
  }
  loft(rows,[turf,turf,turf,topsoil,grout,curb,grout,[0xb3aea4,111]])
  // 嵌条不穿草地。西端在低柱灯之后向中廊转弯。
  const lo=(a,b)=>z+s*(s<0?b:a),hi=(a,b)=>z+s*(s<0?a:b)
  tile(xw,x0,z+(s<0?-8.801:0),z+(s<0?0:8.801),.119,wall,111)
  tile(xw-.051,x1+.109,lo(8.801,8.941),hi(8.801,8.941),.115,0x77746e,100)
  tile(-79.718,xw,lo(.001,1.119),hi(.001,1.119),.11,wall,111)
  tile(-79.718,xw,lo(1.119,1.287),hi(1.119,1.287),.139,0x8f887f,100)
  const strip=[-79.523,xw].map(x=>[[x,z+s*1.287,.082],[x,z+s*4.32,.123],[x,z+s*7.923,.094]])
  loft(strip,[turf,turf])
  tile(-79.483,xw,lo(7.923,8.84),hi(7.923,8.84),.087,0x86633d,10)
 }
 tile(x1,east,z-8.785,z+8.785,.123,wall,111,true,.525)
 for(let [i,x] of [x0,x1].entries()){
  const sx=i?1:-1,l=x+.096*sx
  tile(l-.081,l+.081,z-4.738,z+4.738,.191,0xa4a39a,100,true)
  for(let t of duo)B(l,z+t*2.344,.084,.16,4.71,.11,0x9a9990,12)
 }
 for(let s of duo){
  B(-60.467,z+s*7.411,.065,.704,.72,.073,0x746d57,6)
  B(-60.467,z+s*7.411,.136,.626,.654,.017,0x726e5f,6)
  for(let j=-2;j<=2;j++)B(-60.467+j*.116,z+s*7.411,.147,.061,.511,.016,0x373f3e,6)
  B(-77.172,z+s*6.114,.092,.688,.672,.046,0x72736b,6)
  B(-77.172,z+s*6.114,.128,.612,.601,.025,0x55796e,6)
  for(let t of duo)B(-77.172+t*.119,z+s*6.114,.149,.077,.422,.013,0x92a58b,6)
 }
}

// 两列场地向两侧排水，收进灰水泥槽。中央植草砖比场地中脊低 8 cm，脚下高度同步。
function yBasketLand(loft,clod,tuft){
 const {w,h,dx,edge,tip,level}=yBasketGrid(),cx=39,cz=213.613
 const n=cz-tip,e=cx+edge,s=cz+tip,l=cx-edge
 const x0=l-1.649,x1=e+1.649,n0=n-2.207
 groundKeep(cx,cz-.673,2*edge+3.728,tip*2+3.104)
 const lawn=(x0,x1,z0,z1,y=.079,density=.224)=>yPavePanel(x0,x1,z0,z1,y,0x7e775f,119,false,1,density*.5)
 for(let q of duo){
  const panels=[]
  for(let z of [-tip,-tip+.57,-tip+1.651,-tip+2.31,-h*.5,h*.5,tip-2.31,tip-1.651,tip-.57,tip]){
   panels.push([-.5*w,-.25*w,0,.25*w,.5*w].map(u=>[cx+dx*q+u,cz+z,level(dx*q+u,z)]))
  }
  loft(panels,[])
 }
 lawn(l+w,e-w,n,s,.079,.417)
 // 北侧路沿在两灯之间贴齐植草砖，西侧门前的硬地与接入道纵坡同步。
 lawn(x0,x1,n0,n-.446,.079,.196)
 lawn(x0,l-.445,n-.446,s+.446,(x,z)=>.074+.006*(x-x0),.159)
 lawn(e+.445,x1,n-.446,s+.446,(x,z)=>.073+.007*(x1-x),.232)
 // 凹槽和盖板之间的底面藏在石凳和短缝下方。
 for(let a of [n-.446,s])yPavePanel(l-.445,e+.445,a,a+.446,.043,0x686156,100)
 for(let a of [l-.445,e])yPavePanel(a,a+.445,n,s,.043,0x686156,100)
 const band=(x0,x1,peak,a,b)=>{
  const rows=[]
  for(let j=0;j<=18;j++){
   const z=lerp(a,b,j/18),fade=clamp(min(z-a,b-z)*.41,0,1),u=peak-.219*cos(z*1.624)
   const y=fade*(.266+.067*sin(2.513*z)+.036*cos(z*.647))
   rows.push([[x0,z,-.037],[lerp(x0,u,.576),z,y*.638-.026],[u,z,y-.023],
    [lerp(u,x1,.636),z,y*.528-.024],[x1,z,-.035]])
  }
  loft(rows,[])
 }
 band(16.891,x0-.057,21.92,188.658,212.863)
 band(16.891,x0-.057,21.88,216.902,237.79)
 band(x1+.06,78.774,59.805,189.891,235.708)
 band(84.029,90.599,87.818,188.99,235.452)
 for(let side of duo){
  const edge=[]
  for(let i=0;i<=36;i++){
   const z=188.221+48.015*i/36,x=81.61+max(0,z-229.117)*.061805
   const h=.026+.039*landNoise(i,14+side)
   edge.push([[x+1.91*side,z,-.03],[x+1.949*side,z,.031],[x+(2.096+.056*cos(i))*side,z,h],[x+(2.45+.21*cos(.917*i))*side,z,-.039]])
   if(landNoise(i,71+side)>.552)tuft(x+(2.096+.061*cos(i*.311))*side,z,h-.009,.063+.046*cos(i*7.49),i)
  }
  loft(edge,[[0x877762,10],[0x8a7755,10],[0x897451,10]])
 }
 // 树后斑驳裸土和几丛草，外侧人行路保持空出。树根附近的草坪稍高，泥肩与坡面交错。
 for(let i=0;i<37;i++){
  const x=53.341+landNoise(i,1777)*24.777,z=190.489+landNoise(729,i)*43.911
  const y=.085+.098*cos(z*.461)
  if(i%4===0)clod(x,z,y,.423+.164*sin(i*.887),.521+.21*cos(i*1.779),.064,i*.143,0x88734a)
  else if(i%3===1)clod(x,z,y,.968+.423*sin(i*.672),.773+.213*cos(i*1.779),.088,i*.719,0)
  for(let j=0;j<(mobile?1:3);j++)tuft(x+.287*j,z+.248*cos(i+j),y+.046,.146+.078*cos(i*j*2.521),i+j)
 }
 for(let k of duo)for(let i=0;i<18;i++){
  const a=k<0?x0-.254-.17*sin(i):x1+.336+.23*cos(i),t=n+2.538*i+.886*sin(i*7.84)
  if(k<0&&abs(t-214.901)<2.581||i%7===5)continue
  const q=landNoise(i,k+77)
  if(q>.323)clod(a,t,.028,.231,.334+.225*q,.058,i*.167,0x826b4b)
  if(q>.538)tuft(a,t+.162,.086,.104+q*.026,i)
 }
}

function yDormGateSoil(loft,clod,tuft){
 const p=yPavePanel
 // 20:23 岔路铺的是半块错缝小灰砖。门口的园路没有伸入北面主车道。
 groundKeep(14,200.404,5.824,24.546)
 groundKeep(-2.819,189.282,27.996,2.035)
 groundKeep(-43.235,188.852,47.903,1.167)
 groundKeep(7.13,200.41,8.022,21.838)
 groundKeep(-7.3,200.236,21.558,22.571)
 const xl=11.612,xr=16.388
 for(let [a,b,ha,hb] of [[188.162,188.639,.034,.081],[188.639,191.711,.081,.123],[191.711,196.739,.123,.102],[196.739,198.352,.102,.078],[198.352,201.677,.078,.071],[201.677,211.936,.071,.096],[211.936,212.741,.096,.033]]){
  const grade=(x,z)=>lerp(ha,hb,(z-a)/(b-a))+.022*(1-abs(14-x)/(xr-14))
  p(xl,14,a,b,grade,0xb0a797,111,true,.994)
  p(14,xr,a,b,grade,0xaea797,111,true,.994)
  for(let s of duo){
   if(s<0&&a===198.352)continue
   const x=14+s*2.489
   p(x-.102,x+.102,a,b,(x,z)=>grade(x,z)+.023,0xaca89e,100,true)
  }
 }
 for(let [a,b] of [[188.176,190.197],[190.197,194.552],[194.552,198.214]]){
  p(4.956,10.894,a,b,(x,z)=>.153-.015*(x-4.956),0x795c46,116)
  p(10.894,11.41,a,b,(x,z)=>.066-.056*(x-10.894),0x91705b,116)
  p(16.587,18.914,a,b,(x,z)=>.069+.032*(x-16.587),0x8b6748,116)
 }
 // 短院的东口接连续的斜坡，路口、门厅和停车坪有各自的材料边缘。
 for(let [a,b] of [[189.516,192.887],[192.887,196.333],[196.333,198.318],[201.677,204.786],[204.786,210.668]]){
  p(-17.054,-10.494,a,b,(x,z)=>.093-.011*(x+17.054),0xaba28d,119,true,.977,.062)
  p(-10.494,-3.973,a,b,(x,z)=>.029+.027*clamp((x+10.494)/3.264,0,1),0x928d7d,119,true,.953,.068)
  p(-3.973,4.956,a,b,(x,z)=>.056+.031*(x+3.973)/8.929,0xb7b1a7,111,false,1.073)
  if(a>201){
   p(4.956,11.504,a,b,(x,z)=>.143-.017*(x-4.956),0x7f6548,116)
   for(let i=0;i<5;i++)tuft(5.807+cos(i*2.133)*.37,lerp(a,b,(i+.5)/5),.134,.276,i)
  }
 }
 p(-17.016,11.612,198.318,201.677,(x,z)=>.091-.016*(x+17.016)/28.628,0xb4ad9d,111,true,1.166)
 for(let [x,u,z] of [[-67.283,-20.063,189.033],[-19.968,4.958,189.508]]){
  const span=u-x,n=round(span/1.793)
  p(x,u,188.181,z,(x,v)=>.047+.162*(v-188.181)/(z-188.181),0x76553a,116)
  for(let i=0;i<n;i++){
   const a=x+span*(i+.5)/n
   B(a,188.226,-.041,span/n-.019,.153,.163,0xbcb4a7,stone)
   if(i%3===0)tuft(a+.171,188.405,.101,.154,i)
  }
 }
 for(let [x,z,w] of [[-26.739,188.191,.758],[-45.379,188.191,.814],[3.433,188.188,.724]]){
  B(x,z,.083,w,.251,.059,0x585854,6)
  for(let j=-3;j<=3;j++)B(x+w*.131*j,z,.138,.041,.236,.022,0x99968d,6)
 }
 for(let i=0;i<23;i++){
  const x=5.611+landNoise(i,714)*4.153,z=189.38+landNoise(i,522)*8.048
  const g=.142-(x-4.956)*.011
  clod(x,z,g,.155+.083*sin(i),.173,.052,i*.667,0x855b37)
  if(i%2)tuft(x,z+.148,g+.049,.128+.039*sin(i*2.85),i)
 }
}

// 20:47 一食堂东南角的人行路转过半径较小的弯，坡脚沿缘石逐步放低。
// 树根附近是混有落叶的薄土，等高面向树窝内收，不能盖过场地西南角的砖格。
function yLawnGrade(loft,clod,tuft){
 const x0=-182.783,x1=-146.538,z0=175.119,z1=181.716
 const lip=(x,z)=>clamp((x-x0)/.742,0,1)*clamp((x1-x)/1.183,0,1)*
  clamp((z-z0)/1.14,0,1)*clamp((z1-z)/.78,0,1)
 function y(x,z){
  const wave=.082*sin(.636*x+1.31*z)+.038*sin(1.186*x-.927*z)
  const notch=landNoise(floor(x*.678),floor(z*1.336))*.041
  return .064+.061*clamp((z1-z)/6.27,0,1)+lip(x,z)*(.19+wave-notch)
 }
 const rows=[]
 for(let i=0;i<=28;i++){
  const x=lerp(x0,x1,i/28)
  rows.push([z0,z0+.27,175.882,176.231,177.027,177.876,178.741,179.493,179.868,180.286,180.715,181.125,181.479,z1].map((z,j)=>{
   const c=i&&i!==28&&j>2&&j<12?landNoise(i,j)*.207:0
   const u=x-.134*c,w=z-c
   return [u,w,y(u,w)]
  }))
 }
 loft(rows,[])
 for(let i=0;i<62;i++){
  const x=x0+.546+landNoise(465,i)*(x1-x0-1.084),z=175.786+5.463*landNoise(i,53)
  if(abs(x+173.118)<1.363)continue
  const h=y(x,z)
  if(i%3===0)clod(x,z,h-.054,.247+.16*sin(i*.71),.29+.069*cos(i*.371),.098,i*.243,i%2?0x80633d:0)
  tuft(x,z,h-.016,.115+.106*landNoise(i,776),i)
  if(i%4===0&&!mobile)tuft(x+.138,z+.187,h+.006,.187,i+1)
 }
 for(let [x,z] of [[-177.049,180.424],[-170.555,180.448],[-165.312,180.371],[-159.847,180.334],[-154.362,180.484]]){
  const q=[]
  for(let j=0;j<=10;j++){
   const a=j*TAU/10,w=.887+.151*sin(3*a+x)
   const p=(r,h)=>[x+r*w*cos(a),z+r*w*sin(a),h]
   q.push([p(.192,.447),p(.344,.391),p(.624,.261),p(.884,.223),p(1.15,.024)])
  }
  loft(q,[[0x746044,10],[0x826449,10],[0x88714f,10],[0x7a5f41,10]])
 }
 // 湿草坪端头的石块，嵌入根脚且退在弯道以内。三处灰石的顶面方向不重复。
 for(let [x,z,w,d,h,a] of [[-150.041,180.927,.896,.634,.632,.148],[-148.783,177.883,.936,.527,.501,-.19],
   [-148.872,175.634,.799,.662,.472,.168],[-150.952,179.892,.669,.521,.391,-.41],
   [-138.902,180.485,.757,.566,.561,-.447],[-139.115,179.657,1.106,.712,.834,1.133]]){
  const p=(u,v,k)=>[x+w*u*cos(a)+d*v*sin(a),z-w*u*sin(a)+d*v*cos(a),k]
  const gray=[0x9b8b77,105],face=[0x796d5f,105]
  loft([[p(-.579,-.584,.01),p(-.624,-.277,.168),p(-.632,.264,.203),p(-.593,.521,.019)],
   [p(-.357,-.594,.062),p(-.337,-.351,h*.964),p(-.334,.248,h*.886),p(-.311,.574,.068)],
   [p(.227,-.559,.048),p(.283,-.218,h*.937),p(.396,.214,h*.863),p(.39,.477,.032)],
   [p(.539,-.432,.044),p(.621,-.193,.116),p(.648,.251,.207),p(.588,.409,.028)]],[face,gray,face])
 }
 // 车道边一圈窄侧石，不挤掉苏铁根脚。
 const rim=[]
 for(let s=0;s<=12;s++){
  const a=s*PI/24,u=-148.747,v=179.382
  const p=(r,h)=>[u+r*cos(a),v+r*sin(a),h]
  rim.push([p(2.168,.04),p(2.225,.196),p(2.403,.169),p(2.434,-.02)])
 }
 loft(rim,[[0x847f76,100],[0xbab6a9,100],[0x9e998b,100]])
 for(let j=0;j<4;j++)B(-186.438+j*.871,181.654,.029,.873,.126,.047,0xc6bea8,6)
}

// 公寓南侧树下的薄土、窄路牙和雨水口。树行离车道约 1.45，路口处放坡。
// 每条路肩只铺到出入口，不能跨过南北车道。
function yDormVerge(loft,clod,tuft,root){
 const litter=[0x937856,116],dry=[0x968154,116],turf=[0xffffff,20]
 const kerb=[0xa69e8d,100],joint=[0x717164,6]
 // 一食堂对面 20:46 的转角由弧形窄侧石围住，径向只铺一层树下土。
 groundKeep(-138.384,179.893,3.426,4.043)
 const rim=[]
 for(let j=0;j<=14;j++){
  const a=j*PI/28
  const p=(r,h)=>[-137.044-r*cos(a),178.929+r*sin(a),h]
  rim.push([p(.012,.124),p(1.038,.161),p(1.872,.127),p(2.684,.107),p(2.704,.114),p(2.9,.111),p(2.933,-.028)])
 }
 loft(rim,[litter,litter,litter,joint,kerb,joint])
 yPavePanel(-139.793,-137.044,171.722,178.929,(x,z)=>.111+.016*sin(1.24*x),0x866c52,116)
 yPavePanel(-137.044,-135.41,171.722,177.948,(x,z)=>.112+.013*cos(.7*z),0x866c52,116)
 yPavePanel(-139.926,-139.793,171.722,178.934,.124,0xb5ad9f,100,true)
 for(let [i,[x0,x1]] of [[-137.044,-92.564],[-86.761,-41.138],[-36.591,10.965]].entries()){
  let xa=(x0+x1)*.5
  groundKeep(xa,180.474,x1-x0+.053,3.221)
  const rows=[],n=ceil(x1-x0)
  for(let j=0;j<=n;j++){
   const x=lerp(x0,x1,j/n)
   const fade=ease(clamp(min(i===0?1.36:x-x0,x1-x)/1.126,0,1))
   const m=.022*sin(x*.719)+.017*cos(x*4.913)+.046*landNoise(i,j)
   const z=(v,h)=>[x,v,lerp(-.029,h,fade)]
   rows.push([z(i===0?177.823:178.911+.281*cos(x),-.038),
    z(i===0?178.569:179.526+.188*cos(.81*x),.117+m),
    z(180.116+.264*sin(.64*x),.108+.936*m),
    z(180.882+.177*cos(.762*x),.116+.448*m),z(181.461,.094+.194*m),
    z(181.637,.101),z(181.66,.116),z(181.828,.111),
    z(181.842,.056),z(181.862,-.031)])
  }
  loft(rows,[turf,i?dry:litter,litter,litter,dry,joint,kerb,kerb,joint])
  const [left,right,k]=yDormTreeRows()[i]
  for(let j=0;j<k;j++){
   const x=lerp(left,right,j/(k-1))-.225
   root(x,180.392,.111,.881+.106*sin(x),i*8+j)
  }
  for(let k=0;k<(mobile?27:58);k++){
   const x=x0+.849+(x1-x0-1.7)*landNoise(k,128+i),z=179.612+1.904*landNoise(i+316,k)
   if(abs(x+130.96)<.344||abs(x-4.812)<.816)continue
   if(i===1&&(abs(x+44.174)<.721||abs(x+46.864)<.721))continue
   if(!i&&(abs(x+129.117)<.739||abs(x+119.862)<.738))continue
   tuft(x,z,.121,.134+.061*sin(x*3.831),k)
   if(k%3===1)clod(x-.227,z,.097,.164,.139,.075,x,0x86704e)
  }
  for(let x of [[-134.743,-111.104,-96.821],[-78.132,-47.852],[-22.364,-5.74,9.493]][i]){
   B(x,181.646,.066,.847,.392,.063,0x777268,6)
   for(let j=-4;j<=4;j++)B(x+j*.085,181.614,.127,.039,.317,.013,0x4c4a48,6)
  }
 }
}

// 四组中区公寓的廊前和夹院。门外参照 20:25 的灰色小砖，内院仅在航拍中看得到树和夹道。
// 让坡面、树池和外台阶共用一组横向基准。所有尺寸都按白楼原有压缩比例估排。
function yResidenceCourts(loft,clod,tuft){
 for(let [i,[x,z,edge]] of [[-113.822,126,-139.837],[-11.762,126,-36.863],[-115.195,164,-139.837],[-66.051,126,-40.907]].entries()){
  own('yDorm'+i,()=>{
   const s=i===3?1:-1,front=(edge-x)*s,rear=i===1?23.591:i===3?21.491:i===0?22.044:23.302
   const X=q=>x+s*q
   groundKeep(x,z,41.048,12.124)
   groundKeep(X((front+16.661)*.5),z,front-16.493,11.974)
   groundKeep(X(-(rear+18.712)*.5),z,rear-18.704,11.981)
   const panel=(q0,q1,v0,v1,y,c,k=111,turn=false,scale=1)=>{
    const u=X(q0),w=X(q1)
    yPavePanel(min(u,w),max(u,w),z+v0,z+v1,y,c,k,turn,scale)
   }
   // 入口铺地从道路、浅沟向白门提起。侧门的踏步落在比平台低的灰砖面上。
   const silver=0xaaa598,earth=0x84684d,stone=0xb4ae9e
   for(let [j,[a,b,h0,h1]]of [[15.224,19.25,.069,.061],[19.25,19.687,.061,.078],[19.687,front-.339,.078,.09],[front-.339,front,.09,.026]].entries()){
    for(let [l,r,m]of [[-6.064,-5.831,0],[-5.831,-4.803,1],[-4.803,-4.562,0],[-4.562,4.562,2],[4.562,4.809,0],[4.809,5.818,1],[5.818,6.051,0]]){
     const level=(u,v)=>{
      const q=abs(u-x),h=lerp(h0,h1,(q-a)/(b-a))
      return m===1&&v>z&&q<19.3?.016:h+.011*(1-abs(v-z)/6)
     }
     const curb=!m||j===1
     panel(a,b,l,r,level,curb?stone:silver,curb?100:111,m===2,1.124)
    }
   }
   // 东端出口、穿堂和相邻两翼。中路稍高，排水落在两侧的拼缝石条内。
   const c=0xaaa69d
   const ground=(q,v)=>{
    const slope=.012*clamp((rear+q)/1.86,0,1)
    const lip=q< -rear+.011?.031:.052
    return lip+slope+.025*abs(sin(v*.744))+.011*min(abs(v-2.172),abs(v+1.711))*.341
   }
   function paving(q0,q1,v0,v1,col,k,turn=false){
    const level=(u,v)=>ground((u-x)*s,v-z)+(k===100?.008:0)
    panel(q0,q1,v0,v1,level,col,k,turn,1.076)
   }
   for(let [a,b]of [[-rear,-rear+.744],[-rear+.744,6.011],[6.011,9.619]]){
    panel(a,b,-1.132,1.132,(u,v)=>.108-(abs(u-x)>rear-.042?.076:0),0xb5ad9f,120)
    for(let t of duo){
     const joint=(v,w,color,k)=>paving(a,b,t<0?-w:v,t<0?-v:w,color,k)
     joint(1.132,1.249,0x858179,100)
     joint(1.249,1.367,0xaca898,100)
    }
   }
   for(let t of duo){
    let start=-rear
    let gaps=t===1?[[-15.479,-9.145,0],[1.371,6.095,2]]:[[-7.451,-1.128,1]]
    for(let [left,right,j]of gaps){
     if(left>start)paving(start,left,t<0?-4.398:1.367,t<0?-1.367:4.398,c,111)
     start=right
     const mid=(left+right)*.5,half=(right-left)*.5-.032
     let rows=[]
     const yc=u=>.129+.048*cos(u*3.768+j)
     for(let l=0;l<=8;l++){
      const h=lerp(-half,half,l/8),a=mid+h,f=sin(PI*l/8)
      const base=.117+f*(.057+.032*sin(2.98*a))
      rows.push([[X(a),z+t*1.409,.114],[X(a),z+t*1.812,base],[X(a),z+t*2.358,base+f*.027],
       [X(a),z+t*3.232,base+f*.069],[X(a),z+t*3.857,base],[X(a),z+t*4.363,.119]])
     }
     loft(rows,[])
     for(let l=0;l<(mobile?4:9);l++){
      const q=mid+(2*landNoise(l,63+i,14*j)-1)*(half-.268),v=t*(1.917+1.87*landNoise(l,87+j,i))
      const u=X(q),r=z+v
      tuft(u,r,.111+.1*sin(PI*.5*(q-mid+half)/half),.167+.066*sin(l*7.2),l)
      if(l%4===0)clod(u,r,yc(q),.226,.144,.081,l*.673,earth)
     }
    }
    if(start<9.466)paving(start,9.466,t<0?-4.398:1.367,t<0?-1.367:4.398,c,111)
    for(let [a,b] of [[-rear,-19.941],[-19.941,9.667]]){
     paving(a,b,t<0?-5.591:4.398,t<0?-4.398:5.591,0xaaa395,111)
     paving(a,b,t<0?-5.793:5.591,t<0?-5.591:5.793,0x756f64,100)
     paving(a,b,t<0?-6.105:5.793,t<0?-5.793:6.105,0x968f7f,111)
    }
    // 墙角小篦箅，落在两排深色石条内。
    for(let a of [-15.721,-3.951,5.671]){
     const u=X(a),v=z+5.694*t
     B(u,v,.103,.751,.191,.031,0x76756c,6)
     if(!mobile)for(let z0 of [-3,-2,-1,0,1,2,3])B(u+.096*z0,v,.131,.047,.156,.014,0x383c39,6)
    }
   }
  })
 }
}
