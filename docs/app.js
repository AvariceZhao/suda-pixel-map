/* Three.js · MIT · see three.LICENSE.txt */
(()=>{var Cf=0,Dh=1,Rf=2;var Uh=1,If=2,Xi=3,ar=0,Nn=1,di=2,hr=0,os=1,Za=2,Nh=3,Fh=4,Pf=5,Rr=100,Lf=101,Df=102,Uf=103,Nf=104,Ff=200,Of=201,Bf=202,zf=203,Zo=204,Jo=205,kf=206,Vf=207,Hf=208,Gf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,vl=0,yl=1,Ml=2,ls=3,bl=4,Sl=5,Tl=6,wl=7,Oh=0,Jf=1,$f=2,ur=0,Kf=1,jf=2,Qf=3,ed=4,td=5,nd=6,id=7;var Bh=300,gs=301,xs=302,El=303,Al=304,Ja=306,$o=1e3,Cr=1001,Ko=1002,rn=1003,rd=1004;var $a=1005;var Ai=1006,Cl=1007;var Br=1008;var qi=1009,zh=1010,kh=1011,sa=1012,Rl=1013,Ci=1014,Ri=1015,aa=1016,Il=1017,Pl=1018,_s=1020,Vh=35902,Hh=1021,Gh=1022,pi=1023,Wh=1024,Xh=1025,as=1026,cs=1027,Ll=1028,Dl=1029,qh=1030,Ul=1031;var Nl=1033,Ka=33776,ja=33777,Qa=33778,eo=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Vl=37492,Hl=37496,Gl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,$l=37815,Kl=37816,jl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,to=36492,ic=36494,rc=36495,Yh=36283,sc=36284,ac=36285,oc=36286;var Ia=2300,jo=2301,Yo=2302,wh=2400,Eh=2401,Ah=2402;var sd=3200,ad=3201;var od=0,ld=1,fr="",jn="srgb",hs="srgb-linear",Pa="linear",bt="srgb";var ss=7680;var Ch=519,cd=512,hd=513,ud=514,Zh=515,fd=516,dd=517,pd=518,md=519,Rh=35044;var Jh="300 es",Vi=2e3,La=2001,or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,Qo=180/Math.PI;function no(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function fm(n,e){return(n%e+e)%e}function rh(n,e,t){return(1-t)*n+t*e}function Sa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ft=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],w=r[1],M=r[4],b=r[7],L=r[2],C=r[5],R=r[8];return s[0]=a*x+o*w+l*L,s[3]=a*m+o*M+l*C,s[6]=a*d+o*b+l*R,s[1]=c*x+h*w+f*L,s[4]=c*m+h*M+f*C,s[7]=c*d+h*b+f*R,s[2]=u*x+p*w+g*L,s[5]=u*m+p*M+g*C,s[8]=u*d+p*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,p=c*s-a*l,g=t*f+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sh.makeScale(e,t)),this}rotate(e){return this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sh=new Ye;function $h(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){let n=Da("canvas");return n.style.display="block",n}var af={};function vs(n){n in af||(af[n]=!0,console.warn(n))}function xd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function _d(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vd(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var of=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){let n={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(r.r=ia(r.r),r.g=ia(r.g),r.b=ia(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fr?Pa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hs]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:of,fromXYZ:lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:of,fromXYZ:lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),n}var ht=dm();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,el=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=Da("canvas")),Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=sr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,Ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=no(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ah(r[a].image)):s.push(ah(r[a]))}else s=ah(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,Un=class n extends or{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Cr,r=Cr,s=Ai,a=Br,o=pi,l=qi,c=n.DEFAULT_ANISOTROPY,h=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=no(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $o:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $o:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Bh;Un.DEFAULT_ANISOTROPY=1;var Jt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(p+1)/2,L=(d+1)/2,C=(h+u)/4,R=(f+x)/4,E=(g+m)/4;return M>b&&M>L?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=C/i,s=R/i):b>L?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=C/r,s=E/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=R/s,r=E/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends or{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Un(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ua(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Na=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==u||c!==p||h!==g){let m=1-o,d=l*u+c*p+h*g+f*x,w=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let L=Math.sqrt(M),C=Math.atan2(L,d*w);m=Math.sin(m*C)/L,o=Math.sin(o*C)/L}let b=o*w;if(l=l*m+u*b,c=c*m+p*b,h=h*m+g*b,f=f*m+x*b,m===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*f+l*p-c*u,e[t+1]=l*g+h*u+c*f-o*p,e[t+2]=c*g+h*p+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),f=o(s/2),u=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oh.copy(this).projectOnVector(e),this.sub(oh)}reflect(e){return this.sub(oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new k,cf=new lr,Hi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(s,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Eo.copy(i.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),Ao.subVectors(this.max,Ta),Ws.subVectors(e.a,Ta),Xs.subVectors(e.b,Ta),qs.subVectors(e.c,Ta),Mr.subVectors(Xs,Ws),br.subVectors(qs,Xs),ts.subVectors(Ws,qs);let t=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-ts.z,ts.y,Mr.z,0,-Mr.x,br.z,0,-br.x,ts.z,0,-ts.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-ts.y,ts.x,0];return!lh(t,Ws,Xs,qs,Ao)||(t=[1,0,0,0,1,0,0,0,1],!lh(t,Ws,Xs,qs,Ao))?!1:(Co.crossVectors(Mr,br),t=[Co.x,Co.y,Co.z],lh(t,Ws,Xs,qs,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new k,new k,new k,new k,new k,new k,new k,new k],Ti=new k,Eo=new Hi,Ws=new k,Xs=new k,qs=new k,Mr=new k,br=new k,ts=new k,Ta=new k,Ao=new k,Co=new k,ns=new k;function lh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ns.fromArray(n,s);let o=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gm=new Hi,wa=new k,ch=new k,Ir=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(wa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(ch)),this.expandByPoint(wa.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},tr=new k,hh=new k,Ro=new k,Sr=new k,uh=new k,Io=new k,fh=new k,il=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){hh.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(hh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=Sr.dot(this.direction),l=-Sr.dot(Ro),c=Sr.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(hh).addScaledVector(Ro,u),p}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){uh.subVectors(t,e),Io.subVectors(i,e),fh.crossVectors(uh,Io);let a=this.direction.dot(fh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Sr.subVectors(this.origin,e);let l=o*this.direction.dot(Io.crossVectors(Sr,Io));if(l<0)return null;let c=o*this.direction.dot(uh.cross(Sr));if(c<0||l+c>a)return null;let h=-o*Sr.dot(fh);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class n{constructor(e,t,i,r,s,a,o,l,c,h,f,u,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,f,u,p,g,x,m)}set(e,t,i,r,s,a,o,l,c,h,f,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,g=c*h,x=c*f;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,g=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,_m)}lookAt(e,t,i){let r=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Tr.crossVectors(i,$n),Tr.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Tr.crossVectors(i,$n)),Tr.normalize(),Po.crossVectors($n,Tr),r[0]=Tr.x,r[4]=Po.x,r[8]=$n.x,r[1]=Tr.y,r[5]=Po.y,r[9]=$n.y,r[2]=Tr.z,r[6]=Po.z,r[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],w=i[3],M=i[7],b=i[11],L=i[15],C=r[0],R=r[4],E=r[8],T=r[12],y=r[1],I=r[5],V=r[9],F=r[13],G=r[2],Z=r[6],W=r[10],Q=r[14],H=r[3],re=r[7],me=r[11],Ae=r[15];return s[0]=a*C+o*y+l*G+c*H,s[4]=a*R+o*I+l*Z+c*re,s[8]=a*E+o*V+l*W+c*me,s[12]=a*T+o*F+l*Q+c*Ae,s[1]=h*C+f*y+u*G+p*H,s[5]=h*R+f*I+u*Z+p*re,s[9]=h*E+f*V+u*W+p*me,s[13]=h*T+f*F+u*Q+p*Ae,s[2]=g*C+x*y+m*G+d*H,s[6]=g*R+x*I+m*Z+d*re,s[10]=g*E+x*V+m*W+d*me,s[14]=g*T+x*F+m*Q+d*Ae,s[3]=w*C+M*y+b*G+L*H,s[7]=w*R+M*I+b*Z+L*re,s[11]=w*E+M*V+b*W+L*me,s[15]=w*T+M*F+b*Q+L*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*f-r*c*f-s*o*u+i*c*u+r*o*p-i*l*p)+x*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*h-s*l*h)+m*(+t*c*f-t*o*p-s*a*f+i*a*p+s*o*h-i*c*h)+d*(-r*o*h-t*l*f+t*o*u+r*a*f-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],w=f*m*c-x*u*c+x*l*p-o*m*p-f*l*d+o*u*d,M=g*u*c-h*m*c-g*l*p+a*m*p+h*l*d-a*u*d,b=h*x*c-g*f*c+g*o*p-a*x*p-h*o*d+a*f*d,L=g*f*l-h*x*l-g*o*u+a*x*u+h*o*m-a*f*m,C=t*w+i*M+r*b+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=w*R,e[1]=(x*u*s-f*m*s-x*r*p+i*m*p+f*r*d-i*u*d)*R,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*d+i*l*d)*R,e[3]=(f*l*s-o*u*s-f*r*c+i*u*c+o*r*p-i*l*p)*R,e[4]=M*R,e[5]=(h*m*s-g*u*s+g*r*p-t*m*p-h*r*d+t*u*d)*R,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*d-t*l*d)*R,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*p+t*l*p)*R,e[8]=b*R,e[9]=(g*f*s-h*x*s-g*i*p+t*x*p+h*i*d-t*f*d)*R,e[10]=(a*x*s-g*o*s+g*i*c-t*x*c-a*i*d+t*o*d)*R,e[11]=(h*o*s-a*f*s-h*i*c+t*f*c+a*i*p-t*o*p)*R,e[12]=L*R,e[13]=(h*x*r-g*f*r+g*i*u-t*x*u-h*i*m+t*f*m)*R,e[14]=(g*o*r-a*x*r-g*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*f*r-h*o*r+h*i*l-t*f*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,p=s*h,g=s*f,x=a*h,m=a*f,d=o*f,w=l*c,M=l*h,b=l*f,L=i.x,C=i.y,R=i.z;return r[0]=(1-(x+d))*L,r[1]=(p+b)*L,r[2]=(g-M)*L,r[3]=0,r[4]=(p-b)*C,r[5]=(1-(u+d))*C,r[6]=(m+w)*C,r[7]=0,r[8]=(g+M)*R,r[9]=(m-w)*R,r[10]=(1-(u+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ys.set(r[0],r[1],r[2]).length(),a=Ys.set(r[4],r[5],r[6]).length(),o=Ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],wi.copy(this);let c=1/s,h=1/a,f=1/o;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,t.setFromRotationMatrix(wi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Vi){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),u=(i+r)/(i-r),p,g;if(o===Vi)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===La)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Vi){let l=this.elements,c=1/(t-e),h=1/(i-r),f=1/(a-s),u=(t+e)*c,p=(i+r)*h,g,x;if(o===Vi)g=(a+s)*f,x=-2*f;else if(o===La)g=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new k,wi=new Pt,xm=new k(0,0,0),_m=new k(1,1,1),Tr=new k,Po=new k,$n=new k,hf=new Pt,uf=new lr,Gi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vm=0,ff=new k,Zs=new lr,nr=new Pt,Lo=new k,Ea=new k,ym=new k,Mm=new lr,df=new k(1,0,0),pf=new k(0,1,0),mf=new k(0,0,1),gf={type:"added"},bm={type:"removed"},Js={type:"childadded",child:null},dh={type:"childremoved",child:null},ui=class n extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=no(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Gi,i=new lr,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Ye}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lo.copy(e):Lo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Ea,Lo,this.up):nr.lookAt(Lo,Ea,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(nr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),dh.child=e,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ui.DEFAULT_UP=new k(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new k,ir=new k,ph=new k,rr=new k,$s=new k,Ks=new k,xf=new k,mh=new k,gh=new k,xh=new k,_h=new Jt,vh=new Jt,yh=new Jt,Ar=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ei.subVectors(e,t),r.cross(Ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ei.subVectors(r,t),ir.subVectors(i,t),ph.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ir),l=Ei.dot(ph),c=ir.dot(ir),h=ir.dot(ph),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(a,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return _h.setScalar(0),vh.setScalar(0),yh.setScalar(0),_h.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,i),yh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_h,s.x),a.addScaledVector(vh,s.y),a.addScaledVector(yh,s.z),a}static isFrontFacing(e,t,i,r){return Ei.subVectors(i,t),ir.subVectors(e,t),Ei.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ei.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;$s.subVectors(r,i),Ks.subVectors(s,i),mh.subVectors(e,i);let l=$s.dot(mh),c=Ks.dot(mh);if(l<=0&&c<=0)return t.copy(i);gh.subVectors(e,r);let h=$s.dot(gh),f=Ks.dot(gh);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector($s,a);xh.subVectors(e,s);let p=$s.dot(xh),g=Ks.dot(xh);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ks,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return xf.subVectors(s,r),o=(f-h)/(f-h+(p-g)),t.copy(r).addScaledVector(xf,o);let d=1/(m+x+u);return a=x*d,o=u*d,t.copy(i).addScaledVector($s,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Mh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var dt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=fm(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Mh(a,s,e+1/3),this.g=Mh(a,s,e),this.b=Mh(a,s,e-1/3)}return ht.toWorkingColorSpace(this,r),this}setStyle(e,t=jn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){let i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return ht.fromWorkingColorSpace(Sn.copy(this),e),Math.round(nt(Sn.r*255,0,255))*65536+Math.round(nt(Sn.g*255,0,255))*256+Math.round(nt(Sn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Sn.copy(this),t);let i=Sn.r,r=Sn.g,s=Sn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=jn){ht.fromWorkingColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,r=Sn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Do);let i=rh(wr.h,Do.h,t),r=rh(wr.s,Do.s,t),s=rh(wr.l,Do.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new dt;dt.NAMES=yd;var Sm=0,us=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=no(),this.name="",this.type="Material",this.blending=os,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=Jo,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Jo&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pr=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new k,Uo=new ft,Wn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Sa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array),r=Hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),i=Hn(i,this.array),r=Hn(r,this.array),s=Hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rh&&(e.usage=this.usage),e}};var Oa=class extends Wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ba=class extends Wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var hi=class extends Wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tm=0,ci=new Pt,bh=new ui,js=new k,Kn=new Hi,Aa=new Hi,cn=new k,Wi=class n extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=no(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?Ba:Oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Kn.min,Aa.min),Kn.expandByPoint(cn),cn.addVectors(Kn.max,Aa.max),Kn.expandByPoint(cn)):(Kn.expandByPoint(Aa.min),Kn.expandByPoint(Aa.max))}Kn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(e,c),cn.add(js)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new k,l[E]=new k;let c=new k,h=new k,f=new k,u=new ft,p=new ft,g=new ft,x=new k,m=new k;function d(E,T,y){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,y),u.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,y),h.sub(c),f.sub(c),p.sub(u),g.sub(u);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[E].add(x),o[T].add(x),o[y].add(x),l[E].add(m),l[T].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,T=w.length;E<T;++E){let y=w[E],I=y.start,V=y.count;for(let F=I,G=I+V;F<G;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new k,b=new k,L=new k,C=new k;function R(E){L.fromBufferAttribute(r,E),C.copy(L);let T=o[E];M.copy(T),M.sub(L.multiplyScalar(L.dot(T))).normalize(),b.crossVectors(C,T);let I=b.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,I)}for(let E=0,T=w.length;E<T;++E){let y=w[E],I=y.start,V=y.count;for(let F=I,G=I+V;F<G;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new Wn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_f=new Pt,is=new il,No=new Ir,vf=new k,Fo=new k,Oo=new k,Bo=new k,Sh=new k,zo=new k,yf=new k,ko=new k,xn=class extends ui{constructor(e=new Wi,t=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){zo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(Sh.fromBufferAttribute(f,e),a?zo.addScaledVector(Sh,h):zo.addScaledVector(Sh.sub(t),h))}t.add(zo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(No.containsPoint(is.origin)===!1&&(is.intersectSphere(No,vf)===null||is.origin.distanceToSquared(vf)>(e.far-e.near)**2))&&(_f.copy(s).invert(),is.copy(e.ray).applyMatrix4(_f),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,L=M;b<L;b+=3){let C=o.getX(b),R=o.getX(b+1),E=o.getX(b+2);r=Vo(this,d,e,i,c,h,f,C,R,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);r=Vo(this,a,e,i,c,h,f,w,M,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,L=M;b<L;b+=3){let C=b,R=b+1,E=b+2;r=Vo(this,d,e,i,c,h,f,C,R,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=m,M=m+1,b=m+2;r=Vo(this,a,e,i,c,h,f,w,M,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function wm(n,e,t,i,r,s,a,o){let l;if(e.side===Nn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ar,o),l===null)return null;ko.copy(o),ko.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:n}}function Vo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Fo),n.getVertexPosition(l,Oo),n.getVertexPosition(c,Bo);let h=wm(n,e,t,i,Fo,Oo,Bo,yf);if(h){let f=new k;Ar.getBarycoord(yf,Fo,Oo,Bo,f),r&&(h.uv=Ar.getInterpolatedAttribute(r,o,l,c,f,new ft)),s&&(h.uv1=Ar.getInterpolatedAttribute(s,o,l,c,f,new ft)),a&&(h.normal=Ar.getInterpolatedAttribute(a,o,l,c,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Ar.getNormal(Fo,Oo,Bo,u.normal),h.face=u,h.barycoord=f}return h}var Lr=class n extends Wi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(h,3)),this.setAttribute("uv",new hi(f,2));function g(x,m,d,w,M,b,L,C,R,E,T){let y=b/R,I=L/E,V=b/2,F=L/2,G=C/2,Z=R+1,W=E+1,Q=0,H=0,re=new k;for(let me=0;me<W;me++){let Ae=me*I-F;for(let Ge=0;Ge<Z;Ge++){let yt=Ge*y-V;re[x]=yt*w,re[m]=Ae*M,re[d]=G,c.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[d]=C>0?1:-1,h.push(re.x,re.y,re.z),f.push(Ge/R),f.push(1-me/E),Q+=1}}for(let me=0;me<E;me++)for(let Ae=0;Ae<R;Ae++){let Ge=u+Ae+Z*me,yt=u+Ae+Z*(me+1),q=u+(Ae+1)+Z*(me+1),ie=u+(Ae+1)+Z*me;l.push(Ge,yt,ie),l.push(yt,q,ie),H+=6}o.addGroup(p,H,T),p+=H,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let r in i)e[r]=i[r]}return e}function Em(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Md={clone:ys,merge:Tn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},za=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Er=new k,Mf=new ft,bf=new ft,Gn=class extends za{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,bf),t.subVectors(bf,Mf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ih*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,ea=1,rl=class extends ui{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Qs,ea,e,t);r.layers=this.layers,this.add(r);let s=new Gn(Qs,ea,e,t);s.layers=this.layers,this.add(s);let a=new Gn(Qs,ea,e,t);a.layers=this.layers,this.add(a);let o=new Gn(Qs,ea,e,t);o.layers=this.layers,this.add(o);let l=new Gn(Qs,ea,e,t);l.layers=this.layers,this.add(l);let c=new Gn(Qs,ea,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ka=class extends Un{constructor(e,t,i,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ka(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Lr(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:hr});s.uniforms.tEquirect.value=t;let a=new xn(r,s),o=t.minFilter;return t.minFilter===Br&&(t.minFilter=Ai),new rl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}};var Va=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var al=class extends Un{constructor(e=null,t=1,i=1,r,s,a,o,l,c=rn,h=rn,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Wn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new Pt,Sf=new Pt,Ho=[],Tf=new Hi,Rm=new Pt,Ca=new xn,Ra=new Ir,fs=class extends xn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Tf.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Ra.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(i),e.ray.intersectsSphere(Ra)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ta),Sf.multiplyMatrices(i,ta),Ca.matrixWorld=Sf,Ca.raycast(e,Ho);for(let a=0,o=Ho.length;a<o;a++){let l=Ho[a];l.instanceId=s,l.object=this,t.push(l)}Ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(r*this.count),r,this.count,Ll,Ri));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Th=new k,Im=new k,Pm=new Ye,ki=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Th.subVectors(i,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Th),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pm.getNormalMatrix(e),r=this.coplanarPoint(Th).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Ir,Go=new k,Ha=class{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,a=new ki){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],f=r[6],u=r[7],p=r[8],g=r[9],x=r[10],m=r[11],d=r[12],w=r[13],M=r[14],b=r[15];if(i[0].setComponents(l-s,u-c,m-p,b-d).normalize(),i[1].setComponents(l+s,u+c,m+p,b+d).normalize(),i[2].setComponents(l+a,u+h,m+g,b+w).normalize(),i[3].setComponents(l-a,u-h,m-g,b-w).normalize(),i[4].setComponents(l-o,u-f,m-x,b-M).normalize(),t===Vi)i[5].setComponents(l+o,u+f,m+x,b+M).normalize();else if(t===La)i[5].setComponents(o,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Go.x=r.normal.x>0?e.max.x:e.min.x,Go.y=r.normal.y>0?e.max.y:e.min.y,Go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ds=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ra=class extends Un{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends Un{constructor(e,t,i,r,s,a,o,l,c,h=as){if(h!==as&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===as&&(i=Ci),i===void 0&&h===cs&&(i=_s),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Lm={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=bd(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,f,u,p;if(i&&(s=Om(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<r;g+=t)f=n[g],u=n[g+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ga(s,a,t,o,l,p,0),a}};function bd(n,e,t,i,r){let s,a;if(r===Zm(n,e,t,i)>0)for(s=e;s<t;s+=i)a=wf(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=wf(s,n[s],n[s+1],a);return a&&lc(a,a.next)&&(Xa(a),a=a.next),a}function ps(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(lc(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Xa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ga(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Hm(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?Um(n,i,r,s):Dm(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Xa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Nm(ps(n),e,t),Ga(n,e,t,i,r,s,2)):a===2&&Fm(n,e,t,i,r,s):Ga(ps(n),e,t,i,r,s,1);break}}}function Dm(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,f=o<l?o<c?o:c:l<c?l:c,u=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&na(r,o,s,l,a,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Um(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Gt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,f=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=o>l?o>c?o:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,d=Ih(p,g,e,t,i),w=Ih(x,m,e,t,i),M=n.prevZ,b=n.nextZ;for(;M&&M.z>=d&&b&&b.z<=w;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&na(o,h,l,f,c,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&na(o,h,l,f,c,u,b.x,b.y)&&Gt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&na(o,h,l,f,c,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=w;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&na(o,h,l,f,c,u,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Nm(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!lc(r,s)&&Sd(r,i,i.next,s)&&Wa(r,s)&&Wa(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Xa(i),Xa(i.next),i=n=s),i=i.next}while(i!==n);return ps(i)}function Fm(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xm(a,o)){let l=Td(a,o);a=ps(a,a.next),l=ps(l,l.next),Ga(a,e,t,i,r,s,0),Ga(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Om(n,e,t,i){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=bd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Wm(c));for(r.sort(Bm),s=0;s<r.length;s++)t=zm(r[s],t);return t}function Bm(n,e){return n.x-e.x}function zm(n,e){let t=km(n,e);if(!t)return e;let i=Td(t,n);return ps(i,i.next),ps(t,t.next)}function km(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0,f;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&na(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(s-t.x),Wa(t,n)&&(f<h||f===h&&(t.x>r.x||t.x===r.x&&Vm(r,t)))&&(r=t,h=f)),t=t.next;while(t!==o);return r}function Vm(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function Hm(n,e,t,i){let r=n;do r.z===0&&(r.z=Ih(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Gm(r)}function Gm(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function Ih(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Wm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function na(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Xm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!qm(n,e)&&(Wa(n,e)&&Wa(e,n)&&Ym(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||lc(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function lc(n,e){return n.x===e.x&&n.y===e.y}function Sd(n,e,t,i){let r=Xo(Gt(n,e,t)),s=Xo(Gt(n,e,i)),a=Xo(Gt(t,i,n)),o=Xo(Gt(t,i,e));return!!(r!==s&&a!==o||r===0&&Wo(n,t,e)||s===0&&Wo(n,i,e)||a===0&&Wo(t,n,i)||o===0&&Wo(t,e,i))}function Wo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xo(n){return n>0?1:n<0?-1:0}function qm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Sd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wa(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function Ym(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Td(n,e){let t=new Ph(n.i,n.x,n.y),i=new Ph(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function wf(n,e,t,i){let r=new Ph(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Xa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ph(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zm(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var qa=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Ef(e),Af(i,e);let a=e.length;t.forEach(Ef);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Af(i,t[l]);let o=Lm.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Ef(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Af(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var cr=class n extends Wi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let w=d*u-a;for(let M=0;M<c;M++){let b=M*f-s;g.push(b,-w,0),x.push(0,0,1),m.push(M/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let M=w+c*d,b=w+c*(d+1),L=w+1+c*(d+1),C=w+1+c*d;p.push(M,b,C),p.push(b,L,C)}this.setIndex(p),this.setAttribute("position",new hi(g,3)),this.setAttribute("normal",new hi(x,3)),this.setAttribute("uv",new hi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ol=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ms=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends ms{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:s=e,o=2*t-i;break;case Ah:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:a=e,l=2*i-t;break;case Ah:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let L=0;L!==o;++L)s[L]=d*a[h+L]+w*a[c+L]+M*a[l+L]+b*a[f+L];return s}},hl=class extends ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},ul=class extends ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qo(t,this.TimeBufferType),this.values=qo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qo(e.times,Array),values:qo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case jo:t=this.InterpolantFactoryMethodLinear;break;case Yo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Jm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=jo;var Nr=class extends fi{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Ia;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends fi{};fl.prototype.ValueTypeName="color";var dl=class extends fi{};dl.prototype.ValueTypeName="number";var pl=class extends ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)lr.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ya=class extends fi{InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends fi{constructor(e,t,i){super(e,t,i)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Ia;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends fi{};ml.prototype.ValueTypeName="vector";var gl=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},wd=new gl,xl=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends za{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _l=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var jh="\\[\\]\\.:\\/",$m=new RegExp("["+jh+"]","g"),Qh="[^"+jh+"]",Km="[^"+jh.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",Qh),Qm=/(WCOD+)?/.source.replace("WCOD",Km),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),n0=new RegExp("^"+jm+Qm+e0+t0+"$"),i0=["material","materials","bones","map"],Lh=class{constructor(e,t,i){let r=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($m,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);i0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Lh;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);function eu(n,e,t,i){let r=r0(i);switch(t){case Hh:return n*e;case Wh:return n*e;case Xh:return n*e*2;case Ll:return n*e/r.components*r.byteLength;case Dl:return n*e/r.components*r.byteLength;case qh:return n*e*2/r.components*r.byteLength;case Ul:return n*e*2/r.components*r.byteLength;case Gh:return n*e*3/r.components*r.byteLength;case pi:return n*e*4/r.components*r.byteLength;case Nl:return n*e*4/r.components*r.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(n,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(n,8)*Math.max(e,8)/2;case kl:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case to:case ic:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yh:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ac:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r0(n){switch(n){case qi:case zh:return{byteLength:1,components:1};case sa:case kh:case aa:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case Ci:case Rl:case Ri:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function Jd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function a0(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,y0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,M0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,I0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,L0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Q0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,s1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,g1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,X1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ig=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Pg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:o0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:M0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:w0,color_fragment:E0,color_pars_fragment:A0,color_pars_vertex:C0,color_vertex:R0,common:I0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:U0,emissivemap_fragment:N0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:V0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:J0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:e1,lights_toon_pars_fragment:t1,lights_phong_fragment:n1,lights_phong_pars_fragment:i1,lights_physical_fragment:r1,lights_physical_pars_fragment:s1,lights_fragment_begin:a1,lights_fragment_maps:o1,lights_fragment_end:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:_1,morphinstance_vertex:v1,morphcolor_vertex:y1,morphnormal_vertex:M1,morphtarget_pars_vertex:b1,morphtarget_vertex:S1,normal_fragment_begin:T1,normal_fragment_maps:w1,normal_pars_fragment:E1,normal_pars_vertex:A1,normal_vertex:C1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:U1,packing:N1,premultiplied_alpha_fragment:F1,project_vertex:O1,dithering_fragment:B1,dithering_pars_fragment:z1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:G1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:J1,specularmap_fragment:$1,specularmap_pars_fragment:K1,tonemapping_fragment:j1,tonemapping_pars_fragment:Q1,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:rg,worldpos_vertex:sg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:fg,depth_frag:dg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:_g,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:bg,meshlambert_frag:Sg,meshmatcap_vert:Tg,meshmatcap_frag:wg,meshnormal_vert:Eg,meshnormal_frag:Ag,meshphong_vert:Cg,meshphong_frag:Rg,meshphysical_vert:Ig,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ug,points_frag:Ng,shadow_vert:Fg,shadow_frag:Og,sprite_vert:Bg,sprite_frag:zg},ae={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Yi={basic:{uniforms:Tn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Tn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new dt(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Tn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Tn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Tn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new dt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Tn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Tn([ae.points,ae.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Tn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Tn([ae.common,ae.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Tn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Tn([ae.sprite,ae.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Tn([ae.common,ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Tn([ae.lights,ae.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Yi.physical={uniforms:Tn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var cc={r:0,b:0,g:0},Ms=new Gi,kg=new Pt;function Vg(n,e,t,i,r,s,a){let o=new dt(0),l=s===!0?0:1,c,h,f=null,u=0,p=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function x(M){let b=!1,L=g(M);L===null?d(o,l):L&&L.isColor&&(d(L,1),b=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,b){let L=g(b);L&&(L.isCubeTexture||L.mapping===Ja)?(h===void 0&&(h=new xn(new Lr(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:ys(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ms.copy(b.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(Ms)),h.material.toneMapped=ht.getTransfer(L.colorSpace)!==bt,(f!==L||u!==L.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=L,u=L.version,p=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new xn(new cr(2,2),new Xn({name:"BackgroundMaterial",uniforms:ys(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ht.getTransfer(L.colorSpace)!==bt,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||u!==L.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=L,u=L.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,b){M.getRGB(cc,Kh(n)),i.buffers.color.setClear(cc.r,cc.g,cc.b,b,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:x,addToRenderList:m,dispose:w}}function Hg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(y,I,V,F,G){let Z=!1,W=f(F,V,I);s!==W&&(s=W,c(s.object)),Z=p(y,F,V,G),Z&&g(y,F,V,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(y,I,V,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function f(y,I,V){let F=V.wireframe===!0,G=i[y.id];G===void 0&&(G={},i[y.id]=G);let Z=G[I.id];Z===void 0&&(Z={},G[I.id]=Z);let W=Z[F];return W===void 0&&(W=u(l()),Z[F]=W),W}function u(y){let I=[],V=[],F=[];for(let G=0;G<t;G++)I[G]=0,V[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,I,V,F){let G=s.attributes,Z=I.attributes,W=0,Q=V.getAttributes();for(let H in Q)if(Q[H].location>=0){let me=G[H],Ae=Z[H];if(Ae===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(Ae=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(Ae=y.instanceColor)),me===void 0||me.attribute!==Ae||Ae&&me.data!==Ae.data)return!0;W++}return s.attributesNum!==W||s.index!==F}function g(y,I,V,F){let G={},Z=I.attributes,W=0,Q=V.getAttributes();for(let H in Q)if(Q[H].location>=0){let me=Z[H];me===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(me=y.instanceColor));let Ae={};Ae.attribute=me,me&&me.data&&(Ae.data=me.data),G[H]=Ae,W++}s.attributes=G,s.attributesNum=W,s.index=F}function x(){let y=s.newAttributes;for(let I=0,V=y.length;I<V;I++)y[I]=0}function m(y){d(y,0)}function d(y,I){let V=s.newAttributes,F=s.enabledAttributes,G=s.attributeDivisors;V[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),G[y]!==I&&(n.vertexAttribDivisor(y,I),G[y]=I)}function w(){let y=s.newAttributes,I=s.enabledAttributes;for(let V=0,F=I.length;V<F;V++)I[V]!==y[V]&&(n.disableVertexAttribArray(V),I[V]=0)}function M(y,I,V,F,G,Z,W){W===!0?n.vertexAttribIPointer(y,I,V,G,Z):n.vertexAttribPointer(y,I,V,F,G,Z)}function b(y,I,V,F){x();let G=F.attributes,Z=V.getAttributes(),W=I.defaultAttributeValues;for(let Q in Z){let H=Z[Q];if(H.location>=0){let re=G[Q];if(re===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(re=y.instanceColor)),re!==void 0){let me=re.normalized,Ae=re.itemSize,Ge=e.get(re);if(Ge===void 0)continue;let yt=Ge.buffer,q=Ge.type,ie=Ge.bytesPerElement,Se=q===n.INT||q===n.UNSIGNED_INT||re.gpuType===Rl;if(re.isInterleavedBufferAttribute){let oe=re.data,Be=oe.stride,We=re.offset;if(oe.isInstancedInterleavedBuffer){for(let je=0;je<H.locationSize;je++)d(H.location+je,oe.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let je=0;je<H.locationSize;je++)m(H.location+je);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let je=0;je<H.locationSize;je++)M(H.location+je,Ae/H.locationSize,q,me,Be*ie,(We+Ae/H.locationSize*je)*ie,Se)}else{if(re.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)d(H.location+oe,re.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let oe=0;oe<H.locationSize;oe++)m(H.location+oe);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let oe=0;oe<H.locationSize;oe++)M(H.location+oe,Ae/H.locationSize,q,me,Ae*ie,Ae/H.locationSize*oe*ie,Se)}}else if(W!==void 0){let me=W[Q];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(H.location,me);break;case 3:n.vertexAttrib3fv(H.location,me);break;case 4:n.vertexAttrib4fv(H.location,me);break;default:n.vertexAttrib1fv(H.location,me)}}}}w()}function L(){E();for(let y in i){let I=i[y];for(let V in I){let F=I[V];for(let G in F)h(F[G].object),delete F[G];delete I[V]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let V in I){let F=I[V];for(let G in F)h(F[G].object),delete F[G];delete I[V]}delete i[y.id]}function R(y){for(let I in i){let V=i[I];if(V[y.id]===void 0)continue;let F=V[y.id];for(let G in F)h(F[G].object),delete F[G];delete V[y.id]}}function E(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Gg(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,i,1)}function l(c,h,f,u){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let E=R===aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==qi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ri&&!E)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:L,maxSamples:C}}function Xg(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ki,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||r;return r=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let w=s?0:i,M=w*4,b=d.clippingState||null;l.value=b,b=h(g,u,M,p);for(let L=0;L!==M;++L)b[L]=t[L];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,b=p;M!==x;++M,b+=4)a.copy(f[M]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function qg(n){let e=new WeakMap;function t(a,o){return o===El?a.mapping=gs:o===Al&&(a.mapping=xs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===El||o===Al)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var la=4,Ed=[.125,.215,.35,.446,.526,.582],Ts=20,tu=new Or,Ad=new dt,nu=null,iu=0,ru=0,su=!1,Ss=(1+Math.sqrt(5))/2,oa=1/Ss,Cd=[new k(-Ss,oa,0),new k(Ss,oa,0),new k(-oa,0,Ss),new k(oa,0,Ss),new k(0,Ss,-oa),new k(0,Ss,oa),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],fc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,ru),this._renderer.xr.enabled=su,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:aa,format:pi,colorSpace:hs,depthBuffer:!1},r=Rd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(s)),this._blurMaterial=Zg(s,e,t)}return r}_compileMaterial(e){let t=new xn(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,i,r){let o=new Gn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Ad),h.toneMapping=ur,h.autoClear=!1;let p=new Pr({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),g=new xn(new Lr,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Ad),x=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let M=this._cubeSize;hc(r,w*M,d>2?M:0,M,M),h.setRenderTarget(r),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===gs||e.mapping===xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new xn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;hc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,tu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cd[(r-s-1)%Cd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new xn(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ts-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Ts;m>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);let d=[],w=0;for(let R=0;R<Ts;++R){let E=R/x,T=Math.exp(-E*E/2);d.push(T),R===0?w+=T:R<m&&(w+=2*T)}for(let R=0;R<d.length;R++)d[R]=d[R]/w;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;let b=this._sizeLods[r],L=3*b*(r>M-la?r-M+la:0),C=4*(this._cubeSize-b);hc(t,L,C,3*b,2*b),l.setRenderTarget(t),l.render(f,tu)}};function Yg(n){let e=[],t=[],i=[],r=n,s=n-la+1+Ed.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-la?l=Ed[a-n+la-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,d=1,w=new Float32Array(x*g*p),M=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,E=C>2?0:-1,T=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];w.set(T,x*g*C),M.set(u,m*g*C);let y=[C,C,C,C,C,C];b.set(y,d*g*C)}let L=new Wi;L.setAttribute("position",new Wn(w,x)),L.setAttribute("uv",new Wn(M,m)),L.setAttribute("faceIndex",new Wn(b,d)),e.push(L),r>la&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Rd(n,e,t){let i=new Qn(n,e,t);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Zg(n,e,t){let i=new Float32Array(Ts),r=new k(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function Id(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function Pd(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===El||l===Al,h=l===gs||l===xs;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new fc(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new fc(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $g(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Kg(n,e,t,i){let r={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let M=0,b=w.length;M<b;M+=3){let L=w[M+0],C=w[M+1],R=w[M+2];u.push(L,C,C,R,R,L)}}else if(g!==void 0){let w=g.array;x=g.version;for(let M=0,b=w.length/3-1;M<b;M+=3){let L=M+0,C=M+1,R=M+2;u.push(L,C,C,R,R,L)}}else return;let m=new($h(u)?Ba:Oa)(u,1);m.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function h(f){let u=s.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function jg(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,s,u*a),t.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,u*a,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function f(u,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,x,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*x[w];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Qg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ex(n,e,t){let i=new WeakMap,r=new Jt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let T=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*L*4*f),R=new Na(C,b,L,f);R.type=Ri,R.needsUpdate=!0;let E=M*4;for(let y=0;y<f;y++){let I=m[y],V=d[y],F=w[y],G=b*L*4*y;for(let Z=0;Z<I.count;Z++){let W=Z*E;p===!0&&(r.fromBufferAttribute(I,Z),C[G+W+0]=r.x,C[G+W+1]=r.y,C[G+W+2]=r.z,C[G+W+3]=0),g===!0&&(r.fromBufferAttribute(V,Z),C[G+W+4]=r.x,C[G+W+5]=r.y,C[G+W+6]=r.z,C[G+W+7]=0),x===!0&&(r.fromBufferAttribute(F,Z),C[G+W+8]=r.x,C[G+W+9]=r.y,C[G+W+10]=r.z,C[G+W+11]=F.itemSize===4?r.w:1)}}u={count:f,texture:R,size:new ft(b,L)},i.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function tx(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var $d=new Un,Ld=new Ur(1,1),Kd=new Na,jd=new nl,Qd=new ka,Dd=[],Ud=[],Nd=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function ha(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Dd[r];if(s===void 0&&(s=new Float32Array(r),Dd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pc(n,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Od.set(i),n.uniformMatrix2fv(this.addr,!1,Od),an(t,i)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Fd.set(i),n.uniformMatrix3fv(this.addr,!1,Fd),an(t,i)}}function lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Nd.set(i),n.uniformMatrix4fv(this.addr,!1,Nd),an(t,i)}}function cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function xx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ld.compareFunction=Zh,s=Ld):s=$d,t.setTexture2D(e||s,r)}function _x(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||jd,r)}function vx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Qd,r)}function yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Kd,r)}function Mx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return rx;case 35666:return sx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}function bx(n,e){n.uniform1fv(this.addr,e)}function Sx(n,e){let t=ha(e,this.size,2);n.uniform2fv(this.addr,t)}function Tx(n,e){let t=ha(e,this.size,3);n.uniform3fv(this.addr,t)}function wx(n,e){let t=ha(e,this.size,4);n.uniform4fv(this.addr,t)}function Ex(n,e){let t=ha(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ax(n,e){let t=ha(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cx(n,e){let t=ha(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rx(n,e){n.uniform1iv(this.addr,e)}function Ix(n,e){n.uniform2iv(this.addr,e)}function Px(n,e){n.uniform3iv(this.addr,e)}function Lx(n,e){n.uniform4iv(this.addr,e)}function Dx(n,e){n.uniform1uiv(this.addr,e)}function Ux(n,e){n.uniform2uiv(this.addr,e)}function Nx(n,e){n.uniform3uiv(this.addr,e)}function Fx(n,e){n.uniform4uiv(this.addr,e)}function Ox(n,e,t){let i=this.cache,r=e.length,s=pc(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||$d,s[a])}function Bx(n,e,t){let i=this.cache,r=e.length,s=pc(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||jd,s[a])}function zx(n,e,t){let i=this.cache,r=e.length,s=pc(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Qd,s[a])}function kx(n,e,t){let i=this.cache,r=e.length,s=pc(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Kd,s[a])}function Vx(n){switch(n){case 5126:return bx;case 35664:return Sx;case 35665:return Tx;case 35666:return wx;case 35674:return Ex;case 35675:return Ax;case 35676:return Cx;case 5124:case 35670:return Rx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Ux;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}var ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},au=/(\w+)(\])?(\[|\.)?/g;function Bd(n,e){n.seq.push(e),n.map[e.id]=e}function Hx(n,e,t){let i=n.name,r=i.length;for(au.lastIndex=0;;){let s=au.exec(i),a=au.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Bd(t,c===void 0?new ou(o,n,e):new lu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new cu(o),Bd(t,f)),t=f}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Hx(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function zd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gx=37297,Wx=0;function Xx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var kd=new Ye;function qx(n){ht._getMatrix(kd,ht.workingColorSpace,n);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Xx(n.getShaderSource(e),a)}else return r}function Yx(n,e){let t=qx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zx(n,e){let t;switch(e){case Kf:t="Linear";break;case jf:t="Reinhard";break;case Qf:t="Cineon";break;case ed:t="ACESFilmic";break;case nd:t="AgX";break;case id:t="Neutral";break;case td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new k;function Jx(){ht.getLuminanceCoefficients(uc);let n=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Kx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function io(n){return n!==""}function Hd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(Qx,t2)}var e2=new Map;function t2(n,e){let t=$e[e];if(t===void 0){let i=e2.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hu(t)}var n2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(n){return n.replace(n2,i2)}function i2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===If?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function s2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gs:case xs:e="ENVMAP_TYPE_CUBE";break;case Ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a2(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xs&&(e="ENVMAP_MODE_REFRACTION"),e}function o2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oh:e="ENVMAP_BLENDING_MULTIPLY";break;case Jf:e="ENVMAP_BLENDING_MIX";break;case $f:e="ENVMAP_BLENDING_ADD";break}return e}function l2(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function c2(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=r2(t),c=s2(t),h=a2(t),f=o2(t),u=l2(t),p=$x(t),g=Kx(s),x=r.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),d.length>0&&(d+=`
`)):(m=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),d=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?$e.tonemapping_pars_fragment:"",t.toneMapping!==ur?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Yx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=hu(a),a=Hd(a,t),a=Gd(a,t),o=hu(o),o=Hd(o,t),o=Gd(o,t),a=Wd(a),o=Wd(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=w+m+a,b=w+d+o,L=zd(r,r.VERTEX_SHADER,M),C=zd(r,r.FRAGMENT_SHADER,b);r.attachShader(x,L),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(I){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(x).trim(),F=r.getShaderInfoLog(L).trim(),G=r.getShaderInfoLog(C).trim(),Z=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,L,C);else{let Q=Vd(r,L,"vertex"),H=Vd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+Q+`
`+H)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||G==="")&&(W=!1);W&&(I.diagnostics={runnable:Z,programLog:V,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:d}})}r.deleteShader(L),r.deleteShader(C),E=new ca(r,x),T=jx(r,x)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Gx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=C,this}var h2=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fu(e),t.set(e,i)),i}},fu=class{constructor(e){this.id=h2++,this.code=e,this.usedTimes=0}};function u2(n,e,t,i,r,s,a){let o=new Fa,l=new uu,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,y,I,V,F){let G=V.fog,Z=F.geometry,W=T.isMeshStandardMaterial?V.environment:null,Q=(T.isMeshStandardMaterial?t:e).get(T.envMap||W),H=Q&&Q.mapping===Ja?Q.image.height:null,re=g[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ae=me!==void 0?me.length:0,Ge=0;Z.morphAttributes.position!==void 0&&(Ge=1),Z.morphAttributes.normal!==void 0&&(Ge=2),Z.morphAttributes.color!==void 0&&(Ge=3);let yt,q,ie,Se;if(re){let Mt=Yi[re];yt=Mt.vertexShader,q=Mt.fragmentShader}else yt=T.vertexShader,q=T.fragmentShader,l.update(T),ie=l.getVertexShaderID(T),Se=l.getFragmentShaderID(T);let oe=n.getRenderTarget(),Be=n.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,je=F.isBatchedMesh===!0,Ht=!!T.map,ot=!!T.matcap,jt=!!Q,P=!!T.aoMap,ai=!!T.lightMap,it=!!T.bumpMap,rt=!!T.normalMap,Le=!!T.displacementMap,Lt=!!T.emissiveMap,Pe=!!T.metalnessMap,A=!!T.roughnessMap,v=T.anisotropy>0,O=T.clearcoat>0,$=T.dispersion>0,j=T.iridescence>0,Y=T.sheen>0,Re=T.transmission>0,ue=v&&!!T.anisotropyMap,ve=O&&!!T.clearcoatMap,lt=O&&!!T.clearcoatNormalMap,ne=O&&!!T.clearcoatRoughnessMap,ye=j&&!!T.iridescenceMap,Fe=j&&!!T.iridescenceThicknessMap,Ve=Y&&!!T.sheenColorMap,Me=Y&&!!T.sheenRoughnessMap,st=!!T.specularMap,Je=!!T.specularColorMap,It=!!T.specularIntensityMap,D=Re&&!!T.transmissionMap,le=Re&&!!T.thicknessMap,X=!!T.gradientMap,K=!!T.alphaMap,ge=T.alphaTest>0,de=!!T.alphaHash,Ze=!!T.extensions,Yt=ur;T.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let Mn={shaderID:re,shaderType:T.type,shaderName:T.name,vertexShader:yt,fragmentShader:q,defines:T.defines,customVertexShaderID:ie,customFragmentShaderID:Se,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:je,batchingColor:je&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:hs,alphaToCoverage:!!T.alphaToCoverage,map:Ht,matcap:ot,envMap:jt,envMapMode:jt&&Q.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:ai,bumpMap:it,normalMap:rt,displacementMap:u&&Le,emissiveMap:Lt,normalMapObjectSpace:rt&&T.normalMapType===ld,normalMapTangentSpace:rt&&T.normalMapType===od,metalnessMap:Pe,roughnessMap:A,anisotropy:v,anisotropyMap:ue,clearcoat:O,clearcoatMap:ve,clearcoatNormalMap:lt,clearcoatRoughnessMap:ne,dispersion:$,iridescence:j,iridescenceMap:ye,iridescenceThicknessMap:Fe,sheen:Y,sheenColorMap:Ve,sheenRoughnessMap:Me,specularMap:st,specularColorMap:Je,specularIntensityMap:It,transmission:Re,transmissionMap:D,thicknessMap:le,gradientMap:X,opaque:T.transparent===!1&&T.blending===os&&T.alphaToCoverage===!1,alphaMap:K,alphaTest:ge,alphaHash:de,combine:T.combine,mapUv:Ht&&x(T.map.channel),aoMapUv:P&&x(T.aoMap.channel),lightMapUv:ai&&x(T.lightMap.channel),bumpMapUv:it&&x(T.bumpMap.channel),normalMapUv:rt&&x(T.normalMap.channel),displacementMapUv:Le&&x(T.displacementMap.channel),emissiveMapUv:Lt&&x(T.emissiveMap.channel),metalnessMapUv:Pe&&x(T.metalnessMap.channel),roughnessMapUv:A&&x(T.roughnessMap.channel),anisotropyMapUv:ue&&x(T.anisotropyMap.channel),clearcoatMapUv:ve&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Me&&x(T.sheenRoughnessMap.channel),specularMapUv:st&&x(T.specularMap.channel),specularColorMapUv:Je&&x(T.specularColorMap.channel),specularIntensityMapUv:It&&x(T.specularIntensityMap.channel),transmissionMapUv:D&&x(T.transmissionMap.channel),thicknessMapUv:le&&x(T.thicknessMap.channel),alphaMapUv:K&&x(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(rt||v),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(Ht||K),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Be,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Ht&&T.map.isVideoTexture===!0&&ht.getTransfer(T.map.colorSpace)===bt,decodeVideoTextureEmissive:Lt&&T.emissiveMap.isVideoTexture===!0&&ht.getTransfer(T.emissiveMap.colorSpace)===bt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===di,flipSided:T.side===Nn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ze&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&T.extensions.multiDraw===!0||je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Mn.vertexUv1s=c.has(1),Mn.vertexUv2s=c.has(2),Mn.vertexUv3s=c.has(3),c.clear(),Mn}function d(T){let y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)y.push(I),y.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(w(y,T),M(y,T),y.push(n.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function w(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function M(T,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),T.push(o.mask)}function b(T){let y=g[T.type],I;if(y){let V=Yi[y];I=Md.clone(V.uniforms)}else I=T.uniforms;return I}function L(T,y){let I;for(let V=0,F=h.length;V<F;V++){let G=h[V];if(G.cacheKey===y){I=G,++I.usedTimes;break}}return I===void 0&&(I=new c2(n,y,T,s),h.push(I)),I}function C(T){if(--T.usedTimes===0){let y=h.indexOf(T);h[y]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:L,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:E}}function f2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function d2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f,u,p,g,x,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function o(f,u,p,g,x,m){let d=a(f,u,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(f,u,p,g,x,m){let d=a(f,u,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,u){t.length>1&&t.sort(f||d2),i.length>1&&i.sort(u||qd),r.length>1&&r.sort(u||qd)}function h(){for(let f=e,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function p2(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Yd,n.set(i,[a])):r>=s.length?(a=new Yd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function m2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new dt};break;case"SpotLight":t={position:new k,direction:new k,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function g2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var x2=0;function _2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function v2(n){let e=new m2,t=g2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let r=new k,s=new Pt,a=new Pt;function o(c){let h=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,w=0,M=0,b=0,L=0,C=0,R=0;c.sort(_2);for(let T=0,y=c.length;T<y;T++){let I=c[T],V=I.color,F=I.intensity,G=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*F,f+=V.g*F,u+=V.b*F;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],F);R++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,H=t.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=I.shadow.matrix,w++}i.directional[p]=W,p++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(V).multiplyScalar(F),W.distance=G,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[x]=W;let Q=I.shadow;if(I.map&&(i.spotLightMap[L]=I.map,L++,Q.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[x]=Q.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=Z,b++}x++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(V).multiplyScalar(F),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=W,m++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Q=I.shadow,H=t.get(I);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(F),W.groundColor.copy(I.groundColor).multiplyScalar(F),i.hemi[d]=W,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==b||E.numSpotMaps!==L||E.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,E.directionalLength=p,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=b,E.numSpotMaps=L,E.numLightProbes=R,i.version=x2++)}function l(c,h){let f=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let M=c[d];if(M.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(M.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Zd(n){let e=new v2(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function y2(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Zd(n),e.set(r,[o])):s>=a.length?(o=new Zd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var M2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S2(n,e,t){let i=new Ha,r=new ft,s=new ft,a=new Jt,o=new ol({depthPacking:ad}),l=new ll,c={},h=t.maxTextureSize,f={[ar]:Nn,[Nn]:ar,[di]:di},u=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:M2,fragmentShader:b2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Wi;g.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let d=this.type;this.render=function(C,R,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let T=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),V=n.state;V.setBlending(hr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=d!==Xi&&this.type===Xi,G=d===Xi&&this.type!==Xi;for(let Z=0,W=C.length;Z<W;Z++){let Q=C[Z],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let re=H.getFrameExtents();if(r.multiply(re),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,H.mapSize.y=s.y)),H.map===null||F===!0||G===!0){let Ae=this.type!==Xi?{minFilter:rn,magFilter:rn}:{};H.map!==null&&H.map.dispose(),H.map=new Qn(r.x,r.y,Ae),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let me=H.getViewportCount();for(let Ae=0;Ae<me;Ae++){let Ge=H.getViewport(Ae);a.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),V.viewport(a),H.updateMatrices(Q,Ae),i=H.getFrustum(),b(R,E,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Xi&&w(H,E),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(T,y,I)};function w(C,R){let E=e.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Qn(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,E,u,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,E,p,x,null)}function M(C,R,E,T){let y=null,I=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=E.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=y.uuid,F=R.uuid,G=c[V];G===void 0&&(G={},c[V]=G);let Z=G[F];Z===void 0&&(Z=y.clone(),G[F]=Z,R.addEventListener("dispose",L)),y=Z}if(y.visible=R.visible,y.wireframe=R.wireframe,T===Xi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:f[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=n.properties.get(y);V.light=E}return y}function b(C,R,E,T,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Xi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let F=e.update(C),G=C.material;if(Array.isArray(G)){let Z=F.groups;for(let W=0,Q=Z.length;W<Q;W++){let H=Z[W],re=G[H.materialIndex];if(re&&re.visible){let me=M(C,re,T,y);C.onBeforeShadow(n,C,R,E,F,me,H),n.renderBufferDirect(E,null,F,me,C,H),C.onAfterShadow(n,C,R,E,F,me,H)}}}else if(G.visible){let Z=M(C,G,T,y);C.onBeforeShadow(n,C,R,E,F,Z,null),n.renderBufferDirect(E,null,F,Z,C,null),C.onAfterShadow(n,C,R,E,F,Z,null)}}let V=C.children;for(let F=0,G=V.length;F<G;F++)b(V[F],R,E,T,y)}function L(C){C.target.removeEventListener("dispose",L);for(let E in c){let T=c[E],y=C.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}var T2={[vl]:yl,[Ml]:Tl,[bl]:wl,[ls]:Sl,[yl]:vl,[Tl]:Ml,[wl]:bl,[Sl]:ls};function w2(n,e){function t(){let D=!1,le=new Jt,X=null,K=new Jt(0,0,0,0);return{setMask:function(ge){X!==ge&&!D&&(n.colorMask(ge,ge,ge,ge),X=ge)},setLocked:function(ge){D=ge},setClear:function(ge,de,Ze,Yt,Mn){Mn===!0&&(ge*=Yt,de*=Yt,Ze*=Yt),le.set(ge,de,Ze,Yt),K.equals(le)===!1&&(n.clearColor(ge,de,Ze,Yt),K.copy(le))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function i(){let D=!1,le=!1,X=null,K=null,ge=null;return{setReversed:function(de){if(le!==de){let Ze=e.get("EXT_clip_control");le?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let Yt=ge;ge=null,this.setClear(Yt)}le=de},getReversed:function(){return le},setTest:function(de){de?oe(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(de){X!==de&&!D&&(n.depthMask(de),X=de)},setFunc:function(de){if(le&&(de=T2[de]),K!==de){switch(de){case vl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case ls:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case Tl:n.depthFunc(n.GREATER);break;case wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=de}},setLocked:function(de){D=de},setClear:function(de){ge!==de&&(le&&(de=1-de),n.clearDepth(de),ge=de)},reset:function(){D=!1,X=null,K=null,ge=null,le=!1}}}function r(){let D=!1,le=null,X=null,K=null,ge=null,de=null,Ze=null,Yt=null,Mn=null;return{setTest:function(Mt){D||(Mt?oe(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Mt){le!==Mt&&!D&&(n.stencilMask(Mt),le=Mt)},setFunc:function(Mt,bi,Qi){(X!==Mt||K!==bi||ge!==Qi)&&(n.stencilFunc(Mt,bi,Qi),X=Mt,K=bi,ge=Qi)},setOp:function(Mt,bi,Qi){(de!==Mt||Ze!==bi||Yt!==Qi)&&(n.stencilOp(Mt,bi,Qi),de=Mt,Ze=bi,Yt=Qi)},setLocked:function(Mt){D=Mt},setClear:function(Mt){Mn!==Mt&&(n.clearStencil(Mt),Mn=Mt)},reset:function(){D=!1,le=null,X=null,K=null,ge=null,de=null,Ze=null,Yt=null,Mn=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,M=null,b=null,L=null,C=null,R=new dt(0,0,0),E=0,T=!1,y=null,I=null,V=null,F=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=Q>=2);let re=null,me={},Ae=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),yt=new Jt().fromArray(Ae),q=new Jt().fromArray(Ge);function ie(D,le,X,K){let ge=new Uint8Array(4),de=n.createTexture();n.bindTexture(D,de),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<X;Ze++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(le+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return de}let Se={};Se[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(ls),it(!1),rt(Dh),oe(n.CULL_FACE),P(hr);function oe(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Be(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function We(D,le){return f[D]!==le?(n.bindFramebuffer(D,le),f[D]=le,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function je(D,le){let X=p,K=!1;if(D){X=u.get(le),X===void 0&&(X=[],u.set(le,X));let ge=D.textures;if(X.length!==ge.length||X[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ze=ge.length;de<Ze;de++)X[de]=n.COLOR_ATTACHMENT0+de;X.length=ge.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function Ht(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let ot={[Rr]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};ot[Uf]=n.MIN,ot[Nf]=n.MAX;let jt={[Ff]:n.ZERO,[Of]:n.ONE,[Bf]:n.SRC_COLOR,[Zo]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[kf]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[Jo]:n.ONE_MINUS_SRC_ALPHA,[Gf]:n.ONE_MINUS_DST_COLOR,[Vf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[Zf]:n.ONE_MINUS_CONSTANT_ALPHA};function P(D,le,X,K,ge,de,Ze,Yt,Mn,Mt){if(D===hr){x===!0&&(Be(n.BLEND),x=!1);return}if(x===!1&&(oe(n.BLEND),x=!0),D!==Pf){if(D!==m||Mt!==T){if((d!==Rr||b!==Rr)&&(n.blendEquation(n.FUNC_ADD),d=Rr,b=Rr),Mt)switch(D){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,M=null,L=null,C=null,R.set(0,0,0),E=0,m=D,T=Mt}return}ge=ge||le,de=de||X,Ze=Ze||K,(le!==d||ge!==b)&&(n.blendEquationSeparate(ot[le],ot[ge]),d=le,b=ge),(X!==w||K!==M||de!==L||Ze!==C)&&(n.blendFuncSeparate(jt[X],jt[K],jt[de],jt[Ze]),w=X,M=K,L=de,C=Ze),(Yt.equals(R)===!1||Mn!==E)&&(n.blendColor(Yt.r,Yt.g,Yt.b,Mn),R.copy(Yt),E=Mn),m=D,T=!1}function ai(D,le){D.side===di?Be(n.CULL_FACE):oe(n.CULL_FACE);let X=D.side===Nn;le&&(X=!X),it(X),D.blending===os&&D.transparent===!1?P(hr):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function rt(D){D!==Cf?(oe(n.CULL_FACE),D!==I&&(D===Dh?n.cullFace(n.BACK):D===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),I=D}function Le(D){D!==V&&(W&&n.lineWidth(D),V=D)}function Lt(D,le,X){D?(oe(n.POLYGON_OFFSET_FILL),(F!==le||G!==X)&&(n.polygonOffset(le,X),F=le,G=X)):Be(n.POLYGON_OFFSET_FILL)}function Pe(D){D?oe(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+Z-1),re!==D&&(n.activeTexture(D),re=D)}function v(D,le,X){X===void 0&&(re===null?X=n.TEXTURE0+Z-1:X=re);let K=me[X];K===void 0&&(K={type:void 0,texture:void 0},me[X]=K),(K.type!==D||K.texture!==le)&&(re!==X&&(n.activeTexture(X),re=X),n.bindTexture(D,le||Se[D]),K.type=D,K.texture=le)}function O(){let D=me[re];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ve(D){yt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),yt.copy(D))}function Me(D){q.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function st(D,le){let X=c.get(le);X===void 0&&(X=new WeakMap,c.set(le,X));let K=X.get(D);K===void 0&&(K=n.getUniformBlockIndex(le,D.name),X.set(D,K))}function Je(D,le){let K=c.get(le).get(D);l.get(le)!==K&&(n.uniformBlockBinding(le,K,D.__bindingPointIndex),l.set(le,K))}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,me={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,M=null,b=null,L=null,C=null,R=new dt(0,0,0),E=0,T=!1,y=null,I=null,V=null,F=null,G=null,yt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:Be,bindFramebuffer:We,drawBuffers:je,useProgram:Ht,setBlending:P,setMaterial:ai,setFlipSided:it,setCullFace:rt,setLineWidth:Le,setPolygonOffset:Lt,setScissorTest:Pe,activeTexture:A,bindTexture:v,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:ye,texImage3D:Fe,updateUBOMapping:st,uniformBlockBinding:Je,texStorage2D:lt,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:Re,compressedTexSubImage2D:ue,compressedTexSubImage3D:ve,scissor:Ve,viewport:Me,reset:It}}function E2(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):Da("canvas")}function x(A,v,O){let $=1,j=Pe(A);if((j.width>O||j.height>O)&&($=O/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor($*j.width),Re=Math.floor($*j.height);f===void 0&&(f=g(Y,Re));let ue=v?g(Y,Re):f;return ue.width=Y,ue.height=Re,ue.getContext("2d").drawImage(A,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Re+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,v,O,$,j=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=v;if(v===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),v===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),v===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),v===n.RGBA){let Re=j?Pa:ht.getTransfer($);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Re===bt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(A,v){let O;return A?v===null||v===Ci||v===_s?O=n.DEPTH24_STENCIL8:v===Ri?O=n.DEPTH32F_STENCIL8:v===sa&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===_s?O=n.DEPTH_COMPONENT24:v===Ri?O=n.DEPTH_COMPONENT32F:v===sa&&(O=n.DEPTH_COMPONENT16),O}function L(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==Ai?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=A.target;v.removeEventListener("dispose",C),E(v),v.isVideoTexture&&h.delete(v)}function R(A){let v=A.target;v.removeEventListener("dispose",R),y(v)}function E(A){let v=i.get(A);if(v.__webglInit===void 0)return;let O=A.source,$=u.get(O);if($){let j=$[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(A),Object.keys($).length===0&&u.delete(O)}i.remove(A)}function T(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let O=A.source,$=u.get(O);delete $[v.__cacheKey],a.memory.textures--}function y(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let j=0;j<v.__webglFramebuffer[$].length;j++)n.deleteFramebuffer(v.__webglFramebuffer[$][j]);else n.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)n.deleteFramebuffer(v.__webglFramebuffer[$]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=A.textures;for(let $=0,j=O.length;$<j;$++){let Y=i.get(O[$]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(O[$])}i.remove(A)}let I=0;function V(){I=0}function F(){let A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function G(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Z(A,v){let O=i.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,A,v);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function W(A,v){let O=i.get(A);if(A.version>0&&O.__version!==A.version){q(O,A,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function Q(A,v){let O=i.get(A);if(A.version>0&&O.__version!==A.version){q(O,A,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function H(A,v){let O=i.get(A);if(A.version>0&&O.__version!==A.version){ie(O,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}let re={[$o]:n.REPEAT,[Cr]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},me={[rn]:n.NEAREST,[rd]:n.NEAREST_MIPMAP_NEAREST,[$a]:n.NEAREST_MIPMAP_LINEAR,[Ai]:n.LINEAR,[Cl]:n.LINEAR_MIPMAP_NEAREST,[Br]:n.LINEAR_MIPMAP_LINEAR},Ae={[cd]:n.NEVER,[md]:n.ALWAYS,[hd]:n.LESS,[Zh]:n.LEQUAL,[ud]:n.EQUAL,[pd]:n.GEQUAL,[fd]:n.GREATER,[dd]:n.NOTEQUAL};function Ge(A,v){if(v.type===Ri&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ai||v.magFilter===Cl||v.magFilter===$a||v.magFilter===Br||v.minFilter===Ai||v.minFilter===Cl||v.minFilter===$a||v.minFilter===Br)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,re[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,re[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,re[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,me[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,me[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ae[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==$a&&v.minFilter!==Br||v.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function yt(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",C));let $=v.source,j=u.get($);j===void 0&&(j={},u.set($,j));let Y=G(v);if(Y!==A.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[Y].usedTimes++;let Re=j[A.__cacheKey];Re!==void 0&&(j[A.__cacheKey].usedTimes--,Re.usedTimes===0&&T(v)),A.__cacheKey=Y,A.__webglTexture=j[Y].texture}return O}function q(A,v,O){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);let j=yt(A,v),Y=v.source;t.bindTexture($,A.__webglTexture,n.TEXTURE0+O);let Re=i.get(Y);if(Y.version!==Re.__version||j===!0){t.activeTexture(n.TEXTURE0+O);let ue=ht.getPrimaries(ht.workingColorSpace),ve=v.colorSpace===fr?null:ht.getPrimaries(v.colorSpace),lt=v.colorSpace===fr||ue===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ne=x(v.image,!1,r.maxTextureSize);ne=Lt(v,ne);let ye=s.convert(v.format,v.colorSpace),Fe=s.convert(v.type),Ve=M(v.internalFormat,ye,Fe,v.colorSpace,v.isVideoTexture);Ge($,v);let Me,st=v.mipmaps,Je=v.isVideoTexture!==!0,It=Re.__version===void 0||j===!0,D=Y.dataReady,le=L(v,ne);if(v.isDepthTexture)Ve=b(v.format===cs,v.type),It&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Ve,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ve,ne.width,ne.height,0,ye,Fe,null));else if(v.isDataTexture)if(st.length>0){Je&&It&&t.texStorage2D(n.TEXTURE_2D,le,Ve,st[0].width,st[0].height);for(let X=0,K=st.length;X<K;X++)Me=st[X],Je?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Me.width,Me.height,ye,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,X,Ve,Me.width,Me.height,0,ye,Fe,Me.data);v.generateMipmaps=!1}else Je?(It&&t.texStorage2D(n.TEXTURE_2D,le,Ve,ne.width,ne.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ye,Fe,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,ne.width,ne.height,0,ye,Fe,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Je&&It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Ve,st[0].width,st[0].height,ne.depth);for(let X=0,K=st.length;X<K;X++)if(Me=st[X],v.format!==pi)if(ye!==null)if(Je){if(D)if(v.layerUpdates.size>0){let ge=eu(Me.width,Me.height,v.format,v.type);for(let de of v.layerUpdates){let Ze=Me.data.subarray(de*ge/Me.data.BYTES_PER_ELEMENT,(de+1)*ge/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,de,Me.width,Me.height,1,ye,Ze)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Me.width,Me.height,ne.depth,ye,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ve,Me.width,Me.height,ne.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Me.width,Me.height,ne.depth,ye,Fe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Ve,Me.width,Me.height,ne.depth,0,ye,Fe,Me.data)}else{Je&&It&&t.texStorage2D(n.TEXTURE_2D,le,Ve,st[0].width,st[0].height);for(let X=0,K=st.length;X<K;X++)Me=st[X],v.format!==pi?ye!==null?Je?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Ve,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Me.width,Me.height,ye,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,X,Ve,Me.width,Me.height,0,ye,Fe,Me.data)}else if(v.isDataArrayTexture)if(Je){if(It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Ve,ne.width,ne.height,ne.depth),D)if(v.layerUpdates.size>0){let X=eu(ne.width,ne.height,v.format,v.type);for(let K of v.layerUpdates){let ge=ne.data.subarray(K*X/ne.data.BYTES_PER_ELEMENT,(K+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,ye,Fe,ge)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,Fe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,ne.width,ne.height,ne.depth,0,ye,Fe,ne.data);else if(v.isData3DTexture)Je?(It&&t.texStorage3D(n.TEXTURE_3D,le,Ve,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,Fe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,ne.width,ne.height,ne.depth,0,ye,Fe,ne.data);else if(v.isFramebufferTexture){if(It)if(Je)t.texStorage2D(n.TEXTURE_2D,le,Ve,ne.width,ne.height);else{let X=ne.width,K=ne.height;for(let ge=0;ge<le;ge++)t.texImage2D(n.TEXTURE_2D,ge,Ve,X,K,0,ye,Fe,null),X>>=1,K>>=1}}else if(st.length>0){if(Je&&It){let X=Pe(st[0]);t.texStorage2D(n.TEXTURE_2D,le,Ve,X.width,X.height)}for(let X=0,K=st.length;X<K;X++)Me=st[X],Je?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ye,Fe,Me):t.texImage2D(n.TEXTURE_2D,X,Ve,ye,Fe,Me);v.generateMipmaps=!1}else if(Je){if(It){let X=Pe(ne);t.texStorage2D(n.TEXTURE_2D,le,Ve,X.width,X.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Fe,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ve,ye,Fe,ne);m(v)&&d($),Re.__version=Y.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ie(A,v,O){if(v.image.length!==6)return;let $=yt(A,v),j=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let Y=i.get(j);if(j.version!==Y.__version||$===!0){t.activeTexture(n.TEXTURE0+O);let Re=ht.getPrimaries(ht.workingColorSpace),ue=v.colorSpace===fr?null:ht.getPrimaries(v.colorSpace),ve=v.colorSpace===fr||Re===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let lt=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,ye=[];for(let K=0;K<6;K++)!lt&&!ne?ye[K]=x(v.image[K],!0,r.maxCubemapSize):ye[K]=ne?v.image[K].image:v.image[K],ye[K]=Lt(v,ye[K]);let Fe=ye[0],Ve=s.convert(v.format,v.colorSpace),Me=s.convert(v.type),st=M(v.internalFormat,Ve,Me,v.colorSpace),Je=v.isVideoTexture!==!0,It=Y.__version===void 0||$===!0,D=j.dataReady,le=L(v,Fe);Ge(n.TEXTURE_CUBE_MAP,v);let X;if(lt){Je&&It&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,st,Fe.width,Fe.height);for(let K=0;K<6;K++){X=ye[K].mipmaps;for(let ge=0;ge<X.length;ge++){let de=X[ge];v.format!==pi?Ve!==null?Je?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,de.width,de.height,Ve,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,st,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,de.width,de.height,Ve,Me,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,st,de.width,de.height,0,Ve,Me,de.data)}}}else{if(X=v.mipmaps,Je&&It){X.length>0&&le++;let K=Pe(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,st,K.width,K.height)}for(let K=0;K<6;K++)if(ne){Je?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ye[K].width,ye[K].height,Ve,Me,ye[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,st,ye[K].width,ye[K].height,0,Ve,Me,ye[K].data);for(let ge=0;ge<X.length;ge++){let Ze=X[ge].image[K].image;Je?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Ze.width,Ze.height,Ve,Me,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,st,Ze.width,Ze.height,0,Ve,Me,Ze.data)}}else{Je?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ve,Me,ye[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,st,Ve,Me,ye[K]);for(let ge=0;ge<X.length;ge++){let de=X[ge];Je?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,Ve,Me,de.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,st,Ve,Me,de.image[K])}}}m(v)&&d(n.TEXTURE_CUBE_MAP),Y.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Se(A,v,O,$,j,Y){let Re=s.convert(O.format,O.colorSpace),ue=s.convert(O.type),ve=M(O.internalFormat,Re,ue,O.colorSpace),lt=i.get(v),ne=i.get(O);if(ne.__renderTarget=v,!lt.__hasExternalTextures){let ye=Math.max(1,v.width>>Y),Fe=Math.max(1,v.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,ve,ye,Fe,v.depth,0,Re,ue,null):t.texImage2D(j,Y,ve,ye,Fe,0,Re,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,ne.__webglTexture,0,it(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,j,ne.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(A,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let $=v.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=b(v.stencilBuffer,j),Re=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=it(v);rt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Y,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Y,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Y,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,A)}else{let $=v.textures;for(let j=0;j<$.length;j++){let Y=$[j],Re=s.convert(Y.format,Y.colorSpace),ue=s.convert(Y.type),ve=M(Y.internalFormat,Re,ue,Y.colorSpace),lt=it(v);O&&rt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,ve,v.width,v.height):rt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,ve,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ve,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let j=$.__webglTexture,Y=it(v);if(v.depthTexture.format===as)rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(v.depthTexture.format===cs)rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function We(A){let v=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=$}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Be(v.__webglFramebuffer,A)}else if(O){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=n.createRenderbuffer(),oe(v.__webglDepthbuffer[$],A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),oe(v.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(A,v,O){let $=i.get(A);v!==void 0&&Se($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&We(A)}function Ht(A){let v=A.texture,O=i.get(A),$=i.get(v);A.addEventListener("dispose",R);let j=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Re=j.length>1;if(Re||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let ve=0;ve<v.mipmaps.length;ve++)O.__webglFramebuffer[ue][ve]=n.createFramebuffer()}else O.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<v.mipmaps.length;ue++)O.__webglFramebuffer[ue]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Re)for(let ue=0,ve=j.length;ue<ve;ue++){let lt=i.get(j[ue]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<j.length;ue++){let ve=j[ue];O.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);let lt=s.convert(ve.format,ve.colorSpace),ne=s.convert(ve.type),ye=M(ve.internalFormat,lt,ne,ve.colorSpace,A.isXRRenderTarget===!0),Fe=it(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ye,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,v);for(let ue=0;ue<6;ue++)if(v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)Se(O.__webglFramebuffer[ue][ve],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ve);else Se(O.__webglFramebuffer[ue],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(v)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ue=0,ve=j.length;ue<ve;ue++){let lt=j[ue],ne=i.get(lt);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),Ge(n.TEXTURE_2D,lt),Se(O.__webglFramebuffer,A,lt,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),m(lt)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,$.__webglTexture),Ge(ue,v),v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)Se(O.__webglFramebuffer[ve],A,v,n.COLOR_ATTACHMENT0,ue,ve);else Se(O.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,ue,0);m(v)&&d(ue),t.unbindTexture()}A.depthBuffer&&We(A)}function ot(A){let v=A.textures;for(let O=0,$=v.length;O<$;O++){let j=v[O];if(m(j)){let Y=w(A),Re=i.get(j).__webglTexture;t.bindTexture(Y,Re),d(Y),t.unbindTexture()}}}let jt=[],P=[];function ai(A){if(A.samples>0){if(rt(A)===!1){let v=A.textures,O=A.width,$=A.height,j=n.COLOR_BUFFER_BIT,Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(A),ue=v.length>1;if(ue)for(let ve=0;ve<v.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ve=0;ve<v.length;ve++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[ve]);let lt=i.get(v[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,O,$,0,0,O,$,j,n.NEAREST),l===!0&&(jt.length=0,P.length=0,jt.push(n.COLOR_ATTACHMENT0+ve),A.depthBuffer&&A.resolveDepthBuffer===!1&&(jt.push(Y),P.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let ve=0;ve<v.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,Re.__webglColorRenderbuffer[ve]);let lt=i.get(v[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,lt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function it(A){return Math.min(r.maxSamples,A.samples)}function rt(A){let v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Le(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Lt(A,v){let O=A.colorSpace,$=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==hs&&O!==fr&&(ht.getTransfer(O)===bt?($!==pi||j!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Pe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=je,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=ai,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=rt}function A2(n,e){function t(i,r=fr){let s,a=ht.getTransfer(r);if(i===qi)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.BYTE;if(i===kh)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===Rl)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===aa)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===pi)return n.RGBA;if(i===Wh)return n.LUMINANCE;if(i===Xh)return n.LUMINANCE_ALPHA;if(i===as)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===Ll)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===qh)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Nl)return n.RGBA_INTEGER;if(i===Ka||i===ja||i===Qa||i===eo)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ol||i===Bl||i===zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kl||i===Vl||i===Hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===kl||i===Vl)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===Kl||i===jl||i===Ql||i===ec||i===tc||i===nc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===to||i===ic||i===rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===to)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yh||i===sc||i===ac||i===oc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===to)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var C2={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C2)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ds;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Un,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xn({vertexShader:R2,fragmentShader:I2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xn(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends or{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,x=new du,m=t.getContextAttributes(),d=null,w=null,M=[],b=[],L=new ft,C=null,R=new Gn;R.viewport=new Jt;let E=new Gn;E.viewport=new Jt;let T=[R,E],y=new _l,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=M[q];return ie===void 0&&(ie=new ro,M[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=M[q];return ie===void 0&&(ie=new ro,M[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=M[q];return ie===void 0&&(ie=new ro,M[q]=ie),ie.getHandSpace()};function F(q){let ie=b.indexOf(q.inputSource);if(ie===-1)return;let Se=M[ie];Se!==void 0&&(Se.update(q.inputSource,q.frame,c||a),Se.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Z);for(let q=0;q<M.length;q++){let ie=b[q];ie!==null&&(b[q]=null,M[q].disconnect(ie))}I=null,V=null,x.reset(),e.setRenderTarget(d),p=null,u=null,f=null,r=null,w=null,yt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Se=null,oe=null,Be=null;m.depth&&(Be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=m.stencil?cs:as,oe=m.stencil?_s:Ci);let We={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:s};f=new XRWebGLBinding(r,t),u=f.createProjectionLayer(We),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Qn(u.textureWidth,u.textureHeight,{format:pi,type:qi,depthTexture:new Ur(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{let Se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Qn(p.framebufferWidth,p.framebufferHeight,{format:pi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),yt.setContext(r),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(q){for(let ie=0;ie<q.removed.length;ie++){let Se=q.removed[ie],oe=b.indexOf(Se);oe>=0&&(b[oe]=null,M[oe].disconnect(Se))}for(let ie=0;ie<q.added.length;ie++){let Se=q.added[ie],oe=b.indexOf(Se);if(oe===-1){for(let We=0;We<M.length;We++)if(We>=b.length){b.push(Se),oe=We;break}else if(b[We]===null){b[We]=Se,oe=We;break}if(oe===-1)break}let Be=M[oe];Be&&Be.connect(Se)}}let W=new k,Q=new k;function H(q,ie,Se){W.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition(Se.matrixWorld);let oe=W.distanceTo(Q),Be=ie.projectionMatrix.elements,We=Se.projectionMatrix.elements,je=Be[14]/(Be[10]-1),Ht=Be[14]/(Be[10]+1),ot=(Be[9]+1)/Be[5],jt=(Be[9]-1)/Be[5],P=(Be[8]-1)/Be[0],ai=(We[8]+1)/We[0],it=je*P,rt=je*ai,Le=oe/(-P+ai),Lt=Le*-P;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Lt),q.translateZ(Le),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Be[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Pe=je+Le,A=Ht+Le,v=it-Lt,O=rt+(oe-Lt),$=ot*Ht/A*Pe,j=jt*Ht/A*Pe;q.projectionMatrix.makePerspective(v,O,$,j,Pe,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function re(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,Se=q.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),y.near=E.near=R.near=ie,y.far=E.far=R.far=Se,(I!==y.near||V!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,V=y.far),R.layers.mask=q.layers.mask|2,E.layers.mask=q.layers.mask|4,y.layers.mask=R.layers.mask|E.layers.mask;let oe=q.parent,Be=y.cameras;re(y,oe);for(let We=0;We<Be.length;We++)re(Be[We],oe);Be.length===2?H(y,R,E):y.projectionMatrix.copy(R.projectionMatrix),me(q,y,oe)};function me(q,ie,Se){Se===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(Se.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Qo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Ae=null;function Ge(q,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let oe=!1;Se.length!==y.cameras.length&&(y.cameras.length=0,oe=!0);for(let We=0;We<Se.length;We++){let je=Se[We],Ht=null;if(p!==null)Ht=p.getViewport(je);else{let jt=f.getViewSubImage(u,je);Ht=jt.viewport,We===0&&(e.setRenderTargetTextures(w,jt.colorTexture,u.ignoreDepthValues?void 0:jt.depthStencilTexture),e.setRenderTarget(w))}let ot=T[We];ot===void 0&&(ot=new Gn,ot.layers.enable(We),ot.viewport=new Jt,T[We]=ot),ot.matrix.fromArray(je.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(je.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),We===0&&(y.matrix.copy(ot.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),oe===!0&&y.cameras.push(ot)}let Be=r.enabledFeatures;if(Be&&Be.includes("depth-sensing")){let We=f.getDepthInformation(Se[0]);We&&We.isValid&&We.texture&&x.init(e,We,r.renderState)}}for(let Se=0;Se<M.length;Se++){let oe=b[Se],Be=M[Se];oe!==null&&Be!==void 0&&Be.update(oe,ie,c||a)}Ae&&Ae(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let yt=new Jd;yt.setAnimationLoop(Ge),this.setAnimationLoop=function(q){Ae=q},this.dispose=function(){}}},bs=new Gi,P2=new Pt;function L2(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Kh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,w,M,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),M=w.envMap,b=w.envMapRotation;M&&(m.envMap.value=M,bs.copy(b),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(P2.makeRotationFromEuler(bs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function D2(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let b=M.program;i.uniformBlockBinding(w,b)}function c(w,M){let b=r[w.id];b===void 0&&(g(w),b=h(w),r[w.id]=b,w.addEventListener("dispose",m));let L=M.program;i.updateUBOMapping(w,L);let C=e.render.frame;s[w.id]!==C&&(u(w),s[w.id]=C)}function h(w){let M=f();w.__bindingPointIndex=M;let b=n.createBuffer(),L=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let M=r[w.id],b=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,R=b.length;C<R;C++){let E=Array.isArray(b[C])?b[C]:[b[C]];for(let T=0,y=E.length;T<y;T++){let I=E[T];if(p(I,C,T,L)===!0){let V=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],G=0;for(let Z=0;Z<F.length;Z++){let W=F[Z],Q=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,V+G,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,M,b,L){let C=w.value,R=M+"_"+b;if(L[R]===void 0)return typeof C=="number"||typeof C=="boolean"?L[R]=C:L[R]=C.clone(),!0;{let E=L[R];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return L[R]=C,!0}else if(E.equals(C)===!1)return E.copy(C),!0}return!1}function g(w){let M=w.uniforms,b=0,L=16;for(let R=0,E=M.length;R<E;R++){let T=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,I=T.length;y<I;y++){let V=T[y],F=Array.isArray(V.value)?V.value:[V.value];for(let G=0,Z=F.length;G<Z;G++){let W=F[G],Q=x(W),H=b%L,re=H%Q.boundary,me=H+re;b+=re,me!==0&&L-me<Q.storage&&(b+=L-me),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=Q.storage}}}let C=b%L;return C>0&&(b+=L-C),w.__size=b,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(let w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var dc=class{constructor(e={}){let{canvas:t=gd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jn,this.toneMapping=ur,this.toneMappingExposure=1;let b=this,L=!1,C=0,R=0,E=null,T=-1,y=null,I=new Jt,V=new Jt,F=null,G=new dt(0),Z=0,W=t.width,Q=t.height,H=1,re=null,me=null,Ae=new Jt(0,0,W,Q),Ge=new Jt(0,0,W,Q),yt=!1,q=new Ha,ie=!1,Se=!1;this.transmissionResolutionScale=1;let oe=new Pt,Be=new Pt,We=new k,je=new Jt,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function jt(){return E===null?H:1}let P=i;function ai(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",de,!1),P===null){let U="webgl2";if(P=ai(U,S),P===null)throw ai(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let it,rt,Le,Lt,Pe,A,v,O,$,j,Y,Re,ue,ve,lt,ne,ye,Fe,Ve,Me,st,Je,It,D;function le(){it=new $g(P),it.init(),Je=new A2(P,it),rt=new Wg(P,it,e,Je),Le=new w2(P,it),rt.reverseDepthBuffer&&u&&Le.buffers.depth.setReversed(!0),Lt=new Qg(P),Pe=new f2,A=new E2(P,it,Le,Pe,rt,Je,Lt),v=new qg(b),O=new Jg(b),$=new a0(P),It=new Hg(P,$),j=new Kg(P,$,Lt,It),Y=new tx(P,j,$,Lt),Ve=new ex(P,rt,A),ne=new Xg(Pe),Re=new u2(b,v,O,it,rt,It,ne),ue=new L2(b,Pe),ve=new p2,lt=new y2(it),Fe=new Vg(b,v,O,Le,Y,p,l),ye=new S2(b,Y,rt),D=new D2(P,Lt,rt,Le),Me=new Gg(P,it,Lt),st=new jg(P,it,Lt),Lt.programs=Re.programs,b.capabilities=rt,b.extensions=it,b.properties=Pe,b.renderLists=ve,b.shadowMap=ye,b.state=Le,b.info=Lt}le();let X=new pu(b,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(W,Q,!1))},this.getSize=function(S){return S.set(W,Q)},this.setSize=function(S,U,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,Q=U,t.width=Math.floor(S*H),t.height=Math.floor(U*H),B===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(W*H,Q*H).floor()},this.setDrawingBufferSize=function(S,U,B){W=S,Q=U,H=B,t.width=Math.floor(S*B),t.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Ae)},this.setViewport=function(S,U,B,z){S.isVector4?Ae.set(S.x,S.y,S.z,S.w):Ae.set(S,U,B,z),Le.viewport(I.copy(Ae).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Ge)},this.setScissor=function(S,U,B,z){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,U,B,z),Le.scissor(V.copy(Ge).multiplyScalar(H).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){Le.setScissorTest(yt=S)},this.setOpaqueSort=function(S){re=S},this.setTransparentSort=function(S){me=S},this.getClearColor=function(S){return S.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(S=!0,U=!0,B=!0){let z=0;if(S){let N=!1;if(E!==null){let ee=E.texture.format;N=ee===Nl||ee===Ul||ee===Dl}if(N){let ee=E.texture.type,ce=ee===qi||ee===Ci||ee===sa||ee===_s||ee===Il||ee===Pl,_e=Fe.getClearColor(),be=Fe.getClearAlpha(),He=_e.r,Xe=_e.g,De=_e.b;ce?(g[0]=He,g[1]=Xe,g[2]=De,g[3]=be,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=He,x[1]=Xe,x[2]=De,x[3]=be,P.clearBufferiv(P.COLOR,0,x))}else z|=P.COLOR_BUFFER_BIT}U&&(z|=P.DEPTH_BUFFER_BIT),B&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Fe.dispose(),ve.dispose(),lt.dispose(),Pe.dispose(),v.dispose(),O.dispose(),Y.dispose(),It.dispose(),D.dispose(),Re.dispose(),X.dispose(),X.removeEventListener("sessionstart",ju),X.removeEventListener("sessionend",Qu),Qr.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let S=Lt.autoReset,U=ye.enabled,B=ye.autoUpdate,z=ye.needsUpdate,N=ye.type;le(),Lt.autoReset=S,ye.enabled=U,ye.autoUpdate=B,ye.needsUpdate=z,ye.type=N}function de(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ze(S){let U=S.target;U.removeEventListener("dispose",Ze),Yt(U)}function Yt(S){Mn(S),Pe.remove(S)}function Mn(S){let U=Pe.get(S).programs;U!==void 0&&(U.forEach(function(B){Re.releaseProgram(B)}),S.isShaderMaterial&&Re.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,z,N,ee){U===null&&(U=Ht);let ce=N.isMesh&&N.matrixWorld.determinant()<0,_e=am(S,U,B,z,N);Le.setMaterial(z,ce);let be=B.index,He=1;if(z.wireframe===!0){if(be=j.getWireframeAttribute(B),be===void 0)return;He=2}let Xe=B.drawRange,De=B.attributes.position,ct=Xe.start*He,mt=(Xe.start+Xe.count)*He;ee!==null&&(ct=Math.max(ct,ee.start*He),mt=Math.min(mt,(ee.start+ee.count)*He)),be!==null?(ct=Math.max(ct,0),mt=Math.min(mt,be.count)):De!=null&&(ct=Math.max(ct,0),mt=Math.min(mt,De.count));let en=mt-ct;if(en<0||en===1/0)return;It.setup(N,z,_e,B,be);let Zt,ut=Me;if(be!==null&&(Zt=$.get(be),ut=st,ut.setIndex(Zt)),N.isMesh)z.wireframe===!0?(Le.setLineWidth(z.wireframeLinewidth*jt()),ut.setMode(P.LINES)):ut.setMode(P.TRIANGLES);else if(N.isLine){let Ue=z.linewidth;Ue===void 0&&(Ue=1),Le.setLineWidth(Ue*jt()),N.isLineSegments?ut.setMode(P.LINES):N.isLineLoop?ut.setMode(P.LINE_LOOP):ut.setMode(P.LINE_STRIP)}else N.isPoints?ut.setMode(P.POINTS):N.isSprite&&ut.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ut.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ut.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ue=N._multiDrawStarts,gn=N._multiDrawCounts,gt=N._multiDrawCount,Si=be?$.get(be).bytesPerElement:1,Hs=Pe.get(z).currentProgram.getUniforms();for(let Jn=0;Jn<gt;Jn++)Hs.setValue(P,"_gl_DrawID",Jn),ut.render(Ue[Jn]/Si,gn[Jn])}else if(N.isInstancedMesh)ut.renderInstances(ct,en,N.count);else if(B.isInstancedBufferGeometry){let Ue=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,gn=Math.min(B.instanceCount,Ue);ut.renderInstances(ct,en,gn)}else ut.render(ct,en)};function Mt(S,U,B){S.transparent===!0&&S.side===di&&S.forceSinglePass===!1?(S.side=Nn,S.needsUpdate=!0,wo(S,U,B),S.side=ar,S.needsUpdate=!0,wo(S,U,B),S.side=di):wo(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),d=lt.get(B),d.init(U),M.push(d),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){let _e=ee[ce];Mt(_e,B,N),z.add(_e)}else Mt(ee,B,N),z.add(ee)}),M.pop(),d=null,z},this.compileAsync=function(S,U,B=null){let z=this.compile(S,U,B);return new Promise(N=>{function ee(){if(z.forEach(function(ce){Pe.get(ce).currentProgram.isReady()&&z.delete(ce)}),z.size===0){N(S);return}setTimeout(ee,10)}it.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let bi=null;function Qi(S){bi&&bi(S)}function ju(){Qr.stop()}function Qu(){Qr.start()}let Qr=new Jd;Qr.setAnimationLoop(Qi),typeof self<"u"&&Qr.setContext(self),this.setAnimationLoop=function(S){bi=S,X.setAnimationLoop(S),S===null?Qr.stop():Qr.start()},X.addEventListener("sessionstart",ju),X.addEventListener("sessionend",Qu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,U,E),d=lt.get(S,M.length),d.init(U),M.push(d),Be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Be),Se=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,Se),m=ve.get(S,w.length),m.init(),w.push(m),X.enabled===!0&&X.isPresenting===!0){let ee=b.xr.getDepthSensingMesh();ee!==null&&th(ee,U,-1/0,b.sortObjects)}th(S,U,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(re,me),ot=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ot&&Fe.addToRenderList(m,S),this.info.render.frame++,ie===!0&&ne.beginShadows();let B=d.state.shadowsArray;ye.render(B,S,U),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(d.setupLights(),U.isArrayCamera){let ee=U.cameras;if(N.length>0)for(let ce=0,_e=ee.length;ce<_e;ce++){let be=ee[ce];tf(z,N,S,be)}ot&&Fe.render(S);for(let ce=0,_e=ee.length;ce<_e;ce++){let be=ee[ce];ef(m,S,be,be.viewport)}}else N.length>0&&tf(z,N,S,U),ot&&Fe.render(S),ef(m,S,U);E!==null&&R===0&&(A.updateMultisampleRenderTarget(E),A.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(b,S,U),It.resetDefaultState(),T=-1,y=null,M.pop(),M.length>0?(d=M[M.length-1],ie===!0&&ne.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function th(S,U,B,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){z&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Be);let ce=Y.update(S),_e=S.material;_e.visible&&m.push(S,ce,_e,B,je.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){let ce=Y.update(S),_e=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),je.copy(ce.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(Be)),Array.isArray(_e)){let be=ce.groups;for(let He=0,Xe=be.length;He<Xe;He++){let De=be[He],ct=_e[De.materialIndex];ct&&ct.visible&&m.push(S,ce,ct,B,je.z,De)}}else _e.visible&&m.push(S,ce,_e,B,je.z,null)}}let ee=S.children;for(let ce=0,_e=ee.length;ce<_e;ce++)th(ee[ce],U,B,z)}function ef(S,U,B,z){let N=S.opaque,ee=S.transmissive,ce=S.transparent;d.setupLightsView(B),ie===!0&&ne.setGlobalState(b.clippingPlanes,B),z&&Le.viewport(I.copy(z)),N.length>0&&To(N,U,B),ee.length>0&&To(ee,U,B),ce.length>0&&To(ce,U,B),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function tf(S,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new Qn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?aa:qi,minFilter:Br,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ee=d.state.transmissionRenderTarget[z.id],ce=z.viewport||I;ee.setSize(ce.z*b.transmissionResolutionScale,ce.w*b.transmissionResolutionScale);let _e=b.getRenderTarget();b.setRenderTarget(ee),b.getClearColor(G),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),ot&&Fe.render(B);let be=b.toneMapping;b.toneMapping=ur;let He=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),ie===!0&&ne.setGlobalState(b.clippingPlanes,z),To(S,B,z),A.updateMultisampleRenderTarget(ee),A.updateRenderTargetMipmap(ee),it.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let De=0,ct=U.length;De<ct;De++){let mt=U[De],en=mt.object,Zt=mt.geometry,ut=mt.material,Ue=mt.group;if(ut.side===di&&en.layers.test(z.layers)){let gn=ut.side;ut.side=Nn,ut.needsUpdate=!0,nf(en,B,z,Zt,ut,Ue),ut.side=gn,ut.needsUpdate=!0,Xe=!0}}Xe===!0&&(A.updateMultisampleRenderTarget(ee),A.updateRenderTargetMipmap(ee))}b.setRenderTarget(_e),b.setClearColor(G,Z),He!==void 0&&(z.viewport=He),b.toneMapping=be}function To(S,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ee=S.length;N<ee;N++){let ce=S[N],_e=ce.object,be=ce.geometry,He=z===null?ce.material:z,Xe=ce.group;_e.layers.test(B.layers)&&nf(_e,U,B,be,He,Xe)}}function nf(S,U,B,z,N,ee){S.onBeforeRender(b,U,B,z,N,ee),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(b,U,B,z,S,ee),N.transparent===!0&&N.side===di&&N.forceSinglePass===!1?(N.side=Nn,N.needsUpdate=!0,b.renderBufferDirect(B,U,z,N,S,ee),N.side=ar,N.needsUpdate=!0,b.renderBufferDirect(B,U,z,N,S,ee),N.side=di):b.renderBufferDirect(B,U,z,N,S,ee),S.onAfterRender(b,U,B,z,N,ee)}function wo(S,U,B){U.isScene!==!0&&(U=Ht);let z=Pe.get(S),N=d.state.lights,ee=d.state.shadowsArray,ce=N.state.version,_e=Re.getParameters(S,N.state,ee,U,B),be=Re.getProgramCacheKey(_e),He=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?O:v).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",Ze),He=new Map,z.programs=He);let Xe=He.get(be);if(Xe!==void 0){if(z.currentProgram===Xe&&z.lightsStateVersion===ce)return sf(S,_e),Xe}else _e.uniforms=Re.getUniforms(S),S.onBeforeCompile(_e,b),Xe=Re.acquireProgram(_e,be),He.set(be,Xe),z.uniforms=_e.uniforms;let De=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(De.clippingPlanes=ne.uniform),sf(S,_e),z.needsLights=lm(S),z.lightsStateVersion=ce,z.needsLights&&(De.ambientLightColor.value=N.state.ambient,De.lightProbe.value=N.state.probe,De.directionalLights.value=N.state.directional,De.directionalLightShadows.value=N.state.directionalShadow,De.spotLights.value=N.state.spot,De.spotLightShadows.value=N.state.spotShadow,De.rectAreaLights.value=N.state.rectArea,De.ltc_1.value=N.state.rectAreaLTC1,De.ltc_2.value=N.state.rectAreaLTC2,De.pointLights.value=N.state.point,De.pointLightShadows.value=N.state.pointShadow,De.hemisphereLights.value=N.state.hemi,De.directionalShadowMap.value=N.state.directionalShadowMap,De.directionalShadowMatrix.value=N.state.directionalShadowMatrix,De.spotShadowMap.value=N.state.spotShadowMap,De.spotLightMatrix.value=N.state.spotLightMatrix,De.spotLightMap.value=N.state.spotLightMap,De.pointShadowMap.value=N.state.pointShadowMap,De.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Xe,z.uniformsList=null,Xe}function rf(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=ca.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function sf(S,U){let B=Pe.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function am(S,U,B,z,N){U.isScene!==!0&&(U=Ht),A.resetTextureUnits();let ee=U.fog,ce=z.isMeshStandardMaterial?U.environment:null,_e=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:hs,be=(z.isMeshStandardMaterial?O:v).get(z.envMap||ce),He=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Xe=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),De=!!B.morphAttributes.position,ct=!!B.morphAttributes.normal,mt=!!B.morphAttributes.color,en=ur;z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(en=b.toneMapping);let Zt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ut=Zt!==void 0?Zt.length:0,Ue=Pe.get(z),gn=d.state.lights;if(ie===!0&&(Se===!0||S!==y)){let Dn=S===y&&z.id===T;ne.setState(z,S,Dn)}let gt=!1;z.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==gn.state.version||Ue.outputColorSpace!==_e||N.isBatchedMesh&&Ue.batching===!1||!N.isBatchedMesh&&Ue.batching===!0||N.isBatchedMesh&&Ue.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ue.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ue.instancing===!1||!N.isInstancedMesh&&Ue.instancing===!0||N.isSkinnedMesh&&Ue.skinning===!1||!N.isSkinnedMesh&&Ue.skinning===!0||N.isInstancedMesh&&Ue.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ue.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ue.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ue.instancingMorph===!1&&N.morphTexture!==null||Ue.envMap!==be||z.fog===!0&&Ue.fog!==ee||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==He||Ue.vertexTangents!==Xe||Ue.morphTargets!==De||Ue.morphNormals!==ct||Ue.morphColors!==mt||Ue.toneMapping!==en||Ue.morphTargetsCount!==ut)&&(gt=!0):(gt=!0,Ue.__version=z.version);let Si=Ue.currentProgram;gt===!0&&(Si=wo(z,U,N));let Hs=!1,Jn=!1,ba=!1,Bt=Si.getUniforms(),oi=Ue.uniforms;if(Le.useProgram(Si.program)&&(Hs=!0,Jn=!0,ba=!0),z.id!==T&&(T=z.id,Jn=!0),Hs||y!==S){Le.buffers.depth.getReversed()?(oe.copy(S.projectionMatrix),_d(oe),vd(oe),Bt.setValue(P,"projectionMatrix",oe)):Bt.setValue(P,"projectionMatrix",S.projectionMatrix),Bt.setValue(P,"viewMatrix",S.matrixWorldInverse);let Vn=Bt.map.cameraPosition;Vn!==void 0&&Vn.setValue(P,We.setFromMatrixPosition(S.matrixWorld)),rt.logarithmicDepthBuffer&&Bt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Bt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Jn=!0,ba=!0)}if(N.isSkinnedMesh){Bt.setOptional(P,N,"bindMatrix"),Bt.setOptional(P,N,"bindMatrixInverse");let Dn=N.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Bt.setValue(P,"boneTexture",Dn.boneTexture,A))}N.isBatchedMesh&&(Bt.setOptional(P,N,"batchingTexture"),Bt.setValue(P,"batchingTexture",N._matricesTexture,A),Bt.setOptional(P,N,"batchingIdTexture"),Bt.setValue(P,"batchingIdTexture",N._indirectTexture,A),Bt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&Bt.setValue(P,"batchingColorTexture",N._colorsTexture,A));let li=B.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&Ve.update(N,B,Si),(Jn||Ue.receiveShadow!==N.receiveShadow)&&(Ue.receiveShadow=N.receiveShadow,Bt.setValue(P,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(oi.envMap.value=be,oi.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(oi.envMapIntensity.value=U.environmentIntensity),Jn&&(Bt.setValue(P,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&om(oi,ba),ee&&z.fog===!0&&ue.refreshFogUniforms(oi,ee),ue.refreshMaterialUniforms(oi,z,H,Q,d.state.transmissionRenderTarget[S.id]),ca.upload(P,rf(Ue),oi,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ca.upload(P,rf(Ue),oi,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Bt.setValue(P,"center",N.center),Bt.setValue(P,"modelViewMatrix",N.modelViewMatrix),Bt.setValue(P,"normalMatrix",N.normalMatrix),Bt.setValue(P,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Dn=z.uniformsGroups;for(let Vn=0,nh=Dn.length;Vn<nh;Vn++){let es=Dn[Vn];D.update(es,Si),D.bind(es,Si)}}return Si}function om(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function lm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,U,B){Pe.get(S.texture).__webglTexture=U,Pe.get(S.depthTexture).__webglTexture=B;let z=Pe.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let B=Pe.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let cm=P.createFramebuffer();this.setRenderTarget=function(S,U=0,B=0){E=S,C=U,R=B;let z=!0,N=null,ee=!1,ce=!1;if(S){let be=Pe.get(S);if(be.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(P.FRAMEBUFFER,null),z=!1;else if(be.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(be.__hasExternalTextures)A.rebindTextures(S,Pe.get(S.texture).__webglTexture,Pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let De=S.depthTexture;if(be.__boundDepthTexture!==De){if(De!==null&&Pe.has(De)&&(S.width!==De.image.width||S.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ce=!0);let Xe=Pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xe[U])?N=Xe[U][B]:N=Xe[U],ee=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?N=Pe.get(S).__webglMultisampledFramebuffer:Array.isArray(Xe)?N=Xe[B]:N=Xe,I.copy(S.viewport),V.copy(S.scissor),F=S.scissorTest}else I.copy(Ae).multiplyScalar(H).floor(),V.copy(Ge).multiplyScalar(H).floor(),F=yt;if(B!==0&&(N=cm),Le.bindFramebuffer(P.FRAMEBUFFER,N)&&z&&Le.drawBuffers(S,N),Le.viewport(I),Le.scissor(V),Le.setScissorTest(F),ee){let be=Pe.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,B)}else if(ce){let be=Pe.get(S.texture),He=U;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,be.__webglTexture,B,He)}else if(S!==null&&B!==0){let be=Pe.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,be.__webglTexture,B)}T=-1},this.readRenderTargetPixels=function(S,U,B,z,N,ee,ce){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e){Le.bindFramebuffer(P.FRAMEBUFFER,_e);try{let be=S.texture,He=be.format,Xe=be.type;if(!rt.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N&&P.readPixels(U,B,z,N,Je.convert(He),Je.convert(Xe),ee)}finally{let be=E!==null?Pe.get(E).__webglFramebuffer:null;Le.bindFramebuffer(P.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(S,U,B,z,N,ee,ce){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e){let be=S.texture,He=be.format,Xe=be.type;if(!rt.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N){Le.bindFramebuffer(P.FRAMEBUFFER,_e);let De=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.bufferData(P.PIXEL_PACK_BUFFER,ee.byteLength,P.STREAM_READ),P.readPixels(U,B,z,N,Je.convert(He),Je.convert(Xe),0);let ct=E!==null?Pe.get(E).__webglFramebuffer:null;Le.bindFramebuffer(P.FRAMEBUFFER,ct);let mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await xd(P,mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ee),P.deleteBuffer(De),P.deleteSync(mt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,B=0){S.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let z=Math.pow(2,-B),N=Math.floor(S.image.width*z),ee=Math.floor(S.image.height*z),ce=U!==null?U.x:0,_e=U!==null?U.y:0;A.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,ce,_e,N,ee),Le.unbindTexture()};let hm=P.createFramebuffer(),um=P.createFramebuffer();this.copyTextureToTexture=function(S,U,B=null,z=null,N=0,ee=null){S.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],U=arguments[2],ee=arguments[3]||0,B=null),ee===null&&(N!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let ce,_e,be,He,Xe,De,ct,mt,en,Zt=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(B!==null)ce=B.max.x-B.min.x,_e=B.max.y-B.min.y,be=B.isBox3?B.max.z-B.min.z:1,He=B.min.x,Xe=B.min.y,De=B.isBox3?B.min.z:0;else{let li=Math.pow(2,-N);ce=Math.floor(Zt.width*li),_e=Math.floor(Zt.height*li),S.isDataArrayTexture?be=Zt.depth:S.isData3DTexture?be=Math.floor(Zt.depth*li):be=1,He=0,Xe=0,De=0}z!==null?(ct=z.x,mt=z.y,en=z.z):(ct=0,mt=0,en=0);let ut=Je.convert(U.format),Ue=Je.convert(U.type),gn;U.isData3DTexture?(A.setTexture3D(U,0),gn=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),gn=P.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),gn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let gt=P.getParameter(P.UNPACK_ROW_LENGTH),Si=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Hs=P.getParameter(P.UNPACK_SKIP_PIXELS),Jn=P.getParameter(P.UNPACK_SKIP_ROWS),ba=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Zt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Zt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,He),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,De);let Bt=S.isDataArrayTexture||S.isData3DTexture,oi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let li=Pe.get(S),Dn=Pe.get(U),Vn=Pe.get(li.__renderTarget),nh=Pe.get(Dn.__renderTarget);Le.bindFramebuffer(P.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Le.bindFramebuffer(P.DRAW_FRAMEBUFFER,nh.__webglFramebuffer);for(let es=0;es<be;es++)Bt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(S).__webglTexture,N,De+es),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,ee,en+es)),P.blitFramebuffer(He,Xe,ce,_e,ct,mt,ce,_e,P.DEPTH_BUFFER_BIT,P.NEAREST);Le.bindFramebuffer(P.READ_FRAMEBUFFER,null),Le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||Pe.has(S)){let li=Pe.get(S),Dn=Pe.get(U);Le.bindFramebuffer(P.READ_FRAMEBUFFER,hm),Le.bindFramebuffer(P.DRAW_FRAMEBUFFER,um);for(let Vn=0;Vn<be;Vn++)Bt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,li.__webglTexture,N,De+Vn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,li.__webglTexture,N),oi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dn.__webglTexture,ee,en+Vn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dn.__webglTexture,ee),N!==0?P.blitFramebuffer(He,Xe,ce,_e,ct,mt,ce,_e,P.COLOR_BUFFER_BIT,P.NEAREST):oi?P.copyTexSubImage3D(gn,ee,ct,mt,en+Vn,He,Xe,ce,_e):P.copyTexSubImage2D(gn,ee,ct,mt,He,Xe,ce,_e);Le.bindFramebuffer(P.READ_FRAMEBUFFER,null),Le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else oi?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(gn,ee,ct,mt,en,ce,_e,be,ut,Ue,Zt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(gn,ee,ct,mt,en,ce,_e,be,ut,Zt.data):P.texSubImage3D(gn,ee,ct,mt,en,ce,_e,be,ut,Ue,Zt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ee,ct,mt,ce,_e,ut,Ue,Zt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ee,ct,mt,Zt.width,Zt.height,ut,Zt.data):P.texSubImage2D(P.TEXTURE_2D,ee,ct,mt,ce,_e,ut,Ue,Zt);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Si),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Hs),P.pixelStorei(P.UNPACK_SKIP_ROWS,Jn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ba),ee===0&&U.generateMipmaps&&P.generateMipmap(gn),Le.unbindTexture()},this.copyTextureToTexture3D=function(S,U,B=null,z=null,N=0){return S.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,B,z,N)},this.initRenderTarget=function(S){Pe.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Le.unbindTexture()},this.resetState=function(){C=0,R=0,E=null,Le.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var at=Math.PI,we=at/2,Mi=at*2,{sin:Ce,cos:Ne,hypot:$t,sqrt:Ds,min:Oe,max:qe,round:et,floor:Ut,ceil:xr,atan2:Jr,abs:on,pow:WM}=Math,nn=(...n)=>new k(...n),Wt=(n,e,t)=>Oe(t,qe(e,n)),Vt=(n,e,t)=>n+(e-n)*t,bp=n=>n*n*(3-2*n),J=n=>document.getElementById(n),Us=n=>[...document.querySelectorAll(n)],Ji=1999;function Ke(){return Ji=Math.imul(Ji,1664525)+1013904223>>>0,Ji/4294967296}function Ft(n){return n[~~(Ke()*n.length)]}function pt(n,e){return n+(e-n)*Ke()}function Lu(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var Sp=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255];var gu=n=>"#"+n.toString(16).padStart(6,"0");function Nt(n,e){return(Oe(255,(n>>16)*e)<<16)+(Oe(255,(n>>8&255)*e)<<8)+Ut(Oe(255,(n&255)*e))}var gi=J("gl"),Tp=J("sky"),Ni=new Va,Fn=new Or(-1,1,1,-1,1,3401),dn=()=>innerWidth<705,$i=matchMedia("(pointer:coarse)").matches,N2=matchMedia("(prefers-reduced-motion)").matches,qn,Mu;var Cs,Ns,wp,Du,Ep,Uu,Ap,Te=innerWidth,xe=innerHeight,yc,F2=0,pr=0,kt=!0,O2=0,vt=0,Ac=0,wt=2,Cc=!1,ua=N2,Ot=!1,At,ln,Qt;var Rs=[{name:"晨光",time:"08:30",sun:[-520,700,435],ambient:[.745,.784,.843],direct:[.355,.319,.262],sky:["#99d4df","#d9efdd","#fff1cc"],cloud:"#fffdf2",sky2:"#f9edcf"},{name:"正午",time:"12:00",sun:[-300,900,262],ambient:[.79,.814,.86],direct:[.303,.288,.243],sky:["#74c6ec","#b9e9f4","#eef8d9"],cloud:"#fffef7",sky2:"#dcf4f9"},{name:"黄昏",time:"17:40",sun:[630,386,438],ambient:[.685,.615,.722],direct:[.56,.389,.212],sky:["#959ccf","#f7bba9","#fce49b"],cloud:"#ffe4ca",sky2:"#f5ad80"},{name:"夜色",time:"20:00",sun:[-382,582,-468],ambient:[.223,.302,.447],direct:[.124,.148,.228],sky:["#0a2045","#173d66","#2d6a82"],cloud:"#a8b6dc",sky2:"#364571"}],Rc=["春","夏","秋","冬"],B2=["04.05","07.15","11.12","01.12"],Cp=()=>C_[tt],Et={tShadow:{value:null},tLand:{value:null},depthMatrix:{value:new Pt},texel:{value:1/3072},sunDir:{value:nn()},ambient:{value:nn()},sunColor:{value:nn()},night:{value:0},wet:{value:0},ice:{value:0},haze:{value:0},hazeCol:{value:nn()},time:{value:0},quarter:{value:2},pickID:{value:-1},activeID:{value:-1},preview:{value:0}};function z2(){try{let n=gi.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1,antialias:!1,powerPreference:"high-performance"});if(!n)throw Error("no WebGL2");qn=new dc({canvas:gi,context:n,alpha:!0,antialias:!1,premultipliedAlpha:!1}),qn.setClearColor(0,0),qn.setPixelRatio(1),qn.autoClear=!0;let e=Oe(qn.capabilities.maxTextureSize,$i?2048:4096);Mu=new Qn(e,e,{depthTexture:new Ur(e,e,Ci),minFilter:rn,magFilter:rn}),Et.texel.value=1/e,Ap=new Or(-800,800,800,-800,5,3500),Ep=new Pr({colorWrite:!1,side:di});let t=i=>new Xn({defines:i,uniforms:Et,vertexShader:k2,fragmentShader:V2});Du=t({}),Uu=t({LANDING:1}),wp=new Or(-1,1,1,-1,0,2),Ns=new xn(new cr(2,2),new Xn({uniforms:{buf:{value:null},depth:{value:null},invSize:{value:new ft},unit:{value:1},bloom:{value:0},ao:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:H2,depthTest:!1,depthWrite:!1})),Ns.frustumCulled=!1}catch{Ot=!0}}function bu(n=0){if(Ot)return;yc=n||Oe($i?1.55:1.65,qe(1,devicePixelRatio),($i?1450:2290)/qe(Te,xe));let e=et(Te*yc),t=et(xe*yc);qn.setSize(e,t,!1),Cs&&Cs.dispose(),Cs=new Qn(e,t,{depthTexture:new Ur(e,t,Ci),samples:Oe(qn.capabilities.maxSamples,$i?2:4),minFilter:rn,magFilter:rn});let i=Ns.material.uniforms;i.buf.value=Cs.texture,i.depth.value=Cs.depthTexture,i.invSize.value.set(1/e,1/t)}function Rp(n=!0){if(Ot)return;let e=Ui||Xu(),t=e.lights,i=e.v;if(Et.night.value=t,Et.wet.value=Cc?Di:0,Et.quarter.value=wt,Et.ice.value=Bp,Et.haze.value=tt===4?.39*Di:tt===2?.094*Di:tt===3?.085*Di:0,Et.hazeCol.value.set(...Sp(e.c[1])),Et.sunDir.value.copy(i),Et.ambient.value.copy(e.av),Et.sunColor.value.copy(e.dv),Ns.material.uniforms.bloom.value=t,!n&&Et.tShadow.value)return;let{cx:r,cz:s,radius:a}=At,o=Ap;o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.position.set(r,0,s).addScaledVector(i,1510),o.lookAt(r,0,s),o.updateProjectionMatrix(),o.updateMatrixWorld(),Et.depthMatrix.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),qn.setRenderTarget(Mu),Ni.overrideMaterial=Ep,o.layers.set(0),qn.render(Ni,o),Ni.overrideMaterial=null,qn.setRenderTarget(null),Et.tShadow.value=Mu.depthTexture,Ns.material.uniforms.bloom.value=t,kt=!0}function Ip(){if(Ot){mv();return}Et.time.value=pr,O_(),qn.setRenderTarget(Cs),qn.render(Ni,Fn);let n=Ns.material.uniforms;n.unit.value=(Fn.top-Fn.bottom)/Cs.height,n.ao.value=$i?.8:1,qn.setRenderTarget(null),qn.render(Ns,wp),O2++}var k2=`
attribute vec4 tone;
attribute vec2 code;
varying vec4 vc;
varying vec3 vn;
varying vec3 wp;
varying vec2 id;
varying vec2 st;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;
  n=normalize(mat3(instanceMatrix)*n);
  #endif
  vec4 q=modelMatrix*p;
  wp=q.xyz;vn=normalize(mat3(modelMatrix)*n);vc=tone;id=code;st=uv;
  gl_Position=projectionMatrix*viewMatrix*q;
}`,V2=`
varying vec4 vc;
varying vec3 vn;
varying vec3 wp;
varying vec2 id;
varying vec2 st;
uniform sampler2D tShadow;
uniform sampler2D tLand;
uniform mat4 depthMatrix;
uniform vec3 hazeCol;
uniform float texel,night,wet,ice,haze,time,quarter,activeID,pickID,preview;
uniform vec3 ambient,sunColor,sunDir;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float shade(vec3 p){
 vec3 t=(depthMatrix*vec4(p+vn*.22,1.)).xyz*.5+.5;
 if(t.x<.001||t.y<.001||t.x>.999||t.y>.999)return 1.;
 float z=t.z-.000067;
 vec2 co=t.xy/texel-.5;
 vec2 f=fract(co);vec2 uv=(floor(co)+.5)*texel;
 vec3 u=vec3(1.-f.x,1.,f.x);vec3 v=vec3(1.-f.y,1.,f.y);
 float l=0.;
 for(int i=0;i<3;i++){
   for(int j=0;j<3;j++)l+=step(z,textureLod(tShadow,uv+vec2(float(i-1),float(j-1))*texel,0.).r)*u[i]*v[j];
 }
 return l*.25;
}
vec3 foliage(float t){
 if(quarter<.5) {
  if(t<.18)return vec3(.235,.633,.416);
  if(t<.365)return vec3(.54,.794,.365);
  if(t<.56)return vec3(.39,.752,.473);
  if(t<.66)return vec3(.971,.926,.805);
  if(t<.87)return vec3(1.,.683,.754);
  return vec3(1.,.814,.819);
 }else if(quarter<1.5){
  if(t<.16)return vec3(.135,.509,.382);
  if(t<.38)return vec3(.326,.648,.29);
  if(t<.66)return vec3(.476,.735,.304);
  if(t<.85)return vec3(.256,.576,.342);
  return vec3(.606,.772,.36);
 }else if(quarter<2.5){
  if(t<.155)return vec3(.21,.55,.402);
  if(t<.33)return vec3(.423,.668,.299);
  if(t<.5)return vec3(.622,.744,.309);
  if(t<.608)return vec3(.867,.761,.232);
  if(t<.768)return vec3(1.,.691,.136);
  if(t<.878)return vec3(.964,.448,.155);
  if(t<.97)return vec3(.826,.289,.198);
  return vec3(.744,.245,.207);
 }else{
  if(t<.33)return vec3(.256,.537,.499);
  if(t<.50)return vec3(.452,.612,.514);
  if(t<.63)return vec3(.782,.497,.343);
  return vec3(.634,.72,.731);
 }
}
void main(){
 vec3 c=vc.xyz,n=normalize(vn);
 float k=vc.w,v=id.y;
 float l=max(0.,dot(sunDir,n));
 float sh=preview>.5?1.:shade(wp);
 float top=max(0.,n.y);
 float lumin=0.;
 float sn=0.;
 float water=0.;
 float win=0.;
 #ifdef LANDING
 if(k>19.5){
   vec4 val=texture2D(tLand,st);
   c=val.rgb;
   if(c.g>c.r*1.075&&c.g>c.b*1.1){
     if(quarter<.5)c*=vec3(.962,1.09,1.16);
     else if(quarter<1.5)c*=vec3(.801,.99,1.12);
     if(quarter>2.5)c*=vec3(1.014,.979,1.106);if(ice>0.)c=mix(c,vec3(.87,.94,.978)*min(1.,c.g*1.22),.91*ice);
   }else if(c.b>c.r*1.28&&c.b>c.g*.93&&c.g>c.r*1.28){
     water=1.;vec2 w=floor(wp.xz*vec2(.4,.68));
     float q=hash(vec2(floor((w.x+floor(w.y*.8))/4.),w.y));
     c+=vec3(.042,.056,.045)*(q-.44);
     if(q>.945)c+=vec3(.33,.23,.16)*(.5+.5*sin(time*1.57+q*381.+w.y));
     if(ice>0.)c=mix(c,vec3(.56,.792,.883),.44*ice);
   }else if(ice>0.)c=mix(c,vec3(.932,.948,.954)*c.g*1.16,.36*ice);
   if(wet>0.){
     float rem=hash(floor(wp.xz*vec2(.46,1.14)));
     c=mix(c,mix(c,c.bgr,.227)*(.80+rem*.135),wet);
     vec2 a=wp.xz*.276;
     float phase=fract(hash(floor(a))*162.+time*1.34);
     float r=length((fract(a)-.5)*vec2(.77,1.06));
     if(rem>.52&&abs(r-.37*phase)<.032)c+=vec3(.26,.34,.39)*(1.-phase)*wet;
   }
 }
 #endif
 if(k==1.||k==2.){
   if(k==1.)c=foliage(v)*c;
   if(ice>0.)sn=(top>.7?.96:.115)*ice;
 }else if(k==3.){
   win=step(.46,v);
   if(quarter>2.5)c*=vec3(1.11,1.16,1.17);
   c+=vec3(.058,.069,.074)*top;
 }else if(k==4.)lumin=1.;
 else if(k==5.||k==6.){
   if(ice>0.)sn=(k==5.?(.10+top*.89):top*.885)*ice;
 }else if(k==7.){water=1.;if(quarter>2.5)c*=vec3(1.3,1.09,1.07);}
 else if(k==8.){lumin=.18;}
 else if(k==10.){c=k==10.&&quarter>2.5?vec3(.82,.91,.955):c;}
 if(sn>0.)c=mix(c,vec3(.964,.989,1.),sn);
 float ns=dot(n,vec3(-.25,1.,.53));
 float grad=dot(n,vec3(.064,.108,.033));
 vec3 a=ambient*(.921+grad);
 float lum=(l*.85+top*.09+.075)*sh;
 vec3 sun=lum*sunColor;
 vec3 light=a+sun;
 if(quarter>2.5)light*=vec3(.977,1.,1.035);
 vec3 base=c*light+vec3(.008,.012,.021)*(1.-sh);
 base=mix(base,c*(light*.65+vec3(.39,.38,.36)),water*.71*(1.-night));
 if(k==3.&&night<.9)base+=vec3(.017,.046,.065)*(1.-night);
 if(night>0.){
   float e=night*(win+lumin);
   e*=1.+.44*(1.-smoothstep(.25,.85,night));
   vec3 bulb=mix(vec3(.984,.604,.197),vec3(1.,.943,.633),fract(v*6.7));
   base=mix(base,bulb,clamp(e,0.,1.));
   if(water>.1)base+=vec3(.016,.067,.071)*(.7+.36*sin(floor(wp.z)*2.+time));
 }
 if(id.x>.5&&preview<.5){
   if(abs(pickID-id.x)<.4)base=mix(base,vec3(1.,.88,.429),.18);
   else if(abs(activeID-id.x)<.4)base+=vec3(.027,.017,.004);
 }
 if(haze>.01)base=mix(base,hazeCol,haze*(.64+smoothstep(.3,.6,gl_FragCoord.z)*.64));
 gl_FragColor=vec4(base,1.);
}`,H2=`
varying vec2 v;
uniform sampler2D buf,depth;
uniform vec2 invSize;
uniform float unit,bloom,ao;
float occ(vec2 uv,float z,float r){
 float d=(z-textureLod(depth,uv,0.).x)*3400.;
 return clamp((d-.08)/(r*.94+.036),-1.,1.)*(1.-smoothstep(1.65*r+1.,5.*r+5.,abs(d)));
}
void main(){
 vec4 c=texture2D(buf,v);vec3 a=c.rgb;
 if(c.a<.001){
  float da=texture2D(buf,v+vec2(0.,invSize.y*6.)).a;
  if(da>.12)gl_FragColor=vec4(.076,.216,.259,.18*da);
  else gl_FragColor=vec4(0.);
  return;
 }
 if(c.a<.99)a/=c.a;
 float z=texture2D(depth,v).x;
 float o=0.;
 float r=clamp(2.83/unit,2.8,10.);
 vec2 rot=vec2(1.,0.);
 for(int i=0;i<8;i++){
   float f=(float(i)+1.)/8.;
   float l=1.+r*f;
   vec2 q=invSize*rot*l;
   float x=occ(v+q,z,unit*l)+occ(v-q,z,unit*l);
   o+=max(0.,x)*(1.17-.39*f);
   rot=mat2(.383,.924,-.924,.383)*rot;
 }
 a*=1.-min(.34,o*.040*ao);
 if(bloom>.05){
   vec3 b=vec3(0.);
   for(int i=0;i<12;i++){
     vec2 p=v+invSize*rot*(1.+float(i)*.604);
     vec3 col=textureLod(buf,p,0.).rgb;
     b+=smoothstep(.54,.9,col.r)*col;
     rot=mat2(.3827,.9239,-.9239,.3827)*rot;
   }
   a+=b*.046*bloom;
 }
 gl_FragColor=vec4(a,c.a);
}`,da=0,pa=0,En=0,Ki=0,kr=1,Vr=0;var xi=0,Li=[],Ii,Hr=new Pt,Ic,ke,zc=[],_r=[],Nu=[],kc=[],Fu=[],Ou=[],Pp=[],Vc=[],Bu=[],xo=[],G2=[],W2=[],Hc=[],Lp=0;var Xt=16772557,qt=16774361,In=16579308;var zu=4215651,si=4937058,Dp=12997437,Fs=12477517,mc=14122841;var Os=8865838,ku=16758315,Ln=4547962;var $r=(n,e)=>[da+kr*n+Vr*e,pa-Vr*n+kr*e];function ze(n,e,t,i,r=0){let s=da,a=pa,o=En,l=Ki,c=kr,h=Vr;[da,pa]=$r(n,e),En+=t,Ki+=r,kr=Ne(En),Vr=Ce(En),i(),da=s,pa=a,En=o,Ki=l,kr=c,Vr=h}function _(n,e,t,i,r,s,a,o=0,l=0,c=0){if(Oe(i,r,s)<=1e-5)return;let h=da+kr*n+Vr*e,f=pa-Vr*n+kr*e;if(Li.push(h,f,Ki+t+s/2,i,r,s,a,o,l,En+c,xi),xi>0&&ln[xi-1]){let u=ln[xi-1];u.peak=qe(u.peak,Ki+t+s),u.boxes||(u.boxes=[]),u.boxes.push([h,f,Ki+t,i*.5,r*.5,s,Ne(En+c),Ce(En+c)])}}function Su(n,e=Du){let t=n.length/11;if(!t)return;let i=new Lr,r=new Float32Array(t*4),s=new Float32Array(t*2),a=new fs(i,e,t);for(let o=0,l=0;o<t;o++,l+=11){let c=n[l+9],h=Ne(c),f=Ce(c),u=n[l+3],p=n[l+4],g=n[l+6];Hr.set(u*h,0,p*f,n[l],0,n[l+5],0,n[l+2],-u*f,0,p*h,n[l+1],0,0,0,1),a.setMatrixAt(o,Hr),r[o*4]=(g>>16)/255,r[o*4+1]=(g>>8&255)/255,r[o*4+2]=(g&255)/255,r[o*4+3]=n[l+7],s[o*2]=n[l+10],s[o*2+1]=n[l+8]}return i.setAttribute("tone",new Dr(r,4)),i.setAttribute("code",new Dr(s,2)),a.frustumCulled=!1,a}function X2(n,e,t,i,r,s,a,o,l=0,c=0){_((n+t)/2,(e+i)/2,r,$t(t-n,i-e)+c,s,a,o,l,0,Jr(e-i,t-n))}function Pc(n,e,t,i,r=32,s=0,a=Mi){let o=[];for(let l=0;l<=r;l++){let c=Vt(s,a,l/r);o.push([n+Ce(c)*t,e+Ne(c)*i])}return o}function mi(n,e,t,i,r,s,a,o=0,l=32,c=0,h=Mi){for(let f=0;f<l;f++){let u=c+(h-c)*(f+.5)/l;_(n+Ce(u)*i,e+Ne(u)*i,t,on(Math.tan((h-c)*.5/l))*2*(i+r*.52)+.02,r,s,a,o,0,u)}}function Zi(n,e,t,i,r,s,a=0,o=16){for(let l=0;l<o;l++){let c=(2*l+1)/o-1;_(n,e+c*i,t,Ds(1-c*c)*i*2,2*i/o+.001,r,s,a)}}function ep(n,e,t,i=0){let r=Ii.p.length/3,[s,a,o]=Sp(t);for(let[l,c,h]of n)Ii.p.push(l,c,h),Ii.n.push(...e),Ii.c.push(s,a,o,i),Ii.code.push(xi,0),Ii.uv.push((l-At.cx)/At.texSize+.5,.5-(h-At.cz)/At.texSize);if(n.length===4&&e[1]===0)Ii.i.push(r,r+1,r+2,r,r+2,r+3);else{let l=n.map(([h,f,u])=>new ft(h,u)),c=qa.triangulateShape(l,[]);for(let h of c)Ii.i.push(r+h[0],r+h[2],r+h[1])}}function Gc(n,e=0){At.border=n,n.reduce((t,[i,r],s)=>{let a=n[(s+1)%n.length];return t+i*a[1]-r*a[0]},0)<0&&(n=[...n].reverse()),ep(n.map(([t,i])=>[t,e,i]),[0,1,0],16777215,20);for(let t=0;t<n.length;t++){let[i,r]=n[t],[s,a]=n[(t+1)%n.length],o=$t(i-s,r-a),l=[(a-r)/o,0,(i-s)/o];for(let[c,h,f]of[[0,1.45,10930286],[1.45,3,15385489],[3,7.8,12088656],[7.8,10,8999733],[10,12.6,7554103]])ep([[i,e-c,r],[s,e-c,a],[s,e-h,a],[i,e-h,r]],l,f,c===0?10:0)}}function q2(){let n=new Wi,e=Ii;for(let[r,s,a]of[["position",e.p,3],["normal",e.n,3],["tone",e.c,4],["code",e.code,2],["uv",e.uv,2]])n.setAttribute(r,new hi(s,a));n.setIndex(e.i);let t=new xn(n,Uu);Ni.add(t);let i=new ra(Ic);i.anisotropy=4,Et.tLand.value=i,At.texture=i}function Wc(n,e){vt=n,Ji=7892432+(vt+1)*593,xi=0,Li=[],da=pa=En=Ki=Vr=0,kr=1,At={...e},ln=[],Qt={},Ii={p:[],n:[],c:[],i:[],uv:[],code:[]},_r=[],zc=[],Nu=[],kc=[],Fu=[],Pp=[],Ou=[],Vc=[],G2=[],Bu=[],xo=[],W2=[],Hc=[],Lp=0;let t=$i?2048:3072;Ic=Lu(t),ke=Ic.getContext("2d",{alpha:!1});let{cx:i,cz:r,texSize:s}=At,a=t/s;ke.setTransform(a,0,0,a,t/2-i*a,t/2-r*a),xt(i,r,s,s,"#a9ca6d");for(let o=0;o<16e3;o++){let l=i+Ut(pt(-s/8,s/8))*4,c=r+Ut(pt(-s/8,s/8))*4,h=Ft([4,8,12,16,20]);xt(l,c,h,Ft([4,8,12]),Ft(["#b5d469","#a6c968","#9ec16b","#b4d775","#a0c468","#a5cc70","#b1cb69","#aac766"])+"99")}for(let o=0;o<17500;o++)xt(i+pt(-.5,.5)*s,r+pt(-.5,.5)*s,pt(.8,3.3),pt(.6,1.4),Ft(["#dae68270","#73b67460","#fff1a969"]))}function xt(n,e,t,i,r,s=0,a=0){ke.save(),ke.fillStyle=r,ke.translate(n,e),ke.rotate(-s),a?(ke.beginPath(),ke.roundRect(-t/2,-i/2,t,i,a),ke.fill()):ke.fillRect(-t/2,-i/2,t,i),ke.restore()}function vn(n,e,t,i=null,r=!1){ke.beginPath(),ke.lineJoin="round",ke.lineCap=r?"butt":"round";for(let[s,a]of n)ke.lineTo(s,a);i&&ke.setLineDash(i),ke.strokeStyle=t,ke.lineWidth=e,ke.stroke(),i&&ke.setLineDash([])}function Y2(n,e,t,i,r="#e4d1a6",s=0,a=0){xt(n,e,t+.85,i+.85,"#c4ad8c",s,a),xt(n,e,t,i,r,s,a)}function St(n,e,t,i,r=0){Y2(n,e,t,i,"#e8d5b4",r,1.2),ke.save(),ke.translate(n,e),ke.rotate(-r);for(let s=0;s<t*i/30;s++)xt(pt(1.6-t/2,t/2-1.6),pt(1-i/2,i/2-1),3.2,1.9,Ft(["#b8a89436","#fff5cb6c"]));ke.restore()}function yn(n,e,t,i,r=0,s=1.15){let[a,o]=$r(n,e);zc.push([a,o,t,i,En+r,s]),kc.push([a,o,t/2,i/2,Ne(En+r),Ce(En+r)])}function Bs(n,e,t,i,r=0,s=1.15){let[a,o]=$r(n,e);zc.push([a,o,t,i,r+En,s])}function Z2(){ke.save();for(let[n,e,t,i,r,s]of zc){let a=Oe(t,i),o=Wt(a/5,.72,4);for(let l=3;l>0;l--){let c=o*l*.72;xt(n+c*.19,e-c*.13,t+c,i+c,"rgba(55,46,48,"+.108*s*(1.52-l*.23)+")",r,Oe(a/2,c))}}ke.restore()}function On(n,e,t=!1){vn(n,e+5.3,"#8fab6c"),vn(n,e+3.4,"#c1ad8c"),vn(n,e+1.72,"#827860"),vn(n,e,"#369da5"),vn(n,e-1.5,"#8ddacc"),vn(n,e-2.25,"#5fbec1"),vn(n,e-4.5,t?"#48aeb5":"#3aa5b6");for(let i=1;i<n.length;i++){let[r,s]=n[i-1],[a,o]=n[i];Nu.push([r,s,a,o,e/2])}}function Gr(n,e,t,i,r=Oe(t,i)/2){for(let[s,a]of[[5,"#8ab574"],[3,"#d6c09c"],[1.9,"#887e70"],[0,"#42969f"],[-1.5,"#97ded2"],[-2.8,"#5bbcc4"],[-6,"#42aab8"]])xt(n,e,t+s,i+s,a,0,qe(.5,r+s/2));yn(n,e,t,i,0,0),Pp.push([n,e,t,i])}function zt(n,e=6,t=0,i={}){_r.push({ps:n,w:e,type:t,...i})}var he=(n,e,t,i,r=0)=>zt([[e,n],[t,n]],i,r),Ee=(n,e,t,i,r=0)=>zt([[n,e],[n,t]],i,r);function Xc(){for(let n of[-1,0,1,2]){let e=_r.filter(t=>t.type===n&&!t.deck);for(let[t,i]of n<=0?[[1.25,"#988a736b"],[.62,"#fff3d1"],[0,n==-1?"#e3d1af":"#e2c996"]]:[[3.2,"#897d69"],[2.57,"#e9d7b3"],[.55,"#999279"],[0,n===1?"#9e978d":"#878886"]])for(let r of e)vn(r.ps,r.w+t,i)}for(let n of _r)if(!n.deck&&n.type>=1&&(n.w>=9&&vn(n.ps,.62,n.type===2?"#f9d376":"#f4f0d5",[5.7,5],!0),n.type===2))for(let e=1;e<n.ps.length;e++){let[t,i]=n.ps[e-1],[r,s]=n.ps[e],a=$t(t-r,i-s);for(let o of[-1,1]){let l=(s-i)/a*n.w*.427*o,c=(t-r)/a*n.w*.427*o;vn([[t+l,i+c],[r+l,s+c]],.42,"#ede6d4",null,!0)}}}function _a(n,e,t=12,i=0,r=9){ke.save(),ke.translate(n,e),ke.rotate(-i);for(let s=0;s<r;s++)xt(0,t*(s-(r-1)/2)/r,5.2,t*.53/r,"#fef4dc");ke.restore()}function vr(n,e,t,i,r,s,a,o={}){let l={id:n,name:e,x:t,z:i,h:r,cat:s,desc:a,rank:3,elev:.54,angle:.36,size:133,short:e,zone:At.area||"",num:ln.length+1,peak:0,...o};return ln.push(l),Qt[n]=l,l}function se(n,e){let t=xi;xi=Qt[n].num,e(),xi=t}function mr(n,e,t,i,r,s,a=0,o=0){Hc.push({id:n,x:e,z:t,w:i,d:r,h:s,y:a,a:o})}function Ct(n,e,t,i,r){se(n,()=>ze(e,t,i,r))}function tp(n,e,t,i,r,s){let a=Wt(((n-t)*(r-t)+(e-i)*(s-i))/((r-t)**2+(s-i)**2||1),0,1);return $t(n-t-a*(r-t),e-i-a*(s-i))}function Vu(n,e,t,i,r=0){kc.push([n,e,t*.5,i*.5,Ne(r),Ce(r)])}function J2(n){if(At&&(At.texture&&At.texture.dispose(),Ni.traverse(e=>{e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose(),e.material&&e.material!==Du&&e.material!==Uu&&e.material.dispose()}),Ni.clear()),[c_,x_,b_,w_][n](),At.roads=_r,At.spots=ln,At.by=Qt,At.hot=Hc,typeof rp=="function"&&rp(),Z2(),!Ot){q2();let e=Su(Li);e&&Ni.add(e),At.mesh=e,typeof up=="function"&&up(),Rp()}Li=[],Ii=null,ke=Ic=null,kt=!0}var $2={buff:[15914670,11236172,7830658,5141891,16773326],rose:[15052419,12282184,9533297,4547703,16769973],white:[16051936,13017729,7438989,4812677,16774626],aqua:[13032407,6327956,5862020,3503237,15003368],brown:[12936777,9324341,7814717,3689816,16766368],ivory:[16773067,12155212,5857393,4354427,16775135],tile:[16380127,9868690,4608602,3954279,16709608],glass:[5348522,3629171,7703449,2119542,13821929],coral:[16044948,13400403,11883581,4548985,16771008],cream:[16769197,14915177,9999244,4750990,16777189],red:[12867138,11157039,7165265,3688532,16442571],green:[11454639,6658180,7112581,3565953,16775395]},te=[-1,1];function yr(n,e,t){for(let i=0;i<4;i++){let r=we*i;ze(Ce(r)*(i%2?n:e)/2,Ne(r)*(i%2?n:e)/2,r,()=>t(i%2?e:n,i))}}function Oi(n,e,t,i,r=0,s=5){ze(n,e,r,()=>{for(let a=0;a<s;a++)_(0,a*.81,0,t+s*.18,1,(s-a)*i/s,a%2?15258796:16772037,6);for(let a of te)_(a*t/2,1.2,0,.8,4.52,i+.3,14204560,6)})}function Wr(n,e,t,i,r,s=1,a=0,o=.88){let l=a||qe(3,xr(i/1.23)),c=i/l;_(0,0,t-.74,n-.22,e-.22,.83,Nt(r,.64),5);for(let u=0;u<l;u++){let p=u/l,g=(n>e?e-1.12:n-1.12)*p,x=n>=e?g*s:g,m=n>=e?g:g*s;_(0,0,t+u*c,n-x,e-m,c+.02,Nt(r,1+p*.115+(u===0?.083:u%2*.018)),5)}let h=n>=e?n-(e-1)*s:1.12,f=n>=e?1.12:e-(n-1)*s;_(0,0,t+i,h+1,f+1,.76,Nt(r,1.21),5)}function Hu(n,e,t,i,r=0){_(0,0,t,n+.96,e+.96,.92,Nt(i,1.18),5),_(0,0,t+.9,n-.65,e-.65,.18,Nt(i,.93),5);for(let c of te)_(c*(n*.5-.09),0,t+.93,.57,e+.27,.62,Nt(i,1.35),5),_(0,c*(e*.5-.1),t+.93,n+.27,.58,.62,Nt(i,1.36),5);if(n<13||e<10||r===-1)return;let s=Oe(9,n*.27),a=Oe(6,e*.43),o=Ft(te)*n*.239,l=Ft(te)*e*.1;_(o,l,t+1,s,a,2.36,Nt(i,1.3),6),_(o,l,t+3.27,s+.56,a+.38,.5,Nt(i,1.65),5);for(let c=0;c<Oe(3,Ut(e*.22));c++)_(-o,-e*.28+c*3,t+1,Oe(n*.22,7),2.3,.67,11780797,6),_(-o,-e*.28+c*3,t+1.62,Oe(n*.21,6.5),1.63,.18,5664637,5);if(n>32&&e>14)for(let c=0;c<3;c++)_((c-1)*2.66,e*.27,t+1.1,2,2,1.7,13749441,6),_((c-1)*2.66,e*.27,t+2.78,1.1,1.1,.1,8949392)}function _o(n=7,e=4,t=Xt,i=Ln){_(0,.24,0,n,.62,e,i,3,.97);for(let r of[-.45,0,.45])_(r*n,.63,0,.34,.48,e,t);_(0,1.11,e,n+1.73,3.24,.63,t,6),_(0,1.11,e-.32,n+1.25,3.13,.34,Nt(t,.75));for(let r of te)_(r*n*.53,2.19,0,.44,.55,e,t);_(0,1.4,0,n+1,3,.54,t,6),_(0,2.9,0,n+1.3,1.65,.31,Nt(t,.84),6)}function pn(n,e,t=4,i="buff",r={}){let[s,a,o,l,c]=typeof i=="string"?$2[i]:i,h=r.F||3.72,f=h*t+.65,u=r.r||0,p=r.edge??2,g=r.band??!1,x=r.frieze||!1,m=r.G||4.34;return _(0,0,0,n+.72,e+.72,1.2,a,6),_(0,0,1,n,e,f-.99,s,6),r.high||yn(0,0,n,e),yr(n,e,(d,w)=>{let M=qe(1,et((d-1.31)/m)),b=(d-1.22)/M,L=d<9;for(let C=0;C<t;C++){let R=.65+C*h;if((g||r.horizontal)&&_(0,.08,R+.73,d-.82,.22,h*.65,l,3,Ke()*.4),!r.blank||w===0)if(!x||w%2===0)for(let E=0;E<M;E++){let T=b*(E-(M-1)/2),y=Ke(),I=Nt(l,pt(.94,1.19));_(T,.176,R+.83,b*(g?.86:r.tall?.51:.64),.24,h*(r.tall?.743:.58),I,3,y),r.detail&&!L&&_(T,.32,R+.55,b*.78,.45,.39,c,6)}else d>4&&_(0,.11,R+.57,d*.31,.32,h*.72,l,3,Ke());(r.horizontal||C%2===0&&p===1)&&_(0,.22,R+h-.18,d+.56,.75,.36,c,6)}if(p&&d>7)for(let C of te)_(C*(d/2-.59),.18,1,.95,.63,f-1,p===2?a:c,6);if(!r.door&&w===0&&d>=12&&_o(Oe(7,n*.32),h*.93,c,l),r.door===w+1&&_o(Oe(10,d*.36),h*1.06,c,l),r.pier&&d>10)for(let C=2;C<M;C+=2)_(-d*.5+C*b+.62,.22,.82,.68,.84,f-.75,c,6)}),_(0,0,f-.86,n+.75,e+.74,.56,c,6),u?Wr(n+2.08,e+2.08,f,u,r.roof||o,r.hip??.73):r.nocap||Hu(n,e,f,r.roof||o,r.bare?-1:0),f}function fe(n,e,t,i,r,s="buff",a=0,o={}){ze(n,e,a,()=>pn(t,i,r,s,o))}function co(n,e,t=14,i=11,r=0,s="tile",a=5592668,o=2){fe(n,e,t,i,o,s,r,{r:Oe(5,Oe(t,i)*.31),G:4.55,edge:0,hip:.6,roof:a,F:3.42})}function An(n,e,t,i,r,s="ivory",a=0,o={}){ze(n,e,a,()=>{let l=Oe(Oe(t,i)*.33,o.wing||12);for(let c of te){c===-1&&o.u||ze(0,c*(i-l)*.5,c<0?at:0,()=>pn(t,l,r,s,{...o,door:c<0?-1:1}));let h=o.u?i-l:i-l*2;ze(c*(t-l)*.5,o.u?-l*.5:0,c*we,()=>pn(h,l,o.low?r-1:r,s,{...o,door:-1,bare:h<14}))}if(!o.u){let[c,h]=$r(0,0);xt(c,h,t-l*1.92,i-l*1.92,"#dbc9a6",En),xt(c,h,t-l*2.5,i-l*2.5,"#94bd69",En)}})}function Mc(n,e,t,i,r=2.25){let s=$t(n-t,e-i),a=Jr(e-i,t-n),o=xr(s/11);ze((n+t)/2,(e+i)/2,a,()=>{_(0,0,0,s,.96,r,qt),_(0,0,r,s,1.57,.56,zu,5);for(let l=0;l<=o;l++)_(s*(l/o-.5),0,0,1.4,1.51,r+.37,In),_(s*(l/o-.5),0,r+.35,1.71,1.81,.58,si,5)})}function Bi(n,e,t=0,i=29){ze(n,e,t,()=>{for(let r of te){_(r*i*.412,0,0,i*.242,2.4,2.78,11765858),_(r*i*.412,0,2.7,i*.252,2.8,.44,qt,6);for(let s of[.31,.51])_(r*i*s,0,0,1.59,3.19,4.11,Xt),_(r*i*s,0,4.1,1.85,3.45,.57,si,5)}_(0,0,0,6,2.8,3.7,si),_(0,0,3.67,6.4,3.25,.36,Xt,6);for(let r=0;r<4;r++)_((r-1.5)*1.26,1.45,1.66,.85,.14,1.04,ku,4);Bs(0,0,i,3)})}function Xr(n,e,t=0,i=4214869){_(n,e,t,.4,.4,5.25,i),_(n,e,t,.76,.76,.91,i),_(n,e,t+5.15,1.34,1.34,.35,i),_(n,e,t+5.5,.99,.99,1.21,16773040,4,.78),_(n,e,t+6.69,1.38,1.38,.31,i,5),_(n,e,t+7,.61,.61,.29,i,5);let[r,s]=$r(n,e);Ou.push([r,t+6+Ki,s])}function Lc(n,e,t=0){ze(n,e,t,()=>{for(let i of te)_(i*1.46,0,0,.36,1.48,1,si);_(0,0,.92,4.22,1.59,.39,12547653,6),_(0,-.65,1.18,4.21,.31,.95,11754552,6),Bs(0,0,4,1.6)})}function K2(n,e,t,i,r=1){_(n,e,t,.35,.35,i,In),_(n,e,t+i,.57,.57,.57,ku);let[s,a]=$r(n,e);Bu.push([s,a,Ki+t+i-.28,r])}function zn(n,e,t,i,r=!1,s=0){let a=r?"#b76149":"#398b7a";xt(n,e,t+2,i+2,"#849c75",s),xt(n,e,t,i,r?"#6da398":"#559997",s),ke.save(),ke.translate(n,e),ke.rotate(-s);let o=t*.409,l=i*.432;xt(0,0,o*2+1,l*2+1,"#fff7d5"),xt(0,0,o*2,l*2,a),vn([[-o,0],[o,0]],.5,"#fff7d5");for(let c of te)r?(xt(0,c*l*.8,o*.78,l*.38,"#f0dbb9"),xt(0,c*l*.8,o*.69,l*.349,"#db9064"),vn(Pc(0,c*l*.61,o*.31,o*.31),.43,"#fef1d8"),ze(n,e,s,()=>{_(0,c*i*.447,0,.31,.4,3.85,In),_(0,c*i*.405,3.28,2.7,.38,1.72,qt,6),_(0,c*i*.38,3.18,1,1.19,.16,Dp)})):(vn([[o*c*.76,-l],[o*c*.76,l]],.4,"#ffeebf"),vn([[-o*.76,l*c*.57],[o*.76,l*c*.57]],.4,"#ffeebf"),vn([[0,l*c*.57],[0,0]],.4,"#ffeebf"));r?vn(Pc(0,0,o*.36,o*.36),.49,"#fff0d8"):_(n,e,0,t*.98,.31,1.23,In,6,0,s),ke.restore(),Vu(n,e,t,i,s)}function qc(n,e,t,i,r=0,s=1){let a=t*.5,o=i*.5;Vu(n,e,t,i,r),ke.save(),ke.translate(n,e),ke.rotate(-r),ke.scale(t/80,i/136);function l(h,f,u=0){let p=40-h;ke.beginPath(),ke.roundRect(-p,-28-p,p*2,56+p*2,p),u?(ke.strokeStyle=f,ke.lineWidth=u,ke.stroke()):(ke.fillStyle=f,ke.fill())}l(-2.3,"#e4d4b1"),l(-.68,"#65a577"),l(.9,"#cf6146");for(let h=1;h<=7;h++)l(h*1.33,"#f6c49f",.41);l(10.62,"#72b15f"),l(10.5,"#fde3bf",.65);for(let h=-4;h<5;h+=2)xt(0,h*7,50,7,"#80ba62");function c(h){vn(h,.65,"#fffbdc",null,!0)}c([[-22,-34],[22,-34],[22,34],[-22,34],[-22,-34]]),c([[-22,0],[22,0]]),c(Pc(0,0,6.65,6.65)),xt(0,0,1.66,1.66,"#fffbdc");for(let h of te)c([[-12,h*34],[-12,h*23],[12,h*23],[12,h*34]]),c([[-5.6,h*34],[-5.6,h*30],[5.6,h*30],[5.6,h*34]]),c(Pc(0,h*23,4,4,16,h>0?we:-we,h>0?3*we:we));ke.restore(),ze(n,e,r,()=>{for(let h of te)ze(0,h*i*.253,0,()=>{for(let f of te)_(f*t*.057,0,0,.48,.53,3.1,In);_(0,0,3,t*.12,.6,.5,In),_(0,h*1.41,.07,t*.12,2.8,.26,qt)});if(s)for(let h of[s])ze(-h*(a+5.7),0,h*we,()=>{let f=i*.48;for(let u=0;u<6;u++)_(0,4-u*1.6,.05,f,1.65,.8+u*.87,u%2?9284776:8501686,6);for(let u=-2;u<=2;u++)_(u*f*.236,-3.6,0,.74,.76,10.2,qt);_(0,-1.5,10,f+2.4,9,.9,qt,5),_(0,-1.5,10.8,f+1,8.35,.45,12046033,5),yn(0,0,f,10)});for(let h of te)for(let f of te){let u=h*(a-.8),p=f*o*.728;_(u,p,0,.68,.68,13.6,si),_(u,p,13.45,4.41,1.54,2.55,si);for(let g=-1;g<=1;g++)_(u+g*1.35,p-f*.79,13.92,1.12,.48,1.78,In,4,.34)}})}function qr(n,e,t,i,r,s,a,o=!1){let l=i*(o?.65:.39),c=qe(3,xr(i/2));for(let h=1;h<=c;h++){let f=h/c,u=1-(h-1)/c,p=i*.5*(1-(o?u**.7:Ds(1-((h-.36)/c)**2)));if(p>.012)for(let g of te)_(n+g*(i-p)*.5,e,t+s-l*u,p+.02,r,l/c+.024,a)}}function ei(n,e,t,i,r,s=Fs,a=3490132,o=!1,l=!0){_(n,e,t,i,.42,r,a,3,Ke()),qr(n,e+.23,t,i,.19,r,s,o),l&&(_(n,e+.247,t,i,.14,.45,Xt,6),_(n,e+.245,t+r*.57,i,.14,.17,Nt(s,1.3)),_(n,e+.247,t,.17,.15,r-.21,Nt(s,1.22)))}function Tu(n,e,t,i){for(let r of te)for(let s of te)_(r*(n/2-.8),s*(e/2-.8),t-1.11,2.18,2.18,2.88,i),_(r*(n/2-.8),s*(e/2-.8),t+1.75,2.3,2.3,.37,Nt(i,1.27),5);for(let r of te){for(let s=-1;s<=1;s++)_(s*n*.214,r*(e-.98)*.5,t,1.49,1.32,1.06,i,6);for(let s=-1;s<=1;s++)_(r*(n-.98)*.5,s*e*.214,t,1.32,1.48,1.06,i,6)}}function Gu(n,e,t,i,r=3361114,s=qt){for(let l=-3;l<=3;l++){let c=(l===0?1:on(l)<=2?.86:.527)*i;_(n,e,t+(l-.5)*i*.297,c*2+i*.44,.41,i*.32,s),_(n,e+.22,t+(l-.5)*i*.258,c*2,.2,i*.27,r,4,.32)}let[a,o]=$r(n,e+.46);xo.push([a,o,t+Ki,i,En,s]),_(n,e+.37,t-.15*i,i*.27,.31,i*.3,s)}function j2(){let n=13594695,e=14005148,t=16046244;yn(0,0,74,25),_(0,0,0,74.7,25.45,2.19,10253406),_(0,-2,1.74,73.8,20.12,23.15,n);for(let i=0;i<3;i++)_(0,-1,1+i*7.95,74.8,26.4,.62,t,6);for(let i of te){let r=i*24.7;_(r,.21,1,24.88,25,23.93,i<0?13079928:e);for(let s of[1,8.15,16.35,22.91,24])_(r,.21,s,25.02,25.43,s>22?1.1:.75,n);for(let s=-1;s<=1;s++)_(r+s*10.9,12.87,1,.92,.67,23,Fs);ze(i*37.06,.08,we*i,()=>{for(let s of[1,9,17])for(let a=-2;a<=2;a++)ei(a*4.61,0,s+1.04,2.54,4.81,n)});for(let s=0;s<4;s++)for(let a=0;a<3;a++){let o=r+(s-1.5)*5.36,l=2.46+a*7.98;ei(o,-12.97,l,2.97,4.6,n,4868432,!1,!1),(i>0||a===0)&&(ei(o,13.02,l,2.82,4.63,n),_(o,13.13,l+4.72,3.56,.72,.65,t))}}_(-24.7,13.16,9.63,17.4,.89,12.96,e);for(let i of te)ei(-24.7+i*8.38,13.7,10.1,2.81,8.44,n);for(let i=-5;i<=5;i++){let r=Ds(30.27-i*i);_(-24.7,13.67,16.03+i,r*2+1.2,.78,1.02,t),_(-24.7,14.09,16.03+i,r*2,.34,1.02,3495786,3,.78)}for(let i=-4;i<=4;i++){let r=i*Mi/9;for(let s of[1,2,3,4,5])_(-24.7+Ne(r)*s,14.37,16.23+Ce(r)*s,.57,.28,.6,t)}_(-24.7,14.44,15.34,2.38,.38,2.41,t),_(-24.7,14.74,15.83,1.41,.35,1.44,7447703,3,.94);for(let i=0;i<3;i++){let r=i*7.97+.87;_(0,8.23,r,25,.54,7.91,8866099);for(let s=-2;s<=2;s++){let a=s*4.88,o=14448978;if(_(a,8.66,r,3.53,.47,6.5,4734273,3,Ke()),qr(a,12.43,r,3.96,1.93,6.67,o),_(a,12.43,r+6.55,5.08,1.94,1.61,o),i>0){for(let l=-2;l<=2;l++)_(a+l*.77,13.32,r,.19,.27,1.32,6569014);_(a,13.3,r+1.33,4.2,.52,.31,7420977)}}for(let s=-2.5;s<=2.5;s++){let a=s*4.88;_(a,12.47,r,1.01,1.99,7.1,n),_(a,12.5,r,1.29,2.21,2.69,t);for(let o of[2.62,5.06])_(a,12.47,r+o,1.47,2.28,.48,t)}_(0,12.67,r+7.68,25,2.59,.54,t)}for(let i=-2;i<=2;i++)for(let r=0;r<3;r++)ei(i*4.8,-12.17,2+r*8,2.82,4.79,n,Ln,!1,!1);Oi(0,14,22,1.29),_(0,0,24.69,75.2,26.74,1.16,n),Wr(77.7,29.1,25.82,5.97,16297768,1,6),ze(0,-5.2,0,()=>{_(0,0,28,12.66,11.96,18.77,n);for(let i of te)for(let r of te)_(5.97*i,5.59*r,29,1.26,1.26,18.12,16100199);for(let i of[30.16,35.2,36.21,44.52,46.55])_(0,0,i,13.41,12.84,.65,t,6);yr(12.66,12,(i,r)=>{for(let s=-1;s<=1;s++)ei(s*2.54,.09,31.03,1.42,3.43,n,5650492,!1,!1);Gu(0,.31,40.28,3.16,3359827);for(let s=-2;s<=2;s++)_(s*2.29,.17,45.19,.65,.28,.95,11760718)}),Tu(12.97,12.42,47.1,16106876),K2(0,0,47,9.99,1.18)})}function Q2(){let n=12606272,e=12399937,t=16764821;yn(0,0,48,18),_(0,0,0,48,18,19.67,n),yr(48,18,(i,r)=>{let s=r%2?4:10,a=i/s;for(let o=0;o<s;o++){let l=(o+.5)*a-i/2;for(let c=0;c<4;c++)ei(l,.15,c*4.44+1.24,a*.56,c>=2?3.54:3.1,Nt(n,1.31),4537411,!0);o>0&&_(l-a*.5,.37,.1,.42,.81,19.5,Nt(n,1.12))}for(let o of[.56,9.75,14.36,19.34])_(0,.24,o,i+.92,1.03,.59,t,6)}),Wr(50.53,20.1,20,5.35,e,.55);for(let i of te)ze(i*21,8,0,()=>{_(0,0,0,5.5,5.5,24.75,Fs),_(0,0,23.59,6.02,6.16,.72,t),Tu(5.6,5.6,24.74,mc);for(let r of[6,12,18])ei(0,2.82,r,1.46,3.3,mc)}),_(i*10,6.8,19.83,5.42,5,3.58,n),_(i*10,9.42,20.3,3.24,.72,2.7,Ln,3,Ke()),ze(i*10,6.8,0,()=>Wr(6.3,6,23.23,2.26,10234164,.02));ze(0,9,0,()=>{for(let i of te)_(i*3.69,0,0,2.03,7,23.57,mc);_(0,0,9.71,9.41,7,14.41,mc),_(0,.26,10,9.83,7.18,.73,t,6),qr(0,2.3,0,5.41,2.39,9.75,Fs,!0),_(0,-.44,.28,5.41,.46,8.53,5518391),ei(0,3.51,11.5,4.53,4.64,n,Ln,!0),ei(0,3.51,17,5.55,5.38,n,4211018,!0),Tu(9.42,6.91,24.11,12940876)})}function np(n,e,t,i,r=3617580){let s=[["0001000","0111110","0001000","1111111","0001000","0010100","0100010","1000001"],["0010100","0101010","1110111","1100011","1111111","0011100","0001000","0111110","0001000","0011000"],["0111110","0100010","0111110","0000000","0111100","0000100","1111111","0010100","1100011"],["0001000","1111111","0001000","0111110","0101010","0111110","0111110","0011100","1101011","0001000"]],a=i/41;for(let o=0;o<4;o++)for(let[l,c]of s[[1,0,2,3][o]].entries())for(let h=0;h<c.length;h++)c[h]==="1"&&_(n+a*((o-1.5)*10+h-3),e,t+a*(4-l),a*1.09,.16,a*1.08,r)}function Wu(n=0){_(0,0,13.45,15.9,3.41,4.47,16775655);for(let i of te){_(i*6.93,0,0,2.52,3.46,17.74,16775655),_(i*6.93,0,0,3.11,4.08,1.76,14208699);for(let r of[12.64,13.47,16.93])_(i*6.93,0,r,2.96,4.14,.56,15391679);_(i*15.7,0,0,2.53,2.76,11.1,16775655),_(i*11.38,0,8.7,7.24,2.69,2.41,16775655),_(i*11.79,0,11.07,10.63,3.44,.55,15391679,6);for(let r=0;r<3;r++)_(i*(8.35+r*.55),0,11.46,1.46,3.05,1.72-r*.54,16775655);qr(i*11.28,0,0,6.43,2.76,8.73,16775655),_(i*15.67,0,0,3.12,3.48,1.2,14141614),n&&Mc(16.3*i,0,(16.44+n)*i,0,5.3)}qr(0,0,0,11.36,3.42,13.48,16775655),_(0,0,17.7,17.36,4.46,.6,15391679),_(0,0,18.27,18.03,4.96,.47,8224888,5),np(0,1.76,15.86,11.23),ze(0,0,at,()=>np(0,1.76,15.86,11.23)),Bs(0,0,33,4)}function Dc(n,e,t,i=4,r=4411489){Wr(n,e,t,i,r,.92);for(let s of te)for(let a of te)for(let o=0;o<4;o++)_(s*(n*.5-1.8+o*.63),a*(e*.5-1.8+o*.6),t+.55+o*.49,2.11-o*.39,2.11-o*.39,.98,Nt(r,1+o*.08),5)}function e_(){yn(0,0,13,13),_(0,0,0,14.44,14.44,1.26,10587511),_(0,0,1.2,12.8,12.8,25.74,16775137);for(let n=0;n<4;n++)_(0,0,n*6.66+1,13.29,13.29,.49,14273463),yr(12.86,12.86,e=>{_(0,0,n*6.66+2.21,1.71,.44,2.39,4863283,3,n*.33),_(0,0,n*6.66+4.57,1.1,.44,.46,6308146,3,n*.33)});for(let n of te)for(let e of te)_(6.14*n,6.14*e,24,1,1,3.8,Os);_(0,0,26.58,15.81,15.81,1.37,7488054),_(0,0,27.69,18.52,18.52,.61,11170899),Dc(21.62,21.62,28.74,7),_(0,0,35,1.24,1.24,4.09,si),_(0,0,36,2.18,2.18,.88,8872e3),_(0,0,39,1.07,1.07,.97,ku);for(let n of te)Mc(n*17,-14,n*17,22,3.78),Mc(n*17,22,n*8,22,3.79);Mc(-17,-14,17,-14,3.79),ze(0,20,0,()=>{_(0,0,0,19,7,9,qt),_(0,3.6,0,5.2,.54,6.88,Os),_(0,4.05,6.86,6,.52,1.6,12162909),_(0,4.06,7.14,4.36,.62,1,Xt),Dc(23,12,9.5,3),Oi(0,4,6,.81,0,3)})}function t_(n=36,e=6){_(0,0,1.9,n+8.82,e+2,1.38,Xt,6);for(let t=0;t<=8;t++){let i=n*(t/8-.5);for(let r of te)_(i,r*(e*.5-.27),0,1.21,1.21,2.1,13084801),_(i,r*(e*.5-.27),3.22,.64,.67,6.18,11285793)}for(let t of te){_(0,t*e*.5,4.5,n,.5,.45,Dp),_(0,t*e*.5,8.37,n,.59,.89,Os);for(let i=0;i<=25;i++)_(n*(i/25-.5),t*e*.5,3.18,.27,.27,1.42,11417137);ze(n*t*.5,0,0,()=>{for(let i of te)for(let r of te)_(i*4.16,r*3.86,3,.77,.77,7.92,10367006);_(0,0,9.96,10,9.4,.95,Os),Dc(14,13.5,11.28,4.5)})}Wr(n,e+3.41,9.14,2.76,si,.02)}function n_(){let n=11754818,e=16767664;for(let t of te)ze(t*15,-2,0,()=>pn(11,16,2,"brown",{r:4.15,F:5.36,edge:2,roof:8665907,door:-1,detail:!0}));_(0,0,0,20,16,12,Fs),yn(0,0,20,17);for(let t of[0,1]){let i=t*5.94;for(let r=-2;r<=2;r++){ei(r*3.82,8.19,i+.23,3,4.8,n,4800323),qr(r*3.82,9.92,i,3.14,.62,5.81,n);for(let s=-1;s<=1;s++)_(r*3.82+s*.97,10.21,i,.28,.31,1.8,e)}for(let r=-2.5;r<=2.5;r++)_(r*3.82,9.92,i,.84,1,6.1,n);_(0,9.91,i+1.8,19.8,.73,.45,e),_(0,9.37,i+5.61,20,3,.57,e)}Wr(23,21,12.74,3.79,10240049,.64),_(0,9.61,11.7,8,1.04,1.76,8210236);for(let t=-3;t<=3;t++)_(t,10.21,12.1,.62,.23,.94,qt);Oi(0,10.24,8,.96)}function i_(){pn(34,20,2,[11295806,10643269,10371123,3557714,Xt],{F:6.54,r:4.4,door:-1,hip:.33,G:5.9}),_(0,10.24,0,12,3,14.35,8473909),ei(0,11.91,.41,8.25,12.37,Xt,5860712);for(let e of te)_(e*4.25,12.13,0,.75,.79,10.71,qt);_(0,12.18,0,5.54,.69,5.2,6434081),_(0,12.31,5.38,8.6,.47,2.02,10498855);for(let e=-2.5;e<=2.5;e++)_(e*1.26,12.63,5.75,.92,.19,1.1,Xt);Oi(0,12.7,7,.92)}function r_(){let n=16775395,e=6849943;for(let t of te)ze(t*38.5,0,0,()=>pn(36,26,6,"white",{r:3.87,F:3.89,tall:!0,door:-1,pier:!0,edge:1,roof:e})),ze(t*17,1,0,()=>{pn(14,32,7,"white",{r:4.63,F:4.26,door:-1,tall:!0,edge:1,roof:5928583});for(let i of te)_(5.83*i,16.44,0,2.52,2,29.43,n),_(6.01*i,15.4,25.34,1.5,1.2,5.15,n);_(0,16.41,20.79,10.62,.95,5.18,15328463),_(0,17,21.49,6.45,.66,4.38,Ln,3,.91);for(let i of[6.3,20.72,25.97,29.52])_(0,16.17,i,14.74,2.89,.91,n);_(0,0,30.1,17.88,35,1.26,14145227,6)});_(0,-1,16.4,21.3,16,8.18,n),_(0,7.24,20.23,21.29,.94,3.8,4281699,3,.63),_(0,0,24.54,22,17.8,.85,e,5);for(let t=-5;t<=5;t++)_(t*1.93,7.68,20.21,.28,.34,4.16,Xt);_(0,7.57,16.62,21,1.7,.71,12889504),_(0,7.72,18.17,3.21,.36,1.31,12033131);for(let t of te)_(t*7,0,0,2.41,16,16.8,n)}function s_(){let n=16772557,e=10891044;yn(0,0,29,26),_(0,0,0,28,25,63.85,n),yr(28,25,(t,i)=>{let r=i%2?7:8;for(let s=0;s<16;s++){let a=.79+s*3.77;for(let o=0;o<r;o++){let l=(o+.5-r*.5)*(t-4)/r;_(l,.14,a,1.9,.54,s>=14?3.08:2.24,Ft([4223093,4355962,4354937]),3,Ke())}(s%4===3||s===0)&&_(0,.08,a+3.13,t+.72,.85,.45,13810071)}for(let s of te)_(s*(t*.5-.94),0,0,2.27,2.01,63,14727825);_(0,.53,53.09,4.84,.62,7.37,3564406,3,.34);for(let s=-2;s<=2;s++)_(s*5,.06,61.43,3.63,.74,2.59,Ln,3,Ke())}),_(0,0,60.42,29.78,26.2,.81,qt),_(0,0,64.34,33.81,29.43,1.57,Xt),Wr(32.5,28.71,66,9.82,e,.99,8),_(0,0,76.22,.5,.48,5,In);for(let t of te)ze(0,t*18.31,t>0?0:at,()=>pn(48,12,3,"rose",{F:4.85,edge:1,band:!0,horizontal:!0}))}function a_(){let n=11775392,e=15262935;for(let t of te){ze(t*24,0,0,()=>{pn(29,19,3,"white",{horizontal:!0,F:4.36,door:-1,band:!0}),_(0,9.4,0,29,1.12,14.11,n)});for(let i=0;i<14;i++){let r=Ds(qe(0,38.440000000000005-(i-6)**2));_(t*(r+10)*.5,8.13,i+.32,10-r,4,1.03,n),r>0&&_(t*(r+.43),10.11,i+.32,1,.78,1.12,e)}_(t*9,0,0,1.97,18,14,n)}_(0,0,13.94,79,20,.88,e,5),_(0,0,14.82,76.1,18.62,.39,9018013,5);for(let t of te)ze(t*28.7,-18.7,we,()=>pn(18,13,3,"glass",{F:4.2,door:-1,band:!0}));for(let t=0;t<=21;t++){let i=(t-10.5)*.102;ze(Ce(i)*40,-Ne(i)*40,at-i,()=>{_(0,0,0,1,1,12.2,12237756),_(0,0,5.14,5.51,11,8.46,5535105);for(let r of[5.22,9.41,13.31])_(0,0,r,5.68,12,.8,14671568,5);_(0,5.6,6.13,3.75,.63,2.74,Ln,3,Ke()),_(0,5.6,10.22,3.75,.63,2.94,Ln,3,Ke()),Bs(0,0,4.83,9,0,.72)})}}function ip(n,e,t,i=15126699,r=9670022){let s=n.length-1;for(let a=0;a<s;a++){let[o,l]=n[a],[c,h]=n[a+1],f=$t(c-o,h-l),u=Jr(l-h,c-o),p=t[a],g=t[a+1],x=(p+g)*.5;ze((o+c)/2,(l+h)/2,u,()=>{_(0,0,x-1.51,f+.74,e,1.41,i),_(0,0,x-.18,f+.73,e-.63,.21,r);for(let m of te)_(0,m*(e-.62)/2,x-.21,f+1.53,.62,1.58,i,6),_(0,m*(e-.58)/2,x+1.27,f+1.5,.73,.35,qt,6),a%4===0&&_(-f*.49,m*(e-.68)/2,x-.07,.94,.94,2.15,i);a%6===3&&x>1.46&&_(0,0,0,2.32,e*.59,x-1,13023642)})}zt(n,e,0,{deck:t})}function o_(){let n=[],e=[];for(let a=0;a<=48;a++){let o=a*Mi/48;n.push([128+Ce(o)*17.1,68+Ne(o)*17.1]),e.push(.52+6.49*a/48)}ip(n,6.45,e);let t=[[128,85.1],[143,85.1],[164,83],[187,81],[205,79],[219,76],[233,74]],i=[7,7.15,7.5,7.1,5,2.67,.47],r=[t[0]],s=[i[0]];for(let a=1;a<t.length;a++){let o=xr($t(t[a][0]-t[a-1][0],t[a][1]-t[a-1][1])/4.4);for(let l=1;l<=o;l++)r.push(t[a-1].map((c,h)=>Vt(c,t[a][h],l/o))),s.push(Vt(i[a-1],i[a],l/o))}ip(r,7.8,s);for(let a=2;a<r.length-1;a+=5)Xr(r[a][0],r[a][1]-3.36,s[a]);_(128,68,0,1.42,1.42,1,10188892)}var pe=(n,e,t,i,r=12,s=12,a=-1,o={})=>{let l=qe(1,Ut($t(t-n,i-e)/r));for(let c=0;c<=l;c++)ma(Vt(n,t,c/l)+pt(-.7,.7),Vt(e,i,c/l)+pt(-.67,.67),s*pt(.79,1.13),Array.isArray(a)?Ft(a)+Ke()*.03:a,o)};function ma(n,e,t=12,i=-1,r={}){let s=i<0?Ke():i,a=s<.124||r.pine,o=t*(a?.186:.316)*pt(.86,1.1),l=Nt(8475703,pt(.74,1.04)),c=et(t*.084*4)*.25;if(r.strict&&!Up(n,e,o*.56,!0))return;let[h,f]=$r(n,e);if(Vc.push([h,f,o*.79]),Lp++,_(n,e,0,c,c,t*.61,l),Bs(n,e,o*1.89,o*1.79,0,1.31),Bs(n,e,c*2,c*2,0,1.09),a){let u=Ft([2652497,3966545,2848864,5148999,3767639]);for(let p=0;p<4;p++){let g=o*(2.26-p*.437);_(n,e,t*(.22+p*.188),g,g,t*.23,Nt(u,.82+p*.118),2)}_(n,e,t*.957,o*.57,o*.57,t*.097,Nt(u,1.33),2)}else{let u=Ke(),p=o*1.84,g=o*pt(1.58,1.98),x=t*.37;_(n,e,x,p*.78,g*.79,t*.57,14473685,1,s),_(n,e,x+t*.11,p,g,t*.32,16776949,1,s),_(n-o*.044,e+o*.039,x+t*.41,p*.85,g*.83,t*.135,16448248,1,s),_(n+o*.051,e,x+t*.521,p*.57,g*.62,t*pt(.09,.17),16777215,1,s);for(let m of te){let d=Ft(te),w=u>.51?.76:.87;_(n+m*w*o,e+d*o*.24,x+t*pt(.049,.21),p*.43,g*.64,t*pt(.21,.34),m===1?14343381:16119539,1,s),t>11&&_(n+m*d*o*.34,e+m*w*o,x+t*pt(.03,.16),p*.53,g*.39,t*pt(.29,.39),m===-1?15262172:16777215,1,s)}t>10&&_(n-o*.52,e+o*.54,t*.805,o*.78,o*.74,t*.135,16776427,1,s)}}function va(n,e,t,i,r=2,s=1.75,a=6987334){X2(n,e,t,i,0,r,s,a,2);let o=xr($t(t-n,i-e)/2.76);for(let l=0;l<=o;l++)_(Vt(n,t,l/o),Vt(e,i,l/o),s*.53,r*.96,r*.91,s*pt(.45,.83),Nt(a,pt(.91,1.14)),2)}function l_(n,e,t=3.2,i=7842370){_(n,e,0,t*.89,t,.55*t,Nt(i,.8),2),_(n,e,t*.41,t*.74,t*.79,t*.37,i,2),_(n-.4*t,e+.21*t,0,t*.52,t*.71,t*.54,Nt(i,1.09),2),Bs(n,e,t,t)}function zs(n,e,t,i,r=20){xt(n,e,t,i,"#6e9d47",0,.7);for(let s=0;s<r;s++){let a=n+pt(-.48,.48)*t,o=e+pt(-.48,.48)*i,l=pt(.67,1.36);_(a,o,0,1.15,1.1,l,8364866,2),_(a,o,l,.87,.84,.55,Ft([16745795,16737922,16774353,16767021]),6)}Vu(n,e,t,i)}function Ie(n,e,t,i,r,s=7,a=16,o=-1){Fu.push([n,e,t,i,r,s,a,o])}function Up(n,e,t,i=!1){for(let[r,s,a,o,l,c]of kc)if(on((n-r)*l-(e-s)*c)<a+t+.5&&on((e-s)*l+(n-r)*c)<o+t+.5)return!1;for(let[r,s,a]of Vc)if(on(n-r)<a+t&&$t(n-r,e-s)<(a+t)*(i?.826:.98))return!1;for(let[r,s,a,o,l]of Nu)if(tp(n,e,r,s,a,o)<t*.5+l)return!1;for(let r of _r)for(let s=1;s<r.ps.length;s++)if(tp(n,e,...r.ps[s-1],...r.ps[s])<t*.67+r.w*.5+.94)return!1;return!0}function rp(){let n=xi;xi=0;for(let[e,t,i,r,s,a,o,l]of Fu){let c=0;for(let h=0;h<s*5&&c<s;h++){let f=et(pt(e,i)*2)/2,u=et(pt(t,r)*2)/2,p=pt(a,o),g=Ke()<.206;Up(f,u,g?1.73:p*.247)&&(g?(l_(f,u,pt(2.2,5),Ft([7773500,6330180,9876544])),Vc.push([f,u,2])):ma(f,u,p,Array.isArray(l)?Ft(l)+Ke()*.034:l),c++)}}xi=n}function Ps(n,e,t,i,r=32){for(let s=0;s<r;s++){let a=Ke()*Mi,o=Ds(Ke())*.94,l=n+t*.48*o*Ne(a),c=e+i*.48*o*Ce(a),h=pt(.72,1.74);_(l,c,.08,h,h,.11,Ft([5409606,7775820,9812056]),2),Ke()<.3&&_(l,c,.17,.72,.72,.57,Ft([16763338,16749743,16771802]),6)}}function kn(n,e,t,i,r=32){let s=qe(1,Ut($t(t-n,i-e)/r));for(let a=0;a<=s;a++)Xr(Vt(n,t,a/s),Vt(e,i,a/s))}function c_(){Wc(0,{cx:154,cz:-136,radius:588,texSize:872,area:"校本部",scale:1.48}),Gc([[-151,-435],[-92,-439],[93,-436],[132,-415],[180,-410],[197,-425],[197,-475],[212,-492],[385,-492],[385,-507],[525,-507],[549,-392],[549,-327],[499,-327],[499,-250],[464,-250],[464,-176],[236,-176],[215,-158],[215,-126],[246,-107],[575,-107],[596,-70],[596,158],[577,182],[218,182],[184,171],[184,210],[132,210],[125,216],[12,237],[-44,219],[-108,167],[-123,120],[-123,-134],[-193,-134],[-211,-161],[-248,-161],[-248,-296],[-195,-310],[-149,-310]]),On([[127,-442],[127,-372],[146,-310],[154,-255],[160,-101],[169,6],[168,130],[161,236]],40),On([[97,-346],[97,-267],[103,-187],[108,-92],[108,4],[112,113],[116,189],[86,206]],13,!0),On([[-141,142],[-96,158],[-49,198],[-19,218],[12,225],[85,207],[122,194],[166,191],[184,191]],9,!0),On([[369,-328],[369,-267],[371,-207],[382,-176]],14,!0),On([[249,-94],[249,-25],[257,17],[274,39],[268,123],[268,200]],9,!0),On([[420,102],[435,112],[435,203]],12,!0),Gr(416,103,51,22,11),Gr(229,-54,21,37,9),St(-28,-391,108,40),St(-55,-284,53,39),St(0,14,84,19),St(0,-15,80,19),St(7,-158,152,12),St(0,-105,47,18),St(-4,159,76,14),St(126,67,35,37),xt(128,68,32,32,"#95bc62",0,15.9),xt(0,90,75,124,"#94bf4d");for(let n=-3;n<=3;n++)xt(n*9.8,90,9.8,123,n%2?"#9ac656":"#96c150");St(386,59,139,31),St(440,-219,38,40),St(260,-260,112,18),St(408,-375,42,38),St(380,165,145,21),zt([[-244,-297],[-142,-297],[-142,-418],[89,-418],[119,-393],[197,-393],[197,-175],[197,168]],13,2),zt([[-239,-289],[-239,-171],[-199,-171],[-189,-144],[-113,-144],[-113,135],[-32,179]],9,1),zt([[-113,-104],[94,-104]],9,1),Ee(-97,-386,-145,7,1),he(-326,-142,95,8,1),Ee(-28,-418,-326,8),zt([[-28,-326],[-22,-289],[-22,-185],[-3,-159],[0,-132],[0,-104],[0,-24]],8,1),Ee(92,-383,-105,7,1),he(-385,32,92,6),Ee(-89,-325,-104,6),he(-255,-239,92,8,1),he(-159,-189,94,9,1),he(-213,-239,-22,5),Ee(-176,-296,-160,7,1),he(-283,-176,-89,5),Ee(-146,-282,-159,4.3),he(-280,-23,94,5),Ee(30,-326,-254,5),Ee(30,-255,-158,4.75),he(-206,-23,94,5.3),he(-75,-112,92,4),Ee(-45,-104,155,6.7,1),Ee(45,-104,155,6.7,1),Ee(91,-104,148,4.8),Ee(-100,-104,133,4.5),he(-24,-101,108,6),he(22,-101,91,6.8),he(76,-100,-45,4.1),he(78,45,91,4.5),he(85,45,128,5.4),he(124,-100,-45,5.5),he(119,45,91,4.2),he(155,-70,91,6),zt([[-113,134],[-72,134],[-44,155],[-40,149],[-32,177]],5,1),Ee(45,154,195,4),he(195,45,99,4),Ee(96,148,195,4),he(92,-45,-37,4),he(92,37,45,4),he(74,196,309,8,1),zt([[229,74],[301,74],[329,60],[366,60],[383,34],[438,34],[457,60],[572,60],[587,60]],10.6,1),he(-95,197,584,9,1),he(171,198,580,7,1),Ee(580,-95,168,12,2),Ee(284,-94,171,6.4,1),Ee(341,-95,60,7.31,1),Ee(438,-95,60,6,1),Ee(474,-94,170,7.4,1),he(34,284,579,7,1),he(-30,437,579,5),Ee(315,67,171,4.4),he(114,196,398,4.85),Ee(397,109,171,5.4),Ee(365,58,171,6.5),he(123,475,580,5.8),Ee(452,61,170,4.2),Ee(532,59,170,4.92),he(145,396,452,4),he(-1,197,342,5.73),he(-195,197,454,11.5,2),Ee(450,-482,-196,6.8,1),he(-477,202,528,6.3,1),he(-323,197,493,7.5,1),he(-258,216,450,6.2,1),Ee(219,-475,-194,6,1),Ee(311,-478,-194,7,1),Ee(360,-477,-194,5.8,1),Ee(404,-475,-255,6.2),he(-390,405,531,5.1),Ee(534,-458,-339,6),he(-291,219,309,4.2),he(-357,405,534,5.3),he(-215,360,449,4),Ee(273,-257,-195,5.4),Xc();for(let[n,e,t]of[[-28,-418,0],[-113,-104,we],[197,-195,we],[197,74,we],[360,-195,0],[580,60,we],[-22,-255,0],[45,-104,0],[-45,-104,0]])_a(n,e,10.2,t);h_(),u_(),f_(),d_()}function h_(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"本部 · 东吴旧址",...l});n("clock","钟楼",0,-4,53,"古建","林堂面向大草坪。抬头看，金色屋面上立着方形钟塔，西侧的圆花窗和中间三层拱廊并不对称。",{rank:0,size:119,angle:-.38,elev:.44,alias:"林堂 东吴大学旧址",entry:[0,22]}),Ct("clock",0,0,0,j2),n("green","大草坪",0,81,1,"风景","在草坪南端向北看，左边是精正楼，右边是维正楼，尽头是金顶钟楼。",{rank:3,size:185,angle:-.17,entry:[-45,83]}),mr("green",0,89,72,122,.4),n("jing","精正楼",-63,48,27,"古建","孙堂曾是图书馆。尖拱窗、红色瓦顶和入口上方带城垛的方塔都朝着草坪。",{rank:2,angle:1.22,size:98,alias:"孙堂",entry:[-45,48]}),Ct("jing",-64,48,we,Q2),n("ge","维正楼",64,48,23,"古建","葛堂隔草坪与精正楼相望，浅色墙面托着深灰色坡顶。",{rank:4,angle:-1.16,size:96,alias:"葛堂",entry:[45,48]}),Ct("ge",64,48,-we,()=>{pn(41,19,3,"tile",{F:5.3,G:4.97,r:5.23,tall:!0,detail:!0,edge:0}),ze(0,8.6,0,()=>{pn(11,6.6,3,"tile",{F:5.31,r:2.04,edge:0}),Oi(0,3.27,6,1.25)})}),n("weig","维格堂",-64,100,19,"古建","精正楼南侧的长条形红砖楼。临草坪的小路一直延伸到法学院。",{rank:6,angle:1.11,size:92,entry:[-45,100]}),se("weig",()=>fe(-64,100,39,17,3,"brown",we,{F:4.21,edge:1,r:4.44,roof:8406841,detail:!0})),n("zishi","子实堂",64,101,17,"古建","在维正楼与博物馆之间，红砖和浅色窗套掩在树荫里。",{rank:6,angle:-1.21,size:80,entry:[45,101]}),se("zishi",()=>fe(64,101,25,16,3,"red",-we,{F:4.1,r:4.32,roof:9063737,detail:!0})),n("museum","苏州大学博物馆",65,136,21,"古建","旧司马德体育馆改作博物馆，大拱窗下是馆名匾额。",{rank:2,short:"博物馆",angle:-1.19,size:80,alias:"司马德体育馆",entry:[45,136]}),Ct("museum",66,136,-we,i_),n("law","王健法学院",4,171,19,"教学","草坪南端，通透的月洞门嵌在灰砖墙里。转到背面，能看见沿水岸展开的弧廊。",{rank:1,angle:2.91,size:127,elev:.41,alias:"月洞门 法学楼",entry:[4,155]}),Ct("law",4,173,at,a_),n("arch","东吴门",0,-104,20,"校门","白墙间的三道拱门是东吴大学旧址的标志。中央门楣上有“東吳大學”四个字。",{rank:0,size:74,angle:2.94,elev:.32,alias:"东吴大学校门 老校门",entry:[0,-104]}),Ct("arch",0,-104,at,()=>Wu(20)),n("west","本部西门",-112,-104,6,"校门","十梓街一端的老校园入口，向东沿路就是东吴门。",{rank:1,size:92,angle:-1.23}),se("west",()=>Bi(-113,-104,-we,23)),n("south","本部南门",-32,177,6,"校门","百步街一侧的小门，向北可去法学院和大草坪。",{rank:3,size:79,angle:-.6,entry:[-32,177]}),se("south",()=>Bi(-33,177,-.48,20)),n("red","红楼",40,-134,19,"古建","景海女师旧址的砖楼面朝两棵大树，双层拱廊为南面留出一片深阴。",{rank:2,size:94,angle:-.4,alias:"红楼会议中心 景海女师",entry:[40,-104]}),Ct("red",40,-136,0,n_),n("zun","尊师轩",108,-40,18,"风景","水边的长廊架在柱脚上，朱红栏杆连着两头的翘檐水榭。",{rank:2,size:98,angle:-1.26,entry:[91,-30]}),Ct("zun",108,-47,we,()=>t_(34));for(let e of[-1,1])_(99,-47+e*17,.23,13,4.13,1.97,14864808,6);n("bridge","东吴桥",130,74,12,"风景","本部和东区之间的跨河桥。从西岸踏上环形坡道，绕一圈就能升到桥面。",{rank:0,angle:-.58,size:153,alias:"螺旋桥 护城河",entry:[128,85.1]}),se("bridge",o_),n("res","东吴旧宅群",47,-65,15,"古建","东吴门东南侧的小院，春晖、夏润、秋韵、冬瑞四座旧宅藏在林木间。",{rank:5,angle:.42,size:121,alias:"春晖楼 夏润楼 秋韵楼 冬瑞楼",entry:[45,-75]}),se("res",()=>{for(let e of[-89,-54])for(let t of[25,65])co(t,e,19,12,.03,"brown",8409158)});for(let e of[[-80,-87],[-63,-49],[-76,-13],[-84,40],[-84,101],[-60,141],[81,-9],[73,-138],[-88,-133],[-54,-136]])co(...e,17,12,.06,"tile",Ft([8148294,si]));for(let e of te){pe(37*e,31,37*e,145,10.5,12,[.04,.14,.27,.71,.85,.921]),pe(51*e,-65,51*e,-29,8,13,[.56,.74,.9]),pe(78*e,-62,78*e,125,10,13,-1,{strict:!0}),va(33*e,28,33*e,146,1.72,1.24),va(e*2,151,e*36,151,1.92,1.04);for(let t of[34,60,90,113,143])Xr(e*40,t),Lc(e*40,t+3.85,-e*we);for(let t of[-70,-54,-39])Xr(e*5.61,t);zs(e*23,18.7,17,2,21)}pe(-12,-86,-12,-31,10,16,[.91,.77,.51]),pe(12,-86,12,-31,10,15,[.18,.28,.75]),ma(22,-119,17,.18),ma(59,-119,17,.31),Ie(-107,-149,-12,-110,26),Ie(-108,-98,-54,126,114,7,15),Ie(50,-96,100,143,84,6,13),Ie(-70,-66,70,-30,37,8,14),Ie(118,-104,133,54,28,7,13),Ie(121,95,140,186,28),Ie(52,158,96,196,25),pe(119,-105,119,30,9,13,[.17,.34,.65,.77]),ma(128,68,11,.34);for(let e of[[86,162],[64,168],[80,182]])co(...e,14,8,.03,"rose",11424576)}function u_(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"校本部",...l});n("north","本部北门",-28,-411,6,"校门","从干将东路进入校本部，校名石后面就是理工实验大楼。",{rank:0,angle:at-.39,size:162,entry:[-28,-418],alias:"干将东路333号 北大门"}),se("north",()=>Bi(-28,-411,at,67)),n("science","理工实验大楼",-28,-362,38,"教学","两座方塔由高处的连桥相接，正对着北门广场。沿门洞向南，可以去文星阁。",{short:"理工楼",rank:0,size:172,angle:2.61,elev:.44,alias:"理工楼 理工大楼",entry:[-28,-389]}),Ct("science",-28,-361,at,r_);for(let e of te)zs(-28+e*25,-393,22,5,42),va(-28+e*14,-397,-28+e*14,-385,2.66,1.55),pe(-28+e*53,-404,-28+e*53,-385,6,12,[.73,.53,.23]),Xr(-28+e*9,-399);ze(-28,-391,0,()=>{_(0,0,0,9,9,1.1,10194295),_(0,0,1,7.3,7.3,1.2,14141088);for(let e of te)for(let t of te)_(e*1.73,t*1.76,2.18,1.2,1.22,2.03,3622722);_(0,0,4.11,5.5,5.5,3.3,5597257),_(0,0,7.4,6,6,.46,15120209);for(let e of te)_(2.25*e,0,7.76,.83,1.53,1.54,4346952)}),n("pagoda","文星阁",-55,-293,41,"古建","又称方塔。方形白塔、深色攒尖顶，四角翘起，院墙南面是桂香殿。",{rank:0,size:105,angle:-.646,alias:"方塔 桂香殿",entry:[-55,-255]}),Ct("pagoda",-55,-292,0,e_),n("dining","莘园食堂",61,-302,15,"生活","方塔东面，球场和学生生活区之间的莘园学生食堂。",{rank:2,size:94,angle:-1.14,alias:"莘园学生食堂",entry:[30,-304]}),se("dining",()=>fe(59,-302,33,40,3,"cream",-we,{F:4.14,horizontal:!0,band:!0,roof:12215616})),n("hill","情人坡",60,-232,5,"风景","存菊堂北面的一方草坡，几条小路从树荫底下穿过。",{rank:4,angle:-.88,size:101,entry:[30,-232]}),Ct("hill",59,-230,0,()=>{for(let e=0;e<4;e++)_(e*.86,-e*.73,e*.88,46-e*7.92,33-e*5.6,.92,[9092444,10144090,11062881,11982951][e],10);for(let e of te)ma(e*15,1,12,e>0?.61:.29);yn(0,0,45,32,0,.28)}),n("cun","存菊堂",60,-183,19,"教学","礼堂前连着情人坡，是校园典礼和演出常用的场地。",{rank:3,size:94,angle:-1.24,alias:"礼堂",entry:[30,-183]}),Ct("cun",60,-183,-we,()=>{pn(32,33,2,"rose",{F:6.14,edge:2,r:4.28,roof:10896431});for(let e=-3;e<=3;e++)_(e*4,17.82,0,1.32,2.72,11.23,qt);_(0,18,11.16,30,5,1.4,Xt,6)}),n("lib","本部图书馆",5,-230,23,"教学","从西面的大拱门进馆，屋顶中央围出长方形采光庭院。",{rank:1,short:"图书馆",size:102,angle:-1.02,alias:"校本部图书馆",entry:[-22,-230]}),Ct("lib",4,-230,-we,()=>{An(0,0,38,35,5,"rose",0,{edge:1,detail:!0,F:3.85});for(let e of te)_(e*4.65,18.76,0,1.7,3.72,18,Fs);qr(0,19.51,0,7.6,2.35,12.5,Xt),_(0,19.42,12.44,8.32,2.47,5.73,Xt),_(0,17.97,0,8,.6,12.46,Ln,3,.83),Oi(0,19.1,9,1.68)}),n("yifu","逸夫楼",-57,-232,21,"教学","面对图书馆的暖色教学楼，中间留着一方内院。",{rank:3,size:103,angle:1.08,entry:[-22,-231]}),se("yifu",()=>An(-57,-232,30,46,5,"rose",we,{band:!0,wing:9.2})),n("eng","物理科学楼",-119,-235,24,"教学","位于本部西侧的教学科研楼群，沿路向东可以到方塔一带。",{rank:5,size:107,angle:.93,entry:[-119,-213],alias:"物理楼"}),se("eng",()=>An(-118,-235,41,30,5,"rose",0,{u:!0,pier:!0})),n("sport","本部体育馆",-119,-188,15,"运动","西侧球场旁的室内体育空间。",{rank:5,size:98,entry:[-119,-159]}),se("sport",()=>fe(-117,-186,39,31,2,"aqua",0,{r:4.68,F:5,tall:!0,roof:7969188}));for(let e of[-73,-47])fe(e,-185,18,35,4,"coral",we,{horizontal:!0,edge:1});fe(8,-182,24,29,4,"coral",0,{r:4.66});for(let e of[-126,-113])zn(e,-268,11,20,!0);for(let e of[-162,-196])for(let t of[-271,-240])zn(e,t,19,26,t===-240);for(let e of[-10,9])for(let t of[-304,-267])zn(e,t,15,21,t===-267);fe(-114,-360,16,41,4,"ivory",we,{r:4.3});for(let e of[-397,-367,-342])fe(62,e,41,13,4,e===-367?"coral":"ivory",0,{r:4.11});for(let e of[-212,-158])for(let t of[-200,-178])fe(e,t,e===-158?15:36,11,5,"cream",0,{r:3.6,band:!0,edge:1});for(let e of[-273,-235])fe(-225,e,27,10,5,"white",we,{band:!0,horizontal:!0});co(-115,-306,25,10,0,"red",10836809),pe(-132,-408,-132,-306,9,13,[.19,.28,.37,.63,.82]),pe(-81,-411,95,-411,10.5,10,[.31,.6,.7],{strict:!0}),pe(-83,-334,81,-334,10.5,13,[.15,.49,.71,.89]),pe(-193,-288,-193,-223,11,9,-1,{strict:!0}),pe(-81,-315,-81,-264,7,13,[.04,.081,.1,.45]),pe(22,-317,22,-260,6.4,10,[.2,.68,.85]),Ie(-137,-408,90,-261,172,6,13),Ie(-225,-283,-23,-166,125,7,13),Ie(-15,-240,95,-169,39,6,13),Ie(107,-339,126,-125,93,6,15),pe(187,-377,187,152,8.5,9.9,[.16,.27,.49,.65,.75],{strict:!0}),Ie(152,-394,185,-321,30,7,14),kn(-14,-326,-14,-180,29),kn(84,-322,84,-117,24)}function f_(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"东区",...l});n("ling","凌云楼",409,62,81,"教学","东区的红顶高楼。北侧是田径场，南侧有荷塘，顺着主路向东可以找到敬文图书馆。",{rank:0,size:161,angle:1.01,elev:.48,alias:"东区主楼",entry:[446,43]}),Ct("ling",409,62,we,s_),Ps(416,103,51,22,58),n("field","东区田径场",393,-31,4,"运动","看台在西侧，红色环形跑道把足球场围在中间。沿跑道向南能望见凌云楼。",{short:"东区操场",rank:1,angle:-.51,size:166,elev:.86,alias:"足球场 大操场",entry:[393,34]}),se("field",()=>qc(393,-31,68,109)),mr("field",393,-31,68,109,.9),n("gym","东区体育馆",515,-63,18,"运动","体育馆和游泳馆并排立在东区北面，入口朝向南侧。",{rank:2,size:109,angle:.68,entry:[515,-30]}),Ct("gym",518,-63,0,()=>{pn(44,39,3,"white",{F:5.24,tall:!0,r:3.79,roof:7964558}),_(0,19.68,0,22,1.21,13.63,Ln,3,.61);for(let e=-2;e<=2;e++)_(e*5,21.36,0,1.29,3,14.62,Xt);_(0,22,14.47,24.23,6.76,1.52,qt,6),Oi(0,22,23,1.92)}),n("pool","游泳馆",457,-64,16,"运动","东区北面的室内游泳馆，向东就是体育馆。",{rank:4,size:85,entry:[459,-30]}),se("pool",()=>fe(457,-63,26,42,2,"aqua",0,{band:!0,F:5.49,horizontal:!0,r:3.92,roof:6916249})),n("eastlib","敬文图书馆",514,2,23,"教学","东区的白色图书馆，正门有一组宽台阶，往西穿过林荫道就是凌云楼。",{rank:1,angle:.61,size:124,alias:"东区图书馆",entry:[514,34]}),Ct("eastlib",514,1,0,()=>{An(0,0,57,42,4,"white",0,{band:!0,horizontal:!0,wing:13}),_(0,20.11,0,24,2.82,19.44,qt),_(0,21.31,3.9,15.6,1.52,12.73,Ln,3,.53);for(let e of[-9,-5,5,9])_(e,22.12,2.82,1.05,2.95,13.91,Xt);Oi(0,23.34,22,3.2,0,7)}),n("wenc","文成楼",503,91,21,"教学","财经科学馆以东，浅色楼翼围成小院。",{rank:4,size:106,entry:[503,60]}),se("wenc",()=>An(504,92,41,43,4,"rose",at,{wing:11.67,r:3.14})),n("wensi","文思楼",498,146,18,"教学","在文成楼南侧，靠近东区南面的校园道路。",{rank:4,size:92,angle:.23,entry:[498,123]}),se("wensi",()=>fe(500,146,41,22,4,"coral",0,{r:3.4,detail:!0})),n("finance","财经科学馆",469,91,21,"教学","位于东区主干道南侧，向西可见绿树和水面。",{rank:4,size:103,angle:2.66,alias:"商学院",entry:[465,60]}),se("finance",()=>fe(462,91,15,34,4,"rose",at,{F:4.3,edge:1,r:4})),n("eastgate","东区东门",575,60,8,"校门","东环路一端的东区入口，沿主路向西可以去凌云楼和东吴桥。",{rank:0,angle:1.32,size:116,entry:[575,60],alias:"东环路50号"}),se("eastgate",()=>Bi(575,60,we,39)),n("eDorm","东区学生公寓",312,-51,24,"生活","从东吴桥往田径场走，陆续会经过东区生活区与球场。",{rank:3,size:143,entry:[284,-48],alias:"宿舍"}),se("eDorm",()=>{for(let e of[-78,-55,-29,16])fe(313,e,39,12,5,"cream",0,{band:!0,edge:1,roof:8155493})}),n("eastStudy","东区教学楼",552,143,23,"教学","东区东南侧的教学区，往北即可到达东门。",{rank:5,size:93,angle:-.36,entry:[552,123]}),se("eastStudy",()=>fe(554,146,25,31,5,"white",-.04,{detail:!0,band:!0}));for(let e of[212,264,555])for(let t of[-78,-44])fe(e,t,23,10,4,"coral",we,{r:3,band:!0});for(let e of[215,260])fe(e,30,38,14,3,"rose",we,{r:3.82,edge:1});for(let e of[302,327])zn(e,94,16,26,!0);for(let e of[454,467])zn(e,3,10,25);for(let e of[93,132,154])for(let t of[230,292])fe(t,e,41,13,5,"white",0,{r:3.85,roof:11298898,band:!0,edge:0});for(let e of[341,381])fe(e,141,37,17,4,"rose",we,{r:4,band:!0});fe(552,90,25,38,4,"cream",0,{r:3.6});for(let e of[50,69])pe(483,e,561,e,8.6,10,[.26,.64,.71,.9]);pe(205,-87,204,161,9.3,9,[.21,.38,.86],{strict:!0}),pe(349,-84,349,23,8.2,10,[.25,.32,.43,.65,.79]),pe(296,42,373,42,8.4,10,[.3,.41,.76,.86]),pe(345,-88,443,-88,8.2,10,[.2,.63,.71]),pe(420,129,419,163,8.9,11,[.128,.25,.4]),pe(586,-98,588,161,8.7,10,[.41,.12,.18,.91],{strict:!0}),kn(282,65,352,65,22),kn(464,53,562,53,24),kn(188,-132,188,149,29),Ie(205,-87,340,162,135,6,11),Ie(342,-84,569,164,196,7,13),Ie(222,-103,575,-101,46,7,11)}function d_(){let n=(i,r,s,a,o,l,c,h={})=>vr(i,r,s,a,o,l,c,{zone:"北区",...h});n("gong","工科楼",358,-395,26,"教学","北区田径场东面，象牙白色的教学楼围成一片院落。",{rank:0,size:157,angle:.49,elev:.66,entry:[360,-323]}),Ct("gong",357,-396,0,()=>{An(0,-24,67,58,5,"cream",0,{wing:14,band:!0,horizontal:!0,r:3.2});for(let i of[24,48])e(0,i,67,14,5,"ivory");for(let i of[-26,26])e(i,13,9,57,3,"rose");_(0,57,0,22,4.63,15.2,14855538),t(0,60)}),n("nfield","北区田径场",259,-399,5,"运动","北区西面有环形跑道，草地中间划出了足球场。",{rank:1,short:"北区操场",size:171,elev:.87,alias:"北区足球场",entry:[259,-323]}),se("nfield",()=>qc(263,-395,63,116,0,0)),mr("nfield",263,-395,63,116,.72),n("zhix","知行楼",290,-305,21,"教学","长长的楼身沿东西向展开，北侧正对田径场和工科楼。",{rank:1,size:127,entry:[290,-291]}),se("zhix",()=>fe(289,-306,102,16,5,"coral",0,{band:!0,r:4.5,pier:!0})),n("nlib","北区图书馆",404,-289,19,"教学","临近北区水道，细长的横向窗带是它的标志。",{rank:2,size:108,entry:[404,-258]}),se("nlib",()=>fe(406,-289,45,29,4,"aqua",0,{F:4.2,band:!0,horizontal:!0})),n("ngate","北区南门",360,-202,6,"校门","北区南面的入口。进门沿道路向北，先到知行楼，再到工科楼。",{rank:0,size:99,entry:[360,-202],alias:"干将东路178号"}),se("ngate",()=>Bi(360,-201,0,33)),n("textile","纺织楼",427,-374,19,"教学","北区东侧的教学楼，北面为实验楼群。",{rank:4,size:116,entry:[427,-357]}),se("textile",()=>fe(426,-373,35,19,4,"rose",0,{edge:1,horizontal:!0,r:3.2})),n("northDorm","北区学生宿舍",489,-417,23,"生活","校园东北角，一排行列式的学生宿舍楼。",{rank:4,size:124,entry:[450,-419]}),se("northDorm",()=>{for(let i of[-462,-436,-409,-377,-342])fe(491,i,54,13,5,"white",.035,{r:3.7,roof:11032645,band:!0})});for(let i of[-455,-417])fe(426,i,31,21,5,i===-455?"red":"white",0,{r:3.4,edge:2});fe(425,-342,34,14,3,"cream",0,{r:3.8});for(let i of[246,312])fe(i,-230,i===246?32:49,23,4,"white",.03,{edge:1,r:4});fe(419,-237,43,16,5,"coral",0,{G:4.2});for(let i of[286,306,327,344])zn(i,-274,12,21,i>317);pe(227,-468,227,-338,9.9,11,[.1,.21,.65,.79]),pe(303,-463,303,-337,10,11,[.3,.68,.74,.94]),pe(208,-471,208,-214,10,11,[.09,.25,.5,.64,.9]),pe(227,-332,402,-332,9,8,[.14,.35,.44,.68,.73]),pe(222,-207,334,-207,10.6,10,[.17,.3,.67,.93]),pe(220,-486,517,-486,10.5,12,[.14,.37,.66,.74]),Ie(216,-466,446,-215,149,6,12),Ie(390,-466,528,-343,91,6,11),Ie(454,-319,491,-257,58,7,13),pe(454,-249,454,-188,7.51,11,[.15,.4,.72]),Ie(455,-496,523,-474,29),kn(211,-185,445,-185,41),kn(202,-400,202,-184,37);function e(i,r,s,a,o,l){ze(i,r,0,()=>pn(s,a,o,l,{band:!0,r:3.51,edge:1}))}function t(i,r){ze(i,r,0,()=>_o(10,7))}}function p_(){yn(0,0,73,72),Zi(0,0,0,43,1.6,15325113,6,30),Zi(0,0,1.6,38,1.55,16772044,6,30);for(let n=0;n<10;n++){let e=[23,25,26,27,28,28.5,29,29,28.5,28][n],t=3+n*4.04;mi(0,0,t,e-3,7,3.75,n%2?3306375:3439754,3,32),mi(0,0,t+3.68,e-3,7.5,.42,2578279,6,32)}for(let n of te)for(let e=0;e<5;e++){let t=n*(.52+e*.523);for(let i=0;i<9;i++){let r=i*4.47+3.22,s=[25,28.5,31,33,34,34.8,35.2,35,34.55][i],a=s*.46;ze(Ce(t)*s,Ne(t)*s,t,()=>{_(0,-.23,r,a,4.42,4.23,i%3?15196877:16774624,6),_(0,1.98,r+.45,a-.69,.35,2.63,Ft([9219766,9352902,9679803]),3,Ke()),_(0,2.25,r+1.63,a,.29,.41,14017501);for(let o of[-2,-1,0,1,2])_(o*a*.173,2.35,r,.43,.57,4.4,16774882,6);for(let o of te)_(o*a*.493,1.91,r,.75,1.51,4.83,16709854,6);i===8&&_(0,-3.61,r+4.13,a,12.49,.95,15855590,5)})}}mi(0,0,42.9,21.56,10.9,.89,11847620,5,32),mi(0,0,43.7,19,1.74,1.66,qt,6);for(let n=0;n<8;n++)mi(0,0,36.3+n*.85,4.6+n*1.77,2.13,1.53,n%2?13941917:14865593,5,32);Zi(0,0,34,9.21,2.84,8757927,5);for(let n of te)ze(0,n*29,n<0?at:0,()=>_o(13,6,qt,Ln)),Oi(0,n*38,19,3,n>0?0:at,8)}function m_(){for(let[n,e,t,i]of[[0,0,29,27],[-41,-9,16,14]]){yn(n,e,t*1.95,t*1.91);for(let r=0;r<3;r++){let s=i/3,a=r*s,o=t-r*.92;if(mi(n,e,a,o*.68,o*.54,s,r===2?5069413:2706778,3,22),mi(n,e,a+s-.7,o*.88,o*.28,r===2?1.05:2.21,16644586,6,24),r===2)Zi(n,e,a+s+.34,o*.875,.83,6845829,5,19),mi(n,e,a+s+.92,o*.51,3,2.47,4938089,6,22);else for(let l=0;l<24;l++){let c=l/24*Mi;_(n+Ce(c)*o*.956,e+Ne(c)*o*.956,a+.69,1,.67,s-1.55,Ln,3,Ke(),c)}}}_(-27,0,4.1,25.4,11.73,1.46,Xt,5)}function sp(n,e,t=si,i=40){ze(n,e,0,()=>{_(0,0,0,13,10,i,t),yn(0,0,13,10);for(let r=0;r<6;r++)_(0,0,(i-10)*r/6,13.54,10.36,.47,Nt(t,1.51));yr(13,10,r=>{Gu(0,.21,i-6.09,3.24,9133881,16767605)}),_(0,0,i,13.88,11,.93,3426642);for(let r of te)for(let s of te)_(r*5.68,s*4.42,i,1.03,1.38,4.32,t);_(0,0,i+4,14.1,11.51,.91,t,5),_(0,0,i+4.91,11,9,.5,11849426,5)})}function g_(){yn(0,0,64,92),_(0,0,0,66,92,4.2,10438447),_(0,0,4.19,69,94,1.25,Xt,6),_(0,0,5.21,57,79,6.8,3231322,3,.21);for(let n of te){for(let e=-3;e<=3;e++)_(e*8,41*n,5.22,1.06,2,8.11,12827559);Oi(0,47*n,25,5.46,n<0?at:0,11)}for(let n=-13;n<=13;n++){let e=n*2.4,t=qe(0,on(n)-7),i=89.3-2*t*t*.456;_(e,0,11.42+t*.45,2.43,i,15.91-t*.45,n%2?14015704:15397360,6),_(e,0,27.31,2.43,i-4.52,.96,11254980,5);for(let r of te)_(e,i/2*r,13.7+t*.28,2.14,.67,6.23,9281701,3,Ke()),_(e,i/2*r,20.3+t*.28,1.64,.64,4,t%2?12241876:15855337,6)}for(let n of te)for(let e=-12;e<=12;e++)_(n*32.48,e*2.84,14,1.16,2.23,11.16,e%2===0?12766673:16054005,6),_(n*33.01,e*2.84,14.73,.72,1.54,5.49,8166052,3,Ke())}function x_(){Wc(1,{cx:0,cz:0,radius:560,texSize:820,area:"一期",scale:1.72}),Gc([[-393,-306],[-17,-334],[338,-334],[374,-276],[382,-73],[392,10],[394,261],[323,292],[162,300],[-141,337],[-324,358],[-353,328],[-386,118]]);let n=i=>42-.179*i,e=(i,r,s=0,a=8,o=1)=>zt([[i,n(i)+s],[r,n(r)+s]],a,o),t=(i,r,s,a=11)=>pe(i,n(i)+s,r,n(r)+s,9.8,a,[.16,.39,.53,.71,.89],{strict:!0});On([[160,-222],[162,-172],[165,-114],[166,-55]],15,!0),Gr(168,-141,44,139,19),Gr(-242,-107,55,73,26),St(0,-271,136,65),St(0,-200,103,88),St(0,-18,139,71),St(195,92,86,121),St(-162,164,77,65),St(0,-319,94,30),xt(0,-107,90,99,"#90bd52");for(let i=0;i<8;i++)xt(0,-148+12*i,88,6,"#a4ca62");e(-381,388,0,17,2),e(-348,-65,-20,6,0),e(41,345,-21,6.42),e(-323,360,20,7.5),he(-307,-365,343,10.7,1),Ee(-363,-307,n(-363),9.4,1),Ee(348,-307,n(348),9.2,1);for(let i of[-293,-212,-159,-60,60,139,204,280])Ee(i,-307,n(i),i===60||i===-60?9:6.41,1);Ee(0,-329,-241,9),he(-245,-362,346,7.6,1),he(-154,-363,139,8.39,1),he(-227,141,348,5),he(-164,204,348,6.32),he(-97,203,348,7.16,1),he(-54,-364,-61,5.44),he(-73,61,139,5.87),Ee(-44,-150,-54,4.42),Ee(44,-150,-54,4.42),he(-112,-60,60,3.8),he(-55,-60,61,5.1);for(let i of[-323,-218,-117,-5,119,238,310,362])Ee(i,n(i),i<-115?308:i<119?280:252,i===-117||i===119?9.4:6.8,1);zt([[-323,308],[-117,308],[-5,282],[119,261],[362,252]],7.9,1),zt([[-323,226],[-117,220],[-5,209],[119,198],[237,186],[361,180]],7.2,1),he(145,-322,-217,4),he(155,-117,118,5.67),he(149,119,365,6),he(81,239,364,6.2),Xc();for(let i of[-215,-60,60,205,310])_a(i,n(i),15,.174,10);_a(0,-307,9),__(),v_(),t(-352,343,-10),t(-326,359,10),pe(-360,-316,346,-316,9,12,[.21,.24,.35,.65,.72,.85]),pe(-371,-298,-371,78,9,13,[.15,.25,.44,.72,.98]),pe(359,-286,359,-21,9.6,13),kn(-352,114,362,-15,33),kn(-353,-299,333,-299,42)}function __(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"独墅湖 · 一期",...l});n("bing","炳麟图书馆",0,-200,46,"教学","十片浅色外壳沿圆形书库展开。转到上方，从环形屋面向下可以看见层层收拢的天井。",{rank:0,size:158,elev:.47,angle:.36,alias:"水晶莲花 炳麟馆 莲花图书馆",entry:[0,-245]}),Ct("bing",0,-200,0,p_),n("dGate","一期北门",0,-315,7,"校门","仁爱路一侧是一期主入口。往南沿中轴穿过东吴门，就能望见炳麟图书馆。",{rank:0,angle:2.94,size:155,alias:"仁爱路199号 北大门",entry:[0,-320]}),se("dGate",()=>Bi(0,-325,at,74)),n("dArch","东吴门",0,-272,20,"校门","从北门走向图书馆，三道拱洞将图书馆和两旁的树框在一起。",{rank:2,angle:2.89,elev:.31,size:96,entry:[0,-272]}),Ct("dArch",0,-272,at,()=>Wu(23)),n("enling","恩玲艺术中心",1,-12,34,"生活","黑白相间的圆形建筑坐落在中轴线南端，一大一小两个圆厅隔草坪与图书馆相望。",{short:"恩玲艺术中心",rank:0,angle:-.58,elev:.57,size:155,alias:"恩玲学生活动中心 大剧场",entry:[0,-55]}),Ct("enling",4,-14,0,m_),n("dGreen","中心草坪",0,-105,3,"风景","两行树把草坪夹在中间。往北看是炳麟图书馆，另一头是恩玲艺术中心。",{rank:4,angle:-.12,size:178,entry:[0,-112]}),mr("dGreen",0,-105,76,90,.61),n("med","医学楼群",99,-229,30,"教学","医学楼群在炳麟图书馆东侧。楼翼之间的连廊把各个院落串起来。",{rank:1,size:172,angle:-.85,alias:"医学部 苏州医学院",entry:[61,-192]}),se("med",()=>{for(let e of[-287,-261,-228,-198,-169])fe(99,e,58,14,5,"white",0,{band:!0,edge:1,pier:!0});for(let e of[-273,-199])fe(117,e,e===-273?17:53,11,4,"aqua",we,{band:!0,edge:1});fe(120,-218,16,21,8,"white",0,{horizontal:!0,band:!0})}),n("public","公教楼",101,-111,29,"教学","301 至 303 号公教楼靠近草坪和水公园。从南侧的钟塔可以辨认这组教学楼。",{rank:1,angle:-.72,size:137,alias:"公共教学楼 301 302 303",entry:[60,-109]}),se("public",()=>{for(let e of[-136,-111,-89])fe(99,e,58,13,5,"white",0,{band:!0,pier:!0});fe(121,-116,49,11,4,"aqua",we,{band:!0})}),n("dClock","钟塔",80,-62,48,"风景","立在公共教学区一角，深灰塔身上的金色钟面朝向草坪。",{rank:3,angle:-1.02,size:99,entry:[60,-60]}),se("dClock",()=>sp(80,-58,5857653,39)),n("water","水公园",168,-133,4,"风景","一期教学区和生活区之间的狭长水面。树木沿岸排列，水里可以看到荷叶。",{rank:3,angle:.35,size:171,entry:[204,-127]}),mr("water",168,-140,44,131,1.21),Ps(167,-111,32,70),Ps(170,-181,31,35,22),n("dFood","学生食堂",241,-129,20,"生活","从教学区向东，穿过水公园一侧的道路便来到一期学生生活区。",{rank:2,size:119,angle:.411,entry:[242,-97],alias:"一期食堂"}),se("dFood",()=>{fe(244,-127,50,34,4,"white",0,{band:!0,edge:1}),sp(215,-124,11952702,28)}),n("dDorm","一期学生宿舍",282,-220,24,"生活","宿舍分布在食堂周围，西边是球场和水公园。",{rank:4,size:166,entry:[280,-205],alias:"一期学生公寓"}),se("dDorm",()=>{for(let e of[243,315])for(let t of[-285,-251,-209,-182,-76,-50])fe(e,t,43,14,5,"white",.05,{edge:1,r:2.19,roof:8290683,band:!0});for(let e of[-145,-117])fe(314,e,43,15,6,"buff",0,{edge:1,band:!0})});for(let e of[159,183])for(let t of[-280,-249])zn(e,t,18,28,t===-249);n("material","材料大楼",-327,-234,29,"教学","校区西北侧的教学科研楼，沿路向东可以走到生化楼。",{rank:2,size:151,entry:[-293,-237],alias:"材料与化学化工学部"}),se("material",()=>{for(let e of[-290,-263,-224,-197,-170])fe(-326,e,41,13,5,"buff",0,{horizontal:!0,edge:1});for(let e of[-276,-198])fe(-350,e,e===-276?34:63,10,5,"rose",we,{tall:!0})}),n("bio","生化楼",-113,-228,26,"教学","成排的楼翼连在主楼上。向东穿过中轴绿地就是图书馆。",{rank:3,size:160,entry:[-60,-225],alias:"生物 化学"}),se("bio",()=>{for(let e of[-290,-263,-222,-192,-169])fe(-111,e,67,14,5,"white",0,{edge:2,band:!0,horizontal:!0});for(let e of[-276,-198])fe(-79,e,e===-276?32:60,13,6,"buff",-we,{pier:!0})}),n("art","艺术学院",-106,3,25,"教学","沿文景路一侧，错落的教学楼和小院组成了艺术学院。",{rank:2,size:132,angle:.71,entry:[-61,0]}),se("art",()=>{An(-110,0,56,58,4,"white",.21,{wing:12}),fe(-80,6,40,12,6,"aqua",-.78,{band:!0,edge:1})}),n("publicAff","政治与公共管理学院",-111,-100,24,"教学","位于艺术学院以北，隔着中轴草坪可以看到公教楼群。",{rank:4,short:"公共管理学院",size:132,entry:[-110,-54]}),se("publicAff",()=>An(-109,-104,69,62,5,"ivory",0,{wing:16,u:!0,horizontal:!0,edge:1})),n("piano","琴房",-182,23,9,"生活","小小的白色琴房散落在绿地上，顺着弯曲的小径排开。",{rank:3,size:110,angle:-.35,alias:"音乐 小白屋",entry:[-159,19]}),se("piano",()=>{for(let e=0;e<5;e++)for(let t of te){let i=t*.81+e*.41;co(-185+Ce(i)*12,1+e*10.2,7.4,6.2,i*.46,"tile",si,1)}}),n("dSouth","一期南门",60,30,6,"校门","文景路旁的入口，对面是独墅湖二期。",{rank:3,size:125,entry:[60,31]}),se("dSouth",()=>Bi(60,21,.177,27));for(let e of te){pe(e*39,-148,e*39,-62,7.46,13,[.82,.91,.942,.966]),pe(e*50,-292,e*50,-251,7.5,12,[.62,.4,.86]),pe(e*51,-151,e*51,-57,8.81,12,[.21,.41,.53,.72]);for(let t of[-148,-123,-99,-75])Lc(e*41,t,-e*we),Xr(e*45,t);zs(e*26,-284,20,3.2,22),zs(e*26,-260,20,3,22);for(let t of[-310,-293,-276,-259,-241,-224,-207,-190,-173])Xr(e*54,t)}fe(-183,-201,28,47,4,"aqua",0,{band:!0}),An(-248,-266,61,52,5,"aqua",0,{u:!0,tall:!0});for(let e of[-227,-187])fe(-246,e,51,14,4,"buff",.14,{edge:1});An(-309,44,63,65,4,"cream",we,{u:!0});for(let e of[-343,-321])zn(e,-86,17,31,!0);for(let e=0;e<3;e++)fe(107,-50+e*17,37,11,4,"white",0,{edge:1});pe(199,-213,198,-59,10,12,[.12,.24,.56,.66]),pe(147,-207,147,-72,10,13,[.14,.28,.77]),Ie(-349,-291,-67,-60,203,8,15),Ie(-356,-130,-227,60,168,8,15),Ie(-198,-126,-163,-18,42,8,16),Ie(70,-297,339,-47,238,6,13),Ie(-64,-299,57,-250,36,6,9)}function v_(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"独墅湖 · 二期",...l});n("dGate2","二期北门",-117,84,7,"校门","隔着文景路与一期相望。由此向南进入二期的教学区。",{rank:2,angle:at+.12,size:123,entry:[-117,84]}),se("dGate2",()=>Bi(-117,84,at+.177,33)),n("liberal","文综楼",-269,194,25,"教学","二期西侧的文科综合楼组团，靠近传媒学院和文学院。",{rank:1,angle:-.71,size:143,entry:[-268,226],alias:"文科综合楼 1001 1002 1003 1004"}),se("liberal",()=>{for(let e of[164,184,204])fe(-271,e,68,12,5,"rose",.051,{band:!0,edge:1});fe(-303,184,47,12,5,"red",we,{band:!0})}),n("literature","文学院",-172,151,21,"教学","院落朝向绿地，从二期北门往西南走就能找到。",{rank:3,size:113,entry:[-117,145]}),se("literature",()=>An(-166,150,59,43,4,"red",.13,{wing:11,edge:1,r:3.41,roof:7950924})),n("media","传媒学院",-176,198,23,"教学","在二期文科楼群内，西侧是文综楼，东面可以去药学院。",{rank:4,size:94,entry:[-177,221]}),se("media",()=>fe(-173,196,59,19,5,"cream",-.038,{edge:1,tall:!0})),n("pharm","药学院",-65,111,21,"教学","在二期北面，邻近文景路，院内围出一片绿色的草地。",{rank:2,size:133,angle:-.34,entry:[-65,155]}),se("pharm",()=>An(-63,114,75,46,4,"red",0,{u:!0,wing:13,r:4,roof:7623760,edge:1,tall:!0})),n("goldschool","金螳螂建筑与城市环境学院",54,97,22,"教学","二期教学区里，靠近文体中心的一组院落。",{rank:2,short:"金螳螂学院",size:145,angle:-.74,entry:[119,114],alias:"建筑学院"}),se("goldschool",()=>{An(55,102,68,48,4,"white",.042,{wing:11,u:!0,edge:1,tall:!0}),fe(54,68,64,11,4,"brown",.063,{edge:1})}),n("arena","文体中心",184,86,32,"运动","浅色的圆角长方形外壳架在红色基座上，面前是一段宽广的室外台阶。",{rank:0,size:174,angle:.641,elev:.586,alias:"二期体育馆 体育中心",entry:[183,149]}),Ct("arena",184,86,0,g_),n("sports","公共体育馆",271,48,17,"运动","二期体育区在学生宿舍附近，室内球馆和室外网球场相邻。",{rank:3,size:117,angle:.57,entry:[271,81]}),se("sports",()=>fe(272,48,48,41,3,"red",0,{F:5.5,edge:1,band:!0,tall:!0,roof:8689314}));for(let e of[252,271,292])for(let t of[99,131])zn(e,t,16,28,t===131);n("dCanteen","五六食堂",333,110,22,"生活","在二期东侧的学生生活区里，球场和宿舍楼之间。",{rank:3,size:106,entry:[310,108],alias:"二期食堂"}),se("dCanteen",()=>fe(336,110,31,36,4,"rose",0,{edge:1,band:!0})),n("seven","七八食堂",176,168,16,"生活","在文体中心的南面，向南走就能进入学生公寓区。",{rank:3,size:115,entry:[176,149]}),se("seven",()=>{fe(174,168,66,24,3,"white",.05,{r:3.96,roof:12671564,band:!0})}),n("southDorm","二期学生公寓",258,218,26,"生活","南面几排宿舍沿着校园道路展开，向北可到食堂和体育场馆。",{rank:2,size:175,entry:[238,220],alias:"学生宿舍"}),se("southDorm",()=>{for(let e of[171,268,335])for(let t of[205,232])fe(e,t,e===171?73:e===268?50:37,14,5,"white",.032,{edge:2,band:!0,horizontal:!0});for(let e of[13,38,62])fe(335,e,39,15,5,"white",.044,{edge:2,band:!0,horizontal:!0})}),n("dEast","二期东门",363,149,6,"校门","从生活区东侧进入二期，向西经过球场、文体中心。",{rank:3,size:116,angle:1.23,entry:[362,149]}),se("dEast",()=>Bi(365,149,we,28));for(let e of[-298,-237,-163])fe(e,267,38,42,7,"white",0,{edge:1,horizontal:!0,band:!0});for(let e of[174,196])fe(58,e-3,72,10,4,"brown",.072,{band:!0});for(let e of[-91,-28])for(let t of[173,197])fe(e,t,e<-40?41:26,10,4,"cream",.048,{edge:1});for(let e of[-201,-130])zn(e,268,16,28,!0);xt(57,232,92,41,"#9ac55d",.08,5);for(let e=-1;e<=1;e++)va(32,229+9*e,86,226+9*e,2,2);pe(-333,334,180,288,10.1,11,[.34,.23,.63,.78,.14]),Ie(-354,133,-334,302,75,7,13),Ie(72,69,115,186,48,6,12),pe(-332,131,-332,306,9.4,13),pe(-329,319,353,264,10,13,[.07,.23,.41,.48,.669,.81]),pe(-299,234,-112,226,9,11),pe(373,8,373,247,10,11),pe(-110,88,-110,294,8.9,12,[.137,.266,.41,.53,.68,.941]),pe(110,56,110,251,8.76,13,[.11,.24,.33,.45,.71,.81]),pe(229,32,229,239,9.7,11,[.21,.35,.64,.86]),pe(103,209,-109,221,9,12,[.17,.58,.73,.96]),Ie(-319,135,-126,299,150,8,14),Ie(-104,226,70,266,76,6,11),Ie(-90,80,108,154,75,7,14),Ie(128,38,357,245,114,6,12),kn(-305,300,330,245,27)}function y_(){yn(0,-5,76,71);let n=16118760;for(let e=0;e<4;e++){let t=1+e*5.65;mi(0,-8,t,34.3,14,5.82,13948619,0,30,we,at*3/2),mi(0,-8,t+.8,40.4,2.44,4.37,3756903,3,36,we,at*3/2);for(let i=0;i<38;i++){let r=we+i*(at/37);_(Ce(r)*41.67,-8+Ne(r)*41.67,t,1.21,1.89,6.44,n,6,0,r)}}mi(0,-8,24.12,34.4,16.18,1.28,n,6,32,we,at*3/2),mi(0,-8,25.4,34.4,14.86,.5,5596010,5,32,we,at*3/2);for(let e of te){ze(e*32.8,14,0,()=>pn(15.28,45,5,"white",{F:5.39,tall:!0,edge:1,horizontal:!0,door:-1})),_(e*27,33.2,0,18.27,13.8,30.4,n);for(let t=0;t<3;t++)_(e*(18.5+t*2),40.19,3.5,1.4,.47,23.71,Ln,3,Ke())}_(0,9,0,63,25,29.21,n),_(0,9,29.19,64,26,1.37,5071470,5),_(0,28,0,40,17.82,26.61,4283500);for(let e=-3;e<=3;e++)for(let t=0;t<4;t++)_(e*5,37,4+t*4.77,4.74,1.3,4.52,4813184,3,Ke());for(let e of[-3,-1,1,3])_(e*5.46,38.12,2,1.99,3.66,24.49,n);_(0,35.27,23.12,58,10.98,6.62,n),_(0,33.36,29.61,59,14.9,1.18,13095883,6);for(let e=-9;e<=9;e++)_(e*2.59,36,30.7,1.46,8.96,2.39,7702420,5);for(let e=-1;e<=1;e++)_(e*8.58,40.84,25.42,3.83,.57,2.33,13802551);Oi(0,39.86,28,3.84,0,9),_(0,45,0,18,7,4.22,Xt,6)}function ao(n,e,t,i,r=4){ze(n,e,0,()=>{pn(t,i,r,"tile",{edge:0,F:4.51,r:5.45,tall:!0,hip:.055,G:4.3,detail:!0});let s=4.51*r;for(let a of te)ze(a*t*.502,0,we*a,()=>{for(let o=0;o<5;o++)_(0,.19,s+.31+o,i*(1-o*.2),.66,1.23,16315623);_(0,.62,s+.97,3.17,.53,1.42,5003364,3,.72);for(let o of te)_(o*(i/2-.81),.33,.3,1.63,.96,s+.62,In)})})}function xu(n,e,t,i=73,r=88,s=4){let a=r/(t-1);for(let o=0;o<t;o++)ao(n,e-r/2+o*a,i,18.7,s);for(let o of te){fe(n+o*(i/2-6),e,r-18,11,2,"aqua",we,{F:4.1,band:!0,bare:!0,edge:1,horizontal:!0,door:-1});for(let l=0;l<t-1;l++){let c=e-r/2+l*a+a/2,h=n+o*i/2;_(h,c,0,3,10.4,9.36,14737624),_(h+o*1.47,c,.63,.73,8.6,8,Ln,3,.9)}}}function M_(){for(let n of te){_(n*13,0,0,6.4,4.7,10.7,In),_(n*13,0,0,2.69,5.32,9,6780284),_(n*21,0,0,10.1,4.32,6.8,qt),_(n*21,0,6.62,10.8,5.11,.94,4412252,5);for(let e=0;e<6;e++)_(n*(1.53+e*2.69),1.6,12-e*.61,3.25,2.6,.91,zu,5)}_(0,0,10.49,34.6,5.61,2.77,In),_(0,0,13.21,35,5.84,.5,13027003,5);for(let n=-1.5;n<=1.5;n++)_(n*3.4,2.87,11.16,2.12,.5,1.4,4345941)}function b_(){Wc(2,{cx:-1,cz:2,radius:465,texSize:700,area:"阳澄湖",scale:1.23}),Gc([[-339,-175],[-304,-228],[-171,-248],[201,-286],[303,-290],[337,200],[320,238],[108,265],[-295,281],[-333,253]]),On([[-323,-244],[-300,-176],[-303,-101],[-310,-20],[-309,110],[-300,309]],27),On([[42,-300],[39,-220],[26,-173],[23,-130],[48,-100],[57,-78],[95,-64],[132,-33],[128,27],[105,60],[122,108],[155,135],[189,145],[224,164],[247,197],[249,279]],20),On([[24,-114],[-22,-113],[-40,-97],[-34,-92],[-35,-118],[-60,-134]],15,!0),Gr(109,-14,109,101,47),Gr(-91,-133,108,31,15),On([[260,48],[239,61],[162,87],[119,96]],12,!0),Gr(239,58,100,92,42),Ps(-83,-134,88,24,87),Ps(120,-17,73,74,55),Ps(239,58,91,82,53),St(-67,-6,79,47),St(-207,-7,69,48),St(14,-5,84,112),St(142,-198,67,33),he(-6,-339,4,12,1),he(-28,-191,15,5.8),he(17,-188,12,6.42),Ee(-211,-199,106,9,1),Ee(-272,-184,237,6,1),Ee(-54,-201,104,7.53,1),he(-188,-273,-26,7,1),zt([[-26,-188],[32,-232],[278,-245]],7.2,1),zt([[1,-6],[1,-107],[40,-115],[135,-117],[204,-117],[279,-132]],6.43,1),Ee(202,-239,-116,8,1),Ee(148,-185,-117,4.78),zt([[278,-245],[282,-138],[298,-55],[299,161],[294,218],[93,236],[-274,242]],8.8,1),zt([[-272,104],[-56,104],[7,105],[116,112],[165,99],[205,7],[203,-117]],9,1),he(185,-272,163,6.32,1),he(145,-130,98,5.45),Ee(-143,103,239,6,1),Ee(-63,104,237,6.5),Ee(94,112,234,6,1),zt([[2,104],[3,47],[32,39]],5),zt([[117,113],[162,185],[198,227]],6.4),Ee(-194,-188,-30,5.1),Ee(-185,17,104,4.6),he(-151,-184,-55,4.4),he(-186,39,202,5.6),zt([[-290,-179],[-279,-210],[-42,-226],[-25,-190]],5.8),Xc();for(let n of[-211,-53,1])_a(n,-6,11);for(let n of[-143,-63,93])_a(n,105,8);for(let[n,e,t,i]of[[-306,-6,0,34],[119,108,0,33],[57,-117,0,28],[28,-116,0,0]])if(n!==28)for(let r of te)ze(n,e,t,()=>{_(0,r*6.3,.05,i,1.11,1.28,Xt,6);for(let s=-3;s<=3;s++)_(i*s/6,6.32*r,0,1.24,1.31,2.31,Xt,6)});S_();for(let n of[-14,2])pe(-276,n,-214,n,6,13,[.18,.33,.51,.63,.78]),pe(-185,n,-99,n,9.8,13,[.2,.37,.68,.83]);for(let n of[-18,7])va(-260,n,-213,n,2.48,1.72);for(let n of[-19,7])zs(-87,n,37,4,52);kn(-272,-15,-9,-15,24),kn(-211,96,86,99,30),pe(-285,-176,-281,234,7.3,14,[.07,.2,.29,.42,.71]),pe(-201,-183,-201,96,9.1,13,[.1,.34,.68,.73,.82]),pe(-47,-174,-47,95,9.3,12,[.2,.38,.48,.66,.72],{strict:!0}),pe(303,-198,317,201,10,15,[.13,.24,.41,.87]),pe(-275,256,265,235,9,14,[.1,.26,.39,.52,.7,.82]),pe(205,-115,212,41,10.1,12,[.18,.36,.65,.86]),Ie(-280,-188,18,-45,191,8,16),Ie(-238,34,-77,99,72,7,14),Ie(-263,119,152,228,148,6,12),Ie(-226,-214,249,-139,155,8,17),Ie(80,-121,277,3,128,9,16),Ie(133,13,285,209,274,8,17,[.12,.23,.33,.47,.56,.65,.81,.91]),Ie(-44,54,100,97,100,7,13),Ie(3,-232,164,-192,31,7,12),Ie(-254,-224,-29,-185,58,7,15),Ie(-29,-196,-10,-128,24,8,13),Ie(0,-95,78,-66,30,7,12),Ie(147,-232,279,-144,75,6,12),Ie(107,-258,291,-252,46,7,13),Ie(17,-212,153,-198,28,8,12);for(let n=0;n<6;n++)pe(22+n*12,192,23+n*12,225,8,9,[.12,.36,.61]);pe(-286,-202,279,-259,11,12,[.14,.29,.38,.41,.63,.8],{strict:!0})}function S_(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"阳澄湖",...l});n("yGate","济学路校门",-280,-6,15,"校门","先过水，再穿过白色的校门。笔直的林荫道一直通到图书馆前。",{rank:0,short:"校门",size:128,angle:-1.78,elev:.35,alias:"济学路8号 正门 西门",entry:[-280,-6]}),Ct("yGate",-281,-6,-we,M_),n("avenue","林荫大道",-167,-5,10,"风景","树影沿着校门到图书馆的中轴展开，两侧是白墙深色屋顶的教学楼。",{rank:2,size:213,angle:-1.52,elev:.291,entry:[-167,-6]}),mr("avenue",-147,-6,124,15,1),n("ylib","阳澄湖校区图书馆",49,-6,35,"教学","正面是高挑的白色门厅，背后则是一圈临水的弧形阅览空间。转到湖面这一侧就能看清。",{short:"图书馆",rank:0,angle:2.21,size:171,elev:.61,entry:[1,-6]}),Ct("ylib",49,-6,-we,y_),n("yMain","行政楼",-243,-86,26,"教学","从校门向里走，左手边是围合成院的行政办公楼。",{rank:2,size:126,angle:-.68,entry:[-242,-6]}),se("yMain",()=>xu(-242,-84,2,43,58,4)),n("yOne","第一教学楼",-129,-76,25,"教学","三幢白色教学楼平行展开，靠水一侧可以同时看见三个坡屋顶。",{rank:1,angle:.64,size:161,alias:"一教 1A 1B 1C",entry:[-126,-28]}),se("yOne",()=>xu(-123,-76,3,96,67.5,4)),n("yTwo","第二教学楼",-124,61,24,"教学","林荫大道南侧的两幢教学楼由短廊相连，再往南就是食堂。",{rank:1,size:157,angle:-.74,alias:"二教 2A 2B",entry:[-129,17]}),se("yTwo",()=>xu(-124,60,2,96,42,4)),n("traffic","交通大楼",100,-210,24,"教学","北部的教学科研楼群，向西经过水边绿地可以走到主教学区。",{rank:1,size:153,angle:.82,alias:"轨道交通学院",entry:[102,-186]}),se("traffic",()=>{ao(95,-214,72,21),ao(56,-155,46,17),fe(75,-141,14,19,3,"white",0,{band:!0}),Zi(52,-144,0,14,5,5139574),Zi(52,-144,5,15,1.21,qt,5)}),n("metal","冶金楼",174,-211,23,"教学","位于北侧的实验楼群，向南可达机电学院实验楼。",{rank:3,size:97,entry:[174,-186]}),se("metal",()=>An(176,-212,35,36,4,"tile",0,{r:4.11,wing:9.52})),n("machine","机电学院实验楼",149,-148,23,"教学","隔着绿地与图书馆相邻，东侧是工程训练中心。",{short:"机电实验楼",rank:2,size:131,angle:.56,entry:[148,-117]}),se("machine",()=>{ao(117,-159,42,22),ao(176,-149,36,21),fe(174,-169,31,11,4,"tile",0,{r:3})}),n("robot","机器人与微系统研究中心",243,-221,24,"教学","校区东北角，和工程训练中心分布在同一条校园道路旁。",{short:"机器人研究中心",rank:3,size:125,angle:-.42,entry:[202,-215]}),se("robot",()=>fe(241,-216,51,30,5,"white",0,{edge:1,tall:!0,r:4.15,roof:si})),n("train","工程训练中心",242,-165,15,"教学","靠近东侧林地的长条形建筑，向北可以到机器人与微系统研究中心。",{rank:2,size:124,angle:.76,entry:[202,-165]}),se("train",()=>{for(let e of[224,254])fe(e,-162,47,21,2,"tile",we,{F:5.84,r:4.73,band:!0,hip:.13})}),n("yField","田径场",-231,161,4,"运动","西南侧的田径场与宿舍区相邻。向北沿路走，沿途还有几片球场。",{rank:1,size:183,elev:.992,angle:-.44,alias:"操场 足球场",entry:[-211,104]}),se("yField",()=>qc(-233,160,58,112,0,-1)),mr("yField",-233,160,60,111,1);for(let e of[-250,-225])for(let t of[36,78])zn(e,t,19,35,t===36);n("yC1","第一食堂",-173,141,16,"生活","在第二教学楼以南，球场和学生生活区之间。",{rank:2,size:116,alias:"一食堂 一餐",entry:[-143,138]}),se("yC1",()=>fe(-170,140,37,41,3,"ivory",.12,{F:4.53,band:!0,edge:1})),n("yC2","第二食堂",140,163,16,"生活","第二食堂靠近东南侧林地，周围有学生宿舍和生活配套。",{rank:2,size:114,alias:"二食堂 二餐",entry:[153,177]}),se("yC2",()=>{fe(128,167,38,22,3,"tile",.27,{F:4.52,r:3.21,band:!0}),fe(119,151,25,14,3,"tile",-.63,{r:2.33})}),n("yDorm","学生宿舍",-69,207,25,"生活","沿着南侧道路分布的公寓楼，北面是食堂和教学区。",{rank:2,size:165,alias:"学生公寓 生活区",entry:[-63,212]}),se("yDorm",()=>{for(let e of[-174,-105,-24])fe(e,211,e===-174?38:56,19,5,"tile",0,{r:4.78,band:!0,horizontal:!0});for(let e of[-104,-22,47])for(let t of[125,164])fe(e,t,53,17,5,"tile",0,{r:4.8,band:!0,horizontal:!0})}),n("yLake","湖畔林地",235,58,3,"风景","沿东侧的小路漫步，越过水道，能看到成片的树和点点荷叶。",{rank:4,angle:.66,size:156,entry:[192,42]}),mr("yLake",239,58,86,88,.62);for(let e of[-242,-170,-123])zn(e,-168,20,26);for(let e=0;e<5;e++)Lc(-199+e*34,-19,0),Lc(-196+e*34,7,at);for(let[e,t]of[[177,72],[251,115]])ze(e,t,0,()=>{for(let i of te)for(let r of te)_(i*4.21,r*4.21,0,.91,.91,7.6,Os);_(0,0,0,11,11,1,Xt),Dc(14,14,7.24,4.2)})}function ap(n,e){ze(n,e,we,()=>{yn(0,0,31,36),_(0,0,0,30,35,62.45,2253194,3,.21);for(let t=0;t<12;t++){let i=t*5.13;_(0,0,i,32.66,37,.85,13818581,6);for(let r of te)_(0,r*17.72,i+1,1.33,1.35,4.38,15130836),_(15.22*r,0,i+1,1.41,1.37,4.38,13031895);yr(30,35,r=>{for(let s=-3;s<=3;s++)_(r*.133*s,.18,i+1.09,r*.108,.46,3.86,Ft([4358044,4427690,5086130,3768996]),3,Ke());_(0,.63,i+.78,1.34,1.41,4.58,14344407)})}_(0,0,62,32.51,37.35,1.43,14937316,5),Hu(30,35,63.4,6452611);for(let t of te)_(t*11,0,64.16,4.62,28.45,1.46,5463401,5)})}function Pi(n,e,t,i,r=6,s=0,a=!0){ze(n,e,s,()=>{let o=a?2572114:5339010;yn(0,0,t,i),_(0,0,0,t-.81,i-.81,r*4.65,o);for(let l=0;l<r;l++){let c=l*4.65,h=l<2?0:l<4?2.59:-1.25;ze(h,0,0,()=>{if(_(0,0,c+.74,t,i,4,l%3?3295320:o),_(0,0,c+.19,t+3.47,i+3.51,1.19,a?13947847:15986662,6),yr(t,i,f=>{let u=et(f/4.1);for(let p=0;p<u;p++)_(((p+.5)/u-.5)*f,.38,c+1.32,f/u-.41,.88,2.64,Ft([2646135,2380137,3698300]),3,Ke());_(0,.19,c+3.98,f+1.58,1.91,.78,3032147)}),l===r-1){Hu(t+1.95,i+2.7,c+4.73,8358024),_(t*.21,0,c+5.12,t*.43,i*.69,3.4,3429219,3,.25),_(t*.21,0,c+8.43,t*.43+2,i*.69+2,.71,a?14080464:8626344,5);for(let f=0;f<3;f++)_(t*.21+(f-1)*t*.104,0,c+9.12,t*.083,i*.36,.62,6521226,5)}})}for(let l of te)_(l*t*.09,l*(i*.5+1),r*2.28,5.26,2.81,r*2.31,12343870,6),_(l*t*.09,l*(i*.5+2.39),r*2.27,3.16,1.14,r*2.33,14385746,6);_o(10,4.91,qt,Ln)})}function wu(n,e=15,t=10,i=15854296){let r=n/e;_(0,0,t,n+1,10.33,1.52,i,6),_(0,0,t+1.51,n+.42,9.85,.45,7964561,5),_(0,0,0,n,9.53,.47,13879223,6);for(let s=0;s<=e;s++){let a=(s-e*.5)*r;for(let o of te)_(a,o*4.04,0,1.64,1.67,t,i),_(a,o*4.04,0,1.9,1.87,1.23,12749164),s!==e&&qr(a+r/2,o*4.04,0,r-1.63,1.71,t,i)}}function T_(){let n=9655104;pn(47,20,2,[10050375,12080697,8865328,4210498,15322782],{F:5.72,r:3.14,edge:1}),_(0,10,0,11.26,11.96,30,n);for(let e of[2,7,13,21,27,29])_(0,10,e,11.79,12.36,.53,14793089);_(0,10,29.53,11.61,12.31,11,12804931),ze(0,10,0,()=>yr(11.63,12.3,e=>{for(let t of[-1,0,1])ei(t*2.63,.12,25,1.68,6.12,12542529,5453361,!1,!1);Gu(0,.26,35.1,3.52,4209722);for(let t=0;t<3;t++)_(0,.12,3+t*8,1.51,.31,3.46,4015434,3,Ke())})),_(0,10,40,12.51,13.2,1,Xt,5),_(0,10,41,11.85,12.73,1.68,Fs,5),_(0,16,.31,3.82,.71,6.31,4731177)}function w_(){Wc(3,{cx:22,cz:0,radius:524,texSize:794,area:"未来校区",scale:1.32}),Gc([[-312,-305],[-157,-351],[-36,-361],[112,-320],[225,-251],[303,-254],[332,-216],[358,275],[316,337],[47,359],[-89,336],[-112,225],[-251,196],[-306,145]]),On([[301,-288],[321,-139],[335,91],[342,342]],46),On([[-325,-343],[-144,-321],[8,-328],[86,-290],[111,-257],[41,-208],[30,-157],[76,-92],[88,-24],[99,119],[123,165],[113,197],[17,201],[-153,188],[-322,162]],18.6),On([[85,-287],[174,-248],[225,-267],[260,-303]],17,!0),Gr(-49,-220,69,59,27),Ps(-49,-220,62,50),On([[-258,-148],[-274,-136],[-274,94],[-257,149],[-225,175],[-178,186]],9,!0),St(264,1,54,191),St(168,0,49,103),St(207,0,93,115),xt(215,-27,71,44,"#92c443"),xt(215,27,71,44,"#92c443"),St(-107,2,152,161),xt(-106,0,123,126,"#a0c85d");for(let n=0;n<8;n++)xt(-158+15*n,2,6,123,"#a3ce6c");St(-97,166,126,41),St(154,278,62,75),Ee(289,-228,302,13,2),zt([[305,0],[289,0],[116,0],[63,0],[20,0],[-30,0],[-108,0],[-171,0],[-242,0],[-270,0]],7.4),he(-54,126,289,5.4),he(54,127,289,5.4),Ee(127,-222,155,8.6,1),Ee(268,-224,120,6.5,1),he(-109,112,289,8.1,1),he(-225,134,289,6),Ee(185,-225,-109,6.26),Ee(244,-225,-109,5.81),he(-169,127,289,5.89),he(117,116,289,8,1),he(175,126,289,5.1),Ee(212,171,298,6.72),Ee(126,114,311,8,1),he(240,6,212,6.45),zt([[289,302],[126,311],[5,315],[-65,291],[-82,165],[-97,119],[-101,75],[-101,-66],[-96,-144],[-110,-187],[-117,-309]],10,1),zt([[-119,-309],[-277,-286],[-283,-187],[-262,-153],[-260,114],[-229,143],[-84,156],[70,164],[127,165]],7.4,1),zt([[-260,-152],[-109,-152],[25,-148],[89,-61],[109,116],[128,155]],7.6,1),he(-66,-260,83,6.5,1),he(76,-260,103,6.5,1),Ee(-179,-143,145,7),Ee(-23,-143,152,7),Ee(56,-87,161,6.2),Ee(-135,-286,-162,5),he(-228,-278,-111,5),he(-186,-282,-116,6.2),zt([[-113,-180],[-60,-171],[-12,-171],[10,-218],[1,-275],[-84,-253],[-112,-206]],4),he(138,126,214,4.3),Ee(215,116,173,4.4),Xc();for(let n of[-110,0,117,175])_a(289,n,10,we);for(let n of te)_(96,n*5.21,0,24,.88,1.44,In,6),_(-78+n*6.22,195,0,.88,28,1.66,In,6);E_(),A_(),pe(300,-207,309,277,8.52,12,[.18,.36,.42,.58,.77]),pe(-294,-285,-287,128,9.77,12,[.1,.3,.67,.76]),pe(-251,160,-78,179,9.7,13,[.23,.38,.48,.74,.83]),pe(-250,-162,-110,-162,9.7,13,[.26,.35,.44,.72,.76]),pe(-157,-340,-59,-343,9.5,14),Ie(-246,-139,28,132,166,7,14),Ie(-272,-279,-140,-166,98,7,12),Ie(-114,-293,47,-164,153,8,15),Ie(90,-230,278,-119,139,7,13),Ie(8,220,283,295,106,6,12),Ie(121,114,282,183,49,6,11),Ie(36,-98,81,147,93,6,13),Ie(-72,315,256,329,55,7,13),Ie(-89,212,-16,293,60,7,13),Ie(-55,245,32,300,28,7,11),Ie(38,53,152,135,36,6,11),Ie(-190,105,-71,145,24,7,13),pe(-129,-317,15,-308,9,13),pe(59,179,103,179,9,11),pe(-250,132,-204,152,8.66,11),pe(-130,172,66,180,8,10),kn(281,-197,281,278,34),kn(-251,5,61,5,29),kn(-83,172,76,170,26)}function E_(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"未来 · 东侧",...l});n("fGate","东门",291,0,5,"校门","运河一侧的主入口。穿过两片草坪之间的东吴门，便能看见长拱廊与双塔。",{rank:0,angle:1.69,elev:.46,size:154,alias:"未来校区东门 久泳西路1号 校门",entry:[290,0]}),se("fGate",()=>{Bi(295,0,we,38);for(let e of te)zs(280,e*16,4,14,34)}),n("fArch","东吴门",247,0,20,"校门","白色门楼的中央拱洞正对两栋玻璃塔楼之间的空隙，老校园的轮廓在这里重现。",{rank:1,angle:we-.14,elev:.22,size:84,entry:[247,0]}),Ct("fArch",247,0,we,()=>Wu()),n("futureCenter","未来科创中心",143,-29,69,"教学","双塔中靠北的一座，蓝色玻璃和层层水平挑檐构成它的立面。",{rank:0,angle:1.088,elev:.41,size:186,alias:"双塔 双子楼 未来科学与工程学院",entry:[127,-26]}),n("innov","国际创新中心",143,29,69,"教学","拱廊后的另一座高楼，与未来科创中心南北相对。沿着长廊，能看到前方的草坪和运河。",{rank:1,size:174,angle:1.982,elev:.432,alias:"双塔 双子楼",entry:[127,27]}),se("futureCenter",()=>ap(148,-28)),se("innov",()=>ap(148,28)),n("arcade","长拱廊",175,0,14,"风景","一连串浅色拱洞横跨双塔前方，把教学中心和学术交流中心连在一起。",{rank:3,angle:1.13,elev:.25,size:153,alias:"连廊",entry:[175,0]}),Ct("arcade",175,0,we,()=>wu(120,17,10.56)),n("exchange","学术交流中心",221,-82,37,"教学","草坪北侧的水平楼翼逐层向外挑出，砖红色竖带穿插在深色玻璃间。",{rank:1,size:164,angle:1.015,entry:[221,-54]}),n("teach","教学中心",221,81,39,"教学","和学术交流中心分立在草坪南、北两端。透过走廊可以远望双塔。",{rank:1,size:161,angle:1.99,entry:[221,54]}),se("exchange",()=>Pi(220,-81,79,33,6)),se("teach",()=>Pi(220,81,79,33,6,at)),n("fGym","体育馆",250,145,20,"运动","运动场北侧的低矮场馆。转动视角能看见深色檐线一层层探出。",{rank:1,size:121,angle:.88,entry:[250,175]}),se("fGym",()=>Pi(251,146,53,39,3)),n("fFood","学生食堂",168,154,17,"生活","连接学生公寓和运动区的餐厅，就在体育馆西面。",{rank:3,size:104,entry:[163,175],alias:"食堂 餐厅"}),se("fFood",()=>Pi(169,155,54,21,3,.06,!1)),n("fField","田径场",251,237,4,"运动","红色跑道与运河平行，站在场边向北看可以望见教学中心和双塔。",{rank:1,size:167,angle:.72,elev:.82,alias:"运动场 操场",entry:[212,237]}),se("fField",()=>qc(252,237,55,107,0,0)),mr("fField",252,237,55,107,.55),n("fdorm","学生公寓",164,273,27,"生活","靠近运动场的学生生活区，东西两排公寓之间有绿地和小路。",{rank:2,size:144,angle:.85,alias:"宿舍 一号公寓 二号公寓 三号公寓 1号 2号 3号",entry:[126,260]}),se("fdorm",()=>{for(let e of[148,186])fe(e,271,40,20,6,"white",we,{horizontal:!0,edge:1,band:!0});fe(159,217,44,24,6,"aqua",0,{horizontal:!0,edge:1,band:!0})}),n("fNewDorm","北侧学生公寓",209,-191,36,"生活","靠近校园东北角的一组公寓，外墙以白色为主，西边隔水望向校园另一侧。",{rank:2,size:166,angle:.82,alias:"四号 五号 六号 七号 4号 5号 6号 7号 宿舍",entry:[185,-194]}),se("fNewDorm",()=>{for(let e of[158,215])for(let t of[-197,-140])An(e,t,40,39,7,"white",0,{u:!0,edge:1,wing:11,tall:!0});for(let e of[-199,-141])fe(261,e,34,14,8,"white",we,{edge:1,band:!0})});for(let e of te){pe(185,e*9,236,e*9,8.2,9,[.17,.29,.45,.62]),pe(186,e*47,246,e*47,9.4,10,[.32,.56,.66,.83]);for(let t=0;t<3;t++)Xr(190+t*21,e*15);va(183,40*e,255,40*e,1.91,1.47)}for(let e of[140,156])zn(e,78,13,21,!0);zn(198,209,14,29,!0)}function A_(){let n=(e,t,i,r,s,a,o,l={})=>vr(e,t,i,r,s,a,o,{zone:"未来 · 西侧示意",...l});n("fLib","图书馆",-198,-36,28,"教学","西侧内院的西北角是图书馆。沿着院落的边走，可以到公共教学区和学术会议中心。",{rank:0,size:138,angle:.639,entry:[-179,-36]}),se("fLib",()=>Pi(-204,-34,48,36,5,-we,!1)),n("fStudy","公共教学区",-101,-103,31,"教学","教学楼沿着内院北边展开，楼前的步道通向中央草坪。",{rank:1,size:151,entry:[-116,-66]}),se("fStudy",()=>{Pi(-137,-96,54,34,5),Pi(-61,-96,51,34,5)}),n("fLab","公共实验区",-102,95,26,"教学","隔着中央草坪与公共教学区相对。楼翼中间留下了通向南面的通道。",{rank:2,size:155,angle:2.84,entry:[-89,76]}),se("fLab",()=>{for(let e of[-138,-58])Pi(e,100,54,31,5,at,!1)}),n("meeting","学术会议中心",-139,44,22,"教学","内院西南角的圆形建筑，与周围方正的长廊形成对照。",{rank:2,size:95,angle:.77,entry:[-142,76]}),Ct("meeting",-142,43,0,()=>{for(let e=0;e<3;e++)Zi(0,0,e*5,19,4.99,4482937,3,19),Zi(0,0,4.81+e*5,20,1.13,qt,5,21);Zi(0,0,16,17,1.34,12110284,5,21),Zi(0,0,17,8,1.18,6922929,5,12),yn(0,0,39,39)}),n("hallway","创发回廊",-33,27,12,"风景","长廊绕着校园中庭展开，把教学和实验楼串联起来。",{rank:3,angle:-1.14,size:219,elev:.76,entry:[-23,27]}),se("hallway",()=>{for(let e of te)ze(-101+e*68,1,we,()=>wu(116,15,7.65)),ze(-101,1+e*56,0,()=>wu(126,15,7.65))}),n("newClock","二期钟楼",24,139,44,"古建","新校区的砖色钟楼也有方塔与圆钟。与天赐庄钟楼相似的细节，留在了横向的砖带上。",{rank:1,short:"二期钟楼",size:123,angle:-.53,entry:[28,161],zone:"未来 · 位置示意"}),Ct("newClock",23,129,0,T_),n("fgate","南门",-68,294,7,"校门","校园南侧的入口，道路向北跨过校内水道，通往中庭。",{rank:1,size:151,angle:-.36,entry:[-65,291]}),se("fgate",()=>Bi(-64,290,0,31)),n("fStudent","学生活动中心",-163,-254,25,"生活","在西北侧的院落组团里，沿路向南可以走到食堂。",{rank:2,size:148,entry:[-135,-246]}),se("fStudent",()=>Pi(-169,-257,44,32,4));for(let[e,t]of[[-205,36],[-208,-113],[-207,115],[18,-98],[17,-39],[18,42]])Pi(e,t,43,29,4,0,!1);An(-231,-255,63,45,5,"white",.04,{u:!0,edge:1,band:!0}),Pi(-203,-206,83,24,3,0,!1);for(let e of[15,87])fe(e,275,39,28,6,"white",0,{band:!0,horizontal:!0});for(let e of[38,77,101])zn(e,220,17,28,e===101);pe(-157,-46,-38,-46,9.94,9,[.17,.42,.62,.74,.88]),pe(-167,-38,-167,20,9,10,[.35,.44,.71,.85]),pe(-53,-36,-53,47,9.8,11,[.14,.21,.51,.74]);for(let e of[-21,23])zs(-104,e,16,2,24)}var C_=["晴空","多云","下雨","飘雪","薄雾"],R_=[95,196,316,12],Eu=[1096,1138,1021,1034],un=510,tt=0,_i=!1,vi=!1,Np="",Fp=0,Op=0,ho=120,Yr=!1,bc=0,Di=.76,Sc=0,Ui,op=0,uo=!0,Bp=0;var ya=n=>String(n).padStart(2,"0"),zp=n=>ya(Ut(n/60)%24)+":"+ya(Ut(n)%60),Au=n=>[510,720,Eu[wt],1200][n],I_=()=>vi?Np:B2[wt];function P_(){let n=un;return n<305||n>Eu[wt]+38?3:n<622?0:n<Eu[wt]-76?1:2}function kp(n=!1){let e=new Date(Date.now()+288e5),t=e.getUTCMonth()+1;Np=ya(t)+"."+ya(e.getUTCDate()),Fp=Ut((Date.UTC(e.getUTCFullYear(),t-1,e.getUTCDate())-Date.UTC(e.getUTCFullYear(),0,0))/864e5),un=60*e.getUTCHours()+e.getUTCMinutes()+e.getUTCSeconds()/60;let i=wt;wt=t>=3&&t<=5?0:t>=6&&t<=8?1:t>=9&&t<=11?2:3,i!==wt&&Yr&&(tt=wt===3?3:0),Op=Date.now()}function ws(n,e,t){return et(Vt(n>>16,e>>16,t))<<16|et(Vt(n>>8&255,e>>8&255,t))<<8|et(Vt(n&255,e&255,t))}var zr=(n,e,t)=>bp(Wt((n-e)/(t-e),0,1));function Xu(){let n=vi?Fp:R_[wt],e=un/60,t=31.32*at/180,i=.4093*Ce((n-81)/365*Mi),r=(e-11.99)*at/12,s=-Ne(i)*Ce(r),a=Ce(t)*Ce(i)+Ne(t)*Ne(r)*Ne(i),o=Ce(t)*Ne(i)*Ne(r)-Ne(t)*Ce(i),l=nn(s,qe(.285,a*1.06+.16),o).normalize(),c=1-zr(a,-.233,.088),h=zr(a,-.26,-.038)*(1-zr(a,-.038,.42));a<0&&l.lerp(nn(-.42,.72,-.34),zr(a,.01,-.26)).normalize();let f=zr(a,.26,.885),u=Rs[0],p=Rs[1],g=Rs[2],x=Rs[3],m=tt===0?0:[0,.81,1,.61,.73][tt]*(.5+Di*.55),d=tt===2?[6587545,10468547,12768468]:tt===3?[10271437,13952490,15265002]:tt===4?[10468023,14214877,14738908]:[9219774,12965594,15066068],w=e<12?[13023186,16766651,16772287]:[9605061,16757661,16768650],M=[596545,1785704,3697283],T=[[10541538,16182238,16771278],[7915754,12972270,16119501],[10605791,14544090,16773062],[11128290,13887724,16774113]][wt].map((Z,W)=>{let Q=ws(Z,[7784682,12184565,15398873][W],f*.93),H=ws(ws(Q,w[W],h),d[W],m);return ws(H,M[W],c**1.27)}),y=h*(1-.75*m),I=nn(...u.ambient).lerp(nn(...p.ambient),f).lerp(nn(...g.ambient),y),V=nn(...u.direct).lerp(nn(...p.direct),f).lerp(nn(...g.direct),y);V.multiplyScalar(1-.72*m),I.lerp(nn(.809,.862,.921),m),I.lerp(nn(...x.ambient),c),V.lerp(nn(...x.direct),c),tt===2&&(I.multiply(nn(.89,.93,.956)),V.multiplyScalar(.96)),tt===4&&I.multiply(nn(1.012,1.014,.99)),wt===0&&I.multiply(nn(1.025,1,1.013));let F=ws(16776946,16768963,h);F=ws(F,tt===2?12309220:15922678,m),F=ws(F,9677775,c);let G=zr(a,.115,-.216);return Ui={v:l,av:I,dv:V,night:c,lights:G,tw:h,cloudy:m,c:T,cloud:F,dy:a,day:n,hr:e},Ui}function Kr(n=!0){Ac=P_(),Cc=tt===2,Xu(),Bp=tt===3?Oe(1,.65+.5*Di):wt===3?tt===2?.21:.58:0,At&&Rp(n),kt=!0,uo=!0,typeof Ls=="function"&&Ls()}function Vp(n){_i=!1,vi=!1,un=Au(n),Kr()}function L_(n){_i=!1,vi=!1,un=Wt(n,0,1439),Kr()}function Hp(n){let e=wt,t=!_i&&!vi&&on(un-Au(2))<1.5;wt=n,vi=!1,Yr||(n===3&&tt===0?tt=3:n!==3&&e===3&&tt===3&&(tt=0)),t&&(un=Au(2)),Kr()}function D_(n){tt=n,Yr=!1,Kr(!1)}function U_(n){let e=!1;if(vi&&Date.now()-Op>5e3){let t=un;kp(),e=Ut(t)!==Ut(un)}if(_i){let t=un;un=(un+n*1440/ho)%1440,(Ut(un)!==Ut(t)||performance.now()>op)&&(e=!0,op=performance.now()+130)}if(Yr&&(bc+=n,bc>=24)){bc=0;let t=wt===3?[0,1,3,4,0,3]:[0,1,2,4,0,1];Sc=(Sc+1)%t.length,tt=t[Sc],e=!0}e&&Kr()}var ti=(n,e)=>"rgba("+(n>>16)+","+(n>>8&255)+","+(n&255)+","+e+")",lp=[[-.052,.281,1.08,1.7],[.134,.171,.86,1.2],[.603,.097,.8,1.1],[.92,.303,1.01,1.43],[.016,.824,1.29,.82],[.792,.826,.77,1.14],[.931,.685,.63,1.51],[.19,.655,.46,.7],[.52,.863,.49,.53]];function Gp(n,e=Tp.getContext("2d")){let t=xe,i=Te,r=e,s=Ui||Xu(),a=Oe(1.38,qe(.64,Oe(i/1320,t/815))),o=s.night,l=r.createLinearGradient(i*.09,0,i*.77,t);l.addColorStop(0,gu(s.c[0])),l.addColorStop(.655,gu(s.c[1])),l.addColorStop(1,gu(s.c[2])),r.fillStyle=l,r.fillRect(0,0,i,t);function c(u,p,g,x,m){let d=r.createRadialGradient(u,p,0,u,p,g);d.addColorStop(0,ti(x,m)),d.addColorStop(1,ti(x,0)),r.fillStyle=d,r.fillRect(u-g,p-g,2*g,2*g)}if(s.tw>.3&&c(i*(s.hr>12?.179:.783),t*.416,i*.53,16767896,s.tw*.47),o>.04){let u=Ji;Ji=84319;for(let p=0;p<i*t/6e3;p++){let g=~~(Ke()*i),x=~~(Ke()*t),m=Ke(),d=m>.793?2:1;r.fillStyle=ti(16773832,o*(.52+.38*Ne(n*1.8+p*3))*(1-.87*s.cloudy)),r.fillRect(g,x,d,d),m>.953&&(r.fillRect(g-2,x,6,1),r.fillRect(g,x-3,1,7))}Ji=u}if((o>.54||s.tw>.495)&&s.cloudy<.67){let u=et(i*(s.hr<12&&o<.54?.805:.163)),p=et(t*(o>.54?.324:.468)),g=et((o>.54?25:36)*a*(dn()?.68:1)),x=qe(2,et(g/7)),m=(1-s.cloudy)*(o>.54?zr(o,.54,.98):zr(s.tw,.495,.86));c(u,p,g*4.7,o>.54?16775385:16766343,m*.35),r.fillStyle=ti(o>.54?16775109:16770722,m);for(let d=-7;d<=7;d++){let w=et(Ds(53-d*d)),M=o>.54?et(Ds(qe(0,40-(d+2)**2))):0,b=M?Oe(w,4-M):w;b>-w&&r.fillRect(u-w*x,p+d*x,(b+w)*x,x+.03)}}function h(u,p,g,x,m){let d=qe(3,et(g*8*a)),w=(b,L,C,R,E,T)=>{r.fillStyle=ti(E,m*T),r.fillRect(b*d,L*d,C*d,R*d)};r.save(),r.translate(Ut(u),Ut(p)),x%2&&r.scale(-1,1);let M=s.cloud;w(0,0,25,1,M,.71),w(3,-1,19,1,M,.73),w(5,-2,15,1,M,.76),w(6,-3,10,1,M,.78),w(7,-4,6,1,M,.79),w(9,-5,3,1,M,.81),x%3===0&&(w(16,-3,3,1,M,.7),w(2,-2,4,1,M,.76)),w(2,1,21,1,M,.51),w(8,2,11,1,M,.25),r.restore()}let f=(o>.7?.31:.775)*(dn()?.66:1);for(let u=0;u<lp.length;u++){let[p,g,x,m]=lp[u],d=n*m*(Cc?4.1:1.65),w=(i*p+d+360)%(i+445)-360;h(w,t*g,x,u,f*(u>=7?.46:1))}if(s.cloudy>.12)for(let u=0;u<10;u++){let p=(i*(.155+u*.15)+n*(Cc?6.7:2.9)+330)%(i+464)-330;h(p,(u*.271+.253)%1*t,.81+Ne(u)*.41,u,s.cloudy*.44)}if(o<.61&&tt!==2&&tt!==3){let u=[[.207,.251,1],[.755,.198,.8],[.86,.747,.96],[.094,.603,.6]];r.fillStyle=ti(2641489,(1-o)*.48),u.forEach(([p,g,x],m)=>{let d=qe(1,et(a*2*x));for(let w=0;w<3;w++){let M=et((p*i+n*(m%2?6:8)+w*32*a)%(i+100)-20),b=et(g*t+(w===0?7:w===1?-11:0)*a+Ce(n*.61+w)*4),L=Ce(n*2.93+w*2.64)>-.68?1:-1;r.fillRect(M,b,2*d,d);for(let C of[-1,1])for(let R=0;R<2;R++)r.fillRect(M+(C<0?(-R-1)*2:2+R*2)*d,b-(R+1)*L*d,d*2,d)}})}}var gc=[];function Wp(n,e){let t=Ji;if(!gc.length){Ji=7123;for(let f=0;f<1340;f++)gc.push([Ke(),Ke(),Ke(),Ke(),Ke(),Ke()]);Ji=t}let i=tt===2,r=tt===3,s=tt===4,a=Ui.night,o=Di*1.16,l=dn(),c=Oe(1.62,Te*xe/12e5),h=i?(220+530*o)*c:r?(136+290*o)*c:s?7:wt===1?24*c:wt===3?0:26*c;if(n.save(),s)for(let f=0;f<h;f++){let[u,p,g,x]=gc[f],m=(u*Te+g*e*12+Te*.66)%(Te*1.83)-Te*.5,d=(.05+p*.96)*xe,w=n.createLinearGradient(0,d-xe*.14,0,d+xe*.108);for(let M of[0,.66,1])w.addColorStop(M,ti(Ui.c[1],M===.66?.109*o:0));n.fillStyle=w,n.fillRect(m-Te*.32,d-xe*.16,Te*1.07,xe*.276)}else for(let f=0;f<h;f++){let[u,p,g,x,m,d]=gc[f],w=g+.27,M=(p+e*w*(i?.83:r?.067:.042))%1,b=et(M*(xe+38)-18),L=et(((u*(Te+80)+e*(i?-122*w:-21*w)+Ce(e*1.64+m*99)*(i?.71:16))%(Te+80)+(Te+80))%(Te+80)-40),C=Wt(Oe(M*5,(1-M)*6),0,1),R=1+et((x+.04)*(l?2:3));if(i){let E=(.18+m*.32)*(.52+.78*o),T=xr(1.62+g*4);n.fillStyle=ti(14152959,E);for(let y=0;y<3;y++)n.fillRect(L-y,b+y*T,1+(g>.95),T)}else if(r)n.fillStyle=ti(16777215,(.54+m*.45)*C),n.fillRect(L,b,R,R),x>.84&&(n.fillRect(L+1,b-2,2,R+4),n.fillRect(L-2,b+1,R+4,2));else if(wt===0||wt===2)n.fillStyle=ti(wt===0?m>.44?16755649:16775406:m>.45?16298797:15431988,C*(.49+.39*d)*(.97-.71*a)),n.fillRect(L,b,R+1,2),n.fillRect(L+xr(Ce(e*3+g*4)*2),b+2,R,R*.71);else if(a>.19&&wt===1){let E=.55+.39*Ne(3*e+d*39);b=et((.41+.56*p)*xe+Ne(e+d*7)*17),n.fillStyle=ti(16775328,E*a),n.fillRect(L,b,R,R),n.fillStyle=ti(16770406,E*.31*a),n.fillRect(L-2,b-2,R+4,R+4)}}n.restore()}var Is,oo=-1,ga,dr,fo,Xp=[],qu=[],xc;function N_(){if(xc)return xc;let n=Lu(96),e=n.getContext("2d"),t=e.createRadialGradient(48,48,0,48,48,48);return t.addColorStop(0,"rgba(255,239,167,1)"),t.addColorStop(.16,"rgba(255,201,91,.88)"),t.addColorStop(.47,"rgba(255,171,59,.41)"),t.addColorStop(.83,"rgba(237,133,53,.09)"),t.addColorStop(1,"rgba(243,148,61,0)"),e.fillStyle=t,e.fillRect(0,0,96,96),xc=new ra(n),xc}function F_(){let n=N_(),e=[...Ou];for(let i of ln)if(i.entry&&i.cat!=="风景"&&i.cat!=="校门"){let r=i.entry[0],s=i.entry[1];for(let a of te)e.push([r+a*5,.58,s,7])}if(vt)if(vt===1)for(let i=0;i<10;i++)e.push([Ce(i*Mi/10)*36,4,-200+Ne(i*Mi/10)*36,17]);else if(vt===2)for(let i=-2;i<=2;i++)e.push([6,3,i*10,15]);else for(let i=-7;i<=7;i++)e.push([179,4.5,i*6.9,12]);else{for(let i of[-1,0,1])e.push([i*9,3.94,14.5,18],[i*7,1,-102,11]);e.push([0,39.95,2,16],[-51,7,48,15],[-54,26,-291,16])}let t=()=>new Pr({map:n,transparent:!0,blending:Za,depthWrite:!1,toneMapped:!1});dr=new fs(new cr,t(),e.length),fo=new fs(new cr,t(),e.length);for(let i of[dr,fo])i.layers.set(1),i.frustumCulled=!1,Ni.add(i);e.forEach(([i,r,s,a=10],o)=>{fo.setMatrixAt(o,Hr.makeRotationX(-we).scale(nn(a*1.69,a*1.69,1)).setPosition(i,.32,s))}),dr.userData.list=e}function O_(){let n=Et.night.value;if(Is&&Ut(un)!==oo){oo=Ut(un);let e=0;for(let[t,i,r,s,a]of xo)for(let o=0;o<2;o++){let l=(o?oo/720:oo/60)*Mi,c=Ne(a),h=Ce(a);for(let f=0;f<6;f++){let u=(f+1)*s*(o?.088:.125),p=u*Ce(l),g=u*Ne(l),x=s*(o?.213:.153);Hr.set(x*c,0,.23*h,t+c*p,0,x,0,r+g,-x*h,0,.23*c,i-h*p,0,0,0,1),Is.setMatrixAt(e++,Hr)}}Is.instanceMatrix.needsUpdate=!0}dr&&(dr.visible=fo.visible=n>.03,!(n<.03)&&(dr.material.opacity=.38*n,fo.material.opacity=.32*n,dr.userData.list.forEach(([e,t,i,r=10],s)=>{let a=r*Wt((Fn.top-Fn.bottom)/570,.82,2.1);dr.setMatrixAt(s,Hr.makeRotationFromQuaternion(Fn.quaternion).scale(nn(a,a,1)).setPosition(e,t,i))}),dr.instanceMatrix.needsUpdate=!0))}function B_(n){let e=Ft(n?[1344632,1546137,2387857]:[In,16630845,12337722,16510418,4749718]),t=n?13:6,i=n?3.93:3.44;_(0,0,.56,i,t,1.41,e),_(0,0,1.95,i-.25,n?t-.15:t*.62,n?1.72:1.12,3495537,8),_(0,0,n?3.61:2.97,i-.14,n?t-.11:t*.6,.47,n?In:e,6);for(let r of te){for(let s of te)_(r*(i*.5-.25),t*.311*s,.02,.72,1.31,1.22,3161414),_(r*(i*.5-.56),t*.51*s,1.12,.66,.22,.61,s===1?16773055:15679270,s>0?4:0,.95);if(n)for(let s=-3;s<=3;s++)_(r*(i*.5-.1),s*1.71,1.87,.31,.24,1.87,qt)}}function cp(n){let e=Ft([16764576,14658428,15973e3]),t=Ft([16757282,13849673,4688820,2386027,15135189,9270956,15699298]);_(0,0,.83,1.14,.86,1.13,t),_(0,0,1.96,1.02,.93,.91,e),_(0,-.06,2.63,1.16,1.14,.52,4535601),_(0,-.48,2.12,1.12,.29,.67,4600888),_(0,-.55,1.06,.81,.42,.84,Ft([12020291,4211043,13070679]));for(let i of te)_(i*.65,.07,1,.34,.44,.79,t),_(i*.65,.12,.85,.32,.42,.34,e);_(-.285,0,0,.42,.49,.91,3295582),_(.285,0,0,.42,.49,.91,3295582),n==="walk"&&(_(.71,.36,1.23,.14,.16,2.68,zu),_(0,0,3.64,3.52,3.6,.35,t),_(0,0,3.98,2.63,2.51,.32,t),_(0,0,4.28,1.81,1.73,.21,qt))}function hp(){_(0,0,.12,5.6,17.6,1.11,Os);for(let n of te){_(0,n*9.52,.42,4,2,1,7685935),_(0,n*11.03,1,2.5,1.57,.94,Os),_(n*2.65,0,1,.53,18.6,.74,14129485);for(let e of te)_(n*1.97,e*4,1.1,.43,.43,3.56,7747376)}_(0,0,2,4.51,10.11,2.2,13996105);for(let n=-2;n<=2;n++)_(n*1.28,0,5-n*n*.27,1.32,11,1.11,3559005,5);_(0,0,5.99,.64,11.7,.38,si);for(let n of te)for(let e=-2;e<=2;e++)_(2.36*n,e*1.76,2.3,.29,1.26,1.77,16768921,4,.47)}function z_(n=!1){let e=n?16762169:In;_(0,0,.08,1.41,2.03,.82,e),_(0,.76,.68,.68,.7,1.12,e),_(0,.95,1.57,.88,.88,.74,e),_(0,1.52,1.72,.55,.72,.29,15962668);for(let t of te)_(t*.42,1.09,1.96,.17,.17,.21,2965827)}function Es(n,e,t,i,r=Ke(),s=0){let a=0,o=Li.length,l=[];i();for(let c=1;c<e.length;c++){let[h,f,u=0]=e[c-1],[p,g,x=0]=e[c],m=$t(h-p,f-g);l.push({x:h,z:f,y:u,u:p,v:g,h:x,d:m,a:Jr(p-h,g-f),start:a}),a+=m}qu.push({type:n,path:e,st:o,end:Li.length,length:a,segments:l,speed:t,offset:r,lane:s})}function up(){qu=[];let n=Li;Li=[];for(let[r,s,a,o]of Bu)Es("flag",[[r,s,a],[r+.01,s,a]],0,()=>{for(let l=0;l<9;l++)_(-o*(l+.48)*.95,0,-o*5.3,o,.32,o*5.2,l%3?15091241:14040099,8);_(-o*1.62,.19,-o*1.8,.8,.22,.89,16768624,4)});let e=[[[[-130,-418],[80,-418],[119,-393],[196,-393],[196,-192]],[[580,-84],[580,167]],[[-232,-291],[-237,-171],[-199,-171],[-189,-144],[-113,-144],[-113,117]]],[[[-362,106],[376,-25.3]],[[-353,-307],[330,-307]],[[348,-280],[348,-35]]],[[[-252,-5],[-117,-5]],[[219,223],[290,218],[299,166],[299,-45]],[[180,229],[60,238],[-240,242]]],[[[289,-215],[289,296]],[[-254,-152],[-109,-152],[24,-148]],[[127,-201],[127,-16]]]][vt];for(let r of e)for(let s=0;s<3;s++)Es("car",r,s===1?14:18.6,()=>B_(s===1),s*.28+.017,1.97);vt||Es("boat",[[150,-310],[159,-119],[170,-10],[166,45]],6.15,hp,.329),vt===3&&Es("boat",[[323,-164],[328,18],[338,239]],7.21,hp,.24);let t=[[[108,6],[110,55]],[[163,-175],[169,-71]],[[115,-44],[131,20]],[[-71,-231],[-42,-216]]][vt];for(let r=0;r<4;r++)Es("duck",t,1.32,()=>z_(r>0),.31-r*.039,r%2===1?-1.38:1.43);let i=_r.filter(r=>!r.deck&&r.type<2&&r.ps.length===2&&$t(r.ps[0][0]-r.ps[1][0],r.ps[0][1]-r.ps[1][1])>53);for(let r=0;r<Oe(i.length*2,54);r++){let s=i[r%i.length];Es("walk",s.ps,pt(1.74,3.52),()=>cp("walk"),Ke(),qe(1,s.w/2-1))}if(!vt){let r=_r.filter(s=>s.deck).map(s=>s.ps.map(([a,o],l)=>[a,o,s.deck[l]]));for(let s=0;s<5;s++)Es("walk",[[92,85,.1],...r[0],...r[1].slice(1),[263,74,.1]],2.76,()=>cp("walk"),s*.196,.92)}if(Xp=Li,ga=Su(Li),ga.layers.set(1),Ni.add(ga),Li=n,oo=-1,Is=null,xo.length){let r=[];for(let s of xo)for(let a=0;a<12;a++)r.push(0,0,0,1,1,1,16773313,4,.99,0,0);Is=Su(r),Is.layers.set(1),Ni.add(Is)}F_(),qp(0)}function qp(n){if(!ga||Ot)return;let e=Xp;for(let t of qu){let i=t.offset+n*t.speed/(t.length*2);i%=1;let r=i<.5?1:-1,s=(r>0?i:1-i)*t.length*2,a=t.segments.find(m=>s<=m.start+m.d)||t.segments.at(-1),o=Wt((s-a.start)/a.d,0,1),l=a.a+(r<0?at:0),c=Ne(l),h=Ce(l),f=Vt(a.x,a.u,o)-c*t.lane,u=Vt(a.z,a.v,o)+h*t.lane,p=Vt(a.y,a.h,o),g=t.type==="walk",x=t.type==="flag";g&&(p+=on(Ce(n*t.speed*2.78+s*.002))*.138),x&&(c=1,h=0,l=0);for(let m=t.st;m<t.end;m+=11){let d=(m-t.st)/11,w=e[m],M=e[m+1],b=e[m+2],L=e[m+3],C=e[m+4],R=e[m+5];g&&d>=12&&tt!==2&&(L=C=R=1e-4,b=-1),g&&(d===10||d===11)&&(M+=(d===10?.35:-.35)*Ce(n*t.speed*3.44)),x&&(M+=.93*Ce(n*4.84+w*.69)*Oe(1,-w*.25),b+=.43*Ce(n*3.9+w*.76));let E=e[m+9]+l,T=Ne(E),y=Ce(E);Hr.set(L*T,0,C*y,f+c*w+h*M,0,R,0,p+b,-L*y,0,C*T,u-h*w+c*M,0,0,0,1),ga.setMatrixAt(m/11,Hr)}}ga.instanceMatrix.needsUpdate=!0}var Yp,Tt=null,Bn="",Yn="",yi="start",Pn=!1,fn=0;function k_(){let n=[],e=[],t=(l,c,h)=>{let f=e.findIndex(u=>on(l-u.x)<.7&&on(c-u.z)<.7&&on(h-u.y)<1.05);return f>=0?f:(e.push({x:l,z:c,y:h,adj:[]}),e.length-1)},i=(l,c)=>[l.x+l.dx*c,l.z+l.dz*c,Vt(l.y,l.b,c)];function r(l,c){let h=Wt(c,0,1),f=t(...i(l,h));return l.pts.push([h,f]),f}for(let l of _r)for(let c=1;c<l.ps.length;c++){let[h,f]=l.ps[c-1],[u,p]=l.ps[c],g=l.deck?.[c-1]||0,x=l.deck?.[c]||0;if($t(h-u,f-p)<.001)continue;let m={x:h,z:f,y:g,b:x,dx:u-h,dz:p-f,pts:[],kind:l.type};r(m,0),r(m,1),n.push(m)}for(let[l,c]of n.entries())for(let h of n.slice(0,l)){let f=c.dx*h.dz-c.dz*h.dx;if(on(f)<1e-5)continue;let u=h.x-c.x,p=h.z-c.z,g=(u*h.dz-p*h.dx)/f,x=(u*c.dz-p*c.dx)/f;g<-3e-4||g>1.0003||x<-3e-4||x>1.0003||on(Vt(c.y,c.b,g)-Vt(h.y,h.b,x))>.95||(r(c,g),r(h,x))}for(let l of ln){let[c,h]=l.entry||[l.x,l.z],f=1/0,u,p=0;for(let g of n){let x=Wt(((c-g.x)*g.dx+(h-g.z)*g.dz)/(g.dx*g.dx+g.dz*g.dz),0,1),[m,d,w]=i(g,x),M=$t(m-c,d-h)+w*.01;M<f&&(u=g,f=M,p=x)}l.node=r(u,p)}for(let l of n){l.pts.sort((c,h)=>c[0]-h[0]);for(let c=1;c<l.pts.length;c++){let h=l.pts[c-1][1],f=l.pts[c][1],u=e[h],p=e[f];if(h===f)continue;let g=$t(u.x-p.x,u.z-p.z,u.y-p.y);u.adj.push([f,g,l.kind]),p.adj.push([h,g,l.kind])}}function s(l){let c=e.length,h=new Float64Array(c).fill(1/0),f=new Int32Array(c).fill(-1),u=[l];for(h[l]=0;u.length;){let p=u.pop(),g=e[p];for(let[x,m,d]of g.adj){let w=h[p]+m*(d===2?1.08:1);w+1e-5<h[x]&&(h[x]=w,f[x]=p,u.push(x))}}return f}let a={};for(let l of ln)a[l.id]=s(l.node);function o(l,c){if(!Qt[l]||!Qt[c]||l===c)return null;let h=[],f=Qt[c].node,u=a[l];for(;f>=0&&h.length<e.length&&(h.push(e[f]),f!==Qt[l].node);)f=u[f];if(f<0)return null;h.reverse();let p=[],g=0;for(let x=0;x<h.length;x++){let{x:m,z:d,y:w}=h[x],M=p.at(-1);M&&(g+=$t(m-M.x,d-M.z,w-M.y)),p.push({x:m,z:d,y:w,d:g})}return g<.001?null:{pts:p,from:l,to:c,length:g,meters:et(g*At.scale/5)*5,seconds:Wt(g/22,8,54)}}Yp={nodes:e,lines:n,pair:o}}function Yu(n){let{pts:e,length:t}=Tt;n=Wt(n,0,t);let i=1;for(;i<e.length-1&&e[i].d<n;)i++;let r=e[i-1],s=e[i],a=Wt((n-r.d)/(s.d-r.d||1),0,1);return{x:Vt(r.x,s.x,a),z:Vt(r.z,s.z,a),y:Vt(r.y,s.y,a),a:Jr(s.x-r.x,s.z-r.z)}}function Zp(n,e){if(!Tt)return;let t=Tt.pts.map(l=>Uc(l.x,l.z,l.y+1.21)),i=t[0],r=t.at(-1),s=Wt(3.35*xe/_t.span,4,8),a=(l,c,h)=>{n.strokeStyle=l,n.lineWidth=c,n.beginPath(),n.moveTo(...i);for(let f of t.slice(1))n.lineTo(...f);n.setLineDash(h||[]),n.stroke()};n.save(),n.lineJoin="round",n.lineCap="round",a("#163f3a80",s+5),a("#fffce8",s+3),a("#08776e",s),n.lineDashOffset=-e*18,a("#f9d273",s*.42,[s*.71,14.3]),n.setLineDash([]);function o([l,c],h,f){n.beginPath(),n.fillStyle=f,n.strokeStyle="#fffdea",n.lineWidth=2.6,n.arc(l,c,11.7,0,Mi),n.fill(),n.stroke(),n.fillStyle="white",n.font='bold 12px "Microsoft YaHei",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(h,l,c+.6)}if(o(i,"起","#11665c"),o(r,"终","#cc5737"),Pn||fn>0&&fn<1){let l=Yu(fn*Tt.length),[c,h]=Uc(l.x,l.z,l.y+1.54);n.fillStyle="#1431394f",n.beginPath(),n.ellipse(c,h,10,5,0,0,Mi),n.fill();let f=dn()?2.55:3,u=["  oooo  "," oyyyyoo"," ooddffd"," oddffdf","  cfff  "," eccccc ","fceebecf","ffeybeff","  dddd  ","  d  d  "," rr  rr "],p={o:"#954730",y:"#ffbc22",d:"#263443",f:"#ffdfab",e:"#cc6c24",b:"#fff5b8",r:"#934337",c:"#28796d"};u.forEach((g,x)=>{for(let m=0;m<g.length;m++){if(g[m]===" ")continue;let d=x>8&&Pn?(m>3?1:-1)*et(Ce(e*10)):0;n.fillStyle=p[g[m]],n.fillRect(et(c+(m-4)*f),et(h+(x-11)*f+d),xr(f),xr(f))}})}n.restore()}function V_(n){if(!Pn||!Tt)return;fn=Wt(fn+n/Tt.seconds,0,1);let e=Yu(fn*Tt.length);if(!Cn){let i=Zu({..._t,x:e.x,z:e.z,y:e.y+3});for(let r of["x","y","z"])_t[r]=Vt(_t[r],i[r],1-Math.exp(-7.4*n))}kt=!0;let t=J("routeFill");t&&(t.style.width=fn*100+"%"),fn>=1&&(Pn=!1,jr(),Zn("到了 · "+Qt[Tt.to].name))}var _t={x:0,z:0,y:0,span:720,angle:-.7,elev:.658},Cn=null,Rt="home",Tc=!0,wc=!0,fa=!1,wn="",vo="",Qe="",so=!1,ni=!1;var fp=0;var _n={},ii=new Map,As=null;var po="";var H_=0,Kt=[{id:"tcz",name:"天赐庄",address:"十梓街 1 号",angle:-.722,elev:.655,main:"clock",quick:[["clock","钟楼"],["arch","东吴门"],["pagoda","文星阁"],["bridge","东吴桥"],["ling","凌云楼"]],route:["clock","ling"],stroll:["arch","clock","jing","law","zun","pagoda","bridge","ling","nfield"]},{id:"dsh",name:"独墅湖",address:"仁爱路 199 号",angle:-.648,elev:.667,main:"bing",quick:[["bing","炳麟馆"],["dArch","东吴门"],["enling","恩玲中心"],["arena","文体中心"],["dFood","食堂"]],route:["dGate","arena"],stroll:["dArch","bing","dGreen","enling","dClock","water","piano","arena"]},{id:"ych",name:"阳澄湖",address:"济学路 8 号",angle:-.856,elev:.658,main:"ylib",quick:[["yGate","校门"],["yOne","一教"],["ylib","图书馆"],["yField","操场"],["yLake","湖畔"]],route:["yGate","ylib"],stroll:["yGate","avenue","yOne","ylib","yLake","traffic","yField"]},{id:"wl",name:"未来",address:"久泳西路 1 号",angle:.874,elev:.66,main:"futureCenter",quick:[["fArch","东吴门"],["futureCenter","双塔"],["teach","教学中心"],["newClock","钟楼"],["fField","操场"]],route:["fgate","futureCenter"],stroll:["fGate","fArch","arcade","futureCenter","exchange","teach","fField","newClock"]}];function Uc(n,e,t=0,i=_t){let r=i.angle,s=i.elev,a=n-i.x,o=e-i.z,l=xe/i.span;return[Te*.5+(a*Ne(r)-o*Ce(r))*l,xe*.5+((a*Ce(r)+o*Ne(r))*Ce(s)-(t-i.y)*Ne(s))*l]}function ks(n,e,t){let i=n.span/xe,r=n.angle,s=t/qe(.16,Ce(n.elev));return n.x-=i*(e*Ne(r)+s*Ce(r)),n.z-=i*(-e*Ce(r)+s*Ne(r)),n}function Zu(n){let e=J("drawer"),t=Te/2,i=xe/2;if(!e||e.hidden||ni)return n;let r=e.getBoundingClientRect();return dn()&&xe>=Te?i=(r.top+Oe(125,xe*.17))/2:(t=(Te+r.right-64)/2,i=xe*.52),ks(n,t-Te/2,i-xe/2)}function G_(){return qe(1080*xe/Te,990)*1.34}function Mo(n){let{cx:e,cz:t}=At;return n.span=Wt(n.span,34,G_()),n.elev=Wt(n.elev,.155,1.5699),n.x=Wt(n.x,e-600,e+600),n.z=Wt(n.z,t-560,t+560),n}function Jp(n,e,t,i=!1,r=!1){let s=1/0,a=-1/0,o=1/0,l=-1/0;for(let[w,M,b=0]of n){let L=w*Ne(e)-M*Ce(e),C=(w*Ce(e)+M*Ne(e))*Ce(t)-b*Ne(t);s=Oe(s,L),a=qe(a,L),o=Oe(o,C),l=qe(l,C)}let c=(s+a)*.5,h=(o+l)*.5/Ce(t),f=2*Oe(100,Te*.079),u=Wt(xe*.13,93,122),p=xe-Wt(xe*.145,110,132),g=f*.5,x=Te-g;if(dn()&&xe>=Te?(g=10,x=Te-14,u=158,p=xe-151,J("clockPanel").hidden?(Qe==="plan"||Qe==="browse")&&(p=J("drawer").getBoundingClientRect().top-7,u=Oe(156,p*.39)):(p=J("clockPanel").getBoundingClientRect().top-7,u=Oe(156,p*.39))):xe<677&&(u=xe<481?44:73,p=xe-(xe<481?65:79)),ni&&(g=u=12,x=Te-12,p=xe-12),i&&Qe==="plan"&&!ni){let w=J("drawer").getBoundingClientRect();dn()&&xe>=Te?(p=w.top-20,x=Te-34,u=144):(g=w.right+24,x=Te-70,u=qe(122,u))}p-u<145&&(p>120&&dn()&&xe>=Te?u=60:(u=xe*.2,p=xe*.84)),x-g<156&&(g=Te*.05,x=Te*.93);let m=qe((a-s)*xe/(x-g),(l-o)*xe/(p-u))*(i?1.238:1.015),d={x:c*Ne(e)+h*Ce(e),z:-c*Ce(e)+h*Ne(e),y:0,span:qe(i?145:196,m),angle:e,elev:t};return dn()&&!i&&Te/xe<.79&&!r&&!ni&&J("clockPanel").hidden&&!Qe&&(d.span/=1.014),Mo(ks(d,(x+g-Te)*.5,(u+p-xe)*.5))}function zi(n=!1){Ot&&(n=!1);let e=Kt[vt],t=At.border.flatMap(([i,r])=>[[i,r,-12.4],[i,r,8]]);return Jp(t,n?0:e.angle,n?1.5698:!Ot&&dn()&&xe>Te*1.2?.853:e.elev,!1,n)}function Yc(n,e=0){let t={x:n.x,z:n.z,y:qe(2,n.h*.368),span:n.size,angle:n.angle+e*at*.5,elev:n.elev};return dn()&&xe>=Te?t.span*=Wt(xe/Te*.84,1.38,2.5):Qe&&Te<1120&&(t.span*=1.13),Zu(t)}function mn(n,e=710,t="free"){Mo(n),Rt=t;let i=n.angle-_t.angle;n.angle=_t.angle+Jr(Ce(i),Ne(i)),Ot&&(n.angle=Kt[vt].angle,n.elev=Kt[vt].elev),e<=0||ua?(Object.assign(_t,n),Cn=null):Cn={from:{..._t},to:n,t0:performance.now(),ms:e},kt=!0}function W_(n){if(!Cn)return;let{from:e,to:t,t0:i,ms:r}=Cn,s=Wt((n-i)/r,0,1),a=bp(s);for(let c of["x","y","z","angle","elev"])_t[c]=Vt(e[c],t[c],a);let o=$t(e.x-t.x,e.z-t.z),l=qe(0,o*.49-Oe(e.span,t.span)*.52);_t.span=Math.exp(Vt(Math.log(e.span),Math.log(t.span),a))+Ce(a*at)*l,s>=1&&(Object.assign(_t,t),Cn=null),kt=!0}function $p(){J("atlas").classList.toggle("closeup",_t.span<Oe(504,880*xe/Te)||Rt==="route"||Rt==="follow"||Rt==="focus");let{x:n,z:e,y:t,span:i,angle:r,elev:s}=_t,a=i*.5,o=a*Te/xe;Fn.left=-o,Fn.right=o,Fn.top=a,Fn.bottom=-a,Fn.position.set(n+Ce(r)*Ne(s)*1540,t+Ce(s)*1540,e+Ne(r)*Ne(s)*1540),Fn.lookAt(n,t,e),Fn.updateProjectionMatrix(),Fn.updateMatrixWorld(),J("compass").style.transform="rotate("+(r*180/at).toFixed(2)+"deg)";let l=xe/i/At.scale,c=[5,10,20,25,50,100,200,250,500,1e3].reduce((h,f)=>on(h*l-60)<on(f*l-60)?h:f);J("scale").style.width=qe(37,c*l)+"px",J("scale").firstChild.textContent=c+" 米"}function _c(n,e,t=4){return n[0]<e[2]+t&&n[2]+t>e[0]&&n[1]<e[3]+t&&n[3]+t>e[1]}function X_(){let n=J("tags");n.replaceChildren();for(let e of ln){let t=document.createElement("button");t.type="button",t.textContent=e.short,t.className="tag"+(e.cat==="校门"?" bar":""),t.title=e.name,t.dataset.pin=e.id,t.setAttribute("aria-label",e.name),n.append(t),e.el=t,t.addEventListener("pointerenter",i=>{i.pointerType==="mouse"&&!ii.size&&(po=e.id,Ma(e.id))}),t.addEventListener("pointerleave",()=>{po===e.id&&(po="",Ma(""))})}Kp()}function Kp(){for(let n of ln)n.el.hidden=!1;for(let n of ln)n.w=n.el.offsetWidth,n.lh=n.el.offsetHeight}function q_(){let n=ni||Qe==="plan"&&!!Tt,e=dn(),t=e?7:Te<1101?12:15;if(n){J("tags").style.visibility="hidden";return}J("tags").style.visibility="";let i=[];for(let l of Us("#hud>:not(#tags):not([hidden])")){if(l.id==="conditions")continue;let c=l.getBoundingClientRect();c.width>1&&i.push([c.left,c.top,c.right,c.bottom])}for(let l of Us("#conditions .settingRow")){let c=l.getBoundingClientRect();c.width>0&&i.push([c.left,c.top,c.right,c.bottom])}let r=[...i],s=[],a=0;for(let l of ln){let c=l.id===wn||l.id===vo;if((l.cat==="校门"?!wc:!Tc)&&Qe!=="plan")continue;let f=xe/_t.span,u=qe(l.h,l.peak-.4,1),[p,g]=Uc(l.x,l.z,u),x=e?8:12;if(p<0||p>Te||g<0||g>xe+20)continue;let m=et(p-l.w*.5),d=et(g-l.lh-x),w=[m,d,m+l.w,d+l.lh+x*.51],M=l.id===wn?1:l.id===vo?2:0,b=c?-100:l.rank+(l.id===Kt[vt].main?-6:0)+$t((p-Te*.5)/Te,(g-xe*.5)/xe)*.35;wn===l.id&&Rt==="focus"&&Qe==="detail"&&_t.span<280&&(b=-102),s.push({p:l,r:w,a:m,b:d,priority:b,hot:M,x:p,y:g,stem:x})}s.sort((l,c)=>l.priority-c.priority);let o=new Set;for(let{p:l,r:c,a:h,b:f,priority:u,hot:p,x:g,y:x,stem:m}of s)if(!(a>=t&&!p)&&!(e&&_t.span>620&&l.rank>1&&!p)&&!(c[0]<7||c[2]>Te-7||c[1]<6||c[3]>xe-4)){if(r.some(d=>_c(d,c,e?5:8))){if(!p&&l.rank>1||r.some(M=>_c(M,[g-4,x-5,g+4,x+1],2)))continue;let d=e?13:17,w=!1;for(let M of[d,d*2]){let b=[c[0],c[1]-M,c[2],c[3]-M];if(b[1]>5&&!r.some(L=>_c(L,b,e?4:7)||_c(L,[g-1,b[3],g+1,x],2))){c=b,f-=M,m+=M,w=!0;break}}if(!w)continue}o.add(l),r.push(c),a++,l.el.style.setProperty("--stem",m+"px"),l.el.style.transform="translate("+h+"px,"+f+"px)",l.el.classList.toggle("hot",!!p)}for(let l of ln)l.el.hidden=!o.has(l)}function jp(n,e){let{angle:t,elev:i,x:r,z:s,y:a,span:o}=_t,l=Ne(t),c=Ce(t),h=(n-Te*.5)*o/xe,f=(e-xe*.5)*o/(xe*Ce(i)),u=r+l*h+c*f,p=s-c*h+l*f,g=c*Ne(i)/Ce(i),x=l*Ne(i)/Ce(i),m=-1/0,d="";function w(M,b){let[L,C,R,E,T,y,I,V]=b,F=(u-L)*I-(p-C)*V,G=(u-L)*V+(p-C)*I,Z=g*I-x*V||1e-9,W=g*V+x*I||1e-9,Q=(E-F)/Z,H=(-E-F)/Z,re=(T-G)/W,me=(-T-G)/W,Ae=qe(Oe(Q,H),Oe(re,me),R-a),Ge=Oe(qe(Q,H),qe(re,me),R+y-a);Ge>=Ae&&Ge>m&&(m=Ge,d=M)}for(let M of ln){if(!M.boxes)continue;if(!M.lims){let F=1/0,G=-1/0,Z=1/0,W=-1/0,Q=0;for(let[H,re,me,Ae,Ge,yt,q,ie]of M.boxes){let Se=on(q)*Ae+on(ie)*Ge,oe=on(ie)*Ae+on(q)*Ge;F=Oe(F,H-Se),G=qe(G,H+Se),Z=Oe(Z,re-oe),W=qe(W,re+oe),Q=qe(Q,me+yt)}M.lims=[F,G,Z,W,Q]}let[b,L,C,R,E]=M.lims,T=u-g*a,y=p-x*a,I=T+g*E,V=y+x*E;if(!(qe(T,I)<b||Oe(T,I)>L||qe(y,V)<C||Oe(y,V)>R))for(let F of M.boxes)w(M.id,F)}for(let M of Hc)w(M.id,[M.x,M.z,M.y,M.w/2,M.d/2,M.h,Ne(M.a),Ce(M.a)]);return d}function Ma(n){n!==vo&&(vo=n,Et.pickID.value=Qt?.[n]?.num||-1,gi.classList.toggle("on",!!n),kt=!0)}function Zc(){Pn&&(Pn=!1,jr()),Zr&&ji(),Cn=null,Rt="free",Ma("")}function yo(n,e=Te/2,t=xe/2,i=!1){let r=Cn?.zoom?{...Cn.to}:{..._t};Zc();let s=Mo({...r,span:r.span*n}),a=r.span/s.span-1;ks(s,-(e-Te/2)*a,-(t-xe/2)*a),mn(s,i?0:144),Cn&&(Cn.zoom=!0)}function Y_(n){if(n.button>2)return;J("clockPanel").hidden||Vs();let e=n.target.closest(".tag")?.dataset.pin||"",{clientX:t,clientY:i,pointerId:r}=n;ii.size===0?_n={x:t,y:i,px:t,py:i,moved:!1,pan:Ot||fa||n.button!==0||n.ctrlKey||n.shiftKey,pin:e,t:performance.now()}:_n.moved=!0,ii.set(r,[t,i]),gi.setPointerCapture(r),gi.classList.add("drag"),n.button===2&&n.preventDefault()}function dp(){let[[n,e],[t,i]]=[...ii.values()];return[qe(4,$t(t-n,i-e)),(n+t)/2,(e+i)/2,Jr(i-e,t-n)]}function Z_(n){let e=n.clientX,t=n.clientY;if(!ii.has(n.pointerId)){!Cn&&!ii.size&&n.pointerType==="mouse"&&performance.now()-fp>34&&(Ma(jp(e,t)),fp=performance.now());return}n.preventDefault();let i=ii.size>=2,r=i&&dp();if(ii.set(n.pointerId,[e,t]),!(!_n.moved&&$t(e-_n.x,t-_n.y)<4.66)){if(_n.moved=!0,Zc(),i){let s=dp();yo(r[0]/s[0],s[1],s[2],!0),ks(_t,s[1]-r[1],s[2]-r[2]),Ot||(_t.angle+=Jr(Ce(s[3]-r[3]),Ne(s[3]-r[3])))}else{let s=e-_n.px,a=t-_n.py;_n.pan?ks(_t,s,a):(_t.angle-=s*.00632,_t.elev+=a*.00468)}_n.px=e,_n.py=t,Mo(_t),kt=!0}}function J_(n){if(ii.has(n.pointerId)){if(ii.delete(n.pointerId),ii.size){[_n.px,_n.py]=[...ii.values()][0],_n.moved=!0,_n.pan=!0;return}if(gi.classList.remove("drag"),!_n.moved&&n.type==="pointerup"&&n.button===0){let e=_n.pin||jp(n.clientX,n.clientY);e?(So(e),As=null):As&&performance.now()-As.t<340&&$t(As.x-n.clientX,As.y-n.clientY)<28?(yo(.59,n.clientX,n.clientY),As=null):(As={t:performance.now(),x:n.clientX,y:n.clientY},Qe&&Qe!=="plan"&&ri(!0))}}}function $_(){for(let n of[gi,J("tags")])n.addEventListener("contextmenu",e=>e.preventDefault()),n.addEventListener("wheel",e=>{e.preventDefault();let t=Wt(e.deltaY*(e.deltaMode===1?22:1),-200,200);yo(Math.exp(t*(e.ctrlKey?.0061:.00169)),e.clientX,e.clientY)},{passive:!1}),n.addEventListener("pointerdown",Y_);gi.addEventListener("pointermove",Z_,{passive:!1});for(let n of["pointerup","pointercancel","lostpointercapture"])gi.addEventListener(n,J_);gi.addEventListener("pointerleave",()=>{ii.size||Ma("")}),J("tags").addEventListener("click",n=>{let e=n.target.closest(".tag")?.dataset.pin;n.detail===0&&e&&So(e)}),window.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),av();return}if(n.altKey||n.ctrlKey||n.metaKey||n.target.matches("input,select,textarea")||!J("shade").hidden||n.key===" "&&n.target.closest("button,a")&&n.target.matches(":focus-visible"))return;let e=n.key.toLowerCase(),t={"?":"help","/":"browse",f:"full",p:"plan",h:"quiet",r:"home",m:"pan",b:"labels",g:"gates",n:"north",t:"clock",k:"snap","=":"plus","+":"plus","-":"minus"," ":"cycle"}[e];if(t){n.preventDefault(),bo(t);return}if(["1","2","3","4"].includes(e)){$c(Number(e)-1);return}if(e==="j"&&Hp((wt+1)%4),e==="l"&&Vp((Ac+1)%4),e.startsWith("arrow")||["w","a","s","d"].includes(e)){n.preventDefault(),Zc();let i=e==="arrowleft"||e==="a"?-1:e==="arrowright"||e==="d"?1:0,r=e==="arrowup"||e==="w"?-1:e==="arrowdown"||e==="s"?1:0;fa||n.shiftKey||Ot||e.length===1?ks(_t,-i*35,-r*35):(_t.angle+=i*.089,_t.elev-=r*.064),Mo(_t),kt=!0}})}var K_={route:'<circle cx="5" cy="18" r="2.7"/><circle cx="18" cy="5" r="2.7"/><path d="M8 18h9.2c4.4 0 4.4-6 0-6H7C2.5 12 2.5 5 7 5h8"/>',house:'<path d="M3 21h18M5 21V4l10-2v19m1-13 4 2v11M8 7h1m2-1h1m-4 5h1m2-1h1M8 15h1m2-1h1M9 21v-3h2v3"/>',list:'<path d="M3 20h18M4 20V7l8-4 8 4v13M2 7h20M7 10h10M7 13h10M7 16h6"/>',gate:'<path d="M2 5h20M6 3h12M4 21V6m16 15V6M8 21V9h8v12M2 21h5m10 0h5M4 16a2 2 0 0 1 4 0m8 0a2 2 0 0 1 4 0M8 14a4 4 0 0 1 8 0"/>',full:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>',shrink:'<path d="M3 9h6V4m6 0v5h6M3 15h6v5m6 0v-5h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',down:'<path d="m6 9 6 6 6-6"/>',move:'<path d="M2 12h20M12 2v20M9 5l3-3 3 3m0 14-3 3-3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',home:'<path d="m2.5 11 9.5-8 9.5 8M5 10v10h5v-6h4v6h5V10"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 0 1 6 0c0 3-3 2.6-3 5m0 3v.1"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',camera:'<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',x:'<path d="M6 6l12 12M6 18 18 6"/>',right:'<path d="m9 6 6 6-6 6"/>',back:'<path d="M20 12H4m6 6-6-6 6-6"/>',swap:'<path d="M7 21V3L3 7m14-4v18l4-4"/>',search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',pin:'<path d="M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',stop:'<path stroke-width="3.8" d="M8 5v14M16 5v14"/>',play:'<path d="m6 4 14 8-14 8Z" fill="currentColor"/>',redo:'<path d="M4 12a8 8 0 1 0 2.5-5.9L4 9m0-5v5h5"/>',expand:'<path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/>',rise:'<path d="M2 16h20M5 20h14M6.7 13.3a5.5 5.5 0 0 1 10.6 0M12 2v4m-3-1 3-3 3 3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.7 1.7m12.6 12.6L20 20M4 20l1.7-1.7M18.3 5.7 20 4"/>',set:'<path d="M2 16h20M5 20h14M6.5 14v-.4a5.5 5.5 0 1 1 11 0v.4M12 1v4m-3-2 3 3 3-3M2 11l2 1m16 0 2-1M5 6l1.5 1.6M19 6l-1.5 1.6"/>',moon:'<path d="M20.3 15.8a8.8 8.8 0 1 1-12-12A8.9 8.9 0 0 0 20.3 15.8ZM16 3v6m-3-3h6m2 4v2m-1-1h2"/>',weather:'<path d="M6 12a5 5 0 1 1 9-4M8 3V1m-5 3-1-1m1 6H1m15-5 2-1"/><path d="M8 20a3.6 3.6 0 0 1-.6-7.1A5.3 5.3 0 0 1 17.7 12 4 4 0 1 1 18 20Z"/>',cloud:'<path d="M6 18a4.4 4.4 0 0 1-.55-8.77A6.8 6.8 0 0 1 18.75 10a4.1 4.1 0 0 1-.85 8Z"/>',rain:'<path d="M12 2v2M2 13a10 9 0 0 1 20 0c-3-2.6-5-2.6-7.2-.1q-2.8-3-5.7 0Q6 9.4 2 13Zm10-9c-2.1 2-3 4-3 8m3-8c2 2 3 4 3 8m-3 0v7a2.4 2.4 0 0 0 4.8 0"/>',drop:'<path d="M5 14c0-4 7-12 7-12s7 8 7 12a7 7 0 0 1-14 0Z"/>',fog:'<path d="M4 5h12M2 10h8m4 0h7m-14 5h15M4 20h10m4 0h2"/>',snow:'<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m0 16-3-3-3 3M3.6 10.4l4-1.2-.71-4.1M17 19l-.6-4.1 4-1.24M3.5 13.7l4.1 1.1L7 19m10-14-.6 4.1 4 1.24"/>',petal:'<g stroke="none" fill="#f28f9b"><circle cx="12" cy="6" r="4.6"/><circle cx="5.9" cy="10" r="4.52"/><circle cx="8.38" cy="17.15" r="4.6"/><circle cx="15.76" cy="17.15" r="4.6"/><circle cx="18.1" cy="10" r="4.52"/><circle cx="12" cy="12" r="2.5" fill="#ffdc64"/></g>',leaf:'<path stroke="none" fill="#4c9764" d="M2 21C7 17 3 9 13 6q7-2 8-5 2 18-11 18 4-3 6-9-4 6-14 11"/>',maple:'<path stroke="none" fill="#d9792c" d="M11 20v-4L1 13l4-1-3-6 6 3-1-5 3 2 2-6 2 6 3-2-1 5 6-3-3 6 4 1-10 3v4Z"/>'},Fi=(n,e=18)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(K_[n]||"")+"</svg>";function j_(n=document){n.querySelectorAll("i[data-i]").forEach(e=>{e.innerHTML=Fi(e.dataset.i),e.removeAttribute("data-i")})}function Qp(n){return'<canvas class="miniArt" data-art="'+n+'"></canvas>'}function Ju(n=document){n.querySelectorAll("canvas[data-art]").forEach(e=>Q_(e,e.dataset.art))}function Q_(n,e){n.width=34,n.height=24;let t=n.getContext("2d"),i=(E,T,y,I,V)=>{t.fillStyle="#"+V,t.fillRect(E,T,y,I)},r="274648",s="445763",a="694436",o="975435",l="ffedae",c="d8743d",h="f4a728",f="e6aa5e",u="fff4cc",p="6bb4c2",g="357082",x="234958";function m(E,T,y=0){let[I,V,F]=[["568237","87b746","cdd44a"],["cc6934","ffa524","ffdb46"],["477438","67a34b","a4c652"],["b5462b","e16b32","ffa645"]][y];i(E,T-4,1,5,a),i(E-3,T-6,7,4,I),i(E-2,T-8,5,7,I),i(E-3,T-7,6,4,V),i(E-2,T-9,4,6,V),i(E-2,T-8,3,3,F),i(E-1,T-9,3,2,F)}function d(E,T,y,I=1,V=r,F=3){for(let G=0;G<y;G++)for(let Z=0;Z<I;Z++)i(E+G*F,T+Z*4,2,3,V)}function w(E,T,y,I,V=f,F=c,G=r){i(E+1,T+1,y,I,a),i(E,T,y,I,V),i(E,T,y,1,l),i(E-1,T-2,y+2,2,F),i(E+2,T-3,y-4,1,F);for(let Z=0;Z<Ut((I-1)/4);Z++)d(E+1,T+1+Z*4,Ut((y-1)/3),1,G)}function M(E,T,y,I,V){i(E,T,y,V,I),i(E+1,T-2,y-2,2,I)}function b(){i(1,21,32,1,"b0bc6a"),i(4,22,26,1,"567449"),i(6,23,22,1,"c78847"),i(2,20,30,1,"769944")}function L(E,T){i(E-2,T-1,5,3,u),i(E-1,T-2,3,5,u),i(E,T-1,1,2,r),i(E+1,T-1,1,1,r)}function C(E,T,y,I,V=g){i(E,T,y,I,x),i(E+1,T,y-3,I-1,V);for(let F=0;F<I-1;F+=3)i(E-1,T+F,y+1,1,"caddcf"),i(E+1,T+F+1,2,1,p)}switch(b(),e){case"logo":case"clock":case"newClock":i(16,2,1,7,a),i(17,1,5,2,"ed5240"),i(22,2,1,1,"cc422c"),i(13,5,9,10,a),i(13,5,7,9,"de8448"),i(12,4,10,1,"edcf8c");for(let E of[13,16,19])i(E,3,1,1,"b76d42");L(16,8),w(5,13,24,8,"df8b51",e==="newClock"?c:h),i(6,11,22,1,"ffdc57"),i(6,14,5,6,c),i(6,15,5,4,l),i(7,15,3,4,r),i(8,16,1,1,u),i(12,13,11,1,"b85532"),i(12,17,11,1,"ffdb90"),d(13,14,3),d(13,18,3),m(29,21,2),m(4,21,1),e==="logo"&&(m(5,16,1),i(13,21,9,1,"efc894"),i(15,22,6,1,"f0d7a5"));break;case"arch":case"dArch":case"fArch":m(4,21,2),m(29,21,1),i(3,11,29,10,"ac9971"),i(3,10,28,10,"edcf91"),i(3,10,28,1,u),i(10,5,15,16,"c4945f"),i(10,5,14,16,u),i(10,4,16,1,"886444"),i(9,5,16,1,"ffe7aa");for(let E of[13,15,17,19])i(E,7,1,2,a);M(13,13,8,r,8),M(5,15,4,r,6),M(25,15,4,r,6),i(14,12,6,1,g),i(11,21,12,1,f);break;case"pagoda":m(6,21,2),m(27,21,1),i(12,6,11,15,"bfac82"),i(12,6,9,15,u),i(16,1,2,4,r),i(8,4,18,2,r),i(12,3,10,2,s),i(10,6,14,1,x),i(7,3,2,2,r),i(25,3,2,2,r),i(12,10,10,1,"d7bc91"),i(16,8,2,2,r),i(16,12,2,2,r),i(8,15,18,2,x),i(11,14,12,1,s),i(6,17,20,4,u),i(14,17,6,4,a),i(7,14,1,2,s),i(26,14,1,2,s);break;case"bridge":i(0,20,34,2,"439ba3"),i(3,22,28,1,"83c7b9"),i(22,20,6,1,u),m(5,19,1),m(28,19,2);for(let E=0;E<3;E++){let T=28-E*4;i(3+2*E,10-E,T,2,"9b794f")}for(let E=0;E<3;E++){let T=E*9+4;i(T,13,7,6,s),i(T+1,11,5,3,r),i(T+1,15,5,4,p),i(T+2,14,3,1,p)}i(1,12,32,2,a),i(1,11,32,1,l),i(14,6,6,2,c),i(11,10,12,1,f);break;case"ling":case"dClock":m(5,21),C(11,6,12,15,e==="ling"?"7b967a":"595659"),e==="ling"?(i(10,5,14,1,"b34234"),i(12,4,10,1,c),i(14,3,6,1,c),i(16,2,2,1,c)):L(16,9),w(19,16,10,5,u,f),m(29,21,2);break;case"bing":m(4,21),m(29,21,1),i(8,5,18,15,r),i(11,4,12,1,"bcab91"),i(12,6,9,13,g);for(let E=0;E<5;E++)i(13,6+3*E,8,1,p),i(5+Ut(E*.85),6+E*3,8,3,"aac4bf"),i(21-Ut(E*.85),6+E*3,8,3,"abc3c0");for(let E=0;E<8;E++)i(5+Ut(E/2),5+E*2,7,1,u),i(22-Ut(E/2),5+E*2,7,1,u);i(12,4,2,16,"f9e2aa"),i(20,4,2,16,"ebd8af"),i(10,20,14,1,"cfa472");break;case"enling":case"ylib":i(6,8,24,13,x),i(8,6,19,14,g),i(11,4,13,2,s);for(let E of[7,12,17])i(6,E,24,2,u);if(e==="ylib"){for(let E=0;E<6;E++)i(7+4*E,7,2,14,"e1ca9b");i(9,4,17,3,u),i(1,21,31,1,"64aeaf")}else i(2,13,11,7,s),i(2,14,11,2,u),i(1,19,12,1,"f1d5ac");m(4,21,2);break;case"futureCenter":C(5,3,10,18),C(20,3,10,18),i(2,17,30,4,r),i(2,16,30,2,u);for(let E=0;E<8;E++)i(2+E*4,18,1,3,l);break;case"teach":case"exchange":case"fGym":C(4,7,25,14,g),i(12,6,3,11,c),m(30,21,2),m(3,21,1);break;case"yLake":case"water":i(2,19,30,3,p),i(5,21,11,1,g),i(21,19,7,1,u),m(5,18,2),m(28,18),i(12,11,2,8,c),i(21,11,2,8,c),i(9,10,17,2,r),i(12,8,11,2,s),i(15,6,5,2,R()),i(10,18,15,1,f);break;case"arena":case"yField":case"field":case"fField":i(2,13,30,8,c),i(5,11,24,11,c),i(5,14,24,5,"85ba4d"),i(7,13,20,7,"7aae47"),i(17,13,1,7,u),i(3,8,1,9,s),i(29,8,1,9,s),i(1,6,6,3,"f8cb68"),i(27,6,6,3,"f8cb68"),i(8,9,18,3,g),i(7,8,20,1,u);break;case"yGate":i(5,10,24,3,u),i(7,13,4,8,"e9c999"),i(22,13,4,8,"e9c999"),m(29,21),m(4,21,1);for(let E=0;E<10;E++)i(7+E,13-Ut(E/2),1,2,s),i(26-E,13-Ut(E/2),1,2,s);break;case"dFood":case"yC1":i(4,12,26,3,g),i(6,15,22,3,r),i(9,18,16,2,g),i(11,20,12,1,a);for(let E=8;E<=25;E+=4)i(E,10-E%3,4,2+E%3,E%8?c:f);for(let E=10;E<23;E+=6)i(E,3,1,3,f),i(E-1,6,1,2,f);break;default:w(4,10,24,11,u,e==="yOne"||e==="yTwo"?s:c),i(13,7,7,14,f),i(14,10,5,11,g),m(29,21),m(4,21,1)}function R(){return"506267"}n.removeAttribute("data-art")}var Zr=!1,mo=0,$u=0,pp=0,ev="",_u="",Jc=0;var xa="全部";var tv=["rise","sun","set","moon"],nv=["petal","leaf","maple","snow"],em=["weather","cloud","rain","snow","fog"],iv=["晴","阴","雨","雪","雾"];function Zn(n,e=2200){let t=J("toast");clearTimeout(pp),t.textContent=n,t.classList.add("show"),pp=setTimeout(()=>t.classList.remove("show"),e)}var Rn=(n,e)=>n.setAttribute("aria-pressed",String(!!e)),hn=(n,e,t="",i="",r="")=>'<button type="button" data-do="'+n+'" data-val="'+i+'" '+r+">"+(t?"<i>"+Fi(t)+"</i>":"")+(e?"<span>"+e+"</span>":"")+"</button>";function vu(n,e,t,i,r){J(n).innerHTML=e.map((s,a)=>hn(n,s,t[a],a,'aria-label="'+i[a]+'" title="'+i[a]+'" class="'+(r[a]||"")+'"')).join("")}function rv(){j_(),Ju(),J("schools").innerHTML=Kt.map((n,e)=>hn("campus",n.name,"",e,'aria-label="'+n.name+'校区"')).join(""),vu("tod",Rs.map(n=>n.name),tv,Rs.map(n=>n.name),[]),vu("season",Rc,nv,["春季 · 樱花","夏季 · 绿荫","秋季 · 银杏","冬季 · 飘雪"],["warm","fresh","","cool"]),vu("clime",iv,em,["晴天","多云","下雨","飘雪","薄雾"],["","cool","cool","cool","cool"]),J("mobileClimate").innerHTML=["tod","season","clime"].map((n,e)=>'<div class="picks '+n+'">'+J(n).innerHTML+"</div>").join("");for(let n of Us("button[title]:not([aria-label])"))n.textContent.trim()||n.setAttribute("aria-label",n.title);document.addEventListener("click",n=>{let e=n.target.closest("[data-do]");if(e&&!e.disabled){let t=e.dataset.do;!J("clockPanel").hidden&&!e.closest("#clockPanel,#conditions,#miniClimate")&&Vs(),bo(t,e.dataset.val||"",e)}else n.target===J("shade")&&Kc()}),J("timeBar").addEventListener("input",n=>L_(+n.target.value)),J("amount").addEventListener("input",n=>{Di=+n.target.value/100,Kr(!1)}),document.addEventListener("fullscreenchange",()=>{J("full").innerHTML=Fi(document.fullscreenElement?"shrink":"full",19),J("full").title=document.fullscreenElement?"退出全屏":"全屏",J("full").setAttribute("aria-label",J("full").title)}),window.addEventListener("hashchange",()=>{let n=tm();n!==vt&&$c(n,!1)}),$_()}function tm(){let n=location.hash.slice(1);return n==="future"?3:qe(0,Kt.findIndex(e=>e.id===n))}function $c(n,e=!0){if(!Kt[n])return;ji(),Vs(),Qe&&ri(!1),Cn=null,wn="",vo="",Et.pickID.value=-1,Et.activeID.value=-1,Tt=null,Pn=!1,fn=0,Bn=Yn="",ev="",po="",J2(n),k_();let t=Kt[n];if(Ot&&pv(),X_(),document.title="苏州大学像素地图 · "+t.name,J("caption").textContent=t.name+"校区 · "+t.address,e&&location.hash!=="#"+t.id)try{history.replaceState(null,"","#"+t.id)}catch{}Us("#schools button").forEach((i,r)=>Rn(i,n===r)),J("quick").innerHTML=t.quick.map(([i,r])=>'<button data-do="locate" data-val="'+i+'" title="'+Qt[i].name+'">'+Qp(i)+"<span>"+r+"</span></button>").join(""),Ju(J("quick")),mn(zi(),0,"home"),Ls(),kt=!0}function Ls(){if(!J("bigTime"))return;let n=zp(un),e=I_(),t=Cp(),i=Rs[Ac].name;J("atlas").classList.toggle("night",Ui.night>.49);for(let[r,s]of[["tod",Ac],["season",wt],["clime",tt]])Us('button[data-do="'+r+'"]').forEach(a=>Rn(a,Number(a.dataset.val)===s));J("clock").querySelector("span").textContent=e+" · "+n,J("clock").setAttribute("aria-label","时间与天气 "+e+" "+n+" "+t),J("clock").querySelector("i").innerHTML=Fi(_i?"play":"clock"),J("miniSky").innerHTML=Fi(em[tt],17),J("miniTime").textContent=Rc[wt]+" "+n,J("bigTime").textContent=n,J("bigSeason").textContent=e+" · "+Rc[wt]+"日 · "+i+" · "+t,J("timeBar").value=~~un,J("timeBar").setAttribute("aria-valuetext",n),J("cycle").innerHTML=Fi(_i?"stop":"play",16)+(_i?"暂停循环":"昼夜循环"),J("speed").textContent=ho/60+" 分钟 / 天",Rn(J("cycle"),_i),Rn(J("live"),vi),Rn(J("wxAuto"),Yr),J("weatherWeight").hidden=tt===0&&!Yr,J("amount").value=et(Di*100),Ot&&At&&im()}function Vs(){J("clockPanel").hidden=!0,Rn(J("clock"),!1),Rn(J("miniClimate"),!1),kt=!0,dn()&&Rt==="home"&&At&&mn(zi(),344,"home")}function sv(){if(!J("clockPanel").hidden)return Vs();dn()&&Qe&&ri(!0),J("clockPanel").hidden=!1,Rn(J("clock"),!0),Rn(J("miniClimate"),!0),Ls(),kt=!0,dn()&&Rt==="home"&&At&&mn(zi(),344,"home")}function Nc(n=!0){ji(),Vs(),Qe&&ri(!1),mn(zi(),n?728:0,"home")}function bo(n,e="",t=null){switch(n){case"campus":$c(+e);break;case"tod":Vp(+e);break;case"season":Hp(+e);break;case"clime":D_(+e);break;case"clock":sv();break;case"cycle":_i=!_i,vi=!1,Ls(),_i&&J("clockPanel").hidden&&Zn("昼夜循环已开启 · 空格暂停");break;case"speed":ho=ho===60?120:ho===120?300:60,Ls();break;case"live":vi=!vi,_i=!1,vi&&kp(!0),Kr();break;case"wxAuto":Yr=!Yr,Sc=[0,1,2,3,4].indexOf(tt),bc=0,Ls();break;case"home":Nc();break;case"pan":fa=!fa,Rn(J("pan"),fa),Zn(fa?"拖动地图即可平移":"拖动地图即可旋转");break;case"labels":Tc=!Tc,Rn(J("labelsBtn"),Tc),kt=!0;break;case"gates":wc=!wc,Rn(J("gatesBtn"),wc),kt=!0;break;case"plus":yo(.73);break;case"minus":yo(1.37);break;case"north":if(Ot){Nc();break}Zc(),Qe&&ri(!1),mn(zi(!0),687,"north");break;case"fold":so=!so,J("fold").classList.toggle("closed",so),J("quick").hidden=so,J("fold").title=so?"展开快捷栏":"收起快捷栏",J("fold").setAttribute("aria-label",J("fold").title),kt=!0;break;case"quiet":Qe==="detail"&&!ni&&ri(!0),ni||!Qe||Qe!=="plan"?(ni=!ni,J("hud").hidden=ni,J("restore").hidden=!ni,Rt==="home"&&mn(zi(),337,"home"),kt=!0):Zn("请先退出路线规划");break;case"full":try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>Zn("当前浏览器未允许全屏，可按 F11")):bo("quiet")}catch{Zn("当前浏览器暂时无法全屏")}break;case"locate":So(e);break;case"snap":fv();break;case"modalX":Kc();break;default:hv(n,e,t)}}function av(){J("shade").hidden?ni?bo("quiet"):J("clockPanel").hidden?Qe?ri(!0):Zr?ji():Nc():Vs():Kc()}function Kc(){J("hud").inert=!1,J("shade").hidden=!0,Ru?.focus({preventScroll:!0}),Ru=null,J("modal").innerHTML="",kt=!0}function ji(){let n=Zr;Zr=!1,$u=0,n&&wn&&Qe==="detail"&&(So(wn),Cn=null)}var go="",Cu=0;var Ru=null,gr=J("drawer"),Iu=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),jc=(n="dismiss")=>hn(n,"","x","",'title="关闭" aria-label="关闭" class="x"'),vc=(n,e)=>'<a href="'+Iu(n)+'" target="_blank" rel="noopener noreferrer">'+Iu(e)+"</a>";function Qc(n,e=""){Qe=n,wn=e,Et.activeID.value=Qt[e]?.num||-1,po="",Ma(""),gr.hidden=!Qe,gr.dataset.panel=Qe,J("hud").dataset.panel=Qe,Rn(J("plan"),Qe==="plan"),Rn(J("browse"),Qe==="browse");for(let t of Us("#quick button"))Rn(t,t.dataset.val===e);Qe&&(gr.scrollTop=0),kt=!0}function ri(n=!1){let e=Qe,t=Qt[wn];Zr&&ji(),Qc(""),gr.replaceChildren(),Pn=!1,Tt=null,fn=0,Bn=Yn="",yi="start",n&&(e==="detail"&&t&&Rt==="focus"?mn(Yc(t,Jc),325,"free"):e==="plan"&&(Rt==="route"||Rt==="home")||e==="browse"&&Rt==="browse"?mn(zi(),480,"home"):(Rt==="follow"||Rt==="route"||Rt==="browse")&&(Rt="free"))}function mp(n=!1){ji(),Qe==="plan"&&ri(!1),n&&(xa="全部",go="",Cu=0),Qc("browse");let e=["全部","古建","风景","教学","运动","生活","校门"].filter(t=>t==="全部"||ln.some(i=>i.cat===t));if(gr.innerHTML='<div class="heading"><h2>'+Kt[vt].name+' · 地点</h2><span class="count">'+ln.length+"</span>"+jc()+'</div><label class="find">'+Fi("search",17)+'<input id="search" aria-label="搜索本校区" autocomplete="off" type="search" placeholder="输入楼名、别名或区域"></label><div id="filters">'+e.map(t=>hn("filter",t,"",t)).join("")+'</div><div id="results"></div>',J("search").value=go,J("search").addEventListener("input",t=>{go=t.target.value,Fc()}),J("search").addEventListener("keydown",t=>{t.key==="Enter"&&!t.isComposing&&J("results").querySelector("button")?.click()}),Fc(),J("results").scrollTop=Cu,!dn()&&!$i&&n&&J("search").focus({preventScroll:!0}),Rt==="home"||Rt==="focus"||Rt==="route"||Rt==="follow"){let t=zi();if(Te>=1024&&xe>=520){let i=gr.getBoundingClientRect().right+4,r=Te-90-i,s=Oe(1,r/(Te-130));t.span/=qe(.69,s),ks(t,(i-78)*.5,0)}mn(t,525,"browse")}}function Fc(){Us("#filters button").forEach(t=>Rn(t,t.dataset.val===xa));let n=go.toLowerCase().trim().split(/\s+/),e=ln.filter(t=>{if(xa!=="全部"&&xa!==t.cat)return!1;let i=[t.name,t.short,t.zone,t.alias||"",t.cat].join(" ").toLowerCase();return n.every(r=>i.includes(r))});gr.querySelector(".count").textContent=e.length+" 处",J("results").innerHTML=e.map(t=>'<button class="result" data-do="locate" data-val="'+t.id+'"><span class="kind k'+t.cat+'">'+t.cat+'</span><span class="placeText">'+t.name+"<small>"+t.zone+"</small></span>"+Fi("right",16)+"</button>").join("")||'<div class="noPlace">这个分类里没有匹配的地点。'+hn("resetList","显示本校区全部地点","redo")+"</div>"}function So(n,e=!1){let t=Qt[n];if(t){if(ni&&!e&&bo("quiet"),Qe==="plan"&&!e){nm(yi,n);return}e||ji(),dn()&&Vs(),Qe==="browse"&&(Cu=J("results").scrollTop),Qe!=="detail"&&(_u=Qe),e&&(_u=""),Jc=0,Qc("detail",n),gr.innerHTML='<div class="heading">'+(_u==="browse"?hn("backlist","","back","",'class="x back" title="返回地点列表" aria-label="返回地点列表"'):"")+"<h2>"+t.name+"</h2>"+jc()+'</div><div class="where"><span class="kind k'+t.cat+'">'+t.cat+"</span>"+t.zone+"</div>"+(t.alias?'<div class="alias">相关名称　'+Iu(t.alias.split(" ").join(" · "))+"</div>":"")+'<p class="story">'+t.desc+"</p>"+(e?'<div class="tourBar"><span>'+ya(mo+1)+" / "+ya(Kt[vt].stroll.length)+"</span>"+hn("tourEnd","停在这里","stop")+hn("tourNext","下一站","right","",'class="primary"')+"</div>":'<div class="pair">'+hn("from","从这出发","route")+hn("to","到这里去","pin","",'class="primary"')+"</div>")+(Ot||e?"":'<div class="toolsRow">'+hn("rotate","换个角度","redo")+hn("snap","拍照","camera")+"</div>"),mn(Yc(t),e?1530:821,"focus")}}function yu(n="",e=""){ji(),Qe&&ri(!1),Bn=n,Yn=e,yi=Bn?"end":"start",Qc("plan"),jr(),Tt?eh():mn(zi(),696,"home")}function nm(n,e){if(!(!Qt[e]&&e!=="")){if(e&&(n==="start"?Yn:Bn)===e){Zn("请选择两个不同的地点"),jr();return}n==="start"?(Bn=e,yi=e?"end":"start"):(Yn=e,yi=e?"start":"end"),Ec()}}function Ec(){Pn=!1,fn=0,Cn=null,jr(),Tt?eh():mn(zi(),445,"home")}function jr(){if(Qe!=="plan")return;(!Tt||Tt.from!==Bn||Tt.to!==Yn)&&(Tt=Bn&&Yn?Yp.pair(Bn,Yn):null);let n=(i,r,s)=>{let a=i==="start"?"起":"终";return'<div class="station '+i+(i===yi?" active":"")+'">'+hn("choose",a,"",i,'title="点选地图作为'+s+'" aria-label="在地图上选择'+s+'" aria-pressed="'+(i===yi)+'"')+'<div><select id="'+i+'Choice" aria-label="'+s+'"><option value="">请选择'+s+"</option>"+ln.map(o=>'<option value="'+o.id+'"'+(r===o.id?" selected":"")+">"+o.name+"</option>").join("")+"</select>"+Fi("down",15)+"</div></div>"},e=Kt[vt].route,t;if(Tt){let i=Tt.meters>=1e3?(Tt.meters/1e3).toFixed(2)+" 公里":Tt.meters+" 米";t='<div class="est"><strong>约 '+qe(1,et(Tt.meters/75))+" 分钟</strong><span>步行 · "+i+'</span></div><div class="track"><b id="routeFill" style="width:'+fn*100+'%"></b></div><div class="pair">'+hn("fit","看全程","route")+hn("walk",Pn?"暂停漫游":fn>=1?"再走一次":fn>0?"继续漫游":"开始漫游",Pn?"stop":fn>=1?"redo":"play","",'class="primary"')+'</div><div class="foot"><p class="fine">图上估算，仅供漫游。</p>'+hn("clear","清空路线")+"</div>"}else t='<p class="planHelp">'+(Bn&&Yn?"暂时找不到相通道路。":"点地图选"+(yi==="start"?"起点":"终点")+"，或从上方列表中选取。")+'</p><button data-do="suggest" class="suggest"><span>试试这条</span>'+Qt[e[0]].short+" "+Fi("right",14)+" "+Qt[e[1]].short+"</button>";gr.innerHTML='<div class="heading"><h2>路线规划</h2>'+jc()+'</div><div class="planInputs"><div>'+n("start",Bn,"起点")+n("end",Yn,"终点")+"</div>"+hn("swap","","swap","",'class="switch" title="交换起终点" aria-label="交换起终点"')+"</div>"+t;for(let i of["start","end"])J(i+"Choice").addEventListener("change",r=>nm(i,r.target.value));kt=!0}function eh(n=!0){if(!Tt)return;Pn&&(Pn=!1,jr());let e=Jp(Tt.pts.map(t=>[t.x,t.z,t.y]),Ot?Kt[vt].angle:Kt[vt].angle*.73,Ot?Kt[vt].elev:1.025,!0);mn(e,n?646:0,"route")}function ov(){if(Tt){if(Pn=!Pn,Pn){fn>=1&&(fn=0);let n=Yu(fn*Tt.length),e={x:n.x,z:n.z,y:n.y+3,span:dn()?292:164,angle:Ot?Kt[vt].angle:Kt[vt].angle*.74,elev:Ot?Kt[vt].elev:.864};mn(Zu(e),609,"follow")}else Cn=null;jr()}}function lv(n,e,t=""){let i=J("modal");Ru=document.activeElement,J("shade").hidden=!1,i.setAttribute("aria-label",e),i.className="paper panel "+t,i.innerHTML=n,i.scrollTop=0,J("hud").inert=!0,i.querySelector("button")?.focus({preventScroll:!0})}function cv(){let n='<div class="heading">'+Qp("logo")+"<h2>漫游苏大</h2>"+jc("modalX")+"</div>",e=[["move","转动校园",Ot?"当前使用平面模式。拖动平移，滚轮或双指缩放。":"拖动旋转，右键拖动平移，滚轮缩放。手机上用双指移动或缩放。点指南针转向正北。"],["list","寻找建筑","点击模型、地名或底部图标看近景。点「建筑」可搜索本校区的地点。"],["clock","看四季和昼夜","点右上角时间，拖动时间条或开启昼夜循环。也可以跟随苏州时间。天气为离线模拟，可单独切换和调节强度。"],["route","走一段路","点选两个地点，沿路线漫游。拖动地图会暂停漫游，点「看全程」可回到路线全景。"],["camera","拍张照片","点「拍照」保存当前时刻的校园画面，照片会隐藏按钮和地名。"]],i='<div class="credits"><p>非官方像素地图。建筑、道路与比例经过简化，未来校区西侧及二期钟楼位置为示意。校门通行与实际路线请以校方指引为准。</p><p>取景与布局参考　'+[["https://welcome.suda.edu.cn/_s536/40/fd/c31813a540925/page.psp","校区平面图"],["https://www.suda.edu.cn/general_situation/xyfg.jsp","校园风光"],["https://xcb.suda.edu.cn/6d/f8/c31026a683512/page.htm","苏大航拍"],["https://finance.sina.com.cn/wm/2026-09-18/doc-inisfiii0184403.shtml","未来校区二期"]].map(r=>vc(...r)).join(" · ")+"</p><p>交互灵感来自 "+vc("https://fdumap.gicp.fun/#zj","复旦大学像素地图")+"。使用 "+vc("https://threejs.org/","Three.js")+" 绘制。"+vc("https://github.com/AvariceZhao/suda-pixel-map","项目源码")+"</p></div>";lv(n+'<div class="helpList">'+e.map(([r,s,a])=>"<div>"+Fi(r,20)+"<div><h3>"+s+"</h3><p>"+a+"</p></div></div>").join("")+'</div><div class="keyboard">1 – 4　切换校区　 /　搜索　 T　时间　 H　隐藏界面<br>R　全景　 K　拍照　 空格　昼夜循环　 Esc　返回</div>'+hn("tour","自动游览"+Kt[vt].name+"校区","play","",'class="primary beginTour"')+i,"操作指南","guide"),Ju(J("modal"))}function Pu(){let n=Kt[vt].stroll;if(Zr){if(mo++,mo>=n.length){ji(),Nc(),Zn("已游览"+Kt[vt].name+"校区的 "+n.length+" 个地标");return}So(n[mo],!0),$u=performance.now()+6200}}function hv(n,e,t){switch(n){case"help":cv();break;case"tour":Kc(),Qe&&ri(!1),mo=-1,Zr=!0,Pu();break;case"tourEnd":ji();break;case"tourNext":Pu();break;case"browse":Qe==="browse"?ri(!0):mp(!0);break;case"backlist":mp();break;case"filter":xa=e,Fc();break;case"resetList":xa="全部",go=J("search").value="",Fc();break;case"dismiss":ri(!0);break;case"rotate":Qt[wn]&&mn(Yc(Qt[wn],++Jc),659,"focus");break;case"plan":Qe==="plan"?ri(!0):yu();break;case"from":wn&&yu(wn);break;case"to":wn&&yu("",wn);break;case"choose":yi=e,jr(),Zn("在地图上点选"+(e==="start"?"起点":"终点"));break;case"suggest":[Bn,Yn]=Kt[vt].route,Ec();break;case"swap":[Bn,Yn]=[Yn,Bn],yi=yi==="start"?"end":"start",Ec();break;case"clear":Bn=Yn="",yi="start",Ec();break;case"fit":eh();break;case"walk":ov();break}}function uv(){let n=Oe($i?1750:2560,$i?1550:Math.max(1920,Te*1.65,xe*1.65))/qe(Te,xe),e=Lu(et(Te*n),et(xe*n)),t=e.getContext("2d"),i=[Et.pickID.value,Et.activeID.value],r=!Ot&&n>yc*1.065;try{t.setTransform(e.width/Te,0,0,e.height/xe,0,0),Gp(pr,t),Et.pickID.value=Et.activeID.value=-1,r&&bu(n),$p(),Ip(),t.drawImage(Ot?J("still"):gi,0,0,Te,xe),Wp(t,pr)}finally{r&&bu(),[Et.pickID.value,Et.activeID.value]=i,kt=!0}return e}function fv(){let n="苏州大学-"+Kt[vt].name+"-"+Rc[wt]+Cp()+"-"+zp(un).replace(":","")+".png";try{let e=uv();e.toBlob(t=>{if(!t){Zn("保存失败，请重试");return}let i=URL.createObjectURL(t),r=document.createElement("a");r.href=i,r.download=n,r.rel="noopener",document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(i),45e3),Zn("已拍照 · "+e.width+" × "+e.height)},"image/png")}catch{Zn("浏览器暂时无法拍照")}}var Oc=null,dv=[],lo="",gp=!1,Ku=[];function pv(){Oc||(Oc=JSON.parse(J("posters").textContent||"{}")),J("still").hidden=!1,J("pan").hidden=!0,J("north").hidden=!0,gi.setAttribute("aria-label","平面地图。拖动平移，滚轮缩放。"),lo="",Ku=[],im(),gp||(gp=!0,Zn("设备未启用 WebGL 2，已切换为平面地图",4700))}function im(){if(!Oc)return;let n=""+vt+wt;if(lo===n)return;lo=n;let e=[0,1].map(t=>{let[i,r,s,a]=Oc[n+t]||[0,0,1e3,null],o=new Image,l={x:i,z:r,span:s,img:o,ok:!1};return o.onload=()=>{l.ok=!0,lo===n&&(Ku=e,kt=!0)},o.onerror=()=>{lo===n&&Zn("平面地图载入失败，请刷新页面")},a&&(o.src=a),l});dv=e}function mv(){let n=J("still").getContext("2d");n.clearRect(0,0,Te,xe);let[e,t]=Ku;if(!e?.ok&&!t?.ok)return;let i=e.ok?t.ok?Ui.lights:0:1;n.save(),n.imageSmoothingQuality="high";let r=Ui.cloudy,s=Ui.tw*(1-i);n.filter="saturate("+(1-r*.43)+") brightness("+(1-.13*r-s*.12)+") sepia("+s*.44+")",n.globalCompositeOperation="lighter";for(let[a,o]of[[e,1-i],[t,i]]){if(!a.ok||o<.001)continue;let[l,c]=Uc(a.x,a.z),h=a.span*xe/_t.span,f=h*a.img.width/a.img.height;n.globalAlpha=o,n.drawImage(a.img,l-f/2,c-h/2,f,h)}n.restore(),(tt===4||tt===3||s>.04)&&(n.save(),n.globalCompositeOperation="source-atop",n.fillStyle=ti(s>.04?16749650:Ui.c[1],tt===4?.36*Di:tt===3?.13*Di:s*.2),n.fillRect(0,0,Te,xe),n.restore())}var xp=0,rm=0,_p=0,vp=0,yp=J("weather").getContext("2d"),Bc=J("paths").getContext("2d");function Mp(){Te=innerWidth,xe=innerHeight;let n=Oe(1.7,devicePixelRatio||1);for(let e of[Tp,J("paths"),J("weather"),J("still")])e.width=et(Te*n),e.height=et(xe*n),e.getContext("2d").setTransform(n,0,0,n,0,0);bu(),uo=kt=!0,At&&(Kp(),Rt==="home"||Rt==="north"?mn(zi(Rt==="north"),0,Rt):Rt==="focus"&&Qt[wn]?mn(Yc(Qt[wn],Jc),0,"focus"):Rt==="route"&&Tt&&eh(!1))}function gv(n){$p(),Ot||qp(pr),Ip(),q_(),Bc.clearRect(0,0,Te,xe),Zp(Bc,pr),rm=n,kt=!1}function sm(n){let e=Oe(.12,qe(0,n-xp)/1e3);xp=n,document.hidden||(F2=n/1e3,ua||(pr+=e),U_(e),W_(n),V_(e),Zr&&n>$u&&Pu(),(uo||!ua&&n-_p>60)&&(Gp(pr),_p=n),(uo||!ua&&n-vp>32)&&(vp=n,yp.clearRect(0,0,Te,xe),Wp(yp,pr)),uo=!1,kt||!ua&&!Ot&&n-rm>($i?66:51)?gv(n):Tt&&!ua&&(Bc.clearRect(0,0,Te,xe),Zp(Bc,pr))),H_=requestAnimationFrame(sm)}function xv(){rv(),z2(),Mp(),Fn.layers.enableAll(),Kr(),$c(tm(),!1),window.addEventListener("resize",Mp),sm(0),J("loader").style.opacity="0",setTimeout(()=>J("loader")?.remove(),320)}xv();})();
