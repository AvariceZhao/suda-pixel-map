// Tiancizhuang. Gate, terraces and arcades seen from both sides of the street.
function gateDetails(){
 const brass=0xaa8240,patina=0x796139
 function lattice(x,z,w,h,bottom=0){
  for(let s of duo)B(x+s*w*.5,z,bottom,.14,.16,h,brass)
  for(let f of [.03,.21,.28,.72,.91,1])B(x,z,bottom+h*f,w,.15,.089,f===1?brass:patina)
  let n=round(w/.52)
  lineOf(n,w,(u,v,i)=>{
   B(x+u,z,bottom,.061,.094,h,brass)
   if(i%2===0)B(x+u,z,bottom+h*.245,.18,.165,.2,brass)
  })
 }
 for(let [x,w,y,h] of [[0,10.98,8.81,4.51],[-11.72,6.33,6.08,2.44],[11.72,6.33,6.08,2.44]]){
  B(x,0,y,w,.23,.21,brass);B(x,0,y+.81,w,.17,.124,patina)
  lineOf(round(w/.52),w,(u,v,i)=>{
   let b=h*sqrt(max(0,1-(u*2/w)**2))
   B(x+u,0,y,.057,.09,b,patina)
   if(i%2===1)B(x+u,.04,y+.47,.195,.11,.18,brass)
  })
 }
 for(let s of duo){
  at(s*5.23,-.12,H,()=>lattice(0,0,5.39,8.55))
  at(s*8.83,-.11,H,()=>lattice(0,0,3.08,5.97))
  for(let j=0;j<=4;j++)B(s*(8.29+j*.6),0,11.46,1,3.44,1.94*(1-j/5)**2+.14,0xefe1ce,6)
  // Two weathered guardian lions.
  at(16.75*s,2.23,-s*.23,()=>{
   const c=0xa28d68,shadow=0x6a5b41
   B(0,0,0,1.65,1.6,.38,c,stone)
   B(0,0,.32,1.48,1.47,1.07,tint(c,.86),stone)
   B(0,0,1.28,1.69,1.63,.27,c,stone)
   B(0,-.21,1.55,1.12,1.12,1.14,c,stone)
   for(let a of duo){
    B(a*.41,.37,1.5,.39,.57,1.13,c)
    B(a*.46,.71,1.52,.47,.37,.31,tint(c,1.05))
    B(a*.56,.14,2.95,.39,.42,.52,tint(c,.8))
    B(a*.37,.79,3.1,.2,.29,.16,shadow)
   }
   B(0,.02,2.59,1.39,1.13,.93,tint(c,.85),stone)
   B(0,.48,2.77,1.08,.69,.92,c,stone)
   B(0,.84,2.79,.72,.43,.35,tint(c,1.1))
   B(0,.97,3.06,.32,.23,.19,shadow)
  })
 }
 // Western lodge, joined to the white boundary wall.
 at(23.79,-4.74,0,()=>{
  B(0,0,0,14.56,10.51,7.98,0x877c6c,fired);cover(0,0,14.56,10.51)
  B(0,5.26,0,14.69,.68,8,0xfbf4e4)
  B(0,0,0,14.81,10.81,.67,0xbeb39e,stone)
  for(let i of [-5,-2.1,2.1,5]){
   B(i,-5.31,1.92,2.21,.2,4.42,0x423631,sash,.1)
   B(i,-5.45,1.85,2.56,.47,.26,0xdfd2ba)
  }
  for(let j of [-2.5,2.5])B(-7.35,j,1.94,.27,3.38,4.21,0x3e3a34,sash,.17)
  B(0,0,7.61,15.43,11.53,.58,0x627066)
  hip(15.77,11.81,8.53,3.27,0x9fb783,.97,5)
 })
}
// Deep arch and broad white window openings of the library facing west.
function mainLibrary(){
 const red=0xbb6443,brickSide=0xb75c42,white=0xf7f2e8,trim=0xddcbb1,glass=0x497891
 const F=4.93,ht=20.49
 function stack(w,d,m,side=false){
  cover(0,0,w,d);B(0,0,0,w,d,ht,white,stone)
  B(0,0,0,w+.36,d+.42,.95,0xcbbca9,stone)
  edges(w,d,(l,i)=>{
   if(i%2)return
   lineOf(m,l-1.64,(x,dx,b)=>{
    let whole=(b%2===1)
    for(let j=0;j<4;j++){
     let y=.92+F*j
     B(x,.15,y+.35,dx-.79,.36,3.33,glass,sash,.14+((j*7+b*13)%11)/13)
     B(x,.27,y+.18,dx-.23,.57,.25,trim,6)
     if(!j&&i===0){
      at(x,.39,0,()=>vault(dx-.49,.86,.29,white,stone,5),y+2.85)
      at(x,.46,0,()=>archTrim(dx-.72,.76,.17,.32,0xd3c8b7,stone,6),y+2.87)
     }else B(x,.36,y+3.53,dx-.23,.56,.24,white,6)
    }
    if(whole)B(x-dx*.5,.35,.91,.94,.82,ht-.88,brickSide,fired)
   })
   B(0,.22,ht-.62,l+.46,.72,.41,milk,6)
  })
  terrace(w,d,ht,0xe2d3be,0x989996)
 }
 at(0,-22.9,PI,()=>stack(36,10.2,8))
 for(let s of duo){
  at(12.82*s,0,s*H,()=>stack(35.6,10.37,8,true))
  at(11.32*s,22.88,0,()=>stack(13.32,10.24,2))
  // Brick outer corners and paired piers frame the doorway.
  B(s*16.24,22.96,.84,3.65,11.64,19.92,red,fired)
  B(s*5.09,24.63,.85,1.47,8.4,19.92,red,fired)
  B(s*5.09,24.67,0,1.56,8.56,1.31,trim,stone)
 }
 lettering(16.21,28.804,14.1,'圖書館',6.68,1.93,0xffda81,true,false,true)
 cover(0,23.5,9,12)
 B(0,20.05,0,9.09,4.49,10.64,0x3c4548,stone)
 at(0,22.4,0,()=>gateGlass(7.73,4.39,.39,0x2c4147),.95)
 B(0,22.4,6.06,8.8,.42,3.71,0x284250,curtain,.26)
 B(0,23.65,5.19,9.28,2.96,.67,0xbaad96)
 verticalPiersAt()
 function verticalPiersAt(){
  at(0,25.05,0,()=>verticalPiers(8.88,17,5.72,1.22,.073,.105,0x3a3c36))
  B(0,25.07,6.91,9,.17,.14,0x524539)
 }
 B(0,22.86,10.58,9.53,10.31,ht-10.58,white,stone)
 at(0,22.85,0,()=>terrace(9.3,10.3,ht,0xe2d3be,0x989996))
 for(let j=0;j<2;j++){
  B(0,28.08,11.87+j*4.32,8.35,.31,3.04,glass,sash,.73-j*.33)
  B(0,28.31,11.74+j*4.32,8.73,.54,.22,trim,6)
 }
 // The dark opening sits behind the arch so its upper half is visible from below.
 at(0,25.11,0,()=>vault(8.68,4.38,6.3,0xdfd0bd,stone,13),6.24)
 for(let s of duo){
  B(s*4.11,25.48,.75,.68,5.94,5.62,trim,stone)
  for(let j of [1.02,5.84,6.19])B(s*4.11,26.11,j,.96,5.23,.27,0xcdb69c,stone)
  for(let t of [-.2,0,.2])B(s*4.11+t,28.54,1.3,.071,.11,4.51,0xbfaa90)
 }
 for(let k=0;k<3;k++)at(0,28.38+k*.117,0,()=>archTrim(7.46+.51*k,3.86+.23*k,.29,.31,k===1?0xd9c2a7:0xe4d4bb,stone,14),6.25)
 B(0,28.86,9.87,.96,.53,1.06,0xeedcc3,stone)
 B(0,26.02,8.41,.084,.084,2.26,ink)
 for(let j=0;j<9;j++){
  let a=j*TAU/9
  B(sin(a)*.88,26.02+cos(a)*.88,7.94,.26,.25,.44,0xffefbd,4,.27)
 }
 B(0,26.05,7.64,.6,.59,.97,0xffe8bc,4,.48)
 B(0,25.62,0,8.49,6.14,.85,0xc9bba7,stone)
 at(0,28.53,0,()=>steps(9.34,3.25,.84,5))
 // Aerial view of the raked eaves at the entrance and both returns.
 const tile=0x594845
 at(0,23.09,0,()=>hip(37.77,12.92,21.64,2.48,tile,.91,5))
 for(let s of duo){
  at(s*12.9,8.61,0,()=>hip(11.48,28.51,21.53,2.48,tile,.62,5))
  at(s*12.9,-11.34,0,()=>{
   B(0,0,21.01,9.84,11.4,.46,0x98a7a8,curtain,.48)
   for(let j=-3;j<=3;j++)B(j*1.42,0,21.46,.096,11.39,.106,0xc4ccc5,6)
   for(let j=-4;j<=4;j++)B(0,j*1.24,21.47,9.71,.108,.126,0xd2d4c7,6)
  })
 }
 B(0,-22.61,20.71,17.81,8.97,1.92,0xb0a398,stone)
 B(0,-22.61,22.59,18.27,9.62,.49,0x6f6a65,roof)
 for(let x of [-12,12])B(x,-22.69,20.71,3.01,5.62,.84,0x7d817c,18)
}

function northMarker(){
 at(0,0,PI,()=>{
  // Keep the middle clear for the road from Ganjiang Road.
  at(-17.85,0,-.072,()=>{
   B(0,0,0,23.4,3.58,.56,0xa89c8a,stone)
   B(0,0,.53,22.81,2.41,5.69,0x3f3734,stone)
   B(0,1.17,.79,22.68,.17,5.36,0x312927)
   for(let s of duo)B(s*11.57,0,.4,.95,2.81,6.25,0xb8b1a7,stone)
   lettering(0,1.29,4.02,'苏州大学',18.97,3.45,0xd2a068,false,true,true)
   lettering(0,1.29,1.68,'SOOCHOW UNIVERSITY',14.21,.89,0xbc9868)
   B(11.38,1.54,5.13,2.03,.22,1.23,0x224989)
   lettering(11.38,1.686,5.72,'333',1.68,.73)
   cover(0,0,23,2.89)
  })
  B(14,0,0,12,5,3.93,0xebe7db,stone)
  B(14,0,1.19,12.12,5.15,2.11,0x587580,curtain,.92)
  B(14,0,3.87,13.51,6.39,.64,0x9ba9ac,6)
  B(23.71,.13,0,7.43,1,2.38,0x4f5555,screenWall)
  cover(14,0,12,5)
 })
 flowers(-28,-664.98,22.6,2.2,39)
}

function cunAuditorium(){
 const brick=0xb85840,white=0xfbf5e7,glass=0x304654
 cover(0,0,32.65,55)
 B(0,-.91,0,32.7,54.29,14.42,0xe6e2d6,stone)
 B(0,-1.81,.02,33.25,54.15,1.22,0xb8aca0,stone)
 // Five white arch ribs standing clear of the brickwork over the glass doors.
 B(0,24.48,1.21,33.11,4.92,13.55,brick,fired)
 for(let i=-2;i<=2;i++){
  let x=i*5.19
  B(x,27.04,1.34,4.32,.34,7.68,glass,curtain,.15+(i+2)*.087)
  vertical(i,x)
  at(x,27.86,0,()=>archTrim(4.22,2.14,.95,.98,white,stone,9),9)
  B(x,27.94,11.31,1.04,1.07,.99,white,stone)
  if(abs(i)<2)lettering(x,27.113,9.92,'存菊堂'[i+1],1.64,1.53,0xffcf72,false,true,true)
 }
 function vertical(i,x){
  for(let k of [-1,0,1])B(x+k*1.09,27.36,1.32,.117,.16,7.51,0x433c36)
  B(x,27.31,3.89,4.28,.19,.18,0x483e38)
  B(x,27.32,6.04,4.28,.15,.18,0x483e38)
  B(x,27.32,2.82,4.27,.1,.11,0xbf4940)
 }
 at(0,27.76,0,()=>verticalPiers(25.95,5,1.18,7.92,1,1.37,white))
 B(0,27.75,0,28,2.24,1.31,0xb7a999,stone)
 at(0,28.72,0,()=>steps(28,3.72,1.31,7,0xd2c5b6))
 for(let s of duo){
  at(16.31*s,0,H*s,()=>{
   lineOf(9,49,(x,step,i)=>{
    B(x,.22,2.2,3.69,.21,3.19,glass,sash,.362)
    B(x,.21,7.3,3.95,.23,3.63,0x476079,sash,.47)
    B(x,.29,6.77,4.38,.56,.53,0xf7eee6,6)
    at(x,.392,0,()=>archTrim(4.01,1.35,.53,.38,white,stone,5),10.89)
   })
   B(0,.38,1.06,53.12,.69,1.31,0xeee7d6,stone)
   at(0,.43,0,()=>verticalPiers(49,9,1.1,12.97,.71,.76,white))
  })
 }
 terrace(33.31,54.61,14.51,white,0x867b74)
 for(let j=-4;j<=4;j++)B(0,j*5.56,14.74,31.98,.25,.14,0x6b635e,5)
 at(0,-22.38,0,()=>{
  B(0,0,0,35.73,11.58,17.34,0xf1eadf,stone)
  for(let k of [-1,1])B(k*17.92,0,2.74,.22,8.37,5.12,glass,sash,.2)
  terrace(35.79,11.66,17.31,white,0x98877d)
 })
}


// South entrance photographed by the dining service. The west entrance
// carries a separate upright sign beside the stairs in the walking video.
function fangtaLanding(){
 const base=0xcac3ad,dark=0x533b32,yellow=0xffdb56
 B(0,13.21,5.05,29.88,.57,4.36,0xd9b275,stone)
 for(let i=-2;i<=2;i++)B(i*5.14,13.59,6.64,4.77,.18,2.39,0x5d787d,sash,.21)
 B(8.67,13.7,.21,10.26,.93,4.82,0x4b4d44)
 B(13.71,13.97,.42,1.66,.48,4.6,0x818a76)
 // Two flights meet a raised landing. The outer fascia follows the steps.
 B(2.78,15.6,4.62,2.11,4.31,.54,base,stone)
 for(let j=0;j<16;j++){
  let u=3.39+j*.478,t=5.02-j*.261
  B(u,15.88,t-.37,.505,3.76,.41,j%2?0xe7e5d5:0xcfc8b5,stone)
  B(u,17.81,t-.64,.507,.24,1.97,0xd9d5c9,stone)
  B(u,17.98,t+.17,.51,.23,1.24,0xfdfbf5,6)
  B(u,18.08,t+1.39,.51,.24,.18,yellow,6)
  B(u,18.08,t+.12,.51,.23,.17,yellow,6)
 }
 for(let [j,c] of Array.from('方塔食堂二楼').entries()){
  let a=4.02+j*1.15
  lettering(a,18.238,5.63-.63*j,c,1.11,.91,j<4?0xc94a31:0x3c6470)
 }
 B(12.43,16.44,.5,4.31,2.81,.63,base,stone)
 at(12.33,17.84,0,()=>steps(4.33,2.28,1.12,4))
 B(12.76,17.74,.94,4.53,.76,5.09,dark,6)
 for(let s of duo)lettering(12.76+s*1.023,18.148,3.51,s===1?'方塔':'食堂',4.25,2.22,milk,true,true)
 B(7.29,15.41,8.94,15.33,4.81,.63,0xcfb486,6)
 B(7.29,17.79,9.02,15.53,.27,.61,milk,6)
 at(-15.19,1,-H,()=>{
  B(0,.19,0,12.73,.72,5.62,0xe8e5d7,stone)
  at(-1.16,.68,0,()=>gateGlass(7.1,4.96,.49,0x39555a))
  B(0,1,5.34,14.69,3.3,.87,0xe3e3d9,6)
  B(0,2.5,5.71,14.63,.49,1.89,0xdeddd3,6)
  lettering(0,2.79,6.64,'堂食塔方',10.21,1.45,0xb6443b)
  B(-5.83,2.14,.6,1.56,.39,4.99,dark)
  lettering(-5.83,2.37,3.11,'方塔食堂',4.79,1.22,milk,true,true)
  wallSign(1.25,.96,3.27,'请上二楼就餐',5.33,1.23,dark)
  at(5.16,1.67,0,()=>{B(0,0,0,.93,1.56,5.44,0xdddcd3)})
 })
}


