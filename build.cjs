// Build the static GitHub Pages site. No third-party scripts are loaded at runtime.
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')
const esbuild = require('esbuild')
process.chdir(__dirname)
const read = file => fs.readFileSync(file,'utf8').trim()
const modules = [
  'engine','paper','models','heritage','forest','campus','facade','old-town','lakeside','yangcheng','wujiang',
  'tcz','dsh','ych','future','climate','life',
  'itinerary','view','icons','interface','panels','walk-world','walk','fallback','startup'
]
const parts = modules.map(name => read('src/'+name+'.js'))
const app = esbuild.buildSync({
  stdin: {contents:parts.join('\n;\n'),resolveDir:__dirname,sourcefile:'campus.js'},
  bundle:true,write:false,format:'iife',charset:'utf8',target:'es2020',
  minify:true,legalComments:'none',define:{DEBUG:'false'}
}).outputFiles[0].text
const js='/* Copyright (c) 2026 AvariceZhao · LicenseRef-MITNC-1.1 · see LICENSE.txt | Three.js · MIT · see three.LICENSE.txt */\n'+app
const css=esbuild.transformSync(read('src/style.css'),{loader:'css',minify:true,charset:'utf8'}).code
const hash = data=>createHash('sha256').update(data).digest('hex').slice(0,10)
const poster=JSON.parse(read('src/posters.json'))
for(const [key,entry] of Object.entries(poster)){
  if(!/^\d{3}$/.test(key)||!fs.existsSync('docs/'+entry[3]))throw Error('Missing fallback '+key)
}
const html=read('src/index.html')
  .replace('</head>','<link rel="license" href="./LICENSE.txt">\n</head>')
  .replace('<style>{{style.css}}</style>','<link rel="stylesheet" href="./app.css?v='+hash(css)+'">')
  .replace('{{static.json}}',JSON.stringify(poster))
  .replace('{{bundle}}','<script src="./app.js?v='+hash(js)+'"></script>')
if(html.includes('{{'))throw Error('Unresolved template value')
fs.mkdirSync('docs',{recursive:true})
for(const [file,data] of Object.entries({
  'app.css':css,'app.js':js,'index.html':html+'\n',
  'LICENSE.txt':read('LICENSE')+'\n',
  'three.LICENSE.txt':read('node_modules/three/LICENSE')+'\n','.nojekyll':''
}))fs.writeFileSync(path.join('docs',file),data)
console.log('Built docs/index.html. JS bundle '+(Buffer.byteLength(js)/1024).toFixed(0)+' KiB.')
