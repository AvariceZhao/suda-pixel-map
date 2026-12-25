// Shared campus building types. Entries and labels stay separate for each mapped building.
function makeZone(zone){
 return (id,n,x,z,h,cat,desc,opt,draw)=>{
  let p=spot(id,n,x,z,h,cat,desc,{zone,...opt})
  if(draw)stamp(id,x,z,opt.a||0,draw)
  return p
 }
}
function residence(w=36,d=12,f=5,c='ivory',o={}){
 let [base,b,cap,gl,tr]=palettes[c],F=o.F||3.44,h=F*f+.78
 block(w,d,f,c,{F,G:o.G||4.22,r:o.r??2.67,roof:o.roof||0x9c5540,edge:1,hip:.39,frieze:true,door:-1})
 let n=max(2,round(w/5)),dx=(w-1.53)/n
 if(!o.plain){
  let edge=d*.5
  for(let i=0;i<f;i++){
   let y=.67+i*F
   B(0,edge+.54,y+.03,w-.62,1.65,.27,tr,6)
   B(0,edge+1.25,y+.51,w-.84,.24,.68,o.rail||b,6)
   B(0,edge+1.25,y+1.02,w-.78,.32,.21,tr,6)
   for(let j=0;j<n;j++){
    let x=(j-(n-1)/2)*dx
    if(j<n-1)B(x+dx*.5,edge+.63,y,.24,1.5,1.19,tr,6)
    if(ran()<.42&&i>0)B(x+.24,edge+1.17,y+1.05,1.21,.24,1.02,pick([0xb9dbe0,0xebc756,0xe8906d,0xffefce,0x6695ab,0x678883]),6)
   }
  }
  for(let j=0;j<=n;j+=3)B((j-n*.5)*dx,edge+.68,.35,.42,1.36,h-.45,base,6)
 }
 if(!o.noEntry)at(0,d*.5+1.34,0,()=>entry(min(5.1,w*.29),3.31,tr))
 if(o.ac){
  let step=w/max(4,round(w/4.4))
  for(let x=-w/2+step;x<w/2-.5;x+=step)for(let i=1;i<f;i++)B(x,-d*.5-.52,.5+i*F,1.48,.91,.85,0xdfdfcf,6)
 }
}
function bikeRack(x,z,w=15,a=0,dry=false){
 at(x,z,a,()=>{
  let clr=pick([0x788980,0x91aaa6,0x71959e])
  for(let s of duo)for(let v of duo)B(s*(w*.5-.58),v*1.6,0,.26,.26,3.56,ink)
  for(let j=-1;j<2;j++)B(0,j*1.63,3.59-abs(j)*.29,w+.66,1.73,.3,dry?0xf4e3bd:clr,6)
  for(let i=0,n=floor(w/2);i<n;i++){
   let t=(i-n/2+.5)*2
   if(dry){
    B(t,0,1.14,.93,.43,1.78,pick([milk,0x57899d,0xb67e70,0xffdb65,0x617488]),6);continue
   }
   if(ran()<.19)continue
   B(t,.1,.92,.69,2.8,.33,pick([0xeaa232,0x247c85,0xdd754a,0x626363]),6)
   for(let v of duo)B(t,1.2*v,.03,.37,.82,1,ink)
   B(t,1.2,1.12,.41,.41,.75,ink);B(t,1.21,1.83,1.27,.28,.21,ink)
  }
  cover(0,0,w,4,0,.42)
 })
}
function signBoard(x,z,y,text,w=17,paint=0x6d3627){
 let size=w/(text.length+.65),h=size*1.22
 B(x,z,y,w,.57,h,paint,6)
 raisedLine(x,z+.338,y+h/2,text,w-size*.54,size*.94,milk,4,.116)
}
function messHall(w,d,f,p,name,accent=0x8c4439){
 let ht=block(w,d,f,p,{F:4.95,band:true,edge:1,G:4.6,horizontal:true,door:-1,roof:0xa67053})
 let l=d*.5
 for(let s of duo){
  B(s*w*.39,l+1.01,.64,1.82,3.45,ht-.31,ivory,6)
  B(s*w*.28,l+1.32,.6,.74,3.76,ht-.32,ivory,6)
 }
 B(0,l+1.9,4.54,w*.79,5.14,1.33,cream,6)
 B(0,l+2.19,5.87,w*.82,5.11,.48,accent,5)
 B(0,l+.62,0,w*.52,1.43,4.75,glaze,3,.97)
 for(let s=-2;s<=2;s++)B(s*w*.102,l+1.39,0,.36,.32,4.7,ivory)
 if(name)signBoard(0,l+4.26,4.84,name,min(16,w*.61),accent)
 flights(0,l+2,w*.58,.78,0,3)
}
function smallHouse(w=17,d=12,c='brown',r=0x96452d,style=0){
 block(w,d,2,c,{r:min(w,d)*.34,F:3.85,roof:r,edge:style%3===1?1:0,hip:style%2?.25:.65,detail:true,G:3.94,door:-1})
 let x=style%2===1?w*.18:style%3===2?-w*.21:0
 let [base,trim,top,gl,st]=palettes[c]
 at(x,d*.5,0,()=>{
  B(0,0,0,5.73,3.79,7.94,base)
  for(let a of duo)B(a*2.39,1.96,.4,.65,.65,7.4,st)
  B(0,2,0,2.48,.37,3.17,wood);B(0,2.22,3.1,4.3,.96,.45,st,6)
  B(0,2.07,4.53,2.2,.43,2.27,gl,3,.66)
  hip(6.62,5.77,7.84,2.37,r,.61);flights(0,2.38,3.56,.68,0,2)
 })
 B(-x*.56,-.94,8.22,1.41,1.66,4.61,brick)
 B(-x*.56,-.94,12.63,1.82,1.96,.42,cream,6)
}
function booth(x,z,w=8,d=5,a=0){
 at(x,z,a,()=>{
  B(0,0,0,w,d,4.46,ivory)
  B(0,0,1.92,w+.23,d+.26,1.79,glaze,3,.76)
  hip(w+1,d+1,4.71,1.67,slate,.5);cover(0,0,w,d)
 })
}