function geHall(){
 const pistachio=0xc6d6c9,pale=0xe9eddf,slate=0x5e6665,blue=0x374c52
 cover(0,0,41,19)
 B(0,0,0,41,19,16.41,pistachio,stone)
 frieze(41,19,.24,.74,0xa6b5a5)
 edges(41,19,(l,i)=>{
  for(let a of duo)B(a*(l/2-.63),.19,.7,.91,.67,15.77,pale,stone)
  lineOf(i%2?4:9,l-3.46,(x,dx,k)=>{
   for(let j=0;j<3;j++){
    if(!i&&k===4)continue
    B(x,.19,j*5.21+1.76,dx*(k%3===1?.54:.67),.31,3.15,blue,sash,((k+4*j)%7)/8)
    B(x,.32,j*5.21+1.53,dx*.72,.43,.22,pale,6)
   }
  })
 })
 B(0,9.61,.72,6.08,.45,15.39,0xd8e2d4,stone)
 for(let k=0;k<2;k++)B(0,9.91,7.03+k*5.19,2.83,.16,3.24,blue,sash,.55)
 for(let s of duo){
  B(2.44*s,10.29,.45,.71,1.67,6.71,pale,stone)
  B(2.44*s,10.33,7.14,.53,.95,.82,pale)
  B(2.44*s,10.33,7.92,.32,.59,.57,pale)
 }
 B(0,9.94,.77,3.84,.43,4.52,0x3c302f)
 B(0,10,4.77,4.84,1.22,2.49,pistachio)
 archway(0,10.56,.74,4.22,.87,4.35,pale,true)
 B(0,10.59,5.44,5.09,.79,.39,pale,6)
 B(0,10.61,3.78,1.26,.1,.59,0xddb063)
 at(0,10.55,0,()=>steps(5.58,2.67,.79,4))
 B(0,0,16.3,41.6,19.57,.72,pale,6)
 hip(43.68,21.54,17.61,4.72,slate,.49,6)
 for(let s of [-1,0,1]){
  B(12.26*s,6.03,18.09,4.17,4.63,2.67,0x747a75,stone)
  B(12.26*s,8.42,18.34,3.55,.21,1.98,0x58737a,sash,.32)
  B(12.26*s,6.12,20.72,4.63,5.06,.39,0x8b948e,5)
 }
 for(let s of duo)bush(s*6,10.6,3)
}
function weigHall(){
 const rust=0xaa5d3f,muted=0xc5b08d,warm=0xeacfa7
 cover(0,0,39,17)
 B(0,0,.1,39,17,16.53,rust,fired)
 B(0,0,0,39.52,17.56,4.51,muted,stone)
 edges(39,17,(l,i)=>{
  lineOf(i%2?4:10,l-1.41,(x,sp,j)=>{
   for(let k=0;k<4;k++){
    let y=k*3.96+1.33
    B(x,.29,y,1.8,.37,2.36,0x3d5061,sash,((j*7+k)%7)/8)
    B(x,.44,y-.16,2.13,.5,.2,k?muted:warm,6)
   }
  })
  for(let a of duo)for(let j=0;j<12;j++)B(a*(l/2-.42),.26,4.67+j*.986,j%2?.91:1.43,.48,.965,0xdcc6a1,stone)
 })
 frieze(39,17,4.35,.43,0xbfa781);frieze(39,17,16.12,.45,0xeab779)
 hip(40.95,18.57,17.1,3.31,0x774841,.37,5)
 B(0,8.91,0,9.59,1.22,16.69,rust,fired)
 B(0,8.99,0,9.99,1.42,4.69,muted,stone)
 B(0,9.93,.48,3.46,.48,3.68,0x613929)
 for(let j=0;j<3;j++)B(0,9.68,5.53+j*3.91,2.21,.31,2.28,0x4e6b71,sash,.32)
 for(let s of duo){
  B(s*3.73,9.52,4.62,.78,.72,11.96,warm,stone)
  B(s*3.73,9.59,15.81,1.26,.94,.77,muted,6)
  B(s*1.93,9.73,.41,.51,.82,3.79,warm)
 }
 B(0,9.71,4.21,4.99,1.36,.41,warm,6)
 at(0,8.19,0,()=>gable(10.56,3.24,16.68,3.38,rust,0xd6c098,0xe2ca99,6))
 at(0,10.41,0,()=>steps(5.7,2.43,.56,4))
}
function zishiHall(){
 const brick=0x99513d,w=26,d=16,white=0xe3e2d6
 cover(0,0,w,d)
 B(0,0,0,w,d,16.56,brick,fired)
 edges(w,d,(l,j)=>{
  lineOf(j%2?3:7,l-1.96,(x,u,k)=>{
   for(let i=0;i<4;i++){
    B(x,.17,i*4.04+1.15,1.91,.32,2.14,0x526472,sash,((i+k*3)%11)/12)
    B(x,.34,i*4.04+1,2.23,.42,.19,white,6)
   }
  })
 })
 hip(w+1.54,d+1.31,17.13,3.26,0x684b40,.48)
 B(0,8.02,0,6.93,2.46,16.61,brick,fired)
 B(0,8.44,0,6.36,2.03,8.71,white,stone)
 B(0,9.64,.39,2.73,.51,3.09,0x5a3628)
 for(let j=1;j<=3;j++)B(0,9.47,1.45+j*4.01,2.91,.32,2.47,0x4c5860,sash,.57)
 wallSign(0,9.72,3.74,'子实堂',2.62,1.17,0x743830,cream,false)
 at(0,6.44,0,()=>gable(7.29,4.96,16.62,3.62,brick,0x5f3d33,0x735046,7))
 at(0,9.91,0,()=>steps(4,1.61,.51,3))
 // Trained vines drape from the parapet, leaving the doorway exposed.
 for(let s of duo)for(let j=0;j<8;j++){
  let x=s*(3.36+j*1.19),len=[12,9,5,8,7,5,8,13][j]
  for(let t=0;t<len;t++){
   let y=(16.36-t*1.02),v=((s*35+j*7+t+88)%20)/25+.065
   B(x+sin(1.8*t+j)*.32,j?8.67:9.77,y,1.73,.77,1.52,0xd3d7ab,1,v)
   if(t%2===0)B(x+s*.5,j?9.09:10.15,y-.21,.63,.38,.89,0xf6f4de,1,v)
  }
 }
}
// 天赐庄本部·莘园食堂（+z为正立面，主入口面向西侧篮球场与文星阁）
function xinYuanHall(){
 const wWall=0xf3f1ea,wLight=0xfaf8f2,wShade=0xe4e1d7
 const gTrim=0x5c6670,gDark=0x454e57,plinthC=0xc9c4ba,stepC=0xbab5aa
 const redRoof=0xb34a39,redDark=0x8d3a2d,redSign=0x8e433d,doorRed=0xb43c36
 const bronze=0x624838,winDark=0x374d5d,winSash=0x486272,doorGl=0x2e4656
 const mull=0x8f989e,deckC=0x979b9c,solarC=[0x2a669e,0x377bb8,0x225484]

 // 八边形像素圆柱（4个交错矩形无共面闪烁）
 function octCol(x,z,y,dia,h,col,kind=stone){
  let side=dia*.4142
  for(let i=0;i<4;i++)B(x,z,y+i*.004,dia,side,h-i*.008,col,kind,0,i*PI/4)
 }

 // 横向长条窗带（含窗台、深色玻璃、铝框竖挺与上亮横挺）
 function stripWin(x,z,y,w,h,bays,col,kind,v0,hasTransom=false){
  B(x,z+.05,y+.02,w,.22,h-.04,col,kind,v0)
  B(x,z+.14,y-.08,w+.22,.28,.12,gTrim,cornice)
  B(x,z+.14,y+h-.04,w+.22,.26,.11,gTrim,cornice)
  for(let i=0;i<=bays;i++){
   let px=x+(i/bays-.5)*w
   B(px,z+.15,y+.04,.11,.14,h-.08,mull,cornice)
  }
  if(hasTransom)B(x,z+.15,y+h*.72,w,.12,.09,mull,cornice)
 }

 // 屋顶蓝板太阳能热水器（支架+三级斜向蓝板+保温水箱）
 function solarRow(x,z,y,span,count){
  let st=span/count
  for(let i=0;i<count;i++){
   let cx=x+(i+.5-count*.5)*st,mw=st*.88
   B(cx,z,y,mw,2.3,.42,0x76808a,cornice)
   for(let k=0;k<3;k++)B(cx,z+.76-.78*k,y+.42+.24*k,mw*.96,.78,.24,solarC[k],roof)
   B(cx,z-1.26,y+.92,mw*.98,.58,.64,wLight,cornice)
  }
 }

 // 地面投影占位（排除树木，不侵入外部道路）
 cover(0,0,44,30)
 cover(0,17.4,18.4,5.2)

 // 基底台基与主入口宽台阶（台阶延伸至 z19.85）
 B(0,-1.3,0,29.0,27.1,.68,plinthC,stone)
 B(-18.2,-1.5,0,7.4,26.0,.66,plinthC,stone)
 B(18.2,-.5,0,7.4,28.4,.66,plinthC,stone)
 for(let s of duo)B(s*11.7,13.5,0,6.0,2.5,.7,plinthC,stone)
 B(0,14.95,0,17.4,5.4,.66,plinthC,stone)
 for(let j=0;j<4;j++){
  let rh=.52-j*.13
  B(0,17.925+j*.55,0,16.4,.55,rh,j%2?stepC:plinthC,stone)
 }
 for(let s of duo)B(s*8.45,18.75,0,.5,2.2,.72,wShade,cornice)

 // 三段式白色主体：中段三层主楼、北侧退台低翼、南侧三层翼
 B(0,-1.3,0.68,28.8,27.0,13.98,wWall,stone)
 B(-18.1,-1.5,0.66,7.4,25.8,11.39,wWall,stone)
 B(18.1,-.5,0.66,7.4,28.2,13.84,wWall,stone)

 // 屋面露台与女儿墙（端接无转角重叠）
 B(0,-1.3,14.44,29.1,27.3,.22,gTrim,cornice)
 B(0,-1.3,14.66,28.08,26.26,.14,deckC,roof)
 B(0,12.02,14.66,28.84,.38,.52,wLight,cornice)
 B(0,-14.62,14.66,28.84,.38,.52,wLight,cornice)
 for(let s of duo)B(s*14.23,-1.3,14.66,.38,26.26,.52,wLight,cornice)

 // 北侧低翼屋面、女儿墙与采光小室
 B(-18.1,-1.5,11.83,7.68,26.08,.22,gTrim,cornice)
 B(-18.1,-1.5,12.05,6.68,25.08,.14,deckC,roof)
 B(-18.1,11.22,12.05,7.4,.36,.48,wLight,cornice)
 B(-18.1,-14.22,12.05,7.4,.36,.48,wLight,cornice)
 B(-21.62,-1.5,12.05,.36,25.08,.48,wLight,cornice)
 B(-18.1,-3.2,12.19,4.2,5.0,1.42,wWall,stone)
 B(-18.1,-3.2,13.61,4.5,5.3,.24,gTrim,roof)
 B(-18.1,-.66,12.48,2.8,.12,.84,ink,screenWall)

 // 南侧翼屋面与标志性砖红色顶檐带
 B(18.1,-.5,14.16,7.72,28.52,.52,redRoof,cornice)
 B(18.1,-.5,14.5,6.68,27.48,.14,deckC,roof)
 B(18.1,13.42,14.68,7.4,.36,.32,wLight,cornice)
 B(18.1,-14.42,14.68,7.4,.36,.32,wLight,cornice)
 B(21.62,-.5,14.68,.36,27.48,.32,wLight,cornice)

 // 北翼与南翼整圈楼层灰线脚（单块包边无转角闪烁）
 B(-18.16,-1.5,4.55,7.56,26.08,.22,gTrim,cornice)
 B(-18.16,-1.5,8.25,7.56,26.08,.22,gTrim,cornice)
 B(18.16,-.5,4.8,7.56,28.48,.24,gTrim,cornice)
 B(18.16,-.5,9.6,7.56,28.48,.24,gTrim,cornice)

 // 向前突出的两座白色小塔楼 + 小红锥顶（顶高 17.94）
 for(let s of duo){
  let tx=s*11.7
  B(tx,12.0,0.7,5.8,5.4,14.35,wLight,stone)
  // 塔楼正面竖向壁柱与水平灰线脚
  for(let k of duo)B(tx+k*2.55,14.74,0.7,.68,.24,14.2,wLight,stone)
  for(let ly of [4.55,9.32,14.52])B(tx,14.76,ly,6.04,.32,.24,gTrim,cornice)
  // 塔楼正面三层深色窗
  stripWin(tx,14.72,1.35,3.2,2.7,2,winDark,curtain,s<0?.58:.72,false)
  stripWin(tx,14.72,5.65,3.4,3.1,2,winDark,curtain,s<0?.46:.64,true)
  stripWin(tx,14.72,10.55,3.4,3.1,2,winDark,curtain,s<0?.66:.42,true)
  // 塔楼外侧竖向窗与檐线
  at(tx+s*2.9,12.0,s*H,()=>{
   B(0,.06,5.8,1.8,.2,7.8,winSash,sash,s<0?.38:.54)
   B(0,.12,9.32,2.0,.22,.22,gTrim,cornice)
   B(0,.12,14.52,5.1,.26,.24,gTrim,cornice)
  })
  // 小红锥顶（挑檐+6级收分红瓦+顶饰）
  B(tx,12.0,14.98,6.24,5.84,.28,redDark,roof)
  for(let i=0;i<6;i++){
   let t=i/6
   B(tx,12.0,15.26+i*.39,5.94-t*4.88,5.54-t*4.54,.39,i%2?0xbd5442:redRoof,pantile,0)
  }
  B(tx,12.0,17.6,1.18,1.12,.2,redDark,roof)
  B(tx,12.0,17.8,.42,.42,.16,0x763026,roof)
 }

 // 北侧塔楼后方白色楼梯间出屋面小箱体
 B(-11.8,5.6,14.66,4.9,4.5,2.22,wWall,stone)
 B(-11.8,7.88,15.2,3.1,.14,1.15,ink,screenWall)
 B(-11.8,5.6,16.88,5.25,4.85,.24,gTrim,roof)

 // 主入口半露天门廊：挑檐白底、灰蓝顶带、通高双圆白柱
 B(0,14.9,9.2,17.48,5.4,.48,wLight,cornice)
 B(0,14.8,9.68,16.8,4.7,.14,deckC,roof)
 B(0,17.56,9.68,17.64,.36,.68,gTrim,cornice)
 for(let s of duo)B(s*8.68,14.79,9.68,.28,5.18,.68,gTrim,cornice)
 // 门廊底面暖色筒灯
 for(let lx of [-4.5,-1.5,1.5,4.5])B(lx,15.6,9.16,.82,.42,.08,0xffe8a8,bulb,.72)

 // 入口两根宽圆白柱（z16.35，双层通高）
 for(let s of duo){
  let cx=s*6.15
  octCol(cx,16.35,0.66,1.44,.24,plinthC,cornice)
  octCol(cx,16.35,0.86,1.26,8.36,wLight,stone)
  octCol(cx,16.35,9.02,1.38,.18,wShade,cornice)
 }

 // 门廊内退侧壁、二层折角侧窗与射灯
 for(let s of duo){
  B(s*6.45,13.65,0.66,.52,2.9,3.68,wLight,stone)
  B(s*6.45,13.65,2.08,.56,2.88,.08,gDark,cornice)
  B(s*6.45,13.65,4.47,.52,2.9,2.06,wLight,stone)
  B(s*6.46,13.65,4.34,.55,2.94,.13,gTrim,cornice)
  B(s*6.46,13.65,6.53,.55,2.94,.13,gTrim,cornice)
  at(s*6.19,13.65,-s*H,()=>{
   B(0,.06,6.68,2.4,.2,2.46,winSash,sash,.45)
   B(0,.14,8.42,2.4,.11,.09,mull,cornice)
   B(0,.14,6.68,.11,.14,2.46,mull,cornice)
  })
  // 门廊投光灯与柱外侧副门窗
  B(s*6.15,15.05,5.15,.44,.34,.12,0x2f353b,cornice)
  B(s*7.72,12.24,0.66,1.76,.22,3.6,winDark,curtain,.48)
  B(s*7.72,12.24,6.72,1.86,.22,2.35,winSash,sash,.42)
  B(s*7.72,12.34,4.34,1.98,.34,.15,gTrim,cornice)
 }
 B(-7.75,12.6,6.95,1.15,.52,.82,0xe8e4d8,condenser)
 B(-7.75,12.6,7.92,1.15,.52,.82,0xe8e4d8,condenser)

 // 门厅中央白墙柱与雨伞存放架
 B(0,12.65,0.66,1.76,1.0,3.68,wLight,stone)
 B(0,13.32,0.66,1.52,.42,1.02,0x7d8489,screenWall)
 B(0,13.34,1.68,1.58,.46,.22,doorRed,cornice)

 // 两组青铜框玻璃大门（各4扇，含上亮、红安全带与门把手）
 for(let s of duo){
  let dx=s*3.35
  B(dx,12.38,0.66,4.66,.34,3.68,doorGl,curtain,.88)
  B(dx,12.56,0.66,4.74,.14,.14,bronze,cornice)
  B(dx,12.56,3.44,4.74,.14,.14,bronze,cornice)
  B(dx,12.56,4.22,4.74,.14,.14,bronze,cornice)
  for(let k=0;k<=4;k++)B(dx+(k/4-.5)*4.62,12.56,0.66,.12,.18,3.7,bronze,cornice)
  B(dx,12.6,2.02,4.52,.04,.11,doorRed,cornice)
  for(let h of duo)B(dx+h*.22,12.67,1.45,.07,.11,.92,0xb8a382,cornice)
 }

 // 门厅白色横额与砖红色六个字「莘园学生食堂」
 B(0,12.88,4.47,12.38,.64,2.06,wLight,stone)
 B(0,12.92,4.34,12.38,.68,.13,gTrim,cornice)
 B(0,12.92,6.53,12.38,.68,.13,gTrim,cornice)
 B(0,13.23,4.62,8.6,.06,.34,wShade,cornice)
 lettering(0,13.27,5.74,'莘园学生食堂',8.8,1.32,redSign,false,false,false)

 // 门廊二层连续六跨铝框横窗
 stripWin(0,12.42,6.68,12.1,2.46,6,winSash,sash,.64,true)

 // 三层正立面：对称深色横长窗 + 白色竖中轴
 stripWin(-4.45,12.22,11.02,7.3,2.34,3,winDark,curtain,.52,false)
 stripWin(4.45,12.22,11.02,7.3,2.34,3,winDark,curtain,.68,false)
 B(0,12.35,10.22,17.4,.36,.22,gTrim,cornice)
 B(0,12.42,10.25,1.46,.62,5.0,wLight,stone)
 B(0,12.74,10.95,.36,.14,3.45,winDark,curtain,.74)
 B(0,12.46,15.25,1.76,.82,.24,gTrim,cornice)

 // 北侧退台翼正立面三层横窗
 stripWin(-18.1,11.42,1.55,5.6,2.15,3,winSash,sash,.35,false)
 stripWin(-18.1,11.42,5.2,5.6,2.15,3,winDark,curtain,.54,false)
 stripWin(-18.1,11.42,8.9,5.6,2.15,3,winDark,curtain,.62,false)

 // 南侧翼正立面三层横窗
 stripWin(18.1,13.62,1.55,5.9,2.35,3,winSash,sash,.44,false)
 stripWin(18.1,13.62,6.15,5.9,2.45,3,winDark,curtain,.71,false)
 stripWin(18.1,13.62,10.85,5.9,2.35,3,winDark,curtain,.56,false)

 // 南侧立面（+x 面向浴室）
 at(21.8,-.5,H,()=>{
  for(let f=0;f<3;f++){
   let wy=[1.6,6.2,10.85][f]
   for(let i=0;i<4;i++){
    if(f===0&&i===1)continue
    let sx=(i-1.5)*6.4
    stripWin(sx,.02,wy,4.8,2.3,2,f?winDark:winSash,f?curtain:sash,((i*3+f*2+2)%8)/10+.15,false)
   }
  }
  B(-3.2,.04,0.66,2.8,.22,3.1,doorGl,curtain,.65)
  B(-3.2,.68,3.88,4.0,1.4,.28,wLight,cornice)
 })

 // 北侧立面（-x 面向本研南宿舍）
 at(-21.8,-1.5,-H,()=>{
  for(let f=0;f<3;f++){
   let wy=[1.55,5.2,8.9][f]
   for(let i=0;i<3;i++){
    if(f===0&&i===0)continue
    let sx=(i-1)*7.6
    stripWin(sx,.02,wy,5.4,2.1,2,f?winDark:winSash,f?curtain:sash,((i*4+f*3+1)%7)/10+.2,false)
   }
  }
  B(-7.6,.04,1.3,3.2,.2,2.3,ink,screenWall)
  B(0,.32,5.3,1.2,.56,.84,0xe8e4d8,condenser)
  B(0,.32,8.95,1.2,.56,.84,0xe8e4d8,condenser)
 })

 // 中段高于北侧翼的北向高侧窗
 at(-14.4,-1.5,-H,()=>{
  stripWin(0,.02,12.55,14.0,1.35,4,winSash,sash,.48,false)
 })

 // 背面东立面（-z 面向护城河）
 at(0,-14.8,PI,()=>{
  B(0,.04,4.72,28.8,.28,.24,gTrim,cornice)
  B(0,.04,9.52,28.8,.28,.24,gTrim,cornice)
  for(let f=1;f<=2;f++){
   let wy=f===1?6.15:10.85
   for(let s of duo){
    stripWin(s*7.2,.02,wy,10.6,2.4,4,winDark,curtain,f===1?(s>0?.66:.48):(s>0?.42:.74),false)
   }
  }
  // 背面中轴楼梯间竖窗与后勤门
  B(0,.08,5.6,2.2,.26,8.2,wLight,stone)
  B(0,.18,6.2,1.2,.18,6.8,winSash,sash,.58)
  for(let s of duo){
   stripWin(s*9.2,.02,2.25,5.6,1.65,2,winSash,sash,.36,false)
   B(s*4.2,.04,1.65,2.6,.18,1.95,ink,screenWall)
  }
  B(0,.04,0.68,2.6,.22,3.15,doorGl,curtain,.52)
  B(0,.78,3.92,3.8,1.6,.28,gTrim,cornice)
 })
 // 南翼与北翼背面窗户
 at(18.1,-14.6,PI,()=>{
  for(let f=0;f<3;f++)stripWin(0,.02,[1.6,6.15,10.85][f],5.2,2.25,2,f?winDark:winSash,f?curtain:sash,.32+f*.18,false)
 })
 at(-18.1,-14.4,PI,()=>{
  for(let f=0;f<3;f++)stripWin(0,.02,[1.55,5.2,8.9][f],5.0,2.05,2,f?winDark:winSash,f?curtain:sash,.28+f*.16,false)
 })

 // 屋面露台两排蓝色太阳能热水器与后勤排烟机房
 solarRow(0,6.1,14.8,15.6,5)
 solarRow(0,-2.1,14.8,12.4,4)
 B(10.2,-9.2,14.8,4.6,3.8,1.85,wShade,stone)
 B(10.2,-7.26,15.1,3.2,.14,1.05,ink,screenWall)
 B(10.2,-9.2,16.65,4.95,4.15,.22,gTrim,roof)
 B(6.8,-9.2,14.8,1.6,1.6,2.15,0xb8bdbd,cornice)
}
// 本部逸夫楼：w35 d48 回字型四层橘色教学楼（东侧正立面按 el_87.jpg），含左偏入口与架空长玻璃廊、
// 窄竖向天井窗楼梯塔、4层右侧白弧檐、深处加高五层附楼，以及门前靠右中灰银两片金属三角雕塑与台阶基座
function yiFuHall(){
 // 材质与配色：暖橘陶墙身、深浅阴影面、白弧檐、浅铝窗框、蓝灰玻璃与拉丝中灰银雕塑
 const wallMain=0xc78d67,wallWarm=0xd19872,wallShade=0xb27955,wallDeep=0x8d5e43
 const plinthCol=0x9e826e,soffitDark=0x594235,roofDeck=0x565558,copingCol=0xd9aa84
 const archWhite=0xf3f0e6,aluWhite=0xe5e9eb,glassBlue=0x396280,glassDeep=0x2a4b63
 const signInk=0x3e2618,stepA=0xc8c4bc,stepB=0xd2cec6,stepC=0xdad6ce,plinthRed=0x9a5a4b

 // 地面树障覆盖：四翼主体各带阴影、内天井设 m0 防树穿插且不压暗庭院、雕塑基座单独覆盖；
 // 正门前左半边径路与 x0 正中路完全留空
 cover(0,19.3,35.2,9.6)
 cover(0,-19.1,35.2,9.8)
 cover(-13.0,0.2,9.2,28.8)
 cover(13.0,0.2,9.2,28.8)
 cover(0,0.2,17.0,28.8,0,0)
 cover(6.0,30.0,8.2,7.8,0,.72)

 // 局部辅助：在本地 +z 向外墙面绘制带白窗台的窗洞（2盒）
 function win(x,z,y,w,h,v,kind=sash,col=glassBlue){
  B(x,z+.06,y,w,.16,h,col,kind,v)
  B(x,z+.14,y-.10,w+.16,.24,.12,aluWhite,cornice)
 }

 // 局部辅助：4层右侧标志性白弧檐窗（窗口 + 暗影退凹 + 3级台阶白弧檐，6盒）
 function archedWin(x,z,y,w,h,v){
  B(x,z+.05,y,w,.16,h,glassBlue,sash,v)
  B(x,z+.13,y-.10,w+.14,.22,.12,aluWhite,cornice)
  B(x,z+.09,y+h-.04,w+.02,.22,.10,soffitDark)
  B(x,z+.19,y+h+.06,w+.06,.42,.20,archWhite,cornice)
  B(x,z+.18,y+h+.26,w*.83,.39,.18,archWhite,cornice)
  B(x,z+.16,y+h+.44,w*.56,.34,.16,archWhite,cornice)
 }

 // 1. 主体结构与屋面（回字型 w35, d48）
 // 1.1 东侧前翼后段连续背墙 (x-17.5..+17.5, z+14.6..+21.2, 四层檐口 16.55)
 B(0,17.9,0,35.0,6.6,.45,plinthCol,cornice)
 B(0,17.9,.45,35.0,6.6,16.10,wallMain,stone)
 B(0,17.9,16.55,34.4,6.2,.16,roofDeck,roof)

 // 1.2 东立面左端通高大角柱 (x-17.5..-16.05, z+21.2..+24.0)
 B(-16.775,22.6,0,1.45,2.8,.45,plinthCol,cornice)
 B(-16.775,22.6,.45,1.45,2.8,16.10,wallMain,stone)
 B(-16.775,22.6,16.55,1.50,2.86,.48,copingCol,cornice)

 // 1.3 左侧4层架空跨越体块 (x-16.05..-6.85, z+21.2..+24.0, y12.55..16.55)
 B(-11.45,22.6,12.55,9.20,2.8,4.00,wallMain,stone)
 B(-13.80,22.6,12.40,4.50,2.76,.15,soffitDark)
 B(-11.45,22.5,16.55,9.00,2.4,.16,roofDeck,roof)
 B(-11.45,23.80,16.55,9.24,.44,.48,copingCol,cornice)

 // 1.4 左侧3层悬挑长玻璃廊体块 (x-11.55..-6.85, z+21.2..+24.15, y8.40..12.55)
 B(-9.20,22.675,8.40,4.70,2.95,2.05,wallWarm,stone)
 B(-9.20,22.675,8.32,4.72,2.97,.08,wallDeep)
 B(-9.20,22.575,10.45,4.70,2.75,2.10,0x304554)
 // 玻璃廊正面与面向架空一侧的转角玻璃带、亮铝立挺
 B(-9.20,24.03,10.55,4.52,.20,1.88,glassBlue,curtain,.58)
 B(-9.20,24.14,10.45,4.74,.16,.12,aluWhite,cornice)
 B(-9.20,24.14,12.43,4.74,.16,.12,aluWhite,cornice)
 for(let mx of [-11.48,-9.96,-8.44,-6.92])B(mx,24.14,10.45,.12,.18,2.08,aluWhite)
 B(-11.56,22.72,10.55,.16,2.54,1.88,glassDeep,curtain,.44)
 B(-11.58,22.72,10.45,.14,2.68,.12,aluWhite,cornice)
 B(-11.58,22.72,12.43,.14,2.68,.12,aluWhite,cornice)

 // 1.5 左偏主入口1-2层退凹墙 (x-16.05..-11.55, z+21.2..+22.0, 留出2米架空门廊)
 B(-13.80,21.6,0,4.50,.80,8.40,wallShade,stone)
 // 门廊内低调石材门槛（不越出 z24，保持前坪径路留空）
 B(-13.80,23.0,0,4.50,2.00,.14,stepB,stone)
 // 1层玻璃门廊与亮铝格栅
 B(-13.80,22.02,.14,3.96,.18,2.96,glassDeep,curtain,.82)
 B(-13.80,22.12,2.36,4.04,.14,.12,aluWhite)
 B(-13.80,22.12,3.04,4.04,.16,.12,aluWhite,cornice)
 for(let dx of [-15.76,-14.78,-13.80,-12.82,-11.84])B(dx,22.12,.14,.11,.14,2.96,aluWhite)
 for(let hx of [-13.94,-13.66])B(hx,22.22,1.15,.05,.10,.46,0xdad6cc)
 // 入口上方「逸夫教学楼」深铜楷书字牌（贴实于暖橘门楣）
 lettering(-13.80,22.05,3.86,'逸夫教学楼',3.85,.70,signInk,false,false,true)
 // 入口上方2层长窗带与3层架空深处退凹窗
 B(-13.80,22.05,5.15,4.10,.18,2.15,glassBlue,sash,.46)
 B(-13.80,22.14,5.05,4.22,.22,.12,aluWhite,cornice)
 B(-13.80,22.14,7.30,4.22,.20,.12,aluWhite,cornice)
 for(let mx of [-15.10,-13.80,-12.50])B(mx,22.14,5.15,.11,.14,2.15,aluWhite)
 B(-13.80,21.26,9.45,4.10,.18,2.20,glassDeep,curtain,.35)
 B(-13.80,21.34,9.35,4.22,.20,.12,aluWhite,cornice)
 B(-13.80,22.55,12.34,1.20,.42,.06,0xfff2cf,bulb,.82)

 // 1.6 悬挑廊下方1-2层收进墙身 (x-11.55..-6.85, z+21.2..+22.8)
 B(-9.20,22.0,0,4.70,1.60,.45,plinthCol,cornice)
 B(-9.20,22.0,.45,4.70,1.60,7.95,wallShade,stone)
 // 左侧4层大横窗与白眉 + 右偏单列窗（对齐1F/2F/4F）
 B(-13.45,24.04,13.42,4.55,.18,1.88,glassBlue,sash,.38)
 B(-13.45,24.13,13.32,4.68,.24,.12,aluWhite,cornice)
 B(-13.45,24.16,15.32,4.68,.32,.20,archWhite,cornice)
 for(let mx of [-14.85,-12.05])B(mx,24.13,13.42,.11,.14,1.88,aluWhite)
 win(-8.10,22.80,1.28,1.35,1.86,.28)
 win(-8.10,22.80,5.28,1.35,1.86,.42)
 win(-8.10,24.00,13.42,1.35,1.88,.34)

 // 1.7 退凹单列窗过渡缝 (x-6.85..-4.95, z+21.2..+23.2)
 B(-5.90,22.2,0,1.90,2.00,.45,plinthCol,cornice)
 B(-5.90,22.2,.45,1.90,2.00,16.05,wallShade,stone)
 B(-5.90,22.2,16.50,1.90,2.00,.42,copingCol,cornice)
 for(let j=0;j<4;j++)win(-5.90,23.20,1.28+j*4.05,1.18,1.82,.20+j*.14)

 // 1.8 出挑加高楼梯塔与窄竖向天井窗 (x-4.95..-1.55, z+21.2..+24.55, 顶高20.0)
 B(-3.25,22.875,0,3.40,3.35,.45,plinthCol,cornice)
 B(-4.285,22.875,.45,1.33,3.35,19.20,wallMain,stone)
 B(-2.215,22.875,.45,1.33,3.35,19.20,wallMain,stone)
 B(-3.25,22.875,.45,.74,3.35,.90,wallMain,stone)
 B(-3.25,22.875,15.85,.74,3.35,3.80,wallMain,stone)
 B(-3.25,22.65,1.35,.74,2.90,14.50,0x2b3e4c)
 // 窄竖向通高天井窗（深槽退凹4段玻璃 + 白框立挺 + 层间横挺）
 for(let j=0;j<4;j++)B(-3.25,24.18,1.38+j*3.62,.70,.16,3.56,glassBlue,curtain,.32+j*.16)
 for(let s of duo)B(-3.25+s*.36,24.30,1.35,.09,.28,14.52,aluWhite)
 for(let ty of [1.35,4.96,8.58,12.20,15.82])B(-3.25,24.32,ty,.80,.30,.14,aluWhite,cornice)
 // 楼梯塔屋顶、女儿墙压顶与细避雷天线
 B(-3.25,22.875,19.65,2.96,2.90,.16,roofDeck,roof)
 B(-3.25,24.36,19.65,3.46,.42,.38,copingCol,cornice)
 B(-3.25,21.38,19.65,3.46,.42,.38,copingCol,cornice)
 for(let s of duo)B(-3.25+s*1.52,22.875,19.65,.38,2.60,.38,copingCol,cornice)
 B(-3.25,22.4,19.80,.10,.10,2.45,0x8e969e)
 B(-3.25,22.4,21.55,.95,.08,.08,0x8e969e)

 // 1.9 中右侧四层教室主翼 (x-1.55..+17.5, 主墙面 z23.85)
 B(7.975,22.525,3.85,19.05,2.65,12.70,wallMain,stone)
 B(7.975,22.45,16.55,18.70,2.20,.16,roofDeck,roof)
 B(7.975,23.68,16.55,19.12,.42,.48,copingCol,cornice)
 // 1层分区：左侧双窄窗下平齐、中间3跨底层微退凹形成阴影、最右2跨1-2层略前凸
 B(.475,22.525,0,4.05,2.65,.45,plinthCol,cornice)
 B(.475,22.525,.45,4.05,2.65,3.40,wallMain,stone)
 B(7.00,22.10,0,9.00,1.80,.45,plinthCol,cornice)
 B(7.00,22.10,.45,9.00,1.80,3.40,wallShade,stone)
 B(7.00,23.42,3.77,9.00,.86,.08,soffitDark)
 // 最右侧2跨 1-2 层微前凸体块 (x+11.5..+17.5, z+21.2..+24.45, y0..8.45)
 B(14.50,22.825,0,6.00,3.25,.45,plinthCol,cornice)
 B(14.50,22.825,.45,6.00,3.25,7.95,wallWarm,stone)
 B(14.50,24.18,8.40,6.08,.68,.16,copingCol,cornice)

 // 楼梯塔右侧两列单窗 (x-0.50, +1.50, 1F..4F)
 for(let cx of [-.50,1.50]){
  for(let j=0;j<4;j++)win(cx,23.85,1.28+j*4.05,1.24,1.82,.22+((j+1)%3)*.18)
 }

 // 右侧五跨宽教室窗带：4层配标志性白弧檐，1-3层对齐横窗与立挺壁柱
 const bayXs=[4.00,7.00,10.00,13.00,16.00]
 for(let i=0;i<5;i++){
  let bx=bayXs[i],proj=i>=3
  archedWin(bx,23.85,13.42,2.42,1.80,.28+(i%3)*.18)
  win(bx,23.85,9.35,2.42,1.85,.34+((i+1)%3)*.16)
  win(bx,proj?24.45:23.85,5.30,2.42,1.85,.24+(i%4)*.16)
  win(bx,proj?24.45:23.00,1.25,2.34,1.82,.30+((i+2)%3)*.15,proj?sash:curtain,proj?glassBlue:glassDeep)
 }
 // 5跨之间的微凸竖向壁柱与层间线条
 for(let px of [2.50,5.50,8.50,11.50,14.50,17.32])B(px,23.94,8.45,.34,.22,8.10,wallWarm,stone)
 B(7.975,23.93,12.50,19.05,.20,.20,wallShade,cornice)
 B(7.00,23.93,8.45,9.10,.20,.20,wallShade,cornice)

 // 2. 南北两翼（深9m）与西侧加高附楼（五层）
 // 2.1 南翼 (-x) 与 北翼 (+x): x±13.0, z-14.2..+14.6 (长28.8, 深9.0, 四层高16.55)
 for(let s of duo){
  B(s*13.0,.20,0,9.0,28.8,.45,plinthCol,cornice)
  B(s*13.0,.20,.45,9.0,28.8,16.10,wallMain,stone)
  B(s*13.0,.20,16.55,8.2,28.4,.16,roofDeck,roof)
  B(s*17.30,.20,16.55,.42,28.8,.48,copingCol,cornice)
  B(s*8.70,.20,16.55,.42,28.8,.48,copingCol,cornice)
 }

 // 2.2 深处西侧附楼 (-z): x-17.5..+17.5, z-24.0..-14.2 (深9.8, 五层高19.45)
 B(0,-19.1,0,35.0,9.8,.45,plinthCol,cornice)
 B(0,-19.1,.45,35.0,9.8,18.90,wallMain,stone)
 B(0,-19.1,19.35,34.2,9.0,.18,roofDeck,roof)
 B(0,-23.79,19.35,35.1,.44,.52,copingCol,cornice)
 B(0,-14.41,19.35,35.1,.44,.52,copingCol,cornice)
 for(let s of duo)B(s*17.29,-19.1,19.35,.44,9.0,.52,copingCol,cornice)
 // 西侧附楼屋顶机房与南北翼低矮屋面采光/设备间
 B(-8.5,-19.1,19.53,6.8,4.6,2.15,wallShade,stone)
 B(-8.5,-16.78,19.95,4.2,.14,1.25,ink,screenWall)
 B(-8.5,-19.1,21.68,7.1,4.9,.22,copingCol,roof)
 B(10.5,-19.1,19.53,5.2,3.6,1.35,0xb8b2a8,screenWall)
 B(10.5,-19.1,20.88,5.4,3.8,.16,roofDeck,roof)
 for(let s of duo){
  B(s*13.0,-2.0,16.71,3.2,5.6,.72,0xa8aeb4,cornice)
  B(s*13.0,-2.0,17.43,2.7,4.8,.14,glassBlue,curtain,.22)
 }
 B(7.2,18.0,16.71,4.6,2.8,.82,0xb4b8bc,screenWall)
 B(7.2,18.0,17.53,4.8,3.0,.14,roofDeck,roof)

 // 3. 东西北外立面与回字内天井立面
 // 3.1 南侧 (-x) 与 北侧 (+x) 外立面（含四层侧翼与深处五层附楼台阶过渡）
 for(let s of duo){
  at(s*17.5,0,s*H,()=>{
   // 沿本地 x: s>0 时 x-24 对应前侧(东), x+24 对应后侧(西); s<0 反之
   let eastSign=-s,westSign=s
   for(let row=0;row<3;row++)for(let n of [-3,-2,-1,1,2,3]){
    let px=n*3.75+(n<0?.65:-.65),y=3.34+row*4.02
    B(px,.42,y,1.19,.54,.77,0xe8e3cf,condenser)
    B(px,.41,y-.087,1.29,.62,.108,0x988d7f,6)
   }
   B(westSign*3,.39,.19,.136,.19,16.64,0x6d5e54)
   for(let off of [7.65,10.22]){
    at(s*off,-4.67,0,()=>{
     B(0,0,16.71,2.24,2.41,.37,0x685c52,6)
     for(let k=0;k<4;k++)B(0,0,17.1+k*.47,1.67,1.17,.442,0xe0dfd6,6,0,.07)
     B(0,0,19.02,1.92,1.34,.175,0xf2f3ed,5)
    })
   }
   // 前翼山墙段（4层）+ 中翼长窗带（4层）+ 西附楼端头（5层）
   for(let j=0;j<4;j++){
    let y=1.30+j*4.02
    B(eastSign*19.2,.08,y,6.2,.18,1.95,glassBlue,sash,.26+(j%3)*.18)
    B(0,.08,y,24.4,.18,1.95,glassBlue,sash,.22+((j+1)%3)*.18)
    B(westSign*19.1,.08,y,6.6,.18,1.95,glassBlue,sash,.30+(j%2)*.22)
    B(0,.15,y-.12,46.4,.22,.16,copingCol,cornice)
   }
   // 西附楼第5层端窗与檐口线
   B(westSign*19.1,.08,17.00,6.6,.18,1.65,glassBlue,sash,.36)
   B(westSign*19.1,.15,16.88,8.8,.22,.16,copingCol,cornice)
   // 竖向结构壁柱
   for(let px of [-14.2,-6.8,0,6.8,14.2])B(px,.14,.45,.68,.26,px*westSign>13?18.90:16.10,wallWarm,stone)
   // 侧翼次入口玻璃门与小雨棚
   B(0,.08,.12,3.2,.20,3.10,glassDeep,curtain,.62)
   B(0,.82,3.28,4.4,1.60,.26,copingCol,cornice)
   B(0,.82,3.54,4.48,1.66,.08,archWhite,roof)
  })
 }

 // 3.2 西侧附楼背面外立面 (-z, 宽35, 五层高19.35)
 at(0,-24.0,PI,()=>{
  // 背面居中楼梯间竖窗带（呼应东侧天井窗）
  B(0,.18,.45,3.8,.36,18.90,wallWarm,stone)
  B(0,.34,1.60,1.25,.18,16.40,glassBlue,curtain,.48)
  for(let j=0;j<5;j++)B(0,.42,1.60+j*3.65,1.45,.18,.14,aluWhite)
  // 左右五层连续教室窗带与层间腰线
  for(let j=0;j<5;j++){
   let y=1.30+j*3.68
   for(let s of duo)B(s*9.8,.08,y,12.6,.18,1.88,glassBlue,sash,.22+((j+(s>0?1:0))%3)*.18)
   B(0,.15,y-.12,34.4,.22,.16,copingCol,cornice)
  }
  for(let px of [-16.6,-10.2,-3.6,3.6,10.2,16.6])B(px,.14,.45,.64,.26,18.90,wallWarm,stone)
  // 西侧次入口小雨棚
  B(0,.34,.12,2.8,.20,3.05,glassDeep,curtain,.66)
  B(0,1.05,3.22,4.2,1.50,.24,copingCol,cornice)
 })

 // 3.3 回字型内天井：庭院铺装绿化 + 四周内廊窗带 (x-8.5..+8.5, z-14.2..+14.6)
 B(0,.20,0,17.0,28.8,.10,0xd6cbb6,stone)
 for(let sx of duo)for(let sz of duo){
  B(sx*4.4,.20+sz*7.2,.10,6.2,10.8,.12,0x7da458)
  B(sx*4.4,.20+sz*7.2,.10,6.5,11.1,.16,0xbdb5a5,cornice)
 }
 // 天井中央小花坛
 B(0,.20,.10,3.4,3.4,.34,0xc2b8a6,cornice)
 B(0,.20,.36,2.8,2.8,.16,0x769f52)
 // 东翼内立面 (z+14.6, 朝 -z)
 at(0,14.6,PI,()=>{
  for(let j=0;j<4;j++){
   let y=1.25+j*4.02
   B(0,.08,y,15.6,.18,2.00,glassBlue,sash,.24+(j%3)*.18)
   B(0,.16,y-.14,16.8,.28,.18,copingCol,cornice)
  }
  for(let px of [-5.4,0,5.4])B(px,.16,.45,.56,.28,16.10,wallShade,stone)
 })
 // 西翼内立面 (z-14.2, 朝 +z, 五层)
 at(0,-14.2,0,()=>{
  for(let j=0;j<5;j++){
   let y=1.25+j*3.68
   B(0,.08,y,15.6,.18,1.90,glassBlue,sash,.28+((j+1)%3)*.16)
   B(0,.16,y-.14,16.8,.28,.18,copingCol,cornice)
  }
  for(let px of [-5.4,0,5.4])B(px,.16,.45,.56,.28,18.90,wallShade,stone)
 })
 // 南翼与北翼内立面 (x±8.5, 朝向天井中央)
 for(let s of duo){
  at(s*8.5,.20,-s*H,()=>{
   for(let j=0;j<4;j++){
    let y=1.25+j*4.02
    B(0,.08,y,27.0,.18,2.00,glassBlue,sash,.20+((j+1)%3)*.18)
    B(0,.16,y-.14,28.4,.28,.18,copingCol,cornice)
   }
   for(let px of [-10.4,-5.2,0,5.2,10.4])B(px,.16,.45,.56,.28,16.10,wallShade,stone)
  })
 }

 // 4. 门前靠右金属三角雕塑与台阶基座 (x6, z30)
 B(6.0,30.0,0,8.0,7.6,.22,stepA,stone)
 B(6.0,30.0,.22,7.1,6.7,.22,stepB,stone)
 B(6.0,30.0,.44,6.2,5.8,.24,stepC,stone)
 // 中央低矮圆形红褐花岗岩圆座 (y0.68..0.94)
 disc(6.0,30.0,.68,1.82,.26,plinthRed,stone,6)

 // 两片折面中灰银金属三角翼（总高 6.84m，下部呈倒 V 三角拱空，上部留细窄竖缝）
 const scBase=.94,scH=5.90,scN=11,dzH=scH/scN
 for(let i=0;i<scN;i++){
  let t=(i+.5)/scN,yi=scBase+i*dzH
  // 外轮廓：脚部微收、腰部最宽、向上收束为双尖锐三角
  let xOut=t<.28?1.34+1.28*t:1.70-(t-.28)/.72*1.28
  // 内缝轮廓：下半倒 V 开口、上半保持 0.20m 利落竖缝
  let xIn=t<.52?.86-(t/.52)*.75:.10
  let bw=xOut-xIn,bx=(xOut+xIn)*.5
  let zOff=.24*(1-.35*t)
  let cFront=tint(0xb9bfc5,.93+.12*sin(t*PI))
  let cBack=tint(0x8a9198,.92+.10*t)
  for(let s of duo){
   B(6.0+s*bx,30.0+zOff,yi,bw,.24,dzH+.008,cFront,cornice,0,s*.22)
   B(6.0+s*bx*.95,30.0-zOff,yi,bw*.92,.24,dzH+.008,cBack,cornice,0,-s*.22)
  }
 }
 // 雕塑后侧内收暗影支撑翼（增强下部倒 V 拱洞内的立体折面感）
 for(let i=0;i<4;i++){
  let t=(i+.5)/4,yi=scBase+i*.72
  for(let s of duo)B(6.0+s*(.62-t*.42),29.42,yi,.32,.24,.72+.008,0x6e757c,cornice,0,-s*.18)
 }
}
// 东区敬文图书馆：四层白色退台围合式院落（54x46天井）、米黄压顶腰带、屋顶矩形中空构架、西侧四层挑出深柱廊、南面深柱廊与宽台阶落地玻璃入口
function eastReadingHall(){
 const wWall=0xf1eee6,wShade=0xe4dfd3,wBright=0xf7f5ee
 const beige=0xd6b78e,beigeCap=0xe2c7a0,plinth=0xb8b3a8
 const stepA=0xcac6bc,stepB=0xbeb8ad,roofDeck=0x8d9296
 const glassDeep=0x36505b,glassBand=0x44626e,glassWin=0x3f5b67
 const alu=0xc8cfd2,colBack=0x26343c

 function litVal(i,j,s){
  return ((i*5+j*7+s*3)%11)/11*.78+.12
 }
 // 局部辅助：沿X向排布一排窗扇（sash/curtain）
 function winRowX(cx,z,y,n,span,w,h,col,kind,seed){
  let st=span/n
  for(let i=0;i<n;i++){
   let wx=cx+(i+.5-n*.5)*st
   B(wx,z,y,w,.22,h,col,kind,litVal(i,seed,2))
  }
 }
 // 局部辅助：四边女儿墙米黄压顶带 + 顶部可积雪压顶
 function beigeParapet(cx,cz,w,d,y,hBand,hCap){
  let t=.44
  B(cx,cz+d*.5-t*.5,y,w,t,hBand,beige,cornice)
  B(cx,cz-d*.5+t*.5,y,w,t,hBand,beige,cornice)
  B(cx-w*.5+t*.5,cz,y,t,d-t*2,hBand,beige,cornice)
  B(cx+w*.5-t*.5,cz,y,t,d-t*2,hBand,beige,cornice)
  let cT=t+.12
  B(cx,cz+d*.5-t*.5,y+hBand,w+.12,cT,hCap,beigeCap,roof)
  B(cx,cz-d*.5+t*.5,y+hBand,w+.12,cT,hCap,beigeCap,roof)
  B(cx-w*.5+t*.5,cz,y+hBand,cT,d-t*2-.08,hCap,beigeCap,roof)
  B(cx+w*.5-t*.5,cz,y+hBand,cT,d-t*2-.08,hCap,beigeCap,roof)
 }

 // 地面树障覆盖：主54x46回字形主体 + 前宽台阶（最远 z31）
 cover(0,0,54.4,46.4)
 cover(0,27.0,22.8,8.0)

 // 1. 中央天井铺装与绿地花坛（x±14, z±10 维持原天井尺度）
 B(0,0,0,28.0,20.0,.14,0xd6d1c4,stone)
 B(0,0,.14,17.2,10.2,.24,0x7ca258,0)
 B(0,5.25,.14,17.8,.42,.34,0xc5bfb2,cornice)
 B(0,-5.25,.14,17.8,.42,.34,0xc5bfb2,cornice)
 B(-8.75,0,.14,.42,10.1,.34,0xc5bfb2,cornice)
 B(8.75,0,.14,.42,10.1,.34,0xc5bfb2,cornice)
 B(0,0,.38,16.8,1.8,.08,0xdcd7ca,stone)
 B(0,0,.38,2.0,9.8,.08,0xdcd7ca,stone)
 for(let s of duo)B(s*4.5,0,.38,5.6,6.8,.42,0x648d49,0)

 // 2. 南翼西角体块（x-27..-11, z10..23, 略高至18.22, 右侧下层退凹深柱廊）
 B(-19.0,16.5,0,16.2,13.1,.60,plinth,cornice)
 B(-21.2,16.5,.60,11.6,13.0,7.90,wWall,stone)
 B(-13.2,15.0,.60,4.4,10.0,7.90,wShade,stone)
 // 内侧两层退凹柱廊与转角立柱
 B(-11.35,22.58,.60,.70,.84,7.90,wBright,stone)
 B(-13.4,21.40,4.36,4.0,2.72,.36,wBright,cornice)
 B(-13.4,22.68,4.52,3.8,.20,.64,beige,cornice)
 B(-13.2,20.08,5.15,3.5,.22,2.70,glassDeep,curtain,.36)
 B(-13.2,20.08,.85,3.5,.22,3.15,glassDeep,curtain,.64)
 // 三四层完整体量与米黄压顶
 B(-19.0,16.5,8.50,16.0,13.0,8.70,wWall,stone)
 B(-19.0,16.5,17.10,15.0,12.0,.18,roofDeck,roof)
 beigeParapet(-19.0,16.5,16.0,13.0,17.20,.86,.16)
 // 西角正面窗格（3F/4F六列方窗、2F左三窗、1F连续落地窗与浅米黄腰线）
 winRowX(-19.0,23.06,13.45,6,14.4,1.42,2.38,glassWin,sash,4)
 winRowX(-19.0,23.06,9.55,6,14.4,1.42,2.38,glassWin,sash,3)
 winRowX(-22.6,23.06,5.65,3,7.2,1.42,2.28,glassWin,sash,2)
 B(-21.2,23.06,.88,9.8,.24,2.85,glassDeep,curtain,.52)
 for(let px of [-24.4,-21.2,-18.0])B(px,23.16,.60,.36,.24,3.45,wBright,stone)
 B(-19.0,23.10,8.32,15.8,.28,.22,beige,cornice)
 B(-19.0,23.10,12.35,15.8,.26,.22,wBright,cornice)
 B(-21.2,23.10,4.32,11.4,.28,.22,wBright,cornice)

 // 3. 南翼中央退台主入口与双层深柱廊（x-11..+11, z10..22.4, 顶17.28）
 B(0,14.8,0,22.0,9.6,.60,plinth,cornice)
 B(0,14.8,.60,22.0,9.6,7.90,wShade,stone)
 B(0,15.9,8.50,22.0,11.8,7.90,wWall,stone)
 B(0,15.9,16.30,21.0,10.8,.18,roofDeck,roof)
 // 中央前后米黄女儿墙与压顶
 B(0,21.58,16.40,22.0,.44,.72,beige,cornice)
 B(0,21.58,17.12,22.1,.56,.16,beigeCap,roof)
 B(0,10.22,16.40,22.0,.44,.72,beige,cornice)
 B(0,10.22,17.12,22.1,.56,.16,beigeCap,roof)
 // 深柱廊挑梁、六根白方柱与两侧二层挑廊
 B(0,22.10,8.12,22.0,.96,.68,wBright,cornice)
 for(let px of [-10.5,-6.5,-2.5,2.5,6.5,10.5])B(px,22.12,.60,.68,.88,7.52,wBright,stone)
 for(let s of duo){
  B(s*8.5,20.90,4.38,3.6,2.50,.34,wBright,cornice)
  B(s*8.5,22.06,4.55,3.5,.20,.64,beige,cornice)
  B(s*8.5,19.68,5.15,3.4,.22,2.75,glassDeep,curtain,s>0?.42:.58)
  B(s*8.5,19.68,.85,3.4,.22,3.20,glassDeep,curtain,.48)
 }
 // 柱廊顶底嵌入式暖白筒灯
 for(let lx of [-4.5,-1.5,1.5,4.5])B(lx,21.10,8.42,.42,.42,.06,0xfff2cf,bulb,.85)
 // 中央3F/4F通长带状幕墙、竖柱肋与层间白线条
 for(let j=0;j<2;j++){
  let y=j?13.15:9.25
  for(let k=0;k<5;k++){
   let bx=[-8.5,-4.5,0,4.5,8.5][k],bw=k===2?4.2:3.3
   B(bx,21.86,y,bw,.24,2.62,glassBand,curtain,litVal(k,j+2,5))
  }
 }
 for(let px of [-10.5,-6.5,-2.5,2.5,6.5,10.5])B(px,22.00,8.50,.56,.44,7.90,wBright,stone)
 for(let ly of [8.55,12.22,16.02])B(0,22.04,ly,22.0,.42,.26,wBright,cornice)
 B(0,22.02,16.28,21.8,.30,.14,beige,cornice)
 for(let ax of [-5.8,3.2])B(ax,22.10,12.48,.96,.42,.62,0xeee9dc,condenser)

 // 落地玻璃主入口门厅（抬高至 y2.66）与宽台阶（最远 z30.8 < 31）
 B(0,21.40,0,13.6,4.0,2.50,plinth,stone)
 B(0,21.40,2.50,18.4,4.4,.16,stepA,stone)
 B(0,19.58,2.66,12.2,.20,5.60,colBack,0)
 B(0,19.72,2.66,12.0,.24,5.55,glassDeep,curtain,.78)
 for(let i=0;i<=6;i++)B(-6.0+i*2.0,19.86,2.66,.14,.22,5.55,alu,0)
 B(0,19.86,5.68,12.1,.24,.18,alu,0)
 B(0,19.86,7.98,12.1,.24,.18,alu,0)
 for(let hx of [-.55,.55])B(hx,19.98,3.72,.08,.12,.72,0xe6d6b0,cornice)
 // 九级宽阔石阶（含中段平台节奏，最远延伸至 z30.80）
 B(0,27.20,0,21.6,7.4,.10,stepA,stone)
 for(let j=0;j<9;j++){
  let sh=2.66*(1-j/9),sz=23.60+(j+.5)*.80
  let sw=j>=5?18.6:18.0
  B(0,sz,0,sw,.82,sh,j%2?stepB:stepA,stone)
 }
 // 两侧梯级挡墙与中段扶手
 for(let s of duo){
  B(s*9.36,24.80,0,.64,2.4,2.85,wShade,cornice)
  B(s*9.36,27.20,0,.64,2.4,1.95,wShade,cornice)
  B(s*9.36,29.55,0,.64,2.3,1.05,wShade,cornice)
  B(s*3.10,25.20,2.15,.16,2.8,.85,0x8c8a84,0)
  B(s*3.10,28.60,.95,.16,3.4,.85,0x8c8a84,0)
 }

 // 4. 屋顶中央矩形中空构架（高20.88 < 21，前/后三孔通透）
 B(0,21.65,16.80,13.0,.70,.36,wBright,cornice)
 B(0,18.75,16.80,13.0,.70,.36,wBright,cornice)
 for(let s of duo){
  B(s*6.05,20.20,17.12,.90,3.60,3.06,wWall,stone)
  B(s*2.05,21.65,17.12,.56,.66,2.80,wBright,stone)
  B(s*2.05,18.75,17.12,.56,.66,2.80,wBright,stone)
 }
 B(0,21.65,19.86,11.3,.68,.34,wBright,cornice)
 B(0,18.75,19.86,11.3,.68,.34,wBright,cornice)
 // 屋顶构架顶部米黄环梁与可积雪压顶
 B(0,21.65,20.18,13.1,.78,.54,beige,cornice)
 B(0,18.75,20.18,13.1,.78,.54,beige,cornice)
 for(let s of duo)B(s*6.05,20.20,20.18,.96,2.16,.54,beige,cornice)
 B(0,21.65,20.72,13.24,.90,.16,beigeCap,roof)
 B(0,18.75,20.72,13.24,.90,.16,beigeCap,roof)
 for(let s of duo)B(s*6.05,20.20,20.72,1.08,2.12,.16,beigeCap,roof)
 // 构架后方低矮楼梯间采光核
 B(0,14.60,16.40,9.0,4.6,2.45,wShade,stone)
 B(0,14.60,18.85,9.2,4.8,.22,beigeCap,roof)
 B(0,16.92,17.10,5.4,.18,1.25,0x49545c,screenWall)

 // 5. 南翼中偏东凸出体块（x11..15.6, z10..23.4, 高17.72）与东段阅览翼（x15.6..27, 高17.22）
 B(13.3,16.7,0,4.7,13.5,.60,plinth,cornice)
 B(13.3,15.6,.60,4.6,11.2,3.90,wShade,stone)
 B(13.3,16.7,4.50,4.6,13.4,12.38,wWall,stone)
 B(13.3,16.7,16.78,3.8,12.4,.18,roofDeck,roof)
 beigeParapet(13.3,16.7,4.6,13.4,16.88,.68,.16)
 for(let px of [11.32,15.28])B(px,23.02,.60,.62,.76,3.90,wBright,stone)
 B(13.3,21.26,.85,3.2,.22,3.20,glassDeep,curtain,.55)
 for(let j=0;j<3;j++)B(13.3,23.46,5.35+j*3.90,2.8,.24,2.45,glassBand,curtain,litVal(j,1,7))
 for(let ly of [4.62,8.52,12.42,16.25])B(13.3,23.52,ly,4.76,.32,.24,wBright,cornice)

 // 东段南立面（x15.6..27.0, z10..22.8, 下层深柱廊 + 3F/4F窗带与东端窄窗）
 B(21.3,16.4,0,11.6,12.9,.60,plinth,cornice)
 B(21.3,15.2,.60,11.4,10.4,7.90,wShade,stone)
 B(21.3,16.4,8.50,11.4,12.8,7.90,wWall,stone)
 B(21.3,16.4,16.30,10.4,11.8,.18,roofDeck,roof)
 beigeParapet(21.3,16.4,11.4,12.8,16.40,.66,.16)
 B(21.3,22.36,8.14,11.4,.88,.60,wBright,cornice)
 for(let px of [18.8,22.6,26.6])B(px,22.36,.60,.64,.82,7.54,wBright,stone)
 B(21.3,21.56,4.38,11.2,2.30,.32,wBright,cornice)
 B(21.3,22.66,4.54,11.0,.18,.58,beige,cornice)
 B(21.3,20.46,5.15,9.6,.22,2.70,glassDeep,curtain,.46)
 B(21.3,20.46,.85,9.6,.22,3.20,glassDeep,curtain,.52)
 for(let j=0;j<2;j++){
  let y=j?13.15:9.25
  B(17.4,22.86,y,2.8,.24,2.55,glassBand,curtain,litVal(0,j,6))
  B(20.8,22.86,y,2.8,.24,2.55,glassBand,curtain,litVal(1,j,6))
  winRowX(24.7,22.86,y+.15,3,3.3,.72,2.20,glassWin,sash,j+8)
 }
 for(let px of [19.1,22.6,26.7])B(px,22.96,8.50,.50,.36,7.90,wBright,stone)
 for(let ly of [8.55,12.22,16.02])B(21.3,22.98,ly,11.4,.36,.24,wBright,cornice)

 // 6. 西翼（x-27..-14, z-10..+10）：四层大悬挑出挑 + 下层三层柱廊退凹（还原实拍左侧造型）
 B(-19.0,0,0,10.0,20.0,.60,plinth,cornice)
 B(-19.0,0,.60,10.0,20.0,11.80,wWall,stone)
 B(-20.5,0,12.40,13.0,20.0,4.00,wWall,stone)
 B(-20.5,0,16.30,12.0,19.4,.18,roofDeck,roof)
 // 西翼东西两侧米黄女儿墙与压顶
 for(let wx of [-26.78,-14.22]){
  B(wx,0,16.40,.44,20.0,.66,beige,cornice)
  B(wx,0,17.06,.56,20.0,.16,beigeCap,roof)
 }
 // 四层挑板底梁、深柱廊白柱与二三层米黄挑廊护栏
 B(-26.55,0,12.16,.90,20.0,.46,wBright,cornice)
 for(let pz of [-7.5,-2.5,2.5,7.5])B(-26.52,pz,.60,.62,.62,11.56,wBright,stone)
 for(let ty of [4.42,8.36]){
  B(-25.30,0,ty,2.60,19.6,.30,wBright,cornice)
  B(-26.52,0,ty+.24,.22,19.2,.92,beige,cornice)
 }
 for(let j=0;j<3;j++){
  let y=1.05+j*3.90
  B(-24.06,-4.8,y,.22,8.4,2.65,glassDeep,curtain,litVal(j,0,4))
  B(-24.06,4.8,y,.22,8.4,2.65,glassDeep,curtain,litVal(j,1,4))
 }
 // 四层西面挑出连续竖窄窗（8列）与西南角翼西山墙窗列
 for(let i=0;i<8;i++)B(-27.06,-8.75+i*2.50,13.45,.22,1.35,2.25,glassWin,sash,litVal(i,3,1))
 B(-27.10,0,12.60,.30,20.0,.22,wBright,cornice)
 B(-27.10,0,16.05,.30,20.0,.20,wBright,cornice)
 // 西南角块西侧面（z10..23）：呼应左翼四层挑檐窗带与下层柱廊开口
 for(let i=0;i<4;i++)B(-27.06,11.4+i*2.35,13.45,.22,1.25,2.25,glassWin,sash,litVal(i,4,9))
 B(-27.06,14.8,5.55,.22,6.8,2.55,glassDeep,curtain,.42)
 B(-27.06,14.8,9.45,.22,6.8,2.55,glassDeep,curtain,.36)
 B(-27.06,14.8,1.15,.22,6.8,2.75,glassDeep,curtain,.52)

 // 7. 东翼（x14..27, z-10..+10, 高17.22）
 B(20.5,0,0,13.0,20.0,.60,plinth,cornice)
 B(20.5,0,.60,13.0,20.0,15.80,wWall,stone)
 B(20.5,0,16.30,12.0,19.4,.18,roofDeck,roof)
 for(let ex of [14.22,26.78]){
  B(ex,0,16.40,.44,20.0,.66,beige,cornice)
  B(ex,0,17.06,.56,20.0,.16,beigeCap,roof)
 }
 // 东翼外立面（x27.06）四层横向窗带与结构肋
 for(let j=0;j<4;j++){
  let y=1.10+j*3.90
  B(27.06,-4.8,y,.22,8.4,2.55,glassBand,curtain,litVal(j,0,3))
  B(27.06,4.8,y,.22,8.4,2.55,glassBand,curtain,litVal(j,1,3))
  B(27.06,16.2,y,.22,9.2,2.50,glassBand,curtain,litVal(j,2,3))
 }
 for(let pz of [-9.4,-4.8,0,4.8,9.4,16.2])B(27.12,pz,.60,.36,.52,15.80,wBright,stone)
 for(let ly of [4.55,8.45,12.35,16.05])B(27.14,0,ly,.34,20.0,.24,wBright,cornice)

 // 8. 北翼两翼（x-27..-9.5, +9.5..+27）与居中抬高五层书库体块（x-9.5..+9.5, 高19.52）
 for(let s of duo){
  let cx=s*18.25
  B(cx,-16.5,0,17.6,13.1,.60,plinth,cornice)
  B(cx,-16.5,.60,17.5,13.0,15.80,wWall,stone)
  B(cx,-16.5,16.30,16.5,12.0,.18,roofDeck,roof)
  beigeParapet(cx,-16.5,17.5,13.0,16.40,.66,.16)
  // 北立面四层窗带与山墙窗
  for(let j=0;j<4;j++){
   let y=1.10+j*3.90
   B(cx,-23.06,y,14.6,.22,2.55,glassBand,curtain,litVal(j,s>0?2:1,8))
   B(s*27.06,-16.5,y,.22,9.6,2.55,glassBand,curtain,litVal(j,s>0?4:3,8))
  }
  for(let px of [cx-5.2,cx,cx+5.2])B(px,-23.12,.60,.50,.36,15.80,wBright,stone)
  for(let ly of [4.55,8.45,12.35,16.05])B(cx,-23.14,ly,17.5,.34,.24,wBright,cornice)
 }
 // 北翼中央抬高体块（高低错落，最高19.52）
 B(0,-16.65,0,19.2,13.4,.60,plinth,cornice)
 B(0,-16.65,.60,19.0,13.3,18.00,wWall,stone)
 B(0,-16.65,18.50,18.0,12.3,.18,roofDeck,roof)
 beigeParapet(0,-16.65,19.0,13.3,18.60,.76,.16)
 // 北立面中轴通高玻璃厅、两侧开窗与北侧后门雨棚
 B(0,-23.36,1.20,6.6,.24,15.60,glassBand,curtain,.48)
 for(let s of duo){
  B(s*3.55,-23.44,.60,.62,.46,18.00,wBright,stone)
  for(let j=0;j<4;j++)B(s*6.45,-23.36,1.25+j*3.95,3.2,.22,2.45,glassWin,sash,litVal(j,s>0?2:0,5))
 }
 B(0,-23.85,4.10,5.6,1.20,.30,wBright,cornice)
 B(0,-23.85,4.40,5.7,1.28,.10,beigeCap,roof)

 // 9. 天井四面内立面连续采光窗带与层间白线
 for(let j=0;j<4;j++){
  let y=1.10+j*3.90
  // 天井西壁与东壁
  B(-13.94,0,y,.22,18.4,2.50,glassBand,curtain,litVal(j,1,2))
  B(13.94,0,y,.22,18.4,2.50,glassBand,curtain,litVal(j,2,2))
  // 天井南壁与北壁
  B(0,9.94,y,26.2,.22,2.50,glassBand,curtain,litVal(j,3,2))
  B(0,-9.94,y,26.2,.22,2.50,glassBand,curtain,litVal(j,4,2))
 }
 for(let ly of [4.55,8.45,12.35]){
  B(-13.86,0,ly,.32,20.0,.24,wBright,cornice)
  B(13.86,0,ly,.32,20.0,.24,wBright,cornice)
  B(0,9.86,ly,28.0,.32,.24,wBright,cornice)
  B(0,-9.86,ly,28.0,.32,.24,wBright,cornice)
 }
 for(let pz of [-5.0,0,5.0]){
  B(-13.88,pz,.60,.34,.48,15.80,wBright,stone)
  B(13.88,pz,.60,.34,.48,15.80,wBright,stone)
 }
 for(let px of [-8.8,-3.0,3.0,8.8]){
  B(px,9.88,.60,.48,.34,15.80,wBright,stone)
  B(px,-9.88,.60,.48,.34,15.80,wBright,stone)
 }

 // 10. 屋顶采光天窗条与低矮百叶机电围挡（保持整体高<21）
 for(let s of duo){
  B(s*19.5,0,16.48,4.2,11.6,.52,wShade,cornice)
  B(s*19.5,0,17.00,3.6,10.8,.16,0x557b8e,curtain,.32)
 }
 B(18.5,-16.5,16.48,7.2,5.0,.96,0x5a636b,screenWall)
 B(18.5,-16.5,17.44,7.4,5.2,.14,roofDeck,roof)
}

