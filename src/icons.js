const drawings={
 step:'<circle cx="13" cy="4" r="2"/><path d="m5 12 3-3 4-1 3 4 4 1M12 8l-2 6 4 3 2 5m-6-8-2 4-4 3"/>',
 student:'<circle cx="12" cy="5" r="3"/><path d="M5 18v-4q0-4 4-4h6q4 0 4 4v4M9 10v12h6V10M9 16h6"/>',
 target:'<path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/><circle cx="12" cy="12" r="3.4"/>',
 link:'<path d="M9 16H7a5 5 0 1 1 0-10h2m6 0h2a5 5 0 1 1 0 10h-2M8 11h8" transform="rotate(-40 12 12)"/>',
 route:'<circle cx="5" cy="18" r="2.7"/><circle cx="18" cy="5" r="2.7"/><path d="M8 18h9.2c4.4 0 4.4-6 0-6H7C2.5 12 2.5 5 7 5h8"/>',
 house:'<path d="M3 21h18M5 21V4l10-2v19m1-13 4 2v11M8 7h1m2-1h1m-4 5h1m2-1h1M8 15h1m2-1h1M9 21v-3h2v3"/>',
 list:'<path d="M3 20h18M4 20V7l8-4 8 4v13M2 7h20M7 10h10M7 13h10M7 16h6"/>',
 gate:'<path d="M2 5h20M6 3h12M4 21V6m16 15V6M8 21V9h8v12M2 21h5m10 0h5M4 16a2 2 0 0 1 4 0m8 0a2 2 0 0 1 4 0M8 14a4 4 0 0 1 8 0"/>',
 full:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>',
 shrink:'<path d="M3 9h6V4m6 0v5h6M3 15h6v5m6 0v-5h6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',down:'<path d="m6 9 6 6 6-6"/>',
 move:'<path d="M2 12h20M12 2v20M9 5l3-3 3 3m0 14-3 3-3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
 home:'<path d="m2.5 11 9.5-8 9.5 8M5 10v10h5v-6h4v6h5V10"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 0 1 6 0c0 3-3 2.6-3 5m0 3v.1"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
 x:'<path d="M6 6l12 12M6 18 18 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 back:'<path d="M20 12H4m6 6-6-6 6-6"/>',
 swap:'<path d="M7 21V3L3 7m14-4v18l4-4"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 pin:'<path d="M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 stop:'<path stroke-width="3.8" d="M8 5v14M16 5v14"/>',
 play:'<path d="m6 4 14 8-14 8Z" fill="currentColor"/>',redo:'<path d="M4 12a8 8 0 1 0 2.5-5.9L4 9m0-5v5h5"/>',
 expand:'<path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/>',
 rise:'<path d="M2 16h20M5 20h14M6.7 13.3a5.5 5.5 0 0 1 10.6 0M12 2v4m-3-1 3-3 3 3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.7 1.7m12.6 12.6L20 20M4 20l1.7-1.7M18.3 5.7 20 4"/>',
 set:'<path d="M2 16h20M5 20h14M6.5 14v-.4a5.5 5.5 0 1 1 11 0v.4M12 1v4m-3-2 3 3 3-3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',
 moon:'<path d="M20.3 15.8a8.8 8.8 0 1 1-12-12A8.9 8.9 0 0 0 20.3 15.8ZM16 3v6m-3-3h6m2 4v2m-1-1h2"/>',
 weather:'<path d="M6 12a5 5 0 1 1 9-4M8 3V1m-5 3-1-1m1 6H1m15-5 2-1"/><path d="M8 20a3.6 3.6 0 0 1-.6-7.1A5.3 5.3 0 0 1 17.7 12 4 4 0 1 1 18 20Z"/>',
 cloud:'<path d="M6 18a4.4 4.4 0 0 1-.55-8.77A6.8 6.8 0 0 1 18.75 10a4.1 4.1 0 0 1-.85 8Z"/>',
 rain:'<path d="M12 2v2M2 13a10 9 0 0 1 20 0c-3-2.6-5-2.6-7.2-.1q-2.8-3-5.7 0Q6 9.4 2 13Zm10-9c-2.1 2-3 4-3 8m3-8c2 2 3 4 3 8m-3 0v7a2.4 2.4 0 0 0 4.8 0"/>',
 drop:'<path d="M5 14c0-4 7-12 7-12s7 8 7 12a7 7 0 0 1-14 0Z"/>',
 fog:'<path d="M4 5h12M2 10h8m4 0h7m-14 5h15M4 20h10m4 0h2"/>',
 snow:'<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m0 16-3-3-3 3M3.6 10.4l4-1.2-.71-4.1M17 19l-.6-4.1 4-1.24M3.5 13.7l4.1 1.1L7 19m10-14-.6 4.1 4 1.24"/>',
 petal:'<g stroke="none" fill="#f28f9b"><circle cx="12" cy="6" r="4.6"/><circle cx="5.9" cy="10" r="4.52"/><circle cx="8.38" cy="17.15" r="4.6"/><circle cx="15.76" cy="17.15" r="4.6"/><circle cx="18.1" cy="10" r="4.52"/><circle cx="12" cy="12" r="2.5" fill="#ffdc64"/></g>',
 leaf:'<path stroke="none" fill="#4c9764" d="M2 21C7 17 3 9 13 6q7-2 8-5 2 18-11 18 4-3 6-9-4 6-14 11"/>',
 maple:'<path stroke="none" fill="#d9792c" d="M11 20v-4L1 13l4-1-3-6 6 3-1-5 3 2 2-6 2 6 3-2-1 5 6-3-3 6 4 1-10 3v4Z"/>',
}
const ico=(n,s=18)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(drawings[n]||'')+'</svg>'
function inkIcons(root=document){root.querySelectorAll('i[data-i]').forEach(e=>{e.innerHTML=ico(e.dataset.i);e.removeAttribute('data-i')})}
function art(name){return '<canvas class="miniArt" data-art="'+name+'"></canvas>'}
function artAll(root=document){root.querySelectorAll('canvas[data-art]').forEach(c=>drawPixel(c,c.dataset.art))}

