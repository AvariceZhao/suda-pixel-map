// Shared campus building types. Entries and labels stay separate for each mapped building.
function makeZone(zone){
 return (id,n,x,z,h,cat,desc,opt,draw)=>{
  let p=spot(id,n,x,z,h,cat,desc,{zone,...opt})
  if(draw)stamp(id,x,z,opt.a||0,draw)
  return p
 }
}
function residence(w=36,d=12,f=5,c='ivory',o={}){
 const id=spots[part-1]?.id||''
 // Groupings reflect the different generations of apartments in each compound.
 if(site===1){
  if(/^dHome(101|107|203|204)$/.test(id))return renovatedHall(w,d,f,id.slice(5))
  if(id.startsWith('dTeacher'))return hallResidence(w,d,f,'faculty',o)
  if(/^dHome[AB]|^southDorm/.test(id))return hallResidence(w,d,f,'phase2',o)
  return hallResidence(w,d,f,/^dHome1/.test(id)?'eastHall':'westHall',o)
 }
 if(site===2)return hallResidence(w,d,f,/^yDorm[0-3]$/.test(id)?'canal':'southCourt',o)
 if(id==='new5')return hallResidence(w,d,4,'newFive',o)
 if(/^b1[345]$/.test(id))return hallResidence(w,d,4,'gardenCourt',o)
 if(id==='qian4'||id==='jingwen')return hallResidence(w,d,f,id==='qian4'?'gallery':'qianZhuang',o)
 if(id==='main7'||id==='qian3'||id.startsWith('grad'))return hallResidence(w,d,f,id==='main7'?'oldSeven':'graduate',o)
 if(/^eHomeov|^eDorm1[5-8]$/.test(id))return hallResidence(w,d,f,'visiting',o)
 if(/^eHome|^eDorm/.test(id))return hallResidence(w,d,f,/^eDorm(1[123]|[5678])$/.test(id)?'riverside':'eastRows',o)
 if(id==='northDorm'||id.startsWith('nDorm'))return hallResidence(w,d,f,w>25?'textile':'annex',o)
 return hallResidence(w,d,id==='b11'?3:f,/^b1[67]$/.test(id)?'track':id==='b12'||id==='changyue'?'annex':'westCourt',o)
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