// 北区图书馆：维持原T字占地（x±23.5, z-11.5..15.5, 中央短翼宽13），深蓝竖肋幕墙、白色斜边框盒状大室外上行楼梯（至z16.85<17）与前左钢架玻璃方亭
function northReadingHall(){
 const wFrame=0xf0efe9,wShade=0xdad8d0,wCap=0xf7f6f1
 const plinthDark=0x596066,stepA=0x6d747c,stepB=0x7b828a
 const blueCurtain=0x2a4a62,blueDeep=0x213c50,mullionDark=0x3a424a
 const doorWood=0x6b3b2c,roofDeck=0x80878e
 const steelLight=0xc8cfd4,steelDark=0x88929a,pavGlass=0x5c8899,pavBase=0xc8beaa

 // 局部辅助：确定性幕墙亮灯系数
 function litV(i,j){
  return ((i*5+j*3+2)%9)/9*.65+.18
 }

 // 地面树障覆盖：横向主楼 + 中央短翼与拓宽室外上行梯（最远 z16.85）+ 前左玻璃方亭
 cover(0,-3.0,47.4,17.4)
 cover(0,11.2,13.4,11.6)
 cover(-13.7,10.2,9.4,7.2)

 B(0,12.2,0,13.4,9.4,.10,0xc6c3bc,stone)
 B(-13.7,10.2,0,10.0,7.6,.10,0xc6c3bc,stone)

 // 1. 横向主楼（x-23.5..+23.5, z-11.5..+5.5, 宽47深17, 顶高18.82）
 B(0,-3.0,0,47.0,17.0,.75,plinthDark,cornice)
 B(0,-3.0,.75,46.0,16.2,16.90,0x222c36,0)
 B(0,-3.0,17.65,45.8,15.8,.20,roofDeck,roof)
 // 主楼白色外框立柱、顶圈厚白檐梁与可积雪压顶
 for(let s of duo)B(s*23.05,-3.0,.75,.90,17.0,17.90,wFrame,stone)
 B(0,5.20,17.55,47.0,.62,1.10,wFrame,cornice)
 B(0,-11.20,17.55,47.0,.62,1.10,wFrame,cornice)
 for(let s of duo)B(s*23.16,-3.0,17.55,.68,15.8,1.10,wFrame,cornice)
 B(0,5.20,18.65,47.12,.74,.17,wCap,roof)
 B(0,-11.20,18.65,47.12,.74,.17,wCap,roof)
 for(let s of duo)B(s*23.16,-3.0,18.65,.80,15.6,.17,wCap,roof)

 // 主楼南面（+z5.44）左右两段深蓝幕墙、高窗带与深灰粗竖肋
 for(let s of duo){
  let cx=s*14.55
  B(cx-s*3.9,5.44,.85,8.0,.24,14.70,blueCurtain,curtain,litV(0,s>0?2:1))
  B(cx+s*4.0,5.44,.85,7.9,.24,14.70,blueDeep,curtain,litV(1,s>0?3:2))
  B(cx,5.44,16.05,16.1,.24,1.50,blueCurtain,curtain,.36)
  B(cx,5.56,15.55,16.2,.44,.50,wFrame,cornice)
  for(let ly of [4.95,9.20,13.45])B(cx,5.58,ly,16.1,.32,.26,mullionDark,0)
  for(let i=0;i<7;i++){
   let mx=s*(7.6+i*2.42)
   B(mx,5.60,.75,.24,.36,16.80,mullionDark,0)
  }
 }

 // 主楼北背面（-z-11.44）三段深蓝幕墙与白框架
 B(0,-11.44,.85,15.0,.24,14.70,blueCurtain,curtain,.34)
 B(0,-11.44,16.05,15.0,.24,1.50,blueCurtain,curtain,.28)
 for(let s of duo){
  B(s*15.4,-11.44,.85,14.2,.24,14.70,blueDeep,curtain,litV(2,s>0?1:4))
  B(s*15.4,-11.44,16.05,14.2,.24,1.50,blueCurtain,curtain,.30)
  B(s*7.85,-11.35,.75,.90,.64,16.90,wFrame,stone)
 }
 B(0,-11.54,15.55,45.4,.38,.50,wFrame,cornice)
 for(let ly of [4.95,9.20,13.45])B(0,-11.56,ly,45.2,.28,.24,mullionDark,0)
 for(let mx of [-19.0,-15.2,-11.4,-3.8,0,3.8,11.4,15.2,19.0])B(mx,-11.58,.75,.22,.32,16.80,mullionDark,0)

 // 主楼东西两侧山墙（x±23.5）：白石框架夹中央深蓝幕墙
 for(let s of duo){
  B(s*23.46,-8.6,.75,.34,5.4,16.90,wFrame,stone)
  B(s*23.46,2.6,.75,.34,5.4,16.90,wFrame,stone)
  B(s*23.44,-3.0,.85,.24,6.4,16.70,blueCurtain,curtain,litV(3,s>0?2:1))
  for(let ly of [4.95,9.20,13.45,15.65])B(s*23.56,-3.0,ly,.28,6.5,.28,mullionDark,0)
  for(let mz of [-5.2,-3.0,-.8])B(s*23.58,mz,.75,.32,.22,16.80,mullionDark,0)
 }

 // 屋顶居中采光天窗与低矮设备间（总高20.55 < 21）
 B(-3.5,-3.0,17.85,18.4,5.2,1.25,wFrame,cornice)
 B(-3.5,-3.0,19.10,17.4,4.4,.22,0x49738c,curtain,.38)
 B(13.2,-3.6,17.85,7.4,4.4,2.50,0x555e66,screenWall)
 B(13.2,-3.6,20.35,7.6,4.6,.20,roofDeck,roof)

 // 2. 中央短翼（x-6.5..+6.5, 宽13, z5.5..14.2, 顶高18.82）
 // Cut the front of the central stack back to the stair landing.
 B(0,8.46,0,13.0,5.92,.75,plinthDark,cornice)
 B(0,8.48,.75,12.2,5.54,16.90,0x28323d)
 B(0,12.62,10.50,12.2,2.76,7.14,0x273343)
 B(5.03,12.62,.11,2.14,2.77,10.46,0x303e49)
 B(-5.852,12.62,.11,.63,2.77,10.46,0x304251)
 B(0,9.85,17.65,11.8,7.9,.20,roofDeck,roof)
 for(let s of duo)B(s*6.18,13.95,.75,.64,.52,16.80,wFrame,stone)
 B(0,13.92,17.55,13.0,.62,1.10,wFrame,cornice)
 B(0,13.92,18.65,13.12,.74,.17,wCap,roof)
 for(let s of duo){
  B(s*6.20,9.85,17.55,.60,8.2,1.10,wFrame,cornice)
  B(s*6.20,9.85,18.65,.72,8.0,.17,wCap,roof)
 }
 // 短翼正面（z14.12）上部深蓝幕墙与右侧通高落地幕墙（呼应实拍右侧幕墙）
 B(-2.9,14.12,10.65,5.9,.24,4.90,blueCurtain,curtain,.48)
 B(3.0,14.12,10.65,5.9,.24,4.90,blueDeep,curtain,.62)
 B(0,14.12,16.05,11.8,.24,1.50,blueCurtain,curtain,.38)
 B(0,14.24,15.55,11.9,.42,.50,wFrame,cornice)
 B(0,14.26,13.45,11.8,.30,.24,mullionDark,0)
 for(let mx of [-4.2,-2.1,0,2.1,4.0])B(mx,14.28,10.65,.22,.34,6.90,mullionDark,0)
 // 短翼右侧楼梯盒旁的通高深蓝幕墙与底层次入口
 B(4.95,14.12,4.45,2.05,.24,6.20,blueCurtain,curtain,.56)
 B(4.95,14.12,.85,2.05,.24,3.55,blueDeep,curtain,.80)
 for(let ly of [4.38,7.85])B(4.95,14.26,ly,2.1,.30,.24,mullionDark,0)
 B(4.95,14.28,.75,.20,.34,9.90,mullionDark,0)

 // 短翼东西两侧深蓝幕墙与深灰竖肋
 for(let s of duo){
  B(s*6.44,9.75,.85,.24,8.2,14.70,blueCurtain,curtain,litV(s>0?4:1,2))
  B(s*6.44,9.75,16.05,.24,8.2,1.50,blueCurtain,curtain,.34)
  B(s*6.54,9.75,15.55,.38,8.3,.50,wFrame,cornice)
  for(let ly of [4.95,9.20,13.45])B(s*6.56,9.75,ly,.28,8.2,.24,mullionDark,0)
  for(let mz of [7.6,9.8,12.0])B(s*6.58,mz,.75,.32,.22,16.80,mullionDark,0)
 }

 // 3. 白色斜边框盒状大室外上行楼梯（x-5.6..+4.0, z11.4..16.85<17, 顶高10.68）
 // 白色挑出盒体：深灰底座、左侧厚白墙（带内侧方窗）、顶部厚白挑檐与右侧白框腿
 B(-5.24,13.45,0,.74,4.0,.60,plinthDark,cornice)
 B(3.64,13.45,0,.74,4.0,.60,plinthDark,cornice)
 B(-5.42,13.45,.60,.36,4.0,9.15,wFrame,stone)
 B(-5.06,13.45,.60,.36,4.0,9.15,wShade,stone)
 // 内侧左墙嵌入式小方窗（还原实拍楼梯左侧内墙小窗）
 B(-4.84,13.55,3.85,.10,1.10,1.30,pavGlass,pane,.45)
 B(-4.84,13.55,3.78,.14,1.24,.10,wFrame,cornice)
 // 顶部大挑檐白盒顶板与可积雪压顶
 B(-.80,13.45,9.75,9.62,4.10,.80,wFrame,cornice)
 B(-.80,13.45,10.55,9.74,4.20,.14,wCap,roof)
 // 右侧上部粗白立框与内侧挡墙
 B(3.64,15.00,4.80,.72,1.00,4.95,wFrame,stone)
 B(3.72,13.00,.60,.56,3.00,9.15,wShade,stone)
 // 盒内退凹白背墙、二层深木门与暖白顶灯
 B(-.80,11.60,4.80,8.50,.28,4.95,wShade,stone)
 B(-.80,11.78,4.84,2.04,.16,3.36,doorWood,0)
 B(-.80,11.82,8.20,2.24,.22,.16,0x4a2a20,cornice)
 B(-.80,11.90,4.88,.047,.088,3.34,0x422725)
 for(let s of duo)B(-.8+s*.12,11.94,6.25,.044,.093,.54,0xc3bb9d)
 for(let lx of [-2.4,.8])B(lx,13.90,9.69,.46,.46,.06,0xfff2cf,bulb,.90)
 // 二层室外入户平台与下方深灰基座
 B(-.80,12.22,0,8.30,1.36,4.66,plinthDark,stone)
 B(-.80,12.22,4.66,8.30,1.36,.16,stepB,stone)
 // 十二级宽阔深灰室外上行大台阶（z12.90..16.85, 宽7.72）
 for(let j=0;j<12;j++){
  let sh=4.80*(1-j/12),sz=12.90+(j+.5)*(3.95/12)
  B(-.80,sz,0,7.72,.35,sh,j%2?stepB:stepA,stone)
 }
 // 左右两侧台阶状白色斜边框（像素阶梯轮廓沿楼梯坡度抬升，与上部白盒衔接）
 for(let i=0;i<8;i++){
  let tz=16.58-i*.46,ty=.65+i*.56
  // 右侧标志性白色斜边框（外露于主立面）
  B(3.48,tz,ty,.68,.54,1.25,wFrame,cornice)
  // 左侧对应白色斜边框（衔接左侧白墙与底部转角矮墙）
  B(-5.08,tz,ty,.68,.54,1.15,wFrame,cornice)
 }
 // 左下角L形白色折角护墙（还原实拍楼梯底左端折角矮墙，右侧留宽口通行）
 B(-3.80,15.85,0,3.60,.62,.62,plinthDark,cornice)
 B(-3.80,15.85,.62,3.60,.62,1.42,wFrame,cornice)
 B(-3.80,15.85,2.04,3.70,.70,.14,wCap,roof)
 B(-5.24,15.40,.62,.74,1.20,1.42,wFrame,stone)

 // 4. 前左钢架玻璃方亭（x-18.2..-9.2, z6.8..13.6, 宽9.0深6.8高4.92，全透明钢架采光盒）
 B(-13.7,10.2,0,8.6,6.4,.22,plinthDark,stone)
 B(-13.7,10.2,.22,9.0,6.8,.46,pavBase,stone)
 B(-13.7,10.2,.68,8.6,6.4,.10,0x454d54,stone)
 // 内部下沉采光井暗影景深块
 B(-13.7,9.9,.78,5.6,3.6,1.75,0x273945,0)
 // 四周与顶面大面玻璃幕墙（pane折射天光，凸显内部钢桁架）
 B(-13.7,13.48,.76,8.76,.10,3.92,pavGlass,pane,.44)
 B(-13.7,6.92,.76,8.76,.10,3.92,pavGlass,pane,.36)
 B(-18.08,10.2,.76,.10,6.56,3.92,pavGlass,pane,.40)
 B(-9.32,10.2,.76,.10,6.56,3.92,pavGlass,pane,.42)
 B(-13.7,10.2,4.68,8.76,6.56,.10,pavGlass,pane,.48)
 // 外围银灰钢框上下圈梁
 for(let sz of [13.56,6.84]){
  B(-13.7,sz,.68,9.04,.18,.16,steelLight,0)
  B(-13.7,sz,4.74,9.08,.22,.18,steelLight,roof)
 }
 for(let sx of [-18.16,-9.24]){
  B(sx,10.2,.68,.18,6.76,.16,steelLight,0)
  B(sx,10.2,4.74,.22,6.80,.18,steelLight,roof)
 }
 // 外部竖向钢立柱（前后各6根、左右各3根）与顶面纵梁
 for(let i=0;i<6;i++){
  let px=-18.14+i*1.776
  B(px,13.56,.76,.16,.18,3.98,steelLight,0)
  B(px,6.84,.76,.16,.18,3.98,steelLight,0)
  B(px,10.2,4.82,.14,6.78,.12,steelLight,roof)
 }
 for(let pz of [8.50,10.20,11.90]){
  B(-18.16,pz,.76,.18,.16,3.98,steelLight,0)
  B(-9.24,pz,.76,.18,.16,3.98,steelLight,0)
 }
 // 方亭内部多榀银灰钢桁架横梁与阶梯斜撑肋（还原实拍透视钢架韵律）
 for(let pz of [8.50,10.20,11.90]){
  B(-13.7,pz,4.56,8.52,.14,.16,steelDark,0)
  for(let s of duo){
   B(-13.7+s*3.92,pz,2.75,.14,.14,1.82,steelDark,0)
   B(-13.7+s*3.45,pz,3.75,.72,.12,.45,steelDark,0)
  }
 }
}