// Tiny 34 x 24 souvenirs are drawn in their own pixel grid, including the mast on the clock tower.
function drawPixel(el,id){
 el.width=34;el.height=24
 let g=el.getContext('2d'),p=(x,y,w,h,c)=>{g.fillStyle='#'+c;g.fillRect(x,y,w,h)}
 let dk='274648',ink='445763',shadow='694436',line='975435',light='ffedae',red='d8743d',roof='f4a728',tan='e6aa5e',iv='fff4cc',aqua='6bb4c2',blue='357082',dark='234958'
 function tree(x,y,t=0){
  let [h,m,b]=[['568237','87b746','cdd44a'],['cc6934','ffa524','ffdb46'],['477438','67a34b','a4c652'],['b5462b','e16b32','ffa645']][t]
  p(x,y-4,1,5,shadow);p(x-3,y-6,7,4,h);p(x-2,y-8,5,7,h);p(x-3,y-7,6,4,m);p(x-2,y-9,4,6,m);p(x-2,y-8,3,3,b);p(x-1,y-9,3,2,b)
 }
 function windows(x,y,n,r=1,c=dk,s=3){for(let i=0;i<n;i++)for(let j=0;j<r;j++)p(x+i*s,y+j*4,2,3,c)}
 function house(x,y,w,h,c=tan,r=red,t=dk){
  p(x+1,y+1,w,h,shadow);p(x,y,w,h,c);p(x,y,w,1,light)
  p(x-1,y-2,w+2,2,r);p(x+2,y-3,w-4,1,r)
  for(let j=0;j<floor((h-1)/4);j++)windows(x+1,y+1+j*4,floor((w-1)/3),1,t)
 }
 function arch(x,y,w,c,h){
  p(x,y,w,h,c);p(x+1,y-2,w-2,2,c)
 }
 function plinth(){
  p(1,21,32,1,'b0bc6a');p(4,22,26,1,'567449');p(6,23,22,1,'c78847');p(2,20,30,1,'769944')
 }
 function dial(x,y){
  p(x-2,y-1,5,3,iv);p(x-1,y-2,3,5,iv);p(x,y-1,1,2,dk);p(x+1,y-1,1,1,dk)
 }
 function tower(x,y,w,h,c=blue){
  p(x,y,w,h,dark);p(x+1,y,w-3,h-1,c)
  for(let j=0;j<h-1;j+=3){p(x-1,y+j,w+1,1,'caddcf');p(x+1,y+j+1,2,1,aqua)}
 }
 plinth()
 switch(id){
  case 'logo':case 'clock':case 'newClock':
   p(16,2,1,7,shadow);p(17,1,5,2,'ed5240');p(22,2,1,1,'cc422c')
   p(13,5,9,10,shadow);p(13,5,7,9,'de8448');p(12,4,10,1,'edcf8c')
   for(let x of [13,16,19])p(x,3,1,1,'b76d42')
   dial(16,8);house(5,13,24,8,'df8b51',id==='newClock'?red:roof)
   p(6,11,22,1,'ffdc57');p(6,14,5,6,red);p(6,15,5,4,light);p(7,15,3,4,dk);p(8,16,1,1,iv)
   p(12,13,11,1,'b85532');p(12,17,11,1,'ffdb90');windows(13,14,3);windows(13,18,3)
   tree(29,21,2);tree(4,21,1)
   if(id==='logo'){tree(5,16,1);p(13,21,9,1,'efc894');p(15,22,6,1,'f0d7a5')}
   break
  case 'arch':case 'dArch':case 'fArch':
   tree(4,21,2);tree(29,21,1)
   p(3,11,29,10,'ac9971');p(3,10,28,10,'edcf91');p(3,10,28,1,iv)
   p(10,5,15,16,'c4945f');p(10,5,14,16,iv);p(10,4,16,1,'886444');p(9,5,16,1,'ffe7aa')
   for(let x of [13,15,17,19])p(x,7,1,2,shadow)
   arch(13,13,8,dk,8);arch(5,15,4,dk,6);arch(25,15,4,dk,6);p(14,12,6,1,blue)
   p(11,21,12,1,tan);break
  case 'pagoda':
   tree(6,21,2);tree(27,21,1)
   p(12,6,11,15,'bfac82');p(12,6,9,15,iv);p(16,1,2,4,dk)
   p(8,4,18,2,dk);p(12,3,10,2,ink);p(10,6,14,1,dark);p(7,3,2,2,dk);p(25,3,2,2,dk)
   p(12,10,10,1,'d7bc91');p(16,8,2,2,dk);p(16,12,2,2,dk)
   p(8,15,18,2,dark);p(11,14,12,1,ink);p(6,17,20,4,iv);p(14,17,6,4,shadow)
   p(7,14,1,2,ink);p(26,14,1,2,ink);break
  case 'bridge':
   p(0,20,34,2,'439ba3');p(3,22,28,1,'83c7b9');p(22,20,6,1,iv)
   tree(5,19,1);tree(28,19,2)
   for(let k=0;k<3;k++){let w=28-k*4; p(3+2*k,10-k,w,2,'9b794f')}
   for(let j=0;j<3;j++){let x=j*9+4;p(x,13,7,6,ink);p(x+1,11,5,3,dk);p(x+1,15,5,4,aqua);p(x+2,14,3,1,aqua)}
   p(1,12,32,2,shadow);p(1,11,32,1,light);p(14,6,6,2,red);p(11,10,12,1,tan);break
  case 'ling':case 'dClock':
   tree(5,21);tower(11,6,12,15,id==='ling'?'7b967a':'595659')
   if(id==='ling'){p(10,5,14,1,'b34234');p(12,4,10,1,red);p(14,3,6,1,red);p(16,2,2,1,red)}
   else dial(16,9)
   house(19,16,10,5,iv,tan);tree(29,21,2);break
  case 'bing':
   tree(4,21);tree(29,21,1)
   p(8,5,18,15,dk);p(11,4,12,1,'bcab91');p(12,6,9,13,blue)
   for(let j=0;j<5;j++){p(13,6+3*j,8,1,aqua);p(5+floor(j*.85),6+j*3,8,3,'aac4bf');p(21-floor(j*.85),6+j*3,8,3,'abc3c0')}
   for(let j=0;j<8;j++){p(5+floor(j/2),5+j*2,7,1,iv);p(22-floor(j/2),5+j*2,7,1,iv)}
   p(12,4,2,16,'f9e2aa');p(20,4,2,16,'ebd8af');p(10,20,14,1,'cfa472');break
  case 'enling':case 'ylib':
   p(6,8,24,13,dark);p(8,6,19,14,blue);p(11,4,13,2,ink)
   for(let i of [7,12,17])p(6,i,24,2,iv)
   if(id==='ylib'){for(let j=0;j<6;j++)p(7+4*j,7,2,14,'e1ca9b');p(9,4,17,3,iv);p(1,21,31,1,'64aeaf')}
   else {p(2,13,11,7,ink);p(2,14,11,2,iv);p(1,19,12,1,'f1d5ac')}
   tree(4,21,2);break
  case 'futureCenter':
   tower(5,3,10,18);tower(20,3,10,18)
   p(2,17,30,4,dk);p(2,16,30,2,iv);for(let j=0;j<8;j++)p(2+j*4,18,1,3,light);break
  case 'teach':case 'exchange':case 'fGym':
   tower(4,7,25,14,blue);p(12,6,3,11,red);tree(30,21,2);tree(3,21,1);break
  case 'yLake':case 'water':
   p(2,19,30,3,aqua);p(5,21,11,1,blue);p(21,19,7,1,iv);tree(5,18,2);tree(28,18)
   p(12,11,2,8,red);p(21,11,2,8,red);p(9,10,17,2,dk);p(12,8,11,2,ink);p(15,6,5,2,slateArt());p(10,18,15,1,tan);break
  case 'arena':case 'yField':case 'field':case 'fField':
   p(2,13,30,8,red);p(5,11,24,11,red);p(5,14,24,5,'85ba4d');p(7,13,20,7,'7aae47');p(17,13,1,7,iv)
   p(3,8,1,9,ink);p(29,8,1,9,ink);p(1,6,6,3,'f8cb68');p(27,6,6,3,'f8cb68');p(8,9,18,3,blue);p(7,8,20,1,iv);break
  case 'yGate':
   p(5,10,24,3,iv);p(7,13,4,8,'e9c999');p(22,13,4,8,'e9c999');tree(29,21);tree(4,21,1)
   for(let x=0;x<10;x++){p(7+x,13-floor(x/2),1,2,ink);p(26-x,13-floor(x/2),1,2,ink)}break
  case 'fangta':case 'dFood':case 'yC1':
   p(4,12,26,3,blue);p(6,15,22,3,dk);p(9,18,16,2,blue);p(11,20,12,1,shadow);for(let x=8;x<=25;x+=4)p(x,10-x%3,4,2+x%3,x%8?red:tan);for(let x=10;x<23;x+=6){p(x,3,1,3,tan);p(x-1,6,1,2,tan)}break
  default:
   house(4,10,24,11,iv,id==='yOne'||id==='yTwo'?ink:red);p(13,7,7,14,tan);p(14,10,5,11,blue);tree(29,21);tree(4,21,1)
 }
 function slateArt(){return '506267'}
 el.removeAttribute('data-art')
}
