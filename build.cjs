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
  'engine','paper','models','heritage','forest','campus','facade','old-town','tcz-services','tcz-north','lakeside','yangcheng','wujiang',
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
const poster=JSON.parse(read('src/posters.json'))
for(const [key,entry] of Object.entries(poster)){
  if(!/^[0-3][0-3]s?[01]$/.test(key)||!fs.existsSync('docs/'+entry[3]))throw Error('Missing fallback '+key)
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
  'atlas.html':atlasPage+'\n',
  'LICENSE.txt':read('LICENSE')+'\n',
  'three.LICENSE.txt':read('node_modules/three/LICENSE')+'\n','.nojekyll':''
}))fs.writeFileSync(path.join('docs',file),data)
console.log('Built docs/index.html and '+atlas.length+' places in atlas.html. JS bundle '+(Buffer.byteLength(js)/1024).toFixed(0)+' KiB.')