function huaFeng(){
 const chalk=0xf7f5ea,wood=0x544339,tile=0x495051,ash=0xaca89b
 function walkways(w,d,len,bays,front=true){
  cover(0,0,w,d)
  B(0,-1,0,w,d-2,.51,ash,stone)
  B(0,-1,.51,w,d-2,10.95,chalk,stone)
  if(front)B(w/2-2,0,.17,4,d,11.32,chalk,stone)
  for(let k=0;k<3;k++){
   const y=k*3.65+.28
   B(0,-d*.5-.06,y+.82,w-1.54,.18,2.12,0x4a4e4b,sash,.13+.219*k)
   lineOf(round(w/3.39),w,(x)=>B(x,-d*.5-.18,y,.72,.32,3.45,chalk,stone))
   at((len-w)*.5,d*.5-2,0,()=>{
    B(0,1.1,y,len,2.39,.29,k?0xe1ddcf:0xafaa9d,6)
    lineOf(bays,len,(x,dx,i)=>{
     B(x-.76,.066,y+.31,1.04,.23,2.53,wood)
     B(x-.76,.21,y+1.54,.83,.079,1.08,0x394141,sash,.11+.14*(i%5))
     B(x+.62,.056,y+1.12,1.14,.21,1.65,0x40474b,sash,.19+.2*k)
     B(x,.118,y+2.94,dx*.66,.23,.39,0x342c28,18)
     if(k){
      for(let j of [-1,0,1])B(x+j*dx*.286,2.13,y+.37,.119,.161,.74,ash,6)
      B(x,2.13,y+1.09,dx,.224,.14,wood,6)
     }
     B(x-dx/2,2.15,y,.255,.25,3.83,0xf3f0e5,6)
     B(x-dx/2,2.15,y+3.39,.47,.42,.39,ash,6)
    })
    B(len/2,2.15,y,.27,.27,3.91,chalk)
   })
   for(let j of duo)B(j*(w*.5+.038),-.77,y+1.09,.196,3.51,1.93,0x474345,sash,.175+k*.15)
  }
  B(0,0,11.33,w+.68,d+.29,.42,wood)
  hip(w+1.7,d+1.62,11.99,2.81,tile,.11,5)
  for(let s of duo){
   for(let j=0;j<5;j++)B(s*(w*.5+.09),0,11.75+j*.56,.46,d*(1-j*.19),.578,chalk)
   B(s*(w*.5-.27),0,14.97,1.99,1.42,.61,0x343739,5)
   for(let t of duo){
    B(s*(w*.5+.63),t*(d*.5+.53),12.19,.64,1.33,.74,tile,5)
    B(s*(w*.5+.93),t*(d*.5+.73),12.53,.41,.88,.78,0x3b4145,5)
   }
  }
 }
 at(-1,0,0,()=>walkways(31,10,22,6))
 at(10,10.45,-H,()=>walkways(10.92,9.24,10.92,3,false))
 at(10,15.9,0,()=>{
  for(let j=0;j<3;j++){
   let y=j*3.65+.31
   B(0,.19,y,9.55,1.61,.23,ash,6)
   for(let s of duo)B(4.25*s,.75,y,.3,.31,3.67,chalk,stone)
   if(j)B(0,.79,y+1.09,8.67,.24,.19,wood,6)
  }
  B(0,.09,11.31,10.47,1.95,.49,tile,5)
 })
}
function zongInstitute(){
 const clay=0x894738,side=0x693a33,milk=0xede7d3
 cover(0,0,22.7,13.91)
 B(0,0,0,22.41,13.55,.62,0xb1b1a9,stone)
 B(0,0,.55,22.24,13.33,7.66,clay,fired)
 edges(22.24,13.33,(l,i)=>{
  lineOf(i%2?4:7,l-.73,(x,dx,k)=>{
   if(!i&&abs(x+3)<2.97)return
   for(let j=0;j<2;j++){
    let y=.98+3.85*j
    B(x,.13,y,2.02,.21,1.98,0xc6c7bf,6)
    B(x,.26,y+.09,1.85,.075,1.82,0x405456,sash,.19+.18*(k%3))
    B(x,.18,y-.05,2.23,.27,.124,0xd3cdbf,6)
   }
  })
  for(let s of duo)B(s*(l*.5-.72),.23,0,.144,.14,8.19,milk)
 })
 terrace(22.46,13.46,8.21,side,0x786861)
 at(-3.04,6.74,0,()=>{
  B(0,.31,0,6.77,1.34,8.69,0x9d4735,fired)
  B(0,1.15,.33,4.63,.34,3.76,0x42545e,curtain,.21)
  for(let s of duo)B(2.73*s,1.23,.21,.76,1.26,6.72,clay,fired)
  B(0,1.48,4,6.46,1.04,.28,0xcabfb0,6)
  B(0,1.07,4.86,4.77,.24,1.8,0x455754,sash,.61)
  B(0,1.01,6.86,5.12,.44,1.17,0xb2a496,12)
  lettering(0,1.29,7.43,'纵横研究所',4.57,.93,0x48342b,false,false,true)
  B(0,.62,8.35,7.17,2.28,.52,side,5)
  at(0,1.17,0,()=>steps(6.23,1.95,.33,3))
 })
}
// 东区财经教学大楼（商学院）：宽42深38凹字围合平屋面，4-5层错落，裸混凝土方塔、左前圆柱蓝玻璃楼梯间、长内廊与屋顶构架
function financeHall(){
 const cWall=0xe4dfd4,cWallShade=0xd6d0c4,cConc=0xc8c3ba,cConcDark=0xb2ada4
 const cTrim=0xeee9df,cRoof=0x8d9297,cGlass=0x45677b,cGlassDeep=0x2d4859
 const cWin=0x415f70,cAlu=0xc3cad0,cDark=0x464e56,cStep=0xc9c3b6

 // 地面树障覆盖：U形主楼体与前庭台阶（宽42深38，台阶最前z20，不侵占道路）
 cover(0,-11.5,42.4,15.4)
 cover(-15.25,7.2,11.8,23.6)
 cover(15.25,7.2,11.8,23.6)
 cover(0,8.0,19.4,24.2)

 // 局部弧段辅助：绘制左前圆柱形蓝玻璃楼梯间（奇偶微偏防共面闪烁）
 function drumArc(cx,cz,r,thick,y,h,nSeg,a0,a1,col,kind,vFn){
  let dt=(a1-a0)/nSeg
  for(let i=0;i<nSeg;i++){
   let t=a0+(i+.5)*dt,sw=2*(r+thick*.48)*Math.tan(Math.abs(dt)*.5)*1.03+.02
   let eps=(i%2)*.005,v=vFn?vFn(i):0
   B(cx+sin(t)*r,cz+cos(t)*r,y+eps,sw,thick,h-eps*2,col,kind,v,t)
  }
 }

 // 1. 建筑基座、凹字中庭地坪与前部台阶（最前z20.0）
 B(0,-11.5,0,42.2,15.2,.65,cConcDark,stone)
 B(-15.25,6.2,0,11.6,20.4,.65,cConcDark,stone)
 B(15.25,7.4,0,11.6,22.8,.65,cConcDark,stone)
 // 中庭石材铺地台面 (x-9.5..+9.5, z-4..+17.4)
 B(0,6.7,0,19.0,21.4,.60,cStep,stone)
 for(let tz of [-1.2,4.4,10.0,15.2])B(0,tz,.60,18.2,.36,.04,cConcDark,stone)
 // 东区商学院前的石池和小方亭
 at(2.18,9,0,()=>{
  B(0,0,.62,9.3,8.83,.275,0x4b7473,lake)
  edges(9.47,8.95,l=>B(0,0,.61,l+.31,.36,.44,0xac9a89,stone))
  for(let j=0;j<5;j++){
   let x=[0,-2.67,-2.67,2.67,2.67][j],z=[0,-2.6,2.6,-2.6,2.6][j]
   B(x,z,.89,.69,.73,.13,0x9ac6c5,lake)
   let h=j?2.08+j*.16:4.81
   B(x,z,1.02,.53,.53,h,0xecffff,24,(j+.36)/6)
   for(let a=0;a<4;a++){
    let dx=cos(a*H+.38),dz=sin(a*H+.38)
    B(x+.31*dx,z+.31*dz,.91,.28,.32,h*.67,0xb8d8e0,24,(j+a)/9)
   }
  }
 })
 at(-5.88,10.48,0,()=>{
  B(0,0,.62,4.97,5.05,.14,0xc5b097,stone)
  for(let dx of duo)for(let dz of duo){
   B(dx*2.06,dz*2.06,.76,.48,.48,3.31,0xd6c5ad,stone)
   B(dx*2.06,dz*2.06,.76,.65,.65,.48,0xa4907d,stone)
  }
  B(0,0,4,4.95,4.95,.59,0xd9c6af,stone)
  hip(5.52,5.52,4.96,1.52,0xb8aa94,1,5)
 })
 // 入口宽石阶（z17.4..20.0，四级平缓落至地面）
 for(let i=0;i<4;i++){
  let sh=.48-i*.12,sz=17.725+i*.65
  B(0,sz,0,18.2,.67,sh,i%2?cConc:cStep,stone)
 }
 for(let s of duo)B(s*9.32,18.70,0,.52,2.60,.64,cConcDark,cornice)
 // 后段大堂前二级入口踏步
 for(let i=0;i<2;i++)B(0,-2.95+i*.62,.60,12.2,.64,.36-i*.18,i?cStep:cTrim,stone)

 // 2. 后段主楼（5层，x-21..+21, z-19..-4，顶高20.45，构架高22.35）
 B(0,-12.4,.65,42.0,13.2,19.80,cWall,stone)
 B(0,-12.4,20.45,41.2,12.4,.22,cRoof,roof)
 // 后段主楼屋顶女儿墙与可积雪压顶
 B(0,-18.82,20.45,42.2,.44,.82,cTrim,cornice)
 B(0,-18.82,21.27,42.3,.50,.12,cTrim,roof)
 for(let s of duo){
  B(s*20.82,-12.4,20.45,.44,13.2,.82,cTrim,cornice)
  B(s*20.82,-12.4,21.27,.50,13.3,.12,cTrim,roof)
 }
 for(let s of duo){
  B(s*15.25,-5.98,20.45,11.6,.44,.82,cTrim,cornice)
  B(s*15.25,-5.98,21.27,11.7,.50,.12,cTrim,roof)
 }

 // 中央凹庭主立面：1-2层通高蓝灰幕墙大堂 + 3-5层退凹列柱长内廊
 B(0,-5.55,.96,17.8,.32,7.75,cGlassDeep,curtain,.72)
 B(0,-4.75,4.68,18.6,.82,.42,cConc,cornice)
 for(let px of [-8.6,-4.3,0,4.3,8.6])B(px,-4.65,.65,.58,1.72,8.10,cConc,stone)
 // 大堂门厅挑出雨棚与筒灯
 B(0,-3.15,4.55,11.4,2.85,.42,cConc,cornice)
 B(0,-3.15,4.97,11.5,2.92,.10,cTrim,roof)
 for(let lx of [-3.4,0,3.4])B(lx,-2.85,4.49,.42,.42,.06,0xfff2cf,bulb,.85)
 for(let dx of [-2.4,2.4])B(dx,-5.32,.96,.14,.18,3.60,cAlu)
 // 3-5层深退凹长内廊（挑板、栏板、方柱、退凹教学窗）
 for(let f=0;f<4;f++){
  let fy=8.75+f*3.90
  B(0,-4.85,fy,19.2,2.10,.34,cTrim,cornice)
  if(f<3){
   B(0,-4.08,fy+.34,18.8,.30,1.02,cWallShade,stone)
   B(0,-4.08,fy+1.36,18.9,.36,.10,cTrim,cornice)
   for(let b=0;b<4;b++){
    let bx=-6.45+b*4.30,vv=.20+((b*3+f*2)%5)*.14
    B(bx,-5.68,fy+.52,3.65,.24,2.85,cWin,sash,vv)
   }
  }
 }
 for(let px of [-8.6,-4.3,0,4.3,8.6])B(px,-4.25,8.75,.54,1.22,11.75,cConc,stone)
 // 走廊上段空调位（呼应实拍内廊细部）
 for(let ax of [-6.4,6.4])acUnits(ax,-4.45,10.2,2,3.9)

 // 后段中央屋顶开放混凝土构架（y20.45..22.35）
 B(0,-4.12,21.86,20.2,.44,.44,cTrim,cornice)
 B(0,-5.48,21.86,20.2,.44,.44,cTrim,cornice)
 B(0,-4.12,22.30,20.3,.50,.10,cTrim,roof)
 B(0,-5.48,22.30,20.3,.50,.10,cTrim,roof)
 for(let px of [-9.4,-5.64,-1.88,1.88,5.64,9.4])B(px,-4.12,20.45,.46,.48,1.42,cConc,stone)
 for(let i=0;i<7;i++)B(-9.0+i*3.0,-4.80,21.94,.30,1.72,.34,cTrim,roof)

 // 3. 左翼（4层主体，x-21..-9.5, z-4..+15.6，顶高16.85）+ 圆柱形蓝玻璃楼梯间
 B(-16.1,5.6,.65,9.8,19.2,16.20,cWall,stone)
 B(-16.1,5.6,16.85,9.0,18.4,.20,cRoof,roof)
 B(-20.82,5.6,16.85,.44,19.2,.72,cTrim,cornice)
 B(-20.82,5.6,17.57,.50,19.3,.12,cTrim,roof)
 // 左翼内侧长内廊（面向中庭 +x，x-11.2..-9.5）
 for(let f=0;f<4;f++){
  let fy=4.65+f*3.90
  B(-10.35,4.2,fy,1.82,16.4,.32,cTrim,cornice)
  if(f<3){
   B(-9.62,4.2,fy+.32,.28,16.0,1.00,cWallShade,stone)
   B(-9.62,4.2,fy+1.32,.34,16.1,.10,cTrim,cornice)
  }
  for(let k=0;k<2;k++)B(-11.12,.2+k*7.8,fy-3.42,.24,6.8,2.65,cWin,sash,.22+((f*2+k*3)%5)*.14)
 }
 for(let pz of [-2.4,1.8,6.0,10.2])B(-9.76,pz,.65,.48,.48,16.20,cConc,stone)
 // 左翼屋顶构架（沿内廊上空 y16.85..18.55）
 B(-9.76,4.2,18.08,.40,16.6,.42,cTrim,cornice)
 B(-11.10,4.2,18.08,.40,16.6,.42,cTrim,cornice)
 B(-9.76,4.2,18.50,.46,16.7,.10,cTrim,roof)
 for(let pz of [-2.4,1.8,6.0,10.2]){
  B(-9.76,pz,16.85,.42,.42,1.24,cConc,stone)
  B(-10.43,pz,18.14,1.65,.30,.32,cTrim,roof)
 }

 // 左前微高退台体块（衔接圆柱楼梯间，4.5层，顶高18.65）
 B(-12.5,14.1,.65,6.0,4.8,18.00,cWall,stone)
 B(-12.5,14.1,18.65,5.3,4.2,.20,cRoof,roof)
 B(-12.5,16.32,18.65,6.1,.42,.68,cTrim,cornice)
 B(-12.5,16.32,19.33,6.2,.48,.12,cTrim,roof)
 B(-9.68,14.1,18.65,.42,4.8,.68,cTrim,cornice)
 // 左前退台正面横带与退凹方窗
 for(let f=0;f<4;f++){
  let fy=1.25+f*3.90
  B(-12.5,16.58,fy+3.35,6.2,.30,.24,cTrim,cornice)
  for(let dx of [-1.45,1.45])B(-12.5+dx,16.56,fy+.55,2.10,.24,2.45,cWin,sash,.25+((f+dx>0?2:0)%4)*.15)
 }
 B(-9.52,14.1,.65,.36,4.8,18.00,cConc,stone)
 for(let f=0;f<4;f++)B(-9.42,14.1,1.85+f*3.90,.24,2.8,2.45,cWin,sash,.30+(f%3)*.18)

 // 局部圆柱形蓝玻璃楼梯间（位于左前外角 cx-17.1, cz15.1, 半径3.85，不超x-21与z+19）
 const dCx=-17.1,dCz=15.1,dA0=-.54*PI,dA1=.18*PI,dN=7
 drumArc(dCx,dCz,3.22,.46,.65,16.95,dN,dA0,dA1,cGlassDeep,0,null)
 drumArc(dCx,dCz,3.80,.36,.65,4.00,dN,dA0,dA1,cConc,stone,null)
 for(let f=0;f<3;f++){
  let fy=4.95+f*3.90
  drumArc(dCx,dCz,3.76,.26,fy,3.55,dN,dA0,dA1,cGlass,curtain,i=>.28+((i*2+f*3)%5)*.13)
 }
 for(let fy of [4.62,8.52,12.42,16.32])drumArc(dCx,dCz,3.90,.42,fy,.36,dN,dA0,dA1,cTrim,cornice,null)
 drumArc(dCx,dCz,3.86,.38,16.68,1.18,dN,dA0,dA1,cWall,stone,null)
 drumArc(dCx,dCz,3.90,.44,17.86,.14,dN,dA0,dA1,cTrim,roof,null)
 for(let i=0;i<=dN;i++){
  let t=dA0+(dA1-dA0)*i/dN
  B(dCx+sin(t)*3.88,dCz+cos(t)*3.88,4.65,.14,.26,11.95,cAlu,0,0,t)
 }
 // 圆柱楼梯间顶部平盖
 B(dCx+.45,dCz-.35,17.48,5.6,5.6,.22,cRoof,roof)
 B(dCx-1.15,dCz+1.15,17.48,3.6,3.6,.22,cRoof,roof)

 // 4. 右翼（4-5层错落，x+9.5..+21, z-4..+10.5，顶高17.65）+ 裸混凝土方塔 + 右前二层低裙房
 B(16.1,3.25,.65,9.8,14.5,17.00,cWall,stone)
 B(16.1,3.25,17.65,9.0,13.7,.20,cRoof,roof)
 B(20.82,3.25,17.65,.44,14.5,.72,cTrim,cornice)
 B(20.82,3.25,18.37,.50,14.6,.12,cTrim,roof)
 // 右翼内侧长内廊（面向中庭 -x，x+9.5..+11.2）
 for(let f=0;f<4;f++){
  let fy=4.65+f*3.90
  B(10.35,2.6,fy,1.82,13.2,.32,cTrim,cornice)
  if(f<3){
   B(9.62,2.6,fy+.32,.28,12.8,1.00,cWallShade,stone)
   B(9.62,2.6,fy+1.32,.34,12.9,.10,cTrim,cornice)
  }
  for(let k=0;k<2;k++)B(11.12,-.5+k*6.4,fy-3.42,.24,5.4,2.65,cWin,sash,.26+((f*3+k)%5)*.14)
 }
 for(let pz of [-2.4,1.2,4.8,8.4])B(9.76,pz,.65,.48,.48,17.00,cConc,stone)
 // 右翼顶部与前檐屋顶构架（沿方塔外侧向东延展，呼应实拍右上构架）
 B(18.4,10.25,18.95,5.4,.42,.44,cTrim,cornice)
 B(18.4,10.25,19.39,5.5,.48,.10,cTrim,roof)
 B(18.4,8.65,18.95,5.4,.42,.44,cTrim,cornice)
 for(let px of [16.2,18.4,20.6]){
  B(px,10.25,17.65,.44,.46,1.32,cConc,stone)
  B(px,9.45,19.02,.32,1.95,.34,cTrim,roof)
 }
 // 右翼临前小立面 (z10.5, x15.8..21.0, y9.4..17.65)
 for(let f=2;f<4;f++){
  let fy=1.25+f*3.90
  B(18.4,10.56,fy+.65,4.2,.24,2.55,cWin,sash,.32+f*.14)
  B(18.4,10.60,fy+3.35,5.2,.30,.24,cTrim,cornice)
 }

 // 标志性裸混凝土方塔（位于右前主视觉位，x+9.4..+15.8, z+9.2..+16.4，总高23.3）
 B(12.6,12.8,.65,6.4,7.2,21.65,cConc,stone)
 B(12.6,12.8,22.30,6.05,6.85,.32,cDark,screenWall)
 B(12.6,12.8,22.62,6.76,7.56,.54,cTrim,cornice)
 B(12.6,12.8,23.16,6.84,7.64,.14,cRoof,roof)
 // 裸混凝土方塔水平模缝线脚（清晰呈现清水混凝土分块）
 for(let fy of [4.65,8.55,12.45,16.35,20.25])B(12.6,12.8,fy,6.52,7.32,.14,cConcDark,cornice)
 // 方塔正面与中庭侧竖向狭长窗洞与顶部小方窗（实拍典型细部）
 for(let f=0;f<5;f++){
  let fy=1.65+f*3.90
  B(11.4,16.44,fy,1.05,.20,2.55,cGlassDeep,curtain,.22+(f%3)*.18)
  B(14.1,16.44,fy+.45,.88,.20,1.65,cGlassDeep,sash,.18+(f%4)*.15)
  B(9.36,12.8,fy,.20,1.25,2.55,cGlassDeep,curtain,.25+((f+1)%3)*.18)
 }
 // 方塔四角微微凸出的清水混凝土竖肋
 for(let sx of duo)for(let sz of duo)B(12.6+sx*3.08,12.8+sz*3.48,.65,.34,.34,21.65,cTrim,stone)

 // 右前二层低体块裙房（实拍中位于方塔右侧、亭子后方的深灰框体量，x+15.8..+21.0, z+10.5..+18.8）
 B(18.4,14.65,.65,5.2,8.3,8.60,cConcDark,stone)
 B(18.4,14.65,9.25,4.6,7.7,.18,cRoof,roof)
 B(18.4,18.60,9.25,5.3,.42,.56,cTrim,cornice)
 B(18.4,18.60,9.81,5.4,.48,.12,cTrim,roof)
 B(20.80,14.65,9.25,.42,8.3,.56,cTrim,cornice)
 B(18.4,18.84,1.35,3.8,.22,2.95,cGlassDeep,curtain,.55)
 B(18.4,18.84,5.25,3.8,.22,2.95,cGlass,curtain,.42)
 B(18.4,18.90,4.55,5.2,.30,.32,cTrim,cornice)
 B(21.04,14.65,1.35,.22,6.4,2.95,cGlassDeep,curtain,.48)
 B(21.04,14.65,5.25,.22,6.4,2.95,cGlass,curtain,.36)
 B(21.10,14.65,4.55,.30,8.3,.32,cTrim,cornice)

 // 5. 西侧、东侧及背面立面完整建筑细部
 // 西侧外立面 (-x, x-21.0, z-19..+13.5)
 at(-21.0,-2.8,-H,()=>{
  for(let f=0;f<4;f++){
   let fy=4.65+f*3.90
   B(0,.18,fy,32.2,.34,.24,cTrim,cornice)
   for(let b=0;b<3;b++){
    let bx=-10.2+b*10.2
    B(bx,.10,fy-3.35,8.4,.22,2.55,cWin,sash,.18+((f*2+b)%5)*.14)
   }
  }
  // 西侧后段第5层延伸窗带
  B(-8.6,.10,17.20,13.6,.22,2.55,cWin,sash,.34)
  B(-8.6,.18,20.25,15.0,.34,.24,cTrim,cornice)
  for(let px of [-15.2,-5.1,5.1,15.2])B(px,.16,.65,.54,.36,px<-1?19.8:16.2,cConc,stone)
  acUnits(-13.8,.38,1.5,3,3.9)
 })

 // 东侧外立面 (+x, x+21.0, z-19..+10.5)
 at(21.0,-4.25,H,()=>{
  for(let f=0;f<4;f++){
   let fy=4.65+f*3.90
   B(0,.18,fy,29.4,.34,.24,cTrim,cornice)
   for(let b=0;b<3;b++){
    let bx=-9.4+b*9.4
    B(bx,.10,fy-3.35,7.8,.22,2.55,cWin,sash,.22+((f+b*2)%5)*.14)
   }
  }
  // 东侧后段第5层延伸窗带
  B(7.2,.10,17.20,13.6,.22,2.55,cWin,sash,.38)
  B(7.2,.18,20.25,15.0,.34,.24,cTrim,cornice)
  for(let px of [-14.2,-4.7,4.7,14.2])B(px,.16,.65,.54,.36,px>0?19.8:17.0,cConc,stone)
  // 东侧次入口与小雨棚
  B(-2.0,.12,.65,3.2,.24,3.45,cGlassDeep,curtain,.62)
  B(-2.0,.72,4.15,4.4,1.55,.32,cConc,cornice)
  acUnits(12.8,.38,1.5,3,3.9)
 })

 // 背面北侧立面 (-z, z-19.0, 宽42, 5层)
 at(0,-19.0,PI,()=>{
  for(let f=0;f<5;f++){
   let fy=4.65+f*3.90
   B(0,.18,fy,42.2,.36,.24,cTrim,cornice)
   for(let b=0;b<4;b++){
    let bx=-14.7+b*9.8
    if(f===0&&(b===1||b===2))continue
    B(bx,.10,fy-3.35,8.0,.22,2.55,cWin,sash,.16+((f*3+b)%5)*.14)
   }
  }
  for(let px of [-19.6,-9.8,0,9.8,19.6])B(px,.16,.65,.58,.38,19.80,cConc,stone)
  // 背面居中次入口玻璃厅与挑棚
  B(0,.12,.65,9.6,.24,3.75,cGlassDeep,curtain,.58)
  B(0,.88,4.45,11.2,1.85,.36,cConc,cornice)
  B(0,.88,4.81,11.3,1.92,.10,cTrim,roof)
  acUnits(-16.5,.38,1.5,3,3.9)
  acUnits(16.5,.38,1.5,3,3.9)
 })

 // 6. 屋顶退后电梯机房与采光带（顶高22.6，不抢方塔高度）
 B(-9.2,-13.6,20.65,7.4,5.2,1.85,cWallShade,stone)
 B(-9.2,-13.6,22.50,7.7,5.5,.16,cRoof,roof)
 B(-9.2,-10.95,21.05,4.6,.14,1.15,cDark,screenWall)
 B(8.5,-13.2,20.65,9.2,3.4,.95,cConc,cornice)
 B(8.5,-13.2,21.60,8.6,2.8,.16,cGlass,curtain,.32)
}

