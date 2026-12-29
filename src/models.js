const palettes={
 buff:[0xf2d6ae,0xab734c,0x777c82,0x4e7583,0xfff0ce],
 rose:[0xe5ae83,0xbb6948,0x917771,0x456477,0xffe3b5],
 white:[0xf4eee0,0xc6a281,0x71828d,0x496f85,0xfff5e2],
 aqua:[0xc6dbd7,0x608e94,0x597284,0x357485,0xe4eee8],
 brown:[0xc56649,0x8e4735,0x773e3d,0x384d58,0xffd5a0],
 ivory:[0xffefcb,0xb9794c,0x596071,0x42717b,0xfff7df],
 tile:[0xf9f0df,0x969592,0x46525a,0x3c5667,0xfef7e8],
 glass:[0x519caa,0x376073,0x758b99,0x205776,0xd2e7e9],
 coral:[0xf4d394,0xcc7953,0xb5543d,0x456979,0xffe7c0],
 cream:[0xffe0ad,0xe39669,0x98938c,0x487e8e,0xffffe5],
 red:[0xc45642,0xaa3e2f,0x6d5551,0x384854,0xfae4cb],
 green:[0xaec8af,0x659884,0x6c8785,0x366981,0xfff8e3]
}
const duo=[-1,1],many=(n,f)=>{for(let i=0;i<n;i++)f(i)}
function edges(w,d,fn){
 for(let i=0;i<4;i++){let a=H*i;at(sin(a)*(i%2?w:d)/2,cos(a)*(i%2?w:d)/2,a,()=>fn(i%2?d:w,i))}
}
function flights(x,z,w,h,a=0,n=5){
 at(x,z,a,()=>{for(let i=0;i<n;i++)B(0,i*.81,0,w+n*.18,1,(n-i)*h/n,i%2?0xe8d4ac:0xffebc5,6)
  for(let s of duo)B(s*w/2,1.2,0,.8,4.52,h+.3,0xd8be90,6)
 })
}
function hip(w,d,y,h,c,t=1,steps=0,pitch=.88){
 let n=steps||max(3,ceil(h/1.23)),v=h/n
 B(0,0,y-.74,w-.22,d-.22,.83,tint(c,.64),5)
 for(let i=0;i<n;i++){
  let a=i/n,b=(w>d?d-1.12:w-1.12)*a,dx=w>=d?b*t:b,dz=w>=d?b:b*t
  B(0,0,y+i*v,w-dx,d-dz,v+.02,tint(c,1+a*.115+(i===0?.083:(i%2)*.018)),13,w<d?1:0)
 }
 let ww=w>=d?w-(d-1)*t:1.12,dd=w>=d?1.12:d-(w-1)*t
 B(0,0,y+h,ww+1,dd+1,.76,tint(c,1.21),5)
}
function roofplant(w,d,h,c,style=0){
 B(0,0,h,w+.96,d+.96,.92,tint(c,1.18),5)
 B(0,0,h+.9,w-.65,d-.65,.18,tint(c,.93),5)
 for(let s of duo){
  B(s*(w*.5-.09),0,h+.93,.57,d+.27,.62,tint(c,1.35),5)
  B(0,s*(d*.5-.1),h+.93,w+.27,.58,.62,tint(c,1.36),5)
 }
 if(w<13||d<10||style===-1)return
 let a=min(9,w*.27),b=min(6,d*.43),x=pick(duo)*w*.239,z=pick(duo)*d*.1
 B(x,z,h+1,a,b,2.36,tint(c,1.3),6);B(x,z,h+3.27,a+.56,b+.38,.5,tint(c,1.65),5)
 for(let j=0;j<min(3,floor(d*.22));j++){
  B(-x,-d*.28+j*3,h+1,min(w*.22,7),2.3,.67,0xb3c2bd,6)
  B(-x,-d*.28+j*3,h+1.62,min(w*.21,6.5),1.63,.18,0x566f7d,5)
 }
 if(w>32&&d>14){
  for(let i=0;i<3;i++){B((i-1)*2.66,d*.27,h+1.1,2,2,1.7,0xd1ccc1,6);B((i-1)*2.66,d*.27,h+2.78,1.1,1.1,.1,0x888e90)}
 }
}
function entry(w=7,h=4,t=cream,gl=glaze){
 B(0,.24,0,w,.62,h,gl,3,.97)
 for(let j of [-.45,0,.45])B(j*w,.63,0,.34,.48,h,t)
 B(0,1.11,h,w+1.73,3.24,.63,t,6)
 B(0,1.11,h-.32,w+1.25,3.13,.34,tint(t,.75))
 for(let s of duo)B(s*w*.53,2.19,0,.44,.55,h,t)
 B(0,1.4,0,w+1,3,.54,t,6);B(0,2.9,0,w+1.3,1.65,.31,tint(t,.84),6)
}
function block(w,d,f=4,p='buff',opt={}){
 let [c,b,cap,gl,tr]=typeof p=='string'?palettes[p]:p,F=opt.F||3.72,h=F*f+.65,r=opt.r||0
 let edge=opt.edge??2,band=opt.band??false,flats=opt.frieze||false,G=opt.G||4.34
 B(0,0,0,w+.72,d+.72,1.2,b,6)
 B(0,0,1,w,d,h-.99,c,opt.finish||(['red','brown','rose'].includes(p)?11:12))
 if(!opt.high)cover(0,0,w,d)
 edges(w,d,(l,i)=>{
  let n=max(1,round((l-1.31)/G)),sp=(l-1.22)/n,small=l<9
  for(let j=0;j<f;j++){
   let base=.65+j*F
   if(band||opt.horizontal)B(0,.08,base+.73,l-.82,.22,F*.65,gl,15,ran()*.4)
   if(!opt.blank||i===0){
    if(!flats||i%2===0){
     for(let k=0;k<n;k++){
      let x=sp*(k-(n-1)/2),val=ran(),v=tint(gl,vary(.94,1.19))
      B(x,.176,base+.83,sp*(band?.86:opt.tall?.51:.64),.24,F*(opt.tall?.743:.58),v,band?15:14,val)
      if(opt.detail&&!small)B(x,.32,base+.55,sp*.78,.45,.39,tr,6)
     }
    }else if(l>4)B(0,.11,base+.57,l*.31,.32,F*.72,gl,3,ran())
   }
   if(opt.horizontal||j%2===0&&edge===1)B(0,.22,base+F-.18,l+.56,.75,.36,tr,6)
  }
  if(edge&&l>7)for(let s of duo)B(s*(l/2-.59),.18,1,.95,.63,h-1,edge===2?b:tr,6)
  if(!opt.door&&i===0&&l>=12)entry(min(7,w*.32),F*.93,tr,gl)
  if(opt.door===i+1)entry(min(10,l*.36),F*1.06,tr,gl)
  if(opt.pier&&l>10)for(let a=2;a<n;a+=2)B(-l*.5+a*sp+.62,.22,.82,.68,.84,h-.75,tr,6)
 })
 B(0,0,h-.86,w+.75,d+.74,.56,tr,6)
 if(r)hip(w+2.08,d+2.08,h,r,opt.roof||cap,opt.hip??.73)
 else if(!opt.nocap)roofplant(w,d,h,opt.roof||cap,opt.bare?-1:0)
 return h
}
function lot(x,z,w,d,f,p='buff',a=0,o={}){
 at(x,z,a,()=>block(w,d,f,p,o))
}
function villa(x,z,w=14,d=11,a=0,p='tile',c=0x55565c,f=2){
 lot(x,z,w,d,f,p,a,{r:min(5,min(w,d)*.31),G:4.55,edge:0,hip:.6,roof:c,F:3.42})
}
function quad(x,z,w,d,f,p='ivory',a=0,o={}){
 at(x,z,a,()=>{
  let b=min(min(w,d)*.33,o.wing||12)
  for(let s of duo){
   if(!(s===-1&&o.u))at(0,s*(d-b)*.5,s<0?PI:0,()=>block(w,b,f,p,{...o,door:s<0?-1:1}))
   let dl=o.u?d-b:d-b*2
   at(s*(w-b)*.5,o.u?-b*.5:0,s*H,()=>block(dl,b,o.low?f-1:f,p,{...o,door:-1,bare:dl<14}))
  }
  if(!o.u){let [tx,tz]=dot(0,0);rect(tx,tz,w-b*1.92,d-b*1.92,'#dbc9a6',A);rect(tx,tz,w-b*2.5,d-b*2.5,'#94bd69',A)}
 })
}
function gardenWall(x,z,u,v,h=2.25){
 let l=hypot(x-u,z-v),a=atan2(z-v,u-x),n=ceil(l/11)
 at((x+u)/2,(z+v)/2,a,()=>{
 B(0,0,0,l,.96,h,ivory);B(0,0,h,l,1.57,.56,ink,5)
 for(let i=0;i<=n;i++){B(l*(i/n-.5),0,0,1.4,1.51,h+.37,milk);B(l*(i/n-.5),0,h+.35,1.71,1.81,.58,slate,5)}
 })
}
function campusGate(x,z,a=0,len=29){
 at(x,z,a,()=>{
  for(let s of duo){
   B(s*len*.412,0,0,len*.242,2.4,2.78,0xb38862)
   B(s*len*.412,0,2.7,len*.252,2.8,.44,ivory,6)
   for(let j of [.31,.51]){B(s*len*j,0,0,1.59,3.19,4.11,cream);B(s*len*j,0,4.1,1.85,3.45,.57,slate,5)}
  }
  let signW=min(11,len*.55)
  B(0,0,4.16,signW,2.16,2.95,0x4a595a,6)
  B(0,0,7.08,signW+.66,2.71,.29,slate,5)
  for(let s of duo)B(s*(len*.31),0,4.16,(len*.62-signW)+1.1,1.6,.55,0x6b7974,6)
  for(let s of [0,PI])at(0,0,s,()=>raisedLine(0,1.124,5.6,'苏州大学',signW-.87,(signW-1.15)/4.13,gold,4))
  soft(0,0,len,3)
 })
}
function lamp(x,z,y=0,c=0x405055){
 if(!part&&y<.1&&inLane(...dot(x,z),.18))return
 B(x,z,y,.4,.4,5.25,c);B(x,z,y,.76,.76,.91,c)
 B(x,z,y+5.15,1.34,1.34,.35,c)
 B(x,z,y+5.5,.99,.99,1.21,0xffefb0,4,.78)
 B(x,z,y+6.69,1.38,1.38,.31,c,5);B(x,z,y+7,.61,.61,.29,c,5)
 let [u,v]=dot(x,z);lamps.push([u,y+6+Y,v])
}
function bench(x,z,a=0){
 at(x,z,a,()=>{
  for(let s of duo)B(s*1.46,0,0,.36,1.48,1,slate)
  B(0,0,.92,4.22,1.59,.39,0xbf7645,6);B(0,-.65,1.18,4.21,.31,.95,0xb35c38,6)
  soft(0,0,4,1.6)
 })
}
function pole(x,z,y,h,size=1,shaft=.35){
 const crown=shaft*1.63
 B(x,z,y,shaft,shaft,h,milk);B(x,z,y+h,crown,crown,crown,gold);let [u,v]=dot(x,z)
 flags.push([u,v,Y+y+h-.28,size])
}
function court(x,z,w,d,basket=false,a=0){
 let t=basket?'#b76149':'#398b7a'
 rect(x,z,w+2,d+2,'#849c75',a);rect(x,z,w,d,basket?'#6da398':'#559997',a)
 pen.save();pen.translate(x,z);pen.rotate(-a)
 let b=w*.409,h=d*.432
 rect(0,0,b*2+1,h*2+1,'#fff7d5');rect(0,0,b*2,h*2,t)
 track([[-b,0],[b,0]],.5,'#fff7d5')
 for(let s of duo){
  if(basket){
   rect(0,s*h*.8,b*.78,h*.38,'#f0dbb9')
   rect(0,s*h*.8,b*.69,h*.349,'#db9064')
   track(oval(0,s*h*.61,b*.31,b*.31),.43,'#fef1d8')
   at(x,z,a,()=>{B(0,s*d*.447,0,.31,.4,3.85,milk);B(0,s*d*.405,3.28,2.7,.38,1.72,ivory,6);B(0,s*d*.38,3.18,1,1.19,.16,red)})
  }else{
   track([[b*s*.76,-h],[b*s*.76,h]],.4,'#ffeebf')
   track([[-b*.76,h*s*.57],[b*.76,h*s*.57]],.4,'#ffeebf')
   track([[0,h*s*.57],[0,0]],.4,'#ffeebf')
  }
 }
 if(basket)track(oval(0,0,b*.36,b*.36),.49,'#fff0d8')
 else B(x,z,0,w*.98,.31,1.23,milk,6,0,a)
 pen.restore();reserve(x,z,w,d,a)
}
function stadium(x,z,w,d,a=0,stand=1,trackStyle=''){
 const blue=trackStyle==='blue',east=trackStyle==='east'
 let b=w*.5,h=d*.5
 reserve(x,z,w,d,a)
 pen.save();pen.translate(x,z);pen.rotate(-a);pen.scale(w/80,d/136)
 function ovalTrack(n,c,s=0){
  let r=40-n;pen.beginPath();pen.roundRect(-r,-28-r,r*2,56+r*2,r)
  if(!s){pen.fillStyle=c;pen.fill()}else{pen.strokeStyle=c;pen.lineWidth=s;pen.stroke()}
 }
 ovalTrack(-2.3,'#e4d4b1');ovalTrack(-.68,'#65a577');ovalTrack(.9,blue?'#326eb1':east?'#b65147':'#cf6146')
 for(let j=1;j<=7;j++)ovalTrack(j*1.33,blue?'#82afda':east?'#e58670':'#f6c49f',blue?.215:.41)
 ovalTrack(10.62,blue?'#8ba554':east?'#81b543':'#72b15f');ovalTrack(10.5,blue?'#b8cfdd':'#fde3bf',.49)
 for(let j=-4;j<5;j+=2)rect(0,j*7,50,7,blue?'#8fab58':east?'#86b949':'#80ba62')
 if(east){
  for(let s of duo){
   rect(0,s*38.86,60,9.28,'#af5149')
   for(let k of [-3,-2,-1,0,1,2,3])rect(0,s*38.75+k*1.285,58,.109,'#e49883')
   rect(0,s*48.14,5.12,12.34,'#ac584b')
  }
 }
 function line(ps){track(ps,east?.226:blue?.278:.65,east?'#aecd81':blue?'#a7b875':'#fffbdc',null,true)}
 line([[-22,-34],[22,-34],[22,34],[-22,34],[-22,-34]])
 line([[-22,0],[22,0]]);line(oval(0,0,6.65,6.65))
 rect(0,0,east?.48:1.66,east?.48:1.66,'#fffbdc')
 for(let s of duo){
  line([[-12,s*34],[-12,s*23],[12,s*23],[12,s*34]]);line([[-5.6,s*34],[-5.6,s*30],[5.6,s*30],[5.6,s*34]])
  line(oval(0,s*23,4,4,16,s>0?H:-H,s>0?3*H:H))
 }
 pen.restore()
 at(x,z,a,()=>{
  for(let s of duo)at(0,s*d*.249,0,()=>{
   if(east)return eastMatchGoal(s)
   for(let u of duo)B(u*w*.057,0,0,.48,.53,3.1,milk)
   B(0,0,3,w*.12,.6,.5,milk);B(0,s*1.41,.07,w*.12,2.8,.26,ivory)
  })
  if(stand)for(let j of [stand]){
   at(-j*(b+5.7),0,j*H,()=>{
    let width=d*.48
    for(let i=0;i<6;i++){B(0,4-i*1.6,.05,width,1.65,.8+i*.87,i%2?0x8daca8:0x81b9b6,6)}
    for(let t=-2;t<=2;t++)B(t*width*.236,-3.6,0,.74,.76,10.2,ivory)
    B(0,-1.5,10,width+2.4,9,.9,ivory,5);B(0,-1.5,10.8,width+1,8.35,.45,0xb7ced1,5)
    cover(0,0,width,10)
   })
  }
  for(let s of duo)for(let t of duo){
   if(blue||east)continue
   let u=s*(b-.8),v=t*h*.728
   B(u,v,0,.68,.68,13.6,slate);B(u,v,13.45,4.41,1.54,2.55,slate)
   for(let i=-1;i<=1;i++)B(u+i*1.35,v-t*.79,13.92,1.12,.48,1.78,milk,4,.34)
  }
 })
}

