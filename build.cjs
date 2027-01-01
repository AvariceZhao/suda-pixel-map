// Build the static GitHub Pages site. No third-party scripts are loaded at runtime.
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const esbuild = require('esbuild')
process.chdir(__dirname)
const read = file => fs.readFileSync(file,'utf8').trim()
// Preserve previously shared comparison URLs as an archive.
const gallery = JSON.parse(read('src/comparisons.json'))
const legacyKeys = {}, seen = new Set()
for(const item of gallery){
  const id=item.path.split('/')[1]
  if(!/^[a-zA-Z0-9_]+$/.test(item.key)||seen.has(item.key))throw Error('Invalid comparison '+item.key)
  seen.add(item.key)
  if(item.primary){
    if(legacyKeys[id])throw Error('Multiple featured views for '+id)
    legacyKeys[id]=item.key
  }
  for(const [key,suffix] of [['a','a'],['b','b'],['thumb','t']]){
    item[key]='./compare/'+item.key+'_'+suffix+'.webp'
    if(!fs.existsSync('docs/'+item[key]))throw Error('Missing '+item[key])
  }
  for(const [,url] of item.refs||[]){
    if(!url.startsWith('https://')&&!fs.existsSync('docs/'+url))throw Error('Missing '+url)
  }
}
for(const {path} of gallery){
  if(!legacyKeys[path.split('/')[1]])throw Error('No featured view for '+path)
}
// The atlas is the list of current places. A file key may differ from a map ID:
// eHome研 uses an ASCII stem and fgate must also work alongside fGate on Windows.
const atlas = JSON.parse(read('src/atlas.json'))
const comparisonKeys = Object.create(null)
const atlasKeys = new Set(), atlasPaths = new Set()
const images = new Set(fs.readdirSync('docs/atlas'))
for(const item of atlas){
  const match=/^(?:tcz|dsh|ych|wl)\/([\p{L}\d_]+)$/u.exec(item.path)
  if(!match||comparisonKeys[match[1]])throw Error('Duplicate or invalid route '+item.path)
  if(!/^[a-zA-Z0-9_]+$/.test(item.key)||atlasKeys.has(item.key.toLowerCase()))
    throw Error('Duplicate or invalid atlas file key '+item.key)
  if(!item.name||!item.note||!item.refs?.length||!/^[FVRPD]$/.test(item.quality)||item.keep&&item.added)
    throw Error('Incomplete atlas entry '+item.path)
  for(const [label,url] of item.refs){
    if(!label||new URL(url).protocol!=='https:')throw Error('Invalid source '+url)
  }
  const views=new Set(item.keep?'bwt':'abwt')
    for(const [name,prev,now] of item.street||[]){
      if(!name||!/^(?:p[0-9]*|early[0-9]+)$/.test(prev)||!/^(w|v[0-9]+)$/.test(now))
        throw Error('Invalid street comparison '+item.path)
      views.add(prev)
      views.add(now)
    }
    for(const suffix of views){
    const file=item.key+'_'+suffix+'.webp'
    if(!images.has(file))throw Error('Missing atlas view '+file)
  }
  atlasKeys.add(item.key.toLowerCase())
  atlasPaths.add(item.path)
  comparisonKeys[match[1]]=item.key
}
for(const item of gallery){
  if(!atlasPaths.has(item.path))throw Error('No atlas page for '+item.path)
  item.atlas=comparisonKeys[item.path.split('/')[1]]
}
const atlasPage=read('src/atlas.html').replace('{{atlas.json}}',()=>JSON.stringify(atlas).replaceAll('<','\\u003c'))
const comparisonPage=read('src/compare.html').replace('{{comparisons.json}}',()=>JSON.stringify(gallery).replaceAll('<','\\u003c'))
const modules = [
  'engine','paper','landforms','tcz-ground','dsh-ground','ych-ground','future-ground','models','heritage','forest','campus','facade','old-town','tcz-services','tcz-north','lakeside','yangcheng','wujiang',
  'tcz','dsh','ych','future','climate','life',
  'itinerary','view','icons','interface','panels','walk-world','walk','fallback','startup'
]
const parts = modules.map(name => read('src/'+name+'.js'))
const app = esbuild.buildSync({
  stdin: {contents:parts.join('\n;\n'),resolveDir:__dirname,sourcefile:'campus.js'},
  bundle:true,write:false,format:'iife',charset:'utf8',target:'es2020',
  minify:true,legalComments:'none',define:{DEBUG:'false',COMPARISON_KEYS:JSON.stringify(comparisonKeys)}
}).outputFiles[0].text
const js='/* Copyright (c) 2026 AvariceZhao · LicenseRef-MITNC-1.1 · see LICENSE.txt | Three.js · MIT · see three.LICENSE.txt */\n'+app
const css=esbuild.transformSync(read('src/style.css'),{loader:'css',minify:true,charset:'utf8'}).code
const hash = data=>createHash('sha256').update(data).digest('hex').slice(0,10)
// Keep the field journal small. The browser requests just the chosen pair
// and the thumbnails for the current campus, all served by this site.
const recent = JSON.parse(read('src/updates.json'))
const topics = new Map(atlas.map(r => [r.key,r]))
const shown = new Set(), fingerprints = new Map()
function asset(url){
  if(!fingerprints.has(url)){
    const bytes=fs.readFileSync(path.join('docs',url))
    fingerprints.set(url,hash(bytes))
  }
  return url+'?v='+fingerprints.get(url)
}
const highlights=recent.map(({key,sub,tip,views,lead=1,earlierTip})=>{
  const r=topics.get(key)
  if(!r||shown.has(key)||!sub||!tip||!views?.length)throw Error('Invalid update: '+key)
  // Earlier comparisons keep their one-based URL. A new visit can start at a later pair.
  if(!Number.isInteger(lead)||!views[lead-1]||lead>1&&!earlierTip)throw Error('Missing featured viewpoint for '+key)
  shown.add(key)
  const file=mode=>asset('./atlas/'+key+'_'+mode+'.webp')
  const [area,id]=r.path.split('/')
  const frames=views.map(({title,image,street,interior,aerial,scene})=>{
    if(!title)throw Error('Missing viewpoint for '+key)
    if(aerial)return {title,anchor:'/compare',a:file('b'),b:file('a')}
    if(interior!==undefined){
      if(!/^[A-Za-z0-9_-]+$/.test(interior))throw Error('Invalid interior preview: '+interior)
      return {title,anchor:'',a:asset('./changes/'+interior+'_a.webp')}
    }
    if(image!==undefined){
      if(!/^[A-Za-z0-9_-]+$/.test(image))throw Error('Invalid image: '+image)
      const prefix='./changes/'+image
      let start
      if(scene!==undefined){
        const {view,time,season,weather='clear'}=scene
        if(key!=='bridge'||!['north','south','rail'].includes(view)||
           !['spring','summer','autumn','winter'].includes(season)||
           !['clear','cloudy','rain','snow','fog'].includes(weather)||
           !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('Invalid lighting preset for '+image)
        start='?time='+time+'&season='+season+'&view='+view+(weather==='clear'?'':'&weather='+weather)
      }
      return {title,anchor:'',a:asset(prefix+'_a.webp'),b:asset(prefix+'_b.webp'),start}
    }
    const pair=r.street?.[street-1]
    if(!pair || pair[0]!==title)throw Error('Stale street view: '+key+' '+title)
    return {title,anchor:'/street'+(street===1?'':'/'+street),b:file(pair[1]),a:file(pair[2])}
  })
  return {key,id,area,t:file('t'),name:r.name,note:r.note,sub,tip,lead:lead-1,earlierTip,views:frames}
})
const updatesPage=read('src/updates.html')
  .replace('{{updates.json}}',()=>JSON.stringify(highlights).replaceAll('<','\\u003c'))
  .replace('{{total}}',String(highlights.length))
  .replace('{{pairs}}',String(highlights.reduce((n,r)=>n+r.views.length,0)))
const poster=JSON.parse(read('src/posters.json'))
for(const [key,entry] of Object.entries(poster)){
  if(!/^[0-3][0-3]s?[01]$/.test(key)||!fs.existsSync('docs/'+entry[3]))throw Error('Missing fallback '+key)
  // A changed map centre and its matching picture must reach the browser together.
  entry[3]=asset(entry[3])
}
// Four campuses, four seasons, dry or snowy, each in daylight and at night.
if(Object.keys(poster).length!==64)throw Error('Incomplete fallback maps')
const html=read('src/index.html')
  .replace('{{placeCount}}',String(atlas.length))
  .replace('</head>','<link rel="license" href="./LICENSE.txt">\n</head>')
  .replace('<style>{{style.css}}</style>','<link rel="stylesheet" href="./app.css?v='+hash(css)+'">')
  .replace('{{static.json}}',JSON.stringify(poster))
  .replace('{{bundle}}','<script src="./app.js?v='+hash(js)+'"></script>')
if(html.includes('{{'))throw Error('Unresolved template value')
fs.mkdirSync('docs',{recursive:true})
for(const [file,data] of Object.entries({
  'app.css':css,'app.js':js,'index.html':html+'\n','compare.html':comparisonPage+'\n',
  'atlas.html':atlasPage+'\n','updates.html':updatesPage+'\n',
  'LICENSE.txt':read('LICENSE')+'\n',
  'three.LICENSE.txt':read('node_modules/three/LICENSE')+'\n','.nojekyll':''
}))fs.writeFileSync(path.join('docs',file),data)
console.log('Built docs/index.html and '+atlas.length+' places in atlas.html. JS bundle '+(Buffer.byteLength(js)/1024).toFixed(0)+' KiB.')
