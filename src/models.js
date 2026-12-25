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
function pole(x,z,y,h,size=1){
 B(x,z,y,.35,.35,h,milk);B(x,z,y+h,.57,.57,.57,gold);let [u,v]=dot(x,z)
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
function stadium(x,z,w,d,a=0,stand=1){
 let b=w*.5,h=d*.5
 reserve(x,z,w,d,a)
 pen.save();pen.translate(x,z);pen.rotate(-a);pen.scale(w/80,d/136)
 function ovalTrack(n,c,s=0){
  let r=40-n;pen.beginPath();pen.roundRect(-r,-28-r,r*2,56+r*2,r)
  if(!s){pen.fillStyle=c;pen.fill()}else{pen.strokeStyle=c;pen.lineWidth=s;pen.stroke()}
 }
 ovalTrack(-2.3,'#e4d4b1');ovalTrack(-.68,'#65a577');ovalTrack(.9,'#cf6146')
 for(let j=1;j<=7;j++)ovalTrack(j*1.33,'#f6c49f',.41)
 ovalTrack(10.62,'#72b15f');ovalTrack(10.5,'#fde3bf',.65)
 for(let j=-4;j<5;j+=2)rect(0,j*7,50,7,'#80ba62')
 function line(ps){track(ps,.65,'#fffbdc',null,true)}
 line([[-22,-34],[22,-34],[22,34],[-22,34],[-22,-34]])
 line([[-22,0],[22,0]]);line(oval(0,0,6.65,6.65))
 rect(0,0,1.66,1.66,'#fffbdc')
 for(let s of duo){
  line([[-12,s*34],[-12,s*23],[12,s*23],[12,s*34]]);line([[-5.6,s*34],[-5.6,s*30],[5.6,s*30],[5.6,s*34]])
  line(oval(0,s*23,4,4,16,s>0?H:-H,s>0?3*H:H))
 }
 pen.restore()
 at(x,z,a,()=>{
  for(let s of duo)at(0,s*d*.253,0,()=>{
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
   let u=s*(b-.8),v=t*h*.728
   B(u,v,0,.68,.68,13.6,slate);B(u,v,13.45,4.41,1.54,2.55,slate)
   for(let i=-1;i<=1;i++)B(u+i*1.35,v-t*.79,13.92,1.12,.48,1.78,milk,4,.34)
  }
 })
}