function wujiangFloodlight(){
 const baseCol=0xc5c2ba,flangeCol=0x9fa5ab,poleCol=0xf0f1ed,poleShade=0xdce0e2
 const lampBack=0x3b434d,lampFace=0xf4f8ff

 cover(0,0,1.16,1.16)

 B(0,0,0,1.12,1.12,.36,baseCol,stone)
 B(0,0,.36,.80,.80,.22,flangeCol,cornice)
 B(0,-.28,1.08,.22,.08,.92,poleShade,cornice)

 B(0,0,.58,.54,.54,4.62,poleCol)
 B(0,0,5.20,.46,.46,4.80,poleCol)
 B(0,0,10.00,.38,.38,4.80,poleCol)
 B(0,0,14.80,.30,.30,4.08,poleCol)
 B(0,0,18.88,.38,.38,.16,poleShade,roof)
 B(0,0,15.46,.46,.46,.34,poleShade,cornice)

 for(let s of duo)overheadBar(s*.079,0,15.62,s*1.392,.324,17.25,.132,poleShade)
 B(0,.21,17.21,.24,.34,.12,flangeCol,cornice)
 B(0,.29,18.87,.24,.50,.11,flangeCol,cornice)

 B(0,.37,17.20,3.52,.24,.14,poleCol,cornice)
 B(0,.45,18.04,3.48,.20,.12,poleShade,cornice)
 B(0,.56,18.86,3.56,.28,.14,poleCol,roof)
 for(let s of duo){
  B(s*1.66,.39,17.32,.12,.17,.78,poleCol,cornice)
  B(s*1.66,.49,18.12,.11,.17,.76,poleCol,cornice)
 }

 for(let r=0;r<2;r++){
  let ly=r?18.15:17.33,lz=r?.51:.42
  for(let i=0;i<6;i++){
   let lx=(i-2.5)*.52
   B(lx,lz,ly,.42,.20,.68,lampBack,cornice)
   B(lx,lz+.12,ly+.08,.34,.06,.52,lampFace,bulb,.52)
  }
 }

 for(let s of duo)B(s*.24,-.50,15.32,.07,.07,3.52,poleCol,cornice)
 B(0,-.35,15.50,.62,.46,.09,poleShade,cornice)
 B(0,-.34,18.66,.60,.44,.08,poleShade,cornice)
 for(let ry of [16.28,17.08,17.88])B(0,-.50,ry,.44,.05,.06,poleShade,cornice)
}