// 东区体育馆：宽46深43，大跨平顶米白门框墙，左侧高通透玻璃幕墙，右侧向内大红砖台阶廊、悬空浅色方格采光顶，石墙竖排「体育馆」，台阶最远z31，顶高21.6
function eastGymHall(){
 const cStone=0xe4dac6,cStoneLight=0xeee6d6,cStoneDark=0xcfc4ae
 const cBrick=0xb45a3e,cBrickDark=0x984931,cStepStone=0xd6cebf
 const cGlass=0x3c5d72,cGlassDeep=0x263f4e,cSkyGlass=0x8bb0c2
 const cAlu=0x525c64,cRoof=0x8d959c,cRoofRib=0xa9b1b8
 const cSign=0x452d1d,cHedge=0x5a7d42

 // 地面树障覆盖：46x43主体 + 右侧台阶石墙与前部踏步区（最远z31）
 cover(0,0,46.4,43.4)
 cover(11.8,26.2,23.6,9.8)
 cover(-11.0,22.6,24.4,2.8)

 // 1. 场馆主体（拆分为后部主体与左前体块，为右侧大红砖台阶门廊留出真实内凹空间）
 // 后部全宽大跨主厅 (x-23..+23, z-21.5..+14.5)
 B(0,-3.5,0,46.2,36.2,.85,cStoneDark,stone)
 B(0,-3.5,.85,46.0,36.0,18.65,cStone,stone)
 // 左前通透玻璃幕墙背腔与上部檐墙 (x-23..+2.2, z+14.5..+21.5)
 B(-10.4,18.0,0,25.4,7.2,.85,cStoneDark,stone)
 B(-10.4,17.75,.85,24.8,6.5,14.95,0x253540)
 B(-10.4,18.0,15.80,25.2,7.0,3.70,cStone,stone)
 B(-22.0,18.0,.85,2.0,7.0,18.65,cStone,stone)
 // 右前架空入口门厅平台基座 (x+2.2..+22.8, z+14.5..+18.4, 高4.80)
 B(12.5,16.45,0,20.6,3.9,4.80,cStoneDark,stone)
 B(14.1,16.45,4.80,14.8,4.0,.16,cBrick,fired)

 // 2. 标志性大跨平顶米白门框墙（横贯46米，右侧大力挑出至z26.4，顶高21.2）
 // 左侧幕墙上方米白门框梁 (x-23.2..+3.0, z+21.0..+23.0, y16.0..20.85)
 B(-10.1,22.0,16.00,26.2,2.0,4.85,cStone,stone)
 B(-10.1,22.0,20.85,26.4,2.16,.34,cStoneLight,roof)
 // 左上门框梁暗槽与韵律小方百叶窗洞（呼应实拍顶梁节奏）
 B(-10.1,23.02,16.80,25.8,.06,.10,cStoneDark)
 for(let i=0;i<8;i++)B(-20.4+i*3.05,23.02,17.65,1.25,.14,1.20,cAlu,screenWall)
 // 左侧米白竖框边柱 (x-23.2..-21.2, z+21.0..+22.9)
 B(-22.2,21.95,0,2.0,1.9,16.00,cStone,stone)
 B(-22.2,22.92,8.0,2.02,.06,.10,cStoneDark)
 // 右侧挑出米白大跨门框横梁（悬挑覆盖方格采光顶与红砖台阶，z+24.2..+26.4）
 B(13.1,25.30,16.40,20.2,2.2,4.50,cStone,stone)
 B(13.1,25.30,20.90,20.4,2.36,.34,cStoneLight,roof)
 B(13.1,26.42,18.65,20.0,.06,.10,cStoneDark)
 // 门框转折连接段与右侧顶纵梁（闭合门框立体厚重感）
 B(3.0,23.65,16.00,1.5,3.5,4.85,cStone,stone)
 B(3.0,23.65,20.85,1.65,3.66,.34,cStoneLight,roof)
 B(22.2,19.90,16.40,2.0,11.2,4.50,cStone,stone)
 B(22.2,19.90,20.90,2.16,11.4,.34,cStoneLight,roof)

 // 右前门框斜向米白巨柱（8级像素收分斜柱，从z27.2升至z25.3支撑挑梁）
 for(let i=0;i<8;i++){
  let py=.50+i*1.99,pz=27.25-i*.27
  B(22.1,pz,py,2.02,2.30,2.03,cStone,stone)
 }
 B(22.1,27.35,0,2.24,2.55,.55,cStoneDark,stone)

 // 3. 左侧高通透玻璃幕墙 (x-21.2..+2.2, z21.35, y0.85..15.80)
 for(let c=0;c<4;c++){
  let gx=-18.275+c*5.85
  for(let r=0;r<3;r++){
   let gy=.95+r*4.92,vv=.28+((c*3+r*2)%5)*.12
   B(gx,21.36,gy,5.68,.26,4.78,cGlass,curtain,vv)
  }
 }
 // 幕墙深灰竖向立挺与横向窗档
 for(let i=0;i<=8;i++)B(-21.2+i*2.925,21.54,.85,.15,.32,15.00,cAlu)
 for(let ty of [.88,3.86,6.84,9.82,12.80,15.78])B(-9.5,21.54,ty,23.45,.28,.16,cAlu)
 // 玻璃幕墙后隐约可见的楼层反梁与前部低石台
 for(let ly of [5.4,10.6])B(-9.5,20.92,ly,23.2,.45,.36,cStoneDark)
 B(-9.5,22.55,0,24.2,2.15,.52,cStepStone,stone)
 B(-9.5,23.75,0,24.4,.42,.26,cStoneDark,stone)

 // 4. 楼梯左侧米白石墙体块与竖排三个中文字「体育馆」(x+2.2..+7.4, 前墙z24.40)
 B(4.8,22.80,0,5.2,3.20,12.10,cStone,stone)
 B(4.8,18.85,0,5.2,4.70,13.15,cStone,stone)
 B(4.8,22.80,12.10,5.32,3.30,.18,cStoneLight,roof)
 B(4.8,18.85,13.15,5.32,4.80,.18,cStoneLight,roof)
 // 石墙正面水平石材分缝与底部小暗门洞
 for(let sy of [2.8,5.6,8.4,10.8])B(4.8,24.42,sy,5.12,.04,.06,cStoneDark)
 B(6.1,24.30,.45,1.25,.24,2.15,cGlassDeep,screenWall)
 // 竖排正楷/书法「体育馆」三字（清晰立于楼梯左侧石墙正面）
 lettering(4.32,24.44,7.60,'体育馆',5.85,1.56,cSign,true,false,true)

 // 5. 悬空浅色方格采光顶（位于右前门框大梁下方，x+6.8..+21.2, z+14.8..+24.6, y14.8..16.2）
 for(let i=0;i<5;i++)B(7.0+i*3.50,19.75,14.80,.42,9.85,1.18,cStoneLight,cornice)
 for(let j=0;j<5;j++)B(14.0,15.0+j*2.375,14.80,14.42,.42,1.18,cStoneLight,cornice)
 // 方格顶面浅色半透采光玻璃与吊挂连杆、筒灯
 B(14.0,19.75,15.98,14.1,9.5,.16,cSkyGlass,pane,.36)
 for(let sx of [7.6,20.4])for(let sz of [15.4,24.2])B(sx,sz,16.05,.24,.24,.55,cAlu)
 for(let lx of [10.5,17.5])for(let lz of [17.4,22.1])B(lx,lz,14.76,.46,.46,.06,0xfff2cf,bulb,.82)

 // 6. 右侧向内的大红砖台阶廊与前部石阶（最远至z31.0）
 // 前部四级宽浅石阶 (z29.0..31.0, 宽22.0)
 for(let i=0;i<4;i++){
  let sh=.60-i*.15,sz=29.25+i*.50
  B(12.0,sz,0,22.0,.52,sh,i%2?cStoneDark:cStepStone,stone)
 }
 B(12.0,28.30,0,22.0,1.44,.60,cStepStone,stone)
 // 十二级向内攀升的大红砖宽台阶 (x+7.5..+20.5, z27.6向内升至z18.2, y0.60..4.80)
 for(let i=0;i<12;i++){
  let sh=.95+i*.35,sz=27.21-i*.783
  B(14.0,sz,0,13.0,.82,sh,i%2?cBrickDark:cBrick,fired)
 }
 // 台阶右侧红砖阶梯花坛与低绿植、以及右翼侧踏步延伸（贴合实拍右下）
 for(let i=0;i<4;i++){
  let ph=1.25+i*.85,pz=26.6-i*2.15
  B(21.45,pz,0,1.95,2.20,ph,cBrick,fired)
  B(21.45,pz,ph,2.05,2.24,.12,cStoneDark,cornice)
  if(i<3)B(21.45,pz,ph+.12,1.35,1.55,.46,cHedge,leaf)
 }
 // 台阶两侧与居中金属扶手（阶梯状像素斜栏）
 for(let rx of [7.85,14.0,20.15]){
  for(let k=0;k<4;k++){
   let hy=1.55+k*1.05,hz=26.4-k*2.35
   B(rx,hz,hy-1.05,.10,.10,1.08,cAlu)
   B(rx,hz-.35,hy,.10,2.45,.10,cAlu)
  }
 }

 // 上部内凹入口玻璃门厅（z14.6, y4.80..15.20，深藏于采光顶之下）
 for(let b=0;b<4;b++){
  let bx=9.05+b*3.30
  B(bx,14.62,4.95,3.16,.26,4.85,cGlassDeep,curtain,.76)
  B(bx,14.62,10.05,3.16,.26,4.85,cGlass,curtain,.48)
 }
 for(let i=0;i<=4;i++)B(7.4+i*3.30,14.80,4.80,.18,.34,10.30,cAlu)
 for(let ty of [9.85,14.95])B(14.0,14.80,ty,13.4,.32,.20,cAlu)
 // 门厅上方挑檐吊顶与暖色门灯
 B(14.0,15.65,15.05,13.6,2.10,.30,cStoneDark,cornice)
 for(let lx of [10.0,14.0,18.0])B(lx,15.75,14.99,.44,.44,.06,0xfff3d0,bulb,.9)

 // 7. 西、东、北三向完整立面（大跨体育馆韵律壁柱、高侧采光窗带与疏散出口）
 // 西侧立面 (-x, x-23.0, z-21.5..+14.5)
 at(-23.0,-3.5,-H,()=>{
  for(let i=0;i<8;i++)B(-16.8+i*4.8,.22,.85,.82,.56,18.65,cStoneLight,stone)
  B(0,.26,9.45,36.2,.44,.38,cStoneLight,cornice)
  B(0,.28,18.75,36.4,.52,.78,cStoneLight,cornice)
  for(let i=0;i<7;i++){
   let bx=-14.4+i*4.8
   B(bx,.12,12.20,3.85,.24,4.25,cGlass,curtain,.22+(i%4)*.14)
   B(bx,.12,2.10,3.65,.24,3.85,i===3?cAlu:cGlassDeep,i===3?screenWall:sash,.30+(i%3)*.15)
  }
  // 西侧次入口雨棚
  B(4.8,.85,5.95,6.4,1.80,.36,cStoneLight,cornice)
  B(4.8,.85,6.31,6.5,1.88,.10,cStoneLight,roof)
 })

 // 东侧立面 (+x, x+23.0, z-21.5..+14.5)
 at(23.0,-3.5,H,()=>{
  for(let i=0;i<8;i++)B(-16.8+i*4.8,.22,.85,.82,.56,18.65,cStoneLight,stone)
  B(0,.26,9.45,36.2,.44,.38,cStoneLight,cornice)
  B(0,.28,18.75,36.4,.52,.78,cStoneLight,cornice)
  for(let i=0;i<7;i++){
   let bx=-14.4+i*4.8
   B(bx,.12,12.20,3.85,.24,4.25,cGlass,curtain,.25+((i+2)%4)*.14)
   B(bx,.12,2.10,3.65,.24,3.85,i===4?cAlu:cGlassDeep,i===4?screenWall:sash,.34+(i%3)*.15)
  }
  // 东侧辅助出入口与小雨棚
  B(-4.8,.85,5.95,6.4,1.80,.36,cStoneLight,cornice)
  B(-4.8,.85,6.31,6.5,1.88,.10,cStoneLight,roof)
 })

 // 背面北立面 (-z, z-21.5, 宽46)
 at(0,-21.5,PI,()=>{
  for(let i=0;i<9;i++)B(-21.6+i*5.4,.22,.85,.84,.56,18.65,cStoneLight,stone)
  B(0,.26,9.45,46.2,.44,.38,cStoneLight,cornice)
  B(0,.28,18.75,46.4,.52,.78,cStoneLight,cornice)
  for(let i=0;i<8;i++){
   let bx=-18.9+i*5.4
   B(bx,.12,12.20,4.35,.24,4.25,cGlass,curtain,.20+(i%4)*.14)
   if(i<2||i>5)B(bx,.12,2.10,4.10,.24,3.65,cGlassDeep,sash,.28+(i%3)*.16)
  }
  // 背面居中运动员与器材出入口、雨棚及低踏步
  B(0,.14,.85,10.2,.26,4.25,cGlassDeep,curtain,.52)
  for(let dx of [-5.4,5.4])B(dx,.16,.85,1.2,.28,4.25,cAlu,screenWall)
  B(0,.92,5.25,13.6,1.95,.40,cStoneLight,cornice)
  B(0,.92,5.65,13.7,2.02,.10,cStoneLight,roof)
  B(0,.62,0,12.4,1.35,.42,cStepStone,stone)
  acUnits(-16.2,.42,1.6,2,3.6)
  acUnits(16.2,.42,1.6,2,3.6)
 })

 // 8. 大跨平顶屋面、女儿墙与中央高起桁架采光顶（总高约21.6米）
 B(0,-3.5,19.50,45.2,35.2,.24,cRoof,roof)
 B(-10.4,17.7,19.50,24.4,6.6,.24,cRoof,roof)
 // 四周女儿墙与压顶
 B(0,-21.25,19.50,46.2,.52,.92,cStoneLight,cornice)
 B(0,-21.25,20.42,46.3,.58,.12,cStoneLight,roof)
 for(let s of duo){
  B(s*22.75,-3.5,19.50,.52,36.0,.92,cStoneLight,cornice)
  B(s*22.75,-3.5,20.42,.58,36.1,.12,cStoneLight,roof)
 }
 B(-22.75,18.0,19.50,.52,7.2,.92,cStoneLight,cornice)
 B(-22.75,18.0,20.42,.58,7.3,.12,cStoneLight,roof)

 // 中央大跨屋盖加高体量与横向结构钢肋（结合航拍平顶大跨体量，顶高21.62）
 B(0,-3.8,19.74,35.2,25.6,1.18,cStoneDark,stone)
 B(0,-3.8,20.92,34.6,25.0,.24,cRoof,roof)
 for(let i=0;i<7;i++)B(0,-14.6+i*3.6,21.16,35.4,.52,.42,cRoofRib,roof)
 // 加高屋盖东西侧连续高窗带与后侧屋顶排风百叶箱
 for(let s of duo)B(s*17.64,-3.8,19.96,.18,22.4,.74,cGlass,curtain,.24)
 for(let s of duo){
  B(s*15.5,-17.8,19.74,4.8,3.2,1.15,cStoneDark,screenWall)
  B(s*15.5,-17.8,20.89,5.0,3.4,.14,cRoof,roof)
 }
}

