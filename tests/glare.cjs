// Run with npm run test:glare. Set CHROME_BIN to a Chrome or Chromium
// executable if it is not installed at the default location.
const {test} = require('node:test')
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const {mkdtempSync, readFileSync, rmSync, writeFileSync} = require('node:fs')
const {tmpdir} = require('node:os')
const {join} = require('node:path')
const {pathToFileURL} = require('node:url')

function render(source) {
  const canvas=document.createElement('canvas'),w=840,h=480
  canvas.width=w
  canvas.height=h
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true})
  if(!gl)throw Error('WebGL 2 unavailable')
  const program=gl.createProgram()
  function stage(type,code){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,'#version 300 es\n'+code)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
  }
  stage(gl.VERTEX_SHADER,`
    out vec2 v;
    void main(){
      v=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
      gl_Position=vec4(v*2.-1.,0.,1.);
    }`)
  stage(gl.FRAGMENT_SHADER,`
    precision highp float;
    #define varying in
    #define texture2D texture
    #define gl_FragColor outColor
    out vec4 outColor;
    `+source)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const uniform=key=>gl.getUniformLocation(program,key)
  // Transparent sky and a far depth, with no terrain to mask the halos.
  for(let j=0;j<2;j++){
    gl.activeTexture(gl.TEXTURE0+j)
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4).fill(j*255))
    gl.uniform1i(uniform(j?'depth':'buf'),j)
  }
  for(const key of ['bloom','ao','perspective'])gl.uniform1f(uniform(key),1)
  gl.uniform1f(uniform('unit'),1.2/h)
  gl.uniform2f(uniform('invSize'),1/w,1/h)
  const pixels=new Uint8Array(4*w*h)
  const empty=[0,0,0,0,0,0,0,0]
  const fixtures={
    clear:[...empty,...empty],
    north:[...empty,.46,.51,552,.92,.54,.51,552,.92],
    south:[.436,.52,127,1,.54,.52,126,.371,...empty]
  }
  const result={}
  for(const [name,lights] of Object.entries(fixtures)){
    gl.uniform4fv(uniform('beacons[0]'),lights)
    gl.drawArrays(gl.TRIANGLES,0,3)
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    let invalid=0,core=0,halo=0
    for(let i=0;i<pixels.length;i+=4){
      const peak=Math.max(pixels[i],pixels[i+1],pixels[i+2]),alpha=pixels[i+3]
      if(peak>alpha+1)invalid++
      if(peak>104)core++
      if(peak>=2&&peak<80)halo++
    }
    result[name]={invalid,core,halo,error:gl.getError()}
  }
  return result
}

test('both river views preserve the lights without bleaching transparent sky',()=>{
  const engine=readFileSync(require.resolve('../src/engine.js'),'utf8')
  assert.doesNotMatch(engine,/premultipliedAlpha:\s*false/)
  const source=engine.match(/const postFS=\x60([^\x60]*)\x60/)[1]
  const chrome=process.env.CHROME_BIN || (process.platform==='win32'
    ? join(process.env.ProgramFiles,'Google/Chrome/Application/chrome.exe')
    : process.platform==='darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'chromium')
  const dir=mkdtempSync(join(tmpdir(),'suda-glare-'))
  try {
    const file=join(dir,'test.html')
    writeFileSync(file,'<!doctype html><body><script>document.body.textContent=JSON.stringify(('+
      render.toString()+')('+JSON.stringify(source)+'))</script>')
    const html=execFileSync(chrome,['--headless','--no-first-run','--disable-background-networking',
      '--user-data-dir='+join(dir,'profile'),'--dump-dom',pathToFileURL(file).href],
      {encoding:'utf8',windowsHide:true,timeout:30000,stdio:['ignore','pipe','pipe']})
    const result=JSON.parse(html.match(/<body>(\{.*\})<\/body>/)[1])
    for(const [side,p] of Object.entries(result)){
      assert.equal(p.error,0)
      assert.equal(p.invalid,0,side+' beacon overbright on transparent sky')
      if(side==='clear')assert.equal(p.core+p.halo,0)
      else {
        assert.ok(p.core>10&&p.core<800,side+' missing or excessive core')
        assert.ok(p.halo>150,side+' missing falloff')
      }
    }
  } finally {
    rmSync(dir,{recursive:true,force:true,maxRetries:5})
  }
})