function dushuHoop(paint=0x347e78){
 const wMain=paint,wShade=tint(paint,.87),wPlinth=0xcfd6db,frameCol=0xe8edf0
 const glassCol=0x90b3c0,rimCol=0xd94826,rimDark=0xb8371c,netCol=0xf6f7f2

 cover(0,-.23,1.26,1.44,0,.42)

 B(0,-.23,0,1.24,1.42,.08,wPlinth,cornice)
 B(0,-.25,.08,1.14,1.30,.40,wMain,cornice)

 for(let s of duo)B(s*.34,.16,.48,.13,.13,2.70,wMain,cornice)
 B(0,.16,2.28,.55,.09,.10,wShade,cornice)

 for(let s of duo){
  overheadBar(s*.40,-.80,.46,s*.34,.16,3.10,.10,wMain)   // 后三角斜撑
  overheadBar(s*.34,.16,3.11,s*.32,1.05,3.11,.105,wMain)  // 前伸双悬臂
  overheadBar(s*.34,.18,2.33,s*.32,1.00,3.09,.08,wShade)  // 悬臂下斜撑
  overheadBar(s*.34,.20,3.12,s*.72,1.075,3.74,.06,wMain)  // 上V形背框拉杆
 }

 B(0,1.055,3.04,1.24,.07,.13,wShade,cornice)
 B(0,1.12,2.95,1.70,.036,.95,glassCol,0,0)
 B(0,1.12,3.90,1.80,.068,.05,frameCol,roof)
 B(0,1.12,2.90,1.80,.072,.05,frameCol,cornice)
 for(let s of duo)B(s*.875,1.12,2.95,.05,.068,.95,frameCol,cornice)

 B(0,1.167,3.47,.51,.014,.04,milk,cornice)
 B(0,1.167,3.06,.51,.014,.04,milk,cornice)
 for(let s of duo)B(s*.275,1.167,3.06,.04,.014,.45,milk,cornice)

 B(0,1.192,2.98,.14,.106,.076,rimDark,cornice)
 const rimR=.25,rimW=.05,rimSeg=2*(rimR+rimW*.5)*Math.tan(PI/6)
 for(let i=0;i<6;i++){
  let t=i*PI/3,eps=(i%2)*.003
  B(sin(t)*rimR,1.52+cos(t)*rimR,3.025+eps,rimSeg,rimW,.05-eps*2,rimCol,cornice,0,t)
 }

 for(let i=0;i<6;i++){
  let a=(i+.5)*PI/3,even=i%2===0,r1=even?.242:.228,r2=even?.142:.125,da=even?.40:-.40
  overheadBar(sin(a)*r1,1.52+cos(a)*r1,3.02,sin(a+da)*r2,1.52+cos(a+da)*r2,2.58,.042,netCol)
 }
}