// 夏润楼的灰砖、铜绿色坡屋面和阁楼气窗。
function summerHouse(w,d){
 const grey=0x827d76,slateGreen=0x8fb8a9,copper=0x71a293,redBrick=0xb26543
 const trim=0xd8d4be,shadow=0x574c42,sill=0xbeb6a1,win=0x456068
 const h=8.64
 cover(0,0,w,d)
 B(0,0,0,w+.41,d+.41,.91,0x81786e,stone)
 B(0,0,.78,w,d,h-.78,grey,fired)
 edges(w,d,(l,i)=>{
  B(0,.08,4.24,l+.31,.27,.19,0x6d5e4d,fired)
  B(0,.11,8.21,l+.3,.31,.29,trim,6)
  for(let s of duo)B(s*(l/2-.42),.16,.13,.111,.136,8.29,0xafb8a5)
  lineOf(i%2?3:4,l-1.23,(x,dx,j)=>{
   if(i===0&&j<2)return
   for(let k=0;k<2;k++){
    let b=1.45+k*3.69
    B(x,.068,b,1.61,.22,2.19,shadow)
    B(x,.182,b+.093,1.42,.116,2.03,win,sash,.14+.17*((i+j+k)%5))
    B(x,.22,b-.086,1.87,.39,.145,sill,6)
    B(x,.17,b+2.2,1.76,.28,.186,redBrick,fired)
    B(x,.17,b+2.38,.92,.28,.09,redBrick,fired)
   }
   if(i===1&&j===1)B(x+1.29,.43,4.61,1.32,.76,.88,0xd1cebc,condenser)
  })
 })
 hip(w+1.38,d+1.39,h+.34,4.16,slateGreen,.36,9)
 at(-w*.221,d*.5-.4,0,()=>{
  B(0,0,0,6.49,3.73,8.51,0x817a72,fired)
  for(let x of [-1.43,1.43]){
   B(x,1.933,4.97,1.79,.23,2.32,shadow)
   B(x,2.05,5.1,1.54,.14,2.16,win,sash,.55+x*.12)
   B(x,2.09,4.88,2.11,.44,.16,sill,6)
   B(x,2.06,7.29,2,.29,.21,redBrick,fired)
   B(x,2.06,7.49,1.17,.29,.12,redBrick,fired)
  }
  B(.83,2.05,.31,2.22,.41,3.05,0x55402f)
  B(.83,2.28,1.81,1.89,.11,1.26,0x4e6661,sash,.26)
  B(.8,2.61,3.53,4.68,1.92,.26,copper,6)
  at(.86,2.11,0,()=>steps(3.47,1.47,.58,3,sill))
  B(0,0,8.31,6.97,4.33,.33,trim,6)
  hip(7.42,5.33,8.98,1.83,slateGreen,.88,6)
  B(0,-.67,9.96,3.63,2.44,1.32,copper,stone)
  B(0,.59,10.13,2.73,.13,.87,0x547168,screenWall)
  hip(4.32,3.48,11.27,1.42,slateGreen,.21,6)
 })
 for(let s of duo){
  B(s*4.86,-1.85,9.29,.94,1.09,3.49,grey,fired)
  B(s*4.86,-1.85,12.69,1.23,1.34,.26,sill,6)
 }
}

