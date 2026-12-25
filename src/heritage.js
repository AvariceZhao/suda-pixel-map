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
 let [u,v]=dot(x,z+.46);dials.push([u,v,y+Y,r,A,frame])
 B(x,z+.37,y-.15*r,r*.27,.31,r*.3,frame)
}
function clockHall(){
 let tu=0xcf7047,base=0xd5b39c,ice=0xf4d8a4
 cover(0,0,74,25)
 B(0,0,0,74.7,25.45,2.19,0x9c745e)
 B(0,-2,1.74,73.8,20.12,23.15,tu)
 for(let i=0;i<3;i++)B(0,-1,1+i*7.95,74.8,26.4,.62,ice,6)
 for(let s of duo){
  let x=s*24.7
  B(x,.21,1,24.88,25,23.93,s<0?0xc79578:base)
  for(let j of [1,8.15,16.35,22.91,24])B(x,.21,j,25.02,25.43,j>22?1.1:.75,tu)
  for(let i=-1;i<=1;i++)B(x+i*10.9,12.87,1,.92,.67,23,brick)
  at(s*37.06,.08,H*s,()=>{
   for(let j of [1,9,17])for(let i=-2;i<=2;i++)fan(i*4.61,0,j+1.04,2.54,4.81,tu)
  })
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   let u=x+(i-1.5)*5.36,v=2.46+j*7.98
   fan(u,-12.97,v,2.97,4.6,tu,0x4a4950,false,false)
   if(s>0||j===0){
    fan(u,13.02,v,2.82,4.63,tu)
    B(u,13.13,v+4.72,3.56,.72,.65,ice)
   }
  }
 }
 // Large tracery window on the west bay
 B(-24.7,13.16,9.63,17.4,.89,12.96,base)
 for(let s of duo)fan(-24.7+s*8.38,13.7,10.1,2.81,8.44,tu)
 for(let j=-5;j<=5;j++){
  let w=sqrt(30.27-j*j)
  B(-24.7,13.67,16.03+j,w*2+1.2,.78,1.02,ice)
  B(-24.7,14.09,16.03+j,w*2,.34,1.02,0x35576a,3,.78)
 }
 for(let i=-4;i<=4;i++){
  let t=i*TAU/9;for(let d of [1,2,3,4,5])B(-24.7+cos(t)*d,14.37,16.23+sin(t)*d,.57,.28,.6,ice)
 }
 B(-24.7,14.44,15.34,2.38,.38,2.41,ice);B(-24.7,14.74,15.83,1.41,.35,1.44,0x71a497,3,.94)
 for(let j=0;j<3;j++){
  let y=j*7.97+.87
  B(0,8.23,y,25,.54,7.91,0x874933)
  for(let i=-2;i<=2;i++){
   let x=i*4.88,c=0xdc7952
   B(x,8.66,y,3.53,.47,6.5,0x483d41,3,ran())
   archway(x,12.43,y,3.96,1.93,6.67,c)
   B(x,12.43,y+6.55,5.08,1.94,1.61,c)
   if(j>0){
    for(let k=-2;k<=2;k++)B(x+k*.77,13.32,y,.19,.27,1.32,0x643c36)
    B(x,13.3,y+1.33,4.2,.52,.31,0x713c31)
   }
  }
  for(let i=-2.5;i<=2.5;i++){
   let x=i*4.88
   B(x,12.47,y,1.01,1.99,7.1,tu);B(x,12.5,y,1.29,2.21,2.69,ice)
   for(let h of [2.62,5.06])B(x,12.47,y+h,1.47,2.28,.48,ice)
  }
  B(0,12.67,y+7.68,25,2.59,.54,ice)
 }
 for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)fan(i*4.8,-12.17,2+j*8,2.82,4.79,tu,glaze,false,false)
 flights(0,14,22,1.29)
 B(0,0,24.69,75.2,26.74,1.16,tu)
 hip(77.7,29.1,25.82,5.97,0xf8af28,1,6)
 // tower
 at(0,-5.2,0,()=>{
  B(0,0,28,12.66,11.96,18.77,tu)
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
 let c=0xc05b40,r=0xbd3541,trim=0xffcf95
 cover(0,0,48,18)
 B(0,0,0,48,18,19.67,c)
 edges(48,18,(l,j)=>{
  let n=j%2?4:10,d=l/n
  for(let k=0;k<n;k++){
   let x=(k+.5)*d-l/2
   for(let i=0;i<4;i++){
    fan(x,.15,i*4.44+1.24,d*.56,i>=2?3.54:3.1,tint(c,1.31),0x453c43,true)
   }
   if(k>0)B(x-d*.5,.37,.1,.42,.81,19.5,tint(c,1.12))
  }
  for(let h of [.56,9.75,14.36,19.34])B(0,.24,h,l+.92,1.03,.59,trim,6)
 })
 hip(50.53,20.1,20,5.35,r,.55)
 for(let s of duo){
  at(s*21,8,0,()=>{
   B(0,0,0,5.5,5.5,24.75,brick);B(0,0,23.59,6.02,6.16,.72,trim);crest(5.6,5.6,24.74,clay)
   for(let y of [6,12,18])fan(0,2.82,y,1.46,3.3,clay)
  })
  B(s*10,6.8,19.83,5.42,5,3.58,c);B(s*10,9.42,20.3,3.24,.72,2.7,glaze,3,ran());at(s*10,6.8,0,()=>hip(6.3,6,23.23,2.26,0x9c2934,.02))
 }
 at(0,9,0,()=>{
  for(let s of duo)B(s*3.69,0,0,2.03,7,23.57,clay)
  B(0,0,9.71,9.41,7,14.41,clay);B(0,.26,10,9.83,7.18,.73,trim,6)
  archway(0,2.3,0,5.41,2.39,9.75,brick,true)
  B(0,-.44,.28,5.41,.46,8.53,0x543437)
  fan(0,3.51,11.5,4.53,4.64,c,glaze,true)
  fan(0,3.51,17,5.55,5.38,c,0x40414a,true)
  crest(9.42,6.91,24.11,0xc5764c)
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
function archText(){
 // 東吳大學 is read from right to left. Each character itself remains upright.
 B(0,1.756,15.67,10.86,.18,3.12,0xfffaec,6)
 B(0,1.801,14.11,10.96,.24,.104,0xe4d3b9,6)
 raisedLine(0,1.886,15.65,'學大吳東',10.1,2.34,0x302e33)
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
  if(wings)gardenWall(16.3*s,0,(16.44+wings)*s,0,5.3)
 }
 archway(0,0,0,11.36,3.42,13.48,c)
 B(0,0,17.7,17.36,4.46,.6,b);B(0,0,18.27,18.03,4.96,.47,0x7d8078,5)
 archText()
 at(0,0,PI,()=>archText())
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
 eastEaves(21.62,21.62,28.74,7)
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
 let c=0xb35d42,t=0xffdab0
 for(let s of duo)at(s*15,-2,0,()=>block(11,16,2,'brown',{r:4.15,F:5.36,edge:2,roof:0x843b33,door:-1,detail:true}))
 B(0,0,0,20,16,12,brick);cover(0,0,20,17)
 for(let j of [0,1]){
  let y=j*5.94
  for(let i=-2;i<=2;i++){
   fan(i*3.82,8.19,y+.23,3,4.8,c,0x493f43)
   archway(i*3.82,9.92,y,3.14,.62,5.81,c)
   for(let k=-1;k<=1;k++)B(i*3.82+k*.97,10.21,y,.28,.31,1.8,t)
  }
  for(let i=-2.5;i<=2.5;i++)B(i*3.82,9.92,y,.84,1,6.1,c)
  B(0,9.91,y+1.8,19.8,.73,.45,t)
  B(0,9.37,y+5.61,20,3,.57,t)
 }
 hip(23,21,12.74,3.79,0x9c4031,.64)
 B(0,9.61,11.7,8,1.04,1.76,0x7d473c);for(let i=-3;i<=3;i++)B(i,10.21,12.1,.62,.23,.94,ivory)
 flights(0,10.24,8,.96)
}
function museumHall(){
 let c=0xac5c3e
 block(34,20,2,[c,0xa26745,0x9e4033,0x364952,cream],{F:6.54,r:4.4,door:-1,hip:.33,G:5.9})
 B(0,10.24,0,12,3,14.35,0x814d35)
 fan(0,11.91,.41,8.25,12.37,cream,0x596d68)
 for(let s of duo)B(s*4.25,12.13,0,.75,.79,10.71,ivory)
 B(0,12.18,0,5.54,.69,5.2,0x622d21)
 B(0,12.31,5.38,8.6,.47,2.02,0xa03327)
 for(let i=-2.5;i<=2.5;i++)B(i*1.26,12.63,5.75,.92,.19,1.1,cream)
 flights(0,12.7,7,.92)
}
function scienceHall(){
 let c=0xfff8e3,r=0x688597
 for(let s of duo){
  at(s*38.5,0,0,()=>block(36,26,6,'white',{r:3.87,F:3.89,tall:true,door:-1,pier:true,edge:1,roof:r}))
  at(s*17,1,0,()=>{
    block(14,32,7,'white',{r:4.63,F:4.26,door:-1,tall:true,edge:1,roof:0x5a7687})
    for(let t of duo){B(5.83*t,16.44,0,2.52,2,29.43,c);B(6.01*t,15.4,25.34,1.5,1.2,5.15,c)}
    B(0,16.41,20.79,10.62,.95,5.18,0xe9e4cf)
    B(0,17,21.49,6.45,.66,4.38,glaze,3,.91)
    for(let h of [6.3,20.72,25.97,29.52])B(0,16.17,h,14.74,2.89,.91,c)
    B(0,0,30.1,17.88,35,1.26,0xd7d6cb,6)
  })
 }
 B(0,-1,16.4,21.3,16,8.18,c)
 B(0,7.24,20.23,21.29,.94,3.8,0x415563,3,.63)
 B(0,0,24.54,22,17.8,.85,r,5)
 for(let i=-5;i<=5;i++)B(i*1.93,7.68,20.21,.28,.34,4.16,cream)
 B(0,7.57,16.62,21,1.7,.71,0xc4ada0)
 B(0,7.72,18.17,3.21,.36,1.31,0xb79c6b)
 for(let s of duo)B(s*7,0,0,2.41,16,16.8,c)
}
function lingHall(){
 let c=0xffedcd,r=0xa62f24
 cover(0,0,29,26)
 B(0,0,0,28,25,63.85,c)
 edges(28,25,(w,f)=>{
  let n=f%2?7:8
  for(let j=0;j<16;j++){
   let y=.79+j*3.77
   for(let i=0;i<n;i++){
    let x=(i+.5-n*.5)*(w-4)/n
    B(x,.14,y,1.9,.54,j>=14?3.08:2.24,pick([0x407075,0x42777a,0x427379]),3,ran())
   }
   if(j%4===3||j===0)B(0,.08,y+3.13,w+.72,.85,.45,0xd2b997)
  }
  for(let s of duo)B(s*(w*.5-.94),0,0,2.27,2.01,63,0xe0ba91)
  B(0,.53,53.09,4.84,.62,7.37,0x366376,3,.34)
  for(let i=-2;i<=2;i++)B(i*5,.06,61.43,3.63,.74,2.59,glaze,3,ran())
 })
 B(0,0,60.42,29.78,26.2,.81,ivory);B(0,0,64.34,33.81,29.43,1.57,cream)
 hip(32.5,28.71,66,9.82,r,.99,8);B(0,0,76.22,.5,.48,5,milk)
 for(let s of duo)at(0,s*18.31,s>0?0:PI,()=>block(48,12,3,'rose',{F:4.85,edge:1,band:true,horizontal:true}))
}
function lawHouse(){
 // The brick moon gate has a full circular opening
 let c=0xb3ada0,tr=0xe8e4d7
 for(let s of duo){
  at(s*24,0,0,()=>{block(29,19,3,'white',{horizontal:true,F:4.36,door:-1,band:true});B(0,9.4,0,29,1.12,14.11,c)})
  for(let j=0;j<14;j++){
   let b=sqrt(max(0,6.2**2-(j-6)**2))
   B(s*(b+10)*.5,8.13,j+.32,10-b,4,1.03,c)
   if(b>0)B(s*(b+.43),10.11,j+.32,1,.78,1.12,tr)
  }
  B(s*9,0,0,1.97,18,14,c)
 }
 B(0,0,13.94,79,20,.88,tr,5)
 B(0,0,14.82,76.1,18.62,.39,0x899a9d,5)
 for(let s of duo)at(s*28.7,-18.7,H,()=>block(18,13,3,'glass',{F:4.2,door:-1,band:true}))
 for(let j=0;j<=21;j++){
  let a=(j-10.5)*.102
  at(sin(a)*40,-cos(a)*40,PI-a,()=>{
   B(0,0,0,1,1,12.2,0xbabbbc)
   B(0,0,5.14,5.51,11,8.46,0x547581)
   for(let h of [5.22,9.41,13.31])B(0,0,h,5.68,12,.8,0xdfded0,5)
   B(0,5.6,6.13,3.75,.63,2.74,glaze,3,ran())
   B(0,5.6,10.22,3.75,.63,2.94,glaze,3,ran())
   soft(0,0,4.83,9,0,.72)
  })
 }
}
function flyover(ps,w,heights,parapet=0xe6d0ab,street=0x938d86){
 let n=ps.length-1
 for(let i=0;i<n;i++){
  let [x,z]=ps[i],[u,v]=ps[i+1],l=hypot(u-x,v-z),a=atan2(z-v,u-x),h=heights[i],t=heights[i+1],b=(h+t)*.5
  at((x+u)/2,(z+v)/2,a,()=>{
   B(0,0,b-1.51,l+.74,w,1.41,parapet)
   B(0,0,b-.18,l+.73,w-.63,.21,street)
   for(let s of duo){
    B(0,s*(w-.62)/2,b-.21,l+1.53,.62,1.58,parapet,6)
    B(0,s*(w-.58)/2,b+1.27,l+1.5,.73,.35,ivory,6)
    if(i%4===0)B(-l*.49,s*(w-.68)/2,b-.07,.94,.94,2.15,parapet)
   }
   if(i%6===3&&b>1.46&&!(ps.length===49&&i>=39))B(0,0,0,2.32,w*.59,b-1,0xc6b99a)
  })
 }
 road(ps,w,0,{deck:heights})
}
function bridge(){
 let ps=[],ys=[]
 for(let i=0;i<=48;i++){
  let a=i*TAU/48;ps.push([128+sin(a)*17.1,68+cos(a)*17.1]);ys.push(.52+6.49*i/48)
 }
 // west ramp enters at the south, turns through a full spiral, then spans the moat
 flyover(ps,6.45,ys)
 let a=[[128,85.1],[143,85.1],[164,83],[187,81],[205,79],[219,76],[233,74]]
 let h=[7,7.15,7.5,7.1,5,2.67,.47]
 let q=[a[0]],Y0=[h[0]]
 for(let i=1;i<a.length;i++){
  let n=ceil(hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1])/4.4)
  for(let j=1;j<=n;j++){q.push(a[i-1].map((v,k)=>lerp(v,a[i][k],j/n)));Y0.push(lerp(h[i-1],h[i],j/n))}
 }
 flyover(q,7.8,Y0)
 for(let i=2;i<q.length-1;i+=5)lamp(q[i][0],q[i][1]-3.36,Y0[i])
 B(128,68,0,1.42,1.42,1,0x9b785c)
}
