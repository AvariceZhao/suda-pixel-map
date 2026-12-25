// Historic buildings. The pixels in each opening are solids, so doors have depth at grazing angles.
function archway(x,z,y,w,d,h,c,point=false){
 // opening fits directly between side posts
 let rise=w*(point?.65:.39),n=max(3,ceil(w/2))
 for(let i=1;i<=n;i++){
  let f=i/n,g=1-(i-1)/n,k=w*.5*(1-(point?g**.7:sqrt(1-((i-.36)/n)**2)))
  if(k>.012)for(let s of duo)B(x+s*(w-k)*.5,z,y+h-rise*g,k+.02,d,rise/n+.024,c)
 }
}
function fan(x,z,y,w,h,c=brick,glass=0x354154,point=false,grid=true){
 B(x,z,y,w,.42,h,glass,3,ran())
 archway(x,z+.23,y,w,.19,h,c,point)
 if(grid){
  B(x,z+.247,y,w,.14,.45,cream,6)
  B(x,z+.245,y+h*.57,w,.14,.17,tint(c,1.3));B(x,z+.247,y,.17,.15,h-.21,tint(c,1.22))
 }
}
function crest(w,d,y,c){
 for(let s of duo)for(let j of duo){
  B(s*(w/2-.8),j*(d/2-.8),y-1.11,2.18,2.18,2.88,c);B(s*(w/2-.8),j*(d/2-.8),y+1.75,2.3,2.3,.37,tint(c,1.27),5)
 }
 for(let s of duo){
  for(let i=-1;i<=1;i++)B(i*w*.214,s*(d-.98)*.5,y,1.49,1.32,1.06,c,6)
  for(let i=-1;i<=1;i++)B(s*(w-.98)*.5,i*d*.214,y,1.32,1.48,1.06,c,6)
 }
}
function handClock(x,z,y,r,clockColor=0x33495a,frame=ivory){
 for(let i=-3;i<=3;i++){
  let w=(i===0?1:abs(i)<=2?.86:.527)*r
  B(x,z,y+(i-.5)*r*.297,w*2+r*.44,.41,r*.32,frame)
  B(x,z+.22,y+(i-.5)*r*.258,w*2,.2,r*.27,clockColor,4,.32)
 }
 let [u,v]=dot(x,z+.46);dials.push([u,v,y+Y,r,A,clockColor>0x898989?0x282127:0xfff0c1])
 B(x,z+.37,y-.15*r,r*.27,.31,r*.3,frame)
}
function clockHall(){
 let tu=0xbc5e38,base=0x958678,ice=0xe6c097
 cover(0,0,74,25)
 B(0,0,0,74.7,25.45,2.19,0x9c745e)
 B(0,-2,1.74,73.8,20.12,23.15,tu,fired)
 for(let i=0;i<3;i++)B(0,-1,1+i*7.95,74.8,26.4,.62,ice,6)
 for(let s of duo){
  let x=s*24.7
  B(x,.21,1,24.88,25,23.93,s<0?0xa79681:0xafa18e,fired)
  for(let j of [1,8.15,16.35,22.91,24])B(x,.21,j,25.02,25.43,j>22?1.1:.75,tu)
  for(let i=-1;i<=1;i++)B(x+i*10.9,12.87,1,.92,.67,23,brick)
  at(s*37.06,.08,H*s,()=>{
   for(let j of [1,9,17])for(let i=-2;i<=2;i++)fan(i*4.61,0,j+1.04,2.54,4.81,tu)
  })
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   let u=x+(i-1.5)*5.36,v=2.46+j*7.98
   at(u,-12.71,PI,()=>fan(0,.12,v,2.97,4.6,tu,0x4a4950,false,false))
   if(s>0||j===0){
    B(u,13.017,v,2.78,.28,4.69,0x4e4237,sash,.44+.12*i)
    B(u,13.13,v+4.64,3.24,.53,.4,j===1?tu:ice)
    B(u,13.13,v-.27,3.46,.63,.27,ice,6)
   }
  }
 }
 // The rose is inscribed in a round-headed window. Its lower lights
 // continue below the rosette and share a sandstone sill.
 at(-24.7,13.55,0,()=>{
  const lead=0xead4aa,dusk=0x324550
  B(0,-.21,8.9,15.83,.57,14.16,0x998775,fired)
  for(let s of duo){
   fan(s*8.55,.28,10.06,2.69,8.53,tu)
   B(s*5.82,.48,9.47,.59,.53,8.1,tu,fired)
   B(s*5.36,.58,9.6,.24,.49,7.76,lead,6)
  }
  B(0,.23,9.35,10.55,.42,12.83,dusk,3,.79)
  at(0,.52,0,()=>vault(10.58,5.36,.39,0x998775,fired,12),16.89)
  at(0,.84,0,()=>archTrim(10.83,5.39,.74,.45,tu,fired,13),16.86)
  for(let s of [9.44,11.1,12.53])B(0,.67,s,10.82,.34,.23,lead)
  for(let i=-3;i<=3;i++)B(i*1.38,.74,9.52,.19,.34,i===0?3.16:4.86-abs(i)*.36,lead,6)
  B(0,.41,9.09,12.2,1.26,.45,ice,6)
  // In a vertical plane each small piece follows the ring.
  function rosette(x,y,r,n,w,z){
   for(let j=0;j<n;j++){
    const a=j*TAU/n
    B(x+cos(a)*r,z,y+sin(a)*r-w*.5,w,.27,w,lead,6)
   }
  }
  rosette(0,17.04,5.09,66,.49,.92)
  rosette(0,17.04,1.18,18,.44,.94)
  for(let k=0;k<10;k++){
   let t=k*TAU/10
   rosette(3.6*sin(t),17.04+3.6*cos(t),.98,15,.416,.992)
   for(let d of [1.51,1.93,2.35,2.63])B(sin(t)*d,1.06,16.8+cos(t)*d,.46,.28,.50,lead)
  }
  B(0,1.12,16.63,.81,.42,.82,0xc9b99c)
 })
 for(let j=0;j<3;j++){
  let y=j*7.97+.87
  B(0,8.23,y,25,.54,7.91,0x874933)
  for(let i=-2;i<=2;i++){
   let x=i*4.88,c=0xdc7952
   B(x,8.66,y,3.53,.47,6.5,0x483d41,14,ran())
   at(x,12.43,0,()=>vault(3.97,1.89,1.93,c,fired,6),y+4.68)
   at(x,13.54,0,()=>archTrim(3.97,1.89,.251,.38,j===2?0x743b28:ice,stone,7),y+4.68)
   B(x,12.43,y+6.55,4.89,1.94,1.61,c,fired)
   if(j>0){
    for(let k=-2;k<=2;k++)B(x+k*.77,13.32,y,.19,.27,1.32,0x643c36)
    B(x,13.3,y+1.33,4.2,.52,.31,0x513735)
   }else if(i!==0){
    B(x,13.29,.95,4.38,.68,1.11,ice,12)
    B(x,13.31,2.06,4.42,.8,.24,0xf3d6a6,6)
    for(let dx of [-.96,.96]){
     B(x+dx,13.64,1.18,.55,.16,.63,0x514438)
     B(x+dx,13.648,1.34,.92,.17,.34,0x514438)
    }
   }
  }
  for(let i=-2.5;i<=2.5;i++){
   let x=i*4.88
   B(x,12.47,y,1.01,1.99,7.1,j===2?tu:base,fired);B(x,12.5,y,1.29,2.21,2.69,j===2?ice:0x998371,fired)
   for(let h of [2.62,5.06])B(x,12.47,y+h,1.47,2.28,.48,ice)
  }
  B(0,12.67,y+7.68,25,2.59,.54,ice)
 }
 for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)at(i*4.8,-12.16,PI,()=>fan(0,0,2+j*8,2.82,4.79,tu,glaze,false,false))
 flights(0,14,6.17,1.29)
 B(0,0,24.69,75.2,26.74,1.16,tu)
 hip(77.7,29.1,25.82,4.56,0xe9b04a,1,6)
 // tower
 at(0,-5.2,0,()=>{
  B(0,0,28,12.66,11.96,18.77,tu,fired)
  for(let s of duo)for(let j of duo)B(5.97*s,5.59*j,29,1.26,1.26,18.12,0xf5ab67)
  for(let h of [30.16,35.2,36.21,44.52,46.55])B(0,0,h,13.41,12.84,.65,ice,6)
  edges(12.66,12,(l,k)=>{
   for(let i=-1;i<=1;i++)fan(i*2.54,.09,31.03,1.42,3.43,tu,0x56383c,false,false)
   handClock(0,.31,40.28,3.16,0x334453)
   for(let i=-2;i<=2;i++)B(i*2.29,.17,45.19,.65,.28,.95,0xb3744e)
  })
  crest(12.97,12.42,47.1,0xf5c57c);pole(0,0,47,9.99,1.18)
 })
}
function jingHall(){
 const terracotta=0xb65c3d,light=0xd68252,band=0xd5bd9d,deep=0x743224,dark=0x47312c
 const pointed=(w,d,h,depth,c,k,n=8)=>{
  for(let j=0;j<n;j++){
   let a=(w/2)*(1-pow(1-(j+.5)/n,.77))
   for(let s of duo)B(s*(w-a)/2,d,h*j/n,a+.016,depth,h/n+.012,c,k)
  }
 }
 cover(0,0,48,18);cover(0,13,10.1,8.76)
 B(0,0,0,48,18,19.87,terracotta,fired)
 B(0,0,0,48.67,18.56,.75,0xb2a08a,stone)
 edges(48,18,(l,j)=>{
  let n=j%2?4:10,d=l/n
  lineOf(n,l,(x,step,k)=>{
   if(!j&&(abs(x)<4.8||abs(x)>19))return
   for(let i=0;i<4;i++){
    let y=[1.14,5.53,10.08,14.75][i],h=[2.22,3.28,3.56,3.53][i],w=d*.556
    B(x,.125,y,w,.31,h,0x45302c,sash,.51+k*.042)
    B(x,.27,y-.21,w+.29,.57,.25,i===3?band:light,6)
    if(i){
     at(x,.477,0,()=>pointed(w+.04,0,i===1?.55:1.12,.28,light,fired,4),y+h-(i===1?.55:1.12))
     B(x,.29,y+h-(i===1?.64:1.26),w,.181,.127,0x78412a,6)
    }
   }
   B(x-d*.5,.295,.92,.42,.71,18.95,0xc06a3b,fired)
  })
  for(let h of [3.89,13.99,18.86,19.48])B(0,.24,h,l+.92,1.09,.43,h===18.86?0x6e4c3a:band,6)
 })
 hip(50.53,20.1,20.29,4.95,0xaf2c3b,.55,6)
 for(let s of duo){
  at(s*21,8,0,()=>{
   B(0,0,0,5.5,5.7,24.75,0xb5633b,fired)
   for(let j of duo){
    B(2.28*j,2.86,0,.93,.93,25.68,0xbb693f,fired)
    for(let y of [.06,15.92,23.59])B(2.28*j,2.86,y,1.04,1.04,1.17,band,stone)
   }
   B(0,0,23.59,6.02,6.16,.72,light);crest(5.6,5.6,24.74,light)
   for(let y of [1,6,12,18])fan(0,2.86,y,2.05,3.79,light,dark,true)
  })
  at(s*10.5,6.88,0,()=>{
   B(0,0,19.83,5.42,5,3.27,terracotta,fired)
   B(0,2.53,20.22,3.98,.4,2.68,0x73413b,sash,.59)
   hip(6.22,6,23.05,2.16,0x9c2934,.026,5)
  })
 }
 at(0,9,0,()=>{
  // Twin lancets set in a striped relieving arch.
  B(0,.6,0,8,5.75,24.07,terracotta,fired)
  for(let s of duo){
   B(s*3.87,2.9,.04,1.41,2.26,24.52,0xbb633a,fired)
   B(s*3.87,2.97,18.33,1.51,2.29,.96,band,stone)
   B(s*1.3,3.59,12.43,2.23,.34,2.67,dark,sash,.442)
   B(s*1.29,3.61,16.22,2.32,.34,3.42,dark,sash,.761)
   at(s*1.3,3.95,0,()=>pointed(2.33,0,.89,.27,light,fired,5),18.77)
  }
  B(0,3.66,15.22,5.27,.67,.84,band,stone)
  for(let j=0;j<9;j++)for(let s of duo){
   const u=(j+.5)/9
   B(s*2.78*pow(1-u,.707),3.79,18.95+j*.424,.614,.55,.48,j%2?0x884a34:band,stone)
  }
  B(0,1.23,23.54,9.38,6.13,.35,light,6)
  crest(9.38,6.19,24.01,0xc17850)
  B(0,3.51,.06,4.76,.37,7.11,dark,fired)
  for(let s of duo)B(s*1.14,3.82,.17,2.09,.26,6.05,0x522c21)
  // Open projecting porch with lateral arches as well as a front arch.
  at(0,4.95,0,()=>{
   for(let s of duo)for(let j of duo){
    let x=s*3.59,z=j*3.05
    B(x,z,.21,2.07,1.89,10.38,terracotta,fired)
    B(x,z,.04,2.25,2.19,.95,band,stone)
    B(x,z,5.88,2.23,1.99,.66,0xd78c57,stone)
    B(x,z,9.31,2.31,2.06,.48,band,stone)
   }
   edges(7.17,6.08,(len,i)=>{
    let w=len-(i%2?1.85:1.99)
    at(0,0,0,()=>pointed(w,0,4.13,1.87,terracotta,fired,13),5.43)
    for(let s of duo){
     B(s*(w/2+.23),.981,.51,.35,.28,5.14,light,fired)
     for(let j=0;j<11;j++)B(s*(w/2*pow(1-(j+.5)/11,.77)+.13),.994,5.51+j*.386,.41,.308,.47,light)
    }
    lineOf(6,len+.68,(x,d)=>B(x,.81,10.32,.88,.92,.86,0xc57548,fired))
   })
   B(0,0,9.55,9.53,8.34,.81,terracotta,fired)
   B(0,0,10.26,9.87,8.63,.32,band,6)
   B(0,0,11.13,9.46,8.29,.38,0xcd804a,6)
   B(0,0,0,9.44,8.22,.17,0xd3bf9e,stone)
  })
 })
}
// Hand-drawn strokes for the four raised characters. X runs left-to-right on each face.
const tabletInk={
 '學':[
  [[10,2],[6,4],[4,4]],[[4,4],[5,13]],[[5,7],[9,6.6]],[[5,10.4],[9,10]],
  [[12,3],[19,7]],[[18.4,1.5],[16,4.6],[12,7]],[[12.4,8.4],[19,12]],[[18.4,7.9],[15.6,10.6],[11.7,12.5]],
  [[22,3.1],[27,2.4],[26,12.5]],[[22,6.8],[26,6.4]],[[22,10],[26,9.7]],
  [[3,13.8],[1.8,18]],[[3,14.9],[12,14],[25,13.3],[30,13.5],[27,16.5]],
  [[9,18.2],[21.5,17],[16,21]],[[14,20.5],[16,22.5],[16.8,26],[16.1,29.5],[15.1,30.3],[11.3,28.4]],
  [[4.5,23.8],[8,23.6],[19.4,22.6],[27.3,22.5]]
 ],
 '大':[
  [[4.2,13.4],[6,13.8],[17,12.7],[25.5,11.6],[27.4,12]],
  [[14.4,2.3],[16.3,3.6],[16,10.7],[14.8,17.4],[12.7,22.1],[9.2,26],[5.4,28.1],[2.9,29.2]],
  [[16.1,13.3],[19.5,18.7],[23.8,24.1],[28.5,27.8],[30.3,28.3],[26.5,28.1],[22.4,23.9]]
 ],
 '吳':[
  [[10.7,3],[12,10.1]],[[11.7,3.6],[21.6,2.5],[23,3.7],[21.3,9.1]],
  [[12.2,9.3],[22.6,8.6]],[[6.4,8.5],[7.2,9.4],[7.2,15.2],[17.1,13.7],[24.6,13.3],[23.3,18.4]],
  [[3.3,20.1],[13.8,19.4],[26.8,18.8],[29,19.1]],
  [[16.6,14.8],[15.4,20.7],[13.3,24.3],[9.6,27.5],[4,30]],
  [[16.5,20.1],[20.4,23.1],[24.8,27.5],[29.7,29.3],[26.8,29.1],[24,27.6]]
 ],
 '東':[
  [[5.1,7.5],[7.5,7.6],[17,6.4],[26.3,5.4]],[[6.8,11.3],[8.8,21.1]],
  [[7.6,11.9],[22.9,10.1],[25.6,10.5],[23.9,18.1],[23.2,19.6]],
  [[9.3,15.9],[23.8,14.3]],[[9,20],[22.9,18.4]],
  [[15,1.4],[16.4,2.6],[16,18.7],[16.2,30.3]],
  [[14.5,20.3],[11.3,23.9],[6.7,27.1],[2.3,29.1]],
  [[17.4,20],[22.2,23.6],[26,26.1],[30.2,27.6],[26.6,27.9],[23.8,26.4]]
 ]
}
const letterRuns=new Map()
function inkPixels(char){
 if(letterRuns.has(char))return letterRuns.get(char)
 const n=40,g=canvas(n).getContext('2d',{willReadFrequently:true})
 if(tabletInk[char]){
  g.scale(n/32,n/32);g.lineCap='round';g.lineJoin='round'
  for(let stroke of tabletInk[char]){
   let a=stroke[0],b=stroke[stroke.length-1]
   g.lineWidth=char==='大'?2.43:char==='學'?1.73:2.09
   g.beginPath();for(let [x,y]of stroke)g.lineTo(x,y);g.stroke()
   if(b[0]-a[0]>6){g.beginPath();g.ellipse(b[0]-.42,b[1]-.11,1.66,g.lineWidth*.657,.23,0,TAU);g.fill()}
  }
 }else{
  g.font='bold 36px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif'
  g.textAlign='center';g.textBaseline='alphabetic'
  let m=g.measureText(char)
  g.fillText(char,n/2,(n+m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)
 }
 const pixels=g.getImageData(0,0,n,n).data,runs=[]
 for(let y=0;y<n;y++)for(let x=0;x<n;){
  let l=x
  while(x<n&&pixels[(y*n+x)*4+3]>94)x++
  if(x>l)runs.push([((l+x)/2-n/2)/n,(n/2-y-.5)/n,(x-l)/n,1/n])
  x++
 }
 letterRuns.set(char,runs);return runs
}
function raisedLine(x,z,y,text,w,h,c,k=0,depth=.091){
 let advance=w/text.length
 for(let [i,char] of Array.from(text).entries())for(let [u,v,a,b]of inkPixels(char))
  B(x+(i-(text.length-1)*.5)*advance+u*h,z,y+v*h,a*h,depth,b*h*1.008,c,k,.71)
}
function archText(back=false){
 // 東吳大學 is read from right to left. Each character itself remains upright.
 B(0,1.756,15.67,10.86,.18,3.12,0xfffaec,6)
 B(0,1.801,14.11,10.96,.24,.104,0xe4d3b9,6)
 if(back&&site===0){
  lettering(0,1.88,15.62,'務服民人為意全心全',10.25,1.21,0x956322,false,false,true)
  for(let s of duo)lettering(s*6.93,1.757,7.16,s===1?'養天地正氣':'法古今完人',9.51,1.96,0x292831,true,false,true)
 }else raisedLine(0,1.886,15.65,'學大吳東',10.1,2.34,0x302e33)
}
function oldGate(wings=0){
 const c=0xfff9e7,b=0xeadbbf
 B(0,0,13.45,15.9,3.41,4.47,c)
 for(let s of duo){
  B(s*6.93,0,0,2.52,3.46,17.74,c)
  B(s*6.93,0,0,3.11,4.08,1.76,0xd8cebb)
  for(let h of [12.64,13.47,16.93])B(s*6.93,0,h,2.96,4.14,.56,b)
  B(s*15.7,0,0,2.53,2.76,11.1,c)
  B(s*11.38,0,8.7,7.24,2.69,2.41,c)
  B(s*11.79,0,11.07,10.63,3.44,.55,b,6)
  for(let i=0;i<3;i++)B(s*(8.35+i*.55),0,11.46,1.46,3.05,1.72-i*.54,c)
  archway(s*11.28,0,0,6.43,2.76,8.73,c)
  B(s*15.67,0,0,3.12,3.48,1.2,0xd7c8ae)
  if(wings)gardenWall((site===0&&s===1?31:16.3)*s,0,(16.44+wings)*s,0,5.3)
 }
 archway(0,0,0,11.36,3.42,13.48,c)
 B(0,0,17.7,17.36,4.46,.6,b);B(0,0,18.27,18.03,4.96,.47,0x7d8078,5)
 archText()
 at(0,0,PI,()=>archText(true))
 if(site===0)gateDetails()
 soft(0,0,33,4)
}
function eastEaves(w,d,y,h=4,c=0x435061){
 hip(w,d,y,h,c,.92)
 for(let s of duo)for(let t of duo){
  for(let i=0;i<4;i++)B(s*(w*.5-1.8+i*.63),t*(d*.5-1.8+i*.6),y+.55+i*.49,2.11-i*.39,2.11-i*.39,.98,tint(c,1+i*.08),5)
 }
}
function pagoda(){
 cover(0,0,13,13)
 B(0,0,0,14.44,14.44,1.26,0xa18d77)
 B(0,0,1.2,12.8,12.8,25.74,0xfff7e1)
 for(let j=0;j<4;j++){
  B(0,0,j*6.66+1,13.29,13.29,.49,0xd9cbb7)
  edges(12.86,12.86,l=>{B(0,0,j*6.66+2.21,1.71,.44,2.39,0x4a3533,3,j*.33);B(0,0,j*6.66+4.57,1.1,.44,.46,0x604132,3,j*.33)})
 }
 for(let s of duo)for(let t of duo)B(6.14*s,6.14*t,24,1,1,3.8,wood)
 B(0,0,26.58,15.81,15.81,1.37,0x724236);B(0,0,27.69,18.52,18.52,.61,0xaa7453)
 eastEaves(21.62,21.62,28.54,7,0x595349)
 B(0,0,35,1.24,1.24,4.09,slate);B(0,0,36,2.18,2.18,.88,0x876040);B(0,0,39,1.07,1.07,.97,gold)
 for(let s of duo){gardenWall(s*17,-14,s*17,22,3.78);gardenWall(s*17,22,s*8,22,3.79)}
 gardenWall(-17,-14,17,-14,3.79)
 at(0,20,0,()=>{
  B(0,0,0,19,7,9,ivory);B(0,3.6,0,5.2,.54,6.88,wood)
  B(0,4.05,6.86,6,.52,1.6,0xb9975d)
  B(0,4.06,7.14,4.36,.62,1,0x4b3531);raisedLine(0,4.4,7.66,'文星阁',3.33,.81,0xffcd74);eastEaves(23,12,9.5,3)
  flights(0,4,6,.81,0,3)
 })
}
function pavilion(w=36,d=6){
 B(0,0,1.9,w+8.82,d+2,1.38,cream,6)
 for(let i=0;i<=8;i++){
  let x=w*(i/8-.5)
  for(let s of duo){
   B(x,s*(d*.5-.27),0,1.21,1.21,2.1,0xc7a881)
   B(x,s*(d*.5-.27),3.22,.64,.67,6.18,0xac3521)
  }
 }
 for(let s of duo){
  B(0,s*d*.5,4.5,w, .5,.45,red);B(0,s*d*.5,8.37,w,.59,.89,wood)
  for(let i=0;i<=25;i++)B(w*(i/25-.5),s*d*.5,3.18,.27,.27,1.42,0xae3631)
  at(w*s*.5,0,0,()=>{
   for(let j of duo)for(let k of duo)B(j*4.16,k*3.86,3,.77,.77,7.92,0x9e301e)
   B(0,0,9.96,10,9.4,.95,wood)
   eastEaves(14,13.5,11.28,4.5)
  })
 }
 hip(w,d+3.41,9.14,2.76,slate,.02)
}
function redHouse(){
 const dark=0x8d7966,terra=0xbb5545,roof=0xb5413c,balcony=0xf6e1bc,casing=0x563c37
 // Projecting central block and two smaller recessed verandas.
 function porch(w,d,bays,centre){
  let F=5.32,h=.87+F*2,face=d*.5,base=d-3.15
  cover(0,0,w,d)
  B(0,-1.58,0,w,base,h,dark,fired)
  B(0,0,0,w+.21,d+.28,.96,0x867260,stone)
  edges(w,d,(len,k)=>{
   if(!k)return
   for(let y of [2.14,4.62,6.31,8.18,10.53])B(0,.042,y,len,.19,y===6.31?.45:.26,terra,fired)
   if(k%2){
    B(0,.012,.86,len,.092,h-1,0x998473,fired)
    for(let y of [2.14,4.62,6.31,8.18,10.53])B(0,.09,y,len,.115,y===6.31?.41:.25,terra)
   }
   let n=k===2?bays:3
   lineOf(n,len-2,(x,spacing)=>{
    for(let j=0;j<2;j++){
     B(x,.21,2.08+F*j,spacing*.49,.27,2.77,0x423a37,sash,.2+.37*j)
     B(x,.33,4.83+F*j,spacing*.61,.35,.29,terra)
     B(x,.34,1.89+F*j,spacing*.56,.45,.28,balcony)
    }
   })
  })
  let n=bays,mid=floor(n/2)
  let span=w-1.27,unit=span/(n+(centre?.36:0)),x=-span*.5
  for(let j=0;j<=n;j++){
   let pier=j===0||j===n?1.39:centre&&(j===mid||j===mid+1)?1.16:.69
   B(x,face-.37,.87,pier,.99,h-.87,0x97826d,fired)
   for(let y of [2.1,4.64,6.19,8.14,10.41])
    B(x,face-.34,y,pier+.052,1.03,y===6.19?.36:.27,terra,fired)
   B(x,face-.36,.81,pier+.13,1.18,.55,0xb09a7d,stone)
   if(j===n)break
   let bw=unit*(centre&&j===mid?1.36:1),cx=x+bw*.5
   for(let k=0;k<2;k++){
    let y=.96+F*k,main=centre&&j===mid
    B(cx,face-3.12,y,bw*.76,.22,4.02,casing)
    B(cx,face-2.95,y+.32,bw*.64,.2,3.41,0x323738,3,main?.21:.67-k*.39)
    for(let i=-1;i<=1;i++)B(cx+i*bw*.18,face-2.81,y+.1,.107,.166,3.8,casing)
    if(main&&!k)for(let a of duo)B(cx+a*.21,face-2.682,2,.089,.095,.78,0xd1a25a)
    B(cx,face-2.81,y+2.96,bw*.69,.15,.17,casing)
    at(cx,face-.4,0,()=>vault(bw-.62,.62,.97,terra,fired,5),y+3.45)
    at(cx,face+.081,0,()=>archTrim(bw-.76,.58,.34,.19,terra,fired,6),y+3.45)
    B(cx,face-.35,y+4.08,bw,.95,1.21,0x96846e,fired)
    if(!main||k){
     let count=main?7:4
     B(cx,face-.19,y,bw-.12,.49,.23,balcony,stone)
     B(cx,face-.19,y+1.23,bw-.12,.49,.24,balcony,stone)
     lineOf(count,bw-.86,u=>{
      B(cx+u,face-.19,y+.22,.135,.22,1.09,balcony)
      B(cx+u,face-.19,y+.58,.239,.279,.39,balcony)
     })
    }
   }
   x+=bw
  }
  B(0,face-1.72,5.95,w+.23,3.76,.27,terra,fired)
  B(0,face-.02,6.13,w+.15,.53,.22,balcony,6)
  B(0,0,h,w+.65,d+.51,.49,0x863e33)
  B(0,0,h+.55,w+1.27,d+1.32,.44,tint(roof,.86),pantile)
  hip(w+1.78,d+1.85,h+1.32,centre?3.67:3.03,roof,.73,6)
  if(centre){
   B(0,face+.2,5.48,4.46,.29,.77,0xdac3a6,stone)
   lettering(0,face+.366,5.99,'THE LAURA HAYGOOD MEMORIAL',4.17,.197,0x573b2f)
   lettering(0,face+.366,5.686,'1903',1.15,.31,0x573b2f)
   at(0,face+.13,0,()=>steps(4.91,2.8,.94,5))
   at(0,4.64,0,()=>gable(7.21,2.53,14.62,2.24,0x79574e,roof,roof,6))
   for(let j of [-6,6])hedge(j-2,face+.71,j+2,face+.71,1.23,1.05)
  }
 }
 porch(21.6,20,5,true)
 for(let s of duo){
  at(s*19.82,-2.19,0,()=>porch(9.73,14.11,2,false))
  B(s*12.87,-5.8,.02,4.23,7.96,10.22,dark,fired)
  B(s*12.87,-5.8,10.18,5.41,8.84,.73,terra,pantile)
  for(let j of [1.3,6.34])B(s*12.87,-1.76,j,2.52,.24,2.93,casing,sash,.44)
 }
}
function museumHall(){
 const ochre=0xb9754b,stonework=0x67554a,sill=0xddd5b9,trim=0xf4f3e7,frame=0xc0bfaa,oak=0x4a3126
 cover(0,0,34,20);cover(0,11.3,12.5,3.3)
 B(0,0,0,34.4,20.4,.78,0xbdb599,stone)
 B(0,0,.75,34.23,20.23,2.46,stonework,22)
 B(0,0,3.18,34,20,7.86,ochre,fired)
 B(0,0,10.73,34.6,20.6,.39,0xe4aa74,6)
 B(0,0,11.12,35.2,21.2,.38,sill,6)
 hip(35.9,21.65,11.88,3.06,0x91392d,.36,6)
 // Paired rows of windows above a rough stone plinth.
 edges(34,20,(l,k)=>{
  let n=k%2?5:9
  lineOf(n,l-1,(x,d,j)=>{
   if(k===0&&abs(x)<5) return
   let w=d-.75
   B(x,.12,3.2,w,.24,1.4,0x3f5050,sash,.065*j)
   B(x,.16,3.15,w+.3,.38,.13,sill,6)
   B(x,.14,4.18,w,.25,.068,frame)
   B(x,.094,4.85,w,.24,.84,0x655d54,22)
   B(x,.087,5.96,w,.22,3.58,0x445957,sash,.58-j*.032)
   for(let i=1;i<=3;i++)B(x,.211,6.02+i*.792,w,.088,.063,frame,6)
   at(x,.295,0,()=>vault(w,w*.452,.159,ochre,fired,4),9.54-w*.452)
   B(x,.175,5.84,w+.14,.43,.17,0xd69869,6)
  })
  for(let dir of duo){
   B(dir*(l*.5-.76),.21,.7,.79,.59,10.05,stonework,22)
   B(dir*(l*.5-1.23),.39,.29,.15,.18,10.77,0x8b573a,6)
  }
 })
 // White stone arch, clerestory and an inset double door.
 B(0,10.72,0,11.38,2.36,11.97,ochre,fired)
 for(let s of duo){
  B(s*4.91,11.92,.12,1.79,1.23,11.92,0x886046,22)
  B(s*4.91,11.96,0,1.89,1.36,.83,trim,stone)
  B(s*4.91,11.96,11.86,2.03,1.53,.43,trim,6)
  B(s*4.91,12.73,5.21,.24,.46,1.11,0x4a4441)
  B(s*4.91,12.97,5.47,.29,.26,.59,0xffe7be,4,.28)
 }
 B(0,11.12,11.83,8.96,2.52,.53,sill,6)
 B(0,11.1,12.34,8.21,2.29,.42,trim,6)
 B(0,11.986,5.85,5.64,.2,4.29,0x687263,sash,.47)
 for(let j=-3;j<=3;j++)B(j*.733,12.124,5.88,.069,.077,4.2,trim,6)
 for(let j=0;j<=6;j++)B(0,12.135,5.93+j*.662,5.65,.08,.063,trim,6)
 at(0,12.30,0,()=>vault(5.75,2.93,.22,ochre,fired,15),7.26)
 at(0,12.503,0,()=>archTrim(5.65,2.94,.5,.39,trim,stone,17),7.21)
 for(let s of duo){
  B(s*3.08,12.35,0,.51,.66,7.26,trim,stone)
  B(s*2.39,12.36,0,1.19,.81,4.52,trim,stone)
  for(let j of [2.13,2.42,2.71])B(s*j,12.816,0,.14,.15,4.32,0xe9e9de)
  B(s*2.41,12.45,4.19,1.29,1.1,.31,trim,6)
 }
 B(0,12.04,0,3.78,.24,4.43,0x312425)
 for(let s of duo){
  B(s*.76,12.207,.14,1.44,.163,3.73,oak,fired)
  B(s*.76,12.33,.89,1.12,.142,2.47,0x392d26)
  B(s*.76,12.337,3.5,1.17,.14,.26,0x856041)
  B(s*.13,12.42,1.59,.063,.12,.62,0xe7bd70)
 }
 B(0,12.31,4.38,6.09,.77,1.62,trim,6)
 B(0,12.69,4.58,5.88,.21,1.23,0xa64730,11)
 lettering(0,12.844,5.19,'館物博學大州蘇',5.32,.882,0xffebbc,false,false,true)
 B(0,12.56,5.85,6.54,.89,.24,trim,6)
 B(0,12.66,0,3.68,1.3,.126,0xa29984,stone)
}
function scienceHall(){
 const pale=0xf6f2e8,trim=0xa5b6b4,slate=0x66808e,recess=0x877f74,window=0x425869
 // The flat service roofs sit inside a sloping collar, not under a single hip.
 function cap(w,d,y){
  B(0,0,y-.21,w+.82,d+.82,.38,trim,6)
  B(0,0,y+.12,w+1.32,d+1.32,.42,pale,6)
  B(0,0,y+.53,w-.09,d-.09,.11,0x756f6c,5)
  for(let j=0;j<4;j++){
   let a=w+.49-j*1.32,b=d+.49-j*1.32
   edges(a,b,(l,i)=>B(0,-.46,y+.58+j*.56,l,1.19,.62,tint(slate,1+.062*j),pantile,i%2))
  }
  edges(w-4.57,d-4.57,l=>B(0,0,y+2.79,l+.55,.58,.43,0xd7e3df,6))
  if(w>21)for(let j=-1;j<=1;j++){
   B(-w*.18,j*2.05,y+.64,4.1,1.57,1.15,0xc1c3b8,6)
   B(-w*.18,j*2.05,y+1.79,3.87,1.39,.17,0x838d91,screenWall)
  }
 }
 function colonnade(w,d,forward=false){
  let f=5,F=4.17,h=f*F+1
  cover(0,0,w,d)
  B(0,0,0,w,d,h,pale,stone)
  B(0,0,0,w+.38,d+.38,.75,0xb5aea0,stone)
  edges(w,d,(l,i)=>{
   if(forward&&i%2){
    for(let j=0;j<f;j++)B(-l*.31,.06,1.34+j*F,2.19,.29,2.91,window,sash,.25)
    B(-l*.195,.18,0,.45,.41,h,trim)
    return
   }
   let n=max(2,round((l-2)/4.44))
   B(0,.092,.83,l-2.14,.24,h-1.36,recess)
   lineOf(n,l-2.29,(x,sp,a)=>{
    for(let j=0;j<f;j++)B(x,.27,1.45+j*F,sp-.66,.23,2.47,window,sash,((j+1)*13+a*9)%19/21)
   })
   for(let j=0;j<f;j++){
    let y=j*F+4.07
    B(0,.34,y,l-1.71,.51,1.23,j===f-1?trim:0xc6c9bf,stone)
    if(j<f-1)for(let t=0;t<2;t++)B(0,.53,y+.29+.48*t,l-1.43,.33,.18,0x889894)
   }
   at(0,.51,0,()=>verticalPiers(l-2.08,n,.61,h-.73,.67,1.13,pale))
  })
  cap(w+1.8,d+1.8,h+.09)
 }
 for(let s of duo){
  at(s*39.4,-9.96,0,()=>colonnade(34.1,18.7))
  at(s*43.42,15.51,0,()=>colonnade(25.89,15.51,true))
  at(s*17.39,-6.5,0,()=>{
   let w=13.93,d=26.65
   cover(0,0,w,d)
   B(0,0,0,w,d,29.6,pale,stone)
   B(0,0,0,w+.34,d+.37,1.16,0xb6afa2,stone)
   edges(w,d,(l,i)=>{
    if(i%2){
     for(let j=0;j<5;j++)B(4.2,.18,j*4.23+1.35,3,.36,2.7,window,sash,.57)
     B(0,.11,23.12,l,.58,1.32,trim)
     return
    }
    B(0,.19,.85,7.3,.62,20.47,recess)
    for(let j=0;j<5;j++){
     let y=1.31+4.08*j
     for(let u of duo)B(1.82*u,.58,y,2.92,.22,2.76,window,sash,.3+((j+3*u+6)%3)/4.44)
     for(let t=0;t<3;t++)B(0,.73,y+2.91+.36*t,7.35,.43,.2,trim)
    }
    B(0,.78,.87,.53,.56,21.18,pale)
    for(let u of duo){
     B(u*5.45,.29,.22,2.87,.99,23.27,pale,stone)
     B(u*5.98,.7,20.42,.89,.92,10.51,trim,stone)
    }
    B(0,.47,21.51,12.86,1.19,.78,trim,stone)
    B(0,.48,22.29,10.43,.29,5.83,0xe8e6da,stone)
    B(0,.76,22.94,5.64,.42,4.39,trim,stone)
    B(0,.98,23.34,4.65,.16,3.57,window,sash,.39)
    B(0,.51,27.99,13.47,1.32,.71,trim,6)
   })
   B(0,0,28.63,w+.83,d+.87,.56,trim,6)
   B(0,0,29.21,w-.83,d-1.04,2.34,0x4b5552,screenWall)
   edges(w+.55,d+.99,(l,i)=>verticalPiers(l-1,i%2?6:3,29.19,2.4,.71,1.09,pale))
   B(0,0,31.39,17.6,29.57,.64,ivory,6)
   hip(17.91,29.71,32.54,4.51,slate,.95,6)
   for(let v of duo)at(0,v*11.73,v===1?0:PI,()=>gable(9.86,2.39,32.6,3.83,pale,0xa7b4b8,trim,7))
  })
 }
 // Stacked walkways can be seen through the high central opening.
 for(let j=0;j<3;j++){
  B(0,-14.7,5.11+j*4.14,21.26,4.47,.57,0xc8c4b9,stone)
  B(0,-12.54,5.62+j*4.14,21.26,.35,1.1,0x859399,screenWall)
 }
 B(0,-4.6,16.33,21.4,17.62,.89,0xbcb9ab,stone)
 B(0,-4.6,17.2,21.4,17.6,4.61,pale,stone)
 for(let s of duo)at(0,-4.6+8.91*s,s>0?0:PI,()=>{
  B(0,.36,17.31,21.38,1.05,1.6,trim,stone)
  B(0,.39,19.22,21.39,.91,2.38,window,sash,.68)
  verticalPiers(21,6,19.01,2.7,.41,1.44,pale)
  B(0,.86,17.11,1.37,.27,1.85,0xb18450,stone)
 })
 cap(21.19,19.48,21.98)
 ring(0,-.27,.024,6.73,.62,.042,0xa6a29a,0,28)
 disc(0,-.27,.012,6.49,.029,0xd2caba)
 for(let i of [-1,1])at(i*9.43,2.3,0,()=>{
  B(0,0,.15,1.29,1.46,5.01,0x9d968a,stone)
  B(0,2.23,4.84,2.09,6.2,1.02,0x8a7d66)
 })
 B(0,4.51,4.9,20.17,2.81,1.13,0x847b68,stone)
 B(0,4.61,5.96,20.51,2.95,.33,trim,6)
}
function lingHall(){
 // The tower stands at the west end of a low courtyard, off the podium axis.
 const facade=0xf0e4d0,stonework=0xe3d2b7,window=0x236765,frame=0xb09070
 at(0,-10.47,0,()=>{
  cover(0,0,27.65,25.6)
  B(0,0,0,27.65,25.6,64.96,facade,stone)
  B(0,0,0,28.53,26.21,1.23,frame,stone)
  edges(27.65,25.6,(l,face)=>{
   const n=face%2?8:7
   for(let s of duo){
    B(s*(l/2-1.47),.51,.1,2.91,1.17,61.26,0xddc5a9,stone)
    B(s*(l/2-2.94),.76,.05,.31,.75,61.44,0x435763)
    B(s*1.08,.43,.48,.87,.83,51.39,stonework,stone)
   }
   for(let j=0;j<16;j++){
    let y=1.04+j*3.69
    lineOf(n,l-6.34,(x,d,i)=>{
     if(j>=14&&i>=3&&i<n-3)return
     let dx=n%2===0?x:x+.034
     B(dx,.19,y,.616*d,.32,j>13?3.16:2.27,tint(window,.89+((i*3+j*7)%11)*.022),sash,((i*7+j*11)%13)/13)
    })
    if(j%3===1||j===13)B(0,.25,y+2.73,l-4.79,.39,.24,stonework)
   }
   B(0,.4,52.04,5.61,.63,7.59,frame,stone)
   B(0,.86,52.42,5.12,.41,6.72,0x29566b,curtain,.41)
   B(0,.82,60.16,l+.94,1.36,.73,cream,6)
   B(0,.42,61.08,l-1.66,.39,2.96,0x374f52,screenWall)
   at(0,.74,0,()=>verticalPiers(l-2.21,6,60.99,3.84,.65,.67,facade))
  })
  B(0,0,64.72,29.34,27.21,1.04,stonework,6)
  B(0,0,65.68,31.72,29.36,.67,ivory,6)
  hip(31.82,29.55,66.86,9.23,0xac392e,.99,10)
  B(0,0,76.16,1.02,1.02,1.46,0x655c59)
  B(0,0,77.59,.17,.17,3.17,ink)
 })
 function base(w,d,door=false){
  cover(0,0,w,d)
  B(0,0,0,w,d,13.12,facade,stone)
  B(0,0,0,w+.25,d+.25,1.1,0xcdac86,stone)
  edges(w,d,(l,i)=>{
   let n=max(2,round(l/3.75))
   for(let j=0;j<3;j++){
    let y=1+j*4.13
    lineOf(n,l-2.32,(x,sp,u)=>{
     if(door&&!i&&abs(x)<6)return
     B(x,.18,y,sp*.75,.37,2.51,0x447574,sash,((u+j*11)%9)*.11)
    })
    B(0,.32,y+2.95,l+.68,.81,.54,tint(stonework,.97),6)
   }
   B(0,.19,12.29,l+.31,.62,1.22,0xc99365,stone)
  })
  terrace(w,d,13.52,0xe8d2b8,0x766d67)
  if(door)at(0,d*.5,0,()=>{
   B(0,.34,0,11.71,1.47,12.32,0xd7c7af,stone)
   B(0,1.22,1.3,9.36,.53,10.2,0x2a4f50,curtain,.49)
   for(let h of [4.5,8.61,12.61])B(0,1.63,h,12.3,2.81,.61,cream,6)
   for(let u of [-5.62,-1.99,1.99,5.62])B(u,2,0,.87,1.54,12.68,stonework,stone)
   at(0,2.66,0,()=>steps(12,2.27,1.38,5))
  })
 }
 for(let s of duo)at(s*16.79,7.89,s*H,()=>base(34.32,9.36))
 at(0,27.34,0,()=>base(39.24,10.85,true))
 at(0,3.46,0,()=>entry(9.32,4.87,stonework))
}
function lawHouse(){
 // The moon gates are different. A stone ring stands in front of the inner
 // bridges; the other opening is cut through an orange and grey brick wall.
 const gray=0x777778,rust=0xc67042,trim=0xe2d5bd,alu=0x9cabb3,glass=0x3c5360
 function moon(r,y,thick,depth,wall=0){
  const rows=28,b=r+thick
  for(let j=0;j<rows;j++){
   let k=(2*(j+.5)/rows-1)*b,u=sqrt(max(0,r*r-k*k)),v=sqrt(max(0,b*b-k*k))
   if(k<-.74*b){u=r*.54;v=u+thick*1.25}
   let h=y+k-b/rows
   for(let s of duo){
    B(s*(v+u)/2,0,h,v-u+.052,depth,2*b/rows+.018,trim,stone)
    if(wall)B(s*(wall+v)/2,0,h,wall-v+.023,depth-.49,2*b/rows+.018,rust,fired)
   }
  }
  for(let s of duo){
   B(s*(r*.54+thick*.6),0,y-b,1.53*thick,depth+.51,2.2*thick,trim,stone)
   B(s*(r*.54+thick*.6),depth*.5+.28,y-b+.86*thick,thick*.83,.12,thick*.83,0xa58e74,stone)
  }
 }
 function court(width,depth,inner,solid){
  let t=(width-inner)/2,e=depth/2,r=solid?4.69:5.33,q=solid?.85:.91
  for(let s of duo){
   at(s*(width-t)/2,0,0,()=>{
    cover(0,0,t,depth)
    B(0,0,0,t,depth,16.61,gray,fired)
    B(0,0,0,t+.21,depth+.21,1.78,0xc3b698,stone)
    for(let k of [1.88,3.96,6.07,8.139,10.21,11.15,13.06])frieze(t,depth,k,k===10.21?.68:.081,k===10.21?rust:0xc8ac90)
    B(-s*(t/2-1.02),e+.14,1.72,2.16,.42,14.62,rust,fired)
    B(0,0,15.45,t+.4,depth+.39,1.56,alu,screenWall)
    for(let i of [-1,1])B(i*t*.26,e+.23,12.78,1.02,.33,1.14,0x242b30)
    for(let i of [-H,H])at(sin(i)*t*.5,0,i,()=>{
     for(let k=0;k<3;k++)
      lineOf(6,depth-1.96,(x,sp,j)=>{
       B(x,.19,k===0?1.51:2.46+k*4.19,k===0?1.86:1.23,.27,k===0?3.17:1.78,0x354449,sash,((k*2+j)%5)*.17)
       if(!k&&j<4)B(x+1.12,.31,3.35,.44,.18,.6,0xd1a552)
      })
    })
    terrace(t,depth,16.97,0xadb3b2,0x878b8f)
   })
  }
  for(let j=0;j<2;j++){
   let y=5.51+j*4.69
   B(0,-1.62,y,inner+.1,4.1,.79,0xbdb9ac,stone)
   for(let s of duo){
    B(0,-1.62+s*1.93,y+.77,inner,.3,.84,0x425559,screenWall)
    B(0,-1.62+s*1.93,y+1.54,inner+.1,.38,.14,0x363a36)
   }
  }
  B(0,0,1.19,inner,depth, .43,0xc3c1b5,stone)
  // Open roof grid, with actual gaps through which the bridge is visible.
  for(let j=-4;j<=4;j++)B(inner*j*.115,0,16.28,.14,depth,.32,alu,6)
  lineOf(11,depth,(z)=>B(0,z,16.35,inner,.14,.23,alu,6))
  for(let k of [1,-1]){
   at(0,k*(e-.72),k===1?0:PI,()=>{
    if(solid||k===-1){
     moon(r,r+q+1.59,q,2.4,inner*.5)
     B(0,0,1.58+2*(r+q),inner,1.91,16.57-1.58-2*(r+q),rust,fired)
     B(0,0,15.49,inner,2.23,1.42,alu,screenWall)
     lineOf(5,inner-.13,(x)=>B(x,1.03,13.41,.91,.36,1.06,0x322f29))
    }else moon(r,r+q+1.59,q,1.58)
   })
  }
  at(0,e,0,()=>steps(inner+.51,4.22,1.58,8))
  at(0,-e,PI,()=>steps(inner,.99,1.58,4))
 }
 court(38,21,16.2,false)
 at(-65,-2.37,0,()=>court(38.9,27.26,14.26,true))
 // The eastern block is joined by an elevated strip across the entrance path.
 B(-32.46,4.06,6.1,27.95,9,.82,0xc2bdb2,stone)
 B(-32.46,4.06,6.91,27.95,8.62,6.71,glass,curtain,.37)
 for(let j of [6.89,10.03,13.6])B(-32.46,4.06,j,28.04,9,.52,alu,6)
 for(let u of [-23,-34])B(u,4.12,.03,1.24,1.28,6.3,gray,fired)
 // Arc along the canal. Its ends join the two entrances, leaving a treed court.
 let n=32
 for(let j=0;j<n;j++){
  let a=(j+.5)/n*PI,x=-32.5+cos(a)*33,z=-10.1-sin(a)*28.2
  at(x,z,H+a,()=>{
   if(j%2===0)B(0,0,0,.88,.88,5.86,0xbfbcb3,stone)
   B(0,0,5.55,3.78,9.52,8.48,glass,curtain,.12+((j*11)%13)*.056)
   for(let h of [5.41,9.62,13.71])B(0,0,h,3.97,10.1,.68,0xc1c6c6,6)
   B(0,4.93,6.18,.16,.24,7.62,0xe0e1da)
   B(0,5.03,12.41,3.75,.23,1.49,0x8b969b,screenWall)
   soft(0,0,3.9,9,0,.58)
  })
 }
 for(let x of [-37,-31,-23])tree(x,-19,10,.29)
}
// Dongwu Bridge. The bank view and overhead view come from the same graded
// strip as the walker, pedestrians and route. Heights are illustration units.
function bridge(){
 const p=[],half=3.92,sill=half-.24,rail=0x8ac2a9,cap=0xc1dfc9,cement=0xd4cabe
 // The lower turn approaches from the south. It crosses UNDER the start
 // of the straight span before rising around the west-bank garden.
 for(let i=0;i<=16;i++){
  let t=i/16,a=t*H
  p.push({x:120+25.1*sin(a),z:68+34*cos(a),y:.024+1.14*t*t})
 }
 for(let i=1;i<=36;i++){
  let a=H+i*TAU/48
  p.push({x:128+17.1*sin(a),z:68+17.1*cos(a),y:1.164+5.52*i/36})
 }
 const join=p.length-1
 // x, z, elevation and their first derivatives dz/dx, dy/dx.
 // Keep the east road clear, then use the full approach to the next junction.
 const grades=[
  [128,85.1,6.684,0,.0685],[150,83.7,8.48,-.107,.082],
  [176,80.5,9.94,-.14,0],[194,77.76,9.64,-.167,-.037],
  [211,74.65,8.73,-.203,-.086],[226,71.28,6.73,-.247,-.17],
  [253,64.12,1.73,-.29,-.167],[267,60,.024,-.265,0]
 ]
 const blend=(a,b,da,db,l,t)=>lerp(a,b,ease(t))+l*t*(1-t)*((1-t)*da-t*db)
 for(let i=1;i<grades.length;i++){
  let [x,z,y,dz,dy]=grades[i-1],[u,v,h,dv,dh]=grades[i],l=u-x,n=ceil(l/3.4)
  for(let j=1;j<=n;j++){
   let t=j/n
   p.push({x:x+t*l,z:blend(z,v,dz,dv,l,t),y:blend(y,h,dy,dh,l,t)})
  }
 }
 for(let a of [p.slice(0,join+1),p.slice(join)]){
  road(a.map(q=>[q.x,q.z]),half*2,0,{deck:a.map(q=>q.y)})
 }
 // Miter the edges at the shared station. No plate overlaps the next one.
 for(let i=0;i<p.length;i++){
  let a=p[max(0,i-1)],b=p[i],c=p[min(p.length-1,i+1)]
  let u=atan2(b.z-a.z,b.x-a.x),v=atan2(c.z-b.z,c.x-b.x)
  if(!i)u=0
  if(i===p.length-1)v=u
  let m=1+cos(v-u)
  b.nx=-(sin(u)+sin(v))/m;b.nz=(cos(u)+cos(v))/m
  b.depth=i<=join?1.03:1.17+.39*max(0,1-min(abs(b.x-149),abs(b.x-190))/8)
 }
 const vertex=(a,d,h)=>[a.x+a.nx*d,a.y+h,a.z+a.nz*d]
 function quad(a,b,c,d,col,kind=0){
  let f=facets,n=f.p.length/3,[r,g,k]=rgb(col)
  let normal=V(...b).sub(V(...a)).cross(V(...d).sub(V(...a))).normalize()
  for(let v of [a,b,c,d]){
   f.p.push(...v);f.n.push(normal.x,normal.y,normal.z)
   f.c.push(r,g,k,kind);f.code.push(part,0);f.uv.push(0,0)
  }
  f.i.push(n,n+1,n+2,n,n+2,n+3)
 }
 current.bridgeSolids=[];by.bridge.boxes=[]
 for(let i=0;i<p.length-1;i++){
  let a=p[i],b=p[i+1]
  let A=(r,h)=>vertex(a,r,h),D=(r,h)=>vertex(b,r,h)
  // Swept cross-sections supply top, both sides and soffit. Adjacent spans
  // share end vertices, even where the ramp leaves the circle.
  function band(lo,hi,floor,top,color,kind=0,toFloor=floor){
   let l0=A(lo,floor),r0=A(hi,floor),l1=D(lo,toFloor),r1=D(hi,toFloor)
   let t0=A(lo,top),s0=A(hi,top),t1=D(lo,top),s1=D(hi,top)
   quad(t0,s0,s1,t1,color,kind)
   quad(l0,l1,r1,r0,color,kind)
   quad(l0,t0,t1,l1,color,kind)
   quad(r0,r1,s1,s0,color,kind)
   if(!i)quad(l0,r0,s0,t0,color,kind)
   if(i===p.length-2)quad(l1,t1,s1,r1,color,kind)
  }
  function paintLine(l,r,y,col){
   quad(A(l,y),A(r,y),D(r,y),D(l,y),col,6)
  }
  // Proxies are used for picking, overhead clearance and the third-person
  // camera only. No additional geometry or draw calls for these volumes.
  function solid(r,w,bottom,top){
   let [x,y,z]=A(r,0),[u,h,v]=D(r,0),length=hypot(u-x,v-z)
   let c=(u-x)/length,s=(z-v)/length,base=(y+h)/2+bottom,thick=top-bottom
   let q={x:(x+u)/2,z:(z+v)/2,w:length/2+.065,d:w/2,base,top:base+thick,c,s,kind:0,n:part,deck:true,slope:(h-y)/length}
   current.bridgeSolids.push(q)
   by.bridge.boxes.push([q.x,q.z,q.base,q.w,q.d,thick,c,s])
  }
  band(-2.97,2.97,-a.depth,-.42,0xb0a89c,0,-b.depth)
  band(-half,half,-.5,-.055,cement)
  band(-half+.24,half-.24,-.08,0,0x77797d,26)
  solid(0,2*half,-max(a.depth,b.depth),0)
  paintLine(-.066,.066,.027,0xecd398)
  if(i===39||i===40){
   for(let j=0;j<7;j++){
    let u=-3.44+j*1.02
    paintLine(u,u+.51,.052,0xf5f0de)
   }
  }
  for(let side of duo){
   if(side===1&&(i===39||i===40))continue
   let r=side*sill
   band(r-.235,r+.235,-.075,.24,0xe9e4d9,6)
   band(r-.067,r+.067,.445,.55,rail,6)
   band(r-.083,r+.083,1.295,1.429,rail,6)
   band(r-.119,r+.119,1.56,1.726,cap,6)
   paintLine(r-.492*side-.07,r-.492*side+.07,.026,0xf4f0df)
   solid(r,.46,0,1.73)
  }
 }
 // The open pale-green rail is low enough to see the river while walking.
 for(let i=0;i<p.length;i++){
  let a=p[i],b=p[i+1],angle=atan2(a.nx,a.nz)
  for(let side of duo){
   if(side===1&&i===40)continue
   let [x,y,z]=vertex(a,side*sill,.195)
   B(x,z,y,.206,.204,1.61,rail,6,0,angle)
   if(i%3===0||!b)B(x,z,y+1.53,.286,.284,.163,cap,6,0,angle)
   if(!b||side===1&&i===39)continue
   let [u,h,v]=vertex(b,side*sill,.52),m=ceil(hypot(u-x,v-z)/.73)
   for(let j=1;j<m;j++){
    let t=j/m
    B(lerp(x,u,t),lerp(z,v,t),lerp(y+.31,h,t),.083,.08,.82,rail,6,0,angle)
   }
  }
  if(i===23||i===34||i===46||i>join&&(i-join)%7===4){
   // Slender lighting columns sit over the kerb, outside both lanes.
   let [x,y,z]=vertex(a,-sill,0)
   B(x,z,y,.208,.208,5.82,0x4e6568)
   B(x,z,y+5.78,.46,.46,.17,0x354b50)
   B(x,z,y+5.92,.43,.43,.5,0xffedbd,4,.91)
   B(x,z,y+6.42,.5,.5,.14,0x4b5d60,6)
   lamps.push([x,y+6.12,z])
  }
 }
 // Separate supports touch the banks, never the navigable channel, the
 // carriageway on Moye Road, or the lower turn of the approach.
 function pier(a,wide=false){
  let h=a.y-a.depth,angle=atan2(a.nx,a.nz)
  at(a.x,a.z,angle,()=>{
   let w=wide?2.19:1.51,spread=wide?4.78:3.43
   B(0,0,0,w+.65,spread+.54,min(h,.65),0xb9b4a6)
   B(0,0,.29,w,spread,h-.28,0xc9c1b2)
   B(0,0,h-.53,w+.4,5.82,.76,0xbdb5a7)
   B(0,0,h-.16,w+.67,6.16,.33,0xd4ccbd)
   soft(0,0,w+.7,spread+.8)
  })
 }
 for(let i of [23,30,37,44,50])pier(p[i])
 for(let x of [131,150,191,217,233,246]){
  let a=p.slice(join).reduce((u,v)=>abs(v.x-x)<abs(u.x-x)?v:u)
  pier(a,x>144&&x<208)
 }
 // West-side stairs meet the circular road at its existing elevation.
 // The two flights share one landing over the narrow canal.
 const landing=p[40].y,foot=102.65,edge=2.65,run=11.6,risers=20
 B(104.12,68,landing-.57,7.01,edge*2,.55,cement,6)
 B(102.65,68,0,2.8,3.04,landing-.48,0xbab4a7)
 B(100.77,68,landing,.22,2*edge,1.48,rail)
 let steps=[]
 for(let s of duo){
  let start=68+s*edge,end=start+s*run
  // Level access from the riverbank path on each side.
  road([[91,end+s*1.25],[foot,end+s*1.25],[foot,end]],3.65,-1)
  steps.push([foot,end],[foot,start])
  for(let j=0;j<risers;j++){
   let z=start+s*run*(j+.5)/risers,y=landing*(1-(j+.5)/risers)
   B(foot,z,0,3.94,run/risers+.008,y,j%2?0xded8c9:0xd4cfc0,6)
   for(let k of duo){
    let x=foot+k*1.815
    B(x,z,y-.28,.214,run/risers+.025,.5,cement,6)
    B(x,z,y+1.13,.194,run/risers+.034,.274,rail,6)
    if(j%2===0||j===risers-1)B(x,z,y,.131,.137,1.36,rail,6)
   }
  }
  for(let x of [100.83,104.46]){
   B(x,start,landing,.196,.196,1.51,rail,6)
   B(x,start,landing+1.42,.26,.252,.16,cap,6)
  }
  for(let y of [.18,.65,1.27])B(105.93,start,landing+y,3.13,.152,.17,rail,6)
  for(let x of [105.2,106.2,107.32])B(x,start,landing,.132,.135,1.42,rail,6)
 }
 road([steps[0],steps[1],[foot,68],steps[3],steps[2]],3.9,0,{deck:[.022,landing,landing,landing,.022],stairs:true})
 road([[foot,68],[p[40].x,68]],5.29,0,{deck:[landing,landing],stairs:true})
 // The approach crosses a second, narrow canal at grade.
 track([[92,102],[120,102]],7.16,'#77797d',null,true)
 track([[95,102],[120,102]],.15,'#f4d794',null,true)
 for(let side of duo){
  let z=102+3.69*side
  track([[95,102+side*3.19],[120,102+side*3.19]],.16,'#eeeadd',null,true)
  let length=side<0?15.52:11.93,n=side<0?9:7,x=104.31+length/2
  B(x,z,0,length,.35,.34,cement,6)
  B(x,z,.32,length,.15,.2,rail,6)
  B(x,z,1.3,length,.16,.15,cap,6)
  for(let i=0;i<=n;i++)B(104.4+i*(length-.18)/n,z,.31,.163,.18,1.15,rail,6)
 }
 // Low clipped planting gives a height reference inside the green.
 for(let s of duo){
  let x=130+s*3.52,z=67.7-s*4.2
  ring(x,z,0,2.78,1.63,1.12,0x628e36,2,12,.2*PI+s*H,1.37*PI+s*H)
  ring(x,z,1.1,2.73,1.39,.54,0x85aa3e,2,12,.2*PI+s*H,1.37*PI+s*H)
  soft(x,z,5.4,5.2,0,.51)
 }
 // Low retaining walls close the final approach over the east bank.
 for(let i=0;i<p.length-1;i++){
  let a=p[i],b=p[i+1]
  if(i>18&&a.x<245)continue
  for(let side of duo){
   let r=side*3.08,A=vertex(a,r,-.37),B=vertex(b,r,-.37)
   if(A[1]<=0&&B[1]<=0)continue
   let v=[[A[0],-.07,A[2]],[B[0],-.07,B[2]],B,A]
   if(side<0)v.reverse()
   quad(...v,0xbeb7a8)
  }
 }
}

// The two newer gateways share the old inscription. Dushu Lake has a
// dressed arch surround. The Future campus gate has a flush white finish.
function campusArch(lakeSide=false){
 const face=lakeSide?0xf8f4ef:0xfffef5,shadow=lakeSide?0xddd8ce:0xe7e2d7
 const cap=lakeSide?0xcbc7bd:0xe8e7da,edge=0xf3efe5
 for(let s of duo){
  B(6.57*s,0,0,3.02,3.62,20.06,face)
  B(6.57*s,0,0,3.34,4.05,.91,shadow,12)
  B(6.57*s,0,14.19,3.55,4.29,.43,edge,6)
  B(6.57*s,0,14.58,3.72,4.66,.37,shadow,6)
  B(6.57*s,0,15.01,3.85,4.85,.34,face,6)
  B(6.57*s,0,18.92,3.52,4.11,.54,edge,6)
  B(6.57*s,0,19.42,3.82,4.51,.32,face,6)
  B(15.02*s,0,0,2.83,3.13,13.51,face)
  B(15.02*s,0,0,3.13,3.51,.88,shadow,12)
  B(10.84*s,0,10.21,5.58,3.11,3.03,face)
  at(10.84*s,0,0,()=>vault(5.61,2.91,3.12,face,0,9),7.35)
  B(12.1*s,0,13.13,8.99,3.49,.39,shadow,6)
  B(12.1*s,0,13.51,9.54,3.86,.44,cap,5)
  for(let k=0;k<6;k++)B((8.19+k*.39)*s,0,13.91,.43,3.26,1.81*(1-k*.158),edge)
  if(lakeSide){
   gardenWall(16.4*s,0,20.2*s,0,4.85)
   for(let t of duo)B(10.84*s,1.57*t,9.9,.76,.39,.97,edge,stone)
  }
 }
 B(0,0,14.71,10.34,3.35,5.59,face)
 at(0,0,0,()=>vault(10.18,5.22,3.36,face,0,14),9.52)
 for(let s of duo)at(0,0,s<0?PI:0,()=>{
  if(lakeSide){
   at(0,1.69,0,()=>archTrim(10.19,5.22,.64,.15,edge,stone,16),9.52)
   for(let j of duo)B(j*5.17,1.79,.93,.23,.16,8.67,edge,6)
  }
  B(0,1.744,15.11,9.72,.173,3.43,face,6)
  B(0,1.827,15.16,9.65,.19,.104,shadow,6)
  raisedLine(0,1.869,16.79,'學大吳東',8.39,1.833,0x302d32)
  B(0,1.69,18.64,10.31,.48,.23,edge)
 })
 B(0,0,19.65,17.21,4.64,.51,edge,6)
 B(0,0,20.16,17.62,4.99,.44,cap,5)
 B(0,0,20.59,17.87,5.16,.32,face,5)
 soft(0,0,33.36,4.14)
}