// 西侧教学楼群的院落轮廓以手绘图为准。窗距和设备采用同一片区的典型尺寸。
function westScienceCourt(physics){
 const cream=physics?0xe2d5bd:0xece8db,frame=physics?0x965b45:0xa55240
 const shade=physics?0xc5ae91:0xb4a698,glass=physics?0x456773:0x496379,tile=physics?0x67625e:0x735e54
 const floorH=physics?4.08:3.88,h=5*floorH+.68
 const w=physics?79:78,d=physics?43:34,b=physics?12:10
 const end=physics?-1:1,cross=physics?-7.14:7.21
 function bar(len,dep,height,door=false,cap=false){
  cover(0,0,len,dep)
  B(0,0,0,len+.18,dep+.18,.78,0x8f8378,stone)
  B(0,0,.68,len,dep,height-.68,physics?cream:frame,physics?stone:fired)
  edges(len,dep,(l,i)=>{
   const primary=i===0,side=i%2,count=max(2,round(l/(physics?4.67:4.08)))
   let step=(l-1.4)/count
   if(side){
    B(0,.092,.79,l-.55,.25,height-.89,frame,fired)
    for(let s of duo){
     B(s*1.68,.28,1.33,1.24,.27,height-2.18,glass,curtain,.34)
     for(let j=1;j<5;j++)B(s*1.68,.47,j*floorH+.68,1.32,.11,.67,cream,6)
    }
    B(0,.38,height-.28,l+.67,.89,.31,cream,6)
    return
   }
   for(let j=0;j<5;j++){
    const y=j*floorH+.68
    if(!physics){
     B(0,.092,y+.31,l-2.21,.23,3.15,cream,stone)
     B(0,.28,y+.92,l-2.31,.29,2.19,glass,sash,.18+j*.12)
     B(0,.3,y+3.51,l-.11,.56,.23,0xd9cfbd,6)
    }
    lineOf(count,l-1.4,(x,dx,k)=>{
     if(door&&primary&&abs(x)<5.21&&j<2)return
     let seed=((k*7+11*j)%17)/17
     if(physics){
      B(x,.13,y+.68,dx*.72,.29,2.64,0xb2a391,stone)
      B(x,.29,y+.87,dx*.64,.19,2.41,glass,sash,seed)
      B(x,.36,y+.61,dx*.78,.46,.18,0xd7c6ad,6)
      if(j>1&&(k*3+j)%9===2)B(x+1,.66,y-.38,1.24,.77,.81,0xe8e3d4,condenser)
     }else B(x+dx*.5,.38,y+.32,.53,.29,3.1,cream,stone)
    })
    if(physics&&primary)B(0,.18,y-.11,l+.16,.52,.24,0xc4ad90,6)
   }
   for(let k=0;k<=count;k++){
    let x=(k-count/2)*step
    if(door&&primary&&abs(x)<5.4)continue
    if(!k||k===count||k%(physics?2:3)===0){
     B(x,.47,.63,physics?1.18:.87,.63,height-.75,frame,fired)
     B(x,.76,1.13,.33,.26,height-2.08,physics?0xaf6b4f:0xb25c43,fired)
    }
   }
   if(door&&primary){
    B(0,.51,.36,11.06,1.18,floorH*2+.38,frame,fired)
    B(0,1.15,.57,9.45,.22,floorH*2-.46,glass,curtain,.44)
    B(0,1.36,.45,5.96,.27,3.54,0x354c58,sash,.62)
    B(0,2.21,3.79,11.85,4.25,.46,cream,6)
    B(0,2.21,4.23,11.98,4.31,.16,tile,5)
    for(let s of duo)B(s*5.03,3.53,.14,.49,.49,3.68,cream,stone)
    at(0,1.3,0,()=>steps(9.3,3.06,.49,4,0xbcb6ac))
   }
  })
  if(cap){
   B(0,0,height-.52,len+.69,dep+.72,.68,cream,6)
   hip(len+1.21,dep+1.17,height+.52,2.45,tile,.54,6)
  }else terrace(len,dep,height,frame,0x878384)
  if(!cap&&len>45){
   for(let s of duo){
    B(s*len*.311,0,height+.29,7.34,dep*.53,1.82,cream,stone)
    B(s*len*.311,0,height+2.09,7.86,dep*.56,.25,0x6f6860,6)
    B(s*len*.311,dep*.27,height+.53,4.55,.16,1.38,0x46535a,screenWall)
   }
   at(0,-.62,0,()=>solarTubes(len*.251,4),height+.29)
  }
 }
 for(let s of duo)at(0,s*(d-b)/2,s>0?0:PI,()=>bar(w,b,h,s===(physics?1:-1),physics))
 const gap=d-2*b
 at(end*(w-b)*.5,0,end*H,()=>bar(gap,b,h+.13,false,physics))
 at(cross,0,end*H,()=>bar(gap,b+.92,h+.84,false,physics))
 // 两院之间保留贯穿南北的实验楼翼。靠外的小院有上层连桥，首层通行。
 at(-end*(w*.5-3.61),0,-end*H,()=>{
  for(let s of duo){
   B(s*(gap*.5-.76),0,0,.89,5.94,5.34,cream,stone)
   B(s*(gap*.5-.76),0,0,1.19,6.06,.73,shade,stone)
  }
  B(0,0,4.98,gap+.11,5.94,.62,cream,6)
  B(0,0,5.57,gap,5.51,3.17,glass,curtain,.34)
  B(0,0,8.68,gap+.16,6.24,.46,cream,6)
  for(let s of duo)B(0,s*2.8,5.6,.72,.39,3.11,frame,fired)
 })
 for(let s of duo){
  const len=w/2-b/2-s*cross-b*.5,cx=cross+s*(len+b)*.5
  let [px,pz]=dot(cx,0)
  rect(px,pz,len,gap,'#c8bca4')
  rect(px,pz,len-5.4,gap-5.1,'#8fbe68',0,1.61)
 }
}