// 场地的白线绘入同一张地面画布。围网只在步行距离内显示网眼。
function playArea(x,z,a,w,d,f){
 reserve(x,z,w,d,a)
 pen.save();pen.translate(x,z);pen.rotate(-a)
 at(x,z,a,f)
 pen.restore()
}
function sideNet(x,z,length,a=0,h=3.66,sides=0){
 const n=max(1,round(length/4.73)),post=0x275f55
 at(x,z,a,()=>{
  B(0,0,.086,length,.052,h-.189,0x315850,35,sides)
  for(let j=0;j<=n;j++)B(length*(j/n-.5),0,0,.151,.154,h+.051,post)
  for(let y of [.18,h-.117])B(0,0,y,length,.137,.108,post)
 })
}
function pitchBorder(w,d,h=3.66,gap=3.861){
 for(let s of duo){
  let l=(w-gap)*.5,r=(d-gap)*.5
  for(let i of duo){
   sideNet((l+gap)*.5*i,s*d/2,l,0,h)
   sideNet(s*w/2,(r+gap)*.5*i,r-.15,H,h)
  }
 }
}
function outdoorCourt(x,z,w,d,mode='green',a=0){
 const tennis=mode==='tennis'||mode==='westTennis'||mode==='campusTennis'||mode==='wuTennis',basketball=!tennis&&mode!=='volley',color={
   wenxing:['#a65458','#29937f','#9d5152',0x206757],
   green:['#356aa4','#68aa72','#2968a2',0x31685b],
   blue:['#35bfcc','#3484b1','#4acae0',0x428985],
   red:['#cb5942','#589f78','#c64a3a',0x2e7867],
   westCourt:['#65847a','#819887','#63877b',0x31685b],
   cement:['#b8b5a9','#b8b6aa','#afada2',0x408160],
   sunny:['#398161','#c05a49','#388764',0x226d54],
   wuTennis:['#b15556','#67a783','#a6595b',0x285575],
   wuBasket:['#b35e56','#66a886','#b45951',0x3bae7c],
   campusTennis:['#72aa94','#de805e','#b95c4b',0x245342],
   westTennis:['#74a695','#b9656b','#a45959',0x284c48],
   tennis:['#38b7bf','#3f84ad','#285388',0x306962],
   volley:['#719779','#80a381','#94b08a',0x727877]
 }[mode],line=mode==='cement'?'#e0dccc':'#f2f5da'
 pen.save();pen.translate(x,z);pen.rotate(-a)
 // Keep the painted version for the flat map. The 3D court is evaluated
 // on the terrain itself using the stored scale and orientation.
 current.courts.push([...dot(x,z),A+a,w*.5,d*.5,tennis?2:mode==='volley'?3:mode==='cement'?4:1,color])
 rect(0,0,w+.061,d+.052,color[0])
 let b=w*(tennis?.352:mode==='volley'?.313:.424),e=d*.411
 let t=min(.21,w*.017)
 rect(0,0,b*2+t*2,e*2+t*2,line)
 rect(0,0,b*2,e*2,color[1])
 const chalk=(p,r=t)=>track(p,r,line,null,true)
 chalk([[-b,0],[b,0]],t*1.11)
 if(basketball)fill(oval(0,0,e*.147,e*.147),color[2])
 if(basketball)chalk(oval(0,0,e*.147,e*.147))
 for(let s of duo){
  if(basketball){
   rect(0,e*s*.791,b*.692,e*.424,color[2])
   chalk([[-b*.346,e*s],[-b*.346,e*s*.578],[b*.346,e*s*.578],[b*.346,e*s]])
   chalk(oval(0,e*s*.578,e*.133,e*.131,18,s<0?H:-H,s<0?3*H:H))
   chalk(oval(0,e*s*.98,b*.832,e*.567,22,s<0?-H:H,s<0?H:3*H),.132)
  }else if(tennis){
   chalk([[s*b*.751,e],[s*b*.751,-e]])
   chalk([[-b*.751,s*e*.586],[b*.751,s*e*.586]])
   chalk([[0,s*e*.586],[0,0]])
  }else chalk([[-b,e*s*.312],[b,e*s*.312]])
 }
 pen.restore()
 at(x,z,a,()=>{
  if(basketball){
   for(let s of duo)at(0,s*min(e+.372,d/2-.99),s===1?PI:0,()=>mode==='wenxing'?(z>-440?wenxingHoop():graduateHoop()):dushuHoop(color[3]))
  }else{
   let h=tennis?1.026:2.354
   for(let s of duo)B(s*(b+.487),0,0,.141,.156,h+.269,color[3])
   B(0,0,h-.855,2*b+.967,.057,.83,0x364c45,35,1)
   B(0,0,h-.075,2*b+1,.153,.135,ivory)
   B(0,0,h-.903,2*b+.94,.084,.072,0x485450)
  }
 })
}
function matchGoal(x,z,a,width=5.22,h=2.39){
 at(x,z,a,()=>{
  for(let s of duo){
   B(s*width/2,0,.032,.142,.154,h,ivory)
   B(s*width/2,-.606,.032,.142,1.318,.12,ivory)
   overheadBar(s*width/2,-1.22,.115,s*width/2,-.287,h,.084,ivory)
  }
  B(0,0,h-.032,width+.145,.178,.152,ivory)
  B(0,-1.218,.038,width,.131,.11,ivory)
  B(0,-1.064,.055,width,.064,h*.8,0xb7c8b6,35,.44)
 })
}