// Three different footprints along the walk from Wenxing Pavilion to Yifu Hall.
function hongYuanHall(){
 const plaster=0xe4dac6,red=0xa05743,stonework=0xa59786,grey=0x5c5c5c,glass=0x3d5666
 const h=19.26
 // The two deep end wings are joined through the middle, with open courts
 // on both sides. They are not a closed perimeter.
 for(let s of duo)at(s*18.35,0,0,()=>{
  cover(0,0,10.3,27.4)
  B(0,0,0,10.3,27.4,h,plaster,stone)
  B(0,0,0,10.45,27.53,.84,stonework,stone)
  edges(10.3,27.4,(l,j)=>{
   if(j%2){
    lineOf(6,25.8,(x,u,i)=>{
     if((j===1)===(s<0)&&(i===2||i===3))return
     for(let k=0;k<5;k++){
      B(x,.055,1.06+k*3.76,2.84,.19,2.01,glass,sash,((i*5+3*k)%13)/13)
      B(x,.129,.92+k*3.76,3.06,.34,.17,0xfef4d9,6)
     }
    })
   }else{
    B(s*2.17,.14,.74,3.76,.49,18.16,red,fired)
    for(let k=0;k<5;k++){
     B(-s*1.88,.04,1.32+k*3.74,2.23,.3,1.94,glass,sash,.198)
     B(s*2.17,.375,1.73+k*3.72,.76,.18,1.33,0x344b52,screenWall)
    }
    for(let a of duo)B(a*4.91,.17,.85,.58,.58,18.43,tint(plaster,.89),stone)
   }
  })
  frieze(10.3,27.4,h-.66,.47,0xfff3dd,stone)
  hip(11.45,28.69,h+.2,2.37,0x97513e,.13,6)
 })
 cover(0,0,26.4,10.8)
 B(0,0,0,26.46,10.75,18.64,red,fired)
 for(let s of duo)at(0,s*5.45,s===1?0:PI,()=>{
  for(let k=0;k<5;k++){
   let y=.54+k*3.62
   if(k===0){
    B(0,.12,.31,8.34,.54,4.1,stonework,stone)
    at(0,.51,0,()=>gateGlass(6.3,3.32),.32)
    for(let n of duo)B(n*4.03,1.43,.18,.54,.62,3.47,plaster,stone)
    B(0,1.13,3.62,9.3,3,.49,plaster,6)
    at(0,.77,0,()=>steps(9,3.2,.43,4))
   }
   for(let a of duo){
    let x=a*8.83
    B(x,.066,y+.48,7.7,.23,2.14,glass,sash,(k%3)*.37)
    B(x,.1,y+.32,8.11,.46,.19,0xf4efdf,6)
    B(x,.15,y+.46,.42,.32,2.29,plaster,stone)
   }
   if(k)B(0,.21,y+.2,6.49,.55,2.69,0x4d6b77,curtain,k===2?.92:.25)
  }
  for(let a of [-3.49,-1.16,1.16,3.49])B(a,.59,4.11,.32,.68,14.54,plaster,stone)
  wallSign(0,2.62,3.61,'鸿远楼',4.9,1.27,0x744837,0xf6dda8,false)
 })
 hip(26.51,12,18.81,2.03,grey,.092,5)
}
function zhiYuanHall(){
 const pale=0xf3e7d5,clay=0x985443,blue=0x40576a,h=15.92
 cover(0,0,48.7,20.8)
 B(0,0,.38,48.6,16.4,h-.38,pale,stone)
 B(0,0,0,48.82,16.63,.85,0x968778,stone)
 for(let s of duo){
  at(0,s*8.23,s===1?0:PI,()=>{
   for(let k=0;k<4;k++){
    let y=k*3.85
    for(let a of duo){
     let X=a*8.69
     B(X,.097,y+.52,7.71,.32,3.28,0xc7baa8,stone)
     B(X,.279,y+1.1,7.21,.21,2.15,blue,sash,(k+3)%4*.26)
     B(X,.457,y+.81,7.69,.56,.3,pale,6)
     B(X,.38,y+1,.46,.44,2.3,pale)
    }
    if(s<0)B(0,.06,y+1.1,6.75,.26,2.21,blue,sash,.05)
   }
  })
  at(s*18.45,0,0,()=>{
   B(0,0,0,11.64,20.8,16.26,clay,fired)
   edges(11.64,20.8,(l,i)=>{
    if(i%2&&((i===1)!==(s>0)))return
    lineOf(i%2?4:3,l-1.71,(x,u,j)=>{
     for(let k=0;k<4;k++){
      let y=1.02+k*3.84
      B(x,.04,y-.15,u*.71+.32,.29,2.6,pale,stone)
      B(x,.203,y,u*.71,.14,2.29,blue,sash,.115*((j+4*k)%9))
      B(x,.3,y-.2,u*.71+.54,.56,.24,0xf5e2c4,6)
     }
    })
   })
   frieze(11.64,20.8,15.74,.57,pale,6)
   hip(12.36,21.78,16.72,2.22,0x683e37,.08,6)
  })
 }
 hip(25.31,17.19,16.08,2.65,0x8f5142,.15,6)
 // A low portico and a full-height window over the half landings.
 at(0,9.98,0,()=>{
  B(0,0,.16,9.22,4.61,16.2,0xb17759,fired)
  B(0,2.48,4.11,6.34,.48,11.52,0x345667,curtain,.896)
  for(let x of [-3.24,-1.08,1.08,3.24])B(x,2.65,4.1,.22,.6,11.75,pale,stone)
  for(let y of [7.85,11.74,15.55])B(0,2.65,y,6.7,.34,.29,pale,6)
  at(0,2.45,0,()=>gateGlass(5.7,3.08),.5)
  at(0,2.52,0,()=>steps(9.46,3.33,.51,5))
  for(let a of duo)B(a*4.16,3.94,.21,.67,.52,3.79,pale,stone)
  B(0,3.65,3.89,10.74,3.33,.47,0xe2d0af,6)
  wallSign(0,5.39,3.44,'致远楼',4.1,1.23,0x843627,0xffdea3,false)
  hip(10.21,5.28,16.68,1.6,0x75453a,.57,4)
 })
}

function yiYuanHall(){
 const skin=0xe4e3d8,trim=0xd4c9b7,roof=0x695e59,brick=0xaf6a54,window=0x425a65
 // Three projecting bays interrupt the very long elevations. The two
 // connectors have walkways under the eaves and cool grey slate roofs.
 for(let s of duo){
  at(s*18.1,0,0,()=>{
   cover(0,0,15.4,14)
   B(0,0,0,15.44,14,15.73,skin,stone)
   for(let a of duo)at(0,a*7,a===1?0:PI,()=>{
    for(let j=0;j<4;j++){
     B(0,.059,j*3.86+.76,15.13,.22,2.7,window,sash,(j+2)%4*.28)
     B(0,.42,j*3.86+.63,15.22,.93,.33,0xf4ecde,6)
     B(0,.52,j*3.86+.36,15.29,.45,.3,trim,stone)
    }
    for(let x of [-5.68,-1.92,1.92,5.68])B(x,.67,.21,.43,.86,15.55,skin,stone)
   })
   hip(15.48,15.5,16.15,1.75,roof,.01,5)
  })
  at(s*31.31,0,0,()=>{
   cover(0,0,11.3,18)
   B(0,0,0,11.3,18,16.45,skin,stone)
   B(0,0,0,11.5,18.21,.77,0x908579,stone)
   edges(11.3,18,(w,i)=>{
    if(i%2){
     if((s===1)!==(i===1))return
     B(0,.06,.75,4.8,.21,15.52,0xcebea4,stone)
     for(let j=0;j<4;j++){
      B(0,.23,1+j*3.84,2.6,.23,2.35,window,sash,.62)
      for(let k of duo)B(k*5.85,.11,1.34+j*3.84,1.64,.26,1.91,window,sash,.16)
     }
    }else{
     for(let j=0;j<4;j++)lineOf(3,10.26,(x,u,n)=>{
      B(x,.062,j*3.84+1.13,2.14,.2,2.22,window,sash,(3*n+5*j)%9*.11)
      B(x,.157,j*3.84+.99,2.44,.39,.14,trim,6)
     })
     for(let a of duo)B(a*5.36,.089,.71,.44,.3,15.69,brick,fired)
    }
   })
   frieze(11.3,18,15.78,.33,brick)
   hip(12.53,19.08,16.92,2.04,roof,.42,5)
  })
 }
 cover(0,0,21,19.2)
 B(0,0,0,21,19.2,17.13,trim,stone)
 for(let s of duo)at(0,s*9.57,s===1?0:PI,()=>{
  for(let i of duo){
   B(7.17*i,.057,0,6.19,.35,16.93,skin,stone)
   for(let j=0;j<4;j++){
    B(7.17*i,.273,j*3.86+1.2,4.99,.22,2.33,window,sash,((j+i+3)%4)*.27)
    B(7.17*i,.37,j*3.86+1,5.16,.42,.26,trim,6)
   }
   B(i*3.9,.54,0,.99,1.3,17.49,brick,fired)
   B(i*3.9,1.26,.6,.36,.35,16.02,0xf3dec8,stone)
  }
  B(0,.312,4.01,6.98,.52,11.92,window,curtain,.92)
  for(let j of [-1,1])B(j*1.08,.6,4.01,.18,.37,11.92,skin)
  for(let j of [7.52,11.41,15.31])B(0,.6,j,6.95,.43,.73,skin,stone)
  at(0,.34,0,()=>gateGlass(6.65,3.56),.42)
  B(0,1.77,3.92,10.43,3.95,.48,skin,6)
  wallSign(0,3.69,3.8,'怡远楼',5.4,1.48,0x924435,0xf4ddac,false)
  at(0,.6,0,()=>steps(9.5,3.55,.47,4))
 })
 frieze(21,19.2,16.52,.44,skin,stone)
 at(0,0,H,()=>gable(20,21,17.25,2.94,skin,0x775650,0x967664,7))
}
function boYuanHall(){
 // Long pale classroom wing plus a return at the eastern stairwell.
 const c=0xebe6db,b=0xb2a698,cap=0x6a6462,g=0x394f5a
 cover(-6,-1.33,41,14.1)
 at(-6,-1.33,0,()=>{
  B(0,0,0,41,14.1,15.25,c,stone)
  B(0,0,0,41.18,14.29,.61,0x938980,stone)
  edges(41,14.1,(l,i)=>{
   if(i===1)return
   if(i===3){
    for(let j=0;j<4;j++)for(let x of [-2.21,2.21])B(x,.09,j*3.72+1.05,1.55,.29,1.95,g,sash,.3)
    return
   }
   lineOf(10,39,(x,u,n)=>{
    for(let k=0;k<4;k++){
     if(!k&&!i&&(n===5||n===6))continue
     B(x,.05,1.04+k*3.69,2.66,.22,2.19,g,sash,(n*3+2*k)%11*.09)
     B(x,.15,.91+k*3.69,2.94,.37,.17,0xfaf3e9,6)
    }
    if((i===2&&n%3===0)||(!i&&n===1))acUnits(x+1.48,.42,.85,4,3.69)
   })
   B(0,.073,14.72,41.15,.35,.45,b,stone)
  })
  at(0,0,H,()=>gable(14.48,41,15.41,2.32,c,cap,0xb0a18d,6))
 })
 at(20.39,.8,0,()=>{
  cover(0,0,11.9,22.45)
  B(0,0,0,11.9,22.45,16.49,0xcabcab,stone)
  edges(11.9,22.45,(l,i)=>{
   if(i===3)return
   if(i===1){
    for(let x of [-7.48,-2.53,2.53,7.48])for(let k=0;k<4;k++)B(x,.046,1.34+k*3.82,3.22,.29,2.06,g,sash,.125*k)
    return
   }
   B(0,.15,.61,8.4,.36,15.03,c,stone)
   for(let k=0;k<4;k++){
    B(0,.36,1.92+k*3.82,4.47,.33,1.96,0x455965,sash,.28)
    B(0,.46,1.74+k*3.82,4.89,.69,.23,0xfaf5ea,6)
   }
   for(let s of duo)B(3.77*s,.37,.62,.43,.67,14.75,0xb8ab97,stone)
  })
  hip(13.14,23.52,16.82,2.62,cap,.24,7)
 })
 at(-2.1,6,0,()=>{
  B(0,.09,0,8.15,1.21,3.81,0x928679,stone)
  at(0,.89,0,()=>gateGlass(5.76,3.05),.43)
  for(let s of duo)B(3.45*s,2.8,.35,.56,.54,3.23,c,stone)
  at(0,.92,0,()=>steps(8.3,3.43,.48,4))
  B(0,1.67,3.47,9.26,4.06,.37,c,6)
  wallSign(0,3.69,3.37,'博远楼',4.02,1.1,0x555958,0xefe7d1,false)
 })
}

function physicsAnnex(){
 const tile=0xd1cec4,frame=0xedeadd,clad=0x9b6651,gl=0x3b5362
 // Low entry block against the small stepped roof of the laboratory.
 cover(0,-1,27.6,17)
 at(0,-2.8,0,()=>{
  B(0,0,0,27.48,12.8,15.2,tile,stone)
  B(0,0,0,27.65,12.98,.94,0x7d736a,stone)
  edges(27.48,12.8,(l,i)=>{
   for(let k=0;k<4;k++){
    let y=k*3.66+.95
    if(i%2){
     B(1.1,.05,y+.49,2,.28,1.68,gl,sash,.21)
     B(-3.72,.11,y+.57,1.95,.36,1.8,0x596268,screenWall)
    }else{
     B(0,.046,y,26,.21,2.27,gl,sash,((2*k+i)%5)*.202)
     for(let j of [-8.21,-4.08,0,4.08,8.21])B(j,.16,y,.35,.52,2.35,frame)
     B(0,.17,y-.32,26.61,.64,.32,frame,6)
    }
   }
  })
  for(let s of duo){
   for(let k of [-1,1])B(s*13.1,k*6.22,.8,1.34,1.41,14.42,clad,fired)
   for(let j of [-2.7,-2.05,-1.4])B(s*13.87,j,.42,.42,.35,15.68,0xa2a6a0,6)
   at(s*7.67,0,0,()=>{
    B(0,0,15.52,5.8,4.0,1.69,0xb2b6b2,stone)
    for(let j of [-1,1]){
     B(j*1.5,0,17.17,2.31,2.52,.33,0x6e7879,screenWall)
     B(j*1.5,2.06,15.91,2.07,.32,1.07,0x606c70,screenWall)
    }
   })
  }
  terrace(27.58,12.96,15.38,frame,0x8f9394)
  for(let t of [-1.25,1.25]){
   B(t,-3.81,15.53,1.28,1.53,2.56,0x9ca1a1,6)
   B(t,-3.81,18,1.57,1.84,.25,0x5f6669,6)
  }
 })
 at(0,5.9,0,()=>{
  B(0,0,0,14.52,4.8,8.03,clad,fired)
  B(0,2.41,4.24,12.76,.3,2.68,gl,curtain,.72)
  for(let a of [-5.62,-3.97,3.97,5.62])B(a,2.62,.2,.61,.69,7.62,frame,stone)
  B(0,.05,7.8,15.54,5.95,.52,frame,6)
  at(0,2.61,0,()=>gateGlass(6.17,3.22),.44)
  at(0,2.67,0,()=>steps(8.13,2.71,.46,4))
  B(0,3.4,3.55,9.03,3.14,.46,0x55646b,6)
  wallSign(0,4.96,3.37,'激光实验室',6.34,1.02,0x494c4d,0xffedcc,false)
 })
}
function campusGym(){
 const c=0xf0e8d6,brick=0xa55f45,blue=0x385568,tile=0x755349
 cover(0,0,33,17.42)
 B(0,0,0,33,17.4,10.33,c,stone)
 B(0,0,0,33.21,17.52,2.05,brick,fired)
 for(let s of duo){
  at(0,8.7*s,s===1?0:PI,()=>{
   lineOf(7,32,(x,u,i)=>{
    B(x,.06,4.6,u-.66,.27,4.67,blue,curtain,(i%3)*.37)
    B(x,.17,6.84,u-.61,.42,.24,c)
    B(x,.18,4.39,u-.41,.56,.22,c,6)
    if(i<2||i>4)B(x,.1,2.74,u*.59,.32,.77,0x5d6761,screenWall)
   })
   verticalPiers(32,7,.02,10.05,.72,1.55,brick,fired)
   B(0,.32,9.83,33.89,1.35,.53,0xf5d9b9,6)
  })
  at(s*16.52,0,s*H,()=>{
   B(0,.078,6.48,10.81,.32,2.34,0x4d6168,screenWall)
   for(let x of [-5.35,-1.8,1.8,5.35])B(x,.25,6.36,.31,.52,2.59,c)
   for(let x of [-7.64,7.64])B(x,.23,0,.85,.84,10.05,brick,fired)
   B(0,.21,9.74,17.03,.35,.3,tile)
  })
 }
 at(0,0,H,()=>gable(18.2,33.26,10.33,3.18,0xe4d2ba,tile,0x9d6752,7))
 for(let x of [-9.52,0,9.52]){
  B(x,0,13.28,4.9,2.42,.83,0x4f5c5b,screenWall)
  B(x,0,14.02,5.72,3.1,.38,0xbdad95,6)
 }
 at(0,8.93,0,()=>{
  B(0,0,0,10.81,.72,4.49,0xbdab8c,stone)
  at(0,.37,0,()=>gateGlass(7.87,3.15),.38)
  at(0,.47,0,()=>steps(11.53,3.37,.41,3))
  for(let s of duo)B(5.4*s,1.52,.39,.55,.69,3.39,c,stone)
  B(0,1.49,3.61,12.66,3.57,.54,0xd7c5ab,6)
  wallSign(0,3.31,3.48,'体育馆',5.39,1.41,0x78513d,0xffe4b8,false)
 })
 at(7,-10.84,0,()=>{
  cover(0,0,14.8,5.41)
  B(0,0,0,14.8,5.41,5.33,c,stone)
  for(let x of [-4.5,0,4.5])B(x,-2.78,1.47,3.07,.25,2.07,blue,sash,.49)
  terrace(14.8,5.41,5.46,c,0x787e7a)
 })
}

// East refectory group. The orange belt courses, split strip windows and
// projecting glazed dining bay follow the renovation photographs.
function dongDining(id,name){
 const five=id==='e5',seven=id==='e7',four=id==='e4'
 const milk=0xf0eee7,clay=0xdd8659,apricot=0xe7a16f,gray=0x919392,tile=0xf2f1ed
 const glass=0x3d5558,stair=0x415c60,frame=0x727777
 const w=four?19.7:five?18.4:17.6,d=four?27:five?26:27.5,h=five?10:12.57
 const step=five?4.56:4.2,m=seven?-1:1
 cover(0,-.8,w,d)
 // Kitchens in the back, the long walls facing the lanes.
 at(0,-2.17,0,()=>{
  B(0,0,0,w,d-3,h,five?0xe69a6e:milk,stone)
  B(0,0,0,w+.18,d-2.8,1.11,clay,stone)
  edges(w,d-3,(l,j)=>{
   if(j===0)return
   let side=j%2
   let n=side?5:4
   for(let k=0;k<(five?2:3);k++){
    let y=k*step
    B(0,.097,y+3.83,l+.43,.39,.34,five?tile:clay,6)
    lineOf(n,l-1.1,(x,u,i)=>{
     let kitchen=i===(j===1?0:n-1)
     let sz=kitchen?1.23:k===2?1.7:2.42
     B(x,.07,y+1.27+(kitchen?.64:0),u*(kitchen?.48:k===2?.53:.77),.24,sz,glass,kitchen?screenWall:sash,((i*5+k*2)%9)*.106)
     if(k===0&&!kitchen&&j===3)acUnits(x+1.46,.43,1.17,five?2:3,step)
    })
   }
  })
  if(five){
   at(0,.24,0,()=>terrace(w+.23,d-2.48,h,milk,gray))
   B(3.26,-1.28,h+.29,7.48,10.3,2.6,0xe6ded0,stone)
   B(3.26,-1.28,h+2.84,7.95,10.69,.33,clay,6)
  }else{
   terrace(w+.24,d-2.81,h,milk,gray)
   B(0,0,h+.45,w+.34,d-2.64,.52,clay,6)
   B(0,0,h+.92,w-1.14,d-4.08,.13,0x999994,5)
  }
  for(let i=0;i<3;i++){
   B(-w*.25,-7+i*3,h+1,2.74,2.06,.99,0xdbd9cd,stone)
   B(-w*.25,-7+i*3,h+1.93,2.52,1.88,.23,0x6c7674,screenWall)
  }
 })
 // At the entrance the glazing is set back under the dining room above.
 const front=(d-3)/2-2.17
 at(0,front,0,()=>{
  let x=m*(w*.5-3.95),other=-m*3.91
  B(other,1.78,0,w-7.79,3.62,h,milk,stone)
  B(other,1.81,0,w-7.67,3.67,.96,clay,stone)
  for(let k=0;k<2;k++){
   let y=k*step
   B(other,3.644,y+1.17,w-8.27,.23,1.53,glass,sash,k?.811:.32)
   B(other,3.648,y+3.07,w-8.27,.24,.69,glass,curtain,.18)
   B(other+m*.35,3.74,y+1.11,.37,.39,2.75,milk,stone)
   B(other,3.68,y+3.8,w-7.51,.44,.31,clay,6)
  }
  at(x,.23,0,()=>{
   B(0,.04,.28,7.52,.27,3.78,0x81817a,stone)
   at(0,.24,0,()=>gateGlass(5.76,3.01,.43,stair,frame),.37)
   at(0,.53,0,()=>steps(7.29,4.29,.42,4))
   B(m*3.43,2.97,.15,.86,1.31,4.14,milk,stone)
   if(four||seven){
    B(0,2.04,3.94,8.01,5.02,.65,milk,6)
    B(0,2.04,4.57,7.63,4.78,3.43,stair,curtain,.83)
    B(0,4.47,4.56,7.76,.18,.86,0x546c6c,curtain,.26)
    B(0,2.04,7.97,8.01,5.02,.42,apricot,6)
    B(0,2.04,8.39,8.18,5.26,.48,milk,6)
    for(let a of [-3.68,-1.89,1.89,3.68])B(a,4.48,4.58,.17,.22,3.32,frame)
   }else{
    B(0,1.91,4.1,8.8,5.69,.65,tile,6)
    B(0,1.68,4.75,7.83,3.8,4.4,stair,curtain,.22)
    B(0,2.34,4.86,7.66,4.45,.42,tile,6)
    B(0,4.42,5.24,7.51,.21,1.02,0x536968,curtain,.83)
    B(0,4.42,6.26,7.61,.24,.16,0xeadabf,6)
   }
  })
  if(!five){
   B(x,1.71,8.59,7.84,3.49,h-8.59,milk,stone)
   for(let u of [-7.04,-5.12,-3.22,1.85,3.81])B(u*m,u>0?3.53:3.66,9.65,1.17,.26,1.97,glass,sash,.32)
   acUnits(3.81*m,3.79,8.74,1)
  }
  B(0,1.95,h-.34,w+.31,4.26,.64,clay,6)
  B(0,1.93,h+.28,w+.42,4.44,.19,apricot,6)
  if(four){
   B(w/2-.53,4.74,4.09,1.15,.35,4.54,0xb53624,6)
   lettering(w/2-.53,4.94,6.37,name,4.47,1.08,0xfff4dc,true,true)
  }else wallSign(x,4.81,3.67,name,6.87,1.32,seven?0x394e55:0x5a795d,0xfff9df,true)
 })
 if(four){
  // The dining service places the smaller canteen north of No. 4.
  at(w*.5+2.97,-1.39,0,()=>{
   cover(0,0,6.2,19.4)
   B(0,0,0,6.2,19.4,5.11,0xf2e9da,stone)
   B(0,0,.17,6.31,19.47,.79,clay,stone)
   for(let z of [-7,-2.5,2,6.5])B(3.16,z,1.33,.23,3.42,2.49,glass,sash,.34)
   terrace(6.23,19.61,5.22,clay,gray)
   at(0,9.76,0,()=>gateGlass(4.63,3.32))
   B(0,10.41,3.52,6.18,2.51,.51,tile,6)
   wallSign(0,11.7,3.31,'民族食堂',5.24,1.19,0x327763,0xf0eccc,true)
  })
 }
}