// 阳澄湖和吴江的跑道都是红色，阳澄湖北弯道有两处黄沙区，
// 吴江内场为未划分足球线的天然草地，北面有旗台和大屏。
function riversideTrack(x,z,w,d,wujiang){
 playArea(x,z,0,w+3.4,d+3.5,()=>{
  pen.save()
  pen.scale(w/80,d/136)
  function trackEdge(r,c,thin=0){
   pen.beginPath()
   pen.roundRect(-r,-28-r,r*2,56+r*2,r)
   if(!thin){pen.fillStyle=c;pen.fill()}
   else{pen.strokeStyle=c;pen.lineWidth=thin;pen.stroke()}
  }
  trackEdge(40.91,wujiang?'#abc66b':'#cebba1')
  trackEdge(39.498,wujiang?'#cf493d':'#bc4b3e')
  for(let j=0;j<=8;j++)trackEdge(39.398-j*1.066,wujiang?'#eebeaa':'#ce8068',j===8?.394:.241)
  trackEdge(30.532,wujiang?'#d05549':'#a43c33')
  rect(0,0,60.729,69.827,wujiang?'#a6b85f':'#315443',0,1.112)
  for(let i=0;i<17;i++)for(let j=0;j<19;j++){
   let k=(Math.imul((i+1)*341+(j+27)*3517,0x9e3779b1)>>>22)%11
   if(k<2||k>7)rect(-28.41+3.57*i,-33.016+j*3.651,3.222,3.143,k<2?(wujiang?'#dbca822c':'#98a66e14'):'#1f543615')
  }
  if(wujiang){
   rect(-32.872,2.01,10.39,91.614,'#c14d43')
   for(let j=0;j<=8;j++)rect(-39.37+j*1.07,2.044,.208,91.041,'#e5ab9d')
   for(let k of [-34.8,33.736,37.159])rect(-35.15,k,8.956,.313,'#f4e7cb')
   for(let s of duo){
    rect(s*15.087,-39.11,2.89,1.775,'#e2d5c5')
    rect(s*16.87,42.482,8.765,2.269,'#a54b3b')
   }
  }else{
   for(let s of duo){
    fill([[s*3.734,-53.19],[s*27.423,-36.688],[s*4.899,-36.688]],'#d09f49')
    rect(s*18.667,39.5,7.775,5.947,'#ceaa7e')
    rect(s*17.771,35,7.987,.585,'#e4caa0')
    for(let i of [-1,1])rect(s*29.314,i*18.045,.232,32.4,'#668259')
   }
  }
  pen.restore()
  for(let s of duo){
   matchGoal(0,s*d*.253,s>0?PI:0,wujiang?4.69:5.38,2.31)
   if(!wujiang)for(let u of duo)matchGoal(s*w*.316,d*.131*u,-s*H,3.96,1.847)
  }
  if(wujiang){
   // 航拍中只有四角各一座高杆灯，中间是通往直道的硬地入口。
   for(let s of duo)for(let j of duo){
    let x=s*(w/2+.911),z=j*d*.319
    at(x,z,atan2(-x,-z),wujiangFloodlight)
   }
   // 东侧弯道的显示屏，西侧设起跑线与单杠。
   at(18.571,-47.117,-.55,()=>{
    for(let s of duo)B(3.67*s,0,.041,.617,.674,2.559,slate)
    B(0,0,2.368,11.854,.68,6.682,0x303843)
    B(0,.327,2.651,11.391,.121,6.136,0x203d50)
    for(let j=0;j<4;j++){
     B((j%2-.5)*5.175,.413,2.727+1.352*j,4.75,.06,1.132,tint(0x2b5e77,.773+j*.109),0)
     B((.5-j%2)*5.175,.413,2.733+1.353*j,4.73,.061,1.129,tint(0x244c73,.812+j*.085),0)
    }
   })
   wujiangFlagDais()
   for(let j of [-1,1]){
    at(j*9.841,33.221,0,()=>{
     for(let u of [-2,0,2])B(u,0,0,.141,.147,2.261,0x315778)
     B(0,0,2.174,4.131,.127,.111,0xd5d3bb)
    })
   }
  }else{
   pitchBorder(w+.431,d+.422,3.105,4.67)
   for(let s of duo)for(let u of duo){
    tree(s*(w*.5+.986),u*(d*.33),8.623,.269)
    hedge(s*(w*.5-.79),u*(d*.479),s*(w*.5-9.485),u*(d*.478),1.164,1.401)
   }
  }
 })
}
function yangchengGames(){
 // 原航拍中田径场北端有横排四片篮球场，沿东侧的两列在最南端换成有网的球场。
 playArea(-242.273,81.122,0,46.877,37.928,()=>{
  rect(0,0,46.972,37.775,'#c9523f')
  for(let i=-1.5;i<=1.5;i++)outdoorCourt(i*11.559,0,11.519,31.47,'red')
  pitchBorder(46.693,37.1,3.082,5.37)
 })
 playArea(-242.143,39.213,0,46.978,35.549,()=>{
  rect(0,0,46.713,36.391,'#97b461')
  for(let i=-2;i<=2;i++)tree(i*9.251,-10.733,10.425,.215+i*.023)
  for(let s of duo)hedge(5.718*s,14.929,21.253*s,14.929,1.854,1.314)
 })
playArea(-207.971,151.419,0,28.83,80.934,()=>{
  rect(0,0,28.778,80.817,'#c95348')
  for(let s of duo){
   for(let t of [-30.105,-10.142])outdoorCourt(7.108*s,t,13.532,19.712,'red')
   for(let t of [9.922,29.982])outdoorCourt(7.108*s,t,13.414,19.562,'volley')
  }
  pitchBorder(28.78,80.637,3.107,4.81)
 })
}
function wujiangWestCourts(){
 // The centre gate of each pair of courts opens onto a residence passage.
 for(let z of [205,273])playArea(198.739,z,0,16.767,49.884,()=>{
  rect(0,0,16.569,50.371,'#b25b54',0,.32)
  for(let s of duo)outdoorCourt(0,s*12.247,15.912,23.817,z>240?'wuTennis':'wuBasket')
  pitchBorder(16.538,50.21,4.029,4.144)
 })
}

// 文星阁东侧单柱式旧篮架，V 形拉杆和弯撑分开搭。
function wenxingHoop(){
 cover(0,0,.362,.362,0,.224)
 const mintMain=0x6ac397,mintLight=0x7fd1a8,mintShade=0x4ea37a
 const boltCol=0xc6ced2,boardCol=0xf2f3ee,frameCol=0x32373c
 const rimCol=0xdc3e26,rimDark=0xb32e1a,netCol=0xf5f4ec

 // 地面法兰底盘、底锚螺丝与单根瘦高直立柱（无重底座）
 B(0,0,0,.36,.36,.032,mintShade,cornice)
 B(0,0,.032,.22,.23,.088,mintShade,cornice)
 for(let s of duo)B(0,s*.132,.032,.034,.055,.125,mintLight,cornice)
 for(let sx of duo)for(let sz of duo)B(sx*.138,sz*.138,.032,.028,.028,.022,boltCol,cornice)
 B(0,0,.120,.165,.175,4.070,mintMain,cornice)
 B(0,0,4.190,.205,.215,.030,mintLight,roof)

 // 抱柱箍环、下弯斜三角收弧与后侧上下铰链
 B(0,0,3.090,.245,.245,.215,mintShade,cornice)
 for(let by of [3.130,3.246])B(0,.02,by,.285,.028,.028,boltCol,cornice)

 // 悬臂下方前伸收弧弯撑与角部肋板
 overheadBar(0,.58,3.115,0,.36,3.045,.066,mintMain)
 overheadBar(0,.36,3.045,0,.19,2.865,.062,mintMain)
 overheadBar(0,.19,2.865,0,.09,2.600,.066,mintMain)
 B(0,.20,2.970,.044,.220,.144,mintShade,cornice)
 B(0,.135,2.790,.044,.100,.180,mintShade,cornice)
 B(0,.088,2.535,.195,.065,.095,mintShade,cornice)

 // 柱后(-z)下铰链耳板、销轴与向后斜三角收弧
 for(let s of duo)B(s*.066,-.175,3.124,.028,.165,.146,mintShade,cornice)
 B(0,-.225,3.178,.205,.038,.038,boltCol,cornice)
 overheadBar(0,-.230,3.135,0,-.175,2.980,.054,mintMain)
 overheadBar(0,-.175,2.980,0,-.120,2.810,.050,mintMain)
 overheadBar(0,-.120,2.810,0,-.090,2.640,.054,mintMain)
 B(0,-.145,2.950,.036,.115,.174,mintShade,cornice)

 // 柱顶横梁、后侧上铰链与斜撑耳
 B(0,0,4.068,.285,.215,.096,mintShade,cornice)
 for(let s of duo)B(s*.058,-.165,4.062,.026,.155,.106,mintShade,cornice)
 B(0,-.210,4.098,.185,.034,.034,boltCol,cornice)
 overheadBar(0,-.205,4.070,0,-.092,3.740,.048,mintMain)

 // 宽悬臂主梁、中段鞍座与V形三角挑杆
 B(0,.995,3.132,.220,1.750,.132,mintMain,cornice)
 B(0,.995,3.264,.248,1.735,.018,mintLight,roof)
 B(0,.995,3.114,.248,1.735,.018,mintShade,cornice)

 B(0,.955,3.282,.265,.195,.052,mintShade,cornice)
 for(let s of duo)B(s*.105,.955,3.334,.032,.145,.068,mintShade,cornice)
 B(0,.955,3.356,.295,.028,.028,boltCol,cornice)
 B(0,.088,4.100,.315,.028,.028,boltCol,cornice)

 for(let s of duo){
  overheadBar(s*.105,.088,4.114,s*.105,.940,3.368,.054,mintMain)   // 后斜拉杆
  overheadBar(s*.105,.970,3.368,s*.580,1.872,4.032,.050,mintMain)  // 前V形三角挑杆
 }
 B(0,.514,3.724,.196,.034,.034,mintShade,cornice)

 // 背板后钢支架与紧固螺丝
 B(0,1.896,3.148,1.240,.074,.100,mintShade,cornice)
 B(0,1.908,3.126,.220,.050,.156,mintMain,cornice)
 B(0,1.905,4.000,1.240,.056,.064,mintShade,cornice)
 for(let s of duo){
  B(s*.580,1.907,3.248,.056,.052,.752,mintMain,cornice)
  B(s*.580,1.862,4.000,.074,.044,.068,mintShade,cornice)
  B(s*.580,1.856,4.022,.108,.024,.024,boltCol,cornice)
  B(s*.580,1.852,3.186,.028,.016,.028,boltCol,cornice)
 }

 // 薄白背板（正面z=1.977，宽1.93，高1.18，顶4.27）、灰黑外框与瞄准框
 B(0,1.955,3.124,1.862,.044,1.112,boardCol,0,0)
 B(0,1.955,4.236,1.930,.056,.034,frameCol,roof)
 B(0,1.955,3.090,1.930,.056,.034,frameCol,cornice)
 for(let s of duo)B(s*.948,1.955,3.124,.034,.056,1.112,frameCol,cornice)

 B(0,1.981,3.656,.620,.010,.034,frameCol,cornice)
 B(0,1.981,3.210,.620,.010,.034,frameCol,cornice)
 for(let s of duo)B(s*.293,1.981,3.244,.034,.010,.412,frameCol,cornice)

 // 红篮圈底座、斜肋、螺丝与八边形红圈（中心高3.19）
 B(0,1.987,3.126,.184,.022,.082,rimDark,cornice)
 B(0,2.064,3.171,.088,.134,.038,rimDark,cornice)
 for(let s of duo)overheadBar(s*.042,1.995,3.136,s*.060,2.150,3.182,.020,rimDark)
 for(let sx of duo)for(let sy of duo)B(sx*.068,2.002,3.161+sy*.021-.009,.018,.012,.018,boltCol,cornice)

 const rimR=.250,rimW=.034,rimZ=2.390,rimSeg=2*(rimR+rimW*.5)*Math.tan(PI/8)
 for(let i=0;i<8;i++){
  let t=i*PI/4,eps=(i%2)*.002
  B(sin(t)*rimR,rimZ+cos(t)*rimR,3.173+eps,rimSeg,rimW,.034-eps*2,rimCol,cornice,0,t)
 }

 // 交叉菱格白色网绳
 for(let i=0;i<8;i++){
  let a=(i+.5)*PI/4
  overheadBar(sin(a)*.236,rimZ+cos(a)*.236,3.170,sin(a+.48)*.132,rimZ+cos(a+.48)*.132,2.710,.019,netCol)
  overheadBar(sin(a)*.226,rimZ+cos(a)*.226,3.170,sin(a-.48)*.122,rimZ+cos(a-.48)*.122,2.710,.019,netCol)
 }
}
// The goal on the east field sits on the grass, immediately in front
// of the blue landing mats. Its open lower frame has no solid floor.
function eastMatchGoal(sign){
 const width=6.246,height=2.14,back=1.644,half=width*.5,cream=0xeaece7
 at(0,0,sign<0?0:PI,()=>{
  for(let s of duo){
   B(s*half,0,.012,.137,.144,height,cream,6)
   B(s*half,-back*.5,.034,.107,back+.094,.095,0xd2d6cf,6)
   B(s*half,-.438,height-.087,.076,.925,.087,cream,6)
   overheadBar(s*half,-.887,height-.058,s*half,-back,.089,.072,0xd9dad1)
   for(let j=0;j<5;j++){
    let d=(j+.5)*.2,h=height*(1-d),a=.91+d*(back-.91)
    B(s*half,-a*.5,h-.212,a,.022,.42,0xdcded0,35,-.304,H)
   }
   B(s*half,-back,.012,.218,.223,.134,0x909d9a,6)
  }
  B(0,0,height-.019,width+.137,.148,.137,cream,6)
  B(0,-.891,height-.078,width,.074,.062,0xc4c9c1,6)
  B(0,-back,.044,width,.106,.083,0xc6cac3,6)
  for(let j=0;j<4;j++){
   const z=-.91-(j+.5)*(back-.91)/4,y=height*(.75-.25*j)
   B(0,z,y+.024,width,.025,height*.25,0xd8ded6,35,-.31)
   if(j!==3)B(0,z-.091,y+.012,width,.019,.02,0xb9c8bf,6)
  }
  for(let j=-10;j<=10;j++)B(j*.297,-.45,height-.05,.016,.895,.017,0xcad5c7,6)
  for(let j=1;j<=2;j++)B(0,-.296*j,height-.058,width,.017,.015,0xc4cec2,6)
 })
}
